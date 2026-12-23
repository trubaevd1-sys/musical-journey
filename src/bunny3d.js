// Зайчик: модель зі скелетом, обличчя, одяг і рухи.
import * as T from '/vendor/three.module.min.js';

// На межі силуету нормаль може відвернутися від камери, і згладжений піксель стає чорним. Повертаємо її назад у всіх матеріалах.
for (const k of ['standard', 'physical']) T.ShaderLib[k].fragmentShader = T.ShaderLib[k].fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n { vec3 vd = normalize( vViewPosition ); float nv = dot( normal, vd ); if ( nv < .11 ) normal = normalize( normal + vd * ( .11 - nv ) ); }').replace('#include <clearcoat_normal_fragment_begin>', '#ifdef USE_CLEARCOAT\n vec3 clearcoatNormal = normal;\n#endif');

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), C = c => new T.Color(c), clamp = T.MathUtils.clamp, PI = Math.PI, DOWN = V(0, -1, 0);
export const damp = (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt));
let M = null;
export async function loadBunny(url = '/models/bunny.bin') {
  if (M) return M;
  const b = window.BUNNY ? Uint8Array.from(atob(window.BUNNY), c => c.charCodeAt(0)).buffer : await (await fetch(url)).arrayBuffer(), len = new DataView(b).getUint32(0, true), meta = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, len))), o = 4 + len;
  const arr = (k, A) => new A(b, o + meta.at[k][0], meta.at[k][1]), p = arr('pos', Int16Array), pos = new Float32Array(p.length); for (let i = 0; i < p.length; i++) pos[i] = p[i] / 32767 * meta.scale;
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(arr('nor', Int8Array), 4, true));
  g.setAttribute('skinIndex', new T.BufferAttribute(arr('si', Uint8Array), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(arr('sw', Uint8Array), 4, true)); g.setAttribute('aMask', new T.BufferAttribute(arr('mask', Uint8Array), 4, true));
  g.setIndex(new T.BufferAttribute(arr('idx', Uint16Array), 1)); return M = { g, meta };
}
/* точка на обличчі й напрям назовні */
function onFace(x, y) {
  const F = M.meta.face, z = (x, y) => { const u = clamp((x - F.x0) / (F.x1 - F.x0), 0, .999) * (F.nx - 1), v = clamp((y - F.y0) / (F.y1 - F.y0), 0, .999) * (F.ny - 1), i = u | 0, j = v | 0, a = u - i, b = v - j, q = (i, j) => F.z[j * F.nx + i]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
  const e = .03, n = V(-(z(x + e, y) - z(x - e, y)) / (2 * e), -(z(x, y + e) - z(x, y - e)) / (2 * e), 1).normalize(); return { p: V(x, y, z(x, y)), n };
}

/* ── обличчя: малюнок-маска. Червоний канал — лінії, зелений — рум'янець, синій — рот ── */
const FW = 1024, FH = 824;
function drawFace(c, f) {
  const F = M.meta.face, u = FW / (F.x1 - F.x0), X = x => (x - F.x0) * u, Y = y => (F.y1 - y) * u;
  c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000'; c.fillRect(0, 0, FW, FH); c.globalCompositeOperation = 'lighter'; c.lineCap = c.lineJoin = 'round';
  const line = (pts, w = .02, col = '#f00') => { c.strokeStyle = col; c.lineWidth = w * u; c.beginPath(); c.moveTo(X(pts[0][0]), Y(pts[0][1])); for (let i = 1; i < pts.length; i += 2) c.quadraticCurveTo(X(pts[i][0]), Y(pts[i][1]), X(pts[i + 1][0]), Y(pts[i + 1][1])); c.stroke(); };
  for (const s of [-1, 1]) {
    const bx = X(s * .475), by = Y(1.125), g = c.createRadialGradient(0, 0, 0, 0, 0, 1), a = f.blush; g.addColorStop(0, `rgba(0,255,0,${a})`); g.addColorStop(.45, `rgba(0,255,0,${a * .72})`); g.addColorStop(1, 'rgba(0,255,0,0)');
    c.save(); c.translate(bx, by); c.scale(.165 * u, .105 * u); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore();
    const x = s * .325, y = 1.29, e = f.eyes === 'wink' ? (s < 0 ? 'happy' : 'open') : f.eyes;
    if (e === 'happy') line([[x - .088, y - .028], [x, y + .125], [x + .088, y - .028]], .027);
    if (e === 'closed') line([[x - .088, y + .015], [x, y - .085], [x + .088, y + .015]], .025);
    if (e === 'tight') line([[x - s * .07, y + .055], [x + s * .0, y + .02], [x + s * .065, y], [x + s * .0, y - .02], [x - s * .07, y - .055]], .026);
    if (f.lash && e !== 'tight') { const o = e === 'open' || e === 'sad' ? [[.088, .084, .136, .116], [.104, .038, .154, .058]] : e === 'closed' ? [[.082, .012, .124, -.006], [.06, -.016, .094, -.046]] : [[.084, -.018, .124, .004], [.074, .012, .112, .042]]; for (const [a, b, d, g] of o) line([[x + s * a, y + b], [x + s * (a + d) / 2, y + (b + g) / 2 - .004], [x + s * d, y + g]], .015); }
    if (f.brow === 'sad') line([[x + s * .10, y + .185], [x + s * .015, y + .235], [x - s * .065, y + .255]], .02);
    if (f.brow === 'up') line([[x - .055, y + .22], [x, y + .25], [x + .055, y + .22]], .017);
  }
  const m = f.mouth, shape = (fn) => { c.fillStyle = '#00f'; c.beginPath(); fn(); c.closePath(); c.fill(); };
  if (m === 'smile' || m === 'open') line([[0, 1.19], [0, 1.165], [0, 1.142]], .015);
  if (m === 'smile') line([[-.078, 1.14], [-.062, 1.088], [-.018, 1.112], [-.006, 1.12], [0, 1.142], [.006, 1.12], [.018, 1.112], [.062, 1.088], [.078, 1.14]], .018);
  if (m === 'open' || m === 'big') { const w = m === 'big' ? .115 : .088, h = m === 'big' ? .17 : .125, t = 1.138, P = () => { c.moveTo(X(-w), Y(t)); c.quadraticCurveTo(X(0), Y(t - .026), X(w), Y(t)); c.bezierCurveTo(X(w * 1.05), Y(t - h * .9), X(w * .5), Y(t - h), X(0), Y(t - h)); c.bezierCurveTo(X(-w * .5), Y(t - h), X(-w * 1.05), Y(t - h * .9), X(-w), Y(t)); };
    shape(P); c.save(); c.beginPath(); P(); c.clip(); c.fillStyle = '#0f0'; c.beginPath(); c.ellipse(X(0), Y(t - h * .98), w * .72 * u, h * .46 * u, 0, 0, 7); c.fill(); c.restore(); line([[-w, t], [0, t - .026], [w, t]], .014); }
  if (m === 'kiss') { c.fillStyle = '#00f'; c.beginPath(); c.ellipse(X(0), Y(1.115), .026 * u, .03 * u, 0, 0, 7); c.fill(); }
  if (m === 'o') { c.fillStyle = '#00f'; c.beginPath(); c.ellipse(X(0), Y(1.095), .042 * u, .052 * u, 0, 0, 7); c.fill(); }
  if (m === 'sad') line([[-.062, 1.078], [-.03, 1.128], [0, 1.126], [.03, 1.128], [.062, 1.078]], .018);
  if (m === 'cry') { shape(() => { c.moveTo(X(-.1), Y(1.02)); c.bezierCurveTo(X(-.1), Y(1.16), X(.1), Y(1.16), X(.1), Y(1.02)); c.quadraticCurveTo(X(0), Y(1.055), X(-.1), Y(1.02)); }); }
}

/* ── матеріал шкіри та одягу ── */
// м'яке світло лише для розсіяної частини: відблиски лишаються фізичними, інакше на краях з'являються спалахи
const WRAP = T.ShaderChunk.lights_physical_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;',
  'float rawNL = dot( geometryNormal, directLight.direction ); float dotNL = saturate( rawNL ); float wr = saturate( ( rawNL + .45 ) / 1.45 );\n\tvec3 irradiance = dotNL * directLight.color; vec3 softIrr = mix( vec3( dotNL ), vec3( wr, mix( wr * wr, wr, .80 ), mix( wr * wr, wr, .74 ) ), .8 ) * directLight.color;')
  .replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );', 'reflectedLight.directDiffuse += softIrr * BRDF_Lambert( material.diffuseColor );');
if (WRAP.split('softIrr').length !== 3) console.warn('М\'яке світло не підключилося');
export function softLight(s) { s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', WRAP); }
// мальований вигляд: дві тональності з чіткою межею й теплою тінню
let TOON = false; export const setToon = v => { TOON = v; };
export function toon(s) { s.fragmentShader = s.fragmentShader.replace('#include <gradientmap_pars_fragment>', 'vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) { float d = dot( normal, lightDirection ), w = fwidth( d ) * .8 + .004; return mix( vec3( .12, -.22, -.06 ), vec3( 1. ), smoothstep( -w, w, d - .02 ) ); }'); }
function skin(U) {
  const m = TOON ? new T.MeshToonMaterial() : new T.MeshPhysicalMaterial({ roughness: .68, sheen: .55, sheenRoughness: .42, sheenColor: C('#fff'), envMapIntensity: .85 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = 'attribute vec4 aMask; varying vec4 vM; varying vec3 vB, vBN; uniform float uPat;\n' + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position; vM = aMask; vB = position; vBN = normal;
      float cl = uPat < 0. ? 0. : (1. - smoothstep(.44, .52, aMask.w)) * smoothstep(.27, .33, position.y) * (1. - smoothstep(.55, .63, aMask.z) * smoothstep(.45, .55, aMask.y)) * smoothstep(.22, .27, length(position - vec3(0., .40, -.60))); transformed += normal * cl * .02;`);
    if (TOON) toon(s); else softLight(s);
    s.fragmentShader = `varying vec4 vM; varying vec3 vB, vBN; uniform float uPat, uFlush; uniform vec3 uCol, uSoft, uEar, uTop, uTop2, uBlush; uniform sampler2D uFace; uniform vec4 uRect;
      float ed(float a, float x){ float w = max(fwidth(x), .0015); return smoothstep(a - w, a + w, x); }
      float hrt(vec2 p){ p.x = abs(p.x); p.y += .55; if (p.y + p.x > 1.) return length(p - vec2(.25, .75)) - .3535; vec2 q = p - vec2(0., 1.); vec2 r = p - .5 * max(p.x + p.y, 0.); return sqrt(min(dot(q, q), dot(r, r))) * sign(p.x - p.y); }\n` + s.fragmentShader.replace('#include <color_fragment>', `
      vec3 col = uCol; float head = smoothstep(.44, .56, vM.w), fr = smoothstep(-.1, .5, vBN.z), arm = vB.y < 1.4 ? ed(.5, vM.y) * (1. - head) : 0.;
      float muz = smoothstep(.36, .16, length((vB.xy - vec2(0., 1.10)) * vec2(.82, 1.25))) * fr * head, tum = smoothstep(.40, .22, length((vB.xy - vec2(0., .50)) * vec2(1.05, .85))) * fr * (1. - head) * (1. - (vB.y < 1.4 ? smoothstep(.42, .5, vM.y) : 0.));
      col = mix(col, uSoft, max(muz, tum));
      col = mix(col, uEar, smoothstep(.40, .62, vM.y) * step(1.7, vB.y));
      { vec2 q = vec2(abs(vB.x) - .275, vB.z - .13); float pad = min(length(q * vec2(1., .8)) - .085, min(length(q - vec2(0., .205)) - .038, length(vec2(abs(q.x) - .085, q.y - .165)) - .034)); float under = smoothstep(-.55, -.8, vBN.y) * step(vB.y, .12) * step(.05, abs(vB.x)); col = mix(col, uEar, under * (1. - smoothstep(-.008, .008, pad))); }
      vec2 fuv = (vB.xy - uRect.xy) / uRect.zw; vec3 fm = texture2D(uFace, fuv).rgb * step(0., vBN.z) * step(.5, vM.w) * step(0., fuv.x) * step(fuv.x, 1.) * step(0., fuv.y) * step(fuv.y, 1.) * smoothstep(.0, .25, vBN.z);
      col = mix(col, uBlush, fm.g * (1. - fm.b) * .8);
      col = mix(col, uBlush, uFlush * head * smoothstep(1.5, 1.0, vB.y) * .22);
      float cloth = 0.;
      if (uPat > -.5) {
        cloth = (1. - ed(.49, vM.w)) * max(ed(.305, vB.y), arm) * (1. - arm * ed(.60, vM.z)) * ed(.235, length(vB - vec3(0., .40, -.60))); vec3 k = uTop; float along = arm > .5 ? vM.z * .62 : vB.y, front = step(0., vBN.z) * (1. - arm);
        if (uPat > .5 && uPat < 1.5) { float q = abs(fract(along * 7.2) - .5); k = mix(uTop, uTop2, ed(.25, q)); }
        if (uPat > 1.5 && uPat < 2.5) k = mix(uTop, uTop2, (1. - ed(0., hrt((vB.xy - vec2(0., .60)) / .17))) * front);
        if (uPat > 2.5 && uPat < 3.5) { float v = (vB.y - .50) * .62 - abs(vB.x); k = mix(uTop, uTop2, ed(0., v) * front); k = mix(k, uTop * .6, (1. - ed(.013, min(length(vB.xy - vec2(0., .60)), length(vB.xy - vec2(0., .70))))) * front); }
        if (uPat > 3.5) { vec2 q = vec2(atan(vB.x, vB.z) * 3.2, along * 7.5); q.x += .5 * mod(floor(q.y), 2.); k = mix(uTop, uTop2, 1. - ed(.19, length(fract(q) - .5))); }
        float hem = max(smoothstep(.365, .355, vB.y) * (1. - arm), smoothstep(.535, .545, vM.z) * arm); k *= mix(1., .88 + .1 * sin(atan(vB.x, vB.z) * 70.), hem * (1. - arm)); k *= mix(1., .9, hem); k *= 1. - .16 * smoothstep(.03, .0, abs(vM.y - .5)) * step(vB.y, 1.2);
        col = mix(col, k, cloth); }
      float edge = uPat > -.5 ? smoothstep(.27, .30, vB.y) * (1. - smoothstep(.30, .33, vB.y)) * (1. - head) * (1. - arm) + (1. - head) * arm * smoothstep(.60, .605, vM.z) * (1. - smoothstep(.62, .68, vM.z)) : 0.; col *= 1. - edge * .22 * (1. - cloth);
      col *= mix(vec3(.74, .50, .50), vec3(1.), smoothstep(.05, .92, vM.x));
      col = mix(col, vec3(.42, .035, .10), fm.b * (1. - fm.g)); col = mix(col, vec3(.93, .27, .36), fm.b * fm.g); col = mix(col, vec3(.10, .03, .045), fm.r);
      diffuseColor.rgb = col;`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .92, cloth);');
  };
  return m;
}
/* ── очі ── */
const eyeMat = U => new T.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec3 p; varying vec3 n; void main(){ p = position; n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `varying vec3 p; varying vec3 n; uniform vec2 uLook; uniform float uWet, uGain; float bl(vec2 q, float r){ float d = length(q) - r, w = fwidth(d) * 1.2; return 1. - smoothstep(-w, w, d); }
    void main(){ vec2 q = p.xy; vec3 c = mix(vec3(.030, .010, .014), vec3(.33, .115, .085), smoothstep(.35, -.95, q.y) * smoothstep(1.05, .2, length(q * vec2(1.05, .95) + vec2(0., .12)))); c = mix(c, vec3(.62, .30, .20), smoothstep(.62, .0, length((q - vec2(0., -.62)) * vec2(.95, 1.7))) * .55);
      vec2 h = q - uLook * .16; c = mix(c, vec3(1.), bl((h - vec2(-.30, .40)) * vec2(1., .88), .30)); c = mix(c, vec3(1.), bl(h - vec2(.36, -.20), .125) * .95); c = mix(c, vec3(1.), bl(h - vec2(.12, .62), .07) * .8);
      c += uWet * vec3(.55, .75, .95) * smoothstep(-.35, -.8, q.y) * .55; c += vec3(.25, .2, .24) * pow(max(0., 1. - abs(n.z)), 3.) * .5; gl_FragColor = vec4(c * uGain, 1.); }` });
const eyeGeo = new T.SphereGeometry(1, 40, 28), gloss = (c, o) => new T.MeshPhysicalMaterial({ color: c, roughness: .25, clearcoat: 1, clearcoatRoughness: .1, ...o });

export const COAT = {
  milk: { col: '#fffaf4', soft: '#ffffff', ear: '#ffb3c1', blush: '#ff6f8c', nose: '#ff7f98', lash: 1 },
  cocoa: { col: '#b98362', soft: '#ffeedd', ear: '#f3b3a4', blush: '#ff5f5c', nose: '#8d3f3a', lash: 0 },
};
const REST = { hands: [[-.64, .43, .22], [.64, .43, .22]], head: [0, 0, 0], lean: [0, 0], ears: [[0, 0, 0], [0, 0, 0]], sit: 0, face: {}, move: '', at: [0, 0, 0], turn: 0, look: 1 };

export function makeBunny(kind, { shadow = true } = {}) {
  const K = COAT[kind], { g, meta } = M, J = meta.joints, U = {}, cv = document.createElement('canvas'); cv.width = FW; cv.height = FH; const cx = cv.getContext('2d'), tex = new T.CanvasTexture(cv); tex.colorSpace = T.NoColorSpace; tex.anisotropy = 4;
  const F = meta.face; Object.assign(U, { uPat: { value: -1 }, uFlush: { value: 0 }, uCol: { value: C(K.col) }, uSoft: { value: C(K.soft) }, uEar: { value: C(K.ear) }, uBlush: { value: C(K.blush) }, uTop: { value: C('#fff') }, uTop2: { value: C('#fff') }, uFace: { value: tex }, uRect: { value: new T.Vector4(F.x0, F.y0, F.x1 - F.x0, F.y1 - F.y0) } });
  const mesh = new T.SkinnedMesh(g, skin(U)); mesh.castShadow = shadow; mesh.receiveShadow = true; mesh.frustumCulled = false;
  const B = Array.from({ length: 15 }, () => new T.Bone()), root = new T.Group(), hips = new T.Bone(), ax = V(...meta.earAxis);
  const put = (b, p, x, y, z) => { b.position.set(x, y, z); p.add(b); return b; };
  put(B[0], hips, 0, .20, 0); put(B[1], B[0], 0, J.neck[1] - .20, 0);
  for (const [s, o] of [[-1, 2], [1, 5]]) { const e = put(B[o], B[1], s * J.ear[0], J.ear[1] - J.neck[1], J.ear[2]); e.quaternion.setFromUnitVectors(V(0, 1, 0), V(ax.x * s, ax.y, ax.z)); put(B[o + 1], e, 0, .34, 0); put(B[o + 2], B[o + 1], 0, .32, 0); }
  const armQ = [], armL = V(...J.paw).sub(V(...J.arm)).length();
  for (const [s, o] of [[-1, 8], [1, 9]]) { const a = put(B[o], B[0], s * J.arm[0], J.arm[1] - .20, J.arm[2]); a.quaternion.setFromUnitVectors(DOWN, V((J.paw[0] - J.arm[0]) * s, J.paw[1] - J.arm[1], J.paw[2] - J.arm[2]).normalize()); armQ.push(a.quaternion.clone()); const h = put(B[o + 5], B[0], s * J.arm[0], J.arm[1] - .20, J.arm[2]); h.quaternion.copy(a.quaternion); }
  for (const [s, o] of [[-1, 10], [1, 11]]) put(B[o], hips, s * J.hip[0], J.hip[1], J.hip[2]); put(B[12], B[0], 0, J.tail[1] - .20, J.tail[2]);
  const earQ = [2, 5].map(i => B[i].quaternion.clone()); root.add(hips, mesh); root.updateMatrixWorld(true); mesh.bind(new T.Skeleton([...B, hips]), new T.Matrix4());
  const skull = B[1], hold = (o, x, y, out = 0) => { const { p, n } = onFace(x, y); o.position.copy(p).addScaledVector(n, out).sub(V(0, J.neck[1], 0)); o.quaternion.setFromUnitVectors(V(0, 0, 1), n); skull.add(o); return o; };
  const eu = [0, 1].map(() => ({ uLook: { value: new T.Vector2() }, uWet: { value: 0 }, uGain: { value: 1 } })), eyes = [-1, 1].map((s, i) => { const h = new T.Group(), e = new T.Mesh(eyeGeo, eyeMat(eu[i])); h.add(e); h.userData.r = [.108, .136, .046]; e.scale.set(...h.userData.r); return hold(h, s * .325, 1.29, -.004); });
  const nose = new T.Mesh(new T.SphereGeometry(1, 24, 16), gloss(K.nose, { roughness: .35 })); nose.scale.set(.046, .031, .03); hold(nose, 0, 1.215, .012);
  const drops = Array.from({ length: 6 }, (_, i) => { const d = new T.Mesh(eyeGeo, gloss('#bfeaff', { roughness: .05, transparent: true, opacity: .92 })); d.visible = false; skull.add(d); d.userData.p = i / 6; return d; });
  let P = { ...REST }, face = {}, key = '', wearing = [];
  const st = { head: V(), lean: [0, 0], sit: 0, y: 0, vy: 0, flush: 0, hands: [V(...REST.hands[0]), V(...REST.hands[1])], ear: [0, 1].map(() => ({ a: [0, 0, 0], v: [0, 0, 0] })), at: V(), turn: 0, gaze: new T.Vector2(), sq: 1, vs: 0 }, seed = kind === 'milk' ? 0 : 3.7, q = new T.Quaternion(), e3 = new T.Euler(), tmp = V();
  function setFace(f) { face = { eyes: 'open', mouth: 'smile', blush: .62, brow: '', lash: K.lash, ...f }; }
  function paint(ey) { const k = JSON.stringify([face, ey]); if (k === key) return; key = k; drawFace(cx, { ...face, eyes: ey }); tex.needsUpdate = true; eyes.forEach((h, i) => h.visible = ey === 'open' || ey === 'sad' || (ey === 'wink' && i === 1)); }
  setFace({});
  return {
    root, bones: { body: B[0], head: skull, earL: B[2], earR: B[5], armL: B[8], armR: B[9], pawL: B[8], pawR: B[9] }, mesh, armL,
    neckY: J.neck[1],
    outfit({ pat = -1, top = '#fff', top2 = '#fff', col, soft } = {}) { U.uPat.value = pat; U.uTop.value.set(top); U.uTop2.value.set(top2); U.uCol.value.set(col || K.col); U.uSoft.value.set(soft || K.soft); wearing.forEach(o => o.removeFromParent()); wearing = []; },
    wear(o, bone, x, y, z) { o.position.set(x, y, z); ({ head: skull, body: B[0], earL: B[2], earR: B[5], armL: B[8], armR: B[9] })[bone].add(o); wearing.push(o); return o; },
    onHead(o, x, y, out = 0) { hold(o, x, y, out); wearing.push(o); return o; },
    pose(p) { P = { ...REST, ...p }; setFace(P.face); if (P.snap) { st.at.set(...P.at); st.turn = P.turn; } }, get pose_() { return P; },
    poke() { st.vs -= 5; st.ear.forEach(e => e.v[0] += 6); },
    tick(t, dt, gaze) {
      const tt = t + seed, k = P.snap ? 1e4 : 6.5; let y = 0, sq = 1 + Math.sin(tt * 2.1) * .011, hx = P.head[0] + Math.sin(tt * .9) * .018, hy = P.head[1] + Math.sin(tt * .53) * .05, hz = P.head[2] + Math.sin(tt * .71) * .035, lx = P.lean[0], lz = P.lean[1] + Math.sin(tt * 1.05) * .012, ey = face.eyes, swing = [0, 0], step = [0, 0], flush = P.flush || 0;
      if (P.move === 'walk') { const w = t * 6.2 + (kind === 'cocoa' ? PI : 0), s = Math.sin(w); y = Math.abs(Math.cos(w)) * .055; lz += s * .055; hz -= s * .05; step = [s * .62, -s * .62]; swing = [-s * .12, s * .12]; sq += Math.cos(w * 2) * .018; }
      if (P.move === 'jump') { const w = (t * 1.55 + (kind === 'cocoa' ? .5 : 0)) % 1, air = clamp((w - .16) / .62, 0, 1); y = Math.sin(air * PI) * .62; sq = w < .16 ? 1 - Math.sin(w / .16 * PI) * .13 : w > .78 ? 1 - Math.sin((w - .78) / .22 * PI) * .15 : 1 + Math.sin(air * PI) * .05; swing = [Math.sin(t * 19) * .05, -Math.sin(t * 19) * .05]; step = [-.35 * Math.sin(air * PI), -.35 * Math.sin(air * PI)]; }
      if (P.move === 'sob') { const s = Math.sin(t * 10.5); sq += s * .009; hx += s * .012 + Math.max(0, Math.sin(t * 1.1)) * .06; }
      if (P.move === 'sway') { const s = Math.sin(t * 1.7 + (kind === 'cocoa' ? 0 : 0)); lz += s * .05; hz += s * .05; y = Math.abs(s) * .012; }
      if (P.move === 'giggle') { const s = Math.sin(t * 13) * Math.max(0, Math.sin(t * .9)); sq += s * .012; hx -= .03; }
      if (P.kiss) { const u = T.MathUtils.smoothstep(Math.sin(t * 1.25), -.15, .55); lx += P.kiss[0] * u; lz += P.kiss[1] * u; hx += P.kiss[2] * u; hy += P.kiss[3] * u; hz += P.kiss[4] * u; flush += u * (P.kiss[5] || 0); if (P.kiss[6] && u > .5) ey = P.kiss[6]; }
      const g2 = P.look && gaze ? gaze : { x: 0, y: 0 }; hy += g2.x * .32 * P.look; hx += -g2.y * .2 * P.look; st.gaze.x = damp(st.gaze.x, g2.x, 5, dt); st.gaze.y = damp(st.gaze.y, g2.y, 5, dt);
      const vy0 = st.vy; st.vy = (y - st.y) / Math.max(dt, .004); st.y = y; const acc = clamp((st.vy - vy0) * .9, -4, 4);
      st.vs += (-(st.sq - sq) * 190 - st.vs * 13) * dt; st.sq += st.vs * dt; if (P.snap) { st.sq = sq; st.vs = 0; } const Q = clamp(st.sq, .72, 1.2);
      st.sit = damp(st.sit, P.sit, k, dt); st.at.x = damp(st.at.x, P.at[0], k * .8, dt); st.at.y = damp(st.at.y, P.at[1], k * .8, dt); st.at.z = damp(st.at.z, P.at[2], k * .8, dt); st.turn = damp(st.turn, P.turn, k * .8, dt); root.position.copy(st.at); root.rotation.y = st.turn;
      hips.position.y = .02 + y - st.sit * .165; B[0].scale.set(1 / Math.sqrt(Q), Q, 1 / Math.sqrt(Q)); skull.scale.set(Math.sqrt(Q), 1 / Q * (1 + (Q - 1) * .35), Math.sqrt(Q));
      st.lean[0] = damp(st.lean[0], lx, k, dt); st.lean[1] = damp(st.lean[1], lz, k, dt); B[0].rotation.set(st.lean[0], 0, st.lean[1]);
      const ph = st.head.clone(); st.head.set(damp(st.head.x, hx, k, dt), damp(st.head.y, hy, k, dt), damp(st.head.z, hz, k, dt)); skull.rotation.set(st.head.x, st.head.y, st.head.z);
      [10, 11].forEach((b, i) => { const s = i ? 1 : -1; B[b].rotation.set(-st.sit * 1.32 + step[i], st.sit * s * .34, 0); B[b].position.set(s * (J.hip[0] + st.sit * .05), J.hip[1] - st.sit * .10, J.hip[2] + st.sit * .30); });
      B[12].rotation.y = Math.sin(t * 9) * .12 * (P.move === 'jump' || P.move === 'giggle' ? 2 : .5);
      const tw = Math.max(0, Math.sin(tt * .73) - .95) * 7, dz = (st.head.z - ph.z) / Math.max(dt, .004), dx = (st.head.x - ph.x) / Math.max(dt, .004);
      st.ear.forEach((e, i) => { const s = i ? 1 : -1, tg = [P.ears[i][0] + Math.sin(tt * 1.3 + i) * .02 + (i ? tw * Math.sin(t * 34) * .16 : 0), P.ears[i][1] + Math.sin(tt * 1.1 + i * 2) * .025, P.ears[i][2]], push = [acc * -s * .0 + dz * s * -.0 + Math.abs(acc) * .5, acc * 2.2 - dx * 1.6, acc * 1.1]; if (P.snap) { e.a = tg; e.v = [0, 0, 0]; }
        for (let j = 0; j < 3; j++) { e.v[j] += ((tg[j] - e.a[j]) * 85 - e.v[j] * 9.5 + push[j] * 6) * dt; e.a[j] = clamp(e.a[j] + e.v[j] * dt, tg[j] - .7, tg[j] + .7); }
        const o = i ? 5 : 2, [out, fw, curl] = e.a; q.setFromEuler(e3.set(fw * .5, 0, -s * out * .55 - dz * .03)); B[o].quaternion.copy(earQ[i]).multiply(q); B[o + 1].rotation.set(fw * .28 + curl * .62, 0, -s * out * .27 - dz * .04); B[o + 2].rotation.set(fw * .22 + curl * .38, 0, -s * out * .18 - dz * .05); });
      [8, 9].forEach((b, i) => { const h = P.hands[i]; st.hands[i].lerp(tmp.set(h[0], h[1] + swing[i], h[2] + (P.move === 'walk' ? swing[i] * 2 : 0)), 1 - Math.exp(-k * 1.5 * dt)); tmp.copy(st.hands[i]); tmp.y -= .20; tmp.sub(B[b].position); const L = tmp.length(); q.setFromUnitVectors(DOWN, tmp.normalize()); B[b].quaternion.copy(q); B[b + 5].quaternion.copy(armQ[i]).slerp(q, .5); const s = clamp(L / armL, .75, 1.6); B[b].scale.set(1, s, 1); });
      const blink = Math.sin(tt * 1.17 - 2.2) > .994 || Math.sin(tt * 1.17 - 2.04) > .9975 ? .10 : 1; paint(ey);
      eyes.forEach((h, i) => { const r = h.userData.r, m = h.children[0]; m.scale.set(r[0] * (P.eye || 1), r[1] * (P.eye || 1) * damp(m.scale.y / r[1] || 1, blink, 45, dt), r[2]); m.position.set(st.gaze.x * .018, st.gaze.y * .014, 0); eu[i].uGain.value = T.MathUtils.smoothstep(m.scale.y / r[1], .22, .6); eu[i].uLook.value.copy(st.gaze); eu[i].uWet.value = damp(eu[i].uWet.value, ey === 'sad' ? 1 : 0, 4, dt); });
      st.flush = damp(st.flush, flush, 4, dt); U.uFlush.value = st.flush;
      drops.forEach((d, i) => { d.visible = P.move === 'sob'; if (!d.visible) return; const p = (t * .62 + d.userData.p) % 1, s = i % 2 ? 1 : -1, fx = s * (.36 + p * .13), fy = 1.20 - Math.min(p, .55) * .42, f = onFace(clamp(fx, -.6, .6), fy); d.position.copy(f.p).addScaledVector(f.n, .012 + Math.max(0, p - .55) * .5); d.position.y -= J.neck[1] + Math.max(0, p - .55) ** 2 * 3.4; d.scale.setScalar(.036 * Math.min(1, p * 7)); d.scale.y *= 1.35; });
      if (P.snap) P = { ...P, snap: 0 };
    },
    dispose() { tex.dispose(); mesh.material.dispose(); mesh.skeleton.dispose(); eyes.forEach(h => h.children[0].material.dispose()); },
  };
}
