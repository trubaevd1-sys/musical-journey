// Ліпить модель зайчика з плавно злитих форм і зберігає її в models/bunny.bin
// Запуск: node tools/bake-bunny.js
'use strict';
const fs = require('node:fs'), path = require('node:path');
const { hypot, min, max, abs, sqrt, exp, sign } = Math;
const clamp = (x, a = 0, b = 1) => min(b, max(a, x)), sst = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, smax = (a, b, k) => -smin(-a, -b, k);
const ell = (x, y, z, c, r) => { x -= c[0]; y -= c[1]; z -= c[2]; const k0 = hypot(x / r[0], y / r[1], z / r[2]), k1 = hypot(x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2); return k1 < 1e-9 ? -min(...r) : k0 * (k0 - 1) / k1; };
function cone(x, y, z, a, b, r1, r2) { // конус із круглими кінцями
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], l2 = bx * bx + by * by + bz * bz, rr = r1 - r2, a2 = l2 - rr * rr, il = 1 / l2, px = x - a[0], py = y - a[1], pz = z - a[2], Y = px * bx + py * by + pz * bz, Z = Y - l2;
  const qx = px * l2 - bx * Y, qy = py * l2 - by * Y, qz = pz * l2 - bz * Y, x2 = qx * qx + qy * qy + qz * qz, y2 = Y * Y * l2, z2 = Z * Z * l2, k = sign(rr) * rr * rr * x2;
  if (sign(Z) * a2 * z2 > k) return sqrt(x2 + z2) * il - r2; if (sign(Y) * a2 * y2 < k) return sqrt(x2 + y2) * il - r1; return (sqrt(x2 * a2 * il) + Y * rr) * il - r1;
}
/* ── форма ── */
const norm = v => { const l = hypot(...v); return v.map(x => x / l); };
const J = { neck: [0, .98, 0], arm: [.38, .80, .04], paw: [.86, .72, .13], hip: [.25, .33, .02], ear: [.29, 1.80, -.05], tail: [0, .40, -.44] };
const EL = 1.06, EA = norm([.20, 1, -.04]);
const head = (x, y, z) => { let d = ell(x, y, z, [0, 1.40, 0], [.78, .61, .63]); d = smin(d, ell(abs(x), y, z, [.33, 1.22, .13], [.44, .37, .47]), .22); return smin(d, ell(x, y, z, [0, 1.225, .575], [.17, .105, .075]), .13); };
const body = (x, y, z) => smin(ell(x, y, z, [0, .62, -.01], [.44, .50, .40]), ell(x, y, z, [0, .40, 0], [.55, .40, .47]), .26);
const tail = (x, y, z) => ell(x, y, z, [0, .40, -.56], [.19, .19, .18]);
const side = (v, s) => [v[0] * s, v[1], v[2]];
const arm = (x, y, z, s) => smin(cone(x, y, z, side(J.arm, s), side(J.paw, s), .125, .15), ell(x, y, z, side(J.paw, s), [.17, .165, .165]), .06);
const leg = (x, y, z, s) => smin(cone(x, y, z, side(J.hip, s), [.27 * s, .17, .06], .20, .165), ell(x, y, z, [.275 * s, .145, .17], [.19, .145, .27]), .12);
function earUV(x, y, z, s) { const p = [x * s - J.ear[0], y - J.ear[1], z - J.ear[2]], u = p[0] * EA[0] + p[1] * EA[1] + p[2] * EA[2], v = p[0] * EA[1] - p[1] * EA[0]; return [u, v, p[2] - u * EA[2]]; }
const groove = (u, v, n) => ell(u, v, n, [.55, 0, .115], [.43, .108, .078]);
const ear = (x, y, z, s) => { const [u, v, n] = earUV(x, y, z, s); return smax(ell(u, v, n, [.50, 0, 0], [.60, .195, .108]), -groove(u, v, n), .05); };
function sdf(x, y, z) {
  let d = smin(head(x, y, z), body(x, y, z), .13);
  for (const s of [-1, 1]) { d = smin(d, arm(x, y, z, s), .11); d = smin(d, leg(x, y, z, s), .10); d = smin(d, ear(x, y, z, s), .10); }
  return smin(d, tail(x, y, z), .06);
}
/* ── сітка (surface nets) ── */
const H = +process.argv[2] || .042, lo = [-1.14, -.06, -.86], n = [Math.ceil(2.28 / H), Math.ceil(3.08 / H), Math.ceil(1.72 / H)], S = [n[0] + 1, n[1] + 1, n[2] + 1];
const val = new Float32Array(S[0] * S[1] * S[2]), at = (i, j, k) => i + S[0] * (j + S[1] * k);
for (let k = 0; k < S[2]; k++) for (let j = 0; j < S[1]; j++) for (let i = 0; i < S[0]; i++) val[at(i, j, k)] = sdf(lo[0] + i * H, lo[1] + j * H, lo[2] + k * H);
const pos = [], idx = [], cell = new Int32Array(val.length).fill(-1), CE = []; for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) CE.push([a, a | b]);
const c3 = a => [a & 1, a >> 1 & 1, a >> 2 & 1];
for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) {
  let cnt = 0; const p = [0, 0, 0]; for (const [a, b] of CE) { const A = c3(a), B = c3(b), va = val[at(i + A[0], j + A[1], k + A[2])], vb = val[at(i + B[0], j + B[1], k + B[2])]; if ((va < 0) === (vb < 0)) continue; const t = va / (va - vb); for (let q = 0; q < 3; q++) p[q] += A[q] + t * (B[q] - A[q]); cnt++; }
  if (cnt) { cell[at(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + p[0] / cnt) * H, lo[1] + (j + p[1] / cnt) * H, lo[2] + (k + p[2] / cnt) * H); }
}
for (let k = 1; k < n[2]; k++) for (let j = 1; j < n[1]; j++) for (let i = 1; i < n[0]; i++) for (let q = 0; q < 3; q++) {
  const d = [0, 0, 0]; d[q] = 1; const a = val[at(i, j, k)], b = val[at(i + d[0], j + d[1], k + d[2])]; if ((a < 0) === (b < 0)) continue;
  const u = [0, 0, 0], v = [0, 0, 0]; u[(q + 1) % 3] = 1; v[(q + 2) % 3] = 1; const c = (x, y) => cell[at(i - x * u[0] - y * v[0], j - x * u[1] - y * v[1], k - x * u[2] - y * v[2])], Q = [c(0, 0), c(1, 0), c(1, 1), c(0, 1)]; if (Q.includes(-1)) continue;
  if (a < 0) idx.push(Q[0], Q[1], Q[2], Q[0], Q[2], Q[3]); else idx.push(Q[0], Q[2], Q[1], Q[0], Q[3], Q[2]);
}
const grad = (x, y, z, e = .004) => [sdf(x + e, y, z) - sdf(x - e, y, z), sdf(x, y + e, z) - sdf(x, y - e, z), sdf(x, y, z + e) - sdf(x, y, z - e)].map(v => v / (2 * e));
const N = pos.length / 3, P16 = new Int16Array(N * 3), N8 = new Int8Array(N * 4), SI = new Uint8Array(N * 4), SW = new Uint8Array(N * 4), MK = new Uint8Array(N * 4);
/* кістки: 0 тулуб, 1 голова, 2-4 ліве вухо, 5-7 праве, 8-9 руки, 10-11 ноги, 12 хвіст, 13-14 плечі */
const SCALE = 4; let bottom = 9;
for (let i = 0; i < N; i++) {
  let [x, y, z] = pos.slice(i * 3, i * 3 + 3); for (let t = 0; t < 4; t++) { const d = sdf(x, y, z), g = grad(x, y, z), l = max(.05, g[0] ** 2 + g[1] ** 2 + g[2] ** 2); x -= d * g[0] / l; y -= d * g[1] / l; z -= d * g[2] / l; }
  bottom = min(bottom, y); const nn = norm(grad(x, y, z)), w = new Float64Array(15), soft = (d, s) => exp(-max(d, -.06) / s);
  const hd = head(x, y, z), bd = body(x, y, z); w[1] = soft(hd, .055); w[0] = soft(bd, .055); w[12] = soft(tail(x, y, z), .03) * (z < -.4 ? 1 : 0);
  let inner = -1, sleeve = 0;
  for (const s of [-1, 1]) {
    const [u, v, m] = earUV(x, y, z, s), we = soft(ear(x, y, z, s), .035) * (x * s > 0 ? 1 : 0), t = u / EL, b1 = 1 - sst(.16, .42, t), b3 = sst(.5, .78, t), o = s < 0 ? 2 : 5; w[o] = we * b1; w[o + 2] = we * b3; w[o + 1] = we * max(0, 1 - b1 - b3);
    if (x * s > 0 && y > 1.75 && m > -.03) inner = max(inner, -groove(u, v, m));
    const wa = soft(arm(x, y, z, s), .035) * (x * s > .2 ? 1 : 0); { const a = side(J.arm, s), b = side(J.paw, s), q = b.map((c, k) => c - a[k]), t = ((x - a[0]) * q[0] + (y - a[1]) * q[1] + (z - a[2]) * q[2]) / (q[0] ** 2 + q[1] ** 2 + q[2] ** 2), sh = 1 - sst(-.05, .45, t); w[s < 0 ? 8 : 9] = wa * (1 - sh); w[s < 0 ? 13 : 14] = wa * sh; } w[s < 0 ? 10 : 11] = soft(leg(x, y, z, s), .04) * (x * s > 0 ? 1 : 0) * sst(.55, .40, y);
    if (x * s > .2 && y < 1.3) { // нижче шиї другий канал означає шов рукава, третій — відстань уздовж руки
      const a = side(J.arm, s), b = side(J.paw, s), q = b.map((c, k) => c - a[k]); sleeve = clamp(((x - a[0]) * q[0] + (y - a[1]) * q[1] + (z - a[2]) * q[2]) / (q[0] ** 2 + q[1] ** 2 + q[2] ** 2) * .7 + .15); inner = (bd - arm(x, y, z, s)) * .5; }
  }
  const o = [...w.keys()].sort((a, b) => w[b] - w[a]).slice(0, 4), sum = o.reduce((a, b) => a + w[b], 0); let left = 255; o.forEach((b, k) => { const q = k === 3 ? left : min(left, Math.round(w[b] / sum * 255)); left -= q; SI[i * 4 + k] = b; SW[i * 4 + k] = q; }); SW[i * 4] += left - SW[i * 4 + 3] > 0 ? 0 : 0;
  { let t = 0; for (let k = 0; k < 4; k++) t += SW[i * 4 + k]; SW[i * 4] += 255 - t; }
  let ao = 0, ww = 0; for (const h of [.04, .09, .16, .26, .4]) { const k = 1 / (1 + h * 4); ao += k * clamp((h - sdf(x + nn[0] * h, y + nn[1] * h, z + nn[2] * h)) / h); ww += k; }
  const legW = (w[10] + w[11]) / [...w].reduce((a, b) => a + b, 0), hw = .5 + (bd - hd) / .5;
  MK.set([Math.round(255 * clamp(1 - ao / ww * 1.15)), Math.round(255 * clamp(.5 + (inner === -1 ? -.1 : inner) / .2)), Math.round(255 * sleeve), Math.round(255 * clamp(hw))], i * 4);
  P16.set([x, y, z].map(v => Math.round(v / SCALE * 32767)), i * 3); N8.set(nn.map(v => Math.round(v * 127)), i * 4);
}
/* рельєф обличчя, щоб очі й ніс сідали точно на поверхню */
const F = { x0: -.72, x1: .72, y0: .80, y1: 1.96, nx: 37, ny: 30, z: [] };
for (let j = 0; j < F.ny; j++) for (let i = 0; i < F.nx; i++) { const x = F.x0 + (F.x1 - F.x0) * i / (F.nx - 1), y = F.y0 + (F.y1 - F.y0) * j / (F.ny - 1); let z = 1.1; for (let t = 0; t < 90 && z > -.5; t++) { const d = head(x, y, z); if (d < .001) break; z -= d * .8; } F.z.push(+max(z, -.2).toFixed(4)); }
const I = N < 65536 ? new Uint16Array(idx) : new Uint32Array(idx), bufs = { pos: P16, nor: N8, si: SI, sw: SW, mask: MK, idx: I }, meta = { n: N, scale: SCALE, joints: J, earLen: EL, earAxis: EA, face: F, at: {} }; let off = 0; const parts = [];
for (const k in bufs) { const b = Buffer.from(bufs[k].buffer, bufs[k].byteOffset, bufs[k].byteLength), padN = (4 - b.length % 4) % 4; meta.at[k] = [off, bufs[k].length]; parts.push(b, Buffer.alloc(padN)); off += b.length + padN; }
let js = Buffer.from(JSON.stringify(meta)); js = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 32)]); const hd = Buffer.alloc(4); hd.writeUInt32LE(js.length);
const out = path.join(__dirname, '..', 'models', 'bunny.bin'); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, Buffer.concat([hd, js, ...parts]));
console.log({ вершин: N, трикутників: idx.length / 3, 'КБ': Math.round(fs.statSync(out).size / 1024), 'КБ gzip': Math.round(require('node:zlib').gzipSync(fs.readFileSync(out)).length / 1024), низ: +bottom.toFixed(3) });
