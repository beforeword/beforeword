'use strict';

if (!globalThis.BeforewordPlatform && typeof importScripts === 'function') importScripts('platform.js');
const platform = globalThis.BeforewordPlatform;
const sessionStorage = platform?.session || chrome.storage.session;

const MAX_SELECTION_CHARS = 12000;
const MENU_ID = 'beforeword-selection';
const CAPTURE_ERRORS = new Set([
  'NO_SELECTION', 'EDITABLE_SELECTION', 'SELECTION_TOO_LONG',
  'CAPTURE_UNAVAILABLE', 'STORAGE_UNAVAILABLE',
]);
const captureVersions = new Map();
const activeAnchors = new Map();
// Only in-flight operations have listeners in this map. No navigation history.
const pendingRoutes = new Set();
function invalidateRoutes(windowId,tabId) {
  for (const task of pendingRoutes) {
    if (task.windowId===windowId && (tabId===undefined || task.tabId===tabId)) task.cancelled=true;
  }
}
function withRoute(windowId,tabId,callback) {
  const task={windowId,tabId,cancelled:false};
  pendingRoutes.add(task);
  return callback(task).finally(()=>pendingRoutes.delete(task));
}
const validWindow = id => Number.isSafeInteger(id) && id >= 0;
const captureKey = id => 'bw.capture.v2.' + id;
// Order is assigned when an event arrives, before any async sender checks.
// An unverified request cannot cancel a real gesture. Closing the window
// drops the slot, invalidating both committed and still unverified tickets.
function reserveCapture(windowId) {
  if (!validWindow(windowId)) return null;
  let slot=captureVersions.get(windowId);
  if (!slot) {
    slot={issued:0,current:0};
    captureVersions.set(windowId,slot);
  }
  return {windowId,slot,order:++slot.issued};
}
function claimCapture(ticket) {
  if (!ticket || captureVersions.get(ticket.windowId)!==ticket.slot || ticket.order<=ticket.slot.current) return false;
  invalidateRoutes(ticket.windowId);
  ticket.slot.current=ticket.order;
  return true;
}
function currentCapture(ticket) {
  return ticket && captureVersions.get(ticket.windowId)===ticket.slot && ticket.order===ticket.slot.current;
}
function beginCapture(windowId) {
  const ticket=reserveCapture(windowId);
  claimCapture(ticket);
  return ticket || {windowId:null};
}
let commitQueue = Promise.resolve();
let siteQueue = Promise.resolve();
const SITE_SCRIPT_PREFIX = 'bw-site-';
const MAX_OPTED_SITES = 64;
const PANEL_CONTEXT_KEY = 'beforeword.panel-contexts.v1';
let panelQueue = Promise.resolve();


// Session captures/keys remain privileged. Unsupported local access control is
// handled separately by the model client, without storing local secrets.
const storageIsolationReady = platform ? platform.ensureSessionTrust() : Promise.all([chrome.storage.local, chrome.storage.session].map(async area => {
  try { await area.setAccessLevel({ accessLevel: 'TRUSTED_CONTEXTS' }); return true; } catch { return false; }
})).then(results => results.every(Boolean));

function sourceOrigin(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.origin : null;
  } catch { return null; }
}

function validAnchor(value) {
  if (!value || typeof value.id !== 'string' || !/^[a-zA-Z0-9_-]{16,100}$/u.test(value.id) ||
      !Number.isInteger(value.sourceTabId) || value.sourceTabId < 0 ||
      !Number.isInteger(value.windowId) || value.windowId < 0 || !exactOrigin(value.origin)) return null;
  const documentId = typeof value.documentId==='string' && /^[a-zA-Z0-9_-]{1,128}$/u.test(value.documentId)
    ? value.documentId : null;
  return {id:value.id,sourceTabId:value.sourceTabId,windowId:value.windowId,origin:value.origin,
    ...(documentId ? {documentId} : {})};
}
function sameAnchor(a, b) {
  return a && b && a.id === b.id && a.sourceTabId === b.sourceTabId && a.windowId === b.windowId && a.origin === b.origin && a.documentId === b.documentId;
}

function validatedSelection(value) {
  if (!value || typeof value.text !== 'string' || !/\S/u.test(value.text) ||
      value.text.length > MAX_SELECTION_CHARS) return null;
  const origin = sourceOrigin(value.origin);
  if (!origin) return null;
  const selection = { text: value.text, origin };
  if (value.menuCopy === true) selection.menuCopy = true;
  const anchor = validAnchor(value.sourceAnchor);
  if (anchor && anchor.origin === origin) selection.sourceAnchor = anchor;
  if (typeof value.analysisIntent?.id === 'string' && /^[a-zA-Z0-9_-]{16,100}$/u.test(value.analysisIntent.id)) {
    if (Number.isInteger(value.analysisIntent.windowId) && value.analysisIntent.windowId >= 0) {
      selection.analysisIntent = { id: value.analysisIntent.id, windowId: value.analysisIntent.windowId };
      if (Number.isInteger(value.analysisIntent.sourceTabId) && value.analysisIntent.sourceTabId >= 0) selection.analysisIntent.sourceTabId = value.analysisIntent.sourceTabId;
      if (typeof value.analysisIntent.panelContextId === 'string' && /^[a-zA-Z0-9_-]{16,100}$/u.test(value.analysisIntent.panelContextId)) selection.analysisIntent.panelContextId = value.analysisIntent.panelContextId;
    }
  }
  return selection;
}

async function languagePreference() {
  try {
    const { language } = await chrome.storage.local.get('language');
    return preferredTag(language);
  } catch { return 'auto'; }
}

function browserLanguage() {
  try { return globalThis.chrome?.i18n?.getUILanguage?.() || globalThis.navigator?.language || 'en'; }
  catch { return globalThis.navigator?.language || 'en'; }
}
function preferredTag(value) {
  if (!value || typeof value !== 'string' || value.length > 128 || value === 'auto') return 'auto';
  try { return Intl.getCanonicalLocales(value.replaceAll('_', '-'))[0] || 'auto'; }
  catch { return 'auto'; }
}
function displayLocale(value) {
  const preference = preferredTag(value);
  return preference === 'auto' ? preferredTag(browserLanguage()) : preference;
}
function resolvedLanguage(value) {
  return displayLocale(value).split('-')[0] === 'ru' ? 'ru' : 'en';
}

// Chrome supplies localized manifest strings for the browser language only.
// For manual overrides these titles mirror _locales/*/messages.json.
const actionTitles = Object.freeze({
  "ar": "فتح النص المحدد في beforeword",
  "cs": "Otevřít vybraný text v beforeword",
  "de": "Ausgewählten Text in beforeword öffnen",
  "el": "Άνοιγμα του επιλεγμένου κειμένου στο beforeword",
  "en": "Open selected text in beforeword",
  "es": "Abrir el texto seleccionado en beforeword",
  "fr": "Ouvrir le texte sélectionné dans beforeword",
  "he": "פתיחת הטקסט שנבחר ב־beforeword",
  "hi": "चुने हुए टेक्स्ट को beforeword में खोलें",
  "id": "Buka teks yang dipilih di beforeword",
  "it": "Apri il testo selezionato in beforeword",
  "ja": "選択したテキストを beforeword で開く",
  "ko": "선택한 텍스트를 beforeword에서 열기",
  "nl": "Geselecteerde tekst openen in beforeword",
  "pl": "Otwórz zaznaczony tekst w beforeword",
  "pt_BR": "Abrir o texto selecionado no beforeword",
  "pt_PT": "Abrir o texto selecionado no beforeword",
  "ru": "Открыть выбранный текст в beforeword",
  "sv": "Öppna markerad text i beforeword",
  "th": "เปิดข้อความที่เลือกใน beforeword",
  "tr": "Seçili metni beforeword ile aç",
  "uk": "Відкрити виділений текст у beforeword",
  "vi": "Mở văn bản đã chọn trong beforeword",
  "zh_CN": "在 beforeword 中打开所选文本",
  "zh_TW": "在 beforeword 中開啟所選文字"
});
function actionLabel(value) {
  const tag = displayLocale(value);
  let locale;
  try { locale = new Intl.Locale(tag); } catch { return actionTitles.en; }
  const primary = locale.language;
  if (primary === 'zh') {
    const traditional = locale.script ? locale.script === 'Hant' : ['TW','HK','MO'].includes(locale.region);
    return traditional ? actionTitles.zh_TW : actionTitles.zh_CN;
  }
  if (primary === 'pt') return locale.region === 'PT' ? actionTitles.pt_PT : actionTitles.pt_BR;
  return Object.hasOwn(actionTitles,primary) ? actionTitles[primary] : actionTitles.en;
}
function localizeAction(value) {
  const title = actionLabel(value);
  try { Promise.resolve(chrome.action?.setTitle?.({title})).catch(() => {}); }
  catch {}
  return title;
}

// A capture belongs to one browser window. Keep the owner and payload in
// one snapshot. Old unscoped values cannot be assigned safely to a window.
const legacyCleanup = (async () => {
  try {
    if (!await storageIsolationReady) return false;
    const keys = ['selection','selectionOwner','captureError'];
    const legacy = await sessionStorage.get(keys);
    if (keys.some(k => Object.hasOwn(legacy,k))) await sessionStorage.remove(keys);
    return true;
  } catch { return false; }
})();
async function readCapture(windowId) {
  if (!validWindow(windowId) || !await legacyCleanup) throw new Error('STORAGE_UNAVAILABLE');
  const key = captureKey(windowId);
  const value = (await sessionStorage.get(key))[key];
  if (!value || value.windowId !== windowId) return {};
  const selection = validatedSelection(value.selection);
  if (selection?.sourceAnchor && selection.sourceAnchor.windowId !== windowId) return {};
  if (selection?.analysisIntent && selection.analysisIntent.windowId !== windowId) return {};
  return {selection, needsChoice:value.needsChoice===true, captureError:CAPTURE_ERRORS.has(value.captureError) ? value.captureError : null,
    contextId:value.contextId || null, sourceRef:value.sourceRef || null,
    captureId:typeof value.captureId==='string' ? value.captureId : null};
}

// Equal text and even an equal tab are not evidence of the same capture.
// Compare the opaque session receipt the panel saw before the user's action.
function matchesSnapshot(message,snapshot,owner) {
  if ((snapshot.contextId||null)!==owner && (snapshot.selection||snapshot.captureError)) return false;
  if (!Object.hasOwn(message,'captureId')) return true; // unversioned local clients
  if (message.captureId===null) return !snapshot.captureId;
  return typeof message.captureId==='string' && message.captureId===snapshot.captureId;
}

async function getState(windowId, contextId = null) {
  const language = await languagePreference();
  const empty = {ok:true,selection:null,captureError:null,captureId:null,language};
  if (!validWindow(windowId)) return empty;
  try {
    const state = await readCapture(windowId);
    if ((state.contextId || null) !== contextId) return empty;
    return {...empty, ...(state.needsChoice?{needsChoice:true}:{}), captureId:state.captureId||null, ...(contextId ? {recordRef:state.sourceRef} : {}), selection:state.selection || null, captureError:state.captureError || null};
  } catch { return {...empty,captureError:'STORAGE_UNAVAILABLE'}; }
}

async function broadcastSelection(windowId) {
  // Never send the text, source address, or error to every extension page.
  try { await chrome.runtime.sendMessage({type:'bw:selection',windowId}); } catch {}
}

function commitCapture(ticket, selection, captureError, contextId = null, sourceRef = null, clearOwner = undefined, expected = null) {
  const {windowId} = ticket;
  // A newer capture took precedence. Do not acknowledge a deletion we skipped.
  const skipped = clearOwner===undefined ? true : 'superseded';
  const commit = commitQueue.then(async () => {
    if (!validWindow(windowId)) return false;
    if (!currentCapture(ticket)) return skipped;
    try {
      const previous = await readCapture(windowId);
      if (!currentCapture(ticket)) return skipped;
      if (clearOwner !== undefined && (previous.contextId || null) !== clearOwner) return skipped;
      if (expected && !matchesSnapshot(expected,previous,clearOwner??contextId)) return skipped;
      if (selection || captureError) {
        await sessionStorage.set({[captureKey(windowId)]:{windowId,selection,captureError,contextId,captureId:crypto.randomUUID(),...(contextId?{sourceRef}:{})}});
      } else {
        const key=captureKey(windowId);
        // A storage call can fail after committing. Read the exact slot again,
        // once more on a transient read failure. Never replay the removal.
        try { await sessionStorage.remove(key); } catch { /* verify below */ }
        let checked;
        try { checked=await sessionStorage.get(key); }
        catch { checked=await sessionStorage.get(key); }
        if (Object.hasOwn(checked,key)) return false;
      }
      activeAnchors.delete(windowId);
      if (selection?.sourceAnchor) activeAnchors.set(windowId, selection.sourceAnchor);
      const old = previous.selection;
      if (old?.sourceAnchor && !sameAnchor(old.sourceAnchor,selection?.sourceAnchor)) {
        // The reader may keep the old record. Its highlight has already been
        // retired, so the panel must no longer offer to jump to that range.
        await notifyAnchor(old.sourceAnchor,'unavailable');
        await clearPageAnchor(old.sourceAnchor);
      }
      if (currentCapture(ticket)) await broadcastSelection(windowId);
      return true;
    } catch { return false; }
  });
  commitQueue = commit.then(() => {}, () => {});
  return commit;
}

async function finishCapture(ticket, selection, captureError, surface = null) {
  const route = await surface;
  if (route?.task?.cancelled) return {ok:false,error:'CAPTURE_UNAVAILABLE'};
  const contextId = route?.contextId || null;
  const saved = await commitCapture(ticket,selection,captureError,contextId,route?.sourceRef || null,undefined,route?.expected||null);
  if (!saved) return {ok:true,selection:null,captureError:'STORAGE_UNAVAILABLE',language:await languagePreference()};
  return getState(ticket.windowId,contextId);
}

// The panel has shown a second passage, or explicitly selected its live
// anchor. Never persist the editor, the old passage or a second route.
function reviewChoice(message,sender) {
  const {windowId,captureId,pending}=message;
  const operation=commitQueue.then(async()=>{
    if(typeof pending!=='boolean'||typeof captureId!=='string'||!captureId||
       !validWindow(windowId)||await windowForPanel(sender,windowId,true)!==windowId)
      return {ok:false,error:'CAPTURE_UNAVAILABLE'};
    const owner=panelContextId(sender), key=captureKey(windowId);
    const state=await readCapture(windowId);
    if(!state.selection||!matchesSnapshot(message,state,owner))return {ok:false,superseded:true};
    if(Boolean(state.needsChoice)===pending)return {ok:true};
    const record=(await sessionStorage.get(key))[key];
    if(!record||record.windowId!==windowId||record.captureId!==captureId||
       (record.contextId||null)!==owner)return {ok:false,superseded:true};
    const next={...record};
    if(pending)next.needsChoice=true;else delete next.needsChoice;
    await sessionStorage.set({[key]:next});
    const saved=await readCapture(windowId);
    return {ok:!!saved.selection&&matchesSnapshot(message,saved,owner)&&saved.needsChoice===pending};
  });
  commitQueue=operation.then(()=>{},()=>{});
  return operation;
}

function consumeIntent(id, windowId, sender) {
  const operation = commitQueue.then(async () => {
    if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{16,100}$/u.test(id)) return { ok: true, accepted: false };
    const state=await readCapture(windowId);
    const {selection}=state;
    if (selection?.analysisIntent?.id !== id || selection.analysisIntent.windowId !== windowId) return { ok: true, accepted: false };
    const contextId = panelContextId(sender);
    if ((selection.analysisIntent.panelContextId || null) !== contextId) return {ok:true,accepted:false};
    // panel.html also serves the browser's options tab. That tab is not the
    // native sidebar opened by this gesture and must not win its one-shot send.
    if (!contextId && sender?.tab) return {ok:true,accepted:false};
    if (contextId) {
      const source = await sourceTabForPanel(sender, windowId, state.sourceRef || undefined);
      if (!source || source.id !== selection.analysisIntent.sourceTabId) return {ok:true,accepted:false};
    }
    // Clearing and acceptance share the same queue as capture commits and reset.
    // A service-worker restart sees the cleared record, so it cannot replay it.
    const snapshot = { text: selection.text, origin: selection.origin };
    if (selection.sourceAnchor) snapshot.sourceAnchor = selection.sourceAnchor;
    await sessionStorage.set({[captureKey(windowId)]:{windowId, selection:snapshot, contextId, ...(state.needsChoice?{needsChoice:true}:{}), captureId:state.captureId||null, ...(contextId?{sourceRef:state.sourceRef}:{}), captureError:null}});
    return { ok: true, accepted: true, selection: snapshot };
  });
  commitQueue = operation.then(() => {}, () => {});
  return operation;
}

function queuedSite(operation) {
  const pending = siteQueue.then(operation);
  siteQueue = pending.then(() => {}, () => {});
  return pending;
}

function exactOrigin(value) {
  const origin = sourceOrigin(value);
  return origin && origin === value && origin.length <= 300 ? origin : null;
}

async function optedSites() {
  const { siteOrigins } = await chrome.storage.local.get('siteOrigins');
  return Array.isArray(siteOrigins) ? [...new Set(siteOrigins.filter(exactOrigin))].slice(0, MAX_OPTED_SITES) : [];
}

async function siteScriptId(origin) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(origin));
  return SITE_SCRIPT_PREFIX + Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}

async function hasSiteAccess(origin) {
  return Boolean(origin) && chrome.permissions.contains({ origins: [origin + '/*'] });
}

function activeTabQuery(windowId) {
  return Number.isInteger(windowId) && windowId >= 0 ? { active: true, windowId } : { active: true, lastFocusedWindow: true };
}

function panelContextId(sender) {
  try {
    const value = new URL(sender?.url).searchParams.get('context');
    return typeof value === 'string' && /^[a-zA-Z0-9_-]{16,100}$/u.test(value) ? value : null;
  } catch { return null; }
}

async function panelContexts() {
  const saved = (await sessionStorage.get(PANEL_CONTEXT_KEY))?.[PANEL_CONTEXT_KEY];
  return Array.isArray(saved) ? saved.filter(item => item &&
    typeof item.id === 'string' && /^[a-zA-Z0-9_-]{16,100}$/u.test(item.id) &&
    Number.isInteger(item.sourceTabId) && item.sourceTabId >= 0 &&
    Number.isInteger(item.windowId) && item.windowId >= 0).slice(-64) : [];
}

// A companion may retain its own copy after its page closes. It must
// never infer document identity merely from a matching origin or string.
async function ownedRoute(sender, windowId) {
  const id=panelContextId(sender);
  if (!id || !validWindow(windowId) || sender.tab?.windowId!==windowId || !Number.isInteger(sender.tab.id)) return null;
  const route=(await panelContexts()).find(item=>item.id===id && item.windowId===windowId && item.panelTabId===sender.tab.id);
  return route || null;
}
async function sourceTabForPanel(sender, windowId, expectedRef = undefined) {
  const contextId = panelContextId(sender);
  if (!contextId) return (await chrome.tabs.query(activeTabQuery(windowId)))[0] || null;
  // A fallback panel may only address the source assigned by this background.
  // Page-provided tab IDs, other windows and arbitrary URL queries are refused.
  if (!Number.isInteger(sender?.tab?.id) || !Number.isInteger(sender.tab.windowId)) return null;
  const context = (await panelContexts()).find(item => item.id === contextId);
  if (!context || context.detached || (expectedRef!==undefined && context.sourceRef!==expectedRef) ||
      context.windowId !== sender.tab.windowId ||
      (Number.isInteger(windowId) && windowId !== context.windowId) ||
      (Number.isInteger(context.panelTabId) && context.panelTabId !== sender.tab.id)) return null;
  try {
    const tab = await chrome.tabs.get(context.sourceTabId);
    return tab?.id === context.sourceTabId && tab.windowId === context.windowId &&
      tab.status !== 'loading' && tab.id !== sender.tab.id ? tab : null;
  } catch { return null; }
}

function openFallbackPanel(tab,ticket) {
  const operation = panelQueue.then(async () => {
    if (ticket && !currentCapture(ticket)) return;
    if (!Number.isInteger(tab?.id) || tab.id < 0) return;
    const source = Number.isInteger(tab.windowId) ? tab : await chrome.tabs.get(tab.id);
    if (!Number.isInteger(source?.windowId) || source.windowId < 0) return;
    const contexts = await panelContexts();
    // One companion tab per window avoids competing panels with independent
    // credentials attempting to consume one explicitly requested analysis.
    const existing = contexts.find(item => item.windowId === source.windowId);
    if (Number.isInteger(existing?.panelTabId)) {
      try {
        const previous = await chrome.tabs.get(existing.panelTabId);
        const expected = chrome.runtime.getURL('panel.html') + '?context=' + existing.id;
        if (previous?.url === expected && previous.windowId === source.windowId) {
          if (ticket && !currentCapture(ticket)) return;
          if (existing.detached || !existing.sourceRef || existing.sourceTabId !== source.id)
            existing.sourceRef=crypto.randomUUID();
          existing.detached=false;
          existing.sourceTabId = source.id;
          await sessionStorage.set({[PANEL_CONTEXT_KEY]:contexts});
          await chrome.tabs.update(previous.id, {active:true});
          return {contextId:existing.id,sourceRef:existing.sourceRef};
        }
      } catch { /* A closed fallback is replaced with a fresh panel. */ }
    }
    if (ticket && !currentCapture(ticket)) return;
    const context = {id:crypto.randomUUID(),sourceRef:crypto.randomUUID(), sourceTabId:source.id, windowId:source.windowId};
    const next = contexts.filter(item => item !== existing).slice(-63).concat(context);
    // Persist the opaque context before the panel can send its first message.
    await sessionStorage.set({[PANEL_CONTEXT_KEY]:next});
    const created = await chrome.tabs.create({
      url:chrome.runtime.getURL('panel.html') + '?context=' + context.id,
      windowId:source.windowId, active:true,
    });
    if (Number.isInteger(created?.id)) {
      context.panelTabId = created.id;
      await sessionStorage.set({[PANEL_CONTEXT_KEY]:next});
    }
    return {contextId:context.id,sourceRef:context.sourceRef};
  });
  panelQueue = operation.catch(() => {});
  return operation;
}

// Native side panels can have no sender.tab. Reject an unrelated tab,
// an invalid companion, or a request inconsistent with the browser's context.
// A native SIDE_PANEL can report -1 from getContexts on some Chrome versions.
async function windowForPanel(sender, requested, copyOnly = false) {
  if (!validWindow(requested)) return null;
  const id = panelContextId(sender);
  if (sender.tab || id) {
    if (!id || sender.tab?.windowId !== requested) return null;
    if (copyOnly && await ownedRoute(sender,requested)) return requested;
    return (await sourceTabForPanel(sender, requested)) ? requested : null;
  }
  if (typeof chrome.runtime.getContexts === 'function') {
    if (!sender.documentId) {
      // In native Chrome the sender can omit both documentId and frameId,
      // even when runtime.getContexts lists the panel with windowId -1.
      // Accept only our exact top-level panel document, with no tab and a
      // matching live SIDE_PANEL. The page supplies windows.getCurrent().id.
      if (sender.frameId !== undefined || sender.url !== chrome.runtime.getURL('panel.html')) return null;
      const live = await chrome.runtime.getContexts({contextTypes:['SIDE_PANEL']});
      const matches = live.some(c => c.contextType==='SIDE_PANEL' && c.documentUrl===sender.url &&
        (c.windowId===requested || c.windowId===-1));
      return matches ? requested : null;
    }
    const contexts = await chrome.runtime.getContexts({documentIds:[sender.documentId]});
    if (contexts.length !== 1 || contexts[0].contextType !== 'SIDE_PANEL') return null;
    const verified = contexts[0].windowId;
    if (verified !== -1 && verified !== requested) return null;
  }
  return requested;
}

async function panelState(sender, requested) {
  const companion=panelContextId(sender);
  if (companion) await panelQueue;
  const id = await windowForPanel(sender, requested, true);
  const state = await getState(id,companion);
  if (companion) {
    const route=validWindow(id) && await ownedRoute(sender,id);
    const tab=route?.sourceRef && !route.detached && await sourceTabForPanel(sender,id,route.sourceRef);
    state.canReturnToSource=Boolean(tab);
    state.sourceRef=tab ? route.sourceRef : null;
  }
  return state;
}

async function returnToSource(sender, ref) {
  const unavailable={ok:false,error:'SITE_UNAVAILABLE'};
  if (!panelContextId(sender) || typeof ref!=='string' || !ref) return unavailable;
  await panelQueue;
  const windowId=sender?.tab?.windowId;
  const tab=await sourceTabForPanel(sender,windowId,ref);
  if (!tab) return unavailable;
  // The second read can itself be delayed. Invalidate the operation
  // synchronously when a navigation, removal or newer gesture is observed.
  return withRoute(windowId,tab.id,async task=>{
  // A page event or new gesture may have arrived while tabs.get was pending.
  await panelQueue;
  const route=await ownedRoute(sender,windowId);
  if (task.cancelled || route?.sourceRef!==ref || route.detached || route.sourceTabId!==tab.id) return unavailable;
  try { await chrome.tabs.update(tab.id,{active:true}); return {ok:true}; }
  catch { return unavailable; }
  });
}

async function currentSite(windowId, sender) {
  const tab = await sourceTabForPanel(sender, windowId);
  const origin = sourceOrigin(tab?.url);
  const available = Boolean(origin && Number.isInteger(tab?.id) && tab.id >= 0);
  if (!available) return { ok: true, origin: null, enabled: false, available: false };
  const sites = await optedSites();
  const enabled = sites.includes(origin) && await hasSiteAccess(origin);
  return { ok: true, origin, enabled, available: true };
}

async function disableWidgets(origin) {
  try {
    const tabs = await chrome.tabs.query({});
    // Tab URLs can become unavailable immediately after host access is revoked.
    // Address messages by opaque tab ID; each widget checks its own origin.
    await Promise.allSettled(tabs.filter(tab => Number.isInteger(tab.id)).map(tab =>
      chrome.tabs.sendMessage(tab.id, { type: 'bw:widget-disable', origin }, { frameId: 0 })));
  } catch {}
}

async function registerSite(origin) {
  const id = await siteScriptId(origin);
  const existing = await chrome.scripting.getRegisteredContentScripts({ ids: [id] });
  const script = {
    id, matches: [origin + '/*'], js: ['selection.js'], runAt: 'document_idle',
    allFrames: false, persistAcrossSessions: true,
  };
  if (platform?.kind !== 'safari') script.world = 'ISOLATED';
  if (!existing.length) await chrome.scripting.registerContentScripts([script]);
}

async function reconcileSites() {
  const sites = await optedSites();
  const retained = [];
  for (const origin of sites) {
    if (await hasSiteAccess(origin)) retained.push(origin);
    else await disableWidgets(origin);
  }
  if (retained.length !== sites.length) await chrome.storage.local.set({ siteOrigins: retained });
  const ids = new Set(await Promise.all(retained.map(siteScriptId)));
  const registered = await chrome.scripting.getRegisteredContentScripts();
  const stale = registered.filter(script => script.id.startsWith(SITE_SCRIPT_PREFIX) && !ids.has(script.id)).map(script => script.id);
  if (stale.length) await chrome.scripting.unregisterContentScripts({ ids: stale });
  for (const origin of retained) await registerSite(origin);
}

async function changeSite(origin, enabled, windowId, sender) {
  if (!exactOrigin(origin)) return { ok: false, error: 'SITE_UNAVAILABLE' };
  const tab = await sourceTabForPanel(sender, windowId);
  if (sourceOrigin(tab?.url) !== origin || !Number.isInteger(tab?.id)) return { ok: false, error: 'SITE_UNAVAILABLE' };
  const sites = await optedSites();
  if (enabled) {
    if (!await storageIsolationReady) return { ok: false, error: 'STORAGE_UNAVAILABLE' };
    if (!await hasSiteAccess(origin)) return { ok: false, error: 'SITE_ACCESS_REQUIRED' };
    if (!sites.includes(origin)) {
      if (sites.length >= MAX_OPTED_SITES) return { ok: false, error: 'SITE_LIMIT' };
      await chrome.storage.local.set({ siteOrigins: [...sites, origin] });
    }
    try {
      await registerSite(origin);
      // Ready handshake checks the live document again if this tab navigates meanwhile.
      const injection = { target: { tabId: tab.id, frameIds: [0] }, files: ['selection.js'] };
      if (platform?.kind !== 'safari') injection.world = 'ISOLATED';
      await chrome.scripting.executeScript(injection);
    } catch {
      await chrome.storage.local.set({ siteOrigins: sites });
      if (!sites.includes(origin)) {
        try { await chrome.scripting.unregisterContentScripts({ ids: [await siteScriptId(origin)] }); } catch {}
      }
      return { ok: false, error: 'SITE_UNAVAILABLE' };
    }
  } else {
    await chrome.storage.local.set({ siteOrigins: sites.filter(value => value !== origin) });
    await chrome.scripting.unregisterContentScripts({ ids: [await siteScriptId(origin)] });
    await disableWidgets(origin);
    // Host access may also authorize a user-configured provider on the same origin.
    // Disabling selection is therefore separate from revoking browser host permission.
  }
  return { ok: true, origin, enabled, available: true };
}

function widgetSender(sender) {
  if (sender.id !== chrome.runtime.id || sender.frameId !== 0 || !Number.isInteger(sender.tab?.id) || sender.tab.id < 0 || !Number.isInteger(sender.tab.windowId) || sender.tab.windowId < 0) return null;
  const origin = sourceOrigin(sender.url);
  return origin && origin === sourceOrigin(sender.tab.url) ? origin : null;
}

async function widgetAccess(sender, origin) {
  if (!await storageIsolationReady) return false;
  const sites = await optedSites();
  if (!sites.includes(origin) || !await hasSiteAccess(origin)) return false;
  const tab = await chrome.tabs.get(sender.tab.id);
  return sourceOrigin(tab?.url) === origin;
}

async function captureWidget(message, sender, origin, generation, surface) {
  if (!await widgetAccess(sender, origin)) return { ok: false, error: 'SITE_ACCESS_REQUIRED' };
  const value = validatedSelection({ text: message.selection?.text, origin });
  if (!value || message.selection?.origin !== origin) return { ok: false, error: 'CAPTURE_UNAVAILABLE' };
  const opened = await surface;
  if (!opened) return {ok:false,error:'CAPTURE_UNAVAILABLE'};
  if (typeof message.selection?.sourceAnchor?.id === 'string') {
    const anchor = validAnchor({id:message.selection.sourceAnchor.id,sourceTabId:sender.tab.id,windowId:sender.tab.windowId,origin,documentId:sender.documentId});
    if (anchor) {
      const status = await pageAnchor(anchor, 'bw:anchor-status');
      if (status.state === 'anchored') value.sourceAnchor = anchor;
    }
  }
  // Legacy field name: routing acknowledgement only. The panel displays the
  // captured writing and requires its separate, deliberate analysis action.
  value.analysisIntent = { id: crypto.randomUUID(), windowId: sender.tab.windowId, sourceTabId:sender.tab.id };
  if (opened.contextId) value.analysisIntent.panelContextId = opened.contextId;
  const state = await finishCapture(generation, value, null, opened);
  // The page button needs only an acknowledgement, never another capture.
  return state.captureError ? {ok:false,error:state.captureError} : {ok:true};
}

// This function is serialized by Chrome and runs only after an explicit capture.
// It reads the browser selection, never form values or the full page's text.
function readOrdinarySelection(maxChars, expectedUrl) {
  if (expectedUrl !== undefined && location.href !== expectedUrl) return { error: 'CAPTURE_UNAVAILABLE' };
  const editableSelector = 'input,textarea,select,[contenteditable],[role="textbox"],[role="searchbox"],[role="combobox"]';
  function editableAncestor(node) {
    let element = node?.nodeType === Node.ELEMENT_NODE ? node : node?.parentElement;
    while (element) {
      if (element.matches('input,textarea,select,[role="textbox"],[role="searchbox"],[role="combobox"]') ||
          element.isContentEditable) return true;
      element = element.parentElement || element.getRootNode()?.host || null;
    }
    return false;
  }
  let focused = document.activeElement;
  while (focused) {
    if (editableAncestor(focused)) return { error: 'EDITABLE_SELECTION' };
    focused = focused.shadowRoot?.activeElement || null;
  }
  const selection = window.getSelection();
  if (!selection || !selection.rangeCount || selection.isCollapsed) return { error: 'NO_SELECTION' };
  if (editableAncestor(selection.anchorNode) || editableAncestor(selection.focusNode)) {
    return { error: 'EDITABLE_SELECTION' };
  }
  for (let index = 0; index < selection.rangeCount; index += 1) {
    const range = selection.getRangeAt(index);
    const ancestor = range.commonAncestorContainer;
    const candidates = ancestor.querySelectorAll?.(editableSelector) || [];
    for (const candidate of candidates) {
      if (editableAncestor(candidate) && range.intersectsNode(candidate)) {
        return { error: 'EDITABLE_SELECTION' };
      }
    }
  }
  const text = selection.toString();
  if (!/\S/u.test(text)) return { error: 'NO_SELECTION' };
  if (text.length > maxChars) return { error: 'SELECTION_TOO_LONG' };
  if (location.protocol !== 'https:' && location.protocol !== 'http:') {
    return { error: 'CAPTURE_UNAVAILABLE' };
  }
  return { text, origin: location.origin };
}

async function captureTab(tab, ticket, surface = null) {
  const finish = (selection,error) => finishCapture(ticket,selection,error,surface);
  if (!Number.isInteger(tab?.id) || tab.id < 0 || tab.windowId !== ticket.windowId) return finish(null,'CAPTURE_UNAVAILABLE');
  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id, frameIds: [0] }, func: readOrdinarySelection, args: [MAX_SELECTION_CHARS],
    });
    const result = results.find(item => item.frameId === 0)?.result;
    const selection = validatedSelection(result);
    const error = selection ? null : CAPTURE_ERRORS.has(result?.error) ? result.error : 'CAPTURE_UNAVAILABLE';
    return finish(selection,error);
  } catch { return finish(null,'CAPTURE_UNAVAILABLE'); }
}

function openPanelFromGesture(tab,ticket) {
  const target = Number.isInteger(tab?.id) && tab.id >= 0 ? { tabId: tab.id } :
    Number.isInteger(tab?.windowId) ? { windowId: tab.windowId } : null;
  if (!target) return Promise.resolve(null);
  // Keep this synchronous call before all storage reads, queries and injections.
  try {
    if (chrome.sidePanel?.open) {
      return Promise.resolve(chrome.sidePanel.open(target)).then(() => ({native:true})).catch(() => openFallbackPanel(tab,ticket)).catch(() => null);
    } else if (chrome.sidebarAction?.open) {
      return Promise.resolve(chrome.sidebarAction.open()).then(() => ({native:true})).catch(() => openFallbackPanel(tab,ticket)).catch(() => null);
    } else {
      return openFallbackPanel(tab,ticket).catch(() => null);
    }
  } catch { return openFallbackPanel(tab,ticket).catch(() => null); }
}

chrome.action.onClicked.addListener((tab) => {
  const ticket=beginCapture(tab?.windowId);
  const surface=openPanelFromGesture(tab,ticket);
  return captureTab(tab,ticket,surface);
});

chrome.contextMenus?.onClicked?.addListener((info, tab) => {
  if (info.menuItemId !== MENU_ID) return;
  const ticket = beginCapture(tab?.windowId);
  const surface = openPanelFromGesture(tab,ticket);
  const finish = (value,error) => finishCapture(ticket,value,error,surface);
  if (info.editable === true) return finish(null,'EDITABLE_SELECTION');
  const text = info.selectionText;
  if (typeof text !== 'string' || !/\S/u.test(text)) return finish(null,'NO_SELECTION');
  if (text.length > MAX_SELECTION_CHARS) return finish(null,'SELECTION_TOO_LONG');
  const origin = sourceOrigin(info.frameUrl || info.pageUrl || tab?.url);
  if (!origin) return finish(null,'CAPTURE_UNAVAILABLE');
  if (platform?.kind !== 'chromium') return finish({text,origin},null);
  // A selection in a subframe must never be replaced with the top frame's text.
  const fallback = () => finish({text,origin,menuCopy:true},null);
  if ((info.frameId !== undefined && info.frameId !== 0) ||
      (info.frameUrl && (info.frameId !== 0 || info.frameUrl !== info.pageUrl)) ||
      !Number.isInteger(tab?.id) || tab.id < 0 || !validWindow(tab.windowId) ||
      !info.pageUrl || (tab.url !== undefined && info.pageUrl !== tab.url) ||
      sourceOrigin(info.pageUrl) !== origin ||
      !chrome.scripting?.executeScript) return fallback();
  return readMenu();
  async function readMenu() {
    let result;
    try {
      const frames = await chrome.scripting.executeScript({
        target: {tabId:tab.id,frameIds:[0]}, func:readOrdinarySelection,
        args:[MAX_SELECTION_CHARS,info.pageUrl],
      });
      if (frames.length === 1 && frames[0].frameId === 0) result = frames[0].result;
    } catch { return fallback(); }
    if (result?.error === 'EDITABLE_SELECTION') return finish(null,'EDITABLE_SELECTION');
    if (result?.error === 'SELECTION_TOO_LONG') return finish(null,'SELECTION_TOO_LONG');
    const current = validatedSelection(result);
    // Only the specific loss observed in Chrome. Do not trim, collapse,
    // normalize Unicode, match a substring, or reconstruct guessed breaks.
    if (!current || current.origin !== origin ||
        (current.text !== text && current.text.replace(/[\t\r\n]/g,' ') !== text)) return fallback();
    return finish({text:current.text,origin},null);
  }
});

function panelSender(sender) {
  if (sender.id !== chrome.runtime.id || typeof sender.url !== 'string') return false;
  try {
    const actual = new URL(sender.url);
    const expected = new URL(chrome.runtime.getURL('panel.html'));
    return actual.protocol === expected.protocol && actual.host === expected.host &&
      actual.pathname === expected.pathname && (!Number.isInteger(sender.frameId) || sender.frameId === 0);
  } catch { return false; }
}


// Anchors are local references to one captured top-document range. They never
// enter model input and cannot be addressed using a page URL or a text search.
// Session storage survives a worker restart. Retire only the matching
// reference, in the capture queue, retaining the exact writing and its owner.
function retireAnchor(anchor) {
  const retire=async()=>{
    if (!await legacyCleanup) return;
    const key=captureKey(anchor.windowId), record=(await sessionStorage.get(key))[key];
    if (record?.windowId!==anchor.windowId || !sameAnchor(validAnchor(record.selection?.sourceAnchor),anchor)) return;
    if (sameAnchor(activeAnchors.get(anchor.windowId),anchor)) activeAnchors.delete(anchor.windowId);
    const selection={...record.selection};
    delete selection.sourceAnchor;
    await sessionStorage.set({[key]:{...record,selection}});
  };
  commitQueue=commitQueue.then(retire,retire).catch(()=>{});
  return commitQueue;
}

async function pageAnchor(anchor, type, detail = {}) {
  try {
    const tab = await chrome.tabs.get(anchor.sourceTabId);
    if (tab.windowId !== anchor.windowId || sourceOrigin(tab.url) !== anchor.origin) return {ok:true,state:'unavailable'};
    // A tab and its origin can outlive the document. Status and focus
    // need only the local marker and offsets. Notes require a browser-
    // supplied document ID; otherwise the page links to the panel.
    const target=anchor.documentId ? {documentId:anchor.documentId} : {frameId:0};
    const result = await chrome.tabs.sendMessage(anchor.sourceTabId,
      {type, id:anchor.id, ...detail}, target);
    return {ok:true,state:['anchored','stale','unavailable'].includes(result?.state) ? result.state : 'unavailable'};
  } catch { return {ok:true,state:'unavailable'}; }
}
async function clearPageAnchor(anchor) {
  // The old copy may now be a different document on the same site.
  // Removal needs only the random marker ID. Never forward its contents.
  try {
    await chrome.tabs.sendMessage(anchor.sourceTabId,{type:'bw:anchor-release',id:anchor.id},{frameId:0});
  } catch {}
  return {ok:true,state:'unavailable'};
}
function validAnchorExcerpt(item, text) {
  return item && Number.isInteger(item.start) && Number.isInteger(item.end) && item.start >= 0 &&
    item.end > item.start && item.end <= text.length && typeof item.quote === 'string' && text.slice(item.start,item.end) === item.quote;
}
async function authorizedAnchor(message, sender) {
  const anchor = validAnchor(message.anchor);
  if (!anchor || message.windowId !== anchor.windowId || typeof message.text !== 'string') return null;
  if (await windowForPanel(sender,anchor.windowId) !== anchor.windowId) return null;
  const saved = await readCapture(anchor.windowId);
  const selection = saved.selection;
  if (!sameAnchor(selection?.sourceAnchor, anchor) || selection.text !== message.text) return null;
  const contextId = panelContextId(sender);
  if ((saved.contextId || null) !== contextId) return null;
  if (contextId) {
    const tab = await sourceTabForPanel(sender, anchor.windowId, saved.sourceRef || undefined);
    if (tab?.id !== anchor.sourceTabId) return null;
  } else if (sender.tab) return null; // An options tab cannot control a native panel capture.
  activeAnchors.set(anchor.windowId,anchor);
  return {anchor,text:selection.text};
}
async function relayAnchor(message, sender) {
  const selected = await authorizedAnchor(message, sender);
  if (!selected) return {ok:true,state:'unavailable'};
  if (message.type === 'bw:anchor-clear') {
    await retireAnchor(selected.anchor);
    return clearPageAnchor(selected.anchor);
  }
  const detail = {};
  if (message.type === 'bw:anchor-report') {
    if (!Array.isArray(message.items) || message.items.length > 5 ||
        !message.items.every((item,index) => item?.index === index && validAnchorExcerpt(item, selected.text) &&
          (item.note === undefined || (typeof item.note === 'string' && item.note.trim() && item.note.length <= 800)))) return {ok:true,state:'unavailable'};
    if (message.language !== undefined && preferredTag(message.language) === 'auto') return {ok:true,state:'unavailable'};
    if (message.reportRevision !== undefined && (!Number.isSafeInteger(message.reportRevision) || message.reportRevision < 0)) return {ok:true,state:'unavailable'};
    detail.items = message.items.map(({index,start,end,note}) =>
      ({index,start,end,...(selected.anchor.documentId && note!==undefined ? {note} : {})}));
    if (message.language) detail.language = preferredTag(message.language);
    if (message.reportRevision !== undefined) detail.reportRevision = message.reportRevision;
  } else if (message.type === 'bw:anchor-focus') {
    if (message.start !== undefined || message.end !== undefined || message.quote !== undefined) {
      if (!validAnchorExcerpt(message, selected.text)) return {ok:true,state:'unavailable'};
      Object.assign(detail, {start:message.start,end:message.end});
      if (Number.isInteger(message.index) && message.index >= 0 && message.index < 5) detail.index = message.index;
    } else if (message.index !== undefined) {
      if (!Number.isInteger(message.index) || message.index < 0 || message.index > 4) return {ok:true,state:'unavailable'};
      detail.index = message.index;
    }
  }
  const result=await pageAnchor(selected.anchor,message.type,detail);
  if (result.state!=='anchored') await retireAnchor(selected.anchor);
  return result;
}
async function relayAnchorEvent(message, sender, origin) {
  const saved = (await readCapture(sender.tab.windowId)).selection;
  const anchor = saved?.sourceAnchor;
  if (!anchor || message.id !== anchor.id || sender.tab.id !== anchor.sourceTabId ||
      sender.tab.windowId !== anchor.windowId || origin !== anchor.origin ||
      (anchor.documentId && sender.documentId!==anchor.documentId) ||
      !['anchored','stale','unavailable'].includes(message.state)) return {ok:false};
  if (!await widgetAccess(sender, origin)) return {ok:false};
  const detail = {};
  if (message.index !== undefined) {
    if (message.state !== 'anchored' || !Number.isInteger(message.index) || message.index < 0 || message.index > 4) return {ok:false};
    detail.index = message.index;
  }
  if (message.state!=='anchored') await retireAnchor(anchor);
  await notifyAnchor(anchor,message.state,detail);
  return {ok:true};
}

// Disconnect is a best-effort native-panel lifecycle signal. Explicit reset and
// source replacement also clear anchors, and content pagehide removes its UI.
chrome.runtime.onConnect?.addListener(port => {
  if (port.name !== 'bw:anchor-panel' || !panelSender(port.sender)) { try { port.disconnect(); } catch {} return; }
  let bound = null, disconnected = false, serial = 0;
  port.onMessage.addListener(message => {
    const revision = ++serial;
    Promise.resolve(authorizedAnchor(message,port.sender)).then(selected => {
      if (revision !== serial || !selected) return;
      if (disconnected) { void retireAnchor(selected.anchor); void clearPageAnchor(selected.anchor); return; }
      bound = selected;
    }).catch(() => {});
  });
  port.onDisconnect.addListener(() => {
    disconnected = true;
    if (bound) { void retireAnchor(bound.anchor); void clearPageAnchor(bound.anchor); }
  });
});

// Serialise edits from panels without Web Locks. Only the panel can
// request this operation. No source, URL, report or session key is accepted.
let languageCommits=Promise.resolve();
function queueLanguageEdits(message){
  const {edits,defaults}=message, names=['mode','fixed','fallback','language'];
  const valid=(k,v)=>k==='mode'?['fixed','auto'].includes(v):
    (k!=='fixed'&&v==='auto') || (typeof v==='string'&&v!=='auto'&&preferredTag(v)===v);
  const plain=o=>o && typeof o==='object' && !Array.isArray(o);
  if(!plain(edits)||!plain(defaults)||Object.keys(message).some(k=>!['type','edits','defaults'].includes(k))||
      Object.keys(defaults).length!==3||!names.slice(0,3).every(k=>Object.hasOwn(defaults,k)&&valid(k,defaults[k]))||
      !Object.keys(edits).length||Object.entries(edits).some(([k,v])=>!names.includes(k)||!valid(k,v)))
    return Promise.resolve({ok:false,error:'INVALID_LANGUAGE'});
  const commit=async()=>{
    if(!await storageIsolationReady)return {ok:false,error:'STORAGE_UNAVAILABLE'};
    const storage=chrome.storage.local;
    const {beforewordReadingLanguage:old}=await storage.get(['beforewordReadingLanguage']);
    const patch={};
    if(Object.hasOwn(edits,'language'))patch.language=edits.language;
    if(!plain(old)||names.slice(0,3).some(k=>Object.hasOwn(edits,k))){
      const next={};
      for(const k of names.slice(0,3))next[k]=edits[k]??(valid(k,old?.[k])?old[k]:defaults[k]);
      patch.beforewordReadingLanguage=next;
    }
    await storage.set(patch);
    return {ok:true};
  };
  // Some windows lack Web Locks while peers still write under this lock.
  // In that case join the same origin-wide queue for the entire read/merge/write.
  const locks=globalThis.navigator?.locks;
  if(locks?.request)return locks.request('beforeword.languages.v1',commit);
  const job=languageCommits.then(commit);
  languageCommits=job.then(()=>{},()=>{});
  return job;
}

function updateMenuLanguage(preference) {
  const title = localizeAction(preference);
  try {
    if (platform?.kind === 'firefox' || platform?.kind === 'safari') {
      Promise.resolve(chrome.contextMenus.update(MENU_ID, {title})).catch(() => {});
      return;
    }
    chrome.contextMenus.update(MENU_ID, { title }, () => { void chrome.runtime.lastError; });
  } catch {}
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || typeof message !== 'object') return false;
  const origin = widgetSender(sender);
  if (origin && message.type === 'bw:anchor-source-event') {
    // A trusted footnote activation may reopen its panel, but never creates an
    // analysis intent or replaces the saved record. Keep gesture before awaits.
    const activeAnchorGesture = activeAnchors.get(sender.tab.windowId);
    if (message.state === 'anchored' && Number.isInteger(message.index) && message.index >= 0 && message.index < 5 &&
        activeAnchorGesture?.id === message.id && activeAnchorGesture.sourceTabId === sender.tab.id &&
        activeAnchorGesture.windowId === sender.tab.windowId && activeAnchorGesture.origin === origin &&
        (!activeAnchorGesture.documentId || activeAnchorGesture.documentId === sender.documentId)) void openPanelFromGesture(sender.tab);
    relayAnchorEvent(message,sender,origin).then(sendResponse,() => sendResponse({ok:false}));
    return true;
  }
  if (origin && (message.type === 'bw:widget-ready' || message.type === 'bw:widget-capture')) {
    let operation;
    if (message.type === 'bw:widget-capture') {
      // A trusted logo click sends this message directly; open before any await.
      // The content script has no page-event/message bridge and checks isTrusted.
      if (!validatedSelection({ text: message.selection?.text, origin }) || message.selection?.origin !== origin) {
        sendResponse({ ok: false, error: 'CAPTURE_UNAVAILABLE' }); return false;
      }
      const ticket=beginCapture(sender.tab.windowId);
      const surface = openPanelFromGesture(sender.tab,ticket);
      operation = captureWidget(message, sender, origin, ticket, surface);
    } else {
      operation = widgetAccess(sender, origin).then(async allowed => allowed ?
        { ok: true, language: displayLocale(await languagePreference()) } : { ok: false, error: 'SITE_ACCESS_REQUIRED' });
    }
    operation.then(sendResponse, () => sendResponse({ ok: false, error: 'CAPTURE_UNAVAILABLE' }));
    return true;
  }
  if (!panelSender(sender)) return false;
  let operation;
  if (['bw:anchor-status','bw:anchor-report','bw:anchor-focus','bw:anchor-clear'].includes(message.type)) {
    operation = relayAnchor(message,sender);
  } else if (message.type === 'bw:get-state') {
    operation = panelState(sender,message.windowId);
  } else if (message.type === 'bw:review-choice') {
    operation = reviewChoice(message,sender);
  } else if (message.type === 'bw:consume-intent') {
    operation = windowForPanel(sender,message.windowId).then(id => validWindow(id) ? consumeIntent(message.id,id,sender) : {ok:false,accepted:false});
  } else if (message.type === 'bw:get-site') {
    operation = currentSite(message.windowId, sender);
  } else if (message.type === 'bw:enable-site' || message.type === 'bw:disable-site') {
    operation = queuedSite(() => changeSite(message.origin, message.type === 'bw:enable-site', message.windowId, sender));
  } else if (message.type === 'bw:capture') {
    const ticket = reserveCapture(message.windowId);
    operation = windowForPanel(sender,message.windowId).then(async id => {
      if (!validWindow(id)) return {ok:false,error:'CAPTURE_UNAVAILABLE'};
      const surface = {contextId:panelContextId(sender),expected:message};
      if (surface.contextId) {
        const route=await ownedRoute(sender,id);
        if (!route?.sourceRef || route.detached || route.sourceRef!==message.sourceRef)
          return {ok:false,error:'CAPTURE_UNAVAILABLE'};
        surface.sourceRef=route.sourceRef;
      }
      const snapshot=await readCapture(id);
      if (!matchesSnapshot(message,snapshot,surface.contextId) || !claimCapture(ticket))
        return {ok:false,superseded:true};
      const tab=await sourceTabForPanel(sender,id,surface.sourceRef);
      if (!tab || !currentCapture(ticket)) return {ok:false,error:'CAPTURE_UNAVAILABLE'};
      return withRoute(id,tab.id,async task=>{
        if (surface.contextId) {
          const current=await ownedRoute(sender,id);
          if (!current || task.cancelled || current.detached || current.sourceRef!==surface.sourceRef)
            return {ok:false,error:'CAPTURE_UNAVAILABLE'};
        }
        return captureTab(tab,ticket,{...surface,task});
      });
    });
  } else if (message.type === 'bw:return-source') {
    operation = returnToSource(sender,message.sourceRef);
  } else if (message.type === 'bw:language-edits') {
    operation=queueLanguageEdits(message);
  } else if (message.type === 'bw:set-language') {
    const preference = preferredTag(message.language);
    if (message.language !== 'auto' && preference === 'auto') {
      sendResponse({ ok: false, error: 'INVALID_LANGUAGE' });
      return false;
    }
    operation = chrome.storage.local.set({ language: preference }).then(() => {
      updateMenuLanguage(preference);
      return { ok: true };
    });
  } else if (message.type === 'bw:copy-status') {
    // A lost reply is not permission to issue a second removal. Serialize a
    // read with commits, returning no text, site, identifier or editor state.
    operation = windowForPanel(sender,message.windowId,true).then(id => {
      if (!validWindow(id) || !Object.hasOwn(message,'captureId') ||
          !(message.captureId===null || typeof message.captureId==='string')) return {ok:false};
      const owner=panelContextId(sender);
      const probe=commitQueue.then(async()=>{
        if (!await legacyCleanup) return {ok:false};
        const key=captureKey(id), row=await sessionStorage.get(key);
        if (!Object.hasOwn(row,key)) return {ok:true,copy:'absent'};
        const saved=row[key];
        if (saved?.windowId!==id || (saved.contextId||null)!==owner ||
            typeof saved.captureId!=='string') return {ok:false};
        return {ok:true,copy:saved.captureId===message.captureId?'present':'changed'};
      });
      commitQueue=probe.then(()=>{},()=>{});
      return probe;
    });
  } else if (message.type === 'bw:clear') {
    // An ordinary options page owns its editor only and has no capture.
    if (sender.tab && !panelContextId(sender)) {sendResponse({ok:true});return false;}
    const ticket = reserveCapture(message.windowId);
    operation = windowForPanel(sender,message.windowId,true).then(async id => {
      if (!validWindow(id)) return {ok:false,error:'CAPTURE_UNAVAILABLE'};
      const owner=panelContextId(sender);
      const snapshot=await readCapture(id);
      if (!matchesSnapshot(message,snapshot,owner) || !claimCapture(ticket)) return {ok:true,superseded:true};
      const saved = await commitCapture(ticket,null,null,null,null,owner,message);
      if (saved==='superseded') return {ok:true,superseded:true};
      return saved ? {ok:true} : {ok:false,error:'STORAGE_UNAVAILABLE'};
    });
  } else {
    return false;
  }
  operation.then(sendResponse, () => sendResponse({ ok: false, error: 'STORAGE_UNAVAILABLE' }));
  return true;
});


async function notifyAnchor(anchor,state,detail={}) {
  const {id,sourceTabId,windowId}=anchor;
  try { await chrome.runtime.sendMessage({type:'bw:anchor-event',anchor:{id,sourceTabId,windowId},state,...detail}); } catch {}
}
function retireRoute(tabId,windowId) {
  const retire=async()=>{
    const contexts=await panelContexts();
    const route=contexts.find(r=>r.windowId===windowId && r.sourceTabId===tabId && !r.detached);
    if (!route) return;
    route.detached=true;
    await sessionStorage.set({[PANEL_CONTEXT_KEY]:contexts});
    // No text, address, tab ID or panel credential goes into a broadcast.
    await chrome.runtime.sendMessage({type:'bw:source-retired',windowId,sourceRef:route.sourceRef});
  };
  panelQueue=panelQueue.then(retire,retire).catch(()=>{});
}
async function invalidateSourceTab(tabId,windowId) {
  if (!validWindow(windowId)) return;
  invalidateRoutes(windowId,tabId);
  retireRoute(tabId,windowId);
  try {
    const selected = (await readCapture(windowId)).selection;
    const anchor = selected?.sourceAnchor;
    if (anchor?.sourceTabId !== tabId) return;
    await retireAnchor(anchor);
    await notifyAnchor(anchor,'unavailable');
    // Navigation can keep the old document alive. Retire its mark by ID only,
    // without sending the passage or any source address to a new document.
    await clearPageAnchor(anchor);
  } catch {}
}
chrome.tabs.onUpdated?.addListener((tabId,change,tab) => {
  if (change.status === 'loading' || typeof change.url === 'string') void invalidateSourceTab(tabId,tab?.windowId);
});
chrome.tabs.onDetached?.addListener((tabId,info) => { void invalidateSourceTab(tabId,info?.oldWindowId); });
chrome.tabs.onRemoved?.addListener((tabId,info) => { void invalidateSourceTab(tabId,info?.windowId); });
chrome.windows?.onRemoved?.addListener(windowId => {
  if (!validWindow(windowId)) return;
  // Invalidate pending reads before asynchronous cleanup, including late injections.
  invalidateRoutes(windowId);
  captureVersions.delete(windowId);
  activeAnchors.delete(windowId);
  const cleanup=async()=>{
    activeAnchors.delete(windowId);
    await sessionStorage.remove(captureKey(windowId));
  };
  commitQueue=commitQueue.then(cleanup,cleanup).catch(()=>{});
  const forget=async()=>{
    const all=await panelContexts(), keep=all.filter(c=>c.windowId!==windowId);
    if (keep.length!==all.length) await sessionStorage.set({[PANEL_CONTEXT_KEY]:keep});
  };
  panelQueue=panelQueue.then(forget,forget).catch(()=>{});
});
// Panels listen to local preferences only. Keep session change payloads in
// this worker and signal key invalidation without passing any values.
chrome.storage.onChanged?.addListener?.((changes,area)=>{
  if (area==='local' && Object.hasOwn(changes,'language')) updateMenuLanguage(changes.language.newValue);
  if (area==='session' && Object.hasOwn(changes,'beforewordCustomKeyV1')) {
    void chrome.runtime.sendMessage({type:'bw:custom-key-changed'}).catch(()=>{});
  }
});

chrome.runtime.onStartup.addListener(() => {
  void languagePreference().then(updateMenuLanguage).catch(() => {});
  return queuedSite(reconcileSites).catch(() => {});
});
chrome.permissions.onRemoved.addListener(() => queuedSite(reconcileSites).catch(() => {}));
chrome.runtime.onInstalled.addListener(() => {
  void queuedSite(reconcileSites).catch(() => {});
  void languagePreference().then(preference => {
    if (!chrome.contextMenus?.removeAll || !chrome.contextMenus?.create) return;
    if (platform?.kind === 'firefox' || platform?.kind === 'safari') {
      const title = localizeAction(preference);
      return Promise.resolve(chrome.contextMenus.removeAll()).then(() => chrome.contextMenus.create({
        id:MENU_ID, title, contexts:['selection'], documentUrlPatterns:['http://*/*','https://*/*'],
      }));
    }
    // Callback form supports the declared Chrome 116 minimum.
    chrome.contextMenus.removeAll(() => {
      if (chrome.runtime.lastError) return;
      const title = localizeAction(preference);
      chrome.contextMenus.create({
        id: MENU_ID, title, contexts: ['selection'], documentUrlPatterns: ['http://*/*', 'https://*/*'],
      }, () => { void chrome.runtime.lastError; });
    });
  }).catch(() => {});
});
