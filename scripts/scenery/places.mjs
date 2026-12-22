import { Scene, el, poly, line, rect, circle, ellipse, smooth, mix } from './kit.mjs'
import { smoothV, car, tent, chalkWall } from './nature.mjs'
const f = v => Math.round(v * 10) / 10
const TURQ = '#2aa7a7', COBALT = '#2b5f9e', BRICK = '#d9b482'

// ---------------------------------------------------------------- Timurid parts, all in pixels
const arch = (x, base, w, h) => `M${f(x - w)} ${f(base)}V${f(base - h * .56)}C${f(x - w)} ${f(base - h * .8)} ${f(x - w * .45)} ${f(base - h * .9)} ${f(x)} ${f(base - h)}C${f(x + w * .45)} ${f(base - h * .9)} ${f(x + w)} ${f(base - h * .8)} ${f(x + w)} ${f(base - h * .56)}V${f(base)}z`
function dome(s, x, base, r, h, color, { ribs = 11, drum = r * .7, k = 1 } = {}) {
  const lit = s.side, d = `M${f(x - r * .93)} ${f(base)}C${f(x - r * 1.16)} ${f(base - h * .42)} ${f(x - r * .72)} ${f(base - h * .78)} ${f(x)} ${f(base - h)}C${f(x + r * .72)} ${f(base - h * .78)} ${f(x + r * 1.16)} ${f(base - h * .42)} ${f(x + r * .93)} ${f(base)}z`
  // drum with a tiled band
  s.add(rect(x - r * .88, base, r * 1.76, drum + 2, s.grad([s.c(BRICK, 0, lit > 0 ? -.3 : .2), s.c(BRICK, 0, .06), s.c(BRICK, 0, lit > 0 ? .22 : -.3)], false)), rect(x - r * .88, base + drum * .2, r * 1.76, drum * .34, s.c(COBALT, 0, -.05)))
  let t = ''; for (let i = 0; i < 12; i++) t += arch(x - r * .8 + i * r * 1.6 / 11, base + drum * .5, r * .035, drum * .24); s.add(el(t, s.c('#f4ead2')))
  s.add(el(d, s.grad([s.c(color, 0, lit > 0 ? -.38 : .3), s.c(color, 0, 0), s.c(color, 0, lit > 0 ? .3 : -.38)], false)))
  let rb = ''; for (let i = 1; i < ribs; i++) { const a = -1 + i * 2 / ribs, q = Math.sin(a * 1.45); rb += `M${f(x + q * r * .93)} ${f(base)}C${f(x + q * r * 1.16)} ${f(base - h * .42)} ${f(x + q * r * .72)} ${f(base - h * .78)} ${f(x)} ${f(base - h)}` }
  s.add(line(rb, s.c(color, 0, -.42), f(Math.max(1.4, r * .028)), 'opacity=".62"'), ellipse(x, base, r * .95, r * .06, s.c('#f4ead2')), line(`M${f(x)} ${f(base - h)}v${f(-r * .3)}`, s.c('#c9a24a'), f(r * .045)), circle(x, base - h - r * .16, r * .055, s.c('#e2bd5e')))
}
function tiles(s, x, y, w, h, n, colors) { // small star-and-cross band
  const u = h; let a = '', b = ''
  for (let i = 0; i < w / u; i++) { const cx = x + (i + .5) * u, cy = y + u / 2, q = u * .36; a += `M${f(cx - q)} ${f(cy)}L${f(cx)} ${f(cy - q)}L${f(cx + q)} ${f(cy)}L${f(cx)} ${f(cy + q)}z`; if (cx + u / 2 < x + w) b += `M${f(cx + u * .36)} ${f(cy)}h${f(u * .28)}` }
  s.add(rect(x, y, w, h, s.c(colors[0])), el(a, s.c(colors[1])), line(b, s.c(colors[2]), f(u * .16)))
}
function minaret(s, x, base, r, h, { cap = TURQ, bands = 6 } = {}) {
  const g = s.grad([s.c(BRICK, 0, s.side > 0 ? -.34 : .24), s.c(BRICK, 0, .05), s.c(BRICK, 0, s.side > 0 ? .26 : -.34)], false)
  s.add(poly([[x - r, base], [x - r * .72, base - h], [x + r * .72, base - h], [x + r, base]], g))
  for (let i = 1; i <= bands; i++) { const t = i / (bands + 1), w = r * (1 - .28 * t), y = base - h * t; s.add(rect(x - w, y - h * .03, w * 2, h * .028, s.c(i % 2 ? COBALT : TURQ)), line(`M${f(x - w)} ${f(y + h * .045)}L${f(x + w)} ${f(y - h * .002)}M${f(x - w)} ${f(y - h * .002)}L${f(x + w)} ${f(y + h * .045)}`, s.c(TURQ), 1.6, 'opacity=".7"')) }
  s.add(poly([[x - r * .72, base - h], [x - r * 1.02, base - h - r * .5], [x + r * 1.02, base - h - r * .5], [x + r * .72, base - h]], s.c(BRICK, 0, -.12)), rect(x - r * 1.05, base - h - r * .7, r * 2.1, r * .24, s.c(cap)))
}
function portal(s, x, base, w, h, { deep = '#3d3f5c', lit = 0 } = {}) { // tall pishtaq with a pointed iwan
  s.add(rect(x - w, base - h, w * 2, h, s.c('#e2c391', 0, lit)))
  const b = w * .13
  tiles(s, x - w, base - h, w * 2, b, 0, [COBALT, '#f0e3c4', TURQ]); tiles(s, x - w + b * .2, base - h + b * 1.15, w * 2 - b * .4, b * .6, 0, ['#e9d3a5', TURQ, COBALT])
  for (const k of [-1, 1]) { let d = ''; const cx = x + k * (w - b * .6), n = Math.floor((h - b * 2.4) / (b * .95)); s.add(rect(cx - b * .42, base - h + b * 2, b * .84, h - b * 2, s.c(COBALT, 0, .05))); for (let i = 0; i < n; i++) { const cy = base - h + b * 2.6 + i * b * .95; d += `M${f(cx - b * .28)} ${f(cy)}l${f(b * .28)} ${f(-b * .34)}l${f(b * .28)} ${f(b * .34)}l${f(-b * .28)} ${f(b * .34)}z` } s.add(el(d, s.c('#f0dfb8'))) }
  const aw = w * .62, ah = h * .77
  s.add(rect(x - aw * 1.12, base - ah * 1.05, aw * 2.24, ah * 1.05, s.c(TURQ, 0, .02)))
  let v = ''; for (let i = 0; i < 7; i++) for (const k of [-1, 1]) v += `M${f(x + k * aw * (1.02 - i * .13))} ${f(base - ah * (1.02 - .0 * i))}h${f(aw * .06)}v${f(aw * .06)}h${f(-aw * .06)}z`
  s.add(el(v, s.c('#f0e3c4')), el(arch(x, base, aw, ah), s.c('#f0dfb8')), el(arch(x, base, aw * .93, ah * .955), s.c(deep)))
  // half-dome shading inside and the door
  s.add(el(arch(x + aw * .12 * s.side, base, aw * .7, ah * .82), s.c(mix(deep, '#c49a6b', .3))), el(arch(x, base, aw * .3, ah * .42), s.night || s.light === 'dusk' ? '#ffcf7a' : s.c('#2c2f49')), el(arch(x, base, aw * .2, ah * .33), s.night || s.light === 'dusk' ? '#ffe7b0' : s.c('#1c2036')))
}
const lampGlow = (s, pts, r, o = .5) => { if (s.night || s.light === 'dusk') pts.forEach(([x, y]) => s.add(s.glow(x, y, r, '#ffcb74', o))) }
function plaza(s, y, a = '#e6cfa4', b = '#c9a97c') {
  const { W, H } = s; s.add(rect(0, y * H, W, H * (1 - y), s.grad([s.c(a), s.c(b)])))
  let d = ''; for (let i = -10; i <= 10; i++) d += `M${f(W * (.5 + i * .055))} ${f(y * H)}L${f(W * (.5 + i * .19))} ${H}`
  for (let i = 1; i < 7; i++) d += `M0 ${f((y + (1 - y) * (i / 7) ** 1.7) * H)}H${W}`
  s.add(line(d, s.c('#a98a63'), 2, 'opacity=".32"'))
}
function crowd(s, y, n, h = 40) { for (let i = 0; i < n; i++) s.hiker(.12 + s.r() * .76, y + s.r() * .05, h * (.9 + s.r() * .2), ['#28b0a6', '#d2693f', '#f0c35c', '#4d6fa3', '#e8e2d4'][i % 5], s.r() > .5 ? 1 : -1) }
const bush = (s, x, y, r, c = '#4c8059') => s.add([[-.7, 0, .62], [0, -.3, .8], [.7, 0, .6]].map(([a, b, k]) => circle(x + a * r, y + b * r, r * k, s.c(c, 0, a * .16 * s.side))).join(''))

export function turkistan(o) {
  const s = new Scene({ horizon: .7, sunX: .8, ...o }), v = o.view ?? 0, { W, H } = s, u = H / 1000 * [.84, .86, 1][v], B = .77 * H
  s.sky(); if (s.light === 'day') s.puff(.16, .24, 190, .8); s.wisps(4, .08, .4)
  s.hill(.7, .01, 3, '#b9ab7a', { far: .3 }); for (let i = 0; i < 26; i++) bush(s, s.r() * W, .755 * H, (18 + s.r() * 22) * u, '#5f8a68')
  plaza(s, .765); const cx = [.5, .47, .54][v] * W
  if (v === 0) { // the great portal with the dome behind
    dome(s, cx, B - 500 * u, 165 * u, 215 * u, TURQ, { drum: 130 * u, ribs: 14 })
    s.add(rect(cx - 480 * u, B - 330 * u, 960 * u, 332 * u, s.c('#d5b07d', 0, -.04))); tiles(s, cx - 480 * u, B - 330 * u, 960 * u, 26 * u, 0, [COBALT, '#f0e3c4', TURQ])
    for (const k of [-1, 1]) for (const [d, h] of [[300, 210], [405, 210]]) s.add(el(arch(cx + k * d * u, B, 38 * u, h * u), s.c('#b98c5e')), el(arch(cx + k * d * u, B, 30 * u, h * .92 * u), s.c('#6f5551')))
    dome(s, cx + 370 * u, B - 390 * u, 74 * u, 108 * u, '#2f8fb0', { drum: 62 * u, ribs: 12 })
    portal(s, cx, B, 215 * u, 520 * u, { lit: .1 }); for (const k of [-1, 1]) { minaret(s, cx + k * 236 * u, B, 36 * u, 470 * u, { bands: 4 }); }
    lampGlow(s, [[cx, B - 140 * u]], 330 * u, .45); crowd(s, .79, 9, 44 * u)
  } else if (v === 1) { // the tiled north wall and the ribbed dome over the tomb
    dome(s, cx + 250 * u, B - 445 * u, 170 * u, 220 * u, TURQ, { drum: 105 * u, ribs: 14 })
    s.add(rect(cx - 620 * u, B - 400 * u, 1240 * u, 402 * u, s.c('#dfc190', 0, .06)))
    for (let r = 0; r < 4; r++) { let a = '', b = ''; for (let i = 0; i < 15; i++) { const x = cx - 580 * u + i * 83 * u, y = B - 330 * u + r * 78 * u, q = 32 * u; a += `M${f(x - q)} ${f(y)}l${f(q)} ${f(-q)}l${f(q)} ${f(q)}l${f(-q)} ${f(q)}z`; b += `M${f(x - q * .45)} ${f(y)}l${f(q * .45)} ${f(-q * .45)}l${f(q * .45)} ${f(q * .45)}l${f(-q * .45)} ${f(q * .45)}z` } s.add(el(a, s.c(r % 2 ? TURQ : COBALT)), el(b, s.c('#f4ead2'))) }
    tiles(s, cx - 620 * u, B - 400 * u, 1240 * u, 34 * u, 0, [COBALT, '#f0e3c4', TURQ]); s.add(rect(cx - 620 * u, B - 22 * u, 1240 * u, 24 * u, s.c('#b98c5e')))
    dome(s, cx - 170 * u, B - 545 * u, 112 * u, 190 * u, '#3fa58f', { drum: 150 * u, ribs: 16 })
    s.add(rect(cx - 290 * u, B - 420 * u, 240 * u, 422 * u, s.c('#e7cc9d', 0, .1))); tiles(s, cx - 290 * u, B - 420 * u, 240 * u, 30 * u, 0, [TURQ, '#f4ead2', COBALT])
    s.add(el(arch(cx - 170 * u, B, 84 * u, 340 * u), s.c(TURQ)), el(arch(cx - 170 * u, B, 72 * u, 318 * u), s.c('#40466a')), el(arch(cx - 170 * u, B, 30 * u, 130 * u), s.night ? '#ffcf7a' : s.c('#23273f')))
    lampGlow(s, [[cx - 170 * u, B - 90 * u], [cx + 330 * u, B - 60 * u]], 280 * u, .4); crowd(s, .79, 7, 50 * u)
  } else { // from the rose garden
    for (const [dx, r, h, c, y] of [[-40, 140, 185, TURQ, 330], [210, 76, 118, '#3fa58f', 270]]) dome(s, cx + dx * u, B - y * u, r * u, h * u, c, { drum: 90 * u, ribs: 14 })
    s.add(rect(cx - 400 * u, B - 260 * u, 760 * u, 262 * u, s.c('#d9b482', 0, .04))); tiles(s, cx - 400 * u, B - 260 * u, 760 * u, 24 * u, 0, [COBALT, '#f0e3c4', TURQ]); portal(s, cx - 250 * u, B, 150 * u, 390 * u, { lit: .08 })
    minaret(s, cx - 412 * u, B, 26 * u, 350 * u, { bands: 3 }); minaret(s, cx - 88 * u, B, 26 * u, 350 * u, { bands: 3 })
    lampGlow(s, [[cx - 250 * u, B - 100 * u]], 260 * u)
    s.add(rect(0, .86 * H, W, .14 * H, s.c('#6f9460'))); s.add(el(smoothV(s, [[.46, .765], [.42, .87], [.28, 1.01]], [[.5, .765], [.56, .87], [.7, 1.01]]), s.c('#ead6ae')))
    for (let r = 0; r < 3; r++) for (const k of [-1, 1]) for (let i = 0; i < 8; i++) { const x = (.5 + k * (.11 + r * .05 + i * .06)) * W, y = (.86 + r * .055) * H, q = (22 + r * 12) * u; bush(s, x, y, q, '#3f7a52'); for (let j = 0; j < 4; j++) s.add(circle(x + (s.r() - .5) * q * 2, y - s.r() * q * .8, q * .15, s.c(['#d8574f', '#f3b8a6', '#f4e3c8'][j % 3]))) }
    s.hiker(.49, .87, 62 * u)
  }
  if (!s.night) s.birds(.3, .2)
  return s
}
export function registan(o) {
  const s = new Scene({ horizon: .68, sunX: .5, sunY: .2, ...o }), v = o.view ?? 0, { W, H } = s, u = H / 1000, B = .72 * H
  s.sky(); s.wisps(5, .06, .36); s.hill(.69, .008, 3, '#a7a27c', { far: .3 }); plaza(s, .715, '#ead5ac', '#bf9c72')
  const madrasa = (x, w, h, base, k = 1) => { // wing, portal, minarets, two domes
    for (const q of [-1, 1]) dome(s, x + q * w * .58, base - h * .62, w * .16, w * .27, TURQ, { drum: h * .16, ribs: 14 })
    s.add(rect(x - w, base - h * .52, w * 2, h * .52 + 1, s.c('#d8b684', 0, -.05))); tiles(s, x - w, base - h * .52, w * 2, h * .05, 0, [COBALT, '#f0e3c4', TURQ])
    for (const q of [-1, 1]) for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) { const ax = x + q * w * (.53 + i * .16), y = base - r * h * .24; s.add(el(arch(ax, y, w * .055, h * .2), s.c(TURQ, 0, -.08)), el(arch(ax, y, w * .043, h * .18), s.night ? '#e9a85a' : s.c('#57506b'))) }
    portal(s, x, base, w * .4, h, { lit: .1 * k }); for (const q of [-1, 1]) minaret(s, x + q * w * 1.03, base, w * .062, h * (.98 + .05 * k), { bands: 7 })
    lampGlow(s, [[x, base - h * .25]], h * .6, .42)
  }
  if (v === 0) { // square with three madrasas, the side ones closer
    madrasa(.5 * W, 285 * u, 370 * u, B); s.add(ellipse(.5 * W, B + 2, 400 * u, 7, s.L.shade, 'opacity=".25"'))
    madrasa(.5 * W - 660 * u, 300 * u, 450 * u, B + 48 * u); madrasa(.5 * W + 660 * u, 300 * u, 450 * u, B + 48 * u); crowd(s, .82, 12, 46 * u)
  } else if (v === 1) { madrasa(.5 * W, 560 * u, 610 * u, B + 40 * u); crowd(s, .8, 9, 62 * u) }
  else { madrasa(.3 * W, 380 * u, 520 * u, B + 20 * u); madrasa(.86 * W, 250 * u, 370 * u, B); bush(s, .56 * W, B + 34 * u, 62 * u); bush(s, .62 * W, B + 26 * u, 46 * u); crowd(s, .82, 8, 56 * u) }
  if (!s.night) s.birds(.44, .16)
  return s
}
export function baikonur(o) {
  const s = new Scene({ horizon: .72, ...o }), v = o.view ?? 0, { W, H } = s, u = H / 1000, B = .775 * H, cx = [.5, .46, .52][v] * W, fly = v === 1
  s.sky({ sun: !fly }); s.wisps(6, .1, .5)
  s.hill(.725, .006, 3, '#b0a270', { far: .34 }); s.hill(.76, .008, 2, '#a8935c', { fade: '#7c6a43', off: 3 })
  const steel = s.c('#55606e'), steel2 = s.c('#7d8894'), white = s.c('#f1efe8', 0, .05), grey = s.c('#a9afb2', 0, -.12), org = s.c('#d9763f')
  const mast = (x, h, w = 15) => { let d = `M${f(x - w)} ${f(B)}L${f(x - w * .35)} ${f(B - h)}M${f(x + w)} ${f(B)}L${f(x + w * .35)} ${f(B - h)}`; const n = Math.round(h / (34 * u)); for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, wa = w * (1 - .65 * a), wb = w * (1 - .65 * b); d += `M${f(x - wa)} ${f(B - h * a)}L${f(x + wb)} ${f(B - h * b)}M${f(x + wa)} ${f(B - h * a)}L${f(x - wb)} ${f(B - h * b)}` } s.add(line(d, steel, f(2.6 * u)), line(`M${f(x)} ${f(B - h)}v${f(-46 * u)}`, steel, f(3 * u))) }
  const rocket = (x, base, k) => { // central stage with four strap-on cones
    const q = u * k, p = (a, b) => [x + a * q, base - b * q], sh = s.side
    for (const [dx, tone] of [[-30, sh > 0 ? grey : white], [30, sh > 0 ? white : grey]]) s.add(poly([p(dx - 21, 0), p(dx * .4 - 4, 205), p(dx * .4 + 4, 205), p(dx + 21, 0)], tone), poly([p(dx - 21, 0), p(dx - 17.5, 34), p(dx + 17.5, 34), p(dx + 21, 0)], org))
    s.add(rect(x - 17 * q, base - 390 * q, 34 * q, 390 * q, white), rect(x + (sh > 0 ? -17 : 3) * q, base - 390 * q, 14 * q, 390 * q, grey)); s.add(poly([p(-21, 6), p(-3, 215), p(3, 215), p(21, 6)], s.c('#dcdcd6')), poly([p(-21, 6), p(-18, 40), p(18, 40), p(21, 6)], org))
    s.add(rect(x - 17 * q, base - 268 * q, 34 * q, 7 * q, steel), rect(x - 17 * q, base - 330 * q, 34 * q, 24 * q, org), poly([p(-17, 390), p(-23, 404), p(-23, 470), p(-9, 512), p(9, 512), p(23, 470), p(23, 404), p(17, 390)], white), poly(sh > 0 ? [p(-17, 390), p(-23, 404), p(-23, 470), p(-9, 512), p(-3, 512), p(-7, 390)] : [p(17, 390), p(23, 404), p(23, 470), p(9, 512), p(3, 512), p(7, 390)], grey))
    s.add(rect(x - 2.6 * q, base - 566 * q, 5.2 * q, 56 * q, steel2), poly([p(-7, 540), p(0, 556), p(7, 540)], steel2), rect(x - 23 * q, base - 442 * q, 46 * q, 6 * q, s.c('#28b0a6')))
  }
  if (!fly) {
    const k = v === 2 ? .78 : 1
    for (const [dx, h] of [[-330, 470], [330, 470], [-560, 330], [560, 330]]) mast(cx + dx * u * k, h * u * k, 15 * u)
    s.add(poly([[cx - 230 * u, B + 6], [cx - 180 * u, B - 46 * u], [cx + 180 * u, B - 46 * u], [cx + 230 * u, B + 6]], s.c('#9a9183')), poly([[cx - 60 * u, B + 6], [cx - 44 * u, B - 46 * u], [cx + 44 * u, B - 46 * u], [cx + 60 * u, B + 6]], s.c('#4a4a52')))
    const base = B - 50 * u; rocket(cx, base, k)
    // service arms half open
    for (const q of [-1, 1]) { const a = cx + q * 118 * u * k; let d = `M${f(a)} ${f(base)}L${f(cx + q * 74 * u * k)} ${f(base - 390 * u * k)}M${f(a + q * 34 * u)} ${f(base)}L${f(cx + q * 92 * u * k)} ${f(base - 390 * u * k)}`; for (let i = 0; i <= 8; i++) { const t = i / 8, x0 = a + (cx + q * 74 * u * k - a) * t, x1 = a + q * 34 * u + (cx + q * 92 * u * k - a - q * 34 * u) * t, y = base - 390 * u * k * t; d += `M${f(x0)} ${f(y)}H${f(x1)}`; if (i % 2 === 0 && i > 1) d += `M${f(x0)} ${f(y)}H${f(cx + q * 28 * u * k)}` } s.add(line(d, s.c('#3f8f8a', 0, -.1), f(4.6 * u))) }
    for (const [dx, y] of [[-150, 60], [140, 50]]) s.add([0, 1, 2, 3].map(i => circle(cx + dx * u + i * dx * .22 * u, B - (y + i * 5) * u, (34 - i * 6) * u, s.L.cloud, `opacity="${.5 - i * .1}"`)).join(''))
    lampGlow(s, [[cx - 330 * u * k, B - 440 * u * k], [cx + 330 * u * k, B - 440 * u * k], [cx, base - 160 * u]], 210 * u, .55)
  } else { // lift-off
    const y = B - 330 * u
    for (const dx of [-330, 330, 560]) mast(cx + dx * u, (dx === 560 ? 330 : 470) * u, 15 * u)
    s.add(s.glow(cx, y + 60 * u, 620 * u, '#ffc46b', .7))
    s.add(poly([[cx - 26 * u, y], [cx - 74 * u, B], [cx + 74 * u, B], [cx + 26 * u, y]], '#ffb347', 'opacity=".55"'), el(`M${f(cx - 44 * u)} ${f(y - 2)}Q${f(cx - 40 * u)} ${f(y + 150 * u)} ${f(cx)} ${f(y + 300 * u)}Q${f(cx + 40 * u)} ${f(y + 150 * u)} ${f(cx + 44 * u)} ${f(y - 2)}z`, '#ffd98a'), el(`M${f(cx - 24 * u)} ${f(y - 2)}Q${f(cx - 20 * u)} ${f(y + 90 * u)} ${f(cx)} ${f(y + 180 * u)}Q${f(cx + 20 * u)} ${f(y + 90 * u)} ${f(cx + 24 * u)} ${f(y - 2)}z`, '#fffbe8'))
    rocket(cx, y, .84)
    const puffs = []; for (let i = 0; i < 34; i++) { const a = (s.r() * 2 - 1), d = Math.abs(a); puffs.push([cx + a * 620 * u, B + 26 * u - (1 - d) * s.r() * 90 * u, (48 + s.r() * 62) * u * (1.15 - d * .55)]) }
    puffs.sort((a, b) => a[1] - b[1]).forEach(([x, yy, r]) => { const d = Math.min(1, Math.abs(x - cx) / (600 * u)); s.add(circle(x, yy, r, mix('#ffdf9e', mix(s.L.cloud, s.L.sky[2], .3), Math.min(1, d * 1.5)))) })
  }
  s.hill(.9, .012, 3, '#a48e58', { fade: '#6f5e3b', off: 9 }); s.grass(.9, 1, 90, '#b7a566', { h: 34, light: .1 })
  const w = v === 2 ? [.2, .235, .27, .3] : [.79, .815, .845]; w.forEach((x, i) => s.hiker(x, .925, 60 * u, ['#28b0a6', '#d2693f', '#f0c35c', '#4d6fa3'][i], x > .5 ? -1 : 1))
  return s
}
function yurt(s, x, y, w, { door = '#c2503f', far = 0 } = {}) {
  const X = x * s.W, Y = y * s.H, u = w / 100, c = (h, l) => s.c(h, far, l), warm = s.night || s.light === 'dusk'
  if (warm) s.add(s.glow(X, Y - 20 * u, 95 * u, '#ffcb74', .42))
  s.add(ellipse(X, Y + 1, 60 * u, 6 * u, s.L.shade, 'opacity=".32"'))
  s.add(el(`M${f(X - 50 * u)} ${f(Y)}V${f(Y - 32 * u)}H${f(X + 50 * u)}V${f(Y)}Q${f(X)} ${f(Y + 6 * u)} ${f(X - 50 * u)} ${f(Y)}z`, s.grad([c('#efe6d6', s.side > 0 ? -.26 : .2), c('#f3ebdc', .02), c('#f6efe2', s.side > 0 ? .2 : -.26)], false)))
  s.add(el(`M${f(X - 53 * u)} ${f(Y - 31 * u)}Q${f(X - 36 * u)} ${f(Y - 56 * u)} ${f(X - 11 * u)} ${f(Y - 64 * u)}H${f(X + 11 * u)}Q${f(X + 36 * u)} ${f(Y - 56 * u)} ${f(X + 53 * u)} ${f(Y - 31 * u)}Q${f(X)} ${f(Y - 25 * u)} ${f(X - 53 * u)} ${f(Y - 31 * u)}z`, s.grad([c('#e8dcc8', s.side > 0 ? -.32 : .22), c('#efe5d3', 0), c('#f7f0e3', s.side > 0 ? .22 : -.32)], false)))
  s.add(el(`M${f(X - 11 * u)} ${f(Y - 64 * u)}Q${f(X)} ${f(Y - 71 * u)} ${f(X + 11 * u)} ${f(Y - 64 * u)}z`, c('#8f5a41')))
  let o = ''; for (let i = 0; i < 9; i++) { const q = X - 44 * u + i * 11 * u; o += `M${f(q - 4 * u)} ${f(Y - 25 * u)}q${f(4 * u)} ${f(-6 * u)} ${f(8 * u)} 0q${f(-4 * u)} ${f(3 * u)} ${f(-8 * u)} 0z` }
  s.add(el(`M${f(X - 50 * u)} ${f(Y - 32 * u)}Q${f(X)} ${f(Y - 26 * u)} ${f(X + 50 * u)} ${f(Y - 32 * u)}V${f(Y - 20 * u)}Q${f(X)} ${f(Y - 14 * u)} ${f(X - 50 * u)} ${f(Y - 20 * u)}z`, c(door)), el(o, c('#f4d9a2')))
  s.add(line(`M${f(X - 40 * u)} ${f(Y - 35 * u)}L${f(X - 9 * u)} ${f(Y - 62 * u)}M${f(X + 40 * u)} ${f(Y - 35 * u)}L${f(X + 9 * u)} ${f(Y - 62 * u)}M${f(X - 15 * u)} ${f(Y - 31 * u)}L${f(X - 4 * u)} ${f(Y - 63 * u)}M${f(X + 15 * u)} ${f(Y - 31 * u)}L${f(X + 4 * u)} ${f(Y - 63 * u)}`, c('#b98d62'), f(1.5 * u), 'opacity=".7"'))
  s.add(rect(X - 10 * u, Y - 27 * u, 20 * u, 29 * u, c('#7d3f35')), rect(X - 7.5 * u, Y - 24.5 * u, 15 * u, 26 * u, warm ? '#ffd27d' : c('#2f7f7a')), warm ? '' : line(`M${f(X)} ${f(Y - 24 * u)}V${f(Y + 1)}`, c('#7d3f35'), f(1.4 * u)))
}
function horse(s, x, y, h, color = '#7a4a34', flip = 1) {
  const u = h / 60, c = s.c(color), d = s.c('#33262a')
  s.add(ellipse(x * s.W, y * s.H, 40 * u, 4 * u, s.L.shade, 'opacity=".3"'), `<g transform="translate(${f(x * s.W)} ${f(y * s.H)}) scale(${(u * flip).toFixed(2)} ${u.toFixed(2)})"><path d="M-27 -27L-30 0H-26L-22 -20L-19 0H-15L-15 -22H13L14 0H18L19 -20L24 0H28L25 -28z" fill="${mix(c, d, .25)}"/><path d="M-30 -36Q-28 -44 -14 -42Q2 -39 14 -43Q22 -50 27 -60L31 -65L33 -60Q41 -54 45 -46Q44 -42 40 -43L33 -48Q31 -34 25 -26Q8 -19 -14 -21Q-28 -20 -30 -36z" fill="${c}"/><path d="M14 -43Q20 -58 30 -63Q24 -50 21 -39z" fill="${d}"/><path d="M-29 -39Q-39 -34 -36 -12Q-31 -20 -28 -31z" fill="${d}"/></g>`)
}
export function yurts(o) {
  const s = new Scene({ horizon: .56, ...o }), v = o.view ?? 0, { W, H } = s, u = H / 1000
  s.sky(); if (!s.night) s.puff(.22, .2, 230, .9).puff(.7, .13, 170, .7); s.wisps(4, .1, .4, .55)
  const lake = v !== 1, sh = .585
  s.range(7, .33, sh, { color: '#75879a', far: .46, snow: .5, vary: .1 }); s.range(5, .42, sh, { color: '#7d9179', far: .24, snow: .12, vary: .06 })
  if (lake) { s.water(sh, ['#8fc6cd', '#4a9bab'], null, { bottom: .69, ripple: 12 }); s.hill(.67, .012, 2, '#93a968', { fade: '#7c9a52' }) } else s.hill(.57, .02, 3, '#93a968', { far: .16, fade: '#7c9a52' })
  if (v === 1) for (const [x, y, w] of [[.2, .62, 52], [.27, .615, 46], [.82, .625, 56]]) yurt(s, x, y, w * u, { far: .2 })
  s.hill(.76, .025, 2, '#86a558', { off: 6, fade: '#5f8545' })
  const Y = [[[.3, .8, 290], [.52, .755, 180], [.655, .74, 140]], [[.62, .86, 420], [.27, .79, 210]], [[.72, .82, 300], [.86, .77, 180], [.12, .75, 130]]][v]
  for (const [x, y, w] of Y.slice().reverse()) { yurt(s, x, y, w * u); if (w > 200) { const X = (x + .035) * W - w * .1 * u, T = y * H - w * .7 * u; for (let i = 0; i < 5; i++) s.add(circle(X + i * i * 5 * u + (i ? 6 : 0), T - i * 24 * u, (8 + i * 5) * u, s.L.cloud, `opacity="${.5 - i * .08}"`)) } }
  const hs = [[[.78, .84, 84, '#7a4a34', -1], [.86, .8, 66, '#d9c3a2', 1], [.72, .79, 58, '#4a3530', 1]], [[.13, .88, 90, '#8a5638', 1], [.4, .72, 40, '#d9c3a2', 1], [.44, .725, 38, '#7a4a34', -1]], [[.3, .87, 104, '#8a5638', 1], [.42, .82, 74, '#4a3530', -1], [.22, .8, 62, '#d9c3a2', 1], [.5, .78, 54, '#7a4a34', 1]]][v]
  for (const [x, y, h, c, fl] of hs) horse(s, x, y, h * u, c, fl)
  s.hill(.92, .015, 2, '#6f9a4e', { off: 11, fade: '#4f7f40' }); s.grass(.9, 1, 120, '#a9c26b', { h: 34 })
  let d = ''; for (let i = 0; i < 60; i++) d += `M${f(s.r() * W)} ${f((.92 + s.r() * .07) * H)}a3.6 3.6 0 1 0 7 0a3.6 3.6 0 1 0 -7 0`; s.add(el(d, s.c('#f1cf5c', 0, .1)))
  return s
}
export function assy(o) { // plateau observatory under the Milky Way
  const s = new Scene({ horizon: .68, sunX: .16, sunY: .2, ...o }), v = o.view ?? 0, { W, H } = s, u = H / 1000
  s.sky({ stars: s.night ? 230 : 40 })
  if (s.night || s.light === 'dusk') { // the galaxy as nested soft bands of dots
    const k = [-.62, .5, -.8][v], cx = [.6, .5, .55][v], pt = (t, d) => [(cx + t * .62) * W, (.3 + t * k * .62) * H + d]
    const band = (w, c, o) => { const a = [], b = []; for (let i = 0; i <= 16; i++) { const t = -1 + i / 8, q = w * (1 - Math.abs(t) * .4) * (1 + s.n(i * .32 + w, 1) * .55); a.push(pt(t, -q)); b.push(pt(t, q)) } s.add(el(smooth(a) + 'L' + smooth(b.reverse()).slice(1) + 'z', c, `opacity="${o}"`)) }
    s.add(`<clipPath id="mw"><rect width="${W}" height="${f(.69 * H)}"/></clipPath><g clip-path="url(#mw)">`); const q = s.night ? 1 : .5; for (const [w, c, o] of [[170, '#5fa7b5', .09], [118, '#7fbcc3', .09], [76, '#a9d6d2', .1], [40, '#e3ecd9', .12]]) band(w * u, c, o * q)
    let a = ''; for (let i = 0; i < 420; i++) { const t = s.r() * 2 - 1, d = (s.r() + s.r() + s.r() - 1.5) * 150 * u, [x, y] = pt(t, d), r = .7 + s.r() ** 5 * 2.6; if (y < .66 * H) a += `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0` } s.add(el(a, '#fbf6e2', 'opacity=".8"'), '</g>')
  }
  s.range(8, .55, .7, { color: '#5d7488', far: .4, snow: .3, vary: .07 }); s.hill(.695, .02, 2.5, '#6f8a5c', { far: .1 }); s.hill(.77, .03, 1.6, '#5f7f4e', { off: 5, fade: '#456a40' })
  const obs = (x, y, r) => { const X = x * W, Y = y * H, R = r * u, w = s.c('#e8e8e2', 0, .06), g = s.c('#aeb6b8', 0, -.2); s.add(rect(X - R * .92, Y - R * .8, R * 1.84, R * .8, w), rect(X - R * .92, Y - R * .8, R * .7, R * .8, g, 'opacity=".7"'), rect(X - R * 1.04, Y - R * .92, R * 2.08, R * .16, g), el(`M${f(X - R)} ${f(Y - R * .9)}A${f(R)} ${f(R)} 0 0 1 ${f(X + R)} ${f(Y - R * .9)}z`, w), el(`M${f(X - R)} ${f(Y - R * .9)}A${f(R)} ${f(R)} 0 0 1 ${f(X)} ${f(Y - R * 1.9)}Q${f(X - R * .5)} ${f(Y - R * 1.4)} ${f(X - R * .36)} ${f(Y - R * .9)}z`, g, 'opacity=".75"'), el(`M${f(X + R * .12)} ${f(Y - R * 1.89)}Q${f(X + R * .3)} ${f(Y - R * 1.4)} ${f(X + R * .34)} ${f(Y - R * .92)}H${f(X + R * .62)}Q${f(X + R * .58)} ${f(Y - R * 1.45)} ${f(X + R * .36)} ${f(Y - R * 1.84)}z`, s.c('#1c2b42'))); s.add(rect(X - R * .16, Y - R * .42, R * .3, R * .42, '#ffd27d'), rect(X + R * .4, Y - R * .5, R * .2, R * .18, '#ffd27d')) }
  if (v === 0) { obs(.68, .74, 118); obs(.86, .72, 64); tent(s, .27, .87, 190); s.hiker(.4, .875, 92 * u) }
  else if (v === 1) { obs(.42, .8, 190); s.hiker(.7, .86, 88 * u, '#28b0a6', -1); s.hiker(.735, .865, 84 * u, '#d2693f', -1) }
  else { obs(.2, .73, 70); tent(s, .74, .86, 210); tent(s, .52, .81, 130, '#28b0a6'); scope(s, .4, .885, 110 * u); s.hiker(.355, .885, 96 * u) }
  s.hill(.93, .02, 2, '#48683f', { off: 9, fade: '#2f4d33' }); s.grass(.91, 1, 90, '#7f9a5c', { h: 32 })
  return s
}
function scope(s, x, y, h) { const X = x * s.W, Y = y * s.H, d = s.c('#2b3340'); s.add(line(`M${f(X)} ${f(Y - h * .55)}L${f(X - h * .22)} ${f(Y)}M${f(X)} ${f(Y - h * .55)}L${f(X + h * .22)} ${f(Y)}M${f(X)} ${f(Y - h * .55)}V${f(Y)}`, d, f(h * .035)), `<g transform="translate(${f(X)} ${f(Y - h * .58)}) rotate(-42)">${rect(-h * .24, -h * .07, h * .62, h * .14, s.c('#e8e8e2'))}${rect(h * .34, -h * .09, h * .1, h * .18, s.c('#28b0a6'))}${rect(-h * .32, -h * .04, h * .09, h * .08, d)}</g>`) }
export function pamir(o) {
  const s = new Scene({ horizon: .54, ...o }), v = o.view ?? 0, { W, H } = s, u = H / 1000
  s.sky(); if (!s.night) s.puff(.8, .16, 190, .8); s.wisps(4, .08, .3, .55)
  s.range(6, .2, .6, { color: '#8b8391', far: .48, snow: .55, vary: .12 })
  s.peak([.5, .3, .62][v], .1, .64, .3, .3, { color: '#7a6f78', far: .2, snow: .5, cuts: 8 })
  s.peak([.08, .74, .16][v], .22, .68, .27, .3, { color: '#a37a62', far: .12, snow: .22, cuts: 7 }); s.peak([.95, .02, .98][v], .2, .68, .3, .27, { color: '#96705e', far: .1, snow: .24, cuts: 7 })
  s.hill(.615, .012, 3, '#c4a878', { far: .1, fade: '#b08e5e' })
  if (v === 1) { s.water(.66, ['#8fd0d0', '#3e98a6'], null, { bottom: .8, ripple: 14 }); s.hill(.76, .02, 2, '#b89766', { off: 4, fade: '#96774a' }) } else s.hill(.8, .02, 2, '#b89766', { off: 4, fade: '#96774a' })
  const c = [.5, .36, .6][v], p = [[[c, .622, .0016], [c + .07, .66, .006], [c - .06, .715, .013], [c + .08, .8, .032], [c - .02, 1.03, .13]], [[c + .3, .765, .004], [c + .16, .8, .014], [c + .02, .87, .036], [c + .12, 1.03, .11]], [[c, .622, .0016], [c - .1, .65, .005], [c + .05, .7, .012], [c - .16, .79, .03], [c - .02, 1.03, .12]]][v]
  const rib = (k, col, dx = 0, ex = '') => s.add(el(smoothV(s, p.map(q => [q[0] + dx * q[2] - q[2] * k, q[1]]), p.map(q => [q[0] + dx * q[2] + q[2] * k, q[1]])), col, ex))
  rib(1.22, s.c('#d8bd8c')); rib(1, s.c('#5d5f68')); rib(.035, s.c('#f2e4bb', 0, .1), 0, 'opacity=".9"')
  for (let i = 0; i < 9; i++) { const y = .79 + i * .026 + i * i * .0008, q = p[p.length - 2], x = q[0] - (y > q[1] ? 1 : 1) * (.05 + i * .017); s.add(rect(x * W, y * H - (12 + i * 3.4) * u, (3 + i * .8) * u, (12 + i * 3.4) * u, s.c('#f1ece0')), rect(x * W, y * H - (12 + i * 3.4) * u, (3 + i * .8) * u, (4 + i) * u, s.c('#c2503f'))) }
  const [cx, cy, cw] = [[c + .065, .83, 120], [c + .055, .87, 130], [c - .1, .8, 100]][v]; car(s, cx, cy, cw * u, v === 1 ? '#d2693f' : '#28b0a6', v === 2 ? -1 : 1)
  if (v === 2) { for (const [x, y, h] of [[.18, .86, 90], [.25, .84, 78]]) yak(s, x, y, h * u) }
  s.stones(.84, 1, 26, '#a08a78', 26); s.grass(.86, 1, 50, '#b7a566', { h: 26 })
  return s
}
function yak(s, x, y, h) { const u = h / 60, c = s.c('#3b2d2e'); s.add(ellipse(x * s.W, y * s.H, 42 * u, 4 * u, s.L.shade, 'opacity=".3"'), `<g transform="translate(${f(x * s.W)} ${f(y * s.H)}) scale(${u.toFixed(2)})"><path d="M-26 -14V0H-20V-12H16V0H22V-14z" fill="${s.c('#251d22')}"/><path d="M-34 -34Q-30 -48 -10 -47Q6 -58 20 -48Q32 -46 42 -30Q44 -20 36 -18L30 -22Q28 -8 22 -7L16 -11L8 -5L-2 -10L-12 -5L-20 -10L-28 -5Q-36 -16 -34 -34z" fill="${c}"/><path d="M30 -44Q28 -56 34 -60M38 -40Q44 -50 41 -58" fill="none" stroke="${s.c('#e8dcc8')}" stroke-width="3" stroke-linecap="round"/><path d="M-34 -36Q-44 -28 -40 -8Q-34 -14 -32 -24z" fill="${s.c('#e8dcc8', 0, -.1)}"/></g>`) }
export function moynaq(o) { // ships on the floor of the Aral Sea
  const s = new Scene({ horizon: .6, ...o }), v = o.view ?? 0, { W, H } = s, u = H / 1000
  s.sky(); s.wisps(7, .08, .5); if (s.light === 'day') s.puff(.24, .2, 200, .8)
  s.hill(.605, .004, 3, '#cdb58a', { far: .36 }); s.hill(.64, .008, 2.4, '#dcc08d', { far: .1, off: 4, fade: '#c6a067' })
  const ship = (x, y, k, tilt, flip = 1, hull = '#a4553a') => {
    const c = (h, l = 0) => s.c(h, .02 + (1 - Math.min(1, k)) * .3, l), rust = []
    for (let i = 0; i < 16; i++) { const px = -210 + s.r() * 400, py = -92 + s.r() * 66, l = 14 + s.r() * 40; rust.push(`M${f(px)} ${f(py)}l${f(4 + s.r() * 8)} ${f(l)}l${f(-8 - s.r() * 6)} ${f(-2)}z`) }
    s.add(ellipse(x * W, y * H + 4, 250 * k * u, 15 * k * u, s.L.shade, 'opacity=".34"'))
    s.add(`<g transform="translate(${f(x * W)} ${f(y * H)}) scale(${f(k * u * flip * 100) / 100} ${f(k * u * 100) / 100}) rotate(${tilt})">` +
      `<path d="M-150 -98V-150H-60V-98zM-40 -98V-126H40V-98z" fill="${c('#d8d0c0', -.05)}"/><path d="M-142 -150V-196H-76V-150z" fill="${c('#e3dccd', .06)}"/><path d="M-150 -98V-150H-122V-98zM-142 -150V-196H-122V-150z" fill="${c('#8d7f7a')}" opacity=".6"/>` +
      `<path d="M-116 -186h14v18h-14zM-96 -186h14v18h-14zM-114 -138h14v14h-14zM-92 -138h14v14h-14z" fill="${c('#33404c')}"/><path d="M-148 -196H-70V-203H-148z" fill="${c('#8a4a36')}"/><path d="M-112 -203V-262M-128 -238H-96M60 -100V-232M60 -226L-30 -128M60 -226L168 -112M44 -196H76" stroke="${c('#5a4640')}" stroke-width="5" fill="none"/>` +
      `<path d="M-228 -106Q-150 -92 -20 -98Q120 -100 246 -138Q232 -70 176 -8Q90 6 -40 4Q-150 4 -204 -8Q-224 -50 -228 -106z" fill="${c(hull)}"/><path d="M-222 -58Q-100 -44 40 -50Q140 -54 219 -78Q206 -40 176 -8Q90 6 -40 4Q-150 4 -204 -8Q-216 -30 -222 -58z" fill="${c('#7a3a2c')}"/>` +
      `<path d="M-228 -106Q-150 -92 -20 -98Q120 -100 246 -138L243 -124Q118 -88 -20 -86Q-150 -80 -227 -94z" fill="${c('#cfc4b0', .05)}"/><path d="${rust.join('')}" fill="${c('#d9824e', .1)}" opacity=".75"/><path d="M150 -84l22 -6v16l-20 6zM-190 -62h18v12h-18z" fill="${c('#3a2826')}"/><circle cx="196" cy="-96" r="6" fill="${c('#3a2826')}"/></g>`)
    s.add(el(`M${f((x) * W - 250 * k * u)} ${f(y * H + 8)}Q${f(x * W - 120 * k * u)} ${f(y * H - 20 * k * u)} ${f(x * W)} ${f(y * H - 2)}Q${f(x * W + 120 * k * u)} ${f(y * H - 16 * k * u)} ${f(x * W + 250 * k * u)} ${f(y * H + 8)}Q${f(x * W)} ${f(y * H + 26 * k * u)} ${f(x * W - 250 * k * u)} ${f(y * H + 8)}z`, s.c('#d6b57d', (1 - Math.min(1, k)) * .2)))
  }
  const L = [[[.82, .655, .42, 2, -1, '#6f7f86'], [.2, .67, .5, -3, 1, '#a4553a'], [.55, .8, 1.35, -3, 1, '#a9583b']], [[.14, .655, .4, 0, 1, '#a4553a'], [.68, .67, .52, 3, 1, '#7a8a8c'], [.4, .84, 1.7, 2, -1, '#a9583b']], [[.78, .72, .85, -2, -1, '#a4553a'], [.44, .66, .42, 2, 1, '#7a8a8c'], [.2, .69, .62, -3, 1, '#b0623f']]][v]
  for (const a of L) ship(...a)
  s.hill(.88, .02, 2.2, '#d6b57d', { off: 12, fade: '#b48e55' })
  for (let i = 0; i < 26; i++) { const t = s.r(); bush(s, s.r() * W, (.67 + t * .3) * H, (7 + t * 24) * u, i % 3 ? '#8d8a55' : '#a4764a') }
  s.grass(.84, 1, 70, '#a99a58', { h: 34 }); s.hiker([.82, .77, .58][v], .885, 84 * u, '#28b0a6', -1); if (v !== 1) s.hiker([.85, 0, .61][v], .888, 78 * u, '#f0c35c', -1)
  if (!s.night) s.birds(.32, .24)
  return s
}
export function almaty(o) { // the city from Kok-Tobe
  const s = new Scene({ horizon: .6, sunX: .24, ...o }), v = o.view ?? 0, { W, H } = s, u = H / 1000, lit = s.night || s.light === 'dusk'
  s.sky(); s.wisps(4, .08, .34, .55)
  s.range(7, .22, .56, { color: '#74869a', far: .46, snow: .56, vary: .1 }); s.range(5, .38, .6, { color: '#5b7072', far: .28, snow: .06, vary: .06 })
  if (lit) s.add(s.glow(.5 * W, .66 * H, .6 * W, '#ffbf6b', .32))
  for (const [y, n, h0, h1, far, w] of [[.61, 46, 16, 46, .34, 34], [.67, 34, 24, 84, .2, 46], [.75, 24, 34, 100, .06, 66]]) {
    s.add(rect(0, (y - .012) * H, W, .2 * H, s.c('#5f7f62', far)))
    for (let i = 0; i < n; i++) {
      const x = (i + s.r() * .6) / n * W * 1.04 - 20, bw = w * (.6 + s.r() * .8) * u, bh = (h0 + s.r() ** 2 * (h1 - h0)) * u, Y = y * H, c = ['#d8d2c4', '#b9c4c8', '#e3cdb0', '#97a9b3', '#c9b8a6'][Math.floor(s.r() * 5)]
      s.add(rect(x, Y - bh, bw, bh + 90 * u, s.c(c, far, -.06)), rect(x, Y - bh, bw * .32, bh + 90 * u, s.c('#4c5a6c', far), 'opacity=".5"'))
      let d = ''; const q = w * .11 * u; for (let r = 0; r * q * 2.3 < bh - q * 2; r++) for (let k = 1; k * q * 2.2 < bw - q; k++) if (s.r() > (lit ? .42 : .3)) d += `M${f(x + k * q * 2.2 - q)} ${f(Y - bh + q * 1.2 + r * q * 2.3)}h${f(q)}v${f(q * 1.1)}h${f(-q)}z`
      s.add(el(d, lit ? '#ffd587' : s.c('#4f6b80', far), `opacity="${lit ? .85 : .5}"`))
    }
    for (let i = 0; i < 56; i++) bush(s, s.r() * W, (y + .025 + s.r() * .03) * H, (9 + s.r() * 12) * (w / 40) * u, '#3f7a5c')
  }
  s.hill(.84, .05, 1.5, '#4f8055', { off: [2, 9, 15][v], fade: '#2f5c41' })
  const tower = (x, base, h) => { const X = x * W, B = base * H, w = h * .035, a = s.c('#d9dcd8', 0, .05), d = s.c('#8d979c'); s.add(poly([[X - w * 1.5, B], [X - w * .5, B - h * .52], [X + w * .5, B - h * .52], [X + w * 1.5, B]], a), poly([[X - w * 1.5, B], [X - w * .5, B - h * .52], [X, B - h * .52], [X - w * .3, B]], d), rect(X - w * 1.3, B - h * .58, w * 2.6, h * .065, d), rect(X - w * 1.05, B - h * .555, w * 2.1, h * .02, lit ? '#ffd587' : s.c('#35546b'))); for (let i = 0; i < 6; i++) s.add(rect(X - w * (.42 - i * .055), B - h * (.64 + i * .06), w * (.84 - i * .11), h * .06, i % 2 ? s.c('#f1ece0') : s.c('#c2503f'))); s.add(line(`M${f(X)} ${f(B - h * .94)}V${f(B - h * 1.06)}`, s.c('#c2503f'), f(w * .16))); if (lit) s.add(s.glow(X, B - h * 1.05, 26 * u, '#ff7a5c', .9)) }
  const tx = [.68, .3, .52][v]; tower(tx, .84, [600, 700, 480][v] * u)
  for (let i = 0; i < 34; i++) { const x = s.r(); bush(s, x * W, (.9 + s.r() * .06) * H, (26 + s.r() * 40) * u, '#3b7050') }
  s.add(el(smooth([[0, .95 * H], [.3 * W, .935 * H], [.7 * W, .94 * H], [W, .955 * H]]) + `L${W} ${H}L0 ${H}z`, s.c('#cdb48c')))
  let r = ''; for (let i = 0; i < 24; i++) r += `M${f(i / 23 * W)} ${f(.955 * H)}v${f(-52 * u)}`; s.add(line(`M0 ${f(.955 * H - 52 * u)}H${W}M0 ${f(.955 * H - 28 * u)}H${W}` + r, s.c('#2b3340'), f(4 * u)))
  s.hiker([.3, .62, .24][v], .975, 100 * u); s.hiker([.335, .655, .275][v], .975, 94 * u, '#d2693f', -1)
  return s
}
