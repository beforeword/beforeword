// Kirill Shebetov · https://beforeword.xyz · 2026
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const tools = globalThis.BeforewordLanguages;
  const core = globalThis.BeforewordAnalysisCore;
  const packs = globalThis.BeforewordLabels;
  const locales = ['en','ru', ...Object.keys(packs).filter(tag => !['en','ru'].includes(tag))];
  const tagOf = value => {
    try { return core.normalizeLanguage(tools.canonical(value)); } catch { return null; }
  };
  const browser = () => {
    try { return tagOf(globalThis.chrome?.i18n?.getUILanguage?.()) || tagOf(navigator.language) || 'en'; }
    catch { return 'en'; }
  };
  function uiTag(tag) {
    const locale = new Intl.Locale(tagOf(tag) || 'en');
    if (locale.language === 'zh') return locale.maximize().script === 'Hant' ? 'zh-Hant' : 'zh-Hans';
    return locales.includes(locale.language) ? locale.language : 'en';
  }
  const responseTag = (candidate) => {
    const loc = new Intl.Locale(tagOf(candidate) || 'en');
    if (loc.language === 'zh') return uiTag(loc.baseName);
    return loc.script ? loc.language+'-'+loc.script : loc.language;
  };
  function prefs(saved) {
    const ui = tagOf(saved?.language);
    const data = saved?.beforewordReadingLanguage;
    const fixed = tagOf(data?.fixed);
    return { language: ui ? uiTag(ui) : 'auto',
      beforewordReadingLanguage: {mode: data?.mode === 'fixed' && fixed ? 'fixed' : 'auto',
        fixed: fixed || responseTag(browser()), fallback: tagOf(data?.fallback) || (data ? 'auto' : ui || 'auto')} };
  }
  const fold = s => String(s).normalize('NFKC').toLowerCase().normalize('NFD')
    .replace(/(\p{Script=Latin})\p{M}+/gu,'$1').normalize('NFC')
    .replace(/[_\u2010\u2011]/gu,'-').replace(/\s+/gu,' ').trim();
  const label = (code, ui) => code === 'auto' ? packs[ui].followBrowser :
    tools.name(code,ui) === code ? code : tools.name(code,ui)+' · '+code;
  function mount({extension,initial,changed,redraw,failed,saved,loaded}) {
    const storage = extension ? globalThis.chrome?.storage?.local : null;
    const dialog = $('languages-dialog'), source = $('language-ui'), mode = $('language-mode');
    const search = $('language-search'), results = $('language-results'), save = $('language-save');
    let current=prefs({language:initial}), revision=0, pendingWrite=false, refresh=false;
    const keys=['language','beforewordReadingLanguage'];
    let edits=new Set(), unsaved=new Set(), ticket=0, searchMode;
    function merge(base,value,fields) {
      const out=prefs(base);
      if(fields.has('language'))out.language=value.language;
      for(const key of ['mode','fixed','fallback']){
        if(fields.has(key))out.beforewordReadingLanguage[key]=value.beforewordReadingLanguage[key];
      }
      return out;
    }
    function syncDialog(){
      if(!dialog.open)return;
      if(!edits.has('language'))source.value=current.language;
      for(const key of ['mode','fixed','fallback'])if(!edits.has(key))draft[key]=chosen()[key];
      mode.value=draft.mode;
      if(!picker.hidden && !composing){
        // Keep a deliberate keyboard choice. An automatic highlight follows
        // the latest saved value, so Enter cannot undo a remote edit.
        const activeTag=navigated && searchRows[active]?.tag;
        // Keep the first visible option in place when another panel changes
        // preferences. A locale switch may reorder rows and change their heights.
        const scroll=results.scrollTop;
        let anchor;
        if(!activeTag && scroll>0 && results.clientHeight){
          const viewport=results.getBoundingClientRect();
          const row=document.elementFromPoint?.(viewport.left+viewport.width/2,viewport.top+1)?.closest('[data-tag]');
          if(row && results.contains(row))anchor={tag:row.dataset.tag,offset:row.getBoundingClientRect().top-viewport.top};
        }
        if(!activeTag && !search.value.trim())searchMode=draft.mode;
        showRows();
        if(activeTag)highlight(searchRows.findIndex(row=>row.tag===activeTag),true);
        else if(scroll>0){
          const index=anchor?searchRows.findIndex(row=>row.tag===anchor.tag):-1;
          const row=index>0?results.children[index]:null;
          if(row)results.scrollTop+=row.getBoundingClientRect().top-results.getBoundingClientRect().top-anchor.offset;
          else results.scrollTop=scroll;
        }
      }
      localizeControls();
      paint();
    }
    let ready=!storage, draft, items=[], focusReturn, last='', generation=0, timer, pending=false, detected;
    let searchRows=[], active=-1, navigated=false, composing=false, queryLocale;
    const chosen = () => current.beforewordReadingLanguage;
    const ui = () => uiTag(current.language==='auto'?browser():current.language);
    const read = (value=chosen()) => value.mode==='fixed' ? value.fixed :
      detected || (value.fallback==='auto' ? responseTag(browser()) : value.fallback);
    const route = (tag,service) => {
      if(service==='service' && !globalThis.BeforewordServiceConfig?.allReadingLanguages && /^(?:en|ru)-/u.test(tag))
        return tag.split('-')[0];
      return tag;
    };
    const blocked = tag => globalThis.BeforewordServiceConfig?.allReadingLanguages!==true && !['en','ru'].includes(tag);
    const translate = key => packs[ui()][key];
    const option = (code,text,lang) => {
      const elem=document.createElement('option');elem.value=code;elem.textContent=text;
      if(lang) {elem.lang=lang;elem.dir=tools.dir(lang);}
      return elem;
    };
    function apply(value) {
      const clean=prefs(value);
      if(ready && JSON.stringify(clean)===JSON.stringify(current))return false;
      // A translated label or a different fallback does not change the text
      // being detected. Keep the result (or the pending detector) in that case.
      const resetDetection=!ready || clean.beforewordReadingLanguage.mode!==chosen().mode;
      ++revision; current=clean;ready=true;items=[];
      if(resetDetection){
        clearTimeout(timer);generation++;last=null;detected=null;pending=false;
      }
      changed(ui());
      return true;
    }
    function watch(text) {
      if(text===last) return;
      const ticket=++generation;last=text;detected=null;clearTimeout(timer);
      pending=Boolean(chosen().mode==='auto' && text.length>=32 && typeof globalThis.chrome?.i18n?.detectLanguage==='function');
      if (!pending) return;
      timer=setTimeout(async()=>{
        const guess=await tools.detect(text);
        if(ticket!==generation)return;
        if(tagOf(guess?.tag))detected=responseTag(guess.tag);
        pending=false;redraw();
      },210);
    }
    function update(text,service) {
      watch(text);
      const tag=route(read(),service), busy=!ready || pending;
      const limit=service==='service' && !busy && blocked(tag);
      const caption=translate('languagesTitle')+' · '+tools.name(ui(),ui());
      $('language-open').title=caption;$('language-open').setAttribute('aria-label',caption);
      $('language-short').textContent=ui().split('-')[0].toUpperCase();
      $('language-next-title').textContent=translate('previewLabel');
      $('language-next-value').textContent=busy?'…':tools.name(tag,ui());
      const why = chosen().mode==='fixed'?'fixedLanguage':(detected||!text?'followText':chosen().fallback==='auto'?'followBrowser':'fallbackLabel');
      $('language-next').title=translate('responseLabel')+' · '+(busy?'…':translate(why)+' · '+label(tag,ui()));
      $('language-next').setAttribute('aria-label',$('language-next').title);
      $('language-next').hidden=!text;
      $('language-next-reason').textContent=busy?'':translate(why);
      if(dialog.open)$('language-limit').hidden=service!=='service'||!blocked(route(read(draft),service));
      return {tag,busy,limit:limit && !!text};
    }
    // Selection is the draft value. Keyboard focus in the list never commits a change.
    const selectedTag = () => draft[searchMode==='auto'?'fallback':'fixed'];
    const picker = $('language-chooser');
    const currentButton = $('language-current');
    const primary = $('language-primary');
    let priorScroll=0, exactIndex=-1;
    function restoreChoice() {
      finishSearch();
      primary.scrollTop=priorScroll;
      currentButton.focus({preventScroll:true});
    }
    function choose(code) {
      if(!code || picker.hidden)return;
      const key=searchMode==='auto'?'fallback':'fixed';
      draft.mode=mode.value=searchMode;
      draft[key]=code;edits.add('mode');edits.add(key);
      finishSearch();paint();
      primary.scrollTop=priorScroll;
      currentButton.focus({preventScroll:true});
    }
    function highlight(index,keyboard=false) {
      results.children[active]?.removeAttribute('data-active');
      active=index;
      const row=results.children[active];
      navigated=keyboard && Boolean(row);
      if(!row){search.removeAttribute('aria-activedescendant');return;}
      row.setAttribute('data-active','');
      search.setAttribute('aria-activedescendant',row.id);
      // Keep both the document and the dialog still, including under magnification.
      if(!results.clientHeight || !row.getBoundingClientRect)return;
      const rect=row.getBoundingClientRect(),viewport=results.getBoundingClientRect();
      if(rect.top<viewport.top || rect.height>viewport.height)results.scrollTop+=rect.top-viewport.top;
      else if(rect.bottom>viewport.bottom)results.scrollTop+=rect.bottom-viewport.bottom;
    }
    function searchable(row,en,previous) {
      const tokens=[...new Set([row.name,row.native,en,previous].filter(v=>v && v!==row.tag).map(fold))];
      return {...row,tokens,key:fold(row.tag)};
    }
    function languageRows() {
      const english=new Map(tools.list('en').map(r=>[r.tag,r.name]));
      // Another window may change the interface while a name is being typed.
      // Show translated rows, but keep matching the original spelling too.
      const previous=queryLocale && queryLocale!==ui() && queryLocale!=='en'
        ? new Map(tools.list(queryLocale).map(r=>[r.tag,r.name])) : null;
      return tools.list(ui()).filter(r=>tagOf(r.tag)).map(r=>searchable(r,english.get(r.tag),previous?.get(r.tag)));
    }
    function extra(tag) {
      const text=tools.name(tag,ui());
      return searchable({tag,name:text,native:tag,manual:text===tag},tools.name(tag,'en'),
        queryLocale && tools.name(tag,queryLocale));
    }
    function addRow(fragment,row,index,selected) {
      const item=document.createElement('div');
      item.id='language-opt-'+index;item.setAttribute('role','option');
      item.setAttribute('aria-selected',String(selected));item.dataset.tag=row.tag;
      const a=document.createElement('bdi');a.className='lang-name';a.textContent=row.name;item.append(a);
      if(row.manual){a.lang='en';a.dir='ltr';}
      const native=row.native && row.native!==row.tag && fold(row.native)!==fold(row.name);
      if(native){
        const b=document.createElement('bdi');b.className='lang-native';b.lang=row.tag;
        b.dir=tools.dir(row.tag);b.textContent=row.native;item.append(b);
      }
      if(row.manual || row.tag!=='auto' && fold(row.tag)!==fold(row.name)){
        const code=document.createElement('bdi');code.className='lang-code';code.dir='ltr';code.lang='en';
        code.textContent=row.manual?'BCP 47':row.tag;item.append(code);
      }
      if(selected){
        const mark=document.createElement('span');mark.className='lang-check';
        mark.setAttribute('aria-hidden','true');mark.textContent='✓';item.append(mark);
      }
      fragment.append(item);
    }
    function showRows() {
      if(picker.hidden)return;
      const term=fold(search.value),raw=search.value.trim(),selected=selectedTag();
      if(term)queryLocale ||= ui();
      else resetQueryLocale();
      if(!items.length)items=languageRows();
      const rows=items.slice();
      if(selected!=='auto' && !rows.some(row=>row.tag===selected))rows.push(extra(selected));
      if(searchMode==='auto')rows.unshift(searchable({tag:'auto',name:translate('followBrowser'),native:''},
        packs.en.followBrowser,packs[queryLocale]?.followBrowser));
      exactIndex=-1;
      if(term) {
        const code=tagOf(raw);
        // Partial names (for example "spa" while typing "Spanish") are not new tags.
        // Only an explicit code, not a partial name, can create an out-of-list choice.
        const sameName=r=>r.tokens.includes(term);
        const starts=r=>r.tokens.some(token=>token.startsWith(term));
        const byCode=code && rows.find(r=>r.tag===code);
        const hasName=rows.some(r=>r.tokens.some(token=>token.includes(term)));
        if(code && !byCode && (raw.includes('-') || raw.includes('_') || !hasName))rows.push(extra(code));
        const score = r => {
          if(raw!==term && (r.name===raw || r.native===raw))return -1;
          if(r.key===term)return 0;
          if(sameName(r))return 1;
          if(r.tag===code && !r.manual)return 2;
          if(starts(r))return 3;
          if(r.key.startsWith(term))return 4;
          if(r.tokens.some(token=>token.includes(term)))return 5;
          return r.key.includes(term)?6:7;
        };
        searchRows=rows.map(r=>[score(r),r]).filter(([n])=>n<7).sort((a,b)=>a[0]-b[0]).map(([,r])=>r);
        const first=searchRows[0];
        const ambiguous=searchRows.some((r,i)=>i>0 && sameName(r));
        if(first && !first.manual && (!ambiguous || first.tag===raw) &&
           (first.key===term || sameName(first) || first.tag===code))exactIndex=0;
      } else {
        // Put the actual choice first, including a saved tag outside the menu.
        const at=rows.findIndex(r=>r.tag===selected);
        if(at>0)rows.unshift(...rows.splice(at,1));
        searchRows=rows;
      }
      const frag=document.createDocumentFragment();
      searchRows.forEach((r,i)=>addRow(frag,r,i,r.tag===selected));
      highlight(-1);results.replaceChildren(frag);results.scrollTop=0;
      $('language-empty').hidden=searchRows.length>0;
      const count=$('language-count');
      if(count)count.textContent=term && searchRows.length?searchRows.length.toLocaleString(ui()):'';
      if(!term && searchRows[0]?.tag===selected)highlight(0);
    }
    function openSearch() {
      searchMode=draft.mode;
      priorScroll=primary.scrollTop;
      picker.hidden=false;primary.hidden=true;
      currentButton.setAttribute('aria-expanded','true');
      search.value='';search.setAttribute('aria-expanded','true');save.hidden=true;
      $('language-back').hidden=false;$('language-cancel').hidden=true;
      showRows();
      search.focus({preventScroll:true});
    }
    function resetQueryLocale(){
      if(queryLocale && queryLocale!==ui())items=[];
      queryLocale=undefined;
    }
    function finishSearch(){
      composing=false;
      resetQueryLocale();
      primary.hidden=false;picker.hidden=true;currentButton.setAttribute('aria-expanded','false');
      $('language-back').hidden=true;$('language-cancel').hidden=false;save.hidden=false;
      search.setAttribute('aria-expanded','false');highlight(-1);results.replaceChildren();searchRows=[];
      search.value='';exactIndex=-1;
    }
    function paint(){
      const chosenUI=uiTag(source.value==='auto'?browser():source.value);
      const automatic=draft.mode==='auto', code=draft[automatic?'fallback':'fixed'];
      $('language-limited').hidden=['en','ru'].includes(chosenUI);
      $('language-limited').lang=chosenUI;$('language-limited').dir=tools.dir(chosenUI);
      $('language-limited').textContent=packs[chosenUI].limited;
      $('language-current-label').textContent=translate(automatic?'fallbackLabel':'responseLabel');
      $('language-current-label').classList.toggle('sr-only',!automatic);
      const name=tools.name(code,ui());
      $('language-current-name').textContent=code==='auto'
        ? translate('followBrowser')+' · '+tools.name(responseTag(browser()),ui())
        : fold(name)===fold(code)?name:name+' · '+code;
      $('language-hint').hidden=!automatic;redraw();
    }
    function localizeControls(){
      source.firstElementChild.textContent=translate('followBrowser')+' · '+tools.name(uiTag(browser()),ui());
      $('language-close').setAttribute('aria-label',translate('close'));
    }
    function open(e) {
      if(dialog.open)return;
      focusReturn=e.currentTarget;
      draft={...chosen()};edits=new Set();
      finishSearch();
      source.replaceChildren(option('auto',''));
      for(const id of [...locales].sort((a,b)=>tools.name(a,a).localeCompare(tools.name(b,b),ui()))) {
        const item=option(id,tools.name(id,id),id);
        source.append(item);
      }
      source.value=current.language;mode.value=draft.mode;
      search.placeholder='ไทย, Français, ar…';
      localizeControls();
      dialog.showModal();paint();dialog.scrollTop=0;primary.scrollTop=0;
      (focusReturn.id==='language-next'?mode:source).focus();
      // Recover missed notifications and transient read failures on re-entry.
      if(storage&&!pendingWrite)void readPrefs();
    }
    for(const id of ['language-open','language-next'])$(id).addEventListener('click',open);
    $('language-close').addEventListener('click',()=>dialog.close());
    $('language-cancel').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{finishSearch();if(!dialog.open && !(document.activeElement?.id==='incoming-title'))focusReturn?.focus({preventScroll:true});});
    dialog.addEventListener('cancel',e=>{if(!picker.hidden){e.preventDefault();restoreChoice();}});
    source.addEventListener('change',()=>{edits.add('language');paint();});
    mode.addEventListener('change',()=>{edits.add('mode');draft.mode=mode.value;paint();});
    $('language-current').addEventListener('click',()=>{
      if(!items.length)items=languageRows();
      openSearch();
    });
    $('language-back').addEventListener('click',restoreChoice);
    function filterSearch(){
      if(picker.hidden)return;
      if(!search.value.trim())searchMode=draft.mode;
      showRows();
    }
    search.addEventListener('input',e=>{if(!composing && !e.isComposing)filterSearch();});
    search.addEventListener('compositionstart',()=>{composing=true;queryLocale ||= ui();});
    search.addEventListener('compositionend',()=>{composing=false;filterSearch();});
    search.addEventListener('keydown',e=>{
      if(composing || e.isComposing || e.keyCode===229 || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey)return;
      if(e.key==='Escape'){
        e.preventDefault();e.stopPropagation();restoreChoice();return;
      }
      if(!searchRows.length)return;
      if(e.key==='Enter'){
        e.preventDefault();
        if(e.repeat)return;
        // Typing a match does not consume the first ArrowDown. Enter still accepts an exact match.
        if(active>=0)choose(searchRows[active].tag);
        else if(exactIndex===0)choose(searchRows[0].tag);
        else highlight(0,true);
        return;
      }
      // Home/End still edit a non-empty search. Paging follows the actual viewport.
      const page=Math.max(1,Math.floor(results.clientHeight/(results.children[Math.max(0,active)]?.offsetHeight||48))||5);
      const lastRow=searchRows.length-1;
      let target;
      switch(e.key){
        case 'ArrowDown':target=active+1;break;
        case 'ArrowUp':target=active<0?lastRow:active-1;break;
        case 'PageDown':target=active<0?0:active+page;break;
        case 'PageUp':target=active<0?lastRow:active-page;break;
        case 'Home':if(search.value)return;target=0;break;
        case 'End':if(search.value)return;target=lastRow;break;
        default:return;
      }
      e.preventDefault();highlight(Math.max(0,Math.min(lastRow,target)),true);
    });
    results.addEventListener('click',e=>{
      const code=e.target.closest('[data-tag]')?.dataset.tag;
      if(code)choose(code);
    });
    const readPrefs=async()=>{
      const token=++ticket, version=revision;
      try {
        const stored=storage?await storage.get(keys):current;
        if(token!==ticket||version!==revision||pendingWrite)return;
        const updated=apply(merge(stored,current,unsaved));loaded?.();
        if(updated)syncDialog();
      } catch {if(token===ticket&&version===revision&&!pendingWrite){ready=true;redraw();failed('readFailure');}}
    };
    save.addEventListener('click',async()=>{
      if(pendingWrite)return;
      const fields=new Set([...unsaved,...edits]);
      const value=prefs({language:source.value,beforewordReadingLanguage:draft});
      pendingWrite=true;++ticket;save.disabled=true;dialog.close();apply(value);
      try{
        if(storage && fields.size){
          // Use a single writer even when Web Locks are only available in one panel.
          const edits={};
          for(const key of fields)edits[key]=key==='language'?value.language:value.beforewordReadingLanguage[key];
          let result;
          try {
            result=await chrome.runtime.sendMessage({type:'bw:language-edits',edits,defaults:value.beforewordReadingLanguage});
          } catch { /* The worker can stop after storage.set but before its reply. */ }
          if(result==null){
            // Verify only the fields requested, without replaying a stale write.
            const actual=await storage.get(keys);
            for(const key of fields){
              const found=key==='language'?actual.language:actual.beforewordReadingLanguage?.[key];
              if(found!==edits[key])throw Error('Preference write not confirmed');
            }
          } else if(result.ok!==true)throw Error('Preference write not acknowledged');
          refresh=true;
        }
        unsaved.clear();if(fields.size)saved?.();
      }catch{unsaved=fields;failed();}
      finally{
        pendingWrite=false;save.disabled=false;
        if(refresh){refresh=false;void readPrefs();}
      }
    });
    if(storage) storage.onChanged?.addListener?.(changes=>{
      if(!changes.language&&!changes.beforewordReadingLanguage)return;
      if(pendingWrite)refresh=true;
      else void readPrefs();
    });
    return {ui,update,start(){if(storage)void readPrefs();},select(code){apply({...current,language:code});}};
  }
  globalThis.BeforewordLanguageUI=Object.freeze({mount,uiTag});
})();
