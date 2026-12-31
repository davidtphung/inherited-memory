import{b as t0,m as Bo,r as Qn,a as Ei,c as es,S as Oi,w as Hi,g as Gi,p as _i}from"./build-CEXyMaLq.js";import{t as Ws,i as b1,b as mo,l as ts,q as x1,a as Wi,p as Xi,c as $i,f as Xs,s as $s,d as Yi,e as Zi}from"./club-D0ot18W7.js";import{t as Ce,r as qt,s as rt,cC as ba,g as no,bD as wt,d0 as v0,V as fe,q as At,cL as e0,d5 as Ln,bK as na,cy as ao,cx as vn,cp as Ft,n as xa,as as Ki,af as Qi,a7 as Vo,b as y1,U as ya,aH as Ji,cX as Po,bk as er,bP as C0,cm as Co,i as Ys,aC as tr,bx as Zs,aF as Ks,aa as nr,ca as g0,d9 as U0,d1 as Bt,cl as tt,aw as h0,C as it,ce as Jn,d7 as d0,cU as Wt,a as fn,ct as Vt,M as Ge,ak as Qs,cA as m0,cd as j1,ao as yt,D as In,S as wa,bt as Fo,cH as ka,cP as Js,cr as or,cZ as ar,cY as F1,cO as sr,cz as T1,bF as _t,cf as ir,bL as rr,cs as ei,cu as cr,a5 as Ma,cM as ti,L as za,d4 as ni,cn as lr,b$ as fr,P as ns,m as oa,aj as os,aJ as pr,F as as,ay as ur,aE as dr,H as hr,B as mr}from"./geometry-BZTEUwC5.js";import{W as vr,T as gr}from"./webgl-D_avGAQ3.js";import{p as I0,t as aa,c as q1,a as br,g as w1,s as xr,k as oi,h as $n,l as yr,b as wr,i as ss,f as kr,d as Pa,e as D0,r as ai,m as si,j as ii,n as r1,o as Mr,q as zr,u as k1,v as Pr,w as Sr,x as Io,y as Ar,z as is,A as jr,B as Tr,C as Ir,D as Dt,E as Ct,F as Lr,G as Fr,H as ri,I as qr,J as V0,K as rs,L as ci,M as Rr,N as Nr,O as Dr,P as at,Q as Br,R as Vr,S as Cr,T as Ur,U as Er,V as Or,W as Hr,X as cs,Y as Gr,Z as _r,_ as Wr,$ as Xr}from"./index-YOn2SFsc.js";import{b as c1,d as $r,l as ls,o as Yr,g as fs,r as ps,a as Zr,s as z0}from"./runoff-DVp3PmXo.js";import{s as E0,p as Kr,m as Qr,d as Jr,a as e2,t as t2,b as n2}from"./supper-BrtHe5FC.js";function o2(){const e=[],n=(u,s)=>e.push({g:u,mat:s,o:{},gain:1}),t=[],d=[];for(let u=0;u<19;u++){const s=t.length/3;for(let y=0;y<=7;y++)for(let x=0;x<=4;x++){const r=y/7,a=x/4,c=.185+r*(b1.r-.185),p=2*Math.PI*u/19+.45*r-.19*r*r+(.279-.062*r)*a,h=(a-.5)*(.123+.024*r)-.036*Math.sin(a*Math.PI)+.036*r*r;if(t.push(h,c*Math.cos(p),c*Math.sin(p)),x===4||y===7)continue;const w=s+y*5+x,k=w+4+1;d.push(w,w+1,k,k,w+1,k+1)}}const i=new qt;i.setAttribute("position",new rt(t,3)),i.setIndex(d),i.computeVertexNormals(),n(i,[11,"a0b8ba",.56]);const o=(u,s,y,x)=>n(new Ln(s,y,5,36).rotateY(Math.PI/2).translate(u,0,0),x),m=new ba([[.001,-.262],[.049,-.257],[.119,-.221],[.185,-.132],[.219,-.034],[.22,.101]].map(([u,s])=>new no(u,s)),30);n(m.rotateZ(-Math.PI/2),[12,"274859",.34]),o(-.145,.181,.01,[12,"e6b645",.31]),o(.077,b1.r,.022,[11,"aeb0a9",.72]);for(const u of[0,.42,.84])n(new wt(.061,.012,.026).rotateZ(.46).translate(-.091,.199,0).rotateX(u),[12,"f7e2b1",.23]);const l=t0({parts:e})[0][1],g=l.attributes.params;for(let u=0;u<g.count;u++)g.setXY(u,-3,-2.364);return l.computeBoundingSphere(),l}function a2(){const e=[],n=[],t=[];for(const[f,i]of Ws.entries())for(let o=0;o<22;o++){const m=e.length/3;for(let l=0;l<4;l++)e.push(26.455,12.045,i),n.push(l%2*2-1,(l>>1)*2-1,(o+.67*f)/22,Math.cos(o*5.13+f));t.push(m,m+1,m+2,m+1,m+3,m+2)}const d=new qt;d.setAttribute("position",new rt(e,3)),d.setAttribute("seed",new rt(n,4)),d.setIndex(t),d.boundingSphere=new v0(new fe(27,15,-29),7);const v=new At({uniforms:{clock:{value:0},density:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),b=new Ce(d,v);return b.name="Mưa Nắng · vapour",b.visible=!1,b}function s2(e,n){const t=o2(),d=Ws.map((m,l)=>{const g=new Ce(t,n);return g.name="GT 0"+(l+1)+" · Mưa Nắng",g.position.set(b1.x,b1.y,m),e.add(g),g}),v=a2();e.add(v);const b=()=>{v.visible=!1};let f=0,i=0;function o(m,l,g,u){const s=e0.clamp((g.exportMW||0)/6,0,1),y=s>f?.86:2.2,x=Math.max(0,l),r=-Math.expm1(-x/y);i=(i+12.43*(s*x+(f-s)*r*y))%(2*Math.PI),f+=(s-f)*r;for(let a=0;a<d.length;a++){const c=d[a];c.visible=c.position.distanceToSquared(u)<36**2,c.rotation.x=i+a*1.17}return v.visible=f>.015&&v.geometry.boundingSphere.center.distanceToSquared(u)<65**2,v.material.uniforms.clock.value=m,v.material.uniforms.density.value=f*(.062-.042*(g.night||0)),f}return o.beforeDepth=b,o}const i2=`// Updated only on a fixture hand-off or a moving leaf. Each pixel is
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
`;function r2(e){const n=new na(-1,1,1,-1,0,1),t=new ao;t.setAttribute("position",new rt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,2,1,3]);const d=new vn(new Float32Array(96),1).setUsage(Ft);t.setAttribute("fixture",d);const v=new xa(1,1,Ki);v.compareFunction=Qi,v.minFilter=v.magFilter=Vo;const b=new y1(1,1,{depthTexture:v,format:Ji,type:ya}),f=v.clone();f.needsUpdate=!0,Object.assign(e,{byLamp:{value:f},tintedLeaf:{value:null},raySize:{value:160}});const i=new Po,o=new At({glslVersion:C0,uniforms:e,fragmentShader:i2,depthFunc:er,depthWrite:!0,depthTest:!0,vertexShader:`in float fixture;
  uniform highp sampler2D rayRows;
  uniform vec4 practical[96];
  flat out int slot;flat out vec2 meta;flat out vec3 origin;
  void main(){
   slot=int(fixture);
   origin=practical[slot].xyz;
   meta=texelFetch(rayRows,ivec2(slot,0),0).xy;
   vec2 xy=vec2(slot%12,slot/12)+(position.xy*.5+.5);
   gl_Position=vec4(xy/vec2(6.,4.)-1.,0.,1.);
  }`}),m=new Ce(t,o);m.frustumCulled=!1,i.add(m);const l=new Float32Array(e.rayRows.value.image.data.length);function g(s,y){const x=e.byLamp.value===f;if(!y&&!x)return;const r=e.rayRows.value.image.data;let a=0;for(let w=0;w<96;w++){let k=x;for(let M=4*w;M<r.length;M+=384)for(let S=M;S<M+4;S++)r[S]!==l[S]&&(k=!0,l[S]=r[S]);k&&(d.array[a++]=w)}if(!a)return;const c=e.lightField.value.image.width;e.raySize.value=c,b.setSize(12*(c+4),8*(c+4)),t.instanceCount=a,d.needsUpdate=!0;const p=s.autoClear,h=s.getRenderTarget();try{s.autoClear=!1,s.setRenderTarget(b),s.render(i,n),e.byLamp.value=b.depthTexture,e.tintedLeaf.value=b.texture}finally{s.autoClear=p,s.setRenderTarget(h)}}function u(){e.byLamp.value!==f&&(b.dispose(),e.byLamp.value=f,e.tintedLeaf.value=null)}return{update:g,release:u}}const c2="./",l2="?b=a655364c75a0",P0=96,R1=8,li=(e,n,t)=>Math.fround(e)+","+Math.fround(n)+","+Math.fround(t);function f2(e){const n=e.indexOf(10);if(n<1||n>32768)throw Error("Bad light field header");const{version:t,side:d,lamps:v}=JSON.parse(new TextDecoder().decode(e.subarray(0,n)));if(t!==1||!Number.isInteger(d)||d<16||d>512||!Array.isArray(v)||v.length>256||!v.length||e.length!==n+1+d*d*v.length)throw Error("Invalid light field");const b=new Map;for(const i of v){if(!Array.isArray(i)||i.length!==3||!i.every(o=>Number.isFinite(o)&&Number.isFinite(Math.fround(o))))throw Error("Invalid light origin");b.set(li(...i),b.size)}if(b.size!==v.length)throw Error("Repeated light origin");const f=new Zs(e.subarray(n+1),d,d,v.length);return f.format=Ks,f.minFilter=f.magFilter=nr,f.needsUpdate=!0,{texture:f,keys:b}}async function p2(){if(!globalThis.DecompressionStream)return null;try{const e=await fetch(c2+"fast/traced.pack"+l2,{priority:"low"});if(!e.ok)throw Error("Light field HTTP "+e.status);const n=e.body.pipeThrough(new DecompressionStream("gzip"));return f2(new Uint8Array(await new Response(n).arrayBuffer()))}catch(e){return console.warn("Using direct lighting without the static shadow field.",e.message),null}}function u2(e,n,t,d){const v=e.kind==="roller",b=e.kind==="bamboo",f=e.kind==="frosted",i=e.w*.5,o=v?aa(e,0,n):0,m=b?aa(e,1,n):f?i*n:0;t[d]=e.x+(e.axis==="z"?m:0),t[d+1]=e.y+(o+e.h)*.5,t[d+2]=e.z+(e.axis==="x"?m:0),t[d+3]=(e.axis==="x"?1:-1)*(e.kind==="gate"?.31:e.kind==="frosted"?.48:b?.93:1),t[d+4]=f?i*(1-n):i,t[d+5]=(e.h-o)*.5,t[d+6]=b||v||f?0:i*n,t[d+7]=0}function d2(){const e=new Float32Array(P0*4*(1+R1*2)),n=new Co(e,P0,1+R1*2,Ys,tr),t=new Float64Array(I0.length).fill(-1),d=new Float32Array(8),v=Array.from({length:P0},()=>[]);let b=-1,f=null;function i(o,m,l){let g=b!==o.revision||f!==l;const u=m==null?void 0:m.list;for(let s=0;s<I0.length;s++){const y=u?u[s].f:I0[s].court?0:1;t[s]!==y&&(t[s]=y,g=!0)}if(!g)return!1;if(b!==o.revision||f!==l){f=l,b=o.revision;const s=o.positions;for(let y=0;y<P0;y++){const x=y*4,r=s[x],a=s[x+1],c=s[x+2],p=v[y];e[x]=(l==null?void 0:l.get(li(r,a,c)))??-1,p.length=0;for(let h=0;h<I0.length;h++){const w=I0[h],k=w.axis==="x",M=k?r-w.x:c-w.z,S=Math.max(0,Math.abs(k?c-w.z:r-w.x)-w.w*(w.kind==="bamboo"?1.5:.5)),F=Math.max(0,w.y-a,a-w.y-w.h);M*M+F*F+S*S<54.5&&p.push(h)}}}for(let s=0;s<P0;s++){let y=0;for(const x of v[s]){const r=I0[x],a=t[x];if(a>=.999&&r.kind!=="roller"&&r.kind!=="bamboo")continue;if(y===R1)break;u2(r,a,d,0);const c=4*(s+P0*(1+2*y));for(let p=0;p<4;p++)e[c+p]=d[p],e[c+P0*4+p]=d[4+p];y++}e[4*s+1]=y}return n.needsUpdate=!0,!0}return{data:n,update:i,candidates:v}}const h2=`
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

`,m2=`// The direct renderer shares one radial depth cache across still scenery,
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
`;function v2(){const e=[];function n(f,i,o,m,l,g,u){const s=new wt(m,l,g).translate(f,i,o);s.setAttribute("part",new U0(new Uint8Array(24).fill(u),1)),e.push(s)}n(0,0,.002,.071,.107,.005,0),n(0,.009,.009,.056,.061,.011,1),n(0,.009,.016,.049,.052,.004,2),n(0,-.035,.009,.054,.014,.009,3);for(const f of[-1,1])n(f*.029,.009,.012,.005,.018,.017,4);const t=new ao().copy(Bo(e)),d=new Float32Array(4*q1),v=new g0,b=new fe;for(let f=0;f<q1;f++)d.set(br(f),4*f),v.expandByPoint(b.fromArray(d,4*f));return t.boundingBox=v.expandByVector(new fe(.036,.054,.021)),t.boundingSphere=t.boundingBox.getBoundingSphere(new v0),t.setAttribute("socket",new vn(d,4)),t.instanceCount=q1,t}function g2(e,n){const t=v2(),d=new At({glslVersion:C0,uniforms:n,vertexShader:`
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
   }`}),v=new Ce(t,d);return v.name="Hall 4 · DANCO export array",v.matrixAutoUpdate=!1,v.visible=!1,e.add(v),v}const{sin:Ue,cos:Ye,PI:L0}=Math,Lo=L0*2,Sn=(...e)=>new fe(...e),us={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],silk:[10,"ebcf99"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},b2=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function ds(e,n,t=0){const d=e?.244*n:.042+.159*n;if(!e)return[d,.0028+.08*d,0];if(e<0)return[d,-.0028,0];const v=-.119*t,b=w1.pivot[0]*.001,f=w1.pivot[1]*.001,i=d-b,o=.0028+.08*d-f;return[b+Ye(v)*i-Ue(v)*o,f+Ue(v)*i+Ye(v)*o,0]}function x2(e,n){const t=[];let d=0;function v(a,c,p=1){t.push({name:a,mat:us[a]||Qn[a],gain:p,g:c,o:{}})}function b(a,c,p,h,w,k,M,S=0,F=1){v(a,new Bt(1,14,9).scale(w,k,M).rotateZ(S).translate(c,p,h),F)}function f(a,c,p,h,w){v(a,new tt(p,h,w,32).translate(0,c,0))}function i(a,c,p,h,w=h){const k=Sn(...c),M=Sn(...p),S=M.clone().sub(k),F=k.add(M).multiplyScalar(.5),H=new tt(w,h,S.length(),8);H.applyQuaternion(new Wt().setFromUnitVectors(Sn(0,1,0),S.normalize())),v(a,H.translate(F.x,F.y,F.z))}function o(a,c,p,h=11){const w=new Jn(c.map(k=>Sn(...k)));v(a,new d0(w,h,p,5))}function m(a,c,p,h){v(a,new Ln(p,h,6,36).rotateX(L0/2).translate(0,c,0))}const{form:l,id:g}=n,u=l==="broth",s=l==="bread",y=g==="bun"||g==="rieu";if(e==="bowl"){v("porcelain",new ba(b2.map(a=>new no(...a)),40),1.32),m("jade",.039,.109,.0032),m("rim",.05,.112,.0021),m("jade",-.045,.052,.0035);for(let a=0;a<22;a++){const c=a*Lo/22;for(const p of[-1,1]){const h=new Bt(1,6,4).scale(.004,.014,.0015);h.rotateZ(.5*p).rotateX(.31).translate(.0055*p,.016,.104).rotateY(c),v(a%3?"jade":"rim",h)}}if(f(u?y?"chilli":"soup":"milk",.024,.101,.096,.014),u)for(let a=0;a<19;a++){const c=[];for(let p=0;p<=10;p++){const h=.04+.017*Ue(p*.85+a*.49),w=p*.57+a*.78;c.push([Ye(w)*h+.011*Ye(a),.032+.005*Ue(p+a),Ue(w)*h+.019*Ue(a)])}o("milk",c,.002,24)}else{for(let a=0;a<80;a++){const c=a*2.399,p=.081*Math.sqrt(a/80);b(g==="xoi"&&a%3?"yellow":"milk",Ue(c)*p,.034+.009*Ye(p*14),p*Ye(c),.009,.004,.005,Ue(a))}g!=="xoi"&&(b("porcelain",.038,.046,-.014,.047,.009,.049),b("yellow",.04,.053,-.017,.02,.013,.019))}if(g==="pho"||g==="bun"){for(let a=0;a<5;a++){const c=a*.453-.36,p=a*2.71,h=(S,F,H)=>{const q=.0045*Ue(S*190+p)+.0019*Ye(H*307+p);return Sn(S,.038+.0015*a+F+q+H*.32,.064+H).applyAxisAngle(Sn(0,1,0),c-1.38)},w=new Bt(1,16,8).scale(.026,.0035,.013),k=w.attributes.position;for(let S=0;S<k.count;S++){const F=h(k.getX(S),k.getY(S),k.getZ(S));k.setXYZ(S,F.x,F.y,F.z)}w.computeVertexNormals(),v("brisket",w,.94+.09*(a%3));const M=[];for(let S=-6;S<=6;S++){const F=S/7;M.push(h(.026*F,.0013,.012*Math.sqrt(1-F*F)).toArray())}o("marrow",M,.00128,12)}for(let a=0;a<5;a++){const c=a*2.39;v("onion",new Ln(.0055,.00115,5,14).rotateX(1.31+.39*Ye(c)).rotateZ(.19*Ue(c)).translate(.04*Ye(c),.041+.002*Ue(c),.04*Ue(c)))}for(let a=0;a<3;a++)v(a===1?"herb":"basil",new Bt(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(a*.84-.78).translate(.04,.04,-.029))}else for(let a=0;a<6;a++){const c=a*.43-.28;b(g==="ca"?"cut":g==="rieu"?"shrimp":g==="meal"||g==="xoi"?"mustard":"pork",-.049*Ye(c),.046,.06*Ue(c),.02,.007,.015,a*.52,1.23)}for(let a=0;a<26;a++){const c=a*13.21,p=.053+.03*Ue(a*4.33);b(a%7===0?"red":a%2?"cuke":"herb",p*Ye(c),(u?.038:.054)+.004*Ue(a*3.7),p*Ue(c),.003,.002,a%3?.005:.011,a*1.76)}if(u)for(let a=0;a<9;a++){const c=a*.31;b("chilli",Ye(c)*.082,.032,Ue(c)*.082,.005,.001,.005)}}else if(e==="sticks"){const a=u?2:1;for(let c=0;c<a;c++){const p=u?2*c-1:0;p>0&&(d=t.reduce((S,F)=>S+F.g.attributes.position.count,0));const h=S=>ds(p,S),w=h(0),k=h(.831),M=h(1);i(u?"cardboard":"metal",w,k,.0022,.0042),i(u?"maroon":"brass",k,M,.0042,.0047),u&&i("rim",k,h(.867),.0046)}if(!u){i("metal",[.03,4e-4,0],ds(0,0),.0033,.0022);const c=new Bt(1,24,12).scale(.024,.0012,.016),p=c.attributes.position;for(let h=0;h<p.count;h++){const w=p.getX(h),k=p.getZ(h);p.setY(h,p.getY(h)+.006*((w/.024)**2+(k/.016)**2))}c.rotateZ(-.147).translate(.009,-.001,0).computeVertexNormals(),v("metal",c)}}else if(e==="mouthful"){if(u)for(let a=0;a<6;a++)o(a%2?"milk":"silk",[[0,0,0],[0,-.08,0]],.0017,24);else b("milk",.006,.006,0,.017,.007,.013,-.147),b(g==="tam"?"pork":"yellow",.006,.013,0,.009,.005,.007,-.147);u||b("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(e==="cup"){f("mug",-.033,.044,.033,.087),m("rim",-.074,.032,.002),m("ivory",.009,.044,.0024);for(let a=0;a<26;a++){const c=a*Lo/26;i("jade",[.033*Ue(c),-.066,.033*Ye(c)],[.044*Ue(c),.009,.044*Ye(c)],.0012)}m("metal",.075,.047,.002),v("jade",new tt(.047,.044,.065,36,1,!0).translate(0,.042,0)),m("ivory",.02,.045,.0015);for(let a=0;a<4;a++){const c=a*L0/2;i("metal",[.043*Ue(c),.01,.043*Ye(c)],[.047*Ue(c),.075,.047*Ye(c)],.001)}o("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(e==="liquid"){f(g==="lime"?"cuke":g,.035,.046,.043,.066),g==="coffee"&&m("cut",.063,.044,.002);for(let a=0;a<6;a++){const c=a*Lo/6;v("ice",new wt(.018,.017,.019).rotateZ(.51*a).rotateX(c).translate(.026*Ye(c),.069,.026*Ue(c)))}g==="lime"&&b("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(e==="wrap"){if(s){b("crust",0,.014,-.109,.042,.027,.116,0,1.48),b("crust",0,-.023,-.107,.041,.018,.112,0,1.18),b("cut",0,-.011,-.108,.044,.007,.11);for(let p=0;p<5;p++){const h=-.021-.036*p;b("pork",.002,-.006,h,.044,.008,.021,.06*p),b("cuke",.017,.003,h,.028,.004,.024,-.18),b("shrimp",-.02,0,h,.023,.005,.019,.2),b("cut",.002,.037-.017*((p-2)/2)**2,h-.016,.029,.003,.006);for(const w of[-1,1])b("herb",w*.041,.004,h,.014,.004,.012,w*.53)}}else{b("milk",0,0,-.069,.027,.024,.075);for(let p=0;p<4;p++){const h=-.018-p*.029;b("shrimp",-.006,.012,h,.02,.013,.012),b("cuke",.016,-.006,h,.012,.015,.016),b("herb",.001,.001,h,.012,.023,.016)}}const a=s?.045:.029,c=s?.175:.116;v("paper",new tt(a+.002,a-.002,s?.112:.072,22,1,!0).rotateX(L0/2).translate(0,0,-c),.79),b("chalk",0,0,s?-.231:-.152,a*.96,a*.95,.007,0,.83);for(const[p,h,w]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])v(w,new tt(a+.0029,a+.0025,h,23,1,!0).rotateX(L0/2).translate(0,0,-c*p));for(let p=0;p<4;p++)for(const h of[-1,1]){const w=h*.54+p*.098;b("maroon",a*Ue(w),a*Ye(w),-c,.003,.002,.012,-w)}}else if(e==="quilt"){const a=new h0(1,1,48,44);v("maroon",a,1.52)}const x=t0({parts:t})[0][1];if(e==="mouthful"&&u&&(x.attributes.position.setUsage(Ft),x.attributes.normal.setUsage(Ft)),d){const{position:a,normal:c}=x.attributes;x.userData.pick={upper:d,xyz:a.array.slice(d*3),normals:c.array.slice(d*3)},a.setUsage(Ft),c.setUsage(Ft)}const r=x.attributes.params;for(let a=0;a<r.count;a++)r.setX(a,-3);if(e==="quilt"){const a=x.attributes.tint;for(let c=0;c<r.count;c++){const p=c%49,h=Math.floor(c/49),w=h===0||h===3||p===2||p===46,M=h===2&&p%3===1?[7,"b2754b"]:w?us.vermilion:Qn.maroon,S=1.48+.11*Ye(p*L0/3)*Ye(h*L0/3)+.09*Ue(p*3.3+h*4.87),F=new it("#"+M[1]).multiplyScalar(S);a.setXYZ(c,F.r,F.g,F.b)}}for(const a of t)a.g.dispose();return x}function y2(e,n){if(e.userData.taken===n.taken)return;const{position:t}=e.attributes;if(!e.userData.tip){const v=e.userData.tip=[],b=n.form==="bread",f=b?.044:.028;for(let i=0;i<t.count;i++){const o=t.getZ(i),m=t.getX(i)/f,l=t.getY(i)/f,g=Yn((o+(b?.108:.077))/(b?.101:.071));if(g<=0)continue;const u=1-.23*Math.min(1,m*m+.43*l*l);v.push(i,o,g*u)}}const d=e.userData.tip;for(let v=0;v<d.length;v+=3)t.setZ(d[v],d[v+1]-d[v+2]*n.taken);t.needsUpdate=!0,e.computeVertexNormals(),e.userData.taken=n.taken}function w2(e,n){const{position:t,normal:d}=e.attributes,{upper:v,xyz:b,normals:f}=e.userData.pick;if(e.userData.opening===n)return;e.userData.opening=n;const i=-.119*n,o=Ye(i),m=Ue(i),l=w1.pivot[0]*.001,g=w1.pivot[1]*.001;for(let u=0;u<b.length;u+=3){const s=v+u/3,y=b[u]-l,x=b[u+1]-g;t.setXY(s,l+o*y-m*x,g+m*y+o*x),d.setXY(s,o*f[u]-m*f[u+1],m*f[u]+o*f[u+1])}t.needsUpdate=d.needsUpdate=!0}function k2(e,n){var y;const{position:t}=e.attributes,{t:d,fall:v,swallow:b,lipDelta:f}=n,i=Math.max(0,v.y-.028),o=(y=e.userData).pts??(y.pts=Array.from({length:25},()=>Sn())),m=Sn(),l=Sn(),g=Sn(),u=b>0,s=u?f.length():0;for(let x=0;x<6;x++){const r=x*2.373+(d>2.1?.86:0),a=(.078+.029*x)*(1-b),c=Math.min(a,i+.012),p=Yn((i-a+.01)*23),h=(x-2.5)*.0022,w=Yn(i*11),k=n.pickup;for(let M=0;M<=24;M++){const S=(M-3)/21,F=Math.abs(S)*(S<0?.1*(1-b):c),H=s>1e-7?Math.max(0,1-F/s):0,q=Math.max(0,F-s),z=c>.001?q/c:0,R=(1-p)*z*z,U=Yn(z*4)*(.003+.006*p)*w,Y=-v.x*R*.46+.018*z*p*Ue(8*d+r*.24),C=-v.z*R-.02*z*p*Ue(d*11+r*.165),I=f.x*H+h+Y+U*Ue(12*z+r+3*d),N=f.y*H+.002-q,_=f.z*H+C+.0038*Math.tanh(21*S)+U*Ye(9*z-r+3*d),X=o[M].set(I,N,_);if(X.y+v.y<.073){const J=Math.hypot(I+v.x,_+v.z),j=.074+.033*Yn((X.y+v.y-.024)*20);J>j&&(X.x=j*(I+v.x)/J-v.x,X.z=j*(_+v.z)/J-v.z)}}for(let M=0;M<=24;M++){m.copy(o[Math.min(M+1,24)]).sub(o[Math.max(0,M-1)]).normalize(),l.set(0,m.z,-m.y).normalize(),g.crossVectors(m,l);const S=.00152*k*(M===0||M===24?.42:1);for(let F=0;F<6;F++){const H=S*Ye(F*Lo/5),q=S*Ue(F*Lo/5),z=o[M];t.setXYZ(x*150+M*6+F,z.x+H*l.x+q*g.x,z.y+H*l.y+q*g.y,z.z+H*l.z+q*g.z)}}}t.needsUpdate=!0,e.computeVertexNormals()}function M2(e,n,t){const{position:d}=e.attributes;for(let v=0;v<d.count;v++){const b=v%49/48,f=1-Math.floor(v/49)/44,i=-.51+b*1.17,o=-.983+f*(1.067+n)+.01*Ye(22*b)-f*f*.093*Yn((-i-.1)*5),m=.017*Ue(35*b-2*f)+.009*Ye(21*b+11*f)+.007*Ue(45*b+14*f),l=1-Yn((Math.abs(i-.015)-.124)*3.78),g=.077*Math.exp(-((o+.817)**2)*112),u=.121*Math.exp(-((o+.406+.16*i)**2)*36),s=.034*Yn((f-.89)*14),y=.034*Math.sin(2.75*t)*Math.max(0,o),r=-.071-.055*Yn((-o-.35)*2.2)+l*(.289+u+g+y)+m+s-1.62*Math.max(0,-o-.934,-i-.416);d.setXYZ(v,i,r,o)}d.needsUpdate=!0,e.computeVertexNormals()}const Yn=e=>Math.max(0,Math.min(1,e))**2*(3-2*Math.max(0,Math.min(1,e)));function z2(e,n){const t=new Map;let d;return function(b){if(d!==b){for(const f of t.values())e.remove(f),f.geometry.dispose();t.clear(),d=b}if(b)for(const[f,i]of Object.entries(b.tools)){let o=t.get(f);o||(o=new Ce(x2(f,b),n),o.name="Lan · "+f,o.matrixAutoUpdate=!1,o.frustumCulled=!1,e.add(o),t.set(f,o)),f==="quilt"&&M2(o.geometry,b.pull,b.t),f==="wrap"&&y2(o.geometry,b),f==="sticks"&&b.form==="broth"&&w2(o.geometry,b.open),o.visible=f!=="mouthful"||b.swallow<.999,f==="mouthful"&&b.form==="broth"&&(o.visible=b.pickup>.001,o.visible&&k2(o.geometry,b)),o.matrix.copy(i),o.matrixWorldNeedsUpdate=!0}}}function P2(e){const n=e.filter(o=>o[0]==="skyLamp").map(([,o,m,l,g])=>new fn(o,m,l,g)),t=Array.from({length:10},()=>new fn),d=new Float32Array(t.length),{sin:v,cos:b}=Math;function f(o,m,l,g,u,s,y){if(y>=d[m-1])return;let x=m-1;for(;x>o&&y<d[x-1];)t[x].copy(t[x-1]),d[x]=d[x-1],x--;d[x]=y,t[x].set(l,g,u,s)}function i(o){if(!(o!=null&&o.sky)||o.y<10){if(t[0].w!==0)for(const u of t)u.set(0,0,0,0);return}d.fill(1/0);const m=-v(o.yaw),l=-b(o.yaw);for(const u of n){const s=u.x-o.x-4*m,y=u.z-o.z-4*l;f(0,4,u.x,u.y,u.z,u.w,s*s+y*y)}const g=o.pedal?.86:.59;t[4].set(o.x+m*g,o.y+(o.pedal?.765:.986),o.z+l*g,10+o.yaw+o.bar),d[4]=0;for(const u of o.traffic){if(!u.visible)continue;const s=u.x-o.x,y=u.z-o.z,x=s*m+y*l;if(x<-6)continue;const r=u.yaw+u.bar;f(5,10,u.x-.645*v(r),u.y+.94,u.z-.645*b(r),(u.electric?10:-10)+r,s*s+y*y+Math.max(0,-x)*16)}for(let u=0;u<t.length;u++)d[u]===1/0&&t[u].set(0,0,0,0)}return{data:t,update:i}}const S2={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},A2=e=>e>=288?4:0,fi=e=>e==="nine-court"?"maze":e.startsWith("ident-")?e.slice(6):null;function j2(e,n=4){const t=[],d=new Float32Array(n*4),v=new Float32Array(n*4),b=new Float32Array(n*4);for(const[m,l,g,u,s=0]of e){const y=m.startsWith("skyway-")&&m.endsWith("-bay"),x=y?[.51,.84,1]:S2[fi(m)];if(!x||!(g>0&&u>0))continue;const[r,a,c]=l,p=Math.sin(s),h=Math.cos(s),w=t.find(S=>!S.both&&S.rgb===x&&S.w===g&&S.h===u&&S.nx*p+S.nz*h<-.999&&Math.hypot(S.x-r,S.y-a,S.z-c)<.24);if(w){w.both=!0,w.x=.5*(r+w.x),w.y=.5*(a+w.y),w.z=.5*(c+w.z);continue}const k=Math.min(8.5,(y?9.8:3.05)*g*u),M=Math.min(6.4,2.05+1.6*Math.sqrt(g*u));t.push({x:r,y:a,z:c,w:g,h:u,nx:p,nz:h,rgb:x,power:k,invReach:1/(M*M),both:!1})}const f=new Int32Array(n+1),i=new Float64Array(n+1);function o(m,l){if(!n)return 0;const g=l===0?Math.min(3,n):n;i.fill(196);for(let y=0;y<t.length;y++){const x=t[y],r=(x.x-m.x)**2+(x.y-m.y)**2+(x.z-m.z)**2;if(r>=i[g])continue;let a=g;for(;a&&i[a-1]>r;)i[a]=i[a-1],f[a]=f[a-1],a--;i[a]=r,f[a]=y}let u=0;const s=Math.sqrt(i[g]);for(;u<g&&i[u]<i[g];u++){const y=t[f[u]],x=u*4,r=Math.min(1,(s-Math.sqrt(i[u]))/1.9),a=y.power*r*r*(3-2*r);d[x]=y.x,d[x+1]=y.y,d[x+2]=y.z,d[x+3]=y.invReach,v[x]=y.nx,v[x+1]=y.nz,v[x+2]=(y.both?-.5:.5)*y.w,v[x+3]=.5*y.h,b[x]=y.rgb[0]*a,b[x+1]=y.rgb[1]*a,b[x+2]=y.rgb[2]*a,b[x+3]=.13+.305*y.w*y.h}return u}return{centers:d,panels:v,watts:b,update:o}}const T2=`
// Each of the three frames carries two gimbals, one either side of the
// centreline. These functions are shared by the atmosphere, cast and floor.
#define FAIR_LIGHT
uniform vec3 fair; // relay level, beats elapsed, reduced motion
bool fairAt(vec3 p){
 return fair.x>.001&&p.x> -7.9&&p.x<8.03&&abs(p.z)<14.94&&p.y>=-.1&&p.y<13.6;
}
vec3 rigPoint(int i){
 return vec3(i%2==0?-4.18:3.24,10.12,float(i/2-1)*4.95);
}
vec3 gel(int i){
 int a=i%2;
 if(i>=2&&i<4)a=1-a;
 return a==0?vec3(.026,.73,1.):vec3(1.,.039,.154);
}
vec3 beamAxis(int i){
 float b=fair.y*.32*(1.-fair.z)+float(i/2)*1.707;
 float side=i%2==0?1.:-1.;
 return normalize(vec3(side*(.41+.28*sin(b)), -1., .32*cos(b*.68+side)));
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

`,I2={iron:[11,"526268",.66],black:[12,"20262b",.34],rubber:[9,"151620"],brass:[11,"bf7941",.64],ply:[6,"78492c"],red:[12,"a32920",.36],aqua:[10,"2ffbea",0,1],rose:[10,"ff2658",0,1],ember:[10,"ff8835",0,1],grey:[11,"abc0ba",.63],ceramic:[9,"ede4c6"]};function L2(){const e=[],n=[],t=[],d=[],v=[],b=new wt,f=new tt(1,1,1,16),i=new Ge,o=new Wt,m=new fe,l=new fe,g=new it,u=new fe,s=new Qs,y=new fe(0,1,0);function x(h,w,k,M,S,F,H,q){const[z,R,U=0,Y=0]=I2[w],C=e.length/3;g.set("#"+R);const[I,N,_]=g.toArray().map(X=>Math.round(255*Math.sqrt(X/1.125)));i.compose(m.set(k,M,S),o,l.set(F,H,q)),s.getNormalMatrix(i);for(let X=0;X<h.attributes.position.count;X++)m.fromBufferAttribute(h.attributes.position,X).applyMatrix4(i),u.fromBufferAttribute(h.attributes.normal,X).applyNormalMatrix(s),e.push(m.x,m.y,m.z),n.push(Math.round(127*u.x),Math.round(127*u.y),Math.round(127*u.z),0),t.push(I,N,_,z),d.push(-1,-1,Math.round(U*100),-1-Y);for(const X of h.index.array)v.push(X+C)}function r(h,...w){o.identity(),x(b,h,...w)}function a(h,w,k,M,S,F,H=!1){o.setFromAxisAngle(l.set(1,0,0),H?Math.PI/2:0),x(f,h,w,k,M,S,F,S)}function c(h,w,k,M,S,F,H,q=.038){const z=l.set(S-w,F-k,H-M).length();o.setFromUnitVectors(y,l.normalize()),x(b,h,(w+S)/2,(k+F)/2,(M+H)/2,q,z,q)}for(const h of xr)for(let w=0;w<4;w++){const k=.47+w*.934;r("black",h,k,-7.41,.953,.927,.91);for(const M of[-1,1])r("iron",h+M*.449,k,-6.943,.043,.89,.045);a("iron",h,k,-6.931,.39,.057,!0),a("rubber",h,k,-6.89,.338,.036,!0),a("black",h,k,-6.862,.129,.042,!0),r(w%2?"rose":"ember",h,k-.42,-6.929,.128,.021,.033)}r("iron",-.59,.464,-6.26,2.94,.93,.924),r("black",-.59,.94,-6.26,3,.1,1);for(let h=0;h<36;h++)r("rubber",-1.967+h*.079,.49,-5.789,.054,.745,.038);for(const h of[-1.49,.31])a("grey",h,1.018,-6.28,.364,.046),a("rubber",h,1.047,-6.28,.34,.018),a("rose",h,1.062,-6.28,.084,.012);for(let h=0;h<10;h++){const w=-1.02+h*.096;r("rubber",w,1,-6.25,.025,.022,.5),r("grey",w,1.023,-6.34+.14*Math.sin(h*3.2),.073,.044,.065);for(let k=0;k<3;k++)r(k===0?"aqua":"ember",w,1.007,-6.56+k*.051,.053,.026,.031)}r("black",-.59,2.66,-8.38,4.61,2.62,.38);for(const h of[-2.79,1.61])r("iron",h,1.963,-8.37,.114,3.926,.34),r("rose",h,2.646,-8.157,.039,2.56,.034);for(const h of oi){r("ply",-5.68,.892,h,.995,.105,2.94);for(const w of[-1,1]){for(const M of[-1,1])r("iron",-5.69+M*.398,.416,h+1.34*w,.094,.832,.094);r("iron",-5.986,1.61,h+1.39*w,.056,1.4,.057);const k=h+.68*w;r("black",-5.78,1.319,k,.103,.53,.786),r("iron",-5.811,1.062,k,.07,.245,.086),r("black",-5.391,.963,k,.303,.034,.643);for(let M=0;M<5;M++)for(let S=0;S<(M===4?6:13);S++){const F=M===4&&S===2,H=M===4?[-.252,-.21,-.042,.126,.168,.21][S]:(S-6)*.042+.008*(M%2);r(M===0&&!S?"ember":M===4?"iron":"grey",-5.48+M*.048,.989,k+H,.037,.019,F?.286:.036)}r("black",-5.63,.404,k,.746,.79,.744);for(let M=0;M<6;M++)r("iron",-5.243,.113+M*.116,k,.025,.072,.691),r(M===2?"ember":"aqua",-5.221,.117+M*.116,k+.24,.015,.021,.067)}r("red",-5.97,2.079,h,.13,.635,2.906),r("aqua",-5.912,1.748,h,.191,.032,2.82),r("grey",-5.515,1.118,h,.041,.35,.054);for(let w=0;w<10;w++){const k=w*.314159,M=k+.314159;c("brass",-5.515,1.182+.133*Math.sin(k),h+.122*Math.cos(k),-5.515,1.182+.133*Math.sin(M),h+.122*Math.cos(M),.025)}for(const w of[-1,1])r("rubber",-5.515,1.166,h+w*.127,.124,.132,.042),r("aqua",-5.447,1.17,h+w*.127,.009,.033,.033)}for(let h=0;h<6;h++){const w=h%2?3.24:-4.18,k=(Math.floor(h/2)-1)*4.95,M=h%2===0,S=(h===2||h===3?!M:M)?"aqua":"rose",F=M?12.07:12.45;a("iron",w,(F+10.55)*.5,k,.054,F-10.55),a("black",w,10.383,k,.26,.39),a("grey",w,10.205,k,.275,.057),a(S,w,10.147,k,.212,.064);for(const H of[-1,1])r("brass",w+H*.29,10.476,k,.052,.54,.108)}const p=new qt;return p.setAttribute("position",new rt(e,3)),p.setAttribute("normal",new m0(n,4,!0)),p.setAttribute("tint",new U0(t,4)),p.setAttribute("params",new m0(d,4)),p.setIndex(v),p.computeBoundingBox(),p.computeBoundingSphere(),b.dispose(),f.dispose(),p}function F2(e){const n=document.createElement("canvas");n.width=1024,n.height=1536;const t=n.getContext("2d");t.fillStyle="#050915",t.fillRect(0,0,1024,1536);const d=(g,u,s,y="#ffebe1",x=950)=>{t.textAlign="center",t.font="900 "+s+"px system-ui,sans-serif",t.fillStyle=y,t.fillText(g,512,u,x)};for(let g=0;g<35;g++){t.strokeStyle=g%4?"#a32852":"#ff6030",t.lineWidth=g%4?2:5,t.beginPath();for(let u=0;u<=100;u++){const s=u/100,y=1024*s,x=Math.sin(Math.PI*s),r=222+(g-17)*10*x+82*Math.sin(14*s+g*.126)*x;t.lineTo(y,r)}t.stroke()}t.shadowColor="#050917",t.shadowBlur=10,d("H   –   3      /      T H Ứ   S Á U",76,38,"#48ffeb"),d("ĐÊM MỞ",309,199),d("H A C K E R   H O U S E    +    B C I   F A I R E",423,39,"#6ffff1"),t.shadowBlur=0,d("BCI    /    BÀN TAY",637,99,"#73fdec"),d("01   •   INTERFACE LAB     /     THỬ THIẾT BỊ",689,34),d("NHÀ MỞ    /    GPU",823,94,"#ff9960"),d("02   •   OPEN WEIGHTS     /     MẠNG NỘI BỘ",876,35);for(let g=0;g<4;g++){const u=256*g,s=1236,y=["#71f5ec","#ff9c6b","#70f1b5","#7cc8ff"][g];if(t.save(),t.translate(u,s),t.fillStyle="#0a1b25",t.fillRect(1,0,254,162),t.fillStyle=y,t.textAlign="left",t.font="bold 13px monospace",t.fillText(["01 / MOTOR SIGNAL","02 / GRIP FORCE","03 / HẺM 12 MESH","04 / GPU LOAD"][g],11,20),t.fillRect(10,28,236,1),t.fillRect(10,131,236,1),t.fillRect(236,9,8,8),t.font="11px monospace",t.fillText(["05 kHz   ·   CH 01—03","OPEN   04    /   05","LOCAL ONLY  +  8 PEERS","H3   /   8 × 24 GB"][g],10,150),t.strokeStyle=y,t.lineWidth=2,g===0)for(let x=0;x<3;x++){t.beginPath();for(let r=11;r<=245;r++){const a=3+8*Math.sin(.054*r+x)**6;t.lineTo(r,50+x*31+a*(Math.sin(.41*r+3*x)+.4*Math.sin(r*1.7+x)))}t.stroke()}if(g===1)for(let x=0;x<5;x++){const r=[.51,.85,.8,.67,.45][x];t.fillRect(16+46*x,121-94*r,31,94*r),t.fillStyle="#ffefb1",t.fillRect(16+46*x,113-94*r,31,3),t.fillStyle=y}if(g===2){for(let x=0;x<8;x++){const r=x*.785398,a=127+Math.cos(r)*91,c=81+Math.sin(r)*40;t.beginPath(),t.moveTo(127,81),t.lineTo(a,c),t.stroke(),t.fillRect(a-4,c-4,8,8)}t.fillStyle="#fc9963",t.fillRect(117,71,20,20)}if(g===3)for(let x=0;x<8;x++){const r=8+Math.round(7*Math.abs(Math.sin(x*4.33)));for(let a=0;a<16;a++)t.fillStyle=a<r?a>12?"#ff6e45":y:"#243947",t.fillRect(12+a*14.6,37+11*x,12,8)}t.restore()}d("T Ầ N G   S Ố     ×     H – 3",1123,68,"#ffbb7e"),d("D E C K    0 1      /      Y Ê U   C Ầ U   N H Ạ C",1175,29,"#75f8ff");const v=new j1(n);v.anisotropy=4;const b=new qt,f=[],i=[],o=[];function m(g,u,s,y,x,r,a,c=!1,p=-1){const h=f.length/3;for(const[w,k]of[[0,0],[1,0],[1,1],[0,1]]){const M=(w-.5)*y;f.push(g+(c?0:M),u+(k-.5)*x,s-(c?M:0)),i.push(p<0?w:(p*256+2+w*252)/1024,1-(k?r:a)/n.height)}o.push(h,h+1,h+2,h,h+2,h+3)}m(-.59,2.66,-8.182,4.24,2.49,0,517),m(-.59,.52,-5.758,2.83,.613,1028,1196),oi.forEach((g,u)=>{m(-5.899,2.08,g,2.807,.55,540+185*u,708+185*u,!0);for(const s of[-1,1])m(-5.726,1.32,g+s*.68,.724,.458,1236,1398,!0,2*u+(s>0?1:0))}),b.setAttribute("position",new rt(f,3)),b.setAttribute("uv",new rt(i,2)),b.setIndex(o);const l=new At({uniforms:{art:{value:v},fair:e.fair},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D art;uniform vec3 fair;varying vec2 v;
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
   }`});return new Ce(b,l)}function q2(e,n,t){const d=new Vt;return d.name="H-3 · Đêm Mở",d.visible=!1,e.add(d),d.refresh=v=>{if(v&&!d.children.length){const b=new Ce(L2(),n);b.name="H-3 · Mix and demonstration desks",d.add(b,F2(t))}d.visible=!!v},d}const R2={verdigris:[12,"50837d",.32],iron:[11,"475056",.56],zinc:[11,"c6bda6",.66],amber:[10,"ffae50",0,1],opal:[10,"ffda9d",0,1],pilot:[10,"70f1df",0,2]};function N2([e,n,t=0,d=0]){return[...new it("#"+n).toArray().map(b=>Math.round(255*Math.sqrt(b/1.125))),e,Math.round(t*100),-d-1]}function D2(){const n=new Uint16Array(49152),t=new Float32Array(3*32768),d=new Int8Array(4*32768),v=new Uint8Array(4*32768),b=new Int8Array(4*32768),f={},i=new fe,o=new fe;let m=ts,l=0;function g(E,O,W,P,T){if(l+4>32768)throw Error("Hall roof exceeds geometry budget");const G=f[E]??(f[E]=N2(R2[E]||Qn[E]));i.subVectors(W,O).cross(o.subVectors(P,O)).setLength(127);const $=Math.round(i.x),ee=Math.round(i.y),L=Math.round(i.z),A=l*3/2;n[A]=l,n[A+1]=l+1,n[A+2]=l+2,n[A+3]=l,n[A+4]=l+2,n[A+5]=l+3;for(const V of[O,W,P,T]){const D=l*3,Q=l++*4;t[D]=V.x,t[D+1]=V.y+m,t[D+2]=V.z,d[Q]=$,d[Q+1]=ee,d[Q+2]=L,v[Q]=G[0],v[Q+1]=G[1],v[Q+2]=G[2],v[Q+3]=G[3],b[Q]=b[Q+1]=-1,b[Q+2]=G[4],b[Q+3]=G[5]}}const u=Array.from({length:8},()=>new fe),s=new fe,y=new fe,x=new fe;function r(E,O,W,P,T,G,$,ee,L=ee,A=!1){y.set(T-O,G-W,$-P).normalize(),T===O&&G===W?s.set(1,0,0):s.set(G-W,O-T,0).normalize(),x.crossVectors(s,y);for(let ie=0;ie<8;ie++)(ie<4?u[ie].set(O,W,P):u[ie].set(T,G,$)).addScaledVector(s,ie%4===0||ie%4===3?-ee/2:ee/2).addScaledVector(x,ie%4<2?-L/2:L/2);const[V,D,Q,ae,ne,te,K,se]=u;g(E,V,ne,te,D),g(E,D,te,K,Q),g(E,Q,K,se,ae),g(E,ae,se,ne,V),A&&(g(E,V,D,Q,ae),g(E,se,K,te,ne))}const a=(E,O,W,P,T,G,$)=>r(E,O,W-G/2,P,O,W+G/2,P,T,$,!0);function c(E){r("iron",0,7.71,E,0,8.23,E,.058),a("brass",0,7.787,E,.148,.135,.148);const O=[["copper",7.73,.084],["verdigris",7.61,.248],["brass",7.51,.321],["amber",7.471,.321],["opal",7.455,.186],["brass",7.317,.139],["iron",7.288,.135]],W=(P,T)=>{const[,G,$]=O[T],ee=Math.PI*P/4;return new fe(Math.sin(ee)*$,G,E+Math.cos(ee)*$)};for(let P=0;P<8;P++){for(let $=0;$<O.length-1;$++)g(O[$][0],W(P,$),W(P,$+1),W(P+1,$+1),W(P+1,$));const T=W(P,0),G=W(P,2);r("brass",T.x,T.y,T.z,G.x,G.y,G.z,.015)}for(let P=1;P<7;P+=2)g("copper",W(0,0),W(P,0),W(P+1,0),W(P+2,0)),g("iron",W(0,6),W(P+2,6),W(P+1,6),W(P,6));a("opal",0,7.277,E,.121,.025,.121)}const p=E=>8.228-1.121*(E/4.56)**2;for(let E=-1;E<=2;E++){const O=E*mo;for(const W of[-1,1]){const P=W*4.56;r("iron",P,7.076,O,P,8.56,O,.128,.151),a("copper",P,7.122,O,.231,.196,.281),a("verdigris",P,8.535,O,.39,.216,.272);for(let T=0;T<6;T++){const G=W*T*.76,$=W*(T+1)*.76,ee=p(G),L=p($);r("verdigris",G,ee,O,$,L,O,.126,.17),r("copper",G,ee-.068,O,$,L-.068,O,.03,.222),(T===1||T===2||T===4)&&r("amber",G,ee-.092,O,$,L-.092,O,.029,.093),r(T%2?"iron":"rust",G,T%2?ee:8.54,O,$,T%2?8.54:L,O,.053,.066),(T===2||T===4)&&(r("iron",G,ee,O,G,8.56,O,.042),a("brass",G,ee,O,.125,.169,.241))}}a("iron",0,8.358,O,.315,.454,.226),c(O)}for(const E of[-1,1]){const O=E*1.52;for(let W=-1;W<2;W++){const P=T=>{const G=T/10;return[O,p(O)-(.61+.072*W+.069*E)*4*G*(1-G),(W+G)*mo]};for(let T=0;T<10;T++)r("rubber",...P(T),...P(T+1),.026);a("ivory",...P(0),.09,.099,.296),W===1&&a("ivory",...P(10),.09,.099,.296)}}m=0;const{west:h,inner:w,north:k,outer:M,landing:S,apron:F,gallery:H,level:q,run:z,rise:R,count:U}=$n,Y=1.105,C=8.565+ts;function I(E,O,W,P,T,G=!1,$=!1){r("mustard",E,q+Y,O,W,q+Y,P,.068),r("zinc",E,q+.564,O,W,q+.564,P,.038);for(let ee=+G;ee<=T-$;ee++){const L=E+(W-E)*ee/T,A=O+(P-O)*ee/T;(L!==w||Math.abs(A)>.001)&&N(L,q,A)}}function N(E,O,W){r("verdigris",E,O,W,E,O+Y,W,.055),a("iron",E,O+.057,W,.107,.154,.107),a("copper",E,O+Y-.062,W,.078,.055,.078)}function _(E,O){r("metal",E,q-.188,O,E,C,O,.064),a("iron",E,C-.044,O,.243,.183,.312),a("copper",E,C-.184,O,.119,.148,.119),a("verdigris",E,q-.134,O,.178,.224,.201),a("iron",E,q+Y+.147,O,.104,.302,.104),a("pilot",E,q+Y+.117,O,.121,.068,.121)}const X=w-h;for(const E of[h,w])r("iron",E,q-.15,-M,E,q-.15,M,.111,.198,!0),r("rust",E,q-.248,-M,E,q-.248,M,.162,.036,!0);r("verdigris",h,q+.035,-M,h,q+.035,M,.045,.125),r("mustard",w,q+.033,-k,w,q+.033,k,.044,.123),I(h,-M,h,M,22),I(w,-k,w,k,18,!0,!0);const J=94,j=2*M/J;for(let E=0;E<J;E++){const O=-M+(E+.5)*j;a(E%13===5?"iron":"metal",(h+w)/2,q-.026,O,X,.052,j-.011)}for(let E=-2;E<=2;E++){const O=E*mo;a("rust",-7.689,q-.361,O,.317,.478,.289),r("iron",-7.74,q-.363,O,w,q-.363,O,.215,.192,!0),r("verdigris",-7.79,q-1.21,O,-6.294,q-.431,O,.132,.133),a("metal",-7.78,q-1.182,O,.144,.39,.287),_(w,O)}const B=2*M/38;r("verdigris",w,q-.59,-M,w,q-.59,M,.098,.088,!0);for(let E=0;E<38;E++){const O=-M+E*B;r("rust",w,q-(E%2?.216:.59),O,w,q-(E%2?.59:.216),O+B,.057,.054),E%2&&(r("iron",h,q-.123,O,w,q-.123,O,.135,.082),E%4===3&&a("opal",w-.035,q-.643,O,.122,.033,.428))}for(const E of[-1,1]){const O=$n.bay*E,W=M-k;for(const P of[w,S])r("iron",P,C-.121,E*2*mo,P,C-.121,E*3*mo,.16,.178);for(let P=0;P<18;P++){const T=(S-w)/18;a("metal",w+T*(P+.5),q-.026,O,T-.011,.052,W)}for(const P of[k,M]){const T=E*P,G=P===M,$=G?h:w;I($,T,S,T,G?6:4,!0,!0),r("mustard",$,q+.033,T,S,q+.033,T,.123,.044),r("iron",$,q-.143,T,S,q-.143,T,.177,.119,!0),r("verdigris",$,q-.592,T,S,q-.592,T,.1,.127,!0);for(const A of[w,S])_(A,T);const ee=G?12:8,L=(S-$)/ee;for(let A=0;A<ee;A++){const V=$+L*A;r("rust",V,q-(A%2?.59:.192),T,V+L,q-(A%2?.192:.59),T,.061,.067),A%4===1&&a("amber",V+.5*L,q-.644,T,L*1.4,.037,.095)}for(const[A,V,D]of[["mustard",Y,.068],["zinc",.564,.038]])r(A,S,q+V,T,F,H+V,T,D),r(A,F,H+V,T,4.419,H+V,T,D);for(let A=3;A<U;A+=3){const V=S+A*z,D=q-A*R;N(V,D,T)}r("iron",S-.035,q-.09,T,F,H-.11,T,.195,.123,!0),r("rust",S,q-.2,T,F,H-.2,T,.046,.172,!0),r("verdigris",S,q-.592,T,F-.15,H-.388,T,.089,.104,!0);for(let A=0;A<U;A+=3){const V=S+A*z,D=q-A*R;r("rust",V,D-.586+A*.012,T,V+z,D-R-.111,T,.064,.062),r("rust",V+z,D-R-.111,T,V+z*3-.03,D-R*3-.533+A*.012,T,.064,.062)}a("iron",F-.02,H-.245,T,.272,.43,.192),a("pilot",F+.024,H+.089,T,.079,.043,.096)}for(let P=0;P<=4;P++)a("iron",w+P*(S-w)/4,q-.134,O,.102,.161,W);for(let P=0;P<U;P++){const T=S+z*(P+.5),G=q-P*R;a("metal",T-.003,G-.029,O,z-.007,.058,W),a("mustard",T+z/2-.021,G-.019,O,.042,.046,W-.028),a("rubber",T+.043,G+.001,O,.02,.003,W-.124),P%3===2&&a("zinc",T-.047,G-.087,O,.084,.061,W)}}const Z=new qt;return Z.setAttribute("position",new yt(t.slice(0,3*l),3)),Z.setAttribute("normal",new yt(d.slice(0,4*l),4,!0)),Z.setAttribute("tint",new yt(v.slice(0,4*l),4)),Z.setAttribute("params",new yt(b.slice(0,4*l),4)),Z.setIndex(new yt(n.slice(0,3*l/2),1)),Z.computeBoundingBox(),Z.computeBoundingSphere(),Z}function B2(e){let n=903846;const t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,d=(o,m,l,g,u,s,y=1,x=t())=>e(o,m,l,g,u,s,y,x);function v(o,m,l,g,u,s,y,x){const r=o-g*.32,a=l+u*.235;if(s%3!==1){const h=1.72+y*.57;for(const w of[-1,1])d(r+w*.46,m+.638,a,.095,.649,.147),d(r+w*.46,m+.945,a,.136,.121,h);d(r,m+1.434,a,1.027,.946,h,2,y),d(r,m+1.922,a,1.102,.051,h+.057,1,y),d(r-.58,m+.99,a+h*.32,.062,1.38,.062,1,.92)}if(s%5===1||s%7===3){for(const h of[-1.04,1.04])for(const w of[-2.32,-1.52])d(o+h,m+1.292,l+w,.072,1.919,.069);d(o,m+2.256,l-1.927,2.63,.1,1.314,10,y)}const c=Math.min(7,Math.floor((m-.45)/2.781)),p=s%2?1:-1;x(p*2.74,m*.5,.452,.077,m,.073,1,.32);for(let h=0;h<c;h++){const w=m-.91-h*2.781;x(0,w-1.18,.134,5.981,.735,.175,1,y),x(0,w-.79,.246,6.02,.101,.302,1,.23),t()<.29&&x(1.47*p,w+.535,.403,2.32,.48,.06,15,t()),t()<.49&&x(2.54*p,w-.562,.468,.455,.097,.083,1,.21)}}function b(o,m,l,g,u,s){const y=o<0?1:-1,x=m<0?1:-1,r=o+y*(l*.5+.055),a=m+x*(g*.5+.055),c=Math.round(o/10.65),p=Math.round(m/10.65);u>45&&(c===-10&&p===0||c===11&&p===2||c===0&&p===8||c===3&&p===-8||c===7&&p===8)&&f(o-1.19,u+4.34,m-.77,Math.abs(o)>100);const h=u>39?6:3;if(s<.4){d(o-l*.157,u*.5,a,l*.214,u,.193,15,s),d(r,u*.5,m-g*.23,.165,u,g*.15,1,s);for(let w=h;w<u/2.81-1;w+=5)d(o,w*2.81+.2,m,l+.245,.302,g+.245,1,s)}else if(s<.69){const w=u*.77;d(r,w/2,m+g*.14,.427,w,g*.39,15,s),d(o+l*.27,u*.55,a,.4,u*.92,.222,1,s),u>30&&d(o+l*.28,u*.817,a+x*.116,.126,u*.329,.048,5,s)}else d(o,u*.62,m,l+.098,1.415,g+.1,15,s),u>29&&d(r,u*.51,m-g*.343,.199,u*1.03,.396,1,s)}function f(o,m,l,g){function u(s,y,x,r,a,c=14){g?d(o,m+y,l+s,a,r,x,c,.67):d(o+s,m+y,l,x,r,a,c,.67)}u(0,7,1.16,14,1.16),u(0,14,2.15,.52,2.05,1),u(5.8,14.87,23.3,1.184,1.26),u(-4.51,13.49,2.29,1.7,1.54,1),u(1.28,13.26,1.76,1.95,1.63,15),u(0,17.04,.607,3.44,.553),u(0,18.89,.23,.306,.21,3),u(17.37,15.566,.23,.25,.21,3),u(11.5,14.18,1.195,.291,1.49,1),u(11.5,11.35,.067,5.48,.063,1),u(11.5,8.423,.38,.46,.38,1)}function i(){const o=[[-3,-8],[6,-8],[-5,8],[1,8],[-8,2],[8,-2],[8,5]];for(let m=-8;m<=8;m++)for(let l=-8;l<=8;l++){if(Math.max(Math.abs(m),Math.abs(l))!==8)continue;const g=o.some(([c,p])=>c===m&&p===l);if(!g&&t()<.159)continue;const u=t(),s=12+19.85*m+(t()-.5)*2.3,y=18.88*l+(t()-.5)*2.1,x=11.3+t()*4.1,r=10.21+t()*4.37,a=g?89+t()*38:37+t()*43;if(g&&u<.59){for(const c of[-1,1]){const p=s+c*x*.31,h=a*(c<0?1:.874);d(p,h*.5-3,y,x*.495,h+6,r,0,u),d(p,h+1.22,y,x*.412,2.44,r*.941,15,u),d(p,h+2.531,y,x*.441,.215,r*.95,5,u),d(p,h+6.12,y,.32,7.15,.32),d(p,h+9.91,y,.369,.46,.352,3)}for(const c of[.47,.779])d(s,a*c,y,x*.19,3.8,r*.71,0,.97),d(s,a*c+1.87,y,x*.196,.159,r*.725,5,u)}else{const c=g||u>.53,p=c?.66:1;d(s,a*.5-3,y,x,a+6,r,c?12:0,u),d(s,a+1.784,y,x*p*.97,3.568,r*p*.94,15,u),(u>.48||g)&&d(s,a+3.71,y,x*p,.284,r*p,5,u),g?(d(s,a+7.708,y,x*.461,8,r*.481,12,u),d(s,a+17.658,y,.96,11.9,.961,14,u),d(s,a+24.12,y,.57,1.06,.57,3)):u<.183&&f(s,a+3.56,y,m%2===0)}}}return{home:v,service:b,distant:i}}const $0=2*Math.PI,Wn=(e,n,t)=>new fe(e,n,t),sa=(e,n,t,d)=>Wn(e.x+n,e.y+t,e.z+d),Et=(e,n,t,d)=>sa(e,t*Math.cos(n),d,t*Math.sin(n)),V2=[["Hẻm 12",.402,[[18.971,7.781,.87],[19.442,2.518,3.16],[15.034,7.331,2.28],[14.809,-3.758,3.21],[14.749,-12.09,2.97],[19.017,-13.68,2.81],[15.543,-10.91,2.31]]],...Wi.map(([e,n,t,d],v)=>[t>0?"Cát Lái · bờ sông":"Biên Hòa",d,Xi[v].map(([b,f])=>[e+t*$i,n+b,f-Xs.ground-$s])])];function C2(e,n){const[,t,d]=e,v=[],b=[],f=[],i=[],o=a=>Math.round(127*Math.min(1,Math.max(-1,a)));function m(a,c,p,h,w,k){v.push(a.x,a.y,a.z),b.push(o(c.x),o(c.y),o(c.z)),f.push(o(p),o(h),o(w),o(k))}const l=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,g=()=>l()-.5;let u=0;function s(a,c,p){let h=Wn(1,0,0);for(let w=0;w<a.length;w++){const k=a[Math.min(w+1,a.length-1)].clone().sub(a[Math.max(0,w-1)]).normalize();Math.abs(k.dot(h))>.99&&(h=Wn(0,0,1));const M=k.clone().cross(h).normalize();h=M.clone().cross(k).normalize();for(let S=0;S<p;S++){const F=$0*S/p,H=h.clone().multiplyScalar(Math.cos(F)).addScaledVector(M,Math.sin(F)),q=c[w]*(1+.054*Math.cos(5*F+w*.31)+.066*u*Math.sin(3*F+w*.65)),z=a[w].clone().addScaledVector(H,q),R=v.length/3;if(m(z,H,Math.sin(F),Math.cos(F),-.68-.32*u,Math.min(.87,.26+(z.y-t)*.61)),w){const U=S+1===p?R+1-p:R+1;i.push(R-p,U-p,R,U-p,U,R)}}}}function y(a,c){const p=Wn(0,1,0),h=12,w=Math.min(.37+.093*u,Math.abs(a.x+13.59)-.058);for(let k=0;k<h;k++){const M=c+k*$0/h,S=M+$0/h,F=Et(Wn(0,0,0),(M+S)*.5,1,0),H=v.length/3;m(sa(a,0,.035,0),p,0,0,-.21,.24),m(Et(a,M,w-.036,.014),p,0,0,-.21,.82),m(Et(a,S,w-.036,.014),p,0,0,-.21,.82),i.push(H,H+1,H+2);const q=.78+.19*Math.cos(k*7.79+u),z=.041+.013*Math.sin(M*7+.7);for(const R of[M+.009,S-.009]){const U=v.length/3;if(m(Et(a,R,w-.061,.006),F.clone().negate(),0,0,-.45,.31),m(Et(a,R,w-.054,z),p,0,0,-.45,q),m(Et(a,R,w-.007,z+.007),p,0,0,-.45,q),m(Et(a,R,w,.002),F,0,0,-.45,.32),R>M+.02)for(let Y=U;Y<U+3;Y++)i.push(Y-4,Y,Y+1,Y+1,Y-3,Y-4)}}}function x(a,c,p,h,w,k){const M=Math.cos(c),S=Math.sin(c),F=v.length/3,H=p*(.17+.12*l()),q=g()*.86,z=Wn(-h*M,1,-h*S).normalize(),R=Wn(-S,0,M);m(a,z,0,0,w,k*.61);for(let U=-1;U<=1;U++){const Y=Et(a,c,p*(.47+.11*g()),p*(.49*h+.16)+H*(U*q+.21*Math.abs(U))),C=z.clone().addScaledVector(R,-q-.51*U).normalize();m(Y.addScaledVector(R,H*U),C,U,.48,w,k)}m(Et(a,c,p,p*h),z.addScaledVector(Wn(M,0,S),.53).normalize(),0,1,w,k),i.push(F,F+1,F+2,F+1,F+4,F+2,F,F+2,F+3,F+2,F+4,F+3)}for(const[a,c,p]of d){const h=t>0,w=t<0;u=.5+.5*Math.sin(a*10.71+c*(w?2.82:0));const k=h?.031+u*.023:w?.116+u*.092:.143+u*.071,M=h?.64:w?2.14:2.23,S=Wn(a,w?t+Xs.ground+$s-.018:t,c),F=$0*l(),H=h?a>17?-.23:.23:w?a>0?-.46:.46:-.3,q=w?.55*g():h?.21*g():.6,z=[0,.064,.32,.56,.77,1].map(U=>sa(S,U*H+k*.23*g(),U*p,U*q+k*.23*g()));if(!w&&!h&&(z[1].x+=k*.33*Math.sin(F),z[2].z+=k*.36*Math.cos(F),y(S,F)),z.push(Et(z[5],F,M*.144,.33*M)),s(z,[1.58,1.17,1,.92,.85,.79,.017].map(U=>k*U),h?6:10),!h)for(let U=0;U<5;U++){const Y=U*2.4+F,C=k*(2.13+l());s([z[1],Et(S,Y,k*1.38,.069),Et(S,Y+.28,C*.83,.037),Et(S,Y+.31,C,-.016)],[k*.49,k*.46,k*.18,.006],5)}if(!h&&!w)for(let U=0;U<15;U++){const Y=Et(S,$0*l(),k*1.29+l()*.125,.024);for(let C=0;C<6;C++)x(Y,$0*l(),.039+.11*l(),.13+1.4*l(),.55*l(),.49)}const R=h?6:9;for(let U=0;U<R;U++){const Y=U/(R-1),C=2+3.44*Y,I=z[Math.floor(C)].clone().lerp(z[Math.ceil(C)],C%1),N=F+U*2.39996+g()*.67,_=Math.sin(N+F*.53+c*.81),X=M*(.5+.47*l())*(1-.39*Y)*(1+.29*_),J=(W,P,T,G)=>{const $=Et(W,P,T,G);if(w){const ee=Math.sign(a),L=($.x-a)*ee;L>.12&&($.x=a+ee*(.12+.17*Math.tanh((L-.12)/.17)))}return $},j=J(I,N+g()*.86,X*.38,p*(.134+.092*g())),B=h?.39:Math.max(.33,2.14-j.y)+l()*.59+.24*_,Z=J(j,N,X*.34,B),E=j.clone().lerp(I,.28),O=j.clone().lerp(Z,.24);s([I,E,O,Z],[k*.49,k*.34,k*.255,k*.135],h?4:6);for(const W of[-1,1]){const P=N+W*(.51+l()*.72),T=J(Z,P,X*(.47+.17*W*_),M*(.11+.32*l()));s([Z,T],[k*.166,k*.067],4);const G=h?3:4,$=l()*.77+.14;for(let ee=0;ee<G;ee++){const L=Z.clone().lerp(T,(ee+1)/G),A=P+ee*2.4+g(),V=J(L,A,M*(.13+.25*l()),M*(.04+.39*g()));s([L,V],[k*.061,.003],3);const D=h?7:14;for(let Q=0;Q<D;Q++){const ae=(Q+.14)/D,ne=L.clone().lerp(V,ae),te=A+(Q%2?1:-1)*(1.68-ae*.95+g()*.86),K=(h?.228:w?.425:.363)*(.46+.92*l())*(1+.135*_);x(ne,te,K,g()*.96-.33*ae,$+g()*.26,.53+.23*Y+.24*ae)}}}}}const r=new qt;return r.setAttribute("position",new rt(v,3)),r.setAttribute("normal",new m0(b,3,!0)),r.setAttribute("profile",new m0(f,4,!0)),r.setIndex(i),r.computeBoundingBox(),r.computeBoundingSphere(),r}function U2(e,n,t){const d=new At({glslVersion:C0,uniforms:n,side:In,vertexShader:`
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
  ${x1}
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
  }`}),v=t.filter(b=>b[0]==="canopy").map(b=>b.slice(1));for(const[b,f]of[["Cát Lái",0,v],...V2].entries()){if(!f[2].length)continue;const i=new Ce(C2(f,9087+b*17),d);i.name="Canopy · "+f[0],e.add(i)}}function E2(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=1536;const n=e.getContext("2d"),t=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[v,b]of t.entries())n.save(),n.translate(0,v*128),n.fillStyle=["#320f10","#042025","#041824","#211010"][v%4],n.fillRect(0,0,512,128),n.strokeStyle=n.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][v%4],n.lineWidth=4,n.strokeRect(5,6,502,116),n.font="800 76px Arial",n.textAlign="center",n.fillText(b,256,92,458),n.restore();const d=new j1(e);return d.anisotropy=4,d.colorSpace=wa,d}function O2(e,n,t){U2(e,n,t);const d=[],v=[];let b=47178;const f=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,i=(r,a,c,p,h,w,k,M=f())=>{d.push(r,a,c,M),v.push(p,h,w,k)},o=B2(i);function m(r,a,c,p,h){const w=f();i(r,a+.17,c,p+.14,.34,h+.14,1,w),i(r+p*.24,a+.94,c-.48,p*.31,1.56,h*.44,1,w);for(let k=0;k<2;k++){const M=r+p*.21+(k-.5)*1.06;i(M,a+2.051,c+.09,.943,.665,.75,9),i(M,a+2.409,c+.09,.994,.057,.801,1,w)}if(w>.31){const k=r+p*.3,M=c-.8,S=2+4.3*w;i(k,a+S*.5+1.68,M,.089,S,.089,1),i(k+.06,a+S+1.42,M,1.53,.132,.11,1),i(k,a+S+1.75,M,.149,.21,.151,3,w)}w>.45&&(i(r,a+.668,c+h*.46,p*.76,.83,.39,4,w),i(r,a+.668,c-h*.46,p*.79,.83,.39,4,w))}function l(r,a,c,p){m(r,a,c,6.85,6.34);const h=p>=40,w=h?r>0?-1:1:c>0?-1:1,k=h?3.43:3.165,M=f();function S(H,q,z,R,U,Y,C=1,I=M){const N=(k+z)*w;h?i(r+N,q,c-H*w,Y,U,R,C,I):i(r+H*w,q,c+N,R,U,Y,C,I)}o.home(r,a,c,6.85,6.34,p,M,S),i(r,a*.5,c,6.91,a,6.38,6,M);for(const H of[-1,1])S(2.98*H,a*.5,.32,.14,a,.15,2),S(3.04*H,a*.5,.18,.29,a,.34);const F=Math.min(7,Math.floor((a-.45)/2.781));for(let H=0;H<F;H++){const q=a-.91-H*2.781,z=f();if(S(0,q,.24,5.99,1.64,.22,7,z),S(0,q+.86,.39,6.1,.137,.82,1),z>.33){S(0,q-.57,.86,5.96,.116,.67,1),S(0,q-.13,1.14,5.91,.82,.035,8,z),S(0,q+.294,1.14,5.91,.057,.066);for(let R=-1;R<=1;R++)S(2.91*R,q-.13,1.14,.059,.87,.062);if(z>.61){const R=.57+1.52*(z*47.33%1);S((z>.82?-1:1)*R,q-.043,1.193,.54+.51*z,.674,.051,13,z)}}if(z<.48){const R=z<.25?1.67:-1.86;S(R,q+.23,.62,1.07,.61,.534,9,z),S(R,q-.099,.607,1.11,.066,.508,1,M),S(R+(R>0?.49:-.49),q-.375,.413,.049,.557,.061,1,M)}z>.69&&H>0&&S(-.94,q+.73,.75,3.59,.25,1.29,10,z)}if(p%4===1||p%7===2){const H=a<=24||M>.61,q=H?a+1.32:a-3.72,z=H?.3:1.43;for(const R of[-2.13,2.13])S(R,q-.35,z,.115,2.46,.17,1);S(0,q,z+.18,5.62,1.405,.24,11,((p*5+3)%12+.5)/12)}}let g=0;for(const[r,a,c,p]of t)r==="rimRoof"&&l(a,c,p,g++);function u(r,a,c,p,h,w=!1){const k=f(),M=h>39;if(i(r,h*.5-3,a,c,h+6,p,0,k),o.service(r,a,c,p,h,k),M||w){if(i(r+c*.37,h*.51,a,c*.35,h*1.05,p*.49,1,k),i(r,h+1.8,a,c*.86,3.96,p*.81,0,k),i(r,h+3.9,a,c*.9,.23,p*.84,k>.52?5:1,k),k>.46)for(const S of[-1,1])i(r+S*c*.415,h*.51,a-p*.505,.34,h*1.021,.39,1,k),i(r+S*c*.44,h*.51,a+p*.505,.39,h*1.021,.39,1,k);if(w){for(let S=0;S<3;S++){const F=.68-S*.16;i(r,h+7+S*5.99,a,c*F,6,p*F,0,k),i(r,h+10+S*5.99,a,c*F+.24,.25,p*F+.24,5,k)}i(r,h+27,a,.32,10,.32,1,k),i(r,h+32.3,a,.37,.46,.37,3,k)}else m(r,h+4,a,c*.78,p*.74)}else m(r,h,a,c,p)}for(let r=-10;r<=12;r++)for(let a=-10;a<=10;a++){const c=10.65*r+1.6*(f()-.5),p=10.65*a+1.7*(f()-.5);if(c>-81&&c<89&&p>-59&&p<60)continue;const h=Math.max(Math.abs(c-6)*.77,Math.abs(p)),w=h>79,k=w&&(r===2&&a===8||r===-10&&a===1||r===-1&&a===-9||r===9&&a===-8);if(!k&&w&&f()<.49)continue;const M=k?65:Math.floor((w?13:4)+(w?10:11)*f()**1.5)*2.81;u(c,p,6.2+3.7*f(),6.7+3.3*f(),M,k)}o.distant();const s=new ao().copy(new wt);s.setAttribute("block",new vn(new Float32Array(d),4)),s.setAttribute("span",new vn(new Float32Array(v),4)),s.instanceCount=d.length/4;const y=new At({glslVersion:C0,uniforms:{...n,roofPrint:{value:E2()}},vertexShader:`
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
   }`}),x=new Ce(s,y);return x.name="Saigon · Distant wards",x.frustumCulled=!1,x.renderOrder=2,e.add(x),x}const{sin:S0,cos:vo,hypot:hs}=Math,pi=[7,"e3ba88"],ms=[9,"fff2dd"],vs=[12,"142326"],N1=[12,"ec4533"],gs=[[7,"326669"],[7,"953832"],[7,"c6954a"],pi,[7,"344464"]];function H2(){const n=new Float32Array(98304),t=new Int8Array(4*32768),d=new Uint8Array(4*32768),v=new Int8Array(4*32768),b=new it,f=new wt,i=new Map,o=new Ge,m=new Qs,l=new fe(0,1,0),g=new fe,u=new Wt,s=new fe,y=new fe,x=new fe,r=new fe;let a=0;const c=L=>Math.round(255*Math.sqrt(Math.min(1,L/1.125)));function p(L,A,V,D,Q,ae,ne,te,K){const[se,ie,re=0]=typeof A=="string"?Qn[A]:A;b.set("#"+ie);const oe=c(b.r),me=c(b.g),ge=c(b.b);o.compose(x.set(V,D,Q),u,r.set(ae,ne,te)),m.getNormalMatrix(o);const{position:we,normal:Ve}=L.attributes;for(let ve=0;ve<L.groups.length;ve++){if(!(K&1<<ve))continue;const{start:Pe,count:Te}=L.groups[ve];if(a+Te>32768)throw Error("Alley detail exceeds geometry budget");for(let Ze=Pe;Ze<Pe+Te;Ze++){const ct=L.index.array[Ze];s.fromBufferAttribute(we,ct).applyMatrix4(o),y.fromBufferAttribute(Ve,ct).applyNormalMatrix(m);const nt=4*a;n[a*3]=s.x,n[a*3+1]=s.y,n[a*3+2]=s.z,t[nt]=Math.round(127*y.x),t[nt+1]=Math.round(127*y.y),t[nt+2]=Math.round(127*y.z),d[nt]=oe,d[nt+1]=me,d[nt+2]=ge,d[nt+3]=se,v[nt]=v[nt+1]=v[nt+3]=-1,v[nt+2]=Math.round(100*re),a++}}}const h=1,w=2,k=4,M=8,S=16,F=32,H=S|F,q=63;function z(L,A,V,D,Q,ae,ne,te=0,K=q){u.setFromAxisAngle(g.set(1,0,0),te),p(f,L,A,V,D,Q,ae,ne,K)}function R(L,[A,V,D],[Q,ae,ne],te,K=8,se=1,ie=7){const re=K+":"+se;i.has(re)||i.set(re,new tt(se,1,1,K)),g.set(Q-A,ae-V,ne-D);const oe=g.length();u.setFromUnitVectors(l,g.normalize()),p(i.get(re),L,(Q+A)/2,(ae+V)/2,(ne+D)/2,te,oe,te,ie)}const U=(L,A,V,D,Q,ae,ne,te)=>R(L,[A,V,D],[A,V+ae,D],Q,ne,te);function Y(L,A,V,D,Q){const ae=(ne,te,K,se,ie=18)=>R(ne,[L+te,A,V],[L+te+se,A,V],D*K,ie,1,3);ae("black",0,1,.012),ae("brass",.011,.93,.005),ae(ms,.015,.84,.003);for(let ne=-6;ne<=6;ne++){const te=ne*.36;z(ne>4?N1:vs,L+.019,A+.7*D*vo(te),V+.7*D*S0(te),.003,D*(ne%2?.148:.225),D*.047,te,q^w)}z(N1,L+.022,A+D*.25*vo(Q),V+D*.25*S0(Q),.004,D*.8,D*.061,Q),ae("black",.02,.097,.006,8)}for(let L=0;L<4;L++){const A=-13.622+8.847*L,V=15.295;z("rust",V-.091,1.903,A,.214,.022,.378),z("black",V,1.692,A,.009,.335,.276),z(L%2?"cream":"bluePaint",V+.006,1.692,A,.009,.324,.264),Y(V+.01,1.736,A,.096,[.45,-1.27,1.52,-.52][L]),z("black",V+.012,1.588,A,.008,.064,.191);for(let D=-2;D<=2;D++)z(D===2?N1:"ivory",V+.017,1.588,A+.032*D,.004,.038,.023),z("black",V+.02,1.59+.006*S0(D*4+L),A+.032*D,.003,.005,.014);for(const D of[-1,1])R("metal",[V-.019,1.522,A+D*.142],[V-.019,1.599,A+D*.142],.013),z("metal",V+.003,1.47,A+D*.079,.011,.036,.077),R("black",[V-.087,1.416,A+D*.051],[V-.087,1.365,A+D*.051],.026,6),R(D===1?"copper":"rubber",[V-.087,1.371,A+D*.051],[V-.165,1.26,A+D*.038],.011,5);U("metal",15.097,1.236,A,.1,.037,10),U("metal",15.097,1.986,A,.1,.037,10)}for(const L of[-12.29,-6.3,-1.127,4.186,13.033]){R("metal",[15.683,2.742,L-1.698],[15.683,2.742,L+1.698],.021,8);for(let V=-5;V<=5;V++){const D=L+.306*V,Q=(V+5)%3?"maroon":pi,ae=.012*S0(V+L),ne=V===5?S:V===-5?F:0;z(Q,15.683+.018,2.673+ae,D,.015,.16-2*ae,.306,0,h|w|ne);for(const te of[-1,1]){const K=.027+ae,se=te*Math.atan2(K,.152),ie=hs(.152,K);z(Q,15.683+.018,2.595+ae*2-K*.5,D+te*.076,.015,.075,ie,se,h|w|M|(te*V===5?ne:0)),z("linen",15.683+.027,2.563+ae*2-K*.5,D+te*.076,.004,.01,ie,se,h)}}}const C=1.2445,I=14.708,N=5.324;z("rubber",I,C+.014,N,.229,.028,.307),z("green",I,C+.049,N,.212,.049,.284),z("green",I,C+.133,N,.158,.174,.158),R("paint",[I-.083,C+.182,N],[I+.081,C+.182,N],.129,20),Y(I+.08,C+.182,N,.12,-2.14),U("brass",I,C+.301,N,.03,.031),U("metal",I,C+.33,N,.084,.051,18,1.64),U("black",I,C+.38,N,.129,.002,18),U("metal",I,C+.382,N,.112,.001,18);for(let L=0;L<3;L++){const A=13.428+.206*L,V=14.708-.038*vo(L*2);U(ms,V,C,A,.084,.013,12),U("cream",V,C+.013,A,.045,.077,12,.91),U("oil",V,C+.09,A,.037,.02,12),U("metal",V,C+.11,A,.065,.006,14),U(L===2?"copper":"metal",V,C+.116,A,.048,.063,14),U("brass",V,C+.179,A,.054,.008,14),U("black",V,C+.187,A,.017,.014),z("metal",V+.066,C+.162,A,.048,.008,.022)}for(const L of[-1,1]){for(let A=0;A<5;A++){const V=-1.127+L*(.789+.024*S0(9*A)),D=14.681+.011*vo(A);z(gs[A],D,C+.03+.06*A,V,.283,.06,.522),z("navy",D+.141,C+.032+.06*A,V,.004,.009,.479),z("linen",D+.145,C+.03+.06*A,V+.138*L,.005,.06,.033)}for(let A=0;A<3;A++){const V=14.695+.041*S0(A*4),D=-1.127+L*(.114+A*.134);U("wood",V,C,D,.027,.181,8),U(gs[L+1+A],V,C+.006,D,.056,.129+.017*A,10,.74)}}for(const[L,A]of[[-10,"bluePaint"],[0,"maroon"],[10,"cream"]]){const V=L===0?.59:1,D=L+(L===0?2.452:2.216),Q=(ne,te,K,se,ie,re,oe=0)=>z(ne,te,K,D+oe*V,se,ie,re*V,0,q^h);Q("rust",19.973,1.745,.064,.473,.358),Q("black",19.929,1.746,.047,.443,.324),Q(A,19.891,1.746,.046,.438,.307),Q("metal",19.925,1.989,.15,.022,.389),Q("black",19.863,1.851,.014,.141,.256);for(let ne=-2;ne<=2;ne++)Q("metal",19.854,1.851+.026*ne,.008,.009,.216);for(let ne=0;ne<3;ne++){const te=1.705-.067*ne,K=D-.092*V;R("brass",[19.872,te,K],[19.847,te,K],.026,6,1,3),R("ivory",[19.848,te,K],[19.838,te,K],.017,6,1,3),Q("midnight",19.861,te,.018,.052,.179,.035),Q("paper",19.851,te,.005,.04,.161,.035),Q("black",19.847,te,.004,.006,.087+.019*ne,.051-.006*ne)}const ae=L===-10?2.326:2.714;R("metal",[19.959,1.992,D],[19.959,ae-.07,D],.018,6),R("metal",[19.959,ae-.079,D],[19.959,ae+.005,D-.078],.018,6),R("metal",[19.959,ae,D-.069],[19.959,ae,L+1.836],.018,6);for(const ne of[2.06,ae-.138])z("rust",19.973,ne,D,.079,.03,.061)}const _=a,X=[11,"aaa999",.67],J=[4,"756b62",.58],j=[1,"817e76"],B=[1,"9d9a95"],Z=[1,"999386"],E=[12,"c3975e",.41],O=h|w|k;function W(L,A,V,D,Q,ae,ne){const te=Math.atan((Q-V)/(D-A));u.setFromAxisAngle(g.set(0,0,1),te),p(f,L,(A+D)/2+.005*S0(te),(V+Q)/2-.005*vo(te),ae,hs(D-A,Q-V),.01,ne,k)}for(const L of[!1,!0]){const A=L?15.694:18.636,V=L?1:-1;for(let D=0;D<(L?30:27);D++){const Q=D-14.5,ae=D%7===3?Z:"stone",ne=D===0&&L?-14.92:Q-.499,te=Q+.499;W("ash",A+V*.094,.009,A+V*.137,0,(ne+te)/2,te-ne);const K=(se,ie)=>{W(ae,A-V*.101,.0315,A-V*.076,.006,se,ie),W(D%5?B:j,A-V*.076,.006,A+V*.071,.0025,se,ie),W(j,A+V*.071,.0025,A+V*.094,.009,se,ie)};if(D%3!==1){K((ne+te)/2,te-ne);continue}for(const se of[-1,1])K(Q+se*.408,.182),z(D%4?"metal":J,A+se*.083,.013,Q,.022,.026,.634,0,O|H),z(J,A,.012,Q+se*.289,.144,.024,.055,0,k|H),z(X,A-se*.039,.0249,Q+se*.289,.039,.002,.012,0,k)}}const P=a;for(const L of[-6.6,-3.4,3.4,6.6]){const A=L<0?"bluePaint":"green";z("rust",19.907,1.439,L,.183,.038,1.673,0,q^h),z(X,19.822,1.435,L,.022,.041,1.689,0,q^h),z(J,19.909,2.682,L,.18,.047,1.67,0,q^h),z(A,19.824,2.662,L,.026,.069,1.69,0,q^h);for(const V of[-1,1]){const D=L+V*.688;z("rust",19.85,1.495,D,.066,.083,.052,0,q^M),z(X,19.833,1.527,D,.024,.137,.021,0,q^M),R("brass",[19.827,1.492,D],[19.812,1.492,D],.013,6,1,3)}}const T=a;for(const L of[-10,0,10]){z(J,19.929,.026,L,.115,.004,3.55,0,k|h|w|H);for(const A of[-1,1]){z(X,19.929+A*.039,.0289,L,.015,.002,3.55,0,k);const V=L+A*1.844;z("black",19.86,1.483,V+A*.084,.063,2.915,.031,0,q^h),z(X,19.84,1.483,V+A*.099,.033,2.915,.017,0,q^h),z(J,19.866,.223,V+A*.13,.095,.396,.046,0,q^h),z(L===0?"copper":E,19.837,.461,V+A*.12,.052,.08,.065,0,q^h);for(const D of[.078,.376])R("metal",[19.83,D,V+A*.13],[19.812,D,V+A*.13],.016,6,1,3)}}const G=a;for(const L of[-14.809,-5.191,-4.809,4.809,5.191])z("concrete",19.912,3.879,L,.169,.512,.192,0,w|H),z("stone",19.907,3.628,L,.188,.074,.221,0,q^h),z("stone",19.784,4.081,L,.432,.109,.231,0,w|M|H),z(J,19.821,3.747,L,.018,.149,.156,0,q^h),z(J,19.64,4.018,L,.135,.018,.156,0,q^k),R("rust",[19.854,3.705,L],[19.608,4.041,L],.042,6,1,1);const $=[11,"bcb192",.75];z("midnight",19.923,2.222,5,.154,.424,.141),z("paint",19.835,2.222,5,.024,.401,.135);for(let L=-1;L<=1;L++)z(vs,19.82,2.286+L*.034,5,.007,.012,.093);for(const L of[-1,1]){const A=5+L*.033;R(L>0?"copper":"metal",[19.917,1.416,A],[19.917,2.015,A],.023,8,1,1),R(L>0?"copper":"metal",[19.917,2.432,A],[19.917,4.14,A],.023,8,1,1)}for(const L of[1.566,1.924,2.514,3.128,3.79,4.118])z("rubber",19.969,L,5,.062,.046,.124,0,q^h),z($,19.913,L,5,.056,.026,.132,0,q^h);const ee=new qt;return ee.userData.spans={fittingsEnd:_,drainsEnd:P,windowsEnd:T,doorsEnd:G},ee.setAttribute("position",new yt(n.slice(0,3*a),3)),ee.setAttribute("normal",new yt(t.slice(0,4*a),4,!0)),ee.setAttribute("tint",new yt(d.slice(0,4*a),4)),ee.setAttribute("params",new yt(v.slice(0,4*a),4)),ee.computeBoundingBox(),ee.computeBoundingSphere(),ee}function G2(){const e=[],n=[],t=[],d=[];let v=1,b=0,f=0;const i=new Map;function o(r,a,c,p,h,w,k){let M=i.get(r);M||(M=new it("#"+r).toArray().map(q=>Math.round(255*Math.sqrt(q/1.125))),i.set(r,M));const S=new fe(...h).sub(new fe(...p)),F=new fe(...k).sub(new fe(...p)),H=S.cross(F).normalize().multiplyScalar(127);for(const[q,z,R]of[p,h,w,p,w,k])e.push(b+v*q,z,f+v*R),n.push(Math.round(v*H.x),Math.round(H.y),Math.round(v*H.z),0),t.push(...M,c>.4?11:9),d.push(-1,-a,Math.round(c*100),-1)}const m="242d36",l="98a4ae",g="070c11",u="e2d7bc";function s(r,a,c,p,h,w,k=4,M=.13){const S=a-h/2,F=a+h/2,H=c-w/2,q=c+w/2;o(r,k,M,[S,H,p],[F,H,p],[F,q,p],[S,q,p])}function y(r,a,c){const p=(a+(c-1)*.5-6.5)*.032,h=.313+r*.032,w=.0158*c-.002,k=.013,M=r===0&&a===0?.826:.819,S=r===0&&a===0?"ec6631":a===13&&r===2?"3f7a7c":r===3?"344451":"1c252d",F=[[-1,1],[1,1],[1,-1],[-1,-1]],H=F.map(([z,R])=>[p+z*(w-.0025),M+.005,h+R*(k-.002)]),q=F.map(([z,R])=>[p+z*w,.8157,h+R*k]);o(S,4,.05,...H);for(let z=0;z<4;z++){const R=(z+1)%4;o(S,4,.05,q[z],q[R],H[R],H[z])}if(c===1){const z=M+.0052,R=p-.008,U=R+.004+a%3*.001;o(u,4,0,[R,z,h-.004],[U,z,h-.004],[U,z,h-.006],[R,z,h-.006])}}for(v of[1,-1]){f=10-v*3.937;for(b of[21.48,23.14,24.8,26.46]){for(let a=0;a<4;a++)for(let c=0;c<14;){const p=a===3&&c===4?6:1;y(a,c,p),c+=p}for(const a of[-1,1])s(m,a*.459,1.214,.012,.018,.55),s(l,a*.45,1.214,.013,.0016,.537,3,.78),s(m,0,1.214+a*.265,.012,.908,.019);s("111820",0,.933,.004,.722,.021);for(let a=0;a<40;a++)s("59616b",-.344+.008*a,.933,.0045,.002,.009,3,.62);for(let a=0;a<5;a++)s("77828b",.22+.027*a,.933,.0045,.015,.004,3,.6);const r=.592;for(const a of[-1,1]){s(m,r+a*.095,1.08,.137,.014,.558),s(l,r+a*.102,1.08,.1375,.002,.555,3,.72);for(const c of[.817,1.059,1.344])s(l,r+a*.095,c,.138,.008,.008,3,.79),s(g,r+a*.095,c,.1384,.004,.002)}s(g,r,1.304,.137,.159,.071);for(let a=0;a<13;a++)s(l,r-.07+a*.007,1.306,.138,.002,.045,3,.71);for(const a of[1.293,1.313])s(l,r+.047,a,.138,.046,.014,3,.75),s(g,r+.047,a,.139,.041,.01),s("bd6233",r+.047,a,.14,.034,.003);for(const a of[0,1]){const c=.952+a*.211,p=h=>[r+.0725*Math.cos(h*Math.PI/12),c+.0725*Math.sin(h*Math.PI/12),.161];for(let h=0;h<24;h+=2)o(g,6+a,.05,[r,c,.161],p(h),p(h+1),p(h+2))}}}const x=new qt;return x.setAttribute("position",new rt(e,3)),x.setAttribute("normal",new m0(n,4,!0)),x.setAttribute("tint",new U0(t,4)),x.setAttribute("params",new m0(d,4)),x.computeBoundingBox(),x.computeBoundingSphere(),x}const _2=`// Projected solid angle of the nearest display in each row. The partitions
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

`,W2=`// Physical display overlay on existing program canvases. The dielectric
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
`,X2={alloy:[11,"cad3c7",.69],ink:[9,"0e151b"],cable:[9,"168fbd"],shell:[12,"738a91",.32],fiber:[9,"fca43a"],cold:[12,"1b6683",.1]};function $2([e,n,t=0,d=0]){return[...new it("#"+n).toArray().map(b=>Math.round(255*Math.sqrt(b/1.125))),e,Math.round(100*t),-1-d]}const Y2=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],Z2={a:[0,.04,.04,.008],g:[0,0,.04,.008],d:[0,-.04,.04,.008],b:[.02,.02,.008,.032],c:[.02,-.02,.008,.032],e:[-.02,-.02,.008,.032],f:[-.02,.02,.008,.032]};function K2(){const n=new Float32Array(189e3),t=new Int8Array(4*63e3),d=new Uint8Array(4*63e3),v=new Int8Array(4*63e3),b={};let f=0,i=0,o=0,m=1;function l(r,a,c,p,h){const w=c[0]-a[0],k=c[1]-a[1],M=(c[2]-a[2])*m,S=p[0]-a[0],F=p[1]-a[1],H=(p[2]-a[2])*m,q=k*H-M*F,z=M*S-w*H,R=w*F-k*S,U=127/Math.sqrt(q*q+z*z+R*R),Y=b[r]??(b[r]=$2(X2[r]||Qn[r]));for(const C of[a,c,p,a,p,h]){const I=f*3,N=f++*4;n[I]=i+C[0],n[I+1]=C[1],n[I+2]=o+C[2]*m,t[N]=Math.round(q*U),t[N+1]=Math.round(z*U),t[N+2]=Math.round(R*U),d[N]=Y[0],d[N+1]=Y[1],d[N+2]=Y[2],d[N+3]=Y[3],v[N]=-1,v[N+1]=r==="alloy"?-3:r==="shell"?-4:r==="cable"||r==="fiber"?-5:-1,v[N+2]=Y[4],v[N+3]=Y[5]}}function g(r,a,c,p,h,w,k=0){const M=[a-h/2,c-w/2,p],S=[a+h/2,c-w/2,p],F=[S[0],c+w/2,p],H=[M[0],F[1],p];if(l(r,M,S,F,H),!k)return;const q=p-k,z=[M[0],M[1],q],R=[S[0],S[1],q],U=[F[0],F[1],q],Y=[H[0],H[1],q];l(r,M,z,R,S),l(r,S,R,U,F),l(r,F,U,Y,H),l(r,H,Y,z,M)}function u(r,a,c,p,h,w){let k;for(let M=0;M<=6;M++){const S=Math.PI*M/6,F=Math.cos(S),H=Math.sin(S),q=[];for(let z=0;z<5;z++){const R=z*Math.PI*.4,U=w+p*Math.cos(R);q.push([a+p*Math.sin(R),c+F*U,h+H*U])}if(k)for(let z=0;z<5;z++){const R=(z+1)%5;l(r,k[z],k[R],q[R],q[z])}k=q}}function s(r){for(const p of[.083,.135,.17]){let h,w;for(let k=0;k<=20;k++){const M=Math.PI*k/10,S=Math.cos(M),F=Math.sin(M),H=[S*p,2.524+F*p,.082],q=[S*(p+.005),2.524+F*(p+.005),.082];k&&l("alloy",h,w,q,H),h=H,w=q}}for(const p of[-1,1])g("metal",p*.06,2.524,.086,.007,.38,.006),g("black",p*.06,2.524-.187,.087,.022,.032,.094),g("black",p*.06,2.524+.187,.087,.022,.032,.094);g("midnight",-.286,2.524,.015,.154,.154,.029);for(let p=0;p<2;p++){const h=-.286+m*(p-.5)*.063;for(const w of Y2[p?r%10:Math.floor(r/10)]){const[k,M,S,F]=Z2[w];g("ivory",h+m*k,2.524+M,.017,S,F)}}const c=.281;g("black",c,2.524,.017,.124,.144,.034);for(let p=0;p<5;p++)g(p===4?"mustard":"alloy",c,2.524-.046+.023*p,.019,.072,.009)}function y(r,a){const c=.282+r*.173;for(let M=0;M<6;M++){const S=c-.042+.016*M;for(const F of[-.254,-.039])l(M===5?"alloy":"shell",[F-.101,S,.051],[F+.101,S,.051],[F+.101,S+.008,.066],[F-.101,S+.008,.066])}g("metal",-.146,c,.069,.012,.106,.018),g("alloy",.101,c,.079,.011,.112,.041),g("ink",.241,c+.046,.042,.21,.026,.003);const p=(a*17+r*31)%61+2;for(let M=0;M<6;M++)g(p&1<<M?"paper":"shell",.155+.025*M,c+.046,.0424,M%2?.009:.017,.018);g(r%4===0?"orange":"cream",.318,c+.046,.0424,.033,.018);const h=r%2===1,w=.1685+.049*((r>>1)%4),k=(a+(r>>1))%3===0?"fiber":"cable";g("black",w,c-.045,.055,.054,.045,.016),g("alloy",w,c-.045,.068,.032,.029,.014),g(k,w,c-.045,.096,.019,.019,.029),h&&u(k,w,c-.045-.0865,.006,.095,.0865)}for(const r of[-1,1]){o=-10+r*2.758,m=-r;for(let a=0;a<5;a++){i=21.43+1.11*a;const c=a+1+(r===1?5:0);s(c);for(let p=0;p<12;p++)y(p,c);for(const p of[-.47,.47])g("shell",p,1.454,.021,.021,2.714,.036);g("black",0,.129,.031,.751,.104,.051);for(let p=0;p<12;p++)g("metal",-.318+p*.057,.129,.034,.03,.052)}}if(f>63e3)throw Error("Edge cabinet triangle budget exceeded");const x=new qt;return x.setAttribute("position",new yt(n.subarray(0,3*f),3)),x.setAttribute("normal",new yt(t.subarray(0,4*f),4,!0)),x.setAttribute("tint",new yt(d.subarray(0,4*f),4)),x.setAttribute("params",new yt(v.subarray(0,4*f),4)),x.computeBoundingBox(),x.computeBoundingSphere(),x}const bs=[1,.86,.73];function Q2(){let e=0,n=0,t=0,d=0,v=0,b=.6,f=9,i=0;function o(m){n=t=d=v=0,b=m}return{reset(){e=0,f=9,i=0,o(.6)},step(m,l){return l?(!(m>0)||m>.12||(i=Math.max(0,i-m),b>0?b-=m:(n+=m,v++,t+=m>.024,d+=m<.019,n>=1.15&&v>=18&&(t>v*.08&&t>=3&&e<2?(i>0&&(f=Math.min(36,f*1.5)),e++,i=0,o(1.35)):e&&d>v*.97&&n>=f?(e--,i=5,o(2)):(d<=v*.97||!e)&&o(0)))),bs[e]):(this.reset(),1)}}}const Ko=96,go=4,wn=Math.sqrt(54)+.001;function J2({lights:e,events:n}){if(e.length>Ko)throw Error("Practical light budget exceeded");const t=new Float32Array(4*Ko),d=new Float32Array(3*Ko),v=new Float32Array(4*Ko/go),b=new Uint32Array(16384*4);let f=0;function i(){const z=R=>Math.max(0,Math.min(127,Math.floor(R/3)));b.fill(0);for(let R=0;R<e.length;R++){const U=t[4*R]+132,Y=t[4*R+2]+96,C=z(U-wn),I=z(U+wn),N=z(Y-wn),_=z(Y+wn);for(let X=N;X<=_;X++)for(let J=C;J<=I;J++){const j=Math.max(J===0?-1/0:3*J-U,J===127?-1/0:U-3*(J+1),0),B=Math.max(X===0?-1/0:3*X-Y,X===127?-1/0:Y-3*(X+1),0);j*j+B*B<=wn*wn&&(b[4*(X*128+J)+(R>>5)]|=1<<(R&31))}}f++}const o=e.slice(),m=Uint8Array.from(e,(z,R)=>R),l=new Uint8Array(e.length);function g(z,R,U=0,Y=1){t[4*z]=R[0],t[4*z+1]=R[1],t[4*z+2]=R[2],t[4*z+3]=R[6],d[3*z]=(R[3]+U*.86)*Y,d[3*z+1]=R[4]*(1-U*.89)*Y,d[3*z+2]=R[5]*(1-U*.98)*Y}function u(z,R){let U=1/0,Y=-1/0,C=1/0,I=-1/0;for(let X=z;X<R;X++){const[J,,j]=o[m[X]];U=Math.min(J,U),Y=Math.max(J,Y),C=Math.min(j,C),I=Math.max(j,I)}if(R-z<=go){const X=z/go*4;v[X]=U-wn,v[X+1]=C-wn,v[X+2]=Y+wn,v[X+3]=I+wn;for(let J=z;J<R;J++){const j=m[J];l[j]=J,g(J,o[j])}return}const N=Y-U>I-C?0:2;m.subarray(z,R).sort((X,J)=>o[X][N]-o[J][N]||X-J);const _=z+go*Math.ceil((R-z)/(2*go));u(z,_),u(_,R)}const s=n.filter(z=>z[0]==="courtLight").map(z=>z.slice(1)),y=n.filter(z=>z[0]==="highCourtLight").map(z=>z.slice(1));let x=!1;const r=n.filter(z=>z[0]==="careLight").map(z=>z.slice(1)),a=e.map((z,R)=>z[0]>30?R:-1).filter(z=>z>=0),c=a.slice(s.length).sort((z,R)=>e[R][0]-e[z][0]);if(a.length<Math.max(s.length,y.length)+r.length)throw Error("Missing replacement light slots");const p=n.filter(z=>z[0]==="streetLamp").map(z=>z.slice(1)),h=e.map((z,R)=>z[0]<2?R:-1).filter(z=>z>=0).sort((z,R)=>e[z][0]-e[R][0]);if(h.length<p.length)throw Error("Missing street light slots");let w=1,k=!1,M=!1;const S=n.filter(z=>z[0]==="metroLight").map(z=>z.slice(1));if(S.length>e.length)throw Error("Metro fixture budget exceeded");let F=!1;function H(){u(0,e.length),i()}H();function q({x:z,y:R=0,z:U},Y,C,I,N=0){if(U>180&&S.length){if(!F){F=!0;for(let Z=0;Z<S.length;Z++)o[Z]=S[Z];H()}return}if(F){F=!1;for(let Z=0;Z<S.length;Z++)o[Z]=e[Z];k=!(z<1&&U>19)}const _=z<1&&U>19,X=_&&R>5.5&&R<17&&z>=-30&&z<-7.6&&U>27.5&&U<44.5,J=Math.max(0,Math.min(1,(24-z)/5,(z+2)/6,(U+14)/6,(20-U)/6)),j=J>0;let B=_!==k||j!==M||X!==x;if(B){k=_,M=j,x=X;for(let Z=0;Z<Math.max(s.length,y.length);Z++)o[a[Z]]=_&&(X?y[Z]:s[Z])||e[a[Z]];r.forEach((Z,E)=>{o[c[E]]=j?Z:e[c[E]]})}for(let Z=0;Z<p.length;Z++){const E=p[Z],O=h[Z],W=N>0&&z>E[0]-14?E:e[O];o[O]!==W&&(B=!0,o[O]=W)}B&&H();for(let Z=0;Z<p.length;Z++){const E=p[Z],O=h[Z];o[O]===E&&g(l[O],E,0,N*Math.min(1,(z-E[0]+14)/6))}w+=((Y.voice===!1?0:1)-w)*(I?1:1-Math.exp(-C*9)),j&&r.forEach((Z,E)=>g(l[c[E]],Z,E===1?1-w:0,J))}return{positions:t,power:d,bounds:v,cells:b,get revision(){return f},update:q}}const ui=new Set(["number1","number2","number3","number4","number5","number6","damp","stain","club-club","market-menu","market-sen","work-smr","work-micro","work-pv","work-turbine"]),ec=new Set([...ui,"mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),tc=(e,n)=>"./prints/"+e+"-"+n+".webp";function nc(e,n=640){const t=document.createElement("canvas");t.width=Math.min(640,Math.max(256,n)),t.height=Math.round(t.width*252/640);const d=t.getContext("2d");t.width!==640&&d.scale(t.width/640,t.height/252);let v;function b(f,{state:i}={}){var a;const o=e.startsWith("run-copper"),m=e==="run-spur"||e==="run-back",l=i!=null&&i.relays?yr(i):"house",g=e.slice(-1),u=m||(o?(a=i==null?void 0:i.relays)==null?void 0:a.has(g):!!l),s=m?"NHÀ TRỰC":o?"H-3   /   "+g:"H-3   ·   "+wr[l].toUpperCase(),y=m?"BANK  1    /    CONTROL":o?u?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":i!=null&&i.answered?"MẸ NGHE RỒI":u?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(v===s+y)return!1;v=s+y;const x=u?"#72ffe5":"#ff965b";d.fillStyle="#071c21",d.fillRect(0,0,640,252),d.lineWidth=6,d.strokeStyle=x,d.strokeRect(10,10,620,232);function r(c,p,h,w,k,M){d.fillStyle=k,d.font="bold "+h+"px Arial",d.textAlign="center",d.fillText(w,c,p,M)}return m&&r(100,167,122,e==="run-back"?"→":"←",x,136),r(m?390:320,125,m?83:76,s,"#f5f4d9",m?432:562),r(m?390:320,201,44,y,x,m?425:558),!0}return b(),{canvas:t,update:b,fullWidth:640}}const{sin:Re,cos:It,PI:l1,abs:bo,floor:hn}=Math,un=l1*2,r0=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),Y0=e=>String(hn(e)).padStart(2,"0"),dn="#08151c",Fe="#8af4cf",kn="#65caff",Gt="#fa537d",De="#ffc266",je="#f3ebd6",bt="#87abb1",D1=["laser","mill","print","repair","matter"],oc=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function ac(e,n=1/0){if(/^run-(spur|back|voice|copper[ABC])$/.test(e))return nc(e,n);const t=/^run-([0-9]|1[0-5])$/.exec(e),d=e.startsWith("link-neon-m"),v=e==="club-screenOS",b=e==="club-screenFlow",f=v?ss("ident-os",228):d?ss("ident-net",145):null,i=e.startsWith("fab-")?D1.indexOf(e.slice(4)):-1;if(!d&&!t&&!v&&!b&&i<0)return null;const o=t?Number(t[1]):-1,m=document.createElement("canvas"),l=m.getContext("2d",{alpha:!1}),g=640,u=i>=0?400:b?698:v?364:350,s=v?960:g;m.width=Math.min(s,Math.max(256,n)),m.height=Math.round(m.width*u/g),l.scale(m.width/g,m.height/u);const y="ui-monospace,Menlo,Consolas,monospace",x="Arial, sans-serif",r=(E,O,W,P,T)=>{l.fillStyle=E,l.fillRect(O,W,P,T)};function a(E,O,W,P,T=15,G=640,$="left",ee=y){l.font="bold "+T+"px "+ee,l.fillStyle=E,l.textAlign=$,l.fillText(O,W,P,G)}function c(E,O,W,P,T=0){l.beginPath(),l.arc(O,W,P,0,un),T?(l.strokeStyle=E,l.lineWidth=T,l.stroke()):(l.fillStyle=E,l.fill())}function p(E,O,W=0){l.beginPath();for(const[P,T]of O)l.lineTo(P,T);W?(l.lineWidth=W,l.strokeStyle=E,l.stroke()):(l.fillStyle=E,l.fill())}const h=(E,O,W,P)=>p(E,Array.from({length:W+1},(T,G)=>P(G/W,G)),O),w=(E,O,W,P,T,G,$)=>h(E,2,48,ee=>[O+P*It(G+($-G)*ee),W+T*Re(G+($-G)*ee)]);function k(E,O,W,P){const T=l.createLinearGradient(0,W,0,W+P);T.addColorStop(0,E),T.addColorStop(1,O),r(T,0,W,g,P)}function M(E,O,W,P,T=23){for(let G=0;G<W;G+=T)r("#d1ffff19",E+G,O,1,P);for(let G=0;G<P;G+=T)r("#d1ffff19",E,O+G,W,1)}function S(E,O,W,P,T,G=7){r("#97b9cc36",O,W,P,G),r(E,O,W,P*r0(T),G)}function F(E,O,W="MÁY  "+Y0(9+o%8)){r("#14232c",0,0,g,38),r(O,0,37,g,2),p(O,[[13,19],[24,8],[35,19],[24,30]]),p(dn,[[20,19],[24,15],[28,19],[24,23]]),a(je,E,46,26,18,381),a(O,W,622,25,15,186,"right")}function H(E,O,W,P,T,G,$){h(E,2.3,82,ee=>[O+ee*P,W+T*(1-r0($*(.75+.13*Re(15*ee+G)+.1*It(33*ee+G)+.11*Re(57*ee+2*G))))])}function q(E,O){const W=hn(131+8*It(E*.71)+5*Re(E*1.76));if(O){F("BẾN ĐUA    /    VÒNG 03",De,"TÂN PHÚ TRUNG"),a(De,"01",24,125,70),a(je,"LỤC BÌNH",120,98,28,180,"left",x),a(bt,"CỰ LY   1.8 km",122,127,16);for(let G=0;G<4;G++){const $=180+G*41;a(bt,Y0(G+2),24,$,20),a(je,["HỒNG","MÈO MƯA","QUÂN","BẮC"][G],73,$,19),a(De,"+"+(1.2+G*2.8+.28*Re(E+G)).toFixed(2),243,$,18),r("#29515a",22,$+9,268,1)}const T=G=>[463+106*Re(un*G)+26*Re(3*un*G+.31),173+93*It(un*G)+31*Re(un*2*G)];h("#274358",18,86,T),h(kn,2,86,T);for(let G=4;G>=0;G--)c(G?Gt:De,...T((E*.043-G*.048)%1),G?5:9);a(De,W+"  km/h",465,328,25,190,"center");return}k("#2a175a","#ff9165",0,174),c("#ffe384",345,131,86);for(let T=0;T<13;T++)r("#f05d68",254,76+T*8,184,1+T*.22);for(let T=0;T<49;T++){const G=12+bo(Re(T*1.57+.2)*Re(T*23))*117*Math.min(1,bo(T-25)/17);r("#271333",T*13,174-G,14,G),r("#784894",T*13,177-G,2,G);for(let $=0;$<G/9-1;$++)r($%4?De:Gt,4+13*T,172-G+$*9,4,2)}k("#8f3363","#180f3e",173,179);for(let T=-12;T<=12;T++)p("#e68eff68",[[320+T*9,174],[320+T*78,350]],1);for(let T=0;T<13;T++){const G=(T+E*4)%13/13;r("#f5749d",0,174+176*G*G,640,1+G);for(const $ of[-1,1])r(kn,320+$*(21+290*G*G),172+176*G*G,3+8*G,1+4*G)}const P=315+107*Re(E*.68);for(let T of[-1,1])p("#71eff4aa",[[P+22*T,271],[P+77*T,350],[P+159*T,350]]),p(dn,[[P,208],[P+53*T,277],[P+43*T,302],[P,309]]),p(Gt,[[P,218],[P+48*T,275],[P+26*T,279]]),r(De,P+(T<0?-42:18),284,24,7);a(je,"BẾN ĐUA",18,41,28,206,"left",x),a(je,"01 / 05",621,41,24,185,"right"),a(je,W+" km/h",618,328,24,195,"right")}function z(E,O){if(O){F("CORTEX    /    VOICE",Fe,"NHÀ    •    H-3"),M(20,64,600,181);for(let W=0;W<130;W++){const P=W/130,G=5+(.12+.48*Re(10*P)**2+.37*It(P*21)**2)*(18+59*bo(Re(W*73.34+E*3)));r(P<E*.15%1?Fe:"#428285",22+4.57*W,151-G,2.91,G*2)}r(De,22+594*(E*.15%1),55,2,196),a(je,"“Mẹ ơi, con đây.”",22,302,34,422,"left",x),a(De,"00:0"+hn(E%6.667),614,302,21,113,"right")}else{F("HẺM   /   CORTEX     •   mai.h3",kn);const W=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],P=hn(E*11)%106;r("#122630",0,39,56,284),W.forEach((T,G)=>{const $=76+30*G;a("#567179",Y0(G+1),14,$,16),a([bt,kn,Gt,De,Fe,Gt,bt,je][G],G===7?T.slice(0,P):T,77,$,19,483)}),r(Fe,77+Math.min(P,W[7].length)*11.5,268,9,19),r("#18506a",0,319,640,31),a(je,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function R(E,O){const W=[Gt,De,Fe,kn,"#aa99ff","#f789ac"];F("TẦNG SỐ    /    "+(O?"MIX":"TRACKS"),Gt,"128 BPM    •    4/4");for(let P=0;P<(O?12:6);P++){const T=W[P%6],G=E*128/60,$=.5+.5*It((G+P*.23)*un/(1+P%4));if(O){const ee=23+P*50;for(let L=0;L<19;L++)r(L<$*9+6?L>12?Gt:T:"#183742",ee,231-L*9,36,6);c("#224757",ee+17,271,18),p(je,[[ee+17,271],[ee+17+14*Re(P),271-14*It(P)]],3),a(T,Y0(P+1),ee+17,321,18,34,"center")}else{const ee=65+P*43;r("#162737",13,ee,613,39),r(T,13,ee,5,39),a(T,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][P],29,ee+25,15);for(let L=0;L<16;L++){const A=108+32*L,V=(L+2*P)%(P<3?4:3)===0||P>3&&L%7===1;if(r(V?T:"#2b3e54",A,ee+4,29,30),V)for(let D=0;D<8;D++){const Q=1+11*bo(Re(D*34+P));r("#132133a0",A+D*3+3,ee+19-Q,2,Q*2)}}r(je,108+32*(G%16),ee-2,3,43)}}}function U(E,O,W){if(O){F("MẠNG XÓM    /    HẺM 12",De,"4   ONLINE");const $=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[ee,[L,A]]of $.entries()){const V=ee%2?215:23,D=57+ee*60,Q=ee%2?De:Fe;r(ee%2?"#3d3232":"#14393a",V,D,405,52),c(Q,V+24,D+26,13),a(Q,L,V+48,D+33,15),a(je,A,V+102,D+32,19,283,"left",x)}a(bt,"TÂN",24,332);for(let ee=0;ee<3;ee++)c(Fe,91+ee*15,326-3*Re(E*4-ee),4);return}const P=W>.5;k(P?"#231853":"#226db2",P?"#ee8587":"#ffe7a3",0,197),c(P?"#ffeeca":"#ffdc69",451,94,42),P&&c("#493065",435,85,36);for(let $=0;$<3;$++){const ee=hn(($*257+E*(6+$))%831)-167,L=64+$*28;r("#ffe1c6ae",ee,L,151,12),r("#ffe1c6ae",ee+26,L-12,79,12)}for(let $=0;$<3;$++)for(let ee=0;ee<80;ee++){const L=129+24*$+8*hn(3*Re(ee*.15+$)+It(ee*.71));r(["#616594","#325678","#123d4e"][$],ee*8,L,8,205-L)}k("#427f90","#0c263d",192,158);for(let $=0;$<79;$++)r($%4?"#71c4b6":"#f9b57d",hn(($*393+E*9)%640),197+$*43%151,7+$%27,3);const T=208+hn(53*Re(.35*E)),G=229+hn(3*Re(2*E));for(const $ of[-1,1])for(let ee=0;ee<3;ee++)r("#50262f",T+$*(72-ee*7)-($<0?0:72),G+ee*6,73-ee*7,6);r("#be5132",T-13,G-34,24,34),r("#ee9361",T-7,G-47,16,14),p("#ffdf95",[[T-25,G-44],[T,G-67],[T+26,G-44]]),p(dn,[[T+6,G-16],[T+93,G-84],[T+126,G-79]],4),p(je,[[T+126,G-79],[T+141,G+16]],1),c(Gt,T+141,G+16,5),a(je,"BẾN VẮNG",22,36,23),a(je,"03   /   12",614,36,18,170,"right")}function Y(E,O,W,P){if(O){F("TẢI GPU    /    RACK 02",kn,"TÂN PHÚ TRUNG"),a(je,"GPU",23,77,18);for(let T=0;T<8;T++){const G=107+T*29,$=r0(W*(1+.037*Re(E+T)));a(Fe,Y0(T+1),23,G,17),S(T<6?Fe:De,63,G-13,162,$,13),a(je,Math.round(100*$)+"%",288,G,17,56,"right")}M(329,73,281,182),H(kn,329,72,281,180,E,P),H(De,329,72,281,180,E+2,W*.73),a(je,Math.round(W*100)+"%",333,307,41),a(kn,"LOAD",606,303,22,115,"right")}else{F("MẠNG XÓM   /   MESH",Fe,"H-3   ↔   CÁT LÁI");for(let $=-9;$<33;$++)p("#142c35",[[0,64+$*26],[640,$*26-240]],5),p("#1c3339",[[$*32,39],[193+$*32,350]],3);const T=$=>[$*640,192+83*Re($*6.1+1)+21*It($*9)];h("#357499",49,61,T),h("#18516d",46,61,T);const G=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];p(dn,G,10),p(Fe,G,4);for(let $=0;$<6;$++){const ee=G[$],L=G[$+1],A=(E*.65+$*.27)%1;c(je,ee[0]+(L[0]-ee[0])*A,ee[1]+(L[1]-ee[1])*A,4)}for(const[$,[ee,L]]of G.entries())c(dn,ee,L,13),c($%2?De:Fe,ee,L,7),a(je,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][$],ee,L-20,16,90,"center");r(dn,22,299,234,37),a(Fe,"7 NODES   •   MESH",33,325,17)}}function C(E,O,W){if(F("XƯỞNG MỞ    /    "+(O?"JOBS":"CAD   293"),De),O)for(const[P,T]of D1.entries()){const G=r0(W[T]),$=83+P*54;a(bt,Y0(P+1),20,$,18),a(je,oc[P],69,$,19,174),S(G===1?Fe:De,246,$-12,240,G,13),a(G?Fe:bt,G?Math.round(G*100)+"%":"WAIT",609,$,18,101,"right")}else{M(8,41,640,320);for(let P=0;P<13;P++){const T=226-P*7,G=E*.32+P*.028;h(P===12?je:P%4?"#367784":kn,1.8,88,($,ee)=>{const L=ee%8<4?122:148;return[281+It(G+un*$)*L,T+Re(G+un*$)*L*.51]}),w(P===12?je:De,281,T-17,51,27,0,un)}a(De,"ROTOR",479,103,27),a(bt,"11 FINS",482,135,17),a(je,"Ø 458",482,167,19),p(De,[[399,146],[430,182],[476,182]],2),a(bt,"ISO    /    Z+",24,328,16)}}function I(E,O){if(F("TUTOR    /    "+(O?"PHẢN HỒI":"HÌNH HỌC"),O?Fe:De),O){const W=[[106,138],[316,138],[525,138]];p(bt,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let P=0;P<3;P++){const T=(E*.18+P/3)%1,G=106+Math.min(419,Math.max(0,Math.min(T*1088,1088-T*1088-125))),$=138+Math.min(125,Math.max(0,Math.min(T*1088-419,1088-T*1088)));c(De,G,$,7)}for(const[P,[T,G]]of W.entries())c(dn,T,G,58),c(Fe,T,G,55,3),a(je,["SENSE","COMPARE","ACT"][P],T,G+7,18,94,"center");a(Fe,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{k("#502c58","#c86254",39,312),c("#ffb467",336,188,120);const W=156+Re(2*E)*42;p("#d6765d",[[282,197],[405,W-23],[343,225]]),p("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),p("#733859",[[246,179],[303,146],[365,226]]),p("#fff1c1",[[243,191],[248,103],[299,187]]),p("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),p(je,[[301,221],[516,W-41],[419,W+57],[359,246]]),p("#eeb591",[[299,223],[518,W-42],[359,245]]),a(je,"HẠC GIẤY",20,319,23),a(je,"08 / 12",618,319,19,180,"right")}}function N(E,O){F("QUỸ ĐẠO   /   "+(O?"TRACKING":"FLIGHT"),Gt);for(let T=0;T<82;T++)r(T%3?bt:je,T*31.71%640,42+(T*227+E*(8+T%18))%309,2,2);const W=314+177*It(E*.7),P=194+90*Re(E*.7);for(let T=0;T<4;T++)w(T===2?Fe:"#27576a",314,194,89+44*T,44+23*T,0,un);c("#4676ae",314,194,50),c("#192548",333,199,41),c(De,314+133*It(E),194+67*Re(E),12),O?(p(Fe,[[0,P],[640,P]],1),p(Fe,[[W,39],[W,350]],1),c(je,W,P,14,2),a(Fe,"X  "+hn(W),22,304,18),a(Fe,"Y  "+hn(P),22,328,18)):(l.save(),l.translate(W,P),l.rotate(Math.atan2(90*It(.7*E),-177*Re(.7*E))),p(Gt,[[-12,-5],[-44,0],[-12,6]]),p(je,[[-23,-17],[28,0],[-23,17],[-10,0]]),c(dn,3,0,5),l.restore(),a(je,"01",20,79,25),S(Gt,65,63,116,.72+.12*Re(E),16))}function _(E,O,W){k("#174346","#111525",0,u),l.save(),l.translate(376,189),l.rotate(-.41),l.scale(1,.79);for(let T=0;T<24;T++){const G=E*.071+T*.123,$=45+T*8;w(T%4?"#598987":"#dd985e",0,0,$,$,G,G+4.54),c(T%6?Fe:De,$*It(G),$*Re(G),T%3?1:3)}l.restore(),F("HẺM / OS    4.7.1",Fe,W?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),l.drawImage(f,467,110,155,71);const P=["Dispatch","Power","Mesh","Cortex","Files"];for(let T=0;T<5;T++){const G=74+T*56;r("#0c1e28",21,G-18,36,31),T?T===4?p(De,[[27,G-10],[35,G-10],[38,G-7],[51,G-7],[51,G+6],[27,G+6]]):c(T===1?De:Fe,39,G-2,9,2):p(Fe,[[30,G-10],[38,G-4],[30,G+3]],2),a(je,P[T],39,G+27,12,74,"center")}if(r("#07151bf2",99,77,352,214),r("#284048",99,77,352,31),r(De,99,77,4,31),a(je,W?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),a(bt,"×",431,100,18),a(je,W?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",x),W){a(Fe,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let T=0;T<72;T++){const G=3+27*bo(Re(T*43.7)*Re(T*.18));r(T<72*(E%7)/7?De:Fe,124+4*T,232-G,2.2,2*G)}}else a(Fe,"H-3    •    08 GPU",121,189,18),S(De,122,216,252,O,18),a(je,Math.round(100*O)+"%",422,233,17,44,"right"),a(bt,"CÀ PHÊ NET    /    MÁY 03",122,267,14);r(dn,0,330,640,34),a(bt,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),a(Fe,"GPU   "+Math.round(100*O)+"%",621,352,15,179,"right")}function X(E,O){F("TÂN PHÚ TRUNG",Fe,"H-3"),a(je,"LOOP  01",320,119,41,580,"center");for(let W=0;W<2;W++){const P=166+W*309,T=W?Gt:Fe,G=26+(W?11:3)*O+.32*Re(E*.51+W)*O;c("#253844",P,312,116,20),w(T,P,312,116,116,l1*.75,l1*(.75+G/50*1.5));for(let $=0;$<31;$++){const ee=l1*(.75+$*.05);p(bt,[[P+94*It(ee),312+94*Re(ee)],[P+101*It(ee),312+101*Re(ee)]],2)}a(je,G.toFixed(1)+"°",P,328,46,186,"center"),a(T,W?"RETURN":"FLOW",P,493,30,240,"center")}S(Fe,47,558,546,O,20),a(je,O>.01?"COOLANT   •   "+Math.round(100*O)+"%":"STANDBY",320,642,33,565,"center")}const J=i<0?null:kr(e);function j(E,O){if(l.drawImage(J,0,0),!O)return;const W=i%2?"#ffc044":"#85f1cd";r("#112627",20,209,345,129);for(let G=0;G<10;G++)S(W,31+G*30,231,23,O*10-G,40);a("#ffeac1",O===1?"DONE":Math.floor(O*100)+"%",30,328,31);const P=278-131*O,T=492+58*It(E*1.9);r(W,390,P,208,2),c(W,T,P,6),c(W,T,P,13,2)}const B=[q,z,R,U,Y,C,I,N];function Z(E=0,O={}){var P;const W=r0(O.rack??O.supply??1);if(i>=0){j(E,r0((P=O.fab)==null?void 0:P[D1[i]]));return}if(r(dn,0,0,g,u),d){M(0,0,g,u);const T=O.net,G=e.endsWith("meter"),$=G?T==null?void 0:T.fiber:T==null?void 0:T.ready;if(F(G?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",$?Fe:De,G?"TÂN   /   03":"VỆ TINH"),G){l.drawImage(f,475,51,138,63);const ee=(T==null?void 0:T.repair)||0;h(De,4,80,L=>[38+L*554,105+L*48+6*Re(L*40+E)+(L>.48&&ee<2?100:0)]),a(je,["LOS","BREAK  84m","TEST","LINK  OK"][ee],32,310,54,572)}else{for(let ee=0;ee<4;ee++)w(bt,164,194,36+ee*29,36+ee*29,0,un);p(bt,[[39,194],[289,194]],2),p(bt,[[164,69],[164,319]],2);for(let ee=0;ee<7;ee++)c(ee?kn:Fe,40+(((T==null?void 0:T.pass)||0)*250+ee*38)%250,100+(ee*66+79)%183,ee?5:11);a(De,"MÂY  "+((T==null?void 0:T.number)||317),326,113,36),a(je,(T==null?void 0:T.path)||"Satellite",326,180,43),a(Fe,(T==null?void 0:T.status)||"TRACKING",326,226,22,289),a(bt,"AUTO  /  H-3",326,298,17),l.drawImage(f,481,258,138,63)}return}if(v?_(E,W,O.home):b?X(E,W):o%8===5?C(E,o>=8,O.fab||{}):o%8===3?U(E,o>=8,r0(O.night)):B[o%8](E,o>=8,W,r0(O.supply??W)),O.net&&(t||v)){const T=O.net;r(dn,g-227,u-31,227,31),a(T.ready?Fe:Gt,T.path.toUpperCase()+(T.ready?"   "+T.delay+" ms":"   LAN"),g-14,u-9,17,203,"right")}}return Z(),{canvas:m,update:Z,fullWidth:s}}const Cn=new fe,di=e=>e===2?1:e===1?2:4;function sc(e,n){if(e.width<=n)return e;const t=document.createElement("canvas");t.width=n,t.height=Math.max(1,Math.round(n*e.height/e.width));const d=t.getContext("2d");return d.imageSmoothingQuality="high",d.drawImage(e,0,0,t.width,t.height),e.width=e.height=0,t}function ic(e,n){const t=new Map,d=[],v=[],b=[];let f,i,o,m=0,l,g,u,s;const y=(z,R)=>n.capture?1/0:z.coarse?R>736?2048:R>330?768:R>156?384:192:R>290?2048:R>125?768:R>50?384:192,x=(z,R,U)=>!z.tex||R>z.width&&U>z.width*.6&&(!z.model||z.tex.image.width<z.model.fullWidth);function r(z){var R,U;z.pending=null,z.tex&&(z.tex.dispose(),z.photo?(U=(R=z.tex.image).close)==null||U.call(R):z.tex.image.width=z.tex.image.height=0,m-=z.bytes,z.tex=z.model=null,z.slot.value=null)}function a(z,R,U,Y=!1){z.tex=new j1(R),z.tex.anisotropy=4,z.width=U,z.slot.value=z.tex,z.photo=Y,z.bytes=R.width*R.height*4,m+=z.bytes,z.updated=-1/0}async function c(z){if(typeof createImageBitmap=="function"){const U=await fetch(z);if(!U.ok)throw Error("Unavailable print");return createImageBitmap(await U.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const R=new Image;return R.decoding="async",R.src=z,await R.decode(),R}function p(z,R){var Y;if(((Y=z.pending)==null?void 0:Y.width)>=R)return;const U={width:R};z.pending=U,c(tc(z.name,R)).then(C=>{var I;if(z.pending!==U){(I=C.close)==null||I.call(C);return}r(z),a(z,C,R,!0)}).catch(()=>{z.pending===U&&(z.pending=null,z.fallback=!0)})}function h(z,R){var C;const{name:U}=z;z.tex&&r(z),z.model=U.startsWith("nine-")?Yi(U,R):ac(U,R);const Y=((C=z.model)==null?void 0:C.canvas)??sc(e(U,R),R);a(z,Y,R)}function w(z,R){if(z.model&&(z.updated===-1/0||f<z.updated||R<14&&f-z.updated>(R<4?.083:.204))){const{home:U}=z;z.updated=f,z.model.update(f,{...o,home:U})!==!1&&(z.tex.needsUpdate=!0)}}function k(z,R,U){const Y=R+(R==="club-screenOS"&&U?"@home":"");t.has(Y)||t.set(Y,{name:R,home:U,slot:{value:null},last:-1});const C=t.get(Y),I=!n.capture&&typeof Image<"u"&&Image.prototype.decode&&ec.has(R);C.baked=I,C.coarse=I&&!ui.has(R),z.material.uniforms.print=C.slot;const N=z.geometry.parameters.width,_=new fe(0,0,1).applyQuaternion(z.quaternion);z.updateMatrix(),z.matrixAutoUpdate=!1,z.geometry.computeBoundingBox();const X=new g0().copy(z.geometry.boundingBox).applyMatrix4(z.matrix).expandByScalar(.01);d.push({mesh:z,entry:C,span:N,forward:_,position:z.position,box:X}),z.onBeforeRender=(J,j,B)=>{if(Cn.subVectors(B.position,z.position),B!==u&&Cn.dot(_)<0)return;const Z=Math.max(.1,Cn.length()),E=(B===u?s:null)??J.domElement.height,O=N*E*B.projectionMatrix.elements[5]/(2*Z),W=C,P=y(W,O);if(W.last=i,x(W,P,O)){if(W.baked&&!W.fallback){p(W,P);return}l?W.queued!==i?(W.queued=i,W.score=O,W.wanted=P,v.push(W)):O>W.score&&(W.score=O,W.wanted=P):h(W,P)}w(W,Z)}}function M(z,R,U){u=z,s=R;for(let Y=0;Y<d.length;Y++){const{mesh:C,forward:I,position:N,box:_}=d[Y];C.visible=Cn.subVectors(z.position,N).dot(I)>=-.001&&!(U!=null&&U.hides(_))}}function S(z,R){if(b.length=0,!z)return;const U=l.domElement.height*R.projectionMatrix.elements[5]*.5,Y=Math.sin(z.exit),C=Math.cos(z.exit),I=new Map;for(const{entry:N,span:_,forward:X,position:J}of d){Cn.set(z.x-J.x,1.65-J.y,z.z-J.z);const j=Cn.length();if(j>68||Cn.dot(X)<-2.7||j>12&&Y*Cn.x+C*Cn.z<j*.4-3.25)continue;const B=_*U/Math.max(1,j-1);if(B<(j<14?10:j<42?24:30))continue;const Z=I.get(N);Z?(Z.px=Math.max(B,Z.px),Z.dist=Math.min(j,Z.dist)):I.set(N,{e:N,px:B,dist:j})}for(const N of I.values()){const{e:_,px:X,dist:J}=N;_.berth=z,_.priority=X+(J<14?180:0);const j=X<102?192:X<204?384:X<425?768:2048;N.width=Math.min(y(_,X),j),x(_,N.width,X)&&b.push(N)}b.sort((N,_)=>N.e.priority-_.e.priority)}function F(z,R,U,Y,C){var _;if(i=z,f=R,o=U,u=null,l=n.capture?null:Y,!l)return;const I=(_=n.body)==null?void 0:_.bike,N=I!=null&&I.sky&&(I.phase==="down"||I.phase==="dismount")?I.to:null;g!==N&&(g=N,S(N,C)),N&&I.phase==="dismount"&&(b.length=0)}function H(){var U;if(!v.length&&!b.length)return;v.length>1&&v.sort((Y,C)=>C.score-Y.score);const z=performance.now()+(n.tier===0?1.6:2.5);let R=0;for(let Y=0;Y<4;Y++){let C,I;if(R<v.length)C=v[R++],I=C.wanted;else if(b.length){const N=b.pop();if(C=N.e,I=N.width,!x(C,I,N.px))continue;if(C.baked&&!C.fallback){p(C,I);continue}}else break;if(h(C,I),w(C,0),(U=l.initTexture)==null||U.call(l,C.tex),performance.now()>=z)break}v.length=0}function q(z=!1){if(z){v.length=b.length=0,g=l=null;for(const I of t.values())r(I),I.queued=-1;return}l&&H();const R=[14,32,60][n.tier]*1048576;if(m<=R)return;const U=i-di(n.tier),Y=I=>g&&I.berth===g?I.priority:0,C=[...t.values()].filter(I=>I.tex&&I.last<=U).sort((I,N)=>Y(I)-Y(N)||I.last-N.last);for(const I of C)if(r(I),m<=R)break}return{bind:k,begin:F,face:M,trim:q}}function rc(e,n,t,d,v,b){const f=[[-1.145,[[-29.33,2.92,3],[-31.08,-.83,3],[-30.74,-.38,2],[-28.17,.46,1],[-30.47,-5.28,5],[-31.24,-8.37,4],[-31.67,-12.77,3],[-29.16,1.93,0],[-28.94,5.42,1]]],[-.53,[[155.32,221.1,1],[155.98,220.41,2],[159.52,216.92,5],[159.64,224.73,4],[158.97,225.15,3],[159.24,227.41,2],[159.12,232.54,3],[156.11,218.6,0],[157.53,221.68,0]]]],i=new e.ShaderMaterial({uniforms:{clock:d,sun:v,sunlight:b},side:e.DoubleSide,vertexShader:`attribute vec4 tint;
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
   }`});let o=31828;const m=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,{sin:l,cos:g,PI:u}=Math,s=[];for(const[y,x]of f){let w=function(S,F,H,q,z,R,U){const Y=new e.Color(R),C=q*(U?.209:.357),I=l(H),N=g(H),_=r.length/3;for(let X=0;X<6;X++){const J=X/5,j=Math.pow(J,.77),B=C*(.019+l(u*j)**.67),Z=U?.009*l(J*u):Math.sin(j*u*.55)*q*z;for(let E=-1;E<=1;E++){const O=y+.004+Z+Math.abs(E)*.147*B-.081*q*J*J,W=q*(J-.063*E*E);r.push(S+I*W+B*E*N,O,F+N*W-B*E*I);const P=.24+.76*j;if(a.push(Y.r*P,Y.g*P,Y.b*P,h),c.push(E,j),E>-1&&X){const T=_+3*X+E+1;p.push(T-4,T-1,T,T-4,T,T-3)}}}};const r=[],a=[],c=[],p=[];let h=0;for(const[S,F,H]of x){h=m()*18;for(let q=0;q<H;q++){const z=q*2.4,R=.174*Math.sqrt(q),U=S+l(z)*R,Y=F+g(z)*R;for(let C=0;C<7;C++){const I=.079+m()*.086;w(U,Y,2.4*C+h+.24*m(),I,.21+.63*m(),[7574579,5733172,5794597,3296295,9547089][Math.floor(5*m())],!1)}}for(let q=0;q<8;q++)w(S+(m()-.5)*1.69,F+(m()-.5)*1.74,m()*u*2,.061+.093*m(),0,q%3?9987121:13928759,!0)}const k=new e.BufferGeometry;k.setAttribute("position",new e.Float32BufferAttribute(r,3)),k.setAttribute("tint",new e.Float32BufferAttribute(a,4)),k.setAttribute("uv",new e.Float32BufferAttribute(c,2)),k.setIndex(p),k.computeVertexNormals(),k.computeBoundingSphere(),k.boundingSphere.radius+=.24;const M=new e.Mesh(k,i);M.name="Lục bình",n.add(M),s.push(M)}return y=>{for(const x of s){const r=x.geometry.boundingSphere;x.visible=y.position.distanceToSquared(r.center)<(r.radius+35)**2}}}const M1=`
float rainClock(vec2 cell,float t,out float rate){
 float seed=hash21(cell);
 rate=1.26+.91*seed;
 return 13.*seed+t*rate;
}
vec2 rainSite(vec2 cell,float hit){
 vec2 seed=vec2(hash21(cell+hit),hash21(cell-5.7-hit));
 return .5+(seed-.5)*.49;
}
`,cc=`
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
`;function lc(e){const n=[];function t(d,v,b,f,i,o){const m=d%2?2.7:2.3;for(let l=Math.floor(f*m);l<Math.ceil(i*m);l++)for(let g=Math.floor(v*m);g<Math.ceil(b*m);g++){const u=(g+.5)/m,s=(l+.5)/m;u<v||u>=b||s<f||s>=i||o!=null&&o(u,s)||n.push(g,l,d)}}return e?(t(0,-34.1,-25.8,-7.2,19.45,(d,v)=>d>-28.21&&v>4.95&&v<14.28),t(1,-28.21,-25.8,4.95,14.28),t(1,-25.8,-21.16,4.9,14.28)):(t(2,154.5,160.46,212.74,235.32),t(3,139.32,154.5,213.85,231.25)),new Int16Array(n)}function fc(e,n,t,d){const v=t(n,"in vec3 glint;in float strength,trail;out vec4 col;void main(){col=vec4(glint,strength*4.*trail*(1.-trail));}",d+M1+x1+cc,{depthTest:!0,transparent:!0,blending:Fo});function b(o){const m=new ao,l=lc(o);m.setAttribute("position",new rt([0,1,0,1,1,0,0,2,0,1,2,0,0,0,0,1,0,0],3)),m.setAttribute("impact",new vn(l,3)),m.instanceCount=l.length/3,m.boundingSphere=new v0(o?new fe(-28,6,6):new fe(150,6,224),20);const g=new ka(m,v);return g.name=o?"Cát Lái · rain":"Biên Hòa · rain",g.renderOrder=3,e.add(g),g}const f=b(!0),i=b(!1);return()=>{const{x:o,z:m}=n.eye.value,l=n.rain.value>.002;f.visible=l&&o<-5&&o>-50&&m>-25&&m<38,i.visible=l&&o>121&&o<179&&m>194&&m<254}}const pc=new g0(new fe(-55.064,-1.151,-80),new fe(-25,-1.144,80)),uc=new g0(new fe(154.5,-.531,203.5),new fe(164.5,-.529,240.5));function dc(e,n){const{x:t,y:d,z:v}=e.position;return d>10||d<=-.52?null:t<-17.2&&t>-40&&v>-19&&v<15.2&&n.intersectsBox(pc)?-1.145:t>135&&t<155&&v>211&&v<233&&n.intersectsBox(uc)?-.53:null}const hc=new g0(new fe(-28.23,-.012,4.64),new fe(-25.4,.016,14.41)),mc=new g0(new fe(-25.6,-.012,-19),new fe(-13,.016,21)),vc=new g0(new fe(135,-.012,207),new fe(154.52,.016,238));function gc(e,n){return n===null?!1:n<-1?e.intersectsBox(hc)||e.intersectsBox(mc):e.intersectsBox(vc)}function bc(e,n,t){return Math.min([.19,.235,.28][t],Math.sqrt([48e3,96e3,147456][t]/(e*n)))}function xc(e,n,t,d){const v=new ao;v.setAttribute("position",new rt([0,0,0,1,0,0],3));const b=t(n,`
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
  }`,{depthTest:!0,transparent:!0,blending:Fo}),f=new ka(v,b);return f.name="Skyway · rain",f.frustumCulled=!1,f.renderOrder=3,e.add(f),()=>(f.visible=n.rain.value>.002&&n.eye.value.y>15,f.visible&&(v.instanceCount=n.quality.value>1.5?8192:n.quality.value>.5?5376:3072),f.visible)}function yc(e,n,t,d,v){const b=new Vt;b.name="Street rain and bathroom plumbing",e.add(b);function f(y,x){const r=[];for(let p=0;p<y;p++){let h,w,k=d();if(x){let M=d()*6.2832,S=Math.sqrt(d())*.119;h=S*Math.cos(M),w=S*Math.sin(M)}else p%3===0?(h=3+d()*27,w=-24.07-d()*16):(h=15.45+d()*3.52,w=-14.89+d()*29.73);r.push(h,k,w,h,k,w)}if(!x)for(const p of $r)for(let h=0;h<184;h++){const w=h<108?0:1,k=-(h+.5)/184;r.push(w,k,p,w,k,p)}const a=new qt;a.setAttribute("position",new rt(r,3));const c=new ka(a,t(n,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",v+M1+`uniform float rain,shower;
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
      const float H=${ls}-.035;
      const float V=.88;
      float fall=2.*H/(V+sqrt(V*V+19.62*H));
      if(position.x<.5){
       float age=max(0.,fract(id*.618+time/fall)*fall-.013*tip);
       float u=age/fall;
       p=vec3(mix(${Yr},${fs},u),${ls}-age*(V+4.905*age),position.z);
       p.xz+=radial*q*(.036+.055*u*u)*(.5+.5*flow);
       strength=(.23+.33*q)*flow;
      }else{
       float vy=.35+1.48*q,period=2.*vy/9.81;
       float age=max(0.,fract(id*.382+time/period)*period-.007*tip);
       vec2 hit=vec2(${fs},position.z)+radial*(.033+age*(.26+.64*fract(7.83*id)));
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
   }`,{depthTest:!0,transparent:!0,blending:Fo}));return c.frustumCulled=!1,c.renderOrder=3,b.add(c),c}const i=f(7100,!1),o=f(1220,!0),m=new qt,l=[];for(let y=0;y<72;y++)l.push(d(),d(),d());m.setAttribute("position",new rt(l,3));const g=new Js(m,t(n,`in float alpha;in vec3 tint;out vec4 col;void main(){
   vec2 p=gl_PointCoord-.5;
   float r=dot(p,p);
   col=vec4(tint,alpha*(1.-smoothstep(.0,.245,r)));
  }`,`uniform float time,night,rain;out float alpha;out vec3 tint;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   float pulse=.5+.5*sin(5.2*h-3.2*time);
   vec3 pos=vec3(${c1.join(",")})+vec3(.149*cos(a)*position.x+h*h*(.16+.155*rain),
     .033+h*(.86+.14*pulse),.14*sin(a)*position.x+.065*sin(time*2.+a+h*3.2)+h*.109*cos(time*2.3+h));
   tint=mix(vec3(.88,.82,.71),vec3(1.,.54,.32),night);
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.066*(.69+.7*pulse)*(1.-h)*smoothstep(0.,.1,h)*smoothstep(.15,.77,gl_Position.w);
   alpha*=1.-smoothstep(4.,9.,gl_Position.w);
  }`,{depthTest:!0,transparent:!0,blending:Fo}));g.frustumCulled=!1,g.renderOrder=3,b.add(g);const u=fc(b,n,t,v),s=xc(b,n,t,v);return{group:b,update(){u();const y=s();i.visible=n.rain.value>.002&&!y,o.visible=n.shower.value>.01}}}function wc(e=[]){const n=new Ge,t=new fe,d=new fe,v=new fe,b=new fe,f={metres:6,halfSpan:0,strength:0,subject:null};let i=null,o,m=6,l=0,g=null,u=0,s=0,y=0,x=0;function r(a,c,p,h){const{mesh:w,rig:k}=a;if(!w.visible||a.low)return;const M=w.position;if((M.x-c.position.x)**2+(M.z-c.position.z)**2>12.25)return;w.updateWorldMatrix(!0,!1),n.multiplyMatrices(w.matrixWorld,k[2]).premultiply(c.matrixWorldInverse),d.set(-.031,.103,-.0899).applyMatrix4(n),v.set(.031,.103,-.0899).applyMatrix4(n),t.addVectors(d,v).multiplyScalar(.5);const F=-t.z;if(F<.26||F>(p?3.45:1.9))return;const H=n.elements;if(t.x*H[8]+t.y*H[9]+t.z*H[10]<.06*F)return;const q=c.projectionMatrix.elements,z=t.x*q[0]/F,R=t.y*q[5]/F,U=Math.hypot(z,R);if(p?Math.abs(z)>.84||Math.abs(R)>.82:U>h)return;const Y=U+.07*F-(a===g?.11:0)-(p?2:0);if(Y>=o)return;b.copy(d).lerp(v,.5).applyMatrix4(c.matrixWorld);const C=c.position;for(const I of e){const N=I.acrossX?"z":"x",_=I.acrossX?"x":"z",X=(I.plane-C[N])/(b[N]-C[N]);if(!(X>0&&X<1))continue;const J=C[_]+X*(b[_]-C[_]),j=C.y+X*(b.y-C.y);if(J>I.lo&&J<I.hi&&j>I.bottom&&j<I.top)return}o=Y,i=a,m=F,l=.5*Math.abs(d.z-v.z)+.013}return function(c,p,h,w,k,M,S){var H;if(i=null,o=1/0,S){const q=(w==null?void 0:w.talking)??-1,z=((w==null?void 0:w.speed)??0)<.3;if(q>0&&p[q]&&r(p[q],c,!0,.4),z&&!i){for(let R=1;R<p.length;R++){const U=p[R];r(U,c,!1,g===U?.39:.3)}for(const R of h)R.actor&&r(R.actor,c,!!R.talking,g===R.actor?.39:.3)}}if((M||f.strength<.12)&&(x=0),i){if(g!==i&&!M&&f.strength>=.12){const q=Math.abs(1/f.metres-1/m);u=1/f.metres,s=f.halfSpan,x=q<.025?0:.14+.12*Math.min(1,q/.72),y=0}if(x&&(y+=k)<x){const q=y/x,z=q*q*q*(10+q*(6*q-15));f.metres=1/(u+(1/m-u)*z),f.halfSpan=s+(l-s)*z}else x=0,f.metres=m,f.halfSpan=l}const F=i?1:0;return!S||M?f.strength=F:f.strength+=(F-f.strength)*-Math.expm1(-k*(i?7:17)),f.strength<.002&&!i&&(f.strength=0),(i||f.strength===0)&&(g=i),f.subject=((H=i==null?void 0:i.mesh)==null?void 0:H.name)??null,f}}function kc(e,n,t,d=.024){const v=.5*d*e;return v*v*n/(2*d*t*Math.max(.05,n-v))}const xs=`// Distances in metres. Blur radius is positive behind both eyes, negative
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
`,Mc={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1],enamel:[12,"19504f",.22],opal:[10,"a77541",.1,2],pilot:[10,"238575",0,2]};function zc(){const e=new F1;e.moveTo(0,66).lineTo(19,80).lineTo(32,80).lineTo(32,13).lineTo(47,13).lineTo(47,0).lineTo(0,0).lineTo(0,13).lineTo(16,13).lineTo(16,60).lineTo(0,50).closePath();const n=new F1;n.moveTo(56,55).bezierCurveTo(57,91,112,89,112,57).bezierCurveTo(112,39,92,31,76,14).lineTo(112,14).lineTo(112,0).lineTo(56,0).lineTo(56,13).bezierCurveTo(77,36,96,44,96,57).bezierCurveTo(96,71,73,72,71,55).closePath();const t=new F1;t.moveTo(125,0).lineTo(125,80).lineTo(153,80).bezierCurveTo(184,80,190,53,171,42).bezierCurveTo(194,33,185,0,155,0).closePath();for(const d of[14,48]){const v=new sr;v.moveTo(141,d).lineTo(155,d).bezierCurveTo(170,d,170,d+18,155,d+18).lineTo(141,d+18).closePath(),t.holes.push(v)}return[e,n,t]}function Pc(e,n){const t=[],d=[];let v=0,b=0,f=0;const{w:i,h:o,finish:m,kind:l}=e,g=i/2,u=l==="roller",s=l==="frosted",y=l==="panel",x=l==="bamboo",r=e.axis==="x"?-Math.PI/2:0;function a(z,R,U,Y,C){z.translate(U,Y,C).rotateY(r).translate(e.x,e.y,e.z);const I=.92+.13*(.5+.5*Math.sin(1.82*v));t.push({g:z,o:{},mat:Mc[R],gain:I}),v+=z.attributes.position.count}function c(z,R,U,Y,C,I,N,_=0){const X=new wt(C,I,N);_&&X.rotateX(_),a(X,z,R,U,Y)}function p(z,R,U,Y,C,I,N="n",_=8){const X=new tt(C,C,I,_);N==="n"&&X.rotateX(Math.PI/2),N==="u"&&X.rotateZ(Math.PI/2),a(X,z,R,U,Y)}function h(z){f=z,b=v}function w(){d.push({leaf:f,first:3*b,last:3*v})}c(u?"dark":"metal",0,o-.036,0,i+.065,.078,u?.198:.118);for(const z of[-1,1]){const R=z*(g+.008);c("dark",R,o*.5,0,.031,o,.081),c(s?"silver":x?"wood":m,R,o*.5,0,.023,o,.097),c("dark",0,o-.08,z*.037,i,.015,.022),u&&c("metal",R,o-.126,0,.062,.21,.163)}if(u){h(0);const z=Math.ceil((o-.101)/.097),R=(o-.101)/z;for(let U=0;U<z;U++){const Y=.095+R*(U+.5);c(U===4||U===5?"cream":U===6?"rust":m,0,Y,0,i-.018,R+.001,.034,.082),c(U%9===7?"rust":"metal",0,Y-R*.406,0,i-.025,.014,.052);for(const I of[-1,1])if(U%4===1&&p("dark",I*(g-.043),Y,0,.008,.048,"n",6),U>z-6&&U<z-2)for(let N=1;N<14;N++)c("dark",I*g*(N-.083)/14,Y,0,g/18,.021,.041)}c("metal",0,.071,0,i-.012,.087,.084),c("rubber",0,.019,0,i-.022,.031,.042),p("brass",0,.073,0,.034,.108,"n",12);for(const U of[-1,1]){for(const Y of[-.36,.36]){for(const C of[-1,1])p("rust",Y+.09*C,.079,.059*U,.013,.048);p("silver",Y,.079,.083*U,.014,.202,"u")}c("rubber",0,.073,U*.055,.022,.004,.007)}w()}else for(const z of x?[1]:[-1,1]){h(z);const R=x?i-.019:g-.013,U=x?0:z*(g*.5+.002),Y=s?z*.038:0,C=s?"silver":x?"wood":l==="gate"?"dark":m;if(l==="gate"){for(let N=1;N<=13;N++){const _=U+R*(N/14-.5);c(N%4?"metal":"rust",_,o*.5,0,.024,o-.131,.025),c("ochre",_,o-.237,0,.032,.163,.036)}for(const N of[.22,.9,1.12,o-.33])c(m,U,N,0,R,.06,.051);c("metal",U,1,0,R,.165,.029);for(let N=0;N<10;N++)c(N%2?"dark":"ochre",U+R*((N+.5)/10-.5),1,0,R*.097,.154,.036)}else if(s){c("frosted",U,o*.5,Y,R-.05,o-.099,.017);for(let N=1;N<=12;N++)c("frosted",U+R*(N/13-.5),o*.5,Y,.009,o-.103,.024);for(let N=0;N<3;N++)c("cream",U,1.31+.043*N,Y,R-.028,.018,.027)}else if(x){c("wood",U,o/2,0,R-.022,o-.045,.019);const N=R/19;for(let _=0;_<19;_++){const X=U+N*(_-9);c("wood",X,.567,0,N-.003,1.03,.031),c("wood",X,1.681,0,.023,o-1.18,.034),_%2===1&&c("mint",X,1.54,0,.032,.195,.037)}for(const _ of[.157,.902,1.094,1.492,1.586,2.08])c("wood",U,_,0,R,.047,.044);for(let _=0;_<15;_++)c("wood",U,1.198+_*.069,0,R-.045,.046,.03,.397);if(e.id==="flat"){for(const B of[-1,1])c("dark",B*.129,1.628,.029,.032,.114,.014),c("brass",B*.737,1.657,.026,.01,1.111,.012),c("brass",B*.737,.568,.019,.01,.943,.01);c("brass",0,1.628,.04,.331,.164,.01),c("enamel",0,1.628,.046,.321,.154,.004);for(const B of[-1,1])c("brass",0,1.628+B*.064,.049,.289,.0028,.002),c("brass",B*.145,1.628,.049,.0028,.13,.002),p("brass",B*.127,1.628,.05,.006,.005,"n",12),c("dark",B*.127,1.628,.0529,.007,.0014,.001);const _=zc(),X=new or(_,{depth:3,bevelThickness:.9,bevelSize:1.2,bevelSegments:1,curveSegments:5});a(X.scale(.001,.001,.001),"brass",-.092,1.588,.048);const J=new ar(_,5);a(J.scale(.001,.001,.001),"opal",-.092,1.588,.052);const j=g-.165;c("brass",j,1.31,.034,.131,.199,.025),c("dark",j,1.31,.05,.121,.189,.009),c("pilot",j,1.365,.055,.069,.006,.002);for(const B of[.018,.026,.034])a(new Ln(B,.0016,4,16,Math.PI*1.36).rotateZ(-.56),"silver",j,1.295,.056);p("pilot",j,1.295,.056,.006,.002,"n",12)}}else{c(y?"wood":m,U,o/2,0,R-.025,o-.056,.039);for(const N of[-1,1]){const _=N*.026,X=y?"wood":"metal";c(m,U,.588,_,R-.106,.914,.021),c(m,U,(o+1.059)/2,_,R-.106,o-1.25,.02);for(const J of[.135,1.041,o-.112])c(X,U,J,N*.038,R-.069,.032,.018);y||c("cream",U,1.197,N*.038,R-.056,.067,.012),c("dark",U,o-.526,N*.04,R*.71,.548,.014);for(let J=0;J<8;J++)c(J===6&&!y?"rust":m,U,o-.743+J*.064,N*.056,R*.697,.045,.021,.423*N);for(let J=0;J<3;J++)c("metal",U+(J-1)*R*.24,.616,N*.036,.015,.707,.013);for(const J of[-1,1])for(const j of[.18,.993,o-.155])p("brass",U+J*(R*.5-.091),j,N*.038,.008,.011,"n",6)}}for(const N of[-1,1])c(C,U+N*(R/2-.021),o/2,Y,.042,o-.025,s?.03:.075),c(C,U,N<0?.061:o-.049,Y,R,.076,s?.036:.076);const I=s?U-R*.5+.061:Pa(e,z,0);if(!s||z===-1)for(const N of[-1,1]){const _=s?"silver":"brass";c("dark",I,1.036,Y+N*.04,.059,.372,.016);for(const X of[.9,1.175])p(_,I,X,Y+N*.065,.016,.052);p(_,I,D0.height,Y+N*D0.depth,D0.radius,D0.length,"v",10),s||p("brass",I,.805,N*.044,.022,.019,"n",12)}w()}const[[,k]]=t0({parts:t}),M=k.attributes.position,S=M.array.slice();M.setUsage(Ft),k.boundingSphere=new v0(new fe(e.x,e.y+o/2,e.z),Math.hypot(i*(x?1.53:1.04),o*.55));const F=new Ce(k,n);F.name="Door • "+e.name;let H=-1;function q(z){if(z===H)return!1;H=z;const R=u?1:e.axis==="x"?2:0;for(const{leaf:U,first:Y,last:C}of d){const I=aa(e,U,z);for(let N=Y+R;N<C;N+=3)M.array[N]=u?Math.min(S[N]+I,e.y+o-.024):S[N]+I}return M.clearUpdateRanges(),M.addUpdateRange(d[0].first,M.array.length-d[0].first),M.needsUpdate=!0,z===0||z===1}return q(1),{mesh:F,move:q}}function Sc(e,n){const t=I0.map(v=>Pc(v,n)),d=new Vt;d.name="Shutters and gates";for(const{mesh:v}of t)d.add(v);return e.add(d),function(b){var i;let f=!1;for(let o=0;o<t.length;o++)t[o].move(((i=b==null?void 0:b.list[o])==null?void 0:i.f)??1)&&(f=!0);return f}}function Ac(e,n){const t=new ao().copy(new h0(.315,.315));let d=[];for(let f of[-1,1])for(let i=0;i<5;i++)d.push(21.43+i*1.11,2.524,-10+f*2.693);t.setAttribute("centre",new vn(new Float32Array(d),3)),t.instanceCount=10;const v=new Ce(t,new At({uniforms:n,side:In,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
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
  gl_FragColor=vec4(x,1.);}`}));v.frustumCulled=!1,e.add(v);const b=new T1(new tt(.092,.092,2.39,20),new At({uniforms:n,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let f=0;f<2;f++)b.setMatrixAt(f,new Ge().makeTranslation(26.84,1.705,-10+(f?-.677:.677)));e.add(b)}const jc={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function Tc(e,n){const t=[],d=[],v=Math.PI;let b=0;function f(h,w){w.translate(ps,0,0),t.push({g:w,o:{},mat:jc[h],gain:.932+.061*Math.cos(b)}),b+=w.attributes.position.count}function i(h,w,k,M,S,F,H,q=0,z=0,R=0){const U=new wt(S,F,H);(q||z||R)&&U.applyMatrix4(new Ge().makeRotationFromEuler(new _t(q,z,R))),f(h,U.translate(w,k,M))}function o(h,w,k,M,S=7){const F=new fe(...k).sub(new fe(...w)),H=new tt(M,M,F.length(),S);H.applyQuaternion(new Wt().setFromUnitVectors(new fe(0,1,0),F.normalize())),f(h,H.translate(...w.map((q,z)=>(q+k[z])*.5)))}function m(h,w,k,M,S,F,H=!1){const q=new Ln(S,F,4,16);H&&q.rotateY(v/2),f(h,q.translate(w,k,M))}i("black",0,1.043,0,2.042,.276,8.379),i("blue",0,1.189,0,2.264,.143,8.611),i("cream",0,1.255,0,2.299,.053,8.61),i("black",0,.712,0,1.652,.592,2.419),i("oxblood",0,2.172,-1.597,1.686,1.831,5.105),i("cream",0,2.056,-1.615,1.714,.202,5.115),i("metal",0,3.106,-1.611,1.771,.109,5.236),i("black",0,3.181,-.311,.55,.116,.511),o("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),o("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const h of[-3.282,-1.956]){o("black",[0,3.132,h],[0,3.199,h],.571,16);for(let w=-6;w<=6;w++)i("metal",w*.079,3.205,h,.029,.042,2*Math.sqrt(.296-(w*.079)**2))}i("red",0,2.421,2.143,2.107,2.309,2.361),i("metal",0,3.604,2.166,2.236,.116,2.688),i("cream",0,2.05,2.141,2.144,.217,2.395),i("red",0,1.854,3.735,2.005,1.151,.923),i("cream",0,2.384,3.756,2.026,.093,.936),i("red",0,3.629,3.401,2.281,.061,.404,-.116),i("black",0,2.995,3.355,1.914,.881,.08);for(const h of[-1,1]){i("glass",h*.473,2.997,3.401,.864,.789,.025),i("black",h*1.075,2.994,2.437,.067,.908,1.363),i("glass",h*1.118,2.995,2.437,.033,.804,1.261),i("silver",h*1.136,2.987,2.477,.026,.828,.047),i("metal",h*1.084,2.417,1.384,.094,1.989,.638),i("blue",h*1.147,2.418,1.384,.037,1.947,.574),i("glass",h*1.172,2.965,1.384,.023,.819,.453),o("silver",[h*1.178,2.163,1.538],[h*1.178,2.163,1.296],.019),o("black",[h*.799,2.574,3.432],[h*.32,3.124,3.432],.016),o("metal",[h*.194,2.971,3.434],[h*.548,3.349,3.434],.017),o("cream",[h*.805,3.636,2.69],[h*.805,3.712,2.69],.061),o("brass",[h*.805,3.736,2.526],[h*.805,3.736,2.996],.052),o("black",[h*.805,3.736,2.996],[h*.805,3.736,3.081],.093),i("cream",h*.471,1.859,4.209,1.043,.172,.029,0,0,h*.376),i("cream",1.013*h,2.045,3.755,.035,.212,.913);const w=.692*h;o("black",[w,2.146,4.18],[w,2.146,4.288],.138,12),m("silver",w,2.146,4.296,.132,.021),o("lamp",[w,2.146,4.284],[w,2.146,4.303],.113,12),o("black",[w,1.658,4.212],[w,1.658,4.271],.068,10),o("marker",[w,1.658,4.261],[w,1.658,4.274],.049,10),o("marker",[w,2.774,-4.219],[w,2.774,-4.134],.084,10);for(let M=0;M<5;M++){const S=.457-M*.998;i("metal",h*.864,2.588,S,.046,.764,.904),i("black",h*.897,2.588,S,.022,.671,.824),i("red",h*.866,1.632,S,.056,.537,.906);for(let F=0;F<7;F++)i(F===1?"rust":"blue",h*.921,2.319+.091*F,S,.064,.035,.785,0,0,.28*h);i("silver",h*.899,1.823,S,.023,.031,.21)}for(let M=0;M<7;M++){const S=.823-.802*M;o("metal",[1.095*h,1.263,S],[1.095*h,2.105,S],.019),o("rust",[1.095*h,1.27,S],[1.095*h,1.407,S],.047)}o("yellow",[h*1.095,2.105,-4.067],[h*1.095,2.105,.839],.026);for(let M=0;M<4;M++)i("silver",h*1.134,.518+M*.201,1.396,.127,.047,.534);o("yellow",[h*1.185,1.154,1.829],[h*1.185,2.396,1.829],.022),o("rust",[h*.89,.671,-1.051],[h*.89,.671,1.05],.155,10),i("red",0,.856,h*4.206,2.164,.589,.174),i("black",0,.529,h*4.259,1.917,.182,.099),i("black",0,.785,h*4.484,.324,.35,.453),i("rust",0,.782,h*4.669,.42,.29,.129);for(let M=-4;M<=4;M++)i(M%2?"yellow":"black",M*.226,.661,h*4.311,.222,.19,.037,0,0,-.482);for(const M of[-1,1])o("black",[M*.698,.965,h*4.27],[M*.698,.965,h*4.511],.088),o("metal",[M*.698,.965,h*4.506],[M*.698,.965,h*4.57],.15,10),o("rubber",[M*.392,.939,h*4.26],[M*.346,.536,h*4.497],.027),o("brass",[M*.346,.526,h*4.497],[M*.386,.484,h*4.468],.038);const k=h*2.537;i("metal",0,.8,k,1.673,.248,2.286);for(const M of[-1,1]){i("metal",M*.94,.621,k,.145,.232,1.751);for(let S=0;S<4;S++)i("rust",M*.951,.711+S*.063,k,.174,.037,.726-S*.097);i("metal",M*.929,.848,k,.212,.097,.434)}}i("black",0,2.108,4.242,.778,.323,.061);for(const h of[-1,1]){const w=h*.139;for(const k of[1.99,2.225])i("cream",w,k,4.282,.18,.033,.026);i("cream",w+.085,2.107,4.283,.032,.238,.024),h<0?i("cream",w-.085,2.107,4.283,.032,.238,.024):i("cream",w,2.107,4.283,.181,.028,.022)}const l=.397,g=.219+l;for(const h of[-3.319,-1.755,1.755,3.319]){const w=b*3;o("black",[-.718,g,h],[.718,g,h],.087,8);for(const k of[-1,1]){o("black",[.465*k,g,h],[.654*k,g,h],l,16),m("silver",k*.604,g,h,.368,.032,!0),o("rust",[.652*k,g,h],[.745*k,g,h],.148,9);for(let M=0;M<8;M++){const S=M*v/4;o("metal",[k*.691,g+.134*Math.sin(S),h+.134*Math.cos(S)],[k*.691,g+.344*Math.sin(S),h+.344*Math.cos(S)],.033,5)}i("yellow",.716*k,g+.276,h,.022,.094,.062)}d.push({first:w,last:b*3,z:h})}const[[,u]]=t0({parts:t}),s=u.attributes.position,y=u.attributes.normal,x=s.array.slice(),r=y.array.slice();s.setUsage(Ft),y.setUsage(Ft),u.boundingSphere=new v0(new fe(ps,1.92,0),5.38);const a=new Ce(u,n);a.name="Hẻm Tàu • 03",e.add(a);let c=NaN;function p(h,w){const{z:k}=Zr(h);if(c===k)return;const M=(k+33.81)/l,S=Math.cos(M),F=Math.sin(M);for(let H=2;H<d[0].first;H+=3)s.array[H]=x[H]+k;for(const H of d)for(let q=H.first+1;q<H.last;q+=3){const z=x[q]-g,R=x[q+1]-H.z;s.array[q]=g+S*z-F*R,s.array[q+1]=k+H.z+S*R+F*z,y.array[q]=S*r[q]-F*r[q+1],y.array[q+1]=S*r[q+1]+F*r[q]}y.clearUpdateRanges(),y.addUpdateRange(d[0].first,y.array.length-d[0].first),s.needsUpdate=y.needsUpdate=!0,u.boundingSphere.center.z=k,c=k}return p(0),p}function Ic(e,n){const t=new Vt;t.name="M1 • suburban express",e.add(t),t.position.z=ai;let d;function v(){const b=[];function f(l,g,u,s,y){b.push({g:g.translate(u,s,y),mat:Qn[l],gain:.98,o:{}})}const i=(l,g,u,s,y,x,r)=>f(l,new wt(y,x,r),g,u,s),o=(l,g,u,s,y,x=.025)=>f(l,new tt(x,x,y,8),g,u,s),m=l=>{const[[,g]]=t0({parts:b}),u=g.attributes.params;for(let y=0;y<u.count;y++)u.setX(y,-3);const s=new Ce(g,n);return s.name=l,t.add(s),b.length=0,s};i("rubber",0,-.084,0,15.55,.15,2.95),i("cream",0,2.713,0,15.56,.139,2.96),i("bluePaint",0,2.917,0,14.72,.31,2.55);for(const l of[-1,1]){i("midnight",l*7.705,1.33,0,.125,2.69,2.91),i("black",l*7.705,-.294,0,.107,.473,2.84),i("ivory",l*7.79,1.26,0,.049,2.46,2.42),i("midnight",l*7.83,1.6,0,.04,1.19,2.25),i("led",l*7.866,.52,.825,.015,.158,.364),i("alarm",l*7.866,.52,-.825,.015,.123,.264),i("led",0,2.605,l*.897,14.83,.046,.132),i("metal",0,2.413,l*.728,14.77,.051,.048);for(let g=-9;g<=9;g++){const u=g*.741;o("black",u,2.307,l*.728,.219,.012),f("mustard",new Ln(.089,.015,6,14),u,2.091,l*.728)}for(const g of[-1,1]){const u=g*1.441;i("ivory",l*4.382,.444,u,6.654,.896,.087),i("bluePaint",l*4.382,.598,u-.061*g,6.647,.247,.069),i("yellow",l*4.382,.824,u-.061*g,6.647,.032,.067),i("bluePaint",l*4.382,.598,u+.061*g,6.647,.247,.069),i("ivory",l*4.382,2.375,u,6.654,.624,.087),i("midnight",l*4.377,2.144,u,6.639,.178,.109);for(let s=0;s<4;s++){const y=l*(1.17+s*2.132);i("midnight",y,1.494,u,.233,1.258,.113),i("metal",y,1.487,u,.073,1.256,.126)}i("bluePaint",l*4.33,.49,g*1.092,5.85,.144,.505),i("bluePaint",l*4.33,.72,g*1.322,5.85,.463,.113);for(let s=0;s<9;s++)i("black",l*(1.731+.647*s),.57,g*1.092,.016,.011,.504);for(const s of[1.169,3.445,6.912])o("metal",l*s,1.364,g*.796,2.628);for(const s of[5.14,6.38])f("black",new tt(.372,.372,.138,20).rotateX(Math.PI/2),l*s,-.478,g*.72)}}i("midnight",0,1.31,1.44,2.135,2.631,.091),i("midnight",0,2.45,-1.44,2.19,.413,.094),i("led",0,2.414,-1.38,1.18,.055,.013),i("led",0,2.414,-1.5,1.18,.055,.013),m("M1 · body"),d=[-1,1].map(l=>{i("metal",0,.361,0,1.044,.722,.062),i("bluePaint",0,.481,0,1.044,.19,.073),i("metal",0,2.14,0,1.044,.222,.062);for(const g of[-1,1])i("metal",g*.478,1.416,0,.087,1.502,.069),i("rubber",g*.438,1.397,0,.031,1.346,.074),i("mustard",g*.505,1.073,0,.03,2.052,.076);return i("rubber",0,2.01,0,.856,.051,.073),i("rubber",0,.734,0,.856,.046,.073),m("M1 · sliding door "+l)})}return(b,f)=>{if(t.visible=!!b||f.z>180,!t.visible)return;d||v(),t.position.x=(b==null?void 0:b.x)??si(f).x;const i=.529+.989*((b==null?void 0:b.open)??0);d[0].position.set(-i,0,-1.33),d[1].position.set(i,0,-1.33)}}const Lc={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},So=.646,ia=.636,F0=(...e)=>new fe(...e),Xn=(e,n,t)=>{const d=Math.min(1,Math.max(0,(t-e)/(n-e)));return d*d*(3-2*d)};function Fc(){const e=[],n=[];let t=0;function d(g,u,s,y,x){g.translate(s,y,x),e.push({g,mat:Lc[u],gain:1,o:{}}),t+=g.attributes.position.count*3}function v(g,u,s,y,x,r,a){d(new wt(x,r,a),g,u,s,y)}function b(g,u,s,y,x,r,a=!1,c=12){const p=new tt(x,x,r,c);a&&p.rotateZ(Math.PI/2),d(p,g,u,s,y)}function f(g){const u=t,s=new Ge;return g(),n.push({start:u,end:t,m:s}),s}const i=Zi.map((g,u)=>{const s=u%2?"orange":"yellow",y=f(()=>{b("iron",0,-.098,0,.179,.188),v(s,0,-.013,0,.284,.184,.213),b("wire",0,0,0,.14,.324,!0,18);for(const p of[-1,1])b("silver",p*.162,0,0,.103,.038,!0)}),x=[So,ia].map((p,h)=>f(()=>{v(s,0,p/2,0,.144,p,.118),v("iron",0,p*.518,-.067,.099,p*.639,.022),b("wire",-.084,p*.516,.017,.018,p*.839,!1,7),b("silver",.094,p*.509,0,.022,p*.712,!1,7),b("brass",.094,p*.647,0,.028,p*.215);for(const w of[.135,p-.139])v("wire",0,w,0,.218,.03,.129);b("iron",0,p,0,h?.099:.128,.206,!0,16);for(const w of[-1,1])b(s,w*.113,p,0,h?.073:.109,.033,!0),b("silver",w*.133,p,0,.049,.021,!0),b("wire",w*.149,p,0,.022,.013,!0,6)})),r=f(()=>{b("iron",0,-.088,0,.076,.114),b("silver",0,-.143,0,.069,.066),v("wire",0,-.183,0,.234,.064,.143),v("led",0,-.182,.073,.057,.014,.006),v("led",0,-.182,-.073,.057,.014,.006)}),a=[-1,1].map(p=>f(()=>{v("silver",0,-.238,0,.026,.105,.059),v("brass",-p*.01,-.28,0,.02,.023,.059)})),c=f(()=>{v("wire",0,0,0,.138,.025,.133),v("silver",0,.014,0,.103,.006,.092);for(const p of[-1,1])v("brass",0,0,p*.066,.104,.012,.007)});return{cell:g,base:y,links:x,wrist:r,fingers:a,die:c}}),o=[-1,1].map(g=>f(()=>{v("face",0,1.2,0,.104,2.388,.937);for(const u of[-1,1]){v("enamel",u*.052,.626,0,.028,.952,.81),v("wire",u*.052,1.794,0,.031,.744,.805);for(let s=0;s<8;s++)v("iron",u*.075,1.51+s*.082,0,.032,.047,.769);v("chalk",u*.057,1.27,0,.024,.089,.942),v("wire",u*.081,1.269,0,.027,.021,.941);for(let s=0;s<8;s++)v(s%2?"yellow":"wire",u*.057,.12,(s-3.5)*.111,.03,.087,.111);v("brass",u*.087,.911,-g*.337,.038,.332,.039),v("hot",u*.058,2.229,-g*.301,.015,.018,.236)}v("wire",0,1.2,-g*.472,.114,2.395,.022)})),m=f(()=>{for(let g=0;g<5;g++){const u=g*.127;v(g===0?"led":"silver",.532*Math.cos(u),.532*Math.sin(u),0,.034,.048,.049)}}),[[,l]]=t0({parts:e});return l.boundingSphere=new v0(F0(38.16,1.43,29.15),9.87),{g:l,bones:n,arms:i,door:o,halo:m}}function qc(e,n){const{base:t,links:d,wrist:v,fingers:b,die:f,cell:[i,o,m]}=e,l=Xn(.035,.081,n)-Xn(.532,.58,n),g=Xn(.143,.449,n)-Xn(.641,.951,n),u=Xn(.082,.207,n)-Xn(.385,.509,n)+Xn(.582,.708,n)-Xn(.891,1,n),s=F0(i,1.495,o-.417*m),y=F0(i+1.028*(g-.5),1.419+.316*u,o+.295*m),x=y.clone().sub(s),r=x.length();x.divideScalar(r);const a=F0(x.z,0,-x.x).normalize(),c=F0().crossVectors(x,a),p=(So*So-ia*ia+r*r)/(2*r),h=s.clone().addScaledVector(x,p).addScaledVector(c,Math.sqrt(Math.max(0,So*So-p*p)));function w(M,S,F){const H=F0().subVectors(F,S).normalize();M.makeBasis(a,H,F0().crossVectors(a,H)).setPosition(S)}t.makeRotationY(Math.atan2(x.x,x.z)).setPosition(s),w(d[0],s,h),w(d[1],h,y),v.makeTranslation(y.x,y.y,y.z);for(let M=0;M<2;M++)b[M].makeTranslation(y.x+(M*2-1)*(.116-.027*l),y.y,y.z);const k=n>.065&&n<.551;f.makeTranslation(k?y.x:i-.514,k?y.y-.297:1.12,y.z)}function Rc(e,n){const{g:t,bones:d,arms:v,door:b,halo:f}=Fc(),i=new Ce(t,n);i.name="Assembly • two-link arms, transfer halo and secure sliding gate",e.add(i);const{position:o,normal:m}=t.attributes;o.setUsage(Ft),m.setUsage(Ft);const l=o.array,g=m.array,u=l.slice(),s=g.slice();let y=null,x=0,r=0,a=0,c=!0;function p(h,w={}){var q;const k=y===null?0:Math.min(.12,Math.max(0,h-y));y=h;const M=w.authorized?1:0,S=a;a+=Math.max(-k*1.73,Math.min(k*1.73,M-a));const F=Math.min(1,Math.max(0,w.supply??1));r+=k*F*(w.chips?.364:.214),x+=k*F*(w.upload?3.3:.415);const H=(q=w.body)==null?void 0:q.p;if(!(!c&&H&&(H.x<21||H.z<10||H.z>46))&&!(!c&&!F&&a===S)){c=!1;for(let z=0;z<v.length;z++)qc(v[z],(r+z*.284)%1);for(let z=0;z<2;z++)b[z].makeTranslation(45.6,0,29+(z*2-1)*(.475+Xn(0,1,a)*.979));f.makeRotationZ(x).setPosition(40.593,1.5,32.592);for(const{start:z,end:R,m:U}of d){const Y=U.elements;for(let C=z;C<R;C+=3){const I=u[C],N=u[C+1],_=u[C+2],X=s[C],J=s[C+1],j=s[C+2];for(let B=0;B<3;B++)l[C+B]=I*Y[B]+N*Y[B+4]+_*Y[B+8]+Y[B+12],g[C+B]=X*Y[B]+J*Y[B+4]+j*Y[B+8]}}o.needsUpdate=m.needsUpdate=!0}}return p(0),p}const B1=0,V1=1,xo=2;function Nc(e,n,t){if(n==="outbound"||n==="inbound"){if(!t||t.dir!==-1)return xo;if(n==="outbound"){if(t.from!==e||t.done>=t.outSpan)return xo}else{if(t.to!==e||t.done<t.outSpan)return xo;if(t.remaining>=t.inSpan+17)return t.remaining<t.inSpan+25?V1:xo}return t.crossingBusy?V1:B1}return(t==null?void 0:t.from)!==e||t.dir!==n||t.crossingBusy?B1:t.phase==="up"&&t.vertical>.85?V1:t.phase==="merge"?xo:B1}function Dc(){const e=[];function n(d,v=0){d.setAttribute("tag",new yt(new Int8Array(d.attributes.position.count).fill(v),1)),e.push(d)}const t=(d,v,b,f,i,o)=>n(new wt(d,v,b).translate(0,f,i),o);t(.079,.35,.078,.52,0,-3),t(.165,.037,.1,.686,0,-3),t(.317,.766,.155,0,0),t(.296,.738,.015,0,.082,-2),t(.274,.718,.011,0,.092);for(let d=0;d<3;d++){const v=(1-d)*.231;n(new tt(.102,.106,.031,16).rotateX(Math.PI/2).translate(0,v,.108),-1),n(new ir(.089,16).translate(0,v,.125),d+1),n(new tt(.107,.107,.101,12,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).translate(0,v,.153))}return Bo(e)}function Bc(e,n){const t=[];for(const o of ii){let x=function(c,p,h,w,k,M=1){const S=new Ge().makeRotationY(k);S.scale(new fe(M,M,M)).setPosition(l+p*s+w*y,u+h,g-p*y+w*s),t.push({st:o,role:c,matrix:S})};const{yaw:m,deckX:l,deckZ:g,y:u}=o,s=Math.cos(m),y=Math.sin(m);for(const c of[-1,1])x(c,.709,1.59,-c*1.422,m+(c<0?Math.PI:0),.68);x("inbound",-1.01,2.13,1.422,m);const r=r1(o.s-o.before,Mr-.07),a=new Ge().makeRotationY(r.yaw).setPosition(r.x,r.y+1.74,r.z);t.push({st:o,role:"outbound",matrix:a})}const d=Dc(),v=new vn(new Uint8Array(t.length),1);v.setUsage(Ft),d.setAttribute("aspect",v);const b=new At({uniforms:n,side:In,vertexShader:`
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
 `}),f=new T1(d,b,t.length);f.name="Skyway · merge signals",f.frustumCulled=!1;const i=new Vt;return i.add(f),e.add(i),(o,m)=>{const l=m==null?void 0:m.position;if(f.count=0,!l||l.y>10)for(const{st:g,role:u,matrix:s}of t){if(l&&(g.deckX-l.x)**2+(g.deckZ-l.z)**2>48**2)continue;const y=f.count++;f.setMatrixAt(y,s);const x=Nc(g,u,o),r=u==="inbound"?0:u==="outbound"?3:u===1?6:9;v.setX(y,r+x)}f.visible=f.count>0,f.visible&&(f.instanceMatrix.needsUpdate=v.needsUpdate=!0)}}function Vc(e,n,t){const d=[],v=[],b=Math.PI*2;function f(h,w,k,M){d.push(...w,...k,...M),v.push(h,h,h)}function i(h,w,k){for(let M=0;M<w.length;M++){const S=(M+1)%w.length;f(h,w[M],k[M],k[S]),f(h,w[M],k[S],w[S])}}function o(h,w){for(let k=1;k<w.length-1;k++)f(h,w[0],w[k],w[k+1])}function m(h,w){const k=F=>w.map(([H,q,z])=>[F*z,q,H]),M=k(-1),S=k(1);i(h,M,S),o(h,M),o(h,S.reverse())}const l=(h,w,k,M,S,F,H=0)=>Array.from({length:h},(q,z)=>{const R=H+z*b/h;return[w+S*Math.cos(R),k,M+F*Math.sin(R)]});for(const h of[-.59,.59]){const w=k=>Array.from({length:8},(M,S)=>[k,.26+.26*Math.cos(S*b/8),h+.26*Math.sin(S*b/8)]);i(0,w(-.055),w(.055));for(const k of[-.055,.055])o(7,[[k,0,h-.26],[k,.52,h-.26],[k,.52,h+.26],[k,0,h+.26]])}m(1,[[-.432,.19,.112],[.198,.19,.143],[.763,.55,.151],[.753,.724,.179],[-.018,.745,.193]]),m(8,[[-.645,.251,.073],[-.291,.215,.119],[-.346,1.01,.208],[-.619,1.03,.135]]);const g=l(6,0,.715,.083,.163,.15),u=l(6,0,1.271,-.031,.212,.176);i(2,g,u),o(2,u);const s=l(5,0,1.272,-.063,.115,.122,-Math.PI/2),y=l(5,0,1.486,-.071,.158,.188,-Math.PI/2);i(3,s,y),o(3,s);for(let h=0;h<5;h++)f(3,y[h],y[(h+1)%5],[0,1.626,-.057]);for(const h of[-1,1]){const w=l(3,h*.176,.575,-.244,.089,.104,-Math.PI/2),k=l(3,h*.167,.27,-.193,.09,.179,-Math.PI/2);i(9,w,k);const M=l(3,h*.219,1.019,-.143,.082,.1,Math.PI/2),S=l(3,h*.19,.992,-.444,.063,.062,Math.PI/2).map(([F,H,q])=>[F,H+q+.444,-.444]);i(2,M,S),o(2,S);for(let F=0;F<3;F++){const H=(F+1)%3;f(9,w[F],w[H],[h*.116,.802,.143]),f(2,M[F],M[H],[h*.176,1.273,-.026])}}m(4,[[.477,.707,.247],[.883,.707,.247],[.883,1.182,.247],[.477,1.182,.247]]);function x(h,w,k,M,S,F){const H=[-M/2,k-S/2,w],q=[M/2,k-S/2,w],z=[M/2,k+S/2,w],R=[-M/2,k+S/2,w];f(h,H,q,z),f(h,z,R,H),f(h,H,R,[-M/2,k,w-F*.106]),f(h,z,q,[M/2,k,w-F*.106])}x(5,-.634,.946,.262,.118,-1),x(6,.765,.613,.252,.098,1);const r=new qt;r.setAttribute("position",new rt(d,3)),r.setAttribute("piece",new U0(v,1)),r.computeVertexNormals();const a=h=>new vn(new Float32Array(t*h),h).setUsage(Ft);r.setAttribute("trim",a(3));const c=new At({glslVersion:C0,side:In,uniforms:n,vertexShader:`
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
   }`}),p=new T1(r,c,t);return p.name="Skyway · distant",p.count=0,p.frustumCulled=!1,p.instanceColor=a(3),p.instanceMatrix.setUsage(Ft),e.add(p),p}function Cc(e){if(e.userData.monitor)return!1;const{x:n,y:t,z:d}=e.position;return t>=8?!0:!(e.matrixWorld.elements[9]>(t<3.2?0:.08)||d>-15&&d<15&&(n>-8&&n<14.1||n>20.1&&n<28.1||n>32&&n<42)||d>15&&d<23&&n>14&&n<20.1&&(t<3.2||d>17)||d>24&&n>28||d>23&&n>-8&&n<13.15&&(d<29||d>39))}function Uc(){const e=Pr(0,1),n=Math.ceil(Io),t=Io/n;for(const b of[-1,1]){const f=new Float32Array(n+1);for(let m=0;m<n;m++)f[m+1]=f[m]+t/Math.min(b>0?7.38:7.71,Sr((m+.5)*t,b));const i=f[n];let o=0;for(const m of e)if(m.dir===b){const l=(o+.5)/Ar;o++,m.clock=f,m.phase=i*(.51*m.s/Io+.49*l)}}let d,v;return(b,f=0)=>{const i=Math.sqrt(1-.31*Math.max(0,Math.min(1,f)));d===void 0||b<d?v=b:v+=(b-d)*i,d=b;for(const o of e){const m=o.clock,l=m[n],g=((o.phase+v*o.dir)%l+l)%l;let u=0,s=n;for(;s-u>1;){const x=u+s>>1;m[x]<=g?u=x:s=x}const y=t/(m[s]-m[u]);o.speed=y*i,o.s=t*u+(g-m[u])*y}return e}}function Ec(e,n,t,d){const v={},b={},f={},i=new _t(0,0,0,"YXZ"),o=new Ge,m=Math.round(Io/(2*Math.PI*.26))*2*Math.PI/Io;let l,g;return(u,s,y,x)=>{var a;if(l&&(l.visible=!1,l.count=0),!y||!x||!Cc(y))return;const r=(u==null?void 0:u.traffic)??(g??(g=Uc()))(s,(a=n.rain)==null?void 0:a.value);for(const c of r){if(c.visible)continue;const{s:p,dir:h,style:w,speed:k}=c,M=.078*Math.sin(w*13.18)+.032*Math.sin(p*.32);if(r1(p,h*(zr+M),h,v),!k1(x,v.x,v.y+.82,v.z,null))continue;r1(p+h*.59,0,h,b),r1(p-h*.59,0,h,f);const S=Math.asin((b.y-f.y)/1.18),F=b.yaw-f.yaw,H=Math.atan2(Math.sin(F),Math.cos(F))/1.18,q=Math.atan(k*k*H/9.81);o.makeRotationFromEuler(i.set(S,v.yaw,q)).setPosition(v.x,v.y,v.z),l??(l=Vc(e,n,t.length));const z=l.count++;l.setMatrixAt(z,o),l.setColorAt(z,t[w]);const R=c.kind==="delivery"?2:c.kind==="scooter"?1:0;l.geometry.attributes.trim.setXYZ(z,R*3+w%3,d(c,s),h*p*m)}l!=null&&l.count&&(l.visible=!0,l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=l.geometry.attributes.trim.needsUpdate=!0)}}const Ot=Math.PI,Nt=(...e)=>new fe(...e);function Oc(e,n){const t=new At({glslVersion:n.glslVersion,uniforms:n.uniforms,side:n.side,fragmentShader:n.fragmentShader});t.vertexShader=n.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const d=[];function v(j,B){d.push({g:B,mat:Qn[j],o:{},gain:1})}function b(j){const B=new Ce(t0({parts:d})[0][1],t);return j.add(B),d.length=0,B}const f=(j,B,Z,E,O,W,P,T=0)=>v(j,new wt(O,W,P).rotateX(T).translate(B,Z,E)),i=(j,B,Z,E,O,W,P,T=0)=>v(j,new Bt(1,18,10).scale(O,W,P).rotateX(T).translate(B,Z,E));function o(j,B,Z,E,O=10){const W=Nt(...Z).sub(Nt(...B)),P=Nt(...B).lerp(Nt(...Z),.5);v(j,new tt(E,E,W.length(),O).applyQuaternion(new Wt().setFromUnitVectors(Nt(0,1,0),W.normalize())).translate(...P.toArray()))}function m(j,B,Z,E,O,W,P=Ot*2){v(j,new Ln(O,W,9,36,P).rotateY(Ot/2).translate(B,Z,E))}const l=new Ce(new h0(1.02,2.16).rotateX(-Ot/2),new At({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function g(j){const B=new Vt,Z=new Vt,E=new Vt;B.name=j,Z.name="frame",E.name="steer",e.add(B),B.add(Z),Z.add(E),E.position.z=-.59;const O=l.clone();return O.position.y=.012,B.add(O),{root:B,frame:Z,steer:E}}function u(j,B){const Z=b(j.frame),E=Z.clone();j.steer.add(E),Z.position.set(0,B,.59),E.position.set(0,B,0),Z.name="back",E.name="front",j.back=Z,j.front=E}const s=Ir(),y=new rr({color:new it(8,2.15,.022)}),x=new Bt(1,10,6).scale(.04,.026,.022);function r(j,B=!1){for(const Z of[!0,!1]){const E=new Ce(x,y);E.name=Z?"turn.front":"turn.rear",E.visible=!1,Z?(E.position.set(0,B?.88:.92,B?-.256:.007),j.steer.add(E),j.indicatorFront=E):(E.position.set(0,B?.669:.59,B?.833:.787),j.frame.add(E),j.indicatorRear=E)}return j}function a(j){const B=j?"paint":"red",Z=j?"led":"brass",E=g(is[j][2]),{frame:O,steer:W}=E;m("rubber",0,0,0,.206,.054),m("metal",0,0,0,.154,.013);for(let P=0;P<36;P++){const T=P*Ot/18,G=Math.sin(T),$=Math.cos(T);f("black",0,$*.258,G*.258,.063,.006,.014,T),P%3===0&&o(j?"black":"metal",[0,0,0],[0,$*.154,G*.154],j?.012:.006,6)}o("ash",[-.032,0,0],[.032,0,0],.087,18),o("brass",[-.072,0,0],[.072,0,0],.034);for(const P of[-1,1])m(Z,P*.034,0,0,.155,.004);u(E,.26);for(const P of[-1,1])o("black",[P*.075,.27,0],[P*.075,.69,.104],.029),o("metal",[P*.075,.29,0],[P*.075,.425,.034],.031),o("black",[P*.075,.57,.07],[P*.075,.998,.142],.023),o("metal",[0,1,.142],[P*.32,1.01,.166],.017),o("rubber",[P*.202,1.01,.166],[P*.33,1.01,.166],.026),o("metal",[P*.193,1.03,.154],[P*.292,1.18,.074],.008),i("black",P*.29,1.18,.06,.073,.047,.026),i("metal",P*.29,1.18,.074,.064,.039,.017),i("black",P*.139,.92,.06,.048,.033,.054),i("mustard",P*.139,.92,.015,.04,.026,.023);m(B,0,.26,0,.298,.062,Ot*.924),i(B,0,.69,.122,.172,.304,.081,.23),i("black",0,.981,.089,.145,.114,.112),i(j?"led":"bulb",0,.986,.007,.101,j?.036:.077,.05),f("metal",0,1.038,.17,.152,.071,.07,-.49),f("led",0,1.052,.199,.128,.042,.007,-.49);for(let P=0;P<6;P++)f("black",-.049+P*.019,1.052,.204,.008,.019,.005,-.49);b(W),f("black",0,.238,-.058,.394,.089,.653),f(B,0,.326,-.36,.28,.109,.31,.61),i(B,0,.509,.318,.227,.21,.478,-.074),i("black",0,.68,.295,.212,.091,.422,-.063),i("rubber",0,.703,.297,.199,.082,.411,-.064),i("alarm",0,.59,.751,.135,.046,.034),f("ivory",0,.449,.813,.162,.103,.015,-.24);for(let P=0;P<7;P++)f("black",-.066+.022*P,.448,.823,.012,.04,.008,-.24);for(const P of[-1,1]){i("black",P*.158,.59,.753,.05,.035,.038),i("mustard",P*.158,.59,.78,.04,.026,.022),o("metal",[P*.084,.26,.59],[P*.084,.32,.032],.032),o("metal",[P*.12,.26,.59],[P*.12,.627,.46],.021),o("rebar",[P*.18,.702,.584],[P*.18,.817,.856],.016);for(let T=0;T<8;T++)m("metal",P*.121,.338+T*.022,.57-T*.008,.026,.005),f("black",P*.213,.464,.209+T*.027,.009,.055,.013,-.4);o(Z,[P*.219,.551,.115],[P*.219,.566,.451],.008),f("rubber",P*.192,.275,-.11,.088,.018,.267)}for(let P=0;P<5;P++)o("metal",[-.18,.759+P*.014,.76+P*.024],[.18,.759+P*.014,.76+P*.024],.009);if(j){f("midnight",0,.407,.043,.36,.24,.21);for(let P=0;P<4;P++)f("led",0,.421+P*.024,-.066,.096,.011,.007)}else{o("metal",[.148,.211,.185],[.148,.343,.807],.065,16),o("black",[.148,.343,.807],[.148,.352,.845],.044);for(let P=0;P<6;P++)f("metal",0,.317+.023*P,.06,.306,.013,.191)}return b(O),r(E)}function c(){const j=g("Skyway · Xe đạp điện"),{frame:B,steer:Z}=j;m("rubber",0,0,0,.294,.033),m("metal",0,0,0,.263,.012),o("midnight",[-.048,0,0],[.048,0,0],.074,20),o("metal",[-.079,0,0],[.079,0,0],.018),m("metal",-.058,0,0,.094,.009);for(let P=0;P<8;P++){const T=P*.25*Ot,G=Math.cos(T),$=Math.sin(T);o("ash",[-.058,.063*G,.063*$],[-.058,.092*G,.092*$],.007,5),o("black",[-.068,.094*G,.094*$],[-.065,.094*G,.094*$],.004,5)}for(let P=0;P<32;P++){const T=P*Ot/16;f("black",P%2?.013:-.013,.322*Math.cos(T),.322*Math.sin(T),.018,.006,.012,T)}for(const P of[-1,1]){m("cream",P*.029,0,0,.28,.003),m("brass",P*.046,0,0,.064,.005);for(let T=0;T<12;T++){const G=(T*2+(P+1)/2)*Ot/12,$=G+(T%2?-.44:.44);o("metal",[P*.033,.067*Math.cos($),.067*Math.sin($)],[0,.26*Math.cos(G),.26*Math.sin(G)],.0022,4)}f("mustard",0,P*.218,0,.014,.023,.068)}u(j,.327);for(const P of[-1,1]){o("mustard",[P*.064,.327,0],[P*.054,.71,.055],.017),o("metal",[P*.054,.71,.055],[0,.755,.074],.016),o("black",[0,.795,.078],[P*.099,.778,.002],.009,6),o("metal",[0,.985,.119],[P*.218,1.023,.166],.014),o("rubber",[P*.206,1.023,.166],[P*.334,1.023,.166],.021),o("brass",[P*.33,1.023,.166],[P*.338,1.023,.166],.022),o("metal",[P*.186,1.023,.159],[P*.278,1.008,.111],.006);const T=new Jn([[P*.195,1.018,.147],[P*.12,.972,.042],[P*.071,.823,.064],[P*.063,.454,.026]].map(G=>Nt(...G)));v("rubber",new d0(T,9,.004,4)),o("rebar",[P*.064,.327,0],[P*.086,.741,-.122],.007,6),i("black",P*.121,.88,-.238,.047,.034,.023),i("mustard",P*.121,.88,-.249,.04,.026,.022);for(const G of[-.245,.002])o("black",[P*.151,.742,G],[P*.151,.95,G],.007,6)}o("black",[0,.713,.055],[0,.986,.119],.022),f("midnight",-.058,.416,.025,.035,.052,.061,-.23),f("brass",-.079,.424,.026,.008,.029,.039,-.23),o("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const P of[-1,1]){for(let T=0;T<5;T++){const G=P*(.222+T*.022);o("black",[G,1.023,.166],[G+P*.005,1.023,.166],.022,8)}f("midnight",P*.203,1.028,.163,.042,.047,.049),f(P===1?"red":"green",P*.203,1.039,.189,.026,.014,.007)}m("paint",0,.327,0,.344,.013,Ot),f("paint",0,.74,-.121,.313,.022,.257);for(const P of[.78,.83,.88,.945])for(const T of[-1,1])f("metal",T*.151,P,-.121,.008,.008,.25),f(P===.945?"mustard":"metal",0,P,-.121+T*.124,.31,.009,.009);for(let P=-3;P<=3;P++){f("metal",P*.04,.843,-.245,.004,.205,.004);for(const T of[-1,1])f("metal",T*.151,.843,-.121+.031*P,.004,.205,.004)}o("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),o("led",[0,.765,-.265],[0,.765,-.271],.038,16),f("black",0,1.015,.111,.118,.074,.033,-.64),f("glass",0,1.026,.125,.108,.065,.005,-.64);for(let P=0;P<5;P++)f(P===4?"ash":"led",P*.019-.038,1.038,.124,.013,.019,.005,-.64);b(Z),f("ember",.047,0,0,.094,.006,.006,-.64),j.gauge=b(Z),j.gauge.name="Én · speed",j.gauge.position.set(-.047,1.012,.139),o("black",[0,0,0],[.074,0,.007],.007,8),o("metal",[.054,0,.005],[.081,0,.011],.008,8);const E=b(Z);j.levers=[E,E.clone()],Z.add(j.levers[1]),j.levers.forEach((P,T)=>{P.scale.x=T?1:-1,P.position.set((T?1:-1)*.271,1.009,.113)}),m("paint",0,.327,.59,.344,.013,Ot);for(const P of[-1,1]){o("midnight",[P*.064,.327,.59],[P*.051,.306,0],.016),o("paint",[P*.065,.327,.59],[P*.035,.713,.126],.013),o("metal",[P*.026,.669,.101],[P*.086,.704,.328],.009),o("metal",[P*.065,.327,.59],[P*.086,.704,.76],.008),o("metal",[P*.086,.704,.76],[P*.086,.704,.311],.009),o("black",[P*.047,.702,.751],[P*.047,.67,.809],.009,6),i("black",P*.121,.669,.805,.048,.035,.032),i("mustard",P*.121,.669,.826,.04,.026,.022),f("navy",P*.132,.561,.62,.122,.262,.311,-.112),f("mustard",P*.132,.657,.61,.131,.085,.318,-.112),o("rubber",[P*.133,.686,.44],[P*.133,.686,.78],.027),o("mustard",[P*.133,.686,.774],[P*.133,.686,.784],.019),f("midnight",P*.132,.46,.624,.126,.05,.314,-.112),f("ivory",P*.132,.491,.786,.09,.024,.006,-.112);for(const T of[.515,.694])f("black",P*.2,.62,T,.012,.155,.024,-.112),f("brass",P*.207,.572,T+.005,.006,.03,.032)}for(let P=0;P<6;P++)f("metal",0,.702,.324+P*.088,.19,.012,.022);f("black",0,.67,.808,.177,.052,.034),f("alarm",0,.671,.828,.132,.027,.008),o("metal",[0,.306,0],[0,.863,.151],.02),o("paint",[0,.306,0],[0,.724,.113],.032),o("metal",[-.088,.307,0],[.087,.307,0],.042,12),f("midnight",-.058,.403,.55,.035,.051,.057,.27),f("brass",-.079,.413,.552,.008,.027,.036,.27),o("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),v("rubber",new d0(new Jn([Nt(-.069,.411,.548),Nt(-.054,.53,.347),Nt(-.034,.723,.094),Nt(-.033,.796,-.46)]),12,.005,5)),v("red",new d0(new Jn([Nt(.041,.429,-.078),Nt(.035,.351,.078),Nt(.051,.353,.505),Nt(.06,.327,.59)]),12,.005,5)),o("mustard",[0,.69,.104],[0,.731,.115],.034),i("black",0,.849,.158,.083,.032,.1),i("rubber",0,.873,.186,.091,.025,.099),i("rubber",0,.875,.074,.045,.022,.102,-.054),o("paint",[0,.306,0],[0,.728,-.52],.048,12),o("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),o("paint",[0,.697,-.533],[0,.869,-.494],.037),o("cream",[0,.743,-.523],[0,.785,-.513],.038),o("midnight",[0,.485,.051],[0,.821,-.505],.019),f("black",0,.559,-.224,.121,.087,.378,.682),f("navy",0,.573,-.213,.124,.069,.326,.682),f("rust",0,.452,-.091,.132,.092,.031,.682),f("cream",0,.645,-.317,.124,.074,.032,.682),o("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),o("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),o("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),o("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),f("rubber",-.082,.322,.387,.024,.029,.05);for(const P of[-1,1]){f("metal",P*.063,.641,-.289,.008,.053,.022,.682);for(let T=0;T<4;T++)f("led",P*.064,.52+T*.012,-.15-T*.015,.005,.015,.009,.682)}m("black",.081,.327,.59,.043,.008);for(const P of[-1,1])o("rubber",[.081,.306+P*.097,0],[.081,.327+P*.043,.59],.005,6);b(B),f("alarm",0,0,0,.16,.043,.012),j.stop=b(B),j.stop.name="Én · brake lamp",j.stop.position.set(0,.669,.833),m("black",.081,0,0,.097,.009);for(let P=0;P<5;P++){const T=P*Ot*.4;o("metal",[.081,0,0],[.081,.097*Math.cos(T),.097*Math.sin(T)],.009,6)}o("metal",[-.117,0,0],[.117,0,0],.027);for(const P of[-1,1])o("black",[P*.102,0,0],[P*.102,P*.167,0],.012),o("metal",[P*.102,P*.167,0],[P*.148,P*.167,0],.009);j.crank=b(B),j.crank.name="crank",j.crank.position.y=.306,f("rubber",0,0,0,.092,.024,.074),f("mustard",0,0,.038,.062,.012,.004);const O=b(j.crank),W=O.clone();return O.position.set(.148,.167,0),W.position.set(-.148,-.167,0),j.crank.add(W),j.pedals=[W,O],r(j,!0)}function p(j){const B=j.root.clone();B.name="Skyway · Xe máy điện",e.add(B);const Z=B.getObjectByName("frame");f("midnight",0,.863,.701,.371,.159,.264),f("mustard",0,.944,.701,.382,.036,.275),f("rubber",0,.921,.702,.38,.012,.273),f("metal",0,.905,.845,.061,.047,.009),f("alarm",0,.828,.835,.254,.018,.005);for(const E of[-1,1]){f("cream",E*.191,.864,.701,.008,.027,.216),i("mustard",E*.2,.504,.328,.031,.096,.232,-.06);for(const O of[.267,.313])f("ivory",E*.231,.509,O,.004,.092,.022,.54);f("led",E*.231,.473,.41,.006,.013,.122)}return b(Z),{root:B,frame:Z,indicatorFront:B.getObjectByName("turn.front"),indicatorRear:B.getObjectByName("turn.rear"),steer:B.getObjectByName("steer"),back:B.getObjectByName("back"),front:B.getObjectByName("front")}}function h(){const j=new Vt;j.name="Skyway · carriage bank",e.add(j),f("black",0,-.091,0,1.17,.154,2.14),f("metal",0,-.012,0,2*z0.halfWidth-.006,.024,2*z0.halfLength-.006);for(const A of[-1,1]){f("mustard",A*.554,-.041,0,.084,.09,2.18),f("mustard",0,-.041,A*1.052,1.024,.09,.076),f("rubber",A*.332,.002,0,.279,.004,1.968),f("black",A*.114,.002,0,.017,.004,1.955),f("metal",A*.489,-.121,0,.145,.133,2.032);for(const V of[-.82,0,.82])f("ember",A*.557,.006,V,.03,.005,.251),f("ember",A*.5975,-.046,V,.005,.021,.254);for(let V=-5;V<=5;V++)f("ash",A*.332,.005,V*.183,.235,.003,.021);for(const V of[-.929,.929])o("brass",[A*.558,.003,V],[A*.558,.008,V],.018,6)}o("midnight",[0,-.244,0],[0,-.163,0],.312,12),o("brass",[0,-.249,0],[0,-.211,0],.269,12);const B=b(j),Z=ii.map(A=>{const V=A.id?B.clone():B;return V.name="Skyway · berth "+A.number,A.id&&j.add(V),V.position.set(A.deckX,A.y-z0.drop,A.deckZ),V.rotation.y=A.yaw,V}),E=new Vt;j.add(E),E.visible=!1;const O=5;for(let A=0;A<O;A++){const V=A/O,D=(A+1)/O,Q=.194-.021*A;o(A?"metal":"midnight",[0,V,0],[0,D,0],Q,10),o("rust",[0,D-.008,0],[0,D-.002,0],Q+.028,10),o("brass",[0,D-.002,0],[0,D,0],Q+.024,10)}const W=b(E);W.name="Skyway · ram",o("metal",[0,0,0],[0,1,0],.098,8),o("mustard",[0,0,0],[0,.52,0],.135,8),o("black",[0,.44,0],[0,.471,0],.14,8);const P=b(E);P.name="Skyway · transfer arm";const T=Nt(0,1,0),G=Nt(0,0,0);for(const A of[-1,1]){for(const V of[-.81,.81])o("black",[.54*A,0,V],[.54*A,.394,V],.028,7),o("metal",[.54*A,.388,V],[.54*A,.793,V],.018,7),o("mustard",[.54*A,.35,V],[.54*A,.412,V],.032,7);o("mustard",[.54*A,.793,-.83],[.54*A,.793,.83],.027,8),o("black",[.54*A,.793,-.368],[.54*A,.793,.368],.029,8),o("metal",[.54*A,.38,-.81],[.54*A,.38,.81],.016,6);for(const V of[-.74,.74])f("ember",A*.54,.814,V,.042,.019,.081)}const $=b(E);$.name="Skyway · interlocks";let ee=null;function L(A){const V=Z[A.id];V.position.set(A.deckX,A.y-z0.drop,A.deckZ),V.rotation.y=A.yaw}return A=>{const V=A!=null&&A.lift?A.station:null;if(ee&&ee!==V&&L(ee),E.visible=!!V,ee=V,!V)return;const D=Z[V.id],Q=jr(V);D.position.set(A.x,A.y,A.z),D.rotation.y=A.yaw;const ae=Math.max(0,A.y-Q);W.visible=ae>.613,W.position.set(V.x,Q,V.z),W.scale.y=Math.max(.001,ae-.61),P.visible=ae>.225,P.position.set(V.x,A.y-.61,V.z),G.set(A.x-V.x,.401,A.z-V.z),P.scale.y=G.length(),P.quaternion.setFromUnitVectors(T,G.normalize());const ne=Math.max(0,Math.min(1,ae/.54,(V.y-z0.drop-A.y)/.54));$.visible=ne>.012,$.scale.y=Math.max(.001,ne*ne*(3-2*ne)),$.position.copy(D.position),$.rotation.y=A.yaw}}function w(j,B){var ee,L;const{root:Z,frame:E,steer:O,back:W,front:P,crank:T,pedals:G}=j,$=B.indicator??s(B,((ee=n.uniforms.time)==null?void 0:ee.value)??0);if(j.indicatorFront.visible=j.indicatorRear.visible=!!$,j.indicatorFront.position.x=$*(T?.121:.139),j.indicatorRear.position.x=$*(T?.121:.158),Z.visible=!0,Z.position.set(B.x,B.y,B.z),Z.rotation.set(B.grade||0,B.yaw,0,"YXZ"),E.rotation.z=B.lean,O.rotation.y=B.bar,W.rotation.x=P.rotation.x=B.spin,T){T.rotation.x=B.crank,G[0].rotation.x=G[1].rotation.x=-B.crank;const A=z(B,((L=n.uniforms.time)==null?void 0:L.value)??0);j.gauge.scale.x=Math.max(.02,Math.min(1,B.speed/9)),j.levers[0].rotation.y=.4*A,j.levers[1].rotation.y=-.4*A,j.stop.visible=A>.2&&B.phase!=="mount"}}const k=is.map((j,B)=>a(B));function M(j,B){function Z(P,T,G=!1){const $=d.length;T();for(let ee=$;ee<d.length;ee++)d[ee].o.joint=4+P+(G?3:0)}function E(P){f("metal",0,.823,.655,P,.042,.36);for(const T of[-1,1])o("metal",[T*.133,.67,.68],[T*.175,.821,.763],.014,4)}function O(P,T,G,$,ee,L,A,V=0){v(P,(B?new Bt(1,7,4):new cr(1,0)).scale(ee,L,A).rotateZ(V).translate(T,G,$))}function W(P,T){if(f(P,0,T,.654,.516,.172,.342),f(P,0,T+.087,.654,.542,.026,.365),!!B){f("midnight",0,T+.008,.828,.471,.083,.007);for(let G=-4;G<=4;G++)f(P,.053*G,T+.008,.833,.022,.094,.007);for(const G of[-1,1])f("black",G*.259,T+.019,.654,.005,.045,.117)}}j==="motorbike"?(Z(0,()=>{E(.521),o("tarp",[-.292,.938,.634],[.292,.938,.634],.105,B?10:6);for(const P of[-1,1])f("navy",P*.225,.644,.575,.149,.333,.359,-.067),f("mustard",P*.225,.739,.571,.165,.127,.362,-.067),f("chalk",P*.225,.595,.763,.109,.023,.008,-.067),o("black",[P*.162,.938,.634],[P*.19,.938,.634],.11,B?10:6),B&&(o("midnight",[P*.292,.938,.634],[P*.297,.938,.634],.065,8),f("rubber",P*.176,.876,.746,.026,.143,.012),f("brass",P*.176,.873,.755,.035,.028,.01),f("black",P*.225,.725,.761,.03,.167,.015,-.067),f("metal",P*.225,.699,.77,.041,.034,.01))}),Z(1,()=>{E(.484),f("cardboard",0,.96,.653,.504,.231,.367),f("cardboard",.014,1.16,.644,.413,.168,.344),f("cream",0,.962,.839,.069,.222,.005),f("cream",.014,1.158,.819,.061,.16,.005),f("cream",.014,1.246,.644,.061,.005,.342);for(const P of[-1,1])if(o("red",[P*.211,.815,.846],[P*.143,1.248,.821],.01,4),f("red",P*.143,1.248,.644,.018,.012,.358),B){o("red",[P*.211,.815,.459],[P*.143,1.248,.465],.01,4),f("ivory",P*.253,.964,.632,.006,.089,.148);for(const T of[-1,1])f("black",P*.258,.965+T*.017,.624,.004,.012,.109)}})):j==="scooter"?(Z(0,()=>{E(.534),W("red",.93);for(const P of[-1,1])f("linen",P*.187,.935,.842,.018,.238,.012),O("plant",P*.114,1.089,.659,.145,.124,.165),O("leaves",P*.226,1.114,.661,.084,.186,.062,-P*.67);for(let P=0;P<(B?9:5);P++){const T=P*2.4,G=Math.cos(T)*(.09+.117*(P%2)),$=.643+Math.sin(T)*.129,ee=1.214+.051*Math.sin(T*.6)-.053*(P%2);O(P%3?"yellow":"orange",G,ee,$,.083,.074,.084),B&&o("green",[.83*G,1.032,$],[G,ee,$],.009,4)}}),Z(1,()=>{f("black",0,.641,-.692,.343,.015,.258),O("fabric",0,.749,-.705,.172,.128,.125),O("leaves",-.096,.841,-.728,.085,.126,.061,.35),O("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const P of[-1,1])o("metal",[P*.079,.598,-.528],[P*.146,.643,-.744],.009,4),f("brass",P*.169,.714,-.811,.01,.156,.011),f("brass",P*.169,.79,-.688,.01,.012,.259);if(f("brass",0,.79,-.814,.341,.016,.012),B){for(let P=-3;P<=3;P++)f("metal",P*.044,.714,-.811,.005,.152,.006);for(const P of[.684,.738])f("metal",0,P,-.814,.342,.007,.006)}},!0)):(Z(0,()=>{E(.549);for(const P of[-1,1]){const T=P*.132;if(o("tarp",[T,.844,.668],[T,1.144,.668],.127,B?10:6),O("tarp",T,1.142,.668,.131,.097,.131),o("tarp",[T,1.211,.668],[T,1.27,.668],.046,6),o("ivory",[T,1.264,.668],[T,1.294,.668],.052,6),B){for(const G of[.875,1.086])o("bluePaint",[T,G,.668],[T,G+.018,.668],.131,10);f("black",P*.266,.988,.664,.013,.044,.238),f("metal",P*.265,.906,.775,.018,.191,.016)}}f("black",0,.988,.793,.54,.044,.017),f("cream",0,.99,.806,.123,.062,.01)}),Z(1,()=>{E(.542),W("green",.93),W("green",1.116),f("tarp",0,1.232,.655,.548,.061,.369);for(const P of[-1,1])f("mustard",P*.156,1.04,.847,.019,.454,.012),f("mustard",P*.156,1.269,.654,.019,.011,.393),B&&f("metal",P*.156,1.113,.856,.033,.042,.011)}),Z(2,()=>{E(.43),f("paint",0,.994,.694,.457,.309,.352),f("black",0,1.144,.694,.464,.018,.364),f("chalk",0,1.162,.694,.469,.024,.366),f("chalk",0,1.038,.874,.452,.051,.009);for(const P of[-1,1])f("chalk",.23*P,1.038,.694,.009,.051,.356),S(.164*P,.927,.874,.074,.043,.011),B&&(f("black",.147*P,.996,.881,.019,.311,.008),f("metal",.147*P,1.078,.887,.04,.042,.009),f("rubber",.147*P,1.176,.694,.019,.009,.37))}))}function S(...j){f("alarm",...j),d[d.length-1].o.stop=!0}function F(j,B){var re;const Z=j==="motorbike",E=B?10:6,O=(oe,me,ge,we,Ve,ve,Pe,Te=0)=>v(oe,new Bt(1,E,B?6:4).scale(Ve,ve,Pe).rotateX(Te).translate(me,ge,we)),W=(oe,me,ge,we,Ve,ve=Ot*2)=>v(oe,new Ln(we,Ve,B?6:4,B?20:12,ve).rotateY(Ot/2).translate(0,me,ge)),P=oe=>{if(W("rubber",.26,oe,.206,.054),B){W("metal",.26,oe,.15,.013),f("mustard",0,.378,oe,.027,.036,.023);for(let me=0;me<6;me++){const ge=me*Ot/3;o("metal",[0,.26,oe],[0,.26+.15*Math.cos(ge),oe+.15*Math.sin(ge)],.012,4)}}o("black",[-.06,.26,oe],[.06,.26,oe],B?.085:.161,E),B&&o("brass",[-.086,.26,oe],[.086,.26,oe],.03,8)};P(.59);const T=d.length;P(-.59);const G=d.length;W("paint",.26,-.59,.298,Z?.021:.046,Ot);for(const oe of[-1,1])o(Z?"brass":"metal",[oe*.079,.26,-.59],[oe*.065,.94,-.45],.024,6),o("rubber",[0,.991,-.448],[oe*.33,1.01,-.424],.022,6),B?(o("metal",[oe*.079,.26,-.59],[oe*.074,.448,-.55],.03,6),o("metal",[oe*.19,1.013,-.434],[oe*.297,1.163,-.52],.008,4),O("black",oe*.297,1.163,-.523,.066,.045,.021),O("metal",oe*.297,1.163,-.509,.059,.036,.012),o("black",[oe*.069,.921,-.485],[oe*.154,.919,-.53],.013,4),O("ember",oe*.161,.919,-.54,.033,.026,.036)):f("ember",oe*.145,.976,-.466,.055,.055,.045),d.at(-1).o.blink=!0;if(Z)o("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),o("midnight",[0,.94,-.425],[0,.94,-.612],.116,E),o("metal",[0,.94,-.611],[0,.94,-.641],.119,B?16:10),o("bulb",[0,.94,-.642],[0,.94,-.65],.093,B?16:10),B&&f("black",0,.94,-.651,.19,.01,.005);else if(O("paint",0,.684,-.472,.173,.312,.089,.243),O("paint",0,.956,-.517,.177,.104,.11),f("black",0,.944,-.602,.275,.095,.065),f("led",0,.95,-.638,.237,.048,.014),B){f("metal",0,.948,-.651,.024,.066,.014);for(const oe of[-1,1])f("chalk",oe*.066,.697,-.556,.028,.196,.012,.24)}const $=d.length;O("rubber",0,.706,.311,.188,.079,.414,-.071),f("black",0,.633,.588,.319,.094,.29),f("alarm",0,.616,.748,.178,.046,.051),S(0,.658,.739,.287,.019,.026);for(const oe of[-1,1])o("metal",[oe*.084,.26,.59],[oe*.078,.326,.006],.032,6),o("black",[oe*.092,.26,.59],[oe*.118,.624,.408],.024,6),B?(o("metal",[oe*.094,.29,.575],[oe*.109,.513,.463],.032,6),f("rubber",oe*.198,.261,-.085,.095,.03,.137),O("ember",oe*.144,.613,.732,.033,.024,.036)):f("ember",oe*.132,.616,.735,.055,.042,.045),d.at(-1).o.blink=!0;if(Z){O("paint",0,.684,-.197,.162,.139,.266,-.211),O("paint",0,.554,.264,.154,.134,.291,-.092),f("black",0,.431,-.066,.22,.224,.27),o("metal",[.13,.211,.171],[.13,.383,.801],.065,E);for(const oe of[-1,1])o("black",[oe*.073,.315,-.196],[oe*.063,.798,-.444],.023,6),o("black",[oe*.117,.292,-.162],[oe*.141,.651,.331],.021,6),B&&(o("metal",[oe*.107,.358,-.117],[oe*.197,.26,-.085],.016,5),o("chalk",[oe*.152,.711,-.289],[oe*.162,.693,-.191],.012,5),o("chalk",[oe*.162,.693,-.191],[oe*.14,.672,-.064],.012,5),o("metal",[oe*.149,.677,.45],[oe*.14,.788,.687],.011,5));if(B){o("metal",[0,.799,-.227],[0,.835,-.227],.041,10),o("black",[.13,.375,.779],[.13,.39,.817],.043,10),o("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),o("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let oe=0;oe<5;oe++)f("metal",0,.384+.027*oe,-.086,.272,.011,.249)}}else if(f("black",0,.238,-.058,.394,.083,.65),f("paint",0,.365,-.309,.265,.137,.345,.91),O("paint",0,.487,.278,.224,.207,.471,-.109),f("midnight",0,.41,.06,.339,.238,.202),B)for(const oe of[-1,1]){o("chalk",[oe*.218,.521,.19],[oe*.225,.509,.313],.012,5);for(let me=0;me<4;me++)f("black",oe*.22,.465,.263+me*.026,.009,.049,.009,-.47)}if(B){f("black",0,.552,.693,.111,.109,.031,-.21),f("ivory",0,.512,.721,.149,.096,.021,-.21);for(let oe=-2;oe<=2;oe++)f("black",.023*oe,.512,.731,.012,.039,.008,-.21)}M(j,B);let ee=0,L=0;for(const{g:oe}of d)ee+=oe.attributes.position.count,L+=((re=oe.index)==null?void 0:re.count)??oe.attributes.position.count;const A=new qt,V=new Uint16Array(L),D=new ei(ee*3,3),Q=new m0(ee*4,4,!0),ae=new U0(ee*4,4),ne=new m0(ee*4,4),te=new it,K=oe=>Math.round(Math.sqrt(oe)*255);let se=0,ie=0;for(let oe=0;oe<d.length;oe++){const{mat:me,g:ge,o:we}=d[oe],Ve=me===Qn.paint?-2:me===Qn.chalk?-3:-1,ve=we.joint??(oe<T?1:oe<G?2:oe<$?3:0),{position:Pe,normal:Te}=ge.attributes;te.set("#"+me[1]);const Ze=K(te.r),ct=K(te.g),nt=K(te.b),Xt=Math.round((me[2]||0)*100),ot=we.blink?7:we.stop?6:me[3]||0;for(let Xe=0;Xe<Pe.count;Xe++){const on=se+Xe;D.setXYZ(on,Pe.getX(Xe),Pe.getY(Xe),Pe.getZ(Xe)),Q.setXYZ(on,Te.getX(Xe),Te.getY(Xe),Te.getZ(Xe)),ae.setXYZW(on,Ze,ct,nt,me[0]),ne.setXYZW(on,Ve,ve,Xt,ot)}if(ge.index)for(const Xe of ge.index.array)V[ie++]=se+Xe;else for(let Xe=0;Xe<Pe.count;Xe++)V[ie++]=se+Xe;se+=Pe.count}return A.setAttribute("position",D),A.setAttribute("normal",Q),A.setAttribute("tint",ae),A.setAttribute("params",ne),A.setIndex(new yt(V,1)),d.length=0,A}const H=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5","733442","d7aa32","212931","408e95","bbe4ed","c11a14","c89966","dadeda","e1bfa7","1f293c","e47829","476662","7b1526","3e7093","c89521","40824c","93487f","c64411","acbfd5","3a4a61","e55451","efd6c1","178289","85443b","c4d08a","a52c23","ffc05c","407c6f","cf9761","f8e2a2","15667a","622b31"].map(j=>new it("#"+j)),q=new WeakMap;function z(j,B){let Z=q.get(j);Z||(Z={time:B,speed:j.speed,until:-1},q.set(j,Z));const E=B-Z.time;return E<0||E>.25?Z.until=-1:E>0&&Z.speed-j.speed>1.1*E&&(Z.until=B+.21),Z.time=B,Z.speed=j.speed,j.speed<.16?1:Math.max(0,Math.min(1,(Z.until-B)/.09))}function R(){const j=H.length,B=[Object.create(null),Object.create(null)],Z=[],E=new At({glslVersion:n.glslVersion,uniforms:n.uniforms,side:n.side,vertexShader:`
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
    ${n.fragmentShader}
    #undef main
    void main(){
     if(props.w<.5){bodySurface();return;}
     float facing=max(0.,dot(normalize(wn),normalize(cameraPosition-wp)));
     float intensity=props.w<2.5?3.+9.*facing*facing:props.w==4.?3.6:2.4;
     color=vec4(pigments.rgb*intensity,1.);
    }`});function O(L,A,V){const D=new T1(A,V,j);return D.name=L,D.count=0,D.visible=!1,D.instanceMatrix.setUsage(Ft),D.frustumCulled=!1,e.add(D),D}const W=l.material.clone();W.vertexShader=W.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const P=O("Skyway · contacts",l.geometry,W);function T(L,A){const V=B[+A];if(V[L.kind])return V[L.kind];const D=L.kind+(A?".near":".far"),Q=O("Skyway · "+D,F(L.kind,A),E),ae=ne=>new vn(new Float32Array(ne*j),ne).setUsage(Ft);return Q.geometry.setAttribute("drive",ae(4)),Q.geometry.setAttribute("blink",new vn(new Int8Array(j),1).setUsage(Ft)),Q.geometry.setAttribute("payload",new vn(new Uint8Array(j),1).setUsage(Ft)),Q.instanceColor=ae(3),Z.push(Q),V[L.kind]=Q,Q}const G=new Ge,$=new _t(0,0,0,"YXZ");function ee(L){L.visible=L.count>0,L.visible&&(L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0,L.geometry.attributes.drive.needsUpdate=!0,L.geometry.attributes.payload.needsUpdate=!0,L.geometry.attributes.blink.needsUpdate=!0))}return L=>{var V;const A=((V=n.uniforms.time)==null?void 0:V.value)??0;P.count=0;for(const D of Z)D.count=0;if(L){for(const D of L.traffic)if(D.visible){const Q=(L.x-D.x)**2+(L.y-D.y)**2+(L.z-D.z)**2,ae=T(D,Q<169),ne=ae.count++;G.makeRotationFromEuler($.set(D.grade,D.yaw,D.lean)).setPosition(D.x,D.y,D.z),ae.setMatrixAt(ne,G),ae.setColorAt(ne,H[D.style]),ae.geometry.attributes.drive.setXYZW(ne,Math.cos(D.spin),Math.sin(D.spin),Math.sin(D.bar),z(D,A)),ae.geometry.attributes.blink.setX(ne,s(D,A)),ae.geometry.attributes.payload.setX(ne,D.style%3),G.makeRotationFromEuler($.set(D.grade,D.yaw,0)).setPosition(D.x,D.y+.012,D.z),P.setMatrixAt(P.count++,G)}}ee(P);for(const D of Z)ee(D)}}let U,Y,C,I;const N=h(),_=Bc(e,n.uniforms),X=Ec(e,n.uniforms,H,z);function J(j,B,Z){if((j==null?void 0:j.phase)==="dismount"){if((I==null?void 0:I.station)!==j.station){const{station:ee,x:L,y:A,z:V,yaw:D,dir:Q,pedal:ae,spin:ne,crank:te}=j;I={station:ee,x:L,y:A,z:V,yaw:D,dir:Q,pedal:ae,spin:ne,crank:te,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return I.time=Z,I.ready=Z+1,j}if(j||!B||!I||Z<I.time)return I=null,j;const E=I.station,O=Math.cos(E.dockYaw),W=Math.sin(E.dockYaw),P=B.x-E.x,T=B.z-E.z,G=Math.abs(P*O-T*W),$=Math.abs(P*W+T*O);return I.y<B.y+1.8&&G<.35&&$<1||(I.clock||Z>=I.ready&&(G>z0.halfWidth+.25||$>z0.halfLength+.25))&&(Tr(I,Math.min(.1,Z-I.time)),!I.lift)?(I=null,null):(I.time=Z,I)}return(j,B=0,Z,E)=>{var T,G;const O=(T=j==null?void 0:j.bike)!=null&&T.sky?j.bike:null,W=(G=j==null?void 0:j.fleet)==null?void 0:G.bikes;if(W)for(let $=0;$<k.length;$++)W[$]===O?k[$].root.visible=!1:w(k[$],W[$]);U&&(U.root.visible=!1),Y&&(Y.root.visible=!1);const P=J(O,j==null?void 0:j.p,B);N(P),_(O,Z),O!=null&&O.traffic?(C??(C=R()))(O):C==null||C(null),X(O,B,Z,E),P&&w(P.pedal?U??(U=c()):Y??(Y=p(k[1])),P)}}const yo=new fe;function sn(e,n,t,d,v,b){const f=2*Math.PI*v/4,i=Math.max(b-2*v,0),o=Math.PI/4;yo.copy(n),yo[d]=0,yo.normalize();const m=.5*f/(f+i),l=1-yo.angleTo(e)/o;return Math.sign(yo[t])===1?l*m:i/(f+i)+m+m*(1-l)}class so extends wt{constructor(n=1,t=1,d=1,v=2,b=.1){const f=v*2+1;if(b=Math.min(n/2,t/2,d/2,b),super(1,1,1,f,f,f),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:d,segments:v,radius:b},f===1)return;const i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;const o=new fe,m=new fe,l=new fe(n,t,d).divideScalar(2).subScalar(b),g=this.attributes.position.array,u=this.attributes.normal.array,s=this.attributes.uv.array,y=g.length/6,x=new fe,r=.5/f;for(let a=0,c=0;a<g.length;a+=3,c+=2)switch(o.fromArray(g,a),m.copy(o),m.x-=Math.sign(m.x)*r,m.y-=Math.sign(m.y)*r,m.z-=Math.sign(m.z)*r,m.normalize(),g[a+0]=l.x*Math.sign(o.x)+m.x*b,g[a+1]=l.y*Math.sign(o.y)+m.y*b,g[a+2]=l.z*Math.sign(o.z)+m.z*b,u[a+0]=m.x,u[a+1]=m.y,u[a+2]=m.z,Math.floor(a/y)){case 0:x.set(1,0,0),s[c+0]=sn(x,m,"z","y",b,d),s[c+1]=1-sn(x,m,"y","z",b,t);break;case 1:x.set(-1,0,0),s[c+0]=1-sn(x,m,"z","y",b,d),s[c+1]=1-sn(x,m,"y","z",b,t);break;case 2:x.set(0,1,0),s[c+0]=1-sn(x,m,"x","z",b,n),s[c+1]=sn(x,m,"z","x",b,d);break;case 3:x.set(0,-1,0),s[c+0]=1-sn(x,m,"x","z",b,n),s[c+1]=1-sn(x,m,"z","x",b,d);break;case 4:x.set(0,0,1),s[c+0]=1-sn(x,m,"x","y",b,n),s[c+1]=1-sn(x,m,"y","x",b,t);break;case 5:x.set(0,0,-1),s[c+0]=sn(x,m,"x","y",b,n),s[c+1]=1-sn(x,m,"y","x",b,t);break}}static fromJSON(n){return new so(n.width,n.height,n.depth,n.segments,n.radius)}}const N0=Math.PI,mn=2*N0,Hc=(...e)=>new fe(...e),Gc=["Pelvis","Chest","Head","L thigh","L shin","L foot","R thigh","R shin","R foot","L arm","L forearm","L hand","R arm","R forearm","R hand"];function hi(e=3209){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Lt(e,n,t){const d=[],v=[],b=[];for(let i=0;i<=n;i++)for(let o=0;o<=e;o++){const m=o/e,l=i/n,[g,u,s,y=m,x=l]=t(m,l);if(d.push(g,u,s),v.push(y,x),o&&i){const r=i*(e+1)+o;b.push(r-e-2,r-e-1,r,r-e-2,r,r-1)}}const f=new qt;return f.setAttribute("position",new rt(d,3)),f.setAttribute("uv",new rt(v,2)),f.setIndex(b),f.computeVertexNormals(),f}function z1(e,n){const t=Math.min(e.length-2,Math.floor(n*(e.length-1))),d=n*(e.length-1)-t;return Array.from({length:Math.max(e[t].length,e[t+1].length)},(v,b)=>e0.lerp(e[t][b]??0,e[t+1][b]??0,d))}function ys(e,n){const d=document.createElement("canvas");d.width=d.height=512;const v=d.getContext("2d"),b=v.createImageData(512,512),f=hi(e);for(let o=0;o<b.data.length;o+=4){const m=o/4%512,l=o/4/512|0,g=174+60*f()+14*Math.sin(m*1.57+l*.54)+10*Math.sin(l*1.57)-(m%32<1||l%32<1?16:0);b.data.set([g,g,g,255],o)}v.putImageData(b,0,0);for(let o=0;o<4500;o++){v.fillStyle=f()<.7?"rgba(22,19,17,.39)":"rgba(255,255,255,.63)";const m=f()*512,l=f()*512;if(v.fillRect(m,l,f()*1.3,1+f()*3),n&&o%28===0){v.fillStyle="rgba(20,31,36,.64)";for(let g=0;g<38;g++)v.fillRect(m+(f()-.5)*f()*25,l+(f()-.5)*f()*37,1+f()*3,f()*6)}}const i=new j1(d);return i.wrapS=i.wrapT=Ma,i.anisotropy=4,i}function _c(e){const n=ys(201,!1),t=ys(523,!0),d=(b,f,i,o=0,m=null,l={})=>new ti({name:b,color:f,roughness:i,metalness:o,map:m,side:In,...l}),v=(b,f,i=.59,o=n)=>d(b,f,i,0,o,{bumpMap:o,bumpScale:62e-5,roughnessMap:o});return{face:d("Lan · complexion",16777215,.67,0,e,{vertexColors:!0,bumpMap:n,bumpScale:13e-5}),glint:d("Corneal reflection",10862276,.23,0,null,{emissive:7702404}),neck:d("Throat",12090204,.78,0,null,{vertexColors:!0,bumpMap:n,bumpScale:12e-5}),skin:d("Skin",13077875,.71),nail:d("Nail bed",13735812,.48),lip:d("Lip seam",7486514,.65),hair:d("Black hair",1117969,.57),silk:d("Sheen",2169114,.49),strand:d("Flyaway",2167830,.54),coat:v("Petrol shell",3294539,.73),web:v("Harness",2631466,.68),cloth:v("Padded twill",4279124,.85),orange:v("Rescue orange",12931100,.78,t),rubber:d("Elastomer",1251613,.66),rim:d("Piping",5858920,.41,.2),alloy:d("Weathered titanium",8751238,.35,.68),body:d("Graphite",2699576,.35,.48),copper:d("Copper",13926726,.3,.65),tape:v("Reflective trim",11651506,.28),red:d("Cable",12793878,.42),lamp:d("Optical status",9240575,.19,0,null,{emissive:322559,emissiveIntensity:1.7}),glass:d("Black ceramic",528914,.18,.24)}}function Wc(e,n,t=!1){const d=new Vt;d.name="Lan Nguyen";const v=Gc.map((a,c)=>{const p=new Vt;return p.name=a,p.userData.joint=c,d.add(p),p}),b=new Map,f=hi(),i=n>0;let o,m;function l(a,c){o=a,m=c}function g(a,c,p=[0,0,0],h=[0,0,0]){c.rotateX(h[0]||0),c.rotateY(h[1]||0),c.rotateZ(h[2]||0),c.translate(...p);const w=[o,m,a].join("/");if(b.has(w)||b.set(w,[]),t&&!c.index){const k=c.attributes.position.count,M=k>65535?new Uint32Array(k):new Uint16Array(k);for(let S=0;S<k;S++)M[S]=S;c.setIndex(new yt(M,1))}b.get(w).push(!t&&c.index?c.toNonIndexed():c)}function u(a,c,p,h,w=i?22:12){g(a,new Bt(1,w,Math.max(6,w>>1)).scale(...p),c,h)}function s(a,c,p,h=0,w){const k=h?new so(...p,i?2:1,h):new wt(...p);g(a,k,c,w)}function y(a,c,p,h=i?6:4,w){const k=new Jn(c.map(M=>Hc(...M)));g(a,new d0(k,w??(c.length===2?1:(c.length-1)*(i?5:3)),p,h,!1))}function x(a,c,p=0,h=i?40:20,w=null){const k=(c.length-1)*(i?3:w?2:1);g(a,Lt(h,k,(M,S)=>{const[F,H,q,z=0,R=0]=z1(c,S),U=mn*M,Y=p*(.64*Math.sin(.147*F+3*Math.cos(U)+.65*Math.sin(7*U))+.36*Math.sin(U*12+.065*F)),C=[R-(H+Y)*Math.sin(U),F,z-(q+Y)*Math.cos(U),2*M,S];return w&&w(C,F,U),C}))}function r(){for(const[a,c]of b){const[p,h,w]=a.split("/"),k=Bo(c);if(k.scale(.001,.001,.001),w==="neck"){const S=k.attributes.position,F=[];for(let H=0;H<S.count;H++){const q=S.getY(H),z=Math.abs(S.getX(H)),R=1-.45*e0.smoothstep(q,.468,.529)-.1*e0.smoothstep(z,.056,.082);F.push(R,R,R)}k.setAttribute("color",new rt(F,3))}const M=new Ce(k,e[w]);M.name=a,M.userData={part:p,finish:w},M.castShadow=!0,M.receiveShadow=!0,v[+h].add(M),c.forEach(S=>S.dispose())}return b.clear(),{root:d,bones:v,materials:e}}return{set:l,put:g,sphere:u,box:s,cable:y,loft:x,finish:r,r:f,high:i}}const{sin:Se,cos:et,PI:He,abs:qo}=Math,dt=2*He,C1=(...e)=>new fe(...e),We=(e,n)=>Array.from({length:e},(t,d)=>n(d)),Xc={steel:[10726578,.27,.83],nickel:[14013898,.2,.72],graphite:[3423810,.35,.56],lacquer:[1053720,.146,.34],glass:[1521206,.16,.31],black:[1054234,.63],rubber:[2237219,.72],patina:[4353385,.47,.55],gold:[14193477,.27,.77],copper:[12016172,.31,.76],ceramic:[14934745,.29,.09],milk:[15656919,.51],saffron:[15233316,.33,.18],signal:[14629404,.36],mint:[7401184,.24,.2,3538881],fire:[16761678,.3,.12,16736295],plum:[9983185,.29,.11],denim:[3294293,.76],band:[5534068,.8],rib:[1845552,.79],carbon:[4477526,.5,.31],chalk:[14078653,.79],rain:[2179141,.55],tape:[12833477,.34,.29],orange:[14962972,.6],strap:[3027765,.83]},$c=["Soft-Halo","Cassette","Ceramic","DANCO","Isolator","Forearm","Cuff","Tee","Storm"];function Yc(e){const n=new Vt,t=new Map,d=new Map;n.name=$c[e];let v=new Ge,b=n.name;function f(a,c,p,h){const w=v,k=b;v=v.clone().multiply(new Ge().makeRotationFromEuler(new _t(...p)).setPosition(...c)),b=a,h(),v=w,b=k}function i(a,c,p=[0,0,0],h=[],w=[1,1,1]){const k=new Ge().makeRotationFromEuler(new _t(...h)).scale(C1(...w)).setPosition(...p);c.applyMatrix4(k.premultiply(v)),c.index||c.setIndex(We(c.attributes.position.count,S=>S));const M=b+"/"+a;t.has(M)||t.set(M,[]),t.get(M).push(c)}const o=(a,c,p,h=0,w)=>i(a,h?new so(...p,1,h):new wt(...p),c,w),m=(a,c,p,h)=>i(a,new Bt(1,20,14),c,h,p);function l(a,c,p,h,w=48,k=[0,0,0]){i(a,new tt(p,p,h,w).rotateX(He/2),c,k)}function g(a,c,p,h,w,k=dt){i(a,new Ln(p,h,9,Math.max(8,Math.ceil(72*k/dt)),k),c,w)}function u(a,c,p,h,w=!1){const k=new Jn(c.map(M=>C1(...M)));if(i(a,new d0(k,h??(c.length===2?1:c.length*4),p,8)),w)for(const M of[c[0],c.at(-1)])m(a,M,[p,p,p])}function s(a,c,p,h,w,k,M=0){const S=(w-k)*et(M)*.5,F=(w-k)*Se(M)*.5;u(a,[[c-S,p-F,h],[c+S,p+F,h]],k/2,1,!0)}function y(a,c,p,h=1.2){l("black",[a,c,p],h*1.19,h*.22,20),l("steel",[a,c,p+h*.155],h,h*.22,20),l("black",[a,c,p+h*.28],h*.52,h*.1,6)}const x={group:f,put:i,box:o,bulb:m,disc:l,ring:g,line:u,slit:s,bolt:y};[Zc,Kc,ws,ws,Qc,Jc,el,ks,ks][e](x,e);for(const[a,c]of t){const[p,h]=a.split("/"),w=Bo(c);if(w.scale(.001,.001,.001),!d.has(h)){const[M,S,F=0,H=0]=Xc[h];d.set(h,new ti({name:h,color:M,roughness:S,metalness:F,emissive:H,emissiveIntensity:H?1.4:1,side:In}))}const k=new Ce(w,d.get(h));k.name=a,k.userData.part=p,n.add(k),c.forEach(M=>M.dispose())}const r=new g0().setFromObject(n,!0).getCenter(C1());for(const a of n.children)a.geometry.translate(-r.x,-r.y,-r.z);return n}function Zc({put:e,line:n,group:t,box:d,disc:v,bolt:b,slit:f}){const i=(m,l,g=0)=>[Se(m)*(84+g),l+8*et(m)-6*et(2*m),et(m)*(97+g)],o=[[-9,2],[-12,1],[-13,-1],[-12,-4],[-9,-6],[-4,-7],[5,-7],[10,-6],[12,-4],[13,-1],[12,1],[9,2],[-9,2]];e("band",Lt(128,12,(m,l)=>{const[g,u]=z1(o,l);return i(m*dt,g,u)}));for(const m of[-10,10])n("rib",We(85,l=>i(l*dt/84,m,2)),1.6,150);for(const m of[-1,1]){for(let l=0;l<60;l++)n("tape",[i(l*.047*m,8,2),i((l+.56)*.047*m,8,2)],.31);for(let l=0;l<7;l++){const g=m*(.25+l*.419);t("Liner",i(g,0,-8),[0,g,0],()=>{d("rib",[0,0,0],[21,18,6],3);for(const u of[-4,4])v("gold",[u,0,-3],2.86,1.2,24)})}t("Hinge",i(1.48*m,0,0),[0,m*1.48,0],()=>{d("graphite",[0,0,1],[38,28,10],4),d("nickel",[0,0,6],[32,23,5],2),d("black",[0,0,8],[22,18,4],2);for(const l of[-2,-1,0,1,2])d(l===-2?"mint":"steel",[l*3,0,10],[1.5,12,1])});for(const l of[-4,-1,2])n(l===-4?"patina":"gold",We(33,g=>i(m*(.18+1.13*g/32),l+2*Se(g*.24),2.3)),.52,48)}n("black",[[91,-7,12],[104,-15,20],[112,-36,41],[95,-48,66],[62,-29,83],[48,-6,81]],2.15,67),n("saffron",[[91,-7,12],[103,-15,20],[109,-36,41],[94,-45,65],[61,-27,82],[48,-6,81]],.85,67),t("Buckle",[0,-14,-97],[0,He,0],()=>{d("black",[0,0,0],[38,26,9],4);for(const m of[-1,1])d("graphite",[m*10,0,5],[17,25,6],2);d("saffron",[0,0,8],[11,12,4],1.7)}),t("Receiver",[0,2,98],[],()=>{d("rib",[0,0,1],[58,31,8],4),d("ceramic",[0,0,6],[54,28,10],4.6),d("graphite",[0,0,11],[36,17,3],1.5),d("black",[0,0,12],[35,15,2],1),f("mint",-6,0,13,13,2);for(let m=0;m<4;m++)v("nickel",[4+m*2.4,0,13],.64,.38,12);for(const m of[-22,22])b(m,0,11)})}function Kc({group:e,put:n,disc:t,ring:d,box:v,line:b,bolt:f,slit:i}){const o=(m,l,g,u=112)=>[u*et(m),l+u*Se(m),g];for(const m of[-10,10])b("steel",We(49,l=>o(l*He/48,66,m)),2.5,80);n("rubber",Lt(80,28,(m,l)=>o(.16+m*(He-.32),66,Se(l*dt)*18,105+et(l*dt)*8+Se(m*117)*.45)));for(const m of[-16,16])b("copper",We(49,l=>o(.19+l*(He-.38)/48,66,m,107)),.98,64);for(const m of[-1,1])e(m===1?"Tape":"Monitor",[m*91,0,0],[0,m*He/2,0],()=>{n("rubber",Lt(152,32,(l,g)=>{const u=l*dt,s=g*dt,y=11+Se(u*43+Se(u*7))*.54;return[(32+et(s)*y)*et(u),(43+et(s)*y)*Se(u),-3+14*Se(s)]})),v("rib",[0,0,6],[60,76,6],3);for(let l=-7;l<=7;l++)v("black",[0,l*4,2.92],[38-qo(l)*2,1.2,.2]);v("graphite",[0,0,21],[86,108,29],13),v("black",[0,0,32],[79,101,18],9),v("saffron",[0,0,39],[76,97,12],6),v("rubber",[0,0,45],[66,86,4],2);for(const l of[-1,1]){for(const g of[-1,1])f(l*28,g*37,47,1.65);b("graphite",[[l*43,0,23],[l*45,28,23],[l*35,56,22],[l*16,64,22],[0,65,22]],4),t("steel",[l*42,0,24],7,4,32,[0,He/2,0])}v("graphite",[0,67,22],[34,21,12],3);for(let l=-2;l<3;l++)v("black",[l*5,67,28],[3,12,1]);if(m===1){v("graphite",[0,4,47.5],[61,51,3],1.5),v("glass",[0,9,49],[55,30,3],1.5);for(const l of[-13,13])t("black",[l,9,51],11.5,1.5),d("copper",[l,9,52],8,1.8),t("milk",[l,9,52],5,1,12),t("black",[l,9,52.6],2.6,1,6);i("gold",0,-2,51,32,1);for(let l=-2;l<=2;l++)v(l===1?"signal":"nickel",[l*9,-15,50],[7,7,4],1);for(let l=0;l<12;l++)v(l<4?"mint":"carbon",[l*3.6-20,-30,47.1],[2,3+l*.42,.4]);t("gold",[14,-55,21],4,8,16,[He/2,0,0]),b("black",[[14,-58,21],[22,-77,21],[50,-83,15],[65,-70,10]],2),b("saffron",We(157,l=>[60+5*et(l*dt/12)+8*Se(l*He/156),-70+l*.31,10+5*Se(l*dt/12)]),1.58,240),b("black",[[65,-21.64,10],[60,-7,9],[51,-4,12],[38,-10,13]],2.15,38)}else{t("graphite",[0,0,47],31,3);for(let l=0;l<6;l++)d(l===5?"gold":"black",[0,0,49],8+l*4,1);t("saffron",[0,0,49],6,3);for(const l of[-35,35])i("steel",0,l,47,28,2)}})}function ws({group:e,put:n,disc:t,ring:d,line:v,box:b,bolt:f,slit:i},o){const m=o===3,l=m?"lacquer":"ceramic",g=m?"steel":"gold",u=m?"fire":"mint";for(const[s,y,x,r]of[["graphite",15,-1.9,1.4],[g,15.4,-1.1,.6],["black",15.1,0,1.6],[l,15.1,1.25,1.2],["graphite",13.2,1.95,.42],[l,12.65,2.32,.66]])t(s,[0,0,x],y,r,96);d(l,[0,0,1.19],14.88,.72),d(g,[0,0,2.5],12.41,.25),t("ceramic",[0,0,-2.55],13.8,.25);for(const s of[4,6,8,10,12])d("gold",[0,0,-2.7],s,.18);for(let s=0;s<72;s++){const y=s*dt/72;b("steel",[15.07*Se(y),15.07*et(y),-.03],[.39,.24,1.21],0,[0,0,-y]),s%3===0&&t("gold",[11*Se(y),11*et(y),-2.75],.4,.24,12),s%18===0&&f(14*Se(y+.17),14*et(y+.17),1.93,.5)}for(let s=0;s<4;s++)d(s===1?u:g,[0,0,2.7],10.85,.165,[0,0,s*He/2+.14],He*.414);if(m){for(const[s,y]of[[.68,"nickel"],[.17,"fire"]])v(y,[[-3.6,-4.4,2.72],[-3.6,4.4,2.72]],s),v(y,[[-3.6,4.4,2.72],[.8,4.4,2.72],[4,2.65,2.72],[4.3,0,2.72],[4,-2.65,2.72],[.8,-4.4,2.72],[-3.6,-4.4,2.72]],s);for(const s of[-1,1])i("gold",.1,0,2.77,4.9,.5,s*.91);for(let s=0;s<15;s++)b(s<4?"fire":"steel",[s*.62-4.34,-7.4,2.68],[.31,s%5?.85:1.42,.11])}else{b("graphite",[0,7.94,2.69],[4.1,1.12,.4],.19),b("saffron",[.95,7.94,2.91],[1.8,1.12,.52],.18),t("patina",[0,0,2.65],6.9,.2),t("black",[0,0,2.79],5.9,.18);for(let s=0;s<7;s++)i(s===3?"mint":"ceramic",s*1.2-3.6,0,2.95,1.32+Se(s*He/6)*5.8,.66,He/2);for(let s=0;s<4;s++)t("graphite",[s*1.1-1.65,-8.43,2.65],.24,.09,12)}for(const s of[-1,1])e(s===-1?"A":"B",[s*4.1,-13.25,-1.46],[],()=>{b("graphite",[0,0,0],[6.8,4.2,2.25],.68),b(g,[0,-1.6,.26],[5.8,2,1.7],.35);const y=(x,r,a=0)=>[x+(m?.58:2.1)*Se(He*r)**2+r*(m?-1.2:1.7),-2.1-r*((m?10:13)+s*1.8),a-1.37*Se(dt*r)+.6*r];n(m?"black":"copper",Lt(4,32,(x,r)=>y(5.3*(x-.5),r)));for(let x=-3;x<4;x++)v(g,We(17,r=>y(x*.65,r/16,.05)),.096,32),b("gold",y(x*.65,1,.09),[.41,1.7,.15])})}function Qc({box:e,group:n,disc:t,ring:d,slit:v,line:b,bolt:f}){e("black",[0,0,0],[76,111,25],11),e("steel",[0,0,-8],[71,108,15],7),e("carbon",[0,0,6],[70,106,18],8),e("graphite",[0,0,13],[64,101,9],4),e("rubber",[0,-5,17.5],[54,75,3],1.4),e("black",[0,26,19],[53,27,4],2),e("glass",[0,26,21],[48,21,2],1);for(let i=-7;i<8;i++)e(qo(i)<2?"mint":"patina",[i*2.8,26,22.25],[1.6,1.5+11*Math.exp(-i*i*.11),.45]);for(let i=0;i<9;i++)e(i%2?"rubber":"graphite",[0,-41+4*i,19],[49,3.4,4],1,[.17,0,0]);e("black",[0,-1,20],[51,19,3],1.4),v("steel",0,-1,21,45,8),v("rubber",0,-1,22,40,5),e("plum",[9,-1,25],[21,14,9],3);for(let i=-2;i<3;i++)e("black",[9+i*2.7,-1,29.5],[1,9,1]);for(const i of[-1,1]){for(const o of[-1,1])f(26*i,45*o,17.6,2);for(let o=-6;o<7;o++)e("black",[i*36,5*o,3],[5,2.8,17],1);e("saffron",[i*31,-28,15],[5,22,5],2)}for(let i=0;i<8;i++)e(i<3?"fire":"black",[-17+4.5*i,45,18],[2.7,4,.8]);n("Dial",[19,57,0],[-He/2,0,0],()=>{t("black",[0,0,0],9,12),d("gold",[0,0,4],8.7,.95),t("graphite",[0,0,9],8,9);for(let i=0;i<26;i++)e("steel",[8*et(i*dt/26),8*Se(i*dt/26),9],[.8,.8,7]);v("fire",3.4,0,13.32,6,1.5)}),d("steel",[-22,56,0],7,1.7),b("copper",[[-24,58,0],[-36,66,-2],[-54,52,0],[-55,12,3],[-49,2,3],[-43,18,3],[-46,44,2],[-33,62,-2],[-22,57,0]],2.25,63,!0),e("plum",[-48,47,-1],[13,9,9],2,[0,0,-.35]),e("black",[0,0,-17],[31,92,5],2),e("steel",[0,5,-21],[26,84,6],2),e("rubber",[0,0,-24],[19,54,1])}function Jc({group:e,put:n,box:t,disc:d,ring:v,bulb:b,line:f,bolt:i,slit:o}){const m=(l,g,u,s)=>d(l,[0,g,0],u,s,48,[He/2,0,0]);for(const[l,g,u,s]of[["graphite",125,23,234],["steel",211,44,19],["black",233,49,30],["graphite",250,47,5],["gold",218,45,4],["graphite",18,34,22],["copper",3,31,10],["black",-7,32,11],["steel",-15,31,5]])m(l,g,u,s);for(let l=0;l<20;l++){const g=l*dt/20;t("rubber",[48*Se(g),234,48*et(g)],[9,26,6],2,[0,g,0]),d("black",[39*Se(g),252.9,39*et(g)],3,1,8,[He/2,0,0])}m("black",253,31,3),m("steel",255,24,2),m("rubber",257,21,2);for(const l of[-1,1]){const g=l===1?"saffron":"carbon";f("steel",[[l*26,29,0],[l*38,205,0]],8),f("graphite",[[l*34,138,0],[l*39,202,0]],11),f("gold",[[l*34,135,0],[l*34,141,0]],12);for(const s of[-1,1])f(s===1?"black":"signal",[[l*23,8,s*8],[l*40,63,s*9],[l*42,92,s*13],[l*41,150,s*25],[l*22,216,s*22]],3.5);for(let s=0;s<6;s++)t("black",[l*34,140+s*8,-4],[23,3,21],1.5);const u=(s,y,x=0)=>{const r=(.18+s*1.07)*l,a=42+y*150+Se(s*He)*12+y*s*7,c=30+y*14+Se(y*He)*5+x;return[Se(r)*c,a,et(r)*c]};n(g,Lt(24,22,u));for(const s of[0,1])f("steel",We(13,y=>u(s,y/12)),1.74);for(const s of[0,1])f("graphite",We(13,y=>u(y/12,s)),2);for(const s of[.07,.83,.89])f("black",We(13,y=>u(y/12,s,.6)),2);for(const s of[.15,.75])i(...u(.22,s,.2),2.3);f("steel",[[l*12,26,-24],[l*17,192,-32]],8),f(l===1?"saffron":"patina",[[l*12,26,-24],[l*15,121,-31]],10)}t("rubber",[0,114,29],[16,171,15],4,[-.079,0,0]);for(let l=0;l<20;l++)t(l<6?"mint":"steel",[0,50+l*6.5,32+l*.53],[11,2.5,3]);t("rubber",[0,-49,0],[77,76,37],16),t("carbon",[0,-51,12],[69,69,25],10),t("saffron",[2,-51,24],[53,51,6],3,[0,0,.08]);for(const l of[-1,1])for(const g of[-1,1])i(20*l,-51+g*18,27,2);d("graphite",[0,-50,27],14,3),v("gold",[0,-50,29],11,1.8);for(let l=-2;l<=2;l++)o(l===-2?"mint":"black",0,-50+l*2.9,29.6,14,1.6);for(let l=0;l<5;l++){const g=l===4,u=[.95,1,.91,.75,.88][l],s=(l-1.5)*.08;e("Digit "+(l+1),g?[-33,-33,-3]:[(l-1.5)*19.4,-86+3*qo(l-1),2],[g?.19:.1,g?.56:s,g?-.87:s],()=>{function y(x){const r=[36,27,21][x]*u;x>2||e("Digit "+(l+1),[0,0,0],[x===0?.02:g?.37:.26+l*.053,0,g&&x?.25:0],()=>{const a=(g?20:17)-x*1.3;d("graphite",[0,0,0],a*.51,a,20,[0,He/2,0]);for(const c of[-1,1])d("gold",[c*a*.5,0,0],a*.29,1.1,12,[0,He/2,0]);t("black",[0,-r*.52,0],[a*.8,r-2,a*.83],5),t(x===2?"carbon":"ceramic",[0,-r*.52,3.8],[a*.94,r*.71,a*.6],4);for(const c of[-1,1])f("copper",[[c*3,1,8],[c*3,-r*.5,9],[c*3,-r,6]],.92);x<2?e("Digit "+(l+1),[0,-r,0],[],()=>y(x+1)):b("rubber",[0,-r,0],[a*.43,7,a*.44])})}y(0)})}}function el({line:e,box:n,bulb:t,group:d,disc:v,ring:b}){const f=[[-2,15,0],[-6,18,0],[-12,16,-1],[-14,8,-2],[-11,-.8,-3],[-7,-10,-2],[-2,-14,0],[3,-15,2],[6,-11,3],[5,-7,3]];e("nickel",f,.86,108),e("gold",f.map(([i,o,m])=>[i,o,m+.65]),.31,108),d("Driver",[4.8,-6,3],[.17,0,-.32],()=>{t("ceramic",[0,0,0],[3.9,6,3.3]),v("graphite",[0,1,3.14],2.18,.58),b("gold",[0,1,3.39],2,.28);for(let i=-1;i<2;i++)for(let o=-1;o<2;o++)v("black",[i*.81,1+o*.82,3.44],.23,.08,8);v("mint",[0,-2,3.14],.42,.3)}),d("Counterweight",[-1.5,13.5,0],[.23,.15,.27],()=>{t("graphite",[0,-2,0],[2.52,4.2,2.37]),t("ceramic",[0,1,0],[2.91,4.6,2.76]),b("gold",[0,-2,0],2.37,.23,[He/2,0,0]);for(let i=-1;i<2;i++)n(i===0?"mint":"gold",[i*.94,1,2.68],[.39,2.6,.12])})}function ks({put:e,line:n,box:t,group:d,bolt:v},b){const f=b===8,i=f?"rain":"chalk",o=f?"strap":"band",m=[[0,214,125],[9,216,126],[58,207,126],[90,218,126],[153,189,108],[222,179,115],[271,174,119],[323,192,126],[382,202,136],[448,210,126],[486,217,114],[515,200,98],[538,155,84],[558,90,77],[564,76,68]],l=(u,s,y=0)=>{const[x,r,a]=z1(m,s),c=Se(u*1.7+Se(u*3))*19,p=f?1:.87,h=2.8*Se(10*u+Se(x*.03))*Se(s*He)**2+1.7*Se(18*u-.015*x)+3.3*Se(x*.09+5*Se(1.65*u))*Math.exp(-((s-.24)**2)*24),w=.85*Se(28*u+x*.04);return[(r*p+y+h+w)*Se(u),x+12*et(2*u)*(1-s)-Math.max(0,et(u))**6*s**8*(f?19:51),(a+y+h*1.25+w)*et(u)+c*.42*Se(He*s)]};e(i,Lt(140,84,(u,s)=>l((u-.5)*dt,s)));for(const u of[.007,.027,.043])n(o,We(97,s=>l(s*dt/96,u,1.4)),1.36,172);function g(u,s,y=0){const[x,r,a]=l(u,1),c=(f?9:5)*Se(s*3.14)+y+s*(f?14:3);return[x+c*Se(u),r+s*(f?74-29*et(u):16),a+c*et(u)]}e(f?"rain":"rib",Lt(128,10,(u,s)=>g(u*dt,s)));for(const u of[0,.91,1])n(f?u===.91?"orange":"strap":"rib",We(97,s=>g(s*dt/96,u,1.5)),2.1,140);for(const u of[-1,1]){for(const y of[0,He])n(o,We(31,x=>l(y+u*(1.54-.73*x/30),.55+.45*x/30,1)),1.66,73);n(o,We(42,y=>l(u*(1.52+.08*Se(y*.19)),.01+.57*y/41,1.2)),2.54,72);const s=f?[[0,48,45],[19,47,44],[55,47,47],[60,58,56],[99,62,53],[178,67,58],[220,71,65],[256,64,62],[293,75,67],[365,81,75],[434,85,80],[480,95,77],[527,85,66],[555,61,50],[571,22,28],[575,0,0]]:[[0,76,58],[9,76,59],[48,83,64],[116,92,75],[143,82,70],[172,61,49],[194,31,26],[198,0,0]];d(u>0?"Left sleeve":"Right sleeve",[u*172,f?-29:319,0],[0,0,u*(f?.19:.38)],()=>{function y(r,a,c=0){const[p,h,w]=z1(s,a),k=u*(f?116:72),M=Se(a*He)**2,S=3.5*Se(p*.096+4*Se(r)+2*et(r*2))*M+1.33*Se(9*r-p*.051);return[k+(h+c+S)*Se(r),p,(w+c+S)*et(r)-17*M]}const x=(r,a,c,p)=>e(r,Lt(64,Math.ceil((c-a)*56),(h,w)=>y(dt*h,a+(c-a)*w,p)));if(x("rib",0,.134,0),x(f?"rain":"denim",.134,.45,0),x(f?"tape":"band",.45,.501,0),f)x("orange",.501,.616,0),x("rib",.616,.678,0),x("orange",.678,1,0);else if(x("denim",.501,1,0),u===-1){e("strap",Lt(20,20,(r,a)=>y(-.35+.81*r,.57+.21*a,2.5)));for(let r=0;r<3;r++)n(r===0?"tape":"signal",We(8,a=>y(-.21+.5*a/7,.61+r*.047,4)),2,16)}for(const r of[.01,.12,.45,.501])n("strap",We(45,a=>y(a*dt/44,r,1.8)),1.68,84);for(const r of[.52,2.78])n("strap",We(32,a=>y(r*u,a*.84/31,2.1)),1.47,64)})}if(f){const u=We(57,r=>l(0,r/56,5)).concat(We(10,r=>g(0,(r+1)/10,5)));n("rib",u,10,130),n("steel",u.map(([r,a,c])=>[r,a,c+8]),2.7,110);for(const r of[-1,1]){n("strap",We(48,c=>l(r*.14,c/47,4)),3.1,83),n("tape",We(30,c=>l(r*(.153+c*.031),.737+.024*c/29,4)),4,64);const a=(c,p,h=7)=>l(r*(.23+.69*c),p*.183+.157+c*.036,h);e("strap",Lt(28,18,a)),e("rain",Lt(28,12,(c,p)=>a(c,.78+p*.26,12)));for(const c of[0,.8,1])n("strap",We(22,p=>a(p/21,c,14)),2.82,48);for(const c of[.18,.8])v(...a(c,.866,15),3.2);if(r===1){const c=a(.79,.14,9);t("rubber",c,[18,11,6],3);for(let p=0;p<3;p++)t("steel",[c[0]-5+p*5,c[1],c[2]+3],[1.3,5,1])}}const[s,y,x]=l(0,.775,14);t("steel",[s,y,x],[14,20,12],3),t("orange",[s,y-22,x+6],[12,42,8],3),n("strap",[l(-.35,.642,2),l(-.35,.635,21),l(-.37,.594,21),l(-.37,.588,2)],5),n("orange",We(13,r=>l(-.41+.07*r/12,.619,24)),1.7,18);for(let r=0;r<7;r++)n(r===0?"orange":"tape",We(19,a=>l(He+(a/18-.5)*1.25,.649-r*.016,3)),1.6,32)}for(const u of[!1,!0]){const s=u?He:.53,y=u?2.21:1,x=(r,a)=>l(s+y*r,.609+y*a,4);for(let r=-4;r<=4;r++){const a=qo(r)>2?f?"orange":"signal":f?"tape":"denim",c=.0134*(5-qo(r));n(a,We(10,p=>x(r*.043+(p/9-.5)*.047,c*(p/4.5-1))),2.22*y,17)}n(f?"tape":"rib",We(18,r=>x((r/17-.5)*.406,-.081)),1.9*y,35)}}function tl(e,n){const t=[];function d(v,b,f,i,o,m=!1){const l=[],g=new fe(v,b,f),u=[];function s(q,z="17242a",R=.36,U=0,Y=.38){u.push([q.attributes.position.count,-2-Y]),q.rotateY(i),q.translate(v,b,f),l.push({g:q,mat:[U?10:R>.4?11:12,z,R,U],gain:1,o:{}})}const y=(q,z,R,U,Y,C,I,N,_)=>s((Math.min(q,z,R)<.005?new wt(q,z,R):new so(q,z,R,1,Math.min(.004,q*.15,z*.15,R*.15))).translate(U,Y,C),I,N,_),x=m?.224:o===3?.138:.3,r=m?.159:o===3?.13:.19,a=r*.5,c=(q,z,R,U,Y,C,I=.73)=>s(new tt(U,U,Y,24).translate(q,z,R),C,I),p=(q,z,R)=>s(new d0(new Jn(q.map(U=>new fe(...U))),24,z,7),R,.06,0,.59);o===4&&y(.17,1.02,.16,0,-.51,0,"657974",.71),y(x,.032,r,0,.016,0),y(x-.01,.002,r-.01,0,.033,0,"c29253",.77),y(x-.014,.006,r-.014,0,.037,0,"4a5961",.5),y(x*.76,.008,.002,0,.018,a,"060b11"),y(x*.69,.002,.002,0,.018,a+.001,"80fff9",0,2);for(const q of[-1,1])for(const z of[-1,1])c(q*(x/2-.016),.04,z*(a-.016),.0032,.0015,"b3bbc0"),c(q*(x/2-.016),.0409,z*(a-.016),.0016,4e-4,"151d21",0);for(let q=0;q<9;q++)y(.003,.001,.011,-x*.32+q*.005,.04,a-.022,"0a1016");for(let q=0;q<3;q++)y(.008,.004,.01,x*.21+q*.011,.041,a-.021,q?"151c21":"ff8236",.14,q?0:2);const h=a-.021;y(x*.21,.004,.006,0,.041,h,"cbf6ff",0,2);const w=t.length;n.uniforms.inspection.value[w].set(v+Math.sin(i)*h,b+.044,f+Math.cos(i)*h);const k=Yc(o),M=o===0?.134:o===5?.265:o===1?.197:o===3?.118:.109;if(o===3){c(0,.044,-.024,.029,.008,"0d1a1d"),c(0,.078,-.024,.005,.06,"c39058");for(const q of[-1,1])y(.003,.06,.004,q*.007,.077,-.024,"8899a1",.78);y(.017,.017,.025,0,.109,-.016,"202b2d")}else if(o===5||o===4)c(0,.043,0,o===5?.061:.033,.006,"131b20"),c(0,.049,0,o===5?.042:.024,.006,"a77843");else{const q=m?.17:.311,z=m?-.062:-.07;c(0,.044,z,.016,.008,"10161d"),c(0,(q+.044)/2,z,.007,q-.044,"a68056"),y(.017,.012,m?.036:.088,0,q,m?-.072:-.035,"233641",.47),y(.058,.011,.023,0,q+.009,m?-.077:0,"11191d")}for(const q of k.children){const z=q.geometry,R=q.material;o===3&&z.rotateX(-.22),o===0&&z.rotateX(.5),o===5&&z.rotateZ(Math.PI),z.translate(0,M,0),s(z,R.color.getHexString(),R.metalness,R.emissiveIntensity>1?2:0,R.roughness),R.dispose()}m&&p([[.106,.02,.026],[.119,.02,.027],[.122,.006,-.03],[.115,.004,-.091],[.094,.008,-.111],[.077,.006,-.19],[.079,.008,-.212]],.003,"eb7731");const[[,S]]=t0({parts:l});let F=0;for(const[q,z]of u){const R=F+q;for(;F<R;F++)S.attributes.params.setXY(F,-1.05-w*.08,z)}const H=new Ce(S,n);H.name="Display "+o,e.add(H),t.push([H,g])}return d(24.427,.771,6.224,.08,0,!0),d(26.912,1.284,21.12,-Math.PI/2,5),d(26.866,1.284,21.648,-2.12,1),d(41.305,1.023,30.942,Math.PI,4),d(24.887,1.102,41.075,Math.PI,3),v=>{for(const[b,f]of t)b.visible=f.distanceToSquared(v)<83}}const nl=new fe(0,1,0),ol=new fe(0,-.033,-.073);function al(e,n,t,d){return d.set(n*.269,e.pedal?1.023:1.01,.166).sub(ol).applyAxisAngle(nl,e.bar).addScaledVector(sl,-.59).divide(t)}const sl=new fe(0,0,1);function Ms(e,n,t,{ell:d,line:v}){const b="1a2127",f="303938",i="866744",o=(l,g,u,s,y,x,r)=>d(l,g*e,u,s,y,x,r,t,12,6);if(o(b,0,0,.004,.034,.03,.029),o(b,0,.005,-.034,.044,.022,.052),o(f,0,.008,-.065,.045,.014,.025),n){o(b,0,-.011,-.096,.042,.024,.018),o(b,0,-.035,-.106,.04,.023,.012),o(b,-.036,-.028,-.028,.015,.026,.022);return}const m=(l,g,u)=>{for(let s=0;s<g.length;s++){const y=g[s];s&&v(l,g[s-1],y,u,t,8),d(l,...y,u,u,u,t,8,4)}};for(let l=0;l<4;l++){const g=e*(-.031+.0205*l),u=.0105-4e-4*l,s=[];for(let y=0;y<=7;y++){const x=y*(.392-.014*l);s.push([g,-.033+.035*Math.cos(x),-.073-.035*Math.sin(x)])}m(b,s,u),o(f,g*e,.016,-.064,.009,.006,.015),o(i,g*e,.011,-.086,.006,.003,.003)}m(b,[[-.019*e,0,-.012],[-.035*e,-.018,-.031],[-.04*e,-.041,-.036],[-.037*e,-.059,-.048],[-.029*e,-.067,-.071]],.013)}const f1=new Set(["probe","check","array","letters","credit"]),Jt=(...e)=>new fe(...e),{sin:J0,cos:il}=Math,zs=Jt(-.017,-.077,.069),Sa=Jt(-.078,-.104,-.119),ra=Jt(.056,-.066,-.08),rl=Jt(-.04,.059,-.026),Aa=[3.67,[-135,-143,-172],70,61,79];function cl(){const e=E0(5,Aa);e.stamp(-19,-77,69,22,22,22,0),e.segment([[-20,-78,66,19],[-12,-99,35,17],[13,-99,12,17]],0),e.stamp(20,-98,11,37,15,28,0),e.stamp(-22,-86,28,13,21,26,0),e.segment([[-23,-79,42,13],[-23,-65,21,12],[-22,-49,6,11],[-12,-39,-6,10],[3,-37,-19,9.5],[12,-31,-25,8.8]],0);for(let n=0;n<4;n++){const t=-6+18.8*n,d=9.6-.46*n,v=[-64,-68,-56,-38][n];e.segment([[t-5,-99,21,d+4],[t,-99,-5,d+2],[t+8,-97,v*.47,d],[t+17,-93,v*.8,d-.36],[t+25,-88,v,d-1.1]],0)}return e.mesh()}function ll(){const e=E0(6,Aa);return e.stamp(0,0,0,24,24,24,0),e.segment([[0,0,2,21],[-5,-5,-25,20],[-17,-15,-54,19]],0),e.stamp(-13,-18,-43,18,36,30,0),e.stamp(-26,-9,-32,17,20,23,0),e.segment([[-25,-9,-26,16],[-46,-20,-40,13],[-67,-28,-53,12],[-80,-38,-68,10],[-83,-55,-87,9]],0),e.segment([[-15,6,-38,13],[-26,5,-64,11],[-35,-10,-90,10],[-39,-26,-103,9],[-46,-42,-101,8.6],[-53,-55,-99,8]],0),e.segment([[-12,-8,-45,13],[-17,-14,-74,11],[-23,-32,-97,10],[-31,-53,-98,9.4],[-49,-67,-86,9],[-61,-72,-84,8]],0),e.segment([[-9,-25,-43,13],[-10,-34,-68,10],[-13,-51,-86,9],[-26,-65,-83,8],[-39,-69,-68,7.8],[-41,-63,-58,7]],0),e.segment([[-6,-42,-34,10],[-6,-50,-57,8],[-9,-65,-70,7.7],[-20,-76,-63,7.4],[-31,-73,-51,6.8]],0),e.mesh()}function Ps(e=!1){const n=E0(e?14:7,Aa);n.stamp(0,0,0,25,22,23,0),n.stamp(-17,-8,-40,34,18,35,0),e?n.segment([[-15,-6,-26,18],[-35,-25,-44,14],[-46,-53,-52,11],[-54,-74,-62,10],[-57,-76,-82,9]],0):n.segment([[-15,-6,-26,18],[-37,-16,-41,14],[-55,-29,-60,11],[-61,-42,-65,9]],0);for(let t=0;t<4;t++){const d=-47+t*18,v=9.9-t*.76;n.segment([[d+8,-9,-39,v+5],[d,-13,-67+t*3,v+1],[d-6,-23,-93+t*8,v],[d-11,-40+t*2,-110+t*12,v-.6],[d-15,e?-56-t*.71:-56+t*3,-118+t*15,v-1]],0)}return n.mesh()}function U1({j:e,job:n,far:t,skin:d,pos:v,point:b,idx:f,ell:i,box:o,line:m}){const l=n==="fibre",g=n==="probe",u=n==="credit",s=n==="letters";if(t)l&&!e?i(d,.031,-.02,-.049,.041,.045,.066,2):e?i(d,-.023,-.02,-.043,.041,.045,.061,2):i(d,.011,-.092,.007,.051,.023,.078,2);else{const y=l&&!e,{p:x,indices:r,shade:a}=y?Ps(!0):e?u||s?Ps(u):ll():cl(),c=v.length/3,p=new it("#"+d);for(let h=0;h<a.length;h++)b((y?-1:1)*x[3*h],x[3*h+1],x[3*h+2],p,2,a[h]);if(y)for(let h=0;h<r.length;h+=3)f.push(c+r[h],c+r[h+2],c+r[h+1]);else for(const h of r)f.push(h+c);if(l&&!e)return;e?!u&&!s&&(i("be826b",-.09,-.051,-.082,.002,.009,.006,2,10,5),i("c79179",-.049,-.048,-.108,.0055,.007,.0022,2,10,4)):i("c18c78",.006,-.027,-.019,.006,.002,.007,2,10,4)}if(!(l&&!e)){if(e){if(s)return;if(u){o("cea765",-.068,-.066,-.102,.088,.003,.055,5),o("353c44",-.068,-.064,-.094,.085,.002,.009,4),o("86eac9",-.094,-.064,-.116,.011,.002,.009,6);return}const y=rl,x=r=>y.clone().lerp(Sa,r).toArray();if(l){for(const r of[-1,1]){const a=x(.73),c=x(.88);a[0]+=.005*r,c[0]+=.004*r,m(r<0?"db8427":"232832",x(.11),a,.006,4,9),m("bbbab1",a,c,.003,5,8),m("e7d5a1",c,x(1),.0021,5,8)}i("8e8a7c",...x(.11),.007,.007,.007,5,8,3);return}m(g?"c38132":"36404c",x(0),x(.765),g?.0095:.008,4,12),m("273230",x(.33),x(.68),.0102,4,12),m("a9a398",x(.756),x(.845),.006,5,10),m("d9d3b9",x(.84),x(1),.0026,5,8),m(g?"ff7a25":"77d8f7",x(.21),x(.248),.0098,6,12),i("263338",...x(0),.009,.009,.009,4,9,4);return}if(!s){if(o("28323a",.107,-.065,-.039,.227,.029,.171,4),g){o("215d4e",.107,-.046,-.039,.199,.012,.145,4),o("16272d",.107,-.036,-.039,.073,.019,.073,4),o("a0adb3",.107,-.023,-.039,.054,.01,.054,5);for(let y=0;y<8;y++){for(const x of[-1,1])o("bf9258",.076+.009*y,-.038,-.039+.046*x,.006,.011,.019,5);o("c09150",.055+.015*y,-.04,.031,.008,.009,.014,5)}for(let y=0;y<3;y++)o("1c2432",.173,-.036,-.077+.038*y,.033,.012,.021,4);if(o("6dddc4",.031,-.035,-.083,.017,.009,.014,6),!t)for(let y=0;y<7;y++)o("968357",.04+.002*y,-.039,-.083+.012*y,.0012,.001,.058,5),o("26373b",.026,-.036,-.068+.013*y,.016,.009,.007,4)}else{o("16363a",.107,-.048,-.039,.203,.006,.139,4);for(let y=0;y<7;y++){const x=.064+.029*il(y*1.36);o(y%3===0?"e4a045":"6dddc4",.024+x*.5,-.043,.012-y*.017,x,.002,.006,6);const r=.014+.084*Math.abs(J0(y*.314));o(y<5?"6dddc4":"e4a045",.13+y*.009,-.043,.016-r*.5,.006,.002,r,6)}}if(!t)for(const y of[.003,.211])for(const x of[-.115,.037])i("807767",y,-.05,x,.003,.001,.003,5,8,3)}}}function fl(e,n,t,d,v,b){const{job:f,c:i,lift:o,beat:m,move:l,active:g}=t,u=f==="probe",s=f==="letters",y=f==="credit",{upper:x,fore:r}=e.shape,a=e.boardFrame??(e.boardFrame=new Ge),c=e.toolFrame??(e.toolFrame=new Ge),p=.18+.114*o+.041*l;n||a.makeRotationFromEuler(new _t(p,-.103+.071*l,.051-.054*m,"YXZ"));const h=Jt(-.135+.019*l,1.047+.055*o+.016*m,-.34-.016*l+.02*o),w=h.clone().sub(d);if(n){const k=i*(u?1.08:1.43),M=Math.floor(k),S=k-M,F=N=>{const _=Math.max(0,Math.min(1,N));return _*_*(3-2*_)},H=F((S-.29)/.58),q=N=>3.5+3.5*J0(N*1.9),z=q(M)+(q(M+1)-q(M))*H,R=J0(Math.PI*F((S-.16)/.84))**2,U=(1-g)*.063+g*R*.044,Y=y?Jt(-.068,-.086,-.102):s?Jt(-.062,-.065,-.118):Sa,C=y?Jt(.143,-.033+U+.017*m,-.025):s?Jt(.123+.028*l,-.043+U,.016-.064*l):u?Jt(.076+z*.009,-.0315+U,.007):Jt(.054+z*.012,-.0405+U,.012-.017*(2+J0(M)+(J0(M+1)-J0(M))*H));c.makeRotationFromEuler(new _t(y||s?.28:.417-.047*m,.45+.067*l,-.32+.085*m,"YXZ")),b.copy(C).applyMatrix4(a).sub(Y.clone().applyMatrix4(c));const I=b.clone().sub(d);I.length()>x+r-.004&&b.copy(d).add(I.setLength(x+r-.004)),c.setPosition(b)}else{const k=x+r-.018;w.length()>k&&h.copy(d).add(w.setLength(k)),a.setPosition(h.sub(zs.clone().applyMatrix4(a))),b.copy(zs).applyMatrix4(a)}return v.copy(Dt(d,b,n?Jt(1.1,-.64,.54):Jt(-.32,-1,.19),x,r)),t.support??(t.support=[]),t.support[n]=n?c:a,0}const pn=(...e)=>new fe(...e),{cos:Ro,sin:Zn,min:Ao,max:p1}=Math,mi=[[28,9.05,1.51],[8.6,9.38,1.645],[-10.9,8.85,1.49],[-29,7.78,1.16]],vi=pn(.058,-.04,.065),jo=pn(-.069,.148,.062);function gi(){const e=E0(4),n=(...t)=>e.stamp(...t,0);n(58,-40,65,20,23,20),n(57,-26,49,21,28,24),n(55,-10,32,18,33,22),n(53,-3,16,15,38,25),n(51,.5,2,12.7,35,16),n(37,3,48,15,23,15),e.segment([[44,-9,51,15],[32,11,48,13.2],[16,21,49,11.6],[-1,26,48.7,10.4],[-14,29,46.7,10],[-26,30,40,9.7],[-36,29,31,9]],0);for(const[t,d,v]of mi){const b=[[52,.83*t,20,d+2.8],[50,t,4,d+1.66]];for(let f=0;f<=6;f++){const i=f/6,o=v*i,m=d+.69-1.61*i,l=38+m+.39;b.push([Ro(o)*l,t-4*i*i,-Zn(o)*l,m])}e.segment(b,0)}return e.mesh()}const ca=(e,n)=>e.setX(e.x*n);function pl({id:e,j:n,far:t,skin:d,form:v,add:b,ell:f,pos:i,idx:o,point:m}){const l=n?1:-1;if(t)f(d,.055*l,-.017,.04,.021,.043,.046,2),f(d,.046*l,0,-.009,.018,.04,.034,2),f(d,.018*l,-.006,-.041,.031,.035,.013,2);else{const{p:y,indices:x,shade:r}=gi(),a=i.length/3,c=new it("#"+d);for(let h=0,w=0;h<r.length;h++,w+=3){const k=y[w],M=y[w+1],S=y[w+2],F=Ao(1,.6+p1(0,Math.hypot(k,S)-.038)*29),H=M+.004*Ao(1,p1(0,-S/.046)**3),q=Ao(Math.abs(H-.0182),Math.abs(H+.0012),Math.abs(H+.02)),z=1-.48*Ao(1,p1(0,(.012-S)*70))*Math.exp(-((q/.00216)**2));m(l*k,M,S,c,2,F*z*r[h])}for(let h=0;h<x.length;h+=3)o.push(a+x[h],a+x[n?h+1:h+2],a+x[n?h+2:h+1]);const p=(h,w,k,M)=>{const S=new Bt(1,9,5).scale(.00132,M,.0062).rotateY(h*l);b("cb9076",S.translate(l*k*Ro(h),w,-k*Zn(h)),2)};for(const[h,w,k]of mi)p(k-.045,.001*(h-3.8),.001*(36+2*w),55e-5*w);p(-2.357,.029,.0563,.0055)}const g=e===105?"e6d7b3":e===36?"514459":e===37?"913d3c":"2e7675",u=(y,x,r,a=!1)=>v(y,r.map(([c,p,h])=>[.001*c,.001*p,.001*p,0,0,h]),x,22,null,a);u(g,26,t?[[-68,33],[-45,38],[49,38],[65,42]]:[[-69,30],[-67,33],[-63,34],[-46,38,.92],[-38,38,.75],[38,38,.78],[44,38],[60,41],[65,41,.72]],!0),u("d4ab68",5,[[52,40],[54,41.6],[63,42.3],[65,41]]),u("203337",4,[[64,42],[68,42],[71,37],[72,36]],!0),t||(u("d3a972",5,[[-53,36.8],[-51,37.5],[-49,37.6]]),u("498383",26,[[71,29],[73,29],[73,27],[71,26]]),f("a87b47",-.01*l,.072,.01,.0076,.0037,.0076,5));const s=[pn(-.01,.071,.01),pn(-.015,.107,.014),pn(-.021,.122,.019),pn(-.034,.132,.032),jo.clone()].map(y=>ca(y,l));b("e5c987",new d0(new Jn(s),t?4:13,.0038,t?5:9,!1),4),t||f("4d3427",l*jo.x,jo.y,jo.z,.00312,.00312,.00312,4)}const Ss=e=>(e=Ao(1,p1(0,e)),e*e*(3-2*e));function ul(e,n,t,d,v,b,f){if(b){const r=b.drinkActive??v;v=b.drinkActive=r+(v-r)*(1-Math.exp(-f*4.4))}const i=d==="date",o=i||e>=104,m=e===36?-1:1,l=o?(n/8.64+.5*(e%2))%1:(n*(.099+.004*(e%6))+e*.173)%1,g=(r,a)=>Ss((l-r)/(a-r)),u=(g(.024,.192)-g(.408,.613))*v,s=(g(.072,.244)-g(.374,.544))*v,y=(g(.19,.25)-g(.363,.414))*Ss((s-.84)/.16),x=.5+.5*Ro(t*1.91);return{job:d,c:t,active:v,move:x,cupArm:m===1?1:0,sipFocus:u,lift:s,seal:y,chat:o&&l>.61&&l<.94,lean:.03+.053*u,pitch:-.036-.166*u+.128*y,yaw:(i?m*(.33+.07*Zn(n*.92)):.155*Zn(t*.87))*(1-u)-m*.083*u,turn:(i?m*.19:.061*Zn(t*1.94))*(1-.8*u),smile:o?.43:.076}}const dl=pn(0,-1,0),Mn=pn(),As=pn(),Qo=pn(),E1=pn(),js=pn(),O1=new Wt,Ts=new Wt,hl=new _t;function ml({id:e,rig:n,shape:t,mat:d},v,b,{c:f,lift:i,seal:o,sipFocus:m}){const l=b?1:-1,g=b?12:9,u=n[g+2],s=d.uniforms.expression.value;s.x+=(.245-s.x)*o,s.y+=(1-s.y)*o*(.19+.08*Zn(4*f)),s.z*=1-.78*m,s.w-=(.56-.32*o)*m,d.uniforms.affect.value.x*=1-.83*o,u.makeRotationFromEuler(hl.set(.036+.268*i+.024*Zn(2*f),l*(.36+.192*i+.054*Ro(f)),l*.05*i,"YXZ")),Mn.copy(jo).multiplyScalar(-1),ca(Mn,l).applyMatrix4(u),As.set(0,.04,-.082).applyMatrix4(n[2]).add(Mn),Mn.set(l*(.112+.017*Ro(f)),.26+(e>=104?.064:0)+.015*Zn(f*1.28),-.347+.012*Zn(f)),Mn.add(Qo.setFromMatrixPosition(n[0])).lerp(As,i),Mn.z-=.047*i*(1-i)*4,u.setPosition(Mn),ca(Qo.copy(vi),l).applyMatrix4(u);const y=Dt(v,Qo,Mn.set(l*.45,-1,.34),t.upper,t.fore);E1.subVectors(y,v).normalize(),js.subVectors(Qo,y).normalize(),O1.setFromUnitVectors(dl,E1),n[g].makeRotationFromQuaternion(O1).scale(Mn.set(1,t.upper/Ct.upper,1)).setPosition(v),Ts.setFromUnitVectors(E1,js).multiply(O1),n[g+1].makeRotationFromQuaternion(Ts).scale(Mn.set(1,t.fore/Ct.fore,1)).setPosition(y)}const St=(...e)=>new fe(...e),Is=()=>new Wt,P1=St(0,1,0),vl=St(1,0,0),Ls=St(0,0,1),{sin:q0,cos:u1}=Math,H1=new Map;function ja(e){if(H1.has(e))return H1.get(e);const n=[],t=[],d=[],v=(...l)=>t.push(l),b=(...l)=>d.push(l);if(e===8||e===9){n.push(-36,-21,67),v(...n,23,20,23),v(-24,-21,40,24,21,32),v(-4,-18,16,25,17,38),v(18,-15,4,21,14,38);for(let l=0;l<4;l++){const g=-25+19.4*l,u=[89,96,88,71][l],s=[9,9.2,8.6,7.5][l];b([10,-15,g+6,s+4],[29,-12,g,s+1.3],[u*.64,-10,g-5,s],[u*.87,-9,g-8,s-.28],[u,-8,g-10,s-1.14])}e===9?b([-33,-13,45,15],[-23,1,34,12],[-9,19,29,11],[8,22,22,10],[26,18,17,9]):b([-36,-17,41,15],[-25,3,30,13],[-14,19,22,11],[-10,37,16,10],[-9,50,10,9])}else if(e===10||e===11){const l=e===10,g=l?30:17,u=g+22;n.push(u,-22,g+41),v(...n,20,22,23),v(u,-8,g+20,20,30,25),v(g+16,-2,g,18,37,25),v(g+14,0,1,14,37,26);for(let s=0;s<4;s++){const y=29-s*19.5,x=[9.1,9.35,8.83,7.8][s];if(l)b([45,y*.84,7,x+4],[42,y,-20,x+2],[39,y,-36,x+1],[24,y-2,-49,x],[3,y-3,-50,x-.44],[-13+3*s,y-4,-49,x-1.2]);else{const r=[[32,y*.81,14,x+3]];for(let a=0;a<=7;a++){const c=a/7,p=c*(2.63-.033*s*s);r.push([(g+x+2-2.8*c)*u1(p),y-3*c,-(g+x+2-2.8*c)*q0(p),x+1-2*c])}b(...r)}}b([u-7,-10,g+24,15],[g-3,8,g+16,14],[0,19,g+12,11],[-g+6,24,g+10,10],[-g-8,28,g-3,9.2])}else if(e===12){n.push(-7,-77,24),v(...n,23,22,23),v(-3,-61,6,34,20,24),v(1,-52,-13,37,16,22),b([11,-64,28,16],[18,-37,39,13],[20,-15,46,10],[17,6,47,9]);for(let l=0;l<4;l++){const g=29-l*19,u=9.4-l*.39;b([g*.81,-52,-16,u+2],[g,-44,-35,u+1],[g,-26,-53,u],[g,-11,-56,u-.4],[g,2+l%2*7,-50,u-1.1])}}else{n.push(47,102,-24),v(...n,21,22,21),v(33,75,-28,29,31,20),v(16,46,-30,34,24,17),b([25,71,-18,16],[0,59,-15,13],[-21,44,-12,11],[-34,29,-10,9.2]);for(let l=0;l<4;l++){const g=-12+19*l,u=9.4-l*.41;b([g,46,-31,u+3],[g-8,28,-37,u+1],[g-13,10,-31-3*l,u],[g-14,3+2*l,-16-6*l,u-.33],[g-10,6+2*l,-8-5*l,u-1])}}const f=[...t,...d.flat()],i=[0,1,2].map(l=>Math.min(...f.map(g=>g[l]-g[3+(l===0||g.length===4?0:l)]))-14),o=i.map((l,g)=>Math.ceil((Math.max(...f.map(u=>u[g]+u[3+(g===0||u.length===4?0:g)]))+14-l)/4)),m={wrist:St(...n).multiplyScalar(.001),pads:t,digits:d,bounds:[4,i,...o]};return H1.set(e,m),m}const G1=new Map;function bi(e,n,t){const d=(e==="kettle"&&n===34?"shaker":e)+t;if(G1.has(d))return G1.get(d);let v,b=St(),f=Is(),i=St(1,1,1);if(e==="cargo"||e==="paper"){const g=e==="cargo";v=8,b=g?St(t?.318:.022,-.1475,-.049):St(t?.044:-.142,-.059,0),t&&(i.x=-1),g||(i.x*=.83,i.y=.85,i.z=.82)}else if(e==="scan"&&!t)v=9,b.set(.014,-.0725,-.028);else if((e==="scan"||e==="radio")&&t)v=10,b.set(-.026,-.066,0);else if(e==="kettle"&&n===34)v=4,b.set(-.045,t?-.034:-.125,0),i.set(t?1.18:-1.059,1,t?1.18:1.059);else if(e==="kettle"&&t)v=11,b.set(0,-.077,0),f.setFromAxisAngle(vl,-Math.PI/2);else if(e==="sing"&&t)v=11,b.set(-.006,-.057,.012),f.setFromUnitVectors(P1,St(-.083,.148,.104).normalize()).multiply(Is().setFromAxisAngle(P1,.31));else if(e==="bass")v=t?13:12;else return null;const o=new Ge().compose(b,f,i),m=(v===4?vi:ja(v).wrist).clone().applyMatrix4(o),l={type:v,matrix:o,wrist:m};return G1.set(d,l),l}function gl(e){const n=ja(e),t=E0(e,n.bounds);for(const d of n.pads)t.stamp(...d,0);for(const d of n.digits)t.segment(d,0);return t.mesh()}function bl({id:e,job:n,j:t,far:d,skin:v,ell:b,pos:f,idx:i,point:o,add:m}){const l=bi(n,e,t);if(!l)return!1;const{type:g,matrix:u}=l,s=g===4?null:ja(g);if(d){const k=(M,S,F,H,q,z)=>{const R=St(M,S,F).multiplyScalar(.001).applyMatrix4(u);b(v,R.x,R.y,R.z,.001*H,.001*q,.001*z,2,6,3)};if(s){for(const S of s.pads)k(...S);const M=s.digits[1].at(-2);k(...M.slice(0,3),g<=9?36:23,g<=9?13:28,g<=9?27:19)}else k(55,-12,39,22,35,35),k(49,0,0,14,40,28),k(19,0,-39,27,35,14);return!0}const y=s?gl(g):gi(),{p:x,indices:r,shade:a}=y,c=f.length/3,p=new it("#"+v),h=St();for(let k=0;k<a.length;k++)h.fromArray(x,3*k).applyMatrix4(u),o(h.x,h.y,h.z,p,2,a[k]);const w=u.determinant()<0;for(let k=0;k<r.length;k+=3)i.push(c+r[k],c+r[k+(w?2:1)],c+r[k+(w?1:2)]);if(s)for(const k of s.digits){const[M,S,F,H]=k.at(-1),q=St(M,S,F),z=q.clone().sub(St(...k.at(-2))).normalize(),R=g<=9?S>0?P1.clone():P1.clone().negate():g===12?Ls.clone().multiplyScalar(Math.sign(F)):g===13?Ls.clone().negate():St(M,0,F).normalize(),U=R.addScaledVector(z,-R.dot(z)).normalize(),Y=St().crossVectors(U,z),C=new Ge().makeBasis(Y,U,z).setPosition(q.addScaledVector(U,H*.85).addScaledVector(z,-2).multiplyScalar(.001)),I=new Bt(1,8,4).scale(.005,.00164,.0064).applyMatrix4(C).applyMatrix4(u);if(w){const N=I.index.array;for(let _=0;_<N.length;_+=3)[N[_],N[_+1]]=[N[_+1],N[_]]}m("c69278",I,2)}return!0}function xl(e,n,t,d,v){const{job:b,lift:f,beat:i,c:o,move:m}=t,l=e.id,g=bi(b,l,n);if(!g)return!1;const u=new Ge;if(b==="cargo")u.makeRotationY(.055*q0(o*1.9)).setPosition(-.17,1.153+.106*f+.012*i,-.322-.04*m);else if(b==="paper"){const s=e.mesh.scale.y;u.makeRotationY(.32*q0(o*1.34)).setPosition(.049+.031*q0(o),(.838+.087*f)/s,-.346-.043*m)}else if(b==="kettle"&&l===34){const s=q0(o*11)*f;u.makeRotationZ(.21+.39*f+.16*s).setPosition(.063-.072*f,1.241+.133*f+.044*s,-.406+.027*s)}else if(b==="kettle")u.makeRotationY(.37*u1(o*2.1)).multiply(new Ge().makeRotationX(-.16+.22*i)),u.setPosition(.059+.089*u1(o*2.1),1.195+.075*i,-.393+.045*q0(o*2.1));else if(b==="scan")n?u.makeRotationX(-.33-.76*f).setPosition(.171-.176*f,1.19+.104*f,-.309-.041*m):u.setPosition(-.118,1.104+.043*f,-.42);else if(b==="radio")u.makeRotationZ(.16*f).setPosition(St(.182,1.158,-.351).lerp(d.clone().add(St(.126,.048,-.246)),f));else if(b==="sing")u.setPosition(d.clone().add(St(.066,.017,-.216-.093*f)));else if(b==="bass"){const s=n?.046+.012*u1(o*3.1):-.374+.095*m;u.makeRotationZ(-.339).setPosition(s,.097-.352*s+(n?.008*q0(o*18):0),n?-.251:-.209),u.premultiply(e.rig[1])}return t.support??(t.support=[]),t.support[n]=u,v.copy(g.wrist).applyMatrix4(u),!0}function Ta({pos:e,idx:n,point:t,panel:d},v,b){const f={r:1,g:1,b:1},i=2*Math.PI/b;function o(l,g,u=0){const s=Math.floor(l),y=Math.floor(g),x=l-s,r=g-y,a=v+3*(b*y+(s%b+b)%b),c=v+3*(b*y+((s+1)%b+b)%b),p=a+3*b,h=c+3*b,w=k=>e[a+k]*(1-Math.max(x,r))+e[h+k]*Math.min(x,r)+e[c+k]*Math.max(0,x-r)+e[p+k]*Math.max(0,r-x);return[w(0)+u*Math.sin(l*i),w(1),w(2)-u*Math.cos(l*i)]}function m(l,g,u,s,y=!1){const x=d(l,1),r=e.length/3;for(let a=0;a<u.length;a++)for(let c=0;c<g.length;c++){const[p,h]=s(g[c],u[a],c,a);if(t(...p,f,x,h),!c||!a)continue;const w=r+a*g.length+c,k=w-1,M=w-g.length,S=M-1;y?n.push(S,w,k,w,S,M):n.push(S,k,w,w,M,S)}}return{cut:m,pin:o}}function yl(e,n,{coat:t,trim:d,fitted:v,neckline:b,far:f}){const{form:i,ribbon:o,ell:m}=e,l=(r,a,c)=>{b(r,a,c),r[1]-=Math.max(0,1-Math.abs(a)*3.8)*Math.max(c,0)*(v?.005:.012)};if(f){i(t,[[.459,.124,.083],[.483,.085,.076],[.488,.067,.06]],1,9,l,!1);return}i(t,[[.455,.121,.078,0,0,.48],[.461,.116,.08,0,0,.91],[.468,.102,.077],[.48,.088,.073],[.489,.08,.071,0,0,1.07],[.491,.077,.069],[.49,.063,.059,0,0,.66],[.483,.058,.057,0,0,.45]],1,32,l,!1);const{pin:g,cut:u}=Ta(e,n,32);v&&i(d,[[.4855,.0833,.072],[.4876,.0821,.0718]],1,32,l,!1);const s=Array.from({length:24},(r,a)=>a+2);u(t,[-.4,-.36,-.29,0,.29,.36,.39],s,(r,a,c)=>{const p=[15e-5,.002,.0032,.0039,.0034,.0027,35e-5][c];return[g(r,a,p),[.35,.74,1.34,1.18,1.09,.86,.31][c]]});for(const r of[-1,1])u(d,[.271,.303],s,(a,c)=>[g(r*a,c,.00382),v?.52:.24],r<0);for(const r of[4.6,9.3,12.85,15.15,17.3,19.52,22.8]){const[a,c,p]=g(.015,r,.0052);m("d5b68e",a,c,p,.0052,.0052,.0026,5,8,4),m("634635",a,c,p-.0025,.0013,64e-5,45e-5,4,5,3)}if(v){for(const r of[17.3,19.52,22.8])for(const a of[-1,1]){const c=(p,h)=>g(a*p,r+h,.00485-.004*Math.max(0,(p-.36)/.43));o(d,[c(.15,.02),c(.36,.074),c(.62,.072),c(.79,.023),c(.74,-.043),c(.58,-.057),c(.18,-.041)],[85e-5,.00115,.00108,.00125,.00107,.00114,81e-5],1)}return}const y=[[.32,22.96],[.72,22.26],[1.24,21.45],[1.76,20.61],[2.29,21.46],[2.98,22.6],[3.81,23.73],[4.9,24.54],[5.91,25.04],[6.95,25.35]];for(const r of[-1,1]){let a=function([c,p],h,w,k){const M=c+(.52+.722*w-c)*h,S=p+(26.71-.053*w-p)*h,F=g(r*M,S,k+.004*Math.sin(h*Math.PI));return F[1]+=.003*h+.004*h*h,F};u(t,y,[0,.016,.06,.21,.38,.56,.73,.86,1],(c,p,h,w)=>[a(c,p,h,w===0?1e-4:w===1?.0045:.0059),w===0?.26:w===1?.42:1.32+.21*Math.cos(p*Math.PI)],r<0),u(d,y,[.065,.095],(c,p,h)=>[a(c,p,h,.00655),.41],r<0)}const x=[1.12,1.21,1.55,2,2.5,3,3.53,3.95,4.124,4.2];u(t,x,[14.62,14.76,15,16,17,17.72,18,18.14,18.23],(r,a,c,p)=>{const h=Math.abs((r-2.66)/1.54),w=c===0||c===x.length-1,k=a+(p<2?.58*h*h:0),M=w||p===0?45e-5:.0038+.0029*(1-h*h)+(p>5?.002:0);return[g(r,k,M),w||!p?.35:p===1?1.32:p===5?.6:p>5?1.45:1.15]}),u(d,x.slice(1,-1),[18,18.115],(r,a)=>{const c=(r-2.66)/1.54;return[g(r,a,.00652+.0029*(1-c*c)),.5]})}function wl(e,{trouser:n,trim:t,side:d,far:v}){const{form:b,pos:f}=e;function i(r,a,c){const p=Math.max(0,c),h=Math.max(0,-d*a),w=Math.min(1,(.024-r[1])*13);w>0&&(r[0]+=w*a*(.019*p*p-.008*h*(1-p)),r[0]-=d*.005*w*p*p,r[1]+=w*.009*p**6)}const o=[[-.09,.061,.137,-.066,0,.48],[-.085,.064,.14,-.067,0,.71],[-.08,.065,.141,-.067,0,.87],[-.069,.065,.141,-.067],[-.065,.064,.14,-.067,0,.87]],m=[[-.066,.063,.139,-.066,0,.58],[-.056,.064,.138,-.066],[-.043,.063,.137,-.065,0,1.2],[-.034,.063,.132,-.062,0,1.35],[-.028,.061,.127,-.059,0,1.41],[-.024,.059,.121,-.055,0,.88],[-.02,.059,.116,-.05,0,1.24],[-.013,.058,.109,-.043,0,1.19],[-.002,.055,.102,-.034,0,1.18],[.012,.053,.094,-.026,0,1.26],[.021,.052,.087,-.019],[.029,.053,.081,-.013],[.034,.054,.078,-.01,0,.69],[.031,.051,.071,-.008,0,.5],[.043,.05,.062,-.003,0,.77],[.066,.052,.06]];if(v){b("b4a589",[o[0],o[2],o[4]],4,9,i),b(n,[m[0],m[2],m[5],m[8],m[12],m[15]],1,9,i);return}b("b4a589",o,4,20,i),b("493f37",[[-.083,.06495,.141,-.067],[-.081,.06528,.14145,-.067]],4,20,i,!1);const l=f.length;b(n,m,1,20,i);const{pin:g,cut:u}=Ta(e,l,20),s=[-4,-3,-2,-1,0,1,2,3,4];function y(r,a,c=0){const p=Math.abs(r)*.25,h=g(r,a-2.4*p*p,58e-5+c*p);return h[1]+=.00105-66e-5*p+c*(1-p),h}u(n,s,[6.37,6.52,6.69,6.87],(r,a,c,p)=>[y(r,a),[.35,1.8,1.55,.66][p]]),u(t,s,[6.525,6.708],(r,a)=>[y(r,a,7e-4),.37]);for(const r of[-1,1]){const a=[1.69,1.78,1.98,2.19,2.32,2.39],c=[7,8,9,10,11,12],p=(h,w,k)=>g(r*(h+(12-w)*.24),w,k);u(n,a,c,(h,w,k)=>{const M=p(h,w,.00165);return M[1]+=75e-5,[M,[.55,1.7,.57,.78,1.5,.5][k]]},r<0),u(t,[1.758,1.815],c,(h,w)=>[p(h,w,.00243),.26],r<0)}const x=Array.from({length:21},(r,a)=>a-10);u(n,x,[10.94,11.38,11.76],(r,a,c,p)=>[g(r,a,.001),[.66,1.52,1.13][p]]),u(t,x,[11.47,11.71],(r,a)=>[g(r,a,.00155),.35]),u(t,[9.68,10,10.32],[3,5,7,9,11],(r,a)=>[g(r,a,.0013),.43])}function kl(e,n,{coat:t,trim:d,trouser:v,pack:b,far:f}){const{ell:i,box:o}=e,m=f?9:32,{cut:l,pin:g}=Ta(e,n,m),u=(x,r,a)=>g(x*m/32,r,a),s=f?[7,12,16,20,23,25]:Array.from({length:24},(x,r)=>r+3);if(l(t,f?[-.26,.26]:[-.38,-.27,-.19,-.06,.07,.16,.26,.38],s,(x,r,a)=>{const c=f?.003:[.001,.004,.005,.005,.005,.006,.004,.001][a];return[u(x,r,c),f?.42:[.49,.63,.18,1.24,.5,.15,.85,.37][a]]}),!f){const[x,r,a]=u(0,19,.009);o("a08763",x,r,a,.011,.015,.009,5),o("342c26",x,r-.015,a-.004,.009,.028,.004,4,-.24);for(let c=0;c<17;c++){const p=u(.013,5+c*.8,.0057);o("766f66",...p,.004,.0017,.0018,5)}}for(const x of[-1,1]){const r=b?2.3:3.74,a=f?[0,.5,1]:[0,.024,.069,.24,.5,.75,.934,.977,1],c=(w,k,M)=>u(x*(.72+w*(r-.72)),k+.14*w,M);if(l(t,a,f?[14,17,18]:[13.78,13.91,14,15,16,17,17.81,17.94,18.02],(w,k)=>{const M=Math.min(1,w*19,(1-w)*19,(k-13.78)*6),S=.6+.4*Math.sin(w*Math.PI);return[c(w,k,.001+M*.012*S),.39+M*(.44+.11*S)]},x<0),!f)if(l(t,a,[17.14,17.18,17.33,17.91,18.49,18.81],(w,k,M)=>{const S=[.009,.018,.019,.016,.007,.001][M];return[c(w,k-.16*Math.sin(w*Math.PI),S),[.19,.47,1.37,1.01,.9,.62][M]]},x<0),i("74695c",...c(.5,17.39,.0193),.0046,.0045,.0024,5,8,4),x<0)l(d,a,[18.25,18.44],(w,k)=>[c(w,k,.0125),.74],!0);else for(let w=0;w<3;w++)l(d,[.1+w*.128,.177+w*.128],[18.17,18.51],(k,M)=>[c(k+.18*(M-18.17),M,.014),.86]);if(!b)continue;const p=f?[5,12,16,20,22,24]:Array.from({length:22},(w,k)=>k+3),h=w=>3.22+.031*(w-18)**2/2-.061*Math.max(0,15-w)+.39*Math.max(0,w-22);if(l(v,f?[-.67,.67]:[-.71,-.66,-.58,-.52,-.45,0,.45,.52,.58,.66,.71],p,(w,k,M)=>{const S=Math.abs(w);return[u((h(k)+w)*x,k,.014-.008*S),f?.4:[.11,.72,.23,.96,.38,.42,.38,.96,.23,.72,.11][M]]},x<0),!f){l(d,[-.42,.42],[20.48,20.68],(w,k)=>[u((h(k)+w)*x,k,.0155),.9],x<0);for(const[w,k]of[[11.3,.19],[12.04,.14],[12.89,.17]])l(d,[-.69,-.32,.32,.69],[w,w+k],(M,S)=>[u((h(S)+M)*x,S,.0157),.55],x<0)}}}const n0=(...e)=>new fe(...e),{sin:d1,cos:la}=Math,Ml=n0(.011,-.008,.072),fa=n0(0,-.268,0),pa=.75,xi=[27.6,8.6,-10.3,-27.6];function zl(){const e=E0(2),n=(...d)=>e.stamp(...d,0),t=d=>e.segment(d,0);n(11,-8,72,21,26,20),n(12,-7,56,22,30,24),n(17,-4,39,21,35,22),n(24,-3,19,15.9,38,24),n(26,-1,6,12.6,34,16),n(-4,13,38,16,24,19),t([[2,4,52,15],[-11,21,33,12.7],[-21,33,22,11.5],[-24,40,6,10.6],[-20,43,-10,9.9],[-12,43,-19,9.1]]);for(const[d,v]of xi.entries()){const b=[9.4,9.7,9.1,8.25][d],f=(1.5-d)*.78,i=d===3?2:0;t([[27,v*.82,21,b+2.8],[27,v,1,b+1.42],[22,v+f,-10,b+.97],[13,v+f,-19,b+.32],[1,v,-22,b],[-11,v-1,-19,b-.35],[-19,v-2,-11,b-.72],[-21+i*.24,v-3,1-i*3,b-1]])}return e.mesh()}function Pl({far:e,skin:n,form:t,add:d,ell:v,pos:b,idx:f,point:i}){if(e)v(n,.012,-.007,.052,.024,.031,.041,2),v(n,.011,.001,.008,.031,.044,.039,2),v(n,-.012,.029,.004,.016,.019,.034,2);else{const{p:l,indices:g,shade:u}=zl(),s=b.length/3,y=new it("#"+n);for(let r=0;r<u.length;r++){const a=3*r,c=l[a],p=l[a+1],h=l[a+2],w=Math.min(1,.63+Math.max(0,Math.hypot(c,h)-.012)*28),k=Math.min(1,Math.max(0,(.024-h)*54)),M=p-.112*h,S=Math.min(Math.abs(M-.0181),Math.abs(M+85e-5),Math.abs(M+.019)),F=1-.49*k*Math.exp(-((S/.00214)**2));i(c,p,h,y,2,u[r]*w*F)}for(const r of g)f.push(s+r);const x=(r,a,c,p,h,w=1)=>{const k=new Bt(1,10,6).scale(.00142,h,.0067*w).rotateY(p).translate(r,a,c);d("cb927c",k,2)};for(const[r,a]of xi.entries())x(r===3?-.0266:-.0281,(a-3)*.001,r===3?-.007:-.002,r===3?-.29:-.085,r===3?.0041:.0049);x(-.0192,.043,-.0231,-.83,.0058,1.11)}const o=(l,g,u,s=14)=>t(l,u.map(([y,x,r=0,a=1])=>[y*.001,x*.001,x*.001,r*.001,0,a]),g,s,null,!1);o("6d3721",1,[[-68,10,0,.72],[-65,14],[-62,15],[-56,15],[-52,14],[-42,12.5,0,.79],[48,12.5,0,.63],[55,14],[66,15],[71,13.5],[74,8],[75,0]],18),o("c89c55",5,[[-72,7],[-69,12],[-66,14],[-64,14],[-63,13]]),o("473a2d",4,[[-61,15.4],[-59,15.4]]),o("b4834a",5,[[59,14.7],[61,14.9]]),o("81949d",5,[[-244,6,29,.69],[-240,9,27,.79],[-234,8,19],[-226,7,9],[-216,6.3,2],[-201,5.7],[-136,5.7],[-77,7.7,0,.77],[-72,8.3,0,.62],[-68,9.1,0,.44]],12);const m=(l,g,u)=>{const s=new ba(g.map(([y,x])=>new no(.001*y,.001*x)),e?10:22);d(l,s.rotateX(-pa).translate(...fa),u)};if(m("b8bebb",[[0,-37],[13,-36],[26,-30],[35,-21],[41,-11],[42,-2],[43,0],[42,2],[40,1],[38,-9],[33,-19],[21,-29],[0,-34]],5),m("9b4922",[[40,-5.6],[35,-5],[13,-4.7],[0,-4.7]],4),!e)for(let l=0;l<5;l++){const g=l*2.4,u=new Bt(1,7,4).scale(.0042,.0019,.0071).rotateY(g+.64).translate(.02*d1(g),-.0046,.02*la(g));d(["608835","ca6128","99af47","8a2420","dfbe79"][l],u.rotateX(-pa).translate(...fa),4)}}const Sl=n0(0,1,0),Al=n0(0,-1,0),_1=n0(),W1=n0(),X1=n0(),Fs=n0(),wo=n0(),$1=new Wt,qs=new Wt,jl=new _t;function Tl({mesh:e,rig:n,shape:t,attention:d},v,b){const f=b*1.917+.18*d1(2.42*b),i=(.5+.5*la(f/3))**9,o=(1-i)**6,m=(.24+.76*o)*(1-.57*d),l=m*la(f),g=m*d1(f);_1.set(c1[0]+.031*o-.035*g,c1[1]-.022-.004*d1(2*f)+.066*i,c1[2]-.029*o+.044*l),_1.sub(e.position).applyAxisAngle(Sl,-e.rotation.y).divide(e.scale);const u=n[14];u.makeRotationFromEuler(jl.set(pa+.041*g,.713-.086*l-.048*i,0,"YXZ")),wo.copy(fa).applyMatrix4(u),u.setPosition(_1.sub(wo)),W1.copy(Ml).applyMatrix4(u);const s=Dt(v,W1,wo.set(.74,-1,.81),t.upper,t.fore);X1.subVectors(s,v).normalize(),Fs.subVectors(W1,s).normalize(),$1.setFromUnitVectors(Al,X1),n[12].makeRotationFromQuaternion($1).scale(wo.set(1,t.upper/Ct.upper,1)).setPosition(v),qs.setFromUnitVectors(X1,Fs).multiply($1),n[13].makeRotationFromQuaternion(qs).scale(wo.set(1,t.fore/Ct.fore,1)).setPosition(s)}const No=new fe(0,1,0),yi=e=>Math.min(1,Math.max(0,e)),eo=e=>(e=yi(e),e*e*(3-2*e)),R0=e=>new fe().setFromMatrixPosition(e),Ia=e=>e===9?-1:1,l0=.033,Il=.39,ua=(e,n,t)=>Pa(e.d,n,eo(e.start+(2*e.target-1)*t/e.d.seconds));function Ll(e,n,t){const{d,x:v}=n,b=Math.sign(v-d.x);return new fe(d.x+b*(D0.depth+D0.radius),d.y+D0.height+.084,d.z+t).sub(e.position).applyAxisAngle(No,-e.rotation.y).divide(e.scale)}function da(e,n,t,d,v,b){const f=Ia(t),i=Ll(e,n,d),o=new fe(Math.sign(n.x-n.d.x),0,0).applyAxisAngle(No,-e.rotation.y),m=b.clone().sub(i);m.y*=.35,m.normalize().lerp(o,.32).normalize();const l=No.clone().cross(m).normalize(),g=new Ge().makeBasis(l,m,l.clone().cross(m)),u=new Wt().setFromRotationMatrix(g),s=new fe(-f*(.01824+.024*v),-.15+.036*v,-.01632).applyQuaternion(u),y=new fe(.02016*f,.02063,.00288).normalize().applyQuaternion(u),x=o.clone().addScaledVector(y,-o.dot(y));return s.addScaledVector(x,-.0094/Math.max(.26,x.length())),{wrist:i.sub(s),rotation:u}}function Fl(e,n,t){const{d}=n,{mesh:v,rig:b,shape:f}=e,i=new fe(Math.sign(n.x-d.x),0,0).applyAxisAngle(No,-v.rotation.y);if(i.z<.16)return null;let o=1/0,m=null;for(const l of d.court?[-1,1]:[1])for(let g=0;g<=22;g++){const u=.26+g*.018,s=ua(n,l,u);if(!(Math.abs(s)>d.w*.5-.085))for(const y of[9,12]){const x=R0(b[y]),{wrist:r}=da(v,n,y,s,.35,x),a=r.sub(x),c=a.length();if(a.z>.01||c>f.upper+f.fore+.14||c<.18)continue;const p=Math.abs(a.x)*.72+Math.abs(c-.464)+.48*Math.abs(u-.374)+Math.max(0,-Ia(y)*a.x-.154)+(!t&&n.target?4.8*(1-i.z)*(u-.26)+Math.max(0,.486+a.z)*2:0);p>=o||[-l0,l0].some(h=>{const w=ua(n,l,u+h);if(Math.abs(w)>d.w*.5-.067)return!0;const{wrist:k}=da(v,n,y,w,.35,x);return k.distanceTo(x)>f.upper+f.fore+.125})||(o=p,m={index:y,leaf:l,t:u,third:t})}}return m}function ql(e,n,t,d){const v=n.doors.reach,{mesh:b,rig:f,shape:i,mat:o}=e;if(v.plan===void 0&&(v.plan=v.cancel==null?Fl(e,v,t):null),!v.plan||t!==v.plan.third)return;const{index:m,leaf:l,t:g}=v.plan,u=Ia(m),s=v.age,y=s-g,x=eo(s/(g-l0)),r=eo((y-l0)/Il),a=v.cancel==null?1:1-eo((s-v.cancel)/.18),c=x*(1-r)*a;if(!c)return;const p=Math.min(.065,Math.abs(y)),h=p-Math.max(0,p-l0)**2/(2*(.065-l0)),w=Math.abs(y)<l0?Pa(v.d,l):ua(v,l,g+Math.sign(y)*h),k=da(b,v,m,w,.35,R0(f[m])),M=R0(f[1]),S=k.wrist.clone().sub(R0(f[m])),F=i.upper+i.fore-8e-4,H=yi((S.length()-F+.03)/.16)*.408;S.y=0;const q=No.clone().cross(S.normalize()),z=new Ge().makeRotationAxis(q,c*H);z.setPosition(M.clone().sub(M.clone().applyMatrix4(z)));for(const B of[1,2,9,10,11,12,13,14])f[B].premultiply(z);const R=R0(f[m]),U=R0(f[m+2]),Y=R0(f[m+1]),C=U.lerp(k.wrist,c);C.sub(R).clampLength(Math.abs(i.upper-i.fore)+.002,F).add(R);const I=Y.sub(R).normalize().lerp(new fe(u*.83,-1,.34),c),N=Dt(R,C,I,i.upper,i.fore);d(f[m],R,N,Ct.upper),d(f[m+1],N,C,Ct.fore);const _=f[m+2],X=new Wt().setFromRotationMatrix(_).slerp(k.rotation,c);_.makeRotationFromQuaternion(X).setPosition(C);const J=o.uniforms.affect.value,j=.06+.29*eo((y+.126)/.093)*(1-eo((y-l0)/.102));J.w+=(j-J.w)*c}function Rl(){const e=E0(3);e.stamp(0,-3,1,22.5,20,26,0),e.stamp(-1,-21,0,21,29,32,0),e.stamp(-1,-37,1,18.1,29,36,0),e.stamp(-12,-35,-17,13,26,18,.12),e.stamp(-7,-44,23,11,27,14,0),e.stamp(-1,-56,1,14.9,20,36,0),e.segment([[-8,-15,-17,13],[-16,-32,-28,13],[-22,-49,-36,12],[-26,-63,-43,10.7],[-29,-74,-41,9.8],[-29,-86,-36,9],[-28,-91,-35,6.4]],1);for(let n=0;n<4;n++){const t=n-1.5,d=18.7*t,v=[9.45,9.58,9.08,8.05][n],b=[-79,-82,-78,-71][n],f=[74,80,74,61][n],i=[.77,1,1.12,1.33][n],o=[.6,1,0,-3][n];e.segment([[o,-43,d*.76,v+5.8],[o,-62,d*.96,v+3.5],[o,b,d,v+.8],[o-2*i,b-f*.28,d+t*.8,v-.23],[o-5*i,b-f*.485,d+t,v+.18],[o-12*i,b-f*.696,d+1.3*t,v-1.13],[o-15*i,b-f*.779,d+1.3*t,v-1.19],[o-23*i,b-f*.927,d+t,v-1.3],[o-26*i,b-f*.96,d+t,v-2.39]],0),e.segment([[o+14,-23,d*.45,4.7],[o+13,-55,d*.92,3.56],[o+9,b+3,d,3]],0)}return e.mesh()}function Nl(e,n,t,d){const v=e?1:-1;t(n,Rl(),v);for(let b=0;b<4;b++){const f=(b-1.5)*.0197,i=[-.1435,-.151,-.141,-.121][b],o=[-.0084,-.0138,-.0172,-.0256][b]*v;d("c68770",o,i,f,.0047,.006,.0054,28,8,6)}}const Dl=`
 #ifndef LAN_HERO
 if(kind==28.){
   // Roll successive joints at two distinct pivots. When listening, the
   // outside fingers curl first and farther than the index.
   float side=j==11?-1.:1.;
   float thumb=dye/7.;
   float cupping=affect.w*(.9+.22*clamp(p.z*28.,-1.,1.));
   float angle=-side*cupping*mix(.61,.11,thumb)*smoothstep(.049,.081,-p.y);
   float fold=-side*cupping*.43*(1.-thumb)*smoothstep(.098,.135,-p.y);
   float a=cos(fold),b=sin(fold);
   mat2 distal=mat2(a,b,-b,a);
   vec2 crease=vec2(-.005*side,-.113);
   p.xy=crease+distal*(p.xy-crease);
   float c=cos(angle),s=sin(angle);
   mat2 mcp=mat2(c,s,-s,c);
   vec2 root=vec2(0.,-.074);
   p.xy=root+mcp*(p.xy-root);
   p.z+=thumb*.012*affect.w*smoothstep(.034,.085,-p.y);
   radialN.xy=mcp*distal*radialN.xy;
   kind=2.;
   dye=0.;
 }else
 #endif
`;let Y1;function Bl(){if(Y1)return Y1;const e=256;let n=147533;function t(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}const d=new Uint8Array(e*e*4),v=[4,8,16,32,64,128].map(i=>{const o=Float32Array.from({length:i*i},()=>t()-.5);return(m,l)=>{const g=m*i/e,u=l*i/e,s=g|0,y=u|0,x=(s+1)%i,r=(y+1)%i,a=(g-s)**2*(3-2*(g-s)),c=(u-y)**2*(3-2*(u-y));return(o[y*i+s]*(1-a)+o[y*i+x]*a)*(1-c)+(o[r*i+s]*(1-a)+o[r*i+x]*a)*c}}),b=i=>Math.min(255,Math.max(0,Math.round(128+i*255)));for(let i=0;i<e;i++)for(let o=0;o<e;o++){const m=4*(o+i*e),l=v[0](o,i),g=v[1](o,i),u=v[2](o,i),s=v[3](o,i),y=v[4](o,i),x=v[5](o,i),r=t()-.5,a=o+.71*u+.24*y,c=i+.53*g+.31*s,p=Math.floor(a/4)-Math.floor(c/4)&3,h=-Math.cos(a*1.5707963),w=-Math.cos(c*1.5707963);d[m]=b((p<2?h:w)*.305+.056*(h+w)+.21*r+.17*s),d[m+1]=b(.29*r+.32*x+.19*y),d[m+2]=b(.39*x+.4*y+.48*s+.18*r),d[m+3]=b(.66*l+.46*g+.28*u+.13*s)}for(let i=0;i<6700;i++){const o=e*t(),m=e*t(),l=.55+.64*t(),g=34+78*t();for(let u=(m|0)-1;u<=(m|0)+2;u++)for(let s=(o|0)-1;s<=(o|0)+2;s++){const y=((s-o)**2+1.23*(u-m)**2)/(l*l);if(y>=2.25)continue;const x=4*((s+e)%e+(u+e)%e*e)+1,r=Math.max(0,1-y)**2,a=Math.max(0,1-Math.abs(y-1));d[x]=Math.min(255,Math.max(0,Math.round(d[x]+g*(.14*a-r))))}}const f=new Co(d,e,e);return f.name="Indigo · twill, pores, pigment and dye",f.wrapS=f.wrapT=Ma,f.minFilter=za,f.magFilter=Vo,f.generateMipmaps=!0,f.needsUpdate=!0,Y1=f,f}const Vl=["b98370","ac775f","be8875","bd8c76","b7836c","b88972","b8846e","b6826c","b2816d"];function Cl(e){return Vl[e]||"b6816a"}const Ul=`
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
`,Jo=0,Un=-Math.PI/2,e1=Math.PI,c0=Math.PI/2,En=3,h1=1,m1=2,wi=4,rn=7,On=$n.level,Rs=(e,n,t,d)=>Math.atan2(e-t,n-d);function El(e,n){const t=Math.abs(n);return t<=$n.outer-.37&&e>=$n.west+.36&&(e<=$n.inner-.38||t>=$n.north+.39&&e<=$n.landing-.39)}function Ol(){const e=Lr();for(const b of e)b.shift=wi;const n=(b,f,i={})=>e.push({route:b,shift:f,pose:i});function t(b,f,i,o,m,l,g,u=0,s=0){const y=3011+e.length*61,x={name:"H-3 · "+f,id:i,seed:y,offset:y*.319%32,height:.96+.082*(y*17%37)/36,stride:.68};n(x,b,{x:o,z:m,y:u,yaw:l,activity:g,speed:0,step:0,focus:1,reply:s})}function d(b,f,i,o,m,l,g,u,s=0,y="chat"){const x=e.length*.27;t(b,f+" A",i,m,l,Rs(m,l,g,u),"chat",s,x),t(b,f+" B",o,g,u,Rs(g,u,m,l),y,s,x+.5)}function v(b,f,i,o,m,l=0){n(Fr(5107+e.length*83,"H-3 · "+f,i,o,m,"both",l),b)}return v(rn,"Cable watch",30,1.21,[[-6.86,-10.69,3.6,Un,"radio"],[-6.79,-.73,3.2,c0,"radio"],[-6.86,10.53,4.1,Un,"radio"]],On),v(rn,"Lighting checks",44,.97,[[-4.56,-13.04,3.2,e1,"check"],[-.53,-13.06,3.3,Un,"check"]],On),v(rn,"Sound runner",17,1.3,[[-4.62,13.03,2.6,c0],[-.42,13.03,2.1,Jo]],On),d(rn,"Watch handover",40,37,-5.76,-8.62,-5.65,-7.43,On,"drink"),t(rn,"South lookout",38,-5.72,9.52,-.48,"drink",On),t(rn,"North rig",81,-4.47,-12.07,e1,"check",On),t(rn,"Signal desk",89,-1.15,12.04,Jo,"check",On),d(En,"Hoist crew",3,91,-5.74,3.77,-5.69,2.58,On,"scan"),t(En,"Crane log",87,-5.71,-4.68,Un,"letters",On),t(rn,"Bank interlock",55,-.79,-10.88,Jo,"check"),t(rn,"Pressure tags",58,4.87,-10.34,Un,"scan"),d(rn,"At the loading bay",18,98,-5.67,11.77,-4.47,11.31),v(rn,"Parts delivery",29,.98,[[.56,12.72,4.7,e1,"cargo"],[-2.57,12.77,3.6,c0,"cargo"]]),v(rn,"Aisle steward",32,1.19,[[4.62,-2.93,4.2,Jo,"check"],[4.8,1.46,2.65,Un,"check"]]),d(En,"Shift lead",39,22,-2.38,1.53,-1.22,1.24,0,"check"),d(En,"Meal break",37,4,3.49,2.9,3.25,4.23),d(En,"Parts queue",74,17,-5.35,6.92,-4.89,8.18),t(En,"Box intake",101,-5.68,3.41,c0,"cargo"),t(En,"Inventory",44,-4.86,1.98,c0,"check"),v(En,"Floor courier",95,1.3,[[.11,-7.12,3.5,Un,"cargo"],[.36,-1.77],[.15,2.56],[.05,8.14,4.8,c0,"cargo"]]),v(En,"Manifest",87,.99,[[-1.57,4.54,4.3,e1,"letters"],[-1.4,9.71,2.1,Un,"letters"]]),d(h1,"Dispatch",40,59,3.14,-2.13,3.05,-.9,0,"scan"),t(h1,"Batch receipt",49,-1.17,-6.98,c0,"check"),d(h1,"Load ticket",17,52,-4.92,-.44,-6.04,-.59,0,"letters"),d(m1,"After hours",18,38,-2.72,-3.12,-3.91,-3.41,0,"drink"),d(m1,"Night class",32,3,1.96,-.69,2.47,-1.84),v(m1,"Night parcels",98,1.14,[[-3.49,9.91,3.2,c0,"cargo"],[-3.19,.16,4.7,Un,"cargo"]]),e.map(b=>({...b,hall:!0,homeX:b.pose.x,homeZ:b.pose.z,homeYaw:b.pose.yaw,ox:0,oz:0,last:-1,d:0,rank:0,drawn:!1}))}function Hl(e,n,t,d){if(!(e.shift&(d?wi:t>.5?m1:h1)))return null;const{route:v,pose:b}=e;if(v.nodes)return ri(v,n,t,b);b.x=e.homeX,b.z=e.homeZ;const f=(n*.288+(b.reply||0))%1;return b.chat=b.activity==="chat"&&f>.05&&f<.45,b.yaw=e.homeYaw+(v.crew?0:.061*Math.sin(n*.71+v.offset)),b}const{abs:cn,sin:ko,cos:Mo,max:Hn,min:Gn,sqrt:zo}=Math,t1=18,Z1=4,Gl=[0,1].map(e=>ci.map((n,t)=>V0(t,0,e)).filter((n,t)=>t&&t!==17&&t!==18));function _l(e,n){return e.rank-n.rank}const Wl=[[1,0,1],[-1,0,1],[.8,.6,1],[-.8,.6,1],[.8,-.6,1],[-.8,-.6,1],[.8,.6,.82],[-.8,.6,.82],[.8,-.6,.82],[-.8,-.6,.82]];function Xl(){const e=Ol(),n=qr.map(p=>({route:p,pose:{},drawn:!1,ox:0,oz:0,last:-1,d:0,rank:0,prevX:0,prevZ:0,fresh:!0})),t=new Map(n.map(p=>[p.route,p])),d={v:{},footBlocked:(p,h)=>d.player.footBlocked(p,h)},v=[],b=[],f=[],i=[],o=[];let m=-1,l=1/0,g=1/0,u=-1,s=0;function y(p,h,w){l=p,g=h,u=w,v.length=o.length=0;for(const k of n){const M=k.route;M.shift!=="both"&&M.shift==="night"!==w||(p-M.x)**2+(h-M.z)**2<=(t1+Z1+M.radius)**2&&v.push(k)}for(const k of Gl[+w])(p-k.x)**2+(h-k.z)**2<=(Z1+7)**2&&o.push(k)}function x(p,h,w,k){var M;return h.y===$n.level?!El(w,k):w>42.16&&cn(k)<23.75&&cn(h.y-rs(w,k))>.45?!0:(M=p.footBlocked)==null?void 0:M.call(p,w,k)}function r(p,h,w,k,M){let S=.2304;for(let F=0;F<i.length;F++){const H=i[F];if(p===H||cn(p.y-H.y)>.65)continue;const q=h-H.x,z=w-H.z;if(q*q+z*z>9)continue;const R=k+H.speed*ko(H.yaw),U=M+H.speed*Mo(H.yaw),Y=Gn(.4,Hn(0,-(q*R+z*U)/Hn(.001,R*R+U*U))),C=(q+Y*R)**2+(z+Y*U)**2;C<S&&(S=C)}return S}function a(p,h,w,k){var D,Q;const M=p.pose,{x:S,z:F}=M,H=S-h.p.x,q=F-h.p.z,z=-M.speed*ko(M.yaw),R=-M.speed*Mo(M.yaw),U=z-(((D=h.v)==null?void 0:D.x)||0),Y=R-(((Q=h.v)==null?void 0:Q.z)||0),C=U*U+Y*Y,I=h.bike&&!h.bike.sky&&Number.isFinite(h.bike.yaw),N=I?ko(h.bike.yaw):0,_=I?Mo(h.bike.yaw):0,X=C>.001?Gn(I?.56:.38,Hn(0,-(H*U+q*Y)/C)):0,J=H+X*U,j=q+X*Y,B=Gn(.59,Hn(-.59,J*N+j*_)),Z=J-N*B,E=j-_*B,O=Z*Z+E*E,W=h.bike?.89:.615;let P=0,T=0;if(O<W*W){let ae=Z,ne=E;I?(ae=_,ne=-N):C>.04?(ae=Y,ne=-U):O<.01&&(ae=Mo(M.yaw),ne=-ko(M.yaw));const te=zo(ae*ae+ne*ne);ae/=te,ne/=te;const K=ae*p.ox+ne*p.oz,se=Z*ae+E*ne;(cn(K)>.08?K<0:cn(se)>.04?se<0:p.route.seed%2)&&(ae=-ae,ne=-ne);let ie=1/0;for(const[re,oe,me]of Wl){const ge=re*ae-ne*oe,we=re*ne+ae*oe,Ve=Z*ge+E*we,ve=Gn(.94,zo(Ve*Ve+W*W-O)-Ve)*me,Pe=ge*ve,Te=we*ve;if(x(h,M,S+Pe,F+Te))continue;const Ze=r(M,S+Pe,F+Te,z,R),ct=Gn(.59,Hn(-.59,(J+Pe)*N+(j+Te)*_)),Xt=30*(I?Hn(0,.7**2-(J+Pe-N*ct)**2-(j+Te-_*ct)**2):0)+40*(.48*.48-Ze)+.13*ve+(Pe-p.ox)**2+(Te-p.oz)**2+(oe?.5:0)+(me<1?.26:0)+(X>0&&x(h,M,S+Pe+z*X,F+Te+R*X)?2:0);if(Xt<ie&&(ie=Xt,P=Pe,T=Te),Xt<.5)break}}else if(!p.ox&&!p.oz)return;const G=P-p.ox,$=T-p.oz,ee=zo(G*G+$*$),L=k?1:Gn(1-Math.exp(-w*(O<W*W?15:7)),w*2.45/Hn(.001,ee));let A=p.ox+G*L,V=p.oz+$*L;A*A+V*V<4e-6&&(A=V=0);for(let ae=0;ae<3;ae++){let ne=!1;for(let te=-1;te<i.length;te++){const K=te<0?h.p:i[te];if(M===K||cn(M.y-K.y)>.65)continue;const se=S+A-K.x,ie=F+V-K.z,re=te<0&&I?Gn(.59,Hn(-.59,se*N+ie*_)):0,oe=se-re*N,me=ie-re*_,ge=oe*oe+me*me,we=te<0?h.bike?.56:.485:.45;if(ge>=we*we||ge<1e-6)continue;const Ve=zo(ge);let ve=we/Ve-1;if(te<0&&I&&x(h,M,S+A+oe*ve,F+V+me*ve)){let Pe=0,Te=ve;for(let Ze=0;Ze<4;Ze++){const ct=(Pe+Te)*.5;x(h,M,S+A+oe*ct,F+V+me*ct)?Te=ct:Pe=ct}ve=Pe}A+=oe*ve,V+=me*ve,ne=!0}if(!ne)break}if(!k){const ae=S+A-p.prevX,ne=F+V-p.prevZ,te=zo(ae*ae+ne*ne);te>w*4.7&&(A=p.prevX-S+ae*w*4.7/te,V=p.prevZ-F+ne*w*4.7/te)}x(h,M,S+A,F+V)&&(!k&&!x(h,M,p.prevX,F+V)?A=p.prevX-S:!k&&!x(h,M,S+A,p.prevZ)?V=p.prevZ-F:A=V=0),p.ox=A,p.oz=V,M.x=S+A,M.z=F+V,M.x>42.16&&cn(M.z)<23.75&&(M.y=rs(M.x,M.z))}function c(p,h,w){var Y;s++,f.length=b.length=i.length=0;const k=Hn(0,Gn(.1,h-m)),M=h<m||h-m>.3;m=h;const S=p==null?void 0:p.company;if(S==null||S.nearby.clear(),!(p!=null&&p.p)||p.atHome||p.p.y>10)return f;const{x:F,y:H,z:q}=p.p,z=w>.5,R=p.bike?32:16,U=t.get((Y=S==null?void 0:S.active)==null?void 0:Y.route);if(U&&S.actor){const C=Object.assign(U.pose,S.actor);U.d=(F-C.x)**2+(q-C.z)**2,U.rank=-1,U.talking=S.conversation===S.active,U.talking&&(C.speed=0,C.focus=1,C.yaw=Math.atan2(C.x-F,C.z-q)),f.push(U),i.push(C),S.nearby.set(S.active,C)}(u!==z||(l-F)**2+(g-q)**2>Z1**2)&&y(F,q,z);for(let C=0;C<v.length;C++){const I=v[C],N=I.route;if(I===U||p.friday&&N.name.startsWith("Annex ·")||(F-N.x)**2+(q-N.z)**2>(t1+N.radius)**2||!N.ramp&&cn(H-N.y)>5.5)continue;I.prevX=I.pose.x,I.prevZ=I.pose.z;const _=S==null?void 0:S.identify(N);I.talking=!!_&&S.conversation===_;const X=I.talking&&I.last===s-1?I.pose:ri(N,h,w,I.pose),J=(F-X.x)**2+(q-X.z)**2+2*(H-X.y)**2;J>=t1*t1||(I.d=J,I.rank=_&&J<9?0:I.drawn?J-Gn(.24*J,9):J,f.push(I),!(J>49||cn(H-X.y)>1.4||X.y===4.8)&&(I.fresh=I.last!==s-1||M,I.fresh&&(I.ox=I.oz=0),I.last=s,i.push(X),_&&S.nearby.set(_,X),I.talking?(X.speed=0,X.focus=1,X.activity="chat",X.chat=!0,X.yaw=Math.atan2(X.x-F,X.z-q)):(J<R||I.ox||I.oz)&&b.push(I)))}if(F>-9.6&&F<9.8&&cn(q)<15.6&&H<9)for(const C of e){C.prevX=C.pose.x,C.prevZ=C.pose.z;const I=Hl(C,h,w,p.friday);if(!I)continue;const N=I.y-H;C.d=(F-I.x)**2+(q-I.z)**2+N*N,C.rank=C.d*(C.route.crew?.016:I.y>0?.22:.54)*(C.drawn?.85:1),f.push(C),!(C.d>49||cn(N)>1.4)&&(C.fresh=C.last!==s-1||M,C.fresh&&(C.ox=C.oz=0),C.last=s,i.push(I),!C.route.crew&&(C.d<R||C.ox||C.oz)&&b.push(C))}if(b.length){for(const C of o)i.push(C);if(F>9&&F<25&&cn(q)<19&&i.push(V0(17,h,w),V0(18,h,w)),U&&S.actor){const C=S.actor;d.player=p,d.p=C,d.v.x=-C.speed*ko(C.yaw),d.v.z=-C.speed*Mo(C.yaw),i.push(p.p);for(const I of b){const N=(I.pose.x-C.x)**2+(I.pose.z-C.z)**2;a(I,N<I.d?d:p,k,I.fresh)}}else for(const C of b)a(C,p,k,C.fresh)}return f.sort(_l),f}return{crowd:n,dancers:e,sample:c}}const $l=[3168621,12887159,7418929,9615276,11763763,2902341,4540006,12019015,13287593,3757652,8668242,5864087,8550485,4208708,13603194,6912361,2180962,12303267,14469024,3695717,5844803,10183243,6055793,2633277],Yl=[2573912,5532774,11363128,4810106,9062461,3561307,6776655,12683062],Zl=[2241603,4473414,2894127,6376509,4409405,2304053,4479597,4732483,7825489],Kl=[14531716,3948866,9020057,11902853,2112850,7683644,12370346];function Ql(e,n,t,d){let v=(e+1)*48271;const b=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296,f=x=>x[Math.floor(x.length*b())],i=t||n==="cargo"||n==="scan"||n==="probe"||n==="radio",o=f(i?Yl:$l),m=f(Zl),l=f(Kl),g=b(),u=i?t||g<.45?4:g<.7?3:0:g<.47?0:g<.62?1:g<.74?2:g<.88?3:g<.96?-14:17,s=b()-.5,y=!t&&n!=="cargo"&&b()<.085;return{dye:o,denim:m,edge:l,pattern:u,chest:1+s*.115+.062*(b()-.5),waist:1+s*.166+.115*(b()-.5),limbs:.974+s*.146+.064*(b()-.5),faceWidth:.94+.12*b(),faceHeight:.965+.07*b(),portrait:y?+d:(d?6:3)+Math.floor(b()*3),elder:y,tan:.71+.42*b(),warmth:b()-.5,pace:.87+.26*b(),ease:b()-.5}}function Jl(e,n,t){if(e.length<=18)return 18;const d=t?23:34;let v=0,b=0;for(const f of e){if(f.hall&&n<9)return d;if(!(f.d>=49||Math.abs(f.pose.y-n)>1.4)&&(v+=Math.min(1,(49-f.d)/24),f.d<16&&(b+=Math.min(1,(16-f.d)/7)),v>=8&&b>=2))return d}return v=Math.min(8,v)*Math.min(1,b*.5),18+Math.floor((d-18)*Math.max(0,v-4)*.25)}const Z0=[[0,18,64,-25],[6,34,75,1],[15,45,79,18],[26,53,78,35],[42,60,79,57],[58,65,79,78],[80,72,80,94],[98,74,80,102],[112,75,80,104],[130,76,84,103],[151,77,84,98],[175,73,79,86],[197,57,64,69],[211,32,35,42],[217,3,1,8]],{sin:ze,cos:st,exp:ki,abs:S1,max:Kn,min:to,PI:p0}=Math,pe=(e,n)=>ki(-e*e/(n*n));function Mi(e,n,t=1,d=1){const v=e/t,b=(7.3*pe(n-90,27)+2.55*pe(n-85,20))*pe(v,11.8+2.2*pe(n-111,15)),f=(n-74)/(n<74?10.1:13.6),i=11.95*ki(-f*f*(.91+.18*f*f))*pe(v,10.3)*(1+.0032*v*v),o=4.75*pe(v,4.25)*pe(n-65.2,5.3),m=7.95*pe(v-12.3,6.1)*pe(n-70.5,6.8);return 2.8*pe(v-9.4,3.7)*pe(n-66.3,2.45)+1.29*pe(v-17.5,3.05)*pe(n-66,4.6)-m-d*(b+i+o)}function zi(e,n){return{19:0,21:1,27:1,31:0,33:2,23:5,105:0,1:7,2:3,4:4,5:6,18:3,24:5,37:4,55:8}[e]??(n?3+(e*7+(e>>2))%3:6+(e*5+(e>>2))%3)}function e3(e,n,t,d){const v=(n?.994:1.054)+.024*ze(e*3.16+.5),b=(n?-1:3)+2.4*st(e*1.45),f=1+.02*st(3.5*e),i=e===33?4:1.5*ze(e*.81),o=(n?.963:1.024)+.052*st(e),m=(n?.98:1.052)+.064*ze(e),l=[],{line:g}=Pi(e,n,t),u=new Map;function s(y,x,r){if(y<.028)return 1;let a=u.get(x);if(a===void 0||a.back!==r<0){const p=Math.atan2(x,r)-(d?0:.4*x+.066*x*r);a={height:g(p,st(p)),back:r<0},u.set(x,a)}const c=to(1,Kn(0,(y*1e3-a.height+11+Kn(0,-r)*9)/(r>.56?13:26)));return 1-.963*c*c*(3-2*c)}for(let y=0;y<Z0.length-1;y++){const x=Z0[y],r=Z0[y+1],a=Z0[Kn(0,y-1)],c=Z0[to(y+2,Z0.length-1)],p=r[0]-x[0],h=d?1:Math.ceil(p/(x[0]<132?1.84:4.5));for(let w=0;w<h;w++){const k=w/h,M=x[0]+p*k,[S,F,H]=[1,2,3].map(q=>x[q]*(1+2*k)*(1-k)**2+r[q]*(3-2*k)*k*k+p*k*(1-k)*((1-k)*(r[q]-a[q])/(r[0]-a[0])-k*(c[q]-x[q])/(c[0]-x[0])));l.push([M/1e3,(v*S+b*pe(M-34,22)+i*pe(M-56,30))*.001,F*f*.001,H*.001])}}return l.push([.217,.002,.001,.008]),{rows:l,shade:s,sculpt(y,x,r,a){if(!d){const R=Math.atan2(x,r)-.4*x-.066*x*r;x=ze(R),r=st(R),y[0]=l[a][1]*x}const c=y[1]*1e3,p=S1(y[0])*1e3;if(r<=0){y[2]=-l[a][3]*r;return}const h=pe(p-31,17),w=y[0]<0?-1:1,k=w*st(e*18.1),M=pe(c-38,31);y[0]*=1-.017*pe(c-22,20)+.008*pe(c-67,18)+k*.011*M*r;const S=to(1,p/12);y[1]+=S*92e-5*k*pe(p-41,29)*pe(c-58,47);let F=-1e3*l[a][2]*r**.76;F+=h*(9*pe(c-105,13)-5.7*pe(c-104,6)-4*pe(c-123,8));const H=p-31,q=c-104-.077*H,z=Kn(0,1-(H/16)**2);F-=1.95*pe(H,10)*pe(q,6.3),F-=1.28*pe(q-5.8*z,2.55)*z+.99*pe(q+6.8*z,2.75)*z,F+=1.09*pe(q-8.1*z-1.7,1.85)*z,F-=4.85*pe(p-39,24)*pe(c-82,22)+(i*.7+2.62)*pe(p-36,24)*pe(c-62,26),F-=2.65*pe(p,24)*pe(c-15,11),F+=.88*pe(p-21+(c-52)*.31,4.8)*pe(c-52,12),c>42&&c<167&&p<48&&(F+=Mi(p,c,o,m)),F+=1.14*pe(p,3.4)*pe(c-55,7),F-=5*pe(p,23)*pe(c-45,16)+3.4*pe(p-5,15)*pe(c-46,4)+4*pe(p,16)*pe(c-37,4.6),F+=1.79*pe(p,19)*pe(c-42,1.7)+1.72*pe(p,17)*pe(c-28,6)+1.85*pe(p-23,5.8)*pe(c-42,6.6),t&&(F+=1.4*pe(p-32,19)*pe(c-92,2.7)+1.9*pe(p-20+(c-56)*.39,2.4)*pe(c-56,15)),y[1]-=.004*pe(F+31,26)*pe(c,13)*to(1,r*3),y[2]=F*.001,y[1]+=S*9e-4*(1+.58*k)*pe(p-21,11)*pe(c-42,10)}}}function Pi(e,n,t){const d=.39*ze(e*1.8+.7),v=!n,b=d<0?1:-1,f=v?.5+.5*ze(1.53*e+.869):t?.8:.43,i=d-.18*b;function o(m,l){const g=Kn(0,l),u=Kn(0,-l),s=S1(m);return 91+g**.73*(t?90:v?65+14*f:83)-u*(34+6*f)-28*pe(s-1.25,.148)+27*pe(s-1.62,.29)+9*pe(s-1.93,.24)+9*pe(s-.79,.24)*f+7*pe(m-i,.105)+2.2*ze(9*m+e)+2.8*st(3*m)+4*ze(4*m+e*.53)+1.6*st(21*m)}return{part:d,short:v,crop:f,sidePart:i,line:o}}function t3({who:e,female:n,aged:t,far:d,hair:v,form:b,ribbon:f}){const{part:i,short:o,crop:m,sidePart:l,line:g}=Pi(e,n,t),u=[21,22,25,26,29,30,33].includes(e),s=t?"aea296":n?"49332f":"382723",y=d?6:19,x=i<0?1:-1;function r(c,p,h){const w=st(c),k=ze(c),M=Kn(0,-w),S=g(c,w),F=(1-p)*Math.acos((S-122)/110),H=ze(F),q=st(F),z=.46*i*ze(p0*p),R=o?-1:1,U=pe(c-l-x*.49,.65)*pe(p-.29,.39),Y=pe(p-.49,.29)*(3.8+2.6*ze(e*2.7+R*c)+1.6*st(6*c+e))+U*(4+5*(1-m))-3.2*pe(c-l,.114+.28*p)*pe(p-.18,.41),C=pe(p,.106),I=h+Y+2.25-.62*m-4*C+2.1*pe(p-.28,.19)*S1(k),N=w<0?114*w:102*w**.79,_=(1-to(1,p*4))*M**1.7,X=[(.087+I*.001-.004*C-.0017*m)*H*k+.006*i*p+.0022*x*U,.122+(.107+I*.001)*q+.009*z*k,.002-.001*(N+I*w)*H-.018*_];if(u){const J=Kn(0,to(1,(X[1]-.104)/.043));X[0]*=1-.07*J,X[2]*=1-.23*J,X[1]-=.009*J}return X}if(b(v,Array.from({length:y+1},(c,p)=>[p/y,.08,.1]),3,60,(c,p,h,w)=>{const k=Math.atan2(p,h),M=w/y,S=r(k,M,1.1*ze(13*k+e)+1.25*ze(18*k+4*M+e));w||(S[0]*=.88,S[2]*=.82,S[1]+=.0019*st(23*k+e)),c.splice(0,3,...S)},!1),d)return;if(!u)for(let c=0;c<116;c++){const p=((c+.41*ze(19*c+e))/116-.5)*2*p0,h=p<l?-1:1,w=ze(12*p+e),k=.5+.5*ze(1.26+c*87.81),M=[],S=[];for(let F=0;F<=8;F++){const H=F/8,q=ze(H*p0),z=p+(l-p)*.31*H+h*(.025+.061*w)*q+.056*ze(9*H+c*221)*q,R=r(z,.017+H*.964,1.1+q*(1.3+k*2.1+w)+w*1.35);R[1]-=(.001+.009*k+(o?.004:.002)*w)*(1-H)**7,M.push(R),S.push(135e-6+.0031*q**.68*(.64+.39*k))}f(c%9?v:s,M,S)}const a=t?.008:o?.026-.012*m:.011+.011*(.5+.5*ze(1.3+e*1.7));if(!u)for(let c=0;c<28;c++){const p=(c-13.5+.29*ze(c*342+e))*.092,h=p<l?-1:1,w=.125+.165*pe(p-l-x*.57,.63),k=ze(18*p+e)*.092,M=.51+.37*ze(13*p+e)+.23*ze(c*197);for(let S=-1;S<=1;S++){const F=c*167.7+e+S*43.71,H=.5+.5*ze(F),q=[],z=[];for(let R=0;R<7;R++){const U=(R/6)**1.57,Y=ze(p0*U),C=(1-U)**3,I=.019*ze(10*U+F)+.032*st(8*U+c),N=p-h*w*Y+.039*S*(1-.56*U)+k*ze(4.2*U)+I*C,_=r(N,.004+.57*U,(S===0?2:1)+H*2+3*Y),X=a*C*(.55*M+.34*H+.24*pe(p,.68));_[0]+=h*X*(.32+.18*st(c*1.212))*pe(p,.79),_[0]+=h*C*(.0017*ze(U*19+F)+.0025*st(U*13+c)),_[1]+=.0025*ze(U*16+F)*C,_[0]*=1-.076*C*pe(S1(p)-1.27,.34),_[1]-=X,_[2]-=C*(.001+.005*H+.21*X)*Kn(0,st(p)),q.push(_),z.push(52e-6+(S===0?.0036:.00115)*Y**.82*(.65+H*.38))}f((c+5*S)%17?v:s,q,z)}}for(const c of[-1,1])for(let p=0;p<12;p++){const h=c*(1.003+.024*p+.009*ze(p*23)),w=.5+.5*st(p*491.33+e),k=[r(h-.055*c,.19,2.8),r(h,.084,2.9),r(h+.028*c,.036,3.49),r(h+.041*c,.02,3)];k[2][1]-=.007*w,k[3][1]-=.006+.011*w,k[3][2]+=.0027*ze(p*19+e),f(p%7?v:s,k,[.001,.00135,64e-5,64e-6])}}function Si(e,n){const t=n?[[.01,77,.5],[.75,85,.84],[1,81,.92],[.84,68,.78]]:[[.02,76,.49],[.23,76,.48],[.34,78,.61],[.47,82,.86],[.59,83.6,.95],[.69,81,.68],[.76,81,.75],[.83,85,.97],[.91,86,.99],[.99,84,.95],[1.02,80,.89],[.96,76,.78],[.77,67,.62]];return{rim:t,shape:(v,b,f,i)=>{const[o,m]=t[i],l=f*o,g=b*e*o,u=pe(l+.76,.36),s=pe(g+.53,.17)*pe(l+.046,.26),y=pe(g+.41,.19)*pe(l-.39,.27),x=pe(g+.74,.21)*pe(l-.05,.32),r=pe(g-.21+.33*l,.16)*pe(l-.22,.51),a=pe(l-.38-g*.27,.12)*pe(g+.09,.36),c=pe(g+.23,.34)*pe(l+.13,.25);v[0]=e*.001*(m+2.3*g+1.57*l+5*s+7.5*u*(1-o)+4.2*r+3.1*a-3.2*c-3*y-6*x-1.8*pe(l-.57,.36)),v[1]=.089+.0276*l-.0026*g,v[2]=7e-4+.0156*g*(1+.22*l-.18*u)+.0061*l+.0042*x+.0031*y-.0013*u}}}function n3(e,n,t,d){const{rim:v,shape:b}=Si(e,d);t(n,v.map(([,,f])=>[0,1,1,0,0,f]),2,26,b)}function o3({id:e,who:n,hair:t,strand:d,far:v,form:b,ribbon:f}){const i=e===0?.206:e===4?.256:e===2?.312:.13,o=e===4?-.063:.03,m=n*2.19,l=(u,s,y=1)=>{const x=ze(u*p0),r=u**3,a=(1-u)**6,c=s+.3*ze(u*4+m)+.57*u+.117*ze(8*u+m),p=.043*(.76+.36*x-.63*r)*y;return[o*u+.008*x*ze(6*u+m)+p*ze(c),.147-(.147+i)*u+.008*r*st(3*s+m),.145-.04*a+.025*x+.016*r+.71*p*st(c)]},g=v?8:16;if(b(t,Array.from({length:g+1},(u,s)=>[s,.04,.04]),3,v?9:18,(u,s,y,x)=>u.splice(0,3,...l(1-x/g,Math.atan2(s,y),.98+.07*ze(s*12+y*5+x*.4)))),!v){for(let u=0;u<32;u++){const s=2*p0*u/32,y=u*25.77+m,x=[],r=[];for(let a=0;a<=13;a++){const c=a/13,p=c*(1-.135*(1+ze(y))*.5),h=c**5,w=l(p,s+.16*ze(8*p+y),.96+.124*st(y));w[0]+=h*.012*st(y),w[1]-=h*(.019+.022*st(y+.4)),w[2]+=h*.014*ze(y),x.push(w),r.push(15e-5+(.0018+.0018*(1+ze(y)))*ze(p0*c)**.54)}f(u%8?t:d,x,r)}for(const u of[-1,1]){const s=u*ze(n*1.8+.7)>0;for(let y=0;y<12;y++){const x=y*51.251+m+u,r=.5+.5*st(x),a=Math.floor(y/4)-1,c=y%4-1.5,p=[],h=[];for(let w=0;w<=10;w++){const k=w/10,M=ze(k*p0),S=.052+.022*(1-(1-k)**5)+.004*M+.0027*r+.006*ze(6*k+x)*k*k-.011*k**4,F=-.064+.046*k+.008*ze(6*k+a*.45)*M+.0055*a+.009*k**3+.0016*c+.0012*ze(5*k+x)+.005*(r-.5)*k*k;p.push([u*S,.172-(s?.099:.143)*k-.021*r*k*k-(.021+.016*a)*k**3,F]),h.push(75e-6+(65e-5+.0012*r)*M**.78)}f(y%7?t:d,p,h)}}}}const a3=`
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
`,s3=`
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
`,{PI:zn,sin:ln,cos:A0,min:K1,max:n1,abs:Q1}=Math,K0=17.11,J1=10.79,_n=(...e)=>new fe(...e);function i3(e,n){const t=[],d=[],v=[],b=[],f=[];let i=0;function o(I,N,_=4){const X=new it("#"+I),J=t.length/3;t.push(...N.attributes.position.array),d.push(...N.attributes.normal.array);for(let j=0;j<N.attributes.position.count;j++)b.push(i,_),v.push(X.r,X.g,X.b);if(N.index)for(let j of N.index.array)f.push(J+j);else for(let j=0;j<N.attributes.position.count;j++)f.push(J+j);N.dispose()}const m="12191d",l="3e4c52",g="a83924",u="cf9d45",s="bcc2ae",y="93ffec",x=(I,N,_,X,J,j,B,Z=4,E=0)=>o(I,new wt(J,j,B).rotateY(E).translate(N,_,X),Z),r=(I,N,_,X,J,j,B=4)=>o(I,new tt(J,J,j,18).translate(N,_,X),B),a=(I,N,_,X,J=5)=>{const j=_n(..._).sub(_n(...N)),B=_n(...N).lerp(_n(..._),.5);o(I,new tt(X,X,j.length(),7).applyQuaternion(new Wt().setFromUnitVectors(_n(0,1,0),j.normalize())).translate(...B.toArray()),J)},c=(I,N,_,X,J,j,B)=>o(I,new so(X,J,j,2,B).translate(0,N,_));c(m,.145,0,.37,.177,.492,.048),c(u,.247,.007,.415,.196,.497,.059),c(l,.323,.104,.382,.143,.258,.038),x(m,0,.201,-.242,.303,.103,.021);for(let I of[-1,1]){x(y,I*.101,.216,-.257,.073,.016,.009,6),a(m,[I*.145,.182,-.149],[I*.179,.102,-.259],.018),r(s,I*.179,.099,-.259,.03,.064,5);for(let N=-2;N<=2;N++)x(l,I*.208,.266,.072+N*.035,.004,.059,.017);x(g,I*.116,.264,.255,.068,.024,.009,6);for(let N of[-1,1])x(s,I*.171,.277,N*.186,.017,.013,.021,5)}x(m,0,.053,-.209,.194,.067,.094);for(let I=-3;I<=3;I++)x(s,I*.023,.059,-.259,.006,.044,.009,5);r(m,0,.37,-.098,.075,.059),r(g,0,.398,-.098,.078,.02),r(l,0,.418,-.098,.063,.029,5),x(s,0,.395,.109,.272,.013,.14,5);for(let I=-3;I<=3;I++)x(m,I*.034,.403,.109,.017,.007,.108,4,-.4);i=1,x("ffae23",0,0,-.078,.035,.013,.01,6);for(let I of[-1,1]){i=I<0?2:3,r(l,0,.08,0,.086,.029),r(u,0,.096,0,.071,.013);for(let N=0;N<30;N++){const _=N*zn/15;a(N%7===0?"d49d59":"243434",[.065*ln(_),.072,.065*A0(_)],[.136*ln(_+.21*I),.014,.136*A0(_+.21*I)],.011,4),N%5===0&&x(s,.041*ln(_),.105,.041*A0(_),.012,.009,.022,5,_)}i=I<0?4:5;for(let N of[-1,1]){const _=.188*N;o(m,new tt(.072,.072,.066,20).rotateZ(zn/2).translate(_,0,0)),o(l,new tt(.044,.044,.075,14).rotateZ(zn/2).translate(_,0,0),5);for(let X=0;X<5;X++){const J=X*zn*.4;x(u,.228*N,.028*A0(J),.028*ln(J),.009,.008,.008)}}}i=6,x("ffb122",0,0,0,.104,.014,.008,6);const p=[];for(let I=0;I<8;I++){i=I+7;const N=["dcc485","537246","ae5942","deb994"][I%4];for(let _ of[-1,1])o(N,new wt(.041,.003,.081).rotateZ(-_*.283).translate(.019*_,0,0));I%2===0&&x(l,0,.009,-.01,.034,.003,.012),p.push({x:K0+.217*ln(I*2.43),z:9.07-I*2.384+.412*A0(I*7.32),done:!1})}const h=new qt;for(let[I,N,_]of[["position",t,3],["normal",d,3],["reflectance",v,3],["jointKind",b,2]])h.setAttribute(I,new rt(N,_));h.setIndex(f),h.boundingSphere=new v0(_n(),24);const w=Array.from({length:15},()=>new Ge),k=new At({vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,glslVersion:n.glslVersion,uniforms:{...n.uniforms,rig:{value:w},firstPerson:{value:0},fit:{value:_n(1,1,1)},outfit:{value:_n(1,1,1)},expression:{value:new fn},affect:{value:new fn}}}),M=new Ce(h,k);M.name="Chổi 07 · Alley recycler",e.add(M);const S=new Ce(new h0(.921,1.067).rotateX(-zn/2),new At({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.003,.006,.01,.68*exp(-dot(st,st)*18.));}"}));S.position.y=.008,M.add(S);let F=7.21,H=1,q=zn,z=.61,R=null,U=0,Y=0,C=0;return M.userData.collected=0,(I,N)=>{const _=K1(.1,n1(0,R===null?0:N-R));R=N;const X=I==null?void 0:I.p;M.visible=!X||Math.hypot(X.x-K0,X.z-F)<36;const J=X&&X.y<1&&Q1(X.x-K0)<(I.bike?1.28:.88)&&Q1(X.z-F)<(I.bike?3.1:1.56),j=J&&(X.z-F)*H>-.25;if(U>0){U=n1(0,U-_);const B=U*U*(3-2*U);q=zn*(H===1?1-B:B)}else C=j?C+_:0,z+=(j?0:.662-z)*(1-Math.exp(-_*3.6)),j&&(z*=Math.exp(-_*11)),F+=H*z*_,Y+=z*_/.072,(Q1(F)>=J1&&F*H>0||C>.78)&&(F=n1(-J1,K1(J1,F)),U=1,H*=-1,z=C=0);M.position.set(K0,0,F),M.rotation.y=q,w[1].makeRotationY(N*5.12).setPosition(0,.398,-.098);for(let B of[-1,1])w[B<0?2:3].makeRotationY(B*13.74*N).setPosition(B*.179,0,-.259),w[B<0?4:5].makeRotationX(-Y).setPosition(0,.077,.13*B);w[6].makeScale(J&&ln(N*15)>0?1:.001,1,1).setPosition(0,.29,-.245);for(let B=0;B<p.length;B++){const Z=p[B],E=(Z.z-F)*H;Z.done&&E>8.3&&(!X||Math.hypot(X.x-K0,X.z-Z.z)>6)&&(Z.done=!1),!Z.done&&E<.182&&E>=.099&&!U&&(Z.done=!0,M.userData.collected++);const O=Z.done?1:U||E<0?0:K1(1,n1(0,(.612-E)/.43)),W=(Z.x-K0)*(1-O)+.048*ln(8*O)*O*(1-O),P=Z.z-F+.033*ln(O*zn)*H,T=1-O*O;w[B+7].makeRotationFromEuler(new _t(.417*ln(O*zn),B*6.9-q+O*3.12,.7*ln(O*zn),"YXZ")).scale(_n(T,T,T)).setPosition(W*A0(q)-P*ln(q),.016+.049*O,W*ln(q)+P*A0(q))}}}const{sin:tn,cos:oo}=Math,To=(...e)=>new fe(...e),r3=To(0,1,0),c3={check:[21,22,25,32,44,49,51,55,56,57,80,81,82,84,88,89,90],scan:[58,59,91],cargo:[29,95,98,101],credit:[53,74,75,76,77,79,86],radio:[30],probe:[42,48,50,54,78,83,85,94,96,97],drink:[37,38,47,92,99,104,105],kettle:[34,45,46],letters:[43,52,87],paper:[102,103],date:[35,36],mix:[5],keys:[41],array:[2],sing:[93],bass:[100]},Tn=new Map(Object.entries(c3).flatMap(([e,n])=>n.map(t=>[t,e])));function l3(e,{set:n,box:t,ell:d,line:v,chain:b,form:f}){const i=Tn.get(e),o="a0adb3",m="1d2933",l="e4a045",g="6dddc4";if(i==="cargo"){n(11),t("ad7d53",.17,-.056,-.054,.296,.183,.218,1),t("866246",.17,.036,-.054,.292,.004,.029,4),t("e7d9b3",.17,.04,-.054,.123,.005,.109,1);for(let u of[.074,.266])t(m,u,-.056,-.054,.019,.192,.222,4),t(l,u,.046,-.087,.027,.009,.031,5);for(let u=0;u<14;u++)t("292d3d",.13+.006*u,.044,-.067,.001+.002*(u%2),.002,.032,4);t("9e332e",.191,.044,-.025,.055,.002,.016,4)}if(i==="scan"||i==="radio"){n(14),t(m,-.026,-.061,0,.058,.163,.061,4),t("596069",-.026,-.06,-.03,.064,.109,.009,5);for(let u=0;u<6;u++)t("1a2832",-.026,-.093+.013*u,-.037,.052,.006,.008,4);if(t(o,-.026,.022,0,.066,.017,.074,5),i==="scan"){t("ad2828",-.026,.019,-.06,.075,.069,.133,4),t(m,-.026,.019,-.128,.066,.055,.011,4),t("ff452e",-.026,.019,-.135,.047,.008,.003,6),n(11),t("dfdbbb",.067,-.068,-.028,.106,.009,.076,4),t("a22728",.059,-.061,-.051,.088,.007,.014,4);for(let u=0;u<9;u++)t("1f2126",.033+.006*u,-.061,-.017,.003,.007,.02,4)}else v(m,[-.035,.03,-.013],[-.036,.182,-.011],.007,4),t(g,-.026,.003,-.034,.026,.011,.005,6)}if(i==="kettle"){n(14);const u=-.045;if(e===34){f(o,[[-.178,.037,.037,0,u],[-.018,.046,.046,0,u],[.019,.03,.03,0,u],[.046,.023,.023,0,u]],5,14),f("64402c",[[-.099,.042,.042,0,u],[-.072,.045,.045,0,u]],4,14),f(m,[[.018,.032,.032,0,u],[.022,.032,.032,0,u],[.024,.029,.029,0,u]],4,18),f("bc9154",[[.041,.025,.025,0,u],[.047,.024,.024,0,u],[.048,.019,.019,0,u]],5,18);for(const s of[-.102,-.072,-.021]){const y=s<-.09?.043:.0465;f("c69851",[[s,y,y,0,u],[s+.003,y,y,0,u]],5,16,null,!1)}}else v("744b2e",[0,-.076,.052],[0,-.077,-.056],.015,4),v("beb9ac",[0,-.077,-.056],[0,-.137,-.207],.008,5),d("9f9c8e",0,-.138,-.239,.058,.011,.047,5),d(e===45?"c2934d":"ab5621",0,-.13,-.239,.051,.013,.041,4)}if(i==="letters"){n(11);const u=e===87?"eee2bf":e===43?"4674be":"a85949";for(let s=0;s<4;s++)t(u,.107,-.076+s*.0085,-.031,.222,.008,.172,1,0,s*.008);if(t(e===87?"a64326":"f3cb8c",.051,-.045,-.088,.115,.002,.022,1),e===87)for(let s=0;s<6;s++)t("413323",.089,-.044,-.063+s*.016,.14+.038*tn(s),.002,.005,4);if(e!==87)for(let s=-2;s<3;s++)t("e7b25a",.071,-.044,-.025+s*.018,.164,.002,.003,1)}if(i==="paper"){n(14);const u=e===103?"eab34a":"d3e0d5";for(let s of[-1,1])t(u,-.049,-.026,s*.031,.186,.072,.006,1,-.51*s),t(u,-.049+s*.031,.023,0,.087,.072,.004,1,0,0,-s*.79);if(t("a94736",-.049,-.035,0,.163,.013,.059,1),e===103){n(1),t("1c5357",0,.212,.176,.287,.312,.122,4),t("da9854",0,.163,.24,.238,.134,.046,4),t("ffe8ad",0,.169,.265,.081,.028,.005,1);for(let s of[-1,1])b("213e43",[[s*.104,.175,.154],[s*.116,.434,.085],[s*.12,.457,-.055],[s*.116,.307,-.125],[s*.139,.136,-.066],[s*.106,.114,.156]],.018,1)}}if(i==="sing"){n(14),v(m,[.036,-.132,-.04],[-.047,.016,.064],.018,4),d("433e42",-.055,.027,.071,.034,.032,.034,5,16,10);const u=new fe(-.083,.148,.104).normalize(),s=new fe(u.y,-u.x,0).normalize(),y=new fe().crossVectors(u,s),x=(r,a,c)=>new fe(-.055,.027,.071).addScaledVector(u,c).addScaledVector(s,r).addScaledVector(y,a).toArray();for(let r=-4;r<=4;r++){const a=r*.0065,c=Math.sqrt(.034**2-a*a),p=[];for(let h=0;h<=16;h++)p.push(x(c*oo(h*Math.PI/8),c*tn(h*Math.PI/8),a));b(r===0?"c18355":o,p,r===0?.0024:68e-5,5)}for(let r=0;r<12;r++){const a=r*Math.PI/6,c=[];for(let p=0;p<=10;p++){const h=p*.314159,w=.034*tn(h);c.push(x(w*oo(a),w*tn(a),.033*oo(h)))}b(o,c,53e-5,5)}v("c6884e",x(0,0,-.05),x(0,0,-.044),.019,5),v("675e50",x(0,0,-.204),x(0,0,-.199),.019,5)}if(i==="bass"){n(1);const u="874330";d(u,.079,.078,-.205,.162,.153,.042,4),d(u,-.01,.087,-.205,.163,.117,.044,4),v("c98252",[.045,.082,-.205],[-.558,.294,-.21],.037,4,8);for(const s of[.024,.073])t("221f20",s,.092-.35*s,-.247,.021,.064,.007,4,0,0,-.34);t("936743",.14,.047,-.247,.031,.06,.008,5,0,0,-.34);for(let s=-2;s<=1;s++)v("d9c694",[.142,.053+s*.009,-.251],[-.559,.303+s*.009,-.251],.0013,5);for(let s=0;s<10;s++)t("b69066",-.149-s*.036,.154+s*.0125,-.247,.004,.064,.006,5,0,0,-.34);b("453539",[[.157,.073,-.168],[.137,.393,.071],[-.087,.461,.054],[-.15,.402,-.065],[-.112,.116,-.208]],.019,4)}}const Ns=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function f3(e,n,t=0){const d=(e*n+t)%1;return Ns((d-.07)*5)*(1-Ns((d-.48)*4.2))}function p3(e,n,t,d,v,b=Tn.get(e)){if(!b)return null;const f=n*(.946+.008*(e%13))+e*4.872,i=1-t;if(b==="drink"||b==="date")return ul(e,n,f,b,i,d,v);const o=i*f3(f,.153),m=i*(.5+.5*tn(f*3.67)),l=i*(.5+.5*oo(f*1.91)),g=b==="sing"||b==="bass",u=e>=102,s=b==="keys"||b==="kettle"||b==="mix"||b==="array",y=(n*.19+e%2*.5)%1,x=u&&y>.11&&y<.45;return{job:b,c:f,lift:o,beat:m,move:l,chat:x,active:i,lean:u?.015+.084*o:s?.262+.079*l:g?.028:.105+.093*m,pitch:b==="scan"?-.47*o:g?-.03:u?-.31+.28*o:s?-.49+.16*l:-.507+.32*o,yaw:b==="scan"?.61*oo(f*.67)*(1-o):u?.087*oo(f):.157*tn(f*.87),turn:tn(f*1.94)*(s||g?.137:.063),smile:u?.47:.03}}function u3(e,n,t,d,v,b,f,i,o){const{id:m,mesh:l}=e,g=t?1:-1,{job:u,c:s,lift:y,beat:x,move:r,active:a}=d,c=l.scale.y,p=(F,H,q)=>i.set(F/l.scale.x,H/c,q/l.scale.z),h=(F,H,q)=>i.set(F,H,q).sub(l.position).applyAxisAngle(r3,-l.rotation.y).divide(l.scale);let w=0;if(xl(e,t,d,v,i)){const{upper:F,fore:H}=e.shape,q=u==="bass"&&!t?To(-.94,-1,.21):To(g*.86,-1,.38);return f.copy(Dt(b,i,q,F,H)),0}if(u==="radio")return o;if(u==="sing")i.set(-.272,1.177+.38*x,-.286),w=1.242+1.51*x;else if(u==="kettle")i.set(-.177,1.101+.052*r,-.247),w=1.165+.097*tn(s*2.1);else if(u==="mix"){h(26.744+.055*tn(s*2.11+t),1.181+.021*x,t?-.256+.07*r:.239+.082*x);const F=t?y:0;i.lerp(v.clone().add(To(.126,.011,-.04)),F),w=1.347+1.51*F}else if(u==="keys"){const F=Math.pow(.5+.5*tn(s*22+t*3.4),2)*a;h(29.707+.053*r,1.136-.022*F,-11.75+g*.093+.079*tn(s*3.07+t)),w=1.29}else if(u==="drink"||u==="date")if(u==="date"&&t===(m===35?0:1)){const F=m===35?-1:1;h(22.105+F*.069,.979+.044*tn(n*1.28)+.014*F,1.912+.024*tn(n*.94)),w=.951}else if(m>=104)p(-.208,.692,-.348-.057*r),w=.889;else return o;else return o;const{upper:k,fore:M}=e.shape,S=i.clone().sub(b);return S.length()>k+M&&i.copy(b).add(S.setLength(k+M)),f.copy(Dt(b,i,To(g*.743,-1,.41),k,M)),w}const{sin:Je,cos:Pn,exp:d3,pow:o1,abs:f0,max:u0,min:B0,sqrt:Ds}=Math,Me=(e,n)=>d3(-(e*e)/(n*n)),j0=[[-3,1,-46,-38],[0,22,-66,-15],[5,33,-74,-1],[14,47,-79,20],[27,57,-78,38],[44,64,-80,61],[66,69,-79,85],[84,73,-81,99],[105,74,-79,104],[122,74,-85,104],[148,76,-84,98],[165,73,-80,90],[181,66,-73,76],[198,46,-55,58],[210,23,-30,40],[215,1,4,7]];function a1(e){let n=0;for(;n<j0.length-2&&e>j0[n+1][0];)n++;const t=j0[n],d=j0[n+1],v=(e-t[0])/(d[0]-t[0]);return[1,2,3].map(b=>{const f=j0[u0(0,n-1)],i=j0[B0(n+2,j0.length-1)],o=(d[b]-f[b])/(d[0]-f[0]),m=(i[b]-t[b])/(i[0]-t[0]);return(1-v)*(1-v)*((1+2*v)*t[b]+v*(d[0]-t[0])*o)+v*v*((3-2*v)*d[b]+(v-1)*(d[0]-t[0])*m)})}function s1(e,n){const t=f0(e),d=Me(t-31,18),v=t-30.6,b=u0(0,1-(v/16)**2),f=n-109.6-.075*v;return 8.4*d*Me(n-109,13)-5.3*d*Me(n-108,6)-3.3*d*Me(n-126,8)-1.95*Me(v,10)*Me(f,6.5)-1.13*b*Me(f-5.6*b,2.5)-.93*b*Me(f+6.8*b,2.8)+1.01*b*Me(f-8.4*b-1.7,2.1)+.87*Me(t-20+.33*(n-52),4.25)*Me(n-52,12)-5.55*Me(t-39,24)*Me(n-86,21)-1.85*Me(t-33,21)*Me(n-65,24)+Mi(t,n,.973,.99)+1.15*Me(t,3.4)*Me(n-55,6)-5.1*Me(t,23)*Me(n-46,16)-3.7*Me(t-5,14)*Me(n-45,4)-4.6*Me(t,17)*Me(n-35,5)+1.55*Me(t,16)*Me(n-40,1.7)+2.2*Me(t,16)*Me(n-26,5)-2.8*Me(t,21)*Me(n-15,10)+2.4*Me(t-24,6)*Me(n-40,6)}function h3(e){const{position:n}=e.attributes,t=[];for(let d=0;d<n.count;d++){const v=f0(n.getX(d)),b=n.getY(d),f=n.getZ(d),i=B0(1,u0(0,(-f-30)/26)),o=Me(b-39.8,8.9)*Me(v,19)*i,m=Me(b-83,17)*Me(v-43,20)*i,l=Me(b-116-.11*(v-31),4.7)*Me(v-34,14)*i,g=178-72*(v/76)**2,u=.51*Me(b-g,11)*B0(1,u0(0,(-f-12)/27)),s=1-.22*l-.16*Me(b-2,8)-u;t.push(s,s*(1-.355*o-.096*m),s*(1-.133*o-.047*m))}return e.setAttribute("color",new rt(t,3))}function T0(e,n,t,d,v,b){const f=new Jn(t.map(l=>new fe(...l))),i=f.getSpacedPoints(b),{normals:o,binormals:m}=f.computeFrenetFrames(b,!1);e.put(n,Lt(v,b,(l,g)=>{const u=Math.round(b*g),s=l*mn,y=d*(.025+.975*Je(g*N0)**.63);return i[u].clone().addScaledVector(o[u],y*Pn(s)).addScaledVector(m[u],.6*y*Je(s)).toArray()}))}function m3(e){const{put:n,set:t,cable:d,sphere:v,box:b,loft:f,r:i,high:o}=e;t("face",1),f("neck",[[350,75,73,4],[412,87,67,3],[437,79,60,6],[453,68,55,8],[472,57,53,10],[491,51,48,12],[514,49,48,13],[536,51,51,15],[556,53,55,15],[588,51,53,11]],0,o?46:24,(u,s,y)=>{const x=Me(f0(Je(y))-.46-.005*(s-469),.15)*Me(s-493,46);u[2]-=Pn(y)*4.5*x}),t("face",2),n("face",h3(Lt(o?192:112,o?142:96,(u,s)=>{const y=(u-.5)*mn,x=y-.36*Je(y)-.05*Je(2*y),r=-3+s*218,[a,c,p]=a1(r),h=Pn(x),w=-Je(x)*(a-3.3*Me(r-32,25)-1.6*Me(r-126,20)+1.36*Me(r-67,15)-.94*Me(r-22,20)+.72*Je(x)*Me(r-53,29)),k=h>0?c*o1(h,.76)+s1(w,r)*h:p*-h,M=u0(0,B0(1,(.43-h)*2.4)),S=M*M*(3-2*M),F=.5-w/209,H=.961-r/209,q=(2.25-.04*w)*Me(f0(w)-23,10)*Me(r-40,11)*u0(0,h);return[w,r+q-3.4*Me(k+32,27)*Me(r+3,12),k,F*(1-S)+(.5-Math.sign(w)*.239)*S,1-u0(.04,B0(.953,H*(1-S)+.662*S))]})));for(const u of[-1,1]){const{rim:s,shape:y}=Si(u,!1),x=[],r=Lt(o?40:24,s.length-1,(a,c)=>{const p=-mn*a,h=Math.round(c*(s.length-1)),w=[];y(w,Je(p),Pn(p),h);const k=s[h][2];return x.push(k*.69,k*.59,k*.52),[w[0]*994,89+(w[1]*1e3-89)*.936,w[2]*1e3-2]});if(n("skin",r.setAttribute("color",new rt(x,3))),v("copper",[u*83,70,-7.5],[2.58,2.58,2.58]),o){const a=u*30.6+1.73,c=111.5,[p,h]=a1(c),w=Ds(1-(a/p)**2),k=h*o1(w,.76)+s1(a,c)*w;v("glint",[a,c,k-.16],[.73,.55,.44],void 0,9),v("glint",[a-1.53,c+.42,k-.15-.5*u],[.29,.31,.29],void 0,7)}if(o)for(let a=0;a<28;a++){const c=a/27,p=u*(18+28*c),h=106.8+7.15*Je(N0*c)**.72+2.2*c,[w,k]=a1(h),M=Ds(1-(p/w)**2),S=k*o1(M,.76)+s1(p,h)*M;T0(e,"hair",[[p,h,S+.25],[p+u*c,h+.7,S-1.5],[p+u*c*2.2,h+2*i()+1.1,S-2.9]],.2,3,4)}}t("hair",2);function m(u,s,y=0){const x=Pn(u),r=Je(s*N0/2),a=90+88*u0(0,x)+51*B0(0,x)-14*Me(f0(u)-1.29,.24)-5*Me(u-.03,.15)+2.4*Je(7*u)+1.4*Pn(13*u)+.7*Je(31*u),c=a+(215-a)*r,[p,h,w]=a1(c),k=(.8+5*B0(1,r*7)+y)*Pn(s*N0/2),M=-(p+k)*Je(u),S=(x>0?h*o1(x,.76)+s1(M,c)*x:w*-x)-k*x;return[M,c+(9+y)*r,S+r*r*6]}n("hair",Lt(o?108:72,24,(u,s)=>m((u-.5)*mn,s))),v("hair",[0,139,75],[64,70,49]),v("hair",[-4,175,114],[54,51,51],[.24,.06,-.28],32),v("web",[0,167,102],[54,21,40],[.7,0,0]);const l=o?272:107;for(let u=0;u<l;u++){const s=((u+.83*i())/l-.5)*mn,y=i()*9,x=i(),r=[];for(let a=0;a<=9;a++){const c=a/9,p=Je(c*N0),h=(.29+.13*Je(4*s)+.08*Je(s*12))*p*Me(s,1.32),w=m(s+h+.038*Je(5*c+14*s)*p,c*.89,p*(.8+x*5.1));w[2]+=c**3*(84+y),w[1]+=p*y-c**5*14,a||(w[1]-=i()*5),r.push(w)}T0(e,u%5?"hair":u%10?"silk":"strand",r,.64+i()*(o?1.64:2.34),o?5:4,o?22:12)}for(let u=0;u<(o?86:31);u++){const s=[],y=i()*mn,x=i()*mn,r=u%7===0;for(let a=0;a<=12;a++){const c=a*.49+x,p=y+a*.095,h=49+i()*6+(r?8:0);s.push([-4+Pn(c)*h,175+Je(c)*h*Pn(p),114+Je(c)*h*Je(p)])}T0(e,u%5?"hair":"silk",s,r?.51:1+2.5*i(),4,o?24:14)}for(const u of[-1,1]){for(let y=0;y<(o?46:20);y++){const x=i(),r=16*i(),a=9*i(),c=u*(69+x*4);T0(e,y%6?"hair":"silk",[[u*(44+x*6),181,-64+x*15],[u*(63+x*5),160,-53+x*20],[c,132,-39+x*19],[u*(75+x*3),104+r,-16+x*16],[u*(72+x*3),94+r,-10+x*32],[c,73+a,3+r]],.54+i()*1.25,4,o?16:9)}const s=[[[22,183,-78],[31,171,-88],[46,151,-82],[58,122,-72],[62,93,-65],[55,63,-68],[51,27,-62],[61,7,-55]],[[43,175,-67],[59,160,-70],[68,129,-60],[73,96,-46],[70,71,-43],[60,39,-58],[63,21,-52]],[[50,171,-65],[67,156,-49],[74,126,-35],[78,97,-25],[72,68,-22],[71,43,-30],[76,28,-38]],[[7,185,-77],[15,171,-91],[24,160,-91],[29,149,-89],[33,142,-84]]];for(let y=0;y<s.length;y++)for(let x=0;x<(y===3?u===1?0:3:o?10:5);x++){const r=(i()-.5)*5,a=(i()-.5)*47,c=3*i(),p=i()*mn,h=s[y].map(([w,k,M],S)=>{const F=S/(s[y].length-1),H=Je(7*F+p);return[u*(w+r+H*2.4+(u===1?10*Je(N0*F):0)),k+F*F*(a+(u===1&&y===0?34:0)),M-c+H*1.3]});T0(e,x%4?"hair":"strand",h,(.21+.61*i())*(y===3?.65:o?1:1.48),4,o?23:13)}}for(let u=0;u<26;u++){const s=(i()-.5)*120;T0(e,"hair",[[s*.7,153,92],[s,107,105-f0(s)*.31],[s,61,78-f0(s)*.21],[s*1.1,1+40*i(),64-f0(s)*.31]],.32+i()*1.5,4,10)}for(let u=0;u<(o?92:48);u++){const s=(u/(o?91:47)-.5)*2.44,y=u*541.49,x=.5+.5*Je(y),r=3+7*x,a=[];for(let c=0;c<6;c++){const p=c/5,h=(1-p)**3,w=m(s-(.066*Je(y)+.035)*h+.154*p+.014*Pn(5*p+y),.012+p*.201,1.27);w[1]-=r*h,w[2]-=(1.8+1.3*x)*h,a.push(w)}T0(e,u%5?"hair":"silk",a,.44+x*.43,3,o?11:7)}t("link",2);const g=-1;b("rubber",[g*75,67,11],[18,43,29],4,[.22,0,0]),b("alloy",[g*84,67,11],[4,39,24],1.8,[.22,0,0]),b("glass",[g*87,67,11],[4,36,22],1.8,[.22,0,0]),b("lamp",[g*89.2,67,9],[1,21,3],.4,[.22,0,0]);for(const u of[54,80])for(const s of[-5,5])v("copper",[g*89,u,11+s+(u-67)*.22],[1.15,1.35,1.35]);for(let u=0;u<5;u++)b("body",[g*89.5,61+2.5*u,15+u*.48],[1.3,1,5],.35);for(let u=0;u<2;u++){const s=g*(78+6*u);d(u?"body":"rubber",[[s,51,9],[s,33,11+u*5],[s*.9,-5,32+u*5],[s*.69,-58,29]],1.59,7),d("copper",[[s,45,9],[s,51,9]],2.26,8)}}const{sin:nn,cos:en,abs:v1}=Math,xt=(e,n)=>Math.exp(-(e*e)/(n*n));function Bs(e,n){return(t,d,v)=>{const b=-nn(v)*e,f=en(v),i=-d,o=n?xt(i-125,61):xt(i-242,96),m=n?xt(i-295,52):xt(i-90,56)+.9*xt(i-360,49),l=.12*i+b*2.7+f*nn(i*.016),g=m*(3.7*nn(l)+1.8*nn(1.63*l+2.6));t[0]+=e*(b*g+o*(n?3*b-2:4*b+3)),t[1]+=m*(b*5+nn(v*3+i*.033)*3),t[2]+=(n?9:-7)*o-f*g,n||(t[0]*=1-.117*xt(i-419,134),t[2]+=xt(i-80,67)*(6+Math.max(0,-f)*13)+f*xt(i-419,125)*5)}}function v3(e,n,t){const d=en(t),v=-n,b=xt(v-214,56)*(3.4*nn(.142*v+2.9*nn(t))+1.5*en(7*t-.046*v));e[0]-=nn(t)*b,e[2]-=d*b+5*xt(v-172,62)}function g3(e){const{box:n,sphere:t,cable:d,set:v,loft:b,put:f,high:i}=e;v("shell",1);const o=[[20,144,103,7],[23,163,116,6],[45,154,111,6],[57,151,108,5],[68,146,104,4],[87,139,101,3],[108,133,96,2],[128,129,94,1],[140,132,97],[152,129,94],[167,133,99],[192,137,103],[216,146,111,-3],[242,153,119,-8],[269,159,126,-13],[293,160,125,-12],[316,158,118,-8],[343,154,110,-3],[365,159,101,2],[387,170,95,4],[409,165,89,5],[426,145,82,6],[446,107,74],[460,76,60]],m=(s,y,x)=>{const r=xt(y-115,65)*nn(4*x+y*.064);s[1]+=r*7,s[2]-=en(x)*r*3.5,en(x)>0&&(s[2]-=xt(y-278,59)*xt(v1(s[0])-72,53)*13),s[2]-=xt(y-129,68)*Math.max(0,-en(x))*8};b("coat",o,2.25,i?48:28,m),b("web",[[401,93,84,6],[438,85,82,7],[448,69,66,7],[454,64,63,8],[458,70,65,9],[465,68,67,8],[471,61,62,10],[487,60,61,11],[491,59,60,10],[492,44,47,12]],1.7);for(let s=0;s<5;s++){const y=Array.from({length:25},(x,r)=>{const a=mn*r/24;return[-63*nn(a),466+s*5+3*nn(3*a+.52*s),10-63*en(a)]});d(s===1?"rim":"rubber",y,1.65,5,48)}const l=(s,y,x=0)=>{const r=(s-.5)*mn;return[-(96+9*y+x)*nn(r),397+y*(107-39*en(r)-10*en(2*r))+nn(5*r)*3*y,9-(104+y*10+x)*en(r)]};f("coat",Lt(64,10,l));for(const s of[.04,.84,.93,1])d(s===.84?"rim":s===.93?"orange":"rubber",Array.from({length:33},(y,x)=>l(x/32,s,1)),s===1?3.5:s===.93?1.25:1.9);function g(s){const y=o.filter(([x])=>x>=45&&x<=387).map(([x,r,a,c=0])=>{const p=-Math.asin(s/r),h=[s,x,c-(a+2)*en(p)];return m(h,x,p),h});return s?y.push([s,397,-91]):y.push([0,400,-98],[0,424,-104],[0,455,-108]),y}const u=g(0);d("rubber",u,8),d("alloy",u.map(([s,y,x])=>[s,y,x-6]),2.5),n("alloy",[0,446,-113],[10,17,6],2),n("body",[0,425,-115],[12,32,3],1);for(const s of[-1,1]){v("shell",1);for(let r=0;r<2;r++)d(r?"rubber":"rim",g(s*(22+r*3)),1.55);if(i)for(let r=0;r<u.length-1;r++){const[a,c]=[1,2].map(p=>(u[r][p]+u[r+1][p])*.5);n("rim",[s*8,a,c-1.5],[1.3,6,2])}for(let r=0;r<3;r++)n("tape",[s*(51+r*7),320-r*2,-129+r*2],[4,14,2],0,[.44,s*-.24,-.38]);n("web",[s*73,113,-76],[74,86,20],8,[.09,-s*.45,-s*.15]),n("rubber",[s*75,144,-86],[76,19,7],3,[.14,-s*.45,-s*.15]),n("copper",[s*54,144,-101],[19,3,3],1,[0,-s*.45,-s*.15]),v("rig",1);const y=[[s*113,68,-53],[s*101,178,-74],[s*90,287,-132],[s*112,382,-81],[s*131,425,-42],[s*131,434,33],[s*116,355,94],[s*102,170,81],[s*119,76,63]];for(let r=-3;r<=3;r++)d(r===0?"rubber":"web",y.map(([a,c,p])=>[a+r*5.4,c,p]),5.2);for(const r of[-1,1])d("rim",y.map(([a,c,p])=>[a+r*18.8,c,p-3]),1.1);for(const[r,a,c]of[[297,-131,.23],[213,-96,-.4]]){const p=s*(r===297?91:99);n("body",[p,r,a],[47,43,16],4,[c,0,.1*s]),n("alloy",[p,r,a-7],[42,34,6],2,[c,0,.1*s]),n("rubber",[p,r,a-11],[32,23,5],1,[c,0,.1*s]),n("web",[p,r,a-15],[34,12,5],1,[c,0,.1*s])}for(let r=0;r<4;r++)n("tape",[s*115,384+6*r,-87+3*r],[26,2,1],0,[.5,0,-s*.27]);const x=s<0?9:12;v("shell",x),b("coat",[[-314,31,38],[-276,53,56],[-250,61,57],[-236,54,57],[-207,56,58],[-171,56,61],[-151,59,64],[-109,61,67],[-68,66,72],[-21,70,82],[15,65,71,0,-5*s],[43,44,52,0,-13*s],[55,22,30,0,-24*s],[58,0,0,0,-31*s]],2.5,i?36:22,v3),b("orange",[[-149,65,68],[-120,67,69],[-65,71,77],[-19,75,86],[12,70,76,0,-3*s],[31,60,64,0,-10*s],[42,49,57,0,-14*s],[52,37,43,0,-21*s],[59,20,25,0,-30*s],[62,2,6,0,-37*s]],2.2),d("web",[[s*99,437,-14],[s*126,442,-13],[s*152,435,-11],[s*180,421,-10]].map(([r,a,c])=>[r-s*165,a-387,c]),5);for(let r=0;r<3;r++)d("rim",[[s*53,-180-10*r,-17],[s*54,-193-10*r,3],[s*55,-196-12*r,26]],1.2,4);b("web",[[-188,63,68],[-145,67,72]],1.4),b("tape",[[-176,66,70],[-156,68,73]],1.4);for(const r of[-1,1])d("rubber",[[-s*4,54,r*16],[s*43,23,r*40],[s*59,-46,r*52],[s*56,-143,r*43]],2.1);n("rubber",[s*73,-68,0],[9,85,67],4),n("web",[s*77,-68,0],[6,77,59],2);for(let r=0;r<3;r++)n("tape",[s*81,-58+r*12,0],[1,7,33],0,[.31,0,0]);if(n("orange",[s*81,-87,0],[2,3,41]),v("shell",x+1),b("coat",[[-245,39,41],[-218,43,40],[-205,46,47],[-177,47,48],[-141,49,53],[-111,54,57],[-83,55,59],[-56,55,58],[-39,54,57],[-21,51,54],[4,49,52],[25,39,41],[34,27,29]],2.5),b("rubber",[[-247,43,44],[-212,49,48],[-201,50,51]],1.2),n("web",[s*52,-103,-3],[16,124,73],7,[.02,0,-s*.05]),s===-1){n("body",[-60,-113,-5],[16,80,51],6),n("glass",[-70,-113,-5],[6,71,44],2);for(let r=0;r<7;r++)n(r<3?"lamp":"rim",[-74,-136+r*7,-9+r],[1,2,10+2*r])}v("gloves",x+2),b("web",[[-35,31,41],[-13,35,42],[5,34,36],[22,31,34]],1),d("rim",[[s*20,-24,-26],[s*27,-35,-11],[s*28,-36,15],[s*19,-37,33]],1.6,5),t("rubber",[0,-47,0],[29,61,47],[.11]),n("web",[s*21,-56,-2],[19,61,68],8);for(let r=0;r<4;r++){const a=-31+r*20,c=[66,71,67,55][r];d("rubber",[[s*6,-72,a],[s*10,-98,a],[s*2,-96-c*.47,a-3],[-19*s,-79-c,a-6]],9.4,8),t("coat",[s*26,-80,a],[11,17,10])}d("web",[[0,-24,-25],[-s*20,-61,-48],[-s*27,-96,-44]],14,9)}v("rig",1),n("web",[0,264,-148],[180,27,13],5),n("body",[15,264,-158],[62,35,17],4);for(const s of[-6,4,32,37])n("alloy",[s,264,-166],[3,21,3]);n("orange",[17,264,-168],[13,21,4],1);for(let s=0;s<6;s++)n("rim",[54+s*5,264,-156],[1,20,2]);v("pack",1),n("web",[0,255,112],[241,317,93],25),n("rubber",[0,258,159],[213,300,63],19),n("body",[0,266,189],[181,264,32],13),n("coat",[0,268,205],[164,245,14],5);for(const s of[-1,1]){n("alloy",[s*94,258,196],[10,239,15],4),n("web",[s*120,232,132],[46,151,74],10);for(let y=0;y<4;y++)n("rubber",[s*124,197+21*y,164],[41,11,11],3);for(let y=0;y<5;y++)t("alloy",[s*75,162+50*y,213],[3,3,3],[],9)}for(let s=0;s<9;s++)n("rubber",[0,164+s*10,214],[128,7,8],2),n("rim",[0,166+s*10,218],[121,1.5,3]);n("orange",[0,313,214],[131,93,9],3);for(const s of[14,28,39])n("web",[s,284,219.5],[3,18,2]);for(const s of[276,292])n("web",[21,s,219.5],[14,3,2]);for(let s=0;s<12;s++)n("alloy",[-44+8*s,334,228],[1,3,2]);n("rubber",[0,322,222],[116,49,10],4);for(let s=0;s<12;s++)n(s<7?"lamp":"body",[-44+8*s,321,228],[5,14,4]);for(let s=0;s<3;s++)n("tape",[-44+16*s,284,220],[9,18,2],0,[0,0,-.42]);for(let s=0;s<2;s++){const y=s*31+20;d("alloy",[[y,399,164],[y,423,164]],11,10),d(s?"red":"rubber",[[y,424,164],[y+13,468,150],[121+s*8,419,81],[149,419-s*7,57],[149,415,-48],[140,372,-83]],5,8);for(let x=0;x<4;x++)d("body",[[y,424+x*4,164],[y,426+x*4,164]],7,7)}d("rubber",[[-69,398,152],[-69,526,154]],5,8),d("body",[[-69,514,154],[-69,565,154]],3,8),d("copper",[[-69,552,154],[-69,557,154]],4,9)}function b3(e){const{box:n,sphere:t,cable:d,set:v,loft:b,high:f}=e;v("pants",0),b("cloth",[[-103,53,55,11],[-95,99,78,13],[-85,149,105,13],[-73,174,119,14],[-56,183,126,14],[-37,184,128,13],[-12,181,127,11],[14,174,122,9],[37,165,117,7],[57,154,109,6],[70,140,99,5]],1.33,f?56:30,(i,o,m)=>{const l=Math.max(0,-en(m));i[2]+=l*xt(o+53,62)*(xt(v1(i[0])-84,56)*13-xt(i[0],18)*8),i[1]-=l*xt(o+83,39)*xt(v1(i[0])-86,52)*24}),b("web",[[12,176,124,8],[15,179,126,8],[48,163,118,6],[52,159,114,6]]),n("rubber",[0,32,-117],[63,36,12],4),n("alloy",[0,32,-125],[47,25,6],3),n("body",[0,32,-129],[34,14,4],2),n("orange",[0,32,-132],[21,4,3],1),d("web",[[0,-89,-88],[0,-66,-107],[0,-42,-115],[0,12,-117]],2.1,5);for(const i of[-1,1]){n("cloth",[i*75,33,-102],[13,49,8],2,[.12,-i*.4,0]),d("rim",[[i*53,12,-112],[i*109,-8,-93],[i*159,-32,-53]],1.45);const o=[[i*34,-10,138],[i*71,-8,138],[i*103,-12,127],[i*123,-19,114]];d("web",o,5.4),d("rim",o.map(([m,l,g])=>[m,l+4,g+3]),1.1)}for(const i of[-1,1]){const o=i===-1?3:6;v("pants",o),b("cloth",[[-471,46,52],[-445,60,65],[-422,61,67],[-401,64,71],[-372,68,74],[-347,66,73],[-307,71,78],[-244,73,84],[-182,79,94],[-138,86,101],[-112,90,108],[-81,91,114],[-54,90,114],[-27,84,102],[0,71,85],[27,51,64]],1.74,f?40:24,Bs(i,!1));for(const m of[-1,1])d("web",[[i*82,-103,29*m],[i*79,-206,29*m],[i*64,-305,29*m],[i*55,-367,21*m]],1.8,5);n("cloth",[i*98,-197,9],[25,126,106],10);for(let m=0;m<2;m++)n("web",[i*112,-174,37-53*m],[9,53,15],3),n("alloy",[i*117,-191,37-53*m],[5,12,12],2);n("web",[i*80,-181,9],[40,155,114],13,[.05,0,.03]),n("rubber",[i*101,-131,10],[12,50,113],5);for(const m of[-23,39])n("rim",[i*106,-149,m],[7,16,17],2);d("web",[[i*42,-36,-88],[i*60,-187,-64],[i*47,-345,-59]],2),v("pants",o+1),b("cloth",[[-414,44,43],[-332,47,55],[-306,51,59],[-283,53,61],[-256,51,61],[-209,54,62],[-164,61,68],[-105,64,69],[-68,62,66],[-37,57,63],[0,61,64],[26,52,46]],2.4,f?40:24,Bs(i,!0));for(const m of[-92,-232]){const l=m===-92?69:58;b("web",[[m-12,l,l+4,6],[m-9,l+2,l+6,6],[m+9,l+2,l+6,6],[m+12,l,l+4,6]]),n("body",[i*(l+2),m,14],[9,24,41],4),n("rim",[i*(l+7),m,7],[4,16,15],1)}d("rim",[[i*44,-138,-44],[i*42,-203,-39],[i*40,-249,-40],[i*44,-300,-38]],2),n("web",[0,-19,-55],[108,126,43],21),n("body",[0,-16,-75],[89,92,18],8);for(let m=-2;m<=2;m++)n("rubber",[0,-17+15*m,-85],[72-9*v1(m),6,6],2);v("boots",o+2),b("rubber",[[-84,60,144,-64],[-73,67,146,-64],[-51,66,147,-64],[-33,65,138,-59],[-11,57,121,-47],[16,54,87,-20],[47,57,69,-3],[103,61,75,0],[116,60,68],[119,34,51]]),b("web",[[-54,67,147,-65],[-32,65,139,-60],[-12,60,124,-49],[24,54,81,-10],[87,62,77],[100,64,77]],1.3),b("rubber",[[-65,54,59,-146],[-59,61,68,-146],[-45,62,70,-145],[-34,59,66,-145],[-24,55,60,-142],[-18,51,56,-138],[-13,45,49,-129],[-10,34,37,-121],[-8,18,16,-113]],.8,f?36:20,(m,l,g)=>{m[0]-=i*3.5*en(g),m[1]+=Math.max(0,(-m[2]-162)*.104)});for(const m of[-1,1])d("rim",[[m*41,-13,-86],[m*47,-22,-126],[m*49,-27,-167],[m*31,-29,-197],[0,-29,-205]],1.45,5),d("web",[[m*38,8,-95],[m*54,-21,-99],[m*64,-38,-72],[m*56,-35,12],[m*56,25,26]],3.2,5);d("web",[[0,86,69],[0,127,78],[0,138,60],[0,110,52]],6.5,6);for(let m=0;m<11;m++)n("rubber",[0,-86,-187+24*m],[m===0||m===10?78:105,11,15],3,[0,.04*i,0]);for(let m=0;m<6;m++){const l=2+m*15,g=-105+Math.min(42,11*m);for(const u of[-1,1])t("alloy",[u*33,l,g],[5,5,5],[],10),d("rubber",[[u*33,l,g],[0,l+6,g-21],[-u*33,l+9,g+5]],3.2)}}}function ea(e,n){const t=new fe,d=new fe;for(const v of e.children){if(v.userData.finish!=="cloth")continue;const{position:b,normal:f}=v.geometry.attributes;for(let i=0;i<b.count;i++){const o=b.getX(i)+n,m=b.getY(i),l=b.getZ(i)-.01;if(m<-.132||m>.015)continue;const g=.78*e0.smoothstep(Math.abs(l),.046,.094)*(1-e0.smoothstep(Math.abs(m+.046),.036,.081));t.set(.5*o,.44*(m+.028),l).normalize(),d.fromBufferAttribute(f,i).lerp(t,g).normalize(),f.setXYZ(i,d.x,d.y,d.z)}}}async function x3(e=1,n=!1,t=!1){const d=await new ni().loadAsync("./cover/skin.webp");d.colorSpace=wa,d.anisotropy=8;const v=Wc(_c(d),e,n);m3(v),g3(v),b3(v),t&&(Nr(v),Dr(v));const b=v.finish(),f=b.bones;ea(f[0],0),ea(f[3],-at.hip),ea(f[6],at.hip);for(const l of[0,3]){for(const g of f[4+l].children)g.geometry.scale(.88,1,.915);for(const g of f[5+l].children)g.geometry.scale(.86,1,1);for(const g of f[9+l].children)g.geometry.scale(.835,1,.864);for(const g of f[10+l].children)g.geometry.scale(.862,1,.888);for(const g of f[11+l].children)g.userData.part==="gloves"&&g.geometry.scale(.96,1,.96)}const i=(...l)=>new fe(...l),o=i(0,-1,0);function m(l,g,u,s){const y=u.clone().sub(g);f[l].position.copy(g),f[l].scale.y=y.length()/s,f[l].quaternion.setFromUnitVectors(o,y.normalize())}f[0].position.y=f[1].position.y=at.pelvis,f[2].position.set(0,at.pelvis+at.chin,-.009);for(const l of[-1,1]){const g=l<0?0:3,u=i(l*at.hip,at.pelvis,0),s=i(l*at.stance,.0915,-.009+l*.015),y=Dt(u,s,i(l*.1,0,-1),at.thigh,at.shin);m(g+3,u,y,Ct.thigh),m(g+4,y,s,Ct.shin),f[g+5].position.copy(s),f[g+5].rotation.y=-l*.1;const x=i(l*at.shoulder,at.pelvis+at.clavicle,-.007),r=x.clone().add(i(l*.062,-Math.sqrt(at.upper**2-.062**2-.027**2),.027)),a=r.clone().add(i(l*.014,-Math.sqrt(at.fore**2-.014**2-.069**2),-.069));m(g+9,x,r,Ct.upper),m(g+10,r,a,Ct.fore),f[g+11].position.copy(a),f[g+11].rotation.set(.18,-l*.1,.035*l)}return b.root.updateMatrixWorld(!0),b}async function y3({mesh:e,mat:n}){const{root:t,materials:d}=await x3(0,!0,!0),v=[[],[],[],[],[]];t.traverse(i=>{var w;if(!i.isMesh)return;const o=i.geometry,m=i.parent.userData.joint,l=o.attributes.position.count,g=i.material,{finish:u,part:s}=i.userData,y=u==="face"?1:g.map===d.orange.map?3:g.map?2:u==="lamp"?4:0,x=s==="support"||s==="pinch",r=x?s==="support"?19:20:u==="hair"||u==="silk"||u==="strand"?3:u==="skin"||u==="nail"||s==="face"&&u!=="copper"?2:g.metalness>0||u==="lamp"?4:1,a=new Float32Array(l*3),c=new Uint8Array(l*2),p=new Uint8Array(l).fill(y);for(let k=0;k<l;k++)if(g.color.toArray(a,k*3),c[k*2]=m,c[k*2+1]=r,x){const M=((w=o.attributes.color)==null?void 0:w.getX(k))??1;a[3*k]*=.69*M,a[3*k+1]*=.536*M,a[3*k+2]*=.455*M}else if((u==="skin"||u==="nail")&&(s==="hands"||s==="jersey")){const M=-o.attributes.position.getY(k),S=s==="hands"?e0.smoothstep(M,.018,.115):0,F=Math.abs(o.attributes.normal.getZ(k)),H=S*e0.smoothstep(F,.48,.96),q=S*Math.max(0,1-200*Math.min(Math.abs(M-.086),Math.abs(M-.108))),z=u==="nail"?1:.94-.3*H-.14*q;a[3*k]*=z*(.74-.04*S),a[3*k+1]*=z*(.67-.107*S),a[3*k+2]*=z*(.62-.095*S)}if(o.attributes.color){if(!x)for(let k=0;k<a.length;k++)a[k]*=o.attributes.color.array[k];o.deleteAttribute("color")}o.setAttribute("reflectance",new yt(a,3)),o.setAttribute("jointKind",new yt(c,2)),o.setAttribute("paintId",new yt(p,1)),v[s==="gloves"?0:s==="shell"||s==="rig"||s==="pack"?1:s==="hands"||x?3:s==="jersey"?4:2].push(o)});const b=v.flat(),f=Bo(b);if(!f)throw Error("Incompatible character streams");return f.userData.wardrobe=Rr(v),f.setDrawRange(...f.userData.wardrobe.street),e.geometry=f,e.frustumCulled=!1,b.forEach(i=>i.dispose()),n.uniforms.fit.value.set(1,1,1),n.uniforms.complexion.value.set(1,1,1),Object.assign(n.uniforms,{skinPlate:{value:d.face.map},weaveMap:{value:d.coat.map},wearMap:{value:d.orange.map}}),n.defines.LAN_HERO=1,n.side=In,n.needsUpdate=!0,f.index.count/3}const be=(...e)=>new fe(...e),La=()=>new Ge,Fa=be(0,-1,0),A1=()=>new Wt,{sin:ce,cos:xe,PI:ut}=Math,Be=(e,n=0,t=1)=>Math.min(t,Math.max(n,e)),Vs={1:[1.015,.948,1.02],7:[.897,.924,.872],19:[.945,1.085,.871],21:[1.04,1.103,1.071],22:[1.055,.976,1.07],23:[.975,1.045,.987],25:[1.025,1.126,1.064],26:[1.015,1.084,1.029],27:[1.03,1.132,1.045],31:[.958,1.114,.902],33:[1.004,1.091,.981],34:[1.032,.957,1.029]},Ai=new Set([2,4,5,22,23,26,27,30,32,33,34,35,36,39,40,41,43,45]),qa=[["21494b","263340","e2af42","b36d45","21191b"],["706748","342f2d","d8d5ad","a26240","171419"],["8d3932","282f3b","f9c96d","c07c59","1b1514"],["302c46","1f2429","3cd7d9","b57149","17212c"],["6b2346","201f32","5be1bd","ca8a67","2d1529"],["262637","2e333b","f85b86","a96343","201b25"],["bc8148","262928","ffe674","b66b44","191418"],["5f7283","2d302b","eff7e7","ad6b4c","251a19"],["18594a","453736","e6c08b","d08761","241716"]],g1={102:["a03d3b","2a3039","f5bb6b","c97d56","271619"],103:["eab54c","374f62","b33c39","da9565","231716"],104:["426d75","242f35","bad5c4","ab6949","30231f"],105:["715771","36424d","e3be95","b67959","9e9588"],35:["4d6768","243139","ffcd98","ca8a67","291c25"],36:["913f44","232936","c9e2d8","b57149","171719"],86:["683c4d","1c2931","f1949a","bb7255","1a0d11"],87:["2c514d","1b2425","6de6c7","be7648","1b1916"],88:["1e2429","1b1e28","d93729","cc865c","271c18"],89:["78503a","343534","fcbd49","bd784d","241718"],90:["305663","233441","97ffdb","d99871","171315"],91:["323643","272329","f12828","9c5f47","1c1316"],93:["27252b","291c1b","ff69a6","b67c5d","5b112f"],1:qa[1],60:["595a7b","292e3e","f6dda3","b76843","281821"],61:["376156","222635","c7e8df","a46646","241817"],62:["a5493b","452834","e8ab65","c68757","231718"],63:["7a664d","212b32","e8bd72","9b6041","161419"],80:["334065","202d43","d0aa61","ad7758","282023"],81:["934738","342839","decab5","9e6046","211e1d"],82:["d9c794","634549","4c7989","c27b56","2a1919"],83:["1b5667","233543","ffe9a9","955638","181420"],84:["926031","34363a","d8f5ef","995739","282220"],85:["234460","242839","cef1d1","b3704a","26191d"],55:["d3d7bf","32454e","619b88","b17456","373735"],56:["4d746c","2f373c","d6a862","af6644","261619"],57:["44568b","232a32","8ed1cc","ba7955","191715"],41:["416067","31303b","e6ce91","aa6648","201716"],42:["77634d","2b302e","e08d3b","986145","2d201d"],43:["692838","32232e","d8a956","bd7959","21191a"],44:["276378","243445","c5dfa6","a06443","1a1513"],45:["9a482b","402e23","d8bd7c","aa6741","261e1c"],46:["3b5746","333130","d09743","ab6c45","261d1c"],19:["87aca2","759b99","eed6b4","c89070","655c56"],20:["97bac3","232737","f8f1e4","b17352","211d19"],21:["3e5662","283445","fbc85d","a96948","777168"],22:["ce6b2b","26344c","eeeac8","b67d57","211a17"],23:["398481","1e494a","e7f9ec","ca8765","312522"],24:["785143","373639","e6b572","c47d55","221a19"],25:["e28433","343843","f4e6b9","b0805c","3e3530"],26:["303b40","394248","dd5448","a56545","221d17"],27:["324a53","243138","bfa382","955637","453b32"],28:["667a71","293533","f7ce80","bc8256","28201a"],29:["7d3831","423d3a","f7b141","ac6a43","191714"],30:["2e5356","293337","ec6856","ba805b","2e1d19"],31:["663f67","331f2b","fccf8a","c38864","958779"],32:["b0d6d3","609591","d9faef","d69667","241b17"],33:["8f2d31","35302d","ffdca7","b97450","231b17"]};function Cs(e,n,t=!1,d=!1){const v=!!V0(n).seat,b=n>=60&&n<=73,f=n>=102||b||n>=74&&n<=82||[4,11,13,14,16,18,20,31,35,36,37,38,39,40].includes(n),i=[19,21,27,31,105].includes(n),o=n===19,m=n===33,l=n===23||n===32||n===55,g=f||l||o||m||[20,24,28,31].includes(n),[u,s,y,x,r]=g1[n]||qa[e],a=n===55?!1:e%2===0,c=n===23||n===57||n<19&&[0,2,3,5,6,8].includes(e),p=n&&n!==103&&n!==7?Cl(zi(n,a)):x,h="392b24",w="1d1e22",k="c09462",M="11141b",S=[],F=[],H=[],q=[];let z=0;function R(L,A){return A!==1&&A!==13?A:A+(L===u?32:L===s?64:L===y?96:0)}function U(L,A,V,D=3){if(t)return;D=R(L,D);const Q=5,ae=new it(D>=32?16777215:"#"+L),ne=S.length/3;let te=be(1,0,0);for(let K=0;K<A.length;K++){const se=be(...A[K]),ie=be(...A[Math.min(A.length-1,K+1)]).sub(be(...A[Math.max(0,K-1)])).normalize();Math.abs(ie.dot(te))>.99&&te.set(0,0,1);const re=be().crossVectors(ie,te).normalize();te.crossVectors(re,ie).normalize();for(let oe=0;oe<Q;oe++){const me=oe*2*ut/Q,ge=V[K],we=se.clone().addScaledVector(te,xe(me)*ge).addScaledVector(re,ce(me)*ge*.84);Y(we.x,we.y,we.z,ae,D,.85+.12*xe(me));const Ve=ne+K*Q+oe,ve=ne+K*Q+(oe+1)%Q;K&&F.push(Ve-Q,ve-Q,Ve,ve-Q,ve,Ve)}}}function Y(L,A,V,D,Q,ae=1){S.push(L,A,V),H.push(D.r*ae,D.g*ae,D.b*ae),q.push(z,Q)}function C(L,A,V=1,D=12,Q=null,ae=!0,ne=null){t&&(D=Math.min(D,V===18?22:z===2?12:9)),V=R(L,V);const te=new it(V>=32?16777215:"#"+L),K=S.length/3;for(let ie=0;ie<A.length;ie++){let[re,oe,me,ge=0,we=0,Ve=1]=A[ie];for(let ve=0;ve<D;ve++){const Pe=ve/D*ut*2,Te=ce(Pe),Ze=xe(Pe),ct=[we+Te*oe,re,ge-Ze*me];Q&&Q(ct,Te,Ze,ie),Y(...ct,te,V,ne?Ve*ne(re,Te,Ze):Ve);let nt=K+ie*D+ve,Xt=K+ie*D+(ve+1)%D;ie&&F.push(nt-D,nt,Xt,Xt,Xt-D,nt-D)}}if(!ae)return;const se=K+D*(A.length-1);for(let ie=1;ie<D-1;ie++)F.push(K,K+ie,K+ie+1,se,se+ie+1,se+ie)}function I(L,A,V,D,Q,ae,ne,te=1,K=10,se=6){if(t){if(Math.max(Q,ae,ne)<.017)return;se=Math.min(4,se),K=Math.min(7,K)}const ie=[];for(let re=0;re<=se;re++){let oe=ut*(re/se-.5);ie.push([V+ae*ce(oe),Q*xe(oe),ne*xe(oe),D,A,.89+.11*ce(oe)])}C(L,ie,te,K)}function N(L,A,V){V=R(L,V);const D=new it(V>=32?16777215:"#"+L),Q=A.attributes.position,ae=A.index.array,ne=S.length/3;for(let te=0;te<Q.count;te++)Y(Q.getX(te),Q.getY(te),Q.getZ(te),D,V);for(let te of ae)F.push(ne+te);A.dispose()}function _(L,A,V,D,Q,ae,ne,te=1,K=0,se=0,ie=0){t&&Math.min(Q,ae,ne)<.012||N(L,new wt(Q,ae,ne).rotateX(K).rotateY(se).rotateZ(ie).translate(A,V,D),te)}function X(L,A,V,D,Q=1,ae=6){if(t&&D<.007&&Q!==16&&Q!==8)return;let ne=be(...V).sub(be(...A)),te=be(...A).lerp(be(...V),.5);ne.lengthSq()<1e-9||N(L,new tt(D,D,ne.length(),t?4:ae,1,!0).applyQuaternion(A1().setFromUnitVectors(Fa,ne.normalize())).translate(...te),Q)}function J(L,A,V,D=1){for(let Q=1;Q<A.length;Q++)X(L,A[Q-1],A[Q],V,D)}if(d){z=2;const L=n===0?"ef9824":{17:"b84224",18:"f0b542",39:"a5d2cf",40:"365965"}[n]||y;C(L,[[.111,.118,.135,.013],[.152,.125,.143,.01],[.195,.114,.132,.012],[.229,.089,.107,.014],[.252,.056,.065,.016],[.26,.012,.015,.017]],4,28,(V,D,Q,ae)=>{ae<3&&(V[1]-=(1-ae*.33)*(.068-.091*Math.max(0,Q)))});const A=(V,D,Q)=>{V[1]+=.091*Math.max(0,Q)};C(M,[[.036,.116,.137,.012],[.049,.121,.139,.012]],4,28,A),C("fce19e",[[.054,.122,.14,.012],[.062,.123,.141,.012]],5,28,A),C("172837",[[.073,.105,.127,-.006],[.094,.115,.139,-.007],[.141,.116,.14,-.008]],4,28,(V,D,Q)=>{Q<0&&(V[2]=.004)}),I(M,0,.151,-.113,.115,.01,.061,4,26,6);for(const V of[-1,1])I(M,V*.118,.103,.002,.012,.027,.028,4),I(k,V*.126,.103,.002,.009,.018,.018,5),X(M,[V*.094,.071,0],[V*.071,-.014,-.042],.009,4),X("ffe7be",[V*.038,.115,.147],[V*.016,.115,.153],.008,5);if(_(M,0,.117,.155,.104,.033,.015,4),_("ff3514",0,.117,.164,.08,.013,.013,6),!n){for(const V of[-1,1])z=V<0?11:14,Ms(V,!1,29,{ell:I,line:X});return ee()}z=0}const j=n===7||n===103,B=a&&!j,Z=B?.13:j?.142:.149,E=B?.151:j?.149:.17;C(s,[[-.107,.061,.064,.008],[-.094,.132,.096,.014],[-.067,.17,.119,.014],[-.034,.176,.124,.011],[.008,.171,.121,.007],[.036,.16,.109],[.095,.14,.094]],1,18,(L,A,V)=>{const D=Math.exp(-(((L[1]+.049)/.053)**2));L[0]+=A*(B?.004:.001)*D,V<0&&(L[2]-=V*D*(.004+.009*Math.sin(2.8*A)**2))}),z=1;const O=f&&!l&&(e===4||e===5||e===7||e===8),W=f&&!O||l,P={pos:S,idx:F,point:Y,panel:R,form:C,ribbon:U,ell:I,box:_},T=S.length,G=(L,A,V)=>{const D=Be((L[1]-.385)/.085);L[1]-=(.006+.015*V+.001*A)*D*D*(3-2*D),L[2]-=.003*V*V*D};C(u,[[g?-.021:.021,g?.181:.159,g?.135:.109,.007,0,.66],[g?-.012:.028,g?.183:.161,g?.137:.112,.008],[g?.003:.035,g?.181:.162,g?.133:.112,.007],[g?.019:.042,g?.176:.161,g?.127:.113],[.049,.16,.114],[.059,.159,.115,0,0,.76],[.072,.16,.116],[.086,Z+.016,.108],[.102,Z+.009,.108],[.113,Z+.004,.106,0,0,.81],[.128,Z+.008,.108],[.151,Z,.105],[.166,Z,.105],[.185,Z+.007,.111],[.211,Z+.012,.11],[.242,E-.005,.116,-.003],[.272,E+.003,.12,-.006],[.302,E+.008,.125,-.008],[.328,E+.009,.127,-.005],[.358,E+.012,.117],[.382,E+.017,.107],[.399,E+.016,.102],[.413,E+.01,.098],[.428,E+.006,.091],[.44,E-.011,.087],[.457,.121,.077],[.472,.089,.069],[.479,.071,.061]],1,32,(L,A,V,D)=>{if((O||W)&&L[1]>.385){G(L,A,V);return}const Q=(L[1]-.168)/.147,ae=Math.exp(-Q*Q),ne=ce(10*A+1.1*V+L[1]*32)*.004+xe(18*A-8*V+L[1]*21)*.002,K=Math.exp(-(((L[1]-.125)/.079)**2))*.005*ce(125*L[1]+6*A+3*V+ce(43*L[1]));if(L[0]+=A*K,L[2]-=V*K,g){const ie=1-Be((L[1]-.015)/.105);L[0]*=1+.056*ie,L[2]-=V*ie*(.012+.023*A*A)}L[1]+=ae*(.008*A*ce(D*.887)+.006*ce(A*5+D*.45)),L[2]-=V*(ne+.0025*ce(D*2.36))*ae,L[0]+=A*ne*.48;const se=Math.exp(-(((L[1]-.315)/.079)**2))*Math.abs(A)**4;L[2]+=se*(.007+.003*xe(155*L[1]+4*A)),L[0]-=se*A*(.014+.004*ce(113*L[1]-3*A)),B&&(L[2]+=.009*V*Math.exp(-(((L[1]-.147)/.075)**2)),V>0&&(L[2]-=.015*Math.exp(-(((L[1]-.284)/.055)**2+((Math.abs(L[0])-.067)/.052)**2))))}),g||C(w,[[.014,.182,.13,.005],[.057,.17,.123,.003]],4,20),O?(C(y,[[.46,.112,.074,0,0,.59],[.463,.112,.078,0,0,.9],[.466,.107,.077],[.47,.098,.075],[.475,.088,.071],[.479,.077,.067],[.48,.069,.062,0,0,.72],[.476,.062,.057,0,0,.52]],1,32,G,!1),t||C(u,[[.464,.111,.078],[.4655,.1085,.0778]],1,32,G,!1)):W?yl(P,T,{coat:u,trim:y,fitted:B,neckline:G,far:t}):(C(u,[[.422,.101,.086],[.47,.094,.081],[.495,.085,.078],[.495,.063,.055],[.491,.049,.041]],1,20,null,!1),C(y,[[.481,.091,.081],[.488,.089,.08]],1,20,null,!1)),g||_(k,0,.044,-.121,.068,.042,.011,5),!o&&!f&&!l&&kl(P,T,{coat:u,trim:y,trouser:s,pack:e===1||!e,far:t});for(const L of[-1,1])g||(_(h,L*.15,.025,.013,.067,.104,.091,4),_(k,L*.15,.027,-.035,.033,.015,.013,5));if(!e||e===1){const L=(A,V,D,Q,ae,ne)=>{const te=[[-1,.69],[-.955,.861],[-.83,.95],[-.56,.99],[.04,1],[.47,.99],[.743,.976],[.911,.91],[.976,.76],[1,.54]];C(A,te.map(([K,se])=>[D+K*ae,Q*se,ne*se,V,0,.84+.16*K]),1,28,(K,se,ie,re)=>{K[0]=Q*te[re][1]*Math.sign(se)*Math.pow(Math.abs(se),.46),K[2]=V-ne*te[re][1]*Math.sign(ie)*Math.pow(Math.abs(ie),.53),K[1]+=.004*ce(se*4+re)+.002*ie})};L("343229",.153,.219,.144,.19,.084),L("57442f",.221,.196,.122,.119,.055),L(u,.219,.335,.138,.049,.048);for(const A of[-1,1])J("2b2520",[[A*.094,.082,.24],[A*.118,.113,.245],[A*.119,.272,.249],[A*.099,.309,.242]],.004,4),J("88745a",[[A*.096,.034,.196],[A*.134,.073,.195],[A*.144,.272,.188],[A*.136,.375,.19],[A*.095,.401,.184]],.0032,1),_("231e1b",A*.073,.31,.267,.022,.057,.014,4),_("997b52",A*.073,.287,.274,.024,.016,.008,5);for(let A of[-1,1])J(w,[[A*.1,.27,.181],[A*.106,.392,.134],[A*.125,.45,.024],[A*.113,.438,-.021]],.013,4),_(k,A*.103,.266,.264,.033,.034,.012,5),_(w,A*.103,.176,.264,.022,.142,.01,4);_(M,0,.209,.278,.149,.077,.009,4);for(let A=0;A<3;A++)_(A===0?y:"72e1cb",-.029+A*.032,.218,.286,.017,.039-A*.009,.008,6);for(let A=0;A<7;A++)_("807765",-.041+A*.014,.129,.274,.006,.017,.006,5);X(M,[.119,.39,.161],[.13,.55,.18],.004,4)}if(g&&(e===2||e===8)&&!o&&!m&&!l&&!O){const L=v?-.028:n===18?-.057:-.084,A=(V,D,Q)=>{V[2]-=Q*(.013+.029*D*D)+.003*xe(17*D),V[1]+=.009*D+.018*Math.abs(D)**7};C(u,[[L,.192,.149,.009],[L+.026,.189,.143,.008],[-.018,.179,.136],[.03,.167,.123]],1,28,A),C(y,[[L+.006,.193,.152,.008],[L+.012,.193,.151,.008]],1,28,A)}if((e===4||e===6)&&n<19&&(J("432819",[[-.146,.09,-.08],[-.024,.248,-.14],[.054,.336,-.138],[.125,.434,-.074],[.121,.452,.022],[-.11,.084,.097]],.014,4),_("3e2c23",-.16,.058,-.058,.132,.147,.078,4,0,.48,-.16),_(k,-.182,.061,-.096,.04,.032,.014,5)),e===0){for(let L of[-1,1]){X("665539",[L*.143,.121,.163],[L*.143,.278,.163],.032,4,14);for(let A=0;A<6;A++)X(A%2?"352b1c":"8c6c45",[L*.143,.145+.013*A,.163],[L*.143,.152+.013*A,.163],.034,4,12);X(y,[L*.142,.274,.163],[L*.142,.287,.163],.028,5,12);for(let A=0;A<9;A++)_("cab382",L*.072,.12+.014*A,.263,.003,.007,.002)}for(let L=0;L<4;L++)J(L%2?"2e2722":"70482c",[[-.112,.366,.2],[-.069,.354-.012*L,.266],[.05,.332-.012*L,.265],[.11,.354,.218]],.0045,4)}if(C(p,[[.418,.09,.072,.002,0,.52],[.456,.076,.066,.007,0,.64],[.485,.063,.059,.011,0,.79],[.511,a?.052:.058,.052,.012],[.543,a?.048:.054,.053,.012,0,.84],[.567,.052,.057,.014,0,.75],[.588,.051,.055,.017,0,.66],[.614,.048,.051,.016,0,.54],[.642,.042,.034,.015,0,.49]],2,22,(L,A,V,D)=>{D>=2&&(L[2]-=.00165*V*Math.cos(7*A+L[1]*8))}),z=2,n!==103&&n!==7){const L=e3(n,a,i,t);C(p,L.rows,18,124,L.sculpt,!0,L.shade);for(const A of[-1,1])n3(A,p,C,t),a&&(I(k,.079*A,.064,-.004,.003,.005,.004,5),e>0&&!o&&!l&&(X(k,[.079*A,.064,0],[.081*A,.032,0],94e-5,5),I(y,.081*A,.032,0,.003,.006,.003,5)))}else{const L=(a?.059:.065)+.005*ce(n*4.13),A=[[.001,.019,.027,-.047],[.005,.032,.045,-.039],[.023,L-.008,.063,-.024],[.042,L,.076,-.014],[.057,.066,.083,-.006],[.074,.073,.089,-.001],[.088,.078,.095,.002],[.105,.077,.094,.002],[.122,.079,.097,.001],[.142,.08,.096,.002],[.171,.077,.086,.004],[.2,.059,.066],[.214,.035,.038],[.22,.009,.01]],V=[];for(let D=0;D<A.length-1;D++)for(let Q=0;Q<3;Q+=t?3:1)V.push(A[D].map((ae,ne)=>ae+((A[D+1][ne]??0)-ae)*Q/3));C(p,V,2,52,(D,Q,ae)=>{if(ae<.1)return;const ne=Math.abs(D[0]),te=D[1],K=(se,ie,re,oe)=>Math.exp(-(((ne-se)/re)**2+((te-ie)/oe)**2));D[2]+=.009*K(.031,.104,.018,.012)-.006*K(.045,.079,.019,.018)-.003*K(.031,.12,.025,.008)-.003*K(.014,.047,.02,.016)-.005*K(.005,.022,.024,.011)+.002*K(.025,.056,.005,.009),D[0]*=1+(.069*ce(n*2.975)+(m?.068:0))*K(.045,.063,.04,.038),D[2]-=.0036*xe(n*2.33)*K(.047,.072,.02,.023),D[2]-=.004*K(0,.088,.012,.02)+.002*K(.014,.066,.011,.008),D[2]+=.0017*K(0,.059,.0026,.0048)+.0023*K(.008,.034,.016,.0034),D[2]-=.0027*K(.022,.067,.005,.013)+.0018*K(.024,.054,.011,.013),i&&(D[2]+=.0023*K(.032,.09,.023,.004)+.0021*K(.023,.057,.0037,.014)),m&&(D[2]-=.0032*K(.032,.054,.016,.013))}),C(p,[[.065,.006,.008,-.091],[.069,.011,.012,-.093],[.075,.012,.016,-.094],[.081,.009,.014,-.094],[.091,.007,.011,-.092],[.104,.0065,.008,-.092],[.123,.01,.007,-.092]],2,18);for(let D of[-1,1]){let te=function(){return i?"766354":"513126"};I(p,.077*D,.084,.003,.013,.026,.018,2),I("8f503b",.088*D,.082,.002,.005,.015,.009,2),U(p,[[D*.085,.062,.004],[D*.089,.077,.017],[D*.09,.095,.018],[D*.086,.107,.011],[D*.081,.106,-.004],[D*.08,.095,-.01]],[.0026,.0024,.003,.0031,.0024,.0012],2),U(p,[[D*.088,.068,.002],[D*.091,.084,.01],[D*.086,.094,.002]],[.0012,.0025,.0014],2),U(p,[[D*.004,.068,-.099],[D*.004,.061,-.097],[D*.0065,.049,-.096]],[.0011,.0016,.001],2),I(p,.011*D,.073,-.092,.006,.006,.008,2),I("57291d",D*.009,.068,-.099,.004,.0019,.0028,4);let Q=[],ae=[],ne=[];for(let K=0;K<=12;K+=t?3:1){const se=K/12,ie=ce(se*ut),re=.0165+.029*se,oe=.101+.004*se,me=-.092+.015*se-.004*ie;Q.push([re*D,oe+.0055*ie,me-.001]),ae.push([re*D,oe-.0046*ie,me]),K%2===0&&ne.push([D*(re+.004*se),.119+.0053*ie+.001*D,-.097+.017*se])}C("ded0ba",[[-1,0],[-.7,0],[0,0],[.7,0],[1,0]].map(([K])=>[.103+K*.005,.0149,.005,-.084,.031*D]),7,24,(K,se,ie,re)=>{const oe=(se*D+1)*.5;K[2]=-.092+.015*oe-.004*ce(oe*ut)-.0014*ie,K[1]=.101+.004*oe+.0025*(re-2)*Math.max(0,ce(oe*ut))}),J(r,Q,.00134,8),J("915343",ae,93e-5,12);for(let K=1;K<ne.length;K++){const se=(a?.00245:.00322)*(1-.64*((K-1)/5)**2);X(r,ne[K-1],ne[K],se,3)}if(J(i?"8d5b49":"995743",Q.slice(1,-1).map(([K,se,ie])=>[K,se+.0031,ie+46e-5]),59e-5,12),!t)for(let K=1;K<12;K++){const[se,ie,re]=ne[Math.floor(K/2)];U(K%4?r:te(),[[se,ie-.0013,re],[se+D*.002,ie+1e-4,re-.002],[se+D*.0045,ie+.0023,re-.002]],[45e-5,71e-5,8e-5],3)}if(!t)for(let K=3;K<12;K+=2){let[se,ie,re]=Q[K];X(r,[se,ie,re],[se+.0016*D,ie+.0025,re-.0018],52e-5,8)}a&&(I(k,.079*D,.058,-.004,.004,.008,.004,5),e>0&&!o&&!l&&(X(k,[.079*D,.059,0],[.081*D,.026,0],.0013,5),I(y,.081*D,.025,0,.004,.007,.004,5)))}if(I("351a18",0,.043,-.095,.02,.0034,.0021,11,18),t)I("904a42",0,.042,-.094,.02,.004,.0034,10,12);else{const D=.021+.0018*ce(n*4.2);for(const Q of[!0,!1]){const ae=[],ne=[];for(let te=-9;te<=9;te++){const K=te/9,se=Math.abs(K),ie=1-se*se,re=Q?.0021*ie+.0016*Math.exp(-((se-.32)**2)/.045):-.0031*ie;ae.push([D*K,.0439+re+7e-4*se,-.0908-.0057*ie]),ne.push((Q?.00235:.00336)*Math.pow(ie,.64)+3e-4)}U(Q?a?"914039":"7e4034":a?"b45d55":"a65b48",ae,ne,Q?9:10)}for(let Q=-3;Q<=3;Q++)_("d9b9a1",Q*.00325,.042+16e-5*Math.abs(Q),-.0971+24e-5*Q*Q,.00314,.002,6e-4,15)}}if(!d){t3({who:n,female:a,aged:i,far:t,hair:r,form:C,ribbon:U});const L=i?"968979":e===4?"472338":e===8?"4b3020":"352825";if(a){if(e===0||e===6||e===2||m||l||i){const A=e===6?.205:.151;I(r,0,A,.107,.062,.061,.062,3,18,9);for(let V=0;V<13;V++){const D=V*ut*2/13;J(V%4?r:L,[[.04*ce(D),A+.044*xe(D),.097],[.063*ce(D),A+.061*xe(D),.126],[.045*ce(D+.49),A+.044*xe(D+.49),.156],[.008*ce(D),A+.011*xe(D),.169]],.007,3)}X(y,[-.052,A-.039,.104],[.06,A+.008,.145],.004,5)}e!==6&&!i&&!l&&!m&&o3({id:e,who:n,hair:r,strand:L,far:t,form:C,ribbon:U})}}if(c&&!d){const L=[];for(let D=0;D<=20;D++){let Q=ut*D/20;L.push([.094*xe(Q),.113+.129*ce(Q),.006])}J(M,L,t?.007:.0046,4);const A=n%3===0?"c39967":n%3===1?"9caeb6":"be7852",V=n%3===0?"62fadb":n%3===1?"88dcff":"ffc16e";for(const D of[-1,1]){if(I(M,D*.092,.099,-.008,.015,.029,.028,4,t?8:18),t){I(A,D*.104,.099,-.008,.005,.021,.021,5,8);continue}const Q=(ne,te,K,se,ie)=>N(ne,new tt(K,K,se,32).rotateZ(Math.PI/2).translate(D*te,.099,-.008),ie),ae=(ne,te,K,se,ie,re=0,oe=ut*2)=>{const me=new Ln(K,se,5,Math.max(6,Math.ceil(36*oe/(2*ut))),oe);N(ne,me.rotateZ(re).rotateY(D*ut/2).translate(D*te,.099,-.008),ie)};Q("20252a",.104,.023,.008,4),ae(A,.107,.0213,.0017,29),Q("0b151c",.109,.0204,.003,4),ae("8d9393",.1106,.0176,55e-5,29),Q("141c22",.111,.0157,.0016,30),ae(V,.1119,.0123,64e-5,6,.44,ut*1.24),ae(A,.1119,.0123,57e-5,29,4.5,1.88);for(let ne=-2;ne<=2;ne++){const te=.0022+.0019*(2-Math.abs(ne));_(ne===2?A:V,D*.112,.099,-.008+ne*.0028,65e-5,te*2,.0013,ne===2?29:6)}for(let ne=0;ne<3;ne++){const te=ut*(.15+ne*2/3);I(A,D*.111,.099+Math.cos(te)*.019,-.008+Math.sin(te)*.019,.001,.0011,.0011,29,7,4)}for(let ne=0;ne<2;ne++)J(ne?A:M,[[D*.102,.111,-.021],[D*.092,.119+ne*.005,-.038],[D*.077,.116+ne*.005,-.055]],ne?.0012:.0023,ne?29:4),_(A,D*.078,.116+ne*.005,-.055,.003,.003,.006,29);for(let ne=0;ne<3;ne++)_(ne===2?A:"465458",D*(.093-ne*.001),.131+.005*ne,.003,.012,.0036,.012,29)}J(w,[[.09,.071,.01],[.094,.053,.089],[.043,-.077,.098],[.042,-.137,.152]],.004,4)}function $(L,A,V){for(let D=L;D<S.length;D+=3)S[D]*=A,S[D+2]*=V}for(let L=0;L<2;L++){const A=L*2-1;if(z=3+L*3,!o){const te=S.length,K=[[-.843,.056,.066],[-.829,.064,.067],[-.796,.064,.067],[-.774,.058,.061],[-.756,.062,.065],[-.72,.062,.067],[-.687,.063,.064],[-.65,.066,.073,.005],[-.612,.07,.079,.011],[-.57,.073,.077,.011],[-.539,.071,.072,.006],[-.517,.069,.068],[-.49,.063,.067],[-.473,.069,.069],[-.45,.068,.074,-.002],[-.433,.068,.076,-.004],[-.414,.072,.073,-.003],[-.39,.069,.072],[-.36,.073,.076],[-.337,.071,.079],[-.298,.076,.085],[-.254,.081,.093],[-.207,.083,.098],[-.163,.087,.103],[-.112,.089,.112],[-.076,.092,.114],[-.021,.088,.099],[.038,.074,.084]],se=t?[0,1,3,5,7,9,11,12,14,15,16,18,20,22,24,25,26,27]:null;C(s,t?se.map(re=>K[re]):K,13,20,(re,oe,me,ge)=>{t&&(ge=se[ge]);const we=ce(ge*1.31+oe*6+me*4),Ve=ge<6||ge>=11&&ge<20?1:.38,ve=-re[1],Pe=Math.exp(-(((ve-.248)/.107)**2)),Te=Math.exp(-(((ve-.576)/.069)**2));re[1]+=.008*we*Ve,re[2]+=.003*Ve*ce(11*oe+ge),re[0]+=.002*we,re[0]+=A*(Pe*.004-Te*.003)+.005*Pe*oe,re[2]+=.009*Te-.006*Pe,ve>.49&&(re[0]*=.971),ve<.075&&(re[2]*=.93)}),g||(_("394444",.075*A,-.234,0,.036,.152,.126),_(s,.092*A,-.179,0,.018,.032,.122),_(y,.104*A,-.173,-.002,.007,.008,.094),C(w,[[-.487,.058,.068,-.009],[-.465,.07,.078,-.009],[-.432,.071,.082,-.009],[-.394,.071,.079,-.009],[-.379,.059,.067,-.009]],13,18)),z++,g||C(y,[[-.258,.069,.077,.005],[-.246,.07,.079,.005]],1,18);for(let re=te;re<S.length;re+=3){const oe=q[2*(re/3)]===z,me=-S[re+1]+(oe?Ct.thigh:0),ge=Be((me-.135)/.26),we=Be((me-.62)/.18);S[re]*=1-ge*(B?.145:j?.082:.065)-.043*we,S[re+2]*=1-ge*(B?.088:.04)-.024*we}z++;const ie=S.length;if(f)wl(P,{trouser:s,trim:y,far:t,side:A});else{C(w,[[-.09,.061,.137,-.066],[-.08,.066,.142,-.067],[-.059,.065,.144,-.067],[-.054,.061,.139,-.067]],4,20),C(h,[[-.06,.064,.139,-.066],[-.038,.064,.139,-.066],[-.012,.062,.127,-.055],[.014,.052,.097,-.032],[.044,.055,.077,-.011],[.108,.061,.072],[.132,.058,.069]],4,20),I("292726",0,-.035,-.139,.056,.043,.066,4,14),C(w,[[.099,.064,.078],[.136,.063,.074]],4,16);for(let re=0;re<6;re++){let oe=.01+re*.017,me=-.119+.009*re;for(let ge of[-1,1])X("9a8e6d",[ge*.026,oe,me],[-ge*.026,oe+.014,me+.006],.0028,1),I(k,ge*.026,oe,me,.004,.005,.004,5,6,4)}for(let re=0;re<6;re++)_(M,0,-.085,-.16+re*.035,.102,.009,.021,4)}$(ie,B?.86:j?.88:.94,1)}z=9+L*3;const V=S.length,D=Ai.has(n)||b&&e!==3&&e!==6||n>=74&&n<=79,Q=[[-.164,.061,.067],[-.145,.064,.068],[-.122,.068,.073],[-.094,.073,.078],[-.073,.076,.082],[-.048,.077,.084],[-.025,.07,.077,0,-A*.003],[-.003,.071,.077,0,-A*.006],[.016,.06,.069,0,-A*.012],[.036,.051,.056,0,-A*.021],[.049,.042,.043,0,-A*.034],[.059,.012,.016,0,-A*.041]],ae=[[-.521,.038,.039],[-.492,.041,.043],[-.472,.043,.044],[-.458,.041,.042],[-.443,.046,.048],[-.421,.046,.049],[-.403,.051,.052],[-.374,.054,.056],[-.351,.056,.057],[-.332,.055,.057],[-.317,.056,.056],[-.307,.051,.054],[-.296,.055,.055],[-.286,.053,.054],[-.274,.055,.057],[-.263,.054,.056],[-.245,.058,.061],[-.233,.055,.058],[-.216,.058,.063],[-.201,.058,.061],[-.18,.063,.067]],ne=(te,K,se,ie)=>{const re=.46+.54*ce(te[1]*25)*ce(te[1]*25),oe=4*K+3*se+1.57*ie;te[1]+=.0053*re*ce(oe),te[0]+=.0028*re*K*ce(oe*1.41);const me=Math.exp(-(((te[1]+.166)/.071)**2)),ge=Math.exp(-(((te[1]+.249)/.067)**2)),we=Be((te[1]+.092)/.145);te[0]-=A*.009*we,te[1]-=.007*we*K*A,te[0]+=K*(.0035*ge-.004*ce(39*te[1]+3*K+5*se)*me),te[2]+=.0032*re*xe(11*K+5*se+ie)-.003*me,te[1]+=.005*K*me,te[0]+=ge*K*.0037*ce(174*te[1]+3*se),te[2]+=ge*se*.0042*xe(174*te[1]+5*K)};if(!t&&(J(s,[[-A*.016,.037,-.026],[A*.023,.014,-.034],[A*.064,-.05,-.038],[A*.056,-.12,-.036],[A*.047,-.167,-.033]],.0016),D))for(let te=0;te<10;te++){const K=se=>[.065*Math.sin(se),-.18,-.068*Math.cos(se)];X(y,K(te*.627),K(te*.627+.41),.001,1,4)}if(D?(C(p,[[-.544,.002,.002],[-.54,.014,.015],[-.533,.022,.023],[-.524,.025,.027],[-.516,.026,.029],[-.482,.029,.033],[-.448,.034,.036],[-.405,.04,.042],[-.368,.046,.048],[-.345,.047,.048],[-.325,.045,.046],[-.305,.04,.044,.001],[-.287,.039,.043,.003],[-.27,.041,.044],[-.246,.045,.046],[-.216,.048,.052],[-.184,.049,.056],[-.14,.053,.055]],14,18,(te,K,se)=>{const ie=-te[1],re=(oe,me)=>Math.exp(-(((ie-oe)/me)**2));te[0]+=A*(.003*xe(8*ie)+.004*re(.35,.04))+.002*K*re(.228,.024),te[2]+=.005*re(.289,.032)-.004*re(.213,.04)+.0012*ce(K*4+se*5-ie*29),te[1]+=.004*re(.344,.038)*K}),C(u,[[-.192,.061,.065],[-.184,.064,.067],[-.178,.059,.062],...Q],1,22,ne),C(y,[[-.186,.044,.049,0,0,.65],[-.194,.05,.055,0,0,.75],[-.196,.063,.068],[-.192,.066,.071],[-.18,.067,.072],[-.174,.066,.071],[-.172,.061,.067]],1,22,(te,K,se)=>{const ie=2*se+5*K;te[1]+=.0037*K+.0022*ce(ie),te[2]+=.0012*ce(4*K+se)-.003},!1)):(C(u,[...ae,...Q],13,22,ne),C(y,[[-.155,.069,.074],[-.143,.072,.076]],1,18)),!g&&!D){_(M,.07*A,-.096,0,.012,.055,.08,4);for(let te=0;te<3;te++)_(te===0?"cabf99":y,.077*A,-.082-.013*te,0,.004,.007,.041)}if(z++,D||C(o?y:u,[[-.255,.034,.037],[-.249,.039,.041],[-.239,.04,.042],[-.218,.044,.046],[-.214,.042,.044]],1,18),D||C(s,[[-.249,.04,.042],[-.245,.041,.043]],1,18),L===0&&!o&&!m&&!D&&(_(w,0,-.21,-.039,.051,.047,.022,4),_("89dfcd",0,-.21,-.051,.038,.028,.004,6)),$(V,B?.8:j?.878:.887,B?.831:.91),z++,d){Ms(L?1:-1,t,4,{ell:I,line:X});continue}if(f1.has(Tn.get(n))){U1({j:L,job:Tn.get(n),far:t,skin:p,pos:S,point:Y,idx:F,ell:I,box:_,line:X});continue}if(!bl({id:n,job:Tn.get(n),j:L,far:t,skin:p,add:N,ell:I,pos:S,idx:F,point:Y})){if(m&&L===1){Pl({far:t,skin:p,form:C,add:N,ell:I,pos:S,idx:F,point:Y});continue}if((Tn.get(n)==="drink"||Tn.get(n)==="date")&&L===(n===36?0:1)){pl({id:n,j:L,far:t,skin:p,form:C,add:N,ell:I,pos:S,idx:F,point:Y});continue}if(b){if(t2({id:e,j:L,far:t,skin:p,form:C,add:N,ell:I,line:X,join(te,{p:K,indices:se,weight:ie,shade:re}){const oe=S.length/3,me=new it("#"+te);for(let ge=0;ge<ie.length;ge++)Y(K[ge*3],K[ge*3+1],K[ge*3+2],me,ie[ge]?20+32*ie[ge]:19,re[ge]);for(const ge of se)F.push(oe+ge)}}),n<=63){const te=q.length;U1({j:L,job:"probe",far:t,skin:p,pos:S,point:Y,idx:F,ell:I,box:_,line:X});for(let K=te+1;K<q.length;K+=2)q[K]!==2&&(q[K]=17)}continue}if(n===1){if(U1({j:L,job:"fibre",far:t,skin:p,pos:S,point:Y,idx:F,ell:I,box:_,line:X}),!L&&!t){const te=[];for(let K=0;K<=21;K++){const se=K/21*2*ut;te.push([-.087-.017*ce(se),-.196-.075*xe(se),.034+.074*ce(se)])}J("ed731a",[ra.toArray(),[.021,-.067,-.083],[.006,-.081,-.066],[-.033,-.125,.001],[-.072,-.142,.071],...te.slice(3)],.004,4),X("f4db9e",ra.toArray(),[.08,-.066,-.084],.0021,5),X("62dafa",[.08,-.066,-.084],[.091,-.066,-.086],.0018,6)}continue}if(t){I(p,0,-.055,-.005,.028,.079,.042,2);continue}if(n){Nl(L,p,(te,{p:K,indices:se,weight:ie,shade:re},oe)=>{const me=S.length/3,ge=new it("#"+te);for(let we=0;we<ie.length;we++)Y(oe*K[we*3],K[we*3+1],K[we*3+2],ge,28+ie[we]*32,re[we]);for(let we=0;we<se.length;we+=3)F.push(me+se[we],me+se[we+(oe===1?1:2)],me+se[we+(oe===1?2:1)])},I);continue}C(p,[[-.09,.013,.035],[-.079,.02,.041],[-.059,.024,.043],[-.034,.025,.038],[-.009,.026,.031],[.019,.025,.029]],2,14);for(let te=0;te<4;te++){let K=(te-1.5)*.018,se=-[.15,.161,.154,.134][te];const ie=-A*(.024+.009*ce(te+.51)),re=0;U(p,[[0,-.06,K],[A*.002,-.078,K],[-A*.004,se+.033,K],[-A*.013,se+.013+re*.45,K],[ie-A*re,se+re,K+.003]],[.011,.0091,.0084,.0081,.0068],2),I(p,ie-A*re,se+re,K+.003,.0072,.0078,.007,2,7,4),I("d79d81",ie-A*re+A*.004,se+.004+re,K+.003,.0049,.0052,.0053,2,7,4),I(p,.001*A,-.076,K,.0094,.009,.0092,2,7,4),U(p,[[A*.018,-.023,K*.6],[A*.022,-.046,K*.8],[A*.015,-.074,K]],[.0013,.0021,.0011],2)}J(p,[[-.016*A,-.029,-.023],[-.024*A,-.051,-.039],[-.039*A,-.079,-.033]],.011,2),I(p,-.039*A,-.079,-.033,.011,.011,.011,2,7,5)}}if(z=2,i)for(let L of[-1,1])for(let A=0;A<4;A++)X("847669",[L*.068,.154+A*.004,-.061],[L*.078,.103+A*.007,-.046],.0013,3);if([21,24,28,31,105].includes(n)){for(let L of[-1,1]){const A=[];for(let V=0;V<=20;V++){const D=V*ut*.1;A.push([L*(.033+.026*xe(D)),.103+.019*ce(D),-.106+.007*xe(D)])}J(i?k:M,A,.00165,5),X(M,[L*.059,.106,-.098],[L*.085,.108,.008],.0019,4)}X(k,[-.008,.107,-.11],[.008,.107,-.11],.0019,5)}if([21,22,25].includes(n)){const L=n===21?"efdfb7":"e79c2f";C(L,[[.148,.108,.123],[.169,.105,.117],[.213,.095,.105],[.248,.063,.073],[.257,.026,.038]],4,26),I(L,0,.154,-.054,.118,.009,.126,4,24);for(let A of[-.038,0,.038])J(L,[[A,.197,-.105],[A,.247,-.061],[A,.263,0],[A,.241,.073]],.006,4);_(M,0,.186,-.114,.061,.029,.005,4);for(let A of[-1,1])_(y,A*.012,.186,-.119,.006,.021,.004,4,0,0,-.24);z=1;for(let A of[-1,1])J(y,[[A*.109,.079,-.084],[A*.103,.323,-.121],[A*.114,.436,-.027],[A*.104,.316,.104],[A*.103,.104,.092]],.016,1);C(y,[[.098,.179,.122],[.13,.177,.118]],1,24)}if([26,29,30].includes(n)&&(C("782a27",[[.147,.094,.098],[.181,.093,.106],[.219,.072,.085],[.239,.04,.05],[.246,.008,.008]],1,28),I("842c24",0,.146,-.082,.099,.008,.087,1,22),_("ebb877",0,.183,-.105,.031,.008,.004,5)),n===23&&(J(M,[[.109,.091,-.014],[.099,.063,-.074],[.059,.048,-.109],[.026,.045,-.116]],.0023,4),I(w,.021,.045,-.116,.009,.005,.006,4)),n===22)for(let L of[-.084,.084])I("eee9de",L,.079,-.002,.01,.015,.009,4);if(l||n===24||n===28){z=1;for(let L of[-1,1])J("265862",[[L*.09,.465,-.035],[L*.078,.391,-.119],[0,.276,-.16]],.005,1);_("e0dbc4",0,.224,-.159,.074,.106,.007,4),_(l?"187771":"662416",0,.261,-.164,.071,.019,.003,4),_("66513a",-.012,.226,-.165,.027,.03,.003,4);for(let L=0;L<3;L++)_("354445",0,.204-L*.008,-.164,.055,.003,.002,4)}if(o){z=0;for(let V=0;V<3;V++)I(V===1?"8ea5a5":"e8dbbe",.014*ce(V),.088+V*.101,.439+V*.06,.365-V*.023,.146,.228,1,22,11);const L=new h0(1,1,40,29),A=L.attributes.position;for(let V=0;V<A.count;V++){const D=A.getX(V)*2,Q=A.getY(V)+.5,ae=.024*ce(18*D+3*Q)+.011*ce(27*Q-6*D);A.setXYZ(V,D*.445,.152-.326*D**4-.069*Q+ae,.069-1.067*Q+.036*ce(4*D))}N("486e79",L,1);for(let V of[0,2,3]){const D=[];for(let Q=0;Q<=40;Q++)D.push(be().fromBufferAttribute(A,V*41+Q).toArray());J(V?"c9a87c":"c3d4c6",D,V?.0035:.011,1)}z=13;for(let V of[-.094,-.165])C("f5eaca",[[V-.012,.064,.065],[V+.012,.065,.065]],1,14);_("2382c6",.036,-.123,-.058,.035,.047,.031,4),J("3e8db9",[[.037,-.115,-.064],[.048,-.183,-.051],[.043,-.268,-.031],[.08,-.359,.024]],.006,4)}if(m){z=2,C("352c2a",[[.135,.094,.109],[.173,.098,.107],[.213,.089,.096],[.239,.064,.071],[.248,.015,.018]],1,30);for(let L=0;L<24;L++){const A=L*ut/12;for(let V of[-1,1]){let D=[];for(let Q=0;Q<6;Q++){const ae=Q*ut*.1,ne=A+V*.86*ae,te=xe(ae);D.push([.102*te*ce(ne),.14+.115*ce(ae),-.114*te*xe(ne)])}J("a49b82",D,86e-5,1)}}z=1;for(let L of[-1,1])J("e6ba7c",[[L*.119,.269,-.127],[L*.091,.396,-.115],[L*.092,.469,-.019],[L*.08,.482,.042]],.012,1);C("c19860",[[-.311,.241,.182,-.012],[-.251,.232,.178,-.012],[-.153,.222,.174,-.009],[-.081,.213,.166,-.005],[-.035,.202,.152,-.005],[.073,.182,.132,-.01]],1,28,(L,A,V)=>{L[2]+=.01*ce(16*A)}),_("d1ae76",0,.186,-.147,.264,.282,.018,1,-.08),_("77382c",0,.31,-.169,.262,.012,.012),_("ad7f4a",.008,.058,-.173,.159,.127,.019),_("eecfa2",.008,.115,-.179,.16,.009,.006)}if(n===7){z=14,_("264837",-.023,-.083,-.021,.132,.023,.093,4),_("132328",-.024,-.102,-.021,.055,.022,.05,4);for(let L=0;L<6;L++)_("a7a695",-.045+L*.008,-.115,-.02,.004,.005,.051,5);for(let L=0;L<3;L++)_("91f36c",.007,-.099,.014-L*.011,.006,.005,.005,6)}if(n===26&&(z=14,X("326157",[-.046,-.056,-.13],[-.046,-.056,.104],.048,5,18),X(k,[-.046,-.056,.099],[-.046,-.056,.15],.044,5,18),X("dfc199",[-.046,-.056,-.061],[-.046,-.056,-.054],.05,5,18)),n===27){z=14,X("8d897b",[0,-.071,.048],[0,-.071,-.203],.012,5);for(let L of[-1,1])J("aaa394",[[0,-.071,-.201],[L*.023,-.071,-.214],[L*.023,-.071,-.242]],.009,5)}if([20,24,28].includes(n)){z=14,_("675546",-.066,-.124,.032,.191,.247,.017,4),_("e8dcb8",-.066,-.124,.018,.178,.234,.009,1);for(let L=0;L<13;L++)_(L?"626261":"7e241f",-.069,-.03-L*.014,.012,.116+.032*ce(L),.0031,.003,4)}return d||l3(n,{set:L=>{z=L},box:_,ell:I,line:X,chain:J,form:C}),ee();function ee(){const L=new qt;L.setAttribute("position",new rt(S,3)),L.setIndex(F),L.computeVertexNormals();const A=V=>{const D=new ei(V.length,3);for(let Q=0;Q<V.length;Q++)D.array[Q]=lr.toHalfFloat(V[Q]);return D};return L.setAttribute("normal",A(L.attributes.normal.array)),L.setAttribute("reflectance",A(H)),L.setAttribute("jointKind",new U0(q,2)),L.boundingSphere=new v0(be(0,.9,0),1.25),L}}const w3=`
#ifdef LAN_HERO
in float paintId;flat out float paint;out vec2 heroUV;
#endif
#ifdef DINER
uniform vec4 pinch,strand;
#endif
in vec3 reflectance;in vec2 jointKind;
uniform vec3 fit,complexion,contour,denim,edging;
uniform vec4 affect,character;
uniform mat4 rig[15];uniform float firstPerson,helmetOn;uniform vec4 expression;uniform vec3 outfit;
out vec3 wp,nn,tint,localP,headAxis;flat out float kind,boneID;
void main(){
 int j=int(jointKind.x);mat4 B=modelMatrix*rig[j];
 vec3 p=position;kind=jointKind.y;
 float dye=floor(kind/32.);
 kind-=dye*32.;
 vec3 radialN=normal;headAxis=vec3(0.);
 #ifdef DINER
 ${Kr}
 #endif
 bool portrait=kind==18.;
 #ifdef LAN_HERO
 portrait=paintId==1.;
 #endif
 ${a3}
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
 ${Br}
 if((j==11||j==14)&&p.y<-.071){
    // Close the free fingers into a loose fist in the running cycle.
    float q=smoothstep(.07,.157,-p.y)*affect.w;
    p.x-=(j==11?-1.:1.)*.024*q;
    p.y+=.036*q;
 }
 }
 #endif
 ${Dl}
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
}`,k3=`
vec3 sun=normalize(vec3(-.84,.41,-.32)),sunlight=vec3(4.,2.6,1.4);
float lamp=0.,shed=0.,flicker=1.,supply=1.,time=0.;
vec3 front=vec3(0.,0.,-1.);
float sunVisibility(vec3 p,vec3 n){return .3;}
vec3 probeGI(vec3 p,vec3 n,float s){return vec3(.2,.25,.28);}
vec3 skyBounce(vec3 n){return vec3(.22);}
vec4 roadLight[10];
vec3 roadFlux(vec4 s,vec3 L,float q){return vec3(0.);}
`,M3=`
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
${s3}
${Ul}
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
}`;function An(e,n,t=0,d=0,v=0){return e.makeRotationFromEuler(new _t(t,d,v,"YXZ")).setPosition(n)}function jn(e,n,t,d){const v=t.clone().sub(n),b=v.length()/d;return e.makeRotationFromQuaternion(A1().setFromUnitVectors(Fa,v.normalize())).scale(be(1,b,1)).setPosition(n)}function ha(e,n,t,d){const v=e.material.uniforms;if(v.left)for(const b of[5,8]){const f=t[b].elements,i=Math.max(0,f[13]-.091)+d,o=Math.exp(-13*i);(b===5?v.left:v.right).value.set((f[12]-.062*f[8])*n.scale.x,(f[14]-.062*f[10])*n.scale.z,o)}}function ji({mesh:e,rig:n,shadow:t,mat:d},v,b,f){const i=v.bike,o=i.seat??1,m=ce(ut*o),l=i.side||-1,g=i.phase==="mount"&&i.clock<i.approachTime,u=g?i.clock*ut*2.62:0,s=i.pedal?.965:.83,y=Be(Math.abs(i.speed)*1.63),x=be(l*.189*m,at.pelvis+(s-at.pelvis)*o+.052*m,o*(i.pedal?.145:.105));i.pedal&&(x.y-=.065*(1-y)*o,x.x+=.009*ce(i.crank)*y);const r=g?v.yaw:i.yaw;e.position.copy(v.p),e.rotation.set(i.grade||0,r,i.lean,"YXZ");const a=o*((i.pedal?-.264:-.192)+Be((i.acceleration||0)*.012,-.072,.045))-.13*m;An(n[0],x),An(n[1],x,a),An(n[2],be(0,.54,0).applyMatrix4(n[1]),-.04,i.bar*.48);for(const c of[-1,1]){const p=c===-1?0:3,h=be(c*.093,x.y-.003,x.z-.021),w=be(c*.195,.524,-.196),k=be(c*(.286-.085*y),.094+.266*y,.086-.128*y);i.pedal&&(k.set(c*.148,.403+c*.167*xe(i.crank),.078+c*.167*ce(i.crank)),c===l&&k.lerp(be(c*.255,.094,.076),1-y)),i.sky&&(o<1&&(k.lerp(be(c*.107,.094+.072*Math.max(0,c*ce(u)),c*.194*ce(u)),1-o),c!==l?(k.y+=.503*m,k.z-=.136*m):k.x+=c*.166*m),w.copy(Dt(h,k,be(c*.075,0,-1),at.thigh,at.shin))),jn(n[3+p],h,w,.437),jn(n[4+p],w,k,.402),An(n[5+p],k,0,-.113*c);const M=be(c*at.shoulder,at.clavicle,-.007).applyMatrix4(n[1]),S=al(i,c,e.scale,be());o<1&&S.lerp(be(c*.251,x.y-.083,-c*.159*ce(u)),1-Be(o*1.86));const F=Dt(M,S,be(c*.91,-1,.41),at.upper,at.fore);jn(n[9+p],M,F,.283),jn(n[10+p],F,S,.24),n[11+p].makeScale(1/e.scale.x,1/e.scale.y,1/e.scale.z).multiply(La().makeRotationY(i.bar)).setPosition(S)}d.uniforms.firstPerson.value=b?0:1,d.uniforms.afterDark.value=Number(f)||0,d.uniforms.affect.value.set(0,.14,0,.8),d.uniforms.expression.value.set(0,0,0,0),ha(t,e,n,0),t.material.uniforms.strength.value=.62,t.position.copy(v.p),t.position.y+=.01,t.rotation.y=r}const ta=e=>.091*(xe(e)-1)+Math.max(.069*ce(e),-.193*ce(e));function Us(e,n,t,d,v,b,f,i){var Go,a0,_o,po,Wo,Rn,k0,M0,Nn,Xo,s0;const{id:o,mesh:m,mat:l,rig:g,shadow:u,shape:s}=e;if(!o&&!n){m.visible=u.visible=!1;return}m.visible=u.visible=!0;const y=e.extra,x=!o;y&&(d+=y.route.offset);const r=d+o*3.736,a=y?y.pose.activity==="dance"&&y.pose.focus>.35:v>.5&&(o===3||o===4||o===39||o===40);if(x){const ue=(Go=m.geometry)==null?void 0:Go.userData.wardrobe;ue&&m.geometry.setDrawRange(...n.daily?n.daily.kind==="eat"?ue.eat:ue.rest:ue.street)}if(x&&n.daily)return Cr(e,n,v,An,jn,ha);if(x&&n.bike)return e.lastFootPos=null,ji(e,n,t,v);x&&(m.rotation.x=0,m.rotation.z=0);const c=x?null:(y==null?void 0:y.pose)||V0(o,d,v);if(c&&((_o=(a0=n==null?void 0:n.daily)==null?void 0:a0.foreground)!=null&&_o.call(a0,c.x,c.y||0,c.z))){m.visible=u.visible=!1;return}const p=c==null?void 0:c.seat,h=o===19,w=o===33,k=o>=60&&o<=63,M=o>=60&&o<=73&&(!k||v>.5),S=((po=e.wear)==null?void 0:po.ease)??0,F=y?c.course??.672:Qr(d,o),H=ue=>Be(ue)**2*(3-2*Be(ue)),q=y?c.activity==="eat"?c.focus:0:1,z=M?H((q-.58)/.31)*H((F-.482)/.064)*H((.866-F)/.079):0,R=(n==null?void 0:n.p)||((Wo=l.uniforms.eye)==null?void 0:Wo.value),U=R&&c?Math.hypot(R.x-c.x,R.y-(c.y||0),R.z-c.z):0;if(!x){const ue=!(n!=null&&n.p)||n.talking===o||U<=32&&(!b||(U<=3.2||k1(b,c.x,(c.y??0)+.9,c.z,f))&&(U<=4||!(i!=null&&i(e,c,f)))),ke=((Rn=l.uniforms.figureScale)==null?void 0:Rn.value)??1;let Oe=y?Math.max(3.3,3.7*ke):6.75*ke;ke<1&&((k0=l.uniforms.quality)==null?void 0:k0.value)<2&&(Oe=Math.min(Oe,(y?3.42:4.75)*ke));const Yt=y?y.talking:(n==null?void 0:n.talking)===o||((M0=n==null?void 0:n.voice)==null?void 0:M0.speaker)===o,zt=!ue||!Yt&&U>(e.low?Oe:Oe*(y?4.6/3.7:8.5/6.75));if(zt!==e.low){const ft=e.geometry(zt);ft&&(m.geometry=ft,e.low=zt)}if(!ue){m.visible=u.visible=!1;return}}const Y=x?n.foot||0:(c==null?void 0:c.step)||0,C=Be(x?n.gait||0:((c==null?void 0:c.speed)||0)/1.04),I=x&&n.hop||0,N=n==null?void 0:n.voice,_=!y&&(N==null?void 0:N.speaker)===o,X=y?y.talking:_||(n==null?void 0:n.talking)===o,J=d-(e.last??d),j=Be(J,0,.12);e.last=d,e.attention=(e.attention||0)+((X?1:0)-(e.attention||0))*(1-Math.exp(-j*7));const B=p3(o,d,y?1-c.focus:e.attention,e,j,k&&!M?"probe":void 0);M&&(e.response=(e.response||0)+(e.attention-(e.response||0))*(1-Math.exp(-j*3.91)));const Z=M?Jr(F,q,e.response):null,E=(Z==null?void 0:Z.lift)||0,O=y?X||c.chat?1:z:B!=null&&B.chat?1:z;f1.has(B==null?void 0:B.job)&&(B.pitch=-.19-.51*B.active+.07*B.lift,B.yaw=.062*ce(B.c*.92));const{x:W=0,y:P=0,z:T=0,yaw:G=0}=c||{},$=Be(x?(n.speed-2)/2:(c.speed-1.65)/1.28),ee=x?Be((1.57-(n.eye??1.57))/.504):0,L=x?n.p:be(W,P,T),A=e.lastFootPos?Math.hypot(L.x-e.lastFootPos.x,L.z-e.lastFootPos.z):0,V=Y-(e.lastStep??Y),D=x&&t&&n.v&&Math.hypot(n.v.x,n.v.z)>.13?Math.atan2(-n.v.x,-n.v.z):null;if(!x||!t||!e.lastFootPos||A>1.8||V<0)m.rotation.y=x?D??n.yaw:G;else if(D!==null){const ue=D-m.rotation.y;m.rotation.y+=Math.atan2(ce(ue),xe(ue))*(1-Math.exp(-j*24))}const Q=x?V>1e-4&&V<1.7&&A<1.9?A/V:0:(y==null?void 0:y.route.stride)??(o===17?21.41/30:22.4/30);e.lastStep=Y,(e.lastFootPos??(e.lastFootPos=be())).copy(L),m.position.copy(L);const ae=m.rotation.y,ne=xe(ae),te=ce(ae),K=Y*ut;if(x&&!t){const ue=.281+.065*Be(-n.pitch);m.position.x+=ue*te,m.position.z+=ue*ne}const se=ce(r*1.61),ie=!h&&!p&&!a&&!B&&!M&&!k&&o!==1&&o!==21&&o!==27&&o!==33,re=ie?(1-C)*(1-ee):0,oe=o%2?1:-1,me=re*(.026*oe+.014*ce(r*.68)+.005*xe(r*1.13)),ge=xe(K-.24),we=ce(K-.14),Ve=p||h?0:(1-C)*(.011*ce(r*.84)+.008*xe(o*4.56)),ve=a&&(y!=null&&y.festival)?(Nn=l.uniforms.fair)==null?void 0:Nn.value:null,Pe=ve?y.route.seed:0,Te=ve?ve.y*Math.PI+Pe%2*Math.PI+.21*ce(Pe):6.702*r,Ze=ve?(.69+.27*ce(Pe*3.53))*(1-.34*ve.z):1,ct=a?.058*Ze*ce(Te):p&&M?.006*ce(.86*r)*(1-.42*E):Ve+me-(.039-.02*$)*C*we,nt=p||h?0:Ve*.97+.97*me-(.052-.023*$)*ce(K+.19)*C,Xt=a?-.028+.026*Ze*xe(2*Te):-C*(.037+.028*xe(K*2-.57)+$*(.008+.026*ce(2*K-.31)-.018*xe(K*2))),ot=p?.025:h?0:ee*.132+.014*(1-C),Xe=be(h?0:ct,h?.643:p?p/m.scale.y+.094:s.pelvis-.317*ee+Xt-.009*re,ot),on=!!(y!=null&&y.route.dj),io=on?-.19+.03*xe(2*Te):h?.815+.007*ce(1.68*r):p?(M?-.064-.028*Z.focus-.082*E:-.166)-((B==null?void 0:B.lean)||0)+.014*ce(1.62*r):-.026-((B==null?void 0:B.lean)||0)-.18*$-.066*ie*C-.028*re-.46*ee-.009*se-(o===1?.391:k&&!M?.093:o===27?.184:w?.096:M?.043*Z.focus+.094*E:0),kt=n&&!x?n.p.clone().sub(m.position):null,b0=kt?Be((4.4-kt.length())/2.7):0,O0=b0?Math.atan2(-kt.x,-kt.z)-ae:0,x0=Math.atan2(ce(O0),xe(O0)),gn=(M?1-Z.focus:1-((B==null?void 0:B.sipFocus)||0))*Math.max(e.attention,(y?.13+.34*(1-c.focus):o===1?.13:B?.12:1)*b0*Be((2.52-Math.abs(x0))/.79)),Uo=kt?Math.atan2(kt.y+(n.eye||1.57)-(Xe.y+.64)*m.scale.y,Math.hypot(kt.x,kt.z)):0,ro=((B==null?void 0:B.turn)||0)+.038*ce(1.7*r)+(.116+.041*$)*C*ge+oe*.053*re+(a?.209*Ze*ce(ve?Te*.5-.36:4*r):0)+gn*Be(x0*.38,-.48,.48),co=o===20&&ce(r*1.46)>.18||X&&!N?1:O,H0=_?N.open:(co?Be(.37+.28*ce(29*r)+.29*ce(15.8*r)+.18*xe(43*r))*co:0)+(M?Z.lip*(1-co):0),y0=((B==null?void 0:B.smile)||0)+.37*O+e.attention*.45*(1-O)+(M?.2:.064)*xe(r*2.23),o0=(.45+.48*xe(8.35*r))*(X?1:O)+.115*ce(r*3.16)*(X?0:1-O),G0=o===1||w||M?0:(B==null?void 0:B.cupArm)!=null?.28:B?.77:p?.32+.26*ce(14.6*d+o):.2+.058*ce(1.8*r)+C*(.16+.066*xe(K*2-.83))+.43*$;l.uniforms.affect.value.set(y0,o0,M?1:0,G0);const Eo=(d+o*.658)%(3.14+o%5*.36+S),lo=H(Eo/.077)*(1-H((Eo-.102)/.138));l.uniforms.expression.value.set(H0,lo,.12*Math.tanh(ce(r*1.87)*6)+.05*ce(r*4.2)-gn*Be(x0*.52,-.7,.7),Be(Uo,-.6,.6)*gn),An(g[0],Xe,0,h?0:-ro*.67-.035*C*xe(K+.14),nt);const ht=n==null?void 0:n.v,$t=x&&ht?Math.max(.01,Math.hypot(ht.x,ht.z)):1;x&&$t>.035&&(e.trackX=ht.x/$t,e.trackZ=ht.z/$t);const _0=x&&e.trackX!=null&&A<1.8&&V>=0,Oo=_0?e.trackX*ne-e.trackZ*te:0,Ho=_0?e.trackX*te+e.trackZ*ne:-1,W0=e.legs??(e.legs=[{},{}]);let w0=0;const Fn=x&&n.onStairs,Mt=x&&n.onGallery?Ur(n.p.x,n.p.z):0,bn=(!Fn||Mt)&&!p&&!h&&!a&&!I&&(!x||t),X0=bn&&e.grounded&&J>=0&&J<.2&&A<.68&&V>=0&&V<.61;e.grounded=bn;for(let ue=0;ue<2;ue++){const ke=ue*2-1,Oe=W0[ue],Yt=(Oe.upper??(Oe.upper=be())).set(s.hip*ke,0,0).applyMatrix4(g[0]),zt=Fn?.4+.17*$:x?.86+.45*$-.33*ee:.74666667,ft=Be(Q||zt,.27,1.34),vt=cs(Y,ke,C,$,ft,Fn||Mt===1,ee);if(Mt>0&&Mt<1){const jt=cs(Y,ke,C,$,ft,!0,ee),Zt=vt.raise-ta(vt.roll),Ne=jt.raise-ta(jt.roll),Ie=vt.roll+=Mt*(jt.roll-vt.roll);vt.rock=(Ie>0?-.069:.193)*(1-xe(Ie))-.091*ce(Ie),vt.raise=Zt+Mt*(Ne-Zt)+ta(Ie)}const{lead:yn,roll:Rt,raise:Ht,wave:mt}=vt,Ee=s.stance*(1-.41*C)+.04*ee+.016*C*mt*mt,$e=(.023+.011*ce(3.7*o)+re*.019)*ke*(1-C),pt=(Oe.foot??(Oe.foot=be())).set(ke*(p?.131:Ee)+Oo*yn/m.scale.x,.091,p?-.392+ke*.043:Ho*yn/m.scale.z+$e-.039*ee);h&&pt.set(.113*ke,.635,-.809),p&&M&&pt.set(ke*(o===73?.164:.12),.091,-.321-ke*(o===72?-.043:.043)),o>=102&&!y&&(o===103?pt.set(ke*.107,.206+.04*ce(d*4.2+ke),-.327+.081*xe(d*4.2+ke)):pt.set(ke*.209,.091,-.157-.043*ke));const Ut=-(.115-.066*C)*ke;if(bn?Er(Oe,m,Y,ke,vt,Ut,X0):(Oe.yaw=Ut,pt.x+=Oo*vt.rock/m.scale.x,pt.z+=Ho*vt.rock/m.scale.z),Mt){const jt=m.position.x+ne*pt.x*m.scale.x+te*pt.z*m.scale.z,Zt=ce(ae+Oe.yaw),Ne=jt+Zt*((Zt>0?-.193:.069)*xe(Rt)-.091*ce(Rt));pt.y+=Or(Ne,mt)-n.p.y+I}else if(Fn){const jt=n.p.z-te*pt.x+ne*pt.z;pt.y+=(n.homeStairs?Be(Math.ceil((jt-15.25)*4),0,20):Be(Math.ceil((-1.9-jt)*3.75),0,30))*.16-n.p.y+I}if(pt.y+=Ht+I*(ue?.44:.17),Oe.ankle=Rt,C>0&&(!Fn||Mt)&&!p&&!h&&!a){const jt=s.thigh+s.shin-.004,Zt=Math.sqrt(Math.max(0,jt*jt-(Yt.x-pt.x)**2-(Yt.z-pt.z)**2)),Ne=Yt.y-pt.y-Zt-w0,Ie=Be((Ne+.017)/.034);w0+=Math.max(0,Ne)+.017*Math.min(Ie,1-Ie)**2*2}}Xe.y-=w0,g[0].setPosition(Xe),An(g[1],Xe,io,h?-.13:ro,-nt*.61+.34*me),h||g[1].scale(be(1,1+.0033*se,1+.009*se));const xn=be(0,h||n!=null&&n.strike?.54:s.chin,h?0:-.009-.012*re).applyMatrix4(g[1]);ie&&(xn.y+=w0*.28+C*.008*xe(K*2-.52),xn.x-=ct*.26);const qn=e.attention*.073*ce(7.3*r)+.023*ce(r*1.93)+.058*O*xe(7*r)+(M?(-.346*Z.focus+.171*E)*(1-O):0),fo=on?-.32+.12*xe(.28*Te)+.048*xe(2*Te):h?.29+qn*.47:x?Be(n.pitch,-.64,.51)*.52:(B?B.pitch:o===1?-.663:k&&!M?-.53:o===5||w||o===27?-.32:p?-.185:-.07)*(1-gn)+gn*Be(Uo,-.43,.44)+qn;if(An(g[2],xn,fo,(h?-.486:B?B.yaw:M?(.168+.045*ce(r))*(1-E)*Z.focus+(.21+(o%2?-.47:.07)+.149*ce(r))*(1-Z.focus):(.157-.11*C)*ce(r*.71)+ro*(.61-.43*C))*(1-gn)+gn*Be(x0,-1.41,1.41),-ct*.74+.025*ce(.87*r)),f1.has(B==null?void 0:B.job)){const ue=B.active*(1-gn);l.uniforms.expression.value.w-=ue*.73,l.uniforms.expression.value.z+=ue*.13*ce(1.06*B.c)}h||g[2].scale(s.headScale??be(s.head,s.head,s.head));const an=M?e2(Z,o,r,S,Xe,g[2],!y&&o>=70):null;if(an){const{mid:ue,endPoint:ke,open:Oe,portion:Yt}=an;l.uniforms.pinch.value.set(ue.x,ue.y,ue.z,-Oe),l.uniforms.strand.value.set(ke.x,ke.y,ke.z,Yt);const zt=l.uniforms.expression.value,ft=an.bowl.clone().lerp(an.target,.72-.41*E);ft.applyMatrix4(La().copy(g[2]).invert()).sub(be(0,.104,-.078));const vt=Z.focus*(1-.41*e.attention),yn=Math.max(.168,-ft.z);zt.z=zt.z*(1-vt)+vt*Be(ft.x*1.7/yn,-.75,.75),zt.w=zt.w*(1-vt)+vt*Be(ft.y*1.63/yn,-.99,.56);const Rt=H((F-.219)/.043)*H((.333-F)/.028);zt.y+=.18*Rt*Z.ready*(1-zt.y)}for(let ue=0;ue<2;ue++){const ke=ue*2-1,Oe=ue*3,Yt=3+Oe,{upper:zt,foot:ft,ankle:vt}=W0[ue];zt.y-=w0;const yn=Dt(zt,ft,be(ke*(.101+.19*ee+(p?M?o===73?.057:.025:.16:0)),0,-1),s.thigh,s.shin);jn(g[Yt],zt,yn,Ct.thigh),jn(g[Yt+1],yn,ft,Ct.shin),An(g[Yt+2],ft,h?1.18:vt,W0[ue].yaw,0);const Rt=ke*xe(K-.31)*C,Ht=ke*ce(K-.31)*C,mt=be(ke*(s.shoulder-.005*re),s.clavicle+.006*Rt+.007*$+.003*se-re*(.008+.004*ke*oe),-.007-.017*Rt-.011*re).applyMatrix4(g[1]);if(w&&ue===1){Tl(e,mt,d);continue}if((B==null?void 0:B.cupArm)===ue){ml(e,mt,ue,B);continue}let Ee=-.113+Rt*(.326+.294*$)-.184*$-.029*re*ke*oe,$e=.26+.103*C+.985*$+.14*Rt+.64*ee+.095*Ht+re*(.041*xe(r*.98)+.062*ke*oe);if((p||o===5)&&(Ee=.28,$e=1.41+.118*ce(r*2.86+ue)),a){const _e=Te*(ve&&Pe%5<2?.5:1),Ke=ve&&ue===Pe%2?.5+.5*xe(.26*Te+Pe):0;Ee=(o===3?.52:1.18)+.35*Ze*ce(_e+ue*Math.PI),$e=1.38+.37*Ze*ce(_e-.15+ue),ve&&(Ee=Ee*Ze+.79*Ke+.115*xe(Pe+ue),$e=.66+.46*$e-.39*Ke)}if(y&&!B&&!M&&c.activity==="chat"&&ue===(S>0?1:0)){const _e=c.focus*(.53+.46*ce(r*2.7+S));Ee+=.51*_e,$e+=.95*_e}o===21&&(Ee=-.63,$e=.34),o===22&&(Ee=.42,$e=.97),o===27&&(Ee=.584+.18*ce(3.61*d+ue),$e=.847),o===26&&ue===1&&(Ee=.461,$e=1.104+.11*ce(d)),o===7&&ue===1&&(Ee=.506,$e=1.575),(o===20||o===24||o===28)&&ue===1&&(Ee=.416,$e=1.49),(o===41||o===43)&&(Ee=.41+.07*ce(r*3.17+ue),$e=1.11+.083*xe(13.4*r+ue)),o===42&&(Ee=.44,$e=ue?1.21+.093*ce(r*2.86):1.54),o===34&&(Ee=.63+.29*ce(d*3+ue),$e=.97),o>=35&&o<=38&&ue===1&&(Ee=.256,$e=1.45+.16*xe(d*3+o)),o===23&&ue===1&&(Ee=.31,$e=1.48),ue===0&&!h&&o!==21&&(Ee+=e.attention*(.39+.21*ce(4.8*r)-Ee),$e+=e.attention*(1.18+.27*xe(5.6*r)-$e)),Ee+=.032*ce(1.28*r+ue)+.41*ee;const pt=(x?.054:.05)+.017*$+.026*ee+.007*xe(r*1.2+ue)+(ve?.046+.03*ce(Te*.5+ue+Pe):0)+re*(.009+.005*ke*oe)-.01*Rt,Ut=p?.074:.014+.022*C+.042*$+.025*Rt+.007*re*ke*oe,jt=Math.sqrt(s.upper**2-pt**2),Zt=Math.sqrt(s.fore**2-Ut**2),Ne=mt.clone().add(be(ke*pt,-jt*xe(Ee),-jt*ce(Ee))),Ie=Ne.clone().add(be(-ke*Ut,-Zt*xe($e+Ee),-Zt*ce($e+Ee)));let Tt=Ee+$e*.86+.139*Ht+.048*re*ce(r*1.52+ke);if(on){const _e=.31*Te+ue*Math.PI,Ke=.5+.5*Math.tanh(3*ce(_e)),le=.083*(4*Ke*(1-Ke))+.006*(1+ce(Te*2+.36*ue)),ye=-1.02+.096*(ue?3-Ke:6+Ke);Tt=1.095+.15*Ke,Ie.set(ye,1.03+le,-6.56+.051*Ke),Ie.sub(m.position).applyAxisAngle(be(0,1,0),-ae).divide(m.scale),Ie.sub(be(-ke*.015,-.133,-.018).applyEuler(new _t(Tt,-ke*.16,0,"YXZ"))),Ne.copy(Dt(mt,Ie,be(ke*.57,-1,.17),s.upper,s.fore))}if(o===23&&ue===1){const _e=H((ce(.91*d)-.26)/.47);Ie.lerp(xn.clone().add(be(.124,-.036,-.044)),_e),Ie.z-=.11*_e*(1-_e),Ne.copy(Dt(mt,Ie,be(.57,-1,.061),s.upper,s.fore)),Tt+=(2.99-Tt)*_e}if(h&&(Ne.set(ke*.224,.79,.14),Ie.set(ke*.18,.859+.006*ce(r*1.53),-.095),Tt=1.62),o===21&&(Ne.set(ke*.163,.981,.166),Ie.set(ke*.043,.824,.174),Tt=.21),p&&!(o===7&&ue===1)&&o!==24&&o!==28&&o!==20&&o!==23){const _e=.008*ce(r*28+2.82*ue)*Be(.5+.9*ce(r*2.1)),Ke=ue?1:1-H(e.attention);Ie.lerp(be(ke*.116,(o<=12?.838:.818)/m.scale.y+_e,-.406),Ke),Ne.copy(Dt(mt,Ie,be(ke*.37,-1,.61),s.upper,s.fore)),Tt+=(1.501-Tt)*Ke}if(o===1){const _e=d*1.83,Ke=(1-xe(_e))*.5,le=e.attention,de=Ke**3,ye=.5+.5*ce(_e*2),Le=ue?be(15.284+.032*de,.979+.058*de+.006*ye+.052*le,-3.142+.014*de):be(15.29+.003*ye,1.003+.008*de,-3.028+.007*de);Le.sub(m.position).applyAxisAngle(be(0,1,0),-ae).divide(m.scale);const Ae=g[11+Oe];Ae.makeRotationFromEuler(new _t(ue?.38+.08*de:.14,ue?.51:-.25,ue?-.25:.17,"YXZ")),Ie.copy(Le).sub((ue?Sa:ra).clone().applyMatrix4(Ae)),Ne.copy(Dt(mt,Ie,be(ke*.92,-.72,.39),s.upper,s.fore)),Ae.setPosition(Ie)}if(M&&(Tt=0,Ie.copy(ue?an.wrist:an.cradle),Ne.copy(Dt(mt,Ie,be(ke*(ue?1.02:.91),-1,ue?-.18:.22),s.upper,s.fore))),x&&n.strike&&ue===1){const _e=n.swing,Ke=be(12.552,.884-.016*_e,-3.168+.028*_e);Tt=1.11,Ke.sub(m.position).applyAxisAngle(be(0,1,0),-ae).divide(m.scale),Ie.copy(Ke).sub(be(-.015,-.122,-.025).applyEuler(new _t(Tt,-.16,0))),Ne.copy(Dt(mt,Ie,be(.75,-1,.4),s.upper,s.fore))}f1.has(B==null?void 0:B.job)?Tt=fl(e,ue,B,mt,Ne,Ie):B&&(Tt=u3(e,d,ue,B,xn,mt,Ne,Ie,Tt)),jn(g[9+Oe],mt,Ne,.283),jn(g[10+Oe],Ne,Ie,.24);const $o=B||o===1||M||k;if(o!==1)if((Xo=B==null?void 0:B.support)!=null&&Xo[ue])g[11+Oe].copy(B.support[ue]);else if(M){const _e=Ne.clone().sub(mt).normalize(),Ke=Ie.clone().sub(Ne),le=A1().setFromUnitVectors(_e,Ke.clone().normalize());le.multiply(A1().setFromUnitVectors(Fa,_e)),g[10+Oe].makeRotationFromQuaternion(le).scale(be(1,Ke.length()/.24,1)).setPosition(Ne),g[11+Oe].makeRotationFromQuaternion(ue?an.right:an.left).setPosition(ue?an.grip:an.bowl)}else{const _e=ie&&!(n!=null&&n.strike)?1-e.attention:0,Ke=_e*(.117*Rt+.067*Ht+.064*re*xe(r*.94+ue)),le=_e*(.06*Ht-.031*Rt+.038*re*ce(r*1.28+ue));An(g[11+Oe],Ie,Tt,$o?0:-ke*(.16+.31*$+Ke),$o||p||h?0:ke*(.032-.18*$+le))}}x&&((s0=n==null?void 0:n.doors)!=null&&s0.reach)&&ql(e,n,t,jn),l.uniforms.firstPerson.value=x&&!t?1:0,l.uniforms.afterDark.value=Number(v)||0,ha(u,m,g,I),u.visible=!h,u.position.copy(m.position),u.position.y+=.014-I,u.rotation.y=m.rotation.y,u.material.uniforms.strength.value=.66-I,Fn&&(u.position.y=(Mt?Hr(n.p.x):Math.ceil((n.p.y-I)/.16)*.16)+.013)}function z3(e,n={},t=k3,d=!1,v=[]){const b=[];function f(I,N,_){var J;const X=(J=n.eye)==null?void 0:J.value;return!X||!es(v,X,N.x,N.y??0,N.z)?!1:_===null||es(v,X,N.x,N.y??0,N.z,_)?!0:(b.push(I),!1)}const i=new Vt;i.name="Shift workers",e.add(i);const o=new h0(1.24,1.68).rotateX(-ut/2),m=Ei(i),l=[0,1,2,3,4,5,6,7,8,7,3,4,8,5,4,7,2,1,8,8,7,7,7,6,6,7,7,7,7,7,2,8,6,8,7,6,3,4,5,7,2,6,7,4,2,7,8,7,4,3,8,5,6,7,2,7,8,2,6,7,6,7,4,5,2,7,4,3,6,7,8,5,6,3,2,7,6,3,4,5,6,7,4,2,7,8],g=new Map;function u(I,N,_,X=!1){const J=Cs(I,N,_,X);if(d){J.userData.recipe=[I,N,_,X];for(const j of[J.index,...Object.values(J.attributes)])j.onUpload(function(){this.array=null})}return J}let s=1/0;const y=new Set,x={value:null},r={value:0};typeof document<"u"&&new ni().load("./cover/hem.webp",I=>{I.colorSpace=wa,I.flipY=!1,I.anisotropy=8,x.value=I,r.value=1});function a(I,N,_){const X=(_==null?void 0:_.route.seed)||N,J={102:8,103:6,104:7,105:8,86:4,87:2,88:7,89:6,90:8,91:7,92:2,93:5,94:8,95:7,96:6}[N]??l[N]??(N%2?7:6),j=J%2===1||N===55,B=_?Ql(X,Tn.get(N),_.riding,j):null,Z=Array.from({length:15},La),[E,O,W]=g1[N]||qa[J],P=new it((B==null?void 0:B.dye)??"#"+E),T=new it((B==null?void 0:B.denim)??"#"+O),G=new it((B==null?void 0:B.edge)??"#"+W);if(!_&&N>=9&&!g1[N]){const me=new it(.96+.65*xe(N*1.31),1+.59*ce(2.31*N),1+.64*xe(5.21*N));P.multiply(me),T.multiply(me)}const $=N===0?be(1,1,1):Vs[N]?be(...Vs[N]):be(.974+.059*ce(N*2.71),.996+.077*ce(N*2.13),.962+.068*xe(N*1.125));B&&!_.riding&&$.set(B.chest,B.waist,B.limbs);const ee=.88+.132*xe(X*1.95),L=be(ee,ee*(.934+.075*ce(3.67*N)),ee*(.876+.09*xe(1.431*N)));B&&L.set(1,.97-.106*B.warmth,.936-.218*B.warmth).multiplyScalar(B.tan);const A=(B==null?void 0:B.pattern)??(N===33?24:N===19||N===31?18:N>=60&&N<=79?[0,3,4,0,1,0,17,0,2,-14,0,3,1,0,0,0,3,0,4,1][N-60]:0),V=B?+B.elder:+[19,21,27,31,105].includes(N),D=[1,21,25,26,27,29,34].includes(N)?.71:0,Q=N>=60&&N<=73,ae=new At({glslVersion:C0,defines:{...Q?{DINER:1}:{},...n.lightTiles?{LIGHT_CELLS:1}:{}},uniforms:{...n,castSkin:x,plateLoaded:r,reliefPlate:{value:Bl()},...Q?{pinch:{value:new fn},strand:{value:new fn}}:{},plateIndex:{value:(B==null?void 0:B.portrait)??zi(N,!j)},fit:{value:$},complexion:{value:L},character:{value:new fn(V,A,D,B?1+B.ease:0)},expression:{value:new fn},affect:{value:new fn},outfit:{value:P},denim:{value:T},edging:{value:G},rig:{value:Z},firstPerson:{value:0},helmetOn:{value:0},afterDark:{value:0}},vertexShader:w3,fragmentShader:t+`
`+M3}),ne=N>=60&&N<=73?"meal":N>=74&&N<=82?"street":N>=83?"trade":"model",te=g1[N]||N===7?"character"+N:ne+J+(V0(N).seat?"seat":"stand")+(Ai.has(N)?"short":"long")+(Tn.has(N)?":"+Tn.get(N):"");function K(me){const we=(me&&Q&&N>=64&&J!==2?te.replace("seat","stand"):te)+(_!=null&&_.riding?"Ride":"")+(me?"Low":"High");if(!g.has(we)){if(!me&&N!==0){if(!s)return null;s--}const Ve=u(J,N,me,!!(_!=null&&_.riding));Ve.userData.lastSeen=0,g.set(we,Ve)}return g.get(we)}const se=new Ce(K(N!==0),ae);se.name=I,i.add(se);const ie=(_==null?void 0:_.route.height)??V0(N).height,re=Vr(N,j,$,ie);re.headScale=be((B==null?void 0:B.faceWidth)??1,(B==null?void 0:B.faceHeight)??1,1).multiplyScalar(re.head),se.scale.set(re.width,ie,re.depth),ae.uniforms.contour={value:be(re.rib,re.pelvic,j?1:0)};const oe=new Ce(o,new At({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.66},left:{value:be()},right:{value:be()}},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float strength;uniform vec3 left,right;
    float contact(vec3 foot){
      vec2 d=(p-foot.xy)*vec2(14.,7.);
      return foot.z*exp(-dot(d,d));
    }
    void main(){
      float a=.37*exp(-dot(p,p)*17.)+.86*(contact(left)+contact(right));
      gl_FragColor=vec4(.003,.004,.006,strength*min(1.,a));
    }`}));return i.add(oe),{id:N,mesh:se,mat:ae,rig:Z,shadow:oe,fit:$,geometry:K,low:N!==0,male:j,shape:re,extra:_,wear:B}}const c=ci.map(([I],N)=>a(I,N)),p=Xl(),h=[],w=[],k=[];let M;function S(I,N,_){var J;if(I!=null&&I.bike&&!M){const j=Cs(0,0,!1,!0),B=j.attributes.position.count;j.setAttribute("paintId",new U0(new Uint8Array(B),1)),j.setAttribute("uv",new rt(new Float32Array(B*2),2)),M=new Ce(j,c[0].mat),M.name="Lan · Mũ bảo hiểm",c[0].mesh.add(M)}M&&(M.visible=!!(I!=null&&I.bike)),c[0].mat.uniforms.helmetOn.value=I!=null&&I.bike?1:0;const X=(J=I==null?void 0:I.bike)==null?void 0:J.traffic;for(const j of k)j&&(j.mesh.visible=j.shadow.visible=!1);if(X){for(const j of X)if(j.visible){if(_&&!k1(_,j.x,j.y+.82,j.z,null))continue;const B=j.style;let Z=k[B];if(!Z){const E={riding:!0,route:{seed:40+B,height:1}};Z=k[B]=a("Skyway · Giao hàng",[18,17,40,39][B%4],E),Z.passenger={p:be(),bike:j},Z.shadow.visible=!1}Z.mesh.visible=!0,Z.passenger.bike=j,Z.passenger.p.set(j.x,j.y,j.z),ji(Z,Z.passenger,!0,N)}}}function F(I,N,_,X,J){var Z,E;const j=p.sample(I,N,_);for(const O of h)O.actor.low||w.push(O),O.actor.mesh.visible=O.actor.shadow.visible=O.drawn=!1;h.length=0;const B=Jl(j,(Z=I==null?void 0:I.p)==null?void 0:Z.y,((E=n.quality)==null?void 0:E.value)===0);for(const O of j){if(h.length>=B)break;const W=O.pose;if(X&&O.d>5&&!k1(X,W.x,W.y+.87,W.z,J))continue;const P=O.actor??(O.actor=a(O.route.name,O.route.id,O));X&&O.d>4&&(I==null?void 0:I.talking)!==P.id&&f(P,W,J)?P.mesh.visible=P.shadow.visible=!1:Us(P,I,!1,N,_,null),O.drawn=!0,h.push(O),P.low||(y.add(P.mesh.geometry),P.mesh.geometry.userData.lastSeen=N)}for(const O of w)if(!O.drawn){const W=O.actor;W.mesh.geometry=W.geometry(!0),W.low=!0,W.lastFootPos=null}w.length=0}const H=i3(i,c[1].mat);typeof document<"u"&&y3(c[0]).catch(I=>console.warn("Using base player mesh",I));function q(I,N,_,X,J,j=null){b.length=0,s=d&&J?1:1/0,H(I,_),m(I,_),y.clear();for(const B of c)Us(B,I,N,_,X,J,j,f),B.low||(y.add(B.mesh.geometry),B.mesh.geometry.userData.lastSeen=_);F(I,_,X,J,j),S(I,X,J);for(const[B,Z]of g)B.endsWith("High")&&!y.has(Z)&&Math.abs(_-Z.userData.lastSeen)>4&&(g.delete(B),Z.dispose())}const z=wc(v);q.eyeFocus=(I,N,_,X,J)=>z(I,c,h,N,_,X,J);const R=[];let U=0,Y=!1;function C(I,N,_){if(I.low||!I.mesh.visible||I.id===_)return;const X=I.mesh.position;if((X.x-N.x)**2+(X.z-N.z)**2<2.35**2)return;const J=I.geometry(!0);J&&J!==I.mesh.geometry&&(R.push(I.mesh,I.mesh.geometry),I.mesh.geometry=J)}return q.beforeMirror=(I,N,_)=>{const X=c[0].mat.uniforms.firstPerson;if(U=X.value,X.value=0,Y=!0,_&&d){for(let J=1;J<c.length;J++)C(c[J],I,N);for(const J of h)C(J.actor,I,N)}},q.afterMirror=()=>{if(Y){for(let I=0;I<R.length;I+=2)R[I].geometry=R[I+1];R.length=0,c[0].mat.uniforms.firstPerson.value=U,Y=!1}for(let I=0;I<b.length;I++){const N=b[I];N.mesh.visible=N.shadow.visible=!1}},q.restore=()=>{if(!d)return;const I=new Map;for(const[N,_]of g){if(_.index.array)continue;const X=u(..._.userData.recipe);X.userData.lastSeen=_.userData.lastSeen,I.set(_,X),g.set(N,X)}for(const{mesh:N}of c)N.geometry=I.get(N.geometry)??N.geometry;for(const N of k)N&&(N.mesh.geometry=I.get(N.mesh.geometry)??N.mesh.geometry);for(const N of[...p.crowd,...p.dancers])if(N.actor){const{mesh:_}=N.actor;_.geometry=I.get(_.geometry)??_.geometry}},q}const Es=`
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
`;function Ti(e){return e.minFilter=e.magFilter=Vo,e.generateMipmaps=!1,e.needsUpdate=!0,{value:e}}const P3="./",S3="?b=a655364c75a0";async function Do(e,n="auto"){const t=await fetch(P3+e+S3,{priority:n});if(!t.ok)throw Error(e+" HTTP "+t.status);return t}function Ra(e){if(e.version!==1||!Number.isInteger(e.size)||e.size<1||e.grid.length!==3||!e.grid.every(n=>Number.isInteger(n)&&n>0)||!(e.step>0))throw Error("Wrong GI format")}async function ma(e){const n=await(await Do(e+"bake.json")).json();Ra(n);const[t,d,v]=await Promise.all(["lit","shed","sh"].map(async b=>new Uint8Array(await(await Do(e+b+".bin")).arrayBuffer())));return{meta:n,lit:t,off:d,volume:v}}async function A3(e,n){if(!globalThis.DecompressionStream)return ma(e);try{const d=(await Do("fast/"+n+".pack")).body.pipeThrough(new DecompressionStream("gzip")),v=new Uint8Array(await new Response(d).arrayBuffer()),b=v.indexOf(10);if(b<1||b>4096)throw Error("Missing bake header");const f=JSON.parse(new TextDecoder().decode(v.subarray(0,b)));Ra(f);const i=b+1,o=f.size*f.size*4;if(v.length!==i+o*2+f.grid.reduce((m,l)=>m*l,24))throw Error("Invalid bake length");return{meta:f,lit:v.subarray(i,i+o),off:v.subarray(i+o,i+o*2),volume:v.subarray(i+o*2)}}catch(t){return console.warn("Retrying from original lightmaps.",t.message),ma(e)}}function Ii(e,n){const[t,d,v]=e.grid;if(n.length!==t*d*v*24)throw Error("Wrong probe count");const b=t*d*4,f=new Uint8Array(b),i=new Uint8Array(v*6),o=m=>m%6*v+Math.floor(m/6);for(let m=0;m<i.length;m++){if(i[m]||o(m)===m)continue;f.set(n.subarray(m*b,(m+1)*b));let l=m;for(;;){const g=o(l);if(i[l]=1,g===m)break;n.copyWithin(l*b,g*b,(g+1)*b),l=g}n.set(f,l*b)}return Ti(new fr(n,t,d*6,v))}function j3({meta:e,lit:n,off:t,volume:d}){const{size:v}=e;if(n.length!==v*v*4||t.length!==n.length)throw Error("Wrong lightmap size");const b=f=>Ti(new Co(f,v,v,Ys,ya));return{fcLightmapLit:b(n),fcLightmapShed:b(t),fcProbeVolume:Ii(e,d),fcProbeOrigin:{value:new fe(...e.origin)},fcProbeSize:{value:new fe(...e.grid)},fcProbeStep:{value:e.step}}}function T3(){let n=(d=>d.replace(/fc[A-Z]\w*/g,v=>"d"+v).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(Es)+Es.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const t={};for(const d of["","d"])for(const v of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])t[d+"fc"+v]={value:null};return{glsl:n,uniforms:t}}async function Li(e=!1,n=()=>{}){const t=await Promise.all(["day","night"].map(async(b,f)=>{const i=f?"gi/night/":"gi/",o=await(e?ma(i):A3(i,b)),m=j3(o);return n(b),{path:i,meta:o.meta,uniforms:m}})),d={...t[0].uniforms,...Object.fromEntries(Object.entries(t[1].uniforms).map(([b,f])=>["d"+b,f]))};async function v(b){const f=t[b],i=f.meta;if(e||i.step<=.625)return;const o=await(await Do(f.path+"bake.json","low")).json();if(Ra(o),o.step>=i.step||o.origin.join()!==i.origin.join()||o.grid.some((u,s)=>(u-1)*o.step!==(i.grid[s]-1)*i.step))return;const m=await(await Do(f.path+"sh.bin","low")).arrayBuffer(),l=Ii(o,new Uint8Array(m));return{prefix:b?"d":"",t:l.value,meta:o}}return{uniforms:d,meta:t[0].meta,refine:v}}function va(e,n,t){const d=new Zs(e,n,n,t);return d.wrapS=d.wrapT=Ma,d.magFilter=Vo,d.minFilter=za,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,{value:d}}function I3(e,n,t,d,v,b,f,i){const o=d-1,m=d*4,l=v*d/(510*b);let g=f*m;for(let u=f;u<i;u++){const s=u*m,y=(u-1&o)*m,x=(u+1&o)*m;for(let r=0;r<d;r++){const a=r*4+1,c=s+a,p=e[c];n[g++]=2*e[c-1]-p,n[g++]=2*e[c+1]-p,n[g++]=p;const h=(e[s+(r-1&o)*4+1]-e[s+(r+1&o)*4+1])*l,w=(e[y+a]-e[x+a])*l,k=127.5/Math.sqrt(1+h*h+w*w);t[g]=128+h*k,n[g++]=Math.trunc(128+w*k)}}}async function Fi(e){if(typeof createImageBitmap!="function")return e;const n=await fetch(e);if(!n.ok)throw Error("Unable to load "+e);return n.blob()}async function qi(e){if(typeof e!="string")return createImageBitmap(e);const n=new Image;return n.src=e,await n.decode(),n}function Ri(e){e.close?e.close():e.removeAttribute("src")}async function ga(e=()=>{}){const n=document.createElement("canvas");try{const v=["alb","nrm","arh"],b=await Promise.all(v.map(m=>Fi("./fast/"+m+".webp"))),f=new Uint8Array(13*512*512*4),i=new Uint8Array(f.length);n.width=n.height=512;const o=n.getContext("2d",{willReadFrequently:!0});for(const[m,l]of v.entries()){const g=await qi(b[m]);try{if(g.width!==2048||g.height!==2048)throw Error("Material sheet size");for(let u=0;u<13;u++){o.drawImage(g,u%4*512,(u>>2)*512,512,512,0,0,512,512);const s=o.getImageData(0,0,512,512).data,y=u*512*512*4;if(m===1)for(let x=0;x<s.length;x+=4)f[y+x+3]=s[x],i[y+x+3]=s[x+1];else L3(m===0?f:i,s,y)}}finally{Ri(g)}e(l)}return{albedo:va(f,512,13),packedMap:va(i,512,13)}}catch(t){console.warn("Retrying with separate materials.",t.message);const d=await Na(512);for(const v of["alb","nrm","arh"])e(v);return d}finally{n.width=n.height=0}}function L3(e,n,t){for(let d=0;d<n.length;d+=4)e[t+d]=n[d],e[t+d+1]=n[d+1],e[t+d+2]=n[d+2]}const Os=e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength);async function Na(e,n,t){const d=await(await fetch("./textures/sets.json")).json(),v=!!(n&&(t!=null&&t.copyTextureToTexture)),b=document.createElement("canvas");b.width=b.height=e;const f=b.getContext("2d",{willReadFrequently:!0});async function i(x){const r=await qi(await Fi(x));try{if(e===2048&&(r.width!==e||r.height!==e))throw Error("Invalid Ultra resolution: "+x);return f.drawImage(r,0,0,e,e),f.getImageData(0,0,e,e).data}finally{Ri(r)}}const o=v?new Co(null,e,e):null,m=new fe,l=d.length,g=e*e*4,u=()=>va(v?null:new Uint8Array(g*l),e,l),s={packedMap:u(),albedo:u()};async function y(x,r,a){if(!v){x.image.data.set(r,a*g);return}await n(),o.image.data=Os(r),x.generateMipmaps=a===l-1,t.copyTextureToTexture(o,x,null,m.set(0,0,a)),o.image.data=null}try{if(v)for(const{value:a}of Object.values(s))a.source.dataReady=!1,await n(a);const x=e===2048,r=x?new Uint8ClampedArray(g):null;for(const[a,[c,,,p,h]]of d.entries()){const w=(x?"./hi/":"./textures/")+c+"-",k=x?["alb","relief"]:["alb","arh","nrm"],M=await Promise.allSettled(k.map(q=>i(w+q+".webp"))),S=M.find(q=>q.status==="rejected");if(S)throw S.reason;const F=Os(M[0].value),H=M[1].value;if(x){let q=performance.now();for(let z=0;z<e;z+=128)I3(H,r,F,e,p,h,z,z+128),v&&performance.now()-q>5&&(await n(),q=performance.now())}else{const q=M[2].value;for(let z=0;z<g;z+=4)F[z+3]=q[z],H[z+3]=q[z+1]}await y(s.packedMap.value,x?r:H,a),await y(s.albedo.value,F,a)}if(n&&!v)for(const{value:a}of Object.values(s))await n(a);return s}catch(x){for(const{value:r}of Object.values(s))r.dispose();throw x}finally{o&&(o.image.data=null,o.dispose()),b.width=b.height=0}}const i1=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,Hs=`const float INV_PI=.318309886;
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
`,Gs=`in vec4 tint,params;
out vec4 pigments,props; out vec3 wp,wn;
uniform float cupSwing;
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
   wp=(modelMatrix*vec4(position,1.)).xyz;
   wn=normalize(transpose(inverse(mat3(modelMatrix)))*normal);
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
`,_s=`in vec4 pigments,props; in vec3 wp,wn;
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
  lo+=pigments.rgb*f*feeder(wp);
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
`,F3=`// One short secondary ray per visible point, using the main camera depth.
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
`,q3=`in vec2 vUv;out vec4 color;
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
`,R3=`// Powered glass, its spill and the image in standing water share one drive.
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
`,N3=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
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
`,D3=`in vec2 vUv;out vec4 color;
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
`,he=e=>({value:e}),Kt=(...e)=>new fe(...e),Q0=(e=1,n=1,t=!1,d=!1)=>new y1(e,n,{depthBuffer:t,depthTexture:t?new xa(e,n,oa):null,type:hr,generateMipmaps:d,minFilter:d?za:Vo}),B3="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Qt=(e,n,t=B3,d={})=>new At({glslVersion:C0,vertexShader:t,fragmentShader:n,uniforms:e,depthWrite:!1,depthTest:!1,...d});function V3(e,n){return Promise.all([Li(e.capture,n),e.capture?Na([512,1024,2048][e.tier]):ga(n)]).catch(t=>({error:t}))}async function X3(e,n,t,d=V3(t),v=()=>{},b=async()=>{}){n2();const f=new vr({canvas:e,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!f.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const i=new ns(64,1,.039,155),o=new Po,m=new Po,l=new na(-1,1,1,-1,0,1),g=new na(-22.7,22.7,17.025,-17.025,.1,83),u={format:dr,type:ur};function s(){if(t.capture)return!1;const le=f.getContext(),de=new y1(4,4,{...u,depthBuffer:!1});try{return f.setRenderTarget(de),le.checkFramebufferStatus(le.FRAMEBUFFER)===le.FRAMEBUFFER_COMPLETE}finally{f.setRenderTarget(null),de.dispose()}}const y=s();function x(le,de){const ye=Q0(1,1,le,de);return y&&Object.assign(ye.texture,u),ye}const r=x(!0,!0),a=new Ge;let c=0;const p=x(!0,!1),h=x(!0,!0),w=new y1(1,1,{format:Ks,type:ya,depthTexture:new xa(1,1,oa)}),k=Q0(),M=x(!1,!0),S=Q0(64,64,!1,!0);let F=Q0(),H=Q0(),q=new Ge,z=!0,R=0,U=!0;const Y=T3(),C={albedo:he(null),packedMap:he(null)};let I=Kt(...Oi).normalize(),N=new Ge,_=new Ge,X=new Ge;const J=new Float32Array(16),j={fair:he(Kt()),figureScale:he(1),exportBus:he(1),contacts:he(J),roadLight:he(null),feed:he(new no(1,1)),cupSwing:he(0),...Y.uniforms,...C,rain:he(0),shower:he(0),rotor:he(0),night:he(0),supply:he(1),time:he(0),shed:he(0),heat:he(0),wet:he(.78),flicker:he(1),quality:he(t.tier),lamp:he(0),fog:he(1),eye:he(i.position),front:he(Kt()),sun:he(I),sunlight:he(Kt(10.6,7.27,4.02)),shadow:he(w.depthTexture),lightMatrix:he(N),lampBounds:he(null),practical:he([]),power:he([]),lights:he(0),splash:he(0),cloud:he(0),mirrorEye:he(Kt()),bankEye:he(Kt()),mirrorY:he(.009),lensEye:he(new fn),mirror:he(null),reflectOn:he(0),reflectedView:he(X),bankMap:he(null),bankView:he(a),bankOn:he(0),worldClip:he(new Ge),contactWeight:he(0),clipInv:he(_),size:he(new no),zBuffer:he(p.depthTexture),src:he(p.texture),vol:he(k.texture),meter:he(null),bloom:he(M.texture),ev:he(0),previous:he(q),t:he(0),speed:he(0),shutterMix:he(0),focus:he(6),edge:he(1),roll:he(0),hdr:he(0),flare:he(0),sunUV:he(new no)},B=d2();let Z=null,E=null;Object.assign(j,{pathWeight:he(0),lightField:he(null),rayRows:he(B.data)});const O=r2(j);function W(){return Z??(Z=p2().then(le=>{le&&(E=le.keys,j.lightField.value=y0(le.texture))}))}const P=A2(f.capabilities.maxFragmentUniforms),T=i1+_2+`
`+(P?"#define NEON_STRIPS "+P+`
`:"")+R3+`
`,G=f.capabilities.maxFragmentUniforms>=288,$=T2+`
`+(G?`#define TWO_LEVELS
`:"")+T+Y.glsl+`
`+m2+`
`;Object.assign(j,{signCount:he(0),signCenter:he(null),signPanel:he(null),signPower:he(null)}),j.inspection=he(Array.from({length:5},()=>new fe));const ee=Qt(j,$+Hs+x1+M1+_s,Gs,{depthWrite:!0,depthTest:!0,side:In}),L=Qt(j,`#define SHARD
`+$+Hs+x1+M1+_s,Gs,{transparent:!0,side:In,depthTest:!0,forceSinglePass:!0}),A=new Ce(new Bt(128,32,16),Qt(j,i1+h2,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:mr,depthTest:!0}));A.renderOrder=4,o.add(A);let V=194;const D=()=>(V=Math.imul(1664525,V)+1013904223>>>0)/4294967296,Q=new qt,ae=[];for(let le=0;le<5900;le++)ae.push(D()*21-7.8,D()*8,D()*29-14.5);Q.setAttribute("position",new rt(ae,3));const ne=new Js(Q,Qt(j,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",i1.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:Fo}));o.add(ne);const te=Qt({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:In,colorWrite:!1}),K=Qt(j,$+F3+`
`+q3),se=new Ce(new h0(2,2),K);se.frustumCulled=!1,m.add(se);function ie(le,de){se.material=le,f.setRenderTarget(de),f.render(m,l)}const re=Qt({src:j.src},N3),oe=Qt({src:j.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),me=Qt({avg:he(S.texture),old:he(null),dt:he(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),ge=Q0(1,1,!1,!0);j.softScene=he(null);const we=Qt(j,xs+`
  in vec2 vUv;uniform sampler2D src,zBuffer;uniform vec4 lensEye;
  uniform mat4 clipInv;out vec4 color;
  void main(){
   color=isolateFar(src,zBuffer,vUv,vec2(clipInv[3].w-clipInv[2].w,2.*clipInv[2].w),lensEye);
  }`),Ve=Qt(j,i1+xs+D3),ve=new ns,Pe=new os(Kt(0,1,0),-.009),Te=j.size.value,Ze=new Po;for(const le of[ee,L,K,re,oe,me,te])Ze.add(new Ce(se.geometry,le));const ct=new Po;ct.add(new Ce(se.geometry,Ve)),f.setRenderTarget(p);const nt=f.compileAsync(Ze,l);f.setRenderTarget(null);const Xt=f.compileAsync(ct,l),ot=typeof n=="function"?await n():n,Xe=P2(ot.events);j.roadLight.value=Xe.data;const on=g2(o,j),io=O2(o,j,ot.events),kt=J2(ot),b0=j2(ot.labels,P);j.signCenter.value=b0.centers,j.signPanel.value=b0.panels,j.signPower.value=b0.watts,j.practical.value=kt.positions,j.power.value=kt.power;const O0=new Co(kt.cells,128,128,pr,oa);O0.needsUpdate=!0,j.lightTiles=he(O0);let x0=kt.revision;j.lampBounds.value=kt.bounds,j.lights.value=ot.lights.length;const gn=Sc(o,ee),Uo=Tc(o,ee),ro=Rc(o,ee),I1=s2(o,ee),co=Ic(o,ee);function H0(le){for(const de of[le.index,...Object.values(le.attributes)])de==null||de.onUpload(function(){this.array=null})}function y0(le){var de;return!t.capture&&((de=le==null?void 0:le.image)!=null&&de.data)&&(le.onUpdate=ye=>{ye.image.data=null}),le}const o0=[];for(let[le,de]of ot.draws??t0(ot)){ot.draws&&H0(de);let ye=new Ce(de,le==="glass"?L:ee);ye.name=le,ye.frustumCulled=!!ot.draws,ye.renderOrder=le==="glass"?2:le==="out"?1:0,o.add(ye),o0.push(ye)}const G0=[["H-3 · Lantern gallery",D2,29],["Hẻm 12 · Shop fittings",H2,16],["05 · Rack hardware",K2,10],["Hẻm OS · Desktop",G2,8]].map(([le,de,ye])=>{const Le=de();ot.draws&&H0(Le);const Ae=new Ce(Le,ee);return Ae.name=le,Ae.matrixAutoUpdate=!1,o.add(Ae),{mesh:Ae,build:de,range:ye}});ot.parts.length=0,v("mesh"),await b();const Eo=rc(gr,o,!1,j.time,j.sun,j.sunlight),lo=yc(o,j,Qt,D,T);let ht,$t=null;const _0=new Vt;async function Oo(le){let de=performance.now();$t=new Vt,o.add($t),$t.add(_0),ht=ic(le,t);for(let[ye,Le,Ae,qe,Qe=0,gt=0,Dn=0]of ot.labels){performance.now()-de>25&&(await b(),de=performance.now());const Bn=fi(ye)?-1:ye.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(ye)?2.2:0,i0=/^(?:club-screen|run-\d|fab-(laser|mill|print|repair|matter)|owner-screen-|house-screen-|works-screen-|wing-screen|dock-screen-|wreck-screen-)/.test(ye),lt=Qt({...j,screen:he(i0),luminous:he(ye.startsWith("metro-")?1.8:ye.startsWith("river-shop")?.48:Bn),print:he(null)},$+W2+`uniform bool screen;uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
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
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let Pt=new Ce(new h0(Ae,qe),lt);Pt.position.set(...Le),Pt.rotation.set(Dn,Qe,gt),Pt.renderOrder=1,(Le[1]+qe*.5<7?_0:$t).add(Pt),ht.bind(Pt,ye,Le[1]>3.2)}v("print"),await W0()}let Ho;function W0(){return Ho??(Ho=w0())}async function w0(){const le=await d;if(d=null,le.error)throw le.error;const[de,ye]=le;Fn(de,ye),t.capture&&t.tier>0&&await W(),await Ke,v("gpu"),await b()}function Fn(le,de){for(const[ye,Le]of Object.entries({...le.uniforms,...de}))j[ye].value=y0(Le.value);Y.refine=le.refine,Y.meta=le.meta}let Mt=0,bn=t.capture?t.tier:0,X0=!1,xn=0,qn=!1;const fo=new Set;function an(le){if(t.capture||!Y.refine||fo.has(le))return;fo.add(le);const de=Ne;Y.refine(le).then(ye=>{if(!ye||de!==Ne)return;const{prefix:Le,t:Ae,meta:qe}=ye,Qe=j[Le+"fcProbeVolume"];Qe.value.dispose(),Qe.value=y0(Ae),j[Le+"fcProbeSize"].value.set(...qe.grid),j[Le+"fcProbeStep"].value=qe.step}).catch(ye=>{console.warn("Using compact lighting.",ye.message)})}function Go(){t.capture||!t.body||(t.tier&&an(t.night>=.5?1:0),bn!==t.tier&&!qn&&a0(t.tier).catch(le=>{le.name!=="AbortError"&&(console.warn("Keeping current materials.",le.message),t.tier=bn,Nn())}))}async function a0(le,de=!1){const ye=++Mt;qn=!0;try{await _o(le,ye,Ne,de)}finally{ye===Mt&&(qn=!1)}}async function _o(le,de,ye,Le){if(Ie)throw Error("Restoring graphics");if(le===bn){!Le&&t.tier!==le&&(t.tier=le,Nn());return}const Ae=()=>{if(ye!==Ne||de!==Mt)throw new DOMException("Detail selection changed","AbortError")},qe=async gt=>{Ae(),gt&&f.initTexture(y0(gt)),await b(),Ae()},Qe=le===0?await ga():await Na([512,1024,2048][le],qe,f);if(ye!==Ne||de!==Mt){Object.values(Qe).forEach(gt=>gt.value.dispose());return}for(const gt of Object.keys(Qe))j[gt].value.dispose(),j[gt].value=y0(Qe[gt].value);bn=le,!Le&&t.tier!==le&&(t.tier=le,Nn())}const po=Q2(),Wo=Xr();let Rn=1,k0=!1,M0=null;function Nn(le=!1){le!==!0&&(po.reset(),Rn=1);const de=Math.max(1,e.clientWidth),ye=Math.max(1,e.clientHeight),[Le,Ae]=Gr(de,ye,devicePixelRatio,t.tier,Rn,t.capture,t.adaptive);Te.set(Le,Ae),i.aspect=de/ye,i.fov=e0.radToDeg(2*Math.atan(1.196/Math.max(1.12,i.aspect))),i.updateProjectionMatrix(),(e.width!==Le||e.height!==Ae)&&f.setSize(Le,Ae,!1),p.setSize(Le,Ae);const qe=t.adaptive&&!t.capture?Rn:1;j.figureScale.value=qe;const Qe=[.33,.485,qe<.8?.51:qe<1?.62:.705][t.tier],gt=t.capture?Qe:[.32,.43,.54][t.tier];h.setSize(Math.ceil(Le*Qe),Math.ceil(Ae*Qe)),k.setSize(Math.ceil(Le*gt),Math.ceil(Ae*gt)),M.setSize(Math.ceil(Le/3),Math.ceil(Ae/3));const Dn=bc(Le,Ae,t.tier);r.setSize(Math.max(1,Math.floor(Le*Dn)),Math.max(1,Math.floor(Ae*Dn))),j.bankMap.value=null,j.bankOn.value=0;const Bn=t.capture?4096:[2048,3072,4096][t.tier];w.setSize(Bn,Bn*.75),le?j.reflectOn.value=0:(U=!0,z=!0)}const Xo=tl(o,ee);Ac(o,j);const s0=z3(o,j,$,!!ot.draws&&!t.capture,ot.occluders),ue=o.getObjectByName("Shift workers"),ke=Oc(ue,ee),Oe=q2(o,ee,j),Yt=z2(ue,ee);function zt(){I1.beforeDepth(),ue.visible=lo.group.visible=!1;const le=M0?Kt(M0.x,6,ai-18):k0?Kt(-45,6,36):Kt(7,4,0);g.position.copy(le).addScaledVector(I,40),g.lookAt(le),g.updateMatrixWorld(),N.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),io.visible=ne.visible=A.visible=!1,$t&&($t.visible=!1),on.visible=!1;for(const{mesh:de}of G0)de.visible=!0;o.overrideMaterial=te,o0.forEach(de=>{de.visible=de.name!=="glass",de.geometry.setDrawRange(0,1/0)}),f.setRenderTarget(w),f.render(o,g),o.overrideMaterial=null,o0.forEach(de=>de.visible=!0),io.visible=ne.visible=A.visible=!0,$t&&($t.visible=!0),U=!1,lo.group.visible=!0}const ft=new as,vt=new as,yn=j.worldClip.value,Rt=Kt(),Ht=ot.draws?Hi(ot.occluders):null;function mt(le,de,ye=X,Le=j.mirrorY.value,Ae=h.height){var Bn,i0;const qe=de?vt.setFromProjectionMatrix(ye):ft;on.visible=on.geometry.boundingBox.distanceToPoint(i.position)<9,Ht==null||Ht.prepare(le.position,qe,de?Le:null),ht==null||ht.face(le,de?Ae:p.height,Ht);for(const{mesh:lt,range:Pt}of G0){const Vn=lt.geometry.boundingBox;lt.visible=qe.intersectsBox(Vn)&&Vn.distanceToPoint(i.position)<Pt*(t.tier===0?.65:1)}const Qe=i.position,gt=Qe.x<-8.3||Qe.z<-19.5||Qe.z>22||Qe.x>31;io.visible=Le<0||Qe.x<92&&(gt||Qe.y>4.52),_0.visible=le.position.y<15||j.front.value.y<-.54||!((i0=(Bn=t.body)==null?void 0:Bn.bike)!=null&&i0.sky);const Dn=Math.max(720,p.height/Rn)*.5*le.projectionMatrix.elements[5];for(const lt of o0){const Pt=lt.geometry.boundingBox;if(lt.visible=!(de&&(lt.name==="glass"||lt.name==="detail"&&Le>=0))&&!(lt.name==="detail"&&Pt&&le.position.y>16&&Pt.max.y<5)&&(!ot.draws||!Pt||(Pt.max.x>-30||le.position.x<-17||Pt.min.z<26||le.position.y>7)&&qe.intersectsBox(Pt)),lt.visible&&Pt&&(Ht!=null&&Ht.hides(Pt))&&(lt.visible=!1),lt.visible&&lt.geometry.userData.ends){const Vn=_i(lt.geometry.userData.ends,Pt.distanceToPoint(le.position),Dn);lt.geometry.setDrawRange(0,Vn),Vn||(lt.visible=!1)}}}const Ee=Kt(),$e=Kt(),pt=new os,Ut=new fn,jt=new fn;function Zt(le,de,ye){(de===r?j.bankEye:j.mirrorEye).value.copy(i.position),Pe.constant=-le,ve.copy(i),ve.position.y=-2*Pe.constant-i.position.y,i.getWorldDirection(Ee),Ee.y*=-1,ve.up.set(0,1,0).applyQuaternion(i.quaternion),ve.up.y*=-1,ve.lookAt($e.copy(ve.position).add(Ee)),ve.updateMatrixWorld();const Ae=pt.copy(Pe).applyMatrix4(ve.matrixWorldInverse);Ut.set(Ae.normal.x,Ae.normal.y,Ae.normal.z,Ae.constant);const qe=ve.projectionMatrix.elements;jt.set((Math.sign(Ut.x)+qe[8])/qe[0],(Math.sign(Ut.y)+qe[9])/qe[5],-1,(1+qe[10])/qe[14]),Ut.multiplyScalar(2/Ut.dot(jt)),qe[2]=Ut.x,qe[6]=Ut.y,qe[10]=Ut.z+1,qe[14]=Ut.w,ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ye.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),j.eye.value=ve.position,ve.getWorldDirection(j.front.value),mt(ve,!0,ye,le,de.height),f.setRenderTarget(de),f.render(o,ve)}let Ne=0,Ie=!1;ot.draws&&(e.addEventListener("webglcontextlost",le=>{le.preventDefault(),Ne++,Ie=!0,Mt++,qn=!1,clearTimeout(xn)}),e.addEventListener("webglcontextrestored",async()=>{const le=Ne;try{const[de,ye,Le]=await Promise.all([Gi(b,203909,!0),Li(!1),ga()]);if(le!==Ne)return;de.draws.forEach(([,Ae],qe)=>{H0(Ae),o0[qe].geometry=Ae});for(const Ae of G0){const qe=Ae.build();H0(qe),Ae.mesh.geometry=qe}s0.restore(),O.release(),j.lightField.value=null,E=Z=null,ot.draws=de.draws,Fn(ye,Le),bn=Mt=0,fo.clear(),z=U=!0,Ie=!1}catch(de){if(le!==Ne)return;console.error("Graphics recovery failed",de);const ye=document.getElementById("fail");ye&&(ye.hidden=!1,ye.textContent="Graphics unavailable. Reload to reconnect.")}}));function Tt(){if(!Ie){X0=!0,Mt++,qn=!1,clearTimeout(xn),bn>0&&(xn=setTimeout(()=>{X0&&!Ie&&a0(0,!0).catch(le=>{le.name!=="AbortError"&&console.warn("Could not park materials.",le.message)})},3e3)),O.release(),c=0,j.bankMap.value=null,j.bankOn.value=0,j.mirror.value=null,j.reflectOn.value=0,ht==null||ht.trim(!0);for(const le of[p,h,r,w,k,M,S,F,H,ge])le.dispose();z=U=!0}}function $o(le,de,ye){var Ua,Ea,Oa,Ha,Ga,_a,Wa,Xa,$a,Ya,Za,Ka,Qa,Ja;if(Ie)return;X0&&(X0=!1,clearTimeout(xn),Mt++,qn=!1),R>=3&&Go();const Le=po.step(t.pacingDt??de,!t.capture&&!!t.adaptive);Le!==Rn&&(Rn=Le,Nn(!0));const Ae=i.position.z>180&&!t.metro?si(i.position):null;Ae!==M0&&(M0=Ae,U=!0);const qe=i.position.x<(k0?-22:-24)&&i.position.z>23&&i.position.z<180;qe!==k0&&(k0=qe,U=!0);const Qe=j.feed.value,gt=z?1:1-Math.exp(-de*9);j.exportBus.value+=((((Ua=ye.served)==null?void 0:Ua.D)===!1?0:1)-j.exportBus.value)*gt,Qe.x+=((((Ea=ye.served)==null?void 0:Ea.B)===!1?.035:1)-Qe.x)*gt,Qe.y+=((((Oa=ye.served)==null?void 0:Oa.C)===!1?.025:1)-Qe.y)*gt,kt.update(i.position,ye,de,z,t.night??0),kt.revision!==x0&&(O0.needsUpdate=!0,x0=kt.revision);const Dn=t.rays!==!1&&t.tier>0;Dn?(Z||W(),E&&O.update(f,B.update(kt,(Ha=t.body)==null?void 0:Ha.doors,E))):O.release();const Bn=Dn&&E;j.pathWeight.value=Bn?z||t.capture?1:Math.min(1,j.pathWeight.value+de*3.6):0,j.contactWeight.value=t.contact===!1?0:j.pathWeight.value,Xe.update((Ga=t.body)==null?void 0:Ga.bike),j.signCount.value=$t?b0.update(i.position,t.tier):0,Xo(i.position),i.updateMatrixWorld(),i.getWorldDirection(j.front.value),_.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),z&&q.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),j.night.value=t.night??0,j.supply.value=t.supply??1,ht==null||ht.begin(R,le,{state:ye,copies:t.copies,licensed:t.licensed,posted:t.posted,bookings:t.bookings,cargo:t.cargo,lease:t.lease,exportMW:t.exportMW,arrayMW:t.arrayMW,punk:t.punk,net:t.net,rack:j.supply.value,night:j.night.value,fab:t.fab||{},supply:j.supply.value},f,i),j.cloud.value=t.cloud||0,j.rain.value=t.rain||0,j.shower.value=+!!t.shower,lo.update(),j.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-j.night.value)*(1-.83*(t.cloud||0))),j.rotor.value=Wo.step(j.supply.value,de),j.shutterMix.value=z?0:_r(de),j.time.value=j.t.value=le,j.heat.value=Math.max(0,(ye.temp-90)/60),j.shed.value+=((t.dark??ye.dark)-j.shed.value)*(z?1:1-Math.exp(-de*2.4)),j.flicker.value=.981+.017*Math.sin(47*le)-.25*Math.pow(.5+.5*Math.sin(16.32*le),23)*j.shed.value,j.lamp.value=t.lamp&&!i.userData.monitor?1:0,j.contacts.value=((Wa=(_a=t.body)==null?void 0:_a.ripples)==null?void 0:Wa.data)??J,j.wet.value=t.film??Math.min(1,t.wet*(1-.985*(t.summer||0))+j.rain.value),j.ev.value=t.ev+(i.userData.monitorEV||0)+.17*(t.summer||0),j.fog.value=t.fog+.71*j.rain.value,j.quality.value=t.tier,j.speed.value=t.motion??.5,j.focus.value=t.focus||6,j.edge.value=t.lens?1:0,j.splash.value=Math.max(0,1-Math.abs(le%23-8)*.5);const i0=t.sunset||0;Math.abs(I.y-(.41-i0*.115)/Math.hypot(.84,.41-i0*.115,.32))>.0018&&(I.set(-.84,.41-i0*.115,-.32).normalize(),U=!0),Uo(le),ro(le,t),co(t.metro,i.position),gn((Xa=t.body)==null?void 0:Xa.doors)&&(U=!0),Eo(i),Oe.visible=!1,U&&zt(),ue.visible=!0;const lt=i.position,Vn=lt.x>-18&&lt.x<19&&Math.abs(lt.z)<20&&lt.y<11&&t.friday;j.fair.value.set(Vn?1-.62*j.shed.value:0,t.fairBeat??le*128/60,t.reducedMotion?1:0),Oe.refresh(Vn),I1(le,de,t,i.position),ft.setFromProjectionMatrix(yn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),ke(t.body,le,i,ft.planes);const uo=dc(i,ft),ho=uo??.009;j.mirrorY.value!==ho&&(j.mirrorY.value=ho,j.bankMap.value=null,j.reflectOn.value=0);const Da=Wr(i)&&j.wet.value>.015&&i.position.y>ho&&i.position.y<5.6&&!(i.position.z>15&&i.position.y>3.2),Ba=t.reflect&&(uo!==null||Da),Ni=uo===null?di(t.tier):t.tier===0&&!t.capture?2:1,L1=G&&t.reflect&&Da&&i.position.y>.009&&j.wet.value>.12&&gc(ft,uo)&&!(t.capture&&t.bank===!1);L1||(j.bankMap.value=null,c>0&&(c=t.reflect?c-1:0,c||r.dispose()));const Yo=L1&&(z||!j.bankMap.value||R%[6,3,2][t.tier]===0),Va=Ba&&(z||!j.reflectOn.value||Yo||R%Ni===0);s0(t.body??null,!!t.third||!!i.userData.monitor,le,j.night.value,t.capture?null:ft.planes,Va?ho:null),Yt(($a=t.body)==null?void 0:$a.daily);const Ca=Rt.copy(i.position).addScaledVector(I,50).project(i);if(j.sunUV.value.set(.5+.5*Ca.x,.5+.5*Ca.y),j.flare.value=i.position.x<7.8&&j.front.value.dot(I)>.48?.087*j.sunlight.value.x/10.6:0,!t.reflect&&j.mirror.value&&(j.mirror.value=null,j.reflectOn.value=0,h.dispose()),Va){s0.beforeMirror(i.position,((Ya=t.body)==null?void 0:Ya.talking)>0?t.body.talking:null,uo===null);const Ui=j.bankMap.value;j.mirror.value=j.bankMap.value=null,j.reflectOn.value=0,ne.visible=!1;try{Zt(ho,h,X),Yo&&Zt(.009,r,a)}finally{j.eye.value=i.position,i.getWorldDirection(j.front.value),ne.visible=!0,s0.afterMirror()}j.mirror.value=h.texture,j.bankMap.value=Yo?r.texture:Ui,Yo&&(c=90),j.reflectOn.value=1}else Ba||(j.reflectOn.value=0);j.bankOn.value=+L1;const Di=t.portrait!==!1&&(!!t.body||!!t.portrait)&&!((Za=t.body)!=null&&Za.bike)&&!((Ka=t.body)!=null&&Ka.daily)&&!i.userData.monitor,Bi=t.capture&&t.portraitActor&&!t.body?{talking:t.portraitActor}:t.body,Vi=s0.eyeFocus(i,Bi,de,z,Di),Zo=t.portrait!==!1&&!i.userData.monitor&&((Ja=(Qa=t.body)==null?void 0:Qa.daily)==null?void 0:Ja.lensInfo)||Vi,Ci=t.capture&&!t.body&&t.fStop?Math.max(1,t.fStop):1.45;j.lensEye.value.set(Zo.metres,Zo.halfSpan,kc(i.projectionMatrix.elements[5],Zo.metres,Ci)*p.height*Zo.strength,Math.min(15,p.height*.018)),mt(i,!1),f.setRenderTarget(p),f.render(o,i),ie(K,k),ie(re,M),ie(oe,S),me.uniforms.old.value=F.texture,me.uniforms.dt.value=z?12:de,ie(me,H),j.meter.value=H.texture,[H,F]=[F,H],j.lensEye.value.z>.01?(ge.setSize(Math.ceil(p.width/2),Math.ceil(p.height/2)),j.softScene.value=null,ie(we,ge),j.softScene.value=ge.texture):j.softScene.value=null,ie(Ve,null),ht==null||ht.trim(),q.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),z=!1,R++}Nn(),f.setRenderTarget(p);const _e=f.compileAsync(o,i);f.setRenderTarget(null);const Ke=Promise.all([_e,nt,Xt]);return t.capture&&await W0(),await b(),{cam:i,renderer:f,render:$o,resize:Nn,quality:a0,park:Tt,get gi(){return Y.meta},addDecals:Oo,uniforms:j,resetMeter(){z=!0},triangles:o0.reduce((le,de)=>le+de.geometry.index.count/3,0)+G0.reduce((le,{mesh:de})=>le+de.geometry.attributes.position.count/3,0)}}export{X3 as engine,V3 as preload};
