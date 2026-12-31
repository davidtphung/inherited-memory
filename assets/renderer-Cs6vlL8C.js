import{b as Z0,m as Do,r as I0,a as Zi,c as as,S as Ki,w as Qi,g as Ji,p as er}from"./build-BbjUfeI3.js";import{t as Zs,i as b1,l as x1,b as ho,q as y1,a as tr,p as nr,c as or,f as Ks,s as Qs,d as ar,e as sr}from"./club-n7yTMHMZ.js";import{t as Ve,r as Mt,s as Ke,cC as wa,g as ao,bD as zt,d0 as mn,V as fe,q as kt,cL as Y0,d5 as q0,bK as aa,cy as io,cx as b0,cp as It,n as ka,as as ir,af as rr,a7 as Bo,b as w1,U as Ma,aH as cr,cX as zo,bk as lr,bP as En,cm as Vo,i as Js,aC as fr,bx as ei,aF as ti,aa as pr,ca as vn,d9 as Un,d1 as Nt,cl as ot,aw as dn,C as at,ce as L0,d7 as un,cU as Yt,a as o0,ct as Dt,M as _e,ak as ni,cA as hn,cd as Co,ao as st,D as F0,S as za,bt as Lo,cH as Pa,cP as oi,cr as ur,cZ as dr,cY as R1,cO as hr,cz as I1,bF as Xt,cf as mr,bL as vr,cs as ai,cu as gr,a5 as Sa,cM as si,L as Aa,d4 as ii,cn as br,b$ as xr,P as ss,m as sa,aj as is,aJ as yr,F as rs,ay as wr,aE as kr,H as Mr,B as zr}from"./geometry-BZTEUwC5.js";import{W as Pr,T as Sr}from"./webgl-D_avGAQ3.js";import{p as In,t as ia,c as N1,a as Ar,g as k1,s as jr,k as ri,b as ci,h as c0,w as M1,l as Tr,d as Ir,i as cs,f as Lr,e as ja,j as Bn,r as li,m as fi,n as pi,o as s1,q as Fr,u as qr,v as z1,x as Rr,y as Nr,z as To,A as Dr,B as ls,C as Br,D as Vr,E as Cr,F as Rt,G as Bt,H as Er,I as Ur,J as ui,K as di,L as ra,M as hi,N as Or,O as Hr,P as Cn,Q as fs,R as mi,S as Gr,T as _r,U as Wr,V as rt,W as $r,X as Xr,Y as Yr,Z as Zr,_ as Kr,$ as Qr,a0 as Jr,a1 as e2,a2 as ps,a3 as t2,a4 as n2,a5 as o2,a6 as a2}from"./index-DC7zfDbL.js";import{b as i1,d as s2,l as us,o as i2,g as ds,r as hs,a as r2,s as zn}from"./runoff-CZ1JocrU.js";import{s as On,p as c2,k as l2,m as f2,d as p2,a as u2,t as d2,b as h2,c as m2}from"./supper-DHdVC1ql.js";function v2(){const e=[],t=(u,o)=>e.push({g:u,mat:o,o:{},gain:1}),n=[],d=[];for(let u=0;u<19;u++){const o=n.length/3;for(let k=0;k<=7;k++)for(let w=0;w<=4;w++){const f=k/7,a=w/4,l=.185+f*(b1.r-.185),v=2*Math.PI*u/19+.45*f-.19*f*f+(.279-.062*f)*a,r=(a-.5)*(.123+.024*f)-.036*Math.sin(a*Math.PI)+.036*f*f;if(n.push(r,l*Math.cos(v),l*Math.sin(v)),w===4||k===7)continue;const x=o+k*5+w,y=x+4+1;d.push(x,x+1,y,y,x+1,y+1)}}const i=new Mt;i.setAttribute("position",new Ke(n,3)),i.setIndex(d),i.computeVertexNormals(),t(i,[11,"a0b8ba",.56]);const s=(u,o,k,w)=>t(new q0(o,k,5,36).rotateY(Math.PI/2).translate(u,0,0),w),h=new wa([[.001,-.262],[.049,-.257],[.119,-.221],[.185,-.132],[.219,-.034],[.22,.101]].map(([u,o])=>new ao(u,o)),30);t(h.rotateZ(-Math.PI/2),[12,"274859",.34]),s(-.145,.181,.01,[12,"e6b645",.31]),s(.077,b1.r,.022,[11,"aeb0a9",.72]);for(const u of[0,.42,.84])t(new zt(.061,.012,.026).rotateZ(.46).translate(-.091,.199,0).rotateX(u),[12,"f7e2b1",.23]);const c=Z0({parts:e})[0][1],m=c.attributes.params;for(let u=0;u<m.count;u++)m.setXY(u,-3,-2.364);return c.computeBoundingSphere(),c}function g2(){const e=[],t=[],n=[];for(const[p,i]of Zs.entries())for(let s=0;s<22;s++){const h=e.length/3;for(let c=0;c<4;c++)e.push(26.455,12.045,i),t.push(c%2*2-1,(c>>1)*2-1,(s+.67*p)/22,Math.cos(s*5.13+p));n.push(h,h+1,h+2,h+1,h+3,h+2)}const d=new Mt;d.setAttribute("position",new Ke(e,3)),d.setAttribute("seed",new Ke(t,4)),d.setIndex(n),d.boundingSphere=new mn(new fe(27,15,-29),7);const g=new kt({uniforms:{clock:{value:0},density:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),b=new Ve(d,g);return b.name="Mưa Nắng · vapour",b.visible=!1,b}function b2(e,t){const n=v2(),d=Zs.map((h,c)=>{const m=new Ve(n,t);return m.name="GT 0"+(c+1)+" · Mưa Nắng",m.position.set(b1.x,b1.y,h),e.add(m),m}),g=g2();e.add(g);const b=()=>{g.visible=!1};let p=0,i=0;function s(h,c,m,u){const o=Y0.clamp((m.exportMW||0)/6,0,1),k=o>p?.86:2.2,w=Math.max(0,c),f=-Math.expm1(-w/k);i=(i+12.43*(o*w+(p-o)*f*k))%(2*Math.PI),p+=(o-p)*f;for(let a=0;a<d.length;a++){const l=d[a];l.visible=l.position.distanceToSquared(u)<36**2,l.rotation.x=i+a*1.17}return g.visible=p>.015&&g.geometry.boundingSphere.center.distanceToSquared(u)<65**2,g.material.uniforms.clock.value=h,g.material.uniforms.density.value=p*(.062-.042*(m.night||0)),p}return s.beforeDepth=b,s}const x2=`// Updated only on a fixture hand-off or a moving leaf. Each pixel is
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
`;function y2(e){const t=new aa(-1,1,1,-1,0,1),n=new io;n.setAttribute("position",new Ke([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,2,1,3]);const d=new b0(new Float32Array(96),1).setUsage(It);n.setAttribute("fixture",d);const g=new ka(1,1,ir);g.compareFunction=rr,g.minFilter=g.magFilter=Bo;const b=new w1(1,1,{depthTexture:g,format:cr,type:Ma}),p=g.clone();p.needsUpdate=!0,Object.assign(e,{byLamp:{value:p},tintedLeaf:{value:null},raySize:{value:160}});const i=new zo,s=new kt({glslVersion:En,uniforms:e,fragmentShader:x2,depthFunc:lr,depthWrite:!0,depthTest:!0,vertexShader:`in float fixture;
  uniform highp sampler2D rayRows;
  uniform vec4 practical[96];
  flat out int slot;flat out vec2 meta;flat out vec3 origin;
  void main(){
   slot=int(fixture);
   origin=practical[slot].xyz;
   meta=texelFetch(rayRows,ivec2(slot,0),0).xy;
   vec2 xy=vec2(slot%12,slot/12)+(position.xy*.5+.5);
   gl_Position=vec4(xy/vec2(6.,4.)-1.,0.,1.);
  }`}),h=new Ve(n,s);h.frustumCulled=!1,i.add(h);const c=new Float32Array(e.rayRows.value.image.data.length);function m(o,k){const w=e.byLamp.value===p;if(!k&&!w)return;const f=e.rayRows.value.image.data;let a=0;for(let x=0;x<96;x++){let y=w;for(let M=4*x;M<f.length;M+=384)for(let P=M;P<M+4;P++)f[P]!==c[P]&&(y=!0,c[P]=f[P]);y&&(d.array[a++]=x)}if(!a)return;const l=e.lightField.value.image.width;e.raySize.value=l,b.setSize(12*(l+4),8*(l+4)),n.instanceCount=a,d.needsUpdate=!0;const v=o.autoClear,r=o.getRenderTarget();try{o.autoClear=!1,o.setRenderTarget(b),o.render(i,t),e.byLamp.value=b.depthTexture,e.tintedLeaf.value=b.texture}finally{o.autoClear=v,o.setRenderTarget(r)}}function u(){e.byLamp.value!==p&&(b.dispose(),e.byLamp.value=p,e.tintedLeaf.value=null)}return{update:m,release:u}}const w2="./",k2="?b=1416b97b3a6b",Pn=96,D1=8,vi=(e,t,n)=>Math.fround(e)+","+Math.fround(t)+","+Math.fround(n);function M2(e){const t=e.indexOf(10);if(t<1||t>32768)throw Error("Bad light field header");const{version:n,side:d,lamps:g}=JSON.parse(new TextDecoder().decode(e.subarray(0,t)));if(n!==1||!Number.isInteger(d)||d<16||d>512||!Array.isArray(g)||g.length>256||!g.length||e.length!==t+1+d*d*g.length)throw Error("Invalid light field");const b=new Map;for(const i of g){if(!Array.isArray(i)||i.length!==3||!i.every(s=>Number.isFinite(s)&&Number.isFinite(Math.fround(s))))throw Error("Invalid light origin");b.set(vi(...i),b.size)}if(b.size!==g.length)throw Error("Repeated light origin");const p=new ei(e.subarray(t+1),d,d,g.length);return p.format=ti,p.minFilter=p.magFilter=pr,p.needsUpdate=!0,{texture:p,keys:b}}async function z2(){if(!globalThis.DecompressionStream)return null;try{const e=await fetch(w2+"fast/traced.pack"+k2,{priority:"low"});if(!e.ok)throw Error("Light field HTTP "+e.status);const t=e.body.pipeThrough(new DecompressionStream("gzip"));return M2(new Uint8Array(await new Response(t).arrayBuffer()))}catch(e){return console.warn("Using direct lighting without the static shadow field.",e.message),null}}function P2(e,t,n,d){const g=e.kind==="roller",b=e.kind==="bamboo",p=e.kind==="frosted",i=e.w*.5,s=g?ia(e,0,t):0,h=b?ia(e,1,t):p?i*t:0;n[d]=e.x+(e.axis==="z"?h:0),n[d+1]=e.y+(s+e.h)*.5,n[d+2]=e.z+(e.axis==="x"?h:0),n[d+3]=(e.axis==="x"?1:-1)*(e.kind==="gate"?.31:e.kind==="frosted"?.48:b?.93:1),n[d+4]=p?i*(1-t):i,n[d+5]=(e.h-s)*.5,n[d+6]=b||g||p?0:i*t,n[d+7]=0}function S2(){const e=new Float32Array(Pn*4*(1+D1*2)),t=new Vo(e,Pn,1+D1*2,Js,fr),n=new Float64Array(In.length).fill(-1),d=new Float32Array(8),g=Array.from({length:Pn},()=>[]);let b=-1,p=null;function i(s,h,c){let m=b!==s.revision||p!==c;const u=h==null?void 0:h.list;for(let o=0;o<In.length;o++){const k=u?u[o].f:In[o].court?0:1;n[o]!==k&&(n[o]=k,m=!0)}if(!m)return!1;if(b!==s.revision||p!==c){p=c,b=s.revision;const o=s.positions;for(let k=0;k<Pn;k++){const w=k*4,f=o[w],a=o[w+1],l=o[w+2],v=g[k];e[w]=(c==null?void 0:c.get(vi(f,a,l)))??-1,v.length=0;for(let r=0;r<In.length;r++){const x=In[r],y=x.axis==="x",M=y?f-x.x:l-x.z,P=Math.max(0,Math.abs(y?l-x.z:f-x.x)-x.w*(x.kind==="bamboo"?1.5:.5)),S=Math.max(0,x.y-a,a-x.y-x.h);M*M+S*S+P*P<54.5&&v.push(r)}}}for(let o=0;o<Pn;o++){let k=0;for(const w of g[o]){const f=In[w],a=n[w];if(a>=.999&&f.kind!=="roller"&&f.kind!=="bamboo")continue;if(k===D1)break;P2(f,a,d,0);const l=4*(o+Pn*(1+2*k));for(let v=0;v<4;v++)e[l+v]=d[v],e[l+Pn*4+v]=d[4+v];k++}e[4*o+1]=k}return t.needsUpdate=!0,!0}return{data:t,update:i,candidates:g}}const A2=`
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

`,j2=`// The direct renderer shares one radial depth cache across still scenery,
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
`;function T2(){const e=[];function t(p,i,s,h,c,m,u){const o=new zt(h,c,m).translate(p,i,s);o.setAttribute("part",new Un(new Uint8Array(24).fill(u),1)),e.push(o)}t(0,0,.002,.071,.107,.005,0),t(0,.009,.009,.056,.061,.011,1),t(0,.009,.016,.049,.052,.004,2),t(0,-.035,.009,.054,.014,.009,3);for(const p of[-1,1])t(p*.029,.009,.012,.005,.018,.017,4);const n=new io().copy(Do(e)),d=new Float32Array(4*N1),g=new vn,b=new fe;for(let p=0;p<N1;p++)d.set(Ar(p),4*p),g.expandByPoint(b.fromArray(d,4*p));return n.boundingBox=g.expandByVector(new fe(.036,.054,.021)),n.boundingSphere=n.boundingBox.getBoundingSphere(new mn),n.setAttribute("socket",new b0(d,4)),n.instanceCount=N1,n}function I2(e,t){const n=T2(),d=new kt({glslVersion:En,uniforms:t,vertexShader:`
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
   }`}),g=new Ve(n,d);return g.name="Hall 4 · DANCO export array",g.matrixAutoUpdate=!1,g.visible=!1,e.add(g),g}const{sin:Ue,cos:Je,PI:Ln}=Math,Io=Ln*2,A0=(...e)=>new fe(...e),ms={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],silk:[10,"ebcf99"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},L2=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function vs(e,t,n=0){const d=e?.244*t:.042+.159*t;if(!e)return[d,.0028+.08*d,0];if(e<0)return[d,-.0028,0];const g=-.119*n,b=k1.pivot[0]*.001,p=k1.pivot[1]*.001,i=d-b,s=.0028+.08*d-p;return[b+Je(g)*i-Ue(g)*s,p+Ue(g)*i+Je(g)*s,0]}function F2(e,t){const n=[];let d=0;function g(a,l,v=1){n.push({name:a,mat:ms[a]||I0[a],gain:v,g:l,o:{}})}function b(a,l,v,r,x,y,M,P=0,S=1){g(a,new Nt(1,14,9).scale(x,y,M).rotateZ(P).translate(l,v,r),S)}function p(a,l,v,r,x){g(a,new ot(v,r,x,32).translate(0,l,0))}function i(a,l,v,r,x=r){const y=A0(...l),M=A0(...v),P=M.clone().sub(y),S=y.add(M).multiplyScalar(.5),R=new ot(x,r,P.length(),8);R.applyQuaternion(new Yt().setFromUnitVectors(A0(0,1,0),P.normalize())),g(a,R.translate(S.x,S.y,S.z))}function s(a,l,v,r=11){const x=new L0(l.map(y=>A0(...y)));g(a,new un(x,r,v,5))}function h(a,l,v,r){g(a,new q0(v,r,6,36).rotateX(Ln/2).translate(0,l,0))}const{form:c,id:m}=t,u=c==="broth",o=c==="bread",k=m==="bun"||m==="rieu";if(e==="bowl"){g("porcelain",new wa(L2.map(a=>new ao(...a)),40),1.32),h("jade",.039,.109,.0032),h("rim",.05,.112,.0021),h("jade",-.045,.052,.0035);for(let a=0;a<22;a++){const l=a*Io/22;for(const v of[-1,1]){const r=new Nt(1,6,4).scale(.004,.014,.0015);r.rotateZ(.5*v).rotateX(.31).translate(.0055*v,.016,.104).rotateY(l),g(a%3?"jade":"rim",r)}}if(p(u?k?"chilli":"soup":"milk",.024,.101,.096,.014),u)for(let a=0;a<19;a++){const l=[];for(let v=0;v<=10;v++){const r=.04+.017*Ue(v*.85+a*.49),x=v*.57+a*.78;l.push([Je(x)*r+.011*Je(a),.032+.005*Ue(v+a),Ue(x)*r+.019*Ue(a)])}s("milk",l,.002,24)}else{for(let a=0;a<80;a++){const l=a*2.399,v=.081*Math.sqrt(a/80);b(m==="xoi"&&a%3?"yellow":"milk",Ue(l)*v,.034+.009*Je(v*14),v*Je(l),.009,.004,.005,Ue(a))}m!=="xoi"&&(b("porcelain",.038,.046,-.014,.047,.009,.049),b("yellow",.04,.053,-.017,.02,.013,.019))}if(m==="pho"||m==="bun"){for(let a=0;a<5;a++){const l=a*.453-.36,v=a*2.71,r=(P,S,R)=>{const F=.0045*Ue(P*190+v)+.0019*Je(R*307+v);return A0(P,.038+.0015*a+S+F+R*.32,.064+R).applyAxisAngle(A0(0,1,0),l-1.38)},x=new Nt(1,16,8).scale(.026,.0035,.013),y=x.attributes.position;for(let P=0;P<y.count;P++){const S=r(y.getX(P),y.getY(P),y.getZ(P));y.setXYZ(P,S.x,S.y,S.z)}x.computeVertexNormals(),g("brisket",x,.94+.09*(a%3));const M=[];for(let P=-6;P<=6;P++){const S=P/7;M.push(r(.026*S,.0013,.012*Math.sqrt(1-S*S)).toArray())}s("marrow",M,.00128,12)}for(let a=0;a<5;a++){const l=a*2.39;g("onion",new q0(.0055,.00115,5,14).rotateX(1.31+.39*Je(l)).rotateZ(.19*Ue(l)).translate(.04*Je(l),.041+.002*Ue(l),.04*Ue(l)))}for(let a=0;a<3;a++)g(a===1?"herb":"basil",new Nt(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(a*.84-.78).translate(.04,.04,-.029))}else for(let a=0;a<6;a++){const l=a*.43-.28;b(m==="ca"?"cut":m==="rieu"?"shrimp":m==="meal"||m==="xoi"?"mustard":"pork",-.049*Je(l),.046,.06*Ue(l),.02,.007,.015,a*.52,1.23)}for(let a=0;a<26;a++){const l=a*13.21,v=.053+.03*Ue(a*4.33);b(a%7===0?"red":a%2?"cuke":"herb",v*Je(l),(u?.038:.054)+.004*Ue(a*3.7),v*Ue(l),.003,.002,a%3?.005:.011,a*1.76)}if(u)for(let a=0;a<9;a++){const l=a*.31;b("chilli",Je(l)*.082,.032,Ue(l)*.082,.005,.001,.005)}}else if(e==="sticks"){const a=u?2:1;for(let l=0;l<a;l++){const v=u?2*l-1:0;v>0&&(d=n.reduce((P,S)=>P+S.g.attributes.position.count,0));const r=P=>vs(v,P),x=r(0),y=r(.831),M=r(1);i(u?"cardboard":"metal",x,y,.0022,.0042),i(u?"maroon":"brass",y,M,.0042,.0047),u&&i("rim",y,r(.867),.0046)}if(!u){i("metal",[.03,4e-4,0],vs(0,0),.0033,.0022);const l=new Nt(1,24,12).scale(.024,.0012,.016),v=l.attributes.position;for(let r=0;r<v.count;r++){const x=v.getX(r),y=v.getZ(r);v.setY(r,v.getY(r)+.006*((x/.024)**2+(y/.016)**2))}l.rotateZ(-.147).translate(.009,-.001,0).computeVertexNormals(),g("metal",l)}}else if(e==="mouthful"){if(u)for(let a=0;a<6;a++)s(a%2?"milk":"silk",[[0,0,0],[0,-.08,0]],.0017,24);else b("milk",.006,.006,0,.017,.007,.013,-.147),b(m==="tam"?"pork":"yellow",.006,.013,0,.009,.005,.007,-.147);u||b("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(e==="cup"){p("mug",-.033,.044,.033,.087),h("rim",-.074,.032,.002),h("ivory",.009,.044,.0024);for(let a=0;a<26;a++){const l=a*Io/26;i("jade",[.033*Ue(l),-.066,.033*Je(l)],[.044*Ue(l),.009,.044*Je(l)],.0012)}h("metal",.075,.047,.002),g("jade",new ot(.047,.044,.065,36,1,!0).translate(0,.042,0)),h("ivory",.02,.045,.0015);for(let a=0;a<4;a++){const l=a*Ln/2;i("metal",[.043*Ue(l),.01,.043*Je(l)],[.047*Ue(l),.075,.047*Je(l)],.001)}s("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(e==="liquid"){p(m==="lime"?"cuke":m,.035,.046,.043,.066),m==="coffee"&&h("cut",.063,.044,.002);for(let a=0;a<6;a++){const l=a*Io/6;g("ice",new zt(.018,.017,.019).rotateZ(.51*a).rotateX(l).translate(.026*Je(l),.069,.026*Ue(l)))}m==="lime"&&b("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(e==="wrap"){if(o){b("crust",0,.014,-.109,.042,.027,.116,0,1.48),b("crust",0,-.023,-.107,.041,.018,.112,0,1.18),b("cut",0,-.011,-.108,.044,.007,.11);for(let v=0;v<5;v++){const r=-.021-.036*v;b("pork",.002,-.006,r,.044,.008,.021,.06*v),b("cuke",.017,.003,r,.028,.004,.024,-.18),b("shrimp",-.02,0,r,.023,.005,.019,.2),b("cut",.002,.037-.017*((v-2)/2)**2,r-.016,.029,.003,.006);for(const x of[-1,1])b("herb",x*.041,.004,r,.014,.004,.012,x*.53)}}else{b("milk",0,0,-.069,.027,.024,.075);for(let v=0;v<4;v++){const r=-.018-v*.029;b("shrimp",-.006,.012,r,.02,.013,.012),b("cuke",.016,-.006,r,.012,.015,.016),b("herb",.001,.001,r,.012,.023,.016)}}const a=o?.045:.029,l=o?.175:.116;g("paper",new ot(a+.002,a-.002,o?.112:.072,22,1,!0).rotateX(Ln/2).translate(0,0,-l),.79),b("chalk",0,0,o?-.231:-.152,a*.96,a*.95,.007,0,.83);for(const[v,r,x]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])g(x,new ot(a+.0029,a+.0025,r,23,1,!0).rotateX(Ln/2).translate(0,0,-l*v));for(let v=0;v<4;v++)for(const r of[-1,1]){const x=r*.54+v*.098;b("maroon",a*Ue(x),a*Je(x),-l,.003,.002,.012,-x)}}else if(e==="quilt"){const a=new dn(1,1,48,44);g("maroon",a,1.52)}const w=Z0({parts:n})[0][1];if(e==="mouthful"&&u&&(w.attributes.position.setUsage(It),w.attributes.normal.setUsage(It)),d){const{position:a,normal:l}=w.attributes;w.userData.pick={upper:d,xyz:a.array.slice(d*3),normals:l.array.slice(d*3)},a.setUsage(It),l.setUsage(It)}const f=w.attributes.params;for(let a=0;a<f.count;a++)f.setX(a,-3);if(e==="quilt"){const a=w.attributes.tint;for(let l=0;l<f.count;l++){const v=l%49,r=Math.floor(l/49),x=r===0||r===3||v===2||v===46,M=r===2&&v%3===1?[7,"b2754b"]:x?ms.vermilion:I0.maroon,P=1.48+.11*Je(v*Ln/3)*Je(r*Ln/3)+.09*Ue(v*3.3+r*4.87),S=new at("#"+M[1]).multiplyScalar(P);a.setXYZ(l,S.r,S.g,S.b)}}for(const a of n)a.g.dispose();return w}function q2(e,t){if(e.userData.taken===t.taken)return;const{position:n}=e.attributes;if(!e.userData.tip){const g=e.userData.tip=[],b=t.form==="bread",p=b?.044:.028;for(let i=0;i<n.count;i++){const s=n.getZ(i),h=n.getX(i)/p,c=n.getY(i)/p,m=W0((s+(b?.108:.077))/(b?.101:.071));if(m<=0)continue;const u=1-.23*Math.min(1,h*h+.43*c*c);g.push(i,s,m*u)}}const d=e.userData.tip;for(let g=0;g<d.length;g+=3)n.setZ(d[g],d[g+1]-d[g+2]*t.taken);n.needsUpdate=!0,e.computeVertexNormals(),e.userData.taken=t.taken}function R2(e,t){const{position:n,normal:d}=e.attributes,{upper:g,xyz:b,normals:p}=e.userData.pick;if(e.userData.opening===t)return;e.userData.opening=t;const i=-.119*t,s=Je(i),h=Ue(i),c=k1.pivot[0]*.001,m=k1.pivot[1]*.001;for(let u=0;u<b.length;u+=3){const o=g+u/3,k=b[u]-c,w=b[u+1]-m;n.setXY(o,c+s*k-h*w,m+h*k+s*w),d.setXY(o,s*p[u]-h*p[u+1],h*p[u]+s*p[u+1])}n.needsUpdate=d.needsUpdate=!0}function N2(e,t){var k;const{position:n}=e.attributes,{t:d,fall:g,swallow:b,lipDelta:p}=t,i=Math.max(0,g.y-.028),s=(k=e.userData).pts??(k.pts=Array.from({length:25},()=>A0())),h=A0(),c=A0(),m=A0(),u=b>0,o=u?p.length():0;for(let w=0;w<6;w++){const f=w*2.373+(d>2.1?.86:0),a=(.078+.029*w)*(1-b),l=Math.min(a,i+.012),v=W0((i-a+.01)*23),r=(w-2.5)*.0022,x=W0(i*11),y=t.pickup;for(let M=0;M<=24;M++){const P=(M-3)/21,S=Math.abs(P)*(P<0?.1*(1-b):l),R=o>1e-7?Math.max(0,1-S/o):0,F=Math.max(0,S-o),z=l>.001?F/l:0,A=(1-v)*z*z,q=W0(z*4)*(.003+.006*v)*x,H=-g.x*A*.46+.018*z*v*Ue(8*d+f*.24),E=-g.z*A-.02*z*v*Ue(d*11+f*.165),T=p.x*R+r+H+q*Ue(12*z+f+3*d),N=p.y*R+.002-F,C=p.z*R+E+.0038*Math.tanh(21*P)+q*Je(9*z-f+3*d),G=s[M].set(T,N,C);if(G.y+g.y<.073){const $=Math.hypot(T+g.x,C+g.z),I=.074+.033*W0((G.y+g.y-.024)*20);$>I&&(G.x=I*(T+g.x)/$-g.x,G.z=I*(C+g.z)/$-g.z)}}for(let M=0;M<=24;M++){h.copy(s[Math.min(M+1,24)]).sub(s[Math.max(0,M-1)]).normalize(),c.set(0,h.z,-h.y).normalize(),m.crossVectors(h,c);const P=.00152*y*(M===0||M===24?.42:1);for(let S=0;S<6;S++){const R=P*Je(S*Io/5),F=P*Ue(S*Io/5),z=s[M];n.setXYZ(w*150+M*6+S,z.x+R*c.x+F*m.x,z.y+R*c.y+F*m.y,z.z+R*c.z+F*m.z)}}}n.needsUpdate=!0,e.computeVertexNormals()}function D2(e,t,n){const{position:d}=e.attributes;for(let g=0;g<d.count;g++){const b=g%49/48,p=1-Math.floor(g/49)/44,i=-.51+b*1.17,s=-.983+p*(1.067+t)+.01*Je(22*b)-p*p*.093*W0((-i-.1)*5),h=.017*Ue(35*b-2*p)+.009*Je(21*b+11*p)+.007*Ue(45*b+14*p),c=1-W0((Math.abs(i-.015)-.124)*3.78),m=.077*Math.exp(-((s+.817)**2)*112),u=.121*Math.exp(-((s+.406+.16*i)**2)*36),o=.034*W0((p-.89)*14),k=.034*Math.sin(2.75*n)*Math.max(0,s),f=-.071-.055*W0((-s-.35)*2.2)+c*(.289+u+m+k)+h+o-1.62*Math.max(0,-s-.934,-i-.416);d.setXYZ(g,i,f,s)}d.needsUpdate=!0,e.computeVertexNormals()}const W0=e=>Math.max(0,Math.min(1,e))**2*(3-2*Math.max(0,Math.min(1,e)));function B2(e,t){const n=new Map;let d;return function(b){if(d!==b){for(const p of n.values())e.remove(p),p.geometry.dispose();n.clear(),d=b}if(b)for(const[p,i]of Object.entries(b.tools)){let s=n.get(p);s||(s=new Ve(F2(p,b),t),s.name="Lan · "+p,s.matrixAutoUpdate=!1,s.frustumCulled=!1,e.add(s),n.set(p,s)),p==="quilt"&&D2(s.geometry,b.pull,b.t),p==="wrap"&&q2(s.geometry,b),p==="sticks"&&b.form==="broth"&&R2(s.geometry,b.open),s.visible=p!=="mouthful"||b.swallow<.999,p==="mouthful"&&b.form==="broth"&&(s.visible=b.pickup>.001,s.visible&&N2(s.geometry,b)),s.matrix.copy(i),s.matrixWorldNeedsUpdate=!0}}}function V2(e){const t=e.filter(s=>s[0]==="skyLamp").map(([,s,h,c,m])=>new o0(s,h,c,m)),n=Array.from({length:10},()=>new o0),d=new Float32Array(n.length),{sin:g,cos:b}=Math;function p(s,h,c,m,u,o,k){if(k>=d[h-1])return;let w=h-1;for(;w>s&&k<d[w-1];)n[w].copy(n[w-1]),d[w]=d[w-1],w--;d[w]=k,n[w].set(c,m,u,o)}function i(s){if(!(s!=null&&s.sky)||s.y<10){if(n[0].w!==0)for(const u of n)u.set(0,0,0,0);return}d.fill(1/0);const h=-g(s.yaw),c=-b(s.yaw);for(const u of t){const o=u.x-s.x-4*h,k=u.z-s.z-4*c;p(0,4,u.x,u.y,u.z,u.w,o*o+k*k)}const m=s.pedal?.86:.59;n[4].set(s.x+h*m,s.y+(s.pedal?.765:.986),s.z+c*m,10+s.yaw+s.bar),d[4]=0;for(const u of s.traffic){if(!u.visible)continue;const o=u.x-s.x,k=u.z-s.z,w=o*h+k*c;if(w<-6)continue;const f=u.yaw+u.bar;p(5,10,u.x-.645*g(f),u.y+.94,u.z-.645*b(f),(u.electric?10:-10)+f,o*o+k*k+Math.max(0,-w)*16)}for(let u=0;u<n.length;u++)d[u]===1/0&&n[u].set(0,0,0,0)}return{data:n,update:i}}const C2={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},E2=e=>e>=288?4:0,gi=e=>e==="nine-court"?"maze":e.startsWith("ident-")?e.slice(6):null;function U2(e,t=4){const n=[],d=new Float32Array(t*4),g=new Float32Array(t*4),b=new Float32Array(t*4);for(const[h,c,m,u,o=0]of e){const k=h.startsWith("skyway-")&&h.endsWith("-bay"),w=k?[.51,.84,1]:C2[gi(h)];if(!w||!(m>0&&u>0))continue;const[f,a,l]=c,v=Math.sin(o),r=Math.cos(o),x=n.find(P=>!P.both&&P.rgb===w&&P.w===m&&P.h===u&&P.nx*v+P.nz*r<-.999&&Math.hypot(P.x-f,P.y-a,P.z-l)<.24);if(x){x.both=!0,x.x=.5*(f+x.x),x.y=.5*(a+x.y),x.z=.5*(l+x.z);continue}const y=Math.min(8.5,(k?9.8:3.05)*m*u),M=Math.min(6.4,2.05+1.6*Math.sqrt(m*u));n.push({x:f,y:a,z:l,w:m,h:u,nx:v,nz:r,rgb:w,power:y,invReach:1/(M*M),both:!1})}const p=new Int32Array(t+1),i=new Float64Array(t+1);function s(h,c){if(!t)return 0;const m=c===0?Math.min(3,t):t;i.fill(196);for(let k=0;k<n.length;k++){const w=n[k],f=(w.x-h.x)**2+(w.y-h.y)**2+(w.z-h.z)**2;if(f>=i[m])continue;let a=m;for(;a&&i[a-1]>f;)i[a]=i[a-1],p[a]=p[a-1],a--;i[a]=f,p[a]=k}let u=0;const o=Math.sqrt(i[m]);for(;u<m&&i[u]<i[m];u++){const k=n[p[u]],w=u*4,f=Math.min(1,(o-Math.sqrt(i[u]))/1.9),a=k.power*f*f*(3-2*f);d[w]=k.x,d[w+1]=k.y,d[w+2]=k.z,d[w+3]=k.invReach,g[w]=k.nx,g[w+1]=k.nz,g[w+2]=(k.both?-.5:.5)*k.w,g[w+3]=.5*k.h,b[w]=k.rgb[0]*a,b[w+1]=k.rgb[1]*a,b[w+2]=k.rgb[2]*a,b[w+3]=.13+.305*k.w*k.h}return u}return{centers:d,panels:g,watts:b,update:s}}const O2=`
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
`,H2={iron:[11,"526268",.66],black:[12,"20262b",.34],rubber:[9,"151620"],brass:[11,"bf7941",.64],ply:[6,"78492c"],red:[12,"a32920",.36],aqua:[10,"2ffbea",0,1],rose:[10,"ff2658",0,1],ember:[10,"ff8835",0,1],grey:[11,"abc0ba",.63],ceramic:[9,"ede4c6"]};function G2(){const e=[],t=[],n=[],d=[],g=[],b=new zt,p=new ot(1,1,1,16),i=new _e,s=new Yt,h=new fe,c=new fe,m=new at,u=new fe,o=new ni,k=new fe(0,1,0);function w(r,x,y,M,P,S,R,F){const[z,A,q=0,H=0]=H2[x],E=e.length/3;m.set("#"+A);const[T,N,C]=m.toArray().map(G=>Math.round(255*Math.sqrt(G/1.125)));i.compose(h.set(y,M,P),s,c.set(S,R,F)),o.getNormalMatrix(i);for(let G=0;G<r.attributes.position.count;G++)h.fromBufferAttribute(r.attributes.position,G).applyMatrix4(i),u.fromBufferAttribute(r.attributes.normal,G).applyNormalMatrix(o),e.push(h.x,h.y,h.z),t.push(Math.round(127*u.x),Math.round(127*u.y),Math.round(127*u.z),0),n.push(T,N,C,z),d.push(-1,-1,Math.round(q*100),-1-H);for(const G of r.index.array)g.push(G+E)}function f(r,...x){s.identity(),w(b,r,...x)}function a(r,x,y,M,P,S,R=!1){s.setFromAxisAngle(c.set(1,0,0),R?Math.PI/2:0),w(p,r,x,y,M,P,S,P)}function l(r,x,y,M,P,S,R,F=.038){const z=c.set(P-x,S-y,R-M).length();s.setFromUnitVectors(k,c.normalize()),w(b,r,(x+P)/2,(y+S)/2,(M+R)/2,F,z,F)}for(const r of jr)for(let x=0;x<4;x++){const y=.47+x*.934;f("black",r,y,-7.41,.953,.927,.91);for(const M of[-1,1])f("iron",r+M*.449,y,-6.943,.043,.89,.045);a("iron",r,y,-6.931,.39,.057,!0),a("rubber",r,y,-6.89,.338,.036,!0),a("black",r,y,-6.862,.129,.042,!0),f(x%2?"rose":"ember",r,y-.42,-6.929,.128,.021,.033)}f("iron",-.59,.464,-6.26,2.94,.93,.924),f("black",-.59,.94,-6.26,3,.1,1);for(let r=0;r<36;r++)f("rubber",-1.967+r*.079,.49,-5.789,.054,.745,.038);for(const r of[-1.49,.31])a("grey",r,1.018,-6.28,.364,.046),a("rubber",r,1.047,-6.28,.34,.018),a("rose",r,1.062,-6.28,.084,.012);for(let r=0;r<10;r++){const x=-1.02+r*.096;f("rubber",x,1,-6.25,.025,.022,.5),f("grey",x,1.023,-6.34+.14*Math.sin(r*3.2),.073,.044,.065);for(let y=0;y<3;y++)f(y===0?"aqua":"ember",x,1.007,-6.56+y*.051,.053,.026,.031)}f("black",-.59,2.66,-8.38,4.61,2.62,.38);for(const r of[-2.79,1.61])f("iron",r,1.963,-8.37,.114,3.926,.34),f("rose",r,2.646,-8.157,.039,2.56,.034);for(const r of ri){f("ply",-5.68,.892,r,.995,.105,2.94);for(const x of[-1,1]){for(const M of[-1,1])f("iron",-5.69+M*.398,.416,r+1.34*x,.094,.832,.094);f("iron",-5.986,1.61,r+1.39*x,.056,1.4,.057);const y=r+.68*x;f("black",-5.78,1.319,y,.103,.53,.786),f("iron",-5.811,1.062,y,.07,.245,.086),f("black",-5.391,.963,y,.303,.034,.643);for(let M=0;M<5;M++)for(let P=0;P<(M===4?6:13);P++){const S=M===4&&P===2,R=M===4?[-.252,-.21,-.042,.126,.168,.21][P]:(P-6)*.042+.008*(M%2);f(M===0&&!P?"ember":M===4?"iron":"grey",-5.48+M*.048,.989,y+R,.037,.019,S?.286:.036)}f("black",-5.63,.404,y,.746,.79,.744);for(let M=0;M<6;M++)f("iron",-5.243,.113+M*.116,y,.025,.072,.691),f(M===2?"ember":"aqua",-5.221,.117+M*.116,y+.24,.015,.021,.067)}f("red",-5.97,2.079,r,.13,.635,2.906),f("aqua",-5.912,1.748,r,.191,.032,2.82),f("grey",-5.515,1.118,r,.041,.35,.054);for(let x=0;x<10;x++){const y=x*.314159,M=y+.314159;l("brass",-5.515,1.182+.133*Math.sin(y),r+.122*Math.cos(y),-5.515,1.182+.133*Math.sin(M),r+.122*Math.cos(M),.025)}for(const x of[-1,1])f("rubber",-5.515,1.166,r+x*.127,.124,.132,.042),f("aqua",-5.447,1.17,r+x*.127,.009,.033,.033)}for(let r=0;r<6;r++){const x=r%2?3.24:-1.83,y=(Math.floor(r/2)-1)*4.95,M=r%2===0,P=(r===2||r===3?!M:M)?"aqua":"rose",S=M?12.846:12.45;a("iron",x,(S+10.55)*.5,y,.054,S-10.55),a("black",x,10.383,y,.26,.39),a("grey",x,10.205,y,.275,.057),a(P,x,10.147,y,.212,.064);for(const R of[-1,1])f("brass",x+R*.29,10.476,y,.052,.54,.108)}const v=new Mt;return v.setAttribute("position",new Ke(e,3)),v.setAttribute("normal",new hn(t,4,!0)),v.setAttribute("tint",new Un(n,4)),v.setAttribute("params",new hn(d,4)),v.setIndex(g),v.computeBoundingBox(),v.computeBoundingSphere(),b.dispose(),p.dispose(),v}function _2(e){const t=document.createElement("canvas");t.width=1024,t.height=1536;const n=t.getContext("2d");n.fillStyle="#050915",n.fillRect(0,0,1024,1536);const d=(m,u,o,k="#ffebe1",w=950)=>{n.textAlign="center",n.font="900 "+o+"px system-ui,sans-serif",n.fillStyle=k,n.fillText(m,512,u,w)};for(let m=0;m<35;m++){n.strokeStyle=m%4?"#a32852":"#ff6030",n.lineWidth=m%4?2:5,n.beginPath();for(let u=0;u<=100;u++){const o=u/100,k=1024*o,w=Math.sin(Math.PI*o),f=222+(m-17)*10*w+82*Math.sin(14*o+m*.126)*w;n.lineTo(k,f)}n.stroke()}n.shadowColor="#050917",n.shadowBlur=10,d("H   –   3      /      T H Ứ   S Á U",76,38,"#48ffeb"),d("ĐÊM MỞ",309,199),d("H A C K E R   H O U S E    +    B C I   F A I R E",423,39,"#6ffff1"),n.shadowBlur=0,d("BCI    /    BÀN TAY",637,99,"#73fdec"),d("01   •   INTERFACE LAB     /     THỬ THIẾT BỊ",689,34),d("NHÀ MỞ    /    GPU",823,94,"#ff9960"),d("02   •   OPEN WEIGHTS     /     MẠNG NỘI BỘ",876,35);for(let m=0;m<4;m++){const u=256*m,o=1236,k=["#71f5ec","#ff9c6b","#70f1b5","#7cc8ff"][m];if(n.save(),n.translate(u,o),n.fillStyle="#0a1b25",n.fillRect(1,0,254,162),n.fillStyle=k,n.textAlign="left",n.font="bold 13px monospace",n.fillText(["01 / MOTOR SIGNAL","02 / GRIP FORCE","03 / HẺM 12 MESH","04 / GPU LOAD"][m],11,20),n.fillRect(10,28,236,1),n.fillRect(10,131,236,1),n.fillRect(236,9,8,8),n.font="11px monospace",n.fillText(["05 kHz   ·   CH 01—03","OPEN   04    /   05","LOCAL ONLY  +  8 PEERS","H3   /   8 × 24 GB"][m],10,150),n.strokeStyle=k,n.lineWidth=2,m===0)for(let w=0;w<3;w++){n.beginPath();for(let f=11;f<=245;f++){const a=3+8*Math.sin(.054*f+w)**6;n.lineTo(f,50+w*31+a*(Math.sin(.41*f+3*w)+.4*Math.sin(f*1.7+w)))}n.stroke()}if(m===1)for(let w=0;w<5;w++){const f=[.51,.85,.8,.67,.45][w];n.fillRect(16+46*w,121-94*f,31,94*f),n.fillStyle="#ffefb1",n.fillRect(16+46*w,113-94*f,31,3),n.fillStyle=k}if(m===2){for(let w=0;w<8;w++){const f=w*.785398,a=127+Math.cos(f)*91,l=81+Math.sin(f)*40;n.beginPath(),n.moveTo(127,81),n.lineTo(a,l),n.stroke(),n.fillRect(a-4,l-4,8,8)}n.fillStyle="#fc9963",n.fillRect(117,71,20,20)}if(m===3)for(let w=0;w<8;w++){const f=8+Math.round(7*Math.abs(Math.sin(w*4.33)));for(let a=0;a<16;a++)n.fillStyle=a<f?a>12?"#ff6e45":k:"#243947",n.fillRect(12+a*14.6,37+11*w,12,8)}n.restore()}d("T Ầ N G   S Ố     ×     H – 3",1123,68,"#ffbb7e"),d("D E C K    0 1      /      Y Ê U   C Ầ U   N H Ạ C",1175,29,"#75f8ff");const g=new Co(t);g.anisotropy=4;const b=new Mt,p=[],i=[],s=[];function h(m,u,o,k,w,f,a,l=!1,v=-1){const r=p.length/3;for(const[x,y]of[[0,0],[1,0],[1,1],[0,1]]){const M=(x-.5)*k;p.push(m+(l?0:M),u+(y-.5)*w,o-(l?M:0)),i.push(v<0?x:(v*256+2+x*252)/1024,1-(y?f:a)/t.height)}s.push(r,r+1,r+2,r,r+2,r+3)}h(-.59,2.66,-8.182,4.24,2.49,0,517),h(-.59,.52,-5.758,2.83,.613,1028,1196),ri.forEach((m,u)=>{h(-5.899,2.08,m,2.807,.55,540+185*u,708+185*u,!0);for(const o of[-1,1])h(-5.726,1.32,m+o*.68,.724,.458,1236,1398,!0,2*u+(o>0?1:0))}),b.setAttribute("position",new Ke(p,3)),b.setAttribute("uv",new Ke(i,2)),b.setIndex(s);const c=new kt({uniforms:{art:{value:g},fair:e.fair},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D art;uniform vec3 fair;varying vec2 v;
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
   }`});return new Ve(b,c)}function W2(e,t,n){const d=new Dt;return d.name="H-3 · Đêm Mở",d.visible=!1,e.add(d),d.refresh=g=>{if(g&&!d.children.length){const b=new Ve(G2(),t);b.name="H-3 · Mix and demonstration desks",d.add(b,_2(n))}d.visible=!!g},d}function $2(){const e=document.createElement("canvas");e.width=1536,e.height=1080;const t=e.getContext("2d",{alpha:!1}),n="#5fffc1",d="#52e9ff",g="#d9f9fa",b="#ffac5e",p="#fd628a",i="#17424c",s=(a,l,v,r,x)=>{t.fillStyle=a,t.fillRect(l,v,r,x)},h=(a,l,v,r,x,y="monospace",M=600)=>{t.fillStyle=a,t.font=M+" "+l+"px "+y,t.fillText(x,v,r)};function c(a,l,v=2){t.beginPath();for(const[r,x]of l)t.lineTo(r,x);t.lineWidth=v,t.strokeStyle=a,t.stroke()}function m(a,l,v,r){c(a,Array.from({length:l},(x,y)=>v(y)),r)}function u(a,l,v,r){s("#061419",a,l,v,r);for(let x=0;x<=10;x++)s(i,a+x*v/10,l,1,r);for(let x=0;x<=5;x++)s(i,a,l+x*r/5,v,1)}function o(a,l,v,r){t.setTransform(1,0,0,1,a%2*768,a>1?432:0),s("#061014",0,0,768,432),s(l,18,16,53,37),h("#0a2426",27,27,44,"0"+(a+1)),h(g,24,86,44,"HẺM / OS  ·  "+v),h(l,16,590,41,"GÁC MÁY   ■ H-3"),s(i,18,66,732,2),h(l,17,22,407,"◆  "+r),h("#79a4ac",16,610,407,"SÀI GÒN  2088")}o(0,n,"MODEL BUILD","OPEN WEIGHTS    /    32 SHARDS"),["lan@hem12  ~/local/weights","> make voice_small -j8","  verified    archive.07","  unpack      memory.fp16","  loading     phonemes.vi","  map tensor  [4096,512]","  cache       27.9 GiB","  resume      step 4208","  writing     local.q4","  listen      mẹ / 017","> tail -f loss.log"].forEach((a,l)=>h(l%5?l%3?n:g:b,19,23,102+l*26,a)),u(402,94,343,186),m(n,100,a=>[403+a*3.4,259-136*Math.exp(-a/37)+12*Math.sin(a*6.9)+8*Math.sin(a*13.8)],3),h(g,16,419,120,"LOSS   /   0.0184"),h(n,19,404,324,"NODE POOL   08 / 08");for(let a=0;a<23;a++)s(a>17?i:n,405+15*a,340,10,22);o(1,d,"MESH ROUTER","PHÚ TRUNG   /   PRIVATE RELAY"),u(20,87,463,283);const w=[[73,216],[189,135],[198,293],[320,186],[428,141],[412,286],[254,214]];for(const[a,l]of[[0,1],[1,3],[2,3],[2,5],[4,5],[3,5],[0,2],[1,6],[6,2],[6,0],[3,4],[3,6]])c(i,[w[a],w[l]],4);c(d,[w[0],w[2],w[3],w[4]],3),w.forEach(([a,l],v)=>{s("#061419",a-12,l-12,24,24),s(v===0?b:d,a-7,l-7,14,14),h(g,16,a-17,l-18,["H12","NET","H03","BCI","MẸ","C02","Q.5"][v])});for(let a=0;a<7;a++)h(g,16,508,112+a*38,"0"+(a+1)+"   "+[24,68,16,57,82,26,72][a]+" ms"),s(a===4?b:d,510,121+a*38,[82,140,106,75,177,72,162][a],5);o(2,b,"TERMINAL 03","LOCAL SESSION    /    SẴN SÀNG");for(let a=0;a<9;a++){const l=122-12*a;m(a%3===0?b:n,7,v=>[172+l*Math.sin(v*Math.PI/3),225-l*Math.cos(v*Math.PI/3)],4)}s(g,167,220,10,10),h(n,18,345,139,"NHÀ MỞ    /    H-3"),h(g,57,342,209,"Xin chào,","sans-serif",800),h(g,57,342,270,"Lan.","sans-serif",800),h(b,22,348,331,"›   OPEN HẺM OS"),o(3,p,"AUDIO BUS","TẦNG SỐ    /    RETURN 04"),u(21,88,724,157);for(let a=0;a<176;a++){const l=(.21+.79*Math.abs(Math.sin(.061*a)*Math.sin(a*1.17)))*69;s(a%6?p:b,23+4.1*a,166-l,2.7,2*l)}h(g,19,23,281,"LEFT     /     RIGHT                            IN    04");for(let a=0;a<51;a++)s(i,23+a*14.2,298,9,66);t.setTransform(1,0,0,1,0,864),s("#071719",0,0,1536,216);for(let a=0;a<4;a++)c(a===3?b:d,[[40,48+22*a],[138,48+22*a],[181,91+22*a],[229,91+22*a]],11);h(g,111,280,140,"GÁC MÁY","sans-serif",900),h(b,42,916,95,"NHÀ MỞ   /   H-3"),h(n,30,917,155,"GPU  •  LOCAL COMPUTE"),s(d,26,193,1482,4);const f=new Co(e);return f.anisotropy=4,f}function X2(e,t){const n=[],d=[],g=[],b=[];function p(m,u,o,k,w,f,a=1){const l=n.length/3;for(let v=0;v<4;v++){const r=v===1||v===2?1:0,x=v>1?1:0;n.push(m,u+(x-.5)*w,o+(r-.5)*k*a),d.push(r,x),g.push(f)}b.push(l,l+1,l+2,l,l+2,l+3)}ci.forEach((m,u)=>p(-2.874,8.685,m,.864,.486,u)),p(-2.388,8.052,0,4.208,.558,4,-1);const i=new Mt;i.setAttribute("position",new Ke(n,3)),i.setAttribute("uv",new Ke(d,2)),i.setAttribute("slot",new Ke(g,1)),i.setIndex(b);const s={value:null},h=new kt({uniforms:{art:s,t:t.time,fair:t.fair,supply:t.supply,shed:t.shed},vertexShader:`attribute float slot;varying vec2 p;varying float id;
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
  }`}),c=new Ve(i,h);return c.name="Gác máy · Hẻm OS",e.add(c),m=>{m&&!s.value&&(s.value=$2()),c.visible=m}}const Y2={graphite:[12,"2a3740",.3,0,4],rubber:[9,"18222a",0,0,5],carbon:[12,"0c171d",.07,0,4],key:[9,"34464d",.05,0,5],teal:[12,"427e7b",.16,0,4],alloy:[11,"a4b2ac",.79,0,3],conduit:[9,"0d8aab",.13,0,5],hot:[9,"c45121",.14,0,5],keycap:[9,"dfdbbf",.08,0,5],oak:[6,"997a54"],amber:[10,"ffc15a",0,2],ice:[10,"69e9fc",0,2],aqua:[10,"42e5a4",0,2],cool:[10,"bcfff3",0,2],plasma:[10,"dd5792",0,2],radar:[10,"0a3542",0,2],cursor:[10,"619f99",0,2],ink:[10,"0b191e",0,0,4]},gs=ci;function Z2(){const t=new Float32Array(15e4),n=new Int8Array(5e4*4),d=new Uint8Array(5e4*4),g=new Int8Array(5e4*4),b=new Uint16Array(5e4*1.5),p={};let i=0,s=0;function h(r,x,y,M,P,S=-1){if(i+4>5e4)throw Error("Switch room exceeds triangle budget");if(!p[r]){const[I,V,Y=0,_=0,X=1]=Y2[r]||I0[r],K=new at("#"+V).toArray().map(j=>Math.round(255*Math.sqrt(j/1.125)));p[r]=[...K,I,-X,Math.round(100*Y),-_-1]}const R=p[r],F=y[0]-x[0],z=y[1]-x[1],A=y[2]-x[2],q=M[0]-x[0],H=M[1]-x[1],E=M[2]-x[2],T=z*E-A*H,N=A*q-F*E,C=F*H-z*q,G=127/Math.sqrt(T*T+N*N+C*C),$=i*1.5;b[$]=i,b[$+1]=i+1,b[$+2]=i+2,b[$+3]=i,b[$+4]=i+2,b[$+5]=i+3;for(const I of[x,y,M,P]){const V=i*3,Y=i++*4;t[V]=I[0],t[V+1]=c0.level+I[1],t[V+2]=s+I[2],n[Y]=Math.round(T*G),n[Y+1]=Math.round(N*G),n[Y+2]=Math.round(C*G),d[Y]=R[0],d[Y+1]=R[1],d[Y+2]=R[2],d[Y+3]=R[3],g[Y]=S,g[Y+1]=R[4],g[Y+2]=R[5],g[Y+3]=R[6]}}function c(r,x,y,M,P,S,R=0,F=!1){const z=[x,y-S/2,M-P/2],A=[x,z[1],M+P/2],q=[x,y+S/2,A[2]],H=[x,q[1],z[2]];if(h(r,z,A,q,H),!R)return;const E=x+R,T=[E,z[1],z[2]],N=[E,A[1],A[2]],C=[E,q[1],q[2]],G=[E,H[1],H[2]];h(r,T,N,A,z),h(r,N,C,q,A),h(r,C,G,H,q),h(r,G,T,z,H),F&&h(r,G,C,N,T)}const m=(r,x,y,M,P,S,R)=>c(r,x-P/2,y,M,R,S,P,!0);function u(r,x,y,M,P,S){h(r,[x-P/2,y,M-S/2],[x-P/2,y,M+S/2],[x+P/2,y,M+S/2],[x+P/2,y,M-S/2])}function o(r,x,y=.006,M=8){const P=new L0(x.map(z=>new fe(...z))),{normals:S,binormals:R}=P.computeFrenetFrames(M,!1);let F;for(let z=0;z<=M;z++){const A=P.getPointAt(z/M),q=[0,1,2,3].map(H=>A.clone().addScaledVector(H%2?R[z]:S[z],H<2?y:-y).toArray());if(z)for(let H=0;H<4;H++)h(r,F[H],F[(H+1)%4],q[(H+1)%4],q[H]);F=q}}function k(r){m("graphite",-3.27,.987,0,.139,.018,.418),c("alloy",-3.341,.99,0,.411,.004,.002),u("teal",-3.27,.9962,0,.123,.401);const x=[[-1,-1],[-1,1],[1,1],[1,-1]];for(let y=0;y<5;y++)for(let M=0;M<16;){const P=y===0&&M===4?6:y===2&&M===13?3:(y===1||y===3)&&(M===0||M===14)?2:1,S=(M+P/2-8)*.025,R=-3.27+(y-2)*.024,F=.0125*P-.0011,z=x.map(([q,H])=>[R+q*.011,.9962,S+H*F]),A=x.map(([q,H])=>[R+q*.0085,1.01,S+H*(F-.002)]);for(let q=0;q<4;q++)h("key",z[q],z[(q+1)%4],A[(q+1)%4],A[q]);h(M===0&&y===4?"hot":P===3?"teal":y===0||y===4?"key":r%2?"keycap":"graphite",...A),u(P===1&&y<4&&y>0&&r%2?"graphite":y===4?"cursor":"keycap",R+.003,1.0104,S-.002,.0025,.004+.002*(M%3)),M+=P}u("ice",-3.205,.9963,.167,.003,.048),m("carbon",-3.253,.98,.28,.211,.004,.131),m("graphite",-3.265,.992,.265,.096,.02,.056),m("teal",-3.277,1.005,.265,.056,.009,.05),m("ice",-3.25,1.009,.265,.018,.006,.005),m("graphite",-2.785,.988,.17,.086,.022,.169);for(let y=0;y<3;y++)m(y===1?"teal":"rubber",-2.788,.999,.12+.05*y,.047,.012,.034);o("rubber",[[-3.202,.988,.09],[-3.14,1.008,.098],[-3.053,.986,.18],[-2.84,.996,.122],[-2.787,1.002,.12]],.0046,16),o("rubber",[[-3.221,.995,.265],[-3.16,1.004,.274],[-3.084,.988,.235],[-2.836,.992,.218],[-2.787,1.002,.22]],.004,16)}function w(r){m("graphite",-2.809,1.48,0,.094,.528,.909),c("ink",-2.871,1.485,0,.873,.495,.018);for(const M of[-1,1])m("rubber",-2.864,1.485,M*.446,.029,.514,.02),m("graphite",-2.864,1.485+M*.255,0,.029,.016,.878),m("alloy",-2.865,1.484,M*.456,.026,.525,.004);c("teal",-2.88,1.225,0,.898,.015,.02),c("aqua",-2.882,1.226,.382,.032,.006);for(let M=0;M<5;M++)c("keycap",-2.882,1.226,-.41+M*.014,.008,.004);const x=r%2?-1:1,y=x*.595;m("carbon",-2.817,1.475,y,.1,.372,.221),c("radar",-2.868,1.48,y,.192,.316);for(let M=0;M<4;M++){const P=.038+.023*((r+2*M)%5);c("cursor",-2.87,1.591-.025*M,y,.17,.0025),c(M===0?"ice":"keycap",-2.87,1.602-.025*M,y-.085+P/2,P,.006)}for(let M=0;M<14;M++){const P=M*.65+r,S=.018+.041*Math.abs(Math.sin(r+M*.53));c("aqua",-2.87,1.478+.024*Math.sin(P),y+(M-6.5)*.012,.012,.008),c(M>=11?"amber":"cursor",-2.87,1.338+S/2,y+(M-6.5)*.012,.008,S)}c("amber",-2.869,1.307,y+.079,.012,.005),m("alloy",-2.75,1.398,y/2,.044,.058,.63),m("carbon",-2.748,1.462,y,.04,.264,.07),o("rubber",[[-2.804,1.32,y],[-2.792,1.23,y],[-2.747,1.138,.36*x],[-2.756,1.07,0]],.012),o("conduit",[[-2.83,1.22,-.32*x],[-2.85,1.06,-.24*x],[-2.797,1.044,.095],[-2.787,1.002,.17]],.007,16)}function f(r,x,y){const M=[[0,.046],[.025,.023],[.025,-.023],[0,-.046],[-.025,-.023],[-.025,.023],[0,0]];for(const P of["012345","12","01643","01623","5612"][r]){const[S,R]=M[P];c(y,-3.301,2.329+R,x+S,S?.009:.045,S?.039:.009)}}function a(r){s=gs[r],m(r===2?"oak":"teal",-3.015,.948,0,.77,.06,1.5),m("graphite",-3.389,.95,0,.018,.052,1.514),c("alloy",-3.4,.956,0,1.502,.006,.003),c("mustard",-3.399,.938,-.592,.195,.012),m("graphite",-2.759,.79,0,.173,.114,1.49),m("metal",-3.326,.891,0,.066,.058,1.42);for(const P of[-1,1]){const S=P*.673;m("rubber",-3.012,.013,S,.664,.026,.1),m("metal",-3.012,.049,S,.667,.046,.088),m("metal",-3.013,.885,S,.667,.066,.058);for(const R of[-3.299,-2.737])m("graphite",R,.47,S,.061,.82,.066),m("metal",R,.113,S,.076,.089,.082)}m("teal",-2.71,1.627,0,.072,1.302,.07),m("metal",-2.71,1.043,0,.13,.13,.142),m("alloy",-2.757,1.491,0,.055,.15,.128),m("graphite",-2.977,2.315,0,.59,.089,.055),m("metal",-3.222,2.287,0,.118,.069,1.306),m(r%2?"cool":"ice",-3.222,2.249,0,.076,.017,1.263),m("black",-2.704,2.313,0,.164,.11,.16),c("graphite",-3.298,2.329,-.451,.251,.137,.027,!0),c("ink",-3.299,2.329,-.451,.231,.12),c(r===2?"aqua":"amber",-3.301,2.327,-.532,.014,.095),f(0,-.466,"cursor"),f(r+1,-.397,r===2?"aqua":"cool");for(const P of[-1,1])m("teal",-3.222,2.274,.653*P,.133,.089,.048),m("alloy",-2.759,.79,.412*P,.19,.126,.036);const x=r%2?1:-1,y=.48*x;m("graphite",-3.042,.761,y,.542,.313,.268),c("carbon",-3.322,.736,y,.226,.202,.011);for(let P=0;P<9;P++)c("key",-3.327,.659+.018*P,y,.213,.007,.005);c("alloy",-3.319,.872,y,.258,.028,.01),c("ice",-3.328,.839,y,.196,.004);for(let P=0;P<3;P++)c(P===r%3?"amber":"aqua",-3.32,.886,y-.109+.018*P,.011,.011);m("rubber",-2.962,1.034,y,.215,.112,.264),c("teal",-3.074,1.029,y,.249,.083,.006);for(let P=0;P<6;P++){const S=y-.099+.04*P;c("carbon",-3.076,1.033,S,.033,.028),c((P+r)%4?"aqua":"amber",-3.076,1.058,S,.019,.005)}for(let P=0;P<2;P++)o(P?"hot":"conduit",[[-3.074,1.033,y+(P*2-1)*.06],[-3.115,1.019,y+(P*2-1)*.075],[-3.09,.991,y+.154*x],[-2.96,.988,y+.176*x],[-2.795,.978,y+.187*x]],.006);const M=-y;if(r%2===0){m("paper",-3.16,.984,M,.275,.012,.174),u("teal",-3.074,.991,M,.026,.142);for(let P=0;P<8;P++)u("graphite",-3.111-P*.015,.991,M-.013,.003,.081+.008*(P%4));m("mustard",-3.15,.984,M-.1,.192,.012,.011)}else{m("mustard",-3.16,1.005,M,.204,.054,.125),u("ink",-3.108,1.033,M,.068,.099),u("aqua",-3.108,1.034,M,.011,.065);for(let P=0;P<3;P++)m(P?"graphite":"teal",-3.185,1.036,M+(P-1)*.029,.022,.008,.022);o("rubber",[[-3.078,1.02,M+.041],[-2.991,1.002,M+.059],[-2.968,.988,M-.092],[-3.22,.989,M-.084],[-3.23,1.004,M-.041]],.005,12)}k(r),w(r)}function l(r){s=r*3.96,m("carbon",-3.05,.097,0,.794,.12,.84),m("teal",-3.05,2.149,0,.803,.108,.851),m("rubber",-3.05,2.224,0,.724,.048,.704),m("graphite",-2.687,1.109,0,.062,2.011,.748);for(const y of[-1,1]){for(const P of[-3.412,-2.686])m("metal",P,.021,y*.357,.119,.042,.106),m("teal",P,1.134,y*.393,.064,2.017,.058),m("alloy",P-.029,1.136,y*.434,.016,2.043,.036);const M=.343*y;m("copper",-3.383,1.095,M,.058,1.984,.053),m("carbon",-3.183,1.115,M,.08,1.966,.06),m("alloy",-3.448,1.114,M,.044,2.018,.033),m("graphite",-2.774,1.1,.412*y,.133,1.97,.05),m(y<0?"conduit":"hot",-2.761,1.1,y*.441,.054,1.968,.024);for(let P=0;P<3;P++)m("brass",-2.767,.413+.686*P,y*.429,.103,.039,.064);c("ink",-3.457,2.143,.229*y,.272,.062,.009);for(let P=0;P<5;P++)c(P<(r>0?4:2)?"ice":"key",-3.46,2.143,.229*y+(P-2)*.039,.021,.021)}for(let y=0;y<8;y++){const M=.279+y*.21;m("graphite",-3.06,M,0,.59,.169,.646),m("metal",-3.063,M-.091,0,.602,.009,.75),c("graphite",-3.443,M,0,.64,.165,.102),c("ink",-3.448,M,0,.626,.148,.006);for(const P of[-1,1]){const S=P*.331;m("copper",-3.005,M-.048,S,.242,.038,.024);for(let R=0;R<6;R++)m("alloy",-3.111+R*.043,M+.008,S,.017,.08,.013);m("teal",-3.005,M+.052,S,.254,.015,.033),c("teal",-3.466,M,P*.284,.045,.13,.025),c("alloy",-3.483,M,P*.283,.014,.08,.017),c("carbon",-3.455,M,P*.188,.116,.108,.009);for(let R=0;R<5;R++)c("key",-3.462,M+(R-2)*.018,P*.188,.11,.006,.008);for(let R=0;R<3;R++)c((R+r+y)%5?"ice":"amber",-3.464,M+.065,P*(.154+.029*R),.016,.007);m("brass",-3.402,M,P*.39,.062,.062,.048),o(P>0?"hot":"conduit",[[-3.392,M,.4*P],[-3.341,M-.028,.47*P],[-3.208,M-.046,.455*P],[-3.155,M-.019,.366*P],[-3.126,M-.044,.328*P]],.013,6)}c("key",-3.457,M,0,.232,.141,.012);for(let P=0;P<6;P++){const S=(P-2.5)*.036;c("carbon",-3.46,M+.025,S,.03,.041),c(P+y===4?"amber":"aqua",-3.464,M+.056,S,.012,.006)}for(const P of[-1,1]){const S=P*.09,R=P*.018;c("alloy",-3.475,M+.026,S,.029,.027,.017),c("alloy",-3.475,M+.026,R,.029,.027,.017),o((y+P)%2?"hot":"conduit",[[-3.472,M+.026,S],[-3.516,M,S],[-3.509,M-.063,.057*P],[-3.49,M-.025,R],[-3.472,M+.026,R]],.006,6)}}m("graphite",-3.061,1.985,0,.671,.207,.61),c("teal",-3.448,1.985,0,.6,.192,.057),c("ink",-3.463,1.985,-.12,.25,.143,.018);const x=(y,M,P)=>[y,1.985+P*Math.sin(M),.154+P*Math.cos(M)];for(let y=0;y<20;y++){const M=Math.PI*y/10,P=Math.PI*(y+1)/10;h("graphite",x(-3.45,M,.092),x(-3.45,P,.092),x(-3.478,P,.085),x(-3.478,M,.085)),h("alloy",x(-3.478,M,.085),x(-3.478,P,.085),x(-3.478,P,.077),x(-3.478,M,.077)),h("carbon",x(-3.452,M,.088),x(-3.452,P,.088),x(-3.452,P,.012),x(-3.452,M,.012)),y%2||h("teal",x(-3.456,M+.61,.073),x(-3.456,M+.94,.073),x(-3.469,M+.33,.018),x(-3.469,M,.018),-4)}c("graphite",-3.477,1.985,.154,.039,.039,.026);for(let y=-2;y<=2;y++)c("alloy",-3.481,1.985+y*.027,.154,2*Math.sqrt(.082**2-(y*.027)**2),.004,.005);for(let y=0;y<11;y++){const M=.021+.051*(.5+.5*Math.sin(y*.65+r));c(y>8?"amber":"ice",-3.464,1.934+M/2,-.216+y*.019,.012,M)}c("cursor",-3.464,2.036,-.12,.187,.009)}for(let r=0;r<gs.length;r++)a(r);for(const r of[-1,1])l(r);s=0,m("graphite",-2.694,2.327,0,.068,.084,8.112);for(const r of[-1,1])m("alloy",-2.712,2.251,3.96*r,.162,.11,.168),m(r>0?"hot":"conduit",-2.769,2.327+.019*r,.015,.022,.026,8.13);for(let r=0;r<5;r++){const x=-3.2+r*1.6;m("brass",-2.725,2.323,x,.128,.087,.042),o(r%2?"rubber":"conduit",[[-2.715,2.343,x-.8],[-2.77,2.269,x-.621],[-2.851,2.143,x],[-2.77,2.267,x+.59],[-2.715,2.343,x+.8]],.012)}const v=new Mt;return v.setAttribute("position",new st(t.slice(0,i*3),3)),v.setAttribute("normal",new st(n.slice(0,i*4),4,!0)),v.setAttribute("tint",new st(d.slice(0,i*4),4)),v.setAttribute("params",new st(g.slice(0,i*4),4)),v.setIndex(new st(b.slice(0,i*1.5),1)),v.computeBoundingBox(),v.computeBoundingSphere(),v}const K2={verdigris:[12,"50837d",.32],iron:[11,"475056",.56],zinc:[11,"c6bda6",.66],amber:[10,"ffae50",0,1],opal:[10,"ffda9d",0,1],pilot:[10,"70f1df",0,2]};function Q2([e,t,n=0,d=0]){return[...new at("#"+t).toArray().map(b=>Math.round(255*Math.sqrt(b/1.125))),e,Math.round(n*100),-d-1]}function bi(e){const n=new Uint16Array(49152),d=new Float32Array(3*32768),g=new Int8Array(4*32768),b=new Uint8Array(4*32768),p=new Int8Array(4*32768),i={},s=new fe,h=new fe;let c=x1,m=0;function u(r,x,y,M,P){if(m+4>32768)throw Error("Hall roof exceeds geometry budget");const S=i[r]??(i[r]=Q2(K2[r]||I0[r]));s.subVectors(y,x).cross(h.subVectors(M,x)).setLength(127);const R=Math.round(s.x),F=Math.round(s.y),z=Math.round(s.z),A=m*3/2;n[A]=m,n[A+1]=m+1,n[A+2]=m+2,n[A+3]=m,n[A+4]=m+2,n[A+5]=m+3;for(const q of[x,y,M,P]){const H=m*3,E=m++*4;d[H]=q.x,d[H+1]=q.y+c,d[H+2]=q.z,g[E]=R,g[E+1]=F,g[E+2]=z,b[E]=S[0],b[E+1]=S[1],b[E+2]=S[2],b[E+3]=S[3],p[E]=p[E+1]=-1,p[E+2]=S[4],p[E+3]=S[5]}}const o=Array.from({length:8},()=>new fe),k=new fe,w=new fe,f=new fe;function a(r,x,y,M,P,S,R,F,z=F,A=!1){w.set(P-x,S-y,R-M).normalize(),P===x&&S===y?k.set(1,0,0):k.set(S-y,x-P,0).normalize(),f.crossVectors(k,w);for(let I=0;I<8;I++)(I<4?o[I].set(x,y,M):o[I].set(P,S,R)).addScaledVector(k,I%4===0||I%4===3?-F/2:F/2).addScaledVector(f,I%4<2?-z/2:z/2);const[q,H,E,T,N,C,G,$]=o;u(r,q,N,C,H),u(r,H,C,G,E),u(r,E,G,$,T),u(r,T,$,N,q),A&&(u(r,q,H,E,T),u(r,$,G,C,N))}e({box:(r,x,y,M,P,S,R)=>a(r,x,y-S/2,M,x,y+S/2,M,P,R,!0),bar:a,quad:u,ground:()=>{c=0}});const v=new Mt;return v.setAttribute("position",new st(d.slice(0,3*m),3)),v.setAttribute("normal",new st(g.slice(0,4*m),4,!0)),v.setAttribute("tint",new st(b.slice(0,4*m),4)),v.setAttribute("params",new st(p.slice(0,4*m),4)),v.setIndex(new st(n.slice(0,3*m/2),1)),v.computeBoundingBox(),v.computeBoundingSphere(),v}function J2(){return bi(ec)}function ec({box:e,bar:t,quad:n,ground:d}){function g(R){t("iron",0,7.71,R,0,8.23,R,.058),e("brass",0,7.787,R,.148,.135,.148);const F=[["copper",7.73,.084],["verdigris",7.61,.248],["brass",7.51,.321],["amber",7.471,.321],["opal",7.455,.186],["brass",7.317,.139],["iron",7.288,.135]],z=(A,q)=>{const[,H,E]=F[q],T=Math.PI*A/4;return new fe(Math.sin(T)*E,H,R+Math.cos(T)*E)};for(let A=0;A<8;A++){for(let E=0;E<F.length-1;E++)n(F[E][0],z(A,E),z(A,E+1),z(A+1,E+1),z(A+1,E));const q=z(A,0),H=z(A,2);t("brass",q.x,q.y,q.z,H.x,H.y,H.z,.015)}for(let A=1;A<7;A+=2)n("copper",z(0,0),z(A,0),z(A+1,0),z(A+2,0)),n("iron",z(0,6),z(A+2,6),z(A+1,6),z(A,6));e("opal",0,7.277,R,.121,.025,.121)}const b=R=>8.228-1.121*(R/4.56)**2;for(let R=-1;R<=2;R++){const F=R*ho;for(const z of[-1,1]){const A=z*4.56;t("iron",A,7.076,F,A,8.56,F,.128,.151),e("copper",A,7.122,F,.231,.196,.281),e("verdigris",A,8.535,F,.39,.216,.272);for(let q=0;q<6;q++){const H=z*q*.76,E=z*(q+1)*.76,T=b(H),N=b(E);t("verdigris",H,T,F,E,N,F,.126,.17),t("copper",H,T-.068,F,E,N-.068,F,.03,.222),(q===1||q===2||q===4)&&t("amber",H,T-.092,F,E,N-.092,F,.029,.093),t(q%2?"iron":"rust",H,q%2?T:8.54,F,E,q%2?8.54:N,F,.053,.066),(q===2||q===4)&&(t("iron",H,T,F,H,8.56,F,.042),e("brass",H,T,F,.125,.169,.241))}}e("iron",0,8.358,F,.315,.454,.226),g(F)}for(const R of[-1,1]){const F=R*1.52;for(let z=-1;z<2;z++){const A=q=>{const H=q/10;return[F,b(F)-(.61+.072*z+.069*R)*4*H*(1-H),(z+H)*ho]};for(let q=0;q<10;q++)t("rubber",...A(q),...A(q+1),.026);e("ivory",...A(0),.09,.099,.296),z===1&&e("ivory",...A(10),.09,.099,.296)}}d();const{west:p,inner:i,north:s,outer:h,landing:c,apron:m,gallery:u,level:o,run:k,rise:w,count:f}=c0,a=1.105,l=8.565+x1;function v(R,F,z,A,q,H=!1,E=!1){t("mustard",R,o+a,F,z,o+a,A,.068),t("zinc",R,o+.564,F,z,o+.564,A,.038);for(let T=+H;T<=q-E;T++){const N=R+(z-R)*T/q,C=F+(A-F)*T/q;(N!==i||Math.abs(C)>.001)&&r(N,o,C)}}function r(R,F,z){t("verdigris",R,F,z,R,F+a,z,.055),e("iron",R,F+.057,z,.107,.154,.107),e("copper",R,F+a-.062,z,.078,.055,.078)}function x(R,F){t("metal",R,o-.188,F,R,l,F,.064),e("iron",R,l-.044,F,.243,.183,.312),e("copper",R,l-.184,F,.119,.148,.119),e("verdigris",R,o-.134,F,.178,.224,.201),e("iron",R,o+a+.147,F,.104,.302,.104),e("pilot",R,o+a+.117,F,.121,.068,.121)}const y=i-p;for(const R of[p,i])t("iron",R,o-.15,-h,R,o-.15,h,.111,.198,!0),t("rust",R,o-.248,-h,R,o-.248,h,.162,.036,!0);t("verdigris",p,o+.035,-h,p,o+.035,h,.045,.125);for(const R of[-1,1])t("mustard",i,o+.033,R*M1.end,i,o+.033,R*s,.044,.123),v(i,R*s,i,R*M1.end,5,!0,!0);v(p,-h,p,h,22);const M=94,P=2*h/M;for(let R=0;R<M;R++){const F=-h+(R+.5)*P;e(R%13===5?"iron":"metal",(p+i)/2,o-.026,F,y,.052,P-.011)}for(let R=-2;R<=2;R++){const F=R*ho;e("rust",-7.689,o-.361,F,.317,.478,.289),t("iron",-7.74,o-.363,F,i,o-.363,F,.215,.192,!0),t("verdigris",-7.79,o-1.21,F,-6.294,o-.431,F,.132,.133),e("metal",-7.78,o-1.182,F,.144,.39,.287),x(i,F)}const S=2*h/38;t("verdigris",i,o-.59,-h,i,o-.59,h,.098,.088,!0);for(let R=0;R<38;R++){const F=-h+R*S;t("rust",i,o-(R%2?.216:.59),F,i,o-(R%2?.59:.216),F+S,.057,.054),R%2&&(t("iron",p,o-.123,F,i,o-.123,F,.135,.082),R%4===3&&e("opal",i-.035,o-.643,F,.122,.033,.428))}for(const R of[-1,1]){const F=c0.bay*R,z=h-s;for(const A of[i,c])t("iron",A,l-.121,R*2*ho,A,l-.121,R*3*ho,.16,.178);for(let A=0;A<18;A++){const q=(c-i)/18;e("metal",i+q*(A+.5),o-.026,F,q-.011,.052,z)}for(const A of[s,h]){const q=R*A,H=A===h,E=H?p:i;v(E,q,c,q,H?6:4,!0,!0),t("mustard",E,o+.033,q,c,o+.033,q,.123,.044),t("iron",E,o-.143,q,c,o-.143,q,.177,.119,!0),t("verdigris",E,o-.592,q,c,o-.592,q,.1,.127,!0);for(const C of[i,c])x(C,q);const T=H?12:8,N=(c-E)/T;for(let C=0;C<T;C++){const G=E+N*C;t("rust",G,o-(C%2?.59:.192),q,G+N,o-(C%2?.192:.59),q,.061,.067),C%4===1&&e("amber",G+.5*N,o-.644,q,N*1.4,.037,.095)}for(const[C,G,$]of[["mustard",a,.068],["zinc",.564,.038]])t(C,c,o+G,q,m,u+G,q,$),t(C,m,u+G,q,4.419,u+G,q,$);for(let C=3;C<f;C+=3){const G=c+C*k,$=o-C*w;r(G,$,q)}t("iron",c-.035,o-.09,q,m,u-.11,q,.195,.123,!0),t("rust",c,o-.2,q,m,u-.2,q,.046,.172,!0),t("verdigris",c,o-.592,q,m-.15,u-.388,q,.089,.104,!0);for(let C=0;C<f;C+=3){const G=c+C*k,$=o-C*w;t("rust",G,$-.586+C*.012,q,G+k,$-w-.111,q,.064,.062),t("rust",G+k,$-w-.111,q,G+k*3-.03,$-w*3-.533+C*.012,q,.064,.062)}e("iron",m-.02,u-.245,q,.272,.43,.192),e("pilot",m+.024,u+.089,q,.079,.043,.096)}for(let A=0;A<=4;A++)e("iron",i+A*(c-i)/4,o-.134,F,.102,.161,z);for(let A=0;A<f;A++){const q=c+k*(A+.5),H=o-A*w;e("metal",q-.003,H-.029,F,k-.007,.058,z),e("mustard",q+k/2-.021,H-.019,F,.042,.046,z-.028),e("rubber",q+.043,H+.001,F,.02,.003,z-.124),A%3===2&&e("zinc",q-.047,H-.087,F,.084,.061,z)}}}function tc(){return bi(({box:e,bar:t,ground:n})=>{n();const{inner:d,level:g}=c0,{end:b,front:p}=M1,i=p-d,s=(p+d)/2;for(let h=0;h<32;h++){const c=((h+.5)/16-1)*b;e(h%4?"metal":"iron",s,g-.028,c,i,.056,b/16-.005)}e("verdigris",p,g-.255,0,.121,.45,2*b);for(const h of[-.477,-.12])e("iron",p,g+h,0,.194,.04,2*b);e("mustard",p,g+.023,0,.083,.157,2*b);for(let h=-4;h<=4;h++){const c=b*h/4;e("iron",s,g-.133,c,i,.16,.096),t("verdigris",p,g,c,p,g+1.12,c,.044),h%2===0&&(e("rust",s,g-.256,c,i,.092,.147),t("iron",d+.04,g-.586,c,p-.27,g-.154,c,.103,.089),e("opal",s,g-.407,c,.75,.037,.074))}for(let h=-1;h<=1;h++){const c=b*h;t("metal",p,g+.95,c,p,8.565+x1,c,.065),e("iron",p,8.5+x1,c,.215,.139,.235),e("copper",p,g+1.39,c,.103,.226,.105),e("pilot",p,g+1.34,c,.108,.045,.111);for(const m of[.54,1.094])h&&e(m>.7?"mustard":"zinc",s,g+m,c,i,.064,.06);h&&e("mustard",s,g+.048,c,i,.112,.053)}for(const h of[.54,1.094])e(h>.7?"mustard":"zinc",p,g+h,0,.061,.062,2*b);for(let h=0;h<3;h++)e(["copper","rubber","verdigris"][h],p+.055,g+.17+h*.08,0,.052,.054,2*b);for(const h of[-4,-2,0,2,4])e("iron",p+.061,g+.253,h,.088,.261,.058);e("iron",p+.064,g+.852,0,.08,.598,4.305),e("copper",p+.079,g+1.144,0,.123,.049,4.379)})}function nc(e){let t=903846;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,d=(s,h,c,m,u,o,k=1,w=n())=>e(s,h,c,m,u,o,k,w);function g(s,h,c,m,u,o,k,w){const f=s-m*.32,a=c+u*.235;if(o%3!==1){const r=1.72+k*.57;for(const x of[-1,1])d(f+x*.46,h+.638,a,.095,.649,.147),d(f+x*.46,h+.945,a,.136,.121,r);d(f,h+1.434,a,1.027,.946,r,2,k),d(f,h+1.922,a,1.102,.051,r+.057,1,k),d(f-.58,h+.99,a+r*.32,.062,1.38,.062,1,.92)}if(o%5===1||o%7===3){for(const r of[-1.04,1.04])for(const x of[-2.32,-1.52])d(s+r,h+1.292,c+x,.072,1.919,.069);d(s,h+2.256,c-1.927,2.63,.1,1.314,10,k)}const l=Math.min(7,Math.floor((h-.45)/2.781)),v=o%2?1:-1;w(v*2.74,h*.5,.452,.077,h,.073,1,.32);for(let r=0;r<l;r++){const x=h-.91-r*2.781;w(0,x-1.18,.134,5.981,.735,.175,1,k),w(0,x-.79,.246,6.02,.101,.302,1,.23),n()<.29&&w(1.47*v,x+.535,.403,2.32,.48,.06,15,n()),n()<.49&&w(2.54*v,x-.562,.468,.455,.097,.083,1,.21)}}function b(s,h,c,m,u,o){const k=s<0?1:-1,w=h<0?1:-1,f=s+k*(c*.5+.055),a=h+w*(m*.5+.055),l=Math.round(s/10.65),v=Math.round(h/10.65);u>45&&(l===-10&&v===0||l===11&&v===2||l===0&&v===8||l===3&&v===-8||l===7&&v===8)&&p(s-1.19,u+4.34,h-.77,Math.abs(s)>100);const r=u>39?6:3;if(o<.4){d(s-c*.157,u*.5,a,c*.214,u,.193,15,o),d(f,u*.5,h-m*.23,.165,u,m*.15,1,o);for(let x=r;x<u/2.81-1;x+=5)d(s,x*2.81+.2,h,c+.245,.302,m+.245,1,o)}else if(o<.69){const x=u*.77;d(f,x/2,h+m*.14,.427,x,m*.39,15,o),d(s+c*.27,u*.55,a,.4,u*.92,.222,1,o),u>30&&d(s+c*.28,u*.817,a+w*.116,.126,u*.329,.048,5,o)}else d(s,u*.62,h,c+.098,1.415,m+.1,15,o),u>29&&d(f,u*.51,h-m*.343,.199,u*1.03,.396,1,o)}function p(s,h,c,m){function u(o,k,w,f,a,l=14){m?d(s,h+k,c+o,a,f,w,l,.67):d(s+o,h+k,c,w,f,a,l,.67)}u(0,7,1.16,14,1.16),u(0,14,2.15,.52,2.05,1),u(5.8,14.87,23.3,1.184,1.26),u(-4.51,13.49,2.29,1.7,1.54,1),u(1.28,13.26,1.76,1.95,1.63,15),u(0,17.04,.607,3.44,.553),u(0,18.89,.23,.306,.21,3),u(17.37,15.566,.23,.25,.21,3),u(11.5,14.18,1.195,.291,1.49,1),u(11.5,11.35,.067,5.48,.063,1),u(11.5,8.423,.38,.46,.38,1)}function i(){const s=[[-3,-8],[6,-8],[-5,8],[1,8],[-8,2],[8,-2],[8,5]];for(let h=-8;h<=8;h++)for(let c=-8;c<=8;c++){if(Math.max(Math.abs(h),Math.abs(c))!==8)continue;const m=s.some(([l,v])=>l===h&&v===c);if(!m&&n()<.159)continue;const u=n(),o=12+19.85*h+(n()-.5)*2.3,k=18.88*c+(n()-.5)*2.1,w=11.3+n()*4.1,f=10.21+n()*4.37,a=m?89+n()*38:37+n()*43;if(m&&u<.59){for(const l of[-1,1]){const v=o+l*w*.31,r=a*(l<0?1:.874);d(v,r*.5-3,k,w*.495,r+6,f,0,u),d(v,r+1.22,k,w*.412,2.44,f*.941,15,u),d(v,r+2.531,k,w*.441,.215,f*.95,5,u),d(v,r+6.12,k,.32,7.15,.32),d(v,r+9.91,k,.369,.46,.352,3)}for(const l of[.47,.779])d(o,a*l,k,w*.19,3.8,f*.71,0,.97),d(o,a*l+1.87,k,w*.196,.159,f*.725,5,u)}else{const l=m||u>.53,v=l?.66:1;d(o,a*.5-3,k,w,a+6,f,l?12:0,u),d(o,a+1.784,k,w*v*.97,3.568,f*v*.94,15,u),(u>.48||m)&&d(o,a+3.71,k,w*v,.284,f*v,5,u),m?(d(o,a+7.708,k,w*.461,8,f*.481,12,u),d(o,a+17.658,k,.96,11.9,.961,14,u),d(o,a+24.12,k,.57,1.06,.57,3)):u<.183&&p(o,a+3.56,k,h%2===0)}}}return{home:g,service:b,distant:i}}const Xn=2*Math.PI,G0=(e,t,n)=>new fe(e,t,n),ca=(e,t,n,d)=>G0(e.x+t,e.y+n,e.z+d),Et=(e,t,n,d)=>ca(e,n*Math.cos(t),d,n*Math.sin(t)),oc=[["Hẻm 12",.402,[[18.971,7.781,.87],[19.442,2.518,3.16],[15.034,7.331,2.28],[14.809,-3.758,3.21],[14.749,-12.09,2.97],[19.017,-13.68,2.81],[15.543,-10.91,2.31]]],...tr.map(([e,t,n,d],g)=>[n>0?"Cát Lái · bờ sông":"Biên Hòa",d,nr[g].map(([b,p])=>[e+n*or,t+b,p-Ks.ground-Qs])])];function ac(e,t){const[,n,d]=e,g=[],b=[],p=[],i=[],s=a=>Math.round(127*Math.min(1,Math.max(-1,a)));function h(a,l,v,r,x,y){g.push(a.x,a.y,a.z),b.push(s(l.x),s(l.y),s(l.z)),p.push(s(v),s(r),s(x),s(y))}const c=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,m=()=>c()-.5;let u=0;function o(a,l,v){let r=G0(1,0,0);for(let x=0;x<a.length;x++){const y=a[Math.min(x+1,a.length-1)].clone().sub(a[Math.max(0,x-1)]).normalize();Math.abs(y.dot(r))>.99&&(r=G0(0,0,1));const M=y.clone().cross(r).normalize();r=M.clone().cross(y).normalize();for(let P=0;P<v;P++){const S=Xn*P/v,R=r.clone().multiplyScalar(Math.cos(S)).addScaledVector(M,Math.sin(S)),F=l[x]*(1+.054*Math.cos(5*S+x*.31)+.066*u*Math.sin(3*S+x*.65)),z=a[x].clone().addScaledVector(R,F),A=g.length/3;if(h(z,R,Math.sin(S),Math.cos(S),-.68-.32*u,Math.min(.87,.26+(z.y-n)*.61)),x){const q=P+1===v?A+1-v:A+1;i.push(A-v,q-v,A,q-v,q,A)}}}}function k(a,l){const v=G0(0,1,0),r=12,x=Math.min(.37+.093*u,Math.abs(a.x+13.59)-.058);for(let y=0;y<r;y++){const M=l+y*Xn/r,P=M+Xn/r,S=Et(G0(0,0,0),(M+P)*.5,1,0),R=g.length/3;h(ca(a,0,.035,0),v,0,0,-.21,.24),h(Et(a,M,x-.036,.014),v,0,0,-.21,.82),h(Et(a,P,x-.036,.014),v,0,0,-.21,.82),i.push(R,R+1,R+2);const F=.78+.19*Math.cos(y*7.79+u),z=.041+.013*Math.sin(M*7+.7);for(const A of[M+.009,P-.009]){const q=g.length/3;if(h(Et(a,A,x-.061,.006),S.clone().negate(),0,0,-.45,.31),h(Et(a,A,x-.054,z),v,0,0,-.45,F),h(Et(a,A,x-.007,z+.007),v,0,0,-.45,F),h(Et(a,A,x,.002),S,0,0,-.45,.32),A>M+.02)for(let H=q;H<q+3;H++)i.push(H-4,H,H+1,H+1,H-3,H-4)}}}function w(a,l,v,r,x,y){const M=Math.cos(l),P=Math.sin(l),S=g.length/3,R=v*(.17+.12*c()),F=m()*.86,z=G0(-r*M,1,-r*P).normalize(),A=G0(-P,0,M);h(a,z,0,0,x,y*.61);for(let q=-1;q<=1;q++){const H=Et(a,l,v*(.47+.11*m()),v*(.49*r+.16)+R*(q*F+.21*Math.abs(q))),E=z.clone().addScaledVector(A,-F-.51*q).normalize();h(H.addScaledVector(A,R*q),E,q,.48,x,y)}h(Et(a,l,v,v*r),z.addScaledVector(G0(M,0,P),.53).normalize(),0,1,x,y),i.push(S,S+1,S+2,S+1,S+4,S+2,S,S+2,S+3,S+2,S+4,S+3)}for(const[a,l,v]of d){const r=n>0,x=n<0;u=.5+.5*Math.sin(a*10.71+l*(x?2.82:0));const y=r?.031+u*.023:x?.116+u*.092:.143+u*.071,M=r?.64:x?2.14:2.23,P=G0(a,x?n+Ks.ground+Qs-.018:n,l),S=Xn*c(),R=r?a>17?-.23:.23:x?a>0?-.46:.46:-.3,F=x?.55*m():r?.21*m():.6,z=[0,.064,.32,.56,.77,1].map(q=>ca(P,q*R+y*.23*m(),q*v,q*F+y*.23*m()));if(!x&&!r&&(z[1].x+=y*.33*Math.sin(S),z[2].z+=y*.36*Math.cos(S),k(P,S)),z.push(Et(z[5],S,M*.144,.33*M)),o(z,[1.58,1.17,1,.92,.85,.79,.017].map(q=>y*q),r?6:10),!r)for(let q=0;q<5;q++){const H=q*2.4+S,E=y*(2.13+c());o([z[1],Et(P,H,y*1.38,.069),Et(P,H+.28,E*.83,.037),Et(P,H+.31,E,-.016)],[y*.49,y*.46,y*.18,.006],5)}if(!r&&!x)for(let q=0;q<15;q++){const H=Et(P,Xn*c(),y*1.29+c()*.125,.024);for(let E=0;E<6;E++)w(H,Xn*c(),.039+.11*c(),.13+1.4*c(),.55*c(),.49)}const A=r?6:9;for(let q=0;q<A;q++){const H=q/(A-1),E=2+3.44*H,T=z[Math.floor(E)].clone().lerp(z[Math.ceil(E)],E%1),N=S+q*2.39996+m()*.67,C=Math.sin(N+S*.53+l*.81),G=M*(.5+.47*c())*(1-.39*H)*(1+.29*C),$=(K,j,U,W)=>{const Q=Et(K,j,U,W);if(x){const ne=Math.sign(a),D=(Q.x-a)*ne;D>.12&&(Q.x=a+ne*(.12+.17*Math.tanh((D-.12)/.17)))}return Q},I=$(T,N+m()*.86,G*.38,v*(.134+.092*m())),V=r?.39:Math.max(.33,2.14-I.y)+c()*.59+.24*C,Y=$(I,N,G*.34,V),_=I.clone().lerp(T,.28),X=I.clone().lerp(Y,.24);o([T,_,X,Y],[y*.49,y*.34,y*.255,y*.135],r?4:6);for(const K of[-1,1]){const j=N+K*(.51+c()*.72),U=$(Y,j,G*(.47+.17*K*C),M*(.11+.32*c()));o([Y,U],[y*.166,y*.067],4);const W=r?3:4,Q=c()*.77+.14;for(let ne=0;ne<W;ne++){const D=Y.clone().lerp(U,(ne+1)/W),L=j+ne*2.4+m(),O=$(D,L,M*(.13+.25*c()),M*(.04+.39*m()));o([D,O],[y*.061,.003],3);const B=r?7:14;for(let ee=0;ee<B;ee++){const ie=(ee+.14)/B,te=D.clone().lerp(O,ie),J=L+(ee%2?1:-1)*(1.68-ie*.95+m()*.86),Z=(r?.228:x?.425:.363)*(.46+.92*c())*(1+.135*C);w(te,J,Z,m()*.96-.33*ie,Q+m()*.26,.53+.23*H+.24*ie)}}}}}const f=new Mt;return f.setAttribute("position",new Ke(g,3)),f.setAttribute("normal",new hn(b,3,!0)),f.setAttribute("profile",new hn(p,4,!0)),f.setIndex(i),f.computeBoundingBox(),f.computeBoundingSphere(),f}function sc(e,t,n){const d=new kt({glslVersion:En,uniforms:t,side:F0,vertexShader:`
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
  ${y1}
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
  }`}),g=n.filter(b=>b[0]==="canopy").map(b=>b.slice(1));for(const[b,p]of[["Cát Lái",0,g],...oc].entries()){if(!p[2].length)continue;const i=new Ve(ac(p,9087+b*17),d);i.name="Canopy · "+p[0],e.add(i)}}function ic(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=1536;const t=e.getContext("2d"),n=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[g,b]of n.entries())t.save(),t.translate(0,g*128),t.fillStyle=["#320f10","#042025","#041824","#211010"][g%4],t.fillRect(0,0,512,128),t.strokeStyle=t.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][g%4],t.lineWidth=4,t.strokeRect(5,6,502,116),t.font="800 76px Arial",t.textAlign="center",t.fillText(b,256,92,458),t.restore();const d=new Co(e);return d.anisotropy=4,d.colorSpace=za,d}function rc(e,t,n){sc(e,t,n);const d=[],g=[];let b=47178;const p=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,i=(f,a,l,v,r,x,y,M=p())=>{d.push(f,a,l,M),g.push(v,r,x,y)},s=nc(i);function h(f,a,l,v,r){const x=p();i(f,a+.17,l,v+.14,.34,r+.14,1,x),i(f+v*.24,a+.94,l-.48,v*.31,1.56,r*.44,1,x);for(let y=0;y<2;y++){const M=f+v*.21+(y-.5)*1.06;i(M,a+2.051,l+.09,.943,.665,.75,9),i(M,a+2.409,l+.09,.994,.057,.801,1,x)}if(x>.31){const y=f+v*.3,M=l-.8,P=2+4.3*x;i(y,a+P*.5+1.68,M,.089,P,.089,1),i(y+.06,a+P+1.42,M,1.53,.132,.11,1),i(y,a+P+1.75,M,.149,.21,.151,3,x)}x>.45&&(i(f,a+.668,l+r*.46,v*.76,.83,.39,4,x),i(f,a+.668,l-r*.46,v*.79,.83,.39,4,x))}function c(f,a,l,v){h(f,a,l,6.85,6.34);const r=v>=40,x=r?f>0?-1:1:l>0?-1:1,y=r?3.43:3.165,M=p();function P(R,F,z,A,q,H,E=1,T=M){const N=(y+z)*x;r?i(f+N,F,l-R*x,H,q,A,E,T):i(f+R*x,F,l+N,A,q,H,E,T)}s.home(f,a,l,6.85,6.34,v,M,P),i(f,a*.5,l,6.91,a,6.38,6,M);for(const R of[-1,1])P(2.98*R,a*.5,.32,.14,a,.15,2),P(3.04*R,a*.5,.18,.29,a,.34);const S=Math.min(7,Math.floor((a-.45)/2.781));for(let R=0;R<S;R++){const F=a-.91-R*2.781,z=p();if(P(0,F,.24,5.99,1.64,.22,7,z),P(0,F+.86,.39,6.1,.137,.82,1),z>.33){P(0,F-.57,.86,5.96,.116,.67,1),P(0,F-.13,1.14,5.91,.82,.035,8,z),P(0,F+.294,1.14,5.91,.057,.066);for(let A=-1;A<=1;A++)P(2.91*A,F-.13,1.14,.059,.87,.062);if(z>.61){const A=.57+1.52*(z*47.33%1);P((z>.82?-1:1)*A,F-.043,1.193,.54+.51*z,.674,.051,13,z)}}if(z<.48){const A=z<.25?1.67:-1.86;P(A,F+.23,.62,1.07,.61,.534,9,z),P(A,F-.099,.607,1.11,.066,.508,1,M),P(A+(A>0?.49:-.49),F-.375,.413,.049,.557,.061,1,M)}z>.69&&R>0&&P(-.94,F+.73,.75,3.59,.25,1.29,10,z)}if(v%4===1||v%7===2){const R=a<=24||M>.61,F=R?a+1.32:a-3.72,z=R?.3:1.43;for(const A of[-2.13,2.13])P(A,F-.35,z,.115,2.46,.17,1);P(0,F,z+.18,5.62,1.405,.24,11,((v*5+3)%12+.5)/12)}}let m=0;for(const[f,a,l,v]of n)f==="rimRoof"&&c(a,l,v,m++);function u(f,a,l,v,r,x=!1){const y=p(),M=r>39;if(i(f,r*.5-3,a,l,r+6,v,0,y),s.service(f,a,l,v,r,y),M||x){if(i(f+l*.37,r*.51,a,l*.35,r*1.05,v*.49,1,y),i(f,r+1.8,a,l*.86,3.96,v*.81,0,y),i(f,r+3.9,a,l*.9,.23,v*.84,y>.52?5:1,y),y>.46)for(const P of[-1,1])i(f+P*l*.415,r*.51,a-v*.505,.34,r*1.021,.39,1,y),i(f+P*l*.44,r*.51,a+v*.505,.39,r*1.021,.39,1,y);if(x){for(let P=0;P<3;P++){const S=.68-P*.16;i(f,r+7+P*5.99,a,l*S,6,v*S,0,y),i(f,r+10+P*5.99,a,l*S+.24,.25,v*S+.24,5,y)}i(f,r+27,a,.32,10,.32,1,y),i(f,r+32.3,a,.37,.46,.37,3,y)}else h(f,r+4,a,l*.78,v*.74)}else h(f,r,a,l,v)}for(let f=-10;f<=12;f++)for(let a=-10;a<=10;a++){const l=10.65*f+1.6*(p()-.5),v=10.65*a+1.7*(p()-.5);if(l>-81&&l<89&&v>-59&&v<60)continue;const r=Math.max(Math.abs(l-6)*.77,Math.abs(v)),x=r>79,y=x&&(f===2&&a===8||f===-10&&a===1||f===-1&&a===-9||f===9&&a===-8);if(!y&&x&&p()<.49)continue;const M=y?65:Math.floor((x?13:4)+(x?10:11)*p()**1.5)*2.81;u(l,v,6.2+3.7*p(),6.7+3.3*p(),M,y)}s.distant();const o=new io().copy(new zt);o.setAttribute("block",new b0(new Float32Array(d),4)),o.setAttribute("span",new b0(new Float32Array(g),4)),o.instanceCount=d.length/4;const k=new kt({glslVersion:En,uniforms:{...t,roofPrint:{value:ic()}},vertexShader:`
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
   }`}),w=new Ve(o,k);return w.name="Saigon · Distant wards",w.frustumCulled=!1,w.renderOrder=2,e.add(w),w}const{sin:Sn,cos:mo,hypot:bs}=Math,xi=[7,"e3ba88"],xs=[9,"fff2dd"],ys=[12,"142326"],B1=[12,"ec4533"],ws=[[7,"326669"],[7,"953832"],[7,"c6954a"],xi,[7,"344464"]];function cc(){const t=new Float32Array(98304),n=new Int8Array(4*32768),d=new Uint8Array(4*32768),g=new Int8Array(4*32768),b=new at,p=new zt,i=new Map,s=new _e,h=new ni,c=new fe(0,1,0),m=new fe,u=new Yt,o=new fe,k=new fe,w=new fe,f=new fe;let a=0;const l=D=>Math.round(255*Math.sqrt(Math.min(1,D/1.125)));function v(D,L,O,B,ee,ie,te,J,Z){const[ae,ce,le=0]=typeof L=="string"?I0[L]:L;b.set("#"+ce);const oe=l(b.r),de=l(b.g),ve=l(b.b);s.compose(w.set(O,B,ee),u,f.set(ie,te,J)),h.getNormalMatrix(s);const{position:ye,normal:Ce}=D.attributes;for(let Me=0;Me<D.groups.length;Me++){if(!(Z&1<<Me))continue;const{start:Pe,count:Ie}=D.groups[Me];if(a+Ie>32768)throw Error("Alley detail exceeds geometry budget");for(let qe=Pe;qe<Pe+Ie;qe++){const lt=D.index.array[qe];o.fromBufferAttribute(ye,lt).applyMatrix4(s),k.fromBufferAttribute(Ce,lt).applyNormalMatrix(h);const Ee=4*a;t[a*3]=o.x,t[a*3+1]=o.y,t[a*3+2]=o.z,n[Ee]=Math.round(127*k.x),n[Ee+1]=Math.round(127*k.y),n[Ee+2]=Math.round(127*k.z),d[Ee]=oe,d[Ee+1]=de,d[Ee+2]=ve,d[Ee+3]=ae,g[Ee]=g[Ee+1]=g[Ee+3]=-1,g[Ee+2]=Math.round(100*le),a++}}}const r=1,x=2,y=4,M=8,P=16,S=32,R=P|S,F=63;function z(D,L,O,B,ee,ie,te,J=0,Z=F){u.setFromAxisAngle(m.set(1,0,0),J),v(p,D,L,O,B,ee,ie,te,Z)}function A(D,[L,O,B],[ee,ie,te],J,Z=8,ae=1,ce=7){const le=Z+":"+ae;i.has(le)||i.set(le,new ot(ae,1,1,Z)),m.set(ee-L,ie-O,te-B);const oe=m.length();u.setFromUnitVectors(c,m.normalize()),v(i.get(le),D,(ee+L)/2,(ie+O)/2,(te+B)/2,J,oe,J,ce)}const q=(D,L,O,B,ee,ie,te,J)=>A(D,[L,O,B],[L,O+ie,B],ee,te,J);function H(D,L,O,B,ee){const ie=(te,J,Z,ae,ce=18)=>A(te,[D+J,L,O],[D+J+ae,L,O],B*Z,ce,1,3);ie("black",0,1,.012),ie("brass",.011,.93,.005),ie(xs,.015,.84,.003);for(let te=-6;te<=6;te++){const J=te*.36;z(te>4?B1:ys,D+.019,L+.7*B*mo(J),O+.7*B*Sn(J),.003,B*(te%2?.148:.225),B*.047,J,F^x)}z(B1,D+.022,L+B*.25*mo(ee),O+B*.25*Sn(ee),.004,B*.8,B*.061,ee),ie("black",.02,.097,.006,8)}for(let D=0;D<4;D++){const L=-13.622+8.847*D,O=15.295;z("rust",O-.091,1.903,L,.214,.022,.378),z("black",O,1.692,L,.009,.335,.276),z(D%2?"cream":"bluePaint",O+.006,1.692,L,.009,.324,.264),H(O+.01,1.736,L,.096,[.45,-1.27,1.52,-.52][D]),z("black",O+.012,1.588,L,.008,.064,.191);for(let B=-2;B<=2;B++)z(B===2?B1:"ivory",O+.017,1.588,L+.032*B,.004,.038,.023),z("black",O+.02,1.59+.006*Sn(B*4+D),L+.032*B,.003,.005,.014);for(const B of[-1,1])A("metal",[O-.019,1.522,L+B*.142],[O-.019,1.599,L+B*.142],.013),z("metal",O+.003,1.47,L+B*.079,.011,.036,.077),A("black",[O-.087,1.416,L+B*.051],[O-.087,1.365,L+B*.051],.026,6),A(B===1?"copper":"rubber",[O-.087,1.371,L+B*.051],[O-.165,1.26,L+B*.038],.011,5);q("metal",15.097,1.236,L,.1,.037,10),q("metal",15.097,1.986,L,.1,.037,10)}for(const D of[-12.29,-6.3,-1.127,4.186,13.033]){A("metal",[15.683,2.742,D-1.698],[15.683,2.742,D+1.698],.021,8);for(let O=-5;O<=5;O++){const B=D+.306*O,ee=(O+5)%3?"maroon":xi,ie=.012*Sn(O+D),te=O===5?P:O===-5?S:0;z(ee,15.683+.018,2.673+ie,B,.015,.16-2*ie,.306,0,r|x|te);for(const J of[-1,1]){const Z=.027+ie,ae=J*Math.atan2(Z,.152),ce=bs(.152,Z);z(ee,15.683+.018,2.595+ie*2-Z*.5,B+J*.076,.015,.075,ce,ae,r|x|M|(J*O===5?te:0)),z("linen",15.683+.027,2.563+ie*2-Z*.5,B+J*.076,.004,.01,ce,ae,r)}}}const E=1.2445,T=14.708,N=5.324;z("rubber",T,E+.014,N,.229,.028,.307),z("green",T,E+.049,N,.212,.049,.284),z("green",T,E+.133,N,.158,.174,.158),A("paint",[T-.083,E+.182,N],[T+.081,E+.182,N],.129,20),H(T+.08,E+.182,N,.12,-2.14),q("brass",T,E+.301,N,.03,.031),q("metal",T,E+.33,N,.084,.051,18,1.64),q("black",T,E+.38,N,.129,.002,18),q("metal",T,E+.382,N,.112,.001,18);for(let D=0;D<3;D++){const L=13.428+.206*D,O=14.708-.038*mo(D*2);q(xs,O,E,L,.084,.013,12),q("cream",O,E+.013,L,.045,.077,12,.91),q("oil",O,E+.09,L,.037,.02,12),q("metal",O,E+.11,L,.065,.006,14),q(D===2?"copper":"metal",O,E+.116,L,.048,.063,14),q("brass",O,E+.179,L,.054,.008,14),q("black",O,E+.187,L,.017,.014),z("metal",O+.066,E+.162,L,.048,.008,.022)}for(const D of[-1,1]){for(let L=0;L<5;L++){const O=-1.127+D*(.789+.024*Sn(9*L)),B=14.681+.011*mo(L);z(ws[L],B,E+.03+.06*L,O,.283,.06,.522),z("navy",B+.141,E+.032+.06*L,O,.004,.009,.479),z("linen",B+.145,E+.03+.06*L,O+.138*D,.005,.06,.033)}for(let L=0;L<3;L++){const O=14.695+.041*Sn(L*4),B=-1.127+D*(.114+L*.134);q("wood",O,E,B,.027,.181,8),q(ws[D+1+L],O,E+.006,B,.056,.129+.017*L,10,.74)}}for(const[D,L]of[[-10,"bluePaint"],[0,"maroon"],[10,"cream"]]){const O=D===0?.59:1,B=D+(D===0?2.452:2.216),ee=(te,J,Z,ae,ce,le,oe=0)=>z(te,J,Z,B+oe*O,ae,ce,le*O,0,F^r);ee("rust",19.973,1.745,.064,.473,.358),ee("black",19.929,1.746,.047,.443,.324),ee(L,19.891,1.746,.046,.438,.307),ee("metal",19.925,1.989,.15,.022,.389),ee("black",19.863,1.851,.014,.141,.256);for(let te=-2;te<=2;te++)ee("metal",19.854,1.851+.026*te,.008,.009,.216);for(let te=0;te<3;te++){const J=1.705-.067*te,Z=B-.092*O;A("brass",[19.872,J,Z],[19.847,J,Z],.026,6,1,3),A("ivory",[19.848,J,Z],[19.838,J,Z],.017,6,1,3),ee("midnight",19.861,J,.018,.052,.179,.035),ee("paper",19.851,J,.005,.04,.161,.035),ee("black",19.847,J,.004,.006,.087+.019*te,.051-.006*te)}const ie=D===-10?2.326:2.714;A("metal",[19.959,1.992,B],[19.959,ie-.07,B],.018,6),A("metal",[19.959,ie-.079,B],[19.959,ie+.005,B-.078],.018,6),A("metal",[19.959,ie,B-.069],[19.959,ie,D+1.836],.018,6);for(const te of[2.06,ie-.138])z("rust",19.973,te,B,.079,.03,.061)}const C=a,G=[11,"aaa999",.67],$=[4,"756b62",.58],I=[1,"817e76"],V=[1,"9d9a95"],Y=[1,"999386"],_=[12,"c3975e",.41],X=r|x|y;function K(D,L,O,B,ee,ie,te){const J=Math.atan((ee-O)/(B-L));u.setFromAxisAngle(m.set(0,0,1),J),v(p,D,(L+B)/2+.005*Sn(J),(O+ee)/2-.005*mo(J),ie,bs(B-L,ee-O),.01,te,y)}for(const D of[!1,!0]){const L=D?15.694:18.636,O=D?1:-1;for(let B=0;B<(D?30:27);B++){const ee=B-14.5,ie=B%7===3?Y:"stone",te=B===0&&D?-14.92:ee-.499,J=ee+.499;K("ash",L+O*.094,.009,L+O*.137,0,(te+J)/2,J-te);const Z=(ae,ce)=>{K(ie,L-O*.101,.0315,L-O*.076,.006,ae,ce),K(B%5?V:I,L-O*.076,.006,L+O*.071,.0025,ae,ce),K(I,L+O*.071,.0025,L+O*.094,.009,ae,ce)};if(B%3!==1){Z((te+J)/2,J-te);continue}for(const ae of[-1,1])Z(ee+ae*.408,.182),z(B%4?"metal":$,L+ae*.083,.013,ee,.022,.026,.634,0,X|R),z($,L,.012,ee+ae*.289,.144,.024,.055,0,y|R),z(G,L-ae*.039,.0249,ee+ae*.289,.039,.002,.012,0,y)}}const j=a;for(const D of[-6.6,-3.4,3.4,6.6]){const L=D<0?"bluePaint":"green";z("rust",19.907,1.439,D,.183,.038,1.673,0,F^r),z(G,19.822,1.435,D,.022,.041,1.689,0,F^r),z($,19.909,2.682,D,.18,.047,1.67,0,F^r),z(L,19.824,2.662,D,.026,.069,1.69,0,F^r);for(const O of[-1,1]){const B=D+O*.688;z("rust",19.85,1.495,B,.066,.083,.052,0,F^M),z(G,19.833,1.527,B,.024,.137,.021,0,F^M),A("brass",[19.827,1.492,B],[19.812,1.492,B],.013,6,1,3)}}const U=a;for(const D of[-10,0,10]){z($,19.929,.026,D,.115,.004,3.55,0,y|r|x|R);for(const L of[-1,1]){z(G,19.929+L*.039,.0289,D,.015,.002,3.55,0,y);const O=D+L*1.844;z("black",19.86,1.483,O+L*.084,.063,2.915,.031,0,F^r),z(G,19.84,1.483,O+L*.099,.033,2.915,.017,0,F^r),z($,19.866,.223,O+L*.13,.095,.396,.046,0,F^r),z(D===0?"copper":_,19.837,.461,O+L*.12,.052,.08,.065,0,F^r);for(const B of[.078,.376])A("metal",[19.83,B,O+L*.13],[19.812,B,O+L*.13],.016,6,1,3)}}const W=a;for(const D of[-14.809,-5.191,-4.809,4.809,5.191])z("concrete",19.912,3.879,D,.169,.512,.192,0,x|R),z("stone",19.907,3.628,D,.188,.074,.221,0,F^r),z("stone",19.784,4.081,D,.432,.109,.231,0,x|M|R),z($,19.821,3.747,D,.018,.149,.156,0,F^r),z($,19.64,4.018,D,.135,.018,.156,0,F^y),A("rust",[19.854,3.705,D],[19.608,4.041,D],.042,6,1,1);const Q=[11,"bcb192",.75];z("midnight",19.923,2.222,5,.154,.424,.141),z("paint",19.835,2.222,5,.024,.401,.135);for(let D=-1;D<=1;D++)z(ys,19.82,2.286+D*.034,5,.007,.012,.093);for(const D of[-1,1]){const L=5+D*.033;A(D>0?"copper":"metal",[19.917,1.416,L],[19.917,2.015,L],.023,8,1,1),A(D>0?"copper":"metal",[19.917,2.432,L],[19.917,4.14,L],.023,8,1,1)}for(const D of[1.566,1.924,2.514,3.128,3.79,4.118])z("rubber",19.969,D,5,.062,.046,.124,0,F^r),z(Q,19.913,D,5,.056,.026,.132,0,F^r);const ne=new Mt;return ne.userData.spans={fittingsEnd:C,drainsEnd:j,windowsEnd:U,doorsEnd:W},ne.setAttribute("position",new st(t.slice(0,3*a),3)),ne.setAttribute("normal",new st(n.slice(0,4*a),4,!0)),ne.setAttribute("tint",new st(d.slice(0,4*a),4)),ne.setAttribute("params",new st(g.slice(0,4*a),4)),ne.computeBoundingBox(),ne.computeBoundingSphere(),ne}function lc(){const e=[],t=[],n=[],d=[];let g=1,b=0,p=0;const i=new Map;function s(f,a,l,v,r,x,y){let M=i.get(f);M||(M=new at("#"+f).toArray().map(F=>Math.round(255*Math.sqrt(F/1.125))),i.set(f,M));const P=new fe(...r).sub(new fe(...v)),S=new fe(...y).sub(new fe(...v)),R=P.cross(S).normalize().multiplyScalar(127);for(const[F,z,A]of[v,r,x,v,x,y])e.push(b+g*F,z,p+g*A),t.push(Math.round(g*R.x),Math.round(R.y),Math.round(g*R.z),0),n.push(...M,l>.4?11:9),d.push(-1,-a,Math.round(l*100),-1)}const h="242d36",c="98a4ae",m="070c11",u="e2d7bc";function o(f,a,l,v,r,x,y=4,M=.13){const P=a-r/2,S=a+r/2,R=l-x/2,F=l+x/2;s(f,y,M,[P,R,v],[S,R,v],[S,F,v],[P,F,v])}function k(f,a,l){const v=(a+(l-1)*.5-6.5)*.032,r=.313+f*.032,x=.0158*l-.002,y=.013,M=f===0&&a===0?.826:.819,P=f===0&&a===0?"ec6631":a===13&&f===2?"3f7a7c":f===3?"344451":"1c252d",S=[[-1,1],[1,1],[1,-1],[-1,-1]],R=S.map(([z,A])=>[v+z*(x-.0025),M+.005,r+A*(y-.002)]),F=S.map(([z,A])=>[v+z*x,.8157,r+A*y]);s(P,4,.05,...R);for(let z=0;z<4;z++){const A=(z+1)%4;s(P,4,.05,F[z],F[A],R[A],R[z])}if(l===1){const z=M+.0052,A=v-.008,q=A+.004+a%3*.001;s(u,4,0,[A,z,r-.004],[q,z,r-.004],[q,z,r-.006],[A,z,r-.006])}}for(g of[1,-1]){p=10-g*3.937;for(b of[21.48,23.14,24.8,26.46]){for(let a=0;a<4;a++)for(let l=0;l<14;){const v=a===3&&l===4?6:1;k(a,l,v),l+=v}for(const a of[-1,1])o(h,a*.459,1.214,.012,.018,.55),o(c,a*.45,1.214,.013,.0016,.537,3,.78),o(h,0,1.214+a*.265,.012,.908,.019);o("111820",0,.933,.004,.722,.021);for(let a=0;a<40;a++)o("59616b",-.344+.008*a,.933,.0045,.002,.009,3,.62);for(let a=0;a<5;a++)o("77828b",.22+.027*a,.933,.0045,.015,.004,3,.6);const f=.592;for(const a of[-1,1]){o(h,f+a*.095,1.08,.137,.014,.558),o(c,f+a*.102,1.08,.1375,.002,.555,3,.72);for(const l of[.817,1.059,1.344])o(c,f+a*.095,l,.138,.008,.008,3,.79),o(m,f+a*.095,l,.1384,.004,.002)}o(m,f,1.304,.137,.159,.071);for(let a=0;a<13;a++)o(c,f-.07+a*.007,1.306,.138,.002,.045,3,.71);for(const a of[1.293,1.313])o(c,f+.047,a,.138,.046,.014,3,.75),o(m,f+.047,a,.139,.041,.01),o("bd6233",f+.047,a,.14,.034,.003);for(const a of[0,1]){const l=.952+a*.211,v=r=>[f+.0725*Math.cos(r*Math.PI/12),l+.0725*Math.sin(r*Math.PI/12),.161];for(let r=0;r<24;r+=2)s(m,6+a,.05,[f,l,.161],v(r),v(r+1),v(r+2))}}}const w=new Mt;return w.setAttribute("position",new Ke(e,3)),w.setAttribute("normal",new hn(t,4,!0)),w.setAttribute("tint",new Un(n,4)),w.setAttribute("params",new hn(d,4)),w.computeBoundingBox(),w.computeBoundingSphere(),w}const fc=`// Projected solid angle of the nearest display in each row. The partitions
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

`,pc=`// Physical display overlay on existing program canvases. The dielectric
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
`,uc={alloy:[11,"cad3c7",.69],ink:[9,"0e151b"],cable:[9,"168fbd"],shell:[12,"738a91",.32],fiber:[9,"fca43a"],cold:[12,"1b6683",.1]};function dc([e,t,n=0,d=0]){return[...new at("#"+t).toArray().map(b=>Math.round(255*Math.sqrt(b/1.125))),e,Math.round(100*n),-1-d]}const hc=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],mc={a:[0,.04,.04,.008],g:[0,0,.04,.008],d:[0,-.04,.04,.008],b:[.02,.02,.008,.032],c:[.02,-.02,.008,.032],e:[-.02,-.02,.008,.032],f:[-.02,.02,.008,.032]};function vc(){const t=new Float32Array(189e3),n=new Int8Array(4*63e3),d=new Uint8Array(4*63e3),g=new Int8Array(4*63e3),b={};let p=0,i=0,s=0,h=1;function c(f,a,l,v,r){const x=l[0]-a[0],y=l[1]-a[1],M=(l[2]-a[2])*h,P=v[0]-a[0],S=v[1]-a[1],R=(v[2]-a[2])*h,F=y*R-M*S,z=M*P-x*R,A=x*S-y*P,q=127/Math.sqrt(F*F+z*z+A*A),H=b[f]??(b[f]=dc(uc[f]||I0[f]));for(const E of[a,l,v,a,v,r]){const T=p*3,N=p++*4;t[T]=i+E[0],t[T+1]=E[1],t[T+2]=s+E[2]*h,n[N]=Math.round(F*q),n[N+1]=Math.round(z*q),n[N+2]=Math.round(A*q),d[N]=H[0],d[N+1]=H[1],d[N+2]=H[2],d[N+3]=H[3],g[N]=-1,g[N+1]=f==="alloy"?-3:f==="shell"?-4:f==="cable"||f==="fiber"?-5:-1,g[N+2]=H[4],g[N+3]=H[5]}}function m(f,a,l,v,r,x,y=0){const M=[a-r/2,l-x/2,v],P=[a+r/2,l-x/2,v],S=[P[0],l+x/2,v],R=[M[0],S[1],v];if(c(f,M,P,S,R),!y)return;const F=v-y,z=[M[0],M[1],F],A=[P[0],P[1],F],q=[S[0],S[1],F],H=[R[0],R[1],F];c(f,M,z,A,P),c(f,P,A,q,S),c(f,S,q,H,R),c(f,R,H,z,M)}function u(f,a,l,v,r,x){let y;for(let M=0;M<=6;M++){const P=Math.PI*M/6,S=Math.cos(P),R=Math.sin(P),F=[];for(let z=0;z<5;z++){const A=z*Math.PI*.4,q=x+v*Math.cos(A);F.push([a+v*Math.sin(A),l+S*q,r+R*q])}if(y)for(let z=0;z<5;z++){const A=(z+1)%5;c(f,y[z],y[A],F[A],F[z])}y=F}}function o(f){for(const v of[.083,.135,.17]){let r,x;for(let y=0;y<=20;y++){const M=Math.PI*y/10,P=Math.cos(M),S=Math.sin(M),R=[P*v,2.524+S*v,.082],F=[P*(v+.005),2.524+S*(v+.005),.082];y&&c("alloy",r,x,F,R),r=R,x=F}}for(const v of[-1,1])m("metal",v*.06,2.524,.086,.007,.38,.006),m("black",v*.06,2.524-.187,.087,.022,.032,.094),m("black",v*.06,2.524+.187,.087,.022,.032,.094);m("midnight",-.286,2.524,.015,.154,.154,.029);for(let v=0;v<2;v++){const r=-.286+h*(v-.5)*.063;for(const x of hc[v?f%10:Math.floor(f/10)]){const[y,M,P,S]=mc[x];m("ivory",r+h*y,2.524+M,.017,P,S)}}const l=.281;m("black",l,2.524,.017,.124,.144,.034);for(let v=0;v<5;v++)m(v===4?"mustard":"alloy",l,2.524-.046+.023*v,.019,.072,.009)}function k(f,a){const l=.282+f*.173;for(let M=0;M<6;M++){const P=l-.042+.016*M;for(const S of[-.254,-.039])c(M===5?"alloy":"shell",[S-.101,P,.051],[S+.101,P,.051],[S+.101,P+.008,.066],[S-.101,P+.008,.066])}m("metal",-.146,l,.069,.012,.106,.018),m("alloy",.101,l,.079,.011,.112,.041),m("ink",.241,l+.046,.042,.21,.026,.003);const v=(a*17+f*31)%61+2;for(let M=0;M<6;M++)m(v&1<<M?"paper":"shell",.155+.025*M,l+.046,.0424,M%2?.009:.017,.018);m(f%4===0?"orange":"cream",.318,l+.046,.0424,.033,.018);const r=f%2===1,x=.1685+.049*((f>>1)%4),y=(a+(f>>1))%3===0?"fiber":"cable";m("black",x,l-.045,.055,.054,.045,.016),m("alloy",x,l-.045,.068,.032,.029,.014),m(y,x,l-.045,.096,.019,.019,.029),r&&u(y,x,l-.045-.0865,.006,.095,.0865)}for(const f of[-1,1]){s=-10+f*2.758,h=-f;for(let a=0;a<5;a++){i=21.43+1.11*a;const l=a+1+(f===1?5:0);o(l);for(let v=0;v<12;v++)k(v,l);for(const v of[-.47,.47])m("shell",v,1.454,.021,.021,2.714,.036);m("black",0,.129,.031,.751,.104,.051);for(let v=0;v<12;v++)m("metal",-.318+v*.057,.129,.034,.03,.052)}}if(p>63e3)throw Error("Edge cabinet triangle budget exceeded");const w=new Mt;return w.setAttribute("position",new st(t.subarray(0,3*p),3)),w.setAttribute("normal",new st(n.subarray(0,4*p),4,!0)),w.setAttribute("tint",new st(d.subarray(0,4*p),4)),w.setAttribute("params",new st(g.subarray(0,4*p),4)),w.computeBoundingBox(),w.computeBoundingSphere(),w}const ks=[1,.86,.73];function gc(){let e=0,t=0,n=0,d=0,g=0,b=.6,p=9,i=0;function s(h){t=n=d=g=0,b=h}return{reset(){e=0,p=9,i=0,s(.6)},step(h,c){return c?(!(h>0)||h>.12||(i=Math.max(0,i-h),b>0?b-=h:(t+=h,g++,n+=h>.024,d+=h<.019,t>=1.15&&g>=18&&(n>g*.08&&n>=3&&e<2?(i>0&&(p=Math.min(36,p*1.5)),e++,i=0,s(1.35)):e&&d>g*.97&&t>=p?(e--,i=5,s(2)):(d<=g*.97||!e)&&s(0)))),ks[e]):(this.reset(),1)}}}const Ko=96,vo=4,w0=Math.sqrt(54)+.001;function bc({lights:e,events:t}){if(e.length>Ko)throw Error("Practical light budget exceeded");const n=new Float32Array(4*Ko),d=new Float32Array(3*Ko),g=new Float32Array(4*Ko/vo),b=new Uint32Array(16384*4);let p=0;function i(){const z=A=>Math.max(0,Math.min(127,Math.floor(A/3)));b.fill(0);for(let A=0;A<e.length;A++){const q=n[4*A]+132,H=n[4*A+2]+96,E=z(q-w0),T=z(q+w0),N=z(H-w0),C=z(H+w0);for(let G=N;G<=C;G++)for(let $=E;$<=T;$++){const I=Math.max($===0?-1/0:3*$-q,$===127?-1/0:q-3*($+1),0),V=Math.max(G===0?-1/0:3*G-H,G===127?-1/0:H-3*(G+1),0);I*I+V*V<=w0*w0&&(b[4*(G*128+$)+(A>>5)]|=1<<(A&31))}}p++}const s=e.slice(),h=Uint8Array.from(e,(z,A)=>A),c=new Uint8Array(e.length);function m(z,A,q=0,H=1){n[4*z]=A[0],n[4*z+1]=A[1],n[4*z+2]=A[2],n[4*z+3]=A[6],d[3*z]=(A[3]+q*.86)*H,d[3*z+1]=A[4]*(1-q*.89)*H,d[3*z+2]=A[5]*(1-q*.98)*H}function u(z,A){let q=1/0,H=-1/0,E=1/0,T=-1/0;for(let G=z;G<A;G++){const[$,,I]=s[h[G]];q=Math.min($,q),H=Math.max($,H),E=Math.min(I,E),T=Math.max(I,T)}if(A-z<=vo){const G=z/vo*4;g[G]=q-w0,g[G+1]=E-w0,g[G+2]=H+w0,g[G+3]=T+w0;for(let $=z;$<A;$++){const I=h[$];c[I]=$,m($,s[I])}return}const N=H-q>T-E?0:2;h.subarray(z,A).sort((G,$)=>s[G][N]-s[$][N]||G-$);const C=z+vo*Math.ceil((A-z)/(2*vo));u(z,C),u(C,A)}const o=t.filter(z=>z[0]==="courtLight").map(z=>z.slice(1)),k=t.filter(z=>z[0]==="highCourtLight").map(z=>z.slice(1));let w=!1;const f=t.filter(z=>z[0]==="careLight").map(z=>z.slice(1)),a=e.map((z,A)=>z[0]>30?A:-1).filter(z=>z>=0),l=a.slice(o.length).sort((z,A)=>e[A][0]-e[z][0]);if(a.length<Math.max(o.length,k.length)+f.length)throw Error("Missing replacement light slots");const v=t.filter(z=>z[0]==="streetLamp").map(z=>z.slice(1)),r=e.map((z,A)=>z[0]<2?A:-1).filter(z=>z>=0).sort((z,A)=>e[z][0]-e[A][0]);if(r.length<v.length)throw Error("Missing street light slots");let x=1,y=!1,M=!1;const P=t.filter(z=>z[0]==="metroLight").map(z=>z.slice(1));if(P.length>e.length)throw Error("Metro fixture budget exceeded");let S=!1;function R(){u(0,e.length),i()}R();function F({x:z,y:A=0,z:q},H,E,T,N=0){if(q>180&&P.length){if(!S){S=!0;for(let Y=0;Y<P.length;Y++)s[Y]=P[Y];R()}return}if(S){S=!1;for(let Y=0;Y<P.length;Y++)s[Y]=e[Y];y=!(z<1&&q>19)}const C=z<1&&q>19,G=C&&A>5.5&&A<17&&z>=-30&&z<-7.6&&q>27.5&&q<44.5,$=Math.max(0,Math.min(1,(24-z)/5,(z+2)/6,(q+14)/6,(20-q)/6)),I=$>0;let V=C!==y||I!==M||G!==w;if(V){y=C,M=I,w=G;for(let Y=0;Y<Math.max(o.length,k.length);Y++)s[a[Y]]=C&&(G?k[Y]:o[Y])||e[a[Y]];f.forEach((Y,_)=>{s[l[_]]=I?Y:e[l[_]]})}for(let Y=0;Y<v.length;Y++){const _=v[Y],X=r[Y],K=N>0&&z>_[0]-14?_:e[X];s[X]!==K&&(V=!0,s[X]=K)}V&&R();for(let Y=0;Y<v.length;Y++){const _=v[Y],X=r[Y];s[X]===_&&m(c[X],_,0,N*Math.min(1,(z-_[0]+14)/6))}x+=((H.voice===!1?0:1)-x)*(T?1:1-Math.exp(-E*9)),I&&f.forEach((Y,_)=>m(c[l[_]],Y,_===1?1-x:0,$))}return{positions:n,power:d,bounds:g,cells:b,get revision(){return p},update:F}}const yi=new Set(["number1","number2","number3","number4","number5","number6","damp","stain","club-club","market-menu","market-sen","work-smr","work-micro","work-pv","work-turbine"]),xc=new Set([...yi,"mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),yc=(e,t)=>"./prints/"+e+"-"+t+".webp";function wc(e,t=640){const n=document.createElement("canvas");n.width=Math.min(640,Math.max(256,t)),n.height=Math.round(n.width*252/640);const d=n.getContext("2d");n.width!==640&&d.scale(n.width/640,n.height/252);let g;function b(p,{state:i}={}){var a;const s=e.startsWith("run-copper"),h=e==="run-spur"||e==="run-back",c=i!=null&&i.relays?Tr(i):"house",m=e.slice(-1),u=h||(s?(a=i==null?void 0:i.relays)==null?void 0:a.has(m):!!c),o=h?"NHÀ TRỰC":s?"H-3   /   "+m:"H-3   ·   "+Ir[c].toUpperCase(),k=h?"BANK  1    /    CONTROL":s?u?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":i!=null&&i.answered?"MẸ NGHE RỒI":u?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(g===o+k)return!1;g=o+k;const w=u?"#72ffe5":"#ff965b";d.fillStyle="#071c21",d.fillRect(0,0,640,252),d.lineWidth=6,d.strokeStyle=w,d.strokeRect(10,10,620,232);function f(l,v,r,x,y,M){d.fillStyle=y,d.font="bold "+r+"px Arial",d.textAlign="center",d.fillText(x,l,v,M)}return h&&f(100,167,122,e==="run-back"?"→":"←",w,136),f(h?390:320,125,h?83:76,o,"#f5f4d9",h?432:562),f(h?390:320,201,44,k,w,h?425:558),!0}return b(),{canvas:n,update:b,fullWidth:640}}const{sin:Re,cos:jt,PI:r1,abs:go,floor:m0}=Math,d0=r1*2,rn=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),Yn=e=>String(m0(e)).padStart(2,"0"),h0="#08151c",Fe="#8af4cf",k0="#65caff",Wt="#fa537d",De="#ffc266",Ae="#f3ebd6",wt="#87abb1",V1=["laser","mill","print","repair","matter"],kc=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function Mc(e,t=1/0){if(/^run-(spur|back|voice|copper[ABC])$/.test(e))return wc(e,t);const n=/^run-([0-9]|1[0-5])$/.exec(e),d=e.startsWith("link-neon-m"),g=e==="club-screenOS",b=e==="club-screenFlow",p=g?cs("ident-os",228):d?cs("ident-net",145):null,i=e.startsWith("fab-")?V1.indexOf(e.slice(4)):-1;if(!d&&!n&&!g&&!b&&i<0)return null;const s=n?Number(n[1]):-1,h=document.createElement("canvas"),c=h.getContext("2d",{alpha:!1}),m=640,u=i>=0?400:b?698:g?364:350,o=g?960:m;h.width=Math.min(o,Math.max(256,t)),h.height=Math.round(h.width*u/m),c.scale(h.width/m,h.height/u);const k="ui-monospace,Menlo,Consolas,monospace",w="Arial, sans-serif",f=(_,X,K,j,U)=>{c.fillStyle=_,c.fillRect(X,K,j,U)};function a(_,X,K,j,U=15,W=640,Q="left",ne=k){c.font="bold "+U+"px "+ne,c.fillStyle=_,c.textAlign=Q,c.fillText(X,K,j,W)}function l(_,X,K,j,U=0){c.beginPath(),c.arc(X,K,j,0,d0),U?(c.strokeStyle=_,c.lineWidth=U,c.stroke()):(c.fillStyle=_,c.fill())}function v(_,X,K=0){c.beginPath();for(const[j,U]of X)c.lineTo(j,U);K?(c.lineWidth=K,c.strokeStyle=_,c.stroke()):(c.fillStyle=_,c.fill())}const r=(_,X,K,j)=>v(_,Array.from({length:K+1},(U,W)=>j(W/K,W)),X),x=(_,X,K,j,U,W,Q)=>r(_,2,48,ne=>[X+j*jt(W+(Q-W)*ne),K+U*Re(W+(Q-W)*ne)]);function y(_,X,K,j){const U=c.createLinearGradient(0,K,0,K+j);U.addColorStop(0,_),U.addColorStop(1,X),f(U,0,K,m,j)}function M(_,X,K,j,U=23){for(let W=0;W<K;W+=U)f("#d1ffff19",_+W,X,1,j);for(let W=0;W<j;W+=U)f("#d1ffff19",_,X+W,K,1)}function P(_,X,K,j,U,W=7){f("#97b9cc36",X,K,j,W),f(_,X,K,j*rn(U),W)}function S(_,X,K="MÁY  "+Yn(9+s%8)){f("#14232c",0,0,m,38),f(X,0,37,m,2),v(X,[[13,19],[24,8],[35,19],[24,30]]),v(h0,[[20,19],[24,15],[28,19],[24,23]]),a(Ae,_,46,26,18,381),a(X,K,622,25,15,186,"right")}function R(_,X,K,j,U,W,Q){r(_,2.3,82,ne=>[X+ne*j,K+U*(1-rn(Q*(.75+.13*Re(15*ne+W)+.1*jt(33*ne+W)+.11*Re(57*ne+2*W))))])}function F(_,X){const K=m0(131+8*jt(_*.71)+5*Re(_*1.76));if(X){S("BẾN ĐUA    /    VÒNG 03",De,"TÂN PHÚ TRUNG"),a(De,"01",24,125,70),a(Ae,"LỤC BÌNH",120,98,28,180,"left",w),a(wt,"CỰ LY   1.8 km",122,127,16);for(let W=0;W<4;W++){const Q=180+W*41;a(wt,Yn(W+2),24,Q,20),a(Ae,["HỒNG","MÈO MƯA","QUÂN","BẮC"][W],73,Q,19),a(De,"+"+(1.2+W*2.8+.28*Re(_+W)).toFixed(2),243,Q,18),f("#29515a",22,Q+9,268,1)}const U=W=>[463+106*Re(d0*W)+26*Re(3*d0*W+.31),173+93*jt(d0*W)+31*Re(d0*2*W)];r("#274358",18,86,U),r(k0,2,86,U);for(let W=4;W>=0;W--)l(W?Wt:De,...U((_*.043-W*.048)%1),W?5:9);a(De,K+"  km/h",465,328,25,190,"center");return}y("#2a175a","#ff9165",0,174),l("#ffe384",345,131,86);for(let U=0;U<13;U++)f("#f05d68",254,76+U*8,184,1+U*.22);for(let U=0;U<49;U++){const W=12+go(Re(U*1.57+.2)*Re(U*23))*117*Math.min(1,go(U-25)/17);f("#271333",U*13,174-W,14,W),f("#784894",U*13,177-W,2,W);for(let Q=0;Q<W/9-1;Q++)f(Q%4?De:Wt,4+13*U,172-W+Q*9,4,2)}y("#8f3363","#180f3e",173,179);for(let U=-12;U<=12;U++)v("#e68eff68",[[320+U*9,174],[320+U*78,350]],1);for(let U=0;U<13;U++){const W=(U+_*4)%13/13;f("#f5749d",0,174+176*W*W,640,1+W);for(const Q of[-1,1])f(k0,320+Q*(21+290*W*W),172+176*W*W,3+8*W,1+4*W)}const j=315+107*Re(_*.68);for(let U of[-1,1])v("#71eff4aa",[[j+22*U,271],[j+77*U,350],[j+159*U,350]]),v(h0,[[j,208],[j+53*U,277],[j+43*U,302],[j,309]]),v(Wt,[[j,218],[j+48*U,275],[j+26*U,279]]),f(De,j+(U<0?-42:18),284,24,7);a(Ae,"BẾN ĐUA",18,41,28,206,"left",w),a(Ae,"01 / 05",621,41,24,185,"right"),a(Ae,K+" km/h",618,328,24,195,"right")}function z(_,X){if(X){S("CORTEX    /    VOICE",Fe,"NHÀ    •    H-3"),M(20,64,600,181);for(let K=0;K<130;K++){const j=K/130,W=5+(.12+.48*Re(10*j)**2+.37*jt(j*21)**2)*(18+59*go(Re(K*73.34+_*3)));f(j<_*.15%1?Fe:"#428285",22+4.57*K,151-W,2.91,W*2)}f(De,22+594*(_*.15%1),55,2,196),a(Ae,"“Mẹ ơi, con đây.”",22,302,34,422,"left",w),a(De,"00:0"+m0(_%6.667),614,302,21,113,"right")}else{S("HẺM   /   CORTEX     •   mai.h3",k0);const K=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],j=m0(_*11)%106;f("#122630",0,39,56,284),K.forEach((U,W)=>{const Q=76+30*W;a("#567179",Yn(W+1),14,Q,16),a([wt,k0,Wt,De,Fe,Wt,wt,Ae][W],W===7?U.slice(0,j):U,77,Q,19,483)}),f(Fe,77+Math.min(j,K[7].length)*11.5,268,9,19),f("#18506a",0,319,640,31),a(Ae,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function A(_,X){const K=[Wt,De,Fe,k0,"#aa99ff","#f789ac"];S("TẦNG SỐ    /    "+(X?"MIX":"TRACKS"),Wt,"128 BPM    •    4/4");for(let j=0;j<(X?12:6);j++){const U=K[j%6],W=_*128/60,Q=.5+.5*jt((W+j*.23)*d0/(1+j%4));if(X){const ne=23+j*50;for(let D=0;D<19;D++)f(D<Q*9+6?D>12?Wt:U:"#183742",ne,231-D*9,36,6);l("#224757",ne+17,271,18),v(Ae,[[ne+17,271],[ne+17+14*Re(j),271-14*jt(j)]],3),a(U,Yn(j+1),ne+17,321,18,34,"center")}else{const ne=65+j*43;f("#162737",13,ne,613,39),f(U,13,ne,5,39),a(U,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][j],29,ne+25,15);for(let D=0;D<16;D++){const L=108+32*D,O=(D+2*j)%(j<3?4:3)===0||j>3&&D%7===1;if(f(O?U:"#2b3e54",L,ne+4,29,30),O)for(let B=0;B<8;B++){const ee=1+11*go(Re(B*34+j));f("#132133a0",L+B*3+3,ne+19-ee,2,ee*2)}}f(Ae,108+32*(W%16),ne-2,3,43)}}}function q(_,X,K){if(X){S("MẠNG XÓM    /    HẺM 12",De,"4   ONLINE");const Q=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[ne,[D,L]]of Q.entries()){const O=ne%2?215:23,B=57+ne*60,ee=ne%2?De:Fe;f(ne%2?"#3d3232":"#14393a",O,B,405,52),l(ee,O+24,B+26,13),a(ee,D,O+48,B+33,15),a(Ae,L,O+102,B+32,19,283,"left",w)}a(wt,"TÂN",24,332);for(let ne=0;ne<3;ne++)l(Fe,91+ne*15,326-3*Re(_*4-ne),4);return}const j=K>.5;y(j?"#231853":"#226db2",j?"#ee8587":"#ffe7a3",0,197),l(j?"#ffeeca":"#ffdc69",451,94,42),j&&l("#493065",435,85,36);for(let Q=0;Q<3;Q++){const ne=m0((Q*257+_*(6+Q))%831)-167,D=64+Q*28;f("#ffe1c6ae",ne,D,151,12),f("#ffe1c6ae",ne+26,D-12,79,12)}for(let Q=0;Q<3;Q++)for(let ne=0;ne<80;ne++){const D=129+24*Q+8*m0(3*Re(ne*.15+Q)+jt(ne*.71));f(["#616594","#325678","#123d4e"][Q],ne*8,D,8,205-D)}y("#427f90","#0c263d",192,158);for(let Q=0;Q<79;Q++)f(Q%4?"#71c4b6":"#f9b57d",m0((Q*393+_*9)%640),197+Q*43%151,7+Q%27,3);const U=208+m0(53*Re(.35*_)),W=229+m0(3*Re(2*_));for(const Q of[-1,1])for(let ne=0;ne<3;ne++)f("#50262f",U+Q*(72-ne*7)-(Q<0?0:72),W+ne*6,73-ne*7,6);f("#be5132",U-13,W-34,24,34),f("#ee9361",U-7,W-47,16,14),v("#ffdf95",[[U-25,W-44],[U,W-67],[U+26,W-44]]),v(h0,[[U+6,W-16],[U+93,W-84],[U+126,W-79]],4),v(Ae,[[U+126,W-79],[U+141,W+16]],1),l(Wt,U+141,W+16,5),a(Ae,"BẾN VẮNG",22,36,23),a(Ae,"03   /   12",614,36,18,170,"right")}function H(_,X,K,j){if(X){S("TẢI GPU    /    RACK 02",k0,"TÂN PHÚ TRUNG"),a(Ae,"GPU",23,77,18);for(let U=0;U<8;U++){const W=107+U*29,Q=rn(K*(1+.037*Re(_+U)));a(Fe,Yn(U+1),23,W,17),P(U<6?Fe:De,63,W-13,162,Q,13),a(Ae,Math.round(100*Q)+"%",288,W,17,56,"right")}M(329,73,281,182),R(k0,329,72,281,180,_,j),R(De,329,72,281,180,_+2,K*.73),a(Ae,Math.round(K*100)+"%",333,307,41),a(k0,"LOAD",606,303,22,115,"right")}else{S("MẠNG XÓM   /   MESH",Fe,"H-3   ↔   CÁT LÁI");for(let Q=-9;Q<33;Q++)v("#142c35",[[0,64+Q*26],[640,Q*26-240]],5),v("#1c3339",[[Q*32,39],[193+Q*32,350]],3);const U=Q=>[Q*640,192+83*Re(Q*6.1+1)+21*jt(Q*9)];r("#357499",49,61,U),r("#18516d",46,61,U);const W=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];v(h0,W,10),v(Fe,W,4);for(let Q=0;Q<6;Q++){const ne=W[Q],D=W[Q+1],L=(_*.65+Q*.27)%1;l(Ae,ne[0]+(D[0]-ne[0])*L,ne[1]+(D[1]-ne[1])*L,4)}for(const[Q,[ne,D]]of W.entries())l(h0,ne,D,13),l(Q%2?De:Fe,ne,D,7),a(Ae,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][Q],ne,D-20,16,90,"center");f(h0,22,299,234,37),a(Fe,"7 NODES   •   MESH",33,325,17)}}function E(_,X,K){if(S("XƯỞNG MỞ    /    "+(X?"JOBS":"CAD   293"),De),X)for(const[j,U]of V1.entries()){const W=rn(K[U]),Q=83+j*54;a(wt,Yn(j+1),20,Q,18),a(Ae,kc[j],69,Q,19,174),P(W===1?Fe:De,246,Q-12,240,W,13),a(W?Fe:wt,W?Math.round(W*100)+"%":"WAIT",609,Q,18,101,"right")}else{M(8,41,640,320);for(let j=0;j<13;j++){const U=226-j*7,W=_*.32+j*.028;r(j===12?Ae:j%4?"#367784":k0,1.8,88,(Q,ne)=>{const D=ne%8<4?122:148;return[281+jt(W+d0*Q)*D,U+Re(W+d0*Q)*D*.51]}),x(j===12?Ae:De,281,U-17,51,27,0,d0)}a(De,"ROTOR",479,103,27),a(wt,"11 FINS",482,135,17),a(Ae,"Ø 458",482,167,19),v(De,[[399,146],[430,182],[476,182]],2),a(wt,"ISO    /    Z+",24,328,16)}}function T(_,X){if(S("TUTOR    /    "+(X?"PHẢN HỒI":"HÌNH HỌC"),X?Fe:De),X){const K=[[106,138],[316,138],[525,138]];v(wt,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let j=0;j<3;j++){const U=(_*.18+j/3)%1,W=106+Math.min(419,Math.max(0,Math.min(U*1088,1088-U*1088-125))),Q=138+Math.min(125,Math.max(0,Math.min(U*1088-419,1088-U*1088)));l(De,W,Q,7)}for(const[j,[U,W]]of K.entries())l(h0,U,W,58),l(Fe,U,W,55,3),a(Ae,["SENSE","COMPARE","ACT"][j],U,W+7,18,94,"center");a(Fe,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{y("#502c58","#c86254",39,312),l("#ffb467",336,188,120);const K=156+Re(2*_)*42;v("#d6765d",[[282,197],[405,K-23],[343,225]]),v("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),v("#733859",[[246,179],[303,146],[365,226]]),v("#fff1c1",[[243,191],[248,103],[299,187]]),v("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),v(Ae,[[301,221],[516,K-41],[419,K+57],[359,246]]),v("#eeb591",[[299,223],[518,K-42],[359,245]]),a(Ae,"HẠC GIẤY",20,319,23),a(Ae,"08 / 12",618,319,19,180,"right")}}function N(_,X){S("QUỸ ĐẠO   /   "+(X?"TRACKING":"FLIGHT"),Wt);for(let U=0;U<82;U++)f(U%3?wt:Ae,U*31.71%640,42+(U*227+_*(8+U%18))%309,2,2);const K=314+177*jt(_*.7),j=194+90*Re(_*.7);for(let U=0;U<4;U++)x(U===2?Fe:"#27576a",314,194,89+44*U,44+23*U,0,d0);l("#4676ae",314,194,50),l("#192548",333,199,41),l(De,314+133*jt(_),194+67*Re(_),12),X?(v(Fe,[[0,j],[640,j]],1),v(Fe,[[K,39],[K,350]],1),l(Ae,K,j,14,2),a(Fe,"X  "+m0(K),22,304,18),a(Fe,"Y  "+m0(j),22,328,18)):(c.save(),c.translate(K,j),c.rotate(Math.atan2(90*jt(.7*_),-177*Re(.7*_))),v(Wt,[[-12,-5],[-44,0],[-12,6]]),v(Ae,[[-23,-17],[28,0],[-23,17],[-10,0]]),l(h0,3,0,5),c.restore(),a(Ae,"01",20,79,25),P(Wt,65,63,116,.72+.12*Re(_),16))}function C(_,X,K){y("#174346","#111525",0,u),c.save(),c.translate(376,189),c.rotate(-.41),c.scale(1,.79);for(let U=0;U<24;U++){const W=_*.071+U*.123,Q=45+U*8;x(U%4?"#598987":"#dd985e",0,0,Q,Q,W,W+4.54),l(U%6?Fe:De,Q*jt(W),Q*Re(W),U%3?1:3)}c.restore(),S("HẺM / OS    4.7.1",Fe,K?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),c.drawImage(p,467,110,155,71);const j=["Dispatch","Power","Mesh","Cortex","Files"];for(let U=0;U<5;U++){const W=74+U*56;f("#0c1e28",21,W-18,36,31),U?U===4?v(De,[[27,W-10],[35,W-10],[38,W-7],[51,W-7],[51,W+6],[27,W+6]]):l(U===1?De:Fe,39,W-2,9,2):v(Fe,[[30,W-10],[38,W-4],[30,W+3]],2),a(Ae,j[U],39,W+27,12,74,"center")}if(f("#07151bf2",99,77,352,214),f("#284048",99,77,352,31),f(De,99,77,4,31),a(Ae,K?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),a(wt,"×",431,100,18),a(Ae,K?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",w),K){a(Fe,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let U=0;U<72;U++){const W=3+27*go(Re(U*43.7)*Re(U*.18));f(U<72*(_%7)/7?De:Fe,124+4*U,232-W,2.2,2*W)}}else a(Fe,"H-3    •    08 GPU",121,189,18),P(De,122,216,252,X,18),a(Ae,Math.round(100*X)+"%",422,233,17,44,"right"),a(wt,"CÀ PHÊ NET    /    MÁY 03",122,267,14);f(h0,0,330,640,34),a(wt,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),a(Fe,"GPU   "+Math.round(100*X)+"%",621,352,15,179,"right")}function G(_,X){S("TÂN PHÚ TRUNG",Fe,"H-3"),a(Ae,"LOOP  01",320,119,41,580,"center");for(let K=0;K<2;K++){const j=166+K*309,U=K?Wt:Fe,W=26+(K?11:3)*X+.32*Re(_*.51+K)*X;l("#253844",j,312,116,20),x(U,j,312,116,116,r1*.75,r1*(.75+W/50*1.5));for(let Q=0;Q<31;Q++){const ne=r1*(.75+Q*.05);v(wt,[[j+94*jt(ne),312+94*Re(ne)],[j+101*jt(ne),312+101*Re(ne)]],2)}a(Ae,W.toFixed(1)+"°",j,328,46,186,"center"),a(U,K?"RETURN":"FLOW",j,493,30,240,"center")}P(Fe,47,558,546,X,20),a(Ae,X>.01?"COOLANT   •   "+Math.round(100*X)+"%":"STANDBY",320,642,33,565,"center")}const $=i<0?null:Lr(e);function I(_,X){if(c.drawImage($,0,0),!X)return;const K=i%2?"#ffc044":"#85f1cd";f("#112627",20,209,345,129);for(let W=0;W<10;W++)P(K,31+W*30,231,23,X*10-W,40);a("#ffeac1",X===1?"DONE":Math.floor(X*100)+"%",30,328,31);const j=278-131*X,U=492+58*jt(_*1.9);f(K,390,j,208,2),l(K,U,j,6),l(K,U,j,13,2)}const V=[F,z,A,q,H,E,T,N];function Y(_=0,X={}){var j;const K=rn(X.rack??X.supply??1);if(i>=0){I(_,rn((j=X.fab)==null?void 0:j[V1[i]]));return}if(f(h0,0,0,m,u),d){M(0,0,m,u);const U=X.net,W=e.endsWith("meter"),Q=W?U==null?void 0:U.fiber:U==null?void 0:U.ready;if(S(W?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",Q?Fe:De,W?"TÂN   /   03":"VỆ TINH"),W){c.drawImage(p,475,51,138,63);const ne=(U==null?void 0:U.repair)||0;r(De,4,80,D=>[38+D*554,105+D*48+6*Re(D*40+_)+(D>.48&&ne<2?100:0)]),a(Ae,["LOS","BREAK  84m","TEST","LINK  OK"][ne],32,310,54,572)}else{for(let ne=0;ne<4;ne++)x(wt,164,194,36+ne*29,36+ne*29,0,d0);v(wt,[[39,194],[289,194]],2),v(wt,[[164,69],[164,319]],2);for(let ne=0;ne<7;ne++)l(ne?k0:Fe,40+(((U==null?void 0:U.pass)||0)*250+ne*38)%250,100+(ne*66+79)%183,ne?5:11);a(De,"MÂY  "+((U==null?void 0:U.number)||317),326,113,36),a(Ae,(U==null?void 0:U.path)||"Satellite",326,180,43),a(Fe,(U==null?void 0:U.status)||"TRACKING",326,226,22,289),a(wt,"AUTO  /  H-3",326,298,17),c.drawImage(p,481,258,138,63)}return}if(g?C(_,K,X.home):b?G(_,K):s%8===5?E(_,s>=8,X.fab||{}):s%8===3?q(_,s>=8,rn(X.night)):V[s%8](_,s>=8,K,rn(X.supply??K)),X.net&&(n||g)){const U=X.net;f(h0,m-227,u-31,227,31),a(U.ready?Fe:Wt,U.path.toUpperCase()+(U.ready?"   "+U.delay+" ms":"   LAN"),m-14,u-9,17,203,"right")}}return Y(),{canvas:h,update:Y,fullWidth:o}}const U0=new fe,wi=e=>e===2?1:e===1?2:4;function zc(e,t){if(e.width<=t)return e;const n=document.createElement("canvas");n.width=t,n.height=Math.max(1,Math.round(t*e.height/e.width));const d=n.getContext("2d");return d.imageSmoothingQuality="high",d.drawImage(e,0,0,n.width,n.height),e.width=e.height=0,n}function Pc(e,t){const n=new Map,d=[],g=[],b=[];let p,i,s,h=0,c,m,u,o;const k=(z,A)=>t.capture?1/0:z.coarse?A>736?2048:A>330?768:A>156?384:192:A>290?2048:A>125?768:A>50?384:192,w=(z,A,q)=>!z.tex||A>z.width&&q>z.width*.6&&(!z.model||z.tex.image.width<z.model.fullWidth);function f(z){var A,q;z.pending=null,z.tex&&(z.tex.dispose(),z.photo?(q=(A=z.tex.image).close)==null||q.call(A):z.tex.image.width=z.tex.image.height=0,h-=z.bytes,z.tex=z.model=null,z.slot.value=null)}function a(z,A,q,H=!1){z.tex=new Co(A),z.tex.anisotropy=4,z.width=q,z.slot.value=z.tex,z.photo=H,z.bytes=A.width*A.height*4,h+=z.bytes,z.updated=-1/0}async function l(z){if(typeof createImageBitmap=="function"){const q=await fetch(z);if(!q.ok)throw Error("Unavailable print");return createImageBitmap(await q.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const A=new Image;return A.decoding="async",A.src=z,await A.decode(),A}function v(z,A){var H;if(((H=z.pending)==null?void 0:H.width)>=A)return;const q={width:A};z.pending=q,l(yc(z.name,A)).then(E=>{var T;if(z.pending!==q){(T=E.close)==null||T.call(E);return}f(z),a(z,E,A,!0)}).catch(()=>{z.pending===q&&(z.pending=null,z.fallback=!0)})}function r(z,A){var E;const{name:q}=z;z.tex&&f(z),z.model=q.startsWith("nine-")?ar(q,A):Mc(q,A);const H=((E=z.model)==null?void 0:E.canvas)??zc(e(q,A),A);a(z,H,A)}function x(z,A){if(z.model&&(z.updated===-1/0||p<z.updated||A<14&&p-z.updated>(A<4?.083:.204))){const{home:q}=z;z.updated=p,z.model.update(p,{...s,home:q})!==!1&&(z.tex.needsUpdate=!0)}}function y(z,A,q){const H=A+(A==="club-screenOS"&&q?"@home":"");n.has(H)||n.set(H,{name:A,home:q,slot:{value:null},last:-1});const E=n.get(H),T=!t.capture&&typeof Image<"u"&&Image.prototype.decode&&xc.has(A);E.baked=T,E.coarse=T&&!yi.has(A),z.material.uniforms.print=E.slot;const N=z.geometry.parameters.width,C=new fe(0,0,1).applyQuaternion(z.quaternion);z.updateMatrix(),z.matrixAutoUpdate=!1,z.geometry.computeBoundingBox();const G=new vn().copy(z.geometry.boundingBox).applyMatrix4(z.matrix).expandByScalar(.01);d.push({mesh:z,entry:E,span:N,forward:C,position:z.position,box:G}),z.onBeforeRender=($,I,V)=>{if(U0.subVectors(V.position,z.position),V!==u&&U0.dot(C)<0)return;const Y=Math.max(.1,U0.length()),_=(V===u?o:null)??$.domElement.height,X=N*_*V.projectionMatrix.elements[5]/(2*Y),K=E,j=k(K,X);if(K.last=i,w(K,j,X)){if(K.baked&&!K.fallback){v(K,j);return}c?K.queued!==i?(K.queued=i,K.score=X,K.wanted=j,g.push(K)):X>K.score&&(K.score=X,K.wanted=j):r(K,j)}x(K,Y)}}function M(z,A,q){u=z,o=A;for(let H=0;H<d.length;H++){const{mesh:E,forward:T,position:N,box:C}=d[H];E.visible=U0.subVectors(z.position,N).dot(T)>=-.001&&!(q!=null&&q.hides(C))}}function P(z,A){if(b.length=0,!z)return;const q=c.domElement.height*A.projectionMatrix.elements[5]*.5,H=Math.sin(z.exit),E=Math.cos(z.exit),T=new Map;for(const{entry:N,span:C,forward:G,position:$}of d){U0.set(z.x-$.x,1.65-$.y,z.z-$.z);const I=U0.length();if(I>68||U0.dot(G)<-2.7||I>12&&H*U0.x+E*U0.z<I*.4-3.25)continue;const V=C*q/Math.max(1,I-1);if(V<(I<14?10:I<42?24:30))continue;const Y=T.get(N);Y?(Y.px=Math.max(V,Y.px),Y.dist=Math.min(I,Y.dist)):T.set(N,{e:N,px:V,dist:I})}for(const N of T.values()){const{e:C,px:G,dist:$}=N;C.berth=z,C.priority=G+($<14?180:0);const I=G<102?192:G<204?384:G<425?768:2048;N.width=Math.min(k(C,G),I),w(C,N.width,G)&&b.push(N)}b.sort((N,C)=>N.e.priority-C.e.priority)}function S(z,A,q,H,E){var C;if(i=z,p=A,s=q,u=null,c=t.capture?null:H,!c)return;const T=(C=t.body)==null?void 0:C.bike,N=T!=null&&T.sky&&(T.phase==="down"||T.phase==="dismount")?T.to:null;m!==N&&(m=N,P(N,E)),N&&T.phase==="dismount"&&(b.length=0)}function R(){var q;if(!g.length&&!b.length)return;g.length>1&&g.sort((H,E)=>E.score-H.score);const z=performance.now()+(t.tier===0?1.6:2.5);let A=0;for(let H=0;H<4;H++){let E,T;if(A<g.length)E=g[A++],T=E.wanted;else if(b.length){const N=b.pop();if(E=N.e,T=N.width,!w(E,T,N.px))continue;if(E.baked&&!E.fallback){v(E,T);continue}}else break;if(r(E,T),x(E,0),(q=c.initTexture)==null||q.call(c,E.tex),performance.now()>=z)break}g.length=0}function F(z=!1){if(z){g.length=b.length=0,m=c=null;for(const T of n.values())f(T),T.queued=-1;return}c&&R();const A=[14,32,60][t.tier]*1048576;if(h<=A)return;const q=i-wi(t.tier),H=T=>m&&T.berth===m?T.priority:0,E=[...n.values()].filter(T=>T.tex&&T.last<=q).sort((T,N)=>H(T)-H(N)||T.last-N.last);for(const T of E)if(f(T),h<=A)break}return{bind:y,begin:S,face:M,trim:F}}function Sc(e,t,n,d,g,b){const p=[[-1.145,[[-29.33,2.92,3],[-31.08,-.83,3],[-30.74,-.38,2],[-28.17,.46,1],[-30.47,-5.28,5],[-31.24,-8.37,4],[-31.67,-12.77,3],[-29.16,1.93,0],[-28.94,5.42,1]]],[-.53,[[155.32,221.1,1],[155.98,220.41,2],[159.52,216.92,5],[159.64,224.73,4],[158.97,225.15,3],[159.24,227.41,2],[159.12,232.54,3],[156.11,218.6,0],[157.53,221.68,0]]]],i=new e.ShaderMaterial({uniforms:{clock:d,sun:g,sunlight:b},side:e.DoubleSide,vertexShader:`attribute vec4 tint;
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
   }`});let s=31828;const h=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,{sin:c,cos:m,PI:u}=Math,o=[];for(const[k,w]of p){let x=function(P,S,R,F,z,A,q){const H=new e.Color(A),E=F*(q?.209:.357),T=c(R),N=m(R),C=f.length/3;for(let G=0;G<6;G++){const $=G/5,I=Math.pow($,.77),V=E*(.019+c(u*I)**.67),Y=q?.009*c($*u):Math.sin(I*u*.55)*F*z;for(let _=-1;_<=1;_++){const X=k+.004+Y+Math.abs(_)*.147*V-.081*F*$*$,K=F*($-.063*_*_);f.push(P+T*K+V*_*N,X,S+N*K-V*_*T);const j=.24+.76*I;if(a.push(H.r*j,H.g*j,H.b*j,r),l.push(_,I),_>-1&&G){const U=C+3*G+_+1;v.push(U-4,U-1,U,U-4,U,U-3)}}}};const f=[],a=[],l=[],v=[];let r=0;for(const[P,S,R]of w){r=h()*18;for(let F=0;F<R;F++){const z=F*2.4,A=.174*Math.sqrt(F),q=P+c(z)*A,H=S+m(z)*A;for(let E=0;E<7;E++){const T=.079+h()*.086;x(q,H,2.4*E+r+.24*h(),T,.21+.63*h(),[7574579,5733172,5794597,3296295,9547089][Math.floor(5*h())],!1)}}for(let F=0;F<8;F++)x(P+(h()-.5)*1.69,S+(h()-.5)*1.74,h()*u*2,.061+.093*h(),0,F%3?9987121:13928759,!0)}const y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(f,3)),y.setAttribute("tint",new e.Float32BufferAttribute(a,4)),y.setAttribute("uv",new e.Float32BufferAttribute(l,2)),y.setIndex(v),y.computeVertexNormals(),y.computeBoundingSphere(),y.boundingSphere.radius+=.24;const M=new e.Mesh(y,i);M.name="Lục bình",t.add(M),o.push(M)}return k=>{for(const w of o){const f=w.geometry.boundingSphere;w.visible=k.position.distanceToSquared(f.center)<(f.radius+35)**2}}}const P1=`
float rainClock(vec2 cell,float t,out float rate){
 float seed=hash21(cell);
 rate=1.26+.91*seed;
 return 13.*seed+t*rate;
}
vec2 rainSite(vec2 cell,float hit){
 vec2 seed=vec2(hash21(cell+hit),hash21(cell-5.7-hit));
 return .5+(seed-.5)*.49;
}
`,Ac=`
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
`;function jc(e){const t=[];function n(d,g,b,p,i,s){const h=d%2?2.7:2.3;for(let c=Math.floor(p*h);c<Math.ceil(i*h);c++)for(let m=Math.floor(g*h);m<Math.ceil(b*h);m++){const u=(m+.5)/h,o=(c+.5)/h;u<g||u>=b||o<p||o>=i||s!=null&&s(u,o)||t.push(m,c,d)}}return e?(n(0,-34.1,-25.8,-7.2,19.45,(d,g)=>d>-28.21&&g>4.95&&g<14.28),n(1,-28.21,-25.8,4.95,14.28),n(1,-25.8,-21.16,4.9,14.28)):(n(2,154.5,160.46,212.74,235.32),n(3,139.32,154.5,213.85,231.25)),new Int16Array(t)}function Tc(e,t,n,d){const g=n(t,"in vec3 glint;in float strength,trail;out vec4 col;void main(){col=vec4(glint,strength*4.*trail*(1.-trail));}",d+P1+y1+Ac,{depthTest:!0,transparent:!0,blending:Lo});function b(s){const h=new io,c=jc(s);h.setAttribute("position",new Ke([0,1,0,1,1,0,0,2,0,1,2,0,0,0,0,1,0,0],3)),h.setAttribute("impact",new b0(c,3)),h.instanceCount=c.length/3,h.boundingSphere=new mn(s?new fe(-28,6,6):new fe(150,6,224),20);const m=new Pa(h,g);return m.name=s?"Cát Lái · rain":"Biên Hòa · rain",m.renderOrder=3,e.add(m),m}const p=b(!0),i=b(!1);return()=>{const{x:s,z:h}=t.eye.value,c=t.rain.value>.002;p.visible=c&&s<-5&&s>-50&&h>-25&&h<38,i.visible=c&&s>121&&s<179&&h>194&&h<254}}const Ic=new vn(new fe(-55.064,-1.151,-80),new fe(-25,-1.144,80)),Lc=new vn(new fe(154.5,-.531,203.5),new fe(164.5,-.529,240.5));function Fc(e,t){const{x:n,y:d,z:g}=e.position;return d>10||d<=-.52?null:n<-17.2&&n>-40&&g>-19&&g<15.2&&t.intersectsBox(Ic)?-1.145:n>135&&n<155&&g>211&&g<233&&t.intersectsBox(Lc)?-.53:null}const qc=new vn(new fe(-28.23,-.012,4.64),new fe(-25.4,.016,14.41)),Rc=new vn(new fe(-25.6,-.012,-19),new fe(-13,.016,21)),Nc=new vn(new fe(135,-.012,207),new fe(154.52,.016,238));function Dc(e,t){return t===null?!1:t<-1?e.intersectsBox(qc)||e.intersectsBox(Rc):e.intersectsBox(Nc)}function Bc(e,t,n){return Math.min([.19,.235,.28][n],Math.sqrt([48e3,96e3,147456][n]/(e*t)))}function Vc(e,t,n,d){const g=new io;g.setAttribute("position",new Ke([0,0,0,1,0,0],3));const b=n(t,`
  in vec3 glint;in float strength,tip;out vec4 col;
  void main(){col=vec4(glint,strength*4.*tip*(1.-tip));}
 `,d+`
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
  }`,{depthTest:!0,transparent:!0,blending:Lo}),p=new Pa(g,b);return p.name="Skyway · rain",p.frustumCulled=!1,p.renderOrder=3,e.add(p),()=>(p.visible=t.rain.value>.002&&t.eye.value.y>15,p.visible&&(g.instanceCount=t.quality.value>1.5?8192:t.quality.value>.5?5376:3072),p.visible)}function Cc(e,t,n,d,g){const b=new Dt;b.name="Street rain and bathroom plumbing",e.add(b);function p(k,w){const f=[];for(let v=0;v<k;v++){let r,x,y=d();if(w){let M=d()*6.2832,P=Math.sqrt(d())*.119;r=P*Math.cos(M),x=P*Math.sin(M)}else v%3===0?(r=3+d()*27,x=-24.07-d()*16):(r=15.45+d()*3.52,x=-14.89+d()*29.73);f.push(r,y,x,r,y,x)}if(!w)for(const v of s2)for(let r=0;r<184;r++){const x=r<108?0:1,y=-(r+.5)/184;f.push(x,y,v,x,y,v)}const a=new Mt;a.setAttribute("position",new Ke(f,3));const l=new Pa(a,n(t,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",g+P1+`uniform float rain,shower;
   uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float seed=fract(43.329*position.x+15.274*position.z);
    vec3 p;glint=vec3(.61,.8,1.);
    ${w?`// Downward nozzle velocity, ballistic flight to the shower floor.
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
      const float H=${us}-.035;
      const float V=.88;
      float fall=2.*H/(V+sqrt(V*V+19.62*H));
      if(position.x<.5){
       float age=max(0.,fract(id*.618+time/fall)*fall-.013*tip);
       float u=age/fall;
       p=vec3(mix(${i2},${ds},u),${us}-age*(V+4.905*age),position.z);
       p.xz+=radial*q*(.036+.055*u*u)*(.5+.5*flow);
       strength=(.23+.33*q)*flow;
      }else{
       float vy=.35+1.48*q,period=2.*vy/9.81;
       float age=max(0.,fract(id*.382+time/period)*period-.007*tip);
       vec2 hit=vec2(${ds},position.z)+radial*(.033+age*(.26+.64*fract(7.83*id)));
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
   }`,{depthTest:!0,transparent:!0,blending:Lo}));return l.frustumCulled=!1,l.renderOrder=3,b.add(l),l}const i=p(7100,!1),s=p(1220,!0),h=new Mt,c=[];for(let k=0;k<72;k++)c.push(d(),d(),d());h.setAttribute("position",new Ke(c,3));const m=new oi(h,n(t,`in float alpha;in vec3 tint;out vec4 col;void main(){
   vec2 p=gl_PointCoord-.5;
   float r=dot(p,p);
   col=vec4(tint,alpha*(1.-smoothstep(.0,.245,r)));
  }`,`uniform float time,night,rain;out float alpha;out vec3 tint;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   float pulse=.5+.5*sin(5.2*h-3.2*time);
   vec3 pos=vec3(${i1.join(",")})+vec3(.149*cos(a)*position.x+h*h*(.16+.155*rain),
     .033+h*(.86+.14*pulse),.14*sin(a)*position.x+.065*sin(time*2.+a+h*3.2)+h*.109*cos(time*2.3+h));
   tint=mix(vec3(.88,.82,.71),vec3(1.,.54,.32),night);
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.066*(.69+.7*pulse)*(1.-h)*smoothstep(0.,.1,h)*smoothstep(.15,.77,gl_Position.w);
   alpha*=1.-smoothstep(4.,9.,gl_Position.w);
  }`,{depthTest:!0,transparent:!0,blending:Lo}));m.frustumCulled=!1,m.renderOrder=3,b.add(m);const u=Tc(b,t,n,g),o=Vc(b,t,n,g);return{group:b,update(){u();const k=o();i.visible=t.rain.value>.002&&!k,s.visible=t.shower.value>.01}}}function Ec(e=[]){const t=new _e,n=new fe,d=new fe,g=new fe,b=new fe,p={metres:6,halfSpan:0,strength:0,subject:null};let i=null,s,h=6,c=0,m=null,u=0,o=0,k=0,w=0;function f(a,l,v,r){const{mesh:x,rig:y}=a;if(!x.visible||a.low)return;const M=x.position;if((M.x-l.position.x)**2+(M.z-l.position.z)**2>12.25)return;x.updateWorldMatrix(!0,!1),t.multiplyMatrices(x.matrixWorld,y[2]).premultiply(l.matrixWorldInverse),d.set(-.031,.103,-.0899).applyMatrix4(t),g.set(.031,.103,-.0899).applyMatrix4(t),n.addVectors(d,g).multiplyScalar(.5);const S=-n.z;if(S<.26||S>(v?3.45:1.9))return;const R=t.elements;if(n.x*R[8]+n.y*R[9]+n.z*R[10]<.06*S)return;const F=l.projectionMatrix.elements,z=n.x*F[0]/S,A=n.y*F[5]/S,q=Math.hypot(z,A);if(v?Math.abs(z)>.84||Math.abs(A)>.82:q>r)return;const H=q+.07*S-(a===m?.11:0)-(v?2:0);if(H>=s)return;b.copy(d).lerp(g,.5).applyMatrix4(l.matrixWorld);const E=l.position;for(const T of e){const N=T.acrossX?"z":"x",C=T.acrossX?"x":"z",G=(T.plane-E[N])/(b[N]-E[N]);if(!(G>0&&G<1))continue;const $=E[C]+G*(b[C]-E[C]),I=E.y+G*(b.y-E.y);if($>T.lo&&$<T.hi&&I>T.bottom&&I<T.top)return}s=H,i=a,h=S,c=.5*Math.abs(d.z-g.z)+.013}return function(l,v,r,x,y,M,P){var R;if(i=null,s=1/0,P){const F=(x==null?void 0:x.talking)??-1,z=((x==null?void 0:x.speed)??0)<.3;if(F>0&&v[F]&&f(v[F],l,!0,.4),z&&!i){for(let A=1;A<v.length;A++){const q=v[A];f(q,l,!1,m===q?.39:.3)}for(const A of r)A.actor&&f(A.actor,l,!!A.talking,m===A.actor?.39:.3)}}if((M||p.strength<.12)&&(w=0),i){if(m!==i&&!M&&p.strength>=.12){const F=Math.abs(1/p.metres-1/h);u=1/p.metres,o=p.halfSpan,w=F<.025?0:.14+.12*Math.min(1,F/.72),k=0}if(w&&(k+=y)<w){const F=k/w,z=F*F*F*(10+F*(6*F-15));p.metres=1/(u+(1/h-u)*z),p.halfSpan=o+(c-o)*z}else w=0,p.metres=h,p.halfSpan=c}const S=i?1:0;return!P||M?p.strength=S:p.strength+=(S-p.strength)*-Math.expm1(-y*(i?7:17)),p.strength<.002&&!i&&(p.strength=0),(i||p.strength===0)&&(m=i),p.subject=((R=i==null?void 0:i.mesh)==null?void 0:R.name)??null,p}}function Uc(e,t,n,d=.024){const g=.5*d*e;return g*g*t/(2*d*n*Math.max(.05,t-g))}const Ms=`// Distances in metres. Blur radius is positive behind both eyes, negative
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
`,Oc={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1],enamel:[12,"19504f",.22],opal:[10,"a77541",.1,2],pilot:[10,"238575",0,2]};function Hc(){const e=new R1;e.moveTo(0,66).lineTo(19,80).lineTo(32,80).lineTo(32,13).lineTo(47,13).lineTo(47,0).lineTo(0,0).lineTo(0,13).lineTo(16,13).lineTo(16,60).lineTo(0,50).closePath();const t=new R1;t.moveTo(56,55).bezierCurveTo(57,91,112,89,112,57).bezierCurveTo(112,39,92,31,76,14).lineTo(112,14).lineTo(112,0).lineTo(56,0).lineTo(56,13).bezierCurveTo(77,36,96,44,96,57).bezierCurveTo(96,71,73,72,71,55).closePath();const n=new R1;n.moveTo(125,0).lineTo(125,80).lineTo(153,80).bezierCurveTo(184,80,190,53,171,42).bezierCurveTo(194,33,185,0,155,0).closePath();for(const d of[14,48]){const g=new hr;g.moveTo(141,d).lineTo(155,d).bezierCurveTo(170,d,170,d+18,155,d+18).lineTo(141,d+18).closePath(),n.holes.push(g)}return[e,t,n]}function Gc(e,t){const n=[],d=[];let g=0,b=0,p=0;const{w:i,h:s,finish:h,kind:c}=e,m=i/2,u=c==="roller",o=c==="frosted",k=c==="panel",w=c==="bamboo",f=e.axis==="x"?-Math.PI/2:0;function a(z,A,q,H,E){z.translate(q,H,E).rotateY(f).translate(e.x,e.y,e.z);const T=.92+.13*(.5+.5*Math.sin(1.82*g));n.push({g:z,o:{},mat:Oc[A],gain:T}),g+=z.attributes.position.count}function l(z,A,q,H,E,T,N,C=0){const G=new zt(E,T,N);C&&G.rotateX(C),a(G,z,A,q,H)}function v(z,A,q,H,E,T,N="n",C=8){const G=new ot(E,E,T,C);N==="n"&&G.rotateX(Math.PI/2),N==="u"&&G.rotateZ(Math.PI/2),a(G,z,A,q,H)}function r(z){p=z,b=g}function x(){d.push({leaf:p,first:3*b,last:3*g})}l(u?"dark":"metal",0,s-.036,0,i+.065,.078,u?.198:.118);for(const z of[-1,1]){const A=z*(m+.008);l("dark",A,s*.5,0,.031,s,.081),l(o?"silver":w?"wood":h,A,s*.5,0,.023,s,.097),l("dark",0,s-.08,z*.037,i,.015,.022),u&&l("metal",A,s-.126,0,.062,.21,.163)}if(u){r(0);const z=Math.ceil((s-.101)/.097),A=(s-.101)/z;for(let q=0;q<z;q++){const H=.095+A*(q+.5);l(q===4||q===5?"cream":q===6?"rust":h,0,H,0,i-.018,A+.001,.034,.082),l(q%9===7?"rust":"metal",0,H-A*.406,0,i-.025,.014,.052);for(const T of[-1,1])if(q%4===1&&v("dark",T*(m-.043),H,0,.008,.048,"n",6),q>z-6&&q<z-2)for(let N=1;N<14;N++)l("dark",T*m*(N-.083)/14,H,0,m/18,.021,.041)}l("metal",0,.071,0,i-.012,.087,.084),l("rubber",0,.019,0,i-.022,.031,.042),v("brass",0,.073,0,.034,.108,"n",12);for(const q of[-1,1]){for(const H of[-.36,.36]){for(const E of[-1,1])v("rust",H+.09*E,.079,.059*q,.013,.048);v("silver",H,.079,.083*q,.014,.202,"u")}l("rubber",0,.073,q*.055,.022,.004,.007)}x()}else for(const z of w?[1]:[-1,1]){r(z);const A=w?i-.019:m-.013,q=w?0:z*(m*.5+.002),H=o?z*.038:0,E=o?"silver":w?"wood":c==="gate"?"dark":h;if(c==="gate"){for(let N=1;N<=13;N++){const C=q+A*(N/14-.5);l(N%4?"metal":"rust",C,s*.5,0,.024,s-.131,.025),l("ochre",C,s-.237,0,.032,.163,.036)}for(const N of[.22,.9,1.12,s-.33])l(h,q,N,0,A,.06,.051);l("metal",q,1,0,A,.165,.029);for(let N=0;N<10;N++)l(N%2?"dark":"ochre",q+A*((N+.5)/10-.5),1,0,A*.097,.154,.036)}else if(o){l("frosted",q,s*.5,H,A-.05,s-.099,.017);for(let N=1;N<=12;N++)l("frosted",q+A*(N/13-.5),s*.5,H,.009,s-.103,.024);for(let N=0;N<3;N++)l("cream",q,1.31+.043*N,H,A-.028,.018,.027)}else if(w){l("wood",q,s/2,0,A-.022,s-.045,.019);const N=A/19;for(let C=0;C<19;C++){const G=q+N*(C-9);l("wood",G,.567,0,N-.003,1.03,.031),l("wood",G,1.681,0,.023,s-1.18,.034),C%2===1&&l("mint",G,1.54,0,.032,.195,.037)}for(const C of[.157,.902,1.094,1.492,1.586,2.08])l("wood",q,C,0,A,.047,.044);for(let C=0;C<15;C++)l("wood",q,1.198+C*.069,0,A-.045,.046,.03,.397);if(e.id==="flat"){for(const V of[-1,1])l("dark",V*.129,1.628,.029,.032,.114,.014),l("brass",V*.737,1.657,.026,.01,1.111,.012),l("brass",V*.737,.568,.019,.01,.943,.01);l("brass",0,1.628,.04,.331,.164,.01),l("enamel",0,1.628,.046,.321,.154,.004);for(const V of[-1,1])l("brass",0,1.628+V*.064,.049,.289,.0028,.002),l("brass",V*.145,1.628,.049,.0028,.13,.002),v("brass",V*.127,1.628,.05,.006,.005,"n",12),l("dark",V*.127,1.628,.0529,.007,.0014,.001);const C=Hc(),G=new ur(C,{depth:3,bevelThickness:.9,bevelSize:1.2,bevelSegments:1,curveSegments:5});a(G.scale(.001,.001,.001),"brass",-.092,1.588,.048);const $=new dr(C,5);a($.scale(.001,.001,.001),"opal",-.092,1.588,.052);const I=m-.165;l("brass",I,1.31,.034,.131,.199,.025),l("dark",I,1.31,.05,.121,.189,.009),l("pilot",I,1.365,.055,.069,.006,.002);for(const V of[.018,.026,.034])a(new q0(V,.0016,4,16,Math.PI*1.36).rotateZ(-.56),"silver",I,1.295,.056);v("pilot",I,1.295,.056,.006,.002,"n",12)}}else{l(k?"wood":h,q,s/2,0,A-.025,s-.056,.039);for(const N of[-1,1]){const C=N*.026,G=k?"wood":"metal";l(h,q,.588,C,A-.106,.914,.021),l(h,q,(s+1.059)/2,C,A-.106,s-1.25,.02);for(const $ of[.135,1.041,s-.112])l(G,q,$,N*.038,A-.069,.032,.018);k||l("cream",q,1.197,N*.038,A-.056,.067,.012),l("dark",q,s-.526,N*.04,A*.71,.548,.014);for(let $=0;$<8;$++)l($===6&&!k?"rust":h,q,s-.743+$*.064,N*.056,A*.697,.045,.021,.423*N);for(let $=0;$<3;$++)l("metal",q+($-1)*A*.24,.616,N*.036,.015,.707,.013);for(const $ of[-1,1])for(const I of[.18,.993,s-.155])v("brass",q+$*(A*.5-.091),I,N*.038,.008,.011,"n",6)}}for(const N of[-1,1])l(E,q+N*(A/2-.021),s/2,H,.042,s-.025,o?.03:.075),l(E,q,N<0?.061:s-.049,H,A,.076,o?.036:.076);const T=o?q-A*.5+.061:ja(e,z,0);if(!o||z===-1)for(const N of[-1,1]){const C=o?"silver":"brass";l("dark",T,1.036,H+N*.04,.059,.372,.016);for(const G of[.9,1.175])v(C,T,G,H+N*.065,.016,.052);v(C,T,Bn.height,H+N*Bn.depth,Bn.radius,Bn.length,"v",10),o||v("brass",T,.805,N*.044,.022,.019,"n",12)}x()}const[[,y]]=Z0({parts:n}),M=y.attributes.position,P=M.array.slice();M.setUsage(It),y.boundingSphere=new mn(new fe(e.x,e.y+s/2,e.z),Math.hypot(i*(w?1.53:1.04),s*.55));const S=new Ve(y,t);S.name="Door • "+e.name;let R=-1;function F(z){if(z===R)return!1;R=z;const A=u?1:e.axis==="x"?2:0;for(const{leaf:q,first:H,last:E}of d){const T=ia(e,q,z);for(let N=H+A;N<E;N+=3)M.array[N]=u?Math.min(P[N]+T,e.y+s-.024):P[N]+T}return M.clearUpdateRanges(),M.addUpdateRange(d[0].first,M.array.length-d[0].first),M.needsUpdate=!0,z===0||z===1}return F(1),{mesh:S,move:F}}function _c(e,t){const n=In.map(g=>Gc(g,t)),d=new Dt;d.name="Shutters and gates";for(const{mesh:g}of n)d.add(g);return e.add(d),function(b){var i;let p=!1;for(let s=0;s<n.length;s++)n[s].move(((i=b==null?void 0:b.list[s])==null?void 0:i.f)??1)&&(p=!0);return p}}function Wc(e,t){const n=new io().copy(new dn(.315,.315));let d=[];for(let p of[-1,1])for(let i=0;i<5;i++)d.push(21.43+i*1.11,2.524,-10+p*2.693);n.setAttribute("centre",new b0(new Float32Array(d),3)),n.instanceCount=10;const g=new Ve(n,new kt({uniforms:t,side:F0,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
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
  gl_FragColor=vec4(x,1.);}`}));g.frustumCulled=!1,e.add(g);const b=new I1(new ot(.092,.092,2.39,20),new kt({uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let p=0;p<2;p++)b.setMatrixAt(p,new _e().makeTranslation(26.84,1.705,-10+(p?-.677:.677)));e.add(b)}const $c={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function Xc(e,t){const n=[],d=[],g=Math.PI;let b=0;function p(r,x){x.translate(hs,0,0),n.push({g:x,o:{},mat:$c[r],gain:.932+.061*Math.cos(b)}),b+=x.attributes.position.count}function i(r,x,y,M,P,S,R,F=0,z=0,A=0){const q=new zt(P,S,R);(F||z||A)&&q.applyMatrix4(new _e().makeRotationFromEuler(new Xt(F,z,A))),p(r,q.translate(x,y,M))}function s(r,x,y,M,P=7){const S=new fe(...y).sub(new fe(...x)),R=new ot(M,M,S.length(),P);R.applyQuaternion(new Yt().setFromUnitVectors(new fe(0,1,0),S.normalize())),p(r,R.translate(...x.map((F,z)=>(F+y[z])*.5)))}function h(r,x,y,M,P,S,R=!1){const F=new q0(P,S,4,16);R&&F.rotateY(g/2),p(r,F.translate(x,y,M))}i("black",0,1.043,0,2.042,.276,8.379),i("blue",0,1.189,0,2.264,.143,8.611),i("cream",0,1.255,0,2.299,.053,8.61),i("black",0,.712,0,1.652,.592,2.419),i("oxblood",0,2.172,-1.597,1.686,1.831,5.105),i("cream",0,2.056,-1.615,1.714,.202,5.115),i("metal",0,3.106,-1.611,1.771,.109,5.236),i("black",0,3.181,-.311,.55,.116,.511),s("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),s("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const r of[-3.282,-1.956]){s("black",[0,3.132,r],[0,3.199,r],.571,16);for(let x=-6;x<=6;x++)i("metal",x*.079,3.205,r,.029,.042,2*Math.sqrt(.296-(x*.079)**2))}i("red",0,2.421,2.143,2.107,2.309,2.361),i("metal",0,3.604,2.166,2.236,.116,2.688),i("cream",0,2.05,2.141,2.144,.217,2.395),i("red",0,1.854,3.735,2.005,1.151,.923),i("cream",0,2.384,3.756,2.026,.093,.936),i("red",0,3.629,3.401,2.281,.061,.404,-.116),i("black",0,2.995,3.355,1.914,.881,.08);for(const r of[-1,1]){i("glass",r*.473,2.997,3.401,.864,.789,.025),i("black",r*1.075,2.994,2.437,.067,.908,1.363),i("glass",r*1.118,2.995,2.437,.033,.804,1.261),i("silver",r*1.136,2.987,2.477,.026,.828,.047),i("metal",r*1.084,2.417,1.384,.094,1.989,.638),i("blue",r*1.147,2.418,1.384,.037,1.947,.574),i("glass",r*1.172,2.965,1.384,.023,.819,.453),s("silver",[r*1.178,2.163,1.538],[r*1.178,2.163,1.296],.019),s("black",[r*.799,2.574,3.432],[r*.32,3.124,3.432],.016),s("metal",[r*.194,2.971,3.434],[r*.548,3.349,3.434],.017),s("cream",[r*.805,3.636,2.69],[r*.805,3.712,2.69],.061),s("brass",[r*.805,3.736,2.526],[r*.805,3.736,2.996],.052),s("black",[r*.805,3.736,2.996],[r*.805,3.736,3.081],.093),i("cream",r*.471,1.859,4.209,1.043,.172,.029,0,0,r*.376),i("cream",1.013*r,2.045,3.755,.035,.212,.913);const x=.692*r;s("black",[x,2.146,4.18],[x,2.146,4.288],.138,12),h("silver",x,2.146,4.296,.132,.021),s("lamp",[x,2.146,4.284],[x,2.146,4.303],.113,12),s("black",[x,1.658,4.212],[x,1.658,4.271],.068,10),s("marker",[x,1.658,4.261],[x,1.658,4.274],.049,10),s("marker",[x,2.774,-4.219],[x,2.774,-4.134],.084,10);for(let M=0;M<5;M++){const P=.457-M*.998;i("metal",r*.864,2.588,P,.046,.764,.904),i("black",r*.897,2.588,P,.022,.671,.824),i("red",r*.866,1.632,P,.056,.537,.906);for(let S=0;S<7;S++)i(S===1?"rust":"blue",r*.921,2.319+.091*S,P,.064,.035,.785,0,0,.28*r);i("silver",r*.899,1.823,P,.023,.031,.21)}for(let M=0;M<7;M++){const P=.823-.802*M;s("metal",[1.095*r,1.263,P],[1.095*r,2.105,P],.019),s("rust",[1.095*r,1.27,P],[1.095*r,1.407,P],.047)}s("yellow",[r*1.095,2.105,-4.067],[r*1.095,2.105,.839],.026);for(let M=0;M<4;M++)i("silver",r*1.134,.518+M*.201,1.396,.127,.047,.534);s("yellow",[r*1.185,1.154,1.829],[r*1.185,2.396,1.829],.022),s("rust",[r*.89,.671,-1.051],[r*.89,.671,1.05],.155,10),i("red",0,.856,r*4.206,2.164,.589,.174),i("black",0,.529,r*4.259,1.917,.182,.099),i("black",0,.785,r*4.484,.324,.35,.453),i("rust",0,.782,r*4.669,.42,.29,.129);for(let M=-4;M<=4;M++)i(M%2?"yellow":"black",M*.226,.661,r*4.311,.222,.19,.037,0,0,-.482);for(const M of[-1,1])s("black",[M*.698,.965,r*4.27],[M*.698,.965,r*4.511],.088),s("metal",[M*.698,.965,r*4.506],[M*.698,.965,r*4.57],.15,10),s("rubber",[M*.392,.939,r*4.26],[M*.346,.536,r*4.497],.027),s("brass",[M*.346,.526,r*4.497],[M*.386,.484,r*4.468],.038);const y=r*2.537;i("metal",0,.8,y,1.673,.248,2.286);for(const M of[-1,1]){i("metal",M*.94,.621,y,.145,.232,1.751);for(let P=0;P<4;P++)i("rust",M*.951,.711+P*.063,y,.174,.037,.726-P*.097);i("metal",M*.929,.848,y,.212,.097,.434)}}i("black",0,2.108,4.242,.778,.323,.061);for(const r of[-1,1]){const x=r*.139;for(const y of[1.99,2.225])i("cream",x,y,4.282,.18,.033,.026);i("cream",x+.085,2.107,4.283,.032,.238,.024),r<0?i("cream",x-.085,2.107,4.283,.032,.238,.024):i("cream",x,2.107,4.283,.181,.028,.022)}const c=.397,m=.219+c;for(const r of[-3.319,-1.755,1.755,3.319]){const x=b*3;s("black",[-.718,m,r],[.718,m,r],.087,8);for(const y of[-1,1]){s("black",[.465*y,m,r],[.654*y,m,r],c,16),h("silver",y*.604,m,r,.368,.032,!0),s("rust",[.652*y,m,r],[.745*y,m,r],.148,9);for(let M=0;M<8;M++){const P=M*g/4;s("metal",[y*.691,m+.134*Math.sin(P),r+.134*Math.cos(P)],[y*.691,m+.344*Math.sin(P),r+.344*Math.cos(P)],.033,5)}i("yellow",.716*y,m+.276,r,.022,.094,.062)}d.push({first:x,last:b*3,z:r})}const[[,u]]=Z0({parts:n}),o=u.attributes.position,k=u.attributes.normal,w=o.array.slice(),f=k.array.slice();o.setUsage(It),k.setUsage(It),u.boundingSphere=new mn(new fe(hs,1.92,0),5.38);const a=new Ve(u,t);a.name="Hẻm Tàu • 03",e.add(a);let l=NaN;function v(r,x){const{z:y}=r2(r);if(l===y)return;const M=(y+33.81)/c,P=Math.cos(M),S=Math.sin(M);for(let R=2;R<d[0].first;R+=3)o.array[R]=w[R]+y;for(const R of d)for(let F=R.first+1;F<R.last;F+=3){const z=w[F]-m,A=w[F+1]-R.z;o.array[F]=m+P*z-S*A,o.array[F+1]=y+R.z+P*A+S*z,k.array[F]=P*f[F]-S*f[F+1],k.array[F+1]=P*f[F+1]+S*f[F]}k.clearUpdateRanges(),k.addUpdateRange(d[0].first,k.array.length-d[0].first),o.needsUpdate=k.needsUpdate=!0,u.boundingSphere.center.z=y,l=y}return v(0),v}function Yc(e,t){const n=new Dt;n.name="M1 • suburban express",e.add(n),n.position.z=li;let d;function g(){const b=[];function p(c,m,u,o,k){b.push({g:m.translate(u,o,k),mat:I0[c],gain:.98,o:{}})}const i=(c,m,u,o,k,w,f)=>p(c,new zt(k,w,f),m,u,o),s=(c,m,u,o,k,w=.025)=>p(c,new ot(w,w,k,8),m,u,o),h=c=>{const[[,m]]=Z0({parts:b}),u=m.attributes.params;for(let k=0;k<u.count;k++)u.setX(k,-3);const o=new Ve(m,t);return o.name=c,n.add(o),b.length=0,o};i("rubber",0,-.084,0,15.55,.15,2.95),i("cream",0,2.713,0,15.56,.139,2.96),i("bluePaint",0,2.917,0,14.72,.31,2.55);for(const c of[-1,1]){i("midnight",c*7.705,1.33,0,.125,2.69,2.91),i("black",c*7.705,-.294,0,.107,.473,2.84),i("ivory",c*7.79,1.26,0,.049,2.46,2.42),i("midnight",c*7.83,1.6,0,.04,1.19,2.25),i("led",c*7.866,.52,.825,.015,.158,.364),i("alarm",c*7.866,.52,-.825,.015,.123,.264),i("led",0,2.605,c*.897,14.83,.046,.132),i("metal",0,2.413,c*.728,14.77,.051,.048);for(let m=-9;m<=9;m++){const u=m*.741;s("black",u,2.307,c*.728,.219,.012),p("mustard",new q0(.089,.015,6,14),u,2.091,c*.728)}for(const m of[-1,1]){const u=m*1.441;i("ivory",c*4.382,.444,u,6.654,.896,.087),i("bluePaint",c*4.382,.598,u-.061*m,6.647,.247,.069),i("yellow",c*4.382,.824,u-.061*m,6.647,.032,.067),i("bluePaint",c*4.382,.598,u+.061*m,6.647,.247,.069),i("ivory",c*4.382,2.375,u,6.654,.624,.087),i("midnight",c*4.377,2.144,u,6.639,.178,.109);for(let o=0;o<4;o++){const k=c*(1.17+o*2.132);i("midnight",k,1.494,u,.233,1.258,.113),i("metal",k,1.487,u,.073,1.256,.126)}i("bluePaint",c*4.33,.49,m*1.092,5.85,.144,.505),i("bluePaint",c*4.33,.72,m*1.322,5.85,.463,.113);for(let o=0;o<9;o++)i("black",c*(1.731+.647*o),.57,m*1.092,.016,.011,.504);for(const o of[1.169,3.445,6.912])s("metal",c*o,1.364,m*.796,2.628);for(const o of[5.14,6.38])p("black",new ot(.372,.372,.138,20).rotateX(Math.PI/2),c*o,-.478,m*.72)}}i("midnight",0,1.31,1.44,2.135,2.631,.091),i("midnight",0,2.45,-1.44,2.19,.413,.094),i("led",0,2.414,-1.38,1.18,.055,.013),i("led",0,2.414,-1.5,1.18,.055,.013),h("M1 · body"),d=[-1,1].map(c=>{i("metal",0,.361,0,1.044,.722,.062),i("bluePaint",0,.481,0,1.044,.19,.073),i("metal",0,2.14,0,1.044,.222,.062);for(const m of[-1,1])i("metal",m*.478,1.416,0,.087,1.502,.069),i("rubber",m*.438,1.397,0,.031,1.346,.074),i("mustard",m*.505,1.073,0,.03,2.052,.076);return i("rubber",0,2.01,0,.856,.051,.073),i("rubber",0,.734,0,.856,.046,.073),h("M1 · sliding door "+c)})}return(b,p)=>{if(n.visible=!!b||p.z>180,!n.visible)return;d||g(),n.position.x=(b==null?void 0:b.x)??fi(p).x;const i=.529+.989*((b==null?void 0:b.open)??0);d[0].position.set(-i,0,-1.33),d[1].position.set(i,0,-1.33)}}const Zc={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},Po=.646,la=.636,Fn=(...e)=>new fe(...e),_0=(e,t,n)=>{const d=Math.min(1,Math.max(0,(n-e)/(t-e)));return d*d*(3-2*d)};function Kc(){const e=[],t=[];let n=0;function d(m,u,o,k,w){m.translate(o,k,w),e.push({g:m,mat:Zc[u],gain:1,o:{}}),n+=m.attributes.position.count*3}function g(m,u,o,k,w,f,a){d(new zt(w,f,a),m,u,o,k)}function b(m,u,o,k,w,f,a=!1,l=12){const v=new ot(w,w,f,l);a&&v.rotateZ(Math.PI/2),d(v,m,u,o,k)}function p(m){const u=n,o=new _e;return m(),t.push({start:u,end:n,m:o}),o}const i=sr.map((m,u)=>{const o=u%2?"orange":"yellow",k=p(()=>{b("iron",0,-.098,0,.179,.188),g(o,0,-.013,0,.284,.184,.213),b("wire",0,0,0,.14,.324,!0,18);for(const v of[-1,1])b("silver",v*.162,0,0,.103,.038,!0)}),w=[Po,la].map((v,r)=>p(()=>{g(o,0,v/2,0,.144,v,.118),g("iron",0,v*.518,-.067,.099,v*.639,.022),b("wire",-.084,v*.516,.017,.018,v*.839,!1,7),b("silver",.094,v*.509,0,.022,v*.712,!1,7),b("brass",.094,v*.647,0,.028,v*.215);for(const x of[.135,v-.139])g("wire",0,x,0,.218,.03,.129);b("iron",0,v,0,r?.099:.128,.206,!0,16);for(const x of[-1,1])b(o,x*.113,v,0,r?.073:.109,.033,!0),b("silver",x*.133,v,0,.049,.021,!0),b("wire",x*.149,v,0,.022,.013,!0,6)})),f=p(()=>{b("iron",0,-.088,0,.076,.114),b("silver",0,-.143,0,.069,.066),g("wire",0,-.183,0,.234,.064,.143),g("led",0,-.182,.073,.057,.014,.006),g("led",0,-.182,-.073,.057,.014,.006)}),a=[-1,1].map(v=>p(()=>{g("silver",0,-.238,0,.026,.105,.059),g("brass",-v*.01,-.28,0,.02,.023,.059)})),l=p(()=>{g("wire",0,0,0,.138,.025,.133),g("silver",0,.014,0,.103,.006,.092);for(const v of[-1,1])g("brass",0,0,v*.066,.104,.012,.007)});return{cell:m,base:k,links:w,wrist:f,fingers:a,die:l}}),s=[-1,1].map(m=>p(()=>{g("face",0,1.2,0,.104,2.388,.937);for(const u of[-1,1]){g("enamel",u*.052,.626,0,.028,.952,.81),g("wire",u*.052,1.794,0,.031,.744,.805);for(let o=0;o<8;o++)g("iron",u*.075,1.51+o*.082,0,.032,.047,.769);g("chalk",u*.057,1.27,0,.024,.089,.942),g("wire",u*.081,1.269,0,.027,.021,.941);for(let o=0;o<8;o++)g(o%2?"yellow":"wire",u*.057,.12,(o-3.5)*.111,.03,.087,.111);g("brass",u*.087,.911,-m*.337,.038,.332,.039),g("hot",u*.058,2.229,-m*.301,.015,.018,.236)}g("wire",0,1.2,-m*.472,.114,2.395,.022)})),h=p(()=>{for(let m=0;m<5;m++){const u=m*.127;g(m===0?"led":"silver",.532*Math.cos(u),.532*Math.sin(u),0,.034,.048,.049)}}),[[,c]]=Z0({parts:e});return c.boundingSphere=new mn(Fn(38.16,1.43,29.15),9.87),{g:c,bones:t,arms:i,door:s,halo:h}}function Qc(e,t){const{base:n,links:d,wrist:g,fingers:b,die:p,cell:[i,s,h]}=e,c=_0(.035,.081,t)-_0(.532,.58,t),m=_0(.143,.449,t)-_0(.641,.951,t),u=_0(.082,.207,t)-_0(.385,.509,t)+_0(.582,.708,t)-_0(.891,1,t),o=Fn(i,1.495,s-.417*h),k=Fn(i+1.028*(m-.5),1.419+.316*u,s+.295*h),w=k.clone().sub(o),f=w.length();w.divideScalar(f);const a=Fn(w.z,0,-w.x).normalize(),l=Fn().crossVectors(w,a),v=(Po*Po-la*la+f*f)/(2*f),r=o.clone().addScaledVector(w,v).addScaledVector(l,Math.sqrt(Math.max(0,Po*Po-v*v)));function x(M,P,S){const R=Fn().subVectors(S,P).normalize();M.makeBasis(a,R,Fn().crossVectors(a,R)).setPosition(P)}n.makeRotationY(Math.atan2(w.x,w.z)).setPosition(o),x(d[0],o,r),x(d[1],r,k),g.makeTranslation(k.x,k.y,k.z);for(let M=0;M<2;M++)b[M].makeTranslation(k.x+(M*2-1)*(.116-.027*c),k.y,k.z);const y=t>.065&&t<.551;p.makeTranslation(y?k.x:i-.514,y?k.y-.297:1.12,k.z)}function Jc(e,t){const{g:n,bones:d,arms:g,door:b,halo:p}=Kc(),i=new Ve(n,t);i.name="Assembly • two-link arms, transfer halo and secure sliding gate",e.add(i);const{position:s,normal:h}=n.attributes;s.setUsage(It),h.setUsage(It);const c=s.array,m=h.array,u=c.slice(),o=m.slice();let k=null,w=0,f=0,a=0,l=!0;function v(r,x={}){var F;const y=k===null?0:Math.min(.12,Math.max(0,r-k));k=r;const M=x.authorized?1:0,P=a;a+=Math.max(-y*1.73,Math.min(y*1.73,M-a));const S=Math.min(1,Math.max(0,x.supply??1));f+=y*S*(x.chips?.364:.214),w+=y*S*(x.upload?3.3:.415);const R=(F=x.body)==null?void 0:F.p;if(!(!l&&R&&(R.x<21||R.z<10||R.z>46))&&!(!l&&!S&&a===P)){l=!1;for(let z=0;z<g.length;z++)Qc(g[z],(f+z*.284)%1);for(let z=0;z<2;z++)b[z].makeTranslation(45.6,0,29+(z*2-1)*(.475+_0(0,1,a)*.979));p.makeRotationZ(w).setPosition(40.593,1.5,32.592);for(const{start:z,end:A,m:q}of d){const H=q.elements;for(let E=z;E<A;E+=3){const T=u[E],N=u[E+1],C=u[E+2],G=o[E],$=o[E+1],I=o[E+2];for(let V=0;V<3;V++)c[E+V]=T*H[V]+N*H[V+4]+C*H[V+8]+H[V+12],m[E+V]=G*H[V]+$*H[V+4]+I*H[V+8]}}s.needsUpdate=h.needsUpdate=!0}}return v(0),v}const C1=0,E1=1,bo=2;function el(e,t,n){if(t==="outbound"||t==="inbound"){if(!n||n.dir!==-1)return bo;if(t==="outbound"){if(n.from!==e||n.done>=n.outSpan)return bo}else{if(n.to!==e||n.done<n.outSpan)return bo;if(n.remaining>=n.inSpan+17)return n.remaining<n.inSpan+25?E1:bo}return n.crossingBusy?E1:C1}return(n==null?void 0:n.from)!==e||n.dir!==t||n.crossingBusy?C1:n.phase==="up"&&n.vertical>.85?E1:n.phase==="merge"?bo:C1}function tl(){const e=[];function t(d,g=0){d.setAttribute("tag",new st(new Int8Array(d.attributes.position.count).fill(g),1)),e.push(d)}const n=(d,g,b,p,i,s)=>t(new zt(d,g,b).translate(0,p,i),s);n(.079,.35,.078,.52,0,-3),n(.165,.037,.1,.686,0,-3),n(.317,.766,.155,0,0),n(.296,.738,.015,0,.082,-2),n(.274,.718,.011,0,.092);for(let d=0;d<3;d++){const g=(1-d)*.231;t(new ot(.102,.106,.031,16).rotateX(Math.PI/2).translate(0,g,.108),-1),t(new mr(.089,16).translate(0,g,.125),d+1),t(new ot(.107,.107,.101,12,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).translate(0,g,.153))}return Do(e)}function nl(e,t){const n=[];for(const s of pi){let w=function(l,v,r,x,y,M=1){const P=new _e().makeRotationY(y);P.scale(new fe(M,M,M)).setPosition(c+v*o+x*k,u+r,m-v*k+x*o),n.push({st:s,role:l,matrix:P})};const{yaw:h,deckX:c,deckZ:m,y:u}=s,o=Math.cos(h),k=Math.sin(h);for(const l of[-1,1])w(l,.709,1.59,-l*1.422,h+(l<0?Math.PI:0),.68);w("inbound",-1.01,2.13,1.422,h);const f=s1(s.s-s.before,Fr-.07),a=new _e().makeRotationY(f.yaw).setPosition(f.x,f.y+1.74,f.z);n.push({st:s,role:"outbound",matrix:a})}const d=tl(),g=new b0(new Uint8Array(n.length),1);g.setUsage(It),d.setAttribute("aspect",g);const b=new kt({uniforms:t,side:F0,vertexShader:`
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
 `}),p=new I1(d,b,n.length);p.name="Skyway · merge signals",p.frustumCulled=!1;const i=new Dt;return i.add(p),e.add(i),(s,h)=>{const c=h==null?void 0:h.position;if(p.count=0,!c||c.y>10)for(const{st:m,role:u,matrix:o}of n){if(c&&(m.deckX-c.x)**2+(m.deckZ-c.z)**2>48**2)continue;const k=p.count++;p.setMatrixAt(k,o);const w=el(m,u,s),f=u==="inbound"?0:u==="outbound"?3:u===1?6:9;g.setX(k,f+w)}p.visible=p.count>0,p.visible&&(p.instanceMatrix.needsUpdate=g.needsUpdate=!0)}}function ol(e,t,n){const d=[],g=[],b=Math.PI*2;function p(r,x,y,M){d.push(...x,...y,...M),g.push(r,r,r)}function i(r,x,y){for(let M=0;M<x.length;M++){const P=(M+1)%x.length;p(r,x[M],y[M],y[P]),p(r,x[M],y[P],x[P])}}function s(r,x){for(let y=1;y<x.length-1;y++)p(r,x[0],x[y],x[y+1])}function h(r,x){const y=S=>x.map(([R,F,z])=>[S*z,F,R]),M=y(-1),P=y(1);i(r,M,P),s(r,M),s(r,P.reverse())}const c=(r,x,y,M,P,S,R=0)=>Array.from({length:r},(F,z)=>{const A=R+z*b/r;return[x+P*Math.cos(A),y,M+S*Math.sin(A)]});for(const r of[-.59,.59]){const x=y=>Array.from({length:8},(M,P)=>[y,.26+.26*Math.cos(P*b/8),r+.26*Math.sin(P*b/8)]);i(0,x(-.055),x(.055));for(const y of[-.055,.055])s(7,[[y,0,r-.26],[y,.52,r-.26],[y,.52,r+.26],[y,0,r+.26]])}h(1,[[-.432,.19,.112],[.198,.19,.143],[.763,.55,.151],[.753,.724,.179],[-.018,.745,.193]]),h(8,[[-.645,.251,.073],[-.291,.215,.119],[-.346,1.01,.208],[-.619,1.03,.135]]);const m=c(6,0,.715,.083,.163,.15),u=c(6,0,1.271,-.031,.212,.176);i(2,m,u),s(2,u);const o=c(5,0,1.272,-.063,.115,.122,-Math.PI/2),k=c(5,0,1.486,-.071,.158,.188,-Math.PI/2);i(3,o,k),s(3,o);for(let r=0;r<5;r++)p(3,k[r],k[(r+1)%5],[0,1.626,-.057]);for(const r of[-1,1]){const x=c(3,r*.176,.575,-.244,.089,.104,-Math.PI/2),y=c(3,r*.167,.27,-.193,.09,.179,-Math.PI/2);i(9,x,y);const M=c(3,r*.219,1.019,-.143,.082,.1,Math.PI/2),P=c(3,r*.19,.992,-.444,.063,.062,Math.PI/2).map(([S,R,F])=>[S,R+F+.444,-.444]);i(2,M,P),s(2,P);for(let S=0;S<3;S++){const R=(S+1)%3;p(9,x[S],x[R],[r*.116,.802,.143]),p(2,M[S],M[R],[r*.176,1.273,-.026])}}h(4,[[.477,.707,.247],[.883,.707,.247],[.883,1.182,.247],[.477,1.182,.247]]);function w(r,x,y,M,P,S){const R=[-M/2,y-P/2,x],F=[M/2,y-P/2,x],z=[M/2,y+P/2,x],A=[-M/2,y+P/2,x];p(r,R,F,z),p(r,z,A,R),p(r,R,A,[-M/2,y,x-S*.106]),p(r,z,F,[M/2,y,x-S*.106])}w(5,-.634,.946,.262,.118,-1),w(6,.765,.613,.252,.098,1);const f=new Mt;f.setAttribute("position",new Ke(d,3)),f.setAttribute("piece",new Un(g,1)),f.computeVertexNormals();const a=r=>new b0(new Float32Array(n*r),r).setUsage(It);f.setAttribute("trim",a(3));const l=new kt({glslVersion:En,side:F0,uniforms:t,vertexShader:`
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
   }`}),v=new I1(f,l,n);return v.name="Skyway · distant",v.count=0,v.frustumCulled=!1,v.instanceColor=a(3),v.instanceMatrix.setUsage(It),e.add(v),v}function al(e){if(e.userData.monitor)return!1;const{x:t,y:n,z:d}=e.position;return n>=8?!0:!(e.matrixWorld.elements[9]>(n<3.2?0:.08)||d>-15&&d<15&&(t>-8&&t<14.1||t>20.1&&t<28.1||t>32&&t<42)||d>15&&d<23&&t>14&&t<20.1&&(n<3.2||d>17)||d>24&&t>28||d>23&&t>-8&&t<13.15&&(d<29||d>39))}function sl(){const e=Rr(0,1),t=Math.ceil(To),n=To/t;for(const b of[-1,1]){const p=new Float32Array(t+1);for(let h=0;h<t;h++)p[h+1]=p[h]+n/Math.min(b>0?7.38:7.71,Nr((h+.5)*n,b));const i=p[t];let s=0;for(const h of e)if(h.dir===b){const c=(s+.5)/Dr;s++,h.clock=p,h.phase=i*(.51*h.s/To+.49*c)}}let d,g;return(b,p=0)=>{const i=Math.sqrt(1-.31*Math.max(0,Math.min(1,p)));d===void 0||b<d?g=b:g+=(b-d)*i,d=b;for(const s of e){const h=s.clock,c=h[t],m=((s.phase+g*s.dir)%c+c)%c;let u=0,o=t;for(;o-u>1;){const w=u+o>>1;h[w]<=m?u=w:o=w}const k=n/(h[o]-h[u]);s.speed=k*i,s.s=n*u+(m-h[u])*k}return e}}function il(e,t,n,d){const g={},b={},p={},i=new Xt(0,0,0,"YXZ"),s=new _e,h=Math.round(To/(2*Math.PI*.26))*2*Math.PI/To;let c,m;return(u,o,k,w)=>{var a;if(c&&(c.visible=!1,c.count=0),!k||!w||!al(k))return;const f=(u==null?void 0:u.traffic)??(m??(m=sl()))(o,(a=t.rain)==null?void 0:a.value);for(const l of f){if(l.visible)continue;const{s:v,dir:r,style:x,speed:y}=l,M=.078*Math.sin(x*13.18)+.032*Math.sin(v*.32);if(s1(v,r*(qr+M),r,g),!z1(w,g.x,g.y+.82,g.z,null))continue;s1(v+r*.59,0,r,b),s1(v-r*.59,0,r,p);const P=Math.asin((b.y-p.y)/1.18),S=b.yaw-p.yaw,R=Math.atan2(Math.sin(S),Math.cos(S))/1.18,F=Math.atan(y*y*R/9.81);s.makeRotationFromEuler(i.set(P,g.yaw,F)).setPosition(g.x,g.y,g.z),c??(c=ol(e,t,n.length));const z=c.count++;c.setMatrixAt(z,s),c.setColorAt(z,n[x]);const A=l.kind==="delivery"?2:l.kind==="scooter"?1:0;c.geometry.attributes.trim.setXYZ(z,A*3+x%3,d(l,o),r*v*h)}c!=null&&c.count&&(c.visible=!0,c.instanceMatrix.needsUpdate=c.instanceColor.needsUpdate=c.geometry.attributes.trim.needsUpdate=!0)}}const Ut=Math.PI,qt=(...e)=>new fe(...e);function rl(e,t){const n=new kt({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,fragmentShader:t.fragmentShader});n.vertexShader=t.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const d=[];function g(I,V){d.push({g:V,mat:I0[I],o:{},gain:1})}function b(I){const V=new Ve(Z0({parts:d})[0][1],n);return I.add(V),d.length=0,V}const p=(I,V,Y,_,X,K,j,U=0)=>g(I,new zt(X,K,j).rotateX(U).translate(V,Y,_)),i=(I,V,Y,_,X,K,j,U=0)=>g(I,new Nt(1,18,10).scale(X,K,j).rotateX(U).translate(V,Y,_));function s(I,V,Y,_,X=10){const K=qt(...Y).sub(qt(...V)),j=qt(...V).lerp(qt(...Y),.5);g(I,new ot(_,_,K.length(),X).applyQuaternion(new Yt().setFromUnitVectors(qt(0,1,0),K.normalize())).translate(...j.toArray()))}function h(I,V,Y,_,X,K,j=Ut*2){g(I,new q0(X,K,9,36,j).rotateY(Ut/2).translate(V,Y,_))}const c=new Ve(new dn(1.02,2.16).rotateX(-Ut/2),new kt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function m(I){const V=new Dt,Y=new Dt,_=new Dt;V.name=I,Y.name="frame",_.name="steer",e.add(V),V.add(Y),Y.add(_),_.position.z=-.59;const X=c.clone();return X.position.y=.012,V.add(X),{root:V,frame:Y,steer:_}}function u(I,V){const Y=b(I.frame),_=Y.clone();I.steer.add(_),Y.position.set(0,V,.59),_.position.set(0,V,0),Y.name="back",_.name="front",I.back=Y,I.front=_}const o=Cr(),k=new vr({color:new at(8,2.15,.022)}),w=new Nt(1,10,6).scale(.04,.026,.022);function f(I,V=!1){for(const Y of[!0,!1]){const _=new Ve(w,k);_.name=Y?"turn.front":"turn.rear",_.visible=!1,Y?(_.position.set(0,V?.88:.92,V?-.256:.007),I.steer.add(_),I.indicatorFront=_):(_.position.set(0,V?.669:.59,V?.833:.787),I.frame.add(_),I.indicatorRear=_)}return I}function a(I){const V=I?"paint":"red",Y=I?"led":"brass",_=m(ls[I][2]),{frame:X,steer:K}=_;h("rubber",0,0,0,.206,.054),h("metal",0,0,0,.154,.013);for(let j=0;j<36;j++){const U=j*Ut/18,W=Math.sin(U),Q=Math.cos(U);p("black",0,Q*.258,W*.258,.063,.006,.014,U),j%3===0&&s(I?"black":"metal",[0,0,0],[0,Q*.154,W*.154],I?.012:.006,6)}s("ash",[-.032,0,0],[.032,0,0],.087,18),s("brass",[-.072,0,0],[.072,0,0],.034);for(const j of[-1,1])h(Y,j*.034,0,0,.155,.004);u(_,.26);for(const j of[-1,1])s("black",[j*.075,.27,0],[j*.075,.69,.104],.029),s("metal",[j*.075,.29,0],[j*.075,.425,.034],.031),s("black",[j*.075,.57,.07],[j*.075,.998,.142],.023),s("metal",[0,1,.142],[j*.32,1.01,.166],.017),s("rubber",[j*.202,1.01,.166],[j*.33,1.01,.166],.026),s("metal",[j*.193,1.03,.154],[j*.292,1.18,.074],.008),i("black",j*.29,1.18,.06,.073,.047,.026),i("metal",j*.29,1.18,.074,.064,.039,.017),i("black",j*.139,.92,.06,.048,.033,.054),i("mustard",j*.139,.92,.015,.04,.026,.023);h(V,0,.26,0,.298,.062,Ut*.924),i(V,0,.69,.122,.172,.304,.081,.23),i("black",0,.981,.089,.145,.114,.112),i(I?"led":"bulb",0,.986,.007,.101,I?.036:.077,.05),p("metal",0,1.038,.17,.152,.071,.07,-.49),p("led",0,1.052,.199,.128,.042,.007,-.49);for(let j=0;j<6;j++)p("black",-.049+j*.019,1.052,.204,.008,.019,.005,-.49);b(K),p("black",0,.238,-.058,.394,.089,.653),p(V,0,.326,-.36,.28,.109,.31,.61),i(V,0,.509,.318,.227,.21,.478,-.074),i("black",0,.68,.295,.212,.091,.422,-.063),i("rubber",0,.703,.297,.199,.082,.411,-.064),i("alarm",0,.59,.751,.135,.046,.034),p("ivory",0,.449,.813,.162,.103,.015,-.24);for(let j=0;j<7;j++)p("black",-.066+.022*j,.448,.823,.012,.04,.008,-.24);for(const j of[-1,1]){i("black",j*.158,.59,.753,.05,.035,.038),i("mustard",j*.158,.59,.78,.04,.026,.022),s("metal",[j*.084,.26,.59],[j*.084,.32,.032],.032),s("metal",[j*.12,.26,.59],[j*.12,.627,.46],.021),s("rebar",[j*.18,.702,.584],[j*.18,.817,.856],.016);for(let U=0;U<8;U++)h("metal",j*.121,.338+U*.022,.57-U*.008,.026,.005),p("black",j*.213,.464,.209+U*.027,.009,.055,.013,-.4);s(Y,[j*.219,.551,.115],[j*.219,.566,.451],.008),p("rubber",j*.192,.275,-.11,.088,.018,.267)}for(let j=0;j<5;j++)s("metal",[-.18,.759+j*.014,.76+j*.024],[.18,.759+j*.014,.76+j*.024],.009);if(I){p("midnight",0,.407,.043,.36,.24,.21);for(let j=0;j<4;j++)p("led",0,.421+j*.024,-.066,.096,.011,.007)}else{s("metal",[.148,.211,.185],[.148,.343,.807],.065,16),s("black",[.148,.343,.807],[.148,.352,.845],.044);for(let j=0;j<6;j++)p("metal",0,.317+.023*j,.06,.306,.013,.191)}return b(X),f(_)}function l(){const I=m("Skyway · Xe đạp điện"),{frame:V,steer:Y}=I;h("rubber",0,0,0,.294,.033),h("metal",0,0,0,.263,.012),s("midnight",[-.048,0,0],[.048,0,0],.074,20),s("metal",[-.079,0,0],[.079,0,0],.018),h("metal",-.058,0,0,.094,.009);for(let j=0;j<8;j++){const U=j*.25*Ut,W=Math.cos(U),Q=Math.sin(U);s("ash",[-.058,.063*W,.063*Q],[-.058,.092*W,.092*Q],.007,5),s("black",[-.068,.094*W,.094*Q],[-.065,.094*W,.094*Q],.004,5)}for(let j=0;j<32;j++){const U=j*Ut/16;p("black",j%2?.013:-.013,.322*Math.cos(U),.322*Math.sin(U),.018,.006,.012,U)}for(const j of[-1,1]){h("cream",j*.029,0,0,.28,.003),h("brass",j*.046,0,0,.064,.005);for(let U=0;U<12;U++){const W=(U*2+(j+1)/2)*Ut/12,Q=W+(U%2?-.44:.44);s("metal",[j*.033,.067*Math.cos(Q),.067*Math.sin(Q)],[0,.26*Math.cos(W),.26*Math.sin(W)],.0022,4)}p("mustard",0,j*.218,0,.014,.023,.068)}u(I,.327);for(const j of[-1,1]){s("mustard",[j*.064,.327,0],[j*.054,.71,.055],.017),s("metal",[j*.054,.71,.055],[0,.755,.074],.016),s("black",[0,.795,.078],[j*.099,.778,.002],.009,6),s("metal",[0,.985,.119],[j*.218,1.023,.166],.014),s("rubber",[j*.206,1.023,.166],[j*.334,1.023,.166],.021),s("brass",[j*.33,1.023,.166],[j*.338,1.023,.166],.022),s("metal",[j*.186,1.023,.159],[j*.278,1.008,.111],.006);const U=new L0([[j*.195,1.018,.147],[j*.12,.972,.042],[j*.071,.823,.064],[j*.063,.454,.026]].map(W=>qt(...W)));g("rubber",new un(U,9,.004,4)),s("rebar",[j*.064,.327,0],[j*.086,.741,-.122],.007,6),i("black",j*.121,.88,-.238,.047,.034,.023),i("mustard",j*.121,.88,-.249,.04,.026,.022);for(const W of[-.245,.002])s("black",[j*.151,.742,W],[j*.151,.95,W],.007,6)}s("black",[0,.713,.055],[0,.986,.119],.022),p("midnight",-.058,.416,.025,.035,.052,.061,-.23),p("brass",-.079,.424,.026,.008,.029,.039,-.23),s("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const j of[-1,1]){for(let U=0;U<5;U++){const W=j*(.222+U*.022);s("black",[W,1.023,.166],[W+j*.005,1.023,.166],.022,8)}p("midnight",j*.203,1.028,.163,.042,.047,.049),p(j===1?"red":"green",j*.203,1.039,.189,.026,.014,.007)}h("paint",0,.327,0,.344,.013,Ut),p("paint",0,.74,-.121,.313,.022,.257);for(const j of[.78,.83,.88,.945])for(const U of[-1,1])p("metal",U*.151,j,-.121,.008,.008,.25),p(j===.945?"mustard":"metal",0,j,-.121+U*.124,.31,.009,.009);for(let j=-3;j<=3;j++){p("metal",j*.04,.843,-.245,.004,.205,.004);for(const U of[-1,1])p("metal",U*.151,.843,-.121+.031*j,.004,.205,.004)}s("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),s("led",[0,.765,-.265],[0,.765,-.271],.038,16),p("black",0,1.015,.111,.118,.074,.033,-.64),p("glass",0,1.026,.125,.108,.065,.005,-.64);for(let j=0;j<5;j++)p(j===4?"ash":"led",j*.019-.038,1.038,.124,.013,.019,.005,-.64);b(Y),p("ember",.047,0,0,.094,.006,.006,-.64),I.gauge=b(Y),I.gauge.name="Én · speed",I.gauge.position.set(-.047,1.012,.139),s("black",[0,0,0],[.074,0,.007],.007,8),s("metal",[.054,0,.005],[.081,0,.011],.008,8);const _=b(Y);I.levers=[_,_.clone()],Y.add(I.levers[1]),I.levers.forEach((j,U)=>{j.scale.x=U?1:-1,j.position.set((U?1:-1)*.271,1.009,.113)}),h("paint",0,.327,.59,.344,.013,Ut);for(const j of[-1,1]){s("midnight",[j*.064,.327,.59],[j*.051,.306,0],.016),s("paint",[j*.065,.327,.59],[j*.035,.713,.126],.013),s("metal",[j*.026,.669,.101],[j*.086,.704,.328],.009),s("metal",[j*.065,.327,.59],[j*.086,.704,.76],.008),s("metal",[j*.086,.704,.76],[j*.086,.704,.311],.009),s("black",[j*.047,.702,.751],[j*.047,.67,.809],.009,6),i("black",j*.121,.669,.805,.048,.035,.032),i("mustard",j*.121,.669,.826,.04,.026,.022),p("navy",j*.132,.561,.62,.122,.262,.311,-.112),p("mustard",j*.132,.657,.61,.131,.085,.318,-.112),s("rubber",[j*.133,.686,.44],[j*.133,.686,.78],.027),s("mustard",[j*.133,.686,.774],[j*.133,.686,.784],.019),p("midnight",j*.132,.46,.624,.126,.05,.314,-.112),p("ivory",j*.132,.491,.786,.09,.024,.006,-.112);for(const U of[.515,.694])p("black",j*.2,.62,U,.012,.155,.024,-.112),p("brass",j*.207,.572,U+.005,.006,.03,.032)}for(let j=0;j<6;j++)p("metal",0,.702,.324+j*.088,.19,.012,.022);p("black",0,.67,.808,.177,.052,.034),p("alarm",0,.671,.828,.132,.027,.008),s("metal",[0,.306,0],[0,.863,.151],.02),s("paint",[0,.306,0],[0,.724,.113],.032),s("metal",[-.088,.307,0],[.087,.307,0],.042,12),p("midnight",-.058,.403,.55,.035,.051,.057,.27),p("brass",-.079,.413,.552,.008,.027,.036,.27),s("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),g("rubber",new un(new L0([qt(-.069,.411,.548),qt(-.054,.53,.347),qt(-.034,.723,.094),qt(-.033,.796,-.46)]),12,.005,5)),g("red",new un(new L0([qt(.041,.429,-.078),qt(.035,.351,.078),qt(.051,.353,.505),qt(.06,.327,.59)]),12,.005,5)),s("mustard",[0,.69,.104],[0,.731,.115],.034),i("black",0,.849,.158,.083,.032,.1),i("rubber",0,.873,.186,.091,.025,.099),i("rubber",0,.875,.074,.045,.022,.102,-.054),s("paint",[0,.306,0],[0,.728,-.52],.048,12),s("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),s("paint",[0,.697,-.533],[0,.869,-.494],.037),s("cream",[0,.743,-.523],[0,.785,-.513],.038),s("midnight",[0,.485,.051],[0,.821,-.505],.019),p("black",0,.559,-.224,.121,.087,.378,.682),p("navy",0,.573,-.213,.124,.069,.326,.682),p("rust",0,.452,-.091,.132,.092,.031,.682),p("cream",0,.645,-.317,.124,.074,.032,.682),s("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),s("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),s("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),s("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),p("rubber",-.082,.322,.387,.024,.029,.05);for(const j of[-1,1]){p("metal",j*.063,.641,-.289,.008,.053,.022,.682);for(let U=0;U<4;U++)p("led",j*.064,.52+U*.012,-.15-U*.015,.005,.015,.009,.682)}h("black",.081,.327,.59,.043,.008);for(const j of[-1,1])s("rubber",[.081,.306+j*.097,0],[.081,.327+j*.043,.59],.005,6);b(V),p("alarm",0,0,0,.16,.043,.012),I.stop=b(V),I.stop.name="Én · brake lamp",I.stop.position.set(0,.669,.833),h("black",.081,0,0,.097,.009);for(let j=0;j<5;j++){const U=j*Ut*.4;s("metal",[.081,0,0],[.081,.097*Math.cos(U),.097*Math.sin(U)],.009,6)}s("metal",[-.117,0,0],[.117,0,0],.027);for(const j of[-1,1])s("black",[j*.102,0,0],[j*.102,j*.167,0],.012),s("metal",[j*.102,j*.167,0],[j*.148,j*.167,0],.009);I.crank=b(V),I.crank.name="crank",I.crank.position.y=.306,p("rubber",0,0,0,.092,.024,.074),p("mustard",0,0,.038,.062,.012,.004);const X=b(I.crank),K=X.clone();return X.position.set(.148,.167,0),K.position.set(-.148,-.167,0),I.crank.add(K),I.pedals=[K,X],f(I,!0)}function v(I){const V=I.root.clone();V.name="Skyway · Xe máy điện",e.add(V);const Y=V.getObjectByName("frame");p("midnight",0,.863,.701,.371,.159,.264),p("mustard",0,.944,.701,.382,.036,.275),p("rubber",0,.921,.702,.38,.012,.273),p("metal",0,.905,.845,.061,.047,.009),p("alarm",0,.828,.835,.254,.018,.005);for(const _ of[-1,1]){p("cream",_*.191,.864,.701,.008,.027,.216),i("mustard",_*.2,.504,.328,.031,.096,.232,-.06);for(const X of[.267,.313])p("ivory",_*.231,.509,X,.004,.092,.022,.54);p("led",_*.231,.473,.41,.006,.013,.122)}return b(Y),{root:V,frame:Y,indicatorFront:V.getObjectByName("turn.front"),indicatorRear:V.getObjectByName("turn.rear"),steer:V.getObjectByName("steer"),back:V.getObjectByName("back"),front:V.getObjectByName("front")}}function r(){const I=new Dt;I.name="Skyway · carriage bank",e.add(I),p("black",0,-.091,0,1.17,.154,2.14),p("metal",0,-.012,0,2*zn.halfWidth-.006,.024,2*zn.halfLength-.006);for(const L of[-1,1]){p("mustard",L*.554,-.041,0,.084,.09,2.18),p("mustard",0,-.041,L*1.052,1.024,.09,.076),p("rubber",L*.332,.002,0,.279,.004,1.968),p("black",L*.114,.002,0,.017,.004,1.955),p("metal",L*.489,-.121,0,.145,.133,2.032);for(const O of[-.82,0,.82])p("ember",L*.557,.006,O,.03,.005,.251),p("ember",L*.5975,-.046,O,.005,.021,.254);for(let O=-5;O<=5;O++)p("ash",L*.332,.005,O*.183,.235,.003,.021);for(const O of[-.929,.929])s("brass",[L*.558,.003,O],[L*.558,.008,O],.018,6)}s("midnight",[0,-.244,0],[0,-.163,0],.312,12),s("brass",[0,-.249,0],[0,-.211,0],.269,12);const V=b(I),Y=pi.map(L=>{const O=L.id?V.clone():V;return O.name="Skyway · berth "+L.number,L.id&&I.add(O),O.position.set(L.deckX,L.y-zn.drop,L.deckZ),O.rotation.y=L.yaw,O}),_=new Dt;I.add(_),_.visible=!1;const X=5;for(let L=0;L<X;L++){const O=L/X,B=(L+1)/X,ee=.194-.021*L;s(L?"metal":"midnight",[0,O,0],[0,B,0],ee,10),s("rust",[0,B-.008,0],[0,B-.002,0],ee+.028,10),s("brass",[0,B-.002,0],[0,B,0],ee+.024,10)}const K=b(_);K.name="Skyway · ram",s("metal",[0,0,0],[0,1,0],.098,8),s("mustard",[0,0,0],[0,.52,0],.135,8),s("black",[0,.44,0],[0,.471,0],.14,8);const j=b(_);j.name="Skyway · transfer arm";const U=qt(0,1,0),W=qt(0,0,0);for(const L of[-1,1]){for(const O of[-.81,.81])s("black",[.54*L,0,O],[.54*L,.394,O],.028,7),s("metal",[.54*L,.388,O],[.54*L,.793,O],.018,7),s("mustard",[.54*L,.35,O],[.54*L,.412,O],.032,7);s("mustard",[.54*L,.793,-.83],[.54*L,.793,.83],.027,8),s("black",[.54*L,.793,-.368],[.54*L,.793,.368],.029,8),s("metal",[.54*L,.38,-.81],[.54*L,.38,.81],.016,6);for(const O of[-.74,.74])p("ember",L*.54,.814,O,.042,.019,.081)}const Q=b(_);Q.name="Skyway · interlocks";let ne=null;function D(L){const O=Y[L.id];O.position.set(L.deckX,L.y-zn.drop,L.deckZ),O.rotation.y=L.yaw}return L=>{const O=L!=null&&L.lift?L.station:null;if(ne&&ne!==O&&D(ne),_.visible=!!O,ne=O,!O)return;const B=Y[O.id],ee=Br(O);B.position.set(L.x,L.y,L.z),B.rotation.y=L.yaw;const ie=Math.max(0,L.y-ee);K.visible=ie>.613,K.position.set(O.x,ee,O.z),K.scale.y=Math.max(.001,ie-.61),j.visible=ie>.225,j.position.set(O.x,L.y-.61,O.z),W.set(L.x-O.x,.401,L.z-O.z),j.scale.y=W.length(),j.quaternion.setFromUnitVectors(U,W.normalize());const te=Math.max(0,Math.min(1,ie/.54,(O.y-zn.drop-L.y)/.54));Q.visible=te>.012,Q.scale.y=Math.max(.001,te*te*(3-2*te)),Q.position.copy(B.position),Q.rotation.y=L.yaw}}function x(I,V){var ne,D;const{root:Y,frame:_,steer:X,back:K,front:j,crank:U,pedals:W}=I,Q=V.indicator??o(V,((ne=t.uniforms.time)==null?void 0:ne.value)??0);if(I.indicatorFront.visible=I.indicatorRear.visible=!!Q,I.indicatorFront.position.x=Q*(U?.121:.139),I.indicatorRear.position.x=Q*(U?.121:.158),Y.visible=!0,Y.position.set(V.x,V.y,V.z),Y.rotation.set(V.grade||0,V.yaw,0,"YXZ"),_.rotation.z=V.lean,X.rotation.y=V.bar,K.rotation.x=j.rotation.x=V.spin,U){U.rotation.x=V.crank,W[0].rotation.x=W[1].rotation.x=-V.crank;const L=z(V,((D=t.uniforms.time)==null?void 0:D.value)??0);I.gauge.scale.x=Math.max(.02,Math.min(1,V.speed/9)),I.levers[0].rotation.y=.4*L,I.levers[1].rotation.y=-.4*L,I.stop.visible=L>.2&&V.phase!=="mount"}}const y=ls.map((I,V)=>a(V));function M(I,V){function Y(j,U,W=!1){const Q=d.length;U();for(let ne=Q;ne<d.length;ne++)d[ne].o.joint=4+j+(W?3:0)}function _(j){p("metal",0,.823,.655,j,.042,.36);for(const U of[-1,1])s("metal",[U*.133,.67,.68],[U*.175,.821,.763],.014,4)}function X(j,U,W,Q,ne,D,L,O=0){g(j,(V?new Nt(1,7,4):new gr(1,0)).scale(ne,D,L).rotateZ(O).translate(U,W,Q))}function K(j,U){if(p(j,0,U,.654,.516,.172,.342),p(j,0,U+.087,.654,.542,.026,.365),!!V){p("midnight",0,U+.008,.828,.471,.083,.007);for(let W=-4;W<=4;W++)p(j,.053*W,U+.008,.833,.022,.094,.007);for(const W of[-1,1])p("black",W*.259,U+.019,.654,.005,.045,.117)}}I==="motorbike"?(Y(0,()=>{_(.521),s("tarp",[-.292,.938,.634],[.292,.938,.634],.105,V?10:6);for(const j of[-1,1])p("navy",j*.225,.644,.575,.149,.333,.359,-.067),p("mustard",j*.225,.739,.571,.165,.127,.362,-.067),p("chalk",j*.225,.595,.763,.109,.023,.008,-.067),s("black",[j*.162,.938,.634],[j*.19,.938,.634],.11,V?10:6),V&&(s("midnight",[j*.292,.938,.634],[j*.297,.938,.634],.065,8),p("rubber",j*.176,.876,.746,.026,.143,.012),p("brass",j*.176,.873,.755,.035,.028,.01),p("black",j*.225,.725,.761,.03,.167,.015,-.067),p("metal",j*.225,.699,.77,.041,.034,.01))}),Y(1,()=>{_(.484),p("cardboard",0,.96,.653,.504,.231,.367),p("cardboard",.014,1.16,.644,.413,.168,.344),p("cream",0,.962,.839,.069,.222,.005),p("cream",.014,1.158,.819,.061,.16,.005),p("cream",.014,1.246,.644,.061,.005,.342);for(const j of[-1,1])if(s("red",[j*.211,.815,.846],[j*.143,1.248,.821],.01,4),p("red",j*.143,1.248,.644,.018,.012,.358),V){s("red",[j*.211,.815,.459],[j*.143,1.248,.465],.01,4),p("ivory",j*.253,.964,.632,.006,.089,.148);for(const U of[-1,1])p("black",j*.258,.965+U*.017,.624,.004,.012,.109)}})):I==="scooter"?(Y(0,()=>{_(.534),K("red",.93);for(const j of[-1,1])p("linen",j*.187,.935,.842,.018,.238,.012),X("plant",j*.114,1.089,.659,.145,.124,.165),X("leaves",j*.226,1.114,.661,.084,.186,.062,-j*.67);for(let j=0;j<(V?9:5);j++){const U=j*2.4,W=Math.cos(U)*(.09+.117*(j%2)),Q=.643+Math.sin(U)*.129,ne=1.214+.051*Math.sin(U*.6)-.053*(j%2);X(j%3?"yellow":"orange",W,ne,Q,.083,.074,.084),V&&s("green",[.83*W,1.032,Q],[W,ne,Q],.009,4)}}),Y(1,()=>{p("black",0,.641,-.692,.343,.015,.258),X("fabric",0,.749,-.705,.172,.128,.125),X("leaves",-.096,.841,-.728,.085,.126,.061,.35),X("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const j of[-1,1])s("metal",[j*.079,.598,-.528],[j*.146,.643,-.744],.009,4),p("brass",j*.169,.714,-.811,.01,.156,.011),p("brass",j*.169,.79,-.688,.01,.012,.259);if(p("brass",0,.79,-.814,.341,.016,.012),V){for(let j=-3;j<=3;j++)p("metal",j*.044,.714,-.811,.005,.152,.006);for(const j of[.684,.738])p("metal",0,j,-.814,.342,.007,.006)}},!0)):(Y(0,()=>{_(.549);for(const j of[-1,1]){const U=j*.132;if(s("tarp",[U,.844,.668],[U,1.144,.668],.127,V?10:6),X("tarp",U,1.142,.668,.131,.097,.131),s("tarp",[U,1.211,.668],[U,1.27,.668],.046,6),s("ivory",[U,1.264,.668],[U,1.294,.668],.052,6),V){for(const W of[.875,1.086])s("bluePaint",[U,W,.668],[U,W+.018,.668],.131,10);p("black",j*.266,.988,.664,.013,.044,.238),p("metal",j*.265,.906,.775,.018,.191,.016)}}p("black",0,.988,.793,.54,.044,.017),p("cream",0,.99,.806,.123,.062,.01)}),Y(1,()=>{_(.542),K("green",.93),K("green",1.116),p("tarp",0,1.232,.655,.548,.061,.369);for(const j of[-1,1])p("mustard",j*.156,1.04,.847,.019,.454,.012),p("mustard",j*.156,1.269,.654,.019,.011,.393),V&&p("metal",j*.156,1.113,.856,.033,.042,.011)}),Y(2,()=>{_(.43),p("paint",0,.994,.694,.457,.309,.352),p("black",0,1.144,.694,.464,.018,.364),p("chalk",0,1.162,.694,.469,.024,.366),p("chalk",0,1.038,.874,.452,.051,.009);for(const j of[-1,1])p("chalk",.23*j,1.038,.694,.009,.051,.356),P(.164*j,.927,.874,.074,.043,.011),V&&(p("black",.147*j,.996,.881,.019,.311,.008),p("metal",.147*j,1.078,.887,.04,.042,.009),p("rubber",.147*j,1.176,.694,.019,.009,.37))}))}function P(...I){p("alarm",...I),d[d.length-1].o.stop=!0}function S(I,V){var le;const Y=I==="motorbike",_=V?10:6,X=(oe,de,ve,ye,Ce,Me,Pe,Ie=0)=>g(oe,new Nt(1,_,V?6:4).scale(Ce,Me,Pe).rotateX(Ie).translate(de,ve,ye)),K=(oe,de,ve,ye,Ce,Me=Ut*2)=>g(oe,new q0(ye,Ce,V?6:4,V?20:12,Me).rotateY(Ut/2).translate(0,de,ve)),j=oe=>{if(K("rubber",.26,oe,.206,.054),V){K("metal",.26,oe,.15,.013),p("mustard",0,.378,oe,.027,.036,.023);for(let de=0;de<6;de++){const ve=de*Ut/3;s("metal",[0,.26,oe],[0,.26+.15*Math.cos(ve),oe+.15*Math.sin(ve)],.012,4)}}s("black",[-.06,.26,oe],[.06,.26,oe],V?.085:.161,_),V&&s("brass",[-.086,.26,oe],[.086,.26,oe],.03,8)};j(.59);const U=d.length;j(-.59);const W=d.length;K("paint",.26,-.59,.298,Y?.021:.046,Ut);for(const oe of[-1,1])s(Y?"brass":"metal",[oe*.079,.26,-.59],[oe*.065,.94,-.45],.024,6),s("rubber",[0,.991,-.448],[oe*.33,1.01,-.424],.022,6),V?(s("metal",[oe*.079,.26,-.59],[oe*.074,.448,-.55],.03,6),s("metal",[oe*.19,1.013,-.434],[oe*.297,1.163,-.52],.008,4),X("black",oe*.297,1.163,-.523,.066,.045,.021),X("metal",oe*.297,1.163,-.509,.059,.036,.012),s("black",[oe*.069,.921,-.485],[oe*.154,.919,-.53],.013,4),X("ember",oe*.161,.919,-.54,.033,.026,.036)):p("ember",oe*.145,.976,-.466,.055,.055,.045),d.at(-1).o.blink=!0;if(Y)s("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),s("midnight",[0,.94,-.425],[0,.94,-.612],.116,_),s("metal",[0,.94,-.611],[0,.94,-.641],.119,V?16:10),s("bulb",[0,.94,-.642],[0,.94,-.65],.093,V?16:10),V&&p("black",0,.94,-.651,.19,.01,.005);else if(X("paint",0,.684,-.472,.173,.312,.089,.243),X("paint",0,.956,-.517,.177,.104,.11),p("black",0,.944,-.602,.275,.095,.065),p("led",0,.95,-.638,.237,.048,.014),V){p("metal",0,.948,-.651,.024,.066,.014);for(const oe of[-1,1])p("chalk",oe*.066,.697,-.556,.028,.196,.012,.24)}const Q=d.length;X("rubber",0,.706,.311,.188,.079,.414,-.071),p("black",0,.633,.588,.319,.094,.29),p("alarm",0,.616,.748,.178,.046,.051),P(0,.658,.739,.287,.019,.026);for(const oe of[-1,1])s("metal",[oe*.084,.26,.59],[oe*.078,.326,.006],.032,6),s("black",[oe*.092,.26,.59],[oe*.118,.624,.408],.024,6),V?(s("metal",[oe*.094,.29,.575],[oe*.109,.513,.463],.032,6),p("rubber",oe*.198,.261,-.085,.095,.03,.137),X("ember",oe*.144,.613,.732,.033,.024,.036)):p("ember",oe*.132,.616,.735,.055,.042,.045),d.at(-1).o.blink=!0;if(Y){X("paint",0,.684,-.197,.162,.139,.266,-.211),X("paint",0,.554,.264,.154,.134,.291,-.092),p("black",0,.431,-.066,.22,.224,.27),s("metal",[.13,.211,.171],[.13,.383,.801],.065,_);for(const oe of[-1,1])s("black",[oe*.073,.315,-.196],[oe*.063,.798,-.444],.023,6),s("black",[oe*.117,.292,-.162],[oe*.141,.651,.331],.021,6),V&&(s("metal",[oe*.107,.358,-.117],[oe*.197,.26,-.085],.016,5),s("chalk",[oe*.152,.711,-.289],[oe*.162,.693,-.191],.012,5),s("chalk",[oe*.162,.693,-.191],[oe*.14,.672,-.064],.012,5),s("metal",[oe*.149,.677,.45],[oe*.14,.788,.687],.011,5));if(V){s("metal",[0,.799,-.227],[0,.835,-.227],.041,10),s("black",[.13,.375,.779],[.13,.39,.817],.043,10),s("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),s("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let oe=0;oe<5;oe++)p("metal",0,.384+.027*oe,-.086,.272,.011,.249)}}else if(p("black",0,.238,-.058,.394,.083,.65),p("paint",0,.365,-.309,.265,.137,.345,.91),X("paint",0,.487,.278,.224,.207,.471,-.109),p("midnight",0,.41,.06,.339,.238,.202),V)for(const oe of[-1,1]){s("chalk",[oe*.218,.521,.19],[oe*.225,.509,.313],.012,5);for(let de=0;de<4;de++)p("black",oe*.22,.465,.263+de*.026,.009,.049,.009,-.47)}if(V){p("black",0,.552,.693,.111,.109,.031,-.21),p("ivory",0,.512,.721,.149,.096,.021,-.21);for(let oe=-2;oe<=2;oe++)p("black",.023*oe,.512,.731,.012,.039,.008,-.21)}M(I,V);let ne=0,D=0;for(const{g:oe}of d)ne+=oe.attributes.position.count,D+=((le=oe.index)==null?void 0:le.count)??oe.attributes.position.count;const L=new Mt,O=new Uint16Array(D),B=new ai(ne*3,3),ee=new hn(ne*4,4,!0),ie=new Un(ne*4,4),te=new hn(ne*4,4),J=new at,Z=oe=>Math.round(Math.sqrt(oe)*255);let ae=0,ce=0;for(let oe=0;oe<d.length;oe++){const{mat:de,g:ve,o:ye}=d[oe],Ce=de===I0.paint?-2:de===I0.chalk?-3:-1,Me=ye.joint??(oe<U?1:oe<W?2:oe<Q?3:0),{position:Pe,normal:Ie}=ve.attributes;J.set("#"+de[1]);const qe=Z(J.r),lt=Z(J.g),Ee=Z(J.b),f0=Math.round((de[2]||0)*100),Ye=ye.blink?7:ye.stop?6:de[3]||0;for(let vt=0;vt<Pe.count;vt++){const Vt=ae+vt;B.setXYZ(Vt,Pe.getX(vt),Pe.getY(vt),Pe.getZ(vt)),ee.setXYZ(Vt,Ie.getX(vt),Ie.getY(vt),Ie.getZ(vt)),ie.setXYZW(Vt,qe,lt,Ee,de[0]),te.setXYZW(Vt,Ce,Me,f0,Ye)}if(ve.index)for(const vt of ve.index.array)O[ce++]=ae+vt;else for(let vt=0;vt<Pe.count;vt++)O[ce++]=ae+vt;ae+=Pe.count}return L.setAttribute("position",B),L.setAttribute("normal",ee),L.setAttribute("tint",ie),L.setAttribute("params",te),L.setIndex(new st(O,1)),d.length=0,L}const R=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5","733442","d7aa32","212931","408e95","bbe4ed","c11a14","c89966","dadeda","e1bfa7","1f293c","e47829","476662","7b1526","3e7093","c89521","40824c","93487f","c64411","acbfd5","3a4a61","e55451","efd6c1","178289","85443b","c4d08a","a52c23","ffc05c","407c6f","cf9761","f8e2a2","15667a","622b31"].map(I=>new at("#"+I)),F=new WeakMap;function z(I,V){let Y=F.get(I);Y||(Y={time:V,speed:I.speed,until:-1},F.set(I,Y));const _=V-Y.time;return _<0||_>.25?Y.until=-1:_>0&&Y.speed-I.speed>1.1*_&&(Y.until=V+.21),Y.time=V,Y.speed=I.speed,I.speed<.16?1:Math.max(0,Math.min(1,(Y.until-V)/.09))}function A(){const I=R.length,V=[Object.create(null),Object.create(null)],Y=[],_=new kt({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,vertexShader:`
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
    ${t.fragmentShader}
    #undef main
    void main(){
     if(props.w<.5){bodySurface();return;}
     float facing=max(0.,dot(normalize(wn),normalize(cameraPosition-wp)));
     float intensity=props.w<2.5?3.+9.*facing*facing:props.w==4.?3.6:2.4;
     color=vec4(pigments.rgb*intensity,1.);
    }`});function X(D,L,O){const B=new I1(L,O,I);return B.name=D,B.count=0,B.visible=!1,B.instanceMatrix.setUsage(It),B.frustumCulled=!1,e.add(B),B}const K=c.material.clone();K.vertexShader=K.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const j=X("Skyway · contacts",c.geometry,K);function U(D,L){const O=V[+L];if(O[D.kind])return O[D.kind];const B=D.kind+(L?".near":".far"),ee=X("Skyway · "+B,S(D.kind,L),_),ie=te=>new b0(new Float32Array(te*I),te).setUsage(It);return ee.geometry.setAttribute("drive",ie(4)),ee.geometry.setAttribute("blink",new b0(new Int8Array(I),1).setUsage(It)),ee.geometry.setAttribute("payload",new b0(new Uint8Array(I),1).setUsage(It)),ee.instanceColor=ie(3),Y.push(ee),O[D.kind]=ee,ee}const W=new _e,Q=new Xt(0,0,0,"YXZ");function ne(D){D.visible=D.count>0,D.visible&&(D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0,D.geometry.attributes.drive.needsUpdate=!0,D.geometry.attributes.payload.needsUpdate=!0,D.geometry.attributes.blink.needsUpdate=!0))}return D=>{var O;const L=((O=t.uniforms.time)==null?void 0:O.value)??0;j.count=0;for(const B of Y)B.count=0;if(D){for(const B of D.traffic)if(B.visible){const ee=(D.x-B.x)**2+(D.y-B.y)**2+(D.z-B.z)**2,ie=U(B,ee<169),te=ie.count++;W.makeRotationFromEuler(Q.set(B.grade,B.yaw,B.lean)).setPosition(B.x,B.y,B.z),ie.setMatrixAt(te,W),ie.setColorAt(te,R[B.style]),ie.geometry.attributes.drive.setXYZW(te,Math.cos(B.spin),Math.sin(B.spin),Math.sin(B.bar),z(B,L)),ie.geometry.attributes.blink.setX(te,o(B,L)),ie.geometry.attributes.payload.setX(te,B.style%3),W.makeRotationFromEuler(Q.set(B.grade,B.yaw,0)).setPosition(B.x,B.y+.012,B.z),j.setMatrixAt(j.count++,W)}}ne(j);for(const B of Y)ne(B)}}let q,H,E,T;const N=r(),C=nl(e,t.uniforms),G=il(e,t.uniforms,R,z);function $(I,V,Y){if((I==null?void 0:I.phase)==="dismount"){if((T==null?void 0:T.station)!==I.station){const{station:ne,x:D,y:L,z:O,yaw:B,dir:ee,pedal:ie,spin:te,crank:J}=I;T={station:ne,x:D,y:L,z:O,yaw:B,dir:ee,pedal:ie,spin:te,crank:J,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return T.time=Y,T.ready=Y+1,I}if(I||!V||!T||Y<T.time)return T=null,I;const _=T.station,X=Math.cos(_.dockYaw),K=Math.sin(_.dockYaw),j=V.x-_.x,U=V.z-_.z,W=Math.abs(j*X-U*K),Q=Math.abs(j*K+U*X);return T.y<V.y+1.8&&W<.35&&Q<1||(T.clock||Y>=T.ready&&(W>zn.halfWidth+.25||Q>zn.halfLength+.25))&&(Vr(T,Math.min(.1,Y-T.time)),!T.lift)?(T=null,null):(T.time=Y,T)}return(I,V=0,Y,_)=>{var U,W;const X=(U=I==null?void 0:I.bike)!=null&&U.sky?I.bike:null,K=(W=I==null?void 0:I.fleet)==null?void 0:W.bikes;if(K)for(let Q=0;Q<y.length;Q++)K[Q]===X?y[Q].root.visible=!1:x(y[Q],K[Q]);q&&(q.root.visible=!1),H&&(H.root.visible=!1);const j=$(X,I==null?void 0:I.p,V);N(j),C(X,Y),X!=null&&X.traffic?(E??(E=A()))(X):E==null||E(null),G(X,V,Y,_),j&&x(j.pedal?q??(q=l()):H??(H=v(y[1])),j)}}const xo=new fe;function i0(e,t,n,d,g,b){const p=2*Math.PI*g/4,i=Math.max(b-2*g,0),s=Math.PI/4;xo.copy(t),xo[d]=0,xo.normalize();const h=.5*p/(p+i),c=1-xo.angleTo(e)/s;return Math.sign(xo[n])===1?c*h:i/(p+i)+h+h*(1-c)}class ro extends zt{constructor(t=1,n=1,d=1,g=2,b=.1){const p=g*2+1;if(b=Math.min(t/2,n/2,d/2,b),super(1,1,1,p,p,p),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:d,segments:g,radius:b},p===1)return;const i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;const s=new fe,h=new fe,c=new fe(t,n,d).divideScalar(2).subScalar(b),m=this.attributes.position.array,u=this.attributes.normal.array,o=this.attributes.uv.array,k=m.length/6,w=new fe,f=.5/p;for(let a=0,l=0;a<m.length;a+=3,l+=2)switch(s.fromArray(m,a),h.copy(s),h.x-=Math.sign(h.x)*f,h.y-=Math.sign(h.y)*f,h.z-=Math.sign(h.z)*f,h.normalize(),m[a+0]=c.x*Math.sign(s.x)+h.x*b,m[a+1]=c.y*Math.sign(s.y)+h.y*b,m[a+2]=c.z*Math.sign(s.z)+h.z*b,u[a+0]=h.x,u[a+1]=h.y,u[a+2]=h.z,Math.floor(a/k)){case 0:w.set(1,0,0),o[l+0]=i0(w,h,"z","y",b,d),o[l+1]=1-i0(w,h,"y","z",b,n);break;case 1:w.set(-1,0,0),o[l+0]=1-i0(w,h,"z","y",b,d),o[l+1]=1-i0(w,h,"y","z",b,n);break;case 2:w.set(0,1,0),o[l+0]=1-i0(w,h,"x","z",b,t),o[l+1]=i0(w,h,"z","x",b,d);break;case 3:w.set(0,-1,0),o[l+0]=1-i0(w,h,"x","z",b,t),o[l+1]=1-i0(w,h,"z","x",b,d);break;case 4:w.set(0,0,1),o[l+0]=1-i0(w,h,"x","y",b,t),o[l+1]=1-i0(w,h,"y","x",b,n);break;case 5:w.set(0,0,-1),o[l+0]=i0(w,h,"x","y",b,t),o[l+1]=1-i0(w,h,"y","x",b,n);break}}static fromJSON(t){return new ro(t.width,t.height,t.depth,t.segments,t.radius)}}const Dn=Math.PI,v0=2*Dn,cl=(...e)=>new fe(...e),ll=["Pelvis","Chest","Head","L thigh","L shin","L foot","R thigh","R shin","R foot","L arm","L forearm","L hand","R arm","R forearm","R hand"];function ki(e=3209){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Tt(e,t,n){const d=[],g=[],b=[];for(let i=0;i<=t;i++)for(let s=0;s<=e;s++){const h=s/e,c=i/t,[m,u,o,k=h,w=c]=n(h,c);if(d.push(m,u,o),g.push(k,w),s&&i){const f=i*(e+1)+s;b.push(f-e-2,f-e-1,f,f-e-2,f,f-1)}}const p=new Mt;return p.setAttribute("position",new Ke(d,3)),p.setAttribute("uv",new Ke(g,2)),p.setIndex(b),p.computeVertexNormals(),p}function S1(e,t){const n=Math.min(e.length-2,Math.floor(t*(e.length-1))),d=t*(e.length-1)-n;return Array.from({length:Math.max(e[n].length,e[n+1].length)},(g,b)=>Y0.lerp(e[n][b]??0,e[n+1][b]??0,d))}function zs(e,t){const d=document.createElement("canvas");d.width=d.height=512;const g=d.getContext("2d"),b=g.createImageData(512,512),p=ki(e);for(let s=0;s<b.data.length;s+=4){const h=s/4%512,c=s/4/512|0,m=174+60*p()+14*Math.sin(h*1.57+c*.54)+10*Math.sin(c*1.57)-(h%32<1||c%32<1?16:0);b.data.set([m,m,m,255],s)}g.putImageData(b,0,0);for(let s=0;s<4500;s++){g.fillStyle=p()<.7?"rgba(22,19,17,.39)":"rgba(255,255,255,.63)";const h=p()*512,c=p()*512;if(g.fillRect(h,c,p()*1.3,1+p()*3),t&&s%28===0){g.fillStyle="rgba(20,31,36,.64)";for(let m=0;m<38;m++)g.fillRect(h+(p()-.5)*p()*25,c+(p()-.5)*p()*37,1+p()*3,p()*6)}}const i=new Co(d);return i.wrapS=i.wrapT=Sa,i.anisotropy=4,i}function fl(e){const t=zs(201,!1),n=zs(523,!0),d=(b,p,i,s=0,h=null,c={})=>new si({name:b,color:p,roughness:i,metalness:s,map:h,side:F0,...c}),g=(b,p,i=.59,s=t)=>d(b,p,i,0,s,{bumpMap:s,bumpScale:62e-5,roughnessMap:s});return{face:d("Lan · complexion",16777215,.67,0,e,{vertexColors:!0,bumpMap:t,bumpScale:13e-5}),glint:d("Corneal reflection",10862276,.23,0,null,{emissive:7702404}),neck:d("Throat",12090204,.78,0,null,{vertexColors:!0,bumpMap:t,bumpScale:12e-5}),skin:d("Skin",13077875,.71),nail:d("Nail bed",13735812,.48),lip:d("Lip seam",7486514,.65),hair:d("Black hair",1117969,.57),silk:d("Sheen",2169114,.49),strand:d("Flyaway",2167830,.54),coat:g("Petrol shell",3294539,.73),web:g("Harness",2631466,.68),cloth:g("Padded twill",4279124,.85),orange:g("Rescue orange",12931100,.78,n),rubber:d("Elastomer",1251613,.66),rim:d("Piping",5858920,.41,.2),alloy:d("Weathered titanium",8751238,.35,.68),body:d("Graphite",2699576,.35,.48),copper:d("Copper",13926726,.3,.65),tape:g("Reflective trim",11651506,.28),red:d("Cable",12793878,.42),lamp:d("Optical status",9240575,.19,0,null,{emissive:322559,emissiveIntensity:1.7}),glass:d("Black ceramic",528914,.18,.24)}}function pl(e,t,n=!1){const d=new Dt;d.name="Lan Nguyen";const g=ll.map((a,l)=>{const v=new Dt;return v.name=a,v.userData.joint=l,d.add(v),v}),b=new Map,p=ki(),i=t>0;let s,h;function c(a,l){s=a,h=l}function m(a,l,v=[0,0,0],r=[0,0,0]){l.rotateX(r[0]||0),l.rotateY(r[1]||0),l.rotateZ(r[2]||0),l.translate(...v);const x=[s,h,a].join("/");if(b.has(x)||b.set(x,[]),n&&!l.index){const y=l.attributes.position.count,M=y>65535?new Uint32Array(y):new Uint16Array(y);for(let P=0;P<y;P++)M[P]=P;l.setIndex(new st(M,1))}b.get(x).push(!n&&l.index?l.toNonIndexed():l)}function u(a,l,v,r,x=i?22:12){m(a,new Nt(1,x,Math.max(6,x>>1)).scale(...v),l,r)}function o(a,l,v,r=0,x){const y=r?new ro(...v,i?2:1,r):new zt(...v);m(a,y,l,x)}function k(a,l,v,r=i?6:4,x){const y=new L0(l.map(M=>cl(...M)));m(a,new un(y,x??(l.length===2?1:(l.length-1)*(i?5:3)),v,r,!1))}function w(a,l,v=0,r=i?40:20,x=null){const y=(l.length-1)*(i?3:x?2:1);m(a,Tt(r,y,(M,P)=>{const[S,R,F,z=0,A=0]=S1(l,P),q=v0*M,H=v*(.64*Math.sin(.147*S+3*Math.cos(q)+.65*Math.sin(7*q))+.36*Math.sin(q*12+.065*S)),E=[A-(R+H)*Math.sin(q),S,z-(F+H)*Math.cos(q),2*M,P];return x&&x(E,S,q),E}))}function f(){for(const[a,l]of b){const[v,r,x]=a.split("/"),y=Do(l);if(y.scale(.001,.001,.001),x==="neck"){const P=y.attributes.position,S=[];for(let R=0;R<P.count;R++){const F=P.getY(R),z=Math.abs(P.getX(R)),A=1-.45*Y0.smoothstep(F,.468,.529)-.1*Y0.smoothstep(z,.056,.082);S.push(A,A,A)}y.setAttribute("color",new Ke(S,3))}const M=new Ve(y,e[x]);M.name=a,M.userData={part:v,finish:x},M.castShadow=!0,M.receiveShadow=!0,g[+r].add(M),l.forEach(P=>P.dispose())}return b.clear(),{root:d,bones:g,materials:e}}return{set:c,put:m,sphere:u,box:o,cable:k,loft:w,finish:f,r:p,high:i}}const{sin:Se,cos:nt,PI:Ge,abs:Fo}=Math,mt=2*Ge,U1=(...e)=>new fe(...e),Ze=(e,t)=>Array.from({length:e},(n,d)=>t(d)),ul={steel:[10726578,.27,.83],nickel:[14013898,.2,.72],graphite:[3423810,.35,.56],lacquer:[1053720,.146,.34],glass:[1521206,.16,.31],black:[1054234,.63],rubber:[2237219,.72],patina:[4353385,.47,.55],gold:[14193477,.27,.77],copper:[12016172,.31,.76],ceramic:[14934745,.29,.09],milk:[15656919,.51],saffron:[15233316,.33,.18],signal:[14629404,.36],mint:[7401184,.24,.2,3538881],fire:[16761678,.3,.12,16736295],plum:[9983185,.29,.11],denim:[3294293,.76],band:[5534068,.8],rib:[1845552,.79],carbon:[4477526,.5,.31],chalk:[14078653,.79],rain:[2179141,.55],tape:[12833477,.34,.29],orange:[14962972,.6],strap:[3027765,.83]},dl=["Soft-Halo","Cassette","Ceramic","DANCO","Isolator","Forearm","Cuff","Tee","Storm"];function hl(e){const t=new Dt,n=new Map,d=new Map;t.name=dl[e];let g=new _e,b=t.name;function p(a,l,v,r){const x=g,y=b;g=g.clone().multiply(new _e().makeRotationFromEuler(new Xt(...v)).setPosition(...l)),b=a,r(),g=x,b=y}function i(a,l,v=[0,0,0],r=[],x=[1,1,1]){const y=new _e().makeRotationFromEuler(new Xt(...r)).scale(U1(...x)).setPosition(...v);l.applyMatrix4(y.premultiply(g)),l.index||l.setIndex(Ze(l.attributes.position.count,P=>P));const M=b+"/"+a;n.has(M)||n.set(M,[]),n.get(M).push(l)}const s=(a,l,v,r=0,x)=>i(a,r?new ro(...v,1,r):new zt(...v),l,x),h=(a,l,v,r)=>i(a,new Nt(1,20,14),l,r,v);function c(a,l,v,r,x=48,y=[0,0,0]){i(a,new ot(v,v,r,x).rotateX(Ge/2),l,y)}function m(a,l,v,r,x,y=mt){i(a,new q0(v,r,9,Math.max(8,Math.ceil(72*y/mt)),y),l,x)}function u(a,l,v,r,x=!1){const y=new L0(l.map(M=>U1(...M)));if(i(a,new un(y,r??(l.length===2?1:l.length*4),v,8)),x)for(const M of[l[0],l.at(-1)])h(a,M,[v,v,v])}function o(a,l,v,r,x,y,M=0){const P=(x-y)*nt(M)*.5,S=(x-y)*Se(M)*.5;u(a,[[l-P,v-S,r],[l+P,v+S,r]],y/2,1,!0)}function k(a,l,v,r=1.2){c("black",[a,l,v],r*1.19,r*.22,20),c("steel",[a,l,v+r*.155],r,r*.22,20),c("black",[a,l,v+r*.28],r*.52,r*.1,6)}const w={group:p,put:i,box:s,bulb:h,disc:c,ring:m,line:u,slit:o,bolt:k};[ml,vl,Ps,Ps,gl,bl,xl,Ss,Ss][e](w,e);for(const[a,l]of n){const[v,r]=a.split("/"),x=Do(l);if(x.scale(.001,.001,.001),!d.has(r)){const[M,P,S=0,R=0]=ul[r];d.set(r,new si({name:r,color:M,roughness:P,metalness:S,emissive:R,emissiveIntensity:R?1.4:1,side:F0}))}const y=new Ve(x,d.get(r));y.name=a,y.userData.part=v,t.add(y),l.forEach(M=>M.dispose())}const f=new vn().setFromObject(t,!0).getCenter(U1());for(const a of t.children)a.geometry.translate(-f.x,-f.y,-f.z);return t}function ml({put:e,line:t,group:n,box:d,disc:g,bolt:b,slit:p}){const i=(h,c,m=0)=>[Se(h)*(84+m),c+8*nt(h)-6*nt(2*h),nt(h)*(97+m)],s=[[-9,2],[-12,1],[-13,-1],[-12,-4],[-9,-6],[-4,-7],[5,-7],[10,-6],[12,-4],[13,-1],[12,1],[9,2],[-9,2]];e("band",Tt(128,12,(h,c)=>{const[m,u]=S1(s,c);return i(h*mt,m,u)}));for(const h of[-10,10])t("rib",Ze(85,c=>i(c*mt/84,h,2)),1.6,150);for(const h of[-1,1]){for(let c=0;c<60;c++)t("tape",[i(c*.047*h,8,2),i((c+.56)*.047*h,8,2)],.31);for(let c=0;c<7;c++){const m=h*(.25+c*.419);n("Liner",i(m,0,-8),[0,m,0],()=>{d("rib",[0,0,0],[21,18,6],3);for(const u of[-4,4])g("gold",[u,0,-3],2.86,1.2,24)})}n("Hinge",i(1.48*h,0,0),[0,h*1.48,0],()=>{d("graphite",[0,0,1],[38,28,10],4),d("nickel",[0,0,6],[32,23,5],2),d("black",[0,0,8],[22,18,4],2);for(const c of[-2,-1,0,1,2])d(c===-2?"mint":"steel",[c*3,0,10],[1.5,12,1])});for(const c of[-4,-1,2])t(c===-4?"patina":"gold",Ze(33,m=>i(h*(.18+1.13*m/32),c+2*Se(m*.24),2.3)),.52,48)}t("black",[[91,-7,12],[104,-15,20],[112,-36,41],[95,-48,66],[62,-29,83],[48,-6,81]],2.15,67),t("saffron",[[91,-7,12],[103,-15,20],[109,-36,41],[94,-45,65],[61,-27,82],[48,-6,81]],.85,67),n("Buckle",[0,-14,-97],[0,Ge,0],()=>{d("black",[0,0,0],[38,26,9],4);for(const h of[-1,1])d("graphite",[h*10,0,5],[17,25,6],2);d("saffron",[0,0,8],[11,12,4],1.7)}),n("Receiver",[0,2,98],[],()=>{d("rib",[0,0,1],[58,31,8],4),d("ceramic",[0,0,6],[54,28,10],4.6),d("graphite",[0,0,11],[36,17,3],1.5),d("black",[0,0,12],[35,15,2],1),p("mint",-6,0,13,13,2);for(let h=0;h<4;h++)g("nickel",[4+h*2.4,0,13],.64,.38,12);for(const h of[-22,22])b(h,0,11)})}function vl({group:e,put:t,disc:n,ring:d,box:g,line:b,bolt:p,slit:i}){const s=(h,c,m,u=112)=>[u*nt(h),c+u*Se(h),m];for(const h of[-10,10])b("steel",Ze(49,c=>s(c*Ge/48,66,h)),2.5,80);t("rubber",Tt(80,28,(h,c)=>s(.16+h*(Ge-.32),66,Se(c*mt)*18,105+nt(c*mt)*8+Se(h*117)*.45)));for(const h of[-16,16])b("copper",Ze(49,c=>s(.19+c*(Ge-.38)/48,66,h,107)),.98,64);for(const h of[-1,1])e(h===1?"Tape":"Monitor",[h*91,0,0],[0,h*Ge/2,0],()=>{t("rubber",Tt(152,32,(c,m)=>{const u=c*mt,o=m*mt,k=11+Se(u*43+Se(u*7))*.54;return[(32+nt(o)*k)*nt(u),(43+nt(o)*k)*Se(u),-3+14*Se(o)]})),g("rib",[0,0,6],[60,76,6],3);for(let c=-7;c<=7;c++)g("black",[0,c*4,2.92],[38-Fo(c)*2,1.2,.2]);g("graphite",[0,0,21],[86,108,29],13),g("black",[0,0,32],[79,101,18],9),g("saffron",[0,0,39],[76,97,12],6),g("rubber",[0,0,45],[66,86,4],2);for(const c of[-1,1]){for(const m of[-1,1])p(c*28,m*37,47,1.65);b("graphite",[[c*43,0,23],[c*45,28,23],[c*35,56,22],[c*16,64,22],[0,65,22]],4),n("steel",[c*42,0,24],7,4,32,[0,Ge/2,0])}g("graphite",[0,67,22],[34,21,12],3);for(let c=-2;c<3;c++)g("black",[c*5,67,28],[3,12,1]);if(h===1){g("graphite",[0,4,47.5],[61,51,3],1.5),g("glass",[0,9,49],[55,30,3],1.5);for(const c of[-13,13])n("black",[c,9,51],11.5,1.5),d("copper",[c,9,52],8,1.8),n("milk",[c,9,52],5,1,12),n("black",[c,9,52.6],2.6,1,6);i("gold",0,-2,51,32,1);for(let c=-2;c<=2;c++)g(c===1?"signal":"nickel",[c*9,-15,50],[7,7,4],1);for(let c=0;c<12;c++)g(c<4?"mint":"carbon",[c*3.6-20,-30,47.1],[2,3+c*.42,.4]);n("gold",[14,-55,21],4,8,16,[Ge/2,0,0]),b("black",[[14,-58,21],[22,-77,21],[50,-83,15],[65,-70,10]],2),b("saffron",Ze(157,c=>[60+5*nt(c*mt/12)+8*Se(c*Ge/156),-70+c*.31,10+5*Se(c*mt/12)]),1.58,240),b("black",[[65,-21.64,10],[60,-7,9],[51,-4,12],[38,-10,13]],2.15,38)}else{n("graphite",[0,0,47],31,3);for(let c=0;c<6;c++)d(c===5?"gold":"black",[0,0,49],8+c*4,1);n("saffron",[0,0,49],6,3);for(const c of[-35,35])i("steel",0,c,47,28,2)}})}function Ps({group:e,put:t,disc:n,ring:d,line:g,box:b,bolt:p,slit:i},s){const h=s===3,c=h?"lacquer":"ceramic",m=h?"steel":"gold",u=h?"fire":"mint";for(const[o,k,w,f]of[["graphite",15,-1.9,1.4],[m,15.4,-1.1,.6],["black",15.1,0,1.6],[c,15.1,1.25,1.2],["graphite",13.2,1.95,.42],[c,12.65,2.32,.66]])n(o,[0,0,w],k,f,96);d(c,[0,0,1.19],14.88,.72),d(m,[0,0,2.5],12.41,.25),n("ceramic",[0,0,-2.55],13.8,.25);for(const o of[4,6,8,10,12])d("gold",[0,0,-2.7],o,.18);for(let o=0;o<72;o++){const k=o*mt/72;b("steel",[15.07*Se(k),15.07*nt(k),-.03],[.39,.24,1.21],0,[0,0,-k]),o%3===0&&n("gold",[11*Se(k),11*nt(k),-2.75],.4,.24,12),o%18===0&&p(14*Se(k+.17),14*nt(k+.17),1.93,.5)}for(let o=0;o<4;o++)d(o===1?u:m,[0,0,2.7],10.85,.165,[0,0,o*Ge/2+.14],Ge*.414);if(h){for(const[o,k]of[[.68,"nickel"],[.17,"fire"]])g(k,[[-3.6,-4.4,2.72],[-3.6,4.4,2.72]],o),g(k,[[-3.6,4.4,2.72],[.8,4.4,2.72],[4,2.65,2.72],[4.3,0,2.72],[4,-2.65,2.72],[.8,-4.4,2.72],[-3.6,-4.4,2.72]],o);for(const o of[-1,1])i("gold",.1,0,2.77,4.9,.5,o*.91);for(let o=0;o<15;o++)b(o<4?"fire":"steel",[o*.62-4.34,-7.4,2.68],[.31,o%5?.85:1.42,.11])}else{b("graphite",[0,7.94,2.69],[4.1,1.12,.4],.19),b("saffron",[.95,7.94,2.91],[1.8,1.12,.52],.18),n("patina",[0,0,2.65],6.9,.2),n("black",[0,0,2.79],5.9,.18);for(let o=0;o<7;o++)i(o===3?"mint":"ceramic",o*1.2-3.6,0,2.95,1.32+Se(o*Ge/6)*5.8,.66,Ge/2);for(let o=0;o<4;o++)n("graphite",[o*1.1-1.65,-8.43,2.65],.24,.09,12)}for(const o of[-1,1])e(o===-1?"A":"B",[o*4.1,-13.25,-1.46],[],()=>{b("graphite",[0,0,0],[6.8,4.2,2.25],.68),b(m,[0,-1.6,.26],[5.8,2,1.7],.35);const k=(w,f,a=0)=>[w+(h?.58:2.1)*Se(Ge*f)**2+f*(h?-1.2:1.7),-2.1-f*((h?10:13)+o*1.8),a-1.37*Se(mt*f)+.6*f];t(h?"black":"copper",Tt(4,32,(w,f)=>k(5.3*(w-.5),f)));for(let w=-3;w<4;w++)g(m,Ze(17,f=>k(w*.65,f/16,.05)),.096,32),b("gold",k(w*.65,1,.09),[.41,1.7,.15])})}function gl({box:e,group:t,disc:n,ring:d,slit:g,line:b,bolt:p}){e("black",[0,0,0],[76,111,25],11),e("steel",[0,0,-8],[71,108,15],7),e("carbon",[0,0,6],[70,106,18],8),e("graphite",[0,0,13],[64,101,9],4),e("rubber",[0,-5,17.5],[54,75,3],1.4),e("black",[0,26,19],[53,27,4],2),e("glass",[0,26,21],[48,21,2],1);for(let i=-7;i<8;i++)e(Fo(i)<2?"mint":"patina",[i*2.8,26,22.25],[1.6,1.5+11*Math.exp(-i*i*.11),.45]);for(let i=0;i<9;i++)e(i%2?"rubber":"graphite",[0,-41+4*i,19],[49,3.4,4],1,[.17,0,0]);e("black",[0,-1,20],[51,19,3],1.4),g("steel",0,-1,21,45,8),g("rubber",0,-1,22,40,5),e("plum",[9,-1,25],[21,14,9],3);for(let i=-2;i<3;i++)e("black",[9+i*2.7,-1,29.5],[1,9,1]);for(const i of[-1,1]){for(const s of[-1,1])p(26*i,45*s,17.6,2);for(let s=-6;s<7;s++)e("black",[i*36,5*s,3],[5,2.8,17],1);e("saffron",[i*31,-28,15],[5,22,5],2)}for(let i=0;i<8;i++)e(i<3?"fire":"black",[-17+4.5*i,45,18],[2.7,4,.8]);t("Dial",[19,57,0],[-Ge/2,0,0],()=>{n("black",[0,0,0],9,12),d("gold",[0,0,4],8.7,.95),n("graphite",[0,0,9],8,9);for(let i=0;i<26;i++)e("steel",[8*nt(i*mt/26),8*Se(i*mt/26),9],[.8,.8,7]);g("fire",3.4,0,13.32,6,1.5)}),d("steel",[-22,56,0],7,1.7),b("copper",[[-24,58,0],[-36,66,-2],[-54,52,0],[-55,12,3],[-49,2,3],[-43,18,3],[-46,44,2],[-33,62,-2],[-22,57,0]],2.25,63,!0),e("plum",[-48,47,-1],[13,9,9],2,[0,0,-.35]),e("black",[0,0,-17],[31,92,5],2),e("steel",[0,5,-21],[26,84,6],2),e("rubber",[0,0,-24],[19,54,1])}function bl({group:e,put:t,box:n,disc:d,ring:g,bulb:b,line:p,bolt:i,slit:s}){const h=(c,m,u,o)=>d(c,[0,m,0],u,o,48,[Ge/2,0,0]);for(const[c,m,u,o]of[["graphite",125,23,234],["steel",211,44,19],["black",233,49,30],["graphite",250,47,5],["gold",218,45,4],["graphite",18,34,22],["copper",3,31,10],["black",-7,32,11],["steel",-15,31,5]])h(c,m,u,o);for(let c=0;c<20;c++){const m=c*mt/20;n("rubber",[48*Se(m),234,48*nt(m)],[9,26,6],2,[0,m,0]),d("black",[39*Se(m),252.9,39*nt(m)],3,1,8,[Ge/2,0,0])}h("black",253,31,3),h("steel",255,24,2),h("rubber",257,21,2);for(const c of[-1,1]){const m=c===1?"saffron":"carbon";p("steel",[[c*26,29,0],[c*38,205,0]],8),p("graphite",[[c*34,138,0],[c*39,202,0]],11),p("gold",[[c*34,135,0],[c*34,141,0]],12);for(const o of[-1,1])p(o===1?"black":"signal",[[c*23,8,o*8],[c*40,63,o*9],[c*42,92,o*13],[c*41,150,o*25],[c*22,216,o*22]],3.5);for(let o=0;o<6;o++)n("black",[c*34,140+o*8,-4],[23,3,21],1.5);const u=(o,k,w=0)=>{const f=(.18+o*1.07)*c,a=42+k*150+Se(o*Ge)*12+k*o*7,l=30+k*14+Se(k*Ge)*5+w;return[Se(f)*l,a,nt(f)*l]};t(m,Tt(24,22,u));for(const o of[0,1])p("steel",Ze(13,k=>u(o,k/12)),1.74);for(const o of[0,1])p("graphite",Ze(13,k=>u(k/12,o)),2);for(const o of[.07,.83,.89])p("black",Ze(13,k=>u(k/12,o,.6)),2);for(const o of[.15,.75])i(...u(.22,o,.2),2.3);p("steel",[[c*12,26,-24],[c*17,192,-32]],8),p(c===1?"saffron":"patina",[[c*12,26,-24],[c*15,121,-31]],10)}n("rubber",[0,114,29],[16,171,15],4,[-.079,0,0]);for(let c=0;c<20;c++)n(c<6?"mint":"steel",[0,50+c*6.5,32+c*.53],[11,2.5,3]);n("rubber",[0,-49,0],[77,76,37],16),n("carbon",[0,-51,12],[69,69,25],10),n("saffron",[2,-51,24],[53,51,6],3,[0,0,.08]);for(const c of[-1,1])for(const m of[-1,1])i(20*c,-51+m*18,27,2);d("graphite",[0,-50,27],14,3),g("gold",[0,-50,29],11,1.8);for(let c=-2;c<=2;c++)s(c===-2?"mint":"black",0,-50+c*2.9,29.6,14,1.6);for(let c=0;c<5;c++){const m=c===4,u=[.95,1,.91,.75,.88][c],o=(c-1.5)*.08;e("Digit "+(c+1),m?[-33,-33,-3]:[(c-1.5)*19.4,-86+3*Fo(c-1),2],[m?.19:.1,m?.56:o,m?-.87:o],()=>{function k(w){const f=[36,27,21][w]*u;w>2||e("Digit "+(c+1),[0,0,0],[w===0?.02:m?.37:.26+c*.053,0,m&&w?.25:0],()=>{const a=(m?20:17)-w*1.3;d("graphite",[0,0,0],a*.51,a,20,[0,Ge/2,0]);for(const l of[-1,1])d("gold",[l*a*.5,0,0],a*.29,1.1,12,[0,Ge/2,0]);n("black",[0,-f*.52,0],[a*.8,f-2,a*.83],5),n(w===2?"carbon":"ceramic",[0,-f*.52,3.8],[a*.94,f*.71,a*.6],4);for(const l of[-1,1])p("copper",[[l*3,1,8],[l*3,-f*.5,9],[l*3,-f,6]],.92);w<2?e("Digit "+(c+1),[0,-f,0],[],()=>k(w+1)):b("rubber",[0,-f,0],[a*.43,7,a*.44])})}k(0)})}}function xl({line:e,box:t,bulb:n,group:d,disc:g,ring:b}){const p=[[-2,15,0],[-6,18,0],[-12,16,-1],[-14,8,-2],[-11,-.8,-3],[-7,-10,-2],[-2,-14,0],[3,-15,2],[6,-11,3],[5,-7,3]];e("nickel",p,.86,108),e("gold",p.map(([i,s,h])=>[i,s,h+.65]),.31,108),d("Driver",[4.8,-6,3],[.17,0,-.32],()=>{n("ceramic",[0,0,0],[3.9,6,3.3]),g("graphite",[0,1,3.14],2.18,.58),b("gold",[0,1,3.39],2,.28);for(let i=-1;i<2;i++)for(let s=-1;s<2;s++)g("black",[i*.81,1+s*.82,3.44],.23,.08,8);g("mint",[0,-2,3.14],.42,.3)}),d("Counterweight",[-1.5,13.5,0],[.23,.15,.27],()=>{n("graphite",[0,-2,0],[2.52,4.2,2.37]),n("ceramic",[0,1,0],[2.91,4.6,2.76]),b("gold",[0,-2,0],2.37,.23,[Ge/2,0,0]);for(let i=-1;i<2;i++)t(i===0?"mint":"gold",[i*.94,1,2.68],[.39,2.6,.12])})}function Ss({put:e,line:t,box:n,group:d,bolt:g},b){const p=b===8,i=p?"rain":"chalk",s=p?"strap":"band",h=[[0,214,125],[9,216,126],[58,207,126],[90,218,126],[153,189,108],[222,179,115],[271,174,119],[323,192,126],[382,202,136],[448,210,126],[486,217,114],[515,200,98],[538,155,84],[558,90,77],[564,76,68]],c=(u,o,k=0)=>{const[w,f,a]=S1(h,o),l=Se(u*1.7+Se(u*3))*19,v=p?1:.87,r=2.8*Se(10*u+Se(w*.03))*Se(o*Ge)**2+1.7*Se(18*u-.015*w)+3.3*Se(w*.09+5*Se(1.65*u))*Math.exp(-((o-.24)**2)*24),x=.85*Se(28*u+w*.04);return[(f*v+k+r+x)*Se(u),w+12*nt(2*u)*(1-o)-Math.max(0,nt(u))**6*o**8*(p?19:51),(a+k+r*1.25+x)*nt(u)+l*.42*Se(Ge*o)]};e(i,Tt(140,84,(u,o)=>c((u-.5)*mt,o)));for(const u of[.007,.027,.043])t(s,Ze(97,o=>c(o*mt/96,u,1.4)),1.36,172);function m(u,o,k=0){const[w,f,a]=c(u,1),l=(p?9:5)*Se(o*3.14)+k+o*(p?14:3);return[w+l*Se(u),f+o*(p?74-29*nt(u):16),a+l*nt(u)]}e(p?"rain":"rib",Tt(128,10,(u,o)=>m(u*mt,o)));for(const u of[0,.91,1])t(p?u===.91?"orange":"strap":"rib",Ze(97,o=>m(o*mt/96,u,1.5)),2.1,140);for(const u of[-1,1]){for(const k of[0,Ge])t(s,Ze(31,w=>c(k+u*(1.54-.73*w/30),.55+.45*w/30,1)),1.66,73);t(s,Ze(42,k=>c(u*(1.52+.08*Se(k*.19)),.01+.57*k/41,1.2)),2.54,72);const o=p?[[0,48,45],[19,47,44],[55,47,47],[60,58,56],[99,62,53],[178,67,58],[220,71,65],[256,64,62],[293,75,67],[365,81,75],[434,85,80],[480,95,77],[527,85,66],[555,61,50],[571,22,28],[575,0,0]]:[[0,76,58],[9,76,59],[48,83,64],[116,92,75],[143,82,70],[172,61,49],[194,31,26],[198,0,0]];d(u>0?"Left sleeve":"Right sleeve",[u*172,p?-29:319,0],[0,0,u*(p?.19:.38)],()=>{function k(f,a,l=0){const[v,r,x]=S1(o,a),y=u*(p?116:72),M=Se(a*Ge)**2,P=3.5*Se(v*.096+4*Se(f)+2*nt(f*2))*M+1.33*Se(9*f-v*.051);return[y+(r+l+P)*Se(f),v,(x+l+P)*nt(f)-17*M]}const w=(f,a,l,v)=>e(f,Tt(64,Math.ceil((l-a)*56),(r,x)=>k(mt*r,a+(l-a)*x,v)));if(w("rib",0,.134,0),w(p?"rain":"denim",.134,.45,0),w(p?"tape":"band",.45,.501,0),p)w("orange",.501,.616,0),w("rib",.616,.678,0),w("orange",.678,1,0);else if(w("denim",.501,1,0),u===-1){e("strap",Tt(20,20,(f,a)=>k(-.35+.81*f,.57+.21*a,2.5)));for(let f=0;f<3;f++)t(f===0?"tape":"signal",Ze(8,a=>k(-.21+.5*a/7,.61+f*.047,4)),2,16)}for(const f of[.01,.12,.45,.501])t("strap",Ze(45,a=>k(a*mt/44,f,1.8)),1.68,84);for(const f of[.52,2.78])t("strap",Ze(32,a=>k(f*u,a*.84/31,2.1)),1.47,64)})}if(p){const u=Ze(57,f=>c(0,f/56,5)).concat(Ze(10,f=>m(0,(f+1)/10,5)));t("rib",u,10,130),t("steel",u.map(([f,a,l])=>[f,a,l+8]),2.7,110);for(const f of[-1,1]){t("strap",Ze(48,l=>c(f*.14,l/47,4)),3.1,83),t("tape",Ze(30,l=>c(f*(.153+l*.031),.737+.024*l/29,4)),4,64);const a=(l,v,r=7)=>c(f*(.23+.69*l),v*.183+.157+l*.036,r);e("strap",Tt(28,18,a)),e("rain",Tt(28,12,(l,v)=>a(l,.78+v*.26,12)));for(const l of[0,.8,1])t("strap",Ze(22,v=>a(v/21,l,14)),2.82,48);for(const l of[.18,.8])g(...a(l,.866,15),3.2);if(f===1){const l=a(.79,.14,9);n("rubber",l,[18,11,6],3);for(let v=0;v<3;v++)n("steel",[l[0]-5+v*5,l[1],l[2]+3],[1.3,5,1])}}const[o,k,w]=c(0,.775,14);n("steel",[o,k,w],[14,20,12],3),n("orange",[o,k-22,w+6],[12,42,8],3),t("strap",[c(-.35,.642,2),c(-.35,.635,21),c(-.37,.594,21),c(-.37,.588,2)],5),t("orange",Ze(13,f=>c(-.41+.07*f/12,.619,24)),1.7,18);for(let f=0;f<7;f++)t(f===0?"orange":"tape",Ze(19,a=>c(Ge+(a/18-.5)*1.25,.649-f*.016,3)),1.6,32)}for(const u of[!1,!0]){const o=u?Ge:.53,k=u?2.21:1,w=(f,a)=>c(o+k*f,.609+k*a,4);for(let f=-4;f<=4;f++){const a=Fo(f)>2?p?"orange":"signal":p?"tape":"denim",l=.0134*(5-Fo(f));t(a,Ze(10,v=>w(f*.043+(v/9-.5)*.047,l*(v/4.5-1))),2.22*k,17)}t(p?"tape":"rib",Ze(18,f=>w((f/17-.5)*.406,-.081)),1.9*k,35)}}function yl(e,t){const n=[];function d(g,b,p,i,s,h=!1){const c=[],m=new fe(g,b,p),u=[];function o(F,z="17242a",A=.36,q=0,H=.38){u.push([F.attributes.position.count,-2-H]),F.rotateY(i),F.translate(g,b,p),c.push({g:F,mat:[q?10:A>.4?11:12,z,A,q],gain:1,o:{}})}const k=(F,z,A,q,H,E,T,N,C)=>o((Math.min(F,z,A)<.005?new zt(F,z,A):new ro(F,z,A,1,Math.min(.004,F*.15,z*.15,A*.15))).translate(q,H,E),T,N,C),w=h?.224:s===3?.138:.3,f=h?.159:s===3?.13:.19,a=f*.5,l=(F,z,A,q,H,E,T=.73)=>o(new ot(q,q,H,24).translate(F,z,A),E,T),v=(F,z,A)=>o(new un(new L0(F.map(q=>new fe(...q))),24,z,7),A,.06,0,.59);s===4&&k(.17,1.02,.16,0,-.51,0,"657974",.71),k(w,.032,f,0,.016,0),k(w-.01,.002,f-.01,0,.033,0,"c29253",.77),k(w-.014,.006,f-.014,0,.037,0,"4a5961",.5),k(w*.76,.008,.002,0,.018,a,"060b11"),k(w*.69,.002,.002,0,.018,a+.001,"80fff9",0,2);for(const F of[-1,1])for(const z of[-1,1])l(F*(w/2-.016),.04,z*(a-.016),.0032,.0015,"b3bbc0"),l(F*(w/2-.016),.0409,z*(a-.016),.0016,4e-4,"151d21",0);for(let F=0;F<9;F++)k(.003,.001,.011,-w*.32+F*.005,.04,a-.022,"0a1016");for(let F=0;F<3;F++)k(.008,.004,.01,w*.21+F*.011,.041,a-.021,F?"151c21":"ff8236",.14,F?0:2);const r=a-.021;k(w*.21,.004,.006,0,.041,r,"cbf6ff",0,2);const x=n.length;t.uniforms.inspection.value[x].set(g+Math.sin(i)*r,b+.044,p+Math.cos(i)*r);const y=hl(s),M=s===0?.134:s===5?.265:s===1?.197:s===3?.118:.109;if(s===3){l(0,.044,-.024,.029,.008,"0d1a1d"),l(0,.078,-.024,.005,.06,"c39058");for(const F of[-1,1])k(.003,.06,.004,F*.007,.077,-.024,"8899a1",.78);k(.017,.017,.025,0,.109,-.016,"202b2d")}else if(s===5||s===4)l(0,.043,0,s===5?.061:.033,.006,"131b20"),l(0,.049,0,s===5?.042:.024,.006,"a77843");else{const F=h?.17:.311,z=h?-.062:-.07;l(0,.044,z,.016,.008,"10161d"),l(0,(F+.044)/2,z,.007,F-.044,"a68056"),k(.017,.012,h?.036:.088,0,F,h?-.072:-.035,"233641",.47),k(.058,.011,.023,0,F+.009,h?-.077:0,"11191d")}for(const F of y.children){const z=F.geometry,A=F.material;s===3&&z.rotateX(-.22),s===0&&z.rotateX(.5),s===5&&z.rotateZ(Math.PI),z.translate(0,M,0),o(z,A.color.getHexString(),A.metalness,A.emissiveIntensity>1?2:0,A.roughness),A.dispose()}h&&v([[.106,.02,.026],[.119,.02,.027],[.122,.006,-.03],[.115,.004,-.091],[.094,.008,-.111],[.077,.006,-.19],[.079,.008,-.212]],.003,"eb7731");const[[,P]]=Z0({parts:c});let S=0;for(const[F,z]of u){const A=S+F;for(;S<A;S++)P.attributes.params.setXY(S,-1.05-x*.08,z)}const R=new Ve(P,t);R.name="Display "+s,e.add(R),n.push([R,m])}return d(24.427,.771,6.224,.08,0,!0),d(26.912,1.284,21.12,-Math.PI/2,5),d(26.866,1.284,21.648,-2.12,1),d(41.305,1.023,30.942,Math.PI,4),d(24.887,1.102,41.075,Math.PI,3),g=>{for(const[b,p]of n)b.visible=p.distanceToSquared(g)<83}}const wl=new fe(0,1,0),kl=new fe(0,-.033,-.073);function Ml(e,t,n,d){return d.set(t*.269,e.pedal?1.023:1.01,.166).sub(kl).applyAxisAngle(wl,e.bar).addScaledVector(zl,-.59).divide(n)}const zl=new fe(0,0,1);function As(e,t,n,{ell:d,line:g}){const b="1a2127",p="303938",i="866744",s=(c,m,u,o,k,w,f)=>d(c,m*e,u,o,k,w,f,n,12,6);if(s(b,0,0,.004,.034,.03,.029),s(b,0,.005,-.034,.044,.022,.052),s(p,0,.008,-.065,.045,.014,.025),t){s(b,0,-.011,-.096,.042,.024,.018),s(b,0,-.035,-.106,.04,.023,.012),s(b,-.036,-.028,-.028,.015,.026,.022);return}const h=(c,m,u)=>{for(let o=0;o<m.length;o++){const k=m[o];o&&g(c,m[o-1],k,u,n,8),d(c,...k,u,u,u,n,8,4)}};for(let c=0;c<4;c++){const m=e*(-.031+.0205*c),u=.0105-4e-4*c,o=[];for(let k=0;k<=7;k++){const w=k*(.392-.014*c);o.push([m,-.033+.035*Math.cos(w),-.073-.035*Math.sin(w)])}h(b,o,u),s(p,m*e,.016,-.064,.009,.006,.015),s(i,m*e,.011,-.086,.006,.003,.003)}h(b,[[-.019*e,0,-.012],[-.035*e,-.018,-.031],[-.04*e,-.041,-.036],[-.037*e,-.059,-.048],[-.029*e,-.067,-.071]],.013)}const c1=new Set(["probe","check","array","letters","credit"]),t0=(...e)=>new fe(...e),{sin:to,cos:Pl}=Math,js=t0(-.017,-.077,.069),Ta=t0(-.078,-.104,-.119),fa=t0(.056,-.066,-.08),Sl=t0(-.04,.059,-.026),Ia=[3.67,[-135,-143,-172],70,61,79];function Al(){const e=On(5,Ia);e.stamp(-19,-77,69,22,22,22,0),e.segment([[-20,-78,66,19],[-12,-99,35,17],[13,-99,12,17]],0),e.stamp(20,-98,11,37,15,28,0),e.stamp(-22,-86,28,13,21,26,0),e.segment([[-23,-79,42,13],[-23,-65,21,12],[-22,-49,6,11],[-12,-39,-6,10],[3,-37,-19,9.5],[12,-31,-25,8.8]],0);for(let t=0;t<4;t++){const n=-6+18.8*t,d=9.6-.46*t,g=[-64,-68,-56,-38][t];e.segment([[n-5,-99,21,d+4],[n,-99,-5,d+2],[n+8,-97,g*.47,d],[n+17,-93,g*.8,d-.36],[n+25,-88,g,d-1.1]],0)}return e.mesh()}function jl(){const e=On(6,Ia);return e.stamp(0,0,0,24,24,24,0),e.segment([[0,0,2,21],[-5,-5,-25,20],[-17,-15,-54,19]],0),e.stamp(-13,-18,-43,18,36,30,0),e.stamp(-26,-9,-32,17,20,23,0),e.segment([[-25,-9,-26,16],[-46,-20,-40,13],[-67,-28,-53,12],[-80,-38,-68,10],[-83,-55,-87,9]],0),e.segment([[-15,6,-38,13],[-26,5,-64,11],[-35,-10,-90,10],[-39,-26,-103,9],[-46,-42,-101,8.6],[-53,-55,-99,8]],0),e.segment([[-12,-8,-45,13],[-17,-14,-74,11],[-23,-32,-97,10],[-31,-53,-98,9.4],[-49,-67,-86,9],[-61,-72,-84,8]],0),e.segment([[-9,-25,-43,13],[-10,-34,-68,10],[-13,-51,-86,9],[-26,-65,-83,8],[-39,-69,-68,7.8],[-41,-63,-58,7]],0),e.segment([[-6,-42,-34,10],[-6,-50,-57,8],[-9,-65,-70,7.7],[-20,-76,-63,7.4],[-31,-73,-51,6.8]],0),e.mesh()}function Ts(e=!1){const t=On(e?14:7,Ia);t.stamp(0,0,0,25,22,23,0),t.stamp(-17,-8,-40,34,18,35,0),e?t.segment([[-15,-6,-26,18],[-35,-25,-44,14],[-46,-53,-52,11],[-54,-74,-62,10],[-57,-76,-82,9]],0):t.segment([[-15,-6,-26,18],[-37,-16,-41,14],[-55,-29,-60,11],[-61,-42,-65,9]],0);for(let n=0;n<4;n++){const d=-47+n*18,g=9.9-n*.76;t.segment([[d+8,-9,-39,g+5],[d,-13,-67+n*3,g+1],[d-6,-23,-93+n*8,g],[d-11,-40+n*2,-110+n*12,g-.6],[d-15,e?-56-n*.71:-56+n*3,-118+n*15,g-1]],0)}return t.mesh()}function O1({j:e,job:t,far:n,skin:d,pos:g,point:b,idx:p,ell:i,box:s,line:h}){const c=t==="fibre",m=t==="probe",u=t==="credit",o=t==="letters";if(n)c&&!e?i(d,.031,-.02,-.049,.041,.045,.066,2):e?i(d,-.023,-.02,-.043,.041,.045,.061,2):i(d,.011,-.092,.007,.051,.023,.078,2);else{const k=c&&!e,{p:w,indices:f,shade:a}=k?Ts(!0):e?u||o?Ts(u):jl():Al(),l=g.length/3,v=new at("#"+d);for(let r=0;r<a.length;r++)b((k?-1:1)*w[3*r],w[3*r+1],w[3*r+2],v,2,a[r]);if(k)for(let r=0;r<f.length;r+=3)p.push(l+f[r],l+f[r+2],l+f[r+1]);else for(const r of f)p.push(r+l);if(c&&!e)return;e?!u&&!o&&(i("be826b",-.09,-.051,-.082,.002,.009,.006,2,10,5),i("c79179",-.049,-.048,-.108,.0055,.007,.0022,2,10,4)):i("c18c78",.006,-.027,-.019,.006,.002,.007,2,10,4)}if(!(c&&!e)){if(e){if(o)return;if(u){s("cea765",-.068,-.066,-.102,.088,.003,.055,5),s("353c44",-.068,-.064,-.094,.085,.002,.009,4),s("86eac9",-.094,-.064,-.116,.011,.002,.009,6);return}const k=Sl,w=f=>k.clone().lerp(Ta,f).toArray();if(c){for(const f of[-1,1]){const a=w(.73),l=w(.88);a[0]+=.005*f,l[0]+=.004*f,h(f<0?"db8427":"232832",w(.11),a,.006,4,9),h("bbbab1",a,l,.003,5,8),h("e7d5a1",l,w(1),.0021,5,8)}i("8e8a7c",...w(.11),.007,.007,.007,5,8,3);return}h(m?"c38132":"36404c",w(0),w(.765),m?.0095:.008,4,12),h("273230",w(.33),w(.68),.0102,4,12),h("a9a398",w(.756),w(.845),.006,5,10),h("d9d3b9",w(.84),w(1),.0026,5,8),h(m?"ff7a25":"77d8f7",w(.21),w(.248),.0098,6,12),i("263338",...w(0),.009,.009,.009,4,9,4);return}if(!o){if(s("28323a",.107,-.065,-.039,.227,.029,.171,4),m){s("215d4e",.107,-.046,-.039,.199,.012,.145,4),s("16272d",.107,-.036,-.039,.073,.019,.073,4),s("a0adb3",.107,-.023,-.039,.054,.01,.054,5);for(let k=0;k<8;k++){for(const w of[-1,1])s("bf9258",.076+.009*k,-.038,-.039+.046*w,.006,.011,.019,5);s("c09150",.055+.015*k,-.04,.031,.008,.009,.014,5)}for(let k=0;k<3;k++)s("1c2432",.173,-.036,-.077+.038*k,.033,.012,.021,4);if(s("6dddc4",.031,-.035,-.083,.017,.009,.014,6),!n)for(let k=0;k<7;k++)s("968357",.04+.002*k,-.039,-.083+.012*k,.0012,.001,.058,5),s("26373b",.026,-.036,-.068+.013*k,.016,.009,.007,4)}else{s("16363a",.107,-.048,-.039,.203,.006,.139,4);for(let k=0;k<7;k++){const w=.064+.029*Pl(k*1.36);s(k%3===0?"e4a045":"6dddc4",.024+w*.5,-.043,.012-k*.017,w,.002,.006,6);const f=.014+.084*Math.abs(to(k*.314));s(k<5?"6dddc4":"e4a045",.13+k*.009,-.043,.016-f*.5,.006,.002,f,6)}}if(!n)for(const k of[.003,.211])for(const w of[-.115,.037])i("807767",k,-.05,w,.003,.001,.003,5,8,3)}}}function Tl(e,t,n,d,g,b){const{job:p,c:i,lift:s,beat:h,move:c,active:m}=n,u=p==="probe",o=p==="letters",k=p==="credit",{upper:w,fore:f}=e.shape,a=e.boardFrame??(e.boardFrame=new _e),l=e.toolFrame??(e.toolFrame=new _e),v=.18+.114*s+.041*c;t||a.makeRotationFromEuler(new Xt(v,-.103+.071*c,.051-.054*h,"YXZ"));const r=t0(-.135+.019*c,1.047+.055*s+.016*h,-.34-.016*c+.02*s),x=r.clone().sub(d);if(t){const y=i*(u?1.08:1.43),M=Math.floor(y),P=y-M,S=N=>{const C=Math.max(0,Math.min(1,N));return C*C*(3-2*C)},R=S((P-.29)/.58),F=N=>3.5+3.5*to(N*1.9),z=F(M)+(F(M+1)-F(M))*R,A=to(Math.PI*S((P-.16)/.84))**2,q=(1-m)*.063+m*A*.044,H=k?t0(-.068,-.086,-.102):o?t0(-.062,-.065,-.118):Ta,E=k?t0(.143,-.033+q+.017*h,-.025):o?t0(.123+.028*c,-.043+q,.016-.064*c):u?t0(.076+z*.009,-.0315+q,.007):t0(.054+z*.012,-.0405+q,.012-.017*(2+to(M)+(to(M+1)-to(M))*R));l.makeRotationFromEuler(new Xt(k||o?.28:.417-.047*h,.45+.067*c,-.32+.085*h,"YXZ")),b.copy(E).applyMatrix4(a).sub(H.clone().applyMatrix4(l));const T=b.clone().sub(d);T.length()>w+f-.004&&b.copy(d).add(T.setLength(w+f-.004)),l.setPosition(b)}else{const y=w+f-.018;x.length()>y&&r.copy(d).add(x.setLength(y)),a.setPosition(r.sub(js.clone().applyMatrix4(a))),b.copy(js).applyMatrix4(a)}return g.copy(Rt(d,b,t?t0(1.1,-.64,.54):t0(-.32,-1,.19),w,f)),n.support??(n.support=[]),n.support[t]=t?l:a,0}const l0=(...e)=>new fe(...e),{cos:qo,sin:$0,min:So,max:l1}=Math,Mi=[[28,9.05,1.51],[8.6,9.38,1.645],[-10.9,8.85,1.49],[-29,7.78,1.16]],zi=l0(.058,-.04,.065),Ao=l0(-.069,.148,.062);function Pi(){const e=On(4),t=(...n)=>e.stamp(...n,0);t(58,-40,65,20,23,20),t(57,-26,49,21,28,24),t(55,-10,32,18,33,22),t(53,-3,16,15,38,25),t(51,.5,2,12.7,35,16),t(37,3,48,15,23,15),e.segment([[44,-9,51,15],[32,11,48,13.2],[16,21,49,11.6],[-1,26,48.7,10.4],[-14,29,46.7,10],[-26,30,40,9.7],[-36,29,31,9]],0);for(const[n,d,g]of Mi){const b=[[52,.83*n,20,d+2.8],[50,n,4,d+1.66]];for(let p=0;p<=6;p++){const i=p/6,s=g*i,h=d+.69-1.61*i,c=38+h+.39;b.push([qo(s)*c,n-4*i*i,-$0(s)*c,h])}e.segment(b,0)}return e.mesh()}const pa=(e,t)=>e.setX(e.x*t);function Il({id:e,j:t,far:n,skin:d,form:g,add:b,ell:p,pos:i,idx:s,point:h}){const c=t?1:-1;if(n)p(d,.055*c,-.017,.04,.021,.043,.046,2),p(d,.046*c,0,-.009,.018,.04,.034,2),p(d,.018*c,-.006,-.041,.031,.035,.013,2);else{const{p:k,indices:w,shade:f}=Pi(),a=i.length/3,l=new at("#"+d);for(let r=0,x=0;r<f.length;r++,x+=3){const y=k[x],M=k[x+1],P=k[x+2],S=So(1,.6+l1(0,Math.hypot(y,P)-.038)*29),R=M+.004*So(1,l1(0,-P/.046)**3),F=So(Math.abs(R-.0182),Math.abs(R+.0012),Math.abs(R+.02)),z=1-.48*So(1,l1(0,(.012-P)*70))*Math.exp(-((F/.00216)**2));h(c*y,M,P,l,2,S*z*f[r])}for(let r=0;r<w.length;r+=3)s.push(a+w[r],a+w[t?r+1:r+2],a+w[t?r+2:r+1]);const v=(r,x,y,M)=>{const P=new Nt(1,9,5).scale(.00132,M,.0062).rotateY(r*c);b("cb9076",P.translate(c*y*qo(r),x,-y*$0(r)),2)};for(const[r,x,y]of Mi)v(y-.045,.001*(r-3.8),.001*(36+2*x),55e-5*x);v(-2.357,.029,.0563,.0055)}const m=e===105?"e6d7b3":e===36?"514459":e===37?"913d3c":"2e7675",u=(k,w,f,a=!1)=>g(k,f.map(([l,v,r])=>[.001*l,.001*v,.001*v,0,0,r]),w,22,null,a);u(m,26,n?[[-68,33],[-45,38],[49,38],[65,42]]:[[-69,30],[-67,33],[-63,34],[-46,38,.92],[-38,38,.75],[38,38,.78],[44,38],[60,41],[65,41,.72]],!0),u("d4ab68",5,[[52,40],[54,41.6],[63,42.3],[65,41]]),u("203337",4,[[64,42],[68,42],[71,37],[72,36]],!0),n||(u("d3a972",5,[[-53,36.8],[-51,37.5],[-49,37.6]]),u("498383",26,[[71,29],[73,29],[73,27],[71,26]]),p("a87b47",-.01*c,.072,.01,.0076,.0037,.0076,5));const o=[l0(-.01,.071,.01),l0(-.015,.107,.014),l0(-.021,.122,.019),l0(-.034,.132,.032),Ao.clone()].map(k=>pa(k,c));b("e5c987",new un(new L0(o),n?4:13,.0038,n?5:9,!1),4),n||p("4d3427",c*Ao.x,Ao.y,Ao.z,.00312,.00312,.00312,4)}const Is=e=>(e=So(1,l1(0,e)),e*e*(3-2*e));function Ll(e,t,n,d,g,b,p){if(b){const f=b.drinkActive??g;g=b.drinkActive=f+(g-f)*(1-Math.exp(-p*4.4))}const i=d==="date",s=i||e>=104,h=e===36?-1:1,c=s?(t/8.64+.5*(e%2))%1:(t*(.099+.004*(e%6))+e*.173)%1,m=(f,a)=>Is((c-f)/(a-f)),u=(m(.024,.192)-m(.408,.613))*g,o=(m(.072,.244)-m(.374,.544))*g,k=(m(.19,.25)-m(.363,.414))*Is((o-.84)/.16),w=.5+.5*qo(n*1.91);return{job:d,c:n,active:g,move:w,cupArm:h===1?1:0,sipFocus:u,lift:o,seal:k,chat:s&&c>.61&&c<.94,lean:.03+.053*u,pitch:-.036-.166*u+.128*k,yaw:(i?h*(.33+.07*$0(t*.92)):.155*$0(n*.87))*(1-u)-h*.083*u,turn:(i?h*.19:.061*$0(n*1.94))*(1-.8*u),smile:s?.43:.076}}const Fl=l0(0,-1,0),M0=l0(),Ls=l0(),Qo=l0(),H1=l0(),Fs=l0(),G1=new Yt,qs=new Yt,ql=new Xt;function Rl({id:e,rig:t,shape:n,mat:d},g,b,{c:p,lift:i,seal:s,sipFocus:h}){const c=b?1:-1,m=b?12:9,u=t[m+2],o=d.uniforms.expression.value;o.x+=(.245-o.x)*s,o.y+=(1-o.y)*s*(.19+.08*$0(4*p)),o.z*=1-.78*h,o.w-=(.56-.32*s)*h,d.uniforms.affect.value.x*=1-.83*s,u.makeRotationFromEuler(ql.set(.036+.268*i+.024*$0(2*p),c*(.36+.192*i+.054*qo(p)),c*.05*i,"YXZ")),M0.copy(Ao).multiplyScalar(-1),pa(M0,c).applyMatrix4(u),Ls.set(0,.04,-.082).applyMatrix4(t[2]).add(M0),M0.set(c*(.112+.017*qo(p)),.26+(e>=104?.064:0)+.015*$0(p*1.28),-.347+.012*$0(p)),M0.add(Qo.setFromMatrixPosition(t[0])).lerp(Ls,i),M0.z-=.047*i*(1-i)*4,u.setPosition(M0),pa(Qo.copy(zi),c).applyMatrix4(u);const k=Rt(g,Qo,M0.set(c*.45,-1,.34),n.upper,n.fore);H1.subVectors(k,g).normalize(),Fs.subVectors(Qo,k).normalize(),G1.setFromUnitVectors(Fl,H1),t[m].makeRotationFromQuaternion(G1).scale(M0.set(1,n.upper/Bt.upper,1)).setPosition(g),qs.setFromUnitVectors(H1,Fs).multiply(G1),t[m+1].makeRotationFromQuaternion(qs).scale(M0.set(1,n.fore/Bt.fore,1)).setPosition(k)}const Pt=(...e)=>new fe(...e),Rs=()=>new Yt,A1=Pt(0,1,0),Nl=Pt(1,0,0),Ns=Pt(0,0,1),{sin:qn,cos:f1}=Math,_1=new Map;function La(e){if(_1.has(e))return _1.get(e);const t=[],n=[],d=[],g=(...c)=>n.push(c),b=(...c)=>d.push(c);if(e===8||e===9){t.push(-36,-21,67),g(...t,23,20,23),g(-24,-21,40,24,21,32),g(-4,-18,16,25,17,38),g(18,-15,4,21,14,38);for(let c=0;c<4;c++){const m=-25+19.4*c,u=[89,96,88,71][c],o=[9,9.2,8.6,7.5][c];b([10,-15,m+6,o+4],[29,-12,m,o+1.3],[u*.64,-10,m-5,o],[u*.87,-9,m-8,o-.28],[u,-8,m-10,o-1.14])}e===9?b([-33,-13,45,15],[-23,1,34,12],[-9,19,29,11],[8,22,22,10],[26,18,17,9]):b([-36,-17,41,15],[-25,3,30,13],[-14,19,22,11],[-10,37,16,10],[-9,50,10,9])}else if(e===10||e===11){const c=e===10,m=c?30:17,u=m+22;t.push(u,-22,m+41),g(...t,20,22,23),g(u,-8,m+20,20,30,25),g(m+16,-2,m,18,37,25),g(m+14,0,1,14,37,26);for(let o=0;o<4;o++){const k=29-o*19.5,w=[9.1,9.35,8.83,7.8][o];if(c)b([45,k*.84,7,w+4],[42,k,-20,w+2],[39,k,-36,w+1],[24,k-2,-49,w],[3,k-3,-50,w-.44],[-13+3*o,k-4,-49,w-1.2]);else{const f=[[32,k*.81,14,w+3]];for(let a=0;a<=7;a++){const l=a/7,v=l*(2.63-.033*o*o);f.push([(m+w+2-2.8*l)*f1(v),k-3*l,-(m+w+2-2.8*l)*qn(v),w+1-2*l])}b(...f)}}b([u-7,-10,m+24,15],[m-3,8,m+16,14],[0,19,m+12,11],[-m+6,24,m+10,10],[-m-8,28,m-3,9.2])}else if(e===12){t.push(-7,-77,24),g(...t,23,22,23),g(-3,-61,6,34,20,24),g(1,-52,-13,37,16,22),b([11,-64,28,16],[18,-37,39,13],[20,-15,46,10],[17,6,47,9]);for(let c=0;c<4;c++){const m=29-c*19,u=9.4-c*.39;b([m*.81,-52,-16,u+2],[m,-44,-35,u+1],[m,-26,-53,u],[m,-11,-56,u-.4],[m,2+c%2*7,-50,u-1.1])}}else{t.push(47,102,-24),g(...t,21,22,21),g(33,75,-28,29,31,20),g(16,46,-30,34,24,17),b([25,71,-18,16],[0,59,-15,13],[-21,44,-12,11],[-34,29,-10,9.2]);for(let c=0;c<4;c++){const m=-12+19*c,u=9.4-c*.41;b([m,46,-31,u+3],[m-8,28,-37,u+1],[m-13,10,-31-3*c,u],[m-14,3+2*c,-16-6*c,u-.33],[m-10,6+2*c,-8-5*c,u-1])}}const p=[...n,...d.flat()],i=[0,1,2].map(c=>Math.min(...p.map(m=>m[c]-m[3+(c===0||m.length===4?0:c)]))-14),s=i.map((c,m)=>Math.ceil((Math.max(...p.map(u=>u[m]+u[3+(m===0||u.length===4?0:m)]))+14-c)/4)),h={wrist:Pt(...t).multiplyScalar(.001),pads:n,digits:d,bounds:[4,i,...s]};return _1.set(e,h),h}const W1=new Map;function Si(e,t,n){const d=(e==="kettle"&&t===34?"shaker":e)+n;if(W1.has(d))return W1.get(d);let g,b=Pt(),p=Rs(),i=Pt(1,1,1);if(e==="cargo"||e==="paper"){const m=e==="cargo";g=8,b=m?Pt(n?.318:.022,-.1475,-.049):Pt(n?.044:-.142,-.059,0),n&&(i.x=-1),m||(i.x*=.83,i.y=.85,i.z=.82)}else if(e==="scan"&&!n)g=9,b.set(.014,-.0725,-.028);else if((e==="scan"||e==="radio")&&n)g=10,b.set(-.026,-.066,0);else if(e==="kettle"&&t===34)g=4,b.set(-.045,n?-.034:-.125,0),i.set(n?1.18:-1.059,1,n?1.18:1.059);else if(e==="kettle"&&n)g=11,b.set(0,-.077,0),p.setFromAxisAngle(Nl,-Math.PI/2);else if(e==="sing"&&n)g=11,b.set(-.006,-.057,.012),p.setFromUnitVectors(A1,Pt(-.083,.148,.104).normalize()).multiply(Rs().setFromAxisAngle(A1,.31));else if(e==="bass")g=n?13:12;else return null;const s=new _e().compose(b,p,i),h=(g===4?zi:La(g).wrist).clone().applyMatrix4(s),c={type:g,matrix:s,wrist:h};return W1.set(d,c),c}function Dl(e){const t=La(e),n=On(e,t.bounds);for(const d of t.pads)n.stamp(...d,0);for(const d of t.digits)n.segment(d,0);return n.mesh()}function Bl({id:e,job:t,j:n,far:d,skin:g,ell:b,pos:p,idx:i,point:s,add:h}){const c=Si(t,e,n);if(!c)return!1;const{type:m,matrix:u}=c,o=m===4?null:La(m);if(d){const y=(M,P,S,R,F,z)=>{const A=Pt(M,P,S).multiplyScalar(.001).applyMatrix4(u);b(g,A.x,A.y,A.z,.001*R,.001*F,.001*z,2,6,3)};if(o){for(const P of o.pads)y(...P);const M=o.digits[1].at(-2);y(...M.slice(0,3),m<=9?36:23,m<=9?13:28,m<=9?27:19)}else y(55,-12,39,22,35,35),y(49,0,0,14,40,28),y(19,0,-39,27,35,14);return!0}const k=o?Dl(m):Pi(),{p:w,indices:f,shade:a}=k,l=p.length/3,v=new at("#"+g),r=Pt();for(let y=0;y<a.length;y++)r.fromArray(w,3*y).applyMatrix4(u),s(r.x,r.y,r.z,v,2,a[y]);const x=u.determinant()<0;for(let y=0;y<f.length;y+=3)i.push(l+f[y],l+f[y+(x?2:1)],l+f[y+(x?1:2)]);if(o)for(const y of o.digits){const[M,P,S,R]=y.at(-1),F=Pt(M,P,S),z=F.clone().sub(Pt(...y.at(-2))).normalize(),A=m<=9?P>0?A1.clone():A1.clone().negate():m===12?Ns.clone().multiplyScalar(Math.sign(S)):m===13?Ns.clone().negate():Pt(M,0,S).normalize(),q=A.addScaledVector(z,-A.dot(z)).normalize(),H=Pt().crossVectors(q,z),E=new _e().makeBasis(H,q,z).setPosition(F.addScaledVector(q,R*.85).addScaledVector(z,-2).multiplyScalar(.001)),T=new Nt(1,8,4).scale(.005,.00164,.0064).applyMatrix4(E).applyMatrix4(u);if(x){const N=T.index.array;for(let C=0;C<N.length;C+=3)[N[C],N[C+1]]=[N[C+1],N[C]]}h("c69278",T,2)}return!0}function Vl(e,t,n,d,g){const{job:b,lift:p,beat:i,c:s,move:h}=n,c=e.id,m=Si(b,c,t);if(!m)return!1;const u=new _e;if(b==="cargo")u.makeRotationY(.055*qn(s*1.9)).setPosition(-.17,1.153+.106*p+.012*i,-.322-.04*h);else if(b==="paper"){const o=e.mesh.scale.y;u.makeRotationY(.32*qn(s*1.34)).setPosition(.049+.031*qn(s),(.838+.087*p)/o,-.346-.043*h)}else if(b==="kettle"&&c===34){const o=qn(s*11)*p;u.makeRotationZ(.21+.39*p+.16*o).setPosition(.063-.072*p,1.241+.133*p+.044*o,-.406+.027*o)}else if(b==="kettle")u.makeRotationY(.37*f1(s*2.1)).multiply(new _e().makeRotationX(-.16+.22*i)),u.setPosition(.059+.089*f1(s*2.1),1.195+.075*i,-.393+.045*qn(s*2.1));else if(b==="scan")t?u.makeRotationX(-.33-.76*p).setPosition(.171-.176*p,1.19+.104*p,-.309-.041*h):u.setPosition(-.118,1.104+.043*p,-.42);else if(b==="radio")u.makeRotationZ(.16*p).setPosition(Pt(.182,1.158,-.351).lerp(d.clone().add(Pt(.126,.048,-.246)),p));else if(b==="sing")u.setPosition(d.clone().add(Pt(.066,.017,-.216-.093*p)));else if(b==="bass"){const o=t?.046+.012*f1(s*3.1):-.374+.095*h;u.makeRotationZ(-.339).setPosition(o,.097-.352*o+(t?.008*qn(s*18):0),t?-.251:-.209),u.premultiply(e.rig[1])}return n.support??(n.support=[]),n.support[t]=u,g.copy(m.wrist).applyMatrix4(u),!0}function Fa({pos:e,idx:t,point:n,panel:d},g,b){const p={r:1,g:1,b:1},i=2*Math.PI/b;function s(c,m,u=0){const o=Math.floor(c),k=Math.floor(m),w=c-o,f=m-k,a=g+3*(b*k+(o%b+b)%b),l=g+3*(b*k+((o+1)%b+b)%b),v=a+3*b,r=l+3*b,x=y=>e[a+y]*(1-Math.max(w,f))+e[r+y]*Math.min(w,f)+e[l+y]*Math.max(0,w-f)+e[v+y]*Math.max(0,f-w);return[x(0)+u*Math.sin(c*i),x(1),x(2)-u*Math.cos(c*i)]}function h(c,m,u,o,k=!1){const w=d(c,1),f=e.length/3;for(let a=0;a<u.length;a++)for(let l=0;l<m.length;l++){const[v,r]=o(m[l],u[a],l,a);if(n(...v,p,w,r),!l||!a)continue;const x=f+a*m.length+l,y=x-1,M=x-m.length,P=M-1;k?t.push(P,x,y,x,P,M):t.push(P,y,x,x,M,P)}}return{cut:h,pin:s}}function Cl(e,t,{coat:n,trim:d,fitted:g,neckline:b,far:p}){const{form:i,ribbon:s,ell:h}=e,c=(f,a,l)=>{b(f,a,l),f[1]-=Math.max(0,1-Math.abs(a)*3.8)*Math.max(l,0)*(g?.005:.012)};if(p){i(n,[[.459,.124,.083],[.483,.085,.076],[.488,.067,.06]],1,9,c,!1);return}i(n,[[.455,.121,.078,0,0,.48],[.461,.116,.08,0,0,.91],[.468,.102,.077],[.48,.088,.073],[.489,.08,.071,0,0,1.07],[.491,.077,.069],[.49,.063,.059,0,0,.66],[.483,.058,.057,0,0,.45]],1,32,c,!1);const{pin:m,cut:u}=Fa(e,t,32);g&&i(d,[[.4855,.0833,.072],[.4876,.0821,.0718]],1,32,c,!1);const o=Array.from({length:24},(f,a)=>a+2);u(n,[-.4,-.36,-.29,0,.29,.36,.39],o,(f,a,l)=>{const v=[15e-5,.002,.0032,.0039,.0034,.0027,35e-5][l];return[m(f,a,v),[.35,.74,1.34,1.18,1.09,.86,.31][l]]});for(const f of[-1,1])u(d,[.271,.303],o,(a,l)=>[m(f*a,l,.00382),g?.52:.24],f<0);for(const f of[4.6,9.3,12.85,15.15,17.3,19.52,22.8]){const[a,l,v]=m(.015,f,.0052);h("d5b68e",a,l,v,.0052,.0052,.0026,5,8,4),h("634635",a,l,v-.0025,.0013,64e-5,45e-5,4,5,3)}if(g){for(const f of[17.3,19.52,22.8])for(const a of[-1,1]){const l=(v,r)=>m(a*v,f+r,.00485-.004*Math.max(0,(v-.36)/.43));s(d,[l(.15,.02),l(.36,.074),l(.62,.072),l(.79,.023),l(.74,-.043),l(.58,-.057),l(.18,-.041)],[85e-5,.00115,.00108,.00125,.00107,.00114,81e-5],1)}return}const k=[[.32,22.96],[.72,22.26],[1.24,21.45],[1.76,20.61],[2.29,21.46],[2.98,22.6],[3.81,23.73],[4.9,24.54],[5.91,25.04],[6.95,25.35]];for(const f of[-1,1]){let a=function([l,v],r,x,y){const M=l+(.52+.722*x-l)*r,P=v+(26.71-.053*x-v)*r,S=m(f*M,P,y+.004*Math.sin(r*Math.PI));return S[1]+=.003*r+.004*r*r,S};u(n,k,[0,.016,.06,.21,.38,.56,.73,.86,1],(l,v,r,x)=>[a(l,v,r,x===0?1e-4:x===1?.0045:.0059),x===0?.26:x===1?.42:1.32+.21*Math.cos(v*Math.PI)],f<0),u(d,k,[.065,.095],(l,v,r)=>[a(l,v,r,.00655),.41],f<0)}const w=[1.12,1.21,1.55,2,2.5,3,3.53,3.95,4.124,4.2];u(n,w,[14.62,14.76,15,16,17,17.72,18,18.14,18.23],(f,a,l,v)=>{const r=Math.abs((f-2.66)/1.54),x=l===0||l===w.length-1,y=a+(v<2?.58*r*r:0),M=x||v===0?45e-5:.0038+.0029*(1-r*r)+(v>5?.002:0);return[m(f,y,M),x||!v?.35:v===1?1.32:v===5?.6:v>5?1.45:1.15]}),u(d,w.slice(1,-1),[18,18.115],(f,a)=>{const l=(f-2.66)/1.54;return[m(f,a,.00652+.0029*(1-l*l)),.5]})}function El(e,{trouser:t,trim:n,side:d,far:g}){const{form:b,pos:p}=e;function i(f,a,l){const v=Math.max(0,l),r=Math.max(0,-d*a),x=Math.min(1,(.024-f[1])*13);x>0&&(f[0]+=x*a*(.019*v*v-.008*r*(1-v)),f[0]-=d*.005*x*v*v,f[1]+=x*.009*v**6)}const s=[[-.09,.061,.137,-.066,0,.48],[-.085,.064,.14,-.067,0,.71],[-.08,.065,.141,-.067,0,.87],[-.069,.065,.141,-.067],[-.065,.064,.14,-.067,0,.87]],h=[[-.066,.063,.139,-.066,0,.58],[-.056,.064,.138,-.066],[-.043,.063,.137,-.065,0,1.2],[-.034,.063,.132,-.062,0,1.35],[-.028,.061,.127,-.059,0,1.41],[-.024,.059,.121,-.055,0,.88],[-.02,.059,.116,-.05,0,1.24],[-.013,.058,.109,-.043,0,1.19],[-.002,.055,.102,-.034,0,1.18],[.012,.053,.094,-.026,0,1.26],[.021,.052,.087,-.019],[.029,.053,.081,-.013],[.034,.054,.078,-.01,0,.69],[.031,.051,.071,-.008,0,.5],[.043,.05,.062,-.003,0,.77],[.066,.052,.06]];if(g){b("b4a589",[s[0],s[2],s[4]],4,9,i),b(t,[h[0],h[2],h[5],h[8],h[12],h[15]],1,9,i);return}b("b4a589",s,4,20,i),b("493f37",[[-.083,.06495,.141,-.067],[-.081,.06528,.14145,-.067]],4,20,i,!1);const c=p.length;b(t,h,1,20,i);const{pin:m,cut:u}=Fa(e,c,20),o=[-4,-3,-2,-1,0,1,2,3,4];function k(f,a,l=0){const v=Math.abs(f)*.25,r=m(f,a-2.4*v*v,58e-5+l*v);return r[1]+=.00105-66e-5*v+l*(1-v),r}u(t,o,[6.37,6.52,6.69,6.87],(f,a,l,v)=>[k(f,a),[.35,1.8,1.55,.66][v]]),u(n,o,[6.525,6.708],(f,a)=>[k(f,a,7e-4),.37]);for(const f of[-1,1]){const a=[1.69,1.78,1.98,2.19,2.32,2.39],l=[7,8,9,10,11,12],v=(r,x,y)=>m(f*(r+(12-x)*.24),x,y);u(t,a,l,(r,x,y)=>{const M=v(r,x,.00165);return M[1]+=75e-5,[M,[.55,1.7,.57,.78,1.5,.5][y]]},f<0),u(n,[1.758,1.815],l,(r,x)=>[v(r,x,.00243),.26],f<0)}const w=Array.from({length:21},(f,a)=>a-10);u(t,w,[10.94,11.38,11.76],(f,a,l,v)=>[m(f,a,.001),[.66,1.52,1.13][v]]),u(n,w,[11.47,11.71],(f,a)=>[m(f,a,.00155),.35]),u(n,[9.68,10,10.32],[3,5,7,9,11],(f,a)=>[m(f,a,.0013),.43])}function Ul(e,t,{coat:n,trim:d,trouser:g,pack:b,far:p}){const{ell:i,box:s}=e,h=p?9:32,{cut:c,pin:m}=Fa(e,t,h),u=(w,f,a)=>m(w*h/32,f,a),o=p?[7,12,16,20,23,25]:Array.from({length:24},(w,f)=>f+3);if(c(n,p?[-.26,.26]:[-.38,-.27,-.19,-.06,.07,.16,.26,.38],o,(w,f,a)=>{const l=p?.003:[.001,.004,.005,.005,.005,.006,.004,.001][a];return[u(w,f,l),p?.42:[.49,.63,.18,1.24,.5,.15,.85,.37][a]]}),!p){const[w,f,a]=u(0,19,.009);s("a08763",w,f,a,.011,.015,.009,5),s("342c26",w,f-.015,a-.004,.009,.028,.004,4,-.24);for(let l=0;l<17;l++){const v=u(.013,5+l*.8,.0057);s("766f66",...v,.004,.0017,.0018,5)}}for(const w of[-1,1]){const f=b?2.3:3.74,a=p?[0,.5,1]:[0,.024,.069,.24,.5,.75,.934,.977,1],l=(x,y,M)=>u(w*(.72+x*(f-.72)),y+.14*x,M);if(c(n,a,p?[14,17,18]:[13.78,13.91,14,15,16,17,17.81,17.94,18.02],(x,y)=>{const M=Math.min(1,x*19,(1-x)*19,(y-13.78)*6),P=.6+.4*Math.sin(x*Math.PI);return[l(x,y,.001+M*.012*P),.39+M*(.44+.11*P)]},w<0),!p)if(c(n,a,[17.14,17.18,17.33,17.91,18.49,18.81],(x,y,M)=>{const P=[.009,.018,.019,.016,.007,.001][M];return[l(x,y-.16*Math.sin(x*Math.PI),P),[.19,.47,1.37,1.01,.9,.62][M]]},w<0),i("74695c",...l(.5,17.39,.0193),.0046,.0045,.0024,5,8,4),w<0)c(d,a,[18.25,18.44],(x,y)=>[l(x,y,.0125),.74],!0);else for(let x=0;x<3;x++)c(d,[.1+x*.128,.177+x*.128],[18.17,18.51],(y,M)=>[l(y+.18*(M-18.17),M,.014),.86]);if(!b)continue;const v=p?[5,12,16,20,22,24]:Array.from({length:22},(x,y)=>y+3),r=x=>3.22+.031*(x-18)**2/2-.061*Math.max(0,15-x)+.39*Math.max(0,x-22);if(c(g,p?[-.67,.67]:[-.71,-.66,-.58,-.52,-.45,0,.45,.52,.58,.66,.71],v,(x,y,M)=>{const P=Math.abs(x);return[u((r(y)+x)*w,y,.014-.008*P),p?.4:[.11,.72,.23,.96,.38,.42,.38,.96,.23,.72,.11][M]]},w<0),!p){c(d,[-.42,.42],[20.48,20.68],(x,y)=>[u((r(y)+x)*w,y,.0155),.9],w<0);for(const[x,y]of[[11.3,.19],[12.04,.14],[12.89,.17]])c(d,[-.69,-.32,.32,.69],[x,x+y],(M,P)=>[u((r(P)+M)*w,P,.0157),.55],w<0)}}}const K0=(...e)=>new fe(...e),{sin:p1,cos:ua}=Math,Ol=K0(.011,-.008,.072),da=K0(0,-.268,0),ha=.75,Ai=[27.6,8.6,-10.3,-27.6];function Hl(){const e=On(2),t=(...d)=>e.stamp(...d,0),n=d=>e.segment(d,0);t(11,-8,72,21,26,20),t(12,-7,56,22,30,24),t(17,-4,39,21,35,22),t(24,-3,19,15.9,38,24),t(26,-1,6,12.6,34,16),t(-4,13,38,16,24,19),n([[2,4,52,15],[-11,21,33,12.7],[-21,33,22,11.5],[-24,40,6,10.6],[-20,43,-10,9.9],[-12,43,-19,9.1]]);for(const[d,g]of Ai.entries()){const b=[9.4,9.7,9.1,8.25][d],p=(1.5-d)*.78,i=d===3?2:0;n([[27,g*.82,21,b+2.8],[27,g,1,b+1.42],[22,g+p,-10,b+.97],[13,g+p,-19,b+.32],[1,g,-22,b],[-11,g-1,-19,b-.35],[-19,g-2,-11,b-.72],[-21+i*.24,g-3,1-i*3,b-1]])}return e.mesh()}function Gl({far:e,skin:t,form:n,add:d,ell:g,pos:b,idx:p,point:i}){if(e)g(t,.012,-.007,.052,.024,.031,.041,2),g(t,.011,.001,.008,.031,.044,.039,2),g(t,-.012,.029,.004,.016,.019,.034,2);else{const{p:c,indices:m,shade:u}=Hl(),o=b.length/3,k=new at("#"+t);for(let f=0;f<u.length;f++){const a=3*f,l=c[a],v=c[a+1],r=c[a+2],x=Math.min(1,.63+Math.max(0,Math.hypot(l,r)-.012)*28),y=Math.min(1,Math.max(0,(.024-r)*54)),M=v-.112*r,P=Math.min(Math.abs(M-.0181),Math.abs(M+85e-5),Math.abs(M+.019)),S=1-.49*y*Math.exp(-((P/.00214)**2));i(l,v,r,k,2,u[f]*x*S)}for(const f of m)p.push(o+f);const w=(f,a,l,v,r,x=1)=>{const y=new Nt(1,10,6).scale(.00142,r,.0067*x).rotateY(v).translate(f,a,l);d("cb927c",y,2)};for(const[f,a]of Ai.entries())w(f===3?-.0266:-.0281,(a-3)*.001,f===3?-.007:-.002,f===3?-.29:-.085,f===3?.0041:.0049);w(-.0192,.043,-.0231,-.83,.0058,1.11)}const s=(c,m,u,o=14)=>n(c,u.map(([k,w,f=0,a=1])=>[k*.001,w*.001,w*.001,f*.001,0,a]),m,o,null,!1);s("6d3721",1,[[-68,10,0,.72],[-65,14],[-62,15],[-56,15],[-52,14],[-42,12.5,0,.79],[48,12.5,0,.63],[55,14],[66,15],[71,13.5],[74,8],[75,0]],18),s("c89c55",5,[[-72,7],[-69,12],[-66,14],[-64,14],[-63,13]]),s("473a2d",4,[[-61,15.4],[-59,15.4]]),s("b4834a",5,[[59,14.7],[61,14.9]]),s("81949d",5,[[-244,6,29,.69],[-240,9,27,.79],[-234,8,19],[-226,7,9],[-216,6.3,2],[-201,5.7],[-136,5.7],[-77,7.7,0,.77],[-72,8.3,0,.62],[-68,9.1,0,.44]],12);const h=(c,m,u)=>{const o=new wa(m.map(([k,w])=>new ao(.001*k,.001*w)),e?10:22);d(c,o.rotateX(-ha).translate(...da),u)};if(h("b8bebb",[[0,-37],[13,-36],[26,-30],[35,-21],[41,-11],[42,-2],[43,0],[42,2],[40,1],[38,-9],[33,-19],[21,-29],[0,-34]],5),h("9b4922",[[40,-5.6],[35,-5],[13,-4.7],[0,-4.7]],4),!e)for(let c=0;c<5;c++){const m=c*2.4,u=new Nt(1,7,4).scale(.0042,.0019,.0071).rotateY(m+.64).translate(.02*p1(m),-.0046,.02*ua(m));d(["608835","ca6128","99af47","8a2420","dfbe79"][c],u.rotateX(-ha).translate(...da),4)}}const _l=K0(0,1,0),Wl=K0(0,-1,0),$1=K0(),X1=K0(),Y1=K0(),Ds=K0(),yo=K0(),Z1=new Yt,Bs=new Yt,$l=new Xt;function Xl({mesh:e,rig:t,shape:n,attention:d},g,b){const p=b*1.917+.18*p1(2.42*b),i=(.5+.5*ua(p/3))**9,s=(1-i)**6,h=(.24+.76*s)*(1-.57*d),c=h*ua(p),m=h*p1(p);$1.set(i1[0]+.031*s-.035*m,i1[1]-.022-.004*p1(2*p)+.066*i,i1[2]-.029*s+.044*c),$1.sub(e.position).applyAxisAngle(_l,-e.rotation.y).divide(e.scale);const u=t[14];u.makeRotationFromEuler($l.set(ha+.041*m,.713-.086*c-.048*i,0,"YXZ")),yo.copy(da).applyMatrix4(u),u.setPosition($1.sub(yo)),X1.copy(Ol).applyMatrix4(u);const o=Rt(g,X1,yo.set(.74,-1,.81),n.upper,n.fore);Y1.subVectors(o,g).normalize(),Ds.subVectors(X1,o).normalize(),Z1.setFromUnitVectors(Wl,Y1),t[12].makeRotationFromQuaternion(Z1).scale(yo.set(1,n.upper/Bt.upper,1)).setPosition(g),Bs.setFromUnitVectors(Y1,Ds).multiply(Z1),t[13].makeRotationFromQuaternion(Bs).scale(yo.set(1,n.fore/Bt.fore,1)).setPosition(o)}const Ro=new fe(0,1,0),ji=e=>Math.min(1,Math.max(0,e)),no=e=>(e=ji(e),e*e*(3-2*e)),Rn=e=>new fe().setFromMatrixPosition(e),qa=e=>e===9?-1:1,cn=.033,Yl=.39,ma=(e,t,n)=>ja(e.d,t,no(e.start+(2*e.target-1)*n/e.d.seconds));function Zl(e,t,n){const{d,x:g}=t,b=Math.sign(g-d.x);return new fe(d.x+b*(Bn.depth+Bn.radius),d.y+Bn.height+.084,d.z+n).sub(e.position).applyAxisAngle(Ro,-e.rotation.y).divide(e.scale)}function va(e,t,n,d,g,b){const p=qa(n),i=Zl(e,t,d),s=new fe(Math.sign(t.x-t.d.x),0,0).applyAxisAngle(Ro,-e.rotation.y),h=b.clone().sub(i);h.y*=.35,h.normalize().lerp(s,.32).normalize();const c=Ro.clone().cross(h).normalize(),m=new _e().makeBasis(c,h,c.clone().cross(h)),u=new Yt().setFromRotationMatrix(m),o=new fe(-p*(.01824+.024*g),-.15+.036*g,-.01632).applyQuaternion(u),k=new fe(.02016*p,.02063,.00288).normalize().applyQuaternion(u),w=s.clone().addScaledVector(k,-s.dot(k));return o.addScaledVector(w,-.0094/Math.max(.26,w.length())),{wrist:i.sub(o),rotation:u}}function Kl(e,t,n){const{d}=t,{mesh:g,rig:b,shape:p}=e,i=new fe(Math.sign(t.x-d.x),0,0).applyAxisAngle(Ro,-g.rotation.y);if(i.z<.16)return null;let s=1/0,h=null;for(const c of d.court?[-1,1]:[1])for(let m=0;m<=22;m++){const u=.26+m*.018,o=ma(t,c,u);if(!(Math.abs(o)>d.w*.5-.085))for(const k of[9,12]){const w=Rn(b[k]),{wrist:f}=va(g,t,k,o,.35,w),a=f.sub(w),l=a.length();if(a.z>.01||l>p.upper+p.fore+.14||l<.18)continue;const v=Math.abs(a.x)*.72+Math.abs(l-.464)+.48*Math.abs(u-.374)+Math.max(0,-qa(k)*a.x-.154)+(!n&&t.target?4.8*(1-i.z)*(u-.26)+Math.max(0,.486+a.z)*2:0);v>=s||[-cn,cn].some(r=>{const x=ma(t,c,u+r);if(Math.abs(x)>d.w*.5-.067)return!0;const{wrist:y}=va(g,t,k,x,.35,w);return y.distanceTo(w)>p.upper+p.fore+.125})||(s=v,h={index:k,leaf:c,t:u,third:n})}}return h}function Ql(e,t,n,d){const g=t.doors.reach,{mesh:b,rig:p,shape:i,mat:s}=e;if(g.plan===void 0&&(g.plan=g.cancel==null?Kl(e,g,n):null),!g.plan||n!==g.plan.third)return;const{index:h,leaf:c,t:m}=g.plan,u=qa(h),o=g.age,k=o-m,w=no(o/(m-cn)),f=no((k-cn)/Yl),a=g.cancel==null?1:1-no((o-g.cancel)/.18),l=w*(1-f)*a;if(!l)return;const v=Math.min(.065,Math.abs(k)),r=v-Math.max(0,v-cn)**2/(2*(.065-cn)),x=Math.abs(k)<cn?ja(g.d,c):ma(g,c,m+Math.sign(k)*r),y=va(b,g,h,x,.35,Rn(p[h])),M=Rn(p[1]),P=y.wrist.clone().sub(Rn(p[h])),S=i.upper+i.fore-8e-4,R=ji((P.length()-S+.03)/.16)*.408;P.y=0;const F=Ro.clone().cross(P.normalize()),z=new _e().makeRotationAxis(F,l*R);z.setPosition(M.clone().sub(M.clone().applyMatrix4(z)));for(const V of[1,2,9,10,11,12,13,14])p[V].premultiply(z);const A=Rn(p[h]),q=Rn(p[h+2]),H=Rn(p[h+1]),E=q.lerp(y.wrist,l);E.sub(A).clampLength(Math.abs(i.upper-i.fore)+.002,S).add(A);const T=H.sub(A).normalize().lerp(new fe(u*.83,-1,.34),l),N=Rt(A,E,T,i.upper,i.fore);d(p[h],A,N,Bt.upper),d(p[h+1],N,E,Bt.fore);const C=p[h+2],G=new Yt().setFromRotationMatrix(C).slerp(y.rotation,l);C.makeRotationFromQuaternion(G).setPosition(E);const $=s.uniforms.affect.value,I=.06+.29*no((k+.126)/.093)*(1-no((k-cn)/.102));$.w+=(I-$.w)*l}function Jl(){const e=On(3);e.stamp(0,-3,1,22.5,20,26,0),e.stamp(-1,-21,0,21,29,32,0),e.stamp(-1,-37,1,18.1,29,36,0),e.stamp(-12,-35,-17,13,26,18,.12),e.stamp(-7,-44,23,11,27,14,0),e.stamp(-1,-56,1,14.9,20,36,0),e.segment([[-8,-15,-17,13],[-16,-32,-28,13],[-22,-49,-36,12],[-26,-63,-43,10.7],[-29,-74,-41,9.8],[-29,-86,-36,9],[-28,-91,-35,6.4]],1);for(let t=0;t<4;t++){const n=t-1.5,d=18.7*n,g=[9.45,9.58,9.08,8.05][t],b=[-79,-82,-78,-71][t],p=[74,80,74,61][t],i=[.77,1,1.12,1.33][t],s=[.6,1,0,-3][t];e.segment([[s,-43,d*.76,g+5.8],[s,-62,d*.96,g+3.5],[s,b,d,g+.8],[s-2*i,b-p*.28,d+n*.8,g-.23],[s-5*i,b-p*.485,d+n,g+.18],[s-12*i,b-p*.696,d+1.3*n,g-1.13],[s-15*i,b-p*.779,d+1.3*n,g-1.19],[s-23*i,b-p*.927,d+n,g-1.3],[s-26*i,b-p*.96,d+n,g-2.39]],0),e.segment([[s+14,-23,d*.45,4.7],[s+13,-55,d*.92,3.56],[s+9,b+3,d,3]],0)}return e.mesh()}function e3(e,t,n){const d=e?1:-1;n(t,[[-.165,.003,.006,-.01,-d*.024],[-.151,.009,.024,-.007,-d*.021],[-.134,.011,.034,0,-d*.014],[-.111,.011,.037,0,-d*.006],[-.079,.013,.039,0,0],[-.046,.021,.039,0,-d*.001],[-.014,.022,.029,0,0],[.012,.018,.023,0,0]],28,6,(g,b,p,i)=>{i>0&&i<4&&(g[0]-=d*.005*p,g[1]-=.006*p)}),n(t,[[-.096,.004,.005,-.035,-d*.028],[-.077,.01,.01,-.042,-d*.029],[-.046,.013,.014,-.033,-d*.021],[-.017,.011,.012,-.018,-d*.009]],31,5)}function t3(e,t,n,d){const g=e?1:-1;n(t,Jl(),g);for(let b=0;b<4;b++){const p=(b-1.5)*.0197,i=[-.1435,-.151,-.141,-.121][b],s=[-.0084,-.0138,-.0172,-.0256][b]*g;d("c68770",s,i,p,.0047,.006,.0054,28,8,6)}}const Ti=`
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
`,n3=`
  if(kind!=2.){
   float thumb=paintId==2.&&p.x*(j==11?-1.:1.)<0. ? 1. : 0.;
   ${Ti}
  }else if(affect.z<.5&&p.y<-.071){
   // Keep the calibrated grip on Lan's cup and wrapped street food.
   float q=smoothstep(.07,.157,-p.y)*affect.w;
   p.x-=(j==11?-1.:1.)*.024*q;
   p.y+=.036*q;
  }`,o3=`
 #ifndef LAN_HERO
 if(kind==28.||kind==31.){
   float thumb=kind==31.?1.:dye/7.;
   ${Ti}
   kind=2.;
   dye=0.;
 }else
 #endif
`;let K1;function a3(){if(K1)return K1;const e=256;let t=147533;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}const d=new Uint8Array(e*e*4),g=[4,8,16,32,64,128].map(i=>{const s=Float32Array.from({length:i*i},()=>n()-.5);return(h,c)=>{const m=h*i/e,u=c*i/e,o=m|0,k=u|0,w=(o+1)%i,f=(k+1)%i,a=(m-o)**2*(3-2*(m-o)),l=(u-k)**2*(3-2*(u-k));return(s[k*i+o]*(1-a)+s[k*i+w]*a)*(1-l)+(s[f*i+o]*(1-a)+s[f*i+w]*a)*l}}),b=i=>Math.min(255,Math.max(0,Math.round(128+i*255)));for(let i=0;i<e;i++)for(let s=0;s<e;s++){const h=4*(s+i*e),c=g[0](s,i),m=g[1](s,i),u=g[2](s,i),o=g[3](s,i),k=g[4](s,i),w=g[5](s,i),f=n()-.5,a=s+.71*u+.24*k,l=i+.53*m+.31*o,v=Math.floor(a/4)-Math.floor(l/4)&3,r=-Math.cos(a*1.5707963),x=-Math.cos(l*1.5707963);d[h]=b((v<2?r:x)*.305+.056*(r+x)+.21*f+.17*o),d[h+1]=b(.29*f+.32*w+.19*k),d[h+2]=b(.39*w+.4*k+.48*o+.18*f),d[h+3]=b(.66*c+.46*m+.28*u+.13*o)}for(let i=0;i<6700;i++){const s=e*n(),h=e*n(),c=.55+.64*n(),m=34+78*n();for(let u=(h|0)-1;u<=(h|0)+2;u++)for(let o=(s|0)-1;o<=(s|0)+2;o++){const k=((o-s)**2+1.23*(u-h)**2)/(c*c);if(k>=2.25)continue;const w=4*((o+e)%e+(u+e)%e*e)+1,f=Math.max(0,1-k)**2,a=Math.max(0,1-Math.abs(k-1));d[w]=Math.min(255,Math.max(0,Math.round(d[w]+m*(.14*a-f))))}}const p=new Vo(d,e,e);return p.name="Indigo · twill, pores, pigment and dye",p.wrapS=p.wrapT=Sa,p.minFilter=Aa,p.magFilter=Bo,p.generateMipmaps=!0,p.needsUpdate=!0,K1=p,p}const s3=["b98370","ac775f","be8875","bd8c76","b7836c","b88972","b8846e","b6826c","b2816d"];function i3(e){return s3[e]||"b6816a"}const r3=`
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
`,u1=0,Zn=-Math.PI/2,d1=Math.PI,Kn=Math.PI/2,O0=3,h1=1,m1=2,Ii=4,z0=7,Nn=c0.level,Vs=(e,t,n,d)=>Math.atan2(e-n,t-d);function c3(e,t){const n=Math.abs(t);return n<.38&&Math.abs(e-M1.post)<.38?!1:Or(e,t)||n<=c0.outer-.37&&e>=c0.west+.36&&(e<=c0.inner-.38||n>=c0.north+.39&&e<=5.77)}function l3(){const{bay:e,landing:t,apron:n,run:d}=c0,g=e-.41,b=e+.41,p=e+.5;function i(u,o){const k=o?g:b,w=o?p:g,f=o?-6.93:-5.93,a=o===u<0?-6.93:-5.93,l=[[5.48,e,2.48,u<0?d1:u1,"watch"],[4.88,k],[n+.06,k],[t-.06,k],[-1.36,p],[-4.63,p],[f,w],[f,10.88],[-6.77,9.1],[-6.77,2.35],[a,.73]].map(([v,r,...x])=>[v,u*r,...x]);return o?l:l.slice(1).reverse()}const s=[...i(-1,!0),...i(1,!1),...i(1,!0),...i(-1,!1)];function h(u){const o=hi(u.x,u.z);u.v=Math.min(u.v,1.31-.75*o),u.cadence=(1-o)/.665+o/d}const c=["Cable watch","Lighting checks","Sound runner","East relay","Shift change","Night courier"],m=[0,-.42,.31,.14,.47,-.28];return[30,44,17,4,18,39].map((u,o)=>{const k=ui(8107+o*83,"H-3 · "+c[o],u,1.31,s,"both",Nn,h);return k.hallRun=!0,k.offset=1.24+k.period*o/c.length+m[o],k})}function f3(){const e=Er();for(const b of e)b.shift=Ii;const t=(b,p,i={})=>e.push({route:b,shift:p,pose:i});function n(b,p,i,s,h,c,m,u=0,o=0){const k=3011+e.length*61,w={name:"H-3 · "+p,id:i,seed:k,offset:k*.319%32,height:.96+.082*(k*17%37)/36,stride:.68};t(w,b,{x:s,z:h,y:u,yaw:c,activity:m,speed:0,step:0,focus:1,reply:o})}function d(b,p,i,s,h,c,m,u,o=0,k="chat"){const w=e.length*.27;n(b,p+" A",i,h,c,Vs(h,c,m,u),"chat",o,w),n(b,p+" B",s,m,u,Vs(m,u,h,c),k,o,w+.5)}function g(b,p,i,s,h,c=0){t(ui(5107+e.length*83,"H-3 · "+p,i,s,h,"both",c),b)}for(const b of l3())t(b,z0);return d(z0,"Watch handover",40,37,-5.76,-8.62,-5.65,-7.43,Nn,"drink"),n(z0,"South lookout",38,-5.72,9.52,-.48,"drink",Nn),n(z0,"North rig",81,-4.47,-12.07,d1,"check",Nn),n(z0,"Signal desk",89,-5.69,7.96,u1,"check",Nn),d(O0,"Hoist crew",3,91,-5.74,3.77,-5.69,2.58,Nn,"scan"),n(O0,"Crane log",87,-5.71,-4.68,Zn,"letters",Nn),n(z0,"Bank interlock",55,-.79,-10.88,u1,"check"),n(z0,"Pressure tags",58,4.87,-10.34,Zn,"scan"),d(z0,"At the loading bay",18,98,-5.67,11.77,-4.47,11.31),g(z0,"Parts delivery",29,.98,[[.56,12.72,4.7,d1,"cargo"],[-2.57,12.77,3.6,Kn,"cargo"]]),g(z0,"Aisle steward",32,1.19,[[4.62,-2.93,4.2,u1,"check"],[4.8,1.46,2.65,Zn,"check"]]),d(O0,"Shift lead",39,22,-2.38,1.53,-1.22,1.24,0,"check"),d(O0,"Meal break",37,4,3.49,2.9,3.25,4.23),d(O0,"Parts queue",74,17,-5.35,6.92,-4.89,8.18),n(O0,"Box intake",101,-5.68,3.41,Kn,"cargo"),n(O0,"Inventory",44,-4.86,1.98,Kn,"check"),g(O0,"Floor courier",95,1.3,[[.11,-7.12,3.5,Zn,"cargo"],[.36,-1.77],[.15,2.56],[.05,8.14,4.8,Kn,"cargo"]]),g(O0,"Manifest",87,.99,[[-1.57,4.54,4.3,d1,"letters"],[-1.4,9.71,2.1,Zn,"letters"]]),d(h1,"Dispatch",40,59,3.14,-2.13,3.05,-.9,0,"scan"),n(h1,"Batch receipt",49,-1.17,-6.98,Kn,"check"),d(h1,"Load ticket",17,52,-4.92,-.44,-6.04,-.59,0,"letters"),d(m1,"After hours",18,38,-2.72,-3.12,-3.91,-3.41,0,"drink"),d(m1,"Night class",32,3,1.96,-.69,2.47,-1.84),g(m1,"Night parcels",98,1.14,[[-3.49,9.91,3.2,Kn,"cargo"],[-3.19,.16,4.7,Zn,"cargo"]]),e.push(...Ur()),e.map(b=>({...b,hall:!0,homeX:b.pose.x,homeZ:b.pose.z,homeYaw:b.pose.yaw,ox:0,oz:0,last:-1,d:0,rank:0,drawn:!1}))}function p3(e,t,n,d){if(!(e.shift&(d?Ii:n>.5?m1:h1)))return null;const{route:g,pose:b}=e;if(g.console)return b;if(g.nodes)return di(g,t,n,b),g.hallRun&&(b.hallRun=!0,b.y=ra(b.x)),b;b.x=e.homeX,b.z=e.homeZ;const p=(t*.288+(b.reply||0))%1;return b.chat=b.activity==="chat"&&p>.05&&p<.45,b.yaw=e.homeYaw+(g.crew?0:.061*Math.sin(t*.71+g.offset)),b}const{abs:$t,sin:wo,cos:ko,max:Ot,min:Ht,sqrt:Mo}=Math,Jo=18,Q1=4,u3=[0,1].map(e=>mi.map((t,n)=>Cn(n,0,e)).filter((t,n)=>n&&n!==17&&n!==18));function d3(e,t){return e.rank-t.rank}const h3=[[1,0,1],[-1,0,1],[.8,.6,1],[-.8,.6,1],[.8,-.6,1],[-.8,-.6,1],[.8,.6,.82],[-.8,.6,.82],[.8,-.6,.82],[-.8,-.6,.82]];function m3(){const e=f3(),t=Hr.map(r=>({route:r,pose:{},drawn:!1,ox:0,oz:0,last:-1,d:0,rank:0,prevX:0,prevZ:0,fresh:!0})),n=new Map(t.map(r=>[r.route,r])),d={v:{},footBlocked:(r,x)=>d.player.footBlocked(r,x)},g=[],b=[],p=[],i=[],s=[];let h=-1,c=1/0,m=1/0,u=-1,o=0;function k(r,x,y){c=r,m=x,u=y,g.length=s.length=0;for(const M of t){const P=M.route;P.shift!=="both"&&P.shift==="night"!==y||(r-P.x)**2+(x-P.z)**2<=(Jo+Q1+P.radius)**2&&g.push(M)}for(const M of u3[+y])(r-M.x)**2+(x-M.z)**2<=(Q1+7)**2&&s.push(M)}function w(r,x,y,M){var P;return x.y===c0.level||x.hallRun?!c3(y,M):y>42.16&&$t(M)<23.75&&$t(x.y-fs(y,M))>.45?!0:(P=r.footBlocked)==null?void 0:P.call(r,y,M)}function f(r,x,y,M,P){let S=.2304;for(let R=0;R<i.length;R++){const F=i[R];if(r===F||$t(r.y-F.y)>.65)continue;const z=x-F.x,A=y-F.z;if(z*z+A*A>9)continue;const q=M+F.speed*wo(F.yaw),H=P+F.speed*ko(F.yaw),E=Ht(.4,Ot(0,-(z*q+A*H)/Ot(.001,q*q+H*H))),T=(z+E*q)**2+(A+E*H)**2;T<S&&(S=T)}return S}function a(r,x,y,M){var G;const P=r.pose,{x:S,z:R}=P,F=Math.sign(R)*c0.bay,z=Math.sign(R-F),A=(x.p.z-F)*z,q=.61,H=Ot(1.6,Ht(3,.89+.54*$t(((G=x.v)==null?void 0:G.x)||0))),E=Ot(0,Ht(1,(H-$t(S-x.p.x))/(H-.57))),T=A>.304?Ot(-.14,Ht(.41,A-.545)):q,N=(z*T+F-R)*E*E*(3-2*E),C=y*1.72;r.oz=M?N:r.oz+Ot(-C,Ht(C,N-r.oz)),r.ox=M?0:r.ox-Ot(-C,Ht(C,r.ox)),P.z=F+Ot(-q,Ht(q,R+r.oz-F)),P.x=S+r.ox,P.y=ra(P.x)}function l(r,x,y,M){var ee,ie;const P=r.pose,{x:S,z:R}=P;if(r.route.hallRun&&S>-.12&&S<4.63)return a(r,x,y,M);const F=S-x.p.x,z=R-x.p.z,A=-P.speed*wo(P.yaw),q=-P.speed*ko(P.yaw),H=A-(((ee=x.v)==null?void 0:ee.x)||0),E=q-(((ie=x.v)==null?void 0:ie.z)||0),T=H*H+E*E,N=x.bike&&!x.bike.sky&&Number.isFinite(x.bike.yaw),C=N?wo(x.bike.yaw):0,G=N?ko(x.bike.yaw):0,$=T>.001?Ht(N?.56:.38,Ot(0,-(F*H+z*E)/T)):0,I=F+$*H,V=z+$*E,Y=Ht(.59,Ot(-.59,I*C+V*G)),_=I-C*Y,X=V-G*Y,K=_*_+X*X,j=x.bike?.89:.615;let U=0,W=0;if(K<j*j){let te=_,J=X;N?(te=G,J=-C):T>.04?(te=E,J=-H):K<.01&&(te=ko(P.yaw),J=-wo(P.yaw));const Z=Mo(te*te+J*J);te/=Z,J/=Z;const ae=te*r.ox+J*r.oz,ce=_*te+X*J;($t(ae)>.08?ae<0:$t(ce)>.04?ce<0:r.route.seed%2)&&(te=-te,J=-J);let le=1/0;for(const[oe,de,ve]of h3){const ye=oe*te-J*de,Ce=oe*J+te*de,Me=_*ye+X*Ce,Pe=Ht(.94,Mo(Me*Me+j*j-K)-Me)*ve,Ie=ye*Pe,qe=Ce*Pe;if(w(x,P,S+Ie,R+qe))continue;const lt=f(P,S+Ie,R+qe,A,q),Ee=Ht(.59,Ot(-.59,(I+Ie)*C+(V+qe)*G)),Ye=30*(N?Ot(0,.7**2-(I+Ie-C*Ee)**2-(V+qe-G*Ee)**2):0)+40*(.48*.48-lt)+.13*Pe+(Ie-r.ox)**2+(qe-r.oz)**2+(de?.5:0)+(ve<1?.26:0)+($>0&&w(x,P,S+Ie+A*$,R+qe+q*$)?2:0);if(Ye<le&&(le=Ye,U=Ie,W=qe),Ye<.5)break}}else if(!r.ox&&!r.oz)return;const Q=U-r.ox,ne=W-r.oz,D=Mo(Q*Q+ne*ne),L=M?1:Ht(1-Math.exp(-y*(K<j*j?15:7)),y*2.45/Ot(.001,D));let O=r.ox+Q*L,B=r.oz+ne*L;O*O+B*B<4e-6&&(O=B=0);for(let te=0;te<3;te++){let J=!1;for(let Z=-1;Z<i.length;Z++){const ae=Z<0?x.p:i[Z];if(P===ae||$t(P.y-ae.y)>.65)continue;const ce=S+O-ae.x,le=R+B-ae.z,oe=Z<0&&N?Ht(.59,Ot(-.59,ce*C+le*G)):0,de=ce-oe*C,ve=le-oe*G,ye=de*de+ve*ve,Ce=Z<0?x.bike?.56:.485:.45;if(ye>=Ce*Ce||ye<1e-6)continue;const Me=Mo(ye);let Pe=Ce/Me-1;if(Z<0&&N&&w(x,P,S+O+de*Pe,R+B+ve*Pe)){let Ie=0,qe=Pe;for(let lt=0;lt<4;lt++){const Ee=(Ie+qe)*.5;w(x,P,S+O+de*Ee,R+B+ve*Ee)?qe=Ee:Ie=Ee}Pe=Ie}O+=de*Pe,B+=ve*Pe,J=!0}if(!J)break}if(!M){const te=S+O-r.prevX,J=R+B-r.prevZ,Z=Mo(te*te+J*J);Z>y*4.7&&(O=r.prevX-S+te*y*4.7/Z,B=r.prevZ-R+J*y*4.7/Z)}w(x,P,S+O,R+B)&&(!M&&!w(x,P,r.prevX,R+B)?O=r.prevX-S:!M&&!w(x,P,S+O,r.prevZ)?B=r.prevZ-R:O=B=0),r.ox=O,r.oz=B,P.x=S+O,P.z=R+B,r.route.hallRun?P.y=ra(P.x):P.x>42.16&&$t(P.z)<23.75&&(P.y=fs(P.x,P.z))}function v(r,x,y){var E;o++,p.length=b.length=i.length=0;const M=Ot(0,Ht(.1,x-h)),P=x<h||x-h>.3;h=x;const S=r==null?void 0:r.company;if(S==null||S.nearby.clear(),!(r!=null&&r.p)||r.atHome||r.p.y>10)return p;const{x:R,y:F,z}=r.p,A=y>.5,q=r.bike?32:16,H=n.get((E=S==null?void 0:S.active)==null?void 0:E.route);if(H&&S.actor){const T=Object.assign(H.pose,S.actor);H.d=(R-T.x)**2+(z-T.z)**2,H.rank=-1,H.talking=S.conversation===S.active,H.talking&&(T.speed=0,T.focus=1,T.yaw=Math.atan2(T.x-R,T.z-z)),p.push(H),i.push(T),S.nearby.set(S.active,T)}(u!==A||(c-R)**2+(m-z)**2>Q1**2)&&k(R,z,A);for(let T=0;T<g.length;T++){const N=g[T],C=N.route;if(N===H||r.friday&&C.name.startsWith("Annex ·")||(R-C.x)**2+(z-C.z)**2>(Jo+C.radius)**2||!C.ramp&&$t(F-C.y)>5.5)continue;N.prevX=N.pose.x,N.prevZ=N.pose.z;const G=S==null?void 0:S.identify(C);N.talking=!!G&&S.conversation===G;const $=N.talking&&N.last===o-1?N.pose:di(C,x,y,N.pose),I=(R-$.x)**2+(z-$.z)**2+2*(F-$.y)**2;I>=Jo*Jo||(N.d=I,N.rank=G&&I<9?0:N.drawn?I-Ht(.24*I,9):I,p.push(N),!(I>49||$t(F-$.y)>1.4||$.y===4.8)&&(N.fresh=N.last!==o-1||P,N.fresh&&(N.ox=N.oz=0),N.last=o,i.push($),G&&S.nearby.set(G,$),N.talking?($.speed=0,$.focus=1,$.activity="chat",$.chat=!0,$.yaw=Math.atan2($.x-R,$.z-z)):(I<q||N.ox||N.oz)&&b.push(N)))}if(R>-9.6&&R<9.8&&$t(z)<15.6&&F<9)for(const T of e){T.prevX=T.pose.x,T.prevZ=T.pose.z;const N=p3(T,x,y,r.friday);if(!N)continue;const C=N.y-F;T.d=(R-N.x)**2+(z-N.z)**2+C*C,T.rank=T.d*(T.route.crew?.016:N.y>0?.22:.54)*(T.drawn?.85:1),p.push(T),!(T.d>49||$t(C)>1.4)&&(T.fresh=T.last!==o-1||P,T.fresh&&(T.ox=T.oz=0),T.last=o,i.push(N),!T.route.crew&&!T.route.console&&(T.d<q||T.ox||T.oz)&&b.push(T))}if(b.length){for(const T of s)i.push(T);if(R>9&&R<25&&$t(z)<19&&i.push(Cn(17,x,y),Cn(18,x,y)),H&&S.actor){const T=S.actor;d.player=r,d.p=T,d.v.x=-T.speed*wo(T.yaw),d.v.z=-T.speed*ko(T.yaw),i.push(r.p);for(const N of b){const C=(N.pose.x-T.x)**2+(N.pose.z-T.z)**2;l(N,C<N.d?d:r,M,N.fresh)}}else for(const T of b)l(T,r,M,T.fresh)}return p.sort(d3),p}return{crowd:t,dancers:e,sample:v}}const v3=[3168621,12887159,7418929,9615276,11763763,2902341,4540006,12019015,13287593,3757652,8668242,5864087,8550485,4208708,13603194,6912361,2180962,12303267,14469024,3695717,5844803,10183243,6055793,2633277],g3=[2573912,5532774,11363128,4810106,9062461,3561307,6776655,12683062],b3=[2241603,4473414,2894127,6376509,4409405,2304053,4479597,4732483,7825489],x3=[14531716,3948866,9020057,11902853,2112850,7683644,12370346];function y3(e,t,n,d){let g=(e+1)*48271;const b=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,p=w=>w[Math.floor(w.length*b())],i=n||t==="cargo"||t==="scan"||t==="probe"||t==="radio",s=p(i?g3:v3),h=p(b3),c=p(x3),m=b(),u=i?n||m<.45?4:m<.7?3:0:m<.47?0:m<.62?1:m<.74?2:m<.88?3:m<.96?-14:17,o=b()-.5,k=!n&&t!=="cargo"&&b()<.085;return{dye:s,denim:h,edge:c,pattern:u,chest:1+o*.115+.062*(b()-.5),waist:1+o*.166+.115*(b()-.5),limbs:.974+o*.146+.064*(b()-.5),faceWidth:.94+.12*b(),faceHeight:.965+.07*b(),portrait:k?+d:(d?6:3)+Math.floor(b()*3),elder:k,tan:.71+.42*b(),warmth:b()-.5,pace:.87+.26*b(),ease:b()-.5}}function w3(e,t,n){if(e.length<=18)return 18;const d=n?23:34;let g=0,b=0;for(const p of e){if(p.hall&&t<9)return d;if(!(p.d>=49||Math.abs(p.pose.y-t)>1.4)&&(g+=Math.min(1,(49-p.d)/24),p.d<16&&(b+=Math.min(1,(16-p.d)/7)),g>=8&&b>=2))return d}return g=Math.min(8,g)*Math.min(1,b*.5),18+Math.floor((d-18)*Math.max(0,g-4)*.25)}const Qn=[[0,18,64,-25],[6,34,75,1],[15,45,79,18],[26,53,78,35],[42,60,79,57],[58,65,79,78],[80,72,80,94],[98,74,80,102],[112,75,80,104],[130,76,84,103],[151,77,84,98],[175,73,79,86],[197,57,64,69],[211,32,35,42],[217,3,1,8]],{sin:ze,cos:ct,exp:Li,abs:j1,max:X0,min:oo,PI:fn}=Math,pe=(e,t)=>Li(-e*e/(t*t));function Fi(e,t,n=1,d=1){const g=e/n,b=(7.3*pe(t-90,27)+2.55*pe(t-85,20))*pe(g,11.8+2.2*pe(t-111,15)),p=(t-74)/(t<74?10.1:13.6),i=11.95*Li(-p*p*(.91+.18*p*p))*pe(g,10.3)*(1+.0032*g*g),s=4.75*pe(g,4.25)*pe(t-65.2,5.3),h=7.95*pe(g-12.3,6.1)*pe(t-70.5,6.8);return 2.8*pe(g-9.4,3.7)*pe(t-66.3,2.45)+1.29*pe(g-17.5,3.05)*pe(t-66,4.6)-h-d*(b+i+s)}function qi(e,t){return{19:0,21:1,27:1,31:0,33:2,23:5,105:0,1:7,2:3,4:4,5:6,18:3,24:5,37:4,55:8}[e]??(t?3+(e*7+(e>>2))%3:6+(e*5+(e>>2))%3)}function k3(e,t,n,d){const g=(t?.994:1.054)+.024*ze(e*3.16+.5),b=(t?-1:3)+2.4*ct(e*1.45),p=1+.02*ct(3.5*e),i=e===33?4:1.5*ze(e*.81),s=(t?.963:1.024)+.052*ct(e),h=(t?.98:1.052)+.064*ze(e),c=[],{line:m}=Ri(e,t,n),u=new Map;function o(k,w,f){if(k<.028)return 1;let a=u.get(w);if(a===void 0||a.back!==f<0){const v=Math.atan2(w,f)-(d?0:.4*w+.066*w*f);a={height:m(v,ct(v)),back:f<0},u.set(w,a)}const l=oo(1,X0(0,(k*1e3-a.height+11+X0(0,-f)*9)/(f>.56?13:26)));return 1-.963*l*l*(3-2*l)}for(let k=0;k<Qn.length-1;k++){const w=Qn[k],f=Qn[k+1],a=Qn[X0(0,k-1)],l=Qn[oo(k+2,Qn.length-1)],v=f[0]-w[0],r=d?1:Math.ceil(v/(w[0]<132?1.84:4.5));for(let x=0;x<r;x++){const y=x/r,M=w[0]+v*y,[P,S,R]=[1,2,3].map(F=>w[F]*(1+2*y)*(1-y)**2+f[F]*(3-2*y)*y*y+v*y*(1-y)*((1-y)*(f[F]-a[F])/(f[0]-a[0])-y*(l[F]-w[F])/(l[0]-w[0])));c.push([M/1e3,(g*P+b*pe(M-34,22)+i*pe(M-56,30))*.001,S*p*.001,R*.001])}}return c.push([.217,.002,.001,.008]),{rows:c,shade:o,sculpt(k,w,f,a){if(!d){const A=Math.atan2(w,f)-.4*w-.066*w*f;w=ze(A),f=ct(A),k[0]=c[a][1]*w}const l=k[1]*1e3,v=j1(k[0])*1e3;if(f<=0){k[2]=-c[a][3]*f;return}const r=pe(v-31,17),x=k[0]<0?-1:1,y=x*ct(e*18.1),M=pe(l-38,31);k[0]*=1-.017*pe(l-22,20)+.008*pe(l-67,18)+y*.011*M*f;const P=oo(1,v/12);k[1]+=P*92e-5*y*pe(v-41,29)*pe(l-58,47);let S=-1e3*c[a][2]*f**.76;S+=r*(9*pe(l-105,13)-5.7*pe(l-104,6)-4*pe(l-123,8));const R=v-31,F=l-104-.077*R,z=X0(0,1-(R/16)**2);S-=1.95*pe(R,10)*pe(F,6.3),S-=1.28*pe(F-5.8*z,2.55)*z+.99*pe(F+6.8*z,2.75)*z,S+=1.09*pe(F-8.1*z-1.7,1.85)*z,S-=4.85*pe(v-39,24)*pe(l-82,22)+(i*.7+2.62)*pe(v-36,24)*pe(l-62,26),S-=2.65*pe(v,24)*pe(l-15,11),S+=.88*pe(v-21+(l-52)*.31,4.8)*pe(l-52,12),l>42&&l<167&&v<48&&(S+=Fi(v,l,s,h)),S+=1.14*pe(v,3.4)*pe(l-55,7),S-=5*pe(v,23)*pe(l-45,16)+3.4*pe(v-5,15)*pe(l-46,4)+4*pe(v,16)*pe(l-37,4.6),S+=1.79*pe(v,19)*pe(l-42,1.7)+1.72*pe(v,17)*pe(l-28,6)+1.85*pe(v-23,5.8)*pe(l-42,6.6),n&&(S+=1.4*pe(v-32,19)*pe(l-92,2.7)+1.9*pe(v-20+(l-56)*.39,2.4)*pe(l-56,15)),k[1]-=.004*pe(S+31,26)*pe(l,13)*oo(1,f*3),k[2]=S*.001,k[1]+=P*9e-4*(1+.58*y)*pe(v-21,11)*pe(l-42,10)}}}function Ri(e,t,n){const d=.39*ze(e*1.8+.7),g=!t,b=d<0?1:-1,p=g?.5+.5*ze(1.53*e+.869):n?.8:.43,i=d-.18*b;function s(h,c){const m=X0(0,c),u=X0(0,-c),o=j1(h);return 91+m**.73*(n?90:g?65+14*p:83)-u*(34+6*p)-28*pe(o-1.25,.148)+27*pe(o-1.62,.29)+9*pe(o-1.93,.24)+9*pe(o-.79,.24)*p+7*pe(h-i,.105)+2.2*ze(9*h+e)+2.8*ct(3*h)+4*ze(4*h+e*.53)+1.6*ct(21*h)}return{part:d,short:g,crop:p,sidePart:i,line:s}}function M3({who:e,female:t,aged:n,far:d,hair:g,form:b,ribbon:p}){const{part:i,short:s,crop:h,sidePart:c,line:m}=Ri(e,t,n),u=[21,22,25,26,29,30,33].includes(e),o=n?"aea296":t?"49332f":"382723",k=d?6:19,w=i<0?1:-1;function f(l,v,r){const x=ct(l),y=ze(l),M=X0(0,-x),P=m(l,x),S=(1-v)*Math.acos((P-122)/110),R=ze(S),F=ct(S),z=.46*i*ze(fn*v),A=s?-1:1,q=pe(l-c-w*.49,.65)*pe(v-.29,.39),H=pe(v-.49,.29)*(3.8+2.6*ze(e*2.7+A*l)+1.6*ct(6*l+e))+q*(4+5*(1-h))-3.2*pe(l-c,.114+.28*v)*pe(v-.18,.41),E=pe(v,.106),T=r+H+2.25-.62*h-4*E+2.1*pe(v-.28,.19)*j1(y),N=x<0?114*x:102*x**.79,C=(1-oo(1,v*4))*M**1.7,G=[(.087+T*.001-.004*E-.0017*h)*R*y+.006*i*v+.0022*w*q,.122+(.107+T*.001)*F+.009*z*y,.002-.001*(N+T*x)*R-.018*C];if(u){const $=X0(0,oo(1,(G[1]-.104)/.043));G[0]*=1-.07*$,G[2]*=1-.23*$,G[1]-=.009*$}return G}if(b(g,Array.from({length:k+1},(l,v)=>[v/k,.08,.1]),3,60,(l,v,r,x)=>{const y=Math.atan2(v,r),M=x/k,P=f(y,M,1.1*ze(13*y+e)+1.25*ze(18*y+4*M+e));x||(P[0]*=.88,P[2]*=.82,P[1]+=.0019*ct(23*y+e)),l.splice(0,3,...P)},!1),d)return;if(!u)for(let l=0;l<116;l++){const v=((l+.41*ze(19*l+e))/116-.5)*2*fn,r=v<c?-1:1,x=ze(12*v+e),y=.5+.5*ze(1.26+l*87.81),M=[],P=[];for(let S=0;S<=8;S++){const R=S/8,F=ze(R*fn),z=v+(c-v)*.31*R+r*(.025+.061*x)*F+.056*ze(9*R+l*221)*F,A=f(z,.017+R*.964,1.1+F*(1.3+y*2.1+x)+x*1.35);A[1]-=(.001+.009*y+(s?.004:.002)*x)*(1-R)**7,M.push(A),P.push(135e-6+.0031*F**.68*(.64+.39*y))}p(l%9?g:o,M,P)}const a=n?.008:s?.026-.012*h:.011+.011*(.5+.5*ze(1.3+e*1.7));if(!u)for(let l=0;l<28;l++){const v=(l-13.5+.29*ze(l*342+e))*.092,r=v<c?-1:1,x=.125+.165*pe(v-c-w*.57,.63),y=ze(18*v+e)*.092,M=.51+.37*ze(13*v+e)+.23*ze(l*197);for(let P=-1;P<=1;P++){const S=l*167.7+e+P*43.71,R=.5+.5*ze(S),F=[],z=[];for(let A=0;A<7;A++){const q=(A/6)**1.57,H=ze(fn*q),E=(1-q)**3,T=.019*ze(10*q+S)+.032*ct(8*q+l),N=v-r*x*H+.039*P*(1-.56*q)+y*ze(4.2*q)+T*E,C=f(N,.004+.57*q,(P===0?2:1)+R*2+3*H),G=a*E*(.55*M+.34*R+.24*pe(v,.68));C[0]+=r*G*(.32+.18*ct(l*1.212))*pe(v,.79),C[0]+=r*E*(.0017*ze(q*19+S)+.0025*ct(q*13+l)),C[1]+=.0025*ze(q*16+S)*E,C[0]*=1-.076*E*pe(j1(v)-1.27,.34),C[1]-=G,C[2]-=E*(.001+.005*R+.21*G)*X0(0,ct(v)),F.push(C),z.push(52e-6+(P===0?.0036:.00115)*H**.82*(.65+R*.38))}p((l+5*P)%17?g:o,F,z)}}for(const l of[-1,1])for(let v=0;v<12;v++){const r=l*(1.003+.024*v+.009*ze(v*23)),x=.5+.5*ct(v*491.33+e),y=[f(r-.055*l,.19,2.8),f(r,.084,2.9),f(r+.028*l,.036,3.49),f(r+.041*l,.02,3)];y[2][1]-=.007*x,y[3][1]-=.006+.011*x,y[3][2]+=.0027*ze(v*19+e),p(v%7?g:o,y,[.001,.00135,64e-5,64e-6])}}function Ni(e,t){const n=t?[[.01,77,.5],[.75,85,.84],[1,81,.92],[.84,68,.78]]:[[.02,76,.49],[.23,76,.48],[.34,78,.61],[.47,82,.86],[.59,83.6,.95],[.69,81,.68],[.76,81,.75],[.83,85,.97],[.91,86,.99],[.99,84,.95],[1.02,80,.89],[.96,76,.78],[.77,67,.62]];return{rim:n,shape:(g,b,p,i)=>{const[s,h]=n[i],c=p*s,m=b*e*s,u=pe(c+.76,.36),o=pe(m+.53,.17)*pe(c+.046,.26),k=pe(m+.41,.19)*pe(c-.39,.27),w=pe(m+.74,.21)*pe(c-.05,.32),f=pe(m-.21+.33*c,.16)*pe(c-.22,.51),a=pe(c-.38-m*.27,.12)*pe(m+.09,.36),l=pe(m+.23,.34)*pe(c+.13,.25);g[0]=e*.001*(h+2.3*m+1.57*c+5*o+7.5*u*(1-s)+4.2*f+3.1*a-3.2*l-3*k-6*w-1.8*pe(c-.57,.36)),g[1]=.089+.0276*c-.0026*m,g[2]=7e-4+.0156*m*(1+.22*c-.18*u)+.0061*c+.0042*w+.0031*k-.0013*u}}}function z3(e,t,n,d){const{rim:g,shape:b}=Ni(e,d);n(t,g.map(([,,p])=>[0,1,1,0,0,p]),2,26,b)}function P3({id:e,who:t,hair:n,strand:d,far:g,form:b,ribbon:p}){const i=e===0?.206:e===4?.256:e===2?.312:.13,s=e===4?-.063:.03,h=t*2.19,c=(u,o,k=1)=>{const w=ze(u*fn),f=u**3,a=(1-u)**6,l=o+.3*ze(u*4+h)+.57*u+.117*ze(8*u+h),v=.043*(.76+.36*w-.63*f)*k;return[s*u+.008*w*ze(6*u+h)+v*ze(l),.147-(.147+i)*u+.008*f*ct(3*o+h),.145-.04*a+.025*w+.016*f+.71*v*ct(l)]},m=g?8:16;if(b(n,Array.from({length:m+1},(u,o)=>[o,.04,.04]),3,g?9:18,(u,o,k,w)=>u.splice(0,3,...c(1-w/m,Math.atan2(o,k),.98+.07*ze(o*12+k*5+w*.4)))),!g){for(let u=0;u<32;u++){const o=2*fn*u/32,k=u*25.77+h,w=[],f=[];for(let a=0;a<=13;a++){const l=a/13,v=l*(1-.135*(1+ze(k))*.5),r=l**5,x=c(v,o+.16*ze(8*v+k),.96+.124*ct(k));x[0]+=r*.012*ct(k),x[1]-=r*(.019+.022*ct(k+.4)),x[2]+=r*.014*ze(k),w.push(x),f.push(15e-5+(.0018+.0018*(1+ze(k)))*ze(fn*l)**.54)}p(u%8?n:d,w,f)}for(const u of[-1,1]){const o=u*ze(t*1.8+.7)>0;for(let k=0;k<12;k++){const w=k*51.251+h+u,f=.5+.5*ct(w),a=Math.floor(k/4)-1,l=k%4-1.5,v=[],r=[];for(let x=0;x<=10;x++){const y=x/10,M=ze(y*fn),P=.052+.022*(1-(1-y)**5)+.004*M+.0027*f+.006*ze(6*y+w)*y*y-.011*y**4,S=-.064+.046*y+.008*ze(6*y+a*.45)*M+.0055*a+.009*y**3+.0016*l+.0012*ze(5*y+w)+.005*(f-.5)*y*y;v.push([u*P,.172-(o?.099:.143)*y-.021*f*y*y-(.021+.016*a)*y**3,S]),r.push(75e-6+(65e-5+.0012*f)*M**.78)}p(k%7?n:d,v,r)}}}}const S3=`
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
`,A3=`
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
`,{PI:P0,sin:r0,cos:An,min:J1,max:e1,abs:ea}=Math,Jn=17.11,ta=10.79,H0=(...e)=>new fe(...e);function j3(e,t){const n=[],d=[],g=[],b=[],p=[];let i=0;function s(T,N,C=4){const G=new at("#"+T),$=n.length/3;n.push(...N.attributes.position.array),d.push(...N.attributes.normal.array);for(let I=0;I<N.attributes.position.count;I++)b.push(i,C),g.push(G.r,G.g,G.b);if(N.index)for(let I of N.index.array)p.push($+I);else for(let I=0;I<N.attributes.position.count;I++)p.push($+I);N.dispose()}const h="12191d",c="3e4c52",m="a83924",u="cf9d45",o="bcc2ae",k="93ffec",w=(T,N,C,G,$,I,V,Y=4,_=0)=>s(T,new zt($,I,V).rotateY(_).translate(N,C,G),Y),f=(T,N,C,G,$,I,V=4)=>s(T,new ot($,$,I,18).translate(N,C,G),V),a=(T,N,C,G,$=5)=>{const I=H0(...C).sub(H0(...N)),V=H0(...N).lerp(H0(...C),.5);s(T,new ot(G,G,I.length(),7).applyQuaternion(new Yt().setFromUnitVectors(H0(0,1,0),I.normalize())).translate(...V.toArray()),$)},l=(T,N,C,G,$,I,V)=>s(T,new ro(G,$,I,2,V).translate(0,N,C));l(h,.145,0,.37,.177,.492,.048),l(u,.247,.007,.415,.196,.497,.059),l(c,.323,.104,.382,.143,.258,.038),w(h,0,.201,-.242,.303,.103,.021);for(let T of[-1,1]){w(k,T*.101,.216,-.257,.073,.016,.009,6),a(h,[T*.145,.182,-.149],[T*.179,.102,-.259],.018),f(o,T*.179,.099,-.259,.03,.064,5);for(let N=-2;N<=2;N++)w(c,T*.208,.266,.072+N*.035,.004,.059,.017);w(m,T*.116,.264,.255,.068,.024,.009,6);for(let N of[-1,1])w(o,T*.171,.277,N*.186,.017,.013,.021,5)}w(h,0,.053,-.209,.194,.067,.094);for(let T=-3;T<=3;T++)w(o,T*.023,.059,-.259,.006,.044,.009,5);f(h,0,.37,-.098,.075,.059),f(m,0,.398,-.098,.078,.02),f(c,0,.418,-.098,.063,.029,5),w(o,0,.395,.109,.272,.013,.14,5);for(let T=-3;T<=3;T++)w(h,T*.034,.403,.109,.017,.007,.108,4,-.4);i=1,w("ffae23",0,0,-.078,.035,.013,.01,6);for(let T of[-1,1]){i=T<0?2:3,f(c,0,.08,0,.086,.029),f(u,0,.096,0,.071,.013);for(let N=0;N<30;N++){const C=N*P0/15;a(N%7===0?"d49d59":"243434",[.065*r0(C),.072,.065*An(C)],[.136*r0(C+.21*T),.014,.136*An(C+.21*T)],.011,4),N%5===0&&w(o,.041*r0(C),.105,.041*An(C),.012,.009,.022,5,C)}i=T<0?4:5;for(let N of[-1,1]){const C=.188*N;s(h,new ot(.072,.072,.066,20).rotateZ(P0/2).translate(C,0,0)),s(c,new ot(.044,.044,.075,14).rotateZ(P0/2).translate(C,0,0),5);for(let G=0;G<5;G++){const $=G*P0*.4;w(u,.228*N,.028*An($),.028*r0($),.009,.008,.008)}}}i=6,w("ffb122",0,0,0,.104,.014,.008,6);const v=[];for(let T=0;T<8;T++){i=T+7;const N=["dcc485","537246","ae5942","deb994"][T%4];for(let C of[-1,1])s(N,new zt(.041,.003,.081).rotateZ(-C*.283).translate(.019*C,0,0));T%2===0&&w(c,0,.009,-.01,.034,.003,.012),v.push({x:Jn+.217*r0(T*2.43),z:9.07-T*2.384+.412*An(T*7.32),done:!1})}const r=new Mt;for(let[T,N,C]of[["position",n,3],["normal",d,3],["reflectance",g,3],["jointKind",b,2]])r.setAttribute(T,new Ke(N,C));r.setIndex(p),r.boundingSphere=new mn(H0(),24);const x=Array.from({length:15},()=>new _e),y=new kt({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,glslVersion:t.glslVersion,uniforms:{...t.uniforms,rig:{value:x},firstPerson:{value:0},fit:{value:H0(1,1,1)},outfit:{value:H0(1,1,1)},expression:{value:new o0},affect:{value:new o0}}}),M=new Ve(r,y);M.name="Chổi 07 · Alley recycler",e.add(M);const P=new Ve(new dn(.921,1.067).rotateX(-P0/2),new kt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.003,.006,.01,.68*exp(-dot(st,st)*18.));}"}));P.position.y=.008,M.add(P);let S=7.21,R=1,F=P0,z=.61,A=null,q=0,H=0,E=0;return M.userData.collected=0,(T,N)=>{const C=J1(.1,e1(0,A===null?0:N-A));A=N;const G=T==null?void 0:T.p;M.visible=!G||Math.hypot(G.x-Jn,G.z-S)<36;const $=G&&G.y<1&&ea(G.x-Jn)<(T.bike?1.28:.88)&&ea(G.z-S)<(T.bike?3.1:1.56),I=$&&(G.z-S)*R>-.25;if(q>0){q=e1(0,q-C);const V=q*q*(3-2*q);F=P0*(R===1?1-V:V)}else E=I?E+C:0,z+=(I?0:.662-z)*(1-Math.exp(-C*3.6)),I&&(z*=Math.exp(-C*11)),S+=R*z*C,H+=z*C/.072,(ea(S)>=ta&&S*R>0||E>.78)&&(S=e1(-ta,J1(ta,S)),q=1,R*=-1,z=E=0);M.position.set(Jn,0,S),M.rotation.y=F,x[1].makeRotationY(N*5.12).setPosition(0,.398,-.098);for(let V of[-1,1])x[V<0?2:3].makeRotationY(V*13.74*N).setPosition(V*.179,0,-.259),x[V<0?4:5].makeRotationX(-H).setPosition(0,.077,.13*V);x[6].makeScale($&&r0(N*15)>0?1:.001,1,1).setPosition(0,.29,-.245);for(let V=0;V<v.length;V++){const Y=v[V],_=(Y.z-S)*R;Y.done&&_>8.3&&(!G||Math.hypot(G.x-Jn,G.z-Y.z)>6)&&(Y.done=!1),!Y.done&&_<.182&&_>=.099&&!q&&(Y.done=!0,M.userData.collected++);const X=Y.done?1:q||_<0?0:J1(1,e1(0,(.612-_)/.43)),K=(Y.x-Jn)*(1-X)+.048*r0(8*X)*X*(1-X),j=Y.z-S+.033*r0(X*P0)*R,U=1-X*X;x[V+7].makeRotationFromEuler(new Xt(.417*r0(X*P0),V*6.9-F+X*3.12,.7*r0(X*P0),"YXZ")).scale(H0(U,U,U)).setPosition(K*An(F)-j*r0(F),.016+.049*X,K*r0(F)+j*An(F))}}}const{sin:a0,cos:so}=Math,jo=(...e)=>new fe(...e),T3=jo(0,1,0),I3={check:[21,22,25,32,44,49,51,55,56,57,80,81,82,84,88,89,90],scan:[58,59,91],cargo:[29,95,98,101],credit:[53,74,75,76,77,79,86],radio:[30],probe:[42,48,50,54,78,83,85,94,96,97],drink:[37,38,47,92,99,104,105],kettle:[34,45,46],letters:[43,52,87],paper:[102,103],date:[35,36],mix:[5],keys:[41],array:[2],sing:[93],bass:[100]},T0=new Map(Object.entries(I3).flatMap(([e,t])=>t.map(n=>[n,e])));function L3(e,{set:t,box:n,ell:d,line:g,chain:b,form:p}){const i=T0.get(e),s="a0adb3",h="1d2933",c="e4a045",m="6dddc4";if(i==="cargo"){t(11),n("ad7d53",.17,-.056,-.054,.296,.183,.218,1),n("866246",.17,.036,-.054,.292,.004,.029,4),n("e7d9b3",.17,.04,-.054,.123,.005,.109,1);for(let u of[.074,.266])n(h,u,-.056,-.054,.019,.192,.222,4),n(c,u,.046,-.087,.027,.009,.031,5);for(let u=0;u<14;u++)n("292d3d",.13+.006*u,.044,-.067,.001+.002*(u%2),.002,.032,4);n("9e332e",.191,.044,-.025,.055,.002,.016,4)}if(i==="scan"||i==="radio"){t(14),n(h,-.026,-.061,0,.058,.163,.061,4),n("596069",-.026,-.06,-.03,.064,.109,.009,5);for(let u=0;u<6;u++)n("1a2832",-.026,-.093+.013*u,-.037,.052,.006,.008,4);if(n(s,-.026,.022,0,.066,.017,.074,5),i==="scan"){n("ad2828",-.026,.019,-.06,.075,.069,.133,4),n(h,-.026,.019,-.128,.066,.055,.011,4),n("ff452e",-.026,.019,-.135,.047,.008,.003,6),t(11),n("dfdbbb",.067,-.068,-.028,.106,.009,.076,4),n("a22728",.059,-.061,-.051,.088,.007,.014,4);for(let u=0;u<9;u++)n("1f2126",.033+.006*u,-.061,-.017,.003,.007,.02,4)}else g(h,[-.035,.03,-.013],[-.036,.182,-.011],.007,4),n(m,-.026,.003,-.034,.026,.011,.005,6)}if(i==="kettle"){t(14);const u=-.045;if(e===34){p(s,[[-.178,.037,.037,0,u],[-.018,.046,.046,0,u],[.019,.03,.03,0,u],[.046,.023,.023,0,u]],5,14),p("64402c",[[-.099,.042,.042,0,u],[-.072,.045,.045,0,u]],4,14),p(h,[[.018,.032,.032,0,u],[.022,.032,.032,0,u],[.024,.029,.029,0,u]],4,18),p("bc9154",[[.041,.025,.025,0,u],[.047,.024,.024,0,u],[.048,.019,.019,0,u]],5,18);for(const o of[-.102,-.072,-.021]){const k=o<-.09?.043:.0465;p("c69851",[[o,k,k,0,u],[o+.003,k,k,0,u]],5,16,null,!1)}}else g("744b2e",[0,-.076,.052],[0,-.077,-.056],.015,4),g("beb9ac",[0,-.077,-.056],[0,-.137,-.207],.008,5),d("9f9c8e",0,-.138,-.239,.058,.011,.047,5),d(e===45?"c2934d":"ab5621",0,-.13,-.239,.051,.013,.041,4)}if(i==="letters"){t(11);const u=e===87?"eee2bf":e===43?"4674be":"a85949";for(let o=0;o<4;o++)n(u,.107,-.076+o*.0085,-.031,.222,.008,.172,1,0,o*.008);if(n(e===87?"a64326":"f3cb8c",.051,-.045,-.088,.115,.002,.022,1),e===87)for(let o=0;o<6;o++)n("413323",.089,-.044,-.063+o*.016,.14+.038*a0(o),.002,.005,4);if(e!==87)for(let o=-2;o<3;o++)n("e7b25a",.071,-.044,-.025+o*.018,.164,.002,.003,1)}if(i==="paper"){t(14);const u=e===103?"eab34a":"d3e0d5";for(let o of[-1,1])n(u,-.049,-.026,o*.031,.186,.072,.006,1,-.51*o),n(u,-.049+o*.031,.023,0,.087,.072,.004,1,0,0,-o*.79);if(n("a94736",-.049,-.035,0,.163,.013,.059,1),e===103){t(1),n("1c5357",0,.212,.176,.287,.312,.122,4),n("da9854",0,.163,.24,.238,.134,.046,4),n("ffe8ad",0,.169,.265,.081,.028,.005,1);for(let o of[-1,1])b("213e43",[[o*.104,.175,.154],[o*.116,.434,.085],[o*.12,.457,-.055],[o*.116,.307,-.125],[o*.139,.136,-.066],[o*.106,.114,.156]],.018,1)}}if(i==="sing"){t(14),g(h,[.036,-.132,-.04],[-.047,.016,.064],.018,4),d("433e42",-.055,.027,.071,.034,.032,.034,5,16,10);const u=new fe(-.083,.148,.104).normalize(),o=new fe(u.y,-u.x,0).normalize(),k=new fe().crossVectors(u,o),w=(f,a,l)=>new fe(-.055,.027,.071).addScaledVector(u,l).addScaledVector(o,f).addScaledVector(k,a).toArray();for(let f=-4;f<=4;f++){const a=f*.0065,l=Math.sqrt(.034**2-a*a),v=[];for(let r=0;r<=16;r++)v.push(w(l*so(r*Math.PI/8),l*a0(r*Math.PI/8),a));b(f===0?"c18355":s,v,f===0?.0024:68e-5,5)}for(let f=0;f<12;f++){const a=f*Math.PI/6,l=[];for(let v=0;v<=10;v++){const r=v*.314159,x=.034*a0(r);l.push(w(x*so(a),x*a0(a),.033*so(r)))}b(s,l,53e-5,5)}g("c6884e",w(0,0,-.05),w(0,0,-.044),.019,5),g("675e50",w(0,0,-.204),w(0,0,-.199),.019,5)}if(i==="bass"){t(1);const u="874330";d(u,.079,.078,-.205,.162,.153,.042,4),d(u,-.01,.087,-.205,.163,.117,.044,4),g("c98252",[.045,.082,-.205],[-.558,.294,-.21],.037,4,8);for(const o of[.024,.073])n("221f20",o,.092-.35*o,-.247,.021,.064,.007,4,0,0,-.34);n("936743",.14,.047,-.247,.031,.06,.008,5,0,0,-.34);for(let o=-2;o<=1;o++)g("d9c694",[.142,.053+o*.009,-.251],[-.559,.303+o*.009,-.251],.0013,5);for(let o=0;o<10;o++)n("b69066",-.149-o*.036,.154+o*.0125,-.247,.004,.064,.006,5,0,0,-.34);b("453539",[[.157,.073,-.168],[.137,.393,.071],[-.087,.461,.054],[-.15,.402,-.065],[-.112,.116,-.208]],.019,4)}}const Cs=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function F3(e,t,n=0){const d=(e*t+n)%1;return Cs((d-.07)*5)*(1-Cs((d-.48)*4.2))}function q3(e,t,n,d,g,b=T0.get(e)){if(!b)return null;const p=t*(.946+.008*(e%13))+e*4.872,i=1-n;if(b==="drink"||b==="date")return Ll(e,t,p,b,i,d,g);const s=i*F3(p,.153),h=i*(.5+.5*a0(p*3.67)),c=i*(.5+.5*so(p*1.91)),m=b==="sing"||b==="bass",u=e>=102,o=b==="keys"||b==="kettle"||b==="mix"||b==="array",k=(t*.19+e%2*.5)%1,w=u&&k>.11&&k<.45;return{job:b,c:p,lift:s,beat:h,move:c,chat:w,active:i,lean:u?.015+.084*s:o?.262+.079*c:m?.028:.105+.093*h,pitch:b==="scan"?-.47*s:m?-.03:u?-.31+.28*s:o?-.49+.16*c:-.507+.32*s,yaw:b==="scan"?.61*so(p*.67)*(1-s):u?.087*so(p):.157*a0(p*.87),turn:a0(p*1.94)*(o||m?.137:.063),smile:u?.47:.03}}function R3(e,t,n,d,g,b,p,i,s){const{id:h,mesh:c}=e,m=n?1:-1,{job:u,c:o,lift:k,beat:w,move:f,active:a}=d,l=c.scale.y,v=(S,R,F)=>i.set(S/c.scale.x,R/l,F/c.scale.z),r=(S,R,F)=>i.set(S,R,F).sub(c.position).applyAxisAngle(T3,-c.rotation.y).divide(c.scale);let x=0;if(Vl(e,n,d,g,i)){const{upper:S,fore:R}=e.shape,F=u==="bass"&&!n?jo(-.94,-1,.21):jo(m*.86,-1,.38);return p.copy(Rt(b,i,F,S,R)),0}if(u==="radio")return s;if(u==="sing")i.set(-.272,1.177+.38*w,-.286),x=1.242+1.51*w;else if(u==="kettle")i.set(-.177,1.101+.052*f,-.247),x=1.165+.097*a0(o*2.1);else if(u==="mix"){r(26.744+.055*a0(o*2.11+n),1.181+.021*w,n?-.256+.07*f:.239+.082*w);const S=n?k:0;i.lerp(g.clone().add(jo(.126,.011,-.04)),S),x=1.347+1.51*S}else if(u==="keys"){const S=Math.pow(.5+.5*a0(o*22+n*3.4),2)*a;r(29.707+.053*f,1.136-.022*S,-11.75+m*.093+.079*a0(o*3.07+n)),x=1.29}else if(u==="drink"||u==="date")if(u==="date"&&n===(h===35?0:1)){const S=h===35?-1:1;r(22.105+S*.069,.979+.044*a0(t*1.28)+.014*S,1.912+.024*a0(t*.94)),x=.951}else if(h>=104)v(-.208,.692,-.348-.057*f),x=.889;else return s;else return s;const{upper:y,fore:M}=e.shape,P=i.clone().sub(b);return P.length()>y+M&&i.copy(b).add(P.setLength(y+M)),p.copy(Rt(b,i,jo(m*.743,-1,.41),y,M)),x}const{sin:tt,cos:S0,exp:N3,pow:t1,abs:ln,max:pn,min:Vn,sqrt:Es}=Math,ke=(e,t)=>N3(-(e*e)/(t*t)),jn=[[-3,1,-46,-38],[0,22,-66,-15],[5,33,-74,-1],[14,47,-79,20],[27,57,-78,38],[44,64,-80,61],[66,69,-79,85],[84,73,-81,99],[105,74,-79,104],[122,74,-85,104],[148,76,-84,98],[165,73,-80,90],[181,66,-73,76],[198,46,-55,58],[210,23,-30,40],[215,1,4,7]];function n1(e){let t=0;for(;t<jn.length-2&&e>jn[t+1][0];)t++;const n=jn[t],d=jn[t+1],g=(e-n[0])/(d[0]-n[0]);return[1,2,3].map(b=>{const p=jn[pn(0,t-1)],i=jn[Vn(t+2,jn.length-1)],s=(d[b]-p[b])/(d[0]-p[0]),h=(i[b]-n[b])/(i[0]-n[0]);return(1-g)*(1-g)*((1+2*g)*n[b]+g*(d[0]-n[0])*s)+g*g*((3-2*g)*d[b]+(g-1)*(d[0]-n[0])*h)})}function o1(e,t){const n=ln(e),d=ke(n-31,18),g=n-30.6,b=pn(0,1-(g/16)**2),p=t-109.6-.075*g;return 8.4*d*ke(t-109,13)-5.3*d*ke(t-108,6)-3.3*d*ke(t-126,8)-1.95*ke(g,10)*ke(p,6.5)-1.13*b*ke(p-5.6*b,2.5)-.93*b*ke(p+6.8*b,2.8)+1.01*b*ke(p-8.4*b-1.7,2.1)+.87*ke(n-20+.33*(t-52),4.25)*ke(t-52,12)-5.55*ke(n-39,24)*ke(t-86,21)-1.85*ke(n-33,21)*ke(t-65,24)+Fi(n,t,.973,.99)+1.15*ke(n,3.4)*ke(t-55,6)-5.1*ke(n,23)*ke(t-46,16)-3.7*ke(n-5,14)*ke(t-45,4)-4.6*ke(n,17)*ke(t-35,5)+1.55*ke(n,16)*ke(t-40,1.7)+2.2*ke(n,16)*ke(t-26,5)-2.8*ke(n,21)*ke(t-15,10)+2.4*ke(n-24,6)*ke(t-40,6)}function D3(e){const{position:t}=e.attributes,n=[];for(let d=0;d<t.count;d++){const g=ln(t.getX(d)),b=t.getY(d),p=t.getZ(d),i=Vn(1,pn(0,(-p-30)/26)),s=ke(b-39.8,8.9)*ke(g,19)*i,h=ke(b-83,17)*ke(g-43,20)*i,c=ke(b-116-.11*(g-31),4.7)*ke(g-34,14)*i,m=178-72*(g/76)**2,u=.51*ke(b-m,11)*Vn(1,pn(0,(-p-12)/27)),o=1-.22*c-.16*ke(b-2,8)-u;n.push(o,o*(1-.355*s-.096*h),o*(1-.133*s-.047*h))}return e.setAttribute("color",new Ke(n,3))}function Tn(e,t,n,d,g,b){const p=new L0(n.map(c=>new fe(...c))),i=p.getSpacedPoints(b),{normals:s,binormals:h}=p.computeFrenetFrames(b,!1);e.put(t,Tt(g,b,(c,m)=>{const u=Math.round(b*m),o=c*v0,k=d*(.025+.975*tt(m*Dn)**.63);return i[u].clone().addScaledVector(s[u],k*S0(o)).addScaledVector(h[u],.6*k*tt(o)).toArray()}))}function B3(e){const{put:t,set:n,cable:d,sphere:g,box:b,loft:p,r:i,high:s}=e;n("face",1),p("neck",[[350,75,73,4],[412,87,67,3],[437,79,60,6],[453,68,55,8],[472,57,53,10],[491,51,48,12],[514,49,48,13],[536,51,51,15],[556,53,55,15],[588,51,53,11]],0,s?46:24,(u,o,k)=>{const w=ke(ln(tt(k))-.46-.005*(o-469),.15)*ke(o-493,46);u[2]-=S0(k)*4.5*w}),n("face",2),t("face",D3(Tt(s?192:112,s?142:96,(u,o)=>{const k=(u-.5)*v0,w=k-.36*tt(k)-.05*tt(2*k),f=-3+o*218,[a,l,v]=n1(f),r=S0(w),x=-tt(w)*(a-3.3*ke(f-32,25)-1.6*ke(f-126,20)+1.36*ke(f-67,15)-.94*ke(f-22,20)+.72*tt(w)*ke(f-53,29)),y=r>0?l*t1(r,.76)+o1(x,f)*r:v*-r,M=pn(0,Vn(1,(.43-r)*2.4)),P=M*M*(3-2*M),S=.5-x/209,R=.961-f/209,F=(2.25-.04*x)*ke(ln(x)-23,10)*ke(f-40,11)*pn(0,r);return[x,f+F-3.4*ke(y+32,27)*ke(f+3,12),y,S*(1-P)+(.5-Math.sign(x)*.239)*P,1-pn(.04,Vn(.953,R*(1-P)+.662*P))]})));for(const u of[-1,1]){const{rim:o,shape:k}=Ni(u,!1),w=[],f=Tt(s?40:24,o.length-1,(a,l)=>{const v=-v0*a,r=Math.round(l*(o.length-1)),x=[];k(x,tt(v),S0(v),r);const y=o[r][2];return w.push(y*.69,y*.59,y*.52),[x[0]*994,89+(x[1]*1e3-89)*.936,x[2]*1e3-2]});if(t("skin",f.setAttribute("color",new Ke(w,3))),g("copper",[u*83,70,-7.5],[2.58,2.58,2.58]),s){const a=u*30.6+1.73,l=111.5,[v,r]=n1(l),x=Es(1-(a/v)**2),y=r*t1(x,.76)+o1(a,l)*x;g("glint",[a,l,y-.16],[.73,.55,.44],void 0,9),g("glint",[a-1.53,l+.42,y-.15-.5*u],[.29,.31,.29],void 0,7)}if(s)for(let a=0;a<28;a++){const l=a/27,v=u*(18+28*l),r=106.8+7.15*tt(Dn*l)**.72+2.2*l,[x,y]=n1(r),M=Es(1-(v/x)**2),P=y*t1(M,.76)+o1(v,r)*M;Tn(e,"hair",[[v,r,P+.25],[v+u*l,r+.7,P-1.5],[v+u*l*2.2,r+2*i()+1.1,P-2.9]],.2,3,4)}}n("hair",2);function h(u,o,k=0){const w=S0(u),f=tt(o*Dn/2),a=90+88*pn(0,w)+51*Vn(0,w)-14*ke(ln(u)-1.29,.24)-5*ke(u-.03,.15)+2.4*tt(7*u)+1.4*S0(13*u)+.7*tt(31*u),l=a+(215-a)*f,[v,r,x]=n1(l),y=(.8+5*Vn(1,f*7)+k)*S0(o*Dn/2),M=-(v+y)*tt(u),P=(w>0?r*t1(w,.76)+o1(M,l)*w:x*-w)-y*w;return[M,l+(9+k)*f,P+f*f*6]}t("hair",Tt(s?108:72,24,(u,o)=>h((u-.5)*v0,o))),g("hair",[0,139,75],[64,70,49]),g("hair",[-4,175,114],[54,51,51],[.24,.06,-.28],32),g("web",[0,167,102],[54,21,40],[.7,0,0]);const c=s?272:107;for(let u=0;u<c;u++){const o=((u+.83*i())/c-.5)*v0,k=i()*9,w=i(),f=[];for(let a=0;a<=9;a++){const l=a/9,v=tt(l*Dn),r=(.29+.13*tt(4*o)+.08*tt(o*12))*v*ke(o,1.32),x=h(o+r+.038*tt(5*l+14*o)*v,l*.89,v*(.8+w*5.1));x[2]+=l**3*(84+k),x[1]+=v*k-l**5*14,a||(x[1]-=i()*5),f.push(x)}Tn(e,u%5?"hair":u%10?"silk":"strand",f,.64+i()*(s?1.64:2.34),s?5:4,s?22:12)}for(let u=0;u<(s?86:31);u++){const o=[],k=i()*v0,w=i()*v0,f=u%7===0;for(let a=0;a<=12;a++){const l=a*.49+w,v=k+a*.095,r=49+i()*6+(f?8:0);o.push([-4+S0(l)*r,175+tt(l)*r*S0(v),114+tt(l)*r*tt(v)])}Tn(e,u%5?"hair":"silk",o,f?.51:1+2.5*i(),4,s?24:14)}for(const u of[-1,1]){for(let k=0;k<(s?46:20);k++){const w=i(),f=16*i(),a=9*i(),l=u*(69+w*4);Tn(e,k%6?"hair":"silk",[[u*(44+w*6),181,-64+w*15],[u*(63+w*5),160,-53+w*20],[l,132,-39+w*19],[u*(75+w*3),104+f,-16+w*16],[u*(72+w*3),94+f,-10+w*32],[l,73+a,3+f]],.54+i()*1.25,4,s?16:9)}const o=[[[22,183,-78],[31,171,-88],[46,151,-82],[58,122,-72],[62,93,-65],[55,63,-68],[51,27,-62],[61,7,-55]],[[43,175,-67],[59,160,-70],[68,129,-60],[73,96,-46],[70,71,-43],[60,39,-58],[63,21,-52]],[[50,171,-65],[67,156,-49],[74,126,-35],[78,97,-25],[72,68,-22],[71,43,-30],[76,28,-38]],[[7,185,-77],[15,171,-91],[24,160,-91],[29,149,-89],[33,142,-84]]];for(let k=0;k<o.length;k++)for(let w=0;w<(k===3?u===1?0:3:s?10:5);w++){const f=(i()-.5)*5,a=(i()-.5)*47,l=3*i(),v=i()*v0,r=o[k].map(([x,y,M],P)=>{const S=P/(o[k].length-1),R=tt(7*S+v);return[u*(x+f+R*2.4+(u===1?10*tt(Dn*S):0)),y+S*S*(a+(u===1&&k===0?34:0)),M-l+R*1.3]});Tn(e,w%4?"hair":"strand",r,(.21+.61*i())*(k===3?.65:s?1:1.48),4,s?23:13)}}for(let u=0;u<26;u++){const o=(i()-.5)*120;Tn(e,"hair",[[o*.7,153,92],[o,107,105-ln(o)*.31],[o,61,78-ln(o)*.21],[o*1.1,1+40*i(),64-ln(o)*.31]],.32+i()*1.5,4,10)}for(let u=0;u<(s?92:48);u++){const o=(u/(s?91:47)-.5)*2.44,k=u*541.49,w=.5+.5*tt(k),f=3+7*w,a=[];for(let l=0;l<6;l++){const v=l/5,r=(1-v)**3,x=h(o-(.066*tt(k)+.035)*r+.154*v+.014*S0(5*v+k),.012+v*.201,1.27);x[1]-=f*r,x[2]-=(1.8+1.3*w)*r,a.push(x)}Tn(e,u%5?"hair":"silk",a,.44+w*.43,3,s?11:7)}n("link",2);const m=-1;b("rubber",[m*75,67,11],[18,43,29],4,[.22,0,0]),b("alloy",[m*84,67,11],[4,39,24],1.8,[.22,0,0]),b("glass",[m*87,67,11],[4,36,22],1.8,[.22,0,0]),b("lamp",[m*89.2,67,9],[1,21,3],.4,[.22,0,0]);for(const u of[54,80])for(const o of[-5,5])g("copper",[m*89,u,11+o+(u-67)*.22],[1.15,1.35,1.35]);for(let u=0;u<5;u++)b("body",[m*89.5,61+2.5*u,15+u*.48],[1.3,1,5],.35);for(let u=0;u<2;u++){const o=m*(78+6*u);d(u?"body":"rubber",[[o,51,9],[o,33,11+u*5],[o*.9,-5,32+u*5],[o*.69,-58,29]],1.59,7),d("copper",[[o,45,9],[o,51,9]],2.26,8)}}const{sin:s0,cos:n0,abs:v1}=Math,ht=(e,t)=>Math.exp(-(e*e)/(t*t));function Us(e,t){return(n,d,g)=>{const b=-s0(g)*e,p=n0(g),i=-d,s=t?ht(i-125,61):ht(i-242,96),h=t?ht(i-295,52):ht(i-90,56)+.9*ht(i-360,49),c=.12*i+b*2.7+p*s0(i*.016),m=h*(3.7*s0(c)+1.8*s0(1.63*c+2.6));if(n[0]+=e*(b*m+s*(t?3*b-2:4*b+3)),n[1]+=h*(b*5+s0(g*3+i*.033)*3),n[2]+=(t?9:-7)*s-p*m,t){const u=ht(i-(116-21*b),58);n[0]*=1+.051*u-.033*ht(i-22,32),n[2]+=2.6*u}else n[0]*=1-.153*ht(i-419,130),n[2]+=ht(i-80,67)*(6+Math.max(0,-p)*13)+p*ht(i-419,125)*5}}function V3(e,t,n){const d=n0(n),g=-t,b=ht(g-214,56)*(3.4*s0(.142*g+2.9*s0(n))+1.5*n0(7*n-.046*g));e[0]-=s0(n)*b,e[2]-=d*b+5*ht(g-172,62)}function C3(e){const{box:t,sphere:n,cable:d,set:g,loft:b,put:p,high:i}=e;g("shell",1);const s=[[20,144,103,7],[23,163,116,6],[45,154,111,6],[57,151,108,5],[68,146,104,4],[87,139,101,3],[108,133,96,2],[128,129,94,1],[140,132,97],[152,129,94],[167,133,99],[192,137,103],[216,146,111,-3],[242,153,119,-8],[269,159,126,-13],[293,160,125,-12],[316,158,118,-8],[343,154,110,-3],[365,159,101,2],[387,170,95,4],[409,165,89,5],[426,145,82,6],[446,107,74],[460,76,60]],h=(o,k,w)=>{const f=ht(k-115,65)*s0(4*w+k*.064);o[1]+=f*7,o[2]-=n0(w)*f*3.5,n0(w)>0&&(o[2]-=ht(k-278,59)*ht(v1(o[0])-72,53)*13),o[2]-=ht(k-129,68)*Math.max(0,-n0(w))*8};b("coat",s,2.25,i?48:28,h),b("web",[[401,93,84,6],[438,85,82,7],[448,69,66,7],[454,64,63,8],[458,70,65,9],[465,68,67,8],[471,61,62,10],[487,60,61,11],[491,59,60,10],[492,44,47,12]],1.7);for(let o=0;o<5;o++){const k=Array.from({length:25},(w,f)=>{const a=v0*f/24;return[-63*s0(a),466+o*5+3*s0(3*a+.52*o),10-63*n0(a)]});d(o===1?"rim":"rubber",k,1.65,5,48)}const c=(o,k,w=0)=>{const f=(o-.5)*v0;return[-(96+9*k+w)*s0(f),397+k*(107-39*n0(f)-10*n0(2*f))+s0(5*f)*3*k,9-(104+k*10+w)*n0(f)]};p("coat",Tt(64,10,c));for(const o of[.04,.84,.93,1])d(o===.84?"rim":o===.93?"orange":"rubber",Array.from({length:33},(k,w)=>c(w/32,o,1)),o===1?3.5:o===.93?1.25:1.9);function m(o){const k=s.filter(([w])=>w>=45&&w<=387).map(([w,f,a,l=0])=>{const v=-Math.asin(o/f),r=[o,w,l-(a+2)*n0(v)];return h(r,w,v),r});return o?k.push([o,397,-91]):k.push([0,400,-98],[0,424,-104],[0,455,-108]),k}const u=m(0);d("rubber",u,8),d("alloy",u.map(([o,k,w])=>[o,k,w-6]),2.5),t("alloy",[0,446,-113],[10,17,6],2),t("body",[0,425,-115],[12,32,3],1);for(const o of[-1,1]){g("shell",1);for(let f=0;f<2;f++)d(f?"rubber":"rim",m(o*(22+f*3)),1.55);if(i)for(let f=0;f<u.length-1;f++){const[a,l]=[1,2].map(v=>(u[f][v]+u[f+1][v])*.5);t("rim",[o*8,a,l-1.5],[1.3,6,2])}for(let f=0;f<3;f++)t("tape",[o*(51+f*7),320-f*2,-129+f*2],[4,14,2],0,[.44,o*-.24,-.38]);t("web",[o*73,113,-76],[74,86,20],8,[.09,-o*.45,-o*.15]),t("rubber",[o*75,144,-86],[76,19,7],3,[.14,-o*.45,-o*.15]),t("copper",[o*54,144,-101],[19,3,3],1,[0,-o*.45,-o*.15]),g("rig",1);const k=[[o*113,68,-53],[o*101,178,-74],[o*90,287,-132],[o*112,382,-81],[o*131,425,-42],[o*131,434,33],[o*116,355,94],[o*102,170,81],[o*119,76,63]];for(let f=-3;f<=3;f++)d(f===0?"rubber":"web",k.map(([a,l,v])=>[a+f*5.4,l,v]),5.2);for(const f of[-1,1])d("rim",k.map(([a,l,v])=>[a+f*18.8,l,v-3]),1.1);for(const[f,a,l]of[[297,-131,.23],[213,-96,-.4]]){const v=o*(f===297?91:99);t("body",[v,f,a],[47,43,16],4,[l,0,.1*o]),t("alloy",[v,f,a-7],[42,34,6],2,[l,0,.1*o]),t("rubber",[v,f,a-11],[32,23,5],1,[l,0,.1*o]),t("web",[v,f,a-15],[34,12,5],1,[l,0,.1*o])}for(let f=0;f<4;f++)t("tape",[o*115,384+6*f,-87+3*f],[26,2,1],0,[.5,0,-o*.27]);const w=o<0?9:12;g("shell",w),b("coat",[[-314,31,38],[-276,53,56],[-250,61,57],[-236,54,57],[-207,56,58],[-171,56,61],[-151,59,64],[-109,61,67],[-68,66,72],[-21,70,82],[15,65,71,0,-5*o],[43,44,52,0,-13*o],[55,22,30,0,-24*o],[58,0,0,0,-31*o]],2.5,i?36:22,V3),b("orange",[[-149,65,68],[-120,67,69],[-65,71,77],[-19,75,86],[12,70,76,0,-3*o],[31,60,64,0,-10*o],[42,49,57,0,-14*o],[52,37,43,0,-21*o],[59,20,25,0,-30*o],[62,2,6,0,-37*o]],2.2),d("web",[[o*99,437,-14],[o*126,442,-13],[o*152,435,-11],[o*180,421,-10]].map(([f,a,l])=>[f-o*165,a-387,l]),5);for(let f=0;f<3;f++)d("rim",[[o*53,-180-10*f,-17],[o*54,-193-10*f,3],[o*55,-196-12*f,26]],1.2,4);b("web",[[-188,63,68],[-145,67,72]],1.4),b("tape",[[-176,66,70],[-156,68,73]],1.4);for(const f of[-1,1])d("rubber",[[-o*4,54,f*16],[o*43,23,f*40],[o*59,-46,f*52],[o*56,-143,f*43]],2.1);t("rubber",[o*73,-68,0],[9,85,67],4),t("web",[o*77,-68,0],[6,77,59],2);for(let f=0;f<3;f++)t("tape",[o*81,-58+f*12,0],[1,7,33],0,[.31,0,0]);if(t("orange",[o*81,-87,0],[2,3,41]),g("shell",w+1),b("coat",[[-245,39,41],[-218,43,40],[-205,46,47],[-177,47,48],[-141,49,53],[-111,54,57],[-83,55,59],[-56,55,58],[-39,54,57],[-21,51,54],[4,49,52],[25,39,41],[34,27,29]],2.5),b("rubber",[[-247,43,44],[-212,49,48],[-201,50,51]],1.2),t("web",[o*52,-103,-3],[16,124,73],7,[.02,0,-o*.05]),o===-1){t("body",[-60,-113,-5],[16,80,51],6),t("glass",[-70,-113,-5],[6,71,44],2);for(let f=0;f<7;f++)t(f<3?"lamp":"rim",[-74,-136+f*7,-9+f],[1,2,10+2*f])}g("gloves",w+2),b("web",[[-35,31,41],[-13,35,42],[5,34,36],[22,31,34]],1),d("rim",[[o*20,-24,-26],[o*27,-35,-11],[o*28,-36,15],[o*19,-37,33]],1.6,5),b("rubber",[[-92,5,29,0,-o*3],[-84,14,40,-1],[-73,17,43],[-51,23,43],[-38,26,40,0,-o*3],[-23,25,36,0,-o*2],[-7,23,31]],.54,i?24:12),t("web",[o*20,-49,0],[13,44,63],6);for(let f=0;f<2;f++)t(f?"rim":"coat",[o*27,-45-f*6,0],[2,3,43],1,[.165,0,0]);for(let f=0;f<4;f++){const a=(f-1.5)*20,l=[73,79,73,62][f],v=[80,83,79,72][f],r=[9.74,9.91,9.53,8.6][f],x=.76+.165*f,y=(M,P,S)=>[-v-M*l,r*P,r*P*.94,a+(f-1.5)*1.6*M,o*(3+S*x)];if(b("rubber",[y(1.055,0,-29),y(1.026,.59,-27),y(.953,.93,-24),y(.793,.89,-16),y(.736,.96,-14),y(.56,.94,-7),y(.473,1.01,-5),y(.35,.96,-3),y(.13,1.02,0),y(-.16,1.095,1)],.14,i?10:7),n("coat",[o*15,-v+3,a],[8,13,r*.9],[0,0,.12*o],i?13:7),i)for(const M of[.194,.241,.288]){const P=-v-M*l;d("web",[[o*8,P,a-6],[o*12,P,a],[o*8,P,a+6]],.82,4,5)}}b("web",[[-104,0,0,-35,-o*30],[-101,7,7,-36,-o*30],[-94,10,10,-38,-o*30],[-77,12,12,-44,-o*29],[-66,12,12,-43,-o*27],[-53,14,15,-36,-o*22],[-37,15,16,-27,-o*16],[-16,10,10,-17,-o*8]],.3,i?15:9)}g("rig",1),t("web",[0,264,-148],[180,27,13],5),t("body",[15,264,-158],[62,35,17],4);for(const o of[-6,4,32,37])t("alloy",[o,264,-166],[3,21,3]);t("orange",[17,264,-168],[13,21,4],1);for(let o=0;o<6;o++)t("rim",[54+o*5,264,-156],[1,20,2]);g("pack",1),t("web",[0,255,112],[241,317,93],25),t("rubber",[0,258,159],[213,300,63],19),t("body",[0,266,189],[181,264,32],13),t("coat",[0,268,205],[164,245,14],5);for(const o of[-1,1]){t("alloy",[o*94,258,196],[10,239,15],4),t("web",[o*120,232,132],[46,151,74],10);for(let k=0;k<4;k++)t("rubber",[o*124,197+21*k,164],[41,11,11],3);for(let k=0;k<5;k++)n("alloy",[o*75,162+50*k,213],[3,3,3],[],9)}for(let o=0;o<9;o++)t("rubber",[0,164+o*10,214],[128,7,8],2),t("rim",[0,166+o*10,218],[121,1.5,3]);t("orange",[0,313,214],[131,93,9],3);for(const o of[14,28,39])t("web",[o,284,219.5],[3,18,2]);for(const o of[276,292])t("web",[21,o,219.5],[14,3,2]);for(let o=0;o<12;o++)t("alloy",[-44+8*o,334,228],[1,3,2]);t("rubber",[0,322,222],[116,49,10],4);for(let o=0;o<12;o++)t(o<7?"lamp":"body",[-44+8*o,321,228],[5,14,4]);for(let o=0;o<3;o++)t("tape",[-44+16*o,284,220],[9,18,2],0,[0,0,-.42]);for(let o=0;o<2;o++){const k=o*31+20;d("alloy",[[k,399,164],[k,423,164]],11,10),d(o?"red":"rubber",[[k,424,164],[k+13,468,150],[121+o*8,419,81],[149,419-o*7,57],[149,415,-48],[140,372,-83]],5,8);for(let w=0;w<4;w++)d("body",[[k,424+w*4,164],[k,426+w*4,164]],7,7)}d("rubber",[[-69,398,152],[-69,526,154]],5,8),d("body",[[-69,514,154],[-69,565,154]],3,8),d("copper",[[-69,552,154],[-69,557,154]],4,9)}function E3(e){const{box:t,sphere:n,cable:d,set:g,loft:b,high:p}=e;g("pants",0),b("cloth",[[-103,53,55,11],[-95,99,78,13],[-85,149,105,13],[-73,174,119,14],[-56,183,126,14],[-37,184,128,13],[-12,181,127,11],[14,174,122,9],[37,165,117,7],[57,154,109,6],[70,140,99,5]],1.33,p?56:30,(i,s,h)=>{const c=Math.max(0,-n0(h));i[2]+=c*ht(s+53,62)*(ht(v1(i[0])-84,56)*13-ht(i[0],18)*8),i[1]-=c*ht(s+83,39)*ht(v1(i[0])-86,52)*24}),b("web",[[12,176,124,8],[15,179,126,8],[48,163,118,6],[52,159,114,6]]),t("rubber",[0,32,-117],[63,36,12],4),t("alloy",[0,32,-125],[47,25,6],3),t("body",[0,32,-129],[34,14,4],2),t("orange",[0,32,-132],[21,4,3],1),d("web",[[0,-89,-88],[0,-66,-107],[0,-42,-115],[0,12,-117]],2.1,5);for(const i of[-1,1]){t("cloth",[i*75,33,-102],[13,49,8],2,[.12,-i*.4,0]),d("rim",[[i*53,12,-112],[i*109,-8,-93],[i*159,-32,-53]],1.45);const s=[[i*34,-10,138],[i*71,-8,138],[i*103,-12,127],[i*123,-19,114]];d("web",s,5.4),d("rim",s.map(([h,c,m])=>[h,c+4,m+3]),1.1)}for(const i of[-1,1]){const s=i===-1?3:6;g("pants",s),b("cloth",[[-471,46,52],[-445,60,65],[-422,61,67],[-401,64,71],[-372,68,74],[-347,66,73],[-307,71,78],[-244,73,84],[-182,79,94],[-138,86,101],[-112,90,108],[-81,91,114],[-54,90,114],[-27,84,102],[0,71,85],[27,51,64]],1.74,p?40:24,Us(i,!1));for(const h of[-1,1])d("web",[[i*82,-103,29*h],[i*79,-206,29*h],[i*64,-305,29*h],[i*55,-367,21*h]],1.8,5);t("cloth",[i*98,-197,9],[25,126,106],10);for(let h=0;h<2;h++)t("web",[i*112,-174,37-53*h],[9,53,15],3),t("alloy",[i*117,-191,37-53*h],[5,12,12],2);t("web",[i*80,-181,9],[40,155,114],13,[.05,0,.03]),t("rubber",[i*101,-131,10],[12,50,113],5);for(const h of[-23,39])t("rim",[i*106,-149,h],[7,16,17],2);d("web",[[i*42,-36,-88],[i*60,-187,-64],[i*47,-345,-59]],2),g("pants",s+1),b("cloth",[[-414,44,43],[-332,47,55],[-306,51,59],[-283,53,61],[-256,51,61],[-209,54,62],[-164,61,68],[-105,64,69],[-68,62,66],[-37,57,63],[0,61,64],[26,52,46]],2.4,p?40:24,Us(i,!0));for(const h of[-92,-232]){const c=h===-92?69:58;b("web",[[h-12,c,c+4,6],[h-9,c+2,c+6,6],[h+9,c+2,c+6,6],[h+12,c,c+4,6]]),t("body",[i*(c+2),h,14],[9,24,41],4),t("rim",[i*(c+7),h,7],[4,16,15],1)}d("rim",[[i*44,-138,-44],[i*42,-203,-39],[i*40,-249,-40],[i*44,-300,-38]],2),t("web",[0,-19,-55],[108,126,43],21),t("body",[0,-16,-75],[89,92,18],8);for(let h=-2;h<=2;h++)t("rubber",[0,-17+15*h,-85],[72-9*v1(h),6,6],2);g("boots",s+2),b("rubber",[[-84,60,144,-64],[-73,67,146,-64],[-51,66,147,-64],[-33,65,138,-59],[-11,57,121,-47],[16,54,87,-20],[47,57,69,-3],[103,61,75,0],[116,60,68],[119,34,51]]),b("web",[[-54,67,147,-65],[-32,65,139,-60],[-12,60,124,-49],[24,54,81,-10],[87,62,77],[100,64,77]],1.3),b("rubber",[[-65,54,59,-146],[-59,61,68,-146],[-45,62,70,-145],[-34,59,66,-145],[-24,55,60,-142],[-18,51,56,-138],[-13,45,49,-129],[-10,34,37,-121],[-8,18,16,-113]],.8,p?36:20,(h,c,m)=>{h[0]-=i*3.5*n0(m),h[1]+=Math.max(0,(-h[2]-162)*.104)});for(const h of[-1,1])d("rim",[[h*41,-13,-86],[h*47,-22,-126],[h*49,-27,-167],[h*31,-29,-197],[0,-29,-205]],1.45,5),d("web",[[h*38,8,-95],[h*54,-21,-99],[h*64,-38,-72],[h*56,-35,12],[h*56,25,26]],3.2,5);d("web",[[0,86,69],[0,127,78],[0,138,60],[0,110,52]],6.5,6);for(let h=0;h<11;h++)t("rubber",[0,-86,-187+24*h],[h===0||h===10?78:105,11,15],3,[0,.04*i,0]);for(let h=0;h<6;h++){const c=2+h*15,m=-105+Math.min(42,11*h);for(const u of[-1,1])n("alloy",[u*33,c,m],[5,5,5],[],10),d("rubber",[[u*33,c,m],[0,c+6,m-21],[-u*33,c+9,m+5]],3.2)}}}function na(e,t){const n=new fe,d=new fe;for(const g of e.children){if(g.userData.finish!=="cloth")continue;const{position:b,normal:p}=g.geometry.attributes;for(let i=0;i<b.count;i++){const s=b.getX(i)+t,h=b.getY(i),c=b.getZ(i)-.01;if(h<-.132||h>.015)continue;const m=.78*Y0.smoothstep(Math.abs(c),.046,.094)*(1-Y0.smoothstep(Math.abs(h+.046),.036,.081));n.set(.5*s,.44*(h+.028),c).normalize(),d.fromBufferAttribute(p,i).lerp(n,m).normalize(),p.setXYZ(i,d.x,d.y,d.z)}}}async function U3(e=1,t=!1,n=!1){const d=await new ii().loadAsync("./cover/skin.webp");d.colorSpace=za,d.anisotropy=8;const g=pl(fl(d),e,t);B3(g),C3(g),E3(g),n&&(_r(g),Wr(g));const b=g.finish(),p=b.bones;na(p[0],0),na(p[3],-rt.hip),na(p[6],rt.hip);for(const c of[0,3]){for(const m of p[4+c].children)m.geometry.scale(.88,1,.915);for(const m of p[5+c].children)m.geometry.scale(.86,1,1);for(const m of p[9+c].children)m.geometry.scale(.835,1,.864);for(const m of p[10+c].children)m.geometry.scale(.862,1,.888);for(const m of p[11+c].children)m.userData.part==="gloves"&&m.geometry.scale(.96,1,.96)}const i=(...c)=>new fe(...c),s=i(0,-1,0);function h(c,m,u,o){const k=u.clone().sub(m);p[c].position.copy(m),p[c].scale.y=k.length()/o,p[c].quaternion.setFromUnitVectors(s,k.normalize())}p[0].position.y=p[1].position.y=rt.pelvis,p[2].position.set(0,rt.pelvis+rt.chin,-.009);for(const c of[-1,1]){const m=c<0?0:3,u=i(c*rt.hip,rt.pelvis,0),o=i(c*rt.stance,.0915,-.009+c*.015),k=Rt(u,o,i(c*.1,0,-1),rt.thigh,rt.shin);h(m+3,u,k,Bt.thigh),h(m+4,k,o,Bt.shin),p[m+5].position.copy(o),p[m+5].rotation.y=-c*.1;const w=i(c*rt.shoulder,rt.pelvis+rt.clavicle,-.007),f=w.clone().add(i(c*.062,-Math.sqrt(rt.upper**2-.062**2-.027**2),.027)),a=f.clone().add(i(c*.014,-Math.sqrt(rt.fore**2-.014**2-.069**2),-.069));h(m+9,w,f,Bt.upper),h(m+10,f,a,Bt.fore),p[m+11].position.copy(a),p[m+11].rotation.set(.18,-c*.1,.035*c)}return b.root.updateMatrixWorld(!0),b}async function O3({mesh:e,mat:t}){const{root:n,materials:d}=await U3(0,!0,!0),g=[[],[],[],[],[]];n.traverse(i=>{var x;if(!i.isMesh)return;const s=i.geometry,h=i.parent.userData.joint,c=s.attributes.position.count,m=i.material,{finish:u,part:o}=i.userData,k=u==="face"?1:m.map===d.orange.map?3:m.map?2:u==="lamp"?4:0,w=o==="support"||o==="pinch",f=w?o==="support"?19:20:u==="hair"||u==="silk"||u==="strand"?3:u==="skin"||u==="nail"||o==="face"&&u!=="copper"?2:m.metalness>0||u==="lamp"?4:1,a=new Float32Array(c*3),l=new Uint8Array(c*2),v=new Uint8Array(c).fill(k);for(let y=0;y<c;y++)if(m.color.toArray(a,y*3),l[y*2]=h,l[y*2+1]=f,w){const M=((x=s.attributes.color)==null?void 0:x.getX(y))??1;a[3*y]*=.69*M,a[3*y+1]*=.536*M,a[3*y+2]*=.455*M}else if((u==="skin"||u==="nail")&&(o==="hands"||o==="jersey")){const M=-s.attributes.position.getY(y),P=o==="hands"?Y0.smoothstep(M,.018,.115):0,S=Math.abs(s.attributes.normal.getZ(y)),R=P*Y0.smoothstep(S,.48,.96),F=P*Math.max(0,1-200*Math.min(Math.abs(M-.086),Math.abs(M-.108))),z=u==="nail"?1:.94-.3*R-.14*F;a[3*y]*=z*(.74-.04*P),a[3*y+1]*=z*(.67-.107*P),a[3*y+2]*=z*(.62-.095*P)}if(s.attributes.color){if(!w)for(let y=0;y<a.length;y++)a[y]*=s.attributes.color.array[y];s.deleteAttribute("color")}s.setAttribute("reflectance",new st(a,3)),s.setAttribute("jointKind",new st(l,2)),s.setAttribute("paintId",new st(v,1)),g[o==="gloves"?0:o==="shell"||o==="rig"||o==="pack"?1:o==="hands"||w?3:o==="jersey"?4:2].push(s)});const b=g.flat(),p=Do(b);if(!p)throw Error("Incompatible character streams");return p.userData.wardrobe=Gr(g),p.setDrawRange(...p.userData.wardrobe.street),e.geometry=p,e.frustumCulled=!1,b.forEach(i=>i.dispose()),t.uniforms.fit.value.set(1,1,1),t.uniforms.complexion.value.set(1,1,1),Object.assign(t.uniforms,{skinPlate:{value:d.face.map},weaveMap:{value:d.coat.map},wearMap:{value:d.orange.map}}),t.defines.LAN_HERO=1,t.side=F0,t.needsUpdate=!0,p.index.count/3}const xe=(...e)=>new fe(...e),Ra=()=>new _e,Na=xe(0,-1,0),T1=()=>new Yt,{sin:re,cos:be,PI:dt}=Math,Be=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Os={1:[1.015,.948,1.02],7:[.897,.924,.872],19:[.945,1.085,.871],21:[1.04,1.103,1.071],22:[1.055,.976,1.07],23:[.975,1.045,.987],25:[1.025,1.126,1.064],26:[1.015,1.084,1.029],27:[1.03,1.132,1.045],31:[.958,1.114,.902],33:[1.004,1.091,.981],34:[1.032,.957,1.029]},Di=new Set([2,4,5,22,23,26,27,30,32,33,34,35,36,39,40,41,43,45]),Da=[["21494b","263340","e2af42","b36d45","21191b"],["706748","342f2d","d8d5ad","a26240","171419"],["8d3932","282f3b","f9c96d","c07c59","1b1514"],["302c46","1f2429","3cd7d9","b57149","17212c"],["6b2346","201f32","5be1bd","ca8a67","2d1529"],["262637","2e333b","f85b86","a96343","201b25"],["bc8148","262928","ffe674","b66b44","191418"],["5f7283","2d302b","eff7e7","ad6b4c","251a19"],["18594a","453736","e6c08b","d08761","241716"]],g1={102:["a03d3b","2a3039","f5bb6b","c97d56","271619"],103:["eab54c","374f62","b33c39","da9565","231716"],104:["426d75","242f35","bad5c4","ab6949","30231f"],105:["715771","36424d","e3be95","b67959","9e9588"],35:["4d6768","243139","ffcd98","ca8a67","291c25"],36:["913f44","232936","c9e2d8","b57149","171719"],86:["683c4d","1c2931","f1949a","bb7255","1a0d11"],87:["2c514d","1b2425","6de6c7","be7648","1b1916"],88:["1e2429","1b1e28","d93729","cc865c","271c18"],89:["78503a","343534","fcbd49","bd784d","241718"],90:["305663","233441","97ffdb","d99871","171315"],91:["323643","272329","f12828","9c5f47","1c1316"],93:["27252b","291c1b","ff69a6","b67c5d","5b112f"],1:Da[1],60:["595a7b","292e3e","f6dda3","b76843","281821"],61:["376156","222635","c7e8df","a46646","241817"],62:["a5493b","452834","e8ab65","c68757","231718"],63:["7a664d","212b32","e8bd72","9b6041","161419"],80:["334065","202d43","d0aa61","ad7758","282023"],81:["934738","342839","decab5","9e6046","211e1d"],82:["d9c794","634549","4c7989","c27b56","2a1919"],83:["1b5667","233543","ffe9a9","955638","181420"],84:["926031","34363a","d8f5ef","995739","282220"],85:["234460","242839","cef1d1","b3704a","26191d"],55:["d3d7bf","32454e","619b88","b17456","373735"],56:["4d746c","2f373c","d6a862","af6644","261619"],57:["44568b","232a32","8ed1cc","ba7955","191715"],41:["416067","31303b","e6ce91","aa6648","201716"],42:["77634d","2b302e","e08d3b","986145","2d201d"],43:["692838","32232e","d8a956","bd7959","21191a"],44:["276378","243445","c5dfa6","a06443","1a1513"],45:["9a482b","402e23","d8bd7c","aa6741","261e1c"],46:["3b5746","333130","d09743","ab6c45","261d1c"],19:["87aca2","759b99","eed6b4","c89070","655c56"],20:["97bac3","232737","f8f1e4","b17352","211d19"],21:["3e5662","283445","fbc85d","a96948","777168"],22:["ce6b2b","26344c","eeeac8","b67d57","211a17"],23:["398481","1e494a","e7f9ec","ca8765","312522"],24:["785143","373639","e6b572","c47d55","221a19"],25:["e28433","343843","f4e6b9","b0805c","3e3530"],26:["303b40","394248","dd5448","a56545","221d17"],27:["324a53","243138","bfa382","955637","453b32"],28:["667a71","293533","f7ce80","bc8256","28201a"],29:["7d3831","423d3a","f7b141","ac6a43","191714"],30:["2e5356","293337","ec6856","ba805b","2e1d19"],31:["663f67","331f2b","fccf8a","c38864","958779"],32:["b0d6d3","609591","d9faef","d69667","241b17"],33:["8f2d31","35302d","ffdca7","b97450","231b17"]};function Hs(e,t,n=!1,d=!1){const g=!!Cn(t).seat,b=t>=60&&t<=73,p=t>=102||b||t>=74&&t<=82||[4,11,13,14,16,18,20,31,35,36,37,38,39,40].includes(t),i=[19,21,27,31,105].includes(t),s=t===19,h=t===33,c=t===23||t===32||t===55,m=p||c||s||h||[20,24,28,31].includes(t),[u,o,k,w,f]=g1[t]||Da[e],a=t===55?!1:e%2===0,l=t===23||t===57||t<19&&[0,2,3,5,6,8].includes(e),v=t&&t!==103&&t!==7?i3(qi(t,a)):w,r="392b24",x="1d1e22",y="c09462",M="11141b",P=[],S=[],R=[],F=[];let z=0;function A(D,L){return L!==1&&L!==13?L:L+(D===u?32:D===o?64:D===k?96:0)}function q(D,L,O,B=3){if(n)return;B=A(D,B);const ee=5,ie=new at(B>=32?16777215:"#"+D),te=P.length/3;let J=xe(1,0,0);for(let Z=0;Z<L.length;Z++){const ae=xe(...L[Z]),ce=xe(...L[Math.min(L.length-1,Z+1)]).sub(xe(...L[Math.max(0,Z-1)])).normalize();Math.abs(ce.dot(J))>.99&&J.set(0,0,1);const le=xe().crossVectors(ce,J).normalize();J.crossVectors(le,ce).normalize();for(let oe=0;oe<ee;oe++){const de=oe*2*dt/ee,ve=O[Z],ye=ae.clone().addScaledVector(J,be(de)*ve).addScaledVector(le,re(de)*ve*.84);H(ye.x,ye.y,ye.z,ie,B,.85+.12*be(de));const Ce=te+Z*ee+oe,Me=te+Z*ee+(oe+1)%ee;Z&&S.push(Ce-ee,Me-ee,Ce,Me-ee,Me,Ce)}}}function H(D,L,O,B,ee,ie=1){P.push(D,L,O),R.push(B.r*ie,B.g*ie,B.b*ie),F.push(z,ee)}function E(D,L,O=1,B=12,ee=null,ie=!0,te=null){n&&(B=Math.min(B,O===18?22:z===2?12:9)),O=A(D,O);const J=new at(O>=32?16777215:"#"+D),Z=P.length/3;for(let ce=0;ce<L.length;ce++){let[le,oe,de,ve=0,ye=0,Ce=1]=L[ce];for(let Me=0;Me<B;Me++){const Pe=Me/B*dt*2,Ie=re(Pe),qe=be(Pe),lt=[ye+Ie*oe,le,ve-qe*de];ee&&ee(lt,Ie,qe,ce),H(...lt,J,O,te?Ce*te(le,Ie,qe):Ce);let Ee=Z+ce*B+Me,f0=Z+ce*B+(Me+1)%B;ce&&S.push(Ee-B,Ee,f0,f0,f0-B,Ee-B)}}if(!ie)return;const ae=Z+B*(L.length-1);for(let ce=1;ce<B-1;ce++)S.push(Z,Z+ce,Z+ce+1,ae,ae+ce+1,ae+ce)}function T(D,L,O,B,ee,ie,te,J=1,Z=10,ae=6){if(n){if(Math.max(ee,ie,te)<.017)return;ae=Math.min(4,ae),Z=Math.min(7,Z)}const ce=[];for(let le=0;le<=ae;le++){let oe=dt*(le/ae-.5);ce.push([O+ie*re(oe),ee*be(oe),te*be(oe),B,L,.89+.11*re(oe)])}E(D,ce,J,Z)}function N(D,L,O){O=A(D,O);const B=new at(O>=32?16777215:"#"+D),ee=L.attributes.position,ie=L.index.array,te=P.length/3;for(let J=0;J<ee.count;J++)H(ee.getX(J),ee.getY(J),ee.getZ(J),B,O);for(let J of ie)S.push(te+J);L.dispose()}function C(D,L,O,B,ee,ie,te,J=1,Z=0,ae=0,ce=0){n&&Math.min(ee,ie,te)<.012||N(D,new zt(ee,ie,te).rotateX(Z).rotateY(ae).rotateZ(ce).translate(L,O,B),J)}function G(D,L,O,B,ee=1,ie=6){if(n&&B<.007&&ee!==16&&ee!==8)return;let te=xe(...O).sub(xe(...L)),J=xe(...L).lerp(xe(...O),.5);te.lengthSq()<1e-9||N(D,new ot(B,B,te.length(),n?4:ie,1,!0).applyQuaternion(T1().setFromUnitVectors(Na,te.normalize())).translate(...J),ee)}function $(D,L,O,B=1){for(let ee=1;ee<L.length;ee++)G(D,L[ee-1],L[ee],O,B)}if(d){z=2;const D=t===0?"ef9824":{17:"b84224",18:"f0b542",39:"a5d2cf",40:"365965"}[t]||k;E(D,[[.111,.118,.135,.013],[.152,.125,.143,.01],[.195,.114,.132,.012],[.229,.089,.107,.014],[.252,.056,.065,.016],[.26,.012,.015,.017]],4,28,(O,B,ee,ie)=>{ie<3&&(O[1]-=(1-ie*.33)*(.068-.091*Math.max(0,ee)))});const L=(O,B,ee)=>{O[1]+=.091*Math.max(0,ee)};E(M,[[.036,.116,.137,.012],[.049,.121,.139,.012]],4,28,L),E("fce19e",[[.054,.122,.14,.012],[.062,.123,.141,.012]],5,28,L),E("172837",[[.073,.105,.127,-.006],[.094,.115,.139,-.007],[.141,.116,.14,-.008]],4,28,(O,B,ee)=>{ee<0&&(O[2]=.004)}),T(M,0,.151,-.113,.115,.01,.061,4,26,6);for(const O of[-1,1])T(M,O*.118,.103,.002,.012,.027,.028,4),T(y,O*.126,.103,.002,.009,.018,.018,5),G(M,[O*.094,.071,0],[O*.071,-.014,-.042],.009,4),G("ffe7be",[O*.038,.115,.147],[O*.016,.115,.153],.008,5);if(C(M,0,.117,.155,.104,.033,.015,4),C("ff3514",0,.117,.164,.08,.013,.013,6),!t){for(const O of[-1,1])z=O<0?11:14,As(O,!1,29,{ell:T,line:G});return ne()}z=0}const I=t===7||t===103,V=a&&!I,Y=V?.13:I?.142:.149,_=V?.151:I?.149:.17;E(o,[[-.107,.061,.064,.008],[-.094,.132,.096,.014],[-.067,.17,.119,.014],[-.034,.176,.124,.011],[.008,.171,.121,.007],[.036,.16,.109],[.095,.14,.094]],1,18,(D,L,O)=>{const B=Math.exp(-(((D[1]+.049)/.053)**2));D[0]+=L*(V?.004:.001)*B,O<0&&(D[2]-=O*B*(.004+.009*Math.sin(2.8*L)**2))}),z=1;const X=p&&!c&&(e===4||e===5||e===7||e===8),K=p&&!X||c,j={pos:P,idx:S,point:H,panel:A,form:E,ribbon:q,ell:T,box:C},U=P.length,W=(D,L,O)=>{const B=Be((D[1]-.385)/.085);D[1]-=(.006+.015*O+.001*L)*B*B*(3-2*B),D[2]-=.003*O*O*B};E(u,[[m?-.021:.021,m?.181:.159,m?.135:.109,.007,0,.66],[m?-.012:.028,m?.183:.161,m?.137:.112,.008],[m?.003:.035,m?.181:.162,m?.133:.112,.007],[m?.019:.042,m?.176:.161,m?.127:.113],[.049,.16,.114],[.059,.159,.115,0,0,.76],[.072,.16,.116],[.086,Y+.016,.108],[.102,Y+.009,.108],[.113,Y+.004,.106,0,0,.81],[.128,Y+.008,.108],[.151,Y,.105],[.166,Y,.105],[.185,Y+.007,.111],[.211,Y+.012,.11],[.242,_-.005,.116,-.003],[.272,_+.003,.12,-.006],[.302,_+.008,.125,-.008],[.328,_+.009,.127,-.005],[.358,_+.012,.117],[.382,_+.017,.107],[.399,_+.016,.102],[.413,_+.01,.098],[.428,_+.006,.091],[.44,_-.011,.087],[.457,.121,.077],[.472,.089,.069],[.479,.071,.061]],1,32,(D,L,O,B)=>{if((X||K)&&D[1]>.385){W(D,L,O);return}const ee=(D[1]-.168)/.147,ie=Math.exp(-ee*ee),te=re(10*L+1.1*O+D[1]*32)*.004+be(18*L-8*O+D[1]*21)*.002,Z=Math.exp(-(((D[1]-.125)/.079)**2))*.005*re(125*D[1]+6*L+3*O+re(43*D[1]));if(D[0]+=L*Z,D[2]-=O*Z,m){const ce=1-Be((D[1]-.015)/.105);D[0]*=1+.056*ce,D[2]-=O*ce*(.012+.023*L*L)}D[1]+=ie*(.008*L*re(B*.887)+.006*re(L*5+B*.45)),D[2]-=O*(te+.0025*re(B*2.36))*ie,D[0]+=L*te*.48;const ae=Math.exp(-(((D[1]-.315)/.079)**2))*Math.abs(L)**4;D[2]+=ae*(.007+.003*be(155*D[1]+4*L)),D[0]-=ae*L*(.014+.004*re(113*D[1]-3*L)),V&&(D[2]+=.009*O*Math.exp(-(((D[1]-.147)/.075)**2)),O>0&&(D[2]-=.015*Math.exp(-(((D[1]-.284)/.055)**2+((Math.abs(D[0])-.067)/.052)**2))))}),m||E(x,[[.014,.182,.13,.005],[.057,.17,.123,.003]],4,20),X?(E(k,[[.46,.112,.074,0,0,.59],[.463,.112,.078,0,0,.9],[.466,.107,.077],[.47,.098,.075],[.475,.088,.071],[.479,.077,.067],[.48,.069,.062,0,0,.72],[.476,.062,.057,0,0,.52]],1,32,W,!1),n||E(u,[[.464,.111,.078],[.4655,.1085,.0778]],1,32,W,!1)):K?Cl(j,U,{coat:u,trim:k,fitted:V,neckline:W,far:n}):(E(u,[[.422,.101,.086],[.47,.094,.081],[.495,.085,.078],[.495,.063,.055],[.491,.049,.041]],1,20,null,!1),E(k,[[.481,.091,.081],[.488,.089,.08]],1,20,null,!1)),m||C(y,0,.044,-.121,.068,.042,.011,5),!s&&!p&&!c&&Ul(j,U,{coat:u,trim:k,trouser:o,pack:e===1||!e,far:n});for(const D of[-1,1])m||(C(r,D*.15,.025,.013,.067,.104,.091,4),C(y,D*.15,.027,-.035,.033,.015,.013,5));if(!e||e===1){const D=(L,O,B,ee,ie,te)=>{const J=[[-1,.69],[-.955,.861],[-.83,.95],[-.56,.99],[.04,1],[.47,.99],[.743,.976],[.911,.91],[.976,.76],[1,.54]];E(L,J.map(([Z,ae])=>[B+Z*ie,ee*ae,te*ae,O,0,.84+.16*Z]),1,28,(Z,ae,ce,le)=>{Z[0]=ee*J[le][1]*Math.sign(ae)*Math.pow(Math.abs(ae),.46),Z[2]=O-te*J[le][1]*Math.sign(ce)*Math.pow(Math.abs(ce),.53),Z[1]+=.004*re(ae*4+le)+.002*ce})};D("343229",.153,.219,.144,.19,.084),D("57442f",.221,.196,.122,.119,.055),D(u,.219,.335,.138,.049,.048);for(const L of[-1,1])$("2b2520",[[L*.094,.082,.24],[L*.118,.113,.245],[L*.119,.272,.249],[L*.099,.309,.242]],.004,4),$("88745a",[[L*.096,.034,.196],[L*.134,.073,.195],[L*.144,.272,.188],[L*.136,.375,.19],[L*.095,.401,.184]],.0032,1),C("231e1b",L*.073,.31,.267,.022,.057,.014,4),C("997b52",L*.073,.287,.274,.024,.016,.008,5);for(let L of[-1,1])$(x,[[L*.1,.27,.181],[L*.106,.392,.134],[L*.125,.45,.024],[L*.113,.438,-.021]],.013,4),C(y,L*.103,.266,.264,.033,.034,.012,5),C(x,L*.103,.176,.264,.022,.142,.01,4);C(M,0,.209,.278,.149,.077,.009,4);for(let L=0;L<3;L++)C(L===0?k:"72e1cb",-.029+L*.032,.218,.286,.017,.039-L*.009,.008,6);for(let L=0;L<7;L++)C("807765",-.041+L*.014,.129,.274,.006,.017,.006,5);G(M,[.119,.39,.161],[.13,.55,.18],.004,4)}if(m&&(e===2||e===8)&&!s&&!h&&!c&&!X){const D=g?-.028:t===18?-.057:-.084,L=(O,B,ee)=>{O[2]-=ee*(.013+.029*B*B)+.003*be(17*B),O[1]+=.009*B+.018*Math.abs(B)**7};E(u,[[D,.192,.149,.009],[D+.026,.189,.143,.008],[-.018,.179,.136],[.03,.167,.123]],1,28,L),E(k,[[D+.006,.193,.152,.008],[D+.012,.193,.151,.008]],1,28,L)}if((e===4||e===6)&&t<19&&($("432819",[[-.146,.09,-.08],[-.024,.248,-.14],[.054,.336,-.138],[.125,.434,-.074],[.121,.452,.022],[-.11,.084,.097]],.014,4),C("3e2c23",-.16,.058,-.058,.132,.147,.078,4,0,.48,-.16),C(y,-.182,.061,-.096,.04,.032,.014,5)),e===0){for(let D of[-1,1]){G("665539",[D*.143,.121,.163],[D*.143,.278,.163],.032,4,14);for(let L=0;L<6;L++)G(L%2?"352b1c":"8c6c45",[D*.143,.145+.013*L,.163],[D*.143,.152+.013*L,.163],.034,4,12);G(k,[D*.142,.274,.163],[D*.142,.287,.163],.028,5,12);for(let L=0;L<9;L++)C("cab382",D*.072,.12+.014*L,.263,.003,.007,.002)}for(let D=0;D<4;D++)$(D%2?"2e2722":"70482c",[[-.112,.366,.2],[-.069,.354-.012*D,.266],[.05,.332-.012*D,.265],[.11,.354,.218]],.0045,4)}if(E(v,[[.418,.09,.072,.002,0,.52],[.456,.076,.066,.007,0,.64],[.485,.063,.059,.011,0,.79],[.511,a?.052:.058,.052,.012],[.543,a?.048:.054,.053,.012,0,.84],[.567,.052,.057,.014,0,.75],[.588,.051,.055,.017,0,.66],[.614,.048,.051,.016,0,.54],[.642,.042,.034,.015,0,.49]],2,22,(D,L,O,B)=>{B>=2&&(D[2]-=.00165*O*Math.cos(7*L+D[1]*8))}),z=2,t!==103&&t!==7){const D=k3(t,a,i,n);E(v,D.rows,18,124,D.sculpt,!0,D.shade);for(const L of[-1,1])z3(L,v,E,n),a&&(T(y,.079*L,.064,-.004,.003,.005,.004,5),e>0&&!s&&!c&&(G(y,[.079*L,.064,0],[.081*L,.032,0],94e-5,5),T(k,.081*L,.032,0,.003,.006,.003,5)))}else{const D=(a?.059:.065)+.005*re(t*4.13),L=[[.001,.019,.027,-.047],[.005,.032,.045,-.039],[.023,D-.008,.063,-.024],[.042,D,.076,-.014],[.057,.066,.083,-.006],[.074,.073,.089,-.001],[.088,.078,.095,.002],[.105,.077,.094,.002],[.122,.079,.097,.001],[.142,.08,.096,.002],[.171,.077,.086,.004],[.2,.059,.066],[.214,.035,.038],[.22,.009,.01]],O=[];for(let B=0;B<L.length-1;B++)for(let ee=0;ee<3;ee+=n?3:1)O.push(L[B].map((ie,te)=>ie+((L[B+1][te]??0)-ie)*ee/3));E(v,O,2,52,(B,ee,ie)=>{if(ie<.1)return;const te=Math.abs(B[0]),J=B[1],Z=(ae,ce,le,oe)=>Math.exp(-(((te-ae)/le)**2+((J-ce)/oe)**2));B[2]+=.009*Z(.031,.104,.018,.012)-.006*Z(.045,.079,.019,.018)-.003*Z(.031,.12,.025,.008)-.003*Z(.014,.047,.02,.016)-.005*Z(.005,.022,.024,.011)+.002*Z(.025,.056,.005,.009),B[0]*=1+(.069*re(t*2.975)+(h?.068:0))*Z(.045,.063,.04,.038),B[2]-=.0036*be(t*2.33)*Z(.047,.072,.02,.023),B[2]-=.004*Z(0,.088,.012,.02)+.002*Z(.014,.066,.011,.008),B[2]+=.0017*Z(0,.059,.0026,.0048)+.0023*Z(.008,.034,.016,.0034),B[2]-=.0027*Z(.022,.067,.005,.013)+.0018*Z(.024,.054,.011,.013),i&&(B[2]+=.0023*Z(.032,.09,.023,.004)+.0021*Z(.023,.057,.0037,.014)),h&&(B[2]-=.0032*Z(.032,.054,.016,.013))}),E(v,[[.065,.006,.008,-.091],[.069,.011,.012,-.093],[.075,.012,.016,-.094],[.081,.009,.014,-.094],[.091,.007,.011,-.092],[.104,.0065,.008,-.092],[.123,.01,.007,-.092]],2,18);for(let B of[-1,1]){let J=function(){return i?"766354":"513126"};T(v,.077*B,.084,.003,.013,.026,.018,2),T("8f503b",.088*B,.082,.002,.005,.015,.009,2),q(v,[[B*.085,.062,.004],[B*.089,.077,.017],[B*.09,.095,.018],[B*.086,.107,.011],[B*.081,.106,-.004],[B*.08,.095,-.01]],[.0026,.0024,.003,.0031,.0024,.0012],2),q(v,[[B*.088,.068,.002],[B*.091,.084,.01],[B*.086,.094,.002]],[.0012,.0025,.0014],2),q(v,[[B*.004,.068,-.099],[B*.004,.061,-.097],[B*.0065,.049,-.096]],[.0011,.0016,.001],2),T(v,.011*B,.073,-.092,.006,.006,.008,2),T("57291d",B*.009,.068,-.099,.004,.0019,.0028,4);let ee=[],ie=[],te=[];for(let Z=0;Z<=12;Z+=n?3:1){const ae=Z/12,ce=re(ae*dt),le=.0165+.029*ae,oe=.101+.004*ae,de=-.092+.015*ae-.004*ce;ee.push([le*B,oe+.0055*ce,de-.001]),ie.push([le*B,oe-.0046*ce,de]),Z%2===0&&te.push([B*(le+.004*ae),.119+.0053*ce+.001*B,-.097+.017*ae])}E("ded0ba",[[-1,0],[-.7,0],[0,0],[.7,0],[1,0]].map(([Z])=>[.103+Z*.005,.0149,.005,-.084,.031*B]),7,24,(Z,ae,ce,le)=>{const oe=(ae*B+1)*.5;Z[2]=-.092+.015*oe-.004*re(oe*dt)-.0014*ce,Z[1]=.101+.004*oe+.0025*(le-2)*Math.max(0,re(oe*dt))}),$(f,ee,.00134,8),$("915343",ie,93e-5,12);for(let Z=1;Z<te.length;Z++){const ae=(a?.00245:.00322)*(1-.64*((Z-1)/5)**2);G(f,te[Z-1],te[Z],ae,3)}if($(i?"8d5b49":"995743",ee.slice(1,-1).map(([Z,ae,ce])=>[Z,ae+.0031,ce+46e-5]),59e-5,12),!n)for(let Z=1;Z<12;Z++){const[ae,ce,le]=te[Math.floor(Z/2)];q(Z%4?f:J(),[[ae,ce-.0013,le],[ae+B*.002,ce+1e-4,le-.002],[ae+B*.0045,ce+.0023,le-.002]],[45e-5,71e-5,8e-5],3)}if(!n)for(let Z=3;Z<12;Z+=2){let[ae,ce,le]=ee[Z];G(f,[ae,ce,le],[ae+.0016*B,ce+.0025,le-.0018],52e-5,8)}a&&(T(y,.079*B,.058,-.004,.004,.008,.004,5),e>0&&!s&&!c&&(G(y,[.079*B,.059,0],[.081*B,.026,0],.0013,5),T(k,.081*B,.025,0,.004,.007,.004,5)))}if(T("351a18",0,.043,-.095,.02,.0034,.0021,11,18),n)T("904a42",0,.042,-.094,.02,.004,.0034,10,12);else{const B=.021+.0018*re(t*4.2);for(const ee of[!0,!1]){const ie=[],te=[];for(let J=-9;J<=9;J++){const Z=J/9,ae=Math.abs(Z),ce=1-ae*ae,le=ee?.0021*ce+.0016*Math.exp(-((ae-.32)**2)/.045):-.0031*ce;ie.push([B*Z,.0439+le+7e-4*ae,-.0908-.0057*ce]),te.push((ee?.00235:.00336)*Math.pow(ce,.64)+3e-4)}q(ee?a?"914039":"7e4034":a?"b45d55":"a65b48",ie,te,ee?9:10)}for(let ee=-3;ee<=3;ee++)C("d9b9a1",ee*.00325,.042+16e-5*Math.abs(ee),-.0971+24e-5*ee*ee,.00314,.002,6e-4,15)}}if(!d){M3({who:t,female:a,aged:i,far:n,hair:f,form:E,ribbon:q});const D=i?"968979":e===4?"472338":e===8?"4b3020":"352825";if(a){if(e===0||e===6||e===2||h||c||i){const L=e===6?.205:.151;T(f,0,L,.107,.062,.061,.062,3,18,9);for(let O=0;O<13;O++){const B=O*dt*2/13;$(O%4?f:D,[[.04*re(B),L+.044*be(B),.097],[.063*re(B),L+.061*be(B),.126],[.045*re(B+.49),L+.044*be(B+.49),.156],[.008*re(B),L+.011*be(B),.169]],.007,3)}G(k,[-.052,L-.039,.104],[.06,L+.008,.145],.004,5)}e!==6&&!i&&!c&&!h&&P3({id:e,who:t,hair:f,strand:D,far:n,form:E,ribbon:q})}}if(l&&!d){const D=[];for(let B=0;B<=20;B++){let ee=dt*B/20;D.push([.094*be(ee),.113+.129*re(ee),.006])}$(M,D,n?.007:.0046,4);const L=t%3===0?"c39967":t%3===1?"9caeb6":"be7852",O=t%3===0?"62fadb":t%3===1?"88dcff":"ffc16e";for(const B of[-1,1]){if(T(M,B*.092,.099,-.008,.015,.029,.028,4,n?8:18),n){T(L,B*.104,.099,-.008,.005,.021,.021,5,8);continue}const ee=(te,J,Z,ae,ce)=>N(te,new ot(Z,Z,ae,32).rotateZ(Math.PI/2).translate(B*J,.099,-.008),ce),ie=(te,J,Z,ae,ce,le=0,oe=dt*2)=>{const de=new q0(Z,ae,5,Math.max(6,Math.ceil(36*oe/(2*dt))),oe);N(te,de.rotateZ(le).rotateY(B*dt/2).translate(B*J,.099,-.008),ce)};ee("20252a",.104,.023,.008,4),ie(L,.107,.0213,.0017,29),ee("0b151c",.109,.0204,.003,4),ie("8d9393",.1106,.0176,55e-5,29),ee("141c22",.111,.0157,.0016,30),ie(O,.1119,.0123,64e-5,6,.44,dt*1.24),ie(L,.1119,.0123,57e-5,29,4.5,1.88);for(let te=-2;te<=2;te++){const J=.0022+.0019*(2-Math.abs(te));C(te===2?L:O,B*.112,.099,-.008+te*.0028,65e-5,J*2,.0013,te===2?29:6)}for(let te=0;te<3;te++){const J=dt*(.15+te*2/3);T(L,B*.111,.099+Math.cos(J)*.019,-.008+Math.sin(J)*.019,.001,.0011,.0011,29,7,4)}for(let te=0;te<2;te++)$(te?L:M,[[B*.102,.111,-.021],[B*.092,.119+te*.005,-.038],[B*.077,.116+te*.005,-.055]],te?.0012:.0023,te?29:4),C(L,B*.078,.116+te*.005,-.055,.003,.003,.006,29);for(let te=0;te<3;te++)C(te===2?L:"465458",B*(.093-te*.001),.131+.005*te,.003,.012,.0036,.012,29)}$(x,[[.09,.071,.01],[.094,.053,.089],[.043,-.077,.098],[.042,-.137,.152]],.004,4)}function Q(D,L,O){for(let B=D;B<P.length;B+=3)P[B]*=L,P[B+2]*=O}for(let D=0;D<2;D++){const L=D*2-1;if(z=3+D*3,!s){const J=P.length,Z=[[-.843,.056,.066],[-.829,.064,.067],[-.796,.064,.067],[-.774,.058,.061],[-.756,.062,.065],[-.72,.062,.067],[-.687,.063,.064],[-.65,.066,.073,.005],[-.612,.07,.079,.011],[-.57,.073,.077,.011],[-.539,.071,.072,.006],[-.517,.069,.068],[-.49,.063,.067],[-.473,.069,.069],[-.45,.068,.074,-.002],[-.433,.068,.076,-.004],[-.414,.072,.073,-.003],[-.39,.069,.072],[-.36,.073,.076],[-.337,.071,.079],[-.298,.076,.085],[-.254,.081,.093],[-.207,.083,.098],[-.163,.087,.103],[-.112,.089,.112],[-.076,.092,.114],[-.021,.088,.099],[.038,.074,.084]],ae=n?[0,1,3,5,7,9,11,12,14,15,16,18,20,22,24,25,26,27]:null;E(o,n?ae.map(le=>Z[le]):Z,13,20,(le,oe,de,ve)=>{n&&(ve=ae[ve]);const ye=re(ve*1.31+oe*6+de*4),Ce=ve<6||ve>=11&&ve<20?1:.38,Me=-le[1],Pe=Math.exp(-(((Me-.248)/.107)**2)),Ie=Math.exp(-(((Me-.576)/.069)**2));le[1]+=.008*ye*Ce,le[2]+=.003*Ce*re(11*oe+ve),le[0]+=.002*ye,le[0]+=L*(Pe*.004-Ie*.003)+.005*Pe*oe,le[2]+=.009*Ie-.006*Pe,Me>.49&&(le[0]*=.971),Me<.075&&(le[2]*=.93)}),m||(C("394444",.075*L,-.234,0,.036,.152,.126),C(o,.092*L,-.179,0,.018,.032,.122),C(k,.104*L,-.173,-.002,.007,.008,.094),E(x,[[-.487,.058,.068,-.009],[-.465,.07,.078,-.009],[-.432,.071,.082,-.009],[-.394,.071,.079,-.009],[-.379,.059,.067,-.009]],13,18)),z++,m||E(k,[[-.258,.069,.077,.005],[-.246,.07,.079,.005]],1,18);for(let le=J;le<P.length;le+=3){const oe=F[2*(le/3)]===z,de=-P[le+1]+(oe?Bt.thigh:0),ve=Be((de-.135)/.26),ye=Be((de-.62)/.18);P[le]*=1-ve*(V?.145:I?.082:.065)-.043*ye,P[le+2]*=1-ve*(V?.088:.04)-.024*ye}z++;const ce=P.length;if(p)El(j,{trouser:o,trim:k,far:n,side:L});else{E(x,[[-.09,.061,.137,-.066],[-.08,.066,.142,-.067],[-.059,.065,.144,-.067],[-.054,.061,.139,-.067]],4,20),E(r,[[-.06,.064,.139,-.066],[-.038,.064,.139,-.066],[-.012,.062,.127,-.055],[.014,.052,.097,-.032],[.044,.055,.077,-.011],[.108,.061,.072],[.132,.058,.069]],4,20),T("292726",0,-.035,-.139,.056,.043,.066,4,14),E(x,[[.099,.064,.078],[.136,.063,.074]],4,16);for(let le=0;le<6;le++){let oe=.01+le*.017,de=-.119+.009*le;for(let ve of[-1,1])G("9a8e6d",[ve*.026,oe,de],[-ve*.026,oe+.014,de+.006],.0028,1),T(y,ve*.026,oe,de,.004,.005,.004,5,6,4)}for(let le=0;le<6;le++)C(M,0,-.085,-.16+le*.035,.102,.009,.021,4)}Q(ce,V?.86:I?.88:.94,1)}z=9+D*3;const O=P.length,B=Di.has(t)||b&&e!==3&&e!==6||t>=74&&t<=79,ee=[[-.164,.061,.067],[-.145,.064,.068],[-.122,.068,.073],[-.094,.073,.078],[-.073,.076,.082],[-.048,.077,.084],[-.025,.07,.077,0,-L*.003],[-.003,.071,.077,0,-L*.006],[.016,.06,.069,0,-L*.012],[.036,.051,.056,0,-L*.021],[.049,.042,.043,0,-L*.034],[.059,.012,.016,0,-L*.041]],ie=[[-.521,.038,.039],[-.492,.041,.043],[-.472,.043,.044],[-.458,.041,.042],[-.443,.046,.048],[-.421,.046,.049],[-.403,.051,.052],[-.374,.054,.056],[-.351,.056,.057],[-.332,.055,.057],[-.317,.056,.056],[-.307,.051,.054],[-.296,.055,.055],[-.286,.053,.054],[-.274,.055,.057],[-.263,.054,.056],[-.245,.058,.061],[-.233,.055,.058],[-.216,.058,.063],[-.201,.058,.061],[-.18,.063,.067]],te=(J,Z,ae,ce)=>{const le=.46+.54*re(J[1]*25)*re(J[1]*25),oe=4*Z+3*ae+1.57*ce;J[1]+=.0053*le*re(oe),J[0]+=.0028*le*Z*re(oe*1.41);const de=Math.exp(-(((J[1]+.166)/.071)**2)),ve=Math.exp(-(((J[1]+.249)/.067)**2)),ye=Be((J[1]+.092)/.145);J[0]-=L*.009*ye,J[1]-=.007*ye*Z*L,J[0]+=Z*(.0035*ve-.004*re(39*J[1]+3*Z+5*ae)*de),J[2]+=.0032*le*be(11*Z+5*ae+ce)-.003*de,J[1]+=.005*Z*de,J[0]+=ve*Z*.0037*re(174*J[1]+3*ae),J[2]+=ve*ae*.0042*be(174*J[1]+5*Z)};if(!n&&($(o,[[-L*.016,.037,-.026],[L*.023,.014,-.034],[L*.064,-.05,-.038],[L*.056,-.12,-.036],[L*.047,-.167,-.033]],.0016),B))for(let J=0;J<10;J++){const Z=ae=>[.065*Math.sin(ae),-.18,-.068*Math.cos(ae)];G(k,Z(J*.627),Z(J*.627+.41),.001,1,4)}if(B?(E(v,[[-.544,.002,.002],[-.54,.014,.015],[-.533,.022,.023],[-.524,.025,.027],[-.516,.026,.029],[-.482,.029,.033],[-.448,.034,.036],[-.405,.04,.042],[-.368,.046,.048],[-.345,.047,.048],[-.325,.045,.046],[-.305,.04,.044,.001],[-.287,.039,.043,.003],[-.27,.041,.044],[-.246,.045,.046],[-.216,.048,.052],[-.184,.049,.056],[-.14,.053,.055]],14,18,(J,Z,ae)=>{const ce=-J[1],le=(oe,de)=>Math.exp(-(((ce-oe)/de)**2));J[0]+=L*(.003*be(8*ce)+.004*le(.35,.04))+.002*Z*le(.228,.024),J[2]+=.005*le(.289,.032)-.004*le(.213,.04)+.0012*re(Z*4+ae*5-ce*29),J[1]+=.004*le(.344,.038)*Z}),E(u,[[-.192,.061,.065],[-.184,.064,.067],[-.178,.059,.062],...ee],1,22,te),E(k,[[-.186,.044,.049,0,0,.65],[-.194,.05,.055,0,0,.75],[-.196,.063,.068],[-.192,.066,.071],[-.18,.067,.072],[-.174,.066,.071],[-.172,.061,.067]],1,22,(J,Z,ae)=>{const ce=2*ae+5*Z;J[1]+=.0037*Z+.0022*re(ce),J[2]+=.0012*re(4*Z+ae)-.003},!1)):(E(u,[...ie,...ee],13,22,te),E(k,[[-.155,.069,.074],[-.143,.072,.076]],1,18)),!m&&!B){C(M,.07*L,-.096,0,.012,.055,.08,4);for(let J=0;J<3;J++)C(J===0?"cabf99":k,.077*L,-.082-.013*J,0,.004,.007,.041)}if(z++,B||E(s?k:u,[[-.255,.034,.037],[-.249,.039,.041],[-.239,.04,.042],[-.218,.044,.046],[-.214,.042,.044]],1,18),B||E(o,[[-.249,.04,.042],[-.245,.041,.043]],1,18),D===0&&!s&&!h&&!B&&(C(x,0,-.21,-.039,.051,.047,.022,4),C("89dfcd",0,-.21,-.051,.038,.028,.004,6)),Q(O,V?.8:I?.878:.887,V?.831:.91),z++,d){As(D?1:-1,n,4,{ell:T,line:G});continue}if(c1.has(T0.get(t))){O1({j:D,job:T0.get(t),far:n,skin:v,pos:P,point:H,idx:S,ell:T,box:C,line:G});continue}if(!Bl({id:t,job:T0.get(t),j:D,far:n,skin:v,add:N,ell:T,pos:P,idx:S,point:H})){if(h&&D===1){Gl({far:n,skin:v,form:E,add:N,ell:T,pos:P,idx:S,point:H});continue}if((T0.get(t)==="drink"||T0.get(t)==="date")&&D===(t===36?0:1)){Il({id:t,j:D,far:n,skin:v,form:E,add:N,ell:T,pos:P,idx:S,point:H});continue}if(b){if(h2({id:e,j:D,far:n,skin:v,form:E,add:N,ell:T,line:G,join(J,{p:Z,indices:ae,weight:ce,shade:le}){const oe=P.length/3,de=new at("#"+J);for(let ve=0;ve<ce.length;ve++)H(Z[ve*3],Z[ve*3+1],Z[ve*3+2],de,ce[ve]?20+32*ce[ve]:19,le[ve]);for(const ve of ae)S.push(oe+ve)}}),t<=63){const J=F.length;O1({j:D,job:"probe",far:n,skin:v,pos:P,point:H,idx:S,ell:T,box:C,line:G});for(let Z=J+1;Z<F.length;Z+=2)F[Z]!==2&&(F[Z]=17)}continue}if(t===1){if(O1({j:D,job:"fibre",far:n,skin:v,pos:P,point:H,idx:S,ell:T,box:C,line:G}),!D&&!n){const J=[];for(let Z=0;Z<=21;Z++){const ae=Z/21*2*dt;J.push([-.087-.017*re(ae),-.196-.075*be(ae),.034+.074*re(ae)])}$("ed731a",[fa.toArray(),[.021,-.067,-.083],[.006,-.081,-.066],[-.033,-.125,.001],[-.072,-.142,.071],...J.slice(3)],.004,4),G("f4db9e",fa.toArray(),[.08,-.066,-.084],.0021,5),G("62dafa",[.08,-.066,-.084],[.091,-.066,-.086],.0018,6)}continue}if(n){e3(D,v,E);continue}if(t){t3(D,v,(J,{p:Z,indices:ae,weight:ce,shade:le},oe)=>{const de=P.length/3,ve=new at("#"+J);for(let ye=0;ye<ce.length;ye++)H(oe*Z[ye*3],Z[ye*3+1],Z[ye*3+2],ve,28+ce[ye]*32,le[ye]);for(let ye=0;ye<ae.length;ye+=3)S.push(de+ae[ye],de+ae[ye+(oe===1?1:2)],de+ae[ye+(oe===1?2:1)])},T);continue}E(v,[[-.09,.013,.035],[-.079,.02,.041],[-.059,.024,.043],[-.034,.025,.038],[-.009,.026,.031],[.019,.025,.029]],2,14);for(let J=0;J<4;J++){let Z=(J-1.5)*.018,ae=-[.15,.161,.154,.134][J];const ce=-L*(.024+.009*re(J+.51)),le=0;q(v,[[0,-.06,Z],[L*.002,-.078,Z],[-L*.004,ae+.033,Z],[-L*.013,ae+.013+le*.45,Z],[ce-L*le,ae+le,Z+.003]],[.011,.0091,.0084,.0081,.0068],2),T(v,ce-L*le,ae+le,Z+.003,.0072,.0078,.007,2,7,4),T("d79d81",ce-L*le+L*.004,ae+.004+le,Z+.003,.0049,.0052,.0053,2,7,4),T(v,.001*L,-.076,Z,.0094,.009,.0092,2,7,4),q(v,[[L*.018,-.023,Z*.6],[L*.022,-.046,Z*.8],[L*.015,-.074,Z]],[.0013,.0021,.0011],2)}$(v,[[-.016*L,-.029,-.023],[-.024*L,-.051,-.039],[-.039*L,-.079,-.033]],.011,2),T(v,-.039*L,-.079,-.033,.011,.011,.011,2,7,5)}}if(z=2,i)for(let D of[-1,1])for(let L=0;L<4;L++)G("847669",[D*.068,.154+L*.004,-.061],[D*.078,.103+L*.007,-.046],.0013,3);if([21,24,28,31,105].includes(t)){for(let D of[-1,1]){const L=[];for(let O=0;O<=20;O++){const B=O*dt*.1;L.push([D*(.033+.026*be(B)),.103+.019*re(B),-.106+.007*be(B)])}$(i?y:M,L,.00165,5),G(M,[D*.059,.106,-.098],[D*.085,.108,.008],.0019,4)}G(y,[-.008,.107,-.11],[.008,.107,-.11],.0019,5)}if([21,22,25].includes(t)){const D=t===21?"efdfb7":"e79c2f";E(D,[[.148,.108,.123],[.169,.105,.117],[.213,.095,.105],[.248,.063,.073],[.257,.026,.038]],4,26),T(D,0,.154,-.054,.118,.009,.126,4,24);for(let L of[-.038,0,.038])$(D,[[L,.197,-.105],[L,.247,-.061],[L,.263,0],[L,.241,.073]],.006,4);C(M,0,.186,-.114,.061,.029,.005,4);for(let L of[-1,1])C(k,L*.012,.186,-.119,.006,.021,.004,4,0,0,-.24);z=1;for(let L of[-1,1])$(k,[[L*.109,.079,-.084],[L*.103,.323,-.121],[L*.114,.436,-.027],[L*.104,.316,.104],[L*.103,.104,.092]],.016,1);E(k,[[.098,.179,.122],[.13,.177,.118]],1,24)}if([26,29,30].includes(t)&&(E("782a27",[[.147,.094,.098],[.181,.093,.106],[.219,.072,.085],[.239,.04,.05],[.246,.008,.008]],1,28),T("842c24",0,.146,-.082,.099,.008,.087,1,22),C("ebb877",0,.183,-.105,.031,.008,.004,5)),t===23&&($(M,[[.109,.091,-.014],[.099,.063,-.074],[.059,.048,-.109],[.026,.045,-.116]],.0023,4),T(x,.021,.045,-.116,.009,.005,.006,4)),t===22)for(let D of[-.084,.084])T("eee9de",D,.079,-.002,.01,.015,.009,4);if(c||t===24||t===28){z=1;for(let D of[-1,1])$("265862",[[D*.09,.465,-.035],[D*.078,.391,-.119],[0,.276,-.16]],.005,1);C("e0dbc4",0,.224,-.159,.074,.106,.007,4),C(c?"187771":"662416",0,.261,-.164,.071,.019,.003,4),C("66513a",-.012,.226,-.165,.027,.03,.003,4);for(let D=0;D<3;D++)C("354445",0,.204-D*.008,-.164,.055,.003,.002,4)}if(s){z=0;for(let O=0;O<3;O++)T(O===1?"8ea5a5":"e8dbbe",.014*re(O),.088+O*.101,.439+O*.06,.365-O*.023,.146,.228,1,22,11);const D=new dn(1,1,40,29),L=D.attributes.position;for(let O=0;O<L.count;O++){const B=L.getX(O)*2,ee=L.getY(O)+.5,ie=.024*re(18*B+3*ee)+.011*re(27*ee-6*B);L.setXYZ(O,B*.445,.152-.326*B**4-.069*ee+ie,.069-1.067*ee+.036*re(4*B))}N("486e79",D,1);for(let O of[0,2,3]){const B=[];for(let ee=0;ee<=40;ee++)B.push(xe().fromBufferAttribute(L,O*41+ee).toArray());$(O?"c9a87c":"c3d4c6",B,O?.0035:.011,1)}z=13;for(let O of[-.094,-.165])E("f5eaca",[[O-.012,.064,.065],[O+.012,.065,.065]],1,14);C("2382c6",.036,-.123,-.058,.035,.047,.031,4),$("3e8db9",[[.037,-.115,-.064],[.048,-.183,-.051],[.043,-.268,-.031],[.08,-.359,.024]],.006,4)}if(h){z=2,E("352c2a",[[.135,.094,.109],[.173,.098,.107],[.213,.089,.096],[.239,.064,.071],[.248,.015,.018]],1,30);for(let D=0;D<24;D++){const L=D*dt/12;for(let O of[-1,1]){let B=[];for(let ee=0;ee<6;ee++){const ie=ee*dt*.1,te=L+O*.86*ie,J=be(ie);B.push([.102*J*re(te),.14+.115*re(ie),-.114*J*be(te)])}$("a49b82",B,86e-5,1)}}z=1;for(let D of[-1,1])$("e6ba7c",[[D*.119,.269,-.127],[D*.091,.396,-.115],[D*.092,.469,-.019],[D*.08,.482,.042]],.012,1);E("c19860",[[-.311,.241,.182,-.012],[-.251,.232,.178,-.012],[-.153,.222,.174,-.009],[-.081,.213,.166,-.005],[-.035,.202,.152,-.005],[.073,.182,.132,-.01]],1,28,(D,L,O)=>{D[2]+=.01*re(16*L)}),C("d1ae76",0,.186,-.147,.264,.282,.018,1,-.08),C("77382c",0,.31,-.169,.262,.012,.012),C("ad7f4a",.008,.058,-.173,.159,.127,.019),C("eecfa2",.008,.115,-.179,.16,.009,.006)}if(t===7){z=14,C("264837",-.023,-.083,-.021,.132,.023,.093,4),C("132328",-.024,-.102,-.021,.055,.022,.05,4);for(let D=0;D<6;D++)C("a7a695",-.045+D*.008,-.115,-.02,.004,.005,.051,5);for(let D=0;D<3;D++)C("91f36c",.007,-.099,.014-D*.011,.006,.005,.005,6)}if(t===26&&(z=14,G("326157",[-.046,-.056,-.13],[-.046,-.056,.104],.048,5,18),G(y,[-.046,-.056,.099],[-.046,-.056,.15],.044,5,18),G("dfc199",[-.046,-.056,-.061],[-.046,-.056,-.054],.05,5,18)),t===27){z=14,G("8d897b",[0,-.071,.048],[0,-.071,-.203],.012,5);for(let D of[-1,1])$("aaa394",[[0,-.071,-.201],[D*.023,-.071,-.214],[D*.023,-.071,-.242]],.009,5)}if([20,24,28].includes(t)){z=14,C("675546",-.066,-.124,.032,.191,.247,.017,4),C("e8dcb8",-.066,-.124,.018,.178,.234,.009,1);for(let D=0;D<13;D++)C(D?"626261":"7e241f",-.069,-.03-D*.014,.012,.116+.032*re(D),.0031,.003,4)}return t&&!s&&e2(P,F,V,I),d||L3(t,{set:D=>{z=D},box:C,ell:T,line:G,chain:$,form:E}),ne();function ne(){const D=new Mt;D.setAttribute("position",new Ke(P,3)),D.setIndex(S),D.computeVertexNormals();const L=O=>{const B=new ai(O.length,3);for(let ee=0;ee<O.length;ee++)B.array[ee]=br.toHalfFloat(O[ee]);return B};return D.setAttribute("normal",L(D.attributes.normal.array)),D.setAttribute("reflectance",L(R)),D.setAttribute("jointKind",new Un(F,2)),D.boundingSphere=new mn(xe(0,.9,0),1.25),D}}const H3=`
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
out vec3 wp,nn,tint,localP,headAxis;flat out float kind,boneID;
void main(){
 int j=int(jointKind.x);mat4 B=modelMatrix*rig[j];
 vec3 p=position;kind=jointKind.y;
 float dye=floor(kind/32.);
 kind-=dye*32.;
 vec3 radialN=normal;headAxis=vec3(0.);
 #ifdef DINER
 ${c2}
 #endif
 bool portrait=kind==18.;
 #ifdef LAN_HERO
 portrait=paintId==1.;
 #endif
 ${S3}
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
 ${$r}
 if(j==11||j==14){
    // Close the free fingers into a loose fist in the running cycle.
    ${n3}
 }
 }
 #endif
 ${l2}
 ${o3}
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
    float h=j<9?${Bt.thigh}:${Bt.upper},r=j<9?.088:.069,d=-p.y-h;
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
    vec3 centre=fore[3].xyz-fore[1].xyz*${Bt.fore};
    vec3 ray=wp-centre;
    float along=dot(ray,axis);
    vec3 radial=ray-axis*along;
    float w=(1.-smoothstep(.004,.032,abs(along)))*(1.-smoothstep(.031,.044,length(ray)));
    nn=mix(nn,radial*39.,.971*w);
 }
 #endif
 tint=reflectance;localP=portrait?position:p;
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
}`,G3=`
vec3 sun=normalize(vec3(-.84,.41,-.32)),sunlight=vec3(4.,2.6,1.4);
float lamp=0.,shed=0.,flicker=1.,supply=1.,time=0.;
vec3 front=vec3(0.,0.,-1.);
float sunVisibility(vec3 p,vec3 n){return .3;}
vec3 probeGI(vec3 p,vec3 n,float s){return vec3(.2,.25,.28);}
vec3 skyBounce(vec3 n){return vec3(.22);}
vec4 roadLight[10];
vec3 roadFlux(vec4 s,vec3 L,float q){return vec3(0.);}
`,_3=`
#ifdef LAN_HERO
flat in float paint;in vec2 heroUV;
uniform sampler2D skinPlate,weaveMap,wearMap;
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
${A3}
${r3}
// Surface reflection and a broader warm lobe transmitted through hair.
vec3 strandLight(vec3 h,vec3 axis){
 float cone=dot(normalize(h+vec3(.00001)),axis);
 float highlight=exp(-65.*(cone+.084)*(cone+.084));
 float through=exp(-29.*(cone-.19)*(cone-.19));
 return vec3(.032,.032,.035)*highlight+vec3(.017,.010,.007)*through;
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
    l+=radiance*.268*max(vec3(0.),vec3(nl)+wrap)/(1.+wrap);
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
   l+=flux*.246*max(vec3(0.),vec3(nl)+wrap)/(1.+wrap);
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
   l+=Li*.29*max(0.,nl+.14*skin);
   if(nl>0.)spec+=Li*materialLobe(n,v,L,nl,max(.033,a2),f0,cloth);
  }
 }
 #endif
 #ifdef DESK_LIGHT
 if(atDesk(wp)){
  vec3 dl;
  vec3 flux=deskLight(wp,abs(wp.z-10.)>2.,dl);
  float nd=dot(n,dl);
  l+=flux*max(0.,nd+.14*skin);
  if(nd>0.)spec+=flux*materialLobe(n,v,dl,nd,max(.04,a2),f0,cloth);
 }
 #endif
 float beam=smoothstep(.824,.989,dot(front,-v))*lamp;
 l+=vec3(7.,8.,9.)*beam*(.18+.82*max(0.,dot(n,v)))/(.41+dot(cameraPosition-wp,cameraPosition-wp));
 // Limit only extreme chroma on skin under saturated practicals.
 // Broad, low intensity mixed light still preserves the fixture hues.
 if(skin>.5){
   float lum=dot(l,vec3(.31,.56,.13));
   float high=max(l.x,max(l.y,l.z));
   l=mix(l,vec3(lum),.145*smoothstep(lum,1.85*lum+.001,high));
 }
 vec3 c=tint*l+spec+l*rim*(.014+.041*cloth);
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
    c+=tint*vec3(.07,.029,.012)*max(0.,dot(-n,normalize(sun)))*rim*(1.-afterDark);

 }else if(kind==3.){
    // Layer broad colour bands, individual fibres and a coherent glint.
    // Filter out subpixel fibres before the narrow line can shimmer.
    float strand=2.4*pores+1.6*fleck;
    float lock=2.6*(seed.b-.5)+1.35*structure.a;
    float fibreTint=.96+.21*strand+.24*lock+.19*wear;
    c=tint*l*fibreTint+spec*max(.24,.88+.33*lock+.30*strand);
    c+=l*vec3(.029,.024,.022)*rim*max(.24,.86+.35*lock+.26*strand);
    if(character.w>0.){
      float temple=smoothstep(.042,.076,abs(localP.x))*(1.-smoothstep(.10,.19,localP.y));
      vec3 roots=tint+vec3(.10,.091,.078)*character.x*(.25+.75*temple);
      c=mix(c,l*roots*(.87+.09*grain+.13*strand),.67);
    }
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
}`;function j0(e,t,n=0,d=0,g=0){return e.makeRotationFromEuler(new Xt(n,d,g,"YXZ")).setPosition(t)}function g0(e,t,n,d){const g=n.clone().sub(t),b=g.length()/d;return e.makeRotationFromQuaternion(T1().setFromUnitVectors(Na,g.normalize())).scale(xe(1,b,1)).setPosition(t)}function ga(e,t,n,d){const g=e.material.uniforms;if(g.left)for(const b of[5,8]){const p=n[b].elements,i=Math.max(0,p[13]-.091)+d,s=Math.exp(-13*i);(b===5?g.left:g.right).value.set((p[12]-.062*p[8])*t.scale.x,(p[14]-.062*p[10])*t.scale.z,s)}}function Bi({mesh:e,rig:t,shadow:n,mat:d},g,b,p){const i=g.bike,s=i.seat??1,h=re(dt*s),c=i.side||-1,m=i.phase==="mount"&&i.clock<i.approachTime,u=m?i.clock*dt*2.62:0,o=i.pedal?.965:.83,k=Be(Math.abs(i.speed)*1.63),w=xe(c*.189*h,rt.pelvis+(o-rt.pelvis)*s+.052*h,s*(i.pedal?.145:.105));i.pedal&&(w.y-=.065*(1-k)*s,w.x+=.009*re(i.crank)*k);const f=m?g.yaw:i.yaw;e.position.copy(g.p),e.rotation.set(i.grade||0,f,i.lean,"YXZ");const a=s*((i.pedal?-.264:-.192)+Be((i.acceleration||0)*.012,-.072,.045))-.13*h;j0(t[0],w),j0(t[1],w,a),j0(t[2],xe(0,.54,0).applyMatrix4(t[1]),-.04,i.bar*.48);for(const l of[-1,1]){const v=l===-1?0:3,r=xe(l*.093,w.y-.003,w.z-.021),x=xe(l*.195,.524,-.196),y=xe(l*(.286-.085*k),.094+.266*k,.086-.128*k);i.pedal&&(y.set(l*.148,.403+l*.167*be(i.crank),.078+l*.167*re(i.crank)),l===c&&y.lerp(xe(l*.255,.094,.076),1-k)),i.sky&&(s<1&&(y.lerp(xe(l*.107,.094+.072*Math.max(0,l*re(u)),l*.194*re(u)),1-s),l!==c?(y.y+=.503*h,y.z-=.136*h):y.x+=l*.166*h),x.copy(Rt(r,y,xe(l*.075,0,-1),rt.thigh,rt.shin))),g0(t[3+v],r,x,.437),g0(t[4+v],x,y,.402),j0(t[5+v],y,0,-.113*l);const M=xe(l*rt.shoulder,rt.clavicle,-.007).applyMatrix4(t[1]),P=Ml(i,l,e.scale,xe());s<1&&P.lerp(xe(l*.251,w.y-.083,-l*.159*re(u)),1-Be(s*1.86));const S=Rt(M,P,xe(l*.91,-1,.41),rt.upper,rt.fore);g0(t[9+v],M,S,.283),g0(t[10+v],S,P,.24),t[11+v].makeScale(1/e.scale.x,1/e.scale.y,1/e.scale.z).multiply(Ra().makeRotationY(i.bar)).setPosition(P)}d.uniforms.firstPerson.value=b?0:1,d.uniforms.afterDark.value=Number(p)||0,d.uniforms.affect.value.set(0,.14,0,.8),d.uniforms.expression.value.set(0,0,0,0),ga(n,e,t,0),n.material.uniforms.strength.value=.62,n.position.copy(g.p),n.position.y+=.01,n.rotation.y=f}const oa=e=>.091*(be(e)-1)+Math.max(.069*re(e),-.193*re(e));function Gs(e,t,n,d,g,b,p,i){var Go,yn,_o,N0,wn,kn,D0,Wo,on,Mn,$o;const{id:s,mesh:h,mat:c,rig:m,shadow:u,shape:o}=e;if(!s&&!t){h.visible=u.visible=!1;return}h.visible=u.visible=!0;const k=e.extra,w=!s;k&&(d+=k.route.offset);const f=d+s*3.736,a=k?k.pose.activity==="dance"&&k.pose.focus>.35:g>.5&&(s===3||s===4||s===39||s===40);if(w){const ue=(Go=h.geometry)==null?void 0:Go.userData.wardrobe;ue&&h.geometry.setDrawRange(...t.daily?t.daily.kind==="eat"?ue.eat:ue.rest:ue.street)}if(w&&t.daily)return Yr(e,t,g,j0,g0,ga);if(w&&t.bike)return e.lastFootPos=null,Bi(e,t,n,g);w&&(h.rotation.x=0,h.rotation.z=0);const l=w?null:(k==null?void 0:k.pose)||Cn(s,d,g);if(l&&((_o=(yn=t==null?void 0:t.daily)==null?void 0:yn.foreground)!=null&&_o.call(yn,l.x,l.y||0,l.z))){h.visible=u.visible=!1;return}const v=l==null?void 0:l.seat,r=s===19,x=s===33,y=s>=60&&s<=63,M=s>=60&&s<=73&&(!y||g>.5),P=((N0=e.wear)==null?void 0:N0.ease)??0,S=k?l.course??.672:f2(d,s),R=ue=>Be(ue)**2*(3-2*Be(ue)),F=k?l.activity==="eat"?l.focus:0:1,z=M?R((F-.58)/.31)*R((S-.482)/.064)*R((.866-S)/.079):0,A=(t==null?void 0:t.p)||((wn=c.uniforms.eye)==null?void 0:wn.value),q=A&&l?Math.hypot(A.x-l.x,A.y-(l.y||0),A.z-l.z):0;if(!w){const ue=!(t!=null&&t.p)||t.talking===s||q<=32&&(!b||(q<=3.2||z1(b,l.x,(l.y??0)+.9,l.z,p))&&(q<=4||!(i!=null&&i(e,l,p)))),we=((kn=c.uniforms.figureScale)==null?void 0:kn.value)??1;let We=k?Math.max(3.3,3.7*we):6.75*we;we<1&&((D0=c.uniforms.quality)==null?void 0:D0.value)<2&&(We=Math.min(We,(k?3.42:4.75)*we));const Qt=k?k.talking:(t==null?void 0:t.talking)===s||((Wo=t==null?void 0:t.voice)==null?void 0:Wo.speaker)===s,it=!ue||!Qt&&q>(e.low?We:We*(k?4.6/3.7:8.5/6.75));if(it!==e.low){const Ft=e.geometry(it);Ft&&(h.geometry=Ft,e.low=it)}if(!ue){h.visible=u.visible=!1;return}}const H=w?t.foot||0:(l==null?void 0:l.step)||0,E=Be(w?t.gait||0:((l==null?void 0:l.speed)||0)/1.04),T=w&&t.hop||0,N=t==null?void 0:t.voice,C=!k&&(N==null?void 0:N.speaker)===s,G=k?k.talking:C||(t==null?void 0:t.talking)===s,$=d-(e.last??d),I=Be($,0,.12);e.last=d,e.attention=(e.attention||0)+((G?1:0)-(e.attention||0))*(1-Math.exp(-I*7));const V=q3(s,d,k?1-l.focus:e.attention,e,I,y&&!M?"probe":void 0);M&&(e.response=(e.response||0)+(e.attention-(e.response||0))*(1-Math.exp(-I*3.91)));const Y=M?p2(S,F,e.response):null,_=(Y==null?void 0:Y.lift)||0,X=k?G||l.chat?1:z:V!=null&&V.chat?1:z;c1.has(V==null?void 0:V.job)&&(V.pitch=-.19-.51*V.active+.07*V.lift,V.yaw=.062*re(V.c*.92));const{x:K=0,y:j=0,z:U=0,yaw:W=0}=l||{},Q=Be(w?(t.speed-2)/2:(l.speed-1.65)/1.28),ne=w?Be((1.57-(t.eye??1.57))/.504):0,D=w?t.p:xe(K,j,U),L=e.lastFootPos?Math.hypot(D.x-e.lastFootPos.x,D.z-e.lastFootPos.z):0,O=H-(e.lastStep??H),B=w&&n&&t.v&&Math.hypot(t.v.x,t.v.z)>.13?Math.atan2(-t.v.x,-t.v.z):null;if(!w||!n||!e.lastFootPos||L>1.8||O<0)h.rotation.y=w?B??t.yaw:W;else if(B!==null){const ue=B-h.rotation.y;h.rotation.y+=Math.atan2(re(ue),be(ue))*(1-Math.exp(-I*24))}const ee=w?O>1e-4&&O<1.7&&L<1.9?L/O:0:(l==null?void 0:l.stride)??(k==null?void 0:k.route.stride)??(s===17?21.41/30:22.4/30);e.lastStep=H,(e.lastFootPos??(e.lastFootPos=xe())).copy(D),h.position.copy(D);const ie=h.rotation.y,te=be(ie),J=re(ie),Z=H*dt;if(w&&!n){const ue=.281+.065*Be(-t.pitch);h.position.x+=ue*J,h.position.z+=ue*te}const ae=re(f*1.61),ce=!!(k!=null&&k.route.console),le=!r&&!v&&!a&&!V&&!M&&!y&&s!==1&&s!==21&&s!==27&&s!==33,oe=le?(1-E)*(1-ne):0,de=s%2?1:-1,ve=oe*(.026*de+.014*re(f*.68)+.005*be(f*1.13)),ye=be(Z-.24),Ce=re(Z-.14),Me=v||r?0:(1-E)*(.011*re(f*.84)+.008*be(s*4.56)),Pe=a&&(k!=null&&k.festival)?(on=c.uniforms.fair)==null?void 0:on.value:null,Ie=Pe?k.route.seed:0,qe=Pe?Pe.y*Math.PI+Ie%2*Math.PI+.21*re(Ie):6.702*f,lt=Pe?(.69+.27*re(Ie*3.53))*(1-.34*Pe.z):1,Ee=a?.058*lt*re(qe):v&&M?.006*re(.86*f)*(1-.42*_):Me+ve-(.039-.02*Q)*E*Ce,f0=v||r?0:Me*.97+.97*ve-(.052-.023*Q)*re(Z+.19)*E,Ye=a?-.028+.026*lt*be(2*qe):-E*(.037+.028*be(Z*2-.57)+Q*(.008+.026*re(2*Z-.31)-.018*be(Z*2))),vt=v?.025:r?0:ne*.132+.014*(1-E),Vt=xe(r?0:Ee,r?.643:v?v/h.scale.y+.094:o.pelvis-.317*ne+Ye-.009*oe,vt),gn=!!(k!=null&&k.route.dj),p0=ce?-.108+.017*re(f*1.67):gn?-.19+.03*be(2*qe):r?.815+.007*re(1.68*f):v?(M?-.064-.028*Y.focus-.082*_:-.166)-((V==null?void 0:V.lean)||0)+.014*re(1.62*f):-.026-((V==null?void 0:V.lean)||0)-.18*Q-.066*le*E-.028*oe-.46*ne-.009*ae-(s===1?.391:y&&!M?.093:s===27?.184:x?.096:M?.043*Y.focus+.094*_:0),Zt=t&&!w?t.p.clone().sub(h.position):null,Hn=Zt?Be((4.4-Zt.length())/2.7):0,co=Hn?Math.atan2(-Zt.x,-Zt.z)-ie:0,Gn=Math.atan2(re(co),be(co)),x0=(M?1-Y.focus:1-((V==null?void 0:V.sipFocus)||0))*Math.max(e.attention,(k?.13+.34*(1-l.focus):s===1?.13:V?.12:1)*Hn*Be((2.52-Math.abs(Gn))/.79)),Eo=Zt?Math.atan2(Zt.y+(t.eye||1.57)-(Vt.y+.64)*h.scale.y,Math.hypot(Zt.x,Zt.z)):0,_n=((V==null?void 0:V.turn)||0)+.038*re(1.7*f)+(.116+.041*Q)*E*ye+de*.053*oe+(a?.209*lt*re(Pe?qe*.5-.36:4*f):0)+x0*Be(Gn*.38,-.48,.48),Q0=s===20&&re(f*1.46)>.18||G&&!N?1:X,bn=C?N.open:(Q0?Be(.37+.28*re(29*f)+.29*re(15.8*f)+.18*be(43*f))*Q0:0)+(M?Y.lip*(1-Q0):0),J0=((V==null?void 0:V.smile)||0)+.37*X+e.attention*.45*(1-X)+(M?.2:.064)*be(f*2.23),Wn=(.45+.48*be(8.35*f))*(G?1:X)+.115*re(f*3.16)*(G?0:1-X),L1=s===1||x||M?0:(V==null?void 0:V.cupArm)!=null?.28:V?.77:v?.32+.26*re(14.6*d+s):.2+.058*re(1.8*f)+E*(.16+.066*be(Z*2-.83))+.43*Q;c.uniforms.affect.value.set(J0,Wn,M?1:0,ce?0:L1);const $n=(d+s*.658)%(3.14+s%5*.36+P),Lt=R($n/.077)*(1-R(($n-.102)/.138));c.uniforms.expression.value.set(bn,Lt,.12*Math.tanh(re(f*1.87)*6)+.05*re(f*4.2)-x0*Be(Gn*.52,-.7,.7),Be(Eo,-.6,.6)*x0),j0(m[0],Vt,0,r?0:-_n*.67-.035*E*be(Z+.14),f0);const Ct=t==null?void 0:t.v,xn=w&&Ct?Math.max(.01,Math.hypot(Ct.x,Ct.z)):1;w&&xn>.035&&(e.trackX=Ct.x/xn,e.trackZ=Ct.z/xn);const Uo=w&&e.trackX!=null&&L<1.8&&O>=0,Oo=Uo?e.trackX*te-e.trackZ*J:0,lo=Uo?e.trackX*J+e.trackZ*te:-1,fo=e.legs??(e.legs=[{},{}]);let en=0;const u0=!!(k!=null&&k.route.hallRun),Kt=w?t.onStairs:u0&&Zr(D.x),Gt=(w?t.onGallery:u0)?hi(D.x,D.z):0,tn=(!Kt||Gt)&&!v&&!r&&!a&&!T&&(!w||n),nn=tn&&e.grounded&&$>=0&&$<.2&&L<.68&&O>=0&&O<.61;e.grounded=tn;for(let ue=0;ue<2;ue++){const we=ue*2-1,We=fo[ue],Qt=(We.upper??(We.upper=xe())).set(o.hip*we,0,0).applyMatrix4(m[0]),it=Kt?.4+.17*Q:w?.86+.45*Q-.33*ne:.74666667,Ft=Be(ee||it,.27,1.34),xt=ps(H,we,E,Q,Ft,Kt||Gt===1,ne);if(Gt>0&&Gt<1){const St=ps(H,we,E,Q,Ft,!0,ne),gt=xt.raise-oa(xt.roll),Oe=St.raise-oa(St.roll),Ne=xt.roll+=Gt*(St.roll-xt.roll);xt.rock=(Ne>0?-.069:.193)*(1-be(Ne))-.091*re(Ne),xt.raise=gt+Gt*(Oe-gt)+oa(Ne)}const{lead:y0,roll:ft,raise:B0,wave:pt}=xt,$e=o.stance*(1-.41*E)+.04*ne+.016*E*pt*pt,Qe=(.023+.011*re(3.7*s)+oe*.019)*we*(1-E),He=(We.foot??(We.foot=xe())).set(we*(v?.131:$e)+Oo*y0/h.scale.x,.091,v?-.392+we*.043:lo*y0/h.scale.z+Qe-.039*ne);r&&He.set(.113*we,.635,-.809),v&&M&&He.set(we*(s===73?.164:.12),.091,-.321-we*(s===72?-.043:.043)),s>=102&&!k&&(s===103?He.set(we*.107,.206+.04*re(d*4.2+we),-.327+.081*be(d*4.2+we)):He.set(we*.209,.091,-.157-.043*we));const an=-(.115-.066*E)*we;if(tn?Kr(We,h,H,we,xt,an,nn):(We.yaw=an,He.x+=Oo*xt.rock/h.scale.x,He.z+=lo*xt.rock/h.scale.z),Gt){const St=h.position.x+te*He.x*h.scale.x+J*He.z*h.scale.z,gt=re(ie+We.yaw),Oe=St+gt*h.scale.z*((gt>0?-.193:.069)*be(ft)-.091*re(ft));He.y+=(Qr(Oe,pt)-D.y+T)/h.scale.y}else if(Kt){const St=t.p.z-J*He.x+te*He.z;He.y+=(t.homeStairs?Be(Math.ceil((St-15.25)*4),0,20):Be(Math.ceil((-1.9-St)*3.75),0,30))*.16-t.p.y+T}if(He.y+=B0+T*(ue?.44:.17),We.ankle=ft,E>0&&(!Kt||Gt)&&!v&&!r&&!a){const St=o.thigh+o.shin-.004,gt=Math.sqrt(Math.max(0,St*St-(Qt.x-He.x)**2-(Qt.z-He.z)**2)),Oe=Qt.y-He.y-gt-en,Ne=Be((Oe+.017)/.034);en+=Math.max(0,Oe)+.017*Math.min(Ne,1-Ne)**2*2}}Vt.y-=en,m[0].setPosition(Vt),j0(m[1],Vt,p0,r?-.13:_n,-f0*.61+.34*ve),r||m[1].scale(xe(1,1+.0033*ae,1+.009*ae));const R0=xe(0,r||t!=null&&t.strike?.54:o.chin,r?0:-.009-.012*oe).applyMatrix4(m[1]);le&&(R0.y+=en*.28+E*.008*be(Z*2-.52),R0.x-=Ee*.26);const Ho=e.attention*.073*re(7.3*f)+.023*re(f*1.93)+.058*X*be(7*f)+(M?(-.346*Y.focus+.171*_)*(1-X):0),F1=ce?-.13-.34*Math.pow(.5+.5*re(.83*f),6)+.027*be(3.1*f):gn?-.32+.12*be(.28*qe)+.048*be(2*qe):r?.29+Ho*.47:w?Be(t.pitch,-.64,.51)*.52:(V?V.pitch:s===1?-.663:y&&!M?-.53:s===5||x||s===27?-.32:v?-.185:-.07)*(1-x0)+x0*Be(Eo,-.43,.44)+Ho;if(j0(m[2],R0,F1,(r?-.486:V?V.yaw:M?(.168+.045*re(f))*(1-_)*Y.focus+(.21+(s%2?-.47:.07)+.149*re(f))*(1-Y.focus):(.157-.11*E)*re(f*.71)+_n*(.61-.43*E))*(1-x0)+x0*Be(Gn,-1.41,1.41),-Ee*.74+.025*re(.87*f)),c1.has(V==null?void 0:V.job)){const ue=V.active*(1-x0);c.uniforms.expression.value.w-=ue*.73,c.uniforms.expression.value.z+=ue*.13*re(1.06*V.c)}r||m[2].scale(o.headScale??xe(o.head,o.head,o.head));const _t=M?u2(Y,s,f,P,Vt,m[2],!k&&s>=70):null;if(_t){const{mid:ue,endPoint:we,open:We,portion:Qt}=_t;c.uniforms.pinch.value.set(ue.x,ue.y,ue.z,-We),c.uniforms.strand.value.set(we.x,we.y,we.z,Qt);const it=c.uniforms.expression.value,Ft=_t.bowl.clone().lerp(_t.target,.72-.41*_);Ft.applyMatrix4(Ra().copy(m[2]).invert()).sub(xe(0,.104,-.078));const xt=Y.focus*(1-.41*e.attention),y0=Math.max(.168,-Ft.z);it.z=it.z*(1-xt)+xt*Be(Ft.x*1.7/y0,-.75,.75),it.w=it.w*(1-xt)+xt*Be(Ft.y*1.63/y0,-.99,.56);const ft=R((S-.219)/.043)*R((.333-S)/.028);it.y+=.18*ft*Y.ready*(1-it.y)}for(let ue=0;ue<2;ue++){const we=ue*2-1,We=ue*3,Qt=3+We,{upper:it,foot:Ft,ankle:xt}=fo[ue];it.y-=en;const y0=Rt(it,Ft,xe(we*(.101+.19*ne+(v?M?s===73?.057:.025:.16:0)),0,-1),o.thigh,o.shin);g0(m[Qt],it,y0,Bt.thigh),g0(m[Qt+1],y0,Ft,Bt.shin),j0(m[Qt+2],Ft,r?1.18:xt,fo[ue].yaw,0);const ft=we*be(Z-.31)*E,B0=we*re(Z-.31)*E,pt=xe(we*(o.shoulder-.005*oe),o.clavicle+.006*ft+.007*Q+.003*ae-oe*(.008+.004*we*de),-.007-.017*ft-.011*oe).applyMatrix4(m[1]);if(ce){d2(e,pt,ue,f,g0);continue}if(x&&ue===1){Xl(e,pt,d);continue}if((V==null?void 0:V.cupArm)===ue){Rl(e,pt,ue,V);continue}let $e=-.113+ft*(.326+.294*Q)-.184*Q-.029*oe*we*de,Qe=.26+.103*E+.985*Q+.14*ft+.64*ne+.095*B0+oe*(.041*be(f*.98)+.062*we*de);if((v||s===5)&&($e=.28,Qe=1.41+.118*re(f*2.86+ue)),a){const Xe=qe*(Pe&&Ie%5<2?.5:1),se=Pe&&ue===Ie%2?.5+.5*be(.26*qe+Ie):0;$e=(s===3?.52:1.18)+.35*lt*re(Xe+ue*Math.PI),Qe=1.38+.37*lt*re(Xe-.15+ue),Pe&&($e=$e*lt+.79*se+.115*be(Ie+ue),Qe=.66+.46*Qe-.39*se)}if(k&&!V&&!M&&l.activity==="chat"&&ue===(P>0?1:0)){const Xe=l.focus*(.53+.46*re(f*2.7+P));$e+=.51*Xe,Qe+=.95*Xe}s===21&&($e=-.63,Qe=.34),s===22&&($e=.42,Qe=.97),s===27&&($e=.584+.18*re(3.61*d+ue),Qe=.847),s===26&&ue===1&&($e=.461,Qe=1.104+.11*re(d)),s===7&&ue===1&&($e=.506,Qe=1.575),(s===20||s===24||s===28)&&ue===1&&($e=.416,Qe=1.49),(s===41||s===43)&&($e=.41+.07*re(f*3.17+ue),Qe=1.11+.083*be(13.4*f+ue)),s===42&&($e=.44,Qe=ue?1.21+.093*re(f*2.86):1.54),s===34&&($e=.63+.29*re(d*3+ue),Qe=.97),s>=35&&s<=38&&ue===1&&($e=.256,Qe=1.45+.16*be(d*3+s)),s===23&&ue===1&&($e=.31,Qe=1.48),ue===0&&!r&&s!==21&&($e+=e.attention*(.39+.21*re(4.8*f)-$e),Qe+=e.attention*(1.18+.27*be(5.6*f)-Qe)),$e+=.032*re(1.28*f+ue)+.41*ne;const He=(w?.054:.05)+.017*Q+.026*ne+.007*be(f*1.2+ue)+(Pe?.046+.03*re(qe*.5+ue+Ie):0)+oe*(.009+.005*we*de)-.01*ft,an=v?.074:.014+.022*E+.042*Q+.025*ft+.007*oe*we*de,St=Math.sqrt(o.upper**2-He**2),gt=Math.sqrt(o.fore**2-an**2),Oe=pt.clone().add(xe(we*He,-St*be($e),-St*re($e))),Ne=Oe.clone().add(xe(-we*an,-gt*be(Qe+$e),-gt*re(Qe+$e)));let At=$e+Qe*.86+.139*B0+.048*oe*re(f*1.52+we);if(gn){const Xe=.31*qe+ue*Math.PI,se=.5+.5*Math.tanh(3*re(Xe)),he=.083*(4*se*(1-se))+.006*(1+re(qe*2+.36*ue)),je=-1.02+.096*(ue?3-se:6+se);At=1.095+.15*se,Ne.set(je,1.03+he,-6.56+.051*se),Ne.sub(h.position).applyAxisAngle(xe(0,1,0),-ie).divide(h.scale),Ne.sub(xe(-we*.015,-.133,-.018).applyEuler(new Xt(At,-we*.16,0,"YXZ"))),Oe.copy(Rt(pt,Ne,xe(we*.57,-1,.17),o.upper,o.fore))}if(s===23&&ue===1){const Xe=R((re(.91*d)-.26)/.47);Ne.lerp(R0.clone().add(xe(.124,-.036,-.044)),Xe),Ne.z-=.11*Xe*(1-Xe),Oe.copy(Rt(pt,Ne,xe(.57,-1,.061),o.upper,o.fore)),At+=(2.99-At)*Xe}if(r&&(Oe.set(we*.224,.79,.14),Ne.set(we*.18,.859+.006*re(f*1.53),-.095),At=1.62),s===21&&(Oe.set(we*.163,.981,.166),Ne.set(we*.043,.824,.174),At=.21),v&&!(s===7&&ue===1)&&s!==24&&s!==28&&s!==20&&s!==23){const Xe=.008*re(f*28+2.82*ue)*Be(.5+.9*re(f*2.1)),se=ue?1:1-R(e.attention);Ne.lerp(xe(we*.116,(s<=12?.838:.818)/h.scale.y+Xe,-.406),se),Oe.copy(Rt(pt,Ne,xe(we*.37,-1,.61),o.upper,o.fore)),At+=(1.501-At)*se}if(s===1){const Xe=d*1.83,se=(1-be(Xe))*.5,he=e.attention,ge=se**3,je=.5+.5*re(Xe*2),Te=ue?xe(15.284+.032*ge,.979+.058*ge+.006*je+.052*he,-3.142+.014*ge):xe(15.29+.003*je,1.003+.008*ge,-3.028+.007*ge);Te.sub(h.position).applyAxisAngle(xe(0,1,0),-ie).divide(h.scale);const Le=m[11+We];Le.makeRotationFromEuler(new Xt(ue?.38+.08*ge:.14,ue?.51:-.25,ue?-.25:.17,"YXZ")),Ne.copy(Te).sub((ue?Ta:fa).clone().applyMatrix4(Le)),Oe.copy(Rt(pt,Ne,xe(we*.92,-.72,.39),o.upper,o.fore)),Le.setPosition(Ne)}if(M&&(At=0,Ne.copy(ue?_t.wrist:_t.cradle),Oe.copy(Rt(pt,Ne,xe(we*(ue?1.02:.91),-1,ue?-.18:.22),o.upper,o.fore))),w&&t.strike&&ue===1){const Xe=t.swing,se=xe(12.552,.884-.016*Xe,-3.168+.028*Xe);At=1.11,se.sub(h.position).applyAxisAngle(xe(0,1,0),-ie).divide(h.scale),Ne.copy(se).sub(xe(-.015,-.122,-.025).applyEuler(new Xt(At,-.16,0))),Oe.copy(Rt(pt,Ne,xe(.75,-1,.4),o.upper,o.fore))}c1.has(V==null?void 0:V.job)?At=Tl(e,ue,V,pt,Oe,Ne):V&&(At=R3(e,d,ue,V,R0,pt,Oe,Ne,At)),g0(m[9+We],pt,Oe,.283),g0(m[10+We],Oe,Ne,.24);const Xo=V||s===1||M||y;if(s!==1)if((Mn=V==null?void 0:V.support)!=null&&Mn[ue])m[11+We].copy(V.support[ue]);else if(M){const Xe=Oe.clone().sub(pt).normalize(),se=Ne.clone().sub(Oe),he=T1().setFromUnitVectors(Xe,se.clone().normalize());he.multiply(T1().setFromUnitVectors(Na,Xe)),m[10+We].makeRotationFromQuaternion(he).scale(xe(1,se.length()/.24,1)).setPosition(Oe),m[11+We].makeRotationFromQuaternion(ue?_t.right:_t.left).setPosition(ue?_t.grip:_t.bowl)}else{const Xe=le&&!(t!=null&&t.strike)?1-e.attention:0,se=Xe*(.117*ft+.067*B0+.064*oe*be(f*.94+ue)),he=Xe*(.06*B0-.031*ft+.038*oe*re(f*1.28+ue));j0(m[11+We],Ne,At,Xo?0:-we*(.16+.31*Q+se),Xo||v||r?0:we*(.032-.18*Q+he))}}w&&(($o=t==null?void 0:t.doors)!=null&&$o.reach)&&Ql(e,t,n,g0),c.uniforms.firstPerson.value=w&&!n?1:0,c.uniforms.afterDark.value=Number(g)||0,ga(u,h,m,T),u.visible=!r,u.position.copy(h.position),u.position.y+=.014-T,u.rotation.y=h.rotation.y,u.material.uniforms.strength.value=.66-T,Kt&&(u.position.y=(Gt?Jr(D.x):Math.ceil((t.p.y-T)/.16)*.16)+.013)}function W3(e,t={},n=G3,d=!1,g=[]){const b=[];function p(T,N,C){var $;const G=($=t.eye)==null?void 0:$.value;return!G||!as(g,G,N.x,N.y??0,N.z)?!1:C===null||as(g,G,N.x,N.y??0,N.z,C)?!0:(b.push(T),!1)}const i=new Dt;i.name="Shift workers",e.add(i);const s=new dn(1.24,1.68).rotateX(-dt/2),h=Zi(i),c=[0,1,2,3,4,5,6,7,8,7,3,4,8,5,4,7,2,1,8,8,7,7,7,6,6,7,7,7,7,7,2,8,6,8,7,6,3,4,5,7,2,6,7,4,2,7,8,7,4,3,8,5,6,7,2,7,8,2,6,7,6,7,4,5,2,7,4,3,6,7,8,5,6,3,2,7,6,3,4,5,6,7,4,2,7,8],m=new Map;function u(T,N,C,G=!1){const $=Hs(T,N,C,G);if(d){$.userData.recipe=[T,N,C,G];for(const I of[$.index,...Object.values($.attributes)])I.onUpload(function(){this.array=null})}return $}let o=1/0;const k=new Set,w={value:null},f={value:0};typeof document<"u"&&new ii().load("./cover/hem.webp",T=>{T.colorSpace=za,T.flipY=!1,T.anisotropy=8,w.value=T,f.value=1});function a(T,N,C){const G=(C==null?void 0:C.route.seed)||N,$={102:8,103:6,104:7,105:8,86:4,87:2,88:7,89:6,90:8,91:7,92:2,93:5,94:8,95:7,96:6}[N]??c[N]??(N%2?7:6),I=$%2===1||N===55,V=C?y3(G,T0.get(N),C.riding,I):null,Y=Array.from({length:15},Ra),[_,X,K]=g1[N]||Da[$],j=new at((V==null?void 0:V.dye)??"#"+_),U=new at((V==null?void 0:V.denim)??"#"+X),W=new at((V==null?void 0:V.edge)??"#"+K);if(!C&&N>=9&&!g1[N]){const de=new at(.96+.65*be(N*1.31),1+.59*re(2.31*N),1+.64*be(5.21*N));j.multiply(de),U.multiply(de)}const Q=N===0?xe(1,1,1):Os[N]?xe(...Os[N]):xe(.974+.059*re(N*2.71),.996+.077*re(N*2.13),.962+.068*be(N*1.125));V&&!C.riding&&Q.set(V.chest,V.waist,V.limbs);const ne=.88+.132*be(G*1.95),D=xe(ne,ne*(.934+.075*re(3.67*N)),ne*(.876+.09*be(1.431*N)));V&&D.set(1,.97-.106*V.warmth,.936-.218*V.warmth).multiplyScalar(V.tan);const L=(V==null?void 0:V.pattern)??(N===33?24:N===19||N===31?18:N>=60&&N<=79?[0,3,4,0,1,0,17,0,2,-14,0,3,1,0,0,0,3,0,4,1][N-60]:0),O=V?+V.elder:+[19,21,27,31,105].includes(N),B=[1,21,25,26,27,29,34].includes(N)?.71:0,ee=N>=60&&N<=73,ie=new kt({glslVersion:En,defines:{...ee?{DINER:1}:{},...t.lightTiles?{LIGHT_CELLS:1}:{}},uniforms:{...t,castSkin:w,plateLoaded:f,reliefPlate:{value:a3()},keyDown:{value:new o0},...ee?{pinch:{value:new o0},strand:{value:new o0}}:{},plateIndex:{value:(V==null?void 0:V.portrait)??qi(N,!I)},fit:{value:Q},complexion:{value:D},character:{value:new o0(O,L,B,V?1+V.ease:0)},expression:{value:new o0},affect:{value:new o0},outfit:{value:j},denim:{value:U},edging:{value:W},rig:{value:Y},firstPerson:{value:0},helmetOn:{value:0},afterDark:{value:0}},vertexShader:H3,fragmentShader:n+`
`+_3}),te=N>=60&&N<=73?"meal":N>=74&&N<=82?"street":N>=83?"trade":"model",J=g1[N]||N===7?"character"+N:te+$+(Cn(N).seat?"seat":"stand")+(Di.has(N)?"short":"long")+(T0.has(N)?":"+T0.get(N):"");function Z(de){const ye=(de&&ee&&N>=64&&$!==2?J.replace("seat","stand"):J)+(C!=null&&C.riding?"Ride":"")+(de?"Low":"High");if(!m.has(ye)){if(!de&&N!==0){if(!o)return null;o--}const Ce=u($,N,de,!!(C!=null&&C.riding));Ce.userData.lastSeen=0,m.set(ye,Ce)}return m.get(ye)}const ae=new Ve(Z(N!==0),ie);ae.name=T,i.add(ae);const ce=(C==null?void 0:C.route.height)??Cn(N).height,le=Xr(N,I,Q,ce);le.headScale=xe((V==null?void 0:V.faceWidth)??1,(V==null?void 0:V.faceHeight)??1,1).multiplyScalar(le.head),ae.scale.set(le.width,ce,le.depth),ie.uniforms.contour={value:xe(le.rib,le.pelvic,I?1:0)};const oe=new Ve(s,new kt({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.66},left:{value:xe()},right:{value:xe()}},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float strength;uniform vec3 left,right;
    float contact(vec3 foot){
      vec2 d=(p-foot.xy)*vec2(14.,7.);
      return foot.z*exp(-dot(d,d));
    }
    void main(){
      float a=.37*exp(-dot(p,p)*17.)+.86*(contact(left)+contact(right));
      gl_FragColor=vec4(.003,.004,.006,strength*min(1.,a));
    }`}));return i.add(oe),{id:N,mesh:ae,mat:ie,rig:Y,shadow:oe,fit:Q,geometry:Z,low:N!==0,male:I,shape:le,extra:C,wear:V}}const l=mi.map(([T],N)=>a(T,N)),v=m3(),r=[],x=[],y=[];let M;function P(T,N,C){var $;if(T!=null&&T.bike&&!M){const I=Hs(0,0,!1,!0),V=I.attributes.position.count;I.setAttribute("paintId",new Un(new Uint8Array(V),1)),I.setAttribute("uv",new Ke(new Float32Array(V*2),2)),M=new Ve(I,l[0].mat),M.name="Lan · Mũ bảo hiểm",l[0].mesh.add(M)}M&&(M.visible=!!(T!=null&&T.bike)),l[0].mat.uniforms.helmetOn.value=T!=null&&T.bike?1:0;const G=($=T==null?void 0:T.bike)==null?void 0:$.traffic;for(const I of y)I&&(I.mesh.visible=I.shadow.visible=!1);if(G){for(const I of G)if(I.visible){if(C&&!z1(C,I.x,I.y+.82,I.z,null))continue;const V=I.style;let Y=y[V];if(!Y){const _={riding:!0,route:{seed:40+V,height:1}};Y=y[V]=a("Skyway · Giao hàng",[18,17,40,39][V%4],_),Y.passenger={p:xe(),bike:I},Y.shadow.visible=!1}Y.mesh.visible=!0,Y.passenger.bike=I,Y.passenger.p.set(I.x,I.y,I.z),Bi(Y,Y.passenger,!0,N)}}}function S(T,N,C,G,$){var Y,_;const I=v.sample(T,N,C);for(const X of r)X.actor.low||x.push(X),X.actor.mesh.visible=X.actor.shadow.visible=X.drawn=!1;r.length=0;const V=w3(I,(Y=T==null?void 0:T.p)==null?void 0:Y.y,((_=t.quality)==null?void 0:_.value)===0);for(const X of I){if(r.length>=V)break;const K=X.pose;if(G&&X.d>5&&!z1(G,K.x,K.y+.87,K.z,$))continue;const j=X.actor??(X.actor=a(X.route.name,X.route.id,X));G&&X.d>4&&(T==null?void 0:T.talking)!==j.id&&p(j,K,$)?j.mesh.visible=j.shadow.visible=!1:Gs(j,T,!1,N,C,null),X.drawn=!0,r.push(X),j.low||(k.add(j.mesh.geometry),j.mesh.geometry.userData.lastSeen=N)}for(const X of x)if(!X.drawn){const K=X.actor;K.mesh.geometry=K.geometry(!0),K.low=!0,K.lastFootPos=null}x.length=0}const R=j3(i,l[1].mat);typeof document<"u"&&O3(l[0]).catch(T=>console.warn("Using base player mesh",T));function F(T,N,C,G,$,I=null){b.length=0,o=d&&$?1:1/0,R(T,C),h(T,C),k.clear();for(const V of l)Gs(V,T,N,C,G,$,I,p),V.low||(k.add(V.mesh.geometry),V.mesh.geometry.userData.lastSeen=C);S(T,C,G,$,I),P(T,G,$);for(const[V,Y]of m)V.endsWith("High")&&!k.has(Y)&&Math.abs(C-Y.userData.lastSeen)>4&&(m.delete(V),Y.dispose())}const z=Ec(g);F.eyeFocus=(T,N,C,G,$)=>z(T,l,r,N,C,G,$);const A=[];let q=0,H=!1;function E(T,N,C){if(T.low||!T.mesh.visible||T.id===C)return;const G=T.mesh.position;if((G.x-N.x)**2+(G.z-N.z)**2<2.35**2)return;const $=T.geometry(!0);$&&$!==T.mesh.geometry&&(A.push(T.mesh,T.mesh.geometry),T.mesh.geometry=$)}return F.beforeMirror=(T,N,C)=>{const G=l[0].mat.uniforms.firstPerson;if(q=G.value,G.value=0,H=!0,C&&d){for(let $=1;$<l.length;$++)E(l[$],T,N);for(const $ of r)E($.actor,T,N)}},F.afterMirror=()=>{if(H){for(let T=0;T<A.length;T+=2)A[T].geometry=A[T+1];A.length=0,l[0].mat.uniforms.firstPerson.value=q,H=!1}for(let T=0;T<b.length;T++){const N=b[T];N.mesh.visible=N.shadow.visible=!1}},F.restore=()=>{if(!d)return;const T=new Map;for(const[N,C]of m){if(C.index.array)continue;const G=u(...C.userData.recipe);G.userData.lastSeen=C.userData.lastSeen,T.set(C,G),m.set(N,G)}for(const{mesh:N}of l)N.geometry=T.get(N.geometry)??N.geometry;for(const N of y)N&&(N.mesh.geometry=T.get(N.mesh.geometry)??N.mesh.geometry);for(const N of[...v.crowd,...v.dancers])if(N.actor){const{mesh:C}=N.actor;C.geometry=T.get(C.geometry)??C.geometry}},F}const _s=`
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
`;function Vi(e){return e.minFilter=e.magFilter=Bo,e.generateMipmaps=!1,e.needsUpdate=!0,{value:e}}const $3="./",X3="?b=1416b97b3a6b";async function No(e,t="auto"){const n=await fetch($3+e+X3,{priority:t});if(!n.ok)throw Error(e+" HTTP "+n.status);return n}function Ba(e){if(e.version!==1||!Number.isInteger(e.size)||e.size<1||e.grid.length!==3||!e.grid.every(t=>Number.isInteger(t)&&t>0)||!(e.step>0))throw Error("Wrong GI format")}async function ba(e){const t=await(await No(e+"bake.json")).json();Ba(t);const[n,d,g]=await Promise.all(["lit","shed","sh"].map(async b=>new Uint8Array(await(await No(e+b+".bin")).arrayBuffer())));return{meta:t,lit:n,off:d,volume:g}}async function Y3(e,t){if(!globalThis.DecompressionStream)return ba(e);try{const d=(await No("fast/"+t+".pack")).body.pipeThrough(new DecompressionStream("gzip")),g=new Uint8Array(await new Response(d).arrayBuffer()),b=g.indexOf(10);if(b<1||b>4096)throw Error("Missing bake header");const p=JSON.parse(new TextDecoder().decode(g.subarray(0,b)));Ba(p);const i=b+1,s=p.size*p.size*4;if(g.length!==i+s*2+p.grid.reduce((h,c)=>h*c,24))throw Error("Invalid bake length");return{meta:p,lit:g.subarray(i,i+s),off:g.subarray(i+s,i+s*2),volume:g.subarray(i+s*2)}}catch(n){return console.warn("Retrying from original lightmaps.",n.message),ba(e)}}function Ci(e,t){const[n,d,g]=e.grid;if(t.length!==n*d*g*24)throw Error("Wrong probe count");const b=n*d*4,p=new Uint8Array(b),i=new Uint8Array(g*6),s=h=>h%6*g+Math.floor(h/6);for(let h=0;h<i.length;h++){if(i[h]||s(h)===h)continue;p.set(t.subarray(h*b,(h+1)*b));let c=h;for(;;){const m=s(c);if(i[c]=1,m===h)break;t.copyWithin(c*b,m*b,(m+1)*b),c=m}t.set(p,c*b)}return Vi(new xr(t,n,d*6,g))}function Z3({meta:e,lit:t,off:n,volume:d}){const{size:g}=e;if(t.length!==g*g*4||n.length!==t.length)throw Error("Wrong lightmap size");const b=p=>Vi(new Vo(p,g,g,Js,Ma));return{fcLightmapLit:b(t),fcLightmapShed:b(n),fcProbeVolume:Ci(e,d),fcProbeOrigin:{value:new fe(...e.origin)},fcProbeSize:{value:new fe(...e.grid)},fcProbeStep:{value:e.step}}}function K3(){let t=(d=>d.replace(/fc[A-Z]\w*/g,g=>"d"+g).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(_s)+_s.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const n={};for(const d of["","d"])for(const g of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])n[d+"fc"+g]={value:null};return{glsl:t,uniforms:n}}async function Ei(e=!1,t=()=>{}){const n=await Promise.all(["day","night"].map(async(b,p)=>{const i=p?"gi/night/":"gi/",s=await(e?ba(i):Y3(i,b)),h=Z3(s);return t(b),{path:i,meta:s.meta,uniforms:h}})),d={...n[0].uniforms,...Object.fromEntries(Object.entries(n[1].uniforms).map(([b,p])=>["d"+b,p]))};async function g(b){const p=n[b],i=p.meta;if(e||i.step<=.625)return;const s=await(await No(p.path+"bake.json","low")).json();if(Ba(s),s.step>=i.step||s.origin.join()!==i.origin.join()||s.grid.some((u,o)=>(u-1)*s.step!==(i.grid[o]-1)*i.step))return;const h=await(await No(p.path+"sh.bin","low")).arrayBuffer(),c=Ci(s,new Uint8Array(h));return{prefix:b?"d":"",t:c.value,meta:s}}return{uniforms:d,meta:n[0].meta,refine:g}}function xa(e,t,n){const d=new ei(e,t,t,n);return d.wrapS=d.wrapT=Sa,d.magFilter=Bo,d.minFilter=Aa,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,{value:d}}function Q3(e,t,n,d,g,b,p,i){const s=d-1,h=d*4,c=g*d/(510*b);let m=p*h;for(let u=p;u<i;u++){const o=u*h,k=(u-1&s)*h,w=(u+1&s)*h;for(let f=0;f<d;f++){const a=f*4+1,l=o+a,v=e[l];t[m++]=2*e[l-1]-v,t[m++]=2*e[l+1]-v,t[m++]=v;const r=(e[o+(f-1&s)*4+1]-e[o+(f+1&s)*4+1])*c,x=(e[k+a]-e[w+a])*c,y=127.5/Math.sqrt(1+r*r+x*x);n[m]=128+r*y,t[m++]=Math.trunc(128+x*y)}}}async function Ui(e){if(typeof createImageBitmap!="function")return e;const t=await fetch(e);if(!t.ok)throw Error("Unable to load "+e);return t.blob()}async function Oi(e){if(typeof e!="string")return createImageBitmap(e);const t=new Image;return t.src=e,await t.decode(),t}function Hi(e){e.close?e.close():e.removeAttribute("src")}async function ya(e=()=>{}){const t=document.createElement("canvas");try{const g=["alb","nrm","arh"],b=await Promise.all(g.map(h=>Ui("./fast/"+h+".webp"))),p=new Uint8Array(13*512*512*4),i=new Uint8Array(p.length);t.width=t.height=512;const s=t.getContext("2d",{willReadFrequently:!0});for(const[h,c]of g.entries()){const m=await Oi(b[h]);try{if(m.width!==2048||m.height!==2048)throw Error("Material sheet size");for(let u=0;u<13;u++){s.drawImage(m,u%4*512,(u>>2)*512,512,512,0,0,512,512);const o=s.getImageData(0,0,512,512).data,k=u*512*512*4;if(h===1)for(let w=0;w<o.length;w+=4)p[k+w+3]=o[w],i[k+w+3]=o[w+1];else J3(h===0?p:i,o,k)}}finally{Hi(m)}e(c)}return{albedo:xa(p,512,13),packedMap:xa(i,512,13)}}catch(n){console.warn("Retrying with separate materials.",n.message);const d=await Va(512);for(const g of["alb","nrm","arh"])e(g);return d}finally{t.width=t.height=0}}function J3(e,t,n){for(let d=0;d<t.length;d+=4)e[n+d]=t[d],e[n+d+1]=t[d+1],e[n+d+2]=t[d+2]}const Ws=e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength);async function Va(e,t,n){const d=await(await fetch("./textures/sets.json")).json(),g=!!(t&&(n!=null&&n.copyTextureToTexture)),b=document.createElement("canvas");b.width=b.height=e;const p=b.getContext("2d",{willReadFrequently:!0});async function i(w){const f=await Oi(await Ui(w));try{if(e===2048&&(f.width!==e||f.height!==e))throw Error("Invalid Ultra resolution: "+w);return p.drawImage(f,0,0,e,e),p.getImageData(0,0,e,e).data}finally{Hi(f)}}const s=g?new Vo(null,e,e):null,h=new fe,c=d.length,m=e*e*4,u=()=>xa(g?null:new Uint8Array(m*c),e,c),o={packedMap:u(),albedo:u()};async function k(w,f,a){if(!g){w.image.data.set(f,a*m);return}await t(),s.image.data=Ws(f),w.generateMipmaps=a===c-1,n.copyTextureToTexture(s,w,null,h.set(0,0,a)),s.image.data=null}try{if(g)for(const{value:a}of Object.values(o))a.source.dataReady=!1,await t(a);const w=e===2048,f=w?new Uint8ClampedArray(m):null;for(const[a,[l,,,v,r]]of d.entries()){const x=(w?"./hi/":"./textures/")+l+"-",y=w?["alb","relief"]:["alb","arh","nrm"],M=await Promise.allSettled(y.map(F=>i(x+F+".webp"))),P=M.find(F=>F.status==="rejected");if(P)throw P.reason;const S=Ws(M[0].value),R=M[1].value;if(w){let F=performance.now();for(let z=0;z<e;z+=128)Q3(R,f,S,e,v,r,z,z+128),g&&performance.now()-F>5&&(await t(),F=performance.now())}else{const F=M[2].value;for(let z=0;z<m;z+=4)S[z+3]=F[z],R[z+3]=F[z+1]}await k(o.packedMap.value,w?f:R,a),await k(o.albedo.value,S,a)}if(t&&!g)for(const{value:a}of Object.values(o))await t(a);return o}catch(w){for(const{value:f}of Object.values(o))f.dispose();throw w}finally{s&&(s.image.data=null,s.dispose()),b.width=b.height=0}}const a1=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
uniform mat4 lightMatrix;
uniform vec3 sun, sunlight, eye, front;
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
`,$s=`const float INV_PI=.318309886;
// Unpolarised Fresnel at the air / water boundary, n = 1.333.
const float WATER_F0=.02037;
float grazing(float c){float k=clamp(1.-c,0.,1.);return k*k*k*k*k;}
float waterFresnel(float c){return mix(WATER_F0,1.,grazing(c));}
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
vec3 brdf(vec3 N,vec3 L,vec3 V,vec3 base,float metal,float rough,float film){
 float nl=dot(N,L),nv=dot(N,V);
 if(nl<=0.||nv<=0.)return vec3(0.);
 vec3 H=normalize(L+V);
 float nh=clamp(dot(N,H),0.,1.),lh=max(0.,dot(L,H));
 float a=max(.0064,rough*rough);
 // A dielectric of index 1.5 reflects less at its boundary with water
 // than with air. Conductors keep their coloured normal reflectance.
 float dielectric=mix(.04,.0035,film);
 vec3 F=mix(mix(vec3(dielectric),base,metal),vec3(1.),grazing(lh));
 vec3 lit=base*(1.-metal)*(1.-F)*INV_PI+ggxSmith(nl,nv,nh,a*a)*F;
 if(film<=0.)return nl*lit;
 float coatF=waterFresnel(lh)*film;
 float transmission=(1.-film*waterFresnel(nl))*(1.-film*waterFresnel(nv));
 // The substrate remains rough underneath the film. A thin discontinuous
 // film copies its relief while standing water has a separate smooth lobe.
 float top=mix(min(.34,rough),.108,film);
 float topA=top*top;
 return nl*(transmission*lit+coatF*ggxSmith(nl,nv,nh,topA*topA));
}
`,Xs=`in vec4 tint,params;
out vec4 pigments,props; out vec3 wp,wn;
uniform float cupSwing,rotor;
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
   if(params.x==-4.&&params.w==-1.){
     // H-3 water-cooled racks share the grid fan's integrated inertia.
     // Keep ten blade passes below 12 Hz at full power for 24 fps views.
     float side=sign(position.z);
     vec2 spindle=vec2(9.185,side*3.96+.154);
     float angle=rotor*(.535+.015*side);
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
`,Ys=`in vec4 pigments,props; in vec3 wp,wn;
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
vec2 displaced(vec2 uv,vec2 dx,vec2 dy,float id,vec2 travel){
 // Height is a scalar field. Select its mip once from the undisplaced
 // footprint and avoid anisotropic filtering at every ray step.
 float footprint=max(dot(dx,dx),dot(dy,dy));
 float lod=.5*log2(max(1.,footprint*pow(float(textureSize(packedMap,0).x),2.)));
 if(quality<1.5){
  float h=textureLod(packedMap,vec3(uv,id),lod).b;
  return uv+travel*(h-.5);
 }
 vec2 origin=uv+.5*travel;
 float last=1.-textureLod(packedMap,vec3(origin,id),lod).b;
 for(int j=1;j<=9;j++){
  float layer=float(j)/9.;
  float gap=1.-layer-textureLod(packedMap,vec3(origin-layer*travel,id),lod).b;
  if(gap<=0.||j==9){
   return origin-travel*(layer+gap/(max(.00001,last-gap)*9.));
  }
  last=gap;
 }
 return uv;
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
vec3 reflection(sampler2D source,mat4 projection,vec3 p,vec2 offset,float blur,vec3 fallback){
 vec4 h=projection*vec4(p,1.);
 if(h.w<=.001)return fallback;
 vec2 q=h.xy/h.w*.5+.5+offset;
 vec2 edge=min(q,1.-q);
 float coverage=smoothstep(0.,.032,min(edge.x,edge.y));
 vec3 s=textureLod(source,q,blur).rgb;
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
 float F=waterFresnel(nv);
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
  ref=reflection(mirror,reflectedView,point,vec2(0.),.15+rough*3.5+smoothstep(.04,.23,footprint),ref);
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
 // Reflections use a coarser render target and the original mapped normals.
 if(quality>.5&&cameraPosition.y>0.&&id<=6.&&props.x> -1.5&&distance2<25.&&dominant>.96&&viewCos>.13){
  float strength=(1.-smoothstep(4.,25.,distance2))*smoothstep(.96,.999,dominant)*smoothstep(.13,.48,viewCos);
  vec3 travel=(V-N*viewCos)*(relief[int(id)]*scale*strength/max(.32,viewCos));
  bool yz=nw.x>.96,xz=nw.y>.96;
  vec2 uv=yz?P.zy:xz?P.xz:P.xy;
  vec2 shift=yz?travel.zy:xz?travel.xz:travel.xy;
  vec2 delta=displaced(uv,yz?dx.zy:xz?dx.xz:dx.xy,yz?dy.zy:xz?dy.xz:dy.xy,id,shift)-uv;
  P+=yz?vec3(0.,delta.yx):xz?vec3(delta.x,0.,delta.y):vec3(delta,0.);
 }
 vec3 A=vec3(0.),orm=vec3(0.),grad=vec3(0.);
 vec2 slope;
 if(nw.x>.001){faceSample(P.zy,dx.zy,dy.zy,id,nw.x,A,orm,slope);grad.zy+=slope;}
 if(nw.y>.001){faceSample(P.xz,dx.xz,dy.xz,id,nw.y,A,orm,slope);grad.xz+=slope;}
 if(nw.z>.001){faceSample(P.xy,dx.xy,dy.xy,id,nw.z,A,orm,slope);grad.xy+=slope;}
 vec2 plane=vec2(wp.z*nw.x+wp.x*(nw.y+nw.z),wp.y*(1.-nw.y)+wp.z*nw.y);
 float noise=deposit(plane*1.871,footprint*1.871);
 // Lime, aggregate and rolled enamel have no courses. Crossfade a second
 // exposure varied in scale and handedness. Albedo, AO, height and normal
 // slope move together. Bricks, planks, tiles and cloth keep their grid.
 bool mineral=id<1.5;
 if(!device&&(mineral||id==12.||id==11.)&&quality>.5&&dominant>.91&&footprint<.058){
  bool yz=nw.x>.91,xz=nw.y>.91;
  vec2 uv=yz?P.zy:xz?P.xz:P.xy;
  vec2 gx=yz?dx.zy:xz?dx.xz:dx.xy;
  vec2 gy=yz?dy.zy:xz?dy.xz:dy.xy;
  vec2 pitch=vec2(-1.071,.957);
  vec3 alt=vec3(0.),aux=vec3(0.);
  faceSample(uv*pitch+vec2(.367,.523),gx*pitch,gy*pitch,id,1.,alt,aux,slope);
  slope*=pitch;
  vec3 d=yz?vec3(0.,slope.yx):xz?vec3(slope.x,0.,slope.y):vec3(slope,0.);
  float wash=noise2(plane*.423+vec2(.795,.13))+.23*(noise-.5);
  float a=(.073+.832*smoothstep(.245,.749,wash))*smoothstep(.91,.994,dominant)*(1.-smoothstep(.023,.058,footprint));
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
    vec2 seams=abs(fract(wp.xz*.33333)-.5)*3.;
    float edge=min(seams.x,seams.y);
    float joint=(1.-smoothstep(.002,.013+.45*footprint,edge))*(.5+.5*noise);
    joint*=1.-smoothstep(.012,.073,footprint);
    base*=1.-.79*joint;occlusion*=1.-.49*joint;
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
  base*=mix(vec3(.89,.886,.86),vec3(1.102,1.096,1.063),chalk);
  occlusion*=1.-pit*.475;
  abrasion+=.078-.125*chalk;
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
 float channel=0.,pool=0.;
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
  pool=ground*smoothstep(.505-aa,.505+aa,basin+(wet-.78)*.31)*smoothstep(.01,.82,wet);
 }
 if(deck>.8&&wet>.01){
  float basin=deposit(wp.xz*.59,footprint*.59)*.63+noise*.28+(1.-orm.b)*.09;
  pool=max(pool,deck*smoothstep(.46,.68,basin+.14*(wet-.6))*wet*.87);
 }
 float absorb=id==10.||id==11.||id==5.?0.:(id<1.5||id==3.?.61:id==6.?.38:id==12.?.075:.19);
 float dryL=dot(base,vec3(.2126,.7152,.0722));
 float pores=absorb*(1.-met)*clamp(.68+.39*rough+.14*dryL,.68,1.);
 float exposed=step(14.35,wp.x)*step(wp.x,19.75)*step(abs(wp.z),15.);
 float moisture=clamp(wet*(ground*(.24+.24*exposed)+streak*.32*(1.-nw.y))+.72*pool,0.,1.);
 moisture+=.27*deck*wet;
 float film=clamp(wet*(.125*ground+.36*deck+.24*exposed*nw.y+streak*.22*(1.-nw.y))+.88*pool,0.,1.);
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
 vec3 GI=wp.y>19.?skyBounce(N):districtGI(wp,N,foliage?vec2(-1.):props.xy,shed);
 float fresnelView=grazing(max(0.,dot(n,V)))*(1.-rough);
 vec3 indirectF=mix(mix(vec3(.04),base,met),vec3(1.),fresnelView);
 vec3 bounce=GI;
 if((device||met>.48||id==10.||id==2.||id==9.||id==12.)&&quality>.5&&rough<.65&&distance2<9.&&wp.y<19.){
  // Low-frequency reflection from the live night / load SH volumes.
  // Keep the sample on the same side of the housing as diffuse GI.
  vec3 R=reflect(-V,n);
  bounce=mix(GI,probeGI(wp+.035*N,R,shed),(1.-rough)*(1.-smoothstep(4.,9.,distance2)));
 }
 vec3 lo=GI*base*(1.-met)*(1.-indirectF)*occlusion+
             bounce*indirectF*(1.-.61*rough)*mix(occlusion,1.,.55);
 if(sunlight.r>0.&&vis>0.)lo+=sunlight*vis*brdf(n,sun,V,base,met,rough,film);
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
    lo+=Li*brdf(n,L,V,base,met,max(rough,.24),film);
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
   float lobe=rough;
   if(device)lobe=sqrt(sqrt(rough*rough*rough*rough+.0049/(d2+.06)));
   lo+=Li*brdf(n,normalize(delta),V,base,met,lobe,film);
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
   lo+=Li*brdf(n,L,V,base,met,max(.275,rough),film);
  }
 }
 if(lamp>.001){
  float beam=smoothstep(.824,.989,dot(front,-V));
  lo+=brdf(n,V,V,base,met,rough,film)*vec3(30.,34.,36.)*lamp*beam/(.28+dot(wp-eye,wp-eye));
 }
 if(ground>.1&&film>.001&&reflectOn>.5&&(mirrorY>=0.||bankOn>.5)){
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
  vec2 slopeFilm=r+clamp(grad.xz,vec2(-.4),vec2(.4))*.064*(1.-pool);
  vec3 coat=normalize(vec3(slopeFilm.x,1.,slopeFilm.y));
  // Use the eye that rendered this texture. At half/quarter cadence a
  // ray from today's eye reprojects incorrectly into yesterday's mirror.
  vec3 origin=bankOn>.5?bankEye:mirrorEye;
  vec3 hitPlane=vec3(wp.x,.009,wp.z);
  vec3 outgoing=reflect(normalize(hitPlane-origin),coat);
  float span=clamp(2.5/max(.17,outgoing.y),1.5,9.);
  vec3 samplePoint=hitPlane+outgoing*span;
  // Pools reflect at the roughness of the air–water boundary. Merely
  // damp grains retain a broad, pitted reflection instead.
  float airRough=.21+.27*rough+.23*rain+.34*smoothstep(.01,.06,footprint);
  float lod=mix(.73+rough*3.64,airRough,pool);
  vec3 ref;
  #ifdef TWO_LEVELS
  if(bankOn>.5)ref=reflection(bankMap,bankView,samplePoint,vec2(0.),max(0.,lod-1.),lo);
  else
  #endif
  ref=reflection(mirror,reflectedView,samplePoint,vec2(0.),lod,lo);
  float F=waterFresnel(dot(coat,V));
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
`,ef=`// One short secondary ray per visible point, using the main camera depth.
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
`,tf=`in vec2 vUv;out vec4 color;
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
     beam+=incoming*(1.-through)*sunny(sc+ds*u);
     incoming*=through;sc+=ds;
    }
   }
   scatter+=beam*solarScatter;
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
  vec3 radiance=lit*solarScatter+ambient;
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
`,nf=`// Powered glass, its spill and the image in standing water share one drive.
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
`,of=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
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
`,af=`in vec2 vUv;out vec4 color;
uniform sampler2D src,zBuffer,vol,meter,bloom;
uniform vec2 size,sunUV;uniform float fog,flare,t,ev,speed,shutterMix,ldr,focus,edge,roll,hdr;
uniform mat4 previous,clipInv;
uniform vec4 lensEye;
float rand(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 filmic(vec3 x){
 // Shoulder, linear segment and gentle toe. Reserve extended values on HDR.
 x=max(x,0.);
 // A gentle density curve below middle grey. Grade in scene linear so
 // reflected neon stays luminous and the wet toe retains colour separation.
 float Y=dot(x,vec3(.2126,.7152,.0722));
 float shade=1.-smoothstep(.018,.27,Y);
 x*=mix(vec3(1.034,1.015,.987),vec3(.755,.861,.96),shade);
 x=mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,1.-.088*shade);
 vec3 m=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
 // Compress broadband highlights before the film shoulder. This reserves
 // a little headroom around windows without greying coloured sign tubes.
 float broad=smoothstep(.48,2.1,min(x.r,min(x.g,x.b)));
 m*=1.-.055*broad;
 vec3 y=m+hdr*1.4*smoothstep(vec3(1.3),vec3(14.),x);
 // Channel-by-channel rolloff turns a bright green, violet or cobalt tube
 // white long before the shoulder. Gently restore its radiance ratios
 // only above reference white. Keep neutral lights and the toe untouched.
 float peak=max(x.r,max(x.g,x.b));
 float purity=1.-min(x.r,min(x.g,x.b))/max(.001,peak);
 float blend=smoothstep(.79,.987,purity)*smoothstep(.86,3.1,peak);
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
 if(quality>.5){
  vec2 h=vec2(pixel.x,0.),v=vec2(0.,pixel.y);
  vec3 ring=(texture(src,uv-h).rgb+texture(src,uv+h).rgb+
             texture(src,uv-v).rgb+texture(src,uv+v).rgb)*.25;
  float still=1.-smoothstep(.25,2.,length(move*size)+defocus*size.y);
  vec3 correction=clamp((x-ring)*.62,-.175*x,.225*x);
  x+=correction*still/(1.+max(x.r,max(x.g,x.b))*.55);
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
 x=mix(x,vec3(dot(x,vec3(.2126,.7152,.0722))),.42*airFade);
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
 x+=vec3(.00076,.0014,.00265);
 vec3 col=filmic(x);
 col=pow(max(col,vec3(0.)),vec3(1./2.2));
 col+=(rand(gl_FragCoord.xy+fract(t)*263.)-.5)*.016*edge;
 col*=1.-0.56*edge*smoothstep(1.1,1.67,pow(abs(p.x),13.)+pow(abs(p.y),13.));
 color=vec4(col/mix(1.,1.52,hdr),1.);
}
`,me=e=>({value:e}),Jt=(...e)=>new fe(...e),eo=(e=1,t=1,n=!1,d=!1)=>new w1(e,t,{depthBuffer:n,depthTexture:n?new ka(e,t,sa):null,type:Mr,generateMipmaps:d,minFilter:d?Aa:Bo}),sf="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",e0=(e,t,n=sf,d={})=>new kt({glslVersion:En,vertexShader:n,fragmentShader:t,uniforms:e,depthWrite:!1,depthTest:!1,...d});function rf(e,t){return Promise.all([Ei(e.capture,t),e.capture?Va([512,1024,2048][e.tier]):ya(t)]).catch(n=>({error:n}))}async function vf(e,t,n,d=rf(n),g=()=>{},b=async()=>{}){m2();const p=new Pr({canvas:e,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!p.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const i=new ss(64,1,.039,155),s=new zo,h=new zo,c=new aa(-1,1,1,-1,0,1),m=new aa(-22.7,22.7,17.025,-17.025,.1,83),u={format:kr,type:wr};function o(){if(n.capture)return!1;const se=p.getContext(),he=new w1(4,4,{...u,depthBuffer:!1});try{return p.setRenderTarget(he),se.checkFramebufferStatus(se.FRAMEBUFFER)===se.FRAMEBUFFER_COMPLETE}finally{p.setRenderTarget(null),he.dispose()}}const k=o();function w(se,he){const ge=eo(1,1,se,he);return k&&Object.assign(ge.texture,u),ge}const f=w(!0,!0),a=new _e;let l=0;const v=w(!0,!1),r=w(!0,!0),x=new w1(1,1,{format:ti,type:Ma,depthTexture:new ka(1,1,sa)}),y=eo(),M=w(!1,!0),P=eo(64,64,!1,!0);let S=eo(),R=eo(),F=new _e,z=!0,A=0,q=!0;const H=K3(),E={albedo:me(null),packedMap:me(null)};let T=Jt(...Ki).normalize(),N=new _e,C=new _e,G=new _e;const $=new Float32Array(16),I={fair:me(Jt()),figureScale:me(1),exportBus:me(1),contacts:me($),roadLight:me(null),feed:me(new ao(1,1)),cupSwing:me(0),...H.uniforms,...E,rain:me(0),shower:me(0),rotor:me(0),night:me(0),supply:me(1),time:me(0),shed:me(0),heat:me(0),wet:me(.78),flicker:me(1),quality:me(n.tier),lamp:me(0),fog:me(1),eye:me(i.position),front:me(Jt()),sun:me(T),sunlight:me(Jt(10.6,7.27,4.02)),shadow:me(x.depthTexture),lightMatrix:me(N),lampBounds:me(null),practical:me([]),power:me([]),lights:me(0),splash:me(0),cloud:me(0),mirrorEye:me(Jt()),bankEye:me(Jt()),mirrorY:me(.009),lensEye:me(new o0),mirror:me(null),reflectOn:me(0),reflectedView:me(G),bankMap:me(null),bankView:me(a),bankOn:me(0),worldClip:me(new _e),contactWeight:me(0),clipInv:me(C),size:me(new ao),zBuffer:me(v.depthTexture),src:me(v.texture),vol:me(y.texture),meter:me(null),bloom:me(M.texture),ev:me(0),previous:me(F),t:me(0),speed:me(0),shutterMix:me(0),focus:me(6),edge:me(1),roll:me(0),hdr:me(0),flare:me(0),sunUV:me(new ao)},V=S2();let Y=null,_=null;Object.assign(I,{pathWeight:me(0),lightField:me(null),rayRows:me(V.data)});const X=y2(I);function K(){return Y??(Y=z2().then(se=>{se&&(_=se.keys,I.lightField.value=bn(se.texture))}))}const j=E2(p.capabilities.maxFragmentUniforms),U=a1+fc+`
`+(j?"#define NEON_STRIPS "+j+`
`:"")+nf+`
`,W=p.capabilities.maxFragmentUniforms>=288,Q=O2+`
`+(W?`#define TWO_LEVELS
`:"")+U+H.glsl+`
`+j2+`
`;Object.assign(I,{signCount:me(0),signCenter:me(null),signPanel:me(null),signPower:me(null)}),I.inspection=me(Array.from({length:5},()=>new fe));const ne=e0(I,Q+$s+y1+P1+Ys,Xs,{depthWrite:!0,depthTest:!0,side:F0}),D=e0(I,`#define SHARD
`+Q+$s+y1+P1+Ys,Xs,{transparent:!0,side:F0,depthTest:!0,forceSinglePass:!0}),L=new Ve(new Nt(128,32,16),e0(I,a1+A2,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:zr,depthTest:!0}));L.renderOrder=4,s.add(L);let O=194;const B=()=>(O=Math.imul(1664525,O)+1013904223>>>0)/4294967296,ee=new Mt,ie=[];for(let se=0;se<5900;se++)ie.push(B()*21-7.8,B()*8,B()*29-14.5);ee.setAttribute("position",new Ke(ie,3));const te=new oi(ee,e0(I,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",a1.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:Lo}));s.add(te);const J=e0({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:F0,colorWrite:!1}),Z=e0(I,Q+ef+`
`+tf),ae=new Ve(new dn(2,2),Z);ae.frustumCulled=!1,h.add(ae);function ce(se,he){ae.material=se,p.setRenderTarget(he),p.render(h,c)}const le=e0({src:I.src},of),oe=e0({src:I.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),de=e0({avg:me(P.texture),old:me(null),dt:me(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),ve=eo(1,1,!1,!0);I.softScene=me(null);const ye=e0(I,Ms+`
  in vec2 vUv;uniform sampler2D src,zBuffer;uniform vec4 lensEye;
  uniform mat4 clipInv;out vec4 color;
  void main(){
   color=isolateFar(src,zBuffer,vUv,vec2(clipInv[3].w-clipInv[2].w,2.*clipInv[2].w),lensEye);
  }`),Ce=e0(I,a1+Ms+af),Me=new ss,Pe=new is(Jt(0,1,0),-.009),Ie=I.size.value,qe=new zo;for(const se of[ne,D,Z,le,oe,de,J])qe.add(new Ve(ae.geometry,se));const lt=new zo;lt.add(new Ve(ae.geometry,Ce)),p.setRenderTarget(v);const Ee=p.compileAsync(qe,c);p.setRenderTarget(null);const f0=p.compileAsync(lt,c),Ye=typeof t=="function"?await t():t,vt=V2(Ye.events);I.roadLight.value=vt.data;const Vt=I2(s,I),gn=rc(s,I,Ye.events),p0=bc(Ye),Zt=U2(Ye.labels,j);I.signCenter.value=Zt.centers,I.signPanel.value=Zt.panels,I.signPower.value=Zt.watts,I.practical.value=p0.positions,I.power.value=p0.power;const Hn=new Vo(p0.cells,128,128,yr,sa);Hn.needsUpdate=!0,I.lightTiles=me(Hn);let co=p0.revision;I.lampBounds.value=p0.bounds,I.lights.value=Ye.lights.length;const Gn=_c(s,ne),x0=Xc(s,ne),Eo=Jc(s,ne),_n=b2(s,ne),Ca=Yc(s,ne);function Q0(se){for(const he of[se.index,...Object.values(se.attributes)])he==null||he.onUpload(function(){this.array=null})}function bn(se){var he;return!n.capture&&((he=se==null?void 0:se.image)!=null&&he.data)&&(se.onUpdate=ge=>{ge.image.data=null}),se}const J0=[];for(let[se,he]of Ye.draws??Z0(Ye)){Ye.draws&&Q0(he);let ge=new Ve(he,se==="glass"?D:ne);ge.name=se,ge.frustumCulled=!!Ye.draws,ge.renderOrder=se==="glass"?2:se==="out"?1:0,s.add(ge),J0.push(ge)}const Wn=[["H-3 · Lantern gallery",J2,29],["H-3 · Cantilever",tc,32],["H-3 · Compute loft",Z2,29],["Hẻm 12 · Shop fittings",cc,16],["05 · Rack hardware",vc,10],["Hẻm OS · Desktop",lc,8]].map(([se,he,ge])=>{const je=he();Ye.draws&&Q0(je);const Te=new Ve(je,ne);return Te.name=se,Te.matrixAutoUpdate=!1,s.add(Te),{mesh:Te,build:he,range:ge}});Ye.parts.length=0,g("mesh"),await b();const L1=Sc(Sr,s,!1,I.time,I.sun,I.sunlight),$n=Cc(s,I,e0,B,U);let Lt,Ct=null;const xn=new Dt;async function Uo(se){let he=performance.now();Ct=new Dt,s.add(Ct),Ct.add(xn),Lt=Pc(se,n);for(let[ge,je,Te,Le,et=0,yt=0,V0=0]of Ye.labels){performance.now()-he>25&&(await b(),he=performance.now());const C0=gi(ge)?-1:ge.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(ge)?2.2:0,sn=/^(?:club-screen|run-\d|fab-(laser|mill|print|repair|matter)|owner-screen-|house-screen-|works-screen-|wing-screen|dock-screen-|wreck-screen-)/.test(ge),ut=e0({...I,screen:me(sn),luminous:me(ge.startsWith("metro-")?1.8:ge.startsWith("river-shop")?.48:C0),print:me(null)},Q+pc+`uniform bool screen;uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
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
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let bt=new Ve(new dn(Te,Le),ut);bt.position.set(...je),bt.rotation.set(V0,et,yt),bt.renderOrder=1,(je[1]+Le*.5<7?xn:Ct).add(bt),Lt.bind(bt,ge,je[1]>3.2)}g("print"),await lo()}let Oo;function lo(){return Oo??(Oo=fo())}async function fo(){const se=await d;if(d=null,se.error)throw se.error;const[he,ge]=se;en(he,ge),n.capture&&n.tier>0&&await K(),await Xe,g("gpu"),await b()}function en(se,he){for(const[ge,je]of Object.entries({...se.uniforms,...he}))I[ge].value=bn(je.value);H.refine=se.refine,H.meta=se.meta}let u0=0,Kt=n.capture?n.tier:0,Gt=!1,tn=0,nn=!1;const R0=new Set;function Ho(se){if(n.capture||!H.refine||R0.has(se))return;R0.add(se);const he=gt;H.refine(se).then(ge=>{if(!ge||he!==gt)return;const{prefix:je,t:Te,meta:Le}=ge,et=I[je+"fcProbeVolume"];et.value.dispose(),et.value=bn(Te),I[je+"fcProbeSize"].value.set(...Le.grid),I[je+"fcProbeStep"].value=Le.step}).catch(ge=>{console.warn("Using compact lighting.",ge.message)})}function F1(){n.capture||!n.body||(n.tier&&Ho(n.night>=.5?1:0),Kt!==n.tier&&!nn&&_t(n.tier).catch(se=>{se.name!=="AbortError"&&(console.warn("Keeping current materials.",se.message),n.tier=Kt,D0())}))}async function _t(se,he=!1){const ge=++u0;nn=!0;try{await Go(se,ge,gt,he)}finally{ge===u0&&(nn=!1)}}async function Go(se,he,ge,je){if(Oe)throw Error("Restoring graphics");if(se===Kt){!je&&n.tier!==se&&(n.tier=se,D0());return}const Te=()=>{if(ge!==gt||he!==u0)throw new DOMException("Detail selection changed","AbortError")},Le=async yt=>{Te(),yt&&p.initTexture(bn(yt)),await b(),Te()},et=se===0?await ya():await Va([512,1024,2048][se],Le,p);if(ge!==gt||he!==u0){Object.values(et).forEach(yt=>yt.value.dispose());return}for(const yt of Object.keys(et))I[yt].value.dispose(),I[yt].value=bn(et[yt].value);Kt=se,!je&&n.tier!==se&&(n.tier=se,D0())}const yn=gc(),_o=a2();let N0=1,wn=!1,kn=null;function D0(se=!1){se!==!0&&(yn.reset(),N0=1);const he=Math.max(1,e.clientWidth),ge=Math.max(1,e.clientHeight),[je,Te]=t2(he,ge,devicePixelRatio,n.tier,N0,n.capture,n.adaptive);Ie.set(je,Te),i.aspect=he/ge,i.fov=Y0.radToDeg(2*Math.atan(1.196/Math.max(1.12,i.aspect))),i.updateProjectionMatrix(),(e.width!==je||e.height!==Te)&&p.setSize(je,Te,!1),v.setSize(je,Te);const Le=n.adaptive&&!n.capture?N0:1;I.figureScale.value=Le;const et=[.33,.485,Le<.8?.51:Le<1?.62:.705][n.tier],yt=n.capture?et:[.32,.43,.54][n.tier];r.setSize(Math.ceil(je*et),Math.ceil(Te*et)),y.setSize(Math.ceil(je*yt),Math.ceil(Te*yt)),M.setSize(Math.ceil(je/3),Math.ceil(Te/3));const V0=Bc(je,Te,n.tier);f.setSize(Math.max(1,Math.floor(je*V0)),Math.max(1,Math.floor(Te*V0))),I.bankMap.value=null,I.bankOn.value=0;const C0=n.capture?4096:[2048,3072,4096][n.tier];x.setSize(C0,C0*.75),se?I.reflectOn.value=0:(q=!0,z=!0)}const Wo=yl(s,ne);Wc(s,I);const on=W3(s,I,Q,!!Ye.draws&&!n.capture,Ye.occluders),Mn=s.getObjectByName("Shift workers"),$o=rl(Mn,ne),ue=W2(s,ne,I),we=X2(s,I),We=B2(Mn,ne);function Qt(){_n.beforeDepth(),Mn.visible=$n.group.visible=!1;const se=kn?Jt(kn.x,6,li-18):wn?Jt(-45,6,36):Jt(7,4,0);m.position.copy(se).addScaledVector(T,40),m.lookAt(se),m.updateMatrixWorld(),N.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),gn.visible=te.visible=L.visible=!1,Ct&&(Ct.visible=!1),Vt.visible=!1;for(const{mesh:he}of Wn)he.visible=!0;s.overrideMaterial=J,J0.forEach(he=>{he.visible=he.name!=="glass",he.geometry.setDrawRange(0,1/0)}),p.setRenderTarget(x),p.render(s,m),s.overrideMaterial=null,J0.forEach(he=>he.visible=!0),gn.visible=te.visible=L.visible=!0,Ct&&(Ct.visible=!0),q=!1,$n.group.visible=!0}const it=new rs,Ft=new rs,xt=I.worldClip.value,y0=Jt(),ft=Ye.draws?Qi(Ye.occluders):null;function B0(se,he,ge=G,je=I.mirrorY.value,Te=r.height){var C0,sn;const Le=he?Ft.setFromProjectionMatrix(ge):it;Vt.visible=Vt.geometry.boundingBox.distanceToPoint(i.position)<9,ft==null||ft.prepare(se.position,Le,he?je:null),Lt==null||Lt.face(se,he?Te:v.height,ft);for(const{mesh:ut,range:bt}of Wn){const E0=ut.geometry.boundingBox;ut.visible=Le.intersectsBox(E0)&&E0.distanceToPoint(i.position)<bt*(n.tier===0?.65:1)}const et=i.position,yt=et.x<-8.3||et.z<-19.5||et.z>22||et.x>31;gn.visible=je<0||et.x<92&&(yt||et.y>4.52),xn.visible=se.position.y<15||I.front.value.y<-.54||!((sn=(C0=n.body)==null?void 0:C0.bike)!=null&&sn.sky);const V0=Math.max(720,v.height/N0)*.5*se.projectionMatrix.elements[5];for(const ut of J0){const bt=ut.geometry.boundingBox;if(ut.visible=!(he&&(ut.name==="glass"||ut.name==="detail"&&je>=0))&&!(ut.name==="detail"&&bt&&se.position.y>16&&bt.max.y<5)&&(!Ye.draws||!bt||(bt.max.x>-30||se.position.x<-17||bt.min.z<26||se.position.y>7)&&Le.intersectsBox(bt)),ut.visible&&bt&&(ft!=null&&ft.hides(bt))&&(ut.visible=!1),ut.visible&&ut.geometry.userData.ends){const E0=er(ut.geometry.userData.ends,bt.distanceToPoint(se.position),V0);ut.geometry.setDrawRange(0,E0),E0||(ut.visible=!1)}}}const pt=Jt(),$e=Jt(),Qe=new is,He=new o0,an=new o0;function St(se,he,ge){(he===f?I.bankEye:I.mirrorEye).value.copy(i.position),Pe.constant=-se,Me.copy(i),Me.position.y=-2*Pe.constant-i.position.y,i.getWorldDirection(pt),pt.y*=-1,Me.up.set(0,1,0).applyQuaternion(i.quaternion),Me.up.y*=-1,Me.lookAt($e.copy(Me.position).add(pt)),Me.updateMatrixWorld();const Te=Qe.copy(Pe).applyMatrix4(Me.matrixWorldInverse);He.set(Te.normal.x,Te.normal.y,Te.normal.z,Te.constant);const Le=Me.projectionMatrix.elements;an.set((Math.sign(He.x)+Le[8])/Le[0],(Math.sign(He.y)+Le[9])/Le[5],-1,(1+Le[10])/Le[14]),He.multiplyScalar(2/He.dot(an)),Le[2]=He.x,Le[6]=He.y,Le[10]=He.z+1,Le[14]=He.w,Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),ge.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),I.eye.value=Me.position,Me.getWorldDirection(I.front.value),B0(Me,!0,ge,se,he.height),p.setRenderTarget(he),p.render(s,Me)}let gt=0,Oe=!1;Ye.draws&&(e.addEventListener("webglcontextlost",se=>{se.preventDefault(),gt++,Oe=!0,u0++,nn=!1,clearTimeout(tn)}),e.addEventListener("webglcontextrestored",async()=>{const se=gt;try{const[he,ge,je]=await Promise.all([Ji(b,203909,!0),Ei(!1),ya()]);if(se!==gt)return;he.draws.forEach(([,Te],Le)=>{Q0(Te),J0[Le].geometry=Te});for(const Te of Wn){const Le=Te.build();Q0(Le),Te.mesh.geometry=Le}on.restore(),X.release(),I.lightField.value=null,_=Y=null,Ye.draws=he.draws,en(ge,je),Kt=u0=0,R0.clear(),z=q=!0,Oe=!1}catch(he){if(se!==gt)return;console.error("Graphics recovery failed",he);const ge=document.getElementById("fail");ge&&(ge.hidden=!1,ge.textContent="Graphics unavailable. Reload to reconnect.")}}));function Ne(){if(!Oe){Gt=!0,u0++,nn=!1,clearTimeout(tn),Kt>0&&(tn=setTimeout(()=>{Gt&&!Oe&&_t(0,!0).catch(se=>{se.name!=="AbortError"&&console.warn("Could not park materials.",se.message)})},3e3)),X.release(),l=0,I.bankMap.value=null,I.bankOn.value=0,I.mirror.value=null,I.reflectOn.value=0,Lt==null||Lt.trim(!0);for(const se of[v,r,f,x,y,M,P,S,R,ve])se.dispose();z=q=!0}}function At(se,he,ge){var Ga,_a,Wa,$a,Xa,Ya,Za,Ka,Qa,Ja,es,ts,ns,os;if(Oe)return;Gt&&(Gt=!1,clearTimeout(tn),u0++,nn=!1),A>=3&&F1();const je=yn.step(n.pacingDt??he,!n.capture&&!!n.adaptive);je!==N0&&(N0=je,D0(!0));const Te=i.position.z>180&&!n.metro?fi(i.position):null;Te!==kn&&(kn=Te,q=!0);const Le=i.position.x<(wn?-22:-24)&&i.position.z>23&&i.position.z<180;Le!==wn&&(wn=Le,q=!0);const et=I.feed.value,yt=z?1:1-Math.exp(-he*9);I.exportBus.value+=((((Ga=ge.served)==null?void 0:Ga.D)===!1?0:1)-I.exportBus.value)*yt,et.x+=((((_a=ge.served)==null?void 0:_a.B)===!1?.035:1)-et.x)*yt,et.y+=((((Wa=ge.served)==null?void 0:Wa.C)===!1?.025:1)-et.y)*yt,p0.update(i.position,ge,he,z,n.night??0),p0.revision!==co&&(Hn.needsUpdate=!0,co=p0.revision);const V0=n.rays!==!1&&n.tier>0;V0?(Y||K(),_&&X.update(p,V.update(p0,($a=n.body)==null?void 0:$a.doors,_))):X.release();const C0=V0&&_;I.pathWeight.value=C0?z||n.capture?1:Math.min(1,I.pathWeight.value+he*3.6):0,I.contactWeight.value=n.contact===!1?0:I.pathWeight.value,vt.update((Xa=n.body)==null?void 0:Xa.bike),I.signCount.value=Ct?Zt.update(i.position,n.tier):0,Wo(i.position),i.updateMatrixWorld(),i.getWorldDirection(I.front.value),C.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),z&&F.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),I.night.value=n.night??0,I.supply.value=n.supply??1,Lt==null||Lt.begin(A,se,{state:ge,copies:n.copies,licensed:n.licensed,posted:n.posted,bookings:n.bookings,cargo:n.cargo,lease:n.lease,exportMW:n.exportMW,arrayMW:n.arrayMW,punk:n.punk,net:n.net,rack:I.supply.value,night:I.night.value,fab:n.fab||{},supply:I.supply.value},p,i),I.cloud.value=n.cloud||0,I.rain.value=n.rain||0,I.shower.value=+!!n.shower,$n.update(),I.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-I.night.value)*(1-.83*(n.cloud||0))),I.rotor.value=_o.step(I.supply.value,he),I.shutterMix.value=z?0:n2(he),I.time.value=I.t.value=se,I.heat.value=Math.max(0,(ge.temp-90)/60),I.shed.value+=((n.dark??ge.dark)-I.shed.value)*(z?1:1-Math.exp(-he*2.4)),I.flicker.value=.981+.017*Math.sin(47*se)-.25*Math.pow(.5+.5*Math.sin(16.32*se),23)*I.shed.value,I.lamp.value=n.lamp&&!i.userData.monitor?1:0,I.contacts.value=((Za=(Ya=n.body)==null?void 0:Ya.ripples)==null?void 0:Za.data)??$,I.wet.value=n.film??Math.min(1,n.wet*(1-.985*(n.summer||0))+I.rain.value),I.ev.value=n.ev+(i.userData.monitorEV||0)+.17*(n.summer||0),I.fog.value=n.fog+.71*I.rain.value,I.quality.value=n.tier,I.speed.value=n.motion??.5,I.focus.value=n.focus||6,I.edge.value=n.lens?1:0,I.splash.value=Math.max(0,1-Math.abs(se%23-8)*.5);const sn=n.sunset||0;Math.abs(T.y-(.41-sn*.115)/Math.hypot(.84,.41-sn*.115,.32))>.0018&&(T.set(-.84,.41-sn*.115,-.32).normalize(),q=!0),x0(se),Eo(se,n),Ca(n.metro,i.position),Gn((Ka=n.body)==null?void 0:Ka.doors)&&(q=!0),L1(i),ue.visible=!1,q&&Qt(),Mn.visible=!0;const ut=i.position,bt=ut.x>-18&&ut.x<19&&Math.abs(ut.z)<20&&ut.y<11,E0=bt&&n.friday;I.fair.value.set(E0?1-.62*I.shed.value:0,n.fairBeat??se*128/60,n.reducedMotion?1:0),ue.refresh(E0),we(bt),_n(se,he,n,i.position),it.setFromProjectionMatrix(xt.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),$o(n.body,se,i,it.planes);const po=Fc(i,it),uo=po??.009;I.mirrorY.value!==uo&&(I.mirrorY.value=uo,I.bankMap.value=null,I.reflectOn.value=0);const Ea=o2(i)&&I.wet.value>.015&&i.position.y>uo&&i.position.y<5.6&&!(i.position.z>15&&i.position.y>3.2),Ua=n.reflect&&(po!==null||Ea),Gi=po===null?wi(n.tier):n.tier===0&&!n.capture?2:1,q1=W&&n.reflect&&Ea&&i.position.y>.009&&I.wet.value>.12&&Dc(it,po)&&!(n.capture&&n.bank===!1);q1||(I.bankMap.value=null,l>0&&(l=n.reflect?l-1:0,l||f.dispose()));const Yo=q1&&(z||!I.bankMap.value||A%[6,3,2][n.tier]===0),Oa=Ua&&(z||!I.reflectOn.value||Yo||A%Gi===0);on(n.body??null,!!n.third||!!i.userData.monitor,se,I.night.value,n.capture?null:it.planes,Oa?uo:null),We((Qa=n.body)==null?void 0:Qa.daily);const Ha=y0.copy(i.position).addScaledVector(T,50).project(i);if(I.sunUV.value.set(.5+.5*Ha.x,.5+.5*Ha.y),I.flare.value=i.position.x<7.8&&I.front.value.dot(T)>.48?.087*I.sunlight.value.x/10.6:0,!n.reflect&&I.mirror.value&&(I.mirror.value=null,I.reflectOn.value=0,r.dispose()),Oa){on.beforeMirror(i.position,((Ja=n.body)==null?void 0:Ja.talking)>0?n.body.talking:null,po===null);const Yi=I.bankMap.value;I.mirror.value=I.bankMap.value=null,I.reflectOn.value=0,te.visible=!1;try{St(uo,r,G),Yo&&St(.009,f,a)}finally{I.eye.value=i.position,i.getWorldDirection(I.front.value),te.visible=!0,on.afterMirror()}I.mirror.value=r.texture,I.bankMap.value=Yo?f.texture:Yi,Yo&&(l=90),I.reflectOn.value=1}else Ua||(I.reflectOn.value=0);I.bankOn.value=+q1;const _i=n.portrait!==!1&&(!!n.body||!!n.portrait)&&!((es=n.body)!=null&&es.bike)&&!((ts=n.body)!=null&&ts.daily)&&!i.userData.monitor,Wi=n.capture&&n.portraitActor&&!n.body?{talking:n.portraitActor}:n.body,$i=on.eyeFocus(i,Wi,he,z,_i),Zo=n.portrait!==!1&&!i.userData.monitor&&((os=(ns=n.body)==null?void 0:ns.daily)==null?void 0:os.lensInfo)||$i,Xi=n.capture&&!n.body&&n.fStop?Math.max(1,n.fStop):1.45;I.lensEye.value.set(Zo.metres,Zo.halfSpan,Uc(i.projectionMatrix.elements[5],Zo.metres,Xi)*v.height*Zo.strength,Math.min(15,v.height*.018)),B0(i,!1),p.setRenderTarget(v),p.render(s,i),ce(Z,y),ce(le,M),ce(oe,P),de.uniforms.old.value=S.texture,de.uniforms.dt.value=z?12:he,ce(de,R),I.meter.value=R.texture,[R,S]=[S,R],I.lensEye.value.z>.01?(ve.setSize(Math.ceil(v.width/2),Math.ceil(v.height/2)),I.softScene.value=null,ce(ye,ve),I.softScene.value=ve.texture):I.softScene.value=null,ce(Ce,null),Lt==null||Lt.trim(),F.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),z=!1,A++}D0(),p.setRenderTarget(v);const Xo=p.compileAsync(s,i);p.setRenderTarget(null);const Xe=Promise.all([Xo,Ee,f0]);return n.capture&&await lo(),await b(),{cam:i,renderer:p,render:At,resize:D0,quality:_t,park:Ne,get gi(){return H.meta},addDecals:Uo,uniforms:I,resetMeter(){z=!0},triangles:J0.reduce((se,he)=>se+he.geometry.index.count/3,0)+Wn.reduce((se,{mesh:he})=>se+he.geometry.attributes.position.count/3,0)}}export{vf as engine,rf as preload};
