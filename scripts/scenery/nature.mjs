import { Scene, el, poly, line, rect, circle, ellipse, path, smooth, mix } from './kit.mjs'

const f = v => Math.round(v * 10) / 10
const SPRUCE = '#1f5350', SPRUCE_FAR = '#3f7470'

// ---------------------------------------------------------------- Charyn
const STRATA = ['#c9583c', '#dc7a4d', '#b54a35', '#e69a67', '#cb6241', '#d98354', '#a8432f', '#e2a878']
// an eroded column: striped body with small ledges, shaded flank, gullies
function tower(s, x, base, w, h, far = 0, strata = STRATA, bands = 13) {
  const X = x * s.W, B = base * s.H, hh = h * s.H, ww = w * s.W, L = [], R = []
  const cuts = [0]; for (let i = 0; i < bands; i++) cuts.push(cuts[i] + .5 + s.r()); const sum = cuts[bands], ts = cuts.map(c => c / sum)
  let l = 1, r = 1
  for (const t of ts) {
    const slim = 1 - .44 * t ** 1.5 + (t < .2 ? (.2 - t) * 2.2 : 0) + (t > .9 ? .05 : 0)
    l += (s.r() - .5) * .13; r += (s.r() - .5) * .13; l = Math.min(1.1, Math.max(.86, l)); r = Math.min(1.1, Math.max(.86, r))
    L.push([X - ww * slim * l * .5, B - hh * t]); R.push([X + ww * slim * r * .5, B - hh * t])
  }
  const k = Math.floor(s.r() * strata.length)
  for (let i = 0; i < bands; i++) { const c = strata[(i + k) % strata.length], q = ww * (.008 + s.r() * .03) * (i % 2 ? 1 : -.35); s.add(poly([[L[i][0] - q, L[i][1] + 1], [L[i + 1][0] - q, L[i + 1][1]], [R[i + 1][0] + q, R[i + 1][1]], [R[i][0] + q, R[i][1] + 1]], s.c(c, far, .05))) }
  const T = B - hh, a = L[bands][0], b = R[bands][0], cap = [.12, .3, .46, .64, .84].map((q, i) => [a + (b - a) * q, T - hh * (.02 + s.r() * .045) * (i % 4 ? 1 : .6)])
  s.add(poly([[a, T + 1], ...cap, [b, T + 1]], s.c(strata[(k + bands) % strata.length], far, .14)))
  const E = s.side > 0 ? L : R, O = s.side > 0 ? R : L, sp = E.map((p, i) => [p[0] + (O[i][0] - p[0]) * (.36 + (i % 3 - 1) * .055 + s.r() * .04), p[1]])
  s.add(poly([...E, cap[s.side > 0 ? 1 : 3], ...sp.reverse()], s.c('#5c2a35', far, -.1), 'opacity=".4"'))
  for (const q of [.55, .7, .86]) { const o = s.side > 0 ? q : 1 - q, i0 = Math.floor(s.r() * 3), i1 = Math.min(bands, i0 + 5 + Math.floor(s.r() * 7)), at = (i, d) => [L[i][0] + (R[i][0] - L[i][0]) * o + d * ww, L[i][1]], m = Math.floor((i0 + i1) / 2); s.add(poly([at(i0, -.035), at(m, -.012), at(i1, 0), at(m, .022), at(i0, .02)], s.c('#6d2f34', far), 'opacity=".42"')) }
}
export function charyn(o) {
  const s = new Scene({ horizon: .5, ...o }), v = o.view ?? 0
  s.sky(); s.wisps(5, .08, .34)
  s.range(6, s.horizon - .13, s.horizon + .04, { color: '#7a7f94', far: .62, snow: .3, vary: .07 })
  s.hill(s.horizon - .005, .012, 3, '#d99a6b', { far: .55 })
  if (v === 0 || v === 3) { // the Valley of Castles, looking along the floor
    const cx = v === 3 ? .56 : .5
    for (const [far, base, h, w, n, gap] of [[.5, .6, .13, .06, 9, .06], [.3, .68, .25, .085, 8, .11], [.12, .79, .39, .125, 6, .19], [0, .95, .6, .19, 6, .34]]) {
      s.hill(base - h * .32, .02, 5, '#c26a49', { far: far + .06, off: far * 40, bottom: base * s.H + 40 })
      const xs = Array.from({ length: n }, (_, i) => i).map(i => { const side = i % 2 ? 1 : -1, k = Math.floor(i / 2) / Math.max(1, (n / 2 - 1)); return cx + side * (gap + w * .45 + k * (.56 - gap)) }).sort((a, b) => Math.abs(b - cx) - Math.abs(a - cx))
      for (const x of xs) tower(s, x + (s.r() - .5) * .02, base + .02, w * (.85 + s.r() * .35), h * (.72 + s.r() * .4), far)
    }
    s.add(el(smooth([[0, .93 * s.H], [.2 * s.W, .885 * s.H], [.42 * s.W, .9 * s.H], [.7 * s.W, .875 * s.H], [s.W, .94 * s.H]]) + `L${s.W} ${s.H}L0 ${s.H}z`, s.c('#dc9a6c')))
    const p = [[cx, .67, .004], [cx + .03, .74, .012], [cx - .04, .82, .03], [cx + .02, .9, .06], [cx - .03, 1.02, .13]]
    s.add(el(smoothV(s, p.map(q => [q[0] - q[2], q[1]]), p.map(q => [q[0] + q[2], q[1]])), s.c('#f3cfa0', 0, .12)))
    s.stones(.9, .995, 26, '#b9613f', 22); s.grass(.9, 1, 26, '#8b8a55')
    s.hiker(cx + .035, .905, 58)
  } else if (v === 1) { // from the rim, river below
    s.hill(.53, .012, 4, '#cf8558', { far: .34, off: 9 })
    for (const [far, base, h, w, n] of [[.36, .62, .12, .07, 16], [.2, .72, .19, .1, 12]]) for (let i = 0; i < n; i++) tower(s, (i + s.r()) / n, base, w * (.8 + s.r() * .5), h * (.6 + s.r() * .6), far)
    s.hill(.7, .012, 4, '#cf8a5c', { far: .1, off: 3, fade: '#b9694a' })
    const riv = [[.64, .7, .004], [.5, .74, .01], [.6, .79, .018], [.42, .86, .032], [.62, 1.02, .07]], rib = (k, c) => s.add(el(smoothV(s, riv.map(q => [q[0] - q[2] * k, q[1]]), riv.map(q => [q[0] + q[2] * k, q[1]])), c))
    rib(2.3, s.c('#7f9a5c', .06)); rib(1, s.c('#4db7b4')); rib(.35, s.c('#a5dfd6'))
    for (let i = 0; i < 9; i++) tower(s, i / 8 + (s.r() - .5) * .06, .86 + s.r() * .05, .15, .2 * (.7 + s.r() * .7) * (1 - .8 * Math.exp(-(((i / 8 - .5) * 4) ** 2))), .05)
    s.add(el(smooth([[0, .84 * s.H], [.18 * s.W, .845 * s.H], [.34 * s.W, .9 * s.H], [.55 * s.W, .95 * s.H], [.8 * s.W, .935 * s.H], [s.W, .9 * s.H]]) + `L${s.W} ${s.H}L0 ${s.H}z`, s.c('#d98354', 0, .1)))
    s.stones(.9, 1, 30, '#b9613f', 20); s.grass(.9, 1, 34, '#8b8a55')
    s.hiker(.17, .85, 92, '#28b0a6'); s.hiker(.205, .852, 84, '#f0c35c', -1)
  } else { // towers up close
    s.hill(.62, .03, 4, '#cf8558', { far: .3 })
    for (let i = 0; i < 9; i++) tower(s, i / 8, .72, .13, .24 + s.r() * .16, .3)
    for (const [x, w, h] of [[.08, .3, .74], [.93, .28, .82], [.33, .22, .56], [.7, .2, .62]]) tower(s, x, .96, w, h, 0, STRATA, 19)
    s.hill(.93, .012, 3, '#dc9a6c', {}); s.stones(.93, 1, 24, '#b9613f', 26); s.grass(.93, 1, 24, '#8b8a55')
    s.hiker(.515, .945, 66)
  }
  if (!s.night) s.birds(.36, .2)
  return s
}
// ribbon through left/right points going down the picture
function smoothV(s, l, r) {
  const P = q => q.map(p => [p[0] * s.W, p[1] * s.H]), A = P(l), B = P(r).reverse()
  const seg = pts => pts.slice(1).map((q, i) => { const p = pts[i], m = (p[1] + q[1]) / 2; return `C${f(p[0])} ${f(m)} ${f(q[0])} ${f(m)} ${f(q[0])} ${f(q[1])}` }).join('')
  return `M${f(A[0][0])} ${f(A[0][1])}${seg(A)}L${f(B[0][0])} ${f(B[0][1])}${seg(B)}z`
}

// ---------------------------------------------------------------- forest lakes
const slope = (x, side, y0, y1, k = 1.4) => { const t = side < 0 ? x : 1 - x; return y0 + (y1 - y0) * Math.min(1, Math.max(0, t * k)) ** .85 }
function spruceSlopes(s, shore, far, tall, n, reach = .52, top = .34, dens = 1) {
  for (const side of [-1, 1]) {
    const yy = x => slope(x, side, top, shore, 1 / reach) + s.n(x * 7 + side * 9) * .018
    const pts = []; for (let i = 0; i <= 30; i++) { const x = i / 30; pts.push([x * s.W, Math.min(shore, yy(x)) * s.H]) }
    s.add(poly([...pts, [s.W, shore * s.H], [0, shore * s.H]], s.c('#4f7f5f', far)))
    for (let row = 0; row < 5; row++) {
      const k = row / 4
      s.forest(x => { const a = yy(x); return (a + (shore - a) * k) * s.H }, Math.round(n * dens), tall * (.75 + k * .4), tall * (1.25 + k * .5), row % 2 ? '#2a6360' : SPRUCE, { far: far + .1 - k * .08, x0: side < 0 ? 0 : 1 - reach, x1: side < 0 ? reach : 1 })
    }
  }
}
export function kolsai(o) {
  const s = new Scene({ horizon: .56, ...o }), v = o.view ?? 0, sh = .6
  s.sky(); if (!s.night) s.puff(.2, .2, 210, .85).puff(.8, .14, 170, .7); s.wisps(3, .24, .36, .5)
  const land = s.land(() => {
    s.range(5, .24, sh, { color: '#6d8393', far: .5, snow: .42, vary: .1 })
    s.peak(v === 1 ? .38 : .52, .13, sh, .3, .3, { color: '#5f7688', far: .26, snow: .42, cuts: 5 })
    spruceSlopes(s, sh, .3, .045, 34, v === 1 ? .62 : .5, .36)
    spruceSlopes(s, sh + .003, .08, .085, 24, v === 2 ? .26 : .36, .4)
  })
  s.water(sh, ['#6fb7b2', '#2f8790', '#1d5f70'], land, { o: .5 })
  if (v !== 1) { // pier and boat
    const wood = s.c('#b98a5e'), dk = s.c('#6b4a35'), X = v === 2 ? .3 : .64
    const q = (t, k) => [(X + (t - .5) * .02 * 0 + (1 - t) * -.05 + (k - .5) * (.045 + t * .17)) * s.W, (.7 + t * .32) * s.H]
    s.add(poly([q(0, 0), q(0, 1), q(1, 1), q(1, 0)], wood))
    for (let i = 1; i < 15; i++) { const t = (i / 15) ** 1.4, a = q(t, 0), b = q(t, 1); s.add(line(`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`, dk, f(1 + t * 4), 'opacity=".55"')) }
    for (const t of [0, .3, .68]) for (const k of [0, 1]) { const p = q(t, k), h = 26 + t * 60; s.add(rect(p[0] - 4 - t * 5, p[1] - h * .45, 8 + t * 10, h, dk)) }
    boat(s, X + (v === 2 ? .24 : -.27), .8, 150, '#d2693f')
    s.hiker(X - .043, .725, 54)
  } else { boat(s, .56, .74, 120, '#e0b04a'); s.hill(.95, .03, 3, '#3d6b4f'); s.forest(x => (.96 + (x - .5) ** 2 * -.1) * s.H, 26, .16, .4, '#14403f', { keep: x => x < .24 || x > .8 }); s.grass(.95, 1, 40, '#7fa066') }
  return s
}
function boat(s, x, y, w, color) {
  const X = x * s.W, Y = y * s.H, u = w / 100
  s.add(ellipse(X, Y + 13 * u, 50 * u, 5 * u, s.L.shade, 'opacity=".35"'), el(`M${f(X - 50 * u)} ${f(Y - 8 * u)}Q${f(X)} ${f(Y - 1 * u)} ${f(X + 52 * u)} ${f(Y - 11 * u)}Q${f(X + 42 * u)} ${f(Y + 13 * u)} ${f(X + 28 * u)} ${f(Y + 13 * u)}L${f(X - 30 * u)} ${f(Y + 13 * u)}Q${f(X - 44 * u)} ${f(Y + 9 * u)} ${f(X - 50 * u)} ${f(Y - 8 * u)}z`, s.c(color)), el(`M${f(X - 50 * u)} ${f(Y - 8 * u)}Q${f(X)} ${f(Y - 1 * u)} ${f(X + 52 * u)} ${f(Y - 11 * u)}Q${f(X)} ${f(Y - 14 * u)} ${f(X - 50 * u)} ${f(Y - 8 * u)}z`, s.c('#4a3029')), line(`M${f(X - 8 * u)} ${f(Y - 9 * u)}L${f(X + 34 * u)} ${f(Y + 15 * u)}`, s.c('#e8c79a'), f(2.4 * u), 'stroke-linecap="round"'))
}
export function kaindy(o) {
  const s = new Scene({ horizon: .5, ...o }), v = o.view ?? 0, sh = [.42, .5, .36][v] ?? .42
  s.sky(); s.wisps(4, .06, .24)
  const land = s.land(() => {
    s.range(4, .1, sh, { color: '#8a948e', far: .45, snow: .3, vary: .1 })
    spruceSlopes(s, sh, .32, .06, 34, .7, .16)
    spruceSlopes(s, sh + .003, .06, .11, 26, .6, .2)
  })
  s.water(sh, ['#8fd3c4', '#3fa9a0', '#1f7f82', '#155a63'], land, { o: .34, ripple: 34 })
  // drowned trunks, far to near, each with a reflection and a pale stump under water
  const items = Array.from({ length: [46, 34, 58][v] ?? 46 }, () => ({ x: s.r(), t: s.r() ** 1.5 })).sort((a, b) => a.t - b.t)
  for (const { x, t } of items) {
    if (v === 1 && Math.abs(x - .5) < .12 && t > .3) continue
    const X = x * s.W, Y = (sh + .035 + t * .5) * s.H, h = (.1 + t * .48) * s.H * (.7 + s.r() * .5), w = 3 + t * 21, lean = (s.r() - .5) * h * .05, far = .34 * (1 - t)
    s.add(poly([[X - w / 2, Y], [X - w * .16 - lean * .3, Y + h * .52], [X + w * .16 - lean * .3, Y + h * .52], [X + w / 2, Y]], s.c('#0f4a50'), 'opacity=".42"'))
    const top = [X + lean, Y - h], c = s.c('#8b7d72', far, -.05), d = s.c('#4c4547', far)
    s.add(poly([[X - w / 2, Y], [top[0] - w * .13, top[1]], [top[0] + w * .1, top[1] - w * .6], [X + w / 2, Y]], c), poly(s.side > 0 ? [[X - w / 2, Y], [top[0] - w * .13, top[1]], [top[0], top[1]], [X, Y]] : [[X, Y], [top[0], top[1]], [top[0] + w * .1, top[1]], [X + w / 2, Y]], d))
    let twigs = ''
    for (let i = 0; i < 3 + t * 4; i++) { const q = .25 + s.r() * .68, dir = s.r() > .5 ? 1 : -1, l = (7 + t * 40) * (1 - q * .55) * (.5 + s.r()); twigs += `M${f(X + lean * q)} ${f(Y - h * q)}l${f(dir * l)} ${f(l * .22)}` }
    s.add(line(twigs, d, f(.9 + t * 2.4), 'stroke-linecap="round"'), ellipse(X, Y, w * 1.5, w * .3, s.L.lit, 'opacity=".5"'))
  }
  if (v === 1) boat(s, .5, .84, 170, '#d2693f')
  return s
}
export function alpineLake(o) { // Big Almaty Lake: turquoise bowl under bare peaks
  const s = new Scene({ horizon: .5, ...o }), v = o.view ?? 0, sh = .56
  s.sky(); if (!s.night) s.puff(.7, .16, 200, .85); s.wisps(3, .1, .3, .5)
  const land = s.land(() => {
    s.range(6, .24, sh, { color: '#7c8a97', far: .5, snow: .5, vary: .12 })
    s.peak([.5, .32, .66][v], .12, sh, .27, .27, { color: '#6b7884', far: .2, snow: .5, cuts: 6 })
    s.peak([.17, .72, .3][v], .24, sh, .22, .25, { color: '#74797c', far: .14, snow: .34, cuts: 5 })
    s.peak([.88, .98, .05][v], .22, sh, .26, .22, { color: '#74797c', far: .1, snow: .34, cuts: 5 })
    s.add(poly([[0, .44 * s.H], [.14 * s.W, .48 * s.H], [.34 * s.W, sh * s.H], [0, sh * s.H]], s.c('#8d9a6d', .1)), poly([[s.W, .42 * s.H], [.84 * s.W, .47 * s.H], [.62 * s.W, sh * s.H], [s.W, sh * s.H]], s.c('#7c8d64', .1)))
    s.forest(x => (x < .5 ? .5 + x * .16 : .5 + (1 - x) * .15) * s.H, 70, .035, .07, SPRUCE_FAR, { far: .1, keep: x => x < .28 || x > .7 })
  })
  s.water(sh, ['#9fe0d6', '#4cc3bd', '#25a1a8', '#1a7f8e'], land, { o: .3, ripple: 18 })
  // near shore, a wide curve
  const y = [.86, .82, .88][v]
  s.add(el(smooth([[0, (y - .16) * s.H], [.2 * s.W, (y - .04) * s.H], [.5 * s.W, (y + .05) * s.H], [.8 * s.W, y * s.H], [s.W, (y - .1) * s.H]]) + `L${s.W} ${s.H}L0 ${s.H}z`, s.c('#e2d6b4', 0, .1)))
  s.add(el(smooth([[0, (y - .13) * s.H], [.2 * s.W, y * s.H], [.5 * s.W, (y + .085) * s.H], [.8 * s.W, (y + .04) * s.H], [s.W, (y - .06) * s.H]]) + `L${s.W} ${s.H}L0 ${s.H}z`, s.c('#8a9a62')))
  s.stones(y + .02, 1, 26, '#94928a', 26); s.grass(y + .04, 1, 60, '#a9b36c')
  s.forest(x => (x < .5 ? 1.02 - (.16 - x) * .5 : 1.02 - (x - .84) * .5) * s.H, 22, .16, .4, SPRUCE, { keep: x => x < .15 || x > .88 })
  s.hiker([.36, .6, .44][v], y + .075, 84); s.hiker([.385, .575, .465][v], y + .08, 78, '#d2693f', -1)
  return s
}
function pine(s, x, y, h, color = '#2f6652') { // tall Burabay pine with an orange trunk
  const X = x * s.W, Y = y * s.H, w = h * .035
  s.add(poly([[X - w, Y], [X - w * .4, Y - h * .92], [X + w * .4, Y - h * .92], [X + w, Y]], s.c('#c1733f')), poly([[X - w, Y], [X - w * .4, Y - h * .92], [X, Y - h * .92], [X - w * .1, Y]], s.c('#7c452f')))
  for (let i = 0; i < 6; i++) { const t = i / 5, cy = Y - h * (.55 + t * .42), cx = X + (i % 2 ? 1 : -1) * h * .07 * (1 - t * .7), a = h * (.17 - t * .07); s.add(ellipse(cx, cy, a, a * .36, s.c(color, 0, -.14)), ellipse(cx + a * .12, cy - a * .12, a * .76, a * .24, s.c(color, 0, .12))) }
}
function boulders(s, x, base, list, color, far) { // rounded slabs stacked like Zhumbaktas
  for (const [dx, dy, a, b, rot] of list) {
    const X = (x + dx) * s.W, Y = (base - dy) * s.H, A = a * s.W, B = b * s.H, d = `M${f(-A)} ${f(B * .4)}Q${f(-A * 1.03)} ${f(-B * .8)} ${f(-A * .78)} ${f(-B * .9)}L${f(A * .7)} ${f(-B)}Q${f(A)} ${f(-B * .95)} ${f(A)} ${f(-B * .2)}Q${f(A * 1.02)} ${f(B)} ${f(A * .8)} ${f(B)}L${f(-A * .8)} ${f(B)}Q${f(-A)} ${f(B)} ${f(-A)} ${f(B * .4)}z`
    const k = s.side, lit = `M${f(-A * .72 * k)} ${f(-B * .93)}L${f(A * .7 * k)} ${f(-B * .97)}Q${f(A * k)} ${f(-B * .95)} ${f(A * k)} ${f(-B * .2)}Q${f(A * 1.01 * k)} ${f(B)} ${f(A * .8 * k)} ${f(B)}L${f(A * .3 * k)} ${f(B)}L${f(A * .4 * k)} ${f(B * .1)}L${f(A * .18 * k)} ${f(-B * .5)}z`
    s.add(`<g transform="translate(${f(X)} ${f(Y)}) rotate(${rot})">` + el(d, s.c(color, far, -.2)) + el(lit, s.c(color, far, .28)) + line(`M${f(-A * .95)} ${f(B * .35)}L${f(-A * .2)} ${f(B * .3)}M${f(A * .1)} ${f(-B * .4)}L${f(A * .92)} ${f(-B * .3)}`, s.c(color, far, -.4), 2.5, 'opacity=".5" stroke-linecap="round"') + '</g>')
  }
}
export function burabay(o) {
  const s = new Scene({ horizon: .54, ...o }), v = o.view ?? 0, sh = .58
  s.sky(); if (!s.night) s.puff(.28, .16, 190, .85).puff(.62, .1, 140, .6); s.wisps(3, .2, .36, .5)
  const land = s.land(() => {
    s.hill(.46, .035, 2.5, '#5f8d8f', { far: .5, bottom: sh * s.H }); s.peak([.74, .3, .5][v], .24, sh, .2, .24, { color: '#87909a', far: .34, cuts: 7, light: .3, rough: 1.6 })
    s.peak([.86, .18, .62][v], .32, sh, .15, .2, { color: '#8d949c', far: .3, cuts: 5, light: .3, rough: 1.6 })
    s.hill(.525, .02, 4, '#3f7466', { far: .22, bottom: sh * s.H }); s.forest(x => (.55 + s.n(x * 4) * .015) * s.H, 130, .03, .06, '#2f6652', { far: .2, fat: .26 })
    s.forest(() => (sh + .003) * s.H, 120, .035, .07, '#265848', { far: .08, fat: .26 })
  })
  s.water(sh, ['#a5cfd2', '#5c9fb0', '#2f7288', '#24586f'], land, { o: .44 })
  const px = [.36, .62, .3][v], k = [1, 1.25, .8][v]
  const rock = s.capture(() => boulders(s, px, .72, [[-.02, .0, .135, .034, 0], [.015, .056, .108, .034, 2], [-.018, .114, .094, .034, -2], [.022, .17, .066, .034, 2], [-.052, .166, .03, .026, -4], [-.004, .226, .062, .03, -3], [.016, .28, .052, .033, 3], [.036, .336, .044, .031, -4], [.03, .387, .027, .026, 6]].map(q => [q[0] * k, q[1] * k, q[2] * k, q[3] * k, q[4]]), '#9c958f', 0))
  s.add(`<g opacity=".3" transform="matrix(1 0 0 -.7 0 ${f(.763 * 1.7 * s.H)})">${rock}</g>`, ellipse(px * s.W, .765 * s.H, .17 * k * s.W, 9, s.L.lit, 'opacity=".4"'), rock)
  pine(s, px - .058 * k, .72 - .186 * k, 105 * k); pine(s, px + .098 * k, .72 - .085 * k, 90 * k)
  boat(s, px + (v === 1 ? -.3 : .3), .82, 130, '#28b0a6')
  s.add(el(smooth([[0, .9 * s.H], [.25 * s.W, .955 * s.H], [.6 * s.W, .97 * s.H], [s.W, .9 * s.H]]) + `L${s.W} ${s.H}L0 ${s.H}z`, s.c('#5e8454'))); s.grass(.93, 1, 60, '#93ab63'); s.stones(.94, 1, 10, '#9c958f', 34)
  if (v !== 1) { pine(s, .945, .985, 780); pine(s, .86, .97, 560); pine(s, .04, .98, 640) } else { pine(s, .05, .99, 800); pine(s, .13, .97, 600) }
  return s
}

// ---------------------------------------------------------------- Mangystau
const CHALK = ['#f3ead9', '#e9d9c3', '#f7f1e4', '#e3c9ae', '#efe2cf', '#dcb99e', '#f5ecdd']
// a chalk fang: narrow blade on a flared skirt
function fang(s, x, base, w, h, far = 0, lean = 0) {
  const X = x * s.W, B = base * s.H, hh = h * s.H, ww = w * s.W, prof = [[0, 1.9], [.08, 1.35], [.18, .98], [.32, .74], [.5, .56], [.68, .42], [.84, .27], [.95, .13], [1, .02]]
  const j = () => (s.r() - .5) * .06, L = prof.map(([t, k]) => [X + lean * ww * t - ww * k * (.5 + j()), B - hh * t]), R = prof.map(([t, k]) => [X + lean * ww * t + ww * k * (.5 + j()), B - hh * t])
  for (let i = 0; i < prof.length - 1; i++) s.add(poly([[L[i][0], L[i][1] + 1], L[i + 1], R[i + 1], [R[i][0], R[i][1] + 1]], s.c(CHALK[(i * 3) % CHALK.length], far, .06)))
  const E = s.side > 0 ? L : R, O = s.side > 0 ? R : L, sp = E.map((p, i) => [p[0] + (O[i][0] - p[0]) * (.46 + (i % 2 ? .09 : -.06)), p[1]])
  s.add(poly([...E, ...sp.slice().reverse()], s.c('#8f8397', far), 'opacity=".5"'))
  for (const q of [.2, .66, .82]) { const a = [E[0][0] + (O[0][0] - E[0][0]) * q, B], b = [E[3][0] + (O[3][0] - E[3][0]) * q, E[3][1]]; s.add(poly([[a[0] - ww * .05, a[1]], b, [a[0] + ww * .06, a[1]]], s.c('#a8938f', far), 'opacity=".42"')) }
}
function chalkWall(s, y0, base, far, freq, off = 0, bite = .09) { // the plateau edge, flat on top and gullied below
  const top = [], n = 34
  for (let i = 0; i <= n; i++) top.push([i / n * s.W, y0 * s.H + s.n(i / n * freq + off, 2) * .008 * s.H])
  const at = (i, t) => { const spur = s.n(i * .45 + off, 2) * bite * t * .8; return [top[i][0], top[i][1] + (base - y0) * s.H * t + spur * s.H * .6] }
  const rows = [0, .12, .24, .42, .6, .8, 1.06]
  s.add(rect(0, (y0 + (base - y0) * .55) * s.H, s.W, (base - y0) * .45 * s.H + .06 * s.H, s.c('#eddcc2', far)))
  for (let r = 0; r < rows.length - 1; r++) s.add(poly([...top.map((_, i) => at(i, rows[r])), ...top.map((_, i) => at(n - i, rows[r + 1] + .02))], s.c(CHALK[(r * 2) % CHALK.length], far, r === 0 ? .1 : 0)))
  const dir = s.side > 0 ? -1 : 1
  for (let i = 1; i < n * 1.2; i++) { // thin gullies, uneven, all leaning away from the light
    const q = s.r() * n, j = Math.min(n - 1, Math.floor(q)), t0 = .1 + s.r() * .25, t1 = t0 + .3 + s.r() * .55, a = at(j, t0), b = at(j, Math.min(1.02, t1)), w = (10 + s.r() * 22) * (base - y0) * 7
    s.add(poly([a, [b[0] + dir * w * .3, (a[1] + b[1]) / 2], [b[0] + dir * w * 1.5, b[1]], [b[0] + dir * w * .3, b[1]]], s.c('#8d8096', far), 'opacity=".2"'))
  }
}
export function bozzhyra(o) {
  const s = new Scene({ horizon: .52, ...o }), v = o.view ?? 0
  s.sky(); s.wisps(6, .08, .36)
  chalkWall(s, .43, .56, .56, 3, 2); if (v !== 2) chalkWall(s, .4, .6, .34, 2, 14, .12)
  s.add(rect(0, .57 * s.H, s.W, s.H * .43, s.grad([s.c('#f2e2c9', .4), s.c('#e9cfae', .05), s.c('#d8b48e')])))
  if (v === 0) {
    for (const [x, h] of [[.16, .12], [.84, .15], [.74, .08]]) fang(s, x, .62, .09, h, .22)
    fang(s, .435, .72, .15, .5, 0, .12); fang(s, .6, .715, .14, .44, .03, -.16); fang(s, .52, .73, .1, .15, 0)
    s.add(ellipse(.5 * s.W, .73 * s.H, .26 * s.W, 16, s.c('#b99b88'), 'opacity=".5"'))
    track(s, .52, .76); car(s, .63, .875, 74, '#f4f1ea')
  } else if (v === 1) { // from the plateau
    fang(s, .56, .7, .13, .4, .08, .14); fang(s, .68, .7, .125, .36, .1, -.16); for (const x of [.3, .9]) fang(s, x, .64, .1, .13, .2)
    track(s, .4, .72, .12)
    s.add(poly([[0, .7 * s.H], [.24 * s.W, .715 * s.H], [.33 * s.W, .78 * s.H], [.3 * s.W, .84 * s.H], [.46 * s.W, .92 * s.H], [.42 * s.W, s.H], [0, s.H]], s.c('#efe0cb', 0, .1)), poly([[.24 * s.W, .715 * s.H], [.33 * s.W, .78 * s.H], [.3 * s.W, .84 * s.H], [.46 * s.W, .92 * s.H], [.42 * s.W, s.H], [.3 * s.W, s.H], [.22 * s.W, .85 * s.H]], s.c('#c9a794')))
    s.stones(.76, .98, 12, '#d9c2a8', 18); tent(s, .1, .8, 120); s.hiker(.225, .735, 84, '#28b0a6')
  } else { // a lone blade under a huge sky
    chalkWall(s, .47, .62, .3, 2, 30, .1); fang(s, .5, .78, .2, .6, 0, .06); fang(s, .24, .7, .1, .2, .16); fang(s, .8, .72, .11, .24, .12)
    track(s, .4, .8, .1); s.hiker(.645, .84, 60, '#28b0a6'); s.hiker(.665, .842, 56, '#d2693f', -1)
  }
  s.grass(.84, 1, 40, '#b7a26a', { h: 20 }); s.stones(.82, 1, 20, '#e3c9ae', 14)
  if (!s.night) s.birds(.3, .22)
  return s
}
function track(s, x, y, drift = 0) {
  for (const k of [-1, 1]) { const p = [[x + drift, y, .001], [x + drift * .4 + .03, y + .07, .003], [x - .03, y + .15, .006], [x + .05, 1.02, .013]].map(([a, b, w], i) => [a + k * (.004 + i * .012), b, w]); s.add(el(smoothV(s, p.map(q => [q[0] - q[2] / 2, q[1]]), p.map(q => [q[0] + q[2] / 2, q[1]])), s.c('#a98468'), 'opacity=".6"')) }
}
export function car(s, x, y, w, color, flip = 1) { // boxy off-roader
  const u = w / 100, d = s.c('#252c38')
  s.add(ellipse(x * s.W, y * s.H + 1, 56 * u, 6 * u, s.L.shade, 'opacity=".35"'), `<g transform="translate(${f(x * s.W)} ${f(y * s.H)}) scale(${(u * flip).toFixed(2)} ${u.toFixed(2)})"><path d="M-48 -14V-30Q-48 -34 -44 -34L-40 -56Q-39 -60 -35 -60H12Q16 -60 18 -57L28 -36L46 -32Q50 -31 50 -26V-14z" fill="${s.c(color)}"/><path d="M-48 -14V-24H50V-14z" fill="${s.c(color, 0, -.35)}"/><path d="M-37 -54H-14V-36H-41zM-10 -54H11L20 -36H-10z" fill="${s.c('#35546b')}"/><rect x="-38" y="-66" width="46" height="5" rx="1.5" fill="${d}"/><circle cx="-29" cy="-10" r="11" fill="${d}"/><circle cx="30" cy="-10" r="11" fill="${d}"/><circle cx="-29" cy="-10" r="4.5" fill="${s.c('#aab2b8')}"/><circle cx="30" cy="-10" r="4.5" fill="${s.c('#aab2b8')}"/><rect x="46" y="-30" width="4" height="6" fill="#ffe9a8"/></g>`)
  if (s.night || s.light === 'dusk') s.add(poly([[x * s.W + 50 * u * flip, y * s.H - 28 * u], [x * s.W + 210 * u * flip, y * s.H - 36 * u], [x * s.W + 210 * u * flip, y * s.H + 8 * u]], '#ffe9a8', 'opacity=".28"'))
}
export function tent(s, x, y, w, color = '#e0a33c') {
  const X = x * s.W, Y = y * s.H, u = w / 100, glow = s.night || s.light === 'dusk'
  if (glow) s.add(s.glow(X, Y - 18 * u, 110 * u, '#ffcf73', .5))
  const c = glow ? '#ffc65c' : s.c(color, 0, .1), d = glow ? '#d98c34' : s.c(color, 0, -.3)
  s.add(ellipse(X, Y, 60 * u, 5 * u, s.L.shade, 'opacity=".35"'), el(`M${f(X - 52 * u)} ${f(Y)}Q${f(X - 34 * u)} ${f(Y - 50 * u)} ${f(X)} ${f(Y - 52 * u)}Q${f(X + 34 * u)} ${f(Y - 50 * u)} ${f(X + 52 * u)} ${f(Y)}z`, d), el(`M${f(X - 24 * u)} ${f(Y)}Q${f(X - 20 * u)} ${f(Y - 44 * u)} ${f(X)} ${f(Y - 52 * u)}Q${f(X + 34 * u)} ${f(Y - 50 * u)} ${f(X + 52 * u)} ${f(Y)}z`, c), el(`M${f(X - 4 * u)} ${f(Y)}Q${f(X + 2 * u)} ${f(Y - 30 * u)} ${f(X + 12 * u)} ${f(Y - 31 * u)}Q${f(X + 24 * u)} ${f(Y - 26 * u)} ${f(X + 28 * u)} ${f(Y)}z`, glow ? '#fff0c4' : s.c('#5c4438')))
}
export function torysh(o) { // the valley of stone balls, Sherkala behind
  const s = new Scene({ horizon: .56, ...o }), v = o.view ?? 0
  s.sky(); s.wisps(6, .08, .4)
  chalkWall(s, .5, .6, .5, 3, 5)
  const m = [.64, .3, .5][v], M = (a, b) => [(m + a) * s.W, b * s.H] // Sherkala: a chalk drum on a wide skirt
  const drum = [M(-.13, .43), M(-.125, .35), M(-.1, .325), M(-.03, .31), M(.05, .312), M(.11, .33), M(.13, .36), M(.135, .43)]
  s.add(poly([M(-.23, .6), M(-.17, .5), ...drum, M(.18, .5), M(.25, .6)], s.c('#e9d9c3', .24, .08)))
  s.add(poly([M(-.23, .6), M(-.17, .5), M(-.13, .43), M(-.125, .35), M(-.1, .325), M(-.06, .318), M(-.075, .43), M(-.09, .5), M(-.06, .6)], s.c('#9a8b98', .24), 'opacity=".55"'))
  for (let i = 0; i < 12; i++) { const q = -.12 + i * .021; s.add(line(`M${f(M(q, 0)[0])} ${f((.345 + s.r() * .01) * s.H)}L${f(M(q * 1.12, 0)[0])} ${f((.44 + s.r() * .02) * s.H)}`, s.c('#b59a94', .24), 3, 'opacity=".5"')) }
  s.add(poly([M(-.18, .5), M(-.14, .445), M(.14, .445), M(.18, .5)], s.c('#d8a889', .24), 'opacity=".6"'))
  s.hill(.6, .014, 3, '#d8bb8a', { far: .1, fade: '#c79f68' }); s.hill(.74, .02, 2, '#c99f63', { off: 8, fade: '#a97f4b' })
  s.grass(.64, .99, 90, '#9c8b4e', { h: 22 })
  const balls = Array.from({ length: [34, 26, 40][v] }, () => ({ x: s.r(), t: s.r() ** 1.6 })).concat([{ x: [.24, .74, .5][v], t: .74, big: 1.6 }, { x: [.8, .2, .14][v], t: .86, big: 1.5 }]).sort((a, b) => a.t - b.t)
  for (const { x, t, big = .7 + s.r() * .6 } of balls) {
    const R = (9 + t * 92) * big, X = x * s.W, Y = (.62 + t * .33) * s.H, far = .22 * (1 - t), id = 'b' + s.ids++
    s.defs.push(`<clipPath id="${id}"><circle cx="${f(X)}" cy="${f(Y - R * .82)}" r="${f(R)}"/></clipPath>`)
    s.add(ellipse(X - s.side * R * .4, Y + R * .06, R * 1.25, R * .2, s.L.shade, 'opacity=".36"'), circle(X, Y - R * .82, R, s.c('#a4835f', far, .16)))
    s.add(`<g clip-path="url(#${id})">` + circle(X - s.side * R * .24, Y - R * .66, R * .98, s.c('#8d6d50', far)) + circle(X - s.side * R * .55, Y - R * .5, R * 1.02, s.c('#6a4f45', far), 'opacity=".75"') + (s.r() > .45 ? line(`M${f(X - R * .1)} ${f(Y - R * 1.85)}L${f(X + R * .08)} ${f(Y - R * 1.4)}L${f(X - R * .04)} ${f(Y - R * 1.05)}L${f(X + R * .1)} ${f(Y - R * .6)}`, s.c('#4f3a37', far), f(R * .03), 'opacity=".6"') : '') + '</g>')
  }
  s.hiker([.36, .6, .64][v], .8, 78)
  return s
}
export function dunes(o) { // Singing Dune in Altyn-Emel
  const s = new Scene({ horizon: .5, ...o }), v = o.view ?? 0, { W, H } = s
  s.sky(); s.wisps(4, .08, .34)
  s.range(7, .36, .52, { color: '#6c7288', far: .52, vary: .08, cuts: 2 }); s.range(6, .42, .54, { color: '#5b5a68', far: .3, vary: .05, cuts: 2, light: .14 })
  s.hill(.525, .006, 4, '#b8a66d', { far: .22 })
  // each dune: windward sheet plus a slip face below the crest line
  const dune = (pts, foot, far, lit = .16, seed = 0) => {
    const c = pts.map(([x, y]) => [x * W, y * H])
    s.add(el(smooth(c) + `L${W * 1.1} ${H}L${-W * .1} ${H}z`, s.c('#e8b878', far, lit)))
    const low = foot.map(([x, y]) => [x * W, y * H]).reverse()
    const p = c[foot.length - 1], q = low[0], dy = q[1] - p[1] // the ridge itself comes down in an S
    s.add(el(smooth(c.slice(0, foot.length)) + `C${f(p[0] + .1 * W)} ${f(p[1] + dy * .3)} ${f(q[0] - .17 * W)} ${f(q[1] - dy * .42)} ${f(q[0])} ${f(q[1])}` + smooth(low).slice(1).replace(/^[^C]*/, '') + 'z', s.c('#b0764f', far, -.12)))
  }
  const sand = s.capture(() => {
  if (v !== 2) {
    dune([[-.1, .56], [.16, .5], [.36, .4], [.55, .47], [.8, .54], [1.1, .55]], [[-.1, .56], [.14, .57], [.3, .58], [.55, .56]], .24)
    dune([[-.1, .66], [.12, .63], [.34, .52], [.6, .3], [.74, .43], [.92, .56], [1.1, .62]], [[-.1, .69], [.16, .75], [.4, .74], [.68, .7]], .08)
    const crest = [[-.1, .98], [.14, .9], [.34, .77], [.52, .66], [.72, .74], [.9, .7], [1.1, .6]]
    dune(crest, [[-.1, 1.1], [.2, 1.1], [.48, 1.02], [.62, .86]], 0, .2)
    walkers(s, [[.62, .303], [.575, .322], [.55, .345], [.525, .365]].map(q => [q[0], q[1]]), 30)
  } else {
    dune([[-.1, .6], [.3, .5], [.56, .42], [.8, .52], [1.1, .58]], [[-.1, .62], [.3, .63], [.56, .6]], .2)
    dune([[-.1, .74], [.16, .6], [.4, .56], [.62, .68], [1.1, .8]], [[-.1, .9], [.2, .86], [.44, .8]], .06)
    dune([[-.1, .8], [.2, .93], [.55, .86], [.8, .7], [1.1, .64]], [[-.1, 1.1], [.3, 1.1], [.62, 1.05]], 0, .22)
    walkers(s, [[.42, .567], [.46, .577], [.5, .597]], 46)
  }
  })
  s.add(v === 1 ? `<g transform="matrix(-1 0 0 1 ${W} 0)">${sand}</g>` : sand)
  let rip = ''; for (let i = 0; i < 30; i++) { const y = .78 + s.r() * .22, x = .45 + s.r() * .55, w = .08 + s.r() * .14; rip += `M${f(x * W)} ${f(y * H)}q${f(w * W * .25)} ${f(-9)} ${f(w * W * .5)} 0t${f(w * W * .5)} 0` }
  s.add(line(rip, s.c('#c98f5b'), 3, 'opacity=".45" stroke-linecap="round"'))
  s.grass(.95, 1, 14, '#8f8a4e', { h: 60 })
  return s
}
function walkers(s, pts, h) { pts.forEach(([x, y], i) => s.hiker(x, y + .004, h, ['#28b0a6', '#d2693f', '#f0c35c', '#4d6fa3'][i % 4])) }
export function aktau(o) { // striped clay hills of Altyn-Emel
  const s = new Scene({ horizon: .5, ...o }), v = o.view ?? 0, { W, H } = s
  s.sky(); if (!s.night) s.puff(.74, .18, 180, .8); s.wisps(4, .08, .3, .55)
  s.range(6, .34, .54, { color: '#8a86a0', far: .55, vary: .08 })
  const bands = [['#f4e7d3', '#d98f78', '#f1ddc6', '#b9554a', '#efc9a8', '#c56a55', '#f6ecdc', '#a84743'], ['#efe3cf', '#e3b07f', '#f3e9d8', '#cf7d5c', '#eed3b0', '#b7564c']]
  const cone = (x, top, base, w, far, set) => { // a hill cut by horizontal bands, with gullied flanks
    const X = x * W, T = top * H, B = base * H, n = 17, prof = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [t, w * W * (.1 + .9 * t ** .7) * (1 + (s.r() - .5) * .05)] })
    for (let i = 0; i < n; i++) { const [t, a] = prof[i], [t2, b] = prof[i + 1], y = T + (B - T) * t, y2 = T + (B - T) * t2 + 1, wv = (B - T) * .012; if (!i) s.add(el(`M${f(X - a)} ${f(T + 2)}Q${f(X)} ${f(T - a * .5)} ${f(X + a)} ${f(T + 2)}z`, s.c(set[0], far, .12)), poly([...prof.map(([t, a]) => [X - a, T + (B - T) * t]), ...prof.slice().reverse().map(([t, a]) => [X + a, T + (B - T) * t])], s.c('#e6c3a4', far))); s.add(el(`M${f(X - a)} ${f(y)}Q${f(X - a * .4)} ${f(y + wv)} ${f(X)} ${f(y)}T${f(X + a)} ${f(y)}L${f(X + b)} ${f(y2)}Q${f(X + b * .4)} ${f(y2 - wv)} ${f(X)} ${f(y2)}T${f(X - b)} ${f(y2)}z`, s.c(set[(i * 3 + (i >> 2)) % set.length], far, .05))) }
    const dir = -s.side, at = (t, k) => { const i = Math.min(n, Math.round(t * n)); return [X + dir * prof[i][1] * k, T + (B - T) * t] }
    s.add(poly([at(0, .2), at(.3, 1), at(.65, 1), at(1, 1), at(1, .12), at(.7, .3), at(.45, .1), at(.2, .22)], s.c('#5f3a4c', far), 'opacity=".32"'))
    for (const k of [-.72, -.4, .3, .62]) { const b = [X + prof[n][1] * k, B], a = [X + prof[Math.round(n * .35)][1] * k * .8, T + (B - T) * (.3 + s.r() * .15)]; s.add(poly([[b[0] - w * W * .035, b[1]], a, [b[0] + w * W * .05, b[1]]], s.c('#7d4450', far), 'opacity=".3"')) }
  }
  s.add(rect(0, .56 * H, W, .32 * H, s.c('#dcb48f', .2)))
  for (let i = 0; i < 9; i++) cone(i / 8 + (s.r() - .5) * .05, .44 + s.r() * .05, .62, .1, .34, bands[i % 2])
  const L = [[[.1, .33, .82, .25], [.86, .3, .84, .27], [.48, .39, .78, .2], [.68, .5, .84, .15], [.3, .52, .86, .16]], [[.36, .27, .84, .3], [.8, .4, .82, .22], [.06, .46, .86, .2], [.62, .55, .88, .17]], [[.62, .24, .86, .33], [.18, .38, .84, .24], [.95, .5, .88, .17], [.4, .57, .9, .16]]][v]
  L.forEach(([x, t, b, w], i) => cone(x, t, b, w, .1 - i * .02, bands[i % 2]))
  s.hill(.85, .02, 3, '#e2c49d', { fade: '#c79a70' })
  const cx = [.52, .5, .5][v]
  s.add(el(smoothV(s, [[cx - .005, .84], [cx - .04, .9], [cx - .02, 1.02]], [[cx + .012, .84], [cx + .03, .9], [cx + .12, 1.02]]), s.c('#f4e2c4', 0, .1)))
  s.grass(.87, 1, 50, '#8d9160', { h: 24 }); s.stones(.88, 1, 16, '#c98f72', 18); s.hiker(cx + .005, .9, 62)
  return s
}
export function alatau(o) { // Ile-Alatau: snow peaks, trail or cable car
  const s = new Scene({ horizon: .62, ...o }), v = o.view ?? 0, { W, H } = s
  s.sky(); if (!s.night) s.puff(.16, .2, 200, .85).puff(.88, .28, 170, .7); s.wisps(3, .1, .3, .5)
  s.range(6, .26, .66, { color: '#7b8b9c', far: .5, snow: .55, vary: .12 })
  s.peak([.56, .4, .5][v], .11, .72, .32, .34, { color: '#64748a', far: .2, snow: .62, cuts: 8 })
  s.peak([.2, .82, .16][v], .25, .74, .26, .24, { color: '#6d7b8b', far: .14, snow: .5, cuts: 6 }); s.peak([.94, .1, .88][v], .3, .74, .24, .24, { color: '#6d7b8b', far: .12, snow: .46, cuts: 6 })
  s.hill(.68, .04, 2.5, '#6b9069', { far: .16 }); s.forest(x => (.7 + s.n(x * 2.5) * .04) * H, 130, .04, .08, SPRUCE_FAR, { far: .14 })
  s.hill(.79, .04, 2, '#7ba062', { off: 6, fade: '#5f8a52' })
  s.forest(x => (.82 + s.n(x * 2 + 6) * .04) * H, 90, .08, .15, SPRUCE, { far: .03, keep: x => v === 1 ? (x < .3 || x > .62) : (x < .36 || x > .72) })
  if (v === 1) { // cable car
    s.add(line(`M${-20} ${f(.44 * H)}Q${f(.5 * W)} ${f(.66 * H)} ${W + 20} ${f(.3 * H)}`, s.c('#2b3340'), 3.5))
    for (const [t, k] of [[.24, 1], [.52, 1.15], [.8, .95]]) { const x = t * W, y = (.44 * (1 - t) ** 2 + 2 * .66 * t * (1 - t) + .3 * t * t) * H, u = 62 * k; s.add(line(`M${f(x)} ${f(y)}V${f(y + u * .55)}`, s.c('#2b3340'), 4), `<rect x="${f(x - u * .55)}" y="${f(y + u * .5)}" width="${f(u * 1.1)}" height="${f(u * .95)}" rx="${f(u * .2)}" fill="${s.c('#28b0a6', 0, .06)}"/>`, `<rect x="${f(x - u * .43)}" y="${f(y + u * .63)}" width="${f(u * .86)}" height="${f(u * .38)}" rx="${f(u * .07)}" fill="${s.night ? '#ffd98a' : s.c('#dff0ee')}"/>`, rect(x - 1.5, y + u * .63, 3, u * .38, s.c('#28b0a6', 0, -.3))) }
    s.hill(.95, .02, 3, '#4f7f4b', { off: 3 }); s.forest(x => .99 * H, 26, .14, .3, '#1a4746', { keep: x => x < .2 || x > .8 })
  } else {
    s.hill(.88, .025, 2, '#8aae66', { off: 12, fade: '#5f8a4e' })
    const cx = v === 2 ? .42 : .55
    s.add(el(smoothV(s, [[cx, .775], [cx + .04, .84], [cx - .07, .91], [cx - .02, 1.02]], [[cx + .006, .775], [cx + .055, .84], [cx - .035, .91], [cx + .07, 1.02]]), s.c('#e5cfa3', 0, .1)))
    s.grass(.88, 1, 90, '#b3c777', { h: 26 }); let fl = ''; for (let i = 0; i < 70; i++) { const x = s.r() * W, y = (.89 + s.r() * .1) * H; fl += `M${f(x - 3)} ${f(y)}a3 3 0 1 0 6 0a3 3 0 1 0 -6 0` } s.add(el(fl, s.c('#f4c64e', 0, .1)))
    s.hiker(cx - .025, .905, 72); s.hiker(cx + .002, .888, 62, '#d2693f'); if (v === 2) tent(s, .74, .93, 150)
    s.forest(x => 1.03 * H, 20, .22, .46, '#174443', { keep: x => x < .13 || x > .9 })
  }
  return s
}
export { SPRUCE, smoothV, boat, chalkWall }
