import{b as n0,m as _o,r as Nn,a as sr,c as ds,S as ir,w as rr,g as cr,p as lr}from"./build-Dt63sIy2.js";import{t as ti,i as S1,l as A1,b as Mo,q as j1,a as fr,p as pr,c as dr,f as ni,s as oi,d as ur,e as hr}from"./club-yYa6UfCC.js";import{t as Fe,r as wt,s as Ye,cC as Ia,g as ao,bD as kt,d0 as g0,V as pe,q as bt,cL as e0,d5 as Vn,bK as fa,cy as io,cx as wn,cp as Ft,n as Fa,as as mr,af as vr,a7 as ro,b as Co,U as Ra,aH as gr,cX as no,bk as br,bP as b0,cm as $o,i as ai,aC as xr,bx as si,aF as ii,aa as ri,ca as x0,d9 as C0,d1 as Bt,cl as nt,aw as t0,C as Je,ce as Dn,d7 as h0,cU as Kt,a as nn,ct as Vt,M as He,ak as ci,cA as v0,cd as Xo,ao as ot,D as Bn,S as qa,bt as Eo,cH as Na,cP as li,cr as yr,cZ as wr,cY as U1,cO as kr,cz as B1,bF as Zt,cf as Mr,bL as zr,cs as fi,cu as Pr,a5 as Uo,cM as pi,L as V1,d4 as di,cn as Sr,b$ as Ar,da as jr,aq as Tr,cc as Lr,c0 as Ir,P as us,m as pa,aj as hs,aJ as Fr,F as ms,ay as Rr,aE as qr,H as Nr,B as Dr}from"./geometry-BXsBX7Ca.js";import{W as Br,T as Vr}from"./webgl-40GlnhSc.js";import{p as j0,t as da,c as O1,a as Cr,g as T1,s as Er,k as ui,b as Ur,l as hi,d as mi,e as vi,w as m0,h as pn,f as Or,i as Hr,j as vs,m as Gr,n as Da,o as N0,r as gi,q as bi,u as xi,v as u1,x as Wr,y as _r,z as L1,A as $r,B as Xr,C as Bo,D as Yr,E as gs,F as Zr,G as Kr,H as Qr,I as Dt,J as Ct,K as Jr,L as yi,M as wi,N as ua,O as ki,P as e2,Q as t2,R as V0,S as bs,T as Mi,U as n2,V as o2,W as a2,X as it,Y as s2,Z as i2,_ as r2,$ as c2,a0 as l2,a1 as f2,a2 as p2,a3 as d2,a4 as xs,a5 as u2,a6 as h2,a7 as m2,a8 as v2}from"./index-C-3W02tq.js";import{k as g2,s as E0,p as b2,a as x2,m as y2,d as w2,b as k2,t as M2,c as z2,e as P2}from"./supper-s4VjMEoW.js";import{b as h1,d as S2,l as ys,o as A2,g as ws,r as ks,a as j2,s as M0}from"./runoff-ByzCnz_I.js";function T2(){const t=[],e=(p,o)=>t.push({g:p,mat:o,o:{},gain:1}),n=[],u=[];for(let p=0;p<19;p++){const o=n.length/3;for(let k=0;k<=7;k++)for(let y=0;y<=4;y++){const l=k/7,s=y/4,f=.185+l*(S1.r-.185),v=2*Math.PI*p/19+.45*l-.19*l*l+(.279-.062*l)*s,d=(s-.5)*(.123+.024*l)-.036*Math.sin(s*Math.PI)+.036*l*l;if(n.push(d,f*Math.cos(v),f*Math.sin(v)),y===4||k===7)continue;const x=o+k*5+y,w=x+4+1;u.push(x,x+1,w,w,x+1,w+1)}}const i=new wt;i.setAttribute("position",new Ye(n,3)),i.setIndex(u),i.computeVertexNormals(),e(i,[11,"a0b8ba",.56]);const a=(p,o,k,y)=>e(new Vn(o,k,5,36).rotateY(Math.PI/2).translate(p,0,0),y),h=new Ia([[.001,-.262],[.049,-.257],[.119,-.221],[.185,-.132],[.219,-.034],[.22,.101]].map(([p,o])=>new ao(p,o)),30);e(h.rotateZ(-Math.PI/2),[12,"274859",.34]),a(-.145,.181,.01,[12,"e6b645",.31]),a(.077,S1.r,.022,[11,"aeb0a9",.72]);for(const p of[0,.42,.84])e(new kt(.061,.012,.026).rotateZ(.46).translate(-.091,.199,0).rotateX(p),[12,"f7e2b1",.23]);const r=n0({parts:t})[0][1],m=r.attributes.params;for(let p=0;p<m.count;p++)m.setXY(p,-3,-2.364);return r.computeBoundingSphere(),r}function L2(){const t=[],e=[],n=[];for(const[c,i]of ti.entries())for(let a=0;a<22;a++){const h=t.length/3;for(let r=0;r<4;r++)t.push(26.455,12.045,i),e.push(r%2*2-1,(r>>1)*2-1,(a+.67*c)/22,Math.cos(a*5.13+c));n.push(h,h+1,h+2,h+1,h+3,h+2)}const u=new wt;u.setAttribute("position",new Ye(t,3)),u.setAttribute("seed",new Ye(e,4)),u.setIndex(n),u.boundingSphere=new g0(new pe(27,15,-29),7);const g=new bt({uniforms:{clock:{value:0},density:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),b=new Fe(u,g);return b.name="Mưa Nắng · vapour",b.visible=!1,b}function I2(t,e){const n=T2(),u=ti.map((h,r)=>{const m=new Fe(n,e);return m.name="GT 0"+(r+1)+" · Mưa Nắng",m.position.set(S1.x,S1.y,h),t.add(m),m}),g=L2();t.add(g);const b=()=>{g.visible=!1};let c=0,i=0;function a(h,r,m,p){const o=e0.clamp((m.exportMW||0)/6,0,1),k=o>c?.86:2.2,y=Math.max(0,r),l=-Math.expm1(-y/k);i=(i+12.43*(o*y+(c-o)*l*k))%(2*Math.PI),c+=(o-c)*l;for(let s=0;s<u.length;s++){const f=u[s];f.visible=f.position.distanceToSquared(p)<36**2,f.rotation.x=i+s*1.17}return g.visible=c>.015&&g.geometry.boundingSphere.center.distanceToSquared(p)<65**2,g.material.uniforms.clock.value=h,g.material.uniforms.density.value=c*(.062-.042*(m.night||0)),c}return a.beforeDepth=b,a}const F2=`// Updated only on a fixture hand-off or a moving leaf. Each pixel is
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
`;function R2(t){const e=new fa(-1,1,1,-1,0,1),n=new io;n.setAttribute("position",new Ye([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,2,1,3]);const u=new wn(new Float32Array(96),1).setUsage(Ft);n.setAttribute("fixture",u);const g=new Fa(1,1,mr);g.compareFunction=vr,g.minFilter=g.magFilter=ro;const b=new Co(1,1,{depthTexture:g,format:gr,type:Ra}),c=g.clone();c.needsUpdate=!0,Object.assign(t,{byLamp:{value:c},tintedLeaf:{value:null},raySize:{value:160}});const i=new no,a=new bt({glslVersion:b0,uniforms:t,fragmentShader:F2,depthFunc:br,depthWrite:!0,depthTest:!0,vertexShader:`in float fixture;
  uniform highp sampler2D rayRows;
  uniform vec4 practical[96];
  flat out int slot;flat out vec2 meta;flat out vec3 origin;
  void main(){
   slot=int(fixture);
   origin=practical[slot].xyz;
   meta=texelFetch(rayRows,ivec2(slot,0),0).xy;
   vec2 xy=vec2(slot%12,slot/12)+(position.xy*.5+.5);
   gl_Position=vec4(xy/vec2(6.,4.)-1.,0.,1.);
  }`}),h=new Fe(n,a);h.frustumCulled=!1,i.add(h);const r=new Float32Array(t.rayRows.value.image.data.length);function m(o,k){const y=t.byLamp.value===c;if(!k&&!y)return;const l=t.rayRows.value.image.data;let s=0;for(let x=0;x<96;x++){let w=y;for(let M=4*x;M<l.length;M+=384)for(let z=M;z<M+4;z++)l[z]!==r[z]&&(w=!0,r[z]=l[z]);w&&(u.array[s++]=x)}if(!s)return;const f=t.lightField.value.image.width;t.raySize.value=f,b.setSize(12*(f+4),8*(f+4)),n.instanceCount=s,u.needsUpdate=!0;const v=o.autoClear,d=o.getRenderTarget();try{o.autoClear=!1,o.setRenderTarget(b),o.render(i,e),t.byLamp.value=b.depthTexture,t.tintedLeaf.value=b.texture}finally{o.autoClear=v,o.setRenderTarget(d)}}function p(){t.byLamp.value!==c&&(b.dispose(),t.byLamp.value=c,t.tintedLeaf.value=null)}return{update:m,release:p}}const q2="./",N2="?b=882d8d59b30c",z0=96,H1=8,zi=(t,e,n)=>Math.fround(t)+","+Math.fround(e)+","+Math.fround(n);function D2(t){const e=t.indexOf(10);if(e<1||e>32768)throw Error("Bad light field header");const{version:n,side:u,lamps:g}=JSON.parse(new TextDecoder().decode(t.subarray(0,e)));if(n!==1||!Number.isInteger(u)||u<16||u>512||!Array.isArray(g)||g.length>256||!g.length||t.length!==e+1+u*u*g.length)throw Error("Invalid light field");const b=new Map;for(const i of g){if(!Array.isArray(i)||i.length!==3||!i.every(a=>Number.isFinite(a)&&Number.isFinite(Math.fround(a))))throw Error("Invalid light origin");b.set(zi(...i),b.size)}if(b.size!==g.length)throw Error("Repeated light origin");const c=new si(t.subarray(e+1),u,u,g.length);return c.format=ii,c.minFilter=c.magFilter=ri,c.needsUpdate=!0,{texture:c,keys:b}}async function B2(){if(!globalThis.DecompressionStream)return null;try{const t=await fetch(q2+"fast/traced.pack"+N2,{priority:"low"});if(!t.ok)throw Error("Light field HTTP "+t.status);const e=t.body.pipeThrough(new DecompressionStream("gzip"));return D2(new Uint8Array(await new Response(e).arrayBuffer()))}catch(t){return console.warn("Using direct lighting without the static shadow field.",t.message),null}}function V2(t,e,n,u){const g=t.kind==="roller",b=t.kind==="bamboo",c=t.kind==="frosted",i=t.w*.5,a=g?da(t,0,e):0,h=b?da(t,1,e):c?i*e:0;n[u]=t.x+(t.axis==="z"?h:0),n[u+1]=t.y+(a+t.h)*.5,n[u+2]=t.z+(t.axis==="x"?h:0),n[u+3]=(t.axis==="x"?1:-1)*(t.kind==="gate"?.31:t.kind==="frosted"?.48:b?.93:1),n[u+4]=c?i*(1-e):i,n[u+5]=(t.h-a)*.5,n[u+6]=b||g||c?0:i*e,n[u+7]=0}function C2(){const t=new Float32Array(z0*4*(1+H1*2)),e=new $o(t,z0,1+H1*2,ai,xr),n=new Float64Array(j0.length).fill(-1),u=new Float32Array(8),g=Array.from({length:z0},()=>[]);let b=-1,c=null;function i(a,h,r){let m=b!==a.revision||c!==r;const p=h==null?void 0:h.list;for(let o=0;o<j0.length;o++){const k=p?p[o].f:j0[o].court?0:1;n[o]!==k&&(n[o]=k,m=!0)}if(!m)return!1;if(b!==a.revision||c!==r){c=r,b=a.revision;const o=a.positions;for(let k=0;k<z0;k++){const y=k*4,l=o[y],s=o[y+1],f=o[y+2],v=g[k];t[y]=(r==null?void 0:r.get(zi(l,s,f)))??-1,v.length=0;for(let d=0;d<j0.length;d++){const x=j0[d],w=x.axis==="x",M=w?l-x.x:f-x.z,z=Math.max(0,Math.abs(w?f-x.z:l-x.x)-x.w*(x.kind==="bamboo"?1.5:.5)),S=Math.max(0,x.y-s,s-x.y-x.h);M*M+S*S+z*z<54.5&&v.push(d)}}}for(let o=0;o<z0;o++){let k=0;for(const y of g[o]){const l=j0[y],s=n[y];if(s>=.999&&l.kind!=="roller"&&l.kind!=="bamboo")continue;if(k===H1)break;V2(l,s,u,0);const f=4*(o+z0*(1+2*k));for(let v=0;v<4;v++)t[f+v]=u[v],t[f+z0*4+v]=u[4+v];k++}t[4*o+1]=k}return e.needsUpdate=!0,!0}return{data:e,update:i,candidates:g}}const E2=`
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

`,U2=`// The direct renderer shares one radial depth cache across still scenery,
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
`;function O2(){const t=[];function e(c,i,a,h,r,m,p){const o=new kt(h,r,m).translate(c,i,a);o.setAttribute("part",new C0(new Uint8Array(24).fill(p),1)),t.push(o)}e(0,0,.002,.071,.107,.005,0),e(0,.009,.009,.056,.061,.011,1),e(0,.009,.016,.049,.052,.004,2),e(0,-.035,.009,.054,.014,.009,3);for(const c of[-1,1])e(c*.029,.009,.012,.005,.018,.017,4);const n=new io().copy(_o(t)),u=new Float32Array(4*O1),g=new x0,b=new pe;for(let c=0;c<O1;c++)u.set(Cr(c),4*c),g.expandByPoint(b.fromArray(u,4*c));return n.boundingBox=g.expandByVector(new pe(.036,.054,.021)),n.boundingSphere=n.boundingBox.getBoundingSphere(new g0),n.setAttribute("socket",new wn(u,4)),n.instanceCount=O1,n}function H2(t,e){const n=O2(),u=new bt({glslVersion:b0,uniforms:e,vertexShader:`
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
   }`}),g=new Fe(n,u);return g.name="Hall 4 · DANCO export array",g.matrixAutoUpdate=!1,g.visible=!1,t.add(g),g}const{sin:Ue,cos:Qe,PI:T0}=Math,Vo=T0*2,qn=(...t)=>new pe(...t),Ms={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],silk:[10,"ebcf99"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},G2=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function zs(t,e,n=0){const u=t?.244*e:.042+.159*e;if(!t)return[u,.0028+.08*u,0];if(t<0)return[u,-.0028,0];const g=-.119*n,b=T1.pivot[0]*.001,c=T1.pivot[1]*.001,i=u-b,a=.0028+.08*u-c;return[b+Qe(g)*i-Ue(g)*a,c+Ue(g)*i+Qe(g)*a,0]}function W2(t,e){const n=[];let u=0;function g(s,f,v=1){n.push({name:s,mat:Ms[s]||Nn[s],gain:v,g:f,o:{}})}function b(s,f,v,d,x,w,M,z=0,S=1){g(s,new Bt(1,14,9).scale(x,w,M).rotateZ(z).translate(f,v,d),S)}function c(s,f,v,d,x){g(s,new nt(v,d,x,32).translate(0,f,0))}function i(s,f,v,d,x=d){const w=qn(...f),M=qn(...v),z=M.clone().sub(w),S=w.add(M).multiplyScalar(.5),D=new nt(x,d,z.length(),8);D.applyQuaternion(new Kt().setFromUnitVectors(qn(0,1,0),z.normalize())),g(s,D.translate(S.x,S.y,S.z))}function a(s,f,v,d=11){const x=new Dn(f.map(w=>qn(...w)));g(s,new h0(x,d,v,5))}function h(s,f,v,d){g(s,new Vn(v,d,6,36).rotateX(T0/2).translate(0,f,0))}const{form:r,id:m}=e,p=r==="broth",o=r==="bread",k=m==="bun"||m==="rieu";if(t==="bowl"){g("porcelain",new Ia(G2.map(s=>new ao(...s)),40),1.32),h("jade",.039,.109,.0032),h("rim",.05,.112,.0021),h("jade",-.045,.052,.0035);for(let s=0;s<22;s++){const f=s*Vo/22;for(const v of[-1,1]){const d=new Bt(1,6,4).scale(.004,.014,.0015);d.rotateZ(.5*v).rotateX(.31).translate(.0055*v,.016,.104).rotateY(f),g(s%3?"jade":"rim",d)}}if(c(p?k?"chilli":"soup":"milk",.024,.101,.096,.014),p)for(let s=0;s<19;s++){const f=[];for(let v=0;v<=10;v++){const d=.04+.017*Ue(v*.85+s*.49),x=v*.57+s*.78;f.push([Qe(x)*d+.011*Qe(s),.032+.005*Ue(v+s),Ue(x)*d+.019*Ue(s)])}a("milk",f,.002,24)}else{for(let s=0;s<80;s++){const f=s*2.399,v=.081*Math.sqrt(s/80);b(m==="xoi"&&s%3?"yellow":"milk",Ue(f)*v,.034+.009*Qe(v*14),v*Qe(f),.009,.004,.005,Ue(s))}m!=="xoi"&&(b("porcelain",.038,.046,-.014,.047,.009,.049),b("yellow",.04,.053,-.017,.02,.013,.019))}if(m==="pho"||m==="bun"){for(let s=0;s<5;s++){const f=s*.453-.36,v=s*2.71,d=(z,S,D)=>{const q=.0045*Ue(z*190+v)+.0019*Qe(D*307+v);return qn(z,.038+.0015*s+S+q+D*.32,.064+D).applyAxisAngle(qn(0,1,0),f-1.38)},x=new Bt(1,16,8).scale(.026,.0035,.013),w=x.attributes.position;for(let z=0;z<w.count;z++){const S=d(w.getX(z),w.getY(z),w.getZ(z));w.setXYZ(z,S.x,S.y,S.z)}x.computeVertexNormals(),g("brisket",x,.94+.09*(s%3));const M=[];for(let z=-6;z<=6;z++){const S=z/7;M.push(d(.026*S,.0013,.012*Math.sqrt(1-S*S)).toArray())}a("marrow",M,.00128,12)}for(let s=0;s<5;s++){const f=s*2.39;g("onion",new Vn(.0055,.00115,5,14).rotateX(1.31+.39*Qe(f)).rotateZ(.19*Ue(f)).translate(.04*Qe(f),.041+.002*Ue(f),.04*Ue(f)))}for(let s=0;s<3;s++)g(s===1?"herb":"basil",new Bt(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(s*.84-.78).translate(.04,.04,-.029))}else for(let s=0;s<6;s++){const f=s*.43-.28;b(m==="ca"?"cut":m==="rieu"?"shrimp":m==="meal"||m==="xoi"?"mustard":"pork",-.049*Qe(f),.046,.06*Ue(f),.02,.007,.015,s*.52,1.23)}for(let s=0;s<26;s++){const f=s*13.21,v=.053+.03*Ue(s*4.33);b(s%7===0?"red":s%2?"cuke":"herb",v*Qe(f),(p?.038:.054)+.004*Ue(s*3.7),v*Ue(f),.003,.002,s%3?.005:.011,s*1.76)}if(p)for(let s=0;s<9;s++){const f=s*.31;b("chilli",Qe(f)*.082,.032,Ue(f)*.082,.005,.001,.005)}}else if(t==="sticks"){const s=p?2:1;for(let f=0;f<s;f++){const v=p?2*f-1:0;v>0&&(u=n.reduce((z,S)=>z+S.g.attributes.position.count,0));const d=z=>zs(v,z),x=d(0),w=d(.831),M=d(1);i(p?"cardboard":"metal",x,w,.0022,.0042),i(p?"maroon":"brass",w,M,.0042,.0047),p&&i("rim",w,d(.867),.0046)}if(!p){i("metal",[.03,4e-4,0],zs(0,0),.0033,.0022);const f=new Bt(1,24,12).scale(.024,.0012,.016),v=f.attributes.position;for(let d=0;d<v.count;d++){const x=v.getX(d),w=v.getZ(d);v.setY(d,v.getY(d)+.006*((x/.024)**2+(w/.016)**2))}f.rotateZ(-.147).translate(.009,-.001,0).computeVertexNormals(),g("metal",f)}}else if(t==="mouthful"){if(p)for(let s=0;s<6;s++)a(s%2?"milk":"silk",[[0,0,0],[0,-.08,0]],.0017,24);else b("milk",.006,.006,0,.017,.007,.013,-.147),b(m==="tam"?"pork":"yellow",.006,.013,0,.009,.005,.007,-.147);p||b("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(t==="cup"){c("mug",-.033,.044,.033,.087),h("rim",-.074,.032,.002),h("ivory",.009,.044,.0024);for(let s=0;s<26;s++){const f=s*Vo/26;i("jade",[.033*Ue(f),-.066,.033*Qe(f)],[.044*Ue(f),.009,.044*Qe(f)],.0012)}h("metal",.075,.047,.002),g("jade",new nt(.047,.044,.065,36,1,!0).translate(0,.042,0)),h("ivory",.02,.045,.0015);for(let s=0;s<4;s++){const f=s*T0/2;i("metal",[.043*Ue(f),.01,.043*Qe(f)],[.047*Ue(f),.075,.047*Qe(f)],.001)}a("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(t==="liquid"){c(m==="lime"?"cuke":m,.035,.046,.043,.066),m==="coffee"&&h("cut",.063,.044,.002);for(let s=0;s<6;s++){const f=s*Vo/6;g("ice",new kt(.018,.017,.019).rotateZ(.51*s).rotateX(f).translate(.026*Qe(f),.069,.026*Ue(f)))}m==="lime"&&b("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(t==="wrap"){if(o){b("crust",0,.014,-.109,.042,.027,.116,0,1.48),b("crust",0,-.023,-.107,.041,.018,.112,0,1.18),b("cut",0,-.011,-.108,.044,.007,.11);for(let v=0;v<5;v++){const d=-.021-.036*v;b("pork",.002,-.006,d,.044,.008,.021,.06*v),b("cuke",.017,.003,d,.028,.004,.024,-.18),b("shrimp",-.02,0,d,.023,.005,.019,.2),b("cut",.002,.037-.017*((v-2)/2)**2,d-.016,.029,.003,.006);for(const x of[-1,1])b("herb",x*.041,.004,d,.014,.004,.012,x*.53)}}else{b("milk",0,0,-.069,.027,.024,.075);for(let v=0;v<4;v++){const d=-.018-v*.029;b("shrimp",-.006,.012,d,.02,.013,.012),b("cuke",.016,-.006,d,.012,.015,.016),b("herb",.001,.001,d,.012,.023,.016)}}const s=o?.045:.029,f=o?.175:.116;g("paper",new nt(s+.002,s-.002,o?.112:.072,22,1,!0).rotateX(T0/2).translate(0,0,-f),.79),b("chalk",0,0,o?-.231:-.152,s*.96,s*.95,.007,0,.83);for(const[v,d,x]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])g(x,new nt(s+.0029,s+.0025,d,23,1,!0).rotateX(T0/2).translate(0,0,-f*v));for(let v=0;v<4;v++)for(const d of[-1,1]){const x=d*.54+v*.098;b("maroon",s*Ue(x),s*Qe(x),-f,.003,.002,.012,-x)}}else if(t==="quilt"){const s=new t0(1,1,48,44);g("maroon",s,1.52)}const y=n0({parts:n})[0][1];if(t==="mouthful"&&p&&(y.attributes.position.setUsage(Ft),y.attributes.normal.setUsage(Ft)),u){const{position:s,normal:f}=y.attributes;y.userData.pick={upper:u,xyz:s.array.slice(u*3),normals:f.array.slice(u*3)},s.setUsage(Ft),f.setUsage(Ft)}const l=y.attributes.params;for(let s=0;s<l.count;s++)l.setX(s,-3);if(t==="quilt"){const s=y.attributes.tint;for(let f=0;f<l.count;f++){const v=f%49,d=Math.floor(f/49),x=d===0||d===3||v===2||v===46,M=d===2&&v%3===1?[7,"b2754b"]:x?Ms.vermilion:Nn.maroon,z=1.48+.11*Qe(v*T0/3)*Qe(d*T0/3)+.09*Ue(v*3.3+d*4.87),S=new Je("#"+M[1]).multiplyScalar(z);s.setXYZ(f,S.r,S.g,S.b)}}for(const s of n)s.g.dispose();return y}function _2(t,e){if(t.userData.taken===e.taken)return;const{position:n}=t.attributes;if(!t.userData.tip){const g=t.userData.tip=[],b=e.form==="bread",c=b?.044:.028;for(let i=0;i<n.count;i++){const a=n.getZ(i),h=n.getX(i)/c,r=n.getY(i)/c,m=Kn((a+(b?.108:.077))/(b?.101:.071));if(m<=0)continue;const p=1-.23*Math.min(1,h*h+.43*r*r);g.push(i,a,m*p)}}const u=t.userData.tip;for(let g=0;g<u.length;g+=3)n.setZ(u[g],u[g+1]-u[g+2]*e.taken);n.needsUpdate=!0,t.computeVertexNormals(),t.userData.taken=e.taken}function $2(t,e){const{position:n,normal:u}=t.attributes,{upper:g,xyz:b,normals:c}=t.userData.pick;if(t.userData.opening===e)return;t.userData.opening=e;const i=-.119*e,a=Qe(i),h=Ue(i),r=T1.pivot[0]*.001,m=T1.pivot[1]*.001;for(let p=0;p<b.length;p+=3){const o=g+p/3,k=b[p]-r,y=b[p+1]-m;n.setXY(o,r+a*k-h*y,m+h*k+a*y),u.setXY(o,a*c[p]-h*c[p+1],h*c[p]+a*c[p+1])}n.needsUpdate=u.needsUpdate=!0}function X2(t,e){var k;const{position:n}=t.attributes,{t:u,fall:g,swallow:b,lipDelta:c}=e,i=Math.max(0,g.y-.028),a=(k=t.userData).pts??(k.pts=Array.from({length:25},()=>qn())),h=qn(),r=qn(),m=qn(),p=b>0,o=p?c.length():0;for(let y=0;y<6;y++){const l=y*2.373+(u>2.1?.86:0),s=(.078+.029*y)*(1-b),f=Math.min(s,i+.012),v=Kn((i-s+.01)*23),d=(y-2.5)*.0022,x=Kn(i*11),w=e.pickup;for(let M=0;M<=24;M++){const z=(M-3)/21,S=Math.abs(z)*(z<0?.1*(1-b):f),D=o>1e-7?Math.max(0,1-S/o):0,q=Math.max(0,S-o),P=f>.001?q/f:0,R=(1-v)*P*P,I=Kn(P*4)*(.003+.006*v)*x,V=-g.x*R*.46+.018*P*v*Ue(8*u+l*.24),L=-g.z*R-.02*P*v*Ue(u*11+l*.165),A=c.x*D+d+V+I*Ue(12*P+l+3*u),T=c.y*D+.002-q,N=c.z*D+L+.0038*Math.tanh(21*z)+I*Qe(9*P-l+3*u),C=a[M].set(A,T,N);if(C.y+g.y<.073){const H=Math.hypot(A+g.x,N+g.z),j=.074+.033*Kn((C.y+g.y-.024)*20);H>j&&(C.x=j*(A+g.x)/H-g.x,C.z=j*(N+g.z)/H-g.z)}}for(let M=0;M<=24;M++){h.copy(a[Math.min(M+1,24)]).sub(a[Math.max(0,M-1)]).normalize(),r.set(0,h.z,-h.y).normalize(),m.crossVectors(h,r);const z=.00152*w*(M===0||M===24?.42:1);for(let S=0;S<6;S++){const D=z*Qe(S*Vo/5),q=z*Ue(S*Vo/5),P=a[M];n.setXYZ(y*150+M*6+S,P.x+D*r.x+q*m.x,P.y+D*r.y+q*m.y,P.z+D*r.z+q*m.z)}}}n.needsUpdate=!0,t.computeVertexNormals()}function Y2(t,e,n){const{position:u}=t.attributes;for(let g=0;g<u.count;g++){const b=g%49/48,c=1-Math.floor(g/49)/44,i=-.51+b*1.17,a=-.983+c*(1.067+e)+.01*Qe(22*b)-c*c*.093*Kn((-i-.1)*5),h=.017*Ue(35*b-2*c)+.009*Qe(21*b+11*c)+.007*Ue(45*b+14*c),r=1-Kn((Math.abs(i-.015)-.124)*3.78),m=.077*Math.exp(-((a+.817)**2)*112),p=.121*Math.exp(-((a+.406+.16*i)**2)*36),o=.034*Kn((c-.89)*14),k=.034*Math.sin(2.75*n)*Math.max(0,a),l=-.071-.055*Kn((-a-.35)*2.2)+r*(.289+p+m+k)+h+o-1.62*Math.max(0,-a-.934,-i-.416);u.setXYZ(g,i,l,a)}u.needsUpdate=!0,t.computeVertexNormals()}const Kn=t=>Math.max(0,Math.min(1,t))**2*(3-2*Math.max(0,Math.min(1,t)));function Z2(t,e){const n=new Map;let u;return function(b){if(u!==b){for(const c of n.values())t.remove(c),c.geometry.dispose();n.clear(),u=b}if(b)for(const[c,i]of Object.entries(b.tools)){let a=n.get(c);a||(a=new Fe(W2(c,b),e),a.name="Lan · "+c,a.matrixAutoUpdate=!1,a.frustumCulled=!1,t.add(a),n.set(c,a)),c==="quilt"&&Y2(a.geometry,b.pull,b.t),c==="wrap"&&_2(a.geometry,b),c==="sticks"&&b.form==="broth"&&$2(a.geometry,b.open),a.visible=c!=="mouthful"||b.swallow<.999,c==="mouthful"&&b.form==="broth"&&(a.visible=b.pickup>.001,a.visible&&X2(a.geometry,b)),a.matrix.copy(i),a.matrixWorldNeedsUpdate=!0}}}function K2(t){const e=t.filter(a=>a[0]==="skyLamp").map(([,a,h,r,m])=>new nn(a,h,r,m)),n=Array.from({length:10},()=>new nn),u=new Float32Array(n.length),{sin:g,cos:b}=Math;function c(a,h,r,m,p,o,k){if(k>=u[h-1])return;let y=h-1;for(;y>a&&k<u[y-1];)n[y].copy(n[y-1]),u[y]=u[y-1],y--;u[y]=k,n[y].set(r,m,p,o)}function i(a){if(!(a!=null&&a.sky)||a.y<10){if(n[0].w!==0)for(const p of n)p.set(0,0,0,0);return}u.fill(1/0);const h=-g(a.yaw),r=-b(a.yaw);for(const p of e){const o=p.x-a.x-4*h,k=p.z-a.z-4*r;c(0,4,p.x,p.y,p.z,p.w,o*o+k*k)}const m=a.pedal?.86:.59;n[4].set(a.x+h*m,a.y+(a.pedal?.765:.986),a.z+r*m,10+a.yaw+a.bar),u[4]=0;for(const p of a.traffic){if(!p.visible)continue;const o=p.x-a.x,k=p.z-a.z,y=o*h+k*r;if(y<-6)continue;const l=p.yaw+p.bar;c(5,10,p.x-.645*g(l),p.y+.94,p.z-.645*b(l),(p.electric?10:-10)+l,o*o+k*k+Math.max(0,-y)*16)}for(let p=0;p<n.length;p++)u[p]===1/0&&n[p].set(0,0,0,0)}return{data:n,update:i}}const Q2={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},J2=t=>t>=288?4:0,Pi=t=>t==="nine-court"?"maze":t.startsWith("ident-")?t.slice(6):null;function ec(t,e=4){const n=[],u=new Float32Array(e*4),g=new Float32Array(e*4),b=new Float32Array(e*4);for(const[h,r,m,p,o=0]of t){const k=h.startsWith("skyway-")&&h.endsWith("-bay"),y=k?[.51,.84,1]:Q2[Pi(h)];if(!y||!(m>0&&p>0))continue;const[l,s,f]=r,v=Math.sin(o),d=Math.cos(o),x=n.find(z=>!z.both&&z.rgb===y&&z.w===m&&z.h===p&&z.nx*v+z.nz*d<-.999&&Math.hypot(z.x-l,z.y-s,z.z-f)<.24);if(x){x.both=!0,x.x=.5*(l+x.x),x.y=.5*(s+x.y),x.z=.5*(f+x.z);continue}const w=Math.min(8.5,(k?9.8:3.05)*m*p),M=Math.min(6.4,2.05+1.6*Math.sqrt(m*p));n.push({x:l,y:s,z:f,w:m,h:p,nx:v,nz:d,rgb:y,power:w,invReach:1/(M*M),both:!1})}const c=new Int32Array(e+1),i=new Float64Array(e+1);function a(h,r){if(!e)return 0;const m=r===0?Math.min(3,e):e;i.fill(196);for(let k=0;k<n.length;k++){const y=n[k],l=(y.x-h.x)**2+(y.y-h.y)**2+(y.z-h.z)**2;if(l>=i[m])continue;let s=m;for(;s&&i[s-1]>l;)i[s]=i[s-1],c[s]=c[s-1],s--;i[s]=l,c[s]=k}let p=0;const o=Math.sqrt(i[m]);for(;p<m&&i[p]<i[m];p++){const k=n[c[p]],y=p*4,l=Math.min(1,(o-Math.sqrt(i[p]))/1.9),s=k.power*l*l*(3-2*l);u[y]=k.x,u[y+1]=k.y,u[y+2]=k.z,u[y+3]=k.invReach,g[y]=k.nx,g[y+1]=k.nz,g[y+2]=(k.both?-.5:.5)*k.w,g[y+3]=.5*k.h,b[y]=k.rgb[0]*s,b[y+1]=k.rgb[1]*s,b[y+2]=k.rgb[2]*s,b[y+3]=.13+.305*k.w*k.h}return p}return{centers:u,panels:g,watts:b,update:a}}const tc=`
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
`,nc={iron:[11,"526268",.66],black:[12,"20262b",.34],rubber:[9,"151620"],brass:[11,"bf7941",.64],ply:[6,"78492c"],red:[12,"a32920",.36],aqua:[10,"2ffbea",0,1],rose:[10,"ff2658",0,1],ember:[10,"ff8835",0,1],grey:[11,"abc0ba",.63],ceramic:[9,"ede4c6"]};function oc(){const t=[],e=[],n=[],u=[],g=[],b=new kt,c=new nt(1,1,1,16),i=new He,a=new Kt,h=new pe,r=new pe,m=new Je,p=new pe,o=new ci,k=new pe(0,1,0);function y(d,x,w,M,z,S,D,q){const[P,R,I=0,V=0]=nc[x],L=t.length/3;m.set("#"+R);const[A,T,N]=m.toArray().map(C=>Math.round(255*Math.sqrt(C/1.125)));i.compose(h.set(w,M,z),a,r.set(S,D,q)),o.getNormalMatrix(i);for(let C=0;C<d.attributes.position.count;C++)h.fromBufferAttribute(d.attributes.position,C).applyMatrix4(i),p.fromBufferAttribute(d.attributes.normal,C).applyNormalMatrix(o),t.push(h.x,h.y,h.z),e.push(Math.round(127*p.x),Math.round(127*p.y),Math.round(127*p.z),0),n.push(A,T,N,P),u.push(-1,-1,Math.round(I*100),-1-V);for(const C of d.index.array)g.push(C+L)}function l(d,...x){a.identity(),y(b,d,...x)}function s(d,x,w,M,z,S,D=!1){a.setFromAxisAngle(r.set(1,0,0),D?Math.PI/2:0),y(c,d,x,w,M,z,S,z)}function f(d,x,w,M,z,S,D,q=.038){const P=r.set(z-x,S-w,D-M).length();a.setFromUnitVectors(k,r.normalize()),y(b,d,(x+z)/2,(w+S)/2,(M+D)/2,q,P,q)}for(const d of Er)for(let x=0;x<4;x++){const w=.47+x*.934;l("black",d,w,-7.41,.953,.927,.91);for(const M of[-1,1])l("iron",d+M*.449,w,-6.943,.043,.89,.045);s("iron",d,w,-6.931,.39,.057,!0),s("rubber",d,w,-6.89,.338,.036,!0),s("black",d,w,-6.862,.129,.042,!0),l(x%2?"rose":"ember",d,w-.42,-6.929,.128,.021,.033)}l("iron",-.59,.464,-6.26,2.94,.93,.924),l("black",-.59,.94,-6.26,3,.1,1);for(let d=0;d<36;d++)l("rubber",-1.967+d*.079,.49,-5.789,.054,.745,.038);for(const d of[-1.49,.31])s("grey",d,1.018,-6.28,.364,.046),s("rubber",d,1.047,-6.28,.34,.018),s("rose",d,1.062,-6.28,.084,.012);for(let d=0;d<10;d++){const x=-1.02+d*.096;l("rubber",x,1,-6.25,.025,.022,.5),l("grey",x,1.023,-6.34+.14*Math.sin(d*3.2),.073,.044,.065);for(let w=0;w<3;w++)l(w===0?"aqua":"ember",x,1.007,-6.56+w*.051,.053,.026,.031)}l("black",-.59,2.66,-8.38,4.61,2.62,.38);for(const d of[-2.79,1.61])l("iron",d,1.963,-8.37,.114,3.926,.34),l("rose",d,2.646,-8.157,.039,2.56,.034);for(const d of ui){l("ply",-5.68,.892,d,.995,.105,2.94);for(const x of[-1,1]){for(const M of[-1,1])l("iron",-5.69+M*.398,.416,d+1.34*x,.094,.832,.094);l("iron",-5.986,1.61,d+1.39*x,.056,1.4,.057);const w=d+.68*x;l("black",-5.78,1.319,w,.103,.53,.786),l("iron",-5.811,1.062,w,.07,.245,.086),l("black",-5.391,.963,w,.303,.034,.643);for(let M=0;M<5;M++)for(let z=0;z<(M===4?6:13);z++){const S=M===4&&z===2,D=M===4?[-.252,-.21,-.042,.126,.168,.21][z]:(z-6)*.042+.008*(M%2);l(M===0&&!z?"ember":M===4?"iron":"grey",-5.48+M*.048,.989,w+D,.037,.019,S?.286:.036)}l("black",-5.63,.404,w,.746,.79,.744);for(let M=0;M<6;M++)l("iron",-5.243,.113+M*.116,w,.025,.072,.691),l(M===2?"ember":"aqua",-5.221,.117+M*.116,w+.24,.015,.021,.067)}l("red",-5.97,2.079,d,.13,.635,2.906),l("aqua",-5.912,1.748,d,.191,.032,2.82),l("grey",-5.515,1.118,d,.041,.35,.054);for(let x=0;x<10;x++){const w=x*.314159,M=w+.314159;f("brass",-5.515,1.182+.133*Math.sin(w),d+.122*Math.cos(w),-5.515,1.182+.133*Math.sin(M),d+.122*Math.cos(M),.025)}for(const x of[-1,1])l("rubber",-5.515,1.166,d+x*.127,.124,.132,.042),l("aqua",-5.447,1.17,d+x*.127,.009,.033,.033)}for(let d=0;d<6;d++){const x=d%2?3.24:-1.83,w=(Math.floor(d/2)-1)*4.95,M=d%2===0,z=(d===2||d===3?!M:M)?"aqua":"rose",S=M?12.846:12.45;s("iron",x,(S+10.55)*.5,w,.054,S-10.55),s("black",x,10.383,w,.26,.39),s("grey",x,10.205,w,.275,.057),s(z,x,10.147,w,.212,.064);for(const D of[-1,1])l("brass",x+D*.29,10.476,w,.052,.54,.108)}const v=new wt;return v.setAttribute("position",new Ye(t,3)),v.setAttribute("normal",new v0(e,4,!0)),v.setAttribute("tint",new C0(n,4)),v.setAttribute("params",new v0(u,4)),v.setIndex(g),v.computeBoundingBox(),v.computeBoundingSphere(),b.dispose(),c.dispose(),v}function ac(t){const e=document.createElement("canvas");e.width=1024,e.height=1536;const n=e.getContext("2d");n.fillStyle="#050915",n.fillRect(0,0,1024,1536);const u=(m,p,o,k="#ffebe1",y=950)=>{n.textAlign="center",n.font="900 "+o+"px system-ui,sans-serif",n.fillStyle=k,n.fillText(m,512,p,y)};for(let m=0;m<35;m++){n.strokeStyle=m%4?"#a32852":"#ff6030",n.lineWidth=m%4?2:5,n.beginPath();for(let p=0;p<=100;p++){const o=p/100,k=1024*o,y=Math.sin(Math.PI*o),l=222+(m-17)*10*y+82*Math.sin(14*o+m*.126)*y;n.lineTo(k,l)}n.stroke()}n.shadowColor="#050917",n.shadowBlur=10,u("H   –   3      /      T H Ứ   S Á U",76,38,"#48ffeb"),u("ĐÊM MỞ",309,199),u("H A C K E R   H O U S E    +    B C I   F A I R E",423,39,"#6ffff1"),n.shadowBlur=0,u("BCI    /    BÀN TAY",637,99,"#73fdec"),u("01   •   INTERFACE LAB     /     THỬ THIẾT BỊ",689,34),u("NHÀ MỞ    /    GPU",823,94,"#ff9960"),u("02   •   OPEN WEIGHTS     /     MẠNG NỘI BỘ",876,35);for(let m=0;m<4;m++){const p=256*m,o=1236,k=["#71f5ec","#ff9c6b","#70f1b5","#7cc8ff"][m];if(n.save(),n.translate(p,o),n.fillStyle="#0a1b25",n.fillRect(1,0,254,162),n.fillStyle=k,n.textAlign="left",n.font="bold 13px monospace",n.fillText(["01 / MOTOR SIGNAL","02 / GRIP FORCE","03 / HẺM 12 MESH","04 / GPU LOAD"][m],11,20),n.fillRect(10,28,236,1),n.fillRect(10,131,236,1),n.fillRect(236,9,8,8),n.font="11px monospace",n.fillText(["05 kHz   ·   CH 01—03","OPEN   04    /   05","LOCAL ONLY  +  8 PEERS","H3   /   8 × 24 GB"][m],10,150),n.strokeStyle=k,n.lineWidth=2,m===0)for(let y=0;y<3;y++){n.beginPath();for(let l=11;l<=245;l++){const s=3+8*Math.sin(.054*l+y)**6;n.lineTo(l,50+y*31+s*(Math.sin(.41*l+3*y)+.4*Math.sin(l*1.7+y)))}n.stroke()}if(m===1)for(let y=0;y<5;y++){const l=[.51,.85,.8,.67,.45][y];n.fillRect(16+46*y,121-94*l,31,94*l),n.fillStyle="#ffefb1",n.fillRect(16+46*y,113-94*l,31,3),n.fillStyle=k}if(m===2){for(let y=0;y<8;y++){const l=y*.785398,s=127+Math.cos(l)*91,f=81+Math.sin(l)*40;n.beginPath(),n.moveTo(127,81),n.lineTo(s,f),n.stroke(),n.fillRect(s-4,f-4,8,8)}n.fillStyle="#fc9963",n.fillRect(117,71,20,20)}if(m===3)for(let y=0;y<8;y++){const l=8+Math.round(7*Math.abs(Math.sin(y*4.33)));for(let s=0;s<16;s++)n.fillStyle=s<l?s>12?"#ff6e45":k:"#243947",n.fillRect(12+s*14.6,37+11*y,12,8)}n.restore()}u("T Ầ N G   S Ố     ×     H – 3",1123,68,"#ffbb7e"),u("D E C K    0 1      /      Y Ê U   C Ầ U   N H Ạ C",1175,29,"#75f8ff");const g=new Xo(e);g.anisotropy=4;const b=new wt,c=[],i=[],a=[];function h(m,p,o,k,y,l,s,f=!1,v=-1){const d=c.length/3;for(const[x,w]of[[0,0],[1,0],[1,1],[0,1]]){const M=(x-.5)*k;c.push(m+(f?0:M),p+(w-.5)*y,o-(f?M:0)),i.push(v<0?x:(v*256+2+x*252)/1024,1-(w?l:s)/e.height)}a.push(d,d+1,d+2,d,d+2,d+3)}h(-.59,2.66,-8.182,4.24,2.49,0,517),h(-.59,.52,-5.758,2.83,.613,1028,1196),ui.forEach((m,p)=>{h(-5.899,2.08,m,2.807,.55,540+185*p,708+185*p,!0);for(const o of[-1,1])h(-5.726,1.32,m+o*.68,.724,.458,1236,1398,!0,2*p+(o>0?1:0))}),b.setAttribute("position",new Ye(c,3)),b.setAttribute("uv",new Ye(i,2)),b.setIndex(a);const r=new bt({uniforms:{art:{value:g},fair:t.fair},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D art;uniform vec3 fair;varying vec2 v;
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
   }`});return new Fe(b,r)}function sc(t,e,n){const u=new Vt;return u.name="H-3 · Đêm Mở",u.visible=!1,t.add(u),u.refresh=g=>{if(g&&!u.children.length){const b=new Fe(oc(),e);b.name="H-3 · Mix and demonstration desks",u.add(b,ac(n))}u.visible=!!g},u}function ic(){const t=hi(),e={},n={};return(u,g)=>{let b=0;for(const{route:c}of t){const{rest:i}=mi(u,c.console,e);for(let a=0;a<2;a++)g2(u+c.offset+c.id*3.736,a,c.console,n,i),g[b++]=n.address,g[b++]=n.travel}}}function rc(){const t=document.createElement("canvas");t.width=1536,t.height=1080;const e=t.getContext("2d",{alpha:!1}),n="#5fffc1",u="#52e9ff",g="#d9f9fa",b="#ffac5e",c="#fd628a",i="#17424c",a=(s,f,v,d,x)=>{e.fillStyle=s,e.fillRect(f,v,d,x)},h=(s,f,v,d,x,w="monospace",M=600)=>{e.fillStyle=s,e.font=M+" "+f+"px "+w,e.fillText(x,v,d)};function r(s,f,v=2){e.beginPath();for(const[d,x]of f)e.lineTo(d,x);e.lineWidth=v,e.strokeStyle=s,e.stroke()}function m(s,f,v,d){r(s,Array.from({length:f},(x,w)=>v(w)),d)}function p(s,f,v,d){a("#061419",s,f,v,d);for(let x=0;x<=10;x++)a(i,s+x*v/10,f,1,d);for(let x=0;x<=5;x++)a(i,s,f+x*d/5,v,1)}function o(s,f,v,d){e.setTransform(1,0,0,1,s%2*768,s>1?432:0),a("#061014",0,0,768,432),a(f,18,16,53,37),h("#0a2426",27,27,44,"0"+(s+1)),h(g,24,86,44,"HẺM / OS  ·  "+v),h(f,16,590,41,"GÁC MÁY   ■ H-3"),a(i,18,66,732,2),h(f,17,22,407,"◆  "+d),h("#79a4ac",16,610,407,"SÀI GÒN  2088")}o(0,n,"MODEL BUILD","OPEN WEIGHTS    /    32 SHARDS"),["lan@hem12  ~/local/weights","> make voice_small -j8","  verified    archive.07","  unpack      memory.fp16","  loading     phonemes.vi","  map tensor  [4096,512]","  cache       27.9 GiB","  resume      step 4208","  writing     local.q4","  listen      mẹ / 017","> tail -f loss.log"].forEach((s,f)=>h(f%5?f%3?n:g:b,19,23,102+f*26,s)),p(402,94,343,186),m(n,100,s=>[403+s*3.4,259-136*Math.exp(-s/37)+12*Math.sin(s*6.9)+8*Math.sin(s*13.8)],3),h(g,16,419,120,"LOSS   /   0.0184"),h(n,19,404,324,"NODE POOL   08 / 08");for(let s=0;s<23;s++)a(s>17?i:n,405+15*s,340,10,22);o(1,u,"MESH ROUTER","PHÚ TRUNG   /   PRIVATE RELAY"),p(20,87,463,283);const y=[[73,216],[189,135],[198,293],[320,186],[428,141],[412,286],[254,214]];for(const[s,f]of[[0,1],[1,3],[2,3],[2,5],[4,5],[3,5],[0,2],[1,6],[6,2],[6,0],[3,4],[3,6]])r(i,[y[s],y[f]],4);r(u,[y[0],y[2],y[3],y[4]],3),y.forEach(([s,f],v)=>{a("#061419",s-12,f-12,24,24),a(v===0?b:u,s-7,f-7,14,14),h(g,16,s-17,f-18,["H12","NET","H03","BCI","MẸ","C02","Q.5"][v])});for(let s=0;s<7;s++)h(g,16,508,112+s*38,"0"+(s+1)+"   "+[24,68,16,57,82,26,72][s]+" ms"),a(s===4?b:u,510,121+s*38,[82,140,106,75,177,72,162][s],5);o(2,b,"TERMINAL 03","LOCAL SESSION    /    SẴN SÀNG");for(let s=0;s<9;s++){const f=122-12*s;m(s%3===0?b:n,7,v=>[172+f*Math.sin(v*Math.PI/3),225-f*Math.cos(v*Math.PI/3)],4)}a(g,167,220,10,10),h(n,18,345,139,"NHÀ MỞ    /    H-3"),h(g,57,342,209,"Xin chào,","sans-serif",800),h(g,57,342,270,"Lan.","sans-serif",800),h(b,22,348,331,"›   OPEN HẺM OS"),o(3,c,"AUDIO BUS","TẦNG SỐ    /    RETURN 04"),p(21,88,724,157);for(let s=0;s<176;s++){const f=(.21+.79*Math.abs(Math.sin(.061*s)*Math.sin(s*1.17)))*69;a(s%6?c:b,23+4.1*s,166-f,2.7,2*f)}h(g,19,23,281,"LEFT     /     RIGHT                            IN    04");for(let s=0;s<51;s++)a(i,23+s*14.2,298,9,66);e.setTransform(1,0,0,1,0,864),a("#071719",0,0,1536,216);for(let s=0;s<4;s++)r(s===3?b:u,[[40,48+22*s],[138,48+22*s],[181,91+22*s],[229,91+22*s]],11);h(g,111,280,140,"GÁC MÁY","sans-serif",900),h(b,42,916,95,"NHÀ MỞ   /   H-3"),h(n,30,917,155,"GPU  •  LOCAL COMPUTE"),a(u,26,193,1482,4);const l=new Xo(t);return l.anisotropy=4,l}function cc(t,e){const n=[],u=[],g=[],b=[];function c(p,o,k,y,l,s,f=1){const v=n.length/3;for(let d=0;d<4;d++){const x=d===1||d===2?1:0,w=d>1?1:0;n.push(p,o+(w-.5)*l,k+(x-.5)*y*f),u.push(x,w),g.push(s)}b.push(v,v+1,v+2,v,v+2,v+3)}vi.forEach((p,o)=>c(-2.874,8.685,p,.864,.486,o)),c(-2.388,8.052,0,4.208,.558,4,-1);const i=new wt;i.setAttribute("position",new Ye(n,3)),i.setAttribute("uv",new Ye(u,2)),i.setAttribute("slot",new Ye(g,1)),i.setIndex(b);const a={value:null},h=new bt({uniforms:{art:a,t:e.time,fair:e.fair,supply:e.supply,shed:e.shed},vertexShader:`attribute float slot;varying vec2 p;varying float id;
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
  }`}),r=new Fe(i,h);r.name="Gác máy · Hẻm OS",t.add(r);const m=ic();return p=>{p&&(m(e.time.value,e.deskTaps.value),e.deskSpin.value=.77*Ur(e.time.value,!0)),p&&!a.value&&(a.value=rc()),r.visible=p}}const lc={weave:[7,"45626b"],graphite:[12,"2a3740",.3,0,4],rubber:[9,"18222a",0,0,5],carbon:[12,"0c171d",.07,0,4],key:[9,"34464d",.05,0,5],teal:[12,"427e7b",.16,0,4],alloy:[11,"a4b2ac",.79,0,3],conduit:[9,"0d8aab",.13,0,5],hot:[9,"c45121",.14,0,5],keycap:[9,"dfdbbf",.08,0,5],oak:[6,"997a54"],amber:[10,"ffc15a",0,2],ice:[10,"69e9fc",0,2],aqua:[10,"42e5a4",0,2],cool:[10,"bcfff3",0,2],plasma:[10,"dd5792",0,2],radar:[10,"0a3542",0,2],cursor:[10,"619f99",0,2],ink:[10,"0b191e",0,0,4]},Ps=vi;function fc(){const e=new Float32Array(15e4),n=new Int8Array(5e4*4),u=new Uint8Array(5e4*4),g=new Int8Array(5e4*4),b=new Uint16Array(5e4*1.5),c={};let i=0,a=0;function h(x,w,M,z,S,D=-1){if(i+4>5e4)throw Error("Switch room exceeds triangle budget");if(!c[x]){const[B,_,O=0,$=0,Z=1]=lc[x]||Nn[x],F=new Je("#"+_).toArray().map(E=>Math.round(255*Math.sqrt(E/1.125)));c[x]=[...F,B,-Z,Math.round(100*O),-$-1]}const q=c[x],P=M[0]-w[0],R=M[1]-w[1],I=M[2]-w[2],V=z[0]-w[0],L=z[1]-w[1],A=z[2]-w[2],T=R*A-I*L,N=I*V-P*A,C=P*L-R*V,H=127/Math.sqrt(T*T+N*N+C*C),j=i*1.5;b[j]=i,b[j+1]=i+1,b[j+2]=i+2,b[j+3]=i,b[j+4]=i+2,b[j+5]=i+3;for(const B of[w,M,z,S]){const _=i*3,O=i++*4;e[_]=B[0],e[_+1]=pn.level+B[1],e[_+2]=a+B[2],n[O]=Math.round(T*H),n[O+1]=Math.round(N*H),n[O+2]=Math.round(C*H),u[O]=q[0],u[O+1]=q[1],u[O+2]=q[2],u[O+3]=q[3],g[O]=D,g[O+1]=q[4],g[O+2]=q[5],g[O+3]=q[6]}}function r(x,w,M,z,S,D,q=0,P=!1){const R=[w,M-D/2,z-S/2],I=[w,R[1],z+S/2],V=[w,M+D/2,I[2]],L=[w,V[1],R[2]];if(h(x,R,I,V,L),!q)return;const A=w+q,T=[A,R[1],R[2]],N=[A,I[1],I[2]],C=[A,V[1],V[2]],H=[A,L[1],L[2]];h(x,T,N,I,R),h(x,N,C,V,I),h(x,C,H,L,V),h(x,H,T,R,L),P&&h(x,H,C,N,T)}const m=(x,w,M,z,S,D,q)=>r(x,w-S/2,M,z,q,D,S,!0);function p(x,w,M,z,S,D){h(x,[w-S/2,M,z-D/2],[w-S/2,M,z+D/2],[w+S/2,M,z+D/2],[w+S/2,M,z-D/2])}function o(x,w,M=.006,z=8){const S=new Dn(w.map(R=>new pe(...R))),{normals:D,binormals:q}=S.computeFrenetFrames(z,!1);let P;for(let R=0;R<=z;R++){const I=S.getPointAt(R/z),V=[0,1,2,3].map(L=>I.clone().addScaledVector(L%2?q[R]:D[R],L<2?M:-M).toArray());if(R)for(let L=0;L<4;L++)h(x,P[L],P[(L+1)%4],V[(L+1)%4],V[L]);P=V}}function k(x){m("graphite",-3.27,.987,0,.139,.018,.418),r("alloy",-3.341,.99,0,.411,.004,.002),p("teal",-3.27,.9962,0,.123,.401);const w=[[-1,-1],[-1,1],[1,1],[1,-1]];for(let M=0;M<5;M++)for(let z=0;z<16;){const S=M===0&&z===4?6:M===2&&z===13?3:(M===1||M===3)&&(z===0||z===14)?2:1,D=(z+S/2-8)*.025,q=-3.27+(M-2)*.024,P=.0125*S-.0011,R=i,I=w.map(([L,A])=>[q+L*.011,.9962,D+A*P]),V=w.map(([L,A])=>[q+L*.0085,1.01,D+A*(P-.002)]);for(let L=0;L<4;L++)h("key",I[L],I[(L+1)%4],V[(L+1)%4],V[L]);if(h(z===0&&M===4?"hot":S===3?"teal":M===0||M===4?"key":x%2?"keycap":"graphite",...V),p(S===1&&M<4&&M>0&&x%2?"graphite":M===4?"cursor":"keycap",q+.003,1.0104,D-.002,.0025,.004+.002*(z%3)),x!==m0.free&&M>=3&&S===1)for(let L=R;L<i;L++)g[L*4]=-5-M*16-z;z+=S}p("ice",-3.205,.9963,.167,.003,.048),m("carbon",-3.253,.98,.28,.211,.004,.131),m("graphite",-3.265,.992,.265,.096,.02,.056),m("teal",-3.277,1.005,.265,.056,.009,.05),m("ice",-3.25,1.009,.265,.018,.006,.005),m("graphite",-2.785,.988,.17,.086,.022,.169);for(let M=0;M<3;M++)m(M===1?"teal":"rubber",-2.788,.999,.12+.05*M,.047,.012,.034);o("rubber",[[-3.202,.988,.09],[-3.14,1.008,.098],[-3.053,.986,.18],[-2.84,.996,.122],[-2.787,1.002,.12]],.0046,16),o("rubber",[[-3.221,.995,.265],[-3.16,1.004,.274],[-3.084,.988,.235],[-2.836,.992,.218],[-2.787,1.002,.22]],.004,16)}function y(x){m("graphite",-2.809,1.48,0,.094,.528,.909),r("ink",-2.871,1.485,0,.873,.495,.018);for(const z of[-1,1])m("rubber",-2.864,1.485,z*.446,.029,.514,.02),m("graphite",-2.864,1.485+z*.255,0,.029,.016,.878),m("alloy",-2.865,1.484,z*.456,.026,.525,.004);r("teal",-2.88,1.225,0,.898,.015,.02),r("aqua",-2.882,1.226,.382,.032,.006);for(let z=0;z<5;z++)r("keycap",-2.882,1.226,-.41+z*.014,.008,.004);const w=x%2?-1:1,M=w*.595;m("carbon",-2.817,1.475,M,.1,.372,.221),r("radar",-2.868,1.48,M,.192,.316);for(let z=0;z<4;z++){const S=.038+.023*((x+2*z)%5);r("cursor",-2.87,1.591-.025*z,M,.17,.0025),r(z===0?"ice":"keycap",-2.87,1.602-.025*z,M-.085+S/2,S,.006)}for(let z=0;z<14;z++){const S=z*.65+x,D=.018+.041*Math.abs(Math.sin(x+z*.53));r("aqua",-2.87,1.478+.024*Math.sin(S),M+(z-6.5)*.012,.012,.008),r(z>=11?"amber":"cursor",-2.87,1.338+D/2,M+(z-6.5)*.012,.008,D)}r("amber",-2.869,1.307,M+.079,.012,.005),m("alloy",-2.75,1.398,M/2,.044,.058,.63),m("carbon",-2.748,1.462,M,.04,.264,.07),o("rubber",[[-2.804,1.32,M],[-2.792,1.23,M],[-2.747,1.138,.36*w],[-2.756,1.07,0]],.012),o("conduit",[[-2.83,1.22,-.32*w],[-2.85,1.06,-.24*w],[-2.797,1.044,.095],[-2.787,1.002,.17]],.007,16)}function l(x,w,M){const z=[[0,.046],[.025,.023],[.025,-.023],[0,-.046],[-.025,-.023],[-.025,.023],[0,0]];for(const S of["012345","12","01643","01623","5612"][x]){const[D,q]=z[S];r(M,-3.301,2.329+q,w+D,D?.009:.045,D?.039:.009)}}function s(x){const{operatorX:w,seat:M,footrest:z}=m0,S=x===1?"hot":"teal";function D(T,N=!0){let C;function H(j,B){const _=B.length;for(let O=0;O<_/2-1;O++)h(j,B[O],B[O+1],B[_-2-O],B[_-1-O])}for(const[j,B]of T){if(C)for(let _=0;_<B.length;_++){const O=(_+1)%B.length;h(j,C[_],B[_],B[O],C[O])}else H(j,B);C=B}N&&H(T[T.length-1][0],C.reverse())}const q=(T,N,C,H,j,B)=>[T,[[H,N,j-B],[H-B,N,j],[C+B,N,j],[C,N,j-B],[C,N,-j+B],[C+B,N,-j],[H-B,N,-j],[H,N,-j+B]]];function P(T,N,C,H,j,B,_,O=!1){const $=E=>[[N-B/2,E,C-_/2],[N+B/2,E,C-_/2],[N+B/2,E,C+_/2],[N-B/2,E,C+_/2]],Z=$(H),F=$(j);for(let E=0;E<4;E++)h(T,Z[E],F[E],F[(E+1)%4],Z[(E+1)%4]);O&&h(T,...F.reverse())}for(let T=0;T<5;T++){const N=T*2*Math.PI/5,C=Math.cos(N),H=Math.sin(N),j=(F,E,X)=>[w+F*C-X*H,E,H*F+X*C],[B,,_]=j(.293,0,0);P("rubber",B,_,0,.024,.056,.056,!0),P("alloy",B,_,.024,.041,.028,.028);const O=(F,E,X,Q)=>[j(F,E,-Q),j(F,E+X,-Q),j(F,E+X,Q),j(F,E,Q)],$=O(.04,.058,.052,.03),Z=O(.311,.038,.023,.02);for(let F=0;F<4;F++){const E=(F+1)%4;h(F===1?"alloy":"graphite",$[F],$[E],Z[E],Z[F])}h("rubber",...Z)}const R=(T,N,C)=>q(T,N,w-C,w+C,C,.586*C);D([R("graphite",.045,.061),R("graphite",.11,.061),R("teal",.129,.052),R("carbon",.139,.047),R("carbon",.32,.047),R("alloy",.333,.032),R("alloy",M-.165,.032),R("rubber",M-.152,.056),R("graphite",M-.122,.056)],!1),m("graphite",w,M-.111,0,.23,.042,.206),m("metal",w,M-.122,.172,.018,.013,.147),m("rubber",w+.025,M-.122,.24,.081,.027,.024);const I=x===1?.026:.018;function V(T,N,C,H,j,B=0){const[,_]=q(T,N,w-C,w+H,j,.039);for(const O of _)O[0]>w&&(O[1]-=B);return _.splice(6,0,[w,N,-j]),_.splice(2,0,[w,N,j]),[T,_]}D([V("graphite",M-.09,.188,.19,.195),V("graphite",M-.066,.22,.215,.236),V(S,M-.058,.222,.216,.239),V("rubber",M-.023,.219,.214,.237,.6*I),V("weave",M,.2,.185,.221,I)]),m("graphite",w-.182,M-.108,0,.145,.033,.078),m("alloy",w-.25,M+.032,0,.036,.304,.074),D([q("rubber",M+.076,w-.254,w-.218,.148,.014),q("weave",M+.159,w-.271,w-.18,.189,.034),q("weave",M+.287,w-.28,w-.198,.213,.033),q("weave",M+.431,w-.286,w-.218,.204,.031),q(S,M+.446,w-.286,w-.22,.202,.03),q("rubber",M+.471,w-.272,w-.237,.167,.014)]),m("graphite",w-.285,M+.273,0,.046,.268,.086),r(S,w-.311,M+.275,0,.063,.235,.007),r("rubber",w-.312,M+.3,0,.051,.132);for(let T=0;T<4;T++)r(x===T?"keycap":"graphite",w-.313,M+.347-.029*T,0,.039,.014);for(const T of[-1,1]){r("graphite",w-.296,M+.325,T*.112,.141,.119,.026);for(let N=0;N<3;N++)r("carbon",w-.297,M+.36-N*.032,T*.112,.108,.012);r("alloy",w-.298,M+.412,T*.07,.019,.024,.027)}r("alloy",w-.316,M+.171,0,.074,.021,.009);const L=w+.449;for(const T of[-1,1]){const N=.24*T;P("rubber",L,N,0,.028,.42,.065,!0);for(const C of[-1,1])P("graphite",L+C*.18,N,.028,z-.036,.046,.044)}m("graphite",L,z-.025,0,.49,.022,.56),r("mustard",L-.246,z-.025,0,.524,.006),P("rubber",L,0,z-.014,z,.486,.556);const A=[-.243,-.18,-.162,-.091,-.073,-.009,.009,.073,.091,.162,.18,.243];for(let T=1;T<A.length;T++)for(let N=-2;N<2;N++){const C=A[T-1],H=A[T];p(T%2?"rubber":"carbon",L+(C+H)/2,z,.139*(N+.5),H-C,.139);for(let j=i-4;j<i;j++){const B=Math.abs(e[3*j+2]-a),_=e[3*j]-L+.009;if(B>.1&&B<.2)for(let O=0;O<3;O++)u[j*4+O]*=1-.58*Math.exp(-((_/.144)**4))}}}function f(x){a=Ps[x],m(x===2?"oak":"teal",-3.015,.948,0,.77,.06,1.5),m("graphite",-3.389,.95,0,.018,.052,1.514),r("alloy",-3.4,.956,0,1.502,.006,.003),r("mustard",-3.399,.938,-.592,.195,.012),m("graphite",-2.759,.79,0,.173,.114,1.49),m("metal",-3.326,.891,0,.066,.058,1.42);for(const S of[-1,1]){const D=S*.673;m("rubber",-3.012,.013,D,.664,.026,.1),m("metal",-3.012,.049,D,.667,.046,.088),m("metal",-3.013,.885,D,.667,.066,.058);for(const q of[-3.299,-2.737])m("graphite",q,.47,D,.061,.82,.066),m("metal",q,.113,D,.076,.089,.082)}m("teal",-2.71,1.627,0,.072,1.302,.07),m("metal",-2.71,1.043,0,.13,.13,.142),m("alloy",-2.757,1.491,0,.055,.15,.128),m("graphite",-2.977,2.315,0,.59,.089,.055),m("metal",-3.222,2.287,0,.118,.069,1.306),m(x%2?"cool":"ice",-3.222,2.249,0,.076,.017,1.263),m("black",-2.704,2.313,0,.164,.11,.16),r("graphite",-3.298,2.329,-.451,.251,.137,.027,!0),r("ink",-3.299,2.329,-.451,.231,.12),r(x===2?"aqua":"amber",-3.301,2.327,-.532,.014,.095),l(0,-.466,"cursor"),l(x+1,-.397,x===2?"aqua":"cool");for(const S of[-1,1])m("teal",-3.222,2.274,.653*S,.133,.089,.048),m("alloy",-2.759,.79,.412*S,.19,.126,.036);const w=x%2?1:-1,M=.48*w;m("graphite",-3.042,.761,M,.542,.313,.268),r("carbon",-3.322,.736,M,.226,.202,.011);for(let S=0;S<9;S++)r("key",-3.327,.659+.018*S,M,.213,.007,.005);r("alloy",-3.319,.872,M,.258,.028,.01),r("ice",-3.328,.839,M,.196,.004);for(let S=0;S<3;S++)r(S===x%3?"amber":"aqua",-3.32,.886,M-.109+.018*S,.011,.011);m("rubber",-2.962,1.034,M,.215,.112,.264),r("teal",-3.074,1.029,M,.249,.083,.006);for(let S=0;S<6;S++){const D=M-.099+.04*S;r("carbon",-3.076,1.033,D,.033,.028),r((S+x)%4?"aqua":"amber",-3.076,1.058,D,.019,.005)}for(let S=0;S<2;S++)o(S?"hot":"conduit",[[-3.074,1.033,M+(S*2-1)*.06],[-3.115,1.019,M+(S*2-1)*.075],[-3.09,.991,M+.154*w],[-2.96,.988,M+.176*w],[-2.795,.978,M+.187*w]],.006);const z=-M;if(x%2===0){m("paper",-3.16,.984,z,.275,.012,.174),p("teal",-3.074,.991,z,.026,.142);for(let S=0;S<8;S++)p("graphite",-3.111-S*.015,.991,z-.013,.003,.081+.008*(S%4));m("mustard",-3.15,.984,z-.1,.192,.012,.011)}else{m("mustard",-3.16,1.005,z,.204,.054,.125),p("ink",-3.108,1.033,z,.068,.099),p("aqua",-3.108,1.034,z,.011,.065);for(let S=0;S<3;S++)m(S?"graphite":"teal",-3.185,1.036,z+(S-1)*.029,.022,.008,.022);o("rubber",[[-3.078,1.02,z+.041],[-2.991,1.002,z+.059],[-2.968,.988,z-.092],[-3.22,.989,z-.084],[-3.23,1.004,z-.041]],.005,12)}x!==m0.free&&s(x),k(x),y(x)}function v(x){a=x*3.96,m("carbon",-3.05,.097,0,.794,.12,.84),m("teal",-3.05,2.149,0,.803,.108,.851),m("rubber",-3.05,2.224,0,.724,.048,.704),m("graphite",-2.687,1.109,0,.062,2.011,.748);for(const M of[-1,1]){for(const S of[-3.412,-2.686])m("metal",S,.021,M*.357,.119,.042,.106),m("teal",S,1.134,M*.393,.064,2.017,.058),m("alloy",S-.029,1.136,M*.434,.016,2.043,.036);const z=.343*M;m("copper",-3.383,1.095,z,.058,1.984,.053),m("carbon",-3.183,1.115,z,.08,1.966,.06),m("alloy",-3.448,1.114,z,.044,2.018,.033),m("graphite",-2.774,1.1,.412*M,.133,1.97,.05),m(M<0?"conduit":"hot",-2.761,1.1,M*.441,.054,1.968,.024);for(let S=0;S<3;S++)m("brass",-2.767,.413+.686*S,M*.429,.103,.039,.064);r("ink",-3.457,2.143,.229*M,.272,.062,.009);for(let S=0;S<5;S++)r(S<(x>0?4:2)?"ice":"key",-3.46,2.143,.229*M+(S-2)*.039,.021,.021)}for(let M=0;M<8;M++){const z=.279+M*.21;m("graphite",-3.06,z,0,.59,.169,.646),m("metal",-3.063,z-.091,0,.602,.009,.75),r("graphite",-3.443,z,0,.64,.165,.102),r("ink",-3.448,z,0,.626,.148,.006);for(const S of[-1,1]){const D=S*.331;m("copper",-3.005,z-.048,D,.242,.038,.024);for(let q=0;q<6;q++)m("alloy",-3.111+q*.043,z+.008,D,.017,.08,.013);m("teal",-3.005,z+.052,D,.254,.015,.033),r("teal",-3.466,z,S*.284,.045,.13,.025),r("alloy",-3.483,z,S*.283,.014,.08,.017),r("carbon",-3.455,z,S*.188,.116,.108,.009);for(let q=0;q<5;q++)r("key",-3.462,z+(q-2)*.018,S*.188,.11,.006,.008);for(let q=0;q<3;q++)r((q+x+M)%5?"ice":"amber",-3.464,z+.065,S*(.154+.029*q),.016,.007);m("brass",-3.402,z,S*.39,.062,.062,.048),o(S>0?"hot":"conduit",[[-3.392,z,.4*S],[-3.341,z-.028,.47*S],[-3.208,z-.046,.455*S],[-3.155,z-.019,.366*S],[-3.126,z-.044,.328*S]],.013,6)}r("key",-3.457,z,0,.232,.141,.012);for(let S=0;S<6;S++){const D=(S-2.5)*.036;r("carbon",-3.46,z+.025,D,.03,.041),r(S+M===4?"amber":"aqua",-3.464,z+.056,D,.012,.006)}for(const S of[-1,1]){const D=S*.09,q=S*.018;r("alloy",-3.475,z+.026,D,.029,.027,.017),r("alloy",-3.475,z+.026,q,.029,.027,.017),o((M+S)%2?"hot":"conduit",[[-3.472,z+.026,D],[-3.516,z,D],[-3.509,z-.063,.057*S],[-3.49,z-.025,q],[-3.472,z+.026,q]],.006,6)}}m("graphite",-3.061,1.985,0,.671,.207,.61),r("teal",-3.448,1.985,0,.6,.192,.057),r("ink",-3.463,1.985,-.12,.25,.143,.018);const w=(M,z,S)=>[M,1.985+S*Math.sin(z),.154+S*Math.cos(z)];for(let M=0;M<20;M++){const z=Math.PI*M/10,S=Math.PI*(M+1)/10;h("graphite",w(-3.45,z,.092),w(-3.45,S,.092),w(-3.478,S,.085),w(-3.478,z,.085)),h("alloy",w(-3.478,z,.085),w(-3.478,S,.085),w(-3.478,S,.077),w(-3.478,z,.077)),h("carbon",w(-3.452,z,.088),w(-3.452,S,.088),w(-3.452,S,.012),w(-3.452,z,.012)),M%2||h("teal",w(-3.456,z+.61,.073),w(-3.456,z+.94,.073),w(-3.469,z+.33,.018),w(-3.469,z,.018),-4)}r("graphite",-3.477,1.985,.154,.039,.039,.026);for(let M=-2;M<=2;M++)r("alloy",-3.481,1.985+M*.027,.154,2*Math.sqrt(.082**2-(M*.027)**2),.004,.005);for(let M=0;M<11;M++){const z=.021+.051*(.5+.5*Math.sin(M*.65+x));r(M>8?"amber":"ice",-3.464,1.934+z/2,-.216+M*.019,.012,z)}r("cursor",-3.464,2.036,-.12,.187,.009)}for(let x=0;x<Ps.length;x++)f(x);for(const x of[-1,1])v(x);a=0,m("graphite",-2.694,2.327,0,.068,.084,8.112);for(const x of[-1,1])m("alloy",-2.712,2.251,3.96*x,.162,.11,.168),m(x>0?"hot":"conduit",-2.769,2.327+.019*x,.015,.022,.026,8.13);for(let x=0;x<5;x++){const w=-3.2+x*1.6;m("brass",-2.725,2.323,w,.128,.087,.042),o(x%2?"rubber":"conduit",[[-2.715,2.343,w-.8],[-2.77,2.269,w-.621],[-2.851,2.143,w],[-2.77,2.267,w+.59],[-2.715,2.343,w+.8]],.012)}const d=new wt;return d.setAttribute("position",new ot(e.slice(0,i*3),3)),d.setAttribute("normal",new ot(n.slice(0,i*4),4,!0)),d.setAttribute("tint",new ot(u.slice(0,i*4),4)),d.setAttribute("params",new ot(g.slice(0,i*4),4)),d.setIndex(new ot(b.slice(0,i*1.5),1)),d.computeBoundingBox(),d.computeBoundingSphere(),d}const pc={verdigris:[12,"50837d",.32],iron:[11,"475056",.56],zinc:[11,"c6bda6",.66],amber:[10,"ffae50",0,1],opal:[10,"ffda9d",0,1],pilot:[10,"70f1df",0,2]};function dc([t,e,n=0,u=0]){return[...new Je("#"+e).toArray().map(b=>Math.round(255*Math.sqrt(b/1.125))),t,Math.round(n*100),-u-1]}function Si(t){const n=new Uint16Array(49152),u=new Float32Array(3*32768),g=new Int8Array(4*32768),b=new Uint8Array(4*32768),c=new Int8Array(4*32768),i={},a=new pe,h=new pe;let r=A1,m=0;function p(d,x,w,M,z){if(m+4>32768)throw Error("Hall roof exceeds geometry budget");const S=i[d]??(i[d]=dc(pc[d]||Nn[d]));a.subVectors(w,x).cross(h.subVectors(M,x)).setLength(127);const D=Math.round(a.x),q=Math.round(a.y),P=Math.round(a.z),R=m*3/2;n[R]=m,n[R+1]=m+1,n[R+2]=m+2,n[R+3]=m,n[R+4]=m+2,n[R+5]=m+3;for(const I of[x,w,M,z]){const V=m*3,L=m++*4;u[V]=I.x,u[V+1]=I.y+r,u[V+2]=I.z,g[L]=D,g[L+1]=q,g[L+2]=P,b[L]=S[0],b[L+1]=S[1],b[L+2]=S[2],b[L+3]=S[3],c[L]=c[L+1]=-1,c[L+2]=S[4],c[L+3]=S[5]}}const o=Array.from({length:8},()=>new pe),k=new pe,y=new pe,l=new pe;function s(d,x,w,M,z,S,D,q,P=q,R=!1){y.set(z-x,S-w,D-M).normalize(),z===x&&S===w?k.set(1,0,0):k.set(S-w,x-z,0).normalize(),l.crossVectors(k,y);for(let j=0;j<8;j++)(j<4?o[j].set(x,w,M):o[j].set(z,S,D)).addScaledVector(k,j%4===0||j%4===3?-q/2:q/2).addScaledVector(l,j%4<2?-P/2:P/2);const[I,V,L,A,T,N,C,H]=o;p(d,I,T,N,V),p(d,V,N,C,L),p(d,L,C,H,A),p(d,A,H,T,I),R&&(p(d,I,V,L,A),p(d,H,C,N,T))}t({box:(d,x,w,M,z,S,D)=>s(d,x,w-S/2,M,x,w+S/2,M,z,D,!0),bar:s,quad:p,ground:()=>{r=0}});const v=new wt;return v.setAttribute("position",new ot(u.slice(0,3*m),3)),v.setAttribute("normal",new ot(g.slice(0,4*m),4,!0)),v.setAttribute("tint",new ot(b.slice(0,4*m),4)),v.setAttribute("params",new ot(c.slice(0,4*m),4)),v.setIndex(new ot(n.slice(0,3*m/2),1)),v.computeBoundingBox(),v.computeBoundingSphere(),v}function uc(){return Si(hc)}function hc({box:t,bar:e,quad:n,ground:u}){function g(D){e("iron",0,7.71,D,0,8.23,D,.058),t("brass",0,7.787,D,.148,.135,.148);const q=[["copper",7.73,.084],["verdigris",7.61,.248],["brass",7.51,.321],["amber",7.471,.321],["opal",7.455,.186],["brass",7.317,.139],["iron",7.288,.135]],P=(R,I)=>{const[,V,L]=q[I],A=Math.PI*R/4;return new pe(Math.sin(A)*L,V,D+Math.cos(A)*L)};for(let R=0;R<8;R++){for(let L=0;L<q.length-1;L++)n(q[L][0],P(R,L),P(R,L+1),P(R+1,L+1),P(R+1,L));const I=P(R,0),V=P(R,2);e("brass",I.x,I.y,I.z,V.x,V.y,V.z,.015)}for(let R=1;R<7;R+=2)n("copper",P(0,0),P(R,0),P(R+1,0),P(R+2,0)),n("iron",P(0,6),P(R+2,6),P(R+1,6),P(R,6));t("opal",0,7.277,D,.121,.025,.121)}const b=D=>8.228-1.121*(D/4.56)**2;for(let D=-1;D<=2;D++){const q=D*Mo;for(const P of[-1,1]){const R=P*4.56;e("iron",R,7.076,q,R,8.56,q,.128,.151),t("copper",R,7.122,q,.231,.196,.281),t("verdigris",R,8.535,q,.39,.216,.272);for(let I=0;I<6;I++){const V=P*I*.76,L=P*(I+1)*.76,A=b(V),T=b(L);e("verdigris",V,A,q,L,T,q,.126,.17),e("copper",V,A-.068,q,L,T-.068,q,.03,.222),(I===1||I===2||I===4)&&e("amber",V,A-.092,q,L,T-.092,q,.029,.093),e(I%2?"iron":"rust",V,I%2?A:8.54,q,L,I%2?8.54:T,q,.053,.066),(I===2||I===4)&&(e("iron",V,A,q,V,8.56,q,.042),t("brass",V,A,q,.125,.169,.241))}}t("iron",0,8.358,q,.315,.454,.226),g(q)}for(const D of[-1,1]){const q=D*1.52;for(let P=-1;P<2;P++){const R=I=>{const V=I/10;return[q,b(q)-(.61+.072*P+.069*D)*4*V*(1-V),(P+V)*Mo]};for(let I=0;I<10;I++)e("rubber",...R(I),...R(I+1),.026);t("ivory",...R(0),.09,.099,.296),P===1&&t("ivory",...R(10),.09,.099,.296)}}u();const{west:c,inner:i,north:a,outer:h,landing:r,apron:m,gallery:p,level:o,run:k,rise:y,count:l}=pn,s=1.105,f=8.565+A1;function v(D,q,P,R,I,V=!1,L=!1){e("mustard",D,o+s,q,P,o+s,R,.068),e("zinc",D,o+.564,q,P,o+.564,R,.038);for(let A=+V;A<=I-L;A++){const T=D+(P-D)*A/I,N=q+(R-q)*A/I;(T!==i||Math.abs(N)>.001)&&d(T,o,N)}}function d(D,q,P){e("verdigris",D,q,P,D,q+s,P,.055),t("iron",D,q+.057,P,.107,.154,.107),t("copper",D,q+s-.062,P,.078,.055,.078)}function x(D,q){e("metal",D,o-.188,q,D,f,q,.064),t("iron",D,f-.044,q,.243,.183,.312),t("copper",D,f-.184,q,.119,.148,.119),t("verdigris",D,o-.134,q,.178,.224,.201),t("iron",D,o+s+.147,q,.104,.302,.104),t("pilot",D,o+s+.117,q,.121,.068,.121)}const w=i-c;for(const D of[c,i])e("iron",D,o-.15,-h,D,o-.15,h,.111,.198,!0),e("rust",D,o-.248,-h,D,o-.248,h,.162,.036,!0);e("verdigris",c,o+.035,-h,c,o+.035,h,.045,.125);for(const D of[-1,1])e("mustard",i,o+.033,D*m0.end,i,o+.033,D*a,.044,.123),v(i,D*a,i,D*m0.end,5,!0,!0);v(c,-h,c,h,22);const M=94,z=2*h/M;for(let D=0;D<M;D++){const q=-h+(D+.5)*z;t(D%13===5?"iron":"metal",(c+i)/2,o-.026,q,w,.052,z-.011)}for(let D=-2;D<=2;D++){const q=D*Mo;t("rust",-7.689,o-.361,q,.317,.478,.289),e("iron",-7.74,o-.363,q,i,o-.363,q,.215,.192,!0),e("verdigris",-7.79,o-1.21,q,-6.294,o-.431,q,.132,.133),t("metal",-7.78,o-1.182,q,.144,.39,.287),x(i,q)}const S=2*h/38;e("verdigris",i,o-.59,-h,i,o-.59,h,.098,.088,!0);for(let D=0;D<38;D++){const q=-h+D*S;e("rust",i,o-(D%2?.216:.59),q,i,o-(D%2?.59:.216),q+S,.057,.054),D%2&&(e("iron",c,o-.123,q,i,o-.123,q,.135,.082),D%4===3&&t("opal",i-.035,o-.643,q,.122,.033,.428))}for(const D of[-1,1]){const q=pn.bay*D,P=h-a;for(const R of[i,r])e("iron",R,f-.121,D*2*Mo,R,f-.121,D*3*Mo,.16,.178);for(let R=0;R<18;R++){const I=(r-i)/18;t("metal",i+I*(R+.5),o-.026,q,I-.011,.052,P)}for(const R of[a,h]){const I=D*R,V=R===h,L=V?c:i;v(L,I,r,I,V?6:4,!0,!0),e("mustard",L,o+.033,I,r,o+.033,I,.123,.044),e("iron",L,o-.143,I,r,o-.143,I,.177,.119,!0),e("verdigris",L,o-.592,I,r,o-.592,I,.1,.127,!0);for(const N of[i,r])x(N,I);const A=V?12:8,T=(r-L)/A;for(let N=0;N<A;N++){const C=L+T*N;e("rust",C,o-(N%2?.59:.192),I,C+T,o-(N%2?.192:.59),I,.061,.067),N%4===1&&t("amber",C+.5*T,o-.644,I,T*1.4,.037,.095)}for(const[N,C,H]of[["mustard",s,.068],["zinc",.564,.038]])e(N,r,o+C,I,m,p+C,I,H),e(N,m,p+C,I,4.419,p+C,I,H);for(let N=3;N<l;N+=3){const C=r+N*k,H=o-N*y;d(C,H,I)}e("iron",r-.035,o-.09,I,m,p-.11,I,.195,.123,!0),e("rust",r,o-.2,I,m,p-.2,I,.046,.172,!0),e("verdigris",r,o-.592,I,m-.15,p-.388,I,.089,.104,!0);for(let N=0;N<l;N+=3){const C=r+N*k,H=o-N*y;e("rust",C,H-.586+N*.012,I,C+k,H-y-.111,I,.064,.062),e("rust",C+k,H-y-.111,I,C+k*3-.03,H-y*3-.533+N*.012,I,.064,.062)}t("iron",m-.02,p-.245,I,.272,.43,.192),t("pilot",m+.024,p+.089,I,.079,.043,.096)}for(let R=0;R<=4;R++)t("iron",i+R*(r-i)/4,o-.134,q,.102,.161,P);for(let R=0;R<l;R++){const I=r+k*(R+.5),V=o-R*y;t("metal",I-.003,V-.029,q,k-.007,.058,P),t("mustard",I+k/2-.021,V-.019,q,.042,.046,P-.028),t("rubber",I+.043,V+.001,q,.02,.003,P-.124),R%3===2&&t("zinc",I-.047,V-.087,q,.084,.061,P)}}}function mc(){return Si(({box:t,bar:e,ground:n})=>{n();const{inner:u,level:g}=pn,{end:b,front:c}=m0,i=c-u,a=(c+u)/2;for(let h=0;h<32;h++){const r=((h+.5)/16-1)*b;t(h%4?"metal":"iron",a,g-.028,r,i,.056,b/16-.005)}t("verdigris",c,g-.255,0,.121,.45,2*b);for(const h of[-.477,-.12])t("iron",c,g+h,0,.194,.04,2*b);t("mustard",c,g+.023,0,.083,.157,2*b);for(let h=-4;h<=4;h++){const r=b*h/4;t("iron",a,g-.133,r,i,.16,.096),e("verdigris",c,g,r,c,g+1.12,r,.044),h%2===0&&(t("rust",a,g-.256,r,i,.092,.147),e("iron",u+.04,g-.586,r,c-.27,g-.154,r,.103,.089),t("opal",a,g-.407,r,.75,.037,.074))}for(let h=-1;h<=1;h++){const r=b*h;e("metal",c,g+.95,r,c,8.565+A1,r,.065),t("iron",c,8.5+A1,r,.215,.139,.235),t("copper",c,g+1.39,r,.103,.226,.105),t("pilot",c,g+1.34,r,.108,.045,.111);for(const m of[.54,1.094])h&&t(m>.7?"mustard":"zinc",a,g+m,r,i,.064,.06);h&&t("mustard",a,g+.048,r,i,.112,.053)}for(const h of[.54,1.094])t(h>.7?"mustard":"zinc",c,g+h,0,.061,.062,2*b);for(let h=0;h<3;h++)t(["copper","rubber","verdigris"][h],c+.055,g+.17+h*.08,0,.052,.054,2*b);for(const h of[-4,-2,0,2,4])t("iron",c+.061,g+.253,h,.088,.261,.058);t("iron",c+.064,g+.852,0,.08,.598,4.305),t("copper",c+.079,g+1.144,0,.123,.049,4.379)})}function vc(t){let e=903846;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,u=(a,h,r,m,p,o,k=1,y=n())=>t(a,h,r,m,p,o,k,y);function g(a,h,r,m,p,o,k,y){const l=a-m*.32,s=r+p*.235;if(o%3!==1){const d=1.72+k*.57;for(const x of[-1,1])u(l+x*.46,h+.638,s,.095,.649,.147),u(l+x*.46,h+.945,s,.136,.121,d);u(l,h+1.434,s,1.027,.946,d,2,k),u(l,h+1.922,s,1.102,.051,d+.057,1,k),u(l-.58,h+.99,s+d*.32,.062,1.38,.062,1,.92)}if(o%5===1||o%7===3){for(const d of[-1.04,1.04])for(const x of[-2.32,-1.52])u(a+d,h+1.292,r+x,.072,1.919,.069);u(a,h+2.256,r-1.927,2.63,.1,1.314,10,k)}const f=Math.min(7,Math.floor((h-.45)/2.781)),v=o%2?1:-1;y(v*2.74,h*.5,.452,.077,h,.073,1,.32);for(let d=0;d<f;d++){const x=h-.91-d*2.781;y(0,x-1.18,.134,5.981,.735,.175,1,k),y(0,x-.79,.246,6.02,.101,.302,1,.23),n()<.29&&y(1.47*v,x+.535,.403,2.32,.48,.06,15,n()),n()<.49&&y(2.54*v,x-.562,.468,.455,.097,.083,1,.21)}}function b(a,h,r,m,p,o){const k=a<0?1:-1,y=h<0?1:-1,l=a+k*(r*.5+.055),s=h+y*(m*.5+.055),f=Math.round(a/10.65),v=Math.round(h/10.65);p>45&&(f===-10&&v===0||f===11&&v===2||f===0&&v===8||f===3&&v===-8||f===7&&v===8)&&c(a-1.19,p+4.34,h-.77,Math.abs(a)>100);const d=p>39?6:3;if(o<.4){u(a-r*.157,p*.5,s,r*.214,p,.193,15,o),u(l,p*.5,h-m*.23,.165,p,m*.15,1,o);for(let x=d;x<p/2.81-1;x+=5)u(a,x*2.81+.2,h,r+.245,.302,m+.245,1,o)}else if(o<.69){const x=p*.77;u(l,x/2,h+m*.14,.427,x,m*.39,15,o),u(a+r*.27,p*.55,s,.4,p*.92,.222,1,o),p>30&&u(a+r*.28,p*.817,s+y*.116,.126,p*.329,.048,5,o)}else u(a,p*.62,h,r+.098,1.415,m+.1,15,o),p>29&&u(l,p*.51,h-m*.343,.199,p*1.03,.396,1,o)}function c(a,h,r,m){function p(o,k,y,l,s,f=14){m?u(a,h+k,r+o,s,l,y,f,.67):u(a+o,h+k,r,y,l,s,f,.67)}p(0,7,1.16,14,1.16),p(0,14,2.15,.52,2.05,1),p(5.8,14.87,23.3,1.184,1.26),p(-4.51,13.49,2.29,1.7,1.54,1),p(1.28,13.26,1.76,1.95,1.63,15),p(0,17.04,.607,3.44,.553),p(0,18.89,.23,.306,.21,3),p(17.37,15.566,.23,.25,.21,3),p(11.5,14.18,1.195,.291,1.49,1),p(11.5,11.35,.067,5.48,.063,1),p(11.5,8.423,.38,.46,.38,1)}function i(){const a=[[-3,-8],[6,-8],[-5,8],[1,8],[-8,2],[8,-2],[8,5]];for(let h=-8;h<=8;h++)for(let r=-8;r<=8;r++){if(Math.max(Math.abs(h),Math.abs(r))!==8)continue;const m=a.some(([f,v])=>f===h&&v===r);if(!m&&n()<.159)continue;const p=n(),o=12+19.85*h+(n()-.5)*2.3,k=18.88*r+(n()-.5)*2.1,y=11.3+n()*4.1,l=10.21+n()*4.37,s=m?89+n()*38:37+n()*43;if(m&&p<.59){for(const f of[-1,1]){const v=o+f*y*.31,d=s*(f<0?1:.874);u(v,d*.5-3,k,y*.495,d+6,l,0,p),u(v,d+1.22,k,y*.412,2.44,l*.941,15,p),u(v,d+2.531,k,y*.441,.215,l*.95,5,p),u(v,d+6.12,k,.32,7.15,.32),u(v,d+9.91,k,.369,.46,.352,3)}for(const f of[.47,.779])u(o,s*f,k,y*.19,3.8,l*.71,0,.97),u(o,s*f+1.87,k,y*.196,.159,l*.725,5,p)}else{const f=m||p>.53,v=f?.66:1;u(o,s*.5-3,k,y,s+6,l,f?12:0,p),u(o,s+1.784,k,y*v*.97,3.568,l*v*.94,15,p),(p>.48||m)&&u(o,s+3.71,k,y*v,.284,l*v,5,p),m?(u(o,s+7.708,k,y*.461,8,l*.481,12,p),u(o,s+17.658,k,.96,11.9,.961,14,p),u(o,s+24.12,k,.57,1.06,.57,3)):p<.183&&c(o,s+3.56,k,h%2===0)}}}return{home:g,service:b,distant:i}}const $0=2*Math.PI,Yn=(t,e,n)=>new pe(t,e,n),ha=(t,e,n,u)=>Yn(t.x+e,t.y+n,t.z+u),Et=(t,e,n,u)=>ha(t,n*Math.cos(e),u,n*Math.sin(e)),gc=[["Hẻm 12",.402,[[18.971,7.781,.87],[19.442,2.518,3.16],[15.034,7.331,2.28],[14.809,-3.758,3.21],[14.749,-12.09,2.97],[19.017,-13.68,2.81],[15.543,-10.91,2.31]]],...fr.map(([t,e,n,u],g)=>[n>0?"Cát Lái · bờ sông":"Biên Hòa",u,pr[g].map(([b,c])=>[t+n*dr,e+b,c-ni.ground-oi])])];function bc(t,e){const[,n,u]=t,g=[],b=[],c=[],i=[],a=s=>Math.round(127*Math.min(1,Math.max(-1,s)));function h(s,f,v,d,x,w){g.push(s.x,s.y,s.z),b.push(a(f.x),a(f.y),a(f.z)),c.push(a(v),a(d),a(x),a(w))}const r=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,m=()=>r()-.5;let p=0;function o(s,f,v){let d=Yn(1,0,0);for(let x=0;x<s.length;x++){const w=s[Math.min(x+1,s.length-1)].clone().sub(s[Math.max(0,x-1)]).normalize();Math.abs(w.dot(d))>.99&&(d=Yn(0,0,1));const M=w.clone().cross(d).normalize();d=M.clone().cross(w).normalize();for(let z=0;z<v;z++){const S=$0*z/v,D=d.clone().multiplyScalar(Math.cos(S)).addScaledVector(M,Math.sin(S)),q=f[x]*(1+.054*Math.cos(5*S+x*.31)+.066*p*Math.sin(3*S+x*.65)),P=s[x].clone().addScaledVector(D,q),R=g.length/3;if(h(P,D,Math.sin(S),Math.cos(S),-.68-.32*p,Math.min(.87,.26+(P.y-n)*.61)),x){const I=z+1===v?R+1-v:R+1;i.push(R-v,I-v,R,I-v,I,R)}}}}function k(s,f){const v=Yn(0,1,0),d=12,x=Math.min(.37+.093*p,Math.abs(s.x+13.59)-.058);for(let w=0;w<d;w++){const M=f+w*$0/d,z=M+$0/d,S=Et(Yn(0,0,0),(M+z)*.5,1,0),D=g.length/3;h(ha(s,0,.035,0),v,0,0,-.21,.24),h(Et(s,M,x-.036,.014),v,0,0,-.21,.82),h(Et(s,z,x-.036,.014),v,0,0,-.21,.82),i.push(D,D+1,D+2);const q=.78+.19*Math.cos(w*7.79+p),P=.041+.013*Math.sin(M*7+.7);for(const R of[M+.009,z-.009]){const I=g.length/3;if(h(Et(s,R,x-.061,.006),S.clone().negate(),0,0,-.45,.31),h(Et(s,R,x-.054,P),v,0,0,-.45,q),h(Et(s,R,x-.007,P+.007),v,0,0,-.45,q),h(Et(s,R,x,.002),S,0,0,-.45,.32),R>M+.02)for(let V=I;V<I+3;V++)i.push(V-4,V,V+1,V+1,V-3,V-4)}}}function y(s,f,v,d,x,w){const M=Math.cos(f),z=Math.sin(f),S=g.length/3,D=v*(.17+.12*r()),q=m()*.86,P=Yn(-d*M,1,-d*z).normalize(),R=Yn(-z,0,M);h(s,P,0,0,x,w*.61);for(let I=-1;I<=1;I++){const V=Et(s,f,v*(.47+.11*m()),v*(.49*d+.16)+D*(I*q+.21*Math.abs(I))),L=P.clone().addScaledVector(R,-q-.51*I).normalize();h(V.addScaledVector(R,D*I),L,I,.48,x,w)}h(Et(s,f,v,v*d),P.addScaledVector(Yn(M,0,z),.53).normalize(),0,1,x,w),i.push(S,S+1,S+2,S+1,S+4,S+2,S,S+2,S+3,S+2,S+4,S+3)}for(const[s,f,v]of u){const d=n>0,x=n<0;p=.5+.5*Math.sin(s*10.71+f*(x?2.82:0));const w=d?.031+p*.023:x?.116+p*.092:.143+p*.071,M=d?.64:x?2.14:2.23,z=Yn(s,x?n+ni.ground+oi-.018:n,f),S=$0*r(),D=d?s>17?-.23:.23:x?s>0?-.46:.46:-.3,q=x?.55*m():d?.21*m():.6,P=[0,.064,.32,.56,.77,1].map(I=>ha(z,I*D+w*.23*m(),I*v,I*q+w*.23*m()));if(!x&&!d&&(P[1].x+=w*.33*Math.sin(S),P[2].z+=w*.36*Math.cos(S),k(z,S)),P.push(Et(P[5],S,M*.144,.33*M)),o(P,[1.58,1.17,1,.92,.85,.79,.017].map(I=>w*I),d?6:10),!d)for(let I=0;I<5;I++){const V=I*2.4+S,L=w*(2.13+r());o([P[1],Et(z,V,w*1.38,.069),Et(z,V+.28,L*.83,.037),Et(z,V+.31,L,-.016)],[w*.49,w*.46,w*.18,.006],5)}if(!d&&!x)for(let I=0;I<15;I++){const V=Et(z,$0*r(),w*1.29+r()*.125,.024);for(let L=0;L<6;L++)y(V,$0*r(),.039+.11*r(),.13+1.4*r(),.55*r(),.49)}const R=d?6:9;for(let I=0;I<R;I++){const V=I/(R-1),L=2+3.44*V,A=P[Math.floor(L)].clone().lerp(P[Math.ceil(L)],L%1),T=S+I*2.39996+m()*.67,N=Math.sin(T+S*.53+f*.81),C=M*(.5+.47*r())*(1-.39*V)*(1+.29*N),H=(Z,F,E,X)=>{const Q=Et(Z,F,E,X);if(x){const J=Math.sign(s),G=(Q.x-s)*J;G>.12&&(Q.x=s+J*(.12+.17*Math.tanh((G-.12)/.17)))}return Q},j=H(A,T+m()*.86,C*.38,v*(.134+.092*m())),B=d?.39:Math.max(.33,2.14-j.y)+r()*.59+.24*N,_=H(j,T,C*.34,B),O=j.clone().lerp(A,.28),$=j.clone().lerp(_,.24);o([A,O,$,_],[w*.49,w*.34,w*.255,w*.135],d?4:6);for(const Z of[-1,1]){const F=T+Z*(.51+r()*.72),E=H(_,F,C*(.47+.17*Z*N),M*(.11+.32*r()));o([_,E],[w*.166,w*.067],4);const X=d?3:4,Q=r()*.77+.14;for(let J=0;J<X;J++){const G=_.clone().lerp(E,(J+1)/X),U=F+J*2.4+m(),Y=H(G,U,M*(.13+.25*r()),M*(.04+.39*m()));o([G,Y],[w*.061,.003],3);const W=d?7:14;for(let te=0;te<W;te++){const fe=(te+.14)/W,oe=G.clone().lerp(Y,fe),ee=U+(te%2?1:-1)*(1.68-fe*.95+m()*.86),K=(d?.228:x?.425:.363)*(.46+.92*r())*(1+.135*N);y(oe,ee,K,m()*.96-.33*fe,Q+m()*.26,.53+.23*V+.24*fe)}}}}}const l=new wt;return l.setAttribute("position",new Ye(g,3)),l.setAttribute("normal",new v0(b,3,!0)),l.setAttribute("profile",new v0(c,4,!0)),l.setIndex(i),l.computeBoundingBox(),l.computeBoundingSphere(),l}function xc(t,e,n){const u=new bt({glslVersion:b0,uniforms:e,side:Bn,vertexShader:`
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
  ${j1}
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
  }`}),g=n.filter(b=>b[0]==="canopy").map(b=>b.slice(1));for(const[b,c]of[["Cát Lái",0,g],...gc].entries()){if(!c[2].length)continue;const i=new Fe(bc(c,9087+b*17),u);i.name="Canopy · "+c[0],t.add(i)}}function yc(){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=1536;const e=t.getContext("2d"),n=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[g,b]of n.entries())e.save(),e.translate(0,g*128),e.fillStyle=["#320f10","#042025","#041824","#211010"][g%4],e.fillRect(0,0,512,128),e.strokeStyle=e.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][g%4],e.lineWidth=4,e.strokeRect(5,6,502,116),e.font="800 76px Arial",e.textAlign="center",e.fillText(b,256,92,458),e.restore();const u=new Xo(t);return u.anisotropy=4,u.colorSpace=qa,u}function wc(t,e,n){xc(t,e,n);const u=[],g=[];let b=47178;const c=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,i=(l,s,f,v,d,x,w,M=c())=>{u.push(l,s,f,M),g.push(v,d,x,w)},a=vc(i);function h(l,s,f,v,d){const x=c();i(l,s+.17,f,v+.14,.34,d+.14,1,x),i(l+v*.24,s+.94,f-.48,v*.31,1.56,d*.44,1,x);for(let w=0;w<2;w++){const M=l+v*.21+(w-.5)*1.06;i(M,s+2.051,f+.09,.943,.665,.75,9),i(M,s+2.409,f+.09,.994,.057,.801,1,x)}if(x>.31){const w=l+v*.3,M=f-.8,z=2+4.3*x;i(w,s+z*.5+1.68,M,.089,z,.089,1),i(w+.06,s+z+1.42,M,1.53,.132,.11,1),i(w,s+z+1.75,M,.149,.21,.151,3,x)}x>.45&&(i(l,s+.668,f+d*.46,v*.76,.83,.39,4,x),i(l,s+.668,f-d*.46,v*.79,.83,.39,4,x))}function r(l,s,f,v){h(l,s,f,6.85,6.34);const d=v>=40,x=d?l>0?-1:1:f>0?-1:1,w=d?3.43:3.165,M=c();function z(D,q,P,R,I,V,L=1,A=M){const T=(w+P)*x;d?i(l+T,q,f-D*x,V,I,R,L,A):i(l+D*x,q,f+T,R,I,V,L,A)}a.home(l,s,f,6.85,6.34,v,M,z),i(l,s*.5,f,6.91,s,6.38,6,M);for(const D of[-1,1])z(2.98*D,s*.5,.32,.14,s,.15,2),z(3.04*D,s*.5,.18,.29,s,.34);const S=Math.min(7,Math.floor((s-.45)/2.781));for(let D=0;D<S;D++){const q=s-.91-D*2.781,P=c();if(z(0,q,.24,5.99,1.64,.22,7,P),z(0,q+.86,.39,6.1,.137,.82,1),P>.33){z(0,q-.57,.86,5.96,.116,.67,1),z(0,q-.13,1.14,5.91,.82,.035,8,P),z(0,q+.294,1.14,5.91,.057,.066);for(let R=-1;R<=1;R++)z(2.91*R,q-.13,1.14,.059,.87,.062);if(P>.61){const R=.57+1.52*(P*47.33%1);z((P>.82?-1:1)*R,q-.043,1.193,.54+.51*P,.674,.051,13,P)}}if(P<.48){const R=P<.25?1.67:-1.86;z(R,q+.23,.62,1.07,.61,.534,9,P),z(R,q-.099,.607,1.11,.066,.508,1,M),z(R+(R>0?.49:-.49),q-.375,.413,.049,.557,.061,1,M)}P>.69&&D>0&&z(-.94,q+.73,.75,3.59,.25,1.29,10,P)}if(v%4===1||v%7===2){const D=s<=24||M>.61,q=D?s+1.32:s-3.72,P=D?.3:1.43;for(const R of[-2.13,2.13])z(R,q-.35,P,.115,2.46,.17,1);z(0,q,P+.18,5.62,1.405,.24,11,((v*5+3)%12+.5)/12)}}let m=0;for(const[l,s,f,v]of n)l==="rimRoof"&&r(s,f,v,m++);function p(l,s,f,v,d,x=!1){const w=c(),M=d>39;if(i(l,d*.5-3,s,f,d+6,v,0,w),a.service(l,s,f,v,d,w),M||x){if(i(l+f*.37,d*.51,s,f*.35,d*1.05,v*.49,1,w),i(l,d+1.8,s,f*.86,3.96,v*.81,0,w),i(l,d+3.9,s,f*.9,.23,v*.84,w>.52?5:1,w),w>.46)for(const z of[-1,1])i(l+z*f*.415,d*.51,s-v*.505,.34,d*1.021,.39,1,w),i(l+z*f*.44,d*.51,s+v*.505,.39,d*1.021,.39,1,w);if(x){for(let z=0;z<3;z++){const S=.68-z*.16;i(l,d+7+z*5.99,s,f*S,6,v*S,0,w),i(l,d+10+z*5.99,s,f*S+.24,.25,v*S+.24,5,w)}i(l,d+27,s,.32,10,.32,1,w),i(l,d+32.3,s,.37,.46,.37,3,w)}else h(l,d+4,s,f*.78,v*.74)}else h(l,d,s,f,v)}for(let l=-10;l<=12;l++)for(let s=-10;s<=10;s++){const f=10.65*l+1.6*(c()-.5),v=10.65*s+1.7*(c()-.5);if(f>-81&&f<89&&v>-59&&v<60)continue;const d=Math.max(Math.abs(f-6)*.77,Math.abs(v)),x=d>79,w=x&&(l===2&&s===8||l===-10&&s===1||l===-1&&s===-9||l===9&&s===-8);if(!w&&x&&c()<.49)continue;const M=w?65:Math.floor((x?13:4)+(x?10:11)*c()**1.5)*2.81;p(f,v,6.2+3.7*c(),6.7+3.3*c(),M,w)}a.distant();const o=new io().copy(new kt);o.setAttribute("block",new wn(new Float32Array(u),4)),o.setAttribute("span",new wn(new Float32Array(g),4)),o.instanceCount=u.length/4;const k=new bt({glslVersion:b0,uniforms:{...e,roofPrint:{value:yc()}},vertexShader:`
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
   }`}),y=new Fe(o,k);return y.name="Saigon · Distant wards",y.frustumCulled=!1,y.renderOrder=2,t.add(y),y}const{sin:p0,cos:B0,PI:zo,hypot:ma}=Math,Ai=[7,"e3ba88"],ji=[9,"fff2dd"],I1=[12,"142326"],va=[12,"ec4533"],Ss=[[7,"326669"],[7,"953832"],[7,"c6954a"],Ai,[7,"344464"]];function Ti(t){const e=new Float32Array(3*t),n=new Int8Array(4*t),u=new Uint8Array(4*t),g=new Int8Array(4*t),b=new Je,c=new kt,i=new Map,a=new He,h=new ci,r=new pe(0,1,0),m=new pe,p=new Kt,o=new pe,k=new pe,y=new pe,l=new pe;let s=0;const f=N=>Math.round(255*Math.sqrt(Math.min(1,N/1.125)));function v(N,C,H,j,B,_,O,$,Z){const[F,E,X=0]=typeof C=="string"?Nn[C]:C;b.set("#"+E);const Q=f(b.r),J=f(b.g),G=f(b.b);a.compose(y.set(H,j,B),p,l.set(_,O,$)),h.getNormalMatrix(a);const{position:U,normal:Y}=N.attributes;for(let W=0;W<N.groups.length;W++){if(!(Z&1<<W))continue;const{start:te,count:fe}=N.groups[W];if(s+fe>t)throw Error("Alley detail exceeds geometry budget");for(let oe=te;oe<te+fe;oe++){const ee=N.index.array[oe];o.fromBufferAttribute(U,ee).applyMatrix4(a),k.fromBufferAttribute(Y,ee).applyNormalMatrix(h);const K=4*s;e[s*3]=o.x,e[s*3+1]=o.y,e[s*3+2]=o.z,n[K]=Math.round(127*k.x),n[K+1]=Math.round(127*k.y),n[K+2]=Math.round(127*k.z),u[K]=Q,u[K+1]=J,u[K+2]=G,u[K+3]=F,g[K]=g[K+1]=g[K+3]=-1,g[K+2]=Math.round(100*X),s++}}}const d=1,x=2,w=4,M=8,z=16,S=32,D=z|S,q=63;function P(N,C,H,j,B,_,O,$=0,Z=q){p.setFromAxisAngle(m.set(1,0,0),$),v(c,N,C,H,j,B,_,O,Z)}function R(N,[C,H,j],[B,_,O],$,Z=8,F=1,E=7){const X=Z+":"+F;i.has(X)||i.set(X,new nt(F,1,1,Z)),m.set(B-C,_-H,O-j);const Q=m.length();p.setFromUnitVectors(r,m.normalize()),v(i.get(X),N,(B+C)/2,(_+H)/2,(O+j)/2,$,Q,$,E)}const I=(N,C,H,j,B,_,O,$)=>R(N,[C,H,j],[C,H+_,j],B,O,$);function V(N,C,H,j,B){const _=(O,$,Z,F,E=18)=>R(O,[N+$,C,H],[N+$+F,C,H],j*Z,E,1,3);_("black",0,1,.012),_("brass",.011,.93,.005),_(ji,.015,.84,.003);for(let O=-6;O<=6;O++){const $=O*.36;P(O>4?va:I1,N+.019,C+.7*j*B0($),H+.7*j*p0($),.003,j*(O%2?.148:.225),j*.047,$,q^x)}P(va,N+.022,C+j*.25*B0(B),H+j*.25*p0(B),.004,j*.8,j*.061,B),_("black",.02,.097,.006,8)}function L(N,C,H,j,B,_,O){const $=Math.atan((B-H)/(j-C));p.setFromAxisAngle(m.set(0,0,1),$),v(c,N,(C+j)/2+.005*p0($),(H+B)/2-.005*B0($),_,ma(j-C,B-H),.01,O,w)}function A(N,C,H,j,B,_,O,$){p.setFromAxisAngle(r,Math.atan2(j-C,B-H)),v(c,N,(C+j)/2,(_+O)/2,(H+B)/2,.008,O-_,ma(j-C,B-H),$)}function T(N){const C=new wt;return C.userData.spans=N,C.setAttribute("position",new ot(e.slice(0,3*s),3)),C.setAttribute("normal",new ot(n.slice(0,4*s),4,!0)),C.setAttribute("tint",new ot(u.slice(0,4*s),4)),C.setAttribute("params",new ot(g.slice(0,4*s),4)),C.computeBoundingBox(),C.computeBoundingSphere(),C}return{box:P,pipe:R,up:I,dial:V,fold:A,slope:L,east:d,west:x,topFace:w,underside:M,south:z,north:S,ends:D,all:q,finish:T,get end(){return s}}}function kc(){const t=Ti(32768),{box:e,pipe:n,up:u,dial:g,slope:b,east:c,west:i,topFace:a,underside:h,south:r,north:m,ends:p,all:o,finish:k}=t;for(let I=0;I<4;I++){const V=-13.622+8.847*I,L=15.295;e("rust",L-.091,1.903,V,.214,.022,.378),e("black",L,1.692,V,.009,.335,.276),e(I%2?"cream":"bluePaint",L+.006,1.692,V,.009,.324,.264),g(L+.01,1.736,V,.096,[.45,-1.27,1.52,-.52][I]),e("black",L+.012,1.588,V,.008,.064,.191);for(let A=-2;A<=2;A++)e(A===2?va:"ivory",L+.017,1.588,V+.032*A,.004,.038,.023),e("black",L+.02,1.59+.006*p0(A*4+I),V+.032*A,.003,.005,.014);for(const A of[-1,1])n("metal",[L-.019,1.522,V+A*.142],[L-.019,1.599,V+A*.142],.013),e("metal",L+.003,1.47,V+A*.079,.011,.036,.077),n("black",[L-.087,1.416,V+A*.051],[L-.087,1.365,V+A*.051],.026,6),n(A===1?"copper":"rubber",[L-.087,1.371,V+A*.051],[L-.165,1.26,V+A*.038],.011,5);u("metal",15.097,1.236,V,.1,.037,10),u("metal",15.097,1.986,V,.1,.037,10)}for(const I of[-12.29,-6.3,-1.127,4.186,13.033]){n("metal",[15.683,2.742,I-1.698],[15.683,2.742,I+1.698],.021,8);for(let L=-5;L<=5;L++){const A=I+.306*L,T=(L+5)%3?"maroon":Ai,N=.012*p0(L+I),C=L===5?r:L===-5?m:0;e(T,15.683+.018,2.673+N,A,.015,.16-2*N,.306,0,c|i|C);for(const H of[-1,1]){const j=.027+N,B=H*Math.atan2(j,.152),_=ma(.152,j);e(T,15.683+.018,2.595+N*2-j*.5,A+H*.076,.015,.075,_,B,c|i|h|(H*L===5?C:0)),e("linen",15.683+.027,2.563+N*2-j*.5,A+H*.076,.004,.01,_,B,c)}}}const y=1.2445,l=14.708,s=5.324;e("rubber",l,y+.014,s,.229,.028,.307),e("green",l,y+.049,s,.212,.049,.284),e("green",l,y+.133,s,.158,.174,.158),n("paint",[l-.083,y+.182,s],[l+.081,y+.182,s],.129,20),g(l+.08,y+.182,s,.12,-2.14),u("brass",l,y+.301,s,.03,.031),u("metal",l,y+.33,s,.084,.051,18,1.64),u("black",l,y+.38,s,.129,.002,18),u("metal",l,y+.382,s,.112,.001,18);for(let I=0;I<3;I++){const V=13.428+.206*I,L=14.708-.038*B0(I*2);u(ji,L,y,V,.084,.013,12),u("cream",L,y+.013,V,.045,.077,12,.91),u("oil",L,y+.09,V,.037,.02,12),u("metal",L,y+.11,V,.065,.006,14),u(I===2?"copper":"metal",L,y+.116,V,.048,.063,14),u("brass",L,y+.179,V,.054,.008,14),u("black",L,y+.187,V,.017,.014),e("metal",L+.066,y+.162,V,.048,.008,.022)}for(const I of[-1,1]){for(let V=0;V<5;V++){const L=-1.127+I*(.789+.024*p0(9*V)),A=14.681+.011*B0(V);e(Ss[V],A,y+.03+.06*V,L,.283,.06,.522),e("navy",A+.141,y+.032+.06*V,L,.004,.009,.479),e("linen",A+.145,y+.03+.06*V,L+.138*I,.005,.06,.033)}for(let V=0;V<3;V++){const L=14.695+.041*p0(V*4),A=-1.127+I*(.114+V*.134);u("wood",L,y,A,.027,.181,8),u(Ss[I+1+V],L,y+.006,A,.056,.129+.017*V,10,.74)}}for(const[I,V]of[[-10,"bluePaint"],[0,"maroon"],[10,"cream"]]){const L=I===0?.59:1,A=I+(I===0?2.452:2.216),T=(C,H,j,B,_,O,$=0)=>e(C,H,j,A+$*L,B,_,O*L,0,o^c);T("rust",19.973,1.745,.064,.473,.358),T("black",19.929,1.746,.047,.443,.324),T(V,19.891,1.746,.046,.438,.307),T("metal",19.925,1.989,.15,.022,.389),T("black",19.863,1.851,.014,.141,.256);for(let C=-2;C<=2;C++)T("metal",19.854,1.851+.026*C,.008,.009,.216);for(let C=0;C<3;C++){const H=1.705-.067*C,j=A-.092*L;n("brass",[19.872,H,j],[19.847,H,j],.026,6,1,3),n("ivory",[19.848,H,j],[19.838,H,j],.017,6,1,3),T("midnight",19.861,H,.018,.052,.179,.035),T("paper",19.851,H,.005,.04,.161,.035),T("black",19.847,H,.004,.006,.087+.019*C,.051-.006*C)}const N=I===-10?2.326:2.714;n("metal",[19.959,1.992,A],[19.959,N-.07,A],.018,6),n("metal",[19.959,N-.079,A],[19.959,N+.005,A-.078],.018,6),n("metal",[19.959,N,A-.069],[19.959,N,I+1.836],.018,6);for(const C of[2.06,N-.138])e("rust",19.973,C,A,.079,.03,.061)}const f=t.end,v=[11,"aaa999",.67],d=[4,"756b62",.58],x=[1,"817e76"],w=[1,"9d9a95"],M=[1,"999386"],z=[12,"c3975e",.41],S=c|i|a;for(const I of[!1,!0]){const V=I?15.694:18.636,L=I?1:-1;for(let A=0;A<(I?30:27);A++){const T=A-14.5,N=A%7===3?M:"stone",C=A===0&&I?-14.92:T-.499,H=T+.499;b("ash",V+L*.094,.009,V+L*.137,0,(C+H)/2,H-C);const j=(B,_)=>{b(N,V-L*.101,.0315,V-L*.076,.006,B,_),b(A%5?w:x,V-L*.076,.006,V+L*.071,.0025,B,_),b(x,V+L*.071,.0025,V+L*.094,.009,B,_)};if(A%3!==1){j((C+H)/2,H-C);continue}for(const B of[-1,1])j(T+B*.408,.182),e(A%4?"metal":d,V+B*.083,.013,T,.022,.026,.634,0,S|p),e(d,V,.012,T+B*.289,.144,.024,.055,0,a|p),e(v,V-B*.039,.0249,T+B*.289,.039,.002,.012,0,a)}}const D=t.end;for(const I of[-6.6,-3.4,3.4,6.6]){const V=I<0?"bluePaint":"green";e("rust",19.907,1.439,I,.183,.038,1.673,0,o^c),e(v,19.822,1.435,I,.022,.041,1.689,0,o^c),e(d,19.909,2.682,I,.18,.047,1.67,0,o^c),e(V,19.824,2.662,I,.026,.069,1.69,0,o^c);for(const L of[-1,1]){const A=I+L*.688;e("rust",19.85,1.495,A,.066,.083,.052,0,o^h),e(v,19.833,1.527,A,.024,.137,.021,0,o^h),n("brass",[19.827,1.492,A],[19.812,1.492,A],.013,6,1,3)}}const q=t.end;for(const I of[-10,0,10]){e(d,19.929,.026,I,.115,.004,3.55,0,a|c|i|p);for(const V of[-1,1]){e(v,19.929+V*.039,.0289,I,.015,.002,3.55,0,a);const L=I+V*1.844;e("black",19.86,1.483,L+V*.084,.063,2.915,.031,0,o^c),e(v,19.84,1.483,L+V*.099,.033,2.915,.017,0,o^c),e(d,19.866,.223,L+V*.13,.095,.396,.046,0,o^c),e(I===0?"copper":z,19.837,.461,L+V*.12,.052,.08,.065,0,o^c);for(const A of[.078,.376])n("metal",[19.83,A,L+V*.13],[19.812,A,L+V*.13],.016,6,1,3)}}const P=t.end;for(const I of[-14.809,-5.191,-4.809,4.809,5.191])e("concrete",19.912,3.879,I,.169,.512,.192,0,i|p),e("stone",19.907,3.628,I,.188,.074,.221,0,o^c),e("stone",19.784,4.081,I,.432,.109,.231,0,i|h|p),e(d,19.821,3.747,I,.018,.149,.156,0,o^c),e(d,19.64,4.018,I,.135,.018,.156,0,o^a),n("rust",[19.854,3.705,I],[19.608,4.041,I],.042,6,1,1);const R=[11,"bcb192",.75];e("midnight",19.923,2.222,5,.154,.424,.141),e("paint",19.835,2.222,5,.024,.401,.135);for(let I=-1;I<=1;I++)e(I1,19.82,2.286+I*.034,5,.007,.012,.093);for(const I of[-1,1]){const V=5+I*.033;n(I>0?"copper":"metal",[19.917,1.416,V],[19.917,2.015,V],.023,8,1,1),n(I>0?"copper":"metal",[19.917,2.432,V],[19.917,4.14,V],.023,8,1,1)}for(const I of[1.566,1.924,2.514,3.128,3.79,4.118])e("rubber",19.969,I,5,.062,.046,.124,0,o^c),e(R,19.913,I,5,.056,.026,.132,0,o^c);return k({fittingsEnd:f,drainsEnd:D,windowsEnd:q,doorsEnd:P})}function Mc(){const t=Ti(18e3),{box:e,pipe:n,dial:u,fold:g,east:b,west:c,topFace:i,underside:a,south:h,north:r,ends:m,all:p,finish:o}=t,k=[4,"705b49",.51],y=[12,"5e9291",.38],l=[11,"b2b7ac",.72],s=[12,"296967",.17],f=[12,"ec3924",.23],v=[11,"edb959",.64],d=2*zo;e("stone",14.355,.644,7.1,.035,1.242,2.514,0,b|m);for(let L=0;L<12;L++){const A=5.954+L*.209;for(let T=0;T<5;T++){const N=[s,s,[12,"527e70",.1],[12,"3f6c65",.12]][(L*7+T*5+L*T)%4];e(N,14.377,.132+T*.207,A,.012,.203,.205,0,b|i)}e(I1,14.377,1.162,A,.012,.198,.205,0,b),e(L%3?"cream":v,14.384,1.162,A,.003,.134,.134,zo*.25,b);for(const T of[0,zo*.25])e(s,14.386+T*.001,1.162,A,.002,.089,.089,T,b);e("yellow",14.389,1.162,A,.002,.026,.026,zo*.25,b)}for(const L of[.067,1.275])e(s,14.37,L,7.1,.066,.062,2.523,0,p^c),e(v,14.405,L,7.1,.006,.008,2.511,0,b);const x=t.end;function w(L,A,T,N){const C=(H,j,B,_,O=10,$=1)=>n(H,[L,j,A],[L,B,A],_,O,1,$);C(N,.024,3.078,T);for(const H of[.034,1.056,2.458,2.996]){const j=T+.011;e(k,(14.343+L-T)/2,H+.035,A,L-T-14.34,.066,2*j+.043,0,p^c),C("metal",H,H+.067,j,10,7),C("brass",H+.02,H+.039,j+.003)}n(N,[L,3.061,A],[L-.057,3.118,A],T,10,1,7),n(N,[L-.047,3.118,A],[14.334,3.118,A],T,10,1,5)}w(14.452,7.92,.052,y),w(14.428,7.61,.02,"copper"),w(14.424,8.246,.016,"brass");for(const L of[.467,1.623,2.772])e("rust",14.412,L,7.408,.168,.064,.16,0,p^c);for(const L of[1.506,1.866])n("metal",[14.452,L-.03,7.92],[14.452,L+.03,7.92],.091,12),n(k,[14.452,L-.006,7.92],[14.452,L+.006,7.92],.096,12,1,1);function M(L,A,T,N){n("metal",[L-.123,A,T],[L-.056,A,T],.089,12,1,3),n(v,[L-.062,A,T],[L-.021,A,T],.057,8,1,3),n("brass",[L-.031,A,T],[L+.028,A,T],.035,6,1,3);const C=H=>[L,A+N*p0(H),T+N*B0(H)];for(let H=0;H<24;H++)n(f,C(H*d/24-.014),C((H+1)*d/24+.014),.019,5,1,1),H%4||n(f,[L,A,T],C(H*d/24),.017,5,1,1)}M(14.55,1.683,7.92,.211),n("metal",[14.452,2.178,7.92],[14.51,2.178,7.92],.148,16,1,3),u(14.511,2.178,7.92,.137,.68),e("metal",14.352,2.031,6.782,.031,.628,.614,0,p^c),e(y,14.397,2.018,6.782,.081,.579,.582,0,p^c);for(let L=-3;L<=3;L++)e(I1,14.438,2.106+L*.034,6.782,.011,.018,.436,0,b),e("metal",14.447,2.119+L*.034,6.782,.029,.009,.449,0,b|a);for(const L of[-.188,0,.188]){const A=6.782+L;e("black",14.448,1.84,A,.024,.082,.154,0,p^c),e(L===0?"yellow":"ivory",14.465,1.842,A,.013,.058,.123,0,p^c),n("copper",[14.413,1.736,A],[14.413,1.463,A],.015,6,1,1),n("metal",[14.413,1.476,A],[14.335,1.432,A],.019,6,1,1)}const z=t.end;for(const L of[8.439,11.561]){const A=L<10?-1:1;e("navy",14.435,1.448,L,.024,2.85,.108,0,p^c),e(l,14.453,1.451,L+A*.033,.018,2.851,.028,0,p^c);for(const T of[.17,1.31,2.691]){e(k,14.46,T,L,.015,.2,.1,0,p^c);for(const N of[-1,1])n(l,[14.461,T+N*.071,L],[14.475,T+N*.071,L],.012,6,1,3)}for(let T=0;T<6;T++)e("mustard",14.461,.373+T*.14,L,.004,.044,.088,A*.49,b|h)}const S=t.end,D=[7,"c53f2a"],q=[7,"a93325"],P=[7,"f3d69c"];n("brass",[19.744,2.869,8.18],[19.744,2.869,11.82],.019,9);for(const L of[8.246,9.94,11.754])n("metal",[19.737,2.869,L],[19.838,2.869,L],.019,6,1,1),e("metal",19.838,2.904,L,.045,.092,.053);for(let L=-3;L<=3;L++){const A=10+L*.48,T=.422+.067*B0(L*9),N=L%3?D:q;for(const j of[-1,1])e(k,19.748,2.853,A+.149*j,.053,.073,.055);const C=[19.744,19.769,19.752,19.729,19.729,19.752,19.769,19.744];for(let j=0;j<7;j++){const B=A-.231+j*.066,_=B+.066,O=2.854-T,$=b|c|(j===0?r:j===6?h:0),Z=(F,E,X,Q)=>g(F,C[j],B,C[j+1],_,E,X,Q);Z(N,O+.032,2.854,$),Z(P,O+.019,O+.032,$),Z(N,O,O+.019,$|a)}const H=2.85-T*.497;e(P,19.723,H,A,.004,.224,.057,0,p^b),e(N,19.72,H,A,.003,.211,.046,0,c);for(let j=-2;j<=2;j++)e(P,19.717,H+j*.038,A,.004,.021,.02,zo*.25,c)}const R=t.end,I=19.888,V=7.941;n("copper",[I,.024,V],[I,1.323,V],.043,10,1,1),n("copper",[I,1.443,V],[I,2.974,V],.043,10,1,1);for(const L of[1.309,1.42])n("brass",[I,L,V],[I,L+.037,V],.048,10);for(const L of[.18,.77,1.223,1.953,2.34,2.91]){n("metal",[I,L,V],[I,L+.068,V],.049,10);const A=L<1.3?19.938:20;e(k,(19.93+A)/2,L+.032,V,A-19.929,.056,.159,0,p^b)}return n("rust",[I,2.962,V],[19.938,3.032,V],.044),n("rust",[19.934,3.028,V],[20.001,3.028,V],.05,8,1,1),o({tileEnd:x,plantEnd:z,wardEnd:S,curtainEnd:R})}function zc(){const t=[],e=[],n=[],u=[];let g=1,b=0,c=0;const i=new Map;function a(l,s,f,v,d,x,w){let M=i.get(l);M||(M=new Je("#"+l).toArray().map(q=>Math.round(255*Math.sqrt(q/1.125))),i.set(l,M));const z=new pe(...d).sub(new pe(...v)),S=new pe(...w).sub(new pe(...v)),D=z.cross(S).normalize().multiplyScalar(127);for(const[q,P,R]of[v,d,x,v,x,w])t.push(b+g*q,P,c+g*R),e.push(Math.round(g*D.x),Math.round(D.y),Math.round(g*D.z),0),n.push(...M,f>.4?11:9),u.push(-1,-s,Math.round(f*100),-1)}const h="242d36",r="98a4ae",m="070c11",p="e2d7bc";function o(l,s,f,v,d,x,w=4,M=.13){const z=s-d/2,S=s+d/2,D=f-x/2,q=f+x/2;a(l,w,M,[z,D,v],[S,D,v],[S,q,v],[z,q,v])}function k(l,s,f){const v=(s+(f-1)*.5-6.5)*.032,d=.313+l*.032,x=.0158*f-.002,w=.013,M=l===0&&s===0?.826:.819,z=l===0&&s===0?"ec6631":s===13&&l===2?"3f7a7c":l===3?"344451":"1c252d",S=[[-1,1],[1,1],[1,-1],[-1,-1]],D=S.map(([P,R])=>[v+P*(x-.0025),M+.005,d+R*(w-.002)]),q=S.map(([P,R])=>[v+P*x,.8157,d+R*w]);a(z,4,.05,...D);for(let P=0;P<4;P++){const R=(P+1)%4;a(z,4,.05,q[P],q[R],D[R],D[P])}if(f===1){const P=M+.0052,R=v-.008,I=R+.004+s%3*.001;a(p,4,0,[R,P,d-.004],[I,P,d-.004],[I,P,d-.006],[R,P,d-.006])}}for(g of[1,-1]){c=10-g*3.937;for(b of[21.48,23.14,24.8,26.46]){for(let s=0;s<4;s++)for(let f=0;f<14;){const v=s===3&&f===4?6:1;k(s,f,v),f+=v}for(const s of[-1,1])o(h,s*.459,1.214,.012,.018,.55),o(r,s*.45,1.214,.013,.0016,.537,3,.78),o(h,0,1.214+s*.265,.012,.908,.019);o("111820",0,.933,.004,.722,.021);for(let s=0;s<40;s++)o("59616b",-.344+.008*s,.933,.0045,.002,.009,3,.62);for(let s=0;s<5;s++)o("77828b",.22+.027*s,.933,.0045,.015,.004,3,.6);const l=.592;for(const s of[-1,1]){o(h,l+s*.095,1.08,.137,.014,.558),o(r,l+s*.102,1.08,.1375,.002,.555,3,.72);for(const f of[.817,1.059,1.344])o(r,l+s*.095,f,.138,.008,.008,3,.79),o(m,l+s*.095,f,.1384,.004,.002)}o(m,l,1.304,.137,.159,.071);for(let s=0;s<13;s++)o(r,l-.07+s*.007,1.306,.138,.002,.045,3,.71);for(const s of[1.293,1.313])o(r,l+.047,s,.138,.046,.014,3,.75),o(m,l+.047,s,.139,.041,.01),o("bd6233",l+.047,s,.14,.034,.003);for(const s of[0,1]){const f=.952+s*.211,v=d=>[l+.0725*Math.cos(d*Math.PI/12),f+.0725*Math.sin(d*Math.PI/12),.161];for(let d=0;d<24;d+=2)a(m,6+s,.05,[l,f,.161],v(d),v(d+1),v(d+2))}}}const y=new wt;return y.setAttribute("position",new Ye(t,3)),y.setAttribute("normal",new v0(e,4,!0)),y.setAttribute("tint",new C0(n,4)),y.setAttribute("params",new v0(u,4)),y.computeBoundingBox(),y.computeBoundingSphere(),y}const Pc=`// Projected solid angle of the nearest display in each row. The partitions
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

`,Sc=`// Physical display overlay on existing program canvases. The dielectric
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
`,Ac={alloy:[11,"cad3c7",.69],ink:[9,"0e151b"],cable:[9,"168fbd"],shell:[12,"738a91",.32],fiber:[9,"fca43a"],cold:[12,"1b6683",.1]};function jc([t,e,n=0,u=0]){return[...new Je("#"+e).toArray().map(b=>Math.round(255*Math.sqrt(b/1.125))),t,Math.round(100*n),-1-u]}const Tc=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],Lc={a:[0,.04,.04,.008],g:[0,0,.04,.008],d:[0,-.04,.04,.008],b:[.02,.02,.008,.032],c:[.02,-.02,.008,.032],e:[-.02,-.02,.008,.032],f:[-.02,.02,.008,.032]};function Ic(){const e=new Float32Array(189e3),n=new Int8Array(4*63e3),u=new Uint8Array(4*63e3),g=new Int8Array(4*63e3),b={};let c=0,i=0,a=0,h=1;function r(l,s,f,v,d){const x=f[0]-s[0],w=f[1]-s[1],M=(f[2]-s[2])*h,z=v[0]-s[0],S=v[1]-s[1],D=(v[2]-s[2])*h,q=w*D-M*S,P=M*z-x*D,R=x*S-w*z,I=127/Math.sqrt(q*q+P*P+R*R),V=b[l]??(b[l]=jc(Ac[l]||Nn[l]));for(const L of[s,f,v,s,v,d]){const A=c*3,T=c++*4;e[A]=i+L[0],e[A+1]=L[1],e[A+2]=a+L[2]*h,n[T]=Math.round(q*I),n[T+1]=Math.round(P*I),n[T+2]=Math.round(R*I),u[T]=V[0],u[T+1]=V[1],u[T+2]=V[2],u[T+3]=V[3],g[T]=-1,g[T+1]=l==="alloy"?-3:l==="shell"?-4:l==="cable"||l==="fiber"?-5:-1,g[T+2]=V[4],g[T+3]=V[5]}}function m(l,s,f,v,d,x,w=0){const M=[s-d/2,f-x/2,v],z=[s+d/2,f-x/2,v],S=[z[0],f+x/2,v],D=[M[0],S[1],v];if(r(l,M,z,S,D),!w)return;const q=v-w,P=[M[0],M[1],q],R=[z[0],z[1],q],I=[S[0],S[1],q],V=[D[0],D[1],q];r(l,M,P,R,z),r(l,z,R,I,S),r(l,S,I,V,D),r(l,D,V,P,M)}function p(l,s,f,v,d,x){let w;for(let M=0;M<=6;M++){const z=Math.PI*M/6,S=Math.cos(z),D=Math.sin(z),q=[];for(let P=0;P<5;P++){const R=P*Math.PI*.4,I=x+v*Math.cos(R);q.push([s+v*Math.sin(R),f+S*I,d+D*I])}if(w)for(let P=0;P<5;P++){const R=(P+1)%5;r(l,w[P],w[R],q[R],q[P])}w=q}}function o(l){for(const v of[.083,.135,.17]){let d,x;for(let w=0;w<=20;w++){const M=Math.PI*w/10,z=Math.cos(M),S=Math.sin(M),D=[z*v,2.524+S*v,.082],q=[z*(v+.005),2.524+S*(v+.005),.082];w&&r("alloy",d,x,q,D),d=D,x=q}}for(const v of[-1,1])m("metal",v*.06,2.524,.086,.007,.38,.006),m("black",v*.06,2.524-.187,.087,.022,.032,.094),m("black",v*.06,2.524+.187,.087,.022,.032,.094);m("midnight",-.286,2.524,.015,.154,.154,.029);for(let v=0;v<2;v++){const d=-.286+h*(v-.5)*.063;for(const x of Tc[v?l%10:Math.floor(l/10)]){const[w,M,z,S]=Lc[x];m("ivory",d+h*w,2.524+M,.017,z,S)}}const f=.281;m("black",f,2.524,.017,.124,.144,.034);for(let v=0;v<5;v++)m(v===4?"mustard":"alloy",f,2.524-.046+.023*v,.019,.072,.009)}function k(l,s){const f=.282+l*.173;for(let M=0;M<6;M++){const z=f-.042+.016*M;for(const S of[-.254,-.039])r(M===5?"alloy":"shell",[S-.101,z,.051],[S+.101,z,.051],[S+.101,z+.008,.066],[S-.101,z+.008,.066])}m("metal",-.146,f,.069,.012,.106,.018),m("alloy",.101,f,.079,.011,.112,.041),m("ink",.241,f+.046,.042,.21,.026,.003);const v=(s*17+l*31)%61+2;for(let M=0;M<6;M++)m(v&1<<M?"paper":"shell",.155+.025*M,f+.046,.0424,M%2?.009:.017,.018);m(l%4===0?"orange":"cream",.318,f+.046,.0424,.033,.018);const d=l%2===1,x=.1685+.049*((l>>1)%4),w=(s+(l>>1))%3===0?"fiber":"cable";m("black",x,f-.045,.055,.054,.045,.016),m("alloy",x,f-.045,.068,.032,.029,.014),m(w,x,f-.045,.096,.019,.019,.029),d&&p(w,x,f-.045-.0865,.006,.095,.0865)}for(const l of[-1,1]){a=-10+l*2.758,h=-l;for(let s=0;s<5;s++){i=21.43+1.11*s;const f=s+1+(l===1?5:0);o(f);for(let v=0;v<12;v++)k(v,f);for(const v of[-.47,.47])m("shell",v,1.454,.021,.021,2.714,.036);m("black",0,.129,.031,.751,.104,.051);for(let v=0;v<12;v++)m("metal",-.318+v*.057,.129,.034,.03,.052)}}if(c>63e3)throw Error("Edge cabinet triangle budget exceeded");const y=new wt;return y.setAttribute("position",new ot(e.subarray(0,3*c),3)),y.setAttribute("normal",new ot(n.subarray(0,4*c),4,!0)),y.setAttribute("tint",new ot(u.subarray(0,4*c),4)),y.setAttribute("params",new ot(g.subarray(0,4*c),4)),y.computeBoundingBox(),y.computeBoundingSphere(),y}const As=[1,.86,.73];function Fc(){let t=0,e=0,n=0,u=0,g=0,b=.6,c=9,i=0;function a(h){e=n=u=g=0,b=h}return{reset(){t=0,c=9,i=0,a(.6)},step(h,r){return r?(!(h>0)||h>.12||(i=Math.max(0,i-h),b>0?b-=h:(e+=h,g++,n+=h>.024,u+=h<.019,e>=1.15&&g>=18&&(n>g*.08&&n>=3&&t<2?(i>0&&(c=Math.min(36,c*1.5)),t++,i=0,a(1.35)):t&&u>g*.97&&e>=c?(t--,i=5,a(2)):(u<=g*.97||!t)&&a(0)))),As[t]):(this.reset(),1)}}}const s1=96,Po=4,jn=Math.sqrt(54)+.001;function Rc({lights:t,events:e}){if(t.length>s1)throw Error("Practical light budget exceeded");const n=new Float32Array(4*s1),u=new Float32Array(3*s1),g=new Float32Array(4*s1/Po),b=new Uint32Array(16384*4);let c=0;function i(){const P=R=>Math.max(0,Math.min(127,Math.floor(R/3)));b.fill(0);for(let R=0;R<t.length;R++){const I=n[4*R]+132,V=n[4*R+2]+96,L=P(I-jn),A=P(I+jn),T=P(V-jn),N=P(V+jn);for(let C=T;C<=N;C++)for(let H=L;H<=A;H++){const j=Math.max(H===0?-1/0:3*H-I,H===127?-1/0:I-3*(H+1),0),B=Math.max(C===0?-1/0:3*C-V,C===127?-1/0:V-3*(C+1),0);j*j+B*B<=jn*jn&&(b[4*(C*128+H)+(R>>5)]|=1<<(R&31))}}c++}const a=t.slice(),h=Uint8Array.from(t,(P,R)=>R),r=new Uint8Array(t.length);function m(P,R,I=0,V=1){n[4*P]=R[0],n[4*P+1]=R[1],n[4*P+2]=R[2],n[4*P+3]=R[6],u[3*P]=(R[3]+I*.86)*V,u[3*P+1]=R[4]*(1-I*.89)*V,u[3*P+2]=R[5]*(1-I*.98)*V}function p(P,R){let I=1/0,V=-1/0,L=1/0,A=-1/0;for(let C=P;C<R;C++){const[H,,j]=a[h[C]];I=Math.min(H,I),V=Math.max(H,V),L=Math.min(j,L),A=Math.max(j,A)}if(R-P<=Po){const C=P/Po*4;g[C]=I-jn,g[C+1]=L-jn,g[C+2]=V+jn,g[C+3]=A+jn;for(let H=P;H<R;H++){const j=h[H];r[j]=H,m(H,a[j])}return}const T=V-I>A-L?0:2;h.subarray(P,R).sort((C,H)=>a[C][T]-a[H][T]||C-H);const N=P+Po*Math.ceil((R-P)/(2*Po));p(P,N),p(N,R)}const o=e.filter(P=>P[0]==="courtLight").map(P=>P.slice(1)),k=e.filter(P=>P[0]==="highCourtLight").map(P=>P.slice(1));let y=!1;const l=e.filter(P=>P[0]==="careLight").map(P=>P.slice(1)),s=t.map((P,R)=>P[0]>30?R:-1).filter(P=>P>=0),f=s.slice(o.length).sort((P,R)=>t[R][0]-t[P][0]);if(s.length<Math.max(o.length,k.length)+l.length)throw Error("Missing replacement light slots");const v=e.filter(P=>P[0]==="streetLamp").map(P=>P.slice(1)),d=t.map((P,R)=>P[0]<2?R:-1).filter(P=>P>=0).sort((P,R)=>t[P][0]-t[R][0]);if(d.length<v.length)throw Error("Missing street light slots");let x=1,w=!1,M=!1;const z=e.filter(P=>P[0]==="metroLight").map(P=>P.slice(1));if(z.length>t.length)throw Error("Metro fixture budget exceeded");let S=!1;function D(){p(0,t.length),i()}D();function q({x:P,y:R=0,z:I},V,L,A,T=0){if(I>180&&z.length){if(!S){S=!0;for(let _=0;_<z.length;_++)a[_]=z[_];D()}return}if(S){S=!1;for(let _=0;_<z.length;_++)a[_]=t[_];w=!(P<1&&I>19)}const N=P<1&&I>19,C=N&&R>5.5&&R<17&&P>=-30&&P<-7.6&&I>27.5&&I<44.5,H=Math.max(0,Math.min(1,(24-P)/5,(P+2)/6,(I+14)/6,(20-I)/6)),j=H>0;let B=N!==w||j!==M||C!==y;if(B){w=N,M=j,y=C;for(let _=0;_<Math.max(o.length,k.length);_++)a[s[_]]=N&&(C?k[_]:o[_])||t[s[_]];l.forEach((_,O)=>{a[f[O]]=j?_:t[f[O]]})}for(let _=0;_<v.length;_++){const O=v[_],$=d[_],Z=T>0&&P>O[0]-14?O:t[$];a[$]!==Z&&(B=!0,a[$]=Z)}B&&D();for(let _=0;_<v.length;_++){const O=v[_],$=d[_];a[$]===O&&m(r[$],O,0,T*Math.min(1,(P-O[0]+14)/6))}x+=((V.voice===!1?0:1)-x)*(A?1:1-Math.exp(-L*9)),j&&l.forEach((_,O)=>m(r[f[O]],_,O===1?1-x:0,H))}return{positions:n,power:u,bounds:g,cells:b,get revision(){return c},update:q}}const Li=new Set(["number1","number2","number3","number4","number5","number6","damp","stain","club-club","market-menu","market-sen","work-smr","work-micro","work-pv","work-turbine"]),qc=new Set([...Li,"mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),Nc=(t,e)=>"./prints/"+t+"-"+e+".webp";function Dc(t,e=640){const n=document.createElement("canvas");n.width=Math.min(640,Math.max(256,e)),n.height=Math.round(n.width*252/640);const u=n.getContext("2d");n.width!==640&&u.scale(n.width/640,n.height/252);let g;function b(c,{state:i}={}){var s;const a=t.startsWith("run-copper"),h=t==="run-spur"||t==="run-back",r=i!=null&&i.relays?Or(i):"house",m=t.slice(-1),p=h||(a?(s=i==null?void 0:i.relays)==null?void 0:s.has(m):!!r),o=h?"NHÀ TRỰC":a?"H-3   /   "+m:"H-3   ·   "+Hr[r].toUpperCase(),k=h?"BANK  1    /    CONTROL":a?p?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":i!=null&&i.answered?"MẸ NGHE RỒI":p?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(g===o+k)return!1;g=o+k;const y=p?"#72ffe5":"#ff965b";u.fillStyle="#071c21",u.fillRect(0,0,640,252),u.lineWidth=6,u.strokeStyle=y,u.strokeRect(10,10,620,232);function l(f,v,d,x,w,M){u.fillStyle=w,u.font="bold "+d+"px Arial",u.textAlign="center",u.fillText(x,f,v,M)}return h&&l(100,167,122,t==="run-back"?"→":"←",y,136),l(h?390:320,125,h?83:76,o,"#f5f4d9",h?432:562),l(h?390:320,201,44,k,y,h?425:558),!0}return b(),{canvas:n,update:b,fullWidth:640}}const{sin:Re,cos:Lt,PI:m1,abs:So,floor:gn}=Math,mn=m1*2,c0=t=>Math.min(1,Math.max(0,Number.isFinite(t)?t:0)),X0=t=>String(gn(t)).padStart(2,"0"),vn="#08151c",Le="#8af4cf",Tn="#65caff",$t="#fa537d",Be="#ffc266",je="#f3ebd6",yt="#87abb1",G1=["laser","mill","print","repair","matter"],Bc=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function Vc(t,e=1/0){if(/^run-(spur|back|voice|copper[ABC])$/.test(t))return Dc(t,e);const n=/^run-([0-9]|1[0-5])$/.exec(t),u=t.startsWith("link-neon-m"),g=t==="club-screenOS",b=t==="club-screenFlow",c=g?vs("ident-os",228):u?vs("ident-net",145):null,i=t.startsWith("fab-")?G1.indexOf(t.slice(4)):-1;if(!u&&!n&&!g&&!b&&i<0)return null;const a=n?Number(n[1]):-1,h=document.createElement("canvas"),r=h.getContext("2d",{alpha:!1}),m=640,p=i>=0?400:b?698:g?364:350,o=g?960:m;h.width=Math.min(o,Math.max(256,e)),h.height=Math.round(h.width*p/m),r.scale(h.width/m,h.height/p);const k="ui-monospace,Menlo,Consolas,monospace",y="Arial, sans-serif",l=(O,$,Z,F,E)=>{r.fillStyle=O,r.fillRect($,Z,F,E)};function s(O,$,Z,F,E=15,X=640,Q="left",J=k){r.font="bold "+E+"px "+J,r.fillStyle=O,r.textAlign=Q,r.fillText($,Z,F,X)}function f(O,$,Z,F,E=0){r.beginPath(),r.arc($,Z,F,0,mn),E?(r.strokeStyle=O,r.lineWidth=E,r.stroke()):(r.fillStyle=O,r.fill())}function v(O,$,Z=0){r.beginPath();for(const[F,E]of $)r.lineTo(F,E);Z?(r.lineWidth=Z,r.strokeStyle=O,r.stroke()):(r.fillStyle=O,r.fill())}const d=(O,$,Z,F)=>v(O,Array.from({length:Z+1},(E,X)=>F(X/Z,X)),$),x=(O,$,Z,F,E,X,Q)=>d(O,2,48,J=>[$+F*Lt(X+(Q-X)*J),Z+E*Re(X+(Q-X)*J)]);function w(O,$,Z,F){const E=r.createLinearGradient(0,Z,0,Z+F);E.addColorStop(0,O),E.addColorStop(1,$),l(E,0,Z,m,F)}function M(O,$,Z,F,E=23){for(let X=0;X<Z;X+=E)l("#d1ffff19",O+X,$,1,F);for(let X=0;X<F;X+=E)l("#d1ffff19",O,$+X,Z,1)}function z(O,$,Z,F,E,X=7){l("#97b9cc36",$,Z,F,X),l(O,$,Z,F*c0(E),X)}function S(O,$,Z="MÁY  "+X0(9+a%8)){l("#14232c",0,0,m,38),l($,0,37,m,2),v($,[[13,19],[24,8],[35,19],[24,30]]),v(vn,[[20,19],[24,15],[28,19],[24,23]]),s(je,O,46,26,18,381),s($,Z,622,25,15,186,"right")}function D(O,$,Z,F,E,X,Q){d(O,2.3,82,J=>[$+J*F,Z+E*(1-c0(Q*(.75+.13*Re(15*J+X)+.1*Lt(33*J+X)+.11*Re(57*J+2*X))))])}function q(O,$){const Z=gn(131+8*Lt(O*.71)+5*Re(O*1.76));if($){S("BẾN ĐUA    /    VÒNG 03",Be,"TÂN PHÚ TRUNG"),s(Be,"01",24,125,70),s(je,"LỤC BÌNH",120,98,28,180,"left",y),s(yt,"CỰ LY   1.8 km",122,127,16);for(let X=0;X<4;X++){const Q=180+X*41;s(yt,X0(X+2),24,Q,20),s(je,["HỒNG","MÈO MƯA","QUÂN","BẮC"][X],73,Q,19),s(Be,"+"+(1.2+X*2.8+.28*Re(O+X)).toFixed(2),243,Q,18),l("#29515a",22,Q+9,268,1)}const E=X=>[463+106*Re(mn*X)+26*Re(3*mn*X+.31),173+93*Lt(mn*X)+31*Re(mn*2*X)];d("#274358",18,86,E),d(Tn,2,86,E);for(let X=4;X>=0;X--)f(X?$t:Be,...E((O*.043-X*.048)%1),X?5:9);s(Be,Z+"  km/h",465,328,25,190,"center");return}w("#2a175a","#ff9165",0,174),f("#ffe384",345,131,86);for(let E=0;E<13;E++)l("#f05d68",254,76+E*8,184,1+E*.22);for(let E=0;E<49;E++){const X=12+So(Re(E*1.57+.2)*Re(E*23))*117*Math.min(1,So(E-25)/17);l("#271333",E*13,174-X,14,X),l("#784894",E*13,177-X,2,X);for(let Q=0;Q<X/9-1;Q++)l(Q%4?Be:$t,4+13*E,172-X+Q*9,4,2)}w("#8f3363","#180f3e",173,179);for(let E=-12;E<=12;E++)v("#e68eff68",[[320+E*9,174],[320+E*78,350]],1);for(let E=0;E<13;E++){const X=(E+O*4)%13/13;l("#f5749d",0,174+176*X*X,640,1+X);for(const Q of[-1,1])l(Tn,320+Q*(21+290*X*X),172+176*X*X,3+8*X,1+4*X)}const F=315+107*Re(O*.68);for(let E of[-1,1])v("#71eff4aa",[[F+22*E,271],[F+77*E,350],[F+159*E,350]]),v(vn,[[F,208],[F+53*E,277],[F+43*E,302],[F,309]]),v($t,[[F,218],[F+48*E,275],[F+26*E,279]]),l(Be,F+(E<0?-42:18),284,24,7);s(je,"BẾN ĐUA",18,41,28,206,"left",y),s(je,"01 / 05",621,41,24,185,"right"),s(je,Z+" km/h",618,328,24,195,"right")}function P(O,$){if($){S("CORTEX    /    VOICE",Le,"NHÀ    •    H-3"),M(20,64,600,181);for(let Z=0;Z<130;Z++){const F=Z/130,X=5+(.12+.48*Re(10*F)**2+.37*Lt(F*21)**2)*(18+59*So(Re(Z*73.34+O*3)));l(F<O*.15%1?Le:"#428285",22+4.57*Z,151-X,2.91,X*2)}l(Be,22+594*(O*.15%1),55,2,196),s(je,"“Mẹ ơi, con đây.”",22,302,34,422,"left",y),s(Be,"00:0"+gn(O%6.667),614,302,21,113,"right")}else{S("HẺM   /   CORTEX     •   mai.h3",Tn);const Z=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],F=gn(O*11)%106;l("#122630",0,39,56,284),Z.forEach((E,X)=>{const Q=76+30*X;s("#567179",X0(X+1),14,Q,16),s([yt,Tn,$t,Be,Le,$t,yt,je][X],X===7?E.slice(0,F):E,77,Q,19,483)}),l(Le,77+Math.min(F,Z[7].length)*11.5,268,9,19),l("#18506a",0,319,640,31),s(je,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function R(O,$){const Z=[$t,Be,Le,Tn,"#aa99ff","#f789ac"];S("TẦNG SỐ    /    "+($?"MIX":"TRACKS"),$t,"128 BPM    •    4/4");for(let F=0;F<($?12:6);F++){const E=Z[F%6],X=O*128/60,Q=.5+.5*Lt((X+F*.23)*mn/(1+F%4));if($){const J=23+F*50;for(let G=0;G<19;G++)l(G<Q*9+6?G>12?$t:E:"#183742",J,231-G*9,36,6);f("#224757",J+17,271,18),v(je,[[J+17,271],[J+17+14*Re(F),271-14*Lt(F)]],3),s(E,X0(F+1),J+17,321,18,34,"center")}else{const J=65+F*43;l("#162737",13,J,613,39),l(E,13,J,5,39),s(E,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][F],29,J+25,15);for(let G=0;G<16;G++){const U=108+32*G,Y=(G+2*F)%(F<3?4:3)===0||F>3&&G%7===1;if(l(Y?E:"#2b3e54",U,J+4,29,30),Y)for(let W=0;W<8;W++){const te=1+11*So(Re(W*34+F));l("#132133a0",U+W*3+3,J+19-te,2,te*2)}}l(je,108+32*(X%16),J-2,3,43)}}}function I(O,$,Z){if($){S("MẠNG XÓM    /    HẺM 12",Be,"4   ONLINE");const Q=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[J,[G,U]]of Q.entries()){const Y=J%2?215:23,W=57+J*60,te=J%2?Be:Le;l(J%2?"#3d3232":"#14393a",Y,W,405,52),f(te,Y+24,W+26,13),s(te,G,Y+48,W+33,15),s(je,U,Y+102,W+32,19,283,"left",y)}s(yt,"TÂN",24,332);for(let J=0;J<3;J++)f(Le,91+J*15,326-3*Re(O*4-J),4);return}const F=Z>.5;w(F?"#231853":"#226db2",F?"#ee8587":"#ffe7a3",0,197),f(F?"#ffeeca":"#ffdc69",451,94,42),F&&f("#493065",435,85,36);for(let Q=0;Q<3;Q++){const J=gn((Q*257+O*(6+Q))%831)-167,G=64+Q*28;l("#ffe1c6ae",J,G,151,12),l("#ffe1c6ae",J+26,G-12,79,12)}for(let Q=0;Q<3;Q++)for(let J=0;J<80;J++){const G=129+24*Q+8*gn(3*Re(J*.15+Q)+Lt(J*.71));l(["#616594","#325678","#123d4e"][Q],J*8,G,8,205-G)}w("#427f90","#0c263d",192,158);for(let Q=0;Q<79;Q++)l(Q%4?"#71c4b6":"#f9b57d",gn((Q*393+O*9)%640),197+Q*43%151,7+Q%27,3);const E=208+gn(53*Re(.35*O)),X=229+gn(3*Re(2*O));for(const Q of[-1,1])for(let J=0;J<3;J++)l("#50262f",E+Q*(72-J*7)-(Q<0?0:72),X+J*6,73-J*7,6);l("#be5132",E-13,X-34,24,34),l("#ee9361",E-7,X-47,16,14),v("#ffdf95",[[E-25,X-44],[E,X-67],[E+26,X-44]]),v(vn,[[E+6,X-16],[E+93,X-84],[E+126,X-79]],4),v(je,[[E+126,X-79],[E+141,X+16]],1),f($t,E+141,X+16,5),s(je,"BẾN VẮNG",22,36,23),s(je,"03   /   12",614,36,18,170,"right")}function V(O,$,Z,F){if($){S("TẢI GPU    /    RACK 02",Tn,"TÂN PHÚ TRUNG"),s(je,"GPU",23,77,18);for(let E=0;E<8;E++){const X=107+E*29,Q=c0(Z*(1+.037*Re(O+E)));s(Le,X0(E+1),23,X,17),z(E<6?Le:Be,63,X-13,162,Q,13),s(je,Math.round(100*Q)+"%",288,X,17,56,"right")}M(329,73,281,182),D(Tn,329,72,281,180,O,F),D(Be,329,72,281,180,O+2,Z*.73),s(je,Math.round(Z*100)+"%",333,307,41),s(Tn,"LOAD",606,303,22,115,"right")}else{S("MẠNG XÓM   /   MESH",Le,"H-3   ↔   CÁT LÁI");for(let Q=-9;Q<33;Q++)v("#142c35",[[0,64+Q*26],[640,Q*26-240]],5),v("#1c3339",[[Q*32,39],[193+Q*32,350]],3);const E=Q=>[Q*640,192+83*Re(Q*6.1+1)+21*Lt(Q*9)];d("#357499",49,61,E),d("#18516d",46,61,E);const X=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];v(vn,X,10),v(Le,X,4);for(let Q=0;Q<6;Q++){const J=X[Q],G=X[Q+1],U=(O*.65+Q*.27)%1;f(je,J[0]+(G[0]-J[0])*U,J[1]+(G[1]-J[1])*U,4)}for(const[Q,[J,G]]of X.entries())f(vn,J,G,13),f(Q%2?Be:Le,J,G,7),s(je,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][Q],J,G-20,16,90,"center");l(vn,22,299,234,37),s(Le,"7 NODES   •   MESH",33,325,17)}}function L(O,$,Z){if(S("XƯỞNG MỞ    /    "+($?"JOBS":"CAD   293"),Be),$)for(const[F,E]of G1.entries()){const X=c0(Z[E]),Q=83+F*54;s(yt,X0(F+1),20,Q,18),s(je,Bc[F],69,Q,19,174),z(X===1?Le:Be,246,Q-12,240,X,13),s(X?Le:yt,X?Math.round(X*100)+"%":"WAIT",609,Q,18,101,"right")}else{M(8,41,640,320);for(let F=0;F<13;F++){const E=226-F*7,X=O*.32+F*.028;d(F===12?je:F%4?"#367784":Tn,1.8,88,(Q,J)=>{const G=J%8<4?122:148;return[281+Lt(X+mn*Q)*G,E+Re(X+mn*Q)*G*.51]}),x(F===12?je:Be,281,E-17,51,27,0,mn)}s(Be,"ROTOR",479,103,27),s(yt,"11 FINS",482,135,17),s(je,"Ø 458",482,167,19),v(Be,[[399,146],[430,182],[476,182]],2),s(yt,"ISO    /    Z+",24,328,16)}}function A(O,$){if(S("TUTOR    /    "+($?"PHẢN HỒI":"HÌNH HỌC"),$?Le:Be),$){const Z=[[106,138],[316,138],[525,138]];v(yt,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let F=0;F<3;F++){const E=(O*.18+F/3)%1,X=106+Math.min(419,Math.max(0,Math.min(E*1088,1088-E*1088-125))),Q=138+Math.min(125,Math.max(0,Math.min(E*1088-419,1088-E*1088)));f(Be,X,Q,7)}for(const[F,[E,X]]of Z.entries())f(vn,E,X,58),f(Le,E,X,55,3),s(je,["SENSE","COMPARE","ACT"][F],E,X+7,18,94,"center");s(Le,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{w("#502c58","#c86254",39,312),f("#ffb467",336,188,120);const Z=156+Re(2*O)*42;v("#d6765d",[[282,197],[405,Z-23],[343,225]]),v("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),v("#733859",[[246,179],[303,146],[365,226]]),v("#fff1c1",[[243,191],[248,103],[299,187]]),v("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),v(je,[[301,221],[516,Z-41],[419,Z+57],[359,246]]),v("#eeb591",[[299,223],[518,Z-42],[359,245]]),s(je,"HẠC GIẤY",20,319,23),s(je,"08 / 12",618,319,19,180,"right")}}function T(O,$){S("QUỸ ĐẠO   /   "+($?"TRACKING":"FLIGHT"),$t);for(let E=0;E<82;E++)l(E%3?yt:je,E*31.71%640,42+(E*227+O*(8+E%18))%309,2,2);const Z=314+177*Lt(O*.7),F=194+90*Re(O*.7);for(let E=0;E<4;E++)x(E===2?Le:"#27576a",314,194,89+44*E,44+23*E,0,mn);f("#4676ae",314,194,50),f("#192548",333,199,41),f(Be,314+133*Lt(O),194+67*Re(O),12),$?(v(Le,[[0,F],[640,F]],1),v(Le,[[Z,39],[Z,350]],1),f(je,Z,F,14,2),s(Le,"X  "+gn(Z),22,304,18),s(Le,"Y  "+gn(F),22,328,18)):(r.save(),r.translate(Z,F),r.rotate(Math.atan2(90*Lt(.7*O),-177*Re(.7*O))),v($t,[[-12,-5],[-44,0],[-12,6]]),v(je,[[-23,-17],[28,0],[-23,17],[-10,0]]),f(vn,3,0,5),r.restore(),s(je,"01",20,79,25),z($t,65,63,116,.72+.12*Re(O),16))}function N(O,$,Z){w("#174346","#111525",0,p),r.save(),r.translate(376,189),r.rotate(-.41),r.scale(1,.79);for(let E=0;E<24;E++){const X=O*.071+E*.123,Q=45+E*8;x(E%4?"#598987":"#dd985e",0,0,Q,Q,X,X+4.54),f(E%6?Le:Be,Q*Lt(X),Q*Re(X),E%3?1:3)}r.restore(),S("HẺM / OS    4.7.1",Le,Z?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),r.drawImage(c,467,110,155,71);const F=["Dispatch","Power","Mesh","Cortex","Files"];for(let E=0;E<5;E++){const X=74+E*56;l("#0c1e28",21,X-18,36,31),E?E===4?v(Be,[[27,X-10],[35,X-10],[38,X-7],[51,X-7],[51,X+6],[27,X+6]]):f(E===1?Be:Le,39,X-2,9,2):v(Le,[[30,X-10],[38,X-4],[30,X+3]],2),s(je,F[E],39,X+27,12,74,"center")}if(l("#07151bf2",99,77,352,214),l("#284048",99,77,352,31),l(Be,99,77,4,31),s(je,Z?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),s(yt,"×",431,100,18),s(je,Z?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",y),Z){s(Le,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let E=0;E<72;E++){const X=3+27*So(Re(E*43.7)*Re(E*.18));l(E<72*(O%7)/7?Be:Le,124+4*E,232-X,2.2,2*X)}}else s(Le,"H-3    •    08 GPU",121,189,18),z(Be,122,216,252,$,18),s(je,Math.round(100*$)+"%",422,233,17,44,"right"),s(yt,"CÀ PHÊ NET    /    MÁY 03",122,267,14);l(vn,0,330,640,34),s(yt,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),s(Le,"GPU   "+Math.round(100*$)+"%",621,352,15,179,"right")}function C(O,$){S("TÂN PHÚ TRUNG",Le,"H-3"),s(je,"LOOP  01",320,119,41,580,"center");for(let Z=0;Z<2;Z++){const F=166+Z*309,E=Z?$t:Le,X=26+(Z?11:3)*$+.32*Re(O*.51+Z)*$;f("#253844",F,312,116,20),x(E,F,312,116,116,m1*.75,m1*(.75+X/50*1.5));for(let Q=0;Q<31;Q++){const J=m1*(.75+Q*.05);v(yt,[[F+94*Lt(J),312+94*Re(J)],[F+101*Lt(J),312+101*Re(J)]],2)}s(je,X.toFixed(1)+"°",F,328,46,186,"center"),s(E,Z?"RETURN":"FLOW",F,493,30,240,"center")}z(Le,47,558,546,$,20),s(je,$>.01?"COOLANT   •   "+Math.round(100*$)+"%":"STANDBY",320,642,33,565,"center")}const H=i<0?null:Gr(t);function j(O,$){if(r.drawImage(H,0,0),!$)return;const Z=i%2?"#ffc044":"#85f1cd";l("#112627",20,209,345,129);for(let X=0;X<10;X++)z(Z,31+X*30,231,23,$*10-X,40);s("#ffeac1",$===1?"DONE":Math.floor($*100)+"%",30,328,31);const F=278-131*$,E=492+58*Lt(O*1.9);l(Z,390,F,208,2),f(Z,E,F,6),f(Z,E,F,13,2)}const B=[q,P,R,I,V,L,A,T];function _(O=0,$={}){var F;const Z=c0($.rack??$.supply??1);if(i>=0){j(O,c0((F=$.fab)==null?void 0:F[G1[i]]));return}if(l(vn,0,0,m,p),u){M(0,0,m,p);const E=$.net,X=t.endsWith("meter"),Q=X?E==null?void 0:E.fiber:E==null?void 0:E.ready;if(S(X?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",Q?Le:Be,X?"TÂN   /   03":"VỆ TINH"),X){r.drawImage(c,475,51,138,63);const J=(E==null?void 0:E.repair)||0;d(Be,4,80,G=>[38+G*554,105+G*48+6*Re(G*40+O)+(G>.48&&J<2?100:0)]),s(je,["LOS","BREAK  84m","TEST","LINK  OK"][J],32,310,54,572)}else{for(let J=0;J<4;J++)x(yt,164,194,36+J*29,36+J*29,0,mn);v(yt,[[39,194],[289,194]],2),v(yt,[[164,69],[164,319]],2);for(let J=0;J<7;J++)f(J?Tn:Le,40+(((E==null?void 0:E.pass)||0)*250+J*38)%250,100+(J*66+79)%183,J?5:11);s(Be,"MÂY  "+((E==null?void 0:E.number)||317),326,113,36),s(je,(E==null?void 0:E.path)||"Satellite",326,180,43),s(Le,(E==null?void 0:E.status)||"TRACKING",326,226,22,289),s(yt,"AUTO  /  H-3",326,298,17),r.drawImage(c,481,258,138,63)}return}if(g?N(O,Z,$.home):b?C(O,Z):a%8===5?L(O,a>=8,$.fab||{}):a%8===3?I(O,a>=8,c0($.night)):B[a%8](O,a>=8,Z,c0($.supply??Z)),$.net&&(n||g)){const E=$.net;l(vn,m-227,p-31,227,31),s(E.ready?Le:$t,E.path.toUpperCase()+(E.ready?"   "+E.delay+" ms":"   LAN"),m-14,p-9,17,203,"right")}}return _(),{canvas:h,update:_,fullWidth:o}}const _n=new pe,Ii=t=>t===2?1:t===1?2:4;function Cc(t,e){if(t.width<=e)return t;const n=document.createElement("canvas");n.width=e,n.height=Math.max(1,Math.round(e*t.height/t.width));const u=n.getContext("2d");return u.imageSmoothingQuality="high",u.drawImage(t,0,0,n.width,n.height),t.width=t.height=0,n}function Ec(t,e){const n=new Map,u=[],g=[],b=[];let c,i,a,h=0,r,m,p,o;const k=(P,R)=>e.capture?1/0:P.coarse?R>736?2048:R>330?768:R>156?384:192:R>290?2048:R>125?768:R>50?384:192,y=(P,R,I)=>!P.tex||R>P.width&&I>P.width*.6&&(!P.model||P.tex.image.width<P.model.fullWidth);function l(P){var R,I;P.pending=null,P.tex&&(P.tex.dispose(),P.photo?(I=(R=P.tex.image).close)==null||I.call(R):P.tex.image.width=P.tex.image.height=0,h-=P.bytes,P.tex=P.model=null,P.slot.value=null)}function s(P,R,I,V=!1){P.tex=new Xo(R),P.tex.anisotropy=4,P.width=I,P.slot.value=P.tex,P.photo=V,P.bytes=R.width*R.height*4,h+=P.bytes,P.updated=-1/0}async function f(P){if(typeof createImageBitmap=="function"){const I=await fetch(P);if(!I.ok)throw Error("Unavailable print");return createImageBitmap(await I.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const R=new Image;return R.decoding="async",R.src=P,await R.decode(),R}function v(P,R){var V;if(((V=P.pending)==null?void 0:V.width)>=R)return;const I={width:R};P.pending=I,f(Nc(P.name,R)).then(L=>{var A;if(P.pending!==I){(A=L.close)==null||A.call(L);return}l(P),s(P,L,R,!0)}).catch(()=>{P.pending===I&&(P.pending=null,P.fallback=!0)})}function d(P,R){var L;const{name:I}=P;P.tex&&l(P),P.model=I.startsWith("nine-")?ur(I,R):Vc(I,R);const V=((L=P.model)==null?void 0:L.canvas)??Cc(t(I,R),R);s(P,V,R)}function x(P,R){if(P.model&&(P.updated===-1/0||c<P.updated||R<14&&c-P.updated>(R<4?.083:.204))){const{home:I}=P;P.updated=c,P.model.update(c,{...a,home:I})!==!1&&(P.tex.needsUpdate=!0)}}function w(P,R,I){const V=R+(R==="club-screenOS"&&I?"@home":"");n.has(V)||n.set(V,{name:R,home:I,slot:{value:null},last:-1});const L=n.get(V),A=!e.capture&&typeof Image<"u"&&Image.prototype.decode&&qc.has(R);L.baked=A,L.coarse=A&&!Li.has(R),P.material.uniforms.print=L.slot;const T=P.geometry.parameters.width,N=new pe(0,0,1).applyQuaternion(P.quaternion);P.updateMatrix(),P.matrixAutoUpdate=!1,P.geometry.computeBoundingBox();const C=new x0().copy(P.geometry.boundingBox).applyMatrix4(P.matrix).expandByScalar(.01);u.push({mesh:P,entry:L,span:T,forward:N,position:P.position,box:C}),P.onBeforeRender=(H,j,B)=>{if(_n.subVectors(B.position,P.position),B!==p&&_n.dot(N)<0)return;const _=Math.max(.1,_n.length()),O=(B===p?o:null)??H.domElement.height,$=T*O*B.projectionMatrix.elements[5]/(2*_),Z=L,F=k(Z,$);if(Z.last=i,y(Z,F,$)){if(Z.baked&&!Z.fallback){v(Z,F);return}r?Z.queued!==i?(Z.queued=i,Z.score=$,Z.wanted=F,g.push(Z)):$>Z.score&&(Z.score=$,Z.wanted=F):d(Z,F)}x(Z,_)}}function M(P,R,I){p=P,o=R;for(let V=0;V<u.length;V++){const{mesh:L,forward:A,position:T,box:N}=u[V];L.visible=_n.subVectors(P.position,T).dot(A)>=-.001&&!(I!=null&&I.hides(N))}}function z(P,R){if(b.length=0,!P)return;const I=r.domElement.height*R.projectionMatrix.elements[5]*.5,V=Math.sin(P.exit),L=Math.cos(P.exit),A=new Map;for(const{entry:T,span:N,forward:C,position:H}of u){_n.set(P.x-H.x,1.65-H.y,P.z-H.z);const j=_n.length();if(j>68||_n.dot(C)<-2.7||j>12&&V*_n.x+L*_n.z<j*.4-3.25)continue;const B=N*I/Math.max(1,j-1);if(B<(j<14?10:j<42?24:30))continue;const _=A.get(T);_?(_.px=Math.max(B,_.px),_.dist=Math.min(j,_.dist)):A.set(T,{e:T,px:B,dist:j})}for(const T of A.values()){const{e:N,px:C,dist:H}=T;N.berth=P,N.priority=C+(H<14?180:0);const j=C<102?192:C<204?384:C<425?768:2048;T.width=Math.min(k(N,C),j),y(N,T.width,C)&&b.push(T)}b.sort((T,N)=>T.e.priority-N.e.priority)}function S(P,R,I,V,L){var N;if(i=P,c=R,a=I,p=null,r=e.capture?null:V,!r)return;const A=(N=e.body)==null?void 0:N.bike,T=A!=null&&A.sky&&(A.phase==="down"||A.phase==="dismount")?A.to:null;m!==T&&(m=T,z(T,L)),T&&A.phase==="dismount"&&(b.length=0)}function D(){var I;if(!g.length&&!b.length)return;g.length>1&&g.sort((V,L)=>L.score-V.score);const P=performance.now()+(e.tier===0?1.6:2.5);let R=0;for(let V=0;V<4;V++){let L,A;if(R<g.length)L=g[R++],A=L.wanted;else if(b.length){const T=b.pop();if(L=T.e,A=T.width,!y(L,A,T.px))continue;if(L.baked&&!L.fallback){v(L,A);continue}}else break;if(d(L,A),x(L,0),(I=r.initTexture)==null||I.call(r,L.tex),performance.now()>=P)break}g.length=0}function q(P=!1){if(P){g.length=b.length=0,m=r=null;for(const A of n.values())l(A),A.queued=-1;return}r&&D();const R=[14,32,60][e.tier]*1048576;if(h<=R)return;const I=i-Ii(e.tier),V=A=>m&&A.berth===m?A.priority:0,L=[...n.values()].filter(A=>A.tex&&A.last<=I).sort((A,T)=>V(A)-V(T)||A.last-T.last);for(const A of L)if(l(A),h<=R)break}return{bind:w,begin:S,face:M,trim:q}}function Uc(t,e,n,u,g,b){const c=[[-1.145,[[-29.33,2.92,3],[-31.08,-.83,3],[-30.74,-.38,2],[-28.17,.46,1],[-30.47,-5.28,5],[-31.24,-8.37,4],[-31.67,-12.77,3],[-29.16,1.93,0],[-28.94,5.42,1]]],[-.53,[[155.32,221.1,1],[155.98,220.41,2],[159.52,216.92,5],[159.64,224.73,4],[158.97,225.15,3],[159.24,227.41,2],[159.12,232.54,3],[156.11,218.6,0],[157.53,221.68,0]]]],i=new t.ShaderMaterial({uniforms:{clock:u,sun:g,sunlight:b},side:t.DoubleSide,vertexShader:`attribute vec4 tint;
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
   }`});let a=31828;const h=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,{sin:r,cos:m,PI:p}=Math,o=[];for(const[k,y]of c){let x=function(z,S,D,q,P,R,I){const V=new t.Color(R),L=q*(I?.209:.357),A=r(D),T=m(D),N=l.length/3;for(let C=0;C<6;C++){const H=C/5,j=Math.pow(H,.77),B=L*(.019+r(p*j)**.67),_=I?.009*r(H*p):Math.sin(j*p*.55)*q*P;for(let O=-1;O<=1;O++){const $=k+.004+_+Math.abs(O)*.147*B-.081*q*H*H,Z=q*(H-.063*O*O);l.push(z+A*Z+B*O*T,$,S+T*Z-B*O*A);const F=.24+.76*j;if(s.push(V.r*F,V.g*F,V.b*F,d),f.push(O,j),O>-1&&C){const E=N+3*C+O+1;v.push(E-4,E-1,E,E-4,E,E-3)}}}};const l=[],s=[],f=[],v=[];let d=0;for(const[z,S,D]of y){d=h()*18;for(let q=0;q<D;q++){const P=q*2.4,R=.174*Math.sqrt(q),I=z+r(P)*R,V=S+m(P)*R;for(let L=0;L<7;L++){const A=.079+h()*.086;x(I,V,2.4*L+d+.24*h(),A,.21+.63*h(),[7574579,5733172,5794597,3296295,9547089][Math.floor(5*h())],!1)}}for(let q=0;q<8;q++)x(z+(h()-.5)*1.69,S+(h()-.5)*1.74,h()*p*2,.061+.093*h(),0,q%3?9987121:13928759,!0)}const w=new t.BufferGeometry;w.setAttribute("position",new t.Float32BufferAttribute(l,3)),w.setAttribute("tint",new t.Float32BufferAttribute(s,4)),w.setAttribute("uv",new t.Float32BufferAttribute(f,2)),w.setIndex(v),w.computeVertexNormals(),w.computeBoundingSphere(),w.boundingSphere.radius+=.24;const M=new t.Mesh(w,i);M.name="Lục bình",e.add(M),o.push(M)}return k=>{for(const y of o){const l=y.geometry.boundingSphere;y.visible=k.position.distanceToSquared(l.center)<(l.radius+35)**2}}}const F1=`
float rainClock(vec2 cell,float t,out float rate){
 float seed=hash21(cell);
 rate=1.26+.91*seed;
 return 13.*seed+t*rate;
}
vec2 rainSite(vec2 cell,float hit){
 vec2 seed=vec2(hash21(cell+hit),hash21(cell-5.7-hit));
 return .5+(seed-.5)*.49;
}
`,Oc=`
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
`;function Hc(t){const e=[];function n(u,g,b,c,i,a){const h=u%2?2.7:2.3;for(let r=Math.floor(c*h);r<Math.ceil(i*h);r++)for(let m=Math.floor(g*h);m<Math.ceil(b*h);m++){const p=(m+.5)/h,o=(r+.5)/h;p<g||p>=b||o<c||o>=i||a!=null&&a(p,o)||e.push(m,r,u)}}return t?(n(0,-34.1,-25.8,-7.2,19.45,(u,g)=>u>-28.21&&g>4.95&&g<14.28),n(1,-28.21,-25.8,4.95,14.28),n(1,-25.8,-21.16,4.9,14.28)):(n(2,154.5,160.46,212.74,235.32),n(3,139.32,154.5,213.85,231.25)),new Int16Array(e)}function Gc(t,e,n,u){const g=n(e,"in vec3 glint;in float strength,trail;out vec4 col;void main(){col=vec4(glint,strength*4.*trail*(1.-trail));}",u+F1+j1+Oc,{depthTest:!0,transparent:!0,blending:Eo});function b(a){const h=new io,r=Hc(a);h.setAttribute("position",new Ye([0,1,0,1,1,0,0,2,0,1,2,0,0,0,0,1,0,0],3)),h.setAttribute("impact",new wn(r,3)),h.instanceCount=r.length/3,h.boundingSphere=new g0(a?new pe(-28,6,6):new pe(150,6,224),20);const m=new Na(h,g);return m.name=a?"Cát Lái · rain":"Biên Hòa · rain",m.renderOrder=3,t.add(m),m}const c=b(!0),i=b(!1);return()=>{const{x:a,z:h}=e.eye.value,r=e.rain.value>.002;c.visible=r&&a<-5&&a>-50&&h>-25&&h<38,i.visible=r&&a>121&&a<179&&h>194&&h<254}}const Wc=new x0(new pe(-55.064,-1.151,-80),new pe(-25,-1.144,80)),_c=new x0(new pe(154.5,-.531,203.5),new pe(164.5,-.529,240.5));function $c(t,e){const{x:n,y:u,z:g}=t.position;return u>10||u<=-.52?null:n<-17.2&&n>-40&&g>-19&&g<15.2&&e.intersectsBox(Wc)?-1.145:n>135&&n<155&&g>211&&g<233&&e.intersectsBox(_c)?-.53:null}const Xc=new x0(new pe(-28.23,-.012,4.64),new pe(-25.4,.016,14.41)),Yc=new x0(new pe(-25.6,-.012,-19),new pe(-13,.016,21)),Zc=new x0(new pe(135,-.012,207),new pe(154.52,.016,238));function Kc(t,e){return e===null?!1:e<-1?t.intersectsBox(Xc)||t.intersectsBox(Yc):t.intersectsBox(Zc)}function Qc(t,e,n){return Math.min([.19,.235,.28][n],Math.sqrt([48e3,96e3,147456][n]/(t*e)))}function Jc(t,e,n,u){const g=new io;g.setAttribute("position",new Ye([0,0,0,1,0,0],3));const b=n(e,`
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
  }`,{depthTest:!0,transparent:!0,blending:Eo}),c=new Na(g,b);return c.name="Skyway · rain",c.frustumCulled=!1,c.renderOrder=3,t.add(c),()=>(c.visible=e.rain.value>.002&&e.eye.value.y>15,c.visible&&(g.instanceCount=e.quality.value>1.5?8192:e.quality.value>.5?5376:3072),c.visible)}function el(t,e,n,u,g){const b=new Vt;b.name="Street rain and bathroom plumbing",t.add(b);function c(k,y){const l=[];for(let v=0;v<k;v++){let d,x,w=u();if(y){let M=u()*6.2832,z=Math.sqrt(u())*.119;d=z*Math.cos(M),x=z*Math.sin(M)}else v%3===0?(d=3+u()*27,x=-24.07-u()*16):(d=15.45+u()*3.52,x=-14.89+u()*29.73);l.push(d,w,x,d,w,x)}if(!y)for(const v of S2)for(let d=0;d<184;d++){const x=d<108?0:1,w=-(d+.5)/184;l.push(x,w,v,x,w,v)}const s=new wt;s.setAttribute("position",new Ye(l,3));const f=new Na(s,n(e,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",g+F1+`uniform float rain,shower;
   uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float seed=fract(43.329*position.x+15.274*position.z);
    vec3 p;glint=vec3(.61,.8,1.);
    ${y?`// Downward nozzle velocity, ballistic flight to the shower floor.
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
      const float H=${ys}-.035;
      const float V=.88;
      float fall=2.*H/(V+sqrt(V*V+19.62*H));
      if(position.x<.5){
       float age=max(0.,fract(id*.618+time/fall)*fall-.013*tip);
       float u=age/fall;
       p=vec3(mix(${A2},${ws},u),${ys}-age*(V+4.905*age),position.z);
       p.xz+=radial*q*(.036+.055*u*u)*(.5+.5*flow);
       strength=(.23+.33*q)*flow;
      }else{
       float vy=.35+1.48*q,period=2.*vy/9.81;
       float age=max(0.,fract(id*.382+time/period)*period-.007*tip);
       vec2 hit=vec2(${ws},position.z)+radial*(.033+age*(.26+.64*fract(7.83*id)));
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
   }`,{depthTest:!0,transparent:!0,blending:Eo}));return f.frustumCulled=!1,f.renderOrder=3,b.add(f),f}const i=c(7100,!1),a=c(1220,!0),h=new wt,r=[];for(let k=0;k<72;k++)r.push(u(),u(),u());h.setAttribute("position",new Ye(r,3));const m=new li(h,n(e,`in float alpha;in vec3 tint;out vec4 col;void main(){
   vec2 p=gl_PointCoord-.5;
   float r=dot(p,p);
   col=vec4(tint,alpha*(1.-smoothstep(.0,.245,r)));
  }`,`uniform float time,night,rain;out float alpha;out vec3 tint;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   float pulse=.5+.5*sin(5.2*h-3.2*time);
   vec3 pos=vec3(${h1.join(",")})+vec3(.149*cos(a)*position.x+h*h*(.16+.155*rain),
     .033+h*(.86+.14*pulse),.14*sin(a)*position.x+.065*sin(time*2.+a+h*3.2)+h*.109*cos(time*2.3+h));
   tint=mix(vec3(.88,.82,.71),vec3(1.,.54,.32),night);
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.066*(.69+.7*pulse)*(1.-h)*smoothstep(0.,.1,h)*smoothstep(.15,.77,gl_Position.w);
   alpha*=1.-smoothstep(4.,9.,gl_Position.w);
  }`,{depthTest:!0,transparent:!0,blending:Eo}));m.frustumCulled=!1,m.renderOrder=3,b.add(m);const p=Gc(b,e,n,g),o=Jc(b,e,n,g);return{group:b,update(){p();const k=o();i.visible=e.rain.value>.002&&!k,a.visible=e.shower.value>.01}}}function tl(t=[]){const e=new He,n=new pe,u=new pe,g=new pe,b=new pe,c={metres:6,halfSpan:0,strength:0,subject:null};let i=null,a,h=6,r=0,m=null,p=0,o=0,k=0,y=0;function l(s,f,v,d){const{mesh:x,rig:w}=s;if(!x.visible||s.low)return;const M=x.position;if((M.x-f.position.x)**2+(M.z-f.position.z)**2>12.25)return;x.updateWorldMatrix(!0,!1),e.multiplyMatrices(x.matrixWorld,w[2]).premultiply(f.matrixWorldInverse),u.set(-.031,.103,-.0899).applyMatrix4(e),g.set(.031,.103,-.0899).applyMatrix4(e),n.addVectors(u,g).multiplyScalar(.5);const S=-n.z;if(S<.26||S>(v?3.45:1.9))return;const D=e.elements;if(n.x*D[8]+n.y*D[9]+n.z*D[10]<.06*S)return;const q=f.projectionMatrix.elements,P=n.x*q[0]/S,R=n.y*q[5]/S,I=Math.hypot(P,R);if(v?Math.abs(P)>.84||Math.abs(R)>.82:I>d)return;const V=I+.07*S-(s===m?.11:0)-(v?2:0);if(V>=a)return;b.copy(u).lerp(g,.5).applyMatrix4(f.matrixWorld);const L=f.position;for(const A of t){const T=A.acrossX?"z":"x",N=A.acrossX?"x":"z",C=(A.plane-L[T])/(b[T]-L[T]);if(!(C>0&&C<1))continue;const H=L[N]+C*(b[N]-L[N]),j=L.y+C*(b.y-L.y);if(H>A.lo&&H<A.hi&&j>A.bottom&&j<A.top)return}a=V,i=s,h=S,r=.5*Math.abs(u.z-g.z)+.013}return function(f,v,d,x,w,M,z){var D;if(i=null,a=1/0,z){const q=(x==null?void 0:x.talking)??-1,P=((x==null?void 0:x.speed)??0)<.3;if(q>0&&v[q]&&l(v[q],f,!0,.4),P&&!i){for(let R=1;R<v.length;R++){const I=v[R];l(I,f,!1,m===I?.39:.3)}for(const R of d)R.actor&&l(R.actor,f,!!R.talking,m===R.actor?.39:.3)}}if((M||c.strength<.12)&&(y=0),i){if(m!==i&&!M&&c.strength>=.12){const q=Math.abs(1/c.metres-1/h);p=1/c.metres,o=c.halfSpan,y=q<.025?0:.14+.12*Math.min(1,q/.72),k=0}if(y&&(k+=w)<y){const q=k/y,P=q*q*q*(10+q*(6*q-15));c.metres=1/(p+(1/h-p)*P),c.halfSpan=o+(r-o)*P}else y=0,c.metres=h,c.halfSpan=r}const S=i?1:0;return!z||M?c.strength=S:c.strength+=(S-c.strength)*-Math.expm1(-w*(i?7:17)),c.strength<.002&&!i&&(c.strength=0),(i||c.strength===0)&&(m=i),c.subject=((D=i==null?void 0:i.mesh)==null?void 0:D.name)??null,c}}function nl(t,e,n,u=.024){const g=.5*u*t;return g*g*e/(2*u*n*Math.max(.05,e-g))}const js=`// Distances in metres. Blur radius is positive behind both eyes, negative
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
`,ol={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1],enamel:[12,"19504f",.22],opal:[10,"a77541",.1,2],pilot:[10,"238575",0,2]};function al(){const t=new U1;t.moveTo(0,66).lineTo(19,80).lineTo(32,80).lineTo(32,13).lineTo(47,13).lineTo(47,0).lineTo(0,0).lineTo(0,13).lineTo(16,13).lineTo(16,60).lineTo(0,50).closePath();const e=new U1;e.moveTo(56,55).bezierCurveTo(57,91,112,89,112,57).bezierCurveTo(112,39,92,31,76,14).lineTo(112,14).lineTo(112,0).lineTo(56,0).lineTo(56,13).bezierCurveTo(77,36,96,44,96,57).bezierCurveTo(96,71,73,72,71,55).closePath();const n=new U1;n.moveTo(125,0).lineTo(125,80).lineTo(153,80).bezierCurveTo(184,80,190,53,171,42).bezierCurveTo(194,33,185,0,155,0).closePath();for(const u of[14,48]){const g=new kr;g.moveTo(141,u).lineTo(155,u).bezierCurveTo(170,u,170,u+18,155,u+18).lineTo(141,u+18).closePath(),n.holes.push(g)}return[t,e,n]}function sl(t,e){const n=[],u=[];let g=0,b=0,c=0;const{w:i,h:a,finish:h,kind:r}=t,m=i/2,p=r==="roller",o=r==="frosted",k=r==="panel",y=r==="bamboo",l=t.axis==="x"?-Math.PI/2:0;function s(P,R,I,V,L){P.translate(I,V,L).rotateY(l).translate(t.x,t.y,t.z);const A=.92+.13*(.5+.5*Math.sin(1.82*g));n.push({g:P,o:{},mat:ol[R],gain:A}),g+=P.attributes.position.count}function f(P,R,I,V,L,A,T,N=0){const C=new kt(L,A,T);N&&C.rotateX(N),s(C,P,R,I,V)}function v(P,R,I,V,L,A,T="n",N=8){const C=new nt(L,L,A,N);T==="n"&&C.rotateX(Math.PI/2),T==="u"&&C.rotateZ(Math.PI/2),s(C,P,R,I,V)}function d(P){c=P,b=g}function x(){u.push({leaf:c,first:3*b,last:3*g})}f(p?"dark":"metal",0,a-.036,0,i+.065,.078,p?.198:.118);for(const P of[-1,1]){const R=P*(m+.008);f("dark",R,a*.5,0,.031,a,.081),f(o?"silver":y?"wood":h,R,a*.5,0,.023,a,.097),f("dark",0,a-.08,P*.037,i,.015,.022),p&&f("metal",R,a-.126,0,.062,.21,.163)}if(p){d(0);const P=Math.ceil((a-.101)/.097),R=(a-.101)/P;for(let I=0;I<P;I++){const V=.095+R*(I+.5);f(I===4||I===5?"cream":I===6?"rust":h,0,V,0,i-.018,R+.001,.034,.082),f(I%9===7?"rust":"metal",0,V-R*.406,0,i-.025,.014,.052);for(const A of[-1,1])if(I%4===1&&v("dark",A*(m-.043),V,0,.008,.048,"n",6),I>P-6&&I<P-2)for(let T=1;T<14;T++)f("dark",A*m*(T-.083)/14,V,0,m/18,.021,.041)}f("metal",0,.071,0,i-.012,.087,.084),f("rubber",0,.019,0,i-.022,.031,.042),v("brass",0,.073,0,.034,.108,"n",12);for(const I of[-1,1]){for(const V of[-.36,.36]){for(const L of[-1,1])v("rust",V+.09*L,.079,.059*I,.013,.048);v("silver",V,.079,.083*I,.014,.202,"u")}f("rubber",0,.073,I*.055,.022,.004,.007)}x()}else for(const P of y?[1]:[-1,1]){d(P);const R=y?i-.019:m-.013,I=y?0:P*(m*.5+.002),V=o?P*.038:0,L=o?"silver":y?"wood":r==="gate"?"dark":h;if(r==="gate"){for(let T=1;T<=13;T++){const N=I+R*(T/14-.5);f(T%4?"metal":"rust",N,a*.5,0,.024,a-.131,.025),f("ochre",N,a-.237,0,.032,.163,.036)}for(const T of[.22,.9,1.12,a-.33])f(h,I,T,0,R,.06,.051);f("metal",I,1,0,R,.165,.029);for(let T=0;T<10;T++)f(T%2?"dark":"ochre",I+R*((T+.5)/10-.5),1,0,R*.097,.154,.036)}else if(o){f("frosted",I,a*.5,V,R-.05,a-.099,.017);for(let T=1;T<=12;T++)f("frosted",I+R*(T/13-.5),a*.5,V,.009,a-.103,.024);for(let T=0;T<3;T++)f("cream",I,1.31+.043*T,V,R-.028,.018,.027)}else if(y){f("wood",I,a/2,0,R-.022,a-.045,.019);const T=R/19;for(let N=0;N<19;N++){const C=I+T*(N-9);f("wood",C,.567,0,T-.003,1.03,.031),f("wood",C,1.681,0,.023,a-1.18,.034),N%2===1&&f("mint",C,1.54,0,.032,.195,.037)}for(const N of[.157,.902,1.094,1.492,1.586,2.08])f("wood",I,N,0,R,.047,.044);for(let N=0;N<15;N++)f("wood",I,1.198+N*.069,0,R-.045,.046,.03,.397);if(t.id==="flat"){for(const B of[-1,1])f("dark",B*.129,1.628,.029,.032,.114,.014),f("brass",B*.737,1.657,.026,.01,1.111,.012),f("brass",B*.737,.568,.019,.01,.943,.01);f("brass",0,1.628,.04,.331,.164,.01),f("enamel",0,1.628,.046,.321,.154,.004);for(const B of[-1,1])f("brass",0,1.628+B*.064,.049,.289,.0028,.002),f("brass",B*.145,1.628,.049,.0028,.13,.002),v("brass",B*.127,1.628,.05,.006,.005,"n",12),f("dark",B*.127,1.628,.0529,.007,.0014,.001);const N=al(),C=new yr(N,{depth:3,bevelThickness:.9,bevelSize:1.2,bevelSegments:1,curveSegments:5});s(C.scale(.001,.001,.001),"brass",-.092,1.588,.048);const H=new wr(N,5);s(H.scale(.001,.001,.001),"opal",-.092,1.588,.052);const j=m-.165;f("brass",j,1.31,.034,.131,.199,.025),f("dark",j,1.31,.05,.121,.189,.009),f("pilot",j,1.365,.055,.069,.006,.002);for(const B of[.018,.026,.034])s(new Vn(B,.0016,4,16,Math.PI*1.36).rotateZ(-.56),"silver",j,1.295,.056);v("pilot",j,1.295,.056,.006,.002,"n",12)}}else{f(k?"wood":h,I,a/2,0,R-.025,a-.056,.039);for(const T of[-1,1]){const N=T*.026,C=k?"wood":"metal";f(h,I,.588,N,R-.106,.914,.021),f(h,I,(a+1.059)/2,N,R-.106,a-1.25,.02);for(const H of[.135,1.041,a-.112])f(C,I,H,T*.038,R-.069,.032,.018);k||f("cream",I,1.197,T*.038,R-.056,.067,.012),f("dark",I,a-.526,T*.04,R*.71,.548,.014);for(let H=0;H<8;H++)f(H===6&&!k?"rust":h,I,a-.743+H*.064,T*.056,R*.697,.045,.021,.423*T);for(let H=0;H<3;H++)f("metal",I+(H-1)*R*.24,.616,T*.036,.015,.707,.013);for(const H of[-1,1])for(const j of[.18,.993,a-.155])v("brass",I+H*(R*.5-.091),j,T*.038,.008,.011,"n",6)}}for(const T of[-1,1])f(L,I+T*(R/2-.021),a/2,V,.042,a-.025,o?.03:.075),f(L,I,T<0?.061:a-.049,V,R,.076,o?.036:.076);const A=o?I-R*.5+.061:Da(t,P,0);if(!o||P===-1)for(const T of[-1,1]){const N=o?"silver":"brass";f("dark",A,1.036,V+T*.04,.059,.372,.016);for(const C of[.9,1.175])v(N,A,C,V+T*.065,.016,.052);v(N,A,N0.height,V+T*N0.depth,N0.radius,N0.length,"v",10),o||v("brass",A,.805,T*.044,.022,.019,"n",12)}x()}const[[,w]]=n0({parts:n}),M=w.attributes.position,z=M.array.slice();M.setUsage(Ft),w.boundingSphere=new g0(new pe(t.x,t.y+a/2,t.z),Math.hypot(i*(y?1.53:1.04),a*.55));const S=new Fe(w,e);S.name="Door • "+t.name;let D=-1;function q(P){if(P===D)return!1;D=P;const R=p?1:t.axis==="x"?2:0;for(const{leaf:I,first:V,last:L}of u){const A=da(t,I,P);for(let T=V+R;T<L;T+=3)M.array[T]=p?Math.min(z[T]+A,t.y+a-.024):z[T]+A}return M.clearUpdateRanges(),M.addUpdateRange(u[0].first,M.array.length-u[0].first),M.needsUpdate=!0,P===0||P===1}return q(1),{mesh:S,move:q}}function il(t,e){const n=j0.map(g=>sl(g,e)),u=new Vt;u.name="Shutters and gates";for(const{mesh:g}of n)u.add(g);return t.add(u),function(b){var i;let c=!1;for(let a=0;a<n.length;a++)n[a].move(((i=b==null?void 0:b.list[a])==null?void 0:i.f)??1)&&(c=!0);return c}}function rl(t,e){const n=new io().copy(new t0(.315,.315));let u=[];for(let c of[-1,1])for(let i=0;i<5;i++)u.push(21.43+i*1.11,2.524,-10+c*2.693);n.setAttribute("centre",new wn(new Float32Array(u),3)),n.instanceCount=10;const g=new Fe(n,new bt({uniforms:e,side:Bn,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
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
  gl_FragColor=vec4(x,1.);}`}));g.frustumCulled=!1,t.add(g);const b=new B1(new nt(.092,.092,2.39,20),new bt({uniforms:e,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let c=0;c<2;c++)b.setMatrixAt(c,new He().makeTranslation(26.84,1.705,-10+(c?-.677:.677)));t.add(b)}const cl={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function ll(t,e){const n=[],u=[],g=Math.PI;let b=0;function c(d,x){x.translate(ks,0,0),n.push({g:x,o:{},mat:cl[d],gain:.932+.061*Math.cos(b)}),b+=x.attributes.position.count}function i(d,x,w,M,z,S,D,q=0,P=0,R=0){const I=new kt(z,S,D);(q||P||R)&&I.applyMatrix4(new He().makeRotationFromEuler(new Zt(q,P,R))),c(d,I.translate(x,w,M))}function a(d,x,w,M,z=7){const S=new pe(...w).sub(new pe(...x)),D=new nt(M,M,S.length(),z);D.applyQuaternion(new Kt().setFromUnitVectors(new pe(0,1,0),S.normalize())),c(d,D.translate(...x.map((q,P)=>(q+w[P])*.5)))}function h(d,x,w,M,z,S,D=!1){const q=new Vn(z,S,4,16);D&&q.rotateY(g/2),c(d,q.translate(x,w,M))}i("black",0,1.043,0,2.042,.276,8.379),i("blue",0,1.189,0,2.264,.143,8.611),i("cream",0,1.255,0,2.299,.053,8.61),i("black",0,.712,0,1.652,.592,2.419),i("oxblood",0,2.172,-1.597,1.686,1.831,5.105),i("cream",0,2.056,-1.615,1.714,.202,5.115),i("metal",0,3.106,-1.611,1.771,.109,5.236),i("black",0,3.181,-.311,.55,.116,.511),a("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),a("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const d of[-3.282,-1.956]){a("black",[0,3.132,d],[0,3.199,d],.571,16);for(let x=-6;x<=6;x++)i("metal",x*.079,3.205,d,.029,.042,2*Math.sqrt(.296-(x*.079)**2))}i("red",0,2.421,2.143,2.107,2.309,2.361),i("metal",0,3.604,2.166,2.236,.116,2.688),i("cream",0,2.05,2.141,2.144,.217,2.395),i("red",0,1.854,3.735,2.005,1.151,.923),i("cream",0,2.384,3.756,2.026,.093,.936),i("red",0,3.629,3.401,2.281,.061,.404,-.116),i("black",0,2.995,3.355,1.914,.881,.08);for(const d of[-1,1]){i("glass",d*.473,2.997,3.401,.864,.789,.025),i("black",d*1.075,2.994,2.437,.067,.908,1.363),i("glass",d*1.118,2.995,2.437,.033,.804,1.261),i("silver",d*1.136,2.987,2.477,.026,.828,.047),i("metal",d*1.084,2.417,1.384,.094,1.989,.638),i("blue",d*1.147,2.418,1.384,.037,1.947,.574),i("glass",d*1.172,2.965,1.384,.023,.819,.453),a("silver",[d*1.178,2.163,1.538],[d*1.178,2.163,1.296],.019),a("black",[d*.799,2.574,3.432],[d*.32,3.124,3.432],.016),a("metal",[d*.194,2.971,3.434],[d*.548,3.349,3.434],.017),a("cream",[d*.805,3.636,2.69],[d*.805,3.712,2.69],.061),a("brass",[d*.805,3.736,2.526],[d*.805,3.736,2.996],.052),a("black",[d*.805,3.736,2.996],[d*.805,3.736,3.081],.093),i("cream",d*.471,1.859,4.209,1.043,.172,.029,0,0,d*.376),i("cream",1.013*d,2.045,3.755,.035,.212,.913);const x=.692*d;a("black",[x,2.146,4.18],[x,2.146,4.288],.138,12),h("silver",x,2.146,4.296,.132,.021),a("lamp",[x,2.146,4.284],[x,2.146,4.303],.113,12),a("black",[x,1.658,4.212],[x,1.658,4.271],.068,10),a("marker",[x,1.658,4.261],[x,1.658,4.274],.049,10),a("marker",[x,2.774,-4.219],[x,2.774,-4.134],.084,10);for(let M=0;M<5;M++){const z=.457-M*.998;i("metal",d*.864,2.588,z,.046,.764,.904),i("black",d*.897,2.588,z,.022,.671,.824),i("red",d*.866,1.632,z,.056,.537,.906);for(let S=0;S<7;S++)i(S===1?"rust":"blue",d*.921,2.319+.091*S,z,.064,.035,.785,0,0,.28*d);i("silver",d*.899,1.823,z,.023,.031,.21)}for(let M=0;M<7;M++){const z=.823-.802*M;a("metal",[1.095*d,1.263,z],[1.095*d,2.105,z],.019),a("rust",[1.095*d,1.27,z],[1.095*d,1.407,z],.047)}a("yellow",[d*1.095,2.105,-4.067],[d*1.095,2.105,.839],.026);for(let M=0;M<4;M++)i("silver",d*1.134,.518+M*.201,1.396,.127,.047,.534);a("yellow",[d*1.185,1.154,1.829],[d*1.185,2.396,1.829],.022),a("rust",[d*.89,.671,-1.051],[d*.89,.671,1.05],.155,10),i("red",0,.856,d*4.206,2.164,.589,.174),i("black",0,.529,d*4.259,1.917,.182,.099),i("black",0,.785,d*4.484,.324,.35,.453),i("rust",0,.782,d*4.669,.42,.29,.129);for(let M=-4;M<=4;M++)i(M%2?"yellow":"black",M*.226,.661,d*4.311,.222,.19,.037,0,0,-.482);for(const M of[-1,1])a("black",[M*.698,.965,d*4.27],[M*.698,.965,d*4.511],.088),a("metal",[M*.698,.965,d*4.506],[M*.698,.965,d*4.57],.15,10),a("rubber",[M*.392,.939,d*4.26],[M*.346,.536,d*4.497],.027),a("brass",[M*.346,.526,d*4.497],[M*.386,.484,d*4.468],.038);const w=d*2.537;i("metal",0,.8,w,1.673,.248,2.286);for(const M of[-1,1]){i("metal",M*.94,.621,w,.145,.232,1.751);for(let z=0;z<4;z++)i("rust",M*.951,.711+z*.063,w,.174,.037,.726-z*.097);i("metal",M*.929,.848,w,.212,.097,.434)}}i("black",0,2.108,4.242,.778,.323,.061);for(const d of[-1,1]){const x=d*.139;for(const w of[1.99,2.225])i("cream",x,w,4.282,.18,.033,.026);i("cream",x+.085,2.107,4.283,.032,.238,.024),d<0?i("cream",x-.085,2.107,4.283,.032,.238,.024):i("cream",x,2.107,4.283,.181,.028,.022)}const r=.397,m=.219+r;for(const d of[-3.319,-1.755,1.755,3.319]){const x=b*3;a("black",[-.718,m,d],[.718,m,d],.087,8);for(const w of[-1,1]){a("black",[.465*w,m,d],[.654*w,m,d],r,16),h("silver",w*.604,m,d,.368,.032,!0),a("rust",[.652*w,m,d],[.745*w,m,d],.148,9);for(let M=0;M<8;M++){const z=M*g/4;a("metal",[w*.691,m+.134*Math.sin(z),d+.134*Math.cos(z)],[w*.691,m+.344*Math.sin(z),d+.344*Math.cos(z)],.033,5)}i("yellow",.716*w,m+.276,d,.022,.094,.062)}u.push({first:x,last:b*3,z:d})}const[[,p]]=n0({parts:n}),o=p.attributes.position,k=p.attributes.normal,y=o.array.slice(),l=k.array.slice();o.setUsage(Ft),k.setUsage(Ft),p.boundingSphere=new g0(new pe(ks,1.92,0),5.38);const s=new Fe(p,e);s.name="Hẻm Tàu • 03",t.add(s);let f=NaN;function v(d,x){const{z:w}=j2(d);if(f===w)return;const M=(w+33.81)/r,z=Math.cos(M),S=Math.sin(M);for(let D=2;D<u[0].first;D+=3)o.array[D]=y[D]+w;for(const D of u)for(let q=D.first+1;q<D.last;q+=3){const P=y[q]-m,R=y[q+1]-D.z;o.array[q]=m+z*P-S*R,o.array[q+1]=w+D.z+z*R+S*P,k.array[q]=z*l[q]-S*l[q+1],k.array[q+1]=z*l[q+1]+S*l[q]}k.clearUpdateRanges(),k.addUpdateRange(u[0].first,k.array.length-u[0].first),o.needsUpdate=k.needsUpdate=!0,p.boundingSphere.center.z=w,f=w}return v(0),v}function fl(t,e){const n=new Vt;n.name="M1 • suburban express",t.add(n),n.position.z=gi;let u;function g(){const b=[];function c(r,m,p,o,k){b.push({g:m.translate(p,o,k),mat:Nn[r],gain:.98,o:{}})}const i=(r,m,p,o,k,y,l)=>c(r,new kt(k,y,l),m,p,o),a=(r,m,p,o,k,y=.025)=>c(r,new nt(y,y,k,8),m,p,o),h=r=>{const[[,m]]=n0({parts:b}),p=m.attributes.params;for(let k=0;k<p.count;k++)p.setX(k,-3);const o=new Fe(m,e);return o.name=r,n.add(o),b.length=0,o};i("rubber",0,-.084,0,15.55,.15,2.95),i("cream",0,2.713,0,15.56,.139,2.96),i("bluePaint",0,2.917,0,14.72,.31,2.55);for(const r of[-1,1]){i("midnight",r*7.705,1.33,0,.125,2.69,2.91),i("black",r*7.705,-.294,0,.107,.473,2.84),i("ivory",r*7.79,1.26,0,.049,2.46,2.42),i("midnight",r*7.83,1.6,0,.04,1.19,2.25),i("led",r*7.866,.52,.825,.015,.158,.364),i("alarm",r*7.866,.52,-.825,.015,.123,.264),i("led",0,2.605,r*.897,14.83,.046,.132),i("metal",0,2.413,r*.728,14.77,.051,.048);for(let m=-9;m<=9;m++){const p=m*.741;a("black",p,2.307,r*.728,.219,.012),c("mustard",new Vn(.089,.015,6,14),p,2.091,r*.728)}for(const m of[-1,1]){const p=m*1.441;i("ivory",r*4.382,.444,p,6.654,.896,.087),i("bluePaint",r*4.382,.598,p-.061*m,6.647,.247,.069),i("yellow",r*4.382,.824,p-.061*m,6.647,.032,.067),i("bluePaint",r*4.382,.598,p+.061*m,6.647,.247,.069),i("ivory",r*4.382,2.375,p,6.654,.624,.087),i("midnight",r*4.377,2.144,p,6.639,.178,.109);for(let o=0;o<4;o++){const k=r*(1.17+o*2.132);i("midnight",k,1.494,p,.233,1.258,.113),i("metal",k,1.487,p,.073,1.256,.126)}i("bluePaint",r*4.33,.49,m*1.092,5.85,.144,.505),i("bluePaint",r*4.33,.72,m*1.322,5.85,.463,.113);for(let o=0;o<9;o++)i("black",r*(1.731+.647*o),.57,m*1.092,.016,.011,.504);for(const o of[1.169,3.445,6.912])a("metal",r*o,1.364,m*.796,2.628);for(const o of[5.14,6.38])c("black",new nt(.372,.372,.138,20).rotateX(Math.PI/2),r*o,-.478,m*.72)}}i("midnight",0,1.31,1.44,2.135,2.631,.091),i("midnight",0,2.45,-1.44,2.19,.413,.094),i("led",0,2.414,-1.38,1.18,.055,.013),i("led",0,2.414,-1.5,1.18,.055,.013),h("M1 · body"),u=[-1,1].map(r=>{i("metal",0,.361,0,1.044,.722,.062),i("bluePaint",0,.481,0,1.044,.19,.073),i("metal",0,2.14,0,1.044,.222,.062);for(const m of[-1,1])i("metal",m*.478,1.416,0,.087,1.502,.069),i("rubber",m*.438,1.397,0,.031,1.346,.074),i("mustard",m*.505,1.073,0,.03,2.052,.076);return i("rubber",0,2.01,0,.856,.051,.073),i("rubber",0,.734,0,.856,.046,.073),h("M1 · sliding door "+r)})}return(b,c)=>{if(n.visible=!!b||c.z>180,!n.visible)return;u||g(),n.position.x=(b==null?void 0:b.x)??bi(c).x;const i=.529+.989*((b==null?void 0:b.open)??0);u[0].position.set(-i,0,-1.33),u[1].position.set(i,0,-1.33)}}const pl={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},Ro=.646,ga=.636,L0=(...t)=>new pe(...t),Zn=(t,e,n)=>{const u=Math.min(1,Math.max(0,(n-t)/(e-t)));return u*u*(3-2*u)};function dl(){const t=[],e=[];let n=0;function u(m,p,o,k,y){m.translate(o,k,y),t.push({g:m,mat:pl[p],gain:1,o:{}}),n+=m.attributes.position.count*3}function g(m,p,o,k,y,l,s){u(new kt(y,l,s),m,p,o,k)}function b(m,p,o,k,y,l,s=!1,f=12){const v=new nt(y,y,l,f);s&&v.rotateZ(Math.PI/2),u(v,m,p,o,k)}function c(m){const p=n,o=new He;return m(),e.push({start:p,end:n,m:o}),o}const i=hr.map((m,p)=>{const o=p%2?"orange":"yellow",k=c(()=>{b("iron",0,-.098,0,.179,.188),g(o,0,-.013,0,.284,.184,.213),b("wire",0,0,0,.14,.324,!0,18);for(const v of[-1,1])b("silver",v*.162,0,0,.103,.038,!0)}),y=[Ro,ga].map((v,d)=>c(()=>{g(o,0,v/2,0,.144,v,.118),g("iron",0,v*.518,-.067,.099,v*.639,.022),b("wire",-.084,v*.516,.017,.018,v*.839,!1,7),b("silver",.094,v*.509,0,.022,v*.712,!1,7),b("brass",.094,v*.647,0,.028,v*.215);for(const x of[.135,v-.139])g("wire",0,x,0,.218,.03,.129);b("iron",0,v,0,d?.099:.128,.206,!0,16);for(const x of[-1,1])b(o,x*.113,v,0,d?.073:.109,.033,!0),b("silver",x*.133,v,0,.049,.021,!0),b("wire",x*.149,v,0,.022,.013,!0,6)})),l=c(()=>{b("iron",0,-.088,0,.076,.114),b("silver",0,-.143,0,.069,.066),g("wire",0,-.183,0,.234,.064,.143),g("led",0,-.182,.073,.057,.014,.006),g("led",0,-.182,-.073,.057,.014,.006)}),s=[-1,1].map(v=>c(()=>{g("silver",0,-.238,0,.026,.105,.059),g("brass",-v*.01,-.28,0,.02,.023,.059)})),f=c(()=>{g("wire",0,0,0,.138,.025,.133),g("silver",0,.014,0,.103,.006,.092);for(const v of[-1,1])g("brass",0,0,v*.066,.104,.012,.007)});return{cell:m,base:k,links:y,wrist:l,fingers:s,die:f}}),a=[-1,1].map(m=>c(()=>{g("face",0,1.2,0,.104,2.388,.937);for(const p of[-1,1]){g("enamel",p*.052,.626,0,.028,.952,.81),g("wire",p*.052,1.794,0,.031,.744,.805);for(let o=0;o<8;o++)g("iron",p*.075,1.51+o*.082,0,.032,.047,.769);g("chalk",p*.057,1.27,0,.024,.089,.942),g("wire",p*.081,1.269,0,.027,.021,.941);for(let o=0;o<8;o++)g(o%2?"yellow":"wire",p*.057,.12,(o-3.5)*.111,.03,.087,.111);g("brass",p*.087,.911,-m*.337,.038,.332,.039),g("hot",p*.058,2.229,-m*.301,.015,.018,.236)}g("wire",0,1.2,-m*.472,.114,2.395,.022)})),h=c(()=>{for(let m=0;m<5;m++){const p=m*.127;g(m===0?"led":"silver",.532*Math.cos(p),.532*Math.sin(p),0,.034,.048,.049)}}),[[,r]]=n0({parts:t});return r.boundingSphere=new g0(L0(38.16,1.43,29.15),9.87),{g:r,bones:e,arms:i,door:a,halo:h}}function ul(t,e){const{base:n,links:u,wrist:g,fingers:b,die:c,cell:[i,a,h]}=t,r=Zn(.035,.081,e)-Zn(.532,.58,e),m=Zn(.143,.449,e)-Zn(.641,.951,e),p=Zn(.082,.207,e)-Zn(.385,.509,e)+Zn(.582,.708,e)-Zn(.891,1,e),o=L0(i,1.495,a-.417*h),k=L0(i+1.028*(m-.5),1.419+.316*p,a+.295*h),y=k.clone().sub(o),l=y.length();y.divideScalar(l);const s=L0(y.z,0,-y.x).normalize(),f=L0().crossVectors(y,s),v=(Ro*Ro-ga*ga+l*l)/(2*l),d=o.clone().addScaledVector(y,v).addScaledVector(f,Math.sqrt(Math.max(0,Ro*Ro-v*v)));function x(M,z,S){const D=L0().subVectors(S,z).normalize();M.makeBasis(s,D,L0().crossVectors(s,D)).setPosition(z)}n.makeRotationY(Math.atan2(y.x,y.z)).setPosition(o),x(u[0],o,d),x(u[1],d,k),g.makeTranslation(k.x,k.y,k.z);for(let M=0;M<2;M++)b[M].makeTranslation(k.x+(M*2-1)*(.116-.027*r),k.y,k.z);const w=e>.065&&e<.551;c.makeTranslation(w?k.x:i-.514,w?k.y-.297:1.12,k.z)}function hl(t,e){const{g:n,bones:u,arms:g,door:b,halo:c}=dl(),i=new Fe(n,e);i.name="Assembly • two-link arms, transfer halo and secure sliding gate",t.add(i);const{position:a,normal:h}=n.attributes;a.setUsage(Ft),h.setUsage(Ft);const r=a.array,m=h.array,p=r.slice(),o=m.slice();let k=null,y=0,l=0,s=0,f=!0;function v(d,x={}){var q;const w=k===null?0:Math.min(.12,Math.max(0,d-k));k=d;const M=x.authorized?1:0,z=s;s+=Math.max(-w*1.73,Math.min(w*1.73,M-s));const S=Math.min(1,Math.max(0,x.supply??1));l+=w*S*(x.chips?.364:.214),y+=w*S*(x.upload?3.3:.415);const D=(q=x.body)==null?void 0:q.p;if(!(!f&&D&&(D.x<21||D.z<10||D.z>46))&&!(!f&&!S&&s===z)){f=!1;for(let P=0;P<g.length;P++)ul(g[P],(l+P*.284)%1);for(let P=0;P<2;P++)b[P].makeTranslation(45.6,0,29+(P*2-1)*(.475+Zn(0,1,s)*.979));c.makeRotationZ(y).setPosition(40.593,1.5,32.592);for(const{start:P,end:R,m:I}of u){const V=I.elements;for(let L=P;L<R;L+=3){const A=p[L],T=p[L+1],N=p[L+2],C=o[L],H=o[L+1],j=o[L+2];for(let B=0;B<3;B++)r[L+B]=A*V[B]+T*V[B+4]+N*V[B+8]+V[B+12],m[L+B]=C*V[B]+H*V[B+4]+j*V[B+8]}}a.needsUpdate=h.needsUpdate=!0}}return v(0),v}const W1=0,_1=1,Ao=2;function ml(t,e,n){if(e==="outbound"||e==="inbound"){if(!n||n.dir!==-1)return Ao;if(e==="outbound"){if(n.from!==t||n.done>=n.outSpan)return Ao}else{if(n.to!==t||n.done<n.outSpan)return Ao;if(n.remaining>=n.inSpan+17)return n.remaining<n.inSpan+25?_1:Ao}return n.crossingBusy?_1:W1}return(n==null?void 0:n.from)!==t||n.dir!==e||n.crossingBusy?W1:n.phase==="up"&&n.vertical>.85?_1:n.phase==="merge"?Ao:W1}function vl(){const t=[];function e(u,g=0){u.setAttribute("tag",new ot(new Int8Array(u.attributes.position.count).fill(g),1)),t.push(u)}const n=(u,g,b,c,i,a)=>e(new kt(u,g,b).translate(0,c,i),a);n(.079,.35,.078,.52,0,-3),n(.165,.037,.1,.686,0,-3),n(.317,.766,.155,0,0),n(.296,.738,.015,0,.082,-2),n(.274,.718,.011,0,.092);for(let u=0;u<3;u++){const g=(1-u)*.231;e(new nt(.102,.106,.031,16).rotateX(Math.PI/2).translate(0,g,.108),-1),e(new Mr(.089,16).translate(0,g,.125),u+1),e(new nt(.107,.107,.101,12,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).translate(0,g,.153))}return _o(t)}function gl(t,e){const n=[];for(const a of xi){let y=function(f,v,d,x,w,M=1){const z=new He().makeRotationY(w);z.scale(new pe(M,M,M)).setPosition(r+v*o+x*k,p+d,m-v*k+x*o),n.push({st:a,role:f,matrix:z})};const{yaw:h,deckX:r,deckZ:m,y:p}=a,o=Math.cos(h),k=Math.sin(h);for(const f of[-1,1])y(f,.709,1.59,-f*1.422,h+(f<0?Math.PI:0),.68);y("inbound",-1.01,2.13,1.422,h);const l=u1(a.s-a.before,Wr-.07),s=new He().makeRotationY(l.yaw).setPosition(l.x,l.y+1.74,l.z);n.push({st:a,role:"outbound",matrix:s})}const u=vl(),g=new wn(new Uint8Array(n.length),1);g.setUsage(Ft),u.setAttribute("aspect",g);const b=new bt({uniforms:e,side:Bn,vertexShader:`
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
 `}),c=new B1(u,b,n.length);c.name="Skyway · merge signals",c.frustumCulled=!1;const i=new Vt;return i.add(c),t.add(i),(a,h)=>{const r=h==null?void 0:h.position;if(c.count=0,!r||r.y>10)for(const{st:m,role:p,matrix:o}of n){if(r&&(m.deckX-r.x)**2+(m.deckZ-r.z)**2>48**2)continue;const k=c.count++;c.setMatrixAt(k,o);const y=ml(m,p,a),l=p==="inbound"?0:p==="outbound"?3:p===1?6:9;g.setX(k,l+y)}c.visible=c.count>0,c.visible&&(c.instanceMatrix.needsUpdate=g.needsUpdate=!0)}}function bl(t,e,n){const u=[],g=[],b=Math.PI*2;function c(d,x,w,M){u.push(...x,...w,...M),g.push(d,d,d)}function i(d,x,w){for(let M=0;M<x.length;M++){const z=(M+1)%x.length;c(d,x[M],w[M],w[z]),c(d,x[M],w[z],x[z])}}function a(d,x){for(let w=1;w<x.length-1;w++)c(d,x[0],x[w],x[w+1])}function h(d,x){const w=S=>x.map(([D,q,P])=>[S*P,q,D]),M=w(-1),z=w(1);i(d,M,z),a(d,M),a(d,z.reverse())}const r=(d,x,w,M,z,S,D=0)=>Array.from({length:d},(q,P)=>{const R=D+P*b/d;return[x+z*Math.cos(R),w,M+S*Math.sin(R)]});for(const d of[-.59,.59]){const x=w=>Array.from({length:8},(M,z)=>[w,.26+.26*Math.cos(z*b/8),d+.26*Math.sin(z*b/8)]);i(0,x(-.055),x(.055));for(const w of[-.055,.055])a(7,[[w,0,d-.26],[w,.52,d-.26],[w,.52,d+.26],[w,0,d+.26]])}h(1,[[-.432,.19,.112],[.198,.19,.143],[.763,.55,.151],[.753,.724,.179],[-.018,.745,.193]]),h(8,[[-.645,.251,.073],[-.291,.215,.119],[-.346,1.01,.208],[-.619,1.03,.135]]);const m=r(6,0,.715,.083,.163,.15),p=r(6,0,1.271,-.031,.212,.176);i(2,m,p),a(2,p);const o=r(5,0,1.272,-.063,.115,.122,-Math.PI/2),k=r(5,0,1.486,-.071,.158,.188,-Math.PI/2);i(3,o,k),a(3,o);for(let d=0;d<5;d++)c(3,k[d],k[(d+1)%5],[0,1.626,-.057]);for(const d of[-1,1]){const x=r(3,d*.176,.575,-.244,.089,.104,-Math.PI/2),w=r(3,d*.167,.27,-.193,.09,.179,-Math.PI/2);i(9,x,w);const M=r(3,d*.219,1.019,-.143,.082,.1,Math.PI/2),z=r(3,d*.19,.992,-.444,.063,.062,Math.PI/2).map(([S,D,q])=>[S,D+q+.444,-.444]);i(2,M,z),a(2,z);for(let S=0;S<3;S++){const D=(S+1)%3;c(9,x[S],x[D],[d*.116,.802,.143]),c(2,M[S],M[D],[d*.176,1.273,-.026])}}h(4,[[.477,.707,.247],[.883,.707,.247],[.883,1.182,.247],[.477,1.182,.247]]);function y(d,x,w,M,z,S){const D=[-M/2,w-z/2,x],q=[M/2,w-z/2,x],P=[M/2,w+z/2,x],R=[-M/2,w+z/2,x];c(d,D,q,P),c(d,P,R,D),c(d,D,R,[-M/2,w,x-S*.106]),c(d,P,q,[M/2,w,x-S*.106])}y(5,-.634,.946,.262,.118,-1),y(6,.765,.613,.252,.098,1);const l=new wt;l.setAttribute("position",new Ye(u,3)),l.setAttribute("piece",new C0(g,1)),l.computeVertexNormals();const s=d=>new wn(new Float32Array(n*d),d).setUsage(Ft);l.setAttribute("trim",s(3));const f=new bt({glslVersion:b0,side:Bn,uniforms:e,vertexShader:`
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
   }`}),v=new B1(l,f,n);return v.name="Skyway · distant",v.count=0,v.frustumCulled=!1,v.instanceColor=s(3),v.instanceMatrix.setUsage(Ft),t.add(v),v}function xl(t){if(t.userData.monitor)return!1;const{x:e,y:n,z:u}=t.position;return n>=8?!0:!(t.matrixWorld.elements[9]>(n<3.2?0:.08)||u>-15&&u<15&&(e>-8&&e<14.1||e>20.1&&e<28.1||e>32&&e<42)||u>15&&u<23&&e>14&&e<20.1&&(n<3.2||u>17)||u>24&&e>28||u>23&&e>-8&&e<13.15&&(u<29||u>39))}function yl(){const t=$r(0,1),e=Math.ceil(Bo),n=Bo/e;for(const b of[-1,1]){const c=new Float32Array(e+1);for(let h=0;h<e;h++)c[h+1]=c[h]+n/Math.min(b>0?7.38:7.71,Xr((h+.5)*n,b));const i=c[e];let a=0;for(const h of t)if(h.dir===b){const r=(a+.5)/Yr;a++,h.clock=c,h.phase=i*(.51*h.s/Bo+.49*r)}}let u,g;return(b,c=0)=>{const i=Math.sqrt(1-.31*Math.max(0,Math.min(1,c)));u===void 0||b<u?g=b:g+=(b-u)*i,u=b;for(const a of t){const h=a.clock,r=h[e],m=((a.phase+g*a.dir)%r+r)%r;let p=0,o=e;for(;o-p>1;){const y=p+o>>1;h[y]<=m?p=y:o=y}const k=n/(h[o]-h[p]);a.speed=k*i,a.s=n*p+(m-h[p])*k}return t}}function wl(t,e,n,u){const g={},b={},c={},i=new Zt(0,0,0,"YXZ"),a=new He,h=Math.round(Bo/(2*Math.PI*.26))*2*Math.PI/Bo;let r,m;return(p,o,k,y)=>{var s;if(r&&(r.visible=!1,r.count=0),!k||!y||!xl(k))return;const l=(p==null?void 0:p.traffic)??(m??(m=yl()))(o,(s=e.rain)==null?void 0:s.value);for(const f of l){if(f.visible)continue;const{s:v,dir:d,style:x,speed:w}=f,M=.078*Math.sin(x*13.18)+.032*Math.sin(v*.32);if(u1(v,d*(_r+M),d,g),!L1(y,g.x,g.y+.82,g.z,null))continue;u1(v+d*.59,0,d,b),u1(v-d*.59,0,d,c);const z=Math.asin((b.y-c.y)/1.18),S=b.yaw-c.yaw,D=Math.atan2(Math.sin(S),Math.cos(S))/1.18,q=Math.atan(w*w*D/9.81);a.makeRotationFromEuler(i.set(z,g.yaw,q)).setPosition(g.x,g.y,g.z),r??(r=bl(t,e,n.length));const P=r.count++;r.setMatrixAt(P,a),r.setColorAt(P,n[x]);const R=f.kind==="delivery"?2:f.kind==="scooter"?1:0;r.geometry.attributes.trim.setXYZ(P,R*3+x%3,u(f,o),d*v*h)}r!=null&&r.count&&(r.visible=!0,r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=r.geometry.attributes.trim.needsUpdate=!0)}}const Ut=Math.PI,Nt=(...t)=>new pe(...t);function kl(t,e){const n=new bt({glslVersion:e.glslVersion,uniforms:e.uniforms,side:e.side,fragmentShader:e.fragmentShader});n.vertexShader=e.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const u=[];function g(j,B){u.push({g:B,mat:Nn[j],o:{},gain:1})}function b(j){const B=new Fe(n0({parts:u})[0][1],n);return j.add(B),u.length=0,B}const c=(j,B,_,O,$,Z,F,E=0)=>g(j,new kt($,Z,F).rotateX(E).translate(B,_,O)),i=(j,B,_,O,$,Z,F,E=0)=>g(j,new Bt(1,18,10).scale($,Z,F).rotateX(E).translate(B,_,O));function a(j,B,_,O,$=10){const Z=Nt(..._).sub(Nt(...B)),F=Nt(...B).lerp(Nt(..._),.5);g(j,new nt(O,O,Z.length(),$).applyQuaternion(new Kt().setFromUnitVectors(Nt(0,1,0),Z.normalize())).translate(...F.toArray()))}function h(j,B,_,O,$,Z,F=Ut*2){g(j,new Vn($,Z,9,36,F).rotateY(Ut/2).translate(B,_,O))}const r=new Fe(new t0(1.02,2.16).rotateX(-Ut/2),new bt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function m(j){const B=new Vt,_=new Vt,O=new Vt;B.name=j,_.name="frame",O.name="steer",t.add(B),B.add(_),_.add(O),O.position.z=-.59;const $=r.clone();return $.position.y=.012,B.add($),{root:B,frame:_,steer:O}}function p(j,B){const _=b(j.frame),O=_.clone();j.steer.add(O),_.position.set(0,B,.59),O.position.set(0,B,0),_.name="back",O.name="front",j.back=_,j.front=O}const o=Qr(),k=new zr({color:new Je(8,2.15,.022)}),y=new Bt(1,10,6).scale(.04,.026,.022);function l(j,B=!1){for(const _ of[!0,!1]){const O=new Fe(y,k);O.name=_?"turn.front":"turn.rear",O.visible=!1,_?(O.position.set(0,B?.88:.92,B?-.256:.007),j.steer.add(O),j.indicatorFront=O):(O.position.set(0,B?.669:.59,B?.833:.787),j.frame.add(O),j.indicatorRear=O)}return j}function s(j){const B=j?"paint":"red",_=j?"led":"brass",O=m(gs[j][2]),{frame:$,steer:Z}=O;h("rubber",0,0,0,.206,.054),h("metal",0,0,0,.154,.013);for(let F=0;F<36;F++){const E=F*Ut/18,X=Math.sin(E),Q=Math.cos(E);c("black",0,Q*.258,X*.258,.063,.006,.014,E),F%3===0&&a(j?"black":"metal",[0,0,0],[0,Q*.154,X*.154],j?.012:.006,6)}a("ash",[-.032,0,0],[.032,0,0],.087,18),a("brass",[-.072,0,0],[.072,0,0],.034);for(const F of[-1,1])h(_,F*.034,0,0,.155,.004);p(O,.26);for(const F of[-1,1])a("black",[F*.075,.27,0],[F*.075,.69,.104],.029),a("metal",[F*.075,.29,0],[F*.075,.425,.034],.031),a("black",[F*.075,.57,.07],[F*.075,.998,.142],.023),a("metal",[0,1,.142],[F*.32,1.01,.166],.017),a("rubber",[F*.202,1.01,.166],[F*.33,1.01,.166],.026),a("metal",[F*.193,1.03,.154],[F*.292,1.18,.074],.008),i("black",F*.29,1.18,.06,.073,.047,.026),i("metal",F*.29,1.18,.074,.064,.039,.017),i("black",F*.139,.92,.06,.048,.033,.054),i("mustard",F*.139,.92,.015,.04,.026,.023);h(B,0,.26,0,.298,.062,Ut*.924),i(B,0,.69,.122,.172,.304,.081,.23),i("black",0,.981,.089,.145,.114,.112),i(j?"led":"bulb",0,.986,.007,.101,j?.036:.077,.05),c("metal",0,1.038,.17,.152,.071,.07,-.49),c("led",0,1.052,.199,.128,.042,.007,-.49);for(let F=0;F<6;F++)c("black",-.049+F*.019,1.052,.204,.008,.019,.005,-.49);b(Z),c("black",0,.238,-.058,.394,.089,.653),c(B,0,.326,-.36,.28,.109,.31,.61),i(B,0,.509,.318,.227,.21,.478,-.074),i("black",0,.68,.295,.212,.091,.422,-.063),i("rubber",0,.703,.297,.199,.082,.411,-.064),i("alarm",0,.59,.751,.135,.046,.034),c("ivory",0,.449,.813,.162,.103,.015,-.24);for(let F=0;F<7;F++)c("black",-.066+.022*F,.448,.823,.012,.04,.008,-.24);for(const F of[-1,1]){i("black",F*.158,.59,.753,.05,.035,.038),i("mustard",F*.158,.59,.78,.04,.026,.022),a("metal",[F*.084,.26,.59],[F*.084,.32,.032],.032),a("metal",[F*.12,.26,.59],[F*.12,.627,.46],.021),a("rebar",[F*.18,.702,.584],[F*.18,.817,.856],.016);for(let E=0;E<8;E++)h("metal",F*.121,.338+E*.022,.57-E*.008,.026,.005),c("black",F*.213,.464,.209+E*.027,.009,.055,.013,-.4);a(_,[F*.219,.551,.115],[F*.219,.566,.451],.008),c("rubber",F*.192,.275,-.11,.088,.018,.267)}for(let F=0;F<5;F++)a("metal",[-.18,.759+F*.014,.76+F*.024],[.18,.759+F*.014,.76+F*.024],.009);if(j){c("midnight",0,.407,.043,.36,.24,.21);for(let F=0;F<4;F++)c("led",0,.421+F*.024,-.066,.096,.011,.007)}else{a("metal",[.148,.211,.185],[.148,.343,.807],.065,16),a("black",[.148,.343,.807],[.148,.352,.845],.044);for(let F=0;F<6;F++)c("metal",0,.317+.023*F,.06,.306,.013,.191)}return b($),l(O)}function f(){const j=m("Skyway · Xe đạp điện"),{frame:B,steer:_}=j;h("rubber",0,0,0,.294,.033),h("metal",0,0,0,.263,.012),a("midnight",[-.048,0,0],[.048,0,0],.074,20),a("metal",[-.079,0,0],[.079,0,0],.018),h("metal",-.058,0,0,.094,.009);for(let F=0;F<8;F++){const E=F*.25*Ut,X=Math.cos(E),Q=Math.sin(E);a("ash",[-.058,.063*X,.063*Q],[-.058,.092*X,.092*Q],.007,5),a("black",[-.068,.094*X,.094*Q],[-.065,.094*X,.094*Q],.004,5)}for(let F=0;F<32;F++){const E=F*Ut/16;c("black",F%2?.013:-.013,.322*Math.cos(E),.322*Math.sin(E),.018,.006,.012,E)}for(const F of[-1,1]){h("cream",F*.029,0,0,.28,.003),h("brass",F*.046,0,0,.064,.005);for(let E=0;E<12;E++){const X=(E*2+(F+1)/2)*Ut/12,Q=X+(E%2?-.44:.44);a("metal",[F*.033,.067*Math.cos(Q),.067*Math.sin(Q)],[0,.26*Math.cos(X),.26*Math.sin(X)],.0022,4)}c("mustard",0,F*.218,0,.014,.023,.068)}p(j,.327);for(const F of[-1,1]){a("mustard",[F*.064,.327,0],[F*.054,.71,.055],.017),a("metal",[F*.054,.71,.055],[0,.755,.074],.016),a("black",[0,.795,.078],[F*.099,.778,.002],.009,6),a("metal",[0,.985,.119],[F*.218,1.023,.166],.014),a("rubber",[F*.206,1.023,.166],[F*.334,1.023,.166],.021),a("brass",[F*.33,1.023,.166],[F*.338,1.023,.166],.022),a("metal",[F*.186,1.023,.159],[F*.278,1.008,.111],.006);const E=new Dn([[F*.195,1.018,.147],[F*.12,.972,.042],[F*.071,.823,.064],[F*.063,.454,.026]].map(X=>Nt(...X)));g("rubber",new h0(E,9,.004,4)),a("rebar",[F*.064,.327,0],[F*.086,.741,-.122],.007,6),i("black",F*.121,.88,-.238,.047,.034,.023),i("mustard",F*.121,.88,-.249,.04,.026,.022);for(const X of[-.245,.002])a("black",[F*.151,.742,X],[F*.151,.95,X],.007,6)}a("black",[0,.713,.055],[0,.986,.119],.022),c("midnight",-.058,.416,.025,.035,.052,.061,-.23),c("brass",-.079,.424,.026,.008,.029,.039,-.23),a("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const F of[-1,1]){for(let E=0;E<5;E++){const X=F*(.222+E*.022);a("black",[X,1.023,.166],[X+F*.005,1.023,.166],.022,8)}c("midnight",F*.203,1.028,.163,.042,.047,.049),c(F===1?"red":"green",F*.203,1.039,.189,.026,.014,.007)}h("paint",0,.327,0,.344,.013,Ut),c("paint",0,.74,-.121,.313,.022,.257);for(const F of[.78,.83,.88,.945])for(const E of[-1,1])c("metal",E*.151,F,-.121,.008,.008,.25),c(F===.945?"mustard":"metal",0,F,-.121+E*.124,.31,.009,.009);for(let F=-3;F<=3;F++){c("metal",F*.04,.843,-.245,.004,.205,.004);for(const E of[-1,1])c("metal",E*.151,.843,-.121+.031*F,.004,.205,.004)}a("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),a("led",[0,.765,-.265],[0,.765,-.271],.038,16),c("black",0,1.015,.111,.118,.074,.033,-.64),c("glass",0,1.026,.125,.108,.065,.005,-.64);for(let F=0;F<5;F++)c(F===4?"ash":"led",F*.019-.038,1.038,.124,.013,.019,.005,-.64);b(_),c("ember",.047,0,0,.094,.006,.006,-.64),j.gauge=b(_),j.gauge.name="Én · speed",j.gauge.position.set(-.047,1.012,.139),a("black",[0,0,0],[.074,0,.007],.007,8),a("metal",[.054,0,.005],[.081,0,.011],.008,8);const O=b(_);j.levers=[O,O.clone()],_.add(j.levers[1]),j.levers.forEach((F,E)=>{F.scale.x=E?1:-1,F.position.set((E?1:-1)*.271,1.009,.113)}),h("paint",0,.327,.59,.344,.013,Ut);for(const F of[-1,1]){a("midnight",[F*.064,.327,.59],[F*.051,.306,0],.016),a("paint",[F*.065,.327,.59],[F*.035,.713,.126],.013),a("metal",[F*.026,.669,.101],[F*.086,.704,.328],.009),a("metal",[F*.065,.327,.59],[F*.086,.704,.76],.008),a("metal",[F*.086,.704,.76],[F*.086,.704,.311],.009),a("black",[F*.047,.702,.751],[F*.047,.67,.809],.009,6),i("black",F*.121,.669,.805,.048,.035,.032),i("mustard",F*.121,.669,.826,.04,.026,.022),c("navy",F*.132,.561,.62,.122,.262,.311,-.112),c("mustard",F*.132,.657,.61,.131,.085,.318,-.112),a("rubber",[F*.133,.686,.44],[F*.133,.686,.78],.027),a("mustard",[F*.133,.686,.774],[F*.133,.686,.784],.019),c("midnight",F*.132,.46,.624,.126,.05,.314,-.112),c("ivory",F*.132,.491,.786,.09,.024,.006,-.112);for(const E of[.515,.694])c("black",F*.2,.62,E,.012,.155,.024,-.112),c("brass",F*.207,.572,E+.005,.006,.03,.032)}for(let F=0;F<6;F++)c("metal",0,.702,.324+F*.088,.19,.012,.022);c("black",0,.67,.808,.177,.052,.034),c("alarm",0,.671,.828,.132,.027,.008),a("metal",[0,.306,0],[0,.863,.151],.02),a("paint",[0,.306,0],[0,.724,.113],.032),a("metal",[-.088,.307,0],[.087,.307,0],.042,12),c("midnight",-.058,.403,.55,.035,.051,.057,.27),c("brass",-.079,.413,.552,.008,.027,.036,.27),a("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),g("rubber",new h0(new Dn([Nt(-.069,.411,.548),Nt(-.054,.53,.347),Nt(-.034,.723,.094),Nt(-.033,.796,-.46)]),12,.005,5)),g("red",new h0(new Dn([Nt(.041,.429,-.078),Nt(.035,.351,.078),Nt(.051,.353,.505),Nt(.06,.327,.59)]),12,.005,5)),a("mustard",[0,.69,.104],[0,.731,.115],.034),i("black",0,.849,.158,.083,.032,.1),i("rubber",0,.873,.186,.091,.025,.099),i("rubber",0,.875,.074,.045,.022,.102,-.054),a("paint",[0,.306,0],[0,.728,-.52],.048,12),a("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),a("paint",[0,.697,-.533],[0,.869,-.494],.037),a("cream",[0,.743,-.523],[0,.785,-.513],.038),a("midnight",[0,.485,.051],[0,.821,-.505],.019),c("black",0,.559,-.224,.121,.087,.378,.682),c("navy",0,.573,-.213,.124,.069,.326,.682),c("rust",0,.452,-.091,.132,.092,.031,.682),c("cream",0,.645,-.317,.124,.074,.032,.682),a("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),a("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),a("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),a("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),c("rubber",-.082,.322,.387,.024,.029,.05);for(const F of[-1,1]){c("metal",F*.063,.641,-.289,.008,.053,.022,.682);for(let E=0;E<4;E++)c("led",F*.064,.52+E*.012,-.15-E*.015,.005,.015,.009,.682)}h("black",.081,.327,.59,.043,.008);for(const F of[-1,1])a("rubber",[.081,.306+F*.097,0],[.081,.327+F*.043,.59],.005,6);b(B),c("alarm",0,0,0,.16,.043,.012),j.stop=b(B),j.stop.name="Én · brake lamp",j.stop.position.set(0,.669,.833),h("black",.081,0,0,.097,.009);for(let F=0;F<5;F++){const E=F*Ut*.4;a("metal",[.081,0,0],[.081,.097*Math.cos(E),.097*Math.sin(E)],.009,6)}a("metal",[-.117,0,0],[.117,0,0],.027);for(const F of[-1,1])a("black",[F*.102,0,0],[F*.102,F*.167,0],.012),a("metal",[F*.102,F*.167,0],[F*.148,F*.167,0],.009);j.crank=b(B),j.crank.name="crank",j.crank.position.y=.306,c("rubber",0,0,0,.092,.024,.074),c("mustard",0,0,.038,.062,.012,.004);const $=b(j.crank),Z=$.clone();return $.position.set(.148,.167,0),Z.position.set(-.148,-.167,0),j.crank.add(Z),j.pedals=[Z,$],l(j,!0)}function v(j){const B=j.root.clone();B.name="Skyway · Xe máy điện",t.add(B);const _=B.getObjectByName("frame");c("midnight",0,.863,.701,.371,.159,.264),c("mustard",0,.944,.701,.382,.036,.275),c("rubber",0,.921,.702,.38,.012,.273),c("metal",0,.905,.845,.061,.047,.009),c("alarm",0,.828,.835,.254,.018,.005);for(const O of[-1,1]){c("cream",O*.191,.864,.701,.008,.027,.216),i("mustard",O*.2,.504,.328,.031,.096,.232,-.06);for(const $ of[.267,.313])c("ivory",O*.231,.509,$,.004,.092,.022,.54);c("led",O*.231,.473,.41,.006,.013,.122)}return b(_),{root:B,frame:_,indicatorFront:B.getObjectByName("turn.front"),indicatorRear:B.getObjectByName("turn.rear"),steer:B.getObjectByName("steer"),back:B.getObjectByName("back"),front:B.getObjectByName("front")}}function d(){const j=new Vt;j.name="Skyway · carriage bank",t.add(j),c("black",0,-.091,0,1.17,.154,2.14),c("metal",0,-.012,0,2*M0.halfWidth-.006,.024,2*M0.halfLength-.006);for(const U of[-1,1]){c("mustard",U*.554,-.041,0,.084,.09,2.18),c("mustard",0,-.041,U*1.052,1.024,.09,.076),c("rubber",U*.332,.002,0,.279,.004,1.968),c("black",U*.114,.002,0,.017,.004,1.955),c("metal",U*.489,-.121,0,.145,.133,2.032);for(const Y of[-.82,0,.82])c("ember",U*.557,.006,Y,.03,.005,.251),c("ember",U*.5975,-.046,Y,.005,.021,.254);for(let Y=-5;Y<=5;Y++)c("ash",U*.332,.005,Y*.183,.235,.003,.021);for(const Y of[-.929,.929])a("brass",[U*.558,.003,Y],[U*.558,.008,Y],.018,6)}a("midnight",[0,-.244,0],[0,-.163,0],.312,12),a("brass",[0,-.249,0],[0,-.211,0],.269,12);const B=b(j),_=xi.map(U=>{const Y=U.id?B.clone():B;return Y.name="Skyway · berth "+U.number,U.id&&j.add(Y),Y.position.set(U.deckX,U.y-M0.drop,U.deckZ),Y.rotation.y=U.yaw,Y}),O=new Vt;j.add(O),O.visible=!1;const $=5;for(let U=0;U<$;U++){const Y=U/$,W=(U+1)/$,te=.194-.021*U;a(U?"metal":"midnight",[0,Y,0],[0,W,0],te,10),a("rust",[0,W-.008,0],[0,W-.002,0],te+.028,10),a("brass",[0,W-.002,0],[0,W,0],te+.024,10)}const Z=b(O);Z.name="Skyway · ram",a("metal",[0,0,0],[0,1,0],.098,8),a("mustard",[0,0,0],[0,.52,0],.135,8),a("black",[0,.44,0],[0,.471,0],.14,8);const F=b(O);F.name="Skyway · transfer arm";const E=Nt(0,1,0),X=Nt(0,0,0);for(const U of[-1,1]){for(const Y of[-.81,.81])a("black",[.54*U,0,Y],[.54*U,.394,Y],.028,7),a("metal",[.54*U,.388,Y],[.54*U,.793,Y],.018,7),a("mustard",[.54*U,.35,Y],[.54*U,.412,Y],.032,7);a("mustard",[.54*U,.793,-.83],[.54*U,.793,.83],.027,8),a("black",[.54*U,.793,-.368],[.54*U,.793,.368],.029,8),a("metal",[.54*U,.38,-.81],[.54*U,.38,.81],.016,6);for(const Y of[-.74,.74])c("ember",U*.54,.814,Y,.042,.019,.081)}const Q=b(O);Q.name="Skyway · interlocks";let J=null;function G(U){const Y=_[U.id];Y.position.set(U.deckX,U.y-M0.drop,U.deckZ),Y.rotation.y=U.yaw}return U=>{const Y=U!=null&&U.lift?U.station:null;if(J&&J!==Y&&G(J),O.visible=!!Y,J=Y,!Y)return;const W=_[Y.id],te=Zr(Y);W.position.set(U.x,U.y,U.z),W.rotation.y=U.yaw;const fe=Math.max(0,U.y-te);Z.visible=fe>.613,Z.position.set(Y.x,te,Y.z),Z.scale.y=Math.max(.001,fe-.61),F.visible=fe>.225,F.position.set(Y.x,U.y-.61,Y.z),X.set(U.x-Y.x,.401,U.z-Y.z),F.scale.y=X.length(),F.quaternion.setFromUnitVectors(E,X.normalize());const oe=Math.max(0,Math.min(1,fe/.54,(Y.y-M0.drop-U.y)/.54));Q.visible=oe>.012,Q.scale.y=Math.max(.001,oe*oe*(3-2*oe)),Q.position.copy(W.position),Q.rotation.y=U.yaw}}function x(j,B){var J,G;const{root:_,frame:O,steer:$,back:Z,front:F,crank:E,pedals:X}=j,Q=B.indicator??o(B,((J=e.uniforms.time)==null?void 0:J.value)??0);if(j.indicatorFront.visible=j.indicatorRear.visible=!!Q,j.indicatorFront.position.x=Q*(E?.121:.139),j.indicatorRear.position.x=Q*(E?.121:.158),_.visible=!0,_.position.set(B.x,B.y,B.z),_.rotation.set(B.grade||0,B.yaw,0,"YXZ"),O.rotation.z=B.lean,$.rotation.y=B.bar,Z.rotation.x=F.rotation.x=B.spin,E){E.rotation.x=B.crank,X[0].rotation.x=X[1].rotation.x=-B.crank;const U=P(B,((G=e.uniforms.time)==null?void 0:G.value)??0);j.gauge.scale.x=Math.max(.02,Math.min(1,B.speed/9)),j.levers[0].rotation.y=.4*U,j.levers[1].rotation.y=-.4*U,j.stop.visible=U>.2&&B.phase!=="mount"}}const w=gs.map((j,B)=>s(B));function M(j,B){function _(F,E,X=!1){const Q=u.length;E();for(let J=Q;J<u.length;J++)u[J].o.joint=4+F+(X?3:0)}function O(F){c("metal",0,.823,.655,F,.042,.36);for(const E of[-1,1])a("metal",[E*.133,.67,.68],[E*.175,.821,.763],.014,4)}function $(F,E,X,Q,J,G,U,Y=0){g(F,(B?new Bt(1,7,4):new Pr(1,0)).scale(J,G,U).rotateZ(Y).translate(E,X,Q))}function Z(F,E){if(c(F,0,E,.654,.516,.172,.342),c(F,0,E+.087,.654,.542,.026,.365),!!B){c("midnight",0,E+.008,.828,.471,.083,.007);for(let X=-4;X<=4;X++)c(F,.053*X,E+.008,.833,.022,.094,.007);for(const X of[-1,1])c("black",X*.259,E+.019,.654,.005,.045,.117)}}j==="motorbike"?(_(0,()=>{O(.521),a("tarp",[-.292,.938,.634],[.292,.938,.634],.105,B?10:6);for(const F of[-1,1])c("navy",F*.225,.644,.575,.149,.333,.359,-.067),c("mustard",F*.225,.739,.571,.165,.127,.362,-.067),c("chalk",F*.225,.595,.763,.109,.023,.008,-.067),a("black",[F*.162,.938,.634],[F*.19,.938,.634],.11,B?10:6),B&&(a("midnight",[F*.292,.938,.634],[F*.297,.938,.634],.065,8),c("rubber",F*.176,.876,.746,.026,.143,.012),c("brass",F*.176,.873,.755,.035,.028,.01),c("black",F*.225,.725,.761,.03,.167,.015,-.067),c("metal",F*.225,.699,.77,.041,.034,.01))}),_(1,()=>{O(.484),c("cardboard",0,.96,.653,.504,.231,.367),c("cardboard",.014,1.16,.644,.413,.168,.344),c("cream",0,.962,.839,.069,.222,.005),c("cream",.014,1.158,.819,.061,.16,.005),c("cream",.014,1.246,.644,.061,.005,.342);for(const F of[-1,1])if(a("red",[F*.211,.815,.846],[F*.143,1.248,.821],.01,4),c("red",F*.143,1.248,.644,.018,.012,.358),B){a("red",[F*.211,.815,.459],[F*.143,1.248,.465],.01,4),c("ivory",F*.253,.964,.632,.006,.089,.148);for(const E of[-1,1])c("black",F*.258,.965+E*.017,.624,.004,.012,.109)}})):j==="scooter"?(_(0,()=>{O(.534),Z("red",.93);for(const F of[-1,1])c("linen",F*.187,.935,.842,.018,.238,.012),$("plant",F*.114,1.089,.659,.145,.124,.165),$("leaves",F*.226,1.114,.661,.084,.186,.062,-F*.67);for(let F=0;F<(B?9:5);F++){const E=F*2.4,X=Math.cos(E)*(.09+.117*(F%2)),Q=.643+Math.sin(E)*.129,J=1.214+.051*Math.sin(E*.6)-.053*(F%2);$(F%3?"yellow":"orange",X,J,Q,.083,.074,.084),B&&a("green",[.83*X,1.032,Q],[X,J,Q],.009,4)}}),_(1,()=>{c("black",0,.641,-.692,.343,.015,.258),$("fabric",0,.749,-.705,.172,.128,.125),$("leaves",-.096,.841,-.728,.085,.126,.061,.35),$("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const F of[-1,1])a("metal",[F*.079,.598,-.528],[F*.146,.643,-.744],.009,4),c("brass",F*.169,.714,-.811,.01,.156,.011),c("brass",F*.169,.79,-.688,.01,.012,.259);if(c("brass",0,.79,-.814,.341,.016,.012),B){for(let F=-3;F<=3;F++)c("metal",F*.044,.714,-.811,.005,.152,.006);for(const F of[.684,.738])c("metal",0,F,-.814,.342,.007,.006)}},!0)):(_(0,()=>{O(.549);for(const F of[-1,1]){const E=F*.132;if(a("tarp",[E,.844,.668],[E,1.144,.668],.127,B?10:6),$("tarp",E,1.142,.668,.131,.097,.131),a("tarp",[E,1.211,.668],[E,1.27,.668],.046,6),a("ivory",[E,1.264,.668],[E,1.294,.668],.052,6),B){for(const X of[.875,1.086])a("bluePaint",[E,X,.668],[E,X+.018,.668],.131,10);c("black",F*.266,.988,.664,.013,.044,.238),c("metal",F*.265,.906,.775,.018,.191,.016)}}c("black",0,.988,.793,.54,.044,.017),c("cream",0,.99,.806,.123,.062,.01)}),_(1,()=>{O(.542),Z("green",.93),Z("green",1.116),c("tarp",0,1.232,.655,.548,.061,.369);for(const F of[-1,1])c("mustard",F*.156,1.04,.847,.019,.454,.012),c("mustard",F*.156,1.269,.654,.019,.011,.393),B&&c("metal",F*.156,1.113,.856,.033,.042,.011)}),_(2,()=>{O(.43),c("paint",0,.994,.694,.457,.309,.352),c("black",0,1.144,.694,.464,.018,.364),c("chalk",0,1.162,.694,.469,.024,.366),c("chalk",0,1.038,.874,.452,.051,.009);for(const F of[-1,1])c("chalk",.23*F,1.038,.694,.009,.051,.356),z(.164*F,.927,.874,.074,.043,.011),B&&(c("black",.147*F,.996,.881,.019,.311,.008),c("metal",.147*F,1.078,.887,.04,.042,.009),c("rubber",.147*F,1.176,.694,.019,.009,.37))}))}function z(...j){c("alarm",...j),u[u.length-1].o.stop=!0}function S(j,B){var ie;const _=j==="motorbike",O=B?10:6,$=(ne,me,ge,be,Te,qe,Ce,ze=0)=>g(ne,new Bt(1,O,B?6:4).scale(Te,qe,Ce).rotateX(ze).translate(me,ge,be)),Z=(ne,me,ge,be,Te,qe=Ut*2)=>g(ne,new Vn(be,Te,B?6:4,B?20:12,qe).rotateY(Ut/2).translate(0,me,ge)),F=ne=>{if(Z("rubber",.26,ne,.206,.054),B){Z("metal",.26,ne,.15,.013),c("mustard",0,.378,ne,.027,.036,.023);for(let me=0;me<6;me++){const ge=me*Ut/3;a("metal",[0,.26,ne],[0,.26+.15*Math.cos(ge),ne+.15*Math.sin(ge)],.012,4)}}a("black",[-.06,.26,ne],[.06,.26,ne],B?.085:.161,O),B&&a("brass",[-.086,.26,ne],[.086,.26,ne],.03,8)};F(.59);const E=u.length;F(-.59);const X=u.length;Z("paint",.26,-.59,.298,_?.021:.046,Ut);for(const ne of[-1,1])a(_?"brass":"metal",[ne*.079,.26,-.59],[ne*.065,.94,-.45],.024,6),a("rubber",[0,.991,-.448],[ne*.33,1.01,-.424],.022,6),B?(a("metal",[ne*.079,.26,-.59],[ne*.074,.448,-.55],.03,6),a("metal",[ne*.19,1.013,-.434],[ne*.297,1.163,-.52],.008,4),$("black",ne*.297,1.163,-.523,.066,.045,.021),$("metal",ne*.297,1.163,-.509,.059,.036,.012),a("black",[ne*.069,.921,-.485],[ne*.154,.919,-.53],.013,4),$("ember",ne*.161,.919,-.54,.033,.026,.036)):c("ember",ne*.145,.976,-.466,.055,.055,.045),u.at(-1).o.blink=!0;if(_)a("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),a("midnight",[0,.94,-.425],[0,.94,-.612],.116,O),a("metal",[0,.94,-.611],[0,.94,-.641],.119,B?16:10),a("bulb",[0,.94,-.642],[0,.94,-.65],.093,B?16:10),B&&c("black",0,.94,-.651,.19,.01,.005);else if($("paint",0,.684,-.472,.173,.312,.089,.243),$("paint",0,.956,-.517,.177,.104,.11),c("black",0,.944,-.602,.275,.095,.065),c("led",0,.95,-.638,.237,.048,.014),B){c("metal",0,.948,-.651,.024,.066,.014);for(const ne of[-1,1])c("chalk",ne*.066,.697,-.556,.028,.196,.012,.24)}const Q=u.length;$("rubber",0,.706,.311,.188,.079,.414,-.071),c("black",0,.633,.588,.319,.094,.29),c("alarm",0,.616,.748,.178,.046,.051),z(0,.658,.739,.287,.019,.026);for(const ne of[-1,1])a("metal",[ne*.084,.26,.59],[ne*.078,.326,.006],.032,6),a("black",[ne*.092,.26,.59],[ne*.118,.624,.408],.024,6),B?(a("metal",[ne*.094,.29,.575],[ne*.109,.513,.463],.032,6),c("rubber",ne*.198,.261,-.085,.095,.03,.137),$("ember",ne*.144,.613,.732,.033,.024,.036)):c("ember",ne*.132,.616,.735,.055,.042,.045),u.at(-1).o.blink=!0;if(_){$("paint",0,.684,-.197,.162,.139,.266,-.211),$("paint",0,.554,.264,.154,.134,.291,-.092),c("black",0,.431,-.066,.22,.224,.27),a("metal",[.13,.211,.171],[.13,.383,.801],.065,O);for(const ne of[-1,1])a("black",[ne*.073,.315,-.196],[ne*.063,.798,-.444],.023,6),a("black",[ne*.117,.292,-.162],[ne*.141,.651,.331],.021,6),B&&(a("metal",[ne*.107,.358,-.117],[ne*.197,.26,-.085],.016,5),a("chalk",[ne*.152,.711,-.289],[ne*.162,.693,-.191],.012,5),a("chalk",[ne*.162,.693,-.191],[ne*.14,.672,-.064],.012,5),a("metal",[ne*.149,.677,.45],[ne*.14,.788,.687],.011,5));if(B){a("metal",[0,.799,-.227],[0,.835,-.227],.041,10),a("black",[.13,.375,.779],[.13,.39,.817],.043,10),a("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),a("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let ne=0;ne<5;ne++)c("metal",0,.384+.027*ne,-.086,.272,.011,.249)}}else if(c("black",0,.238,-.058,.394,.083,.65),c("paint",0,.365,-.309,.265,.137,.345,.91),$("paint",0,.487,.278,.224,.207,.471,-.109),c("midnight",0,.41,.06,.339,.238,.202),B)for(const ne of[-1,1]){a("chalk",[ne*.218,.521,.19],[ne*.225,.509,.313],.012,5);for(let me=0;me<4;me++)c("black",ne*.22,.465,.263+me*.026,.009,.049,.009,-.47)}if(B){c("black",0,.552,.693,.111,.109,.031,-.21),c("ivory",0,.512,.721,.149,.096,.021,-.21);for(let ne=-2;ne<=2;ne++)c("black",.023*ne,.512,.731,.012,.039,.008,-.21)}M(j,B);let J=0,G=0;for(const{g:ne}of u)J+=ne.attributes.position.count,G+=((ie=ne.index)==null?void 0:ie.count)??ne.attributes.position.count;const U=new wt,Y=new Uint16Array(G),W=new fi(J*3,3),te=new v0(J*4,4,!0),fe=new C0(J*4,4),oe=new v0(J*4,4),ee=new Je,K=ne=>Math.round(Math.sqrt(ne)*255);let ce=0,re=0;for(let ne=0;ne<u.length;ne++){const{mat:me,g:ge,o:be}=u[ne],Te=me===Nn.paint?-2:me===Nn.chalk?-3:-1,qe=be.joint??(ne<E?1:ne<X?2:ne<Q?3:0),{position:Ce,normal:ze}=ge.attributes;ee.set("#"+me[1]);const at=K(ee.r),ct=K(ee.g),Ze=K(ee.b),ft=Math.round((me[2]||0)*100),Gt=be.blink?7:be.stop?6:me[3]||0;for(let pt=0;pt<Ce.count;pt++){const We=ce+pt;W.setXYZ(We,Ce.getX(pt),Ce.getY(pt),Ce.getZ(pt)),te.setXYZ(We,ze.getX(pt),ze.getY(pt),ze.getZ(pt)),fe.setXYZW(We,at,ct,Ze,me[0]),oe.setXYZW(We,Te,qe,ft,Gt)}if(ge.index)for(const pt of ge.index.array)Y[re++]=ce+pt;else for(let pt=0;pt<Ce.count;pt++)Y[re++]=ce+pt;ce+=Ce.count}return U.setAttribute("position",W),U.setAttribute("normal",te),U.setAttribute("tint",fe),U.setAttribute("params",oe),U.setIndex(new ot(Y,1)),u.length=0,U}const D=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5","733442","d7aa32","212931","408e95","bbe4ed","c11a14","c89966","dadeda","e1bfa7","1f293c","e47829","476662","7b1526","3e7093","c89521","40824c","93487f","c64411","acbfd5","3a4a61","e55451","efd6c1","178289","85443b","c4d08a","a52c23","ffc05c","407c6f","cf9761","f8e2a2","15667a","622b31"].map(j=>new Je("#"+j)),q=new WeakMap;function P(j,B){let _=q.get(j);_||(_={time:B,speed:j.speed,until:-1},q.set(j,_));const O=B-_.time;return O<0||O>.25?_.until=-1:O>0&&_.speed-j.speed>1.1*O&&(_.until=B+.21),_.time=B,_.speed=j.speed,j.speed<.16?1:Math.max(0,Math.min(1,(_.until-B)/.09))}function R(){const j=D.length,B=[Object.create(null),Object.create(null)],_=[],O=new bt({glslVersion:e.glslVersion,uniforms:e.uniforms,side:e.side,vertexShader:`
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
    }`});function $(G,U,Y){const W=new B1(U,Y,j);return W.name=G,W.count=0,W.visible=!1,W.instanceMatrix.setUsage(Ft),W.frustumCulled=!1,t.add(W),W}const Z=r.material.clone();Z.vertexShader=Z.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const F=$("Skyway · contacts",r.geometry,Z);function E(G,U){const Y=B[+U];if(Y[G.kind])return Y[G.kind];const W=G.kind+(U?".near":".far"),te=$("Skyway · "+W,S(G.kind,U),O),fe=oe=>new wn(new Float32Array(oe*j),oe).setUsage(Ft);return te.geometry.setAttribute("drive",fe(4)),te.geometry.setAttribute("blink",new wn(new Int8Array(j),1).setUsage(Ft)),te.geometry.setAttribute("payload",new wn(new Uint8Array(j),1).setUsage(Ft)),te.instanceColor=fe(3),_.push(te),Y[G.kind]=te,te}const X=new He,Q=new Zt(0,0,0,"YXZ");function J(G){G.visible=G.count>0,G.visible&&(G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0,G.geometry.attributes.drive.needsUpdate=!0,G.geometry.attributes.payload.needsUpdate=!0,G.geometry.attributes.blink.needsUpdate=!0))}return G=>{var Y;const U=((Y=e.uniforms.time)==null?void 0:Y.value)??0;F.count=0;for(const W of _)W.count=0;if(G){for(const W of G.traffic)if(W.visible){const te=(G.x-W.x)**2+(G.y-W.y)**2+(G.z-W.z)**2,fe=E(W,te<169),oe=fe.count++;X.makeRotationFromEuler(Q.set(W.grade,W.yaw,W.lean)).setPosition(W.x,W.y,W.z),fe.setMatrixAt(oe,X),fe.setColorAt(oe,D[W.style]),fe.geometry.attributes.drive.setXYZW(oe,Math.cos(W.spin),Math.sin(W.spin),Math.sin(W.bar),P(W,U)),fe.geometry.attributes.blink.setX(oe,o(W,U)),fe.geometry.attributes.payload.setX(oe,W.style%3),X.makeRotationFromEuler(Q.set(W.grade,W.yaw,0)).setPosition(W.x,W.y+.012,W.z),F.setMatrixAt(F.count++,X)}}J(F);for(const W of _)J(W)}}let I,V,L,A;const T=d(),N=gl(t,e.uniforms),C=wl(t,e.uniforms,D,P);function H(j,B,_){if((j==null?void 0:j.phase)==="dismount"){if((A==null?void 0:A.station)!==j.station){const{station:J,x:G,y:U,z:Y,yaw:W,dir:te,pedal:fe,spin:oe,crank:ee}=j;A={station:J,x:G,y:U,z:Y,yaw:W,dir:te,pedal:fe,spin:oe,crank:ee,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return A.time=_,A.ready=_+1,j}if(j||!B||!A||_<A.time)return A=null,j;const O=A.station,$=Math.cos(O.dockYaw),Z=Math.sin(O.dockYaw),F=B.x-O.x,E=B.z-O.z,X=Math.abs(F*$-E*Z),Q=Math.abs(F*Z+E*$);return A.y<B.y+1.8&&X<.35&&Q<1||(A.clock||_>=A.ready&&(X>M0.halfWidth+.25||Q>M0.halfLength+.25))&&(Kr(A,Math.min(.1,_-A.time)),!A.lift)?(A=null,null):(A.time=_,A)}return(j,B=0,_,O)=>{var E,X;const $=(E=j==null?void 0:j.bike)!=null&&E.sky?j.bike:null,Z=(X=j==null?void 0:j.fleet)==null?void 0:X.bikes;if(Z)for(let Q=0;Q<w.length;Q++)Z[Q]===$?w[Q].root.visible=!1:x(w[Q],Z[Q]);I&&(I.root.visible=!1),V&&(V.root.visible=!1);const F=H($,j==null?void 0:j.p,B);T(F),N($,_),$!=null&&$.traffic?(L??(L=R()))($):L==null||L(null),C($,B,_,O),F&&x(F.pedal?I??(I=f()):V??(V=v(w[1])),F)}}const jo=new pe;function cn(t,e,n,u,g,b){const c=2*Math.PI*g/4,i=Math.max(b-2*g,0),a=Math.PI/4;jo.copy(e),jo[u]=0,jo.normalize();const h=.5*c/(c+i),r=1-jo.angleTo(t)/a;return Math.sign(jo[n])===1?r*h:i/(c+i)+h+h*(1-r)}class co extends kt{constructor(e=1,n=1,u=1,g=2,b=.1){const c=g*2+1;if(b=Math.min(e/2,n/2,u/2,b),super(1,1,1,c,c,c),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:u,segments:g,radius:b},c===1)return;const i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;const a=new pe,h=new pe,r=new pe(e,n,u).divideScalar(2).subScalar(b),m=this.attributes.position.array,p=this.attributes.normal.array,o=this.attributes.uv.array,k=m.length/6,y=new pe,l=.5/c;for(let s=0,f=0;s<m.length;s+=3,f+=2)switch(a.fromArray(m,s),h.copy(a),h.x-=Math.sign(h.x)*l,h.y-=Math.sign(h.y)*l,h.z-=Math.sign(h.z)*l,h.normalize(),m[s+0]=r.x*Math.sign(a.x)+h.x*b,m[s+1]=r.y*Math.sign(a.y)+h.y*b,m[s+2]=r.z*Math.sign(a.z)+h.z*b,p[s+0]=h.x,p[s+1]=h.y,p[s+2]=h.z,Math.floor(s/k)){case 0:y.set(1,0,0),o[f+0]=cn(y,h,"z","y",b,u),o[f+1]=1-cn(y,h,"y","z",b,n);break;case 1:y.set(-1,0,0),o[f+0]=1-cn(y,h,"z","y",b,u),o[f+1]=1-cn(y,h,"y","z",b,n);break;case 2:y.set(0,1,0),o[f+0]=1-cn(y,h,"x","z",b,e),o[f+1]=cn(y,h,"z","x",b,u);break;case 3:y.set(0,-1,0),o[f+0]=1-cn(y,h,"x","z",b,e),o[f+1]=1-cn(y,h,"z","x",b,u);break;case 4:y.set(0,0,1),o[f+0]=1-cn(y,h,"x","y",b,e),o[f+1]=1-cn(y,h,"y","x",b,n);break;case 5:y.set(0,0,-1),o[f+0]=cn(y,h,"x","y",b,e),o[f+1]=1-cn(y,h,"y","x",b,n);break}}static fromJSON(e){return new co(e.width,e.height,e.depth,e.segments,e.radius)}}const q0=Math.PI,bn=2*q0,Ml=(...t)=>new pe(...t),zl=["Pelvis","Chest","Head","L thigh","L shin","L foot","R thigh","R shin","R foot","L arm","L forearm","L hand","R arm","R forearm","R hand"];function Fi(t=3209){return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function It(t,e,n){const u=[],g=[],b=[];for(let i=0;i<=e;i++)for(let a=0;a<=t;a++){const h=a/t,r=i/e,[m,p,o,k=h,y=r]=n(h,r);if(u.push(m,p,o),g.push(k,y),a&&i){const l=i*(t+1)+a;b.push(l-t-2,l-t-1,l,l-t-2,l,l-1)}}const c=new wt;return c.setAttribute("position",new Ye(u,3)),c.setAttribute("uv",new Ye(g,2)),c.setIndex(b),c.computeVertexNormals(),c}function R1(t,e){const n=Math.min(t.length-2,Math.floor(e*(t.length-1))),u=e*(t.length-1)-n;return Array.from({length:Math.max(t[n].length,t[n+1].length)},(g,b)=>e0.lerp(t[n][b]??0,t[n+1][b]??0,u))}function Ts(t,e){const u=document.createElement("canvas");u.width=u.height=512;const g=u.getContext("2d"),b=g.createImageData(512,512),c=Fi(t);for(let a=0;a<b.data.length;a+=4){const h=a/4%512,r=a/4/512|0,m=174+60*c()+14*Math.sin(h*1.57+r*.54)+10*Math.sin(r*1.57)-(h%32<1||r%32<1?16:0);b.data.set([m,m,m,255],a)}g.putImageData(b,0,0);for(let a=0;a<4500;a++){g.fillStyle=c()<.7?"rgba(22,19,17,.39)":"rgba(255,255,255,.63)";const h=c()*512,r=c()*512;if(g.fillRect(h,r,c()*1.3,1+c()*3),e&&a%28===0){g.fillStyle="rgba(20,31,36,.64)";for(let m=0;m<38;m++)g.fillRect(h+(c()-.5)*c()*25,r+(c()-.5)*c()*37,1+c()*3,c()*6)}}const i=new Xo(u);return i.wrapS=i.wrapT=Uo,i.anisotropy=4,i}function Pl(t){const e=Ts(201,!1),n=Ts(523,!0),u=(b,c,i,a=0,h=null,r={})=>new pi({name:b,color:c,roughness:i,metalness:a,map:h,side:Bn,...r}),g=(b,c,i=.59,a=e)=>u(b,c,i,0,a,{bumpMap:a,bumpScale:62e-5,roughnessMap:a});return{face:u("Lan · complexion",16777215,.67,0,t,{vertexColors:!0,bumpMap:e,bumpScale:13e-5}),glint:u("Corneal reflection",10862276,.23,0,null,{emissive:7702404}),neck:u("Throat",12090204,.78,0,null,{vertexColors:!0,bumpMap:e,bumpScale:12e-5}),skin:u("Skin",13077875,.71),nail:u("Nail bed",13735812,.48),lip:u("Lip seam",7486514,.65),hair:u("Black hair",1117969,.57),silk:u("Sheen",2169114,.49),strand:u("Flyaway",2167830,.54),coat:g("Petrol shell",3294539,.73),web:g("Harness",2631466,.68),cloth:g("Padded twill",4279124,.85),orange:g("Rescue orange",12931100,.78,n),rubber:u("Elastomer",1251613,.66),rim:u("Piping",5858920,.41,.2),alloy:u("Weathered titanium",8751238,.35,.68),body:u("Graphite",2699576,.35,.48),copper:u("Copper",13926726,.3,.65),tape:g("Reflective trim",11651506,.28),red:u("Cable",12793878,.42),lamp:u("Optical status",9240575,.19,0,null,{emissive:322559,emissiveIntensity:1.7}),glass:u("Black ceramic",528914,.18,.24)}}function Sl(t,e,n=!1){const u=new Vt;u.name="Lan Nguyen";const g=zl.map((s,f)=>{const v=new Vt;return v.name=s,v.userData.joint=f,u.add(v),v}),b=new Map,c=Fi(),i=e>0;let a,h;function r(s,f){a=s,h=f}function m(s,f,v=[0,0,0],d=[0,0,0]){f.rotateX(d[0]||0),f.rotateY(d[1]||0),f.rotateZ(d[2]||0),f.translate(...v);const x=[a,h,s].join("/");if(b.has(x)||b.set(x,[]),n&&!f.index){const w=f.attributes.position.count,M=w>65535?new Uint32Array(w):new Uint16Array(w);for(let z=0;z<w;z++)M[z]=z;f.setIndex(new ot(M,1))}b.get(x).push(!n&&f.index?f.toNonIndexed():f)}function p(s,f,v,d,x=i?22:12){m(s,new Bt(1,x,Math.max(6,x>>1)).scale(...v),f,d)}function o(s,f,v,d=0,x){const w=d?new co(...v,i?2:1,d):new kt(...v);m(s,w,f,x)}function k(s,f,v,d=i?6:4,x){const w=new Dn(f.map(M=>Ml(...M)));m(s,new h0(w,x??(f.length===2?1:(f.length-1)*(i?5:3)),v,d,!1))}function y(s,f,v=0,d=i?40:20,x=null){const w=(f.length-1)*(i?3:x?2:1);m(s,It(d,w,(M,z)=>{const[S,D,q,P=0,R=0]=R1(f,z),I=bn*M,V=v*(.64*Math.sin(.147*S+3*Math.cos(I)+.65*Math.sin(7*I))+.36*Math.sin(I*12+.065*S)),L=[R-(D+V)*Math.sin(I),S,P-(q+V)*Math.cos(I),2*M,z];return x&&x(L,S,I),L}))}function l(){for(const[s,f]of b){const[v,d,x]=s.split("/"),w=_o(f);if(w.scale(.001,.001,.001),x==="neck"){const z=w.attributes.position,S=[];for(let D=0;D<z.count;D++){const q=z.getY(D),P=Math.abs(z.getX(D)),R=1-.45*e0.smoothstep(q,.468,.529)-.1*e0.smoothstep(P,.056,.082);S.push(R,R,R)}w.setAttribute("color",new Ye(S,3))}const M=new Fe(w,t[x]);M.name=s,M.userData={part:v,finish:x},M.castShadow=!0,M.receiveShadow=!0,g[+d].add(M),f.forEach(z=>z.dispose())}return b.clear(),{root:u,bones:g,materials:t}}return{set:r,put:m,sphere:p,box:o,cable:k,loft:y,finish:l,r:c,high:i}}const{sin:Ae,cos:tt,PI:Oe,abs:Oo}=Math,mt=2*Oe,$1=(...t)=>new pe(...t),Xe=(t,e)=>Array.from({length:t},(n,u)=>e(u)),Al={steel:[10726578,.27,.83],nickel:[14013898,.2,.72],graphite:[3423810,.35,.56],lacquer:[1053720,.146,.34],glass:[1521206,.16,.31],black:[1054234,.63],rubber:[2237219,.72],patina:[4353385,.47,.55],gold:[14193477,.27,.77],copper:[12016172,.31,.76],ceramic:[14934745,.29,.09],milk:[15656919,.51],saffron:[15233316,.33,.18],signal:[14629404,.36],mint:[7401184,.24,.2,3538881],fire:[16761678,.3,.12,16736295],plum:[9983185,.29,.11],denim:[3294293,.76],band:[5534068,.8],rib:[1845552,.79],carbon:[4477526,.5,.31],chalk:[14078653,.79],rain:[2179141,.55],tape:[12833477,.34,.29],orange:[14962972,.6],strap:[3027765,.83]},jl=["Soft-Halo","Cassette","Ceramic","DANCO","Isolator","Forearm","Cuff","Tee","Storm"];function Tl(t){const e=new Vt,n=new Map,u=new Map;e.name=jl[t];let g=new He,b=e.name;function c(s,f,v,d){const x=g,w=b;g=g.clone().multiply(new He().makeRotationFromEuler(new Zt(...v)).setPosition(...f)),b=s,d(),g=x,b=w}function i(s,f,v=[0,0,0],d=[],x=[1,1,1]){const w=new He().makeRotationFromEuler(new Zt(...d)).scale($1(...x)).setPosition(...v);f.applyMatrix4(w.premultiply(g)),f.index||f.setIndex(Xe(f.attributes.position.count,z=>z));const M=b+"/"+s;n.has(M)||n.set(M,[]),n.get(M).push(f)}const a=(s,f,v,d=0,x)=>i(s,d?new co(...v,1,d):new kt(...v),f,x),h=(s,f,v,d)=>i(s,new Bt(1,20,14),f,d,v);function r(s,f,v,d,x=48,w=[0,0,0]){i(s,new nt(v,v,d,x).rotateX(Oe/2),f,w)}function m(s,f,v,d,x,w=mt){i(s,new Vn(v,d,9,Math.max(8,Math.ceil(72*w/mt)),w),f,x)}function p(s,f,v,d,x=!1){const w=new Dn(f.map(M=>$1(...M)));if(i(s,new h0(w,d??(f.length===2?1:f.length*4),v,8)),x)for(const M of[f[0],f.at(-1)])h(s,M,[v,v,v])}function o(s,f,v,d,x,w,M=0){const z=(x-w)*tt(M)*.5,S=(x-w)*Ae(M)*.5;p(s,[[f-z,v-S,d],[f+z,v+S,d]],w/2,1,!0)}function k(s,f,v,d=1.2){r("black",[s,f,v],d*1.19,d*.22,20),r("steel",[s,f,v+d*.155],d,d*.22,20),r("black",[s,f,v+d*.28],d*.52,d*.1,6)}const y={group:c,put:i,box:a,bulb:h,disc:r,ring:m,line:p,slit:o,bolt:k};[Ll,Il,Ls,Ls,Fl,Rl,ql,Is,Is][t](y,t);for(const[s,f]of n){const[v,d]=s.split("/"),x=_o(f);if(x.scale(.001,.001,.001),!u.has(d)){const[M,z,S=0,D=0]=Al[d];u.set(d,new pi({name:d,color:M,roughness:z,metalness:S,emissive:D,emissiveIntensity:D?1.4:1,side:Bn}))}const w=new Fe(x,u.get(d));w.name=s,w.userData.part=v,e.add(w),f.forEach(M=>M.dispose())}const l=new x0().setFromObject(e,!0).getCenter($1());for(const s of e.children)s.geometry.translate(-l.x,-l.y,-l.z);return e}function Ll({put:t,line:e,group:n,box:u,disc:g,bolt:b,slit:c}){const i=(h,r,m=0)=>[Ae(h)*(84+m),r+8*tt(h)-6*tt(2*h),tt(h)*(97+m)],a=[[-9,2],[-12,1],[-13,-1],[-12,-4],[-9,-6],[-4,-7],[5,-7],[10,-6],[12,-4],[13,-1],[12,1],[9,2],[-9,2]];t("band",It(128,12,(h,r)=>{const[m,p]=R1(a,r);return i(h*mt,m,p)}));for(const h of[-10,10])e("rib",Xe(85,r=>i(r*mt/84,h,2)),1.6,150);for(const h of[-1,1]){for(let r=0;r<60;r++)e("tape",[i(r*.047*h,8,2),i((r+.56)*.047*h,8,2)],.31);for(let r=0;r<7;r++){const m=h*(.25+r*.419);n("Liner",i(m,0,-8),[0,m,0],()=>{u("rib",[0,0,0],[21,18,6],3);for(const p of[-4,4])g("gold",[p,0,-3],2.86,1.2,24)})}n("Hinge",i(1.48*h,0,0),[0,h*1.48,0],()=>{u("graphite",[0,0,1],[38,28,10],4),u("nickel",[0,0,6],[32,23,5],2),u("black",[0,0,8],[22,18,4],2);for(const r of[-2,-1,0,1,2])u(r===-2?"mint":"steel",[r*3,0,10],[1.5,12,1])});for(const r of[-4,-1,2])e(r===-4?"patina":"gold",Xe(33,m=>i(h*(.18+1.13*m/32),r+2*Ae(m*.24),2.3)),.52,48)}e("black",[[91,-7,12],[104,-15,20],[112,-36,41],[95,-48,66],[62,-29,83],[48,-6,81]],2.15,67),e("saffron",[[91,-7,12],[103,-15,20],[109,-36,41],[94,-45,65],[61,-27,82],[48,-6,81]],.85,67),n("Buckle",[0,-14,-97],[0,Oe,0],()=>{u("black",[0,0,0],[38,26,9],4);for(const h of[-1,1])u("graphite",[h*10,0,5],[17,25,6],2);u("saffron",[0,0,8],[11,12,4],1.7)}),n("Receiver",[0,2,98],[],()=>{u("rib",[0,0,1],[58,31,8],4),u("ceramic",[0,0,6],[54,28,10],4.6),u("graphite",[0,0,11],[36,17,3],1.5),u("black",[0,0,12],[35,15,2],1),c("mint",-6,0,13,13,2);for(let h=0;h<4;h++)g("nickel",[4+h*2.4,0,13],.64,.38,12);for(const h of[-22,22])b(h,0,11)})}function Il({group:t,put:e,disc:n,ring:u,box:g,line:b,bolt:c,slit:i}){const a=(h,r,m,p=112)=>[p*tt(h),r+p*Ae(h),m];for(const h of[-10,10])b("steel",Xe(49,r=>a(r*Oe/48,66,h)),2.5,80);e("rubber",It(80,28,(h,r)=>a(.16+h*(Oe-.32),66,Ae(r*mt)*18,105+tt(r*mt)*8+Ae(h*117)*.45)));for(const h of[-16,16])b("copper",Xe(49,r=>a(.19+r*(Oe-.38)/48,66,h,107)),.98,64);for(const h of[-1,1])t(h===1?"Tape":"Monitor",[h*91,0,0],[0,h*Oe/2,0],()=>{e("rubber",It(152,32,(r,m)=>{const p=r*mt,o=m*mt,k=11+Ae(p*43+Ae(p*7))*.54;return[(32+tt(o)*k)*tt(p),(43+tt(o)*k)*Ae(p),-3+14*Ae(o)]})),g("rib",[0,0,6],[60,76,6],3);for(let r=-7;r<=7;r++)g("black",[0,r*4,2.92],[38-Oo(r)*2,1.2,.2]);g("graphite",[0,0,21],[86,108,29],13),g("black",[0,0,32],[79,101,18],9),g("saffron",[0,0,39],[76,97,12],6),g("rubber",[0,0,45],[66,86,4],2);for(const r of[-1,1]){for(const m of[-1,1])c(r*28,m*37,47,1.65);b("graphite",[[r*43,0,23],[r*45,28,23],[r*35,56,22],[r*16,64,22],[0,65,22]],4),n("steel",[r*42,0,24],7,4,32,[0,Oe/2,0])}g("graphite",[0,67,22],[34,21,12],3);for(let r=-2;r<3;r++)g("black",[r*5,67,28],[3,12,1]);if(h===1){g("graphite",[0,4,47.5],[61,51,3],1.5),g("glass",[0,9,49],[55,30,3],1.5);for(const r of[-13,13])n("black",[r,9,51],11.5,1.5),u("copper",[r,9,52],8,1.8),n("milk",[r,9,52],5,1,12),n("black",[r,9,52.6],2.6,1,6);i("gold",0,-2,51,32,1);for(let r=-2;r<=2;r++)g(r===1?"signal":"nickel",[r*9,-15,50],[7,7,4],1);for(let r=0;r<12;r++)g(r<4?"mint":"carbon",[r*3.6-20,-30,47.1],[2,3+r*.42,.4]);n("gold",[14,-55,21],4,8,16,[Oe/2,0,0]),b("black",[[14,-58,21],[22,-77,21],[50,-83,15],[65,-70,10]],2),b("saffron",Xe(157,r=>[60+5*tt(r*mt/12)+8*Ae(r*Oe/156),-70+r*.31,10+5*Ae(r*mt/12)]),1.58,240),b("black",[[65,-21.64,10],[60,-7,9],[51,-4,12],[38,-10,13]],2.15,38)}else{n("graphite",[0,0,47],31,3);for(let r=0;r<6;r++)u(r===5?"gold":"black",[0,0,49],8+r*4,1);n("saffron",[0,0,49],6,3);for(const r of[-35,35])i("steel",0,r,47,28,2)}})}function Ls({group:t,put:e,disc:n,ring:u,line:g,box:b,bolt:c,slit:i},a){const h=a===3,r=h?"lacquer":"ceramic",m=h?"steel":"gold",p=h?"fire":"mint";for(const[o,k,y,l]of[["graphite",15,-1.9,1.4],[m,15.4,-1.1,.6],["black",15.1,0,1.6],[r,15.1,1.25,1.2],["graphite",13.2,1.95,.42],[r,12.65,2.32,.66]])n(o,[0,0,y],k,l,96);u(r,[0,0,1.19],14.88,.72),u(m,[0,0,2.5],12.41,.25),n("ceramic",[0,0,-2.55],13.8,.25);for(const o of[4,6,8,10,12])u("gold",[0,0,-2.7],o,.18);for(let o=0;o<72;o++){const k=o*mt/72;b("steel",[15.07*Ae(k),15.07*tt(k),-.03],[.39,.24,1.21],0,[0,0,-k]),o%3===0&&n("gold",[11*Ae(k),11*tt(k),-2.75],.4,.24,12),o%18===0&&c(14*Ae(k+.17),14*tt(k+.17),1.93,.5)}for(let o=0;o<4;o++)u(o===1?p:m,[0,0,2.7],10.85,.165,[0,0,o*Oe/2+.14],Oe*.414);if(h){for(const[o,k]of[[.68,"nickel"],[.17,"fire"]])g(k,[[-3.6,-4.4,2.72],[-3.6,4.4,2.72]],o),g(k,[[-3.6,4.4,2.72],[.8,4.4,2.72],[4,2.65,2.72],[4.3,0,2.72],[4,-2.65,2.72],[.8,-4.4,2.72],[-3.6,-4.4,2.72]],o);for(const o of[-1,1])i("gold",.1,0,2.77,4.9,.5,o*.91);for(let o=0;o<15;o++)b(o<4?"fire":"steel",[o*.62-4.34,-7.4,2.68],[.31,o%5?.85:1.42,.11])}else{b("graphite",[0,7.94,2.69],[4.1,1.12,.4],.19),b("saffron",[.95,7.94,2.91],[1.8,1.12,.52],.18),n("patina",[0,0,2.65],6.9,.2),n("black",[0,0,2.79],5.9,.18);for(let o=0;o<7;o++)i(o===3?"mint":"ceramic",o*1.2-3.6,0,2.95,1.32+Ae(o*Oe/6)*5.8,.66,Oe/2);for(let o=0;o<4;o++)n("graphite",[o*1.1-1.65,-8.43,2.65],.24,.09,12)}for(const o of[-1,1])t(o===-1?"A":"B",[o*4.1,-13.25,-1.46],[],()=>{b("graphite",[0,0,0],[6.8,4.2,2.25],.68),b(m,[0,-1.6,.26],[5.8,2,1.7],.35);const k=(y,l,s=0)=>[y+(h?.58:2.1)*Ae(Oe*l)**2+l*(h?-1.2:1.7),-2.1-l*((h?10:13)+o*1.8),s-1.37*Ae(mt*l)+.6*l];e(h?"black":"copper",It(4,32,(y,l)=>k(5.3*(y-.5),l)));for(let y=-3;y<4;y++)g(m,Xe(17,l=>k(y*.65,l/16,.05)),.096,32),b("gold",k(y*.65,1,.09),[.41,1.7,.15])})}function Fl({box:t,group:e,disc:n,ring:u,slit:g,line:b,bolt:c}){t("black",[0,0,0],[76,111,25],11),t("steel",[0,0,-8],[71,108,15],7),t("carbon",[0,0,6],[70,106,18],8),t("graphite",[0,0,13],[64,101,9],4),t("rubber",[0,-5,17.5],[54,75,3],1.4),t("black",[0,26,19],[53,27,4],2),t("glass",[0,26,21],[48,21,2],1);for(let i=-7;i<8;i++)t(Oo(i)<2?"mint":"patina",[i*2.8,26,22.25],[1.6,1.5+11*Math.exp(-i*i*.11),.45]);for(let i=0;i<9;i++)t(i%2?"rubber":"graphite",[0,-41+4*i,19],[49,3.4,4],1,[.17,0,0]);t("black",[0,-1,20],[51,19,3],1.4),g("steel",0,-1,21,45,8),g("rubber",0,-1,22,40,5),t("plum",[9,-1,25],[21,14,9],3);for(let i=-2;i<3;i++)t("black",[9+i*2.7,-1,29.5],[1,9,1]);for(const i of[-1,1]){for(const a of[-1,1])c(26*i,45*a,17.6,2);for(let a=-6;a<7;a++)t("black",[i*36,5*a,3],[5,2.8,17],1);t("saffron",[i*31,-28,15],[5,22,5],2)}for(let i=0;i<8;i++)t(i<3?"fire":"black",[-17+4.5*i,45,18],[2.7,4,.8]);e("Dial",[19,57,0],[-Oe/2,0,0],()=>{n("black",[0,0,0],9,12),u("gold",[0,0,4],8.7,.95),n("graphite",[0,0,9],8,9);for(let i=0;i<26;i++)t("steel",[8*tt(i*mt/26),8*Ae(i*mt/26),9],[.8,.8,7]);g("fire",3.4,0,13.32,6,1.5)}),u("steel",[-22,56,0],7,1.7),b("copper",[[-24,58,0],[-36,66,-2],[-54,52,0],[-55,12,3],[-49,2,3],[-43,18,3],[-46,44,2],[-33,62,-2],[-22,57,0]],2.25,63,!0),t("plum",[-48,47,-1],[13,9,9],2,[0,0,-.35]),t("black",[0,0,-17],[31,92,5],2),t("steel",[0,5,-21],[26,84,6],2),t("rubber",[0,0,-24],[19,54,1])}function Rl({group:t,put:e,box:n,disc:u,ring:g,bulb:b,line:c,bolt:i,slit:a}){const h=(r,m,p,o)=>u(r,[0,m,0],p,o,48,[Oe/2,0,0]);for(const[r,m,p,o]of[["graphite",125,23,234],["steel",211,44,19],["black",233,49,30],["graphite",250,47,5],["gold",218,45,4],["graphite",18,34,22],["copper",3,31,10],["black",-7,32,11],["steel",-15,31,5]])h(r,m,p,o);for(let r=0;r<20;r++){const m=r*mt/20;n("rubber",[48*Ae(m),234,48*tt(m)],[9,26,6],2,[0,m,0]),u("black",[39*Ae(m),252.9,39*tt(m)],3,1,8,[Oe/2,0,0])}h("black",253,31,3),h("steel",255,24,2),h("rubber",257,21,2);for(const r of[-1,1]){const m=r===1?"saffron":"carbon";c("steel",[[r*26,29,0],[r*38,205,0]],8),c("graphite",[[r*34,138,0],[r*39,202,0]],11),c("gold",[[r*34,135,0],[r*34,141,0]],12);for(const o of[-1,1])c(o===1?"black":"signal",[[r*23,8,o*8],[r*40,63,o*9],[r*42,92,o*13],[r*41,150,o*25],[r*22,216,o*22]],3.5);for(let o=0;o<6;o++)n("black",[r*34,140+o*8,-4],[23,3,21],1.5);const p=(o,k,y=0)=>{const l=(.18+o*1.07)*r,s=42+k*150+Ae(o*Oe)*12+k*o*7,f=30+k*14+Ae(k*Oe)*5+y;return[Ae(l)*f,s,tt(l)*f]};e(m,It(24,22,p));for(const o of[0,1])c("steel",Xe(13,k=>p(o,k/12)),1.74);for(const o of[0,1])c("graphite",Xe(13,k=>p(k/12,o)),2);for(const o of[.07,.83,.89])c("black",Xe(13,k=>p(k/12,o,.6)),2);for(const o of[.15,.75])i(...p(.22,o,.2),2.3);c("steel",[[r*12,26,-24],[r*17,192,-32]],8),c(r===1?"saffron":"patina",[[r*12,26,-24],[r*15,121,-31]],10)}n("rubber",[0,114,29],[16,171,15],4,[-.079,0,0]);for(let r=0;r<20;r++)n(r<6?"mint":"steel",[0,50+r*6.5,32+r*.53],[11,2.5,3]);n("rubber",[0,-49,0],[77,76,37],16),n("carbon",[0,-51,12],[69,69,25],10),n("saffron",[2,-51,24],[53,51,6],3,[0,0,.08]);for(const r of[-1,1])for(const m of[-1,1])i(20*r,-51+m*18,27,2);u("graphite",[0,-50,27],14,3),g("gold",[0,-50,29],11,1.8);for(let r=-2;r<=2;r++)a(r===-2?"mint":"black",0,-50+r*2.9,29.6,14,1.6);for(let r=0;r<5;r++){const m=r===4,p=[.95,1,.91,.75,.88][r],o=(r-1.5)*.08;t("Digit "+(r+1),m?[-33,-33,-3]:[(r-1.5)*19.4,-86+3*Oo(r-1),2],[m?.19:.1,m?.56:o,m?-.87:o],()=>{function k(y){const l=[36,27,21][y]*p;y>2||t("Digit "+(r+1),[0,0,0],[y===0?.02:m?.37:.26+r*.053,0,m&&y?.25:0],()=>{const s=(m?20:17)-y*1.3;u("graphite",[0,0,0],s*.51,s,20,[0,Oe/2,0]);for(const f of[-1,1])u("gold",[f*s*.5,0,0],s*.29,1.1,12,[0,Oe/2,0]);n("black",[0,-l*.52,0],[s*.8,l-2,s*.83],5),n(y===2?"carbon":"ceramic",[0,-l*.52,3.8],[s*.94,l*.71,s*.6],4);for(const f of[-1,1])c("copper",[[f*3,1,8],[f*3,-l*.5,9],[f*3,-l,6]],.92);y<2?t("Digit "+(r+1),[0,-l,0],[],()=>k(y+1)):b("rubber",[0,-l,0],[s*.43,7,s*.44])})}k(0)})}}function ql({line:t,box:e,bulb:n,group:u,disc:g,ring:b}){const c=[[-2,15,0],[-6,18,0],[-12,16,-1],[-14,8,-2],[-11,-.8,-3],[-7,-10,-2],[-2,-14,0],[3,-15,2],[6,-11,3],[5,-7,3]];t("nickel",c,.86,108),t("gold",c.map(([i,a,h])=>[i,a,h+.65]),.31,108),u("Driver",[4.8,-6,3],[.17,0,-.32],()=>{n("ceramic",[0,0,0],[3.9,6,3.3]),g("graphite",[0,1,3.14],2.18,.58),b("gold",[0,1,3.39],2,.28);for(let i=-1;i<2;i++)for(let a=-1;a<2;a++)g("black",[i*.81,1+a*.82,3.44],.23,.08,8);g("mint",[0,-2,3.14],.42,.3)}),u("Counterweight",[-1.5,13.5,0],[.23,.15,.27],()=>{n("graphite",[0,-2,0],[2.52,4.2,2.37]),n("ceramic",[0,1,0],[2.91,4.6,2.76]),b("gold",[0,-2,0],2.37,.23,[Oe/2,0,0]);for(let i=-1;i<2;i++)e(i===0?"mint":"gold",[i*.94,1,2.68],[.39,2.6,.12])})}function Is({put:t,line:e,box:n,group:u,bolt:g},b){const c=b===8,i=c?"rain":"chalk",a=c?"strap":"band",h=[[0,214,125],[9,216,126],[58,207,126],[90,218,126],[153,189,108],[222,179,115],[271,174,119],[323,192,126],[382,202,136],[448,210,126],[486,217,114],[515,200,98],[538,155,84],[558,90,77],[564,76,68]],r=(p,o,k=0)=>{const[y,l,s]=R1(h,o),f=Ae(p*1.7+Ae(p*3))*19,v=c?1:.87,d=2.8*Ae(10*p+Ae(y*.03))*Ae(o*Oe)**2+1.7*Ae(18*p-.015*y)+3.3*Ae(y*.09+5*Ae(1.65*p))*Math.exp(-((o-.24)**2)*24),x=.85*Ae(28*p+y*.04);return[(l*v+k+d+x)*Ae(p),y+12*tt(2*p)*(1-o)-Math.max(0,tt(p))**6*o**8*(c?19:51),(s+k+d*1.25+x)*tt(p)+f*.42*Ae(Oe*o)]};t(i,It(140,84,(p,o)=>r((p-.5)*mt,o)));for(const p of[.007,.027,.043])e(a,Xe(97,o=>r(o*mt/96,p,1.4)),1.36,172);function m(p,o,k=0){const[y,l,s]=r(p,1),f=(c?9:5)*Ae(o*3.14)+k+o*(c?14:3);return[y+f*Ae(p),l+o*(c?74-29*tt(p):16),s+f*tt(p)]}t(c?"rain":"rib",It(128,10,(p,o)=>m(p*mt,o)));for(const p of[0,.91,1])e(c?p===.91?"orange":"strap":"rib",Xe(97,o=>m(o*mt/96,p,1.5)),2.1,140);for(const p of[-1,1]){for(const k of[0,Oe])e(a,Xe(31,y=>r(k+p*(1.54-.73*y/30),.55+.45*y/30,1)),1.66,73);e(a,Xe(42,k=>r(p*(1.52+.08*Ae(k*.19)),.01+.57*k/41,1.2)),2.54,72);const o=c?[[0,48,45],[19,47,44],[55,47,47],[60,58,56],[99,62,53],[178,67,58],[220,71,65],[256,64,62],[293,75,67],[365,81,75],[434,85,80],[480,95,77],[527,85,66],[555,61,50],[571,22,28],[575,0,0]]:[[0,76,58],[9,76,59],[48,83,64],[116,92,75],[143,82,70],[172,61,49],[194,31,26],[198,0,0]];u(p>0?"Left sleeve":"Right sleeve",[p*172,c?-29:319,0],[0,0,p*(c?.19:.38)],()=>{function k(l,s,f=0){const[v,d,x]=R1(o,s),w=p*(c?116:72),M=Ae(s*Oe)**2,z=3.5*Ae(v*.096+4*Ae(l)+2*tt(l*2))*M+1.33*Ae(9*l-v*.051);return[w+(d+f+z)*Ae(l),v,(x+f+z)*tt(l)-17*M]}const y=(l,s,f,v)=>t(l,It(64,Math.ceil((f-s)*56),(d,x)=>k(mt*d,s+(f-s)*x,v)));if(y("rib",0,.134,0),y(c?"rain":"denim",.134,.45,0),y(c?"tape":"band",.45,.501,0),c)y("orange",.501,.616,0),y("rib",.616,.678,0),y("orange",.678,1,0);else if(y("denim",.501,1,0),p===-1){t("strap",It(20,20,(l,s)=>k(-.35+.81*l,.57+.21*s,2.5)));for(let l=0;l<3;l++)e(l===0?"tape":"signal",Xe(8,s=>k(-.21+.5*s/7,.61+l*.047,4)),2,16)}for(const l of[.01,.12,.45,.501])e("strap",Xe(45,s=>k(s*mt/44,l,1.8)),1.68,84);for(const l of[.52,2.78])e("strap",Xe(32,s=>k(l*p,s*.84/31,2.1)),1.47,64)})}if(c){const p=Xe(57,l=>r(0,l/56,5)).concat(Xe(10,l=>m(0,(l+1)/10,5)));e("rib",p,10,130),e("steel",p.map(([l,s,f])=>[l,s,f+8]),2.7,110);for(const l of[-1,1]){e("strap",Xe(48,f=>r(l*.14,f/47,4)),3.1,83),e("tape",Xe(30,f=>r(l*(.153+f*.031),.737+.024*f/29,4)),4,64);const s=(f,v,d=7)=>r(l*(.23+.69*f),v*.183+.157+f*.036,d);t("strap",It(28,18,s)),t("rain",It(28,12,(f,v)=>s(f,.78+v*.26,12)));for(const f of[0,.8,1])e("strap",Xe(22,v=>s(v/21,f,14)),2.82,48);for(const f of[.18,.8])g(...s(f,.866,15),3.2);if(l===1){const f=s(.79,.14,9);n("rubber",f,[18,11,6],3);for(let v=0;v<3;v++)n("steel",[f[0]-5+v*5,f[1],f[2]+3],[1.3,5,1])}}const[o,k,y]=r(0,.775,14);n("steel",[o,k,y],[14,20,12],3),n("orange",[o,k-22,y+6],[12,42,8],3),e("strap",[r(-.35,.642,2),r(-.35,.635,21),r(-.37,.594,21),r(-.37,.588,2)],5),e("orange",Xe(13,l=>r(-.41+.07*l/12,.619,24)),1.7,18);for(let l=0;l<7;l++)e(l===0?"orange":"tape",Xe(19,s=>r(Oe+(s/18-.5)*1.25,.649-l*.016,3)),1.6,32)}for(const p of[!1,!0]){const o=p?Oe:.53,k=p?2.21:1,y=(l,s)=>r(o+k*l,.609+k*s,4);for(let l=-4;l<=4;l++){const s=Oo(l)>2?c?"orange":"signal":c?"tape":"denim",f=.0134*(5-Oo(l));e(s,Xe(10,v=>y(l*.043+(v/9-.5)*.047,f*(v/4.5-1))),2.22*k,17)}e(c?"tape":"rib",Xe(18,l=>y((l/17-.5)*.406,-.081)),1.9*k,35)}}function Nl(t,e){const n=[];function u(g,b,c,i,a,h=!1){const r=[],m=new pe(g,b,c),p=[];function o(q,P="17242a",R=.36,I=0,V=.38){p.push([q.attributes.position.count,-2-V]),q.rotateY(i),q.translate(g,b,c),r.push({g:q,mat:[I?10:R>.4?11:12,P,R,I],gain:1,o:{}})}const k=(q,P,R,I,V,L,A,T,N)=>o((Math.min(q,P,R)<.005?new kt(q,P,R):new co(q,P,R,1,Math.min(.004,q*.15,P*.15,R*.15))).translate(I,V,L),A,T,N),y=h?.224:a===3?.138:.3,l=h?.159:a===3?.13:.19,s=l*.5,f=(q,P,R,I,V,L,A=.73)=>o(new nt(I,I,V,24).translate(q,P,R),L,A),v=(q,P,R)=>o(new h0(new Dn(q.map(I=>new pe(...I))),24,P,7),R,.06,0,.59);a===4&&k(.17,1.02,.16,0,-.51,0,"657974",.71),k(y,.032,l,0,.016,0),k(y-.01,.002,l-.01,0,.033,0,"c29253",.77),k(y-.014,.006,l-.014,0,.037,0,"4a5961",.5),k(y*.76,.008,.002,0,.018,s,"060b11"),k(y*.69,.002,.002,0,.018,s+.001,"80fff9",0,2);for(const q of[-1,1])for(const P of[-1,1])f(q*(y/2-.016),.04,P*(s-.016),.0032,.0015,"b3bbc0"),f(q*(y/2-.016),.0409,P*(s-.016),.0016,4e-4,"151d21",0);for(let q=0;q<9;q++)k(.003,.001,.011,-y*.32+q*.005,.04,s-.022,"0a1016");for(let q=0;q<3;q++)k(.008,.004,.01,y*.21+q*.011,.041,s-.021,q?"151c21":"ff8236",.14,q?0:2);const d=s-.021;k(y*.21,.004,.006,0,.041,d,"cbf6ff",0,2);const x=n.length;e.uniforms.inspection.value[x].set(g+Math.sin(i)*d,b+.044,c+Math.cos(i)*d);const w=Tl(a),M=a===0?.134:a===5?.265:a===1?.197:a===3?.118:.109;if(a===3){f(0,.044,-.024,.029,.008,"0d1a1d"),f(0,.078,-.024,.005,.06,"c39058");for(const q of[-1,1])k(.003,.06,.004,q*.007,.077,-.024,"8899a1",.78);k(.017,.017,.025,0,.109,-.016,"202b2d")}else if(a===5||a===4)f(0,.043,0,a===5?.061:.033,.006,"131b20"),f(0,.049,0,a===5?.042:.024,.006,"a77843");else{const q=h?.17:.311,P=h?-.062:-.07;f(0,.044,P,.016,.008,"10161d"),f(0,(q+.044)/2,P,.007,q-.044,"a68056"),k(.017,.012,h?.036:.088,0,q,h?-.072:-.035,"233641",.47),k(.058,.011,.023,0,q+.009,h?-.077:0,"11191d")}for(const q of w.children){const P=q.geometry,R=q.material;a===3&&P.rotateX(-.22),a===0&&P.rotateX(.5),a===5&&P.rotateZ(Math.PI),P.translate(0,M,0),o(P,R.color.getHexString(),R.metalness,R.emissiveIntensity>1?2:0,R.roughness),R.dispose()}h&&v([[.106,.02,.026],[.119,.02,.027],[.122,.006,-.03],[.115,.004,-.091],[.094,.008,-.111],[.077,.006,-.19],[.079,.008,-.212]],.003,"eb7731");const[[,z]]=n0({parts:r});let S=0;for(const[q,P]of p){const R=S+q;for(;S<R;S++)z.attributes.params.setXY(S,-1.05-x*.08,P)}const D=new Fe(z,e);D.name="Display "+a,t.add(D),n.push([D,m])}return u(24.427,.771,6.224,.08,0,!0),u(26.912,1.284,21.12,-Math.PI/2,5),u(26.866,1.284,21.648,-2.12,1),u(41.305,1.023,30.942,Math.PI,4),u(24.887,1.102,41.075,Math.PI,3),g=>{for(const[b,c]of n)b.visible=c.distanceToSquared(g)<83}}const Dl=new pe(0,1,0),Bl=new pe(0,-.033,-.073);function Vl(t,e,n,u){return u.set(e*.269,t.pedal?1.023:1.01,.166).sub(Bl).applyAxisAngle(Dl,t.bar).addScaledVector(Cl,-.59).divide(n)}const Cl=new pe(0,0,1);function Fs(t,e,n,{ell:u,line:g}){const b="1a2127",c="303938",i="866744",a=(r,m,p,o,k,y,l)=>u(r,m*t,p,o,k,y,l,n,12,6);if(a(b,0,0,.004,.034,.03,.029),a(b,0,.005,-.034,.044,.022,.052),a(c,0,.008,-.065,.045,.014,.025),e){a(b,0,-.011,-.096,.042,.024,.018),a(b,0,-.035,-.106,.04,.023,.012),a(b,-.036,-.028,-.028,.015,.026,.022);return}const h=(r,m,p)=>{for(let o=0;o<m.length;o++){const k=m[o];o&&g(r,m[o-1],k,p,n,8),u(r,...k,p,p,p,n,8,4)}};for(let r=0;r<4;r++){const m=t*(-.031+.0205*r),p=.0105-4e-4*r,o=[];for(let k=0;k<=7;k++){const y=k*(.392-.014*r);o.push([m,-.033+.035*Math.cos(y),-.073-.035*Math.sin(y)])}h(b,o,p),a(c,m*t,.016,-.064,.009,.006,.015),a(i,m*t,.011,-.086,.006,.003,.003)}h(b,[[-.019*t,0,-.012],[-.035*t,-.018,-.031],[-.04*t,-.041,-.036],[-.037*t,-.059,-.048],[-.029*t,-.067,-.071]],.013)}const v1=new Set(["probe","check","array","letters","credit"]),en=(...t)=>new pe(...t),{sin:eo,cos:El}=Math,Rs=en(-.017,-.077,.069),Ba=en(-.078,-.104,-.119),ba=en(.056,-.066,-.08),Ul=en(-.04,.059,-.026),Va=[3.67,[-135,-143,-172],70,61,79];function Ol(){const t=E0(5,Va);t.stamp(-19,-77,69,22,22,22,0),t.segment([[-20,-78,66,19],[-12,-99,35,17],[13,-99,12,17]],0),t.stamp(20,-98,11,37,15,28,0),t.stamp(-22,-86,28,13,21,26,0),t.segment([[-23,-79,42,13],[-23,-65,21,12],[-22,-49,6,11],[-12,-39,-6,10],[3,-37,-19,9.5],[12,-31,-25,8.8]],0);for(let e=0;e<4;e++){const n=-6+18.8*e,u=9.6-.46*e,g=[-64,-68,-56,-38][e];t.segment([[n-5,-99,21,u+4],[n,-99,-5,u+2],[n+8,-97,g*.47,u],[n+17,-93,g*.8,u-.36],[n+25,-88,g,u-1.1]],0)}return t.mesh()}function Hl(){const t=E0(6,Va);return t.stamp(0,0,0,24,24,24,0),t.segment([[0,0,2,21],[-5,-5,-25,20],[-17,-15,-54,19]],0),t.stamp(-13,-18,-43,18,36,30,0),t.stamp(-26,-9,-32,17,20,23,0),t.segment([[-25,-9,-26,16],[-46,-20,-40,13],[-67,-28,-53,12],[-80,-38,-68,10],[-83,-55,-87,9]],0),t.segment([[-15,6,-38,13],[-26,5,-64,11],[-35,-10,-90,10],[-39,-26,-103,9],[-46,-42,-101,8.6],[-53,-55,-99,8]],0),t.segment([[-12,-8,-45,13],[-17,-14,-74,11],[-23,-32,-97,10],[-31,-53,-98,9.4],[-49,-67,-86,9],[-61,-72,-84,8]],0),t.segment([[-9,-25,-43,13],[-10,-34,-68,10],[-13,-51,-86,9],[-26,-65,-83,8],[-39,-69,-68,7.8],[-41,-63,-58,7]],0),t.segment([[-6,-42,-34,10],[-6,-50,-57,8],[-9,-65,-70,7.7],[-20,-76,-63,7.4],[-31,-73,-51,6.8]],0),t.mesh()}function qs(t=!1){const e=E0(t?14:7,Va);e.stamp(0,0,0,25,22,23,0),e.stamp(-17,-8,-40,34,18,35,0),t?e.segment([[-15,-6,-26,18],[-35,-25,-44,14],[-46,-53,-52,11],[-54,-74,-62,10],[-57,-76,-82,9]],0):e.segment([[-15,-6,-26,18],[-37,-16,-41,14],[-55,-29,-60,11],[-61,-42,-65,9]],0);for(let n=0;n<4;n++){const u=-47+n*18,g=9.9-n*.76;e.segment([[u+8,-9,-39,g+5],[u,-13,-67+n*3,g+1],[u-6,-23,-93+n*8,g],[u-11,-40+n*2,-110+n*12,g-.6],[u-15,t?-56-n*.71:-56+n*3,-118+n*15,g-1]],0)}return e.mesh()}function X1({j:t,job:e,far:n,skin:u,pos:g,point:b,idx:c,ell:i,box:a,line:h}){const r=e==="fibre",m=e==="probe",p=e==="credit",o=e==="letters";if(n)r&&!t?i(u,.031,-.02,-.049,.041,.045,.066,2):t?i(u,-.023,-.02,-.043,.041,.045,.061,2):i(u,.011,-.092,.007,.051,.023,.078,2);else{const k=r&&!t,{p:y,indices:l,shade:s}=k?qs(!0):t?p||o?qs(p):Hl():Ol(),f=g.length/3,v=new Je("#"+u);for(let d=0;d<s.length;d++)b((k?-1:1)*y[3*d],y[3*d+1],y[3*d+2],v,2,s[d]);if(k)for(let d=0;d<l.length;d+=3)c.push(f+l[d],f+l[d+2],f+l[d+1]);else for(const d of l)c.push(d+f);if(r&&!t)return;t?!p&&!o&&(i("be826b",-.09,-.051,-.082,.002,.009,.006,2,10,5),i("c79179",-.049,-.048,-.108,.0055,.007,.0022,2,10,4)):i("c18c78",.006,-.027,-.019,.006,.002,.007,2,10,4)}if(!(r&&!t)){if(t){if(o)return;if(p){a("cea765",-.068,-.066,-.102,.088,.003,.055,5),a("353c44",-.068,-.064,-.094,.085,.002,.009,4),a("86eac9",-.094,-.064,-.116,.011,.002,.009,6);return}const k=Ul,y=l=>k.clone().lerp(Ba,l).toArray();if(r){for(const l of[-1,1]){const s=y(.73),f=y(.88);s[0]+=.005*l,f[0]+=.004*l,h(l<0?"db8427":"232832",y(.11),s,.006,4,9),h("bbbab1",s,f,.003,5,8),h("e7d5a1",f,y(1),.0021,5,8)}i("8e8a7c",...y(.11),.007,.007,.007,5,8,3);return}h(m?"c38132":"36404c",y(0),y(.765),m?.0095:.008,4,12),h("273230",y(.33),y(.68),.0102,4,12),h("a9a398",y(.756),y(.845),.006,5,10),h("d9d3b9",y(.84),y(1),.0026,5,8),h(m?"ff7a25":"77d8f7",y(.21),y(.248),.0098,6,12),i("263338",...y(0),.009,.009,.009,4,9,4);return}if(!o){if(a("28323a",.107,-.065,-.039,.227,.029,.171,4),m){a("215d4e",.107,-.046,-.039,.199,.012,.145,4),a("16272d",.107,-.036,-.039,.073,.019,.073,4),a("a0adb3",.107,-.023,-.039,.054,.01,.054,5);for(let k=0;k<8;k++){for(const y of[-1,1])a("bf9258",.076+.009*k,-.038,-.039+.046*y,.006,.011,.019,5);a("c09150",.055+.015*k,-.04,.031,.008,.009,.014,5)}for(let k=0;k<3;k++)a("1c2432",.173,-.036,-.077+.038*k,.033,.012,.021,4);if(a("6dddc4",.031,-.035,-.083,.017,.009,.014,6),!n)for(let k=0;k<7;k++)a("968357",.04+.002*k,-.039,-.083+.012*k,.0012,.001,.058,5),a("26373b",.026,-.036,-.068+.013*k,.016,.009,.007,4)}else{a("16363a",.107,-.048,-.039,.203,.006,.139,4);for(let k=0;k<7;k++){const y=.064+.029*El(k*1.36);a(k%3===0?"e4a045":"6dddc4",.024+y*.5,-.043,.012-k*.017,y,.002,.006,6);const l=.014+.084*Math.abs(eo(k*.314));a(k<5?"6dddc4":"e4a045",.13+k*.009,-.043,.016-l*.5,.006,.002,l,6)}}if(!n)for(const k of[.003,.211])for(const y of[-.115,.037])i("807767",k,-.05,y,.003,.001,.003,5,8,3)}}}function Gl(t,e,n,u,g,b){const{job:c,c:i,lift:a,beat:h,move:r,active:m}=n,p=c==="probe",o=c==="letters",k=c==="credit",{upper:y,fore:l}=t.shape,s=t.boardFrame??(t.boardFrame=new He),f=t.toolFrame??(t.toolFrame=new He),v=.18+.114*a+.041*r;e||s.makeRotationFromEuler(new Zt(v,-.103+.071*r,.051-.054*h,"YXZ"));const d=en(-.135+.019*r,1.047+.055*a+.016*h,-.34-.016*r+.02*a),x=d.clone().sub(u);if(e){const w=i*(p?1.08:1.43),M=Math.floor(w),z=w-M,S=T=>{const N=Math.max(0,Math.min(1,T));return N*N*(3-2*N)},D=S((z-.29)/.58),q=T=>3.5+3.5*eo(T*1.9),P=q(M)+(q(M+1)-q(M))*D,R=eo(Math.PI*S((z-.16)/.84))**2,I=(1-m)*.063+m*R*.044,V=k?en(-.068,-.086,-.102):o?en(-.062,-.065,-.118):Ba,L=k?en(.143,-.033+I+.017*h,-.025):o?en(.123+.028*r,-.043+I,.016-.064*r):p?en(.076+P*.009,-.0315+I,.007):en(.054+P*.012,-.0405+I,.012-.017*(2+eo(M)+(eo(M+1)-eo(M))*D));f.makeRotationFromEuler(new Zt(k||o?.28:.417-.047*h,.45+.067*r,-.32+.085*h,"YXZ")),b.copy(L).applyMatrix4(s).sub(V.clone().applyMatrix4(f));const A=b.clone().sub(u);A.length()>y+l-.004&&b.copy(u).add(A.setLength(y+l-.004)),f.setPosition(b)}else{const w=y+l-.018;x.length()>w&&d.copy(u).add(x.setLength(w)),s.setPosition(d.sub(Rs.clone().applyMatrix4(s))),b.copy(Rs).applyMatrix4(s)}return g.copy(Dt(u,b,e?en(1.1,-.64,.54):en(-.32,-1,.19),y,l)),n.support??(n.support=[]),n.support[e]=e?f:s,0}const dn=(...t)=>new pe(...t),{cos:Ho,sin:Qn,min:qo,max:g1}=Math,Ri=[[28,9.05,1.51],[8.6,9.38,1.645],[-10.9,8.85,1.49],[-29,7.78,1.16]],qi=dn(.058,-.04,.065),No=dn(-.069,.148,.062);function Ni(){const t=E0(4),e=(...n)=>t.stamp(...n,0);e(58,-40,65,20,23,20),e(57,-26,49,21,28,24),e(55,-10,32,18,33,22),e(53,-3,16,15,38,25),e(51,.5,2,12.7,35,16),e(37,3,48,15,23,15),t.segment([[44,-9,51,15],[32,11,48,13.2],[16,21,49,11.6],[-1,26,48.7,10.4],[-14,29,46.7,10],[-26,30,40,9.7],[-36,29,31,9]],0);for(const[n,u,g]of Ri){const b=[[52,.83*n,20,u+2.8],[50,n,4,u+1.66]];for(let c=0;c<=6;c++){const i=c/6,a=g*i,h=u+.69-1.61*i,r=38+h+.39;b.push([Ho(a)*r,n-4*i*i,-Qn(a)*r,h])}t.segment(b,0)}return t.mesh()}const xa=(t,e)=>t.setX(t.x*e);function Wl({id:t,j:e,far:n,skin:u,form:g,add:b,ell:c,pos:i,idx:a,point:h}){const r=e?1:-1;if(n)c(u,.055*r,-.017,.04,.021,.043,.046,2),c(u,.046*r,0,-.009,.018,.04,.034,2),c(u,.018*r,-.006,-.041,.031,.035,.013,2);else{const{p:k,indices:y,shade:l}=Ni(),s=i.length/3,f=new Je("#"+u);for(let d=0,x=0;d<l.length;d++,x+=3){const w=k[x],M=k[x+1],z=k[x+2],S=qo(1,.6+g1(0,Math.hypot(w,z)-.038)*29),D=M+.004*qo(1,g1(0,-z/.046)**3),q=qo(Math.abs(D-.0182),Math.abs(D+.0012),Math.abs(D+.02)),P=1-.48*qo(1,g1(0,(.012-z)*70))*Math.exp(-((q/.00216)**2));h(r*w,M,z,f,2,S*P*l[d])}for(let d=0;d<y.length;d+=3)a.push(s+y[d],s+y[e?d+1:d+2],s+y[e?d+2:d+1]);const v=(d,x,w,M)=>{const z=new Bt(1,9,5).scale(.00132,M,.0062).rotateY(d*r);b("cb9076",z.translate(r*w*Ho(d),x,-w*Qn(d)),2)};for(const[d,x,w]of Ri)v(w-.045,.001*(d-3.8),.001*(36+2*x),55e-5*x);v(-2.357,.029,.0563,.0055)}const m=t===105?"e6d7b3":t===36?"514459":t===37?"913d3c":"2e7675",p=(k,y,l,s=!1)=>g(k,l.map(([f,v,d])=>[.001*f,.001*v,.001*v,0,0,d]),y,22,null,s);p(m,26,n?[[-68,33],[-45,38],[49,38],[65,42]]:[[-69,30],[-67,33],[-63,34],[-46,38,.92],[-38,38,.75],[38,38,.78],[44,38],[60,41],[65,41,.72]],!0),p("d4ab68",5,[[52,40],[54,41.6],[63,42.3],[65,41]]),p("203337",4,[[64,42],[68,42],[71,37],[72,36]],!0),n||(p("d3a972",5,[[-53,36.8],[-51,37.5],[-49,37.6]]),p("498383",26,[[71,29],[73,29],[73,27],[71,26]]),c("a87b47",-.01*r,.072,.01,.0076,.0037,.0076,5));const o=[dn(-.01,.071,.01),dn(-.015,.107,.014),dn(-.021,.122,.019),dn(-.034,.132,.032),No.clone()].map(k=>xa(k,r));b("e5c987",new h0(new Dn(o),n?4:13,.0038,n?5:9,!1),4),n||c("4d3427",r*No.x,No.y,No.z,.00312,.00312,.00312,4)}const Ns=t=>(t=qo(1,g1(0,t)),t*t*(3-2*t));function _l(t,e,n,u,g,b,c){if(b){const l=b.drinkActive??g;g=b.drinkActive=l+(g-l)*(1-Math.exp(-c*4.4))}const i=u==="date",a=i||t>=104,h=t===36?-1:1,r=a?(e/8.64+.5*(t%2))%1:(e*(.099+.004*(t%6))+t*.173)%1,m=(l,s)=>Ns((r-l)/(s-l)),p=(m(.024,.192)-m(.408,.613))*g,o=(m(.072,.244)-m(.374,.544))*g,k=(m(.19,.25)-m(.363,.414))*Ns((o-.84)/.16),y=.5+.5*Ho(n*1.91);return{job:u,c:n,active:g,move:y,cupArm:h===1?1:0,sipFocus:p,lift:o,seal:k,chat:a&&r>.61&&r<.94,lean:.03+.053*p,pitch:-.036-.166*p+.128*k,yaw:(i?h*(.33+.07*Qn(e*.92)):.155*Qn(n*.87))*(1-p)-h*.083*p,turn:(i?h*.19:.061*Qn(n*1.94))*(1-.8*p),smile:a?.43:.076}}const $l=dn(0,-1,0),Ln=dn(),Ds=dn(),i1=dn(),Y1=dn(),Bs=dn(),Z1=new Kt,Vs=new Kt,Xl=new Zt;function Yl({id:t,rig:e,shape:n,mat:u},g,b,{c,lift:i,seal:a,sipFocus:h}){const r=b?1:-1,m=b?12:9,p=e[m+2],o=u.uniforms.expression.value;o.x+=(.245-o.x)*a,o.y+=(1-o.y)*a*(.19+.08*Qn(4*c)),o.z*=1-.78*h,o.w-=(.56-.32*a)*h,u.uniforms.affect.value.x*=1-.83*a,p.makeRotationFromEuler(Xl.set(.036+.268*i+.024*Qn(2*c),r*(.36+.192*i+.054*Ho(c)),r*.05*i,"YXZ")),Ln.copy(No).multiplyScalar(-1),xa(Ln,r).applyMatrix4(p),Ds.set(0,.04,-.082).applyMatrix4(e[2]).add(Ln),Ln.set(r*(.112+.017*Ho(c)),.26+(t>=104?.064:0)+.015*Qn(c*1.28),-.347+.012*Qn(c)),Ln.add(i1.setFromMatrixPosition(e[0])).lerp(Ds,i),Ln.z-=.047*i*(1-i)*4,p.setPosition(Ln),xa(i1.copy(qi),r).applyMatrix4(p);const k=Dt(g,i1,Ln.set(r*.45,-1,.34),n.upper,n.fore);Y1.subVectors(k,g).normalize(),Bs.subVectors(i1,k).normalize(),Z1.setFromUnitVectors($l,Y1),e[m].makeRotationFromQuaternion(Z1).scale(Ln.set(1,n.upper/Ct.upper,1)).setPosition(g),Vs.setFromUnitVectors(Y1,Bs).multiply(Z1),e[m+1].makeRotationFromQuaternion(Vs).scale(Ln.set(1,n.fore/Ct.fore,1)).setPosition(k)}const Pt=(...t)=>new pe(...t),Cs=()=>new Kt,q1=Pt(0,1,0),Zl=Pt(1,0,0),Es=Pt(0,0,1),{sin:I0,cos:b1}=Math,K1=new Map;function Ca(t){if(K1.has(t))return K1.get(t);const e=[],n=[],u=[],g=(...r)=>n.push(r),b=(...r)=>u.push(r);if(t===8||t===9){e.push(-36,-21,67),g(...e,23,20,23),g(-24,-21,40,24,21,32),g(-4,-18,16,25,17,38),g(18,-15,4,21,14,38);for(let r=0;r<4;r++){const m=-25+19.4*r,p=[89,96,88,71][r],o=[9,9.2,8.6,7.5][r];b([10,-15,m+6,o+4],[29,-12,m,o+1.3],[p*.64,-10,m-5,o],[p*.87,-9,m-8,o-.28],[p,-8,m-10,o-1.14])}t===9?b([-33,-13,45,15],[-23,1,34,12],[-9,19,29,11],[8,22,22,10],[26,18,17,9]):b([-36,-17,41,15],[-25,3,30,13],[-14,19,22,11],[-10,37,16,10],[-9,50,10,9])}else if(t===10||t===11){const r=t===10,m=r?30:17,p=m+22;e.push(p,-22,m+41),g(...e,20,22,23),g(p,-8,m+20,20,30,25),g(m+16,-2,m,18,37,25),g(m+14,0,1,14,37,26);for(let o=0;o<4;o++){const k=29-o*19.5,y=[9.1,9.35,8.83,7.8][o];if(r)b([45,k*.84,7,y+4],[42,k,-20,y+2],[39,k,-36,y+1],[24,k-2,-49,y],[3,k-3,-50,y-.44],[-13+3*o,k-4,-49,y-1.2]);else{const l=[[32,k*.81,14,y+3]];for(let s=0;s<=7;s++){const f=s/7,v=f*(2.63-.033*o*o);l.push([(m+y+2-2.8*f)*b1(v),k-3*f,-(m+y+2-2.8*f)*I0(v),y+1-2*f])}b(...l)}}b([p-7,-10,m+24,15],[m-3,8,m+16,14],[0,19,m+12,11],[-m+6,24,m+10,10],[-m-8,28,m-3,9.2])}else if(t===12){e.push(-7,-77,24),g(...e,23,22,23),g(-3,-61,6,34,20,24),g(1,-52,-13,37,16,22),b([11,-64,28,16],[18,-37,39,13],[20,-15,46,10],[17,6,47,9]);for(let r=0;r<4;r++){const m=29-r*19,p=9.4-r*.39;b([m*.81,-52,-16,p+2],[m,-44,-35,p+1],[m,-26,-53,p],[m,-11,-56,p-.4],[m,2+r%2*7,-50,p-1.1])}}else{e.push(47,102,-24),g(...e,21,22,21),g(33,75,-28,29,31,20),g(16,46,-30,34,24,17),b([25,71,-18,16],[0,59,-15,13],[-21,44,-12,11],[-34,29,-10,9.2]);for(let r=0;r<4;r++){const m=-12+19*r,p=9.4-r*.41;b([m,46,-31,p+3],[m-8,28,-37,p+1],[m-13,10,-31-3*r,p],[m-14,3+2*r,-16-6*r,p-.33],[m-10,6+2*r,-8-5*r,p-1])}}const c=[...n,...u.flat()],i=[0,1,2].map(r=>Math.min(...c.map(m=>m[r]-m[3+(r===0||m.length===4?0:r)]))-14),a=i.map((r,m)=>Math.ceil((Math.max(...c.map(p=>p[m]+p[3+(m===0||p.length===4?0:m)]))+14-r)/4)),h={wrist:Pt(...e).multiplyScalar(.001),pads:n,digits:u,bounds:[4,i,...a]};return K1.set(t,h),h}const Q1=new Map;function Di(t,e,n){const u=(t==="kettle"&&e===34?"shaker":t)+n;if(Q1.has(u))return Q1.get(u);let g,b=Pt(),c=Cs(),i=Pt(1,1,1);if(t==="cargo"||t==="paper"){const m=t==="cargo";g=8,b=m?Pt(n?.318:.022,-.1475,-.049):Pt(n?.044:-.142,-.059,0),n&&(i.x=-1),m||(i.x*=.83,i.y=.85,i.z=.82)}else if(t==="scan"&&!n)g=9,b.set(.014,-.0725,-.028);else if((t==="scan"||t==="radio")&&n)g=10,b.set(-.026,-.066,0);else if(t==="kettle"&&e===34)g=4,b.set(-.045,n?-.034:-.125,0),i.set(n?1.18:-1.059,1,n?1.18:1.059);else if(t==="kettle"&&n)g=11,b.set(0,-.077,0),c.setFromAxisAngle(Zl,-Math.PI/2);else if(t==="sing"&&n)g=11,b.set(-.006,-.057,.012),c.setFromUnitVectors(q1,Pt(-.083,.148,.104).normalize()).multiply(Cs().setFromAxisAngle(q1,.31));else if(t==="bass")g=n?13:12;else return null;const a=new He().compose(b,c,i),h=(g===4?qi:Ca(g).wrist).clone().applyMatrix4(a),r={type:g,matrix:a,wrist:h};return Q1.set(u,r),r}function Kl(t){const e=Ca(t),n=E0(t,e.bounds);for(const u of e.pads)n.stamp(...u,0);for(const u of e.digits)n.segment(u,0);return n.mesh()}function Ql({id:t,job:e,j:n,far:u,skin:g,ell:b,pos:c,idx:i,point:a,add:h}){const r=Di(e,t,n);if(!r)return!1;const{type:m,matrix:p}=r,o=m===4?null:Ca(m);if(u){const w=(M,z,S,D,q,P)=>{const R=Pt(M,z,S).multiplyScalar(.001).applyMatrix4(p);b(g,R.x,R.y,R.z,.001*D,.001*q,.001*P,2,6,3)};if(o){for(const z of o.pads)w(...z);const M=o.digits[1].at(-2);w(...M.slice(0,3),m<=9?36:23,m<=9?13:28,m<=9?27:19)}else w(55,-12,39,22,35,35),w(49,0,0,14,40,28),w(19,0,-39,27,35,14);return!0}const k=o?Kl(m):Ni(),{p:y,indices:l,shade:s}=k,f=c.length/3,v=new Je("#"+g),d=Pt();for(let w=0;w<s.length;w++)d.fromArray(y,3*w).applyMatrix4(p),a(d.x,d.y,d.z,v,2,s[w]);const x=p.determinant()<0;for(let w=0;w<l.length;w+=3)i.push(f+l[w],f+l[w+(x?2:1)],f+l[w+(x?1:2)]);if(o)for(const w of o.digits){const[M,z,S,D]=w.at(-1),q=Pt(M,z,S),P=q.clone().sub(Pt(...w.at(-2))).normalize(),R=m<=9?z>0?q1.clone():q1.clone().negate():m===12?Es.clone().multiplyScalar(Math.sign(S)):m===13?Es.clone().negate():Pt(M,0,S).normalize(),I=R.addScaledVector(P,-R.dot(P)).normalize(),V=Pt().crossVectors(I,P),L=new He().makeBasis(V,I,P).setPosition(q.addScaledVector(I,D*.85).addScaledVector(P,-2).multiplyScalar(.001)),A=new Bt(1,8,4).scale(.005,.00164,.0064).applyMatrix4(L).applyMatrix4(p);if(x){const T=A.index.array;for(let N=0;N<T.length;N+=3)[T[N],T[N+1]]=[T[N+1],T[N]]}h("c69278",A,2)}return!0}function Jl(t,e,n,u,g){const{job:b,lift:c,beat:i,c:a,move:h}=n,r=t.id,m=Di(b,r,e);if(!m)return!1;const p=new He;if(b==="cargo")p.makeRotationY(.055*I0(a*1.9)).setPosition(-.17,1.153+.106*c+.012*i,-.322-.04*h);else if(b==="paper"){const o=t.mesh.scale.y;p.makeRotationY(.32*I0(a*1.34)).setPosition(.049+.031*I0(a),(.838+.087*c)/o,-.346-.043*h)}else if(b==="kettle"&&r===34){const o=I0(a*11)*c;p.makeRotationZ(.21+.39*c+.16*o).setPosition(.063-.072*c,1.241+.133*c+.044*o,-.406+.027*o)}else if(b==="kettle")p.makeRotationY(.37*b1(a*2.1)).multiply(new He().makeRotationX(-.16+.22*i)),p.setPosition(.059+.089*b1(a*2.1),1.195+.075*i,-.393+.045*I0(a*2.1));else if(b==="scan")e?p.makeRotationX(-.33-.76*c).setPosition(.171-.176*c,1.19+.104*c,-.309-.041*h):p.setPosition(-.118,1.104+.043*c,-.42);else if(b==="radio")p.makeRotationZ(.16*c).setPosition(Pt(.182,1.158,-.351).lerp(u.clone().add(Pt(.126,.048,-.246)),c));else if(b==="sing")p.setPosition(u.clone().add(Pt(.066,.017,-.216-.093*c)));else if(b==="bass"){const o=e?.046+.012*b1(a*3.1):-.374+.095*h;p.makeRotationZ(-.339).setPosition(o,.097-.352*o+(e?.008*I0(a*18):0),e?-.251:-.209),p.premultiply(t.rig[1])}return n.support??(n.support=[]),n.support[e]=p,g.copy(m.wrist).applyMatrix4(p),!0}function Ea({pos:t,idx:e,point:n,panel:u},g,b){const c={r:1,g:1,b:1},i=2*Math.PI/b;function a(r,m,p=0){const o=Math.floor(r),k=Math.floor(m),y=r-o,l=m-k,s=g+3*(b*k+(o%b+b)%b),f=g+3*(b*k+((o+1)%b+b)%b),v=s+3*b,d=f+3*b,x=w=>t[s+w]*(1-Math.max(y,l))+t[d+w]*Math.min(y,l)+t[f+w]*Math.max(0,y-l)+t[v+w]*Math.max(0,l-y);return[x(0)+p*Math.sin(r*i),x(1),x(2)-p*Math.cos(r*i)]}function h(r,m,p,o,k=!1){const y=u(r,1),l=t.length/3;for(let s=0;s<p.length;s++)for(let f=0;f<m.length;f++){const[v,d]=o(m[f],p[s],f,s);if(n(...v,c,y,d),!f||!s)continue;const x=l+s*m.length+f,w=x-1,M=x-m.length,z=M-1;k?e.push(z,x,w,x,z,M):e.push(z,w,x,x,M,z)}}return{cut:h,pin:a}}function e3(t,e,{coat:n,trim:u,fitted:g,neckline:b,far:c}){const{form:i,ribbon:a,ell:h}=t,r=(l,s,f)=>{b(l,s,f),l[1]-=Math.max(0,1-Math.abs(s)*3.8)*Math.max(f,0)*(g?.005:.012)};if(c){i(n,[[.459,.124,.083],[.483,.085,.076],[.488,.067,.06]],1,9,r,!1);return}i(n,[[.455,.121,.078,0,0,.48],[.461,.116,.08,0,0,.91],[.468,.102,.077],[.48,.088,.073],[.489,.08,.071,0,0,1.07],[.491,.077,.069],[.49,.063,.059,0,0,.66],[.483,.058,.057,0,0,.45]],1,32,r,!1);const{pin:m,cut:p}=Ea(t,e,32);g&&i(u,[[.4855,.0833,.072],[.4876,.0821,.0718]],1,32,r,!1);const o=Array.from({length:24},(l,s)=>s+2);p(n,[-.4,-.36,-.29,0,.29,.36,.39],o,(l,s,f)=>{const v=[15e-5,.002,.0032,.0039,.0034,.0027,35e-5][f];return[m(l,s,v),[.35,.74,1.34,1.18,1.09,.86,.31][f]]});for(const l of[-1,1])p(u,[.271,.303],o,(s,f)=>[m(l*s,f,.00382),g?.52:.24],l<0);for(const l of[4.6,9.3,12.85,15.15,17.3,19.52,22.8]){const[s,f,v]=m(.015,l,.0052);h("d5b68e",s,f,v,.0052,.0052,.0026,5,8,4),h("634635",s,f,v-.0025,.0013,64e-5,45e-5,4,5,3)}if(g){for(const l of[17.3,19.52,22.8])for(const s of[-1,1]){const f=(v,d)=>m(s*v,l+d,.00485-.004*Math.max(0,(v-.36)/.43));a(u,[f(.15,.02),f(.36,.074),f(.62,.072),f(.79,.023),f(.74,-.043),f(.58,-.057),f(.18,-.041)],[85e-5,.00115,.00108,.00125,.00107,.00114,81e-5],1)}return}const k=[[.32,22.96],[.72,22.26],[1.24,21.45],[1.76,20.61],[2.29,21.46],[2.98,22.6],[3.81,23.73],[4.9,24.54],[5.91,25.04],[6.95,25.35]];for(const l of[-1,1]){let s=function([f,v],d,x,w){const M=f+(.52+.722*x-f)*d,z=v+(26.71-.053*x-v)*d,S=m(l*M,z,w+.004*Math.sin(d*Math.PI));return S[1]+=.003*d+.004*d*d,S};p(n,k,[0,.016,.06,.21,.38,.56,.73,.86,1],(f,v,d,x)=>[s(f,v,d,x===0?1e-4:x===1?.0045:.0059),x===0?.26:x===1?.42:1.32+.21*Math.cos(v*Math.PI)],l<0),p(u,k,[.065,.095],(f,v,d)=>[s(f,v,d,.00655),.41],l<0)}const y=[1.12,1.21,1.55,2,2.5,3,3.53,3.95,4.124,4.2];p(n,y,[14.62,14.76,15,16,17,17.72,18,18.14,18.23],(l,s,f,v)=>{const d=Math.abs((l-2.66)/1.54),x=f===0||f===y.length-1,w=s+(v<2?.58*d*d:0),M=x||v===0?45e-5:.0038+.0029*(1-d*d)+(v>5?.002:0);return[m(l,w,M),x||!v?.35:v===1?1.32:v===5?.6:v>5?1.45:1.15]}),p(u,y.slice(1,-1),[18,18.115],(l,s)=>{const f=(l-2.66)/1.54;return[m(l,s,.00652+.0029*(1-f*f)),.5]})}function t3(t,{trouser:e,trim:n,side:u,far:g}){const{form:b,pos:c}=t;function i(l,s,f){const v=Math.max(0,f),d=Math.max(0,-u*s),x=Math.min(1,(.024-l[1])*13);x>0&&(l[0]+=x*s*(.019*v*v-.008*d*(1-v)),l[0]-=u*.005*x*v*v,l[1]+=x*.009*v**6)}const a=[[-.09,.061,.137,-.066,0,.48],[-.085,.064,.14,-.067,0,.71],[-.08,.065,.141,-.067,0,.87],[-.069,.065,.141,-.067],[-.065,.064,.14,-.067,0,.87]],h=[[-.066,.063,.139,-.066,0,.58],[-.056,.064,.138,-.066],[-.043,.063,.137,-.065,0,1.2],[-.034,.063,.132,-.062,0,1.35],[-.028,.061,.127,-.059,0,1.41],[-.024,.059,.121,-.055,0,.88],[-.02,.059,.116,-.05,0,1.24],[-.013,.058,.109,-.043,0,1.19],[-.002,.055,.102,-.034,0,1.18],[.012,.053,.094,-.026,0,1.26],[.021,.052,.087,-.019],[.029,.053,.081,-.013],[.034,.054,.078,-.01,0,.69],[.031,.051,.071,-.008,0,.5],[.043,.05,.062,-.003,0,.77],[.066,.052,.06]];if(g){b("b4a589",[a[0],a[2],a[4]],4,9,i),b(e,[h[0],h[2],h[5],h[8],h[12],h[15]],1,9,i);return}b("b4a589",a,4,20,i),b("493f37",[[-.083,.06495,.141,-.067],[-.081,.06528,.14145,-.067]],4,20,i,!1);const r=c.length;b(e,h,1,20,i);const{pin:m,cut:p}=Ea(t,r,20),o=[-4,-3,-2,-1,0,1,2,3,4];function k(l,s,f=0){const v=Math.abs(l)*.25,d=m(l,s-2.4*v*v,58e-5+f*v);return d[1]+=.00105-66e-5*v+f*(1-v),d}p(e,o,[6.37,6.52,6.69,6.87],(l,s,f,v)=>[k(l,s),[.35,1.8,1.55,.66][v]]),p(n,o,[6.525,6.708],(l,s)=>[k(l,s,7e-4),.37]);for(const l of[-1,1]){const s=[1.69,1.78,1.98,2.19,2.32,2.39],f=[7,8,9,10,11,12],v=(d,x,w)=>m(l*(d+(12-x)*.24),x,w);p(e,s,f,(d,x,w)=>{const M=v(d,x,.00165);return M[1]+=75e-5,[M,[.55,1.7,.57,.78,1.5,.5][w]]},l<0),p(n,[1.758,1.815],f,(d,x)=>[v(d,x,.00243),.26],l<0)}const y=Array.from({length:21},(l,s)=>s-10);p(e,y,[10.94,11.38,11.76],(l,s,f,v)=>[m(l,s,.001),[.66,1.52,1.13][v]]),p(n,y,[11.47,11.71],(l,s)=>[m(l,s,.00155),.35]),p(n,[9.68,10,10.32],[3,5,7,9,11],(l,s)=>[m(l,s,.0013),.43])}function n3(t,e,{coat:n,trim:u,trouser:g,pack:b,far:c}){const{ell:i,box:a}=t,h=c?9:32,{cut:r,pin:m}=Ea(t,e,h),p=(y,l,s)=>m(y*h/32,l,s),o=c?[7,12,16,20,23,25]:Array.from({length:24},(y,l)=>l+3);if(r(n,c?[-.26,.26]:[-.38,-.27,-.19,-.06,.07,.16,.26,.38],o,(y,l,s)=>{const f=c?.003:[.001,.004,.005,.005,.005,.006,.004,.001][s];return[p(y,l,f),c?.42:[.49,.63,.18,1.24,.5,.15,.85,.37][s]]}),!c){const[y,l,s]=p(0,19,.009);a("a08763",y,l,s,.011,.015,.009,5),a("342c26",y,l-.015,s-.004,.009,.028,.004,4,-.24);for(let f=0;f<17;f++){const v=p(.013,5+f*.8,.0057);a("766f66",...v,.004,.0017,.0018,5)}}for(const y of[-1,1]){const l=b?2.3:3.74,s=c?[0,.5,1]:[0,.024,.069,.24,.5,.75,.934,.977,1],f=(x,w,M)=>p(y*(.72+x*(l-.72)),w+.14*x,M);if(r(n,s,c?[14,17,18]:[13.78,13.91,14,15,16,17,17.81,17.94,18.02],(x,w)=>{const M=Math.min(1,x*19,(1-x)*19,(w-13.78)*6),z=.6+.4*Math.sin(x*Math.PI);return[f(x,w,.001+M*.012*z),.39+M*(.44+.11*z)]},y<0),!c)if(r(n,s,[17.14,17.18,17.33,17.91,18.49,18.81],(x,w,M)=>{const z=[.009,.018,.019,.016,.007,.001][M];return[f(x,w-.16*Math.sin(x*Math.PI),z),[.19,.47,1.37,1.01,.9,.62][M]]},y<0),i("74695c",...f(.5,17.39,.0193),.0046,.0045,.0024,5,8,4),y<0)r(u,s,[18.25,18.44],(x,w)=>[f(x,w,.0125),.74],!0);else for(let x=0;x<3;x++)r(u,[.1+x*.128,.177+x*.128],[18.17,18.51],(w,M)=>[f(w+.18*(M-18.17),M,.014),.86]);if(!b)continue;const v=c?[5,12,16,20,22,24]:Array.from({length:22},(x,w)=>w+3),d=x=>3.22+.031*(x-18)**2/2-.061*Math.max(0,15-x)+.39*Math.max(0,x-22);if(r(g,c?[-.67,.67]:[-.71,-.66,-.58,-.52,-.45,0,.45,.52,.58,.66,.71],v,(x,w,M)=>{const z=Math.abs(x);return[p((d(w)+x)*y,w,.014-.008*z),c?.4:[.11,.72,.23,.96,.38,.42,.38,.96,.23,.72,.11][M]]},y<0),!c){r(u,[-.42,.42],[20.48,20.68],(x,w)=>[p((d(w)+x)*y,w,.0155),.9],y<0);for(const[x,w]of[[11.3,.19],[12.04,.14],[12.89,.17]])r(u,[-.69,-.32,.32,.69],[x,x+w],(M,z)=>[p((d(z)+M)*y,z,.0157),.55],y<0)}}}const o0=(...t)=>new pe(...t),{sin:x1,cos:ya}=Math,o3=o0(.011,-.008,.072),wa=o0(0,-.268,0),ka=.75,Bi=[27.6,8.6,-10.3,-27.6];function a3(){const t=E0(2),e=(...u)=>t.stamp(...u,0),n=u=>t.segment(u,0);e(11,-8,72,21,26,20),e(12,-7,56,22,30,24),e(17,-4,39,21,35,22),e(24,-3,19,15.9,38,24),e(26,-1,6,12.6,34,16),e(-4,13,38,16,24,19),n([[2,4,52,15],[-11,21,33,12.7],[-21,33,22,11.5],[-24,40,6,10.6],[-20,43,-10,9.9],[-12,43,-19,9.1]]);for(const[u,g]of Bi.entries()){const b=[9.4,9.7,9.1,8.25][u],c=(1.5-u)*.78,i=u===3?2:0;n([[27,g*.82,21,b+2.8],[27,g,1,b+1.42],[22,g+c,-10,b+.97],[13,g+c,-19,b+.32],[1,g,-22,b],[-11,g-1,-19,b-.35],[-19,g-2,-11,b-.72],[-21+i*.24,g-3,1-i*3,b-1]])}return t.mesh()}function s3({far:t,skin:e,form:n,add:u,ell:g,pos:b,idx:c,point:i}){if(t)g(e,.012,-.007,.052,.024,.031,.041,2),g(e,.011,.001,.008,.031,.044,.039,2),g(e,-.012,.029,.004,.016,.019,.034,2);else{const{p:r,indices:m,shade:p}=a3(),o=b.length/3,k=new Je("#"+e);for(let l=0;l<p.length;l++){const s=3*l,f=r[s],v=r[s+1],d=r[s+2],x=Math.min(1,.63+Math.max(0,Math.hypot(f,d)-.012)*28),w=Math.min(1,Math.max(0,(.024-d)*54)),M=v-.112*d,z=Math.min(Math.abs(M-.0181),Math.abs(M+85e-5),Math.abs(M+.019)),S=1-.49*w*Math.exp(-((z/.00214)**2));i(f,v,d,k,2,p[l]*x*S)}for(const l of m)c.push(o+l);const y=(l,s,f,v,d,x=1)=>{const w=new Bt(1,10,6).scale(.00142,d,.0067*x).rotateY(v).translate(l,s,f);u("cb927c",w,2)};for(const[l,s]of Bi.entries())y(l===3?-.0266:-.0281,(s-3)*.001,l===3?-.007:-.002,l===3?-.29:-.085,l===3?.0041:.0049);y(-.0192,.043,-.0231,-.83,.0058,1.11)}const a=(r,m,p,o=14)=>n(r,p.map(([k,y,l=0,s=1])=>[k*.001,y*.001,y*.001,l*.001,0,s]),m,o,null,!1);a("6d3721",1,[[-68,10,0,.72],[-65,14],[-62,15],[-56,15],[-52,14],[-42,12.5,0,.79],[48,12.5,0,.63],[55,14],[66,15],[71,13.5],[74,8],[75,0]],18),a("c89c55",5,[[-72,7],[-69,12],[-66,14],[-64,14],[-63,13]]),a("473a2d",4,[[-61,15.4],[-59,15.4]]),a("b4834a",5,[[59,14.7],[61,14.9]]),a("81949d",5,[[-244,6,29,.69],[-240,9,27,.79],[-234,8,19],[-226,7,9],[-216,6.3,2],[-201,5.7],[-136,5.7],[-77,7.7,0,.77],[-72,8.3,0,.62],[-68,9.1,0,.44]],12);const h=(r,m,p)=>{const o=new Ia(m.map(([k,y])=>new ao(.001*k,.001*y)),t?10:22);u(r,o.rotateX(-ka).translate(...wa),p)};if(h("b8bebb",[[0,-37],[13,-36],[26,-30],[35,-21],[41,-11],[42,-2],[43,0],[42,2],[40,1],[38,-9],[33,-19],[21,-29],[0,-34]],5),h("9b4922",[[40,-5.6],[35,-5],[13,-4.7],[0,-4.7]],4),!t)for(let r=0;r<5;r++){const m=r*2.4,p=new Bt(1,7,4).scale(.0042,.0019,.0071).rotateY(m+.64).translate(.02*x1(m),-.0046,.02*ya(m));u(["608835","ca6128","99af47","8a2420","dfbe79"][r],p.rotateX(-ka).translate(...wa),4)}}const i3=o0(0,1,0),r3=o0(0,-1,0),J1=o0(),ea=o0(),ta=o0(),Us=o0(),To=o0(),na=new Kt,Os=new Kt,c3=new Zt;function l3({mesh:t,rig:e,shape:n,attention:u},g,b){const c=b*1.917+.18*x1(2.42*b),i=(.5+.5*ya(c/3))**9,a=(1-i)**6,h=(.24+.76*a)*(1-.57*u),r=h*ya(c),m=h*x1(c);J1.set(h1[0]+.031*a-.035*m,h1[1]-.022-.004*x1(2*c)+.066*i,h1[2]-.029*a+.044*r),J1.sub(t.position).applyAxisAngle(i3,-t.rotation.y).divide(t.scale);const p=e[14];p.makeRotationFromEuler(c3.set(ka+.041*m,.713-.086*r-.048*i,0,"YXZ")),To.copy(wa).applyMatrix4(p),p.setPosition(J1.sub(To)),ea.copy(o3).applyMatrix4(p);const o=Dt(g,ea,To.set(.74,-1,.81),n.upper,n.fore);ta.subVectors(o,g).normalize(),Us.subVectors(ea,o).normalize(),na.setFromUnitVectors(r3,ta),e[12].makeRotationFromQuaternion(na).scale(To.set(1,n.upper/Ct.upper,1)).setPosition(g),Os.setFromUnitVectors(ta,Us).multiply(na),e[13].makeRotationFromQuaternion(Os).scale(To.set(1,n.fore/Ct.fore,1)).setPosition(o)}const Go=new pe(0,1,0),Vi=t=>Math.min(1,Math.max(0,t)),to=t=>(t=Vi(t),t*t*(3-2*t)),F0=t=>new pe().setFromMatrixPosition(t),Ua=t=>t===9?-1:1,l0=.033,f3=.39,Ma=(t,e,n)=>Da(t.d,e,to(t.start+(2*t.target-1)*n/t.d.seconds));function p3(t,e,n){const{d:u,x:g}=e,b=Math.sign(g-u.x);return new pe(u.x+b*(N0.depth+N0.radius),u.y+N0.height+.084,u.z+n).sub(t.position).applyAxisAngle(Go,-t.rotation.y).divide(t.scale)}function za(t,e,n,u,g,b){const c=Ua(n),i=p3(t,e,u),a=new pe(Math.sign(e.x-e.d.x),0,0).applyAxisAngle(Go,-t.rotation.y),h=b.clone().sub(i);h.y*=.35,h.normalize().lerp(a,.32).normalize();const r=Go.clone().cross(h).normalize(),m=new He().makeBasis(r,h,r.clone().cross(h)),p=new Kt().setFromRotationMatrix(m),o=new pe(-c*(.01824+.024*g),-.15+.036*g,-.01632).applyQuaternion(p),k=new pe(.02016*c,.02063,.00288).normalize().applyQuaternion(p),y=a.clone().addScaledVector(k,-a.dot(k));return o.addScaledVector(y,-.0094/Math.max(.26,y.length())),{wrist:i.sub(o),rotation:p}}function d3(t,e,n){const{d:u}=e,{mesh:g,rig:b,shape:c}=t,i=new pe(Math.sign(e.x-u.x),0,0).applyAxisAngle(Go,-g.rotation.y);if(i.z<.16)return null;let a=1/0,h=null;for(const r of u.court?[-1,1]:[1])for(let m=0;m<=22;m++){const p=.26+m*.018,o=Ma(e,r,p);if(!(Math.abs(o)>u.w*.5-.085))for(const k of[9,12]){const y=F0(b[k]),{wrist:l}=za(g,e,k,o,.35,y),s=l.sub(y),f=s.length();if(s.z>.01||f>c.upper+c.fore+.14||f<.18)continue;const v=Math.abs(s.x)*.72+Math.abs(f-.464)+.48*Math.abs(p-.374)+Math.max(0,-Ua(k)*s.x-.154)+(!n&&e.target?4.8*(1-i.z)*(p-.26)+Math.max(0,.486+s.z)*2:0);v>=a||[-l0,l0].some(d=>{const x=Ma(e,r,p+d);if(Math.abs(x)>u.w*.5-.067)return!0;const{wrist:w}=za(g,e,k,x,.35,y);return w.distanceTo(y)>c.upper+c.fore+.125})||(a=v,h={index:k,leaf:r,t:p,third:n})}}return h}function u3(t,e,n,u){const g=e.doors.reach,{mesh:b,rig:c,shape:i,mat:a}=t;if(g.plan===void 0&&(g.plan=g.cancel==null?d3(t,g,n):null),!g.plan||n!==g.plan.third)return;const{index:h,leaf:r,t:m}=g.plan,p=Ua(h),o=g.age,k=o-m,y=to(o/(m-l0)),l=to((k-l0)/f3),s=g.cancel==null?1:1-to((o-g.cancel)/.18),f=y*(1-l)*s;if(!f)return;const v=Math.min(.065,Math.abs(k)),d=v-Math.max(0,v-l0)**2/(2*(.065-l0)),x=Math.abs(k)<l0?Da(g.d,r):Ma(g,r,m+Math.sign(k)*d),w=za(b,g,h,x,.35,F0(c[h])),M=F0(c[1]),z=w.wrist.clone().sub(F0(c[h])),S=i.upper+i.fore-8e-4,D=Vi((z.length()-S+.03)/.16)*.408;z.y=0;const q=Go.clone().cross(z.normalize()),P=new He().makeRotationAxis(q,f*D);P.setPosition(M.clone().sub(M.clone().applyMatrix4(P)));for(const B of[1,2,9,10,11,12,13,14])c[B].premultiply(P);const R=F0(c[h]),I=F0(c[h+2]),V=F0(c[h+1]),L=I.lerp(w.wrist,f);L.sub(R).clampLength(Math.abs(i.upper-i.fore)+.002,S).add(R);const A=V.sub(R).normalize().lerp(new pe(p*.83,-1,.34),f),T=Dt(R,L,A,i.upper,i.fore);u(c[h],R,T,Ct.upper),u(c[h+1],T,L,Ct.fore);const N=c[h+2],C=new Kt().setFromRotationMatrix(N).slerp(w.rotation,f);N.makeRotationFromQuaternion(C).setPosition(L);const H=a.uniforms.affect.value,j=.06+.29*to((k+.126)/.093)*(1-to((k-l0)/.102));H.w+=(j-H.w)*f}function h3(){const t=E0(3);t.stamp(0,-3,1,22.5,20,26,0),t.stamp(-1,-21,0,21,29,32,0),t.stamp(-1,-37,1,18.1,29,36,0),t.stamp(-12,-35,-17,13,26,18,.12),t.stamp(-7,-44,23,11,27,14,0),t.stamp(-1,-56,1,14.9,20,36,0),t.segment([[-8,-15,-17,13],[-16,-32,-28,13],[-22,-49,-36,12],[-26,-63,-43,10.7],[-29,-74,-41,9.8],[-29,-86,-36,9],[-28,-91,-35,6.4]],1);for(let e=0;e<4;e++){const n=e-1.5,u=18.7*n,g=[9.45,9.58,9.08,8.05][e],b=[-79,-82,-78,-71][e],c=[74,80,74,61][e],i=[.77,1,1.12,1.33][e],a=[.6,1,0,-3][e];t.segment([[a,-43,u*.76,g+5.8],[a,-62,u*.96,g+3.5],[a,b,u,g+.8],[a-2*i,b-c*.28,u+n*.8,g-.23],[a-5*i,b-c*.485,u+n,g+.18],[a-12*i,b-c*.696,u+1.3*n,g-1.13],[a-15*i,b-c*.779,u+1.3*n,g-1.19],[a-23*i,b-c*.927,u+n,g-1.3],[a-26*i,b-c*.96,u+n,g-2.39]],0),t.segment([[a+14,-23,u*.45,4.7],[a+13,-55,u*.92,3.56],[a+9,b+3,u,3]],0)}return t.mesh()}function m3(t,e,n){const u=t?1:-1;n(e,[[-.165,.003,.006,-.01,-u*.024],[-.151,.009,.024,-.007,-u*.021],[-.134,.011,.034,0,-u*.014],[-.111,.011,.037,0,-u*.006],[-.079,.013,.039,0,0],[-.046,.021,.039,0,-u*.001],[-.014,.022,.029,0,0],[.012,.018,.023,0,0]],28,6,(g,b,c,i)=>{i>0&&i<4&&(g[0]-=u*.005*c,g[1]-=.006*c)}),n(e,[[-.096,.004,.005,-.035,-u*.028],[-.077,.01,.01,-.042,-u*.029],[-.046,.013,.014,-.033,-u*.021],[-.017,.011,.012,-.018,-u*.009]],31,5)}function v3(t,e,n,u){const g=t?1:-1;n(e,h3(),g);for(let b=0;b<4;b++){const c=(b-1.5)*.0197,i=[-.1435,-.151,-.141,-.121][b],a=[-.0084,-.0138,-.0172,-.0256][b]*g;u("c68770",a,i,c,.0047,.006,.0054,28,8,6)}}const Ci=`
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
`,g3=`
  if(kind!=2.){
   float thumb=paintId==2.&&p.x*(j==11?-1.:1.)<0. ? 1. : 0.;
   ${Ci}
  }else if(affect.z<.5&&p.y<-.071){
   // Keep the calibrated grip on Lan's cup and wrapped street food.
   float q=smoothstep(.07,.157,-p.y)*affect.w;
   p.x-=(j==11?-1.:1.)*.024*q;
   p.y+=.036*q;
  }`,b3=`
 #ifndef LAN_HERO
 if(kind==28.||kind==31.){
   float thumb=kind==31.?1.:dye/7.;
   ${Ci}
   kind=2.;
   dye=0.;
 }else
 #endif
`;let oa;function x3(){if(oa)return oa;const t=256;let e=147533;function n(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}const u=new Uint8Array(t*t*4),g=[4,8,16,32,64,128].map(i=>{const a=Float32Array.from({length:i*i},()=>n()-.5);return(h,r)=>{const m=h*i/t,p=r*i/t,o=m|0,k=p|0,y=(o+1)%i,l=(k+1)%i,s=(m-o)**2*(3-2*(m-o)),f=(p-k)**2*(3-2*(p-k));return(a[k*i+o]*(1-s)+a[k*i+y]*s)*(1-f)+(a[l*i+o]*(1-s)+a[l*i+y]*s)*f}}),b=i=>Math.min(255,Math.max(0,Math.round(128+i*255)));for(let i=0;i<t;i++)for(let a=0;a<t;a++){const h=4*(a+i*t),r=g[0](a,i),m=g[1](a,i),p=g[2](a,i),o=g[3](a,i),k=g[4](a,i),y=g[5](a,i),l=n()-.5,s=a+.71*p+.24*k,f=i+.53*m+.31*o,v=Math.floor(s/4)-Math.floor(f/4)&3,d=-Math.cos(s*1.5707963),x=-Math.cos(f*1.5707963);u[h]=b((v<2?d:x)*.305+.056*(d+x)+.21*l+.17*o),u[h+1]=b(.29*l+.32*y+.19*k),u[h+2]=b(.39*y+.4*k+.48*o+.18*l),u[h+3]=b(.66*r+.46*m+.28*p+.13*o)}for(let i=0;i<6700;i++){const a=t*n(),h=t*n(),r=.55+.64*n(),m=34+78*n();for(let p=(h|0)-1;p<=(h|0)+2;p++)for(let o=(a|0)-1;o<=(a|0)+2;o++){const k=((o-a)**2+1.23*(p-h)**2)/(r*r);if(k>=2.25)continue;const y=4*((o+t)%t+(p+t)%t*t)+1,l=Math.max(0,1-k)**2,s=Math.max(0,1-Math.abs(k-1));u[y]=Math.min(255,Math.max(0,Math.round(u[y]+m*(.14*s-l))))}}const c=new $o(u,t,t);return c.name="Indigo · twill, pores, pigment and dye",c.wrapS=c.wrapT=Uo,c.minFilter=V1,c.magFilter=ro,c.generateMipmaps=!0,c.needsUpdate=!0,oa=c,c}const y3=["b98370","ac775f","be8875","bd8c76","b7836c","b88972","b8846e","b6826c","b2816d"];function w3(t){return y3[t]||"b6816a"}const k3=`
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
`,y1=0,Y0=-Math.PI/2,w1=Math.PI,Z0=Math.PI/2,$n=3,k1=1,M1=2,Ei=4,In=7,R0=pn.level,Hs=(t,e,n,u)=>Math.atan2(t-n,e-u);function M3(t,e){const n=Math.abs(e);return n<.38&&Math.abs(t-m0.post)<.38?!1:e2(t,e)||n<=pn.outer-.37&&t>=pn.west+.36&&(t<=pn.inner-.38||n>=pn.north+.39&&t<=5.77)}function z3(){const{bay:t,landing:e,apron:n,run:u}=pn,g=t-.41,b=t+.41,c=t+.5;function i(p,o){const k=o?g:b,y=o?c:g,l=o?-6.93:-5.93,s=o===p<0?-6.93:-5.93,f=[[5.48,t,2.48,p<0?w1:y1,"watch"],[4.88,k],[n+.06,k],[e-.06,k],[-1.36,c],[-4.63,c],[l,y],[l,10.88],[-6.77,9.1],[-6.77,2.35],[s,.73]].map(([v,d,...x])=>[v,p*d,...x]);return o?f:f.slice(1).reverse()}const a=[...i(-1,!0),...i(1,!1),...i(1,!0),...i(-1,!1)];function h(p){const o=ki(p.x,p.z);p.v=Math.min(p.v,1.31-.75*o),p.cadence=(1-o)/.665+o/u}const r=["Cable watch","Lighting checks","Sound runner","East relay","Shift change","Night courier"],m=[0,-.42,.31,.14,.47,-.28];return[30,44,17,4,18,39].map((p,o)=>{const k=yi(8107+o*83,"H-3 · "+r[o],p,1.31,a,"both",R0,h);return k.hallRun=!0,k.offset=1.24+k.period*o/r.length+m[o],k})}function P3(){const t=Jr();for(const b of t)b.shift=Ei;const e=(b,c,i={})=>t.push({route:b,shift:c,pose:i});function n(b,c,i,a,h,r,m,p=0,o=0){const k=3011+t.length*61,y={name:"H-3 · "+c,id:i,seed:k,offset:k*.319%32,height:.96+.082*(k*17%37)/36,stride:.68};e(y,b,{x:a,z:h,y:p,yaw:r,activity:m,speed:0,step:0,focus:1,reply:o})}function u(b,c,i,a,h,r,m,p,o=0,k="chat"){const y=t.length*.27;n(b,c+" A",i,h,r,Hs(h,r,m,p),"chat",o,y),n(b,c+" B",a,m,p,Hs(m,p,h,r),k,o,y+.5)}function g(b,c,i,a,h,r=0){e(yi(5107+t.length*83,"H-3 · "+c,i,a,h,"both",r),b)}for(const b of z3())e(b,In);return u(In,"Watch handover",40,37,-5.76,-8.62,-5.65,-7.43,R0,"drink"),n(In,"South lookout",38,-5.72,9.52,-.48,"drink",R0),n(In,"North rig",81,-4.47,-12.07,w1,"check",R0),n(In,"Signal desk",89,-5.69,7.96,y1,"check",R0),u($n,"Hoist crew",3,91,-5.74,3.77,-5.69,2.58,R0,"scan"),n($n,"Crane log",87,-5.71,-4.68,Y0,"letters",R0),n(In,"Bank interlock",55,-.79,-10.88,y1,"check"),n(In,"Pressure tags",58,4.87,-10.34,Y0,"scan"),u(In,"At the loading bay",18,98,-5.67,11.77,-4.47,11.31),g(In,"Parts delivery",29,.98,[[.56,12.72,4.7,w1,"cargo"],[-2.57,12.77,3.6,Z0,"cargo"]]),g(In,"Aisle steward",32,1.19,[[4.62,-2.93,4.2,y1,"check"],[4.8,1.46,2.65,Y0,"check"]]),u($n,"Shift lead",39,22,-2.38,1.53,-1.22,1.24,0,"check"),u($n,"Meal break",37,4,3.49,2.9,3.25,4.23),u($n,"Parts queue",74,17,-5.35,6.92,-4.89,8.18),n($n,"Box intake",101,-5.68,3.41,Z0,"cargo"),n($n,"Inventory",44,-4.86,1.98,Z0,"check"),g($n,"Floor courier",95,1.3,[[.11,-7.12,3.5,Y0,"cargo"],[.36,-1.77],[.15,2.56],[.05,8.14,4.8,Z0,"cargo"]]),g($n,"Manifest",87,.99,[[-1.57,4.54,4.3,w1,"letters"],[-1.4,9.71,2.1,Y0,"letters"]]),u(k1,"Dispatch",40,59,3.14,-2.13,3.05,-.9,0,"scan"),n(k1,"Batch receipt",49,-1.17,-6.98,Z0,"check"),u(k1,"Load ticket",17,52,-4.92,-.44,-6.04,-.59,0,"letters"),u(M1,"After hours",18,38,-2.72,-3.12,-3.91,-3.41,0,"drink"),u(M1,"Night class",32,3,1.96,-.69,2.47,-1.84),g(M1,"Night parcels",98,1.14,[[-3.49,9.91,3.2,Z0,"cargo"],[-3.19,.16,4.7,Y0,"cargo"]]),t.push(...hi()),t.map(b=>({...b,hall:!0,homeX:b.pose.x,homeZ:b.pose.z,homeYaw:b.pose.yaw,ox:0,oz:0,last:-1,d:0,rank:0,drawn:!1}))}function S3(t,e,n,u){if(!(t.shift&(u?Ei:n>.5?M1:k1)))return null;const{route:g,pose:b}=t;if(g.console)return b;if(g.nodes)return wi(g,e,n,b),g.hallRun&&(b.hallRun=!0,b.y=ua(b.x)),b;b.x=t.homeX,b.z=t.homeZ;const c=(e*.288+(b.reply||0))%1;return b.chat=b.activity==="chat"&&c>.05&&c<.45,b.yaw=t.homeYaw+(g.crew?0:.061*Math.sin(e*.71+g.offset)),b}const{abs:Xt,sin:Lo,cos:Io,max:Ot,min:Ht,sqrt:Fo}=Math,r1=18,aa=4,A3=[0,1].map(t=>Mi.map((e,n)=>V0(n,0,t)).filter((e,n)=>n&&n!==17&&n!==18));function j3(t,e){return t.rank-e.rank}const T3=[[1,0,1],[-1,0,1],[.8,.6,1],[-.8,.6,1],[.8,-.6,1],[-.8,-.6,1],[.8,.6,.82],[-.8,.6,.82],[.8,-.6,.82],[-.8,-.6,.82]];function L3(){const t=P3(),e=t2.map(d=>({route:d,pose:{},drawn:!1,ox:0,oz:0,last:-1,d:0,rank:0,prevX:0,prevZ:0,fresh:!0})),n=new Map(e.map(d=>[d.route,d])),u={v:{},footBlocked:(d,x)=>u.player.footBlocked(d,x)},g=[],b=[],c=[],i=[],a=[];let h=-1,r=1/0,m=1/0,p=-1,o=0;function k(d,x,w){r=d,m=x,p=w,g.length=a.length=0;for(const M of e){const z=M.route;z.shift!=="both"&&z.shift==="night"!==w||(d-z.x)**2+(x-z.z)**2<=(r1+aa+z.radius)**2&&g.push(M)}for(const M of A3[+w])(d-M.x)**2+(x-M.z)**2<=(aa+7)**2&&a.push(M)}function y(d,x,w,M){var z;return x.y===pn.level||x.hallRun?!M3(w,M):w>42.16&&Xt(M)<23.75&&Xt(x.y-bs(w,M))>.45?!0:(z=d.footBlocked)==null?void 0:z.call(d,w,M)}function l(d,x,w,M,z){let S=.2304;for(let D=0;D<i.length;D++){const q=i[D];if(d===q||Xt(d.y-q.y)>.65)continue;const P=x-q.x,R=w-q.z;if(P*P+R*R>9)continue;const I=M+q.speed*Lo(q.yaw),V=z+q.speed*Io(q.yaw),L=Ht(.4,Ot(0,-(P*I+R*V)/Ot(.001,I*I+V*V))),A=(P+L*I)**2+(R+L*V)**2;A<S&&(S=A)}return S}function s(d,x,w,M){var C;const z=d.pose,{x:S,z:D}=z,q=Math.sign(D)*pn.bay,P=Math.sign(D-q),R=(x.p.z-q)*P,I=.61,V=Ot(1.6,Ht(3,.89+.54*Xt(((C=x.v)==null?void 0:C.x)||0))),L=Ot(0,Ht(1,(V-Xt(S-x.p.x))/(V-.57))),A=R>.304?Ot(-.14,Ht(.41,R-.545)):I,T=(P*A+q-D)*L*L*(3-2*L),N=w*1.72;d.oz=M?T:d.oz+Ot(-N,Ht(N,T-d.oz)),d.ox=M?0:d.ox-Ot(-N,Ht(N,d.ox)),z.z=q+Ot(-I,Ht(I,D+d.oz-q)),z.x=S+d.ox,z.y=ua(z.x)}function f(d,x,w,M){var te,fe;const z=d.pose,{x:S,z:D}=z;if(d.route.hallRun&&S>-.12&&S<4.63)return s(d,x,w,M);const q=S-x.p.x,P=D-x.p.z,R=-z.speed*Lo(z.yaw),I=-z.speed*Io(z.yaw),V=R-(((te=x.v)==null?void 0:te.x)||0),L=I-(((fe=x.v)==null?void 0:fe.z)||0),A=V*V+L*L,T=x.bike&&!x.bike.sky&&Number.isFinite(x.bike.yaw),N=T?Lo(x.bike.yaw):0,C=T?Io(x.bike.yaw):0,H=A>.001?Ht(T?.56:.38,Ot(0,-(q*V+P*L)/A)):0,j=q+H*V,B=P+H*L,_=Ht(.59,Ot(-.59,j*N+B*C)),O=j-N*_,$=B-C*_,Z=O*O+$*$,F=x.bike?.89:.615;let E=0,X=0;if(Z<F*F){let oe=O,ee=$;T?(oe=C,ee=-N):A>.04?(oe=L,ee=-V):Z<.01&&(oe=Io(z.yaw),ee=-Lo(z.yaw));const K=Fo(oe*oe+ee*ee);oe/=K,ee/=K;const ce=oe*d.ox+ee*d.oz,re=O*oe+$*ee;(Xt(ce)>.08?ce<0:Xt(re)>.04?re<0:d.route.seed%2)&&(oe=-oe,ee=-ee);let ie=1/0;for(const[ne,me,ge]of T3){const be=ne*oe-ee*me,Te=ne*ee+oe*me,qe=O*be+$*Te,Ce=Ht(.94,Fo(qe*qe+F*F-Z)-qe)*ge,ze=be*Ce,at=Te*Ce;if(y(x,z,S+ze,D+at))continue;const ct=l(z,S+ze,D+at,R,I),Ze=Ht(.59,Ot(-.59,(j+ze)*N+(B+at)*C)),Gt=30*(T?Ot(0,.7**2-(j+ze-N*Ze)**2-(B+at-C*Ze)**2):0)+40*(.48*.48-ct)+.13*Ce+(ze-d.ox)**2+(at-d.oz)**2+(me?.5:0)+(ge<1?.26:0)+(H>0&&y(x,z,S+ze+R*H,D+at+I*H)?2:0);if(Gt<ie&&(ie=Gt,E=ze,X=at),Gt<.5)break}}else if(!d.ox&&!d.oz)return;const Q=E-d.ox,J=X-d.oz,G=Fo(Q*Q+J*J),U=M?1:Ht(1-Math.exp(-w*(Z<F*F?15:7)),w*2.45/Ot(.001,G));let Y=d.ox+Q*U,W=d.oz+J*U;Y*Y+W*W<4e-6&&(Y=W=0);for(let oe=0;oe<3;oe++){let ee=!1;for(let K=-1;K<i.length;K++){const ce=K<0?x.p:i[K];if(z===ce||Xt(z.y-ce.y)>.65)continue;const re=S+Y-ce.x,ie=D+W-ce.z,ne=K<0&&T?Ht(.59,Ot(-.59,re*N+ie*C)):0,me=re-ne*N,ge=ie-ne*C,be=me*me+ge*ge,Te=K<0?x.bike?.56:.485:.45;if(be>=Te*Te||be<1e-6)continue;const qe=Fo(be);let Ce=Te/qe-1;if(K<0&&T&&y(x,z,S+Y+me*Ce,D+W+ge*Ce)){let ze=0,at=Ce;for(let ct=0;ct<4;ct++){const Ze=(ze+at)*.5;y(x,z,S+Y+me*Ze,D+W+ge*Ze)?at=Ze:ze=Ze}Ce=ze}Y+=me*Ce,W+=ge*Ce,ee=!0}if(!ee)break}if(!M){const oe=S+Y-d.prevX,ee=D+W-d.prevZ,K=Fo(oe*oe+ee*ee);K>w*4.7&&(Y=d.prevX-S+oe*w*4.7/K,W=d.prevZ-D+ee*w*4.7/K)}y(x,z,S+Y,D+W)&&(!M&&!y(x,z,d.prevX,D+W)?Y=d.prevX-S:!M&&!y(x,z,S+Y,d.prevZ)?W=d.prevZ-D:Y=W=0),d.ox=Y,d.oz=W,z.x=S+Y,z.z=D+W,d.route.hallRun?z.y=ua(z.x):z.x>42.16&&Xt(z.z)<23.75&&(z.y=bs(z.x,z.z))}function v(d,x,w){var L;o++,c.length=b.length=i.length=0;const M=Ot(0,Ht(.1,x-h)),z=x<h||x-h>.3;h=x;const S=d==null?void 0:d.company;if(S==null||S.nearby.clear(),!(d!=null&&d.p)||d.atHome||d.p.y>10)return c;const{x:D,y:q,z:P}=d.p,R=w>.5,I=d.bike?32:16,V=n.get((L=S==null?void 0:S.active)==null?void 0:L.route);if(V&&S.actor){const A=Object.assign(V.pose,S.actor);V.d=(D-A.x)**2+(P-A.z)**2,V.rank=-1,V.talking=S.conversation===S.active,V.talking&&(A.speed=0,A.focus=1,A.yaw=Math.atan2(A.x-D,A.z-P)),c.push(V),i.push(A),S.nearby.set(S.active,A)}(p!==R||(r-D)**2+(m-P)**2>aa**2)&&k(D,P,R);for(let A=0;A<g.length;A++){const T=g[A],N=T.route;if(T===V||d.friday&&N.name.startsWith("Annex ·")||(D-N.x)**2+(P-N.z)**2>(r1+N.radius)**2||!N.ramp&&Xt(q-N.y)>5.5)continue;T.prevX=T.pose.x,T.prevZ=T.pose.z;const C=S==null?void 0:S.identify(N);T.talking=!!C&&S.conversation===C;const H=T.talking&&T.last===o-1?T.pose:wi(N,x,w,T.pose),j=(D-H.x)**2+(P-H.z)**2+2*(q-H.y)**2;j>=r1*r1||(T.d=j,T.rank=C&&j<9?0:T.drawn?j-Ht(.24*j,9):j,c.push(T),!(j>49||Xt(q-H.y)>1.4||H.y===4.8)&&(T.fresh=T.last!==o-1||z,T.fresh&&(T.ox=T.oz=0),T.last=o,i.push(H),C&&S.nearby.set(C,H),T.talking?(H.speed=0,H.focus=1,H.activity="chat",H.chat=!0,H.yaw=Math.atan2(H.x-D,H.z-P)):(j<I||T.ox||T.oz)&&b.push(T)))}if(D>-9.6&&D<9.8&&Xt(P)<15.6&&q<9)for(const A of t){A.prevX=A.pose.x,A.prevZ=A.pose.z;const T=S3(A,x,w,d.friday);if(!T)continue;const N=T.y-q;A.d=(D-T.x)**2+(P-T.z)**2+N*N,A.rank=A.d*(A.route.crew?.016:T.y>0?.22:.54)*(A.drawn?.85:1),c.push(A),!(A.d>49||Xt(N)>1.4)&&(A.fresh=A.last!==o-1||z,A.fresh&&(A.ox=A.oz=0),A.last=o,i.push(T),!A.route.crew&&!A.route.console&&(A.d<I||A.ox||A.oz)&&b.push(A))}if(b.length){for(const A of a)i.push(A);if(D>9&&D<25&&Xt(P)<19&&i.push(V0(17,x,w),V0(18,x,w)),V&&S.actor){const A=S.actor;u.player=d,u.p=A,u.v.x=-A.speed*Lo(A.yaw),u.v.z=-A.speed*Io(A.yaw),i.push(d.p);for(const T of b){const N=(T.pose.x-A.x)**2+(T.pose.z-A.z)**2;f(T,N<T.d?u:d,M,T.fresh)}}else for(const A of b)f(A,d,M,A.fresh)}return c.sort(j3),c}return{crowd:e,dancers:t,sample:v}}const I3=[3168621,12887159,7418929,9615276,11763763,2902341,4540006,12019015,13287593,3757652,8668242,5864087,8550485,4208708,13603194,6912361,2180962,12303267,14469024,3695717,5844803,10183243,6055793,2633277],F3=[2573912,5532774,11363128,4810106,9062461,3561307,6776655,12683062],R3=[2241603,4473414,2894127,6376509,4409405,2304053,4479597,4732483,7825489],q3=[14531716,3948866,9020057,11902853,2112850,7683644,12370346];function N3(t,e,n,u){let g=(t+1)*48271;const b=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,c=y=>y[Math.floor(y.length*b())],i=n||e==="cargo"||e==="scan"||e==="probe"||e==="radio",a=c(i?F3:I3),h=c(R3),r=c(q3),m=b(),p=i?n||m<.45?4:m<.7?3:0:m<.47?0:m<.62?1:m<.74?2:m<.88?3:m<.96?-14:17,o=b()-.5,k=!n&&e!=="cargo"&&b()<.085;return{dye:a,denim:h,edge:r,pattern:p,chest:1+o*.115+.062*(b()-.5),waist:1+o*.166+.115*(b()-.5),limbs:.974+o*.146+.064*(b()-.5),faceWidth:.94+.12*b(),faceHeight:.965+.07*b(),portrait:k?+u:(u?6:3)+Math.floor(b()*3),elder:k,tan:.71+.42*b(),warmth:b()-.5,pace:.87+.26*b(),ease:b()-.5}}function D3(t,e,n){if(t.length<=18)return 18;const u=n?23:34;let g=0,b=0;for(const c of t){if(c.hall&&e<9)return u;if(!(c.d>=49||Math.abs(c.pose.y-e)>1.4)&&(g+=Math.min(1,(49-c.d)/24),c.d<16&&(b+=Math.min(1,(16-c.d)/7)),g>=8&&b>=2))return u}return g=Math.min(8,g)*Math.min(1,b*.5),18+Math.floor((u-18)*Math.max(0,g-4)*.25)}const K0=[[0,18,64,-25],[6,34,75,1],[15,45,79,18],[26,53,78,35],[42,60,79,57],[58,65,79,78],[80,72,80,94],[98,74,80,102],[112,75,80,104],[130,76,84,103],[151,77,84,98],[175,73,79,86],[197,57,64,69],[211,32,35,42],[217,3,1,8]],{sin:Me,cos:rt,exp:Ui,abs:N1,max:Jn,min:oo,PI:d0}=Math,de=(t,e)=>Ui(-t*t/(e*e));function Oi(t,e,n=1,u=1){const g=t/n,b=(7.3*de(e-90,27)+2.55*de(e-85,20))*de(g,11.8+2.2*de(e-111,15)),c=(e-74)/(e<74?10.1:13.6),i=11.95*Ui(-c*c*(.91+.18*c*c))*de(g,10.3)*(1+.0032*g*g),a=4.75*de(g,4.25)*de(e-65.2,5.3),h=7.95*de(g-12.3,6.1)*de(e-70.5,6.8);return 2.8*de(g-9.4,3.7)*de(e-66.3,2.45)+1.29*de(g-17.5,3.05)*de(e-66,4.6)-h-u*(b+i+a)}function Hi(t,e){return{19:0,21:1,27:1,31:0,33:2,23:5,105:0,1:7,2:3,4:4,5:6,18:3,24:5,37:4,55:8}[t]??(e?3+(t*7+(t>>2))%3:6+(t*5+(t>>2))%3)}function B3(t,e,n,u){const g=(e?.994:1.054)+.024*Me(t*3.16+.5),b=(e?-1:3)+2.4*rt(t*1.45),c=1+.02*rt(3.5*t),i=t===33?4:1.5*Me(t*.81),a=(e?.963:1.024)+.052*rt(t),h=(e?.98:1.052)+.064*Me(t),r=[],{line:m}=Gi(t,e,n),p=new Map;function o(k,y,l){if(k<.028)return 1;let s=p.get(y);if(s===void 0||s.back!==l<0){const v=Math.atan2(y,l)-(u?0:.4*y+.066*y*l);s={height:m(v,rt(v)),back:l<0},p.set(y,s)}const f=oo(1,Jn(0,(k*1e3-s.height+11+Jn(0,-l)*9)/(l>.56?13:26)));return 1-.963*f*f*(3-2*f)}for(let k=0;k<K0.length-1;k++){const y=K0[k],l=K0[k+1],s=K0[Jn(0,k-1)],f=K0[oo(k+2,K0.length-1)],v=l[0]-y[0],d=u?1:Math.ceil(v/(y[0]<132?1.84:4.5));for(let x=0;x<d;x++){const w=x/d,M=y[0]+v*w,[z,S,D]=[1,2,3].map(q=>y[q]*(1+2*w)*(1-w)**2+l[q]*(3-2*w)*w*w+v*w*(1-w)*((1-w)*(l[q]-s[q])/(l[0]-s[0])-w*(f[q]-y[q])/(f[0]-y[0])));r.push([M/1e3,(g*z+b*de(M-34,22)+i*de(M-56,30))*.001,S*c*.001,D*.001])}}return r.push([.217,.002,.001,.008]),{rows:r,shade:o,sculpt(k,y,l,s){if(!u){const R=Math.atan2(y,l)-.4*y-.066*y*l;y=Me(R),l=rt(R),k[0]=r[s][1]*y}const f=k[1]*1e3,v=N1(k[0])*1e3;if(l<=0){k[2]=-r[s][3]*l;return}const d=de(v-31,17),x=k[0]<0?-1:1,w=x*rt(t*18.1),M=de(f-38,31);k[0]*=1-.017*de(f-22,20)+.008*de(f-67,18)+w*.011*M*l;const z=oo(1,v/12);k[1]+=z*92e-5*w*de(v-41,29)*de(f-58,47);let S=-1e3*r[s][2]*l**.76;S+=d*(9*de(f-105,13)-5.7*de(f-104,6)-4*de(f-123,8));const D=v-31,q=f-104-.077*D,P=Jn(0,1-(D/16)**2);S-=1.95*de(D,10)*de(q,6.3),S-=1.28*de(q-5.8*P,2.55)*P+.99*de(q+6.8*P,2.75)*P,S+=1.09*de(q-8.1*P-1.7,1.85)*P,S-=4.85*de(v-39,24)*de(f-82,22)+(i*.7+2.62)*de(v-36,24)*de(f-62,26),S-=2.65*de(v,24)*de(f-15,11),S+=.88*de(v-21+(f-52)*.31,4.8)*de(f-52,12),f>42&&f<167&&v<48&&(S+=Oi(v,f,a,h)),S+=1.14*de(v,3.4)*de(f-55,7),S-=5*de(v,23)*de(f-45,16)+3.4*de(v-5,15)*de(f-46,4)+4*de(v,16)*de(f-37,4.6),S+=1.79*de(v,19)*de(f-42,1.7)+1.72*de(v,17)*de(f-28,6)+1.85*de(v-23,5.8)*de(f-42,6.6),n&&(S+=1.4*de(v-32,19)*de(f-92,2.7)+1.9*de(v-20+(f-56)*.39,2.4)*de(f-56,15)),k[1]-=.004*de(S+31,26)*de(f,13)*oo(1,l*3),k[2]=S*.001,k[1]+=z*9e-4*(1+.58*w)*de(v-21,11)*de(f-42,10)}}}function Gi(t,e,n){const u=.39*Me(t*1.8+.7),g=!e,b=u<0?1:-1,c=g?.5+.5*Me(1.53*t+.869):n?.8:.43,i=u-.18*b;function a(h,r){const m=Jn(0,r),p=Jn(0,-r),o=N1(h);return 91+m**.73*(n?90:g?65+14*c:83)-p*(34+6*c)-28*de(o-1.25,.148)+27*de(o-1.62,.29)+9*de(o-1.93,.24)+9*de(o-.79,.24)*c+7*de(h-i,.105)+2.2*Me(9*h+t)+2.8*rt(3*h)+4*Me(4*h+t*.53)+1.6*rt(21*h)}return{part:u,short:g,crop:c,sidePart:i,line:a}}function V3({who:t,female:e,aged:n,far:u,hair:g,form:b,ribbon:c}){const{part:i,short:a,crop:h,sidePart:r,line:m}=Gi(t,e,n),p=[21,22,25,26,29,30,33].includes(t),o=n?"aea296":e?"49332f":"382723",k=u?6:19,y=i<0?1:-1;function l(f,v,d){const x=rt(f),w=Me(f),M=Jn(0,-x),z=m(f,x),S=(1-v)*Math.acos((z-122)/110),D=Me(S),q=rt(S),P=.46*i*Me(d0*v),R=a?-1:1,I=de(f-r-y*.49,.65)*de(v-.29,.39),V=de(v-.49,.29)*(3.8+2.6*Me(t*2.7+R*f)+1.6*rt(6*f+t))+I*(4+5*(1-h))-3.2*de(f-r,.114+.28*v)*de(v-.18,.41),L=de(v,.106),A=d+V+2.25-.62*h-4*L+2.1*de(v-.28,.19)*N1(w),T=x<0?114*x:102*x**.79,N=(1-oo(1,v*4))*M**1.7,C=[(.087+A*.001-.004*L-.0017*h)*D*w+.006*i*v+.0022*y*I,.122+(.107+A*.001)*q+.009*P*w,.002-.001*(T+A*x)*D-.018*N];if(p){const H=Jn(0,oo(1,(C[1]-.104)/.043));C[0]*=1-.07*H,C[2]*=1-.23*H,C[1]-=.009*H}return C}if(b(g,Array.from({length:k+1},(f,v)=>[v/k,.08,.1]),3,60,(f,v,d,x)=>{const w=Math.atan2(v,d),M=x/k,z=l(w,M,1.1*Me(13*w+t)+1.25*Me(18*w+4*M+t));x||(z[0]*=.88,z[2]*=.82,z[1]+=.0019*rt(23*w+t)),f.splice(0,3,...z)},!1),u)return;if(!p)for(let f=0;f<116;f++){const v=((f+.41*Me(19*f+t))/116-.5)*2*d0,d=v<r?-1:1,x=Me(12*v+t),w=.5+.5*Me(1.26+f*87.81),M=[],z=[];for(let S=0;S<=8;S++){const D=S/8,q=Me(D*d0),P=v+(r-v)*.31*D+d*(.025+.061*x)*q+.056*Me(9*D+f*221)*q,R=l(P,.017+D*.964,1.1+q*(1.3+w*2.1+x)+x*1.35);R[1]-=(.001+.009*w+(a?.004:.002)*x)*(1-D)**7,M.push(R),z.push(135e-6+.0031*q**.68*(.64+.39*w))}c(f%9?g:o,M,z)}const s=n?.008:a?.026-.012*h:.011+.011*(.5+.5*Me(1.3+t*1.7));if(!p)for(let f=0;f<28;f++){const v=(f-13.5+.29*Me(f*342+t))*.092,d=v<r?-1:1,x=.125+.165*de(v-r-y*.57,.63),w=Me(18*v+t)*.092,M=.51+.37*Me(13*v+t)+.23*Me(f*197);for(let z=-1;z<=1;z++){const S=f*167.7+t+z*43.71,D=.5+.5*Me(S),q=[],P=[];for(let R=0;R<7;R++){const I=(R/6)**1.57,V=Me(d0*I),L=(1-I)**3,A=.019*Me(10*I+S)+.032*rt(8*I+f),T=v-d*x*V+.039*z*(1-.56*I)+w*Me(4.2*I)+A*L,N=l(T,.004+.57*I,(z===0?2:1)+D*2+3*V),C=s*L*(.55*M+.34*D+.24*de(v,.68));N[0]+=d*C*(.32+.18*rt(f*1.212))*de(v,.79),N[0]+=d*L*(.0017*Me(I*19+S)+.0025*rt(I*13+f)),N[1]+=.0025*Me(I*16+S)*L,N[0]*=1-.076*L*de(N1(v)-1.27,.34),N[1]-=C,N[2]-=L*(.001+.005*D+.21*C)*Jn(0,rt(v)),q.push(N),P.push(52e-6+(z===0?.0036:.00115)*V**.82*(.65+D*.38))}c((f+5*z)%17?g:o,q,P)}}for(const f of[-1,1])for(let v=0;v<12;v++){const d=f*(1.003+.024*v+.009*Me(v*23)),x=.5+.5*rt(v*491.33+t),w=[l(d-.055*f,.19,2.8),l(d,.084,2.9),l(d+.028*f,.036,3.49),l(d+.041*f,.02,3)];w[2][1]-=.007*x,w[3][1]-=.006+.011*x,w[3][2]+=.0027*Me(v*19+t),c(v%7?g:o,w,[.001,.00135,64e-5,64e-6])}}function Wi(t,e){const n=e?[[.01,77,.5],[.75,85,.84],[1,81,.92],[.84,68,.78]]:[[.02,76,.49],[.23,76,.48],[.34,78,.61],[.47,82,.86],[.59,83.6,.95],[.69,81,.68],[.76,81,.75],[.83,85,.97],[.91,86,.99],[.99,84,.95],[1.02,80,.89],[.96,76,.78],[.77,67,.62]];return{rim:n,shape:(g,b,c,i)=>{const[a,h]=n[i],r=c*a,m=b*t*a,p=de(r+.76,.36),o=de(m+.53,.17)*de(r+.046,.26),k=de(m+.41,.19)*de(r-.39,.27),y=de(m+.74,.21)*de(r-.05,.32),l=de(m-.21+.33*r,.16)*de(r-.22,.51),s=de(r-.38-m*.27,.12)*de(m+.09,.36),f=de(m+.23,.34)*de(r+.13,.25);g[0]=t*.001*(h+2.3*m+1.57*r+5*o+7.5*p*(1-a)+4.2*l+3.1*s-3.2*f-3*k-6*y-1.8*de(r-.57,.36)),g[1]=.089+.0276*r-.0026*m,g[2]=7e-4+.0156*m*(1+.22*r-.18*p)+.0061*r+.0042*y+.0031*k-.0013*p}}}function C3(t,e,n,u){const{rim:g,shape:b}=Wi(t,u);n(e,g.map(([,,c])=>[0,1,1,0,0,c]),2,26,b)}function E3({id:t,who:e,hair:n,strand:u,far:g,form:b,ribbon:c}){const i=t===0?.206:t===4?.256:t===2?.312:.13,a=t===4?-.063:.03,h=e*2.19,r=(p,o,k=1)=>{const y=Me(p*d0),l=p**3,s=(1-p)**6,f=o+.3*Me(p*4+h)+.57*p+.117*Me(8*p+h),v=.043*(.76+.36*y-.63*l)*k;return[a*p+.008*y*Me(6*p+h)+v*Me(f),.147-(.147+i)*p+.008*l*rt(3*o+h),.145-.04*s+.025*y+.016*l+.71*v*rt(f)]},m=g?8:16;if(b(n,Array.from({length:m+1},(p,o)=>[o,.04,.04]),3,g?9:18,(p,o,k,y)=>p.splice(0,3,...r(1-y/m,Math.atan2(o,k),.98+.07*Me(o*12+k*5+y*.4)))),!g){for(let p=0;p<32;p++){const o=2*d0*p/32,k=p*25.77+h,y=[],l=[];for(let s=0;s<=13;s++){const f=s/13,v=f*(1-.135*(1+Me(k))*.5),d=f**5,x=r(v,o+.16*Me(8*v+k),.96+.124*rt(k));x[0]+=d*.012*rt(k),x[1]-=d*(.019+.022*rt(k+.4)),x[2]+=d*.014*Me(k),y.push(x),l.push(15e-5+(.0018+.0018*(1+Me(k)))*Me(d0*f)**.54)}c(p%8?n:u,y,l)}for(const p of[-1,1]){const o=p*Me(e*1.8+.7)>0;for(let k=0;k<12;k++){const y=k*51.251+h+p,l=.5+.5*rt(y),s=Math.floor(k/4)-1,f=k%4-1.5,v=[],d=[];for(let x=0;x<=10;x++){const w=x/10,M=Me(w*d0),z=.052+.022*(1-(1-w)**5)+.004*M+.0027*l+.006*Me(6*w+y)*w*w-.011*w**4,S=-.064+.046*w+.008*Me(6*w+s*.45)*M+.0055*s+.009*w**3+.0016*f+.0012*Me(5*w+y)+.005*(l-.5)*w*w;v.push([p*z,.172-(o?.099:.143)*w-.021*l*w*w-(.021+.016*s)*w**3,S]),d.push(75e-6+(65e-5+.0012*l)*M**.78)}c(k%7?n:u,v,d)}}}}const U3=`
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
`,O3=`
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
`,{PI:Fn,sin:ln,cos:P0,min:sa,max:c1,abs:ia}=Math,Q0=17.11,ra=10.79,Xn=(...t)=>new pe(...t);function H3(t,e){const n=[],u=[],g=[],b=[],c=[];let i=0;function a(A,T,N=4){const C=new Je("#"+A),H=n.length/3;n.push(...T.attributes.position.array),u.push(...T.attributes.normal.array);for(let j=0;j<T.attributes.position.count;j++)b.push(i,N),g.push(C.r,C.g,C.b);if(T.index)for(let j of T.index.array)c.push(H+j);else for(let j=0;j<T.attributes.position.count;j++)c.push(H+j);T.dispose()}const h="12191d",r="3e4c52",m="a83924",p="cf9d45",o="bcc2ae",k="93ffec",y=(A,T,N,C,H,j,B,_=4,O=0)=>a(A,new kt(H,j,B).rotateY(O).translate(T,N,C),_),l=(A,T,N,C,H,j,B=4)=>a(A,new nt(H,H,j,18).translate(T,N,C),B),s=(A,T,N,C,H=5)=>{const j=Xn(...N).sub(Xn(...T)),B=Xn(...T).lerp(Xn(...N),.5);a(A,new nt(C,C,j.length(),7).applyQuaternion(new Kt().setFromUnitVectors(Xn(0,1,0),j.normalize())).translate(...B.toArray()),H)},f=(A,T,N,C,H,j,B)=>a(A,new co(C,H,j,2,B).translate(0,T,N));f(h,.145,0,.37,.177,.492,.048),f(p,.247,.007,.415,.196,.497,.059),f(r,.323,.104,.382,.143,.258,.038),y(h,0,.201,-.242,.303,.103,.021);for(let A of[-1,1]){y(k,A*.101,.216,-.257,.073,.016,.009,6),s(h,[A*.145,.182,-.149],[A*.179,.102,-.259],.018),l(o,A*.179,.099,-.259,.03,.064,5);for(let T=-2;T<=2;T++)y(r,A*.208,.266,.072+T*.035,.004,.059,.017);y(m,A*.116,.264,.255,.068,.024,.009,6);for(let T of[-1,1])y(o,A*.171,.277,T*.186,.017,.013,.021,5)}y(h,0,.053,-.209,.194,.067,.094);for(let A=-3;A<=3;A++)y(o,A*.023,.059,-.259,.006,.044,.009,5);l(h,0,.37,-.098,.075,.059),l(m,0,.398,-.098,.078,.02),l(r,0,.418,-.098,.063,.029,5),y(o,0,.395,.109,.272,.013,.14,5);for(let A=-3;A<=3;A++)y(h,A*.034,.403,.109,.017,.007,.108,4,-.4);i=1,y("ffae23",0,0,-.078,.035,.013,.01,6);for(let A of[-1,1]){i=A<0?2:3,l(r,0,.08,0,.086,.029),l(p,0,.096,0,.071,.013);for(let T=0;T<30;T++){const N=T*Fn/15;s(T%7===0?"d49d59":"243434",[.065*ln(N),.072,.065*P0(N)],[.136*ln(N+.21*A),.014,.136*P0(N+.21*A)],.011,4),T%5===0&&y(o,.041*ln(N),.105,.041*P0(N),.012,.009,.022,5,N)}i=A<0?4:5;for(let T of[-1,1]){const N=.188*T;a(h,new nt(.072,.072,.066,20).rotateZ(Fn/2).translate(N,0,0)),a(r,new nt(.044,.044,.075,14).rotateZ(Fn/2).translate(N,0,0),5);for(let C=0;C<5;C++){const H=C*Fn*.4;y(p,.228*T,.028*P0(H),.028*ln(H),.009,.008,.008)}}}i=6,y("ffb122",0,0,0,.104,.014,.008,6);const v=[];for(let A=0;A<8;A++){i=A+7;const T=["dcc485","537246","ae5942","deb994"][A%4];for(let N of[-1,1])a(T,new kt(.041,.003,.081).rotateZ(-N*.283).translate(.019*N,0,0));A%2===0&&y(r,0,.009,-.01,.034,.003,.012),v.push({x:Q0+.217*ln(A*2.43),z:9.07-A*2.384+.412*P0(A*7.32),done:!1})}const d=new wt;for(let[A,T,N]of[["position",n,3],["normal",u,3],["reflectance",g,3],["jointKind",b,2]])d.setAttribute(A,new Ye(T,N));d.setIndex(c),d.boundingSphere=new g0(Xn(),24);const x=Array.from({length:15},()=>new He),w=new bt({vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,glslVersion:e.glslVersion,uniforms:{...e.uniforms,rig:{value:x},firstPerson:{value:0},fit:{value:Xn(1,1,1)},outfit:{value:Xn(1,1,1)},expression:{value:new nn},affect:{value:new nn}}}),M=new Fe(d,w);M.name="Chổi 07 · Alley recycler",t.add(M);const z=new Fe(new t0(.921,1.067).rotateX(-Fn/2),new bt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.003,.006,.01,.68*exp(-dot(st,st)*18.));}"}));z.position.y=.008,M.add(z);let S=7.21,D=1,q=Fn,P=.61,R=null,I=0,V=0,L=0;return M.userData.collected=0,(A,T)=>{const N=sa(.1,c1(0,R===null?0:T-R));R=T;const C=A==null?void 0:A.p;M.visible=!C||Math.hypot(C.x-Q0,C.z-S)<36;const H=C&&C.y<1&&ia(C.x-Q0)<(A.bike?1.28:.88)&&ia(C.z-S)<(A.bike?3.1:1.56),j=H&&(C.z-S)*D>-.25;if(I>0){I=c1(0,I-N);const B=I*I*(3-2*I);q=Fn*(D===1?1-B:B)}else L=j?L+N:0,P+=(j?0:.662-P)*(1-Math.exp(-N*3.6)),j&&(P*=Math.exp(-N*11)),S+=D*P*N,V+=P*N/.072,(ia(S)>=ra&&S*D>0||L>.78)&&(S=c1(-ra,sa(ra,S)),I=1,D*=-1,P=L=0);M.position.set(Q0,0,S),M.rotation.y=q,x[1].makeRotationY(T*5.12).setPosition(0,.398,-.098);for(let B of[-1,1])x[B<0?2:3].makeRotationY(B*13.74*T).setPosition(B*.179,0,-.259),x[B<0?4:5].makeRotationX(-V).setPosition(0,.077,.13*B);x[6].makeScale(H&&ln(T*15)>0?1:.001,1,1).setPosition(0,.29,-.245);for(let B=0;B<v.length;B++){const _=v[B],O=(_.z-S)*D;_.done&&O>8.3&&(!C||Math.hypot(C.x-Q0,C.z-_.z)>6)&&(_.done=!1),!_.done&&O<.182&&O>=.099&&!I&&(_.done=!0,M.userData.collected++);const $=_.done?1:I||O<0?0:sa(1,c1(0,(.612-O)/.43)),Z=(_.x-Q0)*(1-$)+.048*ln(8*$)*$*(1-$),F=_.z-S+.033*ln($*Fn)*D,E=1-$*$;x[B+7].makeRotationFromEuler(new Zt(.417*ln($*Fn),B*6.9-q+$*3.12,.7*ln($*Fn),"YXZ")).scale(Xn(E,E,E)).setPosition(Z*P0(q)-F*ln(q),.016+.049*$,Z*ln(q)+F*P0(q))}}}const{sin:on,cos:so}=Math,Do=(...t)=>new pe(...t),G3=Do(0,1,0),W3={check:[21,22,25,32,44,49,51,55,56,57,80,81,82,84,88,89,90],scan:[58,59,91],cargo:[29,95,98,101],credit:[53,74,75,76,77,79,86],radio:[30],probe:[42,48,50,54,78,83,85,94,96,97],drink:[37,38,47,92,99,104,105],kettle:[34,45,46],letters:[43,52,87],paper:[102,103],date:[35,36],mix:[5],keys:[41],array:[2],sing:[93],bass:[100]},fn=new Map(Object.entries(W3).flatMap(([t,e])=>e.map(n=>[n,t])));function _3(t,{set:e,box:n,ell:u,line:g,chain:b,form:c}){const i=fn.get(t),a="a0adb3",h="1d2933",r="e4a045",m="6dddc4";if(i==="cargo"){e(11),n("ad7d53",.17,-.056,-.054,.296,.183,.218,1),n("866246",.17,.036,-.054,.292,.004,.029,4),n("e7d9b3",.17,.04,-.054,.123,.005,.109,1);for(let p of[.074,.266])n(h,p,-.056,-.054,.019,.192,.222,4),n(r,p,.046,-.087,.027,.009,.031,5);for(let p=0;p<14;p++)n("292d3d",.13+.006*p,.044,-.067,.001+.002*(p%2),.002,.032,4);n("9e332e",.191,.044,-.025,.055,.002,.016,4)}if(i==="scan"||i==="radio"){e(14),n(h,-.026,-.061,0,.058,.163,.061,4),n("596069",-.026,-.06,-.03,.064,.109,.009,5);for(let p=0;p<6;p++)n("1a2832",-.026,-.093+.013*p,-.037,.052,.006,.008,4);if(n(a,-.026,.022,0,.066,.017,.074,5),i==="scan"){n("ad2828",-.026,.019,-.06,.075,.069,.133,4),n(h,-.026,.019,-.128,.066,.055,.011,4),n("ff452e",-.026,.019,-.135,.047,.008,.003,6),e(11),n("dfdbbb",.067,-.068,-.028,.106,.009,.076,4),n("a22728",.059,-.061,-.051,.088,.007,.014,4);for(let p=0;p<9;p++)n("1f2126",.033+.006*p,-.061,-.017,.003,.007,.02,4)}else g(h,[-.035,.03,-.013],[-.036,.182,-.011],.007,4),n(m,-.026,.003,-.034,.026,.011,.005,6)}if(i==="kettle"){e(14);const p=-.045;if(t===34){c(a,[[-.178,.037,.037,0,p],[-.018,.046,.046,0,p],[.019,.03,.03,0,p],[.046,.023,.023,0,p]],5,14),c("64402c",[[-.099,.042,.042,0,p],[-.072,.045,.045,0,p]],4,14),c(h,[[.018,.032,.032,0,p],[.022,.032,.032,0,p],[.024,.029,.029,0,p]],4,18),c("bc9154",[[.041,.025,.025,0,p],[.047,.024,.024,0,p],[.048,.019,.019,0,p]],5,18);for(const o of[-.102,-.072,-.021]){const k=o<-.09?.043:.0465;c("c69851",[[o,k,k,0,p],[o+.003,k,k,0,p]],5,16,null,!1)}}else g("744b2e",[0,-.076,.052],[0,-.077,-.056],.015,4),g("beb9ac",[0,-.077,-.056],[0,-.137,-.207],.008,5),u("9f9c8e",0,-.138,-.239,.058,.011,.047,5),u(t===45?"c2934d":"ab5621",0,-.13,-.239,.051,.013,.041,4)}if(i==="letters"){e(11);const p=t===87?"eee2bf":t===43?"4674be":"a85949";for(let o=0;o<4;o++)n(p,.107,-.076+o*.0085,-.031,.222,.008,.172,1,0,o*.008);if(n(t===87?"a64326":"f3cb8c",.051,-.045,-.088,.115,.002,.022,1),t===87)for(let o=0;o<6;o++)n("413323",.089,-.044,-.063+o*.016,.14+.038*on(o),.002,.005,4);if(t!==87)for(let o=-2;o<3;o++)n("e7b25a",.071,-.044,-.025+o*.018,.164,.002,.003,1)}if(i==="paper"){e(14);const p=t===103?"eab34a":"d3e0d5";for(let o of[-1,1])n(p,-.049,-.026,o*.031,.186,.072,.006,1,-.51*o),n(p,-.049+o*.031,.023,0,.087,.072,.004,1,0,0,-o*.79);if(n("a94736",-.049,-.035,0,.163,.013,.059,1),t===103){e(1),n("1c5357",0,.212,.176,.287,.312,.122,4),n("da9854",0,.163,.24,.238,.134,.046,4),n("ffe8ad",0,.169,.265,.081,.028,.005,1);for(let o of[-1,1])b("213e43",[[o*.104,.175,.154],[o*.116,.434,.085],[o*.12,.457,-.055],[o*.116,.307,-.125],[o*.139,.136,-.066],[o*.106,.114,.156]],.018,1)}}if(i==="sing"){e(14),g(h,[.036,-.132,-.04],[-.047,.016,.064],.018,4),u("433e42",-.055,.027,.071,.034,.032,.034,5,16,10);const p=new pe(-.083,.148,.104).normalize(),o=new pe(p.y,-p.x,0).normalize(),k=new pe().crossVectors(p,o),y=(l,s,f)=>new pe(-.055,.027,.071).addScaledVector(p,f).addScaledVector(o,l).addScaledVector(k,s).toArray();for(let l=-4;l<=4;l++){const s=l*.0065,f=Math.sqrt(.034**2-s*s),v=[];for(let d=0;d<=16;d++)v.push(y(f*so(d*Math.PI/8),f*on(d*Math.PI/8),s));b(l===0?"c18355":a,v,l===0?.0024:68e-5,5)}for(let l=0;l<12;l++){const s=l*Math.PI/6,f=[];for(let v=0;v<=10;v++){const d=v*.314159,x=.034*on(d);f.push(y(x*so(s),x*on(s),.033*so(d)))}b(a,f,53e-5,5)}g("c6884e",y(0,0,-.05),y(0,0,-.044),.019,5),g("675e50",y(0,0,-.204),y(0,0,-.199),.019,5)}if(i==="bass"){e(1);const p="874330";u(p,.079,.078,-.205,.162,.153,.042,4),u(p,-.01,.087,-.205,.163,.117,.044,4),g("c98252",[.045,.082,-.205],[-.558,.294,-.21],.037,4,8);for(const o of[.024,.073])n("221f20",o,.092-.35*o,-.247,.021,.064,.007,4,0,0,-.34);n("936743",.14,.047,-.247,.031,.06,.008,5,0,0,-.34);for(let o=-2;o<=1;o++)g("d9c694",[.142,.053+o*.009,-.251],[-.559,.303+o*.009,-.251],.0013,5);for(let o=0;o<10;o++)n("b69066",-.149-o*.036,.154+o*.0125,-.247,.004,.064,.006,5,0,0,-.34);b("453539",[[.157,.073,-.168],[.137,.393,.071],[-.087,.461,.054],[-.15,.402,-.065],[-.112,.116,-.208]],.019,4)}}const Gs=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t));function $3(t,e,n=0){const u=(t*e+n)%1;return Gs((u-.07)*5)*(1-Gs((u-.48)*4.2))}function X3(t,e,n,u,g,b=fn.get(t)){if(!b)return null;const c=e*(.946+.008*(t%13))+t*4.872,i=1-n;if(b==="drink"||b==="date")return _l(t,e,c,b,i,u,g);const a=i*$3(c,.153),h=i*(.5+.5*on(c*3.67)),r=i*(.5+.5*so(c*1.91)),m=b==="sing"||b==="bass",p=t>=102,o=b==="keys"||b==="kettle"||b==="mix"||b==="array",k=(e*.19+t%2*.5)%1,y=p&&k>.11&&k<.45;return{job:b,c,lift:a,beat:h,move:r,chat:y,active:i,lean:p?.015+.084*a:o?.262+.079*r:m?.028:.105+.093*h,pitch:b==="scan"?-.47*a:m?-.03:p?-.31+.28*a:o?-.49+.16*r:-.507+.32*a,yaw:b==="scan"?.61*so(c*.67)*(1-a):p?.087*so(c):.157*on(c*.87),turn:on(c*1.94)*(o||m?.137:.063),smile:p?.47:.03}}function Y3(t,e,n,u,g,b,c,i,a){const{id:h,mesh:r}=t,m=n?1:-1,{job:p,c:o,lift:k,beat:y,move:l,active:s}=u,f=r.scale.y,v=(S,D,q)=>i.set(S/r.scale.x,D/f,q/r.scale.z),d=(S,D,q)=>i.set(S,D,q).sub(r.position).applyAxisAngle(G3,-r.rotation.y).divide(r.scale);let x=0;if(Jl(t,n,u,g,i)){const{upper:S,fore:D}=t.shape,q=p==="bass"&&!n?Do(-.94,-1,.21):Do(m*.86,-1,.38);return c.copy(Dt(b,i,q,S,D)),0}if(p==="radio")return a;if(p==="sing")i.set(-.272,1.177+.38*y,-.286),x=1.242+1.51*y;else if(p==="kettle")i.set(-.177,1.101+.052*l,-.247),x=1.165+.097*on(o*2.1);else if(p==="mix"){d(26.744+.055*on(o*2.11+n),1.181+.021*y,n?-.256+.07*l:.239+.082*y);const S=n?k:0;i.lerp(g.clone().add(Do(.126,.011,-.04)),S),x=1.347+1.51*S}else if(p==="keys"){const S=Math.pow(.5+.5*on(o*22+n*3.4),2)*s;d(29.707+.053*l,1.136-.022*S,-11.75+m*.093+.079*on(o*3.07+n)),x=1.29}else if(p==="drink"||p==="date")if(p==="date"&&n===(h===35?0:1)){const S=h===35?-1:1;d(22.105+S*.069,.979+.044*on(e*1.28)+.014*S,1.912+.024*on(e*.94)),x=.951}else if(h>=104)v(-.208,.692,-.348-.057*l),x=.889;else return a;else return a;const{upper:w,fore:M}=t.shape,z=i.clone().sub(b);return z.length()>w+M&&i.copy(b).add(z.setLength(w+M)),c.copy(Dt(b,i,Do(m*.743,-1,.41),w,M)),x}const{sin:et,cos:Rn,exp:Z3,pow:l1,abs:f0,max:u0,min:D0,sqrt:Ws}=Math,ke=(t,e)=>Z3(-(t*t)/(e*e)),S0=[[-3,1,-46,-38],[0,22,-66,-15],[5,33,-74,-1],[14,47,-79,20],[27,57,-78,38],[44,64,-80,61],[66,69,-79,85],[84,73,-81,99],[105,74,-79,104],[122,74,-85,104],[148,76,-84,98],[165,73,-80,90],[181,66,-73,76],[198,46,-55,58],[210,23,-30,40],[215,1,4,7]];function f1(t){let e=0;for(;e<S0.length-2&&t>S0[e+1][0];)e++;const n=S0[e],u=S0[e+1],g=(t-n[0])/(u[0]-n[0]);return[1,2,3].map(b=>{const c=S0[u0(0,e-1)],i=S0[D0(e+2,S0.length-1)],a=(u[b]-c[b])/(u[0]-c[0]),h=(i[b]-n[b])/(i[0]-n[0]);return(1-g)*(1-g)*((1+2*g)*n[b]+g*(u[0]-n[0])*a)+g*g*((3-2*g)*u[b]+(g-1)*(u[0]-n[0])*h)})}function p1(t,e){const n=f0(t),u=ke(n-31,18),g=n-30.6,b=u0(0,1-(g/16)**2),c=e-109.6-.075*g;return 8.4*u*ke(e-109,13)-5.3*u*ke(e-108,6)-3.3*u*ke(e-126,8)-1.95*ke(g,10)*ke(c,6.5)-1.13*b*ke(c-5.6*b,2.5)-.93*b*ke(c+6.8*b,2.8)+1.01*b*ke(c-8.4*b-1.7,2.1)+.87*ke(n-20+.33*(e-52),4.25)*ke(e-52,12)-5.55*ke(n-39,24)*ke(e-86,21)-1.85*ke(n-33,21)*ke(e-65,24)+Oi(n,e,.973,.99)+1.15*ke(n,3.4)*ke(e-55,6)-5.1*ke(n,23)*ke(e-46,16)-3.7*ke(n-5,14)*ke(e-45,4)-4.6*ke(n,17)*ke(e-35,5)+1.55*ke(n,16)*ke(e-40,1.7)+2.2*ke(n,16)*ke(e-26,5)-2.8*ke(n,21)*ke(e-15,10)+2.4*ke(n-24,6)*ke(e-40,6)}function K3(t){const{position:e}=t.attributes,n=[];for(let u=0;u<e.count;u++){const g=f0(e.getX(u)),b=e.getY(u),c=e.getZ(u),i=D0(1,u0(0,(-c-30)/26)),a=ke(b-39.8,8.9)*ke(g,19)*i,h=ke(b-83,17)*ke(g-43,20)*i,r=ke(b-116-.11*(g-31),4.7)*ke(g-34,14)*i,m=178-72*(g/76)**2,p=.51*ke(b-m,11)*D0(1,u0(0,(-c-12)/27)),o=1-.22*r-.16*ke(b-2,8)-p;n.push(o,o*(1-.355*a-.096*h),o*(1-.133*a-.047*h))}return t.setAttribute("color",new Ye(n,3))}function A0(t,e,n,u,g,b){const c=new Dn(n.map(r=>new pe(...r))),i=c.getSpacedPoints(b),{normals:a,binormals:h}=c.computeFrenetFrames(b,!1);t.put(e,It(g,b,(r,m)=>{const p=Math.round(b*m),o=r*bn,k=u*(.025+.975*et(m*q0)**.63);return i[p].clone().addScaledVector(a[p],k*Rn(o)).addScaledVector(h[p],.6*k*et(o)).toArray()}))}function Q3(t){const{put:e,set:n,cable:u,sphere:g,box:b,loft:c,r:i,high:a}=t;n("face",1),c("neck",[[350,75,73,4],[412,87,67,3],[437,79,60,6],[453,68,55,8],[472,57,53,10],[491,51,48,12],[514,49,48,13],[536,51,51,15],[556,53,55,15],[588,51,53,11]],0,a?46:24,(p,o,k)=>{const y=ke(f0(et(k))-.46-.005*(o-469),.15)*ke(o-493,46);p[2]-=Rn(k)*4.5*y}),n("face",2),e("face",K3(It(a?192:112,a?142:96,(p,o)=>{const k=(p-.5)*bn,y=k-.36*et(k)-.05*et(2*k),l=-3+o*218,[s,f,v]=f1(l),d=Rn(y),x=-et(y)*(s-3.3*ke(l-32,25)-1.6*ke(l-126,20)+1.36*ke(l-67,15)-.94*ke(l-22,20)+.72*et(y)*ke(l-53,29)),w=d>0?f*l1(d,.76)+p1(x,l)*d:v*-d,M=u0(0,D0(1,(.43-d)*2.4)),z=M*M*(3-2*M),S=.5-x/209,D=.961-l/209,q=(2.25-.04*x)*ke(f0(x)-23,10)*ke(l-40,11)*u0(0,d);return[x,l+q-3.4*ke(w+32,27)*ke(l+3,12),w,S*(1-z)+(.5-Math.sign(x)*.239)*z,1-u0(.04,D0(.953,D*(1-z)+.662*z))]})));for(const p of[-1,1]){const{rim:o,shape:k}=Wi(p,!1),y=[],l=It(a?40:24,o.length-1,(s,f)=>{const v=-bn*s,d=Math.round(f*(o.length-1)),x=[];k(x,et(v),Rn(v),d);const w=o[d][2];return y.push(w*.69,w*.59,w*.52),[x[0]*994,89+(x[1]*1e3-89)*.936,x[2]*1e3-2]});if(e("skin",l.setAttribute("color",new Ye(y,3))),g("copper",[p*83,70,-7.5],[2.58,2.58,2.58]),a){const s=p*30.6+1.73,f=111.5,[v,d]=f1(f),x=Ws(1-(s/v)**2),w=d*l1(x,.76)+p1(s,f)*x;g("glint",[s,f,w-.16],[.73,.55,.44],void 0,9),g("glint",[s-1.53,f+.42,w-.15-.5*p],[.29,.31,.29],void 0,7)}if(a)for(let s=0;s<28;s++){const f=s/27,v=p*(18+28*f),d=106.8+7.15*et(q0*f)**.72+2.2*f,[x,w]=f1(d),M=Ws(1-(v/x)**2),z=w*l1(M,.76)+p1(v,d)*M;A0(t,"hair",[[v,d,z+.25],[v+p*f,d+.7,z-1.5],[v+p*f*2.2,d+2*i()+1.1,z-2.9]],.2,3,4)}}n("hair",2);function h(p,o,k=0){const y=Rn(p),l=et(o*q0/2),s=90+88*u0(0,y)+51*D0(0,y)-14*ke(f0(p)-1.29,.24)-5*ke(p-.03,.15)+2.4*et(7*p)+1.4*Rn(13*p)+.7*et(31*p),f=s+(215-s)*l,[v,d,x]=f1(f),w=(.8+5*D0(1,l*7)+k)*Rn(o*q0/2),M=-(v+w)*et(p),z=(y>0?d*l1(y,.76)+p1(M,f)*y:x*-y)-w*y;return[M,f+(9+k)*l,z+l*l*6]}e("hair",It(a?108:72,24,(p,o)=>h((p-.5)*bn,o))),g("hair",[0,139,75],[64,70,49]),g("hair",[-4,175,114],[54,51,51],[.24,.06,-.28],32),g("web",[0,167,102],[54,21,40],[.7,0,0]);const r=a?272:107;for(let p=0;p<r;p++){const o=((p+.83*i())/r-.5)*bn,k=i()*9,y=i(),l=[];for(let s=0;s<=9;s++){const f=s/9,v=et(f*q0),d=(.29+.13*et(4*o)+.08*et(o*12))*v*ke(o,1.32),x=h(o+d+.038*et(5*f+14*o)*v,f*.89,v*(.8+y*5.1));x[2]+=f**3*(84+k),x[1]+=v*k-f**5*14,s||(x[1]-=i()*5),l.push(x)}A0(t,p%5?"hair":p%10?"silk":"strand",l,.64+i()*(a?1.64:2.34),a?5:4,a?22:12)}for(let p=0;p<(a?86:31);p++){const o=[],k=i()*bn,y=i()*bn,l=p%7===0;for(let s=0;s<=12;s++){const f=s*.49+y,v=k+s*.095,d=49+i()*6+(l?8:0);o.push([-4+Rn(f)*d,175+et(f)*d*Rn(v),114+et(f)*d*et(v)])}A0(t,p%5?"hair":"silk",o,l?.51:1+2.5*i(),4,a?24:14)}for(const p of[-1,1]){for(let k=0;k<(a?46:20);k++){const y=i(),l=16*i(),s=9*i(),f=p*(69+y*4);A0(t,k%6?"hair":"silk",[[p*(44+y*6),181,-64+y*15],[p*(63+y*5),160,-53+y*20],[f,132,-39+y*19],[p*(75+y*3),104+l,-16+y*16],[p*(72+y*3),94+l,-10+y*32],[f,73+s,3+l]],.54+i()*1.25,4,a?16:9)}const o=[[[22,183,-78],[31,171,-88],[46,151,-82],[58,122,-72],[62,93,-65],[55,63,-68],[51,27,-62],[61,7,-55]],[[43,175,-67],[59,160,-70],[68,129,-60],[73,96,-46],[70,71,-43],[60,39,-58],[63,21,-52]],[[50,171,-65],[67,156,-49],[74,126,-35],[78,97,-25],[72,68,-22],[71,43,-30],[76,28,-38]],[[7,185,-77],[15,171,-91],[24,160,-91],[29,149,-89],[33,142,-84]]];for(let k=0;k<o.length;k++)for(let y=0;y<(k===3?p===1?0:3:a?10:5);y++){const l=(i()-.5)*5,s=(i()-.5)*47,f=3*i(),v=i()*bn,d=o[k].map(([x,w,M],z)=>{const S=z/(o[k].length-1),D=et(7*S+v);return[p*(x+l+D*2.4+(p===1?10*et(q0*S):0)),w+S*S*(s+(p===1&&k===0?34:0)),M-f+D*1.3]});A0(t,y%4?"hair":"strand",d,(.21+.61*i())*(k===3?.65:a?1:1.48),4,a?23:13)}}for(let p=0;p<26;p++){const o=(i()-.5)*120;A0(t,"hair",[[o*.7,153,92],[o,107,105-f0(o)*.31],[o,61,78-f0(o)*.21],[o*1.1,1+40*i(),64-f0(o)*.31]],.32+i()*1.5,4,10)}for(let p=0;p<(a?92:48);p++){const o=(p/(a?91:47)-.5)*2.44,k=p*541.49,y=.5+.5*et(k),l=3+7*y,s=[];for(let f=0;f<6;f++){const v=f/5,d=(1-v)**3,x=h(o-(.066*et(k)+.035)*d+.154*v+.014*Rn(5*v+k),.012+v*.201,1.27);x[1]-=l*d,x[2]-=(1.8+1.3*y)*d,s.push(x)}A0(t,p%5?"hair":"silk",s,.44+y*.43,3,a?11:7)}n("link",2);const m=-1;b("rubber",[m*75,67,11],[18,43,29],4,[.22,0,0]),b("alloy",[m*84,67,11],[4,39,24],1.8,[.22,0,0]),b("glass",[m*87,67,11],[4,36,22],1.8,[.22,0,0]),b("lamp",[m*89.2,67,9],[1,21,3],.4,[.22,0,0]);for(const p of[54,80])for(const o of[-5,5])g("copper",[m*89,p,11+o+(p-67)*.22],[1.15,1.35,1.35]);for(let p=0;p<5;p++)b("body",[m*89.5,61+2.5*p,15+p*.48],[1.3,1,5],.35);for(let p=0;p<2;p++){const o=m*(78+6*p);u(p?"body":"rubber",[[o,51,9],[o,33,11+p*5],[o*.9,-5,32+p*5],[o*.69,-58,29]],1.59,7),u("copper",[[o,45,9],[o,51,9]],2.26,8)}}const{sin:an,cos:tn,abs:z1}=Math,ht=(t,e)=>Math.exp(-(t*t)/(e*e));function _s(t,e){return(n,u,g)=>{const b=-an(g)*t,c=tn(g),i=-u,a=e?ht(i-125,61):ht(i-242,96),h=e?ht(i-295,52):ht(i-90,56)+.9*ht(i-360,49),r=.12*i+b*2.7+c*an(i*.016),m=h*(3.7*an(r)+1.8*an(1.63*r+2.6));if(n[0]+=t*(b*m+a*(e?3*b-2:4*b+3)),n[1]+=h*(b*5+an(g*3+i*.033)*3),n[2]+=(e?9:-7)*a-c*m,e){const p=ht(i-(116-21*b),58);n[0]*=1+.051*p-.033*ht(i-22,32),n[2]+=2.6*p}else n[0]*=1-.153*ht(i-419,130),n[2]+=ht(i-80,67)*(6+Math.max(0,-c)*13)+c*ht(i-419,125)*5}}function J3(t,e,n){const u=tn(n),g=-e,b=ht(g-214,56)*(3.4*an(.142*g+2.9*an(n))+1.5*tn(7*n-.046*g));t[0]-=an(n)*b,t[2]-=u*b+5*ht(g-172,62)}function ef(t){const{box:e,sphere:n,cable:u,set:g,loft:b,put:c,high:i}=t;g("shell",1);const a=[[20,144,103,7],[23,163,116,6],[45,154,111,6],[57,151,108,5],[68,146,104,4],[87,139,101,3],[108,133,96,2],[128,129,94,1],[140,132,97],[152,129,94],[167,133,99],[192,137,103],[216,146,111,-3],[242,153,119,-8],[269,159,126,-13],[293,160,125,-12],[316,158,118,-8],[343,154,110,-3],[365,159,101,2],[387,170,95,4],[409,165,89,5],[426,145,82,6],[446,107,74],[460,76,60]],h=(o,k,y)=>{const l=ht(k-115,65)*an(4*y+k*.064);o[1]+=l*7,o[2]-=tn(y)*l*3.5,tn(y)>0&&(o[2]-=ht(k-278,59)*ht(z1(o[0])-72,53)*13),o[2]-=ht(k-129,68)*Math.max(0,-tn(y))*8};b("coat",a,2.25,i?48:28,h),b("web",[[401,93,84,6],[438,85,82,7],[448,69,66,7],[454,64,63,8],[458,70,65,9],[465,68,67,8],[471,61,62,10],[487,60,61,11],[491,59,60,10],[492,44,47,12]],1.7);for(let o=0;o<5;o++){const k=Array.from({length:25},(y,l)=>{const s=bn*l/24;return[-63*an(s),466+o*5+3*an(3*s+.52*o),10-63*tn(s)]});u(o===1?"rim":"rubber",k,1.65,5,48)}const r=(o,k,y=0)=>{const l=(o-.5)*bn;return[-(96+9*k+y)*an(l),397+k*(107-39*tn(l)-10*tn(2*l))+an(5*l)*3*k,9-(104+k*10+y)*tn(l)]};c("coat",It(64,10,r));for(const o of[.04,.84,.93,1])u(o===.84?"rim":o===.93?"orange":"rubber",Array.from({length:33},(k,y)=>r(y/32,o,1)),o===1?3.5:o===.93?1.25:1.9);function m(o){const k=a.filter(([y])=>y>=45&&y<=387).map(([y,l,s,f=0])=>{const v=-Math.asin(o/l),d=[o,y,f-(s+2)*tn(v)];return h(d,y,v),d});return o?k.push([o,397,-91]):k.push([0,400,-98],[0,424,-104],[0,455,-108]),k}const p=m(0);u("rubber",p,8),u("alloy",p.map(([o,k,y])=>[o,k,y-6]),2.5),e("alloy",[0,446,-113],[10,17,6],2),e("body",[0,425,-115],[12,32,3],1);for(const o of[-1,1]){g("shell",1);for(let l=0;l<2;l++)u(l?"rubber":"rim",m(o*(22+l*3)),1.55);if(i)for(let l=0;l<p.length-1;l++){const[s,f]=[1,2].map(v=>(p[l][v]+p[l+1][v])*.5);e("rim",[o*8,s,f-1.5],[1.3,6,2])}for(let l=0;l<3;l++)e("tape",[o*(51+l*7),320-l*2,-129+l*2],[4,14,2],0,[.44,o*-.24,-.38]);e("web",[o*73,113,-76],[74,86,20],8,[.09,-o*.45,-o*.15]),e("rubber",[o*75,144,-86],[76,19,7],3,[.14,-o*.45,-o*.15]),e("copper",[o*54,144,-101],[19,3,3],1,[0,-o*.45,-o*.15]),g("rig",1);const k=[[o*113,68,-53],[o*101,178,-74],[o*90,287,-132],[o*112,382,-81],[o*131,425,-42],[o*131,434,33],[o*116,355,94],[o*102,170,81],[o*119,76,63]];for(let l=-3;l<=3;l++)u(l===0?"rubber":"web",k.map(([s,f,v])=>[s+l*5.4,f,v]),5.2);for(const l of[-1,1])u("rim",k.map(([s,f,v])=>[s+l*18.8,f,v-3]),1.1);for(const[l,s,f]of[[297,-131,.23],[213,-96,-.4]]){const v=o*(l===297?91:99);e("body",[v,l,s],[47,43,16],4,[f,0,.1*o]),e("alloy",[v,l,s-7],[42,34,6],2,[f,0,.1*o]),e("rubber",[v,l,s-11],[32,23,5],1,[f,0,.1*o]),e("web",[v,l,s-15],[34,12,5],1,[f,0,.1*o])}for(let l=0;l<4;l++)e("tape",[o*115,384+6*l,-87+3*l],[26,2,1],0,[.5,0,-o*.27]);const y=o<0?9:12;g("shell",y),b("coat",[[-314,31,38],[-276,53,56],[-250,61,57],[-236,54,57],[-207,56,58],[-171,56,61],[-151,59,64],[-109,61,67],[-68,66,72],[-21,70,82],[15,65,71,0,-5*o],[43,44,52,0,-13*o],[55,22,30,0,-24*o],[58,0,0,0,-31*o]],2.5,i?36:22,J3),b("orange",[[-149,65,68],[-120,67,69],[-65,71,77],[-19,75,86],[12,70,76,0,-3*o],[31,60,64,0,-10*o],[42,49,57,0,-14*o],[52,37,43,0,-21*o],[59,20,25,0,-30*o],[62,2,6,0,-37*o]],2.2),u("web",[[o*99,437,-14],[o*126,442,-13],[o*152,435,-11],[o*180,421,-10]].map(([l,s,f])=>[l-o*165,s-387,f]),5);for(let l=0;l<3;l++)u("rim",[[o*53,-180-10*l,-17],[o*54,-193-10*l,3],[o*55,-196-12*l,26]],1.2,4);b("web",[[-188,63,68],[-145,67,72]],1.4),b("tape",[[-176,66,70],[-156,68,73]],1.4);for(const l of[-1,1])u("rubber",[[-o*4,54,l*16],[o*43,23,l*40],[o*59,-46,l*52],[o*56,-143,l*43]],2.1);e("rubber",[o*73,-68,0],[9,85,67],4),e("web",[o*77,-68,0],[6,77,59],2);for(let l=0;l<3;l++)e("tape",[o*81,-58+l*12,0],[1,7,33],0,[.31,0,0]);if(e("orange",[o*81,-87,0],[2,3,41]),g("shell",y+1),b("coat",[[-245,39,41],[-218,43,40],[-205,46,47],[-177,47,48],[-141,49,53],[-111,54,57],[-83,55,59],[-56,55,58],[-39,54,57],[-21,51,54],[4,49,52],[25,39,41],[34,27,29]],2.5),b("rubber",[[-247,43,44],[-212,49,48],[-201,50,51]],1.2),e("web",[o*52,-103,-3],[16,124,73],7,[.02,0,-o*.05]),o===-1){e("body",[-60,-113,-5],[16,80,51],6),e("glass",[-70,-113,-5],[6,71,44],2);for(let l=0;l<7;l++)e(l<3?"lamp":"rim",[-74,-136+l*7,-9+l],[1,2,10+2*l])}g("gloves",y+2),b("web",[[-35,31,41],[-13,35,42],[5,34,36],[22,31,34]],1),u("rim",[[o*20,-24,-26],[o*27,-35,-11],[o*28,-36,15],[o*19,-37,33]],1.6,5),b("rubber",[[-92,5,29,0,-o*3],[-84,14,40,-1],[-73,17,43],[-51,23,43],[-38,26,40,0,-o*3],[-23,25,36,0,-o*2],[-7,23,31]],.54,i?24:12),e("web",[o*20,-49,0],[13,44,63],6);for(let l=0;l<2;l++)e(l?"rim":"coat",[o*27,-45-l*6,0],[2,3,43],1,[.165,0,0]);for(let l=0;l<4;l++){const s=(l-1.5)*20,f=[73,79,73,62][l],v=[80,83,79,72][l],d=[9.74,9.91,9.53,8.6][l],x=.76+.165*l,w=(M,z,S)=>[-v-M*f,d*z,d*z*.94,s+(l-1.5)*1.6*M,o*(3+S*x)];if(b("rubber",[w(1.055,0,-29),w(1.026,.59,-27),w(.953,.93,-24),w(.793,.89,-16),w(.736,.96,-14),w(.56,.94,-7),w(.473,1.01,-5),w(.35,.96,-3),w(.13,1.02,0),w(-.16,1.095,1)],.14,i?10:7),n("coat",[o*15,-v+3,s],[8,13,d*.9],[0,0,.12*o],i?13:7),i)for(const M of[.194,.241,.288]){const z=-v-M*f;u("web",[[o*8,z,s-6],[o*12,z,s],[o*8,z,s+6]],.82,4,5)}}b("web",[[-104,0,0,-35,-o*30],[-101,7,7,-36,-o*30],[-94,10,10,-38,-o*30],[-77,12,12,-44,-o*29],[-66,12,12,-43,-o*27],[-53,14,15,-36,-o*22],[-37,15,16,-27,-o*16],[-16,10,10,-17,-o*8]],.3,i?15:9)}g("rig",1),e("web",[0,264,-148],[180,27,13],5),e("body",[15,264,-158],[62,35,17],4);for(const o of[-6,4,32,37])e("alloy",[o,264,-166],[3,21,3]);e("orange",[17,264,-168],[13,21,4],1);for(let o=0;o<6;o++)e("rim",[54+o*5,264,-156],[1,20,2]);g("pack",1),e("web",[0,255,112],[241,317,93],25),e("rubber",[0,258,159],[213,300,63],19),e("body",[0,266,189],[181,264,32],13),e("coat",[0,268,205],[164,245,14],5);for(const o of[-1,1]){e("alloy",[o*94,258,196],[10,239,15],4),e("web",[o*120,232,132],[46,151,74],10);for(let k=0;k<4;k++)e("rubber",[o*124,197+21*k,164],[41,11,11],3);for(let k=0;k<5;k++)n("alloy",[o*75,162+50*k,213],[3,3,3],[],9)}for(let o=0;o<9;o++)e("rubber",[0,164+o*10,214],[128,7,8],2),e("rim",[0,166+o*10,218],[121,1.5,3]);e("orange",[0,313,214],[131,93,9],3);for(const o of[14,28,39])e("web",[o,284,219.5],[3,18,2]);for(const o of[276,292])e("web",[21,o,219.5],[14,3,2]);for(let o=0;o<12;o++)e("alloy",[-44+8*o,334,228],[1,3,2]);e("rubber",[0,322,222],[116,49,10],4);for(let o=0;o<12;o++)e(o<7?"lamp":"body",[-44+8*o,321,228],[5,14,4]);for(let o=0;o<3;o++)e("tape",[-44+16*o,284,220],[9,18,2],0,[0,0,-.42]);for(let o=0;o<2;o++){const k=o*31+20;u("alloy",[[k,399,164],[k,423,164]],11,10),u(o?"red":"rubber",[[k,424,164],[k+13,468,150],[121+o*8,419,81],[149,419-o*7,57],[149,415,-48],[140,372,-83]],5,8);for(let y=0;y<4;y++)u("body",[[k,424+y*4,164],[k,426+y*4,164]],7,7)}u("rubber",[[-69,398,152],[-69,526,154]],5,8),u("body",[[-69,514,154],[-69,565,154]],3,8),u("copper",[[-69,552,154],[-69,557,154]],4,9)}function tf(t){const{box:e,sphere:n,cable:u,set:g,loft:b,high:c}=t;g("pants",0),b("cloth",[[-103,53,55,11],[-95,99,78,13],[-85,149,105,13],[-73,174,119,14],[-56,183,126,14],[-37,184,128,13],[-12,181,127,11],[14,174,122,9],[37,165,117,7],[57,154,109,6],[70,140,99,5]],1.33,c?56:30,(i,a,h)=>{const r=Math.max(0,-tn(h));i[2]+=r*ht(a+53,62)*(ht(z1(i[0])-84,56)*13-ht(i[0],18)*8),i[1]-=r*ht(a+83,39)*ht(z1(i[0])-86,52)*24}),b("web",[[12,176,124,8],[15,179,126,8],[48,163,118,6],[52,159,114,6]]),e("rubber",[0,32,-117],[63,36,12],4),e("alloy",[0,32,-125],[47,25,6],3),e("body",[0,32,-129],[34,14,4],2),e("orange",[0,32,-132],[21,4,3],1),u("web",[[0,-89,-88],[0,-66,-107],[0,-42,-115],[0,12,-117]],2.1,5);for(const i of[-1,1]){e("cloth",[i*75,33,-102],[13,49,8],2,[.12,-i*.4,0]),u("rim",[[i*53,12,-112],[i*109,-8,-93],[i*159,-32,-53]],1.45);const a=[[i*34,-10,138],[i*71,-8,138],[i*103,-12,127],[i*123,-19,114]];u("web",a,5.4),u("rim",a.map(([h,r,m])=>[h,r+4,m+3]),1.1)}for(const i of[-1,1]){const a=i===-1?3:6;g("pants",a),b("cloth",[[-471,46,52],[-445,60,65],[-422,61,67],[-401,64,71],[-372,68,74],[-347,66,73],[-307,71,78],[-244,73,84],[-182,79,94],[-138,86,101],[-112,90,108],[-81,91,114],[-54,90,114],[-27,84,102],[0,71,85],[27,51,64]],1.74,c?40:24,_s(i,!1));for(const h of[-1,1])u("web",[[i*82,-103,29*h],[i*79,-206,29*h],[i*64,-305,29*h],[i*55,-367,21*h]],1.8,5);e("cloth",[i*98,-197,9],[25,126,106],10);for(let h=0;h<2;h++)e("web",[i*112,-174,37-53*h],[9,53,15],3),e("alloy",[i*117,-191,37-53*h],[5,12,12],2);e("web",[i*80,-181,9],[40,155,114],13,[.05,0,.03]),e("rubber",[i*101,-131,10],[12,50,113],5);for(const h of[-23,39])e("rim",[i*106,-149,h],[7,16,17],2);u("web",[[i*42,-36,-88],[i*60,-187,-64],[i*47,-345,-59]],2),g("pants",a+1),b("cloth",[[-414,44,43],[-332,47,55],[-306,51,59],[-283,53,61],[-256,51,61],[-209,54,62],[-164,61,68],[-105,64,69],[-68,62,66],[-37,57,63],[0,61,64],[26,52,46]],2.4,c?40:24,_s(i,!0));for(const h of[-92,-232]){const r=h===-92?69:58;b("web",[[h-12,r,r+4,6],[h-9,r+2,r+6,6],[h+9,r+2,r+6,6],[h+12,r,r+4,6]]),e("body",[i*(r+2),h,14],[9,24,41],4),e("rim",[i*(r+7),h,7],[4,16,15],1)}u("rim",[[i*44,-138,-44],[i*42,-203,-39],[i*40,-249,-40],[i*44,-300,-38]],2),e("web",[0,-19,-55],[108,126,43],21),e("body",[0,-16,-75],[89,92,18],8);for(let h=-2;h<=2;h++)e("rubber",[0,-17+15*h,-85],[72-9*z1(h),6,6],2);g("boots",a+2),b("rubber",[[-84,60,144,-64],[-73,67,146,-64],[-51,66,147,-64],[-33,65,138,-59],[-11,57,121,-47],[16,54,87,-20],[47,57,69,-3],[103,61,75,0],[116,60,68],[119,34,51]]),b("web",[[-54,67,147,-65],[-32,65,139,-60],[-12,60,124,-49],[24,54,81,-10],[87,62,77],[100,64,77]],1.3),b("rubber",[[-65,54,59,-146],[-59,61,68,-146],[-45,62,70,-145],[-34,59,66,-145],[-24,55,60,-142],[-18,51,56,-138],[-13,45,49,-129],[-10,34,37,-121],[-8,18,16,-113]],.8,c?36:20,(h,r,m)=>{h[0]-=i*3.5*tn(m),h[1]+=Math.max(0,(-h[2]-162)*.104)});for(const h of[-1,1])u("rim",[[h*41,-13,-86],[h*47,-22,-126],[h*49,-27,-167],[h*31,-29,-197],[0,-29,-205]],1.45,5),u("web",[[h*38,8,-95],[h*54,-21,-99],[h*64,-38,-72],[h*56,-35,12],[h*56,25,26]],3.2,5);u("web",[[0,86,69],[0,127,78],[0,138,60],[0,110,52]],6.5,6);for(let h=0;h<11;h++)e("rubber",[0,-86,-187+24*h],[h===0||h===10?78:105,11,15],3,[0,.04*i,0]);for(let h=0;h<6;h++){const r=2+h*15,m=-105+Math.min(42,11*h);for(const p of[-1,1])n("alloy",[p*33,r,m],[5,5,5],[],10),u("rubber",[[p*33,r,m],[0,r+6,m-21],[-p*33,r+9,m+5]],3.2)}}}function ca(t,e){const n=new pe,u=new pe;for(const g of t.children){if(g.userData.finish!=="cloth")continue;const{position:b,normal:c}=g.geometry.attributes;for(let i=0;i<b.count;i++){const a=b.getX(i)+e,h=b.getY(i),r=b.getZ(i)-.01;if(h<-.132||h>.015)continue;const m=.78*e0.smoothstep(Math.abs(r),.046,.094)*(1-e0.smoothstep(Math.abs(h+.046),.036,.081));n.set(.5*a,.44*(h+.028),r).normalize(),u.fromBufferAttribute(c,i).lerp(n,m).normalize(),c.setXYZ(i,u.x,u.y,u.z)}}}async function nf(t=1,e=!1,n=!1){const u=await new di().loadAsync("./cover/skin.webp");u.colorSpace=qa,u.anisotropy=8;const g=Sl(Pl(u),t,e);Q3(g),ef(g),tf(g),n&&(o2(g),a2(g));const b=g.finish(),c=b.bones;ca(c[0],0),ca(c[3],-it.hip),ca(c[6],it.hip);for(const r of[0,3]){for(const m of c[4+r].children)m.geometry.scale(.88,1,.915);for(const m of c[5+r].children)m.geometry.scale(.86,1,1);for(const m of c[9+r].children)m.geometry.scale(.835,1,.864);for(const m of c[10+r].children)m.geometry.scale(.862,1,.888);for(const m of c[11+r].children)m.userData.part==="gloves"&&m.geometry.scale(.96,1,.96)}const i=(...r)=>new pe(...r),a=i(0,-1,0);function h(r,m,p,o){const k=p.clone().sub(m);c[r].position.copy(m),c[r].scale.y=k.length()/o,c[r].quaternion.setFromUnitVectors(a,k.normalize())}c[0].position.y=c[1].position.y=it.pelvis,c[2].position.set(0,it.pelvis+it.chin,-.009);for(const r of[-1,1]){const m=r<0?0:3,p=i(r*it.hip,it.pelvis,0),o=i(r*it.stance,.0915,-.009+r*.015),k=Dt(p,o,i(r*.1,0,-1),it.thigh,it.shin);h(m+3,p,k,Ct.thigh),h(m+4,k,o,Ct.shin),c[m+5].position.copy(o),c[m+5].rotation.y=-r*.1;const y=i(r*it.shoulder,it.pelvis+it.clavicle,-.007),l=y.clone().add(i(r*.062,-Math.sqrt(it.upper**2-.062**2-.027**2),.027)),s=l.clone().add(i(r*.014,-Math.sqrt(it.fore**2-.014**2-.069**2),-.069));h(m+9,y,l,Ct.upper),h(m+10,l,s,Ct.fore),c[m+11].position.copy(s),c[m+11].rotation.set(.18,-r*.1,.035*r)}return b.root.updateMatrixWorld(!0),b}async function of({mesh:t,mat:e}){const{root:n,materials:u}=await nf(0,!0,!0),g=[[],[],[],[],[]];n.traverse(i=>{var x;if(!i.isMesh)return;const a=i.geometry,h=i.parent.userData.joint,r=a.attributes.position.count,m=i.material,{finish:p,part:o}=i.userData,k=p==="face"?1:m.map===u.orange.map?3:m.map?2:p==="lamp"?4:0,y=o==="support"||o==="pinch",l=y?o==="support"?19:20:p==="hair"||p==="silk"||p==="strand"?3:p==="skin"||p==="nail"||o==="face"&&p!=="copper"?2:m.metalness>0||p==="lamp"?4:1,s=new Float32Array(r*3),f=new Uint8Array(r*2),v=new Uint8Array(r).fill(k);for(let w=0;w<r;w++)if(m.color.toArray(s,w*3),f[w*2]=h,f[w*2+1]=l,y){const M=((x=a.attributes.color)==null?void 0:x.getX(w))??1;s[3*w]*=.69*M,s[3*w+1]*=.536*M,s[3*w+2]*=.455*M}else if((p==="skin"||p==="nail")&&(o==="hands"||o==="jersey")){const M=-a.attributes.position.getY(w),z=o==="hands"?e0.smoothstep(M,.018,.115):0,S=Math.abs(a.attributes.normal.getZ(w)),D=z*e0.smoothstep(S,.48,.96),q=z*Math.max(0,1-200*Math.min(Math.abs(M-.086),Math.abs(M-.108))),P=p==="nail"?1:.94-.3*D-.14*q;s[3*w]*=P*(.74-.04*z),s[3*w+1]*=P*(.67-.107*z),s[3*w+2]*=P*(.62-.095*z)}if(a.attributes.color){if(!y)for(let w=0;w<s.length;w++)s[w]*=a.attributes.color.array[w];a.deleteAttribute("color")}a.setAttribute("reflectance",new ot(s,3)),a.setAttribute("jointKind",new ot(f,2)),a.setAttribute("paintId",new ot(v,1)),g[o==="gloves"?0:o==="shell"||o==="rig"||o==="pack"?1:o==="hands"||y?3:o==="jersey"?4:2].push(a)});const b=g.flat(),c=_o(b);if(!c)throw Error("Incompatible character streams");return c.userData.wardrobe=n2(g),c.setDrawRange(...c.userData.wardrobe.street),t.geometry=c,t.frustumCulled=!1,b.forEach(i=>i.dispose()),e.uniforms.fit.value.set(1,1,1),e.uniforms.complexion.value.set(1,1,1),Object.assign(e.uniforms,{skinPlate:{value:u.face.map},weaveMap:{value:u.coat.map},wearMap:{value:u.orange.map}}),e.defines.LAN_HERO=1,e.side=Bn,e.needsUpdate=!0,c.index.count/3}const ye=(...t)=>new pe(...t),Oa=()=>new He,Ha=ye(0,-1,0),D1=()=>new Kt,{sin:se,cos:ve,PI:ut}=Math,Ve=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),$s={1:[1.015,.948,1.02],7:[.897,.924,.872],19:[.945,1.085,.871],21:[1.04,1.103,1.071],22:[1.055,.976,1.07],23:[.975,1.045,.987],25:[1.025,1.126,1.064],26:[1.015,1.084,1.029],27:[1.03,1.132,1.045],31:[.958,1.114,.902],33:[1.004,1.091,.981],34:[1.032,.957,1.029]},_i=new Set([2,4,5,22,23,26,27,30,32,33,34,35,36,39,40,41,43,45]),Ga=[["21494b","263340","e2af42","b36d45","21191b"],["706748","342f2d","d8d5ad","a26240","171419"],["8d3932","282f3b","f9c96d","c07c59","1b1514"],["302c46","1f2429","3cd7d9","b57149","17212c"],["6b2346","201f32","5be1bd","ca8a67","2d1529"],["262637","2e333b","f85b86","a96343","201b25"],["bc8148","262928","ffe674","b66b44","191418"],["5f7283","2d302b","eff7e7","ad6b4c","251a19"],["18594a","453736","e6c08b","d08761","241716"]],P1={102:["a03d3b","2a3039","f5bb6b","c97d56","271619"],103:["eab54c","374f62","b33c39","da9565","231716"],104:["426d75","242f35","bad5c4","ab6949","30231f"],105:["715771","36424d","e3be95","b67959","9e9588"],35:["4d6768","243139","ffcd98","ca8a67","291c25"],36:["913f44","232936","c9e2d8","b57149","171719"],86:["683c4d","1c2931","f1949a","bb7255","1a0d11"],87:["2c514d","1b2425","6de6c7","be7648","1b1916"],88:["1e2429","1b1e28","d93729","cc865c","271c18"],89:["78503a","343534","fcbd49","bd784d","241718"],90:["305663","233441","97ffdb","d99871","171315"],91:["323643","272329","f12828","9c5f47","1c1316"],93:["27252b","291c1b","ff69a6","b67c5d","5b112f"],1:Ga[1],60:["595a7b","292e3e","f6dda3","b76843","281821"],61:["376156","222635","c7e8df","a46646","241817"],62:["a5493b","452834","e8ab65","c68757","231718"],63:["7a664d","212b32","e8bd72","9b6041","161419"],80:["334065","202d43","d0aa61","ad7758","282023"],81:["934738","342839","decab5","9e6046","211e1d"],82:["d9c794","634549","4c7989","c27b56","2a1919"],83:["1b5667","233543","ffe9a9","955638","181420"],84:["926031","34363a","d8f5ef","995739","282220"],85:["234460","242839","cef1d1","b3704a","26191d"],55:["d3d7bf","32454e","619b88","b17456","373735"],56:["4d746c","2f373c","d6a862","af6644","261619"],57:["44568b","232a32","8ed1cc","ba7955","191715"],41:["416067","31303b","e6ce91","aa6648","201716"],42:["77634d","2b302e","e08d3b","986145","2d201d"],43:["692838","32232e","d8a956","bd7959","21191a"],44:["276378","243445","c5dfa6","a06443","1a1513"],45:["9a482b","402e23","d8bd7c","aa6741","261e1c"],46:["3b5746","333130","d09743","ab6c45","261d1c"],19:["87aca2","759b99","eed6b4","c89070","655c56"],20:["97bac3","232737","f8f1e4","b17352","211d19"],21:["3e5662","283445","fbc85d","a96948","777168"],22:["ce6b2b","26344c","eeeac8","b67d57","211a17"],23:["398481","1e494a","e7f9ec","ca8765","312522"],24:["785143","373639","e6b572","c47d55","221a19"],25:["e28433","343843","f4e6b9","b0805c","3e3530"],26:["303b40","394248","dd5448","a56545","221d17"],27:["324a53","243138","bfa382","955637","453b32"],28:["667a71","293533","f7ce80","bc8256","28201a"],29:["7d3831","423d3a","f7b141","ac6a43","191714"],30:["2e5356","293337","ec6856","ba805b","2e1d19"],31:["663f67","331f2b","fccf8a","c38864","958779"],32:["b0d6d3","609591","d9faef","d69667","241b17"],33:["8f2d31","35302d","ffdca7","b97450","231b17"]},$i=new Set(["check","array","credit"]);function Xs(t,e,n=!1,u=!1){const g=!!V0(e).seat,b=e>=60&&e<=73,c=e>=102||b||e>=74&&e<=82||[4,11,13,14,16,18,20,31,35,36,37,38,39,40].includes(e),i=[19,21,27,31,105].includes(e),a=e===19,h=e===33,r=e===23||e===32||e===55,m=c||r||a||h||[20,24,28,31].includes(e),[p,o,k,y,l]=P1[e]||Ga[t],s=e===55?!1:t%2===0,f=e===23||e===57||e<19&&[0,2,3,5,6,8].includes(t),v=e&&e!==103&&e!==7?w3(Hi(e,s)):y,d="392b24",x="1d1e22",w="c09462",M="11141b",z=[],S=[],D=[],q=[];let P=0;function R(G,U){return U!==1&&U!==13?U:U+(G===p?32:G===o?64:G===k?96:0)}function I(G,U,Y,W=3){if(n)return;W=R(G,W);const te=5,fe=new Je(W>=32?16777215:"#"+G),oe=z.length/3;let ee=ye(1,0,0);for(let K=0;K<U.length;K++){const ce=ye(...U[K]),re=ye(...U[Math.min(U.length-1,K+1)]).sub(ye(...U[Math.max(0,K-1)])).normalize();Math.abs(re.dot(ee))>.99&&ee.set(0,0,1);const ie=ye().crossVectors(re,ee).normalize();ee.crossVectors(ie,re).normalize();for(let ne=0;ne<te;ne++){const me=ne*2*ut/te,ge=Y[K],be=ce.clone().addScaledVector(ee,ve(me)*ge).addScaledVector(ie,se(me)*ge*.84);V(be.x,be.y,be.z,fe,W,.85+.12*ve(me));const Te=oe+K*te+ne,qe=oe+K*te+(ne+1)%te;K&&S.push(Te-te,qe-te,Te,qe-te,qe,Te)}}}function V(G,U,Y,W,te,fe=1){z.push(G,U,Y),D.push(W.r*fe,W.g*fe,W.b*fe),q.push(P,te)}function L(G,U,Y=1,W=12,te=null,fe=!0,oe=null){n&&(W=Math.min(W,Y===18?22:P===2?12:9)),Y=R(G,Y);const ee=new Je(Y>=32?16777215:"#"+G),K=z.length/3;for(let re=0;re<U.length;re++){let[ie,ne,me,ge=0,be=0,Te=1]=U[re];for(let qe=0;qe<W;qe++){const Ce=qe/W*ut*2,ze=se(Ce),at=ve(Ce),ct=[be+ze*ne,ie,ge-at*me];te&&te(ct,ze,at,re),V(...ct,ee,Y,oe?Te*oe(ie,ze,at):Te);let Ze=K+re*W+qe,ft=K+re*W+(qe+1)%W;re&&S.push(Ze-W,Ze,ft,ft,ft-W,Ze-W)}}if(!fe)return;const ce=K+W*(U.length-1);for(let re=1;re<W-1;re++)S.push(K,K+re,K+re+1,ce,ce+re+1,ce+re)}function A(G,U,Y,W,te,fe,oe,ee=1,K=10,ce=6){if(n){if(Math.max(te,fe,oe)<.017)return;ce=Math.min(4,ce),K=Math.min(7,K)}const re=[];for(let ie=0;ie<=ce;ie++){let ne=ut*(ie/ce-.5);re.push([Y+fe*se(ne),te*ve(ne),oe*ve(ne),W,U,.89+.11*se(ne)])}L(G,re,ee,K)}function T(G,U,Y){Y=R(G,Y);const W=new Je(Y>=32?16777215:"#"+G),te=U.attributes.position,fe=U.index.array,oe=z.length/3;for(let ee=0;ee<te.count;ee++)V(te.getX(ee),te.getY(ee),te.getZ(ee),W,Y);for(let ee of fe)S.push(oe+ee);U.dispose()}function N(G,U,Y,W,te,fe,oe,ee=1,K=0,ce=0,re=0){n&&Math.min(te,fe,oe)<.012||T(G,new kt(te,fe,oe).rotateX(K).rotateY(ce).rotateZ(re).translate(U,Y,W),ee)}function C(G,U,Y,W,te=1,fe=6){if(n&&W<.007&&te!==16&&te!==8)return;let oe=ye(...Y).sub(ye(...U)),ee=ye(...U).lerp(ye(...Y),.5);oe.lengthSq()<1e-9||T(G,new nt(W,W,oe.length(),n?4:fe,1,!0).applyQuaternion(D1().setFromUnitVectors(Ha,oe.normalize())).translate(...ee),te)}function H(G,U,Y,W=1){for(let te=1;te<U.length;te++)C(G,U[te-1],U[te],Y,W)}if(u){P=2;const G=e===0?"ef9824":{17:"b84224",18:"f0b542",39:"a5d2cf",40:"365965"}[e]||k;L(G,[[.111,.118,.135,.013],[.152,.125,.143,.01],[.195,.114,.132,.012],[.229,.089,.107,.014],[.252,.056,.065,.016],[.26,.012,.015,.017]],4,28,(Y,W,te,fe)=>{fe<3&&(Y[1]-=(1-fe*.33)*(.068-.091*Math.max(0,te)))});const U=(Y,W,te)=>{Y[1]+=.091*Math.max(0,te)};L(M,[[.036,.116,.137,.012],[.049,.121,.139,.012]],4,28,U),L("fce19e",[[.054,.122,.14,.012],[.062,.123,.141,.012]],5,28,U),L("172837",[[.073,.105,.127,-.006],[.094,.115,.139,-.007],[.141,.116,.14,-.008]],4,28,(Y,W,te)=>{te<0&&(Y[2]=.004)}),A(M,0,.151,-.113,.115,.01,.061,4,26,6);for(const Y of[-1,1])A(M,Y*.118,.103,.002,.012,.027,.028,4),A(w,Y*.126,.103,.002,.009,.018,.018,5),C(M,[Y*.094,.071,0],[Y*.071,-.014,-.042],.009,4),C("ffe7be",[Y*.038,.115,.147],[Y*.016,.115,.153],.008,5);if(N(M,0,.117,.155,.104,.033,.015,4),N("ff3514",0,.117,.164,.08,.013,.013,6),!e){for(const Y of[-1,1])P=Y<0?11:14,Fs(Y,!1,29,{ell:A,line:C});return J()}P=0}const j=e===7||e===103,B=s&&!j,_=B?.13:j?.142:.149,O=B?.151:j?.149:.17;L(o,[[-.107,.061,.064,.008],[-.094,.132,.096,.014],[-.067,.17,.119,.014],[-.034,.176,.124,.011],[.008,.171,.121,.007],[.036,.16,.109],[.095,.14,.094]],1,18,(G,U,Y)=>{const W=Math.exp(-(((G[1]+.049)/.053)**2));G[0]+=U*(B?.004:.001)*W,Y<0&&(G[2]-=Y*W*(.004+.009*Math.sin(2.8*U)**2))}),P=1;const $=c&&!r&&(t===4||t===5||t===7||t===8),Z=c&&!$||r,F={pos:z,idx:S,point:V,panel:R,form:L,ribbon:I,ell:A,box:N},E=z.length,X=(G,U,Y)=>{const W=Ve((G[1]-.385)/.085);G[1]-=(.006+.015*Y+.001*U)*W*W*(3-2*W),G[2]-=.003*Y*Y*W};L(p,[[m?-.021:.021,m?.181:.159,m?.135:.109,.007,0,.66],[m?-.012:.028,m?.183:.161,m?.137:.112,.008],[m?.003:.035,m?.181:.162,m?.133:.112,.007],[m?.019:.042,m?.176:.161,m?.127:.113],[.049,.16,.114],[.059,.159,.115,0,0,.76],[.072,.16,.116],[.086,_+.016,.108],[.102,_+.009,.108],[.113,_+.004,.106,0,0,.81],[.128,_+.008,.108],[.151,_,.105],[.166,_,.105],[.185,_+.007,.111],[.211,_+.012,.11],[.242,O-.005,.116,-.003],[.272,O+.003,.12,-.006],[.302,O+.008,.125,-.008],[.328,O+.009,.127,-.005],[.358,O+.012,.117],[.382,O+.017,.107],[.399,O+.016,.102],[.413,O+.01,.098],[.428,O+.006,.091],[.44,O-.011,.087],[.457,.121,.077],[.472,.089,.069],[.479,.071,.061]],1,32,(G,U,Y,W)=>{if(($||Z)&&G[1]>.385){X(G,U,Y);return}const te=(G[1]-.168)/.147,fe=Math.exp(-te*te),oe=se(10*U+1.1*Y+G[1]*32)*.004+ve(18*U-8*Y+G[1]*21)*.002,K=Math.exp(-(((G[1]-.125)/.079)**2))*.005*se(125*G[1]+6*U+3*Y+se(43*G[1]));if(G[0]+=U*K,G[2]-=Y*K,m){const re=1-Ve((G[1]-.015)/.105);G[0]*=1+.056*re,G[2]-=Y*re*(.012+.023*U*U)}G[1]+=fe*(.008*U*se(W*.887)+.006*se(U*5+W*.45)),G[2]-=Y*(oe+.0025*se(W*2.36))*fe,G[0]+=U*oe*.48;const ce=Math.exp(-(((G[1]-.315)/.079)**2))*Math.abs(U)**4;G[2]+=ce*(.007+.003*ve(155*G[1]+4*U)),G[0]-=ce*U*(.014+.004*se(113*G[1]-3*U)),B&&(G[2]+=.009*Y*Math.exp(-(((G[1]-.147)/.075)**2)),Y>0&&(G[2]-=.015*Math.exp(-(((G[1]-.284)/.055)**2+((Math.abs(G[0])-.067)/.052)**2))))}),m||L(x,[[.014,.182,.13,.005],[.057,.17,.123,.003]],4,20),$?(L(k,[[.46,.112,.074,0,0,.59],[.463,.112,.078,0,0,.9],[.466,.107,.077],[.47,.098,.075],[.475,.088,.071],[.479,.077,.067],[.48,.069,.062,0,0,.72],[.476,.062,.057,0,0,.52]],1,32,X,!1),n||L(p,[[.464,.111,.078],[.4655,.1085,.0778]],1,32,X,!1)):Z?e3(F,E,{coat:p,trim:k,fitted:B,neckline:X,far:n}):(L(p,[[.422,.101,.086],[.47,.094,.081],[.495,.085,.078],[.495,.063,.055],[.491,.049,.041]],1,20,null,!1),L(k,[[.481,.091,.081],[.488,.089,.08]],1,20,null,!1)),m||N(w,0,.044,-.121,.068,.042,.011,5),!a&&!c&&!r&&n3(F,E,{coat:p,trim:k,trouser:o,pack:t===1||!t,far:n});for(const G of[-1,1])m||(N(d,G*.15,.025,.013,.067,.104,.091,4),N(w,G*.15,.027,-.035,.033,.015,.013,5));if(!t||t===1){const G=(U,Y,W,te,fe,oe)=>{const ee=[[-1,.69],[-.955,.861],[-.83,.95],[-.56,.99],[.04,1],[.47,.99],[.743,.976],[.911,.91],[.976,.76],[1,.54]];L(U,ee.map(([K,ce])=>[W+K*fe,te*ce,oe*ce,Y,0,.84+.16*K]),1,28,(K,ce,re,ie)=>{K[0]=te*ee[ie][1]*Math.sign(ce)*Math.pow(Math.abs(ce),.46),K[2]=Y-oe*ee[ie][1]*Math.sign(re)*Math.pow(Math.abs(re),.53),K[1]+=.004*se(ce*4+ie)+.002*re})};G("343229",.153,.219,.144,.19,.084),G("57442f",.221,.196,.122,.119,.055),G(p,.219,.335,.138,.049,.048);for(const U of[-1,1])H("2b2520",[[U*.094,.082,.24],[U*.118,.113,.245],[U*.119,.272,.249],[U*.099,.309,.242]],.004,4),H("88745a",[[U*.096,.034,.196],[U*.134,.073,.195],[U*.144,.272,.188],[U*.136,.375,.19],[U*.095,.401,.184]],.0032,1),N("231e1b",U*.073,.31,.267,.022,.057,.014,4),N("997b52",U*.073,.287,.274,.024,.016,.008,5);for(let U of[-1,1])H(x,[[U*.1,.27,.181],[U*.106,.392,.134],[U*.125,.45,.024],[U*.113,.438,-.021]],.013,4),N(w,U*.103,.266,.264,.033,.034,.012,5),N(x,U*.103,.176,.264,.022,.142,.01,4);N(M,0,.209,.278,.149,.077,.009,4);for(let U=0;U<3;U++)N(U===0?k:"72e1cb",-.029+U*.032,.218,.286,.017,.039-U*.009,.008,6);for(let U=0;U<7;U++)N("807765",-.041+U*.014,.129,.274,.006,.017,.006,5);C(M,[.119,.39,.161],[.13,.55,.18],.004,4)}if(m&&(t===2||t===8)&&!a&&!h&&!r&&!$){const G=g?-.028:e===18?-.057:-.084,U=(Y,W,te)=>{Y[2]-=te*(.013+.029*W*W)+.003*ve(17*W),Y[1]+=.009*W+.018*Math.abs(W)**7};L(p,[[G,.192,.149,.009],[G+.026,.189,.143,.008],[-.018,.179,.136],[.03,.167,.123]],1,28,U),L(k,[[G+.006,.193,.152,.008],[G+.012,.193,.151,.008]],1,28,U)}if((t===4||t===6)&&e<19&&(H("432819",[[-.146,.09,-.08],[-.024,.248,-.14],[.054,.336,-.138],[.125,.434,-.074],[.121,.452,.022],[-.11,.084,.097]],.014,4),N("3e2c23",-.16,.058,-.058,.132,.147,.078,4,0,.48,-.16),N(w,-.182,.061,-.096,.04,.032,.014,5)),t===0){for(let G of[-1,1]){C("665539",[G*.143,.121,.163],[G*.143,.278,.163],.032,4,14);for(let U=0;U<6;U++)C(U%2?"352b1c":"8c6c45",[G*.143,.145+.013*U,.163],[G*.143,.152+.013*U,.163],.034,4,12);C(k,[G*.142,.274,.163],[G*.142,.287,.163],.028,5,12);for(let U=0;U<9;U++)N("cab382",G*.072,.12+.014*U,.263,.003,.007,.002)}for(let G=0;G<4;G++)H(G%2?"2e2722":"70482c",[[-.112,.366,.2],[-.069,.354-.012*G,.266],[.05,.332-.012*G,.265],[.11,.354,.218]],.0045,4)}if(L(v,[[.418,.09,.072,.002,0,.52],[.456,.076,.066,.007,0,.64],[.485,.063,.059,.011,0,.79],[.511,s?.052:.058,.052,.012],[.543,s?.048:.054,.053,.012,0,.84],[.567,.052,.057,.014,0,.75],[.588,.051,.055,.017,0,.66],[.614,.048,.051,.016,0,.54],[.642,.042,.034,.015,0,.49]],2,22,(G,U,Y,W)=>{W>=2&&(G[2]-=.00165*Y*Math.cos(7*U+G[1]*8))}),P=2,e!==103&&e!==7){const G=B3(e,s,i,n);L(v,G.rows,18,124,G.sculpt,!0,G.shade);for(const U of[-1,1])C3(U,v,L,n),s&&(A(w,.079*U,.064,-.004,.003,.005,.004,5),t>0&&!a&&!r&&(C(w,[.079*U,.064,0],[.081*U,.032,0],94e-5,5),A(k,.081*U,.032,0,.003,.006,.003,5)))}else{const G=(s?.059:.065)+.005*se(e*4.13),U=[[.001,.019,.027,-.047],[.005,.032,.045,-.039],[.023,G-.008,.063,-.024],[.042,G,.076,-.014],[.057,.066,.083,-.006],[.074,.073,.089,-.001],[.088,.078,.095,.002],[.105,.077,.094,.002],[.122,.079,.097,.001],[.142,.08,.096,.002],[.171,.077,.086,.004],[.2,.059,.066],[.214,.035,.038],[.22,.009,.01]],Y=[];for(let W=0;W<U.length-1;W++)for(let te=0;te<3;te+=n?3:1)Y.push(U[W].map((fe,oe)=>fe+((U[W+1][oe]??0)-fe)*te/3));L(v,Y,2,52,(W,te,fe)=>{if(fe<.1)return;const oe=Math.abs(W[0]),ee=W[1],K=(ce,re,ie,ne)=>Math.exp(-(((oe-ce)/ie)**2+((ee-re)/ne)**2));W[2]+=.009*K(.031,.104,.018,.012)-.006*K(.045,.079,.019,.018)-.003*K(.031,.12,.025,.008)-.003*K(.014,.047,.02,.016)-.005*K(.005,.022,.024,.011)+.002*K(.025,.056,.005,.009),W[0]*=1+(.069*se(e*2.975)+(h?.068:0))*K(.045,.063,.04,.038),W[2]-=.0036*ve(e*2.33)*K(.047,.072,.02,.023),W[2]-=.004*K(0,.088,.012,.02)+.002*K(.014,.066,.011,.008),W[2]+=.0017*K(0,.059,.0026,.0048)+.0023*K(.008,.034,.016,.0034),W[2]-=.0027*K(.022,.067,.005,.013)+.0018*K(.024,.054,.011,.013),i&&(W[2]+=.0023*K(.032,.09,.023,.004)+.0021*K(.023,.057,.0037,.014)),h&&(W[2]-=.0032*K(.032,.054,.016,.013))}),L(v,[[.065,.006,.008,-.091],[.069,.011,.012,-.093],[.075,.012,.016,-.094],[.081,.009,.014,-.094],[.091,.007,.011,-.092],[.104,.0065,.008,-.092],[.123,.01,.007,-.092]],2,18);for(let W of[-1,1]){let ee=function(){return i?"766354":"513126"};A(v,.077*W,.084,.003,.013,.026,.018,2),A("8f503b",.088*W,.082,.002,.005,.015,.009,2),I(v,[[W*.085,.062,.004],[W*.089,.077,.017],[W*.09,.095,.018],[W*.086,.107,.011],[W*.081,.106,-.004],[W*.08,.095,-.01]],[.0026,.0024,.003,.0031,.0024,.0012],2),I(v,[[W*.088,.068,.002],[W*.091,.084,.01],[W*.086,.094,.002]],[.0012,.0025,.0014],2),I(v,[[W*.004,.068,-.099],[W*.004,.061,-.097],[W*.0065,.049,-.096]],[.0011,.0016,.001],2),A(v,.011*W,.073,-.092,.006,.006,.008,2),A("57291d",W*.009,.068,-.099,.004,.0019,.0028,4);let te=[],fe=[],oe=[];for(let K=0;K<=12;K+=n?3:1){const ce=K/12,re=se(ce*ut),ie=.0165+.029*ce,ne=.101+.004*ce,me=-.092+.015*ce-.004*re;te.push([ie*W,ne+.0055*re,me-.001]),fe.push([ie*W,ne-.0046*re,me]),K%2===0&&oe.push([W*(ie+.004*ce),.119+.0053*re+.001*W,-.097+.017*ce])}L("ded0ba",[[-1,0],[-.7,0],[0,0],[.7,0],[1,0]].map(([K])=>[.103+K*.005,.0149,.005,-.084,.031*W]),7,24,(K,ce,re,ie)=>{const ne=(ce*W+1)*.5;K[2]=-.092+.015*ne-.004*se(ne*ut)-.0014*re,K[1]=.101+.004*ne+.0025*(ie-2)*Math.max(0,se(ne*ut))}),H(l,te,.00134,8),H("915343",fe,93e-5,12);for(let K=1;K<oe.length;K++){const ce=(s?.00245:.00322)*(1-.64*((K-1)/5)**2);C(l,oe[K-1],oe[K],ce,3)}if(H(i?"8d5b49":"995743",te.slice(1,-1).map(([K,ce,re])=>[K,ce+.0031,re+46e-5]),59e-5,12),!n)for(let K=1;K<12;K++){const[ce,re,ie]=oe[Math.floor(K/2)];I(K%4?l:ee(),[[ce,re-.0013,ie],[ce+W*.002,re+1e-4,ie-.002],[ce+W*.0045,re+.0023,ie-.002]],[45e-5,71e-5,8e-5],3)}if(!n)for(let K=3;K<12;K+=2){let[ce,re,ie]=te[K];C(l,[ce,re,ie],[ce+.0016*W,re+.0025,ie-.0018],52e-5,8)}s&&(A(w,.079*W,.058,-.004,.004,.008,.004,5),t>0&&!a&&!r&&(C(w,[.079*W,.059,0],[.081*W,.026,0],.0013,5),A(k,.081*W,.025,0,.004,.007,.004,5)))}if(A("351a18",0,.043,-.095,.02,.0034,.0021,11,18),n)A("904a42",0,.042,-.094,.02,.004,.0034,10,12);else{const W=.021+.0018*se(e*4.2);for(const te of[!0,!1]){const fe=[],oe=[];for(let ee=-9;ee<=9;ee++){const K=ee/9,ce=Math.abs(K),re=1-ce*ce,ie=te?.0021*re+.0016*Math.exp(-((ce-.32)**2)/.045):-.0031*re;fe.push([W*K,.0439+ie+7e-4*ce,-.0908-.0057*re]),oe.push((te?.00235:.00336)*Math.pow(re,.64)+3e-4)}I(te?s?"914039":"7e4034":s?"b45d55":"a65b48",fe,oe,te?9:10)}for(let te=-3;te<=3;te++)N("d9b9a1",te*.00325,.042+16e-5*Math.abs(te),-.0971+24e-5*te*te,.00314,.002,6e-4,15)}}if(!u){V3({who:e,female:s,aged:i,far:n,hair:l,form:L,ribbon:I});const G=i?"968979":t===4?"472338":t===8?"4b3020":"352825";if(s){if(t===0||t===6||t===2||h||r||i){const U=t===6?.205:.151;A(l,0,U,.107,.062,.061,.062,3,18,9);for(let Y=0;Y<13;Y++){const W=Y*ut*2/13;H(Y%4?l:G,[[.04*se(W),U+.044*ve(W),.097],[.063*se(W),U+.061*ve(W),.126],[.045*se(W+.49),U+.044*ve(W+.49),.156],[.008*se(W),U+.011*ve(W),.169]],.007,3)}C(k,[-.052,U-.039,.104],[.06,U+.008,.145],.004,5)}t!==6&&!i&&!r&&!h&&E3({id:t,who:e,hair:l,strand:G,far:n,form:L,ribbon:I})}}if(f&&!u){const G=[];for(let W=0;W<=20;W++){let te=ut*W/20;G.push([.094*ve(te),.113+.129*se(te),.006])}H(M,G,n?.007:.0046,4);const U=e%3===0?"c39967":e%3===1?"9caeb6":"be7852",Y=e%3===0?"62fadb":e%3===1?"88dcff":"ffc16e";for(const W of[-1,1]){if(A(M,W*.092,.099,-.008,.015,.029,.028,4,n?8:18),n){A(U,W*.104,.099,-.008,.005,.021,.021,5,8);continue}const te=(oe,ee,K,ce,re)=>T(oe,new nt(K,K,ce,32).rotateZ(Math.PI/2).translate(W*ee,.099,-.008),re),fe=(oe,ee,K,ce,re,ie=0,ne=ut*2)=>{const me=new Vn(K,ce,5,Math.max(6,Math.ceil(36*ne/(2*ut))),ne);T(oe,me.rotateZ(ie).rotateY(W*ut/2).translate(W*ee,.099,-.008),re)};te("20252a",.104,.023,.008,4),fe(U,.107,.0213,.0017,29),te("0b151c",.109,.0204,.003,4),fe("8d9393",.1106,.0176,55e-5,29),te("141c22",.111,.0157,.0016,30),fe(Y,.1119,.0123,64e-5,6,.44,ut*1.24),fe(U,.1119,.0123,57e-5,29,4.5,1.88);for(let oe=-2;oe<=2;oe++){const ee=.0022+.0019*(2-Math.abs(oe));N(oe===2?U:Y,W*.112,.099,-.008+oe*.0028,65e-5,ee*2,.0013,oe===2?29:6)}for(let oe=0;oe<3;oe++){const ee=ut*(.15+oe*2/3);A(U,W*.111,.099+Math.cos(ee)*.019,-.008+Math.sin(ee)*.019,.001,.0011,.0011,29,7,4)}for(let oe=0;oe<2;oe++)H(oe?U:M,[[W*.102,.111,-.021],[W*.092,.119+oe*.005,-.038],[W*.077,.116+oe*.005,-.055]],oe?.0012:.0023,oe?29:4),N(U,W*.078,.116+oe*.005,-.055,.003,.003,.006,29);for(let oe=0;oe<3;oe++)N(oe===2?U:"465458",W*(.093-oe*.001),.131+.005*oe,.003,.012,.0036,.012,29)}H(x,[[.09,.071,.01],[.094,.053,.089],[.043,-.077,.098],[.042,-.137,.152]],.004,4)}function Q(G,U,Y){for(let W=G;W<z.length;W+=3)z[W]*=U,z[W+2]*=Y}for(let G=0;G<2;G++){const U=G*2-1;if(P=3+G*3,!a){const ee=z.length,K=[[-.843,.056,.066],[-.829,.064,.067],[-.796,.064,.067],[-.774,.058,.061],[-.756,.062,.065],[-.72,.062,.067],[-.687,.063,.064],[-.65,.066,.073,.005],[-.612,.07,.079,.011],[-.57,.073,.077,.011],[-.539,.071,.072,.006],[-.517,.069,.068],[-.49,.063,.067],[-.473,.069,.069],[-.45,.068,.074,-.002],[-.433,.068,.076,-.004],[-.414,.072,.073,-.003],[-.39,.069,.072],[-.36,.073,.076],[-.337,.071,.079],[-.298,.076,.085],[-.254,.081,.093],[-.207,.083,.098],[-.163,.087,.103],[-.112,.089,.112],[-.076,.092,.114],[-.021,.088,.099],[.038,.074,.084]],ce=n?[0,1,3,5,7,9,11,12,14,15,16,18,20,22,24,25,26,27]:null;L(o,n?ce.map(ie=>K[ie]):K,13,20,(ie,ne,me,ge)=>{n&&(ge=ce[ge]);const be=se(ge*1.31+ne*6+me*4),Te=ge<6||ge>=11&&ge<20?1:.38,qe=-ie[1],Ce=Math.exp(-(((qe-.248)/.107)**2)),ze=Math.exp(-(((qe-.576)/.069)**2));ie[1]+=.008*be*Te,ie[2]+=.003*Te*se(11*ne+ge),ie[0]+=.002*be,ie[0]+=U*(Ce*.004-ze*.003)+.005*Ce*ne,ie[2]+=.009*ze-.006*Ce,qe>.49&&(ie[0]*=.971),qe<.075&&(ie[2]*=.93)}),m||(N("394444",.075*U,-.234,0,.036,.152,.126),N(o,.092*U,-.179,0,.018,.032,.122),N(k,.104*U,-.173,-.002,.007,.008,.094),L(x,[[-.487,.058,.068,-.009],[-.465,.07,.078,-.009],[-.432,.071,.082,-.009],[-.394,.071,.079,-.009],[-.379,.059,.067,-.009]],13,18)),P++,m||L(k,[[-.258,.069,.077,.005],[-.246,.07,.079,.005]],1,18);for(let ie=ee;ie<z.length;ie+=3){const ne=q[2*(ie/3)]===P,me=-z[ie+1]+(ne?Ct.thigh:0),ge=Ve((me-.135)/.26),be=Ve((me-.62)/.18);z[ie]*=1-ge*(B?.145:j?.082:.065)-.043*be,z[ie+2]*=1-ge*(B?.088:.04)-.024*be}P++;const re=z.length;if(c)t3(F,{trouser:o,trim:k,far:n,side:U});else{L(x,[[-.09,.061,.137,-.066],[-.08,.066,.142,-.067],[-.059,.065,.144,-.067],[-.054,.061,.139,-.067]],4,20),L(d,[[-.06,.064,.139,-.066],[-.038,.064,.139,-.066],[-.012,.062,.127,-.055],[.014,.052,.097,-.032],[.044,.055,.077,-.011],[.108,.061,.072],[.132,.058,.069]],4,20),A("292726",0,-.035,-.139,.056,.043,.066,4,14),L(x,[[.099,.064,.078],[.136,.063,.074]],4,16);for(let ie=0;ie<6;ie++){let ne=.01+ie*.017,me=-.119+.009*ie;for(let ge of[-1,1])C("9a8e6d",[ge*.026,ne,me],[-ge*.026,ne+.014,me+.006],.0028,1),A(w,ge*.026,ne,me,.004,.005,.004,5,6,4)}for(let ie=0;ie<6;ie++)N(M,0,-.085,-.16+ie*.035,.102,.009,.021,4)}Q(re,B?.86:j?.88:.94,1)}P=9+G*3;const Y=z.length,W=_i.has(e)||b&&t!==3&&t!==6||e>=74&&e<=79,te=[[-.164,.061,.067],[-.145,.064,.068],[-.122,.068,.073],[-.094,.073,.078],[-.073,.076,.082],[-.048,.077,.084],[-.025,.07,.077,0,-U*.003],[-.003,.071,.077,0,-U*.006],[.016,.06,.069,0,-U*.012],[.036,.051,.056,0,-U*.021],[.049,.042,.043,0,-U*.034],[.059,.012,.016,0,-U*.041]],fe=[[-.521,.038,.039],[-.492,.041,.043],[-.472,.043,.044],[-.458,.041,.042],[-.443,.046,.048],[-.421,.046,.049],[-.403,.051,.052],[-.374,.054,.056],[-.351,.056,.057],[-.332,.055,.057],[-.317,.056,.056],[-.307,.051,.054],[-.296,.055,.055],[-.286,.053,.054],[-.274,.055,.057],[-.263,.054,.056],[-.245,.058,.061],[-.233,.055,.058],[-.216,.058,.063],[-.201,.058,.061],[-.18,.063,.067]],oe=(ee,K,ce,re)=>{const ie=.46+.54*se(ee[1]*25)*se(ee[1]*25),ne=4*K+3*ce+1.57*re;ee[1]+=.0053*ie*se(ne),ee[0]+=.0028*ie*K*se(ne*1.41);const me=Math.exp(-(((ee[1]+.166)/.071)**2)),ge=Math.exp(-(((ee[1]+.249)/.067)**2)),be=Ve((ee[1]+.092)/.145);ee[0]-=U*.009*be,ee[1]-=.007*be*K*U,ee[0]+=K*(.0035*ge-.004*se(39*ee[1]+3*K+5*ce)*me),ee[2]+=.0032*ie*ve(11*K+5*ce+re)-.003*me,ee[1]+=.005*K*me,ee[0]+=ge*K*.0037*se(174*ee[1]+3*ce),ee[2]+=ge*ce*.0042*ve(174*ee[1]+5*K)};if(!n&&(H(o,[[-U*.016,.037,-.026],[U*.023,.014,-.034],[U*.064,-.05,-.038],[U*.056,-.12,-.036],[U*.047,-.167,-.033]],.0016),W))for(let ee=0;ee<10;ee++){const K=ce=>[.065*Math.sin(ce),-.18,-.068*Math.cos(ce)];C(k,K(ee*.627),K(ee*.627+.41),.001,1,4)}if(W?(L(v,[[-.544,.002,.002],[-.54,.014,.015],[-.533,.022,.023],[-.524,.025,.027],[-.516,.026,.029],[-.482,.029,.033],[-.448,.034,.036],[-.405,.04,.042],[-.368,.046,.048],[-.345,.047,.048],[-.325,.045,.046],[-.305,.04,.044,.001],[-.287,.039,.043,.003],[-.27,.041,.044],[-.246,.045,.046],[-.216,.048,.052],[-.184,.049,.056],[-.14,.053,.055]],14,18,(ee,K,ce)=>{const re=-ee[1],ie=(ne,me)=>Math.exp(-(((re-ne)/me)**2));ee[0]+=U*(.003*ve(8*re)+.004*ie(.35,.04))+.002*K*ie(.228,.024),ee[2]+=.005*ie(.289,.032)-.004*ie(.213,.04)+.0012*se(K*4+ce*5-re*29),ee[1]+=.004*ie(.344,.038)*K}),L(p,[[-.192,.061,.065],[-.184,.064,.067],[-.178,.059,.062],...te],1,22,oe),L(k,[[-.186,.044,.049,0,0,.65],[-.194,.05,.055,0,0,.75],[-.196,.063,.068],[-.192,.066,.071],[-.18,.067,.072],[-.174,.066,.071],[-.172,.061,.067]],1,22,(ee,K,ce)=>{const re=2*ce+5*K;ee[1]+=.0037*K+.0022*se(re),ee[2]+=.0012*se(4*K+ce)-.003},!1)):(L(p,[...fe,...te],13,22,oe),L(k,[[-.155,.069,.074],[-.143,.072,.076]],1,18)),!m&&!W){N(M,.07*U,-.096,0,.012,.055,.08,4);for(let ee=0;ee<3;ee++)N(ee===0?"cabf99":k,.077*U,-.082-.013*ee,0,.004,.007,.041)}if(P++,W||L(a?k:p,[[-.255,.034,.037],[-.249,.039,.041],[-.239,.04,.042],[-.218,.044,.046],[-.214,.042,.044]],1,18),W||L(o,[[-.249,.04,.042],[-.245,.041,.043]],1,18),G===0&&!a&&!h&&!W&&(N(x,0,-.21,-.039,.051,.047,.022,4),N("89dfcd",0,-.21,-.051,.038,.028,.004,6)),Q(Y,B?.8:j?.878:.887,B?.831:.91),P++,u){Fs(G?1:-1,n,4,{ell:A,line:C});continue}if(v1.has(fn.get(e))){if(X1({j:G,job:fn.get(e),far:n,skin:v,pos:z,point:V,idx:S,ell:A,box:N,line:C}),n&&!G&&$i.has(fn.get(e))){const ee=z.length/3,K=new Je("#618073");for(const ce of[.025,.189])for(const re of[-.094,.016])V(ce,-.043,re,K,6);S.push(ee,ee+1,ee+2,ee+2,ee+1,ee+3)}continue}if(!Ql({id:e,job:fn.get(e),j:G,far:n,skin:v,add:T,ell:A,pos:z,idx:S,point:V})){if(h&&G===1){s3({far:n,skin:v,form:L,add:T,ell:A,pos:z,idx:S,point:V});continue}if((fn.get(e)==="drink"||fn.get(e)==="date")&&G===(e===36?0:1)){Wl({id:e,j:G,far:n,skin:v,form:L,add:T,ell:A,pos:z,idx:S,point:V});continue}if(b){if(z2({id:t,j:G,far:n,skin:v,form:L,add:T,ell:A,line:C,join(ee,{p:K,indices:ce,weight:re,shade:ie}){const ne=z.length/3,me=new Je("#"+ee);for(let ge=0;ge<re.length;ge++)V(K[ge*3],K[ge*3+1],K[ge*3+2],me,re[ge]?20+32*re[ge]:19,ie[ge]);for(const ge of ce)S.push(ne+ge)}}),e<=63){const ee=q.length;X1({j:G,job:"probe",far:n,skin:v,pos:z,point:V,idx:S,ell:A,box:N,line:C});for(let K=ee+1;K<q.length;K+=2)q[K]!==2&&(q[K]=17)}continue}if(e===1){if(X1({j:G,job:"fibre",far:n,skin:v,pos:z,point:V,idx:S,ell:A,box:N,line:C}),!G&&!n){const ee=[];for(let K=0;K<=21;K++){const ce=K/21*2*ut;ee.push([-.087-.017*se(ce),-.196-.075*ve(ce),.034+.074*se(ce)])}H("ed731a",[ba.toArray(),[.021,-.067,-.083],[.006,-.081,-.066],[-.033,-.125,.001],[-.072,-.142,.071],...ee.slice(3)],.004,4),C("f4db9e",ba.toArray(),[.08,-.066,-.084],.0021,5),C("62dafa",[.08,-.066,-.084],[.091,-.066,-.086],.0018,6)}continue}if(n){m3(G,v,L);continue}if(e){v3(G,v,(ee,{p:K,indices:ce,weight:re,shade:ie},ne)=>{const me=z.length/3,ge=new Je("#"+ee);for(let be=0;be<re.length;be++)V(ne*K[be*3],K[be*3+1],K[be*3+2],ge,28+re[be]*32,ie[be]);for(let be=0;be<ce.length;be+=3)S.push(me+ce[be],me+ce[be+(ne===1?1:2)],me+ce[be+(ne===1?2:1)])},A);continue}L(v,[[-.09,.013,.035],[-.079,.02,.041],[-.059,.024,.043],[-.034,.025,.038],[-.009,.026,.031],[.019,.025,.029]],2,14);for(let ee=0;ee<4;ee++){let K=(ee-1.5)*.018,ce=-[.15,.161,.154,.134][ee];const re=-U*(.024+.009*se(ee+.51)),ie=0;I(v,[[0,-.06,K],[U*.002,-.078,K],[-U*.004,ce+.033,K],[-U*.013,ce+.013+ie*.45,K],[re-U*ie,ce+ie,K+.003]],[.011,.0091,.0084,.0081,.0068],2),A(v,re-U*ie,ce+ie,K+.003,.0072,.0078,.007,2,7,4),A("d79d81",re-U*ie+U*.004,ce+.004+ie,K+.003,.0049,.0052,.0053,2,7,4),A(v,.001*U,-.076,K,.0094,.009,.0092,2,7,4),I(v,[[U*.018,-.023,K*.6],[U*.022,-.046,K*.8],[U*.015,-.074,K]],[.0013,.0021,.0011],2)}H(v,[[-.016*U,-.029,-.023],[-.024*U,-.051,-.039],[-.039*U,-.079,-.033]],.011,2),A(v,-.039*U,-.079,-.033,.011,.011,.011,2,7,5)}}if(P=2,i)for(let G of[-1,1])for(let U=0;U<4;U++)C("847669",[G*.068,.154+U*.004,-.061],[G*.078,.103+U*.007,-.046],.0013,3);if([21,24,28,31,105].includes(e)){for(let G of[-1,1]){const U=[];for(let Y=0;Y<=20;Y++){const W=Y*ut*.1;U.push([G*(.033+.026*ve(W)),.103+.019*se(W),-.106+.007*ve(W)])}H(i?w:M,U,.00165,5),C(M,[G*.059,.106,-.098],[G*.085,.108,.008],.0019,4)}C(w,[-.008,.107,-.11],[.008,.107,-.11],.0019,5)}if([21,22,25].includes(e)){const G=e===21?"efdfb7":"e79c2f";L(G,[[.148,.108,.123],[.169,.105,.117],[.213,.095,.105],[.248,.063,.073],[.257,.026,.038]],4,26),A(G,0,.154,-.054,.118,.009,.126,4,24);for(let U of[-.038,0,.038])H(G,[[U,.197,-.105],[U,.247,-.061],[U,.263,0],[U,.241,.073]],.006,4);N(M,0,.186,-.114,.061,.029,.005,4);for(let U of[-1,1])N(k,U*.012,.186,-.119,.006,.021,.004,4,0,0,-.24);P=1;for(let U of[-1,1])H(k,[[U*.109,.079,-.084],[U*.103,.323,-.121],[U*.114,.436,-.027],[U*.104,.316,.104],[U*.103,.104,.092]],.016,1);L(k,[[.098,.179,.122],[.13,.177,.118]],1,24)}if([26,29,30].includes(e)&&(L("782a27",[[.147,.094,.098],[.181,.093,.106],[.219,.072,.085],[.239,.04,.05],[.246,.008,.008]],1,28),A("842c24",0,.146,-.082,.099,.008,.087,1,22),N("ebb877",0,.183,-.105,.031,.008,.004,5)),e===23&&(H(M,[[.109,.091,-.014],[.099,.063,-.074],[.059,.048,-.109],[.026,.045,-.116]],.0023,4),A(x,.021,.045,-.116,.009,.005,.006,4)),e===22)for(let G of[-.084,.084])A("eee9de",G,.079,-.002,.01,.015,.009,4);if(r||e===24||e===28){P=1;for(let G of[-1,1])H("265862",[[G*.09,.465,-.035],[G*.078,.391,-.119],[0,.276,-.16]],.005,1);N("e0dbc4",0,.224,-.159,.074,.106,.007,4),N(r?"187771":"662416",0,.261,-.164,.071,.019,.003,4),N("66513a",-.012,.226,-.165,.027,.03,.003,4);for(let G=0;G<3;G++)N("354445",0,.204-G*.008,-.164,.055,.003,.002,4)}if(a){P=0;for(let Y=0;Y<3;Y++)A(Y===1?"8ea5a5":"e8dbbe",.014*se(Y),.088+Y*.101,.439+Y*.06,.365-Y*.023,.146,.228,1,22,11);const G=new t0(1,1,40,29),U=G.attributes.position;for(let Y=0;Y<U.count;Y++){const W=U.getX(Y)*2,te=U.getY(Y)+.5,fe=.024*se(18*W+3*te)+.011*se(27*te-6*W);U.setXYZ(Y,W*.445,.152-.326*W**4-.069*te+fe,.069-1.067*te+.036*se(4*W))}T("486e79",G,1);for(let Y of[0,2,3]){const W=[];for(let te=0;te<=40;te++)W.push(ye().fromBufferAttribute(U,Y*41+te).toArray());H(Y?"c9a87c":"c3d4c6",W,Y?.0035:.011,1)}P=13;for(let Y of[-.094,-.165])L("f5eaca",[[Y-.012,.064,.065],[Y+.012,.065,.065]],1,14);N("2382c6",.036,-.123,-.058,.035,.047,.031,4),H("3e8db9",[[.037,-.115,-.064],[.048,-.183,-.051],[.043,-.268,-.031],[.08,-.359,.024]],.006,4)}if(h){P=2,L("352c2a",[[.135,.094,.109],[.173,.098,.107],[.213,.089,.096],[.239,.064,.071],[.248,.015,.018]],1,30);for(let G=0;G<24;G++){const U=G*ut/12;for(let Y of[-1,1]){let W=[];for(let te=0;te<6;te++){const fe=te*ut*.1,oe=U+Y*.86*fe,ee=ve(fe);W.push([.102*ee*se(oe),.14+.115*se(fe),-.114*ee*ve(oe)])}H("a49b82",W,86e-5,1)}}P=1;for(let G of[-1,1])H("e6ba7c",[[G*.119,.269,-.127],[G*.091,.396,-.115],[G*.092,.469,-.019],[G*.08,.482,.042]],.012,1);L("c19860",[[-.311,.241,.182,-.012],[-.251,.232,.178,-.012],[-.153,.222,.174,-.009],[-.081,.213,.166,-.005],[-.035,.202,.152,-.005],[.073,.182,.132,-.01]],1,28,(G,U,Y)=>{G[2]+=.01*se(16*U)}),N("d1ae76",0,.186,-.147,.264,.282,.018,1,-.08),N("77382c",0,.31,-.169,.262,.012,.012),N("ad7f4a",.008,.058,-.173,.159,.127,.019),N("eecfa2",.008,.115,-.179,.16,.009,.006)}if(e===7){P=14,N("264837",-.023,-.083,-.021,.132,.023,.093,4),N("132328",-.024,-.102,-.021,.055,.022,.05,4);for(let G=0;G<6;G++)N("a7a695",-.045+G*.008,-.115,-.02,.004,.005,.051,5);for(let G=0;G<3;G++)N("91f36c",.007,-.099,.014-G*.011,.006,.005,.005,6)}if(e===26&&(P=14,C("326157",[-.046,-.056,-.13],[-.046,-.056,.104],.048,5,18),C(w,[-.046,-.056,.099],[-.046,-.056,.15],.044,5,18),C("dfc199",[-.046,-.056,-.061],[-.046,-.056,-.054],.05,5,18)),e===27){P=14,C("8d897b",[0,-.071,.048],[0,-.071,-.203],.012,5);for(let G of[-1,1])H("aaa394",[[0,-.071,-.201],[G*.023,-.071,-.214],[G*.023,-.071,-.242]],.009,5)}if([20,24,28].includes(e)){P=14,N("675546",-.066,-.124,.032,.191,.247,.017,4),N("e8dcb8",-.066,-.124,.018,.178,.234,.009,1);for(let G=0;G<13;G++)N(G?"626261":"7e241f",-.069,-.03-G*.014,.012,.116+.032*se(G),.0031,.003,4)}return e&&!a&&d2(z,q,B,j),u||_3(e,{set:G=>{P=G},box:N,ell:A,line:C,chain:H,form:L}),J();function J(){const G=new wt;G.setAttribute("position",new Ye(z,3)),G.setIndex(S),G.computeVertexNormals();const U=Y=>{const W=new fi(Y.length,3);for(let te=0;te<Y.length;te++)W.array[te]=Sr.toHalfFloat(Y[te]);return W};return G.setAttribute("normal",U(G.attributes.normal.array)),G.setAttribute("reflectance",U(D)),G.setAttribute("jointKind",new C0(q,2)),G.boundingSphere=new g0(ye(0,.9,0),1.25),G}}const af=`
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
 ${b2}
 #endif
 bool portrait=kind==18.;
 #ifdef LAN_HERO
 portrait=paintId==1.;
 #endif
 ${U3}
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
 ${s2}
 if(j==11||j==14){
    // Close the free fingers into a loose fist in the running cycle.
    ${g3}
 }
 }
 #endif
 ${x2}
 ${b3}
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
    float h=j<9?${Ct.thigh}:${Ct.upper},r=j<9?.088:.069,d=-p.y-h;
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
    vec3 centre=fore[3].xyz-fore[1].xyz*${Ct.fore};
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
}`,sf=`
vec3 sun=normalize(vec3(-.84,.41,-.32)),sunlight=vec3(4.,2.6,1.4);
float lamp=0.,shed=0.,flicker=1.,supply=1.,time=0.;
vec3 front=vec3(0.,0.,-1.);
float sunVisibility(vec3 p,vec3 n){return .3;}
vec3 probeGI(vec3 p,vec3 n,float s){return vec3(.2,.25,.28);}
vec3 skyBounce(vec3 n){return vec3(.22);}
vec4 roadLight[10];
vec3 roadFlux(vec4 s,vec3 L,float q){return vec3(0.);}
`,rf=`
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
${O3}
${k3}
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
}`;function xn(t,e,n=0,u=0,g=0){return t.makeRotationFromEuler(new Zt(n,u,g,"YXZ")).setPosition(e)}function yn(t,e,n,u){const g=n.clone().sub(e),b=g.length()/u;return t.makeRotationFromQuaternion(D1().setFromUnitVectors(Ha,g.normalize())).scale(ye(1,b,1)).setPosition(e)}function Pa(t,e,n,u){const g=t.material.uniforms;if(g.left)for(const b of[5,8]){const c=n[b].elements,i=Math.max(0,c[13]-.091)+u,a=Math.exp(-13*i);(b===5?g.left:g.right).value.set((c[12]-.062*c[8])*e.scale.x,(c[14]-.062*c[10])*e.scale.z,a)}}function Xi({mesh:t,rig:e,shadow:n,mat:u},g,b,c){const i=g.bike,a=i.seat??1,h=se(ut*a),r=i.side||-1,m=i.phase==="mount"&&i.clock<i.approachTime,p=m?i.clock*ut*2.62:0,o=i.pedal?.965:.83,k=Ve(Math.abs(i.speed)*1.63),y=ye(r*.189*h,it.pelvis+(o-it.pelvis)*a+.052*h,a*(i.pedal?.145:.105));i.pedal&&(y.y-=.065*(1-k)*a,y.x+=.009*se(i.crank)*k);const l=m?g.yaw:i.yaw;t.position.copy(g.p),t.rotation.set(i.grade||0,l,i.lean,"YXZ");const s=a*((i.pedal?-.264:-.192)+Ve((i.acceleration||0)*.012,-.072,.045))-.13*h;xn(e[0],y),xn(e[1],y,s),xn(e[2],ye(0,.54,0).applyMatrix4(e[1]),-.04,i.bar*.48);for(const f of[-1,1]){const v=f===-1?0:3,d=ye(f*.093,y.y-.003,y.z-.021),x=ye(f*.195,.524,-.196),w=ye(f*(.286-.085*k),.094+.266*k,.086-.128*k);i.pedal&&(w.set(f*.148,.403+f*.167*ve(i.crank),.078+f*.167*se(i.crank)),f===r&&w.lerp(ye(f*.255,.094,.076),1-k)),i.sky&&(a<1&&(w.lerp(ye(f*.107,.094+.072*Math.max(0,f*se(p)),f*.194*se(p)),1-a),f!==r?(w.y+=.503*h,w.z-=.136*h):w.x+=f*.166*h),x.copy(Dt(d,w,ye(f*.075,0,-1),it.thigh,it.shin))),yn(e[3+v],d,x,.437),yn(e[4+v],x,w,.402),xn(e[5+v],w,0,-.113*f);const M=ye(f*it.shoulder,it.clavicle,-.007).applyMatrix4(e[1]),z=Vl(i,f,t.scale,ye());a<1&&z.lerp(ye(f*.251,y.y-.083,-f*.159*se(p)),1-Ve(a*1.86));const S=Dt(M,z,ye(f*.91,-1,.41),it.upper,it.fore);yn(e[9+v],M,S,.283),yn(e[10+v],S,z,.24),e[11+v].makeScale(1/t.scale.x,1/t.scale.y,1/t.scale.z).multiply(Oa().makeRotationY(i.bar)).setPosition(z)}u.uniforms.firstPerson.value=b?0:1,u.uniforms.afterDark.value=Number(c)||0,u.uniforms.affect.value.set(0,.14,0,.8),u.uniforms.expression.value.set(0,0,0,0),Pa(n,t,e,0),n.material.uniforms.strength.value=.62,n.position.copy(g.p),n.position.y+=.01,n.rotation.y=l}const la=t=>.091*(ve(t)-1)+Math.max(.069*se(t),-.193*se(t));function Ys(t,e,n,u,g,b,c,i){var xo,_0,Pn,y0,w0,On,e1,i0,k0,t1,yo;const{id:a,mesh:h,mat:r,rig:m,shadow:p,shape:o}=t;if(!a&&!e){h.visible=p.visible=!1;return}h.visible=p.visible=!0;const k=t.extra,y=!a;k&&(u+=k.route.offset);const l=u+a*3.736,s=k?k.pose.activity==="dance"&&k.pose.focus>.35:g>.5&&(a===3||a===4||a===39||a===40);if(y){const ue=(xo=h.geometry)==null?void 0:xo.userData.wardrobe;ue&&h.geometry.setDrawRange(...e.daily?e.daily.kind==="eat"?ue.eat:ue.rest:ue.street)}if(y&&e.daily)return r2(t,e,g,xn,yn,Pa);if(y&&e.bike)return t.lastFootPos=null,Xi(t,e,n,g);y&&(h.rotation.x=0,h.rotation.z=0);const f=y?null:(k==null?void 0:k.pose)||V0(a,u,g);if(f&&((Pn=(_0=e==null?void 0:e.daily)==null?void 0:_0.foreground)!=null&&Pn.call(_0,f.x,f.y||0,f.z))){h.visible=p.visible=!1;return}const v=f==null?void 0:f.seat,d=a===19,x=a===33,w=a>=60&&a<=63,M=a>=60&&a<=73&&(!w||g>.5),z=((y0=t.wear)==null?void 0:y0.ease)??0,S=k?f.course??.672:y2(u,a),D=ue=>Ve(ue)**2*(3-2*Ve(ue)),q=k?f.activity==="eat"?f.focus:0:1,P=M?D((q-.58)/.31)*D((S-.482)/.064)*D((.866-S)/.079):0,R=(e==null?void 0:e.p)||((w0=r.uniforms.eye)==null?void 0:w0.value),I=R&&f?Math.hypot(R.x-f.x,R.y-(f.y||0),R.z-f.z):0;if(!y){const ue=!(e!=null&&e.p)||e.talking===a||I<=32&&(!b||(I<=3.2||L1(b,f.x,(f.y??0)+.9,f.z,c))&&(I<=4||!(i!=null&&i(t,f,c)))),we=((On=r.uniforms.figureScale)==null?void 0:On.value)??1;let Ee=k?Math.max(3.3,3.7*we):6.75*we;we<1&&((e1=r.uniforms.quality)==null?void 0:e1.value)<2&&(Ee=Math.min(Ee,(k?3.42:4.75)*we));const Mt=k?k.talking:(e==null?void 0:e.talking)===a||((i0=e==null?void 0:e.voice)==null?void 0:i0.speaker)===a,zt=!ue||!Mt&&I>(t.low?Ee:Ee*(k?4.6/3.7:8.5/6.75));if(zt!==t.low){const Rt=t.geometry(zt);Rt&&(h.geometry=Rt,t.low=zt)}if(!ue){h.visible=p.visible=!1;return}}const V=y?e.foot||0:(f==null?void 0:f.step)||0,L=Ve(y?e.gait||0:((f==null?void 0:f.speed)||0)/1.04),A=y&&e.hop||0,T=e==null?void 0:e.voice,N=!k&&(T==null?void 0:T.speaker)===a,C=k?k.talking:N||(e==null?void 0:e.talking)===a,H=u-(t.last??u),j=Ve(H,0,.12);t.last=u,t.attention=(t.attention||0)+((C?1:0)-(t.attention||0))*(1-Math.exp(-j*7));const B=X3(a,u,k?1-f.focus:t.attention,t,j,w&&!M?"probe":void 0);M&&(t.response=(t.response||0)+(t.attention-(t.response||0))*(1-Math.exp(-j*3.91)));const _=M?w2(S,q,t.response):null,O=(_==null?void 0:_.lift)||0,$=k?C||f.chat?1:P:B!=null&&B.chat?1:P;v1.has(B==null?void 0:B.job)&&(B.pitch=-.19-.51*B.active+.07*B.lift,B.yaw=.062*se(B.c*.92));const{x:Z=0,y:F=0,z:E=0,yaw:X=0}=f||{},Q=Ve(y?(e.speed-2)/2:(f.speed-1.65)/1.28),J=y?Ve((1.57-(e.eye??1.57))/.504):0,G=y?e.p:ye(Z,F,E),U=t.lastFootPos?Math.hypot(G.x-t.lastFootPos.x,G.z-t.lastFootPos.z):0,Y=V-(t.lastStep??V),W=y&&n&&e.v&&Math.hypot(e.v.x,e.v.z)>.13?Math.atan2(-e.v.x,-e.v.z):null;if(!y||!n||!t.lastFootPos||U>1.8||Y<0)h.rotation.y=y?W??e.yaw:X;else if(W!==null){const ue=W-h.rotation.y;h.rotation.y+=Math.atan2(se(ue),ve(ue))*(1-Math.exp(-j*24))}const te=y?Y>1e-4&&Y<1.7&&U<1.9?U/Y:0:(f==null?void 0:f.stride)??(k==null?void 0:k.route.stride)??(a===17?21.41/30:22.4/30);t.lastStep=V,(t.lastFootPos??(t.lastFootPos=ye())).copy(G),h.position.copy(G);const fe=h.rotation.y,oe=ve(fe),ee=se(fe),K=V*ut;if(y&&!n){const ue=.281+.065*Ve(-e.pitch);h.position.x+=ue*ee,h.position.z+=ue*oe}const ce=se(l*1.61),re=k==null?void 0:k.route.console,ie=re?mi(u-k.route.offset,re,t.exchange??(t.exchange={})):null,ne=re?ie.side*ie.turn:0,me=re?(.5+.5*se(l*.94+.6*ve(.46*l)))**7:0,ge=!d&&!v&&!s&&!B&&!M&&!w&&a!==1&&a!==21&&a!==27&&a!==33,be=ge?(1-L)*(1-J):0,Te=a%2?1:-1,qe=be*(.026*Te+.014*se(l*.68)+.005*ve(l*1.13)),Ce=ve(K-.24),ze=se(K-.14),at=v||d?0:(1-L)*(.011*se(l*.84)+.008*ve(a*4.56)),ct=s&&(k!=null&&k.festival)?(k0=r.uniforms.fair)==null?void 0:k0.value:null,Ze=ct?k.route.seed:0,ft=ct?ct.y*Math.PI+Ze%2*Math.PI+.21*se(Ze):6.702*l,Gt=ct?(.69+.27*se(Ze*3.53))*(1-.34*ct.z):1,pt=re?.006*se(l*.81)+.011*ne:s?.058*Gt*se(ft):v&&M?.006*se(.86*l)*(1-.42*O):at+qe-(.039-.02*Q)*L*ze,We=v||d?0:at*.97+.97*qe-(.052-.023*Q)*se(K+.19)*L,Yo=s?-.028+.026*Gt*ve(2*ft):-L*(.037+.028*ve(K*2-.57)+Q*(.008+.026*se(2*K-.31)-.018*ve(K*2))),lo=re?.012+.009*ie.turn:v?.025:d?0:J*.132+.014*(1-L),kn=ye(d?0:pt,d?.643:v?v/h.scale.y+.094:o.pelvis-.317*J+Yo-.009*be,lo),Qt=!!(k!=null&&k.route.dj),U0=re?-.109+.012*se(l*1.67)-.027*me+.082*ie.turn:Qt?-.19+.03*ve(2*ft):d?.815+.007*se(1.68*l):v?(M?-.064-.028*_.focus-.082*O:-.166)-((B==null?void 0:B.lean)||0)+.014*se(1.62*l):-.026-((B==null?void 0:B.lean)||0)-.18*Q-.066*ge*L-.028*be-.46*J-.009*ce-(a===1?.391:w&&!M?.093:a===27?.184:x?.096:M?.043*_.focus+.094*O:0),sn=e&&!y?e.p.clone().sub(h.position):null,fo=sn?Ve((4.4-sn.length())/2.7):0,Zo=fo?Math.atan2(-sn.x,-sn.z)-fe:0,O0=Math.atan2(se(Zo),ve(Zo)),Mn=(M?1-_.focus:1-((B==null?void 0:B.sipFocus)||0))*Math.max(t.attention,(k?.13+.34*(1-f.focus):a===1?.13:B?.12:1)*fo*Ve((2.52-Math.abs(O0))/.79)),po=sn?Math.atan2(sn.y+(e.eye||1.57)-(kn.y+.64)*h.scale.y,Math.hypot(sn.x,sn.z)):0,uo=re?-.274*ne+.023*se(1.7*l):((B==null?void 0:B.turn)||0)+.038*se(1.7*l)+(.116+.041*Q)*L*Ce+Te*.053*be+(s?.209*Gt*se(ct?ft*.5-.36:4*l):0)+Mn*Ve(O0*.38,-.48,.48),Cn=a===20&&se(l*1.46)>.18||C&&!T?1:$,a0=re?ie.lips:N?T.open:(Cn?Ve(.37+.28*se(29*l)+.29*se(15.8*l)+.18*ve(43*l))*Cn:0)+(M?_.lip*(1-Cn):0),H0=re?.088+.35*ie.listen+.2*ie.voice:((B==null?void 0:B.smile)||0)+.37*$+t.attention*.45*(1-$)+(M?.2:.064)*ve(l*2.23),C1=re?.13*me+.42*ie.listen+.32*ie.voice*(1+ve(l*8)):(.45+.48*ve(8.35*l))*(C?1:$)+.115*se(l*3.16)*(C?0:1-$),mo=a===1||x||M?0:(B==null?void 0:B.cupArm)!=null?.28:B?.77:v?.32+.26*se(14.6*u+a):.2+.058*se(1.8*l)+L*(.16+.066*ve(K*2-.83))+.43*Q;r.uniforms.affect.value.set(H0,C1,M?1:0,re?0:mo);const St=(u+a*.658)%(3.14+a%5*.36+z),un=D(St/.077)*(1-D((St-.102)/.138));r.uniforms.expression.value.set(a0,un,.12*Math.tanh(se(l*1.87)*6)+.05*se(l*4.2)-Mn*Ve(O0*.52,-.7,.7),Ve(po,-.6,.6)*Mn),xn(m[0],kn,0,re?-.06*ne:d?0:-uo*.67-.035*L*ve(K+.14),We);const En=e==null?void 0:e.v,vo=y&&En?Math.max(.01,Math.hypot(En.x,En.z)):1;y&&vo>.035&&(t.trackX=En.x/vo,t.trackZ=En.z/vo);const Ko=y&&t.trackX!=null&&U<1.8&&Y>=0,go=Ko?t.trackX*oe-t.trackZ*ee:0,Qo=Ko?t.trackX*ee+t.trackZ*oe:-1,G0=t.legs??(t.legs=[{},{}]);let Wt=0;const Un=!!(k!=null&&k.route.hallRun),hn=y?e.onStairs:Un&&c2(G.x),_t=(y?e.onGallery:Un)?ki(G.x,G.z):0,zn=(!hn||_t)&&!v&&!d&&!s&&!A&&(!y||n),bo=zn&&t.grounded&&H>=0&&H<.2&&U<.68&&Y>=0&&Y<.61;t.grounded=zn;for(let ue=0;ue<2;ue++){const we=ue*2-1,Ee=G0[ue],Mt=(Ee.upper??(Ee.upper=ye())).set(o.hip*we,0,0).applyMatrix4(m[0]),zt=hn?.4+.17*Q:y?.86+.45*Q-.33*J:.74666667,Rt=Ve(te||zt,.27,1.34),xt=xs(V,we,L,Q,Rt,hn||_t===1,J);if(_t>0&&_t<1){const _e=xs(V,we,L,Q,Rt,!0,J),jt=xt.raise-la(xt.roll),Ke=_e.raise-la(_e.roll),De=xt.roll+=_t*(_e.roll-xt.roll);xt.rock=(De>0?-.069:.193)*(1-ve(De))-.091*se(De),xt.raise=jt+_t*(Ke-jt)+la(De)}const{lead:qt,roll:At,raise:Sn,wave:vt}=xt,Ge=o.stance*(1-.41*L)+.04*J+.016*L*vt*vt,Ne=(.023+.011*se(3.7*a)+be*.019)*we*(1-L),st=(Ee.foot??(Ee.foot=ye())).set(we*(v?.131:Ge)+go*qt/h.scale.x,.091,v?-.392+we*.043:Qo*qt/h.scale.z+Ne-.039*J);if(re){const _e=re===2?-we:we;st.set(we*(.125+.012*_e)/h.scale.x,m0.footrest/h.scale.y+.091,-(.373+.024*_e)/h.scale.z)}d&&st.set(.113*we,.635,-.809),v&&M&&st.set(we*(a===73?.164:.12),.091,-.321-we*(a===72?-.043:.043)),a>=102&&!k&&(a===103?st.set(we*.107,.206+.04*se(u*4.2+we),-.327+.081*ve(u*4.2+we)):st.set(we*.209,.091,-.157-.043*we));const r0=-(.115-.066*L)*we;if(zn?l2(Ee,h,V,we,xt,r0,bo):(Ee.yaw=r0,st.x+=go*xt.rock/h.scale.x,st.z+=Qo*xt.rock/h.scale.z),_t){const _e=h.position.x+oe*st.x*h.scale.x+ee*st.z*h.scale.z,jt=se(fe+Ee.yaw),Ke=_e+jt*h.scale.z*((jt>0?-.193:.069)*ve(At)-.091*se(At));st.y+=(f2(Ke,vt)-G.y+A)/h.scale.y}else if(hn){const _e=e.p.z-ee*st.x+oe*st.z;st.y+=(e.homeStairs?Ve(Math.ceil((_e-15.25)*4),0,20):Ve(Math.ceil((-1.9-_e)*3.75),0,30))*.16-e.p.y+A}if(st.y+=Sn+A*(ue?.44:.17),Ee.ankle=At,L>0&&(!hn||_t)&&!v&&!d&&!s){const _e=o.thigh+o.shin-.004,jt=Math.sqrt(Math.max(0,_e*_e-(Mt.x-st.x)**2-(Mt.z-st.z)**2)),Ke=Mt.y-st.y-jt-Wt,De=Ve((Ke+.017)/.034);Wt+=Math.max(0,Ke)+.017*Math.min(De,1-De)**2*2}}kn.y-=Wt,m[0].setPosition(kn),xn(m[1],kn,U0,d?-.13:uo,-We*.61+.34*qe),d||m[1].scale(ye(1,1+.0033*ce,1+.009*ce));const s0=ye(0,d||e!=null&&e.strike?.54:o.chin,d?0:-.009-.012*be).applyMatrix4(m[1]);ge&&(s0.y+=Wt*.28+L*.008*ve(K*2-.52),s0.x-=pt*.26);const Jo=t.attention*.073*se(7.3*l)+.023*se(l*1.93)+.058*$*ve(7*l)+(M?(-.346*_.focus+.171*O)*(1-$):0),W0=re?(-.025-.32*me)*(1-ie.look)+.027*ve(2.1*l)+ie.nod+.023*ie.voice*ve(6*l):Qt?-.32+.12*ve(.28*ft)+.048*ve(2*ft):d?.29+Jo*.47:y?Ve(e.pitch,-.64,.51)*.52:(B?B.pitch:a===1?-.663:w&&!M?-.53:a===5||x||a===27?-.32:v?-.185:-.07)*(1-Mn)+Mn*Ve(po,-.43,.44)+Jo;if(re){const ue=.087*se(l*.72)+.048*Math.tanh(4*ve(l*1.1)),we=ie.side*ie.look;xn(m[2],s0,W0,-we*1.245+ue*(1-ie.look),.028*se(l*1.14)-.044*ne);const Ee=r.uniforms.expression.value;Ee.z=.81*we+.19*se(l*2.34)*(1-ie.look),Ee.w=(.145-.65*me)*(1-ie.look)-.08*ie.listen}else xn(m[2],s0,W0,(d?-.486:B?B.yaw:M?(.168+.045*se(l))*(1-O)*_.focus+(.21+(a%2?-.47:.07)+.149*se(l))*(1-_.focus):(.157-.11*L)*se(l*.71)+uo*(.61-.43*L))*(1-Mn)+Mn*Ve(O0,-1.41,1.41),-pt*.74+.025*se(.87*l));if(v1.has(B==null?void 0:B.job)){const ue=B.active*(1-Mn);r.uniforms.expression.value.w-=ue*.73,r.uniforms.expression.value.z+=ue*.13*se(1.06*B.c)}d||m[2].scale(o.headScale??ye(o.head,o.head,o.head));const rn=M?k2(_,a,l,z,kn,m[2],!k&&a>=70):null;if(rn){const{mid:ue,endPoint:we,open:Ee,portion:Mt}=rn;r.uniforms.pinch.value.set(ue.x,ue.y,ue.z,-Ee),r.uniforms.strand.value.set(we.x,we.y,we.z,Mt);const zt=r.uniforms.expression.value,Rt=rn.bowl.clone().lerp(rn.target,.72-.41*O);Rt.applyMatrix4(Oa().copy(m[2]).invert()).sub(ye(0,.104,-.078));const xt=_.focus*(1-.41*t.attention),qt=Math.max(.168,-Rt.z);zt.z=zt.z*(1-xt)+xt*Ve(Rt.x*1.7/qt,-.75,.75),zt.w=zt.w*(1-xt)+xt*Ve(Rt.y*1.63/qt,-.99,.56);const At=D((S-.219)/.043)*D((.333-S)/.028);zt.y+=.18*At*_.ready*(1-zt.y)}for(let ue=0;ue<2;ue++){const we=ue*2-1,Ee=ue*3,Mt=3+Ee,{upper:zt,foot:Rt,ankle:xt}=G0[ue];zt.y-=Wt;const qt=Dt(zt,Rt,ye(we*(.101+.19*J+(re?.012:v?M?a===73?.057:.025:.16:0)),0,-1),o.thigh,o.shin);yn(m[Mt],zt,qt,Ct.thigh),yn(m[Mt+1],qt,Rt,Ct.shin),xn(m[Mt+2],Rt,d?1.18:xt,G0[ue].yaw,0);const At=we*ve(K-.31)*L,Sn=we*se(K-.31)*L,vt=ye(we*(o.shoulder-.005*be),o.clavicle+.006*At+.007*Q+.003*ce-be*(.008+.004*we*Te),-.007-.017*At-.011*be).applyMatrix4(m[1]);if(re){M2(t,vt,ue,l,yn,ie);continue}if(x&&ue===1){l3(t,vt,u);continue}if((B==null?void 0:B.cupArm)===ue){Yl(t,vt,ue,B);continue}let Ge=-.113+At*(.326+.294*Q)-.184*Q-.029*be*we*Te,Ne=.26+.103*L+.985*Q+.14*At+.64*J+.095*Sn+be*(.041*ve(l*.98)+.062*we*Te);if((v||a===5)&&(Ge=.28,Ne=1.41+.118*se(l*2.86+ue)),s){const ae=ft*(ct&&Ze%5<2?.5:1),le=ct&&ue===Ze%2?.5+.5*ve(.26*ft+Ze):0;Ge=(a===3?.52:1.18)+.35*Gt*se(ae+ue*Math.PI),Ne=1.38+.37*Gt*se(ae-.15+ue),ct&&(Ge=Ge*Gt+.79*le+.115*ve(Ze+ue),Ne=.66+.46*Ne-.39*le)}if(k&&!B&&!M&&f.activity==="chat"&&ue===(z>0?1:0)){const ae=f.focus*(.53+.46*se(l*2.7+z));Ge+=.51*ae,Ne+=.95*ae}a===21&&(Ge=-.63,Ne=.34),a===22&&(Ge=.42,Ne=.97),a===27&&(Ge=.584+.18*se(3.61*u+ue),Ne=.847),a===26&&ue===1&&(Ge=.461,Ne=1.104+.11*se(u)),a===7&&ue===1&&(Ge=.506,Ne=1.575),(a===20||a===24||a===28)&&ue===1&&(Ge=.416,Ne=1.49),(a===41||a===43)&&(Ge=.41+.07*se(l*3.17+ue),Ne=1.11+.083*ve(13.4*l+ue)),a===42&&(Ge=.44,Ne=ue?1.21+.093*se(l*2.86):1.54),a===34&&(Ge=.63+.29*se(u*3+ue),Ne=.97),a>=35&&a<=38&&ue===1&&(Ge=.256,Ne=1.45+.16*ve(u*3+a)),a===23&&ue===1&&(Ge=.31,Ne=1.48),ue===0&&!d&&a!==21&&(Ge+=t.attention*(.39+.21*se(4.8*l)-Ge),Ne+=t.attention*(1.18+.27*ve(5.6*l)-Ne)),Ge+=.032*se(1.28*l+ue)+.41*J;const st=(y?.054:.05)+.017*Q+.026*J+.007*ve(l*1.2+ue)+(ct?.046+.03*se(ft*.5+ue+Ze):0)+be*(.009+.005*we*Te)-.01*At,r0=v?.074:.014+.022*L+.042*Q+.025*At+.007*be*we*Te,_e=Math.sqrt(o.upper**2-st**2),jt=Math.sqrt(o.fore**2-r0**2),Ke=vt.clone().add(ye(we*st,-_e*ve(Ge),-_e*se(Ge))),De=Ke.clone().add(ye(-we*r0,-jt*ve(Ne+Ge),-jt*se(Ne+Ge)));let Tt=Ge+Ne*.86+.139*Sn+.048*be*se(l*1.52+we);if(Qt){const ae=.31*ft+ue*Math.PI,le=.5+.5*Math.tanh(3*se(ae)),xe=.083*(4*le*(1-le))+.006*(1+se(ft*2+.36*ue)),Se=-1.02+.096*(ue?3-le:6+le);Tt=1.095+.15*le,De.set(Se,1.03+xe,-6.56+.051*le),De.sub(h.position).applyAxisAngle(ye(0,1,0),-fe).divide(h.scale),De.sub(ye(-we*.015,-.133,-.018).applyEuler(new Zt(Tt,-we*.16,0,"YXZ"))),Ke.copy(Dt(vt,De,ye(we*.57,-1,.17),o.upper,o.fore))}if(a===23&&ue===1){const ae=D((se(.91*u)-.26)/.47);De.lerp(s0.clone().add(ye(.124,-.036,-.044)),ae),De.z-=.11*ae*(1-ae),Ke.copy(Dt(vt,De,ye(.57,-1,.061),o.upper,o.fore)),Tt+=(2.99-Tt)*ae}if(d&&(Ke.set(we*.224,.79,.14),De.set(we*.18,.859+.006*se(l*1.53),-.095),Tt=1.62),a===21&&(Ke.set(we*.163,.981,.166),De.set(we*.043,.824,.174),Tt=.21),v&&!(a===7&&ue===1)&&a!==24&&a!==28&&a!==20&&a!==23){const ae=.008*se(l*28+2.82*ue)*Ve(.5+.9*se(l*2.1)),le=ue?1:1-D(t.attention);De.lerp(ye(we*.116,(a<=12?.838:.818)/h.scale.y+ae,-.406),le),Ke.copy(Dt(vt,De,ye(we*.37,-1,.61),o.upper,o.fore)),Tt+=(1.501-Tt)*le}if(a===1){const ae=u*1.83,le=(1-ve(ae))*.5,xe=t.attention,Pe=le**3,Se=.5+.5*se(ae*2),Ie=ue?ye(15.284+.032*Pe,.979+.058*Pe+.006*Se+.052*xe,-3.142+.014*Pe):ye(15.29+.003*Se,1.003+.008*Pe,-3.028+.007*Pe);Ie.sub(h.position).applyAxisAngle(ye(0,1,0),-fe).divide(h.scale);const $e=m[11+Ee];$e.makeRotationFromEuler(new Zt(ue?.38+.08*Pe:.14,ue?.51:-.25,ue?-.25:.17,"YXZ")),De.copy(Ie).sub((ue?Ba:ba).clone().applyMatrix4($e)),Ke.copy(Dt(vt,De,ye(we*.92,-.72,.39),o.upper,o.fore)),$e.setPosition(De)}if(M&&(Tt=0,De.copy(ue?rn.wrist:rn.cradle),Ke.copy(Dt(vt,De,ye(we*(ue?1.02:.91),-1,ue?-.18:.22),o.upper,o.fore))),y&&e.strike&&ue===1){const ae=e.swing,le=ye(12.552,.884-.016*ae,-3.168+.028*ae);Tt=1.11,le.sub(h.position).applyAxisAngle(ye(0,1,0),-fe).divide(h.scale),De.copy(le).sub(ye(-.015,-.122,-.025).applyEuler(new Zt(Tt,-.16,0))),Ke.copy(Dt(vt,De,ye(.75,-1,.4),o.upper,o.fore))}v1.has(B==null?void 0:B.job)?Tt=Gl(t,ue,B,vt,Ke,De):B&&(Tt=Y3(t,u,ue,B,s0,vt,Ke,De,Tt)),yn(m[9+Ee],vt,Ke,.283),yn(m[10+Ee],Ke,De,.24);const n1=B||a===1||M||w;if(a!==1)if((t1=B==null?void 0:B.support)!=null&&t1[ue])m[11+Ee].copy(B.support[ue]);else if(M){const ae=Ke.clone().sub(vt).normalize(),le=De.clone().sub(Ke),xe=D1().setFromUnitVectors(ae,le.clone().normalize());xe.multiply(D1().setFromUnitVectors(Ha,ae)),m[10+Ee].makeRotationFromQuaternion(xe).scale(ye(1,le.length()/.24,1)).setPosition(Ke),m[11+Ee].makeRotationFromQuaternion(ue?rn.right:rn.left).setPosition(ue?rn.grip:rn.bowl)}else{const ae=ge&&!(e!=null&&e.strike)?1-t.attention:0,le=ae*(.117*At+.067*Sn+.064*be*ve(l*.94+ue)),xe=ae*(.06*Sn-.031*At+.038*be*se(l*1.28+ue));xn(m[11+Ee],De,Tt,n1?0:-we*(.16+.31*Q+le),n1||v||d?0:we*(.032-.18*Q+xe))}}y&&((yo=e==null?void 0:e.doors)!=null&&yo.reach)&&u3(t,e,n,yn),r.uniforms.firstPerson.value=y&&!n?1:0,r.uniforms.afterDark.value=Number(g)||0,Pa(p,h,m,A),p.visible=!d,p.position.copy(h.position),p.position.y+=.014-A,p.rotation.y=h.rotation.y,p.material.uniforms.strength.value=.66-A,hn&&(p.position.y=(_t?p2(G.x):Math.ceil((e.p.y-A)/.16)*.16)+.013)}function cf(t,e={},n=sf,u=!1,g=[]){const b=[];function c(A,T,N){var H;const C=(H=e.eye)==null?void 0:H.value;return!C||!ds(g,C,T.x,T.y??0,T.z)?!1:N===null||ds(g,C,T.x,T.y??0,T.z,N)?!0:(b.push(A),!1)}const i=new Vt;i.name="Shift workers",t.add(i);const a=new t0(1.24,1.68).rotateX(-ut/2),h=sr(i),r=[0,1,2,3,4,5,6,7,8,7,3,4,8,5,4,7,2,1,8,8,7,7,7,6,6,7,7,7,7,7,2,8,6,8,7,6,3,4,5,7,2,6,7,4,2,7,8,7,4,3,8,5,6,7,2,7,8,2,6,7,6,7,4,5,2,7,4,3,6,7,8,5,6,3,2,7,6,3,4,5,6,7,4,2,7,8],m=new Map;function p(A,T,N,C=!1){const H=Xs(A,T,N,C);if(u){H.userData.recipe=[A,T,N,C];for(const j of[H.index,...Object.values(H.attributes)])j.onUpload(function(){this.array=null})}return H}let o=1/0;const k=new Set,y={value:null},l={value:0};typeof document<"u"&&new di().load("./cover/hem.webp",A=>{A.colorSpace=qa,A.flipY=!1,A.anisotropy=8,y.value=A,l.value=1});function s(A,T,N){const C=(N==null?void 0:N.route.seed)||T,H={102:8,103:6,104:7,105:8,86:4,87:2,88:7,89:6,90:8,91:7,92:2,93:5,94:8,95:7,96:6}[T]??r[T]??(T%2?7:6),j=H%2===1||T===55,B=N?N3(C,fn.get(T),N.riding,j):null,_=Array.from({length:15},Oa),[O,$,Z]=P1[T]||Ga[H],F=new Je((B==null?void 0:B.dye)??"#"+O),E=new Je((B==null?void 0:B.denim)??"#"+$),X=new Je((B==null?void 0:B.edge)??"#"+Z);if(!N&&T>=9&&!P1[T]){const me=new Je(.96+.65*ve(T*1.31),1+.59*se(2.31*T),1+.64*ve(5.21*T));F.multiply(me),E.multiply(me)}const Q=T===0?ye(1,1,1):$s[T]?ye(...$s[T]):ye(.974+.059*se(T*2.71),.996+.077*se(T*2.13),.962+.068*ve(T*1.125));B&&!N.riding&&Q.set(B.chest,B.waist,B.limbs);const J=.88+.132*ve(C*1.95),G=ye(J,J*(.934+.075*se(3.67*T)),J*(.876+.09*ve(1.431*T)));B&&G.set(1,.97-.106*B.warmth,.936-.218*B.warmth).multiplyScalar(B.tan);const U=(B==null?void 0:B.pattern)??(T===33?24:T===19||T===31?18:T>=60&&T<=79?[0,3,4,0,1,0,17,0,2,-14,0,3,1,0,0,0,3,0,4,1][T-60]:0),Y=B?+B.elder:+[19,21,27,31,105].includes(T),W=[1,21,25,26,27,29,34].includes(T)?.71:0,te=T>=60&&T<=73,fe=new bt({glslVersion:b0,defines:{...te?{DINER:1}:{},...e.lightTiles?{LIGHT_CELLS:1}:{}},uniforms:{...e,castSkin:y,plateLoaded:l,hasSlate:{value:$i.has(fn.get(T))&&!(N!=null&&N.riding)?1:0},reliefPlate:{value:x3()},keyDown:{value:new nn},...te?{pinch:{value:new nn},strand:{value:new nn}}:{},plateIndex:{value:(B==null?void 0:B.portrait)??Hi(T,!j)},fit:{value:Q},complexion:{value:G},character:{value:new nn(Y,U,W,B?1+B.ease:0)},expression:{value:new nn},affect:{value:new nn},outfit:{value:F},denim:{value:E},edging:{value:X},rig:{value:_},firstPerson:{value:0},helmetOn:{value:0},afterDark:{value:0}},vertexShader:af,fragmentShader:n+`
`+rf}),oe=T>=60&&T<=73?"meal":T>=74&&T<=82?"street":T>=83?"trade":"model",ee=P1[T]||T===7?"character"+T:oe+H+(V0(T).seat?"seat":"stand")+(_i.has(T)?"short":"long")+(fn.has(T)?":"+fn.get(T):"");function K(me){const be=(me&&te&&T>=64&&H!==2?ee.replace("seat","stand"):ee)+(N!=null&&N.riding?"Ride":"")+(me?"Low":"High");if(!m.has(be)){if(!me&&T!==0){if(!o)return null;o--}const Te=p(H,T,me,!!(N!=null&&N.riding));Te.userData.lastSeen=0,m.set(be,Te)}return m.get(be)}const ce=new Fe(K(T!==0),fe);ce.name=A,i.add(ce);const re=(N==null?void 0:N.route.height)??V0(T).height,ie=i2(T,j,Q,re);ie.headScale=ye((B==null?void 0:B.faceWidth)??1,(B==null?void 0:B.faceHeight)??1,1).multiplyScalar(ie.head),ce.scale.set(ie.width,re,ie.depth),fe.uniforms.contour={value:ye(ie.rib,ie.pelvic,j?1:0)};const ne=new Fe(a,new bt({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.66},left:{value:ye()},right:{value:ye()}},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float strength;uniform vec3 left,right;
    float contact(vec3 foot){
      vec2 d=(p-foot.xy)*vec2(14.,7.);
      return foot.z*exp(-dot(d,d));
    }
    void main(){
      float a=.37*exp(-dot(p,p)*17.)+.86*(contact(left)+contact(right));
      gl_FragColor=vec4(.003,.004,.006,strength*min(1.,a));
    }`}));return i.add(ne),{id:T,mesh:ce,mat:fe,rig:_,shadow:ne,fit:Q,geometry:K,low:T!==0,male:j,shape:ie,extra:N,wear:B}}const f=Mi.map(([A],T)=>s(A,T)),v=L3(),d=[],x=[],w=[];let M;function z(A,T,N){var H;if(A!=null&&A.bike&&!M){const j=Xs(0,0,!1,!0),B=j.attributes.position.count;j.setAttribute("paintId",new C0(new Uint8Array(B),1)),j.setAttribute("uv",new Ye(new Float32Array(B*2),2)),M=new Fe(j,f[0].mat),M.name="Lan · Mũ bảo hiểm",f[0].mesh.add(M)}M&&(M.visible=!!(A!=null&&A.bike)),f[0].mat.uniforms.helmetOn.value=A!=null&&A.bike?1:0;const C=(H=A==null?void 0:A.bike)==null?void 0:H.traffic;for(const j of w)j&&(j.mesh.visible=j.shadow.visible=!1);if(C){for(const j of C)if(j.visible){if(N&&!L1(N,j.x,j.y+.82,j.z,null))continue;const B=j.style;let _=w[B];if(!_){const O={riding:!0,route:{seed:40+B,height:1}};_=w[B]=s("Skyway · Giao hàng",[18,17,40,39][B%4],O),_.passenger={p:ye(),bike:j},_.shadow.visible=!1}_.mesh.visible=!0,_.passenger.bike=j,_.passenger.p.set(j.x,j.y,j.z),Xi(_,_.passenger,!0,T)}}}function S(A,T,N,C,H){var _,O;const j=v.sample(A,T,N);for(const $ of d)$.actor.low||x.push($),$.actor.mesh.visible=$.actor.shadow.visible=$.drawn=!1;d.length=0;const B=D3(j,(_=A==null?void 0:A.p)==null?void 0:_.y,((O=e.quality)==null?void 0:O.value)===0);for(const $ of j){if(d.length>=B)break;const Z=$.pose;if(C&&$.d>5&&!L1(C,Z.x,Z.y+.87,Z.z,H))continue;const F=$.actor??($.actor=s($.route.name,$.route.id,$));C&&$.d>4&&(A==null?void 0:A.talking)!==F.id&&c(F,Z,H)?F.mesh.visible=F.shadow.visible=!1:Ys(F,A,!1,T,N,null),$.drawn=!0,d.push($),F.low||(k.add(F.mesh.geometry),F.mesh.geometry.userData.lastSeen=T)}for(const $ of x)if(!$.drawn){const Z=$.actor;Z.mesh.geometry=Z.geometry(!0),Z.low=!0,Z.lastFootPos=null}x.length=0}const D=H3(i,f[1].mat);typeof document<"u"&&of(f[0]).catch(A=>console.warn("Using base player mesh",A));function q(A,T,N,C,H,j=null){b.length=0,o=u&&H?1:1/0,D(A,N),h(A,N),k.clear();for(const B of f)Ys(B,A,T,N,C,H,j,c),B.low||(k.add(B.mesh.geometry),B.mesh.geometry.userData.lastSeen=N);S(A,N,C,H,j),z(A,C,H);for(const[B,_]of m)B.endsWith("High")&&!k.has(_)&&Math.abs(N-_.userData.lastSeen)>4&&(m.delete(B),_.dispose())}const P=tl(g);q.eyeFocus=(A,T,N,C,H)=>P(A,f,d,T,N,C,H);const R=[];let I=0,V=!1;function L(A,T,N){if(A.low||!A.mesh.visible||A.id===N)return;const C=A.mesh.position;if((C.x-T.x)**2+(C.z-T.z)**2<2.35**2)return;const H=A.geometry(!0);H&&H!==A.mesh.geometry&&(R.push(A.mesh,A.mesh.geometry),A.mesh.geometry=H)}return q.beforeMirror=(A,T,N)=>{const C=f[0].mat.uniforms.firstPerson;if(I=C.value,C.value=0,V=!0,N&&u){for(let H=1;H<f.length;H++)L(f[H],A,T);for(const H of d)L(H.actor,A,T)}},q.afterMirror=()=>{if(V){for(let A=0;A<R.length;A+=2)R[A].geometry=R[A+1];R.length=0,f[0].mat.uniforms.firstPerson.value=I,V=!1}for(let A=0;A<b.length;A++){const T=b[A];T.mesh.visible=T.shadow.visible=!1}},q.restore=()=>{if(!u)return;const A=new Map;for(const[T,N]of m){if(N.index.array)continue;const C=p(...N.userData.recipe);C.userData.lastSeen=N.userData.lastSeen,A.set(N,C),m.set(T,C)}for(const{mesh:T}of f)T.geometry=A.get(T.geometry)??T.geometry;for(const T of w)T&&(T.mesh.geometry=A.get(T.mesh.geometry)??T.mesh.geometry);for(const T of[...v.crowd,...v.dancers])if(T.actor){const{mesh:N}=T.actor;N.geometry=A.get(N.geometry)??N.geometry}},q}const Zs=`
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
`;function Yi(t){return t.minFilter=t.magFilter=ro,t.generateMipmaps=!1,t.needsUpdate=!0,{value:t}}const lf="./",ff="?b=882d8d59b30c";async function Wo(t,e="auto"){const n=await fetch(lf+t+ff,{priority:e});if(!n.ok)throw Error(t+" HTTP "+n.status);return n}function Wa(t){if(t.version!==1||!Number.isInteger(t.size)||t.size<1||t.grid.length!==3||!t.grid.every(e=>Number.isInteger(e)&&e>0)||!(t.step>0))throw Error("Wrong GI format")}async function Sa(t){const e=await(await Wo(t+"bake.json")).json();Wa(e);const[n,u,g]=await Promise.all(["lit","shed","sh"].map(async b=>new Uint8Array(await(await Wo(t+b+".bin")).arrayBuffer())));return{meta:e,lit:n,off:u,volume:g}}async function pf(t,e){if(!globalThis.DecompressionStream)return Sa(t);try{const u=(await Wo("fast/"+e+".pack")).body.pipeThrough(new DecompressionStream("gzip")),g=new Uint8Array(await new Response(u).arrayBuffer()),b=g.indexOf(10);if(b<1||b>4096)throw Error("Missing bake header");const c=JSON.parse(new TextDecoder().decode(g.subarray(0,b)));Wa(c);const i=b+1,a=c.size*c.size*4;if(g.length!==i+a*2+c.grid.reduce((h,r)=>h*r,24))throw Error("Invalid bake length");return{meta:c,lit:g.subarray(i,i+a),off:g.subarray(i+a,i+a*2),volume:g.subarray(i+a*2)}}catch(n){return console.warn("Retrying from original lightmaps.",n.message),Sa(t)}}function Zi(t,e){const[n,u,g]=t.grid;if(e.length!==n*u*g*24)throw Error("Wrong probe count");const b=n*u*4,c=new Uint8Array(b),i=new Uint8Array(g*6),a=h=>h%6*g+Math.floor(h/6);for(let h=0;h<i.length;h++){if(i[h]||a(h)===h)continue;c.set(e.subarray(h*b,(h+1)*b));let r=h;for(;;){const m=a(r);if(i[r]=1,m===h)break;e.copyWithin(r*b,m*b,(m+1)*b),r=m}e.set(c,r*b)}return Yi(new Ar(e,n,u*6,g))}function df({meta:t,lit:e,off:n,volume:u}){const{size:g}=t;if(e.length!==g*g*4||n.length!==e.length)throw Error("Wrong lightmap size");const b=c=>Yi(new $o(c,g,g,ai,Ra));return{fcLightmapLit:b(e),fcLightmapShed:b(n),fcProbeVolume:Zi(t,u),fcProbeOrigin:{value:new pe(...t.origin)},fcProbeSize:{value:new pe(...t.grid)},fcProbeStep:{value:t.step}}}function uf(){let e=(u=>u.replace(/fc[A-Z]\w*/g,g=>"d"+g).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(Zs)+Zs.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const n={};for(const u of["","d"])for(const g of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])n[u+"fc"+g]={value:null};return{glsl:e,uniforms:n}}async function Ki(t=!1,e=()=>{}){const n=await Promise.all(["day","night"].map(async(b,c)=>{const i=c?"gi/night/":"gi/",a=await(t?Sa(i):pf(i,b)),h=df(a);return e(b),{path:i,meta:a.meta,uniforms:h}})),u={...n[0].uniforms,...Object.fromEntries(Object.entries(n[1].uniforms).map(([b,c])=>["d"+b,c]))};async function g(b){const c=n[b],i=c.meta;if(t||i.step<=.625)return;const a=await(await Wo(c.path+"bake.json","low")).json();if(Wa(a),a.step>=i.step||a.origin.join()!==i.origin.join()||a.grid.some((p,o)=>(p-1)*a.step!==(i.grid[o]-1)*i.step))return;const h=await(await Wo(c.path+"sh.bin","low")).arrayBuffer(),r=Zi(a,new Uint8Array(h));return{prefix:b?"d":"",t:r.value,meta:a}}return{uniforms:u,meta:n[0].meta,refine:g}}async function hf(t,e,n,u,g,b){var x;const c=t.getContext(),i=n===2048,a=new jr(n,n,e.length,{depthBuffer:!1,stencilBuffer:!1,count:2,wrapS:Uo,wrapT:Uo,minFilter:V1,magFilter:ro,generateMipmaps:!1,anisotropy:Math.min(4,t.capabilities.getMaxAnisotropy()||1)});a.textures[1]=a.texture.clone();const[h,r]=a.textures;let m=!1;function p(){if(!m){m=!0;for(const w of a.textures)w.removeEventListener("dispose",p);a.dispose()}}for(const w of a.textures)w.isRenderTargetTexture=!0,w.renderTarget=a,w.addEventListener("dispose",p);const o={pigment:{value:null},fields:{value:null},slope:{value:null},amplitude:{value:1}},k=new bt({glslVersion:b0,uniforms:o,defines:i?{FROM_RELIEF:1}:{},depthTest:!1,depthWrite:!1,blending:Tr,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:b}),y=new Fe(new t0(2,2),k),l=new Lr;y.frustumCulled=!1;const s=new no;s.add(y);function f(w){const M=w===e.length-1,z=t.getRenderTarget(),S=t.getActiveCubeFace(),D=t.getActiveMipmapLevel();try{if(t.setRenderTarget(a,w),w===0&&c.checkFramebufferStatus(c.FRAMEBUFFER)!==c.FRAMEBUFFER_COMPLETE)throw Error("Layered RGBA8 attachments unavailable");if(M&&(h.generateMipmaps=r.generateMipmaps=!0),t.render(s,l),c.isContextLost())throw new DOMException("Graphics context lost","AbortError")}finally{t.setRenderTarget(z,S,D)}}const v=i?["alb","relief"]:["alb","arh","nrm"],d=[o.pigment,o.fields,o.slope];try{for(const[w,[M,,,z,S]]of e.entries()){await g();const D=(i?"./hi/":"./textures/")+M+"-",q=await Promise.allSettled(v.map(P=>u(D+P+".webp")));try{const P=q.find(R=>R.status==="rejected");if(P)throw P.reason;await g();for(const[R,{value:I}]of q.entries()){if(I.width!==n||I.height!==n)throw Error("Material dimensions differ: "+M);const V=new Ir(I);V.flipY=!1,V.magFilter=V.minFilter=ri,V.generateMipmaps=!1,V.needsUpdate=!0,d[R].value=V}o.amplitude.value=z*n/(2*S),f(w)}finally{for(const P of d)(x=P.value)==null||x.dispose(),P.value=null;for(const P of q)P.status==="fulfilled"&&P.value.close()}}return{albedo:{value:h},packedMap:{value:r}}}catch(w){throw p(),w}finally{y.geometry.dispose(),k.dispose()}}function Aa(t,e,n){const u=new si(t,e,e,n);return u.wrapS=u.wrapT=Uo,u.magFilter=ro,u.minFilter=V1,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,{value:u}}function mf(t,e,n,u,g,b,c,i){const a=u-1,h=u*4,r=g*u/(510*b);let m=c*h;for(let p=c;p<i;p++){const o=p*h,k=(p-1&a)*h,y=(p+1&a)*h;for(let l=0;l<u;l++){const s=l*4+1,f=o+s,v=t[f];e[m++]=2*t[f-1]-v,e[m++]=2*t[f+1]-v,e[m++]=v;const d=(t[o+(l-1&a)*4+1]-t[o+(l+1&a)*4+1])*r,x=(t[k+s]-t[y+s])*r,w=127.5/Math.sqrt(1+d*d+x*x);n[m]=128+d*w,e[m++]=Math.trunc(128+x*w)}}}async function ja(t){if(typeof createImageBitmap!="function")return t;const e=await fetch(t);if(!e.ok)throw Error("Unable to load "+t);return e.blob()}async function Ta(t){if(typeof t!="string")return createImageBitmap(t);const e=new Image;return e.src=t,await e.decode(),e}function Qi(t){t.close?t.close():t.removeAttribute("src")}async function La(t=()=>{}){const e=document.createElement("canvas");try{const g=["alb","nrm","arh"],b=await Promise.all(g.map(h=>ja("./fast/"+h+".webp"))),c=new Uint8Array(13*512*512*4),i=new Uint8Array(c.length);e.width=e.height=512;const a=e.getContext("2d",{willReadFrequently:!0});for(const[h,r]of g.entries()){const m=await Ta(b[h]);try{if(m.width!==2048||m.height!==2048)throw Error("Material sheet size");for(let p=0;p<13;p++){a.drawImage(m,p%4*512,(p>>2)*512,512,512,0,0,512,512);const o=a.getImageData(0,0,512,512).data,k=p*512*512*4;if(h===1)for(let y=0;y<o.length;y+=4)c[k+y+3]=o[y],i[k+y+3]=o[y+1];else vf(h===0?c:i,o,k)}}finally{Qi(m)}t(r)}return{albedo:Aa(c,512,13),packedMap:Aa(i,512,13)}}catch(n){console.warn("Retrying with separate materials.",n.message);const u=await _a(512);for(const g of["alb","nrm","arh"])t(g);return u}finally{e.width=e.height=0}}function vf(t,e,n){for(let u=0;u<e.length;u+=4)t[n+u]=e[u],t[n+u+1]=e[u+1],t[n+u+2]=e[u+2]}const Ks=t=>new Uint8Array(t.buffer,t.byteOffset,t.byteLength);async function _a(t,e,n,u){const g=await(await fetch("./textures/sets.json")).json();if(u&&e&&(n!=null&&n.isWebGLRenderer)&&typeof createImageBitmap=="function"&&(t===1024||t===2048))try{return await hf(n,g,t,async l=>Ta(await ja(l)),e,u)}catch(l){if(l.name==="AbortError")throw l;console.warn("Using CPU material refinement.",l.message)}const b=!!(e&&(n!=null&&n.copyTextureToTexture)),c=document.createElement("canvas");c.width=c.height=t;const i=c.getContext("2d",{willReadFrequently:!0});async function a(l){const s=await Ta(await ja(l));try{if(t===2048&&(s.width!==t||s.height!==t))throw Error("Invalid Ultra resolution: "+l);return i.drawImage(s,0,0,t,t),i.getImageData(0,0,t,t).data}finally{Qi(s)}}const h=b?new $o(null,t,t):null,r=new pe,m=g.length,p=t*t*4,o=()=>Aa(b?null:new Uint8Array(p*m),t,m),k={packedMap:o(),albedo:o()};async function y(l,s,f){if(!b){l.image.data.set(s,f*p);return}await e(),h.image.data=Ks(s),l.generateMipmaps=f===m-1,n.copyTextureToTexture(h,l,null,r.set(0,0,f)),h.image.data=null}try{if(b)for(const{value:f}of Object.values(k))f.source.dataReady=!1,await e(f);const l=t===2048,s=l?new Uint8ClampedArray(p):null;for(const[f,[v,,,d,x]]of g.entries()){const w=(l?"./hi/":"./textures/")+v+"-",M=l?["alb","relief"]:["alb","arh","nrm"],z=await Promise.allSettled(M.map(P=>a(w+P+".webp"))),S=z.find(P=>P.status==="rejected");if(S)throw S.reason;const D=Ks(z[0].value),q=z[1].value;if(l){let P=performance.now();for(let R=0;R<t;R+=128)mf(q,s,D,t,d,x,R,R+128),b&&performance.now()-P>5&&(await e(),P=performance.now())}else{const P=z[2].value;for(let R=0;R<p;R+=4)D[R+3]=P[R],q[R+3]=P[R+1]}await y(k.packedMap.value,l?s:q,f),await y(k.albedo.value,D,f)}if(e&&!b)for(const{value:f}of Object.values(k))await e(f);return k}catch(l){for(const{value:s}of Object.values(k))s.dispose();throw l}finally{h&&(h.image.data=null,h.dispose()),c.width=c.height=0}}const d1=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,Qs=`const float INV_PI=.318309886;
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
float filteredRoughness(float rough,vec3 n){
 vec3 dx=dFdx(n),dy=dFdy(n);
 float sigma2=min(.024,.19*(dot(dx,dx)+dot(dy,dy)));
 float a=rough*rough;
 return sqrt(sqrt(min(1.,a*a+sigma2)));
}
float ggxSmith(float nl,float nv,float nh,float a2){
 float k=nh*nh*(a2-1.)+1.;
 float D=a2*INV_PI/max(1.e-9,k*k);
 float V=.5/max(.0001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
 return D*V;
}
// Convolving a small area light with the normal distribution widens the
// lobe while preserving its projected mass. Both layers see the same lamp.
vec3 areaBRDF(vec3 N,vec3 L,vec3 V,vec3 base,float metal,float rough,float film,float sourceVariance){
 float nl=dot(N,L),nv=dot(N,V);
 if(nl<=0.||nv<=0.)return vec3(0.);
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
 return nl*(transmission*lit+coatF*ggxSmith(nl,nv,nh,topA*topA+sourceVariance));
}
vec3 brdf(vec3 N,vec3 L,vec3 V,vec3 base,float metal,float rough,float film){
 return areaBRDF(N,L,V,base,metal,rough,film,0.);
}
`,Js=`in vec4 tint,params;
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
`,ei=`in vec4 pigments,props; in vec3 wp,wn;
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
 // Keep a single height estimate when a projected ray covers less than
 // one texel. Bound the number of fetches for dual-exposure surfaces.
 if(quality<1.5||dot(travel,travel)<width2){
  return uv+travel*(surfaceHeight(uv,id,lod,wash)-.5);
 }
 vec2 origin=uv+.5*travel;
 float last=1.-surfaceHeight(origin,id,lod,wash);
 int count=wash>0.?5:9;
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
 vec3 s=textureLod(source,q,blur).rgb;
 // At a raking angle a glossy floor spreads the image of a lamp along
 // the projected vertical. Use the projection Jacobian so the glint
 // rolls with the camera and narrows when looking straight down.
 if(quality>.5&&spread>.0001&&coverage>0.){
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
 rough=filteredRoughness(rough,n);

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
  lo+=sunlight*direct*brdf(n,sun,V,base,met,rough,film);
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
  vec3 top=vec3(.83,2.22,2.9)*brdf(n,normalize(A),V,base,met,max(.47,rough),film);
  vec3 bottom=vec3(1.74,.63,.19)*brdf(n,normalize(B),V,base,met,max(.47,rough),film);
  lo+=falloff*(top/(.21+dot(A,A))+bottom/(.15+dot(B,B)));
 }
 #ifdef DESK_LIGHT
 if(atDesk(wp)&&quality>.5){
  vec3 dl;
  vec3 flux=deskLight(wp,abs(wp.z-10.)>2.,dl);
  lo+=flux*brdf(n,dl,V,base,met,max(.43,rough),film)*2.55*occlusion;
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
  lo+=radiance*brdf(n,D*inversesqrt(d2),V,base,met,max(.41,rough),0.)*(1.-smoothstep(9.,16.,distance2));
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
    lo+=Li*areaBRDF(n,L,V,base,met,max(rough,.24),film,.0144/(r2+.17));
    // Integrate broad strips across the wet top coat to suppress hot pixels.
    float gleam=max(0.,dot(reflect(-L,n),V));
    lo+=Li*film*max(n.y,0.)*.129*pow(gleam,31.);
   }
  }
  vec3 r=reflect(-V,n);
  lo+=film*waterFresnel(dot(n,V))*skyBounce(r)*.92;
 }else{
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
   Li*=fixtureVisibility(i,wp,delta,N,d2);
   // A finite luminaire subtends a larger angle at the workbench.
   // Convolve its angular extent into the GGX slope to bound glints.
   lo+=Li*areaBRDF(n,normalize(delta),V,base,met,rough,film,.0049/(d2+.06));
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
  lo+=flux*brdf(n,L,V,base,met,max(.36,rough),0.);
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
   lo+=Li*areaBRDF(n,L,V,base,met,max(.275,rough),film,.00068);
  }
 }
 if(lamp>.001){
  float attenuation=1./(.28+dot(wp-eye,wp-eye));
  lo+=areaBRDF(n,V,V,base,met,rough,film,.0007*attenuation)*inspectionFlux(-V)*attenuation;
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
`,gf=`// One short secondary ray per visible point, using the main camera depth.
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
`,bf=`in vec2 vUv;out vec4 color;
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
`,xf=`// Powered glass, its spill and the image in standing water share one drive.
// Use the physical source position rather than the position being shaded.
float signDrive(vec3 p){
 float gain=feeder(p)*(1.-shed*.74)*mix(1.,flicker,.6);
 if(p.x>20.&&p.x<28.2&&p.z< -5.)gain*=supply;
 if(p.x>20.&&p.x<28.2&&abs(p.z)<5.)gain*=mix(.09,1.,night);
 return gain;
}

#ifdef NEON_STRIPS
uniform int signCount;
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
 return power.rgb*signDrive(source.xyz)*(lobe*t*t/(d2+power.w)+rim);
}
#endif
`,yf=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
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
`,wf=`in vec2 vUv;out vec4 color;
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
 // Four bilinear taps cover the adjacent fog texels on High.
 bool crossFilter=quality>.5&&quality<1.5;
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
  if(all(lessThan(abs(oldUV-.5),vec2(.5)))){
   vec4 old=texture(history,oldUV);
   float projected=zNow+log2(pr.w)/12.;
   float agree=1.-smoothstep(.003,.012,abs(old.a-projected));
   // React to lights going out and animated geometry without velocity
   // vectors. A flat surface has tighter bounds than a wire silhouette.
   vec3 delta=old.rgb-col;
   float mismatch=max(abs(delta.r),max(abs(delta.g),abs(delta.b)));
   float detail=smoothstep(.035,.52,contrast);
   float motionTrust=1.-smoothstep(.045+.08*detail,.19+.29*detail,mismatch);
   float limit=.022+.15*detail;
   float pixels=length(offset*size);
   // No history on a stationary camera, including animated hands and rain.
   float moving=smoothstep(.014,.18,pixels)*(1.-smoothstep(5.,24.,pixels));
   col+=clamp(delta,-limit,limit)*(agree*motionTrust*historyWeight*moving);
  }
 }
 color=vec4(col,historyWeight<0.?1.:zNow);
}
`;function kf(){let t=null,e=null,n=!1,u=-1;const g={history:{value:null},historyWeight:{value:-1}},b={value:null},c=(r,m)=>new Co(r,m,{depthBuffer:!1,stencilBuffer:!1});function i(){g.history.value=b.value=null,g.historyWeight.value=-1,t==null||t.dispose(),e==null||e.dispose(),t=e=null,n=!1}function a(r,m,p,o,k,y,l){if(!(r.tier>0&&r.temporal!==!1&&(!r.capture||r.temporal===!0)&&m>.78)){t&&i();return}(!t||t.width!==p||t.height!==o)&&(i(),t=c(p,o),e=c(p,o)),(k||y>.072||y<=0||l!==u)&&(n=!1),u=l,g.history.value=n?t.texture:null,g.historyWeight.value=n?Math.min(.79,Math.exp(-18*y)):0}function h(r,m,p){if(r(m,e),!e)return;b.value=e.texture,r(p,null);const o=t;t=e,e=o,n=!0}return{prepare:a,finish:h,discard:i,params:g,image:b}}const Mf=`// Display-referred detail restoration after integration, bounded separately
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
`,zf=`// One pass per layer, two RGBA8 attachments. Use point samples in source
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
`,he=t=>({value:t}),Jt=(...t)=>new pe(...t),J0=(t=1,e=1,n=!1,u=!1)=>new Co(t,e,{depthBuffer:n,depthTexture:n?new Fa(t,e,pa):null,type:Nr,generateMipmaps:u,minFilter:u?V1:ro}),Pf="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Yt=(t,e,n=Pf,u={})=>new bt({glslVersion:b0,vertexShader:n,fragmentShader:e,uniforms:t,depthWrite:!1,depthTest:!1,...u});function Sf(t,e){return Promise.all([Ki(t.capture,e),t.capture?_a([512,1024,2048][t.tier]):La(e)]).catch(n=>({error:n}))}async function Nf(t,e,n,u=Sf(n),g=()=>{},b=async()=>{}){P2();const c=new Br({canvas:t,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!c.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const i=new us(64,1,.039,155),a=new no,h=new no,r=new fa(-1,1,1,-1,0,1),m=new fa(-22.7,22.7,17.025,-17.025,.1,83),p={format:qr,type:Rr};function o(){if(n.capture)return!1;const ae=c.getContext(),le=new Co(4,4,{...p,depthBuffer:!1});try{return c.setRenderTarget(le),ae.checkFramebufferStatus(ae.FRAMEBUFFER)===ae.FRAMEBUFFER_COMPLETE}finally{c.setRenderTarget(null),le.dispose()}}const k=o();function y(ae,le){const xe=J0(1,1,ae,le);return k&&Object.assign(xe.texture,p),xe}const l=y(!0,!0),s=new He;let f=0;const v=y(!0,!1),d=y(!0,!0),x=new Co(1,1,{format:ii,type:Ra,depthTexture:new Fa(1,1,pa)}),w=J0(),M=y(!1,!0),z=J0(64,64,!1,!0);let S=J0(),D=J0(),q=new He,P=!0,R=0,I=!0;const V=uf(),L={albedo:he(null),packedMap:he(null)};let A=Jt(...ir).normalize(),T=new He,N=new He,C=new He;const H=new Float32Array(16),j={fair:he(Jt()),figureScale:he(1),exportBus:he(1),contacts:he(H),roadLight:he(null),feed:he(new ao(1,1)),cupSwing:he(0),...V.uniforms,...L,rain:he(0),shower:he(0),rotor:he(0),deskSpin:he(0),deskTaps:he(new Float32Array(12)),night:he(0),supply:he(1),time:he(0),shed:he(0),heat:he(0),wet:he(.78),flicker:he(1),quality:he(n.tier),lamp:he(0),fog:he(1),eye:he(i.position),front:he(Jt()),sun:he(A),sunlight:he(Jt(10.6,7.27,4.02)),shadow:he(x.depthTexture),lightMatrix:he(T),lampBounds:he(null),practical:he([]),power:he([]),lights:he(0),splash:he(0),cloud:he(0),mirrorEye:he(Jt()),bankEye:he(Jt()),mirrorY:he(.009),lensEye:he(new nn),mirror:he(null),reflectOn:he(0),reflectedView:he(C),bankMap:he(null),bankView:he(s),bankOn:he(0),worldClip:he(new He),contactWeight:he(0),clipInv:he(N),size:he(new ao),zBuffer:he(v.depthTexture),src:he(v.texture),vol:he(w.texture),meter:he(null),bloom:he(M.texture),ev:he(0),previous:he(q),t:he(0),speed:he(0),shutterMix:he(0),focus:he(6),edge:he(1),roll:he(0),hdr:he(0),flare:he(0),sunUV:he(new ao)},B=C2();let _=null,O=null;Object.assign(j,{pathWeight:he(0),lightField:he(null),rayRows:he(B.data)});const $=R2(j);function Z(){return _??(_=B2().then(ae=>{ae&&(O=ae.keys,j.lightField.value=Cn(ae.texture))}))}const F=J2(c.capabilities.maxFragmentUniforms),E=d1+Pc+`
`+(F?"#define NEON_STRIPS "+F+`
`:"")+xf+`
`,X=c.capabilities.maxFragmentUniforms>=288,Q=tc+`
`+(X?`#define TWO_LEVELS
`:"")+E+V.glsl+`
`+U2+`
`;Object.assign(j,{signCount:he(0),signCenter:he(null),signPanel:he(null),signPower:he(null)}),j.inspection=he(Array.from({length:5},()=>new pe));const J=Yt(j,Q+Qs+j1+F1+ei,Js,{depthWrite:!0,depthTest:!0,side:Bn}),G=Yt(j,`#define SHARD
`+Q+Qs+j1+F1+ei,Js,{transparent:!0,side:Bn,depthTest:!0,forceSinglePass:!0}),U=new Fe(new Bt(128,32,16),Yt(j,d1+E2,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Dr,depthTest:!0}));U.renderOrder=4,a.add(U);let Y=194;const W=()=>(Y=Math.imul(1664525,Y)+1013904223>>>0)/4294967296,te=new wt,fe=[];for(let ae=0;ae<5900;ae++)fe.push(W()*21-7.8,W()*8,W()*29-14.5);te.setAttribute("position",new Ye(fe,3));const oe=new li(te,Yt(j,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",d1.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:Eo}));a.add(oe);const ee=Yt({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:Bn,colorWrite:!1}),K=Yt(j,Q+gf+`
`+bf),ce=new Fe(new t0(2,2),K);ce.frustumCulled=!1,h.add(ce);function re(ae,le){ce.material=ae,c.setRenderTarget(le),c.render(h,r)}const ie=Yt({src:j.src},yf),ne=Yt({src:j.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),me=Yt({avg:he(z.texture),old:he(null),dt:he(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),ge=J0(1,1,!1,!0);j.softScene=he(null);const be=Yt(j,js+`
  in vec2 vUv;uniform sampler2D src,zBuffer;uniform vec4 lensEye;
  uniform mat4 clipInv;out vec4 color;
  void main(){
   color=isolateFar(src,zBuffer,vUv,vec2(clipInv[3].w-clipInv[2].w,2.*clipInv[2].w),lensEye);
  }`),Te=kf();Object.assign(j,Te.params);const qe=Yt({resolved:Te.image,size:j.size,t:j.t,edge:j.edge},Mf),Ce=Yt(j,d1+js+wf),ze=new us,at=new hs(Jt(0,1,0),-.009),ct=j.size.value,Ze=new no;for(const ae of[J,G,K,ie,ne,me,ee])Ze.add(new Fe(ce.geometry,ae));const ft=new no;ft.add(new Fe(ce.geometry,Ce),new Fe(ce.geometry,qe)),c.setRenderTarget(v);const Gt=c.compileAsync(Ze,r);c.setRenderTarget(null);const pt=c.compileAsync(ft,r),We=typeof e=="function"?await e():e,Yo=K2(We.events);j.roadLight.value=Yo.data;const lo=H2(a,j),kn=wc(a,j,We.events),Qt=Rc(We),U0=ec(We.labels,F);j.signCenter.value=U0.centers,j.signPanel.value=U0.panels,j.signPower.value=U0.watts,j.practical.value=Qt.positions,j.power.value=Qt.power;const sn=new $o(Qt.cells,128,128,Fr,pa);sn.needsUpdate=!0,j.lightTiles=he(sn);let fo=Qt.revision;j.lampBounds.value=Qt.bounds,j.lights.value=We.lights.length;const Zo=il(a,J),O0=ll(a,J),Mn=hl(a,J),po=I2(a,J),uo=fl(a,J);function ho(ae){for(const le of[ae.index,...Object.values(ae.attributes)])le==null||le.onUpload(function(){this.array=null})}function Cn(ae){var le;return!n.capture&&((le=ae==null?void 0:ae.image)!=null&&le.data)&&(ae.onUpdate=xe=>{xe.image.data=null}),ae}const a0=[];for(let[ae,le]of We.draws??n0(We)){We.draws&&ho(le);let xe=new Fe(le,ae==="glass"?G:J);xe.name=ae,xe.frustumCulled=!!We.draws,xe.renderOrder=ae==="glass"?2:ae==="out"?1:0,a.add(xe),a0.push(xe)}const H0=[["H-3 · Lantern gallery",uc,29],["H-3 · Cantilever",mc,32],["H-3 · Compute loft",fc,29],["Hẻm 12 · Shop fittings",kc,16],["Hẻm 12 · Arcade",Mc,13],["05 · Rack hardware",Ic,10],["Hẻm OS · Desktop",zc,8]].map(([ae,le,xe])=>{const Pe=le();We.draws&&ho(Pe);const Se=new Fe(Pe,J);return Se.name=ae,Se.matrixAutoUpdate=!1,a.add(Se),{mesh:Se,build:le,range:xe}});We.parts.length=0,g("mesh"),await b();const C1=Uc(Vr,a,!1,j.time,j.sun,j.sunlight),mo=el(a,j,Yt,W,E);let St,un=null;const En=new Vt;async function vo(ae){let le=performance.now();un=new Vt,a.add(un),un.add(En),St=Ec(ae,n);for(let[xe,Pe,Se,Ie,$e=0,gt=0,Hn=0]of We.labels){performance.now()-le>25&&(await b(),le=performance.now());const Gn=Pi(xe)?-1:xe.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(xe)?2.2:0,An=/^(?:club-screen|run-\d|fab-(laser|mill|print|repair|matter)|owner-screen-|house-screen-|works-screen-|wing-screen|dock-screen-|wreck-screen-)/.test(xe),dt=Yt({...j,screen:he(An),luminous:he(xe.startsWith("metro-")?1.8:xe.startsWith("river-shop")?.48:Gn),print:he(null)},Q+Sc+`uniform bool screen;uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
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
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let lt=new Fe(new t0(Se,Ie),dt);lt.position.set(...Pe),lt.rotation.set(Hn,$e,gt),lt.renderOrder=1,(Pe[1]+Ie*.5<7?En:un).add(lt),St.bind(lt,xe,Pe[1]>3.2)}g("print"),await go()}let Ko;function go(){return Ko??(Ko=Qo())}async function Qo(){const ae=await u;if(u=null,ae.error)throw ae.error;const[le,xe]=ae;G0(le,xe),n.capture&&n.tier>0&&await Z(),await n1,g("gpu"),await b()}function G0(ae,le){for(const[xe,Pe]of Object.entries({...ae.uniforms,...le}))j[xe].value=Cn(Pe.value);V.refine=ae.refine,V.meta=ae.meta}let Wt=0,Un=n.capture?n.tier:0,hn=!1,_t=0,zn=!1;const bo=new Set;function s0(ae){if(n.capture||!V.refine||bo.has(ae))return;bo.add(ae);const le=_e;V.refine(ae).then(xe=>{if(!xe||le!==_e)return;const{prefix:Pe,t:Se,meta:Ie}=xe,$e=j[Pe+"fcProbeVolume"];$e.value.dispose(),$e.value=Cn(Se),j[Pe+"fcProbeSize"].value.set(...Ie.grid),j[Pe+"fcProbeStep"].value=Ie.step}).catch(xe=>{console.warn("Using compact lighting.",xe.message)})}function Jo(){n.capture||!n.body||(n.tier&&s0(n.night>=.5?1:0),Un!==n.tier&&!zn&&W0(n.tier).catch(ae=>{ae.name!=="AbortError"&&(console.warn("Keeping current materials.",ae.message),n.tier=Un,On())}))}async function W0(ae,le=!1){const xe=++Wt;zn=!0;try{await rn(ae,xe,_e,le)}finally{xe===Wt&&(zn=!1)}}async function rn(ae,le,xe,Pe){if(jt)throw Error("Restoring graphics");if(ae===Un){!Pe&&n.tier!==ae&&(n.tier=ae,On());return}const Se=()=>{if(xe!==_e||le!==Wt)throw new DOMException("Detail selection changed","AbortError")},Ie=async gt=>{Se(),gt&&c.initTexture(Cn(gt)),await b(),Se()},$e=ae===0?await La():await _a([512,1024,2048][ae],Ie,c,zf);if(xe!==_e||le!==Wt){Object.values($e).forEach(gt=>gt.value.dispose());return}for(const gt of Object.keys($e))j[gt].value.dispose(),j[gt].value=Cn($e[gt].value);Un=ae,!Pe&&n.tier!==ae&&(n.tier=ae,On())}const xo=Fc(),_0=v2();let Pn=1,y0=!1,w0=null;function On(ae=!1){ae!==!0&&(xo.reset(),Pn=1);const le=Math.max(1,t.clientWidth),xe=Math.max(1,t.clientHeight),[Pe,Se]=u2(le,xe,devicePixelRatio,n.tier,Pn,n.capture,n.adaptive);ct.set(Pe,Se),i.aspect=le/xe,i.fov=e0.radToDeg(2*Math.atan(1.196/Math.max(1.12,i.aspect))),i.updateProjectionMatrix(),(t.width!==Pe||t.height!==Se)&&c.setSize(Pe,Se,!1),v.setSize(Pe,Se);const Ie=n.adaptive&&!n.capture?Pn:1;j.figureScale.value=Ie;const $e=[.33,.485,Ie<.8?.51:Ie<1?.62:.705][n.tier],gt=n.capture?$e:Math.min($e,Math.sqrt(1152*648/(Pe*Se))),Hn=n.capture?gt:[.32,.43,.54][n.tier];d.setSize(Math.ceil(Pe*gt),Math.ceil(Se*gt)),w.setSize(Math.ceil(Pe*Hn),Math.ceil(Se*Hn)),M.setSize(Math.ceil(Pe/3),Math.ceil(Se/3));const Gn=Qc(Pe,Se,n.tier);l.setSize(Math.max(1,Math.floor(Pe*Gn)),Math.max(1,Math.floor(Se*Gn))),j.bankMap.value=null,j.bankOn.value=0;const An=n.capture?4096:[2048,3072,4096][n.tier];x.setSize(An,An*.75),ae?j.reflectOn.value=0:(I=!0,P=!0)}const e1=Nl(a,J);rl(a,j);const i0=cf(a,j,Q,!!We.draws&&!n.capture,We.occluders),k0=a.getObjectByName("Shift workers"),t1=kl(k0,J),yo=sc(a,J,j),ue=cc(a,j),we=Z2(k0,J);function Ee(){po.beforeDepth(),k0.visible=mo.group.visible=!1;const ae=w0?Jt(w0.x,6,gi-18):y0?Jt(-45,6,36):Jt(7,4,0);m.position.copy(ae).addScaledVector(A,40),m.lookAt(ae),m.updateMatrixWorld(),T.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),kn.visible=oe.visible=U.visible=!1,un&&(un.visible=!1),lo.visible=!1;for(const{mesh:le}of H0)le.visible=!0;a.overrideMaterial=ee,a0.forEach(le=>{le.visible=le.name!=="glass",le.geometry.setDrawRange(0,1/0)}),c.setRenderTarget(x),c.render(a,m),a.overrideMaterial=null,a0.forEach(le=>le.visible=!0),kn.visible=oe.visible=U.visible=!0,un&&(un.visible=!0),I=!1,mo.group.visible=!0}const Mt=new ms,zt=new ms,Rt=j.worldClip.value,xt=Jt(),qt=We.draws?rr(We.occluders):null;function At(ae,le,xe=C,Pe=j.mirrorY.value,Se=d.height){var Gn,An;const Ie=le?zt.setFromProjectionMatrix(xe):Mt;lo.visible=lo.geometry.boundingBox.distanceToPoint(i.position)<9,qt==null||qt.prepare(ae.position,Ie,le?Pe:null),St==null||St.face(ae,le?Se:v.height,qt);for(const{mesh:dt,range:lt}of H0){const Wn=dt.geometry.boundingBox;dt.visible=Ie.intersectsBox(Wn)&&Wn.distanceToPoint(i.position)<lt*(n.tier===0?.65:1)}const $e=i.position,gt=$e.x<-8.3||$e.z<-19.5||$e.z>22||$e.x>31;kn.visible=Pe<0||$e.x<92&&(gt||$e.y>4.52),En.visible=ae.position.y<15||j.front.value.y<-.54||!((An=(Gn=n.body)==null?void 0:Gn.bike)!=null&&An.sky);const Hn=Math.max(720,v.height/Pn)*.5*ae.projectionMatrix.elements[5];for(const dt of a0){const lt=dt.geometry.boundingBox;if(dt.visible=!(le&&(dt.name==="glass"||dt.name==="detail"&&Pe>=0))&&!(dt.name==="detail"&&lt&&ae.position.y>16&&lt.max.y<5)&&(!We.draws||!lt||(lt.max.x>-30||ae.position.x<-17||lt.min.z<26||ae.position.y>7)&&Ie.intersectsBox(lt)),dt.visible&&lt&&(qt!=null&&qt.hides(lt))&&(dt.visible=!1),dt.visible&&dt.geometry.userData.ends){const Wn=lr(dt.geometry.userData.ends,lt.distanceToPoint(ae.position),Hn);dt.geometry.setDrawRange(0,Wn),Wn||(dt.visible=!1)}}}const Sn=Jt(),vt=Jt(),Ge=new hs,Ne=new nn,st=new nn;function r0(ae,le,xe){(le===l?j.bankEye:j.mirrorEye).value.copy(i.position),at.constant=-ae,ze.copy(i),ze.position.y=-2*at.constant-i.position.y,i.getWorldDirection(Sn),Sn.y*=-1,ze.up.set(0,1,0).applyQuaternion(i.quaternion),ze.up.y*=-1,ze.lookAt(vt.copy(ze.position).add(Sn)),ze.updateMatrixWorld();const Se=Ge.copy(at).applyMatrix4(ze.matrixWorldInverse);Ne.set(Se.normal.x,Se.normal.y,Se.normal.z,Se.constant);const Ie=ze.projectionMatrix.elements;st.set((Math.sign(Ne.x)+Ie[8])/Ie[0],(Math.sign(Ne.y)+Ie[9])/Ie[5],-1,(1+Ie[10])/Ie[14]),Ne.multiplyScalar(2/Ne.dot(st)),Ie[2]=Ne.x,Ie[6]=Ne.y,Ie[10]=Ne.z+1,Ie[14]=Ne.w,ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),xe.multiplyMatrices(ze.projectionMatrix,ze.matrixWorldInverse),j.eye.value=ze.position,ze.getWorldDirection(j.front.value),At(ze,!0,xe,ae,le.height),c.setRenderTarget(le),c.render(a,ze)}let _e=0,jt=!1;We.draws&&(t.addEventListener("webglcontextlost",ae=>{ae.preventDefault(),_e++,jt=!0,Wt++,zn=!1,clearTimeout(_t)}),t.addEventListener("webglcontextrestored",async()=>{const ae=_e;try{const[le,xe,Pe]=await Promise.all([cr(b,203909,!0),Ki(!1),La()]);if(ae!==_e)return;le.draws.forEach(([,Se],Ie)=>{ho(Se),a0[Ie].geometry=Se});for(const Se of H0){const Ie=Se.build();ho(Ie),Se.mesh.geometry=Ie}i0.restore(),$.release(),j.lightField.value=null,O=_=null,We.draws=le.draws,G0(xe,Pe),Un=Wt=0,bo.clear(),P=I=!0,jt=!1}catch(le){if(ae!==_e)return;console.error("Graphics recovery failed",le);const xe=document.getElementById("fail");xe&&(xe.hidden=!1,xe.textContent="Graphics unavailable. Reload to reconnect.")}}));function Ke(){if(!jt){hn=!0,Wt++,zn=!1,clearTimeout(_t),Un>0&&(_t=setTimeout(()=>{hn&&!jt&&W0(0,!0).catch(ae=>{ae.name!=="AbortError"&&console.warn("Could not park materials.",ae.message)})},3e3)),$.release(),f=0,j.bankMap.value=null,j.bankOn.value=0,j.mirror.value=null,j.reflectOn.value=0,Te.discard(),St==null||St.trim(!0);for(const ae of[v,d,l,x,w,M,z,S,D,ge])ae.dispose();P=I=!0}}function De(ae,le,xe){var Qa,Ja,es,ts,ns,os,as,ss,is,rs,cs,ls,fs,ps;if(jt)return;hn&&(hn=!1,clearTimeout(_t),Wt++,zn=!1),R>=3&&Jo();const Pe=xo.step(n.pacingDt??le,!n.capture&&!!n.adaptive);Pe!==Pn&&(Pn=Pe,On(!0));const Se=i.position.z>180&&!n.metro?bi(i.position):null;Se!==w0&&(w0=Se,I=!0);const Ie=i.position.x<(y0?-22:-24)&&i.position.z>23&&i.position.z<180;Ie!==y0&&(y0=Ie,I=!0);const $e=j.feed.value,gt=P?1:1-Math.exp(-le*9);j.exportBus.value+=((((Qa=xe.served)==null?void 0:Qa.D)===!1?0:1)-j.exportBus.value)*gt,$e.x+=((((Ja=xe.served)==null?void 0:Ja.B)===!1?.035:1)-$e.x)*gt,$e.y+=((((es=xe.served)==null?void 0:es.C)===!1?.025:1)-$e.y)*gt,Qt.update(i.position,xe,le,P,n.night??0),Qt.revision!==fo&&(sn.needsUpdate=!0,fo=Qt.revision);const Hn=n.rays!==!1&&n.tier>0;Hn?(_||Z(),O&&$.update(c,B.update(Qt,(ts=n.body)==null?void 0:ts.doors,O))):$.release();const Gn=Hn&&O;j.pathWeight.value=Gn?P||n.capture?1:Math.min(1,j.pathWeight.value+le*3.6):0,j.contactWeight.value=n.contact===!1?0:j.pathWeight.value,Yo.update((ns=n.body)==null?void 0:ns.bike),j.signCount.value=un?U0.update(i.position,n.tier):0,e1(i.position),i.updateMatrixWorld(),i.getWorldDirection(j.front.value),N.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),P&&q.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),j.night.value=n.night??0,j.supply.value=n.supply??1,St==null||St.begin(R,ae,{state:xe,copies:n.copies,licensed:n.licensed,posted:n.posted,bookings:n.bookings,cargo:n.cargo,lease:n.lease,exportMW:n.exportMW,arrayMW:n.arrayMW,punk:n.punk,net:n.net,rack:j.supply.value,night:j.night.value,fab:n.fab||{},supply:j.supply.value},c,i),j.cloud.value=n.cloud||0,j.rain.value=n.rain||0,j.shower.value=+!!n.shower,mo.update(),j.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-j.night.value)*(1-.83*(n.cloud||0))),j.rotor.value=_0.step(j.supply.value,le),j.shutterMix.value=P?0:h2(le),j.time.value=j.t.value=ae,j.heat.value=Math.max(0,(xe.temp-90)/60),j.shed.value+=((n.dark??xe.dark)-j.shed.value)*(P?1:1-Math.exp(-le*2.4)),j.flicker.value=.981+.017*Math.sin(47*ae)-.25*Math.pow(.5+.5*Math.sin(16.32*ae),23)*j.shed.value;const An=n.lamp?1:n.reading||0;j.lamp.value=i.userData.monitor?0:P?An:j.lamp.value+(An-j.lamp.value)*(1-Math.exp(-le*10)),j.contacts.value=((as=(os=n.body)==null?void 0:os.ripples)==null?void 0:as.data)??H,j.wet.value=n.film??Math.min(1,n.wet*(1-.985*(n.summer||0))+j.rain.value),j.ev.value=n.ev+(i.userData.monitorEV||0)+.17*(n.summer||0),j.fog.value=n.fog+.71*j.rain.value,j.quality.value=n.tier,j.speed.value=n.motion??.5,j.focus.value=n.focus||6,j.edge.value=n.lens?1:0,j.splash.value=Math.max(0,1-Math.abs(ae%23-8)*.5);const dt=n.sunset||0;Math.abs(A.y-(.41-dt*.115)/Math.hypot(.84,.41-dt*.115,.32))>.0018&&(A.set(-.84,.41-dt*.115,-.32).normalize(),I=!0),O0(ae),Mn(ae,n),uo(n.metro,i.position),Zo((ss=n.body)==null?void 0:ss.doors)&&(I=!0),C1(i),yo.visible=!1,I&&Ee(),k0.visible=!0;const lt=i.position,Wn=lt.x>-18&&lt.x<19&&Math.abs(lt.z)<20&&lt.y<11,$a=Wn&&n.friday;j.fair.value.set($a?1-.62*j.shed.value:0,n.fairBeat??ae*128/60,n.reducedMotion?1:0),yo.refresh($a),ue(Wn),po(ae,le,n,i.position),Mt.setFromProjectionMatrix(Rt.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),t1(n.body,ae,i,Mt.planes);const wo=$c(i,Mt),ko=wo??.009;j.mirrorY.value!==ko&&(j.mirrorY.value=ko,j.bankMap.value=null,j.reflectOn.value=0);const Xa=m2(i)&&j.wet.value>.015&&i.position.y>ko&&i.position.y<5.6&&!(i.position.z>15&&i.position.y>3.2),Ya=n.reflect&&(wo!==null||Xa),Ji=wo===null?Ii(n.tier):n.tier===0&&!n.capture?2:1,E1=X&&n.reflect&&Xa&&i.position.y>.009&&j.wet.value>.12&&Kc(Mt,wo)&&!(n.capture&&n.bank===!1);E1||(j.bankMap.value=null,f>0&&(f=n.reflect?f-1:0,f||l.dispose()));const o1=E1&&(P||!j.bankMap.value||R%[6,3,2][n.tier]===0),Za=Ya&&(P||!j.reflectOn.value||o1||R%Ji===0);i0(n.body??null,!!n.third||!!i.userData.monitor,ae,j.night.value,n.capture?null:Mt.planes,Za?ko:null),we((is=n.body)==null?void 0:is.daily);const Ka=xt.copy(i.position).addScaledVector(A,50).project(i);if(j.sunUV.value.set(.5+.5*Ka.x,.5+.5*Ka.y),j.flare.value=i.position.x<7.8&&j.front.value.dot(A)>.48?.087*j.sunlight.value.x/10.6:0,!n.reflect&&j.mirror.value&&(j.mirror.value=null,j.reflectOn.value=0,d.dispose()),Za){i0.beforeMirror(i.position,((rs=n.body)==null?void 0:rs.talking)>0?n.body.talking:null,wo===null);const ar=j.bankMap.value;j.mirror.value=j.bankMap.value=null,j.reflectOn.value=0,oe.visible=!1;try{r0(ko,d,C),o1&&r0(.009,l,s)}finally{j.eye.value=i.position,i.getWorldDirection(j.front.value),oe.visible=!0,i0.afterMirror()}j.mirror.value=d.texture,j.bankMap.value=o1?l.texture:ar,o1&&(f=90),j.reflectOn.value=1}else Ya||(j.reflectOn.value=0);j.bankOn.value=+E1;const er=n.portrait!==!1&&(!!n.body||!!n.portrait)&&!((cs=n.body)!=null&&cs.bike)&&!((ls=n.body)!=null&&ls.daily)&&!i.userData.monitor,tr=n.capture&&n.portraitActor&&!n.body?{talking:n.portraitActor}:n.body,nr=i0.eyeFocus(i,tr,le,P,er),a1=n.portrait!==!1&&!i.userData.monitor&&((ps=(fs=n.body)==null?void 0:fs.daily)==null?void 0:ps.lensInfo)||nr,or=n.capture&&!n.body&&n.fStop?Math.max(1,n.fStop):1.45;j.lensEye.value.set(a1.metres,a1.halfSpan,nl(i.projectionMatrix.elements[5],a1.metres,or)*v.height*a1.strength,Math.min(15,v.height*.018)),At(i,!1),Te.prepare(n,Pn,v.width,v.height,P,le,j.hdr.value),c.setRenderTarget(v),c.render(a,i),re(K,w),re(ie,M),re(ne,z),me.uniforms.old.value=S.texture,me.uniforms.dt.value=P?12:le,re(me,D),j.meter.value=D.texture,[D,S]=[S,D],j.lensEye.value.z>.01?(ge.setSize(Math.ceil(v.width/2),Math.ceil(v.height/2)),j.softScene.value=null,re(be,ge),j.softScene.value=ge.texture):j.softScene.value=null,Te.finish(re,Ce,qe),St==null||St.trim(),q.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),P=!1,R++}On(),c.setRenderTarget(v);const Tt=c.compileAsync(a,i);c.setRenderTarget(null);const n1=Promise.all([Tt,Gt,pt]);return n.capture&&await go(),await b(),{cam:i,renderer:c,render:De,resize:On,quality:W0,park:Ke,get gi(){return V.meta},addDecals:vo,uniforms:j,resetMeter(){P=!0},triangles:a0.reduce((ae,le)=>ae+le.geometry.index.count/3,0)+H0.reduce((ae,{mesh:le})=>ae+le.geometry.attributes.position.count/3,0)}}export{Nf as engine,Sf as preload};
