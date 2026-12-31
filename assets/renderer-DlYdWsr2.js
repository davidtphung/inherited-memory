import{b as J0,m as Bo,r as R0,a as Ji,c as ss,S as er,w as tr,g as nr,p as or}from"./build-DJd-mXbY.js";import{t as Ks,i as x1,l as y1,b as mo,q as w1,a as ar,p as sr,c as ir,f as Qs,s as Js,d as rr,e as cr}from"./club--lAT8rYt.js";import{t as Ve,r as kt,s as Je,cC as ka,g as no,bD as Mt,d0 as hn,V as fe,q as wt,cL as Q0,d5 as B0,bK as sa,cy as ao,cx as y0,cp as jt,n as Ma,as as lr,af as fr,a7 as Vo,b as k1,U as za,aH as pr,cX as Po,bk as ur,bP as Un,cm as Co,i as ei,aC as dr,bx as ti,aF as ni,aa as hr,ca as mn,d9 as On,d1 as qt,cl as at,aw as un,C as st,ce as N0,d7 as fn,cU as Ht,a as Qt,ct as Rt,M as $e,ak as oi,cA as dn,cd as Eo,ao as it,D as D0,S as Pa,bt as Fo,cH as Sa,cP as ai,cr as mr,cZ as vr,cY as N1,cO as gr,cz as L1,bF as Ot,cf as br,bL as xr,cs as si,cu as yr,a5 as Aa,cM as ii,L as ja,d4 as ri,cn as wr,b$ as kr,P as is,m as ia,aj as rs,aJ as Mr,F as cs,ay as zr,aE as Pr,H as Sr,B as Ar}from"./geometry-BZTEUwC5.js";import{W as jr,T as Tr}from"./webgl-D_avGAQ3.js";import{p as In,t as ra,c as D1,a as Lr,g as M1,s as Ir,k as ci,b as Fr,l as li,d as fi,e as pi,w as pn,h as r0,f as qr,i as Rr,j as ls,m as Nr,n as Ta,o as Vn,r as ui,q as di,u as hi,v as i1,x as Dr,y as Br,z as z1,A as Vr,B as Cr,C as Lo,D as Er,E as fs,F as Ur,G as Or,H as Hr,I as Ft,J as Nt,K as Gr,L as mi,M as vi,N as ca,O as gi,P as _r,Q as Wr,R as En,S as ps,T as bi,U as $r,V as Xr,W as Yr,X as rt,Y as Zr,Z as Kr,_ as Qr,$ as Jr,a0 as e2,a1 as t2,a2 as n2,a3 as o2,a4 as us,a5 as a2,a6 as s2,a7 as i2,a8 as r2}from"./index-7Y6gnJwF.js";import{k as c2,s as Hn,p as l2,a as f2,m as p2,d as u2,b as d2,t as h2,c as m2,e as v2}from"./supper-CwyiJ2Tn.js";import{b as r1,d as g2,l as ds,o as b2,g as hs,r as ms,a as x2,s as Pn}from"./runoff-aap6m-Bv.js";function y2(){const e=[],t=(u,o)=>e.push({g:u,mat:o,o:{},gain:1}),n=[],d=[];for(let u=0;u<19;u++){const o=n.length/3;for(let k=0;k<=7;k++)for(let w=0;w<=4;w++){const l=k/7,s=w/4,c=.185+l*(x1.r-.185),v=2*Math.PI*u/19+.45*l-.19*l*l+(.279-.062*l)*s,p=(s-.5)*(.123+.024*l)-.036*Math.sin(s*Math.PI)+.036*l*l;if(n.push(p,c*Math.cos(v),c*Math.sin(v)),w===4||k===7)continue;const x=o+k*5+w,y=x+4+1;d.push(x,x+1,y,y,x+1,y+1)}}const i=new kt;i.setAttribute("position",new Je(n,3)),i.setIndex(d),i.computeVertexNormals(),t(i,[11,"a0b8ba",.56]);const a=(u,o,k,w)=>t(new B0(o,k,5,36).rotateY(Math.PI/2).translate(u,0,0),w),h=new ka([[.001,-.262],[.049,-.257],[.119,-.221],[.185,-.132],[.219,-.034],[.22,.101]].map(([u,o])=>new no(u,o)),30);t(h.rotateZ(-Math.PI/2),[12,"274859",.34]),a(-.145,.181,.01,[12,"e6b645",.31]),a(.077,x1.r,.022,[11,"aeb0a9",.72]);for(const u of[0,.42,.84])t(new Mt(.061,.012,.026).rotateZ(.46).translate(-.091,.199,0).rotateX(u),[12,"f7e2b1",.23]);const r=J0({parts:e})[0][1],m=r.attributes.params;for(let u=0;u<m.count;u++)m.setXY(u,-3,-2.364);return r.computeBoundingSphere(),r}function w2(){const e=[],t=[],n=[];for(const[f,i]of Ks.entries())for(let a=0;a<22;a++){const h=e.length/3;for(let r=0;r<4;r++)e.push(26.455,12.045,i),t.push(r%2*2-1,(r>>1)*2-1,(a+.67*f)/22,Math.cos(a*5.13+f));n.push(h,h+1,h+2,h+1,h+3,h+2)}const d=new kt;d.setAttribute("position",new Je(e,3)),d.setAttribute("seed",new Je(t,4)),d.setIndex(n),d.boundingSphere=new hn(new fe(27,15,-29),7);const g=new wt({uniforms:{clock:{value:0},density:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),b=new Ve(d,g);return b.name="Mưa Nắng · vapour",b.visible=!1,b}function k2(e,t){const n=y2(),d=Ks.map((h,r)=>{const m=new Ve(n,t);return m.name="GT 0"+(r+1)+" · Mưa Nắng",m.position.set(x1.x,x1.y,h),e.add(m),m}),g=w2();e.add(g);const b=()=>{g.visible=!1};let f=0,i=0;function a(h,r,m,u){const o=Q0.clamp((m.exportMW||0)/6,0,1),k=o>f?.86:2.2,w=Math.max(0,r),l=-Math.expm1(-w/k);i=(i+12.43*(o*w+(f-o)*l*k))%(2*Math.PI),f+=(o-f)*l;for(let s=0;s<d.length;s++){const c=d[s];c.visible=c.position.distanceToSquared(u)<36**2,c.rotation.x=i+s*1.17}return g.visible=f>.015&&g.geometry.boundingSphere.center.distanceToSquared(u)<65**2,g.material.uniforms.clock.value=h,g.material.uniforms.density.value=f*(.062-.042*(m.night||0)),f}return a.beforeDepth=b,a}const M2=`// Updated only on a fixture hand-off or a moving leaf. Each pixel is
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
`;function z2(e){const t=new sa(-1,1,1,-1,0,1),n=new ao;n.setAttribute("position",new Je([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,2,1,3]);const d=new y0(new Float32Array(96),1).setUsage(jt);n.setAttribute("fixture",d);const g=new Ma(1,1,lr);g.compareFunction=fr,g.minFilter=g.magFilter=Vo;const b=new k1(1,1,{depthTexture:g,format:pr,type:za}),f=g.clone();f.needsUpdate=!0,Object.assign(e,{byLamp:{value:f},tintedLeaf:{value:null},raySize:{value:160}});const i=new Po,a=new wt({glslVersion:Un,uniforms:e,fragmentShader:M2,depthFunc:ur,depthWrite:!0,depthTest:!0,vertexShader:`in float fixture;
  uniform highp sampler2D rayRows;
  uniform vec4 practical[96];
  flat out int slot;flat out vec2 meta;flat out vec3 origin;
  void main(){
   slot=int(fixture);
   origin=practical[slot].xyz;
   meta=texelFetch(rayRows,ivec2(slot,0),0).xy;
   vec2 xy=vec2(slot%12,slot/12)+(position.xy*.5+.5);
   gl_Position=vec4(xy/vec2(6.,4.)-1.,0.,1.);
  }`}),h=new Ve(n,a);h.frustumCulled=!1,i.add(h);const r=new Float32Array(e.rayRows.value.image.data.length);function m(o,k){const w=e.byLamp.value===f;if(!k&&!w)return;const l=e.rayRows.value.image.data;let s=0;for(let x=0;x<96;x++){let y=w;for(let M=4*x;M<l.length;M+=384)for(let z=M;z<M+4;z++)l[z]!==r[z]&&(y=!0,r[z]=l[z]);y&&(d.array[s++]=x)}if(!s)return;const c=e.lightField.value.image.width;e.raySize.value=c,b.setSize(12*(c+4),8*(c+4)),n.instanceCount=s,d.needsUpdate=!0;const v=o.autoClear,p=o.getRenderTarget();try{o.autoClear=!1,o.setRenderTarget(b),o.render(i,t),e.byLamp.value=b.depthTexture,e.tintedLeaf.value=b.texture}finally{o.autoClear=v,o.setRenderTarget(p)}}function u(){e.byLamp.value!==f&&(b.dispose(),e.byLamp.value=f,e.tintedLeaf.value=null)}return{update:m,release:u}}const P2="./",S2="?b=882d8d59b30c",Sn=96,B1=8,xi=(e,t,n)=>Math.fround(e)+","+Math.fround(t)+","+Math.fround(n);function A2(e){const t=e.indexOf(10);if(t<1||t>32768)throw Error("Bad light field header");const{version:n,side:d,lamps:g}=JSON.parse(new TextDecoder().decode(e.subarray(0,t)));if(n!==1||!Number.isInteger(d)||d<16||d>512||!Array.isArray(g)||g.length>256||!g.length||e.length!==t+1+d*d*g.length)throw Error("Invalid light field");const b=new Map;for(const i of g){if(!Array.isArray(i)||i.length!==3||!i.every(a=>Number.isFinite(a)&&Number.isFinite(Math.fround(a))))throw Error("Invalid light origin");b.set(xi(...i),b.size)}if(b.size!==g.length)throw Error("Repeated light origin");const f=new ti(e.subarray(t+1),d,d,g.length);return f.format=ni,f.minFilter=f.magFilter=hr,f.needsUpdate=!0,{texture:f,keys:b}}async function j2(){if(!globalThis.DecompressionStream)return null;try{const e=await fetch(P2+"fast/traced.pack"+S2,{priority:"low"});if(!e.ok)throw Error("Light field HTTP "+e.status);const t=e.body.pipeThrough(new DecompressionStream("gzip"));return A2(new Uint8Array(await new Response(t).arrayBuffer()))}catch(e){return console.warn("Using direct lighting without the static shadow field.",e.message),null}}function T2(e,t,n,d){const g=e.kind==="roller",b=e.kind==="bamboo",f=e.kind==="frosted",i=e.w*.5,a=g?ra(e,0,t):0,h=b?ra(e,1,t):f?i*t:0;n[d]=e.x+(e.axis==="z"?h:0),n[d+1]=e.y+(a+e.h)*.5,n[d+2]=e.z+(e.axis==="x"?h:0),n[d+3]=(e.axis==="x"?1:-1)*(e.kind==="gate"?.31:e.kind==="frosted"?.48:b?.93:1),n[d+4]=f?i*(1-t):i,n[d+5]=(e.h-a)*.5,n[d+6]=b||g||f?0:i*t,n[d+7]=0}function L2(){const e=new Float32Array(Sn*4*(1+B1*2)),t=new Co(e,Sn,1+B1*2,ei,dr),n=new Float64Array(In.length).fill(-1),d=new Float32Array(8),g=Array.from({length:Sn},()=>[]);let b=-1,f=null;function i(a,h,r){let m=b!==a.revision||f!==r;const u=h==null?void 0:h.list;for(let o=0;o<In.length;o++){const k=u?u[o].f:In[o].court?0:1;n[o]!==k&&(n[o]=k,m=!0)}if(!m)return!1;if(b!==a.revision||f!==r){f=r,b=a.revision;const o=a.positions;for(let k=0;k<Sn;k++){const w=k*4,l=o[w],s=o[w+1],c=o[w+2],v=g[k];e[w]=(r==null?void 0:r.get(xi(l,s,c)))??-1,v.length=0;for(let p=0;p<In.length;p++){const x=In[p],y=x.axis==="x",M=y?l-x.x:c-x.z,z=Math.max(0,Math.abs(y?c-x.z:l-x.x)-x.w*(x.kind==="bamboo"?1.5:.5)),S=Math.max(0,x.y-s,s-x.y-x.h);M*M+S*S+z*z<54.5&&v.push(p)}}}for(let o=0;o<Sn;o++){let k=0;for(const w of g[o]){const l=In[w],s=n[w];if(s>=.999&&l.kind!=="roller"&&l.kind!=="bamboo")continue;if(k===B1)break;T2(l,s,d,0);const c=4*(o+Sn*(1+2*k));for(let v=0;v<4;v++)e[c+v]=d[v],e[c+Sn*4+v]=d[4+v];k++}e[4*o+1]=k}return t.needsUpdate=!0,!0}return{data:t,update:i,candidates:g}}const I2=`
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

`,F2=`// The direct renderer shares one radial depth cache across still scenery,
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
`;function q2(){const e=[];function t(f,i,a,h,r,m,u){const o=new Mt(h,r,m).translate(f,i,a);o.setAttribute("part",new On(new Uint8Array(24).fill(u),1)),e.push(o)}t(0,0,.002,.071,.107,.005,0),t(0,.009,.009,.056,.061,.011,1),t(0,.009,.016,.049,.052,.004,2),t(0,-.035,.009,.054,.014,.009,3);for(const f of[-1,1])t(f*.029,.009,.012,.005,.018,.017,4);const n=new ao().copy(Bo(e)),d=new Float32Array(4*D1),g=new mn,b=new fe;for(let f=0;f<D1;f++)d.set(Lr(f),4*f),g.expandByPoint(b.fromArray(d,4*f));return n.boundingBox=g.expandByVector(new fe(.036,.054,.021)),n.boundingSphere=n.boundingBox.getBoundingSphere(new hn),n.setAttribute("socket",new y0(d,4)),n.instanceCount=D1,n}function R2(e,t){const n=q2(),d=new wt({glslVersion:Un,uniforms:t,vertexShader:`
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
   }`}),g=new Ve(n,d);return g.name="Hall 4 · DANCO export array",g.matrixAutoUpdate=!1,g.visible=!1,e.add(g),g}const{sin:Oe,cos:tt,PI:Fn}=Math,Io=Fn*2,F0=(...e)=>new fe(...e),vs={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],silk:[10,"ebcf99"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},N2=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function gs(e,t,n=0){const d=e?.244*t:.042+.159*t;if(!e)return[d,.0028+.08*d,0];if(e<0)return[d,-.0028,0];const g=-.119*n,b=M1.pivot[0]*.001,f=M1.pivot[1]*.001,i=d-b,a=.0028+.08*d-f;return[b+tt(g)*i-Oe(g)*a,f+Oe(g)*i+tt(g)*a,0]}function D2(e,t){const n=[];let d=0;function g(s,c,v=1){n.push({name:s,mat:vs[s]||R0[s],gain:v,g:c,o:{}})}function b(s,c,v,p,x,y,M,z=0,S=1){g(s,new qt(1,14,9).scale(x,y,M).rotateZ(z).translate(c,v,p),S)}function f(s,c,v,p,x){g(s,new at(v,p,x,32).translate(0,c,0))}function i(s,c,v,p,x=p){const y=F0(...c),M=F0(...v),z=M.clone().sub(y),S=y.add(M).multiplyScalar(.5),R=new at(x,p,z.length(),8);R.applyQuaternion(new Ht().setFromUnitVectors(F0(0,1,0),z.normalize())),g(s,R.translate(S.x,S.y,S.z))}function a(s,c,v,p=11){const x=new N0(c.map(y=>F0(...y)));g(s,new fn(x,p,v,5))}function h(s,c,v,p){g(s,new B0(v,p,6,36).rotateX(Fn/2).translate(0,c,0))}const{form:r,id:m}=t,u=r==="broth",o=r==="bread",k=m==="bun"||m==="rieu";if(e==="bowl"){g("porcelain",new ka(N2.map(s=>new no(...s)),40),1.32),h("jade",.039,.109,.0032),h("rim",.05,.112,.0021),h("jade",-.045,.052,.0035);for(let s=0;s<22;s++){const c=s*Io/22;for(const v of[-1,1]){const p=new qt(1,6,4).scale(.004,.014,.0015);p.rotateZ(.5*v).rotateX(.31).translate(.0055*v,.016,.104).rotateY(c),g(s%3?"jade":"rim",p)}}if(f(u?k?"chilli":"soup":"milk",.024,.101,.096,.014),u)for(let s=0;s<19;s++){const c=[];for(let v=0;v<=10;v++){const p=.04+.017*Oe(v*.85+s*.49),x=v*.57+s*.78;c.push([tt(x)*p+.011*tt(s),.032+.005*Oe(v+s),Oe(x)*p+.019*Oe(s)])}a("milk",c,.002,24)}else{for(let s=0;s<80;s++){const c=s*2.399,v=.081*Math.sqrt(s/80);b(m==="xoi"&&s%3?"yellow":"milk",Oe(c)*v,.034+.009*tt(v*14),v*tt(c),.009,.004,.005,Oe(s))}m!=="xoi"&&(b("porcelain",.038,.046,-.014,.047,.009,.049),b("yellow",.04,.053,-.017,.02,.013,.019))}if(m==="pho"||m==="bun"){for(let s=0;s<5;s++){const c=s*.453-.36,v=s*2.71,p=(z,S,R)=>{const L=.0045*Oe(z*190+v)+.0019*tt(R*307+v);return F0(z,.038+.0015*s+S+L+R*.32,.064+R).applyAxisAngle(F0(0,1,0),c-1.38)},x=new qt(1,16,8).scale(.026,.0035,.013),y=x.attributes.position;for(let z=0;z<y.count;z++){const S=p(y.getX(z),y.getY(z),y.getZ(z));y.setXYZ(z,S.x,S.y,S.z)}x.computeVertexNormals(),g("brisket",x,.94+.09*(s%3));const M=[];for(let z=-6;z<=6;z++){const S=z/7;M.push(p(.026*S,.0013,.012*Math.sqrt(1-S*S)).toArray())}a("marrow",M,.00128,12)}for(let s=0;s<5;s++){const c=s*2.39;g("onion",new B0(.0055,.00115,5,14).rotateX(1.31+.39*tt(c)).rotateZ(.19*Oe(c)).translate(.04*tt(c),.041+.002*Oe(c),.04*Oe(c)))}for(let s=0;s<3;s++)g(s===1?"herb":"basil",new qt(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(s*.84-.78).translate(.04,.04,-.029))}else for(let s=0;s<6;s++){const c=s*.43-.28;b(m==="ca"?"cut":m==="rieu"?"shrimp":m==="meal"||m==="xoi"?"mustard":"pork",-.049*tt(c),.046,.06*Oe(c),.02,.007,.015,s*.52,1.23)}for(let s=0;s<26;s++){const c=s*13.21,v=.053+.03*Oe(s*4.33);b(s%7===0?"red":s%2?"cuke":"herb",v*tt(c),(u?.038:.054)+.004*Oe(s*3.7),v*Oe(c),.003,.002,s%3?.005:.011,s*1.76)}if(u)for(let s=0;s<9;s++){const c=s*.31;b("chilli",tt(c)*.082,.032,Oe(c)*.082,.005,.001,.005)}}else if(e==="sticks"){const s=u?2:1;for(let c=0;c<s;c++){const v=u?2*c-1:0;v>0&&(d=n.reduce((z,S)=>z+S.g.attributes.position.count,0));const p=z=>gs(v,z),x=p(0),y=p(.831),M=p(1);i(u?"cardboard":"metal",x,y,.0022,.0042),i(u?"maroon":"brass",y,M,.0042,.0047),u&&i("rim",y,p(.867),.0046)}if(!u){i("metal",[.03,4e-4,0],gs(0,0),.0033,.0022);const c=new qt(1,24,12).scale(.024,.0012,.016),v=c.attributes.position;for(let p=0;p<v.count;p++){const x=v.getX(p),y=v.getZ(p);v.setY(p,v.getY(p)+.006*((x/.024)**2+(y/.016)**2))}c.rotateZ(-.147).translate(.009,-.001,0).computeVertexNormals(),g("metal",c)}}else if(e==="mouthful"){if(u)for(let s=0;s<6;s++)a(s%2?"milk":"silk",[[0,0,0],[0,-.08,0]],.0017,24);else b("milk",.006,.006,0,.017,.007,.013,-.147),b(m==="tam"?"pork":"yellow",.006,.013,0,.009,.005,.007,-.147);u||b("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(e==="cup"){f("mug",-.033,.044,.033,.087),h("rim",-.074,.032,.002),h("ivory",.009,.044,.0024);for(let s=0;s<26;s++){const c=s*Io/26;i("jade",[.033*Oe(c),-.066,.033*tt(c)],[.044*Oe(c),.009,.044*tt(c)],.0012)}h("metal",.075,.047,.002),g("jade",new at(.047,.044,.065,36,1,!0).translate(0,.042,0)),h("ivory",.02,.045,.0015);for(let s=0;s<4;s++){const c=s*Fn/2;i("metal",[.043*Oe(c),.01,.043*tt(c)],[.047*Oe(c),.075,.047*tt(c)],.001)}a("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(e==="liquid"){f(m==="lime"?"cuke":m,.035,.046,.043,.066),m==="coffee"&&h("cut",.063,.044,.002);for(let s=0;s<6;s++){const c=s*Io/6;g("ice",new Mt(.018,.017,.019).rotateZ(.51*s).rotateX(c).translate(.026*tt(c),.069,.026*Oe(c)))}m==="lime"&&b("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(e==="wrap"){if(o){b("crust",0,.014,-.109,.042,.027,.116,0,1.48),b("crust",0,-.023,-.107,.041,.018,.112,0,1.18),b("cut",0,-.011,-.108,.044,.007,.11);for(let v=0;v<5;v++){const p=-.021-.036*v;b("pork",.002,-.006,p,.044,.008,.021,.06*v),b("cuke",.017,.003,p,.028,.004,.024,-.18),b("shrimp",-.02,0,p,.023,.005,.019,.2),b("cut",.002,.037-.017*((v-2)/2)**2,p-.016,.029,.003,.006);for(const x of[-1,1])b("herb",x*.041,.004,p,.014,.004,.012,x*.53)}}else{b("milk",0,0,-.069,.027,.024,.075);for(let v=0;v<4;v++){const p=-.018-v*.029;b("shrimp",-.006,.012,p,.02,.013,.012),b("cuke",.016,-.006,p,.012,.015,.016),b("herb",.001,.001,p,.012,.023,.016)}}const s=o?.045:.029,c=o?.175:.116;g("paper",new at(s+.002,s-.002,o?.112:.072,22,1,!0).rotateX(Fn/2).translate(0,0,-c),.79),b("chalk",0,0,o?-.231:-.152,s*.96,s*.95,.007,0,.83);for(const[v,p,x]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])g(x,new at(s+.0029,s+.0025,p,23,1,!0).rotateX(Fn/2).translate(0,0,-c*v));for(let v=0;v<4;v++)for(const p of[-1,1]){const x=p*.54+v*.098;b("maroon",s*Oe(x),s*tt(x),-c,.003,.002,.012,-x)}}else if(e==="quilt"){const s=new un(1,1,48,44);g("maroon",s,1.52)}const w=J0({parts:n})[0][1];if(e==="mouthful"&&u&&(w.attributes.position.setUsage(jt),w.attributes.normal.setUsage(jt)),d){const{position:s,normal:c}=w.attributes;w.userData.pick={upper:d,xyz:s.array.slice(d*3),normals:c.array.slice(d*3)},s.setUsage(jt),c.setUsage(jt)}const l=w.attributes.params;for(let s=0;s<l.count;s++)l.setX(s,-3);if(e==="quilt"){const s=w.attributes.tint;for(let c=0;c<l.count;c++){const v=c%49,p=Math.floor(c/49),x=p===0||p===3||v===2||v===46,M=p===2&&v%3===1?[7,"b2754b"]:x?vs.vermilion:R0.maroon,z=1.48+.11*tt(v*Fn/3)*tt(p*Fn/3)+.09*Oe(v*3.3+p*4.87),S=new st("#"+M[1]).multiplyScalar(z);s.setXYZ(c,S.r,S.g,S.b)}}for(const s of n)s.g.dispose();return w}function B2(e,t){if(e.userData.taken===t.taken)return;const{position:n}=e.attributes;if(!e.userData.tip){const g=e.userData.tip=[],b=t.form==="bread",f=b?.044:.028;for(let i=0;i<n.count;i++){const a=n.getZ(i),h=n.getX(i)/f,r=n.getY(i)/f,m=Y0((a+(b?.108:.077))/(b?.101:.071));if(m<=0)continue;const u=1-.23*Math.min(1,h*h+.43*r*r);g.push(i,a,m*u)}}const d=e.userData.tip;for(let g=0;g<d.length;g+=3)n.setZ(d[g],d[g+1]-d[g+2]*t.taken);n.needsUpdate=!0,e.computeVertexNormals(),e.userData.taken=t.taken}function V2(e,t){const{position:n,normal:d}=e.attributes,{upper:g,xyz:b,normals:f}=e.userData.pick;if(e.userData.opening===t)return;e.userData.opening=t;const i=-.119*t,a=tt(i),h=Oe(i),r=M1.pivot[0]*.001,m=M1.pivot[1]*.001;for(let u=0;u<b.length;u+=3){const o=g+u/3,k=b[u]-r,w=b[u+1]-m;n.setXY(o,r+a*k-h*w,m+h*k+a*w),d.setXY(o,a*f[u]-h*f[u+1],h*f[u]+a*f[u+1])}n.needsUpdate=d.needsUpdate=!0}function C2(e,t){var k;const{position:n}=e.attributes,{t:d,fall:g,swallow:b,lipDelta:f}=t,i=Math.max(0,g.y-.028),a=(k=e.userData).pts??(k.pts=Array.from({length:25},()=>F0())),h=F0(),r=F0(),m=F0(),u=b>0,o=u?f.length():0;for(let w=0;w<6;w++){const l=w*2.373+(d>2.1?.86:0),s=(.078+.029*w)*(1-b),c=Math.min(s,i+.012),v=Y0((i-s+.01)*23),p=(w-2.5)*.0022,x=Y0(i*11),y=t.pickup;for(let M=0;M<=24;M++){const z=(M-3)/21,S=Math.abs(z)*(z<0?.1*(1-b):c),R=o>1e-7?Math.max(0,1-S/o):0,L=Math.max(0,S-o),P=c>.001?L/c:0,T=(1-v)*P*P,N=Y0(P*4)*(.003+.006*v)*x,G=-g.x*T*.46+.018*P*v*Oe(8*d+l*.24),C=-g.z*T-.02*P*v*Oe(d*11+l*.165),I=f.x*R+p+G+N*Oe(12*P+l+3*d),F=f.y*R+.002-L,V=f.z*R+C+.0038*Math.tanh(21*z)+N*tt(9*P-l+3*d),H=a[M].set(I,F,V);if(H.y+g.y<.073){const W=Math.hypot(I+g.x,V+g.z),A=.074+.033*Y0((H.y+g.y-.024)*20);W>A&&(H.x=A*(I+g.x)/W-g.x,H.z=A*(V+g.z)/W-g.z)}}for(let M=0;M<=24;M++){h.copy(a[Math.min(M+1,24)]).sub(a[Math.max(0,M-1)]).normalize(),r.set(0,h.z,-h.y).normalize(),m.crossVectors(h,r);const z=.00152*y*(M===0||M===24?.42:1);for(let S=0;S<6;S++){const R=z*tt(S*Io/5),L=z*Oe(S*Io/5),P=a[M];n.setXYZ(w*150+M*6+S,P.x+R*r.x+L*m.x,P.y+R*r.y+L*m.y,P.z+R*r.z+L*m.z)}}}n.needsUpdate=!0,e.computeVertexNormals()}function E2(e,t,n){const{position:d}=e.attributes;for(let g=0;g<d.count;g++){const b=g%49/48,f=1-Math.floor(g/49)/44,i=-.51+b*1.17,a=-.983+f*(1.067+t)+.01*tt(22*b)-f*f*.093*Y0((-i-.1)*5),h=.017*Oe(35*b-2*f)+.009*tt(21*b+11*f)+.007*Oe(45*b+14*f),r=1-Y0((Math.abs(i-.015)-.124)*3.78),m=.077*Math.exp(-((a+.817)**2)*112),u=.121*Math.exp(-((a+.406+.16*i)**2)*36),o=.034*Y0((f-.89)*14),k=.034*Math.sin(2.75*n)*Math.max(0,a),l=-.071-.055*Y0((-a-.35)*2.2)+r*(.289+u+m+k)+h+o-1.62*Math.max(0,-a-.934,-i-.416);d.setXYZ(g,i,l,a)}d.needsUpdate=!0,e.computeVertexNormals()}const Y0=e=>Math.max(0,Math.min(1,e))**2*(3-2*Math.max(0,Math.min(1,e)));function U2(e,t){const n=new Map;let d;return function(b){if(d!==b){for(const f of n.values())e.remove(f),f.geometry.dispose();n.clear(),d=b}if(b)for(const[f,i]of Object.entries(b.tools)){let a=n.get(f);a||(a=new Ve(D2(f,b),t),a.name="Lan · "+f,a.matrixAutoUpdate=!1,a.frustumCulled=!1,e.add(a),n.set(f,a)),f==="quilt"&&E2(a.geometry,b.pull,b.t),f==="wrap"&&B2(a.geometry,b),f==="sticks"&&b.form==="broth"&&V2(a.geometry,b.open),a.visible=f!=="mouthful"||b.swallow<.999,f==="mouthful"&&b.form==="broth"&&(a.visible=b.pickup>.001,a.visible&&C2(a.geometry,b)),a.matrix.copy(i),a.matrixWorldNeedsUpdate=!0}}}function O2(e){const t=e.filter(a=>a[0]==="skyLamp").map(([,a,h,r,m])=>new Qt(a,h,r,m)),n=Array.from({length:10},()=>new Qt),d=new Float32Array(n.length),{sin:g,cos:b}=Math;function f(a,h,r,m,u,o,k){if(k>=d[h-1])return;let w=h-1;for(;w>a&&k<d[w-1];)n[w].copy(n[w-1]),d[w]=d[w-1],w--;d[w]=k,n[w].set(r,m,u,o)}function i(a){if(!(a!=null&&a.sky)||a.y<10){if(n[0].w!==0)for(const u of n)u.set(0,0,0,0);return}d.fill(1/0);const h=-g(a.yaw),r=-b(a.yaw);for(const u of t){const o=u.x-a.x-4*h,k=u.z-a.z-4*r;f(0,4,u.x,u.y,u.z,u.w,o*o+k*k)}const m=a.pedal?.86:.59;n[4].set(a.x+h*m,a.y+(a.pedal?.765:.986),a.z+r*m,10+a.yaw+a.bar),d[4]=0;for(const u of a.traffic){if(!u.visible)continue;const o=u.x-a.x,k=u.z-a.z,w=o*h+k*r;if(w<-6)continue;const l=u.yaw+u.bar;f(5,10,u.x-.645*g(l),u.y+.94,u.z-.645*b(l),(u.electric?10:-10)+l,o*o+k*k+Math.max(0,-w)*16)}for(let u=0;u<n.length;u++)d[u]===1/0&&n[u].set(0,0,0,0)}return{data:n,update:i}}const H2={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},G2=e=>e>=288?4:0,yi=e=>e==="nine-court"?"maze":e.startsWith("ident-")?e.slice(6):null;function _2(e,t=4){const n=[],d=new Float32Array(t*4),g=new Float32Array(t*4),b=new Float32Array(t*4);for(const[h,r,m,u,o=0]of e){const k=h.startsWith("skyway-")&&h.endsWith("-bay"),w=k?[.51,.84,1]:H2[yi(h)];if(!w||!(m>0&&u>0))continue;const[l,s,c]=r,v=Math.sin(o),p=Math.cos(o),x=n.find(z=>!z.both&&z.rgb===w&&z.w===m&&z.h===u&&z.nx*v+z.nz*p<-.999&&Math.hypot(z.x-l,z.y-s,z.z-c)<.24);if(x){x.both=!0,x.x=.5*(l+x.x),x.y=.5*(s+x.y),x.z=.5*(c+x.z);continue}const y=Math.min(8.5,(k?9.8:3.05)*m*u),M=Math.min(6.4,2.05+1.6*Math.sqrt(m*u));n.push({x:l,y:s,z:c,w:m,h:u,nx:v,nz:p,rgb:w,power:y,invReach:1/(M*M),both:!1})}const f=new Int32Array(t+1),i=new Float64Array(t+1);function a(h,r){if(!t)return 0;const m=r===0?Math.min(3,t):t;i.fill(196);for(let k=0;k<n.length;k++){const w=n[k],l=(w.x-h.x)**2+(w.y-h.y)**2+(w.z-h.z)**2;if(l>=i[m])continue;let s=m;for(;s&&i[s-1]>l;)i[s]=i[s-1],f[s]=f[s-1],s--;i[s]=l,f[s]=k}let u=0;const o=Math.sqrt(i[m]);for(;u<m&&i[u]<i[m];u++){const k=n[f[u]],w=u*4,l=Math.min(1,(o-Math.sqrt(i[u]))/1.9),s=k.power*l*l*(3-2*l);d[w]=k.x,d[w+1]=k.y,d[w+2]=k.z,d[w+3]=k.invReach,g[w]=k.nx,g[w+1]=k.nz,g[w+2]=(k.both?-.5:.5)*k.w,g[w+3]=.5*k.h,b[w]=k.rgb[0]*s,b[w+1]=k.rgb[1]*s,b[w+2]=k.rgb[2]*s,b[w+3]=.13+.305*k.w*k.h}return u}return{centers:d,panels:g,watts:b,update:a}}const W2=`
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
`,$2={iron:[11,"526268",.66],black:[12,"20262b",.34],rubber:[9,"151620"],brass:[11,"bf7941",.64],ply:[6,"78492c"],red:[12,"a32920",.36],aqua:[10,"2ffbea",0,1],rose:[10,"ff2658",0,1],ember:[10,"ff8835",0,1],grey:[11,"abc0ba",.63],ceramic:[9,"ede4c6"]};function X2(){const e=[],t=[],n=[],d=[],g=[],b=new Mt,f=new at(1,1,1,16),i=new $e,a=new Ht,h=new fe,r=new fe,m=new st,u=new fe,o=new oi,k=new fe(0,1,0);function w(p,x,y,M,z,S,R,L){const[P,T,N=0,G=0]=$2[x],C=e.length/3;m.set("#"+T);const[I,F,V]=m.toArray().map(H=>Math.round(255*Math.sqrt(H/1.125)));i.compose(h.set(y,M,z),a,r.set(S,R,L)),o.getNormalMatrix(i);for(let H=0;H<p.attributes.position.count;H++)h.fromBufferAttribute(p.attributes.position,H).applyMatrix4(i),u.fromBufferAttribute(p.attributes.normal,H).applyNormalMatrix(o),e.push(h.x,h.y,h.z),t.push(Math.round(127*u.x),Math.round(127*u.y),Math.round(127*u.z),0),n.push(I,F,V,P),d.push(-1,-1,Math.round(N*100),-1-G);for(const H of p.index.array)g.push(H+C)}function l(p,...x){a.identity(),w(b,p,...x)}function s(p,x,y,M,z,S,R=!1){a.setFromAxisAngle(r.set(1,0,0),R?Math.PI/2:0),w(f,p,x,y,M,z,S,z)}function c(p,x,y,M,z,S,R,L=.038){const P=r.set(z-x,S-y,R-M).length();a.setFromUnitVectors(k,r.normalize()),w(b,p,(x+z)/2,(y+S)/2,(M+R)/2,L,P,L)}for(const p of Ir)for(let x=0;x<4;x++){const y=.47+x*.934;l("black",p,y,-7.41,.953,.927,.91);for(const M of[-1,1])l("iron",p+M*.449,y,-6.943,.043,.89,.045);s("iron",p,y,-6.931,.39,.057,!0),s("rubber",p,y,-6.89,.338,.036,!0),s("black",p,y,-6.862,.129,.042,!0),l(x%2?"rose":"ember",p,y-.42,-6.929,.128,.021,.033)}l("iron",-.59,.464,-6.26,2.94,.93,.924),l("black",-.59,.94,-6.26,3,.1,1);for(let p=0;p<36;p++)l("rubber",-1.967+p*.079,.49,-5.789,.054,.745,.038);for(const p of[-1.49,.31])s("grey",p,1.018,-6.28,.364,.046),s("rubber",p,1.047,-6.28,.34,.018),s("rose",p,1.062,-6.28,.084,.012);for(let p=0;p<10;p++){const x=-1.02+p*.096;l("rubber",x,1,-6.25,.025,.022,.5),l("grey",x,1.023,-6.34+.14*Math.sin(p*3.2),.073,.044,.065);for(let y=0;y<3;y++)l(y===0?"aqua":"ember",x,1.007,-6.56+y*.051,.053,.026,.031)}l("black",-.59,2.66,-8.38,4.61,2.62,.38);for(const p of[-2.79,1.61])l("iron",p,1.963,-8.37,.114,3.926,.34),l("rose",p,2.646,-8.157,.039,2.56,.034);for(const p of ci){l("ply",-5.68,.892,p,.995,.105,2.94);for(const x of[-1,1]){for(const M of[-1,1])l("iron",-5.69+M*.398,.416,p+1.34*x,.094,.832,.094);l("iron",-5.986,1.61,p+1.39*x,.056,1.4,.057);const y=p+.68*x;l("black",-5.78,1.319,y,.103,.53,.786),l("iron",-5.811,1.062,y,.07,.245,.086),l("black",-5.391,.963,y,.303,.034,.643);for(let M=0;M<5;M++)for(let z=0;z<(M===4?6:13);z++){const S=M===4&&z===2,R=M===4?[-.252,-.21,-.042,.126,.168,.21][z]:(z-6)*.042+.008*(M%2);l(M===0&&!z?"ember":M===4?"iron":"grey",-5.48+M*.048,.989,y+R,.037,.019,S?.286:.036)}l("black",-5.63,.404,y,.746,.79,.744);for(let M=0;M<6;M++)l("iron",-5.243,.113+M*.116,y,.025,.072,.691),l(M===2?"ember":"aqua",-5.221,.117+M*.116,y+.24,.015,.021,.067)}l("red",-5.97,2.079,p,.13,.635,2.906),l("aqua",-5.912,1.748,p,.191,.032,2.82),l("grey",-5.515,1.118,p,.041,.35,.054);for(let x=0;x<10;x++){const y=x*.314159,M=y+.314159;c("brass",-5.515,1.182+.133*Math.sin(y),p+.122*Math.cos(y),-5.515,1.182+.133*Math.sin(M),p+.122*Math.cos(M),.025)}for(const x of[-1,1])l("rubber",-5.515,1.166,p+x*.127,.124,.132,.042),l("aqua",-5.447,1.17,p+x*.127,.009,.033,.033)}for(let p=0;p<6;p++){const x=p%2?3.24:-1.83,y=(Math.floor(p/2)-1)*4.95,M=p%2===0,z=(p===2||p===3?!M:M)?"aqua":"rose",S=M?12.846:12.45;s("iron",x,(S+10.55)*.5,y,.054,S-10.55),s("black",x,10.383,y,.26,.39),s("grey",x,10.205,y,.275,.057),s(z,x,10.147,y,.212,.064);for(const R of[-1,1])l("brass",x+R*.29,10.476,y,.052,.54,.108)}const v=new kt;return v.setAttribute("position",new Je(e,3)),v.setAttribute("normal",new dn(t,4,!0)),v.setAttribute("tint",new On(n,4)),v.setAttribute("params",new dn(d,4)),v.setIndex(g),v.computeBoundingBox(),v.computeBoundingSphere(),b.dispose(),f.dispose(),v}function Y2(e){const t=document.createElement("canvas");t.width=1024,t.height=1536;const n=t.getContext("2d");n.fillStyle="#050915",n.fillRect(0,0,1024,1536);const d=(m,u,o,k="#ffebe1",w=950)=>{n.textAlign="center",n.font="900 "+o+"px system-ui,sans-serif",n.fillStyle=k,n.fillText(m,512,u,w)};for(let m=0;m<35;m++){n.strokeStyle=m%4?"#a32852":"#ff6030",n.lineWidth=m%4?2:5,n.beginPath();for(let u=0;u<=100;u++){const o=u/100,k=1024*o,w=Math.sin(Math.PI*o),l=222+(m-17)*10*w+82*Math.sin(14*o+m*.126)*w;n.lineTo(k,l)}n.stroke()}n.shadowColor="#050917",n.shadowBlur=10,d("H   –   3      /      T H Ứ   S Á U",76,38,"#48ffeb"),d("ĐÊM MỞ",309,199),d("H A C K E R   H O U S E    +    B C I   F A I R E",423,39,"#6ffff1"),n.shadowBlur=0,d("BCI    /    BÀN TAY",637,99,"#73fdec"),d("01   •   INTERFACE LAB     /     THỬ THIẾT BỊ",689,34),d("NHÀ MỞ    /    GPU",823,94,"#ff9960"),d("02   •   OPEN WEIGHTS     /     MẠNG NỘI BỘ",876,35);for(let m=0;m<4;m++){const u=256*m,o=1236,k=["#71f5ec","#ff9c6b","#70f1b5","#7cc8ff"][m];if(n.save(),n.translate(u,o),n.fillStyle="#0a1b25",n.fillRect(1,0,254,162),n.fillStyle=k,n.textAlign="left",n.font="bold 13px monospace",n.fillText(["01 / MOTOR SIGNAL","02 / GRIP FORCE","03 / HẺM 12 MESH","04 / GPU LOAD"][m],11,20),n.fillRect(10,28,236,1),n.fillRect(10,131,236,1),n.fillRect(236,9,8,8),n.font="11px monospace",n.fillText(["05 kHz   ·   CH 01—03","OPEN   04    /   05","LOCAL ONLY  +  8 PEERS","H3   /   8 × 24 GB"][m],10,150),n.strokeStyle=k,n.lineWidth=2,m===0)for(let w=0;w<3;w++){n.beginPath();for(let l=11;l<=245;l++){const s=3+8*Math.sin(.054*l+w)**6;n.lineTo(l,50+w*31+s*(Math.sin(.41*l+3*w)+.4*Math.sin(l*1.7+w)))}n.stroke()}if(m===1)for(let w=0;w<5;w++){const l=[.51,.85,.8,.67,.45][w];n.fillRect(16+46*w,121-94*l,31,94*l),n.fillStyle="#ffefb1",n.fillRect(16+46*w,113-94*l,31,3),n.fillStyle=k}if(m===2){for(let w=0;w<8;w++){const l=w*.785398,s=127+Math.cos(l)*91,c=81+Math.sin(l)*40;n.beginPath(),n.moveTo(127,81),n.lineTo(s,c),n.stroke(),n.fillRect(s-4,c-4,8,8)}n.fillStyle="#fc9963",n.fillRect(117,71,20,20)}if(m===3)for(let w=0;w<8;w++){const l=8+Math.round(7*Math.abs(Math.sin(w*4.33)));for(let s=0;s<16;s++)n.fillStyle=s<l?s>12?"#ff6e45":k:"#243947",n.fillRect(12+s*14.6,37+11*w,12,8)}n.restore()}d("T Ầ N G   S Ố     ×     H – 3",1123,68,"#ffbb7e"),d("D E C K    0 1      /      Y Ê U   C Ầ U   N H Ạ C",1175,29,"#75f8ff");const g=new Eo(t);g.anisotropy=4;const b=new kt,f=[],i=[],a=[];function h(m,u,o,k,w,l,s,c=!1,v=-1){const p=f.length/3;for(const[x,y]of[[0,0],[1,0],[1,1],[0,1]]){const M=(x-.5)*k;f.push(m+(c?0:M),u+(y-.5)*w,o-(c?M:0)),i.push(v<0?x:(v*256+2+x*252)/1024,1-(y?l:s)/t.height)}a.push(p,p+1,p+2,p,p+2,p+3)}h(-.59,2.66,-8.182,4.24,2.49,0,517),h(-.59,.52,-5.758,2.83,.613,1028,1196),ci.forEach((m,u)=>{h(-5.899,2.08,m,2.807,.55,540+185*u,708+185*u,!0);for(const o of[-1,1])h(-5.726,1.32,m+o*.68,.724,.458,1236,1398,!0,2*u+(o>0?1:0))}),b.setAttribute("position",new Je(f,3)),b.setAttribute("uv",new Je(i,2)),b.setIndex(a);const r=new wt({uniforms:{art:{value:g},fair:e.fair},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D art;uniform vec3 fair;varying vec2 v;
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
   }`});return new Ve(b,r)}function Z2(e,t,n){const d=new Rt;return d.name="H-3 · Đêm Mở",d.visible=!1,e.add(d),d.refresh=g=>{if(g&&!d.children.length){const b=new Ve(X2(),t);b.name="H-3 · Mix and demonstration desks",d.add(b,Y2(n))}d.visible=!!g},d}function K2(){const e=li(),t={},n={};return(d,g)=>{let b=0;for(const{route:f}of e){const{rest:i}=fi(d,f.console,t);for(let a=0;a<2;a++)c2(d+f.offset+f.id*3.736,a,f.console,n,i),g[b++]=n.address,g[b++]=n.travel}}}function Q2(){const e=document.createElement("canvas");e.width=1536,e.height=1080;const t=e.getContext("2d",{alpha:!1}),n="#5fffc1",d="#52e9ff",g="#d9f9fa",b="#ffac5e",f="#fd628a",i="#17424c",a=(s,c,v,p,x)=>{t.fillStyle=s,t.fillRect(c,v,p,x)},h=(s,c,v,p,x,y="monospace",M=600)=>{t.fillStyle=s,t.font=M+" "+c+"px "+y,t.fillText(x,v,p)};function r(s,c,v=2){t.beginPath();for(const[p,x]of c)t.lineTo(p,x);t.lineWidth=v,t.strokeStyle=s,t.stroke()}function m(s,c,v,p){r(s,Array.from({length:c},(x,y)=>v(y)),p)}function u(s,c,v,p){a("#061419",s,c,v,p);for(let x=0;x<=10;x++)a(i,s+x*v/10,c,1,p);for(let x=0;x<=5;x++)a(i,s,c+x*p/5,v,1)}function o(s,c,v,p){t.setTransform(1,0,0,1,s%2*768,s>1?432:0),a("#061014",0,0,768,432),a(c,18,16,53,37),h("#0a2426",27,27,44,"0"+(s+1)),h(g,24,86,44,"HẺM / OS  ·  "+v),h(c,16,590,41,"GÁC MÁY   ■ H-3"),a(i,18,66,732,2),h(c,17,22,407,"◆  "+p),h("#79a4ac",16,610,407,"SÀI GÒN  2088")}o(0,n,"MODEL BUILD","OPEN WEIGHTS    /    32 SHARDS"),["lan@hem12  ~/local/weights","> make voice_small -j8","  verified    archive.07","  unpack      memory.fp16","  loading     phonemes.vi","  map tensor  [4096,512]","  cache       27.9 GiB","  resume      step 4208","  writing     local.q4","  listen      mẹ / 017","> tail -f loss.log"].forEach((s,c)=>h(c%5?c%3?n:g:b,19,23,102+c*26,s)),u(402,94,343,186),m(n,100,s=>[403+s*3.4,259-136*Math.exp(-s/37)+12*Math.sin(s*6.9)+8*Math.sin(s*13.8)],3),h(g,16,419,120,"LOSS   /   0.0184"),h(n,19,404,324,"NODE POOL   08 / 08");for(let s=0;s<23;s++)a(s>17?i:n,405+15*s,340,10,22);o(1,d,"MESH ROUTER","PHÚ TRUNG   /   PRIVATE RELAY"),u(20,87,463,283);const w=[[73,216],[189,135],[198,293],[320,186],[428,141],[412,286],[254,214]];for(const[s,c]of[[0,1],[1,3],[2,3],[2,5],[4,5],[3,5],[0,2],[1,6],[6,2],[6,0],[3,4],[3,6]])r(i,[w[s],w[c]],4);r(d,[w[0],w[2],w[3],w[4]],3),w.forEach(([s,c],v)=>{a("#061419",s-12,c-12,24,24),a(v===0?b:d,s-7,c-7,14,14),h(g,16,s-17,c-18,["H12","NET","H03","BCI","MẸ","C02","Q.5"][v])});for(let s=0;s<7;s++)h(g,16,508,112+s*38,"0"+(s+1)+"   "+[24,68,16,57,82,26,72][s]+" ms"),a(s===4?b:d,510,121+s*38,[82,140,106,75,177,72,162][s],5);o(2,b,"TERMINAL 03","LOCAL SESSION    /    SẴN SÀNG");for(let s=0;s<9;s++){const c=122-12*s;m(s%3===0?b:n,7,v=>[172+c*Math.sin(v*Math.PI/3),225-c*Math.cos(v*Math.PI/3)],4)}a(g,167,220,10,10),h(n,18,345,139,"NHÀ MỞ    /    H-3"),h(g,57,342,209,"Xin chào,","sans-serif",800),h(g,57,342,270,"Lan.","sans-serif",800),h(b,22,348,331,"›   OPEN HẺM OS"),o(3,f,"AUDIO BUS","TẦNG SỐ    /    RETURN 04"),u(21,88,724,157);for(let s=0;s<176;s++){const c=(.21+.79*Math.abs(Math.sin(.061*s)*Math.sin(s*1.17)))*69;a(s%6?f:b,23+4.1*s,166-c,2.7,2*c)}h(g,19,23,281,"LEFT     /     RIGHT                            IN    04");for(let s=0;s<51;s++)a(i,23+s*14.2,298,9,66);t.setTransform(1,0,0,1,0,864),a("#071719",0,0,1536,216);for(let s=0;s<4;s++)r(s===3?b:d,[[40,48+22*s],[138,48+22*s],[181,91+22*s],[229,91+22*s]],11);h(g,111,280,140,"GÁC MÁY","sans-serif",900),h(b,42,916,95,"NHÀ MỞ   /   H-3"),h(n,30,917,155,"GPU  •  LOCAL COMPUTE"),a(d,26,193,1482,4);const l=new Eo(e);return l.anisotropy=4,l}function J2(e,t){const n=[],d=[],g=[],b=[];function f(u,o,k,w,l,s,c=1){const v=n.length/3;for(let p=0;p<4;p++){const x=p===1||p===2?1:0,y=p>1?1:0;n.push(u,o+(y-.5)*l,k+(x-.5)*w*c),d.push(x,y),g.push(s)}b.push(v,v+1,v+2,v,v+2,v+3)}pi.forEach((u,o)=>f(-2.874,8.685,u,.864,.486,o)),f(-2.388,8.052,0,4.208,.558,4,-1);const i=new kt;i.setAttribute("position",new Je(n,3)),i.setAttribute("uv",new Je(d,2)),i.setAttribute("slot",new Je(g,1)),i.setIndex(b);const a={value:null},h=new wt({uniforms:{art:a,t:t.time,fair:t.fair,supply:t.supply,shed:t.shed},vertexShader:`attribute float slot;varying vec2 p;varying float id;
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
  }`}),r=new Ve(i,h);r.name="Gác máy · Hẻm OS",e.add(r);const m=K2();return u=>{u&&(m(t.time.value,t.deskTaps.value),t.deskSpin.value=.77*Fr(t.time.value,!0)),u&&!a.value&&(a.value=Q2()),r.visible=u}}const ec={weave:[7,"45626b"],graphite:[12,"2a3740",.3,0,4],rubber:[9,"18222a",0,0,5],carbon:[12,"0c171d",.07,0,4],key:[9,"34464d",.05,0,5],teal:[12,"427e7b",.16,0,4],alloy:[11,"a4b2ac",.79,0,3],conduit:[9,"0d8aab",.13,0,5],hot:[9,"c45121",.14,0,5],keycap:[9,"dfdbbf",.08,0,5],oak:[6,"997a54"],amber:[10,"ffc15a",0,2],ice:[10,"69e9fc",0,2],aqua:[10,"42e5a4",0,2],cool:[10,"bcfff3",0,2],plasma:[10,"dd5792",0,2],radar:[10,"0a3542",0,2],cursor:[10,"619f99",0,2],ink:[10,"0b191e",0,0,4]},bs=pi;function tc(){const t=new Float32Array(15e4),n=new Int8Array(5e4*4),d=new Uint8Array(5e4*4),g=new Int8Array(5e4*4),b=new Uint16Array(5e4*1.5),f={};let i=0,a=0;function h(x,y,M,z,S,R=-1){if(i+4>5e4)throw Error("Switch room exceeds triangle budget");if(!f[x]){const[B,X,_=0,Y=0,K=1]=ec[x]||R0[x],j=new st("#"+X).toArray().map(U=>Math.round(255*Math.sqrt(U/1.125)));f[x]=[...j,B,-K,Math.round(100*_),-Y-1]}const L=f[x],P=M[0]-y[0],T=M[1]-y[1],N=M[2]-y[2],G=z[0]-y[0],C=z[1]-y[1],I=z[2]-y[2],F=T*I-N*C,V=N*G-P*I,H=P*C-T*G,W=127/Math.sqrt(F*F+V*V+H*H),A=i*1.5;b[A]=i,b[A+1]=i+1,b[A+2]=i+2,b[A+3]=i,b[A+4]=i+2,b[A+5]=i+3;for(const B of[y,M,z,S]){const X=i*3,_=i++*4;t[X]=B[0],t[X+1]=r0.level+B[1],t[X+2]=a+B[2],n[_]=Math.round(F*W),n[_+1]=Math.round(V*W),n[_+2]=Math.round(H*W),d[_]=L[0],d[_+1]=L[1],d[_+2]=L[2],d[_+3]=L[3],g[_]=R,g[_+1]=L[4],g[_+2]=L[5],g[_+3]=L[6]}}function r(x,y,M,z,S,R,L=0,P=!1){const T=[y,M-R/2,z-S/2],N=[y,T[1],z+S/2],G=[y,M+R/2,N[2]],C=[y,G[1],T[2]];if(h(x,T,N,G,C),!L)return;const I=y+L,F=[I,T[1],T[2]],V=[I,N[1],N[2]],H=[I,G[1],G[2]],W=[I,C[1],C[2]];h(x,F,V,N,T),h(x,V,H,G,N),h(x,H,W,C,G),h(x,W,F,T,C),P&&h(x,W,H,V,F)}const m=(x,y,M,z,S,R,L)=>r(x,y-S/2,M,z,L,R,S,!0);function u(x,y,M,z,S,R){h(x,[y-S/2,M,z-R/2],[y-S/2,M,z+R/2],[y+S/2,M,z+R/2],[y+S/2,M,z-R/2])}function o(x,y,M=.006,z=8){const S=new N0(y.map(T=>new fe(...T))),{normals:R,binormals:L}=S.computeFrenetFrames(z,!1);let P;for(let T=0;T<=z;T++){const N=S.getPointAt(T/z),G=[0,1,2,3].map(C=>N.clone().addScaledVector(C%2?L[T]:R[T],C<2?M:-M).toArray());if(T)for(let C=0;C<4;C++)h(x,P[C],P[(C+1)%4],G[(C+1)%4],G[C]);P=G}}function k(x){m("graphite",-3.27,.987,0,.139,.018,.418),r("alloy",-3.341,.99,0,.411,.004,.002),u("teal",-3.27,.9962,0,.123,.401);const y=[[-1,-1],[-1,1],[1,1],[1,-1]];for(let M=0;M<5;M++)for(let z=0;z<16;){const S=M===0&&z===4?6:M===2&&z===13?3:(M===1||M===3)&&(z===0||z===14)?2:1,R=(z+S/2-8)*.025,L=-3.27+(M-2)*.024,P=.0125*S-.0011,T=i,N=y.map(([C,I])=>[L+C*.011,.9962,R+I*P]),G=y.map(([C,I])=>[L+C*.0085,1.01,R+I*(P-.002)]);for(let C=0;C<4;C++)h("key",N[C],N[(C+1)%4],G[(C+1)%4],G[C]);if(h(z===0&&M===4?"hot":S===3?"teal":M===0||M===4?"key":x%2?"keycap":"graphite",...G),u(S===1&&M<4&&M>0&&x%2?"graphite":M===4?"cursor":"keycap",L+.003,1.0104,R-.002,.0025,.004+.002*(z%3)),x!==pn.free&&M>=3&&S===1)for(let C=T;C<i;C++)g[C*4]=-5-M*16-z;z+=S}u("ice",-3.205,.9963,.167,.003,.048),m("carbon",-3.253,.98,.28,.211,.004,.131),m("graphite",-3.265,.992,.265,.096,.02,.056),m("teal",-3.277,1.005,.265,.056,.009,.05),m("ice",-3.25,1.009,.265,.018,.006,.005),m("graphite",-2.785,.988,.17,.086,.022,.169);for(let M=0;M<3;M++)m(M===1?"teal":"rubber",-2.788,.999,.12+.05*M,.047,.012,.034);o("rubber",[[-3.202,.988,.09],[-3.14,1.008,.098],[-3.053,.986,.18],[-2.84,.996,.122],[-2.787,1.002,.12]],.0046,16),o("rubber",[[-3.221,.995,.265],[-3.16,1.004,.274],[-3.084,.988,.235],[-2.836,.992,.218],[-2.787,1.002,.22]],.004,16)}function w(x){m("graphite",-2.809,1.48,0,.094,.528,.909),r("ink",-2.871,1.485,0,.873,.495,.018);for(const z of[-1,1])m("rubber",-2.864,1.485,z*.446,.029,.514,.02),m("graphite",-2.864,1.485+z*.255,0,.029,.016,.878),m("alloy",-2.865,1.484,z*.456,.026,.525,.004);r("teal",-2.88,1.225,0,.898,.015,.02),r("aqua",-2.882,1.226,.382,.032,.006);for(let z=0;z<5;z++)r("keycap",-2.882,1.226,-.41+z*.014,.008,.004);const y=x%2?-1:1,M=y*.595;m("carbon",-2.817,1.475,M,.1,.372,.221),r("radar",-2.868,1.48,M,.192,.316);for(let z=0;z<4;z++){const S=.038+.023*((x+2*z)%5);r("cursor",-2.87,1.591-.025*z,M,.17,.0025),r(z===0?"ice":"keycap",-2.87,1.602-.025*z,M-.085+S/2,S,.006)}for(let z=0;z<14;z++){const S=z*.65+x,R=.018+.041*Math.abs(Math.sin(x+z*.53));r("aqua",-2.87,1.478+.024*Math.sin(S),M+(z-6.5)*.012,.012,.008),r(z>=11?"amber":"cursor",-2.87,1.338+R/2,M+(z-6.5)*.012,.008,R)}r("amber",-2.869,1.307,M+.079,.012,.005),m("alloy",-2.75,1.398,M/2,.044,.058,.63),m("carbon",-2.748,1.462,M,.04,.264,.07),o("rubber",[[-2.804,1.32,M],[-2.792,1.23,M],[-2.747,1.138,.36*y],[-2.756,1.07,0]],.012),o("conduit",[[-2.83,1.22,-.32*y],[-2.85,1.06,-.24*y],[-2.797,1.044,.095],[-2.787,1.002,.17]],.007,16)}function l(x,y,M){const z=[[0,.046],[.025,.023],[.025,-.023],[0,-.046],[-.025,-.023],[-.025,.023],[0,0]];for(const S of["012345","12","01643","01623","5612"][x]){const[R,L]=z[S];r(M,-3.301,2.329+L,y+R,R?.009:.045,R?.039:.009)}}function s(x){const{operatorX:y,seat:M,footrest:z}=pn,S=x===1?"hot":"teal";function R(F,V=!0){let H;function W(A,B){const X=B.length;for(let _=0;_<X/2-1;_++)h(A,B[_],B[_+1],B[X-2-_],B[X-1-_])}for(const[A,B]of F){if(H)for(let X=0;X<B.length;X++){const _=(X+1)%B.length;h(A,H[X],B[X],B[_],H[_])}else W(A,B);H=B}V&&W(F[F.length-1][0],H.reverse())}const L=(F,V,H,W,A,B)=>[F,[[W,V,A-B],[W-B,V,A],[H+B,V,A],[H,V,A-B],[H,V,-A+B],[H+B,V,-A],[W-B,V,-A],[W,V,-A+B]]];function P(F,V,H,W,A,B,X,_=!1){const Y=U=>[[V-B/2,U,H-X/2],[V+B/2,U,H-X/2],[V+B/2,U,H+X/2],[V-B/2,U,H+X/2]],K=Y(W),j=Y(A);for(let U=0;U<4;U++)h(F,K[U],j[U],j[(U+1)%4],K[(U+1)%4]);_&&h(F,...j.reverse())}for(let F=0;F<5;F++){const V=F*2*Math.PI/5,H=Math.cos(V),W=Math.sin(V),A=(j,U,$)=>[y+j*H-$*W,U,W*j+$*H],[B,,X]=A(.293,0,0);P("rubber",B,X,0,.024,.056,.056,!0),P("alloy",B,X,.024,.041,.028,.028);const _=(j,U,$,Q)=>[A(j,U,-Q),A(j,U+$,-Q),A(j,U+$,Q),A(j,U,Q)],Y=_(.04,.058,.052,.03),K=_(.311,.038,.023,.02);for(let j=0;j<4;j++){const U=(j+1)%4;h(j===1?"alloy":"graphite",Y[j],Y[U],K[U],K[j])}h("rubber",...K)}const T=(F,V,H)=>L(F,V,y-H,y+H,H,.586*H);R([T("graphite",.045,.061),T("graphite",.11,.061),T("teal",.129,.052),T("carbon",.139,.047),T("carbon",.32,.047),T("alloy",.333,.032),T("alloy",M-.165,.032),T("rubber",M-.152,.056),T("graphite",M-.122,.056)],!1),m("graphite",y,M-.111,0,.23,.042,.206),m("metal",y,M-.122,.172,.018,.013,.147),m("rubber",y+.025,M-.122,.24,.081,.027,.024);const N=x===1?.026:.018;function G(F,V,H,W,A,B=0){const[,X]=L(F,V,y-H,y+W,A,.039);for(const _ of X)_[0]>y&&(_[1]-=B);return X.splice(6,0,[y,V,-A]),X.splice(2,0,[y,V,A]),[F,X]}R([G("graphite",M-.09,.188,.19,.195),G("graphite",M-.066,.22,.215,.236),G(S,M-.058,.222,.216,.239),G("rubber",M-.023,.219,.214,.237,.6*N),G("weave",M,.2,.185,.221,N)]),m("graphite",y-.182,M-.108,0,.145,.033,.078),m("alloy",y-.25,M+.032,0,.036,.304,.074),R([L("rubber",M+.076,y-.254,y-.218,.148,.014),L("weave",M+.159,y-.271,y-.18,.189,.034),L("weave",M+.287,y-.28,y-.198,.213,.033),L("weave",M+.431,y-.286,y-.218,.204,.031),L(S,M+.446,y-.286,y-.22,.202,.03),L("rubber",M+.471,y-.272,y-.237,.167,.014)]),m("graphite",y-.285,M+.273,0,.046,.268,.086),r(S,y-.311,M+.275,0,.063,.235,.007),r("rubber",y-.312,M+.3,0,.051,.132);for(let F=0;F<4;F++)r(x===F?"keycap":"graphite",y-.313,M+.347-.029*F,0,.039,.014);for(const F of[-1,1]){r("graphite",y-.296,M+.325,F*.112,.141,.119,.026);for(let V=0;V<3;V++)r("carbon",y-.297,M+.36-V*.032,F*.112,.108,.012);r("alloy",y-.298,M+.412,F*.07,.019,.024,.027)}r("alloy",y-.316,M+.171,0,.074,.021,.009);const C=y+.449;for(const F of[-1,1]){const V=.24*F;P("rubber",C,V,0,.028,.42,.065,!0);for(const H of[-1,1])P("graphite",C+H*.18,V,.028,z-.036,.046,.044)}m("graphite",C,z-.025,0,.49,.022,.56),r("mustard",C-.246,z-.025,0,.524,.006),P("rubber",C,0,z-.014,z,.486,.556);const I=[-.243,-.18,-.162,-.091,-.073,-.009,.009,.073,.091,.162,.18,.243];for(let F=1;F<I.length;F++)for(let V=-2;V<2;V++){const H=I[F-1],W=I[F];u(F%2?"rubber":"carbon",C+(H+W)/2,z,.139*(V+.5),W-H,.139);for(let A=i-4;A<i;A++){const B=Math.abs(t[3*A+2]-a),X=t[3*A]-C+.009;if(B>.1&&B<.2)for(let _=0;_<3;_++)d[A*4+_]*=1-.58*Math.exp(-((X/.144)**4))}}}function c(x){a=bs[x],m(x===2?"oak":"teal",-3.015,.948,0,.77,.06,1.5),m("graphite",-3.389,.95,0,.018,.052,1.514),r("alloy",-3.4,.956,0,1.502,.006,.003),r("mustard",-3.399,.938,-.592,.195,.012),m("graphite",-2.759,.79,0,.173,.114,1.49),m("metal",-3.326,.891,0,.066,.058,1.42);for(const S of[-1,1]){const R=S*.673;m("rubber",-3.012,.013,R,.664,.026,.1),m("metal",-3.012,.049,R,.667,.046,.088),m("metal",-3.013,.885,R,.667,.066,.058);for(const L of[-3.299,-2.737])m("graphite",L,.47,R,.061,.82,.066),m("metal",L,.113,R,.076,.089,.082)}m("teal",-2.71,1.627,0,.072,1.302,.07),m("metal",-2.71,1.043,0,.13,.13,.142),m("alloy",-2.757,1.491,0,.055,.15,.128),m("graphite",-2.977,2.315,0,.59,.089,.055),m("metal",-3.222,2.287,0,.118,.069,1.306),m(x%2?"cool":"ice",-3.222,2.249,0,.076,.017,1.263),m("black",-2.704,2.313,0,.164,.11,.16),r("graphite",-3.298,2.329,-.451,.251,.137,.027,!0),r("ink",-3.299,2.329,-.451,.231,.12),r(x===2?"aqua":"amber",-3.301,2.327,-.532,.014,.095),l(0,-.466,"cursor"),l(x+1,-.397,x===2?"aqua":"cool");for(const S of[-1,1])m("teal",-3.222,2.274,.653*S,.133,.089,.048),m("alloy",-2.759,.79,.412*S,.19,.126,.036);const y=x%2?1:-1,M=.48*y;m("graphite",-3.042,.761,M,.542,.313,.268),r("carbon",-3.322,.736,M,.226,.202,.011);for(let S=0;S<9;S++)r("key",-3.327,.659+.018*S,M,.213,.007,.005);r("alloy",-3.319,.872,M,.258,.028,.01),r("ice",-3.328,.839,M,.196,.004);for(let S=0;S<3;S++)r(S===x%3?"amber":"aqua",-3.32,.886,M-.109+.018*S,.011,.011);m("rubber",-2.962,1.034,M,.215,.112,.264),r("teal",-3.074,1.029,M,.249,.083,.006);for(let S=0;S<6;S++){const R=M-.099+.04*S;r("carbon",-3.076,1.033,R,.033,.028),r((S+x)%4?"aqua":"amber",-3.076,1.058,R,.019,.005)}for(let S=0;S<2;S++)o(S?"hot":"conduit",[[-3.074,1.033,M+(S*2-1)*.06],[-3.115,1.019,M+(S*2-1)*.075],[-3.09,.991,M+.154*y],[-2.96,.988,M+.176*y],[-2.795,.978,M+.187*y]],.006);const z=-M;if(x%2===0){m("paper",-3.16,.984,z,.275,.012,.174),u("teal",-3.074,.991,z,.026,.142);for(let S=0;S<8;S++)u("graphite",-3.111-S*.015,.991,z-.013,.003,.081+.008*(S%4));m("mustard",-3.15,.984,z-.1,.192,.012,.011)}else{m("mustard",-3.16,1.005,z,.204,.054,.125),u("ink",-3.108,1.033,z,.068,.099),u("aqua",-3.108,1.034,z,.011,.065);for(let S=0;S<3;S++)m(S?"graphite":"teal",-3.185,1.036,z+(S-1)*.029,.022,.008,.022);o("rubber",[[-3.078,1.02,z+.041],[-2.991,1.002,z+.059],[-2.968,.988,z-.092],[-3.22,.989,z-.084],[-3.23,1.004,z-.041]],.005,12)}x!==pn.free&&s(x),k(x),w(x)}function v(x){a=x*3.96,m("carbon",-3.05,.097,0,.794,.12,.84),m("teal",-3.05,2.149,0,.803,.108,.851),m("rubber",-3.05,2.224,0,.724,.048,.704),m("graphite",-2.687,1.109,0,.062,2.011,.748);for(const M of[-1,1]){for(const S of[-3.412,-2.686])m("metal",S,.021,M*.357,.119,.042,.106),m("teal",S,1.134,M*.393,.064,2.017,.058),m("alloy",S-.029,1.136,M*.434,.016,2.043,.036);const z=.343*M;m("copper",-3.383,1.095,z,.058,1.984,.053),m("carbon",-3.183,1.115,z,.08,1.966,.06),m("alloy",-3.448,1.114,z,.044,2.018,.033),m("graphite",-2.774,1.1,.412*M,.133,1.97,.05),m(M<0?"conduit":"hot",-2.761,1.1,M*.441,.054,1.968,.024);for(let S=0;S<3;S++)m("brass",-2.767,.413+.686*S,M*.429,.103,.039,.064);r("ink",-3.457,2.143,.229*M,.272,.062,.009);for(let S=0;S<5;S++)r(S<(x>0?4:2)?"ice":"key",-3.46,2.143,.229*M+(S-2)*.039,.021,.021)}for(let M=0;M<8;M++){const z=.279+M*.21;m("graphite",-3.06,z,0,.59,.169,.646),m("metal",-3.063,z-.091,0,.602,.009,.75),r("graphite",-3.443,z,0,.64,.165,.102),r("ink",-3.448,z,0,.626,.148,.006);for(const S of[-1,1]){const R=S*.331;m("copper",-3.005,z-.048,R,.242,.038,.024);for(let L=0;L<6;L++)m("alloy",-3.111+L*.043,z+.008,R,.017,.08,.013);m("teal",-3.005,z+.052,R,.254,.015,.033),r("teal",-3.466,z,S*.284,.045,.13,.025),r("alloy",-3.483,z,S*.283,.014,.08,.017),r("carbon",-3.455,z,S*.188,.116,.108,.009);for(let L=0;L<5;L++)r("key",-3.462,z+(L-2)*.018,S*.188,.11,.006,.008);for(let L=0;L<3;L++)r((L+x+M)%5?"ice":"amber",-3.464,z+.065,S*(.154+.029*L),.016,.007);m("brass",-3.402,z,S*.39,.062,.062,.048),o(S>0?"hot":"conduit",[[-3.392,z,.4*S],[-3.341,z-.028,.47*S],[-3.208,z-.046,.455*S],[-3.155,z-.019,.366*S],[-3.126,z-.044,.328*S]],.013,6)}r("key",-3.457,z,0,.232,.141,.012);for(let S=0;S<6;S++){const R=(S-2.5)*.036;r("carbon",-3.46,z+.025,R,.03,.041),r(S+M===4?"amber":"aqua",-3.464,z+.056,R,.012,.006)}for(const S of[-1,1]){const R=S*.09,L=S*.018;r("alloy",-3.475,z+.026,R,.029,.027,.017),r("alloy",-3.475,z+.026,L,.029,.027,.017),o((M+S)%2?"hot":"conduit",[[-3.472,z+.026,R],[-3.516,z,R],[-3.509,z-.063,.057*S],[-3.49,z-.025,L],[-3.472,z+.026,L]],.006,6)}}m("graphite",-3.061,1.985,0,.671,.207,.61),r("teal",-3.448,1.985,0,.6,.192,.057),r("ink",-3.463,1.985,-.12,.25,.143,.018);const y=(M,z,S)=>[M,1.985+S*Math.sin(z),.154+S*Math.cos(z)];for(let M=0;M<20;M++){const z=Math.PI*M/10,S=Math.PI*(M+1)/10;h("graphite",y(-3.45,z,.092),y(-3.45,S,.092),y(-3.478,S,.085),y(-3.478,z,.085)),h("alloy",y(-3.478,z,.085),y(-3.478,S,.085),y(-3.478,S,.077),y(-3.478,z,.077)),h("carbon",y(-3.452,z,.088),y(-3.452,S,.088),y(-3.452,S,.012),y(-3.452,z,.012)),M%2||h("teal",y(-3.456,z+.61,.073),y(-3.456,z+.94,.073),y(-3.469,z+.33,.018),y(-3.469,z,.018),-4)}r("graphite",-3.477,1.985,.154,.039,.039,.026);for(let M=-2;M<=2;M++)r("alloy",-3.481,1.985+M*.027,.154,2*Math.sqrt(.082**2-(M*.027)**2),.004,.005);for(let M=0;M<11;M++){const z=.021+.051*(.5+.5*Math.sin(M*.65+x));r(M>8?"amber":"ice",-3.464,1.934+z/2,-.216+M*.019,.012,z)}r("cursor",-3.464,2.036,-.12,.187,.009)}for(let x=0;x<bs.length;x++)c(x);for(const x of[-1,1])v(x);a=0,m("graphite",-2.694,2.327,0,.068,.084,8.112);for(const x of[-1,1])m("alloy",-2.712,2.251,3.96*x,.162,.11,.168),m(x>0?"hot":"conduit",-2.769,2.327+.019*x,.015,.022,.026,8.13);for(let x=0;x<5;x++){const y=-3.2+x*1.6;m("brass",-2.725,2.323,y,.128,.087,.042),o(x%2?"rubber":"conduit",[[-2.715,2.343,y-.8],[-2.77,2.269,y-.621],[-2.851,2.143,y],[-2.77,2.267,y+.59],[-2.715,2.343,y+.8]],.012)}const p=new kt;return p.setAttribute("position",new it(t.slice(0,i*3),3)),p.setAttribute("normal",new it(n.slice(0,i*4),4,!0)),p.setAttribute("tint",new it(d.slice(0,i*4),4)),p.setAttribute("params",new it(g.slice(0,i*4),4)),p.setIndex(new it(b.slice(0,i*1.5),1)),p.computeBoundingBox(),p.computeBoundingSphere(),p}const nc={verdigris:[12,"50837d",.32],iron:[11,"475056",.56],zinc:[11,"c6bda6",.66],amber:[10,"ffae50",0,1],opal:[10,"ffda9d",0,1],pilot:[10,"70f1df",0,2]};function oc([e,t,n=0,d=0]){return[...new st("#"+t).toArray().map(b=>Math.round(255*Math.sqrt(b/1.125))),e,Math.round(n*100),-d-1]}function wi(e){const n=new Uint16Array(49152),d=new Float32Array(3*32768),g=new Int8Array(4*32768),b=new Uint8Array(4*32768),f=new Int8Array(4*32768),i={},a=new fe,h=new fe;let r=y1,m=0;function u(p,x,y,M,z){if(m+4>32768)throw Error("Hall roof exceeds geometry budget");const S=i[p]??(i[p]=oc(nc[p]||R0[p]));a.subVectors(y,x).cross(h.subVectors(M,x)).setLength(127);const R=Math.round(a.x),L=Math.round(a.y),P=Math.round(a.z),T=m*3/2;n[T]=m,n[T+1]=m+1,n[T+2]=m+2,n[T+3]=m,n[T+4]=m+2,n[T+5]=m+3;for(const N of[x,y,M,z]){const G=m*3,C=m++*4;d[G]=N.x,d[G+1]=N.y+r,d[G+2]=N.z,g[C]=R,g[C+1]=L,g[C+2]=P,b[C]=S[0],b[C+1]=S[1],b[C+2]=S[2],b[C+3]=S[3],f[C]=f[C+1]=-1,f[C+2]=S[4],f[C+3]=S[5]}}const o=Array.from({length:8},()=>new fe),k=new fe,w=new fe,l=new fe;function s(p,x,y,M,z,S,R,L,P=L,T=!1){w.set(z-x,S-y,R-M).normalize(),z===x&&S===y?k.set(1,0,0):k.set(S-y,x-z,0).normalize(),l.crossVectors(k,w);for(let A=0;A<8;A++)(A<4?o[A].set(x,y,M):o[A].set(z,S,R)).addScaledVector(k,A%4===0||A%4===3?-L/2:L/2).addScaledVector(l,A%4<2?-P/2:P/2);const[N,G,C,I,F,V,H,W]=o;u(p,N,F,V,G),u(p,G,V,H,C),u(p,C,H,W,I),u(p,I,W,F,N),T&&(u(p,N,G,C,I),u(p,W,H,V,F))}e({box:(p,x,y,M,z,S,R)=>s(p,x,y-S/2,M,x,y+S/2,M,z,R,!0),bar:s,quad:u,ground:()=>{r=0}});const v=new kt;return v.setAttribute("position",new it(d.slice(0,3*m),3)),v.setAttribute("normal",new it(g.slice(0,4*m),4,!0)),v.setAttribute("tint",new it(b.slice(0,4*m),4)),v.setAttribute("params",new it(f.slice(0,4*m),4)),v.setIndex(new it(n.slice(0,3*m/2),1)),v.computeBoundingBox(),v.computeBoundingSphere(),v}function ac(){return wi(sc)}function sc({box:e,bar:t,quad:n,ground:d}){function g(R){t("iron",0,7.71,R,0,8.23,R,.058),e("brass",0,7.787,R,.148,.135,.148);const L=[["copper",7.73,.084],["verdigris",7.61,.248],["brass",7.51,.321],["amber",7.471,.321],["opal",7.455,.186],["brass",7.317,.139],["iron",7.288,.135]],P=(T,N)=>{const[,G,C]=L[N],I=Math.PI*T/4;return new fe(Math.sin(I)*C,G,R+Math.cos(I)*C)};for(let T=0;T<8;T++){for(let C=0;C<L.length-1;C++)n(L[C][0],P(T,C),P(T,C+1),P(T+1,C+1),P(T+1,C));const N=P(T,0),G=P(T,2);t("brass",N.x,N.y,N.z,G.x,G.y,G.z,.015)}for(let T=1;T<7;T+=2)n("copper",P(0,0),P(T,0),P(T+1,0),P(T+2,0)),n("iron",P(0,6),P(T+2,6),P(T+1,6),P(T,6));e("opal",0,7.277,R,.121,.025,.121)}const b=R=>8.228-1.121*(R/4.56)**2;for(let R=-1;R<=2;R++){const L=R*mo;for(const P of[-1,1]){const T=P*4.56;t("iron",T,7.076,L,T,8.56,L,.128,.151),e("copper",T,7.122,L,.231,.196,.281),e("verdigris",T,8.535,L,.39,.216,.272);for(let N=0;N<6;N++){const G=P*N*.76,C=P*(N+1)*.76,I=b(G),F=b(C);t("verdigris",G,I,L,C,F,L,.126,.17),t("copper",G,I-.068,L,C,F-.068,L,.03,.222),(N===1||N===2||N===4)&&t("amber",G,I-.092,L,C,F-.092,L,.029,.093),t(N%2?"iron":"rust",G,N%2?I:8.54,L,C,N%2?8.54:F,L,.053,.066),(N===2||N===4)&&(t("iron",G,I,L,G,8.56,L,.042),e("brass",G,I,L,.125,.169,.241))}}e("iron",0,8.358,L,.315,.454,.226),g(L)}for(const R of[-1,1]){const L=R*1.52;for(let P=-1;P<2;P++){const T=N=>{const G=N/10;return[L,b(L)-(.61+.072*P+.069*R)*4*G*(1-G),(P+G)*mo]};for(let N=0;N<10;N++)t("rubber",...T(N),...T(N+1),.026);e("ivory",...T(0),.09,.099,.296),P===1&&e("ivory",...T(10),.09,.099,.296)}}d();const{west:f,inner:i,north:a,outer:h,landing:r,apron:m,gallery:u,level:o,run:k,rise:w,count:l}=r0,s=1.105,c=8.565+y1;function v(R,L,P,T,N,G=!1,C=!1){t("mustard",R,o+s,L,P,o+s,T,.068),t("zinc",R,o+.564,L,P,o+.564,T,.038);for(let I=+G;I<=N-C;I++){const F=R+(P-R)*I/N,V=L+(T-L)*I/N;(F!==i||Math.abs(V)>.001)&&p(F,o,V)}}function p(R,L,P){t("verdigris",R,L,P,R,L+s,P,.055),e("iron",R,L+.057,P,.107,.154,.107),e("copper",R,L+s-.062,P,.078,.055,.078)}function x(R,L){t("metal",R,o-.188,L,R,c,L,.064),e("iron",R,c-.044,L,.243,.183,.312),e("copper",R,c-.184,L,.119,.148,.119),e("verdigris",R,o-.134,L,.178,.224,.201),e("iron",R,o+s+.147,L,.104,.302,.104),e("pilot",R,o+s+.117,L,.121,.068,.121)}const y=i-f;for(const R of[f,i])t("iron",R,o-.15,-h,R,o-.15,h,.111,.198,!0),t("rust",R,o-.248,-h,R,o-.248,h,.162,.036,!0);t("verdigris",f,o+.035,-h,f,o+.035,h,.045,.125);for(const R of[-1,1])t("mustard",i,o+.033,R*pn.end,i,o+.033,R*a,.044,.123),v(i,R*a,i,R*pn.end,5,!0,!0);v(f,-h,f,h,22);const M=94,z=2*h/M;for(let R=0;R<M;R++){const L=-h+(R+.5)*z;e(R%13===5?"iron":"metal",(f+i)/2,o-.026,L,y,.052,z-.011)}for(let R=-2;R<=2;R++){const L=R*mo;e("rust",-7.689,o-.361,L,.317,.478,.289),t("iron",-7.74,o-.363,L,i,o-.363,L,.215,.192,!0),t("verdigris",-7.79,o-1.21,L,-6.294,o-.431,L,.132,.133),e("metal",-7.78,o-1.182,L,.144,.39,.287),x(i,L)}const S=2*h/38;t("verdigris",i,o-.59,-h,i,o-.59,h,.098,.088,!0);for(let R=0;R<38;R++){const L=-h+R*S;t("rust",i,o-(R%2?.216:.59),L,i,o-(R%2?.59:.216),L+S,.057,.054),R%2&&(t("iron",f,o-.123,L,i,o-.123,L,.135,.082),R%4===3&&e("opal",i-.035,o-.643,L,.122,.033,.428))}for(const R of[-1,1]){const L=r0.bay*R,P=h-a;for(const T of[i,r])t("iron",T,c-.121,R*2*mo,T,c-.121,R*3*mo,.16,.178);for(let T=0;T<18;T++){const N=(r-i)/18;e("metal",i+N*(T+.5),o-.026,L,N-.011,.052,P)}for(const T of[a,h]){const N=R*T,G=T===h,C=G?f:i;v(C,N,r,N,G?6:4,!0,!0),t("mustard",C,o+.033,N,r,o+.033,N,.123,.044),t("iron",C,o-.143,N,r,o-.143,N,.177,.119,!0),t("verdigris",C,o-.592,N,r,o-.592,N,.1,.127,!0);for(const V of[i,r])x(V,N);const I=G?12:8,F=(r-C)/I;for(let V=0;V<I;V++){const H=C+F*V;t("rust",H,o-(V%2?.59:.192),N,H+F,o-(V%2?.192:.59),N,.061,.067),V%4===1&&e("amber",H+.5*F,o-.644,N,F*1.4,.037,.095)}for(const[V,H,W]of[["mustard",s,.068],["zinc",.564,.038]])t(V,r,o+H,N,m,u+H,N,W),t(V,m,u+H,N,4.419,u+H,N,W);for(let V=3;V<l;V+=3){const H=r+V*k,W=o-V*w;p(H,W,N)}t("iron",r-.035,o-.09,N,m,u-.11,N,.195,.123,!0),t("rust",r,o-.2,N,m,u-.2,N,.046,.172,!0),t("verdigris",r,o-.592,N,m-.15,u-.388,N,.089,.104,!0);for(let V=0;V<l;V+=3){const H=r+V*k,W=o-V*w;t("rust",H,W-.586+V*.012,N,H+k,W-w-.111,N,.064,.062),t("rust",H+k,W-w-.111,N,H+k*3-.03,W-w*3-.533+V*.012,N,.064,.062)}e("iron",m-.02,u-.245,N,.272,.43,.192),e("pilot",m+.024,u+.089,N,.079,.043,.096)}for(let T=0;T<=4;T++)e("iron",i+T*(r-i)/4,o-.134,L,.102,.161,P);for(let T=0;T<l;T++){const N=r+k*(T+.5),G=o-T*w;e("metal",N-.003,G-.029,L,k-.007,.058,P),e("mustard",N+k/2-.021,G-.019,L,.042,.046,P-.028),e("rubber",N+.043,G+.001,L,.02,.003,P-.124),T%3===2&&e("zinc",N-.047,G-.087,L,.084,.061,P)}}}function ic(){return wi(({box:e,bar:t,ground:n})=>{n();const{inner:d,level:g}=r0,{end:b,front:f}=pn,i=f-d,a=(f+d)/2;for(let h=0;h<32;h++){const r=((h+.5)/16-1)*b;e(h%4?"metal":"iron",a,g-.028,r,i,.056,b/16-.005)}e("verdigris",f,g-.255,0,.121,.45,2*b);for(const h of[-.477,-.12])e("iron",f,g+h,0,.194,.04,2*b);e("mustard",f,g+.023,0,.083,.157,2*b);for(let h=-4;h<=4;h++){const r=b*h/4;e("iron",a,g-.133,r,i,.16,.096),t("verdigris",f,g,r,f,g+1.12,r,.044),h%2===0&&(e("rust",a,g-.256,r,i,.092,.147),t("iron",d+.04,g-.586,r,f-.27,g-.154,r,.103,.089),e("opal",a,g-.407,r,.75,.037,.074))}for(let h=-1;h<=1;h++){const r=b*h;t("metal",f,g+.95,r,f,8.565+y1,r,.065),e("iron",f,8.5+y1,r,.215,.139,.235),e("copper",f,g+1.39,r,.103,.226,.105),e("pilot",f,g+1.34,r,.108,.045,.111);for(const m of[.54,1.094])h&&e(m>.7?"mustard":"zinc",a,g+m,r,i,.064,.06);h&&e("mustard",a,g+.048,r,i,.112,.053)}for(const h of[.54,1.094])e(h>.7?"mustard":"zinc",f,g+h,0,.061,.062,2*b);for(let h=0;h<3;h++)e(["copper","rubber","verdigris"][h],f+.055,g+.17+h*.08,0,.052,.054,2*b);for(const h of[-4,-2,0,2,4])e("iron",f+.061,g+.253,h,.088,.261,.058);e("iron",f+.064,g+.852,0,.08,.598,4.305),e("copper",f+.079,g+1.144,0,.123,.049,4.379)})}function rc(e){let t=903846;const n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,d=(a,h,r,m,u,o,k=1,w=n())=>e(a,h,r,m,u,o,k,w);function g(a,h,r,m,u,o,k,w){const l=a-m*.32,s=r+u*.235;if(o%3!==1){const p=1.72+k*.57;for(const x of[-1,1])d(l+x*.46,h+.638,s,.095,.649,.147),d(l+x*.46,h+.945,s,.136,.121,p);d(l,h+1.434,s,1.027,.946,p,2,k),d(l,h+1.922,s,1.102,.051,p+.057,1,k),d(l-.58,h+.99,s+p*.32,.062,1.38,.062,1,.92)}if(o%5===1||o%7===3){for(const p of[-1.04,1.04])for(const x of[-2.32,-1.52])d(a+p,h+1.292,r+x,.072,1.919,.069);d(a,h+2.256,r-1.927,2.63,.1,1.314,10,k)}const c=Math.min(7,Math.floor((h-.45)/2.781)),v=o%2?1:-1;w(v*2.74,h*.5,.452,.077,h,.073,1,.32);for(let p=0;p<c;p++){const x=h-.91-p*2.781;w(0,x-1.18,.134,5.981,.735,.175,1,k),w(0,x-.79,.246,6.02,.101,.302,1,.23),n()<.29&&w(1.47*v,x+.535,.403,2.32,.48,.06,15,n()),n()<.49&&w(2.54*v,x-.562,.468,.455,.097,.083,1,.21)}}function b(a,h,r,m,u,o){const k=a<0?1:-1,w=h<0?1:-1,l=a+k*(r*.5+.055),s=h+w*(m*.5+.055),c=Math.round(a/10.65),v=Math.round(h/10.65);u>45&&(c===-10&&v===0||c===11&&v===2||c===0&&v===8||c===3&&v===-8||c===7&&v===8)&&f(a-1.19,u+4.34,h-.77,Math.abs(a)>100);const p=u>39?6:3;if(o<.4){d(a-r*.157,u*.5,s,r*.214,u,.193,15,o),d(l,u*.5,h-m*.23,.165,u,m*.15,1,o);for(let x=p;x<u/2.81-1;x+=5)d(a,x*2.81+.2,h,r+.245,.302,m+.245,1,o)}else if(o<.69){const x=u*.77;d(l,x/2,h+m*.14,.427,x,m*.39,15,o),d(a+r*.27,u*.55,s,.4,u*.92,.222,1,o),u>30&&d(a+r*.28,u*.817,s+w*.116,.126,u*.329,.048,5,o)}else d(a,u*.62,h,r+.098,1.415,m+.1,15,o),u>29&&d(l,u*.51,h-m*.343,.199,u*1.03,.396,1,o)}function f(a,h,r,m){function u(o,k,w,l,s,c=14){m?d(a,h+k,r+o,s,l,w,c,.67):d(a+o,h+k,r,w,l,s,c,.67)}u(0,7,1.16,14,1.16),u(0,14,2.15,.52,2.05,1),u(5.8,14.87,23.3,1.184,1.26),u(-4.51,13.49,2.29,1.7,1.54,1),u(1.28,13.26,1.76,1.95,1.63,15),u(0,17.04,.607,3.44,.553),u(0,18.89,.23,.306,.21,3),u(17.37,15.566,.23,.25,.21,3),u(11.5,14.18,1.195,.291,1.49,1),u(11.5,11.35,.067,5.48,.063,1),u(11.5,8.423,.38,.46,.38,1)}function i(){const a=[[-3,-8],[6,-8],[-5,8],[1,8],[-8,2],[8,-2],[8,5]];for(let h=-8;h<=8;h++)for(let r=-8;r<=8;r++){if(Math.max(Math.abs(h),Math.abs(r))!==8)continue;const m=a.some(([c,v])=>c===h&&v===r);if(!m&&n()<.159)continue;const u=n(),o=12+19.85*h+(n()-.5)*2.3,k=18.88*r+(n()-.5)*2.1,w=11.3+n()*4.1,l=10.21+n()*4.37,s=m?89+n()*38:37+n()*43;if(m&&u<.59){for(const c of[-1,1]){const v=o+c*w*.31,p=s*(c<0?1:.874);d(v,p*.5-3,k,w*.495,p+6,l,0,u),d(v,p+1.22,k,w*.412,2.44,l*.941,15,u),d(v,p+2.531,k,w*.441,.215,l*.95,5,u),d(v,p+6.12,k,.32,7.15,.32),d(v,p+9.91,k,.369,.46,.352,3)}for(const c of[.47,.779])d(o,s*c,k,w*.19,3.8,l*.71,0,.97),d(o,s*c+1.87,k,w*.196,.159,l*.725,5,u)}else{const c=m||u>.53,v=c?.66:1;d(o,s*.5-3,k,w,s+6,l,c?12:0,u),d(o,s+1.784,k,w*v*.97,3.568,l*v*.94,15,u),(u>.48||m)&&d(o,s+3.71,k,w*v,.284,l*v,5,u),m?(d(o,s+7.708,k,w*.461,8,l*.481,12,u),d(o,s+17.658,k,.96,11.9,.961,14,u),d(o,s+24.12,k,.57,1.06,.57,3)):u<.183&&f(o,s+3.56,k,h%2===0)}}}return{home:g,service:b,distant:i}}const Wn=2*Math.PI,$0=(e,t,n)=>new fe(e,t,n),la=(e,t,n,d)=>$0(e.x+t,e.y+n,e.z+d),Dt=(e,t,n,d)=>la(e,n*Math.cos(t),d,n*Math.sin(t)),cc=[["Hẻm 12",.402,[[18.971,7.781,.87],[19.442,2.518,3.16],[15.034,7.331,2.28],[14.809,-3.758,3.21],[14.749,-12.09,2.97],[19.017,-13.68,2.81],[15.543,-10.91,2.31]]],...ar.map(([e,t,n,d],g)=>[n>0?"Cát Lái · bờ sông":"Biên Hòa",d,sr[g].map(([b,f])=>[e+n*ir,t+b,f-Qs.ground-Js])])];function lc(e,t){const[,n,d]=e,g=[],b=[],f=[],i=[],a=s=>Math.round(127*Math.min(1,Math.max(-1,s)));function h(s,c,v,p,x,y){g.push(s.x,s.y,s.z),b.push(a(c.x),a(c.y),a(c.z)),f.push(a(v),a(p),a(x),a(y))}const r=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,m=()=>r()-.5;let u=0;function o(s,c,v){let p=$0(1,0,0);for(let x=0;x<s.length;x++){const y=s[Math.min(x+1,s.length-1)].clone().sub(s[Math.max(0,x-1)]).normalize();Math.abs(y.dot(p))>.99&&(p=$0(0,0,1));const M=y.clone().cross(p).normalize();p=M.clone().cross(y).normalize();for(let z=0;z<v;z++){const S=Wn*z/v,R=p.clone().multiplyScalar(Math.cos(S)).addScaledVector(M,Math.sin(S)),L=c[x]*(1+.054*Math.cos(5*S+x*.31)+.066*u*Math.sin(3*S+x*.65)),P=s[x].clone().addScaledVector(R,L),T=g.length/3;if(h(P,R,Math.sin(S),Math.cos(S),-.68-.32*u,Math.min(.87,.26+(P.y-n)*.61)),x){const N=z+1===v?T+1-v:T+1;i.push(T-v,N-v,T,N-v,N,T)}}}}function k(s,c){const v=$0(0,1,0),p=12,x=Math.min(.37+.093*u,Math.abs(s.x+13.59)-.058);for(let y=0;y<p;y++){const M=c+y*Wn/p,z=M+Wn/p,S=Dt($0(0,0,0),(M+z)*.5,1,0),R=g.length/3;h(la(s,0,.035,0),v,0,0,-.21,.24),h(Dt(s,M,x-.036,.014),v,0,0,-.21,.82),h(Dt(s,z,x-.036,.014),v,0,0,-.21,.82),i.push(R,R+1,R+2);const L=.78+.19*Math.cos(y*7.79+u),P=.041+.013*Math.sin(M*7+.7);for(const T of[M+.009,z-.009]){const N=g.length/3;if(h(Dt(s,T,x-.061,.006),S.clone().negate(),0,0,-.45,.31),h(Dt(s,T,x-.054,P),v,0,0,-.45,L),h(Dt(s,T,x-.007,P+.007),v,0,0,-.45,L),h(Dt(s,T,x,.002),S,0,0,-.45,.32),T>M+.02)for(let G=N;G<N+3;G++)i.push(G-4,G,G+1,G+1,G-3,G-4)}}}function w(s,c,v,p,x,y){const M=Math.cos(c),z=Math.sin(c),S=g.length/3,R=v*(.17+.12*r()),L=m()*.86,P=$0(-p*M,1,-p*z).normalize(),T=$0(-z,0,M);h(s,P,0,0,x,y*.61);for(let N=-1;N<=1;N++){const G=Dt(s,c,v*(.47+.11*m()),v*(.49*p+.16)+R*(N*L+.21*Math.abs(N))),C=P.clone().addScaledVector(T,-L-.51*N).normalize();h(G.addScaledVector(T,R*N),C,N,.48,x,y)}h(Dt(s,c,v,v*p),P.addScaledVector($0(M,0,z),.53).normalize(),0,1,x,y),i.push(S,S+1,S+2,S+1,S+4,S+2,S,S+2,S+3,S+2,S+4,S+3)}for(const[s,c,v]of d){const p=n>0,x=n<0;u=.5+.5*Math.sin(s*10.71+c*(x?2.82:0));const y=p?.031+u*.023:x?.116+u*.092:.143+u*.071,M=p?.64:x?2.14:2.23,z=$0(s,x?n+Qs.ground+Js-.018:n,c),S=Wn*r(),R=p?s>17?-.23:.23:x?s>0?-.46:.46:-.3,L=x?.55*m():p?.21*m():.6,P=[0,.064,.32,.56,.77,1].map(N=>la(z,N*R+y*.23*m(),N*v,N*L+y*.23*m()));if(!x&&!p&&(P[1].x+=y*.33*Math.sin(S),P[2].z+=y*.36*Math.cos(S),k(z,S)),P.push(Dt(P[5],S,M*.144,.33*M)),o(P,[1.58,1.17,1,.92,.85,.79,.017].map(N=>y*N),p?6:10),!p)for(let N=0;N<5;N++){const G=N*2.4+S,C=y*(2.13+r());o([P[1],Dt(z,G,y*1.38,.069),Dt(z,G+.28,C*.83,.037),Dt(z,G+.31,C,-.016)],[y*.49,y*.46,y*.18,.006],5)}if(!p&&!x)for(let N=0;N<15;N++){const G=Dt(z,Wn*r(),y*1.29+r()*.125,.024);for(let C=0;C<6;C++)w(G,Wn*r(),.039+.11*r(),.13+1.4*r(),.55*r(),.49)}const T=p?6:9;for(let N=0;N<T;N++){const G=N/(T-1),C=2+3.44*G,I=P[Math.floor(C)].clone().lerp(P[Math.ceil(C)],C%1),F=S+N*2.39996+m()*.67,V=Math.sin(F+S*.53+c*.81),H=M*(.5+.47*r())*(1-.39*G)*(1+.29*V),W=(K,j,U,$)=>{const Q=Dt(K,j,U,$);if(x){const ne=Math.sign(s),D=(Q.x-s)*ne;D>.12&&(Q.x=s+ne*(.12+.17*Math.tanh((D-.12)/.17)))}return Q},A=W(I,F+m()*.86,H*.38,v*(.134+.092*m())),B=p?.39:Math.max(.33,2.14-A.y)+r()*.59+.24*V,X=W(A,F,H*.34,B),_=A.clone().lerp(I,.28),Y=A.clone().lerp(X,.24);o([I,_,Y,X],[y*.49,y*.34,y*.255,y*.135],p?4:6);for(const K of[-1,1]){const j=F+K*(.51+r()*.72),U=W(X,j,H*(.47+.17*K*V),M*(.11+.32*r()));o([X,U],[y*.166,y*.067],4);const $=p?3:4,Q=r()*.77+.14;for(let ne=0;ne<$;ne++){const D=X.clone().lerp(U,(ne+1)/$),q=j+ne*2.4+m(),O=W(D,q,M*(.13+.25*r()),M*(.04+.39*m()));o([D,O],[y*.061,.003],3);const E=p?7:14;for(let ee=0;ee<E;ee++){const ce=(ee+.14)/E,te=D.clone().lerp(O,ce),J=q+(ee%2?1:-1)*(1.68-ce*.95+m()*.86),Z=(p?.228:x?.425:.363)*(.46+.92*r())*(1+.135*V);w(te,J,Z,m()*.96-.33*ce,Q+m()*.26,.53+.23*G+.24*ce)}}}}}const l=new kt;return l.setAttribute("position",new Je(g,3)),l.setAttribute("normal",new dn(b,3,!0)),l.setAttribute("profile",new dn(f,4,!0)),l.setIndex(i),l.computeBoundingBox(),l.computeBoundingSphere(),l}function fc(e,t,n){const d=new wt({glslVersion:Un,uniforms:t,side:D0,vertexShader:`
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
  ${w1}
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
  }`}),g=n.filter(b=>b[0]==="canopy").map(b=>b.slice(1));for(const[b,f]of[["Cát Lái",0,g],...cc].entries()){if(!f[2].length)continue;const i=new Ve(lc(f,9087+b*17),d);i.name="Canopy · "+f[0],e.add(i)}}function pc(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=1536;const t=e.getContext("2d"),n=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[g,b]of n.entries())t.save(),t.translate(0,g*128),t.fillStyle=["#320f10","#042025","#041824","#211010"][g%4],t.fillRect(0,0,512,128),t.strokeStyle=t.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][g%4],t.lineWidth=4,t.strokeRect(5,6,502,116),t.font="800 76px Arial",t.textAlign="center",t.fillText(b,256,92,458),t.restore();const d=new Eo(e);return d.anisotropy=4,d.colorSpace=Pa,d}function uc(e,t,n){fc(e,t,n);const d=[],g=[];let b=47178;const f=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,i=(l,s,c,v,p,x,y,M=f())=>{d.push(l,s,c,M),g.push(v,p,x,y)},a=rc(i);function h(l,s,c,v,p){const x=f();i(l,s+.17,c,v+.14,.34,p+.14,1,x),i(l+v*.24,s+.94,c-.48,v*.31,1.56,p*.44,1,x);for(let y=0;y<2;y++){const M=l+v*.21+(y-.5)*1.06;i(M,s+2.051,c+.09,.943,.665,.75,9),i(M,s+2.409,c+.09,.994,.057,.801,1,x)}if(x>.31){const y=l+v*.3,M=c-.8,z=2+4.3*x;i(y,s+z*.5+1.68,M,.089,z,.089,1),i(y+.06,s+z+1.42,M,1.53,.132,.11,1),i(y,s+z+1.75,M,.149,.21,.151,3,x)}x>.45&&(i(l,s+.668,c+p*.46,v*.76,.83,.39,4,x),i(l,s+.668,c-p*.46,v*.79,.83,.39,4,x))}function r(l,s,c,v){h(l,s,c,6.85,6.34);const p=v>=40,x=p?l>0?-1:1:c>0?-1:1,y=p?3.43:3.165,M=f();function z(R,L,P,T,N,G,C=1,I=M){const F=(y+P)*x;p?i(l+F,L,c-R*x,G,N,T,C,I):i(l+R*x,L,c+F,T,N,G,C,I)}a.home(l,s,c,6.85,6.34,v,M,z),i(l,s*.5,c,6.91,s,6.38,6,M);for(const R of[-1,1])z(2.98*R,s*.5,.32,.14,s,.15,2),z(3.04*R,s*.5,.18,.29,s,.34);const S=Math.min(7,Math.floor((s-.45)/2.781));for(let R=0;R<S;R++){const L=s-.91-R*2.781,P=f();if(z(0,L,.24,5.99,1.64,.22,7,P),z(0,L+.86,.39,6.1,.137,.82,1),P>.33){z(0,L-.57,.86,5.96,.116,.67,1),z(0,L-.13,1.14,5.91,.82,.035,8,P),z(0,L+.294,1.14,5.91,.057,.066);for(let T=-1;T<=1;T++)z(2.91*T,L-.13,1.14,.059,.87,.062);if(P>.61){const T=.57+1.52*(P*47.33%1);z((P>.82?-1:1)*T,L-.043,1.193,.54+.51*P,.674,.051,13,P)}}if(P<.48){const T=P<.25?1.67:-1.86;z(T,L+.23,.62,1.07,.61,.534,9,P),z(T,L-.099,.607,1.11,.066,.508,1,M),z(T+(T>0?.49:-.49),L-.375,.413,.049,.557,.061,1,M)}P>.69&&R>0&&z(-.94,L+.73,.75,3.59,.25,1.29,10,P)}if(v%4===1||v%7===2){const R=s<=24||M>.61,L=R?s+1.32:s-3.72,P=R?.3:1.43;for(const T of[-2.13,2.13])z(T,L-.35,P,.115,2.46,.17,1);z(0,L,P+.18,5.62,1.405,.24,11,((v*5+3)%12+.5)/12)}}let m=0;for(const[l,s,c,v]of n)l==="rimRoof"&&r(s,c,v,m++);function u(l,s,c,v,p,x=!1){const y=f(),M=p>39;if(i(l,p*.5-3,s,c,p+6,v,0,y),a.service(l,s,c,v,p,y),M||x){if(i(l+c*.37,p*.51,s,c*.35,p*1.05,v*.49,1,y),i(l,p+1.8,s,c*.86,3.96,v*.81,0,y),i(l,p+3.9,s,c*.9,.23,v*.84,y>.52?5:1,y),y>.46)for(const z of[-1,1])i(l+z*c*.415,p*.51,s-v*.505,.34,p*1.021,.39,1,y),i(l+z*c*.44,p*.51,s+v*.505,.39,p*1.021,.39,1,y);if(x){for(let z=0;z<3;z++){const S=.68-z*.16;i(l,p+7+z*5.99,s,c*S,6,v*S,0,y),i(l,p+10+z*5.99,s,c*S+.24,.25,v*S+.24,5,y)}i(l,p+27,s,.32,10,.32,1,y),i(l,p+32.3,s,.37,.46,.37,3,y)}else h(l,p+4,s,c*.78,v*.74)}else h(l,p,s,c,v)}for(let l=-10;l<=12;l++)for(let s=-10;s<=10;s++){const c=10.65*l+1.6*(f()-.5),v=10.65*s+1.7*(f()-.5);if(c>-81&&c<89&&v>-59&&v<60)continue;const p=Math.max(Math.abs(c-6)*.77,Math.abs(v)),x=p>79,y=x&&(l===2&&s===8||l===-10&&s===1||l===-1&&s===-9||l===9&&s===-8);if(!y&&x&&f()<.49)continue;const M=y?65:Math.floor((x?13:4)+(x?10:11)*f()**1.5)*2.81;u(c,v,6.2+3.7*f(),6.7+3.3*f(),M,y)}a.distant();const o=new ao().copy(new Mt);o.setAttribute("block",new y0(new Float32Array(d),4)),o.setAttribute("span",new y0(new Float32Array(g),4)),o.instanceCount=d.length/4;const k=new wt({glslVersion:Un,uniforms:{...t,roofPrint:{value:pc()}},vertexShader:`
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
   }`}),w=new Ve(o,k);return w.name="Saigon · Distant wards",w.frustumCulled=!1,w.renderOrder=2,e.add(w),w}const{sin:An,cos:vo,hypot:xs}=Math,ki=[7,"e3ba88"],ys=[9,"fff2dd"],ws=[12,"142326"],V1=[12,"ec4533"],ks=[[7,"326669"],[7,"953832"],[7,"c6954a"],ki,[7,"344464"]];function dc(){const t=new Float32Array(98304),n=new Int8Array(4*32768),d=new Uint8Array(4*32768),g=new Int8Array(4*32768),b=new st,f=new Mt,i=new Map,a=new $e,h=new oi,r=new fe(0,1,0),m=new fe,u=new Ht,o=new fe,k=new fe,w=new fe,l=new fe;let s=0;const c=D=>Math.round(255*Math.sqrt(Math.min(1,D/1.125)));function v(D,q,O,E,ee,ce,te,J,Z){const[ae,se,ie=0]=typeof q=="string"?R0[q]:q;b.set("#"+se);const oe=c(b.r),me=c(b.g),ge=c(b.b);a.compose(w.set(O,E,ee),u,l.set(ce,te,J)),h.getNormalMatrix(a);const{position:be,normal:Le}=D.attributes;for(let Me=0;Me<D.groups.length;Me++){if(!(Z&1<<Me))continue;const{start:qe,count:Ee}=D.groups[Me];if(s+Ee>32768)throw Error("Alley detail exceeds geometry budget");for(let Ye=qe;Ye<qe+Ee;Ye++){const Ze=D.index.array[Ye];o.fromBufferAttribute(be,Ze).applyMatrix4(a),k.fromBufferAttribute(Le,Ze).applyNormalMatrix(h);const Fe=4*s;t[s*3]=o.x,t[s*3+1]=o.y,t[s*3+2]=o.z,n[Fe]=Math.round(127*k.x),n[Fe+1]=Math.round(127*k.y),n[Fe+2]=Math.round(127*k.z),d[Fe]=oe,d[Fe+1]=me,d[Fe+2]=ge,d[Fe+3]=ae,g[Fe]=g[Fe+1]=g[Fe+3]=-1,g[Fe+2]=Math.round(100*ie),s++}}}const p=1,x=2,y=4,M=8,z=16,S=32,R=z|S,L=63;function P(D,q,O,E,ee,ce,te,J=0,Z=L){u.setFromAxisAngle(m.set(1,0,0),J),v(f,D,q,O,E,ee,ce,te,Z)}function T(D,[q,O,E],[ee,ce,te],J,Z=8,ae=1,se=7){const ie=Z+":"+ae;i.has(ie)||i.set(ie,new at(ae,1,1,Z)),m.set(ee-q,ce-O,te-E);const oe=m.length();u.setFromUnitVectors(r,m.normalize()),v(i.get(ie),D,(ee+q)/2,(ce+O)/2,(te+E)/2,J,oe,J,se)}const N=(D,q,O,E,ee,ce,te,J)=>T(D,[q,O,E],[q,O+ce,E],ee,te,J);function G(D,q,O,E,ee){const ce=(te,J,Z,ae,se=18)=>T(te,[D+J,q,O],[D+J+ae,q,O],E*Z,se,1,3);ce("black",0,1,.012),ce("brass",.011,.93,.005),ce(ys,.015,.84,.003);for(let te=-6;te<=6;te++){const J=te*.36;P(te>4?V1:ws,D+.019,q+.7*E*vo(J),O+.7*E*An(J),.003,E*(te%2?.148:.225),E*.047,J,L^x)}P(V1,D+.022,q+E*.25*vo(ee),O+E*.25*An(ee),.004,E*.8,E*.061,ee),ce("black",.02,.097,.006,8)}for(let D=0;D<4;D++){const q=-13.622+8.847*D,O=15.295;P("rust",O-.091,1.903,q,.214,.022,.378),P("black",O,1.692,q,.009,.335,.276),P(D%2?"cream":"bluePaint",O+.006,1.692,q,.009,.324,.264),G(O+.01,1.736,q,.096,[.45,-1.27,1.52,-.52][D]),P("black",O+.012,1.588,q,.008,.064,.191);for(let E=-2;E<=2;E++)P(E===2?V1:"ivory",O+.017,1.588,q+.032*E,.004,.038,.023),P("black",O+.02,1.59+.006*An(E*4+D),q+.032*E,.003,.005,.014);for(const E of[-1,1])T("metal",[O-.019,1.522,q+E*.142],[O-.019,1.599,q+E*.142],.013),P("metal",O+.003,1.47,q+E*.079,.011,.036,.077),T("black",[O-.087,1.416,q+E*.051],[O-.087,1.365,q+E*.051],.026,6),T(E===1?"copper":"rubber",[O-.087,1.371,q+E*.051],[O-.165,1.26,q+E*.038],.011,5);N("metal",15.097,1.236,q,.1,.037,10),N("metal",15.097,1.986,q,.1,.037,10)}for(const D of[-12.29,-6.3,-1.127,4.186,13.033]){T("metal",[15.683,2.742,D-1.698],[15.683,2.742,D+1.698],.021,8);for(let O=-5;O<=5;O++){const E=D+.306*O,ee=(O+5)%3?"maroon":ki,ce=.012*An(O+D),te=O===5?z:O===-5?S:0;P(ee,15.683+.018,2.673+ce,E,.015,.16-2*ce,.306,0,p|x|te);for(const J of[-1,1]){const Z=.027+ce,ae=J*Math.atan2(Z,.152),se=xs(.152,Z);P(ee,15.683+.018,2.595+ce*2-Z*.5,E+J*.076,.015,.075,se,ae,p|x|M|(J*O===5?te:0)),P("linen",15.683+.027,2.563+ce*2-Z*.5,E+J*.076,.004,.01,se,ae,p)}}}const C=1.2445,I=14.708,F=5.324;P("rubber",I,C+.014,F,.229,.028,.307),P("green",I,C+.049,F,.212,.049,.284),P("green",I,C+.133,F,.158,.174,.158),T("paint",[I-.083,C+.182,F],[I+.081,C+.182,F],.129,20),G(I+.08,C+.182,F,.12,-2.14),N("brass",I,C+.301,F,.03,.031),N("metal",I,C+.33,F,.084,.051,18,1.64),N("black",I,C+.38,F,.129,.002,18),N("metal",I,C+.382,F,.112,.001,18);for(let D=0;D<3;D++){const q=13.428+.206*D,O=14.708-.038*vo(D*2);N(ys,O,C,q,.084,.013,12),N("cream",O,C+.013,q,.045,.077,12,.91),N("oil",O,C+.09,q,.037,.02,12),N("metal",O,C+.11,q,.065,.006,14),N(D===2?"copper":"metal",O,C+.116,q,.048,.063,14),N("brass",O,C+.179,q,.054,.008,14),N("black",O,C+.187,q,.017,.014),P("metal",O+.066,C+.162,q,.048,.008,.022)}for(const D of[-1,1]){for(let q=0;q<5;q++){const O=-1.127+D*(.789+.024*An(9*q)),E=14.681+.011*vo(q);P(ks[q],E,C+.03+.06*q,O,.283,.06,.522),P("navy",E+.141,C+.032+.06*q,O,.004,.009,.479),P("linen",E+.145,C+.03+.06*q,O+.138*D,.005,.06,.033)}for(let q=0;q<3;q++){const O=14.695+.041*An(q*4),E=-1.127+D*(.114+q*.134);N("wood",O,C,E,.027,.181,8),N(ks[D+1+q],O,C+.006,E,.056,.129+.017*q,10,.74)}}for(const[D,q]of[[-10,"bluePaint"],[0,"maroon"],[10,"cream"]]){const O=D===0?.59:1,E=D+(D===0?2.452:2.216),ee=(te,J,Z,ae,se,ie,oe=0)=>P(te,J,Z,E+oe*O,ae,se,ie*O,0,L^p);ee("rust",19.973,1.745,.064,.473,.358),ee("black",19.929,1.746,.047,.443,.324),ee(q,19.891,1.746,.046,.438,.307),ee("metal",19.925,1.989,.15,.022,.389),ee("black",19.863,1.851,.014,.141,.256);for(let te=-2;te<=2;te++)ee("metal",19.854,1.851+.026*te,.008,.009,.216);for(let te=0;te<3;te++){const J=1.705-.067*te,Z=E-.092*O;T("brass",[19.872,J,Z],[19.847,J,Z],.026,6,1,3),T("ivory",[19.848,J,Z],[19.838,J,Z],.017,6,1,3),ee("midnight",19.861,J,.018,.052,.179,.035),ee("paper",19.851,J,.005,.04,.161,.035),ee("black",19.847,J,.004,.006,.087+.019*te,.051-.006*te)}const ce=D===-10?2.326:2.714;T("metal",[19.959,1.992,E],[19.959,ce-.07,E],.018,6),T("metal",[19.959,ce-.079,E],[19.959,ce+.005,E-.078],.018,6),T("metal",[19.959,ce,E-.069],[19.959,ce,D+1.836],.018,6);for(const te of[2.06,ce-.138])P("rust",19.973,te,E,.079,.03,.061)}const V=s,H=[11,"aaa999",.67],W=[4,"756b62",.58],A=[1,"817e76"],B=[1,"9d9a95"],X=[1,"999386"],_=[12,"c3975e",.41],Y=p|x|y;function K(D,q,O,E,ee,ce,te){const J=Math.atan((ee-O)/(E-q));u.setFromAxisAngle(m.set(0,0,1),J),v(f,D,(q+E)/2+.005*An(J),(O+ee)/2-.005*vo(J),ce,xs(E-q,ee-O),.01,te,y)}for(const D of[!1,!0]){const q=D?15.694:18.636,O=D?1:-1;for(let E=0;E<(D?30:27);E++){const ee=E-14.5,ce=E%7===3?X:"stone",te=E===0&&D?-14.92:ee-.499,J=ee+.499;K("ash",q+O*.094,.009,q+O*.137,0,(te+J)/2,J-te);const Z=(ae,se)=>{K(ce,q-O*.101,.0315,q-O*.076,.006,ae,se),K(E%5?B:A,q-O*.076,.006,q+O*.071,.0025,ae,se),K(A,q+O*.071,.0025,q+O*.094,.009,ae,se)};if(E%3!==1){Z((te+J)/2,J-te);continue}for(const ae of[-1,1])Z(ee+ae*.408,.182),P(E%4?"metal":W,q+ae*.083,.013,ee,.022,.026,.634,0,Y|R),P(W,q,.012,ee+ae*.289,.144,.024,.055,0,y|R),P(H,q-ae*.039,.0249,ee+ae*.289,.039,.002,.012,0,y)}}const j=s;for(const D of[-6.6,-3.4,3.4,6.6]){const q=D<0?"bluePaint":"green";P("rust",19.907,1.439,D,.183,.038,1.673,0,L^p),P(H,19.822,1.435,D,.022,.041,1.689,0,L^p),P(W,19.909,2.682,D,.18,.047,1.67,0,L^p),P(q,19.824,2.662,D,.026,.069,1.69,0,L^p);for(const O of[-1,1]){const E=D+O*.688;P("rust",19.85,1.495,E,.066,.083,.052,0,L^M),P(H,19.833,1.527,E,.024,.137,.021,0,L^M),T("brass",[19.827,1.492,E],[19.812,1.492,E],.013,6,1,3)}}const U=s;for(const D of[-10,0,10]){P(W,19.929,.026,D,.115,.004,3.55,0,y|p|x|R);for(const q of[-1,1]){P(H,19.929+q*.039,.0289,D,.015,.002,3.55,0,y);const O=D+q*1.844;P("black",19.86,1.483,O+q*.084,.063,2.915,.031,0,L^p),P(H,19.84,1.483,O+q*.099,.033,2.915,.017,0,L^p),P(W,19.866,.223,O+q*.13,.095,.396,.046,0,L^p),P(D===0?"copper":_,19.837,.461,O+q*.12,.052,.08,.065,0,L^p);for(const E of[.078,.376])T("metal",[19.83,E,O+q*.13],[19.812,E,O+q*.13],.016,6,1,3)}}const $=s;for(const D of[-14.809,-5.191,-4.809,4.809,5.191])P("concrete",19.912,3.879,D,.169,.512,.192,0,x|R),P("stone",19.907,3.628,D,.188,.074,.221,0,L^p),P("stone",19.784,4.081,D,.432,.109,.231,0,x|M|R),P(W,19.821,3.747,D,.018,.149,.156,0,L^p),P(W,19.64,4.018,D,.135,.018,.156,0,L^y),T("rust",[19.854,3.705,D],[19.608,4.041,D],.042,6,1,1);const Q=[11,"bcb192",.75];P("midnight",19.923,2.222,5,.154,.424,.141),P("paint",19.835,2.222,5,.024,.401,.135);for(let D=-1;D<=1;D++)P(ws,19.82,2.286+D*.034,5,.007,.012,.093);for(const D of[-1,1]){const q=5+D*.033;T(D>0?"copper":"metal",[19.917,1.416,q],[19.917,2.015,q],.023,8,1,1),T(D>0?"copper":"metal",[19.917,2.432,q],[19.917,4.14,q],.023,8,1,1)}for(const D of[1.566,1.924,2.514,3.128,3.79,4.118])P("rubber",19.969,D,5,.062,.046,.124,0,L^p),P(Q,19.913,D,5,.056,.026,.132,0,L^p);const ne=new kt;return ne.userData.spans={fittingsEnd:V,drainsEnd:j,windowsEnd:U,doorsEnd:$},ne.setAttribute("position",new it(t.slice(0,3*s),3)),ne.setAttribute("normal",new it(n.slice(0,4*s),4,!0)),ne.setAttribute("tint",new it(d.slice(0,4*s),4)),ne.setAttribute("params",new it(g.slice(0,4*s),4)),ne.computeBoundingBox(),ne.computeBoundingSphere(),ne}function hc(){const e=[],t=[],n=[],d=[];let g=1,b=0,f=0;const i=new Map;function a(l,s,c,v,p,x,y){let M=i.get(l);M||(M=new st("#"+l).toArray().map(L=>Math.round(255*Math.sqrt(L/1.125))),i.set(l,M));const z=new fe(...p).sub(new fe(...v)),S=new fe(...y).sub(new fe(...v)),R=z.cross(S).normalize().multiplyScalar(127);for(const[L,P,T]of[v,p,x,v,x,y])e.push(b+g*L,P,f+g*T),t.push(Math.round(g*R.x),Math.round(R.y),Math.round(g*R.z),0),n.push(...M,c>.4?11:9),d.push(-1,-s,Math.round(c*100),-1)}const h="242d36",r="98a4ae",m="070c11",u="e2d7bc";function o(l,s,c,v,p,x,y=4,M=.13){const z=s-p/2,S=s+p/2,R=c-x/2,L=c+x/2;a(l,y,M,[z,R,v],[S,R,v],[S,L,v],[z,L,v])}function k(l,s,c){const v=(s+(c-1)*.5-6.5)*.032,p=.313+l*.032,x=.0158*c-.002,y=.013,M=l===0&&s===0?.826:.819,z=l===0&&s===0?"ec6631":s===13&&l===2?"3f7a7c":l===3?"344451":"1c252d",S=[[-1,1],[1,1],[1,-1],[-1,-1]],R=S.map(([P,T])=>[v+P*(x-.0025),M+.005,p+T*(y-.002)]),L=S.map(([P,T])=>[v+P*x,.8157,p+T*y]);a(z,4,.05,...R);for(let P=0;P<4;P++){const T=(P+1)%4;a(z,4,.05,L[P],L[T],R[T],R[P])}if(c===1){const P=M+.0052,T=v-.008,N=T+.004+s%3*.001;a(u,4,0,[T,P,p-.004],[N,P,p-.004],[N,P,p-.006],[T,P,p-.006])}}for(g of[1,-1]){f=10-g*3.937;for(b of[21.48,23.14,24.8,26.46]){for(let s=0;s<4;s++)for(let c=0;c<14;){const v=s===3&&c===4?6:1;k(s,c,v),c+=v}for(const s of[-1,1])o(h,s*.459,1.214,.012,.018,.55),o(r,s*.45,1.214,.013,.0016,.537,3,.78),o(h,0,1.214+s*.265,.012,.908,.019);o("111820",0,.933,.004,.722,.021);for(let s=0;s<40;s++)o("59616b",-.344+.008*s,.933,.0045,.002,.009,3,.62);for(let s=0;s<5;s++)o("77828b",.22+.027*s,.933,.0045,.015,.004,3,.6);const l=.592;for(const s of[-1,1]){o(h,l+s*.095,1.08,.137,.014,.558),o(r,l+s*.102,1.08,.1375,.002,.555,3,.72);for(const c of[.817,1.059,1.344])o(r,l+s*.095,c,.138,.008,.008,3,.79),o(m,l+s*.095,c,.1384,.004,.002)}o(m,l,1.304,.137,.159,.071);for(let s=0;s<13;s++)o(r,l-.07+s*.007,1.306,.138,.002,.045,3,.71);for(const s of[1.293,1.313])o(r,l+.047,s,.138,.046,.014,3,.75),o(m,l+.047,s,.139,.041,.01),o("bd6233",l+.047,s,.14,.034,.003);for(const s of[0,1]){const c=.952+s*.211,v=p=>[l+.0725*Math.cos(p*Math.PI/12),c+.0725*Math.sin(p*Math.PI/12),.161];for(let p=0;p<24;p+=2)a(m,6+s,.05,[l,c,.161],v(p),v(p+1),v(p+2))}}}const w=new kt;return w.setAttribute("position",new Je(e,3)),w.setAttribute("normal",new dn(t,4,!0)),w.setAttribute("tint",new On(n,4)),w.setAttribute("params",new dn(d,4)),w.computeBoundingBox(),w.computeBoundingSphere(),w}const mc=`// Projected solid angle of the nearest display in each row. The partitions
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

`,vc=`// Physical display overlay on existing program canvases. The dielectric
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
`,gc={alloy:[11,"cad3c7",.69],ink:[9,"0e151b"],cable:[9,"168fbd"],shell:[12,"738a91",.32],fiber:[9,"fca43a"],cold:[12,"1b6683",.1]};function bc([e,t,n=0,d=0]){return[...new st("#"+t).toArray().map(b=>Math.round(255*Math.sqrt(b/1.125))),e,Math.round(100*n),-1-d]}const xc=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],yc={a:[0,.04,.04,.008],g:[0,0,.04,.008],d:[0,-.04,.04,.008],b:[.02,.02,.008,.032],c:[.02,-.02,.008,.032],e:[-.02,-.02,.008,.032],f:[-.02,.02,.008,.032]};function wc(){const t=new Float32Array(189e3),n=new Int8Array(4*63e3),d=new Uint8Array(4*63e3),g=new Int8Array(4*63e3),b={};let f=0,i=0,a=0,h=1;function r(l,s,c,v,p){const x=c[0]-s[0],y=c[1]-s[1],M=(c[2]-s[2])*h,z=v[0]-s[0],S=v[1]-s[1],R=(v[2]-s[2])*h,L=y*R-M*S,P=M*z-x*R,T=x*S-y*z,N=127/Math.sqrt(L*L+P*P+T*T),G=b[l]??(b[l]=bc(gc[l]||R0[l]));for(const C of[s,c,v,s,v,p]){const I=f*3,F=f++*4;t[I]=i+C[0],t[I+1]=C[1],t[I+2]=a+C[2]*h,n[F]=Math.round(L*N),n[F+1]=Math.round(P*N),n[F+2]=Math.round(T*N),d[F]=G[0],d[F+1]=G[1],d[F+2]=G[2],d[F+3]=G[3],g[F]=-1,g[F+1]=l==="alloy"?-3:l==="shell"?-4:l==="cable"||l==="fiber"?-5:-1,g[F+2]=G[4],g[F+3]=G[5]}}function m(l,s,c,v,p,x,y=0){const M=[s-p/2,c-x/2,v],z=[s+p/2,c-x/2,v],S=[z[0],c+x/2,v],R=[M[0],S[1],v];if(r(l,M,z,S,R),!y)return;const L=v-y,P=[M[0],M[1],L],T=[z[0],z[1],L],N=[S[0],S[1],L],G=[R[0],R[1],L];r(l,M,P,T,z),r(l,z,T,N,S),r(l,S,N,G,R),r(l,R,G,P,M)}function u(l,s,c,v,p,x){let y;for(let M=0;M<=6;M++){const z=Math.PI*M/6,S=Math.cos(z),R=Math.sin(z),L=[];for(let P=0;P<5;P++){const T=P*Math.PI*.4,N=x+v*Math.cos(T);L.push([s+v*Math.sin(T),c+S*N,p+R*N])}if(y)for(let P=0;P<5;P++){const T=(P+1)%5;r(l,y[P],y[T],L[T],L[P])}y=L}}function o(l){for(const v of[.083,.135,.17]){let p,x;for(let y=0;y<=20;y++){const M=Math.PI*y/10,z=Math.cos(M),S=Math.sin(M),R=[z*v,2.524+S*v,.082],L=[z*(v+.005),2.524+S*(v+.005),.082];y&&r("alloy",p,x,L,R),p=R,x=L}}for(const v of[-1,1])m("metal",v*.06,2.524,.086,.007,.38,.006),m("black",v*.06,2.524-.187,.087,.022,.032,.094),m("black",v*.06,2.524+.187,.087,.022,.032,.094);m("midnight",-.286,2.524,.015,.154,.154,.029);for(let v=0;v<2;v++){const p=-.286+h*(v-.5)*.063;for(const x of xc[v?l%10:Math.floor(l/10)]){const[y,M,z,S]=yc[x];m("ivory",p+h*y,2.524+M,.017,z,S)}}const c=.281;m("black",c,2.524,.017,.124,.144,.034);for(let v=0;v<5;v++)m(v===4?"mustard":"alloy",c,2.524-.046+.023*v,.019,.072,.009)}function k(l,s){const c=.282+l*.173;for(let M=0;M<6;M++){const z=c-.042+.016*M;for(const S of[-.254,-.039])r(M===5?"alloy":"shell",[S-.101,z,.051],[S+.101,z,.051],[S+.101,z+.008,.066],[S-.101,z+.008,.066])}m("metal",-.146,c,.069,.012,.106,.018),m("alloy",.101,c,.079,.011,.112,.041),m("ink",.241,c+.046,.042,.21,.026,.003);const v=(s*17+l*31)%61+2;for(let M=0;M<6;M++)m(v&1<<M?"paper":"shell",.155+.025*M,c+.046,.0424,M%2?.009:.017,.018);m(l%4===0?"orange":"cream",.318,c+.046,.0424,.033,.018);const p=l%2===1,x=.1685+.049*((l>>1)%4),y=(s+(l>>1))%3===0?"fiber":"cable";m("black",x,c-.045,.055,.054,.045,.016),m("alloy",x,c-.045,.068,.032,.029,.014),m(y,x,c-.045,.096,.019,.019,.029),p&&u(y,x,c-.045-.0865,.006,.095,.0865)}for(const l of[-1,1]){a=-10+l*2.758,h=-l;for(let s=0;s<5;s++){i=21.43+1.11*s;const c=s+1+(l===1?5:0);o(c);for(let v=0;v<12;v++)k(v,c);for(const v of[-.47,.47])m("shell",v,1.454,.021,.021,2.714,.036);m("black",0,.129,.031,.751,.104,.051);for(let v=0;v<12;v++)m("metal",-.318+v*.057,.129,.034,.03,.052)}}if(f>63e3)throw Error("Edge cabinet triangle budget exceeded");const w=new kt;return w.setAttribute("position",new it(t.subarray(0,3*f),3)),w.setAttribute("normal",new it(n.subarray(0,4*f),4,!0)),w.setAttribute("tint",new it(d.subarray(0,4*f),4)),w.setAttribute("params",new it(g.subarray(0,4*f),4)),w.computeBoundingBox(),w.computeBoundingSphere(),w}const Ms=[1,.86,.73];function kc(){let e=0,t=0,n=0,d=0,g=0,b=.6,f=9,i=0;function a(h){t=n=d=g=0,b=h}return{reset(){e=0,f=9,i=0,a(.6)},step(h,r){return r?(!(h>0)||h>.12||(i=Math.max(0,i-h),b>0?b-=h:(t+=h,g++,n+=h>.024,d+=h<.019,t>=1.15&&g>=18&&(n>g*.08&&n>=3&&e<2?(i>0&&(f=Math.min(36,f*1.5)),e++,i=0,a(1.35)):e&&d>g*.97&&t>=f?(e--,i=5,a(2)):(d<=g*.97||!e)&&a(0)))),Ms[e]):(this.reset(),1)}}}const Qo=96,go=4,S0=Math.sqrt(54)+.001;function Mc({lights:e,events:t}){if(e.length>Qo)throw Error("Practical light budget exceeded");const n=new Float32Array(4*Qo),d=new Float32Array(3*Qo),g=new Float32Array(4*Qo/go),b=new Uint32Array(16384*4);let f=0;function i(){const P=T=>Math.max(0,Math.min(127,Math.floor(T/3)));b.fill(0);for(let T=0;T<e.length;T++){const N=n[4*T]+132,G=n[4*T+2]+96,C=P(N-S0),I=P(N+S0),F=P(G-S0),V=P(G+S0);for(let H=F;H<=V;H++)for(let W=C;W<=I;W++){const A=Math.max(W===0?-1/0:3*W-N,W===127?-1/0:N-3*(W+1),0),B=Math.max(H===0?-1/0:3*H-G,H===127?-1/0:G-3*(H+1),0);A*A+B*B<=S0*S0&&(b[4*(H*128+W)+(T>>5)]|=1<<(T&31))}}f++}const a=e.slice(),h=Uint8Array.from(e,(P,T)=>T),r=new Uint8Array(e.length);function m(P,T,N=0,G=1){n[4*P]=T[0],n[4*P+1]=T[1],n[4*P+2]=T[2],n[4*P+3]=T[6],d[3*P]=(T[3]+N*.86)*G,d[3*P+1]=T[4]*(1-N*.89)*G,d[3*P+2]=T[5]*(1-N*.98)*G}function u(P,T){let N=1/0,G=-1/0,C=1/0,I=-1/0;for(let H=P;H<T;H++){const[W,,A]=a[h[H]];N=Math.min(W,N),G=Math.max(W,G),C=Math.min(A,C),I=Math.max(A,I)}if(T-P<=go){const H=P/go*4;g[H]=N-S0,g[H+1]=C-S0,g[H+2]=G+S0,g[H+3]=I+S0;for(let W=P;W<T;W++){const A=h[W];r[A]=W,m(W,a[A])}return}const F=G-N>I-C?0:2;h.subarray(P,T).sort((H,W)=>a[H][F]-a[W][F]||H-W);const V=P+go*Math.ceil((T-P)/(2*go));u(P,V),u(V,T)}const o=t.filter(P=>P[0]==="courtLight").map(P=>P.slice(1)),k=t.filter(P=>P[0]==="highCourtLight").map(P=>P.slice(1));let w=!1;const l=t.filter(P=>P[0]==="careLight").map(P=>P.slice(1)),s=e.map((P,T)=>P[0]>30?T:-1).filter(P=>P>=0),c=s.slice(o.length).sort((P,T)=>e[T][0]-e[P][0]);if(s.length<Math.max(o.length,k.length)+l.length)throw Error("Missing replacement light slots");const v=t.filter(P=>P[0]==="streetLamp").map(P=>P.slice(1)),p=e.map((P,T)=>P[0]<2?T:-1).filter(P=>P>=0).sort((P,T)=>e[P][0]-e[T][0]);if(p.length<v.length)throw Error("Missing street light slots");let x=1,y=!1,M=!1;const z=t.filter(P=>P[0]==="metroLight").map(P=>P.slice(1));if(z.length>e.length)throw Error("Metro fixture budget exceeded");let S=!1;function R(){u(0,e.length),i()}R();function L({x:P,y:T=0,z:N},G,C,I,F=0){if(N>180&&z.length){if(!S){S=!0;for(let X=0;X<z.length;X++)a[X]=z[X];R()}return}if(S){S=!1;for(let X=0;X<z.length;X++)a[X]=e[X];y=!(P<1&&N>19)}const V=P<1&&N>19,H=V&&T>5.5&&T<17&&P>=-30&&P<-7.6&&N>27.5&&N<44.5,W=Math.max(0,Math.min(1,(24-P)/5,(P+2)/6,(N+14)/6,(20-N)/6)),A=W>0;let B=V!==y||A!==M||H!==w;if(B){y=V,M=A,w=H;for(let X=0;X<Math.max(o.length,k.length);X++)a[s[X]]=V&&(H?k[X]:o[X])||e[s[X]];l.forEach((X,_)=>{a[c[_]]=A?X:e[c[_]]})}for(let X=0;X<v.length;X++){const _=v[X],Y=p[X],K=F>0&&P>_[0]-14?_:e[Y];a[Y]!==K&&(B=!0,a[Y]=K)}B&&R();for(let X=0;X<v.length;X++){const _=v[X],Y=p[X];a[Y]===_&&m(r[Y],_,0,F*Math.min(1,(P-_[0]+14)/6))}x+=((G.voice===!1?0:1)-x)*(I?1:1-Math.exp(-C*9)),A&&l.forEach((X,_)=>m(r[c[_]],X,_===1?1-x:0,W))}return{positions:n,power:d,bounds:g,cells:b,get revision(){return f},update:L}}const Mi=new Set(["number1","number2","number3","number4","number5","number6","damp","stain","club-club","market-menu","market-sen","work-smr","work-micro","work-pv","work-turbine"]),zc=new Set([...Mi,"mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),Pc=(e,t)=>"./prints/"+e+"-"+t+".webp";function Sc(e,t=640){const n=document.createElement("canvas");n.width=Math.min(640,Math.max(256,t)),n.height=Math.round(n.width*252/640);const d=n.getContext("2d");n.width!==640&&d.scale(n.width/640,n.height/252);let g;function b(f,{state:i}={}){var s;const a=e.startsWith("run-copper"),h=e==="run-spur"||e==="run-back",r=i!=null&&i.relays?qr(i):"house",m=e.slice(-1),u=h||(a?(s=i==null?void 0:i.relays)==null?void 0:s.has(m):!!r),o=h?"NHÀ TRỰC":a?"H-3   /   "+m:"H-3   ·   "+Rr[r].toUpperCase(),k=h?"BANK  1    /    CONTROL":a?u?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":i!=null&&i.answered?"MẸ NGHE RỒI":u?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(g===o+k)return!1;g=o+k;const w=u?"#72ffe5":"#ff965b";d.fillStyle="#071c21",d.fillRect(0,0,640,252),d.lineWidth=6,d.strokeStyle=w,d.strokeRect(10,10,620,232);function l(c,v,p,x,y,M){d.fillStyle=y,d.font="bold "+p+"px Arial",d.textAlign="center",d.fillText(x,c,v,M)}return h&&l(100,167,122,e==="run-back"?"→":"←",w,136),l(h?390:320,125,h?83:76,o,"#f5f4d9",h?432:562),l(h?390:320,201,44,k,w,h?425:558),!0}return b(),{canvas:n,update:b,fullWidth:640}}const{sin:Re,cos:St,PI:c1,abs:bo,floor:v0}=Math,h0=c1*2,an=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),$n=e=>String(v0(e)).padStart(2,"0"),m0="#08151c",Ie="#8af4cf",A0="#65caff",Et="#fa537d",De="#ffc266",Te="#f3ebd6",yt="#87abb1",C1=["laser","mill","print","repair","matter"],Ac=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function jc(e,t=1/0){if(/^run-(spur|back|voice|copper[ABC])$/.test(e))return Sc(e,t);const n=/^run-([0-9]|1[0-5])$/.exec(e),d=e.startsWith("link-neon-m"),g=e==="club-screenOS",b=e==="club-screenFlow",f=g?ls("ident-os",228):d?ls("ident-net",145):null,i=e.startsWith("fab-")?C1.indexOf(e.slice(4)):-1;if(!d&&!n&&!g&&!b&&i<0)return null;const a=n?Number(n[1]):-1,h=document.createElement("canvas"),r=h.getContext("2d",{alpha:!1}),m=640,u=i>=0?400:b?698:g?364:350,o=g?960:m;h.width=Math.min(o,Math.max(256,t)),h.height=Math.round(h.width*u/m),r.scale(h.width/m,h.height/u);const k="ui-monospace,Menlo,Consolas,monospace",w="Arial, sans-serif",l=(_,Y,K,j,U)=>{r.fillStyle=_,r.fillRect(Y,K,j,U)};function s(_,Y,K,j,U=15,$=640,Q="left",ne=k){r.font="bold "+U+"px "+ne,r.fillStyle=_,r.textAlign=Q,r.fillText(Y,K,j,$)}function c(_,Y,K,j,U=0){r.beginPath(),r.arc(Y,K,j,0,h0),U?(r.strokeStyle=_,r.lineWidth=U,r.stroke()):(r.fillStyle=_,r.fill())}function v(_,Y,K=0){r.beginPath();for(const[j,U]of Y)r.lineTo(j,U);K?(r.lineWidth=K,r.strokeStyle=_,r.stroke()):(r.fillStyle=_,r.fill())}const p=(_,Y,K,j)=>v(_,Array.from({length:K+1},(U,$)=>j($/K,$)),Y),x=(_,Y,K,j,U,$,Q)=>p(_,2,48,ne=>[Y+j*St($+(Q-$)*ne),K+U*Re($+(Q-$)*ne)]);function y(_,Y,K,j){const U=r.createLinearGradient(0,K,0,K+j);U.addColorStop(0,_),U.addColorStop(1,Y),l(U,0,K,m,j)}function M(_,Y,K,j,U=23){for(let $=0;$<K;$+=U)l("#d1ffff19",_+$,Y,1,j);for(let $=0;$<j;$+=U)l("#d1ffff19",_,Y+$,K,1)}function z(_,Y,K,j,U,$=7){l("#97b9cc36",Y,K,j,$),l(_,Y,K,j*an(U),$)}function S(_,Y,K="MÁY  "+$n(9+a%8)){l("#14232c",0,0,m,38),l(Y,0,37,m,2),v(Y,[[13,19],[24,8],[35,19],[24,30]]),v(m0,[[20,19],[24,15],[28,19],[24,23]]),s(Te,_,46,26,18,381),s(Y,K,622,25,15,186,"right")}function R(_,Y,K,j,U,$,Q){p(_,2.3,82,ne=>[Y+ne*j,K+U*(1-an(Q*(.75+.13*Re(15*ne+$)+.1*St(33*ne+$)+.11*Re(57*ne+2*$))))])}function L(_,Y){const K=v0(131+8*St(_*.71)+5*Re(_*1.76));if(Y){S("BẾN ĐUA    /    VÒNG 03",De,"TÂN PHÚ TRUNG"),s(De,"01",24,125,70),s(Te,"LỤC BÌNH",120,98,28,180,"left",w),s(yt,"CỰ LY   1.8 km",122,127,16);for(let $=0;$<4;$++){const Q=180+$*41;s(yt,$n($+2),24,Q,20),s(Te,["HỒNG","MÈO MƯA","QUÂN","BẮC"][$],73,Q,19),s(De,"+"+(1.2+$*2.8+.28*Re(_+$)).toFixed(2),243,Q,18),l("#29515a",22,Q+9,268,1)}const U=$=>[463+106*Re(h0*$)+26*Re(3*h0*$+.31),173+93*St(h0*$)+31*Re(h0*2*$)];p("#274358",18,86,U),p(A0,2,86,U);for(let $=4;$>=0;$--)c($?Et:De,...U((_*.043-$*.048)%1),$?5:9);s(De,K+"  km/h",465,328,25,190,"center");return}y("#2a175a","#ff9165",0,174),c("#ffe384",345,131,86);for(let U=0;U<13;U++)l("#f05d68",254,76+U*8,184,1+U*.22);for(let U=0;U<49;U++){const $=12+bo(Re(U*1.57+.2)*Re(U*23))*117*Math.min(1,bo(U-25)/17);l("#271333",U*13,174-$,14,$),l("#784894",U*13,177-$,2,$);for(let Q=0;Q<$/9-1;Q++)l(Q%4?De:Et,4+13*U,172-$+Q*9,4,2)}y("#8f3363","#180f3e",173,179);for(let U=-12;U<=12;U++)v("#e68eff68",[[320+U*9,174],[320+U*78,350]],1);for(let U=0;U<13;U++){const $=(U+_*4)%13/13;l("#f5749d",0,174+176*$*$,640,1+$);for(const Q of[-1,1])l(A0,320+Q*(21+290*$*$),172+176*$*$,3+8*$,1+4*$)}const j=315+107*Re(_*.68);for(let U of[-1,1])v("#71eff4aa",[[j+22*U,271],[j+77*U,350],[j+159*U,350]]),v(m0,[[j,208],[j+53*U,277],[j+43*U,302],[j,309]]),v(Et,[[j,218],[j+48*U,275],[j+26*U,279]]),l(De,j+(U<0?-42:18),284,24,7);s(Te,"BẾN ĐUA",18,41,28,206,"left",w),s(Te,"01 / 05",621,41,24,185,"right"),s(Te,K+" km/h",618,328,24,195,"right")}function P(_,Y){if(Y){S("CORTEX    /    VOICE",Ie,"NHÀ    •    H-3"),M(20,64,600,181);for(let K=0;K<130;K++){const j=K/130,$=5+(.12+.48*Re(10*j)**2+.37*St(j*21)**2)*(18+59*bo(Re(K*73.34+_*3)));l(j<_*.15%1?Ie:"#428285",22+4.57*K,151-$,2.91,$*2)}l(De,22+594*(_*.15%1),55,2,196),s(Te,"“Mẹ ơi, con đây.”",22,302,34,422,"left",w),s(De,"00:0"+v0(_%6.667),614,302,21,113,"right")}else{S("HẺM   /   CORTEX     •   mai.h3",A0);const K=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],j=v0(_*11)%106;l("#122630",0,39,56,284),K.forEach((U,$)=>{const Q=76+30*$;s("#567179",$n($+1),14,Q,16),s([yt,A0,Et,De,Ie,Et,yt,Te][$],$===7?U.slice(0,j):U,77,Q,19,483)}),l(Ie,77+Math.min(j,K[7].length)*11.5,268,9,19),l("#18506a",0,319,640,31),s(Te,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function T(_,Y){const K=[Et,De,Ie,A0,"#aa99ff","#f789ac"];S("TẦNG SỐ    /    "+(Y?"MIX":"TRACKS"),Et,"128 BPM    •    4/4");for(let j=0;j<(Y?12:6);j++){const U=K[j%6],$=_*128/60,Q=.5+.5*St(($+j*.23)*h0/(1+j%4));if(Y){const ne=23+j*50;for(let D=0;D<19;D++)l(D<Q*9+6?D>12?Et:U:"#183742",ne,231-D*9,36,6);c("#224757",ne+17,271,18),v(Te,[[ne+17,271],[ne+17+14*Re(j),271-14*St(j)]],3),s(U,$n(j+1),ne+17,321,18,34,"center")}else{const ne=65+j*43;l("#162737",13,ne,613,39),l(U,13,ne,5,39),s(U,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][j],29,ne+25,15);for(let D=0;D<16;D++){const q=108+32*D,O=(D+2*j)%(j<3?4:3)===0||j>3&&D%7===1;if(l(O?U:"#2b3e54",q,ne+4,29,30),O)for(let E=0;E<8;E++){const ee=1+11*bo(Re(E*34+j));l("#132133a0",q+E*3+3,ne+19-ee,2,ee*2)}}l(Te,108+32*($%16),ne-2,3,43)}}}function N(_,Y,K){if(Y){S("MẠNG XÓM    /    HẺM 12",De,"4   ONLINE");const Q=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[ne,[D,q]]of Q.entries()){const O=ne%2?215:23,E=57+ne*60,ee=ne%2?De:Ie;l(ne%2?"#3d3232":"#14393a",O,E,405,52),c(ee,O+24,E+26,13),s(ee,D,O+48,E+33,15),s(Te,q,O+102,E+32,19,283,"left",w)}s(yt,"TÂN",24,332);for(let ne=0;ne<3;ne++)c(Ie,91+ne*15,326-3*Re(_*4-ne),4);return}const j=K>.5;y(j?"#231853":"#226db2",j?"#ee8587":"#ffe7a3",0,197),c(j?"#ffeeca":"#ffdc69",451,94,42),j&&c("#493065",435,85,36);for(let Q=0;Q<3;Q++){const ne=v0((Q*257+_*(6+Q))%831)-167,D=64+Q*28;l("#ffe1c6ae",ne,D,151,12),l("#ffe1c6ae",ne+26,D-12,79,12)}for(let Q=0;Q<3;Q++)for(let ne=0;ne<80;ne++){const D=129+24*Q+8*v0(3*Re(ne*.15+Q)+St(ne*.71));l(["#616594","#325678","#123d4e"][Q],ne*8,D,8,205-D)}y("#427f90","#0c263d",192,158);for(let Q=0;Q<79;Q++)l(Q%4?"#71c4b6":"#f9b57d",v0((Q*393+_*9)%640),197+Q*43%151,7+Q%27,3);const U=208+v0(53*Re(.35*_)),$=229+v0(3*Re(2*_));for(const Q of[-1,1])for(let ne=0;ne<3;ne++)l("#50262f",U+Q*(72-ne*7)-(Q<0?0:72),$+ne*6,73-ne*7,6);l("#be5132",U-13,$-34,24,34),l("#ee9361",U-7,$-47,16,14),v("#ffdf95",[[U-25,$-44],[U,$-67],[U+26,$-44]]),v(m0,[[U+6,$-16],[U+93,$-84],[U+126,$-79]],4),v(Te,[[U+126,$-79],[U+141,$+16]],1),c(Et,U+141,$+16,5),s(Te,"BẾN VẮNG",22,36,23),s(Te,"03   /   12",614,36,18,170,"right")}function G(_,Y,K,j){if(Y){S("TẢI GPU    /    RACK 02",A0,"TÂN PHÚ TRUNG"),s(Te,"GPU",23,77,18);for(let U=0;U<8;U++){const $=107+U*29,Q=an(K*(1+.037*Re(_+U)));s(Ie,$n(U+1),23,$,17),z(U<6?Ie:De,63,$-13,162,Q,13),s(Te,Math.round(100*Q)+"%",288,$,17,56,"right")}M(329,73,281,182),R(A0,329,72,281,180,_,j),R(De,329,72,281,180,_+2,K*.73),s(Te,Math.round(K*100)+"%",333,307,41),s(A0,"LOAD",606,303,22,115,"right")}else{S("MẠNG XÓM   /   MESH",Ie,"H-3   ↔   CÁT LÁI");for(let Q=-9;Q<33;Q++)v("#142c35",[[0,64+Q*26],[640,Q*26-240]],5),v("#1c3339",[[Q*32,39],[193+Q*32,350]],3);const U=Q=>[Q*640,192+83*Re(Q*6.1+1)+21*St(Q*9)];p("#357499",49,61,U),p("#18516d",46,61,U);const $=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];v(m0,$,10),v(Ie,$,4);for(let Q=0;Q<6;Q++){const ne=$[Q],D=$[Q+1],q=(_*.65+Q*.27)%1;c(Te,ne[0]+(D[0]-ne[0])*q,ne[1]+(D[1]-ne[1])*q,4)}for(const[Q,[ne,D]]of $.entries())c(m0,ne,D,13),c(Q%2?De:Ie,ne,D,7),s(Te,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][Q],ne,D-20,16,90,"center");l(m0,22,299,234,37),s(Ie,"7 NODES   •   MESH",33,325,17)}}function C(_,Y,K){if(S("XƯỞNG MỞ    /    "+(Y?"JOBS":"CAD   293"),De),Y)for(const[j,U]of C1.entries()){const $=an(K[U]),Q=83+j*54;s(yt,$n(j+1),20,Q,18),s(Te,Ac[j],69,Q,19,174),z($===1?Ie:De,246,Q-12,240,$,13),s($?Ie:yt,$?Math.round($*100)+"%":"WAIT",609,Q,18,101,"right")}else{M(8,41,640,320);for(let j=0;j<13;j++){const U=226-j*7,$=_*.32+j*.028;p(j===12?Te:j%4?"#367784":A0,1.8,88,(Q,ne)=>{const D=ne%8<4?122:148;return[281+St($+h0*Q)*D,U+Re($+h0*Q)*D*.51]}),x(j===12?Te:De,281,U-17,51,27,0,h0)}s(De,"ROTOR",479,103,27),s(yt,"11 FINS",482,135,17),s(Te,"Ø 458",482,167,19),v(De,[[399,146],[430,182],[476,182]],2),s(yt,"ISO    /    Z+",24,328,16)}}function I(_,Y){if(S("TUTOR    /    "+(Y?"PHẢN HỒI":"HÌNH HỌC"),Y?Ie:De),Y){const K=[[106,138],[316,138],[525,138]];v(yt,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let j=0;j<3;j++){const U=(_*.18+j/3)%1,$=106+Math.min(419,Math.max(0,Math.min(U*1088,1088-U*1088-125))),Q=138+Math.min(125,Math.max(0,Math.min(U*1088-419,1088-U*1088)));c(De,$,Q,7)}for(const[j,[U,$]]of K.entries())c(m0,U,$,58),c(Ie,U,$,55,3),s(Te,["SENSE","COMPARE","ACT"][j],U,$+7,18,94,"center");s(Ie,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{y("#502c58","#c86254",39,312),c("#ffb467",336,188,120);const K=156+Re(2*_)*42;v("#d6765d",[[282,197],[405,K-23],[343,225]]),v("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),v("#733859",[[246,179],[303,146],[365,226]]),v("#fff1c1",[[243,191],[248,103],[299,187]]),v("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),v(Te,[[301,221],[516,K-41],[419,K+57],[359,246]]),v("#eeb591",[[299,223],[518,K-42],[359,245]]),s(Te,"HẠC GIẤY",20,319,23),s(Te,"08 / 12",618,319,19,180,"right")}}function F(_,Y){S("QUỸ ĐẠO   /   "+(Y?"TRACKING":"FLIGHT"),Et);for(let U=0;U<82;U++)l(U%3?yt:Te,U*31.71%640,42+(U*227+_*(8+U%18))%309,2,2);const K=314+177*St(_*.7),j=194+90*Re(_*.7);for(let U=0;U<4;U++)x(U===2?Ie:"#27576a",314,194,89+44*U,44+23*U,0,h0);c("#4676ae",314,194,50),c("#192548",333,199,41),c(De,314+133*St(_),194+67*Re(_),12),Y?(v(Ie,[[0,j],[640,j]],1),v(Ie,[[K,39],[K,350]],1),c(Te,K,j,14,2),s(Ie,"X  "+v0(K),22,304,18),s(Ie,"Y  "+v0(j),22,328,18)):(r.save(),r.translate(K,j),r.rotate(Math.atan2(90*St(.7*_),-177*Re(.7*_))),v(Et,[[-12,-5],[-44,0],[-12,6]]),v(Te,[[-23,-17],[28,0],[-23,17],[-10,0]]),c(m0,3,0,5),r.restore(),s(Te,"01",20,79,25),z(Et,65,63,116,.72+.12*Re(_),16))}function V(_,Y,K){y("#174346","#111525",0,u),r.save(),r.translate(376,189),r.rotate(-.41),r.scale(1,.79);for(let U=0;U<24;U++){const $=_*.071+U*.123,Q=45+U*8;x(U%4?"#598987":"#dd985e",0,0,Q,Q,$,$+4.54),c(U%6?Ie:De,Q*St($),Q*Re($),U%3?1:3)}r.restore(),S("HẺM / OS    4.7.1",Ie,K?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),r.drawImage(f,467,110,155,71);const j=["Dispatch","Power","Mesh","Cortex","Files"];for(let U=0;U<5;U++){const $=74+U*56;l("#0c1e28",21,$-18,36,31),U?U===4?v(De,[[27,$-10],[35,$-10],[38,$-7],[51,$-7],[51,$+6],[27,$+6]]):c(U===1?De:Ie,39,$-2,9,2):v(Ie,[[30,$-10],[38,$-4],[30,$+3]],2),s(Te,j[U],39,$+27,12,74,"center")}if(l("#07151bf2",99,77,352,214),l("#284048",99,77,352,31),l(De,99,77,4,31),s(Te,K?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),s(yt,"×",431,100,18),s(Te,K?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",w),K){s(Ie,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let U=0;U<72;U++){const $=3+27*bo(Re(U*43.7)*Re(U*.18));l(U<72*(_%7)/7?De:Ie,124+4*U,232-$,2.2,2*$)}}else s(Ie,"H-3    •    08 GPU",121,189,18),z(De,122,216,252,Y,18),s(Te,Math.round(100*Y)+"%",422,233,17,44,"right"),s(yt,"CÀ PHÊ NET    /    MÁY 03",122,267,14);l(m0,0,330,640,34),s(yt,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),s(Ie,"GPU   "+Math.round(100*Y)+"%",621,352,15,179,"right")}function H(_,Y){S("TÂN PHÚ TRUNG",Ie,"H-3"),s(Te,"LOOP  01",320,119,41,580,"center");for(let K=0;K<2;K++){const j=166+K*309,U=K?Et:Ie,$=26+(K?11:3)*Y+.32*Re(_*.51+K)*Y;c("#253844",j,312,116,20),x(U,j,312,116,116,c1*.75,c1*(.75+$/50*1.5));for(let Q=0;Q<31;Q++){const ne=c1*(.75+Q*.05);v(yt,[[j+94*St(ne),312+94*Re(ne)],[j+101*St(ne),312+101*Re(ne)]],2)}s(Te,$.toFixed(1)+"°",j,328,46,186,"center"),s(U,K?"RETURN":"FLOW",j,493,30,240,"center")}z(Ie,47,558,546,Y,20),s(Te,Y>.01?"COOLANT   •   "+Math.round(100*Y)+"%":"STANDBY",320,642,33,565,"center")}const W=i<0?null:Nr(e);function A(_,Y){if(r.drawImage(W,0,0),!Y)return;const K=i%2?"#ffc044":"#85f1cd";l("#112627",20,209,345,129);for(let $=0;$<10;$++)z(K,31+$*30,231,23,Y*10-$,40);s("#ffeac1",Y===1?"DONE":Math.floor(Y*100)+"%",30,328,31);const j=278-131*Y,U=492+58*St(_*1.9);l(K,390,j,208,2),c(K,U,j,6),c(K,U,j,13,2)}const B=[L,P,T,N,G,C,I,F];function X(_=0,Y={}){var j;const K=an(Y.rack??Y.supply??1);if(i>=0){A(_,an((j=Y.fab)==null?void 0:j[C1[i]]));return}if(l(m0,0,0,m,u),d){M(0,0,m,u);const U=Y.net,$=e.endsWith("meter"),Q=$?U==null?void 0:U.fiber:U==null?void 0:U.ready;if(S($?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",Q?Ie:De,$?"TÂN   /   03":"VỆ TINH"),$){r.drawImage(f,475,51,138,63);const ne=(U==null?void 0:U.repair)||0;p(De,4,80,D=>[38+D*554,105+D*48+6*Re(D*40+_)+(D>.48&&ne<2?100:0)]),s(Te,["LOS","BREAK  84m","TEST","LINK  OK"][ne],32,310,54,572)}else{for(let ne=0;ne<4;ne++)x(yt,164,194,36+ne*29,36+ne*29,0,h0);v(yt,[[39,194],[289,194]],2),v(yt,[[164,69],[164,319]],2);for(let ne=0;ne<7;ne++)c(ne?A0:Ie,40+(((U==null?void 0:U.pass)||0)*250+ne*38)%250,100+(ne*66+79)%183,ne?5:11);s(De,"MÂY  "+((U==null?void 0:U.number)||317),326,113,36),s(Te,(U==null?void 0:U.path)||"Satellite",326,180,43),s(Ie,(U==null?void 0:U.status)||"TRACKING",326,226,22,289),s(yt,"AUTO  /  H-3",326,298,17),r.drawImage(f,481,258,138,63)}return}if(g?V(_,K,Y.home):b?H(_,K):a%8===5?C(_,a>=8,Y.fab||{}):a%8===3?N(_,a>=8,an(Y.night)):B[a%8](_,a>=8,K,an(Y.supply??K)),Y.net&&(n||g)){const U=Y.net;l(m0,m-227,u-31,227,31),s(U.ready?Ie:Et,U.path.toUpperCase()+(U.ready?"   "+U.delay+" ms":"   LAN"),m-14,u-9,17,203,"right")}}return X(),{canvas:h,update:X,fullWidth:o}}const G0=new fe,zi=e=>e===2?1:e===1?2:4;function Tc(e,t){if(e.width<=t)return e;const n=document.createElement("canvas");n.width=t,n.height=Math.max(1,Math.round(t*e.height/e.width));const d=n.getContext("2d");return d.imageSmoothingQuality="high",d.drawImage(e,0,0,n.width,n.height),e.width=e.height=0,n}function Lc(e,t){const n=new Map,d=[],g=[],b=[];let f,i,a,h=0,r,m,u,o;const k=(P,T)=>t.capture?1/0:P.coarse?T>736?2048:T>330?768:T>156?384:192:T>290?2048:T>125?768:T>50?384:192,w=(P,T,N)=>!P.tex||T>P.width&&N>P.width*.6&&(!P.model||P.tex.image.width<P.model.fullWidth);function l(P){var T,N;P.pending=null,P.tex&&(P.tex.dispose(),P.photo?(N=(T=P.tex.image).close)==null||N.call(T):P.tex.image.width=P.tex.image.height=0,h-=P.bytes,P.tex=P.model=null,P.slot.value=null)}function s(P,T,N,G=!1){P.tex=new Eo(T),P.tex.anisotropy=4,P.width=N,P.slot.value=P.tex,P.photo=G,P.bytes=T.width*T.height*4,h+=P.bytes,P.updated=-1/0}async function c(P){if(typeof createImageBitmap=="function"){const N=await fetch(P);if(!N.ok)throw Error("Unavailable print");return createImageBitmap(await N.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const T=new Image;return T.decoding="async",T.src=P,await T.decode(),T}function v(P,T){var G;if(((G=P.pending)==null?void 0:G.width)>=T)return;const N={width:T};P.pending=N,c(Pc(P.name,T)).then(C=>{var I;if(P.pending!==N){(I=C.close)==null||I.call(C);return}l(P),s(P,C,T,!0)}).catch(()=>{P.pending===N&&(P.pending=null,P.fallback=!0)})}function p(P,T){var C;const{name:N}=P;P.tex&&l(P),P.model=N.startsWith("nine-")?rr(N,T):jc(N,T);const G=((C=P.model)==null?void 0:C.canvas)??Tc(e(N,T),T);s(P,G,T)}function x(P,T){if(P.model&&(P.updated===-1/0||f<P.updated||T<14&&f-P.updated>(T<4?.083:.204))){const{home:N}=P;P.updated=f,P.model.update(f,{...a,home:N})!==!1&&(P.tex.needsUpdate=!0)}}function y(P,T,N){const G=T+(T==="club-screenOS"&&N?"@home":"");n.has(G)||n.set(G,{name:T,home:N,slot:{value:null},last:-1});const C=n.get(G),I=!t.capture&&typeof Image<"u"&&Image.prototype.decode&&zc.has(T);C.baked=I,C.coarse=I&&!Mi.has(T),P.material.uniforms.print=C.slot;const F=P.geometry.parameters.width,V=new fe(0,0,1).applyQuaternion(P.quaternion);P.updateMatrix(),P.matrixAutoUpdate=!1,P.geometry.computeBoundingBox();const H=new mn().copy(P.geometry.boundingBox).applyMatrix4(P.matrix).expandByScalar(.01);d.push({mesh:P,entry:C,span:F,forward:V,position:P.position,box:H}),P.onBeforeRender=(W,A,B)=>{if(G0.subVectors(B.position,P.position),B!==u&&G0.dot(V)<0)return;const X=Math.max(.1,G0.length()),_=(B===u?o:null)??W.domElement.height,Y=F*_*B.projectionMatrix.elements[5]/(2*X),K=C,j=k(K,Y);if(K.last=i,w(K,j,Y)){if(K.baked&&!K.fallback){v(K,j);return}r?K.queued!==i?(K.queued=i,K.score=Y,K.wanted=j,g.push(K)):Y>K.score&&(K.score=Y,K.wanted=j):p(K,j)}x(K,X)}}function M(P,T,N){u=P,o=T;for(let G=0;G<d.length;G++){const{mesh:C,forward:I,position:F,box:V}=d[G];C.visible=G0.subVectors(P.position,F).dot(I)>=-.001&&!(N!=null&&N.hides(V))}}function z(P,T){if(b.length=0,!P)return;const N=r.domElement.height*T.projectionMatrix.elements[5]*.5,G=Math.sin(P.exit),C=Math.cos(P.exit),I=new Map;for(const{entry:F,span:V,forward:H,position:W}of d){G0.set(P.x-W.x,1.65-W.y,P.z-W.z);const A=G0.length();if(A>68||G0.dot(H)<-2.7||A>12&&G*G0.x+C*G0.z<A*.4-3.25)continue;const B=V*N/Math.max(1,A-1);if(B<(A<14?10:A<42?24:30))continue;const X=I.get(F);X?(X.px=Math.max(B,X.px),X.dist=Math.min(A,X.dist)):I.set(F,{e:F,px:B,dist:A})}for(const F of I.values()){const{e:V,px:H,dist:W}=F;V.berth=P,V.priority=H+(W<14?180:0);const A=H<102?192:H<204?384:H<425?768:2048;F.width=Math.min(k(V,H),A),w(V,F.width,H)&&b.push(F)}b.sort((F,V)=>F.e.priority-V.e.priority)}function S(P,T,N,G,C){var V;if(i=P,f=T,a=N,u=null,r=t.capture?null:G,!r)return;const I=(V=t.body)==null?void 0:V.bike,F=I!=null&&I.sky&&(I.phase==="down"||I.phase==="dismount")?I.to:null;m!==F&&(m=F,z(F,C)),F&&I.phase==="dismount"&&(b.length=0)}function R(){var N;if(!g.length&&!b.length)return;g.length>1&&g.sort((G,C)=>C.score-G.score);const P=performance.now()+(t.tier===0?1.6:2.5);let T=0;for(let G=0;G<4;G++){let C,I;if(T<g.length)C=g[T++],I=C.wanted;else if(b.length){const F=b.pop();if(C=F.e,I=F.width,!w(C,I,F.px))continue;if(C.baked&&!C.fallback){v(C,I);continue}}else break;if(p(C,I),x(C,0),(N=r.initTexture)==null||N.call(r,C.tex),performance.now()>=P)break}g.length=0}function L(P=!1){if(P){g.length=b.length=0,m=r=null;for(const I of n.values())l(I),I.queued=-1;return}r&&R();const T=[14,32,60][t.tier]*1048576;if(h<=T)return;const N=i-zi(t.tier),G=I=>m&&I.berth===m?I.priority:0,C=[...n.values()].filter(I=>I.tex&&I.last<=N).sort((I,F)=>G(I)-G(F)||I.last-F.last);for(const I of C)if(l(I),h<=T)break}return{bind:y,begin:S,face:M,trim:L}}function Ic(e,t,n,d,g,b){const f=[[-1.145,[[-29.33,2.92,3],[-31.08,-.83,3],[-30.74,-.38,2],[-28.17,.46,1],[-30.47,-5.28,5],[-31.24,-8.37,4],[-31.67,-12.77,3],[-29.16,1.93,0],[-28.94,5.42,1]]],[-.53,[[155.32,221.1,1],[155.98,220.41,2],[159.52,216.92,5],[159.64,224.73,4],[158.97,225.15,3],[159.24,227.41,2],[159.12,232.54,3],[156.11,218.6,0],[157.53,221.68,0]]]],i=new e.ShaderMaterial({uniforms:{clock:d,sun:g,sunlight:b},side:e.DoubleSide,vertexShader:`attribute vec4 tint;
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
   }`});let a=31828;const h=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,{sin:r,cos:m,PI:u}=Math,o=[];for(const[k,w]of f){let x=function(z,S,R,L,P,T,N){const G=new e.Color(T),C=L*(N?.209:.357),I=r(R),F=m(R),V=l.length/3;for(let H=0;H<6;H++){const W=H/5,A=Math.pow(W,.77),B=C*(.019+r(u*A)**.67),X=N?.009*r(W*u):Math.sin(A*u*.55)*L*P;for(let _=-1;_<=1;_++){const Y=k+.004+X+Math.abs(_)*.147*B-.081*L*W*W,K=L*(W-.063*_*_);l.push(z+I*K+B*_*F,Y,S+F*K-B*_*I);const j=.24+.76*A;if(s.push(G.r*j,G.g*j,G.b*j,p),c.push(_,A),_>-1&&H){const U=V+3*H+_+1;v.push(U-4,U-1,U,U-4,U,U-3)}}}};const l=[],s=[],c=[],v=[];let p=0;for(const[z,S,R]of w){p=h()*18;for(let L=0;L<R;L++){const P=L*2.4,T=.174*Math.sqrt(L),N=z+r(P)*T,G=S+m(P)*T;for(let C=0;C<7;C++){const I=.079+h()*.086;x(N,G,2.4*C+p+.24*h(),I,.21+.63*h(),[7574579,5733172,5794597,3296295,9547089][Math.floor(5*h())],!1)}}for(let L=0;L<8;L++)x(z+(h()-.5)*1.69,S+(h()-.5)*1.74,h()*u*2,.061+.093*h(),0,L%3?9987121:13928759,!0)}const y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(l,3)),y.setAttribute("tint",new e.Float32BufferAttribute(s,4)),y.setAttribute("uv",new e.Float32BufferAttribute(c,2)),y.setIndex(v),y.computeVertexNormals(),y.computeBoundingSphere(),y.boundingSphere.radius+=.24;const M=new e.Mesh(y,i);M.name="Lục bình",t.add(M),o.push(M)}return k=>{for(const w of o){const l=w.geometry.boundingSphere;w.visible=k.position.distanceToSquared(l.center)<(l.radius+35)**2}}}const P1=`
float rainClock(vec2 cell,float t,out float rate){
 float seed=hash21(cell);
 rate=1.26+.91*seed;
 return 13.*seed+t*rate;
}
vec2 rainSite(vec2 cell,float hit){
 vec2 seed=vec2(hash21(cell+hit),hash21(cell-5.7-hit));
 return .5+(seed-.5)*.49;
}
`,Fc=`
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
`;function qc(e){const t=[];function n(d,g,b,f,i,a){const h=d%2?2.7:2.3;for(let r=Math.floor(f*h);r<Math.ceil(i*h);r++)for(let m=Math.floor(g*h);m<Math.ceil(b*h);m++){const u=(m+.5)/h,o=(r+.5)/h;u<g||u>=b||o<f||o>=i||a!=null&&a(u,o)||t.push(m,r,d)}}return e?(n(0,-34.1,-25.8,-7.2,19.45,(d,g)=>d>-28.21&&g>4.95&&g<14.28),n(1,-28.21,-25.8,4.95,14.28),n(1,-25.8,-21.16,4.9,14.28)):(n(2,154.5,160.46,212.74,235.32),n(3,139.32,154.5,213.85,231.25)),new Int16Array(t)}function Rc(e,t,n,d){const g=n(t,"in vec3 glint;in float strength,trail;out vec4 col;void main(){col=vec4(glint,strength*4.*trail*(1.-trail));}",d+P1+w1+Fc,{depthTest:!0,transparent:!0,blending:Fo});function b(a){const h=new ao,r=qc(a);h.setAttribute("position",new Je([0,1,0,1,1,0,0,2,0,1,2,0,0,0,0,1,0,0],3)),h.setAttribute("impact",new y0(r,3)),h.instanceCount=r.length/3,h.boundingSphere=new hn(a?new fe(-28,6,6):new fe(150,6,224),20);const m=new Sa(h,g);return m.name=a?"Cát Lái · rain":"Biên Hòa · rain",m.renderOrder=3,e.add(m),m}const f=b(!0),i=b(!1);return()=>{const{x:a,z:h}=t.eye.value,r=t.rain.value>.002;f.visible=r&&a<-5&&a>-50&&h>-25&&h<38,i.visible=r&&a>121&&a<179&&h>194&&h<254}}const Nc=new mn(new fe(-55.064,-1.151,-80),new fe(-25,-1.144,80)),Dc=new mn(new fe(154.5,-.531,203.5),new fe(164.5,-.529,240.5));function Bc(e,t){const{x:n,y:d,z:g}=e.position;return d>10||d<=-.52?null:n<-17.2&&n>-40&&g>-19&&g<15.2&&t.intersectsBox(Nc)?-1.145:n>135&&n<155&&g>211&&g<233&&t.intersectsBox(Dc)?-.53:null}const Vc=new mn(new fe(-28.23,-.012,4.64),new fe(-25.4,.016,14.41)),Cc=new mn(new fe(-25.6,-.012,-19),new fe(-13,.016,21)),Ec=new mn(new fe(135,-.012,207),new fe(154.52,.016,238));function Uc(e,t){return t===null?!1:t<-1?e.intersectsBox(Vc)||e.intersectsBox(Cc):e.intersectsBox(Ec)}function Oc(e,t,n){return Math.min([.19,.235,.28][n],Math.sqrt([48e3,96e3,147456][n]/(e*t)))}function Hc(e,t,n,d){const g=new ao;g.setAttribute("position",new Je([0,0,0,1,0,0],3));const b=n(t,`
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
  }`,{depthTest:!0,transparent:!0,blending:Fo}),f=new Sa(g,b);return f.name="Skyway · rain",f.frustumCulled=!1,f.renderOrder=3,e.add(f),()=>(f.visible=t.rain.value>.002&&t.eye.value.y>15,f.visible&&(g.instanceCount=t.quality.value>1.5?8192:t.quality.value>.5?5376:3072),f.visible)}function Gc(e,t,n,d,g){const b=new Rt;b.name="Street rain and bathroom plumbing",e.add(b);function f(k,w){const l=[];for(let v=0;v<k;v++){let p,x,y=d();if(w){let M=d()*6.2832,z=Math.sqrt(d())*.119;p=z*Math.cos(M),x=z*Math.sin(M)}else v%3===0?(p=3+d()*27,x=-24.07-d()*16):(p=15.45+d()*3.52,x=-14.89+d()*29.73);l.push(p,y,x,p,y,x)}if(!w)for(const v of g2)for(let p=0;p<184;p++){const x=p<108?0:1,y=-(p+.5)/184;l.push(x,y,v,x,y,v)}const s=new kt;s.setAttribute("position",new Je(l,3));const c=new Sa(s,n(t,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",g+P1+`uniform float rain,shower;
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
      const float H=${ds}-.035;
      const float V=.88;
      float fall=2.*H/(V+sqrt(V*V+19.62*H));
      if(position.x<.5){
       float age=max(0.,fract(id*.618+time/fall)*fall-.013*tip);
       float u=age/fall;
       p=vec3(mix(${b2},${hs},u),${ds}-age*(V+4.905*age),position.z);
       p.xz+=radial*q*(.036+.055*u*u)*(.5+.5*flow);
       strength=(.23+.33*q)*flow;
      }else{
       float vy=.35+1.48*q,period=2.*vy/9.81;
       float age=max(0.,fract(id*.382+time/period)*period-.007*tip);
       vec2 hit=vec2(${hs},position.z)+radial*(.033+age*(.26+.64*fract(7.83*id)));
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
   }`,{depthTest:!0,transparent:!0,blending:Fo}));return c.frustumCulled=!1,c.renderOrder=3,b.add(c),c}const i=f(7100,!1),a=f(1220,!0),h=new kt,r=[];for(let k=0;k<72;k++)r.push(d(),d(),d());h.setAttribute("position",new Je(r,3));const m=new ai(h,n(t,`in float alpha;in vec3 tint;out vec4 col;void main(){
   vec2 p=gl_PointCoord-.5;
   float r=dot(p,p);
   col=vec4(tint,alpha*(1.-smoothstep(.0,.245,r)));
  }`,`uniform float time,night,rain;out float alpha;out vec3 tint;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   float pulse=.5+.5*sin(5.2*h-3.2*time);
   vec3 pos=vec3(${r1.join(",")})+vec3(.149*cos(a)*position.x+h*h*(.16+.155*rain),
     .033+h*(.86+.14*pulse),.14*sin(a)*position.x+.065*sin(time*2.+a+h*3.2)+h*.109*cos(time*2.3+h));
   tint=mix(vec3(.88,.82,.71),vec3(1.,.54,.32),night);
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.066*(.69+.7*pulse)*(1.-h)*smoothstep(0.,.1,h)*smoothstep(.15,.77,gl_Position.w);
   alpha*=1.-smoothstep(4.,9.,gl_Position.w);
  }`,{depthTest:!0,transparent:!0,blending:Fo}));m.frustumCulled=!1,m.renderOrder=3,b.add(m);const u=Rc(b,t,n,g),o=Hc(b,t,n,g);return{group:b,update(){u();const k=o();i.visible=t.rain.value>.002&&!k,a.visible=t.shower.value>.01}}}function _c(e=[]){const t=new $e,n=new fe,d=new fe,g=new fe,b=new fe,f={metres:6,halfSpan:0,strength:0,subject:null};let i=null,a,h=6,r=0,m=null,u=0,o=0,k=0,w=0;function l(s,c,v,p){const{mesh:x,rig:y}=s;if(!x.visible||s.low)return;const M=x.position;if((M.x-c.position.x)**2+(M.z-c.position.z)**2>12.25)return;x.updateWorldMatrix(!0,!1),t.multiplyMatrices(x.matrixWorld,y[2]).premultiply(c.matrixWorldInverse),d.set(-.031,.103,-.0899).applyMatrix4(t),g.set(.031,.103,-.0899).applyMatrix4(t),n.addVectors(d,g).multiplyScalar(.5);const S=-n.z;if(S<.26||S>(v?3.45:1.9))return;const R=t.elements;if(n.x*R[8]+n.y*R[9]+n.z*R[10]<.06*S)return;const L=c.projectionMatrix.elements,P=n.x*L[0]/S,T=n.y*L[5]/S,N=Math.hypot(P,T);if(v?Math.abs(P)>.84||Math.abs(T)>.82:N>p)return;const G=N+.07*S-(s===m?.11:0)-(v?2:0);if(G>=a)return;b.copy(d).lerp(g,.5).applyMatrix4(c.matrixWorld);const C=c.position;for(const I of e){const F=I.acrossX?"z":"x",V=I.acrossX?"x":"z",H=(I.plane-C[F])/(b[F]-C[F]);if(!(H>0&&H<1))continue;const W=C[V]+H*(b[V]-C[V]),A=C.y+H*(b.y-C.y);if(W>I.lo&&W<I.hi&&A>I.bottom&&A<I.top)return}a=G,i=s,h=S,r=.5*Math.abs(d.z-g.z)+.013}return function(c,v,p,x,y,M,z){var R;if(i=null,a=1/0,z){const L=(x==null?void 0:x.talking)??-1,P=((x==null?void 0:x.speed)??0)<.3;if(L>0&&v[L]&&l(v[L],c,!0,.4),P&&!i){for(let T=1;T<v.length;T++){const N=v[T];l(N,c,!1,m===N?.39:.3)}for(const T of p)T.actor&&l(T.actor,c,!!T.talking,m===T.actor?.39:.3)}}if((M||f.strength<.12)&&(w=0),i){if(m!==i&&!M&&f.strength>=.12){const L=Math.abs(1/f.metres-1/h);u=1/f.metres,o=f.halfSpan,w=L<.025?0:.14+.12*Math.min(1,L/.72),k=0}if(w&&(k+=y)<w){const L=k/w,P=L*L*L*(10+L*(6*L-15));f.metres=1/(u+(1/h-u)*P),f.halfSpan=o+(r-o)*P}else w=0,f.metres=h,f.halfSpan=r}const S=i?1:0;return!z||M?f.strength=S:f.strength+=(S-f.strength)*-Math.expm1(-y*(i?7:17)),f.strength<.002&&!i&&(f.strength=0),(i||f.strength===0)&&(m=i),f.subject=((R=i==null?void 0:i.mesh)==null?void 0:R.name)??null,f}}function Wc(e,t,n,d=.024){const g=.5*d*e;return g*g*t/(2*d*n*Math.max(.05,t-g))}const zs=`// Distances in metres. Blur radius is positive behind both eyes, negative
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
`,$c={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1],enamel:[12,"19504f",.22],opal:[10,"a77541",.1,2],pilot:[10,"238575",0,2]};function Xc(){const e=new N1;e.moveTo(0,66).lineTo(19,80).lineTo(32,80).lineTo(32,13).lineTo(47,13).lineTo(47,0).lineTo(0,0).lineTo(0,13).lineTo(16,13).lineTo(16,60).lineTo(0,50).closePath();const t=new N1;t.moveTo(56,55).bezierCurveTo(57,91,112,89,112,57).bezierCurveTo(112,39,92,31,76,14).lineTo(112,14).lineTo(112,0).lineTo(56,0).lineTo(56,13).bezierCurveTo(77,36,96,44,96,57).bezierCurveTo(96,71,73,72,71,55).closePath();const n=new N1;n.moveTo(125,0).lineTo(125,80).lineTo(153,80).bezierCurveTo(184,80,190,53,171,42).bezierCurveTo(194,33,185,0,155,0).closePath();for(const d of[14,48]){const g=new gr;g.moveTo(141,d).lineTo(155,d).bezierCurveTo(170,d,170,d+18,155,d+18).lineTo(141,d+18).closePath(),n.holes.push(g)}return[e,t,n]}function Yc(e,t){const n=[],d=[];let g=0,b=0,f=0;const{w:i,h:a,finish:h,kind:r}=e,m=i/2,u=r==="roller",o=r==="frosted",k=r==="panel",w=r==="bamboo",l=e.axis==="x"?-Math.PI/2:0;function s(P,T,N,G,C){P.translate(N,G,C).rotateY(l).translate(e.x,e.y,e.z);const I=.92+.13*(.5+.5*Math.sin(1.82*g));n.push({g:P,o:{},mat:$c[T],gain:I}),g+=P.attributes.position.count}function c(P,T,N,G,C,I,F,V=0){const H=new Mt(C,I,F);V&&H.rotateX(V),s(H,P,T,N,G)}function v(P,T,N,G,C,I,F="n",V=8){const H=new at(C,C,I,V);F==="n"&&H.rotateX(Math.PI/2),F==="u"&&H.rotateZ(Math.PI/2),s(H,P,T,N,G)}function p(P){f=P,b=g}function x(){d.push({leaf:f,first:3*b,last:3*g})}c(u?"dark":"metal",0,a-.036,0,i+.065,.078,u?.198:.118);for(const P of[-1,1]){const T=P*(m+.008);c("dark",T,a*.5,0,.031,a,.081),c(o?"silver":w?"wood":h,T,a*.5,0,.023,a,.097),c("dark",0,a-.08,P*.037,i,.015,.022),u&&c("metal",T,a-.126,0,.062,.21,.163)}if(u){p(0);const P=Math.ceil((a-.101)/.097),T=(a-.101)/P;for(let N=0;N<P;N++){const G=.095+T*(N+.5);c(N===4||N===5?"cream":N===6?"rust":h,0,G,0,i-.018,T+.001,.034,.082),c(N%9===7?"rust":"metal",0,G-T*.406,0,i-.025,.014,.052);for(const I of[-1,1])if(N%4===1&&v("dark",I*(m-.043),G,0,.008,.048,"n",6),N>P-6&&N<P-2)for(let F=1;F<14;F++)c("dark",I*m*(F-.083)/14,G,0,m/18,.021,.041)}c("metal",0,.071,0,i-.012,.087,.084),c("rubber",0,.019,0,i-.022,.031,.042),v("brass",0,.073,0,.034,.108,"n",12);for(const N of[-1,1]){for(const G of[-.36,.36]){for(const C of[-1,1])v("rust",G+.09*C,.079,.059*N,.013,.048);v("silver",G,.079,.083*N,.014,.202,"u")}c("rubber",0,.073,N*.055,.022,.004,.007)}x()}else for(const P of w?[1]:[-1,1]){p(P);const T=w?i-.019:m-.013,N=w?0:P*(m*.5+.002),G=o?P*.038:0,C=o?"silver":w?"wood":r==="gate"?"dark":h;if(r==="gate"){for(let F=1;F<=13;F++){const V=N+T*(F/14-.5);c(F%4?"metal":"rust",V,a*.5,0,.024,a-.131,.025),c("ochre",V,a-.237,0,.032,.163,.036)}for(const F of[.22,.9,1.12,a-.33])c(h,N,F,0,T,.06,.051);c("metal",N,1,0,T,.165,.029);for(let F=0;F<10;F++)c(F%2?"dark":"ochre",N+T*((F+.5)/10-.5),1,0,T*.097,.154,.036)}else if(o){c("frosted",N,a*.5,G,T-.05,a-.099,.017);for(let F=1;F<=12;F++)c("frosted",N+T*(F/13-.5),a*.5,G,.009,a-.103,.024);for(let F=0;F<3;F++)c("cream",N,1.31+.043*F,G,T-.028,.018,.027)}else if(w){c("wood",N,a/2,0,T-.022,a-.045,.019);const F=T/19;for(let V=0;V<19;V++){const H=N+F*(V-9);c("wood",H,.567,0,F-.003,1.03,.031),c("wood",H,1.681,0,.023,a-1.18,.034),V%2===1&&c("mint",H,1.54,0,.032,.195,.037)}for(const V of[.157,.902,1.094,1.492,1.586,2.08])c("wood",N,V,0,T,.047,.044);for(let V=0;V<15;V++)c("wood",N,1.198+V*.069,0,T-.045,.046,.03,.397);if(e.id==="flat"){for(const B of[-1,1])c("dark",B*.129,1.628,.029,.032,.114,.014),c("brass",B*.737,1.657,.026,.01,1.111,.012),c("brass",B*.737,.568,.019,.01,.943,.01);c("brass",0,1.628,.04,.331,.164,.01),c("enamel",0,1.628,.046,.321,.154,.004);for(const B of[-1,1])c("brass",0,1.628+B*.064,.049,.289,.0028,.002),c("brass",B*.145,1.628,.049,.0028,.13,.002),v("brass",B*.127,1.628,.05,.006,.005,"n",12),c("dark",B*.127,1.628,.0529,.007,.0014,.001);const V=Xc(),H=new mr(V,{depth:3,bevelThickness:.9,bevelSize:1.2,bevelSegments:1,curveSegments:5});s(H.scale(.001,.001,.001),"brass",-.092,1.588,.048);const W=new vr(V,5);s(W.scale(.001,.001,.001),"opal",-.092,1.588,.052);const A=m-.165;c("brass",A,1.31,.034,.131,.199,.025),c("dark",A,1.31,.05,.121,.189,.009),c("pilot",A,1.365,.055,.069,.006,.002);for(const B of[.018,.026,.034])s(new B0(B,.0016,4,16,Math.PI*1.36).rotateZ(-.56),"silver",A,1.295,.056);v("pilot",A,1.295,.056,.006,.002,"n",12)}}else{c(k?"wood":h,N,a/2,0,T-.025,a-.056,.039);for(const F of[-1,1]){const V=F*.026,H=k?"wood":"metal";c(h,N,.588,V,T-.106,.914,.021),c(h,N,(a+1.059)/2,V,T-.106,a-1.25,.02);for(const W of[.135,1.041,a-.112])c(H,N,W,F*.038,T-.069,.032,.018);k||c("cream",N,1.197,F*.038,T-.056,.067,.012),c("dark",N,a-.526,F*.04,T*.71,.548,.014);for(let W=0;W<8;W++)c(W===6&&!k?"rust":h,N,a-.743+W*.064,F*.056,T*.697,.045,.021,.423*F);for(let W=0;W<3;W++)c("metal",N+(W-1)*T*.24,.616,F*.036,.015,.707,.013);for(const W of[-1,1])for(const A of[.18,.993,a-.155])v("brass",N+W*(T*.5-.091),A,F*.038,.008,.011,"n",6)}}for(const F of[-1,1])c(C,N+F*(T/2-.021),a/2,G,.042,a-.025,o?.03:.075),c(C,N,F<0?.061:a-.049,G,T,.076,o?.036:.076);const I=o?N-T*.5+.061:Ta(e,P,0);if(!o||P===-1)for(const F of[-1,1]){const V=o?"silver":"brass";c("dark",I,1.036,G+F*.04,.059,.372,.016);for(const H of[.9,1.175])v(V,I,H,G+F*.065,.016,.052);v(V,I,Vn.height,G+F*Vn.depth,Vn.radius,Vn.length,"v",10),o||v("brass",I,.805,F*.044,.022,.019,"n",12)}x()}const[[,y]]=J0({parts:n}),M=y.attributes.position,z=M.array.slice();M.setUsage(jt),y.boundingSphere=new hn(new fe(e.x,e.y+a/2,e.z),Math.hypot(i*(w?1.53:1.04),a*.55));const S=new Ve(y,t);S.name="Door • "+e.name;let R=-1;function L(P){if(P===R)return!1;R=P;const T=u?1:e.axis==="x"?2:0;for(const{leaf:N,first:G,last:C}of d){const I=ra(e,N,P);for(let F=G+T;F<C;F+=3)M.array[F]=u?Math.min(z[F]+I,e.y+a-.024):z[F]+I}return M.clearUpdateRanges(),M.addUpdateRange(d[0].first,M.array.length-d[0].first),M.needsUpdate=!0,P===0||P===1}return L(1),{mesh:S,move:L}}function Zc(e,t){const n=In.map(g=>Yc(g,t)),d=new Rt;d.name="Shutters and gates";for(const{mesh:g}of n)d.add(g);return e.add(d),function(b){var i;let f=!1;for(let a=0;a<n.length;a++)n[a].move(((i=b==null?void 0:b.list[a])==null?void 0:i.f)??1)&&(f=!0);return f}}function Kc(e,t){const n=new ao().copy(new un(.315,.315));let d=[];for(let f of[-1,1])for(let i=0;i<5;i++)d.push(21.43+i*1.11,2.524,-10+f*2.693);n.setAttribute("centre",new y0(new Float32Array(d),3)),n.instanceCount=10;const g=new Ve(n,new wt({uniforms:t,side:D0,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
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
  gl_FragColor=vec4(x,1.);}`}));g.frustumCulled=!1,e.add(g);const b=new L1(new at(.092,.092,2.39,20),new wt({uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let f=0;f<2;f++)b.setMatrixAt(f,new $e().makeTranslation(26.84,1.705,-10+(f?-.677:.677)));e.add(b)}const Qc={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function Jc(e,t){const n=[],d=[],g=Math.PI;let b=0;function f(p,x){x.translate(ms,0,0),n.push({g:x,o:{},mat:Qc[p],gain:.932+.061*Math.cos(b)}),b+=x.attributes.position.count}function i(p,x,y,M,z,S,R,L=0,P=0,T=0){const N=new Mt(z,S,R);(L||P||T)&&N.applyMatrix4(new $e().makeRotationFromEuler(new Ot(L,P,T))),f(p,N.translate(x,y,M))}function a(p,x,y,M,z=7){const S=new fe(...y).sub(new fe(...x)),R=new at(M,M,S.length(),z);R.applyQuaternion(new Ht().setFromUnitVectors(new fe(0,1,0),S.normalize())),f(p,R.translate(...x.map((L,P)=>(L+y[P])*.5)))}function h(p,x,y,M,z,S,R=!1){const L=new B0(z,S,4,16);R&&L.rotateY(g/2),f(p,L.translate(x,y,M))}i("black",0,1.043,0,2.042,.276,8.379),i("blue",0,1.189,0,2.264,.143,8.611),i("cream",0,1.255,0,2.299,.053,8.61),i("black",0,.712,0,1.652,.592,2.419),i("oxblood",0,2.172,-1.597,1.686,1.831,5.105),i("cream",0,2.056,-1.615,1.714,.202,5.115),i("metal",0,3.106,-1.611,1.771,.109,5.236),i("black",0,3.181,-.311,.55,.116,.511),a("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),a("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const p of[-3.282,-1.956]){a("black",[0,3.132,p],[0,3.199,p],.571,16);for(let x=-6;x<=6;x++)i("metal",x*.079,3.205,p,.029,.042,2*Math.sqrt(.296-(x*.079)**2))}i("red",0,2.421,2.143,2.107,2.309,2.361),i("metal",0,3.604,2.166,2.236,.116,2.688),i("cream",0,2.05,2.141,2.144,.217,2.395),i("red",0,1.854,3.735,2.005,1.151,.923),i("cream",0,2.384,3.756,2.026,.093,.936),i("red",0,3.629,3.401,2.281,.061,.404,-.116),i("black",0,2.995,3.355,1.914,.881,.08);for(const p of[-1,1]){i("glass",p*.473,2.997,3.401,.864,.789,.025),i("black",p*1.075,2.994,2.437,.067,.908,1.363),i("glass",p*1.118,2.995,2.437,.033,.804,1.261),i("silver",p*1.136,2.987,2.477,.026,.828,.047),i("metal",p*1.084,2.417,1.384,.094,1.989,.638),i("blue",p*1.147,2.418,1.384,.037,1.947,.574),i("glass",p*1.172,2.965,1.384,.023,.819,.453),a("silver",[p*1.178,2.163,1.538],[p*1.178,2.163,1.296],.019),a("black",[p*.799,2.574,3.432],[p*.32,3.124,3.432],.016),a("metal",[p*.194,2.971,3.434],[p*.548,3.349,3.434],.017),a("cream",[p*.805,3.636,2.69],[p*.805,3.712,2.69],.061),a("brass",[p*.805,3.736,2.526],[p*.805,3.736,2.996],.052),a("black",[p*.805,3.736,2.996],[p*.805,3.736,3.081],.093),i("cream",p*.471,1.859,4.209,1.043,.172,.029,0,0,p*.376),i("cream",1.013*p,2.045,3.755,.035,.212,.913);const x=.692*p;a("black",[x,2.146,4.18],[x,2.146,4.288],.138,12),h("silver",x,2.146,4.296,.132,.021),a("lamp",[x,2.146,4.284],[x,2.146,4.303],.113,12),a("black",[x,1.658,4.212],[x,1.658,4.271],.068,10),a("marker",[x,1.658,4.261],[x,1.658,4.274],.049,10),a("marker",[x,2.774,-4.219],[x,2.774,-4.134],.084,10);for(let M=0;M<5;M++){const z=.457-M*.998;i("metal",p*.864,2.588,z,.046,.764,.904),i("black",p*.897,2.588,z,.022,.671,.824),i("red",p*.866,1.632,z,.056,.537,.906);for(let S=0;S<7;S++)i(S===1?"rust":"blue",p*.921,2.319+.091*S,z,.064,.035,.785,0,0,.28*p);i("silver",p*.899,1.823,z,.023,.031,.21)}for(let M=0;M<7;M++){const z=.823-.802*M;a("metal",[1.095*p,1.263,z],[1.095*p,2.105,z],.019),a("rust",[1.095*p,1.27,z],[1.095*p,1.407,z],.047)}a("yellow",[p*1.095,2.105,-4.067],[p*1.095,2.105,.839],.026);for(let M=0;M<4;M++)i("silver",p*1.134,.518+M*.201,1.396,.127,.047,.534);a("yellow",[p*1.185,1.154,1.829],[p*1.185,2.396,1.829],.022),a("rust",[p*.89,.671,-1.051],[p*.89,.671,1.05],.155,10),i("red",0,.856,p*4.206,2.164,.589,.174),i("black",0,.529,p*4.259,1.917,.182,.099),i("black",0,.785,p*4.484,.324,.35,.453),i("rust",0,.782,p*4.669,.42,.29,.129);for(let M=-4;M<=4;M++)i(M%2?"yellow":"black",M*.226,.661,p*4.311,.222,.19,.037,0,0,-.482);for(const M of[-1,1])a("black",[M*.698,.965,p*4.27],[M*.698,.965,p*4.511],.088),a("metal",[M*.698,.965,p*4.506],[M*.698,.965,p*4.57],.15,10),a("rubber",[M*.392,.939,p*4.26],[M*.346,.536,p*4.497],.027),a("brass",[M*.346,.526,p*4.497],[M*.386,.484,p*4.468],.038);const y=p*2.537;i("metal",0,.8,y,1.673,.248,2.286);for(const M of[-1,1]){i("metal",M*.94,.621,y,.145,.232,1.751);for(let z=0;z<4;z++)i("rust",M*.951,.711+z*.063,y,.174,.037,.726-z*.097);i("metal",M*.929,.848,y,.212,.097,.434)}}i("black",0,2.108,4.242,.778,.323,.061);for(const p of[-1,1]){const x=p*.139;for(const y of[1.99,2.225])i("cream",x,y,4.282,.18,.033,.026);i("cream",x+.085,2.107,4.283,.032,.238,.024),p<0?i("cream",x-.085,2.107,4.283,.032,.238,.024):i("cream",x,2.107,4.283,.181,.028,.022)}const r=.397,m=.219+r;for(const p of[-3.319,-1.755,1.755,3.319]){const x=b*3;a("black",[-.718,m,p],[.718,m,p],.087,8);for(const y of[-1,1]){a("black",[.465*y,m,p],[.654*y,m,p],r,16),h("silver",y*.604,m,p,.368,.032,!0),a("rust",[.652*y,m,p],[.745*y,m,p],.148,9);for(let M=0;M<8;M++){const z=M*g/4;a("metal",[y*.691,m+.134*Math.sin(z),p+.134*Math.cos(z)],[y*.691,m+.344*Math.sin(z),p+.344*Math.cos(z)],.033,5)}i("yellow",.716*y,m+.276,p,.022,.094,.062)}d.push({first:x,last:b*3,z:p})}const[[,u]]=J0({parts:n}),o=u.attributes.position,k=u.attributes.normal,w=o.array.slice(),l=k.array.slice();o.setUsage(jt),k.setUsage(jt),u.boundingSphere=new hn(new fe(ms,1.92,0),5.38);const s=new Ve(u,t);s.name="Hẻm Tàu • 03",e.add(s);let c=NaN;function v(p,x){const{z:y}=x2(p);if(c===y)return;const M=(y+33.81)/r,z=Math.cos(M),S=Math.sin(M);for(let R=2;R<d[0].first;R+=3)o.array[R]=w[R]+y;for(const R of d)for(let L=R.first+1;L<R.last;L+=3){const P=w[L]-m,T=w[L+1]-R.z;o.array[L]=m+z*P-S*T,o.array[L+1]=y+R.z+z*T+S*P,k.array[L]=z*l[L]-S*l[L+1],k.array[L+1]=z*l[L+1]+S*l[L]}k.clearUpdateRanges(),k.addUpdateRange(d[0].first,k.array.length-d[0].first),o.needsUpdate=k.needsUpdate=!0,u.boundingSphere.center.z=y,c=y}return v(0),v}function el(e,t){const n=new Rt;n.name="M1 • suburban express",e.add(n),n.position.z=ui;let d;function g(){const b=[];function f(r,m,u,o,k){b.push({g:m.translate(u,o,k),mat:R0[r],gain:.98,o:{}})}const i=(r,m,u,o,k,w,l)=>f(r,new Mt(k,w,l),m,u,o),a=(r,m,u,o,k,w=.025)=>f(r,new at(w,w,k,8),m,u,o),h=r=>{const[[,m]]=J0({parts:b}),u=m.attributes.params;for(let k=0;k<u.count;k++)u.setX(k,-3);const o=new Ve(m,t);return o.name=r,n.add(o),b.length=0,o};i("rubber",0,-.084,0,15.55,.15,2.95),i("cream",0,2.713,0,15.56,.139,2.96),i("bluePaint",0,2.917,0,14.72,.31,2.55);for(const r of[-1,1]){i("midnight",r*7.705,1.33,0,.125,2.69,2.91),i("black",r*7.705,-.294,0,.107,.473,2.84),i("ivory",r*7.79,1.26,0,.049,2.46,2.42),i("midnight",r*7.83,1.6,0,.04,1.19,2.25),i("led",r*7.866,.52,.825,.015,.158,.364),i("alarm",r*7.866,.52,-.825,.015,.123,.264),i("led",0,2.605,r*.897,14.83,.046,.132),i("metal",0,2.413,r*.728,14.77,.051,.048);for(let m=-9;m<=9;m++){const u=m*.741;a("black",u,2.307,r*.728,.219,.012),f("mustard",new B0(.089,.015,6,14),u,2.091,r*.728)}for(const m of[-1,1]){const u=m*1.441;i("ivory",r*4.382,.444,u,6.654,.896,.087),i("bluePaint",r*4.382,.598,u-.061*m,6.647,.247,.069),i("yellow",r*4.382,.824,u-.061*m,6.647,.032,.067),i("bluePaint",r*4.382,.598,u+.061*m,6.647,.247,.069),i("ivory",r*4.382,2.375,u,6.654,.624,.087),i("midnight",r*4.377,2.144,u,6.639,.178,.109);for(let o=0;o<4;o++){const k=r*(1.17+o*2.132);i("midnight",k,1.494,u,.233,1.258,.113),i("metal",k,1.487,u,.073,1.256,.126)}i("bluePaint",r*4.33,.49,m*1.092,5.85,.144,.505),i("bluePaint",r*4.33,.72,m*1.322,5.85,.463,.113);for(let o=0;o<9;o++)i("black",r*(1.731+.647*o),.57,m*1.092,.016,.011,.504);for(const o of[1.169,3.445,6.912])a("metal",r*o,1.364,m*.796,2.628);for(const o of[5.14,6.38])f("black",new at(.372,.372,.138,20).rotateX(Math.PI/2),r*o,-.478,m*.72)}}i("midnight",0,1.31,1.44,2.135,2.631,.091),i("midnight",0,2.45,-1.44,2.19,.413,.094),i("led",0,2.414,-1.38,1.18,.055,.013),i("led",0,2.414,-1.5,1.18,.055,.013),h("M1 · body"),d=[-1,1].map(r=>{i("metal",0,.361,0,1.044,.722,.062),i("bluePaint",0,.481,0,1.044,.19,.073),i("metal",0,2.14,0,1.044,.222,.062);for(const m of[-1,1])i("metal",m*.478,1.416,0,.087,1.502,.069),i("rubber",m*.438,1.397,0,.031,1.346,.074),i("mustard",m*.505,1.073,0,.03,2.052,.076);return i("rubber",0,2.01,0,.856,.051,.073),i("rubber",0,.734,0,.856,.046,.073),h("M1 · sliding door "+r)})}return(b,f)=>{if(n.visible=!!b||f.z>180,!n.visible)return;d||g(),n.position.x=(b==null?void 0:b.x)??di(f).x;const i=.529+.989*((b==null?void 0:b.open)??0);d[0].position.set(-i,0,-1.33),d[1].position.set(i,0,-1.33)}}const tl={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},So=.646,fa=.636,qn=(...e)=>new fe(...e),X0=(e,t,n)=>{const d=Math.min(1,Math.max(0,(n-e)/(t-e)));return d*d*(3-2*d)};function nl(){const e=[],t=[];let n=0;function d(m,u,o,k,w){m.translate(o,k,w),e.push({g:m,mat:tl[u],gain:1,o:{}}),n+=m.attributes.position.count*3}function g(m,u,o,k,w,l,s){d(new Mt(w,l,s),m,u,o,k)}function b(m,u,o,k,w,l,s=!1,c=12){const v=new at(w,w,l,c);s&&v.rotateZ(Math.PI/2),d(v,m,u,o,k)}function f(m){const u=n,o=new $e;return m(),t.push({start:u,end:n,m:o}),o}const i=cr.map((m,u)=>{const o=u%2?"orange":"yellow",k=f(()=>{b("iron",0,-.098,0,.179,.188),g(o,0,-.013,0,.284,.184,.213),b("wire",0,0,0,.14,.324,!0,18);for(const v of[-1,1])b("silver",v*.162,0,0,.103,.038,!0)}),w=[So,fa].map((v,p)=>f(()=>{g(o,0,v/2,0,.144,v,.118),g("iron",0,v*.518,-.067,.099,v*.639,.022),b("wire",-.084,v*.516,.017,.018,v*.839,!1,7),b("silver",.094,v*.509,0,.022,v*.712,!1,7),b("brass",.094,v*.647,0,.028,v*.215);for(const x of[.135,v-.139])g("wire",0,x,0,.218,.03,.129);b("iron",0,v,0,p?.099:.128,.206,!0,16);for(const x of[-1,1])b(o,x*.113,v,0,p?.073:.109,.033,!0),b("silver",x*.133,v,0,.049,.021,!0),b("wire",x*.149,v,0,.022,.013,!0,6)})),l=f(()=>{b("iron",0,-.088,0,.076,.114),b("silver",0,-.143,0,.069,.066),g("wire",0,-.183,0,.234,.064,.143),g("led",0,-.182,.073,.057,.014,.006),g("led",0,-.182,-.073,.057,.014,.006)}),s=[-1,1].map(v=>f(()=>{g("silver",0,-.238,0,.026,.105,.059),g("brass",-v*.01,-.28,0,.02,.023,.059)})),c=f(()=>{g("wire",0,0,0,.138,.025,.133),g("silver",0,.014,0,.103,.006,.092);for(const v of[-1,1])g("brass",0,0,v*.066,.104,.012,.007)});return{cell:m,base:k,links:w,wrist:l,fingers:s,die:c}}),a=[-1,1].map(m=>f(()=>{g("face",0,1.2,0,.104,2.388,.937);for(const u of[-1,1]){g("enamel",u*.052,.626,0,.028,.952,.81),g("wire",u*.052,1.794,0,.031,.744,.805);for(let o=0;o<8;o++)g("iron",u*.075,1.51+o*.082,0,.032,.047,.769);g("chalk",u*.057,1.27,0,.024,.089,.942),g("wire",u*.081,1.269,0,.027,.021,.941);for(let o=0;o<8;o++)g(o%2?"yellow":"wire",u*.057,.12,(o-3.5)*.111,.03,.087,.111);g("brass",u*.087,.911,-m*.337,.038,.332,.039),g("hot",u*.058,2.229,-m*.301,.015,.018,.236)}g("wire",0,1.2,-m*.472,.114,2.395,.022)})),h=f(()=>{for(let m=0;m<5;m++){const u=m*.127;g(m===0?"led":"silver",.532*Math.cos(u),.532*Math.sin(u),0,.034,.048,.049)}}),[[,r]]=J0({parts:e});return r.boundingSphere=new hn(qn(38.16,1.43,29.15),9.87),{g:r,bones:t,arms:i,door:a,halo:h}}function ol(e,t){const{base:n,links:d,wrist:g,fingers:b,die:f,cell:[i,a,h]}=e,r=X0(.035,.081,t)-X0(.532,.58,t),m=X0(.143,.449,t)-X0(.641,.951,t),u=X0(.082,.207,t)-X0(.385,.509,t)+X0(.582,.708,t)-X0(.891,1,t),o=qn(i,1.495,a-.417*h),k=qn(i+1.028*(m-.5),1.419+.316*u,a+.295*h),w=k.clone().sub(o),l=w.length();w.divideScalar(l);const s=qn(w.z,0,-w.x).normalize(),c=qn().crossVectors(w,s),v=(So*So-fa*fa+l*l)/(2*l),p=o.clone().addScaledVector(w,v).addScaledVector(c,Math.sqrt(Math.max(0,So*So-v*v)));function x(M,z,S){const R=qn().subVectors(S,z).normalize();M.makeBasis(s,R,qn().crossVectors(s,R)).setPosition(z)}n.makeRotationY(Math.atan2(w.x,w.z)).setPosition(o),x(d[0],o,p),x(d[1],p,k),g.makeTranslation(k.x,k.y,k.z);for(let M=0;M<2;M++)b[M].makeTranslation(k.x+(M*2-1)*(.116-.027*r),k.y,k.z);const y=t>.065&&t<.551;f.makeTranslation(y?k.x:i-.514,y?k.y-.297:1.12,k.z)}function al(e,t){const{g:n,bones:d,arms:g,door:b,halo:f}=nl(),i=new Ve(n,t);i.name="Assembly • two-link arms, transfer halo and secure sliding gate",e.add(i);const{position:a,normal:h}=n.attributes;a.setUsage(jt),h.setUsage(jt);const r=a.array,m=h.array,u=r.slice(),o=m.slice();let k=null,w=0,l=0,s=0,c=!0;function v(p,x={}){var L;const y=k===null?0:Math.min(.12,Math.max(0,p-k));k=p;const M=x.authorized?1:0,z=s;s+=Math.max(-y*1.73,Math.min(y*1.73,M-s));const S=Math.min(1,Math.max(0,x.supply??1));l+=y*S*(x.chips?.364:.214),w+=y*S*(x.upload?3.3:.415);const R=(L=x.body)==null?void 0:L.p;if(!(!c&&R&&(R.x<21||R.z<10||R.z>46))&&!(!c&&!S&&s===z)){c=!1;for(let P=0;P<g.length;P++)ol(g[P],(l+P*.284)%1);for(let P=0;P<2;P++)b[P].makeTranslation(45.6,0,29+(P*2-1)*(.475+X0(0,1,s)*.979));f.makeRotationZ(w).setPosition(40.593,1.5,32.592);for(const{start:P,end:T,m:N}of d){const G=N.elements;for(let C=P;C<T;C+=3){const I=u[C],F=u[C+1],V=u[C+2],H=o[C],W=o[C+1],A=o[C+2];for(let B=0;B<3;B++)r[C+B]=I*G[B]+F*G[B+4]+V*G[B+8]+G[B+12],m[C+B]=H*G[B]+W*G[B+4]+A*G[B+8]}}a.needsUpdate=h.needsUpdate=!0}}return v(0),v}const E1=0,U1=1,xo=2;function sl(e,t,n){if(t==="outbound"||t==="inbound"){if(!n||n.dir!==-1)return xo;if(t==="outbound"){if(n.from!==e||n.done>=n.outSpan)return xo}else{if(n.to!==e||n.done<n.outSpan)return xo;if(n.remaining>=n.inSpan+17)return n.remaining<n.inSpan+25?U1:xo}return n.crossingBusy?U1:E1}return(n==null?void 0:n.from)!==e||n.dir!==t||n.crossingBusy?E1:n.phase==="up"&&n.vertical>.85?U1:n.phase==="merge"?xo:E1}function il(){const e=[];function t(d,g=0){d.setAttribute("tag",new it(new Int8Array(d.attributes.position.count).fill(g),1)),e.push(d)}const n=(d,g,b,f,i,a)=>t(new Mt(d,g,b).translate(0,f,i),a);n(.079,.35,.078,.52,0,-3),n(.165,.037,.1,.686,0,-3),n(.317,.766,.155,0,0),n(.296,.738,.015,0,.082,-2),n(.274,.718,.011,0,.092);for(let d=0;d<3;d++){const g=(1-d)*.231;t(new at(.102,.106,.031,16).rotateX(Math.PI/2).translate(0,g,.108),-1),t(new br(.089,16).translate(0,g,.125),d+1),t(new at(.107,.107,.101,12,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).translate(0,g,.153))}return Bo(e)}function rl(e,t){const n=[];for(const a of hi){let w=function(c,v,p,x,y,M=1){const z=new $e().makeRotationY(y);z.scale(new fe(M,M,M)).setPosition(r+v*o+x*k,u+p,m-v*k+x*o),n.push({st:a,role:c,matrix:z})};const{yaw:h,deckX:r,deckZ:m,y:u}=a,o=Math.cos(h),k=Math.sin(h);for(const c of[-1,1])w(c,.709,1.59,-c*1.422,h+(c<0?Math.PI:0),.68);w("inbound",-1.01,2.13,1.422,h);const l=i1(a.s-a.before,Dr-.07),s=new $e().makeRotationY(l.yaw).setPosition(l.x,l.y+1.74,l.z);n.push({st:a,role:"outbound",matrix:s})}const d=il(),g=new y0(new Uint8Array(n.length),1);g.setUsage(jt),d.setAttribute("aspect",g);const b=new wt({uniforms:t,side:D0,vertexShader:`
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
 `}),f=new L1(d,b,n.length);f.name="Skyway · merge signals",f.frustumCulled=!1;const i=new Rt;return i.add(f),e.add(i),(a,h)=>{const r=h==null?void 0:h.position;if(f.count=0,!r||r.y>10)for(const{st:m,role:u,matrix:o}of n){if(r&&(m.deckX-r.x)**2+(m.deckZ-r.z)**2>48**2)continue;const k=f.count++;f.setMatrixAt(k,o);const w=sl(m,u,a),l=u==="inbound"?0:u==="outbound"?3:u===1?6:9;g.setX(k,l+w)}f.visible=f.count>0,f.visible&&(f.instanceMatrix.needsUpdate=g.needsUpdate=!0)}}function cl(e,t,n){const d=[],g=[],b=Math.PI*2;function f(p,x,y,M){d.push(...x,...y,...M),g.push(p,p,p)}function i(p,x,y){for(let M=0;M<x.length;M++){const z=(M+1)%x.length;f(p,x[M],y[M],y[z]),f(p,x[M],y[z],x[z])}}function a(p,x){for(let y=1;y<x.length-1;y++)f(p,x[0],x[y],x[y+1])}function h(p,x){const y=S=>x.map(([R,L,P])=>[S*P,L,R]),M=y(-1),z=y(1);i(p,M,z),a(p,M),a(p,z.reverse())}const r=(p,x,y,M,z,S,R=0)=>Array.from({length:p},(L,P)=>{const T=R+P*b/p;return[x+z*Math.cos(T),y,M+S*Math.sin(T)]});for(const p of[-.59,.59]){const x=y=>Array.from({length:8},(M,z)=>[y,.26+.26*Math.cos(z*b/8),p+.26*Math.sin(z*b/8)]);i(0,x(-.055),x(.055));for(const y of[-.055,.055])a(7,[[y,0,p-.26],[y,.52,p-.26],[y,.52,p+.26],[y,0,p+.26]])}h(1,[[-.432,.19,.112],[.198,.19,.143],[.763,.55,.151],[.753,.724,.179],[-.018,.745,.193]]),h(8,[[-.645,.251,.073],[-.291,.215,.119],[-.346,1.01,.208],[-.619,1.03,.135]]);const m=r(6,0,.715,.083,.163,.15),u=r(6,0,1.271,-.031,.212,.176);i(2,m,u),a(2,u);const o=r(5,0,1.272,-.063,.115,.122,-Math.PI/2),k=r(5,0,1.486,-.071,.158,.188,-Math.PI/2);i(3,o,k),a(3,o);for(let p=0;p<5;p++)f(3,k[p],k[(p+1)%5],[0,1.626,-.057]);for(const p of[-1,1]){const x=r(3,p*.176,.575,-.244,.089,.104,-Math.PI/2),y=r(3,p*.167,.27,-.193,.09,.179,-Math.PI/2);i(9,x,y);const M=r(3,p*.219,1.019,-.143,.082,.1,Math.PI/2),z=r(3,p*.19,.992,-.444,.063,.062,Math.PI/2).map(([S,R,L])=>[S,R+L+.444,-.444]);i(2,M,z),a(2,z);for(let S=0;S<3;S++){const R=(S+1)%3;f(9,x[S],x[R],[p*.116,.802,.143]),f(2,M[S],M[R],[p*.176,1.273,-.026])}}h(4,[[.477,.707,.247],[.883,.707,.247],[.883,1.182,.247],[.477,1.182,.247]]);function w(p,x,y,M,z,S){const R=[-M/2,y-z/2,x],L=[M/2,y-z/2,x],P=[M/2,y+z/2,x],T=[-M/2,y+z/2,x];f(p,R,L,P),f(p,P,T,R),f(p,R,T,[-M/2,y,x-S*.106]),f(p,P,L,[M/2,y,x-S*.106])}w(5,-.634,.946,.262,.118,-1),w(6,.765,.613,.252,.098,1);const l=new kt;l.setAttribute("position",new Je(d,3)),l.setAttribute("piece",new On(g,1)),l.computeVertexNormals();const s=p=>new y0(new Float32Array(n*p),p).setUsage(jt);l.setAttribute("trim",s(3));const c=new wt({glslVersion:Un,side:D0,uniforms:t,vertexShader:`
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
   }`}),v=new L1(l,c,n);return v.name="Skyway · distant",v.count=0,v.frustumCulled=!1,v.instanceColor=s(3),v.instanceMatrix.setUsage(jt),e.add(v),v}function ll(e){if(e.userData.monitor)return!1;const{x:t,y:n,z:d}=e.position;return n>=8?!0:!(e.matrixWorld.elements[9]>(n<3.2?0:.08)||d>-15&&d<15&&(t>-8&&t<14.1||t>20.1&&t<28.1||t>32&&t<42)||d>15&&d<23&&t>14&&t<20.1&&(n<3.2||d>17)||d>24&&t>28||d>23&&t>-8&&t<13.15&&(d<29||d>39))}function fl(){const e=Vr(0,1),t=Math.ceil(Lo),n=Lo/t;for(const b of[-1,1]){const f=new Float32Array(t+1);for(let h=0;h<t;h++)f[h+1]=f[h]+n/Math.min(b>0?7.38:7.71,Cr((h+.5)*n,b));const i=f[t];let a=0;for(const h of e)if(h.dir===b){const r=(a+.5)/Er;a++,h.clock=f,h.phase=i*(.51*h.s/Lo+.49*r)}}let d,g;return(b,f=0)=>{const i=Math.sqrt(1-.31*Math.max(0,Math.min(1,f)));d===void 0||b<d?g=b:g+=(b-d)*i,d=b;for(const a of e){const h=a.clock,r=h[t],m=((a.phase+g*a.dir)%r+r)%r;let u=0,o=t;for(;o-u>1;){const w=u+o>>1;h[w]<=m?u=w:o=w}const k=n/(h[o]-h[u]);a.speed=k*i,a.s=n*u+(m-h[u])*k}return e}}function pl(e,t,n,d){const g={},b={},f={},i=new Ot(0,0,0,"YXZ"),a=new $e,h=Math.round(Lo/(2*Math.PI*.26))*2*Math.PI/Lo;let r,m;return(u,o,k,w)=>{var s;if(r&&(r.visible=!1,r.count=0),!k||!w||!ll(k))return;const l=(u==null?void 0:u.traffic)??(m??(m=fl()))(o,(s=t.rain)==null?void 0:s.value);for(const c of l){if(c.visible)continue;const{s:v,dir:p,style:x,speed:y}=c,M=.078*Math.sin(x*13.18)+.032*Math.sin(v*.32);if(i1(v,p*(Br+M),p,g),!z1(w,g.x,g.y+.82,g.z,null))continue;i1(v+p*.59,0,p,b),i1(v-p*.59,0,p,f);const z=Math.asin((b.y-f.y)/1.18),S=b.yaw-f.yaw,R=Math.atan2(Math.sin(S),Math.cos(S))/1.18,L=Math.atan(y*y*R/9.81);a.makeRotationFromEuler(i.set(z,g.yaw,L)).setPosition(g.x,g.y,g.z),r??(r=cl(e,t,n.length));const P=r.count++;r.setMatrixAt(P,a),r.setColorAt(P,n[x]);const T=c.kind==="delivery"?2:c.kind==="scooter"?1:0;r.geometry.attributes.trim.setXYZ(P,T*3+x%3,d(c,o),p*v*h)}r!=null&&r.count&&(r.visible=!0,r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=r.geometry.attributes.trim.needsUpdate=!0)}}const Bt=Math.PI,It=(...e)=>new fe(...e);function ul(e,t){const n=new wt({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,fragmentShader:t.fragmentShader});n.vertexShader=t.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const d=[];function g(A,B){d.push({g:B,mat:R0[A],o:{},gain:1})}function b(A){const B=new Ve(J0({parts:d})[0][1],n);return A.add(B),d.length=0,B}const f=(A,B,X,_,Y,K,j,U=0)=>g(A,new Mt(Y,K,j).rotateX(U).translate(B,X,_)),i=(A,B,X,_,Y,K,j,U=0)=>g(A,new qt(1,18,10).scale(Y,K,j).rotateX(U).translate(B,X,_));function a(A,B,X,_,Y=10){const K=It(...X).sub(It(...B)),j=It(...B).lerp(It(...X),.5);g(A,new at(_,_,K.length(),Y).applyQuaternion(new Ht().setFromUnitVectors(It(0,1,0),K.normalize())).translate(...j.toArray()))}function h(A,B,X,_,Y,K,j=Bt*2){g(A,new B0(Y,K,9,36,j).rotateY(Bt/2).translate(B,X,_))}const r=new Ve(new un(1.02,2.16).rotateX(-Bt/2),new wt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function m(A){const B=new Rt,X=new Rt,_=new Rt;B.name=A,X.name="frame",_.name="steer",e.add(B),B.add(X),X.add(_),_.position.z=-.59;const Y=r.clone();return Y.position.y=.012,B.add(Y),{root:B,frame:X,steer:_}}function u(A,B){const X=b(A.frame),_=X.clone();A.steer.add(_),X.position.set(0,B,.59),_.position.set(0,B,0),X.name="back",_.name="front",A.back=X,A.front=_}const o=Hr(),k=new xr({color:new st(8,2.15,.022)}),w=new qt(1,10,6).scale(.04,.026,.022);function l(A,B=!1){for(const X of[!0,!1]){const _=new Ve(w,k);_.name=X?"turn.front":"turn.rear",_.visible=!1,X?(_.position.set(0,B?.88:.92,B?-.256:.007),A.steer.add(_),A.indicatorFront=_):(_.position.set(0,B?.669:.59,B?.833:.787),A.frame.add(_),A.indicatorRear=_)}return A}function s(A){const B=A?"paint":"red",X=A?"led":"brass",_=m(fs[A][2]),{frame:Y,steer:K}=_;h("rubber",0,0,0,.206,.054),h("metal",0,0,0,.154,.013);for(let j=0;j<36;j++){const U=j*Bt/18,$=Math.sin(U),Q=Math.cos(U);f("black",0,Q*.258,$*.258,.063,.006,.014,U),j%3===0&&a(A?"black":"metal",[0,0,0],[0,Q*.154,$*.154],A?.012:.006,6)}a("ash",[-.032,0,0],[.032,0,0],.087,18),a("brass",[-.072,0,0],[.072,0,0],.034);for(const j of[-1,1])h(X,j*.034,0,0,.155,.004);u(_,.26);for(const j of[-1,1])a("black",[j*.075,.27,0],[j*.075,.69,.104],.029),a("metal",[j*.075,.29,0],[j*.075,.425,.034],.031),a("black",[j*.075,.57,.07],[j*.075,.998,.142],.023),a("metal",[0,1,.142],[j*.32,1.01,.166],.017),a("rubber",[j*.202,1.01,.166],[j*.33,1.01,.166],.026),a("metal",[j*.193,1.03,.154],[j*.292,1.18,.074],.008),i("black",j*.29,1.18,.06,.073,.047,.026),i("metal",j*.29,1.18,.074,.064,.039,.017),i("black",j*.139,.92,.06,.048,.033,.054),i("mustard",j*.139,.92,.015,.04,.026,.023);h(B,0,.26,0,.298,.062,Bt*.924),i(B,0,.69,.122,.172,.304,.081,.23),i("black",0,.981,.089,.145,.114,.112),i(A?"led":"bulb",0,.986,.007,.101,A?.036:.077,.05),f("metal",0,1.038,.17,.152,.071,.07,-.49),f("led",0,1.052,.199,.128,.042,.007,-.49);for(let j=0;j<6;j++)f("black",-.049+j*.019,1.052,.204,.008,.019,.005,-.49);b(K),f("black",0,.238,-.058,.394,.089,.653),f(B,0,.326,-.36,.28,.109,.31,.61),i(B,0,.509,.318,.227,.21,.478,-.074),i("black",0,.68,.295,.212,.091,.422,-.063),i("rubber",0,.703,.297,.199,.082,.411,-.064),i("alarm",0,.59,.751,.135,.046,.034),f("ivory",0,.449,.813,.162,.103,.015,-.24);for(let j=0;j<7;j++)f("black",-.066+.022*j,.448,.823,.012,.04,.008,-.24);for(const j of[-1,1]){i("black",j*.158,.59,.753,.05,.035,.038),i("mustard",j*.158,.59,.78,.04,.026,.022),a("metal",[j*.084,.26,.59],[j*.084,.32,.032],.032),a("metal",[j*.12,.26,.59],[j*.12,.627,.46],.021),a("rebar",[j*.18,.702,.584],[j*.18,.817,.856],.016);for(let U=0;U<8;U++)h("metal",j*.121,.338+U*.022,.57-U*.008,.026,.005),f("black",j*.213,.464,.209+U*.027,.009,.055,.013,-.4);a(X,[j*.219,.551,.115],[j*.219,.566,.451],.008),f("rubber",j*.192,.275,-.11,.088,.018,.267)}for(let j=0;j<5;j++)a("metal",[-.18,.759+j*.014,.76+j*.024],[.18,.759+j*.014,.76+j*.024],.009);if(A){f("midnight",0,.407,.043,.36,.24,.21);for(let j=0;j<4;j++)f("led",0,.421+j*.024,-.066,.096,.011,.007)}else{a("metal",[.148,.211,.185],[.148,.343,.807],.065,16),a("black",[.148,.343,.807],[.148,.352,.845],.044);for(let j=0;j<6;j++)f("metal",0,.317+.023*j,.06,.306,.013,.191)}return b(Y),l(_)}function c(){const A=m("Skyway · Xe đạp điện"),{frame:B,steer:X}=A;h("rubber",0,0,0,.294,.033),h("metal",0,0,0,.263,.012),a("midnight",[-.048,0,0],[.048,0,0],.074,20),a("metal",[-.079,0,0],[.079,0,0],.018),h("metal",-.058,0,0,.094,.009);for(let j=0;j<8;j++){const U=j*.25*Bt,$=Math.cos(U),Q=Math.sin(U);a("ash",[-.058,.063*$,.063*Q],[-.058,.092*$,.092*Q],.007,5),a("black",[-.068,.094*$,.094*Q],[-.065,.094*$,.094*Q],.004,5)}for(let j=0;j<32;j++){const U=j*Bt/16;f("black",j%2?.013:-.013,.322*Math.cos(U),.322*Math.sin(U),.018,.006,.012,U)}for(const j of[-1,1]){h("cream",j*.029,0,0,.28,.003),h("brass",j*.046,0,0,.064,.005);for(let U=0;U<12;U++){const $=(U*2+(j+1)/2)*Bt/12,Q=$+(U%2?-.44:.44);a("metal",[j*.033,.067*Math.cos(Q),.067*Math.sin(Q)],[0,.26*Math.cos($),.26*Math.sin($)],.0022,4)}f("mustard",0,j*.218,0,.014,.023,.068)}u(A,.327);for(const j of[-1,1]){a("mustard",[j*.064,.327,0],[j*.054,.71,.055],.017),a("metal",[j*.054,.71,.055],[0,.755,.074],.016),a("black",[0,.795,.078],[j*.099,.778,.002],.009,6),a("metal",[0,.985,.119],[j*.218,1.023,.166],.014),a("rubber",[j*.206,1.023,.166],[j*.334,1.023,.166],.021),a("brass",[j*.33,1.023,.166],[j*.338,1.023,.166],.022),a("metal",[j*.186,1.023,.159],[j*.278,1.008,.111],.006);const U=new N0([[j*.195,1.018,.147],[j*.12,.972,.042],[j*.071,.823,.064],[j*.063,.454,.026]].map($=>It(...$)));g("rubber",new fn(U,9,.004,4)),a("rebar",[j*.064,.327,0],[j*.086,.741,-.122],.007,6),i("black",j*.121,.88,-.238,.047,.034,.023),i("mustard",j*.121,.88,-.249,.04,.026,.022);for(const $ of[-.245,.002])a("black",[j*.151,.742,$],[j*.151,.95,$],.007,6)}a("black",[0,.713,.055],[0,.986,.119],.022),f("midnight",-.058,.416,.025,.035,.052,.061,-.23),f("brass",-.079,.424,.026,.008,.029,.039,-.23),a("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const j of[-1,1]){for(let U=0;U<5;U++){const $=j*(.222+U*.022);a("black",[$,1.023,.166],[$+j*.005,1.023,.166],.022,8)}f("midnight",j*.203,1.028,.163,.042,.047,.049),f(j===1?"red":"green",j*.203,1.039,.189,.026,.014,.007)}h("paint",0,.327,0,.344,.013,Bt),f("paint",0,.74,-.121,.313,.022,.257);for(const j of[.78,.83,.88,.945])for(const U of[-1,1])f("metal",U*.151,j,-.121,.008,.008,.25),f(j===.945?"mustard":"metal",0,j,-.121+U*.124,.31,.009,.009);for(let j=-3;j<=3;j++){f("metal",j*.04,.843,-.245,.004,.205,.004);for(const U of[-1,1])f("metal",U*.151,.843,-.121+.031*j,.004,.205,.004)}a("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),a("led",[0,.765,-.265],[0,.765,-.271],.038,16),f("black",0,1.015,.111,.118,.074,.033,-.64),f("glass",0,1.026,.125,.108,.065,.005,-.64);for(let j=0;j<5;j++)f(j===4?"ash":"led",j*.019-.038,1.038,.124,.013,.019,.005,-.64);b(X),f("ember",.047,0,0,.094,.006,.006,-.64),A.gauge=b(X),A.gauge.name="Én · speed",A.gauge.position.set(-.047,1.012,.139),a("black",[0,0,0],[.074,0,.007],.007,8),a("metal",[.054,0,.005],[.081,0,.011],.008,8);const _=b(X);A.levers=[_,_.clone()],X.add(A.levers[1]),A.levers.forEach((j,U)=>{j.scale.x=U?1:-1,j.position.set((U?1:-1)*.271,1.009,.113)}),h("paint",0,.327,.59,.344,.013,Bt);for(const j of[-1,1]){a("midnight",[j*.064,.327,.59],[j*.051,.306,0],.016),a("paint",[j*.065,.327,.59],[j*.035,.713,.126],.013),a("metal",[j*.026,.669,.101],[j*.086,.704,.328],.009),a("metal",[j*.065,.327,.59],[j*.086,.704,.76],.008),a("metal",[j*.086,.704,.76],[j*.086,.704,.311],.009),a("black",[j*.047,.702,.751],[j*.047,.67,.809],.009,6),i("black",j*.121,.669,.805,.048,.035,.032),i("mustard",j*.121,.669,.826,.04,.026,.022),f("navy",j*.132,.561,.62,.122,.262,.311,-.112),f("mustard",j*.132,.657,.61,.131,.085,.318,-.112),a("rubber",[j*.133,.686,.44],[j*.133,.686,.78],.027),a("mustard",[j*.133,.686,.774],[j*.133,.686,.784],.019),f("midnight",j*.132,.46,.624,.126,.05,.314,-.112),f("ivory",j*.132,.491,.786,.09,.024,.006,-.112);for(const U of[.515,.694])f("black",j*.2,.62,U,.012,.155,.024,-.112),f("brass",j*.207,.572,U+.005,.006,.03,.032)}for(let j=0;j<6;j++)f("metal",0,.702,.324+j*.088,.19,.012,.022);f("black",0,.67,.808,.177,.052,.034),f("alarm",0,.671,.828,.132,.027,.008),a("metal",[0,.306,0],[0,.863,.151],.02),a("paint",[0,.306,0],[0,.724,.113],.032),a("metal",[-.088,.307,0],[.087,.307,0],.042,12),f("midnight",-.058,.403,.55,.035,.051,.057,.27),f("brass",-.079,.413,.552,.008,.027,.036,.27),a("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),g("rubber",new fn(new N0([It(-.069,.411,.548),It(-.054,.53,.347),It(-.034,.723,.094),It(-.033,.796,-.46)]),12,.005,5)),g("red",new fn(new N0([It(.041,.429,-.078),It(.035,.351,.078),It(.051,.353,.505),It(.06,.327,.59)]),12,.005,5)),a("mustard",[0,.69,.104],[0,.731,.115],.034),i("black",0,.849,.158,.083,.032,.1),i("rubber",0,.873,.186,.091,.025,.099),i("rubber",0,.875,.074,.045,.022,.102,-.054),a("paint",[0,.306,0],[0,.728,-.52],.048,12),a("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),a("paint",[0,.697,-.533],[0,.869,-.494],.037),a("cream",[0,.743,-.523],[0,.785,-.513],.038),a("midnight",[0,.485,.051],[0,.821,-.505],.019),f("black",0,.559,-.224,.121,.087,.378,.682),f("navy",0,.573,-.213,.124,.069,.326,.682),f("rust",0,.452,-.091,.132,.092,.031,.682),f("cream",0,.645,-.317,.124,.074,.032,.682),a("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),a("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),a("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),a("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),f("rubber",-.082,.322,.387,.024,.029,.05);for(const j of[-1,1]){f("metal",j*.063,.641,-.289,.008,.053,.022,.682);for(let U=0;U<4;U++)f("led",j*.064,.52+U*.012,-.15-U*.015,.005,.015,.009,.682)}h("black",.081,.327,.59,.043,.008);for(const j of[-1,1])a("rubber",[.081,.306+j*.097,0],[.081,.327+j*.043,.59],.005,6);b(B),f("alarm",0,0,0,.16,.043,.012),A.stop=b(B),A.stop.name="Én · brake lamp",A.stop.position.set(0,.669,.833),h("black",.081,0,0,.097,.009);for(let j=0;j<5;j++){const U=j*Bt*.4;a("metal",[.081,0,0],[.081,.097*Math.cos(U),.097*Math.sin(U)],.009,6)}a("metal",[-.117,0,0],[.117,0,0],.027);for(const j of[-1,1])a("black",[j*.102,0,0],[j*.102,j*.167,0],.012),a("metal",[j*.102,j*.167,0],[j*.148,j*.167,0],.009);A.crank=b(B),A.crank.name="crank",A.crank.position.y=.306,f("rubber",0,0,0,.092,.024,.074),f("mustard",0,0,.038,.062,.012,.004);const Y=b(A.crank),K=Y.clone();return Y.position.set(.148,.167,0),K.position.set(-.148,-.167,0),A.crank.add(K),A.pedals=[K,Y],l(A,!0)}function v(A){const B=A.root.clone();B.name="Skyway · Xe máy điện",e.add(B);const X=B.getObjectByName("frame");f("midnight",0,.863,.701,.371,.159,.264),f("mustard",0,.944,.701,.382,.036,.275),f("rubber",0,.921,.702,.38,.012,.273),f("metal",0,.905,.845,.061,.047,.009),f("alarm",0,.828,.835,.254,.018,.005);for(const _ of[-1,1]){f("cream",_*.191,.864,.701,.008,.027,.216),i("mustard",_*.2,.504,.328,.031,.096,.232,-.06);for(const Y of[.267,.313])f("ivory",_*.231,.509,Y,.004,.092,.022,.54);f("led",_*.231,.473,.41,.006,.013,.122)}return b(X),{root:B,frame:X,indicatorFront:B.getObjectByName("turn.front"),indicatorRear:B.getObjectByName("turn.rear"),steer:B.getObjectByName("steer"),back:B.getObjectByName("back"),front:B.getObjectByName("front")}}function p(){const A=new Rt;A.name="Skyway · carriage bank",e.add(A),f("black",0,-.091,0,1.17,.154,2.14),f("metal",0,-.012,0,2*Pn.halfWidth-.006,.024,2*Pn.halfLength-.006);for(const q of[-1,1]){f("mustard",q*.554,-.041,0,.084,.09,2.18),f("mustard",0,-.041,q*1.052,1.024,.09,.076),f("rubber",q*.332,.002,0,.279,.004,1.968),f("black",q*.114,.002,0,.017,.004,1.955),f("metal",q*.489,-.121,0,.145,.133,2.032);for(const O of[-.82,0,.82])f("ember",q*.557,.006,O,.03,.005,.251),f("ember",q*.5975,-.046,O,.005,.021,.254);for(let O=-5;O<=5;O++)f("ash",q*.332,.005,O*.183,.235,.003,.021);for(const O of[-.929,.929])a("brass",[q*.558,.003,O],[q*.558,.008,O],.018,6)}a("midnight",[0,-.244,0],[0,-.163,0],.312,12),a("brass",[0,-.249,0],[0,-.211,0],.269,12);const B=b(A),X=hi.map(q=>{const O=q.id?B.clone():B;return O.name="Skyway · berth "+q.number,q.id&&A.add(O),O.position.set(q.deckX,q.y-Pn.drop,q.deckZ),O.rotation.y=q.yaw,O}),_=new Rt;A.add(_),_.visible=!1;const Y=5;for(let q=0;q<Y;q++){const O=q/Y,E=(q+1)/Y,ee=.194-.021*q;a(q?"metal":"midnight",[0,O,0],[0,E,0],ee,10),a("rust",[0,E-.008,0],[0,E-.002,0],ee+.028,10),a("brass",[0,E-.002,0],[0,E,0],ee+.024,10)}const K=b(_);K.name="Skyway · ram",a("metal",[0,0,0],[0,1,0],.098,8),a("mustard",[0,0,0],[0,.52,0],.135,8),a("black",[0,.44,0],[0,.471,0],.14,8);const j=b(_);j.name="Skyway · transfer arm";const U=It(0,1,0),$=It(0,0,0);for(const q of[-1,1]){for(const O of[-.81,.81])a("black",[.54*q,0,O],[.54*q,.394,O],.028,7),a("metal",[.54*q,.388,O],[.54*q,.793,O],.018,7),a("mustard",[.54*q,.35,O],[.54*q,.412,O],.032,7);a("mustard",[.54*q,.793,-.83],[.54*q,.793,.83],.027,8),a("black",[.54*q,.793,-.368],[.54*q,.793,.368],.029,8),a("metal",[.54*q,.38,-.81],[.54*q,.38,.81],.016,6);for(const O of[-.74,.74])f("ember",q*.54,.814,O,.042,.019,.081)}const Q=b(_);Q.name="Skyway · interlocks";let ne=null;function D(q){const O=X[q.id];O.position.set(q.deckX,q.y-Pn.drop,q.deckZ),O.rotation.y=q.yaw}return q=>{const O=q!=null&&q.lift?q.station:null;if(ne&&ne!==O&&D(ne),_.visible=!!O,ne=O,!O)return;const E=X[O.id],ee=Ur(O);E.position.set(q.x,q.y,q.z),E.rotation.y=q.yaw;const ce=Math.max(0,q.y-ee);K.visible=ce>.613,K.position.set(O.x,ee,O.z),K.scale.y=Math.max(.001,ce-.61),j.visible=ce>.225,j.position.set(O.x,q.y-.61,O.z),$.set(q.x-O.x,.401,q.z-O.z),j.scale.y=$.length(),j.quaternion.setFromUnitVectors(U,$.normalize());const te=Math.max(0,Math.min(1,ce/.54,(O.y-Pn.drop-q.y)/.54));Q.visible=te>.012,Q.scale.y=Math.max(.001,te*te*(3-2*te)),Q.position.copy(E.position),Q.rotation.y=q.yaw}}function x(A,B){var ne,D;const{root:X,frame:_,steer:Y,back:K,front:j,crank:U,pedals:$}=A,Q=B.indicator??o(B,((ne=t.uniforms.time)==null?void 0:ne.value)??0);if(A.indicatorFront.visible=A.indicatorRear.visible=!!Q,A.indicatorFront.position.x=Q*(U?.121:.139),A.indicatorRear.position.x=Q*(U?.121:.158),X.visible=!0,X.position.set(B.x,B.y,B.z),X.rotation.set(B.grade||0,B.yaw,0,"YXZ"),_.rotation.z=B.lean,Y.rotation.y=B.bar,K.rotation.x=j.rotation.x=B.spin,U){U.rotation.x=B.crank,$[0].rotation.x=$[1].rotation.x=-B.crank;const q=P(B,((D=t.uniforms.time)==null?void 0:D.value)??0);A.gauge.scale.x=Math.max(.02,Math.min(1,B.speed/9)),A.levers[0].rotation.y=.4*q,A.levers[1].rotation.y=-.4*q,A.stop.visible=q>.2&&B.phase!=="mount"}}const y=fs.map((A,B)=>s(B));function M(A,B){function X(j,U,$=!1){const Q=d.length;U();for(let ne=Q;ne<d.length;ne++)d[ne].o.joint=4+j+($?3:0)}function _(j){f("metal",0,.823,.655,j,.042,.36);for(const U of[-1,1])a("metal",[U*.133,.67,.68],[U*.175,.821,.763],.014,4)}function Y(j,U,$,Q,ne,D,q,O=0){g(j,(B?new qt(1,7,4):new yr(1,0)).scale(ne,D,q).rotateZ(O).translate(U,$,Q))}function K(j,U){if(f(j,0,U,.654,.516,.172,.342),f(j,0,U+.087,.654,.542,.026,.365),!!B){f("midnight",0,U+.008,.828,.471,.083,.007);for(let $=-4;$<=4;$++)f(j,.053*$,U+.008,.833,.022,.094,.007);for(const $ of[-1,1])f("black",$*.259,U+.019,.654,.005,.045,.117)}}A==="motorbike"?(X(0,()=>{_(.521),a("tarp",[-.292,.938,.634],[.292,.938,.634],.105,B?10:6);for(const j of[-1,1])f("navy",j*.225,.644,.575,.149,.333,.359,-.067),f("mustard",j*.225,.739,.571,.165,.127,.362,-.067),f("chalk",j*.225,.595,.763,.109,.023,.008,-.067),a("black",[j*.162,.938,.634],[j*.19,.938,.634],.11,B?10:6),B&&(a("midnight",[j*.292,.938,.634],[j*.297,.938,.634],.065,8),f("rubber",j*.176,.876,.746,.026,.143,.012),f("brass",j*.176,.873,.755,.035,.028,.01),f("black",j*.225,.725,.761,.03,.167,.015,-.067),f("metal",j*.225,.699,.77,.041,.034,.01))}),X(1,()=>{_(.484),f("cardboard",0,.96,.653,.504,.231,.367),f("cardboard",.014,1.16,.644,.413,.168,.344),f("cream",0,.962,.839,.069,.222,.005),f("cream",.014,1.158,.819,.061,.16,.005),f("cream",.014,1.246,.644,.061,.005,.342);for(const j of[-1,1])if(a("red",[j*.211,.815,.846],[j*.143,1.248,.821],.01,4),f("red",j*.143,1.248,.644,.018,.012,.358),B){a("red",[j*.211,.815,.459],[j*.143,1.248,.465],.01,4),f("ivory",j*.253,.964,.632,.006,.089,.148);for(const U of[-1,1])f("black",j*.258,.965+U*.017,.624,.004,.012,.109)}})):A==="scooter"?(X(0,()=>{_(.534),K("red",.93);for(const j of[-1,1])f("linen",j*.187,.935,.842,.018,.238,.012),Y("plant",j*.114,1.089,.659,.145,.124,.165),Y("leaves",j*.226,1.114,.661,.084,.186,.062,-j*.67);for(let j=0;j<(B?9:5);j++){const U=j*2.4,$=Math.cos(U)*(.09+.117*(j%2)),Q=.643+Math.sin(U)*.129,ne=1.214+.051*Math.sin(U*.6)-.053*(j%2);Y(j%3?"yellow":"orange",$,ne,Q,.083,.074,.084),B&&a("green",[.83*$,1.032,Q],[$,ne,Q],.009,4)}}),X(1,()=>{f("black",0,.641,-.692,.343,.015,.258),Y("fabric",0,.749,-.705,.172,.128,.125),Y("leaves",-.096,.841,-.728,.085,.126,.061,.35),Y("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const j of[-1,1])a("metal",[j*.079,.598,-.528],[j*.146,.643,-.744],.009,4),f("brass",j*.169,.714,-.811,.01,.156,.011),f("brass",j*.169,.79,-.688,.01,.012,.259);if(f("brass",0,.79,-.814,.341,.016,.012),B){for(let j=-3;j<=3;j++)f("metal",j*.044,.714,-.811,.005,.152,.006);for(const j of[.684,.738])f("metal",0,j,-.814,.342,.007,.006)}},!0)):(X(0,()=>{_(.549);for(const j of[-1,1]){const U=j*.132;if(a("tarp",[U,.844,.668],[U,1.144,.668],.127,B?10:6),Y("tarp",U,1.142,.668,.131,.097,.131),a("tarp",[U,1.211,.668],[U,1.27,.668],.046,6),a("ivory",[U,1.264,.668],[U,1.294,.668],.052,6),B){for(const $ of[.875,1.086])a("bluePaint",[U,$,.668],[U,$+.018,.668],.131,10);f("black",j*.266,.988,.664,.013,.044,.238),f("metal",j*.265,.906,.775,.018,.191,.016)}}f("black",0,.988,.793,.54,.044,.017),f("cream",0,.99,.806,.123,.062,.01)}),X(1,()=>{_(.542),K("green",.93),K("green",1.116),f("tarp",0,1.232,.655,.548,.061,.369);for(const j of[-1,1])f("mustard",j*.156,1.04,.847,.019,.454,.012),f("mustard",j*.156,1.269,.654,.019,.011,.393),B&&f("metal",j*.156,1.113,.856,.033,.042,.011)}),X(2,()=>{_(.43),f("paint",0,.994,.694,.457,.309,.352),f("black",0,1.144,.694,.464,.018,.364),f("chalk",0,1.162,.694,.469,.024,.366),f("chalk",0,1.038,.874,.452,.051,.009);for(const j of[-1,1])f("chalk",.23*j,1.038,.694,.009,.051,.356),z(.164*j,.927,.874,.074,.043,.011),B&&(f("black",.147*j,.996,.881,.019,.311,.008),f("metal",.147*j,1.078,.887,.04,.042,.009),f("rubber",.147*j,1.176,.694,.019,.009,.37))}))}function z(...A){f("alarm",...A),d[d.length-1].o.stop=!0}function S(A,B){var ie;const X=A==="motorbike",_=B?10:6,Y=(oe,me,ge,be,Le,Me,qe,Ee=0)=>g(oe,new qt(1,_,B?6:4).scale(Le,Me,qe).rotateX(Ee).translate(me,ge,be)),K=(oe,me,ge,be,Le,Me=Bt*2)=>g(oe,new B0(be,Le,B?6:4,B?20:12,Me).rotateY(Bt/2).translate(0,me,ge)),j=oe=>{if(K("rubber",.26,oe,.206,.054),B){K("metal",.26,oe,.15,.013),f("mustard",0,.378,oe,.027,.036,.023);for(let me=0;me<6;me++){const ge=me*Bt/3;a("metal",[0,.26,oe],[0,.26+.15*Math.cos(ge),oe+.15*Math.sin(ge)],.012,4)}}a("black",[-.06,.26,oe],[.06,.26,oe],B?.085:.161,_),B&&a("brass",[-.086,.26,oe],[.086,.26,oe],.03,8)};j(.59);const U=d.length;j(-.59);const $=d.length;K("paint",.26,-.59,.298,X?.021:.046,Bt);for(const oe of[-1,1])a(X?"brass":"metal",[oe*.079,.26,-.59],[oe*.065,.94,-.45],.024,6),a("rubber",[0,.991,-.448],[oe*.33,1.01,-.424],.022,6),B?(a("metal",[oe*.079,.26,-.59],[oe*.074,.448,-.55],.03,6),a("metal",[oe*.19,1.013,-.434],[oe*.297,1.163,-.52],.008,4),Y("black",oe*.297,1.163,-.523,.066,.045,.021),Y("metal",oe*.297,1.163,-.509,.059,.036,.012),a("black",[oe*.069,.921,-.485],[oe*.154,.919,-.53],.013,4),Y("ember",oe*.161,.919,-.54,.033,.026,.036)):f("ember",oe*.145,.976,-.466,.055,.055,.045),d.at(-1).o.blink=!0;if(X)a("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),a("midnight",[0,.94,-.425],[0,.94,-.612],.116,_),a("metal",[0,.94,-.611],[0,.94,-.641],.119,B?16:10),a("bulb",[0,.94,-.642],[0,.94,-.65],.093,B?16:10),B&&f("black",0,.94,-.651,.19,.01,.005);else if(Y("paint",0,.684,-.472,.173,.312,.089,.243),Y("paint",0,.956,-.517,.177,.104,.11),f("black",0,.944,-.602,.275,.095,.065),f("led",0,.95,-.638,.237,.048,.014),B){f("metal",0,.948,-.651,.024,.066,.014);for(const oe of[-1,1])f("chalk",oe*.066,.697,-.556,.028,.196,.012,.24)}const Q=d.length;Y("rubber",0,.706,.311,.188,.079,.414,-.071),f("black",0,.633,.588,.319,.094,.29),f("alarm",0,.616,.748,.178,.046,.051),z(0,.658,.739,.287,.019,.026);for(const oe of[-1,1])a("metal",[oe*.084,.26,.59],[oe*.078,.326,.006],.032,6),a("black",[oe*.092,.26,.59],[oe*.118,.624,.408],.024,6),B?(a("metal",[oe*.094,.29,.575],[oe*.109,.513,.463],.032,6),f("rubber",oe*.198,.261,-.085,.095,.03,.137),Y("ember",oe*.144,.613,.732,.033,.024,.036)):f("ember",oe*.132,.616,.735,.055,.042,.045),d.at(-1).o.blink=!0;if(X){Y("paint",0,.684,-.197,.162,.139,.266,-.211),Y("paint",0,.554,.264,.154,.134,.291,-.092),f("black",0,.431,-.066,.22,.224,.27),a("metal",[.13,.211,.171],[.13,.383,.801],.065,_);for(const oe of[-1,1])a("black",[oe*.073,.315,-.196],[oe*.063,.798,-.444],.023,6),a("black",[oe*.117,.292,-.162],[oe*.141,.651,.331],.021,6),B&&(a("metal",[oe*.107,.358,-.117],[oe*.197,.26,-.085],.016,5),a("chalk",[oe*.152,.711,-.289],[oe*.162,.693,-.191],.012,5),a("chalk",[oe*.162,.693,-.191],[oe*.14,.672,-.064],.012,5),a("metal",[oe*.149,.677,.45],[oe*.14,.788,.687],.011,5));if(B){a("metal",[0,.799,-.227],[0,.835,-.227],.041,10),a("black",[.13,.375,.779],[.13,.39,.817],.043,10),a("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),a("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let oe=0;oe<5;oe++)f("metal",0,.384+.027*oe,-.086,.272,.011,.249)}}else if(f("black",0,.238,-.058,.394,.083,.65),f("paint",0,.365,-.309,.265,.137,.345,.91),Y("paint",0,.487,.278,.224,.207,.471,-.109),f("midnight",0,.41,.06,.339,.238,.202),B)for(const oe of[-1,1]){a("chalk",[oe*.218,.521,.19],[oe*.225,.509,.313],.012,5);for(let me=0;me<4;me++)f("black",oe*.22,.465,.263+me*.026,.009,.049,.009,-.47)}if(B){f("black",0,.552,.693,.111,.109,.031,-.21),f("ivory",0,.512,.721,.149,.096,.021,-.21);for(let oe=-2;oe<=2;oe++)f("black",.023*oe,.512,.731,.012,.039,.008,-.21)}M(A,B);let ne=0,D=0;for(const{g:oe}of d)ne+=oe.attributes.position.count,D+=((ie=oe.index)==null?void 0:ie.count)??oe.attributes.position.count;const q=new kt,O=new Uint16Array(D),E=new si(ne*3,3),ee=new dn(ne*4,4,!0),ce=new On(ne*4,4),te=new dn(ne*4,4),J=new st,Z=oe=>Math.round(Math.sqrt(oe)*255);let ae=0,se=0;for(let oe=0;oe<d.length;oe++){const{mat:me,g:ge,o:be}=d[oe],Le=me===R0.paint?-2:me===R0.chalk?-3:-1,Me=be.joint??(oe<U?1:oe<$?2:oe<Q?3:0),{position:qe,normal:Ee}=ge.attributes;J.set("#"+me[1]);const Ye=Z(J.r),Ze=Z(J.g),Fe=Z(J.b),gt=Math.round((me[2]||0)*100),Ce=be.blink?7:be.stop?6:me[3]||0;for(let lt=0;lt<qe.count;lt++){const l0=ae+lt;E.setXYZ(l0,qe.getX(lt),qe.getY(lt),qe.getZ(lt)),ee.setXYZ(l0,Ee.getX(lt),Ee.getY(lt),Ee.getZ(lt)),ce.setXYZW(l0,Ye,Ze,Fe,me[0]),te.setXYZW(l0,Le,Me,gt,Ce)}if(ge.index)for(const lt of ge.index.array)O[se++]=ae+lt;else for(let lt=0;lt<qe.count;lt++)O[se++]=ae+lt;ae+=qe.count}return q.setAttribute("position",E),q.setAttribute("normal",ee),q.setAttribute("tint",ce),q.setAttribute("params",te),q.setIndex(new it(O,1)),d.length=0,q}const R=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5","733442","d7aa32","212931","408e95","bbe4ed","c11a14","c89966","dadeda","e1bfa7","1f293c","e47829","476662","7b1526","3e7093","c89521","40824c","93487f","c64411","acbfd5","3a4a61","e55451","efd6c1","178289","85443b","c4d08a","a52c23","ffc05c","407c6f","cf9761","f8e2a2","15667a","622b31"].map(A=>new st("#"+A)),L=new WeakMap;function P(A,B){let X=L.get(A);X||(X={time:B,speed:A.speed,until:-1},L.set(A,X));const _=B-X.time;return _<0||_>.25?X.until=-1:_>0&&X.speed-A.speed>1.1*_&&(X.until=B+.21),X.time=B,X.speed=A.speed,A.speed<.16?1:Math.max(0,Math.min(1,(X.until-B)/.09))}function T(){const A=R.length,B=[Object.create(null),Object.create(null)],X=[],_=new wt({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,vertexShader:`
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
    }`});function Y(D,q,O){const E=new L1(q,O,A);return E.name=D,E.count=0,E.visible=!1,E.instanceMatrix.setUsage(jt),E.frustumCulled=!1,e.add(E),E}const K=r.material.clone();K.vertexShader=K.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const j=Y("Skyway · contacts",r.geometry,K);function U(D,q){const O=B[+q];if(O[D.kind])return O[D.kind];const E=D.kind+(q?".near":".far"),ee=Y("Skyway · "+E,S(D.kind,q),_),ce=te=>new y0(new Float32Array(te*A),te).setUsage(jt);return ee.geometry.setAttribute("drive",ce(4)),ee.geometry.setAttribute("blink",new y0(new Int8Array(A),1).setUsage(jt)),ee.geometry.setAttribute("payload",new y0(new Uint8Array(A),1).setUsage(jt)),ee.instanceColor=ce(3),X.push(ee),O[D.kind]=ee,ee}const $=new $e,Q=new Ot(0,0,0,"YXZ");function ne(D){D.visible=D.count>0,D.visible&&(D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0,D.geometry.attributes.drive.needsUpdate=!0,D.geometry.attributes.payload.needsUpdate=!0,D.geometry.attributes.blink.needsUpdate=!0))}return D=>{var O;const q=((O=t.uniforms.time)==null?void 0:O.value)??0;j.count=0;for(const E of X)E.count=0;if(D){for(const E of D.traffic)if(E.visible){const ee=(D.x-E.x)**2+(D.y-E.y)**2+(D.z-E.z)**2,ce=U(E,ee<169),te=ce.count++;$.makeRotationFromEuler(Q.set(E.grade,E.yaw,E.lean)).setPosition(E.x,E.y,E.z),ce.setMatrixAt(te,$),ce.setColorAt(te,R[E.style]),ce.geometry.attributes.drive.setXYZW(te,Math.cos(E.spin),Math.sin(E.spin),Math.sin(E.bar),P(E,q)),ce.geometry.attributes.blink.setX(te,o(E,q)),ce.geometry.attributes.payload.setX(te,E.style%3),$.makeRotationFromEuler(Q.set(E.grade,E.yaw,0)).setPosition(E.x,E.y+.012,E.z),j.setMatrixAt(j.count++,$)}}ne(j);for(const E of X)ne(E)}}let N,G,C,I;const F=p(),V=rl(e,t.uniforms),H=pl(e,t.uniforms,R,P);function W(A,B,X){if((A==null?void 0:A.phase)==="dismount"){if((I==null?void 0:I.station)!==A.station){const{station:ne,x:D,y:q,z:O,yaw:E,dir:ee,pedal:ce,spin:te,crank:J}=A;I={station:ne,x:D,y:q,z:O,yaw:E,dir:ee,pedal:ce,spin:te,crank:J,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return I.time=X,I.ready=X+1,A}if(A||!B||!I||X<I.time)return I=null,A;const _=I.station,Y=Math.cos(_.dockYaw),K=Math.sin(_.dockYaw),j=B.x-_.x,U=B.z-_.z,$=Math.abs(j*Y-U*K),Q=Math.abs(j*K+U*Y);return I.y<B.y+1.8&&$<.35&&Q<1||(I.clock||X>=I.ready&&($>Pn.halfWidth+.25||Q>Pn.halfLength+.25))&&(Or(I,Math.min(.1,X-I.time)),!I.lift)?(I=null,null):(I.time=X,I)}return(A,B=0,X,_)=>{var U,$;const Y=(U=A==null?void 0:A.bike)!=null&&U.sky?A.bike:null,K=($=A==null?void 0:A.fleet)==null?void 0:$.bikes;if(K)for(let Q=0;Q<y.length;Q++)K[Q]===Y?y[Q].root.visible=!1:x(y[Q],K[Q]);N&&(N.root.visible=!1),G&&(G.root.visible=!1);const j=W(Y,A==null?void 0:A.p,B);F(j),V(Y,X),Y!=null&&Y.traffic?(C??(C=T()))(Y):C==null||C(null),H(Y,B,X,_),j&&x(j.pedal?N??(N=c()):G??(G=v(y[1])),j)}}const yo=new fe;function s0(e,t,n,d,g,b){const f=2*Math.PI*g/4,i=Math.max(b-2*g,0),a=Math.PI/4;yo.copy(t),yo[d]=0,yo.normalize();const h=.5*f/(f+i),r=1-yo.angleTo(e)/a;return Math.sign(yo[n])===1?r*h:i/(f+i)+h+h*(1-r)}class so extends Mt{constructor(t=1,n=1,d=1,g=2,b=.1){const f=g*2+1;if(b=Math.min(t/2,n/2,d/2,b),super(1,1,1,f,f,f),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:d,segments:g,radius:b},f===1)return;const i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;const a=new fe,h=new fe,r=new fe(t,n,d).divideScalar(2).subScalar(b),m=this.attributes.position.array,u=this.attributes.normal.array,o=this.attributes.uv.array,k=m.length/6,w=new fe,l=.5/f;for(let s=0,c=0;s<m.length;s+=3,c+=2)switch(a.fromArray(m,s),h.copy(a),h.x-=Math.sign(h.x)*l,h.y-=Math.sign(h.y)*l,h.z-=Math.sign(h.z)*l,h.normalize(),m[s+0]=r.x*Math.sign(a.x)+h.x*b,m[s+1]=r.y*Math.sign(a.y)+h.y*b,m[s+2]=r.z*Math.sign(a.z)+h.z*b,u[s+0]=h.x,u[s+1]=h.y,u[s+2]=h.z,Math.floor(s/k)){case 0:w.set(1,0,0),o[c+0]=s0(w,h,"z","y",b,d),o[c+1]=1-s0(w,h,"y","z",b,n);break;case 1:w.set(-1,0,0),o[c+0]=1-s0(w,h,"z","y",b,d),o[c+1]=1-s0(w,h,"y","z",b,n);break;case 2:w.set(0,1,0),o[c+0]=1-s0(w,h,"x","z",b,t),o[c+1]=s0(w,h,"z","x",b,d);break;case 3:w.set(0,-1,0),o[c+0]=1-s0(w,h,"x","z",b,t),o[c+1]=1-s0(w,h,"z","x",b,d);break;case 4:w.set(0,0,1),o[c+0]=1-s0(w,h,"x","y",b,t),o[c+1]=1-s0(w,h,"y","x",b,n);break;case 5:w.set(0,0,-1),o[c+0]=s0(w,h,"x","y",b,t),o[c+1]=1-s0(w,h,"y","x",b,n);break}}static fromJSON(t){return new so(t.width,t.height,t.depth,t.segments,t.radius)}}const Bn=Math.PI,g0=2*Bn,dl=(...e)=>new fe(...e),hl=["Pelvis","Chest","Head","L thigh","L shin","L foot","R thigh","R shin","R foot","L arm","L forearm","L hand","R arm","R forearm","R hand"];function Pi(e=3209){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function At(e,t,n){const d=[],g=[],b=[];for(let i=0;i<=t;i++)for(let a=0;a<=e;a++){const h=a/e,r=i/t,[m,u,o,k=h,w=r]=n(h,r);if(d.push(m,u,o),g.push(k,w),a&&i){const l=i*(e+1)+a;b.push(l-e-2,l-e-1,l,l-e-2,l,l-1)}}const f=new kt;return f.setAttribute("position",new Je(d,3)),f.setAttribute("uv",new Je(g,2)),f.setIndex(b),f.computeVertexNormals(),f}function S1(e,t){const n=Math.min(e.length-2,Math.floor(t*(e.length-1))),d=t*(e.length-1)-n;return Array.from({length:Math.max(e[n].length,e[n+1].length)},(g,b)=>Q0.lerp(e[n][b]??0,e[n+1][b]??0,d))}function Ps(e,t){const d=document.createElement("canvas");d.width=d.height=512;const g=d.getContext("2d"),b=g.createImageData(512,512),f=Pi(e);for(let a=0;a<b.data.length;a+=4){const h=a/4%512,r=a/4/512|0,m=174+60*f()+14*Math.sin(h*1.57+r*.54)+10*Math.sin(r*1.57)-(h%32<1||r%32<1?16:0);b.data.set([m,m,m,255],a)}g.putImageData(b,0,0);for(let a=0;a<4500;a++){g.fillStyle=f()<.7?"rgba(22,19,17,.39)":"rgba(255,255,255,.63)";const h=f()*512,r=f()*512;if(g.fillRect(h,r,f()*1.3,1+f()*3),t&&a%28===0){g.fillStyle="rgba(20,31,36,.64)";for(let m=0;m<38;m++)g.fillRect(h+(f()-.5)*f()*25,r+(f()-.5)*f()*37,1+f()*3,f()*6)}}const i=new Eo(d);return i.wrapS=i.wrapT=Aa,i.anisotropy=4,i}function ml(e){const t=Ps(201,!1),n=Ps(523,!0),d=(b,f,i,a=0,h=null,r={})=>new ii({name:b,color:f,roughness:i,metalness:a,map:h,side:D0,...r}),g=(b,f,i=.59,a=t)=>d(b,f,i,0,a,{bumpMap:a,bumpScale:62e-5,roughnessMap:a});return{face:d("Lan · complexion",16777215,.67,0,e,{vertexColors:!0,bumpMap:t,bumpScale:13e-5}),glint:d("Corneal reflection",10862276,.23,0,null,{emissive:7702404}),neck:d("Throat",12090204,.78,0,null,{vertexColors:!0,bumpMap:t,bumpScale:12e-5}),skin:d("Skin",13077875,.71),nail:d("Nail bed",13735812,.48),lip:d("Lip seam",7486514,.65),hair:d("Black hair",1117969,.57),silk:d("Sheen",2169114,.49),strand:d("Flyaway",2167830,.54),coat:g("Petrol shell",3294539,.73),web:g("Harness",2631466,.68),cloth:g("Padded twill",4279124,.85),orange:g("Rescue orange",12931100,.78,n),rubber:d("Elastomer",1251613,.66),rim:d("Piping",5858920,.41,.2),alloy:d("Weathered titanium",8751238,.35,.68),body:d("Graphite",2699576,.35,.48),copper:d("Copper",13926726,.3,.65),tape:g("Reflective trim",11651506,.28),red:d("Cable",12793878,.42),lamp:d("Optical status",9240575,.19,0,null,{emissive:322559,emissiveIntensity:1.7}),glass:d("Black ceramic",528914,.18,.24)}}function vl(e,t,n=!1){const d=new Rt;d.name="Lan Nguyen";const g=hl.map((s,c)=>{const v=new Rt;return v.name=s,v.userData.joint=c,d.add(v),v}),b=new Map,f=Pi(),i=t>0;let a,h;function r(s,c){a=s,h=c}function m(s,c,v=[0,0,0],p=[0,0,0]){c.rotateX(p[0]||0),c.rotateY(p[1]||0),c.rotateZ(p[2]||0),c.translate(...v);const x=[a,h,s].join("/");if(b.has(x)||b.set(x,[]),n&&!c.index){const y=c.attributes.position.count,M=y>65535?new Uint32Array(y):new Uint16Array(y);for(let z=0;z<y;z++)M[z]=z;c.setIndex(new it(M,1))}b.get(x).push(!n&&c.index?c.toNonIndexed():c)}function u(s,c,v,p,x=i?22:12){m(s,new qt(1,x,Math.max(6,x>>1)).scale(...v),c,p)}function o(s,c,v,p=0,x){const y=p?new so(...v,i?2:1,p):new Mt(...v);m(s,y,c,x)}function k(s,c,v,p=i?6:4,x){const y=new N0(c.map(M=>dl(...M)));m(s,new fn(y,x??(c.length===2?1:(c.length-1)*(i?5:3)),v,p,!1))}function w(s,c,v=0,p=i?40:20,x=null){const y=(c.length-1)*(i?3:x?2:1);m(s,At(p,y,(M,z)=>{const[S,R,L,P=0,T=0]=S1(c,z),N=g0*M,G=v*(.64*Math.sin(.147*S+3*Math.cos(N)+.65*Math.sin(7*N))+.36*Math.sin(N*12+.065*S)),C=[T-(R+G)*Math.sin(N),S,P-(L+G)*Math.cos(N),2*M,z];return x&&x(C,S,N),C}))}function l(){for(const[s,c]of b){const[v,p,x]=s.split("/"),y=Bo(c);if(y.scale(.001,.001,.001),x==="neck"){const z=y.attributes.position,S=[];for(let R=0;R<z.count;R++){const L=z.getY(R),P=Math.abs(z.getX(R)),T=1-.45*Q0.smoothstep(L,.468,.529)-.1*Q0.smoothstep(P,.056,.082);S.push(T,T,T)}y.setAttribute("color",new Je(S,3))}const M=new Ve(y,e[x]);M.name=s,M.userData={part:v,finish:x},M.castShadow=!0,M.receiveShadow=!0,g[+p].add(M),c.forEach(z=>z.dispose())}return b.clear(),{root:d,bones:g,materials:e}}return{set:r,put:m,sphere:u,box:o,cable:k,loft:w,finish:l,r:f,high:i}}const{sin:Ae,cos:ot,PI:We,abs:qo}=Math,vt=2*We,O1=(...e)=>new fe(...e),Qe=(e,t)=>Array.from({length:e},(n,d)=>t(d)),gl={steel:[10726578,.27,.83],nickel:[14013898,.2,.72],graphite:[3423810,.35,.56],lacquer:[1053720,.146,.34],glass:[1521206,.16,.31],black:[1054234,.63],rubber:[2237219,.72],patina:[4353385,.47,.55],gold:[14193477,.27,.77],copper:[12016172,.31,.76],ceramic:[14934745,.29,.09],milk:[15656919,.51],saffron:[15233316,.33,.18],signal:[14629404,.36],mint:[7401184,.24,.2,3538881],fire:[16761678,.3,.12,16736295],plum:[9983185,.29,.11],denim:[3294293,.76],band:[5534068,.8],rib:[1845552,.79],carbon:[4477526,.5,.31],chalk:[14078653,.79],rain:[2179141,.55],tape:[12833477,.34,.29],orange:[14962972,.6],strap:[3027765,.83]},bl=["Soft-Halo","Cassette","Ceramic","DANCO","Isolator","Forearm","Cuff","Tee","Storm"];function xl(e){const t=new Rt,n=new Map,d=new Map;t.name=bl[e];let g=new $e,b=t.name;function f(s,c,v,p){const x=g,y=b;g=g.clone().multiply(new $e().makeRotationFromEuler(new Ot(...v)).setPosition(...c)),b=s,p(),g=x,b=y}function i(s,c,v=[0,0,0],p=[],x=[1,1,1]){const y=new $e().makeRotationFromEuler(new Ot(...p)).scale(O1(...x)).setPosition(...v);c.applyMatrix4(y.premultiply(g)),c.index||c.setIndex(Qe(c.attributes.position.count,z=>z));const M=b+"/"+s;n.has(M)||n.set(M,[]),n.get(M).push(c)}const a=(s,c,v,p=0,x)=>i(s,p?new so(...v,1,p):new Mt(...v),c,x),h=(s,c,v,p)=>i(s,new qt(1,20,14),c,p,v);function r(s,c,v,p,x=48,y=[0,0,0]){i(s,new at(v,v,p,x).rotateX(We/2),c,y)}function m(s,c,v,p,x,y=vt){i(s,new B0(v,p,9,Math.max(8,Math.ceil(72*y/vt)),y),c,x)}function u(s,c,v,p,x=!1){const y=new N0(c.map(M=>O1(...M)));if(i(s,new fn(y,p??(c.length===2?1:c.length*4),v,8)),x)for(const M of[c[0],c.at(-1)])h(s,M,[v,v,v])}function o(s,c,v,p,x,y,M=0){const z=(x-y)*ot(M)*.5,S=(x-y)*Ae(M)*.5;u(s,[[c-z,v-S,p],[c+z,v+S,p]],y/2,1,!0)}function k(s,c,v,p=1.2){r("black",[s,c,v],p*1.19,p*.22,20),r("steel",[s,c,v+p*.155],p,p*.22,20),r("black",[s,c,v+p*.28],p*.52,p*.1,6)}const w={group:f,put:i,box:a,bulb:h,disc:r,ring:m,line:u,slit:o,bolt:k};[yl,wl,Ss,Ss,kl,Ml,zl,As,As][e](w,e);for(const[s,c]of n){const[v,p]=s.split("/"),x=Bo(c);if(x.scale(.001,.001,.001),!d.has(p)){const[M,z,S=0,R=0]=gl[p];d.set(p,new ii({name:p,color:M,roughness:z,metalness:S,emissive:R,emissiveIntensity:R?1.4:1,side:D0}))}const y=new Ve(x,d.get(p));y.name=s,y.userData.part=v,t.add(y),c.forEach(M=>M.dispose())}const l=new mn().setFromObject(t,!0).getCenter(O1());for(const s of t.children)s.geometry.translate(-l.x,-l.y,-l.z);return t}function yl({put:e,line:t,group:n,box:d,disc:g,bolt:b,slit:f}){const i=(h,r,m=0)=>[Ae(h)*(84+m),r+8*ot(h)-6*ot(2*h),ot(h)*(97+m)],a=[[-9,2],[-12,1],[-13,-1],[-12,-4],[-9,-6],[-4,-7],[5,-7],[10,-6],[12,-4],[13,-1],[12,1],[9,2],[-9,2]];e("band",At(128,12,(h,r)=>{const[m,u]=S1(a,r);return i(h*vt,m,u)}));for(const h of[-10,10])t("rib",Qe(85,r=>i(r*vt/84,h,2)),1.6,150);for(const h of[-1,1]){for(let r=0;r<60;r++)t("tape",[i(r*.047*h,8,2),i((r+.56)*.047*h,8,2)],.31);for(let r=0;r<7;r++){const m=h*(.25+r*.419);n("Liner",i(m,0,-8),[0,m,0],()=>{d("rib",[0,0,0],[21,18,6],3);for(const u of[-4,4])g("gold",[u,0,-3],2.86,1.2,24)})}n("Hinge",i(1.48*h,0,0),[0,h*1.48,0],()=>{d("graphite",[0,0,1],[38,28,10],4),d("nickel",[0,0,6],[32,23,5],2),d("black",[0,0,8],[22,18,4],2);for(const r of[-2,-1,0,1,2])d(r===-2?"mint":"steel",[r*3,0,10],[1.5,12,1])});for(const r of[-4,-1,2])t(r===-4?"patina":"gold",Qe(33,m=>i(h*(.18+1.13*m/32),r+2*Ae(m*.24),2.3)),.52,48)}t("black",[[91,-7,12],[104,-15,20],[112,-36,41],[95,-48,66],[62,-29,83],[48,-6,81]],2.15,67),t("saffron",[[91,-7,12],[103,-15,20],[109,-36,41],[94,-45,65],[61,-27,82],[48,-6,81]],.85,67),n("Buckle",[0,-14,-97],[0,We,0],()=>{d("black",[0,0,0],[38,26,9],4);for(const h of[-1,1])d("graphite",[h*10,0,5],[17,25,6],2);d("saffron",[0,0,8],[11,12,4],1.7)}),n("Receiver",[0,2,98],[],()=>{d("rib",[0,0,1],[58,31,8],4),d("ceramic",[0,0,6],[54,28,10],4.6),d("graphite",[0,0,11],[36,17,3],1.5),d("black",[0,0,12],[35,15,2],1),f("mint",-6,0,13,13,2);for(let h=0;h<4;h++)g("nickel",[4+h*2.4,0,13],.64,.38,12);for(const h of[-22,22])b(h,0,11)})}function wl({group:e,put:t,disc:n,ring:d,box:g,line:b,bolt:f,slit:i}){const a=(h,r,m,u=112)=>[u*ot(h),r+u*Ae(h),m];for(const h of[-10,10])b("steel",Qe(49,r=>a(r*We/48,66,h)),2.5,80);t("rubber",At(80,28,(h,r)=>a(.16+h*(We-.32),66,Ae(r*vt)*18,105+ot(r*vt)*8+Ae(h*117)*.45)));for(const h of[-16,16])b("copper",Qe(49,r=>a(.19+r*(We-.38)/48,66,h,107)),.98,64);for(const h of[-1,1])e(h===1?"Tape":"Monitor",[h*91,0,0],[0,h*We/2,0],()=>{t("rubber",At(152,32,(r,m)=>{const u=r*vt,o=m*vt,k=11+Ae(u*43+Ae(u*7))*.54;return[(32+ot(o)*k)*ot(u),(43+ot(o)*k)*Ae(u),-3+14*Ae(o)]})),g("rib",[0,0,6],[60,76,6],3);for(let r=-7;r<=7;r++)g("black",[0,r*4,2.92],[38-qo(r)*2,1.2,.2]);g("graphite",[0,0,21],[86,108,29],13),g("black",[0,0,32],[79,101,18],9),g("saffron",[0,0,39],[76,97,12],6),g("rubber",[0,0,45],[66,86,4],2);for(const r of[-1,1]){for(const m of[-1,1])f(r*28,m*37,47,1.65);b("graphite",[[r*43,0,23],[r*45,28,23],[r*35,56,22],[r*16,64,22],[0,65,22]],4),n("steel",[r*42,0,24],7,4,32,[0,We/2,0])}g("graphite",[0,67,22],[34,21,12],3);for(let r=-2;r<3;r++)g("black",[r*5,67,28],[3,12,1]);if(h===1){g("graphite",[0,4,47.5],[61,51,3],1.5),g("glass",[0,9,49],[55,30,3],1.5);for(const r of[-13,13])n("black",[r,9,51],11.5,1.5),d("copper",[r,9,52],8,1.8),n("milk",[r,9,52],5,1,12),n("black",[r,9,52.6],2.6,1,6);i("gold",0,-2,51,32,1);for(let r=-2;r<=2;r++)g(r===1?"signal":"nickel",[r*9,-15,50],[7,7,4],1);for(let r=0;r<12;r++)g(r<4?"mint":"carbon",[r*3.6-20,-30,47.1],[2,3+r*.42,.4]);n("gold",[14,-55,21],4,8,16,[We/2,0,0]),b("black",[[14,-58,21],[22,-77,21],[50,-83,15],[65,-70,10]],2),b("saffron",Qe(157,r=>[60+5*ot(r*vt/12)+8*Ae(r*We/156),-70+r*.31,10+5*Ae(r*vt/12)]),1.58,240),b("black",[[65,-21.64,10],[60,-7,9],[51,-4,12],[38,-10,13]],2.15,38)}else{n("graphite",[0,0,47],31,3);for(let r=0;r<6;r++)d(r===5?"gold":"black",[0,0,49],8+r*4,1);n("saffron",[0,0,49],6,3);for(const r of[-35,35])i("steel",0,r,47,28,2)}})}function Ss({group:e,put:t,disc:n,ring:d,line:g,box:b,bolt:f,slit:i},a){const h=a===3,r=h?"lacquer":"ceramic",m=h?"steel":"gold",u=h?"fire":"mint";for(const[o,k,w,l]of[["graphite",15,-1.9,1.4],[m,15.4,-1.1,.6],["black",15.1,0,1.6],[r,15.1,1.25,1.2],["graphite",13.2,1.95,.42],[r,12.65,2.32,.66]])n(o,[0,0,w],k,l,96);d(r,[0,0,1.19],14.88,.72),d(m,[0,0,2.5],12.41,.25),n("ceramic",[0,0,-2.55],13.8,.25);for(const o of[4,6,8,10,12])d("gold",[0,0,-2.7],o,.18);for(let o=0;o<72;o++){const k=o*vt/72;b("steel",[15.07*Ae(k),15.07*ot(k),-.03],[.39,.24,1.21],0,[0,0,-k]),o%3===0&&n("gold",[11*Ae(k),11*ot(k),-2.75],.4,.24,12),o%18===0&&f(14*Ae(k+.17),14*ot(k+.17),1.93,.5)}for(let o=0;o<4;o++)d(o===1?u:m,[0,0,2.7],10.85,.165,[0,0,o*We/2+.14],We*.414);if(h){for(const[o,k]of[[.68,"nickel"],[.17,"fire"]])g(k,[[-3.6,-4.4,2.72],[-3.6,4.4,2.72]],o),g(k,[[-3.6,4.4,2.72],[.8,4.4,2.72],[4,2.65,2.72],[4.3,0,2.72],[4,-2.65,2.72],[.8,-4.4,2.72],[-3.6,-4.4,2.72]],o);for(const o of[-1,1])i("gold",.1,0,2.77,4.9,.5,o*.91);for(let o=0;o<15;o++)b(o<4?"fire":"steel",[o*.62-4.34,-7.4,2.68],[.31,o%5?.85:1.42,.11])}else{b("graphite",[0,7.94,2.69],[4.1,1.12,.4],.19),b("saffron",[.95,7.94,2.91],[1.8,1.12,.52],.18),n("patina",[0,0,2.65],6.9,.2),n("black",[0,0,2.79],5.9,.18);for(let o=0;o<7;o++)i(o===3?"mint":"ceramic",o*1.2-3.6,0,2.95,1.32+Ae(o*We/6)*5.8,.66,We/2);for(let o=0;o<4;o++)n("graphite",[o*1.1-1.65,-8.43,2.65],.24,.09,12)}for(const o of[-1,1])e(o===-1?"A":"B",[o*4.1,-13.25,-1.46],[],()=>{b("graphite",[0,0,0],[6.8,4.2,2.25],.68),b(m,[0,-1.6,.26],[5.8,2,1.7],.35);const k=(w,l,s=0)=>[w+(h?.58:2.1)*Ae(We*l)**2+l*(h?-1.2:1.7),-2.1-l*((h?10:13)+o*1.8),s-1.37*Ae(vt*l)+.6*l];t(h?"black":"copper",At(4,32,(w,l)=>k(5.3*(w-.5),l)));for(let w=-3;w<4;w++)g(m,Qe(17,l=>k(w*.65,l/16,.05)),.096,32),b("gold",k(w*.65,1,.09),[.41,1.7,.15])})}function kl({box:e,group:t,disc:n,ring:d,slit:g,line:b,bolt:f}){e("black",[0,0,0],[76,111,25],11),e("steel",[0,0,-8],[71,108,15],7),e("carbon",[0,0,6],[70,106,18],8),e("graphite",[0,0,13],[64,101,9],4),e("rubber",[0,-5,17.5],[54,75,3],1.4),e("black",[0,26,19],[53,27,4],2),e("glass",[0,26,21],[48,21,2],1);for(let i=-7;i<8;i++)e(qo(i)<2?"mint":"patina",[i*2.8,26,22.25],[1.6,1.5+11*Math.exp(-i*i*.11),.45]);for(let i=0;i<9;i++)e(i%2?"rubber":"graphite",[0,-41+4*i,19],[49,3.4,4],1,[.17,0,0]);e("black",[0,-1,20],[51,19,3],1.4),g("steel",0,-1,21,45,8),g("rubber",0,-1,22,40,5),e("plum",[9,-1,25],[21,14,9],3);for(let i=-2;i<3;i++)e("black",[9+i*2.7,-1,29.5],[1,9,1]);for(const i of[-1,1]){for(const a of[-1,1])f(26*i,45*a,17.6,2);for(let a=-6;a<7;a++)e("black",[i*36,5*a,3],[5,2.8,17],1);e("saffron",[i*31,-28,15],[5,22,5],2)}for(let i=0;i<8;i++)e(i<3?"fire":"black",[-17+4.5*i,45,18],[2.7,4,.8]);t("Dial",[19,57,0],[-We/2,0,0],()=>{n("black",[0,0,0],9,12),d("gold",[0,0,4],8.7,.95),n("graphite",[0,0,9],8,9);for(let i=0;i<26;i++)e("steel",[8*ot(i*vt/26),8*Ae(i*vt/26),9],[.8,.8,7]);g("fire",3.4,0,13.32,6,1.5)}),d("steel",[-22,56,0],7,1.7),b("copper",[[-24,58,0],[-36,66,-2],[-54,52,0],[-55,12,3],[-49,2,3],[-43,18,3],[-46,44,2],[-33,62,-2],[-22,57,0]],2.25,63,!0),e("plum",[-48,47,-1],[13,9,9],2,[0,0,-.35]),e("black",[0,0,-17],[31,92,5],2),e("steel",[0,5,-21],[26,84,6],2),e("rubber",[0,0,-24],[19,54,1])}function Ml({group:e,put:t,box:n,disc:d,ring:g,bulb:b,line:f,bolt:i,slit:a}){const h=(r,m,u,o)=>d(r,[0,m,0],u,o,48,[We/2,0,0]);for(const[r,m,u,o]of[["graphite",125,23,234],["steel",211,44,19],["black",233,49,30],["graphite",250,47,5],["gold",218,45,4],["graphite",18,34,22],["copper",3,31,10],["black",-7,32,11],["steel",-15,31,5]])h(r,m,u,o);for(let r=0;r<20;r++){const m=r*vt/20;n("rubber",[48*Ae(m),234,48*ot(m)],[9,26,6],2,[0,m,0]),d("black",[39*Ae(m),252.9,39*ot(m)],3,1,8,[We/2,0,0])}h("black",253,31,3),h("steel",255,24,2),h("rubber",257,21,2);for(const r of[-1,1]){const m=r===1?"saffron":"carbon";f("steel",[[r*26,29,0],[r*38,205,0]],8),f("graphite",[[r*34,138,0],[r*39,202,0]],11),f("gold",[[r*34,135,0],[r*34,141,0]],12);for(const o of[-1,1])f(o===1?"black":"signal",[[r*23,8,o*8],[r*40,63,o*9],[r*42,92,o*13],[r*41,150,o*25],[r*22,216,o*22]],3.5);for(let o=0;o<6;o++)n("black",[r*34,140+o*8,-4],[23,3,21],1.5);const u=(o,k,w=0)=>{const l=(.18+o*1.07)*r,s=42+k*150+Ae(o*We)*12+k*o*7,c=30+k*14+Ae(k*We)*5+w;return[Ae(l)*c,s,ot(l)*c]};t(m,At(24,22,u));for(const o of[0,1])f("steel",Qe(13,k=>u(o,k/12)),1.74);for(const o of[0,1])f("graphite",Qe(13,k=>u(k/12,o)),2);for(const o of[.07,.83,.89])f("black",Qe(13,k=>u(k/12,o,.6)),2);for(const o of[.15,.75])i(...u(.22,o,.2),2.3);f("steel",[[r*12,26,-24],[r*17,192,-32]],8),f(r===1?"saffron":"patina",[[r*12,26,-24],[r*15,121,-31]],10)}n("rubber",[0,114,29],[16,171,15],4,[-.079,0,0]);for(let r=0;r<20;r++)n(r<6?"mint":"steel",[0,50+r*6.5,32+r*.53],[11,2.5,3]);n("rubber",[0,-49,0],[77,76,37],16),n("carbon",[0,-51,12],[69,69,25],10),n("saffron",[2,-51,24],[53,51,6],3,[0,0,.08]);for(const r of[-1,1])for(const m of[-1,1])i(20*r,-51+m*18,27,2);d("graphite",[0,-50,27],14,3),g("gold",[0,-50,29],11,1.8);for(let r=-2;r<=2;r++)a(r===-2?"mint":"black",0,-50+r*2.9,29.6,14,1.6);for(let r=0;r<5;r++){const m=r===4,u=[.95,1,.91,.75,.88][r],o=(r-1.5)*.08;e("Digit "+(r+1),m?[-33,-33,-3]:[(r-1.5)*19.4,-86+3*qo(r-1),2],[m?.19:.1,m?.56:o,m?-.87:o],()=>{function k(w){const l=[36,27,21][w]*u;w>2||e("Digit "+(r+1),[0,0,0],[w===0?.02:m?.37:.26+r*.053,0,m&&w?.25:0],()=>{const s=(m?20:17)-w*1.3;d("graphite",[0,0,0],s*.51,s,20,[0,We/2,0]);for(const c of[-1,1])d("gold",[c*s*.5,0,0],s*.29,1.1,12,[0,We/2,0]);n("black",[0,-l*.52,0],[s*.8,l-2,s*.83],5),n(w===2?"carbon":"ceramic",[0,-l*.52,3.8],[s*.94,l*.71,s*.6],4);for(const c of[-1,1])f("copper",[[c*3,1,8],[c*3,-l*.5,9],[c*3,-l,6]],.92);w<2?e("Digit "+(r+1),[0,-l,0],[],()=>k(w+1)):b("rubber",[0,-l,0],[s*.43,7,s*.44])})}k(0)})}}function zl({line:e,box:t,bulb:n,group:d,disc:g,ring:b}){const f=[[-2,15,0],[-6,18,0],[-12,16,-1],[-14,8,-2],[-11,-.8,-3],[-7,-10,-2],[-2,-14,0],[3,-15,2],[6,-11,3],[5,-7,3]];e("nickel",f,.86,108),e("gold",f.map(([i,a,h])=>[i,a,h+.65]),.31,108),d("Driver",[4.8,-6,3],[.17,0,-.32],()=>{n("ceramic",[0,0,0],[3.9,6,3.3]),g("graphite",[0,1,3.14],2.18,.58),b("gold",[0,1,3.39],2,.28);for(let i=-1;i<2;i++)for(let a=-1;a<2;a++)g("black",[i*.81,1+a*.82,3.44],.23,.08,8);g("mint",[0,-2,3.14],.42,.3)}),d("Counterweight",[-1.5,13.5,0],[.23,.15,.27],()=>{n("graphite",[0,-2,0],[2.52,4.2,2.37]),n("ceramic",[0,1,0],[2.91,4.6,2.76]),b("gold",[0,-2,0],2.37,.23,[We/2,0,0]);for(let i=-1;i<2;i++)t(i===0?"mint":"gold",[i*.94,1,2.68],[.39,2.6,.12])})}function As({put:e,line:t,box:n,group:d,bolt:g},b){const f=b===8,i=f?"rain":"chalk",a=f?"strap":"band",h=[[0,214,125],[9,216,126],[58,207,126],[90,218,126],[153,189,108],[222,179,115],[271,174,119],[323,192,126],[382,202,136],[448,210,126],[486,217,114],[515,200,98],[538,155,84],[558,90,77],[564,76,68]],r=(u,o,k=0)=>{const[w,l,s]=S1(h,o),c=Ae(u*1.7+Ae(u*3))*19,v=f?1:.87,p=2.8*Ae(10*u+Ae(w*.03))*Ae(o*We)**2+1.7*Ae(18*u-.015*w)+3.3*Ae(w*.09+5*Ae(1.65*u))*Math.exp(-((o-.24)**2)*24),x=.85*Ae(28*u+w*.04);return[(l*v+k+p+x)*Ae(u),w+12*ot(2*u)*(1-o)-Math.max(0,ot(u))**6*o**8*(f?19:51),(s+k+p*1.25+x)*ot(u)+c*.42*Ae(We*o)]};e(i,At(140,84,(u,o)=>r((u-.5)*vt,o)));for(const u of[.007,.027,.043])t(a,Qe(97,o=>r(o*vt/96,u,1.4)),1.36,172);function m(u,o,k=0){const[w,l,s]=r(u,1),c=(f?9:5)*Ae(o*3.14)+k+o*(f?14:3);return[w+c*Ae(u),l+o*(f?74-29*ot(u):16),s+c*ot(u)]}e(f?"rain":"rib",At(128,10,(u,o)=>m(u*vt,o)));for(const u of[0,.91,1])t(f?u===.91?"orange":"strap":"rib",Qe(97,o=>m(o*vt/96,u,1.5)),2.1,140);for(const u of[-1,1]){for(const k of[0,We])t(a,Qe(31,w=>r(k+u*(1.54-.73*w/30),.55+.45*w/30,1)),1.66,73);t(a,Qe(42,k=>r(u*(1.52+.08*Ae(k*.19)),.01+.57*k/41,1.2)),2.54,72);const o=f?[[0,48,45],[19,47,44],[55,47,47],[60,58,56],[99,62,53],[178,67,58],[220,71,65],[256,64,62],[293,75,67],[365,81,75],[434,85,80],[480,95,77],[527,85,66],[555,61,50],[571,22,28],[575,0,0]]:[[0,76,58],[9,76,59],[48,83,64],[116,92,75],[143,82,70],[172,61,49],[194,31,26],[198,0,0]];d(u>0?"Left sleeve":"Right sleeve",[u*172,f?-29:319,0],[0,0,u*(f?.19:.38)],()=>{function k(l,s,c=0){const[v,p,x]=S1(o,s),y=u*(f?116:72),M=Ae(s*We)**2,z=3.5*Ae(v*.096+4*Ae(l)+2*ot(l*2))*M+1.33*Ae(9*l-v*.051);return[y+(p+c+z)*Ae(l),v,(x+c+z)*ot(l)-17*M]}const w=(l,s,c,v)=>e(l,At(64,Math.ceil((c-s)*56),(p,x)=>k(vt*p,s+(c-s)*x,v)));if(w("rib",0,.134,0),w(f?"rain":"denim",.134,.45,0),w(f?"tape":"band",.45,.501,0),f)w("orange",.501,.616,0),w("rib",.616,.678,0),w("orange",.678,1,0);else if(w("denim",.501,1,0),u===-1){e("strap",At(20,20,(l,s)=>k(-.35+.81*l,.57+.21*s,2.5)));for(let l=0;l<3;l++)t(l===0?"tape":"signal",Qe(8,s=>k(-.21+.5*s/7,.61+l*.047,4)),2,16)}for(const l of[.01,.12,.45,.501])t("strap",Qe(45,s=>k(s*vt/44,l,1.8)),1.68,84);for(const l of[.52,2.78])t("strap",Qe(32,s=>k(l*u,s*.84/31,2.1)),1.47,64)})}if(f){const u=Qe(57,l=>r(0,l/56,5)).concat(Qe(10,l=>m(0,(l+1)/10,5)));t("rib",u,10,130),t("steel",u.map(([l,s,c])=>[l,s,c+8]),2.7,110);for(const l of[-1,1]){t("strap",Qe(48,c=>r(l*.14,c/47,4)),3.1,83),t("tape",Qe(30,c=>r(l*(.153+c*.031),.737+.024*c/29,4)),4,64);const s=(c,v,p=7)=>r(l*(.23+.69*c),v*.183+.157+c*.036,p);e("strap",At(28,18,s)),e("rain",At(28,12,(c,v)=>s(c,.78+v*.26,12)));for(const c of[0,.8,1])t("strap",Qe(22,v=>s(v/21,c,14)),2.82,48);for(const c of[.18,.8])g(...s(c,.866,15),3.2);if(l===1){const c=s(.79,.14,9);n("rubber",c,[18,11,6],3);for(let v=0;v<3;v++)n("steel",[c[0]-5+v*5,c[1],c[2]+3],[1.3,5,1])}}const[o,k,w]=r(0,.775,14);n("steel",[o,k,w],[14,20,12],3),n("orange",[o,k-22,w+6],[12,42,8],3),t("strap",[r(-.35,.642,2),r(-.35,.635,21),r(-.37,.594,21),r(-.37,.588,2)],5),t("orange",Qe(13,l=>r(-.41+.07*l/12,.619,24)),1.7,18);for(let l=0;l<7;l++)t(l===0?"orange":"tape",Qe(19,s=>r(We+(s/18-.5)*1.25,.649-l*.016,3)),1.6,32)}for(const u of[!1,!0]){const o=u?We:.53,k=u?2.21:1,w=(l,s)=>r(o+k*l,.609+k*s,4);for(let l=-4;l<=4;l++){const s=qo(l)>2?f?"orange":"signal":f?"tape":"denim",c=.0134*(5-qo(l));t(s,Qe(10,v=>w(l*.043+(v/9-.5)*.047,c*(v/4.5-1))),2.22*k,17)}t(f?"tape":"rib",Qe(18,l=>w((l/17-.5)*.406,-.081)),1.9*k,35)}}function Pl(e,t){const n=[];function d(g,b,f,i,a,h=!1){const r=[],m=new fe(g,b,f),u=[];function o(L,P="17242a",T=.36,N=0,G=.38){u.push([L.attributes.position.count,-2-G]),L.rotateY(i),L.translate(g,b,f),r.push({g:L,mat:[N?10:T>.4?11:12,P,T,N],gain:1,o:{}})}const k=(L,P,T,N,G,C,I,F,V)=>o((Math.min(L,P,T)<.005?new Mt(L,P,T):new so(L,P,T,1,Math.min(.004,L*.15,P*.15,T*.15))).translate(N,G,C),I,F,V),w=h?.224:a===3?.138:.3,l=h?.159:a===3?.13:.19,s=l*.5,c=(L,P,T,N,G,C,I=.73)=>o(new at(N,N,G,24).translate(L,P,T),C,I),v=(L,P,T)=>o(new fn(new N0(L.map(N=>new fe(...N))),24,P,7),T,.06,0,.59);a===4&&k(.17,1.02,.16,0,-.51,0,"657974",.71),k(w,.032,l,0,.016,0),k(w-.01,.002,l-.01,0,.033,0,"c29253",.77),k(w-.014,.006,l-.014,0,.037,0,"4a5961",.5),k(w*.76,.008,.002,0,.018,s,"060b11"),k(w*.69,.002,.002,0,.018,s+.001,"80fff9",0,2);for(const L of[-1,1])for(const P of[-1,1])c(L*(w/2-.016),.04,P*(s-.016),.0032,.0015,"b3bbc0"),c(L*(w/2-.016),.0409,P*(s-.016),.0016,4e-4,"151d21",0);for(let L=0;L<9;L++)k(.003,.001,.011,-w*.32+L*.005,.04,s-.022,"0a1016");for(let L=0;L<3;L++)k(.008,.004,.01,w*.21+L*.011,.041,s-.021,L?"151c21":"ff8236",.14,L?0:2);const p=s-.021;k(w*.21,.004,.006,0,.041,p,"cbf6ff",0,2);const x=n.length;t.uniforms.inspection.value[x].set(g+Math.sin(i)*p,b+.044,f+Math.cos(i)*p);const y=xl(a),M=a===0?.134:a===5?.265:a===1?.197:a===3?.118:.109;if(a===3){c(0,.044,-.024,.029,.008,"0d1a1d"),c(0,.078,-.024,.005,.06,"c39058");for(const L of[-1,1])k(.003,.06,.004,L*.007,.077,-.024,"8899a1",.78);k(.017,.017,.025,0,.109,-.016,"202b2d")}else if(a===5||a===4)c(0,.043,0,a===5?.061:.033,.006,"131b20"),c(0,.049,0,a===5?.042:.024,.006,"a77843");else{const L=h?.17:.311,P=h?-.062:-.07;c(0,.044,P,.016,.008,"10161d"),c(0,(L+.044)/2,P,.007,L-.044,"a68056"),k(.017,.012,h?.036:.088,0,L,h?-.072:-.035,"233641",.47),k(.058,.011,.023,0,L+.009,h?-.077:0,"11191d")}for(const L of y.children){const P=L.geometry,T=L.material;a===3&&P.rotateX(-.22),a===0&&P.rotateX(.5),a===5&&P.rotateZ(Math.PI),P.translate(0,M,0),o(P,T.color.getHexString(),T.metalness,T.emissiveIntensity>1?2:0,T.roughness),T.dispose()}h&&v([[.106,.02,.026],[.119,.02,.027],[.122,.006,-.03],[.115,.004,-.091],[.094,.008,-.111],[.077,.006,-.19],[.079,.008,-.212]],.003,"eb7731");const[[,z]]=J0({parts:r});let S=0;for(const[L,P]of u){const T=S+L;for(;S<T;S++)z.attributes.params.setXY(S,-1.05-x*.08,P)}const R=new Ve(z,t);R.name="Display "+a,e.add(R),n.push([R,m])}return d(24.427,.771,6.224,.08,0,!0),d(26.912,1.284,21.12,-Math.PI/2,5),d(26.866,1.284,21.648,-2.12,1),d(41.305,1.023,30.942,Math.PI,4),d(24.887,1.102,41.075,Math.PI,3),g=>{for(const[b,f]of n)b.visible=f.distanceToSquared(g)<83}}const Sl=new fe(0,1,0),Al=new fe(0,-.033,-.073);function jl(e,t,n,d){return d.set(t*.269,e.pedal?1.023:1.01,.166).sub(Al).applyAxisAngle(Sl,e.bar).addScaledVector(Tl,-.59).divide(n)}const Tl=new fe(0,0,1);function js(e,t,n,{ell:d,line:g}){const b="1a2127",f="303938",i="866744",a=(r,m,u,o,k,w,l)=>d(r,m*e,u,o,k,w,l,n,12,6);if(a(b,0,0,.004,.034,.03,.029),a(b,0,.005,-.034,.044,.022,.052),a(f,0,.008,-.065,.045,.014,.025),t){a(b,0,-.011,-.096,.042,.024,.018),a(b,0,-.035,-.106,.04,.023,.012),a(b,-.036,-.028,-.028,.015,.026,.022);return}const h=(r,m,u)=>{for(let o=0;o<m.length;o++){const k=m[o];o&&g(r,m[o-1],k,u,n,8),d(r,...k,u,u,u,n,8,4)}};for(let r=0;r<4;r++){const m=e*(-.031+.0205*r),u=.0105-4e-4*r,o=[];for(let k=0;k<=7;k++){const w=k*(.392-.014*r);o.push([m,-.033+.035*Math.cos(w),-.073-.035*Math.sin(w)])}h(b,o,u),a(f,m*e,.016,-.064,.009,.006,.015),a(i,m*e,.011,-.086,.006,.003,.003)}h(b,[[-.019*e,0,-.012],[-.035*e,-.018,-.031],[-.04*e,-.041,-.036],[-.037*e,-.059,-.048],[-.029*e,-.067,-.071]],.013)}const l1=new Set(["probe","check","array","letters","credit"]),Zt=(...e)=>new fe(...e),{sin:Jn,cos:Ll}=Math,Ts=Zt(-.017,-.077,.069),La=Zt(-.078,-.104,-.119),pa=Zt(.056,-.066,-.08),Il=Zt(-.04,.059,-.026),Ia=[3.67,[-135,-143,-172],70,61,79];function Fl(){const e=Hn(5,Ia);e.stamp(-19,-77,69,22,22,22,0),e.segment([[-20,-78,66,19],[-12,-99,35,17],[13,-99,12,17]],0),e.stamp(20,-98,11,37,15,28,0),e.stamp(-22,-86,28,13,21,26,0),e.segment([[-23,-79,42,13],[-23,-65,21,12],[-22,-49,6,11],[-12,-39,-6,10],[3,-37,-19,9.5],[12,-31,-25,8.8]],0);for(let t=0;t<4;t++){const n=-6+18.8*t,d=9.6-.46*t,g=[-64,-68,-56,-38][t];e.segment([[n-5,-99,21,d+4],[n,-99,-5,d+2],[n+8,-97,g*.47,d],[n+17,-93,g*.8,d-.36],[n+25,-88,g,d-1.1]],0)}return e.mesh()}function ql(){const e=Hn(6,Ia);return e.stamp(0,0,0,24,24,24,0),e.segment([[0,0,2,21],[-5,-5,-25,20],[-17,-15,-54,19]],0),e.stamp(-13,-18,-43,18,36,30,0),e.stamp(-26,-9,-32,17,20,23,0),e.segment([[-25,-9,-26,16],[-46,-20,-40,13],[-67,-28,-53,12],[-80,-38,-68,10],[-83,-55,-87,9]],0),e.segment([[-15,6,-38,13],[-26,5,-64,11],[-35,-10,-90,10],[-39,-26,-103,9],[-46,-42,-101,8.6],[-53,-55,-99,8]],0),e.segment([[-12,-8,-45,13],[-17,-14,-74,11],[-23,-32,-97,10],[-31,-53,-98,9.4],[-49,-67,-86,9],[-61,-72,-84,8]],0),e.segment([[-9,-25,-43,13],[-10,-34,-68,10],[-13,-51,-86,9],[-26,-65,-83,8],[-39,-69,-68,7.8],[-41,-63,-58,7]],0),e.segment([[-6,-42,-34,10],[-6,-50,-57,8],[-9,-65,-70,7.7],[-20,-76,-63,7.4],[-31,-73,-51,6.8]],0),e.mesh()}function Ls(e=!1){const t=Hn(e?14:7,Ia);t.stamp(0,0,0,25,22,23,0),t.stamp(-17,-8,-40,34,18,35,0),e?t.segment([[-15,-6,-26,18],[-35,-25,-44,14],[-46,-53,-52,11],[-54,-74,-62,10],[-57,-76,-82,9]],0):t.segment([[-15,-6,-26,18],[-37,-16,-41,14],[-55,-29,-60,11],[-61,-42,-65,9]],0);for(let n=0;n<4;n++){const d=-47+n*18,g=9.9-n*.76;t.segment([[d+8,-9,-39,g+5],[d,-13,-67+n*3,g+1],[d-6,-23,-93+n*8,g],[d-11,-40+n*2,-110+n*12,g-.6],[d-15,e?-56-n*.71:-56+n*3,-118+n*15,g-1]],0)}return t.mesh()}function H1({j:e,job:t,far:n,skin:d,pos:g,point:b,idx:f,ell:i,box:a,line:h}){const r=t==="fibre",m=t==="probe",u=t==="credit",o=t==="letters";if(n)r&&!e?i(d,.031,-.02,-.049,.041,.045,.066,2):e?i(d,-.023,-.02,-.043,.041,.045,.061,2):i(d,.011,-.092,.007,.051,.023,.078,2);else{const k=r&&!e,{p:w,indices:l,shade:s}=k?Ls(!0):e?u||o?Ls(u):ql():Fl(),c=g.length/3,v=new st("#"+d);for(let p=0;p<s.length;p++)b((k?-1:1)*w[3*p],w[3*p+1],w[3*p+2],v,2,s[p]);if(k)for(let p=0;p<l.length;p+=3)f.push(c+l[p],c+l[p+2],c+l[p+1]);else for(const p of l)f.push(p+c);if(r&&!e)return;e?!u&&!o&&(i("be826b",-.09,-.051,-.082,.002,.009,.006,2,10,5),i("c79179",-.049,-.048,-.108,.0055,.007,.0022,2,10,4)):i("c18c78",.006,-.027,-.019,.006,.002,.007,2,10,4)}if(!(r&&!e)){if(e){if(o)return;if(u){a("cea765",-.068,-.066,-.102,.088,.003,.055,5),a("353c44",-.068,-.064,-.094,.085,.002,.009,4),a("86eac9",-.094,-.064,-.116,.011,.002,.009,6);return}const k=Il,w=l=>k.clone().lerp(La,l).toArray();if(r){for(const l of[-1,1]){const s=w(.73),c=w(.88);s[0]+=.005*l,c[0]+=.004*l,h(l<0?"db8427":"232832",w(.11),s,.006,4,9),h("bbbab1",s,c,.003,5,8),h("e7d5a1",c,w(1),.0021,5,8)}i("8e8a7c",...w(.11),.007,.007,.007,5,8,3);return}h(m?"c38132":"36404c",w(0),w(.765),m?.0095:.008,4,12),h("273230",w(.33),w(.68),.0102,4,12),h("a9a398",w(.756),w(.845),.006,5,10),h("d9d3b9",w(.84),w(1),.0026,5,8),h(m?"ff7a25":"77d8f7",w(.21),w(.248),.0098,6,12),i("263338",...w(0),.009,.009,.009,4,9,4);return}if(!o){if(a("28323a",.107,-.065,-.039,.227,.029,.171,4),m){a("215d4e",.107,-.046,-.039,.199,.012,.145,4),a("16272d",.107,-.036,-.039,.073,.019,.073,4),a("a0adb3",.107,-.023,-.039,.054,.01,.054,5);for(let k=0;k<8;k++){for(const w of[-1,1])a("bf9258",.076+.009*k,-.038,-.039+.046*w,.006,.011,.019,5);a("c09150",.055+.015*k,-.04,.031,.008,.009,.014,5)}for(let k=0;k<3;k++)a("1c2432",.173,-.036,-.077+.038*k,.033,.012,.021,4);if(a("6dddc4",.031,-.035,-.083,.017,.009,.014,6),!n)for(let k=0;k<7;k++)a("968357",.04+.002*k,-.039,-.083+.012*k,.0012,.001,.058,5),a("26373b",.026,-.036,-.068+.013*k,.016,.009,.007,4)}else{a("16363a",.107,-.048,-.039,.203,.006,.139,4);for(let k=0;k<7;k++){const w=.064+.029*Ll(k*1.36);a(k%3===0?"e4a045":"6dddc4",.024+w*.5,-.043,.012-k*.017,w,.002,.006,6);const l=.014+.084*Math.abs(Jn(k*.314));a(k<5?"6dddc4":"e4a045",.13+k*.009,-.043,.016-l*.5,.006,.002,l,6)}}if(!n)for(const k of[.003,.211])for(const w of[-.115,.037])i("807767",k,-.05,w,.003,.001,.003,5,8,3)}}}function Rl(e,t,n,d,g,b){const{job:f,c:i,lift:a,beat:h,move:r,active:m}=n,u=f==="probe",o=f==="letters",k=f==="credit",{upper:w,fore:l}=e.shape,s=e.boardFrame??(e.boardFrame=new $e),c=e.toolFrame??(e.toolFrame=new $e),v=.18+.114*a+.041*r;t||s.makeRotationFromEuler(new Ot(v,-.103+.071*r,.051-.054*h,"YXZ"));const p=Zt(-.135+.019*r,1.047+.055*a+.016*h,-.34-.016*r+.02*a),x=p.clone().sub(d);if(t){const y=i*(u?1.08:1.43),M=Math.floor(y),z=y-M,S=F=>{const V=Math.max(0,Math.min(1,F));return V*V*(3-2*V)},R=S((z-.29)/.58),L=F=>3.5+3.5*Jn(F*1.9),P=L(M)+(L(M+1)-L(M))*R,T=Jn(Math.PI*S((z-.16)/.84))**2,N=(1-m)*.063+m*T*.044,G=k?Zt(-.068,-.086,-.102):o?Zt(-.062,-.065,-.118):La,C=k?Zt(.143,-.033+N+.017*h,-.025):o?Zt(.123+.028*r,-.043+N,.016-.064*r):u?Zt(.076+P*.009,-.0315+N,.007):Zt(.054+P*.012,-.0405+N,.012-.017*(2+Jn(M)+(Jn(M+1)-Jn(M))*R));c.makeRotationFromEuler(new Ot(k||o?.28:.417-.047*h,.45+.067*r,-.32+.085*h,"YXZ")),b.copy(C).applyMatrix4(s).sub(G.clone().applyMatrix4(c));const I=b.clone().sub(d);I.length()>w+l-.004&&b.copy(d).add(I.setLength(w+l-.004)),c.setPosition(b)}else{const y=w+l-.018;x.length()>y&&p.copy(d).add(x.setLength(y)),s.setPosition(p.sub(Ts.clone().applyMatrix4(s))),b.copy(Ts).applyMatrix4(s)}return g.copy(Ft(d,b,t?Zt(1.1,-.64,.54):Zt(-.32,-1,.19),w,l)),n.support??(n.support=[]),n.support[t]=t?c:s,0}const c0=(...e)=>new fe(...e),{cos:Ro,sin:Z0,min:Ao,max:f1}=Math,Si=[[28,9.05,1.51],[8.6,9.38,1.645],[-10.9,8.85,1.49],[-29,7.78,1.16]],Ai=c0(.058,-.04,.065),jo=c0(-.069,.148,.062);function ji(){const e=Hn(4),t=(...n)=>e.stamp(...n,0);t(58,-40,65,20,23,20),t(57,-26,49,21,28,24),t(55,-10,32,18,33,22),t(53,-3,16,15,38,25),t(51,.5,2,12.7,35,16),t(37,3,48,15,23,15),e.segment([[44,-9,51,15],[32,11,48,13.2],[16,21,49,11.6],[-1,26,48.7,10.4],[-14,29,46.7,10],[-26,30,40,9.7],[-36,29,31,9]],0);for(const[n,d,g]of Si){const b=[[52,.83*n,20,d+2.8],[50,n,4,d+1.66]];for(let f=0;f<=6;f++){const i=f/6,a=g*i,h=d+.69-1.61*i,r=38+h+.39;b.push([Ro(a)*r,n-4*i*i,-Z0(a)*r,h])}e.segment(b,0)}return e.mesh()}const ua=(e,t)=>e.setX(e.x*t);function Nl({id:e,j:t,far:n,skin:d,form:g,add:b,ell:f,pos:i,idx:a,point:h}){const r=t?1:-1;if(n)f(d,.055*r,-.017,.04,.021,.043,.046,2),f(d,.046*r,0,-.009,.018,.04,.034,2),f(d,.018*r,-.006,-.041,.031,.035,.013,2);else{const{p:k,indices:w,shade:l}=ji(),s=i.length/3,c=new st("#"+d);for(let p=0,x=0;p<l.length;p++,x+=3){const y=k[x],M=k[x+1],z=k[x+2],S=Ao(1,.6+f1(0,Math.hypot(y,z)-.038)*29),R=M+.004*Ao(1,f1(0,-z/.046)**3),L=Ao(Math.abs(R-.0182),Math.abs(R+.0012),Math.abs(R+.02)),P=1-.48*Ao(1,f1(0,(.012-z)*70))*Math.exp(-((L/.00216)**2));h(r*y,M,z,c,2,S*P*l[p])}for(let p=0;p<w.length;p+=3)a.push(s+w[p],s+w[t?p+1:p+2],s+w[t?p+2:p+1]);const v=(p,x,y,M)=>{const z=new qt(1,9,5).scale(.00132,M,.0062).rotateY(p*r);b("cb9076",z.translate(r*y*Ro(p),x,-y*Z0(p)),2)};for(const[p,x,y]of Si)v(y-.045,.001*(p-3.8),.001*(36+2*x),55e-5*x);v(-2.357,.029,.0563,.0055)}const m=e===105?"e6d7b3":e===36?"514459":e===37?"913d3c":"2e7675",u=(k,w,l,s=!1)=>g(k,l.map(([c,v,p])=>[.001*c,.001*v,.001*v,0,0,p]),w,22,null,s);u(m,26,n?[[-68,33],[-45,38],[49,38],[65,42]]:[[-69,30],[-67,33],[-63,34],[-46,38,.92],[-38,38,.75],[38,38,.78],[44,38],[60,41],[65,41,.72]],!0),u("d4ab68",5,[[52,40],[54,41.6],[63,42.3],[65,41]]),u("203337",4,[[64,42],[68,42],[71,37],[72,36]],!0),n||(u("d3a972",5,[[-53,36.8],[-51,37.5],[-49,37.6]]),u("498383",26,[[71,29],[73,29],[73,27],[71,26]]),f("a87b47",-.01*r,.072,.01,.0076,.0037,.0076,5));const o=[c0(-.01,.071,.01),c0(-.015,.107,.014),c0(-.021,.122,.019),c0(-.034,.132,.032),jo.clone()].map(k=>ua(k,r));b("e5c987",new fn(new N0(o),n?4:13,.0038,n?5:9,!1),4),n||f("4d3427",r*jo.x,jo.y,jo.z,.00312,.00312,.00312,4)}const Is=e=>(e=Ao(1,f1(0,e)),e*e*(3-2*e));function Dl(e,t,n,d,g,b,f){if(b){const l=b.drinkActive??g;g=b.drinkActive=l+(g-l)*(1-Math.exp(-f*4.4))}const i=d==="date",a=i||e>=104,h=e===36?-1:1,r=a?(t/8.64+.5*(e%2))%1:(t*(.099+.004*(e%6))+e*.173)%1,m=(l,s)=>Is((r-l)/(s-l)),u=(m(.024,.192)-m(.408,.613))*g,o=(m(.072,.244)-m(.374,.544))*g,k=(m(.19,.25)-m(.363,.414))*Is((o-.84)/.16),w=.5+.5*Ro(n*1.91);return{job:d,c:n,active:g,move:w,cupArm:h===1?1:0,sipFocus:u,lift:o,seal:k,chat:a&&r>.61&&r<.94,lean:.03+.053*u,pitch:-.036-.166*u+.128*k,yaw:(i?h*(.33+.07*Z0(t*.92)):.155*Z0(n*.87))*(1-u)-h*.083*u,turn:(i?h*.19:.061*Z0(n*1.94))*(1-.8*u),smile:a?.43:.076}}const Bl=c0(0,-1,0),j0=c0(),Fs=c0(),Jo=c0(),G1=c0(),qs=c0(),_1=new Ht,Rs=new Ht,Vl=new Ot;function Cl({id:e,rig:t,shape:n,mat:d},g,b,{c:f,lift:i,seal:a,sipFocus:h}){const r=b?1:-1,m=b?12:9,u=t[m+2],o=d.uniforms.expression.value;o.x+=(.245-o.x)*a,o.y+=(1-o.y)*a*(.19+.08*Z0(4*f)),o.z*=1-.78*h,o.w-=(.56-.32*a)*h,d.uniforms.affect.value.x*=1-.83*a,u.makeRotationFromEuler(Vl.set(.036+.268*i+.024*Z0(2*f),r*(.36+.192*i+.054*Ro(f)),r*.05*i,"YXZ")),j0.copy(jo).multiplyScalar(-1),ua(j0,r).applyMatrix4(u),Fs.set(0,.04,-.082).applyMatrix4(t[2]).add(j0),j0.set(r*(.112+.017*Ro(f)),.26+(e>=104?.064:0)+.015*Z0(f*1.28),-.347+.012*Z0(f)),j0.add(Jo.setFromMatrixPosition(t[0])).lerp(Fs,i),j0.z-=.047*i*(1-i)*4,u.setPosition(j0),ua(Jo.copy(Ai),r).applyMatrix4(u);const k=Ft(g,Jo,j0.set(r*.45,-1,.34),n.upper,n.fore);G1.subVectors(k,g).normalize(),qs.subVectors(Jo,k).normalize(),_1.setFromUnitVectors(Bl,G1),t[m].makeRotationFromQuaternion(_1).scale(j0.set(1,n.upper/Nt.upper,1)).setPosition(g),Rs.setFromUnitVectors(G1,qs).multiply(_1),t[m+1].makeRotationFromQuaternion(Rs).scale(j0.set(1,n.fore/Nt.fore,1)).setPosition(k)}const Pt=(...e)=>new fe(...e),Ns=()=>new Ht,A1=Pt(0,1,0),El=Pt(1,0,0),Ds=Pt(0,0,1),{sin:Rn,cos:p1}=Math,W1=new Map;function Fa(e){if(W1.has(e))return W1.get(e);const t=[],n=[],d=[],g=(...r)=>n.push(r),b=(...r)=>d.push(r);if(e===8||e===9){t.push(-36,-21,67),g(...t,23,20,23),g(-24,-21,40,24,21,32),g(-4,-18,16,25,17,38),g(18,-15,4,21,14,38);for(let r=0;r<4;r++){const m=-25+19.4*r,u=[89,96,88,71][r],o=[9,9.2,8.6,7.5][r];b([10,-15,m+6,o+4],[29,-12,m,o+1.3],[u*.64,-10,m-5,o],[u*.87,-9,m-8,o-.28],[u,-8,m-10,o-1.14])}e===9?b([-33,-13,45,15],[-23,1,34,12],[-9,19,29,11],[8,22,22,10],[26,18,17,9]):b([-36,-17,41,15],[-25,3,30,13],[-14,19,22,11],[-10,37,16,10],[-9,50,10,9])}else if(e===10||e===11){const r=e===10,m=r?30:17,u=m+22;t.push(u,-22,m+41),g(...t,20,22,23),g(u,-8,m+20,20,30,25),g(m+16,-2,m,18,37,25),g(m+14,0,1,14,37,26);for(let o=0;o<4;o++){const k=29-o*19.5,w=[9.1,9.35,8.83,7.8][o];if(r)b([45,k*.84,7,w+4],[42,k,-20,w+2],[39,k,-36,w+1],[24,k-2,-49,w],[3,k-3,-50,w-.44],[-13+3*o,k-4,-49,w-1.2]);else{const l=[[32,k*.81,14,w+3]];for(let s=0;s<=7;s++){const c=s/7,v=c*(2.63-.033*o*o);l.push([(m+w+2-2.8*c)*p1(v),k-3*c,-(m+w+2-2.8*c)*Rn(v),w+1-2*c])}b(...l)}}b([u-7,-10,m+24,15],[m-3,8,m+16,14],[0,19,m+12,11],[-m+6,24,m+10,10],[-m-8,28,m-3,9.2])}else if(e===12){t.push(-7,-77,24),g(...t,23,22,23),g(-3,-61,6,34,20,24),g(1,-52,-13,37,16,22),b([11,-64,28,16],[18,-37,39,13],[20,-15,46,10],[17,6,47,9]);for(let r=0;r<4;r++){const m=29-r*19,u=9.4-r*.39;b([m*.81,-52,-16,u+2],[m,-44,-35,u+1],[m,-26,-53,u],[m,-11,-56,u-.4],[m,2+r%2*7,-50,u-1.1])}}else{t.push(47,102,-24),g(...t,21,22,21),g(33,75,-28,29,31,20),g(16,46,-30,34,24,17),b([25,71,-18,16],[0,59,-15,13],[-21,44,-12,11],[-34,29,-10,9.2]);for(let r=0;r<4;r++){const m=-12+19*r,u=9.4-r*.41;b([m,46,-31,u+3],[m-8,28,-37,u+1],[m-13,10,-31-3*r,u],[m-14,3+2*r,-16-6*r,u-.33],[m-10,6+2*r,-8-5*r,u-1])}}const f=[...n,...d.flat()],i=[0,1,2].map(r=>Math.min(...f.map(m=>m[r]-m[3+(r===0||m.length===4?0:r)]))-14),a=i.map((r,m)=>Math.ceil((Math.max(...f.map(u=>u[m]+u[3+(m===0||u.length===4?0:m)]))+14-r)/4)),h={wrist:Pt(...t).multiplyScalar(.001),pads:n,digits:d,bounds:[4,i,...a]};return W1.set(e,h),h}const $1=new Map;function Ti(e,t,n){const d=(e==="kettle"&&t===34?"shaker":e)+n;if($1.has(d))return $1.get(d);let g,b=Pt(),f=Ns(),i=Pt(1,1,1);if(e==="cargo"||e==="paper"){const m=e==="cargo";g=8,b=m?Pt(n?.318:.022,-.1475,-.049):Pt(n?.044:-.142,-.059,0),n&&(i.x=-1),m||(i.x*=.83,i.y=.85,i.z=.82)}else if(e==="scan"&&!n)g=9,b.set(.014,-.0725,-.028);else if((e==="scan"||e==="radio")&&n)g=10,b.set(-.026,-.066,0);else if(e==="kettle"&&t===34)g=4,b.set(-.045,n?-.034:-.125,0),i.set(n?1.18:-1.059,1,n?1.18:1.059);else if(e==="kettle"&&n)g=11,b.set(0,-.077,0),f.setFromAxisAngle(El,-Math.PI/2);else if(e==="sing"&&n)g=11,b.set(-.006,-.057,.012),f.setFromUnitVectors(A1,Pt(-.083,.148,.104).normalize()).multiply(Ns().setFromAxisAngle(A1,.31));else if(e==="bass")g=n?13:12;else return null;const a=new $e().compose(b,f,i),h=(g===4?Ai:Fa(g).wrist).clone().applyMatrix4(a),r={type:g,matrix:a,wrist:h};return $1.set(d,r),r}function Ul(e){const t=Fa(e),n=Hn(e,t.bounds);for(const d of t.pads)n.stamp(...d,0);for(const d of t.digits)n.segment(d,0);return n.mesh()}function Ol({id:e,job:t,j:n,far:d,skin:g,ell:b,pos:f,idx:i,point:a,add:h}){const r=Ti(t,e,n);if(!r)return!1;const{type:m,matrix:u}=r,o=m===4?null:Fa(m);if(d){const y=(M,z,S,R,L,P)=>{const T=Pt(M,z,S).multiplyScalar(.001).applyMatrix4(u);b(g,T.x,T.y,T.z,.001*R,.001*L,.001*P,2,6,3)};if(o){for(const z of o.pads)y(...z);const M=o.digits[1].at(-2);y(...M.slice(0,3),m<=9?36:23,m<=9?13:28,m<=9?27:19)}else y(55,-12,39,22,35,35),y(49,0,0,14,40,28),y(19,0,-39,27,35,14);return!0}const k=o?Ul(m):ji(),{p:w,indices:l,shade:s}=k,c=f.length/3,v=new st("#"+g),p=Pt();for(let y=0;y<s.length;y++)p.fromArray(w,3*y).applyMatrix4(u),a(p.x,p.y,p.z,v,2,s[y]);const x=u.determinant()<0;for(let y=0;y<l.length;y+=3)i.push(c+l[y],c+l[y+(x?2:1)],c+l[y+(x?1:2)]);if(o)for(const y of o.digits){const[M,z,S,R]=y.at(-1),L=Pt(M,z,S),P=L.clone().sub(Pt(...y.at(-2))).normalize(),T=m<=9?z>0?A1.clone():A1.clone().negate():m===12?Ds.clone().multiplyScalar(Math.sign(S)):m===13?Ds.clone().negate():Pt(M,0,S).normalize(),N=T.addScaledVector(P,-T.dot(P)).normalize(),G=Pt().crossVectors(N,P),C=new $e().makeBasis(G,N,P).setPosition(L.addScaledVector(N,R*.85).addScaledVector(P,-2).multiplyScalar(.001)),I=new qt(1,8,4).scale(.005,.00164,.0064).applyMatrix4(C).applyMatrix4(u);if(x){const F=I.index.array;for(let V=0;V<F.length;V+=3)[F[V],F[V+1]]=[F[V+1],F[V]]}h("c69278",I,2)}return!0}function Hl(e,t,n,d,g){const{job:b,lift:f,beat:i,c:a,move:h}=n,r=e.id,m=Ti(b,r,t);if(!m)return!1;const u=new $e;if(b==="cargo")u.makeRotationY(.055*Rn(a*1.9)).setPosition(-.17,1.153+.106*f+.012*i,-.322-.04*h);else if(b==="paper"){const o=e.mesh.scale.y;u.makeRotationY(.32*Rn(a*1.34)).setPosition(.049+.031*Rn(a),(.838+.087*f)/o,-.346-.043*h)}else if(b==="kettle"&&r===34){const o=Rn(a*11)*f;u.makeRotationZ(.21+.39*f+.16*o).setPosition(.063-.072*f,1.241+.133*f+.044*o,-.406+.027*o)}else if(b==="kettle")u.makeRotationY(.37*p1(a*2.1)).multiply(new $e().makeRotationX(-.16+.22*i)),u.setPosition(.059+.089*p1(a*2.1),1.195+.075*i,-.393+.045*Rn(a*2.1));else if(b==="scan")t?u.makeRotationX(-.33-.76*f).setPosition(.171-.176*f,1.19+.104*f,-.309-.041*h):u.setPosition(-.118,1.104+.043*f,-.42);else if(b==="radio")u.makeRotationZ(.16*f).setPosition(Pt(.182,1.158,-.351).lerp(d.clone().add(Pt(.126,.048,-.246)),f));else if(b==="sing")u.setPosition(d.clone().add(Pt(.066,.017,-.216-.093*f)));else if(b==="bass"){const o=t?.046+.012*p1(a*3.1):-.374+.095*h;u.makeRotationZ(-.339).setPosition(o,.097-.352*o+(t?.008*Rn(a*18):0),t?-.251:-.209),u.premultiply(e.rig[1])}return n.support??(n.support=[]),n.support[t]=u,g.copy(m.wrist).applyMatrix4(u),!0}function qa({pos:e,idx:t,point:n,panel:d},g,b){const f={r:1,g:1,b:1},i=2*Math.PI/b;function a(r,m,u=0){const o=Math.floor(r),k=Math.floor(m),w=r-o,l=m-k,s=g+3*(b*k+(o%b+b)%b),c=g+3*(b*k+((o+1)%b+b)%b),v=s+3*b,p=c+3*b,x=y=>e[s+y]*(1-Math.max(w,l))+e[p+y]*Math.min(w,l)+e[c+y]*Math.max(0,w-l)+e[v+y]*Math.max(0,l-w);return[x(0)+u*Math.sin(r*i),x(1),x(2)-u*Math.cos(r*i)]}function h(r,m,u,o,k=!1){const w=d(r,1),l=e.length/3;for(let s=0;s<u.length;s++)for(let c=0;c<m.length;c++){const[v,p]=o(m[c],u[s],c,s);if(n(...v,f,w,p),!c||!s)continue;const x=l+s*m.length+c,y=x-1,M=x-m.length,z=M-1;k?t.push(z,x,y,x,z,M):t.push(z,y,x,x,M,z)}}return{cut:h,pin:a}}function Gl(e,t,{coat:n,trim:d,fitted:g,neckline:b,far:f}){const{form:i,ribbon:a,ell:h}=e,r=(l,s,c)=>{b(l,s,c),l[1]-=Math.max(0,1-Math.abs(s)*3.8)*Math.max(c,0)*(g?.005:.012)};if(f){i(n,[[.459,.124,.083],[.483,.085,.076],[.488,.067,.06]],1,9,r,!1);return}i(n,[[.455,.121,.078,0,0,.48],[.461,.116,.08,0,0,.91],[.468,.102,.077],[.48,.088,.073],[.489,.08,.071,0,0,1.07],[.491,.077,.069],[.49,.063,.059,0,0,.66],[.483,.058,.057,0,0,.45]],1,32,r,!1);const{pin:m,cut:u}=qa(e,t,32);g&&i(d,[[.4855,.0833,.072],[.4876,.0821,.0718]],1,32,r,!1);const o=Array.from({length:24},(l,s)=>s+2);u(n,[-.4,-.36,-.29,0,.29,.36,.39],o,(l,s,c)=>{const v=[15e-5,.002,.0032,.0039,.0034,.0027,35e-5][c];return[m(l,s,v),[.35,.74,1.34,1.18,1.09,.86,.31][c]]});for(const l of[-1,1])u(d,[.271,.303],o,(s,c)=>[m(l*s,c,.00382),g?.52:.24],l<0);for(const l of[4.6,9.3,12.85,15.15,17.3,19.52,22.8]){const[s,c,v]=m(.015,l,.0052);h("d5b68e",s,c,v,.0052,.0052,.0026,5,8,4),h("634635",s,c,v-.0025,.0013,64e-5,45e-5,4,5,3)}if(g){for(const l of[17.3,19.52,22.8])for(const s of[-1,1]){const c=(v,p)=>m(s*v,l+p,.00485-.004*Math.max(0,(v-.36)/.43));a(d,[c(.15,.02),c(.36,.074),c(.62,.072),c(.79,.023),c(.74,-.043),c(.58,-.057),c(.18,-.041)],[85e-5,.00115,.00108,.00125,.00107,.00114,81e-5],1)}return}const k=[[.32,22.96],[.72,22.26],[1.24,21.45],[1.76,20.61],[2.29,21.46],[2.98,22.6],[3.81,23.73],[4.9,24.54],[5.91,25.04],[6.95,25.35]];for(const l of[-1,1]){let s=function([c,v],p,x,y){const M=c+(.52+.722*x-c)*p,z=v+(26.71-.053*x-v)*p,S=m(l*M,z,y+.004*Math.sin(p*Math.PI));return S[1]+=.003*p+.004*p*p,S};u(n,k,[0,.016,.06,.21,.38,.56,.73,.86,1],(c,v,p,x)=>[s(c,v,p,x===0?1e-4:x===1?.0045:.0059),x===0?.26:x===1?.42:1.32+.21*Math.cos(v*Math.PI)],l<0),u(d,k,[.065,.095],(c,v,p)=>[s(c,v,p,.00655),.41],l<0)}const w=[1.12,1.21,1.55,2,2.5,3,3.53,3.95,4.124,4.2];u(n,w,[14.62,14.76,15,16,17,17.72,18,18.14,18.23],(l,s,c,v)=>{const p=Math.abs((l-2.66)/1.54),x=c===0||c===w.length-1,y=s+(v<2?.58*p*p:0),M=x||v===0?45e-5:.0038+.0029*(1-p*p)+(v>5?.002:0);return[m(l,y,M),x||!v?.35:v===1?1.32:v===5?.6:v>5?1.45:1.15]}),u(d,w.slice(1,-1),[18,18.115],(l,s)=>{const c=(l-2.66)/1.54;return[m(l,s,.00652+.0029*(1-c*c)),.5]})}function _l(e,{trouser:t,trim:n,side:d,far:g}){const{form:b,pos:f}=e;function i(l,s,c){const v=Math.max(0,c),p=Math.max(0,-d*s),x=Math.min(1,(.024-l[1])*13);x>0&&(l[0]+=x*s*(.019*v*v-.008*p*(1-v)),l[0]-=d*.005*x*v*v,l[1]+=x*.009*v**6)}const a=[[-.09,.061,.137,-.066,0,.48],[-.085,.064,.14,-.067,0,.71],[-.08,.065,.141,-.067,0,.87],[-.069,.065,.141,-.067],[-.065,.064,.14,-.067,0,.87]],h=[[-.066,.063,.139,-.066,0,.58],[-.056,.064,.138,-.066],[-.043,.063,.137,-.065,0,1.2],[-.034,.063,.132,-.062,0,1.35],[-.028,.061,.127,-.059,0,1.41],[-.024,.059,.121,-.055,0,.88],[-.02,.059,.116,-.05,0,1.24],[-.013,.058,.109,-.043,0,1.19],[-.002,.055,.102,-.034,0,1.18],[.012,.053,.094,-.026,0,1.26],[.021,.052,.087,-.019],[.029,.053,.081,-.013],[.034,.054,.078,-.01,0,.69],[.031,.051,.071,-.008,0,.5],[.043,.05,.062,-.003,0,.77],[.066,.052,.06]];if(g){b("b4a589",[a[0],a[2],a[4]],4,9,i),b(t,[h[0],h[2],h[5],h[8],h[12],h[15]],1,9,i);return}b("b4a589",a,4,20,i),b("493f37",[[-.083,.06495,.141,-.067],[-.081,.06528,.14145,-.067]],4,20,i,!1);const r=f.length;b(t,h,1,20,i);const{pin:m,cut:u}=qa(e,r,20),o=[-4,-3,-2,-1,0,1,2,3,4];function k(l,s,c=0){const v=Math.abs(l)*.25,p=m(l,s-2.4*v*v,58e-5+c*v);return p[1]+=.00105-66e-5*v+c*(1-v),p}u(t,o,[6.37,6.52,6.69,6.87],(l,s,c,v)=>[k(l,s),[.35,1.8,1.55,.66][v]]),u(n,o,[6.525,6.708],(l,s)=>[k(l,s,7e-4),.37]);for(const l of[-1,1]){const s=[1.69,1.78,1.98,2.19,2.32,2.39],c=[7,8,9,10,11,12],v=(p,x,y)=>m(l*(p+(12-x)*.24),x,y);u(t,s,c,(p,x,y)=>{const M=v(p,x,.00165);return M[1]+=75e-5,[M,[.55,1.7,.57,.78,1.5,.5][y]]},l<0),u(n,[1.758,1.815],c,(p,x)=>[v(p,x,.00243),.26],l<0)}const w=Array.from({length:21},(l,s)=>s-10);u(t,w,[10.94,11.38,11.76],(l,s,c,v)=>[m(l,s,.001),[.66,1.52,1.13][v]]),u(n,w,[11.47,11.71],(l,s)=>[m(l,s,.00155),.35]),u(n,[9.68,10,10.32],[3,5,7,9,11],(l,s)=>[m(l,s,.0013),.43])}function Wl(e,t,{coat:n,trim:d,trouser:g,pack:b,far:f}){const{ell:i,box:a}=e,h=f?9:32,{cut:r,pin:m}=qa(e,t,h),u=(w,l,s)=>m(w*h/32,l,s),o=f?[7,12,16,20,23,25]:Array.from({length:24},(w,l)=>l+3);if(r(n,f?[-.26,.26]:[-.38,-.27,-.19,-.06,.07,.16,.26,.38],o,(w,l,s)=>{const c=f?.003:[.001,.004,.005,.005,.005,.006,.004,.001][s];return[u(w,l,c),f?.42:[.49,.63,.18,1.24,.5,.15,.85,.37][s]]}),!f){const[w,l,s]=u(0,19,.009);a("a08763",w,l,s,.011,.015,.009,5),a("342c26",w,l-.015,s-.004,.009,.028,.004,4,-.24);for(let c=0;c<17;c++){const v=u(.013,5+c*.8,.0057);a("766f66",...v,.004,.0017,.0018,5)}}for(const w of[-1,1]){const l=b?2.3:3.74,s=f?[0,.5,1]:[0,.024,.069,.24,.5,.75,.934,.977,1],c=(x,y,M)=>u(w*(.72+x*(l-.72)),y+.14*x,M);if(r(n,s,f?[14,17,18]:[13.78,13.91,14,15,16,17,17.81,17.94,18.02],(x,y)=>{const M=Math.min(1,x*19,(1-x)*19,(y-13.78)*6),z=.6+.4*Math.sin(x*Math.PI);return[c(x,y,.001+M*.012*z),.39+M*(.44+.11*z)]},w<0),!f)if(r(n,s,[17.14,17.18,17.33,17.91,18.49,18.81],(x,y,M)=>{const z=[.009,.018,.019,.016,.007,.001][M];return[c(x,y-.16*Math.sin(x*Math.PI),z),[.19,.47,1.37,1.01,.9,.62][M]]},w<0),i("74695c",...c(.5,17.39,.0193),.0046,.0045,.0024,5,8,4),w<0)r(d,s,[18.25,18.44],(x,y)=>[c(x,y,.0125),.74],!0);else for(let x=0;x<3;x++)r(d,[.1+x*.128,.177+x*.128],[18.17,18.51],(y,M)=>[c(y+.18*(M-18.17),M,.014),.86]);if(!b)continue;const v=f?[5,12,16,20,22,24]:Array.from({length:22},(x,y)=>y+3),p=x=>3.22+.031*(x-18)**2/2-.061*Math.max(0,15-x)+.39*Math.max(0,x-22);if(r(g,f?[-.67,.67]:[-.71,-.66,-.58,-.52,-.45,0,.45,.52,.58,.66,.71],v,(x,y,M)=>{const z=Math.abs(x);return[u((p(y)+x)*w,y,.014-.008*z),f?.4:[.11,.72,.23,.96,.38,.42,.38,.96,.23,.72,.11][M]]},w<0),!f){r(d,[-.42,.42],[20.48,20.68],(x,y)=>[u((p(y)+x)*w,y,.0155),.9],w<0);for(const[x,y]of[[11.3,.19],[12.04,.14],[12.89,.17]])r(d,[-.69,-.32,.32,.69],[x,x+y],(M,z)=>[u((p(z)+M)*w,z,.0157),.55],w<0)}}}const en=(...e)=>new fe(...e),{sin:u1,cos:da}=Math,$l=en(.011,-.008,.072),ha=en(0,-.268,0),ma=.75,Li=[27.6,8.6,-10.3,-27.6];function Xl(){const e=Hn(2),t=(...d)=>e.stamp(...d,0),n=d=>e.segment(d,0);t(11,-8,72,21,26,20),t(12,-7,56,22,30,24),t(17,-4,39,21,35,22),t(24,-3,19,15.9,38,24),t(26,-1,6,12.6,34,16),t(-4,13,38,16,24,19),n([[2,4,52,15],[-11,21,33,12.7],[-21,33,22,11.5],[-24,40,6,10.6],[-20,43,-10,9.9],[-12,43,-19,9.1]]);for(const[d,g]of Li.entries()){const b=[9.4,9.7,9.1,8.25][d],f=(1.5-d)*.78,i=d===3?2:0;n([[27,g*.82,21,b+2.8],[27,g,1,b+1.42],[22,g+f,-10,b+.97],[13,g+f,-19,b+.32],[1,g,-22,b],[-11,g-1,-19,b-.35],[-19,g-2,-11,b-.72],[-21+i*.24,g-3,1-i*3,b-1]])}return e.mesh()}function Yl({far:e,skin:t,form:n,add:d,ell:g,pos:b,idx:f,point:i}){if(e)g(t,.012,-.007,.052,.024,.031,.041,2),g(t,.011,.001,.008,.031,.044,.039,2),g(t,-.012,.029,.004,.016,.019,.034,2);else{const{p:r,indices:m,shade:u}=Xl(),o=b.length/3,k=new st("#"+t);for(let l=0;l<u.length;l++){const s=3*l,c=r[s],v=r[s+1],p=r[s+2],x=Math.min(1,.63+Math.max(0,Math.hypot(c,p)-.012)*28),y=Math.min(1,Math.max(0,(.024-p)*54)),M=v-.112*p,z=Math.min(Math.abs(M-.0181),Math.abs(M+85e-5),Math.abs(M+.019)),S=1-.49*y*Math.exp(-((z/.00214)**2));i(c,v,p,k,2,u[l]*x*S)}for(const l of m)f.push(o+l);const w=(l,s,c,v,p,x=1)=>{const y=new qt(1,10,6).scale(.00142,p,.0067*x).rotateY(v).translate(l,s,c);d("cb927c",y,2)};for(const[l,s]of Li.entries())w(l===3?-.0266:-.0281,(s-3)*.001,l===3?-.007:-.002,l===3?-.29:-.085,l===3?.0041:.0049);w(-.0192,.043,-.0231,-.83,.0058,1.11)}const a=(r,m,u,o=14)=>n(r,u.map(([k,w,l=0,s=1])=>[k*.001,w*.001,w*.001,l*.001,0,s]),m,o,null,!1);a("6d3721",1,[[-68,10,0,.72],[-65,14],[-62,15],[-56,15],[-52,14],[-42,12.5,0,.79],[48,12.5,0,.63],[55,14],[66,15],[71,13.5],[74,8],[75,0]],18),a("c89c55",5,[[-72,7],[-69,12],[-66,14],[-64,14],[-63,13]]),a("473a2d",4,[[-61,15.4],[-59,15.4]]),a("b4834a",5,[[59,14.7],[61,14.9]]),a("81949d",5,[[-244,6,29,.69],[-240,9,27,.79],[-234,8,19],[-226,7,9],[-216,6.3,2],[-201,5.7],[-136,5.7],[-77,7.7,0,.77],[-72,8.3,0,.62],[-68,9.1,0,.44]],12);const h=(r,m,u)=>{const o=new ka(m.map(([k,w])=>new no(.001*k,.001*w)),e?10:22);d(r,o.rotateX(-ma).translate(...ha),u)};if(h("b8bebb",[[0,-37],[13,-36],[26,-30],[35,-21],[41,-11],[42,-2],[43,0],[42,2],[40,1],[38,-9],[33,-19],[21,-29],[0,-34]],5),h("9b4922",[[40,-5.6],[35,-5],[13,-4.7],[0,-4.7]],4),!e)for(let r=0;r<5;r++){const m=r*2.4,u=new qt(1,7,4).scale(.0042,.0019,.0071).rotateY(m+.64).translate(.02*u1(m),-.0046,.02*da(m));d(["608835","ca6128","99af47","8a2420","dfbe79"][r],u.rotateX(-ma).translate(...ha),4)}}const Zl=en(0,1,0),Kl=en(0,-1,0),X1=en(),Y1=en(),Z1=en(),Bs=en(),wo=en(),K1=new Ht,Vs=new Ht,Ql=new Ot;function Jl({mesh:e,rig:t,shape:n,attention:d},g,b){const f=b*1.917+.18*u1(2.42*b),i=(.5+.5*da(f/3))**9,a=(1-i)**6,h=(.24+.76*a)*(1-.57*d),r=h*da(f),m=h*u1(f);X1.set(r1[0]+.031*a-.035*m,r1[1]-.022-.004*u1(2*f)+.066*i,r1[2]-.029*a+.044*r),X1.sub(e.position).applyAxisAngle(Zl,-e.rotation.y).divide(e.scale);const u=t[14];u.makeRotationFromEuler(Ql.set(ma+.041*m,.713-.086*r-.048*i,0,"YXZ")),wo.copy(ha).applyMatrix4(u),u.setPosition(X1.sub(wo)),Y1.copy($l).applyMatrix4(u);const o=Ft(g,Y1,wo.set(.74,-1,.81),n.upper,n.fore);Z1.subVectors(o,g).normalize(),Bs.subVectors(Y1,o).normalize(),K1.setFromUnitVectors(Kl,Z1),t[12].makeRotationFromQuaternion(K1).scale(wo.set(1,n.upper/Nt.upper,1)).setPosition(g),Vs.setFromUnitVectors(Z1,Bs).multiply(K1),t[13].makeRotationFromQuaternion(Vs).scale(wo.set(1,n.fore/Nt.fore,1)).setPosition(o)}const No=new fe(0,1,0),Ii=e=>Math.min(1,Math.max(0,e)),eo=e=>(e=Ii(e),e*e*(3-2*e)),Nn=e=>new fe().setFromMatrixPosition(e),Ra=e=>e===9?-1:1,sn=.033,e3=.39,va=(e,t,n)=>Ta(e.d,t,eo(e.start+(2*e.target-1)*n/e.d.seconds));function t3(e,t,n){const{d,x:g}=t,b=Math.sign(g-d.x);return new fe(d.x+b*(Vn.depth+Vn.radius),d.y+Vn.height+.084,d.z+n).sub(e.position).applyAxisAngle(No,-e.rotation.y).divide(e.scale)}function ga(e,t,n,d,g,b){const f=Ra(n),i=t3(e,t,d),a=new fe(Math.sign(t.x-t.d.x),0,0).applyAxisAngle(No,-e.rotation.y),h=b.clone().sub(i);h.y*=.35,h.normalize().lerp(a,.32).normalize();const r=No.clone().cross(h).normalize(),m=new $e().makeBasis(r,h,r.clone().cross(h)),u=new Ht().setFromRotationMatrix(m),o=new fe(-f*(.01824+.024*g),-.15+.036*g,-.01632).applyQuaternion(u),k=new fe(.02016*f,.02063,.00288).normalize().applyQuaternion(u),w=a.clone().addScaledVector(k,-a.dot(k));return o.addScaledVector(w,-.0094/Math.max(.26,w.length())),{wrist:i.sub(o),rotation:u}}function n3(e,t,n){const{d}=t,{mesh:g,rig:b,shape:f}=e,i=new fe(Math.sign(t.x-d.x),0,0).applyAxisAngle(No,-g.rotation.y);if(i.z<.16)return null;let a=1/0,h=null;for(const r of d.court?[-1,1]:[1])for(let m=0;m<=22;m++){const u=.26+m*.018,o=va(t,r,u);if(!(Math.abs(o)>d.w*.5-.085))for(const k of[9,12]){const w=Nn(b[k]),{wrist:l}=ga(g,t,k,o,.35,w),s=l.sub(w),c=s.length();if(s.z>.01||c>f.upper+f.fore+.14||c<.18)continue;const v=Math.abs(s.x)*.72+Math.abs(c-.464)+.48*Math.abs(u-.374)+Math.max(0,-Ra(k)*s.x-.154)+(!n&&t.target?4.8*(1-i.z)*(u-.26)+Math.max(0,.486+s.z)*2:0);v>=a||[-sn,sn].some(p=>{const x=va(t,r,u+p);if(Math.abs(x)>d.w*.5-.067)return!0;const{wrist:y}=ga(g,t,k,x,.35,w);return y.distanceTo(w)>f.upper+f.fore+.125})||(a=v,h={index:k,leaf:r,t:u,third:n})}}return h}function o3(e,t,n,d){const g=t.doors.reach,{mesh:b,rig:f,shape:i,mat:a}=e;if(g.plan===void 0&&(g.plan=g.cancel==null?n3(e,g,n):null),!g.plan||n!==g.plan.third)return;const{index:h,leaf:r,t:m}=g.plan,u=Ra(h),o=g.age,k=o-m,w=eo(o/(m-sn)),l=eo((k-sn)/e3),s=g.cancel==null?1:1-eo((o-g.cancel)/.18),c=w*(1-l)*s;if(!c)return;const v=Math.min(.065,Math.abs(k)),p=v-Math.max(0,v-sn)**2/(2*(.065-sn)),x=Math.abs(k)<sn?Ta(g.d,r):va(g,r,m+Math.sign(k)*p),y=ga(b,g,h,x,.35,Nn(f[h])),M=Nn(f[1]),z=y.wrist.clone().sub(Nn(f[h])),S=i.upper+i.fore-8e-4,R=Ii((z.length()-S+.03)/.16)*.408;z.y=0;const L=No.clone().cross(z.normalize()),P=new $e().makeRotationAxis(L,c*R);P.setPosition(M.clone().sub(M.clone().applyMatrix4(P)));for(const B of[1,2,9,10,11,12,13,14])f[B].premultiply(P);const T=Nn(f[h]),N=Nn(f[h+2]),G=Nn(f[h+1]),C=N.lerp(y.wrist,c);C.sub(T).clampLength(Math.abs(i.upper-i.fore)+.002,S).add(T);const I=G.sub(T).normalize().lerp(new fe(u*.83,-1,.34),c),F=Ft(T,C,I,i.upper,i.fore);d(f[h],T,F,Nt.upper),d(f[h+1],F,C,Nt.fore);const V=f[h+2],H=new Ht().setFromRotationMatrix(V).slerp(y.rotation,c);V.makeRotationFromQuaternion(H).setPosition(C);const W=a.uniforms.affect.value,A=.06+.29*eo((k+.126)/.093)*(1-eo((k-sn)/.102));W.w+=(A-W.w)*c}function a3(){const e=Hn(3);e.stamp(0,-3,1,22.5,20,26,0),e.stamp(-1,-21,0,21,29,32,0),e.stamp(-1,-37,1,18.1,29,36,0),e.stamp(-12,-35,-17,13,26,18,.12),e.stamp(-7,-44,23,11,27,14,0),e.stamp(-1,-56,1,14.9,20,36,0),e.segment([[-8,-15,-17,13],[-16,-32,-28,13],[-22,-49,-36,12],[-26,-63,-43,10.7],[-29,-74,-41,9.8],[-29,-86,-36,9],[-28,-91,-35,6.4]],1);for(let t=0;t<4;t++){const n=t-1.5,d=18.7*n,g=[9.45,9.58,9.08,8.05][t],b=[-79,-82,-78,-71][t],f=[74,80,74,61][t],i=[.77,1,1.12,1.33][t],a=[.6,1,0,-3][t];e.segment([[a,-43,d*.76,g+5.8],[a,-62,d*.96,g+3.5],[a,b,d,g+.8],[a-2*i,b-f*.28,d+n*.8,g-.23],[a-5*i,b-f*.485,d+n,g+.18],[a-12*i,b-f*.696,d+1.3*n,g-1.13],[a-15*i,b-f*.779,d+1.3*n,g-1.19],[a-23*i,b-f*.927,d+n,g-1.3],[a-26*i,b-f*.96,d+n,g-2.39]],0),e.segment([[a+14,-23,d*.45,4.7],[a+13,-55,d*.92,3.56],[a+9,b+3,d,3]],0)}return e.mesh()}function s3(e,t,n){const d=e?1:-1;n(t,[[-.165,.003,.006,-.01,-d*.024],[-.151,.009,.024,-.007,-d*.021],[-.134,.011,.034,0,-d*.014],[-.111,.011,.037,0,-d*.006],[-.079,.013,.039,0,0],[-.046,.021,.039,0,-d*.001],[-.014,.022,.029,0,0],[.012,.018,.023,0,0]],28,6,(g,b,f,i)=>{i>0&&i<4&&(g[0]-=d*.005*f,g[1]-=.006*f)}),n(t,[[-.096,.004,.005,-.035,-d*.028],[-.077,.01,.01,-.042,-d*.029],[-.046,.013,.014,-.033,-d*.021],[-.017,.011,.012,-.018,-d*.009]],31,5)}function i3(e,t,n,d){const g=e?1:-1;n(t,a3(),g);for(let b=0;b<4;b++){const f=(b-1.5)*.0197,i=[-.1435,-.151,-.141,-.121][b],a=[-.0084,-.0138,-.0172,-.0256][b]*g;d("c68770",a,i,f,.0047,.006,.0054,28,8,6)}}const Fi=`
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
`,r3=`
  if(kind!=2.){
   float thumb=paintId==2.&&p.x*(j==11?-1.:1.)<0. ? 1. : 0.;
   ${Fi}
  }else if(affect.z<.5&&p.y<-.071){
   // Keep the calibrated grip on Lan's cup and wrapped street food.
   float q=smoothstep(.07,.157,-p.y)*affect.w;
   p.x-=(j==11?-1.:1.)*.024*q;
   p.y+=.036*q;
  }`,c3=`
 #ifndef LAN_HERO
 if(kind==28.||kind==31.){
   float thumb=kind==31.?1.:dye/7.;
   ${Fi}
   kind=2.;
   dye=0.;
 }else
 #endif
`;let Q1;function l3(){if(Q1)return Q1;const e=256;let t=147533;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}const d=new Uint8Array(e*e*4),g=[4,8,16,32,64,128].map(i=>{const a=Float32Array.from({length:i*i},()=>n()-.5);return(h,r)=>{const m=h*i/e,u=r*i/e,o=m|0,k=u|0,w=(o+1)%i,l=(k+1)%i,s=(m-o)**2*(3-2*(m-o)),c=(u-k)**2*(3-2*(u-k));return(a[k*i+o]*(1-s)+a[k*i+w]*s)*(1-c)+(a[l*i+o]*(1-s)+a[l*i+w]*s)*c}}),b=i=>Math.min(255,Math.max(0,Math.round(128+i*255)));for(let i=0;i<e;i++)for(let a=0;a<e;a++){const h=4*(a+i*e),r=g[0](a,i),m=g[1](a,i),u=g[2](a,i),o=g[3](a,i),k=g[4](a,i),w=g[5](a,i),l=n()-.5,s=a+.71*u+.24*k,c=i+.53*m+.31*o,v=Math.floor(s/4)-Math.floor(c/4)&3,p=-Math.cos(s*1.5707963),x=-Math.cos(c*1.5707963);d[h]=b((v<2?p:x)*.305+.056*(p+x)+.21*l+.17*o),d[h+1]=b(.29*l+.32*w+.19*k),d[h+2]=b(.39*w+.4*k+.48*o+.18*l),d[h+3]=b(.66*r+.46*m+.28*u+.13*o)}for(let i=0;i<6700;i++){const a=e*n(),h=e*n(),r=.55+.64*n(),m=34+78*n();for(let u=(h|0)-1;u<=(h|0)+2;u++)for(let o=(a|0)-1;o<=(a|0)+2;o++){const k=((o-a)**2+1.23*(u-h)**2)/(r*r);if(k>=2.25)continue;const w=4*((o+e)%e+(u+e)%e*e)+1,l=Math.max(0,1-k)**2,s=Math.max(0,1-Math.abs(k-1));d[w]=Math.min(255,Math.max(0,Math.round(d[w]+m*(.14*s-l))))}}const f=new Co(d,e,e);return f.name="Indigo · twill, pores, pigment and dye",f.wrapS=f.wrapT=Aa,f.minFilter=ja,f.magFilter=Vo,f.generateMipmaps=!0,f.needsUpdate=!0,Q1=f,f}const f3=["b98370","ac775f","be8875","bd8c76","b7836c","b88972","b8846e","b6826c","b2816d"];function p3(e){return f3[e]||"b6816a"}const u3=`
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
`,d1=0,Xn=-Math.PI/2,h1=Math.PI,Yn=Math.PI/2,_0=3,m1=1,v1=2,qi=4,T0=7,Dn=r0.level,Cs=(e,t,n,d)=>Math.atan2(e-n,t-d);function d3(e,t){const n=Math.abs(t);return n<.38&&Math.abs(e-pn.post)<.38?!1:_r(e,t)||n<=r0.outer-.37&&e>=r0.west+.36&&(e<=r0.inner-.38||n>=r0.north+.39&&e<=5.77)}function h3(){const{bay:e,landing:t,apron:n,run:d}=r0,g=e-.41,b=e+.41,f=e+.5;function i(u,o){const k=o?g:b,w=o?f:g,l=o?-6.93:-5.93,s=o===u<0?-6.93:-5.93,c=[[5.48,e,2.48,u<0?h1:d1,"watch"],[4.88,k],[n+.06,k],[t-.06,k],[-1.36,f],[-4.63,f],[l,w],[l,10.88],[-6.77,9.1],[-6.77,2.35],[s,.73]].map(([v,p,...x])=>[v,u*p,...x]);return o?c:c.slice(1).reverse()}const a=[...i(-1,!0),...i(1,!1),...i(1,!0),...i(-1,!1)];function h(u){const o=gi(u.x,u.z);u.v=Math.min(u.v,1.31-.75*o),u.cadence=(1-o)/.665+o/d}const r=["Cable watch","Lighting checks","Sound runner","East relay","Shift change","Night courier"],m=[0,-.42,.31,.14,.47,-.28];return[30,44,17,4,18,39].map((u,o)=>{const k=mi(8107+o*83,"H-3 · "+r[o],u,1.31,a,"both",Dn,h);return k.hallRun=!0,k.offset=1.24+k.period*o/r.length+m[o],k})}function m3(){const e=Gr();for(const b of e)b.shift=qi;const t=(b,f,i={})=>e.push({route:b,shift:f,pose:i});function n(b,f,i,a,h,r,m,u=0,o=0){const k=3011+e.length*61,w={name:"H-3 · "+f,id:i,seed:k,offset:k*.319%32,height:.96+.082*(k*17%37)/36,stride:.68};t(w,b,{x:a,z:h,y:u,yaw:r,activity:m,speed:0,step:0,focus:1,reply:o})}function d(b,f,i,a,h,r,m,u,o=0,k="chat"){const w=e.length*.27;n(b,f+" A",i,h,r,Cs(h,r,m,u),"chat",o,w),n(b,f+" B",a,m,u,Cs(m,u,h,r),k,o,w+.5)}function g(b,f,i,a,h,r=0){t(mi(5107+e.length*83,"H-3 · "+f,i,a,h,"both",r),b)}for(const b of h3())t(b,T0);return d(T0,"Watch handover",40,37,-5.76,-8.62,-5.65,-7.43,Dn,"drink"),n(T0,"South lookout",38,-5.72,9.52,-.48,"drink",Dn),n(T0,"North rig",81,-4.47,-12.07,h1,"check",Dn),n(T0,"Signal desk",89,-5.69,7.96,d1,"check",Dn),d(_0,"Hoist crew",3,91,-5.74,3.77,-5.69,2.58,Dn,"scan"),n(_0,"Crane log",87,-5.71,-4.68,Xn,"letters",Dn),n(T0,"Bank interlock",55,-.79,-10.88,d1,"check"),n(T0,"Pressure tags",58,4.87,-10.34,Xn,"scan"),d(T0,"At the loading bay",18,98,-5.67,11.77,-4.47,11.31),g(T0,"Parts delivery",29,.98,[[.56,12.72,4.7,h1,"cargo"],[-2.57,12.77,3.6,Yn,"cargo"]]),g(T0,"Aisle steward",32,1.19,[[4.62,-2.93,4.2,d1,"check"],[4.8,1.46,2.65,Xn,"check"]]),d(_0,"Shift lead",39,22,-2.38,1.53,-1.22,1.24,0,"check"),d(_0,"Meal break",37,4,3.49,2.9,3.25,4.23),d(_0,"Parts queue",74,17,-5.35,6.92,-4.89,8.18),n(_0,"Box intake",101,-5.68,3.41,Yn,"cargo"),n(_0,"Inventory",44,-4.86,1.98,Yn,"check"),g(_0,"Floor courier",95,1.3,[[.11,-7.12,3.5,Xn,"cargo"],[.36,-1.77],[.15,2.56],[.05,8.14,4.8,Yn,"cargo"]]),g(_0,"Manifest",87,.99,[[-1.57,4.54,4.3,h1,"letters"],[-1.4,9.71,2.1,Xn,"letters"]]),d(m1,"Dispatch",40,59,3.14,-2.13,3.05,-.9,0,"scan"),n(m1,"Batch receipt",49,-1.17,-6.98,Yn,"check"),d(m1,"Load ticket",17,52,-4.92,-.44,-6.04,-.59,0,"letters"),d(v1,"After hours",18,38,-2.72,-3.12,-3.91,-3.41,0,"drink"),d(v1,"Night class",32,3,1.96,-.69,2.47,-1.84),g(v1,"Night parcels",98,1.14,[[-3.49,9.91,3.2,Yn,"cargo"],[-3.19,.16,4.7,Xn,"cargo"]]),e.push(...li()),e.map(b=>({...b,hall:!0,homeX:b.pose.x,homeZ:b.pose.z,homeYaw:b.pose.yaw,ox:0,oz:0,last:-1,d:0,rank:0,drawn:!1}))}function v3(e,t,n,d){if(!(e.shift&(d?qi:n>.5?v1:m1)))return null;const{route:g,pose:b}=e;if(g.console)return b;if(g.nodes)return vi(g,t,n,b),g.hallRun&&(b.hallRun=!0,b.y=ca(b.x)),b;b.x=e.homeX,b.z=e.homeZ;const f=(t*.288+(b.reply||0))%1;return b.chat=b.activity==="chat"&&f>.05&&f<.45,b.yaw=e.homeYaw+(g.crew?0:.061*Math.sin(t*.71+g.offset)),b}const{abs:Ut,sin:ko,cos:Mo,max:Vt,min:Ct,sqrt:zo}=Math,e1=18,J1=4,g3=[0,1].map(e=>bi.map((t,n)=>En(n,0,e)).filter((t,n)=>n&&n!==17&&n!==18));function b3(e,t){return e.rank-t.rank}const x3=[[1,0,1],[-1,0,1],[.8,.6,1],[-.8,.6,1],[.8,-.6,1],[-.8,-.6,1],[.8,.6,.82],[-.8,.6,.82],[.8,-.6,.82],[-.8,-.6,.82]];function y3(){const e=m3(),t=Wr.map(p=>({route:p,pose:{},drawn:!1,ox:0,oz:0,last:-1,d:0,rank:0,prevX:0,prevZ:0,fresh:!0})),n=new Map(t.map(p=>[p.route,p])),d={v:{},footBlocked:(p,x)=>d.player.footBlocked(p,x)},g=[],b=[],f=[],i=[],a=[];let h=-1,r=1/0,m=1/0,u=-1,o=0;function k(p,x,y){r=p,m=x,u=y,g.length=a.length=0;for(const M of t){const z=M.route;z.shift!=="both"&&z.shift==="night"!==y||(p-z.x)**2+(x-z.z)**2<=(e1+J1+z.radius)**2&&g.push(M)}for(const M of g3[+y])(p-M.x)**2+(x-M.z)**2<=(J1+7)**2&&a.push(M)}function w(p,x,y,M){var z;return x.y===r0.level||x.hallRun?!d3(y,M):y>42.16&&Ut(M)<23.75&&Ut(x.y-ps(y,M))>.45?!0:(z=p.footBlocked)==null?void 0:z.call(p,y,M)}function l(p,x,y,M,z){let S=.2304;for(let R=0;R<i.length;R++){const L=i[R];if(p===L||Ut(p.y-L.y)>.65)continue;const P=x-L.x,T=y-L.z;if(P*P+T*T>9)continue;const N=M+L.speed*ko(L.yaw),G=z+L.speed*Mo(L.yaw),C=Ct(.4,Vt(0,-(P*N+T*G)/Vt(.001,N*N+G*G))),I=(P+C*N)**2+(T+C*G)**2;I<S&&(S=I)}return S}function s(p,x,y,M){var H;const z=p.pose,{x:S,z:R}=z,L=Math.sign(R)*r0.bay,P=Math.sign(R-L),T=(x.p.z-L)*P,N=.61,G=Vt(1.6,Ct(3,.89+.54*Ut(((H=x.v)==null?void 0:H.x)||0))),C=Vt(0,Ct(1,(G-Ut(S-x.p.x))/(G-.57))),I=T>.304?Vt(-.14,Ct(.41,T-.545)):N,F=(P*I+L-R)*C*C*(3-2*C),V=y*1.72;p.oz=M?F:p.oz+Vt(-V,Ct(V,F-p.oz)),p.ox=M?0:p.ox-Vt(-V,Ct(V,p.ox)),z.z=L+Vt(-N,Ct(N,R+p.oz-L)),z.x=S+p.ox,z.y=ca(z.x)}function c(p,x,y,M){var ee,ce;const z=p.pose,{x:S,z:R}=z;if(p.route.hallRun&&S>-.12&&S<4.63)return s(p,x,y,M);const L=S-x.p.x,P=R-x.p.z,T=-z.speed*ko(z.yaw),N=-z.speed*Mo(z.yaw),G=T-(((ee=x.v)==null?void 0:ee.x)||0),C=N-(((ce=x.v)==null?void 0:ce.z)||0),I=G*G+C*C,F=x.bike&&!x.bike.sky&&Number.isFinite(x.bike.yaw),V=F?ko(x.bike.yaw):0,H=F?Mo(x.bike.yaw):0,W=I>.001?Ct(F?.56:.38,Vt(0,-(L*G+P*C)/I)):0,A=L+W*G,B=P+W*C,X=Ct(.59,Vt(-.59,A*V+B*H)),_=A-V*X,Y=B-H*X,K=_*_+Y*Y,j=x.bike?.89:.615;let U=0,$=0;if(K<j*j){let te=_,J=Y;F?(te=H,J=-V):I>.04?(te=C,J=-G):K<.01&&(te=Mo(z.yaw),J=-ko(z.yaw));const Z=zo(te*te+J*J);te/=Z,J/=Z;const ae=te*p.ox+J*p.oz,se=_*te+Y*J;(Ut(ae)>.08?ae<0:Ut(se)>.04?se<0:p.route.seed%2)&&(te=-te,J=-J);let ie=1/0;for(const[oe,me,ge]of x3){const be=oe*te-J*me,Le=oe*J+te*me,Me=_*be+Y*Le,qe=Ct(.94,zo(Me*Me+j*j-K)-Me)*ge,Ee=be*qe,Ye=Le*qe;if(w(x,z,S+Ee,R+Ye))continue;const Ze=l(z,S+Ee,R+Ye,T,N),Fe=Ct(.59,Vt(-.59,(A+Ee)*V+(B+Ye)*H)),Ce=30*(F?Vt(0,.7**2-(A+Ee-V*Fe)**2-(B+Ye-H*Fe)**2):0)+40*(.48*.48-Ze)+.13*qe+(Ee-p.ox)**2+(Ye-p.oz)**2+(me?.5:0)+(ge<1?.26:0)+(W>0&&w(x,z,S+Ee+T*W,R+Ye+N*W)?2:0);if(Ce<ie&&(ie=Ce,U=Ee,$=Ye),Ce<.5)break}}else if(!p.ox&&!p.oz)return;const Q=U-p.ox,ne=$-p.oz,D=zo(Q*Q+ne*ne),q=M?1:Ct(1-Math.exp(-y*(K<j*j?15:7)),y*2.45/Vt(.001,D));let O=p.ox+Q*q,E=p.oz+ne*q;O*O+E*E<4e-6&&(O=E=0);for(let te=0;te<3;te++){let J=!1;for(let Z=-1;Z<i.length;Z++){const ae=Z<0?x.p:i[Z];if(z===ae||Ut(z.y-ae.y)>.65)continue;const se=S+O-ae.x,ie=R+E-ae.z,oe=Z<0&&F?Ct(.59,Vt(-.59,se*V+ie*H)):0,me=se-oe*V,ge=ie-oe*H,be=me*me+ge*ge,Le=Z<0?x.bike?.56:.485:.45;if(be>=Le*Le||be<1e-6)continue;const Me=zo(be);let qe=Le/Me-1;if(Z<0&&F&&w(x,z,S+O+me*qe,R+E+ge*qe)){let Ee=0,Ye=qe;for(let Ze=0;Ze<4;Ze++){const Fe=(Ee+Ye)*.5;w(x,z,S+O+me*Fe,R+E+ge*Fe)?Ye=Fe:Ee=Fe}qe=Ee}O+=me*qe,E+=ge*qe,J=!0}if(!J)break}if(!M){const te=S+O-p.prevX,J=R+E-p.prevZ,Z=zo(te*te+J*J);Z>y*4.7&&(O=p.prevX-S+te*y*4.7/Z,E=p.prevZ-R+J*y*4.7/Z)}w(x,z,S+O,R+E)&&(!M&&!w(x,z,p.prevX,R+E)?O=p.prevX-S:!M&&!w(x,z,S+O,p.prevZ)?E=p.prevZ-R:O=E=0),p.ox=O,p.oz=E,z.x=S+O,z.z=R+E,p.route.hallRun?z.y=ca(z.x):z.x>42.16&&Ut(z.z)<23.75&&(z.y=ps(z.x,z.z))}function v(p,x,y){var C;o++,f.length=b.length=i.length=0;const M=Vt(0,Ct(.1,x-h)),z=x<h||x-h>.3;h=x;const S=p==null?void 0:p.company;if(S==null||S.nearby.clear(),!(p!=null&&p.p)||p.atHome||p.p.y>10)return f;const{x:R,y:L,z:P}=p.p,T=y>.5,N=p.bike?32:16,G=n.get((C=S==null?void 0:S.active)==null?void 0:C.route);if(G&&S.actor){const I=Object.assign(G.pose,S.actor);G.d=(R-I.x)**2+(P-I.z)**2,G.rank=-1,G.talking=S.conversation===S.active,G.talking&&(I.speed=0,I.focus=1,I.yaw=Math.atan2(I.x-R,I.z-P)),f.push(G),i.push(I),S.nearby.set(S.active,I)}(u!==T||(r-R)**2+(m-P)**2>J1**2)&&k(R,P,T);for(let I=0;I<g.length;I++){const F=g[I],V=F.route;if(F===G||p.friday&&V.name.startsWith("Annex ·")||(R-V.x)**2+(P-V.z)**2>(e1+V.radius)**2||!V.ramp&&Ut(L-V.y)>5.5)continue;F.prevX=F.pose.x,F.prevZ=F.pose.z;const H=S==null?void 0:S.identify(V);F.talking=!!H&&S.conversation===H;const W=F.talking&&F.last===o-1?F.pose:vi(V,x,y,F.pose),A=(R-W.x)**2+(P-W.z)**2+2*(L-W.y)**2;A>=e1*e1||(F.d=A,F.rank=H&&A<9?0:F.drawn?A-Ct(.24*A,9):A,f.push(F),!(A>49||Ut(L-W.y)>1.4||W.y===4.8)&&(F.fresh=F.last!==o-1||z,F.fresh&&(F.ox=F.oz=0),F.last=o,i.push(W),H&&S.nearby.set(H,W),F.talking?(W.speed=0,W.focus=1,W.activity="chat",W.chat=!0,W.yaw=Math.atan2(W.x-R,W.z-P)):(A<N||F.ox||F.oz)&&b.push(F)))}if(R>-9.6&&R<9.8&&Ut(P)<15.6&&L<9)for(const I of e){I.prevX=I.pose.x,I.prevZ=I.pose.z;const F=v3(I,x,y,p.friday);if(!F)continue;const V=F.y-L;I.d=(R-F.x)**2+(P-F.z)**2+V*V,I.rank=I.d*(I.route.crew?.016:F.y>0?.22:.54)*(I.drawn?.85:1),f.push(I),!(I.d>49||Ut(V)>1.4)&&(I.fresh=I.last!==o-1||z,I.fresh&&(I.ox=I.oz=0),I.last=o,i.push(F),!I.route.crew&&!I.route.console&&(I.d<N||I.ox||I.oz)&&b.push(I))}if(b.length){for(const I of a)i.push(I);if(R>9&&R<25&&Ut(P)<19&&i.push(En(17,x,y),En(18,x,y)),G&&S.actor){const I=S.actor;d.player=p,d.p=I,d.v.x=-I.speed*ko(I.yaw),d.v.z=-I.speed*Mo(I.yaw),i.push(p.p);for(const F of b){const V=(F.pose.x-I.x)**2+(F.pose.z-I.z)**2;c(F,V<F.d?d:p,M,F.fresh)}}else for(const I of b)c(I,p,M,I.fresh)}return f.sort(b3),f}return{crowd:t,dancers:e,sample:v}}const w3=[3168621,12887159,7418929,9615276,11763763,2902341,4540006,12019015,13287593,3757652,8668242,5864087,8550485,4208708,13603194,6912361,2180962,12303267,14469024,3695717,5844803,10183243,6055793,2633277],k3=[2573912,5532774,11363128,4810106,9062461,3561307,6776655,12683062],M3=[2241603,4473414,2894127,6376509,4409405,2304053,4479597,4732483,7825489],z3=[14531716,3948866,9020057,11902853,2112850,7683644,12370346];function P3(e,t,n,d){let g=(e+1)*48271;const b=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,f=w=>w[Math.floor(w.length*b())],i=n||t==="cargo"||t==="scan"||t==="probe"||t==="radio",a=f(i?k3:w3),h=f(M3),r=f(z3),m=b(),u=i?n||m<.45?4:m<.7?3:0:m<.47?0:m<.62?1:m<.74?2:m<.88?3:m<.96?-14:17,o=b()-.5,k=!n&&t!=="cargo"&&b()<.085;return{dye:a,denim:h,edge:r,pattern:u,chest:1+o*.115+.062*(b()-.5),waist:1+o*.166+.115*(b()-.5),limbs:.974+o*.146+.064*(b()-.5),faceWidth:.94+.12*b(),faceHeight:.965+.07*b(),portrait:k?+d:(d?6:3)+Math.floor(b()*3),elder:k,tan:.71+.42*b(),warmth:b()-.5,pace:.87+.26*b(),ease:b()-.5}}function S3(e,t,n){if(e.length<=18)return 18;const d=n?23:34;let g=0,b=0;for(const f of e){if(f.hall&&t<9)return d;if(!(f.d>=49||Math.abs(f.pose.y-t)>1.4)&&(g+=Math.min(1,(49-f.d)/24),f.d<16&&(b+=Math.min(1,(16-f.d)/7)),g>=8&&b>=2))return d}return g=Math.min(8,g)*Math.min(1,b*.5),18+Math.floor((d-18)*Math.max(0,g-4)*.25)}const Zn=[[0,18,64,-25],[6,34,75,1],[15,45,79,18],[26,53,78,35],[42,60,79,57],[58,65,79,78],[80,72,80,94],[98,74,80,102],[112,75,80,104],[130,76,84,103],[151,77,84,98],[175,73,79,86],[197,57,64,69],[211,32,35,42],[217,3,1,8]],{sin:Pe,cos:ct,exp:Ri,abs:j1,max:K0,min:to,PI:cn}=Math,pe=(e,t)=>Ri(-e*e/(t*t));function Ni(e,t,n=1,d=1){const g=e/n,b=(7.3*pe(t-90,27)+2.55*pe(t-85,20))*pe(g,11.8+2.2*pe(t-111,15)),f=(t-74)/(t<74?10.1:13.6),i=11.95*Ri(-f*f*(.91+.18*f*f))*pe(g,10.3)*(1+.0032*g*g),a=4.75*pe(g,4.25)*pe(t-65.2,5.3),h=7.95*pe(g-12.3,6.1)*pe(t-70.5,6.8);return 2.8*pe(g-9.4,3.7)*pe(t-66.3,2.45)+1.29*pe(g-17.5,3.05)*pe(t-66,4.6)-h-d*(b+i+a)}function Di(e,t){return{19:0,21:1,27:1,31:0,33:2,23:5,105:0,1:7,2:3,4:4,5:6,18:3,24:5,37:4,55:8}[e]??(t?3+(e*7+(e>>2))%3:6+(e*5+(e>>2))%3)}function A3(e,t,n,d){const g=(t?.994:1.054)+.024*Pe(e*3.16+.5),b=(t?-1:3)+2.4*ct(e*1.45),f=1+.02*ct(3.5*e),i=e===33?4:1.5*Pe(e*.81),a=(t?.963:1.024)+.052*ct(e),h=(t?.98:1.052)+.064*Pe(e),r=[],{line:m}=Bi(e,t,n),u=new Map;function o(k,w,l){if(k<.028)return 1;let s=u.get(w);if(s===void 0||s.back!==l<0){const v=Math.atan2(w,l)-(d?0:.4*w+.066*w*l);s={height:m(v,ct(v)),back:l<0},u.set(w,s)}const c=to(1,K0(0,(k*1e3-s.height+11+K0(0,-l)*9)/(l>.56?13:26)));return 1-.963*c*c*(3-2*c)}for(let k=0;k<Zn.length-1;k++){const w=Zn[k],l=Zn[k+1],s=Zn[K0(0,k-1)],c=Zn[to(k+2,Zn.length-1)],v=l[0]-w[0],p=d?1:Math.ceil(v/(w[0]<132?1.84:4.5));for(let x=0;x<p;x++){const y=x/p,M=w[0]+v*y,[z,S,R]=[1,2,3].map(L=>w[L]*(1+2*y)*(1-y)**2+l[L]*(3-2*y)*y*y+v*y*(1-y)*((1-y)*(l[L]-s[L])/(l[0]-s[0])-y*(c[L]-w[L])/(c[0]-w[0])));r.push([M/1e3,(g*z+b*pe(M-34,22)+i*pe(M-56,30))*.001,S*f*.001,R*.001])}}return r.push([.217,.002,.001,.008]),{rows:r,shade:o,sculpt(k,w,l,s){if(!d){const T=Math.atan2(w,l)-.4*w-.066*w*l;w=Pe(T),l=ct(T),k[0]=r[s][1]*w}const c=k[1]*1e3,v=j1(k[0])*1e3;if(l<=0){k[2]=-r[s][3]*l;return}const p=pe(v-31,17),x=k[0]<0?-1:1,y=x*ct(e*18.1),M=pe(c-38,31);k[0]*=1-.017*pe(c-22,20)+.008*pe(c-67,18)+y*.011*M*l;const z=to(1,v/12);k[1]+=z*92e-5*y*pe(v-41,29)*pe(c-58,47);let S=-1e3*r[s][2]*l**.76;S+=p*(9*pe(c-105,13)-5.7*pe(c-104,6)-4*pe(c-123,8));const R=v-31,L=c-104-.077*R,P=K0(0,1-(R/16)**2);S-=1.95*pe(R,10)*pe(L,6.3),S-=1.28*pe(L-5.8*P,2.55)*P+.99*pe(L+6.8*P,2.75)*P,S+=1.09*pe(L-8.1*P-1.7,1.85)*P,S-=4.85*pe(v-39,24)*pe(c-82,22)+(i*.7+2.62)*pe(v-36,24)*pe(c-62,26),S-=2.65*pe(v,24)*pe(c-15,11),S+=.88*pe(v-21+(c-52)*.31,4.8)*pe(c-52,12),c>42&&c<167&&v<48&&(S+=Ni(v,c,a,h)),S+=1.14*pe(v,3.4)*pe(c-55,7),S-=5*pe(v,23)*pe(c-45,16)+3.4*pe(v-5,15)*pe(c-46,4)+4*pe(v,16)*pe(c-37,4.6),S+=1.79*pe(v,19)*pe(c-42,1.7)+1.72*pe(v,17)*pe(c-28,6)+1.85*pe(v-23,5.8)*pe(c-42,6.6),n&&(S+=1.4*pe(v-32,19)*pe(c-92,2.7)+1.9*pe(v-20+(c-56)*.39,2.4)*pe(c-56,15)),k[1]-=.004*pe(S+31,26)*pe(c,13)*to(1,l*3),k[2]=S*.001,k[1]+=z*9e-4*(1+.58*y)*pe(v-21,11)*pe(c-42,10)}}}function Bi(e,t,n){const d=.39*Pe(e*1.8+.7),g=!t,b=d<0?1:-1,f=g?.5+.5*Pe(1.53*e+.869):n?.8:.43,i=d-.18*b;function a(h,r){const m=K0(0,r),u=K0(0,-r),o=j1(h);return 91+m**.73*(n?90:g?65+14*f:83)-u*(34+6*f)-28*pe(o-1.25,.148)+27*pe(o-1.62,.29)+9*pe(o-1.93,.24)+9*pe(o-.79,.24)*f+7*pe(h-i,.105)+2.2*Pe(9*h+e)+2.8*ct(3*h)+4*Pe(4*h+e*.53)+1.6*ct(21*h)}return{part:d,short:g,crop:f,sidePart:i,line:a}}function j3({who:e,female:t,aged:n,far:d,hair:g,form:b,ribbon:f}){const{part:i,short:a,crop:h,sidePart:r,line:m}=Bi(e,t,n),u=[21,22,25,26,29,30,33].includes(e),o=n?"aea296":t?"49332f":"382723",k=d?6:19,w=i<0?1:-1;function l(c,v,p){const x=ct(c),y=Pe(c),M=K0(0,-x),z=m(c,x),S=(1-v)*Math.acos((z-122)/110),R=Pe(S),L=ct(S),P=.46*i*Pe(cn*v),T=a?-1:1,N=pe(c-r-w*.49,.65)*pe(v-.29,.39),G=pe(v-.49,.29)*(3.8+2.6*Pe(e*2.7+T*c)+1.6*ct(6*c+e))+N*(4+5*(1-h))-3.2*pe(c-r,.114+.28*v)*pe(v-.18,.41),C=pe(v,.106),I=p+G+2.25-.62*h-4*C+2.1*pe(v-.28,.19)*j1(y),F=x<0?114*x:102*x**.79,V=(1-to(1,v*4))*M**1.7,H=[(.087+I*.001-.004*C-.0017*h)*R*y+.006*i*v+.0022*w*N,.122+(.107+I*.001)*L+.009*P*y,.002-.001*(F+I*x)*R-.018*V];if(u){const W=K0(0,to(1,(H[1]-.104)/.043));H[0]*=1-.07*W,H[2]*=1-.23*W,H[1]-=.009*W}return H}if(b(g,Array.from({length:k+1},(c,v)=>[v/k,.08,.1]),3,60,(c,v,p,x)=>{const y=Math.atan2(v,p),M=x/k,z=l(y,M,1.1*Pe(13*y+e)+1.25*Pe(18*y+4*M+e));x||(z[0]*=.88,z[2]*=.82,z[1]+=.0019*ct(23*y+e)),c.splice(0,3,...z)},!1),d)return;if(!u)for(let c=0;c<116;c++){const v=((c+.41*Pe(19*c+e))/116-.5)*2*cn,p=v<r?-1:1,x=Pe(12*v+e),y=.5+.5*Pe(1.26+c*87.81),M=[],z=[];for(let S=0;S<=8;S++){const R=S/8,L=Pe(R*cn),P=v+(r-v)*.31*R+p*(.025+.061*x)*L+.056*Pe(9*R+c*221)*L,T=l(P,.017+R*.964,1.1+L*(1.3+y*2.1+x)+x*1.35);T[1]-=(.001+.009*y+(a?.004:.002)*x)*(1-R)**7,M.push(T),z.push(135e-6+.0031*L**.68*(.64+.39*y))}f(c%9?g:o,M,z)}const s=n?.008:a?.026-.012*h:.011+.011*(.5+.5*Pe(1.3+e*1.7));if(!u)for(let c=0;c<28;c++){const v=(c-13.5+.29*Pe(c*342+e))*.092,p=v<r?-1:1,x=.125+.165*pe(v-r-w*.57,.63),y=Pe(18*v+e)*.092,M=.51+.37*Pe(13*v+e)+.23*Pe(c*197);for(let z=-1;z<=1;z++){const S=c*167.7+e+z*43.71,R=.5+.5*Pe(S),L=[],P=[];for(let T=0;T<7;T++){const N=(T/6)**1.57,G=Pe(cn*N),C=(1-N)**3,I=.019*Pe(10*N+S)+.032*ct(8*N+c),F=v-p*x*G+.039*z*(1-.56*N)+y*Pe(4.2*N)+I*C,V=l(F,.004+.57*N,(z===0?2:1)+R*2+3*G),H=s*C*(.55*M+.34*R+.24*pe(v,.68));V[0]+=p*H*(.32+.18*ct(c*1.212))*pe(v,.79),V[0]+=p*C*(.0017*Pe(N*19+S)+.0025*ct(N*13+c)),V[1]+=.0025*Pe(N*16+S)*C,V[0]*=1-.076*C*pe(j1(v)-1.27,.34),V[1]-=H,V[2]-=C*(.001+.005*R+.21*H)*K0(0,ct(v)),L.push(V),P.push(52e-6+(z===0?.0036:.00115)*G**.82*(.65+R*.38))}f((c+5*z)%17?g:o,L,P)}}for(const c of[-1,1])for(let v=0;v<12;v++){const p=c*(1.003+.024*v+.009*Pe(v*23)),x=.5+.5*ct(v*491.33+e),y=[l(p-.055*c,.19,2.8),l(p,.084,2.9),l(p+.028*c,.036,3.49),l(p+.041*c,.02,3)];y[2][1]-=.007*x,y[3][1]-=.006+.011*x,y[3][2]+=.0027*Pe(v*19+e),f(v%7?g:o,y,[.001,.00135,64e-5,64e-6])}}function Vi(e,t){const n=t?[[.01,77,.5],[.75,85,.84],[1,81,.92],[.84,68,.78]]:[[.02,76,.49],[.23,76,.48],[.34,78,.61],[.47,82,.86],[.59,83.6,.95],[.69,81,.68],[.76,81,.75],[.83,85,.97],[.91,86,.99],[.99,84,.95],[1.02,80,.89],[.96,76,.78],[.77,67,.62]];return{rim:n,shape:(g,b,f,i)=>{const[a,h]=n[i],r=f*a,m=b*e*a,u=pe(r+.76,.36),o=pe(m+.53,.17)*pe(r+.046,.26),k=pe(m+.41,.19)*pe(r-.39,.27),w=pe(m+.74,.21)*pe(r-.05,.32),l=pe(m-.21+.33*r,.16)*pe(r-.22,.51),s=pe(r-.38-m*.27,.12)*pe(m+.09,.36),c=pe(m+.23,.34)*pe(r+.13,.25);g[0]=e*.001*(h+2.3*m+1.57*r+5*o+7.5*u*(1-a)+4.2*l+3.1*s-3.2*c-3*k-6*w-1.8*pe(r-.57,.36)),g[1]=.089+.0276*r-.0026*m,g[2]=7e-4+.0156*m*(1+.22*r-.18*u)+.0061*r+.0042*w+.0031*k-.0013*u}}}function T3(e,t,n,d){const{rim:g,shape:b}=Vi(e,d);n(t,g.map(([,,f])=>[0,1,1,0,0,f]),2,26,b)}function L3({id:e,who:t,hair:n,strand:d,far:g,form:b,ribbon:f}){const i=e===0?.206:e===4?.256:e===2?.312:.13,a=e===4?-.063:.03,h=t*2.19,r=(u,o,k=1)=>{const w=Pe(u*cn),l=u**3,s=(1-u)**6,c=o+.3*Pe(u*4+h)+.57*u+.117*Pe(8*u+h),v=.043*(.76+.36*w-.63*l)*k;return[a*u+.008*w*Pe(6*u+h)+v*Pe(c),.147-(.147+i)*u+.008*l*ct(3*o+h),.145-.04*s+.025*w+.016*l+.71*v*ct(c)]},m=g?8:16;if(b(n,Array.from({length:m+1},(u,o)=>[o,.04,.04]),3,g?9:18,(u,o,k,w)=>u.splice(0,3,...r(1-w/m,Math.atan2(o,k),.98+.07*Pe(o*12+k*5+w*.4)))),!g){for(let u=0;u<32;u++){const o=2*cn*u/32,k=u*25.77+h,w=[],l=[];for(let s=0;s<=13;s++){const c=s/13,v=c*(1-.135*(1+Pe(k))*.5),p=c**5,x=r(v,o+.16*Pe(8*v+k),.96+.124*ct(k));x[0]+=p*.012*ct(k),x[1]-=p*(.019+.022*ct(k+.4)),x[2]+=p*.014*Pe(k),w.push(x),l.push(15e-5+(.0018+.0018*(1+Pe(k)))*Pe(cn*c)**.54)}f(u%8?n:d,w,l)}for(const u of[-1,1]){const o=u*Pe(t*1.8+.7)>0;for(let k=0;k<12;k++){const w=k*51.251+h+u,l=.5+.5*ct(w),s=Math.floor(k/4)-1,c=k%4-1.5,v=[],p=[];for(let x=0;x<=10;x++){const y=x/10,M=Pe(y*cn),z=.052+.022*(1-(1-y)**5)+.004*M+.0027*l+.006*Pe(6*y+w)*y*y-.011*y**4,S=-.064+.046*y+.008*Pe(6*y+s*.45)*M+.0055*s+.009*y**3+.0016*c+.0012*Pe(5*y+w)+.005*(l-.5)*y*y;v.push([u*z,.172-(o?.099:.143)*y-.021*l*y*y-(.021+.016*s)*y**3,S]),p.push(75e-6+(65e-5+.0012*l)*M**.78)}f(k%7?n:d,v,p)}}}}const I3=`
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
`,F3=`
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
`,{PI:L0,sin:i0,cos:jn,min:ea,max:t1,abs:ta}=Math,Kn=17.11,na=10.79,W0=(...e)=>new fe(...e);function q3(e,t){const n=[],d=[],g=[],b=[],f=[];let i=0;function a(I,F,V=4){const H=new st("#"+I),W=n.length/3;n.push(...F.attributes.position.array),d.push(...F.attributes.normal.array);for(let A=0;A<F.attributes.position.count;A++)b.push(i,V),g.push(H.r,H.g,H.b);if(F.index)for(let A of F.index.array)f.push(W+A);else for(let A=0;A<F.attributes.position.count;A++)f.push(W+A);F.dispose()}const h="12191d",r="3e4c52",m="a83924",u="cf9d45",o="bcc2ae",k="93ffec",w=(I,F,V,H,W,A,B,X=4,_=0)=>a(I,new Mt(W,A,B).rotateY(_).translate(F,V,H),X),l=(I,F,V,H,W,A,B=4)=>a(I,new at(W,W,A,18).translate(F,V,H),B),s=(I,F,V,H,W=5)=>{const A=W0(...V).sub(W0(...F)),B=W0(...F).lerp(W0(...V),.5);a(I,new at(H,H,A.length(),7).applyQuaternion(new Ht().setFromUnitVectors(W0(0,1,0),A.normalize())).translate(...B.toArray()),W)},c=(I,F,V,H,W,A,B)=>a(I,new so(H,W,A,2,B).translate(0,F,V));c(h,.145,0,.37,.177,.492,.048),c(u,.247,.007,.415,.196,.497,.059),c(r,.323,.104,.382,.143,.258,.038),w(h,0,.201,-.242,.303,.103,.021);for(let I of[-1,1]){w(k,I*.101,.216,-.257,.073,.016,.009,6),s(h,[I*.145,.182,-.149],[I*.179,.102,-.259],.018),l(o,I*.179,.099,-.259,.03,.064,5);for(let F=-2;F<=2;F++)w(r,I*.208,.266,.072+F*.035,.004,.059,.017);w(m,I*.116,.264,.255,.068,.024,.009,6);for(let F of[-1,1])w(o,I*.171,.277,F*.186,.017,.013,.021,5)}w(h,0,.053,-.209,.194,.067,.094);for(let I=-3;I<=3;I++)w(o,I*.023,.059,-.259,.006,.044,.009,5);l(h,0,.37,-.098,.075,.059),l(m,0,.398,-.098,.078,.02),l(r,0,.418,-.098,.063,.029,5),w(o,0,.395,.109,.272,.013,.14,5);for(let I=-3;I<=3;I++)w(h,I*.034,.403,.109,.017,.007,.108,4,-.4);i=1,w("ffae23",0,0,-.078,.035,.013,.01,6);for(let I of[-1,1]){i=I<0?2:3,l(r,0,.08,0,.086,.029),l(u,0,.096,0,.071,.013);for(let F=0;F<30;F++){const V=F*L0/15;s(F%7===0?"d49d59":"243434",[.065*i0(V),.072,.065*jn(V)],[.136*i0(V+.21*I),.014,.136*jn(V+.21*I)],.011,4),F%5===0&&w(o,.041*i0(V),.105,.041*jn(V),.012,.009,.022,5,V)}i=I<0?4:5;for(let F of[-1,1]){const V=.188*F;a(h,new at(.072,.072,.066,20).rotateZ(L0/2).translate(V,0,0)),a(r,new at(.044,.044,.075,14).rotateZ(L0/2).translate(V,0,0),5);for(let H=0;H<5;H++){const W=H*L0*.4;w(u,.228*F,.028*jn(W),.028*i0(W),.009,.008,.008)}}}i=6,w("ffb122",0,0,0,.104,.014,.008,6);const v=[];for(let I=0;I<8;I++){i=I+7;const F=["dcc485","537246","ae5942","deb994"][I%4];for(let V of[-1,1])a(F,new Mt(.041,.003,.081).rotateZ(-V*.283).translate(.019*V,0,0));I%2===0&&w(r,0,.009,-.01,.034,.003,.012),v.push({x:Kn+.217*i0(I*2.43),z:9.07-I*2.384+.412*jn(I*7.32),done:!1})}const p=new kt;for(let[I,F,V]of[["position",n,3],["normal",d,3],["reflectance",g,3],["jointKind",b,2]])p.setAttribute(I,new Je(F,V));p.setIndex(f),p.boundingSphere=new hn(W0(),24);const x=Array.from({length:15},()=>new $e),y=new wt({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,glslVersion:t.glslVersion,uniforms:{...t.uniforms,rig:{value:x},firstPerson:{value:0},fit:{value:W0(1,1,1)},outfit:{value:W0(1,1,1)},expression:{value:new Qt},affect:{value:new Qt}}}),M=new Ve(p,y);M.name="Chổi 07 · Alley recycler",e.add(M);const z=new Ve(new un(.921,1.067).rotateX(-L0/2),new wt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.003,.006,.01,.68*exp(-dot(st,st)*18.));}"}));z.position.y=.008,M.add(z);let S=7.21,R=1,L=L0,P=.61,T=null,N=0,G=0,C=0;return M.userData.collected=0,(I,F)=>{const V=ea(.1,t1(0,T===null?0:F-T));T=F;const H=I==null?void 0:I.p;M.visible=!H||Math.hypot(H.x-Kn,H.z-S)<36;const W=H&&H.y<1&&ta(H.x-Kn)<(I.bike?1.28:.88)&&ta(H.z-S)<(I.bike?3.1:1.56),A=W&&(H.z-S)*R>-.25;if(N>0){N=t1(0,N-V);const B=N*N*(3-2*N);L=L0*(R===1?1-B:B)}else C=A?C+V:0,P+=(A?0:.662-P)*(1-Math.exp(-V*3.6)),A&&(P*=Math.exp(-V*11)),S+=R*P*V,G+=P*V/.072,(ta(S)>=na&&S*R>0||C>.78)&&(S=t1(-na,ea(na,S)),N=1,R*=-1,P=C=0);M.position.set(Kn,0,S),M.rotation.y=L,x[1].makeRotationY(F*5.12).setPosition(0,.398,-.098);for(let B of[-1,1])x[B<0?2:3].makeRotationY(B*13.74*F).setPosition(B*.179,0,-.259),x[B<0?4:5].makeRotationX(-G).setPosition(0,.077,.13*B);x[6].makeScale(W&&i0(F*15)>0?1:.001,1,1).setPosition(0,.29,-.245);for(let B=0;B<v.length;B++){const X=v[B],_=(X.z-S)*R;X.done&&_>8.3&&(!H||Math.hypot(H.x-Kn,H.z-X.z)>6)&&(X.done=!1),!X.done&&_<.182&&_>=.099&&!N&&(X.done=!0,M.userData.collected++);const Y=X.done?1:N||_<0?0:ea(1,t1(0,(.612-_)/.43)),K=(X.x-Kn)*(1-Y)+.048*i0(8*Y)*Y*(1-Y),j=X.z-S+.033*i0(Y*L0)*R,U=1-Y*Y;x[B+7].makeRotationFromEuler(new Ot(.417*i0(Y*L0),B*6.9-L+Y*3.12,.7*i0(Y*L0),"YXZ")).scale(W0(U,U,U)).setPosition(K*jn(L)-j*i0(L),.016+.049*Y,K*i0(L)+j*jn(L))}}}const{sin:Jt,cos:oo}=Math,To=(...e)=>new fe(...e),R3=To(0,1,0),N3={check:[21,22,25,32,44,49,51,55,56,57,80,81,82,84,88,89,90],scan:[58,59,91],cargo:[29,95,98,101],credit:[53,74,75,76,77,79,86],radio:[30],probe:[42,48,50,54,78,83,85,94,96,97],drink:[37,38,47,92,99,104,105],kettle:[34,45,46],letters:[43,52,87],paper:[102,103],date:[35,36],mix:[5],keys:[41],array:[2],sing:[93],bass:[100]},q0=new Map(Object.entries(N3).flatMap(([e,t])=>t.map(n=>[n,e])));function D3(e,{set:t,box:n,ell:d,line:g,chain:b,form:f}){const i=q0.get(e),a="a0adb3",h="1d2933",r="e4a045",m="6dddc4";if(i==="cargo"){t(11),n("ad7d53",.17,-.056,-.054,.296,.183,.218,1),n("866246",.17,.036,-.054,.292,.004,.029,4),n("e7d9b3",.17,.04,-.054,.123,.005,.109,1);for(let u of[.074,.266])n(h,u,-.056,-.054,.019,.192,.222,4),n(r,u,.046,-.087,.027,.009,.031,5);for(let u=0;u<14;u++)n("292d3d",.13+.006*u,.044,-.067,.001+.002*(u%2),.002,.032,4);n("9e332e",.191,.044,-.025,.055,.002,.016,4)}if(i==="scan"||i==="radio"){t(14),n(h,-.026,-.061,0,.058,.163,.061,4),n("596069",-.026,-.06,-.03,.064,.109,.009,5);for(let u=0;u<6;u++)n("1a2832",-.026,-.093+.013*u,-.037,.052,.006,.008,4);if(n(a,-.026,.022,0,.066,.017,.074,5),i==="scan"){n("ad2828",-.026,.019,-.06,.075,.069,.133,4),n(h,-.026,.019,-.128,.066,.055,.011,4),n("ff452e",-.026,.019,-.135,.047,.008,.003,6),t(11),n("dfdbbb",.067,-.068,-.028,.106,.009,.076,4),n("a22728",.059,-.061,-.051,.088,.007,.014,4);for(let u=0;u<9;u++)n("1f2126",.033+.006*u,-.061,-.017,.003,.007,.02,4)}else g(h,[-.035,.03,-.013],[-.036,.182,-.011],.007,4),n(m,-.026,.003,-.034,.026,.011,.005,6)}if(i==="kettle"){t(14);const u=-.045;if(e===34){f(a,[[-.178,.037,.037,0,u],[-.018,.046,.046,0,u],[.019,.03,.03,0,u],[.046,.023,.023,0,u]],5,14),f("64402c",[[-.099,.042,.042,0,u],[-.072,.045,.045,0,u]],4,14),f(h,[[.018,.032,.032,0,u],[.022,.032,.032,0,u],[.024,.029,.029,0,u]],4,18),f("bc9154",[[.041,.025,.025,0,u],[.047,.024,.024,0,u],[.048,.019,.019,0,u]],5,18);for(const o of[-.102,-.072,-.021]){const k=o<-.09?.043:.0465;f("c69851",[[o,k,k,0,u],[o+.003,k,k,0,u]],5,16,null,!1)}}else g("744b2e",[0,-.076,.052],[0,-.077,-.056],.015,4),g("beb9ac",[0,-.077,-.056],[0,-.137,-.207],.008,5),d("9f9c8e",0,-.138,-.239,.058,.011,.047,5),d(e===45?"c2934d":"ab5621",0,-.13,-.239,.051,.013,.041,4)}if(i==="letters"){t(11);const u=e===87?"eee2bf":e===43?"4674be":"a85949";for(let o=0;o<4;o++)n(u,.107,-.076+o*.0085,-.031,.222,.008,.172,1,0,o*.008);if(n(e===87?"a64326":"f3cb8c",.051,-.045,-.088,.115,.002,.022,1),e===87)for(let o=0;o<6;o++)n("413323",.089,-.044,-.063+o*.016,.14+.038*Jt(o),.002,.005,4);if(e!==87)for(let o=-2;o<3;o++)n("e7b25a",.071,-.044,-.025+o*.018,.164,.002,.003,1)}if(i==="paper"){t(14);const u=e===103?"eab34a":"d3e0d5";for(let o of[-1,1])n(u,-.049,-.026,o*.031,.186,.072,.006,1,-.51*o),n(u,-.049+o*.031,.023,0,.087,.072,.004,1,0,0,-o*.79);if(n("a94736",-.049,-.035,0,.163,.013,.059,1),e===103){t(1),n("1c5357",0,.212,.176,.287,.312,.122,4),n("da9854",0,.163,.24,.238,.134,.046,4),n("ffe8ad",0,.169,.265,.081,.028,.005,1);for(let o of[-1,1])b("213e43",[[o*.104,.175,.154],[o*.116,.434,.085],[o*.12,.457,-.055],[o*.116,.307,-.125],[o*.139,.136,-.066],[o*.106,.114,.156]],.018,1)}}if(i==="sing"){t(14),g(h,[.036,-.132,-.04],[-.047,.016,.064],.018,4),d("433e42",-.055,.027,.071,.034,.032,.034,5,16,10);const u=new fe(-.083,.148,.104).normalize(),o=new fe(u.y,-u.x,0).normalize(),k=new fe().crossVectors(u,o),w=(l,s,c)=>new fe(-.055,.027,.071).addScaledVector(u,c).addScaledVector(o,l).addScaledVector(k,s).toArray();for(let l=-4;l<=4;l++){const s=l*.0065,c=Math.sqrt(.034**2-s*s),v=[];for(let p=0;p<=16;p++)v.push(w(c*oo(p*Math.PI/8),c*Jt(p*Math.PI/8),s));b(l===0?"c18355":a,v,l===0?.0024:68e-5,5)}for(let l=0;l<12;l++){const s=l*Math.PI/6,c=[];for(let v=0;v<=10;v++){const p=v*.314159,x=.034*Jt(p);c.push(w(x*oo(s),x*Jt(s),.033*oo(p)))}b(a,c,53e-5,5)}g("c6884e",w(0,0,-.05),w(0,0,-.044),.019,5),g("675e50",w(0,0,-.204),w(0,0,-.199),.019,5)}if(i==="bass"){t(1);const u="874330";d(u,.079,.078,-.205,.162,.153,.042,4),d(u,-.01,.087,-.205,.163,.117,.044,4),g("c98252",[.045,.082,-.205],[-.558,.294,-.21],.037,4,8);for(const o of[.024,.073])n("221f20",o,.092-.35*o,-.247,.021,.064,.007,4,0,0,-.34);n("936743",.14,.047,-.247,.031,.06,.008,5,0,0,-.34);for(let o=-2;o<=1;o++)g("d9c694",[.142,.053+o*.009,-.251],[-.559,.303+o*.009,-.251],.0013,5);for(let o=0;o<10;o++)n("b69066",-.149-o*.036,.154+o*.0125,-.247,.004,.064,.006,5,0,0,-.34);b("453539",[[.157,.073,-.168],[.137,.393,.071],[-.087,.461,.054],[-.15,.402,-.065],[-.112,.116,-.208]],.019,4)}}const Es=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function B3(e,t,n=0){const d=(e*t+n)%1;return Es((d-.07)*5)*(1-Es((d-.48)*4.2))}function V3(e,t,n,d,g,b=q0.get(e)){if(!b)return null;const f=t*(.946+.008*(e%13))+e*4.872,i=1-n;if(b==="drink"||b==="date")return Dl(e,t,f,b,i,d,g);const a=i*B3(f,.153),h=i*(.5+.5*Jt(f*3.67)),r=i*(.5+.5*oo(f*1.91)),m=b==="sing"||b==="bass",u=e>=102,o=b==="keys"||b==="kettle"||b==="mix"||b==="array",k=(t*.19+e%2*.5)%1,w=u&&k>.11&&k<.45;return{job:b,c:f,lift:a,beat:h,move:r,chat:w,active:i,lean:u?.015+.084*a:o?.262+.079*r:m?.028:.105+.093*h,pitch:b==="scan"?-.47*a:m?-.03:u?-.31+.28*a:o?-.49+.16*r:-.507+.32*a,yaw:b==="scan"?.61*oo(f*.67)*(1-a):u?.087*oo(f):.157*Jt(f*.87),turn:Jt(f*1.94)*(o||m?.137:.063),smile:u?.47:.03}}function C3(e,t,n,d,g,b,f,i,a){const{id:h,mesh:r}=e,m=n?1:-1,{job:u,c:o,lift:k,beat:w,move:l,active:s}=d,c=r.scale.y,v=(S,R,L)=>i.set(S/r.scale.x,R/c,L/r.scale.z),p=(S,R,L)=>i.set(S,R,L).sub(r.position).applyAxisAngle(R3,-r.rotation.y).divide(r.scale);let x=0;if(Hl(e,n,d,g,i)){const{upper:S,fore:R}=e.shape,L=u==="bass"&&!n?To(-.94,-1,.21):To(m*.86,-1,.38);return f.copy(Ft(b,i,L,S,R)),0}if(u==="radio")return a;if(u==="sing")i.set(-.272,1.177+.38*w,-.286),x=1.242+1.51*w;else if(u==="kettle")i.set(-.177,1.101+.052*l,-.247),x=1.165+.097*Jt(o*2.1);else if(u==="mix"){p(26.744+.055*Jt(o*2.11+n),1.181+.021*w,n?-.256+.07*l:.239+.082*w);const S=n?k:0;i.lerp(g.clone().add(To(.126,.011,-.04)),S),x=1.347+1.51*S}else if(u==="keys"){const S=Math.pow(.5+.5*Jt(o*22+n*3.4),2)*s;p(29.707+.053*l,1.136-.022*S,-11.75+m*.093+.079*Jt(o*3.07+n)),x=1.29}else if(u==="drink"||u==="date")if(u==="date"&&n===(h===35?0:1)){const S=h===35?-1:1;p(22.105+S*.069,.979+.044*Jt(t*1.28)+.014*S,1.912+.024*Jt(t*.94)),x=.951}else if(h>=104)v(-.208,.692,-.348-.057*l),x=.889;else return a;else return a;const{upper:y,fore:M}=e.shape,z=i.clone().sub(b);return z.length()>y+M&&i.copy(b).add(z.setLength(y+M)),f.copy(Ft(b,i,To(m*.743,-1,.41),y,M)),x}const{sin:nt,cos:I0,exp:E3,pow:n1,abs:rn,max:ln,min:Cn,sqrt:Us}=Math,ze=(e,t)=>E3(-(e*e)/(t*t)),Tn=[[-3,1,-46,-38],[0,22,-66,-15],[5,33,-74,-1],[14,47,-79,20],[27,57,-78,38],[44,64,-80,61],[66,69,-79,85],[84,73,-81,99],[105,74,-79,104],[122,74,-85,104],[148,76,-84,98],[165,73,-80,90],[181,66,-73,76],[198,46,-55,58],[210,23,-30,40],[215,1,4,7]];function o1(e){let t=0;for(;t<Tn.length-2&&e>Tn[t+1][0];)t++;const n=Tn[t],d=Tn[t+1],g=(e-n[0])/(d[0]-n[0]);return[1,2,3].map(b=>{const f=Tn[ln(0,t-1)],i=Tn[Cn(t+2,Tn.length-1)],a=(d[b]-f[b])/(d[0]-f[0]),h=(i[b]-n[b])/(i[0]-n[0]);return(1-g)*(1-g)*((1+2*g)*n[b]+g*(d[0]-n[0])*a)+g*g*((3-2*g)*d[b]+(g-1)*(d[0]-n[0])*h)})}function a1(e,t){const n=rn(e),d=ze(n-31,18),g=n-30.6,b=ln(0,1-(g/16)**2),f=t-109.6-.075*g;return 8.4*d*ze(t-109,13)-5.3*d*ze(t-108,6)-3.3*d*ze(t-126,8)-1.95*ze(g,10)*ze(f,6.5)-1.13*b*ze(f-5.6*b,2.5)-.93*b*ze(f+6.8*b,2.8)+1.01*b*ze(f-8.4*b-1.7,2.1)+.87*ze(n-20+.33*(t-52),4.25)*ze(t-52,12)-5.55*ze(n-39,24)*ze(t-86,21)-1.85*ze(n-33,21)*ze(t-65,24)+Ni(n,t,.973,.99)+1.15*ze(n,3.4)*ze(t-55,6)-5.1*ze(n,23)*ze(t-46,16)-3.7*ze(n-5,14)*ze(t-45,4)-4.6*ze(n,17)*ze(t-35,5)+1.55*ze(n,16)*ze(t-40,1.7)+2.2*ze(n,16)*ze(t-26,5)-2.8*ze(n,21)*ze(t-15,10)+2.4*ze(n-24,6)*ze(t-40,6)}function U3(e){const{position:t}=e.attributes,n=[];for(let d=0;d<t.count;d++){const g=rn(t.getX(d)),b=t.getY(d),f=t.getZ(d),i=Cn(1,ln(0,(-f-30)/26)),a=ze(b-39.8,8.9)*ze(g,19)*i,h=ze(b-83,17)*ze(g-43,20)*i,r=ze(b-116-.11*(g-31),4.7)*ze(g-34,14)*i,m=178-72*(g/76)**2,u=.51*ze(b-m,11)*Cn(1,ln(0,(-f-12)/27)),o=1-.22*r-.16*ze(b-2,8)-u;n.push(o,o*(1-.355*a-.096*h),o*(1-.133*a-.047*h))}return e.setAttribute("color",new Je(n,3))}function Ln(e,t,n,d,g,b){const f=new N0(n.map(r=>new fe(...r))),i=f.getSpacedPoints(b),{normals:a,binormals:h}=f.computeFrenetFrames(b,!1);e.put(t,At(g,b,(r,m)=>{const u=Math.round(b*m),o=r*g0,k=d*(.025+.975*nt(m*Bn)**.63);return i[u].clone().addScaledVector(a[u],k*I0(o)).addScaledVector(h[u],.6*k*nt(o)).toArray()}))}function O3(e){const{put:t,set:n,cable:d,sphere:g,box:b,loft:f,r:i,high:a}=e;n("face",1),f("neck",[[350,75,73,4],[412,87,67,3],[437,79,60,6],[453,68,55,8],[472,57,53,10],[491,51,48,12],[514,49,48,13],[536,51,51,15],[556,53,55,15],[588,51,53,11]],0,a?46:24,(u,o,k)=>{const w=ze(rn(nt(k))-.46-.005*(o-469),.15)*ze(o-493,46);u[2]-=I0(k)*4.5*w}),n("face",2),t("face",U3(At(a?192:112,a?142:96,(u,o)=>{const k=(u-.5)*g0,w=k-.36*nt(k)-.05*nt(2*k),l=-3+o*218,[s,c,v]=o1(l),p=I0(w),x=-nt(w)*(s-3.3*ze(l-32,25)-1.6*ze(l-126,20)+1.36*ze(l-67,15)-.94*ze(l-22,20)+.72*nt(w)*ze(l-53,29)),y=p>0?c*n1(p,.76)+a1(x,l)*p:v*-p,M=ln(0,Cn(1,(.43-p)*2.4)),z=M*M*(3-2*M),S=.5-x/209,R=.961-l/209,L=(2.25-.04*x)*ze(rn(x)-23,10)*ze(l-40,11)*ln(0,p);return[x,l+L-3.4*ze(y+32,27)*ze(l+3,12),y,S*(1-z)+(.5-Math.sign(x)*.239)*z,1-ln(.04,Cn(.953,R*(1-z)+.662*z))]})));for(const u of[-1,1]){const{rim:o,shape:k}=Vi(u,!1),w=[],l=At(a?40:24,o.length-1,(s,c)=>{const v=-g0*s,p=Math.round(c*(o.length-1)),x=[];k(x,nt(v),I0(v),p);const y=o[p][2];return w.push(y*.69,y*.59,y*.52),[x[0]*994,89+(x[1]*1e3-89)*.936,x[2]*1e3-2]});if(t("skin",l.setAttribute("color",new Je(w,3))),g("copper",[u*83,70,-7.5],[2.58,2.58,2.58]),a){const s=u*30.6+1.73,c=111.5,[v,p]=o1(c),x=Us(1-(s/v)**2),y=p*n1(x,.76)+a1(s,c)*x;g("glint",[s,c,y-.16],[.73,.55,.44],void 0,9),g("glint",[s-1.53,c+.42,y-.15-.5*u],[.29,.31,.29],void 0,7)}if(a)for(let s=0;s<28;s++){const c=s/27,v=u*(18+28*c),p=106.8+7.15*nt(Bn*c)**.72+2.2*c,[x,y]=o1(p),M=Us(1-(v/x)**2),z=y*n1(M,.76)+a1(v,p)*M;Ln(e,"hair",[[v,p,z+.25],[v+u*c,p+.7,z-1.5],[v+u*c*2.2,p+2*i()+1.1,z-2.9]],.2,3,4)}}n("hair",2);function h(u,o,k=0){const w=I0(u),l=nt(o*Bn/2),s=90+88*ln(0,w)+51*Cn(0,w)-14*ze(rn(u)-1.29,.24)-5*ze(u-.03,.15)+2.4*nt(7*u)+1.4*I0(13*u)+.7*nt(31*u),c=s+(215-s)*l,[v,p,x]=o1(c),y=(.8+5*Cn(1,l*7)+k)*I0(o*Bn/2),M=-(v+y)*nt(u),z=(w>0?p*n1(w,.76)+a1(M,c)*w:x*-w)-y*w;return[M,c+(9+k)*l,z+l*l*6]}t("hair",At(a?108:72,24,(u,o)=>h((u-.5)*g0,o))),g("hair",[0,139,75],[64,70,49]),g("hair",[-4,175,114],[54,51,51],[.24,.06,-.28],32),g("web",[0,167,102],[54,21,40],[.7,0,0]);const r=a?272:107;for(let u=0;u<r;u++){const o=((u+.83*i())/r-.5)*g0,k=i()*9,w=i(),l=[];for(let s=0;s<=9;s++){const c=s/9,v=nt(c*Bn),p=(.29+.13*nt(4*o)+.08*nt(o*12))*v*ze(o,1.32),x=h(o+p+.038*nt(5*c+14*o)*v,c*.89,v*(.8+w*5.1));x[2]+=c**3*(84+k),x[1]+=v*k-c**5*14,s||(x[1]-=i()*5),l.push(x)}Ln(e,u%5?"hair":u%10?"silk":"strand",l,.64+i()*(a?1.64:2.34),a?5:4,a?22:12)}for(let u=0;u<(a?86:31);u++){const o=[],k=i()*g0,w=i()*g0,l=u%7===0;for(let s=0;s<=12;s++){const c=s*.49+w,v=k+s*.095,p=49+i()*6+(l?8:0);o.push([-4+I0(c)*p,175+nt(c)*p*I0(v),114+nt(c)*p*nt(v)])}Ln(e,u%5?"hair":"silk",o,l?.51:1+2.5*i(),4,a?24:14)}for(const u of[-1,1]){for(let k=0;k<(a?46:20);k++){const w=i(),l=16*i(),s=9*i(),c=u*(69+w*4);Ln(e,k%6?"hair":"silk",[[u*(44+w*6),181,-64+w*15],[u*(63+w*5),160,-53+w*20],[c,132,-39+w*19],[u*(75+w*3),104+l,-16+w*16],[u*(72+w*3),94+l,-10+w*32],[c,73+s,3+l]],.54+i()*1.25,4,a?16:9)}const o=[[[22,183,-78],[31,171,-88],[46,151,-82],[58,122,-72],[62,93,-65],[55,63,-68],[51,27,-62],[61,7,-55]],[[43,175,-67],[59,160,-70],[68,129,-60],[73,96,-46],[70,71,-43],[60,39,-58],[63,21,-52]],[[50,171,-65],[67,156,-49],[74,126,-35],[78,97,-25],[72,68,-22],[71,43,-30],[76,28,-38]],[[7,185,-77],[15,171,-91],[24,160,-91],[29,149,-89],[33,142,-84]]];for(let k=0;k<o.length;k++)for(let w=0;w<(k===3?u===1?0:3:a?10:5);w++){const l=(i()-.5)*5,s=(i()-.5)*47,c=3*i(),v=i()*g0,p=o[k].map(([x,y,M],z)=>{const S=z/(o[k].length-1),R=nt(7*S+v);return[u*(x+l+R*2.4+(u===1?10*nt(Bn*S):0)),y+S*S*(s+(u===1&&k===0?34:0)),M-c+R*1.3]});Ln(e,w%4?"hair":"strand",p,(.21+.61*i())*(k===3?.65:a?1:1.48),4,a?23:13)}}for(let u=0;u<26;u++){const o=(i()-.5)*120;Ln(e,"hair",[[o*.7,153,92],[o,107,105-rn(o)*.31],[o,61,78-rn(o)*.21],[o*1.1,1+40*i(),64-rn(o)*.31]],.32+i()*1.5,4,10)}for(let u=0;u<(a?92:48);u++){const o=(u/(a?91:47)-.5)*2.44,k=u*541.49,w=.5+.5*nt(k),l=3+7*w,s=[];for(let c=0;c<6;c++){const v=c/5,p=(1-v)**3,x=h(o-(.066*nt(k)+.035)*p+.154*v+.014*I0(5*v+k),.012+v*.201,1.27);x[1]-=l*p,x[2]-=(1.8+1.3*w)*p,s.push(x)}Ln(e,u%5?"hair":"silk",s,.44+w*.43,3,a?11:7)}n("link",2);const m=-1;b("rubber",[m*75,67,11],[18,43,29],4,[.22,0,0]),b("alloy",[m*84,67,11],[4,39,24],1.8,[.22,0,0]),b("glass",[m*87,67,11],[4,36,22],1.8,[.22,0,0]),b("lamp",[m*89.2,67,9],[1,21,3],.4,[.22,0,0]);for(const u of[54,80])for(const o of[-5,5])g("copper",[m*89,u,11+o+(u-67)*.22],[1.15,1.35,1.35]);for(let u=0;u<5;u++)b("body",[m*89.5,61+2.5*u,15+u*.48],[1.3,1,5],.35);for(let u=0;u<2;u++){const o=m*(78+6*u);d(u?"body":"rubber",[[o,51,9],[o,33,11+u*5],[o*.9,-5,32+u*5],[o*.69,-58,29]],1.59,7),d("copper",[[o,45,9],[o,51,9]],2.26,8)}}const{sin:e0,cos:Kt,abs:g1}=Math,mt=(e,t)=>Math.exp(-(e*e)/(t*t));function Os(e,t){return(n,d,g)=>{const b=-e0(g)*e,f=Kt(g),i=-d,a=t?mt(i-125,61):mt(i-242,96),h=t?mt(i-295,52):mt(i-90,56)+.9*mt(i-360,49),r=.12*i+b*2.7+f*e0(i*.016),m=h*(3.7*e0(r)+1.8*e0(1.63*r+2.6));if(n[0]+=e*(b*m+a*(t?3*b-2:4*b+3)),n[1]+=h*(b*5+e0(g*3+i*.033)*3),n[2]+=(t?9:-7)*a-f*m,t){const u=mt(i-(116-21*b),58);n[0]*=1+.051*u-.033*mt(i-22,32),n[2]+=2.6*u}else n[0]*=1-.153*mt(i-419,130),n[2]+=mt(i-80,67)*(6+Math.max(0,-f)*13)+f*mt(i-419,125)*5}}function H3(e,t,n){const d=Kt(n),g=-t,b=mt(g-214,56)*(3.4*e0(.142*g+2.9*e0(n))+1.5*Kt(7*n-.046*g));e[0]-=e0(n)*b,e[2]-=d*b+5*mt(g-172,62)}function G3(e){const{box:t,sphere:n,cable:d,set:g,loft:b,put:f,high:i}=e;g("shell",1);const a=[[20,144,103,7],[23,163,116,6],[45,154,111,6],[57,151,108,5],[68,146,104,4],[87,139,101,3],[108,133,96,2],[128,129,94,1],[140,132,97],[152,129,94],[167,133,99],[192,137,103],[216,146,111,-3],[242,153,119,-8],[269,159,126,-13],[293,160,125,-12],[316,158,118,-8],[343,154,110,-3],[365,159,101,2],[387,170,95,4],[409,165,89,5],[426,145,82,6],[446,107,74],[460,76,60]],h=(o,k,w)=>{const l=mt(k-115,65)*e0(4*w+k*.064);o[1]+=l*7,o[2]-=Kt(w)*l*3.5,Kt(w)>0&&(o[2]-=mt(k-278,59)*mt(g1(o[0])-72,53)*13),o[2]-=mt(k-129,68)*Math.max(0,-Kt(w))*8};b("coat",a,2.25,i?48:28,h),b("web",[[401,93,84,6],[438,85,82,7],[448,69,66,7],[454,64,63,8],[458,70,65,9],[465,68,67,8],[471,61,62,10],[487,60,61,11],[491,59,60,10],[492,44,47,12]],1.7);for(let o=0;o<5;o++){const k=Array.from({length:25},(w,l)=>{const s=g0*l/24;return[-63*e0(s),466+o*5+3*e0(3*s+.52*o),10-63*Kt(s)]});d(o===1?"rim":"rubber",k,1.65,5,48)}const r=(o,k,w=0)=>{const l=(o-.5)*g0;return[-(96+9*k+w)*e0(l),397+k*(107-39*Kt(l)-10*Kt(2*l))+e0(5*l)*3*k,9-(104+k*10+w)*Kt(l)]};f("coat",At(64,10,r));for(const o of[.04,.84,.93,1])d(o===.84?"rim":o===.93?"orange":"rubber",Array.from({length:33},(k,w)=>r(w/32,o,1)),o===1?3.5:o===.93?1.25:1.9);function m(o){const k=a.filter(([w])=>w>=45&&w<=387).map(([w,l,s,c=0])=>{const v=-Math.asin(o/l),p=[o,w,c-(s+2)*Kt(v)];return h(p,w,v),p});return o?k.push([o,397,-91]):k.push([0,400,-98],[0,424,-104],[0,455,-108]),k}const u=m(0);d("rubber",u,8),d("alloy",u.map(([o,k,w])=>[o,k,w-6]),2.5),t("alloy",[0,446,-113],[10,17,6],2),t("body",[0,425,-115],[12,32,3],1);for(const o of[-1,1]){g("shell",1);for(let l=0;l<2;l++)d(l?"rubber":"rim",m(o*(22+l*3)),1.55);if(i)for(let l=0;l<u.length-1;l++){const[s,c]=[1,2].map(v=>(u[l][v]+u[l+1][v])*.5);t("rim",[o*8,s,c-1.5],[1.3,6,2])}for(let l=0;l<3;l++)t("tape",[o*(51+l*7),320-l*2,-129+l*2],[4,14,2],0,[.44,o*-.24,-.38]);t("web",[o*73,113,-76],[74,86,20],8,[.09,-o*.45,-o*.15]),t("rubber",[o*75,144,-86],[76,19,7],3,[.14,-o*.45,-o*.15]),t("copper",[o*54,144,-101],[19,3,3],1,[0,-o*.45,-o*.15]),g("rig",1);const k=[[o*113,68,-53],[o*101,178,-74],[o*90,287,-132],[o*112,382,-81],[o*131,425,-42],[o*131,434,33],[o*116,355,94],[o*102,170,81],[o*119,76,63]];for(let l=-3;l<=3;l++)d(l===0?"rubber":"web",k.map(([s,c,v])=>[s+l*5.4,c,v]),5.2);for(const l of[-1,1])d("rim",k.map(([s,c,v])=>[s+l*18.8,c,v-3]),1.1);for(const[l,s,c]of[[297,-131,.23],[213,-96,-.4]]){const v=o*(l===297?91:99);t("body",[v,l,s],[47,43,16],4,[c,0,.1*o]),t("alloy",[v,l,s-7],[42,34,6],2,[c,0,.1*o]),t("rubber",[v,l,s-11],[32,23,5],1,[c,0,.1*o]),t("web",[v,l,s-15],[34,12,5],1,[c,0,.1*o])}for(let l=0;l<4;l++)t("tape",[o*115,384+6*l,-87+3*l],[26,2,1],0,[.5,0,-o*.27]);const w=o<0?9:12;g("shell",w),b("coat",[[-314,31,38],[-276,53,56],[-250,61,57],[-236,54,57],[-207,56,58],[-171,56,61],[-151,59,64],[-109,61,67],[-68,66,72],[-21,70,82],[15,65,71,0,-5*o],[43,44,52,0,-13*o],[55,22,30,0,-24*o],[58,0,0,0,-31*o]],2.5,i?36:22,H3),b("orange",[[-149,65,68],[-120,67,69],[-65,71,77],[-19,75,86],[12,70,76,0,-3*o],[31,60,64,0,-10*o],[42,49,57,0,-14*o],[52,37,43,0,-21*o],[59,20,25,0,-30*o],[62,2,6,0,-37*o]],2.2),d("web",[[o*99,437,-14],[o*126,442,-13],[o*152,435,-11],[o*180,421,-10]].map(([l,s,c])=>[l-o*165,s-387,c]),5);for(let l=0;l<3;l++)d("rim",[[o*53,-180-10*l,-17],[o*54,-193-10*l,3],[o*55,-196-12*l,26]],1.2,4);b("web",[[-188,63,68],[-145,67,72]],1.4),b("tape",[[-176,66,70],[-156,68,73]],1.4);for(const l of[-1,1])d("rubber",[[-o*4,54,l*16],[o*43,23,l*40],[o*59,-46,l*52],[o*56,-143,l*43]],2.1);t("rubber",[o*73,-68,0],[9,85,67],4),t("web",[o*77,-68,0],[6,77,59],2);for(let l=0;l<3;l++)t("tape",[o*81,-58+l*12,0],[1,7,33],0,[.31,0,0]);if(t("orange",[o*81,-87,0],[2,3,41]),g("shell",w+1),b("coat",[[-245,39,41],[-218,43,40],[-205,46,47],[-177,47,48],[-141,49,53],[-111,54,57],[-83,55,59],[-56,55,58],[-39,54,57],[-21,51,54],[4,49,52],[25,39,41],[34,27,29]],2.5),b("rubber",[[-247,43,44],[-212,49,48],[-201,50,51]],1.2),t("web",[o*52,-103,-3],[16,124,73],7,[.02,0,-o*.05]),o===-1){t("body",[-60,-113,-5],[16,80,51],6),t("glass",[-70,-113,-5],[6,71,44],2);for(let l=0;l<7;l++)t(l<3?"lamp":"rim",[-74,-136+l*7,-9+l],[1,2,10+2*l])}g("gloves",w+2),b("web",[[-35,31,41],[-13,35,42],[5,34,36],[22,31,34]],1),d("rim",[[o*20,-24,-26],[o*27,-35,-11],[o*28,-36,15],[o*19,-37,33]],1.6,5),b("rubber",[[-92,5,29,0,-o*3],[-84,14,40,-1],[-73,17,43],[-51,23,43],[-38,26,40,0,-o*3],[-23,25,36,0,-o*2],[-7,23,31]],.54,i?24:12),t("web",[o*20,-49,0],[13,44,63],6);for(let l=0;l<2;l++)t(l?"rim":"coat",[o*27,-45-l*6,0],[2,3,43],1,[.165,0,0]);for(let l=0;l<4;l++){const s=(l-1.5)*20,c=[73,79,73,62][l],v=[80,83,79,72][l],p=[9.74,9.91,9.53,8.6][l],x=.76+.165*l,y=(M,z,S)=>[-v-M*c,p*z,p*z*.94,s+(l-1.5)*1.6*M,o*(3+S*x)];if(b("rubber",[y(1.055,0,-29),y(1.026,.59,-27),y(.953,.93,-24),y(.793,.89,-16),y(.736,.96,-14),y(.56,.94,-7),y(.473,1.01,-5),y(.35,.96,-3),y(.13,1.02,0),y(-.16,1.095,1)],.14,i?10:7),n("coat",[o*15,-v+3,s],[8,13,p*.9],[0,0,.12*o],i?13:7),i)for(const M of[.194,.241,.288]){const z=-v-M*c;d("web",[[o*8,z,s-6],[o*12,z,s],[o*8,z,s+6]],.82,4,5)}}b("web",[[-104,0,0,-35,-o*30],[-101,7,7,-36,-o*30],[-94,10,10,-38,-o*30],[-77,12,12,-44,-o*29],[-66,12,12,-43,-o*27],[-53,14,15,-36,-o*22],[-37,15,16,-27,-o*16],[-16,10,10,-17,-o*8]],.3,i?15:9)}g("rig",1),t("web",[0,264,-148],[180,27,13],5),t("body",[15,264,-158],[62,35,17],4);for(const o of[-6,4,32,37])t("alloy",[o,264,-166],[3,21,3]);t("orange",[17,264,-168],[13,21,4],1);for(let o=0;o<6;o++)t("rim",[54+o*5,264,-156],[1,20,2]);g("pack",1),t("web",[0,255,112],[241,317,93],25),t("rubber",[0,258,159],[213,300,63],19),t("body",[0,266,189],[181,264,32],13),t("coat",[0,268,205],[164,245,14],5);for(const o of[-1,1]){t("alloy",[o*94,258,196],[10,239,15],4),t("web",[o*120,232,132],[46,151,74],10);for(let k=0;k<4;k++)t("rubber",[o*124,197+21*k,164],[41,11,11],3);for(let k=0;k<5;k++)n("alloy",[o*75,162+50*k,213],[3,3,3],[],9)}for(let o=0;o<9;o++)t("rubber",[0,164+o*10,214],[128,7,8],2),t("rim",[0,166+o*10,218],[121,1.5,3]);t("orange",[0,313,214],[131,93,9],3);for(const o of[14,28,39])t("web",[o,284,219.5],[3,18,2]);for(const o of[276,292])t("web",[21,o,219.5],[14,3,2]);for(let o=0;o<12;o++)t("alloy",[-44+8*o,334,228],[1,3,2]);t("rubber",[0,322,222],[116,49,10],4);for(let o=0;o<12;o++)t(o<7?"lamp":"body",[-44+8*o,321,228],[5,14,4]);for(let o=0;o<3;o++)t("tape",[-44+16*o,284,220],[9,18,2],0,[0,0,-.42]);for(let o=0;o<2;o++){const k=o*31+20;d("alloy",[[k,399,164],[k,423,164]],11,10),d(o?"red":"rubber",[[k,424,164],[k+13,468,150],[121+o*8,419,81],[149,419-o*7,57],[149,415,-48],[140,372,-83]],5,8);for(let w=0;w<4;w++)d("body",[[k,424+w*4,164],[k,426+w*4,164]],7,7)}d("rubber",[[-69,398,152],[-69,526,154]],5,8),d("body",[[-69,514,154],[-69,565,154]],3,8),d("copper",[[-69,552,154],[-69,557,154]],4,9)}function _3(e){const{box:t,sphere:n,cable:d,set:g,loft:b,high:f}=e;g("pants",0),b("cloth",[[-103,53,55,11],[-95,99,78,13],[-85,149,105,13],[-73,174,119,14],[-56,183,126,14],[-37,184,128,13],[-12,181,127,11],[14,174,122,9],[37,165,117,7],[57,154,109,6],[70,140,99,5]],1.33,f?56:30,(i,a,h)=>{const r=Math.max(0,-Kt(h));i[2]+=r*mt(a+53,62)*(mt(g1(i[0])-84,56)*13-mt(i[0],18)*8),i[1]-=r*mt(a+83,39)*mt(g1(i[0])-86,52)*24}),b("web",[[12,176,124,8],[15,179,126,8],[48,163,118,6],[52,159,114,6]]),t("rubber",[0,32,-117],[63,36,12],4),t("alloy",[0,32,-125],[47,25,6],3),t("body",[0,32,-129],[34,14,4],2),t("orange",[0,32,-132],[21,4,3],1),d("web",[[0,-89,-88],[0,-66,-107],[0,-42,-115],[0,12,-117]],2.1,5);for(const i of[-1,1]){t("cloth",[i*75,33,-102],[13,49,8],2,[.12,-i*.4,0]),d("rim",[[i*53,12,-112],[i*109,-8,-93],[i*159,-32,-53]],1.45);const a=[[i*34,-10,138],[i*71,-8,138],[i*103,-12,127],[i*123,-19,114]];d("web",a,5.4),d("rim",a.map(([h,r,m])=>[h,r+4,m+3]),1.1)}for(const i of[-1,1]){const a=i===-1?3:6;g("pants",a),b("cloth",[[-471,46,52],[-445,60,65],[-422,61,67],[-401,64,71],[-372,68,74],[-347,66,73],[-307,71,78],[-244,73,84],[-182,79,94],[-138,86,101],[-112,90,108],[-81,91,114],[-54,90,114],[-27,84,102],[0,71,85],[27,51,64]],1.74,f?40:24,Os(i,!1));for(const h of[-1,1])d("web",[[i*82,-103,29*h],[i*79,-206,29*h],[i*64,-305,29*h],[i*55,-367,21*h]],1.8,5);t("cloth",[i*98,-197,9],[25,126,106],10);for(let h=0;h<2;h++)t("web",[i*112,-174,37-53*h],[9,53,15],3),t("alloy",[i*117,-191,37-53*h],[5,12,12],2);t("web",[i*80,-181,9],[40,155,114],13,[.05,0,.03]),t("rubber",[i*101,-131,10],[12,50,113],5);for(const h of[-23,39])t("rim",[i*106,-149,h],[7,16,17],2);d("web",[[i*42,-36,-88],[i*60,-187,-64],[i*47,-345,-59]],2),g("pants",a+1),b("cloth",[[-414,44,43],[-332,47,55],[-306,51,59],[-283,53,61],[-256,51,61],[-209,54,62],[-164,61,68],[-105,64,69],[-68,62,66],[-37,57,63],[0,61,64],[26,52,46]],2.4,f?40:24,Os(i,!0));for(const h of[-92,-232]){const r=h===-92?69:58;b("web",[[h-12,r,r+4,6],[h-9,r+2,r+6,6],[h+9,r+2,r+6,6],[h+12,r,r+4,6]]),t("body",[i*(r+2),h,14],[9,24,41],4),t("rim",[i*(r+7),h,7],[4,16,15],1)}d("rim",[[i*44,-138,-44],[i*42,-203,-39],[i*40,-249,-40],[i*44,-300,-38]],2),t("web",[0,-19,-55],[108,126,43],21),t("body",[0,-16,-75],[89,92,18],8);for(let h=-2;h<=2;h++)t("rubber",[0,-17+15*h,-85],[72-9*g1(h),6,6],2);g("boots",a+2),b("rubber",[[-84,60,144,-64],[-73,67,146,-64],[-51,66,147,-64],[-33,65,138,-59],[-11,57,121,-47],[16,54,87,-20],[47,57,69,-3],[103,61,75,0],[116,60,68],[119,34,51]]),b("web",[[-54,67,147,-65],[-32,65,139,-60],[-12,60,124,-49],[24,54,81,-10],[87,62,77],[100,64,77]],1.3),b("rubber",[[-65,54,59,-146],[-59,61,68,-146],[-45,62,70,-145],[-34,59,66,-145],[-24,55,60,-142],[-18,51,56,-138],[-13,45,49,-129],[-10,34,37,-121],[-8,18,16,-113]],.8,f?36:20,(h,r,m)=>{h[0]-=i*3.5*Kt(m),h[1]+=Math.max(0,(-h[2]-162)*.104)});for(const h of[-1,1])d("rim",[[h*41,-13,-86],[h*47,-22,-126],[h*49,-27,-167],[h*31,-29,-197],[0,-29,-205]],1.45,5),d("web",[[h*38,8,-95],[h*54,-21,-99],[h*64,-38,-72],[h*56,-35,12],[h*56,25,26]],3.2,5);d("web",[[0,86,69],[0,127,78],[0,138,60],[0,110,52]],6.5,6);for(let h=0;h<11;h++)t("rubber",[0,-86,-187+24*h],[h===0||h===10?78:105,11,15],3,[0,.04*i,0]);for(let h=0;h<6;h++){const r=2+h*15,m=-105+Math.min(42,11*h);for(const u of[-1,1])n("alloy",[u*33,r,m],[5,5,5],[],10),d("rubber",[[u*33,r,m],[0,r+6,m-21],[-u*33,r+9,m+5]],3.2)}}}function oa(e,t){const n=new fe,d=new fe;for(const g of e.children){if(g.userData.finish!=="cloth")continue;const{position:b,normal:f}=g.geometry.attributes;for(let i=0;i<b.count;i++){const a=b.getX(i)+t,h=b.getY(i),r=b.getZ(i)-.01;if(h<-.132||h>.015)continue;const m=.78*Q0.smoothstep(Math.abs(r),.046,.094)*(1-Q0.smoothstep(Math.abs(h+.046),.036,.081));n.set(.5*a,.44*(h+.028),r).normalize(),d.fromBufferAttribute(f,i).lerp(n,m).normalize(),f.setXYZ(i,d.x,d.y,d.z)}}}async function W3(e=1,t=!1,n=!1){const d=await new ri().loadAsync("./cover/skin.webp");d.colorSpace=Pa,d.anisotropy=8;const g=vl(ml(d),e,t);O3(g),G3(g),_3(g),n&&(Xr(g),Yr(g));const b=g.finish(),f=b.bones;oa(f[0],0),oa(f[3],-rt.hip),oa(f[6],rt.hip);for(const r of[0,3]){for(const m of f[4+r].children)m.geometry.scale(.88,1,.915);for(const m of f[5+r].children)m.geometry.scale(.86,1,1);for(const m of f[9+r].children)m.geometry.scale(.835,1,.864);for(const m of f[10+r].children)m.geometry.scale(.862,1,.888);for(const m of f[11+r].children)m.userData.part==="gloves"&&m.geometry.scale(.96,1,.96)}const i=(...r)=>new fe(...r),a=i(0,-1,0);function h(r,m,u,o){const k=u.clone().sub(m);f[r].position.copy(m),f[r].scale.y=k.length()/o,f[r].quaternion.setFromUnitVectors(a,k.normalize())}f[0].position.y=f[1].position.y=rt.pelvis,f[2].position.set(0,rt.pelvis+rt.chin,-.009);for(const r of[-1,1]){const m=r<0?0:3,u=i(r*rt.hip,rt.pelvis,0),o=i(r*rt.stance,.0915,-.009+r*.015),k=Ft(u,o,i(r*.1,0,-1),rt.thigh,rt.shin);h(m+3,u,k,Nt.thigh),h(m+4,k,o,Nt.shin),f[m+5].position.copy(o),f[m+5].rotation.y=-r*.1;const w=i(r*rt.shoulder,rt.pelvis+rt.clavicle,-.007),l=w.clone().add(i(r*.062,-Math.sqrt(rt.upper**2-.062**2-.027**2),.027)),s=l.clone().add(i(r*.014,-Math.sqrt(rt.fore**2-.014**2-.069**2),-.069));h(m+9,w,l,Nt.upper),h(m+10,l,s,Nt.fore),f[m+11].position.copy(s),f[m+11].rotation.set(.18,-r*.1,.035*r)}return b.root.updateMatrixWorld(!0),b}async function $3({mesh:e,mat:t}){const{root:n,materials:d}=await W3(0,!0,!0),g=[[],[],[],[],[]];n.traverse(i=>{var x;if(!i.isMesh)return;const a=i.geometry,h=i.parent.userData.joint,r=a.attributes.position.count,m=i.material,{finish:u,part:o}=i.userData,k=u==="face"?1:m.map===d.orange.map?3:m.map?2:u==="lamp"?4:0,w=o==="support"||o==="pinch",l=w?o==="support"?19:20:u==="hair"||u==="silk"||u==="strand"?3:u==="skin"||u==="nail"||o==="face"&&u!=="copper"?2:m.metalness>0||u==="lamp"?4:1,s=new Float32Array(r*3),c=new Uint8Array(r*2),v=new Uint8Array(r).fill(k);for(let y=0;y<r;y++)if(m.color.toArray(s,y*3),c[y*2]=h,c[y*2+1]=l,w){const M=((x=a.attributes.color)==null?void 0:x.getX(y))??1;s[3*y]*=.69*M,s[3*y+1]*=.536*M,s[3*y+2]*=.455*M}else if((u==="skin"||u==="nail")&&(o==="hands"||o==="jersey")){const M=-a.attributes.position.getY(y),z=o==="hands"?Q0.smoothstep(M,.018,.115):0,S=Math.abs(a.attributes.normal.getZ(y)),R=z*Q0.smoothstep(S,.48,.96),L=z*Math.max(0,1-200*Math.min(Math.abs(M-.086),Math.abs(M-.108))),P=u==="nail"?1:.94-.3*R-.14*L;s[3*y]*=P*(.74-.04*z),s[3*y+1]*=P*(.67-.107*z),s[3*y+2]*=P*(.62-.095*z)}if(a.attributes.color){if(!w)for(let y=0;y<s.length;y++)s[y]*=a.attributes.color.array[y];a.deleteAttribute("color")}a.setAttribute("reflectance",new it(s,3)),a.setAttribute("jointKind",new it(c,2)),a.setAttribute("paintId",new it(v,1)),g[o==="gloves"?0:o==="shell"||o==="rig"||o==="pack"?1:o==="hands"||w?3:o==="jersey"?4:2].push(a)});const b=g.flat(),f=Bo(b);if(!f)throw Error("Incompatible character streams");return f.userData.wardrobe=$r(g),f.setDrawRange(...f.userData.wardrobe.street),e.geometry=f,e.frustumCulled=!1,b.forEach(i=>i.dispose()),t.uniforms.fit.value.set(1,1,1),t.uniforms.complexion.value.set(1,1,1),Object.assign(t.uniforms,{skinPlate:{value:d.face.map},weaveMap:{value:d.coat.map},wearMap:{value:d.orange.map}}),t.defines.LAN_HERO=1,t.side=D0,t.needsUpdate=!0,f.index.count/3}const we=(...e)=>new fe(...e),Na=()=>new $e,Da=we(0,-1,0),T1=()=>new Ht,{sin:re,cos:xe,PI:ht}=Math,Be=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Hs={1:[1.015,.948,1.02],7:[.897,.924,.872],19:[.945,1.085,.871],21:[1.04,1.103,1.071],22:[1.055,.976,1.07],23:[.975,1.045,.987],25:[1.025,1.126,1.064],26:[1.015,1.084,1.029],27:[1.03,1.132,1.045],31:[.958,1.114,.902],33:[1.004,1.091,.981],34:[1.032,.957,1.029]},Ci=new Set([2,4,5,22,23,26,27,30,32,33,34,35,36,39,40,41,43,45]),Ba=[["21494b","263340","e2af42","b36d45","21191b"],["706748","342f2d","d8d5ad","a26240","171419"],["8d3932","282f3b","f9c96d","c07c59","1b1514"],["302c46","1f2429","3cd7d9","b57149","17212c"],["6b2346","201f32","5be1bd","ca8a67","2d1529"],["262637","2e333b","f85b86","a96343","201b25"],["bc8148","262928","ffe674","b66b44","191418"],["5f7283","2d302b","eff7e7","ad6b4c","251a19"],["18594a","453736","e6c08b","d08761","241716"]],b1={102:["a03d3b","2a3039","f5bb6b","c97d56","271619"],103:["eab54c","374f62","b33c39","da9565","231716"],104:["426d75","242f35","bad5c4","ab6949","30231f"],105:["715771","36424d","e3be95","b67959","9e9588"],35:["4d6768","243139","ffcd98","ca8a67","291c25"],36:["913f44","232936","c9e2d8","b57149","171719"],86:["683c4d","1c2931","f1949a","bb7255","1a0d11"],87:["2c514d","1b2425","6de6c7","be7648","1b1916"],88:["1e2429","1b1e28","d93729","cc865c","271c18"],89:["78503a","343534","fcbd49","bd784d","241718"],90:["305663","233441","97ffdb","d99871","171315"],91:["323643","272329","f12828","9c5f47","1c1316"],93:["27252b","291c1b","ff69a6","b67c5d","5b112f"],1:Ba[1],60:["595a7b","292e3e","f6dda3","b76843","281821"],61:["376156","222635","c7e8df","a46646","241817"],62:["a5493b","452834","e8ab65","c68757","231718"],63:["7a664d","212b32","e8bd72","9b6041","161419"],80:["334065","202d43","d0aa61","ad7758","282023"],81:["934738","342839","decab5","9e6046","211e1d"],82:["d9c794","634549","4c7989","c27b56","2a1919"],83:["1b5667","233543","ffe9a9","955638","181420"],84:["926031","34363a","d8f5ef","995739","282220"],85:["234460","242839","cef1d1","b3704a","26191d"],55:["d3d7bf","32454e","619b88","b17456","373735"],56:["4d746c","2f373c","d6a862","af6644","261619"],57:["44568b","232a32","8ed1cc","ba7955","191715"],41:["416067","31303b","e6ce91","aa6648","201716"],42:["77634d","2b302e","e08d3b","986145","2d201d"],43:["692838","32232e","d8a956","bd7959","21191a"],44:["276378","243445","c5dfa6","a06443","1a1513"],45:["9a482b","402e23","d8bd7c","aa6741","261e1c"],46:["3b5746","333130","d09743","ab6c45","261d1c"],19:["87aca2","759b99","eed6b4","c89070","655c56"],20:["97bac3","232737","f8f1e4","b17352","211d19"],21:["3e5662","283445","fbc85d","a96948","777168"],22:["ce6b2b","26344c","eeeac8","b67d57","211a17"],23:["398481","1e494a","e7f9ec","ca8765","312522"],24:["785143","373639","e6b572","c47d55","221a19"],25:["e28433","343843","f4e6b9","b0805c","3e3530"],26:["303b40","394248","dd5448","a56545","221d17"],27:["324a53","243138","bfa382","955637","453b32"],28:["667a71","293533","f7ce80","bc8256","28201a"],29:["7d3831","423d3a","f7b141","ac6a43","191714"],30:["2e5356","293337","ec6856","ba805b","2e1d19"],31:["663f67","331f2b","fccf8a","c38864","958779"],32:["b0d6d3","609591","d9faef","d69667","241b17"],33:["8f2d31","35302d","ffdca7","b97450","231b17"]};function Gs(e,t,n=!1,d=!1){const g=!!En(t).seat,b=t>=60&&t<=73,f=t>=102||b||t>=74&&t<=82||[4,11,13,14,16,18,20,31,35,36,37,38,39,40].includes(t),i=[19,21,27,31,105].includes(t),a=t===19,h=t===33,r=t===23||t===32||t===55,m=f||r||a||h||[20,24,28,31].includes(t),[u,o,k,w,l]=b1[t]||Ba[e],s=t===55?!1:e%2===0,c=t===23||t===57||t<19&&[0,2,3,5,6,8].includes(e),v=t&&t!==103&&t!==7?p3(Di(t,s)):w,p="392b24",x="1d1e22",y="c09462",M="11141b",z=[],S=[],R=[],L=[];let P=0;function T(D,q){return q!==1&&q!==13?q:q+(D===u?32:D===o?64:D===k?96:0)}function N(D,q,O,E=3){if(n)return;E=T(D,E);const ee=5,ce=new st(E>=32?16777215:"#"+D),te=z.length/3;let J=we(1,0,0);for(let Z=0;Z<q.length;Z++){const ae=we(...q[Z]),se=we(...q[Math.min(q.length-1,Z+1)]).sub(we(...q[Math.max(0,Z-1)])).normalize();Math.abs(se.dot(J))>.99&&J.set(0,0,1);const ie=we().crossVectors(se,J).normalize();J.crossVectors(ie,se).normalize();for(let oe=0;oe<ee;oe++){const me=oe*2*ht/ee,ge=O[Z],be=ae.clone().addScaledVector(J,xe(me)*ge).addScaledVector(ie,re(me)*ge*.84);G(be.x,be.y,be.z,ce,E,.85+.12*xe(me));const Le=te+Z*ee+oe,Me=te+Z*ee+(oe+1)%ee;Z&&S.push(Le-ee,Me-ee,Le,Me-ee,Me,Le)}}}function G(D,q,O,E,ee,ce=1){z.push(D,q,O),R.push(E.r*ce,E.g*ce,E.b*ce),L.push(P,ee)}function C(D,q,O=1,E=12,ee=null,ce=!0,te=null){n&&(E=Math.min(E,O===18?22:P===2?12:9)),O=T(D,O);const J=new st(O>=32?16777215:"#"+D),Z=z.length/3;for(let se=0;se<q.length;se++){let[ie,oe,me,ge=0,be=0,Le=1]=q[se];for(let Me=0;Me<E;Me++){const qe=Me/E*ht*2,Ee=re(qe),Ye=xe(qe),Ze=[be+Ee*oe,ie,ge-Ye*me];ee&&ee(Ze,Ee,Ye,se),G(...Ze,J,O,te?Le*te(ie,Ee,Ye):Le);let Fe=Z+se*E+Me,gt=Z+se*E+(Me+1)%E;se&&S.push(Fe-E,Fe,gt,gt,gt-E,Fe-E)}}if(!ce)return;const ae=Z+E*(q.length-1);for(let se=1;se<E-1;se++)S.push(Z,Z+se,Z+se+1,ae,ae+se+1,ae+se)}function I(D,q,O,E,ee,ce,te,J=1,Z=10,ae=6){if(n){if(Math.max(ee,ce,te)<.017)return;ae=Math.min(4,ae),Z=Math.min(7,Z)}const se=[];for(let ie=0;ie<=ae;ie++){let oe=ht*(ie/ae-.5);se.push([O+ce*re(oe),ee*xe(oe),te*xe(oe),E,q,.89+.11*re(oe)])}C(D,se,J,Z)}function F(D,q,O){O=T(D,O);const E=new st(O>=32?16777215:"#"+D),ee=q.attributes.position,ce=q.index.array,te=z.length/3;for(let J=0;J<ee.count;J++)G(ee.getX(J),ee.getY(J),ee.getZ(J),E,O);for(let J of ce)S.push(te+J);q.dispose()}function V(D,q,O,E,ee,ce,te,J=1,Z=0,ae=0,se=0){n&&Math.min(ee,ce,te)<.012||F(D,new Mt(ee,ce,te).rotateX(Z).rotateY(ae).rotateZ(se).translate(q,O,E),J)}function H(D,q,O,E,ee=1,ce=6){if(n&&E<.007&&ee!==16&&ee!==8)return;let te=we(...O).sub(we(...q)),J=we(...q).lerp(we(...O),.5);te.lengthSq()<1e-9||F(D,new at(E,E,te.length(),n?4:ce,1,!0).applyQuaternion(T1().setFromUnitVectors(Da,te.normalize())).translate(...J),ee)}function W(D,q,O,E=1){for(let ee=1;ee<q.length;ee++)H(D,q[ee-1],q[ee],O,E)}if(d){P=2;const D=t===0?"ef9824":{17:"b84224",18:"f0b542",39:"a5d2cf",40:"365965"}[t]||k;C(D,[[.111,.118,.135,.013],[.152,.125,.143,.01],[.195,.114,.132,.012],[.229,.089,.107,.014],[.252,.056,.065,.016],[.26,.012,.015,.017]],4,28,(O,E,ee,ce)=>{ce<3&&(O[1]-=(1-ce*.33)*(.068-.091*Math.max(0,ee)))});const q=(O,E,ee)=>{O[1]+=.091*Math.max(0,ee)};C(M,[[.036,.116,.137,.012],[.049,.121,.139,.012]],4,28,q),C("fce19e",[[.054,.122,.14,.012],[.062,.123,.141,.012]],5,28,q),C("172837",[[.073,.105,.127,-.006],[.094,.115,.139,-.007],[.141,.116,.14,-.008]],4,28,(O,E,ee)=>{ee<0&&(O[2]=.004)}),I(M,0,.151,-.113,.115,.01,.061,4,26,6);for(const O of[-1,1])I(M,O*.118,.103,.002,.012,.027,.028,4),I(y,O*.126,.103,.002,.009,.018,.018,5),H(M,[O*.094,.071,0],[O*.071,-.014,-.042],.009,4),H("ffe7be",[O*.038,.115,.147],[O*.016,.115,.153],.008,5);if(V(M,0,.117,.155,.104,.033,.015,4),V("ff3514",0,.117,.164,.08,.013,.013,6),!t){for(const O of[-1,1])P=O<0?11:14,js(O,!1,29,{ell:I,line:H});return ne()}P=0}const A=t===7||t===103,B=s&&!A,X=B?.13:A?.142:.149,_=B?.151:A?.149:.17;C(o,[[-.107,.061,.064,.008],[-.094,.132,.096,.014],[-.067,.17,.119,.014],[-.034,.176,.124,.011],[.008,.171,.121,.007],[.036,.16,.109],[.095,.14,.094]],1,18,(D,q,O)=>{const E=Math.exp(-(((D[1]+.049)/.053)**2));D[0]+=q*(B?.004:.001)*E,O<0&&(D[2]-=O*E*(.004+.009*Math.sin(2.8*q)**2))}),P=1;const Y=f&&!r&&(e===4||e===5||e===7||e===8),K=f&&!Y||r,j={pos:z,idx:S,point:G,panel:T,form:C,ribbon:N,ell:I,box:V},U=z.length,$=(D,q,O)=>{const E=Be((D[1]-.385)/.085);D[1]-=(.006+.015*O+.001*q)*E*E*(3-2*E),D[2]-=.003*O*O*E};C(u,[[m?-.021:.021,m?.181:.159,m?.135:.109,.007,0,.66],[m?-.012:.028,m?.183:.161,m?.137:.112,.008],[m?.003:.035,m?.181:.162,m?.133:.112,.007],[m?.019:.042,m?.176:.161,m?.127:.113],[.049,.16,.114],[.059,.159,.115,0,0,.76],[.072,.16,.116],[.086,X+.016,.108],[.102,X+.009,.108],[.113,X+.004,.106,0,0,.81],[.128,X+.008,.108],[.151,X,.105],[.166,X,.105],[.185,X+.007,.111],[.211,X+.012,.11],[.242,_-.005,.116,-.003],[.272,_+.003,.12,-.006],[.302,_+.008,.125,-.008],[.328,_+.009,.127,-.005],[.358,_+.012,.117],[.382,_+.017,.107],[.399,_+.016,.102],[.413,_+.01,.098],[.428,_+.006,.091],[.44,_-.011,.087],[.457,.121,.077],[.472,.089,.069],[.479,.071,.061]],1,32,(D,q,O,E)=>{if((Y||K)&&D[1]>.385){$(D,q,O);return}const ee=(D[1]-.168)/.147,ce=Math.exp(-ee*ee),te=re(10*q+1.1*O+D[1]*32)*.004+xe(18*q-8*O+D[1]*21)*.002,Z=Math.exp(-(((D[1]-.125)/.079)**2))*.005*re(125*D[1]+6*q+3*O+re(43*D[1]));if(D[0]+=q*Z,D[2]-=O*Z,m){const se=1-Be((D[1]-.015)/.105);D[0]*=1+.056*se,D[2]-=O*se*(.012+.023*q*q)}D[1]+=ce*(.008*q*re(E*.887)+.006*re(q*5+E*.45)),D[2]-=O*(te+.0025*re(E*2.36))*ce,D[0]+=q*te*.48;const ae=Math.exp(-(((D[1]-.315)/.079)**2))*Math.abs(q)**4;D[2]+=ae*(.007+.003*xe(155*D[1]+4*q)),D[0]-=ae*q*(.014+.004*re(113*D[1]-3*q)),B&&(D[2]+=.009*O*Math.exp(-(((D[1]-.147)/.075)**2)),O>0&&(D[2]-=.015*Math.exp(-(((D[1]-.284)/.055)**2+((Math.abs(D[0])-.067)/.052)**2))))}),m||C(x,[[.014,.182,.13,.005],[.057,.17,.123,.003]],4,20),Y?(C(k,[[.46,.112,.074,0,0,.59],[.463,.112,.078,0,0,.9],[.466,.107,.077],[.47,.098,.075],[.475,.088,.071],[.479,.077,.067],[.48,.069,.062,0,0,.72],[.476,.062,.057,0,0,.52]],1,32,$,!1),n||C(u,[[.464,.111,.078],[.4655,.1085,.0778]],1,32,$,!1)):K?Gl(j,U,{coat:u,trim:k,fitted:B,neckline:$,far:n}):(C(u,[[.422,.101,.086],[.47,.094,.081],[.495,.085,.078],[.495,.063,.055],[.491,.049,.041]],1,20,null,!1),C(k,[[.481,.091,.081],[.488,.089,.08]],1,20,null,!1)),m||V(y,0,.044,-.121,.068,.042,.011,5),!a&&!f&&!r&&Wl(j,U,{coat:u,trim:k,trouser:o,pack:e===1||!e,far:n});for(const D of[-1,1])m||(V(p,D*.15,.025,.013,.067,.104,.091,4),V(y,D*.15,.027,-.035,.033,.015,.013,5));if(!e||e===1){const D=(q,O,E,ee,ce,te)=>{const J=[[-1,.69],[-.955,.861],[-.83,.95],[-.56,.99],[.04,1],[.47,.99],[.743,.976],[.911,.91],[.976,.76],[1,.54]];C(q,J.map(([Z,ae])=>[E+Z*ce,ee*ae,te*ae,O,0,.84+.16*Z]),1,28,(Z,ae,se,ie)=>{Z[0]=ee*J[ie][1]*Math.sign(ae)*Math.pow(Math.abs(ae),.46),Z[2]=O-te*J[ie][1]*Math.sign(se)*Math.pow(Math.abs(se),.53),Z[1]+=.004*re(ae*4+ie)+.002*se})};D("343229",.153,.219,.144,.19,.084),D("57442f",.221,.196,.122,.119,.055),D(u,.219,.335,.138,.049,.048);for(const q of[-1,1])W("2b2520",[[q*.094,.082,.24],[q*.118,.113,.245],[q*.119,.272,.249],[q*.099,.309,.242]],.004,4),W("88745a",[[q*.096,.034,.196],[q*.134,.073,.195],[q*.144,.272,.188],[q*.136,.375,.19],[q*.095,.401,.184]],.0032,1),V("231e1b",q*.073,.31,.267,.022,.057,.014,4),V("997b52",q*.073,.287,.274,.024,.016,.008,5);for(let q of[-1,1])W(x,[[q*.1,.27,.181],[q*.106,.392,.134],[q*.125,.45,.024],[q*.113,.438,-.021]],.013,4),V(y,q*.103,.266,.264,.033,.034,.012,5),V(x,q*.103,.176,.264,.022,.142,.01,4);V(M,0,.209,.278,.149,.077,.009,4);for(let q=0;q<3;q++)V(q===0?k:"72e1cb",-.029+q*.032,.218,.286,.017,.039-q*.009,.008,6);for(let q=0;q<7;q++)V("807765",-.041+q*.014,.129,.274,.006,.017,.006,5);H(M,[.119,.39,.161],[.13,.55,.18],.004,4)}if(m&&(e===2||e===8)&&!a&&!h&&!r&&!Y){const D=g?-.028:t===18?-.057:-.084,q=(O,E,ee)=>{O[2]-=ee*(.013+.029*E*E)+.003*xe(17*E),O[1]+=.009*E+.018*Math.abs(E)**7};C(u,[[D,.192,.149,.009],[D+.026,.189,.143,.008],[-.018,.179,.136],[.03,.167,.123]],1,28,q),C(k,[[D+.006,.193,.152,.008],[D+.012,.193,.151,.008]],1,28,q)}if((e===4||e===6)&&t<19&&(W("432819",[[-.146,.09,-.08],[-.024,.248,-.14],[.054,.336,-.138],[.125,.434,-.074],[.121,.452,.022],[-.11,.084,.097]],.014,4),V("3e2c23",-.16,.058,-.058,.132,.147,.078,4,0,.48,-.16),V(y,-.182,.061,-.096,.04,.032,.014,5)),e===0){for(let D of[-1,1]){H("665539",[D*.143,.121,.163],[D*.143,.278,.163],.032,4,14);for(let q=0;q<6;q++)H(q%2?"352b1c":"8c6c45",[D*.143,.145+.013*q,.163],[D*.143,.152+.013*q,.163],.034,4,12);H(k,[D*.142,.274,.163],[D*.142,.287,.163],.028,5,12);for(let q=0;q<9;q++)V("cab382",D*.072,.12+.014*q,.263,.003,.007,.002)}for(let D=0;D<4;D++)W(D%2?"2e2722":"70482c",[[-.112,.366,.2],[-.069,.354-.012*D,.266],[.05,.332-.012*D,.265],[.11,.354,.218]],.0045,4)}if(C(v,[[.418,.09,.072,.002,0,.52],[.456,.076,.066,.007,0,.64],[.485,.063,.059,.011,0,.79],[.511,s?.052:.058,.052,.012],[.543,s?.048:.054,.053,.012,0,.84],[.567,.052,.057,.014,0,.75],[.588,.051,.055,.017,0,.66],[.614,.048,.051,.016,0,.54],[.642,.042,.034,.015,0,.49]],2,22,(D,q,O,E)=>{E>=2&&(D[2]-=.00165*O*Math.cos(7*q+D[1]*8))}),P=2,t!==103&&t!==7){const D=A3(t,s,i,n);C(v,D.rows,18,124,D.sculpt,!0,D.shade);for(const q of[-1,1])T3(q,v,C,n),s&&(I(y,.079*q,.064,-.004,.003,.005,.004,5),e>0&&!a&&!r&&(H(y,[.079*q,.064,0],[.081*q,.032,0],94e-5,5),I(k,.081*q,.032,0,.003,.006,.003,5)))}else{const D=(s?.059:.065)+.005*re(t*4.13),q=[[.001,.019,.027,-.047],[.005,.032,.045,-.039],[.023,D-.008,.063,-.024],[.042,D,.076,-.014],[.057,.066,.083,-.006],[.074,.073,.089,-.001],[.088,.078,.095,.002],[.105,.077,.094,.002],[.122,.079,.097,.001],[.142,.08,.096,.002],[.171,.077,.086,.004],[.2,.059,.066],[.214,.035,.038],[.22,.009,.01]],O=[];for(let E=0;E<q.length-1;E++)for(let ee=0;ee<3;ee+=n?3:1)O.push(q[E].map((ce,te)=>ce+((q[E+1][te]??0)-ce)*ee/3));C(v,O,2,52,(E,ee,ce)=>{if(ce<.1)return;const te=Math.abs(E[0]),J=E[1],Z=(ae,se,ie,oe)=>Math.exp(-(((te-ae)/ie)**2+((J-se)/oe)**2));E[2]+=.009*Z(.031,.104,.018,.012)-.006*Z(.045,.079,.019,.018)-.003*Z(.031,.12,.025,.008)-.003*Z(.014,.047,.02,.016)-.005*Z(.005,.022,.024,.011)+.002*Z(.025,.056,.005,.009),E[0]*=1+(.069*re(t*2.975)+(h?.068:0))*Z(.045,.063,.04,.038),E[2]-=.0036*xe(t*2.33)*Z(.047,.072,.02,.023),E[2]-=.004*Z(0,.088,.012,.02)+.002*Z(.014,.066,.011,.008),E[2]+=.0017*Z(0,.059,.0026,.0048)+.0023*Z(.008,.034,.016,.0034),E[2]-=.0027*Z(.022,.067,.005,.013)+.0018*Z(.024,.054,.011,.013),i&&(E[2]+=.0023*Z(.032,.09,.023,.004)+.0021*Z(.023,.057,.0037,.014)),h&&(E[2]-=.0032*Z(.032,.054,.016,.013))}),C(v,[[.065,.006,.008,-.091],[.069,.011,.012,-.093],[.075,.012,.016,-.094],[.081,.009,.014,-.094],[.091,.007,.011,-.092],[.104,.0065,.008,-.092],[.123,.01,.007,-.092]],2,18);for(let E of[-1,1]){let J=function(){return i?"766354":"513126"};I(v,.077*E,.084,.003,.013,.026,.018,2),I("8f503b",.088*E,.082,.002,.005,.015,.009,2),N(v,[[E*.085,.062,.004],[E*.089,.077,.017],[E*.09,.095,.018],[E*.086,.107,.011],[E*.081,.106,-.004],[E*.08,.095,-.01]],[.0026,.0024,.003,.0031,.0024,.0012],2),N(v,[[E*.088,.068,.002],[E*.091,.084,.01],[E*.086,.094,.002]],[.0012,.0025,.0014],2),N(v,[[E*.004,.068,-.099],[E*.004,.061,-.097],[E*.0065,.049,-.096]],[.0011,.0016,.001],2),I(v,.011*E,.073,-.092,.006,.006,.008,2),I("57291d",E*.009,.068,-.099,.004,.0019,.0028,4);let ee=[],ce=[],te=[];for(let Z=0;Z<=12;Z+=n?3:1){const ae=Z/12,se=re(ae*ht),ie=.0165+.029*ae,oe=.101+.004*ae,me=-.092+.015*ae-.004*se;ee.push([ie*E,oe+.0055*se,me-.001]),ce.push([ie*E,oe-.0046*se,me]),Z%2===0&&te.push([E*(ie+.004*ae),.119+.0053*se+.001*E,-.097+.017*ae])}C("ded0ba",[[-1,0],[-.7,0],[0,0],[.7,0],[1,0]].map(([Z])=>[.103+Z*.005,.0149,.005,-.084,.031*E]),7,24,(Z,ae,se,ie)=>{const oe=(ae*E+1)*.5;Z[2]=-.092+.015*oe-.004*re(oe*ht)-.0014*se,Z[1]=.101+.004*oe+.0025*(ie-2)*Math.max(0,re(oe*ht))}),W(l,ee,.00134,8),W("915343",ce,93e-5,12);for(let Z=1;Z<te.length;Z++){const ae=(s?.00245:.00322)*(1-.64*((Z-1)/5)**2);H(l,te[Z-1],te[Z],ae,3)}if(W(i?"8d5b49":"995743",ee.slice(1,-1).map(([Z,ae,se])=>[Z,ae+.0031,se+46e-5]),59e-5,12),!n)for(let Z=1;Z<12;Z++){const[ae,se,ie]=te[Math.floor(Z/2)];N(Z%4?l:J(),[[ae,se-.0013,ie],[ae+E*.002,se+1e-4,ie-.002],[ae+E*.0045,se+.0023,ie-.002]],[45e-5,71e-5,8e-5],3)}if(!n)for(let Z=3;Z<12;Z+=2){let[ae,se,ie]=ee[Z];H(l,[ae,se,ie],[ae+.0016*E,se+.0025,ie-.0018],52e-5,8)}s&&(I(y,.079*E,.058,-.004,.004,.008,.004,5),e>0&&!a&&!r&&(H(y,[.079*E,.059,0],[.081*E,.026,0],.0013,5),I(k,.081*E,.025,0,.004,.007,.004,5)))}if(I("351a18",0,.043,-.095,.02,.0034,.0021,11,18),n)I("904a42",0,.042,-.094,.02,.004,.0034,10,12);else{const E=.021+.0018*re(t*4.2);for(const ee of[!0,!1]){const ce=[],te=[];for(let J=-9;J<=9;J++){const Z=J/9,ae=Math.abs(Z),se=1-ae*ae,ie=ee?.0021*se+.0016*Math.exp(-((ae-.32)**2)/.045):-.0031*se;ce.push([E*Z,.0439+ie+7e-4*ae,-.0908-.0057*se]),te.push((ee?.00235:.00336)*Math.pow(se,.64)+3e-4)}N(ee?s?"914039":"7e4034":s?"b45d55":"a65b48",ce,te,ee?9:10)}for(let ee=-3;ee<=3;ee++)V("d9b9a1",ee*.00325,.042+16e-5*Math.abs(ee),-.0971+24e-5*ee*ee,.00314,.002,6e-4,15)}}if(!d){j3({who:t,female:s,aged:i,far:n,hair:l,form:C,ribbon:N});const D=i?"968979":e===4?"472338":e===8?"4b3020":"352825";if(s){if(e===0||e===6||e===2||h||r||i){const q=e===6?.205:.151;I(l,0,q,.107,.062,.061,.062,3,18,9);for(let O=0;O<13;O++){const E=O*ht*2/13;W(O%4?l:D,[[.04*re(E),q+.044*xe(E),.097],[.063*re(E),q+.061*xe(E),.126],[.045*re(E+.49),q+.044*xe(E+.49),.156],[.008*re(E),q+.011*xe(E),.169]],.007,3)}H(k,[-.052,q-.039,.104],[.06,q+.008,.145],.004,5)}e!==6&&!i&&!r&&!h&&L3({id:e,who:t,hair:l,strand:D,far:n,form:C,ribbon:N})}}if(c&&!d){const D=[];for(let E=0;E<=20;E++){let ee=ht*E/20;D.push([.094*xe(ee),.113+.129*re(ee),.006])}W(M,D,n?.007:.0046,4);const q=t%3===0?"c39967":t%3===1?"9caeb6":"be7852",O=t%3===0?"62fadb":t%3===1?"88dcff":"ffc16e";for(const E of[-1,1]){if(I(M,E*.092,.099,-.008,.015,.029,.028,4,n?8:18),n){I(q,E*.104,.099,-.008,.005,.021,.021,5,8);continue}const ee=(te,J,Z,ae,se)=>F(te,new at(Z,Z,ae,32).rotateZ(Math.PI/2).translate(E*J,.099,-.008),se),ce=(te,J,Z,ae,se,ie=0,oe=ht*2)=>{const me=new B0(Z,ae,5,Math.max(6,Math.ceil(36*oe/(2*ht))),oe);F(te,me.rotateZ(ie).rotateY(E*ht/2).translate(E*J,.099,-.008),se)};ee("20252a",.104,.023,.008,4),ce(q,.107,.0213,.0017,29),ee("0b151c",.109,.0204,.003,4),ce("8d9393",.1106,.0176,55e-5,29),ee("141c22",.111,.0157,.0016,30),ce(O,.1119,.0123,64e-5,6,.44,ht*1.24),ce(q,.1119,.0123,57e-5,29,4.5,1.88);for(let te=-2;te<=2;te++){const J=.0022+.0019*(2-Math.abs(te));V(te===2?q:O,E*.112,.099,-.008+te*.0028,65e-5,J*2,.0013,te===2?29:6)}for(let te=0;te<3;te++){const J=ht*(.15+te*2/3);I(q,E*.111,.099+Math.cos(J)*.019,-.008+Math.sin(J)*.019,.001,.0011,.0011,29,7,4)}for(let te=0;te<2;te++)W(te?q:M,[[E*.102,.111,-.021],[E*.092,.119+te*.005,-.038],[E*.077,.116+te*.005,-.055]],te?.0012:.0023,te?29:4),V(q,E*.078,.116+te*.005,-.055,.003,.003,.006,29);for(let te=0;te<3;te++)V(te===2?q:"465458",E*(.093-te*.001),.131+.005*te,.003,.012,.0036,.012,29)}W(x,[[.09,.071,.01],[.094,.053,.089],[.043,-.077,.098],[.042,-.137,.152]],.004,4)}function Q(D,q,O){for(let E=D;E<z.length;E+=3)z[E]*=q,z[E+2]*=O}for(let D=0;D<2;D++){const q=D*2-1;if(P=3+D*3,!a){const J=z.length,Z=[[-.843,.056,.066],[-.829,.064,.067],[-.796,.064,.067],[-.774,.058,.061],[-.756,.062,.065],[-.72,.062,.067],[-.687,.063,.064],[-.65,.066,.073,.005],[-.612,.07,.079,.011],[-.57,.073,.077,.011],[-.539,.071,.072,.006],[-.517,.069,.068],[-.49,.063,.067],[-.473,.069,.069],[-.45,.068,.074,-.002],[-.433,.068,.076,-.004],[-.414,.072,.073,-.003],[-.39,.069,.072],[-.36,.073,.076],[-.337,.071,.079],[-.298,.076,.085],[-.254,.081,.093],[-.207,.083,.098],[-.163,.087,.103],[-.112,.089,.112],[-.076,.092,.114],[-.021,.088,.099],[.038,.074,.084]],ae=n?[0,1,3,5,7,9,11,12,14,15,16,18,20,22,24,25,26,27]:null;C(o,n?ae.map(ie=>Z[ie]):Z,13,20,(ie,oe,me,ge)=>{n&&(ge=ae[ge]);const be=re(ge*1.31+oe*6+me*4),Le=ge<6||ge>=11&&ge<20?1:.38,Me=-ie[1],qe=Math.exp(-(((Me-.248)/.107)**2)),Ee=Math.exp(-(((Me-.576)/.069)**2));ie[1]+=.008*be*Le,ie[2]+=.003*Le*re(11*oe+ge),ie[0]+=.002*be,ie[0]+=q*(qe*.004-Ee*.003)+.005*qe*oe,ie[2]+=.009*Ee-.006*qe,Me>.49&&(ie[0]*=.971),Me<.075&&(ie[2]*=.93)}),m||(V("394444",.075*q,-.234,0,.036,.152,.126),V(o,.092*q,-.179,0,.018,.032,.122),V(k,.104*q,-.173,-.002,.007,.008,.094),C(x,[[-.487,.058,.068,-.009],[-.465,.07,.078,-.009],[-.432,.071,.082,-.009],[-.394,.071,.079,-.009],[-.379,.059,.067,-.009]],13,18)),P++,m||C(k,[[-.258,.069,.077,.005],[-.246,.07,.079,.005]],1,18);for(let ie=J;ie<z.length;ie+=3){const oe=L[2*(ie/3)]===P,me=-z[ie+1]+(oe?Nt.thigh:0),ge=Be((me-.135)/.26),be=Be((me-.62)/.18);z[ie]*=1-ge*(B?.145:A?.082:.065)-.043*be,z[ie+2]*=1-ge*(B?.088:.04)-.024*be}P++;const se=z.length;if(f)_l(j,{trouser:o,trim:k,far:n,side:q});else{C(x,[[-.09,.061,.137,-.066],[-.08,.066,.142,-.067],[-.059,.065,.144,-.067],[-.054,.061,.139,-.067]],4,20),C(p,[[-.06,.064,.139,-.066],[-.038,.064,.139,-.066],[-.012,.062,.127,-.055],[.014,.052,.097,-.032],[.044,.055,.077,-.011],[.108,.061,.072],[.132,.058,.069]],4,20),I("292726",0,-.035,-.139,.056,.043,.066,4,14),C(x,[[.099,.064,.078],[.136,.063,.074]],4,16);for(let ie=0;ie<6;ie++){let oe=.01+ie*.017,me=-.119+.009*ie;for(let ge of[-1,1])H("9a8e6d",[ge*.026,oe,me],[-ge*.026,oe+.014,me+.006],.0028,1),I(y,ge*.026,oe,me,.004,.005,.004,5,6,4)}for(let ie=0;ie<6;ie++)V(M,0,-.085,-.16+ie*.035,.102,.009,.021,4)}Q(se,B?.86:A?.88:.94,1)}P=9+D*3;const O=z.length,E=Ci.has(t)||b&&e!==3&&e!==6||t>=74&&t<=79,ee=[[-.164,.061,.067],[-.145,.064,.068],[-.122,.068,.073],[-.094,.073,.078],[-.073,.076,.082],[-.048,.077,.084],[-.025,.07,.077,0,-q*.003],[-.003,.071,.077,0,-q*.006],[.016,.06,.069,0,-q*.012],[.036,.051,.056,0,-q*.021],[.049,.042,.043,0,-q*.034],[.059,.012,.016,0,-q*.041]],ce=[[-.521,.038,.039],[-.492,.041,.043],[-.472,.043,.044],[-.458,.041,.042],[-.443,.046,.048],[-.421,.046,.049],[-.403,.051,.052],[-.374,.054,.056],[-.351,.056,.057],[-.332,.055,.057],[-.317,.056,.056],[-.307,.051,.054],[-.296,.055,.055],[-.286,.053,.054],[-.274,.055,.057],[-.263,.054,.056],[-.245,.058,.061],[-.233,.055,.058],[-.216,.058,.063],[-.201,.058,.061],[-.18,.063,.067]],te=(J,Z,ae,se)=>{const ie=.46+.54*re(J[1]*25)*re(J[1]*25),oe=4*Z+3*ae+1.57*se;J[1]+=.0053*ie*re(oe),J[0]+=.0028*ie*Z*re(oe*1.41);const me=Math.exp(-(((J[1]+.166)/.071)**2)),ge=Math.exp(-(((J[1]+.249)/.067)**2)),be=Be((J[1]+.092)/.145);J[0]-=q*.009*be,J[1]-=.007*be*Z*q,J[0]+=Z*(.0035*ge-.004*re(39*J[1]+3*Z+5*ae)*me),J[2]+=.0032*ie*xe(11*Z+5*ae+se)-.003*me,J[1]+=.005*Z*me,J[0]+=ge*Z*.0037*re(174*J[1]+3*ae),J[2]+=ge*ae*.0042*xe(174*J[1]+5*Z)};if(!n&&(W(o,[[-q*.016,.037,-.026],[q*.023,.014,-.034],[q*.064,-.05,-.038],[q*.056,-.12,-.036],[q*.047,-.167,-.033]],.0016),E))for(let J=0;J<10;J++){const Z=ae=>[.065*Math.sin(ae),-.18,-.068*Math.cos(ae)];H(k,Z(J*.627),Z(J*.627+.41),.001,1,4)}if(E?(C(v,[[-.544,.002,.002],[-.54,.014,.015],[-.533,.022,.023],[-.524,.025,.027],[-.516,.026,.029],[-.482,.029,.033],[-.448,.034,.036],[-.405,.04,.042],[-.368,.046,.048],[-.345,.047,.048],[-.325,.045,.046],[-.305,.04,.044,.001],[-.287,.039,.043,.003],[-.27,.041,.044],[-.246,.045,.046],[-.216,.048,.052],[-.184,.049,.056],[-.14,.053,.055]],14,18,(J,Z,ae)=>{const se=-J[1],ie=(oe,me)=>Math.exp(-(((se-oe)/me)**2));J[0]+=q*(.003*xe(8*se)+.004*ie(.35,.04))+.002*Z*ie(.228,.024),J[2]+=.005*ie(.289,.032)-.004*ie(.213,.04)+.0012*re(Z*4+ae*5-se*29),J[1]+=.004*ie(.344,.038)*Z}),C(u,[[-.192,.061,.065],[-.184,.064,.067],[-.178,.059,.062],...ee],1,22,te),C(k,[[-.186,.044,.049,0,0,.65],[-.194,.05,.055,0,0,.75],[-.196,.063,.068],[-.192,.066,.071],[-.18,.067,.072],[-.174,.066,.071],[-.172,.061,.067]],1,22,(J,Z,ae)=>{const se=2*ae+5*Z;J[1]+=.0037*Z+.0022*re(se),J[2]+=.0012*re(4*Z+ae)-.003},!1)):(C(u,[...ce,...ee],13,22,te),C(k,[[-.155,.069,.074],[-.143,.072,.076]],1,18)),!m&&!E){V(M,.07*q,-.096,0,.012,.055,.08,4);for(let J=0;J<3;J++)V(J===0?"cabf99":k,.077*q,-.082-.013*J,0,.004,.007,.041)}if(P++,E||C(a?k:u,[[-.255,.034,.037],[-.249,.039,.041],[-.239,.04,.042],[-.218,.044,.046],[-.214,.042,.044]],1,18),E||C(o,[[-.249,.04,.042],[-.245,.041,.043]],1,18),D===0&&!a&&!h&&!E&&(V(x,0,-.21,-.039,.051,.047,.022,4),V("89dfcd",0,-.21,-.051,.038,.028,.004,6)),Q(O,B?.8:A?.878:.887,B?.831:.91),P++,d){js(D?1:-1,n,4,{ell:I,line:H});continue}if(l1.has(q0.get(t))){H1({j:D,job:q0.get(t),far:n,skin:v,pos:z,point:G,idx:S,ell:I,box:V,line:H});continue}if(!Ol({id:t,job:q0.get(t),j:D,far:n,skin:v,add:F,ell:I,pos:z,idx:S,point:G})){if(h&&D===1){Yl({far:n,skin:v,form:C,add:F,ell:I,pos:z,idx:S,point:G});continue}if((q0.get(t)==="drink"||q0.get(t)==="date")&&D===(t===36?0:1)){Nl({id:t,j:D,far:n,skin:v,form:C,add:F,ell:I,pos:z,idx:S,point:G});continue}if(b){if(m2({id:e,j:D,far:n,skin:v,form:C,add:F,ell:I,line:H,join(J,{p:Z,indices:ae,weight:se,shade:ie}){const oe=z.length/3,me=new st("#"+J);for(let ge=0;ge<se.length;ge++)G(Z[ge*3],Z[ge*3+1],Z[ge*3+2],me,se[ge]?20+32*se[ge]:19,ie[ge]);for(const ge of ae)S.push(oe+ge)}}),t<=63){const J=L.length;H1({j:D,job:"probe",far:n,skin:v,pos:z,point:G,idx:S,ell:I,box:V,line:H});for(let Z=J+1;Z<L.length;Z+=2)L[Z]!==2&&(L[Z]=17)}continue}if(t===1){if(H1({j:D,job:"fibre",far:n,skin:v,pos:z,point:G,idx:S,ell:I,box:V,line:H}),!D&&!n){const J=[];for(let Z=0;Z<=21;Z++){const ae=Z/21*2*ht;J.push([-.087-.017*re(ae),-.196-.075*xe(ae),.034+.074*re(ae)])}W("ed731a",[pa.toArray(),[.021,-.067,-.083],[.006,-.081,-.066],[-.033,-.125,.001],[-.072,-.142,.071],...J.slice(3)],.004,4),H("f4db9e",pa.toArray(),[.08,-.066,-.084],.0021,5),H("62dafa",[.08,-.066,-.084],[.091,-.066,-.086],.0018,6)}continue}if(n){s3(D,v,C);continue}if(t){i3(D,v,(J,{p:Z,indices:ae,weight:se,shade:ie},oe)=>{const me=z.length/3,ge=new st("#"+J);for(let be=0;be<se.length;be++)G(oe*Z[be*3],Z[be*3+1],Z[be*3+2],ge,28+se[be]*32,ie[be]);for(let be=0;be<ae.length;be+=3)S.push(me+ae[be],me+ae[be+(oe===1?1:2)],me+ae[be+(oe===1?2:1)])},I);continue}C(v,[[-.09,.013,.035],[-.079,.02,.041],[-.059,.024,.043],[-.034,.025,.038],[-.009,.026,.031],[.019,.025,.029]],2,14);for(let J=0;J<4;J++){let Z=(J-1.5)*.018,ae=-[.15,.161,.154,.134][J];const se=-q*(.024+.009*re(J+.51)),ie=0;N(v,[[0,-.06,Z],[q*.002,-.078,Z],[-q*.004,ae+.033,Z],[-q*.013,ae+.013+ie*.45,Z],[se-q*ie,ae+ie,Z+.003]],[.011,.0091,.0084,.0081,.0068],2),I(v,se-q*ie,ae+ie,Z+.003,.0072,.0078,.007,2,7,4),I("d79d81",se-q*ie+q*.004,ae+.004+ie,Z+.003,.0049,.0052,.0053,2,7,4),I(v,.001*q,-.076,Z,.0094,.009,.0092,2,7,4),N(v,[[q*.018,-.023,Z*.6],[q*.022,-.046,Z*.8],[q*.015,-.074,Z]],[.0013,.0021,.0011],2)}W(v,[[-.016*q,-.029,-.023],[-.024*q,-.051,-.039],[-.039*q,-.079,-.033]],.011,2),I(v,-.039*q,-.079,-.033,.011,.011,.011,2,7,5)}}if(P=2,i)for(let D of[-1,1])for(let q=0;q<4;q++)H("847669",[D*.068,.154+q*.004,-.061],[D*.078,.103+q*.007,-.046],.0013,3);if([21,24,28,31,105].includes(t)){for(let D of[-1,1]){const q=[];for(let O=0;O<=20;O++){const E=O*ht*.1;q.push([D*(.033+.026*xe(E)),.103+.019*re(E),-.106+.007*xe(E)])}W(i?y:M,q,.00165,5),H(M,[D*.059,.106,-.098],[D*.085,.108,.008],.0019,4)}H(y,[-.008,.107,-.11],[.008,.107,-.11],.0019,5)}if([21,22,25].includes(t)){const D=t===21?"efdfb7":"e79c2f";C(D,[[.148,.108,.123],[.169,.105,.117],[.213,.095,.105],[.248,.063,.073],[.257,.026,.038]],4,26),I(D,0,.154,-.054,.118,.009,.126,4,24);for(let q of[-.038,0,.038])W(D,[[q,.197,-.105],[q,.247,-.061],[q,.263,0],[q,.241,.073]],.006,4);V(M,0,.186,-.114,.061,.029,.005,4);for(let q of[-1,1])V(k,q*.012,.186,-.119,.006,.021,.004,4,0,0,-.24);P=1;for(let q of[-1,1])W(k,[[q*.109,.079,-.084],[q*.103,.323,-.121],[q*.114,.436,-.027],[q*.104,.316,.104],[q*.103,.104,.092]],.016,1);C(k,[[.098,.179,.122],[.13,.177,.118]],1,24)}if([26,29,30].includes(t)&&(C("782a27",[[.147,.094,.098],[.181,.093,.106],[.219,.072,.085],[.239,.04,.05],[.246,.008,.008]],1,28),I("842c24",0,.146,-.082,.099,.008,.087,1,22),V("ebb877",0,.183,-.105,.031,.008,.004,5)),t===23&&(W(M,[[.109,.091,-.014],[.099,.063,-.074],[.059,.048,-.109],[.026,.045,-.116]],.0023,4),I(x,.021,.045,-.116,.009,.005,.006,4)),t===22)for(let D of[-.084,.084])I("eee9de",D,.079,-.002,.01,.015,.009,4);if(r||t===24||t===28){P=1;for(let D of[-1,1])W("265862",[[D*.09,.465,-.035],[D*.078,.391,-.119],[0,.276,-.16]],.005,1);V("e0dbc4",0,.224,-.159,.074,.106,.007,4),V(r?"187771":"662416",0,.261,-.164,.071,.019,.003,4),V("66513a",-.012,.226,-.165,.027,.03,.003,4);for(let D=0;D<3;D++)V("354445",0,.204-D*.008,-.164,.055,.003,.002,4)}if(a){P=0;for(let O=0;O<3;O++)I(O===1?"8ea5a5":"e8dbbe",.014*re(O),.088+O*.101,.439+O*.06,.365-O*.023,.146,.228,1,22,11);const D=new un(1,1,40,29),q=D.attributes.position;for(let O=0;O<q.count;O++){const E=q.getX(O)*2,ee=q.getY(O)+.5,ce=.024*re(18*E+3*ee)+.011*re(27*ee-6*E);q.setXYZ(O,E*.445,.152-.326*E**4-.069*ee+ce,.069-1.067*ee+.036*re(4*E))}F("486e79",D,1);for(let O of[0,2,3]){const E=[];for(let ee=0;ee<=40;ee++)E.push(we().fromBufferAttribute(q,O*41+ee).toArray());W(O?"c9a87c":"c3d4c6",E,O?.0035:.011,1)}P=13;for(let O of[-.094,-.165])C("f5eaca",[[O-.012,.064,.065],[O+.012,.065,.065]],1,14);V("2382c6",.036,-.123,-.058,.035,.047,.031,4),W("3e8db9",[[.037,-.115,-.064],[.048,-.183,-.051],[.043,-.268,-.031],[.08,-.359,.024]],.006,4)}if(h){P=2,C("352c2a",[[.135,.094,.109],[.173,.098,.107],[.213,.089,.096],[.239,.064,.071],[.248,.015,.018]],1,30);for(let D=0;D<24;D++){const q=D*ht/12;for(let O of[-1,1]){let E=[];for(let ee=0;ee<6;ee++){const ce=ee*ht*.1,te=q+O*.86*ce,J=xe(ce);E.push([.102*J*re(te),.14+.115*re(ce),-.114*J*xe(te)])}W("a49b82",E,86e-5,1)}}P=1;for(let D of[-1,1])W("e6ba7c",[[D*.119,.269,-.127],[D*.091,.396,-.115],[D*.092,.469,-.019],[D*.08,.482,.042]],.012,1);C("c19860",[[-.311,.241,.182,-.012],[-.251,.232,.178,-.012],[-.153,.222,.174,-.009],[-.081,.213,.166,-.005],[-.035,.202,.152,-.005],[.073,.182,.132,-.01]],1,28,(D,q,O)=>{D[2]+=.01*re(16*q)}),V("d1ae76",0,.186,-.147,.264,.282,.018,1,-.08),V("77382c",0,.31,-.169,.262,.012,.012),V("ad7f4a",.008,.058,-.173,.159,.127,.019),V("eecfa2",.008,.115,-.179,.16,.009,.006)}if(t===7){P=14,V("264837",-.023,-.083,-.021,.132,.023,.093,4),V("132328",-.024,-.102,-.021,.055,.022,.05,4);for(let D=0;D<6;D++)V("a7a695",-.045+D*.008,-.115,-.02,.004,.005,.051,5);for(let D=0;D<3;D++)V("91f36c",.007,-.099,.014-D*.011,.006,.005,.005,6)}if(t===26&&(P=14,H("326157",[-.046,-.056,-.13],[-.046,-.056,.104],.048,5,18),H(y,[-.046,-.056,.099],[-.046,-.056,.15],.044,5,18),H("dfc199",[-.046,-.056,-.061],[-.046,-.056,-.054],.05,5,18)),t===27){P=14,H("8d897b",[0,-.071,.048],[0,-.071,-.203],.012,5);for(let D of[-1,1])W("aaa394",[[0,-.071,-.201],[D*.023,-.071,-.214],[D*.023,-.071,-.242]],.009,5)}if([20,24,28].includes(t)){P=14,V("675546",-.066,-.124,.032,.191,.247,.017,4),V("e8dcb8",-.066,-.124,.018,.178,.234,.009,1);for(let D=0;D<13;D++)V(D?"626261":"7e241f",-.069,-.03-D*.014,.012,.116+.032*re(D),.0031,.003,4)}return t&&!a&&o2(z,L,B,A),d||D3(t,{set:D=>{P=D},box:V,ell:I,line:H,chain:W,form:C}),ne();function ne(){const D=new kt;D.setAttribute("position",new Je(z,3)),D.setIndex(S),D.computeVertexNormals();const q=O=>{const E=new si(O.length,3);for(let ee=0;ee<O.length;ee++)E.array[ee]=wr.toHalfFloat(O[ee]);return E};return D.setAttribute("normal",q(D.attributes.normal.array)),D.setAttribute("reflectance",q(R)),D.setAttribute("jointKind",new On(L,2)),D.boundingSphere=new hn(we(0,.9,0),1.25),D}}const X3=`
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
 ${l2}
 #endif
 bool portrait=kind==18.;
 #ifdef LAN_HERO
 portrait=paintId==1.;
 #endif
 ${I3}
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
 ${Zr}
 if(j==11||j==14){
    // Close the free fingers into a loose fist in the running cycle.
    ${r3}
 }
 }
 #endif
 ${f2}
 ${c3}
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
    float h=j<9?${Nt.thigh}:${Nt.upper},r=j<9?.088:.069,d=-p.y-h;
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
    vec3 centre=fore[3].xyz-fore[1].xyz*${Nt.fore};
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
}`,Y3=`
vec3 sun=normalize(vec3(-.84,.41,-.32)),sunlight=vec3(4.,2.6,1.4);
float lamp=0.,shed=0.,flicker=1.,supply=1.,time=0.;
vec3 front=vec3(0.,0.,-1.);
float sunVisibility(vec3 p,vec3 n){return .3;}
vec3 probeGI(vec3 p,vec3 n,float s){return vec3(.2,.25,.28);}
vec3 skyBounce(vec3 n){return vec3(.22);}
vec4 roadLight[10];
vec3 roadFlux(vec4 s,vec3 L,float q){return vec3(0.);}
`,Z3=`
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
${F3}
${u3}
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
}`;function b0(e,t,n=0,d=0,g=0){return e.makeRotationFromEuler(new Ot(n,d,g,"YXZ")).setPosition(t)}function x0(e,t,n,d){const g=n.clone().sub(t),b=g.length()/d;return e.makeRotationFromQuaternion(T1().setFromUnitVectors(Da,g.normalize())).scale(we(1,b,1)).setPosition(t)}function ba(e,t,n,d){const g=e.material.uniforms;if(g.left)for(const b of[5,8]){const f=n[b].elements,i=Math.max(0,f[13]-.091)+d,a=Math.exp(-13*i);(b===5?g.left:g.right).value.set((f[12]-.062*f[8])*t.scale.x,(f[14]-.062*f[10])*t.scale.z,a)}}function Ei({mesh:e,rig:t,shadow:n,mat:d},g,b,f){const i=g.bike,a=i.seat??1,h=re(ht*a),r=i.side||-1,m=i.phase==="mount"&&i.clock<i.approachTime,u=m?i.clock*ht*2.62:0,o=i.pedal?.965:.83,k=Be(Math.abs(i.speed)*1.63),w=we(r*.189*h,rt.pelvis+(o-rt.pelvis)*a+.052*h,a*(i.pedal?.145:.105));i.pedal&&(w.y-=.065*(1-k)*a,w.x+=.009*re(i.crank)*k);const l=m?g.yaw:i.yaw;e.position.copy(g.p),e.rotation.set(i.grade||0,l,i.lean,"YXZ");const s=a*((i.pedal?-.264:-.192)+Be((i.acceleration||0)*.012,-.072,.045))-.13*h;b0(t[0],w),b0(t[1],w,s),b0(t[2],we(0,.54,0).applyMatrix4(t[1]),-.04,i.bar*.48);for(const c of[-1,1]){const v=c===-1?0:3,p=we(c*.093,w.y-.003,w.z-.021),x=we(c*.195,.524,-.196),y=we(c*(.286-.085*k),.094+.266*k,.086-.128*k);i.pedal&&(y.set(c*.148,.403+c*.167*xe(i.crank),.078+c*.167*re(i.crank)),c===r&&y.lerp(we(c*.255,.094,.076),1-k)),i.sky&&(a<1&&(y.lerp(we(c*.107,.094+.072*Math.max(0,c*re(u)),c*.194*re(u)),1-a),c!==r?(y.y+=.503*h,y.z-=.136*h):y.x+=c*.166*h),x.copy(Ft(p,y,we(c*.075,0,-1),rt.thigh,rt.shin))),x0(t[3+v],p,x,.437),x0(t[4+v],x,y,.402),b0(t[5+v],y,0,-.113*c);const M=we(c*rt.shoulder,rt.clavicle,-.007).applyMatrix4(t[1]),z=jl(i,c,e.scale,we());a<1&&z.lerp(we(c*.251,w.y-.083,-c*.159*re(u)),1-Be(a*1.86));const S=Ft(M,z,we(c*.91,-1,.41),rt.upper,rt.fore);x0(t[9+v],M,S,.283),x0(t[10+v],S,z,.24),t[11+v].makeScale(1/e.scale.x,1/e.scale.y,1/e.scale.z).multiply(Na().makeRotationY(i.bar)).setPosition(z)}d.uniforms.firstPerson.value=b?0:1,d.uniforms.afterDark.value=Number(f)||0,d.uniforms.affect.value.set(0,.14,0,.8),d.uniforms.expression.value.set(0,0,0,0),ba(n,e,t,0),n.material.uniforms.strength.value=.62,n.position.copy(g.p),n.position.y+=.01,n.rotation.y=l}const aa=e=>.091*(xe(e)-1)+Math.max(.069*re(e),-.193*re(e));function _s(e,t,n,d,g,b,f,i){var C0,E0,kn,U0,Wo,nn,Mn,$o,po,Xo,Yo;const{id:a,mesh:h,mat:r,rig:m,shadow:u,shape:o}=e;if(!a&&!t){h.visible=u.visible=!1;return}h.visible=u.visible=!0;const k=e.extra,w=!a;k&&(d+=k.route.offset);const l=d+a*3.736,s=k?k.pose.activity==="dance"&&k.pose.focus>.35:g>.5&&(a===3||a===4||a===39||a===40);if(w){const ue=(C0=h.geometry)==null?void 0:C0.userData.wardrobe;ue&&h.geometry.setDrawRange(...t.daily?t.daily.kind==="eat"?ue.eat:ue.rest:ue.street)}if(w&&t.daily)return Qr(e,t,g,b0,x0,ba);if(w&&t.bike)return e.lastFootPos=null,Ei(e,t,n,g);w&&(h.rotation.x=0,h.rotation.z=0);const c=w?null:(k==null?void 0:k.pose)||En(a,d,g);if(c&&((kn=(E0=t==null?void 0:t.daily)==null?void 0:E0.foreground)!=null&&kn.call(E0,c.x,c.y||0,c.z))){h.visible=u.visible=!1;return}const v=c==null?void 0:c.seat,p=a===19,x=a===33,y=a>=60&&a<=63,M=a>=60&&a<=73&&(!y||g>.5),z=((U0=e.wear)==null?void 0:U0.ease)??0,S=k?c.course??.672:p2(d,a),R=ue=>Be(ue)**2*(3-2*Be(ue)),L=k?c.activity==="eat"?c.focus:0:1,P=M?R((L-.58)/.31)*R((S-.482)/.064)*R((.866-S)/.079):0,T=(t==null?void 0:t.p)||((Wo=r.uniforms.eye)==null?void 0:Wo.value),N=T&&c?Math.hypot(T.x-c.x,T.y-(c.y||0),T.z-c.z):0;if(!w){const ue=!(t!=null&&t.p)||t.talking===a||N<=32&&(!b||(N<=3.2||z1(b,c.x,(c.y??0)+.9,c.z,f))&&(N<=4||!(i!=null&&i(e,c,f)))),ye=((nn=r.uniforms.figureScale)==null?void 0:nn.value)??1;let Ue=k?Math.max(3.3,3.7*ye):6.75*ye;ye<1&&((Mn=r.uniforms.quality)==null?void 0:Mn.value)<2&&(Ue=Math.min(Ue,(k?3.42:4.75)*ye));const Wt=k?k.talking:(t==null?void 0:t.talking)===a||(($o=t==null?void 0:t.voice)==null?void 0:$o.speaker)===a,zt=!ue||!Wt&&N>(e.low?Ue:Ue*(k?4.6/3.7:8.5/6.75));if(zt!==e.low){const ft=e.geometry(zt);ft&&(h.geometry=ft,e.low=zt)}if(!ue){h.visible=u.visible=!1;return}}const G=w?t.foot||0:(c==null?void 0:c.step)||0,C=Be(w?t.gait||0:((c==null?void 0:c.speed)||0)/1.04),I=w&&t.hop||0,F=t==null?void 0:t.voice,V=!k&&(F==null?void 0:F.speaker)===a,H=k?k.talking:V||(t==null?void 0:t.talking)===a,W=d-(e.last??d),A=Be(W,0,.12);e.last=d,e.attention=(e.attention||0)+((H?1:0)-(e.attention||0))*(1-Math.exp(-A*7));const B=V3(a,d,k?1-c.focus:e.attention,e,A,y&&!M?"probe":void 0);M&&(e.response=(e.response||0)+(e.attention-(e.response||0))*(1-Math.exp(-A*3.91)));const X=M?u2(S,L,e.response):null,_=(X==null?void 0:X.lift)||0,Y=k?H||c.chat?1:P:B!=null&&B.chat?1:P;l1.has(B==null?void 0:B.job)&&(B.pitch=-.19-.51*B.active+.07*B.lift,B.yaw=.062*re(B.c*.92));const{x:K=0,y:j=0,z:U=0,yaw:$=0}=c||{},Q=Be(w?(t.speed-2)/2:(c.speed-1.65)/1.28),ne=w?Be((1.57-(t.eye??1.57))/.504):0,D=w?t.p:we(K,j,U),q=e.lastFootPos?Math.hypot(D.x-e.lastFootPos.x,D.z-e.lastFootPos.z):0,O=G-(e.lastStep??G),E=w&&n&&t.v&&Math.hypot(t.v.x,t.v.z)>.13?Math.atan2(-t.v.x,-t.v.z):null;if(!w||!n||!e.lastFootPos||q>1.8||O<0)h.rotation.y=w?E??t.yaw:$;else if(E!==null){const ue=E-h.rotation.y;h.rotation.y+=Math.atan2(re(ue),xe(ue))*(1-Math.exp(-A*24))}const ee=w?O>1e-4&&O<1.7&&q<1.9?q/O:0:(c==null?void 0:c.stride)??(k==null?void 0:k.route.stride)??(a===17?21.41/30:22.4/30);e.lastStep=G,(e.lastFootPos??(e.lastFootPos=we())).copy(D),h.position.copy(D);const ce=h.rotation.y,te=xe(ce),J=re(ce),Z=G*ht;if(w&&!n){const ue=.281+.065*Be(-t.pitch);h.position.x+=ue*J,h.position.z+=ue*te}const ae=re(l*1.61),se=k==null?void 0:k.route.console,ie=se?fi(d-k.route.offset,se,e.exchange??(e.exchange={})):null,oe=se?ie.side*ie.turn:0,me=se?(.5+.5*re(l*.94+.6*xe(.46*l)))**7:0,ge=!p&&!v&&!s&&!B&&!M&&!y&&a!==1&&a!==21&&a!==27&&a!==33,be=ge?(1-C)*(1-ne):0,Le=a%2?1:-1,Me=be*(.026*Le+.014*re(l*.68)+.005*xe(l*1.13)),qe=xe(Z-.24),Ee=re(Z-.14),Ye=v||p?0:(1-C)*(.011*re(l*.84)+.008*xe(a*4.56)),Ze=s&&(k!=null&&k.festival)?(po=r.uniforms.fair)==null?void 0:po.value:null,Fe=Ze?k.route.seed:0,gt=Ze?Ze.y*Math.PI+Fe%2*Math.PI+.21*re(Fe):6.702*l,Ce=Ze?(.69+.27*re(Fe*3.53))*(1-.34*Ze.z):1,lt=se?.006*re(l*.81)+.011*oe:s?.058*Ce*re(gt):v&&M?.006*re(.86*l)*(1-.42*_):Ye+Me-(.039-.02*Q)*C*Ee,l0=v||p?0:Ye*.97+.97*Me-(.052-.023*Q)*re(Z+.19)*C,io=s?-.028+.026*Ce*xe(2*gt):-C*(.037+.028*xe(Z*2-.57)+Q*(.008+.026*re(2*Z-.31)-.018*xe(Z*2))),f0=se?.012+.009*ie.turn:v?.025:p?0:ne*.132+.014*(1-C),p0=we(p?0:lt,p?.643:v?v/h.scale.y+.094:o.pelvis-.317*ne+io-.009*be,f0),vn=!!(k!=null&&k.route.dj),Uo=se?-.109+.012*re(l*1.67)-.027*me+.082*ie.turn:vn?-.19+.03*xe(2*gt):p?.815+.007*re(1.68*l):v?(M?-.064-.028*X.focus-.082*_:-.166)-((B==null?void 0:B.lean)||0)+.014*re(1.62*l):-.026-((B==null?void 0:B.lean)||0)-.18*Q-.066*ge*C-.028*be-.46*ne-.009*ae-(a===1?.391:y&&!M?.093:a===27?.184:x?.096:M?.043*X.focus+.094*_:0),w0=t&&!w?t.p.clone().sub(h.position):null,Oo=w0?Be((4.4-w0.length())/2.7):0,Ho=Oo?Math.atan2(-w0.x,-w0.z)-ce:0,gn=Math.atan2(re(Ho),xe(Ho)),k0=(M?1-X.focus:1-((B==null?void 0:B.sipFocus)||0))*Math.max(e.attention,(k?.13+.34*(1-c.focus):a===1?.13:B?.12:1)*Oo*Be((2.52-Math.abs(gn))/.79)),bn=w0?Math.atan2(w0.y+(t.eye||1.57)-(p0.y+.64)*h.scale.y,Math.hypot(w0.x,w0.z)):0,V0=se?-.274*oe+.023*re(1.7*l):((B==null?void 0:B.turn)||0)+.038*re(1.7*l)+(.116+.041*Q)*C*qe+Le*.053*be+(s?.209*Ce*re(Ze?gt*.5-.36:4*l):0)+k0*Be(gn*.38,-.48,.48),tn=a===20&&re(l*1.46)>.18||H&&!F?1:Y,I1=se?ie.lips:V?F.open:(tn?Be(.37+.28*re(29*l)+.29*re(15.8*l)+.18*xe(43*l))*tn:0)+(M?X.lip*(1-tn):0),ro=se?.088+.35*ie.listen+.2*ie.voice:((B==null?void 0:B.smile)||0)+.37*Y+e.attention*.45*(1-Y)+(M?.2:.064)*xe(l*2.23),Tt=se?.13*me+.42*ie.listen+.32*ie.voice*(1+xe(l*8)):(.45+.48*xe(8.35*l))*(H?1:Y)+.115*re(l*3.16)*(H?0:1-Y),u0=a===1||x||M?0:(B==null?void 0:B.cupArm)!=null?.28:B?.77:v?.32+.26*re(14.6*d+a):.2+.058*re(1.8*l)+C*(.16+.066*xe(Z*2-.83))+.43*Q;r.uniforms.affect.value.set(ro,Tt,M?1:0,se?0:u0);const Gn=(d+a*.658)%(3.14+a%5*.36+z),F1=R(Gn/.077)*(1-R((Gn-.102)/.138));r.uniforms.expression.value.set(I1,F1,.12*Math.tanh(re(l*1.87)*6)+.05*re(l*4.2)-k0*Be(gn*.52,-.7,.7),Be(bn,-.6,.6)*k0),b0(m[0],p0,0,se?-.06*oe:p?0:-V0*.67-.035*C*xe(Z+.14),l0);const yn=t==null?void 0:t.v,_n=w&&yn?Math.max(.01,Math.hypot(yn.x,yn.z)):1;w&&_n>.035&&(e.trackX=yn.x/_n,e.trackZ=yn.z/_n);const Go=w&&e.trackX!=null&&q<1.8&&O>=0,co=Go?e.trackX*te-e.trackZ*J:0,d0=Go?e.trackX*J+e.trackZ*te:-1,M0=e.legs??(e.legs=[{},{}]);let z0=0;const wn=!!(k!=null&&k.route.hallRun),Gt=w?t.onStairs:wn&&Jr(D.x),_t=(w?t.onGallery:wn)?gi(D.x,D.z):0,lo=(!Gt||_t)&&!v&&!p&&!s&&!I&&(!w||n),q1=lo&&e.grounded&&W>=0&&W<.2&&q<.68&&O>=0&&O<.61;e.grounded=lo;for(let ue=0;ue<2;ue++){const ye=ue*2-1,Ue=M0[ue],Wt=(Ue.upper??(Ue.upper=we())).set(o.hip*ye,0,0).applyMatrix4(m[0]),zt=Gt?.4+.17*Q:w?.86+.45*Q-.33*ne:.74666667,ft=Be(ee||zt,.27,1.34),bt=us(G,ye,C,Q,ft,Gt||_t===1,ne);if(_t>0&&_t<1){const xt=us(G,ye,C,Q,ft,!0,ne),a0=bt.raise-aa(bt.roll),et=xt.raise-aa(xt.roll),Ne=bt.roll+=_t*(xt.roll-bt.roll);bt.rock=(Ne>0?-.069:.193)*(1-xe(Ne))-.091*re(Ne),bt.raise=a0+_t*(et-a0)+aa(Ne)}const{lead:n0,roll:Lt,raise:on,wave:Xe}=bt,Ge=o.stance*(1-.41*C)+.04*ne+.016*C*Xe*Xe,Ke=(.023+.011*re(3.7*a)+be*.019)*ye*(1-C),He=(Ue.foot??(Ue.foot=we())).set(ye*(v?.131:Ge)+co*n0/h.scale.x,.091,v?-.392+ye*.043:d0*n0/h.scale.z+Ke-.039*ne);if(se){const xt=se===2?-ye:ye;He.set(ye*(.125+.012*xt)/h.scale.x,pn.footrest/h.scale.y+.091,-(.373+.024*xt)/h.scale.z)}p&&He.set(.113*ye,.635,-.809),v&&M&&He.set(ye*(a===73?.164:.12),.091,-.321-ye*(a===72?-.043:.043)),a>=102&&!k&&(a===103?He.set(ye*.107,.206+.04*re(d*4.2+ye),-.327+.081*xe(d*4.2+ye)):He.set(ye*.209,.091,-.157-.043*ye));const o0=-(.115-.066*C)*ye;if(lo?e2(Ue,h,G,ye,bt,o0,q1):(Ue.yaw=o0,He.x+=co*bt.rock/h.scale.x,He.z+=d0*bt.rock/h.scale.z),_t){const xt=h.position.x+te*He.x*h.scale.x+J*He.z*h.scale.z,a0=re(ce+Ue.yaw),et=xt+a0*h.scale.z*((a0>0?-.193:.069)*xe(Lt)-.091*re(Lt));He.y+=(t2(et,Xe)-D.y+I)/h.scale.y}else if(Gt){const xt=t.p.z-J*He.x+te*He.z;He.y+=(t.homeStairs?Be(Math.ceil((xt-15.25)*4),0,20):Be(Math.ceil((-1.9-xt)*3.75),0,30))*.16-t.p.y+I}if(He.y+=on+I*(ue?.44:.17),Ue.ankle=Lt,C>0&&(!Gt||_t)&&!v&&!p&&!s){const xt=o.thigh+o.shin-.004,a0=Math.sqrt(Math.max(0,xt*xt-(Wt.x-He.x)**2-(Wt.z-He.z)**2)),et=Wt.y-He.y-a0-z0,Ne=Be((et+.017)/.034);z0+=Math.max(0,et)+.017*Math.min(Ne,1-Ne)**2*2}}p0.y-=z0,m[0].setPosition(p0),b0(m[1],p0,Uo,p?-.13:V0,-l0*.61+.34*Me),p||m[1].scale(we(1,1+.0033*ae,1+.009*ae));const P0=we(0,p||t!=null&&t.strike?.54:o.chin,p?0:-.009-.012*be).applyMatrix4(m[1]);ge&&(P0.y+=z0*.28+C*.008*xe(Z*2-.52),P0.x-=lt*.26);const _o=e.attention*.073*re(7.3*l)+.023*re(l*1.93)+.058*Y*xe(7*l)+(M?(-.346*X.focus+.171*_)*(1-Y):0),fo=se?(-.025-.32*me)*(1-ie.look)+.027*xe(2.1*l)+ie.nod+.023*ie.voice*xe(6*l):vn?-.32+.12*xe(.28*gt)+.048*xe(2*gt):p?.29+_o*.47:w?Be(t.pitch,-.64,.51)*.52:(B?B.pitch:a===1?-.663:y&&!M?-.53:a===5||x||a===27?-.32:v?-.185:-.07)*(1-k0)+k0*Be(bn,-.43,.44)+_o;if(se){const ue=.087*re(l*.72)+.048*Math.tanh(4*xe(l*1.1)),ye=ie.side*ie.look;b0(m[2],P0,fo,-ye*1.245+ue*(1-ie.look),.028*re(l*1.14)-.044*oe);const Ue=r.uniforms.expression.value;Ue.z=.81*ye+.19*re(l*2.34)*(1-ie.look),Ue.w=(.145-.65*me)*(1-ie.look)-.08*ie.listen}else b0(m[2],P0,fo,(p?-.486:B?B.yaw:M?(.168+.045*re(l))*(1-_)*X.focus+(.21+(a%2?-.47:.07)+.149*re(l))*(1-X.focus):(.157-.11*C)*re(l*.71)+V0*(.61-.43*C))*(1-k0)+k0*Be(gn,-1.41,1.41),-lt*.74+.025*re(.87*l));if(l1.has(B==null?void 0:B.job)){const ue=B.active*(1-k0);r.uniforms.expression.value.w-=ue*.73,r.uniforms.expression.value.z+=ue*.13*re(1.06*B.c)}p||m[2].scale(o.headScale??we(o.head,o.head,o.head));const t0=M?d2(X,a,l,z,p0,m[2],!k&&a>=70):null;if(t0){const{mid:ue,endPoint:ye,open:Ue,portion:Wt}=t0;r.uniforms.pinch.value.set(ue.x,ue.y,ue.z,-Ue),r.uniforms.strand.value.set(ye.x,ye.y,ye.z,Wt);const zt=r.uniforms.expression.value,ft=t0.bowl.clone().lerp(t0.target,.72-.41*_);ft.applyMatrix4(Na().copy(m[2]).invert()).sub(we(0,.104,-.078));const bt=X.focus*(1-.41*e.attention),n0=Math.max(.168,-ft.z);zt.z=zt.z*(1-bt)+bt*Be(ft.x*1.7/n0,-.75,.75),zt.w=zt.w*(1-bt)+bt*Be(ft.y*1.63/n0,-.99,.56);const Lt=R((S-.219)/.043)*R((.333-S)/.028);zt.y+=.18*Lt*X.ready*(1-zt.y)}for(let ue=0;ue<2;ue++){const ye=ue*2-1,Ue=ue*3,Wt=3+Ue,{upper:zt,foot:ft,ankle:bt}=M0[ue];zt.y-=z0;const n0=Ft(zt,ft,we(ye*(.101+.19*ne+(se?.012:v?M?a===73?.057:.025:.16:0)),0,-1),o.thigh,o.shin);x0(m[Wt],zt,n0,Nt.thigh),x0(m[Wt+1],n0,ft,Nt.shin),b0(m[Wt+2],ft,p?1.18:bt,M0[ue].yaw,0);const Lt=ye*xe(Z-.31)*C,on=ye*re(Z-.31)*C,Xe=we(ye*(o.shoulder-.005*be),o.clavicle+.006*Lt+.007*Q+.003*ae-be*(.008+.004*ye*Le),-.007-.017*Lt-.011*be).applyMatrix4(m[1]);if(se){h2(e,Xe,ue,l,x0,ie);continue}if(x&&ue===1){Jl(e,Xe,d);continue}if((B==null?void 0:B.cupArm)===ue){Cl(e,Xe,ue,B);continue}let Ge=-.113+Lt*(.326+.294*Q)-.184*Q-.029*be*ye*Le,Ke=.26+.103*C+.985*Q+.14*Lt+.64*ne+.095*on+be*(.041*xe(l*.98)+.062*ye*Le);if((v||a===5)&&(Ge=.28,Ke=1.41+.118*re(l*2.86+ue)),s){const de=gt*(Ze&&Fe%5<2?.5:1),ke=Ze&&ue===Fe%2?.5+.5*xe(.26*gt+Fe):0;Ge=(a===3?.52:1.18)+.35*Ce*re(de+ue*Math.PI),Ke=1.38+.37*Ce*re(de-.15+ue),Ze&&(Ge=Ge*Ce+.79*ke+.115*xe(Fe+ue),Ke=.66+.46*Ke-.39*ke)}if(k&&!B&&!M&&c.activity==="chat"&&ue===(z>0?1:0)){const de=c.focus*(.53+.46*re(l*2.7+z));Ge+=.51*de,Ke+=.95*de}a===21&&(Ge=-.63,Ke=.34),a===22&&(Ge=.42,Ke=.97),a===27&&(Ge=.584+.18*re(3.61*d+ue),Ke=.847),a===26&&ue===1&&(Ge=.461,Ke=1.104+.11*re(d)),a===7&&ue===1&&(Ge=.506,Ke=1.575),(a===20||a===24||a===28)&&ue===1&&(Ge=.416,Ke=1.49),(a===41||a===43)&&(Ge=.41+.07*re(l*3.17+ue),Ke=1.11+.083*xe(13.4*l+ue)),a===42&&(Ge=.44,Ke=ue?1.21+.093*re(l*2.86):1.54),a===34&&(Ge=.63+.29*re(d*3+ue),Ke=.97),a>=35&&a<=38&&ue===1&&(Ge=.256,Ke=1.45+.16*xe(d*3+a)),a===23&&ue===1&&(Ge=.31,Ke=1.48),ue===0&&!p&&a!==21&&(Ge+=e.attention*(.39+.21*re(4.8*l)-Ge),Ke+=e.attention*(1.18+.27*xe(5.6*l)-Ke)),Ge+=.032*re(1.28*l+ue)+.41*ne;const He=(w?.054:.05)+.017*Q+.026*ne+.007*xe(l*1.2+ue)+(Ze?.046+.03*re(gt*.5+ue+Fe):0)+be*(.009+.005*ye*Le)-.01*Lt,o0=v?.074:.014+.022*C+.042*Q+.025*Lt+.007*be*ye*Le,xt=Math.sqrt(o.upper**2-He**2),a0=Math.sqrt(o.fore**2-o0**2),et=Xe.clone().add(we(ye*He,-xt*xe(Ge),-xt*re(Ge))),Ne=et.clone().add(we(-ye*o0,-a0*xe(Ke+Ge),-a0*re(Ke+Ge)));let le=Ge+Ke*.86+.139*on+.048*be*re(l*1.52+ye);if(vn){const de=.31*gt+ue*Math.PI,ke=.5+.5*Math.tanh(3*re(de)),Se=.083*(4*ke*(1-ke))+.006*(1+re(gt*2+.36*ue)),_e=-1.02+.096*(ue?3-ke:6+ke);le=1.095+.15*ke,Ne.set(_e,1.03+Se,-6.56+.051*ke),Ne.sub(h.position).applyAxisAngle(we(0,1,0),-ce).divide(h.scale),Ne.sub(we(-ye*.015,-.133,-.018).applyEuler(new Ot(le,-ye*.16,0,"YXZ"))),et.copy(Ft(Xe,Ne,we(ye*.57,-1,.17),o.upper,o.fore))}if(a===23&&ue===1){const de=R((re(.91*d)-.26)/.47);Ne.lerp(P0.clone().add(we(.124,-.036,-.044)),de),Ne.z-=.11*de*(1-de),et.copy(Ft(Xe,Ne,we(.57,-1,.061),o.upper,o.fore)),le+=(2.99-le)*de}if(p&&(et.set(ye*.224,.79,.14),Ne.set(ye*.18,.859+.006*re(l*1.53),-.095),le=1.62),a===21&&(et.set(ye*.163,.981,.166),Ne.set(ye*.043,.824,.174),le=.21),v&&!(a===7&&ue===1)&&a!==24&&a!==28&&a!==20&&a!==23){const de=.008*re(l*28+2.82*ue)*Be(.5+.9*re(l*2.1)),ke=ue?1:1-R(e.attention);Ne.lerp(we(ye*.116,(a<=12?.838:.818)/h.scale.y+de,-.406),ke),et.copy(Ft(Xe,Ne,we(ye*.37,-1,.61),o.upper,o.fore)),le+=(1.501-le)*ke}if(a===1){const de=d*1.83,ke=(1-xe(de))*.5,Se=e.attention,je=ke**3,_e=.5+.5*re(de*2),pt=ue?we(15.284+.032*je,.979+.058*je+.006*_e+.052*Se,-3.142+.014*je):we(15.29+.003*_e,1.003+.008*je,-3.028+.007*je);pt.sub(h.position).applyAxisAngle(we(0,1,0),-ce).divide(h.scale);const $t=m[11+Ue];$t.makeRotationFromEuler(new Ot(ue?.38+.08*je:.14,ue?.51:-.25,ue?-.25:.17,"YXZ")),Ne.copy(pt).sub((ue?La:pa).clone().applyMatrix4($t)),et.copy(Ft(Xe,Ne,we(ye*.92,-.72,.39),o.upper,o.fore)),$t.setPosition(Ne)}if(M&&(le=0,Ne.copy(ue?t0.wrist:t0.cradle),et.copy(Ft(Xe,Ne,we(ye*(ue?1.02:.91),-1,ue?-.18:.22),o.upper,o.fore))),w&&t.strike&&ue===1){const de=t.swing,ke=we(12.552,.884-.016*de,-3.168+.028*de);le=1.11,ke.sub(h.position).applyAxisAngle(we(0,1,0),-ce).divide(h.scale),Ne.copy(ke).sub(we(-.015,-.122,-.025).applyEuler(new Ot(le,-.16,0))),et.copy(Ft(Xe,Ne,we(.75,-1,.4),o.upper,o.fore))}l1.has(B==null?void 0:B.job)?le=Rl(e,ue,B,Xe,et,Ne):B&&(le=C3(e,d,ue,B,P0,Xe,et,Ne,le)),x0(m[9+Ue],Xe,et,.283),x0(m[10+Ue],et,Ne,.24);const ve=B||a===1||M||y;if(a!==1)if((Xo=B==null?void 0:B.support)!=null&&Xo[ue])m[11+Ue].copy(B.support[ue]);else if(M){const de=et.clone().sub(Xe).normalize(),ke=Ne.clone().sub(et),Se=T1().setFromUnitVectors(de,ke.clone().normalize());Se.multiply(T1().setFromUnitVectors(Da,de)),m[10+Ue].makeRotationFromQuaternion(Se).scale(we(1,ke.length()/.24,1)).setPosition(et),m[11+Ue].makeRotationFromQuaternion(ue?t0.right:t0.left).setPosition(ue?t0.grip:t0.bowl)}else{const de=ge&&!(t!=null&&t.strike)?1-e.attention:0,ke=de*(.117*Lt+.067*on+.064*be*xe(l*.94+ue)),Se=de*(.06*on-.031*Lt+.038*be*re(l*1.28+ue));b0(m[11+Ue],Ne,le,ve?0:-ye*(.16+.31*Q+ke),ve||v||p?0:ye*(.032-.18*Q+Se))}}w&&((Yo=t==null?void 0:t.doors)!=null&&Yo.reach)&&o3(e,t,n,x0),r.uniforms.firstPerson.value=w&&!n?1:0,r.uniforms.afterDark.value=Number(g)||0,ba(u,h,m,I),u.visible=!p,u.position.copy(h.position),u.position.y+=.014-I,u.rotation.y=h.rotation.y,u.material.uniforms.strength.value=.66-I,Gt&&(u.position.y=(_t?n2(D.x):Math.ceil((t.p.y-I)/.16)*.16)+.013)}function K3(e,t={},n=Y3,d=!1,g=[]){const b=[];function f(I,F,V){var W;const H=(W=t.eye)==null?void 0:W.value;return!H||!ss(g,H,F.x,F.y??0,F.z)?!1:V===null||ss(g,H,F.x,F.y??0,F.z,V)?!0:(b.push(I),!1)}const i=new Rt;i.name="Shift workers",e.add(i);const a=new un(1.24,1.68).rotateX(-ht/2),h=Ji(i),r=[0,1,2,3,4,5,6,7,8,7,3,4,8,5,4,7,2,1,8,8,7,7,7,6,6,7,7,7,7,7,2,8,6,8,7,6,3,4,5,7,2,6,7,4,2,7,8,7,4,3,8,5,6,7,2,7,8,2,6,7,6,7,4,5,2,7,4,3,6,7,8,5,6,3,2,7,6,3,4,5,6,7,4,2,7,8],m=new Map;function u(I,F,V,H=!1){const W=Gs(I,F,V,H);if(d){W.userData.recipe=[I,F,V,H];for(const A of[W.index,...Object.values(W.attributes)])A.onUpload(function(){this.array=null})}return W}let o=1/0;const k=new Set,w={value:null},l={value:0};typeof document<"u"&&new ri().load("./cover/hem.webp",I=>{I.colorSpace=Pa,I.flipY=!1,I.anisotropy=8,w.value=I,l.value=1});function s(I,F,V){const H=(V==null?void 0:V.route.seed)||F,W={102:8,103:6,104:7,105:8,86:4,87:2,88:7,89:6,90:8,91:7,92:2,93:5,94:8,95:7,96:6}[F]??r[F]??(F%2?7:6),A=W%2===1||F===55,B=V?P3(H,q0.get(F),V.riding,A):null,X=Array.from({length:15},Na),[_,Y,K]=b1[F]||Ba[W],j=new st((B==null?void 0:B.dye)??"#"+_),U=new st((B==null?void 0:B.denim)??"#"+Y),$=new st((B==null?void 0:B.edge)??"#"+K);if(!V&&F>=9&&!b1[F]){const me=new st(.96+.65*xe(F*1.31),1+.59*re(2.31*F),1+.64*xe(5.21*F));j.multiply(me),U.multiply(me)}const Q=F===0?we(1,1,1):Hs[F]?we(...Hs[F]):we(.974+.059*re(F*2.71),.996+.077*re(F*2.13),.962+.068*xe(F*1.125));B&&!V.riding&&Q.set(B.chest,B.waist,B.limbs);const ne=.88+.132*xe(H*1.95),D=we(ne,ne*(.934+.075*re(3.67*F)),ne*(.876+.09*xe(1.431*F)));B&&D.set(1,.97-.106*B.warmth,.936-.218*B.warmth).multiplyScalar(B.tan);const q=(B==null?void 0:B.pattern)??(F===33?24:F===19||F===31?18:F>=60&&F<=79?[0,3,4,0,1,0,17,0,2,-14,0,3,1,0,0,0,3,0,4,1][F-60]:0),O=B?+B.elder:+[19,21,27,31,105].includes(F),E=[1,21,25,26,27,29,34].includes(F)?.71:0,ee=F>=60&&F<=73,ce=new wt({glslVersion:Un,defines:{...ee?{DINER:1}:{},...t.lightTiles?{LIGHT_CELLS:1}:{}},uniforms:{...t,castSkin:w,plateLoaded:l,reliefPlate:{value:l3()},keyDown:{value:new Qt},...ee?{pinch:{value:new Qt},strand:{value:new Qt}}:{},plateIndex:{value:(B==null?void 0:B.portrait)??Di(F,!A)},fit:{value:Q},complexion:{value:D},character:{value:new Qt(O,q,E,B?1+B.ease:0)},expression:{value:new Qt},affect:{value:new Qt},outfit:{value:j},denim:{value:U},edging:{value:$},rig:{value:X},firstPerson:{value:0},helmetOn:{value:0},afterDark:{value:0}},vertexShader:X3,fragmentShader:n+`
`+Z3}),te=F>=60&&F<=73?"meal":F>=74&&F<=82?"street":F>=83?"trade":"model",J=b1[F]||F===7?"character"+F:te+W+(En(F).seat?"seat":"stand")+(Ci.has(F)?"short":"long")+(q0.has(F)?":"+q0.get(F):"");function Z(me){const be=(me&&ee&&F>=64&&W!==2?J.replace("seat","stand"):J)+(V!=null&&V.riding?"Ride":"")+(me?"Low":"High");if(!m.has(be)){if(!me&&F!==0){if(!o)return null;o--}const Le=u(W,F,me,!!(V!=null&&V.riding));Le.userData.lastSeen=0,m.set(be,Le)}return m.get(be)}const ae=new Ve(Z(F!==0),ce);ae.name=I,i.add(ae);const se=(V==null?void 0:V.route.height)??En(F).height,ie=Kr(F,A,Q,se);ie.headScale=we((B==null?void 0:B.faceWidth)??1,(B==null?void 0:B.faceHeight)??1,1).multiplyScalar(ie.head),ae.scale.set(ie.width,se,ie.depth),ce.uniforms.contour={value:we(ie.rib,ie.pelvic,A?1:0)};const oe=new Ve(a,new wt({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.66},left:{value:we()},right:{value:we()}},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float strength;uniform vec3 left,right;
    float contact(vec3 foot){
      vec2 d=(p-foot.xy)*vec2(14.,7.);
      return foot.z*exp(-dot(d,d));
    }
    void main(){
      float a=.37*exp(-dot(p,p)*17.)+.86*(contact(left)+contact(right));
      gl_FragColor=vec4(.003,.004,.006,strength*min(1.,a));
    }`}));return i.add(oe),{id:F,mesh:ae,mat:ce,rig:X,shadow:oe,fit:Q,geometry:Z,low:F!==0,male:A,shape:ie,extra:V,wear:B}}const c=bi.map(([I],F)=>s(I,F)),v=y3(),p=[],x=[],y=[];let M;function z(I,F,V){var W;if(I!=null&&I.bike&&!M){const A=Gs(0,0,!1,!0),B=A.attributes.position.count;A.setAttribute("paintId",new On(new Uint8Array(B),1)),A.setAttribute("uv",new Je(new Float32Array(B*2),2)),M=new Ve(A,c[0].mat),M.name="Lan · Mũ bảo hiểm",c[0].mesh.add(M)}M&&(M.visible=!!(I!=null&&I.bike)),c[0].mat.uniforms.helmetOn.value=I!=null&&I.bike?1:0;const H=(W=I==null?void 0:I.bike)==null?void 0:W.traffic;for(const A of y)A&&(A.mesh.visible=A.shadow.visible=!1);if(H){for(const A of H)if(A.visible){if(V&&!z1(V,A.x,A.y+.82,A.z,null))continue;const B=A.style;let X=y[B];if(!X){const _={riding:!0,route:{seed:40+B,height:1}};X=y[B]=s("Skyway · Giao hàng",[18,17,40,39][B%4],_),X.passenger={p:we(),bike:A},X.shadow.visible=!1}X.mesh.visible=!0,X.passenger.bike=A,X.passenger.p.set(A.x,A.y,A.z),Ei(X,X.passenger,!0,F)}}}function S(I,F,V,H,W){var X,_;const A=v.sample(I,F,V);for(const Y of p)Y.actor.low||x.push(Y),Y.actor.mesh.visible=Y.actor.shadow.visible=Y.drawn=!1;p.length=0;const B=S3(A,(X=I==null?void 0:I.p)==null?void 0:X.y,((_=t.quality)==null?void 0:_.value)===0);for(const Y of A){if(p.length>=B)break;const K=Y.pose;if(H&&Y.d>5&&!z1(H,K.x,K.y+.87,K.z,W))continue;const j=Y.actor??(Y.actor=s(Y.route.name,Y.route.id,Y));H&&Y.d>4&&(I==null?void 0:I.talking)!==j.id&&f(j,K,W)?j.mesh.visible=j.shadow.visible=!1:_s(j,I,!1,F,V,null),Y.drawn=!0,p.push(Y),j.low||(k.add(j.mesh.geometry),j.mesh.geometry.userData.lastSeen=F)}for(const Y of x)if(!Y.drawn){const K=Y.actor;K.mesh.geometry=K.geometry(!0),K.low=!0,K.lastFootPos=null}x.length=0}const R=q3(i,c[1].mat);typeof document<"u"&&$3(c[0]).catch(I=>console.warn("Using base player mesh",I));function L(I,F,V,H,W,A=null){b.length=0,o=d&&W?1:1/0,R(I,V),h(I,V),k.clear();for(const B of c)_s(B,I,F,V,H,W,A,f),B.low||(k.add(B.mesh.geometry),B.mesh.geometry.userData.lastSeen=V);S(I,V,H,W,A),z(I,H,W);for(const[B,X]of m)B.endsWith("High")&&!k.has(X)&&Math.abs(V-X.userData.lastSeen)>4&&(m.delete(B),X.dispose())}const P=_c(g);L.eyeFocus=(I,F,V,H,W)=>P(I,c,p,F,V,H,W);const T=[];let N=0,G=!1;function C(I,F,V){if(I.low||!I.mesh.visible||I.id===V)return;const H=I.mesh.position;if((H.x-F.x)**2+(H.z-F.z)**2<2.35**2)return;const W=I.geometry(!0);W&&W!==I.mesh.geometry&&(T.push(I.mesh,I.mesh.geometry),I.mesh.geometry=W)}return L.beforeMirror=(I,F,V)=>{const H=c[0].mat.uniforms.firstPerson;if(N=H.value,H.value=0,G=!0,V&&d){for(let W=1;W<c.length;W++)C(c[W],I,F);for(const W of p)C(W.actor,I,F)}},L.afterMirror=()=>{if(G){for(let I=0;I<T.length;I+=2)T[I].geometry=T[I+1];T.length=0,c[0].mat.uniforms.firstPerson.value=N,G=!1}for(let I=0;I<b.length;I++){const F=b[I];F.mesh.visible=F.shadow.visible=!1}},L.restore=()=>{if(!d)return;const I=new Map;for(const[F,V]of m){if(V.index.array)continue;const H=u(...V.userData.recipe);H.userData.lastSeen=V.userData.lastSeen,I.set(V,H),m.set(F,H)}for(const{mesh:F}of c)F.geometry=I.get(F.geometry)??F.geometry;for(const F of y)F&&(F.mesh.geometry=I.get(F.mesh.geometry)??F.mesh.geometry);for(const F of[...v.crowd,...v.dancers])if(F.actor){const{mesh:V}=F.actor;V.geometry=I.get(V.geometry)??V.geometry}},L}const Ws=`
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
`;function Ui(e){return e.minFilter=e.magFilter=Vo,e.generateMipmaps=!1,e.needsUpdate=!0,{value:e}}const Q3="./",J3="?b=882d8d59b30c";async function Do(e,t="auto"){const n=await fetch(Q3+e+J3,{priority:t});if(!n.ok)throw Error(e+" HTTP "+n.status);return n}function Va(e){if(e.version!==1||!Number.isInteger(e.size)||e.size<1||e.grid.length!==3||!e.grid.every(t=>Number.isInteger(t)&&t>0)||!(e.step>0))throw Error("Wrong GI format")}async function xa(e){const t=await(await Do(e+"bake.json")).json();Va(t);const[n,d,g]=await Promise.all(["lit","shed","sh"].map(async b=>new Uint8Array(await(await Do(e+b+".bin")).arrayBuffer())));return{meta:t,lit:n,off:d,volume:g}}async function ef(e,t){if(!globalThis.DecompressionStream)return xa(e);try{const d=(await Do("fast/"+t+".pack")).body.pipeThrough(new DecompressionStream("gzip")),g=new Uint8Array(await new Response(d).arrayBuffer()),b=g.indexOf(10);if(b<1||b>4096)throw Error("Missing bake header");const f=JSON.parse(new TextDecoder().decode(g.subarray(0,b)));Va(f);const i=b+1,a=f.size*f.size*4;if(g.length!==i+a*2+f.grid.reduce((h,r)=>h*r,24))throw Error("Invalid bake length");return{meta:f,lit:g.subarray(i,i+a),off:g.subarray(i+a,i+a*2),volume:g.subarray(i+a*2)}}catch(n){return console.warn("Retrying from original lightmaps.",n.message),xa(e)}}function Oi(e,t){const[n,d,g]=e.grid;if(t.length!==n*d*g*24)throw Error("Wrong probe count");const b=n*d*4,f=new Uint8Array(b),i=new Uint8Array(g*6),a=h=>h%6*g+Math.floor(h/6);for(let h=0;h<i.length;h++){if(i[h]||a(h)===h)continue;f.set(t.subarray(h*b,(h+1)*b));let r=h;for(;;){const m=a(r);if(i[r]=1,m===h)break;t.copyWithin(r*b,m*b,(m+1)*b),r=m}t.set(f,r*b)}return Ui(new kr(t,n,d*6,g))}function tf({meta:e,lit:t,off:n,volume:d}){const{size:g}=e;if(t.length!==g*g*4||n.length!==t.length)throw Error("Wrong lightmap size");const b=f=>Ui(new Co(f,g,g,ei,za));return{fcLightmapLit:b(t),fcLightmapShed:b(n),fcProbeVolume:Oi(e,d),fcProbeOrigin:{value:new fe(...e.origin)},fcProbeSize:{value:new fe(...e.grid)},fcProbeStep:{value:e.step}}}function nf(){let t=(d=>d.replace(/fc[A-Z]\w*/g,g=>"d"+g).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(Ws)+Ws.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const n={};for(const d of["","d"])for(const g of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])n[d+"fc"+g]={value:null};return{glsl:t,uniforms:n}}async function Hi(e=!1,t=()=>{}){const n=await Promise.all(["day","night"].map(async(b,f)=>{const i=f?"gi/night/":"gi/",a=await(e?xa(i):ef(i,b)),h=tf(a);return t(b),{path:i,meta:a.meta,uniforms:h}})),d={...n[0].uniforms,...Object.fromEntries(Object.entries(n[1].uniforms).map(([b,f])=>["d"+b,f]))};async function g(b){const f=n[b],i=f.meta;if(e||i.step<=.625)return;const a=await(await Do(f.path+"bake.json","low")).json();if(Va(a),a.step>=i.step||a.origin.join()!==i.origin.join()||a.grid.some((u,o)=>(u-1)*a.step!==(i.grid[o]-1)*i.step))return;const h=await(await Do(f.path+"sh.bin","low")).arrayBuffer(),r=Oi(a,new Uint8Array(h));return{prefix:b?"d":"",t:r.value,meta:a}}return{uniforms:d,meta:n[0].meta,refine:g}}function ya(e,t,n){const d=new ti(e,t,t,n);return d.wrapS=d.wrapT=Aa,d.magFilter=Vo,d.minFilter=ja,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,{value:d}}function of(e,t,n,d,g,b,f,i){const a=d-1,h=d*4,r=g*d/(510*b);let m=f*h;for(let u=f;u<i;u++){const o=u*h,k=(u-1&a)*h,w=(u+1&a)*h;for(let l=0;l<d;l++){const s=l*4+1,c=o+s,v=e[c];t[m++]=2*e[c-1]-v,t[m++]=2*e[c+1]-v,t[m++]=v;const p=(e[o+(l-1&a)*4+1]-e[o+(l+1&a)*4+1])*r,x=(e[k+s]-e[w+s])*r,y=127.5/Math.sqrt(1+p*p+x*x);n[m]=128+p*y,t[m++]=Math.trunc(128+x*y)}}}async function Gi(e){if(typeof createImageBitmap!="function")return e;const t=await fetch(e);if(!t.ok)throw Error("Unable to load "+e);return t.blob()}async function _i(e){if(typeof e!="string")return createImageBitmap(e);const t=new Image;return t.src=e,await t.decode(),t}function Wi(e){e.close?e.close():e.removeAttribute("src")}async function wa(e=()=>{}){const t=document.createElement("canvas");try{const g=["alb","nrm","arh"],b=await Promise.all(g.map(h=>Gi("./fast/"+h+".webp"))),f=new Uint8Array(13*512*512*4),i=new Uint8Array(f.length);t.width=t.height=512;const a=t.getContext("2d",{willReadFrequently:!0});for(const[h,r]of g.entries()){const m=await _i(b[h]);try{if(m.width!==2048||m.height!==2048)throw Error("Material sheet size");for(let u=0;u<13;u++){a.drawImage(m,u%4*512,(u>>2)*512,512,512,0,0,512,512);const o=a.getImageData(0,0,512,512).data,k=u*512*512*4;if(h===1)for(let w=0;w<o.length;w+=4)f[k+w+3]=o[w],i[k+w+3]=o[w+1];else af(h===0?f:i,o,k)}}finally{Wi(m)}e(r)}return{albedo:ya(f,512,13),packedMap:ya(i,512,13)}}catch(n){console.warn("Retrying with separate materials.",n.message);const d=await Ca(512);for(const g of["alb","nrm","arh"])e(g);return d}finally{t.width=t.height=0}}function af(e,t,n){for(let d=0;d<t.length;d+=4)e[n+d]=t[d],e[n+d+1]=t[d+1],e[n+d+2]=t[d+2]}const $s=e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength);async function Ca(e,t,n){const d=await(await fetch("./textures/sets.json")).json(),g=!!(t&&(n!=null&&n.copyTextureToTexture)),b=document.createElement("canvas");b.width=b.height=e;const f=b.getContext("2d",{willReadFrequently:!0});async function i(w){const l=await _i(await Gi(w));try{if(e===2048&&(l.width!==e||l.height!==e))throw Error("Invalid Ultra resolution: "+w);return f.drawImage(l,0,0,e,e),f.getImageData(0,0,e,e).data}finally{Wi(l)}}const a=g?new Co(null,e,e):null,h=new fe,r=d.length,m=e*e*4,u=()=>ya(g?null:new Uint8Array(m*r),e,r),o={packedMap:u(),albedo:u()};async function k(w,l,s){if(!g){w.image.data.set(l,s*m);return}await t(),a.image.data=$s(l),w.generateMipmaps=s===r-1,n.copyTextureToTexture(a,w,null,h.set(0,0,s)),a.image.data=null}try{if(g)for(const{value:s}of Object.values(o))s.source.dataReady=!1,await t(s);const w=e===2048,l=w?new Uint8ClampedArray(m):null;for(const[s,[c,,,v,p]]of d.entries()){const x=(w?"./hi/":"./textures/")+c+"-",y=w?["alb","relief"]:["alb","arh","nrm"],M=await Promise.allSettled(y.map(L=>i(x+L+".webp"))),z=M.find(L=>L.status==="rejected");if(z)throw z.reason;const S=$s(M[0].value),R=M[1].value;if(w){let L=performance.now();for(let P=0;P<e;P+=128)of(R,l,S,e,v,p,P,P+128),g&&performance.now()-L>5&&(await t(),L=performance.now())}else{const L=M[2].value;for(let P=0;P<m;P+=4)S[P+3]=L[P],R[P+3]=L[P+1]}await k(o.packedMap.value,w?l:R,s),await k(o.albedo.value,S,s)}if(t&&!g)for(const{value:s}of Object.values(o))await t(s);return o}catch(w){for(const{value:l}of Object.values(o))l.dispose();throw w}finally{a&&(a.image.data=null,a.dispose()),b.width=b.height=0}}const s1=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,Xs=`const float INV_PI=.318309886;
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
`,Ys=`in vec4 tint,params;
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
`,Zs=`in vec4 pigments,props; in vec3 wp,wn;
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
`,sf=`// One short secondary ray per visible point, using the main camera depth.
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
`,rf=`in vec2 vUv;out vec4 color;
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
`,cf=`// Powered glass, its spill and the image in standing water share one drive.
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
`,lf=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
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
`,ff=`in vec2 vUv;out vec4 color;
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
  float strong=smoothstep(.30,.92,(g.x+g.y+span)/(.032+dot(x+ring,lum)));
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
 col+=(rand(gl_FragCoord.xy+fract(t)*263.)-.5)*.016*edge;
 col*=1.-0.56*edge*smoothstep(1.1,1.67,pow(abs(p.x),13.)+pow(abs(p.y),13.));
 color=vec4(col/mix(1.,1.52,hdr),1.);
}
`,he=e=>({value:e}),Xt=(...e)=>new fe(...e),Qn=(e=1,t=1,n=!1,d=!1)=>new k1(e,t,{depthBuffer:n,depthTexture:n?new Ma(e,t,ia):null,type:Sr,generateMipmaps:d,minFilter:d?ja:Vo}),pf="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Yt=(e,t,n=pf,d={})=>new wt({glslVersion:Un,vertexShader:n,fragmentShader:t,uniforms:e,depthWrite:!1,depthTest:!1,...d});function uf(e,t){return Promise.all([Hi(e.capture,t),e.capture?Ca([512,1024,2048][e.tier]):wa(t)]).catch(n=>({error:n}))}async function wf(e,t,n,d=uf(n),g=()=>{},b=async()=>{}){v2();const f=new jr({canvas:e,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!f.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const i=new is(64,1,.039,155),a=new Po,h=new Po,r=new sa(-1,1,1,-1,0,1),m=new sa(-22.7,22.7,17.025,-17.025,.1,83),u={format:Pr,type:zr};function o(){if(n.capture)return!1;const le=f.getContext(),ve=new k1(4,4,{...u,depthBuffer:!1});try{return f.setRenderTarget(ve),le.checkFramebufferStatus(le.FRAMEBUFFER)===le.FRAMEBUFFER_COMPLETE}finally{f.setRenderTarget(null),ve.dispose()}}const k=o();function w(le,ve){const de=Qn(1,1,le,ve);return k&&Object.assign(de.texture,u),de}const l=w(!0,!0),s=new $e;let c=0;const v=w(!0,!1),p=w(!0,!0),x=new k1(1,1,{format:ni,type:za,depthTexture:new Ma(1,1,ia)}),y=Qn(),M=w(!1,!0),z=Qn(64,64,!1,!0);let S=Qn(),R=Qn(),L=new $e,P=!0,T=0,N=!0;const G=nf(),C={albedo:he(null),packedMap:he(null)};let I=Xt(...er).normalize(),F=new $e,V=new $e,H=new $e;const W=new Float32Array(16),A={fair:he(Xt()),figureScale:he(1),exportBus:he(1),contacts:he(W),roadLight:he(null),feed:he(new no(1,1)),cupSwing:he(0),...G.uniforms,...C,rain:he(0),shower:he(0),rotor:he(0),deskSpin:he(0),deskTaps:he(new Float32Array(12)),night:he(0),supply:he(1),time:he(0),shed:he(0),heat:he(0),wet:he(.78),flicker:he(1),quality:he(n.tier),lamp:he(0),fog:he(1),eye:he(i.position),front:he(Xt()),sun:he(I),sunlight:he(Xt(10.6,7.27,4.02)),shadow:he(x.depthTexture),lightMatrix:he(F),lampBounds:he(null),practical:he([]),power:he([]),lights:he(0),splash:he(0),cloud:he(0),mirrorEye:he(Xt()),bankEye:he(Xt()),mirrorY:he(.009),lensEye:he(new Qt),mirror:he(null),reflectOn:he(0),reflectedView:he(H),bankMap:he(null),bankView:he(s),bankOn:he(0),worldClip:he(new $e),contactWeight:he(0),clipInv:he(V),size:he(new no),zBuffer:he(v.depthTexture),src:he(v.texture),vol:he(y.texture),meter:he(null),bloom:he(M.texture),ev:he(0),previous:he(L),t:he(0),speed:he(0),shutterMix:he(0),focus:he(6),edge:he(1),roll:he(0),hdr:he(0),flare:he(0),sunUV:he(new no)},B=L2();let X=null,_=null;Object.assign(A,{pathWeight:he(0),lightField:he(null),rayRows:he(B.data)});const Y=z2(A);function K(){return X??(X=j2().then(le=>{le&&(_=le.keys,A.lightField.value=V0(le.texture))}))}const j=G2(f.capabilities.maxFragmentUniforms),U=s1+mc+`
`+(j?"#define NEON_STRIPS "+j+`
`:"")+cf+`
`,$=f.capabilities.maxFragmentUniforms>=288,Q=W2+`
`+($?`#define TWO_LEVELS
`:"")+U+G.glsl+`
`+F2+`
`;Object.assign(A,{signCount:he(0),signCenter:he(null),signPanel:he(null),signPower:he(null)}),A.inspection=he(Array.from({length:5},()=>new fe));const ne=Yt(A,Q+Xs+w1+P1+Zs,Ys,{depthWrite:!0,depthTest:!0,side:D0}),D=Yt(A,`#define SHARD
`+Q+Xs+w1+P1+Zs,Ys,{transparent:!0,side:D0,depthTest:!0,forceSinglePass:!0}),q=new Ve(new qt(128,32,16),Yt(A,s1+I2,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Ar,depthTest:!0}));q.renderOrder=4,a.add(q);let O=194;const E=()=>(O=Math.imul(1664525,O)+1013904223>>>0)/4294967296,ee=new kt,ce=[];for(let le=0;le<5900;le++)ce.push(E()*21-7.8,E()*8,E()*29-14.5);ee.setAttribute("position",new Je(ce,3));const te=new ai(ee,Yt(A,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",s1.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:Fo}));a.add(te);const J=Yt({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:D0,colorWrite:!1}),Z=Yt(A,Q+sf+`
`+rf),ae=new Ve(new un(2,2),Z);ae.frustumCulled=!1,h.add(ae);function se(le,ve){ae.material=le,f.setRenderTarget(ve),f.render(h,r)}const ie=Yt({src:A.src},lf),oe=Yt({src:A.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),me=Yt({avg:he(z.texture),old:he(null),dt:he(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),ge=Qn(1,1,!1,!0);A.softScene=he(null);const be=Yt(A,zs+`
  in vec2 vUv;uniform sampler2D src,zBuffer;uniform vec4 lensEye;
  uniform mat4 clipInv;out vec4 color;
  void main(){
   color=isolateFar(src,zBuffer,vUv,vec2(clipInv[3].w-clipInv[2].w,2.*clipInv[2].w),lensEye);
  }`),Le=Yt(A,s1+zs+ff),Me=new is,qe=new rs(Xt(0,1,0),-.009),Ee=A.size.value,Ye=new Po;for(const le of[ne,D,Z,ie,oe,me,J])Ye.add(new Ve(ae.geometry,le));const Ze=new Po;Ze.add(new Ve(ae.geometry,Le)),f.setRenderTarget(v);const Fe=f.compileAsync(Ye,r);f.setRenderTarget(null);const gt=f.compileAsync(Ze,r),Ce=typeof t=="function"?await t():t,lt=O2(Ce.events);A.roadLight.value=lt.data;const l0=R2(a,A),io=uc(a,A,Ce.events),f0=Mc(Ce),p0=_2(Ce.labels,j);A.signCenter.value=p0.centers,A.signPanel.value=p0.panels,A.signPower.value=p0.watts,A.practical.value=f0.positions,A.power.value=f0.power;const vn=new Co(f0.cells,128,128,Mr,ia);vn.needsUpdate=!0,A.lightTiles=he(vn);let Uo=f0.revision;A.lampBounds.value=f0.bounds,A.lights.value=Ce.lights.length;const w0=Zc(a,ne),Oo=Jc(a,ne),Ho=al(a,ne),gn=k2(a,ne),k0=el(a,ne);function bn(le){for(const ve of[le.index,...Object.values(le.attributes)])ve==null||ve.onUpload(function(){this.array=null})}function V0(le){var ve;return!n.capture&&((ve=le==null?void 0:le.image)!=null&&ve.data)&&(le.onUpdate=de=>{de.image.data=null}),le}const xn=[];for(let[le,ve]of Ce.draws??J0(Ce)){Ce.draws&&bn(ve);let de=new Ve(ve,le==="glass"?D:ne);de.name=le,de.frustumCulled=!!Ce.draws,de.renderOrder=le==="glass"?2:le==="out"?1:0,a.add(de),xn.push(de)}const tn=[["H-3 · Lantern gallery",ac,29],["H-3 · Cantilever",ic,32],["H-3 · Compute loft",tc,29],["Hẻm 12 · Shop fittings",dc,16],["05 · Rack hardware",wc,10],["Hẻm OS · Desktop",hc,8]].map(([le,ve,de])=>{const ke=ve();Ce.draws&&bn(ke);const Se=new Ve(ke,ne);return Se.name=le,Se.matrixAutoUpdate=!1,a.add(Se),{mesh:Se,build:ve,range:de}});Ce.parts.length=0,g("mesh"),await b();const I1=Ic(Tr,a,!1,A.time,A.sun,A.sunlight),ro=Gc(a,A,Yt,E,U);let Tt,u0=null;const Gn=new Rt;async function F1(le){let ve=performance.now();u0=new Rt,a.add(u0),u0.add(Gn),Tt=Lc(le,n);for(let[de,ke,Se,je,_e=0,pt=0,$t=0]of Ce.labels){performance.now()-ve>25&&(await b(),ve=performance.now());const O0=yi(de)?-1:de.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(de)?2.2:0,zn=/^(?:club-screen|run-\d|fab-(laser|mill|print|repair|matter)|owner-screen-|house-screen-|works-screen-|wing-screen|dock-screen-|wreck-screen-)/.test(de),dt=Yt({...A,screen:he(zn),luminous:he(de.startsWith("metro-")?1.8:de.startsWith("river-shop")?.48:O0),print:he(null)},Q+vc+`uniform bool screen;uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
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
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let ut=new Ve(new un(Se,je),dt);ut.position.set(...ke),ut.rotation.set($t,_e,pt),ut.renderOrder=1,(ke[1]+je*.5<7?Gn:u0).add(ut),Tt.bind(ut,de,ke[1]>3.2)}g("print"),await _n()}let yn;function _n(){return yn??(yn=Go())}async function Go(){const le=await d;if(d=null,le.error)throw le.error;const[ve,de]=le;co(ve,de),n.capture&&n.tier>0&&await K(),await Ne,g("gpu"),await b()}function co(le,ve){for(const[de,ke]of Object.entries({...le.uniforms,...ve}))A[de].value=V0(ke.value);G.refine=le.refine,G.meta=le.meta}let d0=0,M0=n.capture?n.tier:0,z0=!1,wn=0,Gt=!1;const _t=new Set;function lo(le){if(n.capture||!G.refine||_t.has(le))return;_t.add(le);const ve=He;G.refine(le).then(de=>{if(!de||ve!==He)return;const{prefix:ke,t:Se,meta:je}=de,_e=A[ke+"fcProbeVolume"];_e.value.dispose(),_e.value=V0(Se),A[ke+"fcProbeSize"].value.set(...je.grid),A[ke+"fcProbeStep"].value=je.step}).catch(de=>{console.warn("Using compact lighting.",de.message)})}function q1(){n.capture||!n.body||(n.tier&&lo(n.night>=.5?1:0),M0!==n.tier&&!Gt&&P0(n.tier).catch(le=>{le.name!=="AbortError"&&(console.warn("Keeping current materials.",le.message),n.tier=M0,U0())}))}async function P0(le,ve=!1){const de=++d0;Gt=!0;try{await _o(le,de,He,ve)}finally{de===d0&&(Gt=!1)}}async function _o(le,ve,de,ke){if(o0)throw Error("Restoring graphics");if(le===M0){!ke&&n.tier!==le&&(n.tier=le,U0());return}const Se=()=>{if(de!==He||ve!==d0)throw new DOMException("Detail selection changed","AbortError")},je=async pt=>{Se(),pt&&f.initTexture(V0(pt)),await b(),Se()},_e=le===0?await wa():await Ca([512,1024,2048][le],je,f);if(de!==He||ve!==d0){Object.values(_e).forEach(pt=>pt.value.dispose());return}for(const pt of Object.keys(_e))A[pt].value.dispose(),A[pt].value=V0(_e[pt].value);M0=le,!ke&&n.tier!==le&&(n.tier=le,U0())}const fo=kc(),t0=r2();let C0=1,E0=!1,kn=null;function U0(le=!1){le!==!0&&(fo.reset(),C0=1);const ve=Math.max(1,e.clientWidth),de=Math.max(1,e.clientHeight),[ke,Se]=a2(ve,de,devicePixelRatio,n.tier,C0,n.capture,n.adaptive);Ee.set(ke,Se),i.aspect=ve/de,i.fov=Q0.radToDeg(2*Math.atan(1.196/Math.max(1.12,i.aspect))),i.updateProjectionMatrix(),(e.width!==ke||e.height!==Se)&&f.setSize(ke,Se,!1),v.setSize(ke,Se);const je=n.adaptive&&!n.capture?C0:1;A.figureScale.value=je;const _e=[.33,.485,je<.8?.51:je<1?.62:.705][n.tier],pt=n.capture?_e:[.32,.43,.54][n.tier];p.setSize(Math.ceil(ke*_e),Math.ceil(Se*_e)),y.setSize(Math.ceil(ke*pt),Math.ceil(Se*pt)),M.setSize(Math.ceil(ke/3),Math.ceil(Se/3));const $t=Oc(ke,Se,n.tier);l.setSize(Math.max(1,Math.floor(ke*$t)),Math.max(1,Math.floor(Se*$t))),A.bankMap.value=null,A.bankOn.value=0;const O0=n.capture?4096:[2048,3072,4096][n.tier];x.setSize(O0,O0*.75),le?A.reflectOn.value=0:(N=!0,P=!0)}const Wo=Pl(a,ne);Kc(a,A);const nn=K3(a,A,Q,!!Ce.draws&&!n.capture,Ce.occluders),Mn=a.getObjectByName("Shift workers"),$o=ul(Mn,ne),po=Z2(a,ne,A),Xo=J2(a,A),Yo=U2(Mn,ne);function ue(){gn.beforeDepth(),Mn.visible=ro.group.visible=!1;const le=kn?Xt(kn.x,6,ui-18):E0?Xt(-45,6,36):Xt(7,4,0);m.position.copy(le).addScaledVector(I,40),m.lookAt(le),m.updateMatrixWorld(),F.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),io.visible=te.visible=q.visible=!1,u0&&(u0.visible=!1),l0.visible=!1;for(const{mesh:ve}of tn)ve.visible=!0;a.overrideMaterial=J,xn.forEach(ve=>{ve.visible=ve.name!=="glass",ve.geometry.setDrawRange(0,1/0)}),f.setRenderTarget(x),f.render(a,m),a.overrideMaterial=null,xn.forEach(ve=>ve.visible=!0),io.visible=te.visible=q.visible=!0,u0&&(u0.visible=!0),N=!1,ro.group.visible=!0}const ye=new cs,Ue=new cs,Wt=A.worldClip.value,zt=Xt(),ft=Ce.draws?tr(Ce.occluders):null;function bt(le,ve,de=H,ke=A.mirrorY.value,Se=p.height){var O0,zn;const je=ve?Ue.setFromProjectionMatrix(de):ye;l0.visible=l0.geometry.boundingBox.distanceToPoint(i.position)<9,ft==null||ft.prepare(le.position,je,ve?ke:null),Tt==null||Tt.face(le,ve?Se:v.height,ft);for(const{mesh:dt,range:ut}of tn){const H0=dt.geometry.boundingBox;dt.visible=je.intersectsBox(H0)&&H0.distanceToPoint(i.position)<ut*(n.tier===0?.65:1)}const _e=i.position,pt=_e.x<-8.3||_e.z<-19.5||_e.z>22||_e.x>31;io.visible=ke<0||_e.x<92&&(pt||_e.y>4.52),Gn.visible=le.position.y<15||A.front.value.y<-.54||!((zn=(O0=n.body)==null?void 0:O0.bike)!=null&&zn.sky);const $t=Math.max(720,v.height/C0)*.5*le.projectionMatrix.elements[5];for(const dt of xn){const ut=dt.geometry.boundingBox;if(dt.visible=!(ve&&(dt.name==="glass"||dt.name==="detail"&&ke>=0))&&!(dt.name==="detail"&&ut&&le.position.y>16&&ut.max.y<5)&&(!Ce.draws||!ut||(ut.max.x>-30||le.position.x<-17||ut.min.z<26||le.position.y>7)&&je.intersectsBox(ut)),dt.visible&&ut&&(ft!=null&&ft.hides(ut))&&(dt.visible=!1),dt.visible&&dt.geometry.userData.ends){const H0=or(dt.geometry.userData.ends,ut.distanceToPoint(le.position),$t);dt.geometry.setDrawRange(0,H0),H0||(dt.visible=!1)}}}const n0=Xt(),Lt=Xt(),on=new rs,Xe=new Qt,Ge=new Qt;function Ke(le,ve,de){(ve===l?A.bankEye:A.mirrorEye).value.copy(i.position),qe.constant=-le,Me.copy(i),Me.position.y=-2*qe.constant-i.position.y,i.getWorldDirection(n0),n0.y*=-1,Me.up.set(0,1,0).applyQuaternion(i.quaternion),Me.up.y*=-1,Me.lookAt(Lt.copy(Me.position).add(n0)),Me.updateMatrixWorld();const Se=on.copy(qe).applyMatrix4(Me.matrixWorldInverse);Xe.set(Se.normal.x,Se.normal.y,Se.normal.z,Se.constant);const je=Me.projectionMatrix.elements;Ge.set((Math.sign(Xe.x)+je[8])/je[0],(Math.sign(Xe.y)+je[9])/je[5],-1,(1+je[10])/je[14]),Xe.multiplyScalar(2/Xe.dot(Ge)),je[2]=Xe.x,je[6]=Xe.y,je[10]=Xe.z+1,je[14]=Xe.w,Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),de.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),A.eye.value=Me.position,Me.getWorldDirection(A.front.value),bt(Me,!0,de,le,ve.height),f.setRenderTarget(ve),f.render(a,Me)}let He=0,o0=!1;Ce.draws&&(e.addEventListener("webglcontextlost",le=>{le.preventDefault(),He++,o0=!0,d0++,Gt=!1,clearTimeout(wn)}),e.addEventListener("webglcontextrestored",async()=>{const le=He;try{const[ve,de,ke]=await Promise.all([nr(b,203909,!0),Hi(!1),wa()]);if(le!==He)return;ve.draws.forEach(([,Se],je)=>{bn(Se),xn[je].geometry=Se});for(const Se of tn){const je=Se.build();bn(je),Se.mesh.geometry=je}nn.restore(),Y.release(),A.lightField.value=null,_=X=null,Ce.draws=ve.draws,co(de,ke),M0=d0=0,_t.clear(),P=N=!0,o0=!1}catch(ve){if(le!==He)return;console.error("Graphics recovery failed",ve);const de=document.getElementById("fail");de&&(de.hidden=!1,de.textContent="Graphics unavailable. Reload to reconnect.")}}));function xt(){if(!o0){z0=!0,d0++,Gt=!1,clearTimeout(wn),M0>0&&(wn=setTimeout(()=>{z0&&!o0&&P0(0,!0).catch(le=>{le.name!=="AbortError"&&console.warn("Could not park materials.",le.message)})},3e3)),Y.release(),c=0,A.bankMap.value=null,A.bankOn.value=0,A.mirror.value=null,A.reflectOn.value=0,Tt==null||Tt.trim(!0);for(const le of[v,p,l,x,y,M,z,S,R,ge])le.dispose();P=N=!0}}function a0(le,ve,de){var _a,Wa,$a,Xa,Ya,Za,Ka,Qa,Ja,es,ts,ns,os,as;if(o0)return;z0&&(z0=!1,clearTimeout(wn),d0++,Gt=!1),T>=3&&q1();const ke=fo.step(n.pacingDt??ve,!n.capture&&!!n.adaptive);ke!==C0&&(C0=ke,U0(!0));const Se=i.position.z>180&&!n.metro?di(i.position):null;Se!==kn&&(kn=Se,N=!0);const je=i.position.x<(E0?-22:-24)&&i.position.z>23&&i.position.z<180;je!==E0&&(E0=je,N=!0);const _e=A.feed.value,pt=P?1:1-Math.exp(-ve*9);A.exportBus.value+=((((_a=de.served)==null?void 0:_a.D)===!1?0:1)-A.exportBus.value)*pt,_e.x+=((((Wa=de.served)==null?void 0:Wa.B)===!1?.035:1)-_e.x)*pt,_e.y+=(((($a=de.served)==null?void 0:$a.C)===!1?.025:1)-_e.y)*pt,f0.update(i.position,de,ve,P,n.night??0),f0.revision!==Uo&&(vn.needsUpdate=!0,Uo=f0.revision);const $t=n.rays!==!1&&n.tier>0;$t?(X||K(),_&&Y.update(f,B.update(f0,(Xa=n.body)==null?void 0:Xa.doors,_))):Y.release();const O0=$t&&_;A.pathWeight.value=O0?P||n.capture?1:Math.min(1,A.pathWeight.value+ve*3.6):0,A.contactWeight.value=n.contact===!1?0:A.pathWeight.value,lt.update((Ya=n.body)==null?void 0:Ya.bike),A.signCount.value=u0?p0.update(i.position,n.tier):0,Wo(i.position),i.updateMatrixWorld(),i.getWorldDirection(A.front.value),V.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),P&&L.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),A.night.value=n.night??0,A.supply.value=n.supply??1,Tt==null||Tt.begin(T,le,{state:de,copies:n.copies,licensed:n.licensed,posted:n.posted,bookings:n.bookings,cargo:n.cargo,lease:n.lease,exportMW:n.exportMW,arrayMW:n.arrayMW,punk:n.punk,net:n.net,rack:A.supply.value,night:A.night.value,fab:n.fab||{},supply:A.supply.value},f,i),A.cloud.value=n.cloud||0,A.rain.value=n.rain||0,A.shower.value=+!!n.shower,ro.update(),A.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-A.night.value)*(1-.83*(n.cloud||0))),A.rotor.value=t0.step(A.supply.value,ve),A.shutterMix.value=P?0:s2(ve),A.time.value=A.t.value=le,A.heat.value=Math.max(0,(de.temp-90)/60),A.shed.value+=((n.dark??de.dark)-A.shed.value)*(P?1:1-Math.exp(-ve*2.4)),A.flicker.value=.981+.017*Math.sin(47*le)-.25*Math.pow(.5+.5*Math.sin(16.32*le),23)*A.shed.value;const zn=n.lamp?1:n.reading||0;A.lamp.value=i.userData.monitor?0:P?zn:A.lamp.value+(zn-A.lamp.value)*(1-Math.exp(-ve*10)),A.contacts.value=((Ka=(Za=n.body)==null?void 0:Za.ripples)==null?void 0:Ka.data)??W,A.wet.value=n.film??Math.min(1,n.wet*(1-.985*(n.summer||0))+A.rain.value),A.ev.value=n.ev+(i.userData.monitorEV||0)+.17*(n.summer||0),A.fog.value=n.fog+.71*A.rain.value,A.quality.value=n.tier,A.speed.value=n.motion??.5,A.focus.value=n.focus||6,A.edge.value=n.lens?1:0,A.splash.value=Math.max(0,1-Math.abs(le%23-8)*.5);const dt=n.sunset||0;Math.abs(I.y-(.41-dt*.115)/Math.hypot(.84,.41-dt*.115,.32))>.0018&&(I.set(-.84,.41-dt*.115,-.32).normalize(),N=!0),Oo(le),Ho(le,n),k0(n.metro,i.position),w0((Qa=n.body)==null?void 0:Qa.doors)&&(N=!0),I1(i),po.visible=!1,N&&ue(),Mn.visible=!0;const ut=i.position,H0=ut.x>-18&&ut.x<19&&Math.abs(ut.z)<20&&ut.y<11,Ea=H0&&n.friday;A.fair.value.set(Ea?1-.62*A.shed.value:0,n.fairBeat??le*128/60,n.reducedMotion?1:0),po.refresh(Ea),Xo(H0),gn(le,ve,n,i.position),ye.setFromProjectionMatrix(Wt.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),$o(n.body,le,i,ye.planes);const uo=Bc(i,ye),ho=uo??.009;A.mirrorY.value!==ho&&(A.mirrorY.value=ho,A.bankMap.value=null,A.reflectOn.value=0);const Ua=i2(i)&&A.wet.value>.015&&i.position.y>ho&&i.position.y<5.6&&!(i.position.z>15&&i.position.y>3.2),Oa=n.reflect&&(uo!==null||Ua),$i=uo===null?zi(n.tier):n.tier===0&&!n.capture?2:1,R1=$&&n.reflect&&Ua&&i.position.y>.009&&A.wet.value>.12&&Uc(ye,uo)&&!(n.capture&&n.bank===!1);R1||(A.bankMap.value=null,c>0&&(c=n.reflect?c-1:0,c||l.dispose()));const Zo=R1&&(P||!A.bankMap.value||T%[6,3,2][n.tier]===0),Ha=Oa&&(P||!A.reflectOn.value||Zo||T%$i===0);nn(n.body??null,!!n.third||!!i.userData.monitor,le,A.night.value,n.capture?null:ye.planes,Ha?ho:null),Yo((Ja=n.body)==null?void 0:Ja.daily);const Ga=zt.copy(i.position).addScaledVector(I,50).project(i);if(A.sunUV.value.set(.5+.5*Ga.x,.5+.5*Ga.y),A.flare.value=i.position.x<7.8&&A.front.value.dot(I)>.48?.087*A.sunlight.value.x/10.6:0,!n.reflect&&A.mirror.value&&(A.mirror.value=null,A.reflectOn.value=0,p.dispose()),Ha){nn.beforeMirror(i.position,((es=n.body)==null?void 0:es.talking)>0?n.body.talking:null,uo===null);const Qi=A.bankMap.value;A.mirror.value=A.bankMap.value=null,A.reflectOn.value=0,te.visible=!1;try{Ke(ho,p,H),Zo&&Ke(.009,l,s)}finally{A.eye.value=i.position,i.getWorldDirection(A.front.value),te.visible=!0,nn.afterMirror()}A.mirror.value=p.texture,A.bankMap.value=Zo?l.texture:Qi,Zo&&(c=90),A.reflectOn.value=1}else Oa||(A.reflectOn.value=0);A.bankOn.value=+R1;const Xi=n.portrait!==!1&&(!!n.body||!!n.portrait)&&!((ts=n.body)!=null&&ts.bike)&&!((ns=n.body)!=null&&ns.daily)&&!i.userData.monitor,Yi=n.capture&&n.portraitActor&&!n.body?{talking:n.portraitActor}:n.body,Zi=nn.eyeFocus(i,Yi,ve,P,Xi),Ko=n.portrait!==!1&&!i.userData.monitor&&((as=(os=n.body)==null?void 0:os.daily)==null?void 0:as.lensInfo)||Zi,Ki=n.capture&&!n.body&&n.fStop?Math.max(1,n.fStop):1.45;A.lensEye.value.set(Ko.metres,Ko.halfSpan,Wc(i.projectionMatrix.elements[5],Ko.metres,Ki)*v.height*Ko.strength,Math.min(15,v.height*.018)),bt(i,!1),f.setRenderTarget(v),f.render(a,i),se(Z,y),se(ie,M),se(oe,z),me.uniforms.old.value=S.texture,me.uniforms.dt.value=P?12:ve,se(me,R),A.meter.value=R.texture,[R,S]=[S,R],A.lensEye.value.z>.01?(ge.setSize(Math.ceil(v.width/2),Math.ceil(v.height/2)),A.softScene.value=null,se(be,ge),A.softScene.value=ge.texture):A.softScene.value=null,se(Le,null),Tt==null||Tt.trim(),L.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),P=!1,T++}U0(),f.setRenderTarget(v);const et=f.compileAsync(a,i);f.setRenderTarget(null);const Ne=Promise.all([et,Fe,gt]);return n.capture&&await _n(),await b(),{cam:i,renderer:f,render:a0,resize:U0,quality:P0,park:xt,get gi(){return G.meta},addDecals:F1,uniforms:A,resetMeter(){P=!0},triangles:xn.reduce((le,ve)=>le+ve.geometry.index.count/3,0)+tn.reduce((le,{mesh:ve})=>le+ve.geometry.attributes.position.count/3,0)}}export{wf as engine,uf as preload};
