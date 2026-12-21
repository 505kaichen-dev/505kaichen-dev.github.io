// 主視覺：一道聲波射入稜鏡，拆成十個頻段。首頁封面也用同一段程式畫。
'use strict';
const BAND_HZ = [31, 63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
const BAND_COLOR = ['#4D7DFF', '#4A9BFF', '#2FB9F5', '#22D3C5', '#3DDC84', '#B5E048', '#FFD23F', '#FF9F3D', '#FF6B4A', '#FF4D8D'];
const bandName = (hz) => hz < 1000 ? String(hz) : hz / 1000 + 'k';

/** 畫面的幾何：稜鏡位置和十條線的終點。 */
function prismLayout(w, h, floor = h) { // floor：文字從哪裡開始，稜鏡留在它上面。
  const narrow = w < 760;
  const size = Math.min(narrow ? w * .3 : w * .19, h * (narrow ? .17 : .27), (floor - 110) / 1.02);
  const x = narrow ? w * .25 : w * .43, y = Math.min(h * (narrow ? .27 : .37), floor - 34 - size * .4);
  const top = narrow ? 84 : h * .13, bottom = narrow ? Math.min(h * .5, floor - 12) : h * .9;
  const weight = BAND_HZ.map((_, i) => 1.9 * .86 ** i + .42), total = weight.reduce((a, b) => a + b);
  let at = bottom; // 31 Hz 在最下面，振幅大，留的空間也多。
  const ends = weight.map((v) => { const room = v / total * (bottom - top), mid = at - room / 2; at -= room; return { y: mid, room }; });
  return { narrow, size, x, y, ends, right: w - (narrow ? 34 : Math.max(58, w * .045)), scale: narrow ? .62 : Math.min(1.25, w / 1280) };
}

/**
 * @param view {gains:number[], levels:number[]|null, hover:number, wave:Uint8Array|null} gains 單位 dB，levels 為 0..1 的即時音量
 */
function drawPrism(ctx, w, h, time, view) {
  const g = prismLayout(w, h, view.floor), { x, y, size: s, ends, right, scale } = g;
  ctx.clearRect(0, 0, w, h);
  const apex = [x, y - s * .62], left = [x - s * .58, y + s * .4], rightCorner = [x + s * .58, y + s * .4];
  const onEdge = (a, b, yy) => a[0] + (b[0] - a[0]) * (yy - a[1]) / (b[1] - a[1]);
  const inX = onEdge(apex, left, y), outAt = (i) => { const yy = y - s * .13 + (9 - i) * s * .035; return [onEdge(apex, rightCorner, yy), yy]; };
  ctx.lineCap = ctx.lineJoin = 'round';

  // 射入的白色聲波：有聲音時用真正的波形。
  ctx.beginPath();
  for (let px = 0; px <= inX; px += 2) {
    const u = px / inX, env = Math.min(1, (1 - u) * 5);
    let v = 0;
    if (view.wave) v = (view.wave[Math.floor(u * (view.wave.length - 1))] - 128) / 128 * 52 * scale;
    else for (let i = 0; i < 6; i++) v += Math.sin(px / (64 * .62 ** i * scale + 2) - time * 2.6 + i * 1.7) * 9 * .72 ** i * scale;
    px ? ctx.lineTo(px, y + v * env) : ctx.moveTo(px, y + v * env);
  }
  stroke(ctx, '#FFFFFF', 9 * scale, .12); stroke(ctx, '#FFFFFF', 2.6 * scale, 1);

  // 十條射出的線。
  for (let i = 0; i < 10; i++) {
    const [x0, y0] = outAt(i), end = ends[i], level = view.levels ? .3 + 1.15 * view.levels[i] : .8;
    const boost = 10 ** ((view.gains[i] + (view.hover === i ? 9 : 0)) / 26);
    const amp = Math.min(end.room * .62, end.room * .4 * level * boost), length = 205 * .7 ** i * scale + 4, step = Math.max(1, Math.min(5, length / 9));
    ctx.beginPath(); ctx.moveTo(x0, y0);
    for (let px = x0; px <= right; px += step) {
      const u = (px - x0) / (right - x0), ease = u * u * (3 - 2 * u), fan = y0 + (end.y - y0) * (1 - (1 - u) ** 2.1);
      ctx.lineTo(px, fan + Math.sin((px - x0) / length * 6.283 - time * 3.1) * amp * Math.min(1, ease * 3.2));
    }
    stroke(ctx, BAND_COLOR[i], (view.hover === i ? 13 : 8) * scale, .16); stroke(ctx, BAND_COLOR[i], (view.hover === i ? 4 : 2.6) * scale, 1);
    ctx.fillStyle = BAND_COLOR[i]; ctx.font = `600 ${g.narrow ? 12 : 14}px Archivo, sans-serif`; ctx.textBaseline = 'middle';
    ctx.fillText(bandName(BAND_HZ[i]), right + 8, end.y);
  }

  // 玻璃：先畫內部的折射，再畫面和邊。
  ctx.save();
  ctx.beginPath(); ctx.moveTo(...apex); ctx.lineTo(...left); ctx.lineTo(...rightCorner); ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#191B22'; ctx.fill();
  for (let i = 0; i < 10; i++) {
    const a = outAt(i), b = outAt(Math.min(9, i + 1));
    ctx.beginPath(); ctx.moveTo(inX, y); ctx.lineTo(a[0] + 2, a[1] + s * .018); ctx.lineTo(b[0] + 2, b[1] - s * .018); ctx.closePath();
    ctx.globalAlpha = .5; ctx.fillStyle = BAND_COLOR[i]; ctx.fill();
  }
  ctx.globalAlpha = 1;
  const face = ctx.createLinearGradient(left[0], left[1], x + s * .3, apex[1]);
  face.addColorStop(0, 'rgba(255,255,255,.02)'); face.addColorStop(1, 'rgba(255,255,255,.2)');
  ctx.fillStyle = face; ctx.beginPath(); ctx.moveTo(...apex); ctx.lineTo(...left); ctx.lineTo(x - s * .1, y + s * .4); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(...apex); ctx.lineTo(...left); ctx.lineTo(...rightCorner); ctx.closePath(); stroke(ctx, '#DDE3F0', 2.4 * scale, .85);
  ctx.beginPath(); ctx.moveTo(x, y - s * .52); ctx.lineTo(x - s * .49, y + s * .345); stroke(ctx, '#FFFFFF', 1.2 * scale, .35);
  return g;
}

function stroke(ctx, color, width, alpha) {
  ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); ctx.globalAlpha = 1;
}
