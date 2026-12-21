// 面板、曲線、鍵盤和其他互動。所有控制項共用同一份 state。
'use strict';
{
  const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), half = (x) => Math.round(x * 2) / 2;
  const db = (x) => `${half(x)} dB`, signed = (x) => (x > 0 ? '+' : '') + db(x);

  const modes = [{ name: '音樂', bands: Array(10).fill(0) }, { name: '電影', bands: [0, 0, 0, 0, 0, 0, 2, 1, 0, 0] }, { name: '遊戲', bands: [0, 0, 0, -2, 0, 0, 1, 3, 1, 0] }];
  const state = { front: 0, sub: -6, limit: 0, master: 40, bass: 0, mid: 0, treble: 0, cross: 80, mode: 0, eqOn: true, frontMute: false, subMute: false, masterMute: false };
  const engine = new Sound();
  let sound, dirty = true, hover = -1;
  const peakUntil = { front: 0, sub: 0 };
  // 推桿和板模都只改 draft，按「儲存」才放進模式。和軟體的規則相同。
  let draft = null;
  const heard = () => draft ?? modes[state.mode], bands = () => heard().bands;
  function listen(name, to) { const own = modes[state.mode]; draft = name === own.name && to.every((v, i) => v === own.bands[i]) ? null : { name, bands: to, adjusted: name === heard().name }; state.eqOn = true; update(); }
  const move = (i, v) => listen(heard().name, bands().map((old, n) => n === i ? v : old));
  const range = { front: () => [-12, 0], sub: () => [state.limit - 12, state.limit], master: () => [0, 100], bass: () => [-6, 6], mid: () => [-6, 6], treble: () => [-6, 6], cross: () => [40, 200], limit: () => [-24, 0] };
  const rangeText = (top) => `${top - 12} ～ ${top} dB`;
  const show = { front: db, sub: db, limit: rangeText, master: (x) => `${x}%`, bass: signed, mid: signed, treble: signed, cross: (x) => `${x} Hz` };

  /* ── 10 段推桿 ── */
  const eq = $('#eq');
  if(eq) BAND_HZ.forEach((hz, i) => {
    const label = document.createElement('label'), out = document.createElement('output'), input = document.createElement('input'), name = document.createElement('span');
    Object.assign(input, { type: 'range', min: -12, max: 12, step: .5, id: `band-${hz}` }); input.setAttribute('aria-label', `${bandName(hz)} Hz`); input.setAttribute('aria-orientation', 'vertical');
    input.style.setProperty('--c', BAND_COLOR[i]); name.textContent = bandName(hz); name.style.color = BAND_COLOR[i];
    input.addEventListener('input', () => move(i, +input.value));
    input.addEventListener('dblclick', () => move(i, 0));
    label.append(out, input, name); eq.append(label);
  });

  /* ── 一次更新所有畫面 ── */
  function fill(input, value, min, max, centered) {
    const p = (value - min) / (max - min) * 100;
    input.style.setProperty('--a', centered ? `${Math.min(50, p)}%` : '0%'); input.style.setProperty('--b', centered ? `${Math.max(50, p)}%` : `${p}%`);
  }

  function update() {
    state.sub = clamp(state.sub, state.limit - 12, state.limit);
    sound = soundOf(state, bands(), engine.rate);
    for (const input of $$('[data-k]')) {
      const key = input.dataset.k, [min, max] = range[key]();
      Object.assign(input, { min, max }); input.value = state[key]; input.setAttribute('aria-valuetext', show[key](state[key]));
      fill(input, state[key], min, max, 'mid' in input.dataset);
      input.style.setProperty('--c', state[`${key}Mute`] ? 'var(--red)' : 'var(--blue)');
    }
    for (const out of $$('[data-o]')) out.textContent = show[out.dataset.o](state[out.dataset.o]);
    $$('[data-ticks=sub] i').forEach((el, i) => { el.textContent = state.limit - 12 + i * 6; });
    for (const b of $$('[data-mute]')) b.setAttribute('aria-pressed', state[`${b.dataset.mute}Mute`]);
    for (const b of $$('[data-mode]')) { const on = state.eqOn && +b.dataset.mode === state.mode; b.setAttribute('aria-pressed', on && !draft); b.classList.toggle('trying', on && !!draft); b.textContent = modes[+b.dataset.mode].name; }
    if(eq) {
      $('#bypass').textContent = !state.eqOn ? 'Bypass' : draft ? `正在聽${draft.adjusted ? '調整過的' : ''}「${draft.name}」` : '';
      const own = modes[state.mode].name;
      $('#store-note').textContent = draft ? `「${own}」還沒換成這組。按「儲存」才會換，按「${own}」按鈕回到原本的。` : '拖推桿、選板模都只是試聽，按「儲存」才放進模式按鈕。'; $('#store').disabled = !draft;
      eq.classList.toggle('off', !state.eqOn);
      $$('input', eq).forEach((input, i) => { const v = bands()[i]; input.value = v; fill(input, v, -12, 12, true); input.previousSibling.textContent = v > 0 ? `+${v}` : v; input.setAttribute('aria-valuetext', signed(v)); });
    }
    for (const k of $$('[data-knob]')) {
      const key = k.dataset.knob, [min, max] = range[key]();
      k.style.setProperty('--turn', `${-135 + (state[key] - min) / (max - min) * 270}deg`); k.classList.toggle('mute', !!state[`${key}Mute`]);
      for (const [a, v] of [['valuemin', min], ['valuemax', max], ['valuenow', state[key]], ['valuetext', state[`${key}Mute`] ? '靜音' : show[key](state[key])]]) k.setAttribute(`aria-${a}`, v);
    }
    engine.apply(state, sound); if(eq) drawRack(); drawSplit();
    if(lim){ lim.min=-24; lim.value=state.limit; vol.min=state.limit-12; vol.max=state.limit; vol.value=state.sub; drawLimit(); } dirty = true;
  }

  for (const input of $$('[data-k]')) {
    input.addEventListener('input', () => { state[input.dataset.k] = +input.value; update(); });
    if ('mid' in input.dataset) input.addEventListener('dblclick', () => { state[input.dataset.k] = 0; update(); });
  }
  for (const b of $$('[data-mute]')) b.addEventListener('click', () => { state[`${b.dataset.mute}Mute`] = !state[`${b.dataset.mute}Mute`]; update(); });
  for (const b of $$('[data-mode]')) b.addEventListener('click', () => { const m = +b.dataset.mode; if (m === state.mode && !draft) state.eqOn = !state.eqOn; else Object.assign(state, { mode: m, eqOn: true }); draft = null; update(); });
  $('#store')?.addEventListener('click', () => { if (draft) modes[state.mode] = { name: draft.name, bands: draft.bands }; draft = null; update(); });
  for (const b of $$('[data-step]')) b.addEventListener('click', () => { const key = b.dataset.step; state[key] = clamp(state[key] + +b.dataset.d, ...range[key]()); update(); });
  $('#tone-reset')?.addEventListener('click', () => { state.bass = state.mid = state.treble = 0; update(); });

  const presets = {
    flat: { bands: Array(10).fill(0) },
    voice: { bass: -2, mid: 2.5, treble: .5, bands: [0, 0, 0, -1.5, 0, 1, 2, 1.5, 0, 0] },
    night: { sub: -3, bands: Array(10).fill(0) },
    boost: { bands: [5,5,3,1,0,0,0,0,0,0] },
    max: { bass: 6, mid: 6, treble: 6, bands: Array(10).fill(12) },
  };
  for (const b of $$('[data-preset]')) b.addEventListener('click', () => {
    const { bands: wanted, ...rest } = presets[b.dataset.preset];
    Object.assign(state, { front: 0, limit: 0, sub: -6, bass: 0, mid: 0, treble: 0, cross: 80, mode: 0, eqOn: true, frontMute: false, subMute: false }, rest);
    if(b.dataset.preset==='night') state.master=Math.min(24,state.master);
    $('#status').textContent=({night:'夜間補償示範　總音量降至 24% 以下，SUB 從 −6 dB 補到 −3 dB。',max:'全部拉滿示範　為避免音量突然過大，先將網頁總音量降至 20% 以下。',flat:'音色與 EQ 已歸零。分頻回到 80 Hz，SUB 回到 −6 dB，總音量保持不變。',voice:'人聲往前　加強中頻、稍微減少低音。',boost:'低音加強　提高 31、63、125 和 250 Hz。'})[b.dataset.preset];
    if (b.dataset.preset === 'max') state.master = Math.min(state.master, 20); // 拉滿會大聲很多，不要嚇到人。
    draft=null; listen(b.textContent,[...wanted]);
  });

// 每頁共用同一份 DSP 和播放控制。分頁間只帶入所選板模，不自動播放。
  const params = new URLSearchParams(location.search);
  function loadTemplate(id) {
    if(!Object.hasOwn(library,id)) return;
    const item = library[id];
    draft=null;
    listen(item.title,[...item.values]);
    if(draft) draft.adjusted=false;
    update();
  }
  for (const card of $$('[data-eq]')) {
    const id = card.dataset.eq.split('/').pop().split('.')[0], item = library[id];
    const x = i=>13.5+i*27, y = v=>42-v*5.2, button = $('button',card);
    $('svg',card).innerHTML = '<path d="M0 42H270" stroke="#3F3F46" stroke-width="1.5"/>'+item.values.map((v,i)=>`<path d="M${x(i)} 42V${y(v)}" stroke="${BAND_COLOR[i]}" stroke-width="9" opacity=".45"/><circle cx="${x(i)}" cy="${y(v)}" r="5.5" fill="${BAND_COLOR[i]}"/>`).join('');
    // file:// 直接連到本機 JSON 會在部分瀏覽器中開啟檔案，改以同一組數值產生下載。
    if(location.protocol==='file:'){
      const data=Object.fromEntries(BAND_HZ.map((hz,i)=>[hz,item.values[i]]));
      $('a[download]',card).href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'}));
    }
    button.disabled=false;
    button.onclick=async()=>{
      const stop=card.classList.contains('active') && engine.playing;
      $$('.cards .active').forEach(el=>el.classList.remove('active'));
      card.classList.add('active');
      $('#edit').href='demo.html?eq='+id;
      $('#current').textContent='已選擇　'+item.title;
      loadTemplate(id);
      if (stop || !engine.playing) await play(!stop);
      markTemplate();
    };
  }
  function markTemplate(){
    for(const el of $$('[data-eq]')){
      const current=engine.playing && el.classList.contains('active');
      const b=$('button',el);
      b.textContent=current?'停止':'試聽';
      b.setAttribute('aria-label',b.textContent+$('h3',el).textContent);
    }
  }

  const layouts=[['cross','sub','master'],['front','sub','master'],['bass','mid','treble']];
  function layout(n){
    $$('[data-layout]').forEach((b,i)=>b.setAttribute('aria-pressed',n===i));
    $$('[data-knob]').forEach((k,i)=>{
      const key = layouts[n][i];
      k.dataset.knob=key;
      $('span',k).textContent=key==='cross'?'分頻':key.toUpperCase();
      k.setAttribute('aria-label',titles[key]+'旋鈕');
    });
    update();
  }
  for(const b of $$('[data-layout]')) b.onclick=()=>layout(Number(b.dataset.layout));
  function drawSplit(){
    const svg=$('#crossover');
    if(!svg) return;
    const X=f=>28+400*Math.log(f/20)/Math.log(25);
    const Y=d=>44-Math.max(-33,d)*4;
    const trace=(sub)=>Array.from({length:201},(_,i)=>{
      const hz=20*25**(i/200);
      return (i?'L':'M')+(28+i*2)+' '+Y(slopeDb(sub?hz/state.cross:state.cross/hz)).toFixed(2);
    }).join(' ');
    const cx=X(state.cross);
    svg.innerHTML=`<g stroke="#383b45">${[0,-6,-12,-24,-33].map(d=>'<path d="M28 '+Y(d)+'h400"/>').join('')}</g>
      <path stroke-dasharray="4 5" stroke="#a8a8b3" d="M${cx} 34V176"/>
      <g fill="none" stroke-width="3.5"><path d="${trace(true)}" stroke="#60a5fa"/><path d="${trace(false)}" stroke="#f4f4f5"/></g>
      <g font-size="14" fill="#a8a8b3" text-anchor="middle">${[20,40,80,120,200,500].map(f=>'<text x="'+X(f)+'" y="200">'+f+'</text>').join('')}
      <text x="51" y="24" fill="#60a5fa">SUB</text><text x="400" y="24" fill="#f4f4f5">FRONT</text><text x="${cx}" y="24" fill="#fff">${state.cross} Hz</text></g>`;
    for(const b of $$('[data-hz]')) b.setAttribute('aria-pressed',+b.dataset.hz===state.cross);
  }
  for(const b of $$('[data-hz]')) b.onclick=()=>{state.cross=+b.dataset.hz;update();};

  /* ── 播放 ── */
  let preparing = false, cancelled = false;
  async function play(on = !engine.playing) {
    if (preparing) { if(!on) cancelled=true; return; }
    cancelled=false;
    if (on) {
      preparing = true; for (const t of $$('[data-play-text]')) t.textContent = '準備中';
      try { await engine.start(); if(cancelled) engine.stop(); } catch(err) {
        engine.stop();
        for(const t of $$('[data-play-text]')) t.textContent='重試播放';
        const msg=$('#status')||$('#current')||$('.tip')||$('.hint');
        if(msg) msg.textContent='無法播放，請確認瀏覽器允許音訊後再試。';
        return;
      } finally { preparing = false; }
      update();
    } else engine.stop();
    document.body.classList.toggle('playing', engine.playing);
    for (const t of $$('[data-play-text]')) t.textContent = engine.playing ? '停止' : '播放聲音';
    markTemplate();
    if ($('[data-act=play]')) $('[data-act=play]').textContent = engine.playing ? '暫停' : '播放'; dirty = true;
  }
  for (const b of $$('[data-play]')) b.addEventListener('click', () => play());
  function choose(source) {
    engine.source = source; for (const b of $$('[data-src]')) b.setAttribute('aria-pressed', b.dataset.src === source);
    if (engine.playing) play(true);
  }
  for (const b of $$('[data-src]')) b.addEventListener('click', () => choose(b.dataset.src));

  /* ── 畫布 ── */
  function fit(canvas) {
    const ratio = Math.min(2, devicePixelRatio || 1), { clientWidth: w, clientHeight: h } = canvas;
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) { canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); }
    const ctx = canvas.getContext('2d'); ctx.setTransform(ratio, 0, 0, ratio, 0, 0); return [ctx, w, h];
  }

  const hero = $('#prism'), pitch = $('.pitch'), floor = () => pitch.offsetTop, graph = $('#graph'), seen = new Set();
  const watch = new IntersectionObserver((list) => { for (const e of list) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); dirty = true; });

  const resize = new ResizeObserver(() => { dirty = true; }); for (const el of [hero,graph]) if (el) { resize.observe(el); watch.observe(el); }

  function touch(e) {
    const box = hero.getBoundingClientRect(), g = prismLayout(box.width, box.height, floor()), x = e.clientX - box.left, y = e.clientY - box.top;
    let found = -1, best = 1e9;
    if (x > g.x + g.size * .5) g.ends.forEach((end, i) => { const u = clamp((x - g.x) / (g.right - g.x), 0, 1), yy = g.y + (end.y - g.y) * (1 - (1 - u) ** 2.1), d = Math.abs(y - yy); if (d < best && d < Math.max(16, end.room * .6)) { best = d; found = i; } });
    if (found === hover) return; hover = found; engine.touchBand(found); dirty = true;
  }
  hero?.addEventListener('pointermove', touch); hero?.addEventListener('pointerdown', touch);
  for (const name of ['pointerleave', 'pointercancel']) hero?.addEventListener(name, () => { hover = -1; engine.touchBand(-1); dirty = true; });

  const LOW = 20, HIGH = 20000, TOP = 21, BOTTOM = -33;
  function drawGraph() {
    if(!graph.clientWidth || !graph.clientHeight) return;
    const [ctx, w, h] = fit(graph), bottom = h - 24, X = (hz) => Math.log(hz / LOW) / Math.log(HIGH / LOW) * w, Y = (v) => (TOP - v) / (TOP - BOTTOM) * bottom;
    const spectrum = ctx.createLinearGradient(0, 0, w, 0); BAND_HZ.forEach((hz, i) => spectrum.addColorStop(X(hz) / w, BAND_COLOR[i]));
    ctx.clearRect(0, 0, w, h); ctx.font = '13px Archivo, sans-serif'; ctx.lineJoin = 'round';
    ctx.lineWidth = 1; ctx.strokeStyle = '#2A2B32'; ctx.fillStyle = '#A8A8B3'; ctx.textBaseline = 'alphabetic';
    for (const v of [12, 0, -12, -24]) { ctx.beginPath(); ctx.moveTo(0, Y(v)); ctx.lineTo(w, Y(v)); ctx.stroke(); ctx.fillText(v > 0 ? `+${v}` : v, 0, Y(v) - 5); }
    for (const hz of [31, 125, 500, 2000, 8000]) { ctx.textAlign = 'center'; ctx.fillText(bandName(hz), X(hz), h - 4); } ctx.textAlign = 'left';

    if (engine.playing) {
      engine.spectrum.getFloatFrequencyData(engine.bins); const per = engine.rate / engine.spectrum.fftSize, n = Math.max(24, Math.floor(w / 11));
      ctx.fillStyle = spectrum; ctx.globalAlpha = .42;
      for (let i = 0; i < n; i++) {
        const from = LOW * (HIGH / LOW) ** (i / n), to = LOW * (HIGH / LOW) ** ((i + 1) / n); let top = -120;
        for (let k = Math.floor(from / per); k <= Math.min(engine.bins.length - 1, Math.ceil(to / per)); k++) top = Math.max(top, engine.bins[k]);
        const tall = clamp((top + 88 + Math.log2(from / LOW) * 2.4) / 76, 0, 1) * bottom * .86; ctx.fillRect(i * w / n + 1, bottom - tall, w / n - 2, tall);
      }
      ctx.globalAlpha = 1;
    }
    const line = (f, color, width, dash = []) => { ctx.beginPath(); for (let px = 0; px <= w; px += 2) { const y = Math.min(bottom + 4, Y(f(LOW * (HIGH / LOW) ** (px / w)))); px ? ctx.lineTo(px, y) : ctx.moveTo(px, y); } ctx.setLineDash(dash); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); ctx.setLineDash([]); };
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, bottom); ctx.clip();
    ctx.beginPath(); ctx.moveTo(0, Y(0)); for (let px = 0; px <= w; px += 3) ctx.lineTo(px, Y(sound.tone(LOW * (HIGH / LOW) ** (px / w)))); ctx.lineTo(w, Y(0)); ctx.closePath(); ctx.globalAlpha = .3; ctx.fillStyle = spectrum; ctx.fill(); ctx.globalAlpha = 1;
    if (!state.subMute) line(sound.sub, '#60A5FA', 3.5);
    if (!state.frontMute) line(sound.front, '#F4F4F5', 3.5);
    ctx.restore();
  }

  let frameTime = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const moving = !calm.matches || engine.playing;
    if (seen.has(hero) && (moving || dirty)) {
      if (!calm.matches) frameTime = now / 1000;
      const [ctx, w, h] = fit(hero), gains = BAND_HZ.map((hz) => clamp(sound.tone(hz), -12, 12));
      drawPrism(ctx, w, h, frameTime, { gains, hover, floor: floor(), levels: engine.playing ? engine.levels() : null, wave: engine.playing ? engine.waveform() : null });
    }
    if (seen.has(graph) && (engine.playing || dirty)) drawGraph();
    if(graph) for (const which of ['front', 'sub']) {
      if (graph.clientWidth && engine.playing && engine.isPeaking(which)) peakUntil[which] = now + 500;
      $(`#peak-${which}`).classList.toggle('on', now < peakUntil[which]);
    }
    dirty = false;
  }

  /* ── 機架上的小螢幕 ── */
  const svg = (id, html) => { $(id).innerHTML = html; };
  const curve = (f, color, zero = 44, perDb = 2.2) => `<polyline fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" points="${Array.from({ length: 81 }, (_, i) => `${i * 4},${clamp(zero - f(20 * 1000 ** (i / 80)) * perDb, 2, 86).toFixed(1)}`).join(' ')}"/>`;
  function drawRack() {
    const zero = '<path d="M0 44H320" stroke="#2A2B32" stroke-width="2"/>', text = (x, y, t, c = '#A8A8B3', a = 'start') => `<text x="${x}" y="${y}" font-size="15" fill="${c}" text-anchor="${a}">${t}</text>`;
    const center = state.eqOn && state.mode === 1 ? 6 : 4, around = state.eqOn && state.mode === 2 ? 5 : 3;
    svg('#u-mix', `<g fill="none" stroke-linecap="round"><path d="M60 20C150 20 170 32 250 32M60 68C150 68 170 56 250 56" stroke="#F4F4F5" stroke-width="5"/><path d="M60 44C150 44 170 32 250 32M60 44C150 44 170 56 250 56" stroke="#60A5FA" stroke-width="${center}"/><path d="M60 80C170 88 190 60 250 56M60 8C170 0 190 28 250 32" stroke="#64646D" stroke-width="${around}"/></g>${text(14, 49, '中置', '#60A5FA')}${text(262, 37, '左')}${text(262, 61, '右')}`);
    svg('#u-tone', zero + curve(sound.toneOnly, '#F4F4F5'));
    svg('#u-eq', BAND_HZ.map((_, i) => { const v = state.eqOn ? bands()[i] : 0, x = 25 + i * 30; return `<path d="M${x} 10V78" stroke="#2A2B32" stroke-width="4"/><path d="M${x} 44V${44 - v * 2.7}" stroke="${BAND_COLOR[i]}" stroke-width="4"/><rect x="${x - 9}" y="${39.5 - v * 2.7}" width="18" height="9" rx="3" fill="${state.eqOn ? BAND_COLOR[i] : '#64646D'}"/>`; }).join(''));
    const cut = (f) => (hz) => f(hz); svg('#u-cross', curve(cut((hz) => slopeDb(hz / state.cross)), '#60A5FA', 14, 1.9) + curve(cut((hz) => slopeDb(state.cross / hz)), '#F4F4F5', 14, 1.9) + text(312, 76, `${state.cross} Hz`, '#F4F4F5', 'end'));
    const bar = (y, name, v, min, color, mute) => `${text(14, y + 11, name)}<rect x="78" y="${y}" width="178" height="12" rx="6" fill="#3F3F46"/><rect x="78" y="${y}" width="${Math.max(0, (v - min) / 12 * 178)}" height="12" rx="6" fill="${mute ? '#F87171' : color}"/>${text(312, y + 12, mute ? '靜音' : half(v), '#F4F4F5', 'end')}`;
    svg('#u-out', bar(22, 'FRONT', state.front, -12, '#F4F4F5', state.frontMute) + bar(54, 'SUB', state.sub, state.limit - 12, '#60A5FA', state.subMute));
    const a = (-135 + state.master * 2.7) * Math.PI / 180, at = (r, t) => `${(62 + Math.sin(t) * r).toFixed(1)} ${(46 - Math.cos(t) * r).toFixed(1)}`, from = -135 * Math.PI / 180;
    svg('#u-master', `<path d="M${at(32, from)}A32 32 0 1 1 ${at(32, -from)}" fill="none" stroke="#3F3F46" stroke-width="7" stroke-linecap="round"/><path d="M${at(32, from)}A32 32 0 ${state.master > 66 ? 1 : 0} 1 ${at(32, a)}" fill="none" stroke="#60A5FA" stroke-width="7" stroke-linecap="round"/><path d="M62 46L${at(21, a)}" stroke="#F4F4F5" stroke-width="5" stroke-linecap="round"/><text x="120" y="56" font-size="30" font-weight="700" fill="#F4F4F5">${state.masterMute ? '靜音' : `${state.master}%`}</text>`);
  }

  /* ── SUB 範圍：12 dB 整段往上或往下移 ── */
  const lim = $('#lim'), vol = $('#vol');
  function drawLimit() {
    const top = +lim.value, low = top - 12, now = clamp(+vol.value, low, top), place = (v) => `${-v / 36 * 100}%`; // 整根是 0 到 -36 dB。
    Object.assign(vol, { min: low, max: top }); vol.value = now;
    fill(lim, top, -24, 0); fill(vol, now, low, top);
    $('#lim-v').textContent = rangeText(top); $('#vol-v').textContent = db(now); lim.setAttribute('aria-valuetext', `${db(low)} 到 ${db(top)}`); vol.setAttribute('aria-valuetext', db(now));
    for (const [id, v, text] of [['#t-range', top], ['#t-sub', now], ['#n-top', top, db(top)], ['#n-low', low, db(low)], ['#n-sub', now, `SUB ${db(now)}`]]) { $(id).style.top = place(v); if (text) $(id).textContent = text; }
  }
  for(const input of [lim,vol].filter(Boolean)) input.oninput=()=>{
    if(input===lim) state.limit=+lim.value;
    else state.sub=+vol.value;
    update();
  };

  /* ── 巨集鍵盤和畫面上的提示 ── */
  let osdTimer;
  function osd(title, value, fraction, { centered = false, mute = false } = {}) {
    const box = $('#osd'), bar = $('#osd-b'); $('#osd-t').textContent = title; $('#osd-v').textContent = mute ? '靜音' : value;
    bar.parentElement.style.visibility = fraction == null ? 'hidden' : 'visible';
    if (fraction != null) { const p = fraction * 100; bar.style.left = centered ? `${Math.min(50, p)}%` : 0; bar.style.width = centered ? `${Math.abs(p - 50)}%` : `${p}%`; }
    box.classList.toggle('mute', mute); box.classList.add('on'); clearTimeout(osdTimer); osdTimer = setTimeout(() => box.classList.remove('on'), 1500);
  }
  const titles = { cross: '分頻點', front: 'FRONT 主喇叭', sub: 'SUB 重低音', master: 'MASTER 總音量', bass: '低音', mid: '中音', treble: '高音' };
  function nudge(key, delta) {
    const [min, max] = range[key](); state[key] = clamp(state[key] + delta, min, max); if (delta > 0 && `${key}Mute` in state) state[`${key}Mute`] = false;
    update(); report(key);
  }
  function report(key) {
    const [min, max] = range[key](), centered = min === -max;
    osd(titles[key], show[key](state[key]), (state[key] - min) / (max - min), { centered, mute: !!state[`${key}Mute`] });
  }
  for (const k of $$('[data-knob]')) {
    const step = () => ({cross:5,master:2}[k.dataset.knob] ?? .5); let x = null, moved = false;
    const press = () => { const key=k.dataset.knob;
      if (key==='cross') state.cross=80;
      else if (['bass','mid','treble'].includes(key)) state[key]=0;
      else state[`${key}Mute`] = !state[`${key}Mute`];
      update(); report(key);
    };
    k.addEventListener('pointerdown', (e) => { x = e.clientX; moved = false; k.setPointerCapture(e.pointerId); });
    k.addEventListener('pointermove', (e) => { if (x === null) return; const turns = Math.trunc((e.clientX - x) / 7); if (turns) { x += turns * 7; moved = true; nudge(k.dataset.knob, turns * step()); } });
    k.addEventListener('pointerup', () => { if (x !== null && !moved) press(); x = null; }); k.addEventListener('pointercancel', () => { x = null; });
    k.addEventListener('keydown', (e) => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) nudge(k.dataset.knob, d * step()); else if (e.key === 'Enter' || e.key === ' ') press(); else return; e.preventDefault(); });
  }
  const sources = ['band', 'low', 'noise'];
  for (const b of $$('[data-act]')) b.addEventListener('click', async () => {
    const act = b.dataset.act;
    if (act in titles) return nudge(act, +b.dataset.d);
    if (act === 'play') await play(); else choose(sources[(sources.indexOf(engine.source) + (act === 'next' ? 1 : 2)) % 3]);
    osd('播放控制', act === 'play' ? (engine.playing ? '播放' : '暫停') : act === 'next' ? '下一首' : '上一首', null);
  });


  document.addEventListener('switchview',e=>{
    if(document.body.dataset.page==='listening'){
      play(false);
      if(e.detail==='controls'){state.sub=-6;update();}
      if(e.detail==='cross') {Object.assign(state,{sub:-12,subMute:false,frontMute:false,masterMute:false,front:0,bass:0,mid:0,treble:0});update();}
    }
    dirty=true;
  });
  addEventListener('pagehide',()=>play(false));
  if($('#crossover') && !$('#cross').hidden) state.sub=-12;
  layout(0);
  if(eq && params.has('eq')) loadTemplate(params.get('eq'));
  if(eq && params.get('p')==='night') $('[data-preset=night]').click();
  if(hero || graph) requestAnimationFrame(frame);
  document.fonts?.ready.then(() => { dirty = true; });
}
