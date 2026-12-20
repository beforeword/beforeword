/* beforeword · Compare the strings supplied to the panel. No model or page access. */
'use strict';
((root) => {
  const LIMIT = 12000;
  const segmenter = new Intl.Segmenter('en', {granularity:'grapheme'});
  const isWord = /^[\p{L}\p{N}\p{M}]/u;
  function tokens(s) {
    const a = [];
    let lastWord = false;
    for (const {segment} of segmenter.segment(s)) {
      const word = isWord.test(segment);
      if (word && lastWord) a[a.length - 1] += segment;
      else a.push(segment);
      lastWord = word;
    }
    return a;
  }
  function compare(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string') throw new TypeError('Two strings required');
    if (a.length > LIMIT || b.length > LIMIT) throw new RangeError('Passage too long');
    const runs = [];
    function add(type, text) {
      if (!text) return;
      const prev = runs[runs.length - 1];
      if (prev && prev.type === type) prev.text += text;
      else runs.push({type, text});
    }
    if (a === b) { add('same',a); return {runs, broad:false}; }
    const x = tokens(a), y = tokens(b);
    let i=0, n=x.length, m=y.length;
    while (i<n && i<m && x[i]===y[i]) i++;
    add('same',x.slice(0,i).join(''));
    while (n>i && m>i && x[n-1]===y[m-1]) { n--; m--; }
    const w=m-i+1, h=n-i+1;
    // Bound both memory and work for unrelated inputs. Never trim or truncate a passage.
    const broad = w*h > 1250000;
    if (broad) {
      add('del',x.slice(i,n).join(''));
      add('ins',y.slice(i,m).join(''));
    } else {
      const t = new Uint16Array(w*h);
      for (let u=h-2;u>=0;--u) {
        for (let v=w-2;v>=0;--v) {
          const k=u*w+v;
          t[k] = x[u+i]===y[v+i] ? 1+t[k+w+1] : Math.max(t[k+w],t[k+1]);
        }
      }
      let u=i, v=i;
      while (u<n || v<m) {
        const k=(u-i)*w+v-i;
        if (u<n && v<m && x[u]===y[v]) { add('same',x[u++]);v++; }
        else if (v===m || (u<n && t[k+w]>=t[k+1])) add('del',x[u++]);
        else add('ins',y[v++]);
      }
    }
    add('same',x.slice(n).join(''));
    return {runs,broad};
  }
  const examples = {
    ru:[
      ['Описание','Я не принимаю это описание себя.','Я не принимаю себя.','Убрали два слова. Все оставшиеся слова мои. А вывод чей?'],
      ['Повторение','Меня заставили сказать «Я согласен».','Я согласен.','Кто потребовал произнести эти слова? Если убрать требование и кавычки, чьё согласие предлагают прочитать в оставшейся строке?'],
      ['Расчёт','Одни часы стояли на 17 см ниже других. Подняли на 33 см. Теперь они на 16 см выше.','Одни часы стояли на 17 см ниже других. Подняли на 33 см. Теперь они на 33 см выше.','−17 + 33 = 16. На 33 см часы подняли. На 16 см они оказались выше, если вторые часы остались на месте. Где в этой строке часы?'],
      ['beforeword','Слово не становится тем, что называет.','Слово не становится тем, что называет.','Обе строки совпадают. Где в них согласие того, кто их прочитал? Это относится и к самому beforeword.']
    ],
    en:[
      ['Description','I reject this description of myself.','I reject myself.','Take out three words and I seem to reject myself. Every word left is mine. Whose conclusion is it?'],
      ['Repetition','They made me say “I agree.”','I agree.','Who required those words? Once the demand and the quotation marks disappear, whose agreement are we being asked to read into the sentence?'],
      ['Calculation','One clock was 17 cm below the other. It was raised 33 cm. It is now 16 cm higher.','One clock was 17 cm below the other. It was raised 33 cm. It is now 33 cm higher.','−17 + 33 = 16. The clock moved 33 cm. If the other clock stayed put, the gap is now 16 cm. Where are the clocks in this line?'],
      ['beforeword','A word does not become what it names.','A word does not become what it names.','The lines match. Where do they show that the reader agrees? This applies to beforeword too.']
    ]
  };
  const labels = {
    ru:{open:'Сравнить два текста',local:'На устройстве',title:'Что изменилось?',close:'Закрыть',privacy:'Сравнение работает без сети. При закрытии окна оба поля очистятся. Исходник останется в панели.',first:'Исходная запись',second:'Вторая версия',firstHint:'Вставьте исходный текст',secondHint:'Вставьте цитату, пересказ или ответ',demo:'Примеры',personal:'Свои тексты',back:'К своим текстам',empty:'Очистить оба поля',restore:'Из панели',same:'Записи совпадают',different:'Записи различаются',d:'Только в исходнике',i:'Только во второй версии',symbols:'Показать пробелы и переносы',idle:'Введите обе версии для сравнения.',long:'В каждом поле допускается до 12 000 единиц UTF-16. Сократите текст для сравнения. Ничего не обрезано.',broad:'Изменений много. Середина показана целиком между совпадающими началом и концом.',added:'Пояснение beforeword',caption:'Подсветка показывает различия в записи. Кто и почему изменил текст, по ней установить нельзя.',identical:'Совпадение строк само по себе не устанавливает согласия, авторства или одинакового прочтения.',key:'· пробел   ⍽ неразрывный пробел   → табуляция   ↵ перенос строки   ⟦…⟧ код символа',line:'При правке возможна замена переносов строк.',changed:'В панели другой исходник. Открытое сравнение сохранено до закрытия.',diff:'К сравнению ↓',edit:'К полям ввода',dismiss:'Закрыть сравнение'},
    en:{open:'Compare two texts',local:'On this device',title:'What changed?',close:'Close',privacy:'Comparison works offline. Closing this window clears both fields and leaves the panel text intact.',first:'Source text',second:'Second version',firstHint:'Paste the original text',secondHint:'Paste a quotation, paraphrase or response',demo:'Examples',personal:'Your texts',back:'Back to your texts',empty:'Clear both fields',restore:'Use panel text',same:'The texts match',different:'The texts differ',d:'Only in the source',i:'Only in the second version',symbols:'Show spaces and line breaks',idle:'Enter both versions to compare them.',long:'Each field supports up to 12,000 UTF-16 units. Shorten the text to compare it. Nothing has been trimmed.',broad:'Many differences. The whole section between the matching start and end is highlighted.',added:'Note from beforeword',caption:'Highlighting shows differences in the writing. It cannot establish who made the changes or why.',identical:'Matching text alone does not establish agreement, authorship or a shared reading.',key:'· space   ⍽ nonbreaking space   → tab   ↵ line break   ⟦…⟧ character code',line:'Editing can change line endings.',changed:'The source in the panel changed. This comparison stays in place until you close it.',diff:'See changes ↓',edit:'Back to inputs',dismiss:'Close comparison'}
  };
  function showSpaces(s) {
    return s.replace(/\r\n|[\p{Z}\p{Cf}\p{Cc}]/gu, c=>({
      ' ':'·','\t':'→','\u00a0':'⍽','\r':'⟦CR⟧\n','\n':'↵\n','\r\n':'⟦CRLF⟧\n'
    }[c] || '⟦U+'+c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')+'⟧'));
  }
  function mount({button,dialog,source,locale}) {
    const get=id=>dialog.querySelector('#bw-'+id);
    const fields=[get('a'),get('b')];
    let lang, initial, current, demo, timer, composing=false, lastResult;
    const pasted=[null,null];
    const text = key=>labels[lang][key];
    const set = (id,v)=>{get(id).textContent=v;};
    function clearResult() {
      clearTimeout(timer);
      get('jump').disabled=true;
      lastResult=null;
      get('result').hidden=true;
      get('before').replaceChildren();get('after').replaceChildren();
      set('note','');set('status','');
    }
    function paint(){
      if(!lastResult)return;
      const marks=get('symbols').checked;
      get('key').hidden=!marks;
      for(const [id,skip] of [['before','ins'],['after','del']]){
        const fragment=document.createDocumentFragment();
        for(const {type,text:s} of lastResult.runs){
          if(type===skip)continue;
          const el=document.createElement(type==='same'?'span':type);
          el.textContent=marks?showSpaces(s):s;
          fragment.append(el);
        }
        get(id).replaceChildren(fragment);
      }
    }
    function update(){
      clearResult();
      const [a,b]=demo===null?current:examples[lang][demo].slice(1,3);
      get('empty').disabled=!current[0]&&!current[1];
      get('restore').hidden=!source() || source()===current[0];
      if(a.length>LIMIT||b.length>LIMIT){set('status',text('long'));return;}
      if(!a||!b){set('status',text('idle'));return;}
      lastResult=compare(a,b);
      get('jump').disabled=false;
      get('broad').hidden=!lastResult.broad;
      get('legend').hidden=a===b;
      get('result').hidden=false;
      get('authored').hidden=demo===null;
      set('status',text(a===b?'same':'different'));
      set('note',demo!==null?examples[lang][demo][3]:text(a===b?'identical':'caption'));
      paint();
    }
    function mode(id) {
      demo=id;
      get('editor').hidden=id!==null;
      get('own').setAttribute('aria-pressed',String(id===null));
      for(const [i,b] of [...get('examples').children].entries())b.setAttribute('aria-pressed',String(i===id));
      update();
    }
    function localize() {
      lang=locale()==='ru'?'ru':'en';
      for(const n of [button,dialog])for(const el of n.querySelectorAll('[data-bw]'))el.textContent=text(el.dataset.bw);
      get('a').placeholder=text('firstHint');get('b').placeholder=text('secondHint');
      get('examples').replaceChildren();
      for(const [i,item] of examples[lang].entries()){
        const b=document.createElement('button');
        b.type='button';b.textContent=item[0];b.addEventListener('click',()=>mode(i));
        get('examples').append(b);
      }
    }
    function refresh(){
      if(!dialog.open){if(lang!==locale())localize();return;}
      get('changed').hidden=source()===initial;
      get('restore').hidden=!source() || source()===current[0];
    }
    function reset(){
      clearResult();pasted.fill(null);initial='';current=['',''];demo=null;composing=false;
      for(const el of fields)el.value='';
      get('symbols').checked=false;get('changed').hidden=true;
    }
    function open(){
      if(dialog.open)return;
      reset();localize();initial=source();current[0]=initial;fields[0].value=initial;
      mode(initial?null:0);
      dialog.showModal();
      dialog.scrollTop=0;
      if(initial)fields[1].focus({preventScroll:true});
      else get('close').focus({preventScroll:true});
    }
    fields.forEach((field,index)=>{
      field.addEventListener('compositionstart',()=>{composing=true;});
      field.addEventListener('compositionend',()=>{composing=false;read();});
      // Preserve plain-text paste endings when the native textarea normalizes CRLF.
      field.addEventListener('paste',ev=>{
        const data=ev.clipboardData;
        if(!data?.types?.includes('text/plain'))return;
        const prev=current[index];
        function offset(n){
          let i=0;
          while(n-->0&&i<prev.length)i+=prev[i]==='\r'&&prev[i+1]==='\n'?2:1;
          return i;
        }
        const raw=prev.slice(0,offset(field.selectionStart))+data.getData('text/plain')+prev.slice(offset(field.selectionEnd));
        const proposed={raw,visible:raw.replace(/\r\n?/g,'\n')};
        pasted[index]=proposed;
        setTimeout(()=>{if(pasted[index]===proposed)pasted[index]=null;},0);
      });
      function read(ev){
        const paste=pasted[index];
        pasted[index]=null;
        current[index]=ev?.inputType==='insertFromPaste'&&paste?.visible===field.value?paste.raw:field.value;
        clearResult();
        get('empty').disabled=!current[0]&&!current[1];
        if(!composing)timer=setTimeout(update,95);
      }
      field.addEventListener('input',read);
    });
    get('jump').addEventListener('click',()=>{
      get('status').focus({preventScroll:true});
      get('status').scrollIntoView({block:'start'});
    });
    get('own').addEventListener('click',()=>{mode(null);fields[current[0]?1:0].focus();});
    get('empty').addEventListener('click',()=>{for(const f of fields)f.value='';current=['',''];mode(null);fields[0].focus();});
    get('restore').addEventListener('click',()=>{initial=source();fields[0].value=current[0]=initial;refresh();mode(null);fields[1].focus();});
    get('symbols').addEventListener('change',paint);
    get('close').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{if(!dialog.open){reset();localize();button.focus({preventScroll:true});}});
    dialog.addEventListener('keydown',ev=>{ev.stopPropagation();});
    button.addEventListener('click',open);
    localize();
    return {refresh,open};
  }
  const api=Object.freeze({compare,tokens,examples,showSpaces,mount,LIMIT});
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.BeforewordCompare=api;
})(globalThis);
