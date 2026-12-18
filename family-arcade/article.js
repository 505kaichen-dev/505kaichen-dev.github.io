'use strict';
const views={
  library:['GP65 Kids 六格中文注音遊戲選單','用方向鍵移動黃框。標示 1–2 的遊戲，一個人也能玩。'],
  howto:['東方布偶賽車的中文玩法頁','從遊戲館按 A 看玩法。進入賽車選角畫面後，A 會變成加入比賽。'],
  race:['上下分割畫面的東方布偶賽車','這是主機截圖。上面、下面各一台車，兩位玩家各自控制一台。']
};
const scenarios={
  one:['library','第二台待機','一支手把就能選遊戲','只開第一台平板，從選單找標示 1 或 1–2 的遊戲。這時另一台平板可以繼續做自己的事。'],
  two:['race','','兩台都看得到整場比賽','《東方布偶賽車》在主機上把畫面分成上下兩半。兩台平板都會收到完整畫面，每人各開一台車。'],
  apart:['library','沒有第二個桌面','這套配置只有一個桌面','同時開兩款遊戲也無法把視窗和兩支手把分給兩台平板。想玩不同遊戲，可以先輪流，或另外準備一台主機。']
};
const group=document.querySelector('.setup');
const screenshot=document.querySelector('.showcase a');
function select(button) {
  for(const item of button.parentNode.querySelectorAll('button')) item.setAttribute('aria-pressed',String(item===button));
}
for(const btn of document.querySelectorAll('button[data-mode]')) btn.addEventListener('click',()=>{
  select(btn);
  const key=btn.dataset.mode;
  const [scene,secondary,title,body]=scenarios[key];
  group.dataset.mode=key;
  for(const img of group.querySelectorAll('img')) {
    img.src='./image/'+scene+'.jpg';
    img.alt=secondary && img.closest('.second') ? '' : views[scene][0];
  }
  group.querySelector('.screen-note').textContent=secondary;
  document.querySelector('#conclusion').textContent=title;
  document.querySelector('#explain').textContent=body;
});
for(const btn of document.querySelectorAll('button[data-view]')) btn.addEventListener('click',()=>{
  select(btn);
  const scene=btn.dataset.view;
  const img=screenshot.querySelector('img');
  screenshot.href=img.src='./image/'+scene+'.jpg';
  img.alt=views[scene][0];
  document.getElementById('shotcap').textContent=views[scene][1];
});
