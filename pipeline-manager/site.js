'use strict';

(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    window.PMicons[name] + '</svg>';
  all('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon); });

  // Both the feature selector and the full-screen tour use the same capture and copy.
  const screens = [
    {
      id: 'dashboard', title: '今日總覽',
      detail: '今天到期的報備排在已逾期的項目前面。季度圖下方有金額明細。5,490 萬商機裡，預估成交期在 2026 年的有 1,670 萬，其他年度有 3,820 萬。'
    },
    {
      id: 'welcome', title: '首次使用',
      detail: '新工作區可以直接建案，也可以先看一組範例。換電腦時，先從完整備份還原，就不用把舊案件重新輸入。'
    },
    {
      id: 'selection', title: '多案小計', icon: 'ChartColumn',
      detail: '澄岳、嶼川和禾霽三案合計 1,000 萬元。勾選就能核對預估小計，已簽約金額另計。封存的進行中案件不計入預估，已簽約實績保留。',
      caption: '勾選三筆商機，立即查看小計'
    },
    {
      id: 'inline', title: '快速修改', icon: 'PencilLine',
      detail: 'Alex 說下週一再追，點清單上的追蹤日期就能改。也可直接調整追蹤事項、等待對象、預估成交期和預估金額。按 Enter 儲存，Esc 取消。',
      caption: '單筆調整追蹤日期，保留原本的事項'
    },
    {
      id: 'batch', title: '批次調整', icon: 'CalendarClock',
      detail: '三個案件都要在下週一追蹤？勾好案件，按「批次調整」，只指定日期。預覽三案的變更再一起儲存，原有事項與等待對象會保留。',
      caption: '儲存前先比較原本與調整後的日期'
    },
    {
      id: 'filters', title: '常用檢視', icon: 'Focus',
      detail: '選 IBM、下季、P1 和 P2，範例中有兩案合計 545 萬。把條件存成常用檢視，「下季」就會隨日期更新。報備或日誌裡提到 IBM 的其他品牌案件不會混進來。',
      caption: '按案件品牌、成交期間與多個階段縮小清單'
    },
    {
      id: 'board', title: '案件看板',
      detail: '把進行中的案件按 P0 到 P3 排開。澄岳科技在 P2 已報價，卡片上就能看到金額、主責業務與報備提醒。',
      caption: '18 件商機，5 件在報價階段'
    },
    {
      id: 'brand', title: '品牌總覽',
      detail: '這週要和原廠確認 IBM 案況。打開品牌總覽，IBM 和 ibm 都會列入。勾起需要跟進的幾筆，逐案更新。',
      caption: '依案件品牌集中檢視 IBM 商機'
    },
    {
      id: 'review', title: '摘要複核',
      detail: '週一寫了「等原廠報價」，週四進入 P2。選「補上最新進展」把週四的報價記在週四，保留週一的原文。若只是改錯字，選「修訂原文」。'
    },
    {
      id: 'period', title: '週報期間與選案',
      detail: '選「本週」時，日期會跟著日曆更新。要保留原來的期間，請自行指定起日和迄日。本週有 6 件寫了摘要，取消勾選暫時不用討論的備份和端點防護案，留下 4 件。'
    },
    {
      id: 'meeting', title: '週會檢視', icon: 'Monitor',
      detail: '切到「週會檢視」，畫面只剩勾選的 4 件。金額預設隱藏，匯出週會報表也會沿用這個選擇。',
      caption: '只展示選好的案件與摘要，需要時再開啟金額'
    },
    {
      id: 'summary', title: '複製摘要',
      detail: '同事在群組問案況時，核對文字預覽再複製。一般週報會帶預估成交期，省略人員欄和私人日誌，預設也不附金額。',
      caption: '可分享的週報文字，不會自動傳送'
    },
    {
      id: 'analysis', title: '成交分析',
      detail: '範例裡有 9 件成交、3 件競標失敗，成交率為 75%。再看失敗原因，這次各有一案輸在交期、技術規格和價格。',
      caption: '範例年度統計，9 件成交、3 件競標失敗'
    }
  ];
  const path = screen => 'assets/screens/' + screen.id + '.png';
  const features = screens.filter(s => s.icon);
  const list = $('#feature-list');
  const mobileCopy = document.createElement('p');
  mobileCopy.className = 'mobile-copy';
  mobileCopy.setAttribute('aria-live','polite');
  $('.feature-stage').prepend(mobileCopy);
  const steps = features.map((s, i) => {
    const item = document.createElement('div');
    item.className = 'step';
    item.innerHTML = '<button type="button" aria-controls="desc-' + s.id + '">' +
      icon(s.icon) + '<span>' + s.title + '</span>' + icon('ChevronRight') +
      '</button><p id="desc-' + s.id + '">' + s.detail + '</p>';
    $('button', item).addEventListener('click', () => showFeature(i));
    list.append(item);
    return item;
  });

  let feature = 0;
  function showFeature(n) {
    feature = (n + features.length) % features.length;
    const s = features[feature];
    steps.forEach((item,i) => {
      const active = i === feature;
      item.setAttribute('aria-current', String(active));
      $('button',item).setAttribute('aria-expanded', String(active));
      $('p',item).hidden = !active;
    });
    mobileCopy.textContent = s.detail;
    $('#feature-picture').dataset.tour = s.id;
    $('#feature-picture').setAttribute('aria-label', '放大' + s.title + '畫面');
    $('#feature-img').src = path(s);
    $('#feature-img').alt = s.title + '，' + s.caption;
    $('#feature-caption').textContent = s.caption;
  }
  all('[data-shift]').forEach(btn => btn.addEventListener('click', () => {
    showFeature(feature + Number(btn.dataset.shift));
  }));
  showFeature(0);

  // Independent, local examples. Demo choices never write to the desktop app.
  const samples = all('#sample-deals input');
  function updateEstimate() {
    const included = samples.filter(box => box.checked);
    const amount = included.reduce((sum, box) => sum + Number(box.value), 0);
    $('#estimate-result span').textContent = '已選 ' + included.length + ' 件';
    $('#estimate-result strong').textContent = amount.toLocaleString('zh-TW');
  }
  samples.forEach(box => box.addEventListener('change', () => {
    updateEstimate();
    if (matchMedia('(max-width:880px)').matches) {
      $('#estimate-result').scrollIntoView({block:'nearest'});
    }
  }));
  $('#reset-estimate').addEventListener('click', () => {
    samples.forEach(box => { box.checked = box.defaultChecked; });
    updateEstimate();
  });
  updateEstimate();
  all('[data-example]').forEach(btn => btn.addEventListener('click', () => {
    all('[data-example]').forEach(tab => {
      tab.setAttribute('aria-pressed',String(tab === btn));
      $('#' + tab.dataset.example).hidden = tab !== btn;
    });
    $('#scenario').setAttribute('aria-labelledby', $('#' + btn.dataset.example + ' h2').id);
  }));

  // This calendar is a fixed week, with no access to the device date or real reports.
  const progress = $('#add-progress');
  const update = $('#quote-update');
  progress.addEventListener('click', () => {
    update.hidden = !update.hidden;
    progress.setAttribute('aria-expanded',String(!update.hidden));
    progress.textContent = update.hidden ? '補上最新進展' : '重設這筆示範';
  });
  const weekChecks = all('#week-rows input');
  const lastRow = weekChecks.at(-1).closest('label');
  const customRange = $('#fixed-range');
  let exampleDay = 17;
  function paintWeek() {
    const to = customRange.checked ? 17 : exampleDay;
    const count = to === 18 ? 3 : 2;
    all('[data-day]').forEach(day => day.setAttribute('aria-pressed',String(Number(day.dataset.day) === exampleDay)));
    all('.day-strip span').forEach((node, i) => {
      node.classList.toggle('in-scope', i + 14 <= to);
      node.classList.toggle('as-of', i + 14 === exampleDay);
    });
    $('#week-span').textContent = (customRange.checked ? '自訂' : '本週') + '　12/14 – 12/' + to;
    // The app keeps only selected rows still in scope. Newly eligible cases start unchecked.
    lastRow.hidden = count === 2;
    if (lastRow.hidden) weekChecks.at(-1).checked = false;
    const picked = weekChecks.filter(input => input.checked).length;
    const prompt = exampleDay === 17 ? '切到週五，看看新摘要會不會自動勾選。'
      : customRange.checked ? '日期固定到週四，週五的摘要留在範圍外。'
      : weekChecks.at(-1).checked ? '已選入週五新增的案件。' : '多了一則摘要。勾選沐野精密才會加入週報。';
    const result = $('#week-result');
    $('strong',result).textContent = '已選 ' + picked + ' / ' + count + ' 件';
    $('span',result).textContent = prompt;
  }
  all('[data-day]').forEach(btn => btn.addEventListener('click',e => {
    exampleDay = Number(btn.dataset.day);
    paintWeek();
    if(e.detail && matchMedia('(max-width:640px)').matches) $('#week-result').scrollIntoView({block:'nearest'});
  }));
  weekChecks.concat(customRange).forEach(check => check.addEventListener('change',paintWeek));
  paintWeek();

  // HTML source keeps the entire FAQ readable even without scripts.
  const topics = all('[data-topic]');
  const questions = all('.questions details');
  const seenTopics = new Set();
  let group;
  questions.forEach(question => {
    group = question.dataset.group || group;
    question.dataset.group = group;
  });
  function selectTopic(topic) {
    topics.forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.topic === topic)));
    questions.forEach(question => { question.hidden = question.dataset.group !== topic; });
    if (!seenTopics.has(topic)) {
      questions.find(question => !question.hidden).open = true;
      seenTopics.add(topic);
    }
  }
  topics.forEach(btn => btn.addEventListener('click',() => selectTopic(btn.dataset.topic)));
  $('.topics').hidden = false;
  selectTopic('start');

  const cases = {
    contact: {age:23, title:'仍會提醒案件停滯', icon:'Clock3',
      description:'昨天有聯絡，卻沒有新的決定。只記下這通電話，案件仍停在 23 天前的報價進度，超過 P2 的提醒門檻。'},
    missed: {age:23, follow:23, title:'今天再追，停滯提醒保留', icon:'Phone',
      description:'昨天按「未聯絡上，明天再追」，今天就會提醒你回電。上次談到案況還是 23 天前報價時，未接通不會重算天數。'},
    wait: {age:23, title:'暫停停滯提醒', icon:'CalendarClock',
      description:'把「等待對象」設為「預算核准」，排好下次追蹤日，勾選「暫停停滯提醒」。進展天數繼續累計。到約定日期，或清空等待對象後，會再檢查。'},
    advance: {age:1, title:'從昨天重新計算進展', icon:'CircleCheck',
      description:'假設昨天得知預算核准時就勾選「本次有實質進展」。即使仍在 P2，今天距離上次進展也只有 1 天。'}
  };
  function showCase(key) {
    const scenario = cases[key];
    for (const btn of all('[data-case]')) btn.setAttribute('aria-pressed', String(btn.dataset.case === key));
    $('#age').firstChild.nodeValue = scenario.age + ' ';
    $('#follow-age').firstChild.nodeValue = (scenario.follow ?? 1) + ' ';
    $('#flag').classList.toggle('warn', key === 'contact' || key === 'missed');
    $('#flag .icon').outerHTML = icon(scenario.icon);
    $('#flag-title').textContent = scenario.title;
    $('#case-description').textContent = scenario.description;
  }
  all('[data-case]').forEach(btn => btn.addEventListener('click', () => {
    showCase(btn.dataset.case);
    if (matchMedia('(max-width:880px)').matches) {
      $('#alerts .situ-example').scrollIntoView({block:'nearest'});
    }
  }));
  showCase('contact');

  const menu = $('#menu');
  const nav = $('#navigation');
  function toggleMenu(open) {
    nav.classList.toggle('expanded',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open ? '收合選單' : '展開選單');
    menu.innerHTML = icon(open ? 'X' : 'Menu');
  }
  menu.addEventListener('click', e => {
    toggleMenu(!nav.classList.contains('expanded'));
    if (e.detail === 0 && nav.classList.contains('expanded')) $('a',nav).focus();
  });
  document.addEventListener('click',e => {
    if (nav.classList.contains('expanded') && !e.composedPath().includes(menu)) toggleMenu(false);
  });
  document.addEventListener('focusin',e => {
    if (nav.classList.contains('expanded') && !menu.contains(e.target) && !nav.contains(e.target)) toggleMenu(false);
  });
  matchMedia('(max-width:880px)').addEventListener('change', () => toggleMenu(false));

  const tour = $('#tour');
  const stage = $('.tour-stage');
  const image = $('#tour-img');
  const magnify = $('#magnify');
  let slide = 0;
  function zoom(on, x = .5, y = .5) {
    stage.classList.toggle('zoomed',on);
    magnify.setAttribute('aria-pressed',String(on));
    magnify.setAttribute('aria-label',on ? '縮小畫面' : '放大畫面');
    magnify.innerHTML = icon(on ? 'ZoomOut' : 'ZoomIn');
    stage.scrollLeft = on ? x * image.offsetWidth - stage.clientWidth / 2 : 0;
    stage.scrollTop = on ? y * image.offsetHeight - stage.clientHeight / 2 : 0;
  }
  function showSlide(n) {
    slide = (n + screens.length) % screens.length;
    const s = screens[slide];
    zoom(false);
    $('#tour-title').textContent = s.title + ' · 範例資料';
    $('#tour-description').textContent = s.detail;
    $('#counter').textContent = (slide+1) + ' / ' + screens.length;
    image.height = s.id === 'dashboard' ? 846 : 940;
    image.alt = '實機畫面，' + s.title;
    image.src = path(s);
  }
  magnify.addEventListener('click', () => zoom(!stage.classList.contains('zoomed')));
  image.addEventListener('click', e => {
    // object-fit:contain can add letterboxing when the gallery is height-limited.
    const rect = image.getBoundingClientRect();
    const ratio = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
    const fx = .5 + (e.clientX - rect.left - rect.width/2) / (image.naturalWidth*ratio);
    const fy = .5 + (e.clientY - rect.top - rect.height/2) / (image.naturalHeight*ratio);
    zoom(!stage.classList.contains('zoomed'),fx,fy);
  });
  all('[data-slide]').forEach(btn => btn.addEventListener('click', () => showSlide(slide + Number(btn.dataset.slide))));
  document.addEventListener('keydown',e => {
    if (e.key === 'Escape' && nav.classList.contains('expanded')) {
      toggleMenu(false);
      menu.focus();
    }
    if (!tour.open || stage.classList.contains('zoomed')) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      showSlide(slide + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });

  function openDialog(dialog) {
    $('dialog[open]')?.close();
    if (nav.classList.contains('expanded')) {
      toggleMenu(false);
      menu.focus();
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  all('[data-tour]').forEach(btn => btn.addEventListener('click', () => {
    showSlide(screens.findIndex(s => s.id === btn.dataset.tour));
    openDialog(tour);
  }));
  all('[data-popup]').forEach(btn => btn.addEventListener('click', () => openDialog($('#'+btn.dataset.popup))));
  all('[data-close]').forEach(btn => btn.addEventListener('click', () => btn.closest('dialog').close()));
  all('dialog').forEach(dialog => dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  }));

  // Direct links are still local file URLs. Only known dialogs may open at startup.
  const panel = location.hash.slice(1);
  if (['guide','changes','privacy','support'].includes(panel)) openDialog(document.getElementById(panel));
})();
