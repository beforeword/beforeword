// Runs in beforeword's panel before CSS. Store one preference, never page text.
'use strict';
(() => {
  const root=document.documentElement;
  const key='beforeword.panel.theme.v1';
  const modes=['system','light','dark'];
  const native=globalThis.matchMedia?.('(prefers-color-scheme: dark)');
  const norm=v=>modes.includes(v)?v:'system';
  let mode='system',update;
  try { mode=norm(globalThis.localStorage?.getItem(key)); } catch {}
  function paint(){
    const scheme=mode==='system'?(native?.matches?'dark':'light'):mode;
    root.setAttribute('data-theme',scheme);
    root.setAttribute('data-appearance',mode);
    root.style.colorScheme=scheme;
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content',scheme);
    update?.();
  }
  paint();
  native?.addEventListener?.('change',()=>{if(mode==='system')paint()});
  globalThis.addEventListener?.('storage',event=>{
    if(event.key!==key&&event.key!==null)return;
    try{if(event.storageArea&&event.storageArea!==globalThis.localStorage)return}catch{return}
    mode=norm(event.newValue);paint();
  });
  const copy={
    en:['Theme','System','Light','Dark'],ru:['Тема','Как в системе','Светлая','Тёмная'],
    es:['Tema','Del sistema','Claro','Oscuro'],fr:['Thème','Système','Clair','Sombre'],
    de:['Design','System','Hell','Dunkel'],it:['Tema','Di sistema','Chiaro','Scuro'],
    pt:['Tema','Do sistema','Claro','Escuro'],uk:['Тема','Як у системі','Світла','Темна'],
    pl:['Motyw','Systemowy','Jasny','Ciemny'],tr:['Tema','Sistem','Açık','Koyu'],
    th:['ธีม','ตามระบบ','สว่าง','มืด'],ar:['المظهر','حسب النظام','فاتح','داكن'],
    he:['ערכת נושא','לפי המערכת','בהירה','כהה'],
    'zh-Hans':['主题','跟随系统','浅色','深色'],'zh-Hant':['主題','跟隨系統','淺色','深色'],
    ja:['テーマ','システム設定に従う','ライト','ダーク'],ko:['테마','시스템 설정','라이트','다크'],
    hi:['थीम','सिस्टम के अनुसार','लाइट','डार्क']
  };
  let label=copy.en;
  function mount(){
    const get=id=>document.getElementById(id);
    const group=get('theme-picker'),trigger=get('theme-trigger'),list=get('theme-options');
    if(!group||!list||!trigger)return;
    const options=modes.map(m=>get('theme-'+m));
    const current=()=>modes.indexOf(mode);
    update=()=>{
      const name=label[0]+' · '+label[1+current()];
      trigger.title=name;
      trigger.setAttribute('aria-label',name);
      get('theme-title').textContent=label[0];
      options.forEach((item,i)=>{
        item.querySelector('span').textContent=label[i+1];
        item.setAttribute('aria-checked',String(i===current()));
      });
    };
    function close(restore){
      if(list.hidden)return;
      list.hidden=true;trigger.setAttribute('aria-expanded','false');
      if(restore)trigger.focus({preventScroll:true});
    }
    function focusOption(index){
      const item=options[index];
      item.focus({preventScroll:true});
      // Keep the focus ring inside the menu without moving the reading position.
      if(list.scrollHeight<=list.clientHeight)return;
      const top=item.offsetTop-3,bottom=item.offsetTop+item.offsetHeight+3;
      if(top<list.scrollTop||bottom-top>list.clientHeight)list.scrollTop=top;
      else if(bottom>list.scrollTop+list.clientHeight)list.scrollTop=bottom-list.clientHeight;
    }
    function open(index){
      const menu=get('reader-menu');
      if(menu?.open)menu.open=false;
      list.hidden=false;trigger.setAttribute('aria-expanded','true');
      focusOption(index);
    }
    trigger.addEventListener('click',()=>list.hidden?open(current()):close(true));
    trigger.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){
        e.preventDefault();open(e.key==='ArrowDown'?0:2);
      }
    });
    options.forEach((item,index)=>item.addEventListener('click',()=>{
      mode=modes[index];
      paint();close(true);
      try {
        if(mode==='system')globalThis.localStorage?.removeItem(key);
        else globalThis.localStorage?.setItem(key,mode);
      } catch {} // Storage disabled: keep the choice for this document.
    }));
    group.addEventListener('keydown',e=>{
      if(e.target===trigger||list.hidden||e.altKey||e.ctrlKey||e.metaKey)return;
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close(true);return}
      if(e.key==='Tab'){close(true);return}
      const i=options.indexOf(document.activeElement);
      const next={ArrowUp:(i+2)%3,ArrowDown:(i+1)%3,Home:0,End:2}[e.key];
      if(typeof next==='number'){e.preventDefault();focusOption(next)}
    });
    const outside=e=>{if(!list.hidden&&!group.contains(e.target))close(false)};
    document.addEventListener('focusin',outside);
    document.addEventListener('pointerdown',outside,{passive:true});
    globalThis.addEventListener?.('blur',()=>close(false));
  }
  globalThis.BeforewordTheme=Object.freeze({locale(tag){
    label=copy[tag]||copy.en;
    if(!update)mount();
    update?.();
  }});
})();
