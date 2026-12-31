import{b as W0,m as ko,r as en,a as bi,c as Ra,S as xi,w as yi,g as wi,p as ki}from"./build-sI5uC5gB.js";import{t as Ms,i as Yo,q as Zo,a as Mi,p as zi,b as Pi,f as zs,s as Ps,c as Si,d as Ai}from"./club-Cux7eRs7.js";import{t as Ce,r as Ct,s as dt,cC as Q1,g as Hn,bD as xt,d0 as on,V as pe,q as Pt,cL as _0,d5 as S0,bK as V1,cy as Gn,cx as p0,cp as zt,n as J1,as as ji,af as Ti,a7 as Mo,b as Ko,U as ea,aH as Ii,cX as lo,bk as Li,bP as Sn,cm as zo,i as Ss,aC as qi,bx as As,aF as js,aa as Fi,ca as an,d9 as Xn,d1 as jt,cl as ot,aw as nn,C as ft,ce as H0,d7 as tn,cU as Kt,a as a0,D as P0,cA as Wn,cd as ta,S as na,M as Oe,ak as Ri,ao as Bt,bt as go,cH as oa,ct as Rt,cP as Ts,cr as Ni,cZ as Vi,cY as d1,cO as Di,cz as s1,bF as Zt,cf as Bi,bL as Ci,cs as Is,cu as Ui,a5 as aa,cM as Ls,L as sa,d4 as qs,cn as Ei,b$ as Oi,P as Na,m as D1,aj as Va,aJ as Hi,F as Da,ay as _i,aE as Wi,H as Gi,B as Xi}from"./geometry-BZTEUwC5.js";import{W as $i,T as Yi}from"./webgl-D_avGAQ3.js";import{p as gn,t as B1,c as h1,a as Zi,g as Qo,l as Ki,b as Qi,i as Ba,f as Ji,d as ia,e as Mn,r as Fs,m as Rs,s as Ns,h as Uo,j as er,k as tr,n as Jo,o as nr,q as or,u as mo,v as ar,w as Ca,x as sr,y as ir,z as rr,A as Ft,B as Tt,C as cr,D as lr,E as Pn,F as Ua,G as Vs,H as fr,I as pr,J as ur,K as nt,L as dr,M as hr,N as mr,O as vr,P as gr,Q as br,R as xr,S as yr}from"./index-yfNFDAw9.js";import{b as Eo,d as wr,l as Ea,o as kr,g as Oa,r as Ha,a as Mr,s as pn}from"./runoff-CBGmtEd0.js";import{s as An,p as zr,m as Pr,d as Sr,a as Ar,t as jr,b as Tr}from"./supper-BrtHe5FC.js";function Ir(){const e=[],t=(p,r)=>e.push({g:p,mat:r,o:{},gain:1}),a=[],d=[];for(let p=0;p<19;p++){const r=a.length/3;for(let y=0;y<=7;y++)for(let x=0;x<=4;x++){const c=y/7,s=x/4,o=.185+c*(Yo.r-.185),u=2*Math.PI*p/19+.45*c-.19*c*c+(.279-.062*c)*s,m=(s-.5)*(.123+.024*c)-.036*Math.sin(s*Math.PI)+.036*c*c;if(a.push(m,o*Math.cos(u),o*Math.sin(u)),x===4||y===7)continue;const w=r+y*5+x,k=w+4+1;d.push(w,w+1,k,k,w+1,k+1)}}const i=new Ct;i.setAttribute("position",new dt(a,3)),i.setIndex(d),i.computeVertexNormals(),t(i,[11,"a0b8ba",.56]);const n=(p,r,y,x)=>t(new S0(r,y,5,36).rotateY(Math.PI/2).translate(p,0,0),x),h=new Q1([[.001,-.262],[.049,-.257],[.119,-.221],[.185,-.132],[.219,-.034],[.22,.101]].map(([p,r])=>new Hn(p,r)),30);t(h.rotateZ(-Math.PI/2),[12,"274859",.34]),n(-.145,.181,.01,[12,"e6b645",.31]),n(.077,Yo.r,.022,[11,"aeb0a9",.72]);for(const p of[0,.42,.84])t(new xt(.061,.012,.026).rotateZ(.46).translate(-.091,.199,0).rotateX(p),[12,"f7e2b1",.23]);const f=W0({parts:e})[0][1],g=f.attributes.params;for(let p=0;p<g.count;p++)g.setXY(p,-3,-2.364);return f.computeBoundingSphere(),f}function Lr(){const e=[],t=[],a=[];for(const[l,i]of Ms.entries())for(let n=0;n<22;n++){const h=e.length/3;for(let f=0;f<4;f++)e.push(26.455,12.045,i),t.push(f%2*2-1,(f>>1)*2-1,(n+.67*l)/22,Math.cos(n*5.13+l));a.push(h,h+1,h+2,h+1,h+3,h+2)}const d=new Ct;d.setAttribute("position",new dt(e,3)),d.setAttribute("seed",new dt(t,4)),d.setIndex(a),d.boundingSphere=new on(new pe(27,15,-29),7);const v=new Pt({uniforms:{clock:{value:0},density:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),b=new Ce(d,v);return b.name="Mưa Nắng · vapour",b.visible=!1,b}function qr(e,t){const a=Ir(),d=Ms.map((h,f)=>{const g=new Ce(a,t);return g.name="GT 0"+(f+1)+" · Mưa Nắng",g.position.set(Yo.x,Yo.y,h),e.add(g),g}),v=Lr();e.add(v);const b=()=>{v.visible=!1};let l=0,i=0;function n(h,f,g,p){const r=_0.clamp((g.exportMW||0)/6,0,1),y=r>l?.86:2.2,x=Math.max(0,f),c=-Math.expm1(-x/y);i=(i+12.43*(r*x+(l-r)*c*y))%(2*Math.PI),l+=(r-l)*c;for(let s=0;s<d.length;s++){const o=d[s];o.visible=o.position.distanceToSquared(p)<36**2,o.rotation.x=i+s*1.17}return v.visible=l>.015&&v.geometry.boundingSphere.center.distanceToSquared(p)<65**2,v.material.uniforms.clock.value=h,v.material.uniforms.density.value=l*(.062-.042*(g.night||0)),l}return n.beforeDepth=b,n}const Fr=`// Updated only on a fixture hand-off or a moving leaf. Each pixel is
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
`;function Rr(e){const t=new V1(-1,1,1,-1,0,1),a=new Gn;a.setAttribute("position",new dt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),a.setIndex([0,1,2,2,1,3]);const d=new p0(new Float32Array(96),1).setUsage(zt);a.setAttribute("fixture",d);const v=new J1(1,1,ji);v.compareFunction=Ti,v.minFilter=v.magFilter=Mo;const b=new Ko(1,1,{depthTexture:v,format:Ii,type:ea}),l=v.clone();l.needsUpdate=!0,Object.assign(e,{byLamp:{value:l},tintedLeaf:{value:null},raySize:{value:160}});const i=new lo,n=new Pt({glslVersion:Sn,uniforms:e,fragmentShader:Fr,depthFunc:Li,depthWrite:!0,depthTest:!0,vertexShader:`in float fixture;
  uniform highp sampler2D rayRows;
  uniform vec4 practical[96];
  flat out int slot;flat out vec2 meta;flat out vec3 origin;
  void main(){
   slot=int(fixture);
   origin=practical[slot].xyz;
   meta=texelFetch(rayRows,ivec2(slot,0),0).xy;
   vec2 xy=vec2(slot%12,slot/12)+(position.xy*.5+.5);
   gl_Position=vec4(xy/vec2(6.,4.)-1.,0.,1.);
  }`}),h=new Ce(a,n);h.frustumCulled=!1,i.add(h);const f=new Float32Array(e.rayRows.value.image.data.length);function g(r,y){const x=e.byLamp.value===l;if(!y&&!x)return;const c=e.rayRows.value.image.data;let s=0;for(let w=0;w<96;w++){let k=x;for(let z=4*w;z<c.length;z+=384)for(let S=z;S<z+4;S++)c[S]!==f[S]&&(k=!0,f[S]=c[S]);k&&(d.array[s++]=w)}if(!s)return;const o=e.lightField.value.image.width;e.raySize.value=o,b.setSize(12*(o+4),8*(o+4)),a.instanceCount=s,d.needsUpdate=!0;const u=r.autoClear,m=r.getRenderTarget();try{r.autoClear=!1,r.setRenderTarget(b),r.render(i,t),e.byLamp.value=b.depthTexture,e.tintedLeaf.value=b.texture}finally{r.autoClear=u,r.setRenderTarget(m)}}function p(){e.byLamp.value!==l&&(b.dispose(),e.byLamp.value=l,e.tintedLeaf.value=null)}return{update:g,release:p}}const Nr="./",Vr="?b=d72fab12b8ae",un=96,m1=8,Ds=(e,t,a)=>Math.fround(e)+","+Math.fround(t)+","+Math.fround(a);function Dr(e){const t=e.indexOf(10);if(t<1||t>32768)throw Error("Bad light field header");const{version:a,side:d,lamps:v}=JSON.parse(new TextDecoder().decode(e.subarray(0,t)));if(a!==1||!Number.isInteger(d)||d<16||d>512||!Array.isArray(v)||v.length>256||!v.length||e.length!==t+1+d*d*v.length)throw Error("Invalid light field");const b=new Map;for(const i of v){if(!Array.isArray(i)||i.length!==3||!i.every(n=>Number.isFinite(n)&&Number.isFinite(Math.fround(n))))throw Error("Invalid light origin");b.set(Ds(...i),b.size)}if(b.size!==v.length)throw Error("Repeated light origin");const l=new As(e.subarray(t+1),d,d,v.length);return l.format=js,l.minFilter=l.magFilter=Fi,l.needsUpdate=!0,{texture:l,keys:b}}async function Br(){if(!globalThis.DecompressionStream)return null;try{const e=await fetch(Nr+"fast/traced.pack"+Vr,{priority:"low"});if(!e.ok)throw Error("Light field HTTP "+e.status);const t=e.body.pipeThrough(new DecompressionStream("gzip"));return Dr(new Uint8Array(await new Response(t).arrayBuffer()))}catch(e){return console.warn("Using direct lighting without the static shadow field.",e.message),null}}function Cr(e,t,a,d){const v=e.kind==="roller",b=e.kind==="bamboo",l=e.kind==="frosted",i=e.w*.5,n=v?B1(e,0,t):0,h=b?B1(e,1,t):l?i*t:0;a[d]=e.x+(e.axis==="z"?h:0),a[d+1]=e.y+(n+e.h)*.5,a[d+2]=e.z+(e.axis==="x"?h:0),a[d+3]=(e.axis==="x"?1:-1)*(e.kind==="gate"?.31:e.kind==="frosted"?.48:b?.93:1),a[d+4]=l?i*(1-t):i,a[d+5]=(e.h-n)*.5,a[d+6]=b||v||l?0:i*t,a[d+7]=0}function Ur(){const e=new Float32Array(un*4*(1+m1*2)),t=new zo(e,un,1+m1*2,Ss,qi),a=new Float64Array(gn.length).fill(-1),d=new Float32Array(8),v=Array.from({length:un},()=>[]);let b=-1,l=null;function i(n,h,f){let g=b!==n.revision||l!==f;const p=h==null?void 0:h.list;for(let r=0;r<gn.length;r++){const y=p?p[r].f:gn[r].court?0:1;a[r]!==y&&(a[r]=y,g=!0)}if(!g)return!1;if(b!==n.revision||l!==f){l=f,b=n.revision;const r=n.positions;for(let y=0;y<un;y++){const x=y*4,c=r[x],s=r[x+1],o=r[x+2],u=v[y];e[x]=(f==null?void 0:f.get(Ds(c,s,o)))??-1,u.length=0;for(let m=0;m<gn.length;m++){const w=gn[m],k=w.axis==="x",z=k?c-w.x:o-w.z,S=Math.max(0,Math.abs(k?o-w.z:c-w.x)-w.w*(w.kind==="bamboo"?1.5:.5)),L=Math.max(0,w.y-s,s-w.y-w.h);z*z+L*L+S*S<54.5&&u.push(m)}}}for(let r=0;r<un;r++){let y=0;for(const x of v[r]){const c=gn[x],s=a[x];if(s>=.999&&c.kind!=="roller"&&c.kind!=="bamboo")continue;if(y===m1)break;Cr(c,s,d,0);const o=4*(r+un*(1+2*y));for(let u=0;u<4;u++)e[o+u]=d[u],e[o+un*4+u]=d[4+u];y++}e[4*r+1]=y}return t.needsUpdate=!0,!0}return{data:t,update:i,candidates:v}}const Er=`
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

`,Or=`// The direct renderer shares one radial depth cache across still scenery,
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
`;function Hr(){const e=[];function t(l,i,n,h,f,g,p){const r=new xt(h,f,g).translate(l,i,n);r.setAttribute("part",new Xn(new Uint8Array(24).fill(p),1)),e.push(r)}t(0,0,.002,.071,.107,.005,0),t(0,.009,.009,.056,.061,.011,1),t(0,.009,.016,.049,.052,.004,2),t(0,-.035,.009,.054,.014,.009,3);for(const l of[-1,1])t(l*.029,.009,.012,.005,.018,.017,4);const a=new Gn().copy(ko(e)),d=new Float32Array(4*h1),v=new an,b=new pe;for(let l=0;l<h1;l++)d.set(Zi(l),4*l),v.expandByPoint(b.fromArray(d,4*l));return a.boundingBox=v.expandByVector(new pe(.036,.054,.021)),a.boundingSphere=a.boundingBox.getBoundingSphere(new on),a.setAttribute("socket",new p0(d,4)),a.instanceCount=h1,a}function _r(e,t){const a=Hr(),d=new Pt({glslVersion:Sn,uniforms:t,vertexShader:`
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
   }`}),v=new Ce(a,d);return v.name="Hall 4 · DANCO export array",v.matrixAutoUpdate=!1,v.visible=!1,e.add(v),v}const{sin:Be,cos:Ge,PI:bn}=Math,vo=bn*2,w0=(...e)=>new pe(...e),_a={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],silk:[10,"ebcf99"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},Wr=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function Wa(e,t,a=0){const d=e?.244*t:.042+.159*t;if(!e)return[d,.0028+.08*d,0];if(e<0)return[d,-.0028,0];const v=-.119*a,b=Qo.pivot[0]*.001,l=Qo.pivot[1]*.001,i=d-b,n=.0028+.08*d-l;return[b+Ge(v)*i-Be(v)*n,l+Be(v)*i+Ge(v)*n,0]}function Gr(e,t){const a=[];let d=0;function v(s,o,u=1){a.push({name:s,mat:_a[s]||en[s],gain:u,g:o,o:{}})}function b(s,o,u,m,w,k,z,S=0,L=1){v(s,new jt(1,14,9).scale(w,k,z).rotateZ(S).translate(o,u,m),L)}function l(s,o,u,m,w){v(s,new ot(u,m,w,32).translate(0,o,0))}function i(s,o,u,m,w=m){const k=w0(...o),z=w0(...u),S=z.clone().sub(k),L=k.add(z).multiplyScalar(.5),O=new ot(w,m,S.length(),8);O.applyQuaternion(new Kt().setFromUnitVectors(w0(0,1,0),S.normalize())),v(s,O.translate(L.x,L.y,L.z))}function n(s,o,u,m=11){const w=new H0(o.map(k=>w0(...k)));v(s,new tn(w,m,u,5))}function h(s,o,u,m){v(s,new S0(u,m,6,36).rotateX(bn/2).translate(0,o,0))}const{form:f,id:g}=t,p=f==="broth",r=f==="bread",y=g==="bun"||g==="rieu";if(e==="bowl"){v("porcelain",new Q1(Wr.map(s=>new Hn(...s)),40),1.32),h("jade",.039,.109,.0032),h("rim",.05,.112,.0021),h("jade",-.045,.052,.0035);for(let s=0;s<22;s++){const o=s*vo/22;for(const u of[-1,1]){const m=new jt(1,6,4).scale(.004,.014,.0015);m.rotateZ(.5*u).rotateX(.31).translate(.0055*u,.016,.104).rotateY(o),v(s%3?"jade":"rim",m)}}if(l(p?y?"chilli":"soup":"milk",.024,.101,.096,.014),p)for(let s=0;s<19;s++){const o=[];for(let u=0;u<=10;u++){const m=.04+.017*Be(u*.85+s*.49),w=u*.57+s*.78;o.push([Ge(w)*m+.011*Ge(s),.032+.005*Be(u+s),Be(w)*m+.019*Be(s)])}n("milk",o,.002,24)}else{for(let s=0;s<80;s++){const o=s*2.399,u=.081*Math.sqrt(s/80);b(g==="xoi"&&s%3?"yellow":"milk",Be(o)*u,.034+.009*Ge(u*14),u*Ge(o),.009,.004,.005,Be(s))}g!=="xoi"&&(b("porcelain",.038,.046,-.014,.047,.009,.049),b("yellow",.04,.053,-.017,.02,.013,.019))}if(g==="pho"||g==="bun"){for(let s=0;s<5;s++){const o=s*.453-.36,u=s*2.71,m=(S,L,O)=>{const V=.0045*Be(S*190+u)+.0019*Ge(O*307+u);return w0(S,.038+.0015*s+L+V+O*.32,.064+O).applyAxisAngle(w0(0,1,0),o-1.38)},w=new jt(1,16,8).scale(.026,.0035,.013),k=w.attributes.position;for(let S=0;S<k.count;S++){const L=m(k.getX(S),k.getY(S),k.getZ(S));k.setXYZ(S,L.x,L.y,L.z)}w.computeVertexNormals(),v("brisket",w,.94+.09*(s%3));const z=[];for(let S=-6;S<=6;S++){const L=S/7;z.push(m(.026*L,.0013,.012*Math.sqrt(1-L*L)).toArray())}n("marrow",z,.00128,12)}for(let s=0;s<5;s++){const o=s*2.39;v("onion",new S0(.0055,.00115,5,14).rotateX(1.31+.39*Ge(o)).rotateZ(.19*Be(o)).translate(.04*Ge(o),.041+.002*Be(o),.04*Be(o)))}for(let s=0;s<3;s++)v(s===1?"herb":"basil",new jt(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(s*.84-.78).translate(.04,.04,-.029))}else for(let s=0;s<6;s++){const o=s*.43-.28;b(g==="ca"?"cut":g==="rieu"?"shrimp":g==="meal"||g==="xoi"?"mustard":"pork",-.049*Ge(o),.046,.06*Be(o),.02,.007,.015,s*.52,1.23)}for(let s=0;s<26;s++){const o=s*13.21,u=.053+.03*Be(s*4.33);b(s%7===0?"red":s%2?"cuke":"herb",u*Ge(o),(p?.038:.054)+.004*Be(s*3.7),u*Be(o),.003,.002,s%3?.005:.011,s*1.76)}if(p)for(let s=0;s<9;s++){const o=s*.31;b("chilli",Ge(o)*.082,.032,Be(o)*.082,.005,.001,.005)}}else if(e==="sticks"){const s=p?2:1;for(let o=0;o<s;o++){const u=p?2*o-1:0;u>0&&(d=a.reduce((S,L)=>S+L.g.attributes.position.count,0));const m=S=>Wa(u,S),w=m(0),k=m(.831),z=m(1);i(p?"cardboard":"metal",w,k,.0022,.0042),i(p?"maroon":"brass",k,z,.0042,.0047),p&&i("rim",k,m(.867),.0046)}if(!p){i("metal",[.03,4e-4,0],Wa(0,0),.0033,.0022);const o=new jt(1,24,12).scale(.024,.0012,.016),u=o.attributes.position;for(let m=0;m<u.count;m++){const w=u.getX(m),k=u.getZ(m);u.setY(m,u.getY(m)+.006*((w/.024)**2+(k/.016)**2))}o.rotateZ(-.147).translate(.009,-.001,0).computeVertexNormals(),v("metal",o)}}else if(e==="mouthful"){if(p)for(let s=0;s<6;s++)n(s%2?"milk":"silk",[[0,0,0],[0,-.08,0]],.0017,24);else b("milk",.006,.006,0,.017,.007,.013,-.147),b(g==="tam"?"pork":"yellow",.006,.013,0,.009,.005,.007,-.147);p||b("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(e==="cup"){l("mug",-.033,.044,.033,.087),h("rim",-.074,.032,.002),h("ivory",.009,.044,.0024);for(let s=0;s<26;s++){const o=s*vo/26;i("jade",[.033*Be(o),-.066,.033*Ge(o)],[.044*Be(o),.009,.044*Ge(o)],.0012)}h("metal",.075,.047,.002),v("jade",new ot(.047,.044,.065,36,1,!0).translate(0,.042,0)),h("ivory",.02,.045,.0015);for(let s=0;s<4;s++){const o=s*bn/2;i("metal",[.043*Be(o),.01,.043*Ge(o)],[.047*Be(o),.075,.047*Ge(o)],.001)}n("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(e==="liquid"){l(g==="lime"?"cuke":g,.035,.046,.043,.066),g==="coffee"&&h("cut",.063,.044,.002);for(let s=0;s<6;s++){const o=s*vo/6;v("ice",new xt(.018,.017,.019).rotateZ(.51*s).rotateX(o).translate(.026*Ge(o),.069,.026*Be(o)))}g==="lime"&&b("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(e==="wrap"){if(r){b("crust",0,.014,-.109,.042,.027,.116,0,1.48),b("crust",0,-.023,-.107,.041,.018,.112,0,1.18),b("cut",0,-.011,-.108,.044,.007,.11);for(let u=0;u<5;u++){const m=-.021-.036*u;b("pork",.002,-.006,m,.044,.008,.021,.06*u),b("cuke",.017,.003,m,.028,.004,.024,-.18),b("shrimp",-.02,0,m,.023,.005,.019,.2),b("cut",.002,.037-.017*((u-2)/2)**2,m-.016,.029,.003,.006);for(const w of[-1,1])b("herb",w*.041,.004,m,.014,.004,.012,w*.53)}}else{b("milk",0,0,-.069,.027,.024,.075);for(let u=0;u<4;u++){const m=-.018-u*.029;b("shrimp",-.006,.012,m,.02,.013,.012),b("cuke",.016,-.006,m,.012,.015,.016),b("herb",.001,.001,m,.012,.023,.016)}}const s=r?.045:.029,o=r?.175:.116;v("paper",new ot(s+.002,s-.002,r?.112:.072,22,1,!0).rotateX(bn/2).translate(0,0,-o),.79),b("chalk",0,0,r?-.231:-.152,s*.96,s*.95,.007,0,.83);for(const[u,m,w]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])v(w,new ot(s+.0029,s+.0025,m,23,1,!0).rotateX(bn/2).translate(0,0,-o*u));for(let u=0;u<4;u++)for(const m of[-1,1]){const w=m*.54+u*.098;b("maroon",s*Be(w),s*Ge(w),-o,.003,.002,.012,-w)}}else if(e==="quilt"){const s=new nn(1,1,48,44);v("maroon",s,1.52)}const x=W0({parts:a})[0][1];if(e==="mouthful"&&p&&(x.attributes.position.setUsage(zt),x.attributes.normal.setUsage(zt)),d){const{position:s,normal:o}=x.attributes;x.userData.pick={upper:d,xyz:s.array.slice(d*3),normals:o.array.slice(d*3)},s.setUsage(zt),o.setUsage(zt)}const c=x.attributes.params;for(let s=0;s<c.count;s++)c.setX(s,-3);if(e==="quilt"){const s=x.attributes.tint;for(let o=0;o<c.count;o++){const u=o%49,m=Math.floor(o/49),w=m===0||m===3||u===2||u===46,z=m===2&&u%3===1?[7,"b2754b"]:w?_a.vermilion:en.maroon,S=1.48+.11*Ge(u*bn/3)*Ge(m*bn/3)+.09*Be(u*3.3+m*4.87),L=new ft("#"+z[1]).multiplyScalar(S);s.setXYZ(o,L.r,L.g,L.b)}}for(const s of a)s.g.dispose();return x}function Xr(e,t){if(e.userData.taken===t.taken)return;const{position:a}=e.attributes;if(!e.userData.tip){const v=e.userData.tip=[],b=t.form==="bread",l=b?.044:.028;for(let i=0;i<a.count;i++){const n=a.getZ(i),h=a.getX(i)/l,f=a.getY(i)/l,g=U0((n+(b?.108:.077))/(b?.101:.071));if(g<=0)continue;const p=1-.23*Math.min(1,h*h+.43*f*f);v.push(i,n,g*p)}}const d=e.userData.tip;for(let v=0;v<d.length;v+=3)a.setZ(d[v],d[v+1]-d[v+2]*t.taken);a.needsUpdate=!0,e.computeVertexNormals(),e.userData.taken=t.taken}function $r(e,t){const{position:a,normal:d}=e.attributes,{upper:v,xyz:b,normals:l}=e.userData.pick;if(e.userData.opening===t)return;e.userData.opening=t;const i=-.119*t,n=Ge(i),h=Be(i),f=Qo.pivot[0]*.001,g=Qo.pivot[1]*.001;for(let p=0;p<b.length;p+=3){const r=v+p/3,y=b[p]-f,x=b[p+1]-g;a.setXY(r,f+n*y-h*x,g+h*y+n*x),d.setXY(r,n*l[p]-h*l[p+1],h*l[p]+n*l[p+1])}a.needsUpdate=d.needsUpdate=!0}function Yr(e,t){var y;const{position:a}=e.attributes,{t:d,fall:v,swallow:b,lipDelta:l}=t,i=Math.max(0,v.y-.028),n=(y=e.userData).pts??(y.pts=Array.from({length:25},()=>w0())),h=w0(),f=w0(),g=w0(),p=b>0,r=p?l.length():0;for(let x=0;x<6;x++){const c=x*2.373+(d>2.1?.86:0),s=(.078+.029*x)*(1-b),o=Math.min(s,i+.012),u=U0((i-s+.01)*23),m=(x-2.5)*.0022,w=U0(i*11),k=t.pickup;for(let z=0;z<=24;z++){const S=(z-3)/21,L=Math.abs(S)*(S<0?.1*(1-b):o),O=r>1e-7?Math.max(0,1-L/r):0,V=Math.max(0,L-r),M=o>.001?V/o:0,I=(1-u)*M*M,D=U0(M*4)*(.003+.006*u)*w,W=-v.x*I*.46+.018*M*u*Be(8*d+c*.24),B=-v.z*I-.02*M*u*Be(d*11+c*.165),q=l.x*O+m+W+D*Be(12*M+c+3*d),F=l.y*O+.002-V,E=l.z*O+B+.0038*Math.tanh(21*S)+D*Ge(9*M-c+3*d),G=n[z].set(q,F,E);if(G.y+v.y<.073){const Q=Math.hypot(q+v.x,E+v.z),P=.074+.033*U0((G.y+v.y-.024)*20);Q>P&&(G.x=P*(q+v.x)/Q-v.x,G.z=P*(E+v.z)/Q-v.z)}}for(let z=0;z<=24;z++){h.copy(n[Math.min(z+1,24)]).sub(n[Math.max(0,z-1)]).normalize(),f.set(0,h.z,-h.y).normalize(),g.crossVectors(h,f);const S=.00152*k*(z===0||z===24?.42:1);for(let L=0;L<6;L++){const O=S*Ge(L*vo/5),V=S*Be(L*vo/5),M=n[z];a.setXYZ(x*150+z*6+L,M.x+O*f.x+V*g.x,M.y+O*f.y+V*g.y,M.z+O*f.z+V*g.z)}}}a.needsUpdate=!0,e.computeVertexNormals()}function Zr(e,t,a){const{position:d}=e.attributes;for(let v=0;v<d.count;v++){const b=v%49/48,l=1-Math.floor(v/49)/44,i=-.51+b*1.17,n=-.983+l*(1.067+t)+.01*Ge(22*b)-l*l*.093*U0((-i-.1)*5),h=.017*Be(35*b-2*l)+.009*Ge(21*b+11*l)+.007*Be(45*b+14*l),f=1-U0((Math.abs(i-.015)-.124)*3.78),g=.077*Math.exp(-((n+.817)**2)*112),p=.121*Math.exp(-((n+.406+.16*i)**2)*36),r=.034*U0((l-.89)*14),y=.034*Math.sin(2.75*a)*Math.max(0,n),c=-.071-.055*U0((-n-.35)*2.2)+f*(.289+p+g+y)+h+r-1.62*Math.max(0,-n-.934,-i-.416);d.setXYZ(v,i,c,n)}d.needsUpdate=!0,e.computeVertexNormals()}const U0=e=>Math.max(0,Math.min(1,e))**2*(3-2*Math.max(0,Math.min(1,e)));function Kr(e,t){const a=new Map;let d;return function(b){if(d!==b){for(const l of a.values())e.remove(l),l.geometry.dispose();a.clear(),d=b}if(b)for(const[l,i]of Object.entries(b.tools)){let n=a.get(l);n||(n=new Ce(Gr(l,b),t),n.name="Lan · "+l,n.matrixAutoUpdate=!1,n.frustumCulled=!1,e.add(n),a.set(l,n)),l==="quilt"&&Zr(n.geometry,b.pull,b.t),l==="wrap"&&Xr(n.geometry,b),l==="sticks"&&b.form==="broth"&&$r(n.geometry,b.open),n.visible=l!=="mouthful"||b.swallow<.999,l==="mouthful"&&b.form==="broth"&&(n.visible=b.pickup>.001,n.visible&&Yr(n.geometry,b)),n.matrix.copy(i),n.matrixWorldNeedsUpdate=!0}}}function Qr(e){const t=e.filter(n=>n[0]==="skyLamp").map(([,n,h,f,g])=>new a0(n,h,f,g)),a=Array.from({length:10},()=>new a0),d=new Float32Array(a.length),{sin:v,cos:b}=Math;function l(n,h,f,g,p,r,y){if(y>=d[h-1])return;let x=h-1;for(;x>n&&y<d[x-1];)a[x].copy(a[x-1]),d[x]=d[x-1],x--;d[x]=y,a[x].set(f,g,p,r)}function i(n){if(!(n!=null&&n.sky)||n.y<10){if(a[0].w!==0)for(const p of a)p.set(0,0,0,0);return}d.fill(1/0);const h=-v(n.yaw),f=-b(n.yaw);for(const p of t){const r=p.x-n.x-4*h,y=p.z-n.z-4*f;l(0,4,p.x,p.y,p.z,p.w,r*r+y*y)}const g=n.pedal?.86:.59;a[4].set(n.x+h*g,n.y+(n.pedal?.765:.986),n.z+f*g,10+n.yaw+n.bar),d[4]=0;for(const p of n.traffic){if(!p.visible)continue;const r=p.x-n.x,y=p.z-n.z,x=r*h+y*f;if(x<-6)continue;const c=p.yaw+p.bar;l(5,10,p.x-.645*v(c),p.y+.94,p.z-.645*b(c),(p.electric?10:-10)+c,r*r+y*y+Math.max(0,-x)*16)}for(let p=0;p<a.length;p++)d[p]===1/0&&a[p].set(0,0,0,0)}return{data:a,update:i}}const Jr={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},e2=e=>e>=288?4:0,Bs=e=>e==="nine-court"?"maze":e.startsWith("ident-")?e.slice(6):null;function t2(e,t=4){const a=[],d=new Float32Array(t*4),v=new Float32Array(t*4),b=new Float32Array(t*4);for(const[h,f,g,p,r=0]of e){const y=h.startsWith("skyway-")&&h.endsWith("-bay"),x=y?[.51,.84,1]:Jr[Bs(h)];if(!x||!(g>0&&p>0))continue;const[c,s,o]=f,u=Math.sin(r),m=Math.cos(r),w=a.find(S=>!S.both&&S.rgb===x&&S.w===g&&S.h===p&&S.nx*u+S.nz*m<-.999&&Math.hypot(S.x-c,S.y-s,S.z-o)<.24);if(w){w.both=!0,w.x=.5*(c+w.x),w.y=.5*(s+w.y),w.z=.5*(o+w.z);continue}const k=Math.min(8.5,(y?9.8:3.05)*g*p),z=Math.min(6.4,2.05+1.6*Math.sqrt(g*p));a.push({x:c,y:s,z:o,w:g,h:p,nx:u,nz:m,rgb:x,power:k,invReach:1/(z*z),both:!1})}const l=new Int32Array(t+1),i=new Float64Array(t+1);function n(h,f){if(!t)return 0;const g=f===0?Math.min(3,t):t;i.fill(196);for(let y=0;y<a.length;y++){const x=a[y],c=(x.x-h.x)**2+(x.y-h.y)**2+(x.z-h.z)**2;if(c>=i[g])continue;let s=g;for(;s&&i[s-1]>c;)i[s]=i[s-1],l[s]=l[s-1],s--;i[s]=c,l[s]=y}let p=0;const r=Math.sqrt(i[g]);for(;p<g&&i[p]<i[g];p++){const y=a[l[p]],x=p*4,c=Math.min(1,(r-Math.sqrt(i[p]))/1.9),s=y.power*c*c*(3-2*c);d[x]=y.x,d[x+1]=y.y,d[x+2]=y.z,d[x+3]=y.invReach,v[x]=y.nx,v[x+1]=y.nz,v[x+2]=(y.both?-.5:.5)*y.w,v[x+3]=.5*y.h,b[x]=y.rgb[0]*s,b[x+1]=y.rgb[1]*s,b[x+2]=y.rgb[2]*s,b[x+3]=.13+.305*y.w*y.h}return p}return{centers:d,panels:v,watts:b,update:n}}function n2(e){let t=903846;const a=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,d=(n,h,f,g,p,r,y=1,x=a())=>e(n,h,f,g,p,r,y,x);function v(n,h,f,g,p,r,y,x){const c=n-g*.32,s=f+p*.235;if(r%3!==1){const m=1.72+y*.57;for(const w of[-1,1])d(c+w*.46,h+.638,s,.095,.649,.147),d(c+w*.46,h+.945,s,.136,.121,m);d(c,h+1.434,s,1.027,.946,m,2,y),d(c,h+1.922,s,1.102,.051,m+.057,1,y),d(c-.58,h+.99,s+m*.32,.062,1.38,.062,1,.92)}if(r%5===1||r%7===3){for(const m of[-1.04,1.04])for(const w of[-2.32,-1.52])d(n+m,h+1.292,f+w,.072,1.919,.069);d(n,h+2.256,f-1.927,2.63,.1,1.314,10,y)}const o=Math.min(7,Math.floor((h-.45)/2.781)),u=r%2?1:-1;x(u*2.74,h*.5,.452,.077,h,.073,1,.32);for(let m=0;m<o;m++){const w=h-.91-m*2.781;x(0,w-1.18,.134,5.981,.735,.175,1,y),x(0,w-.79,.246,6.02,.101,.302,1,.23),a()<.29&&x(1.47*u,w+.535,.403,2.32,.48,.06,15,a()),a()<.49&&x(2.54*u,w-.562,.468,.455,.097,.083,1,.21)}}function b(n,h,f,g,p,r){const y=n<0?1:-1,x=h<0?1:-1,c=n+y*(f*.5+.055),s=h+x*(g*.5+.055),o=Math.round(n/10.65),u=Math.round(h/10.65);p>45&&(o===-10&&u===0||o===11&&u===2||o===0&&u===8||o===3&&u===-8||o===7&&u===8)&&l(n-1.19,p+4.34,h-.77,Math.abs(n)>100);const m=p>39?6:3;if(r<.4){d(n-f*.157,p*.5,s,f*.214,p,.193,15,r),d(c,p*.5,h-g*.23,.165,p,g*.15,1,r);for(let w=m;w<p/2.81-1;w+=5)d(n,w*2.81+.2,h,f+.245,.302,g+.245,1,r)}else if(r<.69){const w=p*.77;d(c,w/2,h+g*.14,.427,w,g*.39,15,r),d(n+f*.27,p*.55,s,.4,p*.92,.222,1,r),p>30&&d(n+f*.28,p*.817,s+x*.116,.126,p*.329,.048,5,r)}else d(n,p*.62,h,f+.098,1.415,g+.1,15,r),p>29&&d(c,p*.51,h-g*.343,.199,p*1.03,.396,1,r)}function l(n,h,f,g){function p(r,y,x,c,s,o=14){g?d(n,h+y,f+r,s,c,x,o,.67):d(n+r,h+y,f,x,c,s,o,.67)}p(0,7,1.16,14,1.16),p(0,14,2.15,.52,2.05,1),p(5.8,14.87,23.3,1.184,1.26),p(-4.51,13.49,2.29,1.7,1.54,1),p(1.28,13.26,1.76,1.95,1.63,15),p(0,17.04,.607,3.44,.553),p(0,18.89,.23,.306,.21,3),p(17.37,15.566,.23,.25,.21,3),p(11.5,14.18,1.195,.291,1.49,1),p(11.5,11.35,.067,5.48,.063,1),p(11.5,8.423,.38,.46,.38,1)}function i(){const n=[[-3,-8],[6,-8],[-5,8],[1,8],[-8,2],[8,-2],[8,5]];for(let h=-8;h<=8;h++)for(let f=-8;f<=8;f++){if(Math.max(Math.abs(h),Math.abs(f))!==8)continue;const g=n.some(([o,u])=>o===h&&u===f);if(!g&&a()<.159)continue;const p=a(),r=12+19.85*h+(a()-.5)*2.3,y=18.88*f+(a()-.5)*2.1,x=11.3+a()*4.1,c=10.21+a()*4.37,s=g?89+a()*38:37+a()*43;if(g&&p<.59){for(const o of[-1,1]){const u=r+o*x*.31,m=s*(o<0?1:.874);d(u,m*.5-3,y,x*.495,m+6,c,0,p),d(u,m+1.22,y,x*.412,2.44,c*.941,15,p),d(u,m+2.531,y,x*.441,.215,c*.95,5,p),d(u,m+6.12,y,.32,7.15,.32),d(u,m+9.91,y,.369,.46,.352,3)}for(const o of[.47,.779])d(r,s*o,y,x*.19,3.8,c*.71,0,.97),d(r,s*o+1.87,y,x*.196,.159,c*.725,5,p)}else{const o=g||p>.53,u=o?.66:1;d(r,s*.5-3,y,x,s+6,c,o?12:0,p),d(r,s+1.784,y,x*u*.97,3.568,c*u*.94,15,p),(p>.48||g)&&d(r,s+3.71,y,x*u,.284,c*u,5,p),g?(d(r,s+7.708,y,x*.461,8,c*.481,12,p),d(r,s+17.658,y,.96,11.9,.961,14,p),d(r,s+24.12,y,.57,1.06,.57,3)):p<.183&&l(r,s+3.56,y,h%2===0)}}}return{home:v,service:b,distant:i}}const Nn=2*Math.PI,B0=(e,t,a)=>new pe(e,t,a),C1=(e,t,a,d)=>B0(e.x+t,e.y+a,e.z+d),Lt=(e,t,a,d)=>C1(e,a*Math.cos(t),d,a*Math.sin(t)),o2=[["Hẻm 12",.402,[[18.971,7.781,.87],[19.442,2.518,3.16],[15.034,7.331,2.28],[14.809,-3.758,3.21],[14.749,-12.09,2.97],[19.017,-13.68,2.81],[15.543,-10.91,2.31]]],...Mi.map(([e,t,a,d],v)=>[a>0?"Cát Lái · bờ sông":"Biên Hòa",d,zi[v].map(([b,l])=>[e+a*Pi,t+b,l-zs.ground-Ps])])];function a2(e,t){const[,a,d]=e,v=[],b=[],l=[],i=[],n=s=>Math.round(127*Math.min(1,Math.max(-1,s)));function h(s,o,u,m,w,k){v.push(s.x,s.y,s.z),b.push(n(o.x),n(o.y),n(o.z)),l.push(n(u),n(m),n(w),n(k))}const f=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,g=()=>f()-.5;let p=0;function r(s,o,u){let m=B0(1,0,0);for(let w=0;w<s.length;w++){const k=s[Math.min(w+1,s.length-1)].clone().sub(s[Math.max(0,w-1)]).normalize();Math.abs(k.dot(m))>.99&&(m=B0(0,0,1));const z=k.clone().cross(m).normalize();m=z.clone().cross(k).normalize();for(let S=0;S<u;S++){const L=Nn*S/u,O=m.clone().multiplyScalar(Math.cos(L)).addScaledVector(z,Math.sin(L)),V=o[w]*(1+.054*Math.cos(5*L+w*.31)+.066*p*Math.sin(3*L+w*.65)),M=s[w].clone().addScaledVector(O,V),I=v.length/3;if(h(M,O,Math.sin(L),Math.cos(L),-.68-.32*p,Math.min(.87,.26+(M.y-a)*.61)),w){const D=S+1===u?I+1-u:I+1;i.push(I-u,D-u,I,D-u,D,I)}}}}function y(s,o){const u=B0(0,1,0),m=12,w=Math.min(.37+.093*p,Math.abs(s.x+13.59)-.058);for(let k=0;k<m;k++){const z=o+k*Nn/m,S=z+Nn/m,L=Lt(B0(0,0,0),(z+S)*.5,1,0),O=v.length/3;h(C1(s,0,.035,0),u,0,0,-.21,.24),h(Lt(s,z,w-.036,.014),u,0,0,-.21,.82),h(Lt(s,S,w-.036,.014),u,0,0,-.21,.82),i.push(O,O+1,O+2);const V=.78+.19*Math.cos(k*7.79+p),M=.041+.013*Math.sin(z*7+.7);for(const I of[z+.009,S-.009]){const D=v.length/3;if(h(Lt(s,I,w-.061,.006),L.clone().negate(),0,0,-.45,.31),h(Lt(s,I,w-.054,M),u,0,0,-.45,V),h(Lt(s,I,w-.007,M+.007),u,0,0,-.45,V),h(Lt(s,I,w,.002),L,0,0,-.45,.32),I>z+.02)for(let W=D;W<D+3;W++)i.push(W-4,W,W+1,W+1,W-3,W-4)}}}function x(s,o,u,m,w,k){const z=Math.cos(o),S=Math.sin(o),L=v.length/3,O=u*(.17+.12*f()),V=g()*.86,M=B0(-m*z,1,-m*S).normalize(),I=B0(-S,0,z);h(s,M,0,0,w,k*.61);for(let D=-1;D<=1;D++){const W=Lt(s,o,u*(.47+.11*g()),u*(.49*m+.16)+O*(D*V+.21*Math.abs(D))),B=M.clone().addScaledVector(I,-V-.51*D).normalize();h(W.addScaledVector(I,O*D),B,D,.48,w,k)}h(Lt(s,o,u,u*m),M.addScaledVector(B0(z,0,S),.53).normalize(),0,1,w,k),i.push(L,L+1,L+2,L+1,L+4,L+2,L,L+2,L+3,L+2,L+4,L+3)}for(const[s,o,u]of d){const m=a>0,w=a<0;p=.5+.5*Math.sin(s*10.71+o*(w?2.82:0));const k=m?.031+p*.023:w?.116+p*.092:.143+p*.071,z=m?.64:w?2.14:2.23,S=B0(s,w?a+zs.ground+Ps-.018:a,o),L=Nn*f(),O=m?s>17?-.23:.23:w?s>0?-.46:.46:-.3,V=w?.55*g():m?.21*g():.6,M=[0,.064,.32,.56,.77,1].map(D=>C1(S,D*O+k*.23*g(),D*u,D*V+k*.23*g()));if(!w&&!m&&(M[1].x+=k*.33*Math.sin(L),M[2].z+=k*.36*Math.cos(L),y(S,L)),M.push(Lt(M[5],L,z*.144,.33*z)),r(M,[1.58,1.17,1,.92,.85,.79,.017].map(D=>k*D),m?6:10),!m)for(let D=0;D<5;D++){const W=D*2.4+L,B=k*(2.13+f());r([M[1],Lt(S,W,k*1.38,.069),Lt(S,W+.28,B*.83,.037),Lt(S,W+.31,B,-.016)],[k*.49,k*.46,k*.18,.006],5)}if(!m&&!w)for(let D=0;D<15;D++){const W=Lt(S,Nn*f(),k*1.29+f()*.125,.024);for(let B=0;B<6;B++)x(W,Nn*f(),.039+.11*f(),.13+1.4*f(),.55*f(),.49)}const I=m?6:9;for(let D=0;D<I;D++){const W=D/(I-1),B=2+3.44*W,q=M[Math.floor(B)].clone().lerp(M[Math.ceil(B)],B%1),F=L+D*2.39996+g()*.67,E=Math.sin(F+L*.53+o*.81),G=z*(.5+.47*f())*(1-.39*W)*(1+.29*E),Q=(K,j,N,H)=>{const J=Lt(K,j,N,H);if(w){const ne=Math.sign(s),T=(J.x-s)*ne;T>.12&&(J.x=s+ne*(.12+.17*Math.tanh((T-.12)/.17)))}return J},P=Q(q,F+g()*.86,G*.38,u*(.134+.092*g())),C=m?.39:Math.max(.33,2.14-P.y)+f()*.59+.24*E,Y=Q(P,F,G*.34,C),_=P.clone().lerp(q,.28),X=P.clone().lerp(Y,.24);r([q,_,X,Y],[k*.49,k*.34,k*.255,k*.135],m?4:6);for(const K of[-1,1]){const j=F+K*(.51+f()*.72),N=Q(Y,j,G*(.47+.17*K*E),z*(.11+.32*f()));r([Y,N],[k*.166,k*.067],4);const H=m?3:4,J=f()*.77+.14;for(let ne=0;ne<H;ne++){const T=Y.clone().lerp(N,(ne+1)/H),A=j+ne*2.4+g(),U=Q(T,A,z*(.13+.25*f()),z*(.04+.39*g()));r([T,U],[k*.061,.003],3);const R=m?7:14;for(let $=0;$<R;$++){const ae=($+.14)/R,te=T.clone().lerp(U,ae),ee=A+($%2?1:-1)*(1.68-ae*.95+g()*.86),Z=(m?.228:w?.425:.363)*(.46+.92*f())*(1+.135*E);x(te,ee,Z,g()*.96-.33*ae,J+g()*.26,.53+.23*W+.24*ae)}}}}}const c=new Ct;return c.setAttribute("position",new dt(v,3)),c.setAttribute("normal",new Wn(b,3,!0)),c.setAttribute("profile",new Wn(l,4,!0)),c.setIndex(i),c.computeBoundingBox(),c.computeBoundingSphere(),c}function s2(e,t,a){const d=new Pt({glslVersion:Sn,uniforms:t,side:P0,vertexShader:`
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
  ${Zo}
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
  }`}),v=a.filter(b=>b[0]==="canopy").map(b=>b.slice(1));for(const[b,l]of[["Cát Lái",0,v],...o2].entries()){if(!l[2].length)continue;const i=new Ce(a2(l,9087+b*17),d);i.name="Canopy · "+l[0],e.add(i)}}function i2(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=1536;const t=e.getContext("2d"),a=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[v,b]of a.entries())t.save(),t.translate(0,v*128),t.fillStyle=["#320f10","#042025","#041824","#211010"][v%4],t.fillRect(0,0,512,128),t.strokeStyle=t.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][v%4],t.lineWidth=4,t.strokeRect(5,6,502,116),t.font="800 76px Arial",t.textAlign="center",t.fillText(b,256,92,458),t.restore();const d=new ta(e);return d.anisotropy=4,d.colorSpace=na,d}function r2(e,t,a){s2(e,t,a);const d=[],v=[];let b=47178;const l=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,i=(c,s,o,u,m,w,k,z=l())=>{d.push(c,s,o,z),v.push(u,m,w,k)},n=n2(i);function h(c,s,o,u,m){const w=l();i(c,s+.17,o,u+.14,.34,m+.14,1,w),i(c+u*.24,s+.94,o-.48,u*.31,1.56,m*.44,1,w);for(let k=0;k<2;k++){const z=c+u*.21+(k-.5)*1.06;i(z,s+2.051,o+.09,.943,.665,.75,9),i(z,s+2.409,o+.09,.994,.057,.801,1,w)}if(w>.31){const k=c+u*.3,z=o-.8,S=2+4.3*w;i(k,s+S*.5+1.68,z,.089,S,.089,1),i(k+.06,s+S+1.42,z,1.53,.132,.11,1),i(k,s+S+1.75,z,.149,.21,.151,3,w)}w>.45&&(i(c,s+.668,o+m*.46,u*.76,.83,.39,4,w),i(c,s+.668,o-m*.46,u*.79,.83,.39,4,w))}function f(c,s,o,u){h(c,s,o,6.85,6.34);const m=u>=40,w=m?c>0?-1:1:o>0?-1:1,k=m?3.43:3.165,z=l();function S(O,V,M,I,D,W,B=1,q=z){const F=(k+M)*w;m?i(c+F,V,o-O*w,W,D,I,B,q):i(c+O*w,V,o+F,I,D,W,B,q)}n.home(c,s,o,6.85,6.34,u,z,S),i(c,s*.5,o,6.91,s,6.38,6,z);for(const O of[-1,1])S(2.98*O,s*.5,.32,.14,s,.15,2),S(3.04*O,s*.5,.18,.29,s,.34);const L=Math.min(7,Math.floor((s-.45)/2.781));for(let O=0;O<L;O++){const V=s-.91-O*2.781,M=l();if(S(0,V,.24,5.99,1.64,.22,7,M),S(0,V+.86,.39,6.1,.137,.82,1),M>.33){S(0,V-.57,.86,5.96,.116,.67,1),S(0,V-.13,1.14,5.91,.82,.035,8,M),S(0,V+.294,1.14,5.91,.057,.066);for(let I=-1;I<=1;I++)S(2.91*I,V-.13,1.14,.059,.87,.062);if(M>.61){const I=.57+1.52*(M*47.33%1);S((M>.82?-1:1)*I,V-.043,1.193,.54+.51*M,.674,.051,13,M)}}if(M<.48){const I=M<.25?1.67:-1.86;S(I,V+.23,.62,1.07,.61,.534,9,M),S(I,V-.099,.607,1.11,.066,.508,1,z),S(I+(I>0?.49:-.49),V-.375,.413,.049,.557,.061,1,z)}M>.69&&O>0&&S(-.94,V+.73,.75,3.59,.25,1.29,10,M)}if(u%4===1||u%7===2){const O=s<=24||z>.61,V=O?s+1.32:s-3.72,M=O?.3:1.43;for(const I of[-2.13,2.13])S(I,V-.35,M,.115,2.46,.17,1);S(0,V,M+.18,5.62,1.405,.24,11,((u*5+3)%12+.5)/12)}}let g=0;for(const[c,s,o,u]of a)c==="rimRoof"&&f(s,o,u,g++);function p(c,s,o,u,m,w=!1){const k=l(),z=m>39;if(i(c,m*.5-3,s,o,m+6,u,0,k),n.service(c,s,o,u,m,k),z||w){if(i(c+o*.37,m*.51,s,o*.35,m*1.05,u*.49,1,k),i(c,m+1.8,s,o*.86,3.96,u*.81,0,k),i(c,m+3.9,s,o*.9,.23,u*.84,k>.52?5:1,k),k>.46)for(const S of[-1,1])i(c+S*o*.415,m*.51,s-u*.505,.34,m*1.021,.39,1,k),i(c+S*o*.44,m*.51,s+u*.505,.39,m*1.021,.39,1,k);if(w){for(let S=0;S<3;S++){const L=.68-S*.16;i(c,m+7+S*5.99,s,o*L,6,u*L,0,k),i(c,m+10+S*5.99,s,o*L+.24,.25,u*L+.24,5,k)}i(c,m+27,s,.32,10,.32,1,k),i(c,m+32.3,s,.37,.46,.37,3,k)}else h(c,m+4,s,o*.78,u*.74)}else h(c,m,s,o,u)}for(let c=-10;c<=12;c++)for(let s=-10;s<=10;s++){const o=10.65*c+1.6*(l()-.5),u=10.65*s+1.7*(l()-.5);if(o>-81&&o<89&&u>-59&&u<60)continue;const m=Math.max(Math.abs(o-6)*.77,Math.abs(u)),w=m>79,k=w&&(c===2&&s===8||c===-10&&s===1||c===-1&&s===-9||c===9&&s===-8);if(!k&&w&&l()<.49)continue;const z=k?65:Math.floor((w?13:4)+(w?10:11)*l()**1.5)*2.81;p(o,u,6.2+3.7*l(),6.7+3.3*l(),z,k)}n.distant();const r=new Gn().copy(new xt);r.setAttribute("block",new p0(new Float32Array(d),4)),r.setAttribute("span",new p0(new Float32Array(v),4)),r.instanceCount=d.length/4;const y=new Pt({glslVersion:Sn,uniforms:{...t,roofPrint:{value:i2()}},vertexShader:`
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
   }`}),x=new Ce(r,y);return x.name="Saigon · Distant wards",x.frustumCulled=!1,x.renderOrder=2,e.add(x),x}const{sin:dn,cos:eo,hypot:Ga}=Math,Cs=[7,"e3ba88"],Xa=[9,"fff2dd"],$a=[12,"142326"],v1=[12,"ec4533"],Ya=[[7,"326669"],[7,"953832"],[7,"c6954a"],Cs,[7,"344464"]];function c2(){const t=new Float32Array(98304),a=new Int8Array(4*32768),d=new Uint8Array(4*32768),v=new Int8Array(4*32768),b=new ft,l=new xt,i=new Map,n=new Oe,h=new Ri,f=new pe(0,1,0),g=new pe,p=new Kt,r=new pe,y=new pe,x=new pe,c=new pe;let s=0;const o=T=>Math.round(255*Math.sqrt(Math.min(1,T/1.125)));function u(T,A,U,R,$,ae,te,ee,Z){const[se,ie,re=0]=typeof A=="string"?en[A]:A;b.set("#"+ie);const oe=o(b.r),he=o(b.g),ve=o(b.b);n.compose(x.set(U,R,$),p,c.set(ae,te,ee)),h.getNormalMatrix(n);const{position:ye,normal:je}=T.attributes;for(let be=0;be<T.groups.length;be++){if(!(Z&1<<be))continue;const{start:Ie,count:Xe}=T.groups[be];if(s+Xe>32768)throw Error("Alley detail exceeds geometry budget");for(let He=Ie;He<Ie+Xe;He++){const Ut=T.index.array[He];r.fromBufferAttribute(ye,Ut).applyMatrix4(n),y.fromBufferAttribute(je,Ut).applyNormalMatrix(h);const De=4*s;t[s*3]=r.x,t[s*3+1]=r.y,t[s*3+2]=r.z,a[De]=Math.round(127*y.x),a[De+1]=Math.round(127*y.y),a[De+2]=Math.round(127*y.z),d[De]=oe,d[De+1]=he,d[De+2]=ve,d[De+3]=se,v[De]=v[De+1]=v[De+3]=-1,v[De+2]=Math.round(100*re),s++}}}const m=1,w=2,k=4,z=8,S=16,L=32,O=S|L,V=63;function M(T,A,U,R,$,ae,te,ee=0,Z=V){p.setFromAxisAngle(g.set(1,0,0),ee),u(l,T,A,U,R,$,ae,te,Z)}function I(T,[A,U,R],[$,ae,te],ee,Z=8,se=1,ie=7){const re=Z+":"+se;i.has(re)||i.set(re,new ot(se,1,1,Z)),g.set($-A,ae-U,te-R);const oe=g.length();p.setFromUnitVectors(f,g.normalize()),u(i.get(re),T,($+A)/2,(ae+U)/2,(te+R)/2,ee,oe,ee,ie)}const D=(T,A,U,R,$,ae,te,ee)=>I(T,[A,U,R],[A,U+ae,R],$,te,ee);function W(T,A,U,R,$){const ae=(te,ee,Z,se,ie=18)=>I(te,[T+ee,A,U],[T+ee+se,A,U],R*Z,ie,1,3);ae("black",0,1,.012),ae("brass",.011,.93,.005),ae(Xa,.015,.84,.003);for(let te=-6;te<=6;te++){const ee=te*.36;M(te>4?v1:$a,T+.019,A+.7*R*eo(ee),U+.7*R*dn(ee),.003,R*(te%2?.148:.225),R*.047,ee,V^w)}M(v1,T+.022,A+R*.25*eo($),U+R*.25*dn($),.004,R*.8,R*.061,$),ae("black",.02,.097,.006,8)}for(let T=0;T<4;T++){const A=-13.622+8.847*T,U=15.295;M("rust",U-.091,1.903,A,.214,.022,.378),M("black",U,1.692,A,.009,.335,.276),M(T%2?"cream":"bluePaint",U+.006,1.692,A,.009,.324,.264),W(U+.01,1.736,A,.096,[.45,-1.27,1.52,-.52][T]),M("black",U+.012,1.588,A,.008,.064,.191);for(let R=-2;R<=2;R++)M(R===2?v1:"ivory",U+.017,1.588,A+.032*R,.004,.038,.023),M("black",U+.02,1.59+.006*dn(R*4+T),A+.032*R,.003,.005,.014);for(const R of[-1,1])I("metal",[U-.019,1.522,A+R*.142],[U-.019,1.599,A+R*.142],.013),M("metal",U+.003,1.47,A+R*.079,.011,.036,.077),I("black",[U-.087,1.416,A+R*.051],[U-.087,1.365,A+R*.051],.026,6),I(R===1?"copper":"rubber",[U-.087,1.371,A+R*.051],[U-.165,1.26,A+R*.038],.011,5);D("metal",15.097,1.236,A,.1,.037,10),D("metal",15.097,1.986,A,.1,.037,10)}for(const T of[-12.29,-6.3,-1.127,4.186,13.033]){I("metal",[15.683,2.742,T-1.698],[15.683,2.742,T+1.698],.021,8);for(let U=-5;U<=5;U++){const R=T+.306*U,$=(U+5)%3?"maroon":Cs,ae=.012*dn(U+T),te=U===5?S:U===-5?L:0;M($,15.683+.018,2.673+ae,R,.015,.16-2*ae,.306,0,m|w|te);for(const ee of[-1,1]){const Z=.027+ae,se=ee*Math.atan2(Z,.152),ie=Ga(.152,Z);M($,15.683+.018,2.595+ae*2-Z*.5,R+ee*.076,.015,.075,ie,se,m|w|z|(ee*U===5?te:0)),M("linen",15.683+.027,2.563+ae*2-Z*.5,R+ee*.076,.004,.01,ie,se,m)}}}const B=1.2445,q=14.708,F=5.324;M("rubber",q,B+.014,F,.229,.028,.307),M("green",q,B+.049,F,.212,.049,.284),M("green",q,B+.133,F,.158,.174,.158),I("paint",[q-.083,B+.182,F],[q+.081,B+.182,F],.129,20),W(q+.08,B+.182,F,.12,-2.14),D("brass",q,B+.301,F,.03,.031),D("metal",q,B+.33,F,.084,.051,18,1.64),D("black",q,B+.38,F,.129,.002,18),D("metal",q,B+.382,F,.112,.001,18);for(let T=0;T<3;T++){const A=13.428+.206*T,U=14.708-.038*eo(T*2);D(Xa,U,B,A,.084,.013,12),D("cream",U,B+.013,A,.045,.077,12,.91),D("oil",U,B+.09,A,.037,.02,12),D("metal",U,B+.11,A,.065,.006,14),D(T===2?"copper":"metal",U,B+.116,A,.048,.063,14),D("brass",U,B+.179,A,.054,.008,14),D("black",U,B+.187,A,.017,.014),M("metal",U+.066,B+.162,A,.048,.008,.022)}for(const T of[-1,1]){for(let A=0;A<5;A++){const U=-1.127+T*(.789+.024*dn(9*A)),R=14.681+.011*eo(A);M(Ya[A],R,B+.03+.06*A,U,.283,.06,.522),M("navy",R+.141,B+.032+.06*A,U,.004,.009,.479),M("linen",R+.145,B+.03+.06*A,U+.138*T,.005,.06,.033)}for(let A=0;A<3;A++){const U=14.695+.041*dn(A*4),R=-1.127+T*(.114+A*.134);D("wood",U,B,R,.027,.181,8),D(Ya[T+1+A],U,B+.006,R,.056,.129+.017*A,10,.74)}}for(const[T,A]of[[-10,"bluePaint"],[0,"maroon"],[10,"cream"]]){const U=T===0?.59:1,R=T+(T===0?2.452:2.216),$=(te,ee,Z,se,ie,re,oe=0)=>M(te,ee,Z,R+oe*U,se,ie,re*U,0,V^m);$("rust",19.973,1.745,.064,.473,.358),$("black",19.929,1.746,.047,.443,.324),$(A,19.891,1.746,.046,.438,.307),$("metal",19.925,1.989,.15,.022,.389),$("black",19.863,1.851,.014,.141,.256);for(let te=-2;te<=2;te++)$("metal",19.854,1.851+.026*te,.008,.009,.216);for(let te=0;te<3;te++){const ee=1.705-.067*te,Z=R-.092*U;I("brass",[19.872,ee,Z],[19.847,ee,Z],.026,6,1,3),I("ivory",[19.848,ee,Z],[19.838,ee,Z],.017,6,1,3),$("midnight",19.861,ee,.018,.052,.179,.035),$("paper",19.851,ee,.005,.04,.161,.035),$("black",19.847,ee,.004,.006,.087+.019*te,.051-.006*te)}const ae=T===-10?2.326:2.714;I("metal",[19.959,1.992,R],[19.959,ae-.07,R],.018,6),I("metal",[19.959,ae-.079,R],[19.959,ae+.005,R-.078],.018,6),I("metal",[19.959,ae,R-.069],[19.959,ae,T+1.836],.018,6);for(const te of[2.06,ae-.138])M("rust",19.973,te,R,.079,.03,.061)}const E=s,G=[11,"aaa999",.67],Q=[4,"756b62",.58],P=[1,"817e76"],C=[1,"9d9a95"],Y=[1,"999386"],_=[12,"c3975e",.41],X=m|w|k;function K(T,A,U,R,$,ae,te){const ee=Math.atan(($-U)/(R-A));p.setFromAxisAngle(g.set(0,0,1),ee),u(l,T,(A+R)/2+.005*dn(ee),(U+$)/2-.005*eo(ee),ae,Ga(R-A,$-U),.01,te,k)}for(const T of[!1,!0]){const A=T?15.694:18.636,U=T?1:-1;for(let R=0;R<(T?30:27);R++){const $=R-14.5,ae=R%7===3?Y:"stone",te=R===0&&T?-14.92:$-.499,ee=$+.499;K("ash",A+U*.094,.009,A+U*.137,0,(te+ee)/2,ee-te);const Z=(se,ie)=>{K(ae,A-U*.101,.0315,A-U*.076,.006,se,ie),K(R%5?C:P,A-U*.076,.006,A+U*.071,.0025,se,ie),K(P,A+U*.071,.0025,A+U*.094,.009,se,ie)};if(R%3!==1){Z((te+ee)/2,ee-te);continue}for(const se of[-1,1])Z($+se*.408,.182),M(R%4?"metal":Q,A+se*.083,.013,$,.022,.026,.634,0,X|O),M(Q,A,.012,$+se*.289,.144,.024,.055,0,k|O),M(G,A-se*.039,.0249,$+se*.289,.039,.002,.012,0,k)}}const j=s;for(const T of[-6.6,-3.4,3.4,6.6]){const A=T<0?"bluePaint":"green";M("rust",19.907,1.439,T,.183,.038,1.673,0,V^m),M(G,19.822,1.435,T,.022,.041,1.689,0,V^m),M(Q,19.909,2.682,T,.18,.047,1.67,0,V^m),M(A,19.824,2.662,T,.026,.069,1.69,0,V^m);for(const U of[-1,1]){const R=T+U*.688;M("rust",19.85,1.495,R,.066,.083,.052,0,V^z),M(G,19.833,1.527,R,.024,.137,.021,0,V^z),I("brass",[19.827,1.492,R],[19.812,1.492,R],.013,6,1,3)}}const N=s;for(const T of[-10,0,10]){M(Q,19.929,.026,T,.115,.004,3.55,0,k|m|w|O);for(const A of[-1,1]){M(G,19.929+A*.039,.0289,T,.015,.002,3.55,0,k);const U=T+A*1.844;M("black",19.86,1.483,U+A*.084,.063,2.915,.031,0,V^m),M(G,19.84,1.483,U+A*.099,.033,2.915,.017,0,V^m),M(Q,19.866,.223,U+A*.13,.095,.396,.046,0,V^m),M(T===0?"copper":_,19.837,.461,U+A*.12,.052,.08,.065,0,V^m);for(const R of[.078,.376])I("metal",[19.83,R,U+A*.13],[19.812,R,U+A*.13],.016,6,1,3)}}const H=s;for(const T of[-14.809,-5.191,-4.809,4.809,5.191])M("concrete",19.912,3.879,T,.169,.512,.192,0,w|O),M("stone",19.907,3.628,T,.188,.074,.221,0,V^m),M("stone",19.784,4.081,T,.432,.109,.231,0,w|z|O),M(Q,19.821,3.747,T,.018,.149,.156,0,V^m),M(Q,19.64,4.018,T,.135,.018,.156,0,V^k),I("rust",[19.854,3.705,T],[19.608,4.041,T],.042,6,1,1);const J=[11,"bcb192",.75];M("midnight",19.923,2.222,5,.154,.424,.141),M("paint",19.835,2.222,5,.024,.401,.135);for(let T=-1;T<=1;T++)M($a,19.82,2.286+T*.034,5,.007,.012,.093);for(const T of[-1,1]){const A=5+T*.033;I(T>0?"copper":"metal",[19.917,1.416,A],[19.917,2.015,A],.023,8,1,1),I(T>0?"copper":"metal",[19.917,2.432,A],[19.917,4.14,A],.023,8,1,1)}for(const T of[1.566,1.924,2.514,3.128,3.79,4.118])M("rubber",19.969,T,5,.062,.046,.124,0,V^m),M(J,19.913,T,5,.056,.026,.132,0,V^m);const ne=new Ct;return ne.userData.spans={fittingsEnd:E,drainsEnd:j,windowsEnd:N,doorsEnd:H},ne.setAttribute("position",new Bt(t.slice(0,3*s),3)),ne.setAttribute("normal",new Bt(a.slice(0,4*s),4,!0)),ne.setAttribute("tint",new Bt(d.slice(0,4*s),4)),ne.setAttribute("params",new Bt(v.slice(0,4*s),4)),ne.computeBoundingBox(),ne.computeBoundingSphere(),ne}function l2(){const e=[],t=[],a=[],d=[];let v=1,b=0,l=0;const i=new Map;function n(c,s,o,u,m,w,k){let z=i.get(c);z||(z=new ft("#"+c).toArray().map(V=>Math.round(255*Math.sqrt(V/1.125))),i.set(c,z));const S=new pe(...m).sub(new pe(...u)),L=new pe(...k).sub(new pe(...u)),O=S.cross(L).normalize().multiplyScalar(127);for(const[V,M,I]of[u,m,w,u,w,k])e.push(b+v*V,M,l+v*I),t.push(Math.round(v*O.x),Math.round(O.y),Math.round(v*O.z),0),a.push(...z,o>.4?11:9),d.push(-1,-s,Math.round(o*100),-1)}const h="242d36",f="98a4ae",g="070c11",p="e2d7bc";function r(c,s,o,u,m,w,k=4,z=.13){const S=s-m/2,L=s+m/2,O=o-w/2,V=o+w/2;n(c,k,z,[S,O,u],[L,O,u],[L,V,u],[S,V,u])}function y(c,s,o){const u=(s+(o-1)*.5-6.5)*.032,m=.313+c*.032,w=.0158*o-.002,k=.013,z=c===0&&s===0?.826:.819,S=c===0&&s===0?"ec6631":s===13&&c===2?"3f7a7c":c===3?"344451":"1c252d",L=[[-1,1],[1,1],[1,-1],[-1,-1]],O=L.map(([M,I])=>[u+M*(w-.0025),z+.005,m+I*(k-.002)]),V=L.map(([M,I])=>[u+M*w,.8157,m+I*k]);n(S,4,.05,...O);for(let M=0;M<4;M++){const I=(M+1)%4;n(S,4,.05,V[M],V[I],O[I],O[M])}if(o===1){const M=z+.0052,I=u-.008,D=I+.004+s%3*.001;n(p,4,0,[I,M,m-.004],[D,M,m-.004],[D,M,m-.006],[I,M,m-.006])}}for(v of[1,-1]){l=10-v*3.937;for(b of[21.48,23.14,24.8,26.46]){for(let s=0;s<4;s++)for(let o=0;o<14;){const u=s===3&&o===4?6:1;y(s,o,u),o+=u}for(const s of[-1,1])r(h,s*.459,1.214,.012,.018,.55),r(f,s*.45,1.214,.013,.0016,.537,3,.78),r(h,0,1.214+s*.265,.012,.908,.019);r("111820",0,.933,.004,.722,.021);for(let s=0;s<40;s++)r("59616b",-.344+.008*s,.933,.0045,.002,.009,3,.62);for(let s=0;s<5;s++)r("77828b",.22+.027*s,.933,.0045,.015,.004,3,.6);const c=.592;for(const s of[-1,1]){r(h,c+s*.095,1.08,.137,.014,.558),r(f,c+s*.102,1.08,.1375,.002,.555,3,.72);for(const o of[.817,1.059,1.344])r(f,c+s*.095,o,.138,.008,.008,3,.79),r(g,c+s*.095,o,.1384,.004,.002)}r(g,c,1.304,.137,.159,.071);for(let s=0;s<13;s++)r(f,c-.07+s*.007,1.306,.138,.002,.045,3,.71);for(const s of[1.293,1.313])r(f,c+.047,s,.138,.046,.014,3,.75),r(g,c+.047,s,.139,.041,.01),r("bd6233",c+.047,s,.14,.034,.003);for(const s of[0,1]){const o=.952+s*.211,u=m=>[c+.0725*Math.cos(m*Math.PI/12),o+.0725*Math.sin(m*Math.PI/12),.161];for(let m=0;m<24;m+=2)n(g,6+s,.05,[c,o,.161],u(m),u(m+1),u(m+2))}}}const x=new Ct;return x.setAttribute("position",new dt(e,3)),x.setAttribute("normal",new Wn(t,4,!0)),x.setAttribute("tint",new Xn(a,4)),x.setAttribute("params",new Wn(d,4)),x.computeBoundingBox(),x.computeBoundingSphere(),x}const f2=`// Projected solid angle of the nearest display in each row. The partitions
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

`,p2=`// Physical display overlay on existing program canvases. The dielectric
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
`,u2={alloy:[11,"cad3c7",.69],ink:[9,"0e151b"],cable:[9,"168fbd"],shell:[12,"738a91",.32],fiber:[9,"fca43a"],cold:[12,"1b6683",.1]};function d2([e,t,a=0,d=0]){return[...new ft("#"+t).toArray().map(b=>Math.round(255*Math.sqrt(b/1.125))),e,Math.round(100*a),-1-d]}const h2=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],m2={a:[0,.04,.04,.008],g:[0,0,.04,.008],d:[0,-.04,.04,.008],b:[.02,.02,.008,.032],c:[.02,-.02,.008,.032],e:[-.02,-.02,.008,.032],f:[-.02,.02,.008,.032]};function v2(){const t=new Float32Array(189e3),a=new Int8Array(4*63e3),d=new Uint8Array(4*63e3),v=new Int8Array(4*63e3),b={};let l=0,i=0,n=0,h=1;function f(c,s,o,u,m){const w=o[0]-s[0],k=o[1]-s[1],z=(o[2]-s[2])*h,S=u[0]-s[0],L=u[1]-s[1],O=(u[2]-s[2])*h,V=k*O-z*L,M=z*S-w*O,I=w*L-k*S,D=127/Math.sqrt(V*V+M*M+I*I),W=b[c]??(b[c]=d2(u2[c]||en[c]));for(const B of[s,o,u,s,u,m]){const q=l*3,F=l++*4;t[q]=i+B[0],t[q+1]=B[1],t[q+2]=n+B[2]*h,a[F]=Math.round(V*D),a[F+1]=Math.round(M*D),a[F+2]=Math.round(I*D),d[F]=W[0],d[F+1]=W[1],d[F+2]=W[2],d[F+3]=W[3],v[F]=-1,v[F+1]=c==="alloy"?-3:c==="shell"?-4:c==="cable"||c==="fiber"?-5:-1,v[F+2]=W[4],v[F+3]=W[5]}}function g(c,s,o,u,m,w,k=0){const z=[s-m/2,o-w/2,u],S=[s+m/2,o-w/2,u],L=[S[0],o+w/2,u],O=[z[0],L[1],u];if(f(c,z,S,L,O),!k)return;const V=u-k,M=[z[0],z[1],V],I=[S[0],S[1],V],D=[L[0],L[1],V],W=[O[0],O[1],V];f(c,z,M,I,S),f(c,S,I,D,L),f(c,L,D,W,O),f(c,O,W,M,z)}function p(c,s,o,u,m,w){let k;for(let z=0;z<=6;z++){const S=Math.PI*z/6,L=Math.cos(S),O=Math.sin(S),V=[];for(let M=0;M<5;M++){const I=M*Math.PI*.4,D=w+u*Math.cos(I);V.push([s+u*Math.sin(I),o+L*D,m+O*D])}if(k)for(let M=0;M<5;M++){const I=(M+1)%5;f(c,k[M],k[I],V[I],V[M])}k=V}}function r(c){for(const u of[.083,.135,.17]){let m,w;for(let k=0;k<=20;k++){const z=Math.PI*k/10,S=Math.cos(z),L=Math.sin(z),O=[S*u,2.524+L*u,.082],V=[S*(u+.005),2.524+L*(u+.005),.082];k&&f("alloy",m,w,V,O),m=O,w=V}}for(const u of[-1,1])g("metal",u*.06,2.524,.086,.007,.38,.006),g("black",u*.06,2.524-.187,.087,.022,.032,.094),g("black",u*.06,2.524+.187,.087,.022,.032,.094);g("midnight",-.286,2.524,.015,.154,.154,.029);for(let u=0;u<2;u++){const m=-.286+h*(u-.5)*.063;for(const w of h2[u?c%10:Math.floor(c/10)]){const[k,z,S,L]=m2[w];g("ivory",m+h*k,2.524+z,.017,S,L)}}const o=.281;g("black",o,2.524,.017,.124,.144,.034);for(let u=0;u<5;u++)g(u===4?"mustard":"alloy",o,2.524-.046+.023*u,.019,.072,.009)}function y(c,s){const o=.282+c*.173;for(let z=0;z<6;z++){const S=o-.042+.016*z;for(const L of[-.254,-.039])f(z===5?"alloy":"shell",[L-.101,S,.051],[L+.101,S,.051],[L+.101,S+.008,.066],[L-.101,S+.008,.066])}g("metal",-.146,o,.069,.012,.106,.018),g("alloy",.101,o,.079,.011,.112,.041),g("ink",.241,o+.046,.042,.21,.026,.003);const u=(s*17+c*31)%61+2;for(let z=0;z<6;z++)g(u&1<<z?"paper":"shell",.155+.025*z,o+.046,.0424,z%2?.009:.017,.018);g(c%4===0?"orange":"cream",.318,o+.046,.0424,.033,.018);const m=c%2===1,w=.1685+.049*((c>>1)%4),k=(s+(c>>1))%3===0?"fiber":"cable";g("black",w,o-.045,.055,.054,.045,.016),g("alloy",w,o-.045,.068,.032,.029,.014),g(k,w,o-.045,.096,.019,.019,.029),m&&p(k,w,o-.045-.0865,.006,.095,.0865)}for(const c of[-1,1]){n=-10+c*2.758,h=-c;for(let s=0;s<5;s++){i=21.43+1.11*s;const o=s+1+(c===1?5:0);r(o);for(let u=0;u<12;u++)y(u,o);for(const u of[-.47,.47])g("shell",u,1.454,.021,.021,2.714,.036);g("black",0,.129,.031,.751,.104,.051);for(let u=0;u<12;u++)g("metal",-.318+u*.057,.129,.034,.03,.052)}}if(l>63e3)throw Error("Edge cabinet triangle budget exceeded");const x=new Ct;return x.setAttribute("position",new Bt(t.subarray(0,3*l),3)),x.setAttribute("normal",new Bt(a.subarray(0,4*l),4,!0)),x.setAttribute("tint",new Bt(d.subarray(0,4*l),4)),x.setAttribute("params",new Bt(v.subarray(0,4*l),4)),x.computeBoundingBox(),x.computeBoundingSphere(),x}const Za=[1,.86,.73];function g2(){let e=0,t=0,a=0,d=0,v=0,b=.6,l=9,i=0;function n(h){t=a=d=v=0,b=h}return{reset(){e=0,l=9,i=0,n(.6)},step(h,f){return f?(!(h>0)||h>.12||(i=Math.max(0,i-h),b>0?b-=h:(t+=h,v++,a+=h>.024,d+=h<.019,t>=1.15&&v>=18&&(a>v*.08&&a>=3&&e<2?(i>0&&(l=Math.min(36,l*1.5)),e++,i=0,n(1.35)):e&&d>v*.97&&t>=l?(e--,i=5,n(2)):(d<=v*.97||!e)&&n(0)))),Za[e]):(this.reset(),1)}}}const qo=96,to=4,m0=Math.sqrt(54)+.001;function b2({lights:e,events:t}){if(e.length>qo)throw Error("Practical light budget exceeded");const a=new Float32Array(4*qo),d=new Float32Array(3*qo),v=new Float32Array(4*qo/to),b=new Uint32Array(16384*4);let l=0;function i(){const M=I=>Math.max(0,Math.min(127,Math.floor(I/3)));b.fill(0);for(let I=0;I<e.length;I++){const D=a[4*I]+132,W=a[4*I+2]+96,B=M(D-m0),q=M(D+m0),F=M(W-m0),E=M(W+m0);for(let G=F;G<=E;G++)for(let Q=B;Q<=q;Q++){const P=Math.max(Q===0?-1/0:3*Q-D,Q===127?-1/0:D-3*(Q+1),0),C=Math.max(G===0?-1/0:3*G-W,G===127?-1/0:W-3*(G+1),0);P*P+C*C<=m0*m0&&(b[4*(G*128+Q)+(I>>5)]|=1<<(I&31))}}l++}const n=e.slice(),h=Uint8Array.from(e,(M,I)=>I),f=new Uint8Array(e.length);function g(M,I,D=0,W=1){a[4*M]=I[0],a[4*M+1]=I[1],a[4*M+2]=I[2],a[4*M+3]=I[6],d[3*M]=(I[3]+D*.86)*W,d[3*M+1]=I[4]*(1-D*.89)*W,d[3*M+2]=I[5]*(1-D*.98)*W}function p(M,I){let D=1/0,W=-1/0,B=1/0,q=-1/0;for(let G=M;G<I;G++){const[Q,,P]=n[h[G]];D=Math.min(Q,D),W=Math.max(Q,W),B=Math.min(P,B),q=Math.max(P,q)}if(I-M<=to){const G=M/to*4;v[G]=D-m0,v[G+1]=B-m0,v[G+2]=W+m0,v[G+3]=q+m0;for(let Q=M;Q<I;Q++){const P=h[Q];f[P]=Q,g(Q,n[P])}return}const F=W-D>q-B?0:2;h.subarray(M,I).sort((G,Q)=>n[G][F]-n[Q][F]||G-Q);const E=M+to*Math.ceil((I-M)/(2*to));p(M,E),p(E,I)}const r=t.filter(M=>M[0]==="courtLight").map(M=>M.slice(1)),y=t.filter(M=>M[0]==="highCourtLight").map(M=>M.slice(1));let x=!1;const c=t.filter(M=>M[0]==="careLight").map(M=>M.slice(1)),s=e.map((M,I)=>M[0]>30?I:-1).filter(M=>M>=0),o=s.slice(r.length).sort((M,I)=>e[I][0]-e[M][0]);if(s.length<Math.max(r.length,y.length)+c.length)throw Error("Missing replacement light slots");const u=t.filter(M=>M[0]==="streetLamp").map(M=>M.slice(1)),m=e.map((M,I)=>M[0]<2?I:-1).filter(M=>M>=0).sort((M,I)=>e[M][0]-e[I][0]);if(m.length<u.length)throw Error("Missing street light slots");let w=1,k=!1,z=!1;const S=t.filter(M=>M[0]==="metroLight").map(M=>M.slice(1));if(S.length>e.length)throw Error("Metro fixture budget exceeded");let L=!1;function O(){p(0,e.length),i()}O();function V({x:M,y:I=0,z:D},W,B,q,F=0){if(D>180&&S.length){if(!L){L=!0;for(let Y=0;Y<S.length;Y++)n[Y]=S[Y];O()}return}if(L){L=!1;for(let Y=0;Y<S.length;Y++)n[Y]=e[Y];k=!(M<1&&D>19)}const E=M<1&&D>19,G=E&&I>5.5&&I<17&&M>=-30&&M<-7.6&&D>27.5&&D<44.5,Q=Math.max(0,Math.min(1,(24-M)/5,(M+2)/6,(D+14)/6,(20-D)/6)),P=Q>0;let C=E!==k||P!==z||G!==x;if(C){k=E,z=P,x=G;for(let Y=0;Y<Math.max(r.length,y.length);Y++)n[s[Y]]=E&&(G?y[Y]:r[Y])||e[s[Y]];c.forEach((Y,_)=>{n[o[_]]=P?Y:e[o[_]]})}for(let Y=0;Y<u.length;Y++){const _=u[Y],X=m[Y],K=F>0&&M>_[0]-14?_:e[X];n[X]!==K&&(C=!0,n[X]=K)}C&&O();for(let Y=0;Y<u.length;Y++){const _=u[Y],X=m[Y];n[X]===_&&g(f[X],_,0,F*Math.min(1,(M-_[0]+14)/6))}w+=((W.voice===!1?0:1)-w)*(q?1:1-Math.exp(-B*9)),P&&c.forEach((Y,_)=>g(f[o[_]],Y,_===1?1-w:0,Q))}return{positions:a,power:d,bounds:v,cells:b,get revision(){return l},update:V}}const Us=new Set(["number1","number2","number3","number4","number5","number6","damp","stain","club-club","market-menu","market-sen","work-smr","work-micro","work-pv","work-turbine"]),x2=new Set([...Us,"mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),y2=(e,t)=>"./prints/"+e+"-"+t+".webp";function w2(e,t=640){const a=document.createElement("canvas");a.width=Math.min(640,Math.max(256,t)),a.height=Math.round(a.width*252/640);const d=a.getContext("2d");a.width!==640&&d.scale(a.width/640,a.height/252);let v;function b(l,{state:i}={}){var s;const n=e.startsWith("run-copper"),h=e==="run-spur"||e==="run-back",f=i!=null&&i.relays?Ki(i):"house",g=e.slice(-1),p=h||(n?(s=i==null?void 0:i.relays)==null?void 0:s.has(g):!!f),r=h?"NHÀ TRỰC":n?"H-3   /   "+g:"H-3   ·   "+Qi[f].toUpperCase(),y=h?"BANK  1    /    CONTROL":n?p?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":i!=null&&i.answered?"MẸ NGHE RỒI":p?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(v===r+y)return!1;v=r+y;const x=p?"#72ffe5":"#ff965b";d.fillStyle="#071c21",d.fillRect(0,0,640,252),d.lineWidth=6,d.strokeStyle=x,d.strokeRect(10,10,620,232);function c(o,u,m,w,k,z){d.fillStyle=k,d.font="bold "+m+"px Arial",d.textAlign="center",d.fillText(w,o,u,z)}return h&&c(100,167,122,e==="run-back"?"→":"←",x,136),c(h?390:320,125,h?83:76,r,"#f5f4d9",h?432:562),c(h?390:320,201,44,y,x,h?425:558),!0}return b(),{canvas:a,update:b,fullWidth:640}}const{sin:Fe,cos:kt,PI:Oo,abs:no,floor:l0}=Math,r0=Oo*2,Y0=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),Vn=e=>String(l0(e)).padStart(2,"0"),c0="#08151c",Ae="#8af4cf",v0="#65caff",Dt="#fa537d",Ne="#ffc266",Se="#f3ebd6",mt="#87abb1",g1=["laser","mill","print","repair","matter"],k2=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function M2(e,t=1/0){if(/^run-(spur|back|voice|copper[ABC])$/.test(e))return w2(e,t);const a=/^run-([0-9]|1[0-5])$/.exec(e),d=e.startsWith("link-neon-m"),v=e==="club-screenOS",b=e==="club-screenFlow",l=v?Ba("ident-os",228):d?Ba("ident-net",145):null,i=e.startsWith("fab-")?g1.indexOf(e.slice(4)):-1;if(!d&&!a&&!v&&!b&&i<0)return null;const n=a?Number(a[1]):-1,h=document.createElement("canvas"),f=h.getContext("2d",{alpha:!1}),g=640,p=i>=0?400:b?698:v?364:350,r=v?960:g;h.width=Math.min(r,Math.max(256,t)),h.height=Math.round(h.width*p/g),f.scale(h.width/g,h.height/p);const y="ui-monospace,Menlo,Consolas,monospace",x="Arial, sans-serif",c=(_,X,K,j,N)=>{f.fillStyle=_,f.fillRect(X,K,j,N)};function s(_,X,K,j,N=15,H=640,J="left",ne=y){f.font="bold "+N+"px "+ne,f.fillStyle=_,f.textAlign=J,f.fillText(X,K,j,H)}function o(_,X,K,j,N=0){f.beginPath(),f.arc(X,K,j,0,r0),N?(f.strokeStyle=_,f.lineWidth=N,f.stroke()):(f.fillStyle=_,f.fill())}function u(_,X,K=0){f.beginPath();for(const[j,N]of X)f.lineTo(j,N);K?(f.lineWidth=K,f.strokeStyle=_,f.stroke()):(f.fillStyle=_,f.fill())}const m=(_,X,K,j)=>u(_,Array.from({length:K+1},(N,H)=>j(H/K,H)),X),w=(_,X,K,j,N,H,J)=>m(_,2,48,ne=>[X+j*kt(H+(J-H)*ne),K+N*Fe(H+(J-H)*ne)]);function k(_,X,K,j){const N=f.createLinearGradient(0,K,0,K+j);N.addColorStop(0,_),N.addColorStop(1,X),c(N,0,K,g,j)}function z(_,X,K,j,N=23){for(let H=0;H<K;H+=N)c("#d1ffff19",_+H,X,1,j);for(let H=0;H<j;H+=N)c("#d1ffff19",_,X+H,K,1)}function S(_,X,K,j,N,H=7){c("#97b9cc36",X,K,j,H),c(_,X,K,j*Y0(N),H)}function L(_,X,K="MÁY  "+Vn(9+n%8)){c("#14232c",0,0,g,38),c(X,0,37,g,2),u(X,[[13,19],[24,8],[35,19],[24,30]]),u(c0,[[20,19],[24,15],[28,19],[24,23]]),s(Se,_,46,26,18,381),s(X,K,622,25,15,186,"right")}function O(_,X,K,j,N,H,J){m(_,2.3,82,ne=>[X+ne*j,K+N*(1-Y0(J*(.75+.13*Fe(15*ne+H)+.1*kt(33*ne+H)+.11*Fe(57*ne+2*H))))])}function V(_,X){const K=l0(131+8*kt(_*.71)+5*Fe(_*1.76));if(X){L("BẾN ĐUA    /    VÒNG 03",Ne,"TÂN PHÚ TRUNG"),s(Ne,"01",24,125,70),s(Se,"LỤC BÌNH",120,98,28,180,"left",x),s(mt,"CỰ LY   1.8 km",122,127,16);for(let H=0;H<4;H++){const J=180+H*41;s(mt,Vn(H+2),24,J,20),s(Se,["HỒNG","MÈO MƯA","QUÂN","BẮC"][H],73,J,19),s(Ne,"+"+(1.2+H*2.8+.28*Fe(_+H)).toFixed(2),243,J,18),c("#29515a",22,J+9,268,1)}const N=H=>[463+106*Fe(r0*H)+26*Fe(3*r0*H+.31),173+93*kt(r0*H)+31*Fe(r0*2*H)];m("#274358",18,86,N),m(v0,2,86,N);for(let H=4;H>=0;H--)o(H?Dt:Ne,...N((_*.043-H*.048)%1),H?5:9);s(Ne,K+"  km/h",465,328,25,190,"center");return}k("#2a175a","#ff9165",0,174),o("#ffe384",345,131,86);for(let N=0;N<13;N++)c("#f05d68",254,76+N*8,184,1+N*.22);for(let N=0;N<49;N++){const H=12+no(Fe(N*1.57+.2)*Fe(N*23))*117*Math.min(1,no(N-25)/17);c("#271333",N*13,174-H,14,H),c("#784894",N*13,177-H,2,H);for(let J=0;J<H/9-1;J++)c(J%4?Ne:Dt,4+13*N,172-H+J*9,4,2)}k("#8f3363","#180f3e",173,179);for(let N=-12;N<=12;N++)u("#e68eff68",[[320+N*9,174],[320+N*78,350]],1);for(let N=0;N<13;N++){const H=(N+_*4)%13/13;c("#f5749d",0,174+176*H*H,640,1+H);for(const J of[-1,1])c(v0,320+J*(21+290*H*H),172+176*H*H,3+8*H,1+4*H)}const j=315+107*Fe(_*.68);for(let N of[-1,1])u("#71eff4aa",[[j+22*N,271],[j+77*N,350],[j+159*N,350]]),u(c0,[[j,208],[j+53*N,277],[j+43*N,302],[j,309]]),u(Dt,[[j,218],[j+48*N,275],[j+26*N,279]]),c(Ne,j+(N<0?-42:18),284,24,7);s(Se,"BẾN ĐUA",18,41,28,206,"left",x),s(Se,"01 / 05",621,41,24,185,"right"),s(Se,K+" km/h",618,328,24,195,"right")}function M(_,X){if(X){L("CORTEX    /    VOICE",Ae,"NHÀ    •    H-3"),z(20,64,600,181);for(let K=0;K<130;K++){const j=K/130,H=5+(.12+.48*Fe(10*j)**2+.37*kt(j*21)**2)*(18+59*no(Fe(K*73.34+_*3)));c(j<_*.15%1?Ae:"#428285",22+4.57*K,151-H,2.91,H*2)}c(Ne,22+594*(_*.15%1),55,2,196),s(Se,"“Mẹ ơi, con đây.”",22,302,34,422,"left",x),s(Ne,"00:0"+l0(_%6.667),614,302,21,113,"right")}else{L("HẺM   /   CORTEX     •   mai.h3",v0);const K=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],j=l0(_*11)%106;c("#122630",0,39,56,284),K.forEach((N,H)=>{const J=76+30*H;s("#567179",Vn(H+1),14,J,16),s([mt,v0,Dt,Ne,Ae,Dt,mt,Se][H],H===7?N.slice(0,j):N,77,J,19,483)}),c(Ae,77+Math.min(j,K[7].length)*11.5,268,9,19),c("#18506a",0,319,640,31),s(Se,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function I(_,X){const K=[Dt,Ne,Ae,v0,"#aa99ff","#f789ac"];L("TẦNG SỐ    /    "+(X?"MIX":"TRACKS"),Dt,"128 BPM    •    4/4");for(let j=0;j<(X?12:6);j++){const N=K[j%6],H=_*128/60,J=.5+.5*kt((H+j*.23)*r0/(1+j%4));if(X){const ne=23+j*50;for(let T=0;T<19;T++)c(T<J*9+6?T>12?Dt:N:"#183742",ne,231-T*9,36,6);o("#224757",ne+17,271,18),u(Se,[[ne+17,271],[ne+17+14*Fe(j),271-14*kt(j)]],3),s(N,Vn(j+1),ne+17,321,18,34,"center")}else{const ne=65+j*43;c("#162737",13,ne,613,39),c(N,13,ne,5,39),s(N,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][j],29,ne+25,15);for(let T=0;T<16;T++){const A=108+32*T,U=(T+2*j)%(j<3?4:3)===0||j>3&&T%7===1;if(c(U?N:"#2b3e54",A,ne+4,29,30),U)for(let R=0;R<8;R++){const $=1+11*no(Fe(R*34+j));c("#132133a0",A+R*3+3,ne+19-$,2,$*2)}}c(Se,108+32*(H%16),ne-2,3,43)}}}function D(_,X,K){if(X){L("MẠNG XÓM    /    HẺM 12",Ne,"4   ONLINE");const J=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[ne,[T,A]]of J.entries()){const U=ne%2?215:23,R=57+ne*60,$=ne%2?Ne:Ae;c(ne%2?"#3d3232":"#14393a",U,R,405,52),o($,U+24,R+26,13),s($,T,U+48,R+33,15),s(Se,A,U+102,R+32,19,283,"left",x)}s(mt,"TÂN",24,332);for(let ne=0;ne<3;ne++)o(Ae,91+ne*15,326-3*Fe(_*4-ne),4);return}const j=K>.5;k(j?"#231853":"#226db2",j?"#ee8587":"#ffe7a3",0,197),o(j?"#ffeeca":"#ffdc69",451,94,42),j&&o("#493065",435,85,36);for(let J=0;J<3;J++){const ne=l0((J*257+_*(6+J))%831)-167,T=64+J*28;c("#ffe1c6ae",ne,T,151,12),c("#ffe1c6ae",ne+26,T-12,79,12)}for(let J=0;J<3;J++)for(let ne=0;ne<80;ne++){const T=129+24*J+8*l0(3*Fe(ne*.15+J)+kt(ne*.71));c(["#616594","#325678","#123d4e"][J],ne*8,T,8,205-T)}k("#427f90","#0c263d",192,158);for(let J=0;J<79;J++)c(J%4?"#71c4b6":"#f9b57d",l0((J*393+_*9)%640),197+J*43%151,7+J%27,3);const N=208+l0(53*Fe(.35*_)),H=229+l0(3*Fe(2*_));for(const J of[-1,1])for(let ne=0;ne<3;ne++)c("#50262f",N+J*(72-ne*7)-(J<0?0:72),H+ne*6,73-ne*7,6);c("#be5132",N-13,H-34,24,34),c("#ee9361",N-7,H-47,16,14),u("#ffdf95",[[N-25,H-44],[N,H-67],[N+26,H-44]]),u(c0,[[N+6,H-16],[N+93,H-84],[N+126,H-79]],4),u(Se,[[N+126,H-79],[N+141,H+16]],1),o(Dt,N+141,H+16,5),s(Se,"BẾN VẮNG",22,36,23),s(Se,"03   /   12",614,36,18,170,"right")}function W(_,X,K,j){if(X){L("TẢI GPU    /    RACK 02",v0,"TÂN PHÚ TRUNG"),s(Se,"GPU",23,77,18);for(let N=0;N<8;N++){const H=107+N*29,J=Y0(K*(1+.037*Fe(_+N)));s(Ae,Vn(N+1),23,H,17),S(N<6?Ae:Ne,63,H-13,162,J,13),s(Se,Math.round(100*J)+"%",288,H,17,56,"right")}z(329,73,281,182),O(v0,329,72,281,180,_,j),O(Ne,329,72,281,180,_+2,K*.73),s(Se,Math.round(K*100)+"%",333,307,41),s(v0,"LOAD",606,303,22,115,"right")}else{L("MẠNG XÓM   /   MESH",Ae,"H-3   ↔   CÁT LÁI");for(let J=-9;J<33;J++)u("#142c35",[[0,64+J*26],[640,J*26-240]],5),u("#1c3339",[[J*32,39],[193+J*32,350]],3);const N=J=>[J*640,192+83*Fe(J*6.1+1)+21*kt(J*9)];m("#357499",49,61,N),m("#18516d",46,61,N);const H=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];u(c0,H,10),u(Ae,H,4);for(let J=0;J<6;J++){const ne=H[J],T=H[J+1],A=(_*.65+J*.27)%1;o(Se,ne[0]+(T[0]-ne[0])*A,ne[1]+(T[1]-ne[1])*A,4)}for(const[J,[ne,T]]of H.entries())o(c0,ne,T,13),o(J%2?Ne:Ae,ne,T,7),s(Se,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][J],ne,T-20,16,90,"center");c(c0,22,299,234,37),s(Ae,"7 NODES   •   MESH",33,325,17)}}function B(_,X,K){if(L("XƯỞNG MỞ    /    "+(X?"JOBS":"CAD   293"),Ne),X)for(const[j,N]of g1.entries()){const H=Y0(K[N]),J=83+j*54;s(mt,Vn(j+1),20,J,18),s(Se,k2[j],69,J,19,174),S(H===1?Ae:Ne,246,J-12,240,H,13),s(H?Ae:mt,H?Math.round(H*100)+"%":"WAIT",609,J,18,101,"right")}else{z(8,41,640,320);for(let j=0;j<13;j++){const N=226-j*7,H=_*.32+j*.028;m(j===12?Se:j%4?"#367784":v0,1.8,88,(J,ne)=>{const T=ne%8<4?122:148;return[281+kt(H+r0*J)*T,N+Fe(H+r0*J)*T*.51]}),w(j===12?Se:Ne,281,N-17,51,27,0,r0)}s(Ne,"ROTOR",479,103,27),s(mt,"11 FINS",482,135,17),s(Se,"Ø 458",482,167,19),u(Ne,[[399,146],[430,182],[476,182]],2),s(mt,"ISO    /    Z+",24,328,16)}}function q(_,X){if(L("TUTOR    /    "+(X?"PHẢN HỒI":"HÌNH HỌC"),X?Ae:Ne),X){const K=[[106,138],[316,138],[525,138]];u(mt,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let j=0;j<3;j++){const N=(_*.18+j/3)%1,H=106+Math.min(419,Math.max(0,Math.min(N*1088,1088-N*1088-125))),J=138+Math.min(125,Math.max(0,Math.min(N*1088-419,1088-N*1088)));o(Ne,H,J,7)}for(const[j,[N,H]]of K.entries())o(c0,N,H,58),o(Ae,N,H,55,3),s(Se,["SENSE","COMPARE","ACT"][j],N,H+7,18,94,"center");s(Ae,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{k("#502c58","#c86254",39,312),o("#ffb467",336,188,120);const K=156+Fe(2*_)*42;u("#d6765d",[[282,197],[405,K-23],[343,225]]),u("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),u("#733859",[[246,179],[303,146],[365,226]]),u("#fff1c1",[[243,191],[248,103],[299,187]]),u("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),u(Se,[[301,221],[516,K-41],[419,K+57],[359,246]]),u("#eeb591",[[299,223],[518,K-42],[359,245]]),s(Se,"HẠC GIẤY",20,319,23),s(Se,"08 / 12",618,319,19,180,"right")}}function F(_,X){L("QUỸ ĐẠO   /   "+(X?"TRACKING":"FLIGHT"),Dt);for(let N=0;N<82;N++)c(N%3?mt:Se,N*31.71%640,42+(N*227+_*(8+N%18))%309,2,2);const K=314+177*kt(_*.7),j=194+90*Fe(_*.7);for(let N=0;N<4;N++)w(N===2?Ae:"#27576a",314,194,89+44*N,44+23*N,0,r0);o("#4676ae",314,194,50),o("#192548",333,199,41),o(Ne,314+133*kt(_),194+67*Fe(_),12),X?(u(Ae,[[0,j],[640,j]],1),u(Ae,[[K,39],[K,350]],1),o(Se,K,j,14,2),s(Ae,"X  "+l0(K),22,304,18),s(Ae,"Y  "+l0(j),22,328,18)):(f.save(),f.translate(K,j),f.rotate(Math.atan2(90*kt(.7*_),-177*Fe(.7*_))),u(Dt,[[-12,-5],[-44,0],[-12,6]]),u(Se,[[-23,-17],[28,0],[-23,17],[-10,0]]),o(c0,3,0,5),f.restore(),s(Se,"01",20,79,25),S(Dt,65,63,116,.72+.12*Fe(_),16))}function E(_,X,K){k("#174346","#111525",0,p),f.save(),f.translate(376,189),f.rotate(-.41),f.scale(1,.79);for(let N=0;N<24;N++){const H=_*.071+N*.123,J=45+N*8;w(N%4?"#598987":"#dd985e",0,0,J,J,H,H+4.54),o(N%6?Ae:Ne,J*kt(H),J*Fe(H),N%3?1:3)}f.restore(),L("HẺM / OS    4.7.1",Ae,K?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),f.drawImage(l,467,110,155,71);const j=["Dispatch","Power","Mesh","Cortex","Files"];for(let N=0;N<5;N++){const H=74+N*56;c("#0c1e28",21,H-18,36,31),N?N===4?u(Ne,[[27,H-10],[35,H-10],[38,H-7],[51,H-7],[51,H+6],[27,H+6]]):o(N===1?Ne:Ae,39,H-2,9,2):u(Ae,[[30,H-10],[38,H-4],[30,H+3]],2),s(Se,j[N],39,H+27,12,74,"center")}if(c("#07151bf2",99,77,352,214),c("#284048",99,77,352,31),c(Ne,99,77,4,31),s(Se,K?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),s(mt,"×",431,100,18),s(Se,K?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",x),K){s(Ae,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let N=0;N<72;N++){const H=3+27*no(Fe(N*43.7)*Fe(N*.18));c(N<72*(_%7)/7?Ne:Ae,124+4*N,232-H,2.2,2*H)}}else s(Ae,"H-3    •    08 GPU",121,189,18),S(Ne,122,216,252,X,18),s(Se,Math.round(100*X)+"%",422,233,17,44,"right"),s(mt,"CÀ PHÊ NET    /    MÁY 03",122,267,14);c(c0,0,330,640,34),s(mt,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),s(Ae,"GPU   "+Math.round(100*X)+"%",621,352,15,179,"right")}function G(_,X){L("TÂN PHÚ TRUNG",Ae,"H-3"),s(Se,"LOOP  01",320,119,41,580,"center");for(let K=0;K<2;K++){const j=166+K*309,N=K?Dt:Ae,H=26+(K?11:3)*X+.32*Fe(_*.51+K)*X;o("#253844",j,312,116,20),w(N,j,312,116,116,Oo*.75,Oo*(.75+H/50*1.5));for(let J=0;J<31;J++){const ne=Oo*(.75+J*.05);u(mt,[[j+94*kt(ne),312+94*Fe(ne)],[j+101*kt(ne),312+101*Fe(ne)]],2)}s(Se,H.toFixed(1)+"°",j,328,46,186,"center"),s(N,K?"RETURN":"FLOW",j,493,30,240,"center")}S(Ae,47,558,546,X,20),s(Se,X>.01?"COOLANT   •   "+Math.round(100*X)+"%":"STANDBY",320,642,33,565,"center")}const Q=i<0?null:Ji(e);function P(_,X){if(f.drawImage(Q,0,0),!X)return;const K=i%2?"#ffc044":"#85f1cd";c("#112627",20,209,345,129);for(let H=0;H<10;H++)S(K,31+H*30,231,23,X*10-H,40);s("#ffeac1",X===1?"DONE":Math.floor(X*100)+"%",30,328,31);const j=278-131*X,N=492+58*kt(_*1.9);c(K,390,j,208,2),o(K,N,j,6),o(K,N,j,13,2)}const C=[V,M,I,D,W,B,q,F];function Y(_=0,X={}){var j;const K=Y0(X.rack??X.supply??1);if(i>=0){P(_,Y0((j=X.fab)==null?void 0:j[g1[i]]));return}if(c(c0,0,0,g,p),d){z(0,0,g,p);const N=X.net,H=e.endsWith("meter"),J=H?N==null?void 0:N.fiber:N==null?void 0:N.ready;if(L(H?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",J?Ae:Ne,H?"TÂN   /   03":"VỆ TINH"),H){f.drawImage(l,475,51,138,63);const ne=(N==null?void 0:N.repair)||0;m(Ne,4,80,T=>[38+T*554,105+T*48+6*Fe(T*40+_)+(T>.48&&ne<2?100:0)]),s(Se,["LOS","BREAK  84m","TEST","LINK  OK"][ne],32,310,54,572)}else{for(let ne=0;ne<4;ne++)w(mt,164,194,36+ne*29,36+ne*29,0,r0);u(mt,[[39,194],[289,194]],2),u(mt,[[164,69],[164,319]],2);for(let ne=0;ne<7;ne++)o(ne?v0:Ae,40+(((N==null?void 0:N.pass)||0)*250+ne*38)%250,100+(ne*66+79)%183,ne?5:11);s(Ne,"MÂY  "+((N==null?void 0:N.number)||317),326,113,36),s(Se,(N==null?void 0:N.path)||"Satellite",326,180,43),s(Ae,(N==null?void 0:N.status)||"TRACKING",326,226,22,289),s(mt,"AUTO  /  H-3",326,298,17),f.drawImage(l,481,258,138,63)}return}if(v?E(_,K,X.home):b?G(_,K):n%8===5?B(_,n>=8,X.fab||{}):n%8===3?D(_,n>=8,Y0(X.night)):C[n%8](_,n>=8,K,Y0(X.supply??K)),X.net&&(a||v)){const N=X.net;c(c0,g-227,p-31,227,31),s(N.ready?Ae:Dt,N.path.toUpperCase()+(N.ready?"   "+N.delay+" ms":"   LAN"),g-14,p-9,17,203,"right")}}return Y(),{canvas:h,update:Y,fullWidth:r}}const R0=new pe,Es=e=>e===2?1:e===1?2:4;function z2(e,t){if(e.width<=t)return e;const a=document.createElement("canvas");a.width=t,a.height=Math.max(1,Math.round(t*e.height/e.width));const d=a.getContext("2d");return d.imageSmoothingQuality="high",d.drawImage(e,0,0,a.width,a.height),e.width=e.height=0,a}function P2(e,t){const a=new Map,d=[],v=[],b=[];let l,i,n,h=0,f,g,p,r;const y=(M,I)=>t.capture?1/0:M.coarse?I>736?2048:I>330?768:I>156?384:192:I>290?2048:I>125?768:I>50?384:192,x=(M,I,D)=>!M.tex||I>M.width&&D>M.width*.6&&(!M.model||M.tex.image.width<M.model.fullWidth);function c(M){var I,D;M.pending=null,M.tex&&(M.tex.dispose(),M.photo?(D=(I=M.tex.image).close)==null||D.call(I):M.tex.image.width=M.tex.image.height=0,h-=M.bytes,M.tex=M.model=null,M.slot.value=null)}function s(M,I,D,W=!1){M.tex=new ta(I),M.tex.anisotropy=4,M.width=D,M.slot.value=M.tex,M.photo=W,M.bytes=I.width*I.height*4,h+=M.bytes,M.updated=-1/0}async function o(M){if(typeof createImageBitmap=="function"){const D=await fetch(M);if(!D.ok)throw Error("Unavailable print");return createImageBitmap(await D.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const I=new Image;return I.decoding="async",I.src=M,await I.decode(),I}function u(M,I){var W;if(((W=M.pending)==null?void 0:W.width)>=I)return;const D={width:I};M.pending=D,o(y2(M.name,I)).then(B=>{var q;if(M.pending!==D){(q=B.close)==null||q.call(B);return}c(M),s(M,B,I,!0)}).catch(()=>{M.pending===D&&(M.pending=null,M.fallback=!0)})}function m(M,I){var B;const{name:D}=M;M.tex&&c(M),M.model=D.startsWith("nine-")?Si(D,I):M2(D,I);const W=((B=M.model)==null?void 0:B.canvas)??z2(e(D,I),I);s(M,W,I)}function w(M,I){if(M.model&&(M.updated===-1/0||l<M.updated||I<14&&l-M.updated>(I<4?.083:.204))){const{home:D}=M;M.updated=l,M.model.update(l,{...n,home:D})!==!1&&(M.tex.needsUpdate=!0)}}function k(M,I,D){const W=I+(I==="club-screenOS"&&D?"@home":"");a.has(W)||a.set(W,{name:I,home:D,slot:{value:null},last:-1});const B=a.get(W),q=!t.capture&&typeof Image<"u"&&Image.prototype.decode&&x2.has(I);B.baked=q,B.coarse=q&&!Us.has(I),M.material.uniforms.print=B.slot;const F=M.geometry.parameters.width,E=new pe(0,0,1).applyQuaternion(M.quaternion);M.updateMatrix(),M.matrixAutoUpdate=!1,M.geometry.computeBoundingBox();const G=new an().copy(M.geometry.boundingBox).applyMatrix4(M.matrix).expandByScalar(.01);d.push({mesh:M,entry:B,span:F,forward:E,position:M.position,box:G}),M.onBeforeRender=(Q,P,C)=>{if(R0.subVectors(C.position,M.position),C!==p&&R0.dot(E)<0)return;const Y=Math.max(.1,R0.length()),_=(C===p?r:null)??Q.domElement.height,X=F*_*C.projectionMatrix.elements[5]/(2*Y),K=B,j=y(K,X);if(K.last=i,x(K,j,X)){if(K.baked&&!K.fallback){u(K,j);return}f?K.queued!==i?(K.queued=i,K.score=X,K.wanted=j,v.push(K)):X>K.score&&(K.score=X,K.wanted=j):m(K,j)}w(K,Y)}}function z(M,I,D){p=M,r=I;for(let W=0;W<d.length;W++){const{mesh:B,forward:q,position:F,box:E}=d[W];B.visible=R0.subVectors(M.position,F).dot(q)>=-.001&&!(D!=null&&D.hides(E))}}function S(M,I){if(b.length=0,!M)return;const D=f.domElement.height*I.projectionMatrix.elements[5]*.5,W=Math.sin(M.exit),B=Math.cos(M.exit),q=new Map;for(const{entry:F,span:E,forward:G,position:Q}of d){R0.set(M.x-Q.x,1.65-Q.y,M.z-Q.z);const P=R0.length();if(P>68||R0.dot(G)<-2.7||P>12&&W*R0.x+B*R0.z<P*.4-3.25)continue;const C=E*D/Math.max(1,P-1);if(C<(P<14?10:P<42?24:30))continue;const Y=q.get(F);Y?(Y.px=Math.max(C,Y.px),Y.dist=Math.min(P,Y.dist)):q.set(F,{e:F,px:C,dist:P})}for(const F of q.values()){const{e:E,px:G,dist:Q}=F;E.berth=M,E.priority=G+(Q<14?180:0);const P=G<102?192:G<204?384:G<425?768:2048;F.width=Math.min(y(E,G),P),x(E,F.width,G)&&b.push(F)}b.sort((F,E)=>F.e.priority-E.e.priority)}function L(M,I,D,W,B){var E;if(i=M,l=I,n=D,p=null,f=t.capture?null:W,!f)return;const q=(E=t.body)==null?void 0:E.bike,F=q!=null&&q.sky&&(q.phase==="down"||q.phase==="dismount")?q.to:null;g!==F&&(g=F,S(F,B)),F&&q.phase==="dismount"&&(b.length=0)}function O(){var D;if(!v.length&&!b.length)return;v.length>1&&v.sort((W,B)=>B.score-W.score);const M=performance.now()+(t.tier===0?1.6:2.5);let I=0;for(let W=0;W<4;W++){let B,q;if(I<v.length)B=v[I++],q=B.wanted;else if(b.length){const F=b.pop();if(B=F.e,q=F.width,!x(B,q,F.px))continue;if(B.baked&&!B.fallback){u(B,q);continue}}else break;if(m(B,q),w(B,0),(D=f.initTexture)==null||D.call(f,B.tex),performance.now()>=M)break}v.length=0}function V(M=!1){if(M){v.length=b.length=0,g=f=null;for(const q of a.values())c(q),q.queued=-1;return}f&&O();const I=[14,32,60][t.tier]*1048576;if(h<=I)return;const D=i-Es(t.tier),W=q=>g&&q.berth===g?q.priority:0,B=[...a.values()].filter(q=>q.tex&&q.last<=D).sort((q,F)=>W(q)-W(F)||q.last-F.last);for(const q of B)if(c(q),h<=I)break}return{bind:k,begin:L,face:z,trim:V}}function S2(e,t,a,d,v,b){const l=[[-1.145,[[-29.33,2.92,3],[-31.08,-.83,3],[-30.74,-.38,2],[-28.17,.46,1],[-30.47,-5.28,5],[-31.24,-8.37,4],[-31.67,-12.77,3],[-29.16,1.93,0],[-28.94,5.42,1]]],[-.53,[[155.32,221.1,1],[155.98,220.41,2],[159.52,216.92,5],[159.64,224.73,4],[158.97,225.15,3],[159.24,227.41,2],[159.12,232.54,3],[156.11,218.6,0],[157.53,221.68,0]]]],i=new e.ShaderMaterial({uniforms:{clock:d,sun:v,sunlight:b},side:e.DoubleSide,vertexShader:`attribute vec4 tint;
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
   }`});let n=31828;const h=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,{sin:f,cos:g,PI:p}=Math,r=[];for(const[y,x]of l){let w=function(S,L,O,V,M,I,D){const W=new e.Color(I),B=V*(D?.209:.357),q=f(O),F=g(O),E=c.length/3;for(let G=0;G<6;G++){const Q=G/5,P=Math.pow(Q,.77),C=B*(.019+f(p*P)**.67),Y=D?.009*f(Q*p):Math.sin(P*p*.55)*V*M;for(let _=-1;_<=1;_++){const X=y+.004+Y+Math.abs(_)*.147*C-.081*V*Q*Q,K=V*(Q-.063*_*_);c.push(S+q*K+C*_*F,X,L+F*K-C*_*q);const j=.24+.76*P;if(s.push(W.r*j,W.g*j,W.b*j,m),o.push(_,P),_>-1&&G){const N=E+3*G+_+1;u.push(N-4,N-1,N,N-4,N,N-3)}}}};const c=[],s=[],o=[],u=[];let m=0;for(const[S,L,O]of x){m=h()*18;for(let V=0;V<O;V++){const M=V*2.4,I=.174*Math.sqrt(V),D=S+f(M)*I,W=L+g(M)*I;for(let B=0;B<7;B++){const q=.079+h()*.086;w(D,W,2.4*B+m+.24*h(),q,.21+.63*h(),[7574579,5733172,5794597,3296295,9547089][Math.floor(5*h())],!1)}}for(let V=0;V<8;V++)w(S+(h()-.5)*1.69,L+(h()-.5)*1.74,h()*p*2,.061+.093*h(),0,V%3?9987121:13928759,!0)}const k=new e.BufferGeometry;k.setAttribute("position",new e.Float32BufferAttribute(c,3)),k.setAttribute("tint",new e.Float32BufferAttribute(s,4)),k.setAttribute("uv",new e.Float32BufferAttribute(o,2)),k.setIndex(u),k.computeVertexNormals(),k.computeBoundingSphere(),k.boundingSphere.radius+=.24;const z=new e.Mesh(k,i);z.name="Lục bình",t.add(z),r.push(z)}return y=>{for(const x of r){const c=x.geometry.boundingSphere;x.visible=y.position.distanceToSquared(c.center)<(c.radius+35)**2}}}const e1=`
float rainClock(vec2 cell,float t,out float rate){
 float seed=hash21(cell);
 rate=1.26+.91*seed;
 return 13.*seed+t*rate;
}
vec2 rainSite(vec2 cell,float hit){
 vec2 seed=vec2(hash21(cell+hit),hash21(cell-5.7-hit));
 return .5+(seed-.5)*.49;
}
`,A2=`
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
`;function j2(e){const t=[];function a(d,v,b,l,i,n){const h=d%2?2.7:2.3;for(let f=Math.floor(l*h);f<Math.ceil(i*h);f++)for(let g=Math.floor(v*h);g<Math.ceil(b*h);g++){const p=(g+.5)/h,r=(f+.5)/h;p<v||p>=b||r<l||r>=i||n!=null&&n(p,r)||t.push(g,f,d)}}return e?(a(0,-34.1,-25.8,-7.2,19.45,(d,v)=>d>-28.21&&v>4.95&&v<14.28),a(1,-28.21,-25.8,4.95,14.28),a(1,-25.8,-21.16,4.9,14.28)):(a(2,154.5,160.46,212.74,235.32),a(3,139.32,154.5,213.85,231.25)),new Int16Array(t)}function T2(e,t,a,d){const v=a(t,"in vec3 glint;in float strength,trail;out vec4 col;void main(){col=vec4(glint,strength*4.*trail*(1.-trail));}",d+e1+Zo+A2,{depthTest:!0,transparent:!0,blending:go});function b(n){const h=new Gn,f=j2(n);h.setAttribute("position",new dt([0,1,0,1,1,0,0,2,0,1,2,0,0,0,0,1,0,0],3)),h.setAttribute("impact",new p0(f,3)),h.instanceCount=f.length/3,h.boundingSphere=new on(n?new pe(-28,6,6):new pe(150,6,224),20);const g=new oa(h,v);return g.name=n?"Cát Lái · rain":"Biên Hòa · rain",g.renderOrder=3,e.add(g),g}const l=b(!0),i=b(!1);return()=>{const{x:n,z:h}=t.eye.value,f=t.rain.value>.002;l.visible=f&&n<-5&&n>-50&&h>-25&&h<38,i.visible=f&&n>121&&n<179&&h>194&&h<254}}const I2=new an(new pe(-55.064,-1.151,-80),new pe(-25,-1.144,80)),L2=new an(new pe(154.5,-.531,203.5),new pe(164.5,-.529,240.5));function q2(e,t){const{x:a,y:d,z:v}=e.position;return d>10||d<=-.52?null:a<-17.2&&a>-40&&v>-19&&v<15.2&&t.intersectsBox(I2)?-1.145:a>135&&a<155&&v>211&&v<233&&t.intersectsBox(L2)?-.53:null}const F2=new an(new pe(-28.23,-.012,4.64),new pe(-25.4,.016,14.41)),R2=new an(new pe(-25.6,-.012,-19),new pe(-13,.016,21)),N2=new an(new pe(135,-.012,207),new pe(154.52,.016,238));function V2(e,t){return t===null?!1:t<-1?e.intersectsBox(F2)||e.intersectsBox(R2):e.intersectsBox(N2)}function D2(e,t,a){return Math.min([.19,.235,.28][a],Math.sqrt([48e3,96e3,147456][a]/(e*t)))}function B2(e,t,a,d){const v=new Gn;v.setAttribute("position",new dt([0,0,0,1,0,0],3));const b=a(t,`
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
  }`,{depthTest:!0,transparent:!0,blending:go}),l=new oa(v,b);return l.name="Skyway · rain",l.frustumCulled=!1,l.renderOrder=3,e.add(l),()=>(l.visible=t.rain.value>.002&&t.eye.value.y>15,l.visible&&(v.instanceCount=t.quality.value>1.5?8192:t.quality.value>.5?5376:3072),l.visible)}function C2(e,t,a,d,v){const b=new Rt;b.name="Street rain and bathroom plumbing",e.add(b);function l(y,x){const c=[];for(let u=0;u<y;u++){let m,w,k=d();if(x){let z=d()*6.2832,S=Math.sqrt(d())*.119;m=S*Math.cos(z),w=S*Math.sin(z)}else u%3===0?(m=3+d()*27,w=-24.07-d()*16):(m=15.45+d()*3.52,w=-14.89+d()*29.73);c.push(m,k,w,m,k,w)}if(!x)for(const u of wr)for(let m=0;m<184;m++){const w=m<108?0:1,k=-(m+.5)/184;c.push(w,k,u,w,k,u)}const s=new Ct;s.setAttribute("position",new dt(c,3));const o=new oa(s,a(t,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",v+e1+`uniform float rain,shower;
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
      const float H=${Ea}-.035;
      const float V=.88;
      float fall=2.*H/(V+sqrt(V*V+19.62*H));
      if(position.x<.5){
       float age=max(0.,fract(id*.618+time/fall)*fall-.013*tip);
       float u=age/fall;
       p=vec3(mix(${kr},${Oa},u),${Ea}-age*(V+4.905*age),position.z);
       p.xz+=radial*q*(.036+.055*u*u)*(.5+.5*flow);
       strength=(.23+.33*q)*flow;
      }else{
       float vy=.35+1.48*q,period=2.*vy/9.81;
       float age=max(0.,fract(id*.382+time/period)*period-.007*tip);
       vec2 hit=vec2(${Oa},position.z)+radial*(.033+age*(.26+.64*fract(7.83*id)));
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
   }`,{depthTest:!0,transparent:!0,blending:go}));return o.frustumCulled=!1,o.renderOrder=3,b.add(o),o}const i=l(7100,!1),n=l(1220,!0),h=new Ct,f=[];for(let y=0;y<72;y++)f.push(d(),d(),d());h.setAttribute("position",new dt(f,3));const g=new Ts(h,a(t,`in float alpha;in vec3 tint;out vec4 col;void main(){
   vec2 p=gl_PointCoord-.5;
   float r=dot(p,p);
   col=vec4(tint,alpha*(1.-smoothstep(.0,.245,r)));
  }`,`uniform float time,night,rain;out float alpha;out vec3 tint;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   float pulse=.5+.5*sin(5.2*h-3.2*time);
   vec3 pos=vec3(${Eo.join(",")})+vec3(.149*cos(a)*position.x+h*h*(.16+.155*rain),
     .033+h*(.86+.14*pulse),.14*sin(a)*position.x+.065*sin(time*2.+a+h*3.2)+h*.109*cos(time*2.3+h));
   tint=mix(vec3(.88,.82,.71),vec3(1.,.54,.32),night);
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.066*(.69+.7*pulse)*(1.-h)*smoothstep(0.,.1,h)*smoothstep(.15,.77,gl_Position.w);
   alpha*=1.-smoothstep(4.,9.,gl_Position.w);
  }`,{depthTest:!0,transparent:!0,blending:go}));g.frustumCulled=!1,g.renderOrder=3,b.add(g);const p=T2(b,t,a,v),r=B2(b,t,a,v);return{group:b,update(){p();const y=r();i.visible=t.rain.value>.002&&!y,n.visible=t.shower.value>.01}}}function U2(e=[]){const t=new Oe,a=new pe,d=new pe,v=new pe,b=new pe,l={metres:6,halfSpan:0,strength:0,subject:null};let i=null,n,h=6,f=0,g=null,p=0,r=0,y=0,x=0;function c(s,o,u,m){const{mesh:w,rig:k}=s;if(!w.visible||s.low)return;const z=w.position;if((z.x-o.position.x)**2+(z.z-o.position.z)**2>12.25)return;w.updateWorldMatrix(!0,!1),t.multiplyMatrices(w.matrixWorld,k[2]).premultiply(o.matrixWorldInverse),d.set(-.031,.103,-.0899).applyMatrix4(t),v.set(.031,.103,-.0899).applyMatrix4(t),a.addVectors(d,v).multiplyScalar(.5);const L=-a.z;if(L<.26||L>(u?3.45:1.9))return;const O=t.elements;if(a.x*O[8]+a.y*O[9]+a.z*O[10]<.06*L)return;const V=o.projectionMatrix.elements,M=a.x*V[0]/L,I=a.y*V[5]/L,D=Math.hypot(M,I);if(u?Math.abs(M)>.84||Math.abs(I)>.82:D>m)return;const W=D+.07*L-(s===g?.11:0)-(u?2:0);if(W>=n)return;b.copy(d).lerp(v,.5).applyMatrix4(o.matrixWorld);const B=o.position;for(const q of e){const F=q.acrossX?"z":"x",E=q.acrossX?"x":"z",G=(q.plane-B[F])/(b[F]-B[F]);if(!(G>0&&G<1))continue;const Q=B[E]+G*(b[E]-B[E]),P=B.y+G*(b.y-B.y);if(Q>q.lo&&Q<q.hi&&P>q.bottom&&P<q.top)return}n=W,i=s,h=L,f=.5*Math.abs(d.z-v.z)+.013}return function(o,u,m,w,k,z,S){var O;if(i=null,n=1/0,S){const V=(w==null?void 0:w.talking)??-1,M=((w==null?void 0:w.speed)??0)<.3;if(V>0&&u[V]&&c(u[V],o,!0,.4),M&&!i){for(let I=1;I<u.length;I++){const D=u[I];c(D,o,!1,g===D?.39:.3)}for(const I of m)I.actor&&c(I.actor,o,!!I.talking,g===I.actor?.39:.3)}}if((z||l.strength<.12)&&(x=0),i){if(g!==i&&!z&&l.strength>=.12){const V=Math.abs(1/l.metres-1/h);p=1/l.metres,r=l.halfSpan,x=V<.025?0:.14+.12*Math.min(1,V/.72),y=0}if(x&&(y+=k)<x){const V=y/x,M=V*V*V*(10+V*(6*V-15));l.metres=1/(p+(1/h-p)*M),l.halfSpan=r+(f-r)*M}else x=0,l.metres=h,l.halfSpan=f}const L=i?1:0;return!S||z?l.strength=L:l.strength+=(L-l.strength)*-Math.expm1(-k*(i?7:17)),l.strength<.002&&!i&&(l.strength=0),(i||l.strength===0)&&(g=i),l.subject=((O=i==null?void 0:i.mesh)==null?void 0:O.name)??null,l}}function E2(e,t,a,d=.024){const v=.5*d*e;return v*v*t/(2*d*a*Math.max(.05,t-v))}const Ka=`// Distances in metres. Blur radius is positive behind both eyes, negative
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
`,O2={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1],enamel:[12,"19504f",.22],opal:[10,"a77541",.1,2],pilot:[10,"238575",0,2]};function H2(){const e=new d1;e.moveTo(0,66).lineTo(19,80).lineTo(32,80).lineTo(32,13).lineTo(47,13).lineTo(47,0).lineTo(0,0).lineTo(0,13).lineTo(16,13).lineTo(16,60).lineTo(0,50).closePath();const t=new d1;t.moveTo(56,55).bezierCurveTo(57,91,112,89,112,57).bezierCurveTo(112,39,92,31,76,14).lineTo(112,14).lineTo(112,0).lineTo(56,0).lineTo(56,13).bezierCurveTo(77,36,96,44,96,57).bezierCurveTo(96,71,73,72,71,55).closePath();const a=new d1;a.moveTo(125,0).lineTo(125,80).lineTo(153,80).bezierCurveTo(184,80,190,53,171,42).bezierCurveTo(194,33,185,0,155,0).closePath();for(const d of[14,48]){const v=new Di;v.moveTo(141,d).lineTo(155,d).bezierCurveTo(170,d,170,d+18,155,d+18).lineTo(141,d+18).closePath(),a.holes.push(v)}return[e,t,a]}function _2(e,t){const a=[],d=[];let v=0,b=0,l=0;const{w:i,h:n,finish:h,kind:f}=e,g=i/2,p=f==="roller",r=f==="frosted",y=f==="panel",x=f==="bamboo",c=e.axis==="x"?-Math.PI/2:0;function s(M,I,D,W,B){M.translate(D,W,B).rotateY(c).translate(e.x,e.y,e.z);const q=.92+.13*(.5+.5*Math.sin(1.82*v));a.push({g:M,o:{},mat:O2[I],gain:q}),v+=M.attributes.position.count}function o(M,I,D,W,B,q,F,E=0){const G=new xt(B,q,F);E&&G.rotateX(E),s(G,M,I,D,W)}function u(M,I,D,W,B,q,F="n",E=8){const G=new ot(B,B,q,E);F==="n"&&G.rotateX(Math.PI/2),F==="u"&&G.rotateZ(Math.PI/2),s(G,M,I,D,W)}function m(M){l=M,b=v}function w(){d.push({leaf:l,first:3*b,last:3*v})}o(p?"dark":"metal",0,n-.036,0,i+.065,.078,p?.198:.118);for(const M of[-1,1]){const I=M*(g+.008);o("dark",I,n*.5,0,.031,n,.081),o(r?"silver":x?"wood":h,I,n*.5,0,.023,n,.097),o("dark",0,n-.08,M*.037,i,.015,.022),p&&o("metal",I,n-.126,0,.062,.21,.163)}if(p){m(0);const M=Math.ceil((n-.101)/.097),I=(n-.101)/M;for(let D=0;D<M;D++){const W=.095+I*(D+.5);o(D===4||D===5?"cream":D===6?"rust":h,0,W,0,i-.018,I+.001,.034,.082),o(D%9===7?"rust":"metal",0,W-I*.406,0,i-.025,.014,.052);for(const q of[-1,1])if(D%4===1&&u("dark",q*(g-.043),W,0,.008,.048,"n",6),D>M-6&&D<M-2)for(let F=1;F<14;F++)o("dark",q*g*(F-.083)/14,W,0,g/18,.021,.041)}o("metal",0,.071,0,i-.012,.087,.084),o("rubber",0,.019,0,i-.022,.031,.042),u("brass",0,.073,0,.034,.108,"n",12);for(const D of[-1,1]){for(const W of[-.36,.36]){for(const B of[-1,1])u("rust",W+.09*B,.079,.059*D,.013,.048);u("silver",W,.079,.083*D,.014,.202,"u")}o("rubber",0,.073,D*.055,.022,.004,.007)}w()}else for(const M of x?[1]:[-1,1]){m(M);const I=x?i-.019:g-.013,D=x?0:M*(g*.5+.002),W=r?M*.038:0,B=r?"silver":x?"wood":f==="gate"?"dark":h;if(f==="gate"){for(let F=1;F<=13;F++){const E=D+I*(F/14-.5);o(F%4?"metal":"rust",E,n*.5,0,.024,n-.131,.025),o("ochre",E,n-.237,0,.032,.163,.036)}for(const F of[.22,.9,1.12,n-.33])o(h,D,F,0,I,.06,.051);o("metal",D,1,0,I,.165,.029);for(let F=0;F<10;F++)o(F%2?"dark":"ochre",D+I*((F+.5)/10-.5),1,0,I*.097,.154,.036)}else if(r){o("frosted",D,n*.5,W,I-.05,n-.099,.017);for(let F=1;F<=12;F++)o("frosted",D+I*(F/13-.5),n*.5,W,.009,n-.103,.024);for(let F=0;F<3;F++)o("cream",D,1.31+.043*F,W,I-.028,.018,.027)}else if(x){o("wood",D,n/2,0,I-.022,n-.045,.019);const F=I/19;for(let E=0;E<19;E++){const G=D+F*(E-9);o("wood",G,.567,0,F-.003,1.03,.031),o("wood",G,1.681,0,.023,n-1.18,.034),E%2===1&&o("mint",G,1.54,0,.032,.195,.037)}for(const E of[.157,.902,1.094,1.492,1.586,2.08])o("wood",D,E,0,I,.047,.044);for(let E=0;E<15;E++)o("wood",D,1.198+E*.069,0,I-.045,.046,.03,.397);if(e.id==="flat"){for(const C of[-1,1])o("dark",C*.129,1.628,.029,.032,.114,.014),o("brass",C*.737,1.657,.026,.01,1.111,.012),o("brass",C*.737,.568,.019,.01,.943,.01);o("brass",0,1.628,.04,.331,.164,.01),o("enamel",0,1.628,.046,.321,.154,.004);for(const C of[-1,1])o("brass",0,1.628+C*.064,.049,.289,.0028,.002),o("brass",C*.145,1.628,.049,.0028,.13,.002),u("brass",C*.127,1.628,.05,.006,.005,"n",12),o("dark",C*.127,1.628,.0529,.007,.0014,.001);const E=H2(),G=new Ni(E,{depth:3,bevelThickness:.9,bevelSize:1.2,bevelSegments:1,curveSegments:5});s(G.scale(.001,.001,.001),"brass",-.092,1.588,.048);const Q=new Vi(E,5);s(Q.scale(.001,.001,.001),"opal",-.092,1.588,.052);const P=g-.165;o("brass",P,1.31,.034,.131,.199,.025),o("dark",P,1.31,.05,.121,.189,.009),o("pilot",P,1.365,.055,.069,.006,.002);for(const C of[.018,.026,.034])s(new S0(C,.0016,4,16,Math.PI*1.36).rotateZ(-.56),"silver",P,1.295,.056);u("pilot",P,1.295,.056,.006,.002,"n",12)}}else{o(y?"wood":h,D,n/2,0,I-.025,n-.056,.039);for(const F of[-1,1]){const E=F*.026,G=y?"wood":"metal";o(h,D,.588,E,I-.106,.914,.021),o(h,D,(n+1.059)/2,E,I-.106,n-1.25,.02);for(const Q of[.135,1.041,n-.112])o(G,D,Q,F*.038,I-.069,.032,.018);y||o("cream",D,1.197,F*.038,I-.056,.067,.012),o("dark",D,n-.526,F*.04,I*.71,.548,.014);for(let Q=0;Q<8;Q++)o(Q===6&&!y?"rust":h,D,n-.743+Q*.064,F*.056,I*.697,.045,.021,.423*F);for(let Q=0;Q<3;Q++)o("metal",D+(Q-1)*I*.24,.616,F*.036,.015,.707,.013);for(const Q of[-1,1])for(const P of[.18,.993,n-.155])u("brass",D+Q*(I*.5-.091),P,F*.038,.008,.011,"n",6)}}for(const F of[-1,1])o(B,D+F*(I/2-.021),n/2,W,.042,n-.025,r?.03:.075),o(B,D,F<0?.061:n-.049,W,I,.076,r?.036:.076);const q=r?D-I*.5+.061:ia(e,M,0);if(!r||M===-1)for(const F of[-1,1]){const E=r?"silver":"brass";o("dark",q,1.036,W+F*.04,.059,.372,.016);for(const G of[.9,1.175])u(E,q,G,W+F*.065,.016,.052);u(E,q,Mn.height,W+F*Mn.depth,Mn.radius,Mn.length,"v",10),r||u("brass",q,.805,F*.044,.022,.019,"n",12)}w()}const[[,k]]=W0({parts:a}),z=k.attributes.position,S=z.array.slice();z.setUsage(zt),k.boundingSphere=new on(new pe(e.x,e.y+n/2,e.z),Math.hypot(i*(x?1.53:1.04),n*.55));const L=new Ce(k,t);L.name="Door • "+e.name;let O=-1;function V(M){if(M===O)return!1;O=M;const I=p?1:e.axis==="x"?2:0;for(const{leaf:D,first:W,last:B}of d){const q=B1(e,D,M);for(let F=W+I;F<B;F+=3)z.array[F]=p?Math.min(S[F]+q,e.y+n-.024):S[F]+q}return z.clearUpdateRanges(),z.addUpdateRange(d[0].first,z.array.length-d[0].first),z.needsUpdate=!0,M===0||M===1}return V(1),{mesh:L,move:V}}function W2(e,t){const a=gn.map(v=>_2(v,t)),d=new Rt;d.name="Shutters and gates";for(const{mesh:v}of a)d.add(v);return e.add(d),function(b){var i;let l=!1;for(let n=0;n<a.length;n++)a[n].move(((i=b==null?void 0:b.list[n])==null?void 0:i.f)??1)&&(l=!0);return l}}function G2(e,t){const a=new Gn().copy(new nn(.315,.315));let d=[];for(let l of[-1,1])for(let i=0;i<5;i++)d.push(21.43+i*1.11,2.524,-10+l*2.693);a.setAttribute("centre",new p0(new Float32Array(d),3)),a.instanceCount=10;const v=new Ce(a,new Pt({uniforms:t,side:P0,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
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
  gl_FragColor=vec4(x,1.);}`}));v.frustumCulled=!1,e.add(v);const b=new s1(new ot(.092,.092,2.39,20),new Pt({uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let l=0;l<2;l++)b.setMatrixAt(l,new Oe().makeTranslation(26.84,1.705,-10+(l?-.677:.677)));e.add(b)}const X2={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function $2(e,t){const a=[],d=[],v=Math.PI;let b=0;function l(m,w){w.translate(Ha,0,0),a.push({g:w,o:{},mat:X2[m],gain:.932+.061*Math.cos(b)}),b+=w.attributes.position.count}function i(m,w,k,z,S,L,O,V=0,M=0,I=0){const D=new xt(S,L,O);(V||M||I)&&D.applyMatrix4(new Oe().makeRotationFromEuler(new Zt(V,M,I))),l(m,D.translate(w,k,z))}function n(m,w,k,z,S=7){const L=new pe(...k).sub(new pe(...w)),O=new ot(z,z,L.length(),S);O.applyQuaternion(new Kt().setFromUnitVectors(new pe(0,1,0),L.normalize())),l(m,O.translate(...w.map((V,M)=>(V+k[M])*.5)))}function h(m,w,k,z,S,L,O=!1){const V=new S0(S,L,4,16);O&&V.rotateY(v/2),l(m,V.translate(w,k,z))}i("black",0,1.043,0,2.042,.276,8.379),i("blue",0,1.189,0,2.264,.143,8.611),i("cream",0,1.255,0,2.299,.053,8.61),i("black",0,.712,0,1.652,.592,2.419),i("oxblood",0,2.172,-1.597,1.686,1.831,5.105),i("cream",0,2.056,-1.615,1.714,.202,5.115),i("metal",0,3.106,-1.611,1.771,.109,5.236),i("black",0,3.181,-.311,.55,.116,.511),n("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),n("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const m of[-3.282,-1.956]){n("black",[0,3.132,m],[0,3.199,m],.571,16);for(let w=-6;w<=6;w++)i("metal",w*.079,3.205,m,.029,.042,2*Math.sqrt(.296-(w*.079)**2))}i("red",0,2.421,2.143,2.107,2.309,2.361),i("metal",0,3.604,2.166,2.236,.116,2.688),i("cream",0,2.05,2.141,2.144,.217,2.395),i("red",0,1.854,3.735,2.005,1.151,.923),i("cream",0,2.384,3.756,2.026,.093,.936),i("red",0,3.629,3.401,2.281,.061,.404,-.116),i("black",0,2.995,3.355,1.914,.881,.08);for(const m of[-1,1]){i("glass",m*.473,2.997,3.401,.864,.789,.025),i("black",m*1.075,2.994,2.437,.067,.908,1.363),i("glass",m*1.118,2.995,2.437,.033,.804,1.261),i("silver",m*1.136,2.987,2.477,.026,.828,.047),i("metal",m*1.084,2.417,1.384,.094,1.989,.638),i("blue",m*1.147,2.418,1.384,.037,1.947,.574),i("glass",m*1.172,2.965,1.384,.023,.819,.453),n("silver",[m*1.178,2.163,1.538],[m*1.178,2.163,1.296],.019),n("black",[m*.799,2.574,3.432],[m*.32,3.124,3.432],.016),n("metal",[m*.194,2.971,3.434],[m*.548,3.349,3.434],.017),n("cream",[m*.805,3.636,2.69],[m*.805,3.712,2.69],.061),n("brass",[m*.805,3.736,2.526],[m*.805,3.736,2.996],.052),n("black",[m*.805,3.736,2.996],[m*.805,3.736,3.081],.093),i("cream",m*.471,1.859,4.209,1.043,.172,.029,0,0,m*.376),i("cream",1.013*m,2.045,3.755,.035,.212,.913);const w=.692*m;n("black",[w,2.146,4.18],[w,2.146,4.288],.138,12),h("silver",w,2.146,4.296,.132,.021),n("lamp",[w,2.146,4.284],[w,2.146,4.303],.113,12),n("black",[w,1.658,4.212],[w,1.658,4.271],.068,10),n("marker",[w,1.658,4.261],[w,1.658,4.274],.049,10),n("marker",[w,2.774,-4.219],[w,2.774,-4.134],.084,10);for(let z=0;z<5;z++){const S=.457-z*.998;i("metal",m*.864,2.588,S,.046,.764,.904),i("black",m*.897,2.588,S,.022,.671,.824),i("red",m*.866,1.632,S,.056,.537,.906);for(let L=0;L<7;L++)i(L===1?"rust":"blue",m*.921,2.319+.091*L,S,.064,.035,.785,0,0,.28*m);i("silver",m*.899,1.823,S,.023,.031,.21)}for(let z=0;z<7;z++){const S=.823-.802*z;n("metal",[1.095*m,1.263,S],[1.095*m,2.105,S],.019),n("rust",[1.095*m,1.27,S],[1.095*m,1.407,S],.047)}n("yellow",[m*1.095,2.105,-4.067],[m*1.095,2.105,.839],.026);for(let z=0;z<4;z++)i("silver",m*1.134,.518+z*.201,1.396,.127,.047,.534);n("yellow",[m*1.185,1.154,1.829],[m*1.185,2.396,1.829],.022),n("rust",[m*.89,.671,-1.051],[m*.89,.671,1.05],.155,10),i("red",0,.856,m*4.206,2.164,.589,.174),i("black",0,.529,m*4.259,1.917,.182,.099),i("black",0,.785,m*4.484,.324,.35,.453),i("rust",0,.782,m*4.669,.42,.29,.129);for(let z=-4;z<=4;z++)i(z%2?"yellow":"black",z*.226,.661,m*4.311,.222,.19,.037,0,0,-.482);for(const z of[-1,1])n("black",[z*.698,.965,m*4.27],[z*.698,.965,m*4.511],.088),n("metal",[z*.698,.965,m*4.506],[z*.698,.965,m*4.57],.15,10),n("rubber",[z*.392,.939,m*4.26],[z*.346,.536,m*4.497],.027),n("brass",[z*.346,.526,m*4.497],[z*.386,.484,m*4.468],.038);const k=m*2.537;i("metal",0,.8,k,1.673,.248,2.286);for(const z of[-1,1]){i("metal",z*.94,.621,k,.145,.232,1.751);for(let S=0;S<4;S++)i("rust",z*.951,.711+S*.063,k,.174,.037,.726-S*.097);i("metal",z*.929,.848,k,.212,.097,.434)}}i("black",0,2.108,4.242,.778,.323,.061);for(const m of[-1,1]){const w=m*.139;for(const k of[1.99,2.225])i("cream",w,k,4.282,.18,.033,.026);i("cream",w+.085,2.107,4.283,.032,.238,.024),m<0?i("cream",w-.085,2.107,4.283,.032,.238,.024):i("cream",w,2.107,4.283,.181,.028,.022)}const f=.397,g=.219+f;for(const m of[-3.319,-1.755,1.755,3.319]){const w=b*3;n("black",[-.718,g,m],[.718,g,m],.087,8);for(const k of[-1,1]){n("black",[.465*k,g,m],[.654*k,g,m],f,16),h("silver",k*.604,g,m,.368,.032,!0),n("rust",[.652*k,g,m],[.745*k,g,m],.148,9);for(let z=0;z<8;z++){const S=z*v/4;n("metal",[k*.691,g+.134*Math.sin(S),m+.134*Math.cos(S)],[k*.691,g+.344*Math.sin(S),m+.344*Math.cos(S)],.033,5)}i("yellow",.716*k,g+.276,m,.022,.094,.062)}d.push({first:w,last:b*3,z:m})}const[[,p]]=W0({parts:a}),r=p.attributes.position,y=p.attributes.normal,x=r.array.slice(),c=y.array.slice();r.setUsage(zt),y.setUsage(zt),p.boundingSphere=new on(new pe(Ha,1.92,0),5.38);const s=new Ce(p,t);s.name="Hẻm Tàu • 03",e.add(s);let o=NaN;function u(m,w){const{z:k}=Mr(m);if(o===k)return;const z=(k+33.81)/f,S=Math.cos(z),L=Math.sin(z);for(let O=2;O<d[0].first;O+=3)r.array[O]=x[O]+k;for(const O of d)for(let V=O.first+1;V<O.last;V+=3){const M=x[V]-g,I=x[V+1]-O.z;r.array[V]=g+S*M-L*I,r.array[V+1]=k+O.z+S*I+L*M,y.array[V]=S*c[V]-L*c[V+1],y.array[V+1]=S*c[V+1]+L*c[V]}y.clearUpdateRanges(),y.addUpdateRange(d[0].first,y.array.length-d[0].first),r.needsUpdate=y.needsUpdate=!0,p.boundingSphere.center.z=k,o=k}return u(0),u}function Y2(e,t){const a=new Rt;a.name="M1 • suburban express",e.add(a),a.position.z=Fs;let d;function v(){const b=[];function l(f,g,p,r,y){b.push({g:g.translate(p,r,y),mat:en[f],gain:.98,o:{}})}const i=(f,g,p,r,y,x,c)=>l(f,new xt(y,x,c),g,p,r),n=(f,g,p,r,y,x=.025)=>l(f,new ot(x,x,y,8),g,p,r),h=f=>{const[[,g]]=W0({parts:b}),p=g.attributes.params;for(let y=0;y<p.count;y++)p.setX(y,-3);const r=new Ce(g,t);return r.name=f,a.add(r),b.length=0,r};i("rubber",0,-.084,0,15.55,.15,2.95),i("cream",0,2.713,0,15.56,.139,2.96),i("bluePaint",0,2.917,0,14.72,.31,2.55);for(const f of[-1,1]){i("midnight",f*7.705,1.33,0,.125,2.69,2.91),i("black",f*7.705,-.294,0,.107,.473,2.84),i("ivory",f*7.79,1.26,0,.049,2.46,2.42),i("midnight",f*7.83,1.6,0,.04,1.19,2.25),i("led",f*7.866,.52,.825,.015,.158,.364),i("alarm",f*7.866,.52,-.825,.015,.123,.264),i("led",0,2.605,f*.897,14.83,.046,.132),i("metal",0,2.413,f*.728,14.77,.051,.048);for(let g=-9;g<=9;g++){const p=g*.741;n("black",p,2.307,f*.728,.219,.012),l("mustard",new S0(.089,.015,6,14),p,2.091,f*.728)}for(const g of[-1,1]){const p=g*1.441;i("ivory",f*4.382,.444,p,6.654,.896,.087),i("bluePaint",f*4.382,.598,p-.061*g,6.647,.247,.069),i("yellow",f*4.382,.824,p-.061*g,6.647,.032,.067),i("bluePaint",f*4.382,.598,p+.061*g,6.647,.247,.069),i("ivory",f*4.382,2.375,p,6.654,.624,.087),i("midnight",f*4.377,2.144,p,6.639,.178,.109);for(let r=0;r<4;r++){const y=f*(1.17+r*2.132);i("midnight",y,1.494,p,.233,1.258,.113),i("metal",y,1.487,p,.073,1.256,.126)}i("bluePaint",f*4.33,.49,g*1.092,5.85,.144,.505),i("bluePaint",f*4.33,.72,g*1.322,5.85,.463,.113);for(let r=0;r<9;r++)i("black",f*(1.731+.647*r),.57,g*1.092,.016,.011,.504);for(const r of[1.169,3.445,6.912])n("metal",f*r,1.364,g*.796,2.628);for(const r of[5.14,6.38])l("black",new ot(.372,.372,.138,20).rotateX(Math.PI/2),f*r,-.478,g*.72)}}i("midnight",0,1.31,1.44,2.135,2.631,.091),i("midnight",0,2.45,-1.44,2.19,.413,.094),i("led",0,2.414,-1.38,1.18,.055,.013),i("led",0,2.414,-1.5,1.18,.055,.013),h("M1 · body"),d=[-1,1].map(f=>{i("metal",0,.361,0,1.044,.722,.062),i("bluePaint",0,.481,0,1.044,.19,.073),i("metal",0,2.14,0,1.044,.222,.062);for(const g of[-1,1])i("metal",g*.478,1.416,0,.087,1.502,.069),i("rubber",g*.438,1.397,0,.031,1.346,.074),i("mustard",g*.505,1.073,0,.03,2.052,.076);return i("rubber",0,2.01,0,.856,.051,.073),i("rubber",0,.734,0,.856,.046,.073),h("M1 · sliding door "+f)})}return(b,l)=>{if(a.visible=!!b||l.z>180,!a.visible)return;d||v(),a.position.x=(b==null?void 0:b.x)??Rs(l).x;const i=.529+.989*((b==null?void 0:b.open)??0);d[0].position.set(-i,0,-1.33),d[1].position.set(i,0,-1.33)}}const Z2={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},fo=.646,U1=.636,xn=(...e)=>new pe(...e),C0=(e,t,a)=>{const d=Math.min(1,Math.max(0,(a-e)/(t-e)));return d*d*(3-2*d)};function K2(){const e=[],t=[];let a=0;function d(g,p,r,y,x){g.translate(r,y,x),e.push({g,mat:Z2[p],gain:1,o:{}}),a+=g.attributes.position.count*3}function v(g,p,r,y,x,c,s){d(new xt(x,c,s),g,p,r,y)}function b(g,p,r,y,x,c,s=!1,o=12){const u=new ot(x,x,c,o);s&&u.rotateZ(Math.PI/2),d(u,g,p,r,y)}function l(g){const p=a,r=new Oe;return g(),t.push({start:p,end:a,m:r}),r}const i=Ai.map((g,p)=>{const r=p%2?"orange":"yellow",y=l(()=>{b("iron",0,-.098,0,.179,.188),v(r,0,-.013,0,.284,.184,.213),b("wire",0,0,0,.14,.324,!0,18);for(const u of[-1,1])b("silver",u*.162,0,0,.103,.038,!0)}),x=[fo,U1].map((u,m)=>l(()=>{v(r,0,u/2,0,.144,u,.118),v("iron",0,u*.518,-.067,.099,u*.639,.022),b("wire",-.084,u*.516,.017,.018,u*.839,!1,7),b("silver",.094,u*.509,0,.022,u*.712,!1,7),b("brass",.094,u*.647,0,.028,u*.215);for(const w of[.135,u-.139])v("wire",0,w,0,.218,.03,.129);b("iron",0,u,0,m?.099:.128,.206,!0,16);for(const w of[-1,1])b(r,w*.113,u,0,m?.073:.109,.033,!0),b("silver",w*.133,u,0,.049,.021,!0),b("wire",w*.149,u,0,.022,.013,!0,6)})),c=l(()=>{b("iron",0,-.088,0,.076,.114),b("silver",0,-.143,0,.069,.066),v("wire",0,-.183,0,.234,.064,.143),v("led",0,-.182,.073,.057,.014,.006),v("led",0,-.182,-.073,.057,.014,.006)}),s=[-1,1].map(u=>l(()=>{v("silver",0,-.238,0,.026,.105,.059),v("brass",-u*.01,-.28,0,.02,.023,.059)})),o=l(()=>{v("wire",0,0,0,.138,.025,.133),v("silver",0,.014,0,.103,.006,.092);for(const u of[-1,1])v("brass",0,0,u*.066,.104,.012,.007)});return{cell:g,base:y,links:x,wrist:c,fingers:s,die:o}}),n=[-1,1].map(g=>l(()=>{v("face",0,1.2,0,.104,2.388,.937);for(const p of[-1,1]){v("enamel",p*.052,.626,0,.028,.952,.81),v("wire",p*.052,1.794,0,.031,.744,.805);for(let r=0;r<8;r++)v("iron",p*.075,1.51+r*.082,0,.032,.047,.769);v("chalk",p*.057,1.27,0,.024,.089,.942),v("wire",p*.081,1.269,0,.027,.021,.941);for(let r=0;r<8;r++)v(r%2?"yellow":"wire",p*.057,.12,(r-3.5)*.111,.03,.087,.111);v("brass",p*.087,.911,-g*.337,.038,.332,.039),v("hot",p*.058,2.229,-g*.301,.015,.018,.236)}v("wire",0,1.2,-g*.472,.114,2.395,.022)})),h=l(()=>{for(let g=0;g<5;g++){const p=g*.127;v(g===0?"led":"silver",.532*Math.cos(p),.532*Math.sin(p),0,.034,.048,.049)}}),[[,f]]=W0({parts:e});return f.boundingSphere=new on(xn(38.16,1.43,29.15),9.87),{g:f,bones:t,arms:i,door:n,halo:h}}function Q2(e,t){const{base:a,links:d,wrist:v,fingers:b,die:l,cell:[i,n,h]}=e,f=C0(.035,.081,t)-C0(.532,.58,t),g=C0(.143,.449,t)-C0(.641,.951,t),p=C0(.082,.207,t)-C0(.385,.509,t)+C0(.582,.708,t)-C0(.891,1,t),r=xn(i,1.495,n-.417*h),y=xn(i+1.028*(g-.5),1.419+.316*p,n+.295*h),x=y.clone().sub(r),c=x.length();x.divideScalar(c);const s=xn(x.z,0,-x.x).normalize(),o=xn().crossVectors(x,s),u=(fo*fo-U1*U1+c*c)/(2*c),m=r.clone().addScaledVector(x,u).addScaledVector(o,Math.sqrt(Math.max(0,fo*fo-u*u)));function w(z,S,L){const O=xn().subVectors(L,S).normalize();z.makeBasis(s,O,xn().crossVectors(s,O)).setPosition(S)}a.makeRotationY(Math.atan2(x.x,x.z)).setPosition(r),w(d[0],r,m),w(d[1],m,y),v.makeTranslation(y.x,y.y,y.z);for(let z=0;z<2;z++)b[z].makeTranslation(y.x+(z*2-1)*(.116-.027*f),y.y,y.z);const k=t>.065&&t<.551;l.makeTranslation(k?y.x:i-.514,k?y.y-.297:1.12,y.z)}function J2(e,t){const{g:a,bones:d,arms:v,door:b,halo:l}=K2(),i=new Ce(a,t);i.name="Assembly • two-link arms, transfer halo and secure sliding gate",e.add(i);const{position:n,normal:h}=a.attributes;n.setUsage(zt),h.setUsage(zt);const f=n.array,g=h.array,p=f.slice(),r=g.slice();let y=null,x=0,c=0,s=0,o=!0;function u(m,w={}){var V;const k=y===null?0:Math.min(.12,Math.max(0,m-y));y=m;const z=w.authorized?1:0,S=s;s+=Math.max(-k*1.73,Math.min(k*1.73,z-s));const L=Math.min(1,Math.max(0,w.supply??1));c+=k*L*(w.chips?.364:.214),x+=k*L*(w.upload?3.3:.415);const O=(V=w.body)==null?void 0:V.p;if(!(!o&&O&&(O.x<21||O.z<10||O.z>46))&&!(!o&&!L&&s===S)){o=!1;for(let M=0;M<v.length;M++)Q2(v[M],(c+M*.284)%1);for(let M=0;M<2;M++)b[M].makeTranslation(45.6,0,29+(M*2-1)*(.475+C0(0,1,s)*.979));l.makeRotationZ(x).setPosition(40.593,1.5,32.592);for(const{start:M,end:I,m:D}of d){const W=D.elements;for(let B=M;B<I;B+=3){const q=p[B],F=p[B+1],E=p[B+2],G=r[B],Q=r[B+1],P=r[B+2];for(let C=0;C<3;C++)f[B+C]=q*W[C]+F*W[C+4]+E*W[C+8]+W[C+12],g[B+C]=G*W[C]+Q*W[C+4]+P*W[C+8]}}n.needsUpdate=h.needsUpdate=!0}}return u(0),u}const b1=0,x1=1,oo=2;function ec(e,t,a){if(t==="outbound"||t==="inbound"){if(!a||a.dir!==-1)return oo;if(t==="outbound"){if(a.from!==e||a.done>=a.outSpan)return oo}else{if(a.to!==e||a.done<a.outSpan)return oo;if(a.remaining>=a.inSpan+17)return a.remaining<a.inSpan+25?x1:oo}return a.crossingBusy?x1:b1}return(a==null?void 0:a.from)!==e||a.dir!==t||a.crossingBusy?b1:a.phase==="up"&&a.vertical>.85?x1:a.phase==="merge"?oo:b1}function tc(){const e=[];function t(d,v=0){d.setAttribute("tag",new Bt(new Int8Array(d.attributes.position.count).fill(v),1)),e.push(d)}const a=(d,v,b,l,i,n)=>t(new xt(d,v,b).translate(0,l,i),n);a(.079,.35,.078,.52,0,-3),a(.165,.037,.1,.686,0,-3),a(.317,.766,.155,0,0),a(.296,.738,.015,0,.082,-2),a(.274,.718,.011,0,.092);for(let d=0;d<3;d++){const v=(1-d)*.231;t(new ot(.102,.106,.031,16).rotateX(Math.PI/2).translate(0,v,.108),-1),t(new Bi(.089,16).translate(0,v,.125),d+1),t(new ot(.107,.107,.101,12,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).translate(0,v,.153))}return ko(e)}function nc(e,t){const a=[];for(const n of Ns){let x=function(o,u,m,w,k,z=1){const S=new Oe().makeRotationY(k);S.scale(new pe(z,z,z)).setPosition(f+u*r+w*y,p+m,g-u*y+w*r),a.push({st:n,role:o,matrix:S})};const{yaw:h,deckX:f,deckZ:g,y:p}=n,r=Math.cos(h),y=Math.sin(h);for(const o of[-1,1])x(o,.709,1.59,-o*1.422,h+(o<0?Math.PI:0),.68);x("inbound",-1.01,2.13,1.422,h);const c=Uo(n.s-n.before,er-.07),s=new Oe().makeRotationY(c.yaw).setPosition(c.x,c.y+1.74,c.z);a.push({st:n,role:"outbound",matrix:s})}const d=tc(),v=new p0(new Uint8Array(a.length),1);v.setUsage(zt),d.setAttribute("aspect",v);const b=new Pt({uniforms:t,side:P0,vertexShader:`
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
 `}),l=new s1(d,b,a.length);l.name="Skyway · merge signals",l.frustumCulled=!1;const i=new Rt;return i.add(l),e.add(i),(n,h)=>{const f=h==null?void 0:h.position;if(l.count=0,!f||f.y>10)for(const{st:g,role:p,matrix:r}of a){if(f&&(g.deckX-f.x)**2+(g.deckZ-f.z)**2>48**2)continue;const y=l.count++;l.setMatrixAt(y,r);const x=ec(g,p,n),c=p==="inbound"?0:p==="outbound"?3:p===1?6:9;v.setX(y,c+x)}l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=v.needsUpdate=!0)}}function oc(e,t,a){const d=[],v=[],b=Math.PI*2;function l(m,w,k,z){d.push(...w,...k,...z),v.push(m,m,m)}function i(m,w,k){for(let z=0;z<w.length;z++){const S=(z+1)%w.length;l(m,w[z],k[z],k[S]),l(m,w[z],k[S],w[S])}}function n(m,w){for(let k=1;k<w.length-1;k++)l(m,w[0],w[k],w[k+1])}function h(m,w){const k=L=>w.map(([O,V,M])=>[L*M,V,O]),z=k(-1),S=k(1);i(m,z,S),n(m,z),n(m,S.reverse())}const f=(m,w,k,z,S,L,O=0)=>Array.from({length:m},(V,M)=>{const I=O+M*b/m;return[w+S*Math.cos(I),k,z+L*Math.sin(I)]});for(const m of[-.59,.59]){const w=k=>Array.from({length:8},(z,S)=>[k,.26+.26*Math.cos(S*b/8),m+.26*Math.sin(S*b/8)]);i(0,w(-.055),w(.055));for(const k of[-.055,.055])n(7,[[k,0,m-.26],[k,.52,m-.26],[k,.52,m+.26],[k,0,m+.26]])}h(1,[[-.432,.19,.112],[.198,.19,.143],[.763,.55,.151],[.753,.724,.179],[-.018,.745,.193]]),h(8,[[-.645,.251,.073],[-.291,.215,.119],[-.346,1.01,.208],[-.619,1.03,.135]]);const g=f(6,0,.715,.083,.163,.15),p=f(6,0,1.271,-.031,.212,.176);i(2,g,p),n(2,p);const r=f(5,0,1.272,-.063,.115,.122,-Math.PI/2),y=f(5,0,1.486,-.071,.158,.188,-Math.PI/2);i(3,r,y),n(3,r);for(let m=0;m<5;m++)l(3,y[m],y[(m+1)%5],[0,1.626,-.057]);for(const m of[-1,1]){const w=f(3,m*.176,.575,-.244,.089,.104,-Math.PI/2),k=f(3,m*.167,.27,-.193,.09,.179,-Math.PI/2);i(9,w,k);const z=f(3,m*.219,1.019,-.143,.082,.1,Math.PI/2),S=f(3,m*.19,.992,-.444,.063,.062,Math.PI/2).map(([L,O,V])=>[L,O+V+.444,-.444]);i(2,z,S),n(2,S);for(let L=0;L<3;L++){const O=(L+1)%3;l(9,w[L],w[O],[m*.116,.802,.143]),l(2,z[L],z[O],[m*.176,1.273,-.026])}}h(4,[[.477,.707,.247],[.883,.707,.247],[.883,1.182,.247],[.477,1.182,.247]]);function x(m,w,k,z,S,L){const O=[-z/2,k-S/2,w],V=[z/2,k-S/2,w],M=[z/2,k+S/2,w],I=[-z/2,k+S/2,w];l(m,O,V,M),l(m,M,I,O),l(m,O,I,[-z/2,k,w-L*.106]),l(m,M,V,[z/2,k,w-L*.106])}x(5,-.634,.946,.262,.118,-1),x(6,.765,.613,.252,.098,1);const c=new Ct;c.setAttribute("position",new dt(d,3)),c.setAttribute("piece",new Xn(v,1)),c.computeVertexNormals();const s=m=>new p0(new Float32Array(a*m),m).setUsage(zt);c.setAttribute("trim",s(3));const o=new Pt({glslVersion:Sn,side:P0,uniforms:t,vertexShader:`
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
   }`}),u=new s1(c,o,a);return u.name="Skyway · distant",u.count=0,u.frustumCulled=!1,u.instanceColor=s(3),u.instanceMatrix.setUsage(zt),e.add(u),u}function ac(e){if(e.userData.monitor)return!1;const{x:t,y:a,z:d}=e.position;return a>=8?!0:!(e.matrixWorld.elements[9]>(a<3.2?0:.08)||d>-15&&d<15&&(t>-8&&t<14.1||t>20.1&&t<28.1||t>32&&t<42)||d>15&&d<23&&t>14&&t<20.1&&(a<3.2||d>17)||d>24&&t>28||d>23&&t>-8&&t<13.15&&(d<29||d>39))}function sc(){const e=nr(0,1),t=Math.ceil(mo),a=mo/t;for(const b of[-1,1]){const l=new Float32Array(t+1);for(let h=0;h<t;h++)l[h+1]=l[h]+a/Math.min(b>0?7.38:7.71,or((h+.5)*a,b));const i=l[t];let n=0;for(const h of e)if(h.dir===b){const f=(n+.5)/ar;n++,h.clock=l,h.phase=i*(.51*h.s/mo+.49*f)}}let d,v;return(b,l=0)=>{const i=Math.sqrt(1-.31*Math.max(0,Math.min(1,l)));d===void 0||b<d?v=b:v+=(b-d)*i,d=b;for(const n of e){const h=n.clock,f=h[t],g=((n.phase+v*n.dir)%f+f)%f;let p=0,r=t;for(;r-p>1;){const x=p+r>>1;h[x]<=g?p=x:r=x}const y=a/(h[r]-h[p]);n.speed=y*i,n.s=a*p+(g-h[p])*y}return e}}function ic(e,t,a,d){const v={},b={},l={},i=new Zt(0,0,0,"YXZ"),n=new Oe,h=Math.round(mo/(2*Math.PI*.26))*2*Math.PI/mo;let f,g;return(p,r,y,x)=>{var s;if(f&&(f.visible=!1,f.count=0),!y||!x||!ac(y))return;const c=(p==null?void 0:p.traffic)??(g??(g=sc()))(r,(s=t.rain)==null?void 0:s.value);for(const o of c){if(o.visible)continue;const{s:u,dir:m,style:w,speed:k}=o,z=.078*Math.sin(w*13.18)+.032*Math.sin(u*.32);if(Uo(u,m*(tr+z),m,v),!Jo(x,v.x,v.y+.82,v.z,null))continue;Uo(u+m*.59,0,m,b),Uo(u-m*.59,0,m,l);const S=Math.asin((b.y-l.y)/1.18),L=b.yaw-l.yaw,O=Math.atan2(Math.sin(L),Math.cos(L))/1.18,V=Math.atan(k*k*O/9.81);n.makeRotationFromEuler(i.set(S,v.yaw,V)).setPosition(v.x,v.y,v.z),f??(f=oc(e,t,a.length));const M=f.count++;f.setMatrixAt(M,n),f.setColorAt(M,a[w]);const I=o.kind==="delivery"?2:o.kind==="scooter"?1:0;f.geometry.attributes.trim.setXYZ(M,I*3+w%3,d(o,r),m*u*h)}f!=null&&f.count&&(f.visible=!0,f.instanceMatrix.needsUpdate=f.instanceColor.needsUpdate=f.geometry.attributes.trim.needsUpdate=!0)}}const qt=Math.PI,At=(...e)=>new pe(...e);function rc(e,t){const a=new Pt({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,fragmentShader:t.fragmentShader});a.vertexShader=t.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const d=[];function v(P,C){d.push({g:C,mat:en[P],o:{},gain:1})}function b(P){const C=new Ce(W0({parts:d})[0][1],a);return P.add(C),d.length=0,C}const l=(P,C,Y,_,X,K,j,N=0)=>v(P,new xt(X,K,j).rotateX(N).translate(C,Y,_)),i=(P,C,Y,_,X,K,j,N=0)=>v(P,new jt(1,18,10).scale(X,K,j).rotateX(N).translate(C,Y,_));function n(P,C,Y,_,X=10){const K=At(...Y).sub(At(...C)),j=At(...C).lerp(At(...Y),.5);v(P,new ot(_,_,K.length(),X).applyQuaternion(new Kt().setFromUnitVectors(At(0,1,0),K.normalize())).translate(...j.toArray()))}function h(P,C,Y,_,X,K,j=qt*2){v(P,new S0(X,K,9,36,j).rotateY(qt/2).translate(C,Y,_))}const f=new Ce(new nn(1.02,2.16).rotateX(-qt/2),new Pt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function g(P){const C=new Rt,Y=new Rt,_=new Rt;C.name=P,Y.name="frame",_.name="steer",e.add(C),C.add(Y),Y.add(_),_.position.z=-.59;const X=f.clone();return X.position.y=.012,C.add(X),{root:C,frame:Y,steer:_}}function p(P,C){const Y=b(P.frame),_=Y.clone();P.steer.add(_),Y.position.set(0,C,.59),_.position.set(0,C,0),Y.name="back",_.name="front",P.back=Y,P.front=_}const r=rr(),y=new Ci({color:new ft(8,2.15,.022)}),x=new jt(1,10,6).scale(.04,.026,.022);function c(P,C=!1){for(const Y of[!0,!1]){const _=new Ce(x,y);_.name=Y?"turn.front":"turn.rear",_.visible=!1,Y?(_.position.set(0,C?.88:.92,C?-.256:.007),P.steer.add(_),P.indicatorFront=_):(_.position.set(0,C?.669:.59,C?.833:.787),P.frame.add(_),P.indicatorRear=_)}return P}function s(P){const C=P?"paint":"red",Y=P?"led":"brass",_=g(Ca[P][2]),{frame:X,steer:K}=_;h("rubber",0,0,0,.206,.054),h("metal",0,0,0,.154,.013);for(let j=0;j<36;j++){const N=j*qt/18,H=Math.sin(N),J=Math.cos(N);l("black",0,J*.258,H*.258,.063,.006,.014,N),j%3===0&&n(P?"black":"metal",[0,0,0],[0,J*.154,H*.154],P?.012:.006,6)}n("ash",[-.032,0,0],[.032,0,0],.087,18),n("brass",[-.072,0,0],[.072,0,0],.034);for(const j of[-1,1])h(Y,j*.034,0,0,.155,.004);p(_,.26);for(const j of[-1,1])n("black",[j*.075,.27,0],[j*.075,.69,.104],.029),n("metal",[j*.075,.29,0],[j*.075,.425,.034],.031),n("black",[j*.075,.57,.07],[j*.075,.998,.142],.023),n("metal",[0,1,.142],[j*.32,1.01,.166],.017),n("rubber",[j*.202,1.01,.166],[j*.33,1.01,.166],.026),n("metal",[j*.193,1.03,.154],[j*.292,1.18,.074],.008),i("black",j*.29,1.18,.06,.073,.047,.026),i("metal",j*.29,1.18,.074,.064,.039,.017),i("black",j*.139,.92,.06,.048,.033,.054),i("mustard",j*.139,.92,.015,.04,.026,.023);h(C,0,.26,0,.298,.062,qt*.924),i(C,0,.69,.122,.172,.304,.081,.23),i("black",0,.981,.089,.145,.114,.112),i(P?"led":"bulb",0,.986,.007,.101,P?.036:.077,.05),l("metal",0,1.038,.17,.152,.071,.07,-.49),l("led",0,1.052,.199,.128,.042,.007,-.49);for(let j=0;j<6;j++)l("black",-.049+j*.019,1.052,.204,.008,.019,.005,-.49);b(K),l("black",0,.238,-.058,.394,.089,.653),l(C,0,.326,-.36,.28,.109,.31,.61),i(C,0,.509,.318,.227,.21,.478,-.074),i("black",0,.68,.295,.212,.091,.422,-.063),i("rubber",0,.703,.297,.199,.082,.411,-.064),i("alarm",0,.59,.751,.135,.046,.034),l("ivory",0,.449,.813,.162,.103,.015,-.24);for(let j=0;j<7;j++)l("black",-.066+.022*j,.448,.823,.012,.04,.008,-.24);for(const j of[-1,1]){i("black",j*.158,.59,.753,.05,.035,.038),i("mustard",j*.158,.59,.78,.04,.026,.022),n("metal",[j*.084,.26,.59],[j*.084,.32,.032],.032),n("metal",[j*.12,.26,.59],[j*.12,.627,.46],.021),n("rebar",[j*.18,.702,.584],[j*.18,.817,.856],.016);for(let N=0;N<8;N++)h("metal",j*.121,.338+N*.022,.57-N*.008,.026,.005),l("black",j*.213,.464,.209+N*.027,.009,.055,.013,-.4);n(Y,[j*.219,.551,.115],[j*.219,.566,.451],.008),l("rubber",j*.192,.275,-.11,.088,.018,.267)}for(let j=0;j<5;j++)n("metal",[-.18,.759+j*.014,.76+j*.024],[.18,.759+j*.014,.76+j*.024],.009);if(P){l("midnight",0,.407,.043,.36,.24,.21);for(let j=0;j<4;j++)l("led",0,.421+j*.024,-.066,.096,.011,.007)}else{n("metal",[.148,.211,.185],[.148,.343,.807],.065,16),n("black",[.148,.343,.807],[.148,.352,.845],.044);for(let j=0;j<6;j++)l("metal",0,.317+.023*j,.06,.306,.013,.191)}return b(X),c(_)}function o(){const P=g("Skyway · Xe đạp điện"),{frame:C,steer:Y}=P;h("rubber",0,0,0,.294,.033),h("metal",0,0,0,.263,.012),n("midnight",[-.048,0,0],[.048,0,0],.074,20),n("metal",[-.079,0,0],[.079,0,0],.018),h("metal",-.058,0,0,.094,.009);for(let j=0;j<8;j++){const N=j*.25*qt,H=Math.cos(N),J=Math.sin(N);n("ash",[-.058,.063*H,.063*J],[-.058,.092*H,.092*J],.007,5),n("black",[-.068,.094*H,.094*J],[-.065,.094*H,.094*J],.004,5)}for(let j=0;j<32;j++){const N=j*qt/16;l("black",j%2?.013:-.013,.322*Math.cos(N),.322*Math.sin(N),.018,.006,.012,N)}for(const j of[-1,1]){h("cream",j*.029,0,0,.28,.003),h("brass",j*.046,0,0,.064,.005);for(let N=0;N<12;N++){const H=(N*2+(j+1)/2)*qt/12,J=H+(N%2?-.44:.44);n("metal",[j*.033,.067*Math.cos(J),.067*Math.sin(J)],[0,.26*Math.cos(H),.26*Math.sin(H)],.0022,4)}l("mustard",0,j*.218,0,.014,.023,.068)}p(P,.327);for(const j of[-1,1]){n("mustard",[j*.064,.327,0],[j*.054,.71,.055],.017),n("metal",[j*.054,.71,.055],[0,.755,.074],.016),n("black",[0,.795,.078],[j*.099,.778,.002],.009,6),n("metal",[0,.985,.119],[j*.218,1.023,.166],.014),n("rubber",[j*.206,1.023,.166],[j*.334,1.023,.166],.021),n("brass",[j*.33,1.023,.166],[j*.338,1.023,.166],.022),n("metal",[j*.186,1.023,.159],[j*.278,1.008,.111],.006);const N=new H0([[j*.195,1.018,.147],[j*.12,.972,.042],[j*.071,.823,.064],[j*.063,.454,.026]].map(H=>At(...H)));v("rubber",new tn(N,9,.004,4)),n("rebar",[j*.064,.327,0],[j*.086,.741,-.122],.007,6),i("black",j*.121,.88,-.238,.047,.034,.023),i("mustard",j*.121,.88,-.249,.04,.026,.022);for(const H of[-.245,.002])n("black",[j*.151,.742,H],[j*.151,.95,H],.007,6)}n("black",[0,.713,.055],[0,.986,.119],.022),l("midnight",-.058,.416,.025,.035,.052,.061,-.23),l("brass",-.079,.424,.026,.008,.029,.039,-.23),n("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const j of[-1,1]){for(let N=0;N<5;N++){const H=j*(.222+N*.022);n("black",[H,1.023,.166],[H+j*.005,1.023,.166],.022,8)}l("midnight",j*.203,1.028,.163,.042,.047,.049),l(j===1?"red":"green",j*.203,1.039,.189,.026,.014,.007)}h("paint",0,.327,0,.344,.013,qt),l("paint",0,.74,-.121,.313,.022,.257);for(const j of[.78,.83,.88,.945])for(const N of[-1,1])l("metal",N*.151,j,-.121,.008,.008,.25),l(j===.945?"mustard":"metal",0,j,-.121+N*.124,.31,.009,.009);for(let j=-3;j<=3;j++){l("metal",j*.04,.843,-.245,.004,.205,.004);for(const N of[-1,1])l("metal",N*.151,.843,-.121+.031*j,.004,.205,.004)}n("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),n("led",[0,.765,-.265],[0,.765,-.271],.038,16),l("black",0,1.015,.111,.118,.074,.033,-.64),l("glass",0,1.026,.125,.108,.065,.005,-.64);for(let j=0;j<5;j++)l(j===4?"ash":"led",j*.019-.038,1.038,.124,.013,.019,.005,-.64);b(Y),l("ember",.047,0,0,.094,.006,.006,-.64),P.gauge=b(Y),P.gauge.name="Én · speed",P.gauge.position.set(-.047,1.012,.139),n("black",[0,0,0],[.074,0,.007],.007,8),n("metal",[.054,0,.005],[.081,0,.011],.008,8);const _=b(Y);P.levers=[_,_.clone()],Y.add(P.levers[1]),P.levers.forEach((j,N)=>{j.scale.x=N?1:-1,j.position.set((N?1:-1)*.271,1.009,.113)}),h("paint",0,.327,.59,.344,.013,qt);for(const j of[-1,1]){n("midnight",[j*.064,.327,.59],[j*.051,.306,0],.016),n("paint",[j*.065,.327,.59],[j*.035,.713,.126],.013),n("metal",[j*.026,.669,.101],[j*.086,.704,.328],.009),n("metal",[j*.065,.327,.59],[j*.086,.704,.76],.008),n("metal",[j*.086,.704,.76],[j*.086,.704,.311],.009),n("black",[j*.047,.702,.751],[j*.047,.67,.809],.009,6),i("black",j*.121,.669,.805,.048,.035,.032),i("mustard",j*.121,.669,.826,.04,.026,.022),l("navy",j*.132,.561,.62,.122,.262,.311,-.112),l("mustard",j*.132,.657,.61,.131,.085,.318,-.112),n("rubber",[j*.133,.686,.44],[j*.133,.686,.78],.027),n("mustard",[j*.133,.686,.774],[j*.133,.686,.784],.019),l("midnight",j*.132,.46,.624,.126,.05,.314,-.112),l("ivory",j*.132,.491,.786,.09,.024,.006,-.112);for(const N of[.515,.694])l("black",j*.2,.62,N,.012,.155,.024,-.112),l("brass",j*.207,.572,N+.005,.006,.03,.032)}for(let j=0;j<6;j++)l("metal",0,.702,.324+j*.088,.19,.012,.022);l("black",0,.67,.808,.177,.052,.034),l("alarm",0,.671,.828,.132,.027,.008),n("metal",[0,.306,0],[0,.863,.151],.02),n("paint",[0,.306,0],[0,.724,.113],.032),n("metal",[-.088,.307,0],[.087,.307,0],.042,12),l("midnight",-.058,.403,.55,.035,.051,.057,.27),l("brass",-.079,.413,.552,.008,.027,.036,.27),n("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),v("rubber",new tn(new H0([At(-.069,.411,.548),At(-.054,.53,.347),At(-.034,.723,.094),At(-.033,.796,-.46)]),12,.005,5)),v("red",new tn(new H0([At(.041,.429,-.078),At(.035,.351,.078),At(.051,.353,.505),At(.06,.327,.59)]),12,.005,5)),n("mustard",[0,.69,.104],[0,.731,.115],.034),i("black",0,.849,.158,.083,.032,.1),i("rubber",0,.873,.186,.091,.025,.099),i("rubber",0,.875,.074,.045,.022,.102,-.054),n("paint",[0,.306,0],[0,.728,-.52],.048,12),n("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),n("paint",[0,.697,-.533],[0,.869,-.494],.037),n("cream",[0,.743,-.523],[0,.785,-.513],.038),n("midnight",[0,.485,.051],[0,.821,-.505],.019),l("black",0,.559,-.224,.121,.087,.378,.682),l("navy",0,.573,-.213,.124,.069,.326,.682),l("rust",0,.452,-.091,.132,.092,.031,.682),l("cream",0,.645,-.317,.124,.074,.032,.682),n("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),n("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),n("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),n("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),l("rubber",-.082,.322,.387,.024,.029,.05);for(const j of[-1,1]){l("metal",j*.063,.641,-.289,.008,.053,.022,.682);for(let N=0;N<4;N++)l("led",j*.064,.52+N*.012,-.15-N*.015,.005,.015,.009,.682)}h("black",.081,.327,.59,.043,.008);for(const j of[-1,1])n("rubber",[.081,.306+j*.097,0],[.081,.327+j*.043,.59],.005,6);b(C),l("alarm",0,0,0,.16,.043,.012),P.stop=b(C),P.stop.name="Én · brake lamp",P.stop.position.set(0,.669,.833),h("black",.081,0,0,.097,.009);for(let j=0;j<5;j++){const N=j*qt*.4;n("metal",[.081,0,0],[.081,.097*Math.cos(N),.097*Math.sin(N)],.009,6)}n("metal",[-.117,0,0],[.117,0,0],.027);for(const j of[-1,1])n("black",[j*.102,0,0],[j*.102,j*.167,0],.012),n("metal",[j*.102,j*.167,0],[j*.148,j*.167,0],.009);P.crank=b(C),P.crank.name="crank",P.crank.position.y=.306,l("rubber",0,0,0,.092,.024,.074),l("mustard",0,0,.038,.062,.012,.004);const X=b(P.crank),K=X.clone();return X.position.set(.148,.167,0),K.position.set(-.148,-.167,0),P.crank.add(K),P.pedals=[K,X],c(P,!0)}function u(P){const C=P.root.clone();C.name="Skyway · Xe máy điện",e.add(C);const Y=C.getObjectByName("frame");l("midnight",0,.863,.701,.371,.159,.264),l("mustard",0,.944,.701,.382,.036,.275),l("rubber",0,.921,.702,.38,.012,.273),l("metal",0,.905,.845,.061,.047,.009),l("alarm",0,.828,.835,.254,.018,.005);for(const _ of[-1,1]){l("cream",_*.191,.864,.701,.008,.027,.216),i("mustard",_*.2,.504,.328,.031,.096,.232,-.06);for(const X of[.267,.313])l("ivory",_*.231,.509,X,.004,.092,.022,.54);l("led",_*.231,.473,.41,.006,.013,.122)}return b(Y),{root:C,frame:Y,indicatorFront:C.getObjectByName("turn.front"),indicatorRear:C.getObjectByName("turn.rear"),steer:C.getObjectByName("steer"),back:C.getObjectByName("back"),front:C.getObjectByName("front")}}function m(){const P=new Rt;P.name="Skyway · carriage bank",e.add(P),l("black",0,-.091,0,1.17,.154,2.14),l("metal",0,-.012,0,2*pn.halfWidth-.006,.024,2*pn.halfLength-.006);for(const A of[-1,1]){l("mustard",A*.554,-.041,0,.084,.09,2.18),l("mustard",0,-.041,A*1.052,1.024,.09,.076),l("rubber",A*.332,.002,0,.279,.004,1.968),l("black",A*.114,.002,0,.017,.004,1.955),l("metal",A*.489,-.121,0,.145,.133,2.032);for(const U of[-.82,0,.82])l("ember",A*.557,.006,U,.03,.005,.251),l("ember",A*.5975,-.046,U,.005,.021,.254);for(let U=-5;U<=5;U++)l("ash",A*.332,.005,U*.183,.235,.003,.021);for(const U of[-.929,.929])n("brass",[A*.558,.003,U],[A*.558,.008,U],.018,6)}n("midnight",[0,-.244,0],[0,-.163,0],.312,12),n("brass",[0,-.249,0],[0,-.211,0],.269,12);const C=b(P),Y=Ns.map(A=>{const U=A.id?C.clone():C;return U.name="Skyway · berth "+A.number,A.id&&P.add(U),U.position.set(A.deckX,A.y-pn.drop,A.deckZ),U.rotation.y=A.yaw,U}),_=new Rt;P.add(_),_.visible=!1;const X=5;for(let A=0;A<X;A++){const U=A/X,R=(A+1)/X,$=.194-.021*A;n(A?"metal":"midnight",[0,U,0],[0,R,0],$,10),n("rust",[0,R-.008,0],[0,R-.002,0],$+.028,10),n("brass",[0,R-.002,0],[0,R,0],$+.024,10)}const K=b(_);K.name="Skyway · ram",n("metal",[0,0,0],[0,1,0],.098,8),n("mustard",[0,0,0],[0,.52,0],.135,8),n("black",[0,.44,0],[0,.471,0],.14,8);const j=b(_);j.name="Skyway · transfer arm";const N=At(0,1,0),H=At(0,0,0);for(const A of[-1,1]){for(const U of[-.81,.81])n("black",[.54*A,0,U],[.54*A,.394,U],.028,7),n("metal",[.54*A,.388,U],[.54*A,.793,U],.018,7),n("mustard",[.54*A,.35,U],[.54*A,.412,U],.032,7);n("mustard",[.54*A,.793,-.83],[.54*A,.793,.83],.027,8),n("black",[.54*A,.793,-.368],[.54*A,.793,.368],.029,8),n("metal",[.54*A,.38,-.81],[.54*A,.38,.81],.016,6);for(const U of[-.74,.74])l("ember",A*.54,.814,U,.042,.019,.081)}const J=b(_);J.name="Skyway · interlocks";let ne=null;function T(A){const U=Y[A.id];U.position.set(A.deckX,A.y-pn.drop,A.deckZ),U.rotation.y=A.yaw}return A=>{const U=A!=null&&A.lift?A.station:null;if(ne&&ne!==U&&T(ne),_.visible=!!U,ne=U,!U)return;const R=Y[U.id],$=sr(U);R.position.set(A.x,A.y,A.z),R.rotation.y=A.yaw;const ae=Math.max(0,A.y-$);K.visible=ae>.613,K.position.set(U.x,$,U.z),K.scale.y=Math.max(.001,ae-.61),j.visible=ae>.225,j.position.set(U.x,A.y-.61,U.z),H.set(A.x-U.x,.401,A.z-U.z),j.scale.y=H.length(),j.quaternion.setFromUnitVectors(N,H.normalize());const te=Math.max(0,Math.min(1,ae/.54,(U.y-pn.drop-A.y)/.54));J.visible=te>.012,J.scale.y=Math.max(.001,te*te*(3-2*te)),J.position.copy(R.position),J.rotation.y=A.yaw}}function w(P,C){var ne,T;const{root:Y,frame:_,steer:X,back:K,front:j,crank:N,pedals:H}=P,J=C.indicator??r(C,((ne=t.uniforms.time)==null?void 0:ne.value)??0);if(P.indicatorFront.visible=P.indicatorRear.visible=!!J,P.indicatorFront.position.x=J*(N?.121:.139),P.indicatorRear.position.x=J*(N?.121:.158),Y.visible=!0,Y.position.set(C.x,C.y,C.z),Y.rotation.set(C.grade||0,C.yaw,0,"YXZ"),_.rotation.z=C.lean,X.rotation.y=C.bar,K.rotation.x=j.rotation.x=C.spin,N){N.rotation.x=C.crank,H[0].rotation.x=H[1].rotation.x=-C.crank;const A=M(C,((T=t.uniforms.time)==null?void 0:T.value)??0);P.gauge.scale.x=Math.max(.02,Math.min(1,C.speed/9)),P.levers[0].rotation.y=.4*A,P.levers[1].rotation.y=-.4*A,P.stop.visible=A>.2&&C.phase!=="mount"}}const k=Ca.map((P,C)=>s(C));function z(P,C){function Y(j,N,H=!1){const J=d.length;N();for(let ne=J;ne<d.length;ne++)d[ne].o.joint=4+j+(H?3:0)}function _(j){l("metal",0,.823,.655,j,.042,.36);for(const N of[-1,1])n("metal",[N*.133,.67,.68],[N*.175,.821,.763],.014,4)}function X(j,N,H,J,ne,T,A,U=0){v(j,(C?new jt(1,7,4):new Ui(1,0)).scale(ne,T,A).rotateZ(U).translate(N,H,J))}function K(j,N){if(l(j,0,N,.654,.516,.172,.342),l(j,0,N+.087,.654,.542,.026,.365),!!C){l("midnight",0,N+.008,.828,.471,.083,.007);for(let H=-4;H<=4;H++)l(j,.053*H,N+.008,.833,.022,.094,.007);for(const H of[-1,1])l("black",H*.259,N+.019,.654,.005,.045,.117)}}P==="motorbike"?(Y(0,()=>{_(.521),n("tarp",[-.292,.938,.634],[.292,.938,.634],.105,C?10:6);for(const j of[-1,1])l("navy",j*.225,.644,.575,.149,.333,.359,-.067),l("mustard",j*.225,.739,.571,.165,.127,.362,-.067),l("chalk",j*.225,.595,.763,.109,.023,.008,-.067),n("black",[j*.162,.938,.634],[j*.19,.938,.634],.11,C?10:6),C&&(n("midnight",[j*.292,.938,.634],[j*.297,.938,.634],.065,8),l("rubber",j*.176,.876,.746,.026,.143,.012),l("brass",j*.176,.873,.755,.035,.028,.01),l("black",j*.225,.725,.761,.03,.167,.015,-.067),l("metal",j*.225,.699,.77,.041,.034,.01))}),Y(1,()=>{_(.484),l("cardboard",0,.96,.653,.504,.231,.367),l("cardboard",.014,1.16,.644,.413,.168,.344),l("cream",0,.962,.839,.069,.222,.005),l("cream",.014,1.158,.819,.061,.16,.005),l("cream",.014,1.246,.644,.061,.005,.342);for(const j of[-1,1])if(n("red",[j*.211,.815,.846],[j*.143,1.248,.821],.01,4),l("red",j*.143,1.248,.644,.018,.012,.358),C){n("red",[j*.211,.815,.459],[j*.143,1.248,.465],.01,4),l("ivory",j*.253,.964,.632,.006,.089,.148);for(const N of[-1,1])l("black",j*.258,.965+N*.017,.624,.004,.012,.109)}})):P==="scooter"?(Y(0,()=>{_(.534),K("red",.93);for(const j of[-1,1])l("linen",j*.187,.935,.842,.018,.238,.012),X("plant",j*.114,1.089,.659,.145,.124,.165),X("leaves",j*.226,1.114,.661,.084,.186,.062,-j*.67);for(let j=0;j<(C?9:5);j++){const N=j*2.4,H=Math.cos(N)*(.09+.117*(j%2)),J=.643+Math.sin(N)*.129,ne=1.214+.051*Math.sin(N*.6)-.053*(j%2);X(j%3?"yellow":"orange",H,ne,J,.083,.074,.084),C&&n("green",[.83*H,1.032,J],[H,ne,J],.009,4)}}),Y(1,()=>{l("black",0,.641,-.692,.343,.015,.258),X("fabric",0,.749,-.705,.172,.128,.125),X("leaves",-.096,.841,-.728,.085,.126,.061,.35),X("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const j of[-1,1])n("metal",[j*.079,.598,-.528],[j*.146,.643,-.744],.009,4),l("brass",j*.169,.714,-.811,.01,.156,.011),l("brass",j*.169,.79,-.688,.01,.012,.259);if(l("brass",0,.79,-.814,.341,.016,.012),C){for(let j=-3;j<=3;j++)l("metal",j*.044,.714,-.811,.005,.152,.006);for(const j of[.684,.738])l("metal",0,j,-.814,.342,.007,.006)}},!0)):(Y(0,()=>{_(.549);for(const j of[-1,1]){const N=j*.132;if(n("tarp",[N,.844,.668],[N,1.144,.668],.127,C?10:6),X("tarp",N,1.142,.668,.131,.097,.131),n("tarp",[N,1.211,.668],[N,1.27,.668],.046,6),n("ivory",[N,1.264,.668],[N,1.294,.668],.052,6),C){for(const H of[.875,1.086])n("bluePaint",[N,H,.668],[N,H+.018,.668],.131,10);l("black",j*.266,.988,.664,.013,.044,.238),l("metal",j*.265,.906,.775,.018,.191,.016)}}l("black",0,.988,.793,.54,.044,.017),l("cream",0,.99,.806,.123,.062,.01)}),Y(1,()=>{_(.542),K("green",.93),K("green",1.116),l("tarp",0,1.232,.655,.548,.061,.369);for(const j of[-1,1])l("mustard",j*.156,1.04,.847,.019,.454,.012),l("mustard",j*.156,1.269,.654,.019,.011,.393),C&&l("metal",j*.156,1.113,.856,.033,.042,.011)}),Y(2,()=>{_(.43),l("paint",0,.994,.694,.457,.309,.352),l("black",0,1.144,.694,.464,.018,.364),l("chalk",0,1.162,.694,.469,.024,.366),l("chalk",0,1.038,.874,.452,.051,.009);for(const j of[-1,1])l("chalk",.23*j,1.038,.694,.009,.051,.356),S(.164*j,.927,.874,.074,.043,.011),C&&(l("black",.147*j,.996,.881,.019,.311,.008),l("metal",.147*j,1.078,.887,.04,.042,.009),l("rubber",.147*j,1.176,.694,.019,.009,.37))}))}function S(...P){l("alarm",...P),d[d.length-1].o.stop=!0}function L(P,C){var re;const Y=P==="motorbike",_=C?10:6,X=(oe,he,ve,ye,je,be,Ie,Xe=0)=>v(oe,new jt(1,_,C?6:4).scale(je,be,Ie).rotateX(Xe).translate(he,ve,ye)),K=(oe,he,ve,ye,je,be=qt*2)=>v(oe,new S0(ye,je,C?6:4,C?20:12,be).rotateY(qt/2).translate(0,he,ve)),j=oe=>{if(K("rubber",.26,oe,.206,.054),C){K("metal",.26,oe,.15,.013),l("mustard",0,.378,oe,.027,.036,.023);for(let he=0;he<6;he++){const ve=he*qt/3;n("metal",[0,.26,oe],[0,.26+.15*Math.cos(ve),oe+.15*Math.sin(ve)],.012,4)}}n("black",[-.06,.26,oe],[.06,.26,oe],C?.085:.161,_),C&&n("brass",[-.086,.26,oe],[.086,.26,oe],.03,8)};j(.59);const N=d.length;j(-.59);const H=d.length;K("paint",.26,-.59,.298,Y?.021:.046,qt);for(const oe of[-1,1])n(Y?"brass":"metal",[oe*.079,.26,-.59],[oe*.065,.94,-.45],.024,6),n("rubber",[0,.991,-.448],[oe*.33,1.01,-.424],.022,6),C?(n("metal",[oe*.079,.26,-.59],[oe*.074,.448,-.55],.03,6),n("metal",[oe*.19,1.013,-.434],[oe*.297,1.163,-.52],.008,4),X("black",oe*.297,1.163,-.523,.066,.045,.021),X("metal",oe*.297,1.163,-.509,.059,.036,.012),n("black",[oe*.069,.921,-.485],[oe*.154,.919,-.53],.013,4),X("ember",oe*.161,.919,-.54,.033,.026,.036)):l("ember",oe*.145,.976,-.466,.055,.055,.045),d.at(-1).o.blink=!0;if(Y)n("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),n("midnight",[0,.94,-.425],[0,.94,-.612],.116,_),n("metal",[0,.94,-.611],[0,.94,-.641],.119,C?16:10),n("bulb",[0,.94,-.642],[0,.94,-.65],.093,C?16:10),C&&l("black",0,.94,-.651,.19,.01,.005);else if(X("paint",0,.684,-.472,.173,.312,.089,.243),X("paint",0,.956,-.517,.177,.104,.11),l("black",0,.944,-.602,.275,.095,.065),l("led",0,.95,-.638,.237,.048,.014),C){l("metal",0,.948,-.651,.024,.066,.014);for(const oe of[-1,1])l("chalk",oe*.066,.697,-.556,.028,.196,.012,.24)}const J=d.length;X("rubber",0,.706,.311,.188,.079,.414,-.071),l("black",0,.633,.588,.319,.094,.29),l("alarm",0,.616,.748,.178,.046,.051),S(0,.658,.739,.287,.019,.026);for(const oe of[-1,1])n("metal",[oe*.084,.26,.59],[oe*.078,.326,.006],.032,6),n("black",[oe*.092,.26,.59],[oe*.118,.624,.408],.024,6),C?(n("metal",[oe*.094,.29,.575],[oe*.109,.513,.463],.032,6),l("rubber",oe*.198,.261,-.085,.095,.03,.137),X("ember",oe*.144,.613,.732,.033,.024,.036)):l("ember",oe*.132,.616,.735,.055,.042,.045),d.at(-1).o.blink=!0;if(Y){X("paint",0,.684,-.197,.162,.139,.266,-.211),X("paint",0,.554,.264,.154,.134,.291,-.092),l("black",0,.431,-.066,.22,.224,.27),n("metal",[.13,.211,.171],[.13,.383,.801],.065,_);for(const oe of[-1,1])n("black",[oe*.073,.315,-.196],[oe*.063,.798,-.444],.023,6),n("black",[oe*.117,.292,-.162],[oe*.141,.651,.331],.021,6),C&&(n("metal",[oe*.107,.358,-.117],[oe*.197,.26,-.085],.016,5),n("chalk",[oe*.152,.711,-.289],[oe*.162,.693,-.191],.012,5),n("chalk",[oe*.162,.693,-.191],[oe*.14,.672,-.064],.012,5),n("metal",[oe*.149,.677,.45],[oe*.14,.788,.687],.011,5));if(C){n("metal",[0,.799,-.227],[0,.835,-.227],.041,10),n("black",[.13,.375,.779],[.13,.39,.817],.043,10),n("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),n("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let oe=0;oe<5;oe++)l("metal",0,.384+.027*oe,-.086,.272,.011,.249)}}else if(l("black",0,.238,-.058,.394,.083,.65),l("paint",0,.365,-.309,.265,.137,.345,.91),X("paint",0,.487,.278,.224,.207,.471,-.109),l("midnight",0,.41,.06,.339,.238,.202),C)for(const oe of[-1,1]){n("chalk",[oe*.218,.521,.19],[oe*.225,.509,.313],.012,5);for(let he=0;he<4;he++)l("black",oe*.22,.465,.263+he*.026,.009,.049,.009,-.47)}if(C){l("black",0,.552,.693,.111,.109,.031,-.21),l("ivory",0,.512,.721,.149,.096,.021,-.21);for(let oe=-2;oe<=2;oe++)l("black",.023*oe,.512,.731,.012,.039,.008,-.21)}z(P,C);let ne=0,T=0;for(const{g:oe}of d)ne+=oe.attributes.position.count,T+=((re=oe.index)==null?void 0:re.count)??oe.attributes.position.count;const A=new Ct,U=new Uint16Array(T),R=new Is(ne*3,3),$=new Wn(ne*4,4,!0),ae=new Xn(ne*4,4),te=new Wn(ne*4,4),ee=new ft,Z=oe=>Math.round(Math.sqrt(oe)*255);let se=0,ie=0;for(let oe=0;oe<d.length;oe++){const{mat:he,g:ve,o:ye}=d[oe],je=he===en.paint?-2:he===en.chalk?-3:-1,be=ye.joint??(oe<N?1:oe<H?2:oe<J?3:0),{position:Ie,normal:Xe}=ve.attributes;ee.set("#"+he[1]);const He=Z(ee.r),Ut=Z(ee.g),De=Z(ee.b),u0=Math.round((he[2]||0)*100),$e=ye.blink?7:ye.stop?6:he[3]||0;for(let Qe=0;Qe<Ie.count;Qe++){const yt=se+Qe;R.setXYZ(yt,Ie.getX(Qe),Ie.getY(Qe),Ie.getZ(Qe)),$.setXYZ(yt,Xe.getX(Qe),Xe.getY(Qe),Xe.getZ(Qe)),ae.setXYZW(yt,He,Ut,De,he[0]),te.setXYZW(yt,je,be,u0,$e)}if(ve.index)for(const Qe of ve.index.array)U[ie++]=se+Qe;else for(let Qe=0;Qe<Ie.count;Qe++)U[ie++]=se+Qe;se+=Ie.count}return A.setAttribute("position",R),A.setAttribute("normal",$),A.setAttribute("tint",ae),A.setAttribute("params",te),A.setIndex(new Bt(U,1)),d.length=0,A}const O=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5","733442","d7aa32","212931","408e95","bbe4ed","c11a14","c89966","dadeda","e1bfa7","1f293c","e47829","476662","7b1526","3e7093","c89521","40824c","93487f","c64411","acbfd5","3a4a61","e55451","efd6c1","178289","85443b","c4d08a","a52c23","ffc05c","407c6f","cf9761","f8e2a2","15667a","622b31"].map(P=>new ft("#"+P)),V=new WeakMap;function M(P,C){let Y=V.get(P);Y||(Y={time:C,speed:P.speed,until:-1},V.set(P,Y));const _=C-Y.time;return _<0||_>.25?Y.until=-1:_>0&&Y.speed-P.speed>1.1*_&&(Y.until=C+.21),Y.time=C,Y.speed=P.speed,P.speed<.16?1:Math.max(0,Math.min(1,(Y.until-C)/.09))}function I(){const P=O.length,C=[Object.create(null),Object.create(null)],Y=[],_=new Pt({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,vertexShader:`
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
    }`});function X(T,A,U){const R=new s1(A,U,P);return R.name=T,R.count=0,R.visible=!1,R.instanceMatrix.setUsage(zt),R.frustumCulled=!1,e.add(R),R}const K=f.material.clone();K.vertexShader=K.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const j=X("Skyway · contacts",f.geometry,K);function N(T,A){const U=C[+A];if(U[T.kind])return U[T.kind];const R=T.kind+(A?".near":".far"),$=X("Skyway · "+R,L(T.kind,A),_),ae=te=>new p0(new Float32Array(te*P),te).setUsage(zt);return $.geometry.setAttribute("drive",ae(4)),$.geometry.setAttribute("blink",new p0(new Int8Array(P),1).setUsage(zt)),$.geometry.setAttribute("payload",new p0(new Uint8Array(P),1).setUsage(zt)),$.instanceColor=ae(3),Y.push($),U[T.kind]=$,$}const H=new Oe,J=new Zt(0,0,0,"YXZ");function ne(T){T.visible=T.count>0,T.visible&&(T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0,T.geometry.attributes.drive.needsUpdate=!0,T.geometry.attributes.payload.needsUpdate=!0,T.geometry.attributes.blink.needsUpdate=!0))}return T=>{var U;const A=((U=t.uniforms.time)==null?void 0:U.value)??0;j.count=0;for(const R of Y)R.count=0;if(T){for(const R of T.traffic)if(R.visible){const $=(T.x-R.x)**2+(T.y-R.y)**2+(T.z-R.z)**2,ae=N(R,$<169),te=ae.count++;H.makeRotationFromEuler(J.set(R.grade,R.yaw,R.lean)).setPosition(R.x,R.y,R.z),ae.setMatrixAt(te,H),ae.setColorAt(te,O[R.style]),ae.geometry.attributes.drive.setXYZW(te,Math.cos(R.spin),Math.sin(R.spin),Math.sin(R.bar),M(R,A)),ae.geometry.attributes.blink.setX(te,r(R,A)),ae.geometry.attributes.payload.setX(te,R.style%3),H.makeRotationFromEuler(J.set(R.grade,R.yaw,0)).setPosition(R.x,R.y+.012,R.z),j.setMatrixAt(j.count++,H)}}ne(j);for(const R of Y)ne(R)}}let D,W,B,q;const F=m(),E=nc(e,t.uniforms),G=ic(e,t.uniforms,O,M);function Q(P,C,Y){if((P==null?void 0:P.phase)==="dismount"){if((q==null?void 0:q.station)!==P.station){const{station:ne,x:T,y:A,z:U,yaw:R,dir:$,pedal:ae,spin:te,crank:ee}=P;q={station:ne,x:T,y:A,z:U,yaw:R,dir:$,pedal:ae,spin:te,crank:ee,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return q.time=Y,q.ready=Y+1,P}if(P||!C||!q||Y<q.time)return q=null,P;const _=q.station,X=Math.cos(_.dockYaw),K=Math.sin(_.dockYaw),j=C.x-_.x,N=C.z-_.z,H=Math.abs(j*X-N*K),J=Math.abs(j*K+N*X);return q.y<C.y+1.8&&H<.35&&J<1||(q.clock||Y>=q.ready&&(H>pn.halfWidth+.25||J>pn.halfLength+.25))&&(ir(q,Math.min(.1,Y-q.time)),!q.lift)?(q=null,null):(q.time=Y,q)}return(P,C=0,Y,_)=>{var N,H;const X=(N=P==null?void 0:P.bike)!=null&&N.sky?P.bike:null,K=(H=P==null?void 0:P.fleet)==null?void 0:H.bikes;if(K)for(let J=0;J<k.length;J++)K[J]===X?k[J].root.visible=!1:w(k[J],K[J]);D&&(D.root.visible=!1),W&&(W.root.visible=!1);const j=Q(X,P==null?void 0:P.p,C);F(j),E(X,Y),X!=null&&X.traffic?(B??(B=I()))(X):B==null||B(null),G(X,C,Y,_),j&&w(j.pedal?D??(D=o()):W??(W=u(k[1])),j)}}const ao=new pe;function t0(e,t,a,d,v,b){const l=2*Math.PI*v/4,i=Math.max(b-2*v,0),n=Math.PI/4;ao.copy(t),ao[d]=0,ao.normalize();const h=.5*l/(l+i),f=1-ao.angleTo(e)/n;return Math.sign(ao[a])===1?f*h:i/(l+i)+h+h*(1-f)}class $n extends xt{constructor(t=1,a=1,d=1,v=2,b=.1){const l=v*2+1;if(b=Math.min(t/2,a/2,d/2,b),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:t,height:a,depth:d,segments:v,radius:b},l===1)return;const i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;const n=new pe,h=new pe,f=new pe(t,a,d).divideScalar(2).subScalar(b),g=this.attributes.position.array,p=this.attributes.normal.array,r=this.attributes.uv.array,y=g.length/6,x=new pe,c=.5/l;for(let s=0,o=0;s<g.length;s+=3,o+=2)switch(n.fromArray(g,s),h.copy(n),h.x-=Math.sign(h.x)*c,h.y-=Math.sign(h.y)*c,h.z-=Math.sign(h.z)*c,h.normalize(),g[s+0]=f.x*Math.sign(n.x)+h.x*b,g[s+1]=f.y*Math.sign(n.y)+h.y*b,g[s+2]=f.z*Math.sign(n.z)+h.z*b,p[s+0]=h.x,p[s+1]=h.y,p[s+2]=h.z,Math.floor(s/y)){case 0:x.set(1,0,0),r[o+0]=t0(x,h,"z","y",b,d),r[o+1]=1-t0(x,h,"y","z",b,a);break;case 1:x.set(-1,0,0),r[o+0]=1-t0(x,h,"z","y",b,d),r[o+1]=1-t0(x,h,"y","z",b,a);break;case 2:x.set(0,1,0),r[o+0]=1-t0(x,h,"x","z",b,t),r[o+1]=t0(x,h,"z","x",b,d);break;case 3:x.set(0,-1,0),r[o+0]=1-t0(x,h,"x","z",b,t),r[o+1]=1-t0(x,h,"z","x",b,d);break;case 4:x.set(0,0,1),r[o+0]=1-t0(x,h,"x","y",b,t),r[o+1]=1-t0(x,h,"y","x",b,a);break;case 5:x.set(0,0,-1),r[o+0]=t0(x,h,"x","y",b,t),r[o+1]=1-t0(x,h,"y","x",b,a);break}}static fromJSON(t){return new $n(t.width,t.height,t.depth,t.segments,t.radius)}}const kn=Math.PI,f0=2*kn,cc=(...e)=>new pe(...e),lc=["Pelvis","Chest","Head","L thigh","L shin","L foot","R thigh","R shin","R foot","L arm","L forearm","L hand","R arm","R forearm","R hand"];function Os(e=3209){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Mt(e,t,a){const d=[],v=[],b=[];for(let i=0;i<=t;i++)for(let n=0;n<=e;n++){const h=n/e,f=i/t,[g,p,r,y=h,x=f]=a(h,f);if(d.push(g,p,r),v.push(y,x),n&&i){const c=i*(e+1)+n;b.push(c-e-2,c-e-1,c,c-e-2,c,c-1)}}const l=new Ct;return l.setAttribute("position",new dt(d,3)),l.setAttribute("uv",new dt(v,2)),l.setIndex(b),l.computeVertexNormals(),l}function t1(e,t){const a=Math.min(e.length-2,Math.floor(t*(e.length-1))),d=t*(e.length-1)-a;return Array.from({length:Math.max(e[a].length,e[a+1].length)},(v,b)=>_0.lerp(e[a][b]??0,e[a+1][b]??0,d))}function Qa(e,t){const d=document.createElement("canvas");d.width=d.height=512;const v=d.getContext("2d"),b=v.createImageData(512,512),l=Os(e);for(let n=0;n<b.data.length;n+=4){const h=n/4%512,f=n/4/512|0,g=174+60*l()+14*Math.sin(h*1.57+f*.54)+10*Math.sin(f*1.57)-(h%32<1||f%32<1?16:0);b.data.set([g,g,g,255],n)}v.putImageData(b,0,0);for(let n=0;n<4500;n++){v.fillStyle=l()<.7?"rgba(22,19,17,.39)":"rgba(255,255,255,.63)";const h=l()*512,f=l()*512;if(v.fillRect(h,f,l()*1.3,1+l()*3),t&&n%28===0){v.fillStyle="rgba(20,31,36,.64)";for(let g=0;g<38;g++)v.fillRect(h+(l()-.5)*l()*25,f+(l()-.5)*l()*37,1+l()*3,l()*6)}}const i=new ta(d);return i.wrapS=i.wrapT=aa,i.anisotropy=4,i}function fc(e){const t=Qa(201,!1),a=Qa(523,!0),d=(b,l,i,n=0,h=null,f={})=>new Ls({name:b,color:l,roughness:i,metalness:n,map:h,side:P0,...f}),v=(b,l,i=.59,n=t)=>d(b,l,i,0,n,{bumpMap:n,bumpScale:62e-5,roughnessMap:n});return{face:d("Lan · complexion",16777215,.67,0,e,{vertexColors:!0,bumpMap:t,bumpScale:13e-5}),glint:d("Corneal reflection",10862276,.23,0,null,{emissive:7702404}),neck:d("Throat",12090204,.78,0,null,{vertexColors:!0,bumpMap:t,bumpScale:12e-5}),skin:d("Skin",13077875,.71),nail:d("Nail bed",13735812,.48),lip:d("Lip seam",7486514,.65),hair:d("Black hair",1117969,.57),silk:d("Sheen",2169114,.49),strand:d("Flyaway",2167830,.54),coat:v("Petrol shell",3294539,.73),web:v("Harness",2631466,.68),cloth:v("Padded twill",4279124,.85),orange:v("Rescue orange",12931100,.78,a),rubber:d("Elastomer",1251613,.66),rim:d("Piping",5858920,.41,.2),alloy:d("Weathered titanium",8751238,.35,.68),body:d("Graphite",2699576,.35,.48),copper:d("Copper",13926726,.3,.65),tape:v("Reflective trim",11651506,.28),red:d("Cable",12793878,.42),lamp:d("Optical status",9240575,.19,0,null,{emissive:322559,emissiveIntensity:1.7}),glass:d("Black ceramic",528914,.18,.24)}}function pc(e,t,a=!1){const d=new Rt;d.name="Lan Nguyen";const v=lc.map((s,o)=>{const u=new Rt;return u.name=s,u.userData.joint=o,d.add(u),u}),b=new Map,l=Os(),i=t>0;let n,h;function f(s,o){n=s,h=o}function g(s,o,u=[0,0,0],m=[0,0,0]){o.rotateX(m[0]||0),o.rotateY(m[1]||0),o.rotateZ(m[2]||0),o.translate(...u);const w=[n,h,s].join("/");if(b.has(w)||b.set(w,[]),a&&!o.index){const k=o.attributes.position.count,z=k>65535?new Uint32Array(k):new Uint16Array(k);for(let S=0;S<k;S++)z[S]=S;o.setIndex(new Bt(z,1))}b.get(w).push(!a&&o.index?o.toNonIndexed():o)}function p(s,o,u,m,w=i?22:12){g(s,new jt(1,w,Math.max(6,w>>1)).scale(...u),o,m)}function r(s,o,u,m=0,w){const k=m?new $n(...u,i?2:1,m):new xt(...u);g(s,k,o,w)}function y(s,o,u,m=i?6:4,w){const k=new H0(o.map(z=>cc(...z)));g(s,new tn(k,w??(o.length===2?1:(o.length-1)*(i?5:3)),u,m,!1))}function x(s,o,u=0,m=i?40:20,w=null){const k=(o.length-1)*(i?3:w?2:1);g(s,Mt(m,k,(z,S)=>{const[L,O,V,M=0,I=0]=t1(o,S),D=f0*z,W=u*(.64*Math.sin(.147*L+3*Math.cos(D)+.65*Math.sin(7*D))+.36*Math.sin(D*12+.065*L)),B=[I-(O+W)*Math.sin(D),L,M-(V+W)*Math.cos(D),2*z,S];return w&&w(B,L,D),B}))}function c(){for(const[s,o]of b){const[u,m,w]=s.split("/"),k=ko(o);if(k.scale(.001,.001,.001),w==="neck"){const S=k.attributes.position,L=[];for(let O=0;O<S.count;O++){const V=S.getY(O),M=Math.abs(S.getX(O)),I=1-.45*_0.smoothstep(V,.468,.529)-.1*_0.smoothstep(M,.056,.082);L.push(I,I,I)}k.setAttribute("color",new dt(L,3))}const z=new Ce(k,e[w]);z.name=s,z.userData={part:u,finish:w},z.castShadow=!0,z.receiveShadow=!0,v[+m].add(z),o.forEach(S=>S.dispose())}return b.clear(),{root:d,bones:v,materials:e}}return{set:f,put:g,sphere:p,box:r,cable:y,loft:x,finish:c,r:l,high:i}}const{sin:Pe,cos:Ke,PI:Ee,abs:bo}=Math,lt=2*Ee,y1=(...e)=>new pe(...e),We=(e,t)=>Array.from({length:e},(a,d)=>t(d)),uc={steel:[10726578,.27,.83],nickel:[14013898,.2,.72],graphite:[3423810,.35,.56],lacquer:[1053720,.146,.34],glass:[1521206,.16,.31],black:[1054234,.63],rubber:[2237219,.72],patina:[4353385,.47,.55],gold:[14193477,.27,.77],copper:[12016172,.31,.76],ceramic:[14934745,.29,.09],milk:[15656919,.51],saffron:[15233316,.33,.18],signal:[14629404,.36],mint:[7401184,.24,.2,3538881],fire:[16761678,.3,.12,16736295],plum:[9983185,.29,.11],denim:[3294293,.76],band:[5534068,.8],rib:[1845552,.79],carbon:[4477526,.5,.31],chalk:[14078653,.79],rain:[2179141,.55],tape:[12833477,.34,.29],orange:[14962972,.6],strap:[3027765,.83]},dc=["Soft-Halo","Cassette","Ceramic","DANCO","Isolator","Forearm","Cuff","Tee","Storm"];function hc(e){const t=new Rt,a=new Map,d=new Map;t.name=dc[e];let v=new Oe,b=t.name;function l(s,o,u,m){const w=v,k=b;v=v.clone().multiply(new Oe().makeRotationFromEuler(new Zt(...u)).setPosition(...o)),b=s,m(),v=w,b=k}function i(s,o,u=[0,0,0],m=[],w=[1,1,1]){const k=new Oe().makeRotationFromEuler(new Zt(...m)).scale(y1(...w)).setPosition(...u);o.applyMatrix4(k.premultiply(v)),o.index||o.setIndex(We(o.attributes.position.count,S=>S));const z=b+"/"+s;a.has(z)||a.set(z,[]),a.get(z).push(o)}const n=(s,o,u,m=0,w)=>i(s,m?new $n(...u,1,m):new xt(...u),o,w),h=(s,o,u,m)=>i(s,new jt(1,20,14),o,m,u);function f(s,o,u,m,w=48,k=[0,0,0]){i(s,new ot(u,u,m,w).rotateX(Ee/2),o,k)}function g(s,o,u,m,w,k=lt){i(s,new S0(u,m,9,Math.max(8,Math.ceil(72*k/lt)),k),o,w)}function p(s,o,u,m,w=!1){const k=new H0(o.map(z=>y1(...z)));if(i(s,new tn(k,m??(o.length===2?1:o.length*4),u,8)),w)for(const z of[o[0],o.at(-1)])h(s,z,[u,u,u])}function r(s,o,u,m,w,k,z=0){const S=(w-k)*Ke(z)*.5,L=(w-k)*Pe(z)*.5;p(s,[[o-S,u-L,m],[o+S,u+L,m]],k/2,1,!0)}function y(s,o,u,m=1.2){f("black",[s,o,u],m*1.19,m*.22,20),f("steel",[s,o,u+m*.155],m,m*.22,20),f("black",[s,o,u+m*.28],m*.52,m*.1,6)}const x={group:l,put:i,box:n,bulb:h,disc:f,ring:g,line:p,slit:r,bolt:y};[mc,vc,Ja,Ja,gc,bc,xc,es,es][e](x,e);for(const[s,o]of a){const[u,m]=s.split("/"),w=ko(o);if(w.scale(.001,.001,.001),!d.has(m)){const[z,S,L=0,O=0]=uc[m];d.set(m,new Ls({name:m,color:z,roughness:S,metalness:L,emissive:O,emissiveIntensity:O?1.4:1,side:P0}))}const k=new Ce(w,d.get(m));k.name=s,k.userData.part=u,t.add(k),o.forEach(z=>z.dispose())}const c=new an().setFromObject(t,!0).getCenter(y1());for(const s of t.children)s.geometry.translate(-c.x,-c.y,-c.z);return t}function mc({put:e,line:t,group:a,box:d,disc:v,bolt:b,slit:l}){const i=(h,f,g=0)=>[Pe(h)*(84+g),f+8*Ke(h)-6*Ke(2*h),Ke(h)*(97+g)],n=[[-9,2],[-12,1],[-13,-1],[-12,-4],[-9,-6],[-4,-7],[5,-7],[10,-6],[12,-4],[13,-1],[12,1],[9,2],[-9,2]];e("band",Mt(128,12,(h,f)=>{const[g,p]=t1(n,f);return i(h*lt,g,p)}));for(const h of[-10,10])t("rib",We(85,f=>i(f*lt/84,h,2)),1.6,150);for(const h of[-1,1]){for(let f=0;f<60;f++)t("tape",[i(f*.047*h,8,2),i((f+.56)*.047*h,8,2)],.31);for(let f=0;f<7;f++){const g=h*(.25+f*.419);a("Liner",i(g,0,-8),[0,g,0],()=>{d("rib",[0,0,0],[21,18,6],3);for(const p of[-4,4])v("gold",[p,0,-3],2.86,1.2,24)})}a("Hinge",i(1.48*h,0,0),[0,h*1.48,0],()=>{d("graphite",[0,0,1],[38,28,10],4),d("nickel",[0,0,6],[32,23,5],2),d("black",[0,0,8],[22,18,4],2);for(const f of[-2,-1,0,1,2])d(f===-2?"mint":"steel",[f*3,0,10],[1.5,12,1])});for(const f of[-4,-1,2])t(f===-4?"patina":"gold",We(33,g=>i(h*(.18+1.13*g/32),f+2*Pe(g*.24),2.3)),.52,48)}t("black",[[91,-7,12],[104,-15,20],[112,-36,41],[95,-48,66],[62,-29,83],[48,-6,81]],2.15,67),t("saffron",[[91,-7,12],[103,-15,20],[109,-36,41],[94,-45,65],[61,-27,82],[48,-6,81]],.85,67),a("Buckle",[0,-14,-97],[0,Ee,0],()=>{d("black",[0,0,0],[38,26,9],4);for(const h of[-1,1])d("graphite",[h*10,0,5],[17,25,6],2);d("saffron",[0,0,8],[11,12,4],1.7)}),a("Receiver",[0,2,98],[],()=>{d("rib",[0,0,1],[58,31,8],4),d("ceramic",[0,0,6],[54,28,10],4.6),d("graphite",[0,0,11],[36,17,3],1.5),d("black",[0,0,12],[35,15,2],1),l("mint",-6,0,13,13,2);for(let h=0;h<4;h++)v("nickel",[4+h*2.4,0,13],.64,.38,12);for(const h of[-22,22])b(h,0,11)})}function vc({group:e,put:t,disc:a,ring:d,box:v,line:b,bolt:l,slit:i}){const n=(h,f,g,p=112)=>[p*Ke(h),f+p*Pe(h),g];for(const h of[-10,10])b("steel",We(49,f=>n(f*Ee/48,66,h)),2.5,80);t("rubber",Mt(80,28,(h,f)=>n(.16+h*(Ee-.32),66,Pe(f*lt)*18,105+Ke(f*lt)*8+Pe(h*117)*.45)));for(const h of[-16,16])b("copper",We(49,f=>n(.19+f*(Ee-.38)/48,66,h,107)),.98,64);for(const h of[-1,1])e(h===1?"Tape":"Monitor",[h*91,0,0],[0,h*Ee/2,0],()=>{t("rubber",Mt(152,32,(f,g)=>{const p=f*lt,r=g*lt,y=11+Pe(p*43+Pe(p*7))*.54;return[(32+Ke(r)*y)*Ke(p),(43+Ke(r)*y)*Pe(p),-3+14*Pe(r)]})),v("rib",[0,0,6],[60,76,6],3);for(let f=-7;f<=7;f++)v("black",[0,f*4,2.92],[38-bo(f)*2,1.2,.2]);v("graphite",[0,0,21],[86,108,29],13),v("black",[0,0,32],[79,101,18],9),v("saffron",[0,0,39],[76,97,12],6),v("rubber",[0,0,45],[66,86,4],2);for(const f of[-1,1]){for(const g of[-1,1])l(f*28,g*37,47,1.65);b("graphite",[[f*43,0,23],[f*45,28,23],[f*35,56,22],[f*16,64,22],[0,65,22]],4),a("steel",[f*42,0,24],7,4,32,[0,Ee/2,0])}v("graphite",[0,67,22],[34,21,12],3);for(let f=-2;f<3;f++)v("black",[f*5,67,28],[3,12,1]);if(h===1){v("graphite",[0,4,47.5],[61,51,3],1.5),v("glass",[0,9,49],[55,30,3],1.5);for(const f of[-13,13])a("black",[f,9,51],11.5,1.5),d("copper",[f,9,52],8,1.8),a("milk",[f,9,52],5,1,12),a("black",[f,9,52.6],2.6,1,6);i("gold",0,-2,51,32,1);for(let f=-2;f<=2;f++)v(f===1?"signal":"nickel",[f*9,-15,50],[7,7,4],1);for(let f=0;f<12;f++)v(f<4?"mint":"carbon",[f*3.6-20,-30,47.1],[2,3+f*.42,.4]);a("gold",[14,-55,21],4,8,16,[Ee/2,0,0]),b("black",[[14,-58,21],[22,-77,21],[50,-83,15],[65,-70,10]],2),b("saffron",We(157,f=>[60+5*Ke(f*lt/12)+8*Pe(f*Ee/156),-70+f*.31,10+5*Pe(f*lt/12)]),1.58,240),b("black",[[65,-21.64,10],[60,-7,9],[51,-4,12],[38,-10,13]],2.15,38)}else{a("graphite",[0,0,47],31,3);for(let f=0;f<6;f++)d(f===5?"gold":"black",[0,0,49],8+f*4,1);a("saffron",[0,0,49],6,3);for(const f of[-35,35])i("steel",0,f,47,28,2)}})}function Ja({group:e,put:t,disc:a,ring:d,line:v,box:b,bolt:l,slit:i},n){const h=n===3,f=h?"lacquer":"ceramic",g=h?"steel":"gold",p=h?"fire":"mint";for(const[r,y,x,c]of[["graphite",15,-1.9,1.4],[g,15.4,-1.1,.6],["black",15.1,0,1.6],[f,15.1,1.25,1.2],["graphite",13.2,1.95,.42],[f,12.65,2.32,.66]])a(r,[0,0,x],y,c,96);d(f,[0,0,1.19],14.88,.72),d(g,[0,0,2.5],12.41,.25),a("ceramic",[0,0,-2.55],13.8,.25);for(const r of[4,6,8,10,12])d("gold",[0,0,-2.7],r,.18);for(let r=0;r<72;r++){const y=r*lt/72;b("steel",[15.07*Pe(y),15.07*Ke(y),-.03],[.39,.24,1.21],0,[0,0,-y]),r%3===0&&a("gold",[11*Pe(y),11*Ke(y),-2.75],.4,.24,12),r%18===0&&l(14*Pe(y+.17),14*Ke(y+.17),1.93,.5)}for(let r=0;r<4;r++)d(r===1?p:g,[0,0,2.7],10.85,.165,[0,0,r*Ee/2+.14],Ee*.414);if(h){for(const[r,y]of[[.68,"nickel"],[.17,"fire"]])v(y,[[-3.6,-4.4,2.72],[-3.6,4.4,2.72]],r),v(y,[[-3.6,4.4,2.72],[.8,4.4,2.72],[4,2.65,2.72],[4.3,0,2.72],[4,-2.65,2.72],[.8,-4.4,2.72],[-3.6,-4.4,2.72]],r);for(const r of[-1,1])i("gold",.1,0,2.77,4.9,.5,r*.91);for(let r=0;r<15;r++)b(r<4?"fire":"steel",[r*.62-4.34,-7.4,2.68],[.31,r%5?.85:1.42,.11])}else{b("graphite",[0,7.94,2.69],[4.1,1.12,.4],.19),b("saffron",[.95,7.94,2.91],[1.8,1.12,.52],.18),a("patina",[0,0,2.65],6.9,.2),a("black",[0,0,2.79],5.9,.18);for(let r=0;r<7;r++)i(r===3?"mint":"ceramic",r*1.2-3.6,0,2.95,1.32+Pe(r*Ee/6)*5.8,.66,Ee/2);for(let r=0;r<4;r++)a("graphite",[r*1.1-1.65,-8.43,2.65],.24,.09,12)}for(const r of[-1,1])e(r===-1?"A":"B",[r*4.1,-13.25,-1.46],[],()=>{b("graphite",[0,0,0],[6.8,4.2,2.25],.68),b(g,[0,-1.6,.26],[5.8,2,1.7],.35);const y=(x,c,s=0)=>[x+(h?.58:2.1)*Pe(Ee*c)**2+c*(h?-1.2:1.7),-2.1-c*((h?10:13)+r*1.8),s-1.37*Pe(lt*c)+.6*c];t(h?"black":"copper",Mt(4,32,(x,c)=>y(5.3*(x-.5),c)));for(let x=-3;x<4;x++)v(g,We(17,c=>y(x*.65,c/16,.05)),.096,32),b("gold",y(x*.65,1,.09),[.41,1.7,.15])})}function gc({box:e,group:t,disc:a,ring:d,slit:v,line:b,bolt:l}){e("black",[0,0,0],[76,111,25],11),e("steel",[0,0,-8],[71,108,15],7),e("carbon",[0,0,6],[70,106,18],8),e("graphite",[0,0,13],[64,101,9],4),e("rubber",[0,-5,17.5],[54,75,3],1.4),e("black",[0,26,19],[53,27,4],2),e("glass",[0,26,21],[48,21,2],1);for(let i=-7;i<8;i++)e(bo(i)<2?"mint":"patina",[i*2.8,26,22.25],[1.6,1.5+11*Math.exp(-i*i*.11),.45]);for(let i=0;i<9;i++)e(i%2?"rubber":"graphite",[0,-41+4*i,19],[49,3.4,4],1,[.17,0,0]);e("black",[0,-1,20],[51,19,3],1.4),v("steel",0,-1,21,45,8),v("rubber",0,-1,22,40,5),e("plum",[9,-1,25],[21,14,9],3);for(let i=-2;i<3;i++)e("black",[9+i*2.7,-1,29.5],[1,9,1]);for(const i of[-1,1]){for(const n of[-1,1])l(26*i,45*n,17.6,2);for(let n=-6;n<7;n++)e("black",[i*36,5*n,3],[5,2.8,17],1);e("saffron",[i*31,-28,15],[5,22,5],2)}for(let i=0;i<8;i++)e(i<3?"fire":"black",[-17+4.5*i,45,18],[2.7,4,.8]);t("Dial",[19,57,0],[-Ee/2,0,0],()=>{a("black",[0,0,0],9,12),d("gold",[0,0,4],8.7,.95),a("graphite",[0,0,9],8,9);for(let i=0;i<26;i++)e("steel",[8*Ke(i*lt/26),8*Pe(i*lt/26),9],[.8,.8,7]);v("fire",3.4,0,13.32,6,1.5)}),d("steel",[-22,56,0],7,1.7),b("copper",[[-24,58,0],[-36,66,-2],[-54,52,0],[-55,12,3],[-49,2,3],[-43,18,3],[-46,44,2],[-33,62,-2],[-22,57,0]],2.25,63,!0),e("plum",[-48,47,-1],[13,9,9],2,[0,0,-.35]),e("black",[0,0,-17],[31,92,5],2),e("steel",[0,5,-21],[26,84,6],2),e("rubber",[0,0,-24],[19,54,1])}function bc({group:e,put:t,box:a,disc:d,ring:v,bulb:b,line:l,bolt:i,slit:n}){const h=(f,g,p,r)=>d(f,[0,g,0],p,r,48,[Ee/2,0,0]);for(const[f,g,p,r]of[["graphite",125,23,234],["steel",211,44,19],["black",233,49,30],["graphite",250,47,5],["gold",218,45,4],["graphite",18,34,22],["copper",3,31,10],["black",-7,32,11],["steel",-15,31,5]])h(f,g,p,r);for(let f=0;f<20;f++){const g=f*lt/20;a("rubber",[48*Pe(g),234,48*Ke(g)],[9,26,6],2,[0,g,0]),d("black",[39*Pe(g),252.9,39*Ke(g)],3,1,8,[Ee/2,0,0])}h("black",253,31,3),h("steel",255,24,2),h("rubber",257,21,2);for(const f of[-1,1]){const g=f===1?"saffron":"carbon";l("steel",[[f*26,29,0],[f*38,205,0]],8),l("graphite",[[f*34,138,0],[f*39,202,0]],11),l("gold",[[f*34,135,0],[f*34,141,0]],12);for(const r of[-1,1])l(r===1?"black":"signal",[[f*23,8,r*8],[f*40,63,r*9],[f*42,92,r*13],[f*41,150,r*25],[f*22,216,r*22]],3.5);for(let r=0;r<6;r++)a("black",[f*34,140+r*8,-4],[23,3,21],1.5);const p=(r,y,x=0)=>{const c=(.18+r*1.07)*f,s=42+y*150+Pe(r*Ee)*12+y*r*7,o=30+y*14+Pe(y*Ee)*5+x;return[Pe(c)*o,s,Ke(c)*o]};t(g,Mt(24,22,p));for(const r of[0,1])l("steel",We(13,y=>p(r,y/12)),1.74);for(const r of[0,1])l("graphite",We(13,y=>p(y/12,r)),2);for(const r of[.07,.83,.89])l("black",We(13,y=>p(y/12,r,.6)),2);for(const r of[.15,.75])i(...p(.22,r,.2),2.3);l("steel",[[f*12,26,-24],[f*17,192,-32]],8),l(f===1?"saffron":"patina",[[f*12,26,-24],[f*15,121,-31]],10)}a("rubber",[0,114,29],[16,171,15],4,[-.079,0,0]);for(let f=0;f<20;f++)a(f<6?"mint":"steel",[0,50+f*6.5,32+f*.53],[11,2.5,3]);a("rubber",[0,-49,0],[77,76,37],16),a("carbon",[0,-51,12],[69,69,25],10),a("saffron",[2,-51,24],[53,51,6],3,[0,0,.08]);for(const f of[-1,1])for(const g of[-1,1])i(20*f,-51+g*18,27,2);d("graphite",[0,-50,27],14,3),v("gold",[0,-50,29],11,1.8);for(let f=-2;f<=2;f++)n(f===-2?"mint":"black",0,-50+f*2.9,29.6,14,1.6);for(let f=0;f<5;f++){const g=f===4,p=[.95,1,.91,.75,.88][f],r=(f-1.5)*.08;e("Digit "+(f+1),g?[-33,-33,-3]:[(f-1.5)*19.4,-86+3*bo(f-1),2],[g?.19:.1,g?.56:r,g?-.87:r],()=>{function y(x){const c=[36,27,21][x]*p;x>2||e("Digit "+(f+1),[0,0,0],[x===0?.02:g?.37:.26+f*.053,0,g&&x?.25:0],()=>{const s=(g?20:17)-x*1.3;d("graphite",[0,0,0],s*.51,s,20,[0,Ee/2,0]);for(const o of[-1,1])d("gold",[o*s*.5,0,0],s*.29,1.1,12,[0,Ee/2,0]);a("black",[0,-c*.52,0],[s*.8,c-2,s*.83],5),a(x===2?"carbon":"ceramic",[0,-c*.52,3.8],[s*.94,c*.71,s*.6],4);for(const o of[-1,1])l("copper",[[o*3,1,8],[o*3,-c*.5,9],[o*3,-c,6]],.92);x<2?e("Digit "+(f+1),[0,-c,0],[],()=>y(x+1)):b("rubber",[0,-c,0],[s*.43,7,s*.44])})}y(0)})}}function xc({line:e,box:t,bulb:a,group:d,disc:v,ring:b}){const l=[[-2,15,0],[-6,18,0],[-12,16,-1],[-14,8,-2],[-11,-.8,-3],[-7,-10,-2],[-2,-14,0],[3,-15,2],[6,-11,3],[5,-7,3]];e("nickel",l,.86,108),e("gold",l.map(([i,n,h])=>[i,n,h+.65]),.31,108),d("Driver",[4.8,-6,3],[.17,0,-.32],()=>{a("ceramic",[0,0,0],[3.9,6,3.3]),v("graphite",[0,1,3.14],2.18,.58),b("gold",[0,1,3.39],2,.28);for(let i=-1;i<2;i++)for(let n=-1;n<2;n++)v("black",[i*.81,1+n*.82,3.44],.23,.08,8);v("mint",[0,-2,3.14],.42,.3)}),d("Counterweight",[-1.5,13.5,0],[.23,.15,.27],()=>{a("graphite",[0,-2,0],[2.52,4.2,2.37]),a("ceramic",[0,1,0],[2.91,4.6,2.76]),b("gold",[0,-2,0],2.37,.23,[Ee/2,0,0]);for(let i=-1;i<2;i++)t(i===0?"mint":"gold",[i*.94,1,2.68],[.39,2.6,.12])})}function es({put:e,line:t,box:a,group:d,bolt:v},b){const l=b===8,i=l?"rain":"chalk",n=l?"strap":"band",h=[[0,214,125],[9,216,126],[58,207,126],[90,218,126],[153,189,108],[222,179,115],[271,174,119],[323,192,126],[382,202,136],[448,210,126],[486,217,114],[515,200,98],[538,155,84],[558,90,77],[564,76,68]],f=(p,r,y=0)=>{const[x,c,s]=t1(h,r),o=Pe(p*1.7+Pe(p*3))*19,u=l?1:.87,m=2.8*Pe(10*p+Pe(x*.03))*Pe(r*Ee)**2+1.7*Pe(18*p-.015*x)+3.3*Pe(x*.09+5*Pe(1.65*p))*Math.exp(-((r-.24)**2)*24),w=.85*Pe(28*p+x*.04);return[(c*u+y+m+w)*Pe(p),x+12*Ke(2*p)*(1-r)-Math.max(0,Ke(p))**6*r**8*(l?19:51),(s+y+m*1.25+w)*Ke(p)+o*.42*Pe(Ee*r)]};e(i,Mt(140,84,(p,r)=>f((p-.5)*lt,r)));for(const p of[.007,.027,.043])t(n,We(97,r=>f(r*lt/96,p,1.4)),1.36,172);function g(p,r,y=0){const[x,c,s]=f(p,1),o=(l?9:5)*Pe(r*3.14)+y+r*(l?14:3);return[x+o*Pe(p),c+r*(l?74-29*Ke(p):16),s+o*Ke(p)]}e(l?"rain":"rib",Mt(128,10,(p,r)=>g(p*lt,r)));for(const p of[0,.91,1])t(l?p===.91?"orange":"strap":"rib",We(97,r=>g(r*lt/96,p,1.5)),2.1,140);for(const p of[-1,1]){for(const y of[0,Ee])t(n,We(31,x=>f(y+p*(1.54-.73*x/30),.55+.45*x/30,1)),1.66,73);t(n,We(42,y=>f(p*(1.52+.08*Pe(y*.19)),.01+.57*y/41,1.2)),2.54,72);const r=l?[[0,48,45],[19,47,44],[55,47,47],[60,58,56],[99,62,53],[178,67,58],[220,71,65],[256,64,62],[293,75,67],[365,81,75],[434,85,80],[480,95,77],[527,85,66],[555,61,50],[571,22,28],[575,0,0]]:[[0,76,58],[9,76,59],[48,83,64],[116,92,75],[143,82,70],[172,61,49],[194,31,26],[198,0,0]];d(p>0?"Left sleeve":"Right sleeve",[p*172,l?-29:319,0],[0,0,p*(l?.19:.38)],()=>{function y(c,s,o=0){const[u,m,w]=t1(r,s),k=p*(l?116:72),z=Pe(s*Ee)**2,S=3.5*Pe(u*.096+4*Pe(c)+2*Ke(c*2))*z+1.33*Pe(9*c-u*.051);return[k+(m+o+S)*Pe(c),u,(w+o+S)*Ke(c)-17*z]}const x=(c,s,o,u)=>e(c,Mt(64,Math.ceil((o-s)*56),(m,w)=>y(lt*m,s+(o-s)*w,u)));if(x("rib",0,.134,0),x(l?"rain":"denim",.134,.45,0),x(l?"tape":"band",.45,.501,0),l)x("orange",.501,.616,0),x("rib",.616,.678,0),x("orange",.678,1,0);else if(x("denim",.501,1,0),p===-1){e("strap",Mt(20,20,(c,s)=>y(-.35+.81*c,.57+.21*s,2.5)));for(let c=0;c<3;c++)t(c===0?"tape":"signal",We(8,s=>y(-.21+.5*s/7,.61+c*.047,4)),2,16)}for(const c of[.01,.12,.45,.501])t("strap",We(45,s=>y(s*lt/44,c,1.8)),1.68,84);for(const c of[.52,2.78])t("strap",We(32,s=>y(c*p,s*.84/31,2.1)),1.47,64)})}if(l){const p=We(57,c=>f(0,c/56,5)).concat(We(10,c=>g(0,(c+1)/10,5)));t("rib",p,10,130),t("steel",p.map(([c,s,o])=>[c,s,o+8]),2.7,110);for(const c of[-1,1]){t("strap",We(48,o=>f(c*.14,o/47,4)),3.1,83),t("tape",We(30,o=>f(c*(.153+o*.031),.737+.024*o/29,4)),4,64);const s=(o,u,m=7)=>f(c*(.23+.69*o),u*.183+.157+o*.036,m);e("strap",Mt(28,18,s)),e("rain",Mt(28,12,(o,u)=>s(o,.78+u*.26,12)));for(const o of[0,.8,1])t("strap",We(22,u=>s(u/21,o,14)),2.82,48);for(const o of[.18,.8])v(...s(o,.866,15),3.2);if(c===1){const o=s(.79,.14,9);a("rubber",o,[18,11,6],3);for(let u=0;u<3;u++)a("steel",[o[0]-5+u*5,o[1],o[2]+3],[1.3,5,1])}}const[r,y,x]=f(0,.775,14);a("steel",[r,y,x],[14,20,12],3),a("orange",[r,y-22,x+6],[12,42,8],3),t("strap",[f(-.35,.642,2),f(-.35,.635,21),f(-.37,.594,21),f(-.37,.588,2)],5),t("orange",We(13,c=>f(-.41+.07*c/12,.619,24)),1.7,18);for(let c=0;c<7;c++)t(c===0?"orange":"tape",We(19,s=>f(Ee+(s/18-.5)*1.25,.649-c*.016,3)),1.6,32)}for(const p of[!1,!0]){const r=p?Ee:.53,y=p?2.21:1,x=(c,s)=>f(r+y*c,.609+y*s,4);for(let c=-4;c<=4;c++){const s=bo(c)>2?l?"orange":"signal":l?"tape":"denim",o=.0134*(5-bo(c));t(s,We(10,u=>x(c*.043+(u/9-.5)*.047,o*(u/4.5-1))),2.22*y,17)}t(l?"tape":"rib",We(18,c=>x((c/17-.5)*.406,-.081)),1.9*y,35)}}function yc(e,t){const a=[];function d(v,b,l,i,n,h=!1){const f=[],g=new pe(v,b,l),p=[];function r(V,M="17242a",I=.36,D=0,W=.38){p.push([V.attributes.position.count,-2-W]),V.rotateY(i),V.translate(v,b,l),f.push({g:V,mat:[D?10:I>.4?11:12,M,I,D],gain:1,o:{}})}const y=(V,M,I,D,W,B,q,F,E)=>r((Math.min(V,M,I)<.005?new xt(V,M,I):new $n(V,M,I,1,Math.min(.004,V*.15,M*.15,I*.15))).translate(D,W,B),q,F,E),x=h?.224:n===3?.138:.3,c=h?.159:n===3?.13:.19,s=c*.5,o=(V,M,I,D,W,B,q=.73)=>r(new ot(D,D,W,24).translate(V,M,I),B,q),u=(V,M,I)=>r(new tn(new H0(V.map(D=>new pe(...D))),24,M,7),I,.06,0,.59);n===4&&y(.17,1.02,.16,0,-.51,0,"657974",.71),y(x,.032,c,0,.016,0),y(x-.01,.002,c-.01,0,.033,0,"c29253",.77),y(x-.014,.006,c-.014,0,.037,0,"4a5961",.5),y(x*.76,.008,.002,0,.018,s,"060b11"),y(x*.69,.002,.002,0,.018,s+.001,"80fff9",0,2);for(const V of[-1,1])for(const M of[-1,1])o(V*(x/2-.016),.04,M*(s-.016),.0032,.0015,"b3bbc0"),o(V*(x/2-.016),.0409,M*(s-.016),.0016,4e-4,"151d21",0);for(let V=0;V<9;V++)y(.003,.001,.011,-x*.32+V*.005,.04,s-.022,"0a1016");for(let V=0;V<3;V++)y(.008,.004,.01,x*.21+V*.011,.041,s-.021,V?"151c21":"ff8236",.14,V?0:2);const m=s-.021;y(x*.21,.004,.006,0,.041,m,"cbf6ff",0,2);const w=a.length;t.uniforms.inspection.value[w].set(v+Math.sin(i)*m,b+.044,l+Math.cos(i)*m);const k=hc(n),z=n===0?.134:n===5?.265:n===1?.197:n===3?.118:.109;if(n===3){o(0,.044,-.024,.029,.008,"0d1a1d"),o(0,.078,-.024,.005,.06,"c39058");for(const V of[-1,1])y(.003,.06,.004,V*.007,.077,-.024,"8899a1",.78);y(.017,.017,.025,0,.109,-.016,"202b2d")}else if(n===5||n===4)o(0,.043,0,n===5?.061:.033,.006,"131b20"),o(0,.049,0,n===5?.042:.024,.006,"a77843");else{const V=h?.17:.311,M=h?-.062:-.07;o(0,.044,M,.016,.008,"10161d"),o(0,(V+.044)/2,M,.007,V-.044,"a68056"),y(.017,.012,h?.036:.088,0,V,h?-.072:-.035,"233641",.47),y(.058,.011,.023,0,V+.009,h?-.077:0,"11191d")}for(const V of k.children){const M=V.geometry,I=V.material;n===3&&M.rotateX(-.22),n===0&&M.rotateX(.5),n===5&&M.rotateZ(Math.PI),M.translate(0,z,0),r(M,I.color.getHexString(),I.metalness,I.emissiveIntensity>1?2:0,I.roughness),I.dispose()}h&&u([[.106,.02,.026],[.119,.02,.027],[.122,.006,-.03],[.115,.004,-.091],[.094,.008,-.111],[.077,.006,-.19],[.079,.008,-.212]],.003,"eb7731");const[[,S]]=W0({parts:f});let L=0;for(const[V,M]of p){const I=L+V;for(;L<I;L++)S.attributes.params.setXY(L,-1.05-w*.08,M)}const O=new Ce(S,t);O.name="Display "+n,e.add(O),a.push([O,g])}return d(24.427,.771,6.224,.08,0,!0),d(26.912,1.284,21.12,-Math.PI/2,5),d(26.866,1.284,21.648,-2.12,1),d(41.305,1.023,30.942,Math.PI,4),d(24.887,1.102,41.075,Math.PI,3),v=>{for(const[b,l]of a)b.visible=l.distanceToSquared(v)<83}}const wc=new pe(0,1,0),kc=new pe(0,-.033,-.073);function Mc(e,t,a,d){return d.set(t*.269,e.pedal?1.023:1.01,.166).sub(kc).applyAxisAngle(wc,e.bar).addScaledVector(zc,-.59).divide(a)}const zc=new pe(0,0,1);function ts(e,t,a,{ell:d,line:v}){const b="1a2127",l="303938",i="866744",n=(f,g,p,r,y,x,c)=>d(f,g*e,p,r,y,x,c,a,12,6);if(n(b,0,0,.004,.034,.03,.029),n(b,0,.005,-.034,.044,.022,.052),n(l,0,.008,-.065,.045,.014,.025),t){n(b,0,-.011,-.096,.042,.024,.018),n(b,0,-.035,-.106,.04,.023,.012),n(b,-.036,-.028,-.028,.015,.026,.022);return}const h=(f,g,p)=>{for(let r=0;r<g.length;r++){const y=g[r];r&&v(f,g[r-1],y,p,a,8),d(f,...y,p,p,p,a,8,4)}};for(let f=0;f<4;f++){const g=e*(-.031+.0205*f),p=.0105-4e-4*f,r=[];for(let y=0;y<=7;y++){const x=y*(.392-.014*f);r.push([g,-.033+.035*Math.cos(x),-.073-.035*Math.sin(x)])}h(b,r,p),n(l,g*e,.016,-.064,.009,.006,.015),n(i,g*e,.011,-.086,.006,.003,.003)}h(b,[[-.019*e,0,-.012],[-.035*e,-.018,-.031],[-.04*e,-.041,-.036],[-.037*e,-.059,-.048],[-.029*e,-.067,-.071]],.013)}const Ho=new Set(["probe","check","array","letters","credit"]),Gt=(...e)=>new pe(...e),{sin:Un,cos:Pc}=Math,ns=Gt(-.017,-.077,.069),ra=Gt(-.078,-.104,-.119),E1=Gt(.056,-.066,-.08),Sc=Gt(-.04,.059,-.026),ca=[3.67,[-135,-143,-172],70,61,79];function Ac(){const e=An(5,ca);e.stamp(-19,-77,69,22,22,22,0),e.segment([[-20,-78,66,19],[-12,-99,35,17],[13,-99,12,17]],0),e.stamp(20,-98,11,37,15,28,0),e.stamp(-22,-86,28,13,21,26,0),e.segment([[-23,-79,42,13],[-23,-65,21,12],[-22,-49,6,11],[-12,-39,-6,10],[3,-37,-19,9.5],[12,-31,-25,8.8]],0);for(let t=0;t<4;t++){const a=-6+18.8*t,d=9.6-.46*t,v=[-64,-68,-56,-38][t];e.segment([[a-5,-99,21,d+4],[a,-99,-5,d+2],[a+8,-97,v*.47,d],[a+17,-93,v*.8,d-.36],[a+25,-88,v,d-1.1]],0)}return e.mesh()}function jc(){const e=An(6,ca);return e.stamp(0,0,0,24,24,24,0),e.segment([[0,0,2,21],[-5,-5,-25,20],[-17,-15,-54,19]],0),e.stamp(-13,-18,-43,18,36,30,0),e.stamp(-26,-9,-32,17,20,23,0),e.segment([[-25,-9,-26,16],[-46,-20,-40,13],[-67,-28,-53,12],[-80,-38,-68,10],[-83,-55,-87,9]],0),e.segment([[-15,6,-38,13],[-26,5,-64,11],[-35,-10,-90,10],[-39,-26,-103,9],[-46,-42,-101,8.6],[-53,-55,-99,8]],0),e.segment([[-12,-8,-45,13],[-17,-14,-74,11],[-23,-32,-97,10],[-31,-53,-98,9.4],[-49,-67,-86,9],[-61,-72,-84,8]],0),e.segment([[-9,-25,-43,13],[-10,-34,-68,10],[-13,-51,-86,9],[-26,-65,-83,8],[-39,-69,-68,7.8],[-41,-63,-58,7]],0),e.segment([[-6,-42,-34,10],[-6,-50,-57,8],[-9,-65,-70,7.7],[-20,-76,-63,7.4],[-31,-73,-51,6.8]],0),e.mesh()}function os(e=!1){const t=An(e?14:7,ca);t.stamp(0,0,0,25,22,23,0),t.stamp(-17,-8,-40,34,18,35,0),e?t.segment([[-15,-6,-26,18],[-35,-25,-44,14],[-46,-53,-52,11],[-54,-74,-62,10],[-57,-76,-82,9]],0):t.segment([[-15,-6,-26,18],[-37,-16,-41,14],[-55,-29,-60,11],[-61,-42,-65,9]],0);for(let a=0;a<4;a++){const d=-47+a*18,v=9.9-a*.76;t.segment([[d+8,-9,-39,v+5],[d,-13,-67+a*3,v+1],[d-6,-23,-93+a*8,v],[d-11,-40+a*2,-110+a*12,v-.6],[d-15,e?-56-a*.71:-56+a*3,-118+a*15,v-1]],0)}return t.mesh()}function w1({j:e,job:t,far:a,skin:d,pos:v,point:b,idx:l,ell:i,box:n,line:h}){const f=t==="fibre",g=t==="probe",p=t==="credit",r=t==="letters";if(a)f&&!e?i(d,.031,-.02,-.049,.041,.045,.066,2):e?i(d,-.023,-.02,-.043,.041,.045,.061,2):i(d,.011,-.092,.007,.051,.023,.078,2);else{const y=f&&!e,{p:x,indices:c,shade:s}=y?os(!0):e?p||r?os(p):jc():Ac(),o=v.length/3,u=new ft("#"+d);for(let m=0;m<s.length;m++)b((y?-1:1)*x[3*m],x[3*m+1],x[3*m+2],u,2,s[m]);if(y)for(let m=0;m<c.length;m+=3)l.push(o+c[m],o+c[m+2],o+c[m+1]);else for(const m of c)l.push(m+o);if(f&&!e)return;e?!p&&!r&&(i("be826b",-.09,-.051,-.082,.002,.009,.006,2,10,5),i("c79179",-.049,-.048,-.108,.0055,.007,.0022,2,10,4)):i("c18c78",.006,-.027,-.019,.006,.002,.007,2,10,4)}if(!(f&&!e)){if(e){if(r)return;if(p){n("cea765",-.068,-.066,-.102,.088,.003,.055,5),n("353c44",-.068,-.064,-.094,.085,.002,.009,4),n("86eac9",-.094,-.064,-.116,.011,.002,.009,6);return}const y=Sc,x=c=>y.clone().lerp(ra,c).toArray();if(f){for(const c of[-1,1]){const s=x(.73),o=x(.88);s[0]+=.005*c,o[0]+=.004*c,h(c<0?"db8427":"232832",x(.11),s,.006,4,9),h("bbbab1",s,o,.003,5,8),h("e7d5a1",o,x(1),.0021,5,8)}i("8e8a7c",...x(.11),.007,.007,.007,5,8,3);return}h(g?"c38132":"36404c",x(0),x(.765),g?.0095:.008,4,12),h("273230",x(.33),x(.68),.0102,4,12),h("a9a398",x(.756),x(.845),.006,5,10),h("d9d3b9",x(.84),x(1),.0026,5,8),h(g?"ff7a25":"77d8f7",x(.21),x(.248),.0098,6,12),i("263338",...x(0),.009,.009,.009,4,9,4);return}if(!r){if(n("28323a",.107,-.065,-.039,.227,.029,.171,4),g){n("215d4e",.107,-.046,-.039,.199,.012,.145,4),n("16272d",.107,-.036,-.039,.073,.019,.073,4),n("a0adb3",.107,-.023,-.039,.054,.01,.054,5);for(let y=0;y<8;y++){for(const x of[-1,1])n("bf9258",.076+.009*y,-.038,-.039+.046*x,.006,.011,.019,5);n("c09150",.055+.015*y,-.04,.031,.008,.009,.014,5)}for(let y=0;y<3;y++)n("1c2432",.173,-.036,-.077+.038*y,.033,.012,.021,4);if(n("6dddc4",.031,-.035,-.083,.017,.009,.014,6),!a)for(let y=0;y<7;y++)n("968357",.04+.002*y,-.039,-.083+.012*y,.0012,.001,.058,5),n("26373b",.026,-.036,-.068+.013*y,.016,.009,.007,4)}else{n("16363a",.107,-.048,-.039,.203,.006,.139,4);for(let y=0;y<7;y++){const x=.064+.029*Pc(y*1.36);n(y%3===0?"e4a045":"6dddc4",.024+x*.5,-.043,.012-y*.017,x,.002,.006,6);const c=.014+.084*Math.abs(Un(y*.314));n(y<5?"6dddc4":"e4a045",.13+y*.009,-.043,.016-c*.5,.006,.002,c,6)}}if(!a)for(const y of[.003,.211])for(const x of[-.115,.037])i("807767",y,-.05,x,.003,.001,.003,5,8,3)}}}function Tc(e,t,a,d,v,b){const{job:l,c:i,lift:n,beat:h,move:f,active:g}=a,p=l==="probe",r=l==="letters",y=l==="credit",{upper:x,fore:c}=e.shape,s=e.boardFrame??(e.boardFrame=new Oe),o=e.toolFrame??(e.toolFrame=new Oe),u=.18+.114*n+.041*f;t||s.makeRotationFromEuler(new Zt(u,-.103+.071*f,.051-.054*h,"YXZ"));const m=Gt(-.135+.019*f,1.047+.055*n+.016*h,-.34-.016*f+.02*n),w=m.clone().sub(d);if(t){const k=i*(p?1.08:1.43),z=Math.floor(k),S=k-z,L=F=>{const E=Math.max(0,Math.min(1,F));return E*E*(3-2*E)},O=L((S-.29)/.58),V=F=>3.5+3.5*Un(F*1.9),M=V(z)+(V(z+1)-V(z))*O,I=Un(Math.PI*L((S-.16)/.84))**2,D=(1-g)*.063+g*I*.044,W=y?Gt(-.068,-.086,-.102):r?Gt(-.062,-.065,-.118):ra,B=y?Gt(.143,-.033+D+.017*h,-.025):r?Gt(.123+.028*f,-.043+D,.016-.064*f):p?Gt(.076+M*.009,-.0315+D,.007):Gt(.054+M*.012,-.0405+D,.012-.017*(2+Un(z)+(Un(z+1)-Un(z))*O));o.makeRotationFromEuler(new Zt(y||r?.28:.417-.047*h,.45+.067*f,-.32+.085*h,"YXZ")),b.copy(B).applyMatrix4(s).sub(W.clone().applyMatrix4(o));const q=b.clone().sub(d);q.length()>x+c-.004&&b.copy(d).add(q.setLength(x+c-.004)),o.setPosition(b)}else{const k=x+c-.018;w.length()>k&&m.copy(d).add(w.setLength(k)),s.setPosition(m.sub(ns.clone().applyMatrix4(s))),b.copy(ns).applyMatrix4(s)}return v.copy(Ft(d,b,t?Gt(1.1,-.64,.54):Gt(-.32,-1,.19),x,c)),a.support??(a.support=[]),a.support[t]=t?o:s,0}const s0=(...e)=>new pe(...e),{cos:xo,sin:E0,min:po,max:_o}=Math,Hs=[[28,9.05,1.51],[8.6,9.38,1.645],[-10.9,8.85,1.49],[-29,7.78,1.16]],_s=s0(.058,-.04,.065),uo=s0(-.069,.148,.062);function Ws(){const e=An(4),t=(...a)=>e.stamp(...a,0);t(58,-40,65,20,23,20),t(57,-26,49,21,28,24),t(55,-10,32,18,33,22),t(53,-3,16,15,38,25),t(51,.5,2,12.7,35,16),t(37,3,48,15,23,15),e.segment([[44,-9,51,15],[32,11,48,13.2],[16,21,49,11.6],[-1,26,48.7,10.4],[-14,29,46.7,10],[-26,30,40,9.7],[-36,29,31,9]],0);for(const[a,d,v]of Hs){const b=[[52,.83*a,20,d+2.8],[50,a,4,d+1.66]];for(let l=0;l<=6;l++){const i=l/6,n=v*i,h=d+.69-1.61*i,f=38+h+.39;b.push([xo(n)*f,a-4*i*i,-E0(n)*f,h])}e.segment(b,0)}return e.mesh()}const O1=(e,t)=>e.setX(e.x*t);function Ic({id:e,j:t,far:a,skin:d,form:v,add:b,ell:l,pos:i,idx:n,point:h}){const f=t?1:-1;if(a)l(d,.055*f,-.017,.04,.021,.043,.046,2),l(d,.046*f,0,-.009,.018,.04,.034,2),l(d,.018*f,-.006,-.041,.031,.035,.013,2);else{const{p:y,indices:x,shade:c}=Ws(),s=i.length/3,o=new ft("#"+d);for(let m=0,w=0;m<c.length;m++,w+=3){const k=y[w],z=y[w+1],S=y[w+2],L=po(1,.6+_o(0,Math.hypot(k,S)-.038)*29),O=z+.004*po(1,_o(0,-S/.046)**3),V=po(Math.abs(O-.0182),Math.abs(O+.0012),Math.abs(O+.02)),M=1-.48*po(1,_o(0,(.012-S)*70))*Math.exp(-((V/.00216)**2));h(f*k,z,S,o,2,L*M*c[m])}for(let m=0;m<x.length;m+=3)n.push(s+x[m],s+x[t?m+1:m+2],s+x[t?m+2:m+1]);const u=(m,w,k,z)=>{const S=new jt(1,9,5).scale(.00132,z,.0062).rotateY(m*f);b("cb9076",S.translate(f*k*xo(m),w,-k*E0(m)),2)};for(const[m,w,k]of Hs)u(k-.045,.001*(m-3.8),.001*(36+2*w),55e-5*w);u(-2.357,.029,.0563,.0055)}const g=e===105?"e6d7b3":e===36?"514459":e===37?"913d3c":"2e7675",p=(y,x,c,s=!1)=>v(y,c.map(([o,u,m])=>[.001*o,.001*u,.001*u,0,0,m]),x,22,null,s);p(g,26,a?[[-68,33],[-45,38],[49,38],[65,42]]:[[-69,30],[-67,33],[-63,34],[-46,38,.92],[-38,38,.75],[38,38,.78],[44,38],[60,41],[65,41,.72]],!0),p("d4ab68",5,[[52,40],[54,41.6],[63,42.3],[65,41]]),p("203337",4,[[64,42],[68,42],[71,37],[72,36]],!0),a||(p("d3a972",5,[[-53,36.8],[-51,37.5],[-49,37.6]]),p("498383",26,[[71,29],[73,29],[73,27],[71,26]]),l("a87b47",-.01*f,.072,.01,.0076,.0037,.0076,5));const r=[s0(-.01,.071,.01),s0(-.015,.107,.014),s0(-.021,.122,.019),s0(-.034,.132,.032),uo.clone()].map(y=>O1(y,f));b("e5c987",new tn(new H0(r),a?4:13,.0038,a?5:9,!1),4),a||l("4d3427",f*uo.x,uo.y,uo.z,.00312,.00312,.00312,4)}const as=e=>(e=po(1,_o(0,e)),e*e*(3-2*e));function Lc(e,t,a,d,v,b,l){if(b){const c=b.drinkActive??v;v=b.drinkActive=c+(v-c)*(1-Math.exp(-l*4.4))}const i=d==="date",n=i||e>=104,h=e===36?-1:1,f=n?(t/8.64+.5*(e%2))%1:(t*(.099+.004*(e%6))+e*.173)%1,g=(c,s)=>as((f-c)/(s-c)),p=(g(.024,.192)-g(.408,.613))*v,r=(g(.072,.244)-g(.374,.544))*v,y=(g(.19,.25)-g(.363,.414))*as((r-.84)/.16),x=.5+.5*xo(a*1.91);return{job:d,c:a,active:v,move:x,cupArm:h===1?1:0,sipFocus:p,lift:r,seal:y,chat:n&&f>.61&&f<.94,lean:.03+.053*p,pitch:-.036-.166*p+.128*y,yaw:(i?h*(.33+.07*E0(t*.92)):.155*E0(a*.87))*(1-p)-h*.083*p,turn:(i?h*.19:.061*E0(a*1.94))*(1-.8*p),smile:n?.43:.076}}const qc=s0(0,-1,0),g0=s0(),ss=s0(),Fo=s0(),k1=s0(),is=s0(),M1=new Kt,rs=new Kt,Fc=new Zt;function Rc({id:e,rig:t,shape:a,mat:d},v,b,{c:l,lift:i,seal:n,sipFocus:h}){const f=b?1:-1,g=b?12:9,p=t[g+2],r=d.uniforms.expression.value;r.x+=(.245-r.x)*n,r.y+=(1-r.y)*n*(.19+.08*E0(4*l)),r.z*=1-.78*h,r.w-=(.56-.32*n)*h,d.uniforms.affect.value.x*=1-.83*n,p.makeRotationFromEuler(Fc.set(.036+.268*i+.024*E0(2*l),f*(.36+.192*i+.054*xo(l)),f*.05*i,"YXZ")),g0.copy(uo).multiplyScalar(-1),O1(g0,f).applyMatrix4(p),ss.set(0,.04,-.082).applyMatrix4(t[2]).add(g0),g0.set(f*(.112+.017*xo(l)),.26+(e>=104?.064:0)+.015*E0(l*1.28),-.347+.012*E0(l)),g0.add(Fo.setFromMatrixPosition(t[0])).lerp(ss,i),g0.z-=.047*i*(1-i)*4,p.setPosition(g0),O1(Fo.copy(_s),f).applyMatrix4(p);const y=Ft(v,Fo,g0.set(f*.45,-1,.34),a.upper,a.fore);k1.subVectors(y,v).normalize(),is.subVectors(Fo,y).normalize(),M1.setFromUnitVectors(qc,k1),t[g].makeRotationFromQuaternion(M1).scale(g0.set(1,a.upper/Tt.upper,1)).setPosition(v),rs.setFromUnitVectors(k1,is).multiply(M1),t[g+1].makeRotationFromQuaternion(rs).scale(g0.set(1,a.fore/Tt.fore,1)).setPosition(y)}const bt=(...e)=>new pe(...e),cs=()=>new Kt,n1=bt(0,1,0),Nc=bt(1,0,0),ls=bt(0,0,1),{sin:yn,cos:Wo}=Math,z1=new Map;function la(e){if(z1.has(e))return z1.get(e);const t=[],a=[],d=[],v=(...f)=>a.push(f),b=(...f)=>d.push(f);if(e===8||e===9){t.push(-36,-21,67),v(...t,23,20,23),v(-24,-21,40,24,21,32),v(-4,-18,16,25,17,38),v(18,-15,4,21,14,38);for(let f=0;f<4;f++){const g=-25+19.4*f,p=[89,96,88,71][f],r=[9,9.2,8.6,7.5][f];b([10,-15,g+6,r+4],[29,-12,g,r+1.3],[p*.64,-10,g-5,r],[p*.87,-9,g-8,r-.28],[p,-8,g-10,r-1.14])}e===9?b([-33,-13,45,15],[-23,1,34,12],[-9,19,29,11],[8,22,22,10],[26,18,17,9]):b([-36,-17,41,15],[-25,3,30,13],[-14,19,22,11],[-10,37,16,10],[-9,50,10,9])}else if(e===10||e===11){const f=e===10,g=f?30:17,p=g+22;t.push(p,-22,g+41),v(...t,20,22,23),v(p,-8,g+20,20,30,25),v(g+16,-2,g,18,37,25),v(g+14,0,1,14,37,26);for(let r=0;r<4;r++){const y=29-r*19.5,x=[9.1,9.35,8.83,7.8][r];if(f)b([45,y*.84,7,x+4],[42,y,-20,x+2],[39,y,-36,x+1],[24,y-2,-49,x],[3,y-3,-50,x-.44],[-13+3*r,y-4,-49,x-1.2]);else{const c=[[32,y*.81,14,x+3]];for(let s=0;s<=7;s++){const o=s/7,u=o*(2.63-.033*r*r);c.push([(g+x+2-2.8*o)*Wo(u),y-3*o,-(g+x+2-2.8*o)*yn(u),x+1-2*o])}b(...c)}}b([p-7,-10,g+24,15],[g-3,8,g+16,14],[0,19,g+12,11],[-g+6,24,g+10,10],[-g-8,28,g-3,9.2])}else if(e===12){t.push(-7,-77,24),v(...t,23,22,23),v(-3,-61,6,34,20,24),v(1,-52,-13,37,16,22),b([11,-64,28,16],[18,-37,39,13],[20,-15,46,10],[17,6,47,9]);for(let f=0;f<4;f++){const g=29-f*19,p=9.4-f*.39;b([g*.81,-52,-16,p+2],[g,-44,-35,p+1],[g,-26,-53,p],[g,-11,-56,p-.4],[g,2+f%2*7,-50,p-1.1])}}else{t.push(47,102,-24),v(...t,21,22,21),v(33,75,-28,29,31,20),v(16,46,-30,34,24,17),b([25,71,-18,16],[0,59,-15,13],[-21,44,-12,11],[-34,29,-10,9.2]);for(let f=0;f<4;f++){const g=-12+19*f,p=9.4-f*.41;b([g,46,-31,p+3],[g-8,28,-37,p+1],[g-13,10,-31-3*f,p],[g-14,3+2*f,-16-6*f,p-.33],[g-10,6+2*f,-8-5*f,p-1])}}const l=[...a,...d.flat()],i=[0,1,2].map(f=>Math.min(...l.map(g=>g[f]-g[3+(f===0||g.length===4?0:f)]))-14),n=i.map((f,g)=>Math.ceil((Math.max(...l.map(p=>p[g]+p[3+(g===0||p.length===4?0:g)]))+14-f)/4)),h={wrist:bt(...t).multiplyScalar(.001),pads:a,digits:d,bounds:[4,i,...n]};return z1.set(e,h),h}const P1=new Map;function Gs(e,t,a){const d=(e==="kettle"&&t===34?"shaker":e)+a;if(P1.has(d))return P1.get(d);let v,b=bt(),l=cs(),i=bt(1,1,1);if(e==="cargo"||e==="paper"){const g=e==="cargo";v=8,b=g?bt(a?.318:.022,-.1475,-.049):bt(a?.044:-.142,-.059,0),a&&(i.x=-1),g||(i.x*=.83,i.y=.85,i.z=.82)}else if(e==="scan"&&!a)v=9,b.set(.014,-.0725,-.028);else if((e==="scan"||e==="radio")&&a)v=10,b.set(-.026,-.066,0);else if(e==="kettle"&&t===34)v=4,b.set(-.045,a?-.034:-.125,0),i.set(a?1.18:-1.059,1,a?1.18:1.059);else if(e==="kettle"&&a)v=11,b.set(0,-.077,0),l.setFromAxisAngle(Nc,-Math.PI/2);else if(e==="sing"&&a)v=11,b.set(-.006,-.057,.012),l.setFromUnitVectors(n1,bt(-.083,.148,.104).normalize()).multiply(cs().setFromAxisAngle(n1,.31));else if(e==="bass")v=a?13:12;else return null;const n=new Oe().compose(b,l,i),h=(v===4?_s:la(v).wrist).clone().applyMatrix4(n),f={type:v,matrix:n,wrist:h};return P1.set(d,f),f}function Vc(e){const t=la(e),a=An(e,t.bounds);for(const d of t.pads)a.stamp(...d,0);for(const d of t.digits)a.segment(d,0);return a.mesh()}function Dc({id:e,job:t,j:a,far:d,skin:v,ell:b,pos:l,idx:i,point:n,add:h}){const f=Gs(t,e,a);if(!f)return!1;const{type:g,matrix:p}=f,r=g===4?null:la(g);if(d){const k=(z,S,L,O,V,M)=>{const I=bt(z,S,L).multiplyScalar(.001).applyMatrix4(p);b(v,I.x,I.y,I.z,.001*O,.001*V,.001*M,2,6,3)};if(r){for(const S of r.pads)k(...S);const z=r.digits[1].at(-2);k(...z.slice(0,3),g<=9?36:23,g<=9?13:28,g<=9?27:19)}else k(55,-12,39,22,35,35),k(49,0,0,14,40,28),k(19,0,-39,27,35,14);return!0}const y=r?Vc(g):Ws(),{p:x,indices:c,shade:s}=y,o=l.length/3,u=new ft("#"+v),m=bt();for(let k=0;k<s.length;k++)m.fromArray(x,3*k).applyMatrix4(p),n(m.x,m.y,m.z,u,2,s[k]);const w=p.determinant()<0;for(let k=0;k<c.length;k+=3)i.push(o+c[k],o+c[k+(w?2:1)],o+c[k+(w?1:2)]);if(r)for(const k of r.digits){const[z,S,L,O]=k.at(-1),V=bt(z,S,L),M=V.clone().sub(bt(...k.at(-2))).normalize(),I=g<=9?S>0?n1.clone():n1.clone().negate():g===12?ls.clone().multiplyScalar(Math.sign(L)):g===13?ls.clone().negate():bt(z,0,L).normalize(),D=I.addScaledVector(M,-I.dot(M)).normalize(),W=bt().crossVectors(D,M),B=new Oe().makeBasis(W,D,M).setPosition(V.addScaledVector(D,O*.85).addScaledVector(M,-2).multiplyScalar(.001)),q=new jt(1,8,4).scale(.005,.00164,.0064).applyMatrix4(B).applyMatrix4(p);if(w){const F=q.index.array;for(let E=0;E<F.length;E+=3)[F[E],F[E+1]]=[F[E+1],F[E]]}h("c69278",q,2)}return!0}function Bc(e,t,a,d,v){const{job:b,lift:l,beat:i,c:n,move:h}=a,f=e.id,g=Gs(b,f,t);if(!g)return!1;const p=new Oe;if(b==="cargo")p.makeRotationY(.055*yn(n*1.9)).setPosition(-.17,1.153+.106*l+.012*i,-.322-.04*h);else if(b==="paper"){const r=e.mesh.scale.y;p.makeRotationY(.32*yn(n*1.34)).setPosition(.049+.031*yn(n),(.838+.087*l)/r,-.346-.043*h)}else if(b==="kettle"&&f===34){const r=yn(n*11)*l;p.makeRotationZ(.21+.39*l+.16*r).setPosition(.063-.072*l,1.241+.133*l+.044*r,-.406+.027*r)}else if(b==="kettle")p.makeRotationY(.37*Wo(n*2.1)).multiply(new Oe().makeRotationX(-.16+.22*i)),p.setPosition(.059+.089*Wo(n*2.1),1.195+.075*i,-.393+.045*yn(n*2.1));else if(b==="scan")t?p.makeRotationX(-.33-.76*l).setPosition(.171-.176*l,1.19+.104*l,-.309-.041*h):p.setPosition(-.118,1.104+.043*l,-.42);else if(b==="radio")p.makeRotationZ(.16*l).setPosition(bt(.182,1.158,-.351).lerp(d.clone().add(bt(.126,.048,-.246)),l));else if(b==="sing")p.setPosition(d.clone().add(bt(.066,.017,-.216-.093*l)));else if(b==="bass"){const r=t?.046+.012*Wo(n*3.1):-.374+.095*h;p.makeRotationZ(-.339).setPosition(r,.097-.352*r+(t?.008*yn(n*18):0),t?-.251:-.209),p.premultiply(e.rig[1])}return a.support??(a.support=[]),a.support[t]=p,v.copy(g.wrist).applyMatrix4(p),!0}function fa({pos:e,idx:t,point:a,panel:d},v,b){const l={r:1,g:1,b:1},i=2*Math.PI/b;function n(f,g,p=0){const r=Math.floor(f),y=Math.floor(g),x=f-r,c=g-y,s=v+3*(b*y+(r%b+b)%b),o=v+3*(b*y+((r+1)%b+b)%b),u=s+3*b,m=o+3*b,w=k=>e[s+k]*(1-Math.max(x,c))+e[m+k]*Math.min(x,c)+e[o+k]*Math.max(0,x-c)+e[u+k]*Math.max(0,c-x);return[w(0)+p*Math.sin(f*i),w(1),w(2)-p*Math.cos(f*i)]}function h(f,g,p,r,y=!1){const x=d(f,1),c=e.length/3;for(let s=0;s<p.length;s++)for(let o=0;o<g.length;o++){const[u,m]=r(g[o],p[s],o,s);if(a(...u,l,x,m),!o||!s)continue;const w=c+s*g.length+o,k=w-1,z=w-g.length,S=z-1;y?t.push(S,w,k,w,S,z):t.push(S,k,w,w,z,S)}}return{cut:h,pin:n}}function Cc(e,t,{coat:a,trim:d,fitted:v,neckline:b,far:l}){const{form:i,ribbon:n,ell:h}=e,f=(c,s,o)=>{b(c,s,o),c[1]-=Math.max(0,1-Math.abs(s)*3.8)*Math.max(o,0)*(v?.005:.012)};if(l){i(a,[[.459,.124,.083],[.483,.085,.076],[.488,.067,.06]],1,9,f,!1);return}i(a,[[.455,.121,.078,0,0,.48],[.461,.116,.08,0,0,.91],[.468,.102,.077],[.48,.088,.073],[.489,.08,.071,0,0,1.07],[.491,.077,.069],[.49,.063,.059,0,0,.66],[.483,.058,.057,0,0,.45]],1,32,f,!1);const{pin:g,cut:p}=fa(e,t,32);v&&i(d,[[.4855,.0833,.072],[.4876,.0821,.0718]],1,32,f,!1);const r=Array.from({length:24},(c,s)=>s+2);p(a,[-.4,-.36,-.29,0,.29,.36,.39],r,(c,s,o)=>{const u=[15e-5,.002,.0032,.0039,.0034,.0027,35e-5][o];return[g(c,s,u),[.35,.74,1.34,1.18,1.09,.86,.31][o]]});for(const c of[-1,1])p(d,[.271,.303],r,(s,o)=>[g(c*s,o,.00382),v?.52:.24],c<0);for(const c of[4.6,9.3,12.85,15.15,17.3,19.52,22.8]){const[s,o,u]=g(.015,c,.0052);h("d5b68e",s,o,u,.0052,.0052,.0026,5,8,4),h("634635",s,o,u-.0025,.0013,64e-5,45e-5,4,5,3)}if(v){for(const c of[17.3,19.52,22.8])for(const s of[-1,1]){const o=(u,m)=>g(s*u,c+m,.00485-.004*Math.max(0,(u-.36)/.43));n(d,[o(.15,.02),o(.36,.074),o(.62,.072),o(.79,.023),o(.74,-.043),o(.58,-.057),o(.18,-.041)],[85e-5,.00115,.00108,.00125,.00107,.00114,81e-5],1)}return}const y=[[.32,22.96],[.72,22.26],[1.24,21.45],[1.76,20.61],[2.29,21.46],[2.98,22.6],[3.81,23.73],[4.9,24.54],[5.91,25.04],[6.95,25.35]];for(const c of[-1,1]){let s=function([o,u],m,w,k){const z=o+(.52+.722*w-o)*m,S=u+(26.71-.053*w-u)*m,L=g(c*z,S,k+.004*Math.sin(m*Math.PI));return L[1]+=.003*m+.004*m*m,L};p(a,y,[0,.016,.06,.21,.38,.56,.73,.86,1],(o,u,m,w)=>[s(o,u,m,w===0?1e-4:w===1?.0045:.0059),w===0?.26:w===1?.42:1.32+.21*Math.cos(u*Math.PI)],c<0),p(d,y,[.065,.095],(o,u,m)=>[s(o,u,m,.00655),.41],c<0)}const x=[1.12,1.21,1.55,2,2.5,3,3.53,3.95,4.124,4.2];p(a,x,[14.62,14.76,15,16,17,17.72,18,18.14,18.23],(c,s,o,u)=>{const m=Math.abs((c-2.66)/1.54),w=o===0||o===x.length-1,k=s+(u<2?.58*m*m:0),z=w||u===0?45e-5:.0038+.0029*(1-m*m)+(u>5?.002:0);return[g(c,k,z),w||!u?.35:u===1?1.32:u===5?.6:u>5?1.45:1.15]}),p(d,x.slice(1,-1),[18,18.115],(c,s)=>{const o=(c-2.66)/1.54;return[g(c,s,.00652+.0029*(1-o*o)),.5]})}function Uc(e,{trouser:t,trim:a,side:d,far:v}){const{form:b,pos:l}=e;function i(c,s,o){const u=Math.max(0,o),m=Math.max(0,-d*s),w=Math.min(1,(.024-c[1])*13);w>0&&(c[0]+=w*s*(.019*u*u-.008*m*(1-u)),c[0]-=d*.005*w*u*u,c[1]+=w*.009*u**6)}const n=[[-.09,.061,.137,-.066,0,.48],[-.085,.064,.14,-.067,0,.71],[-.08,.065,.141,-.067,0,.87],[-.069,.065,.141,-.067],[-.065,.064,.14,-.067,0,.87]],h=[[-.066,.063,.139,-.066,0,.58],[-.056,.064,.138,-.066],[-.043,.063,.137,-.065,0,1.2],[-.034,.063,.132,-.062,0,1.35],[-.028,.061,.127,-.059,0,1.41],[-.024,.059,.121,-.055,0,.88],[-.02,.059,.116,-.05,0,1.24],[-.013,.058,.109,-.043,0,1.19],[-.002,.055,.102,-.034,0,1.18],[.012,.053,.094,-.026,0,1.26],[.021,.052,.087,-.019],[.029,.053,.081,-.013],[.034,.054,.078,-.01,0,.69],[.031,.051,.071,-.008,0,.5],[.043,.05,.062,-.003,0,.77],[.066,.052,.06]];if(v){b("b4a589",[n[0],n[2],n[4]],4,9,i),b(t,[h[0],h[2],h[5],h[8],h[12],h[15]],1,9,i);return}b("b4a589",n,4,20,i),b("493f37",[[-.083,.06495,.141,-.067],[-.081,.06528,.14145,-.067]],4,20,i,!1);const f=l.length;b(t,h,1,20,i);const{pin:g,cut:p}=fa(e,f,20),r=[-4,-3,-2,-1,0,1,2,3,4];function y(c,s,o=0){const u=Math.abs(c)*.25,m=g(c,s-2.4*u*u,58e-5+o*u);return m[1]+=.00105-66e-5*u+o*(1-u),m}p(t,r,[6.37,6.52,6.69,6.87],(c,s,o,u)=>[y(c,s),[.35,1.8,1.55,.66][u]]),p(a,r,[6.525,6.708],(c,s)=>[y(c,s,7e-4),.37]);for(const c of[-1,1]){const s=[1.69,1.78,1.98,2.19,2.32,2.39],o=[7,8,9,10,11,12],u=(m,w,k)=>g(c*(m+(12-w)*.24),w,k);p(t,s,o,(m,w,k)=>{const z=u(m,w,.00165);return z[1]+=75e-5,[z,[.55,1.7,.57,.78,1.5,.5][k]]},c<0),p(a,[1.758,1.815],o,(m,w)=>[u(m,w,.00243),.26],c<0)}const x=Array.from({length:21},(c,s)=>s-10);p(t,x,[10.94,11.38,11.76],(c,s,o,u)=>[g(c,s,.001),[.66,1.52,1.13][u]]),p(a,x,[11.47,11.71],(c,s)=>[g(c,s,.00155),.35]),p(a,[9.68,10,10.32],[3,5,7,9,11],(c,s)=>[g(c,s,.0013),.43])}function Ec(e,t,{coat:a,trim:d,trouser:v,pack:b,far:l}){const{ell:i,box:n}=e,h=l?9:32,{cut:f,pin:g}=fa(e,t,h),p=(x,c,s)=>g(x*h/32,c,s),r=l?[7,12,16,20,23,25]:Array.from({length:24},(x,c)=>c+3);if(f(a,l?[-.26,.26]:[-.38,-.27,-.19,-.06,.07,.16,.26,.38],r,(x,c,s)=>{const o=l?.003:[.001,.004,.005,.005,.005,.006,.004,.001][s];return[p(x,c,o),l?.42:[.49,.63,.18,1.24,.5,.15,.85,.37][s]]}),!l){const[x,c,s]=p(0,19,.009);n("a08763",x,c,s,.011,.015,.009,5),n("342c26",x,c-.015,s-.004,.009,.028,.004,4,-.24);for(let o=0;o<17;o++){const u=p(.013,5+o*.8,.0057);n("766f66",...u,.004,.0017,.0018,5)}}for(const x of[-1,1]){const c=b?2.3:3.74,s=l?[0,.5,1]:[0,.024,.069,.24,.5,.75,.934,.977,1],o=(w,k,z)=>p(x*(.72+w*(c-.72)),k+.14*w,z);if(f(a,s,l?[14,17,18]:[13.78,13.91,14,15,16,17,17.81,17.94,18.02],(w,k)=>{const z=Math.min(1,w*19,(1-w)*19,(k-13.78)*6),S=.6+.4*Math.sin(w*Math.PI);return[o(w,k,.001+z*.012*S),.39+z*(.44+.11*S)]},x<0),!l)if(f(a,s,[17.14,17.18,17.33,17.91,18.49,18.81],(w,k,z)=>{const S=[.009,.018,.019,.016,.007,.001][z];return[o(w,k-.16*Math.sin(w*Math.PI),S),[.19,.47,1.37,1.01,.9,.62][z]]},x<0),i("74695c",...o(.5,17.39,.0193),.0046,.0045,.0024,5,8,4),x<0)f(d,s,[18.25,18.44],(w,k)=>[o(w,k,.0125),.74],!0);else for(let w=0;w<3;w++)f(d,[.1+w*.128,.177+w*.128],[18.17,18.51],(k,z)=>[o(k+.18*(z-18.17),z,.014),.86]);if(!b)continue;const u=l?[5,12,16,20,22,24]:Array.from({length:22},(w,k)=>k+3),m=w=>3.22+.031*(w-18)**2/2-.061*Math.max(0,15-w)+.39*Math.max(0,w-22);if(f(v,l?[-.67,.67]:[-.71,-.66,-.58,-.52,-.45,0,.45,.52,.58,.66,.71],u,(w,k,z)=>{const S=Math.abs(w);return[p((m(k)+w)*x,k,.014-.008*S),l?.4:[.11,.72,.23,.96,.38,.42,.38,.96,.23,.72,.11][z]]},x<0),!l){f(d,[-.42,.42],[20.48,20.68],(w,k)=>[p((m(k)+w)*x,k,.0155),.9],x<0);for(const[w,k]of[[11.3,.19],[12.04,.14],[12.89,.17]])f(d,[-.69,-.32,.32,.69],[w,w+k],(z,S)=>[p((m(S)+z)*x,S,.0157),.55],x<0)}}}const G0=(...e)=>new pe(...e),{sin:Go,cos:H1}=Math,Oc=G0(.011,-.008,.072),_1=G0(0,-.268,0),W1=.75,Xs=[27.6,8.6,-10.3,-27.6];function Hc(){const e=An(2),t=(...d)=>e.stamp(...d,0),a=d=>e.segment(d,0);t(11,-8,72,21,26,20),t(12,-7,56,22,30,24),t(17,-4,39,21,35,22),t(24,-3,19,15.9,38,24),t(26,-1,6,12.6,34,16),t(-4,13,38,16,24,19),a([[2,4,52,15],[-11,21,33,12.7],[-21,33,22,11.5],[-24,40,6,10.6],[-20,43,-10,9.9],[-12,43,-19,9.1]]);for(const[d,v]of Xs.entries()){const b=[9.4,9.7,9.1,8.25][d],l=(1.5-d)*.78,i=d===3?2:0;a([[27,v*.82,21,b+2.8],[27,v,1,b+1.42],[22,v+l,-10,b+.97],[13,v+l,-19,b+.32],[1,v,-22,b],[-11,v-1,-19,b-.35],[-19,v-2,-11,b-.72],[-21+i*.24,v-3,1-i*3,b-1]])}return e.mesh()}function _c({far:e,skin:t,form:a,add:d,ell:v,pos:b,idx:l,point:i}){if(e)v(t,.012,-.007,.052,.024,.031,.041,2),v(t,.011,.001,.008,.031,.044,.039,2),v(t,-.012,.029,.004,.016,.019,.034,2);else{const{p:f,indices:g,shade:p}=Hc(),r=b.length/3,y=new ft("#"+t);for(let c=0;c<p.length;c++){const s=3*c,o=f[s],u=f[s+1],m=f[s+2],w=Math.min(1,.63+Math.max(0,Math.hypot(o,m)-.012)*28),k=Math.min(1,Math.max(0,(.024-m)*54)),z=u-.112*m,S=Math.min(Math.abs(z-.0181),Math.abs(z+85e-5),Math.abs(z+.019)),L=1-.49*k*Math.exp(-((S/.00214)**2));i(o,u,m,y,2,p[c]*w*L)}for(const c of g)l.push(r+c);const x=(c,s,o,u,m,w=1)=>{const k=new jt(1,10,6).scale(.00142,m,.0067*w).rotateY(u).translate(c,s,o);d("cb927c",k,2)};for(const[c,s]of Xs.entries())x(c===3?-.0266:-.0281,(s-3)*.001,c===3?-.007:-.002,c===3?-.29:-.085,c===3?.0041:.0049);x(-.0192,.043,-.0231,-.83,.0058,1.11)}const n=(f,g,p,r=14)=>a(f,p.map(([y,x,c=0,s=1])=>[y*.001,x*.001,x*.001,c*.001,0,s]),g,r,null,!1);n("6d3721",1,[[-68,10,0,.72],[-65,14],[-62,15],[-56,15],[-52,14],[-42,12.5,0,.79],[48,12.5,0,.63],[55,14],[66,15],[71,13.5],[74,8],[75,0]],18),n("c89c55",5,[[-72,7],[-69,12],[-66,14],[-64,14],[-63,13]]),n("473a2d",4,[[-61,15.4],[-59,15.4]]),n("b4834a",5,[[59,14.7],[61,14.9]]),n("81949d",5,[[-244,6,29,.69],[-240,9,27,.79],[-234,8,19],[-226,7,9],[-216,6.3,2],[-201,5.7],[-136,5.7],[-77,7.7,0,.77],[-72,8.3,0,.62],[-68,9.1,0,.44]],12);const h=(f,g,p)=>{const r=new Q1(g.map(([y,x])=>new Hn(.001*y,.001*x)),e?10:22);d(f,r.rotateX(-W1).translate(..._1),p)};if(h("b8bebb",[[0,-37],[13,-36],[26,-30],[35,-21],[41,-11],[42,-2],[43,0],[42,2],[40,1],[38,-9],[33,-19],[21,-29],[0,-34]],5),h("9b4922",[[40,-5.6],[35,-5],[13,-4.7],[0,-4.7]],4),!e)for(let f=0;f<5;f++){const g=f*2.4,p=new jt(1,7,4).scale(.0042,.0019,.0071).rotateY(g+.64).translate(.02*Go(g),-.0046,.02*H1(g));d(["608835","ca6128","99af47","8a2420","dfbe79"][f],p.rotateX(-W1).translate(..._1),4)}}const Wc=G0(0,1,0),Gc=G0(0,-1,0),S1=G0(),A1=G0(),j1=G0(),fs=G0(),so=G0(),T1=new Kt,ps=new Kt,Xc=new Zt;function $c({mesh:e,rig:t,shape:a,attention:d},v,b){const l=b*1.917+.18*Go(2.42*b),i=(.5+.5*H1(l/3))**9,n=(1-i)**6,h=(.24+.76*n)*(1-.57*d),f=h*H1(l),g=h*Go(l);S1.set(Eo[0]+.031*n-.035*g,Eo[1]-.022-.004*Go(2*l)+.066*i,Eo[2]-.029*n+.044*f),S1.sub(e.position).applyAxisAngle(Wc,-e.rotation.y).divide(e.scale);const p=t[14];p.makeRotationFromEuler(Xc.set(W1+.041*g,.713-.086*f-.048*i,0,"YXZ")),so.copy(_1).applyMatrix4(p),p.setPosition(S1.sub(so)),A1.copy(Oc).applyMatrix4(p);const r=Ft(v,A1,so.set(.74,-1,.81),a.upper,a.fore);j1.subVectors(r,v).normalize(),fs.subVectors(A1,r).normalize(),T1.setFromUnitVectors(Gc,j1),t[12].makeRotationFromQuaternion(T1).scale(so.set(1,a.upper/Tt.upper,1)).setPosition(v),ps.setFromUnitVectors(j1,fs).multiply(T1),t[13].makeRotationFromQuaternion(ps).scale(so.set(1,a.fore/Tt.fore,1)).setPosition(r)}const yo=new pe(0,1,0),$s=e=>Math.min(1,Math.max(0,e)),En=e=>(e=$s(e),e*e*(3-2*e)),wn=e=>new pe().setFromMatrixPosition(e),pa=e=>e===9?-1:1,Z0=.033,Yc=.39,G1=(e,t,a)=>ia(e.d,t,En(e.start+(2*e.target-1)*a/e.d.seconds));function Zc(e,t,a){const{d,x:v}=t,b=Math.sign(v-d.x);return new pe(d.x+b*(Mn.depth+Mn.radius),d.y+Mn.height+.084,d.z+a).sub(e.position).applyAxisAngle(yo,-e.rotation.y).divide(e.scale)}function X1(e,t,a,d,v,b){const l=pa(a),i=Zc(e,t,d),n=new pe(Math.sign(t.x-t.d.x),0,0).applyAxisAngle(yo,-e.rotation.y),h=b.clone().sub(i);h.y*=.35,h.normalize().lerp(n,.32).normalize();const f=yo.clone().cross(h).normalize(),g=new Oe().makeBasis(f,h,f.clone().cross(h)),p=new Kt().setFromRotationMatrix(g),r=new pe(-l*(.01824+.024*v),-.15+.036*v,-.01632).applyQuaternion(p),y=new pe(.02016*l,.02063,.00288).normalize().applyQuaternion(p),x=n.clone().addScaledVector(y,-n.dot(y));return r.addScaledVector(x,-.0094/Math.max(.26,x.length())),{wrist:i.sub(r),rotation:p}}function Kc(e,t,a){const{d}=t,{mesh:v,rig:b,shape:l}=e,i=new pe(Math.sign(t.x-d.x),0,0).applyAxisAngle(yo,-v.rotation.y);if(i.z<.16)return null;let n=1/0,h=null;for(const f of d.court?[-1,1]:[1])for(let g=0;g<=22;g++){const p=.26+g*.018,r=G1(t,f,p);if(!(Math.abs(r)>d.w*.5-.085))for(const y of[9,12]){const x=wn(b[y]),{wrist:c}=X1(v,t,y,r,.35,x),s=c.sub(x),o=s.length();if(s.z>.01||o>l.upper+l.fore+.14||o<.18)continue;const u=Math.abs(s.x)*.72+Math.abs(o-.464)+.48*Math.abs(p-.374)+Math.max(0,-pa(y)*s.x-.154)+(!a&&t.target?4.8*(1-i.z)*(p-.26)+Math.max(0,.486+s.z)*2:0);u>=n||[-Z0,Z0].some(m=>{const w=G1(t,f,p+m);if(Math.abs(w)>d.w*.5-.067)return!0;const{wrist:k}=X1(v,t,y,w,.35,x);return k.distanceTo(x)>l.upper+l.fore+.125})||(n=u,h={index:y,leaf:f,t:p,third:a})}}return h}function Qc(e,t,a,d){const v=t.doors.reach,{mesh:b,rig:l,shape:i,mat:n}=e;if(v.plan===void 0&&(v.plan=v.cancel==null?Kc(e,v,a):null),!v.plan||a!==v.plan.third)return;const{index:h,leaf:f,t:g}=v.plan,p=pa(h),r=v.age,y=r-g,x=En(r/(g-Z0)),c=En((y-Z0)/Yc),s=v.cancel==null?1:1-En((r-v.cancel)/.18),o=x*(1-c)*s;if(!o)return;const u=Math.min(.065,Math.abs(y)),m=u-Math.max(0,u-Z0)**2/(2*(.065-Z0)),w=Math.abs(y)<Z0?ia(v.d,f):G1(v,f,g+Math.sign(y)*m),k=X1(b,v,h,w,.35,wn(l[h])),z=wn(l[1]),S=k.wrist.clone().sub(wn(l[h])),L=i.upper+i.fore-8e-4,O=$s((S.length()-L+.03)/.16)*.408;S.y=0;const V=yo.clone().cross(S.normalize()),M=new Oe().makeRotationAxis(V,o*O);M.setPosition(z.clone().sub(z.clone().applyMatrix4(M)));for(const C of[1,2,9,10,11,12,13,14])l[C].premultiply(M);const I=wn(l[h]),D=wn(l[h+2]),W=wn(l[h+1]),B=D.lerp(k.wrist,o);B.sub(I).clampLength(Math.abs(i.upper-i.fore)+.002,L).add(I);const q=W.sub(I).normalize().lerp(new pe(p*.83,-1,.34),o),F=Ft(I,B,q,i.upper,i.fore);d(l[h],I,F,Tt.upper),d(l[h+1],F,B,Tt.fore);const E=l[h+2],G=new Kt().setFromRotationMatrix(E).slerp(k.rotation,o);E.makeRotationFromQuaternion(G).setPosition(B);const Q=n.uniforms.affect.value,P=.06+.29*En((y+.126)/.093)*(1-En((y-Z0)/.102));Q.w+=(P-Q.w)*o}function Jc(){const e=An(3);e.stamp(0,-3,1,22.5,20,26,0),e.stamp(-1,-21,0,21,29,32,0),e.stamp(-1,-37,1,18.1,29,36,0),e.stamp(-12,-35,-17,13,26,18,.12),e.stamp(-7,-44,23,11,27,14,0),e.stamp(-1,-56,1,14.9,20,36,0),e.segment([[-8,-15,-17,13],[-16,-32,-28,13],[-22,-49,-36,12],[-26,-63,-43,10.7],[-29,-74,-41,9.8],[-29,-86,-36,9],[-28,-91,-35,6.4]],1);for(let t=0;t<4;t++){const a=t-1.5,d=18.7*a,v=[9.45,9.58,9.08,8.05][t],b=[-79,-82,-78,-71][t],l=[74,80,74,61][t],i=[.77,1,1.12,1.33][t],n=[.6,1,0,-3][t];e.segment([[n,-43,d*.76,v+5.8],[n,-62,d*.96,v+3.5],[n,b,d,v+.8],[n-2*i,b-l*.28,d+a*.8,v-.23],[n-5*i,b-l*.485,d+a,v+.18],[n-12*i,b-l*.696,d+1.3*a,v-1.13],[n-15*i,b-l*.779,d+1.3*a,v-1.19],[n-23*i,b-l*.927,d+a,v-1.3],[n-26*i,b-l*.96,d+a,v-2.39]],0),e.segment([[n+14,-23,d*.45,4.7],[n+13,-55,d*.92,3.56],[n+9,b+3,d,3]],0)}return e.mesh()}function el(e,t,a,d){const v=e?1:-1;a(t,Jc(),v);for(let b=0;b<4;b++){const l=(b-1.5)*.0197,i=[-.1435,-.151,-.141,-.121][b],n=[-.0084,-.0138,-.0172,-.0256][b]*v;d("c68770",n,i,l,.0047,.006,.0054,28,8,6)}}const tl=`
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
`;let I1;function nl(){if(I1)return I1;const e=256;let t=147533;function a(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}const d=new Uint8Array(e*e*4),v=[4,8,16,32,64,128].map(i=>{const n=Float32Array.from({length:i*i},()=>a()-.5);return(h,f)=>{const g=h*i/e,p=f*i/e,r=g|0,y=p|0,x=(r+1)%i,c=(y+1)%i,s=(g-r)**2*(3-2*(g-r)),o=(p-y)**2*(3-2*(p-y));return(n[y*i+r]*(1-s)+n[y*i+x]*s)*(1-o)+(n[c*i+r]*(1-s)+n[c*i+x]*s)*o}}),b=i=>Math.min(255,Math.max(0,Math.round(128+i*255)));for(let i=0;i<e;i++)for(let n=0;n<e;n++){const h=4*(n+i*e),f=v[0](n,i),g=v[1](n,i),p=v[2](n,i),r=v[3](n,i),y=v[4](n,i),x=v[5](n,i),c=a()-.5,s=n+.71*p+.24*y,o=i+.53*g+.31*r,u=Math.floor(s/4)+Math.floor(o/4)&1,m=Math.sin(s*1.5707963),w=Math.sin(o*1.5707963);d[h]=b((u?m:w)*.27+.085*(m+w)+.16*c+.12*r),d[h+1]=b(.51*c+.47*x+.23*y-(x>.34?.22:0)),d[h+2]=b(.39*x+.4*y+.48*r+.18*c),d[h+3]=b(.66*f+.46*g+.28*p+.13*r)}const l=new zo(d,e,e);return l.name="Indigo · twill, pores, pigment and dye",l.wrapS=l.wrapT=aa,l.minFilter=sa,l.magFilter=Mo,l.generateMipmaps=!0,l.needsUpdate=!0,I1=l,l}const ol=["b98370","ac775f","be8875","bd8c76","b7836c","b88972","b8846e","b6826c","b2816d"];function al(e){return ol[e]||"b6816a"}const sl=`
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
`,{abs:b0,sin:io,cos:ro,max:N0,min:V0,sqrt:co}=Math,Ro=18,L1=4,il=[0,1].map(e=>Vs.map((t,a)=>Pn(a,0,e)).filter((t,a)=>a&&a!==17&&a!==18));function rl(e,t){return e.rank-t.rank}const cl=[[1,0,1],[-1,0,1],[.8,.6,1],[-.8,.6,1],[.8,-.6,1],[-.8,-.6,1],[.8,.6,.82],[-.8,.6,.82],[.8,-.6,.82],[-.8,-.6,.82]];function ll(){const e=cr.map(o=>({route:o,pose:{},drawn:!1,ox:0,oz:0,last:-1,d:0,rank:0,prevX:0,prevZ:0,fresh:!0})),t=new Map(e.map(o=>[o.route,o])),a={v:{},footBlocked:(o,u)=>a.player.footBlocked(o,u)},d=[],v=[],b=[],l=[],i=[];let n=-1,h=1/0,f=1/0,g=-1,p=0;function r(o,u,m){h=o,f=u,g=m,d.length=i.length=0;for(const w of e){const k=w.route;k.shift!=="both"&&k.shift==="night"!==m||(o-k.x)**2+(u-k.z)**2<=(Ro+L1+k.radius)**2&&d.push(w)}for(const w of il[+m])(o-w.x)**2+(u-w.z)**2<=(L1+7)**2&&i.push(w)}function y(o,u,m,w){var k;return m>42.16&&b0(w)<23.75&&b0(u.y-Ua(m,w))>.45?!0:(k=o.footBlocked)==null?void 0:k.call(o,m,w)}function x(o,u,m,w,k){let z=.2304;for(let S=0;S<l.length;S++){const L=l[S];if(o===L||b0(o.y-L.y)>.65)continue;const O=u-L.x,V=m-L.z;if(O*O+V*V>9)continue;const M=w+L.speed*io(L.yaw),I=k+L.speed*ro(L.yaw),D=V0(.4,N0(0,-(O*M+V*I)/N0(.001,M*M+I*I))),W=(O+D*M)**2+(V+D*I)**2;W<z&&(z=W)}return z}function c(o,u,m,w){var U,R;const k=o.pose,{x:z,z:S}=k,L=z-u.p.x,O=S-u.p.z,V=-k.speed*io(k.yaw),M=-k.speed*ro(k.yaw),I=V-(((U=u.v)==null?void 0:U.x)||0),D=M-(((R=u.v)==null?void 0:R.z)||0),W=I*I+D*D,B=u.bike&&!u.bike.sky&&Number.isFinite(u.bike.yaw),q=B?io(u.bike.yaw):0,F=B?ro(u.bike.yaw):0,E=W>.001?V0(B?.56:.38,N0(0,-(L*I+O*D)/W)):0,G=L+E*I,Q=O+E*D,P=V0(.59,N0(-.59,G*q+Q*F)),C=G-q*P,Y=Q-F*P,_=C*C+Y*Y,X=u.bike?.89:.615;let K=0,j=0;if(_<X*X){let $=C,ae=Y;B?($=F,ae=-q):W>.04?($=D,ae=-I):_<.01&&($=ro(k.yaw),ae=-io(k.yaw));const te=co($*$+ae*ae);$/=te,ae/=te;const ee=$*o.ox+ae*o.oz,Z=C*$+Y*ae;(b0(ee)>.08?ee<0:b0(Z)>.04?Z<0:o.route.seed%2)&&($=-$,ae=-ae);let se=1/0;for(const[ie,re,oe]of cl){const he=ie*$-ae*re,ve=ie*ae+$*re,ye=C*he+Y*ve,je=V0(.94,co(ye*ye+X*X-_)-ye)*oe,be=he*je,Ie=ve*je;if(y(u,k,z+be,S+Ie))continue;const Xe=x(k,z+be,S+Ie,V,M),He=V0(.59,N0(-.59,(G+be)*q+(Q+Ie)*F)),De=30*(B?N0(0,.7**2-(G+be-q*He)**2-(Q+Ie-F*He)**2):0)+40*(.48*.48-Xe)+.13*je+(be-o.ox)**2+(Ie-o.oz)**2+(re?.5:0)+(oe<1?.26:0)+(E>0&&y(u,k,z+be+V*E,S+Ie+M*E)?2:0);if(De<se&&(se=De,K=be,j=Ie),De<.5)break}}else if(!o.ox&&!o.oz)return;const N=K-o.ox,H=j-o.oz,J=co(N*N+H*H),ne=w?1:V0(1-Math.exp(-m*(_<X*X?15:7)),m*2.45/N0(.001,J));let T=o.ox+N*ne,A=o.oz+H*ne;T*T+A*A<4e-6&&(T=A=0);for(let $=0;$<3;$++){let ae=!1;for(let te=-1;te<l.length;te++){const ee=te<0?u.p:l[te];if(k===ee||b0(k.y-ee.y)>.65)continue;const Z=z+T-ee.x,se=S+A-ee.z,ie=te<0&&B?V0(.59,N0(-.59,Z*q+se*F)):0,re=Z-ie*q,oe=se-ie*F,he=re*re+oe*oe,ve=te<0?u.bike?.56:.485:.45;if(he>=ve*ve||he<1e-6)continue;const ye=co(he);let je=ve/ye-1;if(te<0&&B&&y(u,k,z+T+re*je,S+A+oe*je)){let be=0,Ie=je;for(let Xe=0;Xe<4;Xe++){const He=(be+Ie)*.5;y(u,k,z+T+re*He,S+A+oe*He)?Ie=He:be=He}je=be}T+=re*je,A+=oe*je,ae=!0}if(!ae)break}if(!w){const $=z+T-o.prevX,ae=S+A-o.prevZ,te=co($*$+ae*ae);te>m*4.7&&(T=o.prevX-z+$*m*4.7/te,A=o.prevZ-S+ae*m*4.7/te)}y(u,k,z+T,S+A)&&(!w&&!y(u,k,o.prevX,S+A)?T=o.prevX-z:!w&&!y(u,k,z+T,o.prevZ)?A=o.prevZ-S:T=A=0),o.ox=T,o.oz=A,k.x=z+T,k.z=S+A,k.x>42.16&&b0(k.z)<23.75&&(k.y=Ua(k.x,k.z))}function s(o,u,m){var D;p++,b.length=v.length=l.length=0;const w=N0(0,V0(.1,u-n)),k=u<n||u-n>.3;n=u;const z=o==null?void 0:o.company;if(z==null||z.nearby.clear(),!(o!=null&&o.p)||o.atHome||o.p.y>10)return b;const{x:S,y:L,z:O}=o.p,V=m>.5,M=o.bike?32:16,I=t.get((D=z==null?void 0:z.active)==null?void 0:D.route);if(I&&z.actor){const W=Object.assign(I.pose,z.actor);I.d=(S-W.x)**2+(O-W.z)**2,I.rank=-1,I.talking=z.conversation===z.active,I.talking&&(W.speed=0,W.focus=1,W.yaw=Math.atan2(W.x-S,W.z-O)),b.push(I),l.push(W),z.nearby.set(z.active,W)}(g!==V||(h-S)**2+(f-O)**2>L1**2)&&r(S,O,V);for(let W=0;W<d.length;W++){const B=d[W],q=B.route;if(B===I||(S-q.x)**2+(O-q.z)**2>(Ro+q.radius)**2||!q.ramp&&b0(L-q.y)>5.5)continue;B.prevX=B.pose.x,B.prevZ=B.pose.z;const F=z==null?void 0:z.identify(q);B.talking=!!F&&z.conversation===F;const E=B.talking&&B.last===p-1?B.pose:lr(q,u,m,B.pose),G=(S-E.x)**2+(O-E.z)**2+2*(L-E.y)**2;G>=Ro*Ro||(B.d=G,B.rank=F&&G<9?0:B.drawn?G-V0(.24*G,9):G,b.push(B),!(G>49||b0(L-E.y)>1.4||E.y===4.8)&&(B.fresh=B.last!==p-1||k,B.fresh&&(B.ox=B.oz=0),B.last=p,l.push(E),F&&z.nearby.set(F,E),B.talking?(E.speed=0,E.focus=1,E.activity="chat",E.chat=!0,E.yaw=Math.atan2(E.x-S,E.z-O)):(G<M||B.ox||B.oz)&&v.push(B)))}if(v.length){for(const W of i)l.push(W);if(S>9&&S<25&&b0(O)<19&&l.push(Pn(17,u,m),Pn(18,u,m)),I&&z.actor){const W=z.actor;a.player=o,a.p=W,a.v.x=-W.speed*io(W.yaw),a.v.z=-W.speed*ro(W.yaw),l.push(o.p);for(const B of v){const q=(B.pose.x-W.x)**2+(B.pose.z-W.z)**2;c(B,q<B.d?a:o,w,B.fresh)}}else for(const W of v)c(W,o,w,W.fresh)}return b.sort(rl),b}return{crowd:e,sample:s}}const fl=[3168621,12887159,7418929,9615276,11763763,2902341,4540006,12019015,13287593,3757652,8668242,5864087,8550485,4208708,13603194,6912361,2180962,12303267,14469024,3695717,5844803,10183243,6055793,2633277],pl=[2573912,5532774,11363128,4810106,9062461,3561307,6776655,12683062],ul=[2241603,4473414,2894127,6376509,4409405,2304053,4479597,4732483,7825489],dl=[14531716,3948866,9020057,11902853,2112850,7683644,12370346];function hl(e,t,a,d){let v=(e+1)*48271;const b=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296,l=x=>x[Math.floor(x.length*b())],i=a||t==="cargo"||t==="scan"||t==="probe"||t==="radio",n=l(i?pl:fl),h=l(ul),f=l(dl),g=b(),p=i?a||g<.45?4:g<.7?3:0:g<.47?0:g<.62?1:g<.74?2:g<.88?3:g<.96?-14:17,r=b()-.5,y=!a&&t!=="cargo"&&b()<.085;return{dye:n,denim:h,edge:f,pattern:p,chest:1+r*.115+.062*(b()-.5),waist:1+r*.166+.115*(b()-.5),limbs:.974+r*.146+.064*(b()-.5),faceWidth:.94+.12*b(),faceHeight:.965+.07*b(),portrait:y?+d:(d?6:3)+Math.floor(b()*3),elder:y,tan:.71+.42*b(),warmth:b()-.5,pace:.87+.26*b(),ease:b()-.5}}function ml(e,t,a){if(e.length<=18)return 18;const d=a?23:34;let v=0,b=0;for(const l of e)if(!(l.d>=49||Math.abs(l.pose.y-t)>1.4)&&(v+=Math.min(1,(49-l.d)/24),l.d<16&&(b+=Math.min(1,(16-l.d)/7)),v>=8&&b>=2))return d;return v=Math.min(8,v)*Math.min(1,b*.5),18+Math.floor((d-18)*Math.max(0,v-4)*.25)}const Dn=[[0,18,64,-25],[6,34,75,1],[15,45,79,18],[26,53,78,35],[42,60,79,57],[58,65,79,78],[80,72,80,94],[98,74,80,102],[112,75,80,104],[130,76,84,103],[151,77,84,98],[175,73,79,86],[197,57,64,69],[211,32,35,42],[217,3,1,8]],{sin:ze,cos:st,exp:Ys,abs:o1,max:O0,min:On,PI:Q0}=Math,fe=(e,t)=>Ys(-e*e/(t*t));function Zs(e,t,a=1,d=1){const v=e/a,b=(7.3*fe(t-90,27)+2.55*fe(t-85,20))*fe(v,11.8+2.2*fe(t-111,15)),l=(t-74)/(t<74?10.1:13.6),i=11.95*Ys(-l*l*(.91+.18*l*l))*fe(v,10.3)*(1+.0032*v*v),n=4.75*fe(v,4.25)*fe(t-65.2,5.3),h=7.95*fe(v-12.3,6.1)*fe(t-70.5,6.8);return 2.8*fe(v-9.4,3.7)*fe(t-66.3,2.45)+1.29*fe(v-17.5,3.05)*fe(t-66,4.6)-h-d*(b+i+n)}function Ks(e,t){return{19:0,21:1,27:1,31:0,33:2,23:5,105:0,1:7,2:3,4:4,5:6,18:3,24:5,37:4,55:8}[e]??(t?3+(e*7+(e>>2))%3:6+(e*5+(e>>2))%3)}function vl(e,t,a,d){const v=(t?.994:1.054)+.024*ze(e*3.16+.5),b=(t?-1:3)+2.4*st(e*1.45),l=1+.02*st(3.5*e),i=e===33?4:1.5*ze(e*.81),n=(t?.963:1.024)+.052*st(e),h=(t?.98:1.052)+.064*ze(e),f=[],{line:g}=Qs(e,t,a),p=new Map;function r(y,x,c){if(y<.028)return 1;let s=p.get(x);(s===void 0||s.back!==c<0)&&(s={height:g(Math.atan2(x,c),c),back:c<0},p.set(x,s));const o=On(1,O0(0,(y*1e3-s.height+11+O0(0,-c)*9)/(c>.56?13:26)));return 1-.963*o*o*(3-2*o)}for(let y=0;y<Dn.length-1;y++){const x=Dn[y],c=Dn[y+1],s=Dn[O0(0,y-1)],o=Dn[On(y+2,Dn.length-1)],u=c[0]-x[0],m=d?1:Math.ceil(u/(x[0]<132?1.84:4.5));for(let w=0;w<m;w++){const k=w/m,z=x[0]+u*k,[S,L,O]=[1,2,3].map(V=>x[V]*(1+2*k)*(1-k)**2+c[V]*(3-2*k)*k*k+u*k*(1-k)*((1-k)*(c[V]-s[V])/(c[0]-s[0])-k*(o[V]-x[V])/(o[0]-x[0])));f.push([z/1e3,(v*S+b*fe(z-34,22)+i*fe(z-56,30))*.001,L*l*.001,O*.001])}}return f.push([.217,.002,.001,.008]),{rows:f,shade:r,sculpt(y,x,c,s){if(!d){const I=Math.atan2(x,c)-.4*x-.066*x*c;x=ze(I),c=st(I),y[0]=f[s][1]*x}const o=y[1]*1e3,u=o1(y[0])*1e3;if(c<=0){y[2]=-f[s][3]*c;return}const m=fe(u-31,17),w=y[0]<0?-1:1,k=w*st(e*18.1),z=fe(o-38,31);y[0]*=1-.017*fe(o-22,20)+.008*fe(o-67,18)+k*.011*z*c;const S=On(1,u/12);y[1]+=S*92e-5*k*fe(u-41,29)*fe(o-58,47);let L=-1e3*f[s][2]*c**.76;L+=m*(9*fe(o-105,13)-5.7*fe(o-104,6)-4*fe(o-123,8));const O=u-31,V=o-104-.077*O,M=O0(0,1-(O/16)**2);L-=1.95*fe(O,10)*fe(V,6.3),L-=1.28*fe(V-5.8*M,2.55)*M+.99*fe(V+6.8*M,2.75)*M,L+=1.09*fe(V-8.1*M-1.7,1.85)*M,L-=4.85*fe(u-39,24)*fe(o-82,22)+(i*.7+2.62)*fe(u-36,24)*fe(o-62,26),L-=2.65*fe(u,24)*fe(o-15,11),L+=.88*fe(u-21+(o-52)*.31,4.8)*fe(o-52,12),o>42&&o<167&&u<48&&(L+=Zs(u,o,n,h)),L+=1.14*fe(u,3.4)*fe(o-55,7),L-=5*fe(u,23)*fe(o-45,16)+3.4*fe(u-5,15)*fe(o-46,4)+4*fe(u,16)*fe(o-37,4.6),L+=1.79*fe(u,19)*fe(o-42,1.7)+1.72*fe(u,17)*fe(o-28,6)+1.85*fe(u-23,5.8)*fe(o-42,6.6),a&&(L+=1.4*fe(u-32,19)*fe(o-92,2.7)+1.9*fe(u-20+(o-56)*.39,2.4)*fe(o-56,15)),y[1]-=.004*fe(L+31,26)*fe(o,13)*On(1,c*3),y[2]=L*.001,y[1]+=S*9e-4*(1+.58*k)*fe(u-21,11)*fe(o-42,10)}}}function Qs(e,t,a){const d=.39*ze(e*1.8+.7),v=!t,b=d<0?1:-1,l=v?.5+.5*ze(1.53*e+.869):a?.8:.43,i=d-.18*b;function n(h,f){const g=O0(0,f),p=O0(0,-f),r=o1(h);return 91+g**.73*(a?90:v?65+14*l:83)-p*(34+6*l)-28*fe(r-1.25,.148)+27*fe(r-1.62,.29)+9*fe(r-1.93,.24)+9*fe(r-.79,.24)*l+7*fe(h-i,.105)+2.2*ze(9*h+e)+2.8*st(3*h)+4*ze(4*h+e*.53)+1.6*st(21*h)}return{part:d,short:v,crop:l,sidePart:i,line:n}}function gl({who:e,female:t,aged:a,far:d,hair:v,form:b,ribbon:l}){const{part:i,short:n,crop:h,sidePart:f,line:g}=Qs(e,t,a),p=[21,22,25,26,29,30,33].includes(e),r=a?"aea296":t?"49332f":"382723",y=d?6:19,x=i<0?1:-1;function c(o,u,m){const w=st(o),k=ze(o),z=O0(0,-w),S=g(o,w),L=(1-u)*Math.acos((S-122)/110),O=ze(L),V=st(L),M=.46*i*ze(Q0*u),I=n?-1:1,D=fe(o-f-x*.49,.65)*fe(u-.29,.39),W=fe(u-.49,.29)*(3.8+2.6*ze(e*2.7+I*o)+1.6*st(6*o+e))+D*(4+5*(1-h))-3.2*fe(o-f,.114+.28*u)*fe(u-.18,.41),B=fe(u,.106),q=m+W+2.25-.62*h-4*B+2.1*fe(u-.28,.19)*o1(k),F=w<0?114*w:102*w**.79,E=(1-On(1,u*4))*z**1.7,G=[(.087+q*.001-.004*B-.0017*h)*O*k+.006*i*u+.0022*x*D,.122+(.107+q*.001)*V+.009*M*k,.002-.001*(F+q*w)*O-.018*E];if(p){const Q=O0(0,On(1,(G[1]-.104)/.043));G[0]*=1-.07*Q,G[2]*=1-.23*Q,G[1]-=.009*Q}return G}if(b(v,Array.from({length:y+1},(o,u)=>[u/y,.08,.1]),3,60,(o,u,m,w)=>{const k=Math.atan2(u,m),z=w/y,S=c(k,z,1.1*ze(13*k+e)+1.25*ze(18*k+4*z+e));w||(S[0]*=.88,S[2]*=.82,S[1]+=.0019*st(23*k+e)),o.splice(0,3,...S)},!1),d)return;if(!p)for(let o=0;o<116;o++){const u=((o+.41*ze(19*o+e))/116-.5)*2*Q0,m=u<f?-1:1,w=ze(12*u+e),k=.5+.5*ze(1.26+o*87.81),z=[],S=[];for(let L=0;L<=8;L++){const O=L/8,V=ze(O*Q0),M=u+(f-u)*.31*O+m*(.025+.061*w)*V+.056*ze(9*O+o*221)*V,I=c(M,.017+O*.964,1.1+V*(1.3+k*2.1+w)+w*1.35);I[1]-=(.001+.009*k+(n?.004:.002)*w)*(1-O)**7,z.push(I),S.push(135e-6+.0031*V**.68*(.64+.39*k))}l(o%9?v:r,z,S)}const s=a?.008:n?.026-.012*h:.011+.011*(.5+.5*ze(1.3+e*1.7));if(!p)for(let o=0;o<28;o++){const u=(o-13.5+.29*ze(o*342+e))*.092,m=u<f?-1:1,w=.125+.165*fe(u-f-x*.57,.63),k=ze(18*u+e)*.092,z=.51+.37*ze(13*u+e)+.23*ze(o*197);for(let S=-1;S<=1;S++){const L=o*167.7+e+S*43.71,O=.5+.5*ze(L),V=[],M=[];for(let I=0;I<7;I++){const D=(I/6)**1.57,W=ze(Q0*D),B=(1-D)**3,q=.019*ze(10*D+L)+.032*st(8*D+o),F=u-m*w*W+.039*S*(1-.56*D)+k*ze(4.2*D)+q*B,E=c(F,.004+.57*D,(S===0?2:1)+O*2+3*W),G=s*B*(.55*z+.34*O+.24*fe(u,.68));E[0]+=m*G*(.32+.18*st(o*1.212))*fe(u,.79),E[0]+=m*B*(.0017*ze(D*19+L)+.0025*st(D*13+o)),E[1]+=.0025*ze(D*16+L)*B,E[0]*=1-.076*B*fe(o1(u)-1.27,.34),E[1]-=G,E[2]-=B*(.001+.005*O+.21*G)*O0(0,st(u)),V.push(E),M.push(52e-6+(S===0?.0036:.00115)*W**.82*(.65+O*.38))}l((o+5*S)%17?v:r,V,M)}}for(const o of[-1,1])for(let u=0;u<12;u++){const m=o*(1.003+.024*u+.009*ze(u*23)),w=.5+.5*st(u*491.33+e),k=[c(m-.055*o,.19,2.8),c(m,.084,2.9),c(m+.028*o,.036,3.49),c(m+.041*o,.02,3)];k[2][1]-=.007*w,k[3][1]-=.006+.011*w,k[3][2]+=.0027*ze(u*19+e),l(u%7?v:r,k,[.001,.00135,64e-5,64e-6])}}function Js(e,t){const a=t?[[.01,77,.5],[.75,85,.84],[1,81,.92],[.84,68,.78]]:[[.02,76,.49],[.23,76,.48],[.34,78,.61],[.47,82,.86],[.59,83.6,.95],[.69,81,.68],[.76,81,.75],[.83,85,.97],[.91,86,.99],[.99,84,.95],[1.02,80,.89],[.96,76,.78],[.77,67,.62]];return{rim:a,shape:(v,b,l,i)=>{const[n,h]=a[i],f=l*n,g=b*e*n,p=fe(f+.76,.36),r=fe(g+.53,.17)*fe(f+.046,.26),y=fe(g+.41,.19)*fe(f-.39,.27),x=fe(g+.74,.21)*fe(f-.05,.32),c=fe(g-.21+.33*f,.16)*fe(f-.22,.51),s=fe(f-.38-g*.27,.12)*fe(g+.09,.36),o=fe(g+.23,.34)*fe(f+.13,.25);v[0]=e*.001*(h+2.3*g+1.57*f+5*r+7.5*p*(1-n)+4.2*c+3.1*s-3.2*o-3*y-6*x-1.8*fe(f-.57,.36)),v[1]=.089+.0276*f-.0026*g,v[2]=7e-4+.0156*g*(1+.22*f-.18*p)+.0061*f+.0042*x+.0031*y-.0013*p}}}function bl(e,t,a,d){const{rim:v,shape:b}=Js(e,d);a(t,v.map(([,,l])=>[0,1,1,0,0,l]),2,26,b)}function xl({id:e,who:t,hair:a,strand:d,far:v,form:b,ribbon:l}){const i=e===0?.206:e===4?.256:e===2?.312:.13,n=e===4?-.063:.03,h=t*2.19,f=(p,r,y=1)=>{const x=ze(p*Q0),c=p**3,s=(1-p)**6,o=r+.3*ze(p*4+h)+.57*p+.117*ze(8*p+h),u=.043*(.76+.36*x-.63*c)*y;return[n*p+.008*x*ze(6*p+h)+u*ze(o),.147-(.147+i)*p+.008*c*st(3*r+h),.145-.04*s+.025*x+.016*c+.71*u*st(o)]},g=v?8:16;if(b(a,Array.from({length:g+1},(p,r)=>[r,.04,.04]),3,v?9:18,(p,r,y,x)=>p.splice(0,3,...f(1-x/g,Math.atan2(r,y),.98+.07*ze(r*12+y*5+x*.4)))),!v){for(let p=0;p<32;p++){const r=2*Q0*p/32,y=p*25.77+h,x=[],c=[];for(let s=0;s<=13;s++){const o=s/13,u=o*(1-.135*(1+ze(y))*.5),m=o**5,w=f(u,r+.16*ze(8*u+y),.96+.124*st(y));w[0]+=m*.012*st(y),w[1]-=m*(.019+.022*st(y+.4)),w[2]+=m*.014*ze(y),x.push(w),c.push(15e-5+(.0018+.0018*(1+ze(y)))*ze(Q0*o)**.54)}l(p%8?a:d,x,c)}for(const p of[-1,1]){const r=p*ze(t*1.8+.7)>0;for(let y=0;y<12;y++){const x=y*51.251+h+p,c=.5+.5*st(x),s=Math.floor(y/4)-1,o=y%4-1.5,u=[],m=[];for(let w=0;w<=10;w++){const k=w/10,z=ze(k*Q0),S=.052+.022*(1-(1-k)**5)+.004*z+.0027*c+.006*ze(6*k+x)*k*k-.011*k**4,L=-.064+.046*k+.008*ze(6*k+s*.45)*z+.0055*s+.009*k**3+.0016*o+.0012*ze(5*k+x)+.005*(c-.5)*k*k;u.push([p*S,.172-(r?.099:.143)*k-.021*c*k*k-(.021+.016*s)*k**3,L]),m.push(75e-6+(65e-5+.0012*c)*z**.78)}l(y%7?a:d,u,m)}}}}const yl=`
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
`,wl=`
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
vec3 madeFace(vec3 p,vec3 n,vec3 viewLocal,vec3 radiance,vec3 shine,float width){
 vec2 q=p.xy*1000.;
 vec2 features=vec2(31.,104.);
 float seam=42.;
 #ifdef LAN_HERO
 features=vec2(30.6,109.6);seam=39.8;
 #endif
 vec2 eye=vec2(abs(q.x),q.y)-features;
 float x=abs(q.x);
 #ifdef LAN_HERO
 float front=1.-smoothstep(-.057,-.018,p.z);
 #else
 // Cheek and jaw are narrower than the temple. Feather on a curved
 // boundary in bind space, independent of pose and camera angle.
 float jaw=1.-smoothstep(0.,82.,q.y),forehead=smoothstep(118.,177.,q.y);
 float reach=48.-jaw*24.-forehead*15.;
 float front=(1.-smoothstep(reach,reach+24.,x))*(1.-smoothstep(-.066,-.017,p.z));
 front*=1.-smoothstep(158.,190.,q.y);
 #endif
 float detail=1.-smoothstep(.002,.009,width);

 float eyeX=eye.x/15.;
 float curve=eye.y-.085*eye.x;
 float arc=clamp(1.-eyeX*eyeX,0.,1.);
 float aperture=5.6*pow(arc,.7);
 float mask=(1.-smoothstep(aperture+.9,aperture+2.4,abs(curve)))*(1.-smoothstep(14.,17.,abs(eye.x)))*front;
 float iris=length(eye);
 // The upper lid descends in a downward gaze, independently of blinking.
 float lookDown=max(0.,-expression.w);
 // Shift a nearly rigid disc instead of shearing the pupil against
 // the reference eye. The canthi remain anchored to the head.
 vec2 move=expression.zw*vec2(4.1,4.55)*(1.-smoothstep(5.7,13.,iris))*mask;
 vec3 albedo=sampleHead(facialUV(p-vec3(move*.001,0.)));
 float blink=expression.y+(1.-expression.y)*lookDown*.348;
 // Cover the iris with skin from above the lid and narrow the lash line.
 float edge=mix(aperture+1.,-aperture*.57,blink);
 float cover=mask*smoothstep(edge-1.2,edge+.55,curve)*smoothstep(0.,.16,blink);
 vec3 lid=sampleHead(facialUV(vec3(p.x,(features.y+9.7+eye.y*.21)*.001,p.z)));
 vec3 lower=sampleHead(facialUV(vec3(p.x,(features.y-9.2+eye.y*.2)*.001,p.z)));
 albedo=mix(albedo,lower,mask*smoothstep(.72,1.,blink));
 albedo=mix(albedo,lid*(.86+.09*clamp(curve*.14,0.,1.)),cover);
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
 vec3 base=mix(tint,albedo*complexion,front*plateLoaded);
 #endif
 // Areas with thin skin retain warmth in shadow. Occlusion from the
 // brow, alae and submental plane should stay in head coordinates.
 float under=exp(-.00245*(x-32.)*(x-32.)-.0146*(q.y-features.y+8.)*(q.y-features.y+8.));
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
 float damp=.4+.39*oily+.12*smoothstep(112.,135.,q.y);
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
 vec3 outColor=base*scatter+shine*damp*(1.-.89*cornea);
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
 float fleck=exp(-1.01*(irisBody-4.14)*(irisBody-4.14))*smoothstep(.07,3.1,-glint.y);
 float limbus=exp(-1.54*(irisBody-5.45)*(irisBody-5.45));
 outColor*=1.-.23*limbus*clarity;
 vec3 windowLight=mix(radiance,vec3(dot(radiance,vec3(.26,.58,.16))),.31);
 outColor+=clarity*(min(vec3(.84),windowLight*.70)*spec*viewFalloff
                  + radiance*fleck*vec3(.047,.023,.013));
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
`,{PI:x0,sin:n0,cos:hn,min:q1,max:No,abs:F1}=Math,Bn=17.11,R1=10.79,D0=(...e)=>new pe(...e);function kl(e,t){const a=[],d=[],v=[],b=[],l=[];let i=0;function n(q,F,E=4){const G=new ft("#"+q),Q=a.length/3;a.push(...F.attributes.position.array),d.push(...F.attributes.normal.array);for(let P=0;P<F.attributes.position.count;P++)b.push(i,E),v.push(G.r,G.g,G.b);if(F.index)for(let P of F.index.array)l.push(Q+P);else for(let P=0;P<F.attributes.position.count;P++)l.push(Q+P);F.dispose()}const h="12191d",f="3e4c52",g="a83924",p="cf9d45",r="bcc2ae",y="93ffec",x=(q,F,E,G,Q,P,C,Y=4,_=0)=>n(q,new xt(Q,P,C).rotateY(_).translate(F,E,G),Y),c=(q,F,E,G,Q,P,C=4)=>n(q,new ot(Q,Q,P,18).translate(F,E,G),C),s=(q,F,E,G,Q=5)=>{const P=D0(...E).sub(D0(...F)),C=D0(...F).lerp(D0(...E),.5);n(q,new ot(G,G,P.length(),7).applyQuaternion(new Kt().setFromUnitVectors(D0(0,1,0),P.normalize())).translate(...C.toArray()),Q)},o=(q,F,E,G,Q,P,C)=>n(q,new $n(G,Q,P,2,C).translate(0,F,E));o(h,.145,0,.37,.177,.492,.048),o(p,.247,.007,.415,.196,.497,.059),o(f,.323,.104,.382,.143,.258,.038),x(h,0,.201,-.242,.303,.103,.021);for(let q of[-1,1]){x(y,q*.101,.216,-.257,.073,.016,.009,6),s(h,[q*.145,.182,-.149],[q*.179,.102,-.259],.018),c(r,q*.179,.099,-.259,.03,.064,5);for(let F=-2;F<=2;F++)x(f,q*.208,.266,.072+F*.035,.004,.059,.017);x(g,q*.116,.264,.255,.068,.024,.009,6);for(let F of[-1,1])x(r,q*.171,.277,F*.186,.017,.013,.021,5)}x(h,0,.053,-.209,.194,.067,.094);for(let q=-3;q<=3;q++)x(r,q*.023,.059,-.259,.006,.044,.009,5);c(h,0,.37,-.098,.075,.059),c(g,0,.398,-.098,.078,.02),c(f,0,.418,-.098,.063,.029,5),x(r,0,.395,.109,.272,.013,.14,5);for(let q=-3;q<=3;q++)x(h,q*.034,.403,.109,.017,.007,.108,4,-.4);i=1,x("ffae23",0,0,-.078,.035,.013,.01,6);for(let q of[-1,1]){i=q<0?2:3,c(f,0,.08,0,.086,.029),c(p,0,.096,0,.071,.013);for(let F=0;F<30;F++){const E=F*x0/15;s(F%7===0?"d49d59":"243434",[.065*n0(E),.072,.065*hn(E)],[.136*n0(E+.21*q),.014,.136*hn(E+.21*q)],.011,4),F%5===0&&x(r,.041*n0(E),.105,.041*hn(E),.012,.009,.022,5,E)}i=q<0?4:5;for(let F of[-1,1]){const E=.188*F;n(h,new ot(.072,.072,.066,20).rotateZ(x0/2).translate(E,0,0)),n(f,new ot(.044,.044,.075,14).rotateZ(x0/2).translate(E,0,0),5);for(let G=0;G<5;G++){const Q=G*x0*.4;x(p,.228*F,.028*hn(Q),.028*n0(Q),.009,.008,.008)}}}i=6,x("ffb122",0,0,0,.104,.014,.008,6);const u=[];for(let q=0;q<8;q++){i=q+7;const F=["dcc485","537246","ae5942","deb994"][q%4];for(let E of[-1,1])n(F,new xt(.041,.003,.081).rotateZ(-E*.283).translate(.019*E,0,0));q%2===0&&x(f,0,.009,-.01,.034,.003,.012),u.push({x:Bn+.217*n0(q*2.43),z:9.07-q*2.384+.412*hn(q*7.32),done:!1})}const m=new Ct;for(let[q,F,E]of[["position",a,3],["normal",d,3],["reflectance",v,3],["jointKind",b,2]])m.setAttribute(q,new dt(F,E));m.setIndex(l),m.boundingSphere=new on(D0(),24);const w=Array.from({length:15},()=>new Oe),k=new Pt({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,glslVersion:t.glslVersion,uniforms:{...t.uniforms,rig:{value:w},firstPerson:{value:0},fit:{value:D0(1,1,1)},outfit:{value:D0(1,1,1)},expression:{value:new a0},affect:{value:new a0}}}),z=new Ce(m,k);z.name="Chổi 07 · Alley recycler",e.add(z);const S=new Ce(new nn(.921,1.067).rotateX(-x0/2),new Pt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.003,.006,.01,.68*exp(-dot(st,st)*18.));}"}));S.position.y=.008,z.add(S);let L=7.21,O=1,V=x0,M=.61,I=null,D=0,W=0,B=0;return z.userData.collected=0,(q,F)=>{const E=q1(.1,No(0,I===null?0:F-I));I=F;const G=q==null?void 0:q.p;z.visible=!G||Math.hypot(G.x-Bn,G.z-L)<36;const Q=G&&G.y<1&&F1(G.x-Bn)<(q.bike?1.28:.88)&&F1(G.z-L)<(q.bike?3.1:1.56),P=Q&&(G.z-L)*O>-.25;if(D>0){D=No(0,D-E);const C=D*D*(3-2*D);V=x0*(O===1?1-C:C)}else B=P?B+E:0,M+=(P?0:.662-M)*(1-Math.exp(-E*3.6)),P&&(M*=Math.exp(-E*11)),L+=O*M*E,W+=M*E/.072,(F1(L)>=R1&&L*O>0||B>.78)&&(L=No(-R1,q1(R1,L)),D=1,O*=-1,M=B=0);z.position.set(Bn,0,L),z.rotation.y=V,w[1].makeRotationY(F*5.12).setPosition(0,.398,-.098);for(let C of[-1,1])w[C<0?2:3].makeRotationY(C*13.74*F).setPosition(C*.179,0,-.259),w[C<0?4:5].makeRotationX(-W).setPosition(0,.077,.13*C);w[6].makeScale(Q&&n0(F*15)>0?1:.001,1,1).setPosition(0,.29,-.245);for(let C=0;C<u.length;C++){const Y=u[C],_=(Y.z-L)*O;Y.done&&_>8.3&&(!G||Math.hypot(G.x-Bn,G.z-Y.z)>6)&&(Y.done=!1),!Y.done&&_<.182&&_>=.099&&!D&&(Y.done=!0,z.userData.collected++);const X=Y.done?1:D||_<0?0:q1(1,No(0,(.612-_)/.43)),K=(Y.x-Bn)*(1-X)+.048*n0(8*X)*X*(1-X),j=Y.z-L+.033*n0(X*x0)*O,N=1-X*X;w[C+7].makeRotationFromEuler(new Zt(.417*n0(X*x0),C*6.9-V+X*3.12,.7*n0(X*x0),"YXZ")).scale(D0(N,N,N)).setPosition(K*hn(V)-j*n0(V),.016+.049*X,K*n0(V)+j*hn(V))}}}const{sin:$t,cos:_n}=Math,ho=(...e)=>new pe(...e),Ml=ho(0,1,0),zl={check:[21,22,25,32,44,49,51,55,56,57,80,81,82,84,88,89,90],scan:[58,59,91],cargo:[29,95,98,101],credit:[53,74,75,76,77,79,86],radio:[30],probe:[42,48,50,54,78,83,85,94,96,97],drink:[37,38,47,92,99,104,105],kettle:[34,45,46],letters:[43,52,87],paper:[102,103],date:[35,36],mix:[5],keys:[41],array:[2],sing:[93],bass:[100]},z0=new Map(Object.entries(zl).flatMap(([e,t])=>t.map(a=>[a,e])));function Pl(e,{set:t,box:a,ell:d,line:v,chain:b,form:l}){const i=z0.get(e),n="a0adb3",h="1d2933",f="e4a045",g="6dddc4";if(i==="cargo"){t(11),a("ad7d53",.17,-.056,-.054,.296,.183,.218,1),a("866246",.17,.036,-.054,.292,.004,.029,4),a("e7d9b3",.17,.04,-.054,.123,.005,.109,1);for(let p of[.074,.266])a(h,p,-.056,-.054,.019,.192,.222,4),a(f,p,.046,-.087,.027,.009,.031,5);for(let p=0;p<14;p++)a("292d3d",.13+.006*p,.044,-.067,.001+.002*(p%2),.002,.032,4);a("9e332e",.191,.044,-.025,.055,.002,.016,4)}if(i==="scan"||i==="radio"){t(14),a(h,-.026,-.061,0,.058,.163,.061,4),a("596069",-.026,-.06,-.03,.064,.109,.009,5);for(let p=0;p<6;p++)a("1a2832",-.026,-.093+.013*p,-.037,.052,.006,.008,4);if(a(n,-.026,.022,0,.066,.017,.074,5),i==="scan"){a("ad2828",-.026,.019,-.06,.075,.069,.133,4),a(h,-.026,.019,-.128,.066,.055,.011,4),a("ff452e",-.026,.019,-.135,.047,.008,.003,6),t(11),a("dfdbbb",.067,-.068,-.028,.106,.009,.076,4),a("a22728",.059,-.061,-.051,.088,.007,.014,4);for(let p=0;p<9;p++)a("1f2126",.033+.006*p,-.061,-.017,.003,.007,.02,4)}else v(h,[-.035,.03,-.013],[-.036,.182,-.011],.007,4),a(g,-.026,.003,-.034,.026,.011,.005,6)}if(i==="kettle"){t(14);const p=-.045;if(e===34){l(n,[[-.178,.037,.037,0,p],[-.018,.046,.046,0,p],[.019,.03,.03,0,p],[.046,.023,.023,0,p]],5,14),l("64402c",[[-.099,.042,.042,0,p],[-.072,.045,.045,0,p]],4,14),l(h,[[.018,.032,.032,0,p],[.022,.032,.032,0,p],[.024,.029,.029,0,p]],4,18),l("bc9154",[[.041,.025,.025,0,p],[.047,.024,.024,0,p],[.048,.019,.019,0,p]],5,18);for(const r of[-.102,-.072,-.021]){const y=r<-.09?.043:.0465;l("c69851",[[r,y,y,0,p],[r+.003,y,y,0,p]],5,16,null,!1)}}else v("744b2e",[0,-.076,.052],[0,-.077,-.056],.015,4),v("beb9ac",[0,-.077,-.056],[0,-.137,-.207],.008,5),d("9f9c8e",0,-.138,-.239,.058,.011,.047,5),d(e===45?"c2934d":"ab5621",0,-.13,-.239,.051,.013,.041,4)}if(i==="letters"){t(11);const p=e===87?"eee2bf":e===43?"4674be":"a85949";for(let r=0;r<4;r++)a(p,.107,-.076+r*.0085,-.031,.222,.008,.172,1,0,r*.008);if(a(e===87?"a64326":"f3cb8c",.051,-.045,-.088,.115,.002,.022,1),e===87)for(let r=0;r<6;r++)a("413323",.089,-.044,-.063+r*.016,.14+.038*$t(r),.002,.005,4);if(e!==87)for(let r=-2;r<3;r++)a("e7b25a",.071,-.044,-.025+r*.018,.164,.002,.003,1)}if(i==="paper"){t(14);const p=e===103?"eab34a":"d3e0d5";for(let r of[-1,1])a(p,-.049,-.026,r*.031,.186,.072,.006,1,-.51*r),a(p,-.049+r*.031,.023,0,.087,.072,.004,1,0,0,-r*.79);if(a("a94736",-.049,-.035,0,.163,.013,.059,1),e===103){t(1),a("1c5357",0,.212,.176,.287,.312,.122,4),a("da9854",0,.163,.24,.238,.134,.046,4),a("ffe8ad",0,.169,.265,.081,.028,.005,1);for(let r of[-1,1])b("213e43",[[r*.104,.175,.154],[r*.116,.434,.085],[r*.12,.457,-.055],[r*.116,.307,-.125],[r*.139,.136,-.066],[r*.106,.114,.156]],.018,1)}}if(i==="sing"){t(14),v(h,[.036,-.132,-.04],[-.047,.016,.064],.018,4),d("433e42",-.055,.027,.071,.034,.032,.034,5,16,10);const p=new pe(-.083,.148,.104).normalize(),r=new pe(p.y,-p.x,0).normalize(),y=new pe().crossVectors(p,r),x=(c,s,o)=>new pe(-.055,.027,.071).addScaledVector(p,o).addScaledVector(r,c).addScaledVector(y,s).toArray();for(let c=-4;c<=4;c++){const s=c*.0065,o=Math.sqrt(.034**2-s*s),u=[];for(let m=0;m<=16;m++)u.push(x(o*_n(m*Math.PI/8),o*$t(m*Math.PI/8),s));b(c===0?"c18355":n,u,c===0?.0024:68e-5,5)}for(let c=0;c<12;c++){const s=c*Math.PI/6,o=[];for(let u=0;u<=10;u++){const m=u*.314159,w=.034*$t(m);o.push(x(w*_n(s),w*$t(s),.033*_n(m)))}b(n,o,53e-5,5)}v("c6884e",x(0,0,-.05),x(0,0,-.044),.019,5),v("675e50",x(0,0,-.204),x(0,0,-.199),.019,5)}if(i==="bass"){t(1);const p="874330";d(p,.079,.078,-.205,.162,.153,.042,4),d(p,-.01,.087,-.205,.163,.117,.044,4),v("c98252",[.045,.082,-.205],[-.558,.294,-.21],.037,4,8);for(const r of[.024,.073])a("221f20",r,.092-.35*r,-.247,.021,.064,.007,4,0,0,-.34);a("936743",.14,.047,-.247,.031,.06,.008,5,0,0,-.34);for(let r=-2;r<=1;r++)v("d9c694",[.142,.053+r*.009,-.251],[-.559,.303+r*.009,-.251],.0013,5);for(let r=0;r<10;r++)a("b69066",-.149-r*.036,.154+r*.0125,-.247,.004,.064,.006,5,0,0,-.34);b("453539",[[.157,.073,-.168],[.137,.393,.071],[-.087,.461,.054],[-.15,.402,-.065],[-.112,.116,-.208]],.019,4)}}const us=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function Sl(e,t,a=0){const d=(e*t+a)%1;return us((d-.07)*5)*(1-us((d-.48)*4.2))}function Al(e,t,a,d,v,b=z0.get(e)){if(!b)return null;const l=t*(.946+.008*(e%13))+e*4.872,i=1-a;if(b==="drink"||b==="date")return Lc(e,t,l,b,i,d,v);const n=i*Sl(l,.153),h=i*(.5+.5*$t(l*3.67)),f=i*(.5+.5*_n(l*1.91)),g=b==="sing"||b==="bass",p=e>=102,r=b==="keys"||b==="kettle"||b==="mix"||b==="array",y=(t*.19+e%2*.5)%1,x=p&&y>.11&&y<.45;return{job:b,c:l,lift:n,beat:h,move:f,chat:x,active:i,lean:p?.015+.084*n:r?.262+.079*f:g?.028:.105+.093*h,pitch:b==="scan"?-.47*n:g?-.03:p?-.31+.28*n:r?-.49+.16*f:-.507+.32*n,yaw:b==="scan"?.61*_n(l*.67)*(1-n):p?.087*_n(l):.157*$t(l*.87),turn:$t(l*1.94)*(r||g?.137:.063),smile:p?.47:.03}}function jl(e,t,a,d,v,b,l,i,n){const{id:h,mesh:f}=e,g=a?1:-1,{job:p,c:r,lift:y,beat:x,move:c,active:s}=d,o=f.scale.y,u=(L,O,V)=>i.set(L/f.scale.x,O/o,V/f.scale.z),m=(L,O,V)=>i.set(L,O,V).sub(f.position).applyAxisAngle(Ml,-f.rotation.y).divide(f.scale);let w=0;if(Bc(e,a,d,v,i)){const{upper:L,fore:O}=e.shape,V=p==="bass"&&!a?ho(-.94,-1,.21):ho(g*.86,-1,.38);return l.copy(Ft(b,i,V,L,O)),0}if(p==="radio")return n;if(p==="sing")i.set(-.272,1.177+.38*x,-.286),w=1.242+1.51*x;else if(p==="kettle")i.set(-.177,1.101+.052*c,-.247),w=1.165+.097*$t(r*2.1);else if(p==="mix"){m(26.744+.055*$t(r*2.11+a),1.181+.021*x,a?-.256+.07*c:.239+.082*x);const L=a?y:0;i.lerp(v.clone().add(ho(.126,.011,-.04)),L),w=1.347+1.51*L}else if(p==="keys"){const L=Math.pow(.5+.5*$t(r*22+a*3.4),2)*s;m(29.707+.053*c,1.136-.022*L,-11.75+g*.093+.079*$t(r*3.07+a)),w=1.29}else if(p==="drink"||p==="date")if(p==="date"&&a===(h===35?0:1)){const L=h===35?-1:1;m(22.105+L*.069,.979+.044*$t(t*1.28)+.014*L,1.912+.024*$t(t*.94)),w=.951}else if(h>=104)u(-.208,.692,-.348-.057*c),w=.889;else return n;else return n;const{upper:k,fore:z}=e.shape,S=i.clone().sub(b);return S.length()>k+z&&i.copy(b).add(S.setLength(k+z)),l.copy(Ft(b,i,ho(g*.743,-1,.41),k,z)),w}const{sin:Ze,cos:y0,exp:Tl,pow:Vo,abs:K0,max:J0,min:zn,sqrt:ds}=Math,we=(e,t)=>Tl(-(e*e)/(t*t)),mn=[[-3,1,-46,-38],[0,22,-66,-15],[5,33,-74,-1],[14,47,-79,20],[27,57,-78,38],[44,64,-80,61],[66,69,-79,85],[84,73,-81,99],[105,74,-79,104],[122,74,-85,104],[148,76,-84,98],[165,73,-80,90],[181,66,-73,76],[198,46,-55,58],[210,23,-30,40],[215,1,4,7]];function Do(e){let t=0;for(;t<mn.length-2&&e>mn[t+1][0];)t++;const a=mn[t],d=mn[t+1],v=(e-a[0])/(d[0]-a[0]);return[1,2,3].map(b=>{const l=mn[J0(0,t-1)],i=mn[zn(t+2,mn.length-1)],n=(d[b]-l[b])/(d[0]-l[0]),h=(i[b]-a[b])/(i[0]-a[0]);return(1-v)*(1-v)*((1+2*v)*a[b]+v*(d[0]-a[0])*n)+v*v*((3-2*v)*d[b]+(v-1)*(d[0]-a[0])*h)})}function Bo(e,t){const a=K0(e),d=we(a-31,18),v=a-30.6,b=J0(0,1-(v/16)**2),l=t-109.6-.075*v;return 8.4*d*we(t-109,13)-5.3*d*we(t-108,6)-3.3*d*we(t-126,8)-1.95*we(v,10)*we(l,6.5)-1.13*b*we(l-5.6*b,2.5)-.93*b*we(l+6.8*b,2.8)+1.01*b*we(l-8.4*b-1.7,2.1)+.87*we(a-20+.33*(t-52),4.25)*we(t-52,12)-5.55*we(a-39,24)*we(t-86,21)-1.85*we(a-33,21)*we(t-65,24)+Zs(a,t,.973,.99)+1.15*we(a,3.4)*we(t-55,6)-5.1*we(a,23)*we(t-46,16)-3.7*we(a-5,14)*we(t-45,4)-4.6*we(a,17)*we(t-35,5)+1.55*we(a,16)*we(t-40,1.7)+2.2*we(a,16)*we(t-26,5)-2.8*we(a,21)*we(t-15,10)+2.4*we(a-24,6)*we(t-40,6)}function Il(e){const{position:t}=e.attributes,a=[];for(let d=0;d<t.count;d++){const v=K0(t.getX(d)),b=t.getY(d),l=t.getZ(d),i=zn(1,J0(0,(-l-30)/26)),n=we(b-39.8,8.9)*we(v,19)*i,h=we(b-83,17)*we(v-43,20)*i,f=we(b-116-.11*(v-31),4.7)*we(v-34,14)*i,g=178-72*(v/76)**2,p=.51*we(b-g,11)*zn(1,J0(0,(-l-12)/27)),r=1-.22*f-.16*we(b-2,8)-p;a.push(r,r*(1-.355*n-.096*h),r*(1-.133*n-.047*h))}return e.setAttribute("color",new dt(a,3))}function vn(e,t,a,d,v,b){const l=new H0(a.map(f=>new pe(...f))),i=l.getSpacedPoints(b),{normals:n,binormals:h}=l.computeFrenetFrames(b,!1);e.put(t,Mt(v,b,(f,g)=>{const p=Math.round(b*g),r=f*f0,y=d*(.025+.975*Ze(g*kn)**.63);return i[p].clone().addScaledVector(n[p],y*y0(r)).addScaledVector(h[p],.6*y*Ze(r)).toArray()}))}function Ll(e){const{put:t,set:a,cable:d,sphere:v,box:b,loft:l,r:i,high:n}=e;a("face",1),l("neck",[[350,75,73,4],[412,87,67,3],[437,79,60,6],[453,68,55,8],[472,57,53,10],[491,51,48,12],[514,49,48,13],[536,51,51,15],[556,53,55,15],[588,51,53,11]],0,n?46:24,(p,r,y)=>{const x=we(K0(Ze(y))-.46-.005*(r-469),.15)*we(r-493,46);p[2]-=y0(y)*4.5*x}),a("face",2),t("face",Il(Mt(n?192:112,n?142:96,(p,r)=>{const y=(p-.5)*f0,x=y-.36*Ze(y)-.05*Ze(2*y),c=-3+r*218,[s,o,u]=Do(c),m=y0(x),w=-Ze(x)*(s-3.3*we(c-32,25)-1.6*we(c-126,20)+1.36*we(c-67,15)-.94*we(c-22,20)+.72*Ze(x)*we(c-53,29)),k=m>0?o*Vo(m,.76)+Bo(w,c)*m:u*-m,z=J0(0,zn(1,(.43-m)*2.4)),S=z*z*(3-2*z),L=.5-w/209,O=.961-c/209,V=(2.25-.04*w)*we(K0(w)-23,10)*we(c-40,11)*J0(0,m);return[w,c+V-3.4*we(k+32,27)*we(c+3,12),k,L*(1-S)+(.5-Math.sign(w)*.239)*S,1-J0(.04,zn(.953,O*(1-S)+.662*S))]})));for(const p of[-1,1]){const{rim:r,shape:y}=Js(p,!1),x=[],c=Mt(n?40:24,r.length-1,(s,o)=>{const u=-f0*s,m=Math.round(o*(r.length-1)),w=[];y(w,Ze(u),y0(u),m);const k=r[m][2];return x.push(k*.69,k*.59,k*.52),[w[0]*994,89+(w[1]*1e3-89)*.936,w[2]*1e3-2]});if(t("skin",c.setAttribute("color",new dt(x,3))),v("copper",[p*83,70,-7.5],[2.58,2.58,2.58]),n){const s=p*30.6+1.73,o=111.5,[u,m]=Do(o),w=ds(1-(s/u)**2),k=m*Vo(w,.76)+Bo(s,o)*w;v("glint",[s,o,k-.16],[.73,.55,.44],void 0,9),v("glint",[s-1.53,o+.42,k-.15-.5*p],[.29,.31,.29],void 0,7)}if(n)for(let s=0;s<28;s++){const o=s/27,u=p*(18+28*o),m=106.8+7.15*Ze(kn*o)**.72+2.2*o,[w,k]=Do(m),z=ds(1-(u/w)**2),S=k*Vo(z,.76)+Bo(u,m)*z;vn(e,"hair",[[u,m,S+.25],[u+p*o,m+.7,S-1.5],[u+p*o*2.2,m+2*i()+1.1,S-2.9]],.2,3,4)}}a("hair",2);function h(p,r,y=0){const x=y0(p),c=Ze(r*kn/2),s=90+88*J0(0,x)+51*zn(0,x)-14*we(K0(p)-1.29,.24)-5*we(p-.03,.15)+2.4*Ze(7*p)+1.4*y0(13*p)+.7*Ze(31*p),o=s+(215-s)*c,[u,m,w]=Do(o),k=(.8+5*zn(1,c*7)+y)*y0(r*kn/2),z=-(u+k)*Ze(p),S=(x>0?m*Vo(x,.76)+Bo(z,o)*x:w*-x)-k*x;return[z,o+(9+y)*c,S+c*c*6]}t("hair",Mt(n?108:72,24,(p,r)=>h((p-.5)*f0,r))),v("hair",[0,139,75],[64,70,49]),v("hair",[-4,175,114],[54,51,51],[.24,.06,-.28],32),v("web",[0,167,102],[54,21,40],[.7,0,0]);const f=n?272:107;for(let p=0;p<f;p++){const r=((p+.83*i())/f-.5)*f0,y=i()*9,x=i(),c=[];for(let s=0;s<=9;s++){const o=s/9,u=Ze(o*kn),m=(.29+.13*Ze(4*r)+.08*Ze(r*12))*u*we(r,1.32),w=h(r+m+.038*Ze(5*o+14*r)*u,o*.89,u*(.8+x*5.1));w[2]+=o**3*(84+y),w[1]+=u*y-o**5*14,s||(w[1]-=i()*5),c.push(w)}vn(e,p%5?"hair":p%10?"silk":"strand",c,.64+i()*(n?1.64:2.34),n?5:4,n?22:12)}for(let p=0;p<(n?86:31);p++){const r=[],y=i()*f0,x=i()*f0,c=p%7===0;for(let s=0;s<=12;s++){const o=s*.49+x,u=y+s*.095,m=49+i()*6+(c?8:0);r.push([-4+y0(o)*m,175+Ze(o)*m*y0(u),114+Ze(o)*m*Ze(u)])}vn(e,p%5?"hair":"silk",r,c?.51:1+2.5*i(),4,n?24:14)}for(const p of[-1,1]){for(let y=0;y<(n?46:20);y++){const x=i(),c=16*i(),s=9*i(),o=p*(69+x*4);vn(e,y%6?"hair":"silk",[[p*(44+x*6),181,-64+x*15],[p*(63+x*5),160,-53+x*20],[o,132,-39+x*19],[p*(75+x*3),104+c,-16+x*16],[p*(72+x*3),94+c,-10+x*32],[o,73+s,3+c]],.54+i()*1.25,4,n?16:9)}const r=[[[22,183,-78],[31,171,-88],[46,151,-82],[58,122,-72],[62,93,-65],[55,63,-68],[51,27,-62],[61,7,-55]],[[43,175,-67],[59,160,-70],[68,129,-60],[73,96,-46],[70,71,-43],[60,39,-58],[63,21,-52]],[[50,171,-65],[67,156,-49],[74,126,-35],[78,97,-25],[72,68,-22],[71,43,-30],[76,28,-38]],[[7,185,-77],[15,171,-91],[24,160,-91],[29,149,-89],[33,142,-84]]];for(let y=0;y<r.length;y++)for(let x=0;x<(y===3?p===1?0:3:n?10:5);x++){const c=(i()-.5)*5,s=(i()-.5)*47,o=3*i(),u=i()*f0,m=r[y].map(([w,k,z],S)=>{const L=S/(r[y].length-1),O=Ze(7*L+u);return[p*(w+c+O*2.4+(p===1?10*Ze(kn*L):0)),k+L*L*(s+(p===1&&y===0?34:0)),z-o+O*1.3]});vn(e,x%4?"hair":"strand",m,(.21+.61*i())*(y===3?.65:n?1:1.48),4,n?23:13)}}for(let p=0;p<26;p++){const r=(i()-.5)*120;vn(e,"hair",[[r*.7,153,92],[r,107,105-K0(r)*.31],[r,61,78-K0(r)*.21],[r*1.1,1+40*i(),64-K0(r)*.31]],.32+i()*1.5,4,10)}for(let p=0;p<(n?92:48);p++){const r=(p/(n?91:47)-.5)*2.44,y=p*541.49,x=.5+.5*Ze(y),c=3+7*x,s=[];for(let o=0;o<6;o++){const u=o/5,m=(1-u)**3,w=h(r-(.066*Ze(y)+.035)*m+.154*u+.014*y0(5*u+y),.012+u*.201,1.27);w[1]-=c*m,w[2]-=(1.8+1.3*x)*m,s.push(w)}vn(e,p%5?"hair":"silk",s,.44+x*.43,3,n?11:7)}a("link",2);const g=-1;b("rubber",[g*75,67,11],[18,43,29],4,[.22,0,0]),b("alloy",[g*84,67,11],[4,39,24],1.8,[.22,0,0]),b("glass",[g*87,67,11],[4,36,22],1.8,[.22,0,0]),b("lamp",[g*89.2,67,9],[1,21,3],.4,[.22,0,0]);for(const p of[54,80])for(const r of[-5,5])v("copper",[g*89,p,11+r+(p-67)*.22],[1.15,1.35,1.35]);for(let p=0;p<5;p++)b("body",[g*89.5,61+2.5*p,15+p*.48],[1.3,1,5],.35);for(let p=0;p<2;p++){const r=g*(78+6*p);d(p?"body":"rubber",[[r,51,9],[r,33,11+p*5],[r*.9,-5,32+p*5],[r*.69,-58,29]],1.59,7),d("copper",[[r,45,9],[r,51,9]],2.26,8)}}const{sin:Yt,cos:Xt,abs:Xo}=Math,vt=(e,t)=>Math.exp(-(e*e)/(t*t));function hs(e,t){return(a,d,v)=>{const b=-Yt(v)*e,l=Xt(v),i=-d,n=t?vt(i-125,61):vt(i-242,96),h=t?vt(i-295,52):vt(i-90,56)+.9*vt(i-360,49),f=.12*i+b*2.7+l*Yt(i*.016),g=h*(3.7*Yt(f)+1.8*Yt(1.63*f+2.6));a[0]+=e*(b*g+n*(t?3*b-2:4*b+3)),a[1]+=h*(b*5+Yt(v*3+i*.033)*3),a[2]+=(t?9:-7)*n-l*g,t||(a[0]*=1-.117*vt(i-419,134),a[2]+=vt(i-80,67)*(6+Math.max(0,-l)*13)+l*vt(i-419,125)*5)}}function ql(e,t,a){const d=Xt(a),v=-t,b=vt(v-214,56)*(3.4*Yt(.142*v+2.9*Yt(a))+1.5*Xt(7*a-.046*v));e[0]-=Yt(a)*b,e[2]-=d*b+5*vt(v-172,62)}function Fl(e){const{box:t,sphere:a,cable:d,set:v,loft:b,put:l,high:i}=e;v("shell",1);const n=[[20,144,103,7],[23,163,116,6],[45,154,111,6],[57,151,108,5],[68,146,104,4],[87,139,101,3],[108,133,96,2],[128,129,94,1],[140,132,97],[152,129,94],[167,133,99],[192,137,103],[216,146,111,-3],[242,153,119,-8],[269,159,126,-13],[293,160,125,-12],[316,158,118,-8],[343,154,110,-3],[365,159,101,2],[387,170,95,4],[409,165,89,5],[426,145,82,6],[446,107,74],[460,76,60]],h=(r,y,x)=>{const c=vt(y-115,65)*Yt(4*x+y*.064);r[1]+=c*7,r[2]-=Xt(x)*c*3.5,Xt(x)>0&&(r[2]-=vt(y-278,59)*vt(Xo(r[0])-72,53)*13),r[2]-=vt(y-129,68)*Math.max(0,-Xt(x))*8};b("coat",n,2.25,i?48:28,h),b("web",[[401,93,84,6],[438,85,82,7],[448,69,66,7],[454,64,63,8],[458,70,65,9],[465,68,67,8],[471,61,62,10],[487,60,61,11],[491,59,60,10],[492,44,47,12]],1.7);for(let r=0;r<5;r++){const y=Array.from({length:25},(x,c)=>{const s=f0*c/24;return[-63*Yt(s),466+r*5+3*Yt(3*s+.52*r),10-63*Xt(s)]});d(r===1?"rim":"rubber",y,1.65,5,48)}const f=(r,y,x=0)=>{const c=(r-.5)*f0;return[-(96+9*y+x)*Yt(c),397+y*(107-39*Xt(c)-10*Xt(2*c))+Yt(5*c)*3*y,9-(104+y*10+x)*Xt(c)]};l("coat",Mt(64,10,f));for(const r of[.04,.84,.93,1])d(r===.84?"rim":r===.93?"orange":"rubber",Array.from({length:33},(y,x)=>f(x/32,r,1)),r===1?3.5:r===.93?1.25:1.9);function g(r){const y=n.filter(([x])=>x>=45&&x<=387).map(([x,c,s,o=0])=>{const u=-Math.asin(r/c),m=[r,x,o-(s+2)*Xt(u)];return h(m,x,u),m});return r?y.push([r,397,-91]):y.push([0,400,-98],[0,424,-104],[0,455,-108]),y}const p=g(0);d("rubber",p,8),d("alloy",p.map(([r,y,x])=>[r,y,x-6]),2.5),t("alloy",[0,446,-113],[10,17,6],2),t("body",[0,425,-115],[12,32,3],1);for(const r of[-1,1]){v("shell",1);for(let c=0;c<2;c++)d(c?"rubber":"rim",g(r*(22+c*3)),1.55);if(i)for(let c=0;c<p.length-1;c++){const[s,o]=[1,2].map(u=>(p[c][u]+p[c+1][u])*.5);t("rim",[r*8,s,o-1.5],[1.3,6,2])}for(let c=0;c<3;c++)t("tape",[r*(51+c*7),320-c*2,-129+c*2],[4,14,2],0,[.44,r*-.24,-.38]);t("web",[r*73,113,-76],[74,86,20],8,[.09,-r*.45,-r*.15]),t("rubber",[r*75,144,-86],[76,19,7],3,[.14,-r*.45,-r*.15]),t("copper",[r*54,144,-101],[19,3,3],1,[0,-r*.45,-r*.15]),v("rig",1);const y=[[r*113,68,-53],[r*101,178,-74],[r*90,287,-132],[r*112,382,-81],[r*131,425,-42],[r*131,434,33],[r*116,355,94],[r*102,170,81],[r*119,76,63]];for(let c=-3;c<=3;c++)d(c===0?"rubber":"web",y.map(([s,o,u])=>[s+c*5.4,o,u]),5.2);for(const c of[-1,1])d("rim",y.map(([s,o,u])=>[s+c*18.8,o,u-3]),1.1);for(const[c,s,o]of[[297,-131,.23],[213,-96,-.4]]){const u=r*(c===297?91:99);t("body",[u,c,s],[47,43,16],4,[o,0,.1*r]),t("alloy",[u,c,s-7],[42,34,6],2,[o,0,.1*r]),t("rubber",[u,c,s-11],[32,23,5],1,[o,0,.1*r]),t("web",[u,c,s-15],[34,12,5],1,[o,0,.1*r])}for(let c=0;c<4;c++)t("tape",[r*115,384+6*c,-87+3*c],[26,2,1],0,[.5,0,-r*.27]);const x=r<0?9:12;v("shell",x),b("coat",[[-314,31,38],[-276,53,56],[-250,61,57],[-236,54,57],[-207,56,58],[-171,56,61],[-151,59,64],[-109,61,67],[-68,66,72],[-21,70,82],[15,65,71,0,-5*r],[43,44,52,0,-13*r],[55,22,30,0,-24*r],[58,0,0,0,-31*r]],2.5,i?36:22,ql),b("orange",[[-149,65,68],[-120,67,69],[-65,71,77],[-19,75,86],[12,70,76,0,-3*r],[31,60,64,0,-10*r],[42,49,57,0,-14*r],[52,37,43,0,-21*r],[59,20,25,0,-30*r],[62,2,6,0,-37*r]],2.2),d("web",[[r*99,437,-14],[r*126,442,-13],[r*152,435,-11],[r*180,421,-10]].map(([c,s,o])=>[c-r*165,s-387,o]),5);for(let c=0;c<3;c++)d("rim",[[r*53,-180-10*c,-17],[r*54,-193-10*c,3],[r*55,-196-12*c,26]],1.2,4);b("web",[[-188,63,68],[-145,67,72]],1.4),b("tape",[[-176,66,70],[-156,68,73]],1.4);for(const c of[-1,1])d("rubber",[[-r*4,54,c*16],[r*43,23,c*40],[r*59,-46,c*52],[r*56,-143,c*43]],2.1);t("rubber",[r*73,-68,0],[9,85,67],4),t("web",[r*77,-68,0],[6,77,59],2);for(let c=0;c<3;c++)t("tape",[r*81,-58+c*12,0],[1,7,33],0,[.31,0,0]);if(t("orange",[r*81,-87,0],[2,3,41]),v("shell",x+1),b("coat",[[-245,39,41],[-218,43,40],[-205,46,47],[-177,47,48],[-141,49,53],[-111,54,57],[-83,55,59],[-56,55,58],[-39,54,57],[-21,51,54],[4,49,52],[25,39,41],[34,27,29]],2.5),b("rubber",[[-247,43,44],[-212,49,48],[-201,50,51]],1.2),t("web",[r*52,-103,-3],[16,124,73],7,[.02,0,-r*.05]),r===-1){t("body",[-60,-113,-5],[16,80,51],6),t("glass",[-70,-113,-5],[6,71,44],2);for(let c=0;c<7;c++)t(c<3?"lamp":"rim",[-74,-136+c*7,-9+c],[1,2,10+2*c])}v("gloves",x+2),b("web",[[-35,31,41],[-13,35,42],[5,34,36],[22,31,34]],1),d("rim",[[r*20,-24,-26],[r*27,-35,-11],[r*28,-36,15],[r*19,-37,33]],1.6,5),a("rubber",[0,-47,0],[29,61,47],[.11]),t("web",[r*21,-56,-2],[19,61,68],8);for(let c=0;c<4;c++){const s=-31+c*20,o=[66,71,67,55][c];d("rubber",[[r*6,-72,s],[r*10,-98,s],[r*2,-96-o*.47,s-3],[-19*r,-79-o,s-6]],9.4,8),a("coat",[r*26,-80,s],[11,17,10])}d("web",[[0,-24,-25],[-r*20,-61,-48],[-r*27,-96,-44]],14,9)}v("rig",1),t("web",[0,264,-148],[180,27,13],5),t("body",[15,264,-158],[62,35,17],4);for(const r of[-6,4,32,37])t("alloy",[r,264,-166],[3,21,3]);t("orange",[17,264,-168],[13,21,4],1);for(let r=0;r<6;r++)t("rim",[54+r*5,264,-156],[1,20,2]);v("pack",1),t("web",[0,255,112],[241,317,93],25),t("rubber",[0,258,159],[213,300,63],19),t("body",[0,266,189],[181,264,32],13),t("coat",[0,268,205],[164,245,14],5);for(const r of[-1,1]){t("alloy",[r*94,258,196],[10,239,15],4),t("web",[r*120,232,132],[46,151,74],10);for(let y=0;y<4;y++)t("rubber",[r*124,197+21*y,164],[41,11,11],3);for(let y=0;y<5;y++)a("alloy",[r*75,162+50*y,213],[3,3,3],[],9)}for(let r=0;r<9;r++)t("rubber",[0,164+r*10,214],[128,7,8],2),t("rim",[0,166+r*10,218],[121,1.5,3]);t("orange",[0,313,214],[131,93,9],3);for(const r of[14,28,39])t("web",[r,284,219.5],[3,18,2]);for(const r of[276,292])t("web",[21,r,219.5],[14,3,2]);for(let r=0;r<12;r++)t("alloy",[-44+8*r,334,228],[1,3,2]);t("rubber",[0,322,222],[116,49,10],4);for(let r=0;r<12;r++)t(r<7?"lamp":"body",[-44+8*r,321,228],[5,14,4]);for(let r=0;r<3;r++)t("tape",[-44+16*r,284,220],[9,18,2],0,[0,0,-.42]);for(let r=0;r<2;r++){const y=r*31+20;d("alloy",[[y,399,164],[y,423,164]],11,10),d(r?"red":"rubber",[[y,424,164],[y+13,468,150],[121+r*8,419,81],[149,419-r*7,57],[149,415,-48],[140,372,-83]],5,8);for(let x=0;x<4;x++)d("body",[[y,424+x*4,164],[y,426+x*4,164]],7,7)}d("rubber",[[-69,398,152],[-69,526,154]],5,8),d("body",[[-69,514,154],[-69,565,154]],3,8),d("copper",[[-69,552,154],[-69,557,154]],4,9)}function Rl(e){const{box:t,sphere:a,cable:d,set:v,loft:b,high:l}=e;v("pants",0),b("cloth",[[-103,53,55,11],[-95,99,78,13],[-85,149,105,13],[-73,174,119,14],[-56,183,126,14],[-37,184,128,13],[-12,181,127,11],[14,174,122,9],[37,165,117,7],[57,154,109,6],[70,140,99,5]],1.33,l?56:30,(i,n,h)=>{const f=Math.max(0,-Xt(h));i[2]+=f*vt(n+53,62)*(vt(Xo(i[0])-84,56)*13-vt(i[0],18)*8),i[1]-=f*vt(n+83,39)*vt(Xo(i[0])-86,52)*24}),b("web",[[12,176,124,8],[15,179,126,8],[48,163,118,6],[52,159,114,6]]),t("rubber",[0,32,-117],[63,36,12],4),t("alloy",[0,32,-125],[47,25,6],3),t("body",[0,32,-129],[34,14,4],2),t("orange",[0,32,-132],[21,4,3],1),d("web",[[0,-89,-88],[0,-66,-107],[0,-42,-115],[0,12,-117]],2.1,5);for(const i of[-1,1]){t("cloth",[i*75,33,-102],[13,49,8],2,[.12,-i*.4,0]),d("rim",[[i*53,12,-112],[i*109,-8,-93],[i*159,-32,-53]],1.45);const n=[[i*34,-10,138],[i*71,-8,138],[i*103,-12,127],[i*123,-19,114]];d("web",n,5.4),d("rim",n.map(([h,f,g])=>[h,f+4,g+3]),1.1)}for(const i of[-1,1]){const n=i===-1?3:6;v("pants",n),b("cloth",[[-471,46,52],[-445,60,65],[-422,61,67],[-401,64,71],[-372,68,74],[-347,66,73],[-307,71,78],[-244,73,84],[-182,79,94],[-138,86,101],[-112,90,108],[-81,91,114],[-54,90,114],[-27,84,102],[0,71,85],[27,51,64]],1.74,l?40:24,hs(i,!1));for(const h of[-1,1])d("web",[[i*82,-103,29*h],[i*79,-206,29*h],[i*64,-305,29*h],[i*55,-367,21*h]],1.8,5);t("cloth",[i*98,-197,9],[25,126,106],10);for(let h=0;h<2;h++)t("web",[i*112,-174,37-53*h],[9,53,15],3),t("alloy",[i*117,-191,37-53*h],[5,12,12],2);t("web",[i*80,-181,9],[40,155,114],13,[.05,0,.03]),t("rubber",[i*101,-131,10],[12,50,113],5);for(const h of[-23,39])t("rim",[i*106,-149,h],[7,16,17],2);d("web",[[i*42,-36,-88],[i*60,-187,-64],[i*47,-345,-59]],2),v("pants",n+1),b("cloth",[[-414,44,43],[-332,47,55],[-306,51,59],[-283,53,61],[-256,51,61],[-209,54,62],[-164,61,68],[-105,64,69],[-68,62,66],[-37,57,63],[0,61,64],[26,52,46]],2.4,l?40:24,hs(i,!0));for(const h of[-92,-232]){const f=h===-92?69:58;b("web",[[h-12,f,f+4,6],[h-9,f+2,f+6,6],[h+9,f+2,f+6,6],[h+12,f,f+4,6]]),t("body",[i*(f+2),h,14],[9,24,41],4),t("rim",[i*(f+7),h,7],[4,16,15],1)}d("rim",[[i*44,-138,-44],[i*42,-203,-39],[i*40,-249,-40],[i*44,-300,-38]],2),t("web",[0,-19,-55],[108,126,43],21),t("body",[0,-16,-75],[89,92,18],8);for(let h=-2;h<=2;h++)t("rubber",[0,-17+15*h,-85],[72-9*Xo(h),6,6],2);v("boots",n+2),b("rubber",[[-84,60,144,-64],[-73,67,146,-64],[-51,66,147,-64],[-33,65,138,-59],[-11,57,121,-47],[16,54,87,-20],[47,57,69,-3],[103,61,75,0],[116,60,68],[119,34,51]]),b("web",[[-54,67,147,-65],[-32,65,139,-60],[-12,60,124,-49],[24,54,81,-10],[87,62,77],[100,64,77]],1.3),b("rubber",[[-65,54,59,-146],[-59,61,68,-146],[-45,62,70,-145],[-34,59,66,-145],[-24,55,60,-142],[-18,51,56,-138],[-13,45,49,-129],[-10,34,37,-121],[-8,18,16,-113]],.8,l?36:20,(h,f,g)=>{h[0]-=i*3.5*Xt(g),h[1]+=Math.max(0,(-h[2]-162)*.104)});for(const h of[-1,1])d("rim",[[h*41,-13,-86],[h*47,-22,-126],[h*49,-27,-167],[h*31,-29,-197],[0,-29,-205]],1.45,5),d("web",[[h*38,8,-95],[h*54,-21,-99],[h*64,-38,-72],[h*56,-35,12],[h*56,25,26]],3.2,5);d("web",[[0,86,69],[0,127,78],[0,138,60],[0,110,52]],6.5,6);for(let h=0;h<11;h++)t("rubber",[0,-86,-187+24*h],[h===0||h===10?78:105,11,15],3,[0,.04*i,0]);for(let h=0;h<6;h++){const f=2+h*15,g=-105+Math.min(42,11*h);for(const p of[-1,1])a("alloy",[p*33,f,g],[5,5,5],[],10),d("rubber",[[p*33,f,g],[0,f+6,g-21],[-p*33,f+9,g+5]],3.2)}}}function N1(e,t){const a=new pe,d=new pe;for(const v of e.children){if(v.userData.finish!=="cloth")continue;const{position:b,normal:l}=v.geometry.attributes;for(let i=0;i<b.count;i++){const n=b.getX(i)+t,h=b.getY(i),f=b.getZ(i)-.01;if(h<-.132||h>.015)continue;const g=.78*_0.smoothstep(Math.abs(f),.046,.094)*(1-_0.smoothstep(Math.abs(h+.046),.036,.081));a.set(.5*n,.44*(h+.028),f).normalize(),d.fromBufferAttribute(l,i).lerp(a,g).normalize(),l.setXYZ(i,d.x,d.y,d.z)}}}async function Nl(e=1,t=!1,a=!1){const d=await new qs().loadAsync("./cover/skin.webp");d.colorSpace=na,d.anisotropy=8;const v=pc(fc(d),e,t);Ll(v),Fl(v),Rl(v),a&&(pr(v),ur(v));const b=v.finish(),l=b.bones;N1(l[0],0),N1(l[3],-nt.hip),N1(l[6],nt.hip);for(const f of[0,3]){for(const g of l[4+f].children)g.geometry.scale(.88,1,.915);for(const g of l[5+f].children)g.geometry.scale(.86,1,1);for(const g of l[9+f].children)g.geometry.scale(.835,1,.864);for(const g of l[10+f].children)g.geometry.scale(.862,1,.888);for(const g of l[11+f].children)g.userData.part==="gloves"&&g.geometry.scale(.96,1,.96)}const i=(...f)=>new pe(...f),n=i(0,-1,0);function h(f,g,p,r){const y=p.clone().sub(g);l[f].position.copy(g),l[f].scale.y=y.length()/r,l[f].quaternion.setFromUnitVectors(n,y.normalize())}l[0].position.y=l[1].position.y=nt.pelvis,l[2].position.set(0,nt.pelvis+nt.chin,-.009);for(const f of[-1,1]){const g=f<0?0:3,p=i(f*nt.hip,nt.pelvis,0),r=i(f*nt.stance,.0915,-.009+f*.015),y=Ft(p,r,i(f*.1,0,-1),nt.thigh,nt.shin);h(g+3,p,y,Tt.thigh),h(g+4,y,r,Tt.shin),l[g+5].position.copy(r),l[g+5].rotation.y=-f*.1;const x=i(f*nt.shoulder,nt.pelvis+nt.clavicle,-.007),c=x.clone().add(i(f*.062,-Math.sqrt(nt.upper**2-.062**2-.027**2),.027)),s=c.clone().add(i(f*.014,-Math.sqrt(nt.fore**2-.014**2-.069**2),-.069));h(g+9,x,c,Tt.upper),h(g+10,c,s,Tt.fore),l[g+11].position.copy(s),l[g+11].rotation.set(.18,-f*.1,.035*f)}return b.root.updateMatrixWorld(!0),b}async function Vl({mesh:e,mat:t}){const{root:a,materials:d}=await Nl(0,!0,!0),v=[[],[],[],[],[]];a.traverse(i=>{var w;if(!i.isMesh)return;const n=i.geometry,h=i.parent.userData.joint,f=n.attributes.position.count,g=i.material,{finish:p,part:r}=i.userData,y=p==="face"?1:g.map===d.orange.map?3:g.map?2:p==="lamp"?4:0,x=r==="support"||r==="pinch",c=x?r==="support"?19:20:p==="hair"||p==="silk"||p==="strand"?3:p==="skin"||p==="nail"||r==="face"&&p!=="copper"?2:g.metalness>0||p==="lamp"?4:1,s=new Float32Array(f*3),o=new Uint8Array(f*2),u=new Uint8Array(f).fill(y);for(let k=0;k<f;k++)if(g.color.toArray(s,k*3),o[k*2]=h,o[k*2+1]=c,x){const z=((w=n.attributes.color)==null?void 0:w.getX(k))??1;s[3*k]*=.69*z,s[3*k+1]*=.536*z,s[3*k+2]*=.455*z}else if((p==="skin"||p==="nail")&&(r==="hands"||r==="jersey")){const z=-n.attributes.position.getY(k),S=r==="hands"?_0.smoothstep(z,.018,.115):0,L=Math.abs(n.attributes.normal.getZ(k)),O=S*_0.smoothstep(L,.48,.96),V=S*Math.max(0,1-200*Math.min(Math.abs(z-.086),Math.abs(z-.108))),M=p==="nail"?1:.94-.3*O-.14*V;s[3*k]*=M*(.74-.04*S),s[3*k+1]*=M*(.67-.107*S),s[3*k+2]*=M*(.62-.095*S)}if(n.attributes.color){if(!x)for(let k=0;k<s.length;k++)s[k]*=n.attributes.color.array[k];n.deleteAttribute("color")}n.setAttribute("reflectance",new Bt(s,3)),n.setAttribute("jointKind",new Bt(o,2)),n.setAttribute("paintId",new Bt(u,1)),v[r==="gloves"?0:r==="shell"||r==="rig"||r==="pack"?1:r==="hands"||x?3:r==="jersey"?4:2].push(n)});const b=v.flat(),l=ko(b);if(!l)throw Error("Incompatible character streams");return l.userData.wardrobe=fr(v),l.setDrawRange(...l.userData.wardrobe.street),e.geometry=l,e.frustumCulled=!1,b.forEach(i=>i.dispose()),t.uniforms.fit.value.set(1,1,1),t.uniforms.complexion.value.set(1,1,1),Object.assign(t.uniforms,{skinPlate:{value:d.face.map},weaveMap:{value:d.coat.map},wearMap:{value:d.orange.map}}),t.defines.LAN_HERO=1,t.side=P0,t.needsUpdate=!0,l.index.count/3}const ge=(...e)=>new pe(...e),ua=()=>new Oe,da=ge(0,-1,0),a1=()=>new Kt,{sin:ce,cos:ke,PI:ct}=Math,Ve=(e,t=0,a=1)=>Math.min(a,Math.max(t,e)),ms={1:[1.015,.948,1.02],7:[.897,.924,.872],19:[.945,1.085,.871],21:[1.04,1.103,1.071],22:[1.055,.976,1.07],23:[.975,1.045,.987],25:[1.025,1.126,1.064],26:[1.015,1.084,1.029],27:[1.03,1.132,1.045],31:[.958,1.114,.902],33:[1.004,1.091,.981],34:[1.032,.957,1.029]},ei=new Set([2,4,5,22,23,26,27,30,32,33,34,35,36,39,40,41,43,45]),ha=[["21494b","263340","e2af42","b36d45","21191b"],["706748","342f2d","d8d5ad","a26240","171419"],["8d3932","282f3b","f9c96d","c07c59","1b1514"],["302c46","1f2429","3cd7d9","b57149","17212c"],["6b2346","201f32","5be1bd","ca8a67","2d1529"],["262637","2e333b","f85b86","a96343","201b25"],["bc8148","262928","ffe674","b66b44","191418"],["5f7283","2d302b","eff7e7","ad6b4c","251a19"],["18594a","453736","e6c08b","d08761","241716"]],$o={102:["a03d3b","2a3039","f5bb6b","c97d56","271619"],103:["eab54c","374f62","b33c39","da9565","231716"],104:["426d75","242f35","bad5c4","ab6949","30231f"],105:["715771","36424d","e3be95","b67959","9e9588"],35:["4d6768","243139","ffcd98","ca8a67","291c25"],36:["913f44","232936","c9e2d8","b57149","171719"],86:["683c4d","1c2931","f1949a","bb7255","1a0d11"],87:["2c514d","1b2425","6de6c7","be7648","1b1916"],88:["1e2429","1b1e28","d93729","cc865c","271c18"],89:["78503a","343534","fcbd49","bd784d","241718"],90:["305663","233441","97ffdb","d99871","171315"],91:["323643","272329","f12828","9c5f47","1c1316"],93:["27252b","291c1b","ff69a6","b67c5d","5b112f"],1:ha[1],60:["595a7b","292e3e","f6dda3","b76843","281821"],61:["376156","222635","c7e8df","a46646","241817"],62:["a5493b","452834","e8ab65","c68757","231718"],63:["7a664d","212b32","e8bd72","9b6041","161419"],80:["334065","202d43","d0aa61","ad7758","282023"],81:["934738","342839","decab5","9e6046","211e1d"],82:["d9c794","634549","4c7989","c27b56","2a1919"],83:["1b5667","233543","ffe9a9","955638","181420"],84:["926031","34363a","d8f5ef","995739","282220"],85:["234460","242839","cef1d1","b3704a","26191d"],55:["d3d7bf","32454e","619b88","b17456","373735"],56:["4d746c","2f373c","d6a862","af6644","261619"],57:["44568b","232a32","8ed1cc","ba7955","191715"],41:["416067","31303b","e6ce91","aa6648","201716"],42:["77634d","2b302e","e08d3b","986145","2d201d"],43:["692838","32232e","d8a956","bd7959","21191a"],44:["276378","243445","c5dfa6","a06443","1a1513"],45:["9a482b","402e23","d8bd7c","aa6741","261e1c"],46:["3b5746","333130","d09743","ab6c45","261d1c"],19:["87aca2","759b99","eed6b4","c89070","655c56"],20:["97bac3","232737","f8f1e4","b17352","211d19"],21:["3e5662","283445","fbc85d","a96948","777168"],22:["ce6b2b","26344c","eeeac8","b67d57","211a17"],23:["398481","1e494a","e7f9ec","ca8765","312522"],24:["785143","373639","e6b572","c47d55","221a19"],25:["e28433","343843","f4e6b9","b0805c","3e3530"],26:["303b40","394248","dd5448","a56545","221d17"],27:["324a53","243138","bfa382","955637","453b32"],28:["667a71","293533","f7ce80","bc8256","28201a"],29:["7d3831","423d3a","f7b141","ac6a43","191714"],30:["2e5356","293337","ec6856","ba805b","2e1d19"],31:["663f67","331f2b","fccf8a","c38864","958779"],32:["b0d6d3","609591","d9faef","d69667","241b17"],33:["8f2d31","35302d","ffdca7","b97450","231b17"]};function vs(e,t,a=!1,d=!1){const v=!!Pn(t).seat,b=t>=60&&t<=73,l=t>=102||b||t>=74&&t<=82||[4,11,13,14,16,18,20,31,35,36,37,38,39,40].includes(t),i=[19,21,27,31,105].includes(t),n=t===19,h=t===33,f=t===23||t===32||t===55,g=l||f||n||h||[20,24,28,31].includes(t),[p,r,y,x,c]=$o[t]||ha[e],s=t===55?!1:e%2===0,o=t===23||t===57||t<19&&[0,2,3,5,6,8].includes(e),u=t&&t!==103&&t!==7?al(Ks(t,s)):x,m="392b24",w="1d1e22",k="c09462",z="11141b",S=[],L=[],O=[],V=[];let M=0;function I(T,A){return A!==1&&A!==13?A:A+(T===p?32:T===r?64:T===y?96:0)}function D(T,A,U,R=3){if(a)return;R=I(T,R);const $=5,ae=new ft(R>=32?16777215:"#"+T),te=S.length/3;let ee=ge(1,0,0);for(let Z=0;Z<A.length;Z++){const se=ge(...A[Z]),ie=ge(...A[Math.min(A.length-1,Z+1)]).sub(ge(...A[Math.max(0,Z-1)])).normalize();Math.abs(ie.dot(ee))>.99&&ee.set(0,0,1);const re=ge().crossVectors(ie,ee).normalize();ee.crossVectors(re,ie).normalize();for(let oe=0;oe<$;oe++){const he=oe*2*ct/$,ve=U[Z],ye=se.clone().addScaledVector(ee,ke(he)*ve).addScaledVector(re,ce(he)*ve*.84);W(ye.x,ye.y,ye.z,ae,R,.85+.12*ke(he));const je=te+Z*$+oe,be=te+Z*$+(oe+1)%$;Z&&L.push(je-$,be-$,je,be-$,be,je)}}}function W(T,A,U,R,$,ae=1){S.push(T,A,U),O.push(R.r*ae,R.g*ae,R.b*ae),V.push(M,$)}function B(T,A,U=1,R=12,$=null,ae=!0,te=null){a&&(R=Math.min(R,U===18?22:M===2?12:9)),U=I(T,U);const ee=new ft(U>=32?16777215:"#"+T),Z=S.length/3;for(let ie=0;ie<A.length;ie++){let[re,oe,he,ve=0,ye=0,je=1]=A[ie];for(let be=0;be<R;be++){const Ie=be/R*ct*2,Xe=ce(Ie),He=ke(Ie),Ut=[ye+Xe*oe,re,ve-He*he];$&&$(Ut,Xe,He,ie),W(...Ut,ee,U,te?je*te(re,Xe,He):je);let De=Z+ie*R+be,u0=Z+ie*R+(be+1)%R;ie&&L.push(De-R,De,u0,u0,u0-R,De-R)}}if(!ae)return;const se=Z+R*(A.length-1);for(let ie=1;ie<R-1;ie++)L.push(Z,Z+ie,Z+ie+1,se,se+ie+1,se+ie)}function q(T,A,U,R,$,ae,te,ee=1,Z=10,se=6){if(a){if(Math.max($,ae,te)<.017)return;se=Math.min(4,se),Z=Math.min(7,Z)}const ie=[];for(let re=0;re<=se;re++){let oe=ct*(re/se-.5);ie.push([U+ae*ce(oe),$*ke(oe),te*ke(oe),R,A,.89+.11*ce(oe)])}B(T,ie,ee,Z)}function F(T,A,U){U=I(T,U);const R=new ft(U>=32?16777215:"#"+T),$=A.attributes.position,ae=A.index.array,te=S.length/3;for(let ee=0;ee<$.count;ee++)W($.getX(ee),$.getY(ee),$.getZ(ee),R,U);for(let ee of ae)L.push(te+ee);A.dispose()}function E(T,A,U,R,$,ae,te,ee=1,Z=0,se=0,ie=0){a&&Math.min($,ae,te)<.012||F(T,new xt($,ae,te).rotateX(Z).rotateY(se).rotateZ(ie).translate(A,U,R),ee)}function G(T,A,U,R,$=1,ae=6){if(a&&R<.007&&$!==16&&$!==8)return;let te=ge(...U).sub(ge(...A)),ee=ge(...A).lerp(ge(...U),.5);te.lengthSq()<1e-9||F(T,new ot(R,R,te.length(),a?4:ae,1,!0).applyQuaternion(a1().setFromUnitVectors(da,te.normalize())).translate(...ee),$)}function Q(T,A,U,R=1){for(let $=1;$<A.length;$++)G(T,A[$-1],A[$],U,R)}if(d){M=2;const T=t===0?"ef9824":{17:"b84224",18:"f0b542",39:"a5d2cf",40:"365965"}[t]||y;B(T,[[.111,.118,.135,.013],[.152,.125,.143,.01],[.195,.114,.132,.012],[.229,.089,.107,.014],[.252,.056,.065,.016],[.26,.012,.015,.017]],4,28,(U,R,$,ae)=>{ae<3&&(U[1]-=(1-ae*.33)*(.068-.091*Math.max(0,$)))});const A=(U,R,$)=>{U[1]+=.091*Math.max(0,$)};B(z,[[.036,.116,.137,.012],[.049,.121,.139,.012]],4,28,A),B("fce19e",[[.054,.122,.14,.012],[.062,.123,.141,.012]],5,28,A),B("172837",[[.073,.105,.127,-.006],[.094,.115,.139,-.007],[.141,.116,.14,-.008]],4,28,(U,R,$)=>{$<0&&(U[2]=.004)}),q(z,0,.151,-.113,.115,.01,.061,4,26,6);for(const U of[-1,1])q(z,U*.118,.103,.002,.012,.027,.028,4),q(k,U*.126,.103,.002,.009,.018,.018,5),G(z,[U*.094,.071,0],[U*.071,-.014,-.042],.009,4),G("ffe7be",[U*.038,.115,.147],[U*.016,.115,.153],.008,5);if(E(z,0,.117,.155,.104,.033,.015,4),E("ff3514",0,.117,.164,.08,.013,.013,6),!t){for(const U of[-1,1])M=U<0?11:14,ts(U,!1,29,{ell:q,line:G});return ne()}M=0}const P=t===7||t===103,C=s&&!P,Y=C?.13:P?.142:.149,_=C?.151:P?.149:.17;B(r,[[-.107,.061,.064,.008],[-.094,.132,.096,.014],[-.067,.17,.119,.014],[-.034,.176,.124,.011],[.008,.171,.121,.007],[.036,.16,.109],[.095,.14,.094]],1,18,(T,A,U)=>{const R=Math.exp(-(((T[1]+.049)/.053)**2));T[0]+=A*(C?.004:.001)*R,U<0&&(T[2]-=U*R*(.004+.009*Math.sin(2.8*A)**2))}),M=1;const X=l&&!f&&(e===4||e===5||e===7||e===8),K=l&&!X||f,j={pos:S,idx:L,point:W,panel:I,form:B,ribbon:D,ell:q,box:E},N=S.length,H=(T,A,U)=>{const R=Ve((T[1]-.385)/.085);T[1]-=(.006+.015*U+.001*A)*R*R*(3-2*R),T[2]-=.003*U*U*R};B(p,[[g?-.021:.021,g?.181:.159,g?.135:.109,.007,0,.66],[g?-.012:.028,g?.183:.161,g?.137:.112,.008],[g?.003:.035,g?.181:.162,g?.133:.112,.007],[g?.019:.042,g?.176:.161,g?.127:.113],[.049,.16,.114],[.059,.159,.115,0,0,.76],[.072,.16,.116],[.086,Y+.016,.108],[.102,Y+.009,.108],[.113,Y+.004,.106,0,0,.81],[.128,Y+.008,.108],[.151,Y,.105],[.166,Y,.105],[.185,Y+.007,.111],[.211,Y+.012,.11],[.242,_-.005,.116,-.003],[.272,_+.003,.12,-.006],[.302,_+.008,.125,-.008],[.328,_+.009,.127,-.005],[.358,_+.012,.117],[.382,_+.017,.107],[.399,_+.016,.102],[.413,_+.01,.098],[.428,_+.006,.091],[.44,_-.011,.087],[.457,.121,.077],[.472,.089,.069],[.479,.071,.061]],1,32,(T,A,U,R)=>{if((X||K)&&T[1]>.385){H(T,A,U);return}const $=(T[1]-.168)/.147,ae=Math.exp(-$*$),te=ce(10*A+1.1*U+T[1]*32)*.004+ke(18*A-8*U+T[1]*21)*.002,Z=Math.exp(-(((T[1]-.125)/.079)**2))*.005*ce(125*T[1]+6*A+3*U+ce(43*T[1]));if(T[0]+=A*Z,T[2]-=U*Z,g){const ie=1-Ve((T[1]-.015)/.105);T[0]*=1+.056*ie,T[2]-=U*ie*(.012+.023*A*A)}T[1]+=ae*(.008*A*ce(R*.887)+.006*ce(A*5+R*.45)),T[2]-=U*(te+.0025*ce(R*2.36))*ae,T[0]+=A*te*.48;const se=Math.exp(-(((T[1]-.315)/.079)**2))*Math.abs(A)**4;T[2]+=se*(.007+.003*ke(155*T[1]+4*A)),T[0]-=se*A*(.014+.004*ce(113*T[1]-3*A)),C&&(T[2]+=.009*U*Math.exp(-(((T[1]-.147)/.075)**2)),U>0&&(T[2]-=.015*Math.exp(-(((T[1]-.284)/.055)**2+((Math.abs(T[0])-.067)/.052)**2))))}),g||B(w,[[.014,.182,.13,.005],[.057,.17,.123,.003]],4,20),X?(B(y,[[.46,.112,.074,0,0,.59],[.463,.112,.078,0,0,.9],[.466,.107,.077],[.47,.098,.075],[.475,.088,.071],[.479,.077,.067],[.48,.069,.062,0,0,.72],[.476,.062,.057,0,0,.52]],1,32,H,!1),a||B(p,[[.464,.111,.078],[.4655,.1085,.0778]],1,32,H,!1)):K?Cc(j,N,{coat:p,trim:y,fitted:C,neckline:H,far:a}):(B(p,[[.422,.101,.086],[.47,.094,.081],[.495,.085,.078],[.495,.063,.055],[.491,.049,.041]],1,20,null,!1),B(y,[[.481,.091,.081],[.488,.089,.08]],1,20,null,!1)),g||E(k,0,.044,-.121,.068,.042,.011,5),!n&&!l&&!f&&Ec(j,N,{coat:p,trim:y,trouser:r,pack:e===1||!e,far:a});for(const T of[-1,1])g||(E(m,T*.15,.025,.013,.067,.104,.091,4),E(k,T*.15,.027,-.035,.033,.015,.013,5));if(!e||e===1){const T=(A,U,R,$,ae,te)=>{const ee=[[-1,.69],[-.955,.861],[-.83,.95],[-.56,.99],[.04,1],[.47,.99],[.743,.976],[.911,.91],[.976,.76],[1,.54]];B(A,ee.map(([Z,se])=>[R+Z*ae,$*se,te*se,U,0,.84+.16*Z]),1,28,(Z,se,ie,re)=>{Z[0]=$*ee[re][1]*Math.sign(se)*Math.pow(Math.abs(se),.46),Z[2]=U-te*ee[re][1]*Math.sign(ie)*Math.pow(Math.abs(ie),.53),Z[1]+=.004*ce(se*4+re)+.002*ie})};T("343229",.153,.219,.144,.19,.084),T("57442f",.221,.196,.122,.119,.055),T(p,.219,.335,.138,.049,.048);for(const A of[-1,1])Q("2b2520",[[A*.094,.082,.24],[A*.118,.113,.245],[A*.119,.272,.249],[A*.099,.309,.242]],.004,4),Q("88745a",[[A*.096,.034,.196],[A*.134,.073,.195],[A*.144,.272,.188],[A*.136,.375,.19],[A*.095,.401,.184]],.0032,1),E("231e1b",A*.073,.31,.267,.022,.057,.014,4),E("997b52",A*.073,.287,.274,.024,.016,.008,5);for(let A of[-1,1])Q(w,[[A*.1,.27,.181],[A*.106,.392,.134],[A*.125,.45,.024],[A*.113,.438,-.021]],.013,4),E(k,A*.103,.266,.264,.033,.034,.012,5),E(w,A*.103,.176,.264,.022,.142,.01,4);E(z,0,.209,.278,.149,.077,.009,4);for(let A=0;A<3;A++)E(A===0?y:"72e1cb",-.029+A*.032,.218,.286,.017,.039-A*.009,.008,6);for(let A=0;A<7;A++)E("807765",-.041+A*.014,.129,.274,.006,.017,.006,5);G(z,[.119,.39,.161],[.13,.55,.18],.004,4)}if(g&&(e===2||e===8)&&!n&&!h&&!f&&!X){const T=v?-.028:t===18?-.057:-.084,A=(U,R,$)=>{U[2]-=$*(.013+.029*R*R)+.003*ke(17*R),U[1]+=.009*R+.018*Math.abs(R)**7};B(p,[[T,.192,.149,.009],[T+.026,.189,.143,.008],[-.018,.179,.136],[.03,.167,.123]],1,28,A),B(y,[[T+.006,.193,.152,.008],[T+.012,.193,.151,.008]],1,28,A)}if((e===4||e===6)&&t<19&&(Q("432819",[[-.146,.09,-.08],[-.024,.248,-.14],[.054,.336,-.138],[.125,.434,-.074],[.121,.452,.022],[-.11,.084,.097]],.014,4),E("3e2c23",-.16,.058,-.058,.132,.147,.078,4,0,.48,-.16),E(k,-.182,.061,-.096,.04,.032,.014,5)),e===0){for(let T of[-1,1]){G("665539",[T*.143,.121,.163],[T*.143,.278,.163],.032,4,14);for(let A=0;A<6;A++)G(A%2?"352b1c":"8c6c45",[T*.143,.145+.013*A,.163],[T*.143,.152+.013*A,.163],.034,4,12);G(y,[T*.142,.274,.163],[T*.142,.287,.163],.028,5,12);for(let A=0;A<9;A++)E("cab382",T*.072,.12+.014*A,.263,.003,.007,.002)}for(let T=0;T<4;T++)Q(T%2?"2e2722":"70482c",[[-.112,.366,.2],[-.069,.354-.012*T,.266],[.05,.332-.012*T,.265],[.11,.354,.218]],.0045,4)}if(B(u,[[.418,.09,.072,.002,0,.52],[.456,.076,.066,.007,0,.64],[.485,.063,.059,.011,0,.79],[.511,s?.052:.058,.052,.012],[.543,s?.048:.054,.053,.012,0,.84],[.567,.052,.057,.014,0,.75],[.588,.051,.055,.017,0,.66],[.614,.048,.051,.016,0,.54],[.642,.042,.034,.015,0,.49]],2,22,(T,A,U,R)=>{R>=2&&(T[2]-=.00165*U*Math.cos(7*A+T[1]*8))}),M=2,t!==103&&t!==7){const T=vl(t,s,i,a);B(u,T.rows,18,124,T.sculpt,!0,T.shade);for(const A of[-1,1])bl(A,u,B,a),s&&(q(k,.079*A,.064,-.004,.003,.005,.004,5),e>0&&!n&&!f&&(G(k,[.079*A,.064,0],[.081*A,.032,0],94e-5,5),q(y,.081*A,.032,0,.003,.006,.003,5)))}else{const T=(s?.059:.065)+.005*ce(t*4.13),A=[[.001,.019,.027,-.047],[.005,.032,.045,-.039],[.023,T-.008,.063,-.024],[.042,T,.076,-.014],[.057,.066,.083,-.006],[.074,.073,.089,-.001],[.088,.078,.095,.002],[.105,.077,.094,.002],[.122,.079,.097,.001],[.142,.08,.096,.002],[.171,.077,.086,.004],[.2,.059,.066],[.214,.035,.038],[.22,.009,.01]],U=[];for(let R=0;R<A.length-1;R++)for(let $=0;$<3;$+=a?3:1)U.push(A[R].map((ae,te)=>ae+((A[R+1][te]??0)-ae)*$/3));B(u,U,2,52,(R,$,ae)=>{if(ae<.1)return;const te=Math.abs(R[0]),ee=R[1],Z=(se,ie,re,oe)=>Math.exp(-(((te-se)/re)**2+((ee-ie)/oe)**2));R[2]+=.009*Z(.031,.104,.018,.012)-.006*Z(.045,.079,.019,.018)-.003*Z(.031,.12,.025,.008)-.003*Z(.014,.047,.02,.016)-.005*Z(.005,.022,.024,.011)+.002*Z(.025,.056,.005,.009),R[0]*=1+(.069*ce(t*2.975)+(h?.068:0))*Z(.045,.063,.04,.038),R[2]-=.0036*ke(t*2.33)*Z(.047,.072,.02,.023),R[2]-=.004*Z(0,.088,.012,.02)+.002*Z(.014,.066,.011,.008),R[2]+=.0017*Z(0,.059,.0026,.0048)+.0023*Z(.008,.034,.016,.0034),R[2]-=.0027*Z(.022,.067,.005,.013)+.0018*Z(.024,.054,.011,.013),i&&(R[2]+=.0023*Z(.032,.09,.023,.004)+.0021*Z(.023,.057,.0037,.014)),h&&(R[2]-=.0032*Z(.032,.054,.016,.013))}),B(u,[[.065,.006,.008,-.091],[.069,.011,.012,-.093],[.075,.012,.016,-.094],[.081,.009,.014,-.094],[.091,.007,.011,-.092],[.104,.0065,.008,-.092],[.123,.01,.007,-.092]],2,18);for(let R of[-1,1]){let ee=function(){return i?"766354":"513126"};q(u,.077*R,.084,.003,.013,.026,.018,2),q("8f503b",.088*R,.082,.002,.005,.015,.009,2),D(u,[[R*.085,.062,.004],[R*.089,.077,.017],[R*.09,.095,.018],[R*.086,.107,.011],[R*.081,.106,-.004],[R*.08,.095,-.01]],[.0026,.0024,.003,.0031,.0024,.0012],2),D(u,[[R*.088,.068,.002],[R*.091,.084,.01],[R*.086,.094,.002]],[.0012,.0025,.0014],2),D(u,[[R*.004,.068,-.099],[R*.004,.061,-.097],[R*.0065,.049,-.096]],[.0011,.0016,.001],2),q(u,.011*R,.073,-.092,.006,.006,.008,2),q("57291d",R*.009,.068,-.099,.004,.0019,.0028,4);let $=[],ae=[],te=[];for(let Z=0;Z<=12;Z+=a?3:1){const se=Z/12,ie=ce(se*ct),re=.0165+.029*se,oe=.101+.004*se,he=-.092+.015*se-.004*ie;$.push([re*R,oe+.0055*ie,he-.001]),ae.push([re*R,oe-.0046*ie,he]),Z%2===0&&te.push([R*(re+.004*se),.119+.0053*ie+.001*R,-.097+.017*se])}B("ded0ba",[[-1,0],[-.7,0],[0,0],[.7,0],[1,0]].map(([Z])=>[.103+Z*.005,.0149,.005,-.084,.031*R]),7,24,(Z,se,ie,re)=>{const oe=(se*R+1)*.5;Z[2]=-.092+.015*oe-.004*ce(oe*ct)-.0014*ie,Z[1]=.101+.004*oe+.0025*(re-2)*Math.max(0,ce(oe*ct))}),Q(c,$,.00134,8),Q("915343",ae,93e-5,12);for(let Z=1;Z<te.length;Z++){const se=(s?.00245:.00322)*(1-.64*((Z-1)/5)**2);G(c,te[Z-1],te[Z],se,3)}if(Q(i?"8d5b49":"995743",$.slice(1,-1).map(([Z,se,ie])=>[Z,se+.0031,ie+46e-5]),59e-5,12),!a)for(let Z=1;Z<12;Z++){const[se,ie,re]=te[Math.floor(Z/2)];D(Z%4?c:ee(),[[se,ie-.0013,re],[se+R*.002,ie+1e-4,re-.002],[se+R*.0045,ie+.0023,re-.002]],[45e-5,71e-5,8e-5],3)}if(!a)for(let Z=3;Z<12;Z+=2){let[se,ie,re]=$[Z];G(c,[se,ie,re],[se+.0016*R,ie+.0025,re-.0018],52e-5,8)}s&&(q(k,.079*R,.058,-.004,.004,.008,.004,5),e>0&&!n&&!f&&(G(k,[.079*R,.059,0],[.081*R,.026,0],.0013,5),q(y,.081*R,.025,0,.004,.007,.004,5)))}if(q("351a18",0,.043,-.095,.02,.0034,.0021,11,18),a)q("904a42",0,.042,-.094,.02,.004,.0034,10,12);else{const R=.021+.0018*ce(t*4.2);for(const $ of[!0,!1]){const ae=[],te=[];for(let ee=-9;ee<=9;ee++){const Z=ee/9,se=Math.abs(Z),ie=1-se*se,re=$?.0021*ie+.0016*Math.exp(-((se-.32)**2)/.045):-.0031*ie;ae.push([R*Z,.0439+re+7e-4*se,-.0908-.0057*ie]),te.push(($?.00235:.00336)*Math.pow(ie,.64)+3e-4)}D($?s?"914039":"7e4034":s?"b45d55":"a65b48",ae,te,$?9:10)}for(let $=-3;$<=3;$++)E("d9b9a1",$*.00325,.042+16e-5*Math.abs($),-.0971+24e-5*$*$,.00314,.002,6e-4,15)}}if(!d){gl({who:t,female:s,aged:i,far:a,hair:c,form:B,ribbon:D});const T=i?"968979":e===4?"472338":e===8?"4b3020":"352825";if(s){if(e===0||e===6||e===2||h||f||i){const A=e===6?.205:.151;q(c,0,A,.107,.062,.061,.062,3,18,9);for(let U=0;U<13;U++){const R=U*ct*2/13;Q(U%4?c:T,[[.04*ce(R),A+.044*ke(R),.097],[.063*ce(R),A+.061*ke(R),.126],[.045*ce(R+.49),A+.044*ke(R+.49),.156],[.008*ce(R),A+.011*ke(R),.169]],.007,3)}G(y,[-.052,A-.039,.104],[.06,A+.008,.145],.004,5)}e!==6&&!i&&!f&&!h&&xl({id:e,who:t,hair:c,strand:T,far:a,form:B,ribbon:D})}}if(o&&!d){const T=[];for(let R=0;R<=20;R++){let $=ct*R/20;T.push([.094*ke($),.113+.129*ce($),.006])}Q(z,T,a?.007:.0046,4);const A=t%3===0?"c39967":t%3===1?"9caeb6":"be7852",U=t%3===0?"62fadb":t%3===1?"88dcff":"ffc16e";for(const R of[-1,1]){if(q(z,R*.092,.099,-.008,.015,.029,.028,4,a?8:18),a){q(A,R*.104,.099,-.008,.005,.021,.021,5,8);continue}const $=(te,ee,Z,se,ie)=>F(te,new ot(Z,Z,se,32).rotateZ(Math.PI/2).translate(R*ee,.099,-.008),ie),ae=(te,ee,Z,se,ie,re=0,oe=ct*2)=>{const he=new S0(Z,se,5,Math.max(6,Math.ceil(36*oe/(2*ct))),oe);F(te,he.rotateZ(re).rotateY(R*ct/2).translate(R*ee,.099,-.008),ie)};$("20252a",.104,.023,.008,4),ae(A,.107,.0213,.0017,29),$("0b151c",.109,.0204,.003,4),ae("8d9393",.1106,.0176,55e-5,29),$("141c22",.111,.0157,.0016,30),ae(U,.1119,.0123,64e-5,6,.44,ct*1.24),ae(A,.1119,.0123,57e-5,29,4.5,1.88);for(let te=-2;te<=2;te++){const ee=.0022+.0019*(2-Math.abs(te));E(te===2?A:U,R*.112,.099,-.008+te*.0028,65e-5,ee*2,.0013,te===2?29:6)}for(let te=0;te<3;te++){const ee=ct*(.15+te*2/3);q(A,R*.111,.099+Math.cos(ee)*.019,-.008+Math.sin(ee)*.019,.001,.0011,.0011,29,7,4)}for(let te=0;te<2;te++)Q(te?A:z,[[R*.102,.111,-.021],[R*.092,.119+te*.005,-.038],[R*.077,.116+te*.005,-.055]],te?.0012:.0023,te?29:4),E(A,R*.078,.116+te*.005,-.055,.003,.003,.006,29);for(let te=0;te<3;te++)E(te===2?A:"465458",R*(.093-te*.001),.131+.005*te,.003,.012,.0036,.012,29)}Q(w,[[.09,.071,.01],[.094,.053,.089],[.043,-.077,.098],[.042,-.137,.152]],.004,4)}function J(T,A,U){for(let R=T;R<S.length;R+=3)S[R]*=A,S[R+2]*=U}for(let T=0;T<2;T++){const A=T*2-1;if(M=3+T*3,!n){const ee=S.length,Z=[[-.843,.056,.066],[-.829,.064,.067],[-.796,.064,.067],[-.774,.058,.061],[-.756,.062,.065],[-.72,.062,.067],[-.687,.063,.064],[-.65,.066,.073,.005],[-.612,.07,.079,.011],[-.57,.073,.077,.011],[-.539,.071,.072,.006],[-.517,.069,.068],[-.49,.063,.067],[-.473,.069,.069],[-.45,.068,.074,-.002],[-.433,.068,.076,-.004],[-.414,.072,.073,-.003],[-.39,.069,.072],[-.36,.073,.076],[-.337,.071,.079],[-.298,.076,.085],[-.254,.081,.093],[-.207,.083,.098],[-.163,.087,.103],[-.112,.089,.112],[-.076,.092,.114],[-.021,.088,.099],[.038,.074,.084]],se=a?[0,1,3,5,7,9,11,12,14,15,16,18,20,22,24,25,26,27]:null;B(r,a?se.map(re=>Z[re]):Z,13,20,(re,oe,he,ve)=>{a&&(ve=se[ve]);const ye=ce(ve*1.31+oe*6+he*4),je=ve<6||ve>=11&&ve<20?1:.38,be=-re[1],Ie=Math.exp(-(((be-.248)/.107)**2)),Xe=Math.exp(-(((be-.576)/.069)**2));re[1]+=.008*ye*je,re[2]+=.003*je*ce(11*oe+ve),re[0]+=.002*ye,re[0]+=A*(Ie*.004-Xe*.003)+.005*Ie*oe,re[2]+=.009*Xe-.006*Ie,be>.49&&(re[0]*=.971),be<.075&&(re[2]*=.93)}),g||(E("394444",.075*A,-.234,0,.036,.152,.126),E(r,.092*A,-.179,0,.018,.032,.122),E(y,.104*A,-.173,-.002,.007,.008,.094),B(w,[[-.487,.058,.068,-.009],[-.465,.07,.078,-.009],[-.432,.071,.082,-.009],[-.394,.071,.079,-.009],[-.379,.059,.067,-.009]],13,18)),M++,g||B(y,[[-.258,.069,.077,.005],[-.246,.07,.079,.005]],1,18);for(let re=ee;re<S.length;re+=3){const oe=V[2*(re/3)]===M,he=-S[re+1]+(oe?Tt.thigh:0),ve=Ve((he-.135)/.26),ye=Ve((he-.62)/.18);S[re]*=1-ve*(C?.145:P?.082:.065)-.043*ye,S[re+2]*=1-ve*(C?.088:.04)-.024*ye}M++;const ie=S.length;if(l)Uc(j,{trouser:r,trim:y,far:a,side:A});else{B(w,[[-.09,.061,.137,-.066],[-.08,.066,.142,-.067],[-.059,.065,.144,-.067],[-.054,.061,.139,-.067]],4,20),B(m,[[-.06,.064,.139,-.066],[-.038,.064,.139,-.066],[-.012,.062,.127,-.055],[.014,.052,.097,-.032],[.044,.055,.077,-.011],[.108,.061,.072],[.132,.058,.069]],4,20),q("292726",0,-.035,-.139,.056,.043,.066,4,14),B(w,[[.099,.064,.078],[.136,.063,.074]],4,16);for(let re=0;re<6;re++){let oe=.01+re*.017,he=-.119+.009*re;for(let ve of[-1,1])G("9a8e6d",[ve*.026,oe,he],[-ve*.026,oe+.014,he+.006],.0028,1),q(k,ve*.026,oe,he,.004,.005,.004,5,6,4)}for(let re=0;re<6;re++)E(z,0,-.085,-.16+re*.035,.102,.009,.021,4)}J(ie,C?.86:P?.88:.94,1)}M=9+T*3;const U=S.length,R=ei.has(t)||b&&e!==3&&e!==6||t>=74&&t<=79,$=[[-.164,.061,.067],[-.145,.064,.068],[-.122,.068,.073],[-.094,.073,.078],[-.073,.076,.082],[-.048,.077,.084],[-.025,.07,.077,0,-A*.003],[-.003,.071,.077,0,-A*.006],[.016,.06,.069,0,-A*.012],[.036,.051,.056,0,-A*.021],[.049,.042,.043,0,-A*.034],[.059,.012,.016,0,-A*.041]],ae=[[-.521,.038,.039],[-.492,.041,.043],[-.472,.043,.044],[-.458,.041,.042],[-.443,.046,.048],[-.421,.046,.049],[-.403,.051,.052],[-.374,.054,.056],[-.351,.056,.057],[-.332,.055,.057],[-.317,.056,.056],[-.307,.051,.054],[-.296,.055,.055],[-.286,.053,.054],[-.274,.055,.057],[-.263,.054,.056],[-.245,.058,.061],[-.233,.055,.058],[-.216,.058,.063],[-.201,.058,.061],[-.18,.063,.067]],te=(ee,Z,se,ie)=>{const re=.46+.54*ce(ee[1]*25)*ce(ee[1]*25),oe=4*Z+3*se+1.57*ie;ee[1]+=.0053*re*ce(oe),ee[0]+=.0028*re*Z*ce(oe*1.41);const he=Math.exp(-(((ee[1]+.166)/.071)**2)),ve=Math.exp(-(((ee[1]+.249)/.067)**2)),ye=Ve((ee[1]+.092)/.145);ee[0]-=A*.009*ye,ee[1]-=.007*ye*Z*A,ee[0]+=Z*(.0035*ve-.004*ce(39*ee[1]+3*Z+5*se)*he),ee[2]+=.0032*re*ke(11*Z+5*se+ie)-.003*he,ee[1]+=.005*Z*he,ee[0]+=ve*Z*.0037*ce(174*ee[1]+3*se),ee[2]+=ve*se*.0042*ke(174*ee[1]+5*Z)};if(!a&&(Q(r,[[-A*.016,.037,-.026],[A*.023,.014,-.034],[A*.064,-.05,-.038],[A*.056,-.12,-.036],[A*.047,-.167,-.033]],.0016),R))for(let ee=0;ee<10;ee++){const Z=se=>[.065*Math.sin(se),-.18,-.068*Math.cos(se)];G(y,Z(ee*.627),Z(ee*.627+.41),.001,1,4)}if(R?(B(u,[[-.544,.002,.002],[-.54,.014,.015],[-.533,.022,.023],[-.524,.025,.027],[-.516,.026,.029],[-.482,.029,.033],[-.448,.034,.036],[-.405,.04,.042],[-.368,.046,.048],[-.345,.047,.048],[-.325,.045,.046],[-.305,.04,.044,.001],[-.287,.039,.043,.003],[-.27,.041,.044],[-.246,.045,.046],[-.216,.048,.052],[-.184,.049,.056],[-.14,.053,.055]],14,18,(ee,Z,se)=>{const ie=-ee[1],re=(oe,he)=>Math.exp(-(((ie-oe)/he)**2));ee[0]+=A*(.003*ke(8*ie)+.004*re(.35,.04))+.002*Z*re(.228,.024),ee[2]+=.005*re(.289,.032)-.004*re(.213,.04)+.0012*ce(Z*4+se*5-ie*29),ee[1]+=.004*re(.344,.038)*Z}),B(p,[[-.192,.061,.065],[-.184,.064,.067],[-.178,.059,.062],...$],1,22,te),B(y,[[-.186,.044,.049,0,0,.65],[-.194,.05,.055,0,0,.75],[-.196,.063,.068],[-.192,.066,.071],[-.18,.067,.072],[-.174,.066,.071],[-.172,.061,.067]],1,22,(ee,Z,se)=>{const ie=2*se+5*Z;ee[1]+=.0037*Z+.0022*ce(ie),ee[2]+=.0012*ce(4*Z+se)-.003},!1)):(B(p,[...ae,...$],13,22,te),B(y,[[-.155,.069,.074],[-.143,.072,.076]],1,18)),!g&&!R){E(z,.07*A,-.096,0,.012,.055,.08,4);for(let ee=0;ee<3;ee++)E(ee===0?"cabf99":y,.077*A,-.082-.013*ee,0,.004,.007,.041)}if(M++,R||B(n?y:p,[[-.255,.034,.037],[-.249,.039,.041],[-.239,.04,.042],[-.218,.044,.046],[-.214,.042,.044]],1,18),R||B(r,[[-.249,.04,.042],[-.245,.041,.043]],1,18),T===0&&!n&&!h&&!R&&(E(w,0,-.21,-.039,.051,.047,.022,4),E("89dfcd",0,-.21,-.051,.038,.028,.004,6)),J(U,C?.8:P?.878:.887,C?.831:.91),M++,d){ts(T?1:-1,a,4,{ell:q,line:G});continue}if(Ho.has(z0.get(t))){w1({j:T,job:z0.get(t),far:a,skin:u,pos:S,point:W,idx:L,ell:q,box:E,line:G});continue}if(!Dc({id:t,job:z0.get(t),j:T,far:a,skin:u,add:F,ell:q,pos:S,idx:L,point:W})){if(h&&T===1){_c({far:a,skin:u,form:B,add:F,ell:q,pos:S,idx:L,point:W});continue}if((z0.get(t)==="drink"||z0.get(t)==="date")&&T===(t===36?0:1)){Ic({id:t,j:T,far:a,skin:u,form:B,add:F,ell:q,pos:S,idx:L,point:W});continue}if(b){if(jr({id:e,j:T,far:a,skin:u,form:B,add:F,ell:q,line:G,join(ee,{p:Z,indices:se,weight:ie,shade:re}){const oe=S.length/3,he=new ft("#"+ee);for(let ve=0;ve<ie.length;ve++)W(Z[ve*3],Z[ve*3+1],Z[ve*3+2],he,ie[ve]?20+32*ie[ve]:19,re[ve]);for(const ve of se)L.push(oe+ve)}}),t<=63){const ee=V.length;w1({j:T,job:"probe",far:a,skin:u,pos:S,point:W,idx:L,ell:q,box:E,line:G});for(let Z=ee+1;Z<V.length;Z+=2)V[Z]!==2&&(V[Z]=17)}continue}if(t===1){if(w1({j:T,job:"fibre",far:a,skin:u,pos:S,point:W,idx:L,ell:q,box:E,line:G}),!T&&!a){const ee=[];for(let Z=0;Z<=21;Z++){const se=Z/21*2*ct;ee.push([-.087-.017*ce(se),-.196-.075*ke(se),.034+.074*ce(se)])}Q("ed731a",[E1.toArray(),[.021,-.067,-.083],[.006,-.081,-.066],[-.033,-.125,.001],[-.072,-.142,.071],...ee.slice(3)],.004,4),G("f4db9e",E1.toArray(),[.08,-.066,-.084],.0021,5),G("62dafa",[.08,-.066,-.084],[.091,-.066,-.086],.0018,6)}continue}if(a){q(u,0,-.055,-.005,.028,.079,.042,2);continue}if(t){el(T,u,(ee,{p:Z,indices:se,weight:ie,shade:re},oe)=>{const he=S.length/3,ve=new ft("#"+ee);for(let ye=0;ye<ie.length;ye++)W(oe*Z[ye*3],Z[ye*3+1],Z[ye*3+2],ve,28+ie[ye]*32,re[ye]);for(let ye=0;ye<se.length;ye+=3)L.push(he+se[ye],he+se[ye+(oe===1?1:2)],he+se[ye+(oe===1?2:1)])},q);continue}B(u,[[-.09,.013,.035],[-.079,.02,.041],[-.059,.024,.043],[-.034,.025,.038],[-.009,.026,.031],[.019,.025,.029]],2,14);for(let ee=0;ee<4;ee++){let Z=(ee-1.5)*.018,se=-[.15,.161,.154,.134][ee];const ie=-A*(.024+.009*ce(ee+.51)),re=0;D(u,[[0,-.06,Z],[A*.002,-.078,Z],[-A*.004,se+.033,Z],[-A*.013,se+.013+re*.45,Z],[ie-A*re,se+re,Z+.003]],[.011,.0091,.0084,.0081,.0068],2),q(u,ie-A*re,se+re,Z+.003,.0072,.0078,.007,2,7,4),q("d79d81",ie-A*re+A*.004,se+.004+re,Z+.003,.0049,.0052,.0053,2,7,4),q(u,.001*A,-.076,Z,.0094,.009,.0092,2,7,4),D(u,[[A*.018,-.023,Z*.6],[A*.022,-.046,Z*.8],[A*.015,-.074,Z]],[.0013,.0021,.0011],2)}Q(u,[[-.016*A,-.029,-.023],[-.024*A,-.051,-.039],[-.039*A,-.079,-.033]],.011,2),q(u,-.039*A,-.079,-.033,.011,.011,.011,2,7,5)}}if(M=2,i)for(let T of[-1,1])for(let A=0;A<4;A++)G("847669",[T*.068,.154+A*.004,-.061],[T*.078,.103+A*.007,-.046],.0013,3);if([21,24,28,31,105].includes(t)){for(let T of[-1,1]){const A=[];for(let U=0;U<=20;U++){const R=U*ct*.1;A.push([T*(.033+.026*ke(R)),.103+.019*ce(R),-.106+.007*ke(R)])}Q(i?k:z,A,.00165,5),G(z,[T*.059,.106,-.098],[T*.085,.108,.008],.0019,4)}G(k,[-.008,.107,-.11],[.008,.107,-.11],.0019,5)}if([21,22,25].includes(t)){const T=t===21?"efdfb7":"e79c2f";B(T,[[.148,.108,.123],[.169,.105,.117],[.213,.095,.105],[.248,.063,.073],[.257,.026,.038]],4,26),q(T,0,.154,-.054,.118,.009,.126,4,24);for(let A of[-.038,0,.038])Q(T,[[A,.197,-.105],[A,.247,-.061],[A,.263,0],[A,.241,.073]],.006,4);E(z,0,.186,-.114,.061,.029,.005,4);for(let A of[-1,1])E(y,A*.012,.186,-.119,.006,.021,.004,4,0,0,-.24);M=1;for(let A of[-1,1])Q(y,[[A*.109,.079,-.084],[A*.103,.323,-.121],[A*.114,.436,-.027],[A*.104,.316,.104],[A*.103,.104,.092]],.016,1);B(y,[[.098,.179,.122],[.13,.177,.118]],1,24)}if([26,29,30].includes(t)&&(B("782a27",[[.147,.094,.098],[.181,.093,.106],[.219,.072,.085],[.239,.04,.05],[.246,.008,.008]],1,28),q("842c24",0,.146,-.082,.099,.008,.087,1,22),E("ebb877",0,.183,-.105,.031,.008,.004,5)),t===23&&(Q(z,[[.109,.091,-.014],[.099,.063,-.074],[.059,.048,-.109],[.026,.045,-.116]],.0023,4),q(w,.021,.045,-.116,.009,.005,.006,4)),t===22)for(let T of[-.084,.084])q("eee9de",T,.079,-.002,.01,.015,.009,4);if(f||t===24||t===28){M=1;for(let T of[-1,1])Q("265862",[[T*.09,.465,-.035],[T*.078,.391,-.119],[0,.276,-.16]],.005,1);E("e0dbc4",0,.224,-.159,.074,.106,.007,4),E(f?"187771":"662416",0,.261,-.164,.071,.019,.003,4),E("66513a",-.012,.226,-.165,.027,.03,.003,4);for(let T=0;T<3;T++)E("354445",0,.204-T*.008,-.164,.055,.003,.002,4)}if(n){M=0;for(let U=0;U<3;U++)q(U===1?"8ea5a5":"e8dbbe",.014*ce(U),.088+U*.101,.439+U*.06,.365-U*.023,.146,.228,1,22,11);const T=new nn(1,1,40,29),A=T.attributes.position;for(let U=0;U<A.count;U++){const R=A.getX(U)*2,$=A.getY(U)+.5,ae=.024*ce(18*R+3*$)+.011*ce(27*$-6*R);A.setXYZ(U,R*.445,.152-.326*R**4-.069*$+ae,.069-1.067*$+.036*ce(4*R))}F("486e79",T,1);for(let U of[0,2,3]){const R=[];for(let $=0;$<=40;$++)R.push(ge().fromBufferAttribute(A,U*41+$).toArray());Q(U?"c9a87c":"c3d4c6",R,U?.0035:.011,1)}M=13;for(let U of[-.094,-.165])B("f5eaca",[[U-.012,.064,.065],[U+.012,.065,.065]],1,14);E("2382c6",.036,-.123,-.058,.035,.047,.031,4),Q("3e8db9",[[.037,-.115,-.064],[.048,-.183,-.051],[.043,-.268,-.031],[.08,-.359,.024]],.006,4)}if(h){M=2,B("352c2a",[[.135,.094,.109],[.173,.098,.107],[.213,.089,.096],[.239,.064,.071],[.248,.015,.018]],1,30);for(let T=0;T<24;T++){const A=T*ct/12;for(let U of[-1,1]){let R=[];for(let $=0;$<6;$++){const ae=$*ct*.1,te=A+U*.86*ae,ee=ke(ae);R.push([.102*ee*ce(te),.14+.115*ce(ae),-.114*ee*ke(te)])}Q("a49b82",R,86e-5,1)}}M=1;for(let T of[-1,1])Q("e6ba7c",[[T*.119,.269,-.127],[T*.091,.396,-.115],[T*.092,.469,-.019],[T*.08,.482,.042]],.012,1);B("c19860",[[-.311,.241,.182,-.012],[-.251,.232,.178,-.012],[-.153,.222,.174,-.009],[-.081,.213,.166,-.005],[-.035,.202,.152,-.005],[.073,.182,.132,-.01]],1,28,(T,A,U)=>{T[2]+=.01*ce(16*A)}),E("d1ae76",0,.186,-.147,.264,.282,.018,1,-.08),E("77382c",0,.31,-.169,.262,.012,.012),E("ad7f4a",.008,.058,-.173,.159,.127,.019),E("eecfa2",.008,.115,-.179,.16,.009,.006)}if(t===7){M=14,E("264837",-.023,-.083,-.021,.132,.023,.093,4),E("132328",-.024,-.102,-.021,.055,.022,.05,4);for(let T=0;T<6;T++)E("a7a695",-.045+T*.008,-.115,-.02,.004,.005,.051,5);for(let T=0;T<3;T++)E("91f36c",.007,-.099,.014-T*.011,.006,.005,.005,6)}if(t===26&&(M=14,G("326157",[-.046,-.056,-.13],[-.046,-.056,.104],.048,5,18),G(k,[-.046,-.056,.099],[-.046,-.056,.15],.044,5,18),G("dfc199",[-.046,-.056,-.061],[-.046,-.056,-.054],.05,5,18)),t===27){M=14,G("8d897b",[0,-.071,.048],[0,-.071,-.203],.012,5);for(let T of[-1,1])Q("aaa394",[[0,-.071,-.201],[T*.023,-.071,-.214],[T*.023,-.071,-.242]],.009,5)}if([20,24,28].includes(t)){M=14,E("675546",-.066,-.124,.032,.191,.247,.017,4),E("e8dcb8",-.066,-.124,.018,.178,.234,.009,1);for(let T=0;T<13;T++)E(T?"626261":"7e241f",-.069,-.03-T*.014,.012,.116+.032*ce(T),.0031,.003,4)}return d||Pl(t,{set:T=>{M=T},box:E,ell:q,line:G,chain:Q,form:B}),ne();function ne(){const T=new Ct;T.setAttribute("position",new dt(S,3)),T.setIndex(L),T.computeVertexNormals();const A=U=>{const R=new Is(U.length,3);for(let $=0;$<U.length;$++)R.array[$]=Ei.toHalfFloat(U[$]);return R};return T.setAttribute("normal",A(T.attributes.normal.array)),T.setAttribute("reflectance",A(O)),T.setAttribute("jointKind",new Xn(V,2)),T.boundingSphere=new on(ge(0,.9,0),1.25),T}}const Dl=`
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
 ${zr}
 #endif
 bool portrait=kind==18.;
 #ifdef LAN_HERO
 portrait=paintId==1.;
 #endif
 ${yl}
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
 ${dr}
 if((j==11||j==14)&&p.y<-.071){
    // Close the free fingers into a loose fist in the running cycle.
    float q=smoothstep(.07,.157,-p.y)*affect.w;
    p.x-=(j==11?-1.:1.)*.024*q;
    p.y+=.036*q;
 }
 }
 #endif
 ${tl}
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
    float h=j<9?${Tt.thigh}:${Tt.upper},r=j<9?.088:.069,d=-p.y-h;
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
    vec3 centre=fore[3].xyz-fore[1].xyz*${Tt.fore};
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
}`,Bl=`
vec3 sun=normalize(vec3(-.84,.41,-.32)),sunlight=vec3(4.,2.6,1.4);
float lamp=0.,shed=0.,flicker=1.,supply=1.,time=0.;
vec3 front=vec3(0.,0.,-1.);
float sunVisibility(vec3 p,vec3 n){return .3;}
vec3 probeGI(vec3 p,vec3 n,float s){return vec3(.2,.25,.28);}
vec3 skyBounce(vec3 n){return vec3(.22);}
vec4 roadLight[10];
vec3 roadFlux(vec4 s,vec3 L,float q){return vec3(0.);}
`,Cl=`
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
${wl}
${sl}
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
 // Use two nonparallel projections. Broad pigment, thread and microrelief
 // share a filtered, seamless linear texture. The interval is in metres.
 vec2 uA=localP.xy+localP.z*vec2(.71,-.36);
 vec2 uB=localP.zy+localP.x*vec2(-.57,.19);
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
 float oil=skin*mix(.15,.39+.31*exp(-.0019*pow(abs(localP.x)*1000.,2.)),faceSkin);
 float matRough=clamp(mix(.71,.595-.155*oil,skin)+.16*structure.a+.1*wear,.34,.84);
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
 float det=dot(dx,r1),relief=skin*(pores*.000083+fleck*.00011+wear*.000093+wrinkles*.000067)
   +cloth*(fibre*.000135+creases*.00034+fleck*.00018+wear*.00071);
 vec3 slope=r1*dFdx(relief)+r2*dFdy(relief);
 n=normalize(n-sign(det)*slope/max(.00000001,abs(det)));
 vec3 l=(wp.y>19.?skyBounce(n):probeGI(wp,n,shed))+vec3(.039,.038,.042)*(.77+.23*n.y);
 vec3 spec=vec3(0.);
 // Cheap anisotropic strand reflection using the sine of the angle
 // between the tangent and half vector. Omit the isotropic plastic lobe.
 bool hair=kind==3.;
 vec3 axis=hair?normalize(headAxis+vec3(.00001)):vec3(0.);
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
        float cone=dot(normalize(v+L+vec3(.00001)),axis);
        float highlight=exp(-54.*(cone+.084)*(cone+.084));
        float through=exp(-29.*(cone-.19)*(cone-.19));
        spec+=radiance*nl*(vec3(.026,.026,.028)*highlight+vec3(.017,.010,.007)*through);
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
   if(nl>0.)spec+=flux*.63*materialLobe(n,v,L,nl,a2,f0,cloth);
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
   l=mix(l,vec3(lum),.085*smoothstep(lum,1.9*lum+.001,high));
 }
 vec3 c=tint*l+spec+l*rim*(.014+.041*cloth);
 #ifdef LAN_HERO

 if(paint==2.)c*=texture(weaveMap,heroUV).rgb;
 if(paint==3.)c*=texture(wearMap,heroUV).rgb;
 #endif
 if(portrait){
   // Match the contact sheet to the exposed arms, leaving highlights alone.
   // The untextured back of the head already has the vertex-stage skin tint.
   c=madeFace(localP,n,normalize(headAxis),l,spec,width);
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
    // Warped cloth grain follows the cut even under a moving sleeve.
    float bias=localP.y*1.73+localP.z*.53+localP.x;
    float weave=cos(2440.*bias+1.7*wear)*sin(1830.*(localP.z-localP.y));
    weave*=1.-smoothstep(.0008,.0031,width);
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
    c*=1.+.071*weave+pinch*(.129*pleat-.117);
    if(sleeve){
      float seam=abs(y+.145+localP.z*.08);
      float aa=max(width*.33,.0004);
      float edge=abs(seam-.012);
      float thread=smoothstep(-.31,.26,sin(localP.z*870.-localP.x*934.));
      float needle=(1.-smoothstep(.00034,.00083+aa,abs(edge-.0023)))*(1.-smoothstep(.001,.004,width));
      c*=1.-.31*(1.-smoothstep(.001,.003+aa,edge))+.185*thread*needle;
    }
    float stitch=sin(2380.*localP.y+571.*(localP.x-localP.z))*(1.-smoothstep(.001,.004,width));
    c*=.952+.68*folds+.085*pores+.109*wear+.26*fibre+.021*stitch+.125*fleck+.094*mottling;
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
    float strands=localP.x+.38*localP.z+.009*sin(localP.y*25.+localP.z*13.);
    float detail=1.-smoothstep(.0006,.0022,width);
    float strand=sin(2997.*strands+4.3*wear)*detail;
    float lock=sin(814.*strands+2.1*sin(localP.y*71.)+wear*2.)*(1.-smoothstep(.001,.005,width));
    float fibreTint=.94+.093*strand+.071*lock+.22*pores+.14*wear;
    c=tint*l*fibreTint+spec*(.83+.18*lock+.14*strand);
    c+=l*vec3(.026,.024,.022)*rim*(.82+.26*lock+.24*strand);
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
}`;function k0(e,t,a=0,d=0,v=0){return e.makeRotationFromEuler(new Zt(a,d,v,"YXZ")).setPosition(t)}function M0(e,t,a,d){const v=a.clone().sub(t),b=v.length()/d;return e.makeRotationFromQuaternion(a1().setFromUnitVectors(da,v.normalize())).scale(ge(1,b,1)).setPosition(t)}function $1(e,t,a,d){const v=e.material.uniforms;if(v.left)for(const b of[5,8]){const l=a[b].elements,i=Math.max(0,l[13]-.091)+d,n=Math.exp(-13*i);(b===5?v.left:v.right).value.set((l[12]-.062*l[8])*t.scale.x,(l[14]-.062*l[10])*t.scale.z,n)}}function ti({mesh:e,rig:t,shadow:a,mat:d},v,b,l){const i=v.bike,n=i.seat??1,h=ce(ct*n),f=i.side||-1,g=i.phase==="mount"&&i.clock<i.approachTime,p=g?i.clock*ct*2.62:0,r=i.pedal?.965:.83,y=Ve(Math.abs(i.speed)*1.63),x=ge(f*.189*h,nt.pelvis+(r-nt.pelvis)*n+.052*h,n*(i.pedal?.145:.105));i.pedal&&(x.y-=.065*(1-y)*n,x.x+=.009*ce(i.crank)*y);const c=g?v.yaw:i.yaw;e.position.copy(v.p),e.rotation.set(i.grade||0,c,i.lean,"YXZ");const s=n*((i.pedal?-.264:-.192)+Ve((i.acceleration||0)*.012,-.072,.045))-.13*h;k0(t[0],x),k0(t[1],x,s),k0(t[2],ge(0,.54,0).applyMatrix4(t[1]),-.04,i.bar*.48);for(const o of[-1,1]){const u=o===-1?0:3,m=ge(o*.093,x.y-.003,x.z-.021),w=ge(o*.195,.524,-.196),k=ge(o*(.286-.085*y),.094+.266*y,.086-.128*y);i.pedal&&(k.set(o*.148,.403+o*.167*ke(i.crank),.078+o*.167*ce(i.crank)),o===f&&k.lerp(ge(o*.255,.094,.076),1-y)),i.sky&&(n<1&&(k.lerp(ge(o*.107,.094+.072*Math.max(0,o*ce(p)),o*.194*ce(p)),1-n),o!==f?(k.y+=.503*h,k.z-=.136*h):k.x+=o*.166*h),w.copy(Ft(m,k,ge(o*.075,0,-1),nt.thigh,nt.shin))),M0(t[3+u],m,w,.437),M0(t[4+u],w,k,.402),k0(t[5+u],k,0,-.113*o);const z=ge(o*nt.shoulder,nt.clavicle,-.007).applyMatrix4(t[1]),S=Mc(i,o,e.scale,ge());n<1&&S.lerp(ge(o*.251,x.y-.083,-o*.159*ce(p)),1-Ve(n*1.86));const L=Ft(z,S,ge(o*.91,-1,.41),nt.upper,nt.fore);M0(t[9+u],z,L,.283),M0(t[10+u],L,S,.24),t[11+u].makeScale(1/e.scale.x,1/e.scale.y,1/e.scale.z).multiply(ua().makeRotationY(i.bar)).setPosition(S)}d.uniforms.firstPerson.value=b?0:1,d.uniforms.afterDark.value=Number(l)||0,d.uniforms.affect.value.set(0,.14,0,.8),d.uniforms.expression.value.set(0,0,0,0),$1(a,e,t,0),a.material.uniforms.strength.value=.62,a.position.copy(v.p),a.position.y+=.01,a.rotation.y=c}function gs(e,t,a,d,v,b,l,i){var Ao,rn,i0,T0,cn,ln,I0,Ln,jo,To;const{id:n,mesh:h,mat:f,rig:g,shadow:p,shape:r}=e;if(!n&&!t){h.visible=p.visible=!1;return}h.visible=p.visible=!0;const y=e.extra,x=!n;y&&(d+=y.route.offset);const c=d+n*3.736,s=y?y.pose.activity==="dance"&&y.pose.focus>.35:v>.5&&(n===3||n===4||n===39||n===40);if(x){const de=(Ao=h.geometry)==null?void 0:Ao.userData.wardrobe;de&&h.geometry.setDrawRange(...t.daily?t.daily.kind==="eat"?de.eat:de.rest:de.street)}if(x&&t.daily)return mr(e,t,v,k0,M0,$1);if(x&&t.bike)return e.lastFootPos=null,ti(e,t,a,v);x&&(h.rotation.x=0,h.rotation.z=0);const o=x?null:(y==null?void 0:y.pose)||Pn(n,d,v);if(o&&((i0=(rn=t==null?void 0:t.daily)==null?void 0:rn.foreground)!=null&&i0.call(rn,o.x,o.y||0,o.z))){h.visible=p.visible=!1;return}const u=o==null?void 0:o.seat,m=n===19,w=n===33,k=n>=60&&n<=63,z=n>=60&&n<=73&&(!k||v>.5),S=((T0=e.wear)==null?void 0:T0.ease)??0,L=y?o.course??.672:Pr(d,n),O=de=>Ve(de)**2*(3-2*Ve(de)),V=y?o.activity==="eat"?o.focus:0:1,M=z?O((V-.58)/.31)*O((L-.482)/.064)*O((.866-L)/.079):0,I=(t==null?void 0:t.p)||((cn=f.uniforms.eye)==null?void 0:cn.value),D=I&&o?Math.hypot(I.x-o.x,I.y-(o.y||0),I.z-o.z):0;if(!x){const de=!(t!=null&&t.p)||t.talking===n||D<=32&&(!b||(D<=3.2||Jo(b,o.x,(o.y??0)+.9,o.z,l))&&(D<=4||!(i!=null&&i(e,o,l)))),Me=((ln=f.uniforms.figureScale)==null?void 0:ln.value)??1;let _e=y?Math.max(3.3,3.7*Me):6.75*Me;Me<1&&((I0=f.uniforms.quality)==null?void 0:I0.value)<2&&(_e=Math.min(_e,(y?3.42:4.75)*Me));const Ht=y?y.talking:(t==null?void 0:t.talking)===n||((Ln=t==null?void 0:t.voice)==null?void 0:Ln.speaker)===n,Je=!de||!Ht&&D>(e.low?_e:_e*(y?4.6/3.7:8.5/6.75));if(Je!==e.low){const gt=e.geometry(Je);gt&&(h.geometry=gt,e.low=Je)}if(!de){h.visible=p.visible=!1;return}}const W=x?t.foot||0:(o==null?void 0:o.step)||0,B=Ve(x?t.gait||0:((o==null?void 0:o.speed)||0)/1.04),q=x&&t.hop||0,F=t==null?void 0:t.voice,E=!y&&(F==null?void 0:F.speaker)===n,G=y?y.talking:E||(t==null?void 0:t.talking)===n,Q=Ve(d-(e.last??d),0,.12);e.last=d,e.attention=(e.attention||0)+((G?1:0)-(e.attention||0))*(1-Math.exp(-Q*7));const P=Al(n,d,y?1-o.focus:e.attention,e,Q,k&&!z?"probe":void 0);z&&(e.response=(e.response||0)+(e.attention-(e.response||0))*(1-Math.exp(-Q*3.91)));const C=z?Sr(L,V,e.response):null,Y=(C==null?void 0:C.lift)||0,_=y?G||o.chat?1:M:P!=null&&P.chat?1:M;Ho.has(P==null?void 0:P.job)&&(P.pitch=-.19-.51*P.active+.07*P.lift,P.yaw=.062*ce(P.c*.92));const{x:X=0,y:K=0,z:j=0,yaw:N=0}=o||{},H=Ve(x?(t.speed-2)/2:(o.speed-1.65)/1.28),J=x?Ve((1.57-(t.eye??1.57))/.504):0,ne=x?t.p:ge(X,K,j),T=e.lastFootPos?Math.hypot(ne.x-e.lastFootPos.x,ne.z-e.lastFootPos.z):0,A=W-(e.lastStep??W),U=x&&a&&t.v&&Math.hypot(t.v.x,t.v.z)>.13?Math.atan2(-t.v.x,-t.v.z):null;if(!x||!a||!e.lastFootPos||T>1.8||A<0)h.rotation.y=x?U??t.yaw:N;else if(U!==null){const de=U-h.rotation.y;h.rotation.y+=Math.atan2(ce(de),ke(de))*(1-Math.exp(-Q*24))}const R=x?A>1e-4&&A<1.7&&T<1.9?T/A:0:(y==null?void 0:y.route.stride)??(n===17?21.41/30:22.4/30);e.lastStep=W,(e.lastFootPos??(e.lastFootPos=ge())).copy(ne),h.position.copy(ne);const $=h.rotation.y,ae=ke($),te=ce($),ee=W*ct;if(x&&!a){const de=.281+.065*Ve(-t.pitch);h.position.x+=de*te,h.position.z+=de*ae}const Z=ce(c*1.61),se=!m&&!u&&!s&&!P&&!z&&!k&&n!==1&&n!==21&&n!==27&&n!==33,ie=se?(1-B)*(1-J):0,re=n%2?1:-1,oe=ie*(.018*re+.009*ce(c*.68)+.004*ke(c*1.13)),he=ke(ee-.18),ve=ce(ee-.09),ye=u||m?0:(1-B)*(.011*ce(c*.84)+.008*ke(n*4.56)),je=s?.058*ce(6.702*c):u&&z?.006*ce(.86*c)*(1-.42*Y):ye+oe-(.034-.016*H)*B*ve,be=u||m?0:ye*.97-.83*oe+.041*ve*B,Ie=s?-.028+.026*ke(13.404*c):-B*(.042+.031*ke(ee*2-.18)+H*(.003+.026*ce(2*ee-.31)-.018*ke(ee*2))),Xe=u?.025:m?0:J*.132+.014*(1-B),He=ge(m?0:je,m?.643:u?u/h.scale.y+.094:r.pelvis-.317*J+Ie-.009*ie,Xe),Ut=m?.815+.007*ce(1.68*c):u?(z?-.064-.028*C.focus-.082*Y:-.166)-((P==null?void 0:P.lean)||0)+.014*ce(1.62*c):-.026-((P==null?void 0:P.lean)||0)-.18*H-.066*se*B-.028*ie-.46*J-.009*Z-(n===1?.391:k&&!z?.093:n===27?.184:w?.096:z?.043*C.focus+.094*Y:0),De=t&&!x?t.p.clone().sub(h.position):null,u0=De?Ve((4.4-De.length())/2.7):0,$e=u0?Math.atan2(-De.x,-De.z)-$:0,Qe=Math.atan2(ce($e),ke($e)),yt=(z?1-C.focus:1-((P==null?void 0:P.sipFocus)||0))*Math.max(e.attention,(y?.13+.34*(1-o.focus):n===1?.13:P?.12:1)*u0*Ve((2.52-Math.abs(Qe))/.79)),jn=De?Math.atan2(De.y+(t.eye||1.57)-(He.y+.64)*h.scale.y,Math.hypot(De.x,De.z)):0,Et=((P==null?void 0:P.turn)||0)+.038*ce(1.7*c)+(.116+.041*H)*B*he+re*.053*ie+(s?.24*ce(4*c):0)+yt*Ve(Qe*.38,-.48,.48),sn=n===20&&ce(c*1.46)>.18||G&&!F?1:_,Po=E?F.open:(sn?Ve(.37+.28*ce(29*c)+.29*ce(15.8*c)+.18*ke(43*c))*sn:0)+(z?C.lip*(1-sn):0),i1=((P==null?void 0:P.smile)||0)+.37*_+e.attention*.45*(1-_)+(z?.2:.064)*ke(c*2.23),r1=(.45+.48*ke(8.35*c))*(G?1:_)+.115*ce(c*3.16)*(G?0:1-_),c1=n===1||w||z?0:(P==null?void 0:P.cupArm)!=null?.28:P?.77:u?.32+.26*ce(14.6*d+n):.22+.084*ce(1.8*c)+.2*B+.45*H;f.uniforms.affect.value.set(i1,r1,z?1:0,c1);const Zn=(d+n*.658)%(3.14+n%5*.36+S),l1=O(Zn/.077)*(1-O((Zn-.102)/.138));f.uniforms.expression.value.set(Po,l1,.12*Math.tanh(ce(c*1.87)*6)+.05*ce(c*4.2)-yt*Ve(Qe*.52,-.7,.7),Ve(jn,-.6,.6)*yt),k0(g[0],He,0,m?0:-Et*.67-.035*B*ke(ee+.14),be);const d0=t==null?void 0:t.v,A0=x&&d0?Math.max(.01,Math.hypot(d0.x,d0.z)):1;x&&A0>.035&&(e.trackX=d0.x/A0,e.trackZ=d0.z/A0);const j0=x&&e.trackX!=null&&T<1.8&&A>=0,Tn=j0?e.trackX*ae-e.trackZ*te:0,f1=j0?e.trackX*te+e.trackZ*ae:-1,In=e.legs??(e.legs=[{},{}]);let pt=0;const It=x&&t.onStairs;for(let de=0;de<2;de++){const Me=de*2-1,_e=In[de],Ht=(_e.upper??(_e.upper=ge())).set(r.hip*Me,0,0).applyMatrix4(g[0]),Je=It?.4+.17*H:x?.86+.45*H-.33*J:.74666667,gt=Ve(R||Je,.27,1.34),{lead:Nt,roll:Vt,raise:Qt}=vr(W,Me,B,H,gt,It,J),ut=r.stance*(1-.41*B)+.04*J,Ue=(.023+.011*ce(3.7*n)+ie*.019)*Me*(1-B),Re=(_e.foot??(_e.foot=ge())).set(Me*(u?.131:ut)+Tn*Nt/h.scale.x,.091,u?-.392+Me*.043:f1*Nt/h.scale.z+Ue-.039*J);if(m&&Re.set(.113*Me,.635,-.809),u&&z&&Re.set(Me*(n===73?.164:.12),.091,-.321-Me*(n===72?-.043:.043)),n>=102&&!y&&(n===103?Re.set(Me*.107,.206+.04*ce(d*4.2+Me),-.327+.081*ke(d*4.2+Me)):Re.set(Me*.209,.091,-.157-.043*Me)),It){const h0=t.p.z-te*Re.x+ae*Re.z;Re.y+=(t.homeStairs?Ve(Math.ceil((h0-15.25)*4),0,20):Ve(Math.ceil((-1.9-h0)*3.75),0,30))*.16-t.p.y+q}if(Re.y+=Qt+q*(de?.44:.17),_e.ankle=Vt,B>0&&!It&&!u&&!m&&!s){const h0=r.thigh+r.shin-.004,qn=Math.sqrt(Math.max(0,h0*h0-(Ht.x-Re.x)**2-(Ht.z-Re.z)**2)),Jt=Ht.y-Re.y-qn-pt,fn=Ve((Jt+.017)/.034);pt+=Math.max(0,Jt)+.017*Math.min(fn,1-fn)**2*2}}He.y-=pt,g[0].setPosition(He),k0(g[1],He,Ut,m?-.13:Et,-be*.61+.043*oe),m||g[1].scale(ge(1,1+.0033*Z,1+.009*Z));const X0=ge(0,m||t!=null&&t.strike?.54:r.chin,m?0:-.009-.012*ie).applyMatrix4(g[1]);se&&(X0.y+=pt*.28);const So=e.attention*.073*ce(7.3*c)+.023*ce(c*1.93)+.058*_*ke(7*c)+(z?(-.346*C.focus+.171*Y)*(1-_):0),p1=m?.29+So*.47:x?Ve(t.pitch,-.64,.51)*.52:(P?P.pitch:n===1?-.663:k&&!z?-.53:n===5||w||n===27?-.32:u?-.185:-.07)*(1-yt)+yt*Ve(jn,-.43,.44)+So;if(k0(g[2],X0,p1,(m?-.486:P?P.yaw:z?(.168+.045*ce(c))*(1-Y)*C.focus+(.21+(n%2?-.47:.07)+.149*ce(c))*(1-C.focus):(.157-.11*B)*ce(c*.71)+Et*(.61-.43*B))*(1-yt)+yt*Ve(Qe,-1.41,1.41),-je*.74+.025*ce(.87*c)),Ho.has(P==null?void 0:P.job)){const de=P.active*(1-yt);f.uniforms.expression.value.w-=de*.73,f.uniforms.expression.value.z+=de*.13*ce(1.06*P.c)}m||g[2].scale(r.headScale??ge(r.head,r.head,r.head));const Ot=z?Ar(C,n,c,S,He,g[2],!y&&n>=70):null;if(Ot){const{mid:de,endPoint:Me,open:_e,portion:Ht}=Ot;f.uniforms.pinch.value.set(de.x,de.y,de.z,-_e),f.uniforms.strand.value.set(Me.x,Me.y,Me.z,Ht);const Je=f.uniforms.expression.value,gt=Ot.bowl.clone().lerp(Ot.target,.72-.41*Y);gt.applyMatrix4(ua().copy(g[2]).invert()).sub(ge(0,.104,-.078));const Nt=C.focus*(1-.41*e.attention),Vt=Math.max(.168,-gt.z);Je.z=Je.z*(1-Nt)+Nt*Ve(gt.x*1.7/Vt,-.75,.75),Je.w=Je.w*(1-Nt)+Nt*Ve(gt.y*1.63/Vt,-.99,.56);const Qt=O((L-.219)/.043)*O((.333-L)/.028);Je.y+=.18*Qt*C.ready*(1-Je.y)}for(let de=0;de<2;de++){const Me=de*2-1,_e=de*3,Ht=3+_e,{upper:Je,foot:gt,ankle:Nt}=In[de];Je.y-=pt;const Vt=Ft(Je,gt,ge(Me*(.101+.19*J+(u?z?n===73?.057:.025:.16:0)),0,-1),r.thigh,r.shin);M0(g[Ht],Je,Vt,Tt.thigh),M0(g[Ht+1],Vt,gt,Tt.shin),k0(g[Ht+2],gt,m?1.18:Nt,-(.115-.066*B)*Me,0);const Qt=Me*ke(ee-.16)*B,ut=ge(Me*(r.shoulder-.005*ie),r.clavicle+.006*Qt+.007*H+.003*Z-ie*(.008+.004*Me*re),-.007-.017*Qt-.011*ie).applyMatrix4(g[1]);if(w&&de===1){$c(e,ut,d);continue}if((P==null?void 0:P.cupArm)===de){Rc(e,ut,de,P);continue}let Ue=-.098+Qt*(.291+.34*H)-.184*H-.02*ie*Me*re,Re=.245+.083*B+.998*H+.103*Qt+.64*J+.062*Me*B*ce(ee-.16)+ie*(.028*ke(c*.98)+.05*Me*re);if((u||n===5)&&(Ue=.28,Re=1.41+.118*ce(c*2.86+de)),s&&(Ue=(n===3?.52:1.18)+.35*ce(c*6.702+de*3.14),Re=1.38+.37*ce(c*6.702+de)),y&&!P&&!z&&o.activity==="chat"&&de===(S>0?1:0)){const at=o.focus*(.53+.46*ce(c*2.7+S));Ue+=.51*at,Re+=.95*at}n===21&&(Ue=-.63,Re=.34),n===22&&(Ue=.42,Re=.97),n===27&&(Ue=.584+.18*ce(3.61*d+de),Re=.847),n===26&&de===1&&(Ue=.461,Re=1.104+.11*ce(d)),n===7&&de===1&&(Ue=.506,Re=1.575),(n===20||n===24||n===28)&&de===1&&(Ue=.416,Re=1.49),(n===41||n===43)&&(Ue=.41+.07*ce(c*3.17+de),Re=1.11+.083*ke(13.4*c+de)),n===42&&(Ue=.44,Re=de?1.21+.093*ce(c*2.86):1.54),n===34&&(Ue=.63+.29*ce(d*3+de),Re=.97),n>=35&&n<=38&&de===1&&(Ue=.256,Re=1.45+.16*ke(d*3+n)),n===23&&de===1&&(Ue=.31,Re=1.48),de===0&&!m&&n!==21&&(Ue+=e.attention*(.39+.21*ce(4.8*c)-Ue),Re+=e.attention*(1.18+.27*ke(5.6*c)-Re)),Ue+=.032*ce(1.28*c+de)+.41*J;const h0=(x?.054:.05)+.017*H+.026*J+.007*ke(c*1.2+de)+ie*(.009+.005*Me*re)-.01*Qt,qn=u?.074:.012+.021*B+.039*H+.018*Qt+.007*ie*Me*re,Jt=Math.sqrt(r.upper**2-h0**2),fn=Math.sqrt(r.fore**2-qn**2),wt=ut.clone().add(ge(Me*h0,-Jt*ke(Ue),-Jt*ce(Ue))),it=wt.clone().add(ge(-Me*qn,-fn*ke(Re+Ue),-fn*ce(Re+Ue)));let rt=Ue+Re*.86+.092*Me*B*ce(ee-.23)+.031*ie*ce(c*1.52+Me);if(n===23&&de===1){const at=O((ce(.91*d)-.26)/.47);it.lerp(X0.clone().add(ge(.124,-.036,-.044)),at),it.z-=.11*at*(1-at),wt.copy(Ft(ut,it,ge(.57,-1,.061),r.upper,r.fore)),rt+=(2.99-rt)*at}if(m&&(wt.set(Me*.224,.79,.14),it.set(Me*.18,.859+.006*ce(c*1.53),-.095),rt=1.62),n===21&&(wt.set(Me*.163,.981,.166),it.set(Me*.043,.824,.174),rt=.21),u&&!(n===7&&de===1)&&n!==24&&n!==28&&n!==20&&n!==23){const at=.008*ce(c*28+2.82*de)*Ve(.5+.9*ce(c*2.1)),e0=de?1:1-O(e.attention);it.lerp(ge(Me*.116,(n<=12?.838:.818)/h.scale.y+at,-.406),e0),wt.copy(Ft(ut,it,ge(Me*.37,-1,.61),r.upper,r.fore)),rt+=(1.501-rt)*e0}if(n===1){const at=d*1.83,e0=(1-ke(at))*.5,Fn=e.attention,St=e0**3,Qn=.5+.5*ce(at*2),Jn=de?ge(15.284+.032*St,.979+.058*St+.006*Qn+.052*Fn,-3.142+.014*St):ge(15.29+.003*Qn,1.003+.008*St,-3.028+.007*St);Jn.sub(h.position).applyAxisAngle(ge(0,1,0),-$).divide(h.scale);const _t=g[11+_e];_t.makeRotationFromEuler(new Zt(de?.38+.08*St:.14,de?.51:-.25,de?-.25:.17,"YXZ")),it.copy(Jn).sub((de?ra:E1).clone().applyMatrix4(_t)),wt.copy(Ft(ut,it,ge(Me*.92,-.72,.39),r.upper,r.fore)),_t.setPosition(it)}if(z&&(rt=0,it.copy(de?Ot.wrist:Ot.cradle),wt.copy(Ft(ut,it,ge(Me*(de?1.02:.91),-1,de?-.18:.22),r.upper,r.fore))),x&&t.strike&&de===1){const at=t.swing,e0=ge(12.552,.884-.016*at,-3.168+.028*at);rt=1.11,e0.sub(h.position).applyAxisAngle(ge(0,1,0),-$).divide(h.scale),it.copy(e0).sub(ge(-.015,-.122,-.025).applyEuler(new Zt(rt,-.16,0))),wt.copy(Ft(ut,it,ge(.75,-1,.4),r.upper,r.fore))}Ho.has(P==null?void 0:P.job)?rt=Tc(e,de,P,ut,wt,it):P&&(rt=jl(e,d,de,P,X0,ut,wt,it,rt)),M0(g[9+_e],ut,wt,.283),M0(g[10+_e],wt,it,.24);const Kn=P||n===1||z||k;if(n!==1)if((jo=P==null?void 0:P.support)!=null&&jo[de])g[11+_e].copy(P.support[de]);else if(z){const at=wt.clone().sub(ut).normalize(),e0=it.clone().sub(wt),Fn=a1().setFromUnitVectors(at,e0.clone().normalize());Fn.multiply(a1().setFromUnitVectors(da,at)),g[10+_e].makeRotationFromQuaternion(Fn).scale(ge(1,e0.length()/.24,1)).setPosition(wt),g[11+_e].makeRotationFromQuaternion(de?Ot.right:Ot.left).setPosition(de?Ot.grip:Ot.bowl)}else k0(g[11+_e],it,rt,Kn?0:-Me*(.16+.31*H),Kn||u||m?0:Me*(.032-.18*H))}x&&((To=t==null?void 0:t.doors)!=null&&To.reach)&&Qc(e,t,a,M0),f.uniforms.firstPerson.value=x&&!a?1:0,f.uniforms.afterDark.value=Number(v)||0,$1(p,h,g,q),p.visible=!m,p.position.copy(h.position),p.position.y+=.014-q,p.rotation.y=h.rotation.y,p.material.uniforms.strength.value=.66-q,It&&(p.position.y=Math.ceil((t.p.y-q)/.16)*.16+.013)}function Ul(e,t={},a=Bl,d=!1,v=[]){const b=[];function l(q,F,E){var Q;const G=(Q=t.eye)==null?void 0:Q.value;return!G||!Ra(v,G,F.x,F.y??0,F.z)?!1:E===null||Ra(v,G,F.x,F.y??0,F.z,E)?!0:(b.push(q),!1)}const i=new Rt;i.name="Shift workers",e.add(i);const n=new nn(1.24,1.68).rotateX(-ct/2),h=bi(i),f=[0,1,2,3,4,5,6,7,8,7,3,4,8,5,4,7,2,1,8,8,7,7,7,6,6,7,7,7,7,7,2,8,6,8,7,6,3,4,5,7,2,6,7,4,2,7,8,7,4,3,8,5,6,7,2,7,8,2,6,7,6,7,4,5,2,7,4,3,6,7,8,5,6,3,2,7,6,3,4,5,6,7,4,2,7,8],g=new Map;function p(q,F,E,G=!1){const Q=vs(q,F,E,G);if(d){Q.userData.recipe=[q,F,E,G];for(const P of[Q.index,...Object.values(Q.attributes)])P.onUpload(function(){this.array=null})}return Q}let r=1/0;const y=new Set,x={value:null},c={value:0};typeof document<"u"&&new qs().load("./cover/hem.webp",q=>{q.colorSpace=na,q.flipY=!1,q.anisotropy=8,x.value=q,c.value=1});function s(q,F,E){const G=(E==null?void 0:E.route.seed)||F,Q={102:8,103:6,104:7,105:8,86:4,87:2,88:7,89:6,90:8,91:7,92:2,93:5,94:8,95:7,96:6}[F]??f[F]??(F%2?7:6),P=Q%2===1||F===55,C=E?hl(G,z0.get(F),E.riding,P):null,Y=Array.from({length:15},ua),[_,X,K]=$o[F]||ha[Q],j=new ft((C==null?void 0:C.dye)??"#"+_),N=new ft((C==null?void 0:C.denim)??"#"+X),H=new ft((C==null?void 0:C.edge)??"#"+K);if(!E&&F>=9&&!$o[F]){const he=new ft(.96+.65*ke(F*1.31),1+.59*ce(2.31*F),1+.64*ke(5.21*F));j.multiply(he),N.multiply(he)}const J=F===0?ge(1,1,1):ms[F]?ge(...ms[F]):ge(.974+.059*ce(F*2.71),.996+.077*ce(F*2.13),.962+.068*ke(F*1.125));C&&!E.riding&&J.set(C.chest,C.waist,C.limbs);const ne=.88+.132*ke(G*1.95),T=ge(ne,ne*(.934+.075*ce(3.67*F)),ne*(.876+.09*ke(1.431*F)));C&&T.set(1,.97-.106*C.warmth,.936-.218*C.warmth).multiplyScalar(C.tan);const A=(C==null?void 0:C.pattern)??(F===33?24:F===19||F===31?18:F>=60&&F<=79?[0,3,4,0,1,0,17,0,2,-14,0,3,1,0,0,0,3,0,4,1][F-60]:0),U=C?+C.elder:+[19,21,27,31,105].includes(F),R=[1,21,25,26,27,29,34].includes(F)?.71:0,$=F>=60&&F<=73,ae=new Pt({glslVersion:Sn,defines:{...$?{DINER:1}:{},...t.lightTiles?{LIGHT_CELLS:1}:{}},uniforms:{...t,castSkin:x,plateLoaded:c,reliefPlate:{value:nl()},...$?{pinch:{value:new a0},strand:{value:new a0}}:{},plateIndex:{value:(C==null?void 0:C.portrait)??Ks(F,!P)},fit:{value:J},complexion:{value:T},character:{value:new a0(U,A,R,C?1+C.ease:0)},expression:{value:new a0},affect:{value:new a0},outfit:{value:j},denim:{value:N},edging:{value:H},rig:{value:Y},firstPerson:{value:0},helmetOn:{value:0},afterDark:{value:0}},vertexShader:Dl,fragmentShader:a+`
`+Cl}),te=F>=60&&F<=73?"meal":F>=74&&F<=82?"street":F>=83?"trade":"model",ee=$o[F]||F===7?"character"+F:te+Q+(Pn(F).seat?"seat":"stand")+(ei.has(F)?"short":"long")+(z0.has(F)?":"+z0.get(F):"");function Z(he){const ye=(he&&$&&F>=64&&Q!==2?ee.replace("seat","stand"):ee)+(E!=null&&E.riding?"Ride":"")+(he?"Low":"High");if(!g.has(ye)){if(!he&&F!==0){if(!r)return null;r--}const je=p(Q,F,he,!!(E!=null&&E.riding));je.userData.lastSeen=0,g.set(ye,je)}return g.get(ye)}const se=new Ce(Z(F!==0),ae);se.name=q,i.add(se);const ie=(E==null?void 0:E.route.height)??Pn(F).height,re=hr(F,P,J,ie);re.headScale=ge((C==null?void 0:C.faceWidth)??1,(C==null?void 0:C.faceHeight)??1,1).multiplyScalar(re.head),se.scale.set(re.width,ie,re.depth),ae.uniforms.contour={value:ge(re.rib,re.pelvic,P?1:0)};const oe=new Ce(n,new Pt({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.66},left:{value:ge()},right:{value:ge()}},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float strength;uniform vec3 left,right;
    float contact(vec3 foot){
      vec2 d=(p-foot.xy)*vec2(14.,7.);
      return foot.z*exp(-dot(d,d));
    }
    void main(){
      float a=.37*exp(-dot(p,p)*17.)+.86*(contact(left)+contact(right));
      gl_FragColor=vec4(.003,.004,.006,strength*min(1.,a));
    }`}));return i.add(oe),{id:F,mesh:se,mat:ae,rig:Y,shadow:oe,fit:J,geometry:Z,low:F!==0,male:P,shape:re,extra:E,wear:C}}const o=Vs.map(([q],F)=>s(q,F)),u=ll(),m=[],w=[],k=[];let z;function S(q,F,E){var Q;if(q!=null&&q.bike&&!z){const P=vs(0,0,!1,!0),C=P.attributes.position.count;P.setAttribute("paintId",new Xn(new Uint8Array(C),1)),P.setAttribute("uv",new dt(new Float32Array(C*2),2)),z=new Ce(P,o[0].mat),z.name="Lan · Mũ bảo hiểm",o[0].mesh.add(z)}z&&(z.visible=!!(q!=null&&q.bike)),o[0].mat.uniforms.helmetOn.value=q!=null&&q.bike?1:0;const G=(Q=q==null?void 0:q.bike)==null?void 0:Q.traffic;for(const P of k)P&&(P.mesh.visible=P.shadow.visible=!1);if(G){for(const P of G)if(P.visible){if(E&&!Jo(E,P.x,P.y+.82,P.z,null))continue;const C=P.style;let Y=k[C];if(!Y){const _={riding:!0,route:{seed:40+C,height:1}};Y=k[C]=s("Skyway · Giao hàng",[18,17,40,39][C%4],_),Y.passenger={p:ge(),bike:P},Y.shadow.visible=!1}Y.mesh.visible=!0,Y.passenger.bike=P,Y.passenger.p.set(P.x,P.y,P.z),ti(Y,Y.passenger,!0,F)}}}function L(q,F,E,G,Q){var Y,_;const P=u.sample(q,F,E);for(const X of m)X.actor.low||w.push(X),X.actor.mesh.visible=X.actor.shadow.visible=X.drawn=!1;m.length=0;const C=ml(P,(Y=q==null?void 0:q.p)==null?void 0:Y.y,((_=t.quality)==null?void 0:_.value)===0);for(const X of P){if(m.length>=C)break;const K=X.pose;if(G&&X.d>5&&!Jo(G,K.x,K.y+.87,K.z,Q))continue;const j=X.actor??(X.actor=s(X.route.name,X.route.id,X));G&&X.d>4&&(q==null?void 0:q.talking)!==j.id&&l(j,K,Q)?j.mesh.visible=j.shadow.visible=!1:gs(j,q,!1,F,E,null),X.drawn=!0,m.push(X),j.low||(y.add(j.mesh.geometry),j.mesh.geometry.userData.lastSeen=F)}for(const X of w)if(!X.drawn){const K=X.actor;K.mesh.geometry=K.geometry(!0),K.low=!0,K.lastFootPos=null}w.length=0}const O=kl(i,o[1].mat);typeof document<"u"&&Vl(o[0]).catch(q=>console.warn("Using base player mesh",q));function V(q,F,E,G,Q,P=null){b.length=0,r=d&&Q?1:1/0,O(q,E),h(q,E),y.clear();for(const C of o)gs(C,q,F,E,G,Q,P,l),C.low||(y.add(C.mesh.geometry),C.mesh.geometry.userData.lastSeen=E);L(q,E,G,Q,P),S(q,G,Q);for(const[C,Y]of g)C.endsWith("High")&&!y.has(Y)&&Math.abs(E-Y.userData.lastSeen)>4&&(g.delete(C),Y.dispose())}const M=U2(v);V.eyeFocus=(q,F,E,G,Q)=>M(q,o,m,F,E,G,Q);const I=[];let D=0,W=!1;function B(q,F,E){if(q.low||!q.mesh.visible||q.id===E)return;const G=q.mesh.position;if((G.x-F.x)**2+(G.z-F.z)**2<2.35**2)return;const Q=q.geometry(!0);Q&&Q!==q.mesh.geometry&&(I.push(q.mesh,q.mesh.geometry),q.mesh.geometry=Q)}return V.beforeMirror=(q,F,E)=>{const G=o[0].mat.uniforms.firstPerson;if(D=G.value,G.value=0,W=!0,E&&d){for(let Q=1;Q<o.length;Q++)B(o[Q],q,F);for(const Q of m)B(Q.actor,q,F)}},V.afterMirror=()=>{if(W){for(let q=0;q<I.length;q+=2)I[q].geometry=I[q+1];I.length=0,o[0].mat.uniforms.firstPerson.value=D,W=!1}for(let q=0;q<b.length;q++){const F=b[q];F.mesh.visible=F.shadow.visible=!1}},V.restore=()=>{if(!d)return;const q=new Map;for(const[F,E]of g){if(E.index.array)continue;const G=p(...E.userData.recipe);G.userData.lastSeen=E.userData.lastSeen,q.set(E,G),g.set(F,G)}for(const{mesh:F}of o)F.geometry=q.get(F.geometry)??F.geometry;for(const F of k)F&&(F.mesh.geometry=q.get(F.mesh.geometry)??F.mesh.geometry);for(const F of u.crowd)if(F.actor){const{mesh:E}=F.actor;E.geometry=q.get(E.geometry)??E.geometry}},V}const bs=`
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
`;function ni(e){return e.minFilter=e.magFilter=Mo,e.generateMipmaps=!1,e.needsUpdate=!0,{value:e}}const El="./",Ol="?b=d72fab12b8ae";async function wo(e,t="auto"){const a=await fetch(El+e+Ol,{priority:t});if(!a.ok)throw Error(e+" HTTP "+a.status);return a}function ma(e){if(e.version!==1||!Number.isInteger(e.size)||e.size<1||e.grid.length!==3||!e.grid.every(t=>Number.isInteger(t)&&t>0)||!(e.step>0))throw Error("Wrong GI format")}async function Y1(e){const t=await(await wo(e+"bake.json")).json();ma(t);const[a,d,v]=await Promise.all(["lit","shed","sh"].map(async b=>new Uint8Array(await(await wo(e+b+".bin")).arrayBuffer())));return{meta:t,lit:a,off:d,volume:v}}async function Hl(e,t){if(!globalThis.DecompressionStream)return Y1(e);try{const d=(await wo("fast/"+t+".pack")).body.pipeThrough(new DecompressionStream("gzip")),v=new Uint8Array(await new Response(d).arrayBuffer()),b=v.indexOf(10);if(b<1||b>4096)throw Error("Missing bake header");const l=JSON.parse(new TextDecoder().decode(v.subarray(0,b)));ma(l);const i=b+1,n=l.size*l.size*4;if(v.length!==i+n*2+l.grid.reduce((h,f)=>h*f,24))throw Error("Invalid bake length");return{meta:l,lit:v.subarray(i,i+n),off:v.subarray(i+n,i+n*2),volume:v.subarray(i+n*2)}}catch(a){return console.warn("Retrying from original lightmaps.",a.message),Y1(e)}}function oi(e,t){const[a,d,v]=e.grid;if(t.length!==a*d*v*24)throw Error("Wrong probe count");const b=a*d*4,l=new Uint8Array(b),i=new Uint8Array(v*6),n=h=>h%6*v+Math.floor(h/6);for(let h=0;h<i.length;h++){if(i[h]||n(h)===h)continue;l.set(t.subarray(h*b,(h+1)*b));let f=h;for(;;){const g=n(f);if(i[f]=1,g===h)break;t.copyWithin(f*b,g*b,(g+1)*b),f=g}t.set(l,f*b)}return ni(new Oi(t,a,d*6,v))}function _l({meta:e,lit:t,off:a,volume:d}){const{size:v}=e;if(t.length!==v*v*4||a.length!==t.length)throw Error("Wrong lightmap size");const b=l=>ni(new zo(l,v,v,Ss,ea));return{fcLightmapLit:b(t),fcLightmapShed:b(a),fcProbeVolume:oi(e,d),fcProbeOrigin:{value:new pe(...e.origin)},fcProbeSize:{value:new pe(...e.grid)},fcProbeStep:{value:e.step}}}function Wl(){let t=(d=>d.replace(/fc[A-Z]\w*/g,v=>"d"+v).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(bs)+bs.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const a={};for(const d of["","d"])for(const v of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])a[d+"fc"+v]={value:null};return{glsl:t,uniforms:a}}async function ai(e=!1,t=()=>{}){const a=await Promise.all(["day","night"].map(async(b,l)=>{const i=l?"gi/night/":"gi/",n=await(e?Y1(i):Hl(i,b)),h=_l(n);return t(b),{path:i,meta:n.meta,uniforms:h}})),d={...a[0].uniforms,...Object.fromEntries(Object.entries(a[1].uniforms).map(([b,l])=>["d"+b,l]))};async function v(b){const l=a[b],i=l.meta;if(e||i.step<=.625)return;const n=await(await wo(l.path+"bake.json","low")).json();if(ma(n),n.step>=i.step||n.origin.join()!==i.origin.join()||n.grid.some((p,r)=>(p-1)*n.step!==(i.grid[r]-1)*i.step))return;const h=await(await wo(l.path+"sh.bin","low")).arrayBuffer(),f=oi(n,new Uint8Array(h));return{prefix:b?"d":"",t:f.value,meta:n}}return{uniforms:d,meta:a[0].meta,refine:v}}function Z1(e,t,a){const d=new As(e,t,t,a);return d.wrapS=d.wrapT=aa,d.magFilter=Mo,d.minFilter=sa,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,{value:d}}function Gl(e,t,a,d,v,b,l,i){const n=d-1,h=d*4,f=v*d/(510*b);let g=l*h;for(let p=l;p<i;p++){const r=p*h,y=(p-1&n)*h,x=(p+1&n)*h;for(let c=0;c<d;c++){const s=c*4+1,o=r+s,u=e[o];t[g++]=2*e[o-1]-u,t[g++]=2*e[o+1]-u,t[g++]=u;const m=(e[r+(c-1&n)*4+1]-e[r+(c+1&n)*4+1])*f,w=(e[y+s]-e[x+s])*f,k=127.5/Math.sqrt(1+m*m+w*w);a[g]=128+m*k,t[g++]=Math.trunc(128+w*k)}}}async function si(e){if(typeof createImageBitmap!="function")return e;const t=await fetch(e);if(!t.ok)throw Error("Unable to load "+e);return t.blob()}async function ii(e){if(typeof e!="string")return createImageBitmap(e);const t=new Image;return t.src=e,await t.decode(),t}function ri(e){e.close?e.close():e.removeAttribute("src")}async function K1(e=()=>{}){const t=document.createElement("canvas");try{const v=["alb","nrm","arh"],b=await Promise.all(v.map(h=>si("./fast/"+h+".webp"))),l=new Uint8Array(13*512*512*4),i=new Uint8Array(l.length);t.width=t.height=512;const n=t.getContext("2d",{willReadFrequently:!0});for(const[h,f]of v.entries()){const g=await ii(b[h]);try{if(g.width!==2048||g.height!==2048)throw Error("Material sheet size");for(let p=0;p<13;p++){n.drawImage(g,p%4*512,(p>>2)*512,512,512,0,0,512,512);const r=n.getImageData(0,0,512,512).data,y=p*512*512*4;if(h===1)for(let x=0;x<r.length;x+=4)l[y+x+3]=r[x],i[y+x+3]=r[x+1];else Xl(h===0?l:i,r,y)}}finally{ri(g)}e(f)}return{albedo:Z1(l,512,13),packedMap:Z1(i,512,13)}}catch(a){console.warn("Retrying with separate materials.",a.message);const d=await va(512);for(const v of["alb","nrm","arh"])e(v);return d}finally{t.width=t.height=0}}function Xl(e,t,a){for(let d=0;d<t.length;d+=4)e[a+d]=t[d],e[a+d+1]=t[d+1],e[a+d+2]=t[d+2]}const xs=e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength);async function va(e,t,a){const d=await(await fetch("./textures/sets.json")).json(),v=!!(t&&(a!=null&&a.copyTextureToTexture)),b=document.createElement("canvas");b.width=b.height=e;const l=b.getContext("2d",{willReadFrequently:!0});async function i(x){const c=await ii(await si(x));try{if(e===2048&&(c.width!==e||c.height!==e))throw Error("Invalid Ultra resolution: "+x);return l.drawImage(c,0,0,e,e),l.getImageData(0,0,e,e).data}finally{ri(c)}}const n=v?new zo(null,e,e):null,h=new pe,f=d.length,g=e*e*4,p=()=>Z1(v?null:new Uint8Array(g*f),e,f),r={packedMap:p(),albedo:p()};async function y(x,c,s){if(!v){x.image.data.set(c,s*g);return}await t(),n.image.data=xs(c),x.generateMipmaps=s===f-1,a.copyTextureToTexture(n,x,null,h.set(0,0,s)),n.image.data=null}try{if(v)for(const{value:s}of Object.values(r))s.source.dataReady=!1,await t(s);const x=e===2048,c=x?new Uint8ClampedArray(g):null;for(const[s,[o,,,u,m]]of d.entries()){const w=(x?"./hi/":"./textures/")+o+"-",k=x?["alb","relief"]:["alb","arh","nrm"],z=await Promise.allSettled(k.map(V=>i(w+V+".webp"))),S=z.find(V=>V.status==="rejected");if(S)throw S.reason;const L=xs(z[0].value),O=z[1].value;if(x){let V=performance.now();for(let M=0;M<e;M+=128)Gl(O,c,L,e,u,m,M,M+128),v&&performance.now()-V>5&&(await t(),V=performance.now())}else{const V=z[2].value;for(let M=0;M<g;M+=4)L[M+3]=V[M],O[M+3]=V[M+1]}await y(r.packedMap.value,x?c:O,s),await y(r.albedo.value,L,s)}if(t&&!v)for(const{value:s}of Object.values(r))await t(s);return r}catch(x){for(const{value:c}of Object.values(r))c.dispose();throw x}finally{n&&(n.image.data=null,n.dispose()),b.width=b.height=0}}const Co=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,ys=`const float INV_PI=.318309886;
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
`,ws=`in vec4 tint,params;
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
`,ks=`in vec4 pigments,props; in vec3 wp,wn;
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
 if((device||met>.48||id==10.)&&quality>.5&&rough<.65&&distance2<9.&&wp.y<19.){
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
`,$l=`// One short secondary ray per visible point, using the main camera depth.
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
`,Yl=`in vec2 vUv;out vec4 color;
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
`,Zl=`// Powered glass, its spill and the image in standing water share one drive.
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
`,Kl=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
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
`,Ql=`in vec2 vUv;out vec4 color;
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
`,ue=e=>({value:e}),o0=(...e)=>new pe(...e),Cn=(e=1,t=1,a=!1,d=!1)=>new Ko(e,t,{depthBuffer:a,depthTexture:a?new J1(e,t,D1):null,type:Gi,generateMipmaps:d,minFilter:d?sa:Mo}),Jl="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Wt=(e,t,a=Jl,d={})=>new Pt({glslVersion:Sn,vertexShader:a,fragmentShader:t,uniforms:e,depthWrite:!1,depthTest:!1,...d});function e3(e,t){return Promise.all([ai(e.capture,t),e.capture?va([512,1024,2048][e.tier]):K1(t)]).catch(a=>({error:a}))}async function l3(e,t,a,d=e3(a),v=()=>{},b=async()=>{}){Tr();const l=new $i({canvas:e,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!l.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const i=new Na(64,1,.039,155),n=new lo,h=new lo,f=new V1(-1,1,1,-1,0,1),g=new V1(-22.7,22.7,17.025,-17.025,.1,83),p={format:Wi,type:_i};function r(){if(a.capture)return!1;const le=l.getContext(),me=new Ko(4,4,{...p,depthBuffer:!1});try{return l.setRenderTarget(me),le.checkFramebufferStatus(le.FRAMEBUFFER)===le.FRAMEBUFFER_COMPLETE}finally{l.setRenderTarget(null),me.dispose()}}const y=r();function x(le,me){const xe=Cn(1,1,le,me);return y&&Object.assign(xe.texture,p),xe}const c=x(!0,!0),s=new Oe;let o=0;const u=x(!0,!1),m=x(!0,!0),w=new Ko(1,1,{format:js,type:ea,depthTexture:new J1(1,1,D1)}),k=Cn(),z=x(!1,!0),S=Cn(64,64,!1,!0);let L=Cn(),O=Cn(),V=new Oe,M=!0,I=0,D=!0;const W=Wl(),B={albedo:ue(null),packedMap:ue(null)};let q=o0(...xi).normalize(),F=new Oe,E=new Oe,G=new Oe;const Q=new Float32Array(16),P={figureScale:ue(1),exportBus:ue(1),contacts:ue(Q),roadLight:ue(null),feed:ue(new Hn(1,1)),cupSwing:ue(0),...W.uniforms,...B,rain:ue(0),shower:ue(0),rotor:ue(0),night:ue(0),supply:ue(1),time:ue(0),shed:ue(0),heat:ue(0),wet:ue(.78),flicker:ue(1),quality:ue(a.tier),lamp:ue(0),fog:ue(1),eye:ue(i.position),front:ue(o0()),sun:ue(q),sunlight:ue(o0(10.6,7.27,4.02)),shadow:ue(w.depthTexture),lightMatrix:ue(F),lampBounds:ue(null),practical:ue([]),power:ue([]),lights:ue(0),splash:ue(0),cloud:ue(0),mirrorEye:ue(o0()),bankEye:ue(o0()),mirrorY:ue(.009),lensEye:ue(new a0),mirror:ue(null),reflectOn:ue(0),reflectedView:ue(G),bankMap:ue(null),bankView:ue(s),bankOn:ue(0),worldClip:ue(new Oe),contactWeight:ue(0),clipInv:ue(E),size:ue(new Hn),zBuffer:ue(u.depthTexture),src:ue(u.texture),vol:ue(k.texture),meter:ue(null),bloom:ue(z.texture),ev:ue(0),previous:ue(V),t:ue(0),speed:ue(0),shutterMix:ue(0),focus:ue(6),edge:ue(1),roll:ue(0),hdr:ue(0),flare:ue(0),sunUV:ue(new Hn)},C=Ur();let Y=null,_=null;Object.assign(P,{pathWeight:ue(0),lightField:ue(null),rayRows:ue(C.data)});const X=Rr(P);function K(){return Y??(Y=Br().then(le=>{le&&(_=le.keys,P.lightField.value=A0(le.texture))}))}const j=e2(l.capabilities.maxFragmentUniforms),N=Co+f2+`
`+(j?"#define NEON_STRIPS "+j+`
`:"")+Zl+`
`,H=l.capabilities.maxFragmentUniforms>=288,J=(H?`#define TWO_LEVELS
`:"")+N+W.glsl+`
`+Or+`
`;Object.assign(P,{signCount:ue(0),signCenter:ue(null),signPanel:ue(null),signPower:ue(null)}),P.inspection=ue(Array.from({length:5},()=>new pe));const ne=Wt(P,J+ys+Zo+e1+ks,ws,{depthWrite:!0,depthTest:!0,side:P0}),T=Wt(P,`#define SHARD
`+J+ys+Zo+e1+ks,ws,{transparent:!0,side:P0,depthTest:!0,forceSinglePass:!0}),A=new Ce(new jt(128,32,16),Wt(P,Co+Er,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Xi,depthTest:!0}));A.renderOrder=4,n.add(A);let U=194;const R=()=>(U=Math.imul(1664525,U)+1013904223>>>0)/4294967296,$=new Ct,ae=[];for(let le=0;le<5900;le++)ae.push(R()*21-7.8,R()*8,R()*29-14.5);$.setAttribute("position",new dt(ae,3));const te=new Ts($,Wt(P,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",Co.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:go}));n.add(te);const ee=Wt({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:P0,colorWrite:!1}),Z=Wt(P,J+$l+`
`+Yl),se=new Ce(new nn(2,2),Z);se.frustumCulled=!1,h.add(se);function ie(le,me){se.material=le,l.setRenderTarget(me),l.render(h,f)}const re=Wt({src:P.src},Kl),oe=Wt({src:P.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),he=Wt({avg:ue(S.texture),old:ue(null),dt:ue(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),ve=Cn(1,1,!1,!0);P.softScene=ue(null);const ye=Wt(P,Ka+`
  in vec2 vUv;uniform sampler2D src,zBuffer;uniform vec4 lensEye;
  uniform mat4 clipInv;out vec4 color;
  void main(){
   color=isolateFar(src,zBuffer,vUv,vec2(clipInv[3].w-clipInv[2].w,2.*clipInv[2].w),lensEye);
  }`),je=Wt(P,Co+Ka+Ql),be=new Na,Ie=new Va(o0(0,1,0),-.009),Xe=P.size.value,He=new lo;for(const le of[ne,T,Z,re,oe,he,ee])He.add(new Ce(se.geometry,le));const Ut=new lo;Ut.add(new Ce(se.geometry,je)),l.setRenderTarget(u);const De=l.compileAsync(He,f);l.setRenderTarget(null);const u0=l.compileAsync(Ut,f),$e=typeof t=="function"?await t():t,Qe=Qr($e.events);P.roadLight.value=Qe.data;const yt=_r(n,P),jn=r2(n,P,$e.events),Et=b2($e),Yn=t2($e.labels,j);P.signCenter.value=Yn.centers,P.signPanel.value=Yn.panels,P.signPower.value=Yn.watts,P.practical.value=Et.positions,P.power.value=Et.power;const sn=new zo(Et.cells,128,128,Hi,D1);sn.needsUpdate=!0,P.lightTiles=ue(sn);let Po=Et.revision;P.lampBounds.value=Et.bounds,P.lights.value=$e.lights.length;const i1=W2(n,ne),r1=$2(n,ne),c1=J2(n,ne),Zn=qr(n,ne),l1=Y2(n,ne);function d0(le){for(const me of[le.index,...Object.values(le.attributes)])me==null||me.onUpload(function(){this.array=null})}function A0(le){var me;return!a.capture&&((me=le==null?void 0:le.image)!=null&&me.data)&&(le.onUpdate=xe=>{xe.image.data=null}),le}const j0=[];for(let[le,me]of $e.draws??W0($e)){$e.draws&&d0(me);let xe=new Ce(me,le==="glass"?T:ne);xe.name=le,xe.frustumCulled=!!$e.draws,xe.renderOrder=le==="glass"?2:le==="out"?1:0,n.add(xe),j0.push(xe)}const Tn=[["Hẻm 12 · Shop fittings",c2,16],["05 · Rack hardware",v2,10],["Hẻm OS · Desktop",l2,8]].map(([le,me,xe])=>{const Le=me();$e.draws&&d0(Le);const Te=new Ce(Le,ne);return Te.name=le,Te.matrixAutoUpdate=!1,n.add(Te),{mesh:Te,build:me,range:xe}});$e.parts.length=0,v("mesh"),await b();const f1=S2(Yi,n,!1,P.time,P.sun,P.sunlight),In=C2(n,P,Wt,R,N);let pt,It=null;const X0=new Rt;async function So(le){let me=performance.now();It=new Rt,n.add(It),It.add(X0),pt=P2(le,a);for(let[xe,Le,Te,qe,Ye=0,ht=0,L0=0]of $e.labels){performance.now()-me>25&&(await b(),me=performance.now());const q0=Bs(xe)?-1:xe.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(xe)?2.2:0,$0=/^(?:club-screen|run-\d|fab-(laser|mill|print|repair|matter)|owner-screen-|house-screen-|works-screen-|wing-screen|dock-screen-|wreck-screen-)/.test(xe),et=Wt({...P,screen:ue($0),luminous:ue(xe.startsWith("metro-")?1.8:xe.startsWith("river-shop")?.48:q0),print:ue(null)},J+p2+`uniform bool screen;uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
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
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let tt=new Ce(new nn(Te,qe),et);tt.position.set(...Le),tt.rotation.set(L0,Ye,ht),tt.renderOrder=1,(Le[1]+qe*.5<7?X0:It).add(tt),pt.bind(tt,xe,Le[1]>3.2)}v("print"),await Ot()}let p1;function Ot(){return p1??(p1=Ao())}async function Ao(){const le=await d;if(d=null,le.error)throw le.error;const[me,xe]=le;rn(me,xe),a.capture&&a.tier>0&&await K(),await pi,v("gpu"),await b()}function rn(le,me){for(const[xe,Le]of Object.entries({...le.uniforms,...me}))P[xe].value=A0(Le.value);W.refine=le.refine,W.meta=le.meta}let i0=0,T0=a.capture?a.tier:0,cn=!1,ln=0,I0=!1;const Ln=new Set;function jo(le){if(a.capture||!W.refine||Ln.has(le))return;Ln.add(le);const me=_t;W.refine(le).then(xe=>{if(!xe||me!==_t)return;const{prefix:Le,t:Te,meta:qe}=xe,Ye=P[Le+"fcProbeVolume"];Ye.value.dispose(),Ye.value=A0(Te),P[Le+"fcProbeSize"].value.set(...qe.grid),P[Le+"fcProbeStep"].value=qe.step}).catch(xe=>{console.warn("Using compact lighting.",xe.message)})}function To(){a.capture||!a.body||(a.tier&&jo(a.night>=.5?1:0),T0!==a.tier&&!I0&&de(a.tier).catch(le=>{le.name!=="AbortError"&&(console.warn("Keeping current materials.",le.message),a.tier=T0,Vt())}))}async function de(le,me=!1){const xe=++i0;I0=!0;try{await Me(le,xe,_t,me)}finally{xe===i0&&(I0=!1)}}async function Me(le,me,xe,Le){if(Rn)throw Error("Restoring graphics");if(le===T0){!Le&&a.tier!==le&&(a.tier=le,Vt());return}const Te=()=>{if(xe!==_t||me!==i0)throw new DOMException("Detail selection changed","AbortError")},qe=async ht=>{Te(),ht&&l.initTexture(A0(ht)),await b(),Te()},Ye=le===0?await K1():await va([512,1024,2048][le],qe,l);if(xe!==_t||me!==i0){Object.values(Ye).forEach(ht=>ht.value.dispose());return}for(const ht of Object.keys(Ye))P[ht].value.dispose(),P[ht].value=A0(Ye[ht].value);T0=le,!Le&&a.tier!==le&&(a.tier=le,Vt())}const _e=g2(),Ht=yr();let Je=1,gt=!1,Nt=null;function Vt(le=!1){le!==!0&&(_e.reset(),Je=1);const me=Math.max(1,e.clientWidth),xe=Math.max(1,e.clientHeight),[Le,Te]=gr(me,xe,devicePixelRatio,a.tier,Je,a.capture,a.adaptive);Xe.set(Le,Te),i.aspect=me/xe,i.fov=_0.radToDeg(2*Math.atan(1.196/Math.max(1.12,i.aspect))),i.updateProjectionMatrix(),(e.width!==Le||e.height!==Te)&&l.setSize(Le,Te,!1),u.setSize(Le,Te);const qe=a.adaptive&&!a.capture?Je:1;P.figureScale.value=qe;const Ye=[.33,.485,qe<.8?.51:qe<1?.62:.705][a.tier],ht=a.capture?Ye:[.32,.43,.54][a.tier];m.setSize(Math.ceil(Le*Ye),Math.ceil(Te*Ye)),k.setSize(Math.ceil(Le*ht),Math.ceil(Te*ht)),z.setSize(Math.ceil(Le/3),Math.ceil(Te/3));const L0=D2(Le,Te,a.tier);c.setSize(Math.max(1,Math.floor(Le*L0)),Math.max(1,Math.floor(Te*L0))),P.bankMap.value=null,P.bankOn.value=0;const q0=a.capture?4096:[2048,3072,4096][a.tier];w.setSize(q0,q0*.75),le?P.reflectOn.value=0:(D=!0,M=!0)}const Qt=yc(n,ne);G2(n,P);const ut=Ul(n,P,J,!!$e.draws&&!a.capture,$e.occluders),Ue=n.getObjectByName("Shift workers"),Re=rc(Ue,ne),h0=Kr(Ue,ne);function qn(){Zn.beforeDepth(),Ue.visible=In.group.visible=!1;const le=Nt?o0(Nt.x,6,Fs-18):gt?o0(-45,6,36):o0(7,4,0);g.position.copy(le).addScaledVector(q,40),g.lookAt(le),g.updateMatrixWorld(),F.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),jn.visible=te.visible=A.visible=!1,It&&(It.visible=!1),yt.visible=!1;for(const{mesh:me}of Tn)me.visible=!0;n.overrideMaterial=ee,j0.forEach(me=>{me.visible=me.name!=="glass",me.geometry.setDrawRange(0,1/0)}),l.setRenderTarget(w),l.render(n,g),n.overrideMaterial=null,j0.forEach(me=>me.visible=!0),jn.visible=te.visible=A.visible=!0,It&&(It.visible=!0),D=!1,In.group.visible=!0}const Jt=new Da,fn=new Da,wt=P.worldClip.value,it=o0(),rt=$e.draws?yi($e.occluders):null;function Kn(le,me,xe=G,Le=P.mirrorY.value,Te=m.height){var q0,$0;const qe=me?fn.setFromProjectionMatrix(xe):Jt;yt.visible=yt.geometry.boundingBox.distanceToPoint(i.position)<9,rt==null||rt.prepare(le.position,qe,me?Le:null),pt==null||pt.face(le,me?Te:u.height,rt);for(const{mesh:et,range:tt}of Tn){const F0=et.geometry.boundingBox;et.visible=qe.intersectsBox(F0)&&F0.distanceToPoint(i.position)<tt*(a.tier===0?.65:1)}const Ye=i.position,ht=Ye.x<-8.3||Ye.z<-19.5||Ye.z>22||Ye.x>31;jn.visible=Le<0||Ye.x<92&&(ht||Ye.y>4.52),X0.visible=le.position.y<15||P.front.value.y<-.54||!(($0=(q0=a.body)==null?void 0:q0.bike)!=null&&$0.sky);const L0=Math.max(720,u.height/Je)*.5*le.projectionMatrix.elements[5];for(const et of j0){const tt=et.geometry.boundingBox;if(et.visible=!(me&&(et.name==="glass"||et.name==="detail"&&Le>=0))&&!(et.name==="detail"&&tt&&le.position.y>16&&tt.max.y<5)&&(!$e.draws||!tt||(tt.max.x>-30||le.position.x<-17||tt.min.z<26||le.position.y>7)&&qe.intersectsBox(tt)),et.visible&&tt&&(rt!=null&&rt.hides(tt))&&(et.visible=!1),et.visible&&et.geometry.userData.ends){const F0=ki(et.geometry.userData.ends,tt.distanceToPoint(le.position),L0);et.geometry.setDrawRange(0,F0),F0||(et.visible=!1)}}}const at=o0(),e0=o0(),Fn=new Va,St=new a0,Qn=new a0;function Jn(le,me,xe){(me===c?P.bankEye:P.mirrorEye).value.copy(i.position),Ie.constant=-le,be.copy(i),be.position.y=-2*Ie.constant-i.position.y,i.getWorldDirection(at),at.y*=-1,be.up.set(0,1,0).applyQuaternion(i.quaternion),be.up.y*=-1,be.lookAt(e0.copy(be.position).add(at)),be.updateMatrixWorld();const Te=Fn.copy(Ie).applyMatrix4(be.matrixWorldInverse);St.set(Te.normal.x,Te.normal.y,Te.normal.z,Te.constant);const qe=be.projectionMatrix.elements;Qn.set((Math.sign(St.x)+qe[8])/qe[0],(Math.sign(St.y)+qe[9])/qe[5],-1,(1+qe[10])/qe[14]),St.multiplyScalar(2/St.dot(Qn)),qe[2]=St.x,qe[6]=St.y,qe[10]=St.z+1,qe[14]=St.w,be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),xe.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),P.eye.value=be.position,be.getWorldDirection(P.front.value),Kn(be,!0,xe,le,me.height),l.setRenderTarget(me),l.render(n,be)}let _t=0,Rn=!1;$e.draws&&(e.addEventListener("webglcontextlost",le=>{le.preventDefault(),_t++,Rn=!0,i0++,I0=!1,clearTimeout(ln)}),e.addEventListener("webglcontextrestored",async()=>{const le=_t;try{const[me,xe,Le]=await Promise.all([wi(b,203909,!0),ai(!1),K1()]);if(le!==_t)return;me.draws.forEach(([,Te],qe)=>{d0(Te),j0[qe].geometry=Te});for(const Te of Tn){const qe=Te.build();d0(qe),Te.mesh.geometry=qe}ut.restore(),X.release(),P.lightField.value=null,_=Y=null,$e.draws=me.draws,rn(xe,Le),T0=i0=0,Ln.clear(),M=D=!0,Rn=!1}catch(me){if(le!==_t)return;console.error("Graphics recovery failed",me);const xe=document.getElementById("fail");xe&&(xe.hidden=!1,xe.textContent="Graphics unavailable. Reload to reconnect.")}}));function ci(){if(!Rn){cn=!0,i0++,I0=!1,clearTimeout(ln),T0>0&&(ln=setTimeout(()=>{cn&&!Rn&&de(0,!0).catch(le=>{le.name!=="AbortError"&&console.warn("Could not park materials.",le.message)})},3e3)),X.release(),o=0,P.bankMap.value=null,P.bankOn.value=0,P.mirror.value=null,P.reflectOn.value=0,pt==null||pt.trim(!0);for(const le of[u,m,c,w,k,z,S,L,O,ve])le.dispose();M=D=!0}}function li(le,me,xe){var ya,wa,ka,Ma,za,Pa,Sa,Aa,ja,Ta,Ia,La,qa,Fa;if(Rn)return;cn&&(cn=!1,clearTimeout(ln),i0++,I0=!1),I>=3&&To();const Le=_e.step(a.pacingDt??me,!a.capture&&!!a.adaptive);Le!==Je&&(Je=Le,Vt(!0));const Te=i.position.z>180&&!a.metro?Rs(i.position):null;Te!==Nt&&(Nt=Te,D=!0);const qe=i.position.x<(gt?-22:-24)&&i.position.z>23&&i.position.z<180;qe!==gt&&(gt=qe,D=!0);const Ye=P.feed.value,ht=M?1:1-Math.exp(-me*9);P.exportBus.value+=((((ya=xe.served)==null?void 0:ya.D)===!1?0:1)-P.exportBus.value)*ht,Ye.x+=((((wa=xe.served)==null?void 0:wa.B)===!1?.035:1)-Ye.x)*ht,Ye.y+=((((ka=xe.served)==null?void 0:ka.C)===!1?.025:1)-Ye.y)*ht,Et.update(i.position,xe,me,M,a.night??0),Et.revision!==Po&&(sn.needsUpdate=!0,Po=Et.revision);const L0=a.rays!==!1&&a.tier>0;L0?(Y||K(),_&&X.update(l,C.update(Et,(Ma=a.body)==null?void 0:Ma.doors,_))):X.release();const q0=L0&&_;P.pathWeight.value=q0?M||a.capture?1:Math.min(1,P.pathWeight.value+me*3.6):0,P.contactWeight.value=a.contact===!1?0:P.pathWeight.value,Qe.update((za=a.body)==null?void 0:za.bike),P.signCount.value=It?Yn.update(i.position,a.tier):0,Qt(i.position),i.updateMatrixWorld(),i.getWorldDirection(P.front.value),E.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),M&&V.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),P.night.value=a.night??0,P.supply.value=a.supply??1,pt==null||pt.begin(I,le,{state:xe,copies:a.copies,licensed:a.licensed,posted:a.posted,bookings:a.bookings,cargo:a.cargo,lease:a.lease,exportMW:a.exportMW,arrayMW:a.arrayMW,punk:a.punk,net:a.net,rack:P.supply.value,night:P.night.value,fab:a.fab||{},supply:P.supply.value},l,i),P.cloud.value=a.cloud||0,P.rain.value=a.rain||0,P.shower.value=+!!a.shower,In.update(),P.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-P.night.value)*(1-.83*(a.cloud||0))),P.rotor.value=Ht.step(P.supply.value,me),P.shutterMix.value=M?0:br(me),P.time.value=P.t.value=le,P.heat.value=Math.max(0,(xe.temp-90)/60),P.shed.value+=((a.dark??xe.dark)-P.shed.value)*(M?1:1-Math.exp(-me*2.4)),P.flicker.value=.981+.017*Math.sin(47*le)-.25*Math.pow(.5+.5*Math.sin(16.32*le),23)*P.shed.value,P.lamp.value=a.lamp&&!i.userData.monitor?1:0,P.contacts.value=((Sa=(Pa=a.body)==null?void 0:Pa.ripples)==null?void 0:Sa.data)??Q,P.wet.value=a.film??Math.min(1,a.wet*(1-.985*(a.summer||0))+P.rain.value),P.ev.value=a.ev+(i.userData.monitorEV||0)+.17*(a.summer||0),P.fog.value=a.fog+.71*P.rain.value,P.quality.value=a.tier,P.speed.value=a.motion??.5,P.focus.value=a.focus||6,P.edge.value=a.lens?1:0,P.splash.value=Math.max(0,1-Math.abs(le%23-8)*.5);const $0=a.sunset||0;Math.abs(q.y-(.41-$0*.115)/Math.hypot(.84,.41-$0*.115,.32))>.0018&&(q.set(-.84,.41-$0*.115,-.32).normalize(),D=!0),r1(le),c1(le,a),l1(a.metro,i.position),i1((Aa=a.body)==null?void 0:Aa.doors)&&(D=!0),f1(i),D&&qn(),Ue.visible=!0,Zn(le,me,a,i.position),Jt.setFromProjectionMatrix(wt.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),Re(a.body,le,i,Jt.planes);const et=q2(i,Jt),tt=et??.009;P.mirrorY.value!==tt&&(P.mirrorY.value=tt,P.bankMap.value=null,P.reflectOn.value=0);const F0=xr(i)&&P.wet.value>.015&&i.position.y>tt&&i.position.y<5.6&&!(i.position.z>15&&i.position.y>3.2),ga=a.reflect&&(et!==null||F0),ui=et===null?Es(a.tier):a.tier===0&&!a.capture?2:1,u1=H&&a.reflect&&F0&&i.position.y>.009&&P.wet.value>.12&&V2(Jt,et)&&!(a.capture&&a.bank===!1);u1||(P.bankMap.value=null,o>0&&(o=a.reflect?o-1:0,o||c.dispose()));const Io=u1&&(M||!P.bankMap.value||I%[6,3,2][a.tier]===0),ba=ga&&(M||!P.reflectOn.value||Io||I%ui===0);ut(a.body??null,!!a.third||!!i.userData.monitor,le,P.night.value,a.capture?null:Jt.planes,ba?tt:null),h0((ja=a.body)==null?void 0:ja.daily);const xa=it.copy(i.position).addScaledVector(q,50).project(i);if(P.sunUV.value.set(.5+.5*xa.x,.5+.5*xa.y),P.flare.value=i.position.x<7.8&&P.front.value.dot(q)>.48?.087*P.sunlight.value.x/10.6:0,!a.reflect&&P.mirror.value&&(P.mirror.value=null,P.reflectOn.value=0,m.dispose()),ba){ut.beforeMirror(i.position,((Ta=a.body)==null?void 0:Ta.talking)>0?a.body.talking:null,et===null);const gi=P.bankMap.value;P.mirror.value=P.bankMap.value=null,P.reflectOn.value=0,te.visible=!1;try{Jn(tt,m,G),Io&&Jn(.009,c,s)}finally{P.eye.value=i.position,i.getWorldDirection(P.front.value),te.visible=!0,ut.afterMirror()}P.mirror.value=m.texture,P.bankMap.value=Io?c.texture:gi,Io&&(o=90),P.reflectOn.value=1}else ga||(P.reflectOn.value=0);P.bankOn.value=+u1;const di=a.portrait!==!1&&(!!a.body||!!a.portrait)&&!((Ia=a.body)!=null&&Ia.bike)&&!((La=a.body)!=null&&La.daily)&&!i.userData.monitor,hi=a.capture&&a.portraitActor&&!a.body?{talking:a.portraitActor}:a.body,mi=ut.eyeFocus(i,hi,me,M,di),Lo=a.portrait!==!1&&!i.userData.monitor&&((Fa=(qa=a.body)==null?void 0:qa.daily)==null?void 0:Fa.lensInfo)||mi,vi=a.capture&&!a.body&&a.fStop?Math.max(1,a.fStop):1.45;P.lensEye.value.set(Lo.metres,Lo.halfSpan,E2(i.projectionMatrix.elements[5],Lo.metres,vi)*u.height*Lo.strength,Math.min(15,u.height*.018)),Kn(i,!1),l.setRenderTarget(u),l.render(n,i),ie(Z,k),ie(re,z),ie(oe,S),he.uniforms.old.value=L.texture,he.uniforms.dt.value=M?12:me,ie(he,O),P.meter.value=O.texture,[O,L]=[L,O],P.lensEye.value.z>.01?(ve.setSize(Math.ceil(u.width/2),Math.ceil(u.height/2)),P.softScene.value=null,ie(ye,ve),P.softScene.value=ve.texture):P.softScene.value=null,ie(je,null),pt==null||pt.trim(),V.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),M=!1,I++}Vt(),l.setRenderTarget(u);const fi=l.compileAsync(n,i);l.setRenderTarget(null);const pi=Promise.all([fi,De,u0]);return a.capture&&await Ot(),await b(),{cam:i,renderer:l,render:li,resize:Vt,quality:de,park:ci,get gi(){return W.meta},addDecals:So,uniforms:P,resetMeter(){M=!0},triangles:j0.reduce((le,me)=>le+me.geometry.index.count/3,0)+Tn.reduce((le,{mesh:me})=>le+me.geometry.attributes.position.count/3,0)}}export{l3 as engine,e3 as preload};
