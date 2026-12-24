/* Rendering: cel shading, ink outlines, colour grade. Everything on screen is drawn live in WebGL. */
// small touch screens get half-size pictures: nobody can see the difference there, and phones run short of memory
const PHONE = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600;
const T3 = THREE, PI = Math.PI, TAU = PI * 2;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, t) => { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); };          // smooth ramp from a to b
const lin = (a, b, t) => clamp((t - a) / (b - a));
const out3 = t => 1 - (1 - clamp(t)) ** 3, in3 = t => clamp(t) ** 3, back = t => { t = clamp(t) - 1; return 1 + 2.7 * t * t * t + 1.7 * t * t; };
const rnd = s => { const x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const wob = (t, s = 0) => Math.sin(t * 1.3 + s * 7.1) * .5 + Math.sin(t * 2.17 + s * 3.3) * .3 + Math.sin(t * 3.71 + s) * .2;
const V = (x = 0, y = 0, z = 0) => new T3.Vector3(x, y, z), C = c => new T3.Color(c);
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c, o = {}) => { const t = new T3.CanvasTexture(c); t.colorSpace = T3.SRGBColorSpace; t.flipY = !!o.flip; t.anisotropy = 4; if (o.rep) t.wrapS = t.wrapT = T3.RepeatWrapping; return t; };

// Uniforms shared by every material, set per shot
const U = { time: { value: 0 }, wind: { value: .3 }, rim: { value: C('#9fc4ff') }, rimDir: { value: V(-.5, .5, -1).normalize() }, rimAmt: { value: .8 }, inkW: { value: .0026 }, inkC: { value: C('#07080c') }, fogC: { value: C('#101522') }, fogD: { value: 0 }, aspect: { value: 1.78 }, res: { value: 720 } };
const ramp = (() => { const d = new Uint8Array(4 * 32); for (let i = 0; i < 32; i++) { const v = i / 31, k = v < .5 ? 0 : v < .53 ? (v - .5) / .03 * .62 : v < .8 ? .62 : v < .84 ? .62 + (v - .8) / .04 * .38 : 1; d.set([k * 255, k * 255, k * 255, 255], i * 4); } const t = new T3.DataTexture(d, 32, 1); t.magFilter = t.minFilter = T3.LinearFilter; t.needsUpdate = true; return t; })();
const SWAY = `attribute float sway;uniform float uTime,uWind;
vec3 swayed(vec3 p){float s=sway*uWind;return p+vec3(sin(uTime*5.1+p.y*6.+p.z*3.)*.35+sin(uTime*2.3+p.y*3.)*.4,sin(uTime*4.3+p.x*5.)*.18,-.5-.35*sin(uTime*6.7+p.y*7.))*s;}`;
// a coat's skirt slides over the legs beneath it instead of letting them through: c0 = (how far down the skirt, hip), c1 = (knee, leg radius here), c2 = (ankle, leg radius anywhere)
const COATV = `
#ifdef USE_SKINNING
attribute vec4 c0,c1,c2;
vec3 legout(mat4 M,vec3 P,vec3 a,vec3 b,float R,float w,float s){mat3 Q=mat3(M);vec3 q=transpose(Q)*(P-M[3].xyz),d=b-a,c=a+d*clamp(dot(q-a,d)/dot(d,d),0.,1.),r=q-c,z=position-(a+d*clamp(dot(position-a,d)/dot(d,d),0.,1.));float l=length(r);if(l<R){vec3 u=normalize(r/R+normalize(z)*.55*s+1e-5);q=mix(q,c+u*R,w);}return Q*q+M[3].xyz;}
#endif
`, COATM = `
#ifdef USE_SKINNING
if(c0.x>.001){float w=smoothstep(.02,.16,c0.x),sx=position.x<0.?-1.:1.;vec3 m=vec3(sx,1.,1.),n=vec3(-sx,1.,1.);mat4 T0=bindMatrixInverse*getBoneMatrix(sx>0.?17.:20.),S0=bindMatrixInverse*getBoneMatrix(sx>0.?18.:21.),T1=bindMatrixInverse*getBoneMatrix(sx>0.?20.:17.),S1=bindMatrixInverse*getBoneMatrix(sx>0.?21.:18.);
transformed=legout(T1,transformed,c0.yzw*n,c1.xyz*n,c2.w,w,.0);transformed=legout(S1,transformed,c1.xyz*n,c2.xyz*n,c2.w*.8,w,.0);transformed=legout(T0,transformed,c0.yzw*m,c1.xyz*m,c1.w,w,1.);transformed=legout(S0,transformed,c1.xyz*m,c2.xyz*m,c1.w*.85,w,1.);}
#endif
`;
const mats = new Map();
function toon(o = {}) {
  const m = new T3.MeshToonMaterial({ gradientMap: ramp, color: o.color || '#fff', map: o.map || null, vertexColors: !!o.vc, side: o.side || T3.FrontSide, transparent: !!o.alpha, opacity: o.alpha || 1, emissive: o.glow || '#000', emissiveMap: o.glowMap || null, alphaTest: o.cut || 0 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uTime: U.time, uWind: U.wind, uRim: U.rim, uRimDir: U.rimDir, uRimAmt: U.rimAmt, uFogC: U.fogC, uFogD: U.fogD });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + (o.sway ? SWAY : '')).replace('#include <skinning_pars_vertex>', '#include <skinning_pars_vertex>\n' + (o.sway ? COATV : '')).replace('#include <skinning_vertex>', '#include <skinning_vertex>\n' + (o.sway ? COATM : '')).replace('#include <begin_vertex>', o.sway ? 'vec3 transformed=swayed(position);' : '#include <begin_vertex>');
    if (o.pit) { s.uniforms.uPit = { value: o.pit }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uPit;varying float vPit;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvPit=smoothstep(uPit.z*.7,uPit.z*1.6,distance(vec2(abs(position.x),position.y),uPit.xy));'); } // no rim light in the armpits
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + (o.pit ? 'varying float vPit;' : '') + 'uniform vec3 uRim,uRimDir,uFogC;uniform float uRimAmt,uFogD;')
      .replace('#include <opaque_fragment>', `
      vec3 vv=normalize(vViewPosition);float fr=1.-abs(dot(normal,vv));
      vec3 rd=normalize((viewMatrix*vec4(uRimDir,0.)).xyz);
      float rm=smoothstep(.56,.64,fr*(.55+.6*max(0.,dot(normal,rd))+.12))*step(-.1,dot(normal,rd))*(1.-.7*smoothstep(.985,.998,dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz)));
      outgoingLight+=uRim*rm*uRimAmt*(.35+.65*dot(diffuseColor.rgb,vec3(.33)));
      float fd=length(vViewPosition);outgoingLight=mix(outgoingLight,uFogC,1.-exp(-uFogD*uFogD*fd*fd));
      #include <opaque_fragment>`); if (o.pit) s.fragmentShader = s.fragmentShader.replace('vec3 rd=', 'float sleeve=max(step(.5,vMapUv.x)*step(vMapUv.x,.75)*step(vMapUv.y,.5),step(.75,vMapUv.x)*step(.5,vMapUv.y)*step(vMapUv.y,.5625));\nvec3 rd=').replace('outgoingLight+=uRim', 'rm=mix(rm,.42*smoothstep(.50,.92,fr)*step(-.1,dot(normal,rd)),sleeve);{float hd=step(.75,vMapUv.x)*sleeve,lm=dot(outgoingLight,vec3(.3,.55,.15));outgoingLight*=mix(1.,min(1.,(.34+.30*(1.-exp(-max(0.,lm-.34)/.30)))/max(lm,.001)),hd*step(.34,lm));}outgoingLight+=uRim').replace('rm*uRimAmt', 'rm*vPit*(1.-step(.75,vMapUv.x)*step(.562,vMapUv.y)*step(vMapUv.y,.75))*uRimAmt');
  };
  if (o.lock) { const f = m.onBeforeCompile; m.onBeforeCompile = s => { f(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aLock;varying vec4 vLock;').replace('#include <begin_vertex>', '').replace('vec3 transformed=swayed(position);', 'vec3 transformed=swayed(position);vLock=aLock;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vLock;float lh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ln(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(lh(i),lh(i+vec2(1,0)),f.x),mix(lh(i+vec2(0,1)),lh(i+vec2(1,1)),f.x),f.y);}')
      .replace('#include <color_fragment>', `#include <color_fragment>
      {vec2 q=vLock.xy+vLock.w*37.+vLock.z*vec2(.9,-.7);float w=max(length(dFdx(vLock.xy)),length(dFdy(vLock.xy))),a=ln(q*.75),b=ln(q*1.9+7.),fa=1.-smoothstep(.45,1.1,w),fb=1.-smoothstep(.18,.5,w);
      float v=(a-.5)*fa*.75+(b-.5)*fb*.75;diffuseColor.rgb*=clamp(1.+v*1.15,.5,1.5)*(1.-.22*fa*smoothstep(.16,.0,abs(a-.42)))*(.90+.20*fract(vLock.w*7.31))*mix(1.,mix(.86,1.10,smoothstep(.0,.8,vLock.z)),step(.0,vLock.z));}`); }; }
  // football boots: a dark sole with studs, laces, a seam at the toe and a stripe, drawn on the foot by where it is in the resting figure
  if (o.boot) { const f = m.onBeforeCompile; m.onBeforeCompile = s => { f(s); s.uniforms.uBoot = { value: C(o.boot) }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;').replace('vec3 transformed=swayed(position);', 'vec3 transformed=swayed(position);vRest=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;uniform vec3 uBoot;').replace('#include <map_fragment>', `#include <map_fragment>
      if(vRest.y<.112){vec3 r=vec3(abs(vRest.x)-.212,vRest.yz);float px=max(length(fwidth(vRest))*.7,.0004);
        #define BAND(a,b,x) (smoothstep((a)-px,(a)+px,x)*(1.-smoothstep((b)-px,(b)+px,x)))
        float top=1.-smoothstep(.024-px,.024+px,abs(r.x)),lz=fract((r.z-.040)/.018),d=0.;
        float side=smoothstep(.030-px,.030+px,abs(r.x)),st=BAND(.050,.078,r.z+(r.y-.03)*.9)*side*BAND(.022,.084,r.y);
        diffuseColor.rgb=mix(diffuseColor.rgb,uBoot,st);
        d=max(d,BAND(.036,.138,r.z)*BAND(.021,.0245,abs(r.x))*.75);d=max(d,top*BAND(.040,.132,r.z)*step(.045,r.y)*BAND(.30,.62,lz)*.7*(1.-smoothstep(.004,.010,px)));
        d=max(d,BAND(.170,.1745,r.z+abs(r.x)*.35)*step(.020,r.y)*.6);d=max(d,BAND(.100,.1035,r.y)*.6);
        diffuseColor.rgb*=1.-.72*d;diffuseColor.rgb=mix(uBoot*.35+.03,diffuseColor.rgb,smoothstep(.016-px,.016+px,r.y));}`); }; }
  m.customProgramCacheKey = () => 'toon' + (o.sway ? 1 : 0) + (o.pit ? 'p' : '') + (o.lock ? 'l' : '') + (o.boot ? 'b' : '');
  return m;
}
const flat = (color, o = {}) => new T3.ShaderMaterial({ side: o.side || T3.FrontSide, transparent: !!(o.alpha || o.add || o.map), depthWrite: !(o.alpha || o.add || o.map) || !!o.dw, blending: o.add ? T3.AdditiveBlending : T3.NormalBlending,
  uniforms: { c: { value: C(color) }, a: { value: o.alpha ?? 1 }, uFogC: U.fogC, uFogD: U.fogD, map: { value: o.map || null }, k: { value: o.k ?? 1 } }, defines: o.map ? { MAP: 1 } : {},
  vertexShader: 'varying vec2 vUv;varying float d;void main(){vUv=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=length(p.xyz);gl_Position=projectionMatrix*p;}',
  fragmentShader: `uniform vec3 c,uFogC;uniform float a,uFogD,k;varying vec2 vUv;varying float d;
  #ifdef MAP
  uniform sampler2D map;
  #endif
  void main(){vec4 q=vec4(c*k,a);
  #ifdef MAP
  q*=texture2D(map,vUv);if(q.a<.01)discard;
  #endif
  ${o.fog === false ? '' : 'q.rgb=mix(q.rgb,uFogC,1.-exp(-uFogD*uFogD*d*d));'}gl_FragColor=q;}` });
const inkMat = sway => new T3.ShaderMaterial({ side: T3.BackSide, uniforms: { uInk: U.inkW, uCol: U.inkC, uAsp: U.aspect, uTime: U.time, uWind: U.wind, uFogC: U.fogC, uFogD: U.fogD },
  vertexShader: `#include <common>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n${sway ? SWAY + COATV : ''}uniform float uInk,uAsp;varying float d;
  void main(){vec3 objectNormal=normal;vec3 transformed=${sway ? 'swayed(position)' : 'position'};
  #include <morphtarget_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  ${sway ? COATM : ''}
  vec4 mv=modelViewMatrix*vec4(transformed,1.);vec3 n=normalize(normalMatrix*objectNormal);d=length(mv.xyz);
  vec4 p=projectionMatrix*mv;vec2 o=normalize(n.xy+1e-5)*length(n.xy);o.x/=uAsp;
  p.xy+=o*uInk*2.*clamp(p.w,.25,9.+p.w*.18);p.z+=.0006*p.w;gl_Position=p;}`,
  fragmentShader: 'uniform vec3 uCol,uFogC;uniform float uFogD;varying float d;void main(){gl_FragColor=vec4(mix(uCol,uFogC,1.-exp(-uFogD*uFogD*d*d)),1.);}' });
const INKM = inkMat(false), INKS = inkMat(true);
// a mesh plus its ink outline
function solid(geo, mat, o = {}) {
  const m = new T3.Mesh(geo, typeof mat === 'string' ? mats.get(mat) || (mats.set(mat, toon({ color: mat })), mats.get(mat)) : mat);
  m.castShadow = o.cast !== false; m.receiveShadow = o.recv !== false; if (o.ink !== false) { const k = new T3.Mesh(geo, o.sway ? INKS : INKM); m.add(k); } if (o.p) m.position.set(...o.p); if (o.r) m.rotation.set(...o.r); if (o.s) m.scale.set(...[].concat(o.s, o.s, o.s).slice(0, 3)); return m;
}
const box = (w, h, d, c, o) => solid(new T3.BoxGeometry(w, h, d), c, o), cyl = (a, b, h, c, o = {}) => solid(new T3.CylinderGeometry(a, b, h, o.n || 18), c, o), ball = (r, c, o = {}) => solid(new T3.SphereGeometry(r, o.n || 20, o.n || 14), c, o), plane = (w, h, m, o = {}) => solid(new T3.PlaneGeometry(w, h), m, { ink: false, cast: false, ...o });
const group = (...k) => { const g = new T3.Group(); k.forEach(x => x && g.add(x)); return g; };
const place = (o, x = 0, y = 0, z = 0, ry = 0, s) => { o.position.set(x, y, z); o.rotation.y = ry; if (s) o.scale.setScalar(s); return o; };
// soft additive glow card
const glowTex = (() => { const c = canvas(128, 128), g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.16, 'rgba(255,255,255,.55)'); r.addColorStop(.45, 'rgba(255,255,255,.13)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return tex(c); })();
const glow = (s, c, a = 1) => { const m = new T3.Sprite(new T3.SpriteMaterial({ map: glowTex, color: c, opacity: a, blending: T3.AdditiveBlending, depthWrite: false, transparent: true })); m.scale.set(s, s, 1); return m; };

const Stage = (() => {
  let r, rt, b1, b2, w = 960, h = 540, q = 1, quality = 2;
  const cam = new T3.PerspectiveCamera(40, 16 / 9, .05, 900), quad = new T3.Mesh(new T3.PlaneGeometry(2, 2)), qs = new T3.Scene(), qc = new T3.OrthographicCamera(-1, 1, 1, -1, 0, 1); qs.add(quad); quad.frustumCulled = false;
  const FX = { lo: C('#0b1026'), hi: C('#fff3dc'), tint: .35, sat: 1, con: 1.08, vig: .5, grain: .05, bloom: .7, zoom: 0, cx: .5, cy: .5, flash: 0, flashC: C('#fff'), impact: 0, impA: C('#0a0608'), impB: C('#ff2a2a'), tone: .5, fade: 0, mono: 0 };
  const DEF = { ...FX, lo: FX.lo.clone(), hi: FX.hi.clone() };
  const vs = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', mk = (f, u) => new T3.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v;' + f, uniforms: u, depthTest: false, depthWrite: false });
  const u1 = v => ({ value: v });
  const bright = mk('uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i/2)*2.-1.,mod(float(i),2.)*2.-1.);c+=min(texture2D(t,v+o*px).rgb,vec3(3.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.25,l),1.);}', { t: u1(null), px: u1(new T3.Vector2()) });
  const blur = mk('uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture2D(t,v).rgb*.2;for(int i=1;i<5;i++){float f=float(i);float k=i==1?.16:i==2?.12:i==3?.08:.04;c+=(texture2D(t,v+px*f*1.6).rgb+texture2D(t,v-px*f*1.6).rgb)*k;}gl_FragColor=vec4(c,1.);}', { t: u1(null), px: u1(new T3.Vector2()) });
  const fin = mk(`uniform sampler2D t,bl;uniform vec3 lo,hi,flashC,impA,impB;uniform float tint,sat,con,vig,grain,bloom,zoom,cx,cy,flash,impact,tone,fade,mono,time,asp,res;
  float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
  void main(){vec2 c0=vec2(cx,cy),d=v-c0;vec3 c;
  if(zoom>.001){c=vec3(0.);for(int i=0;i<10;i++){c+=texture2D(t,c0+d*(1.-zoom*float(i)/10.)).rgb;}c/=10.;}else c=texture2D(t,v).rgb;
  c+=texture2D(bl,v).rgb*bloom;
  c=pow(max(c,0.),vec3(.4545));c=c/(1.+max(vec3(0.),c-1.)*.8);
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c=(c-.5)*con+.5;
  c=mix(c,mix(c+lo*.55,c*hi,smoothstep(0.,.75,l)),tint);
  vec2 q=vec2(v.x*asp,v.y)*res/4.2;q=mat2(.707,-.707,.707,.707)*q;float dt=length(fract(q)-.5);
  c*=1.-tone*.32*(1.-smoothstep(.0,.34,l))*smoothstep(.36,.28,dt);
  if(mono>0.){c=mix(c,vec3(l)*vec3(1.02,1.,.95),mono);}
  if(impact>0.){float k=smoothstep(.36,.4,l);vec3 m=mix(impA,impB,k);if(l>.72)m=vec3(1.);c=mix(c,m,impact);}
  vec2 e=(v-.5)*vec2(1.,.92);c*=1.-vig*smoothstep(.12,.62,dot(e,e)*1.6);
  c+=(hs(v*vec2(913.,517.)+floor(time*14.)*.37)-.5)*grain;
  c=mix(c,flashC,flash);c*=1.-fade;gl_FragColor=vec4(c,1.);}`, { t: u1(null), bl: u1(null), time: U.time, asp: U.aspect, res: U.res, ...Object.fromEntries(Object.entries(FX).map(([k, v]) => [k, u1(v)])) });
  const sun = new T3.DirectionalLight('#fff', 2.2), amb = new T3.HemisphereLight('#6a7bb0', '#2a2636', 1.5), spot = new T3.PointLight('#fff', 0, 40, 1.2);
  sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); sun.shadow.bias = -.0006; sun.shadow.normalBias = .025; const sc = sun.shadow.camera; sc.near = 1; sc.far = 90;
  const off = V(-6, 12, 7), target = V();
  function init(cv) {
    r = new T3.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true }); r.shadowMap.enabled = true; r.shadowMap.type = T3.PCFShadowMap; r.outputColorSpace = T3.LinearSRGBColorSpace; r.info.autoReset = true;
  }
  function size(W, H, pr) {
    q = pr; w = Math.max(2, Math.round(W * pr)); h = Math.max(2, Math.round(H * pr)); r.setPixelRatio(1); r.setSize(w, h, false); [rt, b1, b2].forEach(x => x && x.dispose());
    const ty = r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float') ? T3.HalfFloatType : T3.UnsignedByteType, o = { type: ty, minFilter: T3.LinearFilter, magFilter: T3.LinearFilter };
    rt = new T3.WebGLRenderTarget(w, h, { ...o, samples: quality > 0 ? 4 : 0 }); b1 = new T3.WebGLRenderTarget(w >> 2, h >> 2, { ...o, depthBuffer: false }); b2 = b1.clone();
    U.aspect.value = w / h; U.res.value = 720;
  }
  function pass(m, to) { quad.material = m; r.setRenderTarget(to); r.render(qs, qc); }
  function light(o) { // sun offset from target, colours, sizes
    if (o.dir) off.set(...o.dir); if (o.sun) sun.color.set(o.sun); if (o.k != null) sun.intensity = o.k; if (o.sky) amb.color.set(o.sky); if (o.gnd) amb.groundColor.set(o.gnd); if (o.a != null) amb.intensity = o.a; if (o.at) target.set(...o.at);
    if (o.span) { sc.left = sc.bottom = -o.span; sc.right = sc.top = o.span; sc.updateProjectionMatrix(); }
    if (o.spot) { spot.color.set(o.spot); } if (o.sk != null) spot.intensity = o.sk; if (o.sp) spot.position.set(...o.sp);
  }
  function reset() { for (const k in FX) FX[k]?.isColor ? FX[k].copy(DEF[k]) : FX[k] = DEF[k]; light({ dir: [-6, 12, 7], sun: '#fff', k: 2.2, sky: '#7c8cc4', gnd: '#2f2a3c', a: 1.6, at: [0, 0, 0], span: 9, spot: '#fff', sk: 0 }); U.wind.value = .25; U.rim.value.set('#a9c8ff'); U.rimAmt.value = .8; U.rimDir.value.set(-.5, .5, -1).normalize(); U.fogD.value = 0; U.fogC.value.set('#101522'); }
  function render(scene, cams) { // cams: undefined = whole frame; or [[camera, x0, x1], ...] for a split
    scene.add(sun, sun.target, amb, spot); const len = off.length(); sun.target.position.copy(target); sun.position.copy(target).addScaledVector(off, 34 / len);
    r.setRenderTarget(rt); r.setClearColor(U.fogC.value, 1); r.clear();
    if (cams) { r.setScissorTest(true); rt.scissorTest = true; for (const [c, a, b] of cams) { rt.viewport.set(a * w, 0, (b - a) * w, h); rt.scissor.set(a * w, 0, (b - a) * w, h); r.setRenderTarget(rt); c.aspect = (b - a) * w / h; c.updateProjectionMatrix(); r.render(scene, c); } rt.scissorTest = false; rt.viewport.set(0, 0, w, h); rt.scissor.set(0, 0, w, h); r.setScissorTest(false); }
    else r.render(scene, cam);
    const au = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    if (FX.bloom > 0) { bright.uniforms.t.value = rt.texture; bright.uniforms.px.value.set(1 / w, 1 / h); pass(bright, b1); blur.uniforms.t.value = b1.texture; blur.uniforms.px.value.set(4 / w, 0); pass(blur, b2); blur.uniforms.t.value = b2.texture; blur.uniforms.px.value.set(0, 4 / h); pass(blur, b1); blur.uniforms.t.value = b1.texture; blur.uniforms.px.value.set(9 / w, 0); pass(blur, b2); blur.uniforms.t.value = b2.texture; blur.uniforms.px.value.set(0, 9 / h); pass(blur, b1); }
    for (const k in FX) if (!FX[k]?.isColor) fin.uniforms[k].value = FX[k]; fin.uniforms.t.value = rt.texture; fin.uniforms.bl.value = b1.texture; pass(fin, null); r.shadowMap.autoUpdate = au;
  }
  // camera: position, look-at, vertical fov, roll. Narrow frames widen so the action stays in.
  function shoot(p, l, fov = 35, roll = 0, sh = 0, t = 0, c = cam, asp = w / h) {
    c.position.set(...p); if (sh) { c.position.x += wob(t * 9, 1) * sh; c.position.y += wob(t * 11, 2) * sh; } c.up.set(0, 1, 0); c.lookAt(l[0] + (sh ? wob(t * 13, 3) * sh * .6 : 0), l[1] + (sh ? wob(t * 12, 4) * sh * .6 : 0), l[2]); if (roll) c.rotateZ(roll);
    const k = asp < 1.45 ? Math.min(1.5, 1.45 / asp) ** .75 : 1; c.fov = 2 * Math.atan(Math.tan(fov * PI / 360) * k) * 180 / PI; c.aspect = asp; c.updateProjectionMatrix(); return c;
  }
  const project = v => { cam.updateMatrixWorld(); const p = v.clone().project(cam); return [(p.x + 1) / 2, (1 - p.y) / 2, p.z]; };
  return { init, size, render, shoot, light, reset, FX, cam, project, set quality(v) { quality = v; r.shadowMap.enabled = v > 0; }, get quality() { return quality; }, get r() { return r; } };
})();
const FX = Stage.FX, shoot = Stage.shoot, light = Stage.light;
