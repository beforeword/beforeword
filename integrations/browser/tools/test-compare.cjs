'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {parseHTML} = require('linkedom');
const {compare, tokens, examples, LIMIT, showSpaces} = require('../extension/compare.js');
const read = name => fs.readFileSync(path.join(__dirname, '../extension', name), 'utf8');

function recover(a, b) {
  const diff = compare(a,b);
  for (const [i, run] of diff.runs.entries()) {
    assert.ok(['same','del','ins'].includes(run.type));
    assert.ok(run.text.length);
    assert.notEqual(run.type, diff.runs[i-1]?.type);
  }
  const side = skip => diff.runs.filter(r => r.type !== skip).map(r => r.text).join('');
  assert.equal(side('ins'), a);
  assert.equal(side('del'), b);
  return diff;
}

test('empty, identical and one-sided inputs retain their exact extent', () => {
  assert.deepEqual(recover('', ''), {runs:[], broad:false});
  assert.deepEqual(recover(' ', '').runs, [{type:'del', text:' '}]);
  assert.deepEqual(recover('', '\r\n').runs, [{type:'ins', text:'\r\n'}]);
  assert.deepEqual(recover('\t\n ', '\t\n ').runs, [{type:'same', text:'\t\n '}]);
  for (const invalid of [undefined, null, 42, ['x'], true, {}]) {
    assert.throws(() => compare(invalid, ''), TypeError);
    assert.throws(() => compare('', invalid), TypeError);
  }
});

test('contrasts preserve omissions, negation, attribution and the identical beforeword example', () => {
  for (const lang of ['ru','en']) {
    const cases = examples[lang];
    assert.equal(cases.length, 4);
    for (const [i,[label,a,b,note]] of cases.entries()) {
      assert.ok(label && note);
      const {runs,broad} = recover(a,b);
      assert.equal(broad, false);
      if (i < 3) assert.ok(runs.some(r => r.type === 'del'));
      else assert.deepEqual(runs, [{type:'same', text:a}]);
    }
    const [a,b,missing] = lang === 'ru' ? ['Он не согласился.', 'Он согласился.', 'не '] :
      ['He did not agree.', 'He did agree.', 'not '];
    assert.deepEqual(recover(a,b).runs.filter(r => r.type !== 'same'), [{type:'del',text:missing}]);
    assert.deepEqual(recover(b,a).runs.filter(r => r.type !== 'same'), [{type:'ins',text:missing}]);
  }
});

test('Unicode comparison distinguishes code points while keeping whole grapheme clusters', () => {
  for (const [a,b] of [['е\u0308','ё'], ['e\u0301','é'], ['а','a'], ['🇹🇭','🇬🇧'],
      ['👩🏽‍💻','👩🏾‍💻'], ['\r\n','\n'], ['\u00a0',' '], ['\u202e','\u200f']]) {
    assert.deepEqual(tokens(a), [a]);
    assert.deepEqual(tokens(b), [b]);
    assert.deepEqual(recover(a,b).runs.map(r => r.text), [a,b]);
    recover('… '+a+' …','… '+b+' …');
  }
  assert.equal(showSpaces(' \t\u00a0\r\n\r\n\n\r\u200b\u202e'),
    '·→⍽⟦CRLF⟧\n⟦CRLF⟧\n↵\n⟦CR⟧\n⟦U+200B⟧⟦U+202E⟧');
});

test('deterministic round trip across repeated tokens, scripts, markup and whitespace', () => {
  const chars = ['A','A','Я','\r','\n',' ','  ','\t','\0','\u00a0','e\u0301','é','🙂','ب','ג','行','<','&','>'];
  let seed = 179;
  const next = n => ((seed = (Math.imul(1664525,seed) + 1013904223) >>> 0) % n);
  const string = () => Array.from({length:next(35)}, () => chars[next(chars.length)]).join('');
  for (let i=0; i<160; i++) recover(string(), string());
});

test('12,000 UTF-16 units per side, no truncation, exact budget boundary and bounded fallback', () => {
  assert.equal(LIMIT, 12000);
  const emojis = '🤝'.repeat(LIMIT/2);
  assert.equal(recover(emojis,emojis).broad, false);
  for (const over of ['a'.repeat(LIMIT+1), emojis+'!']) {
    assert.throws(() => compare(over, ''), RangeError);
    assert.throws(() => compare('', over), RangeError);
    assert.throws(() => compare(over, over), RangeError);
  }
  // With terminal row and column these dimensions give 1,250,000 and 1,251,250 cells.
  assert.equal(recover('!'.repeat(999), '?'.repeat(1249)).broad, false);
  assert.equal(recover('!'.repeat(1000), '?'.repeat(1249)).broad, true);
  const p='[', s=']', mid='!'.repeat(LIMIT-2), other='?'.repeat(LIMIT-2);
  const large = recover(p+mid+s,p+other+s);
  assert.equal(large.broad, true);
  assert.deepEqual(large.runs.map(r => r.type), ['same','del','ins','same']);
  assert.equal(recover(mid+'!'+s,mid+'?'+s).broad, false);
});

// Exercise the packaged UI and its actual panel event wiring. The fake dialog,
// timers and forbidden-call spies do not simulate native browser rendering.
async function fixture(language='en', initial='') {
  const {window:dom, document} = parseHTML(read('panel.html'));
  const get = id => {
    const node = document.getElementById('bw-'+id);
    assert.ok(node, 'Missing comparison control: '+id);
    return node;
  };
  const fields = [get('a'),get('b')];
  const dialog = get('dialog'), calls = [], timers = new Map();
  let api, active = null, clock = 0;
  const forbid = name => function () { calls.push(name); throw Error('Forbidden call: '+name); };
  const focus = function () { active=this; };
  Object.defineProperty(document, 'activeElement', {get:() => active});
  for (const element of document.querySelectorAll('*')) {
    element.focus = focus;
    element.scrollIntoView = () => {};
  }
  const send = (el,type,props={}) => {
    const event = Object.assign(new dom.Event(type,{bubbles:true,cancelable:true}),props);
    el.dispatchEvent(event);
    return event;
  };
  dialog.showModal = () => { assert.ok(!dialog.open); dialog.open = true; };
  dialog.close = () => { dialog.open = false; send(dialog,'close'); };
  const context = {
    document, console, URL, Blob, Intl, TextEncoder, TextDecoder, AbortController,
    Node:dom.Node, Element:dom.Element, location:{href:'https://fixture.test/panel.html'},
    fetch:forbid('fetch'), XMLHttpRequest:forbid('XHR'), WebSocket:forbid('socket'),
    EventSource:forbid('event stream'), Image:forbid('image request'),
    localStorage:{setItem:forbid('local storage')},sessionStorage:{setItem:forbid('session storage')},
    navigator:{language,sendBeacon:forbid('beacon'),clipboard:{writeText:forbid('clipboard')}},
    addEventListener(){}, matchMedia:()=>({matches:false,addEventListener(){},removeEventListener(){}}),
    requestAnimationFrame:f=>{f();return 1;}, cancelAnimationFrame(){},
    setTimeout(fn){const id=++clock;timers.set(id,fn);return id;},
    clearTimeout:id=>timers.delete(id),
    BeforewordWebHost:{initialLanguage:language,initialVisible:true,message:async()=>({ok:true}),attach(value){api=value;}},
    BeforewordAnalysisModel:{getStatus:async()=>({mode:'service',configured:true,trial:null}),
      getPreferences:async()=>({mode:'service',protocol:'openai',endpoint:'',model:''}),
      clearSession:async()=>{},analyze:forbid('model')}
  };
  context.window=context;
  vm.createContext(context);
  const scripts = [...document.querySelectorAll('script[src]')].map(el=>el.getAttribute('src'));
  assert.ok(scripts.includes('compare.js') && scripts.indexOf('compare.js') < scripts.indexOf('panel.js'));
  for (const name of ['form-core.js','instructions.js','analysis-core.js','reading-surface.js',
      'analysis-examples.js','reading-guide.js','compare.js','panel.js']) {
    vm.runInContext(read(name),context,{filename:name});
  }
  const flush = async () => {for (let i=0;i<4;i++) await new Promise(r=>setImmediate(r));};
  await flush();
  const select = text => { assert.equal(api.acceptSelection({text, origin:'https://fixture.test'}),true); };
  if (initial) select(initial);
  const tick = () => {
    for (const [id,fn] of [...timers]) if (timers.delete(id)) fn();
    assert.deepEqual(calls,[]);
  };
  function input(id,s) { get(id).value=s;send(get(id),'input'); }
  function click(id) { send(typeof id==='string'?get(id):id,'click'); }
  const source = () => document.querySelector('#source').value;
  const view = () => [get('before').textContent,get('after').textContent];
  const edit = () => fields.map(el=>el.value);
  const markers = checked => { get('symbols').checked=checked;send(get('symbols'),'change'); };
  return {api,document,get,dialog,calls,send,click,tick,input,source,select,view,edit,markers,flush};
}

test('the four offline examples switch locally in either language, including the identical example',async()=>{
  for (const lang of ['ru','en']) {
    const f=await fixture(lang);
    f.click('open');
    assert.equal(f.dialog.open,true);
    assert.equal(f.get('editor').hidden,false);
    assert.equal(f.document.activeElement,f.get('a'));
    assert.deepEqual(f.edit(),['','']);
    assert.equal(f.get('examples').hidden,true);
    f.click('examples-toggle');
    assert.equal(f.get('examples-toggle').getAttribute('aria-expanded'),'true');
    assert.equal(f.get('examples').hidden,false);
    assert.equal(f.get('examples').children.length,4);
    for(const [i,[label,a,b,note]] of examples[lang].entries()){
      const buttons=[...f.get('examples').children];
      assert.equal(buttons[i].textContent,label);
      f.click(buttons[i]);
      assert.equal(f.get('editor').hidden,true);
      assert.equal(buttons.filter(b=>b.getAttribute('aria-pressed')==='true').length,1);
      assert.equal(buttons[i].getAttribute('aria-pressed'),'true');
      assert.deepEqual(f.view(),[a,b]);
      assert.equal(f.get('note').textContent,note);
      assert.equal(f.get('authored').hidden,false);
      assert.equal(f.get('legend').hidden,a===b);
    }
    f.click('own');
    assert.equal(f.get('editor').hidden,false);
    assert.equal(f.get('result').hidden,true);
    assert.equal(f.document.activeElement,f.get('a'));
    assert.deepEqual(f.edit(),['','']);
    assert.deepEqual(f.calls,[]);
  }
});

test('untrusted passages stay text, including tag syntax, spacing, Unicode and active-looking links',async()=>{
  const a='<svg onload=alert(1)>\tquoted &amp; e\u0301\n', b='<img src=x> <script>x</script>\u00a0é\u200b';
  const f=await fixture('en',a);
  f.click('open');
  assert.equal(f.document.activeElement,f.get('b'));
  assert.equal(f.get('result').hidden,true);
  f.input('b',b);f.tick();
  assert.deepEqual(f.view(),[a,b]);
  for(const id of ['before','after']){
    const tree=f.get(id);
    assert.ok([...tree.querySelectorAll('*')].every(n=>['span','del','ins'].includes(n.localName)));
  }
  assert.ok(f.get('before').querySelector('del'));
  assert.ok(f.get('after').querySelector('ins'));
  f.markers(true);
  assert.equal(f.get('key').hidden,false);
  assert.deepEqual(f.view(),[showSpaces(a),showSpaces(b)]);
  f.markers(false);
  assert.deepEqual(f.view(),[a,b]);
  assert.deepEqual(f.edit(),[a,b]);
  assert.equal(f.source(),a);
  assert.deepEqual(f.calls,[]);
});

test('edits survive examples and a new panel selection without alteration or accidental send',async()=>{
  const f=await fixture('ru','Первый исходник');
  f.click('open');f.input('a','Моя первая строка');f.input('b','Моя вторая строка');f.tick();
  const own=f.edit();
  f.click(f.get('examples').children[2]);
  f.select('Новый исходник');
  assert.equal(f.get('changed').hidden,false);
  f.click('own');
  assert.deepEqual(f.view(),own);
  assert.equal(f.get('authored').hidden,true);
  f.click('restore');
  assert.equal(f.get('changed').hidden,true);
  assert.deepEqual(f.view(),['Новый исходник',own[1]]);
  let outside=0;
  f.document.addEventListener('keydown',()=>outside++);
  for(const mod of ['ctrlKey','metaKey'])f.send(f.get('b'),'keydown',{key:'Enter',[mod]:true});
  assert.equal(outside,0);
  f.click('empty');f.tick();
  assert.deepEqual(f.view(),['','']);
  assert.deepEqual(f.edit(),['','']);
  assert.equal(f.get('empty').disabled,true);
  assert.equal(f.source(),'Новый исходник');
  assert.deepEqual(f.calls,[]);
});

test('an unfinished composition, empty field or overlong replacement never leaves a stale comparison',async()=>{
  const f=await fixture('en','a');f.click('open');
  f.input('b','a');f.tick();
  assert.equal(f.get('legend').hidden,true);
  assert.match(f.get('note').textContent,/agreement/i);
  f.send(f.get('b'),'compositionstart');
  f.input('b','仮');f.tick();
  assert.equal(f.get('result').hidden,true);
  assert.deepEqual(f.view(),['','']);
  f.send(f.get('b'),'compositionend');f.tick();
  assert.deepEqual(f.view(),['a','仮']);
  f.input('b','');f.tick();
  assert.equal(f.get('result').hidden,true);
  f.input('b',' ');f.tick();
  assert.deepEqual(f.view(),['a',' ']);
  f.input('a','!'.repeat(1500));f.input('b','?'.repeat(1600));f.tick();
  assert.equal(f.get('broad').hidden,false);
  const long='x'.repeat(LIMIT+1);
  f.input('b',long);f.tick();
  assert.equal(f.get('result').hidden,true);
  assert.match(f.get('status').textContent,/12,000/);
  assert.equal(f.get('b').value,long);
  assert.deepEqual(f.view(),['','']);
  f.input('b','ok');f.tick();
  assert.equal(f.get('broad').hidden,true);
  assert.equal(f.get('result').hidden,false);
  assert.deepEqual(f.calls,[]);
});

test('both close paths clear dialog copies and pending work, preserve the panel and restore focus',async()=>{
  const f=await fixture('en','Panel source');
  for(const viaButton of [true,false]){
    f.click('open');f.input('b','Second draft');f.tick();f.markers(true);
    if(viaButton)f.click('close');
    else {
      f.input('b','Edit with a pending timer');
      assert.equal(f.send(f.get('b'),'keydown',{key:'Escape'}).defaultPrevented,false);
      f.dialog.close(); // emulate the native dialog close event after Escape
    }
    f.tick();
    assert.equal(f.dialog.open,false);
    assert.equal(f.document.activeElement,f.get('open'));
    assert.deepEqual(f.edit(),['','']);
    assert.deepEqual(f.view(),['','']);
    assert.equal(f.get('status').textContent,'');
    assert.equal(f.get('note').textContent,'');
    assert.equal(f.get('symbols').checked,false);
    assert.equal(f.source(),'Panel source');
  }
  f.api.setLanguage('ru');await f.flush();f.click('open');
  assert.match(f.get('title').textContent,/Что изменилось/);
  assert.deepEqual(f.edit(),['Panel source','']);
  assert.deepEqual(f.calls,[]);
});
