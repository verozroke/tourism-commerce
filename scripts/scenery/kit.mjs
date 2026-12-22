// Drawing kit for the travel-poster scenes: colour, noise, light and landscape parts.
// Everything returns SVG strings, no dependencies.

export const rng = seed => {
  let a = (seed * 2654435761) >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export const noise = seed => {
  const r = rng(seed), v = Array.from({ length: 257 }, () => r() * 2 - 1)
  const one = x => { const i = Math.floor(x), f = x - i, s = f * f * (3 - 2 * f); return v[i & 255] * (1 - s) + v[(i + 1) & 255] * s }
  return (x, oct = 3) => { let s = 0, a = 1, n = 0; for (let o = 0; o < oct; o++) { s += one(x * 2 ** o + o * 37) * a; n += a; a /= 2 } return s / n }
}

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const hex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')
export const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return hex(A.map((v, i) => v + (B[i] - v) * t)) }

// sky: top to horizon; haze: colour of the distance; tint/k: what the light does to materials
export const LIGHTS = {
  dawn: { sky: ['#5d7f9f', '#a9b9c2', '#f0c3a6', '#fbe3c4'], haze: '#eac7b4', tint: '#f3b394', k: .2, lit: '#ffe0bd', shade: '#46506f', sun: '#fff3d9', cloud: '#fdeedd' },
  day: { sky: ['#3f97b8', '#7cc0d2', '#bfe2e4', '#eaf3e8'], haze: '#c5e0e0', tint: '#ffffff', k: .04, lit: '#fff6dc', shade: '#2f4d6b', sun: '#fffbe8', cloud: '#ffffff' },
  golden: { sky: ['#e8a15c', '#f2bb74', '#f9d797', '#fdeec4'], haze: '#f3cf95', tint: '#f0a14e', k: .22, lit: '#ffe3a1', shade: '#5b4560', sun: '#fffbe6', cloud: '#fdeac2' },
  dusk: { sky: ['#27365c', '#5c5f82', '#c97f7c', '#f3b283'], haze: '#b98587', tint: '#6d5476', k: .36, lit: '#ffbe91', shade: '#1f2747', sun: '#ffd9a0', cloud: '#e39a86' },
  night: { sky: ['#081428', '#10253f', '#1b3f5b', '#2f6374'], haze: '#25506a', tint: '#0f2740', k: .64, lit: '#9fc7d3', shade: '#050d1c', sun: '#f4f1dd', cloud: '#2c5468' },
  mist: { sky: ['#8fb0b5', '#b3cbcb', '#d3dfd9', '#eaeee4'], haze: '#d2dcd6', tint: '#a9bfbd', k: .22, lit: '#fbf7e8', shade: '#47616b', sun: '#ffffff', cloud: '#f3f5ee' },
}

const f = v => Math.round(v * 10) / 10
export const path = (pts, close = true) => 'M' + pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + (close ? 'z' : '')
export const smooth = (pts, close = false) => {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], m = (p[0] + q[0]) / 2; d += `C${f(m)} ${f(p[1])} ${f(m)} ${f(q[1])} ${f(q[0])} ${f(q[1])}` }
  return d + (close ? 'z' : '')
}
export const el = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra && ' ' + extra}/>`
export const poly = (pts, fill, extra) => el(path(pts), fill, extra)
export const line = (d, stroke, w, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}"${extra && ' ' + extra}/>`
export const rect = (x, y, w, h, fill, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}"${extra && ' ' + extra}/>`
export const circle = (x, y, r, fill, extra = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}"${extra && ' ' + extra}/>`
export const ellipse = (x, y, a, b, fill, extra = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="${fill}"${extra && ' ' + extra}/>`

export class Scene {
  constructor({ light = 'day', seed = 1, W = 1600, H = 1000, sunX = .72, sunY = .3, sunR = 46, side = 1, horizon = .62, pad = 0 }) {
    Object.assign(this, { L: LIGHTS[light], light, seed, W, H, sunX, sunY, sunR, side, horizon, pad, r: rng(seed), n: noise(seed + 7), out: [], defs: [], ids: 0 })
    this.night = light === 'night'
  }
  // material colour under this light at a distance 0 (near) .. 1 (far)
  c(color, far = 0, light = 0) {
    let v = mix(color, this.L.tint, this.L.k)
    if (light > 0) v = mix(v, this.L.lit, light)
    if (light < 0) v = mix(v, this.L.shade, -light)
    return mix(v, this.L.haze, far)
  }
  add(...s) { this.out.push(...s.flat()); return this }
  grad(stops, vertical = true, op) {
    const id = 'g' + this.ids++
    this.defs.push(`<linearGradient id="${id}" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops.map((c, i) => { const [col, o] = Array.isArray(c) ? c : [c]; return `<stop offset="${f(i / (stops.length - 1) * 100) / 100}" stop-color="${col}"${o !== undefined ? ` stop-opacity="${o}"` : ''}/>` }).join('')}</linearGradient>`)
    return `url(#${id})`
  }
  glow(x, y, r, color, o = .5) {
    const id = 'g' + this.ids++
    this.defs.push(`<radialGradient id="${id}"><stop stop-color="${color}" stop-opacity="${o}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`)
    return circle(x, y, r, `url(#${id})`)
  }
  sky({ stars = this.night ? 150 : this.light === 'dusk' ? 34 : 0, sun = true } = {}) {
    const { W, H, L } = this, hz = this.horizon * H
    this.add(this.pad ? rect(0, -this.pad, W, this.pad + 2, L.sky[0]) : '', rect(0, 0, W, H, L.sky[3]), rect(0, 0, W, hz + 2, this.grad(L.sky)))
    for (let i = 0; i < stars; i++) { const y = this.r() ** 1.3 * hz * (this.night ? .92 : .5); this.add(circle(this.r() * W, y, .8 + this.r() ** 4 * 3, '#fdf6df', `opacity="${f(.35 + this.r() * .6)}"`)) }
    const x = this.sunX * W, y = this.sunY * H, R = this.sunR
    if (!sun) return this
    if (this.night) { this.add(this.glow(x, y, R * 4, '#cfe3e2', .28), `<path d="M${f(x + R * .5)} ${f(y - R * .78)}A${f(R * .9)} ${f(R * .9)} 0 1 0 ${f(x + R * .78)} ${f(y + R * .5)}A${f(R * .78)} ${f(R * .78)} 0 0 1 ${f(x + R * .5)} ${f(y - R * .78)}z" fill="#f1eedb"/>`) }
    else this.add(this.glow(x, y, R * 6, L.sun, .75), circle(x, y, R, L.sun))
    return this
  }
  wisps(n = 5, y0 = .1, y1 = .4, o = .7) {
    for (let i = 0; i < n; i++) {
      const w = (.12 + this.r() * .3) * this.W, x = this.r() * (this.W + w) - w * .6, y = (y0 + this.r() * (y1 - y0)) * this.H, h = 5 + this.r() * 13
      this.add(el(`M${f(x)} ${f(y)}Q${f(x + w * .35)} ${f(y - h * 1.7)} ${f(x + w)} ${f(y - h * .2)}Q${f(x + w * .55)} ${f(y + h)} ${f(x)} ${f(y)}z`, this.L.cloud, `opacity="${f(o * (.55 + this.r() * .45))}"`))
    }
    return this
  }
  puff(x, y, w, o = .92) {
    const k = [[-.42, .13], [-.2, .24], [.06, .31], [.29, .2], [.45, .11]], X = x * this.W, Y = y * this.H
    const id = 'c' + this.ids++
    this.defs.push(`<clipPath id="${id}"><rect x="${f(X - w)}" y="${f(Y - w)}" width="${f(w * 2)}" height="${f(w)}"/></clipPath>`)
    this.add(`<g clip-path="url(#${id})" opacity="${o}">` + k.map(([dx, r]) => circle(X + dx * w, Y - r * w * .1, r * w * .72, this.L.cloud)).join('') + '</g>')
    return this
  }
  // soft rolling line
  hill(y, amp, freq, color, { off = 0, oct = 2, far = 0, bottom = this.H, fade } = {}) {
    const pts = []
    for (let i = 0; i <= 40; i++) { const x = i / 40; pts.push([x * this.W, y * this.H + this.n(x * freq + off, oct) * amp * this.H]) }
    const fill = fade ? this.grad([this.c(color, far), this.c(fade, far)]) : this.c(color, far)
    this.add(el(smooth(pts) + `L${this.W} ${bottom}L0 ${bottom}z`, fill))
    return x => { const i = Math.max(0, Math.min(39.99, x * 40)), a = pts[Math.floor(i)][1], b = pts[Math.floor(i) + 1][1]; return a + (b - a) * (i % 1) }
  }
  // one faceted mountain: shadow body, lit side, optional snow
  peak(x, top, base, wl, wr, { color = '#5d6f7c', far = 0, snow = 0, rough = 1, light = .26, dark = .24, snowColor = '#f6faf8', cuts = 3 } = {}) {
    const { W, H, side } = this, r = this.r, X = x * W, T = top * H, B = base * H, hgt = B - T
    const edge = (w, dir) => {
      const p = [[X, T]], n = 11
      for (let i = 1; i <= n; i++) { const t = i / n, j = i === n ? 0 : 1; p.push([X + dir * w * W * (t ** 1.08 + (r() - .5) * .055 * rough * j), T + hgt * (t + (r() - .5) * .065 * rough * j)]) }
      return p
    }
    const Lf = edge(wl, -1), Rt = edge(wr, 1), lean = side > 0 ? -.1 : .1
    const spine = Lf.map((p, i) => { const t = i / 11; return [X + (lean * t + (i % 2 ? .055 : -.05) * Math.min(1, t * 2.4) * (r() * .6 + .7)) * (wl + wr) * W * .5, T + hgt * t] })
    const litEdge = side > 0 ? Rt : Lf, dkEdge = side > 0 ? Lf : Rt
    const body = this.c(color, far, -dark), lit = this.c(color, far, light)
    this.add(poly([...Lf, ...[...Rt].reverse()], body), poly([...spine, ...[...litEdge].reverse()], lit))
    // ribs running down the slopes
    for (let i = 0; i < cuts; i++) {
      const dir = i % 2 ? 1 : -1, t0 = .14 + r() * .3, t1 = Math.min(.98, t0 + .3 + r() * .35), w = dir > 0 ? wr : wl
      const at = (t, k) => [X + dir * w * W * t * k, T + hgt * t], k = .35 + r() * .35
      const s = (dir === side) ? this.c(color, far, -dark * .35) : this.c(color, far, -dark * 1.7)
      this.add(poly([at(t0, k * .8), at((t0 + t1) / 2, k * 1.04), at(t1, k * 1.08), at(t1 * .98, k * .72), at((t0 + t1) / 2, k * .84)], s))
    }
    if (snow) {
      const cut = (edge, w, dir, color2) => {
        const top = [], n = 5
        for (const p of edge) { if (p[1] - T < hgt * snow) top.push(p) }
        const last = top[top.length - 1], sp = spine.filter(p => p[1] - T < hgt * snow * 1.1), end = sp[sp.length - 1], low = []
        for (let i = 1; i < n; i++) { const t = i / n; low.push([last[0] + (end[0] - last[0]) * t, last[1] + (end[1] - last[1]) * t + (i % 2 ? hgt * snow * (.2 + r() * .22) : -hgt * snow * (.06 + r() * .14))]) }
        this.add(poly([...top, ...low, ...sp.reverse()], color2))
      }
      const sl = this.c(snowColor, far * .8, .1), sd = mix(this.c(snowColor, far * .8), this.c('#7fa0b8', far), .55)
      cut(dkEdge, 0, 0, sd); cut(litEdge, 0, 0, sl)
    }
    return this
  }
  range(n, top, base, o = {}) {
    const items = []
    for (let i = 0; i < n; i++) { const x = (i + .15 + this.r() * .7) / n * 1.2 - .1, h = top + (this.r() - .3) * (o.vary ?? .12); items.push([x, h, .85 / n * (1 + this.r() * .8), .85 / n * (1 + this.r() * .8)]) }
    items.sort((a, b) => a[1] - b[1])
    for (const [x, t, a, b] of items) this.peak(x, Math.min(t, base - .03), base, a, b, { ...o, cuts: o.cuts ?? 1 })
    return this
  }
  // narrow Tien Shan spruce as raw path, many of them go into one <path>
  spruce(x, y, h, fat = .17) {
    const n = Math.max(3, Math.min(6, Math.round(h / 24))), w = h * fat, side = dir => { const p = []; for (let i = 1; i <= n; i++) { const t = i / n, yy = y - h + h * .94 * t, k = w * t ** .8 * (.86 + this.r() * .28); p.push([x + dir * k, yy]); if (i < n) p.push([x + dir * k * .48, yy - h * .02]) } return p }
    const pts = [[x, y - h], ...side(-1), [x, y], ...side(1).reverse()].map(p => p.map(Math.round))
    let d = `M${pts[0]}l`, prev = pts[0]
    for (const q of pts.slice(1)) { const a = q[0] - prev[0], b = q[1] - prev[1]; d += (d.endsWith('l') || a < 0 ? '' : ' ') + a + (b < 0 ? '' : ' ') + b; prev = q }
    return d + 'z'
  }
  // forest along a line; two tones give volume
  forest(line, n, h0, h1, color, { far = 0, x0 = 0, x1 = 1, keep = () => true, fat } = {}) {
    let a = '', b = ''
    const xs = Array.from({ length: n }, (_, i) => x0 + (i + this.r()) / n * (x1 - x0))
    for (const x of xs) { if (!keep(x)) continue; const h = (h0 + this.r() * (h1 - h0)) * this.H, y = line(x) + this.r() * h * .12, t = this.spruce(x * this.W, y, h, fat); if (this.r() > .5) a += t; else b += t }
    this.add(el(a, this.c(color, far, -.12)), el(b, this.c(color, far, .06)))
    return this
  }
  // mirrored copy of what fn draws, softened, plus ripples
  water(y, colors, land, { ripple = 26, o = .42, bottom = 1, glint = true } = {}) {
    const { W, H } = this, Y = y * H, B = bottom * H
    this.add(rect(0, Y, W, B - Y, this.grad(colors.map(c => Array.isArray(c) ? c[0] : this.c(c)))))
    if (land) {
      const id = 'w' + this.ids++
      this.defs.push(`<clipPath id="${id}"><rect x="0" y="${f(Y)}" width="${W}" height="${f(B - Y)}"/></clipPath>`)
      this.add(`<g clip-path="url(#${id})" opacity="${o}"><g transform="matrix(1 0 0 -.82 0 ${f(Y * 1.82)})"><use href="#${land}"/></g></g>`)
    }
    let light = '', dark = ''
    for (let i = 0; i < ripple; i++) {
      const t = this.r() ** .7, yy = Y + 8 + t * (B - Y - 10), w = (30 + this.r() * 190) * (.4 + t), x = this.r() * W, h = 1 + t * 3
      const d = `M${f(x)} ${f(yy)}Q${f(x + w / 2)} ${f(yy - h)} ${f(x + w)} ${f(yy)}Q${f(x + w / 2)} ${f(yy + h)} ${f(x)} ${f(yy)}z`
      if (i % 3) light += d; else dark += d
    }
    this.add(el(light, this.L.lit, 'opacity=".34"'), el(dark, this.L.shade, 'opacity=".2"'))
    if (glint) {
      let g = ''; const x = this.sunX * W
      for (let i = 0; i < 16; i++) { const t = (i + this.r()) / 16, yy = Y + 4 + t * (B - Y) * .8, w = (16 + t * 90) * (.5 + this.r()), h = 1.2 + t * 3, cx = x + (this.r() - .5) * 40 * (1 + t * 2); g += `M${f(cx - w)} ${f(yy)}Q${f(cx)} ${f(yy - h)} ${f(cx + w)} ${f(yy)}Q${f(cx)} ${f(yy + h)} ${f(cx - w)} ${f(yy)}z` }
      this.add(el(g, this.L.sun, `opacity="${this.night ? .4 : .55}"`))
    }
    return this
  }
  // draws a group that water() can mirror by id
  land(fn) { const id = 'l' + this.ids++; this.add(`<g id="${id}">${this.capture(fn)}</g>`); return id }
  capture(fn) { const keep = this.out; this.out = []; fn(); const s = this.out.join(''); this.out = keep; return s }
  grass(y0, y1, n, color, { h = 26, light = 0 } = {}) {
    let d = ''
    for (let i = 0; i < n; i++) {
      const t = this.r(), x = this.r() * this.W, y = (y0 + t * (y1 - y0)) * this.H, s = h * (.45 + t * .8)
      for (let j = -2; j <= 2; j++) d += `M${f(x + j * s * .12)} ${f(y)}Q${f(x + j * s * .2)} ${f(y - s * .6)} ${f(x + j * s * .42)} ${f(y - s * (1 - Math.abs(j) * .16))}L${f(x + j * s * .12 + s * .07)} ${f(y)}z`
    }
    return this.add(el(d, this.c(color, 0, light)))
  }
  stones(y0, y1, n, color, size = 16) {
    for (let i = 0; i < n; i++) { const t = this.r(), x = this.r() * this.W, y = (y0 + t * (y1 - y0)) * this.H, s = size * (.3 + t) * (.5 + this.r()); this.add(poly([[x - s, y], [x - s * .7, y - s * .5], [x - s * .1, y - s * .75], [x + s * .6, y - s * .45], [x + s, y]], this.c(color, 0, -.12)), poly([[x - s * .1, y - s * .75], [x + s * .6, y - s * .45], [x + s, y], [x + s * .1, y]], this.c(color, 0, .15))) }
    return this
  }
  birds(x, y, n = 5, s = 13) {
    let d = ''
    for (let i = 0; i < n; i++) { const X = x * this.W + (this.r() - .5) * 170, Y = y * this.H + (this.r() - .5) * 60, k = s * (.6 + this.r() * .6); d += `M${f(X - k)} ${f(Y - k * .3)}Q${f(X - k * .4)} ${f(Y - k * .55)} ${f(X)} ${f(Y)}Q${f(X + k * .4)} ${f(Y - k * .55)} ${f(X + k)} ${f(Y - k * .3)}` }
    return this.add(line(d, this.c('#2b3340'), 2.4, 'stroke-linecap="round" opacity=".7"'))
  }
  // small hiker for scale, feet at x,y
  hiker(x, y, h, jacket = '#28b0a6', flip = 1) {
    const X = x * this.W, Y = y * this.H, u = h / 10, c = v => this.c(v), dark = c('#27303f')
    return this.add(`<g transform="translate(${f(X)} ${f(Y)}) scale(${(u * flip).toFixed(2)} ${u.toFixed(2)})">` +
      `<path d="M-1 -4.6L-1.7 0H-.8L.1 -3L.9 0H1.8L1.1 -4.6z" fill="${dark}"/><path d="M-1.3 -7.7Q0 -8.5 1.2 -7.7L1.5 -4.2H-1.4z" fill="${c(jacket)}"/><path d="M-1.2 -7.6Q-2.6 -7.4 -2.5 -5.2L-1.4 -4.8z" fill="${c('#d9a441')}"/><circle cx=".1" cy="-9" r=".95" fill="${c('#c98f6b')}"/><path d="M-.95 -9.1Q0 -10.7 1.1 -9.2z" fill="${c('#8f3b33')}"/><path d="M1.2 -7L2.5 -5.4L2.7 0" fill="none" stroke="${dark}" stroke-width=".28"/></g>`)
  }
  svg(title) { return `<svg xmlns="http://www.w3.org/2000/svg" width="${this.W}" height="${this.H + this.pad}" viewBox="0 ${-this.pad} ${this.W} ${this.H + this.pad}"><title>${title}</title><defs>${this.defs.join('')}</defs>${this.out.join('')}</svg>` }
}
