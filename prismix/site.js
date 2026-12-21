// 共用導覽與分頁，保留舊版書籤。
'use strict';
{
  const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
  const section = () => location.hash.slice(1);
  const page = document.body.dataset.page;
  if (page === 'index') {
    const old = {try:'demo',path:'demo',pad:'demo',limit:'demo',templates:'eq',fit:'support',panel:'demo'};
    const redirect = () => {
      const key = section();
      if (Object.hasOwn(old,key)) location.replace(old[key]+'.html'+(key==='panel'?'#try':location.hash));
    };
    redirect();
    addEventListener('hashchange',redirect);
  }
  const menu = $('#menu');
  function expand(on) {
    menu.setAttribute('aria-expanded',String(on));
    $('#links').classList.toggle('open',on);
  }
  menu.onclick=()=>expand(menu.getAttribute('aria-expanded')!=='true');
  document.addEventListener('click',e=>{ if(!menu.contains(e.target)) expand(false); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && $('#links').classList.contains('open')) {expand(false);menu.focus();} });
  const tabs = $$('[data-pick]');
  if (tabs.length) {
    function select(id,write=false) {
      const active = tabs.find(t=>t.dataset.pick===id) || tabs[0];
      for(const t of tabs) {
        t.setAttribute('aria-pressed',t===active);
        document.getElementById(t.dataset.pick).hidden=t!==active;
      }
      if(write) history.replaceState(null,'','#'+active.dataset.pick);
      document.dispatchEvent(new CustomEvent('switchview',{detail:active.dataset.pick}));
    }
    tabs.forEach(t=>t.onclick=()=>select(t.dataset.pick,true));
    for(const b of $$('[data-dir]')) b.onclick=()=>{
      const i=tabs.findIndex(t=>t.getAttribute('aria-pressed')==='true');
      select(tabs[(i+Number(b.dataset.dir)+tabs.length)%tabs.length].dataset.pick,true);
      $('.pick').scrollIntoView({block:'start'});
    };
    select(section());
    addEventListener('hashchange',()=>select(section()));
    // 片段用來選擇頁籤，起始位置由 CSS 的 scroll-margin 保留導覽與播放列。
  }
  const shots = $$('[data-shot]');
  function showShot(which) {
    shots.forEach((b,i)=>{b.setAttribute('aria-pressed',i===which);$$('.gallery figure')[i].hidden=i!==which;});
  }
  shots.forEach((b,i)=>b.onclick=()=>showShot(i));
  showShot(0);

  /* ── 相容性 ── */
  const check = $('#check'), verdict = $('#verdict');
  function judge() {
    const { out, spk, os } = Object.fromEntries(new FormData(check)); let kind = 'yes', title = '可以用', text = '主喇叭接前置輸出，SUB 接 C/SUB 孔，裝好 Equalizer APO 就能開始。';
    if (spk === 'passive') text = '主喇叭的訊號先進擴大機，SUB 直接接 C/SUB 孔，其他步驟都一樣。';
    if (spk === 'nosub') [kind, title, text] = ['maybe', '可以開，但意義不大', '分頻會把低音分給 SUB 那一路，沒有 SUB 就聽不到那一段。等有了 SUB 再用比較適合。'];
    if (out === '20') [kind, title, text] = ['no', '不支援', '兩聲道的輸出沒有獨立的 SUB 訊號。換成有 5.1 類比輸出的主機板或音效卡才可以。'];
    if (out === 'bt') [kind, title, text] = ['no', '不支援', '藍牙和光纖都沒有獨立的 SUB 訊號，要改用有 C/SUB 孔的類比輸出。'];
    if (os === 'other') [kind, title, text] = ['no', '不支援', '只支援 64 位元的 Windows 10 和 11。'];
    verdict.className = kind; verdict.replaceChildren(Object.assign(document.createElement('b'), { textContent: title }), text);
  }
  if(check) { judge(); check.addEventListener('change', judge); check.addEventListener('submit', (e) => e.preventDefault()); }

  /* ── 放大截圖 ── */
  const zoom = $('#zoom');
  for (const b of $$('[data-zoom]')) b.addEventListener('click', () => { const from = $('img', b), to = $('img', zoom); to.src = from.src; to.alt = from.alt; zoom.showModal(); });
  zoom?.addEventListener('click', (e) => { if (e.target !== $('img', zoom)) zoom.close(); });


}
