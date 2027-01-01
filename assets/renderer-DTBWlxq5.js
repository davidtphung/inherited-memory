import{b as i0,m as Ko,r as Vn,a as br,c as zs,S as xr,w as yr,g as wr,p as kr}from"./build-CfW0nYng.js";import{t as hi,i as Fa,l as Ra,b as To,q as qa,a as Mr,p as zr,c as Pr,f as mi,s as vi,d as Sr,e as Ar}from"./club-BZH-_fLq.js";import{t as Re,r as wt,s as Ke,cC as E1,g as xo,bD as St,d0 as k0,V as fe,q as yt,cL as a0,d5 as Hn,bK as b1,cy as wo,cx as zn,cp as Rt,n as V1,as as gi,af as Tr,a7 as ko,b as Go,U as U1,aH as jr,cX as vo,bk as Lr,bP as M0,cm as Mo,i as bi,aC as Ir,bx as xi,aF as ga,aa as O1,ca as z0,d9 as W0,d1 as Ct,cl as st,aw as s0,C as tt,ce as Un,d7 as x0,cU as Qt,a as on,ct as Et,M as $e,ak as yi,cA as w0,cd as Qo,ao as it,D as On,S as H1,bt as _o,cH as G1,cP as wi,cr as Fr,cZ as Rr,cY as Ya,cO as qr,cz as Ha,bF as Kt,cf as Nr,bL as Br,cs as ki,cu as Dr,a5 as Wo,cM as Mi,L as Ga,d4 as zi,cn as Cr,b$ as Er,da as Vr,aq as Ur,cc as Or,c0 as Hr,P as Ps,m as x1,aj as Ss,aJ as Gr,F as As,ay as _r,aE as Wr,H as $r,B as Xr}from"./geometry-BXsBX7Ca.js";import{W as Yr,T as Zr}from"./webgl-40GlnhSc.js";import{p as Zt,t as y1,c as Za,a as Kr,g as Na,s as Qr,k as Pi,b as Jr,l as Si,d as Ai,e as Ti,w as y0,h as mn,f as e2,i as t2,j as Ts,m as n2,n as _1,o as O0,r as ji,q as Li,u as Ii,v as ba,x as o2,y as a2,z as Ba,A as s2,B as i2,C as Oo,D as r2,E as js,F as c2,G as l2,H as f2,I as Dt,J as Vt,K as p2,L as Fi,M as Ri,N as w1,O as qi,P as u2,Q as d2,R as _0,S as Ls,T as Ni,U as h2,V as m2,W as v2,X as lt,Y as g2,Z as b2,_ as x2,$ as y2,a0 as w2,a1 as k2,a2 as M2,a3 as z2,a4 as Is,a5 as P2,a6 as S2,a7 as A2,a8 as T2}from"./index-CY0T_lyR.js";import{k as j2,s as $0,p as L2,a as I2,m as F2,d as R2,b as q2,t as N2,c as B2,e as D2}from"./supper-B2XJayJV.js";import{b as xa,d as C2,l as Fs,o as E2,g as Rs,r as qs,a as V2,s as I0}from"./runoff-1B_yUVNg.js";function U2(){const t=[],e=(p,o)=>t.push({g:p,mat:o,o:{},gain:1}),n=[],u=[];for(let p=0;p<19;p++){const o=n.length/3;for(let w=0;w<=7;w++)for(let x=0;x<=4;x++){const c=w/7,s=x/4,f=.185+c*(Fa.r-.185),v=2*Math.PI*p/19+.45*c-.19*c*c+(.279-.062*c)*s,d=(s-.5)*(.123+.024*c)-.036*Math.sin(s*Math.PI)+.036*c*c;if(n.push(d,f*Math.cos(v),f*Math.sin(v)),x===4||w===7)continue;const y=o+w*5+x,k=y+4+1;u.push(y,y+1,k,k,y+1,k+1)}}const i=new wt;i.setAttribute("position",new Ke(n,3)),i.setIndex(u),i.computeVertexNormals(),e(i,[11,"a0b8ba",.56]);const a=(p,o,w,x)=>e(new Hn(o,w,5,36).rotateY(Math.PI/2).translate(p,0,0),x),h=new E1([[.001,-.262],[.049,-.257],[.119,-.221],[.185,-.132],[.219,-.034],[.22,.101]].map(([p,o])=>new xo(p,o)),30);e(h.rotateZ(-Math.PI/2),[12,"274859",.34]),a(-.145,.181,.01,[12,"e6b645",.31]),a(.077,Fa.r,.022,[11,"aeb0a9",.72]);for(const p of[0,.42,.84])e(new St(.061,.012,.026).rotateZ(.46).translate(-.091,.199,0).rotateX(p),[12,"f7e2b1",.23]);const r=i0({parts:t})[0][1],m=r.attributes.params;for(let p=0;p<m.count;p++)m.setXY(p,-3,-2.364);return r.computeBoundingSphere(),r}function O2(){const t=[],e=[],n=[];for(const[l,i]of hi.entries())for(let a=0;a<22;a++){const h=t.length/3;for(let r=0;r<4;r++)t.push(26.455,12.045,i),e.push(r%2*2-1,(r>>1)*2-1,(a+.67*l)/22,Math.cos(a*5.13+l));n.push(h,h+1,h+2,h+1,h+3,h+2)}const u=new wt;u.setAttribute("position",new Ke(t,3)),u.setAttribute("seed",new Ke(e,4)),u.setIndex(n),u.boundingSphere=new k0(new fe(27,15,-29),7);const b=new yt({uniforms:{clock:{value:0},density:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec4 seed;
   varying vec2 q;varying float fade;
   uniform float clock;
   void main(){
    float t=fract(seed.z+clock*.28);
    vec3 pos=position+vec3(.28*seed.w+t*t*3.,t*6.7,.45*sin(22.*seed.z+3.*t)+t*t*1.3);
    vec4 near=viewMatrix*vec4(pos,1.);
    near.xy+=seed.xy*(.39+t*1.61);
    q=seed.xy;
    fade=smoothstep(0.,.088,t)*(1.-smoothstep(.17,.99,t));
    gl_Position=projectionMatrix*near;
   }`,fragmentShader:`
   varying vec2 q;varying float fade;
   uniform float density;
   void main(){
    float r=max(0.,1.-dot(q,q));
    gl_FragColor=vec4(.48,.57,.59,r*r*fade*density);
   }`}),g=new Re(u,b);return g.name="Mưa Nắng · vapour",g.visible=!1,g}function H2(t,e){const n=U2(),u=hi.map((h,r)=>{const m=new Re(n,e);return m.name="GT 0"+(r+1)+" · Mưa Nắng",m.position.set(Fa.x,Fa.y,h),t.add(m),m}),b=O2();t.add(b);const g=()=>{b.visible=!1};let l=0,i=0;function a(h,r,m,p){const o=a0.clamp((m.exportMW||0)/6,0,1),w=o>l?.86:2.2,x=Math.max(0,r),c=-Math.expm1(-x/w);i=(i+12.43*(o*x+(l-o)*c*w))%(2*Math.PI),l+=(o-l)*c;for(let s=0;s<u.length;s++){const f=u[s];f.visible=f.position.distanceToSquared(p)<36**2,f.rotation.x=i+s*1.17}return b.visible=l>.015&&b.geometry.boundingSphere.center.distanceToSquared(p)<65**2,b.material.uniforms.clock.value=h,b.material.uniforms.density.value=l*(.062-.042*(m.night||0)),l}return a.beforeDepth=g,a}const G2=`// Updated only on a fixture hand-off or a moving leaf. Each pixel is
// a world-space ray. The 2-pixel gutter folds along the octahedral seam.
flat in int slot;
flat in vec2 meta;
flat in vec3 origin;
uniform highp sampler2DArray lightField;
uniform highp sampler2D rayRows;
out vec4 partialPath;
void main(){
 int n=textureSize(lightField,0).x;
 ivec2 p=ivec2(gl_FragCoord.xy)-ivec2(slot%12,slot/12)*(n+4)-2;
 if(p.x<0||p.x>=n)p=ivec2(p.x<0?-1-p.x:2*n-1-p.x,n-1-p.y);
 if(p.y<0||p.y>=n)p=ivec2(n-1-p.x,p.y<0?-1-p.y:2*n-1-p.y);
 float z=1.;
 if(meta.x>=0.)z=texelFetch(lightField,ivec3(p,int(meta.x)),0).r;
 float veil=1.,absorption=0.;
 if(meta.y>.5){
  vec2 uv=(vec2(p)+.5)*(2./float(n))-1.;
  vec3 ray=vec3(uv.x,1.-abs(uv.x)-abs(uv.y),uv.y);
  if(ray.y<0.)ray.xz=(1.-abs(uv.yx))*sign(uv);
  ray=normalize(ray);
  for(int k=0;k<8;k++){
   if(k>=int(meta.y))break;
   vec4 b=texelFetch(rayRows,ivec2(slot,k*2+1),0);
   vec3 a=b.xyz-origin;
   float r=b.w>0.?a.x/ray.x:a.z/ray.z;
   if(!(r>.027&&r<z*7.65))continue;
   vec4 edges=texelFetch(rayRows,ivec2(slot,k*2+2),0);
   vec3 d=ray*r-a;
   vec2 q=abs(vec2(b.w>0.?d.z:d.x,d.y));
   if(q.x>edges.x||q.y>edges.y||q.x<edges.z)continue;
   if(abs(b.w)>.999)z=r/7.65;
   else if(r<veil*7.65){veil=r/7.65;absorption=abs(b.w);}
  }
 }
 // Opaque depth goes to a comparison sampler. Frosted glass and perforated
 // screens keep an independent hit, with premultiplied depth at their edge.
 gl_FragDepth=z;
 partialPath=vec4(veil*absorption,absorption,0.,1.);
}
`;function _2(t){const e=new b1(-1,1,1,-1,0,1),n=new wo;n.setAttribute("position",new Ke([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,2,1,3]);const u=new zn(new Float32Array(96),1).setUsage(Rt);n.setAttribute("fixture",u);const b=new V1(1,1,gi);b.compareFunction=Tr,b.minFilter=b.magFilter=ko;const g=new Go(1,1,{depthTexture:b,format:jr,type:U1}),l=b.clone();l.needsUpdate=!0,Object.assign(t,{byLamp:{value:l},tintedLeaf:{value:null},raySize:{value:160}});const i=new vo,a=new yt({glslVersion:M0,uniforms:t,fragmentShader:G2,depthFunc:Lr,depthWrite:!0,depthTest:!0,vertexShader:`in float fixture;
  uniform highp sampler2D rayRows;
  uniform vec4 practical[96];
  flat out int slot;flat out vec2 meta;flat out vec3 origin;
  void main(){
   slot=int(fixture);
   origin=practical[slot].xyz;
   meta=texelFetch(rayRows,ivec2(slot,0),0).xy;
   vec2 xy=vec2(slot%12,slot/12)+(position.xy*.5+.5);
   gl_Position=vec4(xy/vec2(6.,4.)-1.,0.,1.);
  }`}),h=new Re(n,a);h.frustumCulled=!1,i.add(h);const r=new Float32Array(t.rayRows.value.image.data.length);function m(o,w){const x=t.byLamp.value===l;if(!w&&!x)return;const c=t.rayRows.value.image.data;let s=0;for(let y=0;y<96;y++){let k=x;for(let M=4*y;M<c.length;M+=384)for(let z=M;z<M+4;z++)c[z]!==r[z]&&(k=!0,r[z]=c[z]);k&&(u.array[s++]=y)}if(!s)return;const f=t.lightField.value.image.width;t.raySize.value=f,g.setSize(12*(f+4),8*(f+4)),n.instanceCount=s,u.needsUpdate=!0;const v=o.autoClear,d=o.getRenderTarget();try{o.autoClear=!1,o.setRenderTarget(g),o.render(i,e),t.byLamp.value=g.depthTexture,t.tintedLeaf.value=g.texture}finally{o.autoClear=v,o.setRenderTarget(d)}}function p(){t.byLamp.value!==l&&(g.dispose(),t.byLamp.value=l,t.tintedLeaf.value=null)}return{update:m,release:p}}const W2="./",$2="?b=882d8d59b30c",F0=96,Ka=8,Bi=(t,e,n)=>Math.fround(t)+","+Math.fround(e)+","+Math.fround(n);function X2(t){const e=t.indexOf(10);if(e<1||e>32768)throw Error("Bad light field header");const{version:n,side:u,lamps:b}=JSON.parse(new TextDecoder().decode(t.subarray(0,e)));if(n!==1||!Number.isInteger(u)||u<16||u>512||!Array.isArray(b)||b.length>256||!b.length||t.length!==e+1+u*u*b.length)throw Error("Invalid light field");const g=new Map;for(const i of b){if(!Array.isArray(i)||i.length!==3||!i.every(a=>Number.isFinite(a)&&Number.isFinite(Math.fround(a))))throw Error("Invalid light origin");g.set(Bi(...i),g.size)}if(g.size!==b.length)throw Error("Repeated light origin");const l=new xi(t.subarray(e+1),u,u,b.length);return l.format=ga,l.minFilter=l.magFilter=O1,l.needsUpdate=!0,{texture:l,keys:g}}async function Y2(){if(!globalThis.DecompressionStream)return null;try{const t=await fetch(W2+"fast/traced.pack"+$2,{priority:"low"});if(!t.ok)throw Error("Light field HTTP "+t.status);const e=t.body.pipeThrough(new DecompressionStream("gzip"));return X2(new Uint8Array(await new Response(e).arrayBuffer()))}catch(t){return console.warn("Using direct lighting without the static shadow field.",t.message),null}}function Di(t,e,n,u){const b=t.kind==="roller",g=t.kind==="bamboo",l=t.kind==="frosted",i=t.w*.5,a=b?y1(t,0,e):0,h=g?y1(t,1,e):l?i*e:0;n[u]=t.x+(t.axis==="z"?h:0),n[u+1]=t.y+(a+t.h)*.5,n[u+2]=t.z+(t.axis==="x"?h:0),n[u+3]=(t.axis==="x"?1:-1)*(t.kind==="gate"?.31:t.kind==="frosted"?.48:g?.93:1),n[u+4]=l?i*(1-e):i,n[u+5]=(t.h-a)*.5,n[u+6]=g||b||l?0:i*e,n[u+7]=0}function Z2(){const t=new Float32Array(F0*4*(1+Ka*2)),e=new Mo(t,F0,1+Ka*2,bi,Ir),n=new Float64Array(Zt.length).fill(-1),u=new Float32Array(8),b=Array.from({length:F0},()=>[]);let g=-1,l=null;function i(a,h,r){let m=g!==a.revision||l!==r;const p=h==null?void 0:h.list;for(let o=0;o<Zt.length;o++){const w=p?p[o].f:Zt[o].court?0:1;n[o]!==w&&(n[o]=w,m=!0)}if(!m)return!1;if(g!==a.revision||l!==r){l=r,g=a.revision;const o=a.positions;for(let w=0;w<F0;w++){const x=w*4,c=o[x],s=o[x+1],f=o[x+2],v=b[w];t[x]=(r==null?void 0:r.get(Bi(c,s,f)))??-1,v.length=0;for(let d=0;d<Zt.length;d++){const y=Zt[d],k=y.axis==="x",M=k?c-y.x:f-y.z,z=Math.max(0,Math.abs(k?f-y.z:c-y.x)-y.w*(y.kind==="bamboo"?1.5:.5)),S=Math.max(0,y.y-s,s-y.y-y.h);M*M+S*S+z*z<54.5&&v.push(d)}}}for(let o=0;o<F0;o++){let w=0;for(const x of b[o]){const c=Zt[x],s=n[x];if(s>=.999&&c.kind!=="roller"&&c.kind!=="bamboo")continue;if(w===Ka)break;Di(c,s,u,0);const f=4*(o+F0*(1+2*w));for(let v=0;v<4;v++)t[f+v]=u[v],t[f+F0*4+v]=u[4+v];w++}t[4*o+1]=w}return e.needsUpdate=!0,!0}return{data:e,update:i,candidates:b}}const K2=`
// Two moving banks above the district, evaluated only on visible sky.
// World-space intersection at 620 m gives the same direction and scale
// to the main camera, the inverted eye and the low canal mirror.
in vec3 ray;
uniform float cloud,rain;
out vec4 color;
void main(){
 vec3 v=normalize(ray);
 float c=dot(v,sun);
 float altitude=max(0.,v.y);
 float horizon=exp(-5.9*altitude);
 float storm=clamp(.82*cloud+.39*rain,0.,1.);
 vec3 day=mix(vec3(.38,.81,1.54),vec3(3.5,2.76,2.08),horizon);
 vec3 dark=mix(vec3(.004,.009,.030),vec3(.029,.043,.078),horizon);
 vec3 sky=mix(day,dark,night);
 float cover=0.;
 if(altitude>.012){
  vec2 p=(eye.xz+v.xz*((620.-eye.y)/max(.074,altitude)))*vec2(.00155,.00275);
  p+=vec2(-.006,.002)*time;
  float low=noise2(p);
  vec2 q=turn(p)*2.34+vec2(.043,-.21);
  float depth=.56*low+.29*noise2(q)+.15*noise2(p*5.71-.91);
  float edge=0.;
  if(quality>.5){
   edge=.093*(noise2(q*5.04)-.5)+.045*(noise2(p*27.4)-.5);
   depth+=edge;
  }
  float density=depth+.24*storm;
  cover=smoothstep(.36,.724,density)*smoothstep(.028,.17,altitude);
  float body=smoothstep(.51,.88,density);
  float rim=clamp((low-noise2(p+.23*sun.xz))*1.55+.33+edge,0.,1.);
  vec3 ice=mix(vec3(1.72,1.82,2.08),vec3(.195,.284,.445),body);
  ice+=sunlight*(.043+.14*pow(max(0.,c),8.))*rim*(1.-body);
  vec3 sodium=mix(vec3(.026,.033,.056),vec3(.008,.013,.029),body);
  sodium+=vec3(.055,.021,.01)*horizon;
  sky=mix(sky,mix(ice,sodium,night),cover*.9);
 }
 sky*=1.-storm*.34;
 float corona=.107/(1.013-c)+63.*smoothstep(.999982,.999992,c);
 vec3 disk=sunlight*(corona/10.6)*(1.-cover*.72);
 color=vec4(sky+disk,1.);
}

`,Q2=`// The direct renderer shares one radial depth cache across still scenery,
// characters, transparent surfaces and both reflected views. Hardware PCF
// performs the individual visibility comparisons before interpolating.
#define PATH_VISIBILITY
uniform highp sampler2DShadow byLamp;
uniform sampler2D tintedLeaf;
uniform float pathWeight,raySize;
vec2 lampOct(vec3 d){
 vec2 p=d.xz/dot(abs(d),vec3(1.));
 if(d.y<0.)p=(1.-abs(p.yx))*mix(vec2(-1.),vec2(1.),greaterThanEqual(p,vec2(0.)));
 return p*.5+.5;
}
float fixtureVisibility(int i,vec3 p,vec3 delta,vec3 normal,float d2){
 if(pathWeight<=0.||d2<.032)return 1.;
 float dist=sqrt(d2);
 float slope=1.-clamp(dot(normal,delta)/dist,0.,1.);
 float guard=.021+dist*(.004+.057*slope+.097*slope*slope);
 vec2 cell=vec2(i%12,i/12);
 vec2 uv=(cell+(2.+lampOct(-delta)*raySize)/(raySize+4.))/vec2(12.,8.);
 float compareZ=(dist-guard)/7.65;
 float T=textureLod(byLamp,vec3(uv,compareZ),0.);
 // A tube's housing sits close to the luminous strip. On the ceiling its
 // apparent penumbra is several times wider than the ordinary PCF kernel.
 // Keep the 12 taps anchored to the fixture and inside its padded cell.
 float ceiling=smoothstep(.59,.95,-normal.y)*smoothstep(.07,.22,-delta.y)
              *(1.-smoothstep(2.4,3.8,dist));
 if(ceiling>.001){
  float span=clamp(.076*raySize*(1.-.145/dist),0.,6.4);
  vec2 radius=span/((raySize+4.)*vec2(12.,8.));
  vec2 pad=1./(raySize+4.)/vec2(12.,8.);
  vec2 lo=cell/vec2(12.,8.)+pad,hi=(cell+1.)/vec2(12.,8.)-pad;
  vec2 stepUV=vec2(.9717,.236);
  float sum=T*1.45;
  for(int k=0;k<12;k++){
   vec2 q=uv+stepUV*radius*sqrt((float(k)+.27)/12.);
   sum+=textureLod(byLamp,vec3(clamp(q,lo,hi),compareZ),0.);
   stepUV=mat2(-.73737,.67549,-.67549,-.73737)*stepUV;
  }
  T=mix(T,sum/13.45,ceiling);
 }
 // The frost, lattice and bamboo screens only occur in these parts
 // of the city. A zero alpha means there is no secondary intersection.
 if((p.x< -6.&&p.x> -21.&&abs(p.z+2.5)<7.6)||
    (abs(p.x-16.7)<9.&&abs(p.z-21.4)<10.)){
  vec2 ab=textureLod(tintedLeaf,uv,0.).rg;
  float t=ab.x*7.65/max(ab.y,.0001);
  T*=1.-ab.y*smoothstep(t+.016,t+.069,dist);
 }
 return mix(1.,T,pathWeight);
}
`;function J2(){const t=[];function e(l,i,a,h,r,m,p){const o=new St(h,r,m).translate(l,i,a);o.setAttribute("part",new W0(new Uint8Array(24).fill(p),1)),t.push(o)}e(0,0,.002,.071,.107,.005,0),e(0,.009,.009,.056,.061,.011,1),e(0,.009,.016,.049,.052,.004,2),e(0,-.035,.009,.054,.014,.009,3);for(const l of[-1,1])e(l*.029,.009,.012,.005,.018,.017,4);const n=new wo().copy(Ko(t)),u=new Float32Array(4*Za),b=new z0,g=new fe;for(let l=0;l<Za;l++)u.set(Kr(l),4*l),b.expandByPoint(g.fromArray(u,4*l));return n.boundingBox=b.expandByVector(new fe(.036,.054,.021)),n.boundingSphere=n.boundingBox.getBoundingSphere(new k0),n.setAttribute("socket",new zn(u,4)),n.instanceCount=Za,n}function ec(t,e){const n=J2(),u=new yt({glslVersion:M0,uniforms:e,vertexShader:`
   in vec4 socket;
   in float part;
   out vec3 N,P;
   out vec2 tc;
   flat out float kind,phase,side;
   void main(){
    side=socket.w;
    vec3 basis=vec3(side,1.,side);
    P=socket.xyz+position*basis;
    N=normal*basis;
    phase=fract(float(gl_InstanceID)*.618034);
    tc=uv;kind=part;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`,fragmentShader:`
   in vec3 N,P;
   in vec2 tc;
   flat in float kind,phase,side;
   uniform float time,exportBus;
   out vec4 color;
   void main(){
    vec3 V=normalize(cameraPosition-P);
    vec3 base=vec3(.012,.053,.043);
    vec3 L=normalize(vec3(-.38,.86,side*.34));
    float metal=.18;
    vec2 fw=fwidth(tc);
    float fine=1.-smoothstep(.038,.135,max(fw.x,fw.y));
    float face=max(0.,side*N.z);
    vec3 emission=vec3(0.);
    if(kind<.5){
     // Gold fingers on the service bus and a tiny diagnostic light.
     float contacts=step(.91,tc.y)*step(.33,fract(tc.x*12.));
     base=mix(base,vec3(.59,.28,.045),face*fine*contacts);
     float work=step(.5,fract(phase*19.+floor(time*4.+phase)*.227));
     float lit=1.-smoothstep(.039,.055+fw.x*.33,length((tc-vec2(.81,.088))*vec2(1.,1.5)));
     emission=vec3(.034,1.36,.96)*(.17+.83*work)*lit*face*exportBus;
    }else if(kind<1.5){base=vec3(.51,.22,.087);metal=.76;}
    else if(kind<2.5){
     // Milled channels darken inside the aluminium jacket. Fade before
     // the slot pitch reaches a pixel so the fins stay stable in motion.
     float ridges=smoothstep(.12,.28,abs(fract(tc.x*8.)-.5));
     float inside=step(.1,tc.y)*step(tc.y,.9);
     base=vec3(.31,.39,.43)*mix(.67,.21+.79*ridges,inside*face*fine);
     metal=.71;
    }else if(kind<3.5){
     base=mix(vec3(.033,.045,.06),vec3(.46,.31,.106),face*fine*step(.6,fract(tc.x*9.)));
    }else{base=phase<.14?vec3(.065,.24,.29):vec3(.65,.185,.036);}
    // The two continuous maintenance strips are fixed just above the rails.
    vec3 strip=side>0.?vec3(.39,.74,.94):vec3(.94,.34,.54);
    float direct=max(0.,dot(N,L));
    float spec=pow(max(0.,dot(N,normalize(L+V))),24.);
    vec3 light=vec3(.115,.139,.177)+strip*(.12+.51*direct);
    color=vec4(base*light+metal*spec*strip*.44+emission,1.);
   }`}),b=new Re(n,u);return b.name="Hall 4 · DANCO export array",b.matrixAutoUpdate=!1,b.visible=!1,t.add(b),b}const{sin:He,cos:et,PI:B0}=Math,Ho=B0*2,En=(...t)=>new fe(...t),Ns={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],silk:[10,"ebcf99"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},tc=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function Bs(t,e,n=0){const u=t?.244*e:.042+.159*e;if(!t)return[u,.0028+.08*u,0];if(t<0)return[u,-.0028,0];const b=-.119*n,g=Na.pivot[0]*.001,l=Na.pivot[1]*.001,i=u-g,a=.0028+.08*u-l;return[g+et(b)*i-He(b)*a,l+He(b)*i+et(b)*a,0]}function nc(t,e){const n=[];let u=0;function b(s,f,v=1){n.push({name:s,mat:Ns[s]||Vn[s],gain:v,g:f,o:{}})}function g(s,f,v,d,y,k,M,z=0,S=1){b(s,new Ct(1,14,9).scale(y,k,M).rotateZ(z).translate(f,v,d),S)}function l(s,f,v,d,y){b(s,new st(v,d,y,32).translate(0,f,0))}function i(s,f,v,d,y=d){const k=En(...f),M=En(...v),z=M.clone().sub(k),S=k.add(M).multiplyScalar(.5),q=new st(y,d,z.length(),8);q.applyQuaternion(new Qt().setFromUnitVectors(En(0,1,0),z.normalize())),b(s,q.translate(S.x,S.y,S.z))}function a(s,f,v,d=11){const y=new Un(f.map(k=>En(...k)));b(s,new x0(y,d,v,5))}function h(s,f,v,d){b(s,new Hn(v,d,6,36).rotateX(B0/2).translate(0,f,0))}const{form:r,id:m}=e,p=r==="broth",o=r==="bread",w=m==="bun"||m==="rieu";if(t==="bowl"){b("porcelain",new E1(tc.map(s=>new xo(...s)),40),1.32),h("jade",.039,.109,.0032),h("rim",.05,.112,.0021),h("jade",-.045,.052,.0035);for(let s=0;s<22;s++){const f=s*Ho/22;for(const v of[-1,1]){const d=new Ct(1,6,4).scale(.004,.014,.0015);d.rotateZ(.5*v).rotateX(.31).translate(.0055*v,.016,.104).rotateY(f),b(s%3?"jade":"rim",d)}}if(l(p?w?"chilli":"soup":"milk",.024,.101,.096,.014),p)for(let s=0;s<19;s++){const f=[];for(let v=0;v<=10;v++){const d=.04+.017*He(v*.85+s*.49),y=v*.57+s*.78;f.push([et(y)*d+.011*et(s),.032+.005*He(v+s),He(y)*d+.019*He(s)])}a("milk",f,.002,24)}else{for(let s=0;s<80;s++){const f=s*2.399,v=.081*Math.sqrt(s/80);g(m==="xoi"&&s%3?"yellow":"milk",He(f)*v,.034+.009*et(v*14),v*et(f),.009,.004,.005,He(s))}m!=="xoi"&&(g("porcelain",.038,.046,-.014,.047,.009,.049),g("yellow",.04,.053,-.017,.02,.013,.019))}if(m==="pho"||m==="bun"){for(let s=0;s<5;s++){const f=s*.453-.36,v=s*2.71,d=(z,S,q)=>{const F=.0045*He(z*190+v)+.0019*et(q*307+v);return En(z,.038+.0015*s+S+F+q*.32,.064+q).applyAxisAngle(En(0,1,0),f-1.38)},y=new Ct(1,16,8).scale(.026,.0035,.013),k=y.attributes.position;for(let z=0;z<k.count;z++){const S=d(k.getX(z),k.getY(z),k.getZ(z));k.setXYZ(z,S.x,S.y,S.z)}y.computeVertexNormals(),b("brisket",y,.94+.09*(s%3));const M=[];for(let z=-6;z<=6;z++){const S=z/7;M.push(d(.026*S,.0013,.012*Math.sqrt(1-S*S)).toArray())}a("marrow",M,.00128,12)}for(let s=0;s<5;s++){const f=s*2.39;b("onion",new Hn(.0055,.00115,5,14).rotateX(1.31+.39*et(f)).rotateZ(.19*He(f)).translate(.04*et(f),.041+.002*He(f),.04*He(f)))}for(let s=0;s<3;s++)b(s===1?"herb":"basil",new Ct(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(s*.84-.78).translate(.04,.04,-.029))}else for(let s=0;s<6;s++){const f=s*.43-.28;g(m==="ca"?"cut":m==="rieu"?"shrimp":m==="meal"||m==="xoi"?"mustard":"pork",-.049*et(f),.046,.06*He(f),.02,.007,.015,s*.52,1.23)}for(let s=0;s<26;s++){const f=s*13.21,v=.053+.03*He(s*4.33);g(s%7===0?"red":s%2?"cuke":"herb",v*et(f),(p?.038:.054)+.004*He(s*3.7),v*He(f),.003,.002,s%3?.005:.011,s*1.76)}if(p)for(let s=0;s<9;s++){const f=s*.31;g("chilli",et(f)*.082,.032,He(f)*.082,.005,.001,.005)}}else if(t==="sticks"){const s=p?2:1;for(let f=0;f<s;f++){const v=p?2*f-1:0;v>0&&(u=n.reduce((z,S)=>z+S.g.attributes.position.count,0));const d=z=>Bs(v,z),y=d(0),k=d(.831),M=d(1);i(p?"cardboard":"metal",y,k,.0022,.0042),i(p?"maroon":"brass",k,M,.0042,.0047),p&&i("rim",k,d(.867),.0046)}if(!p){i("metal",[.03,4e-4,0],Bs(0,0),.0033,.0022);const f=new Ct(1,24,12).scale(.024,.0012,.016),v=f.attributes.position;for(let d=0;d<v.count;d++){const y=v.getX(d),k=v.getZ(d);v.setY(d,v.getY(d)+.006*((y/.024)**2+(k/.016)**2))}f.rotateZ(-.147).translate(.009,-.001,0).computeVertexNormals(),b("metal",f)}}else if(t==="mouthful"){if(p)for(let s=0;s<6;s++)a(s%2?"milk":"silk",[[0,0,0],[0,-.08,0]],.0017,24);else g("milk",.006,.006,0,.017,.007,.013,-.147),g(m==="tam"?"pork":"yellow",.006,.013,0,.009,.005,.007,-.147);p||g("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(t==="cup"){l("mug",-.033,.044,.033,.087),h("rim",-.074,.032,.002),h("ivory",.009,.044,.0024);for(let s=0;s<26;s++){const f=s*Ho/26;i("jade",[.033*He(f),-.066,.033*et(f)],[.044*He(f),.009,.044*et(f)],.0012)}h("metal",.075,.047,.002),b("jade",new st(.047,.044,.065,36,1,!0).translate(0,.042,0)),h("ivory",.02,.045,.0015);for(let s=0;s<4;s++){const f=s*B0/2;i("metal",[.043*He(f),.01,.043*et(f)],[.047*He(f),.075,.047*et(f)],.001)}a("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(t==="liquid"){l(m==="lime"?"cuke":m,.035,.046,.043,.066),m==="coffee"&&h("cut",.063,.044,.002);for(let s=0;s<6;s++){const f=s*Ho/6;b("ice",new St(.018,.017,.019).rotateZ(.51*s).rotateX(f).translate(.026*et(f),.069,.026*He(f)))}m==="lime"&&g("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(t==="wrap"){if(o){g("crust",0,.014,-.109,.042,.027,.116,0,1.48),g("crust",0,-.023,-.107,.041,.018,.112,0,1.18),g("cut",0,-.011,-.108,.044,.007,.11);for(let v=0;v<5;v++){const d=-.021-.036*v;g("pork",.002,-.006,d,.044,.008,.021,.06*v),g("cuke",.017,.003,d,.028,.004,.024,-.18),g("shrimp",-.02,0,d,.023,.005,.019,.2),g("cut",.002,.037-.017*((v-2)/2)**2,d-.016,.029,.003,.006);for(const y of[-1,1])g("herb",y*.041,.004,d,.014,.004,.012,y*.53)}}else{g("milk",0,0,-.069,.027,.024,.075);for(let v=0;v<4;v++){const d=-.018-v*.029;g("shrimp",-.006,.012,d,.02,.013,.012),g("cuke",.016,-.006,d,.012,.015,.016),g("herb",.001,.001,d,.012,.023,.016)}}const s=o?.045:.029,f=o?.175:.116;b("paper",new st(s+.002,s-.002,o?.112:.072,22,1,!0).rotateX(B0/2).translate(0,0,-f),.79),g("chalk",0,0,o?-.231:-.152,s*.96,s*.95,.007,0,.83);for(const[v,d,y]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])b(y,new st(s+.0029,s+.0025,d,23,1,!0).rotateX(B0/2).translate(0,0,-f*v));for(let v=0;v<4;v++)for(const d of[-1,1]){const y=d*.54+v*.098;g("maroon",s*He(y),s*et(y),-f,.003,.002,.012,-y)}}else if(t==="quilt"){const s=new s0(1,1,48,44);b("maroon",s,1.52)}const x=i0({parts:n})[0][1];if(t==="mouthful"&&p&&(x.attributes.position.setUsage(Rt),x.attributes.normal.setUsage(Rt)),u){const{position:s,normal:f}=x.attributes;x.userData.pick={upper:u,xyz:s.array.slice(u*3),normals:f.array.slice(u*3)},s.setUsage(Rt),f.setUsage(Rt)}const c=x.attributes.params;for(let s=0;s<c.count;s++)c.setX(s,-3);if(t==="quilt"){const s=x.attributes.tint;for(let f=0;f<c.count;f++){const v=f%49,d=Math.floor(f/49),y=d===0||d===3||v===2||v===46,M=d===2&&v%3===1?[7,"b2754b"]:y?Ns.vermilion:Vn.maroon,z=1.48+.11*et(v*B0/3)*et(d*B0/3)+.09*He(v*3.3+d*4.87),S=new tt("#"+M[1]).multiplyScalar(z);s.setXYZ(f,S.r,S.g,S.b)}}for(const s of n)s.g.dispose();return x}function oc(t,e){if(t.userData.taken===e.taken)return;const{position:n}=t.attributes;if(!t.userData.tip){const b=t.userData.tip=[],g=e.form==="bread",l=g?.044:.028;for(let i=0;i<n.count;i++){const a=n.getZ(i),h=n.getX(i)/l,r=n.getY(i)/l,m=t0((a+(g?.108:.077))/(g?.101:.071));if(m<=0)continue;const p=1-.23*Math.min(1,h*h+.43*r*r);b.push(i,a,m*p)}}const u=t.userData.tip;for(let b=0;b<u.length;b+=3)n.setZ(u[b],u[b+1]-u[b+2]*e.taken);n.needsUpdate=!0,t.computeVertexNormals(),t.userData.taken=e.taken}function ac(t,e){const{position:n,normal:u}=t.attributes,{upper:b,xyz:g,normals:l}=t.userData.pick;if(t.userData.opening===e)return;t.userData.opening=e;const i=-.119*e,a=et(i),h=He(i),r=Na.pivot[0]*.001,m=Na.pivot[1]*.001;for(let p=0;p<g.length;p+=3){const o=b+p/3,w=g[p]-r,x=g[p+1]-m;n.setXY(o,r+a*w-h*x,m+h*w+a*x),u.setXY(o,a*l[p]-h*l[p+1],h*l[p]+a*l[p+1])}n.needsUpdate=u.needsUpdate=!0}function sc(t,e){var w;const{position:n}=t.attributes,{t:u,fall:b,swallow:g,lipDelta:l}=e,i=Math.max(0,b.y-.028),a=(w=t.userData).pts??(w.pts=Array.from({length:25},()=>En())),h=En(),r=En(),m=En(),p=g>0,o=p?l.length():0;for(let x=0;x<6;x++){const c=x*2.373+(u>2.1?.86:0),s=(.078+.029*x)*(1-g),f=Math.min(s,i+.012),v=t0((i-s+.01)*23),d=(x-2.5)*.0022,y=t0(i*11),k=e.pickup;for(let M=0;M<=24;M++){const z=(M-3)/21,S=Math.abs(z)*(z<0?.1*(1-g):f),q=o>1e-7?Math.max(0,1-S/o):0,F=Math.max(0,S-o),P=f>.001?F/f:0,L=(1-v)*P*P,T=t0(P*4)*(.003+.006*v)*y,V=-b.x*L*.46+.018*P*v*He(8*u+c*.24),A=-b.z*L-.02*P*v*He(u*11+c*.165),I=l.x*q+d+V+T*He(12*P+c+3*u),N=l.y*q+.002-F,E=l.z*q+A+.0038*Math.tanh(21*z)+T*et(9*P-c+3*u),D=a[M].set(I,N,E);if(D.y+b.y<.073){const U=Math.hypot(I+b.x,E+b.z),B=.074+.033*t0((D.y+b.y-.024)*20);U>B&&(D.x=B*(I+b.x)/U-b.x,D.z=B*(E+b.z)/U-b.z)}}for(let M=0;M<=24;M++){h.copy(a[Math.min(M+1,24)]).sub(a[Math.max(0,M-1)]).normalize(),r.set(0,h.z,-h.y).normalize(),m.crossVectors(h,r);const z=.00152*k*(M===0||M===24?.42:1);for(let S=0;S<6;S++){const q=z*et(S*Ho/5),F=z*He(S*Ho/5),P=a[M];n.setXYZ(x*150+M*6+S,P.x+q*r.x+F*m.x,P.y+q*r.y+F*m.y,P.z+q*r.z+F*m.z)}}}n.needsUpdate=!0,t.computeVertexNormals()}function ic(t,e,n){const{position:u}=t.attributes;for(let b=0;b<u.count;b++){const g=b%49/48,l=1-Math.floor(b/49)/44,i=-.51+g*1.17,a=-.983+l*(1.067+e)+.01*et(22*g)-l*l*.093*t0((-i-.1)*5),h=.017*He(35*g-2*l)+.009*et(21*g+11*l)+.007*He(45*g+14*l),r=1-t0((Math.abs(i-.015)-.124)*3.78),m=.077*Math.exp(-((a+.817)**2)*112),p=.121*Math.exp(-((a+.406+.16*i)**2)*36),o=.034*t0((l-.89)*14),w=.034*Math.sin(2.75*n)*Math.max(0,a),c=-.071-.055*t0((-a-.35)*2.2)+r*(.289+p+m+w)+h+o-1.62*Math.max(0,-a-.934,-i-.416);u.setXYZ(b,i,c,a)}u.needsUpdate=!0,t.computeVertexNormals()}const t0=t=>Math.max(0,Math.min(1,t))**2*(3-2*Math.max(0,Math.min(1,t)));function rc(t,e){const n=new Map;let u;return function(g){if(u!==g){for(const l of n.values())t.remove(l),l.geometry.dispose();n.clear(),u=g}if(g)for(const[l,i]of Object.entries(g.tools)){let a=n.get(l);a||(a=new Re(nc(l,g),e),a.name="Lan · "+l,a.matrixAutoUpdate=!1,a.frustumCulled=!1,t.add(a),n.set(l,a)),l==="quilt"&&ic(a.geometry,g.pull,g.t),l==="wrap"&&oc(a.geometry,g),l==="sticks"&&g.form==="broth"&&ac(a.geometry,g.open),a.visible=l!=="mouthful"||g.swallow<.999,l==="mouthful"&&g.form==="broth"&&(a.visible=g.pickup>.001,a.visible&&sc(a.geometry,g)),a.matrix.copy(i),a.matrixWorldNeedsUpdate=!0}}}function cc(t){const e=t.filter(a=>a[0]==="skyLamp").map(([,a,h,r,m])=>new on(a,h,r,m)),n=Array.from({length:10},()=>new on),u=new Float32Array(n.length),{sin:b,cos:g}=Math;function l(a,h,r,m,p,o,w){if(w>=u[h-1])return;let x=h-1;for(;x>a&&w<u[x-1];)n[x].copy(n[x-1]),u[x]=u[x-1],x--;u[x]=w,n[x].set(r,m,p,o)}function i(a){if(!(a!=null&&a.sky)||a.y<10){if(n[0].w!==0)for(const p of n)p.set(0,0,0,0);return}u.fill(1/0);const h=-b(a.yaw),r=-g(a.yaw);for(const p of e){const o=p.x-a.x-4*h,w=p.z-a.z-4*r;l(0,4,p.x,p.y,p.z,p.w,o*o+w*w)}const m=a.pedal?.86:.59;n[4].set(a.x+h*m,a.y+(a.pedal?.765:.986),a.z+r*m,10+a.yaw+a.bar),u[4]=0;for(const p of a.traffic){if(!p.visible)continue;const o=p.x-a.x,w=p.z-a.z,x=o*h+w*r;if(x<-6)continue;const c=p.yaw+p.bar;l(5,10,p.x-.645*b(c),p.y+.94,p.z-.645*g(c),(p.electric?10:-10)+c,o*o+w*w+Math.max(0,-x)*16)}for(let p=0;p<n.length;p++)u[p]===1/0&&n[p].set(0,0,0,0)}return{data:n,update:i}}const lc={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},fc=t=>t>=288?4:0,Ci=t=>t==="nine-court"?"maze":t.startsWith("ident-")?t.slice(6):null;function pc(t,e=4){const n=[],u=new Float32Array(e*4),b=new Float32Array(e*4),g=new Float32Array(e*4);for(const[h,r,m,p,o=0]of t){const w=h.startsWith("skyway-")&&h.endsWith("-bay"),x=w?[.51,.84,1]:lc[Ci(h)];if(!x||!(m>0&&p>0))continue;const[c,s,f]=r,v=Math.sin(o),d=Math.cos(o),y=n.find(z=>!z.both&&z.rgb===x&&z.w===m&&z.h===p&&z.nx*v+z.nz*d<-.999&&Math.hypot(z.x-c,z.y-s,z.z-f)<.24);if(y){y.both=!0,y.x=.5*(c+y.x),y.y=.5*(s+y.y),y.z=.5*(f+y.z);continue}const k=Math.min(8.5,(w?9.8:3.05)*m*p),M=Math.min(6.4,2.05+1.6*Math.sqrt(m*p));n.push({x:c,y:s,z:f,w:m,h:p,nx:v,nz:d,rgb:x,power:k,invReach:1/(M*M),both:!1})}const l=new Int32Array(e+1),i=new Float64Array(e+1);function a(h,r){if(!e)return 0;const m=r===0?Math.min(3,e):e;i.fill(196);for(let w=0;w<n.length;w++){const x=n[w],c=(x.x-h.x)**2+(x.y-h.y)**2+(x.z-h.z)**2;if(c>=i[m])continue;let s=m;for(;s&&i[s-1]>c;)i[s]=i[s-1],l[s]=l[s-1],s--;i[s]=c,l[s]=w}let p=0;const o=Math.sqrt(i[m]);for(;p<m&&i[p]<i[m];p++){const w=n[l[p]],x=p*4,c=Math.min(1,(o-Math.sqrt(i[p]))/1.9),s=w.power*c*c*(3-2*c);u[x]=w.x,u[x+1]=w.y,u[x+2]=w.z,u[x+3]=w.invReach,b[x]=w.nx,b[x+1]=w.nz,b[x+2]=(w.both?-.5:.5)*w.w,b[x+3]=.5*w.h,g[x]=w.rgb[0]*s,g[x+1]=w.rgb[1]*s,g[x+2]=w.rgb[2]*s,g[x+3]=.13+.305*w.w*w.h}return p}return{centers:u,panels:b,watts:g,update:a}}const uc=`
// Each of the three frames carries two gimbals, one either side of the
// centreline. These functions are shared by the atmosphere, cast and floor.
#define FAIR_LIGHT
uniform vec3 fair; // relay level, beats elapsed, reduced motion
bool fairAt(vec3 p){
 return fair.x>.001&&p.x> -7.9&&p.x<8.03&&abs(p.z)<14.94&&p.y>=-.1&&p.y<13.6;
}
vec3 rigPoint(int i){
 return vec3(i%2==0?-1.83:3.24,10.12,float(i/2-1)*4.95);
}
vec3 gel(int i){
 int a=i%2;
 if(i>=2&&i<4)a=1-a;
 return a==0?vec3(.026,.73,1.):vec3(1.,.039,.154);
}
vec3 beamAxis(int i){
 float b=fair.y*.32*(1.-fair.z)+float(i/2)*1.707;
 float side=i%2==0?1.:-1.;
 return normalize(vec3(side*((i%2==0?.20:.41)+.26*sin(b)), -1., .32*cos(b*.68+side)));
}
float pulseGain(){
 float a=.5+.5*cos(6.2831853*fair.y);
 return fair.x*(.82+.28*mix(a*a,.5,fair.z));
}
// The spot on the floor and its volumetric shaft share an optical axis.
vec3 rigFlux(int i,vec3 p,out vec3 L){
 vec3 d=rigPoint(i)-p;
 float d2=max(.01,dot(d,d));
 L=d*inversesqrt(d2);
 float u=dot(-L,beamAxis(i));
 return gel(i)*pulseGain()*(1.2+256.*smoothstep(.991,.999,u))/(1.1+d2);
}
vec3 stageFill(vec3 p,vec3 n){
 vec3 d=vec3(clamp(p.x,-2.74,1.55),2.42,-8.15)-p;
 float r2=dot(d,d);
 vec3 light=vec3(1.,.116,.028)*(.22+max(0.,dot(n,d)*inversesqrt(.1+r2)))*6.7/(1.6+r2);
 vec3 k=vec3(-5.69,2.13,p.z<4.985?2.42:7.55)-p;
 r2=dot(k,k);
 light+=vec3(.13,.95,.83)*(.18+max(0.,dot(n,k)*inversesqrt(.03+r2)))*2.83/(.46+r2);
 return light*fair.x;
}


// Local irradiance from the nearest high-CRI work light, LCD and the
// cold-plate status bus on the ends. No additional shadow slots.
vec3 loftStrip(float z){
 float t=fair.y*(1.-fair.z);
 float phase=.5+.5*sin(z*1.37-t*.78);
 return mix(vec3(.043,.81,1.),vec3(1.,.055,.30),smoothstep(.24,.76,phase))
       *(.9+.11*cos(6.2831853*t));
}
vec3 loftLight(vec3 p,vec3 n){
 if(p.x< -7.8||p.x> -2.51||p.y<7.19||p.y>9.6||abs(p.z)>5.9)return vec3(0.);
 float k=clamp(floor((p.z+3.2)/1.6),0.,3.);
 float z=-2.4+k*1.6;
 vec3 ray=vec3(-3.22,9.397,z+clamp(p.z-z,-.45,.45))-p;
 float r2=dot(ray,ray);
 vec3 key=vec3(.52,.80,.77)*(.09+max(0.,dot(n,ray)*inversesqrt(.03+r2)))/(.34+r2);
 ray=vec3(-2.88,8.685,z+clamp(p.z-z,-.32,.32))-p;
 r2=dot(ray,ray);
 vec3 hue=k<.5?vec3(.09,1.,.48):k<1.5?vec3(.07,.68,1.):k<2.5?vec3(1.,.63,.26):vec3(1.,.12,.32);
 vec3 glow=hue*(.19+.10*fair.x)*max(0.,dot(n,ray)*inversesqrt(.08+r2))/(.22+r2);
 ray=vec3(-3.51,clamp(p.y,7.47,9.21),sign(p.z)*3.96)-p;
 r2=dot(ray,ray);
 glow+=vec3(.022,.17,.22)*max(0.,dot(n,ray)*inversesqrt(.034+r2))/(.14+r2);
 float rim=smoothstep(7.19,7.29,p.y+.11)*(1.-smoothstep(5.,5.9,abs(p.z)));
 return rim*(glow+mix(key,key*(.31+1.1*loftStrip(z)),fair.x));
}
`,dc={iron:[11,"526268",.66],black:[12,"20262b",.34],rubber:[9,"151620"],brass:[11,"bf7941",.64],ply:[6,"78492c"],red:[12,"a32920",.36],aqua:[10,"2ffbea",0,1],rose:[10,"ff2658",0,1],ember:[10,"ff8835",0,1],grey:[11,"abc0ba",.63],ceramic:[9,"ede4c6"]};function hc(){const t=[],e=[],n=[],u=[],b=[],g=new St,l=new st(1,1,1,16),i=new $e,a=new Qt,h=new fe,r=new fe,m=new tt,p=new fe,o=new yi,w=new fe(0,1,0);function x(d,y,k,M,z,S,q,F){const[P,L,T=0,V=0]=dc[y],A=t.length/3;m.set("#"+L);const[I,N,E]=m.toArray().map(D=>Math.round(255*Math.sqrt(D/1.125)));i.compose(h.set(k,M,z),a,r.set(S,q,F)),o.getNormalMatrix(i);for(let D=0;D<d.attributes.position.count;D++)h.fromBufferAttribute(d.attributes.position,D).applyMatrix4(i),p.fromBufferAttribute(d.attributes.normal,D).applyNormalMatrix(o),t.push(h.x,h.y,h.z),e.push(Math.round(127*p.x),Math.round(127*p.y),Math.round(127*p.z),0),n.push(I,N,E,P),u.push(-1,-1,Math.round(T*100),-1-V);for(const D of d.index.array)b.push(D+A)}function c(d,...y){a.identity(),x(g,d,...y)}function s(d,y,k,M,z,S,q=!1){a.setFromAxisAngle(r.set(1,0,0),q?Math.PI/2:0),x(l,d,y,k,M,z,S,z)}function f(d,y,k,M,z,S,q,F=.038){const P=r.set(z-y,S-k,q-M).length();a.setFromUnitVectors(w,r.normalize()),x(g,d,(y+z)/2,(k+S)/2,(M+q)/2,F,P,F)}for(const d of Qr)for(let y=0;y<4;y++){const k=.47+y*.934;c("black",d,k,-7.41,.953,.927,.91);for(const M of[-1,1])c("iron",d+M*.449,k,-6.943,.043,.89,.045);s("iron",d,k,-6.931,.39,.057,!0),s("rubber",d,k,-6.89,.338,.036,!0),s("black",d,k,-6.862,.129,.042,!0),c(y%2?"rose":"ember",d,k-.42,-6.929,.128,.021,.033)}c("iron",-.59,.464,-6.26,2.94,.93,.924),c("black",-.59,.94,-6.26,3,.1,1);for(let d=0;d<36;d++)c("rubber",-1.967+d*.079,.49,-5.789,.054,.745,.038);for(const d of[-1.49,.31])s("grey",d,1.018,-6.28,.364,.046),s("rubber",d,1.047,-6.28,.34,.018),s("rose",d,1.062,-6.28,.084,.012);for(let d=0;d<10;d++){const y=-1.02+d*.096;c("rubber",y,1,-6.25,.025,.022,.5),c("grey",y,1.023,-6.34+.14*Math.sin(d*3.2),.073,.044,.065);for(let k=0;k<3;k++)c(k===0?"aqua":"ember",y,1.007,-6.56+k*.051,.053,.026,.031)}c("black",-.59,2.66,-8.38,4.61,2.62,.38);for(const d of[-2.79,1.61])c("iron",d,1.963,-8.37,.114,3.926,.34),c("rose",d,2.646,-8.157,.039,2.56,.034);for(const d of Pi){c("ply",-5.68,.892,d,.995,.105,2.94);for(const y of[-1,1]){for(const M of[-1,1])c("iron",-5.69+M*.398,.416,d+1.34*y,.094,.832,.094);c("iron",-5.986,1.61,d+1.39*y,.056,1.4,.057);const k=d+.68*y;c("black",-5.78,1.319,k,.103,.53,.786),c("iron",-5.811,1.062,k,.07,.245,.086),c("black",-5.391,.963,k,.303,.034,.643);for(let M=0;M<5;M++)for(let z=0;z<(M===4?6:13);z++){const S=M===4&&z===2,q=M===4?[-.252,-.21,-.042,.126,.168,.21][z]:(z-6)*.042+.008*(M%2);c(M===0&&!z?"ember":M===4?"iron":"grey",-5.48+M*.048,.989,k+q,.037,.019,S?.286:.036)}c("black",-5.63,.404,k,.746,.79,.744);for(let M=0;M<6;M++)c("iron",-5.243,.113+M*.116,k,.025,.072,.691),c(M===2?"ember":"aqua",-5.221,.117+M*.116,k+.24,.015,.021,.067)}c("red",-5.97,2.079,d,.13,.635,2.906),c("aqua",-5.912,1.748,d,.191,.032,2.82),c("grey",-5.515,1.118,d,.041,.35,.054);for(let y=0;y<10;y++){const k=y*.314159,M=k+.314159;f("brass",-5.515,1.182+.133*Math.sin(k),d+.122*Math.cos(k),-5.515,1.182+.133*Math.sin(M),d+.122*Math.cos(M),.025)}for(const y of[-1,1])c("rubber",-5.515,1.166,d+y*.127,.124,.132,.042),c("aqua",-5.447,1.17,d+y*.127,.009,.033,.033)}for(let d=0;d<6;d++){const y=d%2?3.24:-1.83,k=(Math.floor(d/2)-1)*4.95,M=d%2===0,z=(d===2||d===3?!M:M)?"aqua":"rose",S=M?12.846:12.45;s("iron",y,(S+10.55)*.5,k,.054,S-10.55),s("black",y,10.383,k,.26,.39),s("grey",y,10.205,k,.275,.057),s(z,y,10.147,k,.212,.064);for(const q of[-1,1])c("brass",y+q*.29,10.476,k,.052,.54,.108)}const v=new wt;return v.setAttribute("position",new Ke(t,3)),v.setAttribute("normal",new w0(e,4,!0)),v.setAttribute("tint",new W0(n,4)),v.setAttribute("params",new w0(u,4)),v.setIndex(b),v.computeBoundingBox(),v.computeBoundingSphere(),g.dispose(),l.dispose(),v}function mc(t){const e=document.createElement("canvas");e.width=1024,e.height=1536;const n=e.getContext("2d");n.fillStyle="#050915",n.fillRect(0,0,1024,1536);const u=(m,p,o,w="#ffebe1",x=950)=>{n.textAlign="center",n.font="900 "+o+"px system-ui,sans-serif",n.fillStyle=w,n.fillText(m,512,p,x)};for(let m=0;m<35;m++){n.strokeStyle=m%4?"#a32852":"#ff6030",n.lineWidth=m%4?2:5,n.beginPath();for(let p=0;p<=100;p++){const o=p/100,w=1024*o,x=Math.sin(Math.PI*o),c=222+(m-17)*10*x+82*Math.sin(14*o+m*.126)*x;n.lineTo(w,c)}n.stroke()}n.shadowColor="#050917",n.shadowBlur=10,u("H   –   3      /      T H Ứ   S Á U",76,38,"#48ffeb"),u("ĐÊM MỞ",309,199),u("H A C K E R   H O U S E    +    B C I   F A I R E",423,39,"#6ffff1"),n.shadowBlur=0,u("BCI    /    BÀN TAY",637,99,"#73fdec"),u("01   •   INTERFACE LAB     /     THỬ THIẾT BỊ",689,34),u("NHÀ MỞ    /    GPU",823,94,"#ff9960"),u("02   •   OPEN WEIGHTS     /     MẠNG NỘI BỘ",876,35);for(let m=0;m<4;m++){const p=256*m,o=1236,w=["#71f5ec","#ff9c6b","#70f1b5","#7cc8ff"][m];if(n.save(),n.translate(p,o),n.fillStyle="#0a1b25",n.fillRect(1,0,254,162),n.fillStyle=w,n.textAlign="left",n.font="bold 13px monospace",n.fillText(["01 / MOTOR SIGNAL","02 / GRIP FORCE","03 / HẺM 12 MESH","04 / GPU LOAD"][m],11,20),n.fillRect(10,28,236,1),n.fillRect(10,131,236,1),n.fillRect(236,9,8,8),n.font="11px monospace",n.fillText(["05 kHz   ·   CH 01—03","OPEN   04    /   05","LOCAL ONLY  +  8 PEERS","H3   /   8 × 24 GB"][m],10,150),n.strokeStyle=w,n.lineWidth=2,m===0)for(let x=0;x<3;x++){n.beginPath();for(let c=11;c<=245;c++){const s=3+8*Math.sin(.054*c+x)**6;n.lineTo(c,50+x*31+s*(Math.sin(.41*c+3*x)+.4*Math.sin(c*1.7+x)))}n.stroke()}if(m===1)for(let x=0;x<5;x++){const c=[.51,.85,.8,.67,.45][x];n.fillRect(16+46*x,121-94*c,31,94*c),n.fillStyle="#ffefb1",n.fillRect(16+46*x,113-94*c,31,3),n.fillStyle=w}if(m===2){for(let x=0;x<8;x++){const c=x*.785398,s=127+Math.cos(c)*91,f=81+Math.sin(c)*40;n.beginPath(),n.moveTo(127,81),n.lineTo(s,f),n.stroke(),n.fillRect(s-4,f-4,8,8)}n.fillStyle="#fc9963",n.fillRect(117,71,20,20)}if(m===3)for(let x=0;x<8;x++){const c=8+Math.round(7*Math.abs(Math.sin(x*4.33)));for(let s=0;s<16;s++)n.fillStyle=s<c?s>12?"#ff6e45":w:"#243947",n.fillRect(12+s*14.6,37+11*x,12,8)}n.restore()}u("T Ầ N G   S Ố     ×     H – 3",1123,68,"#ffbb7e"),u("D E C K    0 1      /      Y Ê U   C Ầ U   N H Ạ C",1175,29,"#75f8ff");const b=new Qo(e);b.anisotropy=4;const g=new wt,l=[],i=[],a=[];function h(m,p,o,w,x,c,s,f=!1,v=-1){const d=l.length/3;for(const[y,k]of[[0,0],[1,0],[1,1],[0,1]]){const M=(y-.5)*w;l.push(m+(f?0:M),p+(k-.5)*x,o-(f?M:0)),i.push(v<0?y:(v*256+2+y*252)/1024,1-(k?c:s)/e.height)}a.push(d,d+1,d+2,d,d+2,d+3)}h(-.59,2.66,-8.182,4.24,2.49,0,517),h(-.59,.52,-5.758,2.83,.613,1028,1196),Pi.forEach((m,p)=>{h(-5.899,2.08,m,2.807,.55,540+185*p,708+185*p,!0);for(const o of[-1,1])h(-5.726,1.32,m+o*.68,.724,.458,1236,1398,!0,2*p+(o>0?1:0))}),g.setAttribute("position",new Ke(l,3)),g.setAttribute("uv",new Ke(i,2)),g.setIndex(a);const r=new yt({uniforms:{art:{value:b},fair:t.fair},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D art;uniform vec3 fair;varying vec2 v;
   void main(){
    vec3 light=texture2D(art,v).rgb;
    float beat=fair.y*(1.-fair.z);
    float b=cos(6.2831853*beat);
    float scan=1.-smoothstep(.0,.8,abs(dFdy(v.y))*810.);
    float k=.93+.07*scan*cos(v.y*3619.);
    float col=floor(v.x*61.);
    float a=.015+.058*abs(sin(col*3.41+.68*beat)*.58+.38*cos(col*.91-.99*beat));
    if(v.y>.675&&v.y<.675+a*.82&&fract(v.x*61.)>.25)
     light+=mix(vec3(.18,.88,.94),vec3(1.,.21,.03),v.x);
    gl_FragColor=vec4(fair.x*k*(.91+.13*b)*light*light*1.54,1.);
   }`});return new Re(g,r)}function vc(t,e,n){const u=new Et;return u.name="H-3 · Đêm Mở",u.visible=!1,t.add(u),u.refresh=b=>{if(b&&!u.children.length){const g=new Re(hc(),e);g.name="H-3 · Mix and demonstration desks",u.add(g,mc(n))}u.visible=!!b},u}function gc(){const t=Si(),e={},n={};return(u,b)=>{let g=0;for(const{route:l}of t){const{rest:i}=Ai(u,l.console,e);for(let a=0;a<2;a++)j2(u+l.offset+l.id*3.736,a,l.console,n,i),b[g++]=n.address,b[g++]=n.travel}}}function bc(){const t=document.createElement("canvas");t.width=1536,t.height=1080;const e=t.getContext("2d",{alpha:!1}),n="#5fffc1",u="#52e9ff",b="#d9f9fa",g="#ffac5e",l="#fd628a",i="#17424c",a=(s,f,v,d,y)=>{e.fillStyle=s,e.fillRect(f,v,d,y)},h=(s,f,v,d,y,k="monospace",M=600)=>{e.fillStyle=s,e.font=M+" "+f+"px "+k,e.fillText(y,v,d)};function r(s,f,v=2){e.beginPath();for(const[d,y]of f)e.lineTo(d,y);e.lineWidth=v,e.strokeStyle=s,e.stroke()}function m(s,f,v,d){r(s,Array.from({length:f},(y,k)=>v(k)),d)}function p(s,f,v,d){a("#061419",s,f,v,d);for(let y=0;y<=10;y++)a(i,s+y*v/10,f,1,d);for(let y=0;y<=5;y++)a(i,s,f+y*d/5,v,1)}function o(s,f,v,d){e.setTransform(1,0,0,1,s%2*768,s>1?432:0),a("#061014",0,0,768,432),a(f,18,16,53,37),h("#0a2426",27,27,44,"0"+(s+1)),h(b,24,86,44,"HẺM / OS  ·  "+v),h(f,16,590,41,"GÁC MÁY   ■ H-3"),a(i,18,66,732,2),h(f,17,22,407,"◆  "+d),h("#79a4ac",16,610,407,"SÀI GÒN  2088")}o(0,n,"MODEL BUILD","OPEN WEIGHTS    /    32 SHARDS"),["lan@hem12  ~/local/weights","> make voice_small -j8","  verified    archive.07","  unpack      memory.fp16","  loading     phonemes.vi","  map tensor  [4096,512]","  cache       27.9 GiB","  resume      step 4208","  writing     local.q4","  listen      mẹ / 017","> tail -f loss.log"].forEach((s,f)=>h(f%5?f%3?n:b:g,19,23,102+f*26,s)),p(402,94,343,186),m(n,100,s=>[403+s*3.4,259-136*Math.exp(-s/37)+12*Math.sin(s*6.9)+8*Math.sin(s*13.8)],3),h(b,16,419,120,"LOSS   /   0.0184"),h(n,19,404,324,"NODE POOL   08 / 08");for(let s=0;s<23;s++)a(s>17?i:n,405+15*s,340,10,22);o(1,u,"MESH ROUTER","PHÚ TRUNG   /   PRIVATE RELAY"),p(20,87,463,283);const x=[[73,216],[189,135],[198,293],[320,186],[428,141],[412,286],[254,214]];for(const[s,f]of[[0,1],[1,3],[2,3],[2,5],[4,5],[3,5],[0,2],[1,6],[6,2],[6,0],[3,4],[3,6]])r(i,[x[s],x[f]],4);r(u,[x[0],x[2],x[3],x[4]],3),x.forEach(([s,f],v)=>{a("#061419",s-12,f-12,24,24),a(v===0?g:u,s-7,f-7,14,14),h(b,16,s-17,f-18,["H12","NET","H03","BCI","MẸ","C02","Q.5"][v])});for(let s=0;s<7;s++)h(b,16,508,112+s*38,"0"+(s+1)+"   "+[24,68,16,57,82,26,72][s]+" ms"),a(s===4?g:u,510,121+s*38,[82,140,106,75,177,72,162][s],5);o(2,g,"TERMINAL 03","LOCAL SESSION    /    SẴN SÀNG");for(let s=0;s<9;s++){const f=122-12*s;m(s%3===0?g:n,7,v=>[172+f*Math.sin(v*Math.PI/3),225-f*Math.cos(v*Math.PI/3)],4)}a(b,167,220,10,10),h(n,18,345,139,"NHÀ MỞ    /    H-3"),h(b,57,342,209,"Xin chào,","sans-serif",800),h(b,57,342,270,"Lan.","sans-serif",800),h(g,22,348,331,"›   OPEN HẺM OS"),o(3,l,"AUDIO BUS","TẦNG SỐ    /    RETURN 04"),p(21,88,724,157);for(let s=0;s<176;s++){const f=(.21+.79*Math.abs(Math.sin(.061*s)*Math.sin(s*1.17)))*69;a(s%6?l:g,23+4.1*s,166-f,2.7,2*f)}h(b,19,23,281,"LEFT     /     RIGHT                            IN    04");for(let s=0;s<51;s++)a(i,23+s*14.2,298,9,66);e.setTransform(1,0,0,1,0,864),a("#071719",0,0,1536,216);for(let s=0;s<4;s++)r(s===3?g:u,[[40,48+22*s],[138,48+22*s],[181,91+22*s],[229,91+22*s]],11);h(b,111,280,140,"GÁC MÁY","sans-serif",900),h(g,42,916,95,"NHÀ MỞ   /   H-3"),h(n,30,917,155,"GPU  •  LOCAL COMPUTE"),a(u,26,193,1482,4);const c=new Qo(t);return c.anisotropy=4,c}function xc(t,e){const n=[],u=[],b=[],g=[];function l(p,o,w,x,c,s,f=1){const v=n.length/3;for(let d=0;d<4;d++){const y=d===1||d===2?1:0,k=d>1?1:0;n.push(p,o+(k-.5)*c,w+(y-.5)*x*f),u.push(y,k),b.push(s)}g.push(v,v+1,v+2,v,v+2,v+3)}Ti.forEach((p,o)=>l(-2.874,8.685,p,.864,.486,o)),l(-2.388,8.052,0,4.208,.558,4,-1);const i=new wt;i.setAttribute("position",new Ke(n,3)),i.setAttribute("uv",new Ke(u,2)),i.setAttribute("slot",new Ke(b,1)),i.setIndex(g);const a={value:null},h=new yt({uniforms:{art:a,t:e.time,fair:e.fair,supply:e.supply,shed:e.shed},vertexShader:`attribute float slot;varying vec2 p;varying float id;
  void main(){id=slot;p=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D art;uniform float t,supply,shed;uniform vec3 fair;
  varying vec2 p;varying float id;
  void main(){
    vec2 uv=id>3.5?vec2(p.x,.2*p.y):vec2(.5*(p.x+mod(floor(id+.5),2.)),.6+.4*(p.y-floor((id+.5)/2.)));
    vec3 c=texture2D(art,uv).rgb;
    c=c*c*1.27;
    float s=t*(.47+.53*supply);
    if(id<.5){
      if(p.x>.52&&p.y>.35&&p.y<.8)c+=vec3(.006,.077,.05)*smoothstep(.971,1.,fract(2.18*p.x-.28*s));
    }else if(id<1.5){
      float node=floor((p.y-.21)*11.37);
      if(p.x>.667&&p.x<.945&&p.y>.2&&p.y<.815&&fract((p.y-.21)*11.37)>.72)
       c+=vec3(.03,.72,.53)*step(.55,sin(node*31.+floor(s*3.)*1.27))*step(p.x,.678+.256*fract(node*.62+s*.061));
    }else if(id<2.5){
      if(p.x>.758&&p.x<.775&&p.y>.227&&p.y<.273)c+=vec3(1.,.35,.04)*smoothstep(-.2,.2,sin(4.*t));
      c+=vec3(.08,.045,.01)*exp(-18.*length((p-vec2(.224,.48))*vec2(1.78,1.)))*(1.+sin(2.*t));
    }else if(id<3.5){
      float beat=mix(s*1.41,fair.y,fair.x);
      float k=(p.x-.03)*54.1;
      float level=.59+.18*sin(beat*3.14+floor(k)*.85)+.19*cos(beat*6.28+floor(k)*.47);
      if(p.x>.03&&p.x<.964&&fract(k)<.63&&p.y>.158&&p.y<.158+.15*level)c+=mix(vec3(.08,.79,.71),vec3(1.,.1,.33),p.x);
      if(p.y>.43&&p.y<.79&&abs(p.x-.033-.932*fract(beat*.04))<.0026)c+=1.;
    }
    float scan=1.-.085*step(fwidth(p.y),.003)*cos(p.y*1325.);
    gl_FragColor=vec4((.58+.42*supply)*(1.-.35*shed)*scan*c+vec3(.005,.011,.014),1.);
  }`}),r=new Re(i,h);r.name="Gác máy · Hẻm OS",t.add(r);const m=gc();return p=>{p&&(m(e.time.value,e.deskTaps.value),e.deskSpin.value=.77*Jr(e.time.value,!0)),p&&!a.value&&(a.value=bc()),r.visible=p}}const yc={weave:[7,"45626b"],graphite:[12,"2a3740",.3,0,4],rubber:[9,"18222a",0,0,5],carbon:[12,"0c171d",.07,0,4],key:[9,"34464d",.05,0,5],teal:[12,"427e7b",.16,0,4],alloy:[11,"a4b2ac",.79,0,3],conduit:[9,"0d8aab",.13,0,5],hot:[9,"c45121",.14,0,5],keycap:[9,"dfdbbf",.08,0,5],oak:[6,"997a54"],amber:[10,"ffc15a",0,2],ice:[10,"69e9fc",0,2],aqua:[10,"42e5a4",0,2],cool:[10,"bcfff3",0,2],plasma:[10,"dd5792",0,2],radar:[10,"0a3542",0,2],cursor:[10,"619f99",0,2],ink:[10,"0b191e",0,0,4]},Ds=Ti;function wc(){const e=new Float32Array(15e4),n=new Int8Array(5e4*4),u=new Uint8Array(5e4*4),b=new Int8Array(5e4*4),g=new Uint16Array(5e4*1.5),l={};let i=0,a=0;function h(y,k,M,z,S,q=-1){if(i+4>5e4)throw Error("Switch room exceeds triangle budget");if(!l[y]){const[C,W,H=0,R=0,Z=1]=yc[y]||Vn[y],j=new tt("#"+W).toArray().map(O=>Math.round(255*Math.sqrt(O/1.125)));l[y]=[...j,C,-Z,Math.round(100*H),-R-1]}const F=l[y],P=M[0]-k[0],L=M[1]-k[1],T=M[2]-k[2],V=z[0]-k[0],A=z[1]-k[1],I=z[2]-k[2],N=L*I-T*A,E=T*V-P*I,D=P*A-L*V,U=127/Math.sqrt(N*N+E*E+D*D),B=i*1.5;g[B]=i,g[B+1]=i+1,g[B+2]=i+2,g[B+3]=i,g[B+4]=i+2,g[B+5]=i+3;for(const C of[k,M,z,S]){const W=i*3,H=i++*4;e[W]=C[0],e[W+1]=mn.level+C[1],e[W+2]=a+C[2],n[H]=Math.round(N*U),n[H+1]=Math.round(E*U),n[H+2]=Math.round(D*U),u[H]=F[0],u[H+1]=F[1],u[H+2]=F[2],u[H+3]=F[3],b[H]=q,b[H+1]=F[4],b[H+2]=F[5],b[H+3]=F[6]}}function r(y,k,M,z,S,q,F=0,P=!1){const L=[k,M-q/2,z-S/2],T=[k,L[1],z+S/2],V=[k,M+q/2,T[2]],A=[k,V[1],L[2]];if(h(y,L,T,V,A),!F)return;const I=k+F,N=[I,L[1],L[2]],E=[I,T[1],T[2]],D=[I,V[1],V[2]],U=[I,A[1],A[2]];h(y,N,E,T,L),h(y,E,D,V,T),h(y,D,U,A,V),h(y,U,N,L,A),P&&h(y,U,D,E,N)}const m=(y,k,M,z,S,q,F)=>r(y,k-S/2,M,z,F,q,S,!0);function p(y,k,M,z,S,q){h(y,[k-S/2,M,z-q/2],[k-S/2,M,z+q/2],[k+S/2,M,z+q/2],[k+S/2,M,z-q/2])}function o(y,k,M=.006,z=8){const S=new Un(k.map(L=>new fe(...L))),{normals:q,binormals:F}=S.computeFrenetFrames(z,!1);let P;for(let L=0;L<=z;L++){const T=S.getPointAt(L/z),V=[0,1,2,3].map(A=>T.clone().addScaledVector(A%2?F[L]:q[L],A<2?M:-M).toArray());if(L)for(let A=0;A<4;A++)h(y,P[A],P[(A+1)%4],V[(A+1)%4],V[A]);P=V}}function w(y){m("graphite",-3.27,.987,0,.139,.018,.418),r("alloy",-3.341,.99,0,.411,.004,.002),p("teal",-3.27,.9962,0,.123,.401);const k=[[-1,-1],[-1,1],[1,1],[1,-1]];for(let M=0;M<5;M++)for(let z=0;z<16;){const S=M===0&&z===4?6:M===2&&z===13?3:(M===1||M===3)&&(z===0||z===14)?2:1,q=(z+S/2-8)*.025,F=-3.27+(M-2)*.024,P=.0125*S-.0011,L=i,T=k.map(([A,I])=>[F+A*.011,.9962,q+I*P]),V=k.map(([A,I])=>[F+A*.0085,1.01,q+I*(P-.002)]);for(let A=0;A<4;A++)h("key",T[A],T[(A+1)%4],V[(A+1)%4],V[A]);if(h(z===0&&M===4?"hot":S===3?"teal":M===0||M===4?"key":y%2?"keycap":"graphite",...V),p(S===1&&M<4&&M>0&&y%2?"graphite":M===4?"cursor":"keycap",F+.003,1.0104,q-.002,.0025,.004+.002*(z%3)),y!==y0.free&&M>=3&&S===1)for(let A=L;A<i;A++)b[A*4]=-5-M*16-z;z+=S}p("ice",-3.205,.9963,.167,.003,.048),m("carbon",-3.253,.98,.28,.211,.004,.131),m("graphite",-3.265,.992,.265,.096,.02,.056),m("teal",-3.277,1.005,.265,.056,.009,.05),m("ice",-3.25,1.009,.265,.018,.006,.005),m("graphite",-2.785,.988,.17,.086,.022,.169);for(let M=0;M<3;M++)m(M===1?"teal":"rubber",-2.788,.999,.12+.05*M,.047,.012,.034);o("rubber",[[-3.202,.988,.09],[-3.14,1.008,.098],[-3.053,.986,.18],[-2.84,.996,.122],[-2.787,1.002,.12]],.0046,16),o("rubber",[[-3.221,.995,.265],[-3.16,1.004,.274],[-3.084,.988,.235],[-2.836,.992,.218],[-2.787,1.002,.22]],.004,16)}function x(y){m("graphite",-2.809,1.48,0,.094,.528,.909),r("ink",-2.871,1.485,0,.873,.495,.018);for(const z of[-1,1])m("rubber",-2.864,1.485,z*.446,.029,.514,.02),m("graphite",-2.864,1.485+z*.255,0,.029,.016,.878),m("alloy",-2.865,1.484,z*.456,.026,.525,.004);r("teal",-2.88,1.225,0,.898,.015,.02),r("aqua",-2.882,1.226,.382,.032,.006);for(let z=0;z<5;z++)r("keycap",-2.882,1.226,-.41+z*.014,.008,.004);const k=y%2?-1:1,M=k*.595;m("carbon",-2.817,1.475,M,.1,.372,.221),r("radar",-2.868,1.48,M,.192,.316);for(let z=0;z<4;z++){const S=.038+.023*((y+2*z)%5);r("cursor",-2.87,1.591-.025*z,M,.17,.0025),r(z===0?"ice":"keycap",-2.87,1.602-.025*z,M-.085+S/2,S,.006)}for(let z=0;z<14;z++){const S=z*.65+y,q=.018+.041*Math.abs(Math.sin(y+z*.53));r("aqua",-2.87,1.478+.024*Math.sin(S),M+(z-6.5)*.012,.012,.008),r(z>=11?"amber":"cursor",-2.87,1.338+q/2,M+(z-6.5)*.012,.008,q)}r("amber",-2.869,1.307,M+.079,.012,.005),m("alloy",-2.75,1.398,M/2,.044,.058,.63),m("carbon",-2.748,1.462,M,.04,.264,.07),o("rubber",[[-2.804,1.32,M],[-2.792,1.23,M],[-2.747,1.138,.36*k],[-2.756,1.07,0]],.012),o("conduit",[[-2.83,1.22,-.32*k],[-2.85,1.06,-.24*k],[-2.797,1.044,.095],[-2.787,1.002,.17]],.007,16)}function c(y,k,M){const z=[[0,.046],[.025,.023],[.025,-.023],[0,-.046],[-.025,-.023],[-.025,.023],[0,0]];for(const S of["012345","12","01643","01623","5612"][y]){const[q,F]=z[S];r(M,-3.301,2.329+F,k+q,q?.009:.045,q?.039:.009)}}function s(y){const{operatorX:k,seat:M,footrest:z}=y0,S=y===1?"hot":"teal";function q(N,E=!0){let D;function U(B,C){const W=C.length;for(let H=0;H<W/2-1;H++)h(B,C[H],C[H+1],C[W-2-H],C[W-1-H])}for(const[B,C]of N){if(D)for(let W=0;W<C.length;W++){const H=(W+1)%C.length;h(B,D[W],C[W],C[H],D[H])}else U(B,C);D=C}E&&U(N[N.length-1][0],D.reverse())}const F=(N,E,D,U,B,C)=>[N,[[U,E,B-C],[U-C,E,B],[D+C,E,B],[D,E,B-C],[D,E,-B+C],[D+C,E,-B],[U-C,E,-B],[U,E,-B+C]]];function P(N,E,D,U,B,C,W,H=!1){const R=O=>[[E-C/2,O,D-W/2],[E+C/2,O,D-W/2],[E+C/2,O,D+W/2],[E-C/2,O,D+W/2]],Z=R(U),j=R(B);for(let O=0;O<4;O++)h(N,Z[O],j[O],j[(O+1)%4],Z[(O+1)%4]);H&&h(N,...j.reverse())}for(let N=0;N<5;N++){const E=N*2*Math.PI/5,D=Math.cos(E),U=Math.sin(E),B=(j,O,X)=>[k+j*D-X*U,O,U*j+X*D],[C,,W]=B(.293,0,0);P("rubber",C,W,0,.024,.056,.056,!0),P("alloy",C,W,.024,.041,.028,.028);const H=(j,O,X,K)=>[B(j,O,-K),B(j,O+X,-K),B(j,O+X,K),B(j,O,K)],R=H(.04,.058,.052,.03),Z=H(.311,.038,.023,.02);for(let j=0;j<4;j++){const O=(j+1)%4;h(j===1?"alloy":"graphite",R[j],R[O],Z[O],Z[j])}h("rubber",...Z)}const L=(N,E,D)=>F(N,E,k-D,k+D,D,.586*D);q([L("graphite",.045,.061),L("graphite",.11,.061),L("teal",.129,.052),L("carbon",.139,.047),L("carbon",.32,.047),L("alloy",.333,.032),L("alloy",M-.165,.032),L("rubber",M-.152,.056),L("graphite",M-.122,.056)],!1),m("graphite",k,M-.111,0,.23,.042,.206),m("metal",k,M-.122,.172,.018,.013,.147),m("rubber",k+.025,M-.122,.24,.081,.027,.024);const T=y===1?.026:.018;function V(N,E,D,U,B,C=0){const[,W]=F(N,E,k-D,k+U,B,.039);for(const H of W)H[0]>k&&(H[1]-=C);return W.splice(6,0,[k,E,-B]),W.splice(2,0,[k,E,B]),[N,W]}q([V("graphite",M-.09,.188,.19,.195),V("graphite",M-.066,.22,.215,.236),V(S,M-.058,.222,.216,.239),V("rubber",M-.023,.219,.214,.237,.6*T),V("weave",M,.2,.185,.221,T)]),m("graphite",k-.182,M-.108,0,.145,.033,.078),m("alloy",k-.25,M+.032,0,.036,.304,.074),q([F("rubber",M+.076,k-.254,k-.218,.148,.014),F("weave",M+.159,k-.271,k-.18,.189,.034),F("weave",M+.287,k-.28,k-.198,.213,.033),F("weave",M+.431,k-.286,k-.218,.204,.031),F(S,M+.446,k-.286,k-.22,.202,.03),F("rubber",M+.471,k-.272,k-.237,.167,.014)]),m("graphite",k-.285,M+.273,0,.046,.268,.086),r(S,k-.311,M+.275,0,.063,.235,.007),r("rubber",k-.312,M+.3,0,.051,.132);for(let N=0;N<4;N++)r(y===N?"keycap":"graphite",k-.313,M+.347-.029*N,0,.039,.014);for(const N of[-1,1]){r("graphite",k-.296,M+.325,N*.112,.141,.119,.026);for(let E=0;E<3;E++)r("carbon",k-.297,M+.36-E*.032,N*.112,.108,.012);r("alloy",k-.298,M+.412,N*.07,.019,.024,.027)}r("alloy",k-.316,M+.171,0,.074,.021,.009);const A=k+.449;for(const N of[-1,1]){const E=.24*N;P("rubber",A,E,0,.028,.42,.065,!0);for(const D of[-1,1])P("graphite",A+D*.18,E,.028,z-.036,.046,.044)}m("graphite",A,z-.025,0,.49,.022,.56),r("mustard",A-.246,z-.025,0,.524,.006),P("rubber",A,0,z-.014,z,.486,.556);const I=[-.243,-.18,-.162,-.091,-.073,-.009,.009,.073,.091,.162,.18,.243];for(let N=1;N<I.length;N++)for(let E=-2;E<2;E++){const D=I[N-1],U=I[N];p(N%2?"rubber":"carbon",A+(D+U)/2,z,.139*(E+.5),U-D,.139);for(let B=i-4;B<i;B++){const C=Math.abs(e[3*B+2]-a),W=e[3*B]-A+.009;if(C>.1&&C<.2)for(let H=0;H<3;H++)u[B*4+H]*=1-.58*Math.exp(-((W/.144)**4))}}}function f(y){a=Ds[y],m(y===2?"oak":"teal",-3.015,.948,0,.77,.06,1.5),m("graphite",-3.389,.95,0,.018,.052,1.514),r("alloy",-3.4,.956,0,1.502,.006,.003),r("mustard",-3.399,.938,-.592,.195,.012),m("graphite",-2.759,.79,0,.173,.114,1.49),m("metal",-3.326,.891,0,.066,.058,1.42);for(const S of[-1,1]){const q=S*.673;m("rubber",-3.012,.013,q,.664,.026,.1),m("metal",-3.012,.049,q,.667,.046,.088),m("metal",-3.013,.885,q,.667,.066,.058);for(const F of[-3.299,-2.737])m("graphite",F,.47,q,.061,.82,.066),m("metal",F,.113,q,.076,.089,.082)}m("teal",-2.71,1.627,0,.072,1.302,.07),m("metal",-2.71,1.043,0,.13,.13,.142),m("alloy",-2.757,1.491,0,.055,.15,.128),m("graphite",-2.977,2.315,0,.59,.089,.055),m("metal",-3.222,2.287,0,.118,.069,1.306),m(y%2?"cool":"ice",-3.222,2.249,0,.076,.017,1.263),m("black",-2.704,2.313,0,.164,.11,.16),r("graphite",-3.298,2.329,-.451,.251,.137,.027,!0),r("ink",-3.299,2.329,-.451,.231,.12),r(y===2?"aqua":"amber",-3.301,2.327,-.532,.014,.095),c(0,-.466,"cursor"),c(y+1,-.397,y===2?"aqua":"cool");for(const S of[-1,1])m("teal",-3.222,2.274,.653*S,.133,.089,.048),m("alloy",-2.759,.79,.412*S,.19,.126,.036);const k=y%2?1:-1,M=.48*k;m("graphite",-3.042,.761,M,.542,.313,.268),r("carbon",-3.322,.736,M,.226,.202,.011);for(let S=0;S<9;S++)r("key",-3.327,.659+.018*S,M,.213,.007,.005);r("alloy",-3.319,.872,M,.258,.028,.01),r("ice",-3.328,.839,M,.196,.004);for(let S=0;S<3;S++)r(S===y%3?"amber":"aqua",-3.32,.886,M-.109+.018*S,.011,.011);m("rubber",-2.962,1.034,M,.215,.112,.264),r("teal",-3.074,1.029,M,.249,.083,.006);for(let S=0;S<6;S++){const q=M-.099+.04*S;r("carbon",-3.076,1.033,q,.033,.028),r((S+y)%4?"aqua":"amber",-3.076,1.058,q,.019,.005)}for(let S=0;S<2;S++)o(S?"hot":"conduit",[[-3.074,1.033,M+(S*2-1)*.06],[-3.115,1.019,M+(S*2-1)*.075],[-3.09,.991,M+.154*k],[-2.96,.988,M+.176*k],[-2.795,.978,M+.187*k]],.006);const z=-M;if(y%2===0){m("paper",-3.16,.984,z,.275,.012,.174),p("teal",-3.074,.991,z,.026,.142);for(let S=0;S<8;S++)p("graphite",-3.111-S*.015,.991,z-.013,.003,.081+.008*(S%4));m("mustard",-3.15,.984,z-.1,.192,.012,.011)}else{m("mustard",-3.16,1.005,z,.204,.054,.125),p("ink",-3.108,1.033,z,.068,.099),p("aqua",-3.108,1.034,z,.011,.065);for(let S=0;S<3;S++)m(S?"graphite":"teal",-3.185,1.036,z+(S-1)*.029,.022,.008,.022);o("rubber",[[-3.078,1.02,z+.041],[-2.991,1.002,z+.059],[-2.968,.988,z-.092],[-3.22,.989,z-.084],[-3.23,1.004,z-.041]],.005,12)}y!==y0.free&&s(y),w(y),x(y)}function v(y){a=y*3.96,m("carbon",-3.05,.097,0,.794,.12,.84),m("teal",-3.05,2.149,0,.803,.108,.851),m("rubber",-3.05,2.224,0,.724,.048,.704),m("graphite",-2.687,1.109,0,.062,2.011,.748);for(const M of[-1,1]){for(const S of[-3.412,-2.686])m("metal",S,.021,M*.357,.119,.042,.106),m("teal",S,1.134,M*.393,.064,2.017,.058),m("alloy",S-.029,1.136,M*.434,.016,2.043,.036);const z=.343*M;m("copper",-3.383,1.095,z,.058,1.984,.053),m("carbon",-3.183,1.115,z,.08,1.966,.06),m("alloy",-3.448,1.114,z,.044,2.018,.033),m("graphite",-2.774,1.1,.412*M,.133,1.97,.05),m(M<0?"conduit":"hot",-2.761,1.1,M*.441,.054,1.968,.024);for(let S=0;S<3;S++)m("brass",-2.767,.413+.686*S,M*.429,.103,.039,.064);r("ink",-3.457,2.143,.229*M,.272,.062,.009);for(let S=0;S<5;S++)r(S<(y>0?4:2)?"ice":"key",-3.46,2.143,.229*M+(S-2)*.039,.021,.021)}for(let M=0;M<8;M++){const z=.279+M*.21;m("graphite",-3.06,z,0,.59,.169,.646),m("metal",-3.063,z-.091,0,.602,.009,.75),r("graphite",-3.443,z,0,.64,.165,.102),r("ink",-3.448,z,0,.626,.148,.006);for(const S of[-1,1]){const q=S*.331;m("copper",-3.005,z-.048,q,.242,.038,.024);for(let F=0;F<6;F++)m("alloy",-3.111+F*.043,z+.008,q,.017,.08,.013);m("teal",-3.005,z+.052,q,.254,.015,.033),r("teal",-3.466,z,S*.284,.045,.13,.025),r("alloy",-3.483,z,S*.283,.014,.08,.017),r("carbon",-3.455,z,S*.188,.116,.108,.009);for(let F=0;F<5;F++)r("key",-3.462,z+(F-2)*.018,S*.188,.11,.006,.008);for(let F=0;F<3;F++)r((F+y+M)%5?"ice":"amber",-3.464,z+.065,S*(.154+.029*F),.016,.007);m("brass",-3.402,z,S*.39,.062,.062,.048),o(S>0?"hot":"conduit",[[-3.392,z,.4*S],[-3.341,z-.028,.47*S],[-3.208,z-.046,.455*S],[-3.155,z-.019,.366*S],[-3.126,z-.044,.328*S]],.013,6)}r("key",-3.457,z,0,.232,.141,.012);for(let S=0;S<6;S++){const q=(S-2.5)*.036;r("carbon",-3.46,z+.025,q,.03,.041),r(S+M===4?"amber":"aqua",-3.464,z+.056,q,.012,.006)}for(const S of[-1,1]){const q=S*.09,F=S*.018;r("alloy",-3.475,z+.026,q,.029,.027,.017),r("alloy",-3.475,z+.026,F,.029,.027,.017),o((M+S)%2?"hot":"conduit",[[-3.472,z+.026,q],[-3.516,z,q],[-3.509,z-.063,.057*S],[-3.49,z-.025,F],[-3.472,z+.026,F]],.006,6)}}m("graphite",-3.061,1.985,0,.671,.207,.61),r("teal",-3.448,1.985,0,.6,.192,.057),r("ink",-3.463,1.985,-.12,.25,.143,.018);const k=(M,z,S)=>[M,1.985+S*Math.sin(z),.154+S*Math.cos(z)];for(let M=0;M<20;M++){const z=Math.PI*M/10,S=Math.PI*(M+1)/10;h("graphite",k(-3.45,z,.092),k(-3.45,S,.092),k(-3.478,S,.085),k(-3.478,z,.085)),h("alloy",k(-3.478,z,.085),k(-3.478,S,.085),k(-3.478,S,.077),k(-3.478,z,.077)),h("carbon",k(-3.452,z,.088),k(-3.452,S,.088),k(-3.452,S,.012),k(-3.452,z,.012)),M%2||h("teal",k(-3.456,z+.61,.073),k(-3.456,z+.94,.073),k(-3.469,z+.33,.018),k(-3.469,z,.018),-4)}r("graphite",-3.477,1.985,.154,.039,.039,.026);for(let M=-2;M<=2;M++)r("alloy",-3.481,1.985+M*.027,.154,2*Math.sqrt(.082**2-(M*.027)**2),.004,.005);for(let M=0;M<11;M++){const z=.021+.051*(.5+.5*Math.sin(M*.65+y));r(M>8?"amber":"ice",-3.464,1.934+z/2,-.216+M*.019,.012,z)}r("cursor",-3.464,2.036,-.12,.187,.009)}for(let y=0;y<Ds.length;y++)f(y);for(const y of[-1,1])v(y);a=0,m("graphite",-2.694,2.327,0,.068,.084,8.112);for(const y of[-1,1])m("alloy",-2.712,2.251,3.96*y,.162,.11,.168),m(y>0?"hot":"conduit",-2.769,2.327+.019*y,.015,.022,.026,8.13);for(let y=0;y<5;y++){const k=-3.2+y*1.6;m("brass",-2.725,2.323,k,.128,.087,.042),o(y%2?"rubber":"conduit",[[-2.715,2.343,k-.8],[-2.77,2.269,k-.621],[-2.851,2.143,k],[-2.77,2.267,k+.59],[-2.715,2.343,k+.8]],.012)}const d=new wt;return d.setAttribute("position",new it(e.slice(0,i*3),3)),d.setAttribute("normal",new it(n.slice(0,i*4),4,!0)),d.setAttribute("tint",new it(u.slice(0,i*4),4)),d.setAttribute("params",new it(b.slice(0,i*4),4)),d.setIndex(new it(g.slice(0,i*1.5),1)),d.computeBoundingBox(),d.computeBoundingSphere(),d}const kc={verdigris:[12,"50837d",.32],iron:[11,"475056",.56],zinc:[11,"c6bda6",.66],amber:[10,"ffae50",0,1],opal:[10,"ffda9d",0,1],pilot:[10,"70f1df",0,2]};function Mc([t,e,n=0,u=0]){return[...new tt("#"+e).toArray().map(g=>Math.round(255*Math.sqrt(g/1.125))),t,Math.round(n*100),-u-1]}function Ei(t){const n=new Uint16Array(49152),u=new Float32Array(3*32768),b=new Int8Array(4*32768),g=new Uint8Array(4*32768),l=new Int8Array(4*32768),i={},a=new fe,h=new fe;let r=Ra,m=0;function p(d,y,k,M,z){if(m+4>32768)throw Error("Hall roof exceeds geometry budget");const S=i[d]??(i[d]=Mc(kc[d]||Vn[d]));a.subVectors(k,y).cross(h.subVectors(M,y)).setLength(127);const q=Math.round(a.x),F=Math.round(a.y),P=Math.round(a.z),L=m*3/2;n[L]=m,n[L+1]=m+1,n[L+2]=m+2,n[L+3]=m,n[L+4]=m+2,n[L+5]=m+3;for(const T of[y,k,M,z]){const V=m*3,A=m++*4;u[V]=T.x,u[V+1]=T.y+r,u[V+2]=T.z,b[A]=q,b[A+1]=F,b[A+2]=P,g[A]=S[0],g[A+1]=S[1],g[A+2]=S[2],g[A+3]=S[3],l[A]=l[A+1]=-1,l[A+2]=S[4],l[A+3]=S[5]}}const o=Array.from({length:8},()=>new fe),w=new fe,x=new fe,c=new fe;function s(d,y,k,M,z,S,q,F,P=F,L=!1){x.set(z-y,S-k,q-M).normalize(),z===y&&S===k?w.set(1,0,0):w.set(S-k,y-z,0).normalize(),c.crossVectors(w,x);for(let B=0;B<8;B++)(B<4?o[B].set(y,k,M):o[B].set(z,S,q)).addScaledVector(w,B%4===0||B%4===3?-F/2:F/2).addScaledVector(c,B%4<2?-P/2:P/2);const[T,V,A,I,N,E,D,U]=o;p(d,T,N,E,V),p(d,V,E,D,A),p(d,A,D,U,I),p(d,I,U,N,T),L&&(p(d,T,V,A,I),p(d,U,D,E,N))}t({box:(d,y,k,M,z,S,q)=>s(d,y,k-S/2,M,y,k+S/2,M,z,q,!0),bar:s,quad:p,ground:()=>{r=0}});const v=new wt;return v.setAttribute("position",new it(u.slice(0,3*m),3)),v.setAttribute("normal",new it(b.slice(0,4*m),4,!0)),v.setAttribute("tint",new it(g.slice(0,4*m),4)),v.setAttribute("params",new it(l.slice(0,4*m),4)),v.setIndex(new it(n.slice(0,3*m/2),1)),v.computeBoundingBox(),v.computeBoundingSphere(),v}function zc(){return Ei(Pc)}function Pc({box:t,bar:e,quad:n,ground:u}){function b(q){e("iron",0,7.71,q,0,8.23,q,.058),t("brass",0,7.787,q,.148,.135,.148);const F=[["copper",7.73,.084],["verdigris",7.61,.248],["brass",7.51,.321],["amber",7.471,.321],["opal",7.455,.186],["brass",7.317,.139],["iron",7.288,.135]],P=(L,T)=>{const[,V,A]=F[T],I=Math.PI*L/4;return new fe(Math.sin(I)*A,V,q+Math.cos(I)*A)};for(let L=0;L<8;L++){for(let A=0;A<F.length-1;A++)n(F[A][0],P(L,A),P(L,A+1),P(L+1,A+1),P(L+1,A));const T=P(L,0),V=P(L,2);e("brass",T.x,T.y,T.z,V.x,V.y,V.z,.015)}for(let L=1;L<7;L+=2)n("copper",P(0,0),P(L,0),P(L+1,0),P(L+2,0)),n("iron",P(0,6),P(L+2,6),P(L+1,6),P(L,6));t("opal",0,7.277,q,.121,.025,.121)}const g=q=>8.228-1.121*(q/4.56)**2;for(let q=-1;q<=2;q++){const F=q*To;for(const P of[-1,1]){const L=P*4.56;e("iron",L,7.076,F,L,8.56,F,.128,.151),t("copper",L,7.122,F,.231,.196,.281),t("verdigris",L,8.535,F,.39,.216,.272);for(let T=0;T<6;T++){const V=P*T*.76,A=P*(T+1)*.76,I=g(V),N=g(A);e("verdigris",V,I,F,A,N,F,.126,.17),e("copper",V,I-.068,F,A,N-.068,F,.03,.222),(T===1||T===2||T===4)&&e("amber",V,I-.092,F,A,N-.092,F,.029,.093),e(T%2?"iron":"rust",V,T%2?I:8.54,F,A,T%2?8.54:N,F,.053,.066),(T===2||T===4)&&(e("iron",V,I,F,V,8.56,F,.042),t("brass",V,I,F,.125,.169,.241))}}t("iron",0,8.358,F,.315,.454,.226),b(F)}for(const q of[-1,1]){const F=q*1.52;for(let P=-1;P<2;P++){const L=T=>{const V=T/10;return[F,g(F)-(.61+.072*P+.069*q)*4*V*(1-V),(P+V)*To]};for(let T=0;T<10;T++)e("rubber",...L(T),...L(T+1),.026);t("ivory",...L(0),.09,.099,.296),P===1&&t("ivory",...L(10),.09,.099,.296)}}u();const{west:l,inner:i,north:a,outer:h,landing:r,apron:m,gallery:p,level:o,run:w,rise:x,count:c}=mn,s=1.105,f=8.565+Ra;function v(q,F,P,L,T,V=!1,A=!1){e("mustard",q,o+s,F,P,o+s,L,.068),e("zinc",q,o+.564,F,P,o+.564,L,.038);for(let I=+V;I<=T-A;I++){const N=q+(P-q)*I/T,E=F+(L-F)*I/T;(N!==i||Math.abs(E)>.001)&&d(N,o,E)}}function d(q,F,P){e("verdigris",q,F,P,q,F+s,P,.055),t("iron",q,F+.057,P,.107,.154,.107),t("copper",q,F+s-.062,P,.078,.055,.078)}function y(q,F){e("metal",q,o-.188,F,q,f,F,.064),t("iron",q,f-.044,F,.243,.183,.312),t("copper",q,f-.184,F,.119,.148,.119),t("verdigris",q,o-.134,F,.178,.224,.201),t("iron",q,o+s+.147,F,.104,.302,.104),t("pilot",q,o+s+.117,F,.121,.068,.121)}const k=i-l;for(const q of[l,i])e("iron",q,o-.15,-h,q,o-.15,h,.111,.198,!0),e("rust",q,o-.248,-h,q,o-.248,h,.162,.036,!0);e("verdigris",l,o+.035,-h,l,o+.035,h,.045,.125);for(const q of[-1,1])e("mustard",i,o+.033,q*y0.end,i,o+.033,q*a,.044,.123),v(i,q*a,i,q*y0.end,5,!0,!0);v(l,-h,l,h,22);const M=94,z=2*h/M;for(let q=0;q<M;q++){const F=-h+(q+.5)*z;t(q%13===5?"iron":"metal",(l+i)/2,o-.026,F,k,.052,z-.011)}for(let q=-2;q<=2;q++){const F=q*To;t("rust",-7.689,o-.361,F,.317,.478,.289),e("iron",-7.74,o-.363,F,i,o-.363,F,.215,.192,!0),e("verdigris",-7.79,o-1.21,F,-6.294,o-.431,F,.132,.133),t("metal",-7.78,o-1.182,F,.144,.39,.287),y(i,F)}const S=2*h/38;e("verdigris",i,o-.59,-h,i,o-.59,h,.098,.088,!0);for(let q=0;q<38;q++){const F=-h+q*S;e("rust",i,o-(q%2?.216:.59),F,i,o-(q%2?.59:.216),F+S,.057,.054),q%2&&(e("iron",l,o-.123,F,i,o-.123,F,.135,.082),q%4===3&&t("opal",i-.035,o-.643,F,.122,.033,.428))}for(const q of[-1,1]){const F=mn.bay*q,P=h-a;for(const L of[i,r])e("iron",L,f-.121,q*2*To,L,f-.121,q*3*To,.16,.178);for(let L=0;L<18;L++){const T=(r-i)/18;t("metal",i+T*(L+.5),o-.026,F,T-.011,.052,P)}for(const L of[a,h]){const T=q*L,V=L===h,A=V?l:i;v(A,T,r,T,V?6:4,!0,!0),e("mustard",A,o+.033,T,r,o+.033,T,.123,.044),e("iron",A,o-.143,T,r,o-.143,T,.177,.119,!0),e("verdigris",A,o-.592,T,r,o-.592,T,.1,.127,!0);for(const E of[i,r])y(E,T);const I=V?12:8,N=(r-A)/I;for(let E=0;E<I;E++){const D=A+N*E;e("rust",D,o-(E%2?.59:.192),T,D+N,o-(E%2?.192:.59),T,.061,.067),E%4===1&&t("amber",D+.5*N,o-.644,T,N*1.4,.037,.095)}for(const[E,D,U]of[["mustard",s,.068],["zinc",.564,.038]])e(E,r,o+D,T,m,p+D,T,U),e(E,m,p+D,T,4.419,p+D,T,U);for(let E=3;E<c;E+=3){const D=r+E*w,U=o-E*x;d(D,U,T)}e("iron",r-.035,o-.09,T,m,p-.11,T,.195,.123,!0),e("rust",r,o-.2,T,m,p-.2,T,.046,.172,!0),e("verdigris",r,o-.592,T,m-.15,p-.388,T,.089,.104,!0);for(let E=0;E<c;E+=3){const D=r+E*w,U=o-E*x;e("rust",D,U-.586+E*.012,T,D+w,U-x-.111,T,.064,.062),e("rust",D+w,U-x-.111,T,D+w*3-.03,U-x*3-.533+E*.012,T,.064,.062)}t("iron",m-.02,p-.245,T,.272,.43,.192),t("pilot",m+.024,p+.089,T,.079,.043,.096)}for(let L=0;L<=4;L++)t("iron",i+L*(r-i)/4,o-.134,F,.102,.161,P);for(let L=0;L<c;L++){const T=r+w*(L+.5),V=o-L*x;t("metal",T-.003,V-.029,F,w-.007,.058,P),t("mustard",T+w/2-.021,V-.019,F,.042,.046,P-.028),t("rubber",T+.043,V+.001,F,.02,.003,P-.124),L%3===2&&t("zinc",T-.047,V-.087,F,.084,.061,P)}}}function Sc(){return Ei(({box:t,bar:e,ground:n})=>{n();const{inner:u,level:b}=mn,{end:g,front:l}=y0,i=l-u,a=(l+u)/2;for(let h=0;h<32;h++){const r=((h+.5)/16-1)*g;t(h%4?"metal":"iron",a,b-.028,r,i,.056,g/16-.005)}t("verdigris",l,b-.255,0,.121,.45,2*g);for(const h of[-.477,-.12])t("iron",l,b+h,0,.194,.04,2*g);t("mustard",l,b+.023,0,.083,.157,2*g);for(let h=-4;h<=4;h++){const r=g*h/4;t("iron",a,b-.133,r,i,.16,.096),e("verdigris",l,b,r,l,b+1.12,r,.044),h%2===0&&(t("rust",a,b-.256,r,i,.092,.147),e("iron",u+.04,b-.586,r,l-.27,b-.154,r,.103,.089),t("opal",a,b-.407,r,.75,.037,.074))}for(let h=-1;h<=1;h++){const r=g*h;e("metal",l,b+.95,r,l,8.565+Ra,r,.065),t("iron",l,8.5+Ra,r,.215,.139,.235),t("copper",l,b+1.39,r,.103,.226,.105),t("pilot",l,b+1.34,r,.108,.045,.111);for(const m of[.54,1.094])h&&t(m>.7?"mustard":"zinc",a,b+m,r,i,.064,.06);h&&t("mustard",a,b+.048,r,i,.112,.053)}for(const h of[.54,1.094])t(h>.7?"mustard":"zinc",l,b+h,0,.061,.062,2*g);for(let h=0;h<3;h++)t(["copper","rubber","verdigris"][h],l+.055,b+.17+h*.08,0,.052,.054,2*g);for(const h of[-4,-2,0,2,4])t("iron",l+.061,b+.253,h,.088,.261,.058);t("iron",l+.064,b+.852,0,.08,.598,4.305),t("copper",l+.079,b+1.144,0,.123,.049,4.379)})}function Ac(t){let e=903846;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,u=(a,h,r,m,p,o,w=1,x=n())=>t(a,h,r,m,p,o,w,x);function b(a,h,r,m,p,o,w,x){const c=a-m*.32,s=r+p*.235;if(o%3!==1){const d=1.72+w*.57;for(const y of[-1,1])u(c+y*.46,h+.638,s,.095,.649,.147),u(c+y*.46,h+.945,s,.136,.121,d);u(c,h+1.434,s,1.027,.946,d,2,w),u(c,h+1.922,s,1.102,.051,d+.057,1,w),u(c-.58,h+.99,s+d*.32,.062,1.38,.062,1,.92)}if(o%5===1||o%7===3){for(const d of[-1.04,1.04])for(const y of[-2.32,-1.52])u(a+d,h+1.292,r+y,.072,1.919,.069);u(a,h+2.256,r-1.927,2.63,.1,1.314,10,w)}const f=Math.min(7,Math.floor((h-.45)/2.781)),v=o%2?1:-1;x(v*2.74,h*.5,.452,.077,h,.073,1,.32);for(let d=0;d<f;d++){const y=h-.91-d*2.781;x(0,y-1.18,.134,5.981,.735,.175,1,w),x(0,y-.79,.246,6.02,.101,.302,1,.23),n()<.29&&x(1.47*v,y+.535,.403,2.32,.48,.06,15,n()),n()<.49&&x(2.54*v,y-.562,.468,.455,.097,.083,1,.21)}}function g(a,h,r,m,p,o){const w=a<0?1:-1,x=h<0?1:-1,c=a+w*(r*.5+.055),s=h+x*(m*.5+.055),f=Math.round(a/10.65),v=Math.round(h/10.65);p>45&&(f===-10&&v===0||f===11&&v===2||f===0&&v===8||f===3&&v===-8||f===7&&v===8)&&l(a-1.19,p+4.34,h-.77,Math.abs(a)>100);const d=p>39?6:3;if(o<.4){u(a-r*.157,p*.5,s,r*.214,p,.193,15,o),u(c,p*.5,h-m*.23,.165,p,m*.15,1,o);for(let y=d;y<p/2.81-1;y+=5)u(a,y*2.81+.2,h,r+.245,.302,m+.245,1,o)}else if(o<.69){const y=p*.77;u(c,y/2,h+m*.14,.427,y,m*.39,15,o),u(a+r*.27,p*.55,s,.4,p*.92,.222,1,o),p>30&&u(a+r*.28,p*.817,s+x*.116,.126,p*.329,.048,5,o)}else u(a,p*.62,h,r+.098,1.415,m+.1,15,o),p>29&&u(c,p*.51,h-m*.343,.199,p*1.03,.396,1,o)}function l(a,h,r,m){function p(o,w,x,c,s,f=14){m?u(a,h+w,r+o,s,c,x,f,.67):u(a+o,h+w,r,x,c,s,f,.67)}p(0,7,1.16,14,1.16),p(0,14,2.15,.52,2.05,1),p(5.8,14.87,23.3,1.184,1.26),p(-4.51,13.49,2.29,1.7,1.54,1),p(1.28,13.26,1.76,1.95,1.63,15),p(0,17.04,.607,3.44,.553),p(0,18.89,.23,.306,.21,3),p(17.37,15.566,.23,.25,.21,3),p(11.5,14.18,1.195,.291,1.49,1),p(11.5,11.35,.067,5.48,.063,1),p(11.5,8.423,.38,.46,.38,1)}function i(){const a=[[-3,-8],[6,-8],[-5,8],[1,8],[-8,2],[8,-2],[8,5]];for(let h=-8;h<=8;h++)for(let r=-8;r<=8;r++){if(Math.max(Math.abs(h),Math.abs(r))!==8)continue;const m=a.some(([f,v])=>f===h&&v===r);if(!m&&n()<.159)continue;const p=n(),o=12+19.85*h+(n()-.5)*2.3,w=18.88*r+(n()-.5)*2.1,x=11.3+n()*4.1,c=10.21+n()*4.37,s=m?89+n()*38:37+n()*43;if(m&&p<.59){for(const f of[-1,1]){const v=o+f*x*.31,d=s*(f<0?1:.874);u(v,d*.5-3,w,x*.495,d+6,c,0,p),u(v,d+1.22,w,x*.412,2.44,c*.941,15,p),u(v,d+2.531,w,x*.441,.215,c*.95,5,p),u(v,d+6.12,w,.32,7.15,.32),u(v,d+9.91,w,.369,.46,.352,3)}for(const f of[.47,.779])u(o,s*f,w,x*.19,3.8,c*.71,0,.97),u(o,s*f+1.87,w,x*.196,.159,c*.725,5,p)}else{const f=m||p>.53,v=f?.66:1;u(o,s*.5-3,w,x,s+6,c,f?12:0,p),u(o,s+1.784,w,x*v*.97,3.568,c*v*.94,15,p),(p>.48||m)&&u(o,s+3.71,w,x*v,.284,c*v,5,p),m?(u(o,s+7.708,w,x*.461,8,c*.481,12,p),u(o,s+17.658,w,.96,11.9,.961,14,p),u(o,s+24.12,w,.57,1.06,.57,3)):p<.183&&l(o,s+3.56,w,h%2===0)}}}return{home:b,service:g,distant:i}}const io=2*Math.PI,Jn=(t,e,n)=>new fe(t,e,n),k1=(t,e,n,u)=>Jn(t.x+e,t.y+n,t.z+u),Ut=(t,e,n,u)=>k1(t,n*Math.cos(e),u,n*Math.sin(e)),Tc=[["Hẻm 12",.402,[[18.971,7.781,.87],[19.442,2.518,3.16],[15.034,7.331,2.28],[14.809,-3.758,3.21],[14.749,-12.09,2.97],[19.017,-13.68,2.81],[15.543,-10.91,2.31]]],...Mr.map(([t,e,n,u],b)=>[n>0?"Cát Lái · bờ sông":"Biên Hòa",u,zr[b].map(([g,l])=>[t+n*Pr,e+g,l-mi.ground-vi])])];function jc(t,e){const[,n,u]=t,b=[],g=[],l=[],i=[],a=s=>Math.round(127*Math.min(1,Math.max(-1,s)));function h(s,f,v,d,y,k){b.push(s.x,s.y,s.z),g.push(a(f.x),a(f.y),a(f.z)),l.push(a(v),a(d),a(y),a(k))}const r=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,m=()=>r()-.5;let p=0;function o(s,f,v){let d=Jn(1,0,0);for(let y=0;y<s.length;y++){const k=s[Math.min(y+1,s.length-1)].clone().sub(s[Math.max(0,y-1)]).normalize();Math.abs(k.dot(d))>.99&&(d=Jn(0,0,1));const M=k.clone().cross(d).normalize();d=M.clone().cross(k).normalize();for(let z=0;z<v;z++){const S=io*z/v,q=d.clone().multiplyScalar(Math.cos(S)).addScaledVector(M,Math.sin(S)),F=f[y]*(1+.054*Math.cos(5*S+y*.31)+.066*p*Math.sin(3*S+y*.65)),P=s[y].clone().addScaledVector(q,F),L=b.length/3;if(h(P,q,Math.sin(S),Math.cos(S),-.68-.32*p,Math.min(.87,.26+(P.y-n)*.61)),y){const T=z+1===v?L+1-v:L+1;i.push(L-v,T-v,L,T-v,T,L)}}}}function w(s,f){const v=Jn(0,1,0),d=12,y=Math.min(.37+.093*p,Math.abs(s.x+13.59)-.058);for(let k=0;k<d;k++){const M=f+k*io/d,z=M+io/d,S=Ut(Jn(0,0,0),(M+z)*.5,1,0),q=b.length/3;h(k1(s,0,.035,0),v,0,0,-.21,.24),h(Ut(s,M,y-.036,.014),v,0,0,-.21,.82),h(Ut(s,z,y-.036,.014),v,0,0,-.21,.82),i.push(q,q+1,q+2);const F=.78+.19*Math.cos(k*7.79+p),P=.041+.013*Math.sin(M*7+.7);for(const L of[M+.009,z-.009]){const T=b.length/3;if(h(Ut(s,L,y-.061,.006),S.clone().negate(),0,0,-.45,.31),h(Ut(s,L,y-.054,P),v,0,0,-.45,F),h(Ut(s,L,y-.007,P+.007),v,0,0,-.45,F),h(Ut(s,L,y,.002),S,0,0,-.45,.32),L>M+.02)for(let V=T;V<T+3;V++)i.push(V-4,V,V+1,V+1,V-3,V-4)}}}function x(s,f,v,d,y,k){const M=Math.cos(f),z=Math.sin(f),S=b.length/3,q=v*(.17+.12*r()),F=m()*.86,P=Jn(-d*M,1,-d*z).normalize(),L=Jn(-z,0,M);h(s,P,0,0,y,k*.61);for(let T=-1;T<=1;T++){const V=Ut(s,f,v*(.47+.11*m()),v*(.49*d+.16)+q*(T*F+.21*Math.abs(T))),A=P.clone().addScaledVector(L,-F-.51*T).normalize();h(V.addScaledVector(L,q*T),A,T,.48,y,k)}h(Ut(s,f,v,v*d),P.addScaledVector(Jn(M,0,z),.53).normalize(),0,1,y,k),i.push(S,S+1,S+2,S+1,S+4,S+2,S,S+2,S+3,S+2,S+4,S+3)}for(const[s,f,v]of u){const d=n>0,y=n<0;p=.5+.5*Math.sin(s*10.71+f*(y?2.82:0));const k=d?.031+p*.023:y?.116+p*.092:.143+p*.071,M=d?.64:y?2.14:2.23,z=Jn(s,y?n+mi.ground+vi-.018:n,f),S=io*r(),q=d?s>17?-.23:.23:y?s>0?-.46:.46:-.3,F=y?.55*m():d?.21*m():.6,P=[0,.064,.32,.56,.77,1].map(T=>k1(z,T*q+k*.23*m(),T*v,T*F+k*.23*m()));if(!y&&!d&&(P[1].x+=k*.33*Math.sin(S),P[2].z+=k*.36*Math.cos(S),w(z,S)),P.push(Ut(P[5],S,M*.144,.33*M)),o(P,[1.58,1.17,1,.92,.85,.79,.017].map(T=>k*T),d?6:10),!d)for(let T=0;T<5;T++){const V=T*2.4+S,A=k*(2.13+r());o([P[1],Ut(z,V,k*1.38,.069),Ut(z,V+.28,A*.83,.037),Ut(z,V+.31,A,-.016)],[k*.49,k*.46,k*.18,.006],5)}if(!d&&!y)for(let T=0;T<15;T++){const V=Ut(z,io*r(),k*1.29+r()*.125,.024);for(let A=0;A<6;A++)x(V,io*r(),.039+.11*r(),.13+1.4*r(),.55*r(),.49)}const L=d?6:9;for(let T=0;T<L;T++){const V=T/(L-1),A=2+3.44*V,I=P[Math.floor(A)].clone().lerp(P[Math.ceil(A)],A%1),N=S+T*2.39996+m()*.67,E=Math.sin(N+S*.53+f*.81),D=M*(.5+.47*r())*(1-.39*V)*(1+.29*E),U=(Z,j,O,X)=>{const K=Ut(Z,j,O,X);if(y){const ee=Math.sign(s),_=(K.x-s)*ee;_>.12&&(K.x=s+ee*(.12+.17*Math.tanh((_-.12)/.17)))}return K},B=U(I,N+m()*.86,D*.38,v*(.134+.092*m())),C=d?.39:Math.max(.33,2.14-B.y)+r()*.59+.24*E,W=U(B,N,D*.34,C),H=B.clone().lerp(I,.28),R=B.clone().lerp(W,.24);o([I,H,R,W],[k*.49,k*.34,k*.255,k*.135],d?4:6);for(const Z of[-1,1]){const j=N+Z*(.51+r()*.72),O=U(W,j,D*(.47+.17*Z*E),M*(.11+.32*r()));o([W,O],[k*.166,k*.067],4);const X=d?3:4,K=r()*.77+.14;for(let ee=0;ee<X;ee++){const _=W.clone().lerp(O,(ee+1)/X),G=j+ee*2.4+m(),Y=U(_,G,M*(.13+.25*r()),M*(.04+.39*m()));o([_,Y],[k*.061,.003],3);const $=d?7:14;for(let te=0;te<$;te++){const le=(te+.14)/$,oe=_.clone().lerp(Y,le),J=G+(te%2?1:-1)*(1.68-le*.95+m()*.86),Q=(d?.228:y?.425:.363)*(.46+.92*r())*(1+.135*E);x(oe,J,Q,m()*.96-.33*le,K+m()*.26,.53+.23*V+.24*le)}}}}}const c=new wt;return c.setAttribute("position",new Ke(b,3)),c.setAttribute("normal",new w0(g,3,!0)),c.setAttribute("profile",new w0(l,4,!0)),c.setIndex(i),c.computeBoundingBox(),c.computeBoundingSphere(),c}function Lc(t,e,n){const u=new yt({glslVersion:M0,uniforms:e,side:On,vertexShader:`
  in vec4 profile;
  out vec3 P,N;
  out vec4 B;
  void main(){
   P=position;N=normal;B=profile;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  }`,fragmentShader:`
  in vec3 P,N;
  in vec4 B;
  uniform float night,rain,shed,flicker;
  ${qa}
  uniform vec3 sun,sunlight;
  uniform sampler2D shadow;
  uniform mat4 lightMatrix;
  out vec4 color;
  float hash(vec2 q){
   vec3 p=fract(vec3(q.xyx)*vec3(.1031,.103,.0973));
   p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
  }
  float bark(vec2 p){
   vec2 u=fract(p),i=floor(p);u=u*u*(3.-2.*u);
   return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
  }
  // Filter sub-leaf shadows only. These are ordinary depth textures,
  // so the depth *comparisons* must precede bilinear reconstruction.
  float sunlightAt(vec3 p){
   if(sunlight.r<=0.||any(greaterThan(abs(p-.5),vec3(.4996))))return 1.;
   vec2 st=p.xy*vec2(textureSize(shadow,0))-.5;
   ivec2 q=ivec2(floor(st));
   vec4 z=vec4(texelFetch(shadow,q,0).x,texelFetch(shadow,q+ivec2(1,0),0).x,
               texelFetch(shadow,q+ivec2(0,1),0).x,texelFetch(shadow,q+ivec2(1,1),0).x);
   vec4 light=step(p.z-.00024,z);
   vec2 f=fract(st);
   return mix(mix(light.x,light.y,f.x),mix(light.z,light.w,f.x),f.y);
  }
  void main(){
   vec3 n=normalize(N),v=normalize(cameraPosition-P);
   vec3 uv=(lightMatrix*vec4(P+n*sign(dot(n,sun))*.008,1.)).xyz*.5+.5;
   float lit=sunlightAt(uv);
   vec3 sky=mix(vec3(.23,.32,.409),vec3(.061,.107,.158),night);
   vec3 light=sunlight*lit*.31831;
   sky+=shopIrradiance(P,n,step(0.,B.z),shed,flicker)*.33;
   vec3 result;
   if(B.z<-.6){
    vec2 st=vec2(atan(B.x,B.y)*4.26,P.y*2.84);
    float low=bark(st),grain=bark(st*5.45+low);
    float crack=smoothstep(.12,.42,grain);
    float age=(-.68-B.z)*3.125;
    vec3 tint=mix(vec3(.063,.034,.019),vec3(.231,.153,.083),low);
    tint*=mix(vec3(.85,.76,.56),vec3(1.24,1.29,1.51),age);
    float moss=bark(P.xz*7.4+P.y*2.47+low*.36);
    float wetBase=smoothstep(.28,.83,moss+.21*age)*(1.-smoothstep(.11,1.25,P.y));
    tint=mix(tint,vec3(.043,.064,.024),wetBase*.77);
    tint*=.29+.28*bark(P.xz*66.+P.y*31.)+.45*grain+.29*crack;
    result=tint*(sky*(.53+.31*n.y)*B.w+light*max(0.,dot(sun,n)));
   }else if(B.z<0.){
    vec3 stone=B.z<-.31?vec3(.225,.201,.179):vec3(.058,.044,.032);
    float salt=.44+.35*bark(P.xz*18.)+.36*bark(P.xz*211.);
    result=stone*salt*B.w*(sky+light*max(0.,dot(sun,n)));
   }else{
    vec3 tint=mix(vec3(.018,.078,.025),vec3(.198,.318,.041),B.z*B.z);
    float vein=1.-smoothstep(.005,.045+fwidth(B.x),abs(B.x));
    float rib=B.y*11.-abs(B.x)*2.34;
    float minor=(1.-smoothstep(.016,.09,abs(fract(rib)-.5)))*(1.-smoothstep(.11,.61,fwidth(rib)));
    tint*=.89+.30*vein+.14*minor+.19*B.y;
    // Thin mesophyll transmits the warmer part of the incident light.
    float back=max(dot(-v,sun),0.);
    float facing=abs(dot(n,sun));
    float spec=pow(max(dot(reflect(-sun,n),v),0.),21.);
    vec3 sunlit=tint*(.16+.85*facing+back*back*.84)*vec3(1.14,1.,.72);
    result=B.w*(sky*tint*(.72+.35*n.y)+light*(sunlit+spec*(.14+.33*rain)));
   }
   color=vec4(result,1.);
  }`}),b=n.filter(g=>g[0]==="canopy").map(g=>g.slice(1));for(const[g,l]of[["Cát Lái",0,b],...Tc].entries()){if(!l[2].length)continue;const i=new Re(jc(l,9087+g*17),u);i.name="Canopy · "+l[0],t.add(i)}}function Ic(){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=1536;const e=t.getContext("2d"),n=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[b,g]of n.entries())e.save(),e.translate(0,b*128),e.fillStyle=["#320f10","#042025","#041824","#211010"][b%4],e.fillRect(0,0,512,128),e.strokeStyle=e.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][b%4],e.lineWidth=4,e.strokeRect(5,6,502,116),e.font="800 76px Arial",e.textAlign="center",e.fillText(g,256,92,458),e.restore();const u=new Qo(t);return u.anisotropy=4,u.colorSpace=H1,u}function Fc(t,e,n){Lc(t,e,n);const u=[],b=[];let g=47178;const l=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,i=(c,s,f,v,d,y,k,M=l())=>{u.push(c,s,f,M),b.push(v,d,y,k)},a=Ac(i);function h(c,s,f,v,d){const y=l();i(c,s+.17,f,v+.14,.34,d+.14,1,y),i(c+v*.24,s+.94,f-.48,v*.31,1.56,d*.44,1,y);for(let k=0;k<2;k++){const M=c+v*.21+(k-.5)*1.06;i(M,s+2.051,f+.09,.943,.665,.75,9),i(M,s+2.409,f+.09,.994,.057,.801,1,y)}if(y>.31){const k=c+v*.3,M=f-.8,z=2+4.3*y;i(k,s+z*.5+1.68,M,.089,z,.089,1),i(k+.06,s+z+1.42,M,1.53,.132,.11,1),i(k,s+z+1.75,M,.149,.21,.151,3,y)}y>.45&&(i(c,s+.668,f+d*.46,v*.76,.83,.39,4,y),i(c,s+.668,f-d*.46,v*.79,.83,.39,4,y))}function r(c,s,f,v){h(c,s,f,6.85,6.34);const d=v>=40,y=d?c>0?-1:1:f>0?-1:1,k=d?3.43:3.165,M=l();function z(q,F,P,L,T,V,A=1,I=M){const N=(k+P)*y;d?i(c+N,F,f-q*y,V,T,L,A,I):i(c+q*y,F,f+N,L,T,V,A,I)}a.home(c,s,f,6.85,6.34,v,M,z),i(c,s*.5,f,6.91,s,6.38,6,M);for(const q of[-1,1])z(2.98*q,s*.5,.32,.14,s,.15,2),z(3.04*q,s*.5,.18,.29,s,.34);const S=Math.min(7,Math.floor((s-.45)/2.781));for(let q=0;q<S;q++){const F=s-.91-q*2.781,P=l();if(z(0,F,.24,5.99,1.64,.22,7,P),z(0,F+.86,.39,6.1,.137,.82,1),P>.33){z(0,F-.57,.86,5.96,.116,.67,1),z(0,F-.13,1.14,5.91,.82,.035,8,P),z(0,F+.294,1.14,5.91,.057,.066);for(let L=-1;L<=1;L++)z(2.91*L,F-.13,1.14,.059,.87,.062);if(P>.61){const L=.57+1.52*(P*47.33%1);z((P>.82?-1:1)*L,F-.043,1.193,.54+.51*P,.674,.051,13,P)}}if(P<.48){const L=P<.25?1.67:-1.86;z(L,F+.23,.62,1.07,.61,.534,9,P),z(L,F-.099,.607,1.11,.066,.508,1,M),z(L+(L>0?.49:-.49),F-.375,.413,.049,.557,.061,1,M)}P>.69&&q>0&&z(-.94,F+.73,.75,3.59,.25,1.29,10,P)}if(v%4===1||v%7===2){const q=s<=24||M>.61,F=q?s+1.32:s-3.72,P=q?.3:1.43;for(const L of[-2.13,2.13])z(L,F-.35,P,.115,2.46,.17,1);z(0,F,P+.18,5.62,1.405,.24,11,((v*5+3)%12+.5)/12)}}let m=0;for(const[c,s,f,v]of n)c==="rimRoof"&&r(s,f,v,m++);function p(c,s,f,v,d,y=!1){const k=l(),M=d>39;if(i(c,d*.5-3,s,f,d+6,v,0,k),a.service(c,s,f,v,d,k),M||y){if(i(c+f*.37,d*.51,s,f*.35,d*1.05,v*.49,1,k),i(c,d+1.8,s,f*.86,3.96,v*.81,0,k),i(c,d+3.9,s,f*.9,.23,v*.84,k>.52?5:1,k),k>.46)for(const z of[-1,1])i(c+z*f*.415,d*.51,s-v*.505,.34,d*1.021,.39,1,k),i(c+z*f*.44,d*.51,s+v*.505,.39,d*1.021,.39,1,k);if(y){for(let z=0;z<3;z++){const S=.68-z*.16;i(c,d+7+z*5.99,s,f*S,6,v*S,0,k),i(c,d+10+z*5.99,s,f*S+.24,.25,v*S+.24,5,k)}i(c,d+27,s,.32,10,.32,1,k),i(c,d+32.3,s,.37,.46,.37,3,k)}else h(c,d+4,s,f*.78,v*.74)}else h(c,d,s,f,v)}for(let c=-10;c<=12;c++)for(let s=-10;s<=10;s++){const f=10.65*c+1.6*(l()-.5),v=10.65*s+1.7*(l()-.5);if(f>-81&&f<89&&v>-59&&v<60)continue;const d=Math.max(Math.abs(f-6)*.77,Math.abs(v)),y=d>79,k=y&&(c===2&&s===8||c===-10&&s===1||c===-1&&s===-9||c===9&&s===-8);if(!k&&y&&l()<.49)continue;const M=k?65:Math.floor((y?13:4)+(y?10:11)*l()**1.5)*2.81;p(f,v,6.2+3.7*l(),6.7+3.3*l(),M,k)}a.distant();const o=new wo().copy(new St);o.setAttribute("block",new zn(new Float32Array(u),4)),o.setAttribute("span",new zn(new Float32Array(b),4)),o.instanceCount=u.length/4;const w=new yt({glslVersion:M0,uniforms:{...e,roofPrint:{value:Ic()}},vertexShader:`
   in vec4 block,span;
   out vec3 P,N,local;
   flat out vec4 building;
   flat out float seed;
   void main(){
    local=position*span.xyz;
    N=normal;
    vec3 extent=local;
    if(span.w==12.){
     // True tapered planes. Use the gradient of each face for reflections.
     extent.xz*=.83-.34*position.y;
     N=normalize(vec3(normal.x,normal.y+.17*dot(abs(normal.xz),span.xz)/span.y,normal.z));
    }
    if(span.w==13.){
     float hem=.5-position.y;
     extent.y+=.047*hem*position.x;
     extent.xz+=hem*vec2(sin(block.w*67.),cos(block.w*37.))*.028;
    }
    P=extent+block.xyz;
    building=span;seed=block.w;
    // Beyond the playable district, compress only depth. Preserve all
    // projected coordinates and the parallax of near and far skylines.
    vec4 clip=projectionMatrix*viewMatrix*vec4(P,1.);
    if(clip.w>82.){
     float d=82.+39.*(1.-exp((82.-clip.w)/39.));
     clip.z=(-projectionMatrix[2][2]+projectionMatrix[3][2]/d)*clip.w;
    }
    gl_Position=clip;
   }`,fragmentShader:`
   in vec3 P,N,local;
   flat in vec4 building;
   flat in float seed;
   uniform float night,shed,time,rain,quality;
   uniform vec3 sun,sunlight;
   uniform sampler2D roofPrint;
   out vec4 color;
   float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   // Dirt has two distinct physical scales. Smooth the threshold bands
   // to about a pixel in the distance as the rider changes elevation.
   float field(vec2 p){
    vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
    return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),
               mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);
   }
   float band(float x,float a,float b,float aa){
    return smoothstep(a-aa,a+aa,x)*(1.-smoothstep(b-aa,b+aa,x));
   }
   vec3 temperature(float r){
    return r<.57?mix(vec3(1.1,.342,.095),vec3(1.,.68,.39),r*1.75):
     mix(vec3(.53,.728,.813),vec3(.16,.694,.709),smoothstep(.64,.99,r));
   }
   // Trace from an aperture on the facade to a wall in a unit room.
   // Use metre dimensions to keep the perspective fixed as a rider passes.
   float interior(vec3 V,vec2 uv,vec2 size,float r,float d){
    vec2 across=vec2(N.z,-N.x);
    vec3 ray=vec3(-dot(V.xz,across),-V.y,max(.0001,dot(V,N)))/vec3(size,2.2+r);
    vec2 exitDist=abs(step(vec2(0.),ray.xy)-uv)/max(abs(ray.xy),vec2(.00001));
    float t=min(min(exitDist.x,exitDist.y),1./ray.z);
    vec3 hit=vec3(uv,0.)+ray*t;
    float ceiling=step(.9999,hit.y),floorHit=step(hit.y,.0001);
    float wall=mix(.68+.36*hit.y,1.32,step(.9999,hit.z));
    float shade=mix(wall,.32,floorHit);
    vec2 fixture=abs(hit.xz-vec2(.5,.45));
    shade=mix(shade,.61+2.2*(1.-smoothstep(.1,.17,max(fixture.x,.6*fixture.y))),ceiling);
    // A desk with a dark monitor near the window. Their silhouettes
    // move faster than the rear wall, even during a slow drive past.
    float depth=.19+.18*r;
    vec2 nearUV=uv+ray.xy*(depth/ray.z);
    float x=abs(nearUV.x-(.21+.58*r));
    float desk=step(nearUV.y,.21)*step(x,.32);
    float screen=step(abs(nearUV.y-.367),.103)*step(x,.19)*step(.48,r);
    shade*=1.-.84*step(depth,hit.z)*max(desk,screen);
    // Partition, cupboard and picture on the back wall. Their location
    // depends on the apartment, independent of camera orientation.
    float rear=step(.9999,hit.z);
    vec2 frame=abs(hit.xy-vec2(.24+.44*r,.61));
    float cabinet=step(.76+.16*r,hit.x)*step(hit.y,.808);
    shade*=1.-rear*(.72*cabinet+.36*step(frame.x,.139)*step(frame.y,.162));
    shade*=.77+.23*smoothstep(0.,.23,min(uv.x,1.-uv.x));
    return mix(shade,1.,smoothstep(32.,82.,d));
   }
   void main(){
    vec3 V=normalize(cameraPosition-P);
    float d=distance(P,cameraPosition),a=building.w;
    float face=max(0.,dot(sun,N)),rim=pow(1.-max(0.,dot(N,V)),4.);
    float shade=.28+.72*smoothstep(-8.,min(building.y+4.,44.),P.y);
    float grit=hash(vec2(seed*917.4,1.));
    vec3 paint=mix(vec3(.114,.134,.151),vec3(.326,.235,.167),grit);
    paint=mix(paint,vec3(.058,.133,.136),.71*step(.756,seed));
    vec3 ambient=mix(vec3(.203,.308,.444),vec3(.035,.061,.102),night);
    vec3 light=ambient+sunlight*face*.218;
    vec3 lo=paint*shade*light;
    float u=local.x*N.z-local.z*N.x;
    float across=dot(abs(N.zx),building.xz);
    float frontU=u/max(.001,across)+.5;
    float frontV=local.y/building.y+.5;
    // Stable vertical surfaces use projected metres for screen filtering.
    float aa=clamp(d*.00135/max(.24,dot(V,N)),.004,.43);
    if((a<.5||a==12.)&&abs(N.y)<.5){
     bool commercial=seed<.295||a==12.;
     float width=dot(abs(sign(N.zx)),building.xz);
     float cols=max(2.,floor(width/(commercial?1.16:1.52+.31*grit)));
     vec2 v=vec2(frontU*cols,P.y/2.81);
     vec2 cell=floor(v),f=fract(v);
     float r=hash(cell+seed*135.),street=hash(vec2(seed*42.,cell.y));
     float suite=hash(vec2(floor(cell.x*.5),cell.y)+seed*57.);
     float glassT=hash(vec2(seed*79.,floor(cell.y*.25)));
     float wall=commercial?.039:(.092+.123*glassT);
     float sill=commercial?.157:.214+.17*seed;
     vec2 filterWidth=vec2(aa*cols/width,aa*.356);
     float pane=band(f.x,wall,1.-wall,filterWidth.x)*band(f.y,sill,.91,filterWidth.y);
     float rib=band(f.x,.01,.065,filterWidth.x);
     float ledge=band(f.y,.936,.998,filterWidth.y);
     float mullion=band(f.x,.476,.517,filterWidth.x)*step(.36,seed);
     float service=step(.954,street)*step(.39,seed);
     float louvre=step(.674,suite)*band(f.y,.42,.94,filterWidth.y)
      *(.34+.1*cos(f.y*86.)*(1.-smoothstep(.021,.132,aa)));
     lo*=(.77+.29*street)*(.94-.366*f.y*f.y)*(1.-.49*rib);
     // Reflect the opposing stepped skyline and hot western sky at infinity.
     vec3 R=reflect(-V,N);
     float reflected=hash(vec2(floor((R.x+R.z)*18.),seed));
     float sky=smoothstep(-.22,.44,R.y-.23*reflected);
     vec3 glass=ambient*(.045+.345*sky+.039*r)+sunlight*(.001+.005*rim);
     glass+=sunlight*pow(max(0.,dot(R,sun)),54.)*(.136+.15*r);
     // Floors close in contiguous groups. The occasional apartment or
     // machine room stays awake when the block goes dark.
     float shift=commercial?mix(.21,-.09,night)*step(.35,street):0.;
     float occupied=step(.815-.256*night+.264*shed-shift,mix(suite,r,.28)+.091*street);
     vec3 lamp=temperature(commercial?.48+.44*glassT:hash(cell+seed*84.));
     vec3 room=lamp*(.182+1.06*r*r)*(.218+1.39*night)*occupied;
     if(quality>.5&&pane*occupied>.55&&d<74.){
      vec2 start=vec2(wall,sill),span=vec2(1.-wall,.91)-start;
      room*=interior(V,clamp((f-start)/span,0.,1.),span*vec2(width/cols,2.81),hash(cell+seed),d);
     }
     room*=1.-.68*step(.69,r)*smoothstep(.46,.57,f.x);
     float beam=mix(1.,.21,band(f.y,.747,.777,filterWidth.y)*step(.58,seed));
     lo=mix(lo,(glass+room)*(.63+.37*f.y)*max(.08,1.-.79*mullion-louvre)*beam,pane);
     lo+=light*.072*ledge*(.54+.46*street);
     lo=mix(lo,paint*light*(.27+.15*cos(v.y*65.)*(1.-smoothstep(.07,.24,aa))),service);
     lo+=rim*ambient*.125;
    }else if(a==1.&&N.y==0.&&building.y>4.&&across>1.){
     // Tall service strips have rear stair landings, edge reveals and
     // slim backlit slots, unlike the broad living-room apertures.
     vec2 course=vec2(frontU,P.y/2.81);
     float riser=hash(vec2(seed+2.7,floor(course.y)));
     float cut=band(frontU,.17,.66,aa/across)*band(fract(course.y),.35,.51,aa*.35);
     lo*=.83+.15*cos(frontU*72.)*(1.-smoothstep(.052,.22,aa));
     lo=mix(lo,ambient*.16+temperature(seed)*step(.74+.17*shed,riser)*(.041+.54*night),cut);
    }else if(a>1.5&&a<2.5){
     lo=light*vec3(.195,.238,.266)*(.43+.49*step(.32,fract(P.y*8.)));
    }else if(a>2.5&&a<3.5){
     lo=vec3(6.,.17,.03)*(.27+step(.53,sin(time*2.13+seed*7.)));
    }else if(a>3.5&&a<4.5){
     lo=vec3(.043,.115,.056)*light*(.6+.61*hash(floor(P.xz*6.)));
    }else if(a>4.5&&a<5.5){
     lo=mix(vec3(.19,1.12,1.36),vec3(1.53,.44,.22),step(.57,seed))*(.62+night);
    }else if(a>5.5&&a<6.5&&N.y==0.){
     vec2 tiles=vec2(frontU*5.,(building.y-P.y)/2.781);
     vec2 cell=floor(tiles),f=fract(tiles);
     float panel=hash(cell+seed);
     float damp=field(vec2(u*5.,P.y*.32));
     lo*=.42+.39*damp+.29*panel+.26*f.y;
     float sash=step(.55,hash(vec2(cell.x,seed)+91.))*step(.22,f.y)*step(f.y,.604)*step(.13,f.x)*step(f.x,.83);
     vec3 window=ambient*.12+step(.69+.18*shed,panel)*temperature(panel*.81)*(.146+.48*night);
     lo=mix(lo,window*(1.-.71*band(f.x,.451,.512,aa)),sash);
     lo*=1.-.52*step(.97,f.x)-.24*step(.946,f.y);
    }else if(a>6.5&&a<7.5&&across>3.){
     float cols=seed>.48?6.:4.;
     float pane=frontU*cols,cell=floor(pane),fx=fract(pane);
     float r=hash(vec2(cell,seed*382.));
     float room=hash(vec2(floor(cell*.5),seed*172.));
     float edge=band(fx,.043,.957,aa)*band(frontV,.042,.951,aa*.66);
     float bars=1.-.811*band(frontV,.733,.761,aa*.66);
     float bright=step(.535-.2*night+.27*shed,room);
     vec3 glow=temperature(hash(vec2(floor(cell*.5),seed*322.)));
     glow*=bright*(.183+.87*night)*(.24+.66*room+.2*r)*(.452+.56*frontV);
     if(quality>.5&&edge*bright>.5&&d<82.){
      vec2 opening=vec2(.914,.909);
      vec2 size=opening*vec2(across/cols,building.y);
      glow*=interior(V,clamp((vec2(fx,frontV)-vec2(.043,.042))/opening,0.,1.),size,r,d);
     }
     float drape=1.-smoothstep(.0,.059,min(fx,1.-fx)-.19*r);
     float folds=.57+.43*sin(fx*49.+r*31.);
     glow*=1.-.58*drape*(.31+folds)-.31*step(.6,r)*step(frontV,.33);
     float skyline=field(vec2(frontU*7.3+V.x*3.78+V.z*2.1,seed));
     float sky=smoothstep(.206,.8,frontV*.64+.41*skyline-V.y*.73);
     vec3 glass=max(vec3(0.),glow)+ambient*(.056+.195*sky)+light*.093*rim;
     glass*=1.-.29*smoothstep(.77,1.,frontV);
     lo=mix(light*.043,glass*bars,edge);
    }else if(a>7.5&&a<8.5){
     if(across>3.&&fract(frontU*24.)>.146&&frontV>.075&&abs(frontV-.72)>.035)discard;
     lo*=.53;
    }else if(a>8.5&&a<9.5){
     vec2 p=vec2((frontU-.35)*1.69,frontV-.52);
     float radius=length(p),teeth=cos(radius*158.);
     float vent=mix(1.,.29+.113*teeth*(1.-smoothstep(.023,.094,aa)),1.-smoothstep(.34,.38,radius));
     vent+=.2*band(radius,.36,.39,aa);
     float label=band(frontU,.705,.914,aa)*band(frontV,.71,.81,aa);
     lo=mix(vec3(.41,.38,.31),vec3(.067,.183,.228),label)*light*vent;
     if(across<1.17*building.y){
      float slots=band(frontU,.23,.87,aa)*band(frontV,.18,.82,aa);
      lo=light*vec3(.355,.323,.282)*(1.-slots*(.39+.2*cos(54.*frontV)));
     }
     lo*=.776+.242*frontV;
    }else if(a>9.5&&a<10.5){
     lo=light*mix(vec3(.19,.059,.033),vec3(.37,.31,.21),step(.57,fract((P.x+P.z)*4.)));
    }else if(a==13.){
     vec3 cloth=seed>.91?vec3(.059,.182,.17):seed>.823?vec3(.53,.117,.068):
       seed>.68?vec3(.56,.449,.292):vec3(.091,.119,.163);
     float warp=frontU+.035*frontV;
     float folds=.767+.18*sin(61.*warp)+.077*sin(116.*warp);
     lo=light*cloth*folds*(.48+.52*frontV);
     lo+=.174*light*band(frontV,.087,.164,aa);
    }else if(a==14.){
     bool crossbar=across>building.y;
     vec2 q=crossbar?vec2(frontU*across,frontV):vec2(P.y,frontU);
     float strut=abs(fract(q.x*.38)-.5)*2.;
     if(N.y==0.&&q.y>.109&&q.y<.891&&abs(q.y-strut)>.086)discard;
     lo=vec3(.46,.159,.041)*light;
    }else if(a==15.){
     float fade=1.-smoothstep(.043,.206,aa);
     float fin=cos(48.*P.y);
     lo=light*mix(vec3(.046,.058,.066),paint,.36+.293*fade*fin);
     float seam=band(fract(u*.67),.03,.082,aa*.67);
     lo+=light*.117*seam;
    }else if(a==11.&&across>4.){
     vec3 ink=texture(roofPrint,vec2(frontU,1.-seed+(frontV-.5)/12.)).rgb;
     lo=ink*(.73+night*1.05)*(1.-.78*shed)+light*.044;
    }
    if(quality>.5&&d<67.&&(a==1.||a==6.||a==10.||a==9.)){
     float stain=field(vec2(P.x+P.z,P.y)*vec2(6.9,.71));
     float grime=field(vec2(P.x+P.z,P.y)*vec2(1.1,.413));
     float grain=hash(floor(P.xy*96.)+floor(P.zy*52.));
     float age=.584+.72*grime+.229*stain+.147*(grain-.5);
     lo*=mix(age,1.,smoothstep(26.,67.,d));
    }
    // Local volumetrics stop at the middle distance. Fade the outer
    // architecture by optical depth at the actual, uncompressed metre range.
    float air=.0032+.0054*rain+.0057*smoothstep(66.,184.,d);
    float mist=1.-exp(-max(0.,d-25.)*air*(1.24-.51*smoothstep(5.,57.,P.y)));
    vec3 haze=mix(vec3(.207,.347,.531)+vec3(.67,.37,.13)*pow(max(0.,dot(-V,sun)),7.),vec3(.021,.039,.084),night);
    color=vec4(mix(lo,haze,mist),1.);
   }`}),x=new Re(o,w);return x.name="Saigon · Distant wards",x.frustumCulled=!1,x.renderOrder=2,t.add(x),x}const{sin:v0,cos:G0,PI:jo,hypot:M1}=Math,Vi=[7,"e3ba88"],Ui=[9,"fff2dd"],Da=[12,"142326"],z1=[12,"ec4533"],Cs=[[7,"326669"],[7,"953832"],[7,"c6954a"],Vi,[7,"344464"]];function Oi(t){const e=new Float32Array(3*t),n=new Int8Array(4*t),u=new Uint8Array(4*t),b=new Int8Array(4*t),g=new tt,l=new St,i=new Map,a=new $e,h=new yi,r=new fe(0,1,0),m=new fe,p=new Qt,o=new fe,w=new fe,x=new fe,c=new fe;let s=0;const f=E=>Math.round(255*Math.sqrt(Math.min(1,E/1.125)));function v(E,D,U,B,C,W,H,R,Z){const[j,O,X=0]=typeof D=="string"?Vn[D]:D;g.set("#"+O);const K=f(g.r),ee=f(g.g),_=f(g.b);a.compose(x.set(U,B,C),p,c.set(W,H,R)),h.getNormalMatrix(a);const{position:G,normal:Y}=E.attributes;for(let $=0;$<E.groups.length;$++){if(!(Z&1<<$))continue;const{start:te,count:le}=E.groups[$];if(s+le>t)throw Error("Alley detail exceeds geometry budget");for(let oe=te;oe<te+le;oe++){const J=E.index.array[oe];o.fromBufferAttribute(G,J).applyMatrix4(a),w.fromBufferAttribute(Y,J).applyNormalMatrix(h);const Q=4*s;e[s*3]=o.x,e[s*3+1]=o.y,e[s*3+2]=o.z,n[Q]=Math.round(127*w.x),n[Q+1]=Math.round(127*w.y),n[Q+2]=Math.round(127*w.z),u[Q]=K,u[Q+1]=ee,u[Q+2]=_,u[Q+3]=j,b[Q]=b[Q+1]=b[Q+3]=-1,b[Q+2]=Math.round(100*X),s++}}}const d=1,y=2,k=4,M=8,z=16,S=32,q=z|S,F=63;function P(E,D,U,B,C,W,H,R=0,Z=F){p.setFromAxisAngle(m.set(1,0,0),R),v(l,E,D,U,B,C,W,H,Z)}function L(E,[D,U,B],[C,W,H],R,Z=8,j=1,O=7){const X=Z+":"+j;i.has(X)||i.set(X,new st(j,1,1,Z)),m.set(C-D,W-U,H-B);const K=m.length();p.setFromUnitVectors(r,m.normalize()),v(i.get(X),E,(C+D)/2,(W+U)/2,(H+B)/2,R,K,R,O)}const T=(E,D,U,B,C,W,H,R)=>L(E,[D,U,B],[D,U+W,B],C,H,R);function V(E,D,U,B,C){const W=(H,R,Z,j,O=18)=>L(H,[E+R,D,U],[E+R+j,D,U],B*Z,O,1,3);W("black",0,1,.012),W("brass",.011,.93,.005),W(Ui,.015,.84,.003);for(let H=-6;H<=6;H++){const R=H*.36;P(H>4?z1:Da,E+.019,D+.7*B*G0(R),U+.7*B*v0(R),.003,B*(H%2?.148:.225),B*.047,R,F^y)}P(z1,E+.022,D+B*.25*G0(C),U+B*.25*v0(C),.004,B*.8,B*.061,C),W("black",.02,.097,.006,8)}function A(E,D,U,B,C,W,H){const R=Math.atan((C-U)/(B-D));p.setFromAxisAngle(m.set(0,0,1),R),v(l,E,(D+B)/2+.005*v0(R),(U+C)/2-.005*G0(R),W,M1(B-D,C-U),.01,H,k)}function I(E,D,U,B,C,W,H,R){p.setFromAxisAngle(r,Math.atan2(B-D,C-U)),v(l,E,(D+B)/2,(W+H)/2,(U+C)/2,.008,H-W,M1(B-D,C-U),R)}function N(E){const D=new wt;return D.userData.spans=E,D.setAttribute("position",new it(e.slice(0,3*s),3)),D.setAttribute("normal",new it(n.slice(0,4*s),4,!0)),D.setAttribute("tint",new it(u.slice(0,4*s),4)),D.setAttribute("params",new it(b.slice(0,4*s),4)),D.computeBoundingBox(),D.computeBoundingSphere(),D}return{box:P,pipe:L,up:T,dial:V,fold:I,slope:A,east:d,west:y,topFace:k,underside:M,south:z,north:S,ends:q,all:F,finish:N,get end(){return s}}}function Rc(){const t=Oi(32768),{box:e,pipe:n,up:u,dial:b,slope:g,east:l,west:i,topFace:a,underside:h,south:r,north:m,ends:p,all:o,finish:w}=t;for(let T=0;T<4;T++){const V=-13.622+8.847*T,A=15.295;e("rust",A-.091,1.903,V,.214,.022,.378),e("black",A,1.692,V,.009,.335,.276),e(T%2?"cream":"bluePaint",A+.006,1.692,V,.009,.324,.264),b(A+.01,1.736,V,.096,[.45,-1.27,1.52,-.52][T]),e("black",A+.012,1.588,V,.008,.064,.191);for(let I=-2;I<=2;I++)e(I===2?z1:"ivory",A+.017,1.588,V+.032*I,.004,.038,.023),e("black",A+.02,1.59+.006*v0(I*4+T),V+.032*I,.003,.005,.014);for(const I of[-1,1])n("metal",[A-.019,1.522,V+I*.142],[A-.019,1.599,V+I*.142],.013),e("metal",A+.003,1.47,V+I*.079,.011,.036,.077),n("black",[A-.087,1.416,V+I*.051],[A-.087,1.365,V+I*.051],.026,6),n(I===1?"copper":"rubber",[A-.087,1.371,V+I*.051],[A-.165,1.26,V+I*.038],.011,5);u("metal",15.097,1.236,V,.1,.037,10),u("metal",15.097,1.986,V,.1,.037,10)}for(const T of[-12.29,-6.3,-1.127,4.186,13.033]){n("metal",[15.683,2.742,T-1.698],[15.683,2.742,T+1.698],.021,8);for(let A=-5;A<=5;A++){const I=T+.306*A,N=(A+5)%3?"maroon":Vi,E=.012*v0(A+T),D=A===5?r:A===-5?m:0;e(N,15.683+.018,2.673+E,I,.015,.16-2*E,.306,0,l|i|D);for(const U of[-1,1]){const B=.027+E,C=U*Math.atan2(B,.152),W=M1(.152,B);e(N,15.683+.018,2.595+E*2-B*.5,I+U*.076,.015,.075,W,C,l|i|h|(U*A===5?D:0)),e("linen",15.683+.027,2.563+E*2-B*.5,I+U*.076,.004,.01,W,C,l)}}}const x=1.2445,c=14.708,s=5.324;e("rubber",c,x+.014,s,.229,.028,.307),e("green",c,x+.049,s,.212,.049,.284),e("green",c,x+.133,s,.158,.174,.158),n("paint",[c-.083,x+.182,s],[c+.081,x+.182,s],.129,20),b(c+.08,x+.182,s,.12,-2.14),u("brass",c,x+.301,s,.03,.031),u("metal",c,x+.33,s,.084,.051,18,1.64),u("black",c,x+.38,s,.129,.002,18),u("metal",c,x+.382,s,.112,.001,18);for(let T=0;T<3;T++){const V=13.428+.206*T,A=14.708-.038*G0(T*2);u(Ui,A,x,V,.084,.013,12),u("cream",A,x+.013,V,.045,.077,12,.91),u("oil",A,x+.09,V,.037,.02,12),u("metal",A,x+.11,V,.065,.006,14),u(T===2?"copper":"metal",A,x+.116,V,.048,.063,14),u("brass",A,x+.179,V,.054,.008,14),u("black",A,x+.187,V,.017,.014),e("metal",A+.066,x+.162,V,.048,.008,.022)}for(const T of[-1,1]){for(let V=0;V<5;V++){const A=-1.127+T*(.789+.024*v0(9*V)),I=14.681+.011*G0(V);e(Cs[V],I,x+.03+.06*V,A,.283,.06,.522),e("navy",I+.141,x+.032+.06*V,A,.004,.009,.479),e("linen",I+.145,x+.03+.06*V,A+.138*T,.005,.06,.033)}for(let V=0;V<3;V++){const A=14.695+.041*v0(V*4),I=-1.127+T*(.114+V*.134);u("wood",A,x,I,.027,.181,8),u(Cs[T+1+V],A,x+.006,I,.056,.129+.017*V,10,.74)}}for(const[T,V]of[[-10,"bluePaint"],[0,"maroon"],[10,"cream"]]){const A=T===0?.59:1,I=T+(T===0?2.452:2.216),N=(D,U,B,C,W,H,R=0)=>e(D,U,B,I+R*A,C,W,H*A,0,o^l);N("rust",19.973,1.745,.064,.473,.358),N("black",19.929,1.746,.047,.443,.324),N(V,19.891,1.746,.046,.438,.307),N("metal",19.925,1.989,.15,.022,.389),N("black",19.863,1.851,.014,.141,.256);for(let D=-2;D<=2;D++)N("metal",19.854,1.851+.026*D,.008,.009,.216);for(let D=0;D<3;D++){const U=1.705-.067*D,B=I-.092*A;n("brass",[19.872,U,B],[19.847,U,B],.026,6,1,3),n("ivory",[19.848,U,B],[19.838,U,B],.017,6,1,3),N("midnight",19.861,U,.018,.052,.179,.035),N("paper",19.851,U,.005,.04,.161,.035),N("black",19.847,U,.004,.006,.087+.019*D,.051-.006*D)}const E=T===-10?2.326:2.714;n("metal",[19.959,1.992,I],[19.959,E-.07,I],.018,6),n("metal",[19.959,E-.079,I],[19.959,E+.005,I-.078],.018,6),n("metal",[19.959,E,I-.069],[19.959,E,T+1.836],.018,6);for(const D of[2.06,E-.138])e("rust",19.973,D,I,.079,.03,.061)}const f=t.end,v=[11,"aaa999",.67],d=[4,"756b62",.58],y=[1,"817e76"],k=[1,"9d9a95"],M=[1,"999386"],z=[12,"c3975e",.41],S=l|i|a;for(const T of[!1,!0]){const V=T?15.694:18.636,A=T?1:-1;for(let I=0;I<(T?30:27);I++){const N=I-14.5,E=I%7===3?M:"stone",D=I===0&&T?-14.92:N-.499,U=N+.499;g("ash",V+A*.094,.009,V+A*.137,0,(D+U)/2,U-D);const B=(C,W)=>{g(E,V-A*.101,.0315,V-A*.076,.006,C,W),g(I%5?k:y,V-A*.076,.006,V+A*.071,.0025,C,W),g(y,V+A*.071,.0025,V+A*.094,.009,C,W)};if(I%3!==1){B((D+U)/2,U-D);continue}for(const C of[-1,1])B(N+C*.408,.182),e(I%4?"metal":d,V+C*.083,.013,N,.022,.026,.634,0,S|p),e(d,V,.012,N+C*.289,.144,.024,.055,0,a|p),e(v,V-C*.039,.0249,N+C*.289,.039,.002,.012,0,a)}}const q=t.end;for(const T of[-6.6,-3.4,3.4,6.6]){const V=T<0?"bluePaint":"green";e("rust",19.907,1.439,T,.183,.038,1.673,0,o^l),e(v,19.822,1.435,T,.022,.041,1.689,0,o^l),e(d,19.909,2.682,T,.18,.047,1.67,0,o^l),e(V,19.824,2.662,T,.026,.069,1.69,0,o^l);for(const A of[-1,1]){const I=T+A*.688;e("rust",19.85,1.495,I,.066,.083,.052,0,o^h),e(v,19.833,1.527,I,.024,.137,.021,0,o^h),n("brass",[19.827,1.492,I],[19.812,1.492,I],.013,6,1,3)}}const F=t.end;for(const T of[-10,0,10]){e(d,19.929,.026,T,.115,.004,3.55,0,a|l|i|p);for(const V of[-1,1]){e(v,19.929+V*.039,.0289,T,.015,.002,3.55,0,a);const A=T+V*1.844;e("black",19.86,1.483,A+V*.084,.063,2.915,.031,0,o^l),e(v,19.84,1.483,A+V*.099,.033,2.915,.017,0,o^l),e(d,19.866,.223,A+V*.13,.095,.396,.046,0,o^l),e(T===0?"copper":z,19.837,.461,A+V*.12,.052,.08,.065,0,o^l);for(const I of[.078,.376])n("metal",[19.83,I,A+V*.13],[19.812,I,A+V*.13],.016,6,1,3)}}const P=t.end;for(const T of[-14.809,-5.191,-4.809,4.809,5.191])e("concrete",19.912,3.879,T,.169,.512,.192,0,i|p),e("stone",19.907,3.628,T,.188,.074,.221,0,o^l),e("stone",19.784,4.081,T,.432,.109,.231,0,i|h|p),e(d,19.821,3.747,T,.018,.149,.156,0,o^l),e(d,19.64,4.018,T,.135,.018,.156,0,o^a),n("rust",[19.854,3.705,T],[19.608,4.041,T],.042,6,1,1);const L=[11,"bcb192",.75];e("midnight",19.923,2.222,5,.154,.424,.141),e("paint",19.835,2.222,5,.024,.401,.135);for(let T=-1;T<=1;T++)e(Da,19.82,2.286+T*.034,5,.007,.012,.093);for(const T of[-1,1]){const V=5+T*.033;n(T>0?"copper":"metal",[19.917,1.416,V],[19.917,2.015,V],.023,8,1,1),n(T>0?"copper":"metal",[19.917,2.432,V],[19.917,4.14,V],.023,8,1,1)}for(const T of[1.566,1.924,2.514,3.128,3.79,4.118])e("rubber",19.969,T,5,.062,.046,.124,0,o^l),e(L,19.913,T,5,.056,.026,.132,0,o^l);return w({fittingsEnd:f,drainsEnd:q,windowsEnd:F,doorsEnd:P})}function qc(){const t=Oi(18e3),{box:e,pipe:n,dial:u,fold:b,east:g,west:l,topFace:i,underside:a,south:h,north:r,ends:m,all:p,finish:o}=t,w=[4,"705b49",.51],x=[12,"5e9291",.38],c=[11,"b2b7ac",.72],s=[12,"296967",.17],f=[12,"ec3924",.23],v=[11,"edb959",.64],d=2*jo;e("stone",14.355,.644,7.1,.035,1.242,2.514,0,g|m);for(let A=0;A<12;A++){const I=5.954+A*.209;for(let N=0;N<5;N++){const E=[s,s,[12,"527e70",.1],[12,"3f6c65",.12]][(A*7+N*5+A*N)%4];e(E,14.377,.132+N*.207,I,.012,.203,.205,0,g|i)}e(Da,14.377,1.162,I,.012,.198,.205,0,g),e(A%3?"cream":v,14.384,1.162,I,.003,.134,.134,jo*.25,g);for(const N of[0,jo*.25])e(s,14.386+N*.001,1.162,I,.002,.089,.089,N,g);e("yellow",14.389,1.162,I,.002,.026,.026,jo*.25,g)}for(const A of[.067,1.275])e(s,14.37,A,7.1,.066,.062,2.523,0,p^l),e(v,14.405,A,7.1,.006,.008,2.511,0,g);const y=t.end;function k(A,I,N,E){const D=(U,B,C,W,H=10,R=1)=>n(U,[A,B,I],[A,C,I],W,H,1,R);D(E,.024,3.078,N);for(const U of[.034,1.056,2.458,2.996]){const B=N+.011;e(w,(14.343+A-N)/2,U+.035,I,A-N-14.34,.066,2*B+.043,0,p^l),D("metal",U,U+.067,B,10,7),D("brass",U+.02,U+.039,B+.003)}n(E,[A,3.061,I],[A-.057,3.118,I],N,10,1,7),n(E,[A-.047,3.118,I],[14.334,3.118,I],N,10,1,5)}k(14.452,7.92,.052,x),k(14.428,7.61,.02,"copper"),k(14.424,8.246,.016,"brass");for(const A of[.467,1.623,2.772])e("rust",14.412,A,7.408,.168,.064,.16,0,p^l);for(const A of[1.506,1.866])n("metal",[14.452,A-.03,7.92],[14.452,A+.03,7.92],.091,12),n(w,[14.452,A-.006,7.92],[14.452,A+.006,7.92],.096,12,1,1);function M(A,I,N,E){n("metal",[A-.123,I,N],[A-.056,I,N],.089,12,1,3),n(v,[A-.062,I,N],[A-.021,I,N],.057,8,1,3),n("brass",[A-.031,I,N],[A+.028,I,N],.035,6,1,3);const D=U=>[A,I+E*v0(U),N+E*G0(U)];for(let U=0;U<24;U++)n(f,D(U*d/24-.014),D((U+1)*d/24+.014),.019,5,1,1),U%4||n(f,[A,I,N],D(U*d/24),.017,5,1,1)}M(14.55,1.683,7.92,.211),n("metal",[14.452,2.178,7.92],[14.51,2.178,7.92],.148,16,1,3),u(14.511,2.178,7.92,.137,.68),e("metal",14.352,2.031,6.782,.031,.628,.614,0,p^l),e(x,14.397,2.018,6.782,.081,.579,.582,0,p^l);for(let A=-3;A<=3;A++)e(Da,14.438,2.106+A*.034,6.782,.011,.018,.436,0,g),e("metal",14.447,2.119+A*.034,6.782,.029,.009,.449,0,g|a);for(const A of[-.188,0,.188]){const I=6.782+A;e("black",14.448,1.84,I,.024,.082,.154,0,p^l),e(A===0?"yellow":"ivory",14.465,1.842,I,.013,.058,.123,0,p^l),n("copper",[14.413,1.736,I],[14.413,1.463,I],.015,6,1,1),n("metal",[14.413,1.476,I],[14.335,1.432,I],.019,6,1,1)}const z=t.end;for(const A of[8.439,11.561]){const I=A<10?-1:1;e("navy",14.435,1.448,A,.024,2.85,.108,0,p^l),e(c,14.453,1.451,A+I*.033,.018,2.851,.028,0,p^l);for(const N of[.17,1.31,2.691]){e(w,14.46,N,A,.015,.2,.1,0,p^l);for(const E of[-1,1])n(c,[14.461,N+E*.071,A],[14.475,N+E*.071,A],.012,6,1,3)}for(let N=0;N<6;N++)e("mustard",14.461,.373+N*.14,A,.004,.044,.088,I*.49,g|h)}const S=t.end,q=[7,"c53f2a"],F=[7,"a93325"],P=[7,"f3d69c"];n("brass",[19.744,2.869,8.18],[19.744,2.869,11.82],.019,9);for(const A of[8.246,9.94,11.754])n("metal",[19.737,2.869,A],[19.838,2.869,A],.019,6,1,1),e("metal",19.838,2.904,A,.045,.092,.053);for(let A=-3;A<=3;A++){const I=10+A*.48,N=.422+.067*G0(A*9),E=A%3?q:F;for(const B of[-1,1])e(w,19.748,2.853,I+.149*B,.053,.073,.055);const D=[19.744,19.769,19.752,19.729,19.729,19.752,19.769,19.744];for(let B=0;B<7;B++){const C=I-.231+B*.066,W=C+.066,H=2.854-N,R=g|l|(B===0?r:B===6?h:0),Z=(j,O,X,K)=>b(j,D[B],C,D[B+1],W,O,X,K);Z(E,H+.032,2.854,R),Z(P,H+.019,H+.032,R),Z(E,H,H+.019,R|a)}const U=2.85-N*.497;e(P,19.723,U,I,.004,.224,.057,0,p^g),e(E,19.72,U,I,.003,.211,.046,0,l);for(let B=-2;B<=2;B++)e(P,19.717,U+B*.038,I,.004,.021,.02,jo*.25,l)}const L=t.end,T=19.888,V=7.941;n("copper",[T,.024,V],[T,1.323,V],.043,10,1,1),n("copper",[T,1.443,V],[T,2.974,V],.043,10,1,1);for(const A of[1.309,1.42])n("brass",[T,A,V],[T,A+.037,V],.048,10);for(const A of[.18,.77,1.223,1.953,2.34,2.91]){n("metal",[T,A,V],[T,A+.068,V],.049,10);const I=A<1.3?19.938:20;e(w,(19.93+I)/2,A+.032,V,I-19.929,.056,.159,0,p^g)}return n("rust",[T,2.962,V],[19.938,3.032,V],.044),n("rust",[19.934,3.028,V],[20.001,3.028,V],.05,8,1,1),o({tileEnd:y,plantEnd:z,wardEnd:S,curtainEnd:L})}function Nc(){const t=[],e=[],n=[],u=[];let b=1,g=0,l=0;const i=new Map;function a(c,s,f,v,d,y,k){let M=i.get(c);M||(M=new tt("#"+c).toArray().map(F=>Math.round(255*Math.sqrt(F/1.125))),i.set(c,M));const z=new fe(...d).sub(new fe(...v)),S=new fe(...k).sub(new fe(...v)),q=z.cross(S).normalize().multiplyScalar(127);for(const[F,P,L]of[v,d,y,v,y,k])t.push(g+b*F,P,l+b*L),e.push(Math.round(b*q.x),Math.round(q.y),Math.round(b*q.z),0),n.push(...M,f>.4?11:9),u.push(-1,-s,Math.round(f*100),-1)}const h="242d36",r="98a4ae",m="070c11",p="e2d7bc";function o(c,s,f,v,d,y,k=4,M=.13){const z=s-d/2,S=s+d/2,q=f-y/2,F=f+y/2;a(c,k,M,[z,q,v],[S,q,v],[S,F,v],[z,F,v])}function w(c,s,f){const v=(s+(f-1)*.5-6.5)*.032,d=.313+c*.032,y=.0158*f-.002,k=.013,M=c===0&&s===0?.826:.819,z=c===0&&s===0?"ec6631":s===13&&c===2?"3f7a7c":c===3?"344451":"1c252d",S=[[-1,1],[1,1],[1,-1],[-1,-1]],q=S.map(([P,L])=>[v+P*(y-.0025),M+.005,d+L*(k-.002)]),F=S.map(([P,L])=>[v+P*y,.8157,d+L*k]);a(z,4,.05,...q);for(let P=0;P<4;P++){const L=(P+1)%4;a(z,4,.05,F[P],F[L],q[L],q[P])}if(f===1){const P=M+.0052,L=v-.008,T=L+.004+s%3*.001;a(p,4,0,[L,P,d-.004],[T,P,d-.004],[T,P,d-.006],[L,P,d-.006])}}for(b of[1,-1]){l=10-b*3.937;for(g of[21.48,23.14,24.8,26.46]){for(let s=0;s<4;s++)for(let f=0;f<14;){const v=s===3&&f===4?6:1;w(s,f,v),f+=v}for(const s of[-1,1])o(h,s*.459,1.214,.012,.018,.55),o(r,s*.45,1.214,.013,.0016,.537,3,.78),o(h,0,1.214+s*.265,.012,.908,.019);o("111820",0,.933,.004,.722,.021);for(let s=0;s<40;s++)o("59616b",-.344+.008*s,.933,.0045,.002,.009,3,.62);for(let s=0;s<5;s++)o("77828b",.22+.027*s,.933,.0045,.015,.004,3,.6);const c=.592;for(const s of[-1,1]){o(h,c+s*.095,1.08,.137,.014,.558),o(r,c+s*.102,1.08,.1375,.002,.555,3,.72);for(const f of[.817,1.059,1.344])o(r,c+s*.095,f,.138,.008,.008,3,.79),o(m,c+s*.095,f,.1384,.004,.002)}o(m,c,1.304,.137,.159,.071);for(let s=0;s<13;s++)o(r,c-.07+s*.007,1.306,.138,.002,.045,3,.71);for(const s of[1.293,1.313])o(r,c+.047,s,.138,.046,.014,3,.75),o(m,c+.047,s,.139,.041,.01),o("bd6233",c+.047,s,.14,.034,.003);for(const s of[0,1]){const f=.952+s*.211,v=d=>[c+.0725*Math.cos(d*Math.PI/12),f+.0725*Math.sin(d*Math.PI/12),.161];for(let d=0;d<24;d+=2)a(m,6+s,.05,[c,f,.161],v(d),v(d+1),v(d+2))}}}const x=new wt;return x.setAttribute("position",new Ke(t,3)),x.setAttribute("normal",new w0(e,4,!0)),x.setAttribute("tint",new W0(n,4)),x.setAttribute("params",new w0(u,4)),x.computeBoundingBox(),x.computeBoundingSphere(),x}const Bc=`// Projected solid angle of the nearest display in each row. The partitions
// stop cross-seat spill. Match active area, height and pitch in world/club.
#define DESK_LIGHT
vec3 deskLight(vec3 p, bool outer, out vec3 L){
 float side=p.z<10.?1.:-1.;
 vec2 pitch=outer?vec2(21.48,1.66):vec2(22.16,1.16);
 float seat=clamp(floor((p.x-pitch.x)/pitch.y+.5),0.,3.);
 vec3 center=vec3(pitch.x+seat*pitch.y,outer?1.214:1.375,10.-side*(outer?3.924:.198));
 vec3 d=center-p;
 float r2=max(.0001,dot(d,d));
 L=d*inversesqrt(r2);
 float face=max((outer?-side:side)*L.z,0.);
 float edge=1.-smoothstep(.48,.61,abs(d.x)/pitch.y);
 float area=outer?.45:.626;
 float angle=face*edge*area/(3.14159*r2+area);
 vec3 white=outer?vec3(.37,.74,1.):vec3(.29,.91,1.);
 return white*angle*(1.-.55*shed)*(1.-smoothstep(1.1,3.2,r2));
}
bool atDesk(vec3 p){
 return p.x>20.65&&p.x<27.34&&p.z>5.96&&p.z<14.04&&p.y>.74&&p.y<2.1;
}

`,Dc=`// Physical display overlay on existing program canvases. The dielectric
// cover and the driven matrix are separate so black pixels still reflect.
vec3 displayGlass(vec3 code,vec2 uv,vec3 P,vec3 N,vec3 center,vec3 irradiance,vec2 footprint){
 vec3 V=normalize(cameraPosition-P);
 float nv=clamp(dot(N,V),0.,1.);
 float f=.028+.972*pow(1.-nv,5.);
 vec2 dist=min(uv,1.-uv);
 float gasket=1.-smoothstep(.0,.018,min(dist.x,dist.y));
 float mask=1.-smoothstep(.24,.49,footprint.y*348.);
 float scan=.96+.04*cos(uv.y*2186.548);
 float drive=1.28*feeder(P)*(1.-.55*shed);
 if(center.x>20.&&center.z< -5.)drive*=supply;
 vec3 lit=pow(code,vec3(2.34))*drive*(1.-.46*gasket)*mix(1.,scan,mask);
 vec3 R=reflect(-V,N);
 vec3 gloss=irradiance*.24;
 // Intersect the reflected ray with the opposing bench. Both fluorescent
 // rails and the blue screen row have real positions in world/club.js.
 if(quality>.5&&center.z>5.9&&center.z<14.1&&center.x>20.&&center.x<28.&&abs(R.z)>.04){
  float side=sign(R.z);
  float t=(10.+side*3.937-P.z)/R.z;
  vec2 hit=P.xy+t*R.xy;
  float blur=.014+.037*abs(t);
  float delta=abs(mod(hit.x-21.48+.83,1.66)-.83);
  vec2 edge=vec2(delta,abs(hit.y-1.214))-vec2(.445,.253);
  float panel=1.-smoothstep(-blur,blur,max(edge.x,edge.y));
  vec2 rail=P.xy+(10.+side*4.298-P.z)*R.xy/R.z;
  float strip=exp(-pow(abs(rail.y-2.109)/blur,2.))*.033/blur;
  if(t>0.&&abs(hit.x-24.)<3.28)
   gloss+=vec3(.36,.79,1.)*(.66*panel+6.*strip)*drive;
 }
 return lit*(1.-f)+gloss*f;
}
`,Cc={alloy:[11,"cad3c7",.69],ink:[9,"0e151b"],cable:[9,"168fbd"],shell:[12,"738a91",.32],fiber:[9,"fca43a"],cold:[12,"1b6683",.1]};function Ec([t,e,n=0,u=0]){return[...new tt("#"+e).toArray().map(g=>Math.round(255*Math.sqrt(g/1.125))),t,Math.round(100*n),-1-u]}const Vc=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],Uc={a:[0,.04,.04,.008],g:[0,0,.04,.008],d:[0,-.04,.04,.008],b:[.02,.02,.008,.032],c:[.02,-.02,.008,.032],e:[-.02,-.02,.008,.032],f:[-.02,.02,.008,.032]};function Oc(){const e=new Float32Array(189e3),n=new Int8Array(4*63e3),u=new Uint8Array(4*63e3),b=new Int8Array(4*63e3),g={};let l=0,i=0,a=0,h=1;function r(c,s,f,v,d){const y=f[0]-s[0],k=f[1]-s[1],M=(f[2]-s[2])*h,z=v[0]-s[0],S=v[1]-s[1],q=(v[2]-s[2])*h,F=k*q-M*S,P=M*z-y*q,L=y*S-k*z,T=127/Math.sqrt(F*F+P*P+L*L),V=g[c]??(g[c]=Ec(Cc[c]||Vn[c]));for(const A of[s,f,v,s,v,d]){const I=l*3,N=l++*4;e[I]=i+A[0],e[I+1]=A[1],e[I+2]=a+A[2]*h,n[N]=Math.round(F*T),n[N+1]=Math.round(P*T),n[N+2]=Math.round(L*T),u[N]=V[0],u[N+1]=V[1],u[N+2]=V[2],u[N+3]=V[3],b[N]=-1,b[N+1]=c==="alloy"?-3:c==="shell"?-4:c==="cable"||c==="fiber"?-5:-1,b[N+2]=V[4],b[N+3]=V[5]}}function m(c,s,f,v,d,y,k=0){const M=[s-d/2,f-y/2,v],z=[s+d/2,f-y/2,v],S=[z[0],f+y/2,v],q=[M[0],S[1],v];if(r(c,M,z,S,q),!k)return;const F=v-k,P=[M[0],M[1],F],L=[z[0],z[1],F],T=[S[0],S[1],F],V=[q[0],q[1],F];r(c,M,P,L,z),r(c,z,L,T,S),r(c,S,T,V,q),r(c,q,V,P,M)}function p(c,s,f,v,d,y){let k;for(let M=0;M<=6;M++){const z=Math.PI*M/6,S=Math.cos(z),q=Math.sin(z),F=[];for(let P=0;P<5;P++){const L=P*Math.PI*.4,T=y+v*Math.cos(L);F.push([s+v*Math.sin(L),f+S*T,d+q*T])}if(k)for(let P=0;P<5;P++){const L=(P+1)%5;r(c,k[P],k[L],F[L],F[P])}k=F}}function o(c){for(const v of[.083,.135,.17]){let d,y;for(let k=0;k<=20;k++){const M=Math.PI*k/10,z=Math.cos(M),S=Math.sin(M),q=[z*v,2.524+S*v,.082],F=[z*(v+.005),2.524+S*(v+.005),.082];k&&r("alloy",d,y,F,q),d=q,y=F}}for(const v of[-1,1])m("metal",v*.06,2.524,.086,.007,.38,.006),m("black",v*.06,2.524-.187,.087,.022,.032,.094),m("black",v*.06,2.524+.187,.087,.022,.032,.094);m("midnight",-.286,2.524,.015,.154,.154,.029);for(let v=0;v<2;v++){const d=-.286+h*(v-.5)*.063;for(const y of Vc[v?c%10:Math.floor(c/10)]){const[k,M,z,S]=Uc[y];m("ivory",d+h*k,2.524+M,.017,z,S)}}const f=.281;m("black",f,2.524,.017,.124,.144,.034);for(let v=0;v<5;v++)m(v===4?"mustard":"alloy",f,2.524-.046+.023*v,.019,.072,.009)}function w(c,s){const f=.282+c*.173;for(let M=0;M<6;M++){const z=f-.042+.016*M;for(const S of[-.254,-.039])r(M===5?"alloy":"shell",[S-.101,z,.051],[S+.101,z,.051],[S+.101,z+.008,.066],[S-.101,z+.008,.066])}m("metal",-.146,f,.069,.012,.106,.018),m("alloy",.101,f,.079,.011,.112,.041),m("ink",.241,f+.046,.042,.21,.026,.003);const v=(s*17+c*31)%61+2;for(let M=0;M<6;M++)m(v&1<<M?"paper":"shell",.155+.025*M,f+.046,.0424,M%2?.009:.017,.018);m(c%4===0?"orange":"cream",.318,f+.046,.0424,.033,.018);const d=c%2===1,y=.1685+.049*((c>>1)%4),k=(s+(c>>1))%3===0?"fiber":"cable";m("black",y,f-.045,.055,.054,.045,.016),m("alloy",y,f-.045,.068,.032,.029,.014),m(k,y,f-.045,.096,.019,.019,.029),d&&p(k,y,f-.045-.0865,.006,.095,.0865)}for(const c of[-1,1]){a=-10+c*2.758,h=-c;for(let s=0;s<5;s++){i=21.43+1.11*s;const f=s+1+(c===1?5:0);o(f);for(let v=0;v<12;v++)w(v,f);for(const v of[-.47,.47])m("shell",v,1.454,.021,.021,2.714,.036);m("black",0,.129,.031,.751,.104,.051);for(let v=0;v<12;v++)m("metal",-.318+v*.057,.129,.034,.03,.052)}}if(l>63e3)throw Error("Edge cabinet triangle budget exceeded");const x=new wt;return x.setAttribute("position",new it(e.subarray(0,3*l),3)),x.setAttribute("normal",new it(n.subarray(0,4*l),4,!0)),x.setAttribute("tint",new it(u.subarray(0,4*l),4)),x.setAttribute("params",new it(b.subarray(0,4*l),4)),x.computeBoundingBox(),x.computeBoundingSphere(),x}const Es=[1,.86,.73],Vs=[1,13/16,.73];function Hc(){let t=Es,e=0,n=0,u=0,b=0,g=0,l=.6,i=9,a=0;function h(r){n=u=b=g=0,l=r}return{reset(r=!1){return t=r?Vs:Es,e=r?1:0,i=9,a=0,h(.6),t[e]},step(r,m){return m?(!(r>0)||r>.12||(a=Math.max(0,a-r),l>0?l-=r:(n+=r,g++,u+=r>.019,b+=r<.018,n>=1.15&&g>=18&&(u>g*(t===Vs?.045:.08)&&u>=3&&e<2?(a>0&&(i=Math.min(36,i*1.5)),e++,a=0,h(1.35)):e&&b>g*.97&&n>=i?(e--,a=5,h(2)):(b<=g*.97||!e)&&h(0)))),t[e]):(this.reset(),1)}}}const ca=96,Lo=4,Rn=Math.sqrt(54)+.001;function Gc({lights:t,events:e}){if(t.length>ca)throw Error("Practical light budget exceeded");const n=new Float32Array(4*ca),u=new Float32Array(3*ca),b=new Float32Array(4*ca/Lo),g=new Uint32Array(16384*4);let l=0;function i(){const P=L=>Math.max(0,Math.min(127,Math.floor(L/3)));g.fill(0);for(let L=0;L<t.length;L++){const T=n[4*L]+132,V=n[4*L+2]+96,A=P(T-Rn),I=P(T+Rn),N=P(V-Rn),E=P(V+Rn);for(let D=N;D<=E;D++)for(let U=A;U<=I;U++){const B=Math.max(U===0?-1/0:3*U-T,U===127?-1/0:T-3*(U+1),0),C=Math.max(D===0?-1/0:3*D-V,D===127?-1/0:V-3*(D+1),0);B*B+C*C<=Rn*Rn&&(g[4*(D*128+U)+(L>>5)]|=1<<(L&31))}}l++}const a=t.slice(),h=Uint8Array.from(t,(P,L)=>L),r=new Uint8Array(t.length);function m(P,L,T=0,V=1){n[4*P]=L[0],n[4*P+1]=L[1],n[4*P+2]=L[2],n[4*P+3]=L[6],u[3*P]=(L[3]+T*.86)*V,u[3*P+1]=L[4]*(1-T*.89)*V,u[3*P+2]=L[5]*(1-T*.98)*V}function p(P,L){let T=1/0,V=-1/0,A=1/0,I=-1/0;for(let D=P;D<L;D++){const[U,,B]=a[h[D]];T=Math.min(U,T),V=Math.max(U,V),A=Math.min(B,A),I=Math.max(B,I)}if(L-P<=Lo){const D=P/Lo*4;b[D]=T-Rn,b[D+1]=A-Rn,b[D+2]=V+Rn,b[D+3]=I+Rn;for(let U=P;U<L;U++){const B=h[U];r[B]=U,m(U,a[B])}return}const N=V-T>I-A?0:2;h.subarray(P,L).sort((D,U)=>a[D][N]-a[U][N]||D-U);const E=P+Lo*Math.ceil((L-P)/(2*Lo));p(P,E),p(E,L)}const o=e.filter(P=>P[0]==="courtLight").map(P=>P.slice(1)),w=e.filter(P=>P[0]==="highCourtLight").map(P=>P.slice(1));let x=!1;const c=e.filter(P=>P[0]==="careLight").map(P=>P.slice(1)),s=t.map((P,L)=>P[0]>30?L:-1).filter(P=>P>=0),f=s.slice(o.length).sort((P,L)=>t[L][0]-t[P][0]);if(s.length<Math.max(o.length,w.length)+c.length)throw Error("Missing replacement light slots");const v=e.filter(P=>P[0]==="streetLamp").map(P=>P.slice(1)),d=t.map((P,L)=>P[0]<2?L:-1).filter(P=>P>=0).sort((P,L)=>t[P][0]-t[L][0]);if(d.length<v.length)throw Error("Missing street light slots");let y=1,k=!1,M=!1;const z=e.filter(P=>P[0]==="metroLight").map(P=>P.slice(1));if(z.length>t.length)throw Error("Metro fixture budget exceeded");let S=!1;function q(){p(0,t.length),i()}q();function F({x:P,y:L=0,z:T},V,A,I,N=0){if(T>180&&z.length){if(!S){S=!0;for(let W=0;W<z.length;W++)a[W]=z[W];q()}return}if(S){S=!1;for(let W=0;W<z.length;W++)a[W]=t[W];k=!(P<1&&T>19)}const E=P<1&&T>19,D=E&&L>5.5&&L<17&&P>=-30&&P<-7.6&&T>27.5&&T<44.5,U=Math.max(0,Math.min(1,(24-P)/5,(P+2)/6,(T+14)/6,(20-T)/6)),B=U>0;let C=E!==k||B!==M||D!==x;if(C){k=E,M=B,x=D;for(let W=0;W<Math.max(o.length,w.length);W++)a[s[W]]=E&&(D?w[W]:o[W])||t[s[W]];c.forEach((W,H)=>{a[f[H]]=B?W:t[f[H]]})}for(let W=0;W<v.length;W++){const H=v[W],R=d[W],Z=N>0&&P>H[0]-14?H:t[R];a[R]!==Z&&(C=!0,a[R]=Z)}C&&q();for(let W=0;W<v.length;W++){const H=v[W],R=d[W];a[R]===H&&m(r[R],H,0,N*Math.min(1,(P-H[0]+14)/6))}y+=((V.voice===!1?0:1)-y)*(I?1:1-Math.exp(-A*9)),B&&c.forEach((W,H)=>m(r[f[H]],W,H===1?1-y:0,U))}return{positions:n,power:u,bounds:b,cells:g,get revision(){return l},update:F}}const Hi=new Set(["number1","number2","number3","number4","number5","number6","damp","stain","club-club","market-menu","market-sen","work-smr","work-micro","work-pv","work-turbine"]),_c=new Set([...Hi,"mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),Wc=(t,e)=>"./prints/"+t+"-"+e+".webp";function $c(t,e=640){const n=document.createElement("canvas");n.width=Math.min(640,Math.max(256,e)),n.height=Math.round(n.width*252/640);const u=n.getContext("2d");n.width!==640&&u.scale(n.width/640,n.height/252);let b;function g(l,{state:i}={}){var s;const a=t.startsWith("run-copper"),h=t==="run-spur"||t==="run-back",r=i!=null&&i.relays?e2(i):"house",m=t.slice(-1),p=h||(a?(s=i==null?void 0:i.relays)==null?void 0:s.has(m):!!r),o=h?"NHÀ TRỰC":a?"H-3   /   "+m:"H-3   ·   "+t2[r].toUpperCase(),w=h?"BANK  1    /    CONTROL":a?p?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":i!=null&&i.answered?"MẸ NGHE RỒI":p?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(b===o+w)return!1;b=o+w;const x=p?"#72ffe5":"#ff965b";u.fillStyle="#071c21",u.fillRect(0,0,640,252),u.lineWidth=6,u.strokeStyle=x,u.strokeRect(10,10,620,232);function c(f,v,d,y,k,M){u.fillStyle=k,u.font="bold "+d+"px Arial",u.textAlign="center",u.fillText(y,f,v,M)}return h&&c(100,167,122,t==="run-back"?"→":"←",x,136),c(h?390:320,125,h?83:76,o,"#f5f4d9",h?432:562),c(h?390:320,201,44,w,x,h?425:558),!0}return g(),{canvas:n,update:g,fullWidth:640}}const{sin:De,cos:It,PI:ya,abs:Io,floor:yn}=Math,bn=ya*2,d0=t=>Math.min(1,Math.max(0,Number.isFinite(t)?t:0)),ro=t=>String(yn(t)).padStart(2,"0"),xn="#08151c",Le="#8af4cf",qn="#65caff",$t="#fa537d",Ve="#ffc266",Ae="#f3ebd6",Pt="#87abb1",Qa=["laser","mill","print","repair","matter"],Xc=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function Yc(t,e=1/0){if(/^run-(spur|back|voice|copper[ABC])$/.test(t))return $c(t,e);const n=/^run-([0-9]|1[0-5])$/.exec(t),u=t.startsWith("link-neon-m"),b=t==="club-screenOS",g=t==="club-screenFlow",l=b?Ts("ident-os",228):u?Ts("ident-net",145):null,i=t.startsWith("fab-")?Qa.indexOf(t.slice(4)):-1;if(!u&&!n&&!b&&!g&&i<0)return null;const a=n?Number(n[1]):-1,h=document.createElement("canvas"),r=h.getContext("2d",{alpha:!1}),m=640,p=i>=0?400:g?698:b?364:350,o=b?960:m;h.width=Math.min(o,Math.max(256,e)),h.height=Math.round(h.width*p/m),r.scale(h.width/m,h.height/p);const w="ui-monospace,Menlo,Consolas,monospace",x="Arial, sans-serif",c=(H,R,Z,j,O)=>{r.fillStyle=H,r.fillRect(R,Z,j,O)};function s(H,R,Z,j,O=15,X=640,K="left",ee=w){r.font="bold "+O+"px "+ee,r.fillStyle=H,r.textAlign=K,r.fillText(R,Z,j,X)}function f(H,R,Z,j,O=0){r.beginPath(),r.arc(R,Z,j,0,bn),O?(r.strokeStyle=H,r.lineWidth=O,r.stroke()):(r.fillStyle=H,r.fill())}function v(H,R,Z=0){r.beginPath();for(const[j,O]of R)r.lineTo(j,O);Z?(r.lineWidth=Z,r.strokeStyle=H,r.stroke()):(r.fillStyle=H,r.fill())}const d=(H,R,Z,j)=>v(H,Array.from({length:Z+1},(O,X)=>j(X/Z,X)),R),y=(H,R,Z,j,O,X,K)=>d(H,2,48,ee=>[R+j*It(X+(K-X)*ee),Z+O*De(X+(K-X)*ee)]);function k(H,R,Z,j){const O=r.createLinearGradient(0,Z,0,Z+j);O.addColorStop(0,H),O.addColorStop(1,R),c(O,0,Z,m,j)}function M(H,R,Z,j,O=23){for(let X=0;X<Z;X+=O)c("#d1ffff19",H+X,R,1,j);for(let X=0;X<j;X+=O)c("#d1ffff19",H,R+X,Z,1)}function z(H,R,Z,j,O,X=7){c("#97b9cc36",R,Z,j,X),c(H,R,Z,j*d0(O),X)}function S(H,R,Z="MÁY  "+ro(9+a%8)){c("#14232c",0,0,m,38),c(R,0,37,m,2),v(R,[[13,19],[24,8],[35,19],[24,30]]),v(xn,[[20,19],[24,15],[28,19],[24,23]]),s(Ae,H,46,26,18,381),s(R,Z,622,25,15,186,"right")}function q(H,R,Z,j,O,X,K){d(H,2.3,82,ee=>[R+ee*j,Z+O*(1-d0(K*(.75+.13*De(15*ee+X)+.1*It(33*ee+X)+.11*De(57*ee+2*X))))])}function F(H,R){const Z=yn(131+8*It(H*.71)+5*De(H*1.76));if(R){S("BẾN ĐUA    /    VÒNG 03",Ve,"TÂN PHÚ TRUNG"),s(Ve,"01",24,125,70),s(Ae,"LỤC BÌNH",120,98,28,180,"left",x),s(Pt,"CỰ LY   1.8 km",122,127,16);for(let X=0;X<4;X++){const K=180+X*41;s(Pt,ro(X+2),24,K,20),s(Ae,["HỒNG","MÈO MƯA","QUÂN","BẮC"][X],73,K,19),s(Ve,"+"+(1.2+X*2.8+.28*De(H+X)).toFixed(2),243,K,18),c("#29515a",22,K+9,268,1)}const O=X=>[463+106*De(bn*X)+26*De(3*bn*X+.31),173+93*It(bn*X)+31*De(bn*2*X)];d("#274358",18,86,O),d(qn,2,86,O);for(let X=4;X>=0;X--)f(X?$t:Ve,...O((H*.043-X*.048)%1),X?5:9);s(Ve,Z+"  km/h",465,328,25,190,"center");return}k("#2a175a","#ff9165",0,174),f("#ffe384",345,131,86);for(let O=0;O<13;O++)c("#f05d68",254,76+O*8,184,1+O*.22);for(let O=0;O<49;O++){const X=12+Io(De(O*1.57+.2)*De(O*23))*117*Math.min(1,Io(O-25)/17);c("#271333",O*13,174-X,14,X),c("#784894",O*13,177-X,2,X);for(let K=0;K<X/9-1;K++)c(K%4?Ve:$t,4+13*O,172-X+K*9,4,2)}k("#8f3363","#180f3e",173,179);for(let O=-12;O<=12;O++)v("#e68eff68",[[320+O*9,174],[320+O*78,350]],1);for(let O=0;O<13;O++){const X=(O+H*4)%13/13;c("#f5749d",0,174+176*X*X,640,1+X);for(const K of[-1,1])c(qn,320+K*(21+290*X*X),172+176*X*X,3+8*X,1+4*X)}const j=315+107*De(H*.68);for(let O of[-1,1])v("#71eff4aa",[[j+22*O,271],[j+77*O,350],[j+159*O,350]]),v(xn,[[j,208],[j+53*O,277],[j+43*O,302],[j,309]]),v($t,[[j,218],[j+48*O,275],[j+26*O,279]]),c(Ve,j+(O<0?-42:18),284,24,7);s(Ae,"BẾN ĐUA",18,41,28,206,"left",x),s(Ae,"01 / 05",621,41,24,185,"right"),s(Ae,Z+" km/h",618,328,24,195,"right")}function P(H,R){if(R){S("CORTEX    /    VOICE",Le,"NHÀ    •    H-3"),M(20,64,600,181);for(let Z=0;Z<130;Z++){const j=Z/130,X=5+(.12+.48*De(10*j)**2+.37*It(j*21)**2)*(18+59*Io(De(Z*73.34+H*3)));c(j<H*.15%1?Le:"#428285",22+4.57*Z,151-X,2.91,X*2)}c(Ve,22+594*(H*.15%1),55,2,196),s(Ae,"“Mẹ ơi, con đây.”",22,302,34,422,"left",x),s(Ve,"00:0"+yn(H%6.667),614,302,21,113,"right")}else{S("HẺM   /   CORTEX     •   mai.h3",qn);const Z=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],j=yn(H*11)%106;c("#122630",0,39,56,284),Z.forEach((O,X)=>{const K=76+30*X;s("#567179",ro(X+1),14,K,16),s([Pt,qn,$t,Ve,Le,$t,Pt,Ae][X],X===7?O.slice(0,j):O,77,K,19,483)}),c(Le,77+Math.min(j,Z[7].length)*11.5,268,9,19),c("#18506a",0,319,640,31),s(Ae,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function L(H,R){const Z=[$t,Ve,Le,qn,"#aa99ff","#f789ac"];S("TẦNG SỐ    /    "+(R?"MIX":"TRACKS"),$t,"128 BPM    •    4/4");for(let j=0;j<(R?12:6);j++){const O=Z[j%6],X=H*128/60,K=.5+.5*It((X+j*.23)*bn/(1+j%4));if(R){const ee=23+j*50;for(let _=0;_<19;_++)c(_<K*9+6?_>12?$t:O:"#183742",ee,231-_*9,36,6);f("#224757",ee+17,271,18),v(Ae,[[ee+17,271],[ee+17+14*De(j),271-14*It(j)]],3),s(O,ro(j+1),ee+17,321,18,34,"center")}else{const ee=65+j*43;c("#162737",13,ee,613,39),c(O,13,ee,5,39),s(O,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][j],29,ee+25,15);for(let _=0;_<16;_++){const G=108+32*_,Y=(_+2*j)%(j<3?4:3)===0||j>3&&_%7===1;if(c(Y?O:"#2b3e54",G,ee+4,29,30),Y)for(let $=0;$<8;$++){const te=1+11*Io(De($*34+j));c("#132133a0",G+$*3+3,ee+19-te,2,te*2)}}c(Ae,108+32*(X%16),ee-2,3,43)}}}function T(H,R,Z){if(R){S("MẠNG XÓM    /    HẺM 12",Ve,"4   ONLINE");const K=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[ee,[_,G]]of K.entries()){const Y=ee%2?215:23,$=57+ee*60,te=ee%2?Ve:Le;c(ee%2?"#3d3232":"#14393a",Y,$,405,52),f(te,Y+24,$+26,13),s(te,_,Y+48,$+33,15),s(Ae,G,Y+102,$+32,19,283,"left",x)}s(Pt,"TÂN",24,332);for(let ee=0;ee<3;ee++)f(Le,91+ee*15,326-3*De(H*4-ee),4);return}const j=Z>.5;k(j?"#231853":"#226db2",j?"#ee8587":"#ffe7a3",0,197),f(j?"#ffeeca":"#ffdc69",451,94,42),j&&f("#493065",435,85,36);for(let K=0;K<3;K++){const ee=yn((K*257+H*(6+K))%831)-167,_=64+K*28;c("#ffe1c6ae",ee,_,151,12),c("#ffe1c6ae",ee+26,_-12,79,12)}for(let K=0;K<3;K++)for(let ee=0;ee<80;ee++){const _=129+24*K+8*yn(3*De(ee*.15+K)+It(ee*.71));c(["#616594","#325678","#123d4e"][K],ee*8,_,8,205-_)}k("#427f90","#0c263d",192,158);for(let K=0;K<79;K++)c(K%4?"#71c4b6":"#f9b57d",yn((K*393+H*9)%640),197+K*43%151,7+K%27,3);const O=208+yn(53*De(.35*H)),X=229+yn(3*De(2*H));for(const K of[-1,1])for(let ee=0;ee<3;ee++)c("#50262f",O+K*(72-ee*7)-(K<0?0:72),X+ee*6,73-ee*7,6);c("#be5132",O-13,X-34,24,34),c("#ee9361",O-7,X-47,16,14),v("#ffdf95",[[O-25,X-44],[O,X-67],[O+26,X-44]]),v(xn,[[O+6,X-16],[O+93,X-84],[O+126,X-79]],4),v(Ae,[[O+126,X-79],[O+141,X+16]],1),f($t,O+141,X+16,5),s(Ae,"BẾN VẮNG",22,36,23),s(Ae,"03   /   12",614,36,18,170,"right")}function V(H,R,Z,j){if(R){S("TẢI GPU    /    RACK 02",qn,"TÂN PHÚ TRUNG"),s(Ae,"GPU",23,77,18);for(let O=0;O<8;O++){const X=107+O*29,K=d0(Z*(1+.037*De(H+O)));s(Le,ro(O+1),23,X,17),z(O<6?Le:Ve,63,X-13,162,K,13),s(Ae,Math.round(100*K)+"%",288,X,17,56,"right")}M(329,73,281,182),q(qn,329,72,281,180,H,j),q(Ve,329,72,281,180,H+2,Z*.73),s(Ae,Math.round(Z*100)+"%",333,307,41),s(qn,"LOAD",606,303,22,115,"right")}else{S("MẠNG XÓM   /   MESH",Le,"H-3   ↔   CÁT LÁI");for(let K=-9;K<33;K++)v("#142c35",[[0,64+K*26],[640,K*26-240]],5),v("#1c3339",[[K*32,39],[193+K*32,350]],3);const O=K=>[K*640,192+83*De(K*6.1+1)+21*It(K*9)];d("#357499",49,61,O),d("#18516d",46,61,O);const X=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];v(xn,X,10),v(Le,X,4);for(let K=0;K<6;K++){const ee=X[K],_=X[K+1],G=(H*.65+K*.27)%1;f(Ae,ee[0]+(_[0]-ee[0])*G,ee[1]+(_[1]-ee[1])*G,4)}for(const[K,[ee,_]]of X.entries())f(xn,ee,_,13),f(K%2?Ve:Le,ee,_,7),s(Ae,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][K],ee,_-20,16,90,"center");c(xn,22,299,234,37),s(Le,"7 NODES   •   MESH",33,325,17)}}function A(H,R,Z){if(S("XƯỞNG MỞ    /    "+(R?"JOBS":"CAD   293"),Ve),R)for(const[j,O]of Qa.entries()){const X=d0(Z[O]),K=83+j*54;s(Pt,ro(j+1),20,K,18),s(Ae,Xc[j],69,K,19,174),z(X===1?Le:Ve,246,K-12,240,X,13),s(X?Le:Pt,X?Math.round(X*100)+"%":"WAIT",609,K,18,101,"right")}else{M(8,41,640,320);for(let j=0;j<13;j++){const O=226-j*7,X=H*.32+j*.028;d(j===12?Ae:j%4?"#367784":qn,1.8,88,(K,ee)=>{const _=ee%8<4?122:148;return[281+It(X+bn*K)*_,O+De(X+bn*K)*_*.51]}),y(j===12?Ae:Ve,281,O-17,51,27,0,bn)}s(Ve,"ROTOR",479,103,27),s(Pt,"11 FINS",482,135,17),s(Ae,"Ø 458",482,167,19),v(Ve,[[399,146],[430,182],[476,182]],2),s(Pt,"ISO    /    Z+",24,328,16)}}function I(H,R){if(S("TUTOR    /    "+(R?"PHẢN HỒI":"HÌNH HỌC"),R?Le:Ve),R){const Z=[[106,138],[316,138],[525,138]];v(Pt,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let j=0;j<3;j++){const O=(H*.18+j/3)%1,X=106+Math.min(419,Math.max(0,Math.min(O*1088,1088-O*1088-125))),K=138+Math.min(125,Math.max(0,Math.min(O*1088-419,1088-O*1088)));f(Ve,X,K,7)}for(const[j,[O,X]]of Z.entries())f(xn,O,X,58),f(Le,O,X,55,3),s(Ae,["SENSE","COMPARE","ACT"][j],O,X+7,18,94,"center");s(Le,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{k("#502c58","#c86254",39,312),f("#ffb467",336,188,120);const Z=156+De(2*H)*42;v("#d6765d",[[282,197],[405,Z-23],[343,225]]),v("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),v("#733859",[[246,179],[303,146],[365,226]]),v("#fff1c1",[[243,191],[248,103],[299,187]]),v("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),v(Ae,[[301,221],[516,Z-41],[419,Z+57],[359,246]]),v("#eeb591",[[299,223],[518,Z-42],[359,245]]),s(Ae,"HẠC GIẤY",20,319,23),s(Ae,"08 / 12",618,319,19,180,"right")}}function N(H,R){S("QUỸ ĐẠO   /   "+(R?"TRACKING":"FLIGHT"),$t);for(let O=0;O<82;O++)c(O%3?Pt:Ae,O*31.71%640,42+(O*227+H*(8+O%18))%309,2,2);const Z=314+177*It(H*.7),j=194+90*De(H*.7);for(let O=0;O<4;O++)y(O===2?Le:"#27576a",314,194,89+44*O,44+23*O,0,bn);f("#4676ae",314,194,50),f("#192548",333,199,41),f(Ve,314+133*It(H),194+67*De(H),12),R?(v(Le,[[0,j],[640,j]],1),v(Le,[[Z,39],[Z,350]],1),f(Ae,Z,j,14,2),s(Le,"X  "+yn(Z),22,304,18),s(Le,"Y  "+yn(j),22,328,18)):(r.save(),r.translate(Z,j),r.rotate(Math.atan2(90*It(.7*H),-177*De(.7*H))),v($t,[[-12,-5],[-44,0],[-12,6]]),v(Ae,[[-23,-17],[28,0],[-23,17],[-10,0]]),f(xn,3,0,5),r.restore(),s(Ae,"01",20,79,25),z($t,65,63,116,.72+.12*De(H),16))}function E(H,R,Z){k("#174346","#111525",0,p),r.save(),r.translate(376,189),r.rotate(-.41),r.scale(1,.79);for(let O=0;O<24;O++){const X=H*.071+O*.123,K=45+O*8;y(O%4?"#598987":"#dd985e",0,0,K,K,X,X+4.54),f(O%6?Le:Ve,K*It(X),K*De(X),O%3?1:3)}r.restore(),S("HẺM / OS    4.7.1",Le,Z?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),r.drawImage(l,467,110,155,71);const j=["Dispatch","Power","Mesh","Cortex","Files"];for(let O=0;O<5;O++){const X=74+O*56;c("#0c1e28",21,X-18,36,31),O?O===4?v(Ve,[[27,X-10],[35,X-10],[38,X-7],[51,X-7],[51,X+6],[27,X+6]]):f(O===1?Ve:Le,39,X-2,9,2):v(Le,[[30,X-10],[38,X-4],[30,X+3]],2),s(Ae,j[O],39,X+27,12,74,"center")}if(c("#07151bf2",99,77,352,214),c("#284048",99,77,352,31),c(Ve,99,77,4,31),s(Ae,Z?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),s(Pt,"×",431,100,18),s(Ae,Z?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",x),Z){s(Le,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let O=0;O<72;O++){const X=3+27*Io(De(O*43.7)*De(O*.18));c(O<72*(H%7)/7?Ve:Le,124+4*O,232-X,2.2,2*X)}}else s(Le,"H-3    •    08 GPU",121,189,18),z(Ve,122,216,252,R,18),s(Ae,Math.round(100*R)+"%",422,233,17,44,"right"),s(Pt,"CÀ PHÊ NET    /    MÁY 03",122,267,14);c(xn,0,330,640,34),s(Pt,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),s(Le,"GPU   "+Math.round(100*R)+"%",621,352,15,179,"right")}function D(H,R){S("TÂN PHÚ TRUNG",Le,"H-3"),s(Ae,"LOOP  01",320,119,41,580,"center");for(let Z=0;Z<2;Z++){const j=166+Z*309,O=Z?$t:Le,X=26+(Z?11:3)*R+.32*De(H*.51+Z)*R;f("#253844",j,312,116,20),y(O,j,312,116,116,ya*.75,ya*(.75+X/50*1.5));for(let K=0;K<31;K++){const ee=ya*(.75+K*.05);v(Pt,[[j+94*It(ee),312+94*De(ee)],[j+101*It(ee),312+101*De(ee)]],2)}s(Ae,X.toFixed(1)+"°",j,328,46,186,"center"),s(O,Z?"RETURN":"FLOW",j,493,30,240,"center")}z(Le,47,558,546,R,20),s(Ae,R>.01?"COOLANT   •   "+Math.round(100*R)+"%":"STANDBY",320,642,33,565,"center")}const U=i<0?null:n2(t);function B(H,R){if(r.drawImage(U,0,0),!R)return;const Z=i%2?"#ffc044":"#85f1cd";c("#112627",20,209,345,129);for(let X=0;X<10;X++)z(Z,31+X*30,231,23,R*10-X,40);s("#ffeac1",R===1?"DONE":Math.floor(R*100)+"%",30,328,31);const j=278-131*R,O=492+58*It(H*1.9);c(Z,390,j,208,2),f(Z,O,j,6),f(Z,O,j,13,2)}const C=[F,P,L,T,V,A,I,N];function W(H=0,R={}){var j;const Z=d0(R.rack??R.supply??1);if(i>=0){B(H,d0((j=R.fab)==null?void 0:j[Qa[i]]));return}if(c(xn,0,0,m,p),u){M(0,0,m,p);const O=R.net,X=t.endsWith("meter"),K=X?O==null?void 0:O.fiber:O==null?void 0:O.ready;if(S(X?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",K?Le:Ve,X?"TÂN   /   03":"VỆ TINH"),X){r.drawImage(l,475,51,138,63);const ee=(O==null?void 0:O.repair)||0;d(Ve,4,80,_=>[38+_*554,105+_*48+6*De(_*40+H)+(_>.48&&ee<2?100:0)]),s(Ae,["LOS","BREAK  84m","TEST","LINK  OK"][ee],32,310,54,572)}else{for(let ee=0;ee<4;ee++)y(Pt,164,194,36+ee*29,36+ee*29,0,bn);v(Pt,[[39,194],[289,194]],2),v(Pt,[[164,69],[164,319]],2);for(let ee=0;ee<7;ee++)f(ee?qn:Le,40+(((O==null?void 0:O.pass)||0)*250+ee*38)%250,100+(ee*66+79)%183,ee?5:11);s(Ve,"MÂY  "+((O==null?void 0:O.number)||317),326,113,36),s(Ae,(O==null?void 0:O.path)||"Satellite",326,180,43),s(Le,(O==null?void 0:O.status)||"TRACKING",326,226,22,289),s(Pt,"AUTO  /  H-3",326,298,17),r.drawImage(l,481,258,138,63)}return}if(b?E(H,Z,R.home):g?D(H,Z):a%8===5?A(H,a>=8,R.fab||{}):a%8===3?T(H,a>=8,d0(R.night)):C[a%8](H,a>=8,Z,d0(R.supply??Z)),R.net&&(n||b)){const O=R.net;c(xn,m-227,p-31,227,31),s(O.ready?Le:$t,O.path.toUpperCase()+(O.ready?"   "+O.delay+" ms":"   LAN"),m-14,p-9,17,203,"right")}}return W(),{canvas:h,update:W,fullWidth:o}}const Zn=new fe,Gi=t=>t===2?1:t===1?2:4;function Zc(t,e){if(t.width<=e)return t;const n=document.createElement("canvas");n.width=e,n.height=Math.max(1,Math.round(e*t.height/t.width));const u=n.getContext("2d");return u.imageSmoothingQuality="high",u.drawImage(t,0,0,n.width,n.height),t.width=t.height=0,n}function Kc(t,e){const n=new Map,u=[],b=[],g=[];let l,i,a,h=0,r,m,p,o;const w=(P,L)=>e.capture?1/0:P.coarse?L>736?2048:L>330?768:L>156?384:192:L>290?2048:L>125?768:L>50?384:192,x=(P,L,T)=>!P.tex||L>P.width&&T>P.width*.6&&(!P.model||P.tex.image.width<P.model.fullWidth);function c(P){var L,T;P.pending=null,P.tex&&(P.tex.dispose(),P.photo?(T=(L=P.tex.image).close)==null||T.call(L):P.tex.image.width=P.tex.image.height=0,h-=P.bytes,P.tex=P.model=null,P.slot.value=null)}function s(P,L,T,V=!1){P.tex=new Qo(L),P.tex.anisotropy=4,P.width=T,P.slot.value=P.tex,P.photo=V,P.bytes=L.width*L.height*4,h+=P.bytes,P.updated=-1/0}async function f(P){if(typeof createImageBitmap=="function"){const T=await fetch(P);if(!T.ok)throw Error("Unavailable print");return createImageBitmap(await T.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const L=new Image;return L.decoding="async",L.src=P,await L.decode(),L}function v(P,L){var V;if(((V=P.pending)==null?void 0:V.width)>=L)return;const T={width:L};P.pending=T,f(Wc(P.name,L)).then(A=>{var I;if(P.pending!==T){(I=A.close)==null||I.call(A);return}c(P),s(P,A,L,!0)}).catch(()=>{P.pending===T&&(P.pending=null,P.fallback=!0)})}function d(P,L){var A;const{name:T}=P;P.tex&&c(P),P.model=T.startsWith("nine-")?Sr(T,L):Yc(T,L);const V=((A=P.model)==null?void 0:A.canvas)??Zc(t(T,L),L);s(P,V,L)}function y(P,L){if(P.model&&(P.updated===-1/0||l<P.updated||L<14&&l-P.updated>(L<4?.083:.204))){const{home:T}=P;P.updated=l,P.model.update(l,{...a,home:T})!==!1&&(P.tex.needsUpdate=!0)}}function k(P,L,T){const V=L+(L==="club-screenOS"&&T?"@home":"");n.has(V)||n.set(V,{name:L,home:T,slot:{value:null},last:-1});const A=n.get(V),I=!e.capture&&typeof Image<"u"&&Image.prototype.decode&&_c.has(L);A.baked=I,A.coarse=I&&!Hi.has(L),P.material.uniforms.print=A.slot;const N=P.geometry.parameters.width,E=new fe(0,0,1).applyQuaternion(P.quaternion);P.updateMatrix(),P.matrixAutoUpdate=!1,P.geometry.computeBoundingBox();const D=new z0().copy(P.geometry.boundingBox).applyMatrix4(P.matrix).expandByScalar(.01);u.push({mesh:P,entry:A,span:N,forward:E,position:P.position,box:D}),P.onBeforeRender=(U,B,C)=>{if(Zn.subVectors(C.position,P.position),C!==p&&Zn.dot(E)<0)return;const W=Math.max(.1,Zn.length()),H=(C===p?o:null)??U.domElement.height,R=N*H*C.projectionMatrix.elements[5]/(2*W),Z=A,j=w(Z,R);if(Z.last=i,x(Z,j,R)){if(Z.baked&&!Z.fallback){v(Z,j);return}r?Z.queued!==i?(Z.queued=i,Z.score=R,Z.wanted=j,b.push(Z)):R>Z.score&&(Z.score=R,Z.wanted=j):d(Z,j)}y(Z,W)}}function M(P,L,T){p=P,o=L;for(let V=0;V<u.length;V++){const{mesh:A,forward:I,position:N,box:E}=u[V];A.visible=Zn.subVectors(P.position,N).dot(I)>=-.001&&!(T!=null&&T.hides(E))}}function z(P,L){if(g.length=0,!P)return;const T=r.domElement.height*L.projectionMatrix.elements[5]*.5,V=Math.sin(P.exit),A=Math.cos(P.exit),I=new Map;for(const{entry:N,span:E,forward:D,position:U}of u){Zn.set(P.x-U.x,1.65-U.y,P.z-U.z);const B=Zn.length();if(B>68||Zn.dot(D)<-2.7||B>12&&V*Zn.x+A*Zn.z<B*.4-3.25)continue;const C=E*T/Math.max(1,B-1);if(C<(B<14?10:B<42?24:30))continue;const W=I.get(N);W?(W.px=Math.max(C,W.px),W.dist=Math.min(B,W.dist)):I.set(N,{e:N,px:C,dist:B})}for(const N of I.values()){const{e:E,px:D,dist:U}=N;E.berth=P,E.priority=D+(U<14?180:0);const B=D<102?192:D<204?384:D<425?768:2048;N.width=Math.min(w(E,D),B),x(E,N.width,D)&&g.push(N)}g.sort((N,E)=>N.e.priority-E.e.priority)}function S(P,L,T,V,A){var E;if(i=P,l=L,a=T,p=null,r=e.capture?null:V,!r)return;const I=(E=e.body)==null?void 0:E.bike,N=I!=null&&I.sky&&(I.phase==="down"||I.phase==="dismount")?I.to:null;m!==N&&(m=N,z(N,A)),N&&I.phase==="dismount"&&(g.length=0)}function q(){var T;if(!b.length&&!g.length)return;b.length>1&&b.sort((V,A)=>A.score-V.score);const P=performance.now()+(e.tier===0?1.6:2.5);let L=0;for(let V=0;V<4;V++){let A,I;if(L<b.length)A=b[L++],I=A.wanted;else if(g.length){const N=g.pop();if(A=N.e,I=N.width,!x(A,I,N.px))continue;if(A.baked&&!A.fallback){v(A,I);continue}}else break;if(d(A,I),y(A,0),(T=r.initTexture)==null||T.call(r,A.tex),performance.now()>=P)break}b.length=0}function F(P=!1,L=Gi(e.tier)){if(P){b.length=g.length=0,m=r=null;for(const N of n.values())c(N),N.queued=-1;return}r&&q();const T=[14,32,60][e.tier]*1048576;if(h<=T)return;const V=i-L,A=N=>m&&N.berth===m?N.priority:0,I=[...n.values()].filter(N=>N.tex&&N.last<=V).sort((N,E)=>A(N)-A(E)||N.last-E.last);for(const N of I)if(c(N),h<=T)break}return{bind:k,begin:S,face:M,trim:F}}function Qc(t,e,n,u,b,g){const l=[[-1.145,[[-29.33,2.92,3],[-31.08,-.83,3],[-30.74,-.38,2],[-28.17,.46,1],[-30.47,-5.28,5],[-31.24,-8.37,4],[-31.67,-12.77,3],[-29.16,1.93,0],[-28.94,5.42,1]]],[-.53,[[155.32,221.1,1],[155.98,220.41,2],[159.52,216.92,5],[159.64,224.73,4],[158.97,225.15,3],[159.24,227.41,2],[159.12,232.54,3],[156.11,218.6,0],[157.53,221.68,0]]]],i=new t.ShaderMaterial({uniforms:{clock:u,sun:b,sunlight:g},side:t.DoubleSide,vertexShader:`attribute vec4 tint;
   uniform float clock;varying vec3 normalW,colour;varying float edge;
   void main(){
    float t=clock*.59+tint.a;
    vec3 p=position;
    p.xz+=vec2(.087*sin(t),.132*cos(.76*t));
    p.y+=.0048*sin(2.82*t+position.z*2.1)+.004*cos(position.x*4.7+.9*clock);
    normalW=normal;colour=tint.rgb;edge=uv.x;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:`uniform vec3 sun,sunlight;varying vec3 normalW,colour;varying float edge;
   void main(){
    vec3 n=normalize(normalW);
    vec3 sky=vec3(.05,.069,.083)+sunlight*vec3(.074,.115,.183);
    float d=dot(n,sun);
    float rib=1.-smoothstep(.012,.07+fwidth(edge),abs(edge));
    vec3 irradiance=sky+sunlight*(.16*abs(d)+.09*max(d,0.));
    gl_FragColor=vec4(irradiance*colour*(.874+.27*rib),1.);
   }`});let a=31828;const h=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,{sin:r,cos:m,PI:p}=Math,o=[];for(const[w,x]of l){let y=function(z,S,q,F,P,L,T){const V=new t.Color(L),A=F*(T?.209:.357),I=r(q),N=m(q),E=c.length/3;for(let D=0;D<6;D++){const U=D/5,B=Math.pow(U,.77),C=A*(.019+r(p*B)**.67),W=T?.009*r(U*p):Math.sin(B*p*.55)*F*P;for(let H=-1;H<=1;H++){const R=w+.004+W+Math.abs(H)*.147*C-.081*F*U*U,Z=F*(U-.063*H*H);c.push(z+I*Z+C*H*N,R,S+N*Z-C*H*I);const j=.24+.76*B;if(s.push(V.r*j,V.g*j,V.b*j,d),f.push(H,B),H>-1&&D){const O=E+3*D+H+1;v.push(O-4,O-1,O,O-4,O,O-3)}}}};const c=[],s=[],f=[],v=[];let d=0;for(const[z,S,q]of x){d=h()*18;for(let F=0;F<q;F++){const P=F*2.4,L=.174*Math.sqrt(F),T=z+r(P)*L,V=S+m(P)*L;for(let A=0;A<7;A++){const I=.079+h()*.086;y(T,V,2.4*A+d+.24*h(),I,.21+.63*h(),[7574579,5733172,5794597,3296295,9547089][Math.floor(5*h())],!1)}}for(let F=0;F<8;F++)y(z+(h()-.5)*1.69,S+(h()-.5)*1.74,h()*p*2,.061+.093*h(),0,F%3?9987121:13928759,!0)}const k=new t.BufferGeometry;k.setAttribute("position",new t.Float32BufferAttribute(c,3)),k.setAttribute("tint",new t.Float32BufferAttribute(s,4)),k.setAttribute("uv",new t.Float32BufferAttribute(f,2)),k.setIndex(v),k.computeVertexNormals(),k.computeBoundingSphere(),k.boundingSphere.radius+=.24;const M=new t.Mesh(k,i);M.name="Lục bình",e.add(M),o.push(M)}return w=>{for(const x of o){const c=x.geometry.boundingSphere;x.visible=w.position.distanceToSquared(c.center)<(c.radius+35)**2}}}const Ca=`
float rainClock(vec2 cell,float t,out float rate){
 float seed=hash21(cell);
 rate=1.26+.91*seed;
 return 13.*seed+t*rate;
}
vec2 rainSite(vec2 cell,float hit){
 vec2 seed=vec2(hash21(cell+hit),hash21(cell-5.7-hit));
 return .5+(seed-.5)*.49;
}
`,Jc=`
uniform float rain;
in vec3 impact;
out float strength,trail;
out vec3 glint;
void main(){
 vec2 cell=impact.xy;
 bool west=impact.z<2.;
 bool bank=mod(impact.z,2.)==1.;
 float level=bank?.006:(west?-1.145:-.53);
 float rate;
 float phase=rainClock(cell,time,rate);
 float hit=floor(phase)+position.y;
 vec2 site=(cell+rainSite(cell,hit))/(bank?2.7:2.3);
 float weight=hash21(cell.yx+vec2(hit*.29,-.617));
 float tip=position.x;trail=tip;
 bool rebound=position.y==0.;
 float power=.35+.65*weight;
 vec3 p=vec3(site.x,level,site.y);
 if(!rebound){
  // Moving backwards from contact keeps wind drift consistent across
  // frame rates. The streak represents ~1/80 second of travel.
  float flight=(hit-phase)/rate+tip*.0125;
  float wind=.45+.27*sin((hit-hash21(cell)*13.)*.84/rate+site.y*.075);
  p+=vec3(-wind,6.7+2.1*weight,.17)*flight;
  power*=1.-smoothstep(1.55,2.,flight*rate);
 }else{
  float age=fract(phase)/rate;
  float a=6.283185*weight;
  float u=max(0.,age-tip*.028);
  float lift=.46+.46*weight;
  p+=vec3(cos(a)*.35,lift-4.905*u,sin(a)*.35)*u;
  p.y+=.003;
  power*=2.12*(1.-smoothstep(.031,2.*lift/9.81,age));
 }
 float d=distance(cameraPosition,p);
 float visibility=smoothstep(.34,1.61,d)*(1.-smoothstep(6.,18.,d));
 vec3 toEye=(p-cameraPosition)/max(.01,d);
 float alignment=max(0.,dot(toEye,sun));
 float lit=night>.99?0.:sunny(shadowP(p));
 glint=mix(vec3(.35,.51,.7),vec3(.102,.146,.239),night);
 glint+=sunlight*lit*(.028+.19*pow(alignment,12.));
 // Tube under the nearest awning. The port uses 5.6 m store bays.
 vec4 row=bays(west);
 float bay=clamp(floor((p.z-row.y)/row.w+.5),0.,west?2.:4.);
 vec3 fromTube=p-vec3(row.x+(west?hoodLamp.x:-hoodLamp.x),row.z+hoodLamp.y,row.y+bay*row.w);
 fromTube.z-=clamp(fromTube.z,-.5*hoodLamp.z,.5*hoodLamp.z);
 glint+=quayLamp(bay,shed,flicker)*(.98/(1.+dot(fromTube,fromTube)));
 strength=rain*power*visibility*.131;
 // Let both ends fade at their actual positions. Clipping just one
 // vertex can draw a spurious line across the lens on a dim frame.
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`;function el(t){const e=[];function n(u,b,g,l,i,a){const h=u%2?2.7:2.3;for(let r=Math.floor(l*h);r<Math.ceil(i*h);r++)for(let m=Math.floor(b*h);m<Math.ceil(g*h);m++){const p=(m+.5)/h,o=(r+.5)/h;p<b||p>=g||o<l||o>=i||a!=null&&a(p,o)||e.push(m,r,u)}}return t?(n(0,-34.1,-25.8,-7.2,19.45,(u,b)=>u>-28.21&&b>4.95&&b<14.28),n(1,-28.21,-25.8,4.95,14.28),n(1,-25.8,-21.16,4.9,14.28)):(n(2,154.5,160.46,212.74,235.32),n(3,139.32,154.5,213.85,231.25)),new Int16Array(e)}function tl(t,e,n,u){const b=n(e,"in vec3 glint;in float strength,trail;out vec4 col;void main(){col=vec4(glint,strength*4.*trail*(1.-trail));}",u+Ca+qa+Jc,{depthTest:!0,transparent:!0,blending:_o});function g(a){const h=new wo,r=el(a);h.setAttribute("position",new Ke([0,1,0,1,1,0,0,2,0,1,2,0,0,0,0,1,0,0],3)),h.setAttribute("impact",new zn(r,3)),h.instanceCount=r.length/3,h.boundingSphere=new k0(a?new fe(-28,6,6):new fe(150,6,224),20);const m=new G1(h,b);return m.name=a?"Cát Lái · rain":"Biên Hòa · rain",m.renderOrder=3,t.add(m),m}const l=g(!0),i=g(!1);return()=>{const{x:a,z:h}=e.eye.value,r=e.rain.value>.002;l.visible=r&&a<-5&&a>-50&&h>-25&&h<38,i.visible=r&&a>121&&a<179&&h>194&&h<254}}const nl=new z0(new fe(-55.064,-1.151,-80),new fe(-25,-1.144,80)),ol=new z0(new fe(154.5,-.531,203.5),new fe(164.5,-.529,240.5));function al(t,e){const{x:n,y:u,z:b}=t.position;return u>10||u<=-.52?null:n<-17.2&&n>-40&&b>-19&&b<15.2&&e.intersectsBox(nl)?-1.145:n>135&&n<155&&b>211&&b<233&&e.intersectsBox(ol)?-.53:null}const sl=new z0(new fe(-28.23,-.012,4.64),new fe(-25.4,.016,14.41)),il=new z0(new fe(-25.6,-.012,-19),new fe(-13,.016,21)),rl=new z0(new fe(135,-.012,207),new fe(154.52,.016,238));function cl(t,e){return e===null?!1:e<-1?t.intersectsBox(sl)||t.intersectsBox(il):t.intersectsBox(rl)}function ll(t,e,n){return Math.min([.19,.235,.28][n],Math.sqrt([48e3,96e3,147456][n]/(t*e)))}function fl(t,e,n,u){const b=new wo;b.setAttribute("position",new Ke([0,0,0,1,0,0],3));const g=n(e,`
  in vec3 glint;in float strength,tip;out vec4 col;
  void main(){col=vec4(glint,strength*4.*tip*(1.-tip));}
 `,u+`
  uniform float rain,shutterMix;
  uniform mat4 previous;
  out float strength,tip;out vec3 glint;
  void main(){
   tip=position.x;
   float id=float(gl_InstanceID);
   vec2 cell=vec2(mod(id,113.),floor(id/113.));
   vec3 seed=vec3(hash21(cell+.31),hash21(cell+36.1),hash21(cell+21.7));
   float size=hash21(cell+67.3);
   const vec3 span=vec3(20.,8.,20.);
   vec3 velocity=vec3(.45+.72*seed.z,-6.2-2.9*size,-.32-.29*seed.x);
   vec3 d=mod(seed*span+velocity*time-cameraPosition,span)-.5*span;
   vec3 p=cameraPosition+d;
   vec4 q=projectionMatrix*viewMatrix*vec4(p,1.);
   gl_Position=q;strength=0.;glint=vec3(0.);
   float dist=length(d);
   if(q.w<.34||dist>=10.||any(greaterThan(abs(q.xy),vec2(q.w*1.13))))return;
   // Relative streak over the same 1/120 s shutter as the main lens.
   // Clamp the camera component on cuts and around the inside of a bend.
   vec4 prior=previous*vec4(p,1.);
   vec2 shift=prior.w>.34?(prior.xy/prior.w-q.xy/q.w)*shutterMix:vec2(0.);
   shift*=min(1.,.032/max(.0001,length(shift)));
   gl_Position-=tip*(projectionMatrix*viewMatrix*vec4(velocity/120.,0.));
   gl_Position.xy+=shift*tip*gl_Position.w;
   float fade=smoothstep(.45,1.85,dist)*(1.-smoothstep(5.,10.,dist));
   fade*=1.-smoothstep(2.75,4.,abs(d.y));
   strength=rain*fade*(.046+.19*size)*smoothstep(15.,20.,eye.y);
   if(strength<.0001)return;
   vec3 ray=d/dist;
   glint=mix(vec3(.31,.39,.47),vec3(.104,.152,.219),night);
   glint+=sunlight*(.016+.12*pow(max(dot(ray,sun),0.),12.));
   for(int i=0;i<10;i++){
    vec4 source=roadLight[i];
    if(source.w==0.)continue;
    vec3 l=source.xyz-p;
    float r2=max(dot(l,l),.001);
    if(r2>94.)continue;
    vec3 L=l*inversesqrt(r2);
    float phase=.036+.19*pow(max(dot(ray,L),0.),4.);
    glint+=min(vec3(1.18),roadFlux(source,L,r2)*phase);
   }
  }`,{depthTest:!0,transparent:!0,blending:_o}),l=new G1(b,g);return l.name="Skyway · rain",l.frustumCulled=!1,l.renderOrder=3,t.add(l),()=>(l.visible=e.rain.value>.002&&e.eye.value.y>15,l.visible&&(b.instanceCount=e.quality.value>1.5?8192:e.quality.value>.5?5376:3072),l.visible)}function pl(t,e,n,u,b){const g=new Et;g.name="Street rain and bathroom plumbing",t.add(g);function l(w,x){const c=[];for(let v=0;v<w;v++){let d,y,k=u();if(x){let M=u()*6.2832,z=Math.sqrt(u())*.119;d=z*Math.cos(M),y=z*Math.sin(M)}else v%3===0?(d=3+u()*27,y=-24.07-u()*16):(d=15.45+u()*3.52,y=-14.89+u()*29.73);c.push(d,k,y,d,k,y)}if(!x)for(const v of C2)for(let d=0;d<184;d++){const y=d<108?0:1,k=-(d+.5)/184;c.push(y,k,v,y,k,v)}const s=new wt;s.setAttribute("position",new Ke(c,3));const f=new G1(s,n(e,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",b+Ca+`uniform float rain,shower;
   uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float seed=fract(43.329*position.x+15.274*position.z);
    vec3 p;glint=vec3(.61,.8,1.);
    ${x?`// Downward nozzle velocity, ballistic flight to the shower floor.
     float v=2.2+.8*seed;
     float flight=4.058/(v+sqrt(v*v+2.*9.81*2.029));
     float age=max(0.,fract(position.y+time/flight)*flight-tip*.012);
     p=vec3(19.34,5.292-age*(v+4.905*age),21.607)+vec3(position.x,0.,position.z)*(1.+age*3.5);
     strength=.23*shower;`:`float h=fract(position.y-time*(1.19+.16*seed));
     p=vec3(position.x+.24*(1.-h),h*9.47,position.z);
     float d=distance(cameraPosition,p);
     float size=fract(position.y*187.61);
     p+=vec3(-.006,.06+.084*size,.002)*tip;
     strength=rain*(.067+.156*size)*smoothstep(.35,1.7,d)*(1.-smoothstep(3.,16.,d));
     // Use 3 of every 6 alley seeds for cell impacts, leaving the deep
     // airborne field, port and two gutter streams in this draw. Each
     // coming drop and its rebound share the exact puddle ripple clock.
     int slot=gl_VertexID/2;
     if(position.y>=0.&&slot<3600&&slot%3!=0){
      int index=2*(slot/3)+slot%3-1;
      int stage=index/800;
      vec2 cell=vec2(42+index%10,(index%800)/10-40);
      float rate;
      float phase=rainClock(cell,time,rate);
      float hit=floor(phase)+float(stage);
      vec2 site=(cell+rainSite(cell,hit))/2.7;
      float weight=hash21(cell+hit*.38);
      float intensity=.075+.183*weight;
      p=vec3(site.x,.006,site.y);
      if(stage>0){
       float wind=.33+.26*sin((hit-13.*hash21(cell))*.96/rate+site.y*.55);
       float flight=(hit-phase)/rate+tip*.012;
       p+=vec3(-wind,6.35+2.5*weight,.114)*flight;
       intensity*=1.-smoothstep(1.48,2.,hit-phase);
      }else{
       float age=fract(phase)/rate;
       float theta=weight*6.283185;
       float u=max(0.,age-.018*tip);
       float lift=.51+.43*weight;
       p+=u*vec3(.44*cos(theta),lift-4.905*u,.44*sin(theta));
       intensity*=2.32*(1.-smoothstep(.032,lift/4.905,age));
      }
      d=distance(cameraPosition,p);
      strength=rain*intensity*smoothstep(.42,1.5,d)*(1.-smoothstep(4.,16.,d));
     }
     if(position.y<0.){
      // Fall from the metal lip with a small outward velocity. The last
      // samples are ballistic spray, not a second column of falling rain.
      float id=-position.y*184.;
      float q=fract(17.121*id+position.z*.149);
      float a=6.283*fract(8.613*id+.816*position.z);
      float flow=rain*(.82+.18*sin(3.7*time+position.z));
      vec2 radial=vec2(cos(a),sin(a));
      const float H=${Fs}-.035;
      const float V=.88;
      float fall=2.*H/(V+sqrt(V*V+19.62*H));
      if(position.x<.5){
       float age=max(0.,fract(id*.618+time/fall)*fall-.013*tip);
       float u=age/fall;
       p=vec3(mix(${E2},${Rs},u),${Fs}-age*(V+4.905*age),position.z);
       p.xz+=radial*q*(.036+.055*u*u)*(.5+.5*flow);
       strength=(.23+.33*q)*flow;
      }else{
       float vy=.35+1.48*q,period=2.*vy/9.81;
       float age=max(0.,fract(id*.382+time/period)*period-.007*tip);
       vec2 hit=vec2(${Rs},position.z)+radial*(.033+age*(.26+.64*fract(7.83*id)));
       p=vec3(hit.x,.036+age*(vy-4.905*age),hit.y);
       strength=.63*flow*(1.-age/period);
      }
      strength*=smoothstep(.19,.74,distance(cameraPosition,p))*(1.-smoothstep(5.,13.,distance(cameraPosition,p)));
     }
     glint*=mix(.72,.19,night);
     // Light the two endpoints from the same practicals as the paving.
     if(strength>.001)for(int g=0;g<24;g++){
      vec4 bb=lampBounds[g];
      if(any(lessThan(p.xz,bb.xy))||any(greaterThan(p.xz,bb.zw)))continue;
      for(int j=0;j<4;j++){
      int i=4*g+j;
      if(i>=lights)break;
      vec3 lamp=practical[i].xyz;
      vec3 v=p-lamp;
      float d2=dot(v,v);
      if(d2>12.||lamp.x<14.||lamp.x>21.)continue;
      float on=1.-shed*practical[i].w;
      if(lamp.x>20.)on*=lamp.z< -5.?supply:night;
      glint+=min(vec3(1.7),.58*power[i]*(1.-d2/12.)*on/(.38+d2));
      }
     }
     #ifdef NEON_STRIPS
     if(strength>.001)for(int i=0;i<NEON_STRIPS;i++){
      if(i>=signCount)break;
      vec3 L;
      glint+=min(vec3(1.63),signLight(i,p,L)*.62);
     }
     #endif
     `}
    strength*=1.-tip*.79;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,{depthTest:!0,transparent:!0,blending:_o}));return f.frustumCulled=!1,f.renderOrder=3,g.add(f),f}const i=l(7100,!1),a=l(1220,!0),h=new wt,r=[];for(let w=0;w<72;w++)r.push(u(),u(),u());h.setAttribute("position",new Ke(r,3));const m=new wi(h,n(e,`in float alpha;in vec3 tint;out vec4 col;void main(){
   vec2 p=gl_PointCoord-.5;
   float r=dot(p,p);
   col=vec4(tint,alpha*(1.-smoothstep(.0,.245,r)));
  }`,`uniform float time,night,rain;out float alpha;out vec3 tint;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   float pulse=.5+.5*sin(5.2*h-3.2*time);
   vec3 pos=vec3(${xa.join(",")})+vec3(.149*cos(a)*position.x+h*h*(.16+.155*rain),
     .033+h*(.86+.14*pulse),.14*sin(a)*position.x+.065*sin(time*2.+a+h*3.2)+h*.109*cos(time*2.3+h));
   tint=mix(vec3(.88,.82,.71),vec3(1.,.54,.32),night);
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.066*(.69+.7*pulse)*(1.-h)*smoothstep(0.,.1,h)*smoothstep(.15,.77,gl_Position.w);
   alpha*=1.-smoothstep(4.,9.,gl_Position.w);
  }`,{depthTest:!0,transparent:!0,blending:_o}));m.frustumCulled=!1,m.renderOrder=3,g.add(m);const p=tl(g,e,n,b),o=fl(g,e,n,b);return{group:g,update(){p();const w=o();i.visible=e.rain.value>.002&&!w,a.visible=e.shower.value>.01}}}function ul(t=[]){const e=new $e,n=new fe,u=new fe,b=new fe,g=new fe,l={metres:6,halfSpan:0,strength:0,subject:null};let i=null,a,h=6,r=0,m=null,p=0,o=0,w=0,x=0;function c(s,f,v,d){const{mesh:y,rig:k}=s;if(!y.visible||s.low)return;const M=y.position;if((M.x-f.position.x)**2+(M.z-f.position.z)**2>12.25)return;y.updateWorldMatrix(!0,!1),e.multiplyMatrices(y.matrixWorld,k[2]).premultiply(f.matrixWorldInverse),u.set(-.031,.103,-.0899).applyMatrix4(e),b.set(.031,.103,-.0899).applyMatrix4(e),n.addVectors(u,b).multiplyScalar(.5);const S=-n.z;if(S<.26||S>(v?3.45:1.9))return;const q=e.elements;if(n.x*q[8]+n.y*q[9]+n.z*q[10]<.06*S)return;const F=f.projectionMatrix.elements,P=n.x*F[0]/S,L=n.y*F[5]/S,T=Math.hypot(P,L);if(v?Math.abs(P)>.84||Math.abs(L)>.82:T>d)return;const V=T+.07*S-(s===m?.11:0)-(v?2:0);if(V>=a)return;g.copy(u).lerp(b,.5).applyMatrix4(f.matrixWorld);const A=f.position;for(const I of t){const N=I.acrossX?"z":"x",E=I.acrossX?"x":"z",D=(I.plane-A[N])/(g[N]-A[N]);if(!(D>0&&D<1))continue;const U=A[E]+D*(g[E]-A[E]),B=A.y+D*(g.y-A.y);if(U>I.lo&&U<I.hi&&B>I.bottom&&B<I.top)return}a=V,i=s,h=S,r=.5*Math.abs(u.z-b.z)+.013}return function(f,v,d,y,k,M,z){var q;if(i=null,a=1/0,z){const F=(y==null?void 0:y.talking)??-1,P=((y==null?void 0:y.speed)??0)<.3;if(F>0&&v[F]&&c(v[F],f,!0,.4),P&&!i){for(let L=1;L<v.length;L++){const T=v[L];c(T,f,!1,m===T?.39:.3)}for(const L of d)L.actor&&c(L.actor,f,!!L.talking,m===L.actor?.39:.3)}}if((M||l.strength<.12)&&(x=0),i){if(m!==i&&!M&&l.strength>=.12){const F=Math.abs(1/l.metres-1/h);p=1/l.metres,o=l.halfSpan,x=F<.025?0:.14+.12*Math.min(1,F/.72),w=0}if(x&&(w+=k)<x){const F=w/x,P=F*F*F*(10+F*(6*F-15));l.metres=1/(p+(1/h-p)*P),l.halfSpan=o+(r-o)*P}else x=0,l.metres=h,l.halfSpan=r}const S=i?1:0;return!z||M?l.strength=S:l.strength+=(S-l.strength)*-Math.expm1(-k*(i?7:17)),l.strength<.002&&!i&&(l.strength=0),(i||l.strength===0)&&(m=i),l.subject=((q=i==null?void 0:i.mesh)==null?void 0:q.name)??null,l}}function dl(t,e,n,u=.024){const b=.5*u*t;return b*b*e/(2*u*n*Math.max(.05,e-b))}const Us=`// Distances in metres. Blur radius is positive behind both eyes, negative
// in front. Work in dioptres so the inner loop takes the projected Z value
// directly and never has to form a view-space position.
uniform sampler2D softScene;
vec2 sharpBand(vec4 lens){
 return 1./max(vec2(.045),lens.x+vec2(lens.y,-lens.y));
}
float pupilRadius(float dioptres,vec2 band,vec4 lens){
 return clamp((clamp(dioptres,band.x,band.y)-dioptres)*lens.z,-lens.w,lens.w);
}
float circleRadius(float metres,vec4 lens){
 return pupilRadius(1./max(.045,metres),sharpBand(lens),lens);
}
// Premultiply distant radiance by its coverage *before* building the
// pyramid. Pair a colour and a depth at exactly the same source texel.
// A bilinear colour at a nearest-depth tap leaks bright skin into distant
// shadow when a render target is an odd number of pixels wide or tall.
vec4 isolateFar(sampler2D image,sampler2D depths,vec2 uv,vec2 inverseZ,vec4 lens){
 ivec2 size=textureSize(image,0);
 ivec2 base=2*ivec2(uv*vec2((size+1)/2));
 vec2 band=sharpBand(lens);
 vec4 farOnly=vec4(0.);
 // A separable [1,3,3,1] tent keeps the first moment of an isolated
 // lamp stable across subpixel camera motion. Fetch scene radiance only
 // for pixels outside the protected interval.
 for(int j=0;j<16;j++){
  ivec2 off=ivec2(j&3,j>>2)-1;
  ivec2 p=clamp(base+off,ivec2(0),size-1);
  float tent=(off.x<0||off.x>1?1.:3.)*(off.y<0||off.y>1?1.:3.);
  float d=inverseZ.x+texelFetch(depths,p,0).r*inverseZ.y;
  float amount=smoothstep(.68,2.55,pupilRadius(d,band,lens));
  if(amount>0.)farOnly+=vec4(texelFetch(image,p,0).rgb,1.)*(tent*amount);
 }
 return farOnly*(1./64.);
}
// Opposite pairs have zero first moment at every tap count. A half golden
// angle gives an even spread on the half circle swept out by the pairs.
const mat2 turnPair=mat2(.36237489,.93203242,-.93203242,.36237489);
vec3 lensGather(sampler2D image,sampler2D depths,vec2 uv,vec2 dimensions,
 vec2 inverseZ,vec4 lens,float radius,vec3 centre,int taps,float spin){
 float R=abs(radius);
 if(R<.53)return centre;
 vec2 axis=vec2(cos(spin),sin(spin));
 if(radius>2.95){
  // The last source row/column repeats on odd extents. Compensate for
  // this extra pixel when projecting back into the half-resolution layer.
  vec2 texel=.5/vec2(textureSize(softScene,0));
  vec2 origin=uv*dimensions*texel;
  // Mild mechanical vignetting. A point light is round near the centre
  // and a little narrower toward the edges of the image. The compression
  // is radial in sensor space, not in aspect-distorted UV coordinates.
  vec2 field=(2.*uv-1.)*dimensions/max(dimensions.x,dimensions.y);
  float squeeze=.21/(1.+.27*dot(field,field));
  int pairs=min(taps/2,int(ceil(2.5*R)));
  float invPairs=1./float(pairs);
  // Filter over the area owned by a ray. Matching the footprint to the
  // sampling density keeps isolated highlights from breaking into sparks.
  float footprint=clamp(log2(.89*R*inversesqrt(float(max(18,2*pairs)))),0.,4.);
  vec4 accum=vec4(0.);
  for(int i=0;i<24;i++){
   if(i>=pairs)break;
   float area=(float(i)+.5)*invPairs;
   vec2 dir=axis-field*(squeeze*dot(field,axis));
   vec2 offset=texel*dir*(sqrt(area)*R);
   accum+=textureLod(softScene,origin+offset,footprint);
   accum+=textureLod(softScene,origin-offset,footprint);
   axis=turnPair*axis;
  }
  return accum.a>.01?accum.rgb/accum.a:centre;
 }
 // Small circles, hands and foreground silhouettes still need full
 // resolution. Never run a forty-ray gather over a two-pixel footprint.
 int samples=min(taps,8+int(ceil(3.*R)));
 vec2 band=sharpBand(lens);
 ivec2 last=textureSize(image,0)-1;
 vec2 here=uv*dimensions;
 vec3 sum=centre;
 float weight=1.;
 for(int i=0;i<40;i++){
   if(i>=samples)break;
   float disc=R*sqrt((float(i)+.5)/float(samples));
   ivec2 p=clamp(ivec2(here+axis*disc),ivec2(0),last);
   axis=mat2(-.73736888,.67549029,-.67549029,-.73736888)*axis;
   float d=inverseZ.x+texelFetch(depths,p,0).r*inverseZ.y;
   float c=pupilRadius(d,band,lens);
   // A sample from a different depth needs to cover this pixel with
   // its own circle. A defocused foreground may still receive far light.
   float cover=smoothstep(disc-.8,disc+.8,abs(c));
   float w=radius>0.?cover*smoothstep(.0,.57,c):mix(cover,1.,step(0.,c));
   sum+=texelFetch(image,p,0).rgb*w;
   weight+=w;
 }
 return mix(centre,sum/weight,smoothstep(.53,1.44,R));
}
`,hl={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1],enamel:[12,"19504f",.22],opal:[10,"a77541",.1,2],pilot:[10,"238575",0,2]};function ml(){const t=new Ya;t.moveTo(0,66).lineTo(19,80).lineTo(32,80).lineTo(32,13).lineTo(47,13).lineTo(47,0).lineTo(0,0).lineTo(0,13).lineTo(16,13).lineTo(16,60).lineTo(0,50).closePath();const e=new Ya;e.moveTo(56,55).bezierCurveTo(57,91,112,89,112,57).bezierCurveTo(112,39,92,31,76,14).lineTo(112,14).lineTo(112,0).lineTo(56,0).lineTo(56,13).bezierCurveTo(77,36,96,44,96,57).bezierCurveTo(96,71,73,72,71,55).closePath();const n=new Ya;n.moveTo(125,0).lineTo(125,80).lineTo(153,80).bezierCurveTo(184,80,190,53,171,42).bezierCurveTo(194,33,185,0,155,0).closePath();for(const u of[14,48]){const b=new qr;b.moveTo(141,u).lineTo(155,u).bezierCurveTo(170,u,170,u+18,155,u+18).lineTo(141,u+18).closePath(),n.holes.push(b)}return[t,e,n]}function vl(t,e){const n=[],u=[];let b=0,g=0,l=0;const{w:i,h:a,finish:h,kind:r}=t,m=i/2,p=r==="roller",o=r==="frosted",w=r==="panel",x=r==="bamboo",c=t.axis==="x"?-Math.PI/2:0;function s(P,L,T,V,A){P.translate(T,V,A).rotateY(c).translate(t.x,t.y,t.z);const I=.92+.13*(.5+.5*Math.sin(1.82*b));n.push({g:P,o:{},mat:hl[L],gain:I}),b+=P.attributes.position.count}function f(P,L,T,V,A,I,N,E=0){const D=new St(A,I,N);E&&D.rotateX(E),s(D,P,L,T,V)}function v(P,L,T,V,A,I,N="n",E=8){const D=new st(A,A,I,E);N==="n"&&D.rotateX(Math.PI/2),N==="u"&&D.rotateZ(Math.PI/2),s(D,P,L,T,V)}function d(P){l=P,g=b}function y(){u.push({leaf:l,first:3*g,last:3*b})}f(p?"dark":"metal",0,a-.036,0,i+.065,.078,p?.198:.118);for(const P of[-1,1]){const L=P*(m+.008);f("dark",L,a*.5,0,.031,a,.081),f(o?"silver":x?"wood":h,L,a*.5,0,.023,a,.097),f("dark",0,a-.08,P*.037,i,.015,.022),p&&f("metal",L,a-.126,0,.062,.21,.163)}if(p){d(0);const P=Math.ceil((a-.101)/.097),L=(a-.101)/P;for(let T=0;T<P;T++){const V=.095+L*(T+.5);f(T===4||T===5?"cream":T===6?"rust":h,0,V,0,i-.018,L+.001,.034,.082),f(T%9===7?"rust":"metal",0,V-L*.406,0,i-.025,.014,.052);for(const I of[-1,1])if(T%4===1&&v("dark",I*(m-.043),V,0,.008,.048,"n",6),T>P-6&&T<P-2)for(let N=1;N<14;N++)f("dark",I*m*(N-.083)/14,V,0,m/18,.021,.041)}f("metal",0,.071,0,i-.012,.087,.084),f("rubber",0,.019,0,i-.022,.031,.042),v("brass",0,.073,0,.034,.108,"n",12);for(const T of[-1,1]){for(const V of[-.36,.36]){for(const A of[-1,1])v("rust",V+.09*A,.079,.059*T,.013,.048);v("silver",V,.079,.083*T,.014,.202,"u")}f("rubber",0,.073,T*.055,.022,.004,.007)}y()}else for(const P of x?[1]:[-1,1]){d(P);const L=x?i-.019:m-.013,T=x?0:P*(m*.5+.002),V=o?P*.038:0,A=o?"silver":x?"wood":r==="gate"?"dark":h;if(r==="gate"){for(let N=1;N<=13;N++){const E=T+L*(N/14-.5);f(N%4?"metal":"rust",E,a*.5,0,.024,a-.131,.025),f("ochre",E,a-.237,0,.032,.163,.036)}for(const N of[.22,.9,1.12,a-.33])f(h,T,N,0,L,.06,.051);f("metal",T,1,0,L,.165,.029);for(let N=0;N<10;N++)f(N%2?"dark":"ochre",T+L*((N+.5)/10-.5),1,0,L*.097,.154,.036)}else if(o){f("frosted",T,a*.5,V,L-.05,a-.099,.017);for(let N=1;N<=12;N++)f("frosted",T+L*(N/13-.5),a*.5,V,.009,a-.103,.024);for(let N=0;N<3;N++)f("cream",T,1.31+.043*N,V,L-.028,.018,.027)}else if(x){f("wood",T,a/2,0,L-.022,a-.045,.019);const N=L/19;for(let E=0;E<19;E++){const D=T+N*(E-9);f("wood",D,.567,0,N-.003,1.03,.031),f("wood",D,1.681,0,.023,a-1.18,.034),E%2===1&&f("mint",D,1.54,0,.032,.195,.037)}for(const E of[.157,.902,1.094,1.492,1.586,2.08])f("wood",T,E,0,L,.047,.044);for(let E=0;E<15;E++)f("wood",T,1.198+E*.069,0,L-.045,.046,.03,.397);if(t.id==="flat"){for(const C of[-1,1])f("dark",C*.129,1.628,.029,.032,.114,.014),f("brass",C*.737,1.657,.026,.01,1.111,.012),f("brass",C*.737,.568,.019,.01,.943,.01);f("brass",0,1.628,.04,.331,.164,.01),f("enamel",0,1.628,.046,.321,.154,.004);for(const C of[-1,1])f("brass",0,1.628+C*.064,.049,.289,.0028,.002),f("brass",C*.145,1.628,.049,.0028,.13,.002),v("brass",C*.127,1.628,.05,.006,.005,"n",12),f("dark",C*.127,1.628,.0529,.007,.0014,.001);const E=ml(),D=new Fr(E,{depth:3,bevelThickness:.9,bevelSize:1.2,bevelSegments:1,curveSegments:5});s(D.scale(.001,.001,.001),"brass",-.092,1.588,.048);const U=new Rr(E,5);s(U.scale(.001,.001,.001),"opal",-.092,1.588,.052);const B=m-.165;f("brass",B,1.31,.034,.131,.199,.025),f("dark",B,1.31,.05,.121,.189,.009),f("pilot",B,1.365,.055,.069,.006,.002);for(const C of[.018,.026,.034])s(new Hn(C,.0016,4,16,Math.PI*1.36).rotateZ(-.56),"silver",B,1.295,.056);v("pilot",B,1.295,.056,.006,.002,"n",12)}}else{f(w?"wood":h,T,a/2,0,L-.025,a-.056,.039);for(const N of[-1,1]){const E=N*.026,D=w?"wood":"metal";f(h,T,.588,E,L-.106,.914,.021),f(h,T,(a+1.059)/2,E,L-.106,a-1.25,.02);for(const U of[.135,1.041,a-.112])f(D,T,U,N*.038,L-.069,.032,.018);w||f("cream",T,1.197,N*.038,L-.056,.067,.012),f("dark",T,a-.526,N*.04,L*.71,.548,.014);for(let U=0;U<8;U++)f(U===6&&!w?"rust":h,T,a-.743+U*.064,N*.056,L*.697,.045,.021,.423*N);for(let U=0;U<3;U++)f("metal",T+(U-1)*L*.24,.616,N*.036,.015,.707,.013);for(const U of[-1,1])for(const B of[.18,.993,a-.155])v("brass",T+U*(L*.5-.091),B,N*.038,.008,.011,"n",6)}}for(const N of[-1,1])f(A,T+N*(L/2-.021),a/2,V,.042,a-.025,o?.03:.075),f(A,T,N<0?.061:a-.049,V,L,.076,o?.036:.076);const I=o?T-L*.5+.061:_1(t,P,0);if(!o||P===-1)for(const N of[-1,1]){const E=o?"silver":"brass";f("dark",I,1.036,V+N*.04,.059,.372,.016);for(const D of[.9,1.175])v(E,I,D,V+N*.065,.016,.052);v(E,I,O0.height,V+N*O0.depth,O0.radius,O0.length,"v",10),o||v("brass",I,.805,N*.044,.022,.019,"n",12)}y()}const[[,k]]=i0({parts:n}),M=k.attributes.position,z=M.array.slice();M.setUsage(Rt),k.boundingSphere=new k0(new fe(t.x,t.y+a/2,t.z),Math.hypot(i*(x?1.53:1.04),a*.55));const S=new Re(k,e);S.name="Door • "+t.name;let q=-1;function F(P){if(P===q)return!1;q=P;const L=p?1:t.axis==="x"?2:0;for(const{leaf:T,first:V,last:A}of u){const I=y1(t,T,P);for(let N=V+L;N<A;N+=3)M.array[N]=p?Math.min(z[N]+I,t.y+a-.024):z[N]+I}return M.clearUpdateRanges(),M.addUpdateRange(u[0].first,M.array.length-u[0].first),M.needsUpdate=!0,P===0||P===1}return F(1),{mesh:S,move:F}}function gl(t,e){const n=Zt.map(b=>vl(b,e)),u=new Et;u.name="Shutters and gates";for(const{mesh:b}of n)u.add(b);return t.add(u),function(g){var i;let l=!1;for(let a=0;a<n.length;a++)n[a].move(((i=g==null?void 0:g.list[a])==null?void 0:i.f)??1)&&(l=!0);return l}}function bl(t,e){const n=new wo().copy(new s0(.315,.315));let u=[];for(let l of[-1,1])for(let i=0;i<5;i++)u.push(21.43+i*1.11,2.524,-10+l*2.693);n.setAttribute("centre",new zn(new Float32Array(u),3)),n.instanceCount=10;const b=new Re(n,new yt({uniforms:e,side:On,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
 void main(){
  float r=length(p),aa=clamp(fwidth(r),.002,.1);
  if(r>1.)discard;
  float a=atan(p.y,p.x+.00001);
  float phase=a-rotor*(1.+.017*sin(delay))+delay;
  float v=fract(9.*(phase+.76*r*r)*.159155);
  float edge=min(v,.72-v);
  float blade=smoothstep(-aa*2.,aa*2.,edge);
  float wash=pow(max(.0,cos(a+v*.81-1.1)),4.);
  // A rolled leading edge catches the service light. The original
  // stationary, modelled wire cage sits in front of the impeller.
  float lip=1.-smoothstep(.0,.038+aa,abs(edge));
  vec3 x=mix(vec3(.003,.006,.008),vec3(.054,.105,.126)*(.35+.74*wash+.75*lip),blade);
  x*=.53+.47*smoothstep(.26,.78,r);
  if(r<.316){
   float ridge=cos(135.*r)*(1.-smoothstep(.008,.033,aa));
   x=vec3(.082,.107,.121)*(.58+.29*cos(2.*a)+.08*ridge);
   if(r<.167)x=vec3(.012,.02,.027);
   if(abs(r-.216)<.012)x=vec3(.21,.119,.061);
   if(r<.124&&abs(p.x)<.054)x=vec3(.21,.258,.255);
  }
  float rim=1.-smoothstep(.012,.021+aa,abs(r-.906));
  float gap=smoothstep(-.994,-.965,cos(8.*a));
  x+=vec3(.048,.94,1.42)*supply*rim*gap;
  x+=vec3(.013,.066,.083)*supply*exp(-16.*abs(r-.9));
  gl_FragColor=vec4(x,1.);}`}));b.frustumCulled=!1,t.add(b);const g=new Ha(new st(.092,.092,2.39,20),new yt({uniforms:e,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let l=0;l<2;l++)g.setMatrixAt(l,new $e().makeTranslation(26.84,1.705,-10+(l?-.677:.677)));t.add(g)}const xl={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function yl(t,e){const n=[],u=[],b=Math.PI;let g=0;function l(d,y){y.translate(qs,0,0),n.push({g:y,o:{},mat:xl[d],gain:.932+.061*Math.cos(g)}),g+=y.attributes.position.count}function i(d,y,k,M,z,S,q,F=0,P=0,L=0){const T=new St(z,S,q);(F||P||L)&&T.applyMatrix4(new $e().makeRotationFromEuler(new Kt(F,P,L))),l(d,T.translate(y,k,M))}function a(d,y,k,M,z=7){const S=new fe(...k).sub(new fe(...y)),q=new st(M,M,S.length(),z);q.applyQuaternion(new Qt().setFromUnitVectors(new fe(0,1,0),S.normalize())),l(d,q.translate(...y.map((F,P)=>(F+k[P])*.5)))}function h(d,y,k,M,z,S,q=!1){const F=new Hn(z,S,4,16);q&&F.rotateY(b/2),l(d,F.translate(y,k,M))}i("black",0,1.043,0,2.042,.276,8.379),i("blue",0,1.189,0,2.264,.143,8.611),i("cream",0,1.255,0,2.299,.053,8.61),i("black",0,.712,0,1.652,.592,2.419),i("oxblood",0,2.172,-1.597,1.686,1.831,5.105),i("cream",0,2.056,-1.615,1.714,.202,5.115),i("metal",0,3.106,-1.611,1.771,.109,5.236),i("black",0,3.181,-.311,.55,.116,.511),a("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),a("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const d of[-3.282,-1.956]){a("black",[0,3.132,d],[0,3.199,d],.571,16);for(let y=-6;y<=6;y++)i("metal",y*.079,3.205,d,.029,.042,2*Math.sqrt(.296-(y*.079)**2))}i("red",0,2.421,2.143,2.107,2.309,2.361),i("metal",0,3.604,2.166,2.236,.116,2.688),i("cream",0,2.05,2.141,2.144,.217,2.395),i("red",0,1.854,3.735,2.005,1.151,.923),i("cream",0,2.384,3.756,2.026,.093,.936),i("red",0,3.629,3.401,2.281,.061,.404,-.116),i("black",0,2.995,3.355,1.914,.881,.08);for(const d of[-1,1]){i("glass",d*.473,2.997,3.401,.864,.789,.025),i("black",d*1.075,2.994,2.437,.067,.908,1.363),i("glass",d*1.118,2.995,2.437,.033,.804,1.261),i("silver",d*1.136,2.987,2.477,.026,.828,.047),i("metal",d*1.084,2.417,1.384,.094,1.989,.638),i("blue",d*1.147,2.418,1.384,.037,1.947,.574),i("glass",d*1.172,2.965,1.384,.023,.819,.453),a("silver",[d*1.178,2.163,1.538],[d*1.178,2.163,1.296],.019),a("black",[d*.799,2.574,3.432],[d*.32,3.124,3.432],.016),a("metal",[d*.194,2.971,3.434],[d*.548,3.349,3.434],.017),a("cream",[d*.805,3.636,2.69],[d*.805,3.712,2.69],.061),a("brass",[d*.805,3.736,2.526],[d*.805,3.736,2.996],.052),a("black",[d*.805,3.736,2.996],[d*.805,3.736,3.081],.093),i("cream",d*.471,1.859,4.209,1.043,.172,.029,0,0,d*.376),i("cream",1.013*d,2.045,3.755,.035,.212,.913);const y=.692*d;a("black",[y,2.146,4.18],[y,2.146,4.288],.138,12),h("silver",y,2.146,4.296,.132,.021),a("lamp",[y,2.146,4.284],[y,2.146,4.303],.113,12),a("black",[y,1.658,4.212],[y,1.658,4.271],.068,10),a("marker",[y,1.658,4.261],[y,1.658,4.274],.049,10),a("marker",[y,2.774,-4.219],[y,2.774,-4.134],.084,10);for(let M=0;M<5;M++){const z=.457-M*.998;i("metal",d*.864,2.588,z,.046,.764,.904),i("black",d*.897,2.588,z,.022,.671,.824),i("red",d*.866,1.632,z,.056,.537,.906);for(let S=0;S<7;S++)i(S===1?"rust":"blue",d*.921,2.319+.091*S,z,.064,.035,.785,0,0,.28*d);i("silver",d*.899,1.823,z,.023,.031,.21)}for(let M=0;M<7;M++){const z=.823-.802*M;a("metal",[1.095*d,1.263,z],[1.095*d,2.105,z],.019),a("rust",[1.095*d,1.27,z],[1.095*d,1.407,z],.047)}a("yellow",[d*1.095,2.105,-4.067],[d*1.095,2.105,.839],.026);for(let M=0;M<4;M++)i("silver",d*1.134,.518+M*.201,1.396,.127,.047,.534);a("yellow",[d*1.185,1.154,1.829],[d*1.185,2.396,1.829],.022),a("rust",[d*.89,.671,-1.051],[d*.89,.671,1.05],.155,10),i("red",0,.856,d*4.206,2.164,.589,.174),i("black",0,.529,d*4.259,1.917,.182,.099),i("black",0,.785,d*4.484,.324,.35,.453),i("rust",0,.782,d*4.669,.42,.29,.129);for(let M=-4;M<=4;M++)i(M%2?"yellow":"black",M*.226,.661,d*4.311,.222,.19,.037,0,0,-.482);for(const M of[-1,1])a("black",[M*.698,.965,d*4.27],[M*.698,.965,d*4.511],.088),a("metal",[M*.698,.965,d*4.506],[M*.698,.965,d*4.57],.15,10),a("rubber",[M*.392,.939,d*4.26],[M*.346,.536,d*4.497],.027),a("brass",[M*.346,.526,d*4.497],[M*.386,.484,d*4.468],.038);const k=d*2.537;i("metal",0,.8,k,1.673,.248,2.286);for(const M of[-1,1]){i("metal",M*.94,.621,k,.145,.232,1.751);for(let z=0;z<4;z++)i("rust",M*.951,.711+z*.063,k,.174,.037,.726-z*.097);i("metal",M*.929,.848,k,.212,.097,.434)}}i("black",0,2.108,4.242,.778,.323,.061);for(const d of[-1,1]){const y=d*.139;for(const k of[1.99,2.225])i("cream",y,k,4.282,.18,.033,.026);i("cream",y+.085,2.107,4.283,.032,.238,.024),d<0?i("cream",y-.085,2.107,4.283,.032,.238,.024):i("cream",y,2.107,4.283,.181,.028,.022)}const r=.397,m=.219+r;for(const d of[-3.319,-1.755,1.755,3.319]){const y=g*3;a("black",[-.718,m,d],[.718,m,d],.087,8);for(const k of[-1,1]){a("black",[.465*k,m,d],[.654*k,m,d],r,16),h("silver",k*.604,m,d,.368,.032,!0),a("rust",[.652*k,m,d],[.745*k,m,d],.148,9);for(let M=0;M<8;M++){const z=M*b/4;a("metal",[k*.691,m+.134*Math.sin(z),d+.134*Math.cos(z)],[k*.691,m+.344*Math.sin(z),d+.344*Math.cos(z)],.033,5)}i("yellow",.716*k,m+.276,d,.022,.094,.062)}u.push({first:y,last:g*3,z:d})}const[[,p]]=i0({parts:n}),o=p.attributes.position,w=p.attributes.normal,x=o.array.slice(),c=w.array.slice();o.setUsage(Rt),w.setUsage(Rt),p.boundingSphere=new k0(new fe(qs,1.92,0),5.38);const s=new Re(p,e);s.name="Hẻm Tàu • 03",t.add(s);let f=NaN;function v(d,y){const{z:k}=V2(d);if(f===k)return;const M=(k+33.81)/r,z=Math.cos(M),S=Math.sin(M);for(let q=2;q<u[0].first;q+=3)o.array[q]=x[q]+k;for(const q of u)for(let F=q.first+1;F<q.last;F+=3){const P=x[F]-m,L=x[F+1]-q.z;o.array[F]=m+z*P-S*L,o.array[F+1]=k+q.z+z*L+S*P,w.array[F]=z*c[F]-S*c[F+1],w.array[F+1]=z*c[F+1]+S*c[F]}w.clearUpdateRanges(),w.addUpdateRange(u[0].first,w.array.length-u[0].first),o.needsUpdate=w.needsUpdate=!0,p.boundingSphere.center.z=k,f=k}return v(0),v}function wl(t,e){const n=new Et;n.name="M1 • suburban express",t.add(n),n.position.z=ji;let u;function b(){const g=[];function l(r,m,p,o,w){g.push({g:m.translate(p,o,w),mat:Vn[r],gain:.98,o:{}})}const i=(r,m,p,o,w,x,c)=>l(r,new St(w,x,c),m,p,o),a=(r,m,p,o,w,x=.025)=>l(r,new st(x,x,w,8),m,p,o),h=r=>{const[[,m]]=i0({parts:g}),p=m.attributes.params;for(let w=0;w<p.count;w++)p.setX(w,-3);const o=new Re(m,e);return o.name=r,n.add(o),g.length=0,o};i("rubber",0,-.084,0,15.55,.15,2.95),i("cream",0,2.713,0,15.56,.139,2.96),i("bluePaint",0,2.917,0,14.72,.31,2.55);for(const r of[-1,1]){i("midnight",r*7.705,1.33,0,.125,2.69,2.91),i("black",r*7.705,-.294,0,.107,.473,2.84),i("ivory",r*7.79,1.26,0,.049,2.46,2.42),i("midnight",r*7.83,1.6,0,.04,1.19,2.25),i("led",r*7.866,.52,.825,.015,.158,.364),i("alarm",r*7.866,.52,-.825,.015,.123,.264),i("led",0,2.605,r*.897,14.83,.046,.132),i("metal",0,2.413,r*.728,14.77,.051,.048);for(let m=-9;m<=9;m++){const p=m*.741;a("black",p,2.307,r*.728,.219,.012),l("mustard",new Hn(.089,.015,6,14),p,2.091,r*.728)}for(const m of[-1,1]){const p=m*1.441;i("ivory",r*4.382,.444,p,6.654,.896,.087),i("bluePaint",r*4.382,.598,p-.061*m,6.647,.247,.069),i("yellow",r*4.382,.824,p-.061*m,6.647,.032,.067),i("bluePaint",r*4.382,.598,p+.061*m,6.647,.247,.069),i("ivory",r*4.382,2.375,p,6.654,.624,.087),i("midnight",r*4.377,2.144,p,6.639,.178,.109);for(let o=0;o<4;o++){const w=r*(1.17+o*2.132);i("midnight",w,1.494,p,.233,1.258,.113),i("metal",w,1.487,p,.073,1.256,.126)}i("bluePaint",r*4.33,.49,m*1.092,5.85,.144,.505),i("bluePaint",r*4.33,.72,m*1.322,5.85,.463,.113);for(let o=0;o<9;o++)i("black",r*(1.731+.647*o),.57,m*1.092,.016,.011,.504);for(const o of[1.169,3.445,6.912])a("metal",r*o,1.364,m*.796,2.628);for(const o of[5.14,6.38])l("black",new st(.372,.372,.138,20).rotateX(Math.PI/2),r*o,-.478,m*.72)}}i("midnight",0,1.31,1.44,2.135,2.631,.091),i("midnight",0,2.45,-1.44,2.19,.413,.094),i("led",0,2.414,-1.38,1.18,.055,.013),i("led",0,2.414,-1.5,1.18,.055,.013),h("M1 · body"),u=[-1,1].map(r=>{i("metal",0,.361,0,1.044,.722,.062),i("bluePaint",0,.481,0,1.044,.19,.073),i("metal",0,2.14,0,1.044,.222,.062);for(const m of[-1,1])i("metal",m*.478,1.416,0,.087,1.502,.069),i("rubber",m*.438,1.397,0,.031,1.346,.074),i("mustard",m*.505,1.073,0,.03,2.052,.076);return i("rubber",0,2.01,0,.856,.051,.073),i("rubber",0,.734,0,.856,.046,.073),h("M1 · sliding door "+r)})}return(g,l)=>{if(n.visible=!!g||l.z>180,!n.visible)return;u||b(),n.position.x=(g==null?void 0:g.x)??Li(l).x;const i=.529+.989*((g==null?void 0:g.open)??0);u[0].position.set(-i,0,-1.33),u[1].position.set(i,0,-1.33)}}const kl={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},Co=.646,P1=.636,D0=(...t)=>new fe(...t),e0=(t,e,n)=>{const u=Math.min(1,Math.max(0,(n-t)/(e-t)));return u*u*(3-2*u)};function Ml(){const t=[],e=[];let n=0;function u(m,p,o,w,x){m.translate(o,w,x),t.push({g:m,mat:kl[p],gain:1,o:{}}),n+=m.attributes.position.count*3}function b(m,p,o,w,x,c,s){u(new St(x,c,s),m,p,o,w)}function g(m,p,o,w,x,c,s=!1,f=12){const v=new st(x,x,c,f);s&&v.rotateZ(Math.PI/2),u(v,m,p,o,w)}function l(m){const p=n,o=new $e;return m(),e.push({start:p,end:n,m:o}),o}const i=Ar.map((m,p)=>{const o=p%2?"orange":"yellow",w=l(()=>{g("iron",0,-.098,0,.179,.188),b(o,0,-.013,0,.284,.184,.213),g("wire",0,0,0,.14,.324,!0,18);for(const v of[-1,1])g("silver",v*.162,0,0,.103,.038,!0)}),x=[Co,P1].map((v,d)=>l(()=>{b(o,0,v/2,0,.144,v,.118),b("iron",0,v*.518,-.067,.099,v*.639,.022),g("wire",-.084,v*.516,.017,.018,v*.839,!1,7),g("silver",.094,v*.509,0,.022,v*.712,!1,7),g("brass",.094,v*.647,0,.028,v*.215);for(const y of[.135,v-.139])b("wire",0,y,0,.218,.03,.129);g("iron",0,v,0,d?.099:.128,.206,!0,16);for(const y of[-1,1])g(o,y*.113,v,0,d?.073:.109,.033,!0),g("silver",y*.133,v,0,.049,.021,!0),g("wire",y*.149,v,0,.022,.013,!0,6)})),c=l(()=>{g("iron",0,-.088,0,.076,.114),g("silver",0,-.143,0,.069,.066),b("wire",0,-.183,0,.234,.064,.143),b("led",0,-.182,.073,.057,.014,.006),b("led",0,-.182,-.073,.057,.014,.006)}),s=[-1,1].map(v=>l(()=>{b("silver",0,-.238,0,.026,.105,.059),b("brass",-v*.01,-.28,0,.02,.023,.059)})),f=l(()=>{b("wire",0,0,0,.138,.025,.133),b("silver",0,.014,0,.103,.006,.092);for(const v of[-1,1])b("brass",0,0,v*.066,.104,.012,.007)});return{cell:m,base:w,links:x,wrist:c,fingers:s,die:f}}),a=[-1,1].map(m=>l(()=>{b("face",0,1.2,0,.104,2.388,.937);for(const p of[-1,1]){b("enamel",p*.052,.626,0,.028,.952,.81),b("wire",p*.052,1.794,0,.031,.744,.805);for(let o=0;o<8;o++)b("iron",p*.075,1.51+o*.082,0,.032,.047,.769);b("chalk",p*.057,1.27,0,.024,.089,.942),b("wire",p*.081,1.269,0,.027,.021,.941);for(let o=0;o<8;o++)b(o%2?"yellow":"wire",p*.057,.12,(o-3.5)*.111,.03,.087,.111);b("brass",p*.087,.911,-m*.337,.038,.332,.039),b("hot",p*.058,2.229,-m*.301,.015,.018,.236)}b("wire",0,1.2,-m*.472,.114,2.395,.022)})),h=l(()=>{for(let m=0;m<5;m++){const p=m*.127;b(m===0?"led":"silver",.532*Math.cos(p),.532*Math.sin(p),0,.034,.048,.049)}}),[[,r]]=i0({parts:t});return r.boundingSphere=new k0(D0(38.16,1.43,29.15),9.87),{g:r,bones:e,arms:i,door:a,halo:h}}function zl(t,e){const{base:n,links:u,wrist:b,fingers:g,die:l,cell:[i,a,h]}=t,r=e0(.035,.081,e)-e0(.532,.58,e),m=e0(.143,.449,e)-e0(.641,.951,e),p=e0(.082,.207,e)-e0(.385,.509,e)+e0(.582,.708,e)-e0(.891,1,e),o=D0(i,1.495,a-.417*h),w=D0(i+1.028*(m-.5),1.419+.316*p,a+.295*h),x=w.clone().sub(o),c=x.length();x.divideScalar(c);const s=D0(x.z,0,-x.x).normalize(),f=D0().crossVectors(x,s),v=(Co*Co-P1*P1+c*c)/(2*c),d=o.clone().addScaledVector(x,v).addScaledVector(f,Math.sqrt(Math.max(0,Co*Co-v*v)));function y(M,z,S){const q=D0().subVectors(S,z).normalize();M.makeBasis(s,q,D0().crossVectors(s,q)).setPosition(z)}n.makeRotationY(Math.atan2(x.x,x.z)).setPosition(o),y(u[0],o,d),y(u[1],d,w),b.makeTranslation(w.x,w.y,w.z);for(let M=0;M<2;M++)g[M].makeTranslation(w.x+(M*2-1)*(.116-.027*r),w.y,w.z);const k=e>.065&&e<.551;l.makeTranslation(k?w.x:i-.514,k?w.y-.297:1.12,w.z)}function Pl(t,e){const{g:n,bones:u,arms:b,door:g,halo:l}=Ml(),i=new Re(n,e);i.name="Assembly • two-link arms, transfer halo and secure sliding gate",t.add(i);const{position:a,normal:h}=n.attributes;a.setUsage(Rt),h.setUsage(Rt);const r=a.array,m=h.array,p=r.slice(),o=m.slice();let w=null,x=0,c=0,s=0,f=!0;function v(d,y={}){var F;const k=w===null?0:Math.min(.12,Math.max(0,d-w));w=d;const M=y.authorized?1:0,z=s;s+=Math.max(-k*1.73,Math.min(k*1.73,M-s));const S=Math.min(1,Math.max(0,y.supply??1));c+=k*S*(y.chips?.364:.214),x+=k*S*(y.upload?3.3:.415);const q=(F=y.body)==null?void 0:F.p;if(!(!f&&q&&(q.x<21||q.z<10||q.z>46))&&!(!f&&!S&&s===z)){f=!1;for(let P=0;P<b.length;P++)zl(b[P],(c+P*.284)%1);for(let P=0;P<2;P++)g[P].makeTranslation(45.6,0,29+(P*2-1)*(.475+e0(0,1,s)*.979));l.makeRotationZ(x).setPosition(40.593,1.5,32.592);for(const{start:P,end:L,m:T}of u){const V=T.elements;for(let A=P;A<L;A+=3){const I=p[A],N=p[A+1],E=p[A+2],D=o[A],U=o[A+1],B=o[A+2];for(let C=0;C<3;C++)r[A+C]=I*V[C]+N*V[C+4]+E*V[C+8]+V[C+12],m[A+C]=D*V[C]+U*V[C+4]+B*V[C+8]}}a.needsUpdate=h.needsUpdate=!0}}return v(0),v}const Ja=0,e1=1,Fo=2;function Sl(t,e,n){if(e==="outbound"||e==="inbound"){if(!n||n.dir!==-1)return Fo;if(e==="outbound"){if(n.from!==t||n.done>=n.outSpan)return Fo}else{if(n.to!==t||n.done<n.outSpan)return Fo;if(n.remaining>=n.inSpan+17)return n.remaining<n.inSpan+25?e1:Fo}return n.crossingBusy?e1:Ja}return(n==null?void 0:n.from)!==t||n.dir!==e||n.crossingBusy?Ja:n.phase==="up"&&n.vertical>.85?e1:n.phase==="merge"?Fo:Ja}function Al(){const t=[];function e(u,b=0){u.setAttribute("tag",new it(new Int8Array(u.attributes.position.count).fill(b),1)),t.push(u)}const n=(u,b,g,l,i,a)=>e(new St(u,b,g).translate(0,l,i),a);n(.079,.35,.078,.52,0,-3),n(.165,.037,.1,.686,0,-3),n(.317,.766,.155,0,0),n(.296,.738,.015,0,.082,-2),n(.274,.718,.011,0,.092);for(let u=0;u<3;u++){const b=(1-u)*.231;e(new st(.102,.106,.031,16).rotateX(Math.PI/2).translate(0,b,.108),-1),e(new Nr(.089,16).translate(0,b,.125),u+1),e(new st(.107,.107,.101,12,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).translate(0,b,.153))}return Ko(t)}function Tl(t,e){const n=[];for(const a of Ii){let x=function(f,v,d,y,k,M=1){const z=new $e().makeRotationY(k);z.scale(new fe(M,M,M)).setPosition(r+v*o+y*w,p+d,m-v*w+y*o),n.push({st:a,role:f,matrix:z})};const{yaw:h,deckX:r,deckZ:m,y:p}=a,o=Math.cos(h),w=Math.sin(h);for(const f of[-1,1])x(f,.709,1.59,-f*1.422,h+(f<0?Math.PI:0),.68);x("inbound",-1.01,2.13,1.422,h);const c=ba(a.s-a.before,o2-.07),s=new $e().makeRotationY(c.yaw).setPosition(c.x,c.y+1.74,c.z);n.push({st:a,role:"outbound",matrix:s})}const u=Al(),b=new zn(new Uint8Array(n.length),1);b.setUsage(Rt),u.setAttribute("aspect",b);const g=new yt({uniforms:e,side:On,vertexShader:`
  attribute float tag,aspect;
  varying vec3 paint;
  uniform float night;
  void main(){
   vec3 v=position;
   // 0..2 suspended, 3..5 mast, 6..8 and 9..11 side clamps.
   if(tag== -3.){
    if(aspect>=6.)v.xy=vec2((aspect<9.?1.:-1.)*.65*v.y,v.x);
    else if(aspect>=3.)v.y=-v.y;
   }
   vec4 p=modelViewMatrix*instanceMatrix*vec4(v,1.);
   float k=tag-1.;
   vec3 metal=tag== -2.?vec3(.82,.49,.12):tag< -.5?vec3(.15,.17,.2):vec3(.025,.034,.045);
   vec3 lamp=k<.5?vec3(1.,.016,.003):k<1.5?vec3(1.,.36,.014):vec3(.009,1.,.37);
   paint=tag>0.?lamp*(k==mod(aspect,3.)?7.:.023):metal*(.82+normal.y*.3-night*.52);
   gl_Position=projectionMatrix*p;
  }`,fragmentShader:`
  varying vec3 paint;
  void main(){gl_FragColor=vec4(paint,1.);}
 `}),l=new Ha(u,g,n.length);l.name="Skyway · merge signals",l.frustumCulled=!1;const i=new Et;return i.add(l),t.add(i),(a,h)=>{const r=h==null?void 0:h.position;if(l.count=0,!r||r.y>10)for(const{st:m,role:p,matrix:o}of n){if(r&&(m.deckX-r.x)**2+(m.deckZ-r.z)**2>48**2)continue;const w=l.count++;l.setMatrixAt(w,o);const x=Sl(m,p,a),c=p==="inbound"?0:p==="outbound"?3:p===1?6:9;b.setX(w,c+x)}l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=b.needsUpdate=!0)}}function jl(t,e,n){const u=[],b=[],g=Math.PI*2;function l(d,y,k,M){u.push(...y,...k,...M),b.push(d,d,d)}function i(d,y,k){for(let M=0;M<y.length;M++){const z=(M+1)%y.length;l(d,y[M],k[M],k[z]),l(d,y[M],k[z],y[z])}}function a(d,y){for(let k=1;k<y.length-1;k++)l(d,y[0],y[k],y[k+1])}function h(d,y){const k=S=>y.map(([q,F,P])=>[S*P,F,q]),M=k(-1),z=k(1);i(d,M,z),a(d,M),a(d,z.reverse())}const r=(d,y,k,M,z,S,q=0)=>Array.from({length:d},(F,P)=>{const L=q+P*g/d;return[y+z*Math.cos(L),k,M+S*Math.sin(L)]});for(const d of[-.59,.59]){const y=k=>Array.from({length:8},(M,z)=>[k,.26+.26*Math.cos(z*g/8),d+.26*Math.sin(z*g/8)]);i(0,y(-.055),y(.055));for(const k of[-.055,.055])a(7,[[k,0,d-.26],[k,.52,d-.26],[k,.52,d+.26],[k,0,d+.26]])}h(1,[[-.432,.19,.112],[.198,.19,.143],[.763,.55,.151],[.753,.724,.179],[-.018,.745,.193]]),h(8,[[-.645,.251,.073],[-.291,.215,.119],[-.346,1.01,.208],[-.619,1.03,.135]]);const m=r(6,0,.715,.083,.163,.15),p=r(6,0,1.271,-.031,.212,.176);i(2,m,p),a(2,p);const o=r(5,0,1.272,-.063,.115,.122,-Math.PI/2),w=r(5,0,1.486,-.071,.158,.188,-Math.PI/2);i(3,o,w),a(3,o);for(let d=0;d<5;d++)l(3,w[d],w[(d+1)%5],[0,1.626,-.057]);for(const d of[-1,1]){const y=r(3,d*.176,.575,-.244,.089,.104,-Math.PI/2),k=r(3,d*.167,.27,-.193,.09,.179,-Math.PI/2);i(9,y,k);const M=r(3,d*.219,1.019,-.143,.082,.1,Math.PI/2),z=r(3,d*.19,.992,-.444,.063,.062,Math.PI/2).map(([S,q,F])=>[S,q+F+.444,-.444]);i(2,M,z),a(2,z);for(let S=0;S<3;S++){const q=(S+1)%3;l(9,y[S],y[q],[d*.116,.802,.143]),l(2,M[S],M[q],[d*.176,1.273,-.026])}}h(4,[[.477,.707,.247],[.883,.707,.247],[.883,1.182,.247],[.477,1.182,.247]]);function x(d,y,k,M,z,S){const q=[-M/2,k-z/2,y],F=[M/2,k-z/2,y],P=[M/2,k+z/2,y],L=[-M/2,k+z/2,y];l(d,q,F,P),l(d,P,L,q),l(d,q,L,[-M/2,k,y-S*.106]),l(d,P,F,[M/2,k,y-S*.106])}x(5,-.634,.946,.262,.118,-1),x(6,.765,.613,.252,.098,1);const c=new wt;c.setAttribute("position",new Ke(u,3)),c.setAttribute("piece",new W0(b,1)),c.computeVertexNormals();const s=d=>new zn(new Float32Array(n*d),d).setUsage(Rt);c.setAttribute("trim",s(3));const f=new yt({glslVersion:M0,side:On,uniforms:e,vertexShader:`
   in float piece;
   in vec3 trim;
   uniform vec3 sun,sunlight;
   uniform float night;
   out vec3 lit,local;
   flat out float part,nearby;
   flat out float wheelAngle;
   void main(){
    float kind=floor(trim.x/3.);
    vec3 p=position,paint=instanceColor,cargo=paint;
    if(piece==8.&&kind==0.)p.x*=.55+.46*smoothstep(.74,.9,p.y);
    part=piece;local=p;
    vec3 delta=instanceMatrix[3].xyz-cameraPosition;
    nearby=dot(delta,delta)<225.?1.:0.;
    wheelAngle=trim.z;
    // Morph the same 12 triangles to match the close bike's load. The
    // market basket rides under the front lamp, everything else aft.
    if(piece==4.){
     float slot=trim.x-kind*3.;
     if(slot==2.&&kind<2.){gl_Position=vec4(2.,2.,2.,1.);return;}
     vec3 tarp=vec3(.017,.115,.24);
     float top=step(1.,p.y);
     p.z-=.025;
     if(trim.x==0.){
      p.x*=1.16;p.y=.685+.36*top;cargo=mix(vec3(.18,.12,.06),tarp,top);
     }else if(trim.x==1.){
      p.x*=1.-.18*top;p.y=.79+.45*top;cargo=vec3(.478,.296,.141);
     }else if(trim.x==3.){
      p.x*=1.09;p.y=.79+.49*top;cargo=mix(vec3(.39,.041,.023),vec3(.95,.46,.043),top);
     }else if(trim.x==4.){
      p.x*=.69;p.y=.625+.24*top;p.z=-.688+.63*(p.z-.655);cargo=vec3(.135,.18,.052);
     }else if(trim.x==6.){
      p.y=.795+.45*top;p.x*=1.067-.24*top;cargo=tarp;
     }else if(trim.x==7.){
      p.y=.79+.47*top;p.x*=1.1;cargo=mix(vec3(.061,.175,.099),tarp,top);
     }else cargo=mix(paint,vec3(.9,.81,.63),.35*top);
    }
    vec4 wp=modelMatrix*instanceMatrix*vec4(p,1.);
    vec3 n=normal;
    if(piece==2.&&p.y>.7)n=normalize(vec3(p.x,(p.y-1.)*.45,p.z+.03-(1.271-p.y)*.2));
    if(piece==3.)n=normalize(p-vec3(0.,1.45,-.061));
    if(piece==7.)n=vec3(sign(p.x),0.,0.);
    n=mat3(instanceMatrix)*n;
    vec3 albedo=vec3(.025,.032,.033);
    if(piece==1.||piece==8.)albedo=paint;
    if(piece==7.)albedo=vec3(.41,.46,.49);
    if(piece==9.)albedo=vec3(.05,.066,.084);
    if(piece==2.)albedo=kind==2.?paint*.67:mix(vec3(.025,.046,.065),paint,.17);
    if(piece==3.)albedo=mix(paint,vec3(.88,.79,.56),.61);
    if(piece==4.)albedo=cargo;
    lit=albedo*(mix(vec3(.27,.32,.42),vec3(.052,.077,.11),night)
                +.24*sunlight*max(0.,dot(n,sun)));
    if(piece==1.||piece==3.||piece==8.)lit+=vec3(.025,.044,.069)*max(0.,n.y);
    if(piece==5.||piece==6.){
     float front=dot(-instanceMatrix[2].xyz,normalize(cameraPosition-wp.xyz));
     vec3 head=kind==0.?vec3(1.,.69,.34):vec3(.77,.93,1.);
     lit=piece==5.?head*(2.3+9.7*pow(max(0.,front),2.))
                  :vec3(1.,.022,.006)*(2.+trim.y*6.);
    }
    gl_Position=projectionMatrix*viewMatrix*wp;
   }`,fragmentShader:`in vec3 lit,local;flat in float part,nearby,wheelAngle;out vec4 color;
   void main(){
    vec3 c=lit;
    if(part==7.){
     float r=length(vec2(local.y-.26,abs(local.z)-.59));
     if(r>.26)discard;
     float rim=1.-smoothstep(.173,.192,r);
     c*=.063+rim*(.35+.9*smoothstep(.137,.155,r)+.85*(1.-smoothstep(.041,.068,r)));
     if(nearby>.5){
      if(r>.058&&r<.148){
       float spoke=abs(sin(3.*(atan(local.y-.26,local.z-.59*sign(local.z))-wheelAngle)));
       c*=1.-.88*smoothstep(.15,.29,spoke);
      }
      if(r<.026)c*=.21;
      if(abs(r-.197)<.005)c+=vec3(.036,.044,.05);
     }
    }
    if(part==3.&&local.y<1.502&&local.y>1.335&&local.z<-.073)c=c*.096+vec3(.009,.023,.031);
    if(part==1.&&local.y>.666)c=c*.09+vec3(.006);
    if(part==2.&&local.y>1.16&&local.y<1.189&&local.z>.013)c+=vec3(.12,.151,.144);
    if(part==4.&&(local.y>1.12||abs(local.z-.67)<.022))c*=.23;
    if(part==8.&&local.y<.478)c=c*.19+vec3(.01);
    if(nearby>.5){
     float y=local.y,z=local.z;
     if(part==1.){
      float sill=y-.27-.51*max(0.,z-.19);
      if(sill<.0)c*=.19;
      if(abs(sill)<.009)c+=vec3(.08,.095,.11);
      vec2 cover=vec2((z-.38)*.43,y-.55);
      float r=length(cover);
      c*=.69+.35*smoothstep(.06,.16,r)+.42*smoothstep(.48,.66,y);
      if(abs(r-.122)<.006)c*=.27;
      if(z>.35&&z<.48&&abs(y-.55)<.019)c+=vec3(.16,.188,.21);
      if(z>.09&&z<.25&&abs(y-.51)<.064&&fract(26.*z+9.*y)<.43)c*=.3;
      if(abs(y-.655)<.008)c+=vec3(.09,.1,.11);
     }
     if(part==3.){
      if(abs(local.x)<.026||y<1.32)c*=.16;
      if(abs(y-1.515)<.008)c+=vec3(.18,.22,.24);
     }
     if(part==9.&&y<.33)c*=.24;
     if(part==8.&&abs(y-.838)<.012)c+=vec3(.19,.075,.014);
    }
    color=vec4(c,1.);
   }`}),v=new Ha(c,f,n);return v.name="Skyway · distant",v.count=0,v.frustumCulled=!1,v.instanceColor=s(3),v.instanceMatrix.setUsage(Rt),t.add(v),v}function Ll(t){if(t.userData.monitor)return!1;const{x:e,y:n,z:u}=t.position;return n>=8?!0:!(t.matrixWorld.elements[9]>(n<3.2?0:.08)||u>-15&&u<15&&(e>-8&&e<14.1||e>20.1&&e<28.1||e>32&&e<42)||u>15&&u<23&&e>14&&e<20.1&&(n<3.2||u>17)||u>24&&e>28||u>23&&e>-8&&e<13.15&&(u<29||u>39))}function Il(){const t=s2(0,1),e=Math.ceil(Oo),n=Oo/e;for(const g of[-1,1]){const l=new Float32Array(e+1);for(let h=0;h<e;h++)l[h+1]=l[h]+n/Math.min(g>0?7.38:7.71,i2((h+.5)*n,g));const i=l[e];let a=0;for(const h of t)if(h.dir===g){const r=(a+.5)/r2;a++,h.clock=l,h.phase=i*(.51*h.s/Oo+.49*r)}}let u,b;return(g,l=0)=>{const i=Math.sqrt(1-.31*Math.max(0,Math.min(1,l)));u===void 0||g<u?b=g:b+=(g-u)*i,u=g;for(const a of t){const h=a.clock,r=h[e],m=((a.phase+b*a.dir)%r+r)%r;let p=0,o=e;for(;o-p>1;){const x=p+o>>1;h[x]<=m?p=x:o=x}const w=n/(h[o]-h[p]);a.speed=w*i,a.s=n*p+(m-h[p])*w}return t}}function Fl(t,e,n,u){const b={},g={},l={},i=new Kt(0,0,0,"YXZ"),a=new $e,h=Math.round(Oo/(2*Math.PI*.26))*2*Math.PI/Oo;let r,m;return(p,o,w,x)=>{var s;if(r&&(r.visible=!1,r.count=0),!w||!x||!Ll(w))return;const c=(p==null?void 0:p.traffic)??(m??(m=Il()))(o,(s=e.rain)==null?void 0:s.value);for(const f of c){if(f.visible)continue;const{s:v,dir:d,style:y,speed:k}=f,M=.078*Math.sin(y*13.18)+.032*Math.sin(v*.32);if(ba(v,d*(a2+M),d,b),!Ba(x,b.x,b.y+.82,b.z,null))continue;ba(v+d*.59,0,d,g),ba(v-d*.59,0,d,l);const z=Math.asin((g.y-l.y)/1.18),S=g.yaw-l.yaw,q=Math.atan2(Math.sin(S),Math.cos(S))/1.18,F=Math.atan(k*k*q/9.81);a.makeRotationFromEuler(i.set(z,b.yaw,F)).setPosition(b.x,b.y,b.z),r??(r=jl(t,e,n.length));const P=r.count++;r.setMatrixAt(P,a),r.setColorAt(P,n[y]);const L=f.kind==="delivery"?2:f.kind==="scooter"?1:0;r.geometry.attributes.trim.setXYZ(P,L*3+y%3,u(f,o),d*v*h)}r!=null&&r.count&&(r.visible=!0,r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=r.geometry.attributes.trim.needsUpdate=!0)}}const Ot=Math.PI,Bt=(...t)=>new fe(...t);function Rl(t,e){const n=new yt({glslVersion:e.glslVersion,uniforms:e.uniforms,side:e.side,fragmentShader:e.fragmentShader});n.vertexShader=e.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const u=[];function b(B,C){u.push({g:C,mat:Vn[B],o:{},gain:1})}function g(B){const C=new Re(i0({parts:u})[0][1],n);return B.add(C),u.length=0,C}const l=(B,C,W,H,R,Z,j,O=0)=>b(B,new St(R,Z,j).rotateX(O).translate(C,W,H)),i=(B,C,W,H,R,Z,j,O=0)=>b(B,new Ct(1,18,10).scale(R,Z,j).rotateX(O).translate(C,W,H));function a(B,C,W,H,R=10){const Z=Bt(...W).sub(Bt(...C)),j=Bt(...C).lerp(Bt(...W),.5);b(B,new st(H,H,Z.length(),R).applyQuaternion(new Qt().setFromUnitVectors(Bt(0,1,0),Z.normalize())).translate(...j.toArray()))}function h(B,C,W,H,R,Z,j=Ot*2){b(B,new Hn(R,Z,9,36,j).rotateY(Ot/2).translate(C,W,H))}const r=new Re(new s0(1.02,2.16).rotateX(-Ot/2),new yt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function m(B){const C=new Et,W=new Et,H=new Et;C.name=B,W.name="frame",H.name="steer",t.add(C),C.add(W),W.add(H),H.position.z=-.59;const R=r.clone();return R.position.y=.012,C.add(R),{root:C,frame:W,steer:H}}function p(B,C){const W=g(B.frame),H=W.clone();B.steer.add(H),W.position.set(0,C,.59),H.position.set(0,C,0),W.name="back",H.name="front",B.back=W,B.front=H}const o=f2(),w=new Br({color:new tt(8,2.15,.022)}),x=new Ct(1,10,6).scale(.04,.026,.022);function c(B,C=!1){for(const W of[!0,!1]){const H=new Re(x,w);H.name=W?"turn.front":"turn.rear",H.visible=!1,W?(H.position.set(0,C?.88:.92,C?-.256:.007),B.steer.add(H),B.indicatorFront=H):(H.position.set(0,C?.669:.59,C?.833:.787),B.frame.add(H),B.indicatorRear=H)}return B}function s(B){const C=B?"paint":"red",W=B?"led":"brass",H=m(js[B][2]),{frame:R,steer:Z}=H;h("rubber",0,0,0,.206,.054),h("metal",0,0,0,.154,.013);for(let j=0;j<36;j++){const O=j*Ot/18,X=Math.sin(O),K=Math.cos(O);l("black",0,K*.258,X*.258,.063,.006,.014,O),j%3===0&&a(B?"black":"metal",[0,0,0],[0,K*.154,X*.154],B?.012:.006,6)}a("ash",[-.032,0,0],[.032,0,0],.087,18),a("brass",[-.072,0,0],[.072,0,0],.034);for(const j of[-1,1])h(W,j*.034,0,0,.155,.004);p(H,.26);for(const j of[-1,1])a("black",[j*.075,.27,0],[j*.075,.69,.104],.029),a("metal",[j*.075,.29,0],[j*.075,.425,.034],.031),a("black",[j*.075,.57,.07],[j*.075,.998,.142],.023),a("metal",[0,1,.142],[j*.32,1.01,.166],.017),a("rubber",[j*.202,1.01,.166],[j*.33,1.01,.166],.026),a("metal",[j*.193,1.03,.154],[j*.292,1.18,.074],.008),i("black",j*.29,1.18,.06,.073,.047,.026),i("metal",j*.29,1.18,.074,.064,.039,.017),i("black",j*.139,.92,.06,.048,.033,.054),i("mustard",j*.139,.92,.015,.04,.026,.023);h(C,0,.26,0,.298,.062,Ot*.924),i(C,0,.69,.122,.172,.304,.081,.23),i("black",0,.981,.089,.145,.114,.112),i(B?"led":"bulb",0,.986,.007,.101,B?.036:.077,.05),l("metal",0,1.038,.17,.152,.071,.07,-.49),l("led",0,1.052,.199,.128,.042,.007,-.49);for(let j=0;j<6;j++)l("black",-.049+j*.019,1.052,.204,.008,.019,.005,-.49);g(Z),l("black",0,.238,-.058,.394,.089,.653),l(C,0,.326,-.36,.28,.109,.31,.61),i(C,0,.509,.318,.227,.21,.478,-.074),i("black",0,.68,.295,.212,.091,.422,-.063),i("rubber",0,.703,.297,.199,.082,.411,-.064),i("alarm",0,.59,.751,.135,.046,.034),l("ivory",0,.449,.813,.162,.103,.015,-.24);for(let j=0;j<7;j++)l("black",-.066+.022*j,.448,.823,.012,.04,.008,-.24);for(const j of[-1,1]){i("black",j*.158,.59,.753,.05,.035,.038),i("mustard",j*.158,.59,.78,.04,.026,.022),a("metal",[j*.084,.26,.59],[j*.084,.32,.032],.032),a("metal",[j*.12,.26,.59],[j*.12,.627,.46],.021),a("rebar",[j*.18,.702,.584],[j*.18,.817,.856],.016);for(let O=0;O<8;O++)h("metal",j*.121,.338+O*.022,.57-O*.008,.026,.005),l("black",j*.213,.464,.209+O*.027,.009,.055,.013,-.4);a(W,[j*.219,.551,.115],[j*.219,.566,.451],.008),l("rubber",j*.192,.275,-.11,.088,.018,.267)}for(let j=0;j<5;j++)a("metal",[-.18,.759+j*.014,.76+j*.024],[.18,.759+j*.014,.76+j*.024],.009);if(B){l("midnight",0,.407,.043,.36,.24,.21);for(let j=0;j<4;j++)l("led",0,.421+j*.024,-.066,.096,.011,.007)}else{a("metal",[.148,.211,.185],[.148,.343,.807],.065,16),a("black",[.148,.343,.807],[.148,.352,.845],.044);for(let j=0;j<6;j++)l("metal",0,.317+.023*j,.06,.306,.013,.191)}return g(R),c(H)}function f(){const B=m("Skyway · Xe đạp điện"),{frame:C,steer:W}=B;h("rubber",0,0,0,.294,.033),h("metal",0,0,0,.263,.012),a("midnight",[-.048,0,0],[.048,0,0],.074,20),a("metal",[-.079,0,0],[.079,0,0],.018),h("metal",-.058,0,0,.094,.009);for(let j=0;j<8;j++){const O=j*.25*Ot,X=Math.cos(O),K=Math.sin(O);a("ash",[-.058,.063*X,.063*K],[-.058,.092*X,.092*K],.007,5),a("black",[-.068,.094*X,.094*K],[-.065,.094*X,.094*K],.004,5)}for(let j=0;j<32;j++){const O=j*Ot/16;l("black",j%2?.013:-.013,.322*Math.cos(O),.322*Math.sin(O),.018,.006,.012,O)}for(const j of[-1,1]){h("cream",j*.029,0,0,.28,.003),h("brass",j*.046,0,0,.064,.005);for(let O=0;O<12;O++){const X=(O*2+(j+1)/2)*Ot/12,K=X+(O%2?-.44:.44);a("metal",[j*.033,.067*Math.cos(K),.067*Math.sin(K)],[0,.26*Math.cos(X),.26*Math.sin(X)],.0022,4)}l("mustard",0,j*.218,0,.014,.023,.068)}p(B,.327);for(const j of[-1,1]){a("mustard",[j*.064,.327,0],[j*.054,.71,.055],.017),a("metal",[j*.054,.71,.055],[0,.755,.074],.016),a("black",[0,.795,.078],[j*.099,.778,.002],.009,6),a("metal",[0,.985,.119],[j*.218,1.023,.166],.014),a("rubber",[j*.206,1.023,.166],[j*.334,1.023,.166],.021),a("brass",[j*.33,1.023,.166],[j*.338,1.023,.166],.022),a("metal",[j*.186,1.023,.159],[j*.278,1.008,.111],.006);const O=new Un([[j*.195,1.018,.147],[j*.12,.972,.042],[j*.071,.823,.064],[j*.063,.454,.026]].map(X=>Bt(...X)));b("rubber",new x0(O,9,.004,4)),a("rebar",[j*.064,.327,0],[j*.086,.741,-.122],.007,6),i("black",j*.121,.88,-.238,.047,.034,.023),i("mustard",j*.121,.88,-.249,.04,.026,.022);for(const X of[-.245,.002])a("black",[j*.151,.742,X],[j*.151,.95,X],.007,6)}a("black",[0,.713,.055],[0,.986,.119],.022),l("midnight",-.058,.416,.025,.035,.052,.061,-.23),l("brass",-.079,.424,.026,.008,.029,.039,-.23),a("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const j of[-1,1]){for(let O=0;O<5;O++){const X=j*(.222+O*.022);a("black",[X,1.023,.166],[X+j*.005,1.023,.166],.022,8)}l("midnight",j*.203,1.028,.163,.042,.047,.049),l(j===1?"red":"green",j*.203,1.039,.189,.026,.014,.007)}h("paint",0,.327,0,.344,.013,Ot),l("paint",0,.74,-.121,.313,.022,.257);for(const j of[.78,.83,.88,.945])for(const O of[-1,1])l("metal",O*.151,j,-.121,.008,.008,.25),l(j===.945?"mustard":"metal",0,j,-.121+O*.124,.31,.009,.009);for(let j=-3;j<=3;j++){l("metal",j*.04,.843,-.245,.004,.205,.004);for(const O of[-1,1])l("metal",O*.151,.843,-.121+.031*j,.004,.205,.004)}a("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),a("led",[0,.765,-.265],[0,.765,-.271],.038,16),l("black",0,1.015,.111,.118,.074,.033,-.64),l("glass",0,1.026,.125,.108,.065,.005,-.64);for(let j=0;j<5;j++)l(j===4?"ash":"led",j*.019-.038,1.038,.124,.013,.019,.005,-.64);g(W),l("ember",.047,0,0,.094,.006,.006,-.64),B.gauge=g(W),B.gauge.name="Én · speed",B.gauge.position.set(-.047,1.012,.139),a("black",[0,0,0],[.074,0,.007],.007,8),a("metal",[.054,0,.005],[.081,0,.011],.008,8);const H=g(W);B.levers=[H,H.clone()],W.add(B.levers[1]),B.levers.forEach((j,O)=>{j.scale.x=O?1:-1,j.position.set((O?1:-1)*.271,1.009,.113)}),h("paint",0,.327,.59,.344,.013,Ot);for(const j of[-1,1]){a("midnight",[j*.064,.327,.59],[j*.051,.306,0],.016),a("paint",[j*.065,.327,.59],[j*.035,.713,.126],.013),a("metal",[j*.026,.669,.101],[j*.086,.704,.328],.009),a("metal",[j*.065,.327,.59],[j*.086,.704,.76],.008),a("metal",[j*.086,.704,.76],[j*.086,.704,.311],.009),a("black",[j*.047,.702,.751],[j*.047,.67,.809],.009,6),i("black",j*.121,.669,.805,.048,.035,.032),i("mustard",j*.121,.669,.826,.04,.026,.022),l("navy",j*.132,.561,.62,.122,.262,.311,-.112),l("mustard",j*.132,.657,.61,.131,.085,.318,-.112),a("rubber",[j*.133,.686,.44],[j*.133,.686,.78],.027),a("mustard",[j*.133,.686,.774],[j*.133,.686,.784],.019),l("midnight",j*.132,.46,.624,.126,.05,.314,-.112),l("ivory",j*.132,.491,.786,.09,.024,.006,-.112);for(const O of[.515,.694])l("black",j*.2,.62,O,.012,.155,.024,-.112),l("brass",j*.207,.572,O+.005,.006,.03,.032)}for(let j=0;j<6;j++)l("metal",0,.702,.324+j*.088,.19,.012,.022);l("black",0,.67,.808,.177,.052,.034),l("alarm",0,.671,.828,.132,.027,.008),a("metal",[0,.306,0],[0,.863,.151],.02),a("paint",[0,.306,0],[0,.724,.113],.032),a("metal",[-.088,.307,0],[.087,.307,0],.042,12),l("midnight",-.058,.403,.55,.035,.051,.057,.27),l("brass",-.079,.413,.552,.008,.027,.036,.27),a("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),b("rubber",new x0(new Un([Bt(-.069,.411,.548),Bt(-.054,.53,.347),Bt(-.034,.723,.094),Bt(-.033,.796,-.46)]),12,.005,5)),b("red",new x0(new Un([Bt(.041,.429,-.078),Bt(.035,.351,.078),Bt(.051,.353,.505),Bt(.06,.327,.59)]),12,.005,5)),a("mustard",[0,.69,.104],[0,.731,.115],.034),i("black",0,.849,.158,.083,.032,.1),i("rubber",0,.873,.186,.091,.025,.099),i("rubber",0,.875,.074,.045,.022,.102,-.054),a("paint",[0,.306,0],[0,.728,-.52],.048,12),a("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),a("paint",[0,.697,-.533],[0,.869,-.494],.037),a("cream",[0,.743,-.523],[0,.785,-.513],.038),a("midnight",[0,.485,.051],[0,.821,-.505],.019),l("black",0,.559,-.224,.121,.087,.378,.682),l("navy",0,.573,-.213,.124,.069,.326,.682),l("rust",0,.452,-.091,.132,.092,.031,.682),l("cream",0,.645,-.317,.124,.074,.032,.682),a("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),a("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),a("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),a("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),l("rubber",-.082,.322,.387,.024,.029,.05);for(const j of[-1,1]){l("metal",j*.063,.641,-.289,.008,.053,.022,.682);for(let O=0;O<4;O++)l("led",j*.064,.52+O*.012,-.15-O*.015,.005,.015,.009,.682)}h("black",.081,.327,.59,.043,.008);for(const j of[-1,1])a("rubber",[.081,.306+j*.097,0],[.081,.327+j*.043,.59],.005,6);g(C),l("alarm",0,0,0,.16,.043,.012),B.stop=g(C),B.stop.name="Én · brake lamp",B.stop.position.set(0,.669,.833),h("black",.081,0,0,.097,.009);for(let j=0;j<5;j++){const O=j*Ot*.4;a("metal",[.081,0,0],[.081,.097*Math.cos(O),.097*Math.sin(O)],.009,6)}a("metal",[-.117,0,0],[.117,0,0],.027);for(const j of[-1,1])a("black",[j*.102,0,0],[j*.102,j*.167,0],.012),a("metal",[j*.102,j*.167,0],[j*.148,j*.167,0],.009);B.crank=g(C),B.crank.name="crank",B.crank.position.y=.306,l("rubber",0,0,0,.092,.024,.074),l("mustard",0,0,.038,.062,.012,.004);const R=g(B.crank),Z=R.clone();return R.position.set(.148,.167,0),Z.position.set(-.148,-.167,0),B.crank.add(Z),B.pedals=[Z,R],c(B,!0)}function v(B){const C=B.root.clone();C.name="Skyway · Xe máy điện",t.add(C);const W=C.getObjectByName("frame");l("midnight",0,.863,.701,.371,.159,.264),l("mustard",0,.944,.701,.382,.036,.275),l("rubber",0,.921,.702,.38,.012,.273),l("metal",0,.905,.845,.061,.047,.009),l("alarm",0,.828,.835,.254,.018,.005);for(const H of[-1,1]){l("cream",H*.191,.864,.701,.008,.027,.216),i("mustard",H*.2,.504,.328,.031,.096,.232,-.06);for(const R of[.267,.313])l("ivory",H*.231,.509,R,.004,.092,.022,.54);l("led",H*.231,.473,.41,.006,.013,.122)}return g(W),{root:C,frame:W,indicatorFront:C.getObjectByName("turn.front"),indicatorRear:C.getObjectByName("turn.rear"),steer:C.getObjectByName("steer"),back:C.getObjectByName("back"),front:C.getObjectByName("front")}}function d(){const B=new Et;B.name="Skyway · carriage bank",t.add(B),l("black",0,-.091,0,1.17,.154,2.14),l("metal",0,-.012,0,2*I0.halfWidth-.006,.024,2*I0.halfLength-.006);for(const G of[-1,1]){l("mustard",G*.554,-.041,0,.084,.09,2.18),l("mustard",0,-.041,G*1.052,1.024,.09,.076),l("rubber",G*.332,.002,0,.279,.004,1.968),l("black",G*.114,.002,0,.017,.004,1.955),l("metal",G*.489,-.121,0,.145,.133,2.032);for(const Y of[-.82,0,.82])l("ember",G*.557,.006,Y,.03,.005,.251),l("ember",G*.5975,-.046,Y,.005,.021,.254);for(let Y=-5;Y<=5;Y++)l("ash",G*.332,.005,Y*.183,.235,.003,.021);for(const Y of[-.929,.929])a("brass",[G*.558,.003,Y],[G*.558,.008,Y],.018,6)}a("midnight",[0,-.244,0],[0,-.163,0],.312,12),a("brass",[0,-.249,0],[0,-.211,0],.269,12);const C=g(B),W=Ii.map(G=>{const Y=G.id?C.clone():C;return Y.name="Skyway · berth "+G.number,G.id&&B.add(Y),Y.position.set(G.deckX,G.y-I0.drop,G.deckZ),Y.rotation.y=G.yaw,Y}),H=new Et;B.add(H),H.visible=!1;const R=5;for(let G=0;G<R;G++){const Y=G/R,$=(G+1)/R,te=.194-.021*G;a(G?"metal":"midnight",[0,Y,0],[0,$,0],te,10),a("rust",[0,$-.008,0],[0,$-.002,0],te+.028,10),a("brass",[0,$-.002,0],[0,$,0],te+.024,10)}const Z=g(H);Z.name="Skyway · ram",a("metal",[0,0,0],[0,1,0],.098,8),a("mustard",[0,0,0],[0,.52,0],.135,8),a("black",[0,.44,0],[0,.471,0],.14,8);const j=g(H);j.name="Skyway · transfer arm";const O=Bt(0,1,0),X=Bt(0,0,0);for(const G of[-1,1]){for(const Y of[-.81,.81])a("black",[.54*G,0,Y],[.54*G,.394,Y],.028,7),a("metal",[.54*G,.388,Y],[.54*G,.793,Y],.018,7),a("mustard",[.54*G,.35,Y],[.54*G,.412,Y],.032,7);a("mustard",[.54*G,.793,-.83],[.54*G,.793,.83],.027,8),a("black",[.54*G,.793,-.368],[.54*G,.793,.368],.029,8),a("metal",[.54*G,.38,-.81],[.54*G,.38,.81],.016,6);for(const Y of[-.74,.74])l("ember",G*.54,.814,Y,.042,.019,.081)}const K=g(H);K.name="Skyway · interlocks";let ee=null;function _(G){const Y=W[G.id];Y.position.set(G.deckX,G.y-I0.drop,G.deckZ),Y.rotation.y=G.yaw}return G=>{const Y=G!=null&&G.lift?G.station:null;if(ee&&ee!==Y&&_(ee),H.visible=!!Y,ee=Y,!Y)return;const $=W[Y.id],te=c2(Y);$.position.set(G.x,G.y,G.z),$.rotation.y=G.yaw;const le=Math.max(0,G.y-te);Z.visible=le>.613,Z.position.set(Y.x,te,Y.z),Z.scale.y=Math.max(.001,le-.61),j.visible=le>.225,j.position.set(Y.x,G.y-.61,Y.z),X.set(G.x-Y.x,.401,G.z-Y.z),j.scale.y=X.length(),j.quaternion.setFromUnitVectors(O,X.normalize());const oe=Math.max(0,Math.min(1,le/.54,(Y.y-I0.drop-G.y)/.54));K.visible=oe>.012,K.scale.y=Math.max(.001,oe*oe*(3-2*oe)),K.position.copy($.position),K.rotation.y=G.yaw}}function y(B,C){var ee,_;const{root:W,frame:H,steer:R,back:Z,front:j,crank:O,pedals:X}=B,K=C.indicator??o(C,((ee=e.uniforms.time)==null?void 0:ee.value)??0);if(B.indicatorFront.visible=B.indicatorRear.visible=!!K,B.indicatorFront.position.x=K*(O?.121:.139),B.indicatorRear.position.x=K*(O?.121:.158),W.visible=!0,W.position.set(C.x,C.y,C.z),W.rotation.set(C.grade||0,C.yaw,0,"YXZ"),H.rotation.z=C.lean,R.rotation.y=C.bar,Z.rotation.x=j.rotation.x=C.spin,O){O.rotation.x=C.crank,X[0].rotation.x=X[1].rotation.x=-C.crank;const G=P(C,((_=e.uniforms.time)==null?void 0:_.value)??0);B.gauge.scale.x=Math.max(.02,Math.min(1,C.speed/9)),B.levers[0].rotation.y=.4*G,B.levers[1].rotation.y=-.4*G,B.stop.visible=G>.2&&C.phase!=="mount"}}const k=js.map((B,C)=>s(C));function M(B,C){function W(j,O,X=!1){const K=u.length;O();for(let ee=K;ee<u.length;ee++)u[ee].o.joint=4+j+(X?3:0)}function H(j){l("metal",0,.823,.655,j,.042,.36);for(const O of[-1,1])a("metal",[O*.133,.67,.68],[O*.175,.821,.763],.014,4)}function R(j,O,X,K,ee,_,G,Y=0){b(j,(C?new Ct(1,7,4):new Dr(1,0)).scale(ee,_,G).rotateZ(Y).translate(O,X,K))}function Z(j,O){if(l(j,0,O,.654,.516,.172,.342),l(j,0,O+.087,.654,.542,.026,.365),!!C){l("midnight",0,O+.008,.828,.471,.083,.007);for(let X=-4;X<=4;X++)l(j,.053*X,O+.008,.833,.022,.094,.007);for(const X of[-1,1])l("black",X*.259,O+.019,.654,.005,.045,.117)}}B==="motorbike"?(W(0,()=>{H(.521),a("tarp",[-.292,.938,.634],[.292,.938,.634],.105,C?10:6);for(const j of[-1,1])l("navy",j*.225,.644,.575,.149,.333,.359,-.067),l("mustard",j*.225,.739,.571,.165,.127,.362,-.067),l("chalk",j*.225,.595,.763,.109,.023,.008,-.067),a("black",[j*.162,.938,.634],[j*.19,.938,.634],.11,C?10:6),C&&(a("midnight",[j*.292,.938,.634],[j*.297,.938,.634],.065,8),l("rubber",j*.176,.876,.746,.026,.143,.012),l("brass",j*.176,.873,.755,.035,.028,.01),l("black",j*.225,.725,.761,.03,.167,.015,-.067),l("metal",j*.225,.699,.77,.041,.034,.01))}),W(1,()=>{H(.484),l("cardboard",0,.96,.653,.504,.231,.367),l("cardboard",.014,1.16,.644,.413,.168,.344),l("cream",0,.962,.839,.069,.222,.005),l("cream",.014,1.158,.819,.061,.16,.005),l("cream",.014,1.246,.644,.061,.005,.342);for(const j of[-1,1])if(a("red",[j*.211,.815,.846],[j*.143,1.248,.821],.01,4),l("red",j*.143,1.248,.644,.018,.012,.358),C){a("red",[j*.211,.815,.459],[j*.143,1.248,.465],.01,4),l("ivory",j*.253,.964,.632,.006,.089,.148);for(const O of[-1,1])l("black",j*.258,.965+O*.017,.624,.004,.012,.109)}})):B==="scooter"?(W(0,()=>{H(.534),Z("red",.93);for(const j of[-1,1])l("linen",j*.187,.935,.842,.018,.238,.012),R("plant",j*.114,1.089,.659,.145,.124,.165),R("leaves",j*.226,1.114,.661,.084,.186,.062,-j*.67);for(let j=0;j<(C?9:5);j++){const O=j*2.4,X=Math.cos(O)*(.09+.117*(j%2)),K=.643+Math.sin(O)*.129,ee=1.214+.051*Math.sin(O*.6)-.053*(j%2);R(j%3?"yellow":"orange",X,ee,K,.083,.074,.084),C&&a("green",[.83*X,1.032,K],[X,ee,K],.009,4)}}),W(1,()=>{l("black",0,.641,-.692,.343,.015,.258),R("fabric",0,.749,-.705,.172,.128,.125),R("leaves",-.096,.841,-.728,.085,.126,.061,.35),R("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const j of[-1,1])a("metal",[j*.079,.598,-.528],[j*.146,.643,-.744],.009,4),l("brass",j*.169,.714,-.811,.01,.156,.011),l("brass",j*.169,.79,-.688,.01,.012,.259);if(l("brass",0,.79,-.814,.341,.016,.012),C){for(let j=-3;j<=3;j++)l("metal",j*.044,.714,-.811,.005,.152,.006);for(const j of[.684,.738])l("metal",0,j,-.814,.342,.007,.006)}},!0)):(W(0,()=>{H(.549);for(const j of[-1,1]){const O=j*.132;if(a("tarp",[O,.844,.668],[O,1.144,.668],.127,C?10:6),R("tarp",O,1.142,.668,.131,.097,.131),a("tarp",[O,1.211,.668],[O,1.27,.668],.046,6),a("ivory",[O,1.264,.668],[O,1.294,.668],.052,6),C){for(const X of[.875,1.086])a("bluePaint",[O,X,.668],[O,X+.018,.668],.131,10);l("black",j*.266,.988,.664,.013,.044,.238),l("metal",j*.265,.906,.775,.018,.191,.016)}}l("black",0,.988,.793,.54,.044,.017),l("cream",0,.99,.806,.123,.062,.01)}),W(1,()=>{H(.542),Z("green",.93),Z("green",1.116),l("tarp",0,1.232,.655,.548,.061,.369);for(const j of[-1,1])l("mustard",j*.156,1.04,.847,.019,.454,.012),l("mustard",j*.156,1.269,.654,.019,.011,.393),C&&l("metal",j*.156,1.113,.856,.033,.042,.011)}),W(2,()=>{H(.43),l("paint",0,.994,.694,.457,.309,.352),l("black",0,1.144,.694,.464,.018,.364),l("chalk",0,1.162,.694,.469,.024,.366),l("chalk",0,1.038,.874,.452,.051,.009);for(const j of[-1,1])l("chalk",.23*j,1.038,.694,.009,.051,.356),z(.164*j,.927,.874,.074,.043,.011),C&&(l("black",.147*j,.996,.881,.019,.311,.008),l("metal",.147*j,1.078,.887,.04,.042,.009),l("rubber",.147*j,1.176,.694,.019,.009,.37))}))}function z(...B){l("alarm",...B),u[u.length-1].o.stop=!0}function S(B,C){var ie;const W=B==="motorbike",H=C?10:6,R=(ne,me,ve,be,Se,je,Pe,Ge=0)=>b(ne,new Ct(1,H,C?6:4).scale(Se,je,Pe).rotateX(Ge).translate(me,ve,be)),Z=(ne,me,ve,be,Se,je=Ot*2)=>b(ne,new Hn(be,Se,C?6:4,C?20:12,je).rotateY(Ot/2).translate(0,me,ve)),j=ne=>{if(Z("rubber",.26,ne,.206,.054),C){Z("metal",.26,ne,.15,.013),l("mustard",0,.378,ne,.027,.036,.023);for(let me=0;me<6;me++){const ve=me*Ot/3;a("metal",[0,.26,ne],[0,.26+.15*Math.cos(ve),ne+.15*Math.sin(ve)],.012,4)}}a("black",[-.06,.26,ne],[.06,.26,ne],C?.085:.161,H),C&&a("brass",[-.086,.26,ne],[.086,.26,ne],.03,8)};j(.59);const O=u.length;j(-.59);const X=u.length;Z("paint",.26,-.59,.298,W?.021:.046,Ot);for(const ne of[-1,1])a(W?"brass":"metal",[ne*.079,.26,-.59],[ne*.065,.94,-.45],.024,6),a("rubber",[0,.991,-.448],[ne*.33,1.01,-.424],.022,6),C?(a("metal",[ne*.079,.26,-.59],[ne*.074,.448,-.55],.03,6),a("metal",[ne*.19,1.013,-.434],[ne*.297,1.163,-.52],.008,4),R("black",ne*.297,1.163,-.523,.066,.045,.021),R("metal",ne*.297,1.163,-.509,.059,.036,.012),a("black",[ne*.069,.921,-.485],[ne*.154,.919,-.53],.013,4),R("ember",ne*.161,.919,-.54,.033,.026,.036)):l("ember",ne*.145,.976,-.466,.055,.055,.045),u.at(-1).o.blink=!0;if(W)a("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),a("midnight",[0,.94,-.425],[0,.94,-.612],.116,H),a("metal",[0,.94,-.611],[0,.94,-.641],.119,C?16:10),a("bulb",[0,.94,-.642],[0,.94,-.65],.093,C?16:10),C&&l("black",0,.94,-.651,.19,.01,.005);else if(R("paint",0,.684,-.472,.173,.312,.089,.243),R("paint",0,.956,-.517,.177,.104,.11),l("black",0,.944,-.602,.275,.095,.065),l("led",0,.95,-.638,.237,.048,.014),C){l("metal",0,.948,-.651,.024,.066,.014);for(const ne of[-1,1])l("chalk",ne*.066,.697,-.556,.028,.196,.012,.24)}const K=u.length;R("rubber",0,.706,.311,.188,.079,.414,-.071),l("black",0,.633,.588,.319,.094,.29),l("alarm",0,.616,.748,.178,.046,.051),z(0,.658,.739,.287,.019,.026);for(const ne of[-1,1])a("metal",[ne*.084,.26,.59],[ne*.078,.326,.006],.032,6),a("black",[ne*.092,.26,.59],[ne*.118,.624,.408],.024,6),C?(a("metal",[ne*.094,.29,.575],[ne*.109,.513,.463],.032,6),l("rubber",ne*.198,.261,-.085,.095,.03,.137),R("ember",ne*.144,.613,.732,.033,.024,.036)):l("ember",ne*.132,.616,.735,.055,.042,.045),u.at(-1).o.blink=!0;if(W){R("paint",0,.684,-.197,.162,.139,.266,-.211),R("paint",0,.554,.264,.154,.134,.291,-.092),l("black",0,.431,-.066,.22,.224,.27),a("metal",[.13,.211,.171],[.13,.383,.801],.065,H);for(const ne of[-1,1])a("black",[ne*.073,.315,-.196],[ne*.063,.798,-.444],.023,6),a("black",[ne*.117,.292,-.162],[ne*.141,.651,.331],.021,6),C&&(a("metal",[ne*.107,.358,-.117],[ne*.197,.26,-.085],.016,5),a("chalk",[ne*.152,.711,-.289],[ne*.162,.693,-.191],.012,5),a("chalk",[ne*.162,.693,-.191],[ne*.14,.672,-.064],.012,5),a("metal",[ne*.149,.677,.45],[ne*.14,.788,.687],.011,5));if(C){a("metal",[0,.799,-.227],[0,.835,-.227],.041,10),a("black",[.13,.375,.779],[.13,.39,.817],.043,10),a("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),a("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let ne=0;ne<5;ne++)l("metal",0,.384+.027*ne,-.086,.272,.011,.249)}}else if(l("black",0,.238,-.058,.394,.083,.65),l("paint",0,.365,-.309,.265,.137,.345,.91),R("paint",0,.487,.278,.224,.207,.471,-.109),l("midnight",0,.41,.06,.339,.238,.202),C)for(const ne of[-1,1]){a("chalk",[ne*.218,.521,.19],[ne*.225,.509,.313],.012,5);for(let me=0;me<4;me++)l("black",ne*.22,.465,.263+me*.026,.009,.049,.009,-.47)}if(C){l("black",0,.552,.693,.111,.109,.031,-.21),l("ivory",0,.512,.721,.149,.096,.021,-.21);for(let ne=-2;ne<=2;ne++)l("black",.023*ne,.512,.731,.012,.039,.008,-.21)}M(B,C);let ee=0,_=0;for(const{g:ne}of u)ee+=ne.attributes.position.count,_+=((ie=ne.index)==null?void 0:ie.count)??ne.attributes.position.count;const G=new wt,Y=new Uint16Array(_),$=new ki(ee*3,3),te=new w0(ee*4,4,!0),le=new W0(ee*4,4),oe=new w0(ee*4,4),J=new tt,Q=ne=>Math.round(Math.sqrt(ne)*255);let re=0,se=0;for(let ne=0;ne<u.length;ne++){const{mat:me,g:ve,o:be}=u[ne],Se=me===Vn.paint?-2:me===Vn.chalk?-3:-1,je=be.joint??(ne<O?1:ne<X?2:ne<K?3:0),{position:Pe,normal:Ge}=ve.attributes;J.set("#"+me[1]);const _e=Q(J.r),Qe=Q(J.g),Xe=Q(J.b),Fe=Math.round((me[2]||0)*100),qt=be.blink?7:be.stop?6:me[3]||0;for(let ut=0;ut<Pe.count;ut++){const Pn=re+ut;$.setXYZ(Pn,Pe.getX(ut),Pe.getY(ut),Pe.getZ(ut)),te.setXYZ(Pn,Ge.getX(ut),Ge.getY(ut),Ge.getZ(ut)),le.setXYZW(Pn,_e,Qe,Xe,me[0]),oe.setXYZW(Pn,Se,je,Fe,qt)}if(ve.index)for(const ut of ve.index.array)Y[se++]=re+ut;else for(let ut=0;ut<Pe.count;ut++)Y[se++]=re+ut;re+=Pe.count}return G.setAttribute("position",$),G.setAttribute("normal",te),G.setAttribute("tint",le),G.setAttribute("params",oe),G.setIndex(new it(Y,1)),u.length=0,G}const q=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5","733442","d7aa32","212931","408e95","bbe4ed","c11a14","c89966","dadeda","e1bfa7","1f293c","e47829","476662","7b1526","3e7093","c89521","40824c","93487f","c64411","acbfd5","3a4a61","e55451","efd6c1","178289","85443b","c4d08a","a52c23","ffc05c","407c6f","cf9761","f8e2a2","15667a","622b31"].map(B=>new tt("#"+B)),F=new WeakMap;function P(B,C){let W=F.get(B);W||(W={time:C,speed:B.speed,until:-1},F.set(B,W));const H=C-W.time;return H<0||H>.25?W.until=-1:H>0&&W.speed-B.speed>1.1*H&&(W.until=C+.21),W.time=C,W.speed=B.speed,B.speed<.16?1:Math.max(0,Math.min(1,(W.until-C)/.09))}function L(){const B=q.length,C=[Object.create(null),Object.create(null)],W=[],H=new yt({glslVersion:e.glslVersion,uniforms:e.uniforms,side:e.side,vertexShader:`
    in vec4 tint,params,drive;
    in float payload,blink;
    out vec4 pigments,props;
    out vec3 wp,wn;
    void main(){
     vec3 p=position,n=normal;
     float joint=params.y;
     // Reject unused loads before transforming them. Joints 4–6 ride
     // on the rack. Joints 7–9 follow the fork.
     float slot=joint>=7. ? joint-7. : joint-4.;
     if(joint>=4. && slot!=payload){
      gl_Position=vec4(2.,2.,2.,1.);return;
     }
     if(joint==1.||joint==2.){
      mat2 spin=mat2(drive.x,drive.y,-drive.y,drive.x);
      vec2 centre=vec2(.26,joint==1. ? .59 : -.59);
      p.yz=centre+spin*(p.yz-centre);n.yz=spin*n.yz;
     }
     if(joint==2.||joint==3.||joint>=7.){
      float s=drive.z,c=sqrt(max(0.,1.-s*s));
      mat2 bar=mat2(c,-s,s,c);
      vec2 pivot=vec2(0.,-.59);
      p.xz=pivot+bar*(p.xz-pivot);n.xz=bar*n.xz;
     }
     mat4 world=modelMatrix*instanceMatrix;
     wp=(world*vec4(p,1.)).xyz;wn=mat3(world)*n;
     vec3 paint=tint.rgb/255.;
     pigments=vec4(paint*paint,tint.a);
     if(params.x< -2.5){
      float bright=dot(instanceColor,vec3(.22,.69,.09));
      pigments.rgb=bright>.47?vec3(.019,.042,.051):vec3(.98,.83,.57);
     }else if(params.x< -1.5)pigments.rgb=instanceColor;
     if(params.w==4.)pigments.rgb*=.54+drive.w*1.54;
     if(params.w==7.)pigments.rgb*=blink*sign(position.x)>.5?3.3:.045;
     if(params.w==6.)pigments.rgb*=.018+drive.w*3.6;
     props=vec4(-1.,-1.,params.z*.01,params.w);
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:`#define main bodySurface
    ${e.fragmentShader}
    #undef main
    void main(){
     if(props.w<.5){bodySurface();return;}
     float facing=max(0.,dot(normalize(wn),normalize(cameraPosition-wp)));
     float intensity=props.w<2.5?3.+9.*facing*facing:props.w==4.?3.6:2.4;
     color=vec4(pigments.rgb*intensity,1.);
    }`});function R(_,G,Y){const $=new Ha(G,Y,B);return $.name=_,$.count=0,$.visible=!1,$.instanceMatrix.setUsage(Rt),$.frustumCulled=!1,t.add($),$}const Z=r.material.clone();Z.vertexShader=Z.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const j=R("Skyway · contacts",r.geometry,Z);function O(_,G){const Y=C[+G];if(Y[_.kind])return Y[_.kind];const $=_.kind+(G?".near":".far"),te=R("Skyway · "+$,S(_.kind,G),H),le=oe=>new zn(new Float32Array(oe*B),oe).setUsage(Rt);return te.geometry.setAttribute("drive",le(4)),te.geometry.setAttribute("blink",new zn(new Int8Array(B),1).setUsage(Rt)),te.geometry.setAttribute("payload",new zn(new Uint8Array(B),1).setUsage(Rt)),te.instanceColor=le(3),W.push(te),Y[_.kind]=te,te}const X=new $e,K=new Kt(0,0,0,"YXZ");function ee(_){_.visible=_.count>0,_.visible&&(_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0,_.geometry.attributes.drive.needsUpdate=!0,_.geometry.attributes.payload.needsUpdate=!0,_.geometry.attributes.blink.needsUpdate=!0))}return _=>{var Y;const G=((Y=e.uniforms.time)==null?void 0:Y.value)??0;j.count=0;for(const $ of W)$.count=0;if(_){for(const $ of _.traffic)if($.visible){const te=(_.x-$.x)**2+(_.y-$.y)**2+(_.z-$.z)**2,le=O($,te<169),oe=le.count++;X.makeRotationFromEuler(K.set($.grade,$.yaw,$.lean)).setPosition($.x,$.y,$.z),le.setMatrixAt(oe,X),le.setColorAt(oe,q[$.style]),le.geometry.attributes.drive.setXYZW(oe,Math.cos($.spin),Math.sin($.spin),Math.sin($.bar),P($,G)),le.geometry.attributes.blink.setX(oe,o($,G)),le.geometry.attributes.payload.setX(oe,$.style%3),X.makeRotationFromEuler(K.set($.grade,$.yaw,0)).setPosition($.x,$.y+.012,$.z),j.setMatrixAt(j.count++,X)}}ee(j);for(const $ of W)ee($)}}let T,V,A,I;const N=d(),E=Tl(t,e.uniforms),D=Fl(t,e.uniforms,q,P);function U(B,C,W){if((B==null?void 0:B.phase)==="dismount"){if((I==null?void 0:I.station)!==B.station){const{station:ee,x:_,y:G,z:Y,yaw:$,dir:te,pedal:le,spin:oe,crank:J}=B;I={station:ee,x:_,y:G,z:Y,yaw:$,dir:te,pedal:le,spin:oe,crank:J,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return I.time=W,I.ready=W+1,B}if(B||!C||!I||W<I.time)return I=null,B;const H=I.station,R=Math.cos(H.dockYaw),Z=Math.sin(H.dockYaw),j=C.x-H.x,O=C.z-H.z,X=Math.abs(j*R-O*Z),K=Math.abs(j*Z+O*R);return I.y<C.y+1.8&&X<.35&&K<1||(I.clock||W>=I.ready&&(X>I0.halfWidth+.25||K>I0.halfLength+.25))&&(l2(I,Math.min(.1,W-I.time)),!I.lift)?(I=null,null):(I.time=W,I)}return(B,C=0,W,H)=>{var O,X;const R=(O=B==null?void 0:B.bike)!=null&&O.sky?B.bike:null,Z=(X=B==null?void 0:B.fleet)==null?void 0:X.bikes;if(Z)for(let K=0;K<k.length;K++)Z[K]===R?k[K].root.visible=!1:y(k[K],Z[K]);T&&(T.root.visible=!1),V&&(V.root.visible=!1);const j=U(R,B==null?void 0:B.p,C);N(j),E(R,W),R!=null&&R.traffic?(A??(A=L()))(R):A==null||A(null),D(R,C,W,H),j&&y(j.pedal?T??(T=f()):V??(V=v(k[1])),j)}}const Ro=new fe;function un(t,e,n,u,b,g){const l=2*Math.PI*b/4,i=Math.max(g-2*b,0),a=Math.PI/4;Ro.copy(e),Ro[u]=0,Ro.normalize();const h=.5*l/(l+i),r=1-Ro.angleTo(t)/a;return Math.sign(Ro[n])===1?r*h:i/(l+i)+h+h*(1-r)}class zo extends St{constructor(e=1,n=1,u=1,b=2,g=.1){const l=b*2+1;if(g=Math.min(e/2,n/2,u/2,g),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:u,segments:b,radius:g},l===1)return;const i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;const a=new fe,h=new fe,r=new fe(e,n,u).divideScalar(2).subScalar(g),m=this.attributes.position.array,p=this.attributes.normal.array,o=this.attributes.uv.array,w=m.length/6,x=new fe,c=.5/l;for(let s=0,f=0;s<m.length;s+=3,f+=2)switch(a.fromArray(m,s),h.copy(a),h.x-=Math.sign(h.x)*c,h.y-=Math.sign(h.y)*c,h.z-=Math.sign(h.z)*c,h.normalize(),m[s+0]=r.x*Math.sign(a.x)+h.x*g,m[s+1]=r.y*Math.sign(a.y)+h.y*g,m[s+2]=r.z*Math.sign(a.z)+h.z*g,p[s+0]=h.x,p[s+1]=h.y,p[s+2]=h.z,Math.floor(s/w)){case 0:x.set(1,0,0),o[f+0]=un(x,h,"z","y",g,u),o[f+1]=1-un(x,h,"y","z",g,n);break;case 1:x.set(-1,0,0),o[f+0]=1-un(x,h,"z","y",g,u),o[f+1]=1-un(x,h,"y","z",g,n);break;case 2:x.set(0,1,0),o[f+0]=1-un(x,h,"x","z",g,e),o[f+1]=un(x,h,"z","x",g,u);break;case 3:x.set(0,-1,0),o[f+0]=1-un(x,h,"x","z",g,e),o[f+1]=1-un(x,h,"z","x",g,u);break;case 4:x.set(0,0,1),o[f+0]=1-un(x,h,"x","y",g,e),o[f+1]=1-un(x,h,"y","x",g,n);break;case 5:x.set(0,0,-1),o[f+0]=un(x,h,"x","y",g,e),o[f+1]=1-un(x,h,"y","x",g,n);break}}static fromJSON(e){return new zo(e.width,e.height,e.depth,e.segments,e.radius)}}const U0=Math.PI,wn=2*U0,ql=(...t)=>new fe(...t),Nl=["Pelvis","Chest","Head","L thigh","L shin","L foot","R thigh","R shin","R foot","L arm","L forearm","L hand","R arm","R forearm","R hand"];function _i(t=3209){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Ft(t,e,n){const u=[],b=[],g=[];for(let i=0;i<=e;i++)for(let a=0;a<=t;a++){const h=a/t,r=i/e,[m,p,o,w=h,x=r]=n(h,r);if(u.push(m,p,o),b.push(w,x),a&&i){const c=i*(t+1)+a;g.push(c-t-2,c-t-1,c,c-t-2,c,c-1)}}const l=new wt;return l.setAttribute("position",new Ke(u,3)),l.setAttribute("uv",new Ke(b,2)),l.setIndex(g),l.computeVertexNormals(),l}function Ea(t,e){const n=Math.min(t.length-2,Math.floor(e*(t.length-1))),u=e*(t.length-1)-n;return Array.from({length:Math.max(t[n].length,t[n+1].length)},(b,g)=>a0.lerp(t[n][g]??0,t[n+1][g]??0,u))}function Os(t,e){const u=document.createElement("canvas");u.width=u.height=512;const b=u.getContext("2d"),g=b.createImageData(512,512),l=_i(t);for(let a=0;a<g.data.length;a+=4){const h=a/4%512,r=a/4/512|0,m=174+60*l()+14*Math.sin(h*1.57+r*.54)+10*Math.sin(r*1.57)-(h%32<1||r%32<1?16:0);g.data.set([m,m,m,255],a)}b.putImageData(g,0,0);for(let a=0;a<4500;a++){b.fillStyle=l()<.7?"rgba(22,19,17,.39)":"rgba(255,255,255,.63)";const h=l()*512,r=l()*512;if(b.fillRect(h,r,l()*1.3,1+l()*3),e&&a%28===0){b.fillStyle="rgba(20,31,36,.64)";for(let m=0;m<38;m++)b.fillRect(h+(l()-.5)*l()*25,r+(l()-.5)*l()*37,1+l()*3,l()*6)}}const i=new Qo(u);return i.wrapS=i.wrapT=Wo,i.anisotropy=4,i}function Bl(t){const e=Os(201,!1),n=Os(523,!0),u=(g,l,i,a=0,h=null,r={})=>new Mi({name:g,color:l,roughness:i,metalness:a,map:h,side:On,...r}),b=(g,l,i=.59,a=e)=>u(g,l,i,0,a,{bumpMap:a,bumpScale:62e-5,roughnessMap:a});return{face:u("Lan · complexion",16777215,.67,0,t,{vertexColors:!0,bumpMap:e,bumpScale:13e-5}),glint:u("Corneal reflection",10862276,.23,0,null,{emissive:7702404}),neck:u("Throat",12090204,.78,0,null,{vertexColors:!0,bumpMap:e,bumpScale:12e-5}),skin:u("Skin",13077875,.71),nail:u("Nail bed",13735812,.48),lip:u("Lip seam",7486514,.65),hair:u("Black hair",1117969,.57),silk:u("Sheen",2169114,.49),strand:u("Flyaway",2167830,.54),coat:b("Petrol shell",3294539,.73),web:b("Harness",2631466,.68),cloth:b("Padded twill",4279124,.85),orange:b("Rescue orange",12931100,.78,n),rubber:u("Elastomer",1251613,.66),rim:u("Piping",5858920,.41,.2),alloy:u("Weathered titanium",8751238,.35,.68),body:u("Graphite",2699576,.35,.48),copper:u("Copper",13926726,.3,.65),tape:b("Reflective trim",11651506,.28),red:u("Cable",12793878,.42),lamp:u("Optical status",9240575,.19,0,null,{emissive:322559,emissiveIntensity:1.7}),glass:u("Black ceramic",528914,.18,.24)}}function Dl(t,e,n=!1){const u=new Et;u.name="Lan Nguyen";const b=Nl.map((s,f)=>{const v=new Et;return v.name=s,v.userData.joint=f,u.add(v),v}),g=new Map,l=_i(),i=e>0;let a,h;function r(s,f){a=s,h=f}function m(s,f,v=[0,0,0],d=[0,0,0]){f.rotateX(d[0]||0),f.rotateY(d[1]||0),f.rotateZ(d[2]||0),f.translate(...v);const y=[a,h,s].join("/");if(g.has(y)||g.set(y,[]),n&&!f.index){const k=f.attributes.position.count,M=k>65535?new Uint32Array(k):new Uint16Array(k);for(let z=0;z<k;z++)M[z]=z;f.setIndex(new it(M,1))}g.get(y).push(!n&&f.index?f.toNonIndexed():f)}function p(s,f,v,d,y=i?22:12){m(s,new Ct(1,y,Math.max(6,y>>1)).scale(...v),f,d)}function o(s,f,v,d=0,y){const k=d?new zo(...v,i?2:1,d):new St(...v);m(s,k,f,y)}function w(s,f,v,d=i?6:4,y){const k=new Un(f.map(M=>ql(...M)));m(s,new x0(k,y??(f.length===2?1:(f.length-1)*(i?5:3)),v,d,!1))}function x(s,f,v=0,d=i?40:20,y=null){const k=(f.length-1)*(i?3:y?2:1);m(s,Ft(d,k,(M,z)=>{const[S,q,F,P=0,L=0]=Ea(f,z),T=wn*M,V=v*(.64*Math.sin(.147*S+3*Math.cos(T)+.65*Math.sin(7*T))+.36*Math.sin(T*12+.065*S)),A=[L-(q+V)*Math.sin(T),S,P-(F+V)*Math.cos(T),2*M,z];return y&&y(A,S,T),A}))}function c(){for(const[s,f]of g){const[v,d,y]=s.split("/"),k=Ko(f);if(k.scale(.001,.001,.001),y==="neck"){const z=k.attributes.position,S=[];for(let q=0;q<z.count;q++){const F=z.getY(q),P=Math.abs(z.getX(q)),L=1-.45*a0.smoothstep(F,.468,.529)-.1*a0.smoothstep(P,.056,.082);S.push(L,L,L)}k.setAttribute("color",new Ke(S,3))}const M=new Re(k,t[y]);M.name=s,M.userData={part:v,finish:y},M.castShadow=!0,M.receiveShadow=!0,b[+d].add(M),f.forEach(z=>z.dispose())}return g.clear(),{root:u,bones:b,materials:t}}return{set:r,put:m,sphere:p,box:o,cable:w,loft:x,finish:c,r:l,high:i}}const{sin:ze,cos:at,PI:We,abs:$o}=Math,gt=2*We,t1=(...t)=>new fe(...t),Ze=(t,e)=>Array.from({length:t},(n,u)=>e(u)),Cl={steel:[10726578,.27,.83],nickel:[14013898,.2,.72],graphite:[3423810,.35,.56],lacquer:[1053720,.146,.34],glass:[1521206,.16,.31],black:[1054234,.63],rubber:[2237219,.72],patina:[4353385,.47,.55],gold:[14193477,.27,.77],copper:[12016172,.31,.76],ceramic:[14934745,.29,.09],milk:[15656919,.51],saffron:[15233316,.33,.18],signal:[14629404,.36],mint:[7401184,.24,.2,3538881],fire:[16761678,.3,.12,16736295],plum:[9983185,.29,.11],denim:[3294293,.76],band:[5534068,.8],rib:[1845552,.79],carbon:[4477526,.5,.31],chalk:[14078653,.79],rain:[2179141,.55],tape:[12833477,.34,.29],orange:[14962972,.6],strap:[3027765,.83]},El=["Soft-Halo","Cassette","Ceramic","DANCO","Isolator","Forearm","Cuff","Tee","Storm"];function Vl(t){const e=new Et,n=new Map,u=new Map;e.name=El[t];let b=new $e,g=e.name;function l(s,f,v,d){const y=b,k=g;b=b.clone().multiply(new $e().makeRotationFromEuler(new Kt(...v)).setPosition(...f)),g=s,d(),b=y,g=k}function i(s,f,v=[0,0,0],d=[],y=[1,1,1]){const k=new $e().makeRotationFromEuler(new Kt(...d)).scale(t1(...y)).setPosition(...v);f.applyMatrix4(k.premultiply(b)),f.index||f.setIndex(Ze(f.attributes.position.count,z=>z));const M=g+"/"+s;n.has(M)||n.set(M,[]),n.get(M).push(f)}const a=(s,f,v,d=0,y)=>i(s,d?new zo(...v,1,d):new St(...v),f,y),h=(s,f,v,d)=>i(s,new Ct(1,20,14),f,d,v);function r(s,f,v,d,y=48,k=[0,0,0]){i(s,new st(v,v,d,y).rotateX(We/2),f,k)}function m(s,f,v,d,y,k=gt){i(s,new Hn(v,d,9,Math.max(8,Math.ceil(72*k/gt)),k),f,y)}function p(s,f,v,d,y=!1){const k=new Un(f.map(M=>t1(...M)));if(i(s,new x0(k,d??(f.length===2?1:f.length*4),v,8)),y)for(const M of[f[0],f.at(-1)])h(s,M,[v,v,v])}function o(s,f,v,d,y,k,M=0){const z=(y-k)*at(M)*.5,S=(y-k)*ze(M)*.5;p(s,[[f-z,v-S,d],[f+z,v+S,d]],k/2,1,!0)}function w(s,f,v,d=1.2){r("black",[s,f,v],d*1.19,d*.22,20),r("steel",[s,f,v+d*.155],d,d*.22,20),r("black",[s,f,v+d*.28],d*.52,d*.1,6)}const x={group:l,put:i,box:a,bulb:h,disc:r,ring:m,line:p,slit:o,bolt:w};[Ul,Ol,Hs,Hs,Hl,Gl,_l,Gs,Gs][t](x,t);for(const[s,f]of n){const[v,d]=s.split("/"),y=Ko(f);if(y.scale(.001,.001,.001),!u.has(d)){const[M,z,S=0,q=0]=Cl[d];u.set(d,new Mi({name:d,color:M,roughness:z,metalness:S,emissive:q,emissiveIntensity:q?1.4:1,side:On}))}const k=new Re(y,u.get(d));k.name=s,k.userData.part=v,e.add(k),f.forEach(M=>M.dispose())}const c=new z0().setFromObject(e,!0).getCenter(t1());for(const s of e.children)s.geometry.translate(-c.x,-c.y,-c.z);return e}function Ul({put:t,line:e,group:n,box:u,disc:b,bolt:g,slit:l}){const i=(h,r,m=0)=>[ze(h)*(84+m),r+8*at(h)-6*at(2*h),at(h)*(97+m)],a=[[-9,2],[-12,1],[-13,-1],[-12,-4],[-9,-6],[-4,-7],[5,-7],[10,-6],[12,-4],[13,-1],[12,1],[9,2],[-9,2]];t("band",Ft(128,12,(h,r)=>{const[m,p]=Ea(a,r);return i(h*gt,m,p)}));for(const h of[-10,10])e("rib",Ze(85,r=>i(r*gt/84,h,2)),1.6,150);for(const h of[-1,1]){for(let r=0;r<60;r++)e("tape",[i(r*.047*h,8,2),i((r+.56)*.047*h,8,2)],.31);for(let r=0;r<7;r++){const m=h*(.25+r*.419);n("Liner",i(m,0,-8),[0,m,0],()=>{u("rib",[0,0,0],[21,18,6],3);for(const p of[-4,4])b("gold",[p,0,-3],2.86,1.2,24)})}n("Hinge",i(1.48*h,0,0),[0,h*1.48,0],()=>{u("graphite",[0,0,1],[38,28,10],4),u("nickel",[0,0,6],[32,23,5],2),u("black",[0,0,8],[22,18,4],2);for(const r of[-2,-1,0,1,2])u(r===-2?"mint":"steel",[r*3,0,10],[1.5,12,1])});for(const r of[-4,-1,2])e(r===-4?"patina":"gold",Ze(33,m=>i(h*(.18+1.13*m/32),r+2*ze(m*.24),2.3)),.52,48)}e("black",[[91,-7,12],[104,-15,20],[112,-36,41],[95,-48,66],[62,-29,83],[48,-6,81]],2.15,67),e("saffron",[[91,-7,12],[103,-15,20],[109,-36,41],[94,-45,65],[61,-27,82],[48,-6,81]],.85,67),n("Buckle",[0,-14,-97],[0,We,0],()=>{u("black",[0,0,0],[38,26,9],4);for(const h of[-1,1])u("graphite",[h*10,0,5],[17,25,6],2);u("saffron",[0,0,8],[11,12,4],1.7)}),n("Receiver",[0,2,98],[],()=>{u("rib",[0,0,1],[58,31,8],4),u("ceramic",[0,0,6],[54,28,10],4.6),u("graphite",[0,0,11],[36,17,3],1.5),u("black",[0,0,12],[35,15,2],1),l("mint",-6,0,13,13,2);for(let h=0;h<4;h++)b("nickel",[4+h*2.4,0,13],.64,.38,12);for(const h of[-22,22])g(h,0,11)})}function Ol({group:t,put:e,disc:n,ring:u,box:b,line:g,bolt:l,slit:i}){const a=(h,r,m,p=112)=>[p*at(h),r+p*ze(h),m];for(const h of[-10,10])g("steel",Ze(49,r=>a(r*We/48,66,h)),2.5,80);e("rubber",Ft(80,28,(h,r)=>a(.16+h*(We-.32),66,ze(r*gt)*18,105+at(r*gt)*8+ze(h*117)*.45)));for(const h of[-16,16])g("copper",Ze(49,r=>a(.19+r*(We-.38)/48,66,h,107)),.98,64);for(const h of[-1,1])t(h===1?"Tape":"Monitor",[h*91,0,0],[0,h*We/2,0],()=>{e("rubber",Ft(152,32,(r,m)=>{const p=r*gt,o=m*gt,w=11+ze(p*43+ze(p*7))*.54;return[(32+at(o)*w)*at(p),(43+at(o)*w)*ze(p),-3+14*ze(o)]})),b("rib",[0,0,6],[60,76,6],3);for(let r=-7;r<=7;r++)b("black",[0,r*4,2.92],[38-$o(r)*2,1.2,.2]);b("graphite",[0,0,21],[86,108,29],13),b("black",[0,0,32],[79,101,18],9),b("saffron",[0,0,39],[76,97,12],6),b("rubber",[0,0,45],[66,86,4],2);for(const r of[-1,1]){for(const m of[-1,1])l(r*28,m*37,47,1.65);g("graphite",[[r*43,0,23],[r*45,28,23],[r*35,56,22],[r*16,64,22],[0,65,22]],4),n("steel",[r*42,0,24],7,4,32,[0,We/2,0])}b("graphite",[0,67,22],[34,21,12],3);for(let r=-2;r<3;r++)b("black",[r*5,67,28],[3,12,1]);if(h===1){b("graphite",[0,4,47.5],[61,51,3],1.5),b("glass",[0,9,49],[55,30,3],1.5);for(const r of[-13,13])n("black",[r,9,51],11.5,1.5),u("copper",[r,9,52],8,1.8),n("milk",[r,9,52],5,1,12),n("black",[r,9,52.6],2.6,1,6);i("gold",0,-2,51,32,1);for(let r=-2;r<=2;r++)b(r===1?"signal":"nickel",[r*9,-15,50],[7,7,4],1);for(let r=0;r<12;r++)b(r<4?"mint":"carbon",[r*3.6-20,-30,47.1],[2,3+r*.42,.4]);n("gold",[14,-55,21],4,8,16,[We/2,0,0]),g("black",[[14,-58,21],[22,-77,21],[50,-83,15],[65,-70,10]],2),g("saffron",Ze(157,r=>[60+5*at(r*gt/12)+8*ze(r*We/156),-70+r*.31,10+5*ze(r*gt/12)]),1.58,240),g("black",[[65,-21.64,10],[60,-7,9],[51,-4,12],[38,-10,13]],2.15,38)}else{n("graphite",[0,0,47],31,3);for(let r=0;r<6;r++)u(r===5?"gold":"black",[0,0,49],8+r*4,1);n("saffron",[0,0,49],6,3);for(const r of[-35,35])i("steel",0,r,47,28,2)}})}function Hs({group:t,put:e,disc:n,ring:u,line:b,box:g,bolt:l,slit:i},a){const h=a===3,r=h?"lacquer":"ceramic",m=h?"steel":"gold",p=h?"fire":"mint";for(const[o,w,x,c]of[["graphite",15,-1.9,1.4],[m,15.4,-1.1,.6],["black",15.1,0,1.6],[r,15.1,1.25,1.2],["graphite",13.2,1.95,.42],[r,12.65,2.32,.66]])n(o,[0,0,x],w,c,96);u(r,[0,0,1.19],14.88,.72),u(m,[0,0,2.5],12.41,.25),n("ceramic",[0,0,-2.55],13.8,.25);for(const o of[4,6,8,10,12])u("gold",[0,0,-2.7],o,.18);for(let o=0;o<72;o++){const w=o*gt/72;g("steel",[15.07*ze(w),15.07*at(w),-.03],[.39,.24,1.21],0,[0,0,-w]),o%3===0&&n("gold",[11*ze(w),11*at(w),-2.75],.4,.24,12),o%18===0&&l(14*ze(w+.17),14*at(w+.17),1.93,.5)}for(let o=0;o<4;o++)u(o===1?p:m,[0,0,2.7],10.85,.165,[0,0,o*We/2+.14],We*.414);if(h){for(const[o,w]of[[.68,"nickel"],[.17,"fire"]])b(w,[[-3.6,-4.4,2.72],[-3.6,4.4,2.72]],o),b(w,[[-3.6,4.4,2.72],[.8,4.4,2.72],[4,2.65,2.72],[4.3,0,2.72],[4,-2.65,2.72],[.8,-4.4,2.72],[-3.6,-4.4,2.72]],o);for(const o of[-1,1])i("gold",.1,0,2.77,4.9,.5,o*.91);for(let o=0;o<15;o++)g(o<4?"fire":"steel",[o*.62-4.34,-7.4,2.68],[.31,o%5?.85:1.42,.11])}else{g("graphite",[0,7.94,2.69],[4.1,1.12,.4],.19),g("saffron",[.95,7.94,2.91],[1.8,1.12,.52],.18),n("patina",[0,0,2.65],6.9,.2),n("black",[0,0,2.79],5.9,.18);for(let o=0;o<7;o++)i(o===3?"mint":"ceramic",o*1.2-3.6,0,2.95,1.32+ze(o*We/6)*5.8,.66,We/2);for(let o=0;o<4;o++)n("graphite",[o*1.1-1.65,-8.43,2.65],.24,.09,12)}for(const o of[-1,1])t(o===-1?"A":"B",[o*4.1,-13.25,-1.46],[],()=>{g("graphite",[0,0,0],[6.8,4.2,2.25],.68),g(m,[0,-1.6,.26],[5.8,2,1.7],.35);const w=(x,c,s=0)=>[x+(h?.58:2.1)*ze(We*c)**2+c*(h?-1.2:1.7),-2.1-c*((h?10:13)+o*1.8),s-1.37*ze(gt*c)+.6*c];e(h?"black":"copper",Ft(4,32,(x,c)=>w(5.3*(x-.5),c)));for(let x=-3;x<4;x++)b(m,Ze(17,c=>w(x*.65,c/16,.05)),.096,32),g("gold",w(x*.65,1,.09),[.41,1.7,.15])})}function Hl({box:t,group:e,disc:n,ring:u,slit:b,line:g,bolt:l}){t("black",[0,0,0],[76,111,25],11),t("steel",[0,0,-8],[71,108,15],7),t("carbon",[0,0,6],[70,106,18],8),t("graphite",[0,0,13],[64,101,9],4),t("rubber",[0,-5,17.5],[54,75,3],1.4),t("black",[0,26,19],[53,27,4],2),t("glass",[0,26,21],[48,21,2],1);for(let i=-7;i<8;i++)t($o(i)<2?"mint":"patina",[i*2.8,26,22.25],[1.6,1.5+11*Math.exp(-i*i*.11),.45]);for(let i=0;i<9;i++)t(i%2?"rubber":"graphite",[0,-41+4*i,19],[49,3.4,4],1,[.17,0,0]);t("black",[0,-1,20],[51,19,3],1.4),b("steel",0,-1,21,45,8),b("rubber",0,-1,22,40,5),t("plum",[9,-1,25],[21,14,9],3);for(let i=-2;i<3;i++)t("black",[9+i*2.7,-1,29.5],[1,9,1]);for(const i of[-1,1]){for(const a of[-1,1])l(26*i,45*a,17.6,2);for(let a=-6;a<7;a++)t("black",[i*36,5*a,3],[5,2.8,17],1);t("saffron",[i*31,-28,15],[5,22,5],2)}for(let i=0;i<8;i++)t(i<3?"fire":"black",[-17+4.5*i,45,18],[2.7,4,.8]);e("Dial",[19,57,0],[-We/2,0,0],()=>{n("black",[0,0,0],9,12),u("gold",[0,0,4],8.7,.95),n("graphite",[0,0,9],8,9);for(let i=0;i<26;i++)t("steel",[8*at(i*gt/26),8*ze(i*gt/26),9],[.8,.8,7]);b("fire",3.4,0,13.32,6,1.5)}),u("steel",[-22,56,0],7,1.7),g("copper",[[-24,58,0],[-36,66,-2],[-54,52,0],[-55,12,3],[-49,2,3],[-43,18,3],[-46,44,2],[-33,62,-2],[-22,57,0]],2.25,63,!0),t("plum",[-48,47,-1],[13,9,9],2,[0,0,-.35]),t("black",[0,0,-17],[31,92,5],2),t("steel",[0,5,-21],[26,84,6],2),t("rubber",[0,0,-24],[19,54,1])}function Gl({group:t,put:e,box:n,disc:u,ring:b,bulb:g,line:l,bolt:i,slit:a}){const h=(r,m,p,o)=>u(r,[0,m,0],p,o,48,[We/2,0,0]);for(const[r,m,p,o]of[["graphite",125,23,234],["steel",211,44,19],["black",233,49,30],["graphite",250,47,5],["gold",218,45,4],["graphite",18,34,22],["copper",3,31,10],["black",-7,32,11],["steel",-15,31,5]])h(r,m,p,o);for(let r=0;r<20;r++){const m=r*gt/20;n("rubber",[48*ze(m),234,48*at(m)],[9,26,6],2,[0,m,0]),u("black",[39*ze(m),252.9,39*at(m)],3,1,8,[We/2,0,0])}h("black",253,31,3),h("steel",255,24,2),h("rubber",257,21,2);for(const r of[-1,1]){const m=r===1?"saffron":"carbon";l("steel",[[r*26,29,0],[r*38,205,0]],8),l("graphite",[[r*34,138,0],[r*39,202,0]],11),l("gold",[[r*34,135,0],[r*34,141,0]],12);for(const o of[-1,1])l(o===1?"black":"signal",[[r*23,8,o*8],[r*40,63,o*9],[r*42,92,o*13],[r*41,150,o*25],[r*22,216,o*22]],3.5);for(let o=0;o<6;o++)n("black",[r*34,140+o*8,-4],[23,3,21],1.5);const p=(o,w,x=0)=>{const c=(.18+o*1.07)*r,s=42+w*150+ze(o*We)*12+w*o*7,f=30+w*14+ze(w*We)*5+x;return[ze(c)*f,s,at(c)*f]};e(m,Ft(24,22,p));for(const o of[0,1])l("steel",Ze(13,w=>p(o,w/12)),1.74);for(const o of[0,1])l("graphite",Ze(13,w=>p(w/12,o)),2);for(const o of[.07,.83,.89])l("black",Ze(13,w=>p(w/12,o,.6)),2);for(const o of[.15,.75])i(...p(.22,o,.2),2.3);l("steel",[[r*12,26,-24],[r*17,192,-32]],8),l(r===1?"saffron":"patina",[[r*12,26,-24],[r*15,121,-31]],10)}n("rubber",[0,114,29],[16,171,15],4,[-.079,0,0]);for(let r=0;r<20;r++)n(r<6?"mint":"steel",[0,50+r*6.5,32+r*.53],[11,2.5,3]);n("rubber",[0,-49,0],[77,76,37],16),n("carbon",[0,-51,12],[69,69,25],10),n("saffron",[2,-51,24],[53,51,6],3,[0,0,.08]);for(const r of[-1,1])for(const m of[-1,1])i(20*r,-51+m*18,27,2);u("graphite",[0,-50,27],14,3),b("gold",[0,-50,29],11,1.8);for(let r=-2;r<=2;r++)a(r===-2?"mint":"black",0,-50+r*2.9,29.6,14,1.6);for(let r=0;r<5;r++){const m=r===4,p=[.95,1,.91,.75,.88][r],o=(r-1.5)*.08;t("Digit "+(r+1),m?[-33,-33,-3]:[(r-1.5)*19.4,-86+3*$o(r-1),2],[m?.19:.1,m?.56:o,m?-.87:o],()=>{function w(x){const c=[36,27,21][x]*p;x>2||t("Digit "+(r+1),[0,0,0],[x===0?.02:m?.37:.26+r*.053,0,m&&x?.25:0],()=>{const s=(m?20:17)-x*1.3;u("graphite",[0,0,0],s*.51,s,20,[0,We/2,0]);for(const f of[-1,1])u("gold",[f*s*.5,0,0],s*.29,1.1,12,[0,We/2,0]);n("black",[0,-c*.52,0],[s*.8,c-2,s*.83],5),n(x===2?"carbon":"ceramic",[0,-c*.52,3.8],[s*.94,c*.71,s*.6],4);for(const f of[-1,1])l("copper",[[f*3,1,8],[f*3,-c*.5,9],[f*3,-c,6]],.92);x<2?t("Digit "+(r+1),[0,-c,0],[],()=>w(x+1)):g("rubber",[0,-c,0],[s*.43,7,s*.44])})}w(0)})}}function _l({line:t,box:e,bulb:n,group:u,disc:b,ring:g}){const l=[[-2,15,0],[-6,18,0],[-12,16,-1],[-14,8,-2],[-11,-.8,-3],[-7,-10,-2],[-2,-14,0],[3,-15,2],[6,-11,3],[5,-7,3]];t("nickel",l,.86,108),t("gold",l.map(([i,a,h])=>[i,a,h+.65]),.31,108),u("Driver",[4.8,-6,3],[.17,0,-.32],()=>{n("ceramic",[0,0,0],[3.9,6,3.3]),b("graphite",[0,1,3.14],2.18,.58),g("gold",[0,1,3.39],2,.28);for(let i=-1;i<2;i++)for(let a=-1;a<2;a++)b("black",[i*.81,1+a*.82,3.44],.23,.08,8);b("mint",[0,-2,3.14],.42,.3)}),u("Counterweight",[-1.5,13.5,0],[.23,.15,.27],()=>{n("graphite",[0,-2,0],[2.52,4.2,2.37]),n("ceramic",[0,1,0],[2.91,4.6,2.76]),g("gold",[0,-2,0],2.37,.23,[We/2,0,0]);for(let i=-1;i<2;i++)e(i===0?"mint":"gold",[i*.94,1,2.68],[.39,2.6,.12])})}function Gs({put:t,line:e,box:n,group:u,bolt:b},g){const l=g===8,i=l?"rain":"chalk",a=l?"strap":"band",h=[[0,214,125],[9,216,126],[58,207,126],[90,218,126],[153,189,108],[222,179,115],[271,174,119],[323,192,126],[382,202,136],[448,210,126],[486,217,114],[515,200,98],[538,155,84],[558,90,77],[564,76,68]],r=(p,o,w=0)=>{const[x,c,s]=Ea(h,o),f=ze(p*1.7+ze(p*3))*19,v=l?1:.87,d=2.8*ze(10*p+ze(x*.03))*ze(o*We)**2+1.7*ze(18*p-.015*x)+3.3*ze(x*.09+5*ze(1.65*p))*Math.exp(-((o-.24)**2)*24),y=.85*ze(28*p+x*.04);return[(c*v+w+d+y)*ze(p),x+12*at(2*p)*(1-o)-Math.max(0,at(p))**6*o**8*(l?19:51),(s+w+d*1.25+y)*at(p)+f*.42*ze(We*o)]};t(i,Ft(140,84,(p,o)=>r((p-.5)*gt,o)));for(const p of[.007,.027,.043])e(a,Ze(97,o=>r(o*gt/96,p,1.4)),1.36,172);function m(p,o,w=0){const[x,c,s]=r(p,1),f=(l?9:5)*ze(o*3.14)+w+o*(l?14:3);return[x+f*ze(p),c+o*(l?74-29*at(p):16),s+f*at(p)]}t(l?"rain":"rib",Ft(128,10,(p,o)=>m(p*gt,o)));for(const p of[0,.91,1])e(l?p===.91?"orange":"strap":"rib",Ze(97,o=>m(o*gt/96,p,1.5)),2.1,140);for(const p of[-1,1]){for(const w of[0,We])e(a,Ze(31,x=>r(w+p*(1.54-.73*x/30),.55+.45*x/30,1)),1.66,73);e(a,Ze(42,w=>r(p*(1.52+.08*ze(w*.19)),.01+.57*w/41,1.2)),2.54,72);const o=l?[[0,48,45],[19,47,44],[55,47,47],[60,58,56],[99,62,53],[178,67,58],[220,71,65],[256,64,62],[293,75,67],[365,81,75],[434,85,80],[480,95,77],[527,85,66],[555,61,50],[571,22,28],[575,0,0]]:[[0,76,58],[9,76,59],[48,83,64],[116,92,75],[143,82,70],[172,61,49],[194,31,26],[198,0,0]];u(p>0?"Left sleeve":"Right sleeve",[p*172,l?-29:319,0],[0,0,p*(l?.19:.38)],()=>{function w(c,s,f=0){const[v,d,y]=Ea(o,s),k=p*(l?116:72),M=ze(s*We)**2,z=3.5*ze(v*.096+4*ze(c)+2*at(c*2))*M+1.33*ze(9*c-v*.051);return[k+(d+f+z)*ze(c),v,(y+f+z)*at(c)-17*M]}const x=(c,s,f,v)=>t(c,Ft(64,Math.ceil((f-s)*56),(d,y)=>w(gt*d,s+(f-s)*y,v)));if(x("rib",0,.134,0),x(l?"rain":"denim",.134,.45,0),x(l?"tape":"band",.45,.501,0),l)x("orange",.501,.616,0),x("rib",.616,.678,0),x("orange",.678,1,0);else if(x("denim",.501,1,0),p===-1){t("strap",Ft(20,20,(c,s)=>w(-.35+.81*c,.57+.21*s,2.5)));for(let c=0;c<3;c++)e(c===0?"tape":"signal",Ze(8,s=>w(-.21+.5*s/7,.61+c*.047,4)),2,16)}for(const c of[.01,.12,.45,.501])e("strap",Ze(45,s=>w(s*gt/44,c,1.8)),1.68,84);for(const c of[.52,2.78])e("strap",Ze(32,s=>w(c*p,s*.84/31,2.1)),1.47,64)})}if(l){const p=Ze(57,c=>r(0,c/56,5)).concat(Ze(10,c=>m(0,(c+1)/10,5)));e("rib",p,10,130),e("steel",p.map(([c,s,f])=>[c,s,f+8]),2.7,110);for(const c of[-1,1]){e("strap",Ze(48,f=>r(c*.14,f/47,4)),3.1,83),e("tape",Ze(30,f=>r(c*(.153+f*.031),.737+.024*f/29,4)),4,64);const s=(f,v,d=7)=>r(c*(.23+.69*f),v*.183+.157+f*.036,d);t("strap",Ft(28,18,s)),t("rain",Ft(28,12,(f,v)=>s(f,.78+v*.26,12)));for(const f of[0,.8,1])e("strap",Ze(22,v=>s(v/21,f,14)),2.82,48);for(const f of[.18,.8])b(...s(f,.866,15),3.2);if(c===1){const f=s(.79,.14,9);n("rubber",f,[18,11,6],3);for(let v=0;v<3;v++)n("steel",[f[0]-5+v*5,f[1],f[2]+3],[1.3,5,1])}}const[o,w,x]=r(0,.775,14);n("steel",[o,w,x],[14,20,12],3),n("orange",[o,w-22,x+6],[12,42,8],3),e("strap",[r(-.35,.642,2),r(-.35,.635,21),r(-.37,.594,21),r(-.37,.588,2)],5),e("orange",Ze(13,c=>r(-.41+.07*c/12,.619,24)),1.7,18);for(let c=0;c<7;c++)e(c===0?"orange":"tape",Ze(19,s=>r(We+(s/18-.5)*1.25,.649-c*.016,3)),1.6,32)}for(const p of[!1,!0]){const o=p?We:.53,w=p?2.21:1,x=(c,s)=>r(o+w*c,.609+w*s,4);for(let c=-4;c<=4;c++){const s=$o(c)>2?l?"orange":"signal":l?"tape":"denim",f=.0134*(5-$o(c));e(s,Ze(10,v=>x(c*.043+(v/9-.5)*.047,f*(v/4.5-1))),2.22*w,17)}e(l?"tape":"rib",Ze(18,c=>x((c/17-.5)*.406,-.081)),1.9*w,35)}}function Wl(t,e){const n=[];function u(b,g,l,i,a,h=!1){const r=[],m=new fe(b,g,l),p=[];function o(F,P="17242a",L=.36,T=0,V=.38){p.push([F.attributes.position.count,-2-V]),F.rotateY(i),F.translate(b,g,l),r.push({g:F,mat:[T?10:L>.4?11:12,P,L,T],gain:1,o:{}})}const w=(F,P,L,T,V,A,I,N,E)=>o((Math.min(F,P,L)<.005?new St(F,P,L):new zo(F,P,L,1,Math.min(.004,F*.15,P*.15,L*.15))).translate(T,V,A),I,N,E),x=h?.224:a===3?.138:.3,c=h?.159:a===3?.13:.19,s=c*.5,f=(F,P,L,T,V,A,I=.73)=>o(new st(T,T,V,24).translate(F,P,L),A,I),v=(F,P,L)=>o(new x0(new Un(F.map(T=>new fe(...T))),24,P,7),L,.06,0,.59);a===4&&w(.17,1.02,.16,0,-.51,0,"657974",.71),w(x,.032,c,0,.016,0),w(x-.01,.002,c-.01,0,.033,0,"c29253",.77),w(x-.014,.006,c-.014,0,.037,0,"4a5961",.5),w(x*.76,.008,.002,0,.018,s,"060b11"),w(x*.69,.002,.002,0,.018,s+.001,"80fff9",0,2);for(const F of[-1,1])for(const P of[-1,1])f(F*(x/2-.016),.04,P*(s-.016),.0032,.0015,"b3bbc0"),f(F*(x/2-.016),.0409,P*(s-.016),.0016,4e-4,"151d21",0);for(let F=0;F<9;F++)w(.003,.001,.011,-x*.32+F*.005,.04,s-.022,"0a1016");for(let F=0;F<3;F++)w(.008,.004,.01,x*.21+F*.011,.041,s-.021,F?"151c21":"ff8236",.14,F?0:2);const d=s-.021;w(x*.21,.004,.006,0,.041,d,"cbf6ff",0,2);const y=n.length;e.uniforms.inspection.value[y].set(b+Math.sin(i)*d,g+.044,l+Math.cos(i)*d);const k=Vl(a),M=a===0?.134:a===5?.265:a===1?.197:a===3?.118:.109;if(a===3){f(0,.044,-.024,.029,.008,"0d1a1d"),f(0,.078,-.024,.005,.06,"c39058");for(const F of[-1,1])w(.003,.06,.004,F*.007,.077,-.024,"8899a1",.78);w(.017,.017,.025,0,.109,-.016,"202b2d")}else if(a===5||a===4)f(0,.043,0,a===5?.061:.033,.006,"131b20"),f(0,.049,0,a===5?.042:.024,.006,"a77843");else{const F=h?.17:.311,P=h?-.062:-.07;f(0,.044,P,.016,.008,"10161d"),f(0,(F+.044)/2,P,.007,F-.044,"a68056"),w(.017,.012,h?.036:.088,0,F,h?-.072:-.035,"233641",.47),w(.058,.011,.023,0,F+.009,h?-.077:0,"11191d")}for(const F of k.children){const P=F.geometry,L=F.material;a===3&&P.rotateX(-.22),a===0&&P.rotateX(.5),a===5&&P.rotateZ(Math.PI),P.translate(0,M,0),o(P,L.color.getHexString(),L.metalness,L.emissiveIntensity>1?2:0,L.roughness),L.dispose()}h&&v([[.106,.02,.026],[.119,.02,.027],[.122,.006,-.03],[.115,.004,-.091],[.094,.008,-.111],[.077,.006,-.19],[.079,.008,-.212]],.003,"eb7731");const[[,z]]=i0({parts:r});let S=0;for(const[F,P]of p){const L=S+F;for(;S<L;S++)z.attributes.params.setXY(S,-1.05-y*.08,P)}const q=new Re(z,e);q.name="Display "+a,t.add(q),n.push([q,m])}return u(24.427,.771,6.224,.08,0,!0),u(26.912,1.284,21.12,-Math.PI/2,5),u(26.866,1.284,21.648,-2.12,1),u(41.305,1.023,30.942,Math.PI,4),u(24.887,1.102,41.075,Math.PI,3),b=>{for(const[g,l]of n)g.visible=l.distanceToSquared(b)<83}}const $l=new fe(0,1,0),Xl=new fe(0,-.033,-.073);function Yl(t,e,n,u){return u.set(e*.269,t.pedal?1.023:1.01,.166).sub(Xl).applyAxisAngle($l,t.bar).addScaledVector(Zl,-.59).divide(n)}const Zl=new fe(0,0,1);function _s(t,e,n,{ell:u,line:b}){const g="1a2127",l="303938",i="866744",a=(r,m,p,o,w,x,c)=>u(r,m*t,p,o,w,x,c,n,12,6);if(a(g,0,0,.004,.034,.03,.029),a(g,0,.005,-.034,.044,.022,.052),a(l,0,.008,-.065,.045,.014,.025),e){a(g,0,-.011,-.096,.042,.024,.018),a(g,0,-.035,-.106,.04,.023,.012),a(g,-.036,-.028,-.028,.015,.026,.022);return}const h=(r,m,p)=>{for(let o=0;o<m.length;o++){const w=m[o];o&&b(r,m[o-1],w,p,n,8),u(r,...w,p,p,p,n,8,4)}};for(let r=0;r<4;r++){const m=t*(-.031+.0205*r),p=.0105-4e-4*r,o=[];for(let w=0;w<=7;w++){const x=w*(.392-.014*r);o.push([m,-.033+.035*Math.cos(x),-.073-.035*Math.sin(x)])}h(g,o,p),a(l,m*t,.016,-.064,.009,.006,.015),a(i,m*t,.011,-.086,.006,.003,.003)}h(g,[[-.019*t,0,-.012],[-.035*t,-.018,-.031],[-.04*t,-.041,-.036],[-.037*t,-.059,-.048],[-.029*t,-.067,-.071]],.013)}const wa=new Set(["probe","check","array","letters","credit"]),tn=(...t)=>new fe(...t),{sin:ho,cos:Kl}=Math,Ws=tn(-.017,-.077,.069),W1=tn(-.078,-.104,-.119),S1=tn(.056,-.066,-.08),Ql=tn(-.04,.059,-.026),$1=[3.67,[-135,-143,-172],70,61,79];function Jl(){const t=$0(5,$1);t.stamp(-19,-77,69,22,22,22,0),t.segment([[-20,-78,66,19],[-12,-99,35,17],[13,-99,12,17]],0),t.stamp(20,-98,11,37,15,28,0),t.stamp(-22,-86,28,13,21,26,0),t.segment([[-23,-79,42,13],[-23,-65,21,12],[-22,-49,6,11],[-12,-39,-6,10],[3,-37,-19,9.5],[12,-31,-25,8.8]],0);for(let e=0;e<4;e++){const n=-6+18.8*e,u=9.6-.46*e,b=[-64,-68,-56,-38][e];t.segment([[n-5,-99,21,u+4],[n,-99,-5,u+2],[n+8,-97,b*.47,u],[n+17,-93,b*.8,u-.36],[n+25,-88,b,u-1.1]],0)}return t.mesh()}function e3(){const t=$0(6,$1);return t.stamp(0,0,0,24,24,24,0),t.segment([[0,0,2,21],[-5,-5,-25,20],[-17,-15,-54,19]],0),t.stamp(-13,-18,-43,18,36,30,0),t.stamp(-26,-9,-32,17,20,23,0),t.segment([[-25,-9,-26,16],[-46,-20,-40,13],[-67,-28,-53,12],[-80,-38,-68,10],[-83,-55,-87,9]],0),t.segment([[-15,6,-38,13],[-26,5,-64,11],[-35,-10,-90,10],[-39,-26,-103,9],[-46,-42,-101,8.6],[-53,-55,-99,8]],0),t.segment([[-12,-8,-45,13],[-17,-14,-74,11],[-23,-32,-97,10],[-31,-53,-98,9.4],[-49,-67,-86,9],[-61,-72,-84,8]],0),t.segment([[-9,-25,-43,13],[-10,-34,-68,10],[-13,-51,-86,9],[-26,-65,-83,8],[-39,-69,-68,7.8],[-41,-63,-58,7]],0),t.segment([[-6,-42,-34,10],[-6,-50,-57,8],[-9,-65,-70,7.7],[-20,-76,-63,7.4],[-31,-73,-51,6.8]],0),t.mesh()}function $s(t=!1){const e=$0(t?14:7,$1);e.stamp(0,0,0,25,22,23,0),e.stamp(-17,-8,-40,34,18,35,0),t?e.segment([[-15,-6,-26,18],[-35,-25,-44,14],[-46,-53,-52,11],[-54,-74,-62,10],[-57,-76,-82,9]],0):e.segment([[-15,-6,-26,18],[-37,-16,-41,14],[-55,-29,-60,11],[-61,-42,-65,9]],0);for(let n=0;n<4;n++){const u=-47+n*18,b=9.9-n*.76;e.segment([[u+8,-9,-39,b+5],[u,-13,-67+n*3,b+1],[u-6,-23,-93+n*8,b],[u-11,-40+n*2,-110+n*12,b-.6],[u-15,t?-56-n*.71:-56+n*3,-118+n*15,b-1]],0)}return e.mesh()}function n1({j:t,job:e,far:n,skin:u,pos:b,point:g,idx:l,ell:i,box:a,line:h}){const r=e==="fibre",m=e==="probe",p=e==="credit",o=e==="letters";if(n)r&&!t?i(u,.031,-.02,-.049,.041,.045,.066,2):t?i(u,-.023,-.02,-.043,.041,.045,.061,2):i(u,.011,-.092,.007,.051,.023,.078,2);else{const w=r&&!t,{p:x,indices:c,shade:s}=w?$s(!0):t?p||o?$s(p):e3():Jl(),f=b.length/3,v=new tt("#"+u);for(let d=0;d<s.length;d++)g((w?-1:1)*x[3*d],x[3*d+1],x[3*d+2],v,2,s[d]);if(w)for(let d=0;d<c.length;d+=3)l.push(f+c[d],f+c[d+2],f+c[d+1]);else for(const d of c)l.push(d+f);if(r&&!t)return;t?!p&&!o&&(i("be826b",-.09,-.051,-.082,.002,.009,.006,2,10,5),i("c79179",-.049,-.048,-.108,.0055,.007,.0022,2,10,4)):i("c18c78",.006,-.027,-.019,.006,.002,.007,2,10,4)}if(!(r&&!t)){if(t){if(o)return;if(p){a("cea765",-.068,-.066,-.102,.088,.003,.055,5),a("353c44",-.068,-.064,-.094,.085,.002,.009,4),a("86eac9",-.094,-.064,-.116,.011,.002,.009,6);return}const w=Ql,x=c=>w.clone().lerp(W1,c).toArray();if(r){for(const c of[-1,1]){const s=x(.73),f=x(.88);s[0]+=.005*c,f[0]+=.004*c,h(c<0?"db8427":"232832",x(.11),s,.006,4,9),h("bbbab1",s,f,.003,5,8),h("e7d5a1",f,x(1),.0021,5,8)}i("8e8a7c",...x(.11),.007,.007,.007,5,8,3);return}h(m?"c38132":"36404c",x(0),x(.765),m?.0095:.008,4,12),h("273230",x(.33),x(.68),.0102,4,12),h("a9a398",x(.756),x(.845),.006,5,10),h("d9d3b9",x(.84),x(1),.0026,5,8),h(m?"ff7a25":"77d8f7",x(.21),x(.248),.0098,6,12),i("263338",...x(0),.009,.009,.009,4,9,4);return}if(!o){if(a("28323a",.107,-.065,-.039,.227,.029,.171,4),m){a("215d4e",.107,-.046,-.039,.199,.012,.145,4),a("16272d",.107,-.036,-.039,.073,.019,.073,4),a("a0adb3",.107,-.023,-.039,.054,.01,.054,5);for(let w=0;w<8;w++){for(const x of[-1,1])a("bf9258",.076+.009*w,-.038,-.039+.046*x,.006,.011,.019,5);a("c09150",.055+.015*w,-.04,.031,.008,.009,.014,5)}for(let w=0;w<3;w++)a("1c2432",.173,-.036,-.077+.038*w,.033,.012,.021,4);if(a("6dddc4",.031,-.035,-.083,.017,.009,.014,6),!n)for(let w=0;w<7;w++)a("968357",.04+.002*w,-.039,-.083+.012*w,.0012,.001,.058,5),a("26373b",.026,-.036,-.068+.013*w,.016,.009,.007,4)}else{a("16363a",.107,-.048,-.039,.203,.006,.139,4);for(let w=0;w<7;w++){const x=.064+.029*Kl(w*1.36);a(w%3===0?"e4a045":"6dddc4",.024+x*.5,-.043,.012-w*.017,x,.002,.006,6);const c=.014+.084*Math.abs(ho(w*.314));a(w<5?"6dddc4":"e4a045",.13+w*.009,-.043,.016-c*.5,.006,.002,c,6)}}if(!n)for(const w of[.003,.211])for(const x of[-.115,.037])i("807767",w,-.05,x,.003,.001,.003,5,8,3)}}}function t3(t,e,n,u,b,g){const{job:l,c:i,lift:a,beat:h,move:r,active:m}=n,p=l==="probe",o=l==="letters",w=l==="credit",{upper:x,fore:c}=t.shape,s=t.boardFrame??(t.boardFrame=new $e),f=t.toolFrame??(t.toolFrame=new $e),v=.18+.114*a+.041*r;e||s.makeRotationFromEuler(new Kt(v,-.103+.071*r,.051-.054*h,"YXZ"));const d=tn(-.135+.019*r,1.047+.055*a+.016*h,-.34-.016*r+.02*a),y=d.clone().sub(u);if(e){const k=i*(p?1.08:1.43),M=Math.floor(k),z=k-M,S=N=>{const E=Math.max(0,Math.min(1,N));return E*E*(3-2*E)},q=S((z-.29)/.58),F=N=>3.5+3.5*ho(N*1.9),P=F(M)+(F(M+1)-F(M))*q,L=ho(Math.PI*S((z-.16)/.84))**2,T=(1-m)*.063+m*L*.044,V=w?tn(-.068,-.086,-.102):o?tn(-.062,-.065,-.118):W1,A=w?tn(.143,-.033+T+.017*h,-.025):o?tn(.123+.028*r,-.043+T,.016-.064*r):p?tn(.076+P*.009,-.0315+T,.007):tn(.054+P*.012,-.0405+T,.012-.017*(2+ho(M)+(ho(M+1)-ho(M))*q));f.makeRotationFromEuler(new Kt(w||o?.28:.417-.047*h,.45+.067*r,-.32+.085*h,"YXZ")),g.copy(A).applyMatrix4(s).sub(V.clone().applyMatrix4(f));const I=g.clone().sub(u);I.length()>x+c-.004&&g.copy(u).add(I.setLength(x+c-.004)),f.setPosition(g)}else{const k=x+c-.018;y.length()>k&&d.copy(u).add(y.setLength(k)),s.setPosition(d.sub(Ws.clone().applyMatrix4(s))),g.copy(Ws).applyMatrix4(s)}return b.copy(Dt(u,g,e?tn(1.1,-.64,.54):tn(-.32,-1,.19),x,c)),n.support??(n.support=[]),n.support[e]=e?f:s,0}const vn=(...t)=>new fe(...t),{cos:Xo,sin:n0,min:Eo,max:ka}=Math,Wi=[[28,9.05,1.51],[8.6,9.38,1.645],[-10.9,8.85,1.49],[-29,7.78,1.16]],$i=vn(.058,-.04,.065),Vo=vn(-.069,.148,.062);function Xi(){const t=$0(4),e=(...n)=>t.stamp(...n,0);e(58,-40,65,20,23,20),e(57,-26,49,21,28,24),e(55,-10,32,18,33,22),e(53,-3,16,15,38,25),e(51,.5,2,12.7,35,16),e(37,3,48,15,23,15),t.segment([[44,-9,51,15],[32,11,48,13.2],[16,21,49,11.6],[-1,26,48.7,10.4],[-14,29,46.7,10],[-26,30,40,9.7],[-36,29,31,9]],0);for(const[n,u,b]of Wi){const g=[[52,.83*n,20,u+2.8],[50,n,4,u+1.66]];for(let l=0;l<=6;l++){const i=l/6,a=b*i,h=u+.69-1.61*i,r=38+h+.39;g.push([Xo(a)*r,n-4*i*i,-n0(a)*r,h])}t.segment(g,0)}return t.mesh()}const A1=(t,e)=>t.setX(t.x*e);function n3({id:t,j:e,far:n,skin:u,form:b,add:g,ell:l,pos:i,idx:a,point:h}){const r=e?1:-1;if(n)l(u,.055*r,-.017,.04,.021,.043,.046,2),l(u,.046*r,0,-.009,.018,.04,.034,2),l(u,.018*r,-.006,-.041,.031,.035,.013,2);else{const{p:w,indices:x,shade:c}=Xi(),s=i.length/3,f=new tt("#"+u);for(let d=0,y=0;d<c.length;d++,y+=3){const k=w[y],M=w[y+1],z=w[y+2],S=Eo(1,.6+ka(0,Math.hypot(k,z)-.038)*29),q=M+.004*Eo(1,ka(0,-z/.046)**3),F=Eo(Math.abs(q-.0182),Math.abs(q+.0012),Math.abs(q+.02)),P=1-.48*Eo(1,ka(0,(.012-z)*70))*Math.exp(-((F/.00216)**2));h(r*k,M,z,f,2,S*P*c[d])}for(let d=0;d<x.length;d+=3)a.push(s+x[d],s+x[e?d+1:d+2],s+x[e?d+2:d+1]);const v=(d,y,k,M)=>{const z=new Ct(1,9,5).scale(.00132,M,.0062).rotateY(d*r);g("cb9076",z.translate(r*k*Xo(d),y,-k*n0(d)),2)};for(const[d,y,k]of Wi)v(k-.045,.001*(d-3.8),.001*(36+2*y),55e-5*y);v(-2.357,.029,.0563,.0055)}const m=t===105?"e6d7b3":t===36?"514459":t===37?"913d3c":"2e7675",p=(w,x,c,s=!1)=>b(w,c.map(([f,v,d])=>[.001*f,.001*v,.001*v,0,0,d]),x,22,null,s);p(m,26,n?[[-68,33],[-45,38],[49,38],[65,42]]:[[-69,30],[-67,33],[-63,34],[-46,38,.92],[-38,38,.75],[38,38,.78],[44,38],[60,41],[65,41,.72]],!0),p("d4ab68",5,[[52,40],[54,41.6],[63,42.3],[65,41]]),p("203337",4,[[64,42],[68,42],[71,37],[72,36]],!0),n||(p("d3a972",5,[[-53,36.8],[-51,37.5],[-49,37.6]]),p("498383",26,[[71,29],[73,29],[73,27],[71,26]]),l("a87b47",-.01*r,.072,.01,.0076,.0037,.0076,5));const o=[vn(-.01,.071,.01),vn(-.015,.107,.014),vn(-.021,.122,.019),vn(-.034,.132,.032),Vo.clone()].map(w=>A1(w,r));g("e5c987",new x0(new Un(o),n?4:13,.0038,n?5:9,!1),4),n||l("4d3427",r*Vo.x,Vo.y,Vo.z,.00312,.00312,.00312,4)}const Xs=t=>(t=Eo(1,ka(0,t)),t*t*(3-2*t));function o3(t,e,n,u,b,g,l){if(g){const c=g.drinkActive??b;b=g.drinkActive=c+(b-c)*(1-Math.exp(-l*4.4))}const i=u==="date",a=i||t>=104,h=t===36?-1:1,r=a?(e/8.64+.5*(t%2))%1:(e*(.099+.004*(t%6))+t*.173)%1,m=(c,s)=>Xs((r-c)/(s-c)),p=(m(.024,.192)-m(.408,.613))*b,o=(m(.072,.244)-m(.374,.544))*b,w=(m(.19,.25)-m(.363,.414))*Xs((o-.84)/.16),x=.5+.5*Xo(n*1.91);return{job:u,c:n,active:b,move:x,cupArm:h===1?1:0,sipFocus:p,lift:o,seal:w,chat:a&&r>.61&&r<.94,lean:.03+.053*p,pitch:-.036-.166*p+.128*w,yaw:(i?h*(.33+.07*n0(e*.92)):.155*n0(n*.87))*(1-p)-h*.083*p,turn:(i?h*.19:.061*n0(n*1.94))*(1-.8*p),smile:a?.43:.076}}const a3=vn(0,-1,0),Nn=vn(),Ys=vn(),la=vn(),o1=vn(),Zs=vn(),a1=new Qt,Ks=new Qt,s3=new Kt;function i3({id:t,rig:e,shape:n,mat:u},b,g,{c:l,lift:i,seal:a,sipFocus:h}){const r=g?1:-1,m=g?12:9,p=e[m+2],o=u.uniforms.expression.value;o.x+=(.245-o.x)*a,o.y+=(1-o.y)*a*(.19+.08*n0(4*l)),o.z*=1-.78*h,o.w-=(.56-.32*a)*h,u.uniforms.affect.value.x*=1-.83*a,p.makeRotationFromEuler(s3.set(.036+.268*i+.024*n0(2*l),r*(.36+.192*i+.054*Xo(l)),r*.05*i,"YXZ")),Nn.copy(Vo).multiplyScalar(-1),A1(Nn,r).applyMatrix4(p),Ys.set(0,.04,-.082).applyMatrix4(e[2]).add(Nn),Nn.set(r*(.112+.017*Xo(l)),.26+(t>=104?.064:0)+.015*n0(l*1.28),-.347+.012*n0(l)),Nn.add(la.setFromMatrixPosition(e[0])).lerp(Ys,i),Nn.z-=.047*i*(1-i)*4,p.setPosition(Nn),A1(la.copy($i),r).applyMatrix4(p);const w=Dt(b,la,Nn.set(r*.45,-1,.34),n.upper,n.fore);o1.subVectors(w,b).normalize(),Zs.subVectors(la,w).normalize(),a1.setFromUnitVectors(a3,o1),e[m].makeRotationFromQuaternion(a1).scale(Nn.set(1,n.upper/Vt.upper,1)).setPosition(b),Ks.setFromUnitVectors(o1,Zs).multiply(a1),e[m+1].makeRotationFromQuaternion(Ks).scale(Nn.set(1,n.fore/Vt.fore,1)).setPosition(w)}const jt=(...t)=>new fe(...t),Qs=()=>new Qt,Va=jt(0,1,0),r3=jt(1,0,0),Js=jt(0,0,1),{sin:C0,cos:Ma}=Math,s1=new Map;function X1(t){if(s1.has(t))return s1.get(t);const e=[],n=[],u=[],b=(...r)=>n.push(r),g=(...r)=>u.push(r);if(t===8||t===9){e.push(-36,-21,67),b(...e,23,20,23),b(-24,-21,40,24,21,32),b(-4,-18,16,25,17,38),b(18,-15,4,21,14,38);for(let r=0;r<4;r++){const m=-25+19.4*r,p=[89,96,88,71][r],o=[9,9.2,8.6,7.5][r];g([10,-15,m+6,o+4],[29,-12,m,o+1.3],[p*.64,-10,m-5,o],[p*.87,-9,m-8,o-.28],[p,-8,m-10,o-1.14])}t===9?g([-33,-13,45,15],[-23,1,34,12],[-9,19,29,11],[8,22,22,10],[26,18,17,9]):g([-36,-17,41,15],[-25,3,30,13],[-14,19,22,11],[-10,37,16,10],[-9,50,10,9])}else if(t===10||t===11){const r=t===10,m=r?30:17,p=m+22;e.push(p,-22,m+41),b(...e,20,22,23),b(p,-8,m+20,20,30,25),b(m+16,-2,m,18,37,25),b(m+14,0,1,14,37,26);for(let o=0;o<4;o++){const w=29-o*19.5,x=[9.1,9.35,8.83,7.8][o];if(r)g([45,w*.84,7,x+4],[42,w,-20,x+2],[39,w,-36,x+1],[24,w-2,-49,x],[3,w-3,-50,x-.44],[-13+3*o,w-4,-49,x-1.2]);else{const c=[[32,w*.81,14,x+3]];for(let s=0;s<=7;s++){const f=s/7,v=f*(2.63-.033*o*o);c.push([(m+x+2-2.8*f)*Ma(v),w-3*f,-(m+x+2-2.8*f)*C0(v),x+1-2*f])}g(...c)}}g([p-7,-10,m+24,15],[m-3,8,m+16,14],[0,19,m+12,11],[-m+6,24,m+10,10],[-m-8,28,m-3,9.2])}else if(t===12){e.push(-7,-77,24),b(...e,23,22,23),b(-3,-61,6,34,20,24),b(1,-52,-13,37,16,22),g([11,-64,28,16],[18,-37,39,13],[20,-15,46,10],[17,6,47,9]);for(let r=0;r<4;r++){const m=29-r*19,p=9.4-r*.39;g([m*.81,-52,-16,p+2],[m,-44,-35,p+1],[m,-26,-53,p],[m,-11,-56,p-.4],[m,2+r%2*7,-50,p-1.1])}}else{e.push(47,102,-24),b(...e,21,22,21),b(33,75,-28,29,31,20),b(16,46,-30,34,24,17),g([25,71,-18,16],[0,59,-15,13],[-21,44,-12,11],[-34,29,-10,9.2]);for(let r=0;r<4;r++){const m=-12+19*r,p=9.4-r*.41;g([m,46,-31,p+3],[m-8,28,-37,p+1],[m-13,10,-31-3*r,p],[m-14,3+2*r,-16-6*r,p-.33],[m-10,6+2*r,-8-5*r,p-1])}}const l=[...n,...u.flat()],i=[0,1,2].map(r=>Math.min(...l.map(m=>m[r]-m[3+(r===0||m.length===4?0:r)]))-14),a=i.map((r,m)=>Math.ceil((Math.max(...l.map(p=>p[m]+p[3+(m===0||p.length===4?0:m)]))+14-r)/4)),h={wrist:jt(...e).multiplyScalar(.001),pads:n,digits:u,bounds:[4,i,...a]};return s1.set(t,h),h}const i1=new Map;function Yi(t,e,n){const u=(t==="kettle"&&e===34?"shaker":t)+n;if(i1.has(u))return i1.get(u);let b,g=jt(),l=Qs(),i=jt(1,1,1);if(t==="cargo"||t==="paper"){const m=t==="cargo";b=8,g=m?jt(n?.318:.022,-.1475,-.049):jt(n?.044:-.142,-.059,0),n&&(i.x=-1),m||(i.x*=.83,i.y=.85,i.z=.82)}else if(t==="scan"&&!n)b=9,g.set(.014,-.0725,-.028);else if((t==="scan"||t==="radio")&&n)b=10,g.set(-.026,-.066,0);else if(t==="kettle"&&e===34)b=4,g.set(-.045,n?-.034:-.125,0),i.set(n?1.18:-1.059,1,n?1.18:1.059);else if(t==="kettle"&&n)b=11,g.set(0,-.077,0),l.setFromAxisAngle(r3,-Math.PI/2);else if(t==="sing"&&n)b=11,g.set(-.006,-.057,.012),l.setFromUnitVectors(Va,jt(-.083,.148,.104).normalize()).multiply(Qs().setFromAxisAngle(Va,.31));else if(t==="bass")b=n?13:12;else return null;const a=new $e().compose(g,l,i),h=(b===4?$i:X1(b).wrist).clone().applyMatrix4(a),r={type:b,matrix:a,wrist:h};return i1.set(u,r),r}function c3(t){const e=X1(t),n=$0(t,e.bounds);for(const u of e.pads)n.stamp(...u,0);for(const u of e.digits)n.segment(u,0);return n.mesh()}function l3({id:t,job:e,j:n,far:u,skin:b,ell:g,pos:l,idx:i,point:a,add:h}){const r=Yi(e,t,n);if(!r)return!1;const{type:m,matrix:p}=r,o=m===4?null:X1(m);if(u){const k=(M,z,S,q,F,P)=>{const L=jt(M,z,S).multiplyScalar(.001).applyMatrix4(p);g(b,L.x,L.y,L.z,.001*q,.001*F,.001*P,2,6,3)};if(o){for(const z of o.pads)k(...z);const M=o.digits[1].at(-2);k(...M.slice(0,3),m<=9?36:23,m<=9?13:28,m<=9?27:19)}else k(55,-12,39,22,35,35),k(49,0,0,14,40,28),k(19,0,-39,27,35,14);return!0}const w=o?c3(m):Xi(),{p:x,indices:c,shade:s}=w,f=l.length/3,v=new tt("#"+b),d=jt();for(let k=0;k<s.length;k++)d.fromArray(x,3*k).applyMatrix4(p),a(d.x,d.y,d.z,v,2,s[k]);const y=p.determinant()<0;for(let k=0;k<c.length;k+=3)i.push(f+c[k],f+c[k+(y?2:1)],f+c[k+(y?1:2)]);if(o)for(const k of o.digits){const[M,z,S,q]=k.at(-1),F=jt(M,z,S),P=F.clone().sub(jt(...k.at(-2))).normalize(),L=m<=9?z>0?Va.clone():Va.clone().negate():m===12?Js.clone().multiplyScalar(Math.sign(S)):m===13?Js.clone().negate():jt(M,0,S).normalize(),T=L.addScaledVector(P,-L.dot(P)).normalize(),V=jt().crossVectors(T,P),A=new $e().makeBasis(V,T,P).setPosition(F.addScaledVector(T,q*.85).addScaledVector(P,-2).multiplyScalar(.001)),I=new Ct(1,8,4).scale(.005,.00164,.0064).applyMatrix4(A).applyMatrix4(p);if(y){const N=I.index.array;for(let E=0;E<N.length;E+=3)[N[E],N[E+1]]=[N[E+1],N[E]]}h("c69278",I,2)}return!0}function f3(t,e,n,u,b){const{job:g,lift:l,beat:i,c:a,move:h}=n,r=t.id,m=Yi(g,r,e);if(!m)return!1;const p=new $e;if(g==="cargo")p.makeRotationY(.055*C0(a*1.9)).setPosition(-.17,1.153+.106*l+.012*i,-.322-.04*h);else if(g==="paper"){const o=t.mesh.scale.y;p.makeRotationY(.32*C0(a*1.34)).setPosition(.049+.031*C0(a),(.838+.087*l)/o,-.346-.043*h)}else if(g==="kettle"&&r===34){const o=C0(a*11)*l;p.makeRotationZ(.21+.39*l+.16*o).setPosition(.063-.072*l,1.241+.133*l+.044*o,-.406+.027*o)}else if(g==="kettle")p.makeRotationY(.37*Ma(a*2.1)).multiply(new $e().makeRotationX(-.16+.22*i)),p.setPosition(.059+.089*Ma(a*2.1),1.195+.075*i,-.393+.045*C0(a*2.1));else if(g==="scan")e?p.makeRotationX(-.33-.76*l).setPosition(.171-.176*l,1.19+.104*l,-.309-.041*h):p.setPosition(-.118,1.104+.043*l,-.42);else if(g==="radio")p.makeRotationZ(.16*l).setPosition(jt(.182,1.158,-.351).lerp(u.clone().add(jt(.126,.048,-.246)),l));else if(g==="sing")p.setPosition(u.clone().add(jt(.066,.017,-.216-.093*l)));else if(g==="bass"){const o=e?.046+.012*Ma(a*3.1):-.374+.095*h;p.makeRotationZ(-.339).setPosition(o,.097-.352*o+(e?.008*C0(a*18):0),e?-.251:-.209),p.premultiply(t.rig[1])}return n.support??(n.support=[]),n.support[e]=p,b.copy(m.wrist).applyMatrix4(p),!0}function Y1({pos:t,idx:e,point:n,panel:u},b,g){const l={r:1,g:1,b:1},i=2*Math.PI/g;function a(r,m,p=0){const o=Math.floor(r),w=Math.floor(m),x=r-o,c=m-w,s=b+3*(g*w+(o%g+g)%g),f=b+3*(g*w+((o+1)%g+g)%g),v=s+3*g,d=f+3*g,y=k=>t[s+k]*(1-Math.max(x,c))+t[d+k]*Math.min(x,c)+t[f+k]*Math.max(0,x-c)+t[v+k]*Math.max(0,c-x);return[y(0)+p*Math.sin(r*i),y(1),y(2)-p*Math.cos(r*i)]}function h(r,m,p,o,w=!1){const x=u(r,1),c=t.length/3;for(let s=0;s<p.length;s++)for(let f=0;f<m.length;f++){const[v,d]=o(m[f],p[s],f,s);if(n(...v,l,x,d),!f||!s)continue;const y=c+s*m.length+f,k=y-1,M=y-m.length,z=M-1;w?e.push(z,y,k,y,z,M):e.push(z,k,y,y,M,z)}}return{cut:h,pin:a}}function p3(t,e,{coat:n,trim:u,fitted:b,neckline:g,far:l}){const{form:i,ribbon:a,ell:h}=t,r=(c,s,f)=>{g(c,s,f),c[1]-=Math.max(0,1-Math.abs(s)*3.8)*Math.max(f,0)*(b?.005:.012)};if(l){i(n,[[.459,.124,.083],[.483,.085,.076],[.488,.067,.06]],1,9,r,!1);return}i(n,[[.455,.121,.078,0,0,.48],[.461,.116,.08,0,0,.91],[.468,.102,.077],[.48,.088,.073],[.489,.08,.071,0,0,1.07],[.491,.077,.069],[.49,.063,.059,0,0,.66],[.483,.058,.057,0,0,.45]],1,32,r,!1);const{pin:m,cut:p}=Y1(t,e,32);b&&i(u,[[.4855,.0833,.072],[.4876,.0821,.0718]],1,32,r,!1);const o=Array.from({length:24},(c,s)=>s+2);p(n,[-.4,-.36,-.29,0,.29,.36,.39],o,(c,s,f)=>{const v=[15e-5,.002,.0032,.0039,.0034,.0027,35e-5][f];return[m(c,s,v),[.35,.74,1.34,1.18,1.09,.86,.31][f]]});for(const c of[-1,1])p(u,[.271,.303],o,(s,f)=>[m(c*s,f,.00382),b?.52:.24],c<0);for(const c of[4.6,9.3,12.85,15.15,17.3,19.52,22.8]){const[s,f,v]=m(.015,c,.0052);h("d5b68e",s,f,v,.0052,.0052,.0026,5,8,4),h("634635",s,f,v-.0025,.0013,64e-5,45e-5,4,5,3)}if(b){for(const c of[17.3,19.52,22.8])for(const s of[-1,1]){const f=(v,d)=>m(s*v,c+d,.00485-.004*Math.max(0,(v-.36)/.43));a(u,[f(.15,.02),f(.36,.074),f(.62,.072),f(.79,.023),f(.74,-.043),f(.58,-.057),f(.18,-.041)],[85e-5,.00115,.00108,.00125,.00107,.00114,81e-5],1)}return}const w=[[.32,22.96],[.72,22.26],[1.24,21.45],[1.76,20.61],[2.29,21.46],[2.98,22.6],[3.81,23.73],[4.9,24.54],[5.91,25.04],[6.95,25.35]];for(const c of[-1,1]){let s=function([f,v],d,y,k){const M=f+(.52+.722*y-f)*d,z=v+(26.71-.053*y-v)*d,S=m(c*M,z,k+.004*Math.sin(d*Math.PI));return S[1]+=.003*d+.004*d*d,S};p(n,w,[0,.016,.06,.21,.38,.56,.73,.86,1],(f,v,d,y)=>[s(f,v,d,y===0?1e-4:y===1?.0045:.0059),y===0?.26:y===1?.42:1.32+.21*Math.cos(v*Math.PI)],c<0),p(u,w,[.065,.095],(f,v,d)=>[s(f,v,d,.00655),.41],c<0)}const x=[1.12,1.21,1.55,2,2.5,3,3.53,3.95,4.124,4.2];p(n,x,[14.62,14.76,15,16,17,17.72,18,18.14,18.23],(c,s,f,v)=>{const d=Math.abs((c-2.66)/1.54),y=f===0||f===x.length-1,k=s+(v<2?.58*d*d:0),M=y||v===0?45e-5:.0038+.0029*(1-d*d)+(v>5?.002:0);return[m(c,k,M),y||!v?.35:v===1?1.32:v===5?.6:v>5?1.45:1.15]}),p(u,x.slice(1,-1),[18,18.115],(c,s)=>{const f=(c-2.66)/1.54;return[m(c,s,.00652+.0029*(1-f*f)),.5]})}function u3(t,{trouser:e,trim:n,side:u,far:b}){const{form:g,pos:l}=t;function i(c,s,f){const v=Math.max(0,f),d=Math.max(0,-u*s),y=Math.min(1,(.024-c[1])*13);y>0&&(c[0]+=y*s*(.019*v*v-.008*d*(1-v)),c[0]-=u*.005*y*v*v,c[1]+=y*.009*v**6)}const a=[[-.09,.061,.137,-.066,0,.48],[-.085,.064,.14,-.067,0,.71],[-.08,.065,.141,-.067,0,.87],[-.069,.065,.141,-.067],[-.065,.064,.14,-.067,0,.87]],h=[[-.066,.063,.139,-.066,0,.58],[-.056,.064,.138,-.066],[-.043,.063,.137,-.065,0,1.2],[-.034,.063,.132,-.062,0,1.35],[-.028,.061,.127,-.059,0,1.41],[-.024,.059,.121,-.055,0,.88],[-.02,.059,.116,-.05,0,1.24],[-.013,.058,.109,-.043,0,1.19],[-.002,.055,.102,-.034,0,1.18],[.012,.053,.094,-.026,0,1.26],[.021,.052,.087,-.019],[.029,.053,.081,-.013],[.034,.054,.078,-.01,0,.69],[.031,.051,.071,-.008,0,.5],[.043,.05,.062,-.003,0,.77],[.066,.052,.06]];if(b){g("b4a589",[a[0],a[2],a[4]],4,9,i),g(e,[h[0],h[2],h[5],h[8],h[12],h[15]],1,9,i);return}g("b4a589",a,4,20,i),g("493f37",[[-.083,.06495,.141,-.067],[-.081,.06528,.14145,-.067]],4,20,i,!1);const r=l.length;g(e,h,1,20,i);const{pin:m,cut:p}=Y1(t,r,20),o=[-4,-3,-2,-1,0,1,2,3,4];function w(c,s,f=0){const v=Math.abs(c)*.25,d=m(c,s-2.4*v*v,58e-5+f*v);return d[1]+=.00105-66e-5*v+f*(1-v),d}p(e,o,[6.37,6.52,6.69,6.87],(c,s,f,v)=>[w(c,s),[.35,1.8,1.55,.66][v]]),p(n,o,[6.525,6.708],(c,s)=>[w(c,s,7e-4),.37]);for(const c of[-1,1]){const s=[1.69,1.78,1.98,2.19,2.32,2.39],f=[7,8,9,10,11,12],v=(d,y,k)=>m(c*(d+(12-y)*.24),y,k);p(e,s,f,(d,y,k)=>{const M=v(d,y,.00165);return M[1]+=75e-5,[M,[.55,1.7,.57,.78,1.5,.5][k]]},c<0),p(n,[1.758,1.815],f,(d,y)=>[v(d,y,.00243),.26],c<0)}const x=Array.from({length:21},(c,s)=>s-10);p(e,x,[10.94,11.38,11.76],(c,s,f,v)=>[m(c,s,.001),[.66,1.52,1.13][v]]),p(n,x,[11.47,11.71],(c,s)=>[m(c,s,.00155),.35]),p(n,[9.68,10,10.32],[3,5,7,9,11],(c,s)=>[m(c,s,.0013),.43])}function d3(t,e,{coat:n,trim:u,trouser:b,pack:g,far:l}){const{ell:i,box:a}=t,h=l?9:32,{cut:r,pin:m}=Y1(t,e,h),p=(x,c,s)=>m(x*h/32,c,s),o=l?[7,12,16,20,23,25]:Array.from({length:24},(x,c)=>c+3);if(r(n,l?[-.26,.26]:[-.38,-.27,-.19,-.06,.07,.16,.26,.38],o,(x,c,s)=>{const f=l?.003:[.001,.004,.005,.005,.005,.006,.004,.001][s];return[p(x,c,f),l?.42:[.49,.63,.18,1.24,.5,.15,.85,.37][s]]}),!l){const[x,c,s]=p(0,19,.009);a("a08763",x,c,s,.011,.015,.009,5),a("342c26",x,c-.015,s-.004,.009,.028,.004,4,-.24);for(let f=0;f<17;f++){const v=p(.013,5+f*.8,.0057);a("766f66",...v,.004,.0017,.0018,5)}}for(const x of[-1,1]){const c=g?2.3:3.74,s=l?[0,.5,1]:[0,.024,.069,.24,.5,.75,.934,.977,1],f=(y,k,M)=>p(x*(.72+y*(c-.72)),k+.14*y,M);if(r(n,s,l?[14,17,18]:[13.78,13.91,14,15,16,17,17.81,17.94,18.02],(y,k)=>{const M=Math.min(1,y*19,(1-y)*19,(k-13.78)*6),z=.6+.4*Math.sin(y*Math.PI);return[f(y,k,.001+M*.012*z),.39+M*(.44+.11*z)]},x<0),!l)if(r(n,s,[17.14,17.18,17.33,17.91,18.49,18.81],(y,k,M)=>{const z=[.009,.018,.019,.016,.007,.001][M];return[f(y,k-.16*Math.sin(y*Math.PI),z),[.19,.47,1.37,1.01,.9,.62][M]]},x<0),i("74695c",...f(.5,17.39,.0193),.0046,.0045,.0024,5,8,4),x<0)r(u,s,[18.25,18.44],(y,k)=>[f(y,k,.0125),.74],!0);else for(let y=0;y<3;y++)r(u,[.1+y*.128,.177+y*.128],[18.17,18.51],(k,M)=>[f(k+.18*(M-18.17),M,.014),.86]);if(!g)continue;const v=l?[5,12,16,20,22,24]:Array.from({length:22},(y,k)=>k+3),d=y=>3.22+.031*(y-18)**2/2-.061*Math.max(0,15-y)+.39*Math.max(0,y-22);if(r(b,l?[-.67,.67]:[-.71,-.66,-.58,-.52,-.45,0,.45,.52,.58,.66,.71],v,(y,k,M)=>{const z=Math.abs(y);return[p((d(k)+y)*x,k,.014-.008*z),l?.4:[.11,.72,.23,.96,.38,.42,.38,.96,.23,.72,.11][M]]},x<0),!l){r(u,[-.42,.42],[20.48,20.68],(y,k)=>[p((d(k)+y)*x,k,.0155),.9],x<0);for(const[y,k]of[[11.3,.19],[12.04,.14],[12.89,.17]])r(u,[-.69,-.32,.32,.69],[y,y+k],(M,z)=>[p((d(z)+M)*x,z,.0157),.55],x<0)}}}const r0=(...t)=>new fe(...t),{sin:za,cos:T1}=Math,h3=r0(.011,-.008,.072),j1=r0(0,-.268,0),L1=.75,Zi=[27.6,8.6,-10.3,-27.6];function m3(){const t=$0(2),e=(...u)=>t.stamp(...u,0),n=u=>t.segment(u,0);e(11,-8,72,21,26,20),e(12,-7,56,22,30,24),e(17,-4,39,21,35,22),e(24,-3,19,15.9,38,24),e(26,-1,6,12.6,34,16),e(-4,13,38,16,24,19),n([[2,4,52,15],[-11,21,33,12.7],[-21,33,22,11.5],[-24,40,6,10.6],[-20,43,-10,9.9],[-12,43,-19,9.1]]);for(const[u,b]of Zi.entries()){const g=[9.4,9.7,9.1,8.25][u],l=(1.5-u)*.78,i=u===3?2:0;n([[27,b*.82,21,g+2.8],[27,b,1,g+1.42],[22,b+l,-10,g+.97],[13,b+l,-19,g+.32],[1,b,-22,g],[-11,b-1,-19,g-.35],[-19,b-2,-11,g-.72],[-21+i*.24,b-3,1-i*3,g-1]])}return t.mesh()}function v3({far:t,skin:e,form:n,add:u,ell:b,pos:g,idx:l,point:i}){if(t)b(e,.012,-.007,.052,.024,.031,.041,2),b(e,.011,.001,.008,.031,.044,.039,2),b(e,-.012,.029,.004,.016,.019,.034,2);else{const{p:r,indices:m,shade:p}=m3(),o=g.length/3,w=new tt("#"+e);for(let c=0;c<p.length;c++){const s=3*c,f=r[s],v=r[s+1],d=r[s+2],y=Math.min(1,.63+Math.max(0,Math.hypot(f,d)-.012)*28),k=Math.min(1,Math.max(0,(.024-d)*54)),M=v-.112*d,z=Math.min(Math.abs(M-.0181),Math.abs(M+85e-5),Math.abs(M+.019)),S=1-.49*k*Math.exp(-((z/.00214)**2));i(f,v,d,w,2,p[c]*y*S)}for(const c of m)l.push(o+c);const x=(c,s,f,v,d,y=1)=>{const k=new Ct(1,10,6).scale(.00142,d,.0067*y).rotateY(v).translate(c,s,f);u("cb927c",k,2)};for(const[c,s]of Zi.entries())x(c===3?-.0266:-.0281,(s-3)*.001,c===3?-.007:-.002,c===3?-.29:-.085,c===3?.0041:.0049);x(-.0192,.043,-.0231,-.83,.0058,1.11)}const a=(r,m,p,o=14)=>n(r,p.map(([w,x,c=0,s=1])=>[w*.001,x*.001,x*.001,c*.001,0,s]),m,o,null,!1);a("6d3721",1,[[-68,10,0,.72],[-65,14],[-62,15],[-56,15],[-52,14],[-42,12.5,0,.79],[48,12.5,0,.63],[55,14],[66,15],[71,13.5],[74,8],[75,0]],18),a("c89c55",5,[[-72,7],[-69,12],[-66,14],[-64,14],[-63,13]]),a("473a2d",4,[[-61,15.4],[-59,15.4]]),a("b4834a",5,[[59,14.7],[61,14.9]]),a("81949d",5,[[-244,6,29,.69],[-240,9,27,.79],[-234,8,19],[-226,7,9],[-216,6.3,2],[-201,5.7],[-136,5.7],[-77,7.7,0,.77],[-72,8.3,0,.62],[-68,9.1,0,.44]],12);const h=(r,m,p)=>{const o=new E1(m.map(([w,x])=>new xo(.001*w,.001*x)),t?10:22);u(r,o.rotateX(-L1).translate(...j1),p)};if(h("b8bebb",[[0,-37],[13,-36],[26,-30],[35,-21],[41,-11],[42,-2],[43,0],[42,2],[40,1],[38,-9],[33,-19],[21,-29],[0,-34]],5),h("9b4922",[[40,-5.6],[35,-5],[13,-4.7],[0,-4.7]],4),!t)for(let r=0;r<5;r++){const m=r*2.4,p=new Ct(1,7,4).scale(.0042,.0019,.0071).rotateY(m+.64).translate(.02*za(m),-.0046,.02*T1(m));u(["608835","ca6128","99af47","8a2420","dfbe79"][r],p.rotateX(-L1).translate(...j1),4)}}const g3=r0(0,1,0),b3=r0(0,-1,0),r1=r0(),c1=r0(),l1=r0(),ei=r0(),qo=r0(),f1=new Qt,ti=new Qt,x3=new Kt;function y3({mesh:t,rig:e,shape:n,attention:u},b,g){const l=g*1.917+.18*za(2.42*g),i=(.5+.5*T1(l/3))**9,a=(1-i)**6,h=(.24+.76*a)*(1-.57*u),r=h*T1(l),m=h*za(l);r1.set(xa[0]+.031*a-.035*m,xa[1]-.022-.004*za(2*l)+.066*i,xa[2]-.029*a+.044*r),r1.sub(t.position).applyAxisAngle(g3,-t.rotation.y).divide(t.scale);const p=e[14];p.makeRotationFromEuler(x3.set(L1+.041*m,.713-.086*r-.048*i,0,"YXZ")),qo.copy(j1).applyMatrix4(p),p.setPosition(r1.sub(qo)),c1.copy(h3).applyMatrix4(p);const o=Dt(b,c1,qo.set(.74,-1,.81),n.upper,n.fore);l1.subVectors(o,b).normalize(),ei.subVectors(c1,o).normalize(),f1.setFromUnitVectors(b3,l1),e[12].makeRotationFromQuaternion(f1).scale(qo.set(1,n.upper/Vt.upper,1)).setPosition(b),ti.setFromUnitVectors(l1,ei).multiply(f1),e[13].makeRotationFromQuaternion(ti).scale(qo.set(1,n.fore/Vt.fore,1)).setPosition(o)}const Yo=new fe(0,1,0),Ki=t=>Math.min(1,Math.max(0,t)),mo=t=>(t=Ki(t),t*t*(3-2*t)),E0=t=>new fe().setFromMatrixPosition(t),Z1=t=>t===9?-1:1,h0=.033,w3=.39,I1=(t,e,n)=>_1(t.d,e,mo(t.start+(2*t.target-1)*n/t.d.seconds));function k3(t,e,n){const{d:u,x:b}=e,g=Math.sign(b-u.x);return new fe(u.x+g*(O0.depth+O0.radius),u.y+O0.height+.084,u.z+n).sub(t.position).applyAxisAngle(Yo,-t.rotation.y).divide(t.scale)}function F1(t,e,n,u,b,g){const l=Z1(n),i=k3(t,e,u),a=new fe(Math.sign(e.x-e.d.x),0,0).applyAxisAngle(Yo,-t.rotation.y),h=g.clone().sub(i);h.y*=.35,h.normalize().lerp(a,.32).normalize();const r=Yo.clone().cross(h).normalize(),m=new $e().makeBasis(r,h,r.clone().cross(h)),p=new Qt().setFromRotationMatrix(m),o=new fe(-l*(.01824+.024*b),-.15+.036*b,-.01632).applyQuaternion(p),w=new fe(.02016*l,.02063,.00288).normalize().applyQuaternion(p),x=a.clone().addScaledVector(w,-a.dot(w));return o.addScaledVector(x,-.0094/Math.max(.26,x.length())),{wrist:i.sub(o),rotation:p}}function M3(t,e,n){const{d:u}=e,{mesh:b,rig:g,shape:l}=t,i=new fe(Math.sign(e.x-u.x),0,0).applyAxisAngle(Yo,-b.rotation.y);if(i.z<.16)return null;let a=1/0,h=null;for(const r of u.court?[-1,1]:[1])for(let m=0;m<=22;m++){const p=.26+m*.018,o=I1(e,r,p);if(!(Math.abs(o)>u.w*.5-.085))for(const w of[9,12]){const x=E0(g[w]),{wrist:c}=F1(b,e,w,o,.35,x),s=c.sub(x),f=s.length();if(s.z>.01||f>l.upper+l.fore+.14||f<.18)continue;const v=Math.abs(s.x)*.72+Math.abs(f-.464)+.48*Math.abs(p-.374)+Math.max(0,-Z1(w)*s.x-.154)+(!n&&e.target?4.8*(1-i.z)*(p-.26)+Math.max(0,.486+s.z)*2:0);v>=a||[-h0,h0].some(d=>{const y=I1(e,r,p+d);if(Math.abs(y)>u.w*.5-.067)return!0;const{wrist:k}=F1(b,e,w,y,.35,x);return k.distanceTo(x)>l.upper+l.fore+.125})||(a=v,h={index:w,leaf:r,t:p,third:n})}}return h}function z3(t,e,n,u){const b=e.doors.reach,{mesh:g,rig:l,shape:i,mat:a}=t;if(b.plan===void 0&&(b.plan=b.cancel==null?M3(t,b,n):null),!b.plan||n!==b.plan.third)return;const{index:h,leaf:r,t:m}=b.plan,p=Z1(h),o=b.age,w=o-m,x=mo(o/(m-h0)),c=mo((w-h0)/w3),s=b.cancel==null?1:1-mo((o-b.cancel)/.18),f=x*(1-c)*s;if(!f)return;const v=Math.min(.065,Math.abs(w)),d=v-Math.max(0,v-h0)**2/(2*(.065-h0)),y=Math.abs(w)<h0?_1(b.d,r):I1(b,r,m+Math.sign(w)*d),k=F1(g,b,h,y,.35,E0(l[h])),M=E0(l[1]),z=k.wrist.clone().sub(E0(l[h])),S=i.upper+i.fore-8e-4,q=Ki((z.length()-S+.03)/.16)*.408;z.y=0;const F=Yo.clone().cross(z.normalize()),P=new $e().makeRotationAxis(F,f*q);P.setPosition(M.clone().sub(M.clone().applyMatrix4(P)));for(const C of[1,2,9,10,11,12,13,14])l[C].premultiply(P);const L=E0(l[h]),T=E0(l[h+2]),V=E0(l[h+1]),A=T.lerp(k.wrist,f);A.sub(L).clampLength(Math.abs(i.upper-i.fore)+.002,S).add(L);const I=V.sub(L).normalize().lerp(new fe(p*.83,-1,.34),f),N=Dt(L,A,I,i.upper,i.fore);u(l[h],L,N,Vt.upper),u(l[h+1],N,A,Vt.fore);const E=l[h+2],D=new Qt().setFromRotationMatrix(E).slerp(k.rotation,f);E.makeRotationFromQuaternion(D).setPosition(A);const U=a.uniforms.affect.value,B=.06+.29*mo((w+.126)/.093)*(1-mo((w-h0)/.102));U.w+=(B-U.w)*f}function P3(){const t=$0(3);t.stamp(0,-3,1,22.5,20,26,0),t.stamp(-1,-21,0,21,29,32,0),t.stamp(-1,-37,1,18.1,29,36,0),t.stamp(-12,-35,-17,13,26,18,.12),t.stamp(-7,-44,23,11,27,14,0),t.stamp(-1,-56,1,14.9,20,36,0),t.segment([[-8,-15,-17,13],[-16,-32,-28,13],[-22,-49,-36,12],[-26,-63,-43,10.7],[-29,-74,-41,9.8],[-29,-86,-36,9],[-28,-91,-35,6.4]],1);for(let e=0;e<4;e++){const n=e-1.5,u=18.7*n,b=[9.45,9.58,9.08,8.05][e],g=[-79,-82,-78,-71][e],l=[74,80,74,61][e],i=[.77,1,1.12,1.33][e],a=[.6,1,0,-3][e];t.segment([[a,-43,u*.76,b+5.8],[a,-62,u*.96,b+3.5],[a,g,u,b+.8],[a-2*i,g-l*.28,u+n*.8,b-.23],[a-5*i,g-l*.485,u+n,b+.18],[a-12*i,g-l*.696,u+1.3*n,b-1.13],[a-15*i,g-l*.779,u+1.3*n,b-1.19],[a-23*i,g-l*.927,u+n,b-1.3],[a-26*i,g-l*.96,u+n,b-2.39]],0),t.segment([[a+14,-23,u*.45,4.7],[a+13,-55,u*.92,3.56],[a+9,g+3,u,3]],0)}return t.mesh()}function S3(t,e,n){const u=t?1:-1;n(e,[[-.165,.003,.006,-.01,-u*.024],[-.151,.009,.024,-.007,-u*.021],[-.134,.011,.034,0,-u*.014],[-.111,.011,.037,0,-u*.006],[-.079,.013,.039,0,0],[-.046,.021,.039,0,-u*.001],[-.014,.022,.029,0,0],[.012,.018,.023,0,0]],28,6,(b,g,l,i)=>{i>0&&i<4&&(b[0]-=u*.005*l,b[1]-=.006*l)}),n(e,[[-.096,.004,.005,-.035,-u*.028],[-.077,.01,.01,-.042,-u*.029],[-.046,.013,.014,-.033,-u*.021],[-.017,.011,.012,-.018,-u*.009]],31,5)}function A3(t,e,n,u){const b=t?1:-1;n(e,P3(),b);for(let g=0;g<4;g++){const l=(g-1.5)*.0197,i=[-.1435,-.151,-.141,-.121][g],a=[-.0084,-.0138,-.0172,-.0256][g]*b;u("c68770",a,i,l,.0047,.006,.0054,28,8,6)}}const Qi=`
   float side=j==11?-1.:1.;
   float h=-p.y;
   float fan=clamp(p.z*17.5,-.5,.5);
   float fold=clamp(affect.w,0.,1.);
   float grip=fold*(1.+.31*fan)*(1.-thumb);
   float root=.081-.008*fan-.014*fan*fan;
   float middle=root+.036-.008*fan;
   float last=middle+.021-.004*fan;
   vec2 turns=vec2(.245,.59)*grip*vec2(smoothstep(last-.006,last+.005,h),
                                              smoothstep(middle-.007,middle+.006,h));
   float curl=-side*grip*.57*smoothstep(root-.012,root+.009,h);
   vec2 s=sin(-side*turns),c=cos(turns);
   mat2 tip=mat2(c.x,s.x,-s.x,c.x);
   mat2 pip=mat2(c.y,s.y,-s.y,c.y);
   mat2 mcp=mat2(cos(curl),sin(curl),-sin(curl),cos(curl));
   vec2 a=vec2(-side*.014,-last),b=vec2(-side*.004,-middle),d=vec2(0.,-root);
   p.xy=d+mcp*(b-d+pip*(a-b+tip*(p.xy-a)));
   radialN.xy=mcp*pip*tip*radialN.xy;
   float sweep=-.34*fold*thumb*smoothstep(.023,.063,h);
   mat2 saddle=mat2(cos(sweep),sin(sweep),-sin(sweep),cos(sweep));
   vec2 saddleRoot=vec2(-.035,-.023);
   p.yz=saddleRoot+saddle*(p.yz-saddleRoot);
   radialN.yz=saddle*radialN.yz;
`,T3=`
  if(kind!=2.){
   float thumb=paintId==2.&&p.x*(j==11?-1.:1.)<0. ? 1. : 0.;
   ${Qi}
  }else if(affect.z<.5&&p.y<-.071){
   // Keep the calibrated grip on Lan's cup and wrapped street food.
   float q=smoothstep(.07,.157,-p.y)*affect.w;
   p.x-=(j==11?-1.:1.)*.024*q;
   p.y+=.036*q;
  }`,j3=`
 #ifndef LAN_HERO
 if(kind==28.||kind==31.){
   float thumb=kind==31.?1.:dye/7.;
   ${Qi}
   kind=2.;
   dye=0.;
 }else
 #endif
`;let p1;function L3(){if(p1)return p1;const t=256;let e=147533;function n(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}const u=new Uint8Array(t*t*4),b=[4,8,16,32,64,128].map(i=>{const a=Float32Array.from({length:i*i},()=>n()-.5);return(h,r)=>{const m=h*i/t,p=r*i/t,o=m|0,w=p|0,x=(o+1)%i,c=(w+1)%i,s=(m-o)**2*(3-2*(m-o)),f=(p-w)**2*(3-2*(p-w));return(a[w*i+o]*(1-s)+a[w*i+x]*s)*(1-f)+(a[c*i+o]*(1-s)+a[c*i+x]*s)*f}}),g=i=>Math.min(255,Math.max(0,Math.round(128+i*255)));for(let i=0;i<t;i++)for(let a=0;a<t;a++){const h=4*(a+i*t),r=b[0](a,i),m=b[1](a,i),p=b[2](a,i),o=b[3](a,i),w=b[4](a,i),x=b[5](a,i),c=n()-.5,s=a+.71*p+.24*w,f=i+.53*m+.31*o,v=Math.floor(s/4)-Math.floor(f/4)&3,d=-Math.cos(s*1.5707963),y=-Math.cos(f*1.5707963);u[h]=g((v<2?d:y)*.305+.056*(d+y)+.21*c+.17*o),u[h+1]=g(.29*c+.32*x+.19*w),u[h+2]=g(.39*x+.4*w+.48*o+.18*c),u[h+3]=g(.66*r+.46*m+.28*p+.13*o)}for(let i=0;i<6700;i++){const a=t*n(),h=t*n(),r=.55+.64*n(),m=34+78*n();for(let p=(h|0)-1;p<=(h|0)+2;p++)for(let o=(a|0)-1;o<=(a|0)+2;o++){const w=((o-a)**2+1.23*(p-h)**2)/(r*r);if(w>=2.25)continue;const x=4*((o+t)%t+(p+t)%t*t)+1,c=Math.max(0,1-w)**2,s=Math.max(0,1-Math.abs(w-1));u[x]=Math.min(255,Math.max(0,Math.round(u[x]+m*(.14*s-c))))}}const l=new Mo(u,t,t);return l.name="Indigo · twill, pores, pigment and dye",l.wrapS=l.wrapT=Wo,l.minFilter=Ga,l.magFilter=ko,l.generateMipmaps=!0,l.needsUpdate=!0,p1=l,l}const I3=["b98370","ac775f","be8875","bd8c76","b7836c","b88972","b8846e","b6826c","b2816d"];function F3(t){return I3[t]||"b6816a"}const R3=`
uniform sampler2D reliefPlate;
vec3 materialLobe(vec3 n,vec3 v,vec3 L,float nl,float a2,float f0,float fibre){
 float nv=max(.065,dot(n,v));
 vec3 h=normalize(v+L);
 float nh=clamp(dot(n,h),0.,1.);
 float vh=clamp(dot(v,h),0.,1.);
 float aa=a2-1.;
 float root=1.+aa*nh*nh;
 float d=a2/(3.141593*root*root);
 float smith=.5/max(.08,nl*sqrt(a2-aa*nv*nv)+nv*sqrt(a2-aa*nl*nl));
 float schlick=pow(1.-vh,5.);
 float energy=d*smith*(f0+(.54-f0)*schlick);
 return vec3(nl*min(.19,energy)+fibre*.024*schlick*nl);
}
`,Pa=0,co=-Math.PI/2,Sa=Math.PI,lo=Math.PI/2,Kn=3,Aa=1,Ta=2,Ji=4,Bn=7,V0=mn.level,ni=(t,e,n,u)=>Math.atan2(t-n,e-u);function q3(t,e){const n=Math.abs(e);return n<.38&&Math.abs(t-y0.post)<.38?!1:u2(t,e)||n<=mn.outer-.37&&t>=mn.west+.36&&(t<=mn.inner-.38||n>=mn.north+.39&&t<=5.77)}function N3(){const{bay:t,landing:e,apron:n,run:u}=mn,b=t-.41,g=t+.41,l=t+.5;function i(p,o){const w=o?b:g,x=o?l:b,c=o?-6.93:-5.93,s=o===p<0?-6.93:-5.93,f=[[5.48,t,2.48,p<0?Sa:Pa,"watch"],[4.88,w],[n+.06,w],[e-.06,w],[-1.36,l],[-4.63,l],[c,x],[c,10.88],[-6.77,9.1],[-6.77,2.35],[s,.73]].map(([v,d,...y])=>[v,p*d,...y]);return o?f:f.slice(1).reverse()}const a=[...i(-1,!0),...i(1,!1),...i(1,!0),...i(-1,!1)];function h(p){const o=qi(p.x,p.z);p.v=Math.min(p.v,1.31-.75*o),p.cadence=(1-o)/.665+o/u}const r=["Cable watch","Lighting checks","Sound runner","East relay","Shift change","Night courier"],m=[0,-.42,.31,.14,.47,-.28];return[30,44,17,4,18,39].map((p,o)=>{const w=Fi(8107+o*83,"H-3 · "+r[o],p,1.31,a,"both",V0,h);return w.hallRun=!0,w.offset=1.24+w.period*o/r.length+m[o],w})}function B3(){const t=p2();for(const g of t)g.shift=Ji;const e=(g,l,i={})=>t.push({route:g,shift:l,pose:i});function n(g,l,i,a,h,r,m,p=0,o=0){const w=3011+t.length*61,x={name:"H-3 · "+l,id:i,seed:w,offset:w*.319%32,height:.96+.082*(w*17%37)/36,stride:.68};e(x,g,{x:a,z:h,y:p,yaw:r,activity:m,speed:0,step:0,focus:1,reply:o})}function u(g,l,i,a,h,r,m,p,o=0,w="chat"){const x=t.length*.27;n(g,l+" A",i,h,r,ni(h,r,m,p),"chat",o,x),n(g,l+" B",a,m,p,ni(m,p,h,r),w,o,x+.5)}function b(g,l,i,a,h,r=0){e(Fi(5107+t.length*83,"H-3 · "+l,i,a,h,"both",r),g)}for(const g of N3())e(g,Bn);return u(Bn,"Watch handover",40,37,-5.76,-8.62,-5.65,-7.43,V0,"drink"),n(Bn,"South lookout",38,-5.72,9.52,-.48,"drink",V0),n(Bn,"North rig",81,-4.47,-12.07,Sa,"check",V0),n(Bn,"Signal desk",89,-5.69,7.96,Pa,"check",V0),u(Kn,"Hoist crew",3,91,-5.74,3.77,-5.69,2.58,V0,"scan"),n(Kn,"Crane log",87,-5.71,-4.68,co,"letters",V0),n(Bn,"Bank interlock",55,-.79,-10.88,Pa,"check"),n(Bn,"Pressure tags",58,4.87,-10.34,co,"scan"),u(Bn,"At the loading bay",18,98,-5.67,11.77,-4.47,11.31),b(Bn,"Parts delivery",29,.98,[[.56,12.72,4.7,Sa,"cargo"],[-2.57,12.77,3.6,lo,"cargo"]]),b(Bn,"Aisle steward",32,1.19,[[4.62,-2.93,4.2,Pa,"check"],[4.8,1.46,2.65,co,"check"]]),u(Kn,"Shift lead",39,22,-2.38,1.53,-1.22,1.24,0,"check"),u(Kn,"Meal break",37,4,3.49,2.9,3.25,4.23),u(Kn,"Parts queue",74,17,-5.35,6.92,-4.89,8.18),n(Kn,"Box intake",101,-5.68,3.41,lo,"cargo"),n(Kn,"Inventory",44,-4.86,1.98,lo,"check"),b(Kn,"Floor courier",95,1.3,[[.11,-7.12,3.5,co,"cargo"],[.36,-1.77],[.15,2.56],[.05,8.14,4.8,lo,"cargo"]]),b(Kn,"Manifest",87,.99,[[-1.57,4.54,4.3,Sa,"letters"],[-1.4,9.71,2.1,co,"letters"]]),u(Aa,"Dispatch",40,59,3.14,-2.13,3.05,-.9,0,"scan"),n(Aa,"Batch receipt",49,-1.17,-6.98,lo,"check"),u(Aa,"Load ticket",17,52,-4.92,-.44,-6.04,-.59,0,"letters"),u(Ta,"After hours",18,38,-2.72,-3.12,-3.91,-3.41,0,"drink"),u(Ta,"Night class",32,3,1.96,-.69,2.47,-1.84),b(Ta,"Night parcels",98,1.14,[[-3.49,9.91,3.2,lo,"cargo"],[-3.19,.16,4.7,co,"cargo"]]),t.push(...Si()),t.map(g=>({...g,hall:!0,homeX:g.pose.x,homeZ:g.pose.z,homeYaw:g.pose.yaw,ox:0,oz:0,last:-1,d:0,rank:0,drawn:!1}))}function D3(t,e,n,u){if(!(t.shift&(u?Ji:n>.5?Ta:Aa)))return null;const{route:b,pose:g}=t;if(b.console)return g;if(b.nodes)return Ri(b,e,n,g),b.hallRun&&(g.hallRun=!0,g.y=w1(g.x)),g;g.x=t.homeX,g.z=t.homeZ;const l=(e*.288+(g.reply||0))%1;return g.chat=g.activity==="chat"&&l>.05&&l<.45,g.yaw=t.homeYaw+(b.crew?0:.061*Math.sin(e*.71+b.offset)),g}const{abs:Xt,sin:No,cos:Bo,max:Ht,min:Gt,sqrt:Do}=Math,fa=18,u1=4,C3=[0,1].map(t=>Ni.map((e,n)=>_0(n,0,t)).filter((e,n)=>n&&n!==17&&n!==18));function E3(t,e){return t.rank-e.rank}const V3=[[1,0,1],[-1,0,1],[.8,.6,1],[-.8,.6,1],[.8,-.6,1],[-.8,-.6,1],[.8,.6,.82],[-.8,.6,.82],[.8,-.6,.82],[-.8,-.6,.82]];function U3(){const t=B3(),e=d2.map(d=>({route:d,pose:{},drawn:!1,ox:0,oz:0,last:-1,d:0,rank:0,prevX:0,prevZ:0,fresh:!0})),n=new Map(e.map(d=>[d.route,d])),u={v:{},footBlocked:(d,y)=>u.player.footBlocked(d,y)},b=[],g=[],l=[],i=[],a=[];let h=-1,r=1/0,m=1/0,p=-1,o=0;function w(d,y,k){r=d,m=y,p=k,b.length=a.length=0;for(const M of e){const z=M.route;z.shift!=="both"&&z.shift==="night"!==k||(d-z.x)**2+(y-z.z)**2<=(fa+u1+z.radius)**2&&b.push(M)}for(const M of C3[+k])(d-M.x)**2+(y-M.z)**2<=(u1+7)**2&&a.push(M)}function x(d,y,k,M){var z;return y.y===mn.level||y.hallRun?!q3(k,M):k>42.16&&Xt(M)<23.75&&Xt(y.y-Ls(k,M))>.45?!0:(z=d.footBlocked)==null?void 0:z.call(d,k,M)}function c(d,y,k,M,z){let S=.2304;for(let q=0;q<i.length;q++){const F=i[q];if(d===F||Xt(d.y-F.y)>.65)continue;const P=y-F.x,L=k-F.z;if(P*P+L*L>9)continue;const T=M+F.speed*No(F.yaw),V=z+F.speed*Bo(F.yaw),A=Gt(.4,Ht(0,-(P*T+L*V)/Ht(.001,T*T+V*V))),I=(P+A*T)**2+(L+A*V)**2;I<S&&(S=I)}return S}function s(d,y,k,M){var D;const z=d.pose,{x:S,z:q}=z,F=Math.sign(q)*mn.bay,P=Math.sign(q-F),L=(y.p.z-F)*P,T=.61,V=Ht(1.6,Gt(3,.89+.54*Xt(((D=y.v)==null?void 0:D.x)||0))),A=Ht(0,Gt(1,(V-Xt(S-y.p.x))/(V-.57))),I=L>.304?Ht(-.14,Gt(.41,L-.545)):T,N=(P*I+F-q)*A*A*(3-2*A),E=k*1.72;d.oz=M?N:d.oz+Ht(-E,Gt(E,N-d.oz)),d.ox=M?0:d.ox-Ht(-E,Gt(E,d.ox)),z.z=F+Ht(-T,Gt(T,q+d.oz-F)),z.x=S+d.ox,z.y=w1(z.x)}function f(d,y,k,M){var te,le;const z=d.pose,{x:S,z:q}=z;if(d.route.hallRun&&S>-.12&&S<4.63)return s(d,y,k,M);const F=S-y.p.x,P=q-y.p.z,L=-z.speed*No(z.yaw),T=-z.speed*Bo(z.yaw),V=L-(((te=y.v)==null?void 0:te.x)||0),A=T-(((le=y.v)==null?void 0:le.z)||0),I=V*V+A*A,N=y.bike&&!y.bike.sky&&Number.isFinite(y.bike.yaw),E=N?No(y.bike.yaw):0,D=N?Bo(y.bike.yaw):0,U=I>.001?Gt(N?.56:.38,Ht(0,-(F*V+P*A)/I)):0,B=F+U*V,C=P+U*A,W=Gt(.59,Ht(-.59,B*E+C*D)),H=B-E*W,R=C-D*W,Z=H*H+R*R,j=y.bike?.89:.615;let O=0,X=0;if(Z<j*j){let oe=H,J=R;N?(oe=D,J=-E):I>.04?(oe=A,J=-V):Z<.01&&(oe=Bo(z.yaw),J=-No(z.yaw));const Q=Do(oe*oe+J*J);oe/=Q,J/=Q;const re=oe*d.ox+J*d.oz,se=H*oe+R*J;(Xt(re)>.08?re<0:Xt(se)>.04?se<0:d.route.seed%2)&&(oe=-oe,J=-J);let ie=1/0;for(const[ne,me,ve]of V3){const be=ne*oe-J*me,Se=ne*J+oe*me,je=H*be+R*Se,Pe=Gt(.94,Do(je*je+j*j-Z)-je)*ve,Ge=be*Pe,_e=Se*Pe;if(x(y,z,S+Ge,q+_e))continue;const Qe=c(z,S+Ge,q+_e,L,T),Xe=Gt(.59,Ht(-.59,(B+Ge)*E+(C+_e)*D)),qt=30*(N?Ht(0,.7**2-(B+Ge-E*Xe)**2-(C+_e-D*Xe)**2):0)+40*(.48*.48-Qe)+.13*Pe+(Ge-d.ox)**2+(_e-d.oz)**2+(me?.5:0)+(ve<1?.26:0)+(U>0&&x(y,z,S+Ge+L*U,q+_e+T*U)?2:0);if(qt<ie&&(ie=qt,O=Ge,X=_e),qt<.5)break}}else if(!d.ox&&!d.oz)return;const K=O-d.ox,ee=X-d.oz,_=Do(K*K+ee*ee),G=M?1:Gt(1-Math.exp(-k*(Z<j*j?15:7)),k*2.45/Ht(.001,_));let Y=d.ox+K*G,$=d.oz+ee*G;Y*Y+$*$<4e-6&&(Y=$=0);for(let oe=0;oe<3;oe++){let J=!1;for(let Q=-1;Q<i.length;Q++){const re=Q<0?y.p:i[Q];if(z===re||Xt(z.y-re.y)>.65)continue;const se=S+Y-re.x,ie=q+$-re.z,ne=Q<0&&N?Gt(.59,Ht(-.59,se*E+ie*D)):0,me=se-ne*E,ve=ie-ne*D,be=me*me+ve*ve,Se=Q<0?y.bike?.56:.485:.45;if(be>=Se*Se||be<1e-6)continue;const je=Do(be);let Pe=Se/je-1;if(Q<0&&N&&x(y,z,S+Y+me*Pe,q+$+ve*Pe)){let Ge=0,_e=Pe;for(let Qe=0;Qe<4;Qe++){const Xe=(Ge+_e)*.5;x(y,z,S+Y+me*Xe,q+$+ve*Xe)?_e=Xe:Ge=Xe}Pe=Ge}Y+=me*Pe,$+=ve*Pe,J=!0}if(!J)break}if(!M){const oe=S+Y-d.prevX,J=q+$-d.prevZ,Q=Do(oe*oe+J*J);Q>k*4.7&&(Y=d.prevX-S+oe*k*4.7/Q,$=d.prevZ-q+J*k*4.7/Q)}x(y,z,S+Y,q+$)&&(!M&&!x(y,z,d.prevX,q+$)?Y=d.prevX-S:!M&&!x(y,z,S+Y,d.prevZ)?$=d.prevZ-q:Y=$=0),d.ox=Y,d.oz=$,z.x=S+Y,z.z=q+$,d.route.hallRun?z.y=w1(z.x):z.x>42.16&&Xt(z.z)<23.75&&(z.y=Ls(z.x,z.z))}function v(d,y,k){var A;o++,l.length=g.length=i.length=0;const M=Ht(0,Gt(.1,y-h)),z=y<h||y-h>.3;h=y;const S=d==null?void 0:d.company;if(S==null||S.nearby.clear(),!(d!=null&&d.p)||d.atHome||d.p.y>10)return l;const{x:q,y:F,z:P}=d.p,L=k>.5,T=d.bike?32:16,V=n.get((A=S==null?void 0:S.active)==null?void 0:A.route);if(V&&S.actor){const I=Object.assign(V.pose,S.actor);V.d=(q-I.x)**2+(P-I.z)**2,V.rank=-1,V.talking=S.conversation===S.active,V.talking&&(I.speed=0,I.focus=1,I.yaw=Math.atan2(I.x-q,I.z-P)),l.push(V),i.push(I),S.nearby.set(S.active,I)}(p!==L||(r-q)**2+(m-P)**2>u1**2)&&w(q,P,L);for(let I=0;I<b.length;I++){const N=b[I],E=N.route;if(N===V||d.friday&&E.name.startsWith("Annex ·")||(q-E.x)**2+(P-E.z)**2>(fa+E.radius)**2||!E.ramp&&Xt(F-E.y)>5.5)continue;N.prevX=N.pose.x,N.prevZ=N.pose.z;const D=S==null?void 0:S.identify(E);N.talking=!!D&&S.conversation===D;const U=N.talking&&N.last===o-1?N.pose:Ri(E,y,k,N.pose),B=(q-U.x)**2+(P-U.z)**2+2*(F-U.y)**2;B>=fa*fa||(N.d=B,N.rank=D&&B<9?0:N.drawn?B-Gt(.24*B,9):B,l.push(N),!(B>49||Xt(F-U.y)>1.4||U.y===4.8)&&(N.fresh=N.last!==o-1||z,N.fresh&&(N.ox=N.oz=0),N.last=o,i.push(U),D&&S.nearby.set(D,U),N.talking?(U.speed=0,U.focus=1,U.activity="chat",U.chat=!0,U.yaw=Math.atan2(U.x-q,U.z-P)):(B<T||N.ox||N.oz)&&g.push(N)))}if(q>-9.6&&q<9.8&&Xt(P)<15.6&&F<9)for(const I of t){I.prevX=I.pose.x,I.prevZ=I.pose.z;const N=D3(I,y,k,d.friday);if(!N)continue;const E=N.y-F;I.d=(q-N.x)**2+(P-N.z)**2+E*E,I.rank=I.d*(I.route.crew?.016:N.y>0?.22:.54)*(I.drawn?.85:1),l.push(I),!(I.d>49||Xt(E)>1.4)&&(I.fresh=I.last!==o-1||z,I.fresh&&(I.ox=I.oz=0),I.last=o,i.push(N),!I.route.crew&&!I.route.console&&(I.d<T||I.ox||I.oz)&&g.push(I))}if(g.length){for(const I of a)i.push(I);if(q>9&&q<25&&Xt(P)<19&&i.push(_0(17,y,k),_0(18,y,k)),V&&S.actor){const I=S.actor;u.player=d,u.p=I,u.v.x=-I.speed*No(I.yaw),u.v.z=-I.speed*Bo(I.yaw),i.push(d.p);for(const N of g){const E=(N.pose.x-I.x)**2+(N.pose.z-I.z)**2;f(N,E<N.d?u:d,M,N.fresh)}}else for(const I of g)f(I,d,M,I.fresh)}return l.sort(E3),l}return{crowd:e,dancers:t,sample:v}}const O3=[3168621,12887159,7418929,9615276,11763763,2902341,4540006,12019015,13287593,3757652,8668242,5864087,8550485,4208708,13603194,6912361,2180962,12303267,14469024,3695717,5844803,10183243,6055793,2633277],H3=[2573912,5532774,11363128,4810106,9062461,3561307,6776655,12683062],G3=[2241603,4473414,2894127,6376509,4409405,2304053,4479597,4732483,7825489],_3=[14531716,3948866,9020057,11902853,2112850,7683644,12370346];function W3(t,e,n,u){let b=(t+1)*48271;const g=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,l=x=>x[Math.floor(x.length*g())],i=n||e==="cargo"||e==="scan"||e==="probe"||e==="radio",a=l(i?H3:O3),h=l(G3),r=l(_3),m=g(),p=i?n||m<.45?4:m<.7?3:0:m<.47?0:m<.62?1:m<.74?2:m<.88?3:m<.96?-14:17,o=g()-.5,w=!n&&e!=="cargo"&&g()<.085;return{dye:a,denim:h,edge:r,pattern:p,chest:1+o*.115+.062*(g()-.5),waist:1+o*.166+.115*(g()-.5),limbs:.974+o*.146+.064*(g()-.5),faceWidth:.94+.12*g(),faceHeight:.965+.07*g(),portrait:w?+u:(u?6:3)+Math.floor(g()*3),elder:w,tan:.71+.42*g(),warmth:g()-.5,pace:.87+.26*g(),ease:g()-.5}}function $3(t,e,n){if(t.length<=18)return 18;const u=n?23:34;let b=0,g=0;for(const l of t){if(l.hall&&e<9)return u;if(!(l.d>=49||Math.abs(l.pose.y-e)>1.4)&&(b+=Math.min(1,(49-l.d)/24),l.d<16&&(g+=Math.min(1,(16-l.d)/7)),b>=8&&g>=2))return u}return b=Math.min(8,b)*Math.min(1,g*.5),18+Math.floor((u-18)*Math.max(0,b-4)*.25)}const fo=[[0,18,64,-25],[6,34,75,1],[15,45,79,18],[26,53,78,35],[42,60,79,57],[58,65,79,78],[80,72,80,94],[98,74,80,102],[112,75,80,104],[130,76,84,103],[151,77,84,98],[175,73,79,86],[197,57,64,69],[211,32,35,42],[217,3,1,8]],{sin:Me,cos:ft,exp:er,abs:Ua,max:o0,min:go,PI:g0}=Math,ue=(t,e)=>er(-t*t/(e*e));function tr(t,e,n=1,u=1){const b=t/n,g=(7.3*ue(e-90,27)+2.55*ue(e-85,20))*ue(b,11.8+2.2*ue(e-111,15)),l=(e-74)/(e<74?10.1:13.6),i=11.95*er(-l*l*(.91+.18*l*l))*ue(b,10.3)*(1+.0032*b*b),a=4.75*ue(b,4.25)*ue(e-65.2,5.3),h=7.95*ue(b-12.3,6.1)*ue(e-70.5,6.8);return 2.8*ue(b-9.4,3.7)*ue(e-66.3,2.45)+1.29*ue(b-17.5,3.05)*ue(e-66,4.6)-h-u*(g+i+a)}function nr(t,e){return{19:0,21:1,27:1,31:0,33:2,23:5,105:0,1:7,2:3,4:4,5:6,18:3,24:5,37:4,55:8}[t]??(e?3+(t*7+(t>>2))%3:6+(t*5+(t>>2))%3)}function X3(t,e,n,u){const b=(e?.994:1.054)+.024*Me(t*3.16+.5),g=(e?-1:3)+2.4*ft(t*1.45),l=1+.02*ft(3.5*t),i=t===33?4:1.5*Me(t*.81),a=(e?.963:1.024)+.052*ft(t),h=(e?.98:1.052)+.064*Me(t),r=[],{line:m}=or(t,e,n),p=new Map;function o(w,x,c){if(w<.028)return 1;let s=p.get(x);if(s===void 0||s.back!==c<0){const v=Math.atan2(x,c)-(u?0:.4*x+.066*x*c);s={height:m(v,ft(v)),back:c<0},p.set(x,s)}const f=go(1,o0(0,(w*1e3-s.height+11+o0(0,-c)*9)/(c>.56?13:26)));return 1-.963*f*f*(3-2*f)}for(let w=0;w<fo.length-1;w++){const x=fo[w],c=fo[w+1],s=fo[o0(0,w-1)],f=fo[go(w+2,fo.length-1)],v=c[0]-x[0],d=u?1:Math.ceil(v/(x[0]<132?1.84:4.5));for(let y=0;y<d;y++){const k=y/d,M=x[0]+v*k,[z,S,q]=[1,2,3].map(F=>x[F]*(1+2*k)*(1-k)**2+c[F]*(3-2*k)*k*k+v*k*(1-k)*((1-k)*(c[F]-s[F])/(c[0]-s[0])-k*(f[F]-x[F])/(f[0]-x[0])));r.push([M/1e3,(b*z+g*ue(M-34,22)+i*ue(M-56,30))*.001,S*l*.001,q*.001])}}return r.push([.217,.002,.001,.008]),{rows:r,shade:o,sculpt(w,x,c,s){if(!u){const L=Math.atan2(x,c)-.4*x-.066*x*c;x=Me(L),c=ft(L),w[0]=r[s][1]*x}const f=w[1]*1e3,v=Ua(w[0])*1e3;if(c<=0){w[2]=-r[s][3]*c;return}const d=ue(v-31,17),y=w[0]<0?-1:1,k=y*ft(t*18.1),M=ue(f-38,31);w[0]*=1-.017*ue(f-22,20)+.008*ue(f-67,18)+k*.011*M*c;const z=go(1,v/12);w[1]+=z*92e-5*k*ue(v-41,29)*ue(f-58,47);let S=-1e3*r[s][2]*c**.76;S+=d*(9*ue(f-105,13)-5.7*ue(f-104,6)-4*ue(f-123,8));const q=v-31,F=f-104-.077*q,P=o0(0,1-(q/16)**2);S-=1.95*ue(q,10)*ue(F,6.3),S-=1.28*ue(F-5.8*P,2.55)*P+.99*ue(F+6.8*P,2.75)*P,S+=1.09*ue(F-8.1*P-1.7,1.85)*P,S-=4.85*ue(v-39,24)*ue(f-82,22)+(i*.7+2.62)*ue(v-36,24)*ue(f-62,26),S-=2.65*ue(v,24)*ue(f-15,11),S+=.88*ue(v-21+(f-52)*.31,4.8)*ue(f-52,12),f>42&&f<167&&v<48&&(S+=tr(v,f,a,h)),S+=1.14*ue(v,3.4)*ue(f-55,7),S-=5*ue(v,23)*ue(f-45,16)+3.4*ue(v-5,15)*ue(f-46,4)+4*ue(v,16)*ue(f-37,4.6),S+=1.79*ue(v,19)*ue(f-42,1.7)+1.72*ue(v,17)*ue(f-28,6)+1.85*ue(v-23,5.8)*ue(f-42,6.6),n&&(S+=1.4*ue(v-32,19)*ue(f-92,2.7)+1.9*ue(v-20+(f-56)*.39,2.4)*ue(f-56,15)),w[1]-=.004*ue(S+31,26)*ue(f,13)*go(1,c*3),w[2]=S*.001,w[1]+=z*9e-4*(1+.58*k)*ue(v-21,11)*ue(f-42,10)}}}function or(t,e,n){const u=.39*Me(t*1.8+.7),b=!e,g=u<0?1:-1,l=b?.5+.5*Me(1.53*t+.869):n?.8:.43,i=u-.18*g;function a(h,r){const m=o0(0,r),p=o0(0,-r),o=Ua(h);return 91+m**.73*(n?90:b?65+14*l:83)-p*(34+6*l)-28*ue(o-1.25,.148)+27*ue(o-1.62,.29)+9*ue(o-1.93,.24)+9*ue(o-.79,.24)*l+7*ue(h-i,.105)+2.2*Me(9*h+t)+2.8*ft(3*h)+4*Me(4*h+t*.53)+1.6*ft(21*h)}return{part:u,short:b,crop:l,sidePart:i,line:a}}function Y3({who:t,female:e,aged:n,far:u,hair:b,form:g,ribbon:l}){const{part:i,short:a,crop:h,sidePart:r,line:m}=or(t,e,n),p=[21,22,25,26,29,30,33].includes(t),o=n?"aea296":e?"49332f":"382723",w=u?6:19,x=i<0?1:-1;function c(f,v,d){const y=ft(f),k=Me(f),M=o0(0,-y),z=m(f,y),S=(1-v)*Math.acos((z-122)/110),q=Me(S),F=ft(S),P=.46*i*Me(g0*v),L=a?-1:1,T=ue(f-r-x*.49,.65)*ue(v-.29,.39),V=ue(v-.49,.29)*(3.8+2.6*Me(t*2.7+L*f)+1.6*ft(6*f+t))+T*(4+5*(1-h))-3.2*ue(f-r,.114+.28*v)*ue(v-.18,.41),A=ue(v,.106),I=d+V+2.25-.62*h-4*A+2.1*ue(v-.28,.19)*Ua(k),N=y<0?114*y:102*y**.79,E=(1-go(1,v*4))*M**1.7,D=[(.087+I*.001-.004*A-.0017*h)*q*k+.006*i*v+.0022*x*T,.122+(.107+I*.001)*F+.009*P*k,.002-.001*(N+I*y)*q-.018*E];if(p){const U=o0(0,go(1,(D[1]-.104)/.043));D[0]*=1-.07*U,D[2]*=1-.23*U,D[1]-=.009*U}return D}if(g(b,Array.from({length:w+1},(f,v)=>[v/w,.08,.1]),3,60,(f,v,d,y)=>{const k=Math.atan2(v,d),M=y/w,z=c(k,M,1.1*Me(13*k+t)+1.25*Me(18*k+4*M+t));y||(z[0]*=.88,z[2]*=.82,z[1]+=.0019*ft(23*k+t)),f.splice(0,3,...z)},!1),u)return;if(!p)for(let f=0;f<116;f++){const v=((f+.41*Me(19*f+t))/116-.5)*2*g0,d=v<r?-1:1,y=Me(12*v+t),k=.5+.5*Me(1.26+f*87.81),M=[],z=[];for(let S=0;S<=8;S++){const q=S/8,F=Me(q*g0),P=v+(r-v)*.31*q+d*(.025+.061*y)*F+.056*Me(9*q+f*221)*F,L=c(P,.017+q*.964,1.1+F*(1.3+k*2.1+y)+y*1.35);L[1]-=(.001+.009*k+(a?.004:.002)*y)*(1-q)**7,M.push(L),z.push(135e-6+.0031*F**.68*(.64+.39*k))}l(f%9?b:o,M,z)}const s=n?.008:a?.026-.012*h:.011+.011*(.5+.5*Me(1.3+t*1.7));if(!p)for(let f=0;f<28;f++){const v=(f-13.5+.29*Me(f*342+t))*.092,d=v<r?-1:1,y=.125+.165*ue(v-r-x*.57,.63),k=Me(18*v+t)*.092,M=.51+.37*Me(13*v+t)+.23*Me(f*197);for(let z=-1;z<=1;z++){const S=f*167.7+t+z*43.71,q=.5+.5*Me(S),F=[],P=[];for(let L=0;L<7;L++){const T=(L/6)**1.57,V=Me(g0*T),A=(1-T)**3,I=.019*Me(10*T+S)+.032*ft(8*T+f),N=v-d*y*V+.039*z*(1-.56*T)+k*Me(4.2*T)+I*A,E=c(N,.004+.57*T,(z===0?2:1)+q*2+3*V),D=s*A*(.55*M+.34*q+.24*ue(v,.68));E[0]+=d*D*(.32+.18*ft(f*1.212))*ue(v,.79),E[0]+=d*A*(.0017*Me(T*19+S)+.0025*ft(T*13+f)),E[1]+=.0025*Me(T*16+S)*A,E[0]*=1-.076*A*ue(Ua(v)-1.27,.34),E[1]-=D,E[2]-=A*(.001+.005*q+.21*D)*o0(0,ft(v)),F.push(E),P.push(52e-6+(z===0?.0036:.00115)*V**.82*(.65+q*.38))}l((f+5*z)%17?b:o,F,P)}}for(const f of[-1,1])for(let v=0;v<12;v++){const d=f*(1.003+.024*v+.009*Me(v*23)),y=.5+.5*ft(v*491.33+t),k=[c(d-.055*f,.19,2.8),c(d,.084,2.9),c(d+.028*f,.036,3.49),c(d+.041*f,.02,3)];k[2][1]-=.007*y,k[3][1]-=.006+.011*y,k[3][2]+=.0027*Me(v*19+t),l(v%7?b:o,k,[.001,.00135,64e-5,64e-6])}}function ar(t,e){const n=e?[[.01,77,.5],[.75,85,.84],[1,81,.92],[.84,68,.78]]:[[.02,76,.49],[.23,76,.48],[.34,78,.61],[.47,82,.86],[.59,83.6,.95],[.69,81,.68],[.76,81,.75],[.83,85,.97],[.91,86,.99],[.99,84,.95],[1.02,80,.89],[.96,76,.78],[.77,67,.62]];return{rim:n,shape:(b,g,l,i)=>{const[a,h]=n[i],r=l*a,m=g*t*a,p=ue(r+.76,.36),o=ue(m+.53,.17)*ue(r+.046,.26),w=ue(m+.41,.19)*ue(r-.39,.27),x=ue(m+.74,.21)*ue(r-.05,.32),c=ue(m-.21+.33*r,.16)*ue(r-.22,.51),s=ue(r-.38-m*.27,.12)*ue(m+.09,.36),f=ue(m+.23,.34)*ue(r+.13,.25);b[0]=t*.001*(h+2.3*m+1.57*r+5*o+7.5*p*(1-a)+4.2*c+3.1*s-3.2*f-3*w-6*x-1.8*ue(r-.57,.36)),b[1]=.089+.0276*r-.0026*m,b[2]=7e-4+.0156*m*(1+.22*r-.18*p)+.0061*r+.0042*x+.0031*w-.0013*p}}}function Z3(t,e,n,u){const{rim:b,shape:g}=ar(t,u);n(e,b.map(([,,l])=>[0,1,1,0,0,l]),2,26,g)}function K3({id:t,who:e,hair:n,strand:u,far:b,form:g,ribbon:l}){const i=t===0?.206:t===4?.256:t===2?.312:.13,a=t===4?-.063:.03,h=e*2.19,r=(p,o,w=1)=>{const x=Me(p*g0),c=p**3,s=(1-p)**6,f=o+.3*Me(p*4+h)+.57*p+.117*Me(8*p+h),v=.043*(.76+.36*x-.63*c)*w;return[a*p+.008*x*Me(6*p+h)+v*Me(f),.147-(.147+i)*p+.008*c*ft(3*o+h),.145-.04*s+.025*x+.016*c+.71*v*ft(f)]},m=b?8:16;if(g(n,Array.from({length:m+1},(p,o)=>[o,.04,.04]),3,b?9:18,(p,o,w,x)=>p.splice(0,3,...r(1-x/m,Math.atan2(o,w),.98+.07*Me(o*12+w*5+x*.4)))),!b){for(let p=0;p<32;p++){const o=2*g0*p/32,w=p*25.77+h,x=[],c=[];for(let s=0;s<=13;s++){const f=s/13,v=f*(1-.135*(1+Me(w))*.5),d=f**5,y=r(v,o+.16*Me(8*v+w),.96+.124*ft(w));y[0]+=d*.012*ft(w),y[1]-=d*(.019+.022*ft(w+.4)),y[2]+=d*.014*Me(w),x.push(y),c.push(15e-5+(.0018+.0018*(1+Me(w)))*Me(g0*f)**.54)}l(p%8?n:u,x,c)}for(const p of[-1,1]){const o=p*Me(e*1.8+.7)>0;for(let w=0;w<12;w++){const x=w*51.251+h+p,c=.5+.5*ft(x),s=Math.floor(w/4)-1,f=w%4-1.5,v=[],d=[];for(let y=0;y<=10;y++){const k=y/10,M=Me(k*g0),z=.052+.022*(1-(1-k)**5)+.004*M+.0027*c+.006*Me(6*k+x)*k*k-.011*k**4,S=-.064+.046*k+.008*Me(6*k+s*.45)*M+.0055*s+.009*k**3+.0016*f+.0012*Me(5*k+x)+.005*(c-.5)*k*k;v.push([p*z,.172-(o?.099:.143)*k-.021*c*k*k-(.021+.016*s)*k**3,S]),d.push(75e-6+(65e-5+.0012*c)*M**.78)}l(w%7?n:u,v,d)}}}}const Q3=`
 if(j==2 && portrait){
  vec2 q=p.xy*1000.;
  float x=abs(q.x),y=q.y;
  float face=1.-smoothstep(-.067,-.022,p.z);
  float speech=expression.x*face;
  float chin=(1.-smoothstep(29.,61.,y))*speech;
  float side=sign(q.x);
  // The corners and chin follow the jaw, while the upper lip stays
  // connected to the philtrum. Let a smile lift the lower eyelid.
  float cheek=affect.x*face*smoothstep(9.,33.,x)*(1.-smoothstep(45.,71.,x));
  p.y+=.0014*cheek*(1.-smoothstep(5.,17.,abs(y-94.)));
  p.z-=.0013*cheek*(1.-smoothstep(5.,27.,abs(y-78.)));
  p.x+=.00086*chin;
  p.y+=.00081*side*cheek*(1.-smoothstep(3.,12.,abs(y-42.)));
  p.y-=.0085*chin;
  p.z+=.0028*chin;
  float cheekLift=exp(-dot((vec2(x,y)-vec2(39.,72.))/vec2(22.,19.),(vec2(x,y)-vec2(39.,72.))/vec2(22.,19.)));
  p.y+=.0027*cheekLift*face*affect.x;
  float mouth=(1.-smoothstep(1.,18.,abs(y-42.)))*(1.-smoothstep(13.,32.,x))*face;
  p.y+=mouth*(.0038*affect.x*smoothstep(2.,21.,x)+speech*.003*smoothstep(39.,45.,y));
  p.x*=1.+mouth*(.064*affect.x-.032*expression.x);
  float brow=affect.y*(1.+.24*side);
  p.y+=.0035*brow*face*(1.-smoothstep(2.,13.,abs(y-124.)))*(1.-smoothstep(14.,27.,abs(x-31.)));
 }
`,J3=`
uniform sampler2D castSkin;
uniform float plateIndex,plateLoaded;
const vec4 anchors[9]=vec4[9](
 vec4(214,164,260,326),vec4(215,152,255,328),vec4(211,158,254,325),
 vec4(215,152,257,319),vec4(215,151,257,319),vec4(212,150,252,323),
 vec4(210,154,260,327),vec4(214,145,253,323),vec4(220,146,247,319));
const float span[9]=float[9](74.,77.,72.,75.,76.,76.,76.,78.,75.);
vec2 facialUV(vec3 bind){
 #ifdef LAN_HERO
 // The hero uses a UV plate too. Shift the sample when the solver
 // asks for eyelid skin or gaze motion, preserving the temple unwrap.
 return heroUV+(bind.xy-localP.xy)*vec2(-1.,1.)*(1000./209.);
 #else
 int index=int(plateIndex);
 vec4 m=anchors[index];
 float y=bind.y*1000.;
 float v=y<42.?mix(412.,m.w,y/42.):y<66.?mix(m.w,m.z,(y-42.)/24.):y<104.?mix(m.z,m.y,(y-66.)/38.):m.y-(y-104.)*2.21;
 float x=bind.x*1000.,r=abs(x);
 float width=mix(2.58,span[index]/31.,smoothstep(66.,100.,y));
 // Compress before reaching the ear on the source plate. A hard clamp
 // here used to extend one column out across the entire jaw.
 float stop=119.-.74*max(0.,72.-y)-.45*max(0.,y-122.);
 float outside=max(0.,r*width-stop);
 float px=m.x-sign(x)*(min(r*width,stop)+outside/(1.+outside*.041));
 vec2 tile=vec2(mod(plateIndex,3.),floor(plateIndex/3.));
 return (tile+vec2(px,clamp(v,6.,409.))/418.)/3.;
 #endif
}
vec3 sampleHead(vec2 uv){
 #ifdef LAN_HERO
 return texture(skinPlate,uv).rgb;
 #else
 return texture(castSkin,uv).rgb;
 #endif
}
// Read the moving plate before the lamp loop. Use the same detail for
// pigmentation, microrelief and oil so a crease also breaks the highlight.
struct FaceSample{
 vec3 albedo;
 vec2 eye,move;
 float mask,arc,curve,aperture,relief;
};
FaceSample readFace(vec3 p,float width){
 vec2 q=p.xy*1000.;
 vec2 features=vec2(31.,104.);
 #ifdef LAN_HERO
 features=vec2(30.6,109.6);
 #endif
 vec2 eye=vec2(abs(q.x),q.y)-features;
 float eyeX=eye.x/15.;
 float curve=eye.y-.085*eye.x;
 float arc=clamp(1.-eyeX*eyeX,0.,1.);
 float aperture=5.6*pow(arc,.7);
 float mask=(1.-smoothstep(aperture+.9,aperture+2.4,abs(curve)))*(1.-smoothstep(14.,17.,abs(eye.x)))*(1.-smoothstep(-.043,-.018,p.z));
 float iris=length(eye);
 // Shift a nearly rigid disc instead of shearing the pupil against
 // the reference eye. The canthi remain anchored to the head.
 vec2 move=expression.zw*vec2(4.1,4.55)*(1.-smoothstep(5.7,13.,iris))*mask;
 vec2 uv=facialUV(p-vec3(move*.001,0.));
 vec3 albedo=sampleHead(uv);
 #ifdef LAN_HERO
 vec3 localMean=texture(skinPlate,uv,2.).rgb;
 #else
 vec3 localMean=texture(castSkin,uv,2.).rgb;
 #endif
 float contrast=clamp(dot(albedo-localMean,vec3(.41,.48,.11)),-.065,.065);
 contrast*=1.-smoothstep(.0009,.0036,width);
 albedo*=1.+contrast*.98;
 float relief=contrast*(1.-mask)*(1.-smoothstep(-.056,-.029,p.z));
 return FaceSample(albedo,eye,move,mask,arc,curve,aperture,relief);
}
vec3 madeFace(FaceSample sampleData,vec3 p,vec3 n,vec3 viewLocal,vec3 radiance,vec3 shine,float width){
 vec2 q=p.xy*1000.,eye=sampleData.eye,move=sampleData.move;
 float mask=sampleData.mask,arc=sampleData.arc,curve=sampleData.curve,aperture=sampleData.aperture;
 float x=abs(q.x),eyeHeight=q.y-eye.y;
 vec3 albedo=sampleData.albedo;
 #ifdef LAN_HERO
 float seam=39.8;
 float front=1.-smoothstep(-.057,-.018,p.z);
 #else
 float seam=42.;
 // Cheek and jaw are narrower than the temple. Feather on a curved
 // boundary in bind space, independent of pose and camera angle.
 float jaw=1.-smoothstep(0.,82.,q.y),forehead=smoothstep(118.,177.,q.y);
 float reach=48.-jaw*24.-forehead*15.;
 float front=(1.-smoothstep(reach,reach+24.,x))*(1.-smoothstep(-.066,-.017,p.z));
 front*=1.-smoothstep(158.,190.,q.y);
 #endif
 float detail=1.-smoothstep(.002,.009,width);
 // The upper lid descends in a downward gaze, independently of blinking.
 float lookDown=max(0.,-expression.w);
 float blink=expression.y+(1.-expression.y)*lookDown*.348;
 // Cover the iris with skin from above the lid and narrow the lash line.
 float edge=mix(aperture+1.,-aperture*.57,blink);
 float cover=mask*smoothstep(edge-1.2,edge+.55,curve)*smoothstep(0.,.16,blink);
 if(blink>.72){
   vec3 lower=sampleHead(facialUV(vec3(p.x,(eyeHeight-9.2+eye.y*.2)*.001,p.z)));
   albedo=mix(albedo,lower,mask*smoothstep(.72,1.,blink));
 }
 if(blink>0.){
   vec3 lid=sampleHead(facialUV(vec3(p.x,(eyeHeight+9.7+eye.y*.21)*.001,p.z)));
   albedo=mix(albedo,lid*(.86+.09*clamp(curve*.14,0.,1.)),cover);
 }
 albedo*=1.-.81*mask*blink*(1.-smoothstep(.35,1.67,abs(curve-edge)));
 float mouth=(1.-smoothstep(15.,23.,x))*front;
 float opening=expression.x*(1.-smoothstep(6.,23.,x))*3.05;
 float cut=q.y-seam+.5-.001*x*x;
 float gap=(1.-smoothstep(opening,opening+.53,abs(cut)))*smoothstep(.12,.36,expression.x)*mouth;
 float enamel=smoothstep(.57,1.5,cut)*(1.-smoothstep(10.,17.,x));
 albedo=mix(albedo,mix(vec3(.035,.009,.008),vec3(.45,.35,.26),enamel),gap);
 #ifdef LAN_HERO
 vec3 base=mix(vec3(.424,.18,.106),albedo*tint,front);
 #else
 // Carry the scalp's vertex shadow through the painted forehead.
 float roots=min(1.,tint.r/max(.001,.41*complexion.r));
 vec3 base=mix(tint,albedo*complexion*mix(1.,roots,smoothstep(103.,143.,q.y)),front*plateLoaded);
 #endif
 // Areas with thin skin retain warmth in shadow. Occlusion from the
 // brow, alae and submental plane should stay in head coordinates.
 float under=exp(-.00245*(x-32.)*(x-32.)-.0146*(eye.y+8.)*(eye.y+8.));
 float malar=exp(-.0029*(x-42.)*(x-42.)-.00355*(q.y-79.)*(q.y-79.));
 float nostril=exp(-.021*(x-8.)*(x-8.)-.074*(q.y-65.)*(q.y-65.));
 float mentum=(1.-smoothstep(0.,14.,q.y))*(1.-smoothstep(-.07,-.04,p.z));
 base*=1.+front*(vec3(.057,-.057,-.023)*malar-vec3(.037,.092,.098)*under-.22*nostril-.27*mentum);
 // Broad bounced light travels further through cheek tissue than over
 // bone. Keep the underside of the jaw in shadow instead of lighting it
 // with the same constant as the upper planes.
 float temple=smoothstep(43.,73.,x)*(1.-smoothstep(78.,138.,q.y));
 float chinShade=1.-smoothstep(3.,27.,q.y);
 float diffuseAO=1.-.24*chinShade-.118*temple-.078*under;
 vec3 scatter=diffuseAO*(radiance+vec3(.057,.056,.061)*(.72+.28*n.y));
 scatter+=.037*malar*front*vec3(1.,.46,.34)*dot(radiance,vec3(.32,.53,.15));
 float oily=exp(-.002*x*x)*smoothstep(53.,70.,q.y);
 float damp=.42+.39*oily+.12*smoothstep(112.,135.,q.y);
 #ifndef LAN_HERO
 // On the textured adult heads, retain the beard shadow at the jaw
 // and the interrupted upper lip. The old skin-only branch skipped it.
 if(character.z>.01){
   float beard=(1.-smoothstep(23.,38.,q.y-.43*x))*(1.-smoothstep(56.,71.,x));
   float lipShadow=(1.-smoothstep(2.,7.,abs(q.y-56.+.31*x)))*smoothstep(2.,8.,x)*(1.-smoothstep(15.,25.,x));
   float stipple=fract(sin(dot(floor(q*1.64),vec2(12.368,71.4)))*3256.);
   base*=1.-character.z*max(beard,lipShadow)*front*vec3(.38,.28,.21)*(.72+detail*(stipple-.5));
 }
 #endif
 // Diffuse response belongs to the painted surface. Give the eye its
 // own wet reflection instead of an opaque specular stripe over the iris.
 float cornea=mask*(1.-cover)*(1.-smoothstep(.49,.98,blink));
 // The reflected aperture slides on the cornea as the camera moves.
 // Model a convex contact surface on each eye in head coordinates.
 vec2 eyeOffset=eye-vec2(move.x*sign(q.x),move.y);
 vec2 lens=vec2(1.35+viewLocal.x*3.2,1.57+viewLocal.y*3.6);
 vec2 glint=eyeOffset-lens*vec2(sign(q.x),1.);
 float viewFalloff=smoothstep(.06,.66,-viewLocal.z);
 float clarity=cornea*detail;
 float aa=clamp(width*405.,.2,.96);
 float spec=1.-smoothstep(.18,1.+aa,length(glint*vec2(.86,1.16)));
 vec2 secondary=glint-vec2(-2.62*sign(q.x),.46);
 spec+=.37*(1.-smoothstep(.06,.62+aa,length(secondary)));
 float irisBody=length(eyeOffset);
 // Suppress the fixed studio catchlight in the dark of the pupil.
 // The upper lid shadows the sclera and the top half of the iris.
 float pupil=1.-smoothstep(2.1,4.6,irisBody);
 float lidShade=smoothstep(-4.8,.2,curve-edge);
 base=mix(base,min(base,vec3(.044,.030,.023)),.79*pupil*clarity);
 base*=1.-.23*lidShade*clarity;
 vec3 outColor=base*scatter+shine*damp*(1.-.89*cornea);
 float fleck=exp(-1.01*(irisBody-4.14)*(irisBody-4.14))*smoothstep(.07,3.1,-glint.y);
 float limbus=exp(-1.54*(irisBody-5.45)*(irisBody-5.45));
 outColor*=1.-.23*limbus*clarity;
 vec3 windowLight=mix(radiance,vec3(dot(radiance,vec3(.26,.58,.16))),.31);
 float reflection=(1.-smoothstep(2.9,6.1,irisBody))*smoothstep(-.9,2.8,eyeOffset.y);
 outColor+=clarity*(min(vec3(.84),windowLight*.84)*(spec+.028*reflection)*viewFalloff
                  + radiance*fleck*vec3(.058,.031,.016));
 outColor+=cornea*min(vec3(.09),shine*.18);
 float lash=exp(-.576*(curve-edge)*(curve-edge));
 outColor*=1.-.39*lash*clarity;
 // Corneal meniscus and the moist edge on the lower lip. These stay
 // attached to the lids and disappear under the upper lid on a blink.
 float waterline=curve+aperture*.89;
 float film=exp(-1.83*waterline*waterline)*mask*(1.-blink)*arc*detail;
 outColor+=film*(.67*shine+.027*radiance);
 // A narrow moist edge on the lower lip picks up the local fixtures.
 float lip=exp(-.0029*x*x-.136*(q.y-seam+4.6)*(q.y-seam+4.6))*front;
 outColor+=lip*(.51*shine+.023*radiance*detail);
 return outColor;
}
`,{PI:Dn,sin:dn,cos:R0,min:d1,max:pa,abs:h1}=Math,po=17.11,m1=10.79,Qn=(...t)=>new fe(...t);function ef(t,e){const n=[],u=[],b=[],g=[],l=[];let i=0;function a(I,N,E=4){const D=new tt("#"+I),U=n.length/3;n.push(...N.attributes.position.array),u.push(...N.attributes.normal.array);for(let B=0;B<N.attributes.position.count;B++)g.push(i,E),b.push(D.r,D.g,D.b);if(N.index)for(let B of N.index.array)l.push(U+B);else for(let B=0;B<N.attributes.position.count;B++)l.push(U+B);N.dispose()}const h="12191d",r="3e4c52",m="a83924",p="cf9d45",o="bcc2ae",w="93ffec",x=(I,N,E,D,U,B,C,W=4,H=0)=>a(I,new St(U,B,C).rotateY(H).translate(N,E,D),W),c=(I,N,E,D,U,B,C=4)=>a(I,new st(U,U,B,18).translate(N,E,D),C),s=(I,N,E,D,U=5)=>{const B=Qn(...E).sub(Qn(...N)),C=Qn(...N).lerp(Qn(...E),.5);a(I,new st(D,D,B.length(),7).applyQuaternion(new Qt().setFromUnitVectors(Qn(0,1,0),B.normalize())).translate(...C.toArray()),U)},f=(I,N,E,D,U,B,C)=>a(I,new zo(D,U,B,2,C).translate(0,N,E));f(h,.145,0,.37,.177,.492,.048),f(p,.247,.007,.415,.196,.497,.059),f(r,.323,.104,.382,.143,.258,.038),x(h,0,.201,-.242,.303,.103,.021);for(let I of[-1,1]){x(w,I*.101,.216,-.257,.073,.016,.009,6),s(h,[I*.145,.182,-.149],[I*.179,.102,-.259],.018),c(o,I*.179,.099,-.259,.03,.064,5);for(let N=-2;N<=2;N++)x(r,I*.208,.266,.072+N*.035,.004,.059,.017);x(m,I*.116,.264,.255,.068,.024,.009,6);for(let N of[-1,1])x(o,I*.171,.277,N*.186,.017,.013,.021,5)}x(h,0,.053,-.209,.194,.067,.094);for(let I=-3;I<=3;I++)x(o,I*.023,.059,-.259,.006,.044,.009,5);c(h,0,.37,-.098,.075,.059),c(m,0,.398,-.098,.078,.02),c(r,0,.418,-.098,.063,.029,5),x(o,0,.395,.109,.272,.013,.14,5);for(let I=-3;I<=3;I++)x(h,I*.034,.403,.109,.017,.007,.108,4,-.4);i=1,x("ffae23",0,0,-.078,.035,.013,.01,6);for(let I of[-1,1]){i=I<0?2:3,c(r,0,.08,0,.086,.029),c(p,0,.096,0,.071,.013);for(let N=0;N<30;N++){const E=N*Dn/15;s(N%7===0?"d49d59":"243434",[.065*dn(E),.072,.065*R0(E)],[.136*dn(E+.21*I),.014,.136*R0(E+.21*I)],.011,4),N%5===0&&x(o,.041*dn(E),.105,.041*R0(E),.012,.009,.022,5,E)}i=I<0?4:5;for(let N of[-1,1]){const E=.188*N;a(h,new st(.072,.072,.066,20).rotateZ(Dn/2).translate(E,0,0)),a(r,new st(.044,.044,.075,14).rotateZ(Dn/2).translate(E,0,0),5);for(let D=0;D<5;D++){const U=D*Dn*.4;x(p,.228*N,.028*R0(U),.028*dn(U),.009,.008,.008)}}}i=6,x("ffb122",0,0,0,.104,.014,.008,6);const v=[];for(let I=0;I<8;I++){i=I+7;const N=["dcc485","537246","ae5942","deb994"][I%4];for(let E of[-1,1])a(N,new St(.041,.003,.081).rotateZ(-E*.283).translate(.019*E,0,0));I%2===0&&x(r,0,.009,-.01,.034,.003,.012),v.push({x:po+.217*dn(I*2.43),z:9.07-I*2.384+.412*R0(I*7.32),done:!1})}const d=new wt;for(let[I,N,E]of[["position",n,3],["normal",u,3],["reflectance",b,3],["jointKind",g,2]])d.setAttribute(I,new Ke(N,E));d.setIndex(l),d.boundingSphere=new k0(Qn(),24);const y=Array.from({length:15},()=>new $e),k=new yt({vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,glslVersion:e.glslVersion,uniforms:{...e.uniforms,rig:{value:y},firstPerson:{value:0},fit:{value:Qn(1,1,1)},outfit:{value:Qn(1,1,1)},expression:{value:new on},affect:{value:new on}}}),M=new Re(d,k);M.name="Chổi 07 · Alley recycler",t.add(M);const z=new Re(new s0(.921,1.067).rotateX(-Dn/2),new yt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.003,.006,.01,.68*exp(-dot(st,st)*18.));}"}));z.position.y=.008,M.add(z);let S=7.21,q=1,F=Dn,P=.61,L=null,T=0,V=0,A=0;return M.userData.collected=0,(I,N)=>{const E=d1(.1,pa(0,L===null?0:N-L));L=N;const D=I==null?void 0:I.p;M.visible=!D||Math.hypot(D.x-po,D.z-S)<36;const U=D&&D.y<1&&h1(D.x-po)<(I.bike?1.28:.88)&&h1(D.z-S)<(I.bike?3.1:1.56),B=U&&(D.z-S)*q>-.25;if(T>0){T=pa(0,T-E);const C=T*T*(3-2*T);F=Dn*(q===1?1-C:C)}else A=B?A+E:0,P+=(B?0:.662-P)*(1-Math.exp(-E*3.6)),B&&(P*=Math.exp(-E*11)),S+=q*P*E,V+=P*E/.072,(h1(S)>=m1&&S*q>0||A>.78)&&(S=pa(-m1,d1(m1,S)),T=1,q*=-1,P=A=0);M.position.set(po,0,S),M.rotation.y=F,y[1].makeRotationY(N*5.12).setPosition(0,.398,-.098);for(let C of[-1,1])y[C<0?2:3].makeRotationY(C*13.74*N).setPosition(C*.179,0,-.259),y[C<0?4:5].makeRotationX(-V).setPosition(0,.077,.13*C);y[6].makeScale(U&&dn(N*15)>0?1:.001,1,1).setPosition(0,.29,-.245);for(let C=0;C<v.length;C++){const W=v[C],H=(W.z-S)*q;W.done&&H>8.3&&(!D||Math.hypot(D.x-po,D.z-W.z)>6)&&(W.done=!1),!W.done&&H<.182&&H>=.099&&!T&&(W.done=!0,M.userData.collected++);const R=W.done?1:T||H<0?0:d1(1,pa(0,(.612-H)/.43)),Z=(W.x-po)*(1-R)+.048*dn(8*R)*R*(1-R),j=W.z-S+.033*dn(R*Dn)*q,O=1-R*R;y[C+7].makeRotationFromEuler(new Kt(.417*dn(R*Dn),C*6.9-F+R*3.12,.7*dn(R*Dn),"YXZ")).scale(Qn(O,O,O)).setPosition(Z*R0(F)-j*dn(F),.016+.049*R,Z*dn(F)+j*R0(F))}}}const{sin:an,cos:yo}=Math,Uo=(...t)=>new fe(...t),tf=Uo(0,1,0),nf={check:[21,22,25,32,44,49,51,55,56,57,80,81,82,84,88,89,90],scan:[58,59,91],cargo:[29,95,98,101],credit:[53,74,75,76,77,79,86],radio:[30],probe:[42,48,50,54,78,83,85,94,96,97],drink:[37,38,47,92,99,104,105],kettle:[34,45,46],letters:[43,52,87],paper:[102,103],date:[35,36],mix:[5],keys:[41],array:[2],sing:[93],bass:[100]},hn=new Map(Object.entries(nf).flatMap(([t,e])=>e.map(n=>[n,t])));function of(t,{set:e,box:n,ell:u,line:b,chain:g,form:l}){const i=hn.get(t),a="a0adb3",h="1d2933",r="e4a045",m="6dddc4";if(i==="cargo"){e(11),n("ad7d53",.17,-.056,-.054,.296,.183,.218,1),n("866246",.17,.036,-.054,.292,.004,.029,4),n("e7d9b3",.17,.04,-.054,.123,.005,.109,1);for(let p of[.074,.266])n(h,p,-.056,-.054,.019,.192,.222,4),n(r,p,.046,-.087,.027,.009,.031,5);for(let p=0;p<14;p++)n("292d3d",.13+.006*p,.044,-.067,.001+.002*(p%2),.002,.032,4);n("9e332e",.191,.044,-.025,.055,.002,.016,4)}if(i==="scan"||i==="radio"){e(14),n(h,-.026,-.061,0,.058,.163,.061,4),n("596069",-.026,-.06,-.03,.064,.109,.009,5);for(let p=0;p<6;p++)n("1a2832",-.026,-.093+.013*p,-.037,.052,.006,.008,4);if(n(a,-.026,.022,0,.066,.017,.074,5),i==="scan"){n("ad2828",-.026,.019,-.06,.075,.069,.133,4),n(h,-.026,.019,-.128,.066,.055,.011,4),n("ff452e",-.026,.019,-.135,.047,.008,.003,6),e(11),n("dfdbbb",.067,-.068,-.028,.106,.009,.076,4),n("a22728",.059,-.061,-.051,.088,.007,.014,4);for(let p=0;p<9;p++)n("1f2126",.033+.006*p,-.061,-.017,.003,.007,.02,4)}else b(h,[-.035,.03,-.013],[-.036,.182,-.011],.007,4),n(m,-.026,.003,-.034,.026,.011,.005,6)}if(i==="kettle"){e(14);const p=-.045;if(t===34){l(a,[[-.178,.037,.037,0,p],[-.018,.046,.046,0,p],[.019,.03,.03,0,p],[.046,.023,.023,0,p]],5,14),l("64402c",[[-.099,.042,.042,0,p],[-.072,.045,.045,0,p]],4,14),l(h,[[.018,.032,.032,0,p],[.022,.032,.032,0,p],[.024,.029,.029,0,p]],4,18),l("bc9154",[[.041,.025,.025,0,p],[.047,.024,.024,0,p],[.048,.019,.019,0,p]],5,18);for(const o of[-.102,-.072,-.021]){const w=o<-.09?.043:.0465;l("c69851",[[o,w,w,0,p],[o+.003,w,w,0,p]],5,16,null,!1)}}else b("744b2e",[0,-.076,.052],[0,-.077,-.056],.015,4),b("beb9ac",[0,-.077,-.056],[0,-.137,-.207],.008,5),u("9f9c8e",0,-.138,-.239,.058,.011,.047,5),u(t===45?"c2934d":"ab5621",0,-.13,-.239,.051,.013,.041,4)}if(i==="letters"){e(11);const p=t===87?"eee2bf":t===43?"4674be":"a85949";for(let o=0;o<4;o++)n(p,.107,-.076+o*.0085,-.031,.222,.008,.172,1,0,o*.008);if(n(t===87?"a64326":"f3cb8c",.051,-.045,-.088,.115,.002,.022,1),t===87)for(let o=0;o<6;o++)n("413323",.089,-.044,-.063+o*.016,.14+.038*an(o),.002,.005,4);if(t!==87)for(let o=-2;o<3;o++)n("e7b25a",.071,-.044,-.025+o*.018,.164,.002,.003,1)}if(i==="paper"){e(14);const p=t===103?"eab34a":"d3e0d5";for(let o of[-1,1])n(p,-.049,-.026,o*.031,.186,.072,.006,1,-.51*o),n(p,-.049+o*.031,.023,0,.087,.072,.004,1,0,0,-o*.79);if(n("a94736",-.049,-.035,0,.163,.013,.059,1),t===103){e(1),n("1c5357",0,.212,.176,.287,.312,.122,4),n("da9854",0,.163,.24,.238,.134,.046,4),n("ffe8ad",0,.169,.265,.081,.028,.005,1);for(let o of[-1,1])g("213e43",[[o*.104,.175,.154],[o*.116,.434,.085],[o*.12,.457,-.055],[o*.116,.307,-.125],[o*.139,.136,-.066],[o*.106,.114,.156]],.018,1)}}if(i==="sing"){e(14),b(h,[.036,-.132,-.04],[-.047,.016,.064],.018,4),u("433e42",-.055,.027,.071,.034,.032,.034,5,16,10);const p=new fe(-.083,.148,.104).normalize(),o=new fe(p.y,-p.x,0).normalize(),w=new fe().crossVectors(p,o),x=(c,s,f)=>new fe(-.055,.027,.071).addScaledVector(p,f).addScaledVector(o,c).addScaledVector(w,s).toArray();for(let c=-4;c<=4;c++){const s=c*.0065,f=Math.sqrt(.034**2-s*s),v=[];for(let d=0;d<=16;d++)v.push(x(f*yo(d*Math.PI/8),f*an(d*Math.PI/8),s));g(c===0?"c18355":a,v,c===0?.0024:68e-5,5)}for(let c=0;c<12;c++){const s=c*Math.PI/6,f=[];for(let v=0;v<=10;v++){const d=v*.314159,y=.034*an(d);f.push(x(y*yo(s),y*an(s),.033*yo(d)))}g(a,f,53e-5,5)}b("c6884e",x(0,0,-.05),x(0,0,-.044),.019,5),b("675e50",x(0,0,-.204),x(0,0,-.199),.019,5)}if(i==="bass"){e(1);const p="874330";u(p,.079,.078,-.205,.162,.153,.042,4),u(p,-.01,.087,-.205,.163,.117,.044,4),b("c98252",[.045,.082,-.205],[-.558,.294,-.21],.037,4,8);for(const o of[.024,.073])n("221f20",o,.092-.35*o,-.247,.021,.064,.007,4,0,0,-.34);n("936743",.14,.047,-.247,.031,.06,.008,5,0,0,-.34);for(let o=-2;o<=1;o++)b("d9c694",[.142,.053+o*.009,-.251],[-.559,.303+o*.009,-.251],.0013,5);for(let o=0;o<10;o++)n("b69066",-.149-o*.036,.154+o*.0125,-.247,.004,.064,.006,5,0,0,-.34);g("453539",[[.157,.073,-.168],[.137,.393,.071],[-.087,.461,.054],[-.15,.402,-.065],[-.112,.116,-.208]],.019,4)}}const oi=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t));function af(t,e,n=0){const u=(t*e+n)%1;return oi((u-.07)*5)*(1-oi((u-.48)*4.2))}function sf(t,e,n,u,b,g=hn.get(t)){if(!g)return null;const l=e*(.946+.008*(t%13))+t*4.872,i=1-n;if(g==="drink"||g==="date")return o3(t,e,l,g,i,u,b);const a=i*af(l,.153),h=i*(.5+.5*an(l*3.67)),r=i*(.5+.5*yo(l*1.91)),m=g==="sing"||g==="bass",p=t>=102,o=g==="keys"||g==="kettle"||g==="mix"||g==="array",w=(e*.19+t%2*.5)%1,x=p&&w>.11&&w<.45;return{job:g,c:l,lift:a,beat:h,move:r,chat:x,active:i,lean:p?.015+.084*a:o?.262+.079*r:m?.028:.105+.093*h,pitch:g==="scan"?-.47*a:m?-.03:p?-.31+.28*a:o?-.49+.16*r:-.507+.32*a,yaw:g==="scan"?.61*yo(l*.67)*(1-a):p?.087*yo(l):.157*an(l*.87),turn:an(l*1.94)*(o||m?.137:.063),smile:p?.47:.03}}function rf(t,e,n,u,b,g,l,i,a){const{id:h,mesh:r}=t,m=n?1:-1,{job:p,c:o,lift:w,beat:x,move:c,active:s}=u,f=r.scale.y,v=(S,q,F)=>i.set(S/r.scale.x,q/f,F/r.scale.z),d=(S,q,F)=>i.set(S,q,F).sub(r.position).applyAxisAngle(tf,-r.rotation.y).divide(r.scale);let y=0;if(f3(t,n,u,b,i)){const{upper:S,fore:q}=t.shape,F=p==="bass"&&!n?Uo(-.94,-1,.21):Uo(m*.86,-1,.38);return l.copy(Dt(g,i,F,S,q)),0}if(p==="radio")return a;if(p==="sing")i.set(-.272,1.177+.38*x,-.286),y=1.242+1.51*x;else if(p==="kettle")i.set(-.177,1.101+.052*c,-.247),y=1.165+.097*an(o*2.1);else if(p==="mix"){d(26.744+.055*an(o*2.11+n),1.181+.021*x,n?-.256+.07*c:.239+.082*x);const S=n?w:0;i.lerp(b.clone().add(Uo(.126,.011,-.04)),S),y=1.347+1.51*S}else if(p==="keys"){const S=Math.pow(.5+.5*an(o*22+n*3.4),2)*s;d(29.707+.053*c,1.136-.022*S,-11.75+m*.093+.079*an(o*3.07+n)),y=1.29}else if(p==="drink"||p==="date")if(p==="date"&&n===(h===35?0:1)){const S=h===35?-1:1;d(22.105+S*.069,.979+.044*an(e*1.28)+.014*S,1.912+.024*an(e*.94)),y=.951}else if(h>=104)v(-.208,.692,-.348-.057*c),y=.889;else return a;else return a;const{upper:k,fore:M}=t.shape,z=i.clone().sub(g);return z.length()>k+M&&i.copy(g).add(z.setLength(k+M)),l.copy(Dt(g,i,Uo(m*.743,-1,.41),k,M)),y}const{sin:ot,cos:Cn,exp:cf,pow:ua,abs:m0,max:b0,min:H0,sqrt:ai}=Math,ke=(t,e)=>cf(-(t*t)/(e*e)),q0=[[-3,1,-46,-38],[0,22,-66,-15],[5,33,-74,-1],[14,47,-79,20],[27,57,-78,38],[44,64,-80,61],[66,69,-79,85],[84,73,-81,99],[105,74,-79,104],[122,74,-85,104],[148,76,-84,98],[165,73,-80,90],[181,66,-73,76],[198,46,-55,58],[210,23,-30,40],[215,1,4,7]];function da(t){let e=0;for(;e<q0.length-2&&t>q0[e+1][0];)e++;const n=q0[e],u=q0[e+1],b=(t-n[0])/(u[0]-n[0]);return[1,2,3].map(g=>{const l=q0[b0(0,e-1)],i=q0[H0(e+2,q0.length-1)],a=(u[g]-l[g])/(u[0]-l[0]),h=(i[g]-n[g])/(i[0]-n[0]);return(1-b)*(1-b)*((1+2*b)*n[g]+b*(u[0]-n[0])*a)+b*b*((3-2*b)*u[g]+(b-1)*(u[0]-n[0])*h)})}function ha(t,e){const n=m0(t),u=ke(n-31,18),b=n-30.6,g=b0(0,1-(b/16)**2),l=e-109.6-.075*b;return 8.4*u*ke(e-109,13)-5.3*u*ke(e-108,6)-3.3*u*ke(e-126,8)-1.95*ke(b,10)*ke(l,6.5)-1.13*g*ke(l-5.6*g,2.5)-.93*g*ke(l+6.8*g,2.8)+1.01*g*ke(l-8.4*g-1.7,2.1)+.87*ke(n-20+.33*(e-52),4.25)*ke(e-52,12)-5.55*ke(n-39,24)*ke(e-86,21)-1.85*ke(n-33,21)*ke(e-65,24)+tr(n,e,.973,.99)+1.15*ke(n,3.4)*ke(e-55,6)-5.1*ke(n,23)*ke(e-46,16)-3.7*ke(n-5,14)*ke(e-45,4)-4.6*ke(n,17)*ke(e-35,5)+1.55*ke(n,16)*ke(e-40,1.7)+2.2*ke(n,16)*ke(e-26,5)-2.8*ke(n,21)*ke(e-15,10)+2.4*ke(n-24,6)*ke(e-40,6)}function lf(t){const{position:e}=t.attributes,n=[];for(let u=0;u<e.count;u++){const b=m0(e.getX(u)),g=e.getY(u),l=e.getZ(u),i=H0(1,b0(0,(-l-30)/26)),a=ke(g-39.8,8.9)*ke(b,19)*i,h=ke(g-83,17)*ke(b-43,20)*i,r=ke(g-116-.11*(b-31),4.7)*ke(b-34,14)*i,m=178-72*(b/76)**2,p=.51*ke(g-m,11)*H0(1,b0(0,(-l-12)/27)),o=1-.22*r-.16*ke(g-2,8)-p;n.push(o,o*(1-.355*a-.096*h),o*(1-.133*a-.047*h))}return t.setAttribute("color",new Ke(n,3))}function N0(t,e,n,u,b,g){const l=new Un(n.map(r=>new fe(...r))),i=l.getSpacedPoints(g),{normals:a,binormals:h}=l.computeFrenetFrames(g,!1);t.put(e,Ft(b,g,(r,m)=>{const p=Math.round(g*m),o=r*wn,w=u*(.025+.975*ot(m*U0)**.63);return i[p].clone().addScaledVector(a[p],w*Cn(o)).addScaledVector(h[p],.6*w*ot(o)).toArray()}))}function ff(t){const{put:e,set:n,cable:u,sphere:b,box:g,loft:l,r:i,high:a}=t;n("face",1),l("neck",[[350,75,73,4],[412,87,67,3],[437,79,60,6],[453,68,55,8],[472,57,53,10],[491,51,48,12],[514,49,48,13],[536,51,51,15],[556,53,55,15],[588,51,53,11]],0,a?46:24,(p,o,w)=>{const x=ke(m0(ot(w))-.46-.005*(o-469),.15)*ke(o-493,46);p[2]-=Cn(w)*4.5*x}),n("face",2),e("face",lf(Ft(a?192:112,a?142:96,(p,o)=>{const w=(p-.5)*wn,x=w-.36*ot(w)-.05*ot(2*w),c=-3+o*218,[s,f,v]=da(c),d=Cn(x),y=-ot(x)*(s-3.3*ke(c-32,25)-1.6*ke(c-126,20)+1.36*ke(c-67,15)-.94*ke(c-22,20)+.72*ot(x)*ke(c-53,29)),k=d>0?f*ua(d,.76)+ha(y,c)*d:v*-d,M=b0(0,H0(1,(.43-d)*2.4)),z=M*M*(3-2*M),S=.5-y/209,q=.961-c/209,F=(2.25-.04*y)*ke(m0(y)-23,10)*ke(c-40,11)*b0(0,d);return[y,c+F-3.4*ke(k+32,27)*ke(c+3,12),k,S*(1-z)+(.5-Math.sign(y)*.239)*z,1-b0(.04,H0(.953,q*(1-z)+.662*z))]})));for(const p of[-1,1]){const{rim:o,shape:w}=ar(p,!1),x=[],c=Ft(a?40:24,o.length-1,(s,f)=>{const v=-wn*s,d=Math.round(f*(o.length-1)),y=[];w(y,ot(v),Cn(v),d);const k=o[d][2];return x.push(k*.69,k*.59,k*.52),[y[0]*994,89+(y[1]*1e3-89)*.936,y[2]*1e3-2]});if(e("skin",c.setAttribute("color",new Ke(x,3))),b("copper",[p*83,70,-7.5],[2.58,2.58,2.58]),a){const s=p*30.6+1.73,f=111.5,[v,d]=da(f),y=ai(1-(s/v)**2),k=d*ua(y,.76)+ha(s,f)*y;b("glint",[s,f,k-.16],[.73,.55,.44],void 0,9),b("glint",[s-1.53,f+.42,k-.15-.5*p],[.29,.31,.29],void 0,7)}if(a)for(let s=0;s<28;s++){const f=s/27,v=p*(18+28*f),d=106.8+7.15*ot(U0*f)**.72+2.2*f,[y,k]=da(d),M=ai(1-(v/y)**2),z=k*ua(M,.76)+ha(v,d)*M;N0(t,"hair",[[v,d,z+.25],[v+p*f,d+.7,z-1.5],[v+p*f*2.2,d+2*i()+1.1,z-2.9]],.2,3,4)}}n("hair",2);function h(p,o,w=0){const x=Cn(p),c=ot(o*U0/2),s=90+88*b0(0,x)+51*H0(0,x)-14*ke(m0(p)-1.29,.24)-5*ke(p-.03,.15)+2.4*ot(7*p)+1.4*Cn(13*p)+.7*ot(31*p),f=s+(215-s)*c,[v,d,y]=da(f),k=(.8+5*H0(1,c*7)+w)*Cn(o*U0/2),M=-(v+k)*ot(p),z=(x>0?d*ua(x,.76)+ha(M,f)*x:y*-x)-k*x;return[M,f+(9+w)*c,z+c*c*6]}e("hair",Ft(a?108:72,24,(p,o)=>h((p-.5)*wn,o))),b("hair",[0,139,75],[64,70,49]),b("hair",[-4,175,114],[54,51,51],[.24,.06,-.28],32),b("web",[0,167,102],[54,21,40],[.7,0,0]);const r=a?272:107;for(let p=0;p<r;p++){const o=((p+.83*i())/r-.5)*wn,w=i()*9,x=i(),c=[];for(let s=0;s<=9;s++){const f=s/9,v=ot(f*U0),d=(.29+.13*ot(4*o)+.08*ot(o*12))*v*ke(o,1.32),y=h(o+d+.038*ot(5*f+14*o)*v,f*.89,v*(.8+x*5.1));y[2]+=f**3*(84+w),y[1]+=v*w-f**5*14,s||(y[1]-=i()*5),c.push(y)}N0(t,p%5?"hair":p%10?"silk":"strand",c,.64+i()*(a?1.64:2.34),a?5:4,a?22:12)}for(let p=0;p<(a?86:31);p++){const o=[],w=i()*wn,x=i()*wn,c=p%7===0;for(let s=0;s<=12;s++){const f=s*.49+x,v=w+s*.095,d=49+i()*6+(c?8:0);o.push([-4+Cn(f)*d,175+ot(f)*d*Cn(v),114+ot(f)*d*ot(v)])}N0(t,p%5?"hair":"silk",o,c?.51:1+2.5*i(),4,a?24:14)}for(const p of[-1,1]){for(let w=0;w<(a?46:20);w++){const x=i(),c=16*i(),s=9*i(),f=p*(69+x*4);N0(t,w%6?"hair":"silk",[[p*(44+x*6),181,-64+x*15],[p*(63+x*5),160,-53+x*20],[f,132,-39+x*19],[p*(75+x*3),104+c,-16+x*16],[p*(72+x*3),94+c,-10+x*32],[f,73+s,3+c]],.54+i()*1.25,4,a?16:9)}const o=[[[22,183,-78],[31,171,-88],[46,151,-82],[58,122,-72],[62,93,-65],[55,63,-68],[51,27,-62],[61,7,-55]],[[43,175,-67],[59,160,-70],[68,129,-60],[73,96,-46],[70,71,-43],[60,39,-58],[63,21,-52]],[[50,171,-65],[67,156,-49],[74,126,-35],[78,97,-25],[72,68,-22],[71,43,-30],[76,28,-38]],[[7,185,-77],[15,171,-91],[24,160,-91],[29,149,-89],[33,142,-84]]];for(let w=0;w<o.length;w++)for(let x=0;x<(w===3?p===1?0:3:a?10:5);x++){const c=(i()-.5)*5,s=(i()-.5)*47,f=3*i(),v=i()*wn,d=o[w].map(([y,k,M],z)=>{const S=z/(o[w].length-1),q=ot(7*S+v);return[p*(y+c+q*2.4+(p===1?10*ot(U0*S):0)),k+S*S*(s+(p===1&&w===0?34:0)),M-f+q*1.3]});N0(t,x%4?"hair":"strand",d,(.21+.61*i())*(w===3?.65:a?1:1.48),4,a?23:13)}}for(let p=0;p<26;p++){const o=(i()-.5)*120;N0(t,"hair",[[o*.7,153,92],[o,107,105-m0(o)*.31],[o,61,78-m0(o)*.21],[o*1.1,1+40*i(),64-m0(o)*.31]],.32+i()*1.5,4,10)}for(let p=0;p<(a?92:48);p++){const o=(p/(a?91:47)-.5)*2.44,w=p*541.49,x=.5+.5*ot(w),c=3+7*x,s=[];for(let f=0;f<6;f++){const v=f/5,d=(1-v)**3,y=h(o-(.066*ot(w)+.035)*d+.154*v+.014*Cn(5*v+w),.012+v*.201,1.27);y[1]-=c*d,y[2]-=(1.8+1.3*x)*d,s.push(y)}N0(t,p%5?"hair":"silk",s,.44+x*.43,3,a?11:7)}n("link",2);const m=-1;g("rubber",[m*75,67,11],[18,43,29],4,[.22,0,0]),g("alloy",[m*84,67,11],[4,39,24],1.8,[.22,0,0]),g("glass",[m*87,67,11],[4,36,22],1.8,[.22,0,0]),g("lamp",[m*89.2,67,9],[1,21,3],.4,[.22,0,0]);for(const p of[54,80])for(const o of[-5,5])b("copper",[m*89,p,11+o+(p-67)*.22],[1.15,1.35,1.35]);for(let p=0;p<5;p++)g("body",[m*89.5,61+2.5*p,15+p*.48],[1.3,1,5],.35);for(let p=0;p<2;p++){const o=m*(78+6*p);u(p?"body":"rubber",[[o,51,9],[o,33,11+p*5],[o*.9,-5,32+p*5],[o*.69,-58,29]],1.59,7),u("copper",[[o,45,9],[o,51,9]],2.26,8)}}const{sin:sn,cos:nn,abs:ja}=Math,vt=(t,e)=>Math.exp(-(t*t)/(e*e));function si(t,e){return(n,u,b)=>{const g=-sn(b)*t,l=nn(b),i=-u,a=e?vt(i-125,61):vt(i-242,96),h=e?vt(i-295,52):vt(i-90,56)+.9*vt(i-360,49),r=.12*i+g*2.7+l*sn(i*.016),m=h*(3.7*sn(r)+1.8*sn(1.63*r+2.6));if(n[0]+=t*(g*m+a*(e?3*g-2:4*g+3)),n[1]+=h*(g*5+sn(b*3+i*.033)*3),n[2]+=(e?9:-7)*a-l*m,e){const p=vt(i-(116-21*g),58);n[0]*=1+.051*p-.033*vt(i-22,32),n[2]+=2.6*p}else n[0]*=1-.153*vt(i-419,130),n[2]+=vt(i-80,67)*(6+Math.max(0,-l)*13)+l*vt(i-419,125)*5}}function pf(t,e,n){const u=nn(n),b=-e,g=vt(b-214,56)*(3.4*sn(.142*b+2.9*sn(n))+1.5*nn(7*n-.046*b));t[0]-=sn(n)*g,t[2]-=u*g+5*vt(b-172,62)}function uf(t){const{box:e,sphere:n,cable:u,set:b,loft:g,put:l,high:i}=t;b("shell",1);const a=[[20,144,103,7],[23,163,116,6],[45,154,111,6],[57,151,108,5],[68,146,104,4],[87,139,101,3],[108,133,96,2],[128,129,94,1],[140,132,97],[152,129,94],[167,133,99],[192,137,103],[216,146,111,-3],[242,153,119,-8],[269,159,126,-13],[293,160,125,-12],[316,158,118,-8],[343,154,110,-3],[365,159,101,2],[387,170,95,4],[409,165,89,5],[426,145,82,6],[446,107,74],[460,76,60]],h=(o,w,x)=>{const c=vt(w-115,65)*sn(4*x+w*.064);o[1]+=c*7,o[2]-=nn(x)*c*3.5,nn(x)>0&&(o[2]-=vt(w-278,59)*vt(ja(o[0])-72,53)*13),o[2]-=vt(w-129,68)*Math.max(0,-nn(x))*8};g("coat",a,2.25,i?48:28,h),g("web",[[401,93,84,6],[438,85,82,7],[448,69,66,7],[454,64,63,8],[458,70,65,9],[465,68,67,8],[471,61,62,10],[487,60,61,11],[491,59,60,10],[492,44,47,12]],1.7);for(let o=0;o<5;o++){const w=Array.from({length:25},(x,c)=>{const s=wn*c/24;return[-63*sn(s),466+o*5+3*sn(3*s+.52*o),10-63*nn(s)]});u(o===1?"rim":"rubber",w,1.65,5,48)}const r=(o,w,x=0)=>{const c=(o-.5)*wn;return[-(96+9*w+x)*sn(c),397+w*(107-39*nn(c)-10*nn(2*c))+sn(5*c)*3*w,9-(104+w*10+x)*nn(c)]};l("coat",Ft(64,10,r));for(const o of[.04,.84,.93,1])u(o===.84?"rim":o===.93?"orange":"rubber",Array.from({length:33},(w,x)=>r(x/32,o,1)),o===1?3.5:o===.93?1.25:1.9);function m(o){const w=a.filter(([x])=>x>=45&&x<=387).map(([x,c,s,f=0])=>{const v=-Math.asin(o/c),d=[o,x,f-(s+2)*nn(v)];return h(d,x,v),d});return o?w.push([o,397,-91]):w.push([0,400,-98],[0,424,-104],[0,455,-108]),w}const p=m(0);u("rubber",p,8),u("alloy",p.map(([o,w,x])=>[o,w,x-6]),2.5),e("alloy",[0,446,-113],[10,17,6],2),e("body",[0,425,-115],[12,32,3],1);for(const o of[-1,1]){b("shell",1);for(let c=0;c<2;c++)u(c?"rubber":"rim",m(o*(22+c*3)),1.55);if(i)for(let c=0;c<p.length-1;c++){const[s,f]=[1,2].map(v=>(p[c][v]+p[c+1][v])*.5);e("rim",[o*8,s,f-1.5],[1.3,6,2])}for(let c=0;c<3;c++)e("tape",[o*(51+c*7),320-c*2,-129+c*2],[4,14,2],0,[.44,o*-.24,-.38]);e("web",[o*73,113,-76],[74,86,20],8,[.09,-o*.45,-o*.15]),e("rubber",[o*75,144,-86],[76,19,7],3,[.14,-o*.45,-o*.15]),e("copper",[o*54,144,-101],[19,3,3],1,[0,-o*.45,-o*.15]),b("rig",1);const w=[[o*113,68,-53],[o*101,178,-74],[o*90,287,-132],[o*112,382,-81],[o*131,425,-42],[o*131,434,33],[o*116,355,94],[o*102,170,81],[o*119,76,63]];for(let c=-3;c<=3;c++)u(c===0?"rubber":"web",w.map(([s,f,v])=>[s+c*5.4,f,v]),5.2);for(const c of[-1,1])u("rim",w.map(([s,f,v])=>[s+c*18.8,f,v-3]),1.1);for(const[c,s,f]of[[297,-131,.23],[213,-96,-.4]]){const v=o*(c===297?91:99);e("body",[v,c,s],[47,43,16],4,[f,0,.1*o]),e("alloy",[v,c,s-7],[42,34,6],2,[f,0,.1*o]),e("rubber",[v,c,s-11],[32,23,5],1,[f,0,.1*o]),e("web",[v,c,s-15],[34,12,5],1,[f,0,.1*o])}for(let c=0;c<4;c++)e("tape",[o*115,384+6*c,-87+3*c],[26,2,1],0,[.5,0,-o*.27]);const x=o<0?9:12;b("shell",x),g("coat",[[-314,31,38],[-276,53,56],[-250,61,57],[-236,54,57],[-207,56,58],[-171,56,61],[-151,59,64],[-109,61,67],[-68,66,72],[-21,70,82],[15,65,71,0,-5*o],[43,44,52,0,-13*o],[55,22,30,0,-24*o],[58,0,0,0,-31*o]],2.5,i?36:22,pf),g("orange",[[-149,65,68],[-120,67,69],[-65,71,77],[-19,75,86],[12,70,76,0,-3*o],[31,60,64,0,-10*o],[42,49,57,0,-14*o],[52,37,43,0,-21*o],[59,20,25,0,-30*o],[62,2,6,0,-37*o]],2.2),u("web",[[o*99,437,-14],[o*126,442,-13],[o*152,435,-11],[o*180,421,-10]].map(([c,s,f])=>[c-o*165,s-387,f]),5);for(let c=0;c<3;c++)u("rim",[[o*53,-180-10*c,-17],[o*54,-193-10*c,3],[o*55,-196-12*c,26]],1.2,4);g("web",[[-188,63,68],[-145,67,72]],1.4),g("tape",[[-176,66,70],[-156,68,73]],1.4);for(const c of[-1,1])u("rubber",[[-o*4,54,c*16],[o*43,23,c*40],[o*59,-46,c*52],[o*56,-143,c*43]],2.1);e("rubber",[o*73,-68,0],[9,85,67],4),e("web",[o*77,-68,0],[6,77,59],2);for(let c=0;c<3;c++)e("tape",[o*81,-58+c*12,0],[1,7,33],0,[.31,0,0]);if(e("orange",[o*81,-87,0],[2,3,41]),b("shell",x+1),g("coat",[[-245,39,41],[-218,43,40],[-205,46,47],[-177,47,48],[-141,49,53],[-111,54,57],[-83,55,59],[-56,55,58],[-39,54,57],[-21,51,54],[4,49,52],[25,39,41],[34,27,29]],2.5),g("rubber",[[-247,43,44],[-212,49,48],[-201,50,51]],1.2),e("web",[o*52,-103,-3],[16,124,73],7,[.02,0,-o*.05]),o===-1){e("body",[-60,-113,-5],[16,80,51],6),e("glass",[-70,-113,-5],[6,71,44],2);for(let c=0;c<7;c++)e(c<3?"lamp":"rim",[-74,-136+c*7,-9+c],[1,2,10+2*c])}b("gloves",x+2),g("web",[[-35,31,41],[-13,35,42],[5,34,36],[22,31,34]],1),u("rim",[[o*20,-24,-26],[o*27,-35,-11],[o*28,-36,15],[o*19,-37,33]],1.6,5),g("rubber",[[-92,5,29,0,-o*3],[-84,14,40,-1],[-73,17,43],[-51,23,43],[-38,26,40,0,-o*3],[-23,25,36,0,-o*2],[-7,23,31]],.54,i?24:12),e("web",[o*20,-49,0],[13,44,63],6);for(let c=0;c<2;c++)e(c?"rim":"coat",[o*27,-45-c*6,0],[2,3,43],1,[.165,0,0]);for(let c=0;c<4;c++){const s=(c-1.5)*20,f=[73,79,73,62][c],v=[80,83,79,72][c],d=[9.74,9.91,9.53,8.6][c],y=.76+.165*c,k=(M,z,S)=>[-v-M*f,d*z,d*z*.94,s+(c-1.5)*1.6*M,o*(3+S*y)];if(g("rubber",[k(1.055,0,-29),k(1.026,.59,-27),k(.953,.93,-24),k(.793,.89,-16),k(.736,.96,-14),k(.56,.94,-7),k(.473,1.01,-5),k(.35,.96,-3),k(.13,1.02,0),k(-.16,1.095,1)],.14,i?10:7),n("coat",[o*15,-v+3,s],[8,13,d*.9],[0,0,.12*o],i?13:7),i)for(const M of[.194,.241,.288]){const z=-v-M*f;u("web",[[o*8,z,s-6],[o*12,z,s],[o*8,z,s+6]],.82,4,5)}}g("web",[[-104,0,0,-35,-o*30],[-101,7,7,-36,-o*30],[-94,10,10,-38,-o*30],[-77,12,12,-44,-o*29],[-66,12,12,-43,-o*27],[-53,14,15,-36,-o*22],[-37,15,16,-27,-o*16],[-16,10,10,-17,-o*8]],.3,i?15:9)}b("rig",1),e("web",[0,264,-148],[180,27,13],5),e("body",[15,264,-158],[62,35,17],4);for(const o of[-6,4,32,37])e("alloy",[o,264,-166],[3,21,3]);e("orange",[17,264,-168],[13,21,4],1);for(let o=0;o<6;o++)e("rim",[54+o*5,264,-156],[1,20,2]);b("pack",1),e("web",[0,255,112],[241,317,93],25),e("rubber",[0,258,159],[213,300,63],19),e("body",[0,266,189],[181,264,32],13),e("coat",[0,268,205],[164,245,14],5);for(const o of[-1,1]){e("alloy",[o*94,258,196],[10,239,15],4),e("web",[o*120,232,132],[46,151,74],10);for(let w=0;w<4;w++)e("rubber",[o*124,197+21*w,164],[41,11,11],3);for(let w=0;w<5;w++)n("alloy",[o*75,162+50*w,213],[3,3,3],[],9)}for(let o=0;o<9;o++)e("rubber",[0,164+o*10,214],[128,7,8],2),e("rim",[0,166+o*10,218],[121,1.5,3]);e("orange",[0,313,214],[131,93,9],3);for(const o of[14,28,39])e("web",[o,284,219.5],[3,18,2]);for(const o of[276,292])e("web",[21,o,219.5],[14,3,2]);for(let o=0;o<12;o++)e("alloy",[-44+8*o,334,228],[1,3,2]);e("rubber",[0,322,222],[116,49,10],4);for(let o=0;o<12;o++)e(o<7?"lamp":"body",[-44+8*o,321,228],[5,14,4]);for(let o=0;o<3;o++)e("tape",[-44+16*o,284,220],[9,18,2],0,[0,0,-.42]);for(let o=0;o<2;o++){const w=o*31+20;u("alloy",[[w,399,164],[w,423,164]],11,10),u(o?"red":"rubber",[[w,424,164],[w+13,468,150],[121+o*8,419,81],[149,419-o*7,57],[149,415,-48],[140,372,-83]],5,8);for(let x=0;x<4;x++)u("body",[[w,424+x*4,164],[w,426+x*4,164]],7,7)}u("rubber",[[-69,398,152],[-69,526,154]],5,8),u("body",[[-69,514,154],[-69,565,154]],3,8),u("copper",[[-69,552,154],[-69,557,154]],4,9)}function df(t){const{box:e,sphere:n,cable:u,set:b,loft:g,high:l}=t;b("pants",0),g("cloth",[[-103,53,55,11],[-95,99,78,13],[-85,149,105,13],[-73,174,119,14],[-56,183,126,14],[-37,184,128,13],[-12,181,127,11],[14,174,122,9],[37,165,117,7],[57,154,109,6],[70,140,99,5]],1.33,l?56:30,(i,a,h)=>{const r=Math.max(0,-nn(h));i[2]+=r*vt(a+53,62)*(vt(ja(i[0])-84,56)*13-vt(i[0],18)*8),i[1]-=r*vt(a+83,39)*vt(ja(i[0])-86,52)*24}),g("web",[[12,176,124,8],[15,179,126,8],[48,163,118,6],[52,159,114,6]]),e("rubber",[0,32,-117],[63,36,12],4),e("alloy",[0,32,-125],[47,25,6],3),e("body",[0,32,-129],[34,14,4],2),e("orange",[0,32,-132],[21,4,3],1),u("web",[[0,-89,-88],[0,-66,-107],[0,-42,-115],[0,12,-117]],2.1,5);for(const i of[-1,1]){e("cloth",[i*75,33,-102],[13,49,8],2,[.12,-i*.4,0]),u("rim",[[i*53,12,-112],[i*109,-8,-93],[i*159,-32,-53]],1.45);const a=[[i*34,-10,138],[i*71,-8,138],[i*103,-12,127],[i*123,-19,114]];u("web",a,5.4),u("rim",a.map(([h,r,m])=>[h,r+4,m+3]),1.1)}for(const i of[-1,1]){const a=i===-1?3:6;b("pants",a),g("cloth",[[-471,46,52],[-445,60,65],[-422,61,67],[-401,64,71],[-372,68,74],[-347,66,73],[-307,71,78],[-244,73,84],[-182,79,94],[-138,86,101],[-112,90,108],[-81,91,114],[-54,90,114],[-27,84,102],[0,71,85],[27,51,64]],1.74,l?40:24,si(i,!1));for(const h of[-1,1])u("web",[[i*82,-103,29*h],[i*79,-206,29*h],[i*64,-305,29*h],[i*55,-367,21*h]],1.8,5);e("cloth",[i*98,-197,9],[25,126,106],10);for(let h=0;h<2;h++)e("web",[i*112,-174,37-53*h],[9,53,15],3),e("alloy",[i*117,-191,37-53*h],[5,12,12],2);e("web",[i*80,-181,9],[40,155,114],13,[.05,0,.03]),e("rubber",[i*101,-131,10],[12,50,113],5);for(const h of[-23,39])e("rim",[i*106,-149,h],[7,16,17],2);u("web",[[i*42,-36,-88],[i*60,-187,-64],[i*47,-345,-59]],2),b("pants",a+1),g("cloth",[[-414,44,43],[-332,47,55],[-306,51,59],[-283,53,61],[-256,51,61],[-209,54,62],[-164,61,68],[-105,64,69],[-68,62,66],[-37,57,63],[0,61,64],[26,52,46]],2.4,l?40:24,si(i,!0));for(const h of[-92,-232]){const r=h===-92?69:58;g("web",[[h-12,r,r+4,6],[h-9,r+2,r+6,6],[h+9,r+2,r+6,6],[h+12,r,r+4,6]]),e("body",[i*(r+2),h,14],[9,24,41],4),e("rim",[i*(r+7),h,7],[4,16,15],1)}u("rim",[[i*44,-138,-44],[i*42,-203,-39],[i*40,-249,-40],[i*44,-300,-38]],2),e("web",[0,-19,-55],[108,126,43],21),e("body",[0,-16,-75],[89,92,18],8);for(let h=-2;h<=2;h++)e("rubber",[0,-17+15*h,-85],[72-9*ja(h),6,6],2);b("boots",a+2),g("rubber",[[-84,60,144,-64],[-73,67,146,-64],[-51,66,147,-64],[-33,65,138,-59],[-11,57,121,-47],[16,54,87,-20],[47,57,69,-3],[103,61,75,0],[116,60,68],[119,34,51]]),g("web",[[-54,67,147,-65],[-32,65,139,-60],[-12,60,124,-49],[24,54,81,-10],[87,62,77],[100,64,77]],1.3),g("rubber",[[-65,54,59,-146],[-59,61,68,-146],[-45,62,70,-145],[-34,59,66,-145],[-24,55,60,-142],[-18,51,56,-138],[-13,45,49,-129],[-10,34,37,-121],[-8,18,16,-113]],.8,l?36:20,(h,r,m)=>{h[0]-=i*3.5*nn(m),h[1]+=Math.max(0,(-h[2]-162)*.104)});for(const h of[-1,1])u("rim",[[h*41,-13,-86],[h*47,-22,-126],[h*49,-27,-167],[h*31,-29,-197],[0,-29,-205]],1.45,5),u("web",[[h*38,8,-95],[h*54,-21,-99],[h*64,-38,-72],[h*56,-35,12],[h*56,25,26]],3.2,5);u("web",[[0,86,69],[0,127,78],[0,138,60],[0,110,52]],6.5,6);for(let h=0;h<11;h++)e("rubber",[0,-86,-187+24*h],[h===0||h===10?78:105,11,15],3,[0,.04*i,0]);for(let h=0;h<6;h++){const r=2+h*15,m=-105+Math.min(42,11*h);for(const p of[-1,1])n("alloy",[p*33,r,m],[5,5,5],[],10),u("rubber",[[p*33,r,m],[0,r+6,m-21],[-p*33,r+9,m+5]],3.2)}}}function v1(t,e){const n=new fe,u=new fe;for(const b of t.children){if(b.userData.finish!=="cloth")continue;const{position:g,normal:l}=b.geometry.attributes;for(let i=0;i<g.count;i++){const a=g.getX(i)+e,h=g.getY(i),r=g.getZ(i)-.01;if(h<-.132||h>.015)continue;const m=.78*a0.smoothstep(Math.abs(r),.046,.094)*(1-a0.smoothstep(Math.abs(h+.046),.036,.081));n.set(.5*a,.44*(h+.028),r).normalize(),u.fromBufferAttribute(l,i).lerp(n,m).normalize(),l.setXYZ(i,u.x,u.y,u.z)}}}async function hf(t=1,e=!1,n=!1){const u=await new zi().loadAsync("./cover/skin.webp");u.colorSpace=H1,u.anisotropy=8;const b=Dl(Bl(u),t,e);ff(b),uf(b),df(b),n&&(m2(b),v2(b));const g=b.finish(),l=g.bones;v1(l[0],0),v1(l[3],-lt.hip),v1(l[6],lt.hip);for(const r of[0,3]){for(const m of l[4+r].children)m.geometry.scale(.88,1,.915);for(const m of l[5+r].children)m.geometry.scale(.86,1,1);for(const m of l[9+r].children)m.geometry.scale(.835,1,.864);for(const m of l[10+r].children)m.geometry.scale(.862,1,.888);for(const m of l[11+r].children)m.userData.part==="gloves"&&m.geometry.scale(.96,1,.96)}const i=(...r)=>new fe(...r),a=i(0,-1,0);function h(r,m,p,o){const w=p.clone().sub(m);l[r].position.copy(m),l[r].scale.y=w.length()/o,l[r].quaternion.setFromUnitVectors(a,w.normalize())}l[0].position.y=l[1].position.y=lt.pelvis,l[2].position.set(0,lt.pelvis+lt.chin,-.009);for(const r of[-1,1]){const m=r<0?0:3,p=i(r*lt.hip,lt.pelvis,0),o=i(r*lt.stance,.0915,-.009+r*.015),w=Dt(p,o,i(r*.1,0,-1),lt.thigh,lt.shin);h(m+3,p,w,Vt.thigh),h(m+4,w,o,Vt.shin),l[m+5].position.copy(o),l[m+5].rotation.y=-r*.1;const x=i(r*lt.shoulder,lt.pelvis+lt.clavicle,-.007),c=x.clone().add(i(r*.062,-Math.sqrt(lt.upper**2-.062**2-.027**2),.027)),s=c.clone().add(i(r*.014,-Math.sqrt(lt.fore**2-.014**2-.069**2),-.069));h(m+9,x,c,Vt.upper),h(m+10,c,s,Vt.fore),l[m+11].position.copy(s),l[m+11].rotation.set(.18,-r*.1,.035*r)}return g.root.updateMatrixWorld(!0),g}async function mf({mesh:t,mat:e}){const{root:n,materials:u}=await hf(0,!0,!0),b=[[],[],[],[],[]];n.traverse(i=>{var y;if(!i.isMesh)return;const a=i.geometry,h=i.parent.userData.joint,r=a.attributes.position.count,m=i.material,{finish:p,part:o}=i.userData,w=p==="face"?1:m.map===u.orange.map?3:m.map?2:p==="lamp"?4:0,x=o==="support"||o==="pinch",c=x?o==="support"?19:20:p==="hair"||p==="silk"||p==="strand"?3:p==="skin"||p==="nail"||o==="face"&&p!=="copper"?2:m.metalness>0||p==="lamp"?4:1,s=new Float32Array(r*3),f=new Uint8Array(r*2),v=new Uint8Array(r).fill(w);for(let k=0;k<r;k++)if(m.color.toArray(s,k*3),f[k*2]=h,f[k*2+1]=c,x){const M=((y=a.attributes.color)==null?void 0:y.getX(k))??1;s[3*k]*=.69*M,s[3*k+1]*=.536*M,s[3*k+2]*=.455*M}else if((p==="skin"||p==="nail")&&(o==="hands"||o==="jersey")){const M=-a.attributes.position.getY(k),z=o==="hands"?a0.smoothstep(M,.018,.115):0,S=Math.abs(a.attributes.normal.getZ(k)),q=z*a0.smoothstep(S,.48,.96),F=z*Math.max(0,1-200*Math.min(Math.abs(M-.086),Math.abs(M-.108))),P=p==="nail"?1:.94-.3*q-.14*F;s[3*k]*=P*(.74-.04*z),s[3*k+1]*=P*(.67-.107*z),s[3*k+2]*=P*(.62-.095*z)}if(a.attributes.color){if(!x)for(let k=0;k<s.length;k++)s[k]*=a.attributes.color.array[k];a.deleteAttribute("color")}a.setAttribute("reflectance",new it(s,3)),a.setAttribute("jointKind",new it(f,2)),a.setAttribute("paintId",new it(v,1)),b[o==="gloves"?0:o==="shell"||o==="rig"||o==="pack"?1:o==="hands"||x?3:o==="jersey"?4:2].push(a)});const g=b.flat(),l=Ko(g);if(!l)throw Error("Incompatible character streams");return l.userData.wardrobe=h2(b),l.setDrawRange(...l.userData.wardrobe.street),t.geometry=l,t.frustumCulled=!1,g.forEach(i=>i.dispose()),e.uniforms.fit.value.set(1,1,1),e.uniforms.complexion.value.set(1,1,1),Object.assign(e.uniforms,{skinPlate:{value:u.face.map},weaveMap:{value:u.coat.map},wearMap:{value:u.orange.map}}),e.defines.LAN_HERO=1,e.side=On,e.needsUpdate=!0,l.index.count/3}const xe=(...t)=>new fe(...t),K1=()=>new $e,Q1=xe(0,-1,0),Oa=()=>new Qt,{sin:ae,cos:ge,PI:mt}=Math,Ue=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),ii={1:[1.015,.948,1.02],7:[.897,.924,.872],19:[.945,1.085,.871],21:[1.04,1.103,1.071],22:[1.055,.976,1.07],23:[.975,1.045,.987],25:[1.025,1.126,1.064],26:[1.015,1.084,1.029],27:[1.03,1.132,1.045],31:[.958,1.114,.902],33:[1.004,1.091,.981],34:[1.032,.957,1.029]},sr=new Set([2,4,5,22,23,26,27,30,32,33,34,35,36,39,40,41,43,45]),J1=[["21494b","263340","e2af42","b36d45","21191b"],["706748","342f2d","d8d5ad","a26240","171419"],["8d3932","282f3b","f9c96d","c07c59","1b1514"],["302c46","1f2429","3cd7d9","b57149","17212c"],["6b2346","201f32","5be1bd","ca8a67","2d1529"],["262637","2e333b","f85b86","a96343","201b25"],["bc8148","262928","ffe674","b66b44","191418"],["5f7283","2d302b","eff7e7","ad6b4c","251a19"],["18594a","453736","e6c08b","d08761","241716"]],La={102:["a03d3b","2a3039","f5bb6b","c97d56","271619"],103:["eab54c","374f62","b33c39","da9565","231716"],104:["426d75","242f35","bad5c4","ab6949","30231f"],105:["715771","36424d","e3be95","b67959","9e9588"],35:["4d6768","243139","ffcd98","ca8a67","291c25"],36:["913f44","232936","c9e2d8","b57149","171719"],86:["683c4d","1c2931","f1949a","bb7255","1a0d11"],87:["2c514d","1b2425","6de6c7","be7648","1b1916"],88:["1e2429","1b1e28","d93729","cc865c","271c18"],89:["78503a","343534","fcbd49","bd784d","241718"],90:["305663","233441","97ffdb","d99871","171315"],91:["323643","272329","f12828","9c5f47","1c1316"],93:["27252b","291c1b","ff69a6","b67c5d","5b112f"],1:J1[1],60:["595a7b","292e3e","f6dda3","b76843","281821"],61:["376156","222635","c7e8df","a46646","241817"],62:["a5493b","452834","e8ab65","c68757","231718"],63:["7a664d","212b32","e8bd72","9b6041","161419"],80:["334065","202d43","d0aa61","ad7758","282023"],81:["934738","342839","decab5","9e6046","211e1d"],82:["d9c794","634549","4c7989","c27b56","2a1919"],83:["1b5667","233543","ffe9a9","955638","181420"],84:["926031","34363a","d8f5ef","995739","282220"],85:["234460","242839","cef1d1","b3704a","26191d"],55:["d3d7bf","32454e","619b88","b17456","373735"],56:["4d746c","2f373c","d6a862","af6644","261619"],57:["44568b","232a32","8ed1cc","ba7955","191715"],41:["416067","31303b","e6ce91","aa6648","201716"],42:["77634d","2b302e","e08d3b","986145","2d201d"],43:["692838","32232e","d8a956","bd7959","21191a"],44:["276378","243445","c5dfa6","a06443","1a1513"],45:["9a482b","402e23","d8bd7c","aa6741","261e1c"],46:["3b5746","333130","d09743","ab6c45","261d1c"],19:["87aca2","759b99","eed6b4","c89070","655c56"],20:["97bac3","232737","f8f1e4","b17352","211d19"],21:["3e5662","283445","fbc85d","a96948","777168"],22:["ce6b2b","26344c","eeeac8","b67d57","211a17"],23:["398481","1e494a","e7f9ec","ca8765","312522"],24:["785143","373639","e6b572","c47d55","221a19"],25:["e28433","343843","f4e6b9","b0805c","3e3530"],26:["303b40","394248","dd5448","a56545","221d17"],27:["324a53","243138","bfa382","955637","453b32"],28:["667a71","293533","f7ce80","bc8256","28201a"],29:["7d3831","423d3a","f7b141","ac6a43","191714"],30:["2e5356","293337","ec6856","ba805b","2e1d19"],31:["663f67","331f2b","fccf8a","c38864","958779"],32:["b0d6d3","609591","d9faef","d69667","241b17"],33:["8f2d31","35302d","ffdca7","b97450","231b17"]},ir=new Set(["check","array","credit"]);function ri(t,e,n=!1,u=!1){const b=!!_0(e).seat,g=e>=60&&e<=73,l=e>=102||g||e>=74&&e<=82||[4,11,13,14,16,18,20,31,35,36,37,38,39,40].includes(e),i=[19,21,27,31,105].includes(e),a=e===19,h=e===33,r=e===23||e===32||e===55,m=l||r||a||h||[20,24,28,31].includes(e),[p,o,w,x,c]=La[e]||J1[t],s=e===55?!1:t%2===0,f=e===23||e===57||e<19&&[0,2,3,5,6,8].includes(t),v=e&&e!==103&&e!==7?F3(nr(e,s)):x,d="392b24",y="1d1e22",k="c09462",M="11141b",z=[],S=[],q=[],F=[];let P=0;function L(_,G){return G!==1&&G!==13?G:G+(_===p?32:_===o?64:_===w?96:0)}function T(_,G,Y,$=3){if(n)return;$=L(_,$);const te=5,le=new tt($>=32?16777215:"#"+_),oe=z.length/3;let J=xe(1,0,0);for(let Q=0;Q<G.length;Q++){const re=xe(...G[Q]),se=xe(...G[Math.min(G.length-1,Q+1)]).sub(xe(...G[Math.max(0,Q-1)])).normalize();Math.abs(se.dot(J))>.99&&J.set(0,0,1);const ie=xe().crossVectors(se,J).normalize();J.crossVectors(ie,se).normalize();for(let ne=0;ne<te;ne++){const me=ne*2*mt/te,ve=Y[Q],be=re.clone().addScaledVector(J,ge(me)*ve).addScaledVector(ie,ae(me)*ve*.84);V(be.x,be.y,be.z,le,$,.85+.12*ge(me));const Se=oe+Q*te+ne,je=oe+Q*te+(ne+1)%te;Q&&S.push(Se-te,je-te,Se,je-te,je,Se)}}}function V(_,G,Y,$,te,le=1){z.push(_,G,Y),q.push($.r*le,$.g*le,$.b*le),F.push(P,te)}function A(_,G,Y=1,$=12,te=null,le=!0,oe=null){n&&($=Math.min($,Y===18?22:P===2?12:9)),Y=L(_,Y);const J=new tt(Y>=32?16777215:"#"+_),Q=z.length/3;for(let se=0;se<G.length;se++){let[ie,ne,me,ve=0,be=0,Se=1]=G[se];for(let je=0;je<$;je++){const Pe=je/$*mt*2,Ge=ae(Pe),_e=ge(Pe),Qe=[be+Ge*ne,ie,ve-_e*me];te&&te(Qe,Ge,_e,se),V(...Qe,J,Y,oe?Se*oe(ie,Ge,_e):Se);let Xe=Q+se*$+je,Fe=Q+se*$+(je+1)%$;se&&S.push(Xe-$,Xe,Fe,Fe,Fe-$,Xe-$)}}if(!le)return;const re=Q+$*(G.length-1);for(let se=1;se<$-1;se++)S.push(Q,Q+se,Q+se+1,re,re+se+1,re+se)}function I(_,G,Y,$,te,le,oe,J=1,Q=10,re=6){if(n){if(Math.max(te,le,oe)<.017)return;re=Math.min(4,re),Q=Math.min(7,Q)}const se=[];for(let ie=0;ie<=re;ie++){let ne=mt*(ie/re-.5);se.push([Y+le*ae(ne),te*ge(ne),oe*ge(ne),$,G,.89+.11*ae(ne)])}A(_,se,J,Q)}function N(_,G,Y){Y=L(_,Y);const $=new tt(Y>=32?16777215:"#"+_),te=G.attributes.position,le=G.index.array,oe=z.length/3;for(let J=0;J<te.count;J++)V(te.getX(J),te.getY(J),te.getZ(J),$,Y);for(let J of le)S.push(oe+J);G.dispose()}function E(_,G,Y,$,te,le,oe,J=1,Q=0,re=0,se=0){n&&Math.min(te,le,oe)<.012||N(_,new St(te,le,oe).rotateX(Q).rotateY(re).rotateZ(se).translate(G,Y,$),J)}function D(_,G,Y,$,te=1,le=6){if(n&&$<.007&&te!==16&&te!==8)return;let oe=xe(...Y).sub(xe(...G)),J=xe(...G).lerp(xe(...Y),.5);oe.lengthSq()<1e-9||N(_,new st($,$,oe.length(),n?4:le,1,!0).applyQuaternion(Oa().setFromUnitVectors(Q1,oe.normalize())).translate(...J),te)}function U(_,G,Y,$=1){for(let te=1;te<G.length;te++)D(_,G[te-1],G[te],Y,$)}if(u){P=2;const _=e===0?"ef9824":{17:"b84224",18:"f0b542",39:"a5d2cf",40:"365965"}[e]||w;A(_,[[.111,.118,.135,.013],[.152,.125,.143,.01],[.195,.114,.132,.012],[.229,.089,.107,.014],[.252,.056,.065,.016],[.26,.012,.015,.017]],4,28,(Y,$,te,le)=>{le<3&&(Y[1]-=(1-le*.33)*(.068-.091*Math.max(0,te)))});const G=(Y,$,te)=>{Y[1]+=.091*Math.max(0,te)};A(M,[[.036,.116,.137,.012],[.049,.121,.139,.012]],4,28,G),A("fce19e",[[.054,.122,.14,.012],[.062,.123,.141,.012]],5,28,G),A("172837",[[.073,.105,.127,-.006],[.094,.115,.139,-.007],[.141,.116,.14,-.008]],4,28,(Y,$,te)=>{te<0&&(Y[2]=.004)}),I(M,0,.151,-.113,.115,.01,.061,4,26,6);for(const Y of[-1,1])I(M,Y*.118,.103,.002,.012,.027,.028,4),I(k,Y*.126,.103,.002,.009,.018,.018,5),D(M,[Y*.094,.071,0],[Y*.071,-.014,-.042],.009,4),D("ffe7be",[Y*.038,.115,.147],[Y*.016,.115,.153],.008,5);if(E(M,0,.117,.155,.104,.033,.015,4),E("ff3514",0,.117,.164,.08,.013,.013,6),!e){for(const Y of[-1,1])P=Y<0?11:14,_s(Y,!1,29,{ell:I,line:D});return ee()}P=0}const B=e===7||e===103,C=s&&!B,W=C?.13:B?.142:.149,H=C?.151:B?.149:.17;A(o,[[-.107,.061,.064,.008],[-.094,.132,.096,.014],[-.067,.17,.119,.014],[-.034,.176,.124,.011],[.008,.171,.121,.007],[.036,.16,.109],[.095,.14,.094]],1,18,(_,G,Y)=>{const $=Math.exp(-(((_[1]+.049)/.053)**2));_[0]+=G*(C?.004:.001)*$,Y<0&&(_[2]-=Y*$*(.004+.009*Math.sin(2.8*G)**2))}),P=1;const R=l&&!r&&(t===4||t===5||t===7||t===8),Z=l&&!R||r,j={pos:z,idx:S,point:V,panel:L,form:A,ribbon:T,ell:I,box:E},O=z.length,X=(_,G,Y)=>{const $=Ue((_[1]-.385)/.085);_[1]-=(.006+.015*Y+.001*G)*$*$*(3-2*$),_[2]-=.003*Y*Y*$};A(p,[[m?-.021:.021,m?.181:.159,m?.135:.109,.007,0,.66],[m?-.012:.028,m?.183:.161,m?.137:.112,.008],[m?.003:.035,m?.181:.162,m?.133:.112,.007],[m?.019:.042,m?.176:.161,m?.127:.113],[.049,.16,.114],[.059,.159,.115,0,0,.76],[.072,.16,.116],[.086,W+.016,.108],[.102,W+.009,.108],[.113,W+.004,.106,0,0,.81],[.128,W+.008,.108],[.151,W,.105],[.166,W,.105],[.185,W+.007,.111],[.211,W+.012,.11],[.242,H-.005,.116,-.003],[.272,H+.003,.12,-.006],[.302,H+.008,.125,-.008],[.328,H+.009,.127,-.005],[.358,H+.012,.117],[.382,H+.017,.107],[.399,H+.016,.102],[.413,H+.01,.098],[.428,H+.006,.091],[.44,H-.011,.087],[.457,.121,.077],[.472,.089,.069],[.479,.071,.061]],1,32,(_,G,Y,$)=>{if((R||Z)&&_[1]>.385){X(_,G,Y);return}const te=(_[1]-.168)/.147,le=Math.exp(-te*te),oe=ae(10*G+1.1*Y+_[1]*32)*.004+ge(18*G-8*Y+_[1]*21)*.002,Q=Math.exp(-(((_[1]-.125)/.079)**2))*.005*ae(125*_[1]+6*G+3*Y+ae(43*_[1]));if(_[0]+=G*Q,_[2]-=Y*Q,m){const se=1-Ue((_[1]-.015)/.105);_[0]*=1+.056*se,_[2]-=Y*se*(.012+.023*G*G)}_[1]+=le*(.008*G*ae($*.887)+.006*ae(G*5+$*.45)),_[2]-=Y*(oe+.0025*ae($*2.36))*le,_[0]+=G*oe*.48;const re=Math.exp(-(((_[1]-.315)/.079)**2))*Math.abs(G)**4;_[2]+=re*(.007+.003*ge(155*_[1]+4*G)),_[0]-=re*G*(.014+.004*ae(113*_[1]-3*G)),C&&(_[2]+=.009*Y*Math.exp(-(((_[1]-.147)/.075)**2)),Y>0&&(_[2]-=.015*Math.exp(-(((_[1]-.284)/.055)**2+((Math.abs(_[0])-.067)/.052)**2))))}),m||A(y,[[.014,.182,.13,.005],[.057,.17,.123,.003]],4,20),R?(A(w,[[.46,.112,.074,0,0,.59],[.463,.112,.078,0,0,.9],[.466,.107,.077],[.47,.098,.075],[.475,.088,.071],[.479,.077,.067],[.48,.069,.062,0,0,.72],[.476,.062,.057,0,0,.52]],1,32,X,!1),n||A(p,[[.464,.111,.078],[.4655,.1085,.0778]],1,32,X,!1)):Z?p3(j,O,{coat:p,trim:w,fitted:C,neckline:X,far:n}):(A(p,[[.422,.101,.086],[.47,.094,.081],[.495,.085,.078],[.495,.063,.055],[.491,.049,.041]],1,20,null,!1),A(w,[[.481,.091,.081],[.488,.089,.08]],1,20,null,!1)),m||E(k,0,.044,-.121,.068,.042,.011,5),!a&&!l&&!r&&d3(j,O,{coat:p,trim:w,trouser:o,pack:t===1||!t,far:n});for(const _ of[-1,1])m||(E(d,_*.15,.025,.013,.067,.104,.091,4),E(k,_*.15,.027,-.035,.033,.015,.013,5));if(!t||t===1){const _=(G,Y,$,te,le,oe)=>{const J=[[-1,.69],[-.955,.861],[-.83,.95],[-.56,.99],[.04,1],[.47,.99],[.743,.976],[.911,.91],[.976,.76],[1,.54]];A(G,J.map(([Q,re])=>[$+Q*le,te*re,oe*re,Y,0,.84+.16*Q]),1,28,(Q,re,se,ie)=>{Q[0]=te*J[ie][1]*Math.sign(re)*Math.pow(Math.abs(re),.46),Q[2]=Y-oe*J[ie][1]*Math.sign(se)*Math.pow(Math.abs(se),.53),Q[1]+=.004*ae(re*4+ie)+.002*se})};_("343229",.153,.219,.144,.19,.084),_("57442f",.221,.196,.122,.119,.055),_(p,.219,.335,.138,.049,.048);for(const G of[-1,1])U("2b2520",[[G*.094,.082,.24],[G*.118,.113,.245],[G*.119,.272,.249],[G*.099,.309,.242]],.004,4),U("88745a",[[G*.096,.034,.196],[G*.134,.073,.195],[G*.144,.272,.188],[G*.136,.375,.19],[G*.095,.401,.184]],.0032,1),E("231e1b",G*.073,.31,.267,.022,.057,.014,4),E("997b52",G*.073,.287,.274,.024,.016,.008,5);for(let G of[-1,1])U(y,[[G*.1,.27,.181],[G*.106,.392,.134],[G*.125,.45,.024],[G*.113,.438,-.021]],.013,4),E(k,G*.103,.266,.264,.033,.034,.012,5),E(y,G*.103,.176,.264,.022,.142,.01,4);E(M,0,.209,.278,.149,.077,.009,4);for(let G=0;G<3;G++)E(G===0?w:"72e1cb",-.029+G*.032,.218,.286,.017,.039-G*.009,.008,6);for(let G=0;G<7;G++)E("807765",-.041+G*.014,.129,.274,.006,.017,.006,5);D(M,[.119,.39,.161],[.13,.55,.18],.004,4)}if(m&&(t===2||t===8)&&!a&&!h&&!r&&!R){const _=b?-.028:e===18?-.057:-.084,G=(Y,$,te)=>{Y[2]-=te*(.013+.029*$*$)+.003*ge(17*$),Y[1]+=.009*$+.018*Math.abs($)**7};A(p,[[_,.192,.149,.009],[_+.026,.189,.143,.008],[-.018,.179,.136],[.03,.167,.123]],1,28,G),A(w,[[_+.006,.193,.152,.008],[_+.012,.193,.151,.008]],1,28,G)}if((t===4||t===6)&&e<19&&(U("432819",[[-.146,.09,-.08],[-.024,.248,-.14],[.054,.336,-.138],[.125,.434,-.074],[.121,.452,.022],[-.11,.084,.097]],.014,4),E("3e2c23",-.16,.058,-.058,.132,.147,.078,4,0,.48,-.16),E(k,-.182,.061,-.096,.04,.032,.014,5)),t===0){for(let _ of[-1,1]){D("665539",[_*.143,.121,.163],[_*.143,.278,.163],.032,4,14);for(let G=0;G<6;G++)D(G%2?"352b1c":"8c6c45",[_*.143,.145+.013*G,.163],[_*.143,.152+.013*G,.163],.034,4,12);D(w,[_*.142,.274,.163],[_*.142,.287,.163],.028,5,12);for(let G=0;G<9;G++)E("cab382",_*.072,.12+.014*G,.263,.003,.007,.002)}for(let _=0;_<4;_++)U(_%2?"2e2722":"70482c",[[-.112,.366,.2],[-.069,.354-.012*_,.266],[.05,.332-.012*_,.265],[.11,.354,.218]],.0045,4)}if(A(v,[[.418,.09,.072,.002,0,.52],[.456,.076,.066,.007,0,.64],[.485,.063,.059,.011,0,.79],[.511,s?.052:.058,.052,.012],[.543,s?.048:.054,.053,.012,0,.84],[.567,.052,.057,.014,0,.75],[.588,.051,.055,.017,0,.66],[.614,.048,.051,.016,0,.54],[.642,.042,.034,.015,0,.49]],2,22,(_,G,Y,$)=>{$>=2&&(_[2]-=.00165*Y*Math.cos(7*G+_[1]*8))}),P=2,e!==103&&e!==7){const _=X3(e,s,i,n);A(v,_.rows,18,124,_.sculpt,!0,_.shade);for(const G of[-1,1])Z3(G,v,A,n),s&&(I(k,.079*G,.064,-.004,.003,.005,.004,5),t>0&&!a&&!r&&(D(k,[.079*G,.064,0],[.081*G,.032,0],94e-5,5),I(w,.081*G,.032,0,.003,.006,.003,5)))}else{const _=(s?.059:.065)+.005*ae(e*4.13),G=[[.001,.019,.027,-.047],[.005,.032,.045,-.039],[.023,_-.008,.063,-.024],[.042,_,.076,-.014],[.057,.066,.083,-.006],[.074,.073,.089,-.001],[.088,.078,.095,.002],[.105,.077,.094,.002],[.122,.079,.097,.001],[.142,.08,.096,.002],[.171,.077,.086,.004],[.2,.059,.066],[.214,.035,.038],[.22,.009,.01]],Y=[];for(let $=0;$<G.length-1;$++)for(let te=0;te<3;te+=n?3:1)Y.push(G[$].map((le,oe)=>le+((G[$+1][oe]??0)-le)*te/3));A(v,Y,2,52,($,te,le)=>{if(le<.1)return;const oe=Math.abs($[0]),J=$[1],Q=(re,se,ie,ne)=>Math.exp(-(((oe-re)/ie)**2+((J-se)/ne)**2));$[2]+=.009*Q(.031,.104,.018,.012)-.006*Q(.045,.079,.019,.018)-.003*Q(.031,.12,.025,.008)-.003*Q(.014,.047,.02,.016)-.005*Q(.005,.022,.024,.011)+.002*Q(.025,.056,.005,.009),$[0]*=1+(.069*ae(e*2.975)+(h?.068:0))*Q(.045,.063,.04,.038),$[2]-=.0036*ge(e*2.33)*Q(.047,.072,.02,.023),$[2]-=.004*Q(0,.088,.012,.02)+.002*Q(.014,.066,.011,.008),$[2]+=.0017*Q(0,.059,.0026,.0048)+.0023*Q(.008,.034,.016,.0034),$[2]-=.0027*Q(.022,.067,.005,.013)+.0018*Q(.024,.054,.011,.013),i&&($[2]+=.0023*Q(.032,.09,.023,.004)+.0021*Q(.023,.057,.0037,.014)),h&&($[2]-=.0032*Q(.032,.054,.016,.013))}),A(v,[[.065,.006,.008,-.091],[.069,.011,.012,-.093],[.075,.012,.016,-.094],[.081,.009,.014,-.094],[.091,.007,.011,-.092],[.104,.0065,.008,-.092],[.123,.01,.007,-.092]],2,18);for(let $ of[-1,1]){let J=function(){return i?"766354":"513126"};I(v,.077*$,.084,.003,.013,.026,.018,2),I("8f503b",.088*$,.082,.002,.005,.015,.009,2),T(v,[[$*.085,.062,.004],[$*.089,.077,.017],[$*.09,.095,.018],[$*.086,.107,.011],[$*.081,.106,-.004],[$*.08,.095,-.01]],[.0026,.0024,.003,.0031,.0024,.0012],2),T(v,[[$*.088,.068,.002],[$*.091,.084,.01],[$*.086,.094,.002]],[.0012,.0025,.0014],2),T(v,[[$*.004,.068,-.099],[$*.004,.061,-.097],[$*.0065,.049,-.096]],[.0011,.0016,.001],2),I(v,.011*$,.073,-.092,.006,.006,.008,2),I("57291d",$*.009,.068,-.099,.004,.0019,.0028,4);let te=[],le=[],oe=[];for(let Q=0;Q<=12;Q+=n?3:1){const re=Q/12,se=ae(re*mt),ie=.0165+.029*re,ne=.101+.004*re,me=-.092+.015*re-.004*se;te.push([ie*$,ne+.0055*se,me-.001]),le.push([ie*$,ne-.0046*se,me]),Q%2===0&&oe.push([$*(ie+.004*re),.119+.0053*se+.001*$,-.097+.017*re])}A("ded0ba",[[-1,0],[-.7,0],[0,0],[.7,0],[1,0]].map(([Q])=>[.103+Q*.005,.0149,.005,-.084,.031*$]),7,24,(Q,re,se,ie)=>{const ne=(re*$+1)*.5;Q[2]=-.092+.015*ne-.004*ae(ne*mt)-.0014*se,Q[1]=.101+.004*ne+.0025*(ie-2)*Math.max(0,ae(ne*mt))}),U(c,te,.00134,8),U("915343",le,93e-5,12);for(let Q=1;Q<oe.length;Q++){const re=(s?.00245:.00322)*(1-.64*((Q-1)/5)**2);D(c,oe[Q-1],oe[Q],re,3)}if(U(i?"8d5b49":"995743",te.slice(1,-1).map(([Q,re,se])=>[Q,re+.0031,se+46e-5]),59e-5,12),!n)for(let Q=1;Q<12;Q++){const[re,se,ie]=oe[Math.floor(Q/2)];T(Q%4?c:J(),[[re,se-.0013,ie],[re+$*.002,se+1e-4,ie-.002],[re+$*.0045,se+.0023,ie-.002]],[45e-5,71e-5,8e-5],3)}if(!n)for(let Q=3;Q<12;Q+=2){let[re,se,ie]=te[Q];D(c,[re,se,ie],[re+.0016*$,se+.0025,ie-.0018],52e-5,8)}s&&(I(k,.079*$,.058,-.004,.004,.008,.004,5),t>0&&!a&&!r&&(D(k,[.079*$,.059,0],[.081*$,.026,0],.0013,5),I(w,.081*$,.025,0,.004,.007,.004,5)))}if(I("351a18",0,.043,-.095,.02,.0034,.0021,11,18),n)I("904a42",0,.042,-.094,.02,.004,.0034,10,12);else{const $=.021+.0018*ae(e*4.2);for(const te of[!0,!1]){const le=[],oe=[];for(let J=-9;J<=9;J++){const Q=J/9,re=Math.abs(Q),se=1-re*re,ie=te?.0021*se+.0016*Math.exp(-((re-.32)**2)/.045):-.0031*se;le.push([$*Q,.0439+ie+7e-4*re,-.0908-.0057*se]),oe.push((te?.00235:.00336)*Math.pow(se,.64)+3e-4)}T(te?s?"914039":"7e4034":s?"b45d55":"a65b48",le,oe,te?9:10)}for(let te=-3;te<=3;te++)E("d9b9a1",te*.00325,.042+16e-5*Math.abs(te),-.0971+24e-5*te*te,.00314,.002,6e-4,15)}}if(!u){Y3({who:e,female:s,aged:i,far:n,hair:c,form:A,ribbon:T});const _=i?"968979":t===4?"472338":t===8?"4b3020":"352825";if(s){if(t===0||t===6||t===2||h||r||i){const G=t===6?.205:.151;I(c,0,G,.107,.062,.061,.062,3,18,9);for(let Y=0;Y<13;Y++){const $=Y*mt*2/13;U(Y%4?c:_,[[.04*ae($),G+.044*ge($),.097],[.063*ae($),G+.061*ge($),.126],[.045*ae($+.49),G+.044*ge($+.49),.156],[.008*ae($),G+.011*ge($),.169]],.007,3)}D(w,[-.052,G-.039,.104],[.06,G+.008,.145],.004,5)}t!==6&&!i&&!r&&!h&&K3({id:t,who:e,hair:c,strand:_,far:n,form:A,ribbon:T})}}if(f&&!u){const _=[];for(let $=0;$<=20;$++){let te=mt*$/20;_.push([.094*ge(te),.113+.129*ae(te),.006])}U(M,_,n?.007:.0046,4);const G=e%3===0?"c39967":e%3===1?"9caeb6":"be7852",Y=e%3===0?"62fadb":e%3===1?"88dcff":"ffc16e";for(const $ of[-1,1]){if(I(M,$*.092,.099,-.008,.015,.029,.028,4,n?8:18),n){I(G,$*.104,.099,-.008,.005,.021,.021,5,8);continue}const te=(oe,J,Q,re,se)=>N(oe,new st(Q,Q,re,32).rotateZ(Math.PI/2).translate($*J,.099,-.008),se),le=(oe,J,Q,re,se,ie=0,ne=mt*2)=>{const me=new Hn(Q,re,5,Math.max(6,Math.ceil(36*ne/(2*mt))),ne);N(oe,me.rotateZ(ie).rotateY($*mt/2).translate($*J,.099,-.008),se)};te("20252a",.104,.023,.008,4),le(G,.107,.0213,.0017,29),te("0b151c",.109,.0204,.003,4),le("8d9393",.1106,.0176,55e-5,29),te("141c22",.111,.0157,.0016,30),le(Y,.1119,.0123,64e-5,6,.44,mt*1.24),le(G,.1119,.0123,57e-5,29,4.5,1.88);for(let oe=-2;oe<=2;oe++){const J=.0022+.0019*(2-Math.abs(oe));E(oe===2?G:Y,$*.112,.099,-.008+oe*.0028,65e-5,J*2,.0013,oe===2?29:6)}for(let oe=0;oe<3;oe++){const J=mt*(.15+oe*2/3);I(G,$*.111,.099+Math.cos(J)*.019,-.008+Math.sin(J)*.019,.001,.0011,.0011,29,7,4)}for(let oe=0;oe<2;oe++)U(oe?G:M,[[$*.102,.111,-.021],[$*.092,.119+oe*.005,-.038],[$*.077,.116+oe*.005,-.055]],oe?.0012:.0023,oe?29:4),E(G,$*.078,.116+oe*.005,-.055,.003,.003,.006,29);for(let oe=0;oe<3;oe++)E(oe===2?G:"465458",$*(.093-oe*.001),.131+.005*oe,.003,.012,.0036,.012,29)}U(y,[[.09,.071,.01],[.094,.053,.089],[.043,-.077,.098],[.042,-.137,.152]],.004,4)}function K(_,G,Y){for(let $=_;$<z.length;$+=3)z[$]*=G,z[$+2]*=Y}for(let _=0;_<2;_++){const G=_*2-1;if(P=3+_*3,!a){const J=z.length,Q=[[-.843,.056,.066],[-.829,.064,.067],[-.796,.064,.067],[-.774,.058,.061],[-.756,.062,.065],[-.72,.062,.067],[-.687,.063,.064],[-.65,.066,.073,.005],[-.612,.07,.079,.011],[-.57,.073,.077,.011],[-.539,.071,.072,.006],[-.517,.069,.068],[-.49,.063,.067],[-.473,.069,.069],[-.45,.068,.074,-.002],[-.433,.068,.076,-.004],[-.414,.072,.073,-.003],[-.39,.069,.072],[-.36,.073,.076],[-.337,.071,.079],[-.298,.076,.085],[-.254,.081,.093],[-.207,.083,.098],[-.163,.087,.103],[-.112,.089,.112],[-.076,.092,.114],[-.021,.088,.099],[.038,.074,.084]],re=n?[0,1,3,5,7,9,11,12,14,15,16,18,20,22,24,25,26,27]:null;A(o,n?re.map(ie=>Q[ie]):Q,13,20,(ie,ne,me,ve)=>{n&&(ve=re[ve]);const be=ae(ve*1.31+ne*6+me*4),Se=ve<6||ve>=11&&ve<20?1:.38,je=-ie[1],Pe=Math.exp(-(((je-.248)/.107)**2)),Ge=Math.exp(-(((je-.576)/.069)**2));ie[1]+=.008*be*Se,ie[2]+=.003*Se*ae(11*ne+ve),ie[0]+=.002*be,ie[0]+=G*(Pe*.004-Ge*.003)+.005*Pe*ne,ie[2]+=.009*Ge-.006*Pe,je>.49&&(ie[0]*=.971),je<.075&&(ie[2]*=.93)}),m||(E("394444",.075*G,-.234,0,.036,.152,.126),E(o,.092*G,-.179,0,.018,.032,.122),E(w,.104*G,-.173,-.002,.007,.008,.094),A(y,[[-.487,.058,.068,-.009],[-.465,.07,.078,-.009],[-.432,.071,.082,-.009],[-.394,.071,.079,-.009],[-.379,.059,.067,-.009]],13,18)),P++,m||A(w,[[-.258,.069,.077,.005],[-.246,.07,.079,.005]],1,18);for(let ie=J;ie<z.length;ie+=3){const ne=F[2*(ie/3)]===P,me=-z[ie+1]+(ne?Vt.thigh:0),ve=Ue((me-.135)/.26),be=Ue((me-.62)/.18);z[ie]*=1-ve*(C?.145:B?.082:.065)-.043*be,z[ie+2]*=1-ve*(C?.088:.04)-.024*be}P++;const se=z.length;if(l)u3(j,{trouser:o,trim:w,far:n,side:G});else{A(y,[[-.09,.061,.137,-.066],[-.08,.066,.142,-.067],[-.059,.065,.144,-.067],[-.054,.061,.139,-.067]],4,20),A(d,[[-.06,.064,.139,-.066],[-.038,.064,.139,-.066],[-.012,.062,.127,-.055],[.014,.052,.097,-.032],[.044,.055,.077,-.011],[.108,.061,.072],[.132,.058,.069]],4,20),I("292726",0,-.035,-.139,.056,.043,.066,4,14),A(y,[[.099,.064,.078],[.136,.063,.074]],4,16);for(let ie=0;ie<6;ie++){let ne=.01+ie*.017,me=-.119+.009*ie;for(let ve of[-1,1])D("9a8e6d",[ve*.026,ne,me],[-ve*.026,ne+.014,me+.006],.0028,1),I(k,ve*.026,ne,me,.004,.005,.004,5,6,4)}for(let ie=0;ie<6;ie++)E(M,0,-.085,-.16+ie*.035,.102,.009,.021,4)}K(se,C?.86:B?.88:.94,1)}P=9+_*3;const Y=z.length,$=sr.has(e)||g&&t!==3&&t!==6||e>=74&&e<=79,te=[[-.164,.061,.067],[-.145,.064,.068],[-.122,.068,.073],[-.094,.073,.078],[-.073,.076,.082],[-.048,.077,.084],[-.025,.07,.077,0,-G*.003],[-.003,.071,.077,0,-G*.006],[.016,.06,.069,0,-G*.012],[.036,.051,.056,0,-G*.021],[.049,.042,.043,0,-G*.034],[.059,.012,.016,0,-G*.041]],le=[[-.521,.038,.039],[-.492,.041,.043],[-.472,.043,.044],[-.458,.041,.042],[-.443,.046,.048],[-.421,.046,.049],[-.403,.051,.052],[-.374,.054,.056],[-.351,.056,.057],[-.332,.055,.057],[-.317,.056,.056],[-.307,.051,.054],[-.296,.055,.055],[-.286,.053,.054],[-.274,.055,.057],[-.263,.054,.056],[-.245,.058,.061],[-.233,.055,.058],[-.216,.058,.063],[-.201,.058,.061],[-.18,.063,.067]],oe=(J,Q,re,se)=>{const ie=.46+.54*ae(J[1]*25)*ae(J[1]*25),ne=4*Q+3*re+1.57*se;J[1]+=.0053*ie*ae(ne),J[0]+=.0028*ie*Q*ae(ne*1.41);const me=Math.exp(-(((J[1]+.166)/.071)**2)),ve=Math.exp(-(((J[1]+.249)/.067)**2)),be=Ue((J[1]+.092)/.145);J[0]-=G*.009*be,J[1]-=.007*be*Q*G,J[0]+=Q*(.0035*ve-.004*ae(39*J[1]+3*Q+5*re)*me),J[2]+=.0032*ie*ge(11*Q+5*re+se)-.003*me,J[1]+=.005*Q*me,J[0]+=ve*Q*.0037*ae(174*J[1]+3*re),J[2]+=ve*re*.0042*ge(174*J[1]+5*Q)};if(!n&&(U(o,[[-G*.016,.037,-.026],[G*.023,.014,-.034],[G*.064,-.05,-.038],[G*.056,-.12,-.036],[G*.047,-.167,-.033]],.0016),$))for(let J=0;J<10;J++){const Q=re=>[.065*Math.sin(re),-.18,-.068*Math.cos(re)];D(w,Q(J*.627),Q(J*.627+.41),.001,1,4)}if($?(A(v,[[-.544,.002,.002],[-.54,.014,.015],[-.533,.022,.023],[-.524,.025,.027],[-.516,.026,.029],[-.482,.029,.033],[-.448,.034,.036],[-.405,.04,.042],[-.368,.046,.048],[-.345,.047,.048],[-.325,.045,.046],[-.305,.04,.044,.001],[-.287,.039,.043,.003],[-.27,.041,.044],[-.246,.045,.046],[-.216,.048,.052],[-.184,.049,.056],[-.14,.053,.055]],14,18,(J,Q,re)=>{const se=-J[1],ie=(ne,me)=>Math.exp(-(((se-ne)/me)**2));J[0]+=G*(.003*ge(8*se)+.004*ie(.35,.04))+.002*Q*ie(.228,.024),J[2]+=.005*ie(.289,.032)-.004*ie(.213,.04)+.0012*ae(Q*4+re*5-se*29),J[1]+=.004*ie(.344,.038)*Q}),A(p,[[-.192,.061,.065],[-.184,.064,.067],[-.178,.059,.062],...te],1,22,oe),A(w,[[-.186,.044,.049,0,0,.65],[-.194,.05,.055,0,0,.75],[-.196,.063,.068],[-.192,.066,.071],[-.18,.067,.072],[-.174,.066,.071],[-.172,.061,.067]],1,22,(J,Q,re)=>{const se=2*re+5*Q;J[1]+=.0037*Q+.0022*ae(se),J[2]+=.0012*ae(4*Q+re)-.003},!1)):(A(p,[...le,...te],13,22,oe),A(w,[[-.155,.069,.074],[-.143,.072,.076]],1,18)),!m&&!$){E(M,.07*G,-.096,0,.012,.055,.08,4);for(let J=0;J<3;J++)E(J===0?"cabf99":w,.077*G,-.082-.013*J,0,.004,.007,.041)}if(P++,$||A(a?w:p,[[-.255,.034,.037],[-.249,.039,.041],[-.239,.04,.042],[-.218,.044,.046],[-.214,.042,.044]],1,18),$||A(o,[[-.249,.04,.042],[-.245,.041,.043]],1,18),_===0&&!a&&!h&&!$&&(E(y,0,-.21,-.039,.051,.047,.022,4),E("89dfcd",0,-.21,-.051,.038,.028,.004,6)),K(Y,C?.8:B?.878:.887,C?.831:.91),P++,u){_s(_?1:-1,n,4,{ell:I,line:D});continue}if(wa.has(hn.get(e))){if(n1({j:_,job:hn.get(e),far:n,skin:v,pos:z,point:V,idx:S,ell:I,box:E,line:D}),n&&!_&&ir.has(hn.get(e))){const J=z.length/3,Q=new tt("#618073");for(const re of[.025,.189])for(const se of[-.094,.016])V(re,-.043,se,Q,6);S.push(J,J+1,J+2,J+2,J+1,J+3)}continue}if(!l3({id:e,job:hn.get(e),j:_,far:n,skin:v,add:N,ell:I,pos:z,idx:S,point:V})){if(h&&_===1){v3({far:n,skin:v,form:A,add:N,ell:I,pos:z,idx:S,point:V});continue}if((hn.get(e)==="drink"||hn.get(e)==="date")&&_===(e===36?0:1)){n3({id:e,j:_,far:n,skin:v,form:A,add:N,ell:I,pos:z,idx:S,point:V});continue}if(g){if(B2({id:t,j:_,far:n,skin:v,form:A,add:N,ell:I,line:D,join(J,{p:Q,indices:re,weight:se,shade:ie}){const ne=z.length/3,me=new tt("#"+J);for(let ve=0;ve<se.length;ve++)V(Q[ve*3],Q[ve*3+1],Q[ve*3+2],me,se[ve]?20+32*se[ve]:19,ie[ve]);for(const ve of re)S.push(ne+ve)}}),e<=63){const J=F.length;n1({j:_,job:"probe",far:n,skin:v,pos:z,point:V,idx:S,ell:I,box:E,line:D});for(let Q=J+1;Q<F.length;Q+=2)F[Q]!==2&&(F[Q]=17)}continue}if(e===1){if(n1({j:_,job:"fibre",far:n,skin:v,pos:z,point:V,idx:S,ell:I,box:E,line:D}),!_&&!n){const J=[];for(let Q=0;Q<=21;Q++){const re=Q/21*2*mt;J.push([-.087-.017*ae(re),-.196-.075*ge(re),.034+.074*ae(re)])}U("ed731a",[S1.toArray(),[.021,-.067,-.083],[.006,-.081,-.066],[-.033,-.125,.001],[-.072,-.142,.071],...J.slice(3)],.004,4),D("f4db9e",S1.toArray(),[.08,-.066,-.084],.0021,5),D("62dafa",[.08,-.066,-.084],[.091,-.066,-.086],.0018,6)}continue}if(n){S3(_,v,A);continue}if(e){A3(_,v,(J,{p:Q,indices:re,weight:se,shade:ie},ne)=>{const me=z.length/3,ve=new tt("#"+J);for(let be=0;be<se.length;be++)V(ne*Q[be*3],Q[be*3+1],Q[be*3+2],ve,28+se[be]*32,ie[be]);for(let be=0;be<re.length;be+=3)S.push(me+re[be],me+re[be+(ne===1?1:2)],me+re[be+(ne===1?2:1)])},I);continue}A(v,[[-.09,.013,.035],[-.079,.02,.041],[-.059,.024,.043],[-.034,.025,.038],[-.009,.026,.031],[.019,.025,.029]],2,14);for(let J=0;J<4;J++){let Q=(J-1.5)*.018,re=-[.15,.161,.154,.134][J];const se=-G*(.024+.009*ae(J+.51)),ie=0;T(v,[[0,-.06,Q],[G*.002,-.078,Q],[-G*.004,re+.033,Q],[-G*.013,re+.013+ie*.45,Q],[se-G*ie,re+ie,Q+.003]],[.011,.0091,.0084,.0081,.0068],2),I(v,se-G*ie,re+ie,Q+.003,.0072,.0078,.007,2,7,4),I("d79d81",se-G*ie+G*.004,re+.004+ie,Q+.003,.0049,.0052,.0053,2,7,4),I(v,.001*G,-.076,Q,.0094,.009,.0092,2,7,4),T(v,[[G*.018,-.023,Q*.6],[G*.022,-.046,Q*.8],[G*.015,-.074,Q]],[.0013,.0021,.0011],2)}U(v,[[-.016*G,-.029,-.023],[-.024*G,-.051,-.039],[-.039*G,-.079,-.033]],.011,2),I(v,-.039*G,-.079,-.033,.011,.011,.011,2,7,5)}}if(P=2,i)for(let _ of[-1,1])for(let G=0;G<4;G++)D("847669",[_*.068,.154+G*.004,-.061],[_*.078,.103+G*.007,-.046],.0013,3);if([21,24,28,31,105].includes(e)){for(let _ of[-1,1]){const G=[];for(let Y=0;Y<=20;Y++){const $=Y*mt*.1;G.push([_*(.033+.026*ge($)),.103+.019*ae($),-.106+.007*ge($)])}U(i?k:M,G,.00165,5),D(M,[_*.059,.106,-.098],[_*.085,.108,.008],.0019,4)}D(k,[-.008,.107,-.11],[.008,.107,-.11],.0019,5)}if([21,22,25].includes(e)){const _=e===21?"efdfb7":"e79c2f";A(_,[[.148,.108,.123],[.169,.105,.117],[.213,.095,.105],[.248,.063,.073],[.257,.026,.038]],4,26),I(_,0,.154,-.054,.118,.009,.126,4,24);for(let G of[-.038,0,.038])U(_,[[G,.197,-.105],[G,.247,-.061],[G,.263,0],[G,.241,.073]],.006,4);E(M,0,.186,-.114,.061,.029,.005,4);for(let G of[-1,1])E(w,G*.012,.186,-.119,.006,.021,.004,4,0,0,-.24);P=1;for(let G of[-1,1])U(w,[[G*.109,.079,-.084],[G*.103,.323,-.121],[G*.114,.436,-.027],[G*.104,.316,.104],[G*.103,.104,.092]],.016,1);A(w,[[.098,.179,.122],[.13,.177,.118]],1,24)}if([26,29,30].includes(e)&&(A("782a27",[[.147,.094,.098],[.181,.093,.106],[.219,.072,.085],[.239,.04,.05],[.246,.008,.008]],1,28),I("842c24",0,.146,-.082,.099,.008,.087,1,22),E("ebb877",0,.183,-.105,.031,.008,.004,5)),e===23&&(U(M,[[.109,.091,-.014],[.099,.063,-.074],[.059,.048,-.109],[.026,.045,-.116]],.0023,4),I(y,.021,.045,-.116,.009,.005,.006,4)),e===22)for(let _ of[-.084,.084])I("eee9de",_,.079,-.002,.01,.015,.009,4);if(r||e===24||e===28){P=1;for(let _ of[-1,1])U("265862",[[_*.09,.465,-.035],[_*.078,.391,-.119],[0,.276,-.16]],.005,1);E("e0dbc4",0,.224,-.159,.074,.106,.007,4),E(r?"187771":"662416",0,.261,-.164,.071,.019,.003,4),E("66513a",-.012,.226,-.165,.027,.03,.003,4);for(let _=0;_<3;_++)E("354445",0,.204-_*.008,-.164,.055,.003,.002,4)}if(a){P=0;for(let Y=0;Y<3;Y++)I(Y===1?"8ea5a5":"e8dbbe",.014*ae(Y),.088+Y*.101,.439+Y*.06,.365-Y*.023,.146,.228,1,22,11);const _=new s0(1,1,40,29),G=_.attributes.position;for(let Y=0;Y<G.count;Y++){const $=G.getX(Y)*2,te=G.getY(Y)+.5,le=.024*ae(18*$+3*te)+.011*ae(27*te-6*$);G.setXYZ(Y,$*.445,.152-.326*$**4-.069*te+le,.069-1.067*te+.036*ae(4*$))}N("486e79",_,1);for(let Y of[0,2,3]){const $=[];for(let te=0;te<=40;te++)$.push(xe().fromBufferAttribute(G,Y*41+te).toArray());U(Y?"c9a87c":"c3d4c6",$,Y?.0035:.011,1)}P=13;for(let Y of[-.094,-.165])A("f5eaca",[[Y-.012,.064,.065],[Y+.012,.065,.065]],1,14);E("2382c6",.036,-.123,-.058,.035,.047,.031,4),U("3e8db9",[[.037,-.115,-.064],[.048,-.183,-.051],[.043,-.268,-.031],[.08,-.359,.024]],.006,4)}if(h){P=2,A("352c2a",[[.135,.094,.109],[.173,.098,.107],[.213,.089,.096],[.239,.064,.071],[.248,.015,.018]],1,30);for(let _=0;_<24;_++){const G=_*mt/12;for(let Y of[-1,1]){let $=[];for(let te=0;te<6;te++){const le=te*mt*.1,oe=G+Y*.86*le,J=ge(le);$.push([.102*J*ae(oe),.14+.115*ae(le),-.114*J*ge(oe)])}U("a49b82",$,86e-5,1)}}P=1;for(let _ of[-1,1])U("e6ba7c",[[_*.119,.269,-.127],[_*.091,.396,-.115],[_*.092,.469,-.019],[_*.08,.482,.042]],.012,1);A("c19860",[[-.311,.241,.182,-.012],[-.251,.232,.178,-.012],[-.153,.222,.174,-.009],[-.081,.213,.166,-.005],[-.035,.202,.152,-.005],[.073,.182,.132,-.01]],1,28,(_,G,Y)=>{_[2]+=.01*ae(16*G)}),E("d1ae76",0,.186,-.147,.264,.282,.018,1,-.08),E("77382c",0,.31,-.169,.262,.012,.012),E("ad7f4a",.008,.058,-.173,.159,.127,.019),E("eecfa2",.008,.115,-.179,.16,.009,.006)}if(e===7){P=14,E("264837",-.023,-.083,-.021,.132,.023,.093,4),E("132328",-.024,-.102,-.021,.055,.022,.05,4);for(let _=0;_<6;_++)E("a7a695",-.045+_*.008,-.115,-.02,.004,.005,.051,5);for(let _=0;_<3;_++)E("91f36c",.007,-.099,.014-_*.011,.006,.005,.005,6)}if(e===26&&(P=14,D("326157",[-.046,-.056,-.13],[-.046,-.056,.104],.048,5,18),D(k,[-.046,-.056,.099],[-.046,-.056,.15],.044,5,18),D("dfc199",[-.046,-.056,-.061],[-.046,-.056,-.054],.05,5,18)),e===27){P=14,D("8d897b",[0,-.071,.048],[0,-.071,-.203],.012,5);for(let _ of[-1,1])U("aaa394",[[0,-.071,-.201],[_*.023,-.071,-.214],[_*.023,-.071,-.242]],.009,5)}if([20,24,28].includes(e)){P=14,E("675546",-.066,-.124,.032,.191,.247,.017,4),E("e8dcb8",-.066,-.124,.018,.178,.234,.009,1);for(let _=0;_<13;_++)E(_?"626261":"7e241f",-.069,-.03-_*.014,.012,.116+.032*ae(_),.0031,.003,4)}return e&&!a&&z2(z,F,C,B),u||of(e,{set:_=>{P=_},box:E,ell:I,line:D,chain:U,form:A}),ee();function ee(){const _=new wt;_.setAttribute("position",new Ke(z,3)),_.setIndex(S),_.computeVertexNormals();const G=Y=>{const $=new ki(Y.length,3);for(let te=0;te<Y.length;te++)$.array[te]=Cr.toHalfFloat(Y[te]);return $};return _.setAttribute("normal",G(_.attributes.normal.array)),_.setAttribute("reflectance",G(q)),_.setAttribute("jointKind",new W0(F,2)),_.boundingSphere=new k0(xe(0,.9,0),1.25),_}}const vf=`
#ifdef LAN_HERO
in float paintId;flat out float paint;out vec2 heroUV;
#endif
#ifdef DINER
uniform vec4 pinch,strand;
#endif
in vec3 reflectance;in vec2 jointKind;
uniform vec3 fit,complexion,contour,denim,edging;
uniform vec4 affect,character,keyDown;
uniform mat4 rig[15];uniform float firstPerson,helmetOn;uniform vec4 expression;uniform vec3 outfit;
uniform float hasSlate;
out float screenLight;
out vec3 wp,nn,tint,localP,headAxis;flat out float kind,boneID;
void main(){
 int j=int(jointKind.x);mat4 B=modelMatrix*rig[j];
 vec3 p=position;kind=jointKind.y;
 float dye=floor(kind/32.);
 kind-=dye*32.;
 vec3 radialN=normal;headAxis=vec3(0.);
 #ifdef DINER
 ${L2}
 #endif
 bool portrait=kind==18.;
 #ifdef LAN_HERO
 portrait=paintId==1.;
 #endif
 ${Q3}
 if(j==2&&!portrait){
   // Lashes keep their thickness when the upper eyelid closes.
   float a=clamp((abs(p.x)-.0165)/.029,0.,1.);
   float lid=sin(a*3.14159265);
   if(kind==7.)p.y=mix(p.y,.101+.004*a-.0046*lid,expression.y);
   if(kind==8.)p.y-=expression.y*.0101*lid;
   // A small asymmetric lift in the cheek and outer lip corners mirrors
   // speech and listening. Brows respond before the head turns.
   float cheek=exp(-pow(abs(abs(p.x)-.033)*39.,2.)-pow(abs(p.y-.074)*55.,2.));
   if(kind==2.&&p.z<-.039)p.y+=cheek*affect.x*.0026;
   if(kind==3.&&p.y>.111&&p.y<.132&&p.z<-.071)p.y+=.003*affect.y;
   if(kind==9.||kind==10.||kind==11.){
      float edge=smoothstep(.001,.022,abs(p.x));
      p.y+=affect.x*.0041*edge;
      p.x*=1.+.096*affect.x;
   }
   if(kind==10.)p.y-=expression.x*.0079;
   if(kind==11.){p.y-=expression.x*.003;p.y+=(position.y-.043)*expression.x*.51;}
   if(kind==9.)p.y+=expression.x*.0009;
   if(kind==2.&&p.y<.05&&p.z<-.045)p.y-=expression.x*.008*(1.-smoothstep(.025,.045,p.y));
 }
 #ifdef LAN_HERO
 if(helmetOn>.5&&(j==11||j==14)){
   if(kind!=29.){gl_Position=vec4(2.,2.,2.,1.);return;}
   kind=4.;
 }else{
 ${g2}
 if(j==11||j==14){
    // Close the free fingers into a loose fist in the running cycle.
    ${T3}
 }
 }
 #endif
 ${I2}
 ${j3}
 if((j==11||j==14)&&kind==2.&&p.y<-.07&&affect.z<.5&&affect.w<.76){
    float q=clamp((-p.y-.07)*13.,0.,1.);
    float curl=q*affect.w*(.92+.08*cos(p.z*66.));
    p.x-=(j==11?-1.:1.)*curl*.024;
    p.y+=curl*q*.014;
 }
 boneID=jointKind.x;
 if(j==0||j==1){
    float chest=smoothstep(.14,.37,p.y);
    float width=mix(fit.y*mix(contour.y,1.,smoothstep(.015,.142,p.y)),fit.x,chest);
    float thorax=smoothstep(.13,.27,p.y)*(1.-smoothstep(.33,.445,p.y));
    p.z*=1.+(contour.x-1.)*thorax;
    float neck=j==0?0.:smoothstep(.405,.481,p.y);
    p.x*=mix(width,1.,neck);
    p.z*=mix(.21+.79*fit.y,1.,max(neck,chest*.71));
    if(j==1&&dye==1.&&character.w>0.){
      // Let the back hang from the shoulder blades over the waistband.
      float back=smoothstep(.04,.09,p.z)*(1.-smoothstep(.31,.44,p.y));
      p.z=mix(p.z,.124+.003*sin(44.*p.x+8.*p.y),.71*back);
    }
 }
 bool bent=kind==13.||kind==14.;
 if(j==3||j==4||j==6||j==7||j==9||j==10||j==12||j==13){
    float f=fit.z;
    if(j==9||j==12)f=mix(f,.945+.04*contour.z,smoothstep(-.165,.017,p.y));
    p.xz*=f;
    // Keep the cuff matched to the wrist. Shape the muscle belly separately.
    if(j==3||j==6)p.x*=mix(contour.y,1.,smoothstep(.055,.34,-p.y));
 }
 if(bent){
    // A quadratic centreline rounds each hinge. Interpolating the radial
    // basis separately preserves volume at the elbow, even at full flexion.
    float h=j<9?${Vt.thigh}:${Vt.upper},r=j<9?.088:.069,d=-p.y-h;
    float t=clamp((d+r)/(2.*r),0.,1.);
    mat4 K=modelMatrix*rig[j+1];
    vec3 origin=K[3].xyz-B[1].xyz*(min(0.,d+r)-r*(1.-t)*(1.-t))-K[1].xyz*(max(0.,d-r)+r*t*t);
    vec3 radial=vec3(p.x,0.,p.z);
    vec3 bend=mix(mat3(B)*radial,mat3(K)*radial,t);
    float stretch=length(mat3(B)*radial)/max(.0001,length(bend));
    wp=origin+bend*mix(1.,clamp(stretch,.65,2.8),.75);
    nn=mix(mat3(B)*normal,mat3(K)*normal,t);
    kind=kind==13.?1.:2.;
 }else{
    vec3 surface=radialN;
    if(j==2&&kind==3.){
      // Individual locks share the underlying scalp normal at the roots.
      // Otherwise every thin strand catches a separate specular highlight.
      vec3 radial=(p-vec3(0.,.121,.009))*vec3(1.42,1.,1.);
      float crown=smoothstep(.034,.108,p.y)*(1.-smoothstep(.109,.148,p.z));
      surface=mix(surface,radial*9.,.931*crown);
      // At the temples, comb the hair up from the hairline and back
      // across the skull. A falling lock outside the crown hangs down.
      vec3 scalp=normalize(radial+vec3(0.,0.,.00001));
      vec3 comb=vec3(.14*sin(p.z*93.),1.,.54+smoothstep(.115,.204,p.y));
      headAxis=mat3(B)*mix(vec3(.075*sin(p.y*42.),1.,.12),
             comb-scalp*dot(comb,scalp),crown*.93);
      if(character.w>0.){
        float part=character.w-1.;
        float sweep=smoothstep(.159,.23,p.y);
        p.x+=.025*part*sweep;
        p.y+=sweep*(.008+.014*part+.085*part*p.x);
      }
    }
    wp=(B*vec4(p,1.)).xyz;nn=mat3(B)*surface;
 }
 #ifndef LAN_HERO
 // Keep the shirt rooted at the waistband. Ease out each front
 // quadrant over the leading thigh so it does not cut through the hem.
 if(j==1&&kind==1.&&p.y<.135){
    float hem=1.-smoothstep(.006,.135,p.y);
    mat4 pelvis=modelMatrix*rig[0];
    vec3 skirt=p;
    vec3 thigh=-rig[p.x<0.?3:6][1].xyz;
    float forward=clamp(-thigh.z,0.,1.);
    float drape=forward*smoothstep(.02,.11,abs(p.x))*(1.-smoothstep(-.078,.01,p.z));
    skirt.z-=(.045+max(0.,-.82*p.y))*drape;
    skirt.y+=drape*.062;
    wp=mix(wp,(pelvis*vec4(skirt,1.)).xyz,hem);
    nn=mix(nn,mat3(pelvis)*normal,hem);
 }
 // Let a nod start at the collar and ease into the occiput. The upper
 // rings follow the skull, the lowest ones stay tucked in the shirt.
 if(j==1&&kind==2.&&p.y>.478){
    mat4 head=modelMatrix*rig[2];
    float h=smoothstep(.482,.633,p.y);
    vec3 dorsal=vec3(p.x,p.y-.516,p.z+.007);
    wp=mix(wp,(head*vec4(dorsal,1.)).xyz,h);
    nn=mix(nn,mat3(head)*radialN,h);
 }
 // The hand and the bent forearm use separate rigid frames. Share a
 // smooth radial normal just at the wrist while leaving the silhouette
 // and the fingertips on the actual grip untouched.
 if(kind==2.&&((bent&&(j==9||j==12)&&p.y<-.489)||j==11||j==14)){
    int link=bent?j+1:j-1;
    mat4 fore=modelMatrix*rig[link];
    vec3 axis=normalize(-fore[1].xyz);
    vec3 centre=fore[3].xyz-fore[1].xyz*${Vt.fore};
    vec3 ray=wp-centre;
    float along=dot(ray,axis);
    vec3 radial=ray-axis*along;
    float w=(1.-smoothstep(.004,.032,abs(along)))*(1.-smoothstep(.031,.044,length(ray)));
    nn=mix(nn,radial*39.,.971*w);
 }
 #endif
 tint=reflectance;localP=portrait?position:p;
 // The 203 x 139 mm panel in character/bench.js is fixed to the
 // support wrist. Approximate the projected solid angle of its luminous
 // face (area / pi = .009 m²) per vertex. No scene lights or CPU tracking.
 screenLight=0.;
 if(hasSlate>.5&&(kind<=3.||portrait)){
   vec4 center=rig[11]*vec4(.107,-.043,-.039,1.);
   vec3 ray=wp-(modelMatrix*center).xyz;
   float d2=max(.00001,dot(ray,ray));
   vec3 L=ray*inversesqrt(d2);
   float emit=max(0.,dot(normalize(mat3(modelMatrix)*rig[11][1].xyz),L));
   float receive=max(0.,(.16-dot(normalize(nn+vec3(.000001)),L))*.862);
   screenLight=emit*receive*.009/(d2+.009);
 }
 // Reuse the hair tangent varying for the reverse view direction on
 // faces. Transform in the vertex stage once per point, never per lamp.
 if(portrait)headAxis=(cameraPosition-wp)*mat3(B);
 #ifdef LAN_HERO
 heroUV=uv;paint=paintId;
 #endif
 if(kind==2.||kind==18.)tint*=complexion;
 if(dye==1.)tint*=outfit;
 else if(dye==2.)tint*=denim;
 else if(dye==3.)tint*=edging;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 #ifdef DINER
 if(hideDish)gl_Position=vec4(2.,2.,2.,1.);
 #endif
 if(helmetOn>.5&&j==2&&kind==3.||firstPerson>.5 && j==2||kind==15.&&expression.x<.24||kind==16.&&affect.z<.5||kind==17.&&affect.z>.5)
   gl_Position=vec4(2.,2.,2.,1.);
}`,gf=`
vec3 sun=normalize(vec3(-.84,.41,-.32)),sunlight=vec3(4.,2.6,1.4);
float lamp=0.,shed=0.,flicker=1.,supply=1.,time=0.;
vec3 front=vec3(0.,0.,-1.);
float sunVisibility(vec3 p,vec3 n){return .3;}
vec3 probeGI(vec3 p,vec3 n,float s){return vec3(.2,.25,.28);}
vec3 skyBounce(vec3 n){return vec3(.22);}
vec4 roadLight[10];
vec3 roadFlux(vec4 s,vec3 L,float q){return vec3(0.);}
`,bf=`
#ifdef LAN_HERO
flat in float paint;in vec2 heroUV;
uniform sampler2D skinPlate,weaveMap,wearMap;
#endif
in float screenLight;
#ifdef LIGHT_CELLS
uniform float rain;
#endif
in vec3 wp,nn,tint,localP,headAxis;flat in float kind,boneID;
#ifdef LIGHT_CELLS
uniform highp usampler2D lightTiles;
#else
uniform vec4 lampBounds[24];
#endif
uniform vec4 practical[96];
uniform vec3 power[96];
uniform int lights;
uniform float afterDark;uniform vec4 expression,character;uniform vec3 complexion,edging;
out vec4 col;
${J3}
${R3}
// Surface reflection and a broader warm lobe transmitted through hair.
vec3 strandLight(vec3 h,vec3 axis){
 float cone=dot(normalize(h+vec3(.00001)),axis);
 float highlight=exp(-65.*(cone+.084)*(cone+.084));
 float through=exp(-29.*(cone-.19)*(cone-.19));
 return vec3(.048,.050,.056)*highlight+vec3(.025,.014,.009)*through;
}
void main(){
 vec3 n=normalize(nn),v=normalize(cameraPosition-wp);
 float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
 bool portrait=kind==18.;
 #ifdef LAN_HERO
 portrait=paint==1.;
 #endif
 float cloth=1.-step(1.5,kind),skin=1.-step(.1,abs(kind-2.));
 if(portrait)skin=1.;
 float width=length(fwidth(localP));
 FaceSample faceSample;
 float reliefFromPlate=0.;
 if(portrait){
   faceSample=readFace(localP,width);
   reliefFromPlate=faceSample.relief;
 }
 // Use two nonparallel projections. Broad pigment, thread and microrelief
 // share a filtered, seamless linear texture. The interval is in metres.
 vec2 uA=localP.xy+localP.z*vec2(.71,-.36);
 vec2 uB=localP.zy+localP.x*vec2(-.57,.19);
 bool hair=kind==3.;
 if(hair){
   // Stretch the relief tile along the comb direction. The second
   // projection carries the fibres around the back of the skull.
   float sway=.009*sin(localP.y*25.+localP.z*13.);
   uA=vec2(localP.x+.38*localP.z+sway,localP.y*.084);
   uB=vec2(localP.z-.64*localP.x+sway,(localP.y-.4*localP.z)*.105);
 }
 vec4 a=texture(reliefPlate,uA*8.93);
 vec4 b=texture(reliefPlate,uB*6.67+.27);
 vec4 seed=texture(reliefPlate,uA*2.64+vec2(.37,.13));
 vec4 structure=a*.61+b*.39-.5;
 float fibre=structure.r;
 float grain=a.g;
 float pores=structure.g;
 float fleck=structure.b;
 float wear=seed.a-.5;
 float creases=sin(87.*localP.y+2.3*sin(23.*localP.x+9.*localP.y)+2.*cos(17.*localP.z)+2.*wear);
 float mottling=.63*(seed.b-.5)+.59*structure.a;
 float hand=step(10.5,boneID)*skin;
 float faceSkin=portrait?1.:0.;
 float oil=skin*mix(.15,.31+.38*exp(-1900.*localP.x*localP.x)+.18*smoothstep(.109,.141,localP.y),faceSkin);
 // Raised threads pick up a grazing reflection. Recesses, follicles
 // and the dry skin of the jaw carry the broader specular response.
 float matRough=clamp(mix(.71,.595-.19*oil,skin)+.13*structure.a+.09*wear
     -skin*(.14*pores+1.04*reliefFromPlate)-cloth*(.15*fibre+.054*creases),.36,.86);
 if(kind==26.)matRough=.24+.06*wear;
 if(kind==27.)matRough=.31+.08*wear;
 // Rain soaks shoulders and exposed hair first. Use the same open
 // lane bounds as the pavement shader, fading into the sheltered edges.
 float soaked=0.;
 #ifdef LIGHT_CELLS
 if(rain>.001&&(cloth+skin>.5||hair)){
   float cover=min(min(wp.x-14.35,19.75-wp.x),15.-abs(wp.z));
   float exposed=max(smoothstep(-.22,.60,cover),step(19.,wp.y));
   soaked=rain*exposed*clamp(.29+.85*n.y+.67*wear+.52*mottling,0.,1.);
   matRough=max(.295,matRough-soaked*(.14*skin+.19*cloth));
 }
 #endif
 float a2=pow(matRough,4.);
 float f0=mix(.029,.023,skin);
 if(kind==4.||kind==5.||kind==6.){a2=.094;f0=.074;}
 if(kind==29.){a2=.019;f0=.33;}
 if(kind==30.){a2=.004;f0=.058;}
 float wrinkles=0.;
 if(skin>.5&&boneID>8.){
   float t=boneID<13.&&boneID!=11.?localP.y+.512:localP.z;
   wrinkles=.55*sin(851.*t+4.*sin(93.*localP.x)+6.*wear)*exp(-5150.*t*t);
 }
 // Reconstruct a surface gradient rather than blending perturbed normals
 // across the bends. Thin cloth follows longer creases than exposed skin.
 vec3 dx=dFdx(wp),dy=dFdy(wp),r1=cross(dy,n),r2=cross(n,dx);
 float det=dot(dx,r1),relief=skin*(pores*.000145+fleck*.000107+wear*.000093+wrinkles*.000067+reliefFromPlate*.00057)
   +cloth*(fibre*.00021+creases*.00041+fleck*.00018+wear*.00071);
 vec3 slope=r1*dFdx(relief)+r2*dFdy(relief);
 n=normalize(n-sign(det)*slope/max(.00000001,abs(det)));
 vec3 l=(wp.y>19.?skyBounce(n):probeGI(wp,n,shed))+vec3(.039,.038,.042)*(.77+.23*n.y);
 l+=screenLight*vec3(.42,1.33,1.17);
 // Warm forward scattering is strongest through pinnae, fingers and
 // thin silhouettes. Apply it to visible flux only, including shadows.
 float pinna=boneID==2.?smoothstep(.067,.084,abs(localP.x)):0.;
 float digits=(boneID==11.||boneID==14.)?.58:0.;
 vec3 transmit=vec3(.071,.014,.006)*skin*(pinna+digits+.39*rim);
 vec3 spec=vec3(0.);
 // Cheap anisotropic strand reflection using the sine of the angle
 // between the tangent and half vector. Omit the isotropic plastic lobe.
 vec3 axis=hair?normalize(headAxis+n*(.145*fleck+.088*pores)+vec3(.00001)):vec3(0.);
 float gloss=0.;
 // Direct fixtures use the environment's actual light positions and shed
 // response. Soft diffuse wrap approximates scattering under the skin.
 // Reuse exactly the same per-cell list as the street materials. Keep
 // the grouped path for the isolated model viewer, which has no world grid.
 #ifdef LIGHT_CELLS
 ivec2 tile=ivec2(clamp(floor((wp.xz+vec2(132.,96.))/3.),0.,127.));
 highp uvec3 groups=texelFetch(lightTiles,tile,0).rgb;
 for(int g=-1;g<3;g++){
  if(g>=0&&wp.y>19.)break;
  highp uint mask=g<0?1u:groups[max(0,g)];
  for(int j=0;j<32;j++){
    if(mask==0u)break;
    highp uint bit=mask & (0u-mask);
    int i=g<0?-1:g*32+int(floatBitsToUint(float(bit))>>23u)-127;
    mask&=mask-1u;
 #else
 for(int g=-1;g<24;g++){
  if(g>=0){
    if(wp.y>19.)break;
    vec4 bb=lampBounds[g];
    if(any(lessThan(wp.xz,bb.xy))||any(greaterThan(wp.xz,bb.zw)))continue;
  }
  for(int j=0;j<4;j++){
    if(g<0&&j>0)break;
    int i=g*4+j;
    if(i>=lights)break;
 #endif
    vec3 L,radiance;
    if(i<0){
      L=sun;
      radiance=sunlight*sunVisibility(wp,n);
    }else{
      vec4 fixture=practical[i];
      vec3 offset=fixture.xyz-wp;
      float d2=dot(offset,offset);
      if(d2>39.)continue;
      #ifdef PATH_VISIBILITY
      if(pathWeight<=0.){
      #endif
      if((wp.x-20.)*(fixture.x-20.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.8)continue;
      if((wp.x-8.)*(fixture.x-8.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.8)continue;
      if(wp.z>15.&&fixture.z>15.&&wp.x>15.45&&(wp.y-3.16)*(fixture.y-3.16)<0.)continue;
      #ifdef PATH_VISIBILITY
      }
      #endif
      L=offset*inversesqrt(max(.00001,d2));
      float fade=1.-d2/39.;
      radiance=power[i]*fade*fade/(d2+.177)*(1.-shed*fixture.w)*mix(1.,flicker,fixture.w);
      if(fixture.x>20.&&fixture.x<28.2&&abs(fixture.z)<5.)radiance*=mix(.12,1.+.24*sin(13.404*time),afterDark);
      if(fixture.x>20.&&fixture.z< -5.)radiance*=supply;
      #ifdef PATH_VISIBILITY
      radiance*=fixtureVisibility(i,wp,offset,n,d2);
      #endif
    }
    float nl=dot(n,L);
    vec3 wrap=skin*vec3(.285,.19,.13);
    l+=radiance*(.268*max(vec3(0.),vec3(nl)+wrap)/(1.+wrap)+transmit*max(0.,-nl));
    if(nl>0.){
      if(hair){
        spec+=radiance*nl*strandLight(v+L,axis);
        continue;
      }
      float specPower=materialLobe(n,v,L,nl,a2,f0,cloth).x;
      spec+=radiance*specPower*(.82-.41*cloth);
      gloss=max(gloss,min(1.,specPower*34.));
    }
  }
 }
 #ifdef NEON_STRIPS
 // Let the closest blade light the same side of a face and its collar.
 if(wp.y<12.)for(int i=0;i<NEON_STRIPS;i++){
   if(i>=signCount)break;
   vec3 L;
   vec3 flux=signLight(i,wp,L);
   float nl=dot(n,L);
   vec3 wrap=skin*vec3(.31,.145,.09);
   l+=flux*(.246*max(vec3(0.),vec3(nl)+wrap)/(1.+wrap)+transmit*max(0.,-nl));
   if(nl>0.)spec+=flux*.63*(hair?nl*strandLight(v+L,axis):materialLobe(n,v,L,nl,a2,f0,cloth));
 }
 #endif
 if(wp.y>19.){
  for(int i=0;i<10;i++){
   vec4 source=roadLight[i];
   vec3 rel=source.xyz-wp;
   float r2=dot(rel,rel);
   if(r2>94.)continue;
   vec3 L=rel*inversesqrt(max(.0001,r2));
   vec3 Li=roadFlux(source,L,r2);
   l+=Li*.24*max(0.,dot(n,L));
   spec+=Li*.042*pow(max(0.,dot(reflect(-L,n),v)),23.);
  }
 }
 #ifdef FAIR_LIGHT
 l+=loftLight(wp,n);
 if(fairAt(wp)){
  l+=stageFill(wp,n);
  for(int i=0;i<6;i++){
   vec3 L;
   vec3 Li=rigFlux(i,wp,L);
   float nl=dot(n,L);
   l+=Li*(.29*max(0.,nl+.14*skin)+transmit*max(0.,-nl));
   if(nl>0.)spec+=Li*materialLobe(n,v,L,nl,max(.033,a2),f0,cloth);
  }
 }
 #endif
 #ifdef DESK_LIGHT
 if(atDesk(wp)){
  vec3 dl;
  vec3 flux=deskLight(wp,abs(wp.z-10.)>2.,dl);
  float nd=dot(n,dl);
  l+=flux*(max(0.,nd+.14*skin)+transmit*max(0.,-nd));
  if(nd>0.)spec+=flux*materialLobe(n,v,dl,nd,max(.04,a2),f0,cloth);
 }
 #endif
 #ifdef LIGHT_CELLS
 vec3 beam=inspectionFlux(-v)*.268;
 #else
 vec3 beam=vec3(7.,8.,9.)*smoothstep(.824,.989,dot(front,-v))*lamp;
 #endif
 l+=beam*(.18+.82*max(0.,dot(n,v)))/(.41+dot(cameraPosition-wp,cameraPosition-wp));
 // Limit only extreme chroma on skin under saturated practicals.
 // Broad, low intensity mixed light still preserves the fixture hues.
 if(skin>.5){
   float lum=dot(l,vec3(.31,.56,.13));
   float high=max(l.x,max(l.y,l.z));
   l=mix(l,vec3(lum),.145*smoothstep(lum,1.85*lum+.001,high));
 }
 // Water reduces light scattered back from dyed yarn. Preserve the
 // surface reflection, which narrows and brightens as the fibres saturate.
 vec3 c=tint*l*(1.-.29*soaked*cloth)+spec+l*rim*(.014+.041*cloth);
 #ifdef LAN_HERO

 if(paint==2.)c*=texture(weaveMap,heroUV).rgb;
 if(paint==3.)c*=texture(wearMap,heroUV).rgb;
 #endif
 if(portrait){
   // Match the contact sheet to the exposed arms, leaving highlights alone.
   // The untextured back of the head already has the vertex-stage skin tint.
   c=madeFace(faceSample,localP,n,normalize(headAxis),l,spec,width);
   float edgeOcc=smoothstep(.141,.184,localP.y)*smoothstep(-.072,-.019,localP.z);
   c*=1.-.21*edgeOcc+.057*mottling+.057*pores+.039*fleck;
   c+=c*vec3(.042,-.056,-.042)*wear;
   // Short vellus fibres on the jaw take the colour of the room.
   float jaw=smoothstep(.035,.075,abs(localP.x))*(1.-smoothstep(.096,.14,localP.y));
   c+=l*vec3(.081,.058,.04)*jaw*rim*(.8+.28*fibre);
 }
 else if(kind==1.){
    // Use garment coordinates, so no motif slides as the wearer turns.
    // Reserve the full prints for Sen, Mai, Bà Năm and a few blouses.
    float style=character.y;
    bool torso=boneID==1.;
    bool sleeve=boneID==9.||boneID==12.;
    if(style>0.&&style<=4.&&(torso||sleeve)){
     float y=localP.y+.0025*creases;
     float aa=max(.001,width*.55);
     float mask=0.;
     if(style==1.){
       // Thin woven pinstripe, filtered to solid colour at distance.
       float x=localP.x+localP.z*.46+.0018*creases;
       float thread=abs(fract(x*40.)-.5);
       mask=.31*(1.-smoothstep(.026,.055+aa*40.,thread))*(1.-smoothstep(.004,.013,width));
     }else if(style==2.){
       float band=abs(fract(y*13.)-.5);
       mask=.38*(1.-smoothstep(.075,.092+aa*13.,band))*(1.-smoothstep(.012,.043,width));
     }else if(style==3.){
       mask=torso?.65*smoothstep(.337-aa,.345+aa,y-.17*abs(localP.x)):.7;
     }else{
       // Twin bands of pale binding on the delivery crews' rain shells.
       float edge=abs(y-(torso?.229:-.103));
       mask=.78*(1.-smoothstep(.008,.011+aa,abs(edge-.027)))*(1.-smoothstep(.019,.06,width));
     }
     c=mix(c,l*edging+spec,mask);
    }
    if(style>4. && (torso||sleeve) && (tint.r>tint.g*1.65||tint.b>tint.r*1.42) && localP.y>-.32){
     vec2 st=vec2(localP.x+.51*localP.z,localP.y)*character.y;
     st.x+=.5*mod(floor(st.y),2.);
     vec2 d=fract(st)-.5;
     float petals=.28+.12*cos(5.*atan(d.y,d.x+.0001));
     float mask=(1.-smoothstep(petals-.046,petals,length(d)))*(1.-smoothstep(.25,.62,length(fwidth(st))));
     c=mix(c,l*mix(vec3(.81,.33,.033),vec3(.67,.62,.39),smoothstep(.05,.096,length(d))),.81*mask);
    }
    if(character.y<-.1&&boneID==1.&&localP.y>.02){
      vec2 grid=(localP.xy+vec2(.35*localP.z,.006*creases))*(-character.y);
      vec2 dist=abs(fract(grid)-.5);
      vec2 line=1.-smoothstep(vec2(.048),vec2(.093)+fwidth(grid),dist);
      c=mix(c,c*.47,.77*line.x);
      c=mix(c,l*vec3(.66,.58,.43),.18*line.y);
    }
    // Raised yarns lighten at grazing angles. The filtered tile keeps
    // individual picks from turning into moire under distant motion.
    float weave=fibre*(.31+.21*rim)+.13*(seed.r-.5);
    float folds=.119*creases-.062*smoothstep(.74,1.,creases);
    // Tension lines run from the underarm toward the lower ribs.
    // Keep seams and compressed folds on the same fabric coordinates.
    if(torso||sleeve){
      float reach=abs(localP.x);
      float dist=sleeve?localP.y+.138:localP.y-.242-.72*reach;
      float pull=sleeve?.42:.81*smoothstep(.015,.147,reach);
      float fold=dist+.004*wear+.0031*sin(55.*localP.z+32.*reach);
      float w=fold*56.;
      float valley=w-1.25;
      folds+=pull*(.172*exp(-w*w)-.23*exp(-valley*valley));
    }
    float y=localP.y;
    float outer=abs(localP.x);
    float nearFold=torso?abs(y-.143):min(abs(y+.282),abs(y+.448));
    float pinch=(1.-smoothstep(.013,.103,nearFold))*clamp(outer*11.,.23,1.);
    float pleat=sin(203.*y+sin(67.*localP.x)+45.*localP.z+wear*4.);
    c*=1.+weave+pinch*(.129*pleat-.117);
    if(sleeve){
      float seam=abs(y+.145+localP.z*.08);
      float aa=max(width*.33,.0004);
      float edge=abs(seam-.012);
      float thread=smoothstep(-.31,.26,sin(localP.z*870.-localP.x*934.));
      float needle=(1.-smoothstep(.00034,.00083+aa,abs(edge-.0023)))*(1.-smoothstep(.001,.004,width));
      c*=1.-.31*(1.-smoothstep(.001,.003+aa,edge))+.185*thread*needle;
    }
    float stitch=sin(2380.*localP.y+571.*(localP.x-localP.z))*(1.-smoothstep(.001,.004,width));
    c*=.952+.68*folds+.085*pores+.109*wear+.021*stitch+.125*fleck+.094*mottling;
    c+=tint*l*(.019+.085*rim)*(.7+fibre);
    if(boneID==1.){
     float contact=smoothstep(.30,.42,localP.y)*(1.-smoothstep(.445,.482,localP.y));
     float neckDist=length(localP.xz);
     c*=1.-.27*contact*exp(-580.*pow(abs(neckDist-.075),2.));
     // A raised seam sits over the underarm. Its occlusion follows the
     // curved shoulder without requiring a separate geometric strip.
     float line=outer-.161+.72*localP.z*localP.z;
     float armhole=smoothstep(.246,.363,y)*(1.-smoothstep(.412,.435,y));
     c*=1.-armhole*exp(-2900.*line*line)*.19;
    }
    if(boneID==1.){
      float armpit=smoothstep(.105,.173,abs(localP.x))*(1.-smoothstep(.0,.114,abs(localP.y-.304)));
      c*=1.-.36*armpit;
    }
    if(boneID==9.||boneID==12.){
      float seam=abs(localP.z-.009-.004*sin(18.*localP.y));
      c*=.99-.24*(1.-smoothstep(.0006,.0029,seam));
    }
 }else if(kind==2.){
    float xp=abs(localP.x),yp=localP.y;
    vec2 cheek=(vec2(xp,yp)-vec2(.047,.077))*vec2(39.,61.);
    vec2 underEye=(vec2(xp,yp)-vec2(.031,.095))*vec2(50.,120.);
    float frontFace=boneID==2.?1.-smoothstep(-.071,-.029,localP.z):0.;
    vec2 orbit=(vec2(xp,yp)-vec2(.032,.108))*vec2(43.,81.);
    vec2 nose=(vec2(xp,yp)-vec2(.006,.066))*vec2(72.,174.);
    vec2 lip=(vec2(xp,yp)-vec2(.006,.035))*vec2(78.,182.);
    float shade=.24*exp(-dot(underEye,underEye))+.33*exp(-dot(orbit,orbit));
    shade+=.35*exp(-dot(nose,nose))+.21*exp(-dot(lip,lip));
    shade+=.26*smoothstep(.121,.158,yp)+.12*smoothstep(.052,.087,xp);
    c*=1.-frontFace*shade;
    float blush=exp(-dot(cheek,cheek))*frontFace;
    float ears=boneID==2.?smoothstep(.074,.089,xp):0.;
    float warm=blush+.57*ears+.11*wear;
    c*=vec3(1.+.114*warm,1.-.102*warm,1.-.067*warm);
    c+=tint*vec3(.039,.029,.024)*(.38+.62*max(0.,n.y));
    if(boneID==1.){
      float throat=1.-smoothstep(-.036,.032,localP.z);
      c*=.78-.37*throat*smoothstep(.471,.526,yp);
      c*=1.-.49*smoothstep(.54,.598,yp);
      // A broad hollow between the paired neck tendons, fading into
      // the collar. Conceal the last ring where the skull intersects.
      float cord=41.*(xp-.018-(yp-.467)*.36);
      c*=1.-.22*throat*exp(-cord*cord)*smoothstep(.448,.501,yp);
    }
    if(boneID==9.||boneID==12.){
      float elbow=exp(-pow(abs(yp+.284)*18.,2.));
      c*=vec3(1.-.07*elbow,1.-.18*elbow,1.-.16*elbow);
    }
    float pore=1.-smoothstep(.001,.005,length(fwidth(localP)));
    c*=vec3(1.)+.134*pores+.082*fleck+vec3(.079,.154,.172)*mottling+.084*wear;
    c*=1.+.045*wrinkles;
    if(hand>.5){
      c*=vec3(1.,.964,.938);
      c+=tint*l*vec3(.09,.018,.014)*rim;
    }
    if(character.z>.01){
      float chin=1.-smoothstep(.028,.042,yp-.62*xp);
      float temple=smoothstep(.058,.072,xp)*(1.-smoothstep(.067,.091,yp));
      float upper=(1.-smoothstep(.004,.010,abs(yp-.056+.27*xp)))*(1.-smoothstep(.017,.027,xp));
      float stubble=max(max(chin,temple),upper*.8)*frontFace;
      c=mix(c,c*vec3(.39,.55,.65),stubble*character.z*(.68+.49*pore*(grain-.5)));
    }
    if(character.x>.1){
      float smile=abs(xp-.021+.32*(yp-.055));
      float folds=exp(-600.*smile)*smoothstep(.036,.045,yp)*(1.-smoothstep(.055,.071,yp));
      float lines=sin(yp*1090.+xp*82.)*exp(-dot(underEye,underEye)*.31);
      c*=1.-frontFace*character.x*(.33*folds+.095*lines);
    }
    float lentigo=smoothstep(.85,.99,sin(localP.x*518.+sin(108.*localP.y)*2.)*sin(localP.y*461.+localP.x*113.));
    c*=1.-lentigo*frontFace*blush*(.12+character.x*.18)*(1.-smoothstep(.001,.004,width));
    c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),.092);
 }else if(kind==3.){
    // Layer broad colour bands, individual fibres and a coherent glint.
    // Filter out subpixel fibres before the narrow line can shimmer.
    float strand=2.4*pores+1.6*fleck;
    float lock=2.6*(seed.b-.5)+1.35*structure.a;
    float fibreTint=.96+.21*strand+.24*lock+.19*wear;
    c=tint*l*fibreTint;
    if(character.w>0.){
      float temple=smoothstep(.042,.076,abs(localP.x))*(1.-smoothstep(.10,.19,localP.y));
      vec3 roots=tint+vec3(.10,.091,.078)*character.x*(.25+.75*temple);
      c=mix(c,l*roots*(.87+.09*grain+.13*strand),.67);
    }
    // Reflection sits above the pigment, even on greying hair. Approximate
    // a broad overhead reflection from the local incident field.
    float ceiling=.5+.5*reflect(-v,n).y;
    vec3 sheen=l*vec3(.030,.032,.036)*(.16+.64*ceiling+1.47*rim);
    c*=1.-.21*soaked;
    c+=(spec+sheen)*max(.22,.88+.39*lock+.31*strand)*(1.+.46*soaked);
 }else if(kind==29.){
    vec3 metal=mix(tint,sqrt(tint),.49);
    c=metal*(l*(.65+.52*rim)+spec*1.6)*(1.+.063*wear+.08*fleck);
 }else if(kind==30.){
    vec2 uv=localP.yz-vec2(.099,-.008);
    float radius=length(uv);
    float tick=cos(36.*atan(uv.y,uv.x+.00001));
    float ticks=smoothstep(.013,.014,radius)*smoothstep(.26,.63,tick)*(1.-smoothstep(.0005,.0017,width));
    c+=l*vec3(.06,.196,.24)*(.23+ticks+rim);
 }else if(kind==6.){
    float drive=2.1;
    if(boneID==2.&&abs(localP.x)>.11){
      // The five level bars share the jaw actuator's speech envelope.
      float lane=abs(localP.z+.008)*356.;
      float level=clamp(expression.x*3.6+.16*sin(time*6.),0.,1.);
      float meter=1.-smoothstep(.28+1.7*level,.61+1.7*level,lane);
      float window=1.-smoothstep(.0075,.009,length(localP.yz-vec2(.099,-.008)));
      drive=mix(1.32,.42+1.82*meter,window);
    }
    c+=tint*drive;
 }
 else if(kind==7.){
    vec2 uv=(vec2(abs(localP.x)-.031,localP.y-.103)-vec2(sign(localP.x)*expression.z,expression.w)*.0024)/.0059;
    float d=length(uv);
    vec3 iris=mix(vec3(.008,.004,.002),vec3(.13,.059,.024),smoothstep(.32,.51,d))*(1.-smoothstep(.75,1.,d));
    iris*=.92+.18*sin(31.*atan(uv.y,uv.x+.0001));
    c=mix(iris,c*.76,smoothstep(.95,1.08,d));
    c+=vec3(.94,.91,.80)*(1.-smoothstep(.07,.23,length(uv-vec2(-.31*sign(localP.x),.33))));
    c*=1.-.9*expression.y;
 }else if(kind==8.||kind==12.)c=tint*(.22+.55*l);
 else if(kind==9.||kind==10.)c=tint*(l*.89+vec3(.21,.078,.061))+.035*gloss;
 else if(kind==11.)c=tint*.24;
 #ifdef DINER
 else if(kind==26.){ // Translucent enamel under a thin clear glaze
   c*=.987+.078*fleck;
   c+=l*(.023+.077*rim);
 }
 else if(kind==27.){
   float depth=1.-smoothstep(.046,.079,length(localP.xz));
   c*=.71+.31*depth+.09*fleck;
   c+=vec3(.084,.057,.024)*rim*l;
 }
 #endif
 #ifdef LAN_HERO
 if(paint==4.)c+=vec3(.04,2.1,2.4);
 #endif
 col=vec4(max(c,vec3(.00001)),1.);
}`;function kn(t,e,n=0,u=0,b=0){return t.makeRotationFromEuler(new Kt(n,u,b,"YXZ")).setPosition(e)}function Mn(t,e,n,u){const b=n.clone().sub(e),g=b.length()/u;return t.makeRotationFromQuaternion(Oa().setFromUnitVectors(Q1,b.normalize())).scale(xe(1,g,1)).setPosition(e)}function R1(t,e,n,u){const b=t.material.uniforms;if(b.left)for(const g of[5,8]){const l=n[g].elements,i=Math.max(0,l[13]-.091)+u,a=Math.exp(-13*i);(g===5?b.left:b.right).value.set((l[12]-.062*l[8])*e.scale.x,(l[14]-.062*l[10])*e.scale.z,a)}}function rr({mesh:t,rig:e,shadow:n,mat:u},b,g,l){const i=b.bike,a=i.seat??1,h=ae(mt*a),r=i.side||-1,m=i.phase==="mount"&&i.clock<i.approachTime,p=m?i.clock*mt*2.62:0,o=i.pedal?.965:.83,w=Ue(Math.abs(i.speed)*1.63),x=xe(r*.189*h,lt.pelvis+(o-lt.pelvis)*a+.052*h,a*(i.pedal?.145:.105));i.pedal&&(x.y-=.065*(1-w)*a,x.x+=.009*ae(i.crank)*w);const c=m?b.yaw:i.yaw;t.position.copy(b.p),t.rotation.set(i.grade||0,c,i.lean,"YXZ");const s=a*((i.pedal?-.264:-.192)+Ue((i.acceleration||0)*.012,-.072,.045))-.13*h;kn(e[0],x),kn(e[1],x,s),kn(e[2],xe(0,.54,0).applyMatrix4(e[1]),-.04,i.bar*.48);for(const f of[-1,1]){const v=f===-1?0:3,d=xe(f*.093,x.y-.003,x.z-.021),y=xe(f*.195,.524,-.196),k=xe(f*(.286-.085*w),.094+.266*w,.086-.128*w);i.pedal&&(k.set(f*.148,.403+f*.167*ge(i.crank),.078+f*.167*ae(i.crank)),f===r&&k.lerp(xe(f*.255,.094,.076),1-w)),i.sky&&(a<1&&(k.lerp(xe(f*.107,.094+.072*Math.max(0,f*ae(p)),f*.194*ae(p)),1-a),f!==r?(k.y+=.503*h,k.z-=.136*h):k.x+=f*.166*h),y.copy(Dt(d,k,xe(f*.075,0,-1),lt.thigh,lt.shin))),Mn(e[3+v],d,y,.437),Mn(e[4+v],y,k,.402),kn(e[5+v],k,0,-.113*f);const M=xe(f*lt.shoulder,lt.clavicle,-.007).applyMatrix4(e[1]),z=Yl(i,f,t.scale,xe());a<1&&z.lerp(xe(f*.251,x.y-.083,-f*.159*ae(p)),1-Ue(a*1.86));const S=Dt(M,z,xe(f*.91,-1,.41),lt.upper,lt.fore);Mn(e[9+v],M,S,.283),Mn(e[10+v],S,z,.24),e[11+v].makeScale(1/t.scale.x,1/t.scale.y,1/t.scale.z).multiply(K1().makeRotationY(i.bar)).setPosition(z)}u.uniforms.firstPerson.value=g?0:1,u.uniforms.afterDark.value=Number(l)||0,u.uniforms.affect.value.set(0,.14,0,.8),u.uniforms.expression.value.set(0,0,0,0),R1(n,t,e,0),n.material.uniforms.strength.value=.62,n.position.copy(b.p),n.position.y+=.01,n.rotation.y=c}const g1=t=>.091*(ge(t)-1)+Math.max(.069*ae(t),-.193*ae(t));function ci(t,e,n,u,b,g,l,i){var eo,to,oa,no,aa,Ao,sa,Tn,j0,L0,_n;const{id:a,mesh:h,mat:r,rig:m,shadow:p,shape:o}=t;if(!a&&!e){h.visible=p.visible=!1;return}h.visible=p.visible=!0;const w=t.extra,x=!a;w&&(u+=w.route.offset);const c=u+a*3.736,s=w?w.pose.activity==="dance"&&w.pose.focus>.35:b>.5&&(a===3||a===4||a===39||a===40);if(x){const pe=(eo=h.geometry)==null?void 0:eo.userData.wardrobe;pe&&h.geometry.setDrawRange(...e.daily?e.daily.kind==="eat"?pe.eat:pe.rest:pe.street)}if(x&&e.daily)return x2(t,e,b,kn,Mn,R1);if(x&&e.bike)return t.lastFootPos=null,rr(t,e,n,b);x&&(h.rotation.x=0,h.rotation.z=0);const f=x?null:(w==null?void 0:w.pose)||_0(a,u,b);if(f&&((oa=(to=e==null?void 0:e.daily)==null?void 0:to.foreground)!=null&&oa.call(to,f.x,f.y||0,f.z))){h.visible=p.visible=!1;return}const v=f==null?void 0:f.seat,d=a===19,y=a===33,k=a>=60&&a<=63,M=a>=60&&a<=73&&(!k||b>.5),z=((no=t.wear)==null?void 0:no.ease)??0,S=w?f.course??.672:F2(u,a),q=pe=>Ue(pe)**2*(3-2*Ue(pe)),F=w?f.activity==="eat"?f.focus:0:1,P=M?q((F-.58)/.31)*q((S-.482)/.064)*q((.866-S)/.079):0,L=(e==null?void 0:e.p)||((aa=r.uniforms.eye)==null?void 0:aa.value),T=L&&f?Math.hypot(L.x-f.x,L.y-(f.y||0),L.z-f.z):0;if(!x){const pe=!(e!=null&&e.p)||e.talking===a||T<=32&&(!g||(T<=3.2||Ba(g,f.x,(f.y??0)+.9,f.z,l))&&(T<=4||!(i!=null&&i(t,f,l)))),ye=((Ao=r.uniforms.figureScale)==null?void 0:Ao.value)??1;let qe=w?Math.max(3.3,3.7*ye):6.75*ye;ye<1&&((sa=r.uniforms.quality)==null?void 0:sa.value)<2&&(qe=Math.min(qe,(w?3.42:4.75)*ye));const en=w?w.talking:(e==null?void 0:e.talking)===a||((Tn=e==null?void 0:e.voice)==null?void 0:Tn.speaker)===a,kt=!pe||!en&&T>(t.low?qe:qe*(w?4.6/3.7:8.5/6.75));if(pe&&h.geometry.userData.pending&&(h.geometry=t.geometry(!0)),kt!==t.low){const Nt=t.geometry(kt);Nt&&(h.geometry=Nt,t.low=kt)}if(!pe){h.visible=p.visible=!1;return}}const V=x?e.foot||0:(f==null?void 0:f.step)||0,A=Ue(x?e.gait||0:((f==null?void 0:f.speed)||0)/1.04),I=x&&e.hop||0,N=e==null?void 0:e.voice,E=!w&&(N==null?void 0:N.speaker)===a,D=w?w.talking:E||(e==null?void 0:e.talking)===a,U=u-(t.last??u),B=Ue(U,0,.12);t.last=u,t.attention=(t.attention||0)+((D?1:0)-(t.attention||0))*(1-Math.exp(-B*7));const C=sf(a,u,w?1-f.focus:t.attention,t,B,k&&!M?"probe":void 0);M&&(t.response=(t.response||0)+(t.attention-(t.response||0))*(1-Math.exp(-B*3.91)));const W=M?R2(S,F,t.response):null,H=(W==null?void 0:W.lift)||0,R=w?D||f.chat?1:P:C!=null&&C.chat?1:P;wa.has(C==null?void 0:C.job)&&(C.pitch=-.19-.51*C.active+.07*C.lift,C.yaw=.062*ae(C.c*.92));const{x:Z=0,y:j=0,z:O=0,yaw:X=0}=f||{},K=Ue(x?(e.speed-2)/2:(f.speed-1.65)/1.28),ee=x?Ue((1.57-(e.eye??1.57))/.504):0,_=x?e.p:xe(Z,j,O),G=t.lastFootPos?Math.hypot(_.x-t.lastFootPos.x,_.z-t.lastFootPos.z):0,Y=V-(t.lastStep??V),$=x&&n&&e.v&&Math.hypot(e.v.x,e.v.z)>.13?Math.atan2(-e.v.x,-e.v.z):null;if(!x||!n||!t.lastFootPos||G>1.8||Y<0)h.rotation.y=x?$??e.yaw:X;else if($!==null){const pe=$-h.rotation.y;h.rotation.y+=Math.atan2(ae(pe),ge(pe))*(1-Math.exp(-B*24))}const te=x?Y>1e-4&&Y<1.7&&G<1.9?G/Y:0:(f==null?void 0:f.stride)??(w==null?void 0:w.route.stride)??(a===17?21.41/30:22.4/30);t.lastStep=V,(t.lastFootPos??(t.lastFootPos=xe())).copy(_),h.position.copy(_);const le=h.rotation.y,oe=ge(le),J=ae(le),Q=V*mt;if(x&&!n){const pe=.281+.065*Ue(-e.pitch);h.position.x+=pe*J,h.position.z+=pe*oe}const re=ae(c*1.61),se=w==null?void 0:w.route.console,ie=se?Ai(u-w.route.offset,se,t.exchange??(t.exchange={})):null,ne=se?ie.side*ie.turn:0,me=se?(.5+.5*ae(c*.94+.6*ge(.46*c)))**7:0,ve=!d&&!v&&!s&&!C&&!M&&!k&&a!==1&&a!==21&&a!==27&&a!==33,be=ve?(1-A)*(1-ee):0,Se=a%2?1:-1,je=be*(.026*Se+.014*ae(c*.68)+.005*ge(c*1.13)),Pe=ge(Q-.24),Ge=ae(Q-.14),_e=v||d?0:(1-A)*(.011*ae(c*.84)+.008*ge(a*4.56)),Qe=s&&(w!=null&&w.festival)?(j0=r.uniforms.fair)==null?void 0:j0.value:null,Xe=Qe?w.route.seed:0,Fe=Qe?Qe.y*Math.PI+Xe%2*Math.PI+.21*ae(Xe):6.702*c,qt=Qe?(.69+.27*ae(Xe*3.53))*(1-.34*Qe.z):1,ut=se?.006*ae(c*.81)+.011*ne:s?.058*qt*ae(Fe):v&&M?.006*ae(.86*c)*(1-.42*H):_e+je-(.039-.02*K)*A*Ge,Pn=v||d?0:_e*.97+.97*je-(.052-.023*K)*ae(Q+.19)*A,Jo=s?-.028+.026*qt*ge(2*Fe):-A*(.037+.028*ge(Q*2-.57)+K*(.008+.026*ae(2*Q-.31)-.018*ge(Q*2))),_a=se?.012+.009*ie.turn:v?.025:d?0:ee*.132+.014*(1-A),c0=xe(d?0:ut,d?.643:v?v/h.scale.y+.094:o.pelvis-.317*ee+Jo-.009*be,_a),Je=!!(w!=null&&w.route.dj),ea=se?-.109+.012*ae(c*1.67)-.027*me+.082*ie.turn:Je?-.19+.03*ge(2*Fe):d?.815+.007*ae(1.68*c):v?(M?-.064-.028*W.focus-.082*H:-.166)-((C==null?void 0:C.lean)||0)+.014*ae(1.62*c):-.026-((C==null?void 0:C.lean)||0)-.18*K-.066*ve*A-.028*be-.46*ee-.009*re-(a===1?.391:k&&!M?.093:a===27?.184:y?.096:M?.043*W.focus+.094*H:0),rn=e&&!x?e.p.clone().sub(h.position):null,X0=rn?Ue((4.4-rn.length())/2.7):0,cn=X0?Math.atan2(-rn.x,-rn.z)-le:0,l0=Math.atan2(ae(cn),ge(cn)),Wt=(M?1-W.focus:1-((C==null?void 0:C.sipFocus)||0))*Math.max(t.attention,(w?.13+.34*(1-f.focus):a===1?.13:C?.12:1)*X0*Ue((2.52-Math.abs(l0))/.79)),Y0=rn?Math.atan2(rn.y+(e.eye||1.57)-(c0.y+.64)*h.scale.y,Math.hypot(rn.x,rn.z)):0,Z0=se?-.274*ne+.023*ae(1.7*c):((C==null?void 0:C.turn)||0)+.038*ae(1.7*c)+(.116+.041*K)*A*Pe+Se*.053*be+(s?.209*qt*ae(Qe?Fe*.5-.36:4*c):0)+Wt*Ue(l0*.38,-.48,.48),Po=a===20&&ae(c*1.46)>.18||D&&!N?1:R,Wa=se?ie.lips:E?N.open:(Po?Ue(.37+.28*ae(29*c)+.29*ae(15.8*c)+.18*ge(43*c))*Po:0)+(M?W.lip*(1-Po):0),ta=se?.088+.35*ie.listen+.2*ie.voice:((C==null?void 0:C.smile)||0)+.37*R+t.attention*.45*(1-R)+(M?.2:.064)*ge(c*2.23),$a=se?.13*me+.42*ie.listen+.32*ie.voice*(1+ge(c*8)):(.45+.48*ge(8.35*c))*(D?1:R)+.115*ae(c*3.16)*(D?0:1-R),K0=a===1||y||M?0:(C==null?void 0:C.cupArm)!=null?.28:C?.77:v?.32+.26*ae(14.6*u+a):.2+.058*ae(1.8*c)+A*(.16+.066*ge(Q*2-.83))+.43*K;r.uniforms.affect.value.set(ta,$a,M?1:0,se?0:K0);const f0=(u+a*.658)%(3.14+a%5*.36+z),p0=q(f0/.077)*(1-q((f0-.102)/.138));r.uniforms.expression.value.set(Wa,p0,.12*Math.tanh(ae(c*1.87)*6)+.05*ae(c*4.2)-Wt*Ue(l0*.52,-.7,.7),Ue(Y0,-.6,.6)*Wt),kn(m[0],c0,0,se?-.06*ne:d?0:-Z0*.67-.035*A*ge(Q+.14),Pn);const Sn=e==null?void 0:e.v,So=x&&Sn?Math.max(.01,Math.hypot(Sn.x,Sn.z)):1;x&&So>.035&&(t.trackX=Sn.x/So,t.trackZ=Sn.z/So);const Q0=x&&t.trackX!=null&&G<1.8&&Y>=0,Lt=Q0?t.trackX*oe-t.trackZ*J:0,ln=Q0?t.trackX*J+t.trackZ*oe:-1,P0=t.legs??(t.legs=[{},{}]);let S0=0;const na=!!(w!=null&&w.route.hallRun),Gn=x?e.onStairs:na&&y2(_.x),gn=(x?e.onGallery:na)?qi(_.x,_.z):0,J0=(!Gn||gn)&&!v&&!d&&!s&&!I&&(!x||n),An=J0&&t.grounded&&U>=0&&U<.2&&G<.68&&Y>=0&&Y<.61;t.grounded=J0;for(let pe=0;pe<2;pe++){const ye=pe*2-1,qe=P0[pe],en=(qe.upper??(qe.upper=xe())).set(o.hip*ye,0,0).applyMatrix4(m[0]),kt=Gn?.4+.17*K:x?.86+.45*K-.33*ee:.74666667,Nt=Ue(te||kt,.27,1.34),Mt=Is(V,ye,A,K,Nt,Gn||gn===1,ee);if(gn>0&&gn<1){const zt=Is(V,ye,A,K,Nt,!0,ee),fn=Mt.raise-g1(Mt.roll),Ce=zt.raise-g1(zt.roll),Ne=Mt.roll+=gn*(zt.roll-Mt.roll);Mt.rock=(Ne>0?-.069:.193)*(1-ge(Ne))-.091*ae(Ne),Mt.raise=fn+gn*(Ce-fn)+g1(Ne)}const{lead:jn,roll:dt,raise:u0,wave:bt}=Mt,Ye=o.stance*(1-.41*A)+.04*ee+.016*A*bt*bt,Oe=(.023+.011*ae(3.7*a)+be*.019)*ye*(1-A),rt=(qe.foot??(qe.foot=xe())).set(ye*(v?.131:Ye)+Lt*jn/h.scale.x,.091,v?-.392+ye*.043:ln*jn/h.scale.z+Oe-.039*ee);if(se){const zt=se===2?-ye:ye;rt.set(ye*(.125+.012*zt)/h.scale.x,y0.footrest/h.scale.y+.091,-(.373+.024*zt)/h.scale.z)}d&&rt.set(.113*ye,.635,-.809),v&&M&&rt.set(ye*(a===73?.164:.12),.091,-.321-ye*(a===72?-.043:.043)),a>=102&&!w&&(a===103?rt.set(ye*.107,.206+.04*ae(u*4.2+ye),-.327+.081*ge(u*4.2+ye)):rt.set(ye*.209,.091,-.157-.043*ye));const Wn=-(.115-.066*A)*ye;if(J0?w2(qe,h,V,ye,Mt,Wn,An):(qe.yaw=Wn,rt.x+=Lt*Mt.rock/h.scale.x,rt.z+=ln*Mt.rock/h.scale.z),gn){const zt=h.position.x+oe*rt.x*h.scale.x+J*rt.z*h.scale.z,fn=ae(le+qe.yaw),Ce=zt+fn*h.scale.z*((fn>0?-.193:.069)*ge(dt)-.091*ae(dt));rt.y+=(k2(Ce,bt)-_.y+I)/h.scale.y}else if(Gn){const zt=e.p.z-J*rt.x+oe*rt.z;rt.y+=(e.homeStairs?Ue(Math.ceil((zt-15.25)*4),0,20):Ue(Math.ceil((-1.9-zt)*3.75),0,30))*.16-e.p.y+I}if(rt.y+=u0+I*(pe?.44:.17),qe.ankle=dt,A>0&&(!Gn||gn)&&!v&&!d&&!s){const zt=o.thigh+o.shin-.004,fn=Math.sqrt(Math.max(0,zt*zt-(en.x-rt.x)**2-(en.z-rt.z)**2)),Ce=en.y-rt.y-fn-S0,Ne=Ue((Ce+.017)/.034);S0+=Math.max(0,Ce)+.017*Math.min(Ne,1-Ne)**2*2}}c0.y-=S0,m[0].setPosition(c0),kn(m[1],c0,ea,d?-.13:Z0,-Pn*.61+.34*je),d||m[1].scale(xe(1,1+.0033*re,1+.009*re));const Jt=xe(0,d||e!=null&&e.strike?.54:o.chin,d?0:-.009-.012*be).applyMatrix4(m[1]);ve&&(Jt.y+=S0*.28+A*.008*ge(Q*2-.52),Jt.x-=ut*.26);const A0=t.attention*.073*ae(7.3*c)+.023*ae(c*1.93)+.058*R*ge(7*c)+(M?(-.346*W.focus+.171*H)*(1-R):0),T0=se?(-.025-.32*me)*(1-ie.look)+.027*ge(2.1*c)+ie.nod+.023*ie.voice*ge(6*c):Je?-.32+.12*ge(.28*Fe)+.048*ge(2*Fe):d?.29+A0*.47:x?Ue(e.pitch,-.64,.51)*.52:(C?C.pitch:a===1?-.663:k&&!M?-.53:a===5||y||a===27?-.32:v?-.185:-.07)*(1-Wt)+Wt*Ue(Y0,-.43,.44)+A0;if(se){const pe=.087*ae(c*.72)+.048*Math.tanh(4*ge(c*1.1)),ye=ie.side*ie.look;kn(m[2],Jt,T0,-ye*1.245+pe*(1-ie.look),.028*ae(c*1.14)-.044*ne);const qe=r.uniforms.expression.value;qe.z=.81*ye+.19*ae(c*2.34)*(1-ie.look),qe.w=(.145-.65*me)*(1-ie.look)-.08*ie.listen}else kn(m[2],Jt,T0,(d?-.486:C?C.yaw:M?(.168+.045*ae(c))*(1-H)*W.focus+(.21+(a%2?-.47:.07)+.149*ae(c))*(1-W.focus):(.157-.11*A)*ae(c*.71)+Z0*(.61-.43*A))*(1-Wt)+Wt*Ue(l0,-1.41,1.41),-ut*.74+.025*ae(.87*c));if(wa.has(C==null?void 0:C.job)){const pe=C.active*(1-Wt);r.uniforms.expression.value.w-=pe*.73,r.uniforms.expression.value.z+=pe*.13*ae(1.06*C.c)}d||m[2].scale(o.headScale??xe(o.head,o.head,o.head));const At=M?q2(W,a,c,z,c0,m[2],!w&&a>=70):null;if(At){const{mid:pe,endPoint:ye,open:qe,portion:en}=At;r.uniforms.pinch.value.set(pe.x,pe.y,pe.z,-qe),r.uniforms.strand.value.set(ye.x,ye.y,ye.z,en);const kt=r.uniforms.expression.value,Nt=At.bowl.clone().lerp(At.target,.72-.41*H);Nt.applyMatrix4(K1().copy(m[2]).invert()).sub(xe(0,.104,-.078));const Mt=W.focus*(1-.41*t.attention),jn=Math.max(.168,-Nt.z);kt.z=kt.z*(1-Mt)+Mt*Ue(Nt.x*1.7/jn,-.75,.75),kt.w=kt.w*(1-Mt)+Mt*Ue(Nt.y*1.63/jn,-.99,.56);const dt=q((S-.219)/.043)*q((.333-S)/.028);kt.y+=.18*dt*W.ready*(1-kt.y)}for(let pe=0;pe<2;pe++){const ye=pe*2-1,qe=pe*3,en=3+qe,{upper:kt,foot:Nt,ankle:Mt}=P0[pe];kt.y-=S0;const jn=Dt(kt,Nt,xe(ye*(.101+.19*ee+(se?.012:v?M?a===73?.057:.025:.16:0)),0,-1),o.thigh,o.shin);Mn(m[en],kt,jn,Vt.thigh),Mn(m[en+1],jn,Nt,Vt.shin),kn(m[en+2],Nt,d?1.18:Mt,P0[pe].yaw,0);const dt=ye*ge(Q-.31)*A,u0=ye*ae(Q-.31)*A,bt=xe(ye*(o.shoulder-.005*be),o.clavicle+.006*dt+.007*K+.003*re-be*(.008+.004*ye*Se),-.007-.017*dt-.011*be).applyMatrix4(m[1]);if(se){N2(t,bt,pe,c,Mn,ie);continue}if(y&&pe===1){y3(t,bt,u);continue}if((C==null?void 0:C.cupArm)===pe){i3(t,bt,pe,C);continue}let Ye=-.113+dt*(.326+.294*K)-.184*K-.029*be*ye*Se,Oe=.26+.103*A+.985*K+.14*dt+.64*ee+.095*u0+be*(.041*ge(c*.98)+.062*ye*Se);if((v||a===5)&&(Ye=.28,Oe=1.41+.118*ae(c*2.86+pe)),s){const Ee=Fe*(Qe&&Xe%5<2?.5:1),nt=Qe&&pe===Xe%2?.5+.5*ge(.26*Fe+Xe):0;Ye=(a===3?.52:1.18)+.35*qt*ae(Ee+pe*Math.PI),Oe=1.38+.37*qt*ae(Ee-.15+pe),Qe&&(Ye=Ye*qt+.79*nt+.115*ge(Xe+pe),Oe=.66+.46*Oe-.39*nt)}if(w&&!C&&!M&&f.activity==="chat"&&pe===(z>0?1:0)){const Ee=f.focus*(.53+.46*ae(c*2.7+z));Ye+=.51*Ee,Oe+=.95*Ee}a===21&&(Ye=-.63,Oe=.34),a===22&&(Ye=.42,Oe=.97),a===27&&(Ye=.584+.18*ae(3.61*u+pe),Oe=.847),a===26&&pe===1&&(Ye=.461,Oe=1.104+.11*ae(u)),a===7&&pe===1&&(Ye=.506,Oe=1.575),(a===20||a===24||a===28)&&pe===1&&(Ye=.416,Oe=1.49),(a===41||a===43)&&(Ye=.41+.07*ae(c*3.17+pe),Oe=1.11+.083*ge(13.4*c+pe)),a===42&&(Ye=.44,Oe=pe?1.21+.093*ae(c*2.86):1.54),a===34&&(Ye=.63+.29*ae(u*3+pe),Oe=.97),a>=35&&a<=38&&pe===1&&(Ye=.256,Oe=1.45+.16*ge(u*3+a)),a===23&&pe===1&&(Ye=.31,Oe=1.48),pe===0&&!d&&a!==21&&(Ye+=t.attention*(.39+.21*ae(4.8*c)-Ye),Oe+=t.attention*(1.18+.27*ge(5.6*c)-Oe)),Ye+=.032*ae(1.28*c+pe)+.41*ee;const rt=(x?.054:.05)+.017*K+.026*ee+.007*ge(c*1.2+pe)+(Qe?.046+.03*ae(Fe*.5+pe+Xe):0)+be*(.009+.005*ye*Se)-.01*dt,Wn=v?.074:.014+.022*A+.042*K+.025*dt+.007*be*ye*Se,zt=Math.sqrt(o.upper**2-rt**2),fn=Math.sqrt(o.fore**2-Wn**2),Ce=bt.clone().add(xe(ye*rt,-zt*ge(Ye),-zt*ae(Ye))),Ne=Ce.clone().add(xe(-ye*Wn,-fn*ge(Oe+Ye),-fn*ae(Oe+Ye)));let Tt=Ye+Oe*.86+.139*u0+.048*be*ae(c*1.52+ye);if(Je){const Ee=.31*Fe+pe*Math.PI,nt=.5+.5*Math.tanh(3*ae(Ee)),Ln=.083*(4*nt*(1-nt))+.006*(1+ae(Fe*2+.36*pe)),oo=-1.02+.096*(pe?3-nt:6+nt);Tt=1.095+.15*nt,Ne.set(oo,1.03+Ln,-6.56+.051*nt),Ne.sub(h.position).applyAxisAngle(xe(0,1,0),-le).divide(h.scale),Ne.sub(xe(-ye*.015,-.133,-.018).applyEuler(new Kt(Tt,-ye*.16,0,"YXZ"))),Ce.copy(Dt(bt,Ne,xe(ye*.57,-1,.17),o.upper,o.fore))}if(a===23&&pe===1){const Ee=q((ae(.91*u)-.26)/.47);Ne.lerp(Jt.clone().add(xe(.124,-.036,-.044)),Ee),Ne.z-=.11*Ee*(1-Ee),Ce.copy(Dt(bt,Ne,xe(.57,-1,.061),o.upper,o.fore)),Tt+=(2.99-Tt)*Ee}if(d&&(Ce.set(ye*.224,.79,.14),Ne.set(ye*.18,.859+.006*ae(c*1.53),-.095),Tt=1.62),a===21&&(Ce.set(ye*.163,.981,.166),Ne.set(ye*.043,.824,.174),Tt=.21),v&&!(a===7&&pe===1)&&a!==24&&a!==28&&a!==20&&a!==23){const Ee=.008*ae(c*28+2.82*pe)*Ue(.5+.9*ae(c*2.1)),nt=pe?1:1-q(t.attention);Ne.lerp(xe(ye*.116,(a<=12?.838:.818)/h.scale.y+Ee,-.406),nt),Ce.copy(Dt(bt,Ne,xe(ye*.37,-1,.61),o.upper,o.fore)),Tt+=(1.501-Tt)*nt}if(a===1){const Ee=u*1.83,nt=(1-ge(Ee))*.5,Ln=t.attention,$n=nt**3,oo=.5+.5*ae(Ee*2),ce=pe?xe(15.284+.032*$n,.979+.058*$n+.006*oo+.052*Ln,-3.142+.014*$n):xe(15.29+.003*oo,1.003+.008*$n,-3.028+.007*$n);ce.sub(h.position).applyAxisAngle(xe(0,1,0),-le).divide(h.scale);const he=m[11+qe];he.makeRotationFromEuler(new Kt(pe?.38+.08*$n:.14,pe?.51:-.25,pe?-.25:.17,"YXZ")),Ne.copy(ce).sub((pe?W1:S1).clone().applyMatrix4(he)),Ce.copy(Dt(bt,Ne,xe(ye*.92,-.72,.39),o.upper,o.fore)),he.setPosition(Ne)}if(M&&(Tt=0,Ne.copy(pe?At.wrist:At.cradle),Ce.copy(Dt(bt,Ne,xe(ye*(pe?1.02:.91),-1,pe?-.18:.22),o.upper,o.fore))),x&&e.strike&&pe===1){const Ee=e.swing,nt=xe(12.552,.884-.016*Ee,-3.168+.028*Ee);Tt=1.11,nt.sub(h.position).applyAxisAngle(xe(0,1,0),-le).divide(h.scale),Ne.copy(nt).sub(xe(-.015,-.122,-.025).applyEuler(new Kt(Tt,-.16,0))),Ce.copy(Dt(bt,Ne,xe(.75,-1,.4),o.upper,o.fore))}wa.has(C==null?void 0:C.job)?Tt=t3(t,pe,C,bt,Ce,Ne):C&&(Tt=rf(t,u,pe,C,Jt,bt,Ce,Ne,Tt)),Mn(m[9+qe],bt,Ce,.283),Mn(m[10+qe],Ce,Ne,.24);const pn=C||a===1||M||k;if(a!==1)if((L0=C==null?void 0:C.support)!=null&&L0[pe])m[11+qe].copy(C.support[pe]);else if(M){const Ee=Ce.clone().sub(bt).normalize(),nt=Ne.clone().sub(Ce),Ln=Oa().setFromUnitVectors(Ee,nt.clone().normalize());Ln.multiply(Oa().setFromUnitVectors(Q1,Ee)),m[10+qe].makeRotationFromQuaternion(Ln).scale(xe(1,nt.length()/.24,1)).setPosition(Ce),m[11+qe].makeRotationFromQuaternion(pe?At.right:At.left).setPosition(pe?At.grip:At.bowl)}else{const Ee=ve&&!(e!=null&&e.strike)?1-t.attention:0,nt=Ee*(.117*dt+.067*u0+.064*be*ge(c*.94+pe)),Ln=Ee*(.06*u0-.031*dt+.038*be*ae(c*1.28+pe));kn(m[11+qe],Ne,Tt,pn?0:-ye*(.16+.31*K+nt),pn||v||d?0:ye*(.032-.18*K+Ln))}}x&&((_n=e==null?void 0:e.doors)!=null&&_n.reach)&&z3(t,e,n,Mn),r.uniforms.firstPerson.value=x&&!n?1:0,r.uniforms.afterDark.value=Number(b)||0,R1(p,h,m,I),p.visible=!d,p.position.copy(h.position),p.position.y+=.014-I,p.rotation.y=h.rotation.y,p.material.uniforms.strength.value=.66-I,Gn&&(p.position.y=(gn?M2(_.x):Math.ceil((e.p.y-I)/.16)*.16)+.013)}function xf(t,e={},n=gf,u=!1,b=[],g=!1){const l=new wt;l.userData.pending=!0;const i=[];function a(D,U,B){var W;const C=(W=e.eye)==null?void 0:W.value;return!C||!zs(b,C,U.x,U.y??0,U.z)?!1:B===null||zs(b,C,U.x,U.y??0,U.z,B)?!0:(i.push(D),!1)}const h=new Et;h.name="Shift workers",t.add(h);const r=new s0(1.24,1.68).rotateX(-mt/2),m=br(h),p=[0,1,2,3,4,5,6,7,8,7,3,4,8,5,4,7,2,1,8,8,7,7,7,6,6,7,7,7,7,7,2,8,6,8,7,6,3,4,5,7,2,6,7,4,2,7,8,7,4,3,8,5,6,7,2,7,8,2,6,7,6,7,4,5,2,7,4,3,6,7,8,5,6,3,2,7,6,3,4,5,6,7,4,2,7,8],o=new Map,w=new Map;function x(D,U,B,C=!1){const W=ri(D,U,B,C);if(u){W.userData.recipe=[D,U,B,C];for(const H of[W.index,...Object.values(W.attributes)])H.onUpload(function(){this.array=null})}return W}let c=1/0;const s=new Set,f={value:null},v={value:0};typeof document<"u"&&new zi().load("./cover/hem.webp",D=>{D.colorSpace=H1,D.flipY=!1,D.anisotropy=8,f.value=D,v.value=1});function d(D,U,B){const C=(B==null?void 0:B.route.seed)||U,W={102:8,103:6,104:7,105:8,86:4,87:2,88:7,89:6,90:8,91:7,92:2,93:5,94:8,95:7,96:6}[U]??p[U]??(U%2?7:6),H=W%2===1||U===55,R=B?W3(C,hn.get(U),B.riding,H):null,Z=Array.from({length:15},K1),[j,O,X]=La[U]||J1[W],K=new tt((R==null?void 0:R.dye)??"#"+j),ee=new tt((R==null?void 0:R.denim)??"#"+O),_=new tt((R==null?void 0:R.edge)??"#"+X);if(!B&&U>=9&&!La[U]){const Pe=new tt(.96+.65*ge(U*1.31),1+.59*ae(2.31*U),1+.64*ge(5.21*U));K.multiply(Pe),ee.multiply(Pe)}const G=U===0?xe(1,1,1):ii[U]?xe(...ii[U]):xe(.974+.059*ae(U*2.71),.996+.077*ae(U*2.13),.962+.068*ge(U*1.125));R&&!B.riding&&G.set(R.chest,R.waist,R.limbs);const Y=.88+.132*ge(C*1.95),$=xe(Y,Y*(.934+.075*ae(3.67*U)),Y*(.876+.09*ge(1.431*U)));R&&$.set(1,.97-.106*R.warmth,.936-.218*R.warmth).multiplyScalar(R.tan);const te=(R==null?void 0:R.pattern)??(U===33?24:U===19||U===31?18:U>=60&&U<=79?[0,3,4,0,1,0,17,0,2,-14,0,3,1,0,0,0,3,0,4,1][U-60]:0),le=R?+R.elder:+[19,21,27,31,105].includes(U),oe=[1,21,25,26,27,29,34].includes(U)?.71:0,J=U>=60&&U<=73,Q=new yt({glslVersion:M0,defines:{...J?{DINER:1}:{},...e.lightTiles?{LIGHT_CELLS:1}:{}},uniforms:{...e,castSkin:f,plateLoaded:v,hasSlate:{value:ir.has(hn.get(U))&&!(B!=null&&B.riding)?1:0},reliefPlate:{value:L3()},keyDown:{value:new on},...J?{pinch:{value:new on},strand:{value:new on}}:{},plateIndex:{value:(R==null?void 0:R.portrait)??nr(U,!H)},fit:{value:G},complexion:{value:$},character:{value:new on(le,te,oe,R?1+R.ease:0)},expression:{value:new on},affect:{value:new on},outfit:{value:K},denim:{value:ee},edging:{value:_},rig:{value:Z},firstPerson:{value:0},helmetOn:{value:0},afterDark:{value:0}},vertexShader:vf,fragmentShader:n+`
`+bf}),re=U>=60&&U<=73?"meal":U>=74&&U<=82?"street":U>=83?"trade":"model",se=La[U]||U===7?"character"+U:re+W+(_0(U).seat?"seat":"stand")+(sr.has(U)?"short":"long")+(hn.has(U)?":"+hn.get(U):""),ie=J&&U>=64&&W!==2?se.replace("seat","stand"):se;g&&!B&&!w.has(ie)&&w.set(ie,U);function ne(Pe){const _e=(Pe?ie:se)+(B!=null&&B.riding?"Ride":"")+(Pe?"Low":"High");if(!o.has(_e)){if(!Pe&&U!==0){if(!c)return null;c--}const Qe=Pe&&!B?w.get(ie)??U:U,Xe=x(W,Qe,Pe,!!(B!=null&&B.riding));Xe.userData.lastSeen=0,o.set(_e,Xe)}return o.get(_e)}const me=g&&U!==0&&!B,ve=new Re(me?l:ne(U!==0),Q);ve.name=D,ve.visible=!me,h.add(ve);const be=(B==null?void 0:B.route.height)??_0(U).height,Se=b2(U,H,G,be);Se.headScale=xe((R==null?void 0:R.faceWidth)??1,(R==null?void 0:R.faceHeight)??1,1).multiplyScalar(Se.head),ve.scale.set(Se.width,be,Se.depth),Q.uniforms.contour={value:xe(Se.rib,Se.pelvic,H?1:0)};const je=new Re(r,new yt({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.66},left:{value:xe()},right:{value:xe()}},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float strength;uniform vec3 left,right;
    float contact(vec3 foot){
      vec2 d=(p-foot.xy)*vec2(14.,7.);
      return foot.z*exp(-dot(d,d));
    }
    void main(){
      float a=.37*exp(-dot(p,p)*17.)+.86*(contact(left)+contact(right));
      gl_FragColor=vec4(.003,.004,.006,strength*min(1.,a));
    }`}));return h.add(je),{id:U,mesh:ve,mat:Q,rig:Z,shadow:je,fit:G,geometry:ne,low:U!==0,male:H,shape:Se,extra:B,wear:R}}const y=Ni.map(([D],U)=>d(D,U)),k=U3(),M=[],z=[],S=[];let q;function F(D,U,B){var W;if(D!=null&&D.bike&&!q){const H=ri(0,0,!1,!0),R=H.attributes.position.count;H.setAttribute("paintId",new W0(new Uint8Array(R),1)),H.setAttribute("uv",new Ke(new Float32Array(R*2),2)),q=new Re(H,y[0].mat),q.name="Lan · Mũ bảo hiểm",y[0].mesh.add(q)}q&&(q.visible=!!(D!=null&&D.bike)),y[0].mat.uniforms.helmetOn.value=D!=null&&D.bike?1:0;const C=(W=D==null?void 0:D.bike)==null?void 0:W.traffic;for(const H of S)H&&(H.mesh.visible=H.shadow.visible=!1);if(C){for(const H of C)if(H.visible){if(B&&!Ba(B,H.x,H.y+.82,H.z,null))continue;const R=H.style;let Z=S[R];if(!Z){const j={riding:!0,route:{seed:40+R,height:1}};Z=S[R]=d("Skyway · Giao hàng",[18,17,40,39][R%4],j),Z.passenger={p:xe(),bike:H},Z.shadow.visible=!1}Z.mesh.visible=!0,Z.passenger.bike=H,Z.passenger.p.set(H.x,H.y,H.z),rr(Z,Z.passenger,!0,U)}}}function P(D,U,B,C,W){var Z,j;const H=k.sample(D,U,B);for(const O of M)O.actor.low||z.push(O),O.actor.mesh.visible=O.actor.shadow.visible=O.drawn=!1;M.length=0;const R=$3(H,(Z=D==null?void 0:D.p)==null?void 0:Z.y,((j=e.quality)==null?void 0:j.value)===0);for(const O of H){if(M.length>=R)break;const X=O.pose;if(C&&O.d>5&&!Ba(C,X.x,X.y+.87,X.z,W))continue;const K=O.actor??(O.actor=d(O.route.name,O.route.id,O));C&&O.d>4&&(D==null?void 0:D.talking)!==K.id&&a(K,X,W)?K.mesh.visible=K.shadow.visible=!1:ci(K,D,!1,U,B,null),O.drawn=!0,M.push(O),K.low||(s.add(K.mesh.geometry),K.mesh.geometry.userData.lastSeen=U)}for(const O of z)if(!O.drawn){const X=O.actor;X.mesh.geometry=X.geometry(!0),X.low=!0,X.lastFootPos=null}z.length=0}const L=ef(h,y[1].mat);typeof document<"u"&&mf(y[0]).catch(D=>console.warn("Using base player mesh",D));function T(D,U,B,C,W,H=null){i.length=0,c=u&&W?1:1/0,L(D,B),m(D,B),s.clear();for(const R of y)ci(R,D,U,B,C,W,H,a),R.low||(s.add(R.mesh.geometry),R.mesh.geometry.userData.lastSeen=B);P(D,B,C,W,H),F(D,C,W);for(const[R,Z]of o)R.endsWith("High")&&!s.has(Z)&&Math.abs(B-Z.userData.lastSeen)>4&&(o.delete(R),Z.dispose())}const V=ul(b);T.eyeFocus=(D,U,B,C,W)=>V(D,y,M,U,B,C,W);const A=[];let I=0,N=!1;function E(D,U,B){if(D.low||!D.mesh.visible||D.id===B)return;const C=D.mesh.position;if((C.x-U.x)**2+(C.z-U.z)**2<2.35**2)return;const W=D.geometry(!0);W&&W!==D.mesh.geometry&&(A.push(D.mesh,D.mesh.geometry),D.mesh.geometry=W)}return T.beforeMirror=(D,U,B)=>{const C=y[0].mat.uniforms.firstPerson;if(I=C.value,C.value=0,N=!0,B&&u){for(let W=1;W<y.length;W++)E(y[W],D,U);for(const W of M)E(W.actor,D,U)}},T.afterMirror=()=>{if(N){for(let D=0;D<A.length;D+=2)A[D].geometry=A[D+1];A.length=0,y[0].mat.uniforms.firstPerson.value=I,N=!1}for(let D=0;D<i.length;D++){const U=i[D];U.mesh.visible=U.shadow.visible=!1}},T.restore=()=>{if(!u)return;const D=new Map;for(const[U,B]of o){if(B.index.array)continue;const C=x(...B.userData.recipe);C.userData.lastSeen=B.userData.lastSeen,D.set(B,C),o.set(U,C)}for(const{mesh:U}of y)U.geometry=D.get(U.geometry)??U.geometry;for(const U of S)U&&(U.mesh.geometry=D.get(U.mesh.geometry)??U.mesh.geometry);for(const U of[...k.crowd,...k.dancers])if(U.actor){const{mesh:B}=U.actor;B.geometry=D.get(B.geometry)??B.geometry}},T}const li=`
uniform highp sampler3D fcProbeVolume;
uniform sampler2D fcLightmapLit;
uniform sampler2D fcLightmapShed;
uniform vec3 fcProbeOrigin;
uniform vec3 fcProbeSize;
uniform float fcProbeStep;

// R holds sqrt(DC / 4). GBA hold first-order SH divided by DC, packed [-2,2].
// Bands in Y are R, G, B for the powered state followed by R, G, B with shedding.
float fcProbeBand(vec3 uvw, float band, vec3 n) {
  vec4 sh = texture(fcProbeVolume, vec3(uvw.x, (uvw.y + band) * (1. / 6.), uvw.z));
  return 4. * sh.r * sh.r * max(.04, 1. + dot(n, sh.gba * 4. - 2.));
}
vec3 fcState(vec3 p, vec3 n, float band) {
  return vec3(fcProbeBand(p, band, n), fcProbeBand(p, band + 1., n), fcProbeBand(p, band + 2., n));
}
vec3 probeGI(vec3 p, vec3 n, float shed) {
  // Bias towards the lit side of the surface. Clamp to voxel centres before
  // stacking bands, to prevent cross-channel filtering at the volume boundary.
  vec3 ijk = (p - fcProbeOrigin) / fcProbeStep + n * .30;
  vec3 coord = (clamp(ijk, vec3(0.), fcProbeSize - 1.) + .5) / fcProbeSize;
  vec3 a = fcState(coord, n, 0.);
  if (shed <= .0001) return a;
  return mix(a, fcState(coord, n, 3.), min(1., shed));
}
vec3 districtGI(vec3 p, vec3 n, vec2 uv, float shed) {
  if (min(uv.x, uv.y) < 0.) return probeGI(p, n, shed);
  vec4 a = texture(fcLightmapLit, uv);
  if (a.a < .95) return probeGI(p, n, shed);
  if (shed <= .0001) return 4. * a.rgb * a.rgb;
  vec3 b = texture(fcLightmapShed, uv).rgb;
  return 4. * mix(a.rgb * a.rgb, b * b, clamp(shed, 0., 1.));
}
`;function cr(t){return t.minFilter=t.magFilter=ko,t.generateMipmaps=!1,t.needsUpdate=!0,{value:t}}const yf="./",wf="?b=882d8d59b30c";async function Zo(t,e="auto"){const n=await fetch(yf+t+wf,{priority:e});if(!n.ok)throw Error(t+" HTTP "+n.status);return n}function es(t){if(t.version!==1||!Number.isInteger(t.size)||t.size<1||t.grid.length!==3||!t.grid.every(e=>Number.isInteger(e)&&e>0)||!(t.step>0))throw Error("Wrong GI format")}async function q1(t){const e=await(await Zo(t+"bake.json")).json();es(e);const[n,u,b]=await Promise.all(["lit","shed","sh"].map(async g=>new Uint8Array(await(await Zo(t+g+".bin")).arrayBuffer())));return{meta:e,lit:n,off:u,volume:b}}async function kf(t,e){if(!globalThis.DecompressionStream)return q1(t);try{const u=(await Zo("fast/"+e+".pack")).body.pipeThrough(new DecompressionStream("gzip")),b=new Uint8Array(await new Response(u).arrayBuffer()),g=b.indexOf(10);if(g<1||g>4096)throw Error("Missing bake header");const l=JSON.parse(new TextDecoder().decode(b.subarray(0,g)));es(l);const i=g+1,a=l.size*l.size*4;if(b.length!==i+a*2+l.grid.reduce((h,r)=>h*r,24))throw Error("Invalid bake length");return{meta:l,lit:b.subarray(i,i+a),off:b.subarray(i+a,i+a*2),volume:b.subarray(i+a*2)}}catch(n){return console.warn("Retrying from original lightmaps.",n.message),q1(t)}}function lr(t,e){const[n,u,b]=t.grid;if(e.length!==n*u*b*24)throw Error("Wrong probe count");const g=n*u*4,l=new Uint8Array(g),i=new Uint8Array(b*6),a=h=>h%6*b+Math.floor(h/6);for(let h=0;h<i.length;h++){if(i[h]||a(h)===h)continue;l.set(e.subarray(h*g,(h+1)*g));let r=h;for(;;){const m=a(r);if(i[r]=1,m===h)break;e.copyWithin(r*g,m*g,(m+1)*g),r=m}e.set(l,r*g)}return cr(new Er(e,n,u*6,b))}function Mf({meta:t,lit:e,off:n,volume:u}){const{size:b}=t;if(e.length!==b*b*4||n.length!==e.length)throw Error("Wrong lightmap size");const g=l=>cr(new Mo(l,b,b,bi,U1));return{fcLightmapLit:g(e),fcLightmapShed:g(n),fcProbeVolume:lr(t,u),fcProbeOrigin:{value:new fe(...t.origin)},fcProbeSize:{value:new fe(...t.grid)},fcProbeStep:{value:t.step}}}function zf(){let e=(u=>u.replace(/fc[A-Z]\w*/g,b=>"d"+b).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(li)+li.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
 vec3 districtGI(vec3 p,vec3 n,vec2 uv,float s){
   if(night>=.999)return moonDistrict(p,n,uv,s);
   vec3 a=sunDistrict(p,n,uv,s);
   if(night<.001)return a;
   return mix(a,moonDistrict(p,n,uv,s),night);
 }
 vec3 probeGI(vec3 p,vec3 n,float s){
   if(night>=.999)return moonProbe(p,n,s);
   vec3 a=sunProbe(p,n,s);
   if(night<.001)return a;
   return mix(a,moonProbe(p,n,s),night);
 }`;const n={};for(const u of["","d"])for(const b of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])n[u+"fc"+b]={value:null};return{glsl:e,uniforms:n}}async function fr(t=!1,e=()=>{}){const n=await Promise.all(["day","night"].map(async(g,l)=>{const i=l?"gi/night/":"gi/",a=await(t?q1(i):kf(i,g)),h=Mf(a);return e(g),{path:i,meta:a.meta,uniforms:h}})),u={...n[0].uniforms,...Object.fromEntries(Object.entries(n[1].uniforms).map(([g,l])=>["d"+g,l]))};async function b(g){const l=n[g],i=l.meta;if(t||i.step<=.625)return;const a=await(await Zo(l.path+"bake.json","low")).json();if(es(a),a.step>=i.step||a.origin.join()!==i.origin.join()||a.grid.some((p,o)=>(p-1)*a.step!==(i.grid[o]-1)*i.step))return;const h=await(await Zo(l.path+"sh.bin","low")).arrayBuffer(),r=lr(a,new Uint8Array(h));return{prefix:g?"d":"",t:r.value,meta:a}}return{uniforms:u,meta:n[0].meta,refine:b}}async function Pf(t,e,n,u,b,g){var y;const l=t.getContext(),i=n===2048,a=new Vr(n,n,e.length,{depthBuffer:!1,stencilBuffer:!1,count:2,wrapS:Wo,wrapT:Wo,minFilter:Ga,magFilter:ko,generateMipmaps:!1,anisotropy:Math.min(4,t.capabilities.getMaxAnisotropy()||1)});a.textures[1]=a.texture.clone();const[h,r]=a.textures;let m=!1;function p(){if(!m){m=!0;for(const k of a.textures)k.removeEventListener("dispose",p);a.dispose()}}for(const k of a.textures)k.isRenderTargetTexture=!0,k.renderTarget=a,k.addEventListener("dispose",p);const o={pigment:{value:null},fields:{value:null},slope:{value:null},amplitude:{value:1}},w=new yt({glslVersion:M0,uniforms:o,defines:i?{FROM_RELIEF:1}:{},depthTest:!1,depthWrite:!1,blending:Ur,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:g}),x=new Re(new s0(2,2),w),c=new Or;x.frustumCulled=!1;const s=new vo;s.add(x);function f(k){const M=k===e.length-1,z=t.getRenderTarget(),S=t.getActiveCubeFace(),q=t.getActiveMipmapLevel();try{if(t.setRenderTarget(a,k),k===0&&l.checkFramebufferStatus(l.FRAMEBUFFER)!==l.FRAMEBUFFER_COMPLETE)throw Error("Layered RGBA8 attachments unavailable");if(M&&(h.generateMipmaps=r.generateMipmaps=!0),t.render(s,c),l.isContextLost())throw new DOMException("Graphics context lost","AbortError")}finally{t.setRenderTarget(z,S,q)}}const v=i?["alb","relief"]:["alb","arh","nrm"],d=[o.pigment,o.fields,o.slope];try{for(const[k,[M,,,z,S]]of e.entries()){await b();const q=(i?"./hi/":"./textures/")+M+"-",F=await Promise.allSettled(v.map(P=>u(q+P+".webp")));try{const P=F.find(L=>L.status==="rejected");if(P)throw P.reason;await b();for(const[L,{value:T}]of F.entries()){if(T.width!==n||T.height!==n)throw Error("Material dimensions differ: "+M);const V=new Hr(T);V.flipY=!1,V.magFilter=V.minFilter=O1,V.generateMipmaps=!1,V.needsUpdate=!0,d[L].value=V}o.amplitude.value=z*n/(2*S),f(k)}finally{for(const P of d)(y=P.value)==null||y.dispose(),P.value=null;for(const P of F)P.status==="fulfilled"&&P.value.close()}}return{albedo:{value:h},packedMap:{value:r}}}catch(k){throw p(),k}finally{x.geometry.dispose(),w.dispose()}}function N1(t,e,n){const u=new xi(t,e,e,n);return u.wrapS=u.wrapT=Wo,u.magFilter=ko,u.minFilter=Ga,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,{value:u}}function Sf(t,e,n,u,b,g,l,i){const a=u-1,h=u*4,r=b*u/(510*g);let m=l*h;for(let p=l;p<i;p++){const o=p*h,w=(p-1&a)*h,x=(p+1&a)*h;for(let c=0;c<u;c++){const s=c*4+1,f=o+s,v=t[f];e[m++]=2*t[f-1]-v,e[m++]=2*t[f+1]-v,e[m++]=v;const d=(t[o+(c-1&a)*4+1]-t[o+(c+1&a)*4+1])*r,y=(t[w+s]-t[x+s])*r,k=127.5/Math.sqrt(1+d*d+y*y);n[m]=128+d*k,e[m++]=Math.trunc(128+y*k)}}}async function B1(t){if(typeof createImageBitmap!="function")return t;const e=await fetch(t);if(!e.ok)throw Error("Unable to load "+t);return e.blob()}async function D1(t){if(typeof t!="string")return createImageBitmap(t);const e=new Image;return e.src=t,await e.decode(),e}function pr(t){t.close?t.close():t.removeAttribute("src")}async function C1(t=()=>{}){const e=document.createElement("canvas");try{const b=["alb","nrm","arh"],g=await Promise.all(b.map(h=>B1("./fast/"+h+".webp"))),l=new Uint8Array(13*512*512*4),i=new Uint8Array(l.length);e.width=e.height=512;const a=e.getContext("2d",{willReadFrequently:!0});for(const[h,r]of b.entries()){const m=await D1(g[h]);try{if(m.width!==2048||m.height!==2048)throw Error("Material sheet size");for(let p=0;p<13;p++){a.drawImage(m,p%4*512,(p>>2)*512,512,512,0,0,512,512);const o=a.getImageData(0,0,512,512).data,w=p*512*512*4;if(h===1)for(let x=0;x<o.length;x+=4)l[w+x+3]=o[x],i[w+x+3]=o[x+1];else Af(h===0?l:i,o,w)}}finally{pr(m)}t(r)}return{albedo:N1(l,512,13),packedMap:N1(i,512,13)}}catch(n){console.warn("Retrying with separate materials.",n.message);const u=await ts(512);for(const b of["alb","nrm","arh"])t(b);return u}finally{e.width=e.height=0}}function Af(t,e,n){for(let u=0;u<e.length;u+=4)t[n+u]=e[u],t[n+u+1]=e[u+1],t[n+u+2]=e[u+2]}const fi=t=>new Uint8Array(t.buffer,t.byteOffset,t.byteLength);async function ts(t,e,n,u){const b=await(await fetch("./textures/sets.json")).json();if(u&&e&&(n!=null&&n.isWebGLRenderer)&&typeof createImageBitmap=="function"&&(t===1024||t===2048))try{return await Pf(n,b,t,async c=>D1(await B1(c)),e,u)}catch(c){if(c.name==="AbortError")throw c;console.warn("Using CPU material refinement.",c.message)}const g=!!(e&&(n!=null&&n.copyTextureToTexture)),l=document.createElement("canvas");l.width=l.height=t;const i=l.getContext("2d",{willReadFrequently:!0});async function a(c){const s=await D1(await B1(c));try{if(t===2048&&(s.width!==t||s.height!==t))throw Error("Invalid Ultra resolution: "+c);return i.drawImage(s,0,0,t,t),i.getImageData(0,0,t,t).data}finally{pr(s)}}const h=g?new Mo(null,t,t):null,r=new fe,m=b.length,p=t*t*4,o=()=>N1(g?null:new Uint8Array(p*m),t,m),w={packedMap:o(),albedo:o()};async function x(c,s,f){if(!g){c.image.data.set(s,f*p);return}await e(),h.image.data=fi(s),c.generateMipmaps=f===m-1,n.copyTextureToTexture(h,c,null,r.set(0,0,f)),h.image.data=null}try{if(g)for(const{value:f}of Object.values(w))f.source.dataReady=!1,await e(f);const c=t===2048,s=c?new Uint8ClampedArray(p):null;for(const[f,[v,,,d,y]]of b.entries()){const k=(c?"./hi/":"./textures/")+v+"-",M=c?["alb","relief"]:["alb","arh","nrm"],z=await Promise.allSettled(M.map(P=>a(k+P+".webp"))),S=z.find(P=>P.status==="rejected");if(S)throw S.reason;const q=fi(z[0].value),F=z[1].value;if(c){let P=performance.now();for(let L=0;L<t;L+=128)Sf(F,s,q,t,d,y,L,L+128),g&&performance.now()-P>5&&(await e(),P=performance.now())}else{const P=z[2].value;for(let L=0;L<p;L+=4)q[L+3]=P[L],F[L+3]=P[L+1]}await x(w.packedMap.value,c?s:F,f),await x(w.albedo.value,q,f)}if(e&&!g)for(const{value:f}of Object.values(w))await e(f);return w}catch(c){for(const{value:s}of Object.values(w))s.dispose();throw c}finally{h&&(h.image.data=null,h.dispose()),l.width=l.height=0}}const ma=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
uniform mat4 lightMatrix;
uniform vec3 sun, sunlight, eye, front;
// Match the reflector's warm central spot and cool spill on surfaces and in air.
vec3 inspectionFlux(vec3 ray){
 float cosine=dot(front,ray);
 float core=smoothstep(.90,.988,cosine);
 float flood=smoothstep(.755,.952,cosine);
 return lamp*(vec3(25.,26.,24.)*core+vec3(5.,7.,10.)*flood);
}
uniform sampler2D shadow;
float hash21(vec2 v){vec3 q=fract(v.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise2(vec2 v){vec2 p=floor(v),u=fract(v);u=u*u*(3.-2.*u);return mix(mix(hash21(p),hash21(p+vec2(1,0)),u.x),mix(hash21(p+vec2(0,1)),hash21(p+1.),u.x),u.y);}
float grime(vec2 p){return .57*noise2(p)+.26*noise2(p*3.91)+.117*noise2(p*11.21)+.053*noise2(p*56.33);}
uniform vec2 feed;
float feeder(vec3 p){
 if(p.x>14.&&p.x<20.2&&abs(p.z)<15.)return p.y>4.?feed.y:feed.x;
 if(p.x<=-8.&&p.z>=28.&&p.y>3.95)return feed.y;
 return 1.;
}
vec3 shadowP(vec3 wp){return (lightMatrix*vec4(wp,1.)).xyz*.5+.5;}
// The cached depth atlas only covers one district. Never smear a border
// texel across the horizon in the fog, dust or flare passes.
float sunny(vec3 v){
 if(any(greaterThan(abs(v-.5),vec3(.5))))return 1.;
 return step(v.z-.000055,textureLod(shadow,v.xy,0.).x);
}
float rnd(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec2 turn(vec2 p){return mat2(-.73737,.67549,-.67549,-.73737)*p;}
float sunVisibility(vec3 wp,vec3 N){
 if(sunlight.r<=0.)return 0.;
 vec3 v=shadowP(wp+N*.008);
 if(any(greaterThan(abs(v-.5),vec3(.4999))))return 1.;
 // The sun camera spans 45.4 x 34.05 m and 82.9 m in depth. Keep the
 // kernel circular in metres, including on the low resolution atlas.
 const vec2 perMetre=1./vec2(45.4,34.05);
 const vec2 crossTap[5]=vec2[5](vec2(0.),vec2(1.,0.),vec2(-1.,0.),vec2(0.,1.),vec2(0.,-1.));
 vec2 texels=vec2(textureSize(shadow,0));
 vec2 search=perMetre*.025;
 float separation=0.,c=0.;
 for(int i=0;i<5;i++){
  float gap=v.z-textureLod(shadow,v.xy+search*crossTap[i],0.).r;
  if(gap>.000115){separation+=gap;c++;}
 }
 // Fully sunlit regions need no second depth search. A solar half-angle
 // of 0.00465 radians gives 4.65 mm of penumbra radius per metre of gap.
 if(c==0.)return 1.;
 float width=clamp(separation/c*(82.9*.00465),.0104,.067);
 vec2 radius=perMetre*width;
 // Avoid the entire spiral in the umbra of a continuous blocker.
 // Test the outer diagonals as well as the five interior samples so
 // light through grilles still reaches the penumbra filter.
 if(c==5.&&quality>1.5){
  vec2 h=radius*.79;
  float farthest=max(max(textureLod(shadow,v.xy+h,0.).x,textureLod(shadow,v.xy-h,0.).x),
                     max(textureLod(shadow,v.xy+vec2(h.x,-h.y),0.).x,textureLod(shadow,v.xy+vec2(-h.x,h.y),0.).x));
  if(farthest<v.z-.00024)return 0.;
 }
 // Anchor the filter pattern in the light, independent of camera motion.
 float offset=rnd(floor(v.xy*texels))*6.283;
 vec2 d=vec2(cos(offset),sin(offset));
 float s=0.,n=quality<.5?4.:quality>1.5?16.:9.;
 for(int i=0;i<16;i++){
  if(float(i)>=n)break;
  vec2 uv=v.xy+d*(radius*sqrt((float(i)+.5)/n));
  s+=step(v.z-.00015,textureLod(shadow,uv,0.).x);d=turn(d);
 }
 return s/n;
}
 
// Street probes end below the viaduct. The deck receives open sky,
// warm houselights below and local luminaires at their modelled positions.
uniform vec4 roadLight[10];
vec3 skyBounce(vec3 n){
 vec3 ambient=mix(vec3(.28,.36,.49),vec3(.073,.122,.21),night);
 vec3 windows=mix(vec3(.108,.081,.065),vec3(.084,.062,.046),night)*(1.-.58*shed);
 return mix(windows,ambient,clamp(.53+.47*n.y,0.,1.));
}
vec3 roadFlux(vec4 source,vec3 L,float r2){
 float falloff=clamp(1.-r2/94.,0.,1.);
 vec3 power;
 if(abs(source.w)<2.){
  // The cyan strip is mounted over a lift. Orange cutoffs are road lamps.
  power=source.w<0.?vec3(4.5,16.,19.):source.w>1.25?vec3(47.,6.,1.73):vec3(52.,29.,12.);
  power*=smoothstep(.15,.82,L.y)*(1.-.52*shed);
 }else{
  float yaw=source.w-10.*sign(source.w);
  vec3 axis=vec3(sin(yaw)*.962,.273,cos(yaw)*.962);
  float aim=max(0.,dot(L,axis));
  power=source.w>0.?vec3(32.,46.,59.):vec3(55.,35.,16.);
  power*=smoothstep(.837,.987,aim);
 }
 return (.38+.62*night)*power*falloff*falloff/(r2+.17);
}
`,pi=`const float INV_PI=.318309886;
// Unpolarised Fresnel at the air / water boundary, n = 1.333.
const float WATER_F0=.02037;
float grazing(float c){float k=clamp(1.-c,0.,1.);return k*k*k*k*k;}
float waterFresnel(float c){return mix(WATER_F0,1.,grazing(c));}
// The mirror is evaluated once per wet pixel. Resolve both polarisations
// here, retaining the fast Schlick curve in the clustered light loop.
float planarFresnel(float cosine){
 const float ior=1.333;
 float ci=clamp(cosine,0.,1.);
 float ct=sqrt(1.-(1.-ci*ci)/(ior*ior));
 vec2 a=vec2(ci,ior*ci),b=vec2(ior*ct,ct);
 vec2 r=(a-b)/(a+b);
 return .5*dot(r,r);
}
// The roughness texture is perceptual. Match its squared GGX slopes to
// the normal variation inside a pixel. Clamping the variance avoids
// widening a highlight right across the silhouette of a pipe or blade.
vec2 filteredRoughness(float rough,vec3 n){
 vec3 dx=dFdx(n),dy=dFdy(n);
 float sigma2=min(.024,.19*(dot(dx,dx)+dot(dy,dy)));
 float a=rough*rough;
 return vec2(sqrt(sqrt(min(1.,a*a+sigma2))),sigma2);
}
float ggxSmith(float nl,float nv,float nh,float a2){
 float k=nh*nh*(a2-1.)+1.;
 float D=a2*INV_PI/max(1.e-9,k*k);
 float V=.5/max(.0001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
 return D*V;
}
// Convolving a small area light with the normal distribution widens the
// lobe while preserving its projected mass. Both layers see the same lamp.
vec3 areaBRDF(vec3 N,vec3 L,vec3 V,vec3 base,float metal,float rough,vec2 water,float sourceVariance){
 float nl=dot(N,L),nv=dot(N,V);
 if(nl<=0.||nv<=0.)return vec3(0.);
 float film=water.x;
 vec3 H=normalize(L+V);
 float nh=clamp(dot(N,H),0.,1.),lh=max(0.,dot(L,H));
 float a=max(.0064,rough*rough);
 // A dielectric of index 1.5 reflects less at its boundary with water
 // than with air. Conductors keep their coloured normal reflectance.
 float dielectric=mix(.04,.0035,film);
 vec3 F=mix(mix(vec3(dielectric),base,metal),vec3(1.),grazing(lh));
 vec3 lit=base*(1.-metal)*(1.-F)*INV_PI+ggxSmith(nl,nv,nh,min(1.,a*a+sourceVariance))*F;
 if(film<=0.)return nl*lit;
 float coatF=waterFresnel(lh)*film;
 float transmission=(1.-film*waterFresnel(nl))*(1.-film*waterFresnel(nv));
 // The substrate remains rough underneath the film. A thin discontinuous
 // film copies its relief while standing water has a separate smooth lobe.
 float top=mix(min(.34,rough),.108,film);
 float topA=top*top;
 // Blending to the smooth coat removes the substrate's specular filter.
 // Restore the unresolved slope variance of the actual wet normal here.
 return nl*(transmission*lit+coatF*ggxSmith(nl,nv,nh,topA*topA+water.y+sourceVariance));
}
vec3 brdf(vec3 N,vec3 L,vec3 V,vec3 base,float metal,float rough,vec2 water){
 return areaBRDF(N,L,V,base,metal,rough,water,0.);
}
`,ui=`in vec4 tint,params;
out vec4 pigments,props; out vec3 wp,wn;
uniform float cupSwing,rotor,deskSpin;
uniform vec4 deskTaps[3];
void main(){
 wp=position;wn=normal;pigments=tint;props=params;
 // Negative family marks the compact gameplay streams. Moving meshes
 // and offline capture geometry already contain linear floats.
 if(params.w<0.){
   vec3 c=tint.rgb/255.;
   pigments.rgb=c*c*1.125;
   props.zw=vec2(params.z*.01,-params.w-1.);
 }
 // Hand-held food and the quilt move with Lan. Their geometry stays
 // on the GPU between frames, in the same material pass as the room.
 if(params.x< -2.5){
   if(params.x<=-53.&&params.x>=-84.&&params.w==-1.){
     // Only the selected keycap moves. Steel chassis and PCB stay fixed.
     vec4 tap=deskTaps[position.z< -1.6?0:(position.z<0.?1:2)];
     float address=-params.x-5.;
     wp.y-=address==tap.x?tap.y:address==tap.z?tap.w:0.;
   }else if(params.x==-4.&&params.w==-1.){
     // H-3 water-cooled racks share the grid fan's integrated inertia.
     // Keep ten blade passes below 12 Hz at full power for 24 fps views.
     float side=sign(position.z);
     vec2 spindle=vec2(9.185,side*3.96+.154);
     float angle=rotor*(.535+.015*side)+deskSpin;
     float c=cos(angle),s=sin(angle);
     mat2 spin=mat2(c,s,-s,c);
     wp.yz=spindle+spin*(position.yz-spindle);
     wn.yz=spin*normal.yz;
   }else{
     wp=(modelMatrix*vec4(position,1.)).xyz;
     wn=normalize(transpose(inverse(mat3(modelMatrix)))*normal);
   }
   props.x=-1.;
 }else if(params.x< -1.5){
   float angle=.37*cupSwing;
   mat2 R=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
   vec2 pivot=vec2(.8,-3.205);
   wp.yz=R*(wp.yz-pivot)+pivot;
   wn.yz=R*wn.yz;
   props.x=-1.;
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 // The two level, horizontal water faces are box caps with independent
 // vertices. A reflected camera lies below them. Reject the entire cap
 // here, including its backface, to retain early depth tests on the many
 // opaque buildings that share this program.
 if(cameraPosition.y<wp.y && abs(wn.y)>.999 && abs(pigments.a-10.)<.1 &&
    abs(props.z-.52)<.005 && (abs(wp.y+1.145)<.006 || abs(wp.y+.53)<.002))
    gl_Position=vec4(0.,0.,-2.,1.);
}
`,di=`in vec4 pigments,props; in vec3 wp,wn;
uniform highp sampler2DArray albedo, packedMap;
uniform highp usampler2D lightTiles;
uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
uniform sampler2D mirror;
uniform vec3 mirrorEye,bankEye;
#ifdef TWO_LEVELS
 uniform sampler2D bankMap;
 uniform mat4 bankView;
#endif
uniform mat4 reflectedView;uniform float reflectOn, bankOn, mirrorY, splash, rain, shower;
uniform vec2 drift;
uniform float exportBus;
uniform vec3 inspection[5];
uniform vec4 contacts[4];
out vec4 color;
const float period[13]=float[13](3.,3.4,2.1,2.2,1.2,.65,1.5,.72,.65,1.,1.3,1.42,1.44);
// Peak-to-valley distance in metres from textures/sets.json. Trace the
// viewing ray through the existing height channel, using the unperturbed
// footprint to prevent a mip discontinuity at a mortar seam.
const float relief[13]=float[13](.019,.027,.011,.034,.013,.009,.016,.003,.002,.004,.002,.008,.01);
const vec2 secondPitch=vec2(-1.071,.957);
vec2 secondUV(vec2 uv){return uv*secondPitch+vec2(.367,.523);}
// The view ray, receiver and blocker must agree on the height of a
// weathered surface, including where the flipped exposure takes over.
float surfaceHeight(vec2 uv,float id,float lod,float wash){
 float h=textureLod(packedMap,vec3(uv,id),lod).b;
 if(wash>0.)h=mix(h,textureLod(packedMap,vec3(secondUV(uv),id),lod).b,wash);
 return h;
}
vec2 displaced(vec2 uv,float id,vec2 travel,float lod,float wash,float width2){
 if(quality<1.5){
  return uv+travel*(surfaceHeight(uv,id,lod,wash)-.5);
 }
 // At the chosen mip a quarter-texel ray can move the surface by at
 // most an eighth of a texel. Fade the single sample out to that limit.
 float span2=dot(travel,travel);
 if(span2<=.0625*width2)return uv;
 if(span2<width2){
  float fade=smoothstep(.0625*width2,width2,span2);
  return uv+travel*(surfaceHeight(uv,id,lod,wash)-.5)*fade;
 }
 vec2 origin=uv+.5*travel;
 float last=1.-surfaceHeight(origin,id,lod,wash);
 // Keep two guard steps for the secant intersection on short rays.
 // Long rays retain the full budget, including both exposures.
 int count=wash>0.?5:9;
 count=min(count,2+int(sqrt(span2/width2)));
 float dz=1./float(count);
 for(int j=1;j<=9;j++){
  float layer=float(j)*dz;
  float gap=1.-layer-surfaceHeight(origin-layer*travel,id,lod,wash);
  if(gap<=0.||j==count){
   return origin-travel*(layer+gap*dz/max(.00001,last-gap));
  }
  last=gap;
 }
 return uv;
}
// A short height-field ray sees the upper lip of mortar and chipped
// plaster at low sun angles. Distances along it are in relief depths.
float reliefBlocker(vec2 uv,float id,vec2 stepUV,float rise,float h,float lod,float wash){
 float a=surfaceHeight(uv+.147*stepUV,id,lod,wash)-.147*rise;
 float b=surfaceHeight(uv+.429*stepUV,id,lod,wash)-.429*rise;
 return smoothstep(.036,.155,max(a,b)-h);
}
// Each alpha pair stores the XY slopes of this projection. Transform those
// slopes into world space before weighting, so edges cannot mix axes.
void faceSample(vec2 uv,vec2 dx,vec2 dy,float id,float weight,
                inout vec3 A,inout vec3 orm,out vec2 slope){
 vec4 a=textureGrad(albedo,vec3(uv,id),dx,dy);
 vec4 b=textureGrad(packedMap,vec3(uv,id),dx,dy);
 A+=weight*a.rgb;orm+=weight*b.rgb;
 slope=weight*(2.*vec2(a.a,b.a)-1.);
}
// Stop the fine soot and drip octaves as they approach one cell per pixel.
// Fade to the same mean over the transition to keep deposits stable at
// oblique angles, including in the smaller reflection buffer.
float deposit(vec2 p,float footprint){
 if(footprint>=.95)return .5;
 if(footprint>.245)return mix(.215+.57*noise2(p),.5,smoothstep(.38,.95,footprint));
 float v=.57*noise2(p)+.215+.26*(noise2(p*3.91)-.5)*(1.-smoothstep(.094,.245,footprint));
 if(footprint<.086)
  v+=.117*(noise2(p*11.21)-.5)*(1.-smoothstep(.032,.086,footprint));
 return v;
}
vec3 reflection(sampler2D source,mat4 projection,vec3 p,float spread,float blur,vec3 fallback){
 vec4 h=projection*vec4(p,1.);
 if(h.w<=.001)return fallback;
 vec2 ndc=h.xy/h.w;
 vec2 q=ndc*.5+.5;
 vec2 edge=min(q,1.-q);
 float coverage=smoothstep(0.,.032,min(edge.x,edge.y));
 if(coverage<=0.)return fallback;
 vec3 s=textureLod(source,q,blur).rgb;
 // At a raking angle a glossy floor spreads the image of a lamp along
 // the projected vertical. Use the projection Jacobian so the glint
 // rolls with the camera and narrows when looking straight down.
 if(quality>.5&&spread>.0001){
  vec2 axis=.5*(projection[1].xy-ndc*projection[1].w);
  vec2 delta=axis*spread*coverage;
  float shoulder=blur+.56;
  vec3 a=textureLod(source,q-delta,shoulder).rgb;
  vec3 b=textureLod(source,q+delta,shoulder).rgb;
  s=.54*s+.23*(a+b);
 }
 return mix(fallback,min(s,vec3(29.)),coverage);
}
// Derivative of an individual travelling gravity-capillary wave.
// k in radians per metre. 7.2e-5 is surface tension / density for water.
// Filter unresolved wavelengths out before perturbing the reflection.
vec2 waveSlope(vec2 p,vec2 direction,float k,float steep,float footprint){
 float freq=sqrt(9.81*k+7.2e-5*k*k*k);
 float band=1.-smoothstep(1.3,3.14,k*footprint);
 return direction*(band*steep*cos(k*dot(direction,p)-time*freq));
}
vec2 rainRing(vec2 p,float t){
 vec2 cell=floor(p);
 float rate;
 float phase=rainClock(cell,t,rate);
 vec2 v=fract(p)-rainSite(cell,floor(phase));
 float age=fract(phase),a=length(v)-age*.49;
 float rim=1.-smoothstep(.32,.5,max(abs(fract(p).x-.5),abs(fract(p).y-.5)));
 return rim*v*cos(a*63.)*exp(-169.*a*a)*(1.-age);
}
vec3 riverLight(vec3 V,float level,vec3 px,vec3 py){
 vec2 p=wp.xz;
 float footprint=max(length(px.xz),length(py.xz));
 vec2 slope=waveSlope(p,vec2(.6,.8),3.2,.009,footprint)
           +waveSlope(p,vec2(-.28,.96),7.3,.012,footprint)
           +waveSlope(p,vec2(-.8,.6),16.8,.011,footprint);
 if(quality>.5){
  slope+=waveSlope(p,vec2(.96,.28),28.1,.007,footprint)
        +waveSlope(p,vec2(-.53,-.848),52.7,.006,footprint);
  if(quality>1.5)slope+=waveSlope(p,vec2(.12,-.993),93.2,.004,footprint);
 }
 float gust=noise2(.73*p-vec2(.17,.42)*time);
 slope*=mix(.59,1.16,gust)+.46*rain;
 if(rain>.01&&footprint<.048)slope+=.17*rain*rainRing(p*2.3,time)*(1.-smoothstep(.014,.048,footprint));
 vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
 float nv=max(.001,dot(n,V));
 vec3 R=reflect(-V,n);
 float F=planarFresnel(nv);
 // Analytic sky fallback outside the obliquely clipped mirror target.
 float horizon=exp(-6.*abs(R.y));
 vec3 ref=mix(mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon),
              vec3(.013,.022,.062)*(1.+horizon),night);
 float rough=.096+.078*rain+.043*gust;
 if(reflectOn>.5&&abs(mirrorY-level)<.01){
  // Project the reflected ray in world space instead of offsetting
  // screen X/Y. A level normal lands exactly on the undisturbed image,
  // even after a camera roll. Limit the lever arm in the canal.
  float reach=level< -1.?8.:5.7;
  vec3 point=vec3(wp.x,level,wp.z)+R*reach;
  ref=reflection(mirror,reflectedView,point,.042*rough*(1.-nv),.15+rough*3.5+smoothstep(.04,.23,footprint),ref);
 }
 // Attenuation through suspended river sediment. Refracted ray cosine
 // follows Snell's law, so the path through water stays finite at grazing.
 float ct=sqrt(1.-(1.-nv*nv)/1.776889);
 vec3 extinction=exp(-vec3(1.32,.67,.51)*(1.4+.57*gust)/ct);
 vec3 fill=mix(vec3(.112,.145,.104),vec3(.004,.011,.014),night);
 float visibility=sunlight.r>.001?sunVisibility(wp,vec3(0.,1.,0.)):0.;
 vec3 body=fill*(.144+extinction)*(.88+.24*gust)*mix(.62,1.,visibility);
 vec3 radiance=mix(body,ref,F);
 if(visibility>0.){
  vec3 H=normalize(V+sun);
  float nl=max(.001,dot(n,sun)),nh=max(0.,dot(n,H));
  float a=max(.026,rough*rough);
  radiance+=sunlight*visibility*nl*waterFresnel(dot(V,H))*ggxSmith(nl,nv,nh,a*a);
 }
 return min(radiance,vec3(90.));
}
void main(){
 float id=floor(pigments.a+.5),met=props.z;
 // Probe-lit hardware reserves chart Y <= -2 for the coating specification.
 bool device=props.x<0.&&props.y< -1.95;
 bool foliage=id==7.&&props.x<0.&&props.y>2.;
 if(foliage)met=0.;
 vec3 N=normalize(wn)*(gl_FrontFacing?1.:-1.);
 vec3 V=normalize(cameraPosition-wp),n2=N*N;
 vec3 nw=n2*n2*n2*abs(N);nw/=nw.x+nw.y+nw.z;
 // Derivatives must be taken outside divergent control flow. The maps
 // already contain world-scale height normals, including the fine detail.
 float scale=1./period[int(id)];
 vec3 P=wp*scale,dx=dFdx(wp)*scale,dy=dFdy(wp)*scale;
 // Only the top faces of the two surveyed water basins are liquid.
 // The site also has photovoltaic panels using the same underlying layer.
 if(id==10.&&abs(N.y)>.999&&abs(met-.52)<.005){
  bool pier=wp.x< -24.9&&abs(wp.y+1.145)<.006;
  bool canal=wp.z>203.&&wp.z<241.&&wp.x>154.&&abs(wp.y+.53)<.002;
  if(pier||canal){
   color=vec4(riverLight(V,pier?-1.145:-.53,dx/scale,dy/scale),1.);
   return;
  }
 }
 float footprint=max(length(dx),length(dy))/scale;
 // Stagger the six quarter-metre boards in the repeat along their grain.
 // Keep the board edges, relief ray and mip gradients in the same frame.
 float board=.5;
 if(id==6.){
  vec2 index=floor(vec2(P.x,P.z)*6.);
  float alongZ=hash21(vec2(index.x,3.71));
  float alongX=hash21(vec2(index.y,8.19));
  board=mix(alongZ,alongX,nw.x);
  P.y+=board;
  P.z+=alongZ*nw.y;
 }
 // Keep oblique and distant faces stable. Fade to zero as a second
 // triplanar axis takes over, and leave animated, wet or thin props alone.
 float viewCos=max(0.,dot(N,V));
 float distance2=dot(cameraPosition-wp,cameraPosition-wp);
 float dominant=max(nw.x,max(nw.y,nw.z));
 vec2 plane=vec2(wp.z*nw.x+wp.x*(nw.y+nw.z),wp.y*(1.-nw.y)+wp.z*nw.y);
 float noise=deposit(plane*1.871,footprint*1.871);
 bool mineral=id<1.5;
 float crossfade=0.;
 if(!device&&(mineral||id==12.||id==11.)&&quality>.5&&dominant>.91&&footprint<.058){
  float wash=noise2(plane*.423+vec2(.795,.13))+.23*(noise-.5);
  crossfade=(.073+.832*smoothstep(.245,.749,wash))*smoothstep(.91,.994,dominant)*(1.-smoothstep(.023,.058,footprint));
 }
 // Reflections use a coarser render target and the original mapped normals.
 float lod=0.,strength=0.;
 if(quality>.5&&cameraPosition.y>0.&&id<=6.&&props.x> -1.5&&distance2<25.&&dominant>.96&&viewCos>.13){
  strength=(1.-smoothstep(4.,25.,distance2))*smoothstep(.96,.999,dominant)*smoothstep(.13,.48,viewCos);
  vec3 travel=(V-N*viewCos)*(relief[int(id)]*scale*strength/max(.32,viewCos));
  bool yz=nw.x>.96,xz=nw.y>.96;
  vec2 uv=yz?P.zy:xz?P.xz:P.xy;
  vec2 shift=yz?travel.zy:xz?travel.xz:travel.xy;
  // Select the height mip once from the original triplanar footprint.
  vec2 gx=yz?dx.zy:xz?dx.xz:dx.xy,gy=yz?dy.zy:xz?dy.xz:dy.xy;
  float dim=float(textureSize(packedMap,0).x);
  float width2=max(max(dot(gx,gx),dot(gy,gy)),1./(dim*dim));
  lod=.5*log2(width2*dim*dim);
  vec2 delta=displaced(uv,id,shift,lod,crossfade,width2)-uv;
  P+=yz?vec3(0.,delta.yx):xz?vec3(delta.x,0.,delta.y):vec3(delta,0.);
 }
 vec3 A=vec3(0.),orm=vec3(0.),grad=vec3(0.);
 vec2 slope;
 if(nw.x>.001){faceSample(P.zy,dx.zy,dy.zy,id,nw.x,A,orm,slope);grad.zy+=slope;}
 if(nw.y>.001){faceSample(P.xz,dx.xz,dy.xz,id,nw.y,A,orm,slope);grad.xz+=slope;}
 if(nw.z>.001){faceSample(P.xy,dx.xy,dy.xy,id,nw.z,A,orm,slope);grad.xy+=slope;}
 // Lime, aggregate and rolled enamel have no courses. Crossfade a second
 // exposure varied in scale and handedness. Albedo, AO, height and normal
 // slope move together. Bricks, planks, tiles and cloth keep their grid.
 if(crossfade>0.){
  bool yz=nw.x>.91,xz=nw.y>.91;
  vec2 uv=yz?P.zy:xz?P.xz:P.xy;
  vec2 gx=yz?dx.zy:xz?dx.xz:dx.xy;
  vec2 gy=yz?dy.zy:xz?dy.xz:dy.xy;
  vec3 alt=vec3(0.),aux=vec3(0.);
  faceSample(secondUV(uv),gx*secondPitch,gy*secondPitch,id,1.,alt,aux,slope);
  slope*=secondPitch;
  vec3 d=yz?vec3(0.,slope.yx):xz?vec3(slope.x,0.,slope.y):vec3(slope,0.);
  float a=crossfade;
  A=mix(A,alt,a);
  orm=mix(orm,aux,a);
  // Preserve the slope variance where two uncorrelated exposures meet.
  grad=mix(grad,d,a)*inversesqrt(1.-1.68*a*(1.-a));
 }
 grad-=N*dot(grad,N);
 // The enamel source is a worn steel plate. A painted wooden cabinet or a
 // cream wall can have dirt and flaking finish, but no exposed red iron.
 float fleck=smoothstep(.086,.241,A.r-A.g);
 if(id==12.)A=mix(A,A.rrr*vec3(1.,.979,.964),met>.02?.51:.85);
 vec3 base=pow(A,vec3(2.2))*pigments.rgb;
 float floorY=max(0.,wp.y);
 float streak=deposit(plane*vec2(18.,.73)+.73,footprint*18.);
 float grimeMask=smoothstep(.42,.83,noise+.15*streak+.158*(1.-smoothstep(.01,1.8,floorY)));
 float occlusion=orm.r;
 float rough=orm.g;
 float ground=(1.-smoothstep(.001,.009,abs(wp.y)))*max(0.,N.y);
 // Hẻm 12 paving in world/alley.js is raised 24.5 mm, above the
 // street mirror. Select the actual pavers, excluding grates and debris.
 float paving=0.;
 if((id==2.||id==12.)&&N.y>.999&&abs(wp.y-.0245)<.0005&&abs(wp.z)<15.){
  float edge=abs(wp.x-17.165);
  if(abs(edge-2.255)<.57)paving=1.-.72*smoothstep(2.1,2.85,edge);
 }
 float deck=smoothstep(21.8,22.1,wp.y)*(1.-smoothstep(26.7,27.,wp.y))*max(N.y,0.);
 float aged=float(id<6.5||id>10.5);
 float moss=aged*grimeMask*(1.-nw.y)*exp(-floorY*.99);
 float salt=aged*(1.-nw.y)*smoothstep(.64,.84,streak+.15*noise);
 float soot=0.;
 if(aged>0.&&floorY>3.)soot=smoothstep(.36,.82,deposit(plane*.36,footprint*.36))*smoothstep(3.,9.,floorY);
 base=mix(base,vec3(.26,.221,.17),salt*.32);
 base=mix(base,vec3(.043,.065,.027),moss*.73);
 base*=1.-.42*soot-.43*aged*grimeMask;
 if(ground>0.&&wp.x< -2.7&&mineral){
  float bird=ground*.55*(1.-smoothstep(-6.4,-2.7,wp.x))*smoothstep(.824,.891,deposit(wp.xz*10.31,footprint*10.31)+.093*noise);
  base=mix(base,vec3(.52,.491,.391),bird);
 }
 if(id==1.&&ground>.05){
    vec2 seams=(fract(wp.xz/3.)-.5)*3.;
    vec2 d=abs(seams);
    float edge=min(d.x,d.y);
    float joint=(1.-smoothstep(.002,.013+.45*footprint,edge))*(.5+.5*noise);
    joint*=1.-smoothstep(.012,.073,footprint);
    base*=1.-.79*joint;occlusion*=1.-.49*joint;
    if(quality>.5&&footprint<.12){
     // Differing aggregate batches on either side of an expansion cut.
     // A wet groove has a dark core, a broken, round lip and a broader
     // capillary stain in the binder. All three share the same distance.
     float slabAA=1.-smoothstep(.026,.12,footprint);
     float pour=(hash21(floor(wp.xz/3.+.5))-.5)*slabAA;
     float edgeAA=1.-smoothstep(.008,.057,footprint);
     float lip=.022+.051*max(0.,.59-orm.b)+.013*(streak-.5);
     float band=1.-smoothstep(.003,lip+.4*footprint,edge);
     float rim=4.*band*(1.-band)*edgeAA;
     float wick=wet*slabAA*(1.-smoothstep(.012,lip*4.+.13*noise,edge))*(.5+.5*streak);
     grad.xz-=sign(seams)*vec2(d.x<=d.y?1.:0.,d.y<d.x?1.:0.)*(.21*rim);
     base*=(1.+.139*pour)*(1.+.16*rim-.35*wick);
     rough+=.092*pour-.14*wick-.07*rim;
    }
 }
 if(quality>.5&&id<=3.&&!device){
  if(id>=2.&&dominant>.96&&footprint<.066){
   // Match the existing 12×12 glaze grid and 8×18 running bond in the
   // atlas. Vary the kiln tint and polish per actual unit across repeats.
   bool brick=id==3.;
   vec2 face=nw.x>.96?P.zy:nw.y>.96?P.xz:P.xy;
   vec2 count=brick?vec2(8.,18.):vec2(12.);
   vec2 unit=face*count;
   if(brick)unit.x+=.5*floor(unit.y);
   vec2 gaps=abs(fract(unit)-.5);
   float margin=min((.5-gaps.x)*(brick?2.:1.),.5-gaps.y);
   float fade=smoothstep(.96,.999,dominant)*(1.-smoothstep(.013,.066,footprint));
   float aa=min(.12,.42*footprint*count.y*scale);
   float body=fade*smoothstep(.017,.095+aa,margin);
   float joint=(fade-body)*smoothstep(.05,.33,.64-orm.b);
   float tint=body*(hash21(floor(unit)+vec2(23.84,5.71))-.5);
   base*=vec3(1.)+tint*(brick?vec3(.48,.33,.23):vec3(.28,.34,.37));
   base*=1.-joint*(.082+.29*wet);
   rough+=.07*joint-(brick?.081:.205)*tint;
   occlusion*=1.-.22*joint;
  }
  if(abs(N.y)<.45&&floorY<1.36&&wp.y>-.18){
   // Efflorescence builds up where a flood watermark dries. Break the
   // mineral margin with existing porosity and vertically aligned runoff.
   float tide=.19+.63*noise+.32*streak+.17*(.5-orm.b);
   float rim=abs(floorY-tide);
   float wall=(1.-smoothstep(.1,.45,abs(N.y)))*smoothstep(-.18,0.,wp.y);
   float bloom=wall*(1.-smoothstep(.008,.058+min(.08,footprint),rim))*smoothstep(.37,.74,streak);
   float damp=wall*(1.-smoothstep(-.14,.084,floorY-tide))*(.12+.20*wet);
   base*=vec3(1.)-damp*vec3(1.,.79,.7);
   base+=vec3(.065,.059,.042)*bloom*occlusion;
   rough+=bloom*.109-damp*.26;
  }
 }
 if(foliage){
    float along=props.z,across=abs(props.y-64.)/60.;
    float spine=1.-smoothstep(.017,.065+footprint*6.,across);
    float veins=along*12.-across*(.44+.31*along)+.088*noise;
    float rib=(1.-smoothstep(.013,.119,abs(fract(veins)-.5)))*(1.-smoothstep(.002,.011,footprint));
    float faded=smoothstep(.83,.991,along+.251*(noise-.36))*smoothstep(.26,.84,streak+.13);
    // The waxy upper face and the pale underside share a central vein.
    // Restrain transmissive yellow to the tips, away from the folded base.
    base=mix(vec3(.029,.091,.032),vec3(.131,.242,.049),.49*noise+.51*along);
    base=mix(base,vec3(.301,.207,.046),faded*.72);
    base*=.89+.21*(orm.b-.5)+.28*spine+.14*rib+.097*across;
    base*=gl_FrontFacing?1.:1.17;
    occlusion*=.64+.36*smoothstep(0.,.42,along);
 }else if(id==7.&&pigments.g>pigments.r*1.19){
    base*=.74+.68*noise2(floor(wp.xz*4.2));
 }
 // A paint chip exposes a conductor only where enamel is actually missing.
 // Polished edges are smoother than protected recesses. Vary these masks
 // in object scale metres, independently of texture tile repetition.
 float micro=orm.b-.5;
 float pit=clamp(.44-orm.b+(.93-orm.r)*.72,0.,1.);
 float wear=smoothstep(.6,.83,.48*noise+.22*streak+.3*orm.b);
 float cut=0.;
 if(id==12.&&met>.02){
  // Dust collects at a recessed chip. The scrubbed centre can shine,
  // but a larger patch of old oxide should never read as bare silver.
  cut=smoothstep(.686,.882,grimeMask*.339+streak*.145+pit*.65+noise*.106+fleck*.112);
  base=mix(base,vec3(.30,.287,.252),cut);
  met=.72*cut;
 }
 // Glass, PV cover sheets and fluid stains are dielectric surfaces.
 if(id==10.)met=0.;
 float oxide=met*smoothstep(.488,.723,noise*.514+streak*.273+.35*pit+.194*fleck);
 if(id==11.&&met>.6){
  // Bare steel, brass and copper use tinted conductor F0. The original
  // pigment is a diffuse paint swatch and is too dark for a metal Fresnel.
  float warm=smoothstep(.05,.33,pigments.r-pigments.b);
  vec3 alloy=mix(vec3(.55,.563,.58),mix(vec3(.91,.57,.36),vec3(.91,.73,.315),smoothstep(.18,.36,pigments.g)),warm);
  base=mix(base,alloy*(.82+.24*micro-.31*grimeMask),.75);
 }
 base=mix(base,vec3(.159,.048,.017),oxide*.81);
 met=clamp(met*(1.-oxide)*(1.-aged*grimeMask*.71),0.,1.);
 float abrasion=.23*oxide+.13*grimeMask+.17*pit-.13*wear;
 float tooth=1.;
 if(mineral){
  // Porous mortar holds residue in low spots. Exposed aggregate catches
  // more light than the chalk in the pores of a trowelled surface.
  float chalk=smoothstep(.28,.72,orm.b+.12*(noise-.5));
  float textureBand=1.-smoothstep(.005,.036,footprint);
  float reliefContrast=textureBand*clamp(.56*micro-.27*pit,-.23,.17);
  base*=mix(vec3(.89,.886,.86),vec3(1.102,1.096,1.063),chalk)*(1.+reliefContrast);
  occlusion*=1.-pit*(.475+.19*textureBand);
  abrasion+=.094-.16*chalk-.43*reliefContrast;
  tooth=1.+.225*chalk;
  // Exposed fragments of crushed stone. The screen footprint integrates
  // out the sloping edges before individual chips go subpixel. The local
  // slope and the diffuse change come from the same rounded inclusion.
  if(quality>.5&&dominant>.9&&footprint<.012){
   float mask=(1.-smoothstep(.0021,.0115,footprint))*smoothstep(.9,.997,dominant);
   vec2 grain=plane*61.4;
   vec2 cell=floor(grain);
   float seed=hash21(cell+37.1);
   vec2 du=fract(grain)-.5-.4*(vec2(hash21(cell),hash21(cell-4.32))-.5);
   du.y*=1.34;
   float rad2=dot(du,du);
   float chip=mask*(1.-smoothstep(.006,.018+.074*seed,rad2));
   vec3 facet=nw.x>.9?vec3(0.,du.y,du.x):nw.y>.9?vec3(du.x,0.,du.y):vec3(du,0.);
   grad+=facet*chip*(.41+seed*.46);
   base*=1.+chip*(.88*seed-.32);
   abrasion-=chip*.275;
  }
 }else if(id==6.){
  // Smooth, amber sap streaks alternate with the open pores of older boards.
  float fibre=smoothstep(.263,.712,orm.b+.17*(A.r-A.g));
  float finish=.41*fibre+.59*board;
  base*=mix(vec3(.824,.783,.74),vec3(1.162,1.198,1.193),finish);
  abrasion+=.018-.237*finish;
  tooth=mix(.91,.56,finish);
 }else if(id==4.||id==5.)tooth=1.24;
 else if(id==7.)tooth=.66;
 else if(id==10.)tooth=.16;
 else if(id==11.)tooth=.50+.53*grimeMask;
 else if(id==12.)tooth=.6+.56*cut;
 // Hands burnish the finish of painted housings and handles. Break up
 // the reflection with overlapping wipe arcs instead of darkening albedo.
 // Fade their directional scuffs before a stroke becomes subpixel.
 if(!device&&quality>.5&&footprint<.009&&dominant>.9&&(id==9.||id==12.||id==10.||id==11.)){
  float closeUp=(1.-smoothstep(.002,.009,footprint))*smoothstep(.9,.997,dominant);
  float contact=smoothstep(.35,.88,floorY)*(1.-smoothstep(1.49,2.18,floorY));
  vec2 xy=plane*3.7;
  vec2 uv=vec2(xy.x+.48*xy.y,xy.y-.48*xy.x);
  float swipe=noise2(uv*vec2(1.31,3.9)+2.34);
  float drag=uv.y+.54*sin(.98*uv.x+noise*.53);
  float strand=noise2(vec2(uv.x*1.42,drag*49.))-.5;
  float lift=closeUp*(1.-cut)*(.27+.73*contact);
  float polish=lift*smoothstep(.36,.77,swipe+.21*strand)*(1.-.83*grimeMask);
  abrasion+=lift*(.072+.22*strand)-polish*.213;
  tooth*=1.-.37*polish;
  base*=1.+.037*polish;
 }
 if(id==6.&&quality>.5&&footprint<.009){
  float grit=noise2(plane*vec2(13.,199.)+board*1.9);
  float grain=(grit-.5)*(1.-smoothstep(.0013,.008,footprint));
  base*=1.+.218*grain;
  abrasion-=.169*grain;
 }
 if(!device&&(id==11.||id==5.||cut>.1)){
  // Brushed grain is narrow and anisotropic. Suppress it as soon as
  // the footprint grows beyond the actual width of a scratch.
  float band=1.-smoothstep(.0014,.008,footprint);
  if(band>0.&&quality>.5){
   float scratch=noise2(plane*vec2(5.8,151.)+.43)-.5;
   vec3 across=vec3(0.,1.-nw.y,nw.y);
   grad+=.146*band*scratch*(across-N*dot(N,across));
   abrasion+=.231*band*scratch;
  }
 }
 rough=clamp(rough+abrasion+.087*(streak-.5)-.09*micro,.075,.97);
 if(foliage)rough=clamp(.382+.126*noise-.194*wet+.064*streak,.219,.63);
 float channel=0.,pool=0.,wick=0.;
 if(ground>0.&&wet>.01){
  float basin=deposit(wp.xz*.43+3.18,footprint*.43)*.75+.19*noise+.065*(1.-smoothstep(-6.,-3.,wp.x))+.068*(1.-orm.b);
  // Separate absorbed water from the dielectric film. Unpainted alloy and
  // PV glass retain their dry reflectance. Pools follow the local depressions.
  // Two channels run beside the stone kerbs. Silt and broken edges
  // retain a film longer than the cambered concrete between them.
  channel=1.-smoothstep(.055,.31,abs(abs(wp.x-17.165)-1.47)+.11*(noise-.5));
  channel*=1.-smoothstep(14.5,15.,abs(wp.z));
  // A meniscus retreats around proud aggregate. Keep the pool outline
  // tied to world space as the camera and weather change.
  float lip=.077*(.5-orm.b)+.019*(.5-orm.r);
  basin+=.16*channel+lip+.035*(streak-.5);
  float aa=.026+min(.035,.4*footprint);
  float level=basin+(wet-.78)*.31;
  pool=ground*smoothstep(.505-aa,.505+aa,level)*smoothstep(.01,.82,wet);
  // The pore network stays saturated beyond the meniscus. The broken
  // wet edge has a broad sheen between still water and dry aggregate.
  wick=ground*wet*(1.-pool)*smoothstep(.364,.525,level+.064*pit-.039*wear);
 }
 if(deck>.8&&wet>.01){
  float basin=deposit(wp.xz*.59,footprint*.59)*.63+noise*.28+(1.-orm.b)*.09;
  pool=max(pool,deck*smoothstep(.46,.68,basin+.14*(wet-.6))*wet*.87);
 }
 float absorb=id==10.||id==11.||id==5.?0.:(id<1.5||id==3.?.61:id==6.?.38:id==12.?.075:.19);
 float dryL=dot(base,vec3(.2126,.7152,.0722));
 float pores=absorb*(1.-met)*clamp(.68+.39*rough+.14*dryL,.68,1.);
 float exposed=max(paving,step(14.35,wp.x)*step(wp.x,19.75)*step(abs(wp.z),15.));
 float moisture=clamp(wet*(ground*(.24+.24*exposed)+streak*.32*(1.-nw.y))+.72*pool,0.,1.);
 moisture=min(1.,moisture+.27*deck*wet+.32*wick);
 float film=clamp(wet*(.125*ground+.36*deck+.24*exposed*nw.y+streak*.22*(1.-nw.y))+.88*pool,0.,1.);
 film=min(1.,film+.38*wick);
 if(paving>0.&&wet>.01){
  // Glazed ceramic sheds water towards the kerb. Retain an interrupted
  // film on the crown of the tile and absorption in its porous joints.
  float glaze=smoothstep(.24,.47,orm.b+.14*(streak-.5))*(1.-pit);
  float sheet=paving*wet*smoothstep(.21,.68,noise+.14*streak);
  pool=.65*sheet*glaze;
  film=clamp(wet*paving*(.13+.23*glaze)+.69*sheet*glaze,0.,1.);
  moisture=wet*paving*(.78-.53*glaze);
  rough=mix(rough,.225,glaze*film*.72);
 }
 if(wp.y>3.22&&wp.y<3.26&&wp.x>18.&&wp.z>20.5)film=max(film,shower);
 bool home=wp.z>15.&&wp.z<22.5&&wp.x>14.&&wp.x<20.&&wp.y>3.1&&wp.y<6.4;
 // Inside faces of the two mirrored L2 studios in world/flats.js.
 bool room=wp.x< -22.23&&wp.x> -29.8&&wp.y>=5.99&&wp.y<8.78&&abs(abs(wp.z-36.)-5.905)<1.76;
 if(room||(home&&id==7.)){
  // The two sheltered studios stay dry. Cloth in all bedrooms stays matte.
  film=0.;moisture=0.;if(id==7.)rough=max(.8,rough);
 }
 if(device){
  // Product meshes use their own calibrated swatches and perceptual
  // roughness. Compact cabinet vertices carry an integer finish code.
  float tag=-props.y;
  rough=tag<2.99?tag-2.:tag<3.5?.266:tag<4.5?.404:.54;
  float conductor=smoothstep(.36,.76,props.z);
  met=conductor;
  vec3 swatch=pigments.rgb;
  vec3 alloy=mix(vec3(.56,.588,.619),vec3(.92,.516,.185),smoothstep(.08,.34,swatch.r-swatch.b));
  base=mix(swatch,mix(swatch,alloy,.69),conductor);
  film=0.;moisture=0.;tooth=.094;occlusion=mix(.96,1.,orm.r);
  // Fine directional tooling is stable across curved seams. Use the
  // world axis projected onto the surface, fading near its singularity.
  if(quality>.5&&footprint<.004){
   float closeUp=1.-smoothstep(.00035,.0038,footprint);
   vec3 tool=normalize(vec3(.113,1.,.29));
   vec3 u=tool-dot(tool,N)*N;
   float fine=noise2(vec2(dot(tool,wp)*930.,dot(wp,vec3(39.,0.,-37.))))-.5;
   float dust=noise2(vec2(dot(wp,vec3(173.,86.,27.)),dot(wp,vec3(71.,-138.,121.))))-.5;
   base*=1.+closeUp*(.112*dust+.064*fine);
   rough+=closeUp*(.119*dust+.154*conductor*fine);
   grad+=closeUp*u*(.46*conductor*fine+.18*dust);
  }
  if(tag>5.5){
   // Recessed workstation rotors behind the light ring. Their orientation
   // follows the two opposed rows. Filter blade contrast with distance.
   float side=sign(10.-wp.z);
   float cx=21.48+.592*side;
   cx+=1.66*floor((wp.x-cx)/1.66+.5);
   vec2 uv=vec2((wp.x-cx)*side,wp.y-.952-(tag-6.)*.211)/.0725;
   float r=length(uv);
   float phase=atan(uv.y,uv.x+.0001)+.82*r-time*(4.5+.16*tag)+cx;
   float fade=1.-smoothstep(.0015,.009,footprint);
   float fan=.5+.5*sin(phase*9.)*fade;
   float fin=smoothstep(.19,.34,fan);
   float hub=1.-smoothstep(.26,.29,r);
   vec3 rim=vec3(uv.x*side,uv.y,0.);
   base=mix(vec3(.004),vec3(.058,.093,.11)*(.5+.6*fan),fin);
   base=mix(base,vec3(.22,.27,.31)*(.45+.55*smoothstep(.20,.24,r)),hub);
   met=mix(.28,.74,hub);
   rough=.35;
   grad=2.8*fade*(mix(vec3(-uv.y*side,uv.x,0.)*sin(phase*9.),rim*2.,hub));
  }
  rough=clamp(rough,.16,.9);
 }
 // Wet glass and painted metal retain small drops above the runoff
 // path. Form beads in a common vertical frame with a slowly sliding
 // subset. Don't run rain down a sheltered monitor or PV stencil.
 if(exposed>0.&&rain>.015&&!device&&quality>.5&&footprint<.008&&
    (id==10.||id==11.||id==12.||id==5.)&&nw.y<.015&&dominant>.95&&props.w<.5){
  vec2 bead=plane*vec2(68.,40.);
  float strip=hash21(vec2(floor(bead.x),18.));
  bead.y+=time*max(0.,strip-.74)*6.1;
  vec2 cell=floor(bead);
  float seed=hash21(cell+1.6);
  vec2 r=fract(bead)-.5-.36*(vec2(hash21(cell),seed)-.5);
  r.y*=1.28-.48*strip;
  float fade=(1.-smoothstep(.0016,.0077,footprint))*smoothstep(.95,.999,dominant);
  float cap=fade*smoothstep(.3,1.,seed+rain*.34)*(1.-smoothstep(.016,.094,dot(r,r)));
  vec3 bevel=nw.x>.95?vec3(0.,r.y,r.x):vec3(r,0.);
  grad+=bevel*(3.1*cap/max(.22,tooth));
  rough=mix(rough,.101,cap);
  film=max(film,cap);
 }
 base*=1.-moisture*pores;
 // Water filling fine pores damps slopes. The coat and substrate keep
 // separate roughnesses, avoiding a second mirror on damp concrete.
 rough*=1.-.17*film;
 float reliefGain=tooth*(.77+.21*(1.-smoothstep(3.,43.,distance2))*aged)*(1.+.38*pit-.29*film);
 // Project a common water normal into the mirror, the Fresnel term and
 // the direct-light lobes. Keep the substrate normal in the broken film.
 vec2 ripple=vec2(0.);
 if(pool>.005&&rain>.01&&footprint<.076){
  bool openAir=exposed>.0||wp.z< -24.||deck>.0||
       (wp.x>139.32&&wp.x<154.5&&wp.z>213.85&&wp.z<231.25)||
       (wp.x> -28.21&&wp.x< -21.16&&wp.z>4.9&&wp.z<14.28);
  if(openAir){
   float band=1.-smoothstep(.015,.076,footprint);
   ripple=rain*.158*rainRing(wp.xz*2.7,time);
   if(quality>.5){
    vec2 wind=normalize(vec2(.38,.92)+.18*drift);
    ripple+=waveSlope(wp.xz,wind,68.,.0021*rain,footprint);
    ripple+=waveSlope(wp.xz,turn(wind),119.,.0027*rain,footprint);
   }
   ripple.x+=rain*channel*.004*sin(23.*wp.z+time*4.+noise*5.);
   ripple*=band*pool;
  }
 }
 vec3 n=normalize(N+(1.-pool)*grad*reliefGain+vec3(ripple.x,0.,ripple.y));
 vec2 filtered=filteredRoughness(rough,n);
 rough=filtered.x;
 // One derivative pair for both lobes and all lights. The water normal
 // is level inside quiet pools, so their specular image stays sharp.
 vec2 water=vec2(film,quality>1.5?film*min(.0064,filtered.y):0.);

 float nl=max(0.,dot(N,sun));float vis=nl>0.&&sunlight.r>0.?sunVisibility(wp,N):0.;
 // The chart still owns large-scale visibility. Let the local relief
 // steer SH irradiance on probe-lit hardware, brick and exposed plaster.
 vec3 diffuseNormal=normalize(mix(N,n,.54));
 vec3 GI=wp.y>19.?skyBounce(diffuseNormal):districtGI(wp,diffuseNormal,foliage?vec2(-1.):props.xy,shed);
 float fresnelView=grazing(max(0.,dot(n,V)))*(1.-rough);
 vec3 indirectF=mix(mix(vec3(.04),base,met),vec3(1.),fresnelView);
 vec3 bounce=GI;
 if((device||met>.48||id==10.||id==2.||id==9.||id==12.)&&quality>.5&&rough<.65&&distance2<9.&&wp.y<19.){
  // Low-frequency reflection from the live night / load SH volumes.
  // Keep the sample on the same side of the housing as diffuse GI.
  vec3 R=reflect(-V,n);
  bounce=mix(GI,probeGI(wp+.035*N,R,shed),(1.-rough)*(1.-smoothstep(4.,9.,distance2)));
 }
 // A tilted microscopic facet cannot see below the solid surface. Clamp
 // its ambient specular lobe at the horizon instead of whitening cracks.
 float horizon=clamp(1.+2.*dot(n,V)*dot(n,N)-dot(V,N),0.,1.);
 float cavity=mix(occlusion,1.,.55)*horizon*horizon;
 vec3 lo=GI*base*(1.-met)*(1.-indirectF)*occlusion+
             bounce*indirectF*(1.-.61*rough)*cavity;
 if(sunlight.r>0.&&vis>0.){
  // A smooth puddle covers the pits. Only the exposed substrate loses
  // direct light, never the planar reflection or the incident sky.
  float direct=vis;
  if(quality>1.5&&id<=3.&&strength>0.&&footprint<.012&&pool<.99&&nl<.89){
   vec2 uv=nw.x>.96?P.zy:nw.y>.96?P.xz:P.xy;
   vec3 tangent=(sun-N*nl)*(relief[int(id)]*scale);
   vec2 ray=nw.x>.96?tangent.zy:nw.y>.96?tangent.xz:tangent.xy;
   float shade=reliefBlocker(uv,id,ray,nl,orm.b,lod,crossfade);
   direct*=1.-.72*strength*(1.-pool)*shade*(1.-smoothstep(.003,.012,footprint))*(1.-smoothstep(.54,.89,nl));
  }
  lo+=sunlight*direct*brdf(n,sun,V,base,met,rough,water);
 }
 if(sunlight.r>0.&&id==7.&&pigments.g>pigments.r*1.19)lo+=base*sunlight*.42*sunVisibility(wp,-N)*max(.1,-dot(sun,N));
 if(onFrontage(wp)){
  vec3 spill=shopIrradiance(wp,n,0.,shed,flicker);
  lo+=spill*INV_PI*(base*(1.-met)+.10*indirectF)*occlusion;
 }
 // Only the two booster throats see the lamps inside the cowling.
 // The nearest point on each recessed service strip represents the
 // emitter. Keep this local to the inlets, outside the tiled light budget.
 if(abs(wp.x-21.)<.37&&abs(wp.y-1.676)<1.36&&abs(abs(wp.z+29.)-2.)<1.36){
  float z=wp.z< -29.?-31.:-27.;
  vec2 d=vec2(wp.y-1.676,wp.z-z);
  vec3 A=vec3(20.944,2.681,z+clamp(d.y,-.51,.51))-wp;
  vec3 B=vec3(20.944,.655,z+clamp(d.y,-.27,.27))-wp;
  float falloff=(1.-smoothstep(1.1,1.36,length(d)))*occlusion;
  vec3 top=vec3(.83,2.22,2.9)*brdf(n,normalize(A),V,base,met,max(.47,rough),water);
  vec3 bottom=vec3(1.74,.63,.19)*brdf(n,normalize(B),V,base,met,max(.47,rough),water);
  lo+=falloff*(top/(.21+dot(A,A))+bottom/(.15+dot(B,B)));
 }
 #ifdef DESK_LIGHT
 if(atDesk(wp)&&quality>.5){
  vec3 dl;
  vec3 flux=deskLight(wp,abs(wp.z-10.)>2.,dl);
  lo+=flux*brdf(n,dl,V,base,met,max(.43,rough),water)*2.55*occlusion;
 }
 #endif
 if(device&&props.x< -1.02&&quality>.5&&distance2<16.){
  // Diffused strip embedded in the front of this stand. Keep its
  // influence local, with a wide lobe from the finite emitting surface.
  int slot=clamp(int(round((-props.x-1.05)*12.5)),0,4);
  vec3 D=inspection[slot]-wp;
  float d2=max(.000001,dot(D,D));
  float opening=smoothstep(.0,.42,-D.y*inversesqrt(d2));
  vec3 radiance=vec3(.017,.028,.033)*opening*(1.-.78*shed)/(d2+.006);
  lo+=radiance*brdf(n,D*inversesqrt(d2),V,base,met,max(.41,rough),vec2(0.))*(1.-smoothstep(9.,16.,distance2));
 }
 float emit=props.w;
 if(emit>.5){
  float f=emit<1.5?5.*(1.-shed*.94)*flicker:emit<2.5?3.2*(1.-shed*.78):emit<3.5?3.+sin(time*14.)*.34:emit<4.5?1.+6.*pow(.5+.5*sin(time*2.1),5.):5.*(1.-shed*.78);
  if(emit>5.5&&emit<6.5)f=5.*night*(1.-shed*.64)*mix(1.,flicker,.64);
  if(wp.y>19.&&id==7.)f*=(.36+.65*night)*(.78+.22*smoothstep(-.08,.1,sin(wp.y*118.)));
  if(wp.y<19.&&wp.x>20.&&wp.x<28.2&&abs(wp.z)<5.)f*=mix(.04,1.+.23*sin(time*13.404+wp.x),night);
  if(wp.y<19.&&wp.x>20.&&wp.z< -5.)f*=supply;
  // Three diode lanes on each drawer. Fixed clocks avoid random sparkle
  // and the amber fault indicators stay latched as throughput changes.
  if(wp.x>21.&&wp.x<26.4&&abs(abs(wp.z+10.)-2.712)<.014&&wp.y<2.27&&id==10.&&pigments.b>pigments.r){
   float col=mod(wp.x-21.43+.555,1.11)-.555;
   float address=hash21(round(vec2((col-.144)/.049,(wp.y-.282)/.173)));
   float burst=smoothstep(.22,.84,sin(time*(2.+address*5.)+31.*address));
   f*=.36+.64*burst;
  }
  if(wp.x> -3.54&&wp.x< -3.42&&wp.y>7.34&&wp.y<9.29&&abs(abs(wp.z)-3.96)<.31&&id==10.){
   float unit=hash21(round(wp.yz*83.));
   float traffic=smoothstep(.18,.71,sin(25.*unit+time*(1.+5.*unit)));
   f*=.27+supply*(.27+.53*traffic);
  }
  // Only the status lamps on the two export racks follow D. Service
  // strips, the checkpoint and the public aisle remain independently lit.
  if(wp.x>47.25&&wp.x<52.69&&wp.y<2.32&&abs(abs(wp.z-29.)-1.285)<.018)f*=exportBus;
  // Reeded glazing, dirt on the lower rail, blinds and a fabric fold
  // break up the fluorescent rectangles in both direct and reflected views.
  if(onFrontage(wp)){
   bool west=wp.x<0.;
   vec4 row=bays(west);
   if(abs(abs(wp.x-row.x)-paneOffset)<.006){
    float y=mod(wp.y-row.z,storey)-.52;
    float u=(wp.z-row.y)/row.w;
    float pane=(fract(u+.5)-.5)/(.78*.241)+2.;
    float x=fract(pane);
    float key=hash21(vec2(floor(u+.5)*7.+floor(pane),floor((wp.y-row.z)/storey)));
    float shade=1.-smoothstep(.46+.42*key,.51+.42*key,x+.022*sin(8.*y));
    float blind=1.-step(1.71-key*.71,y);
    float fold=.62+.28*sin(33.*x+sin(1.4*y))+.1*cos(21.*x+y);
    float slat=smoothstep(-.7,.16,sin(77.*y+.68*x));
    float trim=smoothstep(.01,.067,min(x,1.-x))*smoothstep(.02,.23,y);
    float net=mix(fold*.23,.72,shade)*mix(.24+.25*slat,1.,blind);
    f*=net*(.46+.54*trim)*(.57+.38*noise);
   }
  }
  vec3 diode=pigments.rgb;
  if(fair.x>.001&&abs(wp.x+3.222)<.046&&abs(wp.y-9.449)<.018&&abs(wp.z)<3.12)
    diode=mix(diode,loftStrip(wp.z),fair.x);
  lo+=diode*f*feeder(wp);
 }
 if(wp.z< -11.9&&wp.z> -14.1&&wp.x<1.8&&wp.y<3.1&&id==12.)lo+=vec3(1.,.12,.018)*heat*.007;
 // Skip a whole group before doing per-light visibility and BRDF work.
 if(wp.y>19.){
  if(wp.y<31.&&dot(wp-eye,wp-eye)<1500.){
   for(int i=0;i<10;i++){
    vec4 source=roadLight[i];
    vec3 rel=source.xyz-wp;
    float r2=dot(rel,rel);
    if(r2>94.||dot(n,rel)<=0.)continue;
    vec3 L=rel*inversesqrt(max(.0001,r2));
    vec3 Li=roadFlux(source,L,r2);
    lo+=Li*areaBRDF(n,L,V,base,met,max(rough,.24),water,.0144/(r2+.17));
    // Integrate broad strips across the wet top coat to suppress hot pixels.
    float gleam=max(0.,dot(reflect(-L,n),V));
    lo+=Li*film*max(n.y,0.)*.129*pow(gleam,31.);
   }
  }
  vec3 r=reflect(-V,n);
  lo+=film*waterFresnel(dot(n,V))*skyBounce(r)*.92;
 }else if(dot(n,V)>0.){
  ivec2 tile=ivec2(clamp(floor((wp.xz+vec2(132.,96.))/3.),0.,127.));
  highp uvec3 groups=texelFetch(lightTiles,tile,0).rgb;
  for(int g=0;g<3;g++){
   highp uint mask=groups[g];
   for(int j=0;j<32;j++){
    if(mask==0u)break;
    // ES 3.0 has no findLSB. A single set bit is an exactly
    // representable power of two, including the unsigned high bit.
    highp uint bit=mask & (0u-mask);
    int i=g*32+int(floatBitsToUint(float(bit))>>23u)-127;
    mask&=mask-1u;
   vec3 delta=practical[i].xyz-wp;float d2=dot(delta,delta);
   if(d2>54.||dot(delta,n)<=0.)continue;
   if(pathWeight<=0.){
    if(wp.z>15.&&practical[i].z>15.&&wp.x>15.45&&(wp.y-3.16)*(practical[i].y-3.16)<0.)continue;
    if((wp.x-8.)*(practical[i].x-8.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.78)continue;
    if((wp.x-20.)*(practical[i].x-20.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.8)continue;
   }
   float s=1.-d2/54.;
   vec3 Li=power[i]*feeder(practical[i].xyz)*s*s/(d2+.064)*(1.-shed*practical[i].w)*mix(1.,flicker,practical[i].w);
   if(practical[i].x>20.&&practical[i].x<28.2&&abs(practical[i].z)<5.) Li*=mix(.12,1.0+.24*sin(13.404*time),night);
   if(practical[i].x>20.&&practical[i].z< -5.) Li*=supply;
   if(max(Li.x,max(Li.y,Li.z))<.0003)continue;
   float visible=fixtureVisibility(i,wp,delta,N,d2);
   if(visible<=0.)continue;
   Li*=visible;
   // A finite luminaire subtends a larger angle at the workbench.
   // Convolve its angular extent into the GGX slope to bound glints.
   lo+=Li*areaBRDF(n,normalize(delta),V,base,met,rough,water,.0049/(d2+.06));
   }
  }
 }
 #ifdef NEON_STRIPS
 // An extended source softens the direct lobe. The planar mirror still
 // supplies the individual glyphs and parallax on the smoothest pools.
 if(wp.y<12.)for(int i=0;i<NEON_STRIPS;i++){
  if(i>=signCount)break;
  vec3 L;
  vec3 flux=signLight(i,wp,L);
  float nl=dot(n,L);
  if(nl<=0.)continue;
  lo+=flux*brdf(n,L,V,base,met,max(.36,rough),vec2(0.));
  if(film>0.){
   float align=max(0.,dot(reflect(-L,n),V));
   float coverage=mix(.32,1.,1.-pool*reflectOn);
   lo+=flux*(coverage*film*nl*(.044+waterFresnel(dot(n,V)))*pow(align,21.));
  }
 }
 #endif
 lo+=loftLight(wp,n)*(base*(1.-met)+indirectF*.28)*occlusion;
 if(fairAt(wp)){
  vec3 fill=stageFill(wp,n);
  lo+=fill*(base*(1.-met)+indirectF*.21)*occlusion;
  for(int i=0;i<6;i++){
   vec3 L;
   vec3 Li=rigFlux(i,wp,L);
   lo+=Li*areaBRDF(n,L,V,base,met,max(.275,rough),water,.00068);
  }
 }
 if(lamp>.001){
  float attenuation=1./(.28+dot(wp-eye,wp-eye));
  lo+=areaBRDF(n,V,V,base,met,rough,water,.0007*attenuation)*inspectionFlux(-V)*attenuation;
 }
 if((ground>.1||paving>0.)&&film>.001&&reflectOn>.5&&(mirrorY>=0.||bankOn>.5)){
  vec2 r=ripple;
  // Outgoing capillary waves perturb only the reflected image in a pool.
  if(pool>.02 && dot(wp-eye,wp-eye)<36.){
   for(int i=0;i<4;i++){
    vec4 hit=contacts[i];
    if(hit.w<=0.)continue;
    vec2 d=wp.xz-hit.xy;
    float radius=length(d);
    float frontDist=radius-.075-.82*hit.z;
    if(abs(frontDist)>.18)continue;
    float envelope=(1.-smoothstep(.01,.18,abs(frontDist)))*(1.-smoothstep(.04,.96,hit.z));
    r+=d/max(radius,.04)*(.056*hit.w*pool*envelope*sin(frontDist*53.));
   }
  }
  // World-space projection keeps glints attached as Lan turns or leans.
  // Limit excursions on bumps so they cannot sample behind the horizon.
  float breakUp=(1.-pool)*(.056+.068*rough+.052*pit);
  vec2 slopeFilm=r+clamp(grad.xz,vec2(-.4),vec2(.4))*breakUp;
  vec3 coat=normalize(vec3(slopeFilm.x,1.,slopeFilm.y));
  // Use the eye that rendered this texture. At half/quarter cadence a
  // ray from today's eye reprojects incorrectly into yesterday's mirror.
  vec3 origin=bankOn>.5?bankEye:mirrorEye;
  vec3 hitPlane=vec3(wp.x,paving>0.?.0245:.009,wp.z);
  vec3 outgoing=reflect(normalize(hitPlane-origin),coat);
  float span=clamp(2.5/max(.17,outgoing.y),1.5,9.);
  vec3 samplePoint=hitPlane+outgoing*span;
  // Pools reflect at the roughness of the air–water boundary. Merely
  // damp grains retain a broad, pitted reflection instead.
  float airRough=.095+.19*rough+.22*rain+.34*smoothstep(.01,.06,footprint);
  float lod=mix(.73+rough*(quality>.5?2.97:3.64),airRough,pool);
  float spread=mix(.006+.014*rough,.0021*rain,smoothstep(.0,.88,pool))*(1.-viewCos);
  vec3 ref;
  #ifdef TWO_LEVELS
  if(bankOn>.5)ref=reflection(bankMap,bankView,samplePoint,spread,max(0.,lod-1.),lo);
  else
  #endif
  ref=reflection(mirror,reflectedView,samplePoint,spread,lod,lo);
  float F=planarFresnel(dot(coat,V));
  lo=mix(lo,ref,film*F*smoothstep(0.,.05,film));
  if(pool*vis>0.){
   vec2 dd=wp.xz-vec2(-2.,-1.3);
   float caustic=max(0.,sin(24.*dd.x+2.*sin(16.*dd.y+rain*sin(time*.45)))*cos(9.*dd.y+rain*sin(.53*time)));
   lo+=pool*vis*sunlight*.0044*pow(caustic,6.);
  }
 }
 #ifdef SHARD
 color=vec4(lo+vec3(.13,.22,.24)*GI,.13+.36*pow(1.-abs(dot(N,V)),2.)+.22*grimeMask);
 #else
 color=vec4(min(lo,vec3(120.)),1.);
 #endif
}
`,Tf=`// One short secondary ray per visible point, using the main camera depth.
// This captures moving arms, feet and foreground props absent from the static
// BVH. It only attenuates the fraction associated with a visible source.
uniform mat4 worldClip;
uniform sampler2D src;
uniform float contactWeight;
#ifdef TWO_LEVELS
uniform highp usampler2D lightTiles;
uniform vec4 practical[96];
uniform vec3 power[96];
#endif
float contactRay(sampler2D depth,mat4 inverseClip,vec3 P,vec3 N,float dist,float jitter){
 float gain=0.,range=.34;
 vec3 d=sun;
 float nd=dot(N,sun);
 if(nd>.08&&sunlight.r>.04){
  float sunDisk=sunny(shadowP(P+N*.015));
  gain=.47*sunDisk*smoothstep(.08,.37,nd)*smoothstep(.04,1.3,sunlight.r);
 }
#ifdef TWO_LEVELS
 if(gain<.06&&dist<6.8&&quality>1.5&&P.y<14.){
  // Select the dominant practical by incident irradiance. Do one shadow
  // query after selection rather than during the light list traversal.
  ivec2 tile=ivec2(clamp(floor((P.xz+vec2(132.,96.))/3.),0.,127.));
  highp uvec3 groups=texelFetch(lightTiles,tile,0).rgb;
  float strongest=.014;
  vec3 delta=vec3(0.);
  int emitter=-1;
  for(int g=0;g<3;g++){
   highp uint mask=groups[g];
   for(int j=0;j<32;j++){
    if(mask==0u)break;
    highp uint bit=mask & (0u-mask);
    mask&=mask-1u;
    int i=g*32+int(floatBitsToUint(float(bit))>>23u)-127;
    vec4 a=practical[i];
    vec3 v=a.xyz-P;
    float r=dot(v,v),cosine=dot(v,N);
    if(r>=39.||cosine<=.08||r<.03)continue;
    float strength=dot(vec3(.2126,.7152,.0722),power[i])*feeder(a.xyz)*(1.-a.w*shed);
    if(a.x>20.&&a.z< -5.)strength*=supply;
    if(a.x>20.&&a.x<28.2&&abs(a.z)<5.)strength*=mix(.12,1.,night);
    float w=1.-r/39.;
    float score=strength*w*w*cosine*inversesqrt(r)/(r+.12);
    if(score>strongest){strongest=score;emitter=i;delta=v;}
   }
  }
  if(emitter>=0){
   float r=length(delta);
   d=delta/r;range=min(.245,r*.84);
   gain=.37*(1.-smoothstep(4.,6.8,dist))*strongest/(strongest+.24)
       *fixtureVisibility(emitter,P,delta,N,r*r);
  }
 }
#endif
 if(gain<.012)return 0.;
 // Project the endpoints once. March in metres, keeping the projective W.
 // A surface beyond the ray or well in front of it cannot block the ray.
 float bias=.0026+.0012*dist;
 vec4 start=worldClip*vec4(P+N*bias,1.);
 vec4 lengthClip=worldClip*vec4(d*range,0.);
 float occlusion=0.;
 int steps=quality>1.5?10:6;
 for(int j=0;j<10;j++){
  if(j>=steps)break;
  float t=(float(j)+.46+.68*jitter)/float(steps);
  t*=.36+.64*t;
  vec4 v=start+lengthClip*t;
  if(v.w<.06)break;
  vec2 xy=v.xy/v.w;
  float edge=max(abs(xy.x),abs(xy.y));
  if(edge>=1.)break;
  float z=textureLod(depth,.5*xy+.5,0.).r;
  float sheet=1./(inverseClip[3].w+inverseClip[2].w*(z*2.-1.));
  float gap=v.w-sheet;
  float thickness=.025+.046*t+.0025*dist;
  float hit=smoothstep(.54*bias,1.8*bias,gap)*(1.-smoothstep(.68*thickness,thickness,gap));
  occlusion=max(occlusion,hit*(1.-smoothstep(.54,1.,t))*(1.-smoothstep(.94,1.,edge)));
  if(occlusion>.97)break;
 }
 return gain*occlusion*(1.-smoothstep(6.,10.,dist));
}
`,jf=`in vec2 vUv;out vec4 color;
uniform mat4 clipInv;
uniform sampler2D zBuffer;
uniform vec2 size;
uniform float fog;
vec3 unproject(vec2 uv,float z){vec4 w=clipInv*vec4(uv*2.-1.,z*2.-1.,1.);return w.xyz/w.w;}

// Concentration falls quadratically above the water and reaches zero at
// lintel height. Average exactly along a ray, including rays crossing the
// top of the layer. This form avoids dividing two tiny differences on
// horizontal views and uses the actual waterline below the paving.
float mistColumn(float a,float b){
 float bottom=min(a,b),top=max(a,b);
 float u=max(0.,1.-bottom/3.75),v=max(0.,1.-top/3.75);
 float extent=top<=3.75?1.:clamp((3.75-bottom)/max(.00001,top-bottom),0.,1.);
 return extent*(u*u+u*v+v*v)/3.;
}

// Coarse dust inside H-3 scatters more sunlight sideways than the rain.
// Fade the extra lobe inside the walls and above the crane rails. This is
// a change of scattering albedo, not an additive glow on the window mesh.
float bayDust(vec3 p){
 float edge=max(abs(p.x),abs(p.z)-7.);
 float inside=clamp((8.-edge)*.72,0.,1.);
 float loft=clamp((15.-p.y)*.21,0.,1.);
 return inside*loft*clamp(.93-.044*p.x,.58,1.12);
}

#ifdef NEON_STRIPS
// The housing's sphere is only a bound. Inside it integrate the same
// finite area, feeder, front face and lintel tests used by the surface.
// Split the chord at closest approach, biasing each node towards the
// source. This resolves small panels between distant solar march steps.
vec3 tubeAir(vec3 ray,float limit,float sigma){
 vec3 sum=vec3(0.);
 for(int i=0;i<NEON_STRIPS;i++){
  if(i>=signCount)break;
  vec4 source=signCenter[i];
  vec3 d=source.xyz-eye;
  float t=dot(d,ray);
  vec3 perp=d-ray*t;
  float miss2=dot(perp,perp);
  float chord2=1./source.w-miss2;
  if(chord2<=0.)continue;
  float h=sqrt(chord2);
  vec2 ends=clamp(t+vec2(-h,h),0.,limit);
  if(ends.y<=ends.x)continue;
  float mid=clamp(t,ends.x,ends.y);
  float clipped=abs(mid-t)/h;
  float concentration=.34/(signPower[i].w+miss2);
  for(int j=0;j<2;j++){
   float span=abs(ends[j]-mid);
   if(span<.001)continue;
   // Match the mean of the finite emitter's radial kernel
   // (1-s²/h²)²/(miss²+s²+area). As the visible chord shrinks, shift
   // from the hot core towards the centre of the surviving segment.
   float radius=ends[j]-t;
   float r2=radius*radius;
   float node=.575*inversesqrt(sqrt(1.+r2*concentration)+.23*r2/chord2);
   float k=mix(mid,ends[j],mix(node,.43,clipped));
   vec3 L;
   vec3 emission=signLight(i,eye+k*ray,L);
   // Henyey-Greenstein, g = .45. Absorption on both legs. The span
   // vanishes at tangency and at an intervening wall or character.
   float b=1.2025-.9*clamp(dot(L,ray),-1.,1.);
   float phase=.06346*inversesqrt(b)/b;
   float path=k+length(d-ray*k);
   sum+=emission*(span*phase*exp(-sigma*path));
  }
 }
 return sum*(.87*sigma);
}
#endif

// Intersect a finite view segment with the emitting half of a light cone.
// Parameter zero is closest approach. The offset to the source is d-s*ray,
// so cone membership is dot(axis,d-s*ray) >= edge*length(d-s*ray).
// Reflect the parameter if facing away to solve only the positive nappe.
bool clipBeam(vec3 d,float miss2,vec3 ray,vec3 axis,float edge,inout vec2 span){
 float c=dot(axis,ray),k=dot(axis,d);
 float a=c*c-edge*edge;
 if(a<=0.&&k<=0.)return false;
 float disc=k*k+a*miss2;
 if(disc<0.)return false;
 float root=edge*sqrt(disc),b=k*abs(c);
 // Rationalize the exit root near parallel rays. If a>=0 the entry
 // lies at infinity, beyond even the largest possible 9.7 m half-chord.
 float hi=k>=0.?(k*k-edge*edge*miss2)/max(.0000001,b+root):(b-root)/a;
 float lo=a<0.?(b+root)/a:-10.;
 vec2 interval=c<0.?vec2(-hi,-lo):vec2(lo,hi);
 span=vec2(max(span.x,interval.x),min(span.y,interval.y));
 return span.y>span.x;
}

#ifdef TWO_LEVELS
// Share the contact pass uniforms. The tile bits and cached
// octahedral shadows follow the live fixture slots
// (including power cuts, lamp swaps at dusk and intervening doors).
highp uvec3 fixtureTile(vec2 xz){
 ivec2 tile=ivec2(clamp(floor((xz+vec2(132.,96.))/3.),0.,127.));
 return texelFetch(lightTiles,tile,0).rgb;
}
vec3 pendantAir(vec3 ray,float reach,float sigma){
 // Two 7.5 m segments. Every light within 3.4 m of a segment is at
 // most 3.75 + 3.4 m from its midpoint, inside the sqrt(54) tile radius.
 float stop=min(reach,15.);
 highp uvec3 groups=fixtureTile(eye.xz+ray.xz*(stop*.25));
 groups|=fixtureTile(eye.xz+ray.xz*(stop*.75));
 vec3 sum=vec3(0.);
 const vec3 up=vec3(0.,1.,0.);
 for(int g=0;g<3;g++){
  highp uint mask=groups[g];
  for(int j=0;j<32;j++){
   if(mask==0u)break;
   highp uint bit=mask&(0u-mask);
   int i=g*32+int(floatBitsToUint(float(bit))>>23u)-127;
   mask&=mask-1u;
   vec4 source=practical[i];
   // Exclude the small LEDs and low counter lights. The club rig has
   // its own swept beam integrator below.
   if(source.y<2.27||(source.x>20.&&source.x<28.2&&abs(source.z)<5.))continue;
   vec3 d=source.xyz-eye;
   float t=dot(d,ray);
   vec3 miss=d-t*ray;
   float m2=dot(miss,miss);
   if(m2>=11.56)continue;
   float h=sqrt(11.56-m2);
   vec2 span=vec2(max(-h,-t),min(h,stop-t));
   if(span.y<=span.x||!clipBeam(miss,m2,ray,up,.31,span))continue;
   float feedPower=feeder(source.xyz)*(1.-shed*source.w)*mix(1.,flicker,source.w);
   if(source.x>20.&&source.z< -5.)feedPower*=supply;
   vec3 flux=power[i]*feedPower;
   if(max(flux.r,max(flux.g,flux.b))<.25)continue;
   // Split about closest approach so a narrow cone against a distant
   // wall cannot drop between solar march samples. The lamp housing
   // cuts off upward emission; the broad edge softens lateral falloff.
   float mid=clamp(0.,span.x,span.y);
   float scale=.216/(m2+mid*mid+.064);
   for(int k=0;k<2;k++){
    float len=abs(span[k]-mid);
    if(len<.001)continue;
    float s=mix(mid,span[k],.524*inversesqrt(sqrt(1.+scale*len*len)));
    vec3 delta=miss-s*ray;
    float d2=max(.0001,dot(delta,delta));
    vec3 L=delta*inversesqrt(d2);
    float hood=smoothstep(.31,.84,L.y);
    float fade=1.-d2/11.56;
    float b=1.1225-.7*clamp(dot(ray,L),-1.,1.);
    float phase=.06983*inversesqrt(b)/b;
    float clear=fixtureVisibility(i,eye+(t+s)*ray,delta,up,d2);
    float weight=len*phase*clear*hood*fade*fade*exp(-sigma*(t+s+sqrt(d2)));
    sum+=flux*(weight/(d2+.064));
   }
  }
 }
 return sum*(.88*sigma*pathWeight);
}
#endif

// The moving lamp bank is filled only when mounted on the viaduct.
// Reuse the actual fork angles, deck emitters and roadFlux falloff.
vec3 bridgeAir(vec3 ray,float reach,float sigma){
 vec3 sum=vec3(0.);
 float stop=min(reach,(eye.y-19.)/max(.00001,-ray.y));
 for(int i=0;i<10;i++){
  vec4 light=roadLight[i];
  if(light.w==0.)continue;
  vec3 d=light.xyz-eye;
  float range2=dot(d,d);
  if(range2>=324.)continue;
  float t=dot(d,ray);
  vec3 ortho=d-ray*t;
  float miss2=dot(ortho,ortho);
  if(miss2>=94.)continue;
  float h=sqrt(94.-miss2);
  vec2 span=vec2(max(-t,-h),min(stop-t,h));
  if(span.x>=span.y)continue;
  float edge=.15;
  vec3 axis=vec3(0.,1.,0.);
  if(abs(light.w)>=2.){
   float yaw=light.w-10.*sign(light.w);
   axis=vec3(sin(yaw)*.962,.273,cos(yaw)*.962);
   edge=.837;
  }
  if(!clipBeam(ortho,miss2,ray,axis,edge,span))continue;
  // Integrate each side separately. Concentrate taps near the capsule
  // for head-on views but retain the width of a grazing view of the beam.
  float mid=clamp(0.,span.x,span.y);
  float scale=.34/(miss2+mid*mid+.17);
  float gain=1.-smoothstep(100.,324.,range2);
  for(int j=0;j<2;j++){
   float len=abs(span[j]-mid);
   if(len<.001)continue;
   float node=.515*inversesqrt(sqrt(1.+scale*len*len));
   float s=mix(mid,span[j],node);
   vec3 rel=ortho-ray*s;
   float r2=max(.0001,dot(rel,rel));
   vec3 L=rel*inversesqrt(r2);
   // A rain droplet sends more light forward than back. Keep the main
   // lobe around oncoming traffic and a much weaker veil on our own fork.
   float b=1.2209-.94*clamp(dot(L,ray),-1.,1.);
   float phase=.062*inversesqrt(b)/b;
   sum+=roadFlux(light,L,r2)*(gain*len*phase*exp(-sigma*(t+s+sqrt(r2))));
  }
 }
 return sum*(.43*sigma*smoothstep(19.,22.,eye.y));
}

// Select the one-sided tangent whose surface is closest in depth.
 // Derivatives across the silhouette of an arm, boot or grille otherwise
 // borrow a background wall's normal and give an inverted contact line.
 vec3 slopeAt(vec2 centre,vec2 pixel,float z,vec3 point){
  float a=textureLod(zBuffer,centre-pixel,0.).r;
  float b=textureLod(zBuffer,centre+pixel,0.).r;
  bool left=abs(a-z)<abs(b-z);
  float signX=left?-1.:1.;
  return signX*(unproject(centre+signX*pixel,left?a:b)-point);
 }
void main(){
 vec2 at=(floor(vUv*size)+.5)/size;
 float depth=texture(zBuffer,at).x;
 vec3 P=unproject(at,depth);
 float dist=distance(P,eye);
 vec3 dir=(P-eye)/dist;
 float reach=min(38.,dist);
 float jitter=rnd(gl_FragCoord.xy);
 float n=quality<.5?19.:quality>1.5?56.:36.;
 // In a confined space the ray crosses fewer shadow texels. Maintain
 // enough strata for the narrowest slits and use the full march outside.
 n=ceil(mix(n*.41,n,smoothstep(1.,16.,reach)));
 float inc=reach/n;
 // Sun-facing rays through the leaves favour forward scattering. The
 // same visibility samples that cut the shadows also cut these shafts.
 // Low and forward-peaked for humid air beside the western canal.
 // Retain the broader distribution from the dusty, covered annex.
 float canal=smoothstep(7.,12.,-eye.x);
 float g=mix(.43,.63,canal);
 float phase=(1.-g*g)*.07958/pow(1.+g*g-2.*g*dot(dir,sun),1.5);
 vec3 solarScatter=sunlight*(.009+mix(.288,.475,canal)*phase)*vec3(1.,.96,.87);
 // Broad dust phase (g=.23) keeps the light shafts legible from across
 // the room without clipping highlights when looking toward the sun.
 float lobe=1.0529-.46*dot(dir,sun);
 vec3 baySun=sunlight*vec3(1.,.92,.78)*(.032*inversesqrt(lobe)/lobe);
 // Street probes end below the viaduct. Fade to the same sky and
 // window bounce as the wet deck rather than stretching the upper
 // probe row across the towers. Skip its 3D taps at full height.
 float elevated=night*smoothstep(19.,23.,eye.y);
 vec3 ambient=vec3(0.);
 if(elevated<1.)ambient=probeGI(eye+dir*min(reach*.44,5.),-dir,shed)*.355+vec3(.022,.048,.098);
 if(elevated>0.)ambient=mix(ambient,skyBounce(-dir)*vec3(.078,.134,.216),elevated);
 float trans=1.;vec3 scatter=vec3(0.);
 vec3 stepP=dir*inc;
 vec3 sc=shadowP(eye), ds=(lightMatrix*vec4(stepP,0.)).xyz*.5;
 // Integrate uniform extinction exactly. At night, outside the club,
 // there is no solar shadow term and the probe radiance is constant.
 vec3 endP=eye+dir*reach;
 vec3 low=min(eye,endP),high=max(eye,endP);
 bool club=night>.01&&high.x>20.&&low.x<28.&&low.z<4.94&&high.z> -4.94&&low.y<3.25;
 bool uniformAir=low.z>= -8.&&(low.x>= -7.6||high.x<= -9.);
 // Lower the dry background over the western waterfront. Keep most of
 // the added extinction below the canopy rather than veiling the skyline.
 float towpath=smoothstep(137.,152.,eye.x)*(1.-smoothstep(15.,24.,abs(eye.z-222.)));
 float drift=wet*max(.015*canal,.010*towpath);
 bool dark=sunlight.r==0.;
 if(fog>0.&&!club&&uniformAir){
  // Integrate the near and far halves independently. Retain exact total
  // extinction at every quality level, with no exponentials in the loop.
  float split=floor(n*.5);
  float seam=eye.y+stepP.y*split;
  vec2 sigma=vec2(eye.x< -8.3?.017:.011);
  if(drift>0.)sigma+=drift*vec2(mistColumn(eye.y,seam),mistColumn(seam,endP.y));
  vec2 tau=sigma*(inc*fog);
  trans=exp(-dot(tau,vec2(split,n-split)));
  scatter=ambient*(1.-trans);
  if(!dark){
   // No shadow fetches on a segment wholly outside one atlas plane.
   vec3 last=sc+ds*n;
   float beam=1.-trans;
   float dust=0.;
   if(all(greaterThanEqual(max(sc,last),vec3(0.)))&&all(lessThanEqual(min(sc,last),vec3(1.)))){
    vec2 T=exp(-tau);
    float incoming=1.;
    beam=0.;
    for(int i=0;i<56;i++){
     if(float(i)>=n)break;
     float through=float(i)<split?T.x:T.y;
     // Scramble the offset per stratum without a frame seed. Repeated
     // branches and wire fences no longer sample a single aligned comb.
     float u=fract(jitter+float(i)*.618033989);
     float lit=incoming*(1.-through)*sunny(sc+ds*u);
     beam+=lit;
     dust+=lit*bayDust(eye+stepP*(float(i)+u));
     incoming*=through;sc+=ds;
    }
   }
   scatter+=beam*solarScatter+dust*baySun;
  }
 }else if(fog>0.)for(int i=0;i<56;i++){
  if(float(i)>=n)break;
  float u=fract(jitter+float(i)*.618033989);
  vec3 pos=eye+stepP*(float(i)+u);
  float haze=1.+1.9*smoothstep(8.,13.,-pos.z)*exp(-max(0.,pos.y)*.77);
  float ground=max(0.,1.-pos.y/3.75);
  float density=((.011+.006*smoothstep(7.6,9.,-pos.x))*haze+drift*ground*ground)*fog;
  float scatterWeight=1.-exp(-density*inc);
  float lit=dark?0.:sunny(sc+ds*u);
  vec3 radiance=lit*(solarScatter+baySun*bayDust(pos))+ambient;
  if(night>.01&&abs(pos.z)<4.94&&pos.x>20.&&pos.x<28.&&pos.y<3.25){
    float h=3.25-pos.y;
    float k=clamp(floor((pos.x-21.05)/1.125+.5),0.,5.);
    for(int j=-1;j<=1;j+=2){
     float s=float(j);
     vec2 axis=vec2(21.051+k*1.127+h*.114*sin(time+s),s*2.344-h*(s*.69+.35*sin(time*.84+k*.92)));
     float radial=length(axis-pos.xz)/(.055+h*.103);
     radiance+=night*(1.-.72*shed)*exp(-radial*radial*1.9)*(j==1?vec3(51.,1.,9.):vec3(1.,19.,50.))*(.72+.18*sin(time*13.404));
    }
  }
  scatter+=radiance*trans*scatterWeight;trans*=1.-scatterWeight;
  sc+=ds;
 }
 // Near-axis return from Lan's lamp. The integral of 1/(r²+.28)
 // starts at the reflector and ends at the first opaque surface. Use the
 // already integrated density and a backward scattering phase of .026/sr.
 if(lamp>.001&&fog>0.){
  float density=min(.09,-log(max(.0001,trans))/max(.001,reach));
  float rangeWeight=atan(reach*1.889822)*1.889822;
  scatter+=inspectionFlux(dir)*(.026*density*rangeWeight);
 }
#ifdef TWO_LEVELS
 if(fog>0.&&quality>.5&&night>.01&&pathWeight>0.&&eye.y<19.){
  float sigma=-log(max(.0001,trans))/max(.001,reach);
  scatter+=night*pendantAir(dir,reach,sigma);
 }
#endif
#ifdef NEON_STRIPS
 if(fog>0.&&quality>.5&&signCount>0){
  // The four selected signs are local. Estimate line density from the
  // resolved optical depth, never from the distant sky tint or contact AO.
  scatter+=tubeAir(dir,reach,-log(max(.0001,trans))/max(.001,reach));
 }
#endif
 if(eye.y>19.&&quality>.5&&fog>0.&&roadLight[4].w!=0.){
  scatter+=bridgeAir(dir,reach,-log(max(.0001,trans))/max(.001,reach));
 }
 // Closest points of the eye ray and each finite light axis. Integrate
 // across the local Gaussian section, clipped at the first visible surface.
 if(fair.x>.001&&fog>.01){
  for(int i=0;i<6;i++){
   vec3 u=beamAxis(i),a=rigPoint(i)-eye;
   float k=dot(dir,u),den=max(.001,1.-k*k);
   float ax=clamp((dot(a,dir)*k-dot(a,u))/den,0.,-10.11/u.y);
   vec3 d=a+u*ax;
   float along=dot(d,dir);
   float radius=.051+.073*ax;
   float w=radius*inversesqrt(den);
   float visible=smoothstep(-w,w,along)*smoothstep(-w,w,dist-along);
   vec3 crossD=d-dir*along;
   float e=dot(crossD,crossD)/(radius*radius);
   if(visible>.001&&e<15.){
    // Avoid veiling faces when the viewer looks up the axis of a lamp.
    float halo=.38*exp(-2.08*e)+.063*exp(-.31*e);
    float attenuation=exp(-.028*max(0.,along))/(1.+.231*ax);
    scatter+=gel(i)*fog*pulseGain()*halo*visible*attenuation*min(1.74,inversesqrt(den));
   }
  }
 }
 // Add the analytic path through blue air behind the resolved shafts.
 // Limit the additional extinction directly across the solar disk.
 float altitude=1.-smoothstep(.15,.89,abs(dir.y));
 // Keep fading distant windows past the end of the local 38 m march.
 // Integrate them behind the lamps so the near beams retain contrast.
 if(elevated>0.&&dist>38.){
  float distant=exp(-fog*elevated*(.003+.005*altitude)*min(112.,dist-38.));
  scatter+=trans*(1.-distant)*ambient;
  trans*=distant;
 }
 // Keep the warehouse interior's existing probe-sampled dust colour.
 float exterior=mix(.12,1.,smoothstep(5.,10.,max(abs(eye.x),abs(eye.z)-6.)));
 float distanceFog=(1.-night)*fog*exterior*(.006+.007*altitude)*clamp(dist-11.,0.,88.)*(1.-smoothstep(.997,.99996,dot(dir,sun)));
 float skyT=exp(-distanceFog);
 scatter+=trans*(1.-skyT)*vec3(.183,.35,.625);
 trans*=skyT;
 // Horizon-weighted short-range occlusion. Derivatives in world metres.
 vec3 nrm=normalize(cross(dFdx(P),dFdy(P)));
 if(quality>.5&&dist<16.){
  vec3 right=slopeAt(at,vec2(1./size.x,0.),depth,P);
  vec3 above=slopeAt(at,vec2(0.,1./size.y),depth,P);
  vec3 normal=cross(right,above);
  nrm=normal*inversesqrt(max(1e-24,dot(normal,normal)));
 }
 float obsc=0.,angle=jitter*6.283;
 vec2 axis=vec2(cos(angle),sin(angle));
 if(dist<30.&&quality>.1){
 for(int j=0;j<9;j++){
  // Stratify between a few millimetres and the width of a step.
  // Snap to depth texel centres to keep flat roads free of self-shadow.
  float tap=(float(j)+.55+.45*jitter)/9.;
  float radius=min(size.y*.102,max(1.6,(.008+.229*tap*tap)*size.y/max(.2,dist)));
  vec2 q=clamp(at+round(axis*radius)/size,.001,.999);
  vec3 v=unproject(q,texture(zBuffer,q).r)-P;
  float d2=max(1e-9,dot(v,v));
  float cosine=dot(v,nrm)*inversesqrt(d2);
  obsc+=max(0.,cosine-.108)*(1.-smoothstep(.004,.176,d2))*smoothstep(0.,.00002,d2);
  axis=turn(axis);
 }
 }
 // Filter fine contact shadows with the existing depth-aware air resolve.
 // Protect emitters, hard silhouettes and the mirror rail at grazing angles.
 if(contactWeight>0.&&dist<10.&&dot(nrm,-dir)>.115){
  vec3 receiver=textureLod(src,vUv,0.).rgb;
  float bright=max(receiver.r,max(receiver.g,receiver.b));
  float strength=contactWeight*(1.-smoothstep(.97,3.7,bright))*smoothstep(.115,.32,dot(nrm,-dir));
  if(strength>.01)trans*=1.-strength*contactRay(zBuffer,clipInv,P,nrm,dist,jitter);
 }
 color=vec4(scatter,trans*max(.32,exp2(-.478*obsc)));
}
`,Lf=`// Powered glass, its spill and the image in standing water share one drive.
// Use the physical source position rather than the position being shaded.
float signDrive(vec3 p){
 float gain=feeder(p)*(1.-shed*.74)*mix(1.,flicker,.6);
 if(p.x>20.&&p.x<28.2&&p.z< -5.)gain*=supply;
 if(p.x>20.&&p.x<28.2&&abs(p.z)<5.)gain*=mix(.09,1.,night);
 return gain;
}

#ifdef NEON_STRIPS
uniform int signCount;
uniform sampler2D tubePaths;
uniform float tubeWeight;
// Compare first hits with receiver distance before interpolating. Use
// opaque and partial hit distances independently near patterned screens.
float tubeHit(int i,vec3 v,int side){
 float r=length(v);
 vec2 uv=v.xz/max(.00001,dot(abs(v),vec3(1.)));
 if(v.y<0.)uv=(1.-abs(uv.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),uv));
 ivec2 base=ivec2(i%2,i/2+side*2)*64;
 ivec2 q=clamp(ivec2((uv+1.)*32.),ivec2(0),ivec2(63));
 vec3 hit=texelFetch(tubePaths,base+q,0).rgb;
 vec2 gap=r-hit.xy*7.65;
 vec2 stopped=smoothstep(vec2(.051+r*.015),vec2(.12+r*.062),gap);
 return (1.-stopped.x)*(1.-hit.z*stopped.y);
}
uniform vec4 signCenter[NEON_STRIPS], signPanel[NEON_STRIPS], signPower[NEON_STRIPS];
// Evaluate a strip at its representative point on the rectangle. The
// weighted centre keeps normal incidence stable directly under a blade.
// Finite area limits radiance on the bezel. A smooth range cutoff bounds
// work in the packed lanes without an extra shadow map per sign.
vec3 signLight(int i,vec3 p,out vec3 L){
 vec4 source=signCenter[i];
 vec3 d=source.xyz-p;
 float d2=dot(d,d),t=1.-d2*source.w;
 L=vec3(0.);
 if(t<=0.)return vec3(0.);
 vec4 face=signPanel[i];
 float frontDistance=-dot(d.xz,face.xy);
 if(face.z<0.)frontDistance=abs(frontDistance);
 if(frontDistance<-.41)return vec3(0.);
 // Stop light behind the Hẻm 12 walls and the lintels above the openings.
 if(abs(source.z)<15.&&abs(source.x-18.)<10.){
  if((p.x-20.1)*(source.x-20.1)<0.){
   float u=(20.1-p.x)/d.x;
   if(p.y+u*d.y>3.||abs(mod(p.z+u*d.z+5.,10.)-5.)>1.8)return vec3(0.);
  }
  if((p.x-14.22)*(source.x-14.22)<0.)return vec3(0.);
 }
 vec2 axis=vec2(face.y,-face.x);
 float width=abs(face.z);
 vec3 nearest=d;
 nearest.xz-=axis*clamp(dot(d.xz,axis),-width,width);
 nearest.y-=clamp(d.y,-face.w,face.w);
 // Narrow glass edge spill falls on the bayonet screws, brackets and
 // recess behind a single-sided cabinet. Blend the rim into the front
 // lobe so a moving arm cannot cross a hard boundary at the glass.
 float rim=0.;
 if(frontDistance<.12&&face.z>0.){
  vec2 edge=abs(vec2(dot(d.xz,axis),d.y))-face.zw;
  float cutout=smoothstep(-.033,.016,max(edge.x,edge.y));
  if(frontDistance<=0.&&cutout<=0.)return vec3(0.);
  float blend=1.-smoothstep(.0,.12,frontDistance);
  nearest.xz+=face.xy*(.02*blend);
  float rim2=dot(nearest,nearest);
  float fade=max(0.,1.-rim2*5.5);
  rim=fade*fade*cutout*blend*.032/(.046+rim2);
  if(frontDistance<=0.){
   if(rim<=0.)return vec3(0.);
   L=nearest*inversesqrt(rim2+.0001);
   return signPower[i].rgb*(signDrive(source.xyz)*rim);
  }
  d=mix(d,nearest,blend);
 }
 d=mix(d,nearest,.83);
 float inv=inversesqrt(dot(d,d)+.0001);
 L=d*inv;
 float lobe=smoothstep(0.,.095,frontDistance)*(.26+.74*clamp(frontDistance*inv,0.,1.));
 vec4 power=signPower[i];
 if(tubeWeight>.5&&d2>.18&&lobe>0.){
  vec3 lateral=vec3(axis.x,0.,axis.y)*(.54*width);
  vec3 toPoint=p-source.xyz;
  float through=.5*(tubeHit(i,toPoint+lateral,0)+tubeHit(i,toPoint-lateral,1));
  lobe*=through;
 }
 return power.rgb*signDrive(source.xyz)*(lobe*t*t/(d2+power.w)+rim);
}
#endif
`,If=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
// One third resolution. Four bilinear footprints at ±2/3 of a source
// pixel integrate the full 3×3 neighbourhood. A thin tube crossing between
// pixels no longer strobes as the player walks or pans past it.
vec3 highlight(vec2 uv){
 vec3 rgb=texture(src,uv).rgb;
 float peak=max(rgb.r,max(rgb.g,rgb.b));
 float knee=clamp(peak-.46,0.,.72);
 // Soft knee based on the peak channel keeps dim secondary primaries in
 // a cyan or violet halo. Clamp very bright glints by one shared ratio.
 float light=min(7.2,max(knee*knee/1.44,peak-.82));
 return rgb*(light/max(peak,.001));
}
void main(){
 vec2 d=vec2(.66666667)/vec2(textureSize(src,0));
 vec3 a=highlight(vUv+d)+highlight(vUv-d);
 vec3 b=highlight(vUv+vec2(-d.x,d.y))+highlight(vUv+vec2(d.x,-d.y));
 outC=vec4(.25*(a+b),1.);
}
`,Ff=`in vec2 vUv;out vec4 color;
uniform sampler2D src,zBuffer,vol,meter,bloom;
uniform vec2 size,sunUV;uniform float fog,flare,t,ev,speed,shutterMix,ldr,focus,edge,roll,hdr;
uniform mat4 previous,clipInv;
uniform sampler2D history;
uniform float historyWeight;
uniform vec4 lensEye;
float rand(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 filmic(vec3 x){
 // Shoulder, linear segment and gentle toe. Reserve extended values on HDR.
 x=max(x,0.);
 // A gentle density curve below middle grey. Grade in scene linear so
 // reflected neon stays luminous and the wet toe retains colour separation.
 float Y=dot(x,vec3(.2126,.7152,.0722));
 float shade=1.-smoothstep(.018,.27,Y);
 // Split the cool foot from the copper midtones without rotating saturated LEDs.
 float mid=smoothstep(.035,.42,Y)*(1.-smoothstep(.62,2.6,Y));
 float dye=1.-smoothstep(.008,.094,Y);
 x*=mix(vec3(1.041,1.014,.972),vec3(.744,.876,1.012),shade);
 x*=1.+.085*mid-.108*dye;
 x=max(vec3(0.),mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,1.+.045*mid-.055*shade));
 vec3 m=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
 // Soft white shoulder. The old broadband attenuation could *decrease*
 // the brightest channel as the weaker channels crossed the threshold.
 // Map each channel monotonically to a common display white.
 m*=.966;
 vec3 y=m+hdr*1.4*smoothstep(vec3(1.3),vec3(14.),x);
 // Channel-by-channel rolloff turns a bright green, violet or cobalt tube
 // white long before the shoulder. Gently restore its radiance ratios
 // only above reference white. Keep neutral lights and the toe untouched.
 float peak=max(x.r,max(x.g,x.b));
 float purity=1.-min(x.r,min(x.g,x.b))/max(.001,peak);
 float blend=smoothstep(.68,.987,purity)*smoothstep(.84,3.3,peak);
 y=mix(y,x*(max(y.r,max(y.g,y.b))/max(.001,peak)),.57*blend);
 float l=dot(y,vec3(.2126,.7152,.0722));
 return mix(vec3(l),y,.95);
}
void main(){
 vec2 p=(vUv-.5)*2.;float r2=dot(p,p);
 vec2 uv=.5+.5*p*(1.+.024*r2)/1.05;
 uv.x+=roll*p.y*.004;
 vec3 x=texture(src,uv).rgb;
 float z=texture(zBuffer,uv).r;
 vec4 w=clipInv*vec4(uv*2.-1.,z*2.-1.,1.);
 vec4 pr=previous*w;
 // One shutter interval independent of frame rate. Reject history behind
 // the camera and limit blur by length, without changing its direction.
 vec2 move=pr.w>0.0001?(uv-.5-.5*pr.xy/pr.w)*shutterMix:vec2(0.);
 move*=speed*min(1.,.009/max(.00001,length(move)));
 // Keep focus on equipment at arm’s length. Bound the circle of
 // confusion in display pixels, including on a high-DPI screen.
 float defocus=min(max(0.,abs(1./focus-w.w)-.72)*.00054,1.15/size.y);
 vec2 ca=.000115*p*r2*edge;
 vec2 pixel=1./size;
 vec2 tap=pixel*(quality<.5?.18:.118)+vec2(defocus);
 vec3 a=texture(src,uv+ca+tap+move*.53).rgb,b=texture(src,uv-ca-tap-move*.36).rgb;
 vec3 c=texture(src,uv+vec2(tap.x,-tap.y)+move*.24).rgb,d=texture(src,uv-vec2(tap.x,-tap.y)-move*.6).rgb;
 x=.28*x+.18*(c+d)+vec3(.32,.18,.04)*a+vec3(.04,.18,.32)*b;
 // Locally bounded restoration on the linear HDR image. The midtone
 // boost fades across saturated emitters, motion and defocused edges.
 float contrast=0.;
 if(quality>.5){
  vec2 h=vec2(pixel.x,0.),v=vec2(0.,pixel.y);
  vec3 l=texture(src,uv-h).rgb,r=texture(src,uv+h).rgb;
  vec3 btm=texture(src,uv-v).rgb,top=texture(src,uv+v).rgb;
  vec3 ring=(l+r+top+btm)*.25;
  // Restore fine texture selectively. Along high contrast silhouettes
  // follow the lower-gradient axis instead of ringing on both sides.
  vec3 lum=vec3(.2126,.7152,.0722);
  vec2 g=abs(vec2(dot(l-r,lum),dot(btm-top,lum)));
  float span=abs(dot(x-ring,lum));
  contrast=(g.x+g.y+span)/(.032+dot(x+ring,lum));
  float strong=smoothstep(.30,.92,contrast);
  vec3 along=mix(l+r,btm+top,smoothstep(-.1,.1,(g.x-g.y)/(.035+g.x+g.y)))*.5;
  float still=1.-smoothstep(.25,2.,length(move*size)+defocus*size.y);
  vec3 correction=clamp((x-ring)*.82,-.165*x,.225*x);
  vec3 aa=clamp(along-x,-.36*x,.54*x);
  x+=mix(correction,.31*aa,strong)*still/(1.+max(x.r,max(x.g,x.b))*.55);
 }
 if(lensEye.z>.01){
  float coc=circleRadius(1./max(.0001,w.w),lensEye);
  x=lensGather(src,zBuffer,uv,size,vec2(clipInv[3].w-clipInv[2].w,2.*clipInv[2].w),
   lensEye,coc,x,quality>1.5?40:quality>.5?24:13,rand(gl_FragCoord.xy)*6.283);
 }
 vec4 f=texture(vol,uv)*.25;vec2 vx=1./vec2(textureSize(vol,0));
 float total=.25;
 // Four bilinear taps cover the adjacent half-rate fog texels.
 bool crossFilter=quality>.5&&(quality<1.5||float(textureSize(vol,0).x)<size.x*.56);
 for(int i=0;i<8;i++){
  if(crossFilter&&i==4)break;
  float a1=crossFilter?float(i)*1.570796+.392699:float(i)*.785398;
  vec2 q=uv+vec2(cos(a1),sin(a1))*vx*1.34;
  float weight=crossFilter?.1875:.09375;
  // Reject fog and darkening from unrelated depth layers. The fourth
  // inverse projection row gives reciprocal view distance for either tap.
  if(quality>.5){
   float invD=clipInv[2].w*(texture(zBuffer,q).r*2.-1.)+clipInv[3].w;
   weight*=1.-.98*smoothstep(.04,.21,abs(invD-w.w)/max(.025,w.w));
  }
  total+=weight;
  f+=texture(vol,q)*weight;
 }
 f/=total;
 float airFade=(1.-night)*smoothstep(0.,.81,fog)*smoothstep(14.,94.,1./max(.0001,w.w));
 x=mix(x,vec3(.88,.968,1.065)*dot(x,vec3(.2126,.7152,.0722)),.51*airFade);
 x=x*f.a+f.rgb;
 // Spend the available glare energy near the tube, not across the lane.
 // Match the lens radius across changing internal render scales.
 float bias=clamp(log2(size.x/1440.),-.85,1.25);
 vec3 glow=textureLod(bloom,uv,max(0.,.42+bias)).rgb*.073;
 glow+=textureLod(bloom,uv,1.72+bias).rgb*.064;
 glow+=textureLod(bloom,uv,3.07+bias).rgb*.053;
 glow+=textureLod(bloom,uv,4.72+bias).rgb*.031;
 vec3 streak=vec3(0.);
 for(int i=1;i<=3;i++){
  vec2 shift=vec2(.0048*float(i*i),0.);
  float level=.71+.48*float(i)+bias;
  streak+=(textureLod(bloom,uv+shift,level).rgb+textureLod(bloom,uv-shift,level).rgb)*(.014-.0037*float(i));
 }
 float scratch=rand(floor(uv*vec2(278.,193.))); float smear=grime(uv*65.);
 x+=glow*.84+streak*.73+glow*(.17*pow(scratch,12.)+.76*smoothstep(.63,.92,smear))*edge;
 vec2 ds=(uv-sunUV)*vec2(size.x/size.y,1.);
 float ray=pow(abs(cos(5.*atan(ds.y,ds.x))),31.);
 if(flare>0.)x+=sunny(shadowP(eye))*flare*vec3(1.,.693,.32)*(.058+.075*ray)/(length(ds)+.019);
 x*=texture(meter,vec2(.5)).x*exp2(ev)*(1.-edge*.42*smoothstep(.45,2.2,r2));
 // Cooled shadow response, warm exposure rolloff; no pre-lit textures.
 x+=vec3(.00069,.00126,.00227);
 vec3 col=filmic(x);
 col=pow(max(col,vec3(0.)),vec3(1./2.2));
 if(historyWeight<0.)col+=(rand(gl_FragCoord.xy+fract(t)*263.)-.5)*.016*edge;
 col*=1.-0.56*edge*smoothstep(1.1,1.67,pow(abs(p.x),13.)+pow(abs(p.y),13.));
 col=clamp(col/mix(1.,1.52,hdr),0.,1.);
 // Map the entire 39 mm–155 m frustum into one logarithmic depth byte.
 // Never blend two samples simply because they share screen coordinates.
 float zNow=clamp((4.72-log2(max(w.w,.0064)))/12.,0.,1.);
 if(historyWeight>0.&&pr.w>.0001){
  vec2 offset=.5+.5*pr.xy/pr.w-uv;
  // Undo the local Jacobian of the curved lens when sampling history.
  offset=(offset-p*(.048*dot(p,offset)/(1.+.072*r2)))*(1.05/(1.+.024*r2));
  vec2 oldUV=vUv+offset;
  float pixels=length(offset*size);
  if(pixels>.014&&pixels<24.&&all(lessThan(abs(oldUV-.5),vec2(.5)))){
   vec4 old=textureLod(history,oldUV,0.);
   float projected=zNow+log2(pr.w)/12.;
   float agree=1.-smoothstep(.003,.012,abs(old.a-projected));
   // React to lights going out and animated geometry without velocity
   // vectors. A flat surface has tighter bounds than a wire silhouette.
   vec3 delta=old.rgb-col;
   float mismatch=max(abs(delta.r),max(abs(delta.g),abs(delta.b)));
   float detail=smoothstep(.035,.52,contrast);
   float motionTrust=1.-smoothstep(.045+.08*detail,.19+.29*detail,mismatch);
   float limit=.022+.15*detail;
   // No history on a stationary camera, including animated hands and rain.
   float moving=smoothstep(.014,.18,pixels)*(1.-smoothstep(5.,24.,pixels));
   col+=clamp(delta,-limit,limit)*(agree*motionTrust*historyWeight*moving);
  }
 }
 color=vec4(col,historyWeight<0.?1.:zNow);
}
`,Ia=776,bo=64,va=bo*bo*8*4;function Rf(t,e,n,u,b){var o;const g=e*4,l=e*Ia,i=n.centers[g],a=n.centers[g+1],h=n.centers[g+2],r=Math.abs(n.panels[g+2])*.54,m=1/Math.sqrt(n.centers[g+3])+r+.16;t[l]=i,t[l+1]=a,t[l+2]=h,t[l+4]=n.panels[g+1]*r,t[l+5]=0,t[l+6]=-n.panels[g]*r;let p=0;for(let w=0;w<Zt.length&&p<96;w++){const x=Zt[w],c=((o=b==null?void 0:b.list[w])==null?void 0:o.f)??(x.court?0:1);if(c>=.999&&x.kind!=="bamboo"&&x.kind!=="roller")continue;const s=m+x.w*1.5;Math.abs(i-x.x)>s||Math.abs(h-x.z)>s||a<x.y-m||a>x.y+x.h+m||Di(x,c,t,l+8*++p)}for(let w=0;w<u.length&&p<96;w++){const x=u[w],c=x.acrossX?i:h;if(Math.abs((x.acrossX?h:i)-x.plane)>m||c<x.lo-m||c>x.hi+m||a<x.bottom-m||a>x.top+m)continue;const f=l+8*++p,v=(x.lo+x.hi)*.5;t[f]=x.acrossX?v:x.plane,t[f+1]=(x.bottom+x.top)*.5,t[f+2]=x.acrossX?x.plane:v,t[f+3]=x.acrossX?-1:1,t[f+4]=(x.hi-x.lo)*.5,t[f+5]=(x.top-x.bottom)*.5,t[f+6]=0}return t[l+3]=p,p}function qf(t,e,n){const u=t.tubePaths={value:null},b=t.tubeWeight={value:0};let g=null,l=!1,i=!1,a=0;function h(){a++,l=!1,b.value=0,u.value=null;const w=g;g=null,w&&(w.tex.dispose(),w.input.destroy(),w.out.destroy(),w.read.destroy(),w.device.destroy())}function r(w){i=!0,h(),console.warn("Using analytic neon visibility.",(w==null?void 0:w.message)||w)}async function m(w){var c;l=!0;let x;try{const s=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(w!==a)return;if(!s||(c=s.info)!=null&&c.isFallbackAdapter){i=!0;return}if(x=await s.requestDevice(),w!==a){x.destroy();return}x.lost.then(F=>{w===a&&r(F)}),x.addEventListener("uncapturederror",F=>{w===a&&r(F.error)});const f=x.createShaderModule({code:n,label:"Hẻm · octahedral neon visibility"}),v=await x.createComputePipelineAsync({layout:"auto",compute:{module:f,entryPoint:"traceStrip"}});if(w!==a){x.destroy();return}const d=new Float32Array(Ia*4),y=GPUBufferUsage,k=x.createBuffer({size:d.byteLength,usage:y.STORAGE|y.COPY_DST}),M=x.createBuffer({size:va,usage:y.STORAGE|y.COPY_SRC}),z=x.createBuffer({size:va,usage:y.COPY_DST|y.MAP_READ}),S=x.createBindGroup({layout:v.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:k}},{binding:1,resource:{buffer:M}}]}),q=new Mo(new Uint8Array(va),bo*2,bo*4);q.minFilter=q.magFilter=O1,g={device:x,pipeline:v,input:k,out:M,read:z,group:S,data:d,tex:q,busy:!1,count:-1,doors:new Float32Array(Zt.length),ready:!1}}catch(s){x==null||x.destroy(),w===a&&r(s)}finally{w===a&&(l=!1)}}async function p(w){w.busy=!0;try{const x=w.device.createCommandEncoder(),c=x.beginComputePass();if(c.setPipeline(w.pipeline),c.setBindGroup(0,w.group),c.dispatchWorkgroups(bo/8,bo/8,8),c.end(),x.copyBufferToBuffer(w.out,0,w.read,0,va),w.device.queue.writeBuffer(w.input,0,w.data),w.device.queue.submit([x.finish()]),await w.read.mapAsync(GPUMapMode.READ),w!==g)return;w.tex.image.data.set(new Uint8Array(w.read.getMappedRange())),w.read.unmap(),w.tex.needsUpdate=!0,w.ready=!0}catch(x){w===g&&r(x)}finally{w.busy=!1}}function o(w,x,c,s){var y,k,M;if(!w){(g||l)&&h();return}if(b.value=0,!c||i||!(e!=null&&e.length)||!((y=globalThis.navigator)!=null&&y.gpu))return;if(!g){l||m(a);return}const f=g;let v=c!==f.count;for(let z=0;z<c&&!v;z++){const S=z*Ia,q=z*4;v=f.data[S]!==x.centers[q]||f.data[S+1]!==x.centers[q+1]||f.data[S+2]!==x.centers[q+2]}let d=v;for(let z=0;z<Zt.length&&!d;z++){const S=((k=s==null?void 0:s.list[z])==null?void 0:k.f)??(Zt[z].court?0:1);d=f.doors[z]!==Math.round(64*S)}if(!v&&f.ready&&(u.value=f.tex,b.value=1),!(!d||f.busy)){v&&(f.ready=!1),f.count=c;for(let z=0;z<Zt.length;z++)f.doors[z]=Math.round(64*(((M=s==null?void 0:s.list[z])==null?void 0:M.f)??(Zt[z].court?0:1)));for(let z=0;z<4;z++)z<c?Rf(f.data,z,x,e,s):f.data[z*Ia+3]=0;p(f)}}return{update:o,release:h}}const Nf=`// A dispatch traces two points across each fluorescent panel. Each
// hemisphere folds into an octahedron. +Y is the centre, XZ the equator.
// Rows: source + lateral offset, followed by up to 96 signed slabs.
struct Strip {
  lamp: vec4f,
  lateral: vec4f,
  slabs: array<vec4f, 192>
}
@group(0) @binding(0) var<storage,read> strips: array<Strip,4>;
@group(0) @binding(1) var<storage,read_write> result: array<u32>;

@compute @workgroup_size(8,8)
fn traceStrip(@builtin(global_invocation_id) id: vec3u) {
  let slot = id.z % 4u;
  let side = id.z / 4u;
  let cell = id.xy + vec2u(slot % 2u, slot / 2u + side*2u)*64u;
  let coord = cell.x + 128u*cell.y;
  let lamp = strips[slot].lamp;
  let count = u32(lamp.w);
  if (count == 0u) {
    result[coord] = 0x0000ffffu;
    return;
  }
  let origin = lamp.xyz + (2.0*f32(side)-1.0)*strips[slot].lateral.xyz;
  let uv = (vec2f(id.xy)+0.5)/32.0-1.0;
  let height = 1.0-abs(uv.x)-abs(uv.y);
  let xz = select(uv,(1.0-abs(uv.yx))*sign(uv),height<0.0);
  let ray = normalize(vec3f(xz.x,height,xz.y));
  let inv = 1.0/ray.xz;
  var solid = 7.65;
  var screen = 7.65;
  var opacity = 0.0;
  for (var i=0u; i<count; i++) {
    let slab = strips[slot].slabs[2u*i];
    let edges = strips[slot].slabs[2u*i+1u];
    let xPlane = slab.w>0.0;
    let offset = slab.xyz-origin;
    let hit = select(offset.z*inv.y,offset.x*inv.x,xPlane);
    if (hit<0.048 || hit>=solid) {continue;}
    let d = abs(hit*ray-offset);
    let across = select(d.x,d.z,xPlane);
    if (across>edges.x || d.y>edges.y || across<edges.z) {continue;}
    if (abs(slab.w)>.999) {
      solid = hit;
    } else if (hit<screen) {
      screen = hit;
      opacity = abs(slab.w);
    }
  }
  // RGBA8 holds two distances (3 cm steps), transmission and a validity byte.
  result[coord] = pack4x8unorm(vec4f(solid/7.65,screen/7.65,opacity,1.0));
}
`;function Bf(){let t=null,e=null,n=!1,u=-1;const b={history:{value:null},historyWeight:{value:-1}},g={value:null},l=(r,m)=>new Go(r,m,{depthBuffer:!1,stencilBuffer:!1});function i(){b.history.value=g.value=null,b.historyWeight.value=-1,t==null||t.dispose(),e==null||e.dispose(),t=e=null,n=!1}function a(r,m,p,o,w,x,c){if(!(r.tier>0&&r.temporal!==!1&&(!r.capture||r.temporal===!0)&&m>.78)){t&&i();return}(!t||t.width!==p||t.height!==o)&&(i(),t=l(p,o),e=l(p,o)),(w||x>.072||x<=0||c!==u)&&(n=!1),u=c,b.history.value=n?t.texture:null,b.historyWeight.value=n?Math.min(.79,Math.exp(-18*x)):0}function h(r,m,p){if(r(m,e),!e)return;g.value=e.texture,r(p,null);const o=t;t=e,e=o,n=!0}return{prepare:a,finish:h,discard:i,params:b,image:g}}const Df=`// Display-referred detail restoration after integration, bounded separately
// from wet-material sharpening so bright sign edges never acquire dark halos.
uniform sampler2D resolved;
uniform vec2 size;
uniform float edge,t;
in vec2 vUv;
out vec4 color;
void main(){
 vec2 d=1./size;
 vec3 c=texture(resolved,vUv).rgb;
 vec3 a=texture(resolved,vUv+vec2(d.x,0.)).rgb;
 vec3 b=texture(resolved,vUv-vec2(d.x,0.)).rgb;
 vec3 e=texture(resolved,vUv+vec2(0.,d.y)).rgb;
 vec3 f=texture(resolved,vUv-vec2(0.,d.y)).rgb;
 vec3 delta=c-(a+b+e+f)*.25;
 c+=clamp(.12*delta,-.026,.026);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy+fract(t)*263.,vec2(.06711056,.00583715))));
 color=vec4(c+(grain-.5)*.014*edge,1.);
}
`,Cf=`// One pass per layer, two RGBA8 attachments. Use point samples in source
// byte space, before sRGB decoding: albedo's alpha is a normal component.
uniform sampler2D pigment,fields,slope;
uniform float amplitude;
layout(location=0) out vec4 paint;
layout(location=1) out vec4 packedLayer;
void main(){
 ivec2 p=ivec2(gl_FragCoord.xy);
 vec3 base=texelFetch(pigment,p,0).rgb;
 vec3 f=texelFetch(fields,p,0).rgb;
 vec2 normal;
 #ifdef FROM_RELIEF
  // The height fields are power-of-two and periodic. Explicitly wrap the
  // finite differences or the last texel will cut a seam through every tile.
  ivec2 mask=textureSize(fields,0)-1;
  ivec2 h=ivec2(1,0),v=ivec2(0,1);
  vec2 d=vec2(texelFetch(fields,(p-h)&mask,0).g-texelFetch(fields,(p+h)&mask,0).g,
              texelFetch(fields,(p-v)&mask,0).g-texelFetch(fields,(p+v)&mask,0).g);
  vec2 m=normalize(vec3(d*amplitude,1.)).xy;
  normal=floor(128.+127.5*m)/255.;
  f=vec3(2.*f.r-f.g,2.*f.b-f.g,f.g);
 #else
  normal=texelFetch(slope,p,0).rg;
 #endif
 paint=vec4(base,normal.x);
 packedLayer=vec4(f,normal.y);
}
`,de=t=>({value:t}),_t=(...t)=>new fe(...t),uo=(t=1,e=1,n=!1,u=!1)=>new Go(t,e,{depthBuffer:n,depthTexture:n?new V1(t,e,x1):null,type:$r,generateMipmaps:u,minFilter:u?Ga:ko}),Ef="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Yt=(t,e,n=Ef,u={})=>new yt({glslVersion:M0,vertexShader:n,fragmentShader:e,uniforms:t,depthWrite:!1,depthTest:!1,...u});function Vf(t,e){return Promise.all([fr(t.capture,e),t.capture?ts([512,1024,2048][t.tier]):C1(e)]).catch(n=>({error:n}))}async function Yf(t,e,n,u=Vf(n),b=()=>{},g=async()=>{}){D2();const l=new Yr({canvas:t,powerPreference:"high-performance",alpha:!1,antialias:!1,depth:!1});if(!l.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const i=new Ps(64,1,.039,155),a=new vo,h=new vo,r=new b1(-1,1,1,-1,0,1),m=new b1(-22.7,22.7,17.025,-17.025,.1,83),p={format:Wr,type:_r};function o(){if(n.capture)return!1;const ce=l.getContext(),he=new Go(4,4,{...p,depthBuffer:!1});try{return l.setRenderTarget(he),ce.checkFramebufferStatus(ce.FRAMEBUFFER)===ce.FRAMEBUFFER_COMPLETE}finally{l.setRenderTarget(null),he.dispose()}}const w=o();function x(ce,he){const we=uo(1,1,ce,he);return w&&Object.assign(we.texture,p),we}const c=x(!0,!0),s=new $e;let f=0;const v=_t(),d=_t();let y=-1,k=0;const M=x(!0,!1),z=x(!0,!0),S=new Go(1,1,{format:ga,type:U1,depthTexture:new V1(1,1,n.capture?x1:gi)}),q=uo(),F=x(!1,!0),P=uo(64,64,!1,!0);P.texture.format=ga;let L=uo(),T=uo(),V=new $e,A=!0,I=0,N=!0;L.texture.format=T.texture.format=ga;const E=zf(),D={albedo:de(null),packedMap:de(null)};let U=_t(...xr).normalize(),B=new $e,C=new $e,W=new $e;const H=new Float32Array(16),R={fair:de(_t()),figureScale:de(1),exportBus:de(1),contacts:de(H),roadLight:de(null),feed:de(new xo(1,1)),cupSwing:de(0),...E.uniforms,...D,rain:de(0),shower:de(0),rotor:de(0),deskSpin:de(0),deskTaps:de(new Float32Array(12)),night:de(0),supply:de(1),time:de(0),shed:de(0),heat:de(0),wet:de(.78),flicker:de(1),quality:de(n.tier),lamp:de(0),fog:de(1),eye:de(i.position),front:de(_t()),sun:de(U),sunlight:de(_t(10.6,7.27,4.02)),shadow:de(S.depthTexture),lightMatrix:de(B),lampBounds:de(null),practical:de([]),power:de([]),lights:de(0),splash:de(0),cloud:de(0),mirrorEye:de(_t()),bankEye:de(_t()),mirrorY:de(.009),lensEye:de(new on),mirror:de(null),reflectOn:de(0),reflectedView:de(W),bankMap:de(null),bankView:de(s),bankOn:de(0),worldClip:de(new $e),contactWeight:de(0),clipInv:de(C),size:de(new xo),zBuffer:de(M.depthTexture),src:de(M.texture),vol:de(q.texture),meter:de(null),bloom:de(F.texture),ev:de(0),previous:de(V),t:de(0),speed:de(0),shutterMix:de(0),focus:de(6),edge:de(1),roll:de(0),hdr:de(0),flare:de(0),sunUV:de(new xo)},Z=Z2();let j=null,O=null;Object.assign(R,{pathWeight:de(0),lightField:de(null),rayRows:de(Z.data)});const X=_2(R);function K(){return j??(j=Y2().then(ce=>{ce&&(O=ce.keys,R.lightField.value=f0(ce.texture))}))}const ee=fc(l.capabilities.maxFragmentUniforms),_=ma+Bc+`
`+(ee?"#define NEON_STRIPS "+ee+`
`:"")+Lf+`
`,G=l.capabilities.maxFragmentUniforms>=288,Y=uc+`
`+(G?`#define TWO_LEVELS
`:"")+_+E.glsl+`
`+Q2+`
`;Object.assign(R,{signCount:de(0),signCenter:de(null),signPanel:de(null),signPower:de(null)}),R.inspection=de(Array.from({length:5},()=>new fe));const $=Yt(R,Y+pi+qa+Ca+di,ui,{depthWrite:!0,depthTest:!0,side:On}),te=Yt(R,`#define SHARD
`+Y+pi+qa+Ca+di,ui,{transparent:!0,side:On,depthTest:!0,forceSinglePass:!0}),le=new Re(new Ct(128,32,16),Yt(R,ma+K2,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Xr,depthTest:!0}));le.renderOrder=4,a.add(le);let oe=194;const J=()=>(oe=Math.imul(1664525,oe)+1013904223>>>0)/4294967296,Q=new wt,re=[];for(let ce=0;ce<5900;ce++)re.push(J()*21-7.8,J()*8,J()*29-14.5);Q.setAttribute("position",new Ke(re,3));const se=new wi(Q,Yt(R,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",ma.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:_o}));a.add(se);const ie=Yt({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:On,colorWrite:!1}),ne=Yt(R,Y+Tf+`
`+jf),me=new Re(new s0(2,2),ne);me.frustumCulled=!1,h.add(me);function ve(ce,he){me.material=ce,l.setRenderTarget(he),l.render(h,r)}const be=Yt({src:R.src},If),Se=Yt({src:R.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),je=Yt({avg:de(P.texture),old:de(null),dt:de(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),Pe=uo(1,1,!1,!0);R.softScene=de(null);const Ge=Yt(R,Us+`
  in vec2 vUv;uniform sampler2D src,zBuffer;uniform vec4 lensEye;
  uniform mat4 clipInv;out vec4 color;
  void main(){
   color=isolateFar(src,zBuffer,vUv,vec2(clipInv[3].w-clipInv[2].w,2.*clipInv[2].w),lensEye);
  }`),_e=Bf();Object.assign(R,_e.params);const Qe=Yt({resolved:_e.image,size:R.size,t:R.t,edge:R.edge},Df),Xe=Yt(R,ma+Us+Ff),Fe=new Ps,qt=new Ss(_t(0,1,0),-.009),ut=R.size.value,Pn=new vo;for(const ce of[$,te,ne,be,Se,je,ie])Pn.add(new Re(me.geometry,ce));const Jo=new vo;Jo.add(new Re(me.geometry,Xe),new Re(me.geometry,Qe)),l.setRenderTarget(M);const _a=l.compileAsync(Pn,r);l.setRenderTarget(null);const c0=l.compileAsync(Jo,r),Je=typeof e=="function"?await e():e,ea=cc(Je.events);R.roadLight.value=ea.data;const rn=ec(a,R),X0=Fc(a,R,Je.events),cn=Gc(Je),l0=qf(R,Je.occluders,Nf),Wt=pc(Je.labels,ee);R.signCenter.value=Wt.centers,R.signPanel.value=Wt.panels,R.signPower.value=Wt.watts,R.practical.value=cn.positions,R.power.value=cn.power;const Y0=new Mo(cn.cells,128,128,Gr,x1);Y0.needsUpdate=!0,R.lightTiles=de(Y0);let Z0=cn.revision;R.lampBounds.value=cn.bounds,R.lights.value=Je.lights.length;const ns=gl(a,$),Po=yl(a,$),Wa=Pl(a,$),ta=H2(a,$),$a=wl(a,$);function K0(ce){for(const he of[ce.index,...Object.values(ce.attributes)])he==null||he.onUpload(function(){this.array=null})}function f0(ce){var he;return!n.capture&&((he=ce==null?void 0:ce.image)!=null&&he.data)&&(ce.onUpdate=we=>{we.image.data=null}),ce}const p0=[];for(let[ce,he]of Je.draws??i0(Je)){Je.draws&&K0(he);let we=new Re(he,ce==="glass"?te:$);we.name=ce,we.frustumCulled=!!Je.draws,we.renderOrder=ce==="glass"?2:ce==="out"?1:0,a.add(we),p0.push(we)}const Sn=[["H-3 · Lantern gallery",zc,29],["H-3 · Cantilever",Sc,32],["H-3 · Compute loft",wc,29],["Hẻm 12 · Shop fittings",Rc,16],["Hẻm 12 · Arcade",qc,13],["05 · Rack hardware",Oc,10],["Hẻm OS · Desktop",Nc,8]].map(([ce,he,we])=>{const Ie=he();Je.draws&&K0(Ie);const Te=new Re(Ie,$);return Te.name=ce,Te.matrixAutoUpdate=!1,a.add(Te),{mesh:Te,build:he,range:we}});Je.parts.length=0,b("mesh"),await g();const So=Qc(Zr,a,!1,R.time,R.sun,R.sunlight),Q0=pl(a,R,Yt,J,_);let Lt,ln=null;const P0=new Et;async function S0(ce){let he=performance.now();ln=new Et,a.add(ln),ln.add(P0),Lt=Kc(ce,n);for(let[we,Ie,Te,Be,ct=0,xt=0,In=0]of Je.labels){performance.now()-he>25&&(await g(),he=performance.now());const Xn=Ci(we)?-1:we.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(we)?2.2:0,Fn=/^(?:club-screen|run-\d|fab-(laser|mill|print|repair|matter)|owner-screen-|house-screen-|works-screen-|wing-screen|dock-screen-|wreck-screen-)/.test(we),ht=Yt({...R,screen:de(Fn),luminous:de(we.startsWith("metro-")?1.8:we.startsWith("river-shop")?.48:Xn),print:de(null)},Y+Dc+`uniform bool screen;uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
   void main(){
    vec2 pixel=fwidth(tc);vec4 p=texture(print,tc); if(p.a<.025)discard;
    vec3 N=normalize(wn);vec3 l=probeGI(wp,N,shed)+.3183*sunlight*sunVisibility(wp,N)*max(0.,dot(N,sun));
    float beam=smoothstep(.824,.989,dot(front,normalize(wp-eye)));l+=lamp*beam*vec3(10.,11.,12.)/(.28+dot(wp-eye,wp-eye));
    l+=vec3(.16,.156,.141)/(1.+.23*distance(wp,eye));
    if(screen){
     c=vec4(displayGlass(p.rgb,tc,wp,N,origin,l,pixel),p.a);
    }else if(luminous<0.){
     // White printed strokes get a lower drive than saturated tubes so
     // their counters stay open. Do not brighten the black glass substrate.
     float peak=max(p.r,max(p.g,p.b)),low=min(p.r,min(p.g,p.b));
     float tube=smoothstep(.11,.64,peak-low)*(1.-smoothstep(.28,.64,low));
     vec3 phosphor=pow(p.rgb,vec3(2.68+.68*tube));
     float current=signDrive(origin)*mix(1.38-.34*night,3.61,tube);
     c=vec4(phosphor*(l*.16+current),p.a);
    }else c=vec4(pow(p.rgb,vec3(2.2))*(l+luminous*feeder(wp)*(1.-.32*shed)),p.a);
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let pt=new Re(new s0(Te,Be),ht);pt.position.set(...Ie),pt.rotation.set(In,ct,xt),pt.renderOrder=1,(Ie[1]+Be*.5<7?P0:ln).add(pt),Lt.bind(pt,we,Ie[1]>3.2)}b("print"),await Gn()}let na;function Gn(){return na??(na=gn())}async function gn(){const ce=await u;if(u=null,ce.error)throw ce.error;const[he,we]=ce;J0(he,we),n.capture&&n.tier>0&&await K(),await oo,b("gpu"),await g()}function J0(ce,he){for(const[we,Ie]of Object.entries({...ce.uniforms,...he}))R[we].value=f0(Ie.value);E.refine=ce.refine,E.meta=ce.meta}let An=0,Jt=n.capture?n.tier:0,A0=!1,T0=0,At=!1;const eo=new Set;function to(ce){if(n.capture||!E.refine||eo.has(ce))return;eo.add(ce);const he=pn;E.refine(ce).then(we=>{if(!we||he!==pn)return;const{prefix:Ie,t:Te,meta:Be}=we,ct=R[Ie+"fcProbeVolume"];ct.value.dispose(),ct.value=f0(Te),R[Ie+"fcProbeSize"].value.set(...Be.grid),R[Ie+"fcProbeStep"].value=Be.step}).catch(we=>{console.warn("Using compact lighting.",we.message)})}function oa(){n.capture||!n.body||(n.tier&&to(n.night>=.5?1:0),Jt!==n.tier&&!At&&no(n.tier).catch(ce=>{ce.name!=="AbortError"&&(console.warn("Keeping current materials.",ce.message),n.tier=Jt,_n())}))}async function no(ce,he=!1){const we=++An;At=!0;try{await aa(ce,we,pn,he)}finally{we===An&&(At=!1)}}async function aa(ce,he,we,Ie){if(Ee)throw Error("Restoring graphics");if(ce===Jt){!Ie&&n.tier!==ce&&(n.tier=ce,_n());return}const Te=()=>{if(we!==pn||he!==An)throw new DOMException("Detail selection changed","AbortError")},Be=async xt=>{Te(),xt&&l.initTexture(f0(xt)),await g(),Te()},ct=ce===0?await C1():await ts([512,1024,2048][ce],Be,l,Cf);if(we!==pn||he!==An){Object.values(ct).forEach(xt=>xt.value.dispose());return}for(const xt of Object.keys(ct))R[xt].value.dispose(),R[xt].value=f0(ct[xt].value);Jt=ce,!Ie&&n.tier!==ce&&(n.tier=ce,_n())}const Ao=Hc(),sa=T2();let Tn=1,j0=!1,L0=null;function _n(ce=!1){ce!==!0&&(Tn=Ao.reset(!!n.adaptive&&n.tier===2&&!n.capture));const he=Math.max(1,t.clientWidth),we=Math.max(1,t.clientHeight),[Ie,Te]=P2(he,we,devicePixelRatio,n.tier,Tn,n.capture,n.adaptive);ut.set(Ie,Te),i.aspect=he/we,i.fov=a0.radToDeg(2*Math.atan(1.196/Math.max(1.12,i.aspect))),i.updateProjectionMatrix(),(t.width!==Ie||t.height!==Te)&&l.setSize(Ie,Te,!1),M.setSize(Ie,Te);const Be=n.adaptive&&!n.capture?Tn:1;R.figureScale.value=Be;const ct=[.33,.485,Be<.8?.51:Be<1?.62:.705][n.tier],xt=n.capture?ct:Math.min(ct,Math.sqrt(1024*576/(Ie*Te))),In=n.capture?xt:Math.min([.32,.43,.48][n.tier],Math.sqrt(832*468/(Ie*Te)));z.setSize(Math.ceil(Ie*xt),Math.ceil(Te*xt)),q.setSize(Math.ceil(Ie*In),Math.ceil(Te*In)),F.setSize(Math.ceil(Ie/3),Math.ceil(Te/3));const Xn=ll(Ie,Te,n.tier);c.setSize(Math.max(1,Math.floor(Ie*Xn)),Math.max(1,Math.floor(Te*Xn))),R.bankMap.value=null,R.bankOn.value=0;const Fn=n.capture?4096:[2048,3072,4096][n.tier];S.setSize(Fn,Fn*.75),ce?R.reflectOn.value=0:(N=!0,A=!0)}const pe=Wl(a,$);bl(a,R);const ye=xf(a,R,Y,!!Je.draws&&!n.capture,Je.occluders,!!Je.draws&&!n.capture),qe=a.getObjectByName("Shift workers"),en=Rl(qe,$),kt=vc(a,$,R),Nt=xc(a,R),Mt=rc(qe,$);function jn(){ta.beforeDepth(),qe.visible=Q0.group.visible=!1;const ce=L0?_t(L0.x,6,ji-18):j0?_t(-45,6,36):_t(7,4,0);m.position.copy(ce).addScaledVector(U,40),m.lookAt(ce),m.updateMatrixWorld(),B.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),X0.visible=se.visible=le.visible=!1,ln&&(ln.visible=!1),rn.visible=!1;for(const{mesh:he}of Sn)he.visible=!0;a.overrideMaterial=ie,p0.forEach(he=>{he.visible=he.name!=="glass",he.geometry.setDrawRange(0,1/0)}),l.setRenderTarget(S),l.render(a,m),a.overrideMaterial=null,p0.forEach(he=>he.visible=!0),X0.visible=se.visible=le.visible=!0,ln&&(ln.visible=!0),N=!1,Q0.group.visible=!0}const dt=new As,u0=new As,bt=R.worldClip.value,Ye=_t(),Oe=Je.draws?yr(Je.occluders):null;function rt(ce,he,we=W,Ie=R.mirrorY.value,Te=z.height){var Xn,Fn;const Be=he?u0.setFromProjectionMatrix(we):dt;rn.visible=rn.geometry.boundingBox.distanceToPoint(i.position)<9,Oe==null||Oe.prepare(ce.position,Be,he?Ie:null),Lt==null||Lt.face(ce,he?Te:M.height,Oe);for(const{mesh:ht,range:pt}of Sn){const Yn=ht.geometry.boundingBox;ht.visible=Be.intersectsBox(Yn)&&Yn.distanceToPoint(i.position)<pt*(n.tier===0?.65:1)}const ct=i.position,xt=ct.x<-8.3||ct.z<-19.5||ct.z>22||ct.x>31;X0.visible=Ie<0||ct.x<92&&(xt||ct.y>4.52),P0.visible=ce.position.y<15||R.front.value.y<-.54||!((Fn=(Xn=n.body)==null?void 0:Xn.bike)!=null&&Fn.sky);const In=Math.max(720,M.height/Tn)*.5*ce.projectionMatrix.elements[5];for(const ht of p0){const pt=ht.geometry.boundingBox;if(ht.visible=!(he&&(ht.name==="glass"||ht.name==="detail"&&Ie>=0))&&!(ht.name==="detail"&&pt&&ce.position.y>16&&pt.max.y<5)&&(!Je.draws||!pt||(pt.max.x>-30||ce.position.x<-17||pt.min.z<26||ce.position.y>7)&&Be.intersectsBox(pt)),ht.visible&&pt&&(Oe!=null&&Oe.hides(pt))&&(ht.visible=!1),ht.visible&&ht.geometry.userData.ends){const Yn=kr(ht.geometry.userData.ends,pt.distanceToPoint(ce.position),In);ht.geometry.setDrawRange(0,Yn),Yn||(ht.visible=!1)}}}const Wn=_t(),zt=_t(),fn=new Ss,Ce=new on,Ne=new on;function Tt(ce,he,we){(he===c?R.bankEye:R.mirrorEye).value.copy(i.position),qt.constant=-ce,Fe.copy(i),Fe.position.y=-2*qt.constant-i.position.y,i.getWorldDirection(Wn),Wn.y*=-1,Fe.up.set(0,1,0).applyQuaternion(i.quaternion),Fe.up.y*=-1,Fe.lookAt(zt.copy(Fe.position).add(Wn)),Fe.updateMatrixWorld();const Te=fn.copy(qt).applyMatrix4(Fe.matrixWorldInverse);Ce.set(Te.normal.x,Te.normal.y,Te.normal.z,Te.constant);const Be=Fe.projectionMatrix.elements;Ne.set((Math.sign(Ce.x)+Be[8])/Be[0],(Math.sign(Ce.y)+Be[9])/Be[5],-1,(1+Be[10])/Be[14]),Ce.multiplyScalar(2/Ce.dot(Ne)),Be[2]=Ce.x,Be[6]=Ce.y,Be[10]=Ce.z+1,Be[14]=Ce.w,Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),we.multiplyMatrices(Fe.projectionMatrix,Fe.matrixWorldInverse),R.eye.value=Fe.position,Fe.getWorldDirection(R.front.value),rt(Fe,!0,we,ce,he.height),l.setRenderTarget(he),l.render(a,Fe)}let pn=0,Ee=!1;Je.draws&&(t.addEventListener("webglcontextlost",ce=>{ce.preventDefault(),l0.release(),pn++,Ee=!0,An++,At=!1,clearTimeout(T0)}),t.addEventListener("webglcontextrestored",async()=>{const ce=pn;try{const[he,we,Ie]=await Promise.all([wr(g,203909,!0),fr(!1),C1()]);if(ce!==pn)return;he.draws.forEach(([,Te],Be)=>{K0(Te),p0[Be].geometry=Te});for(const Te of Sn){const Be=Te.build();K0(Be),Te.mesh.geometry=Be}ye.restore(),X.release(),R.lightField.value=null,O=j=null,Je.draws=he.draws,J0(we,Ie),Jt=An=0,eo.clear(),A=N=!0,Ee=!1}catch(he){if(ce!==pn)return;console.error("Graphics recovery failed",he);const we=document.getElementById("fail");we&&(we.hidden=!1,we.textContent="Graphics unavailable. Reload to reconnect.")}}));function nt(){if(!Ee){A0=!0,An++,At=!1,clearTimeout(T0),Jt>0&&(T0=setTimeout(()=>{A0&&!Ee&&no(0,!0).catch(ce=>{ce.name!=="AbortError"&&console.warn("Could not park materials.",ce.message)})},3e3)),X.release(),f=0,R.bankMap.value=null,R.bankOn.value=0,R.mirror.value=null,R.reflectOn.value=0,l0.release(),_e.discard(),Lt==null||Lt.trim(!0);for(const ce of[M,z,c,S,q,F,P,L,T,Pe])ce.dispose();A=N=!0}}function Ln(ce,he,we){var ls,fs,ps,us,ds,hs,ms,vs,gs,bs,xs,ys,ws,ks,Ms;if(Ee)return;A0&&(A0=!1,clearTimeout(T0),An++,At=!1),I>=3&&oa();const Ie=Ao.step(At?0:n.pacingDt??he,!n.capture&&!!n.adaptive);Ie!==Tn&&(Tn=Ie,_n(!0));const Te=i.position.z>180&&!n.metro?Li(i.position):null;Te!==L0&&(L0=Te,N=!0);const Be=i.position.x<(j0?-22:-24)&&i.position.z>23&&i.position.z<180;Be!==j0&&(j0=Be,N=!0);const ct=R.feed.value,xt=A?1:1-Math.exp(-he*9);R.exportBus.value+=((((ls=we.served)==null?void 0:ls.D)===!1?0:1)-R.exportBus.value)*xt,ct.x+=((((fs=we.served)==null?void 0:fs.B)===!1?.035:1)-ct.x)*xt,ct.y+=((((ps=we.served)==null?void 0:ps.C)===!1?.025:1)-ct.y)*xt,cn.update(i.position,we,he,A,n.night??0),cn.revision!==Z0&&(Y0.needsUpdate=!0,Z0=cn.revision);const In=n.rays!==!1&&n.tier>0;In?(j||K(),O&&X.update(l,Z.update(cn,(us=n.body)==null?void 0:us.doors,O))):X.release();const Xn=In&&O;R.pathWeight.value=Xn?A||n.capture?1:Math.min(1,R.pathWeight.value+he*3.6):0,R.contactWeight.value=n.contact===!1?0:R.pathWeight.value,ea.update((ds=n.body)==null?void 0:ds.bike),R.signCount.value=ln?Wt.update(i.position,n.tier):0,l0.update(In&&n.tier===2&&(!n.capture||n.compute===!0)&&n.compute!==!1,Wt,R.signCount.value,(hs=n.body)==null?void 0:hs.doors),pe(i.position),i.updateMatrixWorld(),i.getWorldDirection(R.front.value),C.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),A&&V.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),R.night.value=n.night??0,R.supply.value=n.supply??1,Lt==null||Lt.begin(I,ce,{state:we,copies:n.copies,licensed:n.licensed,posted:n.posted,bookings:n.bookings,cargo:n.cargo,lease:n.lease,exportMW:n.exportMW,arrayMW:n.arrayMW,punk:n.punk,net:n.net,rack:R.supply.value,night:R.night.value,fab:n.fab||{},supply:R.supply.value},l,i),R.cloud.value=n.cloud||0,R.rain.value=n.rain||0,R.shower.value=+!!n.shower,Q0.update(),R.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-R.night.value)*(1-.83*(n.cloud||0))),R.rotor.value=sa.step(R.supply.value,he),R.shutterMix.value=A?0:S2(he),R.time.value=R.t.value=ce,R.heat.value=Math.max(0,(we.temp-90)/60),R.shed.value+=((n.dark??we.dark)-R.shed.value)*(A?1:1-Math.exp(-he*2.4)),R.flicker.value=.981+.017*Math.sin(47*ce)-.25*Math.pow(.5+.5*Math.sin(16.32*ce),23)*R.shed.value;const Fn=n.lamp?1:n.reading||0;R.lamp.value=i.userData.monitor?0:A?Fn:R.lamp.value+(Fn-R.lamp.value)*(1-Math.exp(-he*10)),R.contacts.value=((vs=(ms=n.body)==null?void 0:ms.ripples)==null?void 0:vs.data)??H,R.wet.value=n.film??Math.min(1,n.wet*(1-.985*(n.summer||0))+R.rain.value),R.ev.value=n.ev+(i.userData.monitorEV||0)+.17*(n.summer||0),R.fog.value=n.fog+.71*R.rain.value,R.quality.value=n.tier,R.speed.value=n.motion??.5,R.focus.value=n.focus||6,R.edge.value=n.lens?1:0,R.splash.value=Math.max(0,1-Math.abs(ce%23-8)*.5);const ht=n.sunset||0;Math.abs(U.y-(.41-ht*.115)/Math.hypot(.84,.41-ht*.115,.32))>.0018&&(U.set(-.84,.41-ht*.115,-.32).normalize(),N=!0),Po(ce),Wa(ce,n),$a(n.metro,i.position),ns((gs=n.body)==null?void 0:gs.doors)&&(N=!0),So(i),kt.visible=!1,N&&jn(),qe.visible=!0;const pt=i.position,Yn=pt.x>-18&&pt.x<19&&Math.abs(pt.z)<20&&pt.y<11,os=Yn&&n.friday;R.fair.value.set(os?1-.62*R.shed.value:0,n.fairBeat??ce*128/60,n.reducedMotion?1:0),kt.refresh(os),Nt(Yn),ta(ce,he,n,i.position),dt.setFromProjectionMatrix(bt.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),en(n.body,ce,i,dt.planes);const ao=al(i,dt),so=ao??.009;R.mirrorY.value!==so&&(R.mirrorY.value=so,R.bankMap.value=null,R.reflectOn.value=0);const as=A2(i)&&R.wet.value>.015&&i.position.y>so&&i.position.y<5.6&&!(i.position.z>15&&i.position.y>3.2),ss=n.reflect&&(ao!==null||as),ur=n.tier===2&&!n.capture&&ao===null&&v.distanceToSquared(i.position)<.0324&&d.dot(R.front.value)>.9996&&Math.abs(y-R.night.value)<.04&&Math.abs(k-i.fov)<.1,is=ao===null?ur?2:Gi(n.tier):n.tier===0&&!n.capture?2:1,Xa=G&&n.reflect&&as&&i.position.y>.009&&R.wet.value>.12&&cl(dt,ao)&&!(n.capture&&n.bank===!1);Xa||(R.bankMap.value=null,f>0&&(f=n.reflect?f-1:0,f||c.dispose()));const ia=Xa&&(A||!R.bankMap.value||I%[6,3,2][n.tier]===0),rs=ss&&(A||!R.reflectOn.value||ia||I%is===0);ye(n.body??null,!!n.third||!!i.userData.monitor,ce,R.night.value,n.capture?null:dt.planes,rs?so:null),Mt((bs=n.body)==null?void 0:bs.daily);const cs=Ye.copy(i.position).addScaledVector(U,50).project(i);if(R.sunUV.value.set(.5+.5*cs.x,.5+.5*cs.y),R.flare.value=i.position.x<7.8&&R.front.value.dot(U)>.48?.087*R.sunlight.value.x/10.6:0,!n.reflect&&R.mirror.value&&(R.mirror.value=null,R.reflectOn.value=0,z.dispose()),rs){ye.beforeMirror(i.position,((xs=n.body)==null?void 0:xs.talking)>0?n.body.talking:null,ao===null);const gr=R.bankMap.value;R.mirror.value=R.bankMap.value=null,R.reflectOn.value=0,se.visible=!1;try{v.copy(i.position),d.copy(R.front.value),y=R.night.value,k=i.fov,so===.009&&n.tier===2&&!n.capture&&(R.quality.value=0),Tt(so,z,W),R.quality.value=n.tier,ia&&Tt(.009,c,s)}finally{R.quality.value=n.tier,R.eye.value=i.position,i.getWorldDirection(R.front.value),se.visible=!0,ye.afterMirror()}R.mirror.value=z.texture,R.bankMap.value=ia?c.texture:gr,ia&&(f=90),R.reflectOn.value=1}else ss||(R.reflectOn.value=0);R.bankOn.value=+Xa;const dr=n.portrait!==!1&&(!!n.body||!!n.portrait)&&!((ys=n.body)!=null&&ys.bike)&&!((ws=n.body)!=null&&ws.daily)&&!i.userData.monitor,hr=n.capture&&n.portraitActor&&!n.body?{talking:n.portraitActor}:n.body,mr=ye.eyeFocus(i,hr,he,A,dr),ra=n.portrait!==!1&&!i.userData.monitor&&((Ms=(ks=n.body)==null?void 0:ks.daily)==null?void 0:Ms.lensInfo)||mr,vr=n.capture&&!n.body&&n.fStop?Math.max(1,n.fStop):1.45;R.lensEye.value.set(ra.metres,ra.halfSpan,dl(i.projectionMatrix.elements[5],ra.metres,vr)*M.height*ra.strength,Math.min(15,M.height*.018)),rt(i,!1),_e.prepare(n,Tn,M.width,M.height,A,he,R.hdr.value),l.setRenderTarget(M),l.render(a,i),ve(ne,q),ve(be,F),ve(Se,P),je.uniforms.old.value=L.texture,je.uniforms.dt.value=A?12:he,ve(je,T),R.meter.value=T.texture,[T,L]=[L,T],R.lensEye.value.z>.01?(Pe.setSize(Math.ceil(M.width/2),Math.ceil(M.height/2)),R.softScene.value=null,ve(Ge,Pe),R.softScene.value=Pe.texture):R.softScene.value=null,_e.finish(ve,Xe,Qe),Lt==null||Lt.trim(!1,is),V.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),A=!1,I++}_n(),l.setRenderTarget(M);const $n=l.compileAsync(a,i);l.setRenderTarget(null);const oo=Promise.all([$n,_a,c0]);return n.capture&&await Gn(),await g(),{cam:i,renderer:l,render:Ln,resize:_n,quality:no,park:nt,get gi(){return E.meta},addDecals:S0,uniforms:R,resetMeter(){A=!0},triangles:p0.reduce((ce,he)=>ce+he.geometry.index.count/3,0)+Sn.reduce((ce,{mesh:he})=>ce+he.geometry.attributes.position.count/3,0)}}export{Yf as engine,Vf as preload};
