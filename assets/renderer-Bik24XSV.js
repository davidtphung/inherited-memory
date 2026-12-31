import{b as Wn,m as Io,r as Hn,a as zi,c as Oa,S as Pi,w as Si,g as Ai,p as ji}from"./build-Bkze5VEW.js";import{t as Ls,i as r1,q as c1,a as Ti,p as Ii,b as Li,f as Fs,s as qs,c as Fi,d as qi}from"./club-DIDqPR11.js";import{t as Ve,r as Lt,s as rt,cC as ia,g as K0,bD as bt,d0 as r0,V as fe,q as At,cL as _n,d5 as jn,bK as G1,cy as J0,cx as un,cp as It,n as ra,as as Ri,af as Ni,a7 as Lo,b as l1,U as ca,aH as Di,cX as bo,bk as Bi,bP as q0,cm as Fo,i as Rs,aC as Vi,bx as Ns,aF as Ds,aa as Ci,ca as c0,d9 as R0,d1 as Rt,cl as tt,aw as s0,C as it,ce as Gn,d7 as a0,cU as _t,a as sn,ct as Nt,M as Oe,ak as Bs,cA as i0,cd as g1,ao as St,D as An,S as la,bt as Po,cH as fa,cP as Vs,cr as Ui,cZ as Ei,cY as w1,cO as Oi,cz as b1,bF as Gt,cf as Hi,bL as Gi,cs as Cs,cu as _i,a5 as pa,cM as Us,L as ua,d4 as Es,cn as Wi,b$ as Xi,P as Ha,m as _1,aj as Ga,aJ as $i,F as _a,ay as Yi,aE as Zi,H as Ki,B as Qi}from"./geometry-BZTEUwC5.js";import{W as Ji,T as er}from"./webgl-D_avGAQ3.js";import{p as z0,t as W1,c as k1,a as tr,g as f1,s as nr,k as Os,l as or,b as ar,i as Wa,f as sr,d as da,e as I0,r as Hs,m as Gs,h as _s,j as Qo,n as ir,o as rr,q as p1,u as cr,v as lr,w as Mo,x as fr,y as Xa,z as pr,A as ur,B as dr,C as qt,D as Dt,E as hr,F as mr,G as vr,H as F0,I as $a,J as Ws,K as gr,L as br,M as xr,N as at,O as yr,P as wr,Q as kr,R as Mr,S as zr,T as Pr,U as Sr,V as Ar,W as jr}from"./index--6HISGUN.js";import{b as Jo,d as Tr,l as Ya,o as Ir,g as Za,r as Ka,a as Lr,s as b0}from"./runoff-BVOkI3xE.js";import{s as N0,p as Fr,m as qr,d as Rr,a as Nr,t as Dr,b as Br}from"./supper-BrtHe5FC.js";function Vr(){const e=[],n=(u,s)=>e.push({g:u,mat:s,o:{},gain:1}),t=[],d=[];for(let u=0;u<19;u++){const s=t.length/3;for(let y=0;y<=7;y++)for(let b=0;b<=4;b++){const c=y/7,a=b/4,r=.185+c*(r1.r-.185),l=2*Math.PI*u/19+.45*c-.19*c*c+(.279-.062*c)*a,h=(a-.5)*(.123+.024*c)-.036*Math.sin(a*Math.PI)+.036*c*c;if(t.push(h,r*Math.cos(l),r*Math.sin(l)),b===4||y===7)continue;const w=s+y*5+b,k=w+4+1;d.push(w,w+1,k,k,w+1,k+1)}}const i=new Lt;i.setAttribute("position",new rt(t,3)),i.setIndex(d),i.computeVertexNormals(),n(i,[11,"a0b8ba",.56]);const o=(u,s,y,b)=>n(new jn(s,y,5,36).rotateY(Math.PI/2).translate(u,0,0),b),m=new ia([[.001,-.262],[.049,-.257],[.119,-.221],[.185,-.132],[.219,-.034],[.22,.101]].map(([u,s])=>new K0(u,s)),30);n(m.rotateZ(-Math.PI/2),[12,"274859",.34]),o(-.145,.181,.01,[12,"e6b645",.31]),o(.077,r1.r,.022,[11,"aeb0a9",.72]);for(const u of[0,.42,.84])n(new bt(.061,.012,.026).rotateZ(.46).translate(-.091,.199,0).rotateX(u),[12,"f7e2b1",.23]);const f=Wn({parts:e})[0][1],v=f.attributes.params;for(let u=0;u<v.count;u++)v.setXY(u,-3,-2.364);return f.computeBoundingSphere(),f}function Cr(){const e=[],n=[],t=[];for(const[p,i]of Ls.entries())for(let o=0;o<22;o++){const m=e.length/3;for(let f=0;f<4;f++)e.push(26.455,12.045,i),n.push(f%2*2-1,(f>>1)*2-1,(o+.67*p)/22,Math.cos(o*5.13+p));t.push(m,m+1,m+2,m+1,m+3,m+2)}const d=new Lt;d.setAttribute("position",new rt(e,3)),d.setAttribute("seed",new rt(n,4)),d.setIndex(t),d.boundingSphere=new r0(new fe(27,15,-29),7);const g=new At({uniforms:{clock:{value:0},density:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),x=new Ve(d,g);return x.name="Mưa Nắng · vapour",x.visible=!1,x}function Ur(e,n){const t=Vr(),d=Ls.map((m,f)=>{const v=new Ve(t,n);return v.name="GT 0"+(f+1)+" · Mưa Nắng",v.position.set(r1.x,r1.y,m),e.add(v),v}),g=Cr();e.add(g);const x=()=>{g.visible=!1};let p=0,i=0;function o(m,f,v,u){const s=_n.clamp((v.exportMW||0)/6,0,1),y=s>p?.86:2.2,b=Math.max(0,f),c=-Math.expm1(-b/y);i=(i+12.43*(s*b+(p-s)*c*y))%(2*Math.PI),p+=(s-p)*c;for(let a=0;a<d.length;a++){const r=d[a];r.visible=r.position.distanceToSquared(u)<36**2,r.rotation.x=i+a*1.17}return g.visible=p>.015&&g.geometry.boundingSphere.center.distanceToSquared(u)<65**2,g.material.uniforms.clock.value=m,g.material.uniforms.density.value=p*(.062-.042*(v.night||0)),p}return o.beforeDepth=x,o}const Er=`// Updated only on a fixture hand-off or a moving leaf. Each pixel is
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
`;function Or(e){const n=new G1(-1,1,1,-1,0,1),t=new J0;t.setAttribute("position",new rt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,2,1,3]);const d=new un(new Float32Array(96),1).setUsage(It);t.setAttribute("fixture",d);const g=new ra(1,1,Ri);g.compareFunction=Ni,g.minFilter=g.magFilter=Lo;const x=new l1(1,1,{depthTexture:g,format:Di,type:ca}),p=g.clone();p.needsUpdate=!0,Object.assign(e,{byLamp:{value:p},tintedLeaf:{value:null},raySize:{value:160}});const i=new bo,o=new At({glslVersion:q0,uniforms:e,fragmentShader:Er,depthFunc:Bi,depthWrite:!0,depthTest:!0,vertexShader:`in float fixture;
  uniform highp sampler2D rayRows;
  uniform vec4 practical[96];
  flat out int slot;flat out vec2 meta;flat out vec3 origin;
  void main(){
   slot=int(fixture);
   origin=practical[slot].xyz;
   meta=texelFetch(rayRows,ivec2(slot,0),0).xy;
   vec2 xy=vec2(slot%12,slot/12)+(position.xy*.5+.5);
   gl_Position=vec4(xy/vec2(6.,4.)-1.,0.,1.);
  }`}),m=new Ve(t,o);m.frustumCulled=!1,i.add(m);const f=new Float32Array(e.rayRows.value.image.data.length);function v(s,y){const b=e.byLamp.value===p;if(!y&&!b)return;const c=e.rayRows.value.image.data;let a=0;for(let w=0;w<96;w++){let k=b;for(let M=4*w;M<c.length;M+=384)for(let P=M;P<M+4;P++)c[P]!==f[P]&&(k=!0,f[P]=c[P]);k&&(d.array[a++]=w)}if(!a)return;const r=e.lightField.value.image.width;e.raySize.value=r,x.setSize(12*(r+4),8*(r+4)),t.instanceCount=a,d.needsUpdate=!0;const l=s.autoClear,h=s.getRenderTarget();try{s.autoClear=!1,s.setRenderTarget(x),s.render(i,n),e.byLamp.value=x.depthTexture,e.tintedLeaf.value=x.texture}finally{s.autoClear=l,s.setRenderTarget(h)}}function u(){e.byLamp.value!==p&&(x.dispose(),e.byLamp.value=p,e.tintedLeaf.value=null)}return{update:v,release:u}}const Hr="./",Gr="?b=d72fab12b8ae",x0=96,M1=8,Xs=(e,n,t)=>Math.fround(e)+","+Math.fround(n)+","+Math.fround(t);function _r(e){const n=e.indexOf(10);if(n<1||n>32768)throw Error("Bad light field header");const{version:t,side:d,lamps:g}=JSON.parse(new TextDecoder().decode(e.subarray(0,n)));if(t!==1||!Number.isInteger(d)||d<16||d>512||!Array.isArray(g)||g.length>256||!g.length||e.length!==n+1+d*d*g.length)throw Error("Invalid light field");const x=new Map;for(const i of g){if(!Array.isArray(i)||i.length!==3||!i.every(o=>Number.isFinite(o)&&Number.isFinite(Math.fround(o))))throw Error("Invalid light origin");x.set(Xs(...i),x.size)}if(x.size!==g.length)throw Error("Repeated light origin");const p=new Ns(e.subarray(n+1),d,d,g.length);return p.format=Ds,p.minFilter=p.magFilter=Ci,p.needsUpdate=!0,{texture:p,keys:x}}async function Wr(){if(!globalThis.DecompressionStream)return null;try{const e=await fetch(Hr+"fast/traced.pack"+Gr,{priority:"low"});if(!e.ok)throw Error("Light field HTTP "+e.status);const n=e.body.pipeThrough(new DecompressionStream("gzip"));return _r(new Uint8Array(await new Response(n).arrayBuffer()))}catch(e){return console.warn("Using direct lighting without the static shadow field.",e.message),null}}function Xr(e,n,t,d){const g=e.kind==="roller",x=e.kind==="bamboo",p=e.kind==="frosted",i=e.w*.5,o=g?W1(e,0,n):0,m=x?W1(e,1,n):p?i*n:0;t[d]=e.x+(e.axis==="z"?m:0),t[d+1]=e.y+(o+e.h)*.5,t[d+2]=e.z+(e.axis==="x"?m:0),t[d+3]=(e.axis==="x"?1:-1)*(e.kind==="gate"?.31:e.kind==="frosted"?.48:x?.93:1),t[d+4]=p?i*(1-n):i,t[d+5]=(e.h-o)*.5,t[d+6]=x||g||p?0:i*n,t[d+7]=0}function $r(){const e=new Float32Array(x0*4*(1+M1*2)),n=new Fo(e,x0,1+M1*2,Rs,Vi),t=new Float64Array(z0.length).fill(-1),d=new Float32Array(8),g=Array.from({length:x0},()=>[]);let x=-1,p=null;function i(o,m,f){let v=x!==o.revision||p!==f;const u=m==null?void 0:m.list;for(let s=0;s<z0.length;s++){const y=u?u[s].f:z0[s].court?0:1;t[s]!==y&&(t[s]=y,v=!0)}if(!v)return!1;if(x!==o.revision||p!==f){p=f,x=o.revision;const s=o.positions;for(let y=0;y<x0;y++){const b=y*4,c=s[b],a=s[b+1],r=s[b+2],l=g[y];e[b]=(f==null?void 0:f.get(Xs(c,a,r)))??-1,l.length=0;for(let h=0;h<z0.length;h++){const w=z0[h],k=w.axis==="x",M=k?c-w.x:r-w.z,P=Math.max(0,Math.abs(k?r-w.z:c-w.x)-w.w*(w.kind==="bamboo"?1.5:.5)),L=Math.max(0,w.y-a,a-w.y-w.h);M*M+L*L+P*P<54.5&&l.push(h)}}}for(let s=0;s<x0;s++){let y=0;for(const b of g[s]){const c=z0[b],a=t[b];if(a>=.999&&c.kind!=="roller"&&c.kind!=="bamboo")continue;if(y===M1)break;Xr(c,a,d,0);const r=4*(s+x0*(1+2*y));for(let l=0;l<4;l++)e[r+l]=d[l],e[r+x0*4+l]=d[4+l];y++}e[4*s+1]=y}return n.needsUpdate=!0,!0}return{data:n,update:i,candidates:g}}const Yr=`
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

`,Zr=`// The direct renderer shares one radial depth cache across still scenery,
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
`;function Kr(){const e=[];function n(p,i,o,m,f,v,u){const s=new bt(m,f,v).translate(p,i,o);s.setAttribute("part",new R0(new Uint8Array(24).fill(u),1)),e.push(s)}n(0,0,.002,.071,.107,.005,0),n(0,.009,.009,.056,.061,.011,1),n(0,.009,.016,.049,.052,.004,2),n(0,-.035,.009,.054,.014,.009,3);for(const p of[-1,1])n(p*.029,.009,.012,.005,.018,.017,4);const t=new J0().copy(Io(e)),d=new Float32Array(4*k1),g=new c0,x=new fe;for(let p=0;p<k1;p++)d.set(tr(p),4*p),g.expandByPoint(x.fromArray(d,4*p));return t.boundingBox=g.expandByVector(new fe(.036,.054,.021)),t.boundingSphere=t.boundingBox.getBoundingSphere(new r0),t.setAttribute("socket",new un(d,4)),t.instanceCount=k1,t}function Qr(e,n){const t=Kr(),d=new At({glslVersion:q0,uniforms:n,vertexShader:`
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
   }`}),g=new Ve(t,d);return g.name="Hall 4 · DANCO export array",g.matrixAutoUpdate=!1,g.visible=!1,e.add(g),g}const{sin:Ce,cos:$e,PI:P0}=Math,zo=P0*2,Mn=(...e)=>new fe(...e),Qa={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],silk:[10,"ebcf99"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},Jr=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function Ja(e,n,t=0){const d=e?.244*n:.042+.159*n;if(!e)return[d,.0028+.08*d,0];if(e<0)return[d,-.0028,0];const g=-.119*t,x=f1.pivot[0]*.001,p=f1.pivot[1]*.001,i=d-x,o=.0028+.08*d-p;return[x+$e(g)*i-Ce(g)*o,p+Ce(g)*i+$e(g)*o,0]}function e2(e,n){const t=[];let d=0;function g(a,r,l=1){t.push({name:a,mat:Qa[a]||Hn[a],gain:l,g:r,o:{}})}function x(a,r,l,h,w,k,M,P=0,L=1){g(a,new Rt(1,14,9).scale(w,k,M).rotateZ(P).translate(r,l,h),L)}function p(a,r,l,h,w){g(a,new tt(l,h,w,32).translate(0,r,0))}function i(a,r,l,h,w=h){const k=Mn(...r),M=Mn(...l),P=M.clone().sub(k),L=k.add(M).multiplyScalar(.5),H=new tt(w,h,P.length(),8);H.applyQuaternion(new _t().setFromUnitVectors(Mn(0,1,0),P.normalize())),g(a,H.translate(L.x,L.y,L.z))}function o(a,r,l,h=11){const w=new Gn(r.map(k=>Mn(...k)));g(a,new a0(w,h,l,5))}function m(a,r,l,h){g(a,new jn(l,h,6,36).rotateX(P0/2).translate(0,r,0))}const{form:f,id:v}=n,u=f==="broth",s=f==="bread",y=v==="bun"||v==="rieu";if(e==="bowl"){g("porcelain",new ia(Jr.map(a=>new K0(...a)),40),1.32),m("jade",.039,.109,.0032),m("rim",.05,.112,.0021),m("jade",-.045,.052,.0035);for(let a=0;a<22;a++){const r=a*zo/22;for(const l of[-1,1]){const h=new Rt(1,6,4).scale(.004,.014,.0015);h.rotateZ(.5*l).rotateX(.31).translate(.0055*l,.016,.104).rotateY(r),g(a%3?"jade":"rim",h)}}if(p(u?y?"chilli":"soup":"milk",.024,.101,.096,.014),u)for(let a=0;a<19;a++){const r=[];for(let l=0;l<=10;l++){const h=.04+.017*Ce(l*.85+a*.49),w=l*.57+a*.78;r.push([$e(w)*h+.011*$e(a),.032+.005*Ce(l+a),Ce(w)*h+.019*Ce(a)])}o("milk",r,.002,24)}else{for(let a=0;a<80;a++){const r=a*2.399,l=.081*Math.sqrt(a/80);x(v==="xoi"&&a%3?"yellow":"milk",Ce(r)*l,.034+.009*$e(l*14),l*$e(r),.009,.004,.005,Ce(a))}v!=="xoi"&&(x("porcelain",.038,.046,-.014,.047,.009,.049),x("yellow",.04,.053,-.017,.02,.013,.019))}if(v==="pho"||v==="bun"){for(let a=0;a<5;a++){const r=a*.453-.36,l=a*2.71,h=(P,L,H)=>{const N=.0045*Ce(P*190+l)+.0019*$e(H*307+l);return Mn(P,.038+.0015*a+L+N+H*.32,.064+H).applyAxisAngle(Mn(0,1,0),r-1.38)},w=new Rt(1,16,8).scale(.026,.0035,.013),k=w.attributes.position;for(let P=0;P<k.count;P++){const L=h(k.getX(P),k.getY(P),k.getZ(P));k.setXYZ(P,L.x,L.y,L.z)}w.computeVertexNormals(),g("brisket",w,.94+.09*(a%3));const M=[];for(let P=-6;P<=6;P++){const L=P/7;M.push(h(.026*L,.0013,.012*Math.sqrt(1-L*L)).toArray())}o("marrow",M,.00128,12)}for(let a=0;a<5;a++){const r=a*2.39;g("onion",new jn(.0055,.00115,5,14).rotateX(1.31+.39*$e(r)).rotateZ(.19*Ce(r)).translate(.04*$e(r),.041+.002*Ce(r),.04*Ce(r)))}for(let a=0;a<3;a++)g(a===1?"herb":"basil",new Rt(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(a*.84-.78).translate(.04,.04,-.029))}else for(let a=0;a<6;a++){const r=a*.43-.28;x(v==="ca"?"cut":v==="rieu"?"shrimp":v==="meal"||v==="xoi"?"mustard":"pork",-.049*$e(r),.046,.06*Ce(r),.02,.007,.015,a*.52,1.23)}for(let a=0;a<26;a++){const r=a*13.21,l=.053+.03*Ce(a*4.33);x(a%7===0?"red":a%2?"cuke":"herb",l*$e(r),(u?.038:.054)+.004*Ce(a*3.7),l*Ce(r),.003,.002,a%3?.005:.011,a*1.76)}if(u)for(let a=0;a<9;a++){const r=a*.31;x("chilli",$e(r)*.082,.032,Ce(r)*.082,.005,.001,.005)}}else if(e==="sticks"){const a=u?2:1;for(let r=0;r<a;r++){const l=u?2*r-1:0;l>0&&(d=t.reduce((P,L)=>P+L.g.attributes.position.count,0));const h=P=>Ja(l,P),w=h(0),k=h(.831),M=h(1);i(u?"cardboard":"metal",w,k,.0022,.0042),i(u?"maroon":"brass",k,M,.0042,.0047),u&&i("rim",k,h(.867),.0046)}if(!u){i("metal",[.03,4e-4,0],Ja(0,0),.0033,.0022);const r=new Rt(1,24,12).scale(.024,.0012,.016),l=r.attributes.position;for(let h=0;h<l.count;h++){const w=l.getX(h),k=l.getZ(h);l.setY(h,l.getY(h)+.006*((w/.024)**2+(k/.016)**2))}r.rotateZ(-.147).translate(.009,-.001,0).computeVertexNormals(),g("metal",r)}}else if(e==="mouthful"){if(u)for(let a=0;a<6;a++)o(a%2?"milk":"silk",[[0,0,0],[0,-.08,0]],.0017,24);else x("milk",.006,.006,0,.017,.007,.013,-.147),x(v==="tam"?"pork":"yellow",.006,.013,0,.009,.005,.007,-.147);u||x("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(e==="cup"){p("mug",-.033,.044,.033,.087),m("rim",-.074,.032,.002),m("ivory",.009,.044,.0024);for(let a=0;a<26;a++){const r=a*zo/26;i("jade",[.033*Ce(r),-.066,.033*$e(r)],[.044*Ce(r),.009,.044*$e(r)],.0012)}m("metal",.075,.047,.002),g("jade",new tt(.047,.044,.065,36,1,!0).translate(0,.042,0)),m("ivory",.02,.045,.0015);for(let a=0;a<4;a++){const r=a*P0/2;i("metal",[.043*Ce(r),.01,.043*$e(r)],[.047*Ce(r),.075,.047*$e(r)],.001)}o("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(e==="liquid"){p(v==="lime"?"cuke":v,.035,.046,.043,.066),v==="coffee"&&m("cut",.063,.044,.002);for(let a=0;a<6;a++){const r=a*zo/6;g("ice",new bt(.018,.017,.019).rotateZ(.51*a).rotateX(r).translate(.026*$e(r),.069,.026*Ce(r)))}v==="lime"&&x("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(e==="wrap"){if(s){x("crust",0,.014,-.109,.042,.027,.116,0,1.48),x("crust",0,-.023,-.107,.041,.018,.112,0,1.18),x("cut",0,-.011,-.108,.044,.007,.11);for(let l=0;l<5;l++){const h=-.021-.036*l;x("pork",.002,-.006,h,.044,.008,.021,.06*l),x("cuke",.017,.003,h,.028,.004,.024,-.18),x("shrimp",-.02,0,h,.023,.005,.019,.2),x("cut",.002,.037-.017*((l-2)/2)**2,h-.016,.029,.003,.006);for(const w of[-1,1])x("herb",w*.041,.004,h,.014,.004,.012,w*.53)}}else{x("milk",0,0,-.069,.027,.024,.075);for(let l=0;l<4;l++){const h=-.018-l*.029;x("shrimp",-.006,.012,h,.02,.013,.012),x("cuke",.016,-.006,h,.012,.015,.016),x("herb",.001,.001,h,.012,.023,.016)}}const a=s?.045:.029,r=s?.175:.116;g("paper",new tt(a+.002,a-.002,s?.112:.072,22,1,!0).rotateX(P0/2).translate(0,0,-r),.79),x("chalk",0,0,s?-.231:-.152,a*.96,a*.95,.007,0,.83);for(const[l,h,w]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])g(w,new tt(a+.0029,a+.0025,h,23,1,!0).rotateX(P0/2).translate(0,0,-r*l));for(let l=0;l<4;l++)for(const h of[-1,1]){const w=h*.54+l*.098;x("maroon",a*Ce(w),a*$e(w),-r,.003,.002,.012,-w)}}else if(e==="quilt"){const a=new s0(1,1,48,44);g("maroon",a,1.52)}const b=Wn({parts:t})[0][1];if(e==="mouthful"&&u&&(b.attributes.position.setUsage(It),b.attributes.normal.setUsage(It)),d){const{position:a,normal:r}=b.attributes;b.userData.pick={upper:d,xyz:a.array.slice(d*3),normals:r.array.slice(d*3)},a.setUsage(It),r.setUsage(It)}const c=b.attributes.params;for(let a=0;a<c.count;a++)c.setX(a,-3);if(e==="quilt"){const a=b.attributes.tint;for(let r=0;r<c.count;r++){const l=r%49,h=Math.floor(r/49),w=h===0||h===3||l===2||l===46,M=h===2&&l%3===1?[7,"b2754b"]:w?Qa.vermilion:Hn.maroon,P=1.48+.11*$e(l*P0/3)*$e(h*P0/3)+.09*Ce(l*3.3+h*4.87),L=new it("#"+M[1]).multiplyScalar(P);a.setXYZ(r,L.r,L.g,L.b)}}for(const a of t)a.g.dispose();return b}function t2(e,n){if(e.userData.taken===n.taken)return;const{position:t}=e.attributes;if(!e.userData.tip){const g=e.userData.tip=[],x=n.form==="bread",p=x?.044:.028;for(let i=0;i<t.count;i++){const o=t.getZ(i),m=t.getX(i)/p,f=t.getY(i)/p,v=Un((o+(x?.108:.077))/(x?.101:.071));if(v<=0)continue;const u=1-.23*Math.min(1,m*m+.43*f*f);g.push(i,o,v*u)}}const d=e.userData.tip;for(let g=0;g<d.length;g+=3)t.setZ(d[g],d[g+1]-d[g+2]*n.taken);t.needsUpdate=!0,e.computeVertexNormals(),e.userData.taken=n.taken}function n2(e,n){const{position:t,normal:d}=e.attributes,{upper:g,xyz:x,normals:p}=e.userData.pick;if(e.userData.opening===n)return;e.userData.opening=n;const i=-.119*n,o=$e(i),m=Ce(i),f=f1.pivot[0]*.001,v=f1.pivot[1]*.001;for(let u=0;u<x.length;u+=3){const s=g+u/3,y=x[u]-f,b=x[u+1]-v;t.setXY(s,f+o*y-m*b,v+m*y+o*b),d.setXY(s,o*p[u]-m*p[u+1],m*p[u]+o*p[u+1])}t.needsUpdate=d.needsUpdate=!0}function o2(e,n){var y;const{position:t}=e.attributes,{t:d,fall:g,swallow:x,lipDelta:p}=n,i=Math.max(0,g.y-.028),o=(y=e.userData).pts??(y.pts=Array.from({length:25},()=>Mn())),m=Mn(),f=Mn(),v=Mn(),u=x>0,s=u?p.length():0;for(let b=0;b<6;b++){const c=b*2.373+(d>2.1?.86:0),a=(.078+.029*b)*(1-x),r=Math.min(a,i+.012),l=Un((i-a+.01)*23),h=(b-2.5)*.0022,w=Un(i*11),k=n.pickup;for(let M=0;M<=24;M++){const P=(M-3)/21,L=Math.abs(P)*(P<0?.1*(1-x):r),H=s>1e-7?Math.max(0,1-L/s):0,N=Math.max(0,L-s),z=r>.001?N/r:0,q=(1-l)*z*z,C=Un(z*4)*(.003+.006*l)*w,Y=-g.x*q*.46+.018*z*l*Ce(8*d+c*.24),E=-g.z*q-.02*z*l*Ce(d*11+c*.165),S=p.x*H+h+Y+C*Ce(12*z+c+3*d),I=p.y*H+.002-N,B=p.z*H+E+.0038*Math.tanh(21*P)+C*$e(9*z-c+3*d),O=o[M].set(S,I,B);if(O.y+g.y<.073){const _=Math.hypot(S+g.x,B+g.z),j=.074+.033*Un((O.y+g.y-.024)*20);_>j&&(O.x=j*(S+g.x)/_-g.x,O.z=j*(B+g.z)/_-g.z)}}for(let M=0;M<=24;M++){m.copy(o[Math.min(M+1,24)]).sub(o[Math.max(0,M-1)]).normalize(),f.set(0,m.z,-m.y).normalize(),v.crossVectors(m,f);const P=.00152*k*(M===0||M===24?.42:1);for(let L=0;L<6;L++){const H=P*$e(L*zo/5),N=P*Ce(L*zo/5),z=o[M];t.setXYZ(b*150+M*6+L,z.x+H*f.x+N*v.x,z.y+H*f.y+N*v.y,z.z+H*f.z+N*v.z)}}}t.needsUpdate=!0,e.computeVertexNormals()}function a2(e,n,t){const{position:d}=e.attributes;for(let g=0;g<d.count;g++){const x=g%49/48,p=1-Math.floor(g/49)/44,i=-.51+x*1.17,o=-.983+p*(1.067+n)+.01*$e(22*x)-p*p*.093*Un((-i-.1)*5),m=.017*Ce(35*x-2*p)+.009*$e(21*x+11*p)+.007*Ce(45*x+14*p),f=1-Un((Math.abs(i-.015)-.124)*3.78),v=.077*Math.exp(-((o+.817)**2)*112),u=.121*Math.exp(-((o+.406+.16*i)**2)*36),s=.034*Un((p-.89)*14),y=.034*Math.sin(2.75*t)*Math.max(0,o),c=-.071-.055*Un((-o-.35)*2.2)+f*(.289+u+v+y)+m+s-1.62*Math.max(0,-o-.934,-i-.416);d.setXYZ(g,i,c,o)}d.needsUpdate=!0,e.computeVertexNormals()}const Un=e=>Math.max(0,Math.min(1,e))**2*(3-2*Math.max(0,Math.min(1,e)));function s2(e,n){const t=new Map;let d;return function(x){if(d!==x){for(const p of t.values())e.remove(p),p.geometry.dispose();t.clear(),d=x}if(x)for(const[p,i]of Object.entries(x.tools)){let o=t.get(p);o||(o=new Ve(e2(p,x),n),o.name="Lan · "+p,o.matrixAutoUpdate=!1,o.frustumCulled=!1,e.add(o),t.set(p,o)),p==="quilt"&&a2(o.geometry,x.pull,x.t),p==="wrap"&&t2(o.geometry,x),p==="sticks"&&x.form==="broth"&&n2(o.geometry,x.open),o.visible=p!=="mouthful"||x.swallow<.999,p==="mouthful"&&x.form==="broth"&&(o.visible=x.pickup>.001,o.visible&&o2(o.geometry,x)),o.matrix.copy(i),o.matrixWorldNeedsUpdate=!0}}}function i2(e){const n=e.filter(o=>o[0]==="skyLamp").map(([,o,m,f,v])=>new sn(o,m,f,v)),t=Array.from({length:10},()=>new sn),d=new Float32Array(t.length),{sin:g,cos:x}=Math;function p(o,m,f,v,u,s,y){if(y>=d[m-1])return;let b=m-1;for(;b>o&&y<d[b-1];)t[b].copy(t[b-1]),d[b]=d[b-1],b--;d[b]=y,t[b].set(f,v,u,s)}function i(o){if(!(o!=null&&o.sky)||o.y<10){if(t[0].w!==0)for(const u of t)u.set(0,0,0,0);return}d.fill(1/0);const m=-g(o.yaw),f=-x(o.yaw);for(const u of n){const s=u.x-o.x-4*m,y=u.z-o.z-4*f;p(0,4,u.x,u.y,u.z,u.w,s*s+y*y)}const v=o.pedal?.86:.59;t[4].set(o.x+m*v,o.y+(o.pedal?.765:.986),o.z+f*v,10+o.yaw+o.bar),d[4]=0;for(const u of o.traffic){if(!u.visible)continue;const s=u.x-o.x,y=u.z-o.z,b=s*m+y*f;if(b<-6)continue;const c=u.yaw+u.bar;p(5,10,u.x-.645*g(c),u.y+.94,u.z-.645*x(c),(u.electric?10:-10)+c,s*s+y*y+Math.max(0,-b)*16)}for(let u=0;u<t.length;u++)d[u]===1/0&&t[u].set(0,0,0,0)}return{data:t,update:i}}const r2={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},c2=e=>e>=288?4:0,$s=e=>e==="nine-court"?"maze":e.startsWith("ident-")?e.slice(6):null;function l2(e,n=4){const t=[],d=new Float32Array(n*4),g=new Float32Array(n*4),x=new Float32Array(n*4);for(const[m,f,v,u,s=0]of e){const y=m.startsWith("skyway-")&&m.endsWith("-bay"),b=y?[.51,.84,1]:r2[$s(m)];if(!b||!(v>0&&u>0))continue;const[c,a,r]=f,l=Math.sin(s),h=Math.cos(s),w=t.find(P=>!P.both&&P.rgb===b&&P.w===v&&P.h===u&&P.nx*l+P.nz*h<-.999&&Math.hypot(P.x-c,P.y-a,P.z-r)<.24);if(w){w.both=!0,w.x=.5*(c+w.x),w.y=.5*(a+w.y),w.z=.5*(r+w.z);continue}const k=Math.min(8.5,(y?9.8:3.05)*v*u),M=Math.min(6.4,2.05+1.6*Math.sqrt(v*u));t.push({x:c,y:a,z:r,w:v,h:u,nx:l,nz:h,rgb:b,power:k,invReach:1/(M*M),both:!1})}const p=new Int32Array(n+1),i=new Float64Array(n+1);function o(m,f){if(!n)return 0;const v=f===0?Math.min(3,n):n;i.fill(196);for(let y=0;y<t.length;y++){const b=t[y],c=(b.x-m.x)**2+(b.y-m.y)**2+(b.z-m.z)**2;if(c>=i[v])continue;let a=v;for(;a&&i[a-1]>c;)i[a]=i[a-1],p[a]=p[a-1],a--;i[a]=c,p[a]=y}let u=0;const s=Math.sqrt(i[v]);for(;u<v&&i[u]<i[v];u++){const y=t[p[u]],b=u*4,c=Math.min(1,(s-Math.sqrt(i[u]))/1.9),a=y.power*c*c*(3-2*c);d[b]=y.x,d[b+1]=y.y,d[b+2]=y.z,d[b+3]=y.invReach,g[b]=y.nx,g[b+1]=y.nz,g[b+2]=(y.both?-.5:.5)*y.w,g[b+3]=.5*y.h,x[b]=y.rgb[0]*a,x[b+1]=y.rgb[1]*a,x[b+2]=y.rgb[2]*a,x[b+3]=.13+.305*y.w*y.h}return u}return{centers:d,panels:g,watts:x,update:o}}const f2=`
// Each of the three frames carries two gimbals, one either side of the
// centreline. These functions are shared by the atmosphere, cast and floor.
#define FAIR_LIGHT
uniform vec3 fair; // relay level, beats elapsed, reduced motion
bool fairAt(vec3 p){
 return fair.x>.001&&p.x> -7.9&&p.x<8.03&&abs(p.z)<14.94&&p.y>=-.1&&p.y<10.4;
}
vec3 rigPoint(int i){
 return vec3(i%2==0?-4.18:3.24,6.44,float(i/2-1)*4.95);
}
vec3 gel(int i){
 int a=i%2;
 if(i>=2&&i<4)a=1-a;
 return a==0?vec3(.026,.73,1.):vec3(1.,.039,.154);
}
vec3 beamAxis(int i){
 float b=fair.y*.32*(1.-fair.z)+float(i/2)*1.707;
 float side=i%2==0?1.:-1.;
 return normalize(vec3(side*(.626+.35*sin(b)), -1., .44*cos(b*.68+side)));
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
 return gel(i)*pulseGain()*(.72+123.*smoothstep(.986,.999,u))/(1.1+d2);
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

`,p2={iron:[11,"526268",.66],black:[12,"20262b",.34],rubber:[9,"151620"],brass:[11,"bf7941",.64],ply:[6,"78492c"],red:[12,"a32920",.36],aqua:[10,"2ffbea",0,1],rose:[10,"ff2658",0,1],ember:[10,"ff8835",0,1],grey:[11,"abc0ba",.63],ceramic:[9,"ede4c6"]};function u2(){const e=[],n=[],t=[],d=[],g=[],x=new bt,p=new tt(1,1,1,16),i=new Oe,o=new _t,m=new fe,f=new fe,v=new it,u=new fe,s=new Bs,y=new fe(0,1,0);function b(h,w,k,M,P,L,H,N){const[z,q,C=0,Y=0]=p2[w],E=e.length/3;v.set("#"+q);const[S,I,B]=v.toArray().map(O=>Math.round(255*Math.sqrt(O/1.125)));i.compose(m.set(k,M,P),o,f.set(L,H,N)),s.getNormalMatrix(i);for(let O=0;O<h.attributes.position.count;O++)m.fromBufferAttribute(h.attributes.position,O).applyMatrix4(i),u.fromBufferAttribute(h.attributes.normal,O).applyNormalMatrix(s),e.push(m.x,m.y,m.z),n.push(Math.round(127*u.x),Math.round(127*u.y),Math.round(127*u.z),0),t.push(S,I,B,z),d.push(-1,-1,Math.round(C*100),-1-Y);for(const O of h.index.array)g.push(O+E)}function c(h,...w){o.identity(),b(x,h,...w)}function a(h,w,k,M,P,L,H=!1){o.setFromAxisAngle(f.set(1,0,0),H?Math.PI/2:0),b(p,h,w,k,M,P,L,P)}function r(h,w,k,M,P,L,H,N=.038){const z=f.set(P-w,L-k,H-M).length();o.setFromUnitVectors(y,f.normalize()),b(x,h,(w+P)/2,(k+L)/2,(M+H)/2,N,z,N)}for(const h of nr)for(let w=0;w<4;w++){const k=.47+w*.934;c("black",h,k,-7.41,.953,.927,.91);for(const M of[-1,1])c("iron",h+M*.449,k,-6.943,.043,.89,.045);a("iron",h,k,-6.931,.39,.057,!0),a("rubber",h,k,-6.89,.338,.036,!0),a("black",h,k,-6.862,.129,.042,!0),c(w%2?"rose":"ember",h,k-.42,-6.929,.128,.021,.033)}c("iron",-.59,.464,-6.26,2.94,.93,.924),c("black",-.59,.94,-6.26,3,.1,1);for(let h=0;h<36;h++)c("rubber",-1.967+h*.079,.49,-5.789,.054,.745,.038);for(const h of[-1.49,.31])a("grey",h,1.018,-6.28,.364,.046),a("rubber",h,1.047,-6.28,.34,.018),a("rose",h,1.062,-6.28,.084,.012);for(let h=0;h<10;h++){const w=-1.02+h*.096;c("rubber",w,1,-6.25,.025,.022,.5),c("grey",w,1.023,-6.34+.14*Math.sin(h*3.2),.073,.044,.065);for(let k=0;k<3;k++)c(k===0?"aqua":"ember",w,1.007,-6.56+k*.051,.053,.026,.031)}c("black",-.59,2.66,-8.38,4.61,2.62,.38);for(const h of[-2.79,1.61])c("iron",h,1.963,-8.37,.114,3.926,.34),c("rose",h,2.646,-8.157,.039,2.56,.034);for(const h of Os){c("ply",-5.68,.892,h,.995,.105,2.94);for(const w of[-1,1]){for(const M of[-1,1])c("iron",-5.69+M*.398,.416,h+1.34*w,.094,.832,.094);c("iron",-5.986,1.61,h+1.39*w,.056,1.4,.057);const k=h+.68*w;c("black",-5.78,1.319,k,.103,.53,.786),c("iron",-5.811,1.062,k,.07,.245,.086),c("black",-5.391,.963,k,.303,.034,.643);for(let M=0;M<5;M++)for(let P=0;P<(M===4?6:13);P++){const L=M===4&&P===2,H=M===4?[-.252,-.21,-.042,.126,.168,.21][P]:(P-6)*.042+.008*(M%2);c(M===0&&!P?"ember":M===4?"iron":"grey",-5.48+M*.048,.989,k+H,.037,.019,L?.286:.036)}c("black",-5.63,.404,k,.746,.79,.744);for(let M=0;M<6;M++)c("iron",-5.243,.113+M*.116,k,.025,.072,.691),c(M===2?"ember":"aqua",-5.221,.117+M*.116,k+.24,.015,.021,.067)}c("red",-5.97,2.079,h,.13,.635,2.906),c("aqua",-5.912,1.748,h,.191,.032,2.82),c("grey",-5.515,1.118,h,.041,.35,.054);for(let w=0;w<10;w++){const k=w*.314159,M=k+.314159;r("brass",-5.515,1.182+.133*Math.sin(k),h+.122*Math.cos(k),-5.515,1.182+.133*Math.sin(M),h+.122*Math.cos(M),.025)}for(const w of[-1,1])c("rubber",-5.515,1.166,h+w*.127,.124,.132,.042),c("aqua",-5.447,1.17,h+w*.127,.009,.033,.033)}for(let h=0;h<6;h++){const w=h%2?3.24:-4.18,k=(Math.floor(h/2)-1)*4.95,M=h%2===0,P=(h===2||h===3?!M:M)?"aqua":"rose";a("iron",w,7.019,k,.048,1.03),a("black",w,6.703,k,.26,.39),a("grey",w,6.525,k,.275,.057),a(P,w,6.467,k,.212,.064);for(const L of[-1,1])c("brass",w+L*.29,6.796,k,.052,.54,.108)}const l=new Lt;return l.setAttribute("position",new rt(e,3)),l.setAttribute("normal",new i0(n,4,!0)),l.setAttribute("tint",new R0(t,4)),l.setAttribute("params",new i0(d,4)),l.setIndex(g),l.computeBoundingBox(),l.computeBoundingSphere(),x.dispose(),p.dispose(),l}function d2(e){const n=document.createElement("canvas");n.width=1024,n.height=1536;const t=n.getContext("2d");t.fillStyle="#050915",t.fillRect(0,0,1024,1536);const d=(v,u,s,y="#ffebe1",b=950)=>{t.textAlign="center",t.font="900 "+s+"px system-ui,sans-serif",t.fillStyle=y,t.fillText(v,512,u,b)};for(let v=0;v<35;v++){t.strokeStyle=v%4?"#a32852":"#ff6030",t.lineWidth=v%4?2:5,t.beginPath();for(let u=0;u<=100;u++){const s=u/100,y=1024*s,b=Math.sin(Math.PI*s),c=222+(v-17)*10*b+82*Math.sin(14*s+v*.126)*b;t.lineTo(y,c)}t.stroke()}t.shadowColor="#050917",t.shadowBlur=10,d("H   –   3      /      T H Ứ   S Á U",76,38,"#48ffeb"),d("ĐÊM MỞ",309,199),d("H A C K E R   H O U S E    +    B C I   F A I R E",423,39,"#6ffff1"),t.shadowBlur=0,d("BCI    /    BÀN TAY",637,99,"#73fdec"),d("01   •   INTERFACE LAB     /     THỬ THIẾT BỊ",689,34),d("NHÀ MỞ    /    GPU",823,94,"#ff9960"),d("02   •   OPEN WEIGHTS     /     MẠNG NỘI BỘ",876,35);for(let v=0;v<4;v++){const u=256*v,s=1236,y=["#71f5ec","#ff9c6b","#70f1b5","#7cc8ff"][v];if(t.save(),t.translate(u,s),t.fillStyle="#0a1b25",t.fillRect(1,0,254,162),t.fillStyle=y,t.textAlign="left",t.font="bold 13px monospace",t.fillText(["01 / MOTOR SIGNAL","02 / GRIP FORCE","03 / HẺM 12 MESH","04 / GPU LOAD"][v],11,20),t.fillRect(10,28,236,1),t.fillRect(10,131,236,1),t.fillRect(236,9,8,8),t.font="11px monospace",t.fillText(["05 kHz   ·   CH 01—03","OPEN   04    /   05","LOCAL ONLY  +  8 PEERS","H3   /   8 × 24 GB"][v],10,150),t.strokeStyle=y,t.lineWidth=2,v===0)for(let b=0;b<3;b++){t.beginPath();for(let c=11;c<=245;c++){const a=3+8*Math.sin(.054*c+b)**6;t.lineTo(c,50+b*31+a*(Math.sin(.41*c+3*b)+.4*Math.sin(c*1.7+b)))}t.stroke()}if(v===1)for(let b=0;b<5;b++){const c=[.51,.85,.8,.67,.45][b];t.fillRect(16+46*b,121-94*c,31,94*c),t.fillStyle="#ffefb1",t.fillRect(16+46*b,113-94*c,31,3),t.fillStyle=y}if(v===2){for(let b=0;b<8;b++){const c=b*.785398,a=127+Math.cos(c)*91,r=81+Math.sin(c)*40;t.beginPath(),t.moveTo(127,81),t.lineTo(a,r),t.stroke(),t.fillRect(a-4,r-4,8,8)}t.fillStyle="#fc9963",t.fillRect(117,71,20,20)}if(v===3)for(let b=0;b<8;b++){const c=8+Math.round(7*Math.abs(Math.sin(b*4.33)));for(let a=0;a<16;a++)t.fillStyle=a<c?a>12?"#ff6e45":y:"#243947",t.fillRect(12+a*14.6,37+11*b,12,8)}t.restore()}d("T Ầ N G   S Ố     ×     H – 3",1123,68,"#ffbb7e"),d("D E C K    0 1      /      Y Ê U   C Ầ U   N H Ạ C",1175,29,"#75f8ff");const g=new g1(n);g.anisotropy=4;const x=new Lt,p=[],i=[],o=[];function m(v,u,s,y,b,c,a,r=!1,l=-1){const h=p.length/3;for(const[w,k]of[[0,0],[1,0],[1,1],[0,1]]){const M=(w-.5)*y;p.push(v+(r?0:M),u+(k-.5)*b,s-(r?M:0)),i.push(l<0?w:(l*256+2+w*252)/1024,1-(k?c:a)/n.height)}o.push(h,h+1,h+2,h,h+2,h+3)}m(-.59,2.66,-8.182,4.24,2.49,0,517),m(-.59,.52,-5.758,2.83,.613,1028,1196),Os.forEach((v,u)=>{m(-5.899,2.08,v,2.807,.55,540+185*u,708+185*u,!0);for(const s of[-1,1])m(-5.726,1.32,v+s*.68,.724,.458,1236,1398,!0,2*u+(s>0?1:0))}),x.setAttribute("position",new rt(p,3)),x.setAttribute("uv",new rt(i,2)),x.setIndex(o);const f=new At({uniforms:{art:{value:g},fair:e.fair},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D art;uniform vec3 fair;varying vec2 v;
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
   }`});return new Ve(x,f)}function h2(e,n,t){const d=new Nt;return d.name="H-3 · Đêm Mở",d.visible=!1,e.add(d),d.refresh=g=>{if(g&&!d.children.length){const x=new Ve(u2(),n);x.name="H-3 · Mix and demonstration desks",d.add(x,d2(t))}d.visible=!!g},d}const m2={verdigris:[12,"50837d",.32],iron:[11,"475056",.56],zinc:[11,"c6bda6",.66],amber:[10,"ffae50",0,1],opal:[10,"ffda9d",0,1],pilot:[10,"70f1df",0,2]};function v2([e,n,t=0,d=0]){return[...new it("#"+n).toArray().map(x=>Math.round(255*Math.sqrt(x/1.125))),e,Math.round(t*100),-d-1]}function g2(){const n=new Float32Array(73728),t=new Int8Array(4*24576),d=new Uint8Array(4*24576),g=new Int8Array(4*24576),x={},p=new fe,i=new fe;let o=0;function m(S,I,B,O,_){if(o+6>24576)throw Error("Hall roof exceeds geometry budget");const j=x[S]??(x[S]=v2(m2[S]||Hn[S]));p.subVectors(B,I).cross(i.subVectors(O,I)).setLength(127);const R=Math.round(p.x),$=Math.round(p.y),G=Math.round(p.z);for(const X of[I,B,O,I,O,_]){const Z=o*3,A=o++*4;n[Z]=X.x,n[Z+1]=X.y,n[Z+2]=X.z,t[A]=R,t[A+1]=$,t[A+2]=G,d[A]=j[0],d[A+1]=j[1],d[A+2]=j[2],d[A+3]=j[3],g[A]=g[A+1]=-1,g[A+2]=j[4],g[A+3]=j[5]}}const f=Array.from({length:8},()=>new fe),v=new fe,u=new fe,s=new fe;function y(S,I,B,O,_,j,R,$,G=$,X=!1){u.set(_-I,j-B,R-O).normalize(),_===I&&j===B?v.set(1,0,0):v.set(j-B,I-_,0).normalize(),s.crossVectors(v,u);for(let U=0;U<8;U++)(U<4?f[U].set(I,B,O):f[U].set(_,j,R)).addScaledVector(v,U%4===0||U%4===3?-$/2:$/2).addScaledVector(s,U%4<2?-G/2:G/2);const[Z,A,V,W,Q,ne,F,T]=f;m(S,Z,Q,ne,A),m(S,A,ne,F,V),m(S,V,F,T,W),m(S,W,T,Q,Z),X&&(m(S,Z,A,V,W),m(S,T,F,ne,Q))}const b=(S,I,B,O,_,j,R)=>y(S,I,B-j/2,O,I,B+j/2,O,_,R,!0);function c(S){y("iron",0,7.71,S,0,8.23,S,.058),b("brass",0,7.787,S,.148,.135,.148);const I=[["copper",7.73,.084],["verdigris",7.61,.248],["brass",7.51,.321],["amber",7.471,.321],["opal",7.455,.186],["brass",7.317,.139],["iron",7.288,.135]],B=(O,_)=>{const[,j,R]=I[_],$=Math.PI*O/4;return new fe(Math.sin($)*R,j,S+Math.cos($)*R)};for(let O=0;O<8;O++){for(let R=0;R<I.length-1;R++)m(I[R][0],B(O,R),B(O,R+1),B(O+1,R+1),B(O+1,R));const _=B(O,0),j=B(O,2);y("brass",_.x,_.y,_.z,j.x,j.y,j.z,.015)}for(let O=1;O<7;O+=2)m("copper",B(0,0),B(O,0),B(O+1,0),B(O+2,0)),m("iron",B(0,6),B(O+2,6),B(O+1,6),B(O,6));b("opal",0,7.277,S,.121,.025,.121)}const a=29.72/6,r=S=>8.228-1.121*(S/4.56)**2;for(let S=-1;S<=2;S++){const I=S*a;for(const B of[-1,1]){const O=B*4.56;y("iron",O,7.076,I,O,8.56,I,.128,.151),b("copper",O,7.122,I,.231,.196,.281),b("verdigris",O,8.535,I,.39,.216,.272);for(let _=0;_<6;_++){const j=B*_*.76,R=B*(_+1)*.76,$=r(j),G=r(R);y("verdigris",j,$,I,R,G,I,.126,.17),y("copper",j,$-.068,I,R,G-.068,I,.03,.222),(_===1||_===2||_===4)&&y("amber",j,$-.092,I,R,G-.092,I,.029,.093),y(_%2?"iron":"rust",j,_%2?$:8.54,I,R,_%2?8.54:G,I,.053,.066),(_===2||_===4)&&(y("iron",j,$,I,j,8.56,I,.042),b("brass",j,$,I,.125,.169,.241))}}b("iron",0,8.358,I,.315,.454,.226),c(I)}for(const S of[-1,1]){const I=S*1.52;for(let B=-1;B<2;B++){const O=_=>{const j=_/10;return[I,r(I)-(.61+.072*B+.069*S)*4*j*(1-j),(B+j)*a]};for(let _=0;_<10;_++)y("rubber",...O(_),...O(_+1),.026);b("ivory",...O(0),.09,.099,.296),B===1&&b("ivory",...O(10),.09,.099,.296)}}const l=6.12,h=-7.46,w=-6.19,k=-2*a,M=14.93,P=13.56;function L(S,I,B,O,_,j,R=!1,$=!1){const G=(X,Z,A)=>y(X,S,_+Z,I,B,_+Z,O,A);G("mustard",1.055,.06),G("zinc",.516,.032);for(let X=R?1:0;X<=j-($?1:0);X++){const Z=S+(B-S)*X/j,A=I+(O-I)*X/j;y("verdigris",Z,_,A,Z,_+1.055,A,.057),b("iron",Z,_+.057,A,.118,.142,.118),b("copper",Z,_+1.004,A,.077,.064,.077)}}for(const S of[h,w])y("iron",S,l-.095,k,S,l-.095,M,.13,.192,!0),y("mustard",S,l+.003,k,S,l+.003,S===w?P:M,.145,.047,!0),L(S,k,S,S===w?P:M,l,S===w?19:20);L(h,k,w,k,l,1,!0,!0);const H=w-h;for(let S=0;S<7;S++){const I=h+H*(S+.5)/7;y("metal",I,l-.026,k,I,l-.026,M,H/7-.025,.052,!0)}for(let S=-2;S<=3;S++){const I=S*a;if(b("rust",-7.713,l-.145,I,.346,.277,.291),b("iron",-6.99,l-.132,I,1.686,.149,.166),y("metal",w,l-.117,I,w,8.531,I,.062),b("copper",w,8.526,I,.185,.151,.262),b("verdigris",w,l-.113,I,.168,.231,.237),S!==3){for(let B=0;B<6;B++){const O=I+a*B/6;y("rust",w,l-(B%2?.174:.413),O,w,l-(B%2?.413:.174),O+a/6,.048,.071)}y("iron",w,l-.413,I,w,l-.413,I+a,.083),y("iron",w,l-.416,I,w,l-.16,I,.089),b("pilot",w,l-.454,I+a*.5,.041,.028,.455)}}y("iron",w,l-.416,3*a,w,l-.16,3*a,.089);const N=5.84,z=4.124;b("mustard",w+.129,6.028,(P+M)/2,.259,.092,M-P),b("iron",w+.13,5.9,(P+M)/2,.255,.16,M-P);const q=w+.232,C=(z+q)/2,Y=z-q;b("metal",C,N-.044,(P+M)/2,Y,.088,M-P);for(const S of[P,M]){b("iron",C,N-.132,S,Y,.264,.13),b("mustard",C,N+.026,S,Y,.059,.154),b("verdigris",C,N-.543,S,Y,.08,.129);for(let I=0;I<16;I++){const B=q+I*Y/16;y("rust",B,N-(I%2?.242:.543),S,B+Y/16,N-(I%2?.543:.242),S,.055,.081)}}L(q,P,z,P,N,8),L(z,P,z,M,N,1,!0),y("mustard",w,l+1.055,P,q,N+1.055,P,.061),y("zinc",w,l+.516,P,q,N+.516,P,.032);for(let S=0;S<=4;S++){const I=q+S*Y/4;b("iron",I,N-.529,14.257,.15,.127,1.497),y("iron",I,N-.547,P,I,N-.224,P,.107),b("rust",I,N-.346,M,.214,.531,.163),y("verdigris",I,N-.531,P,I,N-1.165,14.997,.115,.105),b("metal",I,N-1.156,14.935,.235,.243,.14),S<4&&b("amber",I+Y/8,N-.594,P,.624,.038,.059)}b("midnight",3.121,6.972,14.938,1.341,2.278,.11),b("verdigris",3.121,6.911,14.867,1.196,2.128,.047);for(let S=0;S<4;S++)b("iron",3.121,6.819+S*.258,14.833,.931,.045,.043);b("brass",3.563,6.796,14.781,.213,.059,.096),b("iron",3.121,8.147,14.839,1.462,.121,.323),b("pilot",3.121,8.078,14.743,.694,.04,.081);const E=new Lt;return E.setAttribute("position",new St(n.slice(0,3*o),3)),E.setAttribute("normal",new St(t.slice(0,4*o),4,!0)),E.setAttribute("tint",new St(d.slice(0,4*o),4)),E.setAttribute("params",new St(g.slice(0,4*o),4)),E.computeBoundingBox(),E.computeBoundingSphere(),E}function b2(e){let n=903846;const t=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,d=(o,m,f,v,u,s,y=1,b=t())=>e(o,m,f,v,u,s,y,b);function g(o,m,f,v,u,s,y,b){const c=o-v*.32,a=f+u*.235;if(s%3!==1){const h=1.72+y*.57;for(const w of[-1,1])d(c+w*.46,m+.638,a,.095,.649,.147),d(c+w*.46,m+.945,a,.136,.121,h);d(c,m+1.434,a,1.027,.946,h,2,y),d(c,m+1.922,a,1.102,.051,h+.057,1,y),d(c-.58,m+.99,a+h*.32,.062,1.38,.062,1,.92)}if(s%5===1||s%7===3){for(const h of[-1.04,1.04])for(const w of[-2.32,-1.52])d(o+h,m+1.292,f+w,.072,1.919,.069);d(o,m+2.256,f-1.927,2.63,.1,1.314,10,y)}const r=Math.min(7,Math.floor((m-.45)/2.781)),l=s%2?1:-1;b(l*2.74,m*.5,.452,.077,m,.073,1,.32);for(let h=0;h<r;h++){const w=m-.91-h*2.781;b(0,w-1.18,.134,5.981,.735,.175,1,y),b(0,w-.79,.246,6.02,.101,.302,1,.23),t()<.29&&b(1.47*l,w+.535,.403,2.32,.48,.06,15,t()),t()<.49&&b(2.54*l,w-.562,.468,.455,.097,.083,1,.21)}}function x(o,m,f,v,u,s){const y=o<0?1:-1,b=m<0?1:-1,c=o+y*(f*.5+.055),a=m+b*(v*.5+.055),r=Math.round(o/10.65),l=Math.round(m/10.65);u>45&&(r===-10&&l===0||r===11&&l===2||r===0&&l===8||r===3&&l===-8||r===7&&l===8)&&p(o-1.19,u+4.34,m-.77,Math.abs(o)>100);const h=u>39?6:3;if(s<.4){d(o-f*.157,u*.5,a,f*.214,u,.193,15,s),d(c,u*.5,m-v*.23,.165,u,v*.15,1,s);for(let w=h;w<u/2.81-1;w+=5)d(o,w*2.81+.2,m,f+.245,.302,v+.245,1,s)}else if(s<.69){const w=u*.77;d(c,w/2,m+v*.14,.427,w,v*.39,15,s),d(o+f*.27,u*.55,a,.4,u*.92,.222,1,s),u>30&&d(o+f*.28,u*.817,a+b*.116,.126,u*.329,.048,5,s)}else d(o,u*.62,m,f+.098,1.415,v+.1,15,s),u>29&&d(c,u*.51,m-v*.343,.199,u*1.03,.396,1,s)}function p(o,m,f,v){function u(s,y,b,c,a,r=14){v?d(o,m+y,f+s,a,c,b,r,.67):d(o+s,m+y,f,b,c,a,r,.67)}u(0,7,1.16,14,1.16),u(0,14,2.15,.52,2.05,1),u(5.8,14.87,23.3,1.184,1.26),u(-4.51,13.49,2.29,1.7,1.54,1),u(1.28,13.26,1.76,1.95,1.63,15),u(0,17.04,.607,3.44,.553),u(0,18.89,.23,.306,.21,3),u(17.37,15.566,.23,.25,.21,3),u(11.5,14.18,1.195,.291,1.49,1),u(11.5,11.35,.067,5.48,.063,1),u(11.5,8.423,.38,.46,.38,1)}function i(){const o=[[-3,-8],[6,-8],[-5,8],[1,8],[-8,2],[8,-2],[8,5]];for(let m=-8;m<=8;m++)for(let f=-8;f<=8;f++){if(Math.max(Math.abs(m),Math.abs(f))!==8)continue;const v=o.some(([r,l])=>r===m&&l===f);if(!v&&t()<.159)continue;const u=t(),s=12+19.85*m+(t()-.5)*2.3,y=18.88*f+(t()-.5)*2.1,b=11.3+t()*4.1,c=10.21+t()*4.37,a=v?89+t()*38:37+t()*43;if(v&&u<.59){for(const r of[-1,1]){const l=s+r*b*.31,h=a*(r<0?1:.874);d(l,h*.5-3,y,b*.495,h+6,c,0,u),d(l,h+1.22,y,b*.412,2.44,c*.941,15,u),d(l,h+2.531,y,b*.441,.215,c*.95,5,u),d(l,h+6.12,y,.32,7.15,.32),d(l,h+9.91,y,.369,.46,.352,3)}for(const r of[.47,.779])d(s,a*r,y,b*.19,3.8,c*.71,0,.97),d(s,a*r+1.87,y,b*.196,.159,c*.725,5,u)}else{const r=v||u>.53,l=r?.66:1;d(s,a*.5-3,y,b,a+6,c,r?12:0,u),d(s,a+1.784,y,b*l*.97,3.568,c*l*.94,15,u),(u>.48||v)&&d(s,a+3.71,y,b*l,.284,c*l,5,u),v?(d(s,a+7.708,y,b*.461,8,c*.481,12,u),d(s,a+17.658,y,.96,11.9,.961,14,u),d(s,a+24.12,y,.57,1.06,.57,3)):u<.183&&p(s,a+3.56,y,m%2===0)}}}return{home:g,service:x,distant:i}}const H0=2*Math.PI,Vn=(e,n,t)=>new fe(e,n,t),X1=(e,n,t,d)=>Vn(e.x+n,e.y+t,e.z+d),Vt=(e,n,t,d)=>X1(e,t*Math.cos(n),d,t*Math.sin(n)),x2=[["Hẻm 12",.402,[[18.971,7.781,.87],[19.442,2.518,3.16],[15.034,7.331,2.28],[14.809,-3.758,3.21],[14.749,-12.09,2.97],[19.017,-13.68,2.81],[15.543,-10.91,2.31]]],...Ti.map(([e,n,t,d],g)=>[t>0?"Cát Lái · bờ sông":"Biên Hòa",d,Ii[g].map(([x,p])=>[e+t*Li,n+x,p-Fs.ground-qs])])];function y2(e,n){const[,t,d]=e,g=[],x=[],p=[],i=[],o=a=>Math.round(127*Math.min(1,Math.max(-1,a)));function m(a,r,l,h,w,k){g.push(a.x,a.y,a.z),x.push(o(r.x),o(r.y),o(r.z)),p.push(o(l),o(h),o(w),o(k))}const f=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,v=()=>f()-.5;let u=0;function s(a,r,l){let h=Vn(1,0,0);for(let w=0;w<a.length;w++){const k=a[Math.min(w+1,a.length-1)].clone().sub(a[Math.max(0,w-1)]).normalize();Math.abs(k.dot(h))>.99&&(h=Vn(0,0,1));const M=k.clone().cross(h).normalize();h=M.clone().cross(k).normalize();for(let P=0;P<l;P++){const L=H0*P/l,H=h.clone().multiplyScalar(Math.cos(L)).addScaledVector(M,Math.sin(L)),N=r[w]*(1+.054*Math.cos(5*L+w*.31)+.066*u*Math.sin(3*L+w*.65)),z=a[w].clone().addScaledVector(H,N),q=g.length/3;if(m(z,H,Math.sin(L),Math.cos(L),-.68-.32*u,Math.min(.87,.26+(z.y-t)*.61)),w){const C=P+1===l?q+1-l:q+1;i.push(q-l,C-l,q,C-l,C,q)}}}}function y(a,r){const l=Vn(0,1,0),h=12,w=Math.min(.37+.093*u,Math.abs(a.x+13.59)-.058);for(let k=0;k<h;k++){const M=r+k*H0/h,P=M+H0/h,L=Vt(Vn(0,0,0),(M+P)*.5,1,0),H=g.length/3;m(X1(a,0,.035,0),l,0,0,-.21,.24),m(Vt(a,M,w-.036,.014),l,0,0,-.21,.82),m(Vt(a,P,w-.036,.014),l,0,0,-.21,.82),i.push(H,H+1,H+2);const N=.78+.19*Math.cos(k*7.79+u),z=.041+.013*Math.sin(M*7+.7);for(const q of[M+.009,P-.009]){const C=g.length/3;if(m(Vt(a,q,w-.061,.006),L.clone().negate(),0,0,-.45,.31),m(Vt(a,q,w-.054,z),l,0,0,-.45,N),m(Vt(a,q,w-.007,z+.007),l,0,0,-.45,N),m(Vt(a,q,w,.002),L,0,0,-.45,.32),q>M+.02)for(let Y=C;Y<C+3;Y++)i.push(Y-4,Y,Y+1,Y+1,Y-3,Y-4)}}}function b(a,r,l,h,w,k){const M=Math.cos(r),P=Math.sin(r),L=g.length/3,H=l*(.17+.12*f()),N=v()*.86,z=Vn(-h*M,1,-h*P).normalize(),q=Vn(-P,0,M);m(a,z,0,0,w,k*.61);for(let C=-1;C<=1;C++){const Y=Vt(a,r,l*(.47+.11*v()),l*(.49*h+.16)+H*(C*N+.21*Math.abs(C))),E=z.clone().addScaledVector(q,-N-.51*C).normalize();m(Y.addScaledVector(q,H*C),E,C,.48,w,k)}m(Vt(a,r,l,l*h),z.addScaledVector(Vn(M,0,P),.53).normalize(),0,1,w,k),i.push(L,L+1,L+2,L+1,L+4,L+2,L,L+2,L+3,L+2,L+4,L+3)}for(const[a,r,l]of d){const h=t>0,w=t<0;u=.5+.5*Math.sin(a*10.71+r*(w?2.82:0));const k=h?.031+u*.023:w?.116+u*.092:.143+u*.071,M=h?.64:w?2.14:2.23,P=Vn(a,w?t+Fs.ground+qs-.018:t,r),L=H0*f(),H=h?a>17?-.23:.23:w?a>0?-.46:.46:-.3,N=w?.55*v():h?.21*v():.6,z=[0,.064,.32,.56,.77,1].map(C=>X1(P,C*H+k*.23*v(),C*l,C*N+k*.23*v()));if(!w&&!h&&(z[1].x+=k*.33*Math.sin(L),z[2].z+=k*.36*Math.cos(L),y(P,L)),z.push(Vt(z[5],L,M*.144,.33*M)),s(z,[1.58,1.17,1,.92,.85,.79,.017].map(C=>k*C),h?6:10),!h)for(let C=0;C<5;C++){const Y=C*2.4+L,E=k*(2.13+f());s([z[1],Vt(P,Y,k*1.38,.069),Vt(P,Y+.28,E*.83,.037),Vt(P,Y+.31,E,-.016)],[k*.49,k*.46,k*.18,.006],5)}if(!h&&!w)for(let C=0;C<15;C++){const Y=Vt(P,H0*f(),k*1.29+f()*.125,.024);for(let E=0;E<6;E++)b(Y,H0*f(),.039+.11*f(),.13+1.4*f(),.55*f(),.49)}const q=h?6:9;for(let C=0;C<q;C++){const Y=C/(q-1),E=2+3.44*Y,S=z[Math.floor(E)].clone().lerp(z[Math.ceil(E)],E%1),I=L+C*2.39996+v()*.67,B=Math.sin(I+L*.53+r*.81),O=M*(.5+.47*f())*(1-.39*Y)*(1+.29*B),_=(Z,A,V,W)=>{const Q=Vt(Z,A,V,W);if(w){const ne=Math.sign(a),F=(Q.x-a)*ne;F>.12&&(Q.x=a+ne*(.12+.17*Math.tanh((F-.12)/.17)))}return Q},j=_(S,I+v()*.86,O*.38,l*(.134+.092*v())),R=h?.39:Math.max(.33,2.14-j.y)+f()*.59+.24*B,$=_(j,I,O*.34,R),G=j.clone().lerp(S,.28),X=j.clone().lerp($,.24);s([S,G,X,$],[k*.49,k*.34,k*.255,k*.135],h?4:6);for(const Z of[-1,1]){const A=I+Z*(.51+f()*.72),V=_($,A,O*(.47+.17*Z*B),M*(.11+.32*f()));s([$,V],[k*.166,k*.067],4);const W=h?3:4,Q=f()*.77+.14;for(let ne=0;ne<W;ne++){const F=$.clone().lerp(V,(ne+1)/W),T=A+ne*2.4+v(),U=_(F,T,M*(.13+.25*f()),M*(.04+.39*v()));s([F,U],[k*.061,.003],3);const D=h?7:14;for(let J=0;J<D;J++){const ae=(J+.14)/D,te=F.clone().lerp(U,ae),ee=T+(J%2?1:-1)*(1.68-ae*.95+v()*.86),K=(h?.228:w?.425:.363)*(.46+.92*f())*(1+.135*B);b(te,ee,K,v()*.96-.33*ae,Q+v()*.26,.53+.23*Y+.24*ae)}}}}}const c=new Lt;return c.setAttribute("position",new rt(g,3)),c.setAttribute("normal",new i0(x,3,!0)),c.setAttribute("profile",new i0(p,4,!0)),c.setIndex(i),c.computeBoundingBox(),c.computeBoundingSphere(),c}function w2(e,n,t){const d=new At({glslVersion:q0,uniforms:n,side:An,vertexShader:`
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
  ${c1}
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
  }`}),g=t.filter(x=>x[0]==="canopy").map(x=>x.slice(1));for(const[x,p]of[["Cát Lái",0,g],...x2].entries()){if(!p[2].length)continue;const i=new Ve(y2(p,9087+x*17),d);i.name="Canopy · "+p[0],e.add(i)}}function k2(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=1536;const n=e.getContext("2d"),t=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[g,x]of t.entries())n.save(),n.translate(0,g*128),n.fillStyle=["#320f10","#042025","#041824","#211010"][g%4],n.fillRect(0,0,512,128),n.strokeStyle=n.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][g%4],n.lineWidth=4,n.strokeRect(5,6,502,116),n.font="800 76px Arial",n.textAlign="center",n.fillText(x,256,92,458),n.restore();const d=new g1(e);return d.anisotropy=4,d.colorSpace=la,d}function M2(e,n,t){w2(e,n,t);const d=[],g=[];let x=47178;const p=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,i=(c,a,r,l,h,w,k,M=p())=>{d.push(c,a,r,M),g.push(l,h,w,k)},o=b2(i);function m(c,a,r,l,h){const w=p();i(c,a+.17,r,l+.14,.34,h+.14,1,w),i(c+l*.24,a+.94,r-.48,l*.31,1.56,h*.44,1,w);for(let k=0;k<2;k++){const M=c+l*.21+(k-.5)*1.06;i(M,a+2.051,r+.09,.943,.665,.75,9),i(M,a+2.409,r+.09,.994,.057,.801,1,w)}if(w>.31){const k=c+l*.3,M=r-.8,P=2+4.3*w;i(k,a+P*.5+1.68,M,.089,P,.089,1),i(k+.06,a+P+1.42,M,1.53,.132,.11,1),i(k,a+P+1.75,M,.149,.21,.151,3,w)}w>.45&&(i(c,a+.668,r+h*.46,l*.76,.83,.39,4,w),i(c,a+.668,r-h*.46,l*.79,.83,.39,4,w))}function f(c,a,r,l){m(c,a,r,6.85,6.34);const h=l>=40,w=h?c>0?-1:1:r>0?-1:1,k=h?3.43:3.165,M=p();function P(H,N,z,q,C,Y,E=1,S=M){const I=(k+z)*w;h?i(c+I,N,r-H*w,Y,C,q,E,S):i(c+H*w,N,r+I,q,C,Y,E,S)}o.home(c,a,r,6.85,6.34,l,M,P),i(c,a*.5,r,6.91,a,6.38,6,M);for(const H of[-1,1])P(2.98*H,a*.5,.32,.14,a,.15,2),P(3.04*H,a*.5,.18,.29,a,.34);const L=Math.min(7,Math.floor((a-.45)/2.781));for(let H=0;H<L;H++){const N=a-.91-H*2.781,z=p();if(P(0,N,.24,5.99,1.64,.22,7,z),P(0,N+.86,.39,6.1,.137,.82,1),z>.33){P(0,N-.57,.86,5.96,.116,.67,1),P(0,N-.13,1.14,5.91,.82,.035,8,z),P(0,N+.294,1.14,5.91,.057,.066);for(let q=-1;q<=1;q++)P(2.91*q,N-.13,1.14,.059,.87,.062);if(z>.61){const q=.57+1.52*(z*47.33%1);P((z>.82?-1:1)*q,N-.043,1.193,.54+.51*z,.674,.051,13,z)}}if(z<.48){const q=z<.25?1.67:-1.86;P(q,N+.23,.62,1.07,.61,.534,9,z),P(q,N-.099,.607,1.11,.066,.508,1,M),P(q+(q>0?.49:-.49),N-.375,.413,.049,.557,.061,1,M)}z>.69&&H>0&&P(-.94,N+.73,.75,3.59,.25,1.29,10,z)}if(l%4===1||l%7===2){const H=a<=24||M>.61,N=H?a+1.32:a-3.72,z=H?.3:1.43;for(const q of[-2.13,2.13])P(q,N-.35,z,.115,2.46,.17,1);P(0,N,z+.18,5.62,1.405,.24,11,((l*5+3)%12+.5)/12)}}let v=0;for(const[c,a,r,l]of t)c==="rimRoof"&&f(a,r,l,v++);function u(c,a,r,l,h,w=!1){const k=p(),M=h>39;if(i(c,h*.5-3,a,r,h+6,l,0,k),o.service(c,a,r,l,h,k),M||w){if(i(c+r*.37,h*.51,a,r*.35,h*1.05,l*.49,1,k),i(c,h+1.8,a,r*.86,3.96,l*.81,0,k),i(c,h+3.9,a,r*.9,.23,l*.84,k>.52?5:1,k),k>.46)for(const P of[-1,1])i(c+P*r*.415,h*.51,a-l*.505,.34,h*1.021,.39,1,k),i(c+P*r*.44,h*.51,a+l*.505,.39,h*1.021,.39,1,k);if(w){for(let P=0;P<3;P++){const L=.68-P*.16;i(c,h+7+P*5.99,a,r*L,6,l*L,0,k),i(c,h+10+P*5.99,a,r*L+.24,.25,l*L+.24,5,k)}i(c,h+27,a,.32,10,.32,1,k),i(c,h+32.3,a,.37,.46,.37,3,k)}else m(c,h+4,a,r*.78,l*.74)}else m(c,h,a,r,l)}for(let c=-10;c<=12;c++)for(let a=-10;a<=10;a++){const r=10.65*c+1.6*(p()-.5),l=10.65*a+1.7*(p()-.5);if(r>-81&&r<89&&l>-59&&l<60)continue;const h=Math.max(Math.abs(r-6)*.77,Math.abs(l)),w=h>79,k=w&&(c===2&&a===8||c===-10&&a===1||c===-1&&a===-9||c===9&&a===-8);if(!k&&w&&p()<.49)continue;const M=k?65:Math.floor((w?13:4)+(w?10:11)*p()**1.5)*2.81;u(r,l,6.2+3.7*p(),6.7+3.3*p(),M,k)}o.distant();const s=new J0().copy(new bt);s.setAttribute("block",new un(new Float32Array(d),4)),s.setAttribute("span",new un(new Float32Array(g),4)),s.instanceCount=d.length/4;const y=new At({glslVersion:q0,uniforms:{...n,roofPrint:{value:k2()}},vertexShader:`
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
   }`}),b=new Ve(s,y);return b.name="Saigon · Distant wards",b.frustumCulled=!1,b.renderOrder=2,e.add(b),b}const{sin:y0,cos:co,hypot:es}=Math,Ys=[7,"e3ba88"],ts=[9,"fff2dd"],ns=[12,"142326"],z1=[12,"ec4533"],os=[[7,"326669"],[7,"953832"],[7,"c6954a"],Ys,[7,"344464"]];function z2(){const n=new Float32Array(98304),t=new Int8Array(4*32768),d=new Uint8Array(4*32768),g=new Int8Array(4*32768),x=new it,p=new bt,i=new Map,o=new Oe,m=new Bs,f=new fe(0,1,0),v=new fe,u=new _t,s=new fe,y=new fe,b=new fe,c=new fe;let a=0;const r=F=>Math.round(255*Math.sqrt(Math.min(1,F/1.125)));function l(F,T,U,D,J,ae,te,ee,K){const[se,re,ie=0]=typeof T=="string"?Hn[T]:T;x.set("#"+re);const oe=r(x.r),he=r(x.g),ge=r(x.b);o.compose(b.set(U,D,J),u,c.set(ae,te,ee)),m.getNormalMatrix(o);const{position:ke,normal:Be}=F.attributes;for(let ve=0;ve<F.groups.length;ve++){if(!(K&1<<ve))continue;const{start:Pe,count:je}=F.groups[ve];if(a+je>32768)throw Error("Alley detail exceeds geometry budget");for(let Ye=Pe;Ye<Pe+je;Ye++){const ct=F.index.array[Ye];s.fromBufferAttribute(ke,ct).applyMatrix4(o),y.fromBufferAttribute(Be,ct).applyNormalMatrix(m);const nt=4*a;n[a*3]=s.x,n[a*3+1]=s.y,n[a*3+2]=s.z,t[nt]=Math.round(127*y.x),t[nt+1]=Math.round(127*y.y),t[nt+2]=Math.round(127*y.z),d[nt]=oe,d[nt+1]=he,d[nt+2]=ge,d[nt+3]=se,g[nt]=g[nt+1]=g[nt+3]=-1,g[nt+2]=Math.round(100*ie),a++}}}const h=1,w=2,k=4,M=8,P=16,L=32,H=P|L,N=63;function z(F,T,U,D,J,ae,te,ee=0,K=N){u.setFromAxisAngle(v.set(1,0,0),ee),l(p,F,T,U,D,J,ae,te,K)}function q(F,[T,U,D],[J,ae,te],ee,K=8,se=1,re=7){const ie=K+":"+se;i.has(ie)||i.set(ie,new tt(se,1,1,K)),v.set(J-T,ae-U,te-D);const oe=v.length();u.setFromUnitVectors(f,v.normalize()),l(i.get(ie),F,(J+T)/2,(ae+U)/2,(te+D)/2,ee,oe,ee,re)}const C=(F,T,U,D,J,ae,te,ee)=>q(F,[T,U,D],[T,U+ae,D],J,te,ee);function Y(F,T,U,D,J){const ae=(te,ee,K,se,re=18)=>q(te,[F+ee,T,U],[F+ee+se,T,U],D*K,re,1,3);ae("black",0,1,.012),ae("brass",.011,.93,.005),ae(ts,.015,.84,.003);for(let te=-6;te<=6;te++){const ee=te*.36;z(te>4?z1:ns,F+.019,T+.7*D*co(ee),U+.7*D*y0(ee),.003,D*(te%2?.148:.225),D*.047,ee,N^w)}z(z1,F+.022,T+D*.25*co(J),U+D*.25*y0(J),.004,D*.8,D*.061,J),ae("black",.02,.097,.006,8)}for(let F=0;F<4;F++){const T=-13.622+8.847*F,U=15.295;z("rust",U-.091,1.903,T,.214,.022,.378),z("black",U,1.692,T,.009,.335,.276),z(F%2?"cream":"bluePaint",U+.006,1.692,T,.009,.324,.264),Y(U+.01,1.736,T,.096,[.45,-1.27,1.52,-.52][F]),z("black",U+.012,1.588,T,.008,.064,.191);for(let D=-2;D<=2;D++)z(D===2?z1:"ivory",U+.017,1.588,T+.032*D,.004,.038,.023),z("black",U+.02,1.59+.006*y0(D*4+F),T+.032*D,.003,.005,.014);for(const D of[-1,1])q("metal",[U-.019,1.522,T+D*.142],[U-.019,1.599,T+D*.142],.013),z("metal",U+.003,1.47,T+D*.079,.011,.036,.077),q("black",[U-.087,1.416,T+D*.051],[U-.087,1.365,T+D*.051],.026,6),q(D===1?"copper":"rubber",[U-.087,1.371,T+D*.051],[U-.165,1.26,T+D*.038],.011,5);C("metal",15.097,1.236,T,.1,.037,10),C("metal",15.097,1.986,T,.1,.037,10)}for(const F of[-12.29,-6.3,-1.127,4.186,13.033]){q("metal",[15.683,2.742,F-1.698],[15.683,2.742,F+1.698],.021,8);for(let U=-5;U<=5;U++){const D=F+.306*U,J=(U+5)%3?"maroon":Ys,ae=.012*y0(U+F),te=U===5?P:U===-5?L:0;z(J,15.683+.018,2.673+ae,D,.015,.16-2*ae,.306,0,h|w|te);for(const ee of[-1,1]){const K=.027+ae,se=ee*Math.atan2(K,.152),re=es(.152,K);z(J,15.683+.018,2.595+ae*2-K*.5,D+ee*.076,.015,.075,re,se,h|w|M|(ee*U===5?te:0)),z("linen",15.683+.027,2.563+ae*2-K*.5,D+ee*.076,.004,.01,re,se,h)}}}const E=1.2445,S=14.708,I=5.324;z("rubber",S,E+.014,I,.229,.028,.307),z("green",S,E+.049,I,.212,.049,.284),z("green",S,E+.133,I,.158,.174,.158),q("paint",[S-.083,E+.182,I],[S+.081,E+.182,I],.129,20),Y(S+.08,E+.182,I,.12,-2.14),C("brass",S,E+.301,I,.03,.031),C("metal",S,E+.33,I,.084,.051,18,1.64),C("black",S,E+.38,I,.129,.002,18),C("metal",S,E+.382,I,.112,.001,18);for(let F=0;F<3;F++){const T=13.428+.206*F,U=14.708-.038*co(F*2);C(ts,U,E,T,.084,.013,12),C("cream",U,E+.013,T,.045,.077,12,.91),C("oil",U,E+.09,T,.037,.02,12),C("metal",U,E+.11,T,.065,.006,14),C(F===2?"copper":"metal",U,E+.116,T,.048,.063,14),C("brass",U,E+.179,T,.054,.008,14),C("black",U,E+.187,T,.017,.014),z("metal",U+.066,E+.162,T,.048,.008,.022)}for(const F of[-1,1]){for(let T=0;T<5;T++){const U=-1.127+F*(.789+.024*y0(9*T)),D=14.681+.011*co(T);z(os[T],D,E+.03+.06*T,U,.283,.06,.522),z("navy",D+.141,E+.032+.06*T,U,.004,.009,.479),z("linen",D+.145,E+.03+.06*T,U+.138*F,.005,.06,.033)}for(let T=0;T<3;T++){const U=14.695+.041*y0(T*4),D=-1.127+F*(.114+T*.134);C("wood",U,E,D,.027,.181,8),C(os[F+1+T],U,E+.006,D,.056,.129+.017*T,10,.74)}}for(const[F,T]of[[-10,"bluePaint"],[0,"maroon"],[10,"cream"]]){const U=F===0?.59:1,D=F+(F===0?2.452:2.216),J=(te,ee,K,se,re,ie,oe=0)=>z(te,ee,K,D+oe*U,se,re,ie*U,0,N^h);J("rust",19.973,1.745,.064,.473,.358),J("black",19.929,1.746,.047,.443,.324),J(T,19.891,1.746,.046,.438,.307),J("metal",19.925,1.989,.15,.022,.389),J("black",19.863,1.851,.014,.141,.256);for(let te=-2;te<=2;te++)J("metal",19.854,1.851+.026*te,.008,.009,.216);for(let te=0;te<3;te++){const ee=1.705-.067*te,K=D-.092*U;q("brass",[19.872,ee,K],[19.847,ee,K],.026,6,1,3),q("ivory",[19.848,ee,K],[19.838,ee,K],.017,6,1,3),J("midnight",19.861,ee,.018,.052,.179,.035),J("paper",19.851,ee,.005,.04,.161,.035),J("black",19.847,ee,.004,.006,.087+.019*te,.051-.006*te)}const ae=F===-10?2.326:2.714;q("metal",[19.959,1.992,D],[19.959,ae-.07,D],.018,6),q("metal",[19.959,ae-.079,D],[19.959,ae+.005,D-.078],.018,6),q("metal",[19.959,ae,D-.069],[19.959,ae,F+1.836],.018,6);for(const te of[2.06,ae-.138])z("rust",19.973,te,D,.079,.03,.061)}const B=a,O=[11,"aaa999",.67],_=[4,"756b62",.58],j=[1,"817e76"],R=[1,"9d9a95"],$=[1,"999386"],G=[12,"c3975e",.41],X=h|w|k;function Z(F,T,U,D,J,ae,te){const ee=Math.atan((J-U)/(D-T));u.setFromAxisAngle(v.set(0,0,1),ee),l(p,F,(T+D)/2+.005*y0(ee),(U+J)/2-.005*co(ee),ae,es(D-T,J-U),.01,te,k)}for(const F of[!1,!0]){const T=F?15.694:18.636,U=F?1:-1;for(let D=0;D<(F?30:27);D++){const J=D-14.5,ae=D%7===3?$:"stone",te=D===0&&F?-14.92:J-.499,ee=J+.499;Z("ash",T+U*.094,.009,T+U*.137,0,(te+ee)/2,ee-te);const K=(se,re)=>{Z(ae,T-U*.101,.0315,T-U*.076,.006,se,re),Z(D%5?R:j,T-U*.076,.006,T+U*.071,.0025,se,re),Z(j,T+U*.071,.0025,T+U*.094,.009,se,re)};if(D%3!==1){K((te+ee)/2,ee-te);continue}for(const se of[-1,1])K(J+se*.408,.182),z(D%4?"metal":_,T+se*.083,.013,J,.022,.026,.634,0,X|H),z(_,T,.012,J+se*.289,.144,.024,.055,0,k|H),z(O,T-se*.039,.0249,J+se*.289,.039,.002,.012,0,k)}}const A=a;for(const F of[-6.6,-3.4,3.4,6.6]){const T=F<0?"bluePaint":"green";z("rust",19.907,1.439,F,.183,.038,1.673,0,N^h),z(O,19.822,1.435,F,.022,.041,1.689,0,N^h),z(_,19.909,2.682,F,.18,.047,1.67,0,N^h),z(T,19.824,2.662,F,.026,.069,1.69,0,N^h);for(const U of[-1,1]){const D=F+U*.688;z("rust",19.85,1.495,D,.066,.083,.052,0,N^M),z(O,19.833,1.527,D,.024,.137,.021,0,N^M),q("brass",[19.827,1.492,D],[19.812,1.492,D],.013,6,1,3)}}const V=a;for(const F of[-10,0,10]){z(_,19.929,.026,F,.115,.004,3.55,0,k|h|w|H);for(const T of[-1,1]){z(O,19.929+T*.039,.0289,F,.015,.002,3.55,0,k);const U=F+T*1.844;z("black",19.86,1.483,U+T*.084,.063,2.915,.031,0,N^h),z(O,19.84,1.483,U+T*.099,.033,2.915,.017,0,N^h),z(_,19.866,.223,U+T*.13,.095,.396,.046,0,N^h),z(F===0?"copper":G,19.837,.461,U+T*.12,.052,.08,.065,0,N^h);for(const D of[.078,.376])q("metal",[19.83,D,U+T*.13],[19.812,D,U+T*.13],.016,6,1,3)}}const W=a;for(const F of[-14.809,-5.191,-4.809,4.809,5.191])z("concrete",19.912,3.879,F,.169,.512,.192,0,w|H),z("stone",19.907,3.628,F,.188,.074,.221,0,N^h),z("stone",19.784,4.081,F,.432,.109,.231,0,w|M|H),z(_,19.821,3.747,F,.018,.149,.156,0,N^h),z(_,19.64,4.018,F,.135,.018,.156,0,N^k),q("rust",[19.854,3.705,F],[19.608,4.041,F],.042,6,1,1);const Q=[11,"bcb192",.75];z("midnight",19.923,2.222,5,.154,.424,.141),z("paint",19.835,2.222,5,.024,.401,.135);for(let F=-1;F<=1;F++)z(ns,19.82,2.286+F*.034,5,.007,.012,.093);for(const F of[-1,1]){const T=5+F*.033;q(F>0?"copper":"metal",[19.917,1.416,T],[19.917,2.015,T],.023,8,1,1),q(F>0?"copper":"metal",[19.917,2.432,T],[19.917,4.14,T],.023,8,1,1)}for(const F of[1.566,1.924,2.514,3.128,3.79,4.118])z("rubber",19.969,F,5,.062,.046,.124,0,N^h),z(Q,19.913,F,5,.056,.026,.132,0,N^h);const ne=new Lt;return ne.userData.spans={fittingsEnd:B,drainsEnd:A,windowsEnd:V,doorsEnd:W},ne.setAttribute("position",new St(n.slice(0,3*a),3)),ne.setAttribute("normal",new St(t.slice(0,4*a),4,!0)),ne.setAttribute("tint",new St(d.slice(0,4*a),4)),ne.setAttribute("params",new St(g.slice(0,4*a),4)),ne.computeBoundingBox(),ne.computeBoundingSphere(),ne}function P2(){const e=[],n=[],t=[],d=[];let g=1,x=0,p=0;const i=new Map;function o(c,a,r,l,h,w,k){let M=i.get(c);M||(M=new it("#"+c).toArray().map(N=>Math.round(255*Math.sqrt(N/1.125))),i.set(c,M));const P=new fe(...h).sub(new fe(...l)),L=new fe(...k).sub(new fe(...l)),H=P.cross(L).normalize().multiplyScalar(127);for(const[N,z,q]of[l,h,w,l,w,k])e.push(x+g*N,z,p+g*q),n.push(Math.round(g*H.x),Math.round(H.y),Math.round(g*H.z),0),t.push(...M,r>.4?11:9),d.push(-1,-a,Math.round(r*100),-1)}const m="242d36",f="98a4ae",v="070c11",u="e2d7bc";function s(c,a,r,l,h,w,k=4,M=.13){const P=a-h/2,L=a+h/2,H=r-w/2,N=r+w/2;o(c,k,M,[P,H,l],[L,H,l],[L,N,l],[P,N,l])}function y(c,a,r){const l=(a+(r-1)*.5-6.5)*.032,h=.313+c*.032,w=.0158*r-.002,k=.013,M=c===0&&a===0?.826:.819,P=c===0&&a===0?"ec6631":a===13&&c===2?"3f7a7c":c===3?"344451":"1c252d",L=[[-1,1],[1,1],[1,-1],[-1,-1]],H=L.map(([z,q])=>[l+z*(w-.0025),M+.005,h+q*(k-.002)]),N=L.map(([z,q])=>[l+z*w,.8157,h+q*k]);o(P,4,.05,...H);for(let z=0;z<4;z++){const q=(z+1)%4;o(P,4,.05,N[z],N[q],H[q],H[z])}if(r===1){const z=M+.0052,q=l-.008,C=q+.004+a%3*.001;o(u,4,0,[q,z,h-.004],[C,z,h-.004],[C,z,h-.006],[q,z,h-.006])}}for(g of[1,-1]){p=10-g*3.937;for(x of[21.48,23.14,24.8,26.46]){for(let a=0;a<4;a++)for(let r=0;r<14;){const l=a===3&&r===4?6:1;y(a,r,l),r+=l}for(const a of[-1,1])s(m,a*.459,1.214,.012,.018,.55),s(f,a*.45,1.214,.013,.0016,.537,3,.78),s(m,0,1.214+a*.265,.012,.908,.019);s("111820",0,.933,.004,.722,.021);for(let a=0;a<40;a++)s("59616b",-.344+.008*a,.933,.0045,.002,.009,3,.62);for(let a=0;a<5;a++)s("77828b",.22+.027*a,.933,.0045,.015,.004,3,.6);const c=.592;for(const a of[-1,1]){s(m,c+a*.095,1.08,.137,.014,.558),s(f,c+a*.102,1.08,.1375,.002,.555,3,.72);for(const r of[.817,1.059,1.344])s(f,c+a*.095,r,.138,.008,.008,3,.79),s(v,c+a*.095,r,.1384,.004,.002)}s(v,c,1.304,.137,.159,.071);for(let a=0;a<13;a++)s(f,c-.07+a*.007,1.306,.138,.002,.045,3,.71);for(const a of[1.293,1.313])s(f,c+.047,a,.138,.046,.014,3,.75),s(v,c+.047,a,.139,.041,.01),s("bd6233",c+.047,a,.14,.034,.003);for(const a of[0,1]){const r=.952+a*.211,l=h=>[c+.0725*Math.cos(h*Math.PI/12),r+.0725*Math.sin(h*Math.PI/12),.161];for(let h=0;h<24;h+=2)o(v,6+a,.05,[c,r,.161],l(h),l(h+1),l(h+2))}}}const b=new Lt;return b.setAttribute("position",new rt(e,3)),b.setAttribute("normal",new i0(n,4,!0)),b.setAttribute("tint",new R0(t,4)),b.setAttribute("params",new i0(d,4)),b.computeBoundingBox(),b.computeBoundingSphere(),b}const S2=`// Projected solid angle of the nearest display in each row. The partitions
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

`,A2=`// Physical display overlay on existing program canvases. The dielectric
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
`,j2={alloy:[11,"cad3c7",.69],ink:[9,"0e151b"],cable:[9,"168fbd"],shell:[12,"738a91",.32],fiber:[9,"fca43a"],cold:[12,"1b6683",.1]};function T2([e,n,t=0,d=0]){return[...new it("#"+n).toArray().map(x=>Math.round(255*Math.sqrt(x/1.125))),e,Math.round(100*t),-1-d]}const I2=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],L2={a:[0,.04,.04,.008],g:[0,0,.04,.008],d:[0,-.04,.04,.008],b:[.02,.02,.008,.032],c:[.02,-.02,.008,.032],e:[-.02,-.02,.008,.032],f:[-.02,.02,.008,.032]};function F2(){const n=new Float32Array(189e3),t=new Int8Array(4*63e3),d=new Uint8Array(4*63e3),g=new Int8Array(4*63e3),x={};let p=0,i=0,o=0,m=1;function f(c,a,r,l,h){const w=r[0]-a[0],k=r[1]-a[1],M=(r[2]-a[2])*m,P=l[0]-a[0],L=l[1]-a[1],H=(l[2]-a[2])*m,N=k*H-M*L,z=M*P-w*H,q=w*L-k*P,C=127/Math.sqrt(N*N+z*z+q*q),Y=x[c]??(x[c]=T2(j2[c]||Hn[c]));for(const E of[a,r,l,a,l,h]){const S=p*3,I=p++*4;n[S]=i+E[0],n[S+1]=E[1],n[S+2]=o+E[2]*m,t[I]=Math.round(N*C),t[I+1]=Math.round(z*C),t[I+2]=Math.round(q*C),d[I]=Y[0],d[I+1]=Y[1],d[I+2]=Y[2],d[I+3]=Y[3],g[I]=-1,g[I+1]=c==="alloy"?-3:c==="shell"?-4:c==="cable"||c==="fiber"?-5:-1,g[I+2]=Y[4],g[I+3]=Y[5]}}function v(c,a,r,l,h,w,k=0){const M=[a-h/2,r-w/2,l],P=[a+h/2,r-w/2,l],L=[P[0],r+w/2,l],H=[M[0],L[1],l];if(f(c,M,P,L,H),!k)return;const N=l-k,z=[M[0],M[1],N],q=[P[0],P[1],N],C=[L[0],L[1],N],Y=[H[0],H[1],N];f(c,M,z,q,P),f(c,P,q,C,L),f(c,L,C,Y,H),f(c,H,Y,z,M)}function u(c,a,r,l,h,w){let k;for(let M=0;M<=6;M++){const P=Math.PI*M/6,L=Math.cos(P),H=Math.sin(P),N=[];for(let z=0;z<5;z++){const q=z*Math.PI*.4,C=w+l*Math.cos(q);N.push([a+l*Math.sin(q),r+L*C,h+H*C])}if(k)for(let z=0;z<5;z++){const q=(z+1)%5;f(c,k[z],k[q],N[q],N[z])}k=N}}function s(c){for(const l of[.083,.135,.17]){let h,w;for(let k=0;k<=20;k++){const M=Math.PI*k/10,P=Math.cos(M),L=Math.sin(M),H=[P*l,2.524+L*l,.082],N=[P*(l+.005),2.524+L*(l+.005),.082];k&&f("alloy",h,w,N,H),h=H,w=N}}for(const l of[-1,1])v("metal",l*.06,2.524,.086,.007,.38,.006),v("black",l*.06,2.524-.187,.087,.022,.032,.094),v("black",l*.06,2.524+.187,.087,.022,.032,.094);v("midnight",-.286,2.524,.015,.154,.154,.029);for(let l=0;l<2;l++){const h=-.286+m*(l-.5)*.063;for(const w of I2[l?c%10:Math.floor(c/10)]){const[k,M,P,L]=L2[w];v("ivory",h+m*k,2.524+M,.017,P,L)}}const r=.281;v("black",r,2.524,.017,.124,.144,.034);for(let l=0;l<5;l++)v(l===4?"mustard":"alloy",r,2.524-.046+.023*l,.019,.072,.009)}function y(c,a){const r=.282+c*.173;for(let M=0;M<6;M++){const P=r-.042+.016*M;for(const L of[-.254,-.039])f(M===5?"alloy":"shell",[L-.101,P,.051],[L+.101,P,.051],[L+.101,P+.008,.066],[L-.101,P+.008,.066])}v("metal",-.146,r,.069,.012,.106,.018),v("alloy",.101,r,.079,.011,.112,.041),v("ink",.241,r+.046,.042,.21,.026,.003);const l=(a*17+c*31)%61+2;for(let M=0;M<6;M++)v(l&1<<M?"paper":"shell",.155+.025*M,r+.046,.0424,M%2?.009:.017,.018);v(c%4===0?"orange":"cream",.318,r+.046,.0424,.033,.018);const h=c%2===1,w=.1685+.049*((c>>1)%4),k=(a+(c>>1))%3===0?"fiber":"cable";v("black",w,r-.045,.055,.054,.045,.016),v("alloy",w,r-.045,.068,.032,.029,.014),v(k,w,r-.045,.096,.019,.019,.029),h&&u(k,w,r-.045-.0865,.006,.095,.0865)}for(const c of[-1,1]){o=-10+c*2.758,m=-c;for(let a=0;a<5;a++){i=21.43+1.11*a;const r=a+1+(c===1?5:0);s(r);for(let l=0;l<12;l++)y(l,r);for(const l of[-.47,.47])v("shell",l,1.454,.021,.021,2.714,.036);v("black",0,.129,.031,.751,.104,.051);for(let l=0;l<12;l++)v("metal",-.318+l*.057,.129,.034,.03,.052)}}if(p>63e3)throw Error("Edge cabinet triangle budget exceeded");const b=new Lt;return b.setAttribute("position",new St(n.subarray(0,3*p),3)),b.setAttribute("normal",new St(t.subarray(0,4*p),4,!0)),b.setAttribute("tint",new St(d.subarray(0,4*p),4)),b.setAttribute("params",new St(g.subarray(0,4*p),4)),b.computeBoundingBox(),b.computeBoundingSphere(),b}const as=[1,.86,.73];function q2(){let e=0,n=0,t=0,d=0,g=0,x=.6,p=9,i=0;function o(m){n=t=d=g=0,x=m}return{reset(){e=0,p=9,i=0,o(.6)},step(m,f){return f?(!(m>0)||m>.12||(i=Math.max(0,i-m),x>0?x-=m:(n+=m,g++,t+=m>.024,d+=m<.019,n>=1.15&&g>=18&&(t>g*.08&&t>=3&&e<2?(i>0&&(p=Math.min(36,p*1.5)),e++,i=0,o(1.35)):e&&d>g*.97&&n>=p?(e--,i=5,o(2)):(d<=g*.97||!e)&&o(0)))),as[e]):(this.reset(),1)}}}const Go=96,lo=4,gn=Math.sqrt(54)+.001;function R2({lights:e,events:n}){if(e.length>Go)throw Error("Practical light budget exceeded");const t=new Float32Array(4*Go),d=new Float32Array(3*Go),g=new Float32Array(4*Go/lo),x=new Uint32Array(16384*4);let p=0;function i(){const z=q=>Math.max(0,Math.min(127,Math.floor(q/3)));x.fill(0);for(let q=0;q<e.length;q++){const C=t[4*q]+132,Y=t[4*q+2]+96,E=z(C-gn),S=z(C+gn),I=z(Y-gn),B=z(Y+gn);for(let O=I;O<=B;O++)for(let _=E;_<=S;_++){const j=Math.max(_===0?-1/0:3*_-C,_===127?-1/0:C-3*(_+1),0),R=Math.max(O===0?-1/0:3*O-Y,O===127?-1/0:Y-3*(O+1),0);j*j+R*R<=gn*gn&&(x[4*(O*128+_)+(q>>5)]|=1<<(q&31))}}p++}const o=e.slice(),m=Uint8Array.from(e,(z,q)=>q),f=new Uint8Array(e.length);function v(z,q,C=0,Y=1){t[4*z]=q[0],t[4*z+1]=q[1],t[4*z+2]=q[2],t[4*z+3]=q[6],d[3*z]=(q[3]+C*.86)*Y,d[3*z+1]=q[4]*(1-C*.89)*Y,d[3*z+2]=q[5]*(1-C*.98)*Y}function u(z,q){let C=1/0,Y=-1/0,E=1/0,S=-1/0;for(let O=z;O<q;O++){const[_,,j]=o[m[O]];C=Math.min(_,C),Y=Math.max(_,Y),E=Math.min(j,E),S=Math.max(j,S)}if(q-z<=lo){const O=z/lo*4;g[O]=C-gn,g[O+1]=E-gn,g[O+2]=Y+gn,g[O+3]=S+gn;for(let _=z;_<q;_++){const j=m[_];f[j]=_,v(_,o[j])}return}const I=Y-C>S-E?0:2;m.subarray(z,q).sort((O,_)=>o[O][I]-o[_][I]||O-_);const B=z+lo*Math.ceil((q-z)/(2*lo));u(z,B),u(B,q)}const s=n.filter(z=>z[0]==="courtLight").map(z=>z.slice(1)),y=n.filter(z=>z[0]==="highCourtLight").map(z=>z.slice(1));let b=!1;const c=n.filter(z=>z[0]==="careLight").map(z=>z.slice(1)),a=e.map((z,q)=>z[0]>30?q:-1).filter(z=>z>=0),r=a.slice(s.length).sort((z,q)=>e[q][0]-e[z][0]);if(a.length<Math.max(s.length,y.length)+c.length)throw Error("Missing replacement light slots");const l=n.filter(z=>z[0]==="streetLamp").map(z=>z.slice(1)),h=e.map((z,q)=>z[0]<2?q:-1).filter(z=>z>=0).sort((z,q)=>e[z][0]-e[q][0]);if(h.length<l.length)throw Error("Missing street light slots");let w=1,k=!1,M=!1;const P=n.filter(z=>z[0]==="metroLight").map(z=>z.slice(1));if(P.length>e.length)throw Error("Metro fixture budget exceeded");let L=!1;function H(){u(0,e.length),i()}H();function N({x:z,y:q=0,z:C},Y,E,S,I=0){if(C>180&&P.length){if(!L){L=!0;for(let $=0;$<P.length;$++)o[$]=P[$];H()}return}if(L){L=!1;for(let $=0;$<P.length;$++)o[$]=e[$];k=!(z<1&&C>19)}const B=z<1&&C>19,O=B&&q>5.5&&q<17&&z>=-30&&z<-7.6&&C>27.5&&C<44.5,_=Math.max(0,Math.min(1,(24-z)/5,(z+2)/6,(C+14)/6,(20-C)/6)),j=_>0;let R=B!==k||j!==M||O!==b;if(R){k=B,M=j,b=O;for(let $=0;$<Math.max(s.length,y.length);$++)o[a[$]]=B&&(O?y[$]:s[$])||e[a[$]];c.forEach(($,G)=>{o[r[G]]=j?$:e[r[G]]})}for(let $=0;$<l.length;$++){const G=l[$],X=h[$],Z=I>0&&z>G[0]-14?G:e[X];o[X]!==Z&&(R=!0,o[X]=Z)}R&&H();for(let $=0;$<l.length;$++){const G=l[$],X=h[$];o[X]===G&&v(f[X],G,0,I*Math.min(1,(z-G[0]+14)/6))}w+=((Y.voice===!1?0:1)-w)*(S?1:1-Math.exp(-E*9)),j&&c.forEach(($,G)=>v(f[r[G]],$,G===1?1-w:0,_))}return{positions:t,power:d,bounds:g,cells:x,get revision(){return p},update:N}}const Zs=new Set(["number1","number2","number3","number4","number5","number6","damp","stain","club-club","market-menu","market-sen","work-smr","work-micro","work-pv","work-turbine"]),N2=new Set([...Zs,"mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),D2=(e,n)=>"./prints/"+e+"-"+n+".webp";function B2(e,n=640){const t=document.createElement("canvas");t.width=Math.min(640,Math.max(256,n)),t.height=Math.round(t.width*252/640);const d=t.getContext("2d");t.width!==640&&d.scale(t.width/640,t.height/252);let g;function x(p,{state:i}={}){var a;const o=e.startsWith("run-copper"),m=e==="run-spur"||e==="run-back",f=i!=null&&i.relays?or(i):"house",v=e.slice(-1),u=m||(o?(a=i==null?void 0:i.relays)==null?void 0:a.has(v):!!f),s=m?"NHÀ TRỰC":o?"H-3   /   "+v:"H-3   ·   "+ar[f].toUpperCase(),y=m?"BANK  1    /    CONTROL":o?u?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":i!=null&&i.answered?"MẸ NGHE RỒI":u?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(g===s+y)return!1;g=s+y;const b=u?"#72ffe5":"#ff965b";d.fillStyle="#071c21",d.fillRect(0,0,640,252),d.lineWidth=6,d.strokeStyle=b,d.strokeRect(10,10,620,232);function c(r,l,h,w,k,M){d.fillStyle=k,d.font="bold "+h+"px Arial",d.textAlign="center",d.fillText(w,r,l,M)}return m&&c(100,167,122,e==="run-back"?"→":"←",b,136),c(m?390:320,125,m?83:76,s,"#f5f4d9",m?432:562),c(m?390:320,201,44,y,b,m?425:558),!0}return x(),{canvas:t,update:x,fullWidth:640}}const{sin:Re,cos:jt,PI:e1,abs:fo,floor:fn}=Math,cn=e1*2,Jn=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),G0=e=>String(fn(e)).padStart(2,"0"),ln="#08151c",Ie="#8af4cf",bn="#65caff",Ht="#fa537d",Ne="#ffc266",Ae="#f3ebd6",vt="#87abb1",P1=["laser","mill","print","repair","matter"],V2=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function C2(e,n=1/0){if(/^run-(spur|back|voice|copper[ABC])$/.test(e))return B2(e,n);const t=/^run-([0-9]|1[0-5])$/.exec(e),d=e.startsWith("link-neon-m"),g=e==="club-screenOS",x=e==="club-screenFlow",p=g?Wa("ident-os",228):d?Wa("ident-net",145):null,i=e.startsWith("fab-")?P1.indexOf(e.slice(4)):-1;if(!d&&!t&&!g&&!x&&i<0)return null;const o=t?Number(t[1]):-1,m=document.createElement("canvas"),f=m.getContext("2d",{alpha:!1}),v=640,u=i>=0?400:x?698:g?364:350,s=g?960:v;m.width=Math.min(s,Math.max(256,n)),m.height=Math.round(m.width*u/v),f.scale(m.width/v,m.height/u);const y="ui-monospace,Menlo,Consolas,monospace",b="Arial, sans-serif",c=(G,X,Z,A,V)=>{f.fillStyle=G,f.fillRect(X,Z,A,V)};function a(G,X,Z,A,V=15,W=640,Q="left",ne=y){f.font="bold "+V+"px "+ne,f.fillStyle=G,f.textAlign=Q,f.fillText(X,Z,A,W)}function r(G,X,Z,A,V=0){f.beginPath(),f.arc(X,Z,A,0,cn),V?(f.strokeStyle=G,f.lineWidth=V,f.stroke()):(f.fillStyle=G,f.fill())}function l(G,X,Z=0){f.beginPath();for(const[A,V]of X)f.lineTo(A,V);Z?(f.lineWidth=Z,f.strokeStyle=G,f.stroke()):(f.fillStyle=G,f.fill())}const h=(G,X,Z,A)=>l(G,Array.from({length:Z+1},(V,W)=>A(W/Z,W)),X),w=(G,X,Z,A,V,W,Q)=>h(G,2,48,ne=>[X+A*jt(W+(Q-W)*ne),Z+V*Re(W+(Q-W)*ne)]);function k(G,X,Z,A){const V=f.createLinearGradient(0,Z,0,Z+A);V.addColorStop(0,G),V.addColorStop(1,X),c(V,0,Z,v,A)}function M(G,X,Z,A,V=23){for(let W=0;W<Z;W+=V)c("#d1ffff19",G+W,X,1,A);for(let W=0;W<A;W+=V)c("#d1ffff19",G,X+W,Z,1)}function P(G,X,Z,A,V,W=7){c("#97b9cc36",X,Z,A,W),c(G,X,Z,A*Jn(V),W)}function L(G,X,Z="MÁY  "+G0(9+o%8)){c("#14232c",0,0,v,38),c(X,0,37,v,2),l(X,[[13,19],[24,8],[35,19],[24,30]]),l(ln,[[20,19],[24,15],[28,19],[24,23]]),a(Ae,G,46,26,18,381),a(X,Z,622,25,15,186,"right")}function H(G,X,Z,A,V,W,Q){h(G,2.3,82,ne=>[X+ne*A,Z+V*(1-Jn(Q*(.75+.13*Re(15*ne+W)+.1*jt(33*ne+W)+.11*Re(57*ne+2*W))))])}function N(G,X){const Z=fn(131+8*jt(G*.71)+5*Re(G*1.76));if(X){L("BẾN ĐUA    /    VÒNG 03",Ne,"TÂN PHÚ TRUNG"),a(Ne,"01",24,125,70),a(Ae,"LỤC BÌNH",120,98,28,180,"left",b),a(vt,"CỰ LY   1.8 km",122,127,16);for(let W=0;W<4;W++){const Q=180+W*41;a(vt,G0(W+2),24,Q,20),a(Ae,["HỒNG","MÈO MƯA","QUÂN","BẮC"][W],73,Q,19),a(Ne,"+"+(1.2+W*2.8+.28*Re(G+W)).toFixed(2),243,Q,18),c("#29515a",22,Q+9,268,1)}const V=W=>[463+106*Re(cn*W)+26*Re(3*cn*W+.31),173+93*jt(cn*W)+31*Re(cn*2*W)];h("#274358",18,86,V),h(bn,2,86,V);for(let W=4;W>=0;W--)r(W?Ht:Ne,...V((G*.043-W*.048)%1),W?5:9);a(Ne,Z+"  km/h",465,328,25,190,"center");return}k("#2a175a","#ff9165",0,174),r("#ffe384",345,131,86);for(let V=0;V<13;V++)c("#f05d68",254,76+V*8,184,1+V*.22);for(let V=0;V<49;V++){const W=12+fo(Re(V*1.57+.2)*Re(V*23))*117*Math.min(1,fo(V-25)/17);c("#271333",V*13,174-W,14,W),c("#784894",V*13,177-W,2,W);for(let Q=0;Q<W/9-1;Q++)c(Q%4?Ne:Ht,4+13*V,172-W+Q*9,4,2)}k("#8f3363","#180f3e",173,179);for(let V=-12;V<=12;V++)l("#e68eff68",[[320+V*9,174],[320+V*78,350]],1);for(let V=0;V<13;V++){const W=(V+G*4)%13/13;c("#f5749d",0,174+176*W*W,640,1+W);for(const Q of[-1,1])c(bn,320+Q*(21+290*W*W),172+176*W*W,3+8*W,1+4*W)}const A=315+107*Re(G*.68);for(let V of[-1,1])l("#71eff4aa",[[A+22*V,271],[A+77*V,350],[A+159*V,350]]),l(ln,[[A,208],[A+53*V,277],[A+43*V,302],[A,309]]),l(Ht,[[A,218],[A+48*V,275],[A+26*V,279]]),c(Ne,A+(V<0?-42:18),284,24,7);a(Ae,"BẾN ĐUA",18,41,28,206,"left",b),a(Ae,"01 / 05",621,41,24,185,"right"),a(Ae,Z+" km/h",618,328,24,195,"right")}function z(G,X){if(X){L("CORTEX    /    VOICE",Ie,"NHÀ    •    H-3"),M(20,64,600,181);for(let Z=0;Z<130;Z++){const A=Z/130,W=5+(.12+.48*Re(10*A)**2+.37*jt(A*21)**2)*(18+59*fo(Re(Z*73.34+G*3)));c(A<G*.15%1?Ie:"#428285",22+4.57*Z,151-W,2.91,W*2)}c(Ne,22+594*(G*.15%1),55,2,196),a(Ae,"“Mẹ ơi, con đây.”",22,302,34,422,"left",b),a(Ne,"00:0"+fn(G%6.667),614,302,21,113,"right")}else{L("HẺM   /   CORTEX     •   mai.h3",bn);const Z=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],A=fn(G*11)%106;c("#122630",0,39,56,284),Z.forEach((V,W)=>{const Q=76+30*W;a("#567179",G0(W+1),14,Q,16),a([vt,bn,Ht,Ne,Ie,Ht,vt,Ae][W],W===7?V.slice(0,A):V,77,Q,19,483)}),c(Ie,77+Math.min(A,Z[7].length)*11.5,268,9,19),c("#18506a",0,319,640,31),a(Ae,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function q(G,X){const Z=[Ht,Ne,Ie,bn,"#aa99ff","#f789ac"];L("TẦNG SỐ    /    "+(X?"MIX":"TRACKS"),Ht,"128 BPM    •    4/4");for(let A=0;A<(X?12:6);A++){const V=Z[A%6],W=G*128/60,Q=.5+.5*jt((W+A*.23)*cn/(1+A%4));if(X){const ne=23+A*50;for(let F=0;F<19;F++)c(F<Q*9+6?F>12?Ht:V:"#183742",ne,231-F*9,36,6);r("#224757",ne+17,271,18),l(Ae,[[ne+17,271],[ne+17+14*Re(A),271-14*jt(A)]],3),a(V,G0(A+1),ne+17,321,18,34,"center")}else{const ne=65+A*43;c("#162737",13,ne,613,39),c(V,13,ne,5,39),a(V,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][A],29,ne+25,15);for(let F=0;F<16;F++){const T=108+32*F,U=(F+2*A)%(A<3?4:3)===0||A>3&&F%7===1;if(c(U?V:"#2b3e54",T,ne+4,29,30),U)for(let D=0;D<8;D++){const J=1+11*fo(Re(D*34+A));c("#132133a0",T+D*3+3,ne+19-J,2,J*2)}}c(Ae,108+32*(W%16),ne-2,3,43)}}}function C(G,X,Z){if(X){L("MẠNG XÓM    /    HẺM 12",Ne,"4   ONLINE");const Q=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[ne,[F,T]]of Q.entries()){const U=ne%2?215:23,D=57+ne*60,J=ne%2?Ne:Ie;c(ne%2?"#3d3232":"#14393a",U,D,405,52),r(J,U+24,D+26,13),a(J,F,U+48,D+33,15),a(Ae,T,U+102,D+32,19,283,"left",b)}a(vt,"TÂN",24,332);for(let ne=0;ne<3;ne++)r(Ie,91+ne*15,326-3*Re(G*4-ne),4);return}const A=Z>.5;k(A?"#231853":"#226db2",A?"#ee8587":"#ffe7a3",0,197),r(A?"#ffeeca":"#ffdc69",451,94,42),A&&r("#493065",435,85,36);for(let Q=0;Q<3;Q++){const ne=fn((Q*257+G*(6+Q))%831)-167,F=64+Q*28;c("#ffe1c6ae",ne,F,151,12),c("#ffe1c6ae",ne+26,F-12,79,12)}for(let Q=0;Q<3;Q++)for(let ne=0;ne<80;ne++){const F=129+24*Q+8*fn(3*Re(ne*.15+Q)+jt(ne*.71));c(["#616594","#325678","#123d4e"][Q],ne*8,F,8,205-F)}k("#427f90","#0c263d",192,158);for(let Q=0;Q<79;Q++)c(Q%4?"#71c4b6":"#f9b57d",fn((Q*393+G*9)%640),197+Q*43%151,7+Q%27,3);const V=208+fn(53*Re(.35*G)),W=229+fn(3*Re(2*G));for(const Q of[-1,1])for(let ne=0;ne<3;ne++)c("#50262f",V+Q*(72-ne*7)-(Q<0?0:72),W+ne*6,73-ne*7,6);c("#be5132",V-13,W-34,24,34),c("#ee9361",V-7,W-47,16,14),l("#ffdf95",[[V-25,W-44],[V,W-67],[V+26,W-44]]),l(ln,[[V+6,W-16],[V+93,W-84],[V+126,W-79]],4),l(Ae,[[V+126,W-79],[V+141,W+16]],1),r(Ht,V+141,W+16,5),a(Ae,"BẾN VẮNG",22,36,23),a(Ae,"03   /   12",614,36,18,170,"right")}function Y(G,X,Z,A){if(X){L("TẢI GPU    /    RACK 02",bn,"TÂN PHÚ TRUNG"),a(Ae,"GPU",23,77,18);for(let V=0;V<8;V++){const W=107+V*29,Q=Jn(Z*(1+.037*Re(G+V)));a(Ie,G0(V+1),23,W,17),P(V<6?Ie:Ne,63,W-13,162,Q,13),a(Ae,Math.round(100*Q)+"%",288,W,17,56,"right")}M(329,73,281,182),H(bn,329,72,281,180,G,A),H(Ne,329,72,281,180,G+2,Z*.73),a(Ae,Math.round(Z*100)+"%",333,307,41),a(bn,"LOAD",606,303,22,115,"right")}else{L("MẠNG XÓM   /   MESH",Ie,"H-3   ↔   CÁT LÁI");for(let Q=-9;Q<33;Q++)l("#142c35",[[0,64+Q*26],[640,Q*26-240]],5),l("#1c3339",[[Q*32,39],[193+Q*32,350]],3);const V=Q=>[Q*640,192+83*Re(Q*6.1+1)+21*jt(Q*9)];h("#357499",49,61,V),h("#18516d",46,61,V);const W=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];l(ln,W,10),l(Ie,W,4);for(let Q=0;Q<6;Q++){const ne=W[Q],F=W[Q+1],T=(G*.65+Q*.27)%1;r(Ae,ne[0]+(F[0]-ne[0])*T,ne[1]+(F[1]-ne[1])*T,4)}for(const[Q,[ne,F]]of W.entries())r(ln,ne,F,13),r(Q%2?Ne:Ie,ne,F,7),a(Ae,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][Q],ne,F-20,16,90,"center");c(ln,22,299,234,37),a(Ie,"7 NODES   •   MESH",33,325,17)}}function E(G,X,Z){if(L("XƯỞNG MỞ    /    "+(X?"JOBS":"CAD   293"),Ne),X)for(const[A,V]of P1.entries()){const W=Jn(Z[V]),Q=83+A*54;a(vt,G0(A+1),20,Q,18),a(Ae,V2[A],69,Q,19,174),P(W===1?Ie:Ne,246,Q-12,240,W,13),a(W?Ie:vt,W?Math.round(W*100)+"%":"WAIT",609,Q,18,101,"right")}else{M(8,41,640,320);for(let A=0;A<13;A++){const V=226-A*7,W=G*.32+A*.028;h(A===12?Ae:A%4?"#367784":bn,1.8,88,(Q,ne)=>{const F=ne%8<4?122:148;return[281+jt(W+cn*Q)*F,V+Re(W+cn*Q)*F*.51]}),w(A===12?Ae:Ne,281,V-17,51,27,0,cn)}a(Ne,"ROTOR",479,103,27),a(vt,"11 FINS",482,135,17),a(Ae,"Ø 458",482,167,19),l(Ne,[[399,146],[430,182],[476,182]],2),a(vt,"ISO    /    Z+",24,328,16)}}function S(G,X){if(L("TUTOR    /    "+(X?"PHẢN HỒI":"HÌNH HỌC"),X?Ie:Ne),X){const Z=[[106,138],[316,138],[525,138]];l(vt,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let A=0;A<3;A++){const V=(G*.18+A/3)%1,W=106+Math.min(419,Math.max(0,Math.min(V*1088,1088-V*1088-125))),Q=138+Math.min(125,Math.max(0,Math.min(V*1088-419,1088-V*1088)));r(Ne,W,Q,7)}for(const[A,[V,W]]of Z.entries())r(ln,V,W,58),r(Ie,V,W,55,3),a(Ae,["SENSE","COMPARE","ACT"][A],V,W+7,18,94,"center");a(Ie,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{k("#502c58","#c86254",39,312),r("#ffb467",336,188,120);const Z=156+Re(2*G)*42;l("#d6765d",[[282,197],[405,Z-23],[343,225]]),l("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),l("#733859",[[246,179],[303,146],[365,226]]),l("#fff1c1",[[243,191],[248,103],[299,187]]),l("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),l(Ae,[[301,221],[516,Z-41],[419,Z+57],[359,246]]),l("#eeb591",[[299,223],[518,Z-42],[359,245]]),a(Ae,"HẠC GIẤY",20,319,23),a(Ae,"08 / 12",618,319,19,180,"right")}}function I(G,X){L("QUỸ ĐẠO   /   "+(X?"TRACKING":"FLIGHT"),Ht);for(let V=0;V<82;V++)c(V%3?vt:Ae,V*31.71%640,42+(V*227+G*(8+V%18))%309,2,2);const Z=314+177*jt(G*.7),A=194+90*Re(G*.7);for(let V=0;V<4;V++)w(V===2?Ie:"#27576a",314,194,89+44*V,44+23*V,0,cn);r("#4676ae",314,194,50),r("#192548",333,199,41),r(Ne,314+133*jt(G),194+67*Re(G),12),X?(l(Ie,[[0,A],[640,A]],1),l(Ie,[[Z,39],[Z,350]],1),r(Ae,Z,A,14,2),a(Ie,"X  "+fn(Z),22,304,18),a(Ie,"Y  "+fn(A),22,328,18)):(f.save(),f.translate(Z,A),f.rotate(Math.atan2(90*jt(.7*G),-177*Re(.7*G))),l(Ht,[[-12,-5],[-44,0],[-12,6]]),l(Ae,[[-23,-17],[28,0],[-23,17],[-10,0]]),r(ln,3,0,5),f.restore(),a(Ae,"01",20,79,25),P(Ht,65,63,116,.72+.12*Re(G),16))}function B(G,X,Z){k("#174346","#111525",0,u),f.save(),f.translate(376,189),f.rotate(-.41),f.scale(1,.79);for(let V=0;V<24;V++){const W=G*.071+V*.123,Q=45+V*8;w(V%4?"#598987":"#dd985e",0,0,Q,Q,W,W+4.54),r(V%6?Ie:Ne,Q*jt(W),Q*Re(W),V%3?1:3)}f.restore(),L("HẺM / OS    4.7.1",Ie,Z?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),f.drawImage(p,467,110,155,71);const A=["Dispatch","Power","Mesh","Cortex","Files"];for(let V=0;V<5;V++){const W=74+V*56;c("#0c1e28",21,W-18,36,31),V?V===4?l(Ne,[[27,W-10],[35,W-10],[38,W-7],[51,W-7],[51,W+6],[27,W+6]]):r(V===1?Ne:Ie,39,W-2,9,2):l(Ie,[[30,W-10],[38,W-4],[30,W+3]],2),a(Ae,A[V],39,W+27,12,74,"center")}if(c("#07151bf2",99,77,352,214),c("#284048",99,77,352,31),c(Ne,99,77,4,31),a(Ae,Z?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),a(vt,"×",431,100,18),a(Ae,Z?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",b),Z){a(Ie,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let V=0;V<72;V++){const W=3+27*fo(Re(V*43.7)*Re(V*.18));c(V<72*(G%7)/7?Ne:Ie,124+4*V,232-W,2.2,2*W)}}else a(Ie,"H-3    •    08 GPU",121,189,18),P(Ne,122,216,252,X,18),a(Ae,Math.round(100*X)+"%",422,233,17,44,"right"),a(vt,"CÀ PHÊ NET    /    MÁY 03",122,267,14);c(ln,0,330,640,34),a(vt,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),a(Ie,"GPU   "+Math.round(100*X)+"%",621,352,15,179,"right")}function O(G,X){L("TÂN PHÚ TRUNG",Ie,"H-3"),a(Ae,"LOOP  01",320,119,41,580,"center");for(let Z=0;Z<2;Z++){const A=166+Z*309,V=Z?Ht:Ie,W=26+(Z?11:3)*X+.32*Re(G*.51+Z)*X;r("#253844",A,312,116,20),w(V,A,312,116,116,e1*.75,e1*(.75+W/50*1.5));for(let Q=0;Q<31;Q++){const ne=e1*(.75+Q*.05);l(vt,[[A+94*jt(ne),312+94*Re(ne)],[A+101*jt(ne),312+101*Re(ne)]],2)}a(Ae,W.toFixed(1)+"°",A,328,46,186,"center"),a(V,Z?"RETURN":"FLOW",A,493,30,240,"center")}P(Ie,47,558,546,X,20),a(Ae,X>.01?"COOLANT   •   "+Math.round(100*X)+"%":"STANDBY",320,642,33,565,"center")}const _=i<0?null:sr(e);function j(G,X){if(f.drawImage(_,0,0),!X)return;const Z=i%2?"#ffc044":"#85f1cd";c("#112627",20,209,345,129);for(let W=0;W<10;W++)P(Z,31+W*30,231,23,X*10-W,40);a("#ffeac1",X===1?"DONE":Math.floor(X*100)+"%",30,328,31);const A=278-131*X,V=492+58*jt(G*1.9);c(Z,390,A,208,2),r(Z,V,A,6),r(Z,V,A,13,2)}const R=[N,z,q,C,Y,E,S,I];function $(G=0,X={}){var A;const Z=Jn(X.rack??X.supply??1);if(i>=0){j(G,Jn((A=X.fab)==null?void 0:A[P1[i]]));return}if(c(ln,0,0,v,u),d){M(0,0,v,u);const V=X.net,W=e.endsWith("meter"),Q=W?V==null?void 0:V.fiber:V==null?void 0:V.ready;if(L(W?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",Q?Ie:Ne,W?"TÂN   /   03":"VỆ TINH"),W){f.drawImage(p,475,51,138,63);const ne=(V==null?void 0:V.repair)||0;h(Ne,4,80,F=>[38+F*554,105+F*48+6*Re(F*40+G)+(F>.48&&ne<2?100:0)]),a(Ae,["LOS","BREAK  84m","TEST","LINK  OK"][ne],32,310,54,572)}else{for(let ne=0;ne<4;ne++)w(vt,164,194,36+ne*29,36+ne*29,0,cn);l(vt,[[39,194],[289,194]],2),l(vt,[[164,69],[164,319]],2);for(let ne=0;ne<7;ne++)r(ne?bn:Ie,40+(((V==null?void 0:V.pass)||0)*250+ne*38)%250,100+(ne*66+79)%183,ne?5:11);a(Ne,"MÂY  "+((V==null?void 0:V.number)||317),326,113,36),a(Ae,(V==null?void 0:V.path)||"Satellite",326,180,43),a(Ie,(V==null?void 0:V.status)||"TRACKING",326,226,22,289),a(vt,"AUTO  /  H-3",326,298,17),f.drawImage(p,481,258,138,63)}return}if(g?B(G,Z,X.home):x?O(G,Z):o%8===5?E(G,o>=8,X.fab||{}):o%8===3?C(G,o>=8,Jn(X.night)):R[o%8](G,o>=8,Z,Jn(X.supply??Z)),X.net&&(t||g)){const V=X.net;c(ln,v-227,u-31,227,31),a(V.ready?Ie:Ht,V.path.toUpperCase()+(V.ready?"   "+V.delay+" ms":"   LAN"),v-14,u-9,17,203,"right")}}return $(),{canvas:m,update:$,fullWidth:s}}const Nn=new fe,Ks=e=>e===2?1:e===1?2:4;function U2(e,n){if(e.width<=n)return e;const t=document.createElement("canvas");t.width=n,t.height=Math.max(1,Math.round(n*e.height/e.width));const d=t.getContext("2d");return d.imageSmoothingQuality="high",d.drawImage(e,0,0,t.width,t.height),e.width=e.height=0,t}function E2(e,n){const t=new Map,d=[],g=[],x=[];let p,i,o,m=0,f,v,u,s;const y=(z,q)=>n.capture?1/0:z.coarse?q>736?2048:q>330?768:q>156?384:192:q>290?2048:q>125?768:q>50?384:192,b=(z,q,C)=>!z.tex||q>z.width&&C>z.width*.6&&(!z.model||z.tex.image.width<z.model.fullWidth);function c(z){var q,C;z.pending=null,z.tex&&(z.tex.dispose(),z.photo?(C=(q=z.tex.image).close)==null||C.call(q):z.tex.image.width=z.tex.image.height=0,m-=z.bytes,z.tex=z.model=null,z.slot.value=null)}function a(z,q,C,Y=!1){z.tex=new g1(q),z.tex.anisotropy=4,z.width=C,z.slot.value=z.tex,z.photo=Y,z.bytes=q.width*q.height*4,m+=z.bytes,z.updated=-1/0}async function r(z){if(typeof createImageBitmap=="function"){const C=await fetch(z);if(!C.ok)throw Error("Unavailable print");return createImageBitmap(await C.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const q=new Image;return q.decoding="async",q.src=z,await q.decode(),q}function l(z,q){var Y;if(((Y=z.pending)==null?void 0:Y.width)>=q)return;const C={width:q};z.pending=C,r(D2(z.name,q)).then(E=>{var S;if(z.pending!==C){(S=E.close)==null||S.call(E);return}c(z),a(z,E,q,!0)}).catch(()=>{z.pending===C&&(z.pending=null,z.fallback=!0)})}function h(z,q){var E;const{name:C}=z;z.tex&&c(z),z.model=C.startsWith("nine-")?Fi(C,q):C2(C,q);const Y=((E=z.model)==null?void 0:E.canvas)??U2(e(C,q),q);a(z,Y,q)}function w(z,q){if(z.model&&(z.updated===-1/0||p<z.updated||q<14&&p-z.updated>(q<4?.083:.204))){const{home:C}=z;z.updated=p,z.model.update(p,{...o,home:C})!==!1&&(z.tex.needsUpdate=!0)}}function k(z,q,C){const Y=q+(q==="club-screenOS"&&C?"@home":"");t.has(Y)||t.set(Y,{name:q,home:C,slot:{value:null},last:-1});const E=t.get(Y),S=!n.capture&&typeof Image<"u"&&Image.prototype.decode&&N2.has(q);E.baked=S,E.coarse=S&&!Zs.has(q),z.material.uniforms.print=E.slot;const I=z.geometry.parameters.width,B=new fe(0,0,1).applyQuaternion(z.quaternion);z.updateMatrix(),z.matrixAutoUpdate=!1,z.geometry.computeBoundingBox();const O=new c0().copy(z.geometry.boundingBox).applyMatrix4(z.matrix).expandByScalar(.01);d.push({mesh:z,entry:E,span:I,forward:B,position:z.position,box:O}),z.onBeforeRender=(_,j,R)=>{if(Nn.subVectors(R.position,z.position),R!==u&&Nn.dot(B)<0)return;const $=Math.max(.1,Nn.length()),G=(R===u?s:null)??_.domElement.height,X=I*G*R.projectionMatrix.elements[5]/(2*$),Z=E,A=y(Z,X);if(Z.last=i,b(Z,A,X)){if(Z.baked&&!Z.fallback){l(Z,A);return}f?Z.queued!==i?(Z.queued=i,Z.score=X,Z.wanted=A,g.push(Z)):X>Z.score&&(Z.score=X,Z.wanted=A):h(Z,A)}w(Z,$)}}function M(z,q,C){u=z,s=q;for(let Y=0;Y<d.length;Y++){const{mesh:E,forward:S,position:I,box:B}=d[Y];E.visible=Nn.subVectors(z.position,I).dot(S)>=-.001&&!(C!=null&&C.hides(B))}}function P(z,q){if(x.length=0,!z)return;const C=f.domElement.height*q.projectionMatrix.elements[5]*.5,Y=Math.sin(z.exit),E=Math.cos(z.exit),S=new Map;for(const{entry:I,span:B,forward:O,position:_}of d){Nn.set(z.x-_.x,1.65-_.y,z.z-_.z);const j=Nn.length();if(j>68||Nn.dot(O)<-2.7||j>12&&Y*Nn.x+E*Nn.z<j*.4-3.25)continue;const R=B*C/Math.max(1,j-1);if(R<(j<14?10:j<42?24:30))continue;const $=S.get(I);$?($.px=Math.max(R,$.px),$.dist=Math.min(j,$.dist)):S.set(I,{e:I,px:R,dist:j})}for(const I of S.values()){const{e:B,px:O,dist:_}=I;B.berth=z,B.priority=O+(_<14?180:0);const j=O<102?192:O<204?384:O<425?768:2048;I.width=Math.min(y(B,O),j),b(B,I.width,O)&&x.push(I)}x.sort((I,B)=>I.e.priority-B.e.priority)}function L(z,q,C,Y,E){var B;if(i=z,p=q,o=C,u=null,f=n.capture?null:Y,!f)return;const S=(B=n.body)==null?void 0:B.bike,I=S!=null&&S.sky&&(S.phase==="down"||S.phase==="dismount")?S.to:null;v!==I&&(v=I,P(I,E)),I&&S.phase==="dismount"&&(x.length=0)}function H(){var C;if(!g.length&&!x.length)return;g.length>1&&g.sort((Y,E)=>E.score-Y.score);const z=performance.now()+(n.tier===0?1.6:2.5);let q=0;for(let Y=0;Y<4;Y++){let E,S;if(q<g.length)E=g[q++],S=E.wanted;else if(x.length){const I=x.pop();if(E=I.e,S=I.width,!b(E,S,I.px))continue;if(E.baked&&!E.fallback){l(E,S);continue}}else break;if(h(E,S),w(E,0),(C=f.initTexture)==null||C.call(f,E.tex),performance.now()>=z)break}g.length=0}function N(z=!1){if(z){g.length=x.length=0,v=f=null;for(const S of t.values())c(S),S.queued=-1;return}f&&H();const q=[14,32,60][n.tier]*1048576;if(m<=q)return;const C=i-Ks(n.tier),Y=S=>v&&S.berth===v?S.priority:0,E=[...t.values()].filter(S=>S.tex&&S.last<=C).sort((S,I)=>Y(S)-Y(I)||S.last-I.last);for(const S of E)if(c(S),m<=q)break}return{bind:k,begin:L,face:M,trim:N}}function O2(e,n,t,d,g,x){const p=[[-1.145,[[-29.33,2.92,3],[-31.08,-.83,3],[-30.74,-.38,2],[-28.17,.46,1],[-30.47,-5.28,5],[-31.24,-8.37,4],[-31.67,-12.77,3],[-29.16,1.93,0],[-28.94,5.42,1]]],[-.53,[[155.32,221.1,1],[155.98,220.41,2],[159.52,216.92,5],[159.64,224.73,4],[158.97,225.15,3],[159.24,227.41,2],[159.12,232.54,3],[156.11,218.6,0],[157.53,221.68,0]]]],i=new e.ShaderMaterial({uniforms:{clock:d,sun:g,sunlight:x},side:e.DoubleSide,vertexShader:`attribute vec4 tint;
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
   }`});let o=31828;const m=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,{sin:f,cos:v,PI:u}=Math,s=[];for(const[y,b]of p){let w=function(P,L,H,N,z,q,C){const Y=new e.Color(q),E=N*(C?.209:.357),S=f(H),I=v(H),B=c.length/3;for(let O=0;O<6;O++){const _=O/5,j=Math.pow(_,.77),R=E*(.019+f(u*j)**.67),$=C?.009*f(_*u):Math.sin(j*u*.55)*N*z;for(let G=-1;G<=1;G++){const X=y+.004+$+Math.abs(G)*.147*R-.081*N*_*_,Z=N*(_-.063*G*G);c.push(P+S*Z+R*G*I,X,L+I*Z-R*G*S);const A=.24+.76*j;if(a.push(Y.r*A,Y.g*A,Y.b*A,h),r.push(G,j),G>-1&&O){const V=B+3*O+G+1;l.push(V-4,V-1,V,V-4,V,V-3)}}}};const c=[],a=[],r=[],l=[];let h=0;for(const[P,L,H]of b){h=m()*18;for(let N=0;N<H;N++){const z=N*2.4,q=.174*Math.sqrt(N),C=P+f(z)*q,Y=L+v(z)*q;for(let E=0;E<7;E++){const S=.079+m()*.086;w(C,Y,2.4*E+h+.24*m(),S,.21+.63*m(),[7574579,5733172,5794597,3296295,9547089][Math.floor(5*m())],!1)}}for(let N=0;N<8;N++)w(P+(m()-.5)*1.69,L+(m()-.5)*1.74,m()*u*2,.061+.093*m(),0,N%3?9987121:13928759,!0)}const k=new e.BufferGeometry;k.setAttribute("position",new e.Float32BufferAttribute(c,3)),k.setAttribute("tint",new e.Float32BufferAttribute(a,4)),k.setAttribute("uv",new e.Float32BufferAttribute(r,2)),k.setIndex(l),k.computeVertexNormals(),k.computeBoundingSphere(),k.boundingSphere.radius+=.24;const M=new e.Mesh(k,i);M.name="Lục bình",n.add(M),s.push(M)}return y=>{for(const b of s){const c=b.geometry.boundingSphere;b.visible=y.position.distanceToSquared(c.center)<(c.radius+35)**2}}}const u1=`
float rainClock(vec2 cell,float t,out float rate){
 float seed=hash21(cell);
 rate=1.26+.91*seed;
 return 13.*seed+t*rate;
}
vec2 rainSite(vec2 cell,float hit){
 vec2 seed=vec2(hash21(cell+hit),hash21(cell-5.7-hit));
 return .5+(seed-.5)*.49;
}
`,H2=`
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
`;function G2(e){const n=[];function t(d,g,x,p,i,o){const m=d%2?2.7:2.3;for(let f=Math.floor(p*m);f<Math.ceil(i*m);f++)for(let v=Math.floor(g*m);v<Math.ceil(x*m);v++){const u=(v+.5)/m,s=(f+.5)/m;u<g||u>=x||s<p||s>=i||o!=null&&o(u,s)||n.push(v,f,d)}}return e?(t(0,-34.1,-25.8,-7.2,19.45,(d,g)=>d>-28.21&&g>4.95&&g<14.28),t(1,-28.21,-25.8,4.95,14.28),t(1,-25.8,-21.16,4.9,14.28)):(t(2,154.5,160.46,212.74,235.32),t(3,139.32,154.5,213.85,231.25)),new Int16Array(n)}function _2(e,n,t,d){const g=t(n,"in vec3 glint;in float strength,trail;out vec4 col;void main(){col=vec4(glint,strength*4.*trail*(1.-trail));}",d+u1+c1+H2,{depthTest:!0,transparent:!0,blending:Po});function x(o){const m=new J0,f=G2(o);m.setAttribute("position",new rt([0,1,0,1,1,0,0,2,0,1,2,0,0,0,0,1,0,0],3)),m.setAttribute("impact",new un(f,3)),m.instanceCount=f.length/3,m.boundingSphere=new r0(o?new fe(-28,6,6):new fe(150,6,224),20);const v=new fa(m,g);return v.name=o?"Cát Lái · rain":"Biên Hòa · rain",v.renderOrder=3,e.add(v),v}const p=x(!0),i=x(!1);return()=>{const{x:o,z:m}=n.eye.value,f=n.rain.value>.002;p.visible=f&&o<-5&&o>-50&&m>-25&&m<38,i.visible=f&&o>121&&o<179&&m>194&&m<254}}const W2=new c0(new fe(-55.064,-1.151,-80),new fe(-25,-1.144,80)),X2=new c0(new fe(154.5,-.531,203.5),new fe(164.5,-.529,240.5));function $2(e,n){const{x:t,y:d,z:g}=e.position;return d>10||d<=-.52?null:t<-17.2&&t>-40&&g>-19&&g<15.2&&n.intersectsBox(W2)?-1.145:t>135&&t<155&&g>211&&g<233&&n.intersectsBox(X2)?-.53:null}const Y2=new c0(new fe(-28.23,-.012,4.64),new fe(-25.4,.016,14.41)),Z2=new c0(new fe(-25.6,-.012,-19),new fe(-13,.016,21)),K2=new c0(new fe(135,-.012,207),new fe(154.52,.016,238));function Q2(e,n){return n===null?!1:n<-1?e.intersectsBox(Y2)||e.intersectsBox(Z2):e.intersectsBox(K2)}function J2(e,n,t){return Math.min([.19,.235,.28][t],Math.sqrt([48e3,96e3,147456][t]/(e*n)))}function ec(e,n,t,d){const g=new J0;g.setAttribute("position",new rt([0,0,0,1,0,0],3));const x=t(n,`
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
  }`,{depthTest:!0,transparent:!0,blending:Po}),p=new fa(g,x);return p.name="Skyway · rain",p.frustumCulled=!1,p.renderOrder=3,e.add(p),()=>(p.visible=n.rain.value>.002&&n.eye.value.y>15,p.visible&&(g.instanceCount=n.quality.value>1.5?8192:n.quality.value>.5?5376:3072),p.visible)}function tc(e,n,t,d,g){const x=new Nt;x.name="Street rain and bathroom plumbing",e.add(x);function p(y,b){const c=[];for(let l=0;l<y;l++){let h,w,k=d();if(b){let M=d()*6.2832,P=Math.sqrt(d())*.119;h=P*Math.cos(M),w=P*Math.sin(M)}else l%3===0?(h=3+d()*27,w=-24.07-d()*16):(h=15.45+d()*3.52,w=-14.89+d()*29.73);c.push(h,k,w,h,k,w)}if(!b)for(const l of Tr)for(let h=0;h<184;h++){const w=h<108?0:1,k=-(h+.5)/184;c.push(w,k,l,w,k,l)}const a=new Lt;a.setAttribute("position",new rt(c,3));const r=new fa(a,t(n,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",g+u1+`uniform float rain,shower;
   uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float seed=fract(43.329*position.x+15.274*position.z);
    vec3 p;glint=vec3(.61,.8,1.);
    ${b?`// Downward nozzle velocity, ballistic flight to the shower floor.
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
      const float H=${Ya}-.035;
      const float V=.88;
      float fall=2.*H/(V+sqrt(V*V+19.62*H));
      if(position.x<.5){
       float age=max(0.,fract(id*.618+time/fall)*fall-.013*tip);
       float u=age/fall;
       p=vec3(mix(${Ir},${Za},u),${Ya}-age*(V+4.905*age),position.z);
       p.xz+=radial*q*(.036+.055*u*u)*(.5+.5*flow);
       strength=(.23+.33*q)*flow;
      }else{
       float vy=.35+1.48*q,period=2.*vy/9.81;
       float age=max(0.,fract(id*.382+time/period)*period-.007*tip);
       vec2 hit=vec2(${Za},position.z)+radial*(.033+age*(.26+.64*fract(7.83*id)));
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
   }`,{depthTest:!0,transparent:!0,blending:Po}));return r.frustumCulled=!1,r.renderOrder=3,x.add(r),r}const i=p(7100,!1),o=p(1220,!0),m=new Lt,f=[];for(let y=0;y<72;y++)f.push(d(),d(),d());m.setAttribute("position",new rt(f,3));const v=new Vs(m,t(n,`in float alpha;in vec3 tint;out vec4 col;void main(){
   vec2 p=gl_PointCoord-.5;
   float r=dot(p,p);
   col=vec4(tint,alpha*(1.-smoothstep(.0,.245,r)));
  }`,`uniform float time,night,rain;out float alpha;out vec3 tint;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   float pulse=.5+.5*sin(5.2*h-3.2*time);
   vec3 pos=vec3(${Jo.join(",")})+vec3(.149*cos(a)*position.x+h*h*(.16+.155*rain),
     .033+h*(.86+.14*pulse),.14*sin(a)*position.x+.065*sin(time*2.+a+h*3.2)+h*.109*cos(time*2.3+h));
   tint=mix(vec3(.88,.82,.71),vec3(1.,.54,.32),night);
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.066*(.69+.7*pulse)*(1.-h)*smoothstep(0.,.1,h)*smoothstep(.15,.77,gl_Position.w);
   alpha*=1.-smoothstep(4.,9.,gl_Position.w);
  }`,{depthTest:!0,transparent:!0,blending:Po}));v.frustumCulled=!1,v.renderOrder=3,x.add(v);const u=_2(x,n,t,g),s=ec(x,n,t,g);return{group:x,update(){u();const y=s();i.visible=n.rain.value>.002&&!y,o.visible=n.shower.value>.01}}}function nc(e=[]){const n=new Oe,t=new fe,d=new fe,g=new fe,x=new fe,p={metres:6,halfSpan:0,strength:0,subject:null};let i=null,o,m=6,f=0,v=null,u=0,s=0,y=0,b=0;function c(a,r,l,h){const{mesh:w,rig:k}=a;if(!w.visible||a.low)return;const M=w.position;if((M.x-r.position.x)**2+(M.z-r.position.z)**2>12.25)return;w.updateWorldMatrix(!0,!1),n.multiplyMatrices(w.matrixWorld,k[2]).premultiply(r.matrixWorldInverse),d.set(-.031,.103,-.0899).applyMatrix4(n),g.set(.031,.103,-.0899).applyMatrix4(n),t.addVectors(d,g).multiplyScalar(.5);const L=-t.z;if(L<.26||L>(l?3.45:1.9))return;const H=n.elements;if(t.x*H[8]+t.y*H[9]+t.z*H[10]<.06*L)return;const N=r.projectionMatrix.elements,z=t.x*N[0]/L,q=t.y*N[5]/L,C=Math.hypot(z,q);if(l?Math.abs(z)>.84||Math.abs(q)>.82:C>h)return;const Y=C+.07*L-(a===v?.11:0)-(l?2:0);if(Y>=o)return;x.copy(d).lerp(g,.5).applyMatrix4(r.matrixWorld);const E=r.position;for(const S of e){const I=S.acrossX?"z":"x",B=S.acrossX?"x":"z",O=(S.plane-E[I])/(x[I]-E[I]);if(!(O>0&&O<1))continue;const _=E[B]+O*(x[B]-E[B]),j=E.y+O*(x.y-E.y);if(_>S.lo&&_<S.hi&&j>S.bottom&&j<S.top)return}o=Y,i=a,m=L,f=.5*Math.abs(d.z-g.z)+.013}return function(r,l,h,w,k,M,P){var H;if(i=null,o=1/0,P){const N=(w==null?void 0:w.talking)??-1,z=((w==null?void 0:w.speed)??0)<.3;if(N>0&&l[N]&&c(l[N],r,!0,.4),z&&!i){for(let q=1;q<l.length;q++){const C=l[q];c(C,r,!1,v===C?.39:.3)}for(const q of h)q.actor&&c(q.actor,r,!!q.talking,v===q.actor?.39:.3)}}if((M||p.strength<.12)&&(b=0),i){if(v!==i&&!M&&p.strength>=.12){const N=Math.abs(1/p.metres-1/m);u=1/p.metres,s=p.halfSpan,b=N<.025?0:.14+.12*Math.min(1,N/.72),y=0}if(b&&(y+=k)<b){const N=y/b,z=N*N*N*(10+N*(6*N-15));p.metres=1/(u+(1/m-u)*z),p.halfSpan=s+(f-s)*z}else b=0,p.metres=m,p.halfSpan=f}const L=i?1:0;return!P||M?p.strength=L:p.strength+=(L-p.strength)*-Math.expm1(-k*(i?7:17)),p.strength<.002&&!i&&(p.strength=0),(i||p.strength===0)&&(v=i),p.subject=((H=i==null?void 0:i.mesh)==null?void 0:H.name)??null,p}}function oc(e,n,t,d=.024){const g=.5*d*e;return g*g*n/(2*d*t*Math.max(.05,n-g))}const ss=`// Distances in metres. Blur radius is positive behind both eyes, negative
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
`,ac={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1],enamel:[12,"19504f",.22],opal:[10,"a77541",.1,2],pilot:[10,"238575",0,2]};function sc(){const e=new w1;e.moveTo(0,66).lineTo(19,80).lineTo(32,80).lineTo(32,13).lineTo(47,13).lineTo(47,0).lineTo(0,0).lineTo(0,13).lineTo(16,13).lineTo(16,60).lineTo(0,50).closePath();const n=new w1;n.moveTo(56,55).bezierCurveTo(57,91,112,89,112,57).bezierCurveTo(112,39,92,31,76,14).lineTo(112,14).lineTo(112,0).lineTo(56,0).lineTo(56,13).bezierCurveTo(77,36,96,44,96,57).bezierCurveTo(96,71,73,72,71,55).closePath();const t=new w1;t.moveTo(125,0).lineTo(125,80).lineTo(153,80).bezierCurveTo(184,80,190,53,171,42).bezierCurveTo(194,33,185,0,155,0).closePath();for(const d of[14,48]){const g=new Oi;g.moveTo(141,d).lineTo(155,d).bezierCurveTo(170,d,170,d+18,155,d+18).lineTo(141,d+18).closePath(),t.holes.push(g)}return[e,n,t]}function ic(e,n){const t=[],d=[];let g=0,x=0,p=0;const{w:i,h:o,finish:m,kind:f}=e,v=i/2,u=f==="roller",s=f==="frosted",y=f==="panel",b=f==="bamboo",c=e.axis==="x"?-Math.PI/2:0;function a(z,q,C,Y,E){z.translate(C,Y,E).rotateY(c).translate(e.x,e.y,e.z);const S=.92+.13*(.5+.5*Math.sin(1.82*g));t.push({g:z,o:{},mat:ac[q],gain:S}),g+=z.attributes.position.count}function r(z,q,C,Y,E,S,I,B=0){const O=new bt(E,S,I);B&&O.rotateX(B),a(O,z,q,C,Y)}function l(z,q,C,Y,E,S,I="n",B=8){const O=new tt(E,E,S,B);I==="n"&&O.rotateX(Math.PI/2),I==="u"&&O.rotateZ(Math.PI/2),a(O,z,q,C,Y)}function h(z){p=z,x=g}function w(){d.push({leaf:p,first:3*x,last:3*g})}r(u?"dark":"metal",0,o-.036,0,i+.065,.078,u?.198:.118);for(const z of[-1,1]){const q=z*(v+.008);r("dark",q,o*.5,0,.031,o,.081),r(s?"silver":b?"wood":m,q,o*.5,0,.023,o,.097),r("dark",0,o-.08,z*.037,i,.015,.022),u&&r("metal",q,o-.126,0,.062,.21,.163)}if(u){h(0);const z=Math.ceil((o-.101)/.097),q=(o-.101)/z;for(let C=0;C<z;C++){const Y=.095+q*(C+.5);r(C===4||C===5?"cream":C===6?"rust":m,0,Y,0,i-.018,q+.001,.034,.082),r(C%9===7?"rust":"metal",0,Y-q*.406,0,i-.025,.014,.052);for(const S of[-1,1])if(C%4===1&&l("dark",S*(v-.043),Y,0,.008,.048,"n",6),C>z-6&&C<z-2)for(let I=1;I<14;I++)r("dark",S*v*(I-.083)/14,Y,0,v/18,.021,.041)}r("metal",0,.071,0,i-.012,.087,.084),r("rubber",0,.019,0,i-.022,.031,.042),l("brass",0,.073,0,.034,.108,"n",12);for(const C of[-1,1]){for(const Y of[-.36,.36]){for(const E of[-1,1])l("rust",Y+.09*E,.079,.059*C,.013,.048);l("silver",Y,.079,.083*C,.014,.202,"u")}r("rubber",0,.073,C*.055,.022,.004,.007)}w()}else for(const z of b?[1]:[-1,1]){h(z);const q=b?i-.019:v-.013,C=b?0:z*(v*.5+.002),Y=s?z*.038:0,E=s?"silver":b?"wood":f==="gate"?"dark":m;if(f==="gate"){for(let I=1;I<=13;I++){const B=C+q*(I/14-.5);r(I%4?"metal":"rust",B,o*.5,0,.024,o-.131,.025),r("ochre",B,o-.237,0,.032,.163,.036)}for(const I of[.22,.9,1.12,o-.33])r(m,C,I,0,q,.06,.051);r("metal",C,1,0,q,.165,.029);for(let I=0;I<10;I++)r(I%2?"dark":"ochre",C+q*((I+.5)/10-.5),1,0,q*.097,.154,.036)}else if(s){r("frosted",C,o*.5,Y,q-.05,o-.099,.017);for(let I=1;I<=12;I++)r("frosted",C+q*(I/13-.5),o*.5,Y,.009,o-.103,.024);for(let I=0;I<3;I++)r("cream",C,1.31+.043*I,Y,q-.028,.018,.027)}else if(b){r("wood",C,o/2,0,q-.022,o-.045,.019);const I=q/19;for(let B=0;B<19;B++){const O=C+I*(B-9);r("wood",O,.567,0,I-.003,1.03,.031),r("wood",O,1.681,0,.023,o-1.18,.034),B%2===1&&r("mint",O,1.54,0,.032,.195,.037)}for(const B of[.157,.902,1.094,1.492,1.586,2.08])r("wood",C,B,0,q,.047,.044);for(let B=0;B<15;B++)r("wood",C,1.198+B*.069,0,q-.045,.046,.03,.397);if(e.id==="flat"){for(const R of[-1,1])r("dark",R*.129,1.628,.029,.032,.114,.014),r("brass",R*.737,1.657,.026,.01,1.111,.012),r("brass",R*.737,.568,.019,.01,.943,.01);r("brass",0,1.628,.04,.331,.164,.01),r("enamel",0,1.628,.046,.321,.154,.004);for(const R of[-1,1])r("brass",0,1.628+R*.064,.049,.289,.0028,.002),r("brass",R*.145,1.628,.049,.0028,.13,.002),l("brass",R*.127,1.628,.05,.006,.005,"n",12),r("dark",R*.127,1.628,.0529,.007,.0014,.001);const B=sc(),O=new Ui(B,{depth:3,bevelThickness:.9,bevelSize:1.2,bevelSegments:1,curveSegments:5});a(O.scale(.001,.001,.001),"brass",-.092,1.588,.048);const _=new Ei(B,5);a(_.scale(.001,.001,.001),"opal",-.092,1.588,.052);const j=v-.165;r("brass",j,1.31,.034,.131,.199,.025),r("dark",j,1.31,.05,.121,.189,.009),r("pilot",j,1.365,.055,.069,.006,.002);for(const R of[.018,.026,.034])a(new jn(R,.0016,4,16,Math.PI*1.36).rotateZ(-.56),"silver",j,1.295,.056);l("pilot",j,1.295,.056,.006,.002,"n",12)}}else{r(y?"wood":m,C,o/2,0,q-.025,o-.056,.039);for(const I of[-1,1]){const B=I*.026,O=y?"wood":"metal";r(m,C,.588,B,q-.106,.914,.021),r(m,C,(o+1.059)/2,B,q-.106,o-1.25,.02);for(const _ of[.135,1.041,o-.112])r(O,C,_,I*.038,q-.069,.032,.018);y||r("cream",C,1.197,I*.038,q-.056,.067,.012),r("dark",C,o-.526,I*.04,q*.71,.548,.014);for(let _=0;_<8;_++)r(_===6&&!y?"rust":m,C,o-.743+_*.064,I*.056,q*.697,.045,.021,.423*I);for(let _=0;_<3;_++)r("metal",C+(_-1)*q*.24,.616,I*.036,.015,.707,.013);for(const _ of[-1,1])for(const j of[.18,.993,o-.155])l("brass",C+_*(q*.5-.091),j,I*.038,.008,.011,"n",6)}}for(const I of[-1,1])r(E,C+I*(q/2-.021),o/2,Y,.042,o-.025,s?.03:.075),r(E,C,I<0?.061:o-.049,Y,q,.076,s?.036:.076);const S=s?C-q*.5+.061:da(e,z,0);if(!s||z===-1)for(const I of[-1,1]){const B=s?"silver":"brass";r("dark",S,1.036,Y+I*.04,.059,.372,.016);for(const O of[.9,1.175])l(B,S,O,Y+I*.065,.016,.052);l(B,S,I0.height,Y+I*I0.depth,I0.radius,I0.length,"v",10),s||l("brass",S,.805,I*.044,.022,.019,"n",12)}w()}const[[,k]]=Wn({parts:t}),M=k.attributes.position,P=M.array.slice();M.setUsage(It),k.boundingSphere=new r0(new fe(e.x,e.y+o/2,e.z),Math.hypot(i*(b?1.53:1.04),o*.55));const L=new Ve(k,n);L.name="Door • "+e.name;let H=-1;function N(z){if(z===H)return!1;H=z;const q=u?1:e.axis==="x"?2:0;for(const{leaf:C,first:Y,last:E}of d){const S=W1(e,C,z);for(let I=Y+q;I<E;I+=3)M.array[I]=u?Math.min(P[I]+S,e.y+o-.024):P[I]+S}return M.clearUpdateRanges(),M.addUpdateRange(d[0].first,M.array.length-d[0].first),M.needsUpdate=!0,z===0||z===1}return N(1),{mesh:L,move:N}}function rc(e,n){const t=z0.map(g=>ic(g,n)),d=new Nt;d.name="Shutters and gates";for(const{mesh:g}of t)d.add(g);return e.add(d),function(x){var i;let p=!1;for(let o=0;o<t.length;o++)t[o].move(((i=x==null?void 0:x.list[o])==null?void 0:i.f)??1)&&(p=!0);return p}}function cc(e,n){const t=new J0().copy(new s0(.315,.315));let d=[];for(let p of[-1,1])for(let i=0;i<5;i++)d.push(21.43+i*1.11,2.524,-10+p*2.693);t.setAttribute("centre",new un(new Float32Array(d),3)),t.instanceCount=10;const g=new Ve(t,new At({uniforms:n,side:An,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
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
  gl_FragColor=vec4(x,1.);}`}));g.frustumCulled=!1,e.add(g);const x=new b1(new tt(.092,.092,2.39,20),new At({uniforms:n,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let p=0;p<2;p++)x.setMatrixAt(p,new Oe().makeTranslation(26.84,1.705,-10+(p?-.677:.677)));e.add(x)}const lc={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function fc(e,n){const t=[],d=[],g=Math.PI;let x=0;function p(h,w){w.translate(Ka,0,0),t.push({g:w,o:{},mat:lc[h],gain:.932+.061*Math.cos(x)}),x+=w.attributes.position.count}function i(h,w,k,M,P,L,H,N=0,z=0,q=0){const C=new bt(P,L,H);(N||z||q)&&C.applyMatrix4(new Oe().makeRotationFromEuler(new Gt(N,z,q))),p(h,C.translate(w,k,M))}function o(h,w,k,M,P=7){const L=new fe(...k).sub(new fe(...w)),H=new tt(M,M,L.length(),P);H.applyQuaternion(new _t().setFromUnitVectors(new fe(0,1,0),L.normalize())),p(h,H.translate(...w.map((N,z)=>(N+k[z])*.5)))}function m(h,w,k,M,P,L,H=!1){const N=new jn(P,L,4,16);H&&N.rotateY(g/2),p(h,N.translate(w,k,M))}i("black",0,1.043,0,2.042,.276,8.379),i("blue",0,1.189,0,2.264,.143,8.611),i("cream",0,1.255,0,2.299,.053,8.61),i("black",0,.712,0,1.652,.592,2.419),i("oxblood",0,2.172,-1.597,1.686,1.831,5.105),i("cream",0,2.056,-1.615,1.714,.202,5.115),i("metal",0,3.106,-1.611,1.771,.109,5.236),i("black",0,3.181,-.311,.55,.116,.511),o("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),o("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const h of[-3.282,-1.956]){o("black",[0,3.132,h],[0,3.199,h],.571,16);for(let w=-6;w<=6;w++)i("metal",w*.079,3.205,h,.029,.042,2*Math.sqrt(.296-(w*.079)**2))}i("red",0,2.421,2.143,2.107,2.309,2.361),i("metal",0,3.604,2.166,2.236,.116,2.688),i("cream",0,2.05,2.141,2.144,.217,2.395),i("red",0,1.854,3.735,2.005,1.151,.923),i("cream",0,2.384,3.756,2.026,.093,.936),i("red",0,3.629,3.401,2.281,.061,.404,-.116),i("black",0,2.995,3.355,1.914,.881,.08);for(const h of[-1,1]){i("glass",h*.473,2.997,3.401,.864,.789,.025),i("black",h*1.075,2.994,2.437,.067,.908,1.363),i("glass",h*1.118,2.995,2.437,.033,.804,1.261),i("silver",h*1.136,2.987,2.477,.026,.828,.047),i("metal",h*1.084,2.417,1.384,.094,1.989,.638),i("blue",h*1.147,2.418,1.384,.037,1.947,.574),i("glass",h*1.172,2.965,1.384,.023,.819,.453),o("silver",[h*1.178,2.163,1.538],[h*1.178,2.163,1.296],.019),o("black",[h*.799,2.574,3.432],[h*.32,3.124,3.432],.016),o("metal",[h*.194,2.971,3.434],[h*.548,3.349,3.434],.017),o("cream",[h*.805,3.636,2.69],[h*.805,3.712,2.69],.061),o("brass",[h*.805,3.736,2.526],[h*.805,3.736,2.996],.052),o("black",[h*.805,3.736,2.996],[h*.805,3.736,3.081],.093),i("cream",h*.471,1.859,4.209,1.043,.172,.029,0,0,h*.376),i("cream",1.013*h,2.045,3.755,.035,.212,.913);const w=.692*h;o("black",[w,2.146,4.18],[w,2.146,4.288],.138,12),m("silver",w,2.146,4.296,.132,.021),o("lamp",[w,2.146,4.284],[w,2.146,4.303],.113,12),o("black",[w,1.658,4.212],[w,1.658,4.271],.068,10),o("marker",[w,1.658,4.261],[w,1.658,4.274],.049,10),o("marker",[w,2.774,-4.219],[w,2.774,-4.134],.084,10);for(let M=0;M<5;M++){const P=.457-M*.998;i("metal",h*.864,2.588,P,.046,.764,.904),i("black",h*.897,2.588,P,.022,.671,.824),i("red",h*.866,1.632,P,.056,.537,.906);for(let L=0;L<7;L++)i(L===1?"rust":"blue",h*.921,2.319+.091*L,P,.064,.035,.785,0,0,.28*h);i("silver",h*.899,1.823,P,.023,.031,.21)}for(let M=0;M<7;M++){const P=.823-.802*M;o("metal",[1.095*h,1.263,P],[1.095*h,2.105,P],.019),o("rust",[1.095*h,1.27,P],[1.095*h,1.407,P],.047)}o("yellow",[h*1.095,2.105,-4.067],[h*1.095,2.105,.839],.026);for(let M=0;M<4;M++)i("silver",h*1.134,.518+M*.201,1.396,.127,.047,.534);o("yellow",[h*1.185,1.154,1.829],[h*1.185,2.396,1.829],.022),o("rust",[h*.89,.671,-1.051],[h*.89,.671,1.05],.155,10),i("red",0,.856,h*4.206,2.164,.589,.174),i("black",0,.529,h*4.259,1.917,.182,.099),i("black",0,.785,h*4.484,.324,.35,.453),i("rust",0,.782,h*4.669,.42,.29,.129);for(let M=-4;M<=4;M++)i(M%2?"yellow":"black",M*.226,.661,h*4.311,.222,.19,.037,0,0,-.482);for(const M of[-1,1])o("black",[M*.698,.965,h*4.27],[M*.698,.965,h*4.511],.088),o("metal",[M*.698,.965,h*4.506],[M*.698,.965,h*4.57],.15,10),o("rubber",[M*.392,.939,h*4.26],[M*.346,.536,h*4.497],.027),o("brass",[M*.346,.526,h*4.497],[M*.386,.484,h*4.468],.038);const k=h*2.537;i("metal",0,.8,k,1.673,.248,2.286);for(const M of[-1,1]){i("metal",M*.94,.621,k,.145,.232,1.751);for(let P=0;P<4;P++)i("rust",M*.951,.711+P*.063,k,.174,.037,.726-P*.097);i("metal",M*.929,.848,k,.212,.097,.434)}}i("black",0,2.108,4.242,.778,.323,.061);for(const h of[-1,1]){const w=h*.139;for(const k of[1.99,2.225])i("cream",w,k,4.282,.18,.033,.026);i("cream",w+.085,2.107,4.283,.032,.238,.024),h<0?i("cream",w-.085,2.107,4.283,.032,.238,.024):i("cream",w,2.107,4.283,.181,.028,.022)}const f=.397,v=.219+f;for(const h of[-3.319,-1.755,1.755,3.319]){const w=x*3;o("black",[-.718,v,h],[.718,v,h],.087,8);for(const k of[-1,1]){o("black",[.465*k,v,h],[.654*k,v,h],f,16),m("silver",k*.604,v,h,.368,.032,!0),o("rust",[.652*k,v,h],[.745*k,v,h],.148,9);for(let M=0;M<8;M++){const P=M*g/4;o("metal",[k*.691,v+.134*Math.sin(P),h+.134*Math.cos(P)],[k*.691,v+.344*Math.sin(P),h+.344*Math.cos(P)],.033,5)}i("yellow",.716*k,v+.276,h,.022,.094,.062)}d.push({first:w,last:x*3,z:h})}const[[,u]]=Wn({parts:t}),s=u.attributes.position,y=u.attributes.normal,b=s.array.slice(),c=y.array.slice();s.setUsage(It),y.setUsage(It),u.boundingSphere=new r0(new fe(Ka,1.92,0),5.38);const a=new Ve(u,n);a.name="Hẻm Tàu • 03",e.add(a);let r=NaN;function l(h,w){const{z:k}=Lr(h);if(r===k)return;const M=(k+33.81)/f,P=Math.cos(M),L=Math.sin(M);for(let H=2;H<d[0].first;H+=3)s.array[H]=b[H]+k;for(const H of d)for(let N=H.first+1;N<H.last;N+=3){const z=b[N]-v,q=b[N+1]-H.z;s.array[N]=v+P*z-L*q,s.array[N+1]=k+H.z+P*q+L*z,y.array[N]=P*c[N]-L*c[N+1],y.array[N+1]=P*c[N+1]+L*c[N]}y.clearUpdateRanges(),y.addUpdateRange(d[0].first,y.array.length-d[0].first),s.needsUpdate=y.needsUpdate=!0,u.boundingSphere.center.z=k,r=k}return l(0),l}function pc(e,n){const t=new Nt;t.name="M1 • suburban express",e.add(t),t.position.z=Hs;let d;function g(){const x=[];function p(f,v,u,s,y){x.push({g:v.translate(u,s,y),mat:Hn[f],gain:.98,o:{}})}const i=(f,v,u,s,y,b,c)=>p(f,new bt(y,b,c),v,u,s),o=(f,v,u,s,y,b=.025)=>p(f,new tt(b,b,y,8),v,u,s),m=f=>{const[[,v]]=Wn({parts:x}),u=v.attributes.params;for(let y=0;y<u.count;y++)u.setX(y,-3);const s=new Ve(v,n);return s.name=f,t.add(s),x.length=0,s};i("rubber",0,-.084,0,15.55,.15,2.95),i("cream",0,2.713,0,15.56,.139,2.96),i("bluePaint",0,2.917,0,14.72,.31,2.55);for(const f of[-1,1]){i("midnight",f*7.705,1.33,0,.125,2.69,2.91),i("black",f*7.705,-.294,0,.107,.473,2.84),i("ivory",f*7.79,1.26,0,.049,2.46,2.42),i("midnight",f*7.83,1.6,0,.04,1.19,2.25),i("led",f*7.866,.52,.825,.015,.158,.364),i("alarm",f*7.866,.52,-.825,.015,.123,.264),i("led",0,2.605,f*.897,14.83,.046,.132),i("metal",0,2.413,f*.728,14.77,.051,.048);for(let v=-9;v<=9;v++){const u=v*.741;o("black",u,2.307,f*.728,.219,.012),p("mustard",new jn(.089,.015,6,14),u,2.091,f*.728)}for(const v of[-1,1]){const u=v*1.441;i("ivory",f*4.382,.444,u,6.654,.896,.087),i("bluePaint",f*4.382,.598,u-.061*v,6.647,.247,.069),i("yellow",f*4.382,.824,u-.061*v,6.647,.032,.067),i("bluePaint",f*4.382,.598,u+.061*v,6.647,.247,.069),i("ivory",f*4.382,2.375,u,6.654,.624,.087),i("midnight",f*4.377,2.144,u,6.639,.178,.109);for(let s=0;s<4;s++){const y=f*(1.17+s*2.132);i("midnight",y,1.494,u,.233,1.258,.113),i("metal",y,1.487,u,.073,1.256,.126)}i("bluePaint",f*4.33,.49,v*1.092,5.85,.144,.505),i("bluePaint",f*4.33,.72,v*1.322,5.85,.463,.113);for(let s=0;s<9;s++)i("black",f*(1.731+.647*s),.57,v*1.092,.016,.011,.504);for(const s of[1.169,3.445,6.912])o("metal",f*s,1.364,v*.796,2.628);for(const s of[5.14,6.38])p("black",new tt(.372,.372,.138,20).rotateX(Math.PI/2),f*s,-.478,v*.72)}}i("midnight",0,1.31,1.44,2.135,2.631,.091),i("midnight",0,2.45,-1.44,2.19,.413,.094),i("led",0,2.414,-1.38,1.18,.055,.013),i("led",0,2.414,-1.5,1.18,.055,.013),m("M1 · body"),d=[-1,1].map(f=>{i("metal",0,.361,0,1.044,.722,.062),i("bluePaint",0,.481,0,1.044,.19,.073),i("metal",0,2.14,0,1.044,.222,.062);for(const v of[-1,1])i("metal",v*.478,1.416,0,.087,1.502,.069),i("rubber",v*.438,1.397,0,.031,1.346,.074),i("mustard",v*.505,1.073,0,.03,2.052,.076);return i("rubber",0,2.01,0,.856,.051,.073),i("rubber",0,.734,0,.856,.046,.073),m("M1 · sliding door "+f)})}return(x,p)=>{if(t.visible=!!x||p.z>180,!t.visible)return;d||g(),t.position.x=(x==null?void 0:x.x)??Gs(p).x;const i=.529+.989*((x==null?void 0:x.open)??0);d[0].position.set(-i,0,-1.33),d[1].position.set(i,0,-1.33)}}const uc={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},xo=.646,$1=.636,S0=(...e)=>new fe(...e),Cn=(e,n,t)=>{const d=Math.min(1,Math.max(0,(t-e)/(n-e)));return d*d*(3-2*d)};function dc(){const e=[],n=[];let t=0;function d(v,u,s,y,b){v.translate(s,y,b),e.push({g:v,mat:uc[u],gain:1,o:{}}),t+=v.attributes.position.count*3}function g(v,u,s,y,b,c,a){d(new bt(b,c,a),v,u,s,y)}function x(v,u,s,y,b,c,a=!1,r=12){const l=new tt(b,b,c,r);a&&l.rotateZ(Math.PI/2),d(l,v,u,s,y)}function p(v){const u=t,s=new Oe;return v(),n.push({start:u,end:t,m:s}),s}const i=qi.map((v,u)=>{const s=u%2?"orange":"yellow",y=p(()=>{x("iron",0,-.098,0,.179,.188),g(s,0,-.013,0,.284,.184,.213),x("wire",0,0,0,.14,.324,!0,18);for(const l of[-1,1])x("silver",l*.162,0,0,.103,.038,!0)}),b=[xo,$1].map((l,h)=>p(()=>{g(s,0,l/2,0,.144,l,.118),g("iron",0,l*.518,-.067,.099,l*.639,.022),x("wire",-.084,l*.516,.017,.018,l*.839,!1,7),x("silver",.094,l*.509,0,.022,l*.712,!1,7),x("brass",.094,l*.647,0,.028,l*.215);for(const w of[.135,l-.139])g("wire",0,w,0,.218,.03,.129);x("iron",0,l,0,h?.099:.128,.206,!0,16);for(const w of[-1,1])x(s,w*.113,l,0,h?.073:.109,.033,!0),x("silver",w*.133,l,0,.049,.021,!0),x("wire",w*.149,l,0,.022,.013,!0,6)})),c=p(()=>{x("iron",0,-.088,0,.076,.114),x("silver",0,-.143,0,.069,.066),g("wire",0,-.183,0,.234,.064,.143),g("led",0,-.182,.073,.057,.014,.006),g("led",0,-.182,-.073,.057,.014,.006)}),a=[-1,1].map(l=>p(()=>{g("silver",0,-.238,0,.026,.105,.059),g("brass",-l*.01,-.28,0,.02,.023,.059)})),r=p(()=>{g("wire",0,0,0,.138,.025,.133),g("silver",0,.014,0,.103,.006,.092);for(const l of[-1,1])g("brass",0,0,l*.066,.104,.012,.007)});return{cell:v,base:y,links:b,wrist:c,fingers:a,die:r}}),o=[-1,1].map(v=>p(()=>{g("face",0,1.2,0,.104,2.388,.937);for(const u of[-1,1]){g("enamel",u*.052,.626,0,.028,.952,.81),g("wire",u*.052,1.794,0,.031,.744,.805);for(let s=0;s<8;s++)g("iron",u*.075,1.51+s*.082,0,.032,.047,.769);g("chalk",u*.057,1.27,0,.024,.089,.942),g("wire",u*.081,1.269,0,.027,.021,.941);for(let s=0;s<8;s++)g(s%2?"yellow":"wire",u*.057,.12,(s-3.5)*.111,.03,.087,.111);g("brass",u*.087,.911,-v*.337,.038,.332,.039),g("hot",u*.058,2.229,-v*.301,.015,.018,.236)}g("wire",0,1.2,-v*.472,.114,2.395,.022)})),m=p(()=>{for(let v=0;v<5;v++){const u=v*.127;g(v===0?"led":"silver",.532*Math.cos(u),.532*Math.sin(u),0,.034,.048,.049)}}),[[,f]]=Wn({parts:e});return f.boundingSphere=new r0(S0(38.16,1.43,29.15),9.87),{g:f,bones:n,arms:i,door:o,halo:m}}function hc(e,n){const{base:t,links:d,wrist:g,fingers:x,die:p,cell:[i,o,m]}=e,f=Cn(.035,.081,n)-Cn(.532,.58,n),v=Cn(.143,.449,n)-Cn(.641,.951,n),u=Cn(.082,.207,n)-Cn(.385,.509,n)+Cn(.582,.708,n)-Cn(.891,1,n),s=S0(i,1.495,o-.417*m),y=S0(i+1.028*(v-.5),1.419+.316*u,o+.295*m),b=y.clone().sub(s),c=b.length();b.divideScalar(c);const a=S0(b.z,0,-b.x).normalize(),r=S0().crossVectors(b,a),l=(xo*xo-$1*$1+c*c)/(2*c),h=s.clone().addScaledVector(b,l).addScaledVector(r,Math.sqrt(Math.max(0,xo*xo-l*l)));function w(M,P,L){const H=S0().subVectors(L,P).normalize();M.makeBasis(a,H,S0().crossVectors(a,H)).setPosition(P)}t.makeRotationY(Math.atan2(b.x,b.z)).setPosition(s),w(d[0],s,h),w(d[1],h,y),g.makeTranslation(y.x,y.y,y.z);for(let M=0;M<2;M++)x[M].makeTranslation(y.x+(M*2-1)*(.116-.027*f),y.y,y.z);const k=n>.065&&n<.551;p.makeTranslation(k?y.x:i-.514,k?y.y-.297:1.12,y.z)}function mc(e,n){const{g:t,bones:d,arms:g,door:x,halo:p}=dc(),i=new Ve(t,n);i.name="Assembly • two-link arms, transfer halo and secure sliding gate",e.add(i);const{position:o,normal:m}=t.attributes;o.setUsage(It),m.setUsage(It);const f=o.array,v=m.array,u=f.slice(),s=v.slice();let y=null,b=0,c=0,a=0,r=!0;function l(h,w={}){var N;const k=y===null?0:Math.min(.12,Math.max(0,h-y));y=h;const M=w.authorized?1:0,P=a;a+=Math.max(-k*1.73,Math.min(k*1.73,M-a));const L=Math.min(1,Math.max(0,w.supply??1));c+=k*L*(w.chips?.364:.214),b+=k*L*(w.upload?3.3:.415);const H=(N=w.body)==null?void 0:N.p;if(!(!r&&H&&(H.x<21||H.z<10||H.z>46))&&!(!r&&!L&&a===P)){r=!1;for(let z=0;z<g.length;z++)hc(g[z],(c+z*.284)%1);for(let z=0;z<2;z++)x[z].makeTranslation(45.6,0,29+(z*2-1)*(.475+Cn(0,1,a)*.979));p.makeRotationZ(b).setPosition(40.593,1.5,32.592);for(const{start:z,end:q,m:C}of d){const Y=C.elements;for(let E=z;E<q;E+=3){const S=u[E],I=u[E+1],B=u[E+2],O=s[E],_=s[E+1],j=s[E+2];for(let R=0;R<3;R++)f[E+R]=S*Y[R]+I*Y[R+4]+B*Y[R+8]+Y[R+12],v[E+R]=O*Y[R]+_*Y[R+4]+j*Y[R+8]}}o.needsUpdate=m.needsUpdate=!0}}return l(0),l}const S1=0,A1=1,po=2;function vc(e,n,t){if(n==="outbound"||n==="inbound"){if(!t||t.dir!==-1)return po;if(n==="outbound"){if(t.from!==e||t.done>=t.outSpan)return po}else{if(t.to!==e||t.done<t.outSpan)return po;if(t.remaining>=t.inSpan+17)return t.remaining<t.inSpan+25?A1:po}return t.crossingBusy?A1:S1}return(t==null?void 0:t.from)!==e||t.dir!==n||t.crossingBusy?S1:t.phase==="up"&&t.vertical>.85?A1:t.phase==="merge"?po:S1}function gc(){const e=[];function n(d,g=0){d.setAttribute("tag",new St(new Int8Array(d.attributes.position.count).fill(g),1)),e.push(d)}const t=(d,g,x,p,i,o)=>n(new bt(d,g,x).translate(0,p,i),o);t(.079,.35,.078,.52,0,-3),t(.165,.037,.1,.686,0,-3),t(.317,.766,.155,0,0),t(.296,.738,.015,0,.082,-2),t(.274,.718,.011,0,.092);for(let d=0;d<3;d++){const g=(1-d)*.231;n(new tt(.102,.106,.031,16).rotateX(Math.PI/2).translate(0,g,.108),-1),n(new Hi(.089,16).translate(0,g,.125),d+1),n(new tt(.107,.107,.101,12,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).translate(0,g,.153))}return Io(e)}function bc(e,n){const t=[];for(const o of _s){let b=function(r,l,h,w,k,M=1){const P=new Oe().makeRotationY(k);P.scale(new fe(M,M,M)).setPosition(f+l*s+w*y,u+h,v-l*y+w*s),t.push({st:o,role:r,matrix:P})};const{yaw:m,deckX:f,deckZ:v,y:u}=o,s=Math.cos(m),y=Math.sin(m);for(const r of[-1,1])b(r,.709,1.59,-r*1.422,m+(r<0?Math.PI:0),.68);b("inbound",-1.01,2.13,1.422,m);const c=Qo(o.s-o.before,ir-.07),a=new Oe().makeRotationY(c.yaw).setPosition(c.x,c.y+1.74,c.z);t.push({st:o,role:"outbound",matrix:a})}const d=gc(),g=new un(new Uint8Array(t.length),1);g.setUsage(It),d.setAttribute("aspect",g);const x=new At({uniforms:n,side:An,vertexShader:`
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
 `}),p=new b1(d,x,t.length);p.name="Skyway · merge signals",p.frustumCulled=!1;const i=new Nt;return i.add(p),e.add(i),(o,m)=>{const f=m==null?void 0:m.position;if(p.count=0,!f||f.y>10)for(const{st:v,role:u,matrix:s}of t){if(f&&(v.deckX-f.x)**2+(v.deckZ-f.z)**2>48**2)continue;const y=p.count++;p.setMatrixAt(y,s);const b=vc(v,u,o),c=u==="inbound"?0:u==="outbound"?3:u===1?6:9;g.setX(y,c+b)}p.visible=p.count>0,p.visible&&(p.instanceMatrix.needsUpdate=g.needsUpdate=!0)}}function xc(e,n,t){const d=[],g=[],x=Math.PI*2;function p(h,w,k,M){d.push(...w,...k,...M),g.push(h,h,h)}function i(h,w,k){for(let M=0;M<w.length;M++){const P=(M+1)%w.length;p(h,w[M],k[M],k[P]),p(h,w[M],k[P],w[P])}}function o(h,w){for(let k=1;k<w.length-1;k++)p(h,w[0],w[k],w[k+1])}function m(h,w){const k=L=>w.map(([H,N,z])=>[L*z,N,H]),M=k(-1),P=k(1);i(h,M,P),o(h,M),o(h,P.reverse())}const f=(h,w,k,M,P,L,H=0)=>Array.from({length:h},(N,z)=>{const q=H+z*x/h;return[w+P*Math.cos(q),k,M+L*Math.sin(q)]});for(const h of[-.59,.59]){const w=k=>Array.from({length:8},(M,P)=>[k,.26+.26*Math.cos(P*x/8),h+.26*Math.sin(P*x/8)]);i(0,w(-.055),w(.055));for(const k of[-.055,.055])o(7,[[k,0,h-.26],[k,.52,h-.26],[k,.52,h+.26],[k,0,h+.26]])}m(1,[[-.432,.19,.112],[.198,.19,.143],[.763,.55,.151],[.753,.724,.179],[-.018,.745,.193]]),m(8,[[-.645,.251,.073],[-.291,.215,.119],[-.346,1.01,.208],[-.619,1.03,.135]]);const v=f(6,0,.715,.083,.163,.15),u=f(6,0,1.271,-.031,.212,.176);i(2,v,u),o(2,u);const s=f(5,0,1.272,-.063,.115,.122,-Math.PI/2),y=f(5,0,1.486,-.071,.158,.188,-Math.PI/2);i(3,s,y),o(3,s);for(let h=0;h<5;h++)p(3,y[h],y[(h+1)%5],[0,1.626,-.057]);for(const h of[-1,1]){const w=f(3,h*.176,.575,-.244,.089,.104,-Math.PI/2),k=f(3,h*.167,.27,-.193,.09,.179,-Math.PI/2);i(9,w,k);const M=f(3,h*.219,1.019,-.143,.082,.1,Math.PI/2),P=f(3,h*.19,.992,-.444,.063,.062,Math.PI/2).map(([L,H,N])=>[L,H+N+.444,-.444]);i(2,M,P),o(2,P);for(let L=0;L<3;L++){const H=(L+1)%3;p(9,w[L],w[H],[h*.116,.802,.143]),p(2,M[L],M[H],[h*.176,1.273,-.026])}}m(4,[[.477,.707,.247],[.883,.707,.247],[.883,1.182,.247],[.477,1.182,.247]]);function b(h,w,k,M,P,L){const H=[-M/2,k-P/2,w],N=[M/2,k-P/2,w],z=[M/2,k+P/2,w],q=[-M/2,k+P/2,w];p(h,H,N,z),p(h,z,q,H),p(h,H,q,[-M/2,k,w-L*.106]),p(h,z,N,[M/2,k,w-L*.106])}b(5,-.634,.946,.262,.118,-1),b(6,.765,.613,.252,.098,1);const c=new Lt;c.setAttribute("position",new rt(d,3)),c.setAttribute("piece",new R0(g,1)),c.computeVertexNormals();const a=h=>new un(new Float32Array(t*h),h).setUsage(It);c.setAttribute("trim",a(3));const r=new At({glslVersion:q0,side:An,uniforms:n,vertexShader:`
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
   }`}),l=new b1(c,r,t);return l.name="Skyway · distant",l.count=0,l.frustumCulled=!1,l.instanceColor=a(3),l.instanceMatrix.setUsage(It),e.add(l),l}function yc(e){if(e.userData.monitor)return!1;const{x:n,y:t,z:d}=e.position;return t>=8?!0:!(e.matrixWorld.elements[9]>(t<3.2?0:.08)||d>-15&&d<15&&(n>-8&&n<14.1||n>20.1&&n<28.1||n>32&&n<42)||d>15&&d<23&&n>14&&n<20.1&&(t<3.2||d>17)||d>24&&n>28||d>23&&n>-8&&n<13.15&&(d<29||d>39))}function wc(){const e=cr(0,1),n=Math.ceil(Mo),t=Mo/n;for(const x of[-1,1]){const p=new Float32Array(n+1);for(let m=0;m<n;m++)p[m+1]=p[m]+t/Math.min(x>0?7.38:7.71,lr((m+.5)*t,x));const i=p[n];let o=0;for(const m of e)if(m.dir===x){const f=(o+.5)/fr;o++,m.clock=p,m.phase=i*(.51*m.s/Mo+.49*f)}}let d,g;return(x,p=0)=>{const i=Math.sqrt(1-.31*Math.max(0,Math.min(1,p)));d===void 0||x<d?g=x:g+=(x-d)*i,d=x;for(const o of e){const m=o.clock,f=m[n],v=((o.phase+g*o.dir)%f+f)%f;let u=0,s=n;for(;s-u>1;){const b=u+s>>1;m[b]<=v?u=b:s=b}const y=t/(m[s]-m[u]);o.speed=y*i,o.s=t*u+(v-m[u])*y}return e}}function kc(e,n,t,d){const g={},x={},p={},i=new Gt(0,0,0,"YXZ"),o=new Oe,m=Math.round(Mo/(2*Math.PI*.26))*2*Math.PI/Mo;let f,v;return(u,s,y,b)=>{var a;if(f&&(f.visible=!1,f.count=0),!y||!b||!yc(y))return;const c=(u==null?void 0:u.traffic)??(v??(v=wc()))(s,(a=n.rain)==null?void 0:a.value);for(const r of c){if(r.visible)continue;const{s:l,dir:h,style:w,speed:k}=r,M=.078*Math.sin(w*13.18)+.032*Math.sin(l*.32);if(Qo(l,h*(rr+M),h,g),!p1(b,g.x,g.y+.82,g.z,null))continue;Qo(l+h*.59,0,h,x),Qo(l-h*.59,0,h,p);const P=Math.asin((x.y-p.y)/1.18),L=x.yaw-p.yaw,H=Math.atan2(Math.sin(L),Math.cos(L))/1.18,N=Math.atan(k*k*H/9.81);o.makeRotationFromEuler(i.set(P,g.yaw,N)).setPosition(g.x,g.y,g.z),f??(f=xc(e,n,t.length));const z=f.count++;f.setMatrixAt(z,o),f.setColorAt(z,t[w]);const q=r.kind==="delivery"?2:r.kind==="scooter"?1:0;f.geometry.attributes.trim.setXYZ(z,q*3+w%3,d(r,s),h*l*m)}f!=null&&f.count&&(f.visible=!0,f.instanceMatrix.needsUpdate=f.instanceColor.needsUpdate=f.geometry.attributes.trim.needsUpdate=!0)}}const Ct=Math.PI,Ft=(...e)=>new fe(...e);function Mc(e,n){const t=new At({glslVersion:n.glslVersion,uniforms:n.uniforms,side:n.side,fragmentShader:n.fragmentShader});t.vertexShader=n.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const d=[];function g(j,R){d.push({g:R,mat:Hn[j],o:{},gain:1})}function x(j){const R=new Ve(Wn({parts:d})[0][1],t);return j.add(R),d.length=0,R}const p=(j,R,$,G,X,Z,A,V=0)=>g(j,new bt(X,Z,A).rotateX(V).translate(R,$,G)),i=(j,R,$,G,X,Z,A,V=0)=>g(j,new Rt(1,18,10).scale(X,Z,A).rotateX(V).translate(R,$,G));function o(j,R,$,G,X=10){const Z=Ft(...$).sub(Ft(...R)),A=Ft(...R).lerp(Ft(...$),.5);g(j,new tt(G,G,Z.length(),X).applyQuaternion(new _t().setFromUnitVectors(Ft(0,1,0),Z.normalize())).translate(...A.toArray()))}function m(j,R,$,G,X,Z,A=Ct*2){g(j,new jn(X,Z,9,36,A).rotateY(Ct/2).translate(R,$,G))}const f=new Ve(new s0(1.02,2.16).rotateX(-Ct/2),new At({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function v(j){const R=new Nt,$=new Nt,G=new Nt;R.name=j,$.name="frame",G.name="steer",e.add(R),R.add($),$.add(G),G.position.z=-.59;const X=f.clone();return X.position.y=.012,R.add(X),{root:R,frame:$,steer:G}}function u(j,R){const $=x(j.frame),G=$.clone();j.steer.add(G),$.position.set(0,R,.59),G.position.set(0,R,0),$.name="back",G.name="front",j.back=$,j.front=G}const s=dr(),y=new Gi({color:new it(8,2.15,.022)}),b=new Rt(1,10,6).scale(.04,.026,.022);function c(j,R=!1){for(const $ of[!0,!1]){const G=new Ve(b,y);G.name=$?"turn.front":"turn.rear",G.visible=!1,$?(G.position.set(0,R?.88:.92,R?-.256:.007),j.steer.add(G),j.indicatorFront=G):(G.position.set(0,R?.669:.59,R?.833:.787),j.frame.add(G),j.indicatorRear=G)}return j}function a(j){const R=j?"paint":"red",$=j?"led":"brass",G=v(Xa[j][2]),{frame:X,steer:Z}=G;m("rubber",0,0,0,.206,.054),m("metal",0,0,0,.154,.013);for(let A=0;A<36;A++){const V=A*Ct/18,W=Math.sin(V),Q=Math.cos(V);p("black",0,Q*.258,W*.258,.063,.006,.014,V),A%3===0&&o(j?"black":"metal",[0,0,0],[0,Q*.154,W*.154],j?.012:.006,6)}o("ash",[-.032,0,0],[.032,0,0],.087,18),o("brass",[-.072,0,0],[.072,0,0],.034);for(const A of[-1,1])m($,A*.034,0,0,.155,.004);u(G,.26);for(const A of[-1,1])o("black",[A*.075,.27,0],[A*.075,.69,.104],.029),o("metal",[A*.075,.29,0],[A*.075,.425,.034],.031),o("black",[A*.075,.57,.07],[A*.075,.998,.142],.023),o("metal",[0,1,.142],[A*.32,1.01,.166],.017),o("rubber",[A*.202,1.01,.166],[A*.33,1.01,.166],.026),o("metal",[A*.193,1.03,.154],[A*.292,1.18,.074],.008),i("black",A*.29,1.18,.06,.073,.047,.026),i("metal",A*.29,1.18,.074,.064,.039,.017),i("black",A*.139,.92,.06,.048,.033,.054),i("mustard",A*.139,.92,.015,.04,.026,.023);m(R,0,.26,0,.298,.062,Ct*.924),i(R,0,.69,.122,.172,.304,.081,.23),i("black",0,.981,.089,.145,.114,.112),i(j?"led":"bulb",0,.986,.007,.101,j?.036:.077,.05),p("metal",0,1.038,.17,.152,.071,.07,-.49),p("led",0,1.052,.199,.128,.042,.007,-.49);for(let A=0;A<6;A++)p("black",-.049+A*.019,1.052,.204,.008,.019,.005,-.49);x(Z),p("black",0,.238,-.058,.394,.089,.653),p(R,0,.326,-.36,.28,.109,.31,.61),i(R,0,.509,.318,.227,.21,.478,-.074),i("black",0,.68,.295,.212,.091,.422,-.063),i("rubber",0,.703,.297,.199,.082,.411,-.064),i("alarm",0,.59,.751,.135,.046,.034),p("ivory",0,.449,.813,.162,.103,.015,-.24);for(let A=0;A<7;A++)p("black",-.066+.022*A,.448,.823,.012,.04,.008,-.24);for(const A of[-1,1]){i("black",A*.158,.59,.753,.05,.035,.038),i("mustard",A*.158,.59,.78,.04,.026,.022),o("metal",[A*.084,.26,.59],[A*.084,.32,.032],.032),o("metal",[A*.12,.26,.59],[A*.12,.627,.46],.021),o("rebar",[A*.18,.702,.584],[A*.18,.817,.856],.016);for(let V=0;V<8;V++)m("metal",A*.121,.338+V*.022,.57-V*.008,.026,.005),p("black",A*.213,.464,.209+V*.027,.009,.055,.013,-.4);o($,[A*.219,.551,.115],[A*.219,.566,.451],.008),p("rubber",A*.192,.275,-.11,.088,.018,.267)}for(let A=0;A<5;A++)o("metal",[-.18,.759+A*.014,.76+A*.024],[.18,.759+A*.014,.76+A*.024],.009);if(j){p("midnight",0,.407,.043,.36,.24,.21);for(let A=0;A<4;A++)p("led",0,.421+A*.024,-.066,.096,.011,.007)}else{o("metal",[.148,.211,.185],[.148,.343,.807],.065,16),o("black",[.148,.343,.807],[.148,.352,.845],.044);for(let A=0;A<6;A++)p("metal",0,.317+.023*A,.06,.306,.013,.191)}return x(X),c(G)}function r(){const j=v("Skyway · Xe đạp điện"),{frame:R,steer:$}=j;m("rubber",0,0,0,.294,.033),m("metal",0,0,0,.263,.012),o("midnight",[-.048,0,0],[.048,0,0],.074,20),o("metal",[-.079,0,0],[.079,0,0],.018),m("metal",-.058,0,0,.094,.009);for(let A=0;A<8;A++){const V=A*.25*Ct,W=Math.cos(V),Q=Math.sin(V);o("ash",[-.058,.063*W,.063*Q],[-.058,.092*W,.092*Q],.007,5),o("black",[-.068,.094*W,.094*Q],[-.065,.094*W,.094*Q],.004,5)}for(let A=0;A<32;A++){const V=A*Ct/16;p("black",A%2?.013:-.013,.322*Math.cos(V),.322*Math.sin(V),.018,.006,.012,V)}for(const A of[-1,1]){m("cream",A*.029,0,0,.28,.003),m("brass",A*.046,0,0,.064,.005);for(let V=0;V<12;V++){const W=(V*2+(A+1)/2)*Ct/12,Q=W+(V%2?-.44:.44);o("metal",[A*.033,.067*Math.cos(Q),.067*Math.sin(Q)],[0,.26*Math.cos(W),.26*Math.sin(W)],.0022,4)}p("mustard",0,A*.218,0,.014,.023,.068)}u(j,.327);for(const A of[-1,1]){o("mustard",[A*.064,.327,0],[A*.054,.71,.055],.017),o("metal",[A*.054,.71,.055],[0,.755,.074],.016),o("black",[0,.795,.078],[A*.099,.778,.002],.009,6),o("metal",[0,.985,.119],[A*.218,1.023,.166],.014),o("rubber",[A*.206,1.023,.166],[A*.334,1.023,.166],.021),o("brass",[A*.33,1.023,.166],[A*.338,1.023,.166],.022),o("metal",[A*.186,1.023,.159],[A*.278,1.008,.111],.006);const V=new Gn([[A*.195,1.018,.147],[A*.12,.972,.042],[A*.071,.823,.064],[A*.063,.454,.026]].map(W=>Ft(...W)));g("rubber",new a0(V,9,.004,4)),o("rebar",[A*.064,.327,0],[A*.086,.741,-.122],.007,6),i("black",A*.121,.88,-.238,.047,.034,.023),i("mustard",A*.121,.88,-.249,.04,.026,.022);for(const W of[-.245,.002])o("black",[A*.151,.742,W],[A*.151,.95,W],.007,6)}o("black",[0,.713,.055],[0,.986,.119],.022),p("midnight",-.058,.416,.025,.035,.052,.061,-.23),p("brass",-.079,.424,.026,.008,.029,.039,-.23),o("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const A of[-1,1]){for(let V=0;V<5;V++){const W=A*(.222+V*.022);o("black",[W,1.023,.166],[W+A*.005,1.023,.166],.022,8)}p("midnight",A*.203,1.028,.163,.042,.047,.049),p(A===1?"red":"green",A*.203,1.039,.189,.026,.014,.007)}m("paint",0,.327,0,.344,.013,Ct),p("paint",0,.74,-.121,.313,.022,.257);for(const A of[.78,.83,.88,.945])for(const V of[-1,1])p("metal",V*.151,A,-.121,.008,.008,.25),p(A===.945?"mustard":"metal",0,A,-.121+V*.124,.31,.009,.009);for(let A=-3;A<=3;A++){p("metal",A*.04,.843,-.245,.004,.205,.004);for(const V of[-1,1])p("metal",V*.151,.843,-.121+.031*A,.004,.205,.004)}o("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),o("led",[0,.765,-.265],[0,.765,-.271],.038,16),p("black",0,1.015,.111,.118,.074,.033,-.64),p("glass",0,1.026,.125,.108,.065,.005,-.64);for(let A=0;A<5;A++)p(A===4?"ash":"led",A*.019-.038,1.038,.124,.013,.019,.005,-.64);x($),p("ember",.047,0,0,.094,.006,.006,-.64),j.gauge=x($),j.gauge.name="Én · speed",j.gauge.position.set(-.047,1.012,.139),o("black",[0,0,0],[.074,0,.007],.007,8),o("metal",[.054,0,.005],[.081,0,.011],.008,8);const G=x($);j.levers=[G,G.clone()],$.add(j.levers[1]),j.levers.forEach((A,V)=>{A.scale.x=V?1:-1,A.position.set((V?1:-1)*.271,1.009,.113)}),m("paint",0,.327,.59,.344,.013,Ct);for(const A of[-1,1]){o("midnight",[A*.064,.327,.59],[A*.051,.306,0],.016),o("paint",[A*.065,.327,.59],[A*.035,.713,.126],.013),o("metal",[A*.026,.669,.101],[A*.086,.704,.328],.009),o("metal",[A*.065,.327,.59],[A*.086,.704,.76],.008),o("metal",[A*.086,.704,.76],[A*.086,.704,.311],.009),o("black",[A*.047,.702,.751],[A*.047,.67,.809],.009,6),i("black",A*.121,.669,.805,.048,.035,.032),i("mustard",A*.121,.669,.826,.04,.026,.022),p("navy",A*.132,.561,.62,.122,.262,.311,-.112),p("mustard",A*.132,.657,.61,.131,.085,.318,-.112),o("rubber",[A*.133,.686,.44],[A*.133,.686,.78],.027),o("mustard",[A*.133,.686,.774],[A*.133,.686,.784],.019),p("midnight",A*.132,.46,.624,.126,.05,.314,-.112),p("ivory",A*.132,.491,.786,.09,.024,.006,-.112);for(const V of[.515,.694])p("black",A*.2,.62,V,.012,.155,.024,-.112),p("brass",A*.207,.572,V+.005,.006,.03,.032)}for(let A=0;A<6;A++)p("metal",0,.702,.324+A*.088,.19,.012,.022);p("black",0,.67,.808,.177,.052,.034),p("alarm",0,.671,.828,.132,.027,.008),o("metal",[0,.306,0],[0,.863,.151],.02),o("paint",[0,.306,0],[0,.724,.113],.032),o("metal",[-.088,.307,0],[.087,.307,0],.042,12),p("midnight",-.058,.403,.55,.035,.051,.057,.27),p("brass",-.079,.413,.552,.008,.027,.036,.27),o("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),g("rubber",new a0(new Gn([Ft(-.069,.411,.548),Ft(-.054,.53,.347),Ft(-.034,.723,.094),Ft(-.033,.796,-.46)]),12,.005,5)),g("red",new a0(new Gn([Ft(.041,.429,-.078),Ft(.035,.351,.078),Ft(.051,.353,.505),Ft(.06,.327,.59)]),12,.005,5)),o("mustard",[0,.69,.104],[0,.731,.115],.034),i("black",0,.849,.158,.083,.032,.1),i("rubber",0,.873,.186,.091,.025,.099),i("rubber",0,.875,.074,.045,.022,.102,-.054),o("paint",[0,.306,0],[0,.728,-.52],.048,12),o("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),o("paint",[0,.697,-.533],[0,.869,-.494],.037),o("cream",[0,.743,-.523],[0,.785,-.513],.038),o("midnight",[0,.485,.051],[0,.821,-.505],.019),p("black",0,.559,-.224,.121,.087,.378,.682),p("navy",0,.573,-.213,.124,.069,.326,.682),p("rust",0,.452,-.091,.132,.092,.031,.682),p("cream",0,.645,-.317,.124,.074,.032,.682),o("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),o("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),o("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),o("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),p("rubber",-.082,.322,.387,.024,.029,.05);for(const A of[-1,1]){p("metal",A*.063,.641,-.289,.008,.053,.022,.682);for(let V=0;V<4;V++)p("led",A*.064,.52+V*.012,-.15-V*.015,.005,.015,.009,.682)}m("black",.081,.327,.59,.043,.008);for(const A of[-1,1])o("rubber",[.081,.306+A*.097,0],[.081,.327+A*.043,.59],.005,6);x(R),p("alarm",0,0,0,.16,.043,.012),j.stop=x(R),j.stop.name="Én · brake lamp",j.stop.position.set(0,.669,.833),m("black",.081,0,0,.097,.009);for(let A=0;A<5;A++){const V=A*Ct*.4;o("metal",[.081,0,0],[.081,.097*Math.cos(V),.097*Math.sin(V)],.009,6)}o("metal",[-.117,0,0],[.117,0,0],.027);for(const A of[-1,1])o("black",[A*.102,0,0],[A*.102,A*.167,0],.012),o("metal",[A*.102,A*.167,0],[A*.148,A*.167,0],.009);j.crank=x(R),j.crank.name="crank",j.crank.position.y=.306,p("rubber",0,0,0,.092,.024,.074),p("mustard",0,0,.038,.062,.012,.004);const X=x(j.crank),Z=X.clone();return X.position.set(.148,.167,0),Z.position.set(-.148,-.167,0),j.crank.add(Z),j.pedals=[Z,X],c(j,!0)}function l(j){const R=j.root.clone();R.name="Skyway · Xe máy điện",e.add(R);const $=R.getObjectByName("frame");p("midnight",0,.863,.701,.371,.159,.264),p("mustard",0,.944,.701,.382,.036,.275),p("rubber",0,.921,.702,.38,.012,.273),p("metal",0,.905,.845,.061,.047,.009),p("alarm",0,.828,.835,.254,.018,.005);for(const G of[-1,1]){p("cream",G*.191,.864,.701,.008,.027,.216),i("mustard",G*.2,.504,.328,.031,.096,.232,-.06);for(const X of[.267,.313])p("ivory",G*.231,.509,X,.004,.092,.022,.54);p("led",G*.231,.473,.41,.006,.013,.122)}return x($),{root:R,frame:$,indicatorFront:R.getObjectByName("turn.front"),indicatorRear:R.getObjectByName("turn.rear"),steer:R.getObjectByName("steer"),back:R.getObjectByName("back"),front:R.getObjectByName("front")}}function h(){const j=new Nt;j.name="Skyway · carriage bank",e.add(j),p("black",0,-.091,0,1.17,.154,2.14),p("metal",0,-.012,0,2*b0.halfWidth-.006,.024,2*b0.halfLength-.006);for(const T of[-1,1]){p("mustard",T*.554,-.041,0,.084,.09,2.18),p("mustard",0,-.041,T*1.052,1.024,.09,.076),p("rubber",T*.332,.002,0,.279,.004,1.968),p("black",T*.114,.002,0,.017,.004,1.955),p("metal",T*.489,-.121,0,.145,.133,2.032);for(const U of[-.82,0,.82])p("ember",T*.557,.006,U,.03,.005,.251),p("ember",T*.5975,-.046,U,.005,.021,.254);for(let U=-5;U<=5;U++)p("ash",T*.332,.005,U*.183,.235,.003,.021);for(const U of[-.929,.929])o("brass",[T*.558,.003,U],[T*.558,.008,U],.018,6)}o("midnight",[0,-.244,0],[0,-.163,0],.312,12),o("brass",[0,-.249,0],[0,-.211,0],.269,12);const R=x(j),$=_s.map(T=>{const U=T.id?R.clone():R;return U.name="Skyway · berth "+T.number,T.id&&j.add(U),U.position.set(T.deckX,T.y-b0.drop,T.deckZ),U.rotation.y=T.yaw,U}),G=new Nt;j.add(G),G.visible=!1;const X=5;for(let T=0;T<X;T++){const U=T/X,D=(T+1)/X,J=.194-.021*T;o(T?"metal":"midnight",[0,U,0],[0,D,0],J,10),o("rust",[0,D-.008,0],[0,D-.002,0],J+.028,10),o("brass",[0,D-.002,0],[0,D,0],J+.024,10)}const Z=x(G);Z.name="Skyway · ram",o("metal",[0,0,0],[0,1,0],.098,8),o("mustard",[0,0,0],[0,.52,0],.135,8),o("black",[0,.44,0],[0,.471,0],.14,8);const A=x(G);A.name="Skyway · transfer arm";const V=Ft(0,1,0),W=Ft(0,0,0);for(const T of[-1,1]){for(const U of[-.81,.81])o("black",[.54*T,0,U],[.54*T,.394,U],.028,7),o("metal",[.54*T,.388,U],[.54*T,.793,U],.018,7),o("mustard",[.54*T,.35,U],[.54*T,.412,U],.032,7);o("mustard",[.54*T,.793,-.83],[.54*T,.793,.83],.027,8),o("black",[.54*T,.793,-.368],[.54*T,.793,.368],.029,8),o("metal",[.54*T,.38,-.81],[.54*T,.38,.81],.016,6);for(const U of[-.74,.74])p("ember",T*.54,.814,U,.042,.019,.081)}const Q=x(G);Q.name="Skyway · interlocks";let ne=null;function F(T){const U=$[T.id];U.position.set(T.deckX,T.y-b0.drop,T.deckZ),U.rotation.y=T.yaw}return T=>{const U=T!=null&&T.lift?T.station:null;if(ne&&ne!==U&&F(ne),G.visible=!!U,ne=U,!U)return;const D=$[U.id],J=pr(U);D.position.set(T.x,T.y,T.z),D.rotation.y=T.yaw;const ae=Math.max(0,T.y-J);Z.visible=ae>.613,Z.position.set(U.x,J,U.z),Z.scale.y=Math.max(.001,ae-.61),A.visible=ae>.225,A.position.set(U.x,T.y-.61,U.z),W.set(T.x-U.x,.401,T.z-U.z),A.scale.y=W.length(),A.quaternion.setFromUnitVectors(V,W.normalize());const te=Math.max(0,Math.min(1,ae/.54,(U.y-b0.drop-T.y)/.54));Q.visible=te>.012,Q.scale.y=Math.max(.001,te*te*(3-2*te)),Q.position.copy(D.position),Q.rotation.y=T.yaw}}function w(j,R){var ne,F;const{root:$,frame:G,steer:X,back:Z,front:A,crank:V,pedals:W}=j,Q=R.indicator??s(R,((ne=n.uniforms.time)==null?void 0:ne.value)??0);if(j.indicatorFront.visible=j.indicatorRear.visible=!!Q,j.indicatorFront.position.x=Q*(V?.121:.139),j.indicatorRear.position.x=Q*(V?.121:.158),$.visible=!0,$.position.set(R.x,R.y,R.z),$.rotation.set(R.grade||0,R.yaw,0,"YXZ"),G.rotation.z=R.lean,X.rotation.y=R.bar,Z.rotation.x=A.rotation.x=R.spin,V){V.rotation.x=R.crank,W[0].rotation.x=W[1].rotation.x=-R.crank;const T=z(R,((F=n.uniforms.time)==null?void 0:F.value)??0);j.gauge.scale.x=Math.max(.02,Math.min(1,R.speed/9)),j.levers[0].rotation.y=.4*T,j.levers[1].rotation.y=-.4*T,j.stop.visible=T>.2&&R.phase!=="mount"}}const k=Xa.map((j,R)=>a(R));function M(j,R){function $(A,V,W=!1){const Q=d.length;V();for(let ne=Q;ne<d.length;ne++)d[ne].o.joint=4+A+(W?3:0)}function G(A){p("metal",0,.823,.655,A,.042,.36);for(const V of[-1,1])o("metal",[V*.133,.67,.68],[V*.175,.821,.763],.014,4)}function X(A,V,W,Q,ne,F,T,U=0){g(A,(R?new Rt(1,7,4):new _i(1,0)).scale(ne,F,T).rotateZ(U).translate(V,W,Q))}function Z(A,V){if(p(A,0,V,.654,.516,.172,.342),p(A,0,V+.087,.654,.542,.026,.365),!!R){p("midnight",0,V+.008,.828,.471,.083,.007);for(let W=-4;W<=4;W++)p(A,.053*W,V+.008,.833,.022,.094,.007);for(const W of[-1,1])p("black",W*.259,V+.019,.654,.005,.045,.117)}}j==="motorbike"?($(0,()=>{G(.521),o("tarp",[-.292,.938,.634],[.292,.938,.634],.105,R?10:6);for(const A of[-1,1])p("navy",A*.225,.644,.575,.149,.333,.359,-.067),p("mustard",A*.225,.739,.571,.165,.127,.362,-.067),p("chalk",A*.225,.595,.763,.109,.023,.008,-.067),o("black",[A*.162,.938,.634],[A*.19,.938,.634],.11,R?10:6),R&&(o("midnight",[A*.292,.938,.634],[A*.297,.938,.634],.065,8),p("rubber",A*.176,.876,.746,.026,.143,.012),p("brass",A*.176,.873,.755,.035,.028,.01),p("black",A*.225,.725,.761,.03,.167,.015,-.067),p("metal",A*.225,.699,.77,.041,.034,.01))}),$(1,()=>{G(.484),p("cardboard",0,.96,.653,.504,.231,.367),p("cardboard",.014,1.16,.644,.413,.168,.344),p("cream",0,.962,.839,.069,.222,.005),p("cream",.014,1.158,.819,.061,.16,.005),p("cream",.014,1.246,.644,.061,.005,.342);for(const A of[-1,1])if(o("red",[A*.211,.815,.846],[A*.143,1.248,.821],.01,4),p("red",A*.143,1.248,.644,.018,.012,.358),R){o("red",[A*.211,.815,.459],[A*.143,1.248,.465],.01,4),p("ivory",A*.253,.964,.632,.006,.089,.148);for(const V of[-1,1])p("black",A*.258,.965+V*.017,.624,.004,.012,.109)}})):j==="scooter"?($(0,()=>{G(.534),Z("red",.93);for(const A of[-1,1])p("linen",A*.187,.935,.842,.018,.238,.012),X("plant",A*.114,1.089,.659,.145,.124,.165),X("leaves",A*.226,1.114,.661,.084,.186,.062,-A*.67);for(let A=0;A<(R?9:5);A++){const V=A*2.4,W=Math.cos(V)*(.09+.117*(A%2)),Q=.643+Math.sin(V)*.129,ne=1.214+.051*Math.sin(V*.6)-.053*(A%2);X(A%3?"yellow":"orange",W,ne,Q,.083,.074,.084),R&&o("green",[.83*W,1.032,Q],[W,ne,Q],.009,4)}}),$(1,()=>{p("black",0,.641,-.692,.343,.015,.258),X("fabric",0,.749,-.705,.172,.128,.125),X("leaves",-.096,.841,-.728,.085,.126,.061,.35),X("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const A of[-1,1])o("metal",[A*.079,.598,-.528],[A*.146,.643,-.744],.009,4),p("brass",A*.169,.714,-.811,.01,.156,.011),p("brass",A*.169,.79,-.688,.01,.012,.259);if(p("brass",0,.79,-.814,.341,.016,.012),R){for(let A=-3;A<=3;A++)p("metal",A*.044,.714,-.811,.005,.152,.006);for(const A of[.684,.738])p("metal",0,A,-.814,.342,.007,.006)}},!0)):($(0,()=>{G(.549);for(const A of[-1,1]){const V=A*.132;if(o("tarp",[V,.844,.668],[V,1.144,.668],.127,R?10:6),X("tarp",V,1.142,.668,.131,.097,.131),o("tarp",[V,1.211,.668],[V,1.27,.668],.046,6),o("ivory",[V,1.264,.668],[V,1.294,.668],.052,6),R){for(const W of[.875,1.086])o("bluePaint",[V,W,.668],[V,W+.018,.668],.131,10);p("black",A*.266,.988,.664,.013,.044,.238),p("metal",A*.265,.906,.775,.018,.191,.016)}}p("black",0,.988,.793,.54,.044,.017),p("cream",0,.99,.806,.123,.062,.01)}),$(1,()=>{G(.542),Z("green",.93),Z("green",1.116),p("tarp",0,1.232,.655,.548,.061,.369);for(const A of[-1,1])p("mustard",A*.156,1.04,.847,.019,.454,.012),p("mustard",A*.156,1.269,.654,.019,.011,.393),R&&p("metal",A*.156,1.113,.856,.033,.042,.011)}),$(2,()=>{G(.43),p("paint",0,.994,.694,.457,.309,.352),p("black",0,1.144,.694,.464,.018,.364),p("chalk",0,1.162,.694,.469,.024,.366),p("chalk",0,1.038,.874,.452,.051,.009);for(const A of[-1,1])p("chalk",.23*A,1.038,.694,.009,.051,.356),P(.164*A,.927,.874,.074,.043,.011),R&&(p("black",.147*A,.996,.881,.019,.311,.008),p("metal",.147*A,1.078,.887,.04,.042,.009),p("rubber",.147*A,1.176,.694,.019,.009,.37))}))}function P(...j){p("alarm",...j),d[d.length-1].o.stop=!0}function L(j,R){var ie;const $=j==="motorbike",G=R?10:6,X=(oe,he,ge,ke,Be,ve,Pe,je=0)=>g(oe,new Rt(1,G,R?6:4).scale(Be,ve,Pe).rotateX(je).translate(he,ge,ke)),Z=(oe,he,ge,ke,Be,ve=Ct*2)=>g(oe,new jn(ke,Be,R?6:4,R?20:12,ve).rotateY(Ct/2).translate(0,he,ge)),A=oe=>{if(Z("rubber",.26,oe,.206,.054),R){Z("metal",.26,oe,.15,.013),p("mustard",0,.378,oe,.027,.036,.023);for(let he=0;he<6;he++){const ge=he*Ct/3;o("metal",[0,.26,oe],[0,.26+.15*Math.cos(ge),oe+.15*Math.sin(ge)],.012,4)}}o("black",[-.06,.26,oe],[.06,.26,oe],R?.085:.161,G),R&&o("brass",[-.086,.26,oe],[.086,.26,oe],.03,8)};A(.59);const V=d.length;A(-.59);const W=d.length;Z("paint",.26,-.59,.298,$?.021:.046,Ct);for(const oe of[-1,1])o($?"brass":"metal",[oe*.079,.26,-.59],[oe*.065,.94,-.45],.024,6),o("rubber",[0,.991,-.448],[oe*.33,1.01,-.424],.022,6),R?(o("metal",[oe*.079,.26,-.59],[oe*.074,.448,-.55],.03,6),o("metal",[oe*.19,1.013,-.434],[oe*.297,1.163,-.52],.008,4),X("black",oe*.297,1.163,-.523,.066,.045,.021),X("metal",oe*.297,1.163,-.509,.059,.036,.012),o("black",[oe*.069,.921,-.485],[oe*.154,.919,-.53],.013,4),X("ember",oe*.161,.919,-.54,.033,.026,.036)):p("ember",oe*.145,.976,-.466,.055,.055,.045),d.at(-1).o.blink=!0;if($)o("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),o("midnight",[0,.94,-.425],[0,.94,-.612],.116,G),o("metal",[0,.94,-.611],[0,.94,-.641],.119,R?16:10),o("bulb",[0,.94,-.642],[0,.94,-.65],.093,R?16:10),R&&p("black",0,.94,-.651,.19,.01,.005);else if(X("paint",0,.684,-.472,.173,.312,.089,.243),X("paint",0,.956,-.517,.177,.104,.11),p("black",0,.944,-.602,.275,.095,.065),p("led",0,.95,-.638,.237,.048,.014),R){p("metal",0,.948,-.651,.024,.066,.014);for(const oe of[-1,1])p("chalk",oe*.066,.697,-.556,.028,.196,.012,.24)}const Q=d.length;X("rubber",0,.706,.311,.188,.079,.414,-.071),p("black",0,.633,.588,.319,.094,.29),p("alarm",0,.616,.748,.178,.046,.051),P(0,.658,.739,.287,.019,.026);for(const oe of[-1,1])o("metal",[oe*.084,.26,.59],[oe*.078,.326,.006],.032,6),o("black",[oe*.092,.26,.59],[oe*.118,.624,.408],.024,6),R?(o("metal",[oe*.094,.29,.575],[oe*.109,.513,.463],.032,6),p("rubber",oe*.198,.261,-.085,.095,.03,.137),X("ember",oe*.144,.613,.732,.033,.024,.036)):p("ember",oe*.132,.616,.735,.055,.042,.045),d.at(-1).o.blink=!0;if($){X("paint",0,.684,-.197,.162,.139,.266,-.211),X("paint",0,.554,.264,.154,.134,.291,-.092),p("black",0,.431,-.066,.22,.224,.27),o("metal",[.13,.211,.171],[.13,.383,.801],.065,G);for(const oe of[-1,1])o("black",[oe*.073,.315,-.196],[oe*.063,.798,-.444],.023,6),o("black",[oe*.117,.292,-.162],[oe*.141,.651,.331],.021,6),R&&(o("metal",[oe*.107,.358,-.117],[oe*.197,.26,-.085],.016,5),o("chalk",[oe*.152,.711,-.289],[oe*.162,.693,-.191],.012,5),o("chalk",[oe*.162,.693,-.191],[oe*.14,.672,-.064],.012,5),o("metal",[oe*.149,.677,.45],[oe*.14,.788,.687],.011,5));if(R){o("metal",[0,.799,-.227],[0,.835,-.227],.041,10),o("black",[.13,.375,.779],[.13,.39,.817],.043,10),o("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),o("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let oe=0;oe<5;oe++)p("metal",0,.384+.027*oe,-.086,.272,.011,.249)}}else if(p("black",0,.238,-.058,.394,.083,.65),p("paint",0,.365,-.309,.265,.137,.345,.91),X("paint",0,.487,.278,.224,.207,.471,-.109),p("midnight",0,.41,.06,.339,.238,.202),R)for(const oe of[-1,1]){o("chalk",[oe*.218,.521,.19],[oe*.225,.509,.313],.012,5);for(let he=0;he<4;he++)p("black",oe*.22,.465,.263+he*.026,.009,.049,.009,-.47)}if(R){p("black",0,.552,.693,.111,.109,.031,-.21),p("ivory",0,.512,.721,.149,.096,.021,-.21);for(let oe=-2;oe<=2;oe++)p("black",.023*oe,.512,.731,.012,.039,.008,-.21)}M(j,R);let ne=0,F=0;for(const{g:oe}of d)ne+=oe.attributes.position.count,F+=((ie=oe.index)==null?void 0:ie.count)??oe.attributes.position.count;const T=new Lt,U=new Uint16Array(F),D=new Cs(ne*3,3),J=new i0(ne*4,4,!0),ae=new R0(ne*4,4),te=new i0(ne*4,4),ee=new it,K=oe=>Math.round(Math.sqrt(oe)*255);let se=0,re=0;for(let oe=0;oe<d.length;oe++){const{mat:he,g:ge,o:ke}=d[oe],Be=he===Hn.paint?-2:he===Hn.chalk?-3:-1,ve=ke.joint??(oe<V?1:oe<W?2:oe<Q?3:0),{position:Pe,normal:je}=ge.attributes;ee.set("#"+he[1]);const Ye=K(ee.r),ct=K(ee.g),nt=K(ee.b),Wt=Math.round((he[2]||0)*100),ot=ke.blink?7:ke.stop?6:he[3]||0;for(let Xe=0;Xe<Pe.count;Xe++){const en=se+Xe;D.setXYZ(en,Pe.getX(Xe),Pe.getY(Xe),Pe.getZ(Xe)),J.setXYZ(en,je.getX(Xe),je.getY(Xe),je.getZ(Xe)),ae.setXYZW(en,Ye,ct,nt,he[0]),te.setXYZW(en,Be,ve,Wt,ot)}if(ge.index)for(const Xe of ge.index.array)U[re++]=se+Xe;else for(let Xe=0;Xe<Pe.count;Xe++)U[re++]=se+Xe;se+=Pe.count}return T.setAttribute("position",D),T.setAttribute("normal",J),T.setAttribute("tint",ae),T.setAttribute("params",te),T.setIndex(new St(U,1)),d.length=0,T}const H=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5","733442","d7aa32","212931","408e95","bbe4ed","c11a14","c89966","dadeda","e1bfa7","1f293c","e47829","476662","7b1526","3e7093","c89521","40824c","93487f","c64411","acbfd5","3a4a61","e55451","efd6c1","178289","85443b","c4d08a","a52c23","ffc05c","407c6f","cf9761","f8e2a2","15667a","622b31"].map(j=>new it("#"+j)),N=new WeakMap;function z(j,R){let $=N.get(j);$||($={time:R,speed:j.speed,until:-1},N.set(j,$));const G=R-$.time;return G<0||G>.25?$.until=-1:G>0&&$.speed-j.speed>1.1*G&&($.until=R+.21),$.time=R,$.speed=j.speed,j.speed<.16?1:Math.max(0,Math.min(1,($.until-R)/.09))}function q(){const j=H.length,R=[Object.create(null),Object.create(null)],$=[],G=new At({glslVersion:n.glslVersion,uniforms:n.uniforms,side:n.side,vertexShader:`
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
    }`});function X(F,T,U){const D=new b1(T,U,j);return D.name=F,D.count=0,D.visible=!1,D.instanceMatrix.setUsage(It),D.frustumCulled=!1,e.add(D),D}const Z=f.material.clone();Z.vertexShader=Z.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const A=X("Skyway · contacts",f.geometry,Z);function V(F,T){const U=R[+T];if(U[F.kind])return U[F.kind];const D=F.kind+(T?".near":".far"),J=X("Skyway · "+D,L(F.kind,T),G),ae=te=>new un(new Float32Array(te*j),te).setUsage(It);return J.geometry.setAttribute("drive",ae(4)),J.geometry.setAttribute("blink",new un(new Int8Array(j),1).setUsage(It)),J.geometry.setAttribute("payload",new un(new Uint8Array(j),1).setUsage(It)),J.instanceColor=ae(3),$.push(J),U[F.kind]=J,J}const W=new Oe,Q=new Gt(0,0,0,"YXZ");function ne(F){F.visible=F.count>0,F.visible&&(F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0,F.geometry.attributes.drive.needsUpdate=!0,F.geometry.attributes.payload.needsUpdate=!0,F.geometry.attributes.blink.needsUpdate=!0))}return F=>{var U;const T=((U=n.uniforms.time)==null?void 0:U.value)??0;A.count=0;for(const D of $)D.count=0;if(F){for(const D of F.traffic)if(D.visible){const J=(F.x-D.x)**2+(F.y-D.y)**2+(F.z-D.z)**2,ae=V(D,J<169),te=ae.count++;W.makeRotationFromEuler(Q.set(D.grade,D.yaw,D.lean)).setPosition(D.x,D.y,D.z),ae.setMatrixAt(te,W),ae.setColorAt(te,H[D.style]),ae.geometry.attributes.drive.setXYZW(te,Math.cos(D.spin),Math.sin(D.spin),Math.sin(D.bar),z(D,T)),ae.geometry.attributes.blink.setX(te,s(D,T)),ae.geometry.attributes.payload.setX(te,D.style%3),W.makeRotationFromEuler(Q.set(D.grade,D.yaw,0)).setPosition(D.x,D.y+.012,D.z),A.setMatrixAt(A.count++,W)}}ne(A);for(const D of $)ne(D)}}let C,Y,E,S;const I=h(),B=bc(e,n.uniforms),O=kc(e,n.uniforms,H,z);function _(j,R,$){if((j==null?void 0:j.phase)==="dismount"){if((S==null?void 0:S.station)!==j.station){const{station:ne,x:F,y:T,z:U,yaw:D,dir:J,pedal:ae,spin:te,crank:ee}=j;S={station:ne,x:F,y:T,z:U,yaw:D,dir:J,pedal:ae,spin:te,crank:ee,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return S.time=$,S.ready=$+1,j}if(j||!R||!S||$<S.time)return S=null,j;const G=S.station,X=Math.cos(G.dockYaw),Z=Math.sin(G.dockYaw),A=R.x-G.x,V=R.z-G.z,W=Math.abs(A*X-V*Z),Q=Math.abs(A*Z+V*X);return S.y<R.y+1.8&&W<.35&&Q<1||(S.clock||$>=S.ready&&(W>b0.halfWidth+.25||Q>b0.halfLength+.25))&&(ur(S,Math.min(.1,$-S.time)),!S.lift)?(S=null,null):(S.time=$,S)}return(j,R=0,$,G)=>{var V,W;const X=(V=j==null?void 0:j.bike)!=null&&V.sky?j.bike:null,Z=(W=j==null?void 0:j.fleet)==null?void 0:W.bikes;if(Z)for(let Q=0;Q<k.length;Q++)Z[Q]===X?k[Q].root.visible=!1:w(k[Q],Z[Q]);C&&(C.root.visible=!1),Y&&(Y.root.visible=!1);const A=_(X,j==null?void 0:j.p,R);I(A),B(X,$),X!=null&&X.traffic?(E??(E=q()))(X):E==null||E(null),O(X,R,$,G),A&&w(A.pedal?C??(C=r()):Y??(Y=l(k[1])),A)}}const uo=new fe;function nn(e,n,t,d,g,x){const p=2*Math.PI*g/4,i=Math.max(x-2*g,0),o=Math.PI/4;uo.copy(n),uo[d]=0,uo.normalize();const m=.5*p/(p+i),f=1-uo.angleTo(e)/o;return Math.sign(uo[t])===1?f*m:i/(p+i)+m+m*(1-f)}class eo extends bt{constructor(n=1,t=1,d=1,g=2,x=.1){const p=g*2+1;if(x=Math.min(n/2,t/2,d/2,x),super(1,1,1,p,p,p),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:d,segments:g,radius:x},p===1)return;const i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;const o=new fe,m=new fe,f=new fe(n,t,d).divideScalar(2).subScalar(x),v=this.attributes.position.array,u=this.attributes.normal.array,s=this.attributes.uv.array,y=v.length/6,b=new fe,c=.5/p;for(let a=0,r=0;a<v.length;a+=3,r+=2)switch(o.fromArray(v,a),m.copy(o),m.x-=Math.sign(m.x)*c,m.y-=Math.sign(m.y)*c,m.z-=Math.sign(m.z)*c,m.normalize(),v[a+0]=f.x*Math.sign(o.x)+m.x*x,v[a+1]=f.y*Math.sign(o.y)+m.y*x,v[a+2]=f.z*Math.sign(o.z)+m.z*x,u[a+0]=m.x,u[a+1]=m.y,u[a+2]=m.z,Math.floor(a/y)){case 0:b.set(1,0,0),s[r+0]=nn(b,m,"z","y",x,d),s[r+1]=1-nn(b,m,"y","z",x,t);break;case 1:b.set(-1,0,0),s[r+0]=1-nn(b,m,"z","y",x,d),s[r+1]=1-nn(b,m,"y","z",x,t);break;case 2:b.set(0,1,0),s[r+0]=1-nn(b,m,"x","z",x,n),s[r+1]=nn(b,m,"z","x",x,d);break;case 3:b.set(0,-1,0),s[r+0]=1-nn(b,m,"x","z",x,n),s[r+1]=1-nn(b,m,"z","x",x,d);break;case 4:b.set(0,0,1),s[r+0]=1-nn(b,m,"x","y",x,n),s[r+1]=1-nn(b,m,"y","x",x,t);break;case 5:b.set(0,0,-1),s[r+0]=nn(b,m,"x","y",x,n),s[r+1]=1-nn(b,m,"y","x",x,t);break}}static fromJSON(n){return new eo(n.width,n.height,n.depth,n.segments,n.radius)}}const T0=Math.PI,pn=2*T0,zc=(...e)=>new fe(...e),Pc=["Pelvis","Chest","Head","L thigh","L shin","L foot","R thigh","R shin","R foot","L arm","L forearm","L hand","R arm","R forearm","R hand"];function Qs(e=3209){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Tt(e,n,t){const d=[],g=[],x=[];for(let i=0;i<=n;i++)for(let o=0;o<=e;o++){const m=o/e,f=i/n,[v,u,s,y=m,b=f]=t(m,f);if(d.push(v,u,s),g.push(y,b),o&&i){const c=i*(e+1)+o;x.push(c-e-2,c-e-1,c,c-e-2,c,c-1)}}const p=new Lt;return p.setAttribute("position",new rt(d,3)),p.setAttribute("uv",new rt(g,2)),p.setIndex(x),p.computeVertexNormals(),p}function d1(e,n){const t=Math.min(e.length-2,Math.floor(n*(e.length-1))),d=n*(e.length-1)-t;return Array.from({length:Math.max(e[t].length,e[t+1].length)},(g,x)=>_n.lerp(e[t][x]??0,e[t+1][x]??0,d))}function is(e,n){const d=document.createElement("canvas");d.width=d.height=512;const g=d.getContext("2d"),x=g.createImageData(512,512),p=Qs(e);for(let o=0;o<x.data.length;o+=4){const m=o/4%512,f=o/4/512|0,v=174+60*p()+14*Math.sin(m*1.57+f*.54)+10*Math.sin(f*1.57)-(m%32<1||f%32<1?16:0);x.data.set([v,v,v,255],o)}g.putImageData(x,0,0);for(let o=0;o<4500;o++){g.fillStyle=p()<.7?"rgba(22,19,17,.39)":"rgba(255,255,255,.63)";const m=p()*512,f=p()*512;if(g.fillRect(m,f,p()*1.3,1+p()*3),n&&o%28===0){g.fillStyle="rgba(20,31,36,.64)";for(let v=0;v<38;v++)g.fillRect(m+(p()-.5)*p()*25,f+(p()-.5)*p()*37,1+p()*3,p()*6)}}const i=new g1(d);return i.wrapS=i.wrapT=pa,i.anisotropy=4,i}function Sc(e){const n=is(201,!1),t=is(523,!0),d=(x,p,i,o=0,m=null,f={})=>new Us({name:x,color:p,roughness:i,metalness:o,map:m,side:An,...f}),g=(x,p,i=.59,o=n)=>d(x,p,i,0,o,{bumpMap:o,bumpScale:62e-5,roughnessMap:o});return{face:d("Lan · complexion",16777215,.67,0,e,{vertexColors:!0,bumpMap:n,bumpScale:13e-5}),glint:d("Corneal reflection",10862276,.23,0,null,{emissive:7702404}),neck:d("Throat",12090204,.78,0,null,{vertexColors:!0,bumpMap:n,bumpScale:12e-5}),skin:d("Skin",13077875,.71),nail:d("Nail bed",13735812,.48),lip:d("Lip seam",7486514,.65),hair:d("Black hair",1117969,.57),silk:d("Sheen",2169114,.49),strand:d("Flyaway",2167830,.54),coat:g("Petrol shell",3294539,.73),web:g("Harness",2631466,.68),cloth:g("Padded twill",4279124,.85),orange:g("Rescue orange",12931100,.78,t),rubber:d("Elastomer",1251613,.66),rim:d("Piping",5858920,.41,.2),alloy:d("Weathered titanium",8751238,.35,.68),body:d("Graphite",2699576,.35,.48),copper:d("Copper",13926726,.3,.65),tape:g("Reflective trim",11651506,.28),red:d("Cable",12793878,.42),lamp:d("Optical status",9240575,.19,0,null,{emissive:322559,emissiveIntensity:1.7}),glass:d("Black ceramic",528914,.18,.24)}}function Ac(e,n,t=!1){const d=new Nt;d.name="Lan Nguyen";const g=Pc.map((a,r)=>{const l=new Nt;return l.name=a,l.userData.joint=r,d.add(l),l}),x=new Map,p=Qs(),i=n>0;let o,m;function f(a,r){o=a,m=r}function v(a,r,l=[0,0,0],h=[0,0,0]){r.rotateX(h[0]||0),r.rotateY(h[1]||0),r.rotateZ(h[2]||0),r.translate(...l);const w=[o,m,a].join("/");if(x.has(w)||x.set(w,[]),t&&!r.index){const k=r.attributes.position.count,M=k>65535?new Uint32Array(k):new Uint16Array(k);for(let P=0;P<k;P++)M[P]=P;r.setIndex(new St(M,1))}x.get(w).push(!t&&r.index?r.toNonIndexed():r)}function u(a,r,l,h,w=i?22:12){v(a,new Rt(1,w,Math.max(6,w>>1)).scale(...l),r,h)}function s(a,r,l,h=0,w){const k=h?new eo(...l,i?2:1,h):new bt(...l);v(a,k,r,w)}function y(a,r,l,h=i?6:4,w){const k=new Gn(r.map(M=>zc(...M)));v(a,new a0(k,w??(r.length===2?1:(r.length-1)*(i?5:3)),l,h,!1))}function b(a,r,l=0,h=i?40:20,w=null){const k=(r.length-1)*(i?3:w?2:1);v(a,Tt(h,k,(M,P)=>{const[L,H,N,z=0,q=0]=d1(r,P),C=pn*M,Y=l*(.64*Math.sin(.147*L+3*Math.cos(C)+.65*Math.sin(7*C))+.36*Math.sin(C*12+.065*L)),E=[q-(H+Y)*Math.sin(C),L,z-(N+Y)*Math.cos(C),2*M,P];return w&&w(E,L,C),E}))}function c(){for(const[a,r]of x){const[l,h,w]=a.split("/"),k=Io(r);if(k.scale(.001,.001,.001),w==="neck"){const P=k.attributes.position,L=[];for(let H=0;H<P.count;H++){const N=P.getY(H),z=Math.abs(P.getX(H)),q=1-.45*_n.smoothstep(N,.468,.529)-.1*_n.smoothstep(z,.056,.082);L.push(q,q,q)}k.setAttribute("color",new rt(L,3))}const M=new Ve(k,e[w]);M.name=a,M.userData={part:l,finish:w},M.castShadow=!0,M.receiveShadow=!0,g[+h].add(M),r.forEach(P=>P.dispose())}return x.clear(),{root:d,bones:g,materials:e}}return{set:f,put:v,sphere:u,box:s,cable:y,loft:b,finish:c,r:p,high:i}}const{sin:Se,cos:et,PI:Ee,abs:So}=Math,dt=2*Ee,j1=(...e)=>new fe(...e),We=(e,n)=>Array.from({length:e},(t,d)=>n(d)),jc={steel:[10726578,.27,.83],nickel:[14013898,.2,.72],graphite:[3423810,.35,.56],lacquer:[1053720,.146,.34],glass:[1521206,.16,.31],black:[1054234,.63],rubber:[2237219,.72],patina:[4353385,.47,.55],gold:[14193477,.27,.77],copper:[12016172,.31,.76],ceramic:[14934745,.29,.09],milk:[15656919,.51],saffron:[15233316,.33,.18],signal:[14629404,.36],mint:[7401184,.24,.2,3538881],fire:[16761678,.3,.12,16736295],plum:[9983185,.29,.11],denim:[3294293,.76],band:[5534068,.8],rib:[1845552,.79],carbon:[4477526,.5,.31],chalk:[14078653,.79],rain:[2179141,.55],tape:[12833477,.34,.29],orange:[14962972,.6],strap:[3027765,.83]},Tc=["Soft-Halo","Cassette","Ceramic","DANCO","Isolator","Forearm","Cuff","Tee","Storm"];function Ic(e){const n=new Nt,t=new Map,d=new Map;n.name=Tc[e];let g=new Oe,x=n.name;function p(a,r,l,h){const w=g,k=x;g=g.clone().multiply(new Oe().makeRotationFromEuler(new Gt(...l)).setPosition(...r)),x=a,h(),g=w,x=k}function i(a,r,l=[0,0,0],h=[],w=[1,1,1]){const k=new Oe().makeRotationFromEuler(new Gt(...h)).scale(j1(...w)).setPosition(...l);r.applyMatrix4(k.premultiply(g)),r.index||r.setIndex(We(r.attributes.position.count,P=>P));const M=x+"/"+a;t.has(M)||t.set(M,[]),t.get(M).push(r)}const o=(a,r,l,h=0,w)=>i(a,h?new eo(...l,1,h):new bt(...l),r,w),m=(a,r,l,h)=>i(a,new Rt(1,20,14),r,h,l);function f(a,r,l,h,w=48,k=[0,0,0]){i(a,new tt(l,l,h,w).rotateX(Ee/2),r,k)}function v(a,r,l,h,w,k=dt){i(a,new jn(l,h,9,Math.max(8,Math.ceil(72*k/dt)),k),r,w)}function u(a,r,l,h,w=!1){const k=new Gn(r.map(M=>j1(...M)));if(i(a,new a0(k,h??(r.length===2?1:r.length*4),l,8)),w)for(const M of[r[0],r.at(-1)])m(a,M,[l,l,l])}function s(a,r,l,h,w,k,M=0){const P=(w-k)*et(M)*.5,L=(w-k)*Se(M)*.5;u(a,[[r-P,l-L,h],[r+P,l+L,h]],k/2,1,!0)}function y(a,r,l,h=1.2){f("black",[a,r,l],h*1.19,h*.22,20),f("steel",[a,r,l+h*.155],h,h*.22,20),f("black",[a,r,l+h*.28],h*.52,h*.1,6)}const b={group:p,put:i,box:o,bulb:m,disc:f,ring:v,line:u,slit:s,bolt:y};[Lc,Fc,rs,rs,qc,Rc,Nc,cs,cs][e](b,e);for(const[a,r]of t){const[l,h]=a.split("/"),w=Io(r);if(w.scale(.001,.001,.001),!d.has(h)){const[M,P,L=0,H=0]=jc[h];d.set(h,new Us({name:h,color:M,roughness:P,metalness:L,emissive:H,emissiveIntensity:H?1.4:1,side:An}))}const k=new Ve(w,d.get(h));k.name=a,k.userData.part=l,n.add(k),r.forEach(M=>M.dispose())}const c=new c0().setFromObject(n,!0).getCenter(j1());for(const a of n.children)a.geometry.translate(-c.x,-c.y,-c.z);return n}function Lc({put:e,line:n,group:t,box:d,disc:g,bolt:x,slit:p}){const i=(m,f,v=0)=>[Se(m)*(84+v),f+8*et(m)-6*et(2*m),et(m)*(97+v)],o=[[-9,2],[-12,1],[-13,-1],[-12,-4],[-9,-6],[-4,-7],[5,-7],[10,-6],[12,-4],[13,-1],[12,1],[9,2],[-9,2]];e("band",Tt(128,12,(m,f)=>{const[v,u]=d1(o,f);return i(m*dt,v,u)}));for(const m of[-10,10])n("rib",We(85,f=>i(f*dt/84,m,2)),1.6,150);for(const m of[-1,1]){for(let f=0;f<60;f++)n("tape",[i(f*.047*m,8,2),i((f+.56)*.047*m,8,2)],.31);for(let f=0;f<7;f++){const v=m*(.25+f*.419);t("Liner",i(v,0,-8),[0,v,0],()=>{d("rib",[0,0,0],[21,18,6],3);for(const u of[-4,4])g("gold",[u,0,-3],2.86,1.2,24)})}t("Hinge",i(1.48*m,0,0),[0,m*1.48,0],()=>{d("graphite",[0,0,1],[38,28,10],4),d("nickel",[0,0,6],[32,23,5],2),d("black",[0,0,8],[22,18,4],2);for(const f of[-2,-1,0,1,2])d(f===-2?"mint":"steel",[f*3,0,10],[1.5,12,1])});for(const f of[-4,-1,2])n(f===-4?"patina":"gold",We(33,v=>i(m*(.18+1.13*v/32),f+2*Se(v*.24),2.3)),.52,48)}n("black",[[91,-7,12],[104,-15,20],[112,-36,41],[95,-48,66],[62,-29,83],[48,-6,81]],2.15,67),n("saffron",[[91,-7,12],[103,-15,20],[109,-36,41],[94,-45,65],[61,-27,82],[48,-6,81]],.85,67),t("Buckle",[0,-14,-97],[0,Ee,0],()=>{d("black",[0,0,0],[38,26,9],4);for(const m of[-1,1])d("graphite",[m*10,0,5],[17,25,6],2);d("saffron",[0,0,8],[11,12,4],1.7)}),t("Receiver",[0,2,98],[],()=>{d("rib",[0,0,1],[58,31,8],4),d("ceramic",[0,0,6],[54,28,10],4.6),d("graphite",[0,0,11],[36,17,3],1.5),d("black",[0,0,12],[35,15,2],1),p("mint",-6,0,13,13,2);for(let m=0;m<4;m++)g("nickel",[4+m*2.4,0,13],.64,.38,12);for(const m of[-22,22])x(m,0,11)})}function Fc({group:e,put:n,disc:t,ring:d,box:g,line:x,bolt:p,slit:i}){const o=(m,f,v,u=112)=>[u*et(m),f+u*Se(m),v];for(const m of[-10,10])x("steel",We(49,f=>o(f*Ee/48,66,m)),2.5,80);n("rubber",Tt(80,28,(m,f)=>o(.16+m*(Ee-.32),66,Se(f*dt)*18,105+et(f*dt)*8+Se(m*117)*.45)));for(const m of[-16,16])x("copper",We(49,f=>o(.19+f*(Ee-.38)/48,66,m,107)),.98,64);for(const m of[-1,1])e(m===1?"Tape":"Monitor",[m*91,0,0],[0,m*Ee/2,0],()=>{n("rubber",Tt(152,32,(f,v)=>{const u=f*dt,s=v*dt,y=11+Se(u*43+Se(u*7))*.54;return[(32+et(s)*y)*et(u),(43+et(s)*y)*Se(u),-3+14*Se(s)]})),g("rib",[0,0,6],[60,76,6],3);for(let f=-7;f<=7;f++)g("black",[0,f*4,2.92],[38-So(f)*2,1.2,.2]);g("graphite",[0,0,21],[86,108,29],13),g("black",[0,0,32],[79,101,18],9),g("saffron",[0,0,39],[76,97,12],6),g("rubber",[0,0,45],[66,86,4],2);for(const f of[-1,1]){for(const v of[-1,1])p(f*28,v*37,47,1.65);x("graphite",[[f*43,0,23],[f*45,28,23],[f*35,56,22],[f*16,64,22],[0,65,22]],4),t("steel",[f*42,0,24],7,4,32,[0,Ee/2,0])}g("graphite",[0,67,22],[34,21,12],3);for(let f=-2;f<3;f++)g("black",[f*5,67,28],[3,12,1]);if(m===1){g("graphite",[0,4,47.5],[61,51,3],1.5),g("glass",[0,9,49],[55,30,3],1.5);for(const f of[-13,13])t("black",[f,9,51],11.5,1.5),d("copper",[f,9,52],8,1.8),t("milk",[f,9,52],5,1,12),t("black",[f,9,52.6],2.6,1,6);i("gold",0,-2,51,32,1);for(let f=-2;f<=2;f++)g(f===1?"signal":"nickel",[f*9,-15,50],[7,7,4],1);for(let f=0;f<12;f++)g(f<4?"mint":"carbon",[f*3.6-20,-30,47.1],[2,3+f*.42,.4]);t("gold",[14,-55,21],4,8,16,[Ee/2,0,0]),x("black",[[14,-58,21],[22,-77,21],[50,-83,15],[65,-70,10]],2),x("saffron",We(157,f=>[60+5*et(f*dt/12)+8*Se(f*Ee/156),-70+f*.31,10+5*Se(f*dt/12)]),1.58,240),x("black",[[65,-21.64,10],[60,-7,9],[51,-4,12],[38,-10,13]],2.15,38)}else{t("graphite",[0,0,47],31,3);for(let f=0;f<6;f++)d(f===5?"gold":"black",[0,0,49],8+f*4,1);t("saffron",[0,0,49],6,3);for(const f of[-35,35])i("steel",0,f,47,28,2)}})}function rs({group:e,put:n,disc:t,ring:d,line:g,box:x,bolt:p,slit:i},o){const m=o===3,f=m?"lacquer":"ceramic",v=m?"steel":"gold",u=m?"fire":"mint";for(const[s,y,b,c]of[["graphite",15,-1.9,1.4],[v,15.4,-1.1,.6],["black",15.1,0,1.6],[f,15.1,1.25,1.2],["graphite",13.2,1.95,.42],[f,12.65,2.32,.66]])t(s,[0,0,b],y,c,96);d(f,[0,0,1.19],14.88,.72),d(v,[0,0,2.5],12.41,.25),t("ceramic",[0,0,-2.55],13.8,.25);for(const s of[4,6,8,10,12])d("gold",[0,0,-2.7],s,.18);for(let s=0;s<72;s++){const y=s*dt/72;x("steel",[15.07*Se(y),15.07*et(y),-.03],[.39,.24,1.21],0,[0,0,-y]),s%3===0&&t("gold",[11*Se(y),11*et(y),-2.75],.4,.24,12),s%18===0&&p(14*Se(y+.17),14*et(y+.17),1.93,.5)}for(let s=0;s<4;s++)d(s===1?u:v,[0,0,2.7],10.85,.165,[0,0,s*Ee/2+.14],Ee*.414);if(m){for(const[s,y]of[[.68,"nickel"],[.17,"fire"]])g(y,[[-3.6,-4.4,2.72],[-3.6,4.4,2.72]],s),g(y,[[-3.6,4.4,2.72],[.8,4.4,2.72],[4,2.65,2.72],[4.3,0,2.72],[4,-2.65,2.72],[.8,-4.4,2.72],[-3.6,-4.4,2.72]],s);for(const s of[-1,1])i("gold",.1,0,2.77,4.9,.5,s*.91);for(let s=0;s<15;s++)x(s<4?"fire":"steel",[s*.62-4.34,-7.4,2.68],[.31,s%5?.85:1.42,.11])}else{x("graphite",[0,7.94,2.69],[4.1,1.12,.4],.19),x("saffron",[.95,7.94,2.91],[1.8,1.12,.52],.18),t("patina",[0,0,2.65],6.9,.2),t("black",[0,0,2.79],5.9,.18);for(let s=0;s<7;s++)i(s===3?"mint":"ceramic",s*1.2-3.6,0,2.95,1.32+Se(s*Ee/6)*5.8,.66,Ee/2);for(let s=0;s<4;s++)t("graphite",[s*1.1-1.65,-8.43,2.65],.24,.09,12)}for(const s of[-1,1])e(s===-1?"A":"B",[s*4.1,-13.25,-1.46],[],()=>{x("graphite",[0,0,0],[6.8,4.2,2.25],.68),x(v,[0,-1.6,.26],[5.8,2,1.7],.35);const y=(b,c,a=0)=>[b+(m?.58:2.1)*Se(Ee*c)**2+c*(m?-1.2:1.7),-2.1-c*((m?10:13)+s*1.8),a-1.37*Se(dt*c)+.6*c];n(m?"black":"copper",Tt(4,32,(b,c)=>y(5.3*(b-.5),c)));for(let b=-3;b<4;b++)g(v,We(17,c=>y(b*.65,c/16,.05)),.096,32),x("gold",y(b*.65,1,.09),[.41,1.7,.15])})}function qc({box:e,group:n,disc:t,ring:d,slit:g,line:x,bolt:p}){e("black",[0,0,0],[76,111,25],11),e("steel",[0,0,-8],[71,108,15],7),e("carbon",[0,0,6],[70,106,18],8),e("graphite",[0,0,13],[64,101,9],4),e("rubber",[0,-5,17.5],[54,75,3],1.4),e("black",[0,26,19],[53,27,4],2),e("glass",[0,26,21],[48,21,2],1);for(let i=-7;i<8;i++)e(So(i)<2?"mint":"patina",[i*2.8,26,22.25],[1.6,1.5+11*Math.exp(-i*i*.11),.45]);for(let i=0;i<9;i++)e(i%2?"rubber":"graphite",[0,-41+4*i,19],[49,3.4,4],1,[.17,0,0]);e("black",[0,-1,20],[51,19,3],1.4),g("steel",0,-1,21,45,8),g("rubber",0,-1,22,40,5),e("plum",[9,-1,25],[21,14,9],3);for(let i=-2;i<3;i++)e("black",[9+i*2.7,-1,29.5],[1,9,1]);for(const i of[-1,1]){for(const o of[-1,1])p(26*i,45*o,17.6,2);for(let o=-6;o<7;o++)e("black",[i*36,5*o,3],[5,2.8,17],1);e("saffron",[i*31,-28,15],[5,22,5],2)}for(let i=0;i<8;i++)e(i<3?"fire":"black",[-17+4.5*i,45,18],[2.7,4,.8]);n("Dial",[19,57,0],[-Ee/2,0,0],()=>{t("black",[0,0,0],9,12),d("gold",[0,0,4],8.7,.95),t("graphite",[0,0,9],8,9);for(let i=0;i<26;i++)e("steel",[8*et(i*dt/26),8*Se(i*dt/26),9],[.8,.8,7]);g("fire",3.4,0,13.32,6,1.5)}),d("steel",[-22,56,0],7,1.7),x("copper",[[-24,58,0],[-36,66,-2],[-54,52,0],[-55,12,3],[-49,2,3],[-43,18,3],[-46,44,2],[-33,62,-2],[-22,57,0]],2.25,63,!0),e("plum",[-48,47,-1],[13,9,9],2,[0,0,-.35]),e("black",[0,0,-17],[31,92,5],2),e("steel",[0,5,-21],[26,84,6],2),e("rubber",[0,0,-24],[19,54,1])}function Rc({group:e,put:n,box:t,disc:d,ring:g,bulb:x,line:p,bolt:i,slit:o}){const m=(f,v,u,s)=>d(f,[0,v,0],u,s,48,[Ee/2,0,0]);for(const[f,v,u,s]of[["graphite",125,23,234],["steel",211,44,19],["black",233,49,30],["graphite",250,47,5],["gold",218,45,4],["graphite",18,34,22],["copper",3,31,10],["black",-7,32,11],["steel",-15,31,5]])m(f,v,u,s);for(let f=0;f<20;f++){const v=f*dt/20;t("rubber",[48*Se(v),234,48*et(v)],[9,26,6],2,[0,v,0]),d("black",[39*Se(v),252.9,39*et(v)],3,1,8,[Ee/2,0,0])}m("black",253,31,3),m("steel",255,24,2),m("rubber",257,21,2);for(const f of[-1,1]){const v=f===1?"saffron":"carbon";p("steel",[[f*26,29,0],[f*38,205,0]],8),p("graphite",[[f*34,138,0],[f*39,202,0]],11),p("gold",[[f*34,135,0],[f*34,141,0]],12);for(const s of[-1,1])p(s===1?"black":"signal",[[f*23,8,s*8],[f*40,63,s*9],[f*42,92,s*13],[f*41,150,s*25],[f*22,216,s*22]],3.5);for(let s=0;s<6;s++)t("black",[f*34,140+s*8,-4],[23,3,21],1.5);const u=(s,y,b=0)=>{const c=(.18+s*1.07)*f,a=42+y*150+Se(s*Ee)*12+y*s*7,r=30+y*14+Se(y*Ee)*5+b;return[Se(c)*r,a,et(c)*r]};n(v,Tt(24,22,u));for(const s of[0,1])p("steel",We(13,y=>u(s,y/12)),1.74);for(const s of[0,1])p("graphite",We(13,y=>u(y/12,s)),2);for(const s of[.07,.83,.89])p("black",We(13,y=>u(y/12,s,.6)),2);for(const s of[.15,.75])i(...u(.22,s,.2),2.3);p("steel",[[f*12,26,-24],[f*17,192,-32]],8),p(f===1?"saffron":"patina",[[f*12,26,-24],[f*15,121,-31]],10)}t("rubber",[0,114,29],[16,171,15],4,[-.079,0,0]);for(let f=0;f<20;f++)t(f<6?"mint":"steel",[0,50+f*6.5,32+f*.53],[11,2.5,3]);t("rubber",[0,-49,0],[77,76,37],16),t("carbon",[0,-51,12],[69,69,25],10),t("saffron",[2,-51,24],[53,51,6],3,[0,0,.08]);for(const f of[-1,1])for(const v of[-1,1])i(20*f,-51+v*18,27,2);d("graphite",[0,-50,27],14,3),g("gold",[0,-50,29],11,1.8);for(let f=-2;f<=2;f++)o(f===-2?"mint":"black",0,-50+f*2.9,29.6,14,1.6);for(let f=0;f<5;f++){const v=f===4,u=[.95,1,.91,.75,.88][f],s=(f-1.5)*.08;e("Digit "+(f+1),v?[-33,-33,-3]:[(f-1.5)*19.4,-86+3*So(f-1),2],[v?.19:.1,v?.56:s,v?-.87:s],()=>{function y(b){const c=[36,27,21][b]*u;b>2||e("Digit "+(f+1),[0,0,0],[b===0?.02:v?.37:.26+f*.053,0,v&&b?.25:0],()=>{const a=(v?20:17)-b*1.3;d("graphite",[0,0,0],a*.51,a,20,[0,Ee/2,0]);for(const r of[-1,1])d("gold",[r*a*.5,0,0],a*.29,1.1,12,[0,Ee/2,0]);t("black",[0,-c*.52,0],[a*.8,c-2,a*.83],5),t(b===2?"carbon":"ceramic",[0,-c*.52,3.8],[a*.94,c*.71,a*.6],4);for(const r of[-1,1])p("copper",[[r*3,1,8],[r*3,-c*.5,9],[r*3,-c,6]],.92);b<2?e("Digit "+(f+1),[0,-c,0],[],()=>y(b+1)):x("rubber",[0,-c,0],[a*.43,7,a*.44])})}y(0)})}}function Nc({line:e,box:n,bulb:t,group:d,disc:g,ring:x}){const p=[[-2,15,0],[-6,18,0],[-12,16,-1],[-14,8,-2],[-11,-.8,-3],[-7,-10,-2],[-2,-14,0],[3,-15,2],[6,-11,3],[5,-7,3]];e("nickel",p,.86,108),e("gold",p.map(([i,o,m])=>[i,o,m+.65]),.31,108),d("Driver",[4.8,-6,3],[.17,0,-.32],()=>{t("ceramic",[0,0,0],[3.9,6,3.3]),g("graphite",[0,1,3.14],2.18,.58),x("gold",[0,1,3.39],2,.28);for(let i=-1;i<2;i++)for(let o=-1;o<2;o++)g("black",[i*.81,1+o*.82,3.44],.23,.08,8);g("mint",[0,-2,3.14],.42,.3)}),d("Counterweight",[-1.5,13.5,0],[.23,.15,.27],()=>{t("graphite",[0,-2,0],[2.52,4.2,2.37]),t("ceramic",[0,1,0],[2.91,4.6,2.76]),x("gold",[0,-2,0],2.37,.23,[Ee/2,0,0]);for(let i=-1;i<2;i++)n(i===0?"mint":"gold",[i*.94,1,2.68],[.39,2.6,.12])})}function cs({put:e,line:n,box:t,group:d,bolt:g},x){const p=x===8,i=p?"rain":"chalk",o=p?"strap":"band",m=[[0,214,125],[9,216,126],[58,207,126],[90,218,126],[153,189,108],[222,179,115],[271,174,119],[323,192,126],[382,202,136],[448,210,126],[486,217,114],[515,200,98],[538,155,84],[558,90,77],[564,76,68]],f=(u,s,y=0)=>{const[b,c,a]=d1(m,s),r=Se(u*1.7+Se(u*3))*19,l=p?1:.87,h=2.8*Se(10*u+Se(b*.03))*Se(s*Ee)**2+1.7*Se(18*u-.015*b)+3.3*Se(b*.09+5*Se(1.65*u))*Math.exp(-((s-.24)**2)*24),w=.85*Se(28*u+b*.04);return[(c*l+y+h+w)*Se(u),b+12*et(2*u)*(1-s)-Math.max(0,et(u))**6*s**8*(p?19:51),(a+y+h*1.25+w)*et(u)+r*.42*Se(Ee*s)]};e(i,Tt(140,84,(u,s)=>f((u-.5)*dt,s)));for(const u of[.007,.027,.043])n(o,We(97,s=>f(s*dt/96,u,1.4)),1.36,172);function v(u,s,y=0){const[b,c,a]=f(u,1),r=(p?9:5)*Se(s*3.14)+y+s*(p?14:3);return[b+r*Se(u),c+s*(p?74-29*et(u):16),a+r*et(u)]}e(p?"rain":"rib",Tt(128,10,(u,s)=>v(u*dt,s)));for(const u of[0,.91,1])n(p?u===.91?"orange":"strap":"rib",We(97,s=>v(s*dt/96,u,1.5)),2.1,140);for(const u of[-1,1]){for(const y of[0,Ee])n(o,We(31,b=>f(y+u*(1.54-.73*b/30),.55+.45*b/30,1)),1.66,73);n(o,We(42,y=>f(u*(1.52+.08*Se(y*.19)),.01+.57*y/41,1.2)),2.54,72);const s=p?[[0,48,45],[19,47,44],[55,47,47],[60,58,56],[99,62,53],[178,67,58],[220,71,65],[256,64,62],[293,75,67],[365,81,75],[434,85,80],[480,95,77],[527,85,66],[555,61,50],[571,22,28],[575,0,0]]:[[0,76,58],[9,76,59],[48,83,64],[116,92,75],[143,82,70],[172,61,49],[194,31,26],[198,0,0]];d(u>0?"Left sleeve":"Right sleeve",[u*172,p?-29:319,0],[0,0,u*(p?.19:.38)],()=>{function y(c,a,r=0){const[l,h,w]=d1(s,a),k=u*(p?116:72),M=Se(a*Ee)**2,P=3.5*Se(l*.096+4*Se(c)+2*et(c*2))*M+1.33*Se(9*c-l*.051);return[k+(h+r+P)*Se(c),l,(w+r+P)*et(c)-17*M]}const b=(c,a,r,l)=>e(c,Tt(64,Math.ceil((r-a)*56),(h,w)=>y(dt*h,a+(r-a)*w,l)));if(b("rib",0,.134,0),b(p?"rain":"denim",.134,.45,0),b(p?"tape":"band",.45,.501,0),p)b("orange",.501,.616,0),b("rib",.616,.678,0),b("orange",.678,1,0);else if(b("denim",.501,1,0),u===-1){e("strap",Tt(20,20,(c,a)=>y(-.35+.81*c,.57+.21*a,2.5)));for(let c=0;c<3;c++)n(c===0?"tape":"signal",We(8,a=>y(-.21+.5*a/7,.61+c*.047,4)),2,16)}for(const c of[.01,.12,.45,.501])n("strap",We(45,a=>y(a*dt/44,c,1.8)),1.68,84);for(const c of[.52,2.78])n("strap",We(32,a=>y(c*u,a*.84/31,2.1)),1.47,64)})}if(p){const u=We(57,c=>f(0,c/56,5)).concat(We(10,c=>v(0,(c+1)/10,5)));n("rib",u,10,130),n("steel",u.map(([c,a,r])=>[c,a,r+8]),2.7,110);for(const c of[-1,1]){n("strap",We(48,r=>f(c*.14,r/47,4)),3.1,83),n("tape",We(30,r=>f(c*(.153+r*.031),.737+.024*r/29,4)),4,64);const a=(r,l,h=7)=>f(c*(.23+.69*r),l*.183+.157+r*.036,h);e("strap",Tt(28,18,a)),e("rain",Tt(28,12,(r,l)=>a(r,.78+l*.26,12)));for(const r of[0,.8,1])n("strap",We(22,l=>a(l/21,r,14)),2.82,48);for(const r of[.18,.8])g(...a(r,.866,15),3.2);if(c===1){const r=a(.79,.14,9);t("rubber",r,[18,11,6],3);for(let l=0;l<3;l++)t("steel",[r[0]-5+l*5,r[1],r[2]+3],[1.3,5,1])}}const[s,y,b]=f(0,.775,14);t("steel",[s,y,b],[14,20,12],3),t("orange",[s,y-22,b+6],[12,42,8],3),n("strap",[f(-.35,.642,2),f(-.35,.635,21),f(-.37,.594,21),f(-.37,.588,2)],5),n("orange",We(13,c=>f(-.41+.07*c/12,.619,24)),1.7,18);for(let c=0;c<7;c++)n(c===0?"orange":"tape",We(19,a=>f(Ee+(a/18-.5)*1.25,.649-c*.016,3)),1.6,32)}for(const u of[!1,!0]){const s=u?Ee:.53,y=u?2.21:1,b=(c,a)=>f(s+y*c,.609+y*a,4);for(let c=-4;c<=4;c++){const a=So(c)>2?p?"orange":"signal":p?"tape":"denim",r=.0134*(5-So(c));n(a,We(10,l=>b(c*.043+(l/9-.5)*.047,r*(l/4.5-1))),2.22*y,17)}n(p?"tape":"rib",We(18,c=>b((c/17-.5)*.406,-.081)),1.9*y,35)}}function Dc(e,n){const t=[];function d(g,x,p,i,o,m=!1){const f=[],v=new fe(g,x,p),u=[];function s(N,z="17242a",q=.36,C=0,Y=.38){u.push([N.attributes.position.count,-2-Y]),N.rotateY(i),N.translate(g,x,p),f.push({g:N,mat:[C?10:q>.4?11:12,z,q,C],gain:1,o:{}})}const y=(N,z,q,C,Y,E,S,I,B)=>s((Math.min(N,z,q)<.005?new bt(N,z,q):new eo(N,z,q,1,Math.min(.004,N*.15,z*.15,q*.15))).translate(C,Y,E),S,I,B),b=m?.224:o===3?.138:.3,c=m?.159:o===3?.13:.19,a=c*.5,r=(N,z,q,C,Y,E,S=.73)=>s(new tt(C,C,Y,24).translate(N,z,q),E,S),l=(N,z,q)=>s(new a0(new Gn(N.map(C=>new fe(...C))),24,z,7),q,.06,0,.59);o===4&&y(.17,1.02,.16,0,-.51,0,"657974",.71),y(b,.032,c,0,.016,0),y(b-.01,.002,c-.01,0,.033,0,"c29253",.77),y(b-.014,.006,c-.014,0,.037,0,"4a5961",.5),y(b*.76,.008,.002,0,.018,a,"060b11"),y(b*.69,.002,.002,0,.018,a+.001,"80fff9",0,2);for(const N of[-1,1])for(const z of[-1,1])r(N*(b/2-.016),.04,z*(a-.016),.0032,.0015,"b3bbc0"),r(N*(b/2-.016),.0409,z*(a-.016),.0016,4e-4,"151d21",0);for(let N=0;N<9;N++)y(.003,.001,.011,-b*.32+N*.005,.04,a-.022,"0a1016");for(let N=0;N<3;N++)y(.008,.004,.01,b*.21+N*.011,.041,a-.021,N?"151c21":"ff8236",.14,N?0:2);const h=a-.021;y(b*.21,.004,.006,0,.041,h,"cbf6ff",0,2);const w=t.length;n.uniforms.inspection.value[w].set(g+Math.sin(i)*h,x+.044,p+Math.cos(i)*h);const k=Ic(o),M=o===0?.134:o===5?.265:o===1?.197:o===3?.118:.109;if(o===3){r(0,.044,-.024,.029,.008,"0d1a1d"),r(0,.078,-.024,.005,.06,"c39058");for(const N of[-1,1])y(.003,.06,.004,N*.007,.077,-.024,"8899a1",.78);y(.017,.017,.025,0,.109,-.016,"202b2d")}else if(o===5||o===4)r(0,.043,0,o===5?.061:.033,.006,"131b20"),r(0,.049,0,o===5?.042:.024,.006,"a77843");else{const N=m?.17:.311,z=m?-.062:-.07;r(0,.044,z,.016,.008,"10161d"),r(0,(N+.044)/2,z,.007,N-.044,"a68056"),y(.017,.012,m?.036:.088,0,N,m?-.072:-.035,"233641",.47),y(.058,.011,.023,0,N+.009,m?-.077:0,"11191d")}for(const N of k.children){const z=N.geometry,q=N.material;o===3&&z.rotateX(-.22),o===0&&z.rotateX(.5),o===5&&z.rotateZ(Math.PI),z.translate(0,M,0),s(z,q.color.getHexString(),q.metalness,q.emissiveIntensity>1?2:0,q.roughness),q.dispose()}m&&l([[.106,.02,.026],[.119,.02,.027],[.122,.006,-.03],[.115,.004,-.091],[.094,.008,-.111],[.077,.006,-.19],[.079,.008,-.212]],.003,"eb7731");const[[,P]]=Wn({parts:f});let L=0;for(const[N,z]of u){const q=L+N;for(;L<q;L++)P.attributes.params.setXY(L,-1.05-w*.08,z)}const H=new Ve(P,n);H.name="Display "+o,e.add(H),t.push([H,v])}return d(24.427,.771,6.224,.08,0,!0),d(26.912,1.284,21.12,-Math.PI/2,5),d(26.866,1.284,21.648,-2.12,1),d(41.305,1.023,30.942,Math.PI,4),d(24.887,1.102,41.075,Math.PI,3),g=>{for(const[x,p]of t)x.visible=p.distanceToSquared(g)<83}}const Bc=new fe(0,1,0),Vc=new fe(0,-.033,-.073);function Cc(e,n,t,d){return d.set(n*.269,e.pedal?1.023:1.01,.166).sub(Vc).applyAxisAngle(Bc,e.bar).addScaledVector(Uc,-.59).divide(t)}const Uc=new fe(0,0,1);function ls(e,n,t,{ell:d,line:g}){const x="1a2127",p="303938",i="866744",o=(f,v,u,s,y,b,c)=>d(f,v*e,u,s,y,b,c,t,12,6);if(o(x,0,0,.004,.034,.03,.029),o(x,0,.005,-.034,.044,.022,.052),o(p,0,.008,-.065,.045,.014,.025),n){o(x,0,-.011,-.096,.042,.024,.018),o(x,0,-.035,-.106,.04,.023,.012),o(x,-.036,-.028,-.028,.015,.026,.022);return}const m=(f,v,u)=>{for(let s=0;s<v.length;s++){const y=v[s];s&&g(f,v[s-1],y,u,t,8),d(f,...y,u,u,u,t,8,4)}};for(let f=0;f<4;f++){const v=e*(-.031+.0205*f),u=.0105-4e-4*f,s=[];for(let y=0;y<=7;y++){const b=y*(.392-.014*f);s.push([v,-.033+.035*Math.cos(b),-.073-.035*Math.sin(b)])}m(x,s,u),o(p,v*e,.016,-.064,.009,.006,.015),o(i,v*e,.011,-.086,.006,.003,.003)}m(x,[[-.019*e,0,-.012],[-.035*e,-.018,-.031],[-.04*e,-.041,-.036],[-.037*e,-.059,-.048],[-.029*e,-.067,-.071]],.013)}const t1=new Set(["probe","check","array","letters","credit"]),Zt=(...e)=>new fe(...e),{sin:$0,cos:Ec}=Math,fs=Zt(-.017,-.077,.069),ha=Zt(-.078,-.104,-.119),Y1=Zt(.056,-.066,-.08),Oc=Zt(-.04,.059,-.026),ma=[3.67,[-135,-143,-172],70,61,79];function Hc(){const e=N0(5,ma);e.stamp(-19,-77,69,22,22,22,0),e.segment([[-20,-78,66,19],[-12,-99,35,17],[13,-99,12,17]],0),e.stamp(20,-98,11,37,15,28,0),e.stamp(-22,-86,28,13,21,26,0),e.segment([[-23,-79,42,13],[-23,-65,21,12],[-22,-49,6,11],[-12,-39,-6,10],[3,-37,-19,9.5],[12,-31,-25,8.8]],0);for(let n=0;n<4;n++){const t=-6+18.8*n,d=9.6-.46*n,g=[-64,-68,-56,-38][n];e.segment([[t-5,-99,21,d+4],[t,-99,-5,d+2],[t+8,-97,g*.47,d],[t+17,-93,g*.8,d-.36],[t+25,-88,g,d-1.1]],0)}return e.mesh()}function Gc(){const e=N0(6,ma);return e.stamp(0,0,0,24,24,24,0),e.segment([[0,0,2,21],[-5,-5,-25,20],[-17,-15,-54,19]],0),e.stamp(-13,-18,-43,18,36,30,0),e.stamp(-26,-9,-32,17,20,23,0),e.segment([[-25,-9,-26,16],[-46,-20,-40,13],[-67,-28,-53,12],[-80,-38,-68,10],[-83,-55,-87,9]],0),e.segment([[-15,6,-38,13],[-26,5,-64,11],[-35,-10,-90,10],[-39,-26,-103,9],[-46,-42,-101,8.6],[-53,-55,-99,8]],0),e.segment([[-12,-8,-45,13],[-17,-14,-74,11],[-23,-32,-97,10],[-31,-53,-98,9.4],[-49,-67,-86,9],[-61,-72,-84,8]],0),e.segment([[-9,-25,-43,13],[-10,-34,-68,10],[-13,-51,-86,9],[-26,-65,-83,8],[-39,-69,-68,7.8],[-41,-63,-58,7]],0),e.segment([[-6,-42,-34,10],[-6,-50,-57,8],[-9,-65,-70,7.7],[-20,-76,-63,7.4],[-31,-73,-51,6.8]],0),e.mesh()}function ps(e=!1){const n=N0(e?14:7,ma);n.stamp(0,0,0,25,22,23,0),n.stamp(-17,-8,-40,34,18,35,0),e?n.segment([[-15,-6,-26,18],[-35,-25,-44,14],[-46,-53,-52,11],[-54,-74,-62,10],[-57,-76,-82,9]],0):n.segment([[-15,-6,-26,18],[-37,-16,-41,14],[-55,-29,-60,11],[-61,-42,-65,9]],0);for(let t=0;t<4;t++){const d=-47+t*18,g=9.9-t*.76;n.segment([[d+8,-9,-39,g+5],[d,-13,-67+t*3,g+1],[d-6,-23,-93+t*8,g],[d-11,-40+t*2,-110+t*12,g-.6],[d-15,e?-56-t*.71:-56+t*3,-118+t*15,g-1]],0)}return n.mesh()}function T1({j:e,job:n,far:t,skin:d,pos:g,point:x,idx:p,ell:i,box:o,line:m}){const f=n==="fibre",v=n==="probe",u=n==="credit",s=n==="letters";if(t)f&&!e?i(d,.031,-.02,-.049,.041,.045,.066,2):e?i(d,-.023,-.02,-.043,.041,.045,.061,2):i(d,.011,-.092,.007,.051,.023,.078,2);else{const y=f&&!e,{p:b,indices:c,shade:a}=y?ps(!0):e?u||s?ps(u):Gc():Hc(),r=g.length/3,l=new it("#"+d);for(let h=0;h<a.length;h++)x((y?-1:1)*b[3*h],b[3*h+1],b[3*h+2],l,2,a[h]);if(y)for(let h=0;h<c.length;h+=3)p.push(r+c[h],r+c[h+2],r+c[h+1]);else for(const h of c)p.push(h+r);if(f&&!e)return;e?!u&&!s&&(i("be826b",-.09,-.051,-.082,.002,.009,.006,2,10,5),i("c79179",-.049,-.048,-.108,.0055,.007,.0022,2,10,4)):i("c18c78",.006,-.027,-.019,.006,.002,.007,2,10,4)}if(!(f&&!e)){if(e){if(s)return;if(u){o("cea765",-.068,-.066,-.102,.088,.003,.055,5),o("353c44",-.068,-.064,-.094,.085,.002,.009,4),o("86eac9",-.094,-.064,-.116,.011,.002,.009,6);return}const y=Oc,b=c=>y.clone().lerp(ha,c).toArray();if(f){for(const c of[-1,1]){const a=b(.73),r=b(.88);a[0]+=.005*c,r[0]+=.004*c,m(c<0?"db8427":"232832",b(.11),a,.006,4,9),m("bbbab1",a,r,.003,5,8),m("e7d5a1",r,b(1),.0021,5,8)}i("8e8a7c",...b(.11),.007,.007,.007,5,8,3);return}m(v?"c38132":"36404c",b(0),b(.765),v?.0095:.008,4,12),m("273230",b(.33),b(.68),.0102,4,12),m("a9a398",b(.756),b(.845),.006,5,10),m("d9d3b9",b(.84),b(1),.0026,5,8),m(v?"ff7a25":"77d8f7",b(.21),b(.248),.0098,6,12),i("263338",...b(0),.009,.009,.009,4,9,4);return}if(!s){if(o("28323a",.107,-.065,-.039,.227,.029,.171,4),v){o("215d4e",.107,-.046,-.039,.199,.012,.145,4),o("16272d",.107,-.036,-.039,.073,.019,.073,4),o("a0adb3",.107,-.023,-.039,.054,.01,.054,5);for(let y=0;y<8;y++){for(const b of[-1,1])o("bf9258",.076+.009*y,-.038,-.039+.046*b,.006,.011,.019,5);o("c09150",.055+.015*y,-.04,.031,.008,.009,.014,5)}for(let y=0;y<3;y++)o("1c2432",.173,-.036,-.077+.038*y,.033,.012,.021,4);if(o("6dddc4",.031,-.035,-.083,.017,.009,.014,6),!t)for(let y=0;y<7;y++)o("968357",.04+.002*y,-.039,-.083+.012*y,.0012,.001,.058,5),o("26373b",.026,-.036,-.068+.013*y,.016,.009,.007,4)}else{o("16363a",.107,-.048,-.039,.203,.006,.139,4);for(let y=0;y<7;y++){const b=.064+.029*Ec(y*1.36);o(y%3===0?"e4a045":"6dddc4",.024+b*.5,-.043,.012-y*.017,b,.002,.006,6);const c=.014+.084*Math.abs($0(y*.314));o(y<5?"6dddc4":"e4a045",.13+y*.009,-.043,.016-c*.5,.006,.002,c,6)}}if(!t)for(const y of[.003,.211])for(const b of[-.115,.037])i("807767",y,-.05,b,.003,.001,.003,5,8,3)}}}function _c(e,n,t,d,g,x){const{job:p,c:i,lift:o,beat:m,move:f,active:v}=t,u=p==="probe",s=p==="letters",y=p==="credit",{upper:b,fore:c}=e.shape,a=e.boardFrame??(e.boardFrame=new Oe),r=e.toolFrame??(e.toolFrame=new Oe),l=.18+.114*o+.041*f;n||a.makeRotationFromEuler(new Gt(l,-.103+.071*f,.051-.054*m,"YXZ"));const h=Zt(-.135+.019*f,1.047+.055*o+.016*m,-.34-.016*f+.02*o),w=h.clone().sub(d);if(n){const k=i*(u?1.08:1.43),M=Math.floor(k),P=k-M,L=I=>{const B=Math.max(0,Math.min(1,I));return B*B*(3-2*B)},H=L((P-.29)/.58),N=I=>3.5+3.5*$0(I*1.9),z=N(M)+(N(M+1)-N(M))*H,q=$0(Math.PI*L((P-.16)/.84))**2,C=(1-v)*.063+v*q*.044,Y=y?Zt(-.068,-.086,-.102):s?Zt(-.062,-.065,-.118):ha,E=y?Zt(.143,-.033+C+.017*m,-.025):s?Zt(.123+.028*f,-.043+C,.016-.064*f):u?Zt(.076+z*.009,-.0315+C,.007):Zt(.054+z*.012,-.0405+C,.012-.017*(2+$0(M)+($0(M+1)-$0(M))*H));r.makeRotationFromEuler(new Gt(y||s?.28:.417-.047*m,.45+.067*f,-.32+.085*m,"YXZ")),x.copy(E).applyMatrix4(a).sub(Y.clone().applyMatrix4(r));const S=x.clone().sub(d);S.length()>b+c-.004&&x.copy(d).add(S.setLength(b+c-.004)),r.setPosition(x)}else{const k=b+c-.018;w.length()>k&&h.copy(d).add(w.setLength(k)),a.setPosition(h.sub(fs.clone().applyMatrix4(a))),x.copy(fs).applyMatrix4(a)}return g.copy(qt(d,x,n?Zt(1.1,-.64,.54):Zt(-.32,-1,.19),b,c)),t.support??(t.support=[]),t.support[n]=n?r:a,0}const rn=(...e)=>new fe(...e),{cos:Ao,sin:En,min:yo,max:n1}=Math,Js=[[28,9.05,1.51],[8.6,9.38,1.645],[-10.9,8.85,1.49],[-29,7.78,1.16]],ei=rn(.058,-.04,.065),wo=rn(-.069,.148,.062);function ti(){const e=N0(4),n=(...t)=>e.stamp(...t,0);n(58,-40,65,20,23,20),n(57,-26,49,21,28,24),n(55,-10,32,18,33,22),n(53,-3,16,15,38,25),n(51,.5,2,12.7,35,16),n(37,3,48,15,23,15),e.segment([[44,-9,51,15],[32,11,48,13.2],[16,21,49,11.6],[-1,26,48.7,10.4],[-14,29,46.7,10],[-26,30,40,9.7],[-36,29,31,9]],0);for(const[t,d,g]of Js){const x=[[52,.83*t,20,d+2.8],[50,t,4,d+1.66]];for(let p=0;p<=6;p++){const i=p/6,o=g*i,m=d+.69-1.61*i,f=38+m+.39;x.push([Ao(o)*f,t-4*i*i,-En(o)*f,m])}e.segment(x,0)}return e.mesh()}const Z1=(e,n)=>e.setX(e.x*n);function Wc({id:e,j:n,far:t,skin:d,form:g,add:x,ell:p,pos:i,idx:o,point:m}){const f=n?1:-1;if(t)p(d,.055*f,-.017,.04,.021,.043,.046,2),p(d,.046*f,0,-.009,.018,.04,.034,2),p(d,.018*f,-.006,-.041,.031,.035,.013,2);else{const{p:y,indices:b,shade:c}=ti(),a=i.length/3,r=new it("#"+d);for(let h=0,w=0;h<c.length;h++,w+=3){const k=y[w],M=y[w+1],P=y[w+2],L=yo(1,.6+n1(0,Math.hypot(k,P)-.038)*29),H=M+.004*yo(1,n1(0,-P/.046)**3),N=yo(Math.abs(H-.0182),Math.abs(H+.0012),Math.abs(H+.02)),z=1-.48*yo(1,n1(0,(.012-P)*70))*Math.exp(-((N/.00216)**2));m(f*k,M,P,r,2,L*z*c[h])}for(let h=0;h<b.length;h+=3)o.push(a+b[h],a+b[n?h+1:h+2],a+b[n?h+2:h+1]);const l=(h,w,k,M)=>{const P=new Rt(1,9,5).scale(.00132,M,.0062).rotateY(h*f);x("cb9076",P.translate(f*k*Ao(h),w,-k*En(h)),2)};for(const[h,w,k]of Js)l(k-.045,.001*(h-3.8),.001*(36+2*w),55e-5*w);l(-2.357,.029,.0563,.0055)}const v=e===105?"e6d7b3":e===36?"514459":e===37?"913d3c":"2e7675",u=(y,b,c,a=!1)=>g(y,c.map(([r,l,h])=>[.001*r,.001*l,.001*l,0,0,h]),b,22,null,a);u(v,26,t?[[-68,33],[-45,38],[49,38],[65,42]]:[[-69,30],[-67,33],[-63,34],[-46,38,.92],[-38,38,.75],[38,38,.78],[44,38],[60,41],[65,41,.72]],!0),u("d4ab68",5,[[52,40],[54,41.6],[63,42.3],[65,41]]),u("203337",4,[[64,42],[68,42],[71,37],[72,36]],!0),t||(u("d3a972",5,[[-53,36.8],[-51,37.5],[-49,37.6]]),u("498383",26,[[71,29],[73,29],[73,27],[71,26]]),p("a87b47",-.01*f,.072,.01,.0076,.0037,.0076,5));const s=[rn(-.01,.071,.01),rn(-.015,.107,.014),rn(-.021,.122,.019),rn(-.034,.132,.032),wo.clone()].map(y=>Z1(y,f));x("e5c987",new a0(new Gn(s),t?4:13,.0038,t?5:9,!1),4),t||p("4d3427",f*wo.x,wo.y,wo.z,.00312,.00312,.00312,4)}const us=e=>(e=yo(1,n1(0,e)),e*e*(3-2*e));function Xc(e,n,t,d,g,x,p){if(x){const c=x.drinkActive??g;g=x.drinkActive=c+(g-c)*(1-Math.exp(-p*4.4))}const i=d==="date",o=i||e>=104,m=e===36?-1:1,f=o?(n/8.64+.5*(e%2))%1:(n*(.099+.004*(e%6))+e*.173)%1,v=(c,a)=>us((f-c)/(a-c)),u=(v(.024,.192)-v(.408,.613))*g,s=(v(.072,.244)-v(.374,.544))*g,y=(v(.19,.25)-v(.363,.414))*us((s-.84)/.16),b=.5+.5*Ao(t*1.91);return{job:d,c:t,active:g,move:b,cupArm:m===1?1:0,sipFocus:u,lift:s,seal:y,chat:o&&f>.61&&f<.94,lean:.03+.053*u,pitch:-.036-.166*u+.128*y,yaw:(i?m*(.33+.07*En(n*.92)):.155*En(t*.87))*(1-u)-m*.083*u,turn:(i?m*.19:.061*En(t*1.94))*(1-.8*u),smile:o?.43:.076}}const $c=rn(0,-1,0),xn=rn(),ds=rn(),_o=rn(),I1=rn(),hs=rn(),L1=new _t,ms=new _t,Yc=new Gt;function Zc({id:e,rig:n,shape:t,mat:d},g,x,{c:p,lift:i,seal:o,sipFocus:m}){const f=x?1:-1,v=x?12:9,u=n[v+2],s=d.uniforms.expression.value;s.x+=(.245-s.x)*o,s.y+=(1-s.y)*o*(.19+.08*En(4*p)),s.z*=1-.78*m,s.w-=(.56-.32*o)*m,d.uniforms.affect.value.x*=1-.83*o,u.makeRotationFromEuler(Yc.set(.036+.268*i+.024*En(2*p),f*(.36+.192*i+.054*Ao(p)),f*.05*i,"YXZ")),xn.copy(wo).multiplyScalar(-1),Z1(xn,f).applyMatrix4(u),ds.set(0,.04,-.082).applyMatrix4(n[2]).add(xn),xn.set(f*(.112+.017*Ao(p)),.26+(e>=104?.064:0)+.015*En(p*1.28),-.347+.012*En(p)),xn.add(_o.setFromMatrixPosition(n[0])).lerp(ds,i),xn.z-=.047*i*(1-i)*4,u.setPosition(xn),Z1(_o.copy(ei),f).applyMatrix4(u);const y=qt(g,_o,xn.set(f*.45,-1,.34),t.upper,t.fore);I1.subVectors(y,g).normalize(),hs.subVectors(_o,y).normalize(),L1.setFromUnitVectors($c,I1),n[v].makeRotationFromQuaternion(L1).scale(xn.set(1,t.upper/Dt.upper,1)).setPosition(g),ms.setFromUnitVectors(I1,hs).multiply(L1),n[v+1].makeRotationFromQuaternion(ms).scale(xn.set(1,t.fore/Dt.fore,1)).setPosition(y)}const Pt=(...e)=>new fe(...e),vs=()=>new _t,h1=Pt(0,1,0),Kc=Pt(1,0,0),gs=Pt(0,0,1),{sin:A0,cos:o1}=Math,F1=new Map;function va(e){if(F1.has(e))return F1.get(e);const n=[],t=[],d=[],g=(...f)=>t.push(f),x=(...f)=>d.push(f);if(e===8||e===9){n.push(-36,-21,67),g(...n,23,20,23),g(-24,-21,40,24,21,32),g(-4,-18,16,25,17,38),g(18,-15,4,21,14,38);for(let f=0;f<4;f++){const v=-25+19.4*f,u=[89,96,88,71][f],s=[9,9.2,8.6,7.5][f];x([10,-15,v+6,s+4],[29,-12,v,s+1.3],[u*.64,-10,v-5,s],[u*.87,-9,v-8,s-.28],[u,-8,v-10,s-1.14])}e===9?x([-33,-13,45,15],[-23,1,34,12],[-9,19,29,11],[8,22,22,10],[26,18,17,9]):x([-36,-17,41,15],[-25,3,30,13],[-14,19,22,11],[-10,37,16,10],[-9,50,10,9])}else if(e===10||e===11){const f=e===10,v=f?30:17,u=v+22;n.push(u,-22,v+41),g(...n,20,22,23),g(u,-8,v+20,20,30,25),g(v+16,-2,v,18,37,25),g(v+14,0,1,14,37,26);for(let s=0;s<4;s++){const y=29-s*19.5,b=[9.1,9.35,8.83,7.8][s];if(f)x([45,y*.84,7,b+4],[42,y,-20,b+2],[39,y,-36,b+1],[24,y-2,-49,b],[3,y-3,-50,b-.44],[-13+3*s,y-4,-49,b-1.2]);else{const c=[[32,y*.81,14,b+3]];for(let a=0;a<=7;a++){const r=a/7,l=r*(2.63-.033*s*s);c.push([(v+b+2-2.8*r)*o1(l),y-3*r,-(v+b+2-2.8*r)*A0(l),b+1-2*r])}x(...c)}}x([u-7,-10,v+24,15],[v-3,8,v+16,14],[0,19,v+12,11],[-v+6,24,v+10,10],[-v-8,28,v-3,9.2])}else if(e===12){n.push(-7,-77,24),g(...n,23,22,23),g(-3,-61,6,34,20,24),g(1,-52,-13,37,16,22),x([11,-64,28,16],[18,-37,39,13],[20,-15,46,10],[17,6,47,9]);for(let f=0;f<4;f++){const v=29-f*19,u=9.4-f*.39;x([v*.81,-52,-16,u+2],[v,-44,-35,u+1],[v,-26,-53,u],[v,-11,-56,u-.4],[v,2+f%2*7,-50,u-1.1])}}else{n.push(47,102,-24),g(...n,21,22,21),g(33,75,-28,29,31,20),g(16,46,-30,34,24,17),x([25,71,-18,16],[0,59,-15,13],[-21,44,-12,11],[-34,29,-10,9.2]);for(let f=0;f<4;f++){const v=-12+19*f,u=9.4-f*.41;x([v,46,-31,u+3],[v-8,28,-37,u+1],[v-13,10,-31-3*f,u],[v-14,3+2*f,-16-6*f,u-.33],[v-10,6+2*f,-8-5*f,u-1])}}const p=[...t,...d.flat()],i=[0,1,2].map(f=>Math.min(...p.map(v=>v[f]-v[3+(f===0||v.length===4?0:f)]))-14),o=i.map((f,v)=>Math.ceil((Math.max(...p.map(u=>u[v]+u[3+(v===0||u.length===4?0:v)]))+14-f)/4)),m={wrist:Pt(...n).multiplyScalar(.001),pads:t,digits:d,bounds:[4,i,...o]};return F1.set(e,m),m}const q1=new Map;function ni(e,n,t){const d=(e==="kettle"&&n===34?"shaker":e)+t;if(q1.has(d))return q1.get(d);let g,x=Pt(),p=vs(),i=Pt(1,1,1);if(e==="cargo"||e==="paper"){const v=e==="cargo";g=8,x=v?Pt(t?.318:.022,-.1475,-.049):Pt(t?.044:-.142,-.059,0),t&&(i.x=-1),v||(i.x*=.83,i.y=.85,i.z=.82)}else if(e==="scan"&&!t)g=9,x.set(.014,-.0725,-.028);else if((e==="scan"||e==="radio")&&t)g=10,x.set(-.026,-.066,0);else if(e==="kettle"&&n===34)g=4,x.set(-.045,t?-.034:-.125,0),i.set(t?1.18:-1.059,1,t?1.18:1.059);else if(e==="kettle"&&t)g=11,x.set(0,-.077,0),p.setFromAxisAngle(Kc,-Math.PI/2);else if(e==="sing"&&t)g=11,x.set(-.006,-.057,.012),p.setFromUnitVectors(h1,Pt(-.083,.148,.104).normalize()).multiply(vs().setFromAxisAngle(h1,.31));else if(e==="bass")g=t?13:12;else return null;const o=new Oe().compose(x,p,i),m=(g===4?ei:va(g).wrist).clone().applyMatrix4(o),f={type:g,matrix:o,wrist:m};return q1.set(d,f),f}function Qc(e){const n=va(e),t=N0(e,n.bounds);for(const d of n.pads)t.stamp(...d,0);for(const d of n.digits)t.segment(d,0);return t.mesh()}function Jc({id:e,job:n,j:t,far:d,skin:g,ell:x,pos:p,idx:i,point:o,add:m}){const f=ni(n,e,t);if(!f)return!1;const{type:v,matrix:u}=f,s=v===4?null:va(v);if(d){const k=(M,P,L,H,N,z)=>{const q=Pt(M,P,L).multiplyScalar(.001).applyMatrix4(u);x(g,q.x,q.y,q.z,.001*H,.001*N,.001*z,2,6,3)};if(s){for(const P of s.pads)k(...P);const M=s.digits[1].at(-2);k(...M.slice(0,3),v<=9?36:23,v<=9?13:28,v<=9?27:19)}else k(55,-12,39,22,35,35),k(49,0,0,14,40,28),k(19,0,-39,27,35,14);return!0}const y=s?Qc(v):ti(),{p:b,indices:c,shade:a}=y,r=p.length/3,l=new it("#"+g),h=Pt();for(let k=0;k<a.length;k++)h.fromArray(b,3*k).applyMatrix4(u),o(h.x,h.y,h.z,l,2,a[k]);const w=u.determinant()<0;for(let k=0;k<c.length;k+=3)i.push(r+c[k],r+c[k+(w?2:1)],r+c[k+(w?1:2)]);if(s)for(const k of s.digits){const[M,P,L,H]=k.at(-1),N=Pt(M,P,L),z=N.clone().sub(Pt(...k.at(-2))).normalize(),q=v<=9?P>0?h1.clone():h1.clone().negate():v===12?gs.clone().multiplyScalar(Math.sign(L)):v===13?gs.clone().negate():Pt(M,0,L).normalize(),C=q.addScaledVector(z,-q.dot(z)).normalize(),Y=Pt().crossVectors(C,z),E=new Oe().makeBasis(Y,C,z).setPosition(N.addScaledVector(C,H*.85).addScaledVector(z,-2).multiplyScalar(.001)),S=new Rt(1,8,4).scale(.005,.00164,.0064).applyMatrix4(E).applyMatrix4(u);if(w){const I=S.index.array;for(let B=0;B<I.length;B+=3)[I[B],I[B+1]]=[I[B+1],I[B]]}m("c69278",S,2)}return!0}function el(e,n,t,d,g){const{job:x,lift:p,beat:i,c:o,move:m}=t,f=e.id,v=ni(x,f,n);if(!v)return!1;const u=new Oe;if(x==="cargo")u.makeRotationY(.055*A0(o*1.9)).setPosition(-.17,1.153+.106*p+.012*i,-.322-.04*m);else if(x==="paper"){const s=e.mesh.scale.y;u.makeRotationY(.32*A0(o*1.34)).setPosition(.049+.031*A0(o),(.838+.087*p)/s,-.346-.043*m)}else if(x==="kettle"&&f===34){const s=A0(o*11)*p;u.makeRotationZ(.21+.39*p+.16*s).setPosition(.063-.072*p,1.241+.133*p+.044*s,-.406+.027*s)}else if(x==="kettle")u.makeRotationY(.37*o1(o*2.1)).multiply(new Oe().makeRotationX(-.16+.22*i)),u.setPosition(.059+.089*o1(o*2.1),1.195+.075*i,-.393+.045*A0(o*2.1));else if(x==="scan")n?u.makeRotationX(-.33-.76*p).setPosition(.171-.176*p,1.19+.104*p,-.309-.041*m):u.setPosition(-.118,1.104+.043*p,-.42);else if(x==="radio")u.makeRotationZ(.16*p).setPosition(Pt(.182,1.158,-.351).lerp(d.clone().add(Pt(.126,.048,-.246)),p));else if(x==="sing")u.setPosition(d.clone().add(Pt(.066,.017,-.216-.093*p)));else if(x==="bass"){const s=n?.046+.012*o1(o*3.1):-.374+.095*m;u.makeRotationZ(-.339).setPosition(s,.097-.352*s+(n?.008*A0(o*18):0),n?-.251:-.209),u.premultiply(e.rig[1])}return t.support??(t.support=[]),t.support[n]=u,g.copy(v.wrist).applyMatrix4(u),!0}function ga({pos:e,idx:n,point:t,panel:d},g,x){const p={r:1,g:1,b:1},i=2*Math.PI/x;function o(f,v,u=0){const s=Math.floor(f),y=Math.floor(v),b=f-s,c=v-y,a=g+3*(x*y+(s%x+x)%x),r=g+3*(x*y+((s+1)%x+x)%x),l=a+3*x,h=r+3*x,w=k=>e[a+k]*(1-Math.max(b,c))+e[h+k]*Math.min(b,c)+e[r+k]*Math.max(0,b-c)+e[l+k]*Math.max(0,c-b);return[w(0)+u*Math.sin(f*i),w(1),w(2)-u*Math.cos(f*i)]}function m(f,v,u,s,y=!1){const b=d(f,1),c=e.length/3;for(let a=0;a<u.length;a++)for(let r=0;r<v.length;r++){const[l,h]=s(v[r],u[a],r,a);if(t(...l,p,b,h),!r||!a)continue;const w=c+a*v.length+r,k=w-1,M=w-v.length,P=M-1;y?n.push(P,w,k,w,P,M):n.push(P,k,w,w,M,P)}}return{cut:m,pin:o}}function tl(e,n,{coat:t,trim:d,fitted:g,neckline:x,far:p}){const{form:i,ribbon:o,ell:m}=e,f=(c,a,r)=>{x(c,a,r),c[1]-=Math.max(0,1-Math.abs(a)*3.8)*Math.max(r,0)*(g?.005:.012)};if(p){i(t,[[.459,.124,.083],[.483,.085,.076],[.488,.067,.06]],1,9,f,!1);return}i(t,[[.455,.121,.078,0,0,.48],[.461,.116,.08,0,0,.91],[.468,.102,.077],[.48,.088,.073],[.489,.08,.071,0,0,1.07],[.491,.077,.069],[.49,.063,.059,0,0,.66],[.483,.058,.057,0,0,.45]],1,32,f,!1);const{pin:v,cut:u}=ga(e,n,32);g&&i(d,[[.4855,.0833,.072],[.4876,.0821,.0718]],1,32,f,!1);const s=Array.from({length:24},(c,a)=>a+2);u(t,[-.4,-.36,-.29,0,.29,.36,.39],s,(c,a,r)=>{const l=[15e-5,.002,.0032,.0039,.0034,.0027,35e-5][r];return[v(c,a,l),[.35,.74,1.34,1.18,1.09,.86,.31][r]]});for(const c of[-1,1])u(d,[.271,.303],s,(a,r)=>[v(c*a,r,.00382),g?.52:.24],c<0);for(const c of[4.6,9.3,12.85,15.15,17.3,19.52,22.8]){const[a,r,l]=v(.015,c,.0052);m("d5b68e",a,r,l,.0052,.0052,.0026,5,8,4),m("634635",a,r,l-.0025,.0013,64e-5,45e-5,4,5,3)}if(g){for(const c of[17.3,19.52,22.8])for(const a of[-1,1]){const r=(l,h)=>v(a*l,c+h,.00485-.004*Math.max(0,(l-.36)/.43));o(d,[r(.15,.02),r(.36,.074),r(.62,.072),r(.79,.023),r(.74,-.043),r(.58,-.057),r(.18,-.041)],[85e-5,.00115,.00108,.00125,.00107,.00114,81e-5],1)}return}const y=[[.32,22.96],[.72,22.26],[1.24,21.45],[1.76,20.61],[2.29,21.46],[2.98,22.6],[3.81,23.73],[4.9,24.54],[5.91,25.04],[6.95,25.35]];for(const c of[-1,1]){let a=function([r,l],h,w,k){const M=r+(.52+.722*w-r)*h,P=l+(26.71-.053*w-l)*h,L=v(c*M,P,k+.004*Math.sin(h*Math.PI));return L[1]+=.003*h+.004*h*h,L};u(t,y,[0,.016,.06,.21,.38,.56,.73,.86,1],(r,l,h,w)=>[a(r,l,h,w===0?1e-4:w===1?.0045:.0059),w===0?.26:w===1?.42:1.32+.21*Math.cos(l*Math.PI)],c<0),u(d,y,[.065,.095],(r,l,h)=>[a(r,l,h,.00655),.41],c<0)}const b=[1.12,1.21,1.55,2,2.5,3,3.53,3.95,4.124,4.2];u(t,b,[14.62,14.76,15,16,17,17.72,18,18.14,18.23],(c,a,r,l)=>{const h=Math.abs((c-2.66)/1.54),w=r===0||r===b.length-1,k=a+(l<2?.58*h*h:0),M=w||l===0?45e-5:.0038+.0029*(1-h*h)+(l>5?.002:0);return[v(c,k,M),w||!l?.35:l===1?1.32:l===5?.6:l>5?1.45:1.15]}),u(d,b.slice(1,-1),[18,18.115],(c,a)=>{const r=(c-2.66)/1.54;return[v(c,a,.00652+.0029*(1-r*r)),.5]})}function nl(e,{trouser:n,trim:t,side:d,far:g}){const{form:x,pos:p}=e;function i(c,a,r){const l=Math.max(0,r),h=Math.max(0,-d*a),w=Math.min(1,(.024-c[1])*13);w>0&&(c[0]+=w*a*(.019*l*l-.008*h*(1-l)),c[0]-=d*.005*w*l*l,c[1]+=w*.009*l**6)}const o=[[-.09,.061,.137,-.066,0,.48],[-.085,.064,.14,-.067,0,.71],[-.08,.065,.141,-.067,0,.87],[-.069,.065,.141,-.067],[-.065,.064,.14,-.067,0,.87]],m=[[-.066,.063,.139,-.066,0,.58],[-.056,.064,.138,-.066],[-.043,.063,.137,-.065,0,1.2],[-.034,.063,.132,-.062,0,1.35],[-.028,.061,.127,-.059,0,1.41],[-.024,.059,.121,-.055,0,.88],[-.02,.059,.116,-.05,0,1.24],[-.013,.058,.109,-.043,0,1.19],[-.002,.055,.102,-.034,0,1.18],[.012,.053,.094,-.026,0,1.26],[.021,.052,.087,-.019],[.029,.053,.081,-.013],[.034,.054,.078,-.01,0,.69],[.031,.051,.071,-.008,0,.5],[.043,.05,.062,-.003,0,.77],[.066,.052,.06]];if(g){x("b4a589",[o[0],o[2],o[4]],4,9,i),x(n,[m[0],m[2],m[5],m[8],m[12],m[15]],1,9,i);return}x("b4a589",o,4,20,i),x("493f37",[[-.083,.06495,.141,-.067],[-.081,.06528,.14145,-.067]],4,20,i,!1);const f=p.length;x(n,m,1,20,i);const{pin:v,cut:u}=ga(e,f,20),s=[-4,-3,-2,-1,0,1,2,3,4];function y(c,a,r=0){const l=Math.abs(c)*.25,h=v(c,a-2.4*l*l,58e-5+r*l);return h[1]+=.00105-66e-5*l+r*(1-l),h}u(n,s,[6.37,6.52,6.69,6.87],(c,a,r,l)=>[y(c,a),[.35,1.8,1.55,.66][l]]),u(t,s,[6.525,6.708],(c,a)=>[y(c,a,7e-4),.37]);for(const c of[-1,1]){const a=[1.69,1.78,1.98,2.19,2.32,2.39],r=[7,8,9,10,11,12],l=(h,w,k)=>v(c*(h+(12-w)*.24),w,k);u(n,a,r,(h,w,k)=>{const M=l(h,w,.00165);return M[1]+=75e-5,[M,[.55,1.7,.57,.78,1.5,.5][k]]},c<0),u(t,[1.758,1.815],r,(h,w)=>[l(h,w,.00243),.26],c<0)}const b=Array.from({length:21},(c,a)=>a-10);u(n,b,[10.94,11.38,11.76],(c,a,r,l)=>[v(c,a,.001),[.66,1.52,1.13][l]]),u(t,b,[11.47,11.71],(c,a)=>[v(c,a,.00155),.35]),u(t,[9.68,10,10.32],[3,5,7,9,11],(c,a)=>[v(c,a,.0013),.43])}function ol(e,n,{coat:t,trim:d,trouser:g,pack:x,far:p}){const{ell:i,box:o}=e,m=p?9:32,{cut:f,pin:v}=ga(e,n,m),u=(b,c,a)=>v(b*m/32,c,a),s=p?[7,12,16,20,23,25]:Array.from({length:24},(b,c)=>c+3);if(f(t,p?[-.26,.26]:[-.38,-.27,-.19,-.06,.07,.16,.26,.38],s,(b,c,a)=>{const r=p?.003:[.001,.004,.005,.005,.005,.006,.004,.001][a];return[u(b,c,r),p?.42:[.49,.63,.18,1.24,.5,.15,.85,.37][a]]}),!p){const[b,c,a]=u(0,19,.009);o("a08763",b,c,a,.011,.015,.009,5),o("342c26",b,c-.015,a-.004,.009,.028,.004,4,-.24);for(let r=0;r<17;r++){const l=u(.013,5+r*.8,.0057);o("766f66",...l,.004,.0017,.0018,5)}}for(const b of[-1,1]){const c=x?2.3:3.74,a=p?[0,.5,1]:[0,.024,.069,.24,.5,.75,.934,.977,1],r=(w,k,M)=>u(b*(.72+w*(c-.72)),k+.14*w,M);if(f(t,a,p?[14,17,18]:[13.78,13.91,14,15,16,17,17.81,17.94,18.02],(w,k)=>{const M=Math.min(1,w*19,(1-w)*19,(k-13.78)*6),P=.6+.4*Math.sin(w*Math.PI);return[r(w,k,.001+M*.012*P),.39+M*(.44+.11*P)]},b<0),!p)if(f(t,a,[17.14,17.18,17.33,17.91,18.49,18.81],(w,k,M)=>{const P=[.009,.018,.019,.016,.007,.001][M];return[r(w,k-.16*Math.sin(w*Math.PI),P),[.19,.47,1.37,1.01,.9,.62][M]]},b<0),i("74695c",...r(.5,17.39,.0193),.0046,.0045,.0024,5,8,4),b<0)f(d,a,[18.25,18.44],(w,k)=>[r(w,k,.0125),.74],!0);else for(let w=0;w<3;w++)f(d,[.1+w*.128,.177+w*.128],[18.17,18.51],(k,M)=>[r(k+.18*(M-18.17),M,.014),.86]);if(!x)continue;const l=p?[5,12,16,20,22,24]:Array.from({length:22},(w,k)=>k+3),h=w=>3.22+.031*(w-18)**2/2-.061*Math.max(0,15-w)+.39*Math.max(0,w-22);if(f(g,p?[-.67,.67]:[-.71,-.66,-.58,-.52,-.45,0,.45,.52,.58,.66,.71],l,(w,k,M)=>{const P=Math.abs(w);return[u((h(k)+w)*b,k,.014-.008*P),p?.4:[.11,.72,.23,.96,.38,.42,.38,.96,.23,.72,.11][M]]},b<0),!p){f(d,[-.42,.42],[20.48,20.68],(w,k)=>[u((h(k)+w)*b,k,.0155),.9],b<0);for(const[w,k]of[[11.3,.19],[12.04,.14],[12.89,.17]])f(d,[-.69,-.32,.32,.69],[w,w+k],(M,P)=>[u((h(P)+M)*b,P,.0157),.55],b<0)}}}const Xn=(...e)=>new fe(...e),{sin:a1,cos:K1}=Math,al=Xn(.011,-.008,.072),Q1=Xn(0,-.268,0),J1=.75,oi=[27.6,8.6,-10.3,-27.6];function sl(){const e=N0(2),n=(...d)=>e.stamp(...d,0),t=d=>e.segment(d,0);n(11,-8,72,21,26,20),n(12,-7,56,22,30,24),n(17,-4,39,21,35,22),n(24,-3,19,15.9,38,24),n(26,-1,6,12.6,34,16),n(-4,13,38,16,24,19),t([[2,4,52,15],[-11,21,33,12.7],[-21,33,22,11.5],[-24,40,6,10.6],[-20,43,-10,9.9],[-12,43,-19,9.1]]);for(const[d,g]of oi.entries()){const x=[9.4,9.7,9.1,8.25][d],p=(1.5-d)*.78,i=d===3?2:0;t([[27,g*.82,21,x+2.8],[27,g,1,x+1.42],[22,g+p,-10,x+.97],[13,g+p,-19,x+.32],[1,g,-22,x],[-11,g-1,-19,x-.35],[-19,g-2,-11,x-.72],[-21+i*.24,g-3,1-i*3,x-1]])}return e.mesh()}function il({far:e,skin:n,form:t,add:d,ell:g,pos:x,idx:p,point:i}){if(e)g(n,.012,-.007,.052,.024,.031,.041,2),g(n,.011,.001,.008,.031,.044,.039,2),g(n,-.012,.029,.004,.016,.019,.034,2);else{const{p:f,indices:v,shade:u}=sl(),s=x.length/3,y=new it("#"+n);for(let c=0;c<u.length;c++){const a=3*c,r=f[a],l=f[a+1],h=f[a+2],w=Math.min(1,.63+Math.max(0,Math.hypot(r,h)-.012)*28),k=Math.min(1,Math.max(0,(.024-h)*54)),M=l-.112*h,P=Math.min(Math.abs(M-.0181),Math.abs(M+85e-5),Math.abs(M+.019)),L=1-.49*k*Math.exp(-((P/.00214)**2));i(r,l,h,y,2,u[c]*w*L)}for(const c of v)p.push(s+c);const b=(c,a,r,l,h,w=1)=>{const k=new Rt(1,10,6).scale(.00142,h,.0067*w).rotateY(l).translate(c,a,r);d("cb927c",k,2)};for(const[c,a]of oi.entries())b(c===3?-.0266:-.0281,(a-3)*.001,c===3?-.007:-.002,c===3?-.29:-.085,c===3?.0041:.0049);b(-.0192,.043,-.0231,-.83,.0058,1.11)}const o=(f,v,u,s=14)=>t(f,u.map(([y,b,c=0,a=1])=>[y*.001,b*.001,b*.001,c*.001,0,a]),v,s,null,!1);o("6d3721",1,[[-68,10,0,.72],[-65,14],[-62,15],[-56,15],[-52,14],[-42,12.5,0,.79],[48,12.5,0,.63],[55,14],[66,15],[71,13.5],[74,8],[75,0]],18),o("c89c55",5,[[-72,7],[-69,12],[-66,14],[-64,14],[-63,13]]),o("473a2d",4,[[-61,15.4],[-59,15.4]]),o("b4834a",5,[[59,14.7],[61,14.9]]),o("81949d",5,[[-244,6,29,.69],[-240,9,27,.79],[-234,8,19],[-226,7,9],[-216,6.3,2],[-201,5.7],[-136,5.7],[-77,7.7,0,.77],[-72,8.3,0,.62],[-68,9.1,0,.44]],12);const m=(f,v,u)=>{const s=new ia(v.map(([y,b])=>new K0(.001*y,.001*b)),e?10:22);d(f,s.rotateX(-J1).translate(...Q1),u)};if(m("b8bebb",[[0,-37],[13,-36],[26,-30],[35,-21],[41,-11],[42,-2],[43,0],[42,2],[40,1],[38,-9],[33,-19],[21,-29],[0,-34]],5),m("9b4922",[[40,-5.6],[35,-5],[13,-4.7],[0,-4.7]],4),!e)for(let f=0;f<5;f++){const v=f*2.4,u=new Rt(1,7,4).scale(.0042,.0019,.0071).rotateY(v+.64).translate(.02*a1(v),-.0046,.02*K1(v));d(["608835","ca6128","99af47","8a2420","dfbe79"][f],u.rotateX(-J1).translate(...Q1),4)}}const rl=Xn(0,1,0),cl=Xn(0,-1,0),R1=Xn(),N1=Xn(),D1=Xn(),bs=Xn(),ho=Xn(),B1=new _t,xs=new _t,ll=new Gt;function fl({mesh:e,rig:n,shape:t,attention:d},g,x){const p=x*1.917+.18*a1(2.42*x),i=(.5+.5*K1(p/3))**9,o=(1-i)**6,m=(.24+.76*o)*(1-.57*d),f=m*K1(p),v=m*a1(p);R1.set(Jo[0]+.031*o-.035*v,Jo[1]-.022-.004*a1(2*p)+.066*i,Jo[2]-.029*o+.044*f),R1.sub(e.position).applyAxisAngle(rl,-e.rotation.y).divide(e.scale);const u=n[14];u.makeRotationFromEuler(ll.set(J1+.041*v,.713-.086*f-.048*i,0,"YXZ")),ho.copy(Q1).applyMatrix4(u),u.setPosition(R1.sub(ho)),N1.copy(al).applyMatrix4(u);const s=qt(g,N1,ho.set(.74,-1,.81),t.upper,t.fore);D1.subVectors(s,g).normalize(),bs.subVectors(N1,s).normalize(),B1.setFromUnitVectors(cl,D1),n[12].makeRotationFromQuaternion(B1).scale(ho.set(1,t.upper/Dt.upper,1)).setPosition(g),xs.setFromUnitVectors(D1,bs).multiply(B1),n[13].makeRotationFromQuaternion(xs).scale(ho.set(1,t.fore/Dt.fore,1)).setPosition(s)}const jo=new fe(0,1,0),ai=e=>Math.min(1,Math.max(0,e)),Y0=e=>(e=ai(e),e*e*(3-2*e)),j0=e=>new fe().setFromMatrixPosition(e),ba=e=>e===9?-1:1,e0=.033,pl=.39,ea=(e,n,t)=>da(e.d,n,Y0(e.start+(2*e.target-1)*t/e.d.seconds));function ul(e,n,t){const{d,x:g}=n,x=Math.sign(g-d.x);return new fe(d.x+x*(I0.depth+I0.radius),d.y+I0.height+.084,d.z+t).sub(e.position).applyAxisAngle(jo,-e.rotation.y).divide(e.scale)}function ta(e,n,t,d,g,x){const p=ba(t),i=ul(e,n,d),o=new fe(Math.sign(n.x-n.d.x),0,0).applyAxisAngle(jo,-e.rotation.y),m=x.clone().sub(i);m.y*=.35,m.normalize().lerp(o,.32).normalize();const f=jo.clone().cross(m).normalize(),v=new Oe().makeBasis(f,m,f.clone().cross(m)),u=new _t().setFromRotationMatrix(v),s=new fe(-p*(.01824+.024*g),-.15+.036*g,-.01632).applyQuaternion(u),y=new fe(.02016*p,.02063,.00288).normalize().applyQuaternion(u),b=o.clone().addScaledVector(y,-o.dot(y));return s.addScaledVector(b,-.0094/Math.max(.26,b.length())),{wrist:i.sub(s),rotation:u}}function dl(e,n,t){const{d}=n,{mesh:g,rig:x,shape:p}=e,i=new fe(Math.sign(n.x-d.x),0,0).applyAxisAngle(jo,-g.rotation.y);if(i.z<.16)return null;let o=1/0,m=null;for(const f of d.court?[-1,1]:[1])for(let v=0;v<=22;v++){const u=.26+v*.018,s=ea(n,f,u);if(!(Math.abs(s)>d.w*.5-.085))for(const y of[9,12]){const b=j0(x[y]),{wrist:c}=ta(g,n,y,s,.35,b),a=c.sub(b),r=a.length();if(a.z>.01||r>p.upper+p.fore+.14||r<.18)continue;const l=Math.abs(a.x)*.72+Math.abs(r-.464)+.48*Math.abs(u-.374)+Math.max(0,-ba(y)*a.x-.154)+(!t&&n.target?4.8*(1-i.z)*(u-.26)+Math.max(0,.486+a.z)*2:0);l>=o||[-e0,e0].some(h=>{const w=ea(n,f,u+h);if(Math.abs(w)>d.w*.5-.067)return!0;const{wrist:k}=ta(g,n,y,w,.35,b);return k.distanceTo(b)>p.upper+p.fore+.125})||(o=l,m={index:y,leaf:f,t:u,third:t})}}return m}function hl(e,n,t,d){const g=n.doors.reach,{mesh:x,rig:p,shape:i,mat:o}=e;if(g.plan===void 0&&(g.plan=g.cancel==null?dl(e,g,t):null),!g.plan||t!==g.plan.third)return;const{index:m,leaf:f,t:v}=g.plan,u=ba(m),s=g.age,y=s-v,b=Y0(s/(v-e0)),c=Y0((y-e0)/pl),a=g.cancel==null?1:1-Y0((s-g.cancel)/.18),r=b*(1-c)*a;if(!r)return;const l=Math.min(.065,Math.abs(y)),h=l-Math.max(0,l-e0)**2/(2*(.065-e0)),w=Math.abs(y)<e0?da(g.d,f):ea(g,f,v+Math.sign(y)*h),k=ta(x,g,m,w,.35,j0(p[m])),M=j0(p[1]),P=k.wrist.clone().sub(j0(p[m])),L=i.upper+i.fore-8e-4,H=ai((P.length()-L+.03)/.16)*.408;P.y=0;const N=jo.clone().cross(P.normalize()),z=new Oe().makeRotationAxis(N,r*H);z.setPosition(M.clone().sub(M.clone().applyMatrix4(z)));for(const R of[1,2,9,10,11,12,13,14])p[R].premultiply(z);const q=j0(p[m]),C=j0(p[m+2]),Y=j0(p[m+1]),E=C.lerp(k.wrist,r);E.sub(q).clampLength(Math.abs(i.upper-i.fore)+.002,L).add(q);const S=Y.sub(q).normalize().lerp(new fe(u*.83,-1,.34),r),I=qt(q,E,S,i.upper,i.fore);d(p[m],q,I,Dt.upper),d(p[m+1],I,E,Dt.fore);const B=p[m+2],O=new _t().setFromRotationMatrix(B).slerp(k.rotation,r);B.makeRotationFromQuaternion(O).setPosition(E);const _=o.uniforms.affect.value,j=.06+.29*Y0((y+.126)/.093)*(1-Y0((y-e0)/.102));_.w+=(j-_.w)*r}function ml(){const e=N0(3);e.stamp(0,-3,1,22.5,20,26,0),e.stamp(-1,-21,0,21,29,32,0),e.stamp(-1,-37,1,18.1,29,36,0),e.stamp(-12,-35,-17,13,26,18,.12),e.stamp(-7,-44,23,11,27,14,0),e.stamp(-1,-56,1,14.9,20,36,0),e.segment([[-8,-15,-17,13],[-16,-32,-28,13],[-22,-49,-36,12],[-26,-63,-43,10.7],[-29,-74,-41,9.8],[-29,-86,-36,9],[-28,-91,-35,6.4]],1);for(let n=0;n<4;n++){const t=n-1.5,d=18.7*t,g=[9.45,9.58,9.08,8.05][n],x=[-79,-82,-78,-71][n],p=[74,80,74,61][n],i=[.77,1,1.12,1.33][n],o=[.6,1,0,-3][n];e.segment([[o,-43,d*.76,g+5.8],[o,-62,d*.96,g+3.5],[o,x,d,g+.8],[o-2*i,x-p*.28,d+t*.8,g-.23],[o-5*i,x-p*.485,d+t,g+.18],[o-12*i,x-p*.696,d+1.3*t,g-1.13],[o-15*i,x-p*.779,d+1.3*t,g-1.19],[o-23*i,x-p*.927,d+t,g-1.3],[o-26*i,x-p*.96,d+t,g-2.39]],0),e.segment([[o+14,-23,d*.45,4.7],[o+13,-55,d*.92,3.56],[o+9,x+3,d,3]],0)}return e.mesh()}function vl(e,n,t,d){const g=e?1:-1;t(n,ml(),g);for(let x=0;x<4;x++){const p=(x-1.5)*.0197,i=[-.1435,-.151,-.141,-.121][x],o=[-.0084,-.0138,-.0172,-.0256][x]*g;d("c68770",o,i,p,.0047,.006,.0054,28,8,6)}}const gl=`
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
`;let V1;function bl(){if(V1)return V1;const e=256;let n=147533;function t(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}const d=new Uint8Array(e*e*4),g=[4,8,16,32,64,128].map(i=>{const o=Float32Array.from({length:i*i},()=>t()-.5);return(m,f)=>{const v=m*i/e,u=f*i/e,s=v|0,y=u|0,b=(s+1)%i,c=(y+1)%i,a=(v-s)**2*(3-2*(v-s)),r=(u-y)**2*(3-2*(u-y));return(o[y*i+s]*(1-a)+o[y*i+b]*a)*(1-r)+(o[c*i+s]*(1-a)+o[c*i+b]*a)*r}}),x=i=>Math.min(255,Math.max(0,Math.round(128+i*255)));for(let i=0;i<e;i++)for(let o=0;o<e;o++){const m=4*(o+i*e),f=g[0](o,i),v=g[1](o,i),u=g[2](o,i),s=g[3](o,i),y=g[4](o,i),b=g[5](o,i),c=t()-.5,a=o+.71*u+.24*y,r=i+.53*v+.31*s,l=Math.floor(a/4)-Math.floor(r/4)&3,h=-Math.cos(a*1.5707963),w=-Math.cos(r*1.5707963);d[m]=x((l<2?h:w)*.305+.056*(h+w)+.21*c+.17*s),d[m+1]=x(.29*c+.32*b+.19*y),d[m+2]=x(.39*b+.4*y+.48*s+.18*c),d[m+3]=x(.66*f+.46*v+.28*u+.13*s)}for(let i=0;i<6700;i++){const o=e*t(),m=e*t(),f=.55+.64*t(),v=34+78*t();for(let u=(m|0)-1;u<=(m|0)+2;u++)for(let s=(o|0)-1;s<=(o|0)+2;s++){const y=((s-o)**2+1.23*(u-m)**2)/(f*f);if(y>=2.25)continue;const b=4*((s+e)%e+(u+e)%e*e)+1,c=Math.max(0,1-y)**2,a=Math.max(0,1-Math.abs(y-1));d[b]=Math.min(255,Math.max(0,Math.round(d[b]+v*(.14*a-c))))}}const p=new Fo(d,e,e);return p.name="Indigo · twill, pores, pigment and dye",p.wrapS=p.wrapT=pa,p.minFilter=ua,p.magFilter=Lo,p.generateMipmaps=!0,p.needsUpdate=!0,V1=p,p}const xl=["b98370","ac775f","be8875","bd8c76","b7836c","b88972","b8846e","b6826c","b2816d"];function yl(e){return xl[e]||"b6816a"}const wl=`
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
`,{abs:on,sin:mo,cos:vo,max:yn,min:Dn,sqrt:go}=Math,Wo=18,C1=4,kl=[0,1].map(e=>Ws.map((n,t)=>F0(t,0,e)).filter((n,t)=>t&&t!==17&&t!==18));function Ml(e,n){return e.rank-n.rank}const zl=[[1,0,1],[-1,0,1],[.8,.6,1],[-.8,.6,1],[.8,-.6,1],[-.8,-.6,1],[.8,.6,.82],[-.8,.6,.82],[.8,-.6,.82],[-.8,-.6,.82]];function Pl(){const e=hr(),n=mr.map(l=>({route:l,pose:{},drawn:!1,ox:0,oz:0,last:-1,d:0,rank:0,prevX:0,prevZ:0,fresh:!0})),t=new Map(n.map(l=>[l.route,l])),d={v:{},footBlocked:(l,h)=>d.player.footBlocked(l,h)},g=[],x=[],p=[],i=[],o=[];let m=-1,f=1/0,v=1/0,u=-1,s=0;function y(l,h,w){f=l,v=h,u=w,g.length=o.length=0;for(const k of n){const M=k.route;M.shift!=="both"&&M.shift==="night"!==w||(l-M.x)**2+(h-M.z)**2<=(Wo+C1+M.radius)**2&&g.push(k)}for(const k of kl[+w])(l-k.x)**2+(h-k.z)**2<=(C1+7)**2&&o.push(k)}function b(l,h,w,k){var M;return w>42.16&&on(k)<23.75&&on(h.y-$a(w,k))>.45?!0:(M=l.footBlocked)==null?void 0:M.call(l,w,k)}function c(l,h,w,k,M){let P=.2304;for(let L=0;L<i.length;L++){const H=i[L];if(l===H||on(l.y-H.y)>.65)continue;const N=h-H.x,z=w-H.z;if(N*N+z*z>9)continue;const q=k+H.speed*mo(H.yaw),C=M+H.speed*vo(H.yaw),Y=Dn(.4,yn(0,-(N*q+z*C)/yn(.001,q*q+C*C))),E=(N+Y*q)**2+(z+Y*C)**2;E<P&&(P=E)}return P}function a(l,h,w,k){var D,J;const M=l.pose,{x:P,z:L}=M,H=P-h.p.x,N=L-h.p.z,z=-M.speed*mo(M.yaw),q=-M.speed*vo(M.yaw),C=z-(((D=h.v)==null?void 0:D.x)||0),Y=q-(((J=h.v)==null?void 0:J.z)||0),E=C*C+Y*Y,S=h.bike&&!h.bike.sky&&Number.isFinite(h.bike.yaw),I=S?mo(h.bike.yaw):0,B=S?vo(h.bike.yaw):0,O=E>.001?Dn(S?.56:.38,yn(0,-(H*C+N*Y)/E)):0,_=H+O*C,j=N+O*Y,R=Dn(.59,yn(-.59,_*I+j*B)),$=_-I*R,G=j-B*R,X=$*$+G*G,Z=h.bike?.89:.615;let A=0,V=0;if(X<Z*Z){let ae=$,te=G;S?(ae=B,te=-I):E>.04?(ae=Y,te=-C):X<.01&&(ae=vo(M.yaw),te=-mo(M.yaw));const ee=go(ae*ae+te*te);ae/=ee,te/=ee;const K=ae*l.ox+te*l.oz,se=$*ae+G*te;(on(K)>.08?K<0:on(se)>.04?se<0:l.route.seed%2)&&(ae=-ae,te=-te);let re=1/0;for(const[ie,oe,he]of zl){const ge=ie*ae-te*oe,ke=ie*te+ae*oe,Be=$*ge+G*ke,ve=Dn(.94,go(Be*Be+Z*Z-X)-Be)*he,Pe=ge*ve,je=ke*ve;if(b(h,M,P+Pe,L+je))continue;const Ye=c(M,P+Pe,L+je,z,q),ct=Dn(.59,yn(-.59,(_+Pe)*I+(j+je)*B)),Wt=30*(S?yn(0,.7**2-(_+Pe-I*ct)**2-(j+je-B*ct)**2):0)+40*(.48*.48-Ye)+.13*ve+(Pe-l.ox)**2+(je-l.oz)**2+(oe?.5:0)+(he<1?.26:0)+(O>0&&b(h,M,P+Pe+z*O,L+je+q*O)?2:0);if(Wt<re&&(re=Wt,A=Pe,V=je),Wt<.5)break}}else if(!l.ox&&!l.oz)return;const W=A-l.ox,Q=V-l.oz,ne=go(W*W+Q*Q),F=k?1:Dn(1-Math.exp(-w*(X<Z*Z?15:7)),w*2.45/yn(.001,ne));let T=l.ox+W*F,U=l.oz+Q*F;T*T+U*U<4e-6&&(T=U=0);for(let ae=0;ae<3;ae++){let te=!1;for(let ee=-1;ee<i.length;ee++){const K=ee<0?h.p:i[ee];if(M===K||on(M.y-K.y)>.65)continue;const se=P+T-K.x,re=L+U-K.z,ie=ee<0&&S?Dn(.59,yn(-.59,se*I+re*B)):0,oe=se-ie*I,he=re-ie*B,ge=oe*oe+he*he,ke=ee<0?h.bike?.56:.485:.45;if(ge>=ke*ke||ge<1e-6)continue;const Be=go(ge);let ve=ke/Be-1;if(ee<0&&S&&b(h,M,P+T+oe*ve,L+U+he*ve)){let Pe=0,je=ve;for(let Ye=0;Ye<4;Ye++){const ct=(Pe+je)*.5;b(h,M,P+T+oe*ct,L+U+he*ct)?je=ct:Pe=ct}ve=Pe}T+=oe*ve,U+=he*ve,te=!0}if(!te)break}if(!k){const ae=P+T-l.prevX,te=L+U-l.prevZ,ee=go(ae*ae+te*te);ee>w*4.7&&(T=l.prevX-P+ae*w*4.7/ee,U=l.prevZ-L+te*w*4.7/ee)}b(h,M,P+T,L+U)&&(!k&&!b(h,M,l.prevX,L+U)?T=l.prevX-P:!k&&!b(h,M,P+T,l.prevZ)?U=l.prevZ-L:T=U=0),l.ox=T,l.oz=U,M.x=P+T,M.z=L+U,M.x>42.16&&on(M.z)<23.75&&(M.y=$a(M.x,M.z))}function r(l,h,w){var Y;s++,p.length=x.length=i.length=0;const k=yn(0,Dn(.1,h-m)),M=h<m||h-m>.3;m=h;const P=l==null?void 0:l.company;if(P==null||P.nearby.clear(),!(l!=null&&l.p)||l.atHome||l.p.y>10)return p;const{x:L,y:H,z:N}=l.p,z=w>.5,q=l.bike?32:16,C=t.get((Y=P==null?void 0:P.active)==null?void 0:Y.route);if(C&&P.actor){const E=Object.assign(C.pose,P.actor);C.d=(L-E.x)**2+(N-E.z)**2,C.rank=-1,C.talking=P.conversation===P.active,C.talking&&(E.speed=0,E.focus=1,E.yaw=Math.atan2(E.x-L,E.z-N)),p.push(C),i.push(E),P.nearby.set(P.active,E)}(u!==z||(f-L)**2+(v-N)**2>C1**2)&&y(L,N,z);for(let E=0;E<g.length;E++){const S=g[E],I=S.route;if(S===C||l.friday&&I.name==="Annex · Insulation rounds"||(L-I.x)**2+(N-I.z)**2>(Wo+I.radius)**2||!I.ramp&&on(H-I.y)>5.5)continue;S.prevX=S.pose.x,S.prevZ=S.pose.z;const B=P==null?void 0:P.identify(I);S.talking=!!B&&P.conversation===B;const O=S.talking&&S.last===s-1?S.pose:vr(I,h,w,S.pose),_=(L-O.x)**2+(N-O.z)**2+2*(H-O.y)**2;_>=Wo*Wo||(S.d=_,S.rank=B&&_<9?0:S.drawn?_-Dn(.24*_,9):_,p.push(S),!(_>49||on(H-O.y)>1.4||O.y===4.8)&&(S.fresh=S.last!==s-1||M,S.fresh&&(S.ox=S.oz=0),S.last=s,i.push(O),B&&P.nearby.set(B,O),S.talking?(O.speed=0,O.focus=1,O.activity="chat",O.chat=!0,O.yaw=Math.atan2(O.x-L,O.z-N)):(_<q||S.ox||S.oz)&&x.push(S)))}if(x.length){for(const E of o)i.push(E);if(L>9&&L<25&&on(N)<19&&i.push(F0(17,h,w),F0(18,h,w)),C&&P.actor){const E=P.actor;d.player=l,d.p=E,d.v.x=-E.speed*mo(E.yaw),d.v.z=-E.speed*vo(E.yaw),i.push(l.p);for(const S of x){const I=(S.pose.x-E.x)**2+(S.pose.z-E.z)**2;a(S,I<S.d?d:l,k,S.fresh)}}else for(const E of x)a(E,l,k,E.fresh)}if(l.friday&&on(L)<14&&on(N)<21&&H<8)for(const E of e){const S=E.pose,I=E.homeX,B=E.homeZ,O=I-L,_=B-N,j=Math.hypot(O,_),R=!E.route.crew&&H<1?yn(0,.64-j):0,$=j>.001?R/j:0,G=I+(j>.001?O*$:R),X=B+_*$,Z=R>0&&l.footBlocked(G,X);S.x=Z?I:G,S.z=Z?B:X,E.d=O*O+_*_+2*H*H,E.rank=E.route.crew?E.d*.018:E.d*.63,E.d<576&&p.push(E)}return p.sort(Ml),p}return{crowd:n,dancers:e,sample:r}}const Sl=[3168621,12887159,7418929,9615276,11763763,2902341,4540006,12019015,13287593,3757652,8668242,5864087,8550485,4208708,13603194,6912361,2180962,12303267,14469024,3695717,5844803,10183243,6055793,2633277],Al=[2573912,5532774,11363128,4810106,9062461,3561307,6776655,12683062],jl=[2241603,4473414,2894127,6376509,4409405,2304053,4479597,4732483,7825489],Tl=[14531716,3948866,9020057,11902853,2112850,7683644,12370346];function Il(e,n,t,d){let g=(e+1)*48271;const x=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,p=b=>b[Math.floor(b.length*x())],i=t||n==="cargo"||n==="scan"||n==="probe"||n==="radio",o=p(i?Al:Sl),m=p(jl),f=p(Tl),v=x(),u=i?t||v<.45?4:v<.7?3:0:v<.47?0:v<.62?1:v<.74?2:v<.88?3:v<.96?-14:17,s=x()-.5,y=!t&&n!=="cargo"&&x()<.085;return{dye:o,denim:m,edge:f,pattern:u,chest:1+s*.115+.062*(x()-.5),waist:1+s*.166+.115*(x()-.5),limbs:.974+s*.146+.064*(x()-.5),faceWidth:.94+.12*x(),faceHeight:.965+.07*x(),portrait:y?+d:(d?6:3)+Math.floor(x()*3),elder:y,tan:.71+.42*x(),warmth:x()-.5,pace:.87+.26*x(),ease:x()-.5}}function Ll(e,n,t){if(e.length<=18)return 18;const d=t?23:34;let g=0,x=0;for(const p of e)if(!(p.d>=49||Math.abs(p.pose.y-n)>1.4)&&(g+=Math.min(1,(49-p.d)/24),p.d<16&&(x+=Math.min(1,(16-p.d)/7)),g>=8&&x>=2))return d;return g=Math.min(8,g)*Math.min(1,x*.5),18+Math.floor((d-18)*Math.max(0,g-4)*.25)}const _0=[[0,18,64,-25],[6,34,75,1],[15,45,79,18],[26,53,78,35],[42,60,79,57],[58,65,79,78],[80,72,80,94],[98,74,80,102],[112,75,80,104],[130,76,84,103],[151,77,84,98],[175,73,79,86],[197,57,64,69],[211,32,35,42],[217,3,1,8]],{sin:ze,cos:st,exp:si,abs:m1,max:On,min:Z0,PI:n0}=Math,ue=(e,n)=>si(-e*e/(n*n));function ii(e,n,t=1,d=1){const g=e/t,x=(7.3*ue(n-90,27)+2.55*ue(n-85,20))*ue(g,11.8+2.2*ue(n-111,15)),p=(n-74)/(n<74?10.1:13.6),i=11.95*si(-p*p*(.91+.18*p*p))*ue(g,10.3)*(1+.0032*g*g),o=4.75*ue(g,4.25)*ue(n-65.2,5.3),m=7.95*ue(g-12.3,6.1)*ue(n-70.5,6.8);return 2.8*ue(g-9.4,3.7)*ue(n-66.3,2.45)+1.29*ue(g-17.5,3.05)*ue(n-66,4.6)-m-d*(x+i+o)}function ri(e,n){return{19:0,21:1,27:1,31:0,33:2,23:5,105:0,1:7,2:3,4:4,5:6,18:3,24:5,37:4,55:8}[e]??(n?3+(e*7+(e>>2))%3:6+(e*5+(e>>2))%3)}function Fl(e,n,t,d){const g=(n?.994:1.054)+.024*ze(e*3.16+.5),x=(n?-1:3)+2.4*st(e*1.45),p=1+.02*st(3.5*e),i=e===33?4:1.5*ze(e*.81),o=(n?.963:1.024)+.052*st(e),m=(n?.98:1.052)+.064*ze(e),f=[],{line:v}=ci(e,n,t),u=new Map;function s(y,b,c){if(y<.028)return 1;let a=u.get(b);if(a===void 0||a.back!==c<0){const l=Math.atan2(b,c)-(d?0:.4*b+.066*b*c);a={height:v(l,st(l)),back:c<0},u.set(b,a)}const r=Z0(1,On(0,(y*1e3-a.height+11+On(0,-c)*9)/(c>.56?13:26)));return 1-.963*r*r*(3-2*r)}for(let y=0;y<_0.length-1;y++){const b=_0[y],c=_0[y+1],a=_0[On(0,y-1)],r=_0[Z0(y+2,_0.length-1)],l=c[0]-b[0],h=d?1:Math.ceil(l/(b[0]<132?1.84:4.5));for(let w=0;w<h;w++){const k=w/h,M=b[0]+l*k,[P,L,H]=[1,2,3].map(N=>b[N]*(1+2*k)*(1-k)**2+c[N]*(3-2*k)*k*k+l*k*(1-k)*((1-k)*(c[N]-a[N])/(c[0]-a[0])-k*(r[N]-b[N])/(r[0]-b[0])));f.push([M/1e3,(g*P+x*ue(M-34,22)+i*ue(M-56,30))*.001,L*p*.001,H*.001])}}return f.push([.217,.002,.001,.008]),{rows:f,shade:s,sculpt(y,b,c,a){if(!d){const q=Math.atan2(b,c)-.4*b-.066*b*c;b=ze(q),c=st(q),y[0]=f[a][1]*b}const r=y[1]*1e3,l=m1(y[0])*1e3;if(c<=0){y[2]=-f[a][3]*c;return}const h=ue(l-31,17),w=y[0]<0?-1:1,k=w*st(e*18.1),M=ue(r-38,31);y[0]*=1-.017*ue(r-22,20)+.008*ue(r-67,18)+k*.011*M*c;const P=Z0(1,l/12);y[1]+=P*92e-5*k*ue(l-41,29)*ue(r-58,47);let L=-1e3*f[a][2]*c**.76;L+=h*(9*ue(r-105,13)-5.7*ue(r-104,6)-4*ue(r-123,8));const H=l-31,N=r-104-.077*H,z=On(0,1-(H/16)**2);L-=1.95*ue(H,10)*ue(N,6.3),L-=1.28*ue(N-5.8*z,2.55)*z+.99*ue(N+6.8*z,2.75)*z,L+=1.09*ue(N-8.1*z-1.7,1.85)*z,L-=4.85*ue(l-39,24)*ue(r-82,22)+(i*.7+2.62)*ue(l-36,24)*ue(r-62,26),L-=2.65*ue(l,24)*ue(r-15,11),L+=.88*ue(l-21+(r-52)*.31,4.8)*ue(r-52,12),r>42&&r<167&&l<48&&(L+=ii(l,r,o,m)),L+=1.14*ue(l,3.4)*ue(r-55,7),L-=5*ue(l,23)*ue(r-45,16)+3.4*ue(l-5,15)*ue(r-46,4)+4*ue(l,16)*ue(r-37,4.6),L+=1.79*ue(l,19)*ue(r-42,1.7)+1.72*ue(l,17)*ue(r-28,6)+1.85*ue(l-23,5.8)*ue(r-42,6.6),t&&(L+=1.4*ue(l-32,19)*ue(r-92,2.7)+1.9*ue(l-20+(r-56)*.39,2.4)*ue(r-56,15)),y[1]-=.004*ue(L+31,26)*ue(r,13)*Z0(1,c*3),y[2]=L*.001,y[1]+=P*9e-4*(1+.58*k)*ue(l-21,11)*ue(r-42,10)}}}function ci(e,n,t){const d=.39*ze(e*1.8+.7),g=!n,x=d<0?1:-1,p=g?.5+.5*ze(1.53*e+.869):t?.8:.43,i=d-.18*x;function o(m,f){const v=On(0,f),u=On(0,-f),s=m1(m);return 91+v**.73*(t?90:g?65+14*p:83)-u*(34+6*p)-28*ue(s-1.25,.148)+27*ue(s-1.62,.29)+9*ue(s-1.93,.24)+9*ue(s-.79,.24)*p+7*ue(m-i,.105)+2.2*ze(9*m+e)+2.8*st(3*m)+4*ze(4*m+e*.53)+1.6*st(21*m)}return{part:d,short:g,crop:p,sidePart:i,line:o}}function ql({who:e,female:n,aged:t,far:d,hair:g,form:x,ribbon:p}){const{part:i,short:o,crop:m,sidePart:f,line:v}=ci(e,n,t),u=[21,22,25,26,29,30,33].includes(e),s=t?"aea296":n?"49332f":"382723",y=d?6:19,b=i<0?1:-1;function c(r,l,h){const w=st(r),k=ze(r),M=On(0,-w),P=v(r,w),L=(1-l)*Math.acos((P-122)/110),H=ze(L),N=st(L),z=.46*i*ze(n0*l),q=o?-1:1,C=ue(r-f-b*.49,.65)*ue(l-.29,.39),Y=ue(l-.49,.29)*(3.8+2.6*ze(e*2.7+q*r)+1.6*st(6*r+e))+C*(4+5*(1-m))-3.2*ue(r-f,.114+.28*l)*ue(l-.18,.41),E=ue(l,.106),S=h+Y+2.25-.62*m-4*E+2.1*ue(l-.28,.19)*m1(k),I=w<0?114*w:102*w**.79,B=(1-Z0(1,l*4))*M**1.7,O=[(.087+S*.001-.004*E-.0017*m)*H*k+.006*i*l+.0022*b*C,.122+(.107+S*.001)*N+.009*z*k,.002-.001*(I+S*w)*H-.018*B];if(u){const _=On(0,Z0(1,(O[1]-.104)/.043));O[0]*=1-.07*_,O[2]*=1-.23*_,O[1]-=.009*_}return O}if(x(g,Array.from({length:y+1},(r,l)=>[l/y,.08,.1]),3,60,(r,l,h,w)=>{const k=Math.atan2(l,h),M=w/y,P=c(k,M,1.1*ze(13*k+e)+1.25*ze(18*k+4*M+e));w||(P[0]*=.88,P[2]*=.82,P[1]+=.0019*st(23*k+e)),r.splice(0,3,...P)},!1),d)return;if(!u)for(let r=0;r<116;r++){const l=((r+.41*ze(19*r+e))/116-.5)*2*n0,h=l<f?-1:1,w=ze(12*l+e),k=.5+.5*ze(1.26+r*87.81),M=[],P=[];for(let L=0;L<=8;L++){const H=L/8,N=ze(H*n0),z=l+(f-l)*.31*H+h*(.025+.061*w)*N+.056*ze(9*H+r*221)*N,q=c(z,.017+H*.964,1.1+N*(1.3+k*2.1+w)+w*1.35);q[1]-=(.001+.009*k+(o?.004:.002)*w)*(1-H)**7,M.push(q),P.push(135e-6+.0031*N**.68*(.64+.39*k))}p(r%9?g:s,M,P)}const a=t?.008:o?.026-.012*m:.011+.011*(.5+.5*ze(1.3+e*1.7));if(!u)for(let r=0;r<28;r++){const l=(r-13.5+.29*ze(r*342+e))*.092,h=l<f?-1:1,w=.125+.165*ue(l-f-b*.57,.63),k=ze(18*l+e)*.092,M=.51+.37*ze(13*l+e)+.23*ze(r*197);for(let P=-1;P<=1;P++){const L=r*167.7+e+P*43.71,H=.5+.5*ze(L),N=[],z=[];for(let q=0;q<7;q++){const C=(q/6)**1.57,Y=ze(n0*C),E=(1-C)**3,S=.019*ze(10*C+L)+.032*st(8*C+r),I=l-h*w*Y+.039*P*(1-.56*C)+k*ze(4.2*C)+S*E,B=c(I,.004+.57*C,(P===0?2:1)+H*2+3*Y),O=a*E*(.55*M+.34*H+.24*ue(l,.68));B[0]+=h*O*(.32+.18*st(r*1.212))*ue(l,.79),B[0]+=h*E*(.0017*ze(C*19+L)+.0025*st(C*13+r)),B[1]+=.0025*ze(C*16+L)*E,B[0]*=1-.076*E*ue(m1(l)-1.27,.34),B[1]-=O,B[2]-=E*(.001+.005*H+.21*O)*On(0,st(l)),N.push(B),z.push(52e-6+(P===0?.0036:.00115)*Y**.82*(.65+H*.38))}p((r+5*P)%17?g:s,N,z)}}for(const r of[-1,1])for(let l=0;l<12;l++){const h=r*(1.003+.024*l+.009*ze(l*23)),w=.5+.5*st(l*491.33+e),k=[c(h-.055*r,.19,2.8),c(h,.084,2.9),c(h+.028*r,.036,3.49),c(h+.041*r,.02,3)];k[2][1]-=.007*w,k[3][1]-=.006+.011*w,k[3][2]+=.0027*ze(l*19+e),p(l%7?g:s,k,[.001,.00135,64e-5,64e-6])}}function li(e,n){const t=n?[[.01,77,.5],[.75,85,.84],[1,81,.92],[.84,68,.78]]:[[.02,76,.49],[.23,76,.48],[.34,78,.61],[.47,82,.86],[.59,83.6,.95],[.69,81,.68],[.76,81,.75],[.83,85,.97],[.91,86,.99],[.99,84,.95],[1.02,80,.89],[.96,76,.78],[.77,67,.62]];return{rim:t,shape:(g,x,p,i)=>{const[o,m]=t[i],f=p*o,v=x*e*o,u=ue(f+.76,.36),s=ue(v+.53,.17)*ue(f+.046,.26),y=ue(v+.41,.19)*ue(f-.39,.27),b=ue(v+.74,.21)*ue(f-.05,.32),c=ue(v-.21+.33*f,.16)*ue(f-.22,.51),a=ue(f-.38-v*.27,.12)*ue(v+.09,.36),r=ue(v+.23,.34)*ue(f+.13,.25);g[0]=e*.001*(m+2.3*v+1.57*f+5*s+7.5*u*(1-o)+4.2*c+3.1*a-3.2*r-3*y-6*b-1.8*ue(f-.57,.36)),g[1]=.089+.0276*f-.0026*v,g[2]=7e-4+.0156*v*(1+.22*f-.18*u)+.0061*f+.0042*b+.0031*y-.0013*u}}}function Rl(e,n,t,d){const{rim:g,shape:x}=li(e,d);t(n,g.map(([,,p])=>[0,1,1,0,0,p]),2,26,x)}function Nl({id:e,who:n,hair:t,strand:d,far:g,form:x,ribbon:p}){const i=e===0?.206:e===4?.256:e===2?.312:.13,o=e===4?-.063:.03,m=n*2.19,f=(u,s,y=1)=>{const b=ze(u*n0),c=u**3,a=(1-u)**6,r=s+.3*ze(u*4+m)+.57*u+.117*ze(8*u+m),l=.043*(.76+.36*b-.63*c)*y;return[o*u+.008*b*ze(6*u+m)+l*ze(r),.147-(.147+i)*u+.008*c*st(3*s+m),.145-.04*a+.025*b+.016*c+.71*l*st(r)]},v=g?8:16;if(x(t,Array.from({length:v+1},(u,s)=>[s,.04,.04]),3,g?9:18,(u,s,y,b)=>u.splice(0,3,...f(1-b/v,Math.atan2(s,y),.98+.07*ze(s*12+y*5+b*.4)))),!g){for(let u=0;u<32;u++){const s=2*n0*u/32,y=u*25.77+m,b=[],c=[];for(let a=0;a<=13;a++){const r=a/13,l=r*(1-.135*(1+ze(y))*.5),h=r**5,w=f(l,s+.16*ze(8*l+y),.96+.124*st(y));w[0]+=h*.012*st(y),w[1]-=h*(.019+.022*st(y+.4)),w[2]+=h*.014*ze(y),b.push(w),c.push(15e-5+(.0018+.0018*(1+ze(y)))*ze(n0*r)**.54)}p(u%8?t:d,b,c)}for(const u of[-1,1]){const s=u*ze(n*1.8+.7)>0;for(let y=0;y<12;y++){const b=y*51.251+m+u,c=.5+.5*st(b),a=Math.floor(y/4)-1,r=y%4-1.5,l=[],h=[];for(let w=0;w<=10;w++){const k=w/10,M=ze(k*n0),P=.052+.022*(1-(1-k)**5)+.004*M+.0027*c+.006*ze(6*k+b)*k*k-.011*k**4,L=-.064+.046*k+.008*ze(6*k+a*.45)*M+.0055*a+.009*k**3+.0016*r+.0012*ze(5*k+b)+.005*(c-.5)*k*k;l.push([u*P,.172-(s?.099:.143)*k-.021*c*k*k-(.021+.016*a)*k**3,L]),h.push(75e-6+(65e-5+.0012*c)*M**.78)}p(y%7?t:d,l,h)}}}}const Dl=`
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
`,Bl=`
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
`,{PI:wn,sin:an,cos:w0,min:U1,max:Xo,abs:E1}=Math,W0=17.11,O1=10.79,Bn=(...e)=>new fe(...e);function Vl(e,n){const t=[],d=[],g=[],x=[],p=[];let i=0;function o(S,I,B=4){const O=new it("#"+S),_=t.length/3;t.push(...I.attributes.position.array),d.push(...I.attributes.normal.array);for(let j=0;j<I.attributes.position.count;j++)x.push(i,B),g.push(O.r,O.g,O.b);if(I.index)for(let j of I.index.array)p.push(_+j);else for(let j=0;j<I.attributes.position.count;j++)p.push(_+j);I.dispose()}const m="12191d",f="3e4c52",v="a83924",u="cf9d45",s="bcc2ae",y="93ffec",b=(S,I,B,O,_,j,R,$=4,G=0)=>o(S,new bt(_,j,R).rotateY(G).translate(I,B,O),$),c=(S,I,B,O,_,j,R=4)=>o(S,new tt(_,_,j,18).translate(I,B,O),R),a=(S,I,B,O,_=5)=>{const j=Bn(...B).sub(Bn(...I)),R=Bn(...I).lerp(Bn(...B),.5);o(S,new tt(O,O,j.length(),7).applyQuaternion(new _t().setFromUnitVectors(Bn(0,1,0),j.normalize())).translate(...R.toArray()),_)},r=(S,I,B,O,_,j,R)=>o(S,new eo(O,_,j,2,R).translate(0,I,B));r(m,.145,0,.37,.177,.492,.048),r(u,.247,.007,.415,.196,.497,.059),r(f,.323,.104,.382,.143,.258,.038),b(m,0,.201,-.242,.303,.103,.021);for(let S of[-1,1]){b(y,S*.101,.216,-.257,.073,.016,.009,6),a(m,[S*.145,.182,-.149],[S*.179,.102,-.259],.018),c(s,S*.179,.099,-.259,.03,.064,5);for(let I=-2;I<=2;I++)b(f,S*.208,.266,.072+I*.035,.004,.059,.017);b(v,S*.116,.264,.255,.068,.024,.009,6);for(let I of[-1,1])b(s,S*.171,.277,I*.186,.017,.013,.021,5)}b(m,0,.053,-.209,.194,.067,.094);for(let S=-3;S<=3;S++)b(s,S*.023,.059,-.259,.006,.044,.009,5);c(m,0,.37,-.098,.075,.059),c(v,0,.398,-.098,.078,.02),c(f,0,.418,-.098,.063,.029,5),b(s,0,.395,.109,.272,.013,.14,5);for(let S=-3;S<=3;S++)b(m,S*.034,.403,.109,.017,.007,.108,4,-.4);i=1,b("ffae23",0,0,-.078,.035,.013,.01,6);for(let S of[-1,1]){i=S<0?2:3,c(f,0,.08,0,.086,.029),c(u,0,.096,0,.071,.013);for(let I=0;I<30;I++){const B=I*wn/15;a(I%7===0?"d49d59":"243434",[.065*an(B),.072,.065*w0(B)],[.136*an(B+.21*S),.014,.136*w0(B+.21*S)],.011,4),I%5===0&&b(s,.041*an(B),.105,.041*w0(B),.012,.009,.022,5,B)}i=S<0?4:5;for(let I of[-1,1]){const B=.188*I;o(m,new tt(.072,.072,.066,20).rotateZ(wn/2).translate(B,0,0)),o(f,new tt(.044,.044,.075,14).rotateZ(wn/2).translate(B,0,0),5);for(let O=0;O<5;O++){const _=O*wn*.4;b(u,.228*I,.028*w0(_),.028*an(_),.009,.008,.008)}}}i=6,b("ffb122",0,0,0,.104,.014,.008,6);const l=[];for(let S=0;S<8;S++){i=S+7;const I=["dcc485","537246","ae5942","deb994"][S%4];for(let B of[-1,1])o(I,new bt(.041,.003,.081).rotateZ(-B*.283).translate(.019*B,0,0));S%2===0&&b(f,0,.009,-.01,.034,.003,.012),l.push({x:W0+.217*an(S*2.43),z:9.07-S*2.384+.412*w0(S*7.32),done:!1})}const h=new Lt;for(let[S,I,B]of[["position",t,3],["normal",d,3],["reflectance",g,3],["jointKind",x,2]])h.setAttribute(S,new rt(I,B));h.setIndex(p),h.boundingSphere=new r0(Bn(),24);const w=Array.from({length:15},()=>new Oe),k=new At({vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,glslVersion:n.glslVersion,uniforms:{...n.uniforms,rig:{value:w},firstPerson:{value:0},fit:{value:Bn(1,1,1)},outfit:{value:Bn(1,1,1)},expression:{value:new sn},affect:{value:new sn}}}),M=new Ve(h,k);M.name="Chổi 07 · Alley recycler",e.add(M);const P=new Ve(new s0(.921,1.067).rotateX(-wn/2),new At({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.003,.006,.01,.68*exp(-dot(st,st)*18.));}"}));P.position.y=.008,M.add(P);let L=7.21,H=1,N=wn,z=.61,q=null,C=0,Y=0,E=0;return M.userData.collected=0,(S,I)=>{const B=U1(.1,Xo(0,q===null?0:I-q));q=I;const O=S==null?void 0:S.p;M.visible=!O||Math.hypot(O.x-W0,O.z-L)<36;const _=O&&O.y<1&&E1(O.x-W0)<(S.bike?1.28:.88)&&E1(O.z-L)<(S.bike?3.1:1.56),j=_&&(O.z-L)*H>-.25;if(C>0){C=Xo(0,C-B);const R=C*C*(3-2*C);N=wn*(H===1?1-R:R)}else E=j?E+B:0,z+=(j?0:.662-z)*(1-Math.exp(-B*3.6)),j&&(z*=Math.exp(-B*11)),L+=H*z*B,Y+=z*B/.072,(E1(L)>=O1&&L*H>0||E>.78)&&(L=Xo(-O1,U1(O1,L)),C=1,H*=-1,z=E=0);M.position.set(W0,0,L),M.rotation.y=N,w[1].makeRotationY(I*5.12).setPosition(0,.398,-.098);for(let R of[-1,1])w[R<0?2:3].makeRotationY(R*13.74*I).setPosition(R*.179,0,-.259),w[R<0?4:5].makeRotationX(-Y).setPosition(0,.077,.13*R);w[6].makeScale(_&&an(I*15)>0?1:.001,1,1).setPosition(0,.29,-.245);for(let R=0;R<l.length;R++){const $=l[R],G=($.z-L)*H;$.done&&G>8.3&&(!O||Math.hypot(O.x-W0,O.z-$.z)>6)&&($.done=!1),!$.done&&G<.182&&G>=.099&&!C&&($.done=!0,M.userData.collected++);const X=$.done?1:C||G<0?0:U1(1,Xo(0,(.612-G)/.43)),Z=($.x-W0)*(1-X)+.048*an(8*X)*X*(1-X),A=$.z-L+.033*an(X*wn)*H,V=1-X*X;w[R+7].makeRotationFromEuler(new Gt(.417*an(X*wn),R*6.9-N+X*3.12,.7*an(X*wn),"YXZ")).scale(Bn(V,V,V)).setPosition(Z*w0(N)-A*an(N),.016+.049*X,Z*an(N)+A*w0(N))}}}const{sin:Qt,cos:Q0}=Math,ko=(...e)=>new fe(...e),Cl=ko(0,1,0),Ul={check:[21,22,25,32,44,49,51,55,56,57,80,81,82,84,88,89,90],scan:[58,59,91],cargo:[29,95,98,101],credit:[53,74,75,76,77,79,86],radio:[30],probe:[42,48,50,54,78,83,85,94,96,97],drink:[37,38,47,92,99,104,105],kettle:[34,45,46],letters:[43,52,87],paper:[102,103],date:[35,36],mix:[5],keys:[41],array:[2],sing:[93],bass:[100]},Sn=new Map(Object.entries(Ul).flatMap(([e,n])=>n.map(t=>[t,e])));function El(e,{set:n,box:t,ell:d,line:g,chain:x,form:p}){const i=Sn.get(e),o="a0adb3",m="1d2933",f="e4a045",v="6dddc4";if(i==="cargo"){n(11),t("ad7d53",.17,-.056,-.054,.296,.183,.218,1),t("866246",.17,.036,-.054,.292,.004,.029,4),t("e7d9b3",.17,.04,-.054,.123,.005,.109,1);for(let u of[.074,.266])t(m,u,-.056,-.054,.019,.192,.222,4),t(f,u,.046,-.087,.027,.009,.031,5);for(let u=0;u<14;u++)t("292d3d",.13+.006*u,.044,-.067,.001+.002*(u%2),.002,.032,4);t("9e332e",.191,.044,-.025,.055,.002,.016,4)}if(i==="scan"||i==="radio"){n(14),t(m,-.026,-.061,0,.058,.163,.061,4),t("596069",-.026,-.06,-.03,.064,.109,.009,5);for(let u=0;u<6;u++)t("1a2832",-.026,-.093+.013*u,-.037,.052,.006,.008,4);if(t(o,-.026,.022,0,.066,.017,.074,5),i==="scan"){t("ad2828",-.026,.019,-.06,.075,.069,.133,4),t(m,-.026,.019,-.128,.066,.055,.011,4),t("ff452e",-.026,.019,-.135,.047,.008,.003,6),n(11),t("dfdbbb",.067,-.068,-.028,.106,.009,.076,4),t("a22728",.059,-.061,-.051,.088,.007,.014,4);for(let u=0;u<9;u++)t("1f2126",.033+.006*u,-.061,-.017,.003,.007,.02,4)}else g(m,[-.035,.03,-.013],[-.036,.182,-.011],.007,4),t(v,-.026,.003,-.034,.026,.011,.005,6)}if(i==="kettle"){n(14);const u=-.045;if(e===34){p(o,[[-.178,.037,.037,0,u],[-.018,.046,.046,0,u],[.019,.03,.03,0,u],[.046,.023,.023,0,u]],5,14),p("64402c",[[-.099,.042,.042,0,u],[-.072,.045,.045,0,u]],4,14),p(m,[[.018,.032,.032,0,u],[.022,.032,.032,0,u],[.024,.029,.029,0,u]],4,18),p("bc9154",[[.041,.025,.025,0,u],[.047,.024,.024,0,u],[.048,.019,.019,0,u]],5,18);for(const s of[-.102,-.072,-.021]){const y=s<-.09?.043:.0465;p("c69851",[[s,y,y,0,u],[s+.003,y,y,0,u]],5,16,null,!1)}}else g("744b2e",[0,-.076,.052],[0,-.077,-.056],.015,4),g("beb9ac",[0,-.077,-.056],[0,-.137,-.207],.008,5),d("9f9c8e",0,-.138,-.239,.058,.011,.047,5),d(e===45?"c2934d":"ab5621",0,-.13,-.239,.051,.013,.041,4)}if(i==="letters"){n(11);const u=e===87?"eee2bf":e===43?"4674be":"a85949";for(let s=0;s<4;s++)t(u,.107,-.076+s*.0085,-.031,.222,.008,.172,1,0,s*.008);if(t(e===87?"a64326":"f3cb8c",.051,-.045,-.088,.115,.002,.022,1),e===87)for(let s=0;s<6;s++)t("413323",.089,-.044,-.063+s*.016,.14+.038*Qt(s),.002,.005,4);if(e!==87)for(let s=-2;s<3;s++)t("e7b25a",.071,-.044,-.025+s*.018,.164,.002,.003,1)}if(i==="paper"){n(14);const u=e===103?"eab34a":"d3e0d5";for(let s of[-1,1])t(u,-.049,-.026,s*.031,.186,.072,.006,1,-.51*s),t(u,-.049+s*.031,.023,0,.087,.072,.004,1,0,0,-s*.79);if(t("a94736",-.049,-.035,0,.163,.013,.059,1),e===103){n(1),t("1c5357",0,.212,.176,.287,.312,.122,4),t("da9854",0,.163,.24,.238,.134,.046,4),t("ffe8ad",0,.169,.265,.081,.028,.005,1);for(let s of[-1,1])x("213e43",[[s*.104,.175,.154],[s*.116,.434,.085],[s*.12,.457,-.055],[s*.116,.307,-.125],[s*.139,.136,-.066],[s*.106,.114,.156]],.018,1)}}if(i==="sing"){n(14),g(m,[.036,-.132,-.04],[-.047,.016,.064],.018,4),d("433e42",-.055,.027,.071,.034,.032,.034,5,16,10);const u=new fe(-.083,.148,.104).normalize(),s=new fe(u.y,-u.x,0).normalize(),y=new fe().crossVectors(u,s),b=(c,a,r)=>new fe(-.055,.027,.071).addScaledVector(u,r).addScaledVector(s,c).addScaledVector(y,a).toArray();for(let c=-4;c<=4;c++){const a=c*.0065,r=Math.sqrt(.034**2-a*a),l=[];for(let h=0;h<=16;h++)l.push(b(r*Q0(h*Math.PI/8),r*Qt(h*Math.PI/8),a));x(c===0?"c18355":o,l,c===0?.0024:68e-5,5)}for(let c=0;c<12;c++){const a=c*Math.PI/6,r=[];for(let l=0;l<=10;l++){const h=l*.314159,w=.034*Qt(h);r.push(b(w*Q0(a),w*Qt(a),.033*Q0(h)))}x(o,r,53e-5,5)}g("c6884e",b(0,0,-.05),b(0,0,-.044),.019,5),g("675e50",b(0,0,-.204),b(0,0,-.199),.019,5)}if(i==="bass"){n(1);const u="874330";d(u,.079,.078,-.205,.162,.153,.042,4),d(u,-.01,.087,-.205,.163,.117,.044,4),g("c98252",[.045,.082,-.205],[-.558,.294,-.21],.037,4,8);for(const s of[.024,.073])t("221f20",s,.092-.35*s,-.247,.021,.064,.007,4,0,0,-.34);t("936743",.14,.047,-.247,.031,.06,.008,5,0,0,-.34);for(let s=-2;s<=1;s++)g("d9c694",[.142,.053+s*.009,-.251],[-.559,.303+s*.009,-.251],.0013,5);for(let s=0;s<10;s++)t("b69066",-.149-s*.036,.154+s*.0125,-.247,.004,.064,.006,5,0,0,-.34);x("453539",[[.157,.073,-.168],[.137,.393,.071],[-.087,.461,.054],[-.15,.402,-.065],[-.112,.116,-.208]],.019,4)}}const ys=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function Ol(e,n,t=0){const d=(e*n+t)%1;return ys((d-.07)*5)*(1-ys((d-.48)*4.2))}function Hl(e,n,t,d,g,x=Sn.get(e)){if(!x)return null;const p=n*(.946+.008*(e%13))+e*4.872,i=1-t;if(x==="drink"||x==="date")return Xc(e,n,p,x,i,d,g);const o=i*Ol(p,.153),m=i*(.5+.5*Qt(p*3.67)),f=i*(.5+.5*Q0(p*1.91)),v=x==="sing"||x==="bass",u=e>=102,s=x==="keys"||x==="kettle"||x==="mix"||x==="array",y=(n*.19+e%2*.5)%1,b=u&&y>.11&&y<.45;return{job:x,c:p,lift:o,beat:m,move:f,chat:b,active:i,lean:u?.015+.084*o:s?.262+.079*f:v?.028:.105+.093*m,pitch:x==="scan"?-.47*o:v?-.03:u?-.31+.28*o:s?-.49+.16*f:-.507+.32*o,yaw:x==="scan"?.61*Q0(p*.67)*(1-o):u?.087*Q0(p):.157*Qt(p*.87),turn:Qt(p*1.94)*(s||v?.137:.063),smile:u?.47:.03}}function Gl(e,n,t,d,g,x,p,i,o){const{id:m,mesh:f}=e,v=t?1:-1,{job:u,c:s,lift:y,beat:b,move:c,active:a}=d,r=f.scale.y,l=(L,H,N)=>i.set(L/f.scale.x,H/r,N/f.scale.z),h=(L,H,N)=>i.set(L,H,N).sub(f.position).applyAxisAngle(Cl,-f.rotation.y).divide(f.scale);let w=0;if(el(e,t,d,g,i)){const{upper:L,fore:H}=e.shape,N=u==="bass"&&!t?ko(-.94,-1,.21):ko(v*.86,-1,.38);return p.copy(qt(x,i,N,L,H)),0}if(u==="radio")return o;if(u==="sing")i.set(-.272,1.177+.38*b,-.286),w=1.242+1.51*b;else if(u==="kettle")i.set(-.177,1.101+.052*c,-.247),w=1.165+.097*Qt(s*2.1);else if(u==="mix"){h(26.744+.055*Qt(s*2.11+t),1.181+.021*b,t?-.256+.07*c:.239+.082*b);const L=t?y:0;i.lerp(g.clone().add(ko(.126,.011,-.04)),L),w=1.347+1.51*L}else if(u==="keys"){const L=Math.pow(.5+.5*Qt(s*22+t*3.4),2)*a;h(29.707+.053*c,1.136-.022*L,-11.75+v*.093+.079*Qt(s*3.07+t)),w=1.29}else if(u==="drink"||u==="date")if(u==="date"&&t===(m===35?0:1)){const L=m===35?-1:1;h(22.105+L*.069,.979+.044*Qt(n*1.28)+.014*L,1.912+.024*Qt(n*.94)),w=.951}else if(m>=104)l(-.208,.692,-.348-.057*c),w=.889;else return o;else return o;const{upper:k,fore:M}=e.shape,P=i.clone().sub(x);return P.length()>k+M&&i.copy(x).add(P.setLength(k+M)),p.copy(qt(x,i,ko(v*.743,-1,.41),k,M)),w}const{sin:Je,cos:kn,exp:_l,pow:$o,abs:t0,max:o0,min:L0,sqrt:ws}=Math,Me=(e,n)=>_l(-(e*e)/(n*n)),k0=[[-3,1,-46,-38],[0,22,-66,-15],[5,33,-74,-1],[14,47,-79,20],[27,57,-78,38],[44,64,-80,61],[66,69,-79,85],[84,73,-81,99],[105,74,-79,104],[122,74,-85,104],[148,76,-84,98],[165,73,-80,90],[181,66,-73,76],[198,46,-55,58],[210,23,-30,40],[215,1,4,7]];function Yo(e){let n=0;for(;n<k0.length-2&&e>k0[n+1][0];)n++;const t=k0[n],d=k0[n+1],g=(e-t[0])/(d[0]-t[0]);return[1,2,3].map(x=>{const p=k0[o0(0,n-1)],i=k0[L0(n+2,k0.length-1)],o=(d[x]-p[x])/(d[0]-p[0]),m=(i[x]-t[x])/(i[0]-t[0]);return(1-g)*(1-g)*((1+2*g)*t[x]+g*(d[0]-t[0])*o)+g*g*((3-2*g)*d[x]+(g-1)*(d[0]-t[0])*m)})}function Zo(e,n){const t=t0(e),d=Me(t-31,18),g=t-30.6,x=o0(0,1-(g/16)**2),p=n-109.6-.075*g;return 8.4*d*Me(n-109,13)-5.3*d*Me(n-108,6)-3.3*d*Me(n-126,8)-1.95*Me(g,10)*Me(p,6.5)-1.13*x*Me(p-5.6*x,2.5)-.93*x*Me(p+6.8*x,2.8)+1.01*x*Me(p-8.4*x-1.7,2.1)+.87*Me(t-20+.33*(n-52),4.25)*Me(n-52,12)-5.55*Me(t-39,24)*Me(n-86,21)-1.85*Me(t-33,21)*Me(n-65,24)+ii(t,n,.973,.99)+1.15*Me(t,3.4)*Me(n-55,6)-5.1*Me(t,23)*Me(n-46,16)-3.7*Me(t-5,14)*Me(n-45,4)-4.6*Me(t,17)*Me(n-35,5)+1.55*Me(t,16)*Me(n-40,1.7)+2.2*Me(t,16)*Me(n-26,5)-2.8*Me(t,21)*Me(n-15,10)+2.4*Me(t-24,6)*Me(n-40,6)}function Wl(e){const{position:n}=e.attributes,t=[];for(let d=0;d<n.count;d++){const g=t0(n.getX(d)),x=n.getY(d),p=n.getZ(d),i=L0(1,o0(0,(-p-30)/26)),o=Me(x-39.8,8.9)*Me(g,19)*i,m=Me(x-83,17)*Me(g-43,20)*i,f=Me(x-116-.11*(g-31),4.7)*Me(g-34,14)*i,v=178-72*(g/76)**2,u=.51*Me(x-v,11)*L0(1,o0(0,(-p-12)/27)),s=1-.22*f-.16*Me(x-2,8)-u;t.push(s,s*(1-.355*o-.096*m),s*(1-.133*o-.047*m))}return e.setAttribute("color",new rt(t,3))}function M0(e,n,t,d,g,x){const p=new Gn(t.map(f=>new fe(...f))),i=p.getSpacedPoints(x),{normals:o,binormals:m}=p.computeFrenetFrames(x,!1);e.put(n,Tt(g,x,(f,v)=>{const u=Math.round(x*v),s=f*pn,y=d*(.025+.975*Je(v*T0)**.63);return i[u].clone().addScaledVector(o[u],y*kn(s)).addScaledVector(m[u],.6*y*Je(s)).toArray()}))}function Xl(e){const{put:n,set:t,cable:d,sphere:g,box:x,loft:p,r:i,high:o}=e;t("face",1),p("neck",[[350,75,73,4],[412,87,67,3],[437,79,60,6],[453,68,55,8],[472,57,53,10],[491,51,48,12],[514,49,48,13],[536,51,51,15],[556,53,55,15],[588,51,53,11]],0,o?46:24,(u,s,y)=>{const b=Me(t0(Je(y))-.46-.005*(s-469),.15)*Me(s-493,46);u[2]-=kn(y)*4.5*b}),t("face",2),n("face",Wl(Tt(o?192:112,o?142:96,(u,s)=>{const y=(u-.5)*pn,b=y-.36*Je(y)-.05*Je(2*y),c=-3+s*218,[a,r,l]=Yo(c),h=kn(b),w=-Je(b)*(a-3.3*Me(c-32,25)-1.6*Me(c-126,20)+1.36*Me(c-67,15)-.94*Me(c-22,20)+.72*Je(b)*Me(c-53,29)),k=h>0?r*$o(h,.76)+Zo(w,c)*h:l*-h,M=o0(0,L0(1,(.43-h)*2.4)),P=M*M*(3-2*M),L=.5-w/209,H=.961-c/209,N=(2.25-.04*w)*Me(t0(w)-23,10)*Me(c-40,11)*o0(0,h);return[w,c+N-3.4*Me(k+32,27)*Me(c+3,12),k,L*(1-P)+(.5-Math.sign(w)*.239)*P,1-o0(.04,L0(.953,H*(1-P)+.662*P))]})));for(const u of[-1,1]){const{rim:s,shape:y}=li(u,!1),b=[],c=Tt(o?40:24,s.length-1,(a,r)=>{const l=-pn*a,h=Math.round(r*(s.length-1)),w=[];y(w,Je(l),kn(l),h);const k=s[h][2];return b.push(k*.69,k*.59,k*.52),[w[0]*994,89+(w[1]*1e3-89)*.936,w[2]*1e3-2]});if(n("skin",c.setAttribute("color",new rt(b,3))),g("copper",[u*83,70,-7.5],[2.58,2.58,2.58]),o){const a=u*30.6+1.73,r=111.5,[l,h]=Yo(r),w=ws(1-(a/l)**2),k=h*$o(w,.76)+Zo(a,r)*w;g("glint",[a,r,k-.16],[.73,.55,.44],void 0,9),g("glint",[a-1.53,r+.42,k-.15-.5*u],[.29,.31,.29],void 0,7)}if(o)for(let a=0;a<28;a++){const r=a/27,l=u*(18+28*r),h=106.8+7.15*Je(T0*r)**.72+2.2*r,[w,k]=Yo(h),M=ws(1-(l/w)**2),P=k*$o(M,.76)+Zo(l,h)*M;M0(e,"hair",[[l,h,P+.25],[l+u*r,h+.7,P-1.5],[l+u*r*2.2,h+2*i()+1.1,P-2.9]],.2,3,4)}}t("hair",2);function m(u,s,y=0){const b=kn(u),c=Je(s*T0/2),a=90+88*o0(0,b)+51*L0(0,b)-14*Me(t0(u)-1.29,.24)-5*Me(u-.03,.15)+2.4*Je(7*u)+1.4*kn(13*u)+.7*Je(31*u),r=a+(215-a)*c,[l,h,w]=Yo(r),k=(.8+5*L0(1,c*7)+y)*kn(s*T0/2),M=-(l+k)*Je(u),P=(b>0?h*$o(b,.76)+Zo(M,r)*b:w*-b)-k*b;return[M,r+(9+y)*c,P+c*c*6]}n("hair",Tt(o?108:72,24,(u,s)=>m((u-.5)*pn,s))),g("hair",[0,139,75],[64,70,49]),g("hair",[-4,175,114],[54,51,51],[.24,.06,-.28],32),g("web",[0,167,102],[54,21,40],[.7,0,0]);const f=o?272:107;for(let u=0;u<f;u++){const s=((u+.83*i())/f-.5)*pn,y=i()*9,b=i(),c=[];for(let a=0;a<=9;a++){const r=a/9,l=Je(r*T0),h=(.29+.13*Je(4*s)+.08*Je(s*12))*l*Me(s,1.32),w=m(s+h+.038*Je(5*r+14*s)*l,r*.89,l*(.8+b*5.1));w[2]+=r**3*(84+y),w[1]+=l*y-r**5*14,a||(w[1]-=i()*5),c.push(w)}M0(e,u%5?"hair":u%10?"silk":"strand",c,.64+i()*(o?1.64:2.34),o?5:4,o?22:12)}for(let u=0;u<(o?86:31);u++){const s=[],y=i()*pn,b=i()*pn,c=u%7===0;for(let a=0;a<=12;a++){const r=a*.49+b,l=y+a*.095,h=49+i()*6+(c?8:0);s.push([-4+kn(r)*h,175+Je(r)*h*kn(l),114+Je(r)*h*Je(l)])}M0(e,u%5?"hair":"silk",s,c?.51:1+2.5*i(),4,o?24:14)}for(const u of[-1,1]){for(let y=0;y<(o?46:20);y++){const b=i(),c=16*i(),a=9*i(),r=u*(69+b*4);M0(e,y%6?"hair":"silk",[[u*(44+b*6),181,-64+b*15],[u*(63+b*5),160,-53+b*20],[r,132,-39+b*19],[u*(75+b*3),104+c,-16+b*16],[u*(72+b*3),94+c,-10+b*32],[r,73+a,3+c]],.54+i()*1.25,4,o?16:9)}const s=[[[22,183,-78],[31,171,-88],[46,151,-82],[58,122,-72],[62,93,-65],[55,63,-68],[51,27,-62],[61,7,-55]],[[43,175,-67],[59,160,-70],[68,129,-60],[73,96,-46],[70,71,-43],[60,39,-58],[63,21,-52]],[[50,171,-65],[67,156,-49],[74,126,-35],[78,97,-25],[72,68,-22],[71,43,-30],[76,28,-38]],[[7,185,-77],[15,171,-91],[24,160,-91],[29,149,-89],[33,142,-84]]];for(let y=0;y<s.length;y++)for(let b=0;b<(y===3?u===1?0:3:o?10:5);b++){const c=(i()-.5)*5,a=(i()-.5)*47,r=3*i(),l=i()*pn,h=s[y].map(([w,k,M],P)=>{const L=P/(s[y].length-1),H=Je(7*L+l);return[u*(w+c+H*2.4+(u===1?10*Je(T0*L):0)),k+L*L*(a+(u===1&&y===0?34:0)),M-r+H*1.3]});M0(e,b%4?"hair":"strand",h,(.21+.61*i())*(y===3?.65:o?1:1.48),4,o?23:13)}}for(let u=0;u<26;u++){const s=(i()-.5)*120;M0(e,"hair",[[s*.7,153,92],[s,107,105-t0(s)*.31],[s,61,78-t0(s)*.21],[s*1.1,1+40*i(),64-t0(s)*.31]],.32+i()*1.5,4,10)}for(let u=0;u<(o?92:48);u++){const s=(u/(o?91:47)-.5)*2.44,y=u*541.49,b=.5+.5*Je(y),c=3+7*b,a=[];for(let r=0;r<6;r++){const l=r/5,h=(1-l)**3,w=m(s-(.066*Je(y)+.035)*h+.154*l+.014*kn(5*l+y),.012+l*.201,1.27);w[1]-=c*h,w[2]-=(1.8+1.3*b)*h,a.push(w)}M0(e,u%5?"hair":"silk",a,.44+b*.43,3,o?11:7)}t("link",2);const v=-1;x("rubber",[v*75,67,11],[18,43,29],4,[.22,0,0]),x("alloy",[v*84,67,11],[4,39,24],1.8,[.22,0,0]),x("glass",[v*87,67,11],[4,36,22],1.8,[.22,0,0]),x("lamp",[v*89.2,67,9],[1,21,3],.4,[.22,0,0]);for(const u of[54,80])for(const s of[-5,5])g("copper",[v*89,u,11+s+(u-67)*.22],[1.15,1.35,1.35]);for(let u=0;u<5;u++)x("body",[v*89.5,61+2.5*u,15+u*.48],[1.3,1,5],.35);for(let u=0;u<2;u++){const s=v*(78+6*u);d(u?"body":"rubber",[[s,51,9],[s,33,11+u*5],[s*.9,-5,32+u*5],[s*.69,-58,29]],1.59,7),d("copper",[[s,45,9],[s,51,9]],2.26,8)}}const{sin:Jt,cos:Kt,abs:s1}=Math,gt=(e,n)=>Math.exp(-(e*e)/(n*n));function ks(e,n){return(t,d,g)=>{const x=-Jt(g)*e,p=Kt(g),i=-d,o=n?gt(i-125,61):gt(i-242,96),m=n?gt(i-295,52):gt(i-90,56)+.9*gt(i-360,49),f=.12*i+x*2.7+p*Jt(i*.016),v=m*(3.7*Jt(f)+1.8*Jt(1.63*f+2.6));t[0]+=e*(x*v+o*(n?3*x-2:4*x+3)),t[1]+=m*(x*5+Jt(g*3+i*.033)*3),t[2]+=(n?9:-7)*o-p*v,n||(t[0]*=1-.117*gt(i-419,134),t[2]+=gt(i-80,67)*(6+Math.max(0,-p)*13)+p*gt(i-419,125)*5)}}function $l(e,n,t){const d=Kt(t),g=-n,x=gt(g-214,56)*(3.4*Jt(.142*g+2.9*Jt(t))+1.5*Kt(7*t-.046*g));e[0]-=Jt(t)*x,e[2]-=d*x+5*gt(g-172,62)}function Yl(e){const{box:n,sphere:t,cable:d,set:g,loft:x,put:p,high:i}=e;g("shell",1);const o=[[20,144,103,7],[23,163,116,6],[45,154,111,6],[57,151,108,5],[68,146,104,4],[87,139,101,3],[108,133,96,2],[128,129,94,1],[140,132,97],[152,129,94],[167,133,99],[192,137,103],[216,146,111,-3],[242,153,119,-8],[269,159,126,-13],[293,160,125,-12],[316,158,118,-8],[343,154,110,-3],[365,159,101,2],[387,170,95,4],[409,165,89,5],[426,145,82,6],[446,107,74],[460,76,60]],m=(s,y,b)=>{const c=gt(y-115,65)*Jt(4*b+y*.064);s[1]+=c*7,s[2]-=Kt(b)*c*3.5,Kt(b)>0&&(s[2]-=gt(y-278,59)*gt(s1(s[0])-72,53)*13),s[2]-=gt(y-129,68)*Math.max(0,-Kt(b))*8};x("coat",o,2.25,i?48:28,m),x("web",[[401,93,84,6],[438,85,82,7],[448,69,66,7],[454,64,63,8],[458,70,65,9],[465,68,67,8],[471,61,62,10],[487,60,61,11],[491,59,60,10],[492,44,47,12]],1.7);for(let s=0;s<5;s++){const y=Array.from({length:25},(b,c)=>{const a=pn*c/24;return[-63*Jt(a),466+s*5+3*Jt(3*a+.52*s),10-63*Kt(a)]});d(s===1?"rim":"rubber",y,1.65,5,48)}const f=(s,y,b=0)=>{const c=(s-.5)*pn;return[-(96+9*y+b)*Jt(c),397+y*(107-39*Kt(c)-10*Kt(2*c))+Jt(5*c)*3*y,9-(104+y*10+b)*Kt(c)]};p("coat",Tt(64,10,f));for(const s of[.04,.84,.93,1])d(s===.84?"rim":s===.93?"orange":"rubber",Array.from({length:33},(y,b)=>f(b/32,s,1)),s===1?3.5:s===.93?1.25:1.9);function v(s){const y=o.filter(([b])=>b>=45&&b<=387).map(([b,c,a,r=0])=>{const l=-Math.asin(s/c),h=[s,b,r-(a+2)*Kt(l)];return m(h,b,l),h});return s?y.push([s,397,-91]):y.push([0,400,-98],[0,424,-104],[0,455,-108]),y}const u=v(0);d("rubber",u,8),d("alloy",u.map(([s,y,b])=>[s,y,b-6]),2.5),n("alloy",[0,446,-113],[10,17,6],2),n("body",[0,425,-115],[12,32,3],1);for(const s of[-1,1]){g("shell",1);for(let c=0;c<2;c++)d(c?"rubber":"rim",v(s*(22+c*3)),1.55);if(i)for(let c=0;c<u.length-1;c++){const[a,r]=[1,2].map(l=>(u[c][l]+u[c+1][l])*.5);n("rim",[s*8,a,r-1.5],[1.3,6,2])}for(let c=0;c<3;c++)n("tape",[s*(51+c*7),320-c*2,-129+c*2],[4,14,2],0,[.44,s*-.24,-.38]);n("web",[s*73,113,-76],[74,86,20],8,[.09,-s*.45,-s*.15]),n("rubber",[s*75,144,-86],[76,19,7],3,[.14,-s*.45,-s*.15]),n("copper",[s*54,144,-101],[19,3,3],1,[0,-s*.45,-s*.15]),g("rig",1);const y=[[s*113,68,-53],[s*101,178,-74],[s*90,287,-132],[s*112,382,-81],[s*131,425,-42],[s*131,434,33],[s*116,355,94],[s*102,170,81],[s*119,76,63]];for(let c=-3;c<=3;c++)d(c===0?"rubber":"web",y.map(([a,r,l])=>[a+c*5.4,r,l]),5.2);for(const c of[-1,1])d("rim",y.map(([a,r,l])=>[a+c*18.8,r,l-3]),1.1);for(const[c,a,r]of[[297,-131,.23],[213,-96,-.4]]){const l=s*(c===297?91:99);n("body",[l,c,a],[47,43,16],4,[r,0,.1*s]),n("alloy",[l,c,a-7],[42,34,6],2,[r,0,.1*s]),n("rubber",[l,c,a-11],[32,23,5],1,[r,0,.1*s]),n("web",[l,c,a-15],[34,12,5],1,[r,0,.1*s])}for(let c=0;c<4;c++)n("tape",[s*115,384+6*c,-87+3*c],[26,2,1],0,[.5,0,-s*.27]);const b=s<0?9:12;g("shell",b),x("coat",[[-314,31,38],[-276,53,56],[-250,61,57],[-236,54,57],[-207,56,58],[-171,56,61],[-151,59,64],[-109,61,67],[-68,66,72],[-21,70,82],[15,65,71,0,-5*s],[43,44,52,0,-13*s],[55,22,30,0,-24*s],[58,0,0,0,-31*s]],2.5,i?36:22,$l),x("orange",[[-149,65,68],[-120,67,69],[-65,71,77],[-19,75,86],[12,70,76,0,-3*s],[31,60,64,0,-10*s],[42,49,57,0,-14*s],[52,37,43,0,-21*s],[59,20,25,0,-30*s],[62,2,6,0,-37*s]],2.2),d("web",[[s*99,437,-14],[s*126,442,-13],[s*152,435,-11],[s*180,421,-10]].map(([c,a,r])=>[c-s*165,a-387,r]),5);for(let c=0;c<3;c++)d("rim",[[s*53,-180-10*c,-17],[s*54,-193-10*c,3],[s*55,-196-12*c,26]],1.2,4);x("web",[[-188,63,68],[-145,67,72]],1.4),x("tape",[[-176,66,70],[-156,68,73]],1.4);for(const c of[-1,1])d("rubber",[[-s*4,54,c*16],[s*43,23,c*40],[s*59,-46,c*52],[s*56,-143,c*43]],2.1);n("rubber",[s*73,-68,0],[9,85,67],4),n("web",[s*77,-68,0],[6,77,59],2);for(let c=0;c<3;c++)n("tape",[s*81,-58+c*12,0],[1,7,33],0,[.31,0,0]);if(n("orange",[s*81,-87,0],[2,3,41]),g("shell",b+1),x("coat",[[-245,39,41],[-218,43,40],[-205,46,47],[-177,47,48],[-141,49,53],[-111,54,57],[-83,55,59],[-56,55,58],[-39,54,57],[-21,51,54],[4,49,52],[25,39,41],[34,27,29]],2.5),x("rubber",[[-247,43,44],[-212,49,48],[-201,50,51]],1.2),n("web",[s*52,-103,-3],[16,124,73],7,[.02,0,-s*.05]),s===-1){n("body",[-60,-113,-5],[16,80,51],6),n("glass",[-70,-113,-5],[6,71,44],2);for(let c=0;c<7;c++)n(c<3?"lamp":"rim",[-74,-136+c*7,-9+c],[1,2,10+2*c])}g("gloves",b+2),x("web",[[-35,31,41],[-13,35,42],[5,34,36],[22,31,34]],1),d("rim",[[s*20,-24,-26],[s*27,-35,-11],[s*28,-36,15],[s*19,-37,33]],1.6,5),t("rubber",[0,-47,0],[29,61,47],[.11]),n("web",[s*21,-56,-2],[19,61,68],8);for(let c=0;c<4;c++){const a=-31+c*20,r=[66,71,67,55][c];d("rubber",[[s*6,-72,a],[s*10,-98,a],[s*2,-96-r*.47,a-3],[-19*s,-79-r,a-6]],9.4,8),t("coat",[s*26,-80,a],[11,17,10])}d("web",[[0,-24,-25],[-s*20,-61,-48],[-s*27,-96,-44]],14,9)}g("rig",1),n("web",[0,264,-148],[180,27,13],5),n("body",[15,264,-158],[62,35,17],4);for(const s of[-6,4,32,37])n("alloy",[s,264,-166],[3,21,3]);n("orange",[17,264,-168],[13,21,4],1);for(let s=0;s<6;s++)n("rim",[54+s*5,264,-156],[1,20,2]);g("pack",1),n("web",[0,255,112],[241,317,93],25),n("rubber",[0,258,159],[213,300,63],19),n("body",[0,266,189],[181,264,32],13),n("coat",[0,268,205],[164,245,14],5);for(const s of[-1,1]){n("alloy",[s*94,258,196],[10,239,15],4),n("web",[s*120,232,132],[46,151,74],10);for(let y=0;y<4;y++)n("rubber",[s*124,197+21*y,164],[41,11,11],3);for(let y=0;y<5;y++)t("alloy",[s*75,162+50*y,213],[3,3,3],[],9)}for(let s=0;s<9;s++)n("rubber",[0,164+s*10,214],[128,7,8],2),n("rim",[0,166+s*10,218],[121,1.5,3]);n("orange",[0,313,214],[131,93,9],3);for(const s of[14,28,39])n("web",[s,284,219.5],[3,18,2]);for(const s of[276,292])n("web",[21,s,219.5],[14,3,2]);for(let s=0;s<12;s++)n("alloy",[-44+8*s,334,228],[1,3,2]);n("rubber",[0,322,222],[116,49,10],4);for(let s=0;s<12;s++)n(s<7?"lamp":"body",[-44+8*s,321,228],[5,14,4]);for(let s=0;s<3;s++)n("tape",[-44+16*s,284,220],[9,18,2],0,[0,0,-.42]);for(let s=0;s<2;s++){const y=s*31+20;d("alloy",[[y,399,164],[y,423,164]],11,10),d(s?"red":"rubber",[[y,424,164],[y+13,468,150],[121+s*8,419,81],[149,419-s*7,57],[149,415,-48],[140,372,-83]],5,8);for(let b=0;b<4;b++)d("body",[[y,424+b*4,164],[y,426+b*4,164]],7,7)}d("rubber",[[-69,398,152],[-69,526,154]],5,8),d("body",[[-69,514,154],[-69,565,154]],3,8),d("copper",[[-69,552,154],[-69,557,154]],4,9)}function Zl(e){const{box:n,sphere:t,cable:d,set:g,loft:x,high:p}=e;g("pants",0),x("cloth",[[-103,53,55,11],[-95,99,78,13],[-85,149,105,13],[-73,174,119,14],[-56,183,126,14],[-37,184,128,13],[-12,181,127,11],[14,174,122,9],[37,165,117,7],[57,154,109,6],[70,140,99,5]],1.33,p?56:30,(i,o,m)=>{const f=Math.max(0,-Kt(m));i[2]+=f*gt(o+53,62)*(gt(s1(i[0])-84,56)*13-gt(i[0],18)*8),i[1]-=f*gt(o+83,39)*gt(s1(i[0])-86,52)*24}),x("web",[[12,176,124,8],[15,179,126,8],[48,163,118,6],[52,159,114,6]]),n("rubber",[0,32,-117],[63,36,12],4),n("alloy",[0,32,-125],[47,25,6],3),n("body",[0,32,-129],[34,14,4],2),n("orange",[0,32,-132],[21,4,3],1),d("web",[[0,-89,-88],[0,-66,-107],[0,-42,-115],[0,12,-117]],2.1,5);for(const i of[-1,1]){n("cloth",[i*75,33,-102],[13,49,8],2,[.12,-i*.4,0]),d("rim",[[i*53,12,-112],[i*109,-8,-93],[i*159,-32,-53]],1.45);const o=[[i*34,-10,138],[i*71,-8,138],[i*103,-12,127],[i*123,-19,114]];d("web",o,5.4),d("rim",o.map(([m,f,v])=>[m,f+4,v+3]),1.1)}for(const i of[-1,1]){const o=i===-1?3:6;g("pants",o),x("cloth",[[-471,46,52],[-445,60,65],[-422,61,67],[-401,64,71],[-372,68,74],[-347,66,73],[-307,71,78],[-244,73,84],[-182,79,94],[-138,86,101],[-112,90,108],[-81,91,114],[-54,90,114],[-27,84,102],[0,71,85],[27,51,64]],1.74,p?40:24,ks(i,!1));for(const m of[-1,1])d("web",[[i*82,-103,29*m],[i*79,-206,29*m],[i*64,-305,29*m],[i*55,-367,21*m]],1.8,5);n("cloth",[i*98,-197,9],[25,126,106],10);for(let m=0;m<2;m++)n("web",[i*112,-174,37-53*m],[9,53,15],3),n("alloy",[i*117,-191,37-53*m],[5,12,12],2);n("web",[i*80,-181,9],[40,155,114],13,[.05,0,.03]),n("rubber",[i*101,-131,10],[12,50,113],5);for(const m of[-23,39])n("rim",[i*106,-149,m],[7,16,17],2);d("web",[[i*42,-36,-88],[i*60,-187,-64],[i*47,-345,-59]],2),g("pants",o+1),x("cloth",[[-414,44,43],[-332,47,55],[-306,51,59],[-283,53,61],[-256,51,61],[-209,54,62],[-164,61,68],[-105,64,69],[-68,62,66],[-37,57,63],[0,61,64],[26,52,46]],2.4,p?40:24,ks(i,!0));for(const m of[-92,-232]){const f=m===-92?69:58;x("web",[[m-12,f,f+4,6],[m-9,f+2,f+6,6],[m+9,f+2,f+6,6],[m+12,f,f+4,6]]),n("body",[i*(f+2),m,14],[9,24,41],4),n("rim",[i*(f+7),m,7],[4,16,15],1)}d("rim",[[i*44,-138,-44],[i*42,-203,-39],[i*40,-249,-40],[i*44,-300,-38]],2),n("web",[0,-19,-55],[108,126,43],21),n("body",[0,-16,-75],[89,92,18],8);for(let m=-2;m<=2;m++)n("rubber",[0,-17+15*m,-85],[72-9*s1(m),6,6],2);g("boots",o+2),x("rubber",[[-84,60,144,-64],[-73,67,146,-64],[-51,66,147,-64],[-33,65,138,-59],[-11,57,121,-47],[16,54,87,-20],[47,57,69,-3],[103,61,75,0],[116,60,68],[119,34,51]]),x("web",[[-54,67,147,-65],[-32,65,139,-60],[-12,60,124,-49],[24,54,81,-10],[87,62,77],[100,64,77]],1.3),x("rubber",[[-65,54,59,-146],[-59,61,68,-146],[-45,62,70,-145],[-34,59,66,-145],[-24,55,60,-142],[-18,51,56,-138],[-13,45,49,-129],[-10,34,37,-121],[-8,18,16,-113]],.8,p?36:20,(m,f,v)=>{m[0]-=i*3.5*Kt(v),m[1]+=Math.max(0,(-m[2]-162)*.104)});for(const m of[-1,1])d("rim",[[m*41,-13,-86],[m*47,-22,-126],[m*49,-27,-167],[m*31,-29,-197],[0,-29,-205]],1.45,5),d("web",[[m*38,8,-95],[m*54,-21,-99],[m*64,-38,-72],[m*56,-35,12],[m*56,25,26]],3.2,5);d("web",[[0,86,69],[0,127,78],[0,138,60],[0,110,52]],6.5,6);for(let m=0;m<11;m++)n("rubber",[0,-86,-187+24*m],[m===0||m===10?78:105,11,15],3,[0,.04*i,0]);for(let m=0;m<6;m++){const f=2+m*15,v=-105+Math.min(42,11*m);for(const u of[-1,1])t("alloy",[u*33,f,v],[5,5,5],[],10),d("rubber",[[u*33,f,v],[0,f+6,v-21],[-u*33,f+9,v+5]],3.2)}}}function H1(e,n){const t=new fe,d=new fe;for(const g of e.children){if(g.userData.finish!=="cloth")continue;const{position:x,normal:p}=g.geometry.attributes;for(let i=0;i<x.count;i++){const o=x.getX(i)+n,m=x.getY(i),f=x.getZ(i)-.01;if(m<-.132||m>.015)continue;const v=.78*_n.smoothstep(Math.abs(f),.046,.094)*(1-_n.smoothstep(Math.abs(m+.046),.036,.081));t.set(.5*o,.44*(m+.028),f).normalize(),d.fromBufferAttribute(p,i).lerp(t,v).normalize(),p.setXYZ(i,d.x,d.y,d.z)}}}async function Kl(e=1,n=!1,t=!1){const d=await new Es().loadAsync("./cover/skin.webp");d.colorSpace=la,d.anisotropy=8;const g=Ac(Sc(d),e,n);Xl(g),Yl(g),Zl(g),t&&(br(g),xr(g));const x=g.finish(),p=x.bones;H1(p[0],0),H1(p[3],-at.hip),H1(p[6],at.hip);for(const f of[0,3]){for(const v of p[4+f].children)v.geometry.scale(.88,1,.915);for(const v of p[5+f].children)v.geometry.scale(.86,1,1);for(const v of p[9+f].children)v.geometry.scale(.835,1,.864);for(const v of p[10+f].children)v.geometry.scale(.862,1,.888);for(const v of p[11+f].children)v.userData.part==="gloves"&&v.geometry.scale(.96,1,.96)}const i=(...f)=>new fe(...f),o=i(0,-1,0);function m(f,v,u,s){const y=u.clone().sub(v);p[f].position.copy(v),p[f].scale.y=y.length()/s,p[f].quaternion.setFromUnitVectors(o,y.normalize())}p[0].position.y=p[1].position.y=at.pelvis,p[2].position.set(0,at.pelvis+at.chin,-.009);for(const f of[-1,1]){const v=f<0?0:3,u=i(f*at.hip,at.pelvis,0),s=i(f*at.stance,.0915,-.009+f*.015),y=qt(u,s,i(f*.1,0,-1),at.thigh,at.shin);m(v+3,u,y,Dt.thigh),m(v+4,y,s,Dt.shin),p[v+5].position.copy(s),p[v+5].rotation.y=-f*.1;const b=i(f*at.shoulder,at.pelvis+at.clavicle,-.007),c=b.clone().add(i(f*.062,-Math.sqrt(at.upper**2-.062**2-.027**2),.027)),a=c.clone().add(i(f*.014,-Math.sqrt(at.fore**2-.014**2-.069**2),-.069));m(v+9,b,c,Dt.upper),m(v+10,c,a,Dt.fore),p[v+11].position.copy(a),p[v+11].rotation.set(.18,-f*.1,.035*f)}return x.root.updateMatrixWorld(!0),x}async function Ql({mesh:e,mat:n}){const{root:t,materials:d}=await Kl(0,!0,!0),g=[[],[],[],[],[]];t.traverse(i=>{var w;if(!i.isMesh)return;const o=i.geometry,m=i.parent.userData.joint,f=o.attributes.position.count,v=i.material,{finish:u,part:s}=i.userData,y=u==="face"?1:v.map===d.orange.map?3:v.map?2:u==="lamp"?4:0,b=s==="support"||s==="pinch",c=b?s==="support"?19:20:u==="hair"||u==="silk"||u==="strand"?3:u==="skin"||u==="nail"||s==="face"&&u!=="copper"?2:v.metalness>0||u==="lamp"?4:1,a=new Float32Array(f*3),r=new Uint8Array(f*2),l=new Uint8Array(f).fill(y);for(let k=0;k<f;k++)if(v.color.toArray(a,k*3),r[k*2]=m,r[k*2+1]=c,b){const M=((w=o.attributes.color)==null?void 0:w.getX(k))??1;a[3*k]*=.69*M,a[3*k+1]*=.536*M,a[3*k+2]*=.455*M}else if((u==="skin"||u==="nail")&&(s==="hands"||s==="jersey")){const M=-o.attributes.position.getY(k),P=s==="hands"?_n.smoothstep(M,.018,.115):0,L=Math.abs(o.attributes.normal.getZ(k)),H=P*_n.smoothstep(L,.48,.96),N=P*Math.max(0,1-200*Math.min(Math.abs(M-.086),Math.abs(M-.108))),z=u==="nail"?1:.94-.3*H-.14*N;a[3*k]*=z*(.74-.04*P),a[3*k+1]*=z*(.67-.107*P),a[3*k+2]*=z*(.62-.095*P)}if(o.attributes.color){if(!b)for(let k=0;k<a.length;k++)a[k]*=o.attributes.color.array[k];o.deleteAttribute("color")}o.setAttribute("reflectance",new St(a,3)),o.setAttribute("jointKind",new St(r,2)),o.setAttribute("paintId",new St(l,1)),g[s==="gloves"?0:s==="shell"||s==="rig"||s==="pack"?1:s==="hands"||b?3:s==="jersey"?4:2].push(o)});const x=g.flat(),p=Io(x);if(!p)throw Error("Incompatible character streams");return p.userData.wardrobe=gr(g),p.setDrawRange(...p.userData.wardrobe.street),e.geometry=p,e.frustumCulled=!1,x.forEach(i=>i.dispose()),n.uniforms.fit.value.set(1,1,1),n.uniforms.complexion.value.set(1,1,1),Object.assign(n.uniforms,{skinPlate:{value:d.face.map},weaveMap:{value:d.coat.map},wearMap:{value:d.orange.map}}),n.defines.LAN_HERO=1,n.side=An,n.needsUpdate=!0,p.index.count/3}const be=(...e)=>new fe(...e),xa=()=>new Oe,ya=be(0,-1,0),v1=()=>new _t,{sin:ce,cos:ye,PI:ut}=Math,De=(e,n=0,t=1)=>Math.min(t,Math.max(n,e)),Ms={1:[1.015,.948,1.02],7:[.897,.924,.872],19:[.945,1.085,.871],21:[1.04,1.103,1.071],22:[1.055,.976,1.07],23:[.975,1.045,.987],25:[1.025,1.126,1.064],26:[1.015,1.084,1.029],27:[1.03,1.132,1.045],31:[.958,1.114,.902],33:[1.004,1.091,.981],34:[1.032,.957,1.029]},fi=new Set([2,4,5,22,23,26,27,30,32,33,34,35,36,39,40,41,43,45]),wa=[["21494b","263340","e2af42","b36d45","21191b"],["706748","342f2d","d8d5ad","a26240","171419"],["8d3932","282f3b","f9c96d","c07c59","1b1514"],["302c46","1f2429","3cd7d9","b57149","17212c"],["6b2346","201f32","5be1bd","ca8a67","2d1529"],["262637","2e333b","f85b86","a96343","201b25"],["bc8148","262928","ffe674","b66b44","191418"],["5f7283","2d302b","eff7e7","ad6b4c","251a19"],["18594a","453736","e6c08b","d08761","241716"]],i1={102:["a03d3b","2a3039","f5bb6b","c97d56","271619"],103:["eab54c","374f62","b33c39","da9565","231716"],104:["426d75","242f35","bad5c4","ab6949","30231f"],105:["715771","36424d","e3be95","b67959","9e9588"],35:["4d6768","243139","ffcd98","ca8a67","291c25"],36:["913f44","232936","c9e2d8","b57149","171719"],86:["683c4d","1c2931","f1949a","bb7255","1a0d11"],87:["2c514d","1b2425","6de6c7","be7648","1b1916"],88:["1e2429","1b1e28","d93729","cc865c","271c18"],89:["78503a","343534","fcbd49","bd784d","241718"],90:["305663","233441","97ffdb","d99871","171315"],91:["323643","272329","f12828","9c5f47","1c1316"],93:["27252b","291c1b","ff69a6","b67c5d","5b112f"],1:wa[1],60:["595a7b","292e3e","f6dda3","b76843","281821"],61:["376156","222635","c7e8df","a46646","241817"],62:["a5493b","452834","e8ab65","c68757","231718"],63:["7a664d","212b32","e8bd72","9b6041","161419"],80:["334065","202d43","d0aa61","ad7758","282023"],81:["934738","342839","decab5","9e6046","211e1d"],82:["d9c794","634549","4c7989","c27b56","2a1919"],83:["1b5667","233543","ffe9a9","955638","181420"],84:["926031","34363a","d8f5ef","995739","282220"],85:["234460","242839","cef1d1","b3704a","26191d"],55:["d3d7bf","32454e","619b88","b17456","373735"],56:["4d746c","2f373c","d6a862","af6644","261619"],57:["44568b","232a32","8ed1cc","ba7955","191715"],41:["416067","31303b","e6ce91","aa6648","201716"],42:["77634d","2b302e","e08d3b","986145","2d201d"],43:["692838","32232e","d8a956","bd7959","21191a"],44:["276378","243445","c5dfa6","a06443","1a1513"],45:["9a482b","402e23","d8bd7c","aa6741","261e1c"],46:["3b5746","333130","d09743","ab6c45","261d1c"],19:["87aca2","759b99","eed6b4","c89070","655c56"],20:["97bac3","232737","f8f1e4","b17352","211d19"],21:["3e5662","283445","fbc85d","a96948","777168"],22:["ce6b2b","26344c","eeeac8","b67d57","211a17"],23:["398481","1e494a","e7f9ec","ca8765","312522"],24:["785143","373639","e6b572","c47d55","221a19"],25:["e28433","343843","f4e6b9","b0805c","3e3530"],26:["303b40","394248","dd5448","a56545","221d17"],27:["324a53","243138","bfa382","955637","453b32"],28:["667a71","293533","f7ce80","bc8256","28201a"],29:["7d3831","423d3a","f7b141","ac6a43","191714"],30:["2e5356","293337","ec6856","ba805b","2e1d19"],31:["663f67","331f2b","fccf8a","c38864","958779"],32:["b0d6d3","609591","d9faef","d69667","241b17"],33:["8f2d31","35302d","ffdca7","b97450","231b17"]};function zs(e,n,t=!1,d=!1){const g=!!F0(n).seat,x=n>=60&&n<=73,p=n>=102||x||n>=74&&n<=82||[4,11,13,14,16,18,20,31,35,36,37,38,39,40].includes(n),i=[19,21,27,31,105].includes(n),o=n===19,m=n===33,f=n===23||n===32||n===55,v=p||f||o||m||[20,24,28,31].includes(n),[u,s,y,b,c]=i1[n]||wa[e],a=n===55?!1:e%2===0,r=n===23||n===57||n<19&&[0,2,3,5,6,8].includes(e),l=n&&n!==103&&n!==7?yl(ri(n,a)):b,h="392b24",w="1d1e22",k="c09462",M="11141b",P=[],L=[],H=[],N=[];let z=0;function q(F,T){return T!==1&&T!==13?T:T+(F===u?32:F===s?64:F===y?96:0)}function C(F,T,U,D=3){if(t)return;D=q(F,D);const J=5,ae=new it(D>=32?16777215:"#"+F),te=P.length/3;let ee=be(1,0,0);for(let K=0;K<T.length;K++){const se=be(...T[K]),re=be(...T[Math.min(T.length-1,K+1)]).sub(be(...T[Math.max(0,K-1)])).normalize();Math.abs(re.dot(ee))>.99&&ee.set(0,0,1);const ie=be().crossVectors(re,ee).normalize();ee.crossVectors(ie,re).normalize();for(let oe=0;oe<J;oe++){const he=oe*2*ut/J,ge=U[K],ke=se.clone().addScaledVector(ee,ye(he)*ge).addScaledVector(ie,ce(he)*ge*.84);Y(ke.x,ke.y,ke.z,ae,D,.85+.12*ye(he));const Be=te+K*J+oe,ve=te+K*J+(oe+1)%J;K&&L.push(Be-J,ve-J,Be,ve-J,ve,Be)}}}function Y(F,T,U,D,J,ae=1){P.push(F,T,U),H.push(D.r*ae,D.g*ae,D.b*ae),N.push(z,J)}function E(F,T,U=1,D=12,J=null,ae=!0,te=null){t&&(D=Math.min(D,U===18?22:z===2?12:9)),U=q(F,U);const ee=new it(U>=32?16777215:"#"+F),K=P.length/3;for(let re=0;re<T.length;re++){let[ie,oe,he,ge=0,ke=0,Be=1]=T[re];for(let ve=0;ve<D;ve++){const Pe=ve/D*ut*2,je=ce(Pe),Ye=ye(Pe),ct=[ke+je*oe,ie,ge-Ye*he];J&&J(ct,je,Ye,re),Y(...ct,ee,U,te?Be*te(ie,je,Ye):Be);let nt=K+re*D+ve,Wt=K+re*D+(ve+1)%D;re&&L.push(nt-D,nt,Wt,Wt,Wt-D,nt-D)}}if(!ae)return;const se=K+D*(T.length-1);for(let re=1;re<D-1;re++)L.push(K,K+re,K+re+1,se,se+re+1,se+re)}function S(F,T,U,D,J,ae,te,ee=1,K=10,se=6){if(t){if(Math.max(J,ae,te)<.017)return;se=Math.min(4,se),K=Math.min(7,K)}const re=[];for(let ie=0;ie<=se;ie++){let oe=ut*(ie/se-.5);re.push([U+ae*ce(oe),J*ye(oe),te*ye(oe),D,T,.89+.11*ce(oe)])}E(F,re,ee,K)}function I(F,T,U){U=q(F,U);const D=new it(U>=32?16777215:"#"+F),J=T.attributes.position,ae=T.index.array,te=P.length/3;for(let ee=0;ee<J.count;ee++)Y(J.getX(ee),J.getY(ee),J.getZ(ee),D,U);for(let ee of ae)L.push(te+ee);T.dispose()}function B(F,T,U,D,J,ae,te,ee=1,K=0,se=0,re=0){t&&Math.min(J,ae,te)<.012||I(F,new bt(J,ae,te).rotateX(K).rotateY(se).rotateZ(re).translate(T,U,D),ee)}function O(F,T,U,D,J=1,ae=6){if(t&&D<.007&&J!==16&&J!==8)return;let te=be(...U).sub(be(...T)),ee=be(...T).lerp(be(...U),.5);te.lengthSq()<1e-9||I(F,new tt(D,D,te.length(),t?4:ae,1,!0).applyQuaternion(v1().setFromUnitVectors(ya,te.normalize())).translate(...ee),J)}function _(F,T,U,D=1){for(let J=1;J<T.length;J++)O(F,T[J-1],T[J],U,D)}if(d){z=2;const F=n===0?"ef9824":{17:"b84224",18:"f0b542",39:"a5d2cf",40:"365965"}[n]||y;E(F,[[.111,.118,.135,.013],[.152,.125,.143,.01],[.195,.114,.132,.012],[.229,.089,.107,.014],[.252,.056,.065,.016],[.26,.012,.015,.017]],4,28,(U,D,J,ae)=>{ae<3&&(U[1]-=(1-ae*.33)*(.068-.091*Math.max(0,J)))});const T=(U,D,J)=>{U[1]+=.091*Math.max(0,J)};E(M,[[.036,.116,.137,.012],[.049,.121,.139,.012]],4,28,T),E("fce19e",[[.054,.122,.14,.012],[.062,.123,.141,.012]],5,28,T),E("172837",[[.073,.105,.127,-.006],[.094,.115,.139,-.007],[.141,.116,.14,-.008]],4,28,(U,D,J)=>{J<0&&(U[2]=.004)}),S(M,0,.151,-.113,.115,.01,.061,4,26,6);for(const U of[-1,1])S(M,U*.118,.103,.002,.012,.027,.028,4),S(k,U*.126,.103,.002,.009,.018,.018,5),O(M,[U*.094,.071,0],[U*.071,-.014,-.042],.009,4),O("ffe7be",[U*.038,.115,.147],[U*.016,.115,.153],.008,5);if(B(M,0,.117,.155,.104,.033,.015,4),B("ff3514",0,.117,.164,.08,.013,.013,6),!n){for(const U of[-1,1])z=U<0?11:14,ls(U,!1,29,{ell:S,line:O});return ne()}z=0}const j=n===7||n===103,R=a&&!j,$=R?.13:j?.142:.149,G=R?.151:j?.149:.17;E(s,[[-.107,.061,.064,.008],[-.094,.132,.096,.014],[-.067,.17,.119,.014],[-.034,.176,.124,.011],[.008,.171,.121,.007],[.036,.16,.109],[.095,.14,.094]],1,18,(F,T,U)=>{const D=Math.exp(-(((F[1]+.049)/.053)**2));F[0]+=T*(R?.004:.001)*D,U<0&&(F[2]-=U*D*(.004+.009*Math.sin(2.8*T)**2))}),z=1;const X=p&&!f&&(e===4||e===5||e===7||e===8),Z=p&&!X||f,A={pos:P,idx:L,point:Y,panel:q,form:E,ribbon:C,ell:S,box:B},V=P.length,W=(F,T,U)=>{const D=De((F[1]-.385)/.085);F[1]-=(.006+.015*U+.001*T)*D*D*(3-2*D),F[2]-=.003*U*U*D};E(u,[[v?-.021:.021,v?.181:.159,v?.135:.109,.007,0,.66],[v?-.012:.028,v?.183:.161,v?.137:.112,.008],[v?.003:.035,v?.181:.162,v?.133:.112,.007],[v?.019:.042,v?.176:.161,v?.127:.113],[.049,.16,.114],[.059,.159,.115,0,0,.76],[.072,.16,.116],[.086,$+.016,.108],[.102,$+.009,.108],[.113,$+.004,.106,0,0,.81],[.128,$+.008,.108],[.151,$,.105],[.166,$,.105],[.185,$+.007,.111],[.211,$+.012,.11],[.242,G-.005,.116,-.003],[.272,G+.003,.12,-.006],[.302,G+.008,.125,-.008],[.328,G+.009,.127,-.005],[.358,G+.012,.117],[.382,G+.017,.107],[.399,G+.016,.102],[.413,G+.01,.098],[.428,G+.006,.091],[.44,G-.011,.087],[.457,.121,.077],[.472,.089,.069],[.479,.071,.061]],1,32,(F,T,U,D)=>{if((X||Z)&&F[1]>.385){W(F,T,U);return}const J=(F[1]-.168)/.147,ae=Math.exp(-J*J),te=ce(10*T+1.1*U+F[1]*32)*.004+ye(18*T-8*U+F[1]*21)*.002,K=Math.exp(-(((F[1]-.125)/.079)**2))*.005*ce(125*F[1]+6*T+3*U+ce(43*F[1]));if(F[0]+=T*K,F[2]-=U*K,v){const re=1-De((F[1]-.015)/.105);F[0]*=1+.056*re,F[2]-=U*re*(.012+.023*T*T)}F[1]+=ae*(.008*T*ce(D*.887)+.006*ce(T*5+D*.45)),F[2]-=U*(te+.0025*ce(D*2.36))*ae,F[0]+=T*te*.48;const se=Math.exp(-(((F[1]-.315)/.079)**2))*Math.abs(T)**4;F[2]+=se*(.007+.003*ye(155*F[1]+4*T)),F[0]-=se*T*(.014+.004*ce(113*F[1]-3*T)),R&&(F[2]+=.009*U*Math.exp(-(((F[1]-.147)/.075)**2)),U>0&&(F[2]-=.015*Math.exp(-(((F[1]-.284)/.055)**2+((Math.abs(F[0])-.067)/.052)**2))))}),v||E(w,[[.014,.182,.13,.005],[.057,.17,.123,.003]],4,20),X?(E(y,[[.46,.112,.074,0,0,.59],[.463,.112,.078,0,0,.9],[.466,.107,.077],[.47,.098,.075],[.475,.088,.071],[.479,.077,.067],[.48,.069,.062,0,0,.72],[.476,.062,.057,0,0,.52]],1,32,W,!1),t||E(u,[[.464,.111,.078],[.4655,.1085,.0778]],1,32,W,!1)):Z?tl(A,V,{coat:u,trim:y,fitted:R,neckline:W,far:t}):(E(u,[[.422,.101,.086],[.47,.094,.081],[.495,.085,.078],[.495,.063,.055],[.491,.049,.041]],1,20,null,!1),E(y,[[.481,.091,.081],[.488,.089,.08]],1,20,null,!1)),v||B(k,0,.044,-.121,.068,.042,.011,5),!o&&!p&&!f&&ol(A,V,{coat:u,trim:y,trouser:s,pack:e===1||!e,far:t});for(const F of[-1,1])v||(B(h,F*.15,.025,.013,.067,.104,.091,4),B(k,F*.15,.027,-.035,.033,.015,.013,5));if(!e||e===1){const F=(T,U,D,J,ae,te)=>{const ee=[[-1,.69],[-.955,.861],[-.83,.95],[-.56,.99],[.04,1],[.47,.99],[.743,.976],[.911,.91],[.976,.76],[1,.54]];E(T,ee.map(([K,se])=>[D+K*ae,J*se,te*se,U,0,.84+.16*K]),1,28,(K,se,re,ie)=>{K[0]=J*ee[ie][1]*Math.sign(se)*Math.pow(Math.abs(se),.46),K[2]=U-te*ee[ie][1]*Math.sign(re)*Math.pow(Math.abs(re),.53),K[1]+=.004*ce(se*4+ie)+.002*re})};F("343229",.153,.219,.144,.19,.084),F("57442f",.221,.196,.122,.119,.055),F(u,.219,.335,.138,.049,.048);for(const T of[-1,1])_("2b2520",[[T*.094,.082,.24],[T*.118,.113,.245],[T*.119,.272,.249],[T*.099,.309,.242]],.004,4),_("88745a",[[T*.096,.034,.196],[T*.134,.073,.195],[T*.144,.272,.188],[T*.136,.375,.19],[T*.095,.401,.184]],.0032,1),B("231e1b",T*.073,.31,.267,.022,.057,.014,4),B("997b52",T*.073,.287,.274,.024,.016,.008,5);for(let T of[-1,1])_(w,[[T*.1,.27,.181],[T*.106,.392,.134],[T*.125,.45,.024],[T*.113,.438,-.021]],.013,4),B(k,T*.103,.266,.264,.033,.034,.012,5),B(w,T*.103,.176,.264,.022,.142,.01,4);B(M,0,.209,.278,.149,.077,.009,4);for(let T=0;T<3;T++)B(T===0?y:"72e1cb",-.029+T*.032,.218,.286,.017,.039-T*.009,.008,6);for(let T=0;T<7;T++)B("807765",-.041+T*.014,.129,.274,.006,.017,.006,5);O(M,[.119,.39,.161],[.13,.55,.18],.004,4)}if(v&&(e===2||e===8)&&!o&&!m&&!f&&!X){const F=g?-.028:n===18?-.057:-.084,T=(U,D,J)=>{U[2]-=J*(.013+.029*D*D)+.003*ye(17*D),U[1]+=.009*D+.018*Math.abs(D)**7};E(u,[[F,.192,.149,.009],[F+.026,.189,.143,.008],[-.018,.179,.136],[.03,.167,.123]],1,28,T),E(y,[[F+.006,.193,.152,.008],[F+.012,.193,.151,.008]],1,28,T)}if((e===4||e===6)&&n<19&&(_("432819",[[-.146,.09,-.08],[-.024,.248,-.14],[.054,.336,-.138],[.125,.434,-.074],[.121,.452,.022],[-.11,.084,.097]],.014,4),B("3e2c23",-.16,.058,-.058,.132,.147,.078,4,0,.48,-.16),B(k,-.182,.061,-.096,.04,.032,.014,5)),e===0){for(let F of[-1,1]){O("665539",[F*.143,.121,.163],[F*.143,.278,.163],.032,4,14);for(let T=0;T<6;T++)O(T%2?"352b1c":"8c6c45",[F*.143,.145+.013*T,.163],[F*.143,.152+.013*T,.163],.034,4,12);O(y,[F*.142,.274,.163],[F*.142,.287,.163],.028,5,12);for(let T=0;T<9;T++)B("cab382",F*.072,.12+.014*T,.263,.003,.007,.002)}for(let F=0;F<4;F++)_(F%2?"2e2722":"70482c",[[-.112,.366,.2],[-.069,.354-.012*F,.266],[.05,.332-.012*F,.265],[.11,.354,.218]],.0045,4)}if(E(l,[[.418,.09,.072,.002,0,.52],[.456,.076,.066,.007,0,.64],[.485,.063,.059,.011,0,.79],[.511,a?.052:.058,.052,.012],[.543,a?.048:.054,.053,.012,0,.84],[.567,.052,.057,.014,0,.75],[.588,.051,.055,.017,0,.66],[.614,.048,.051,.016,0,.54],[.642,.042,.034,.015,0,.49]],2,22,(F,T,U,D)=>{D>=2&&(F[2]-=.00165*U*Math.cos(7*T+F[1]*8))}),z=2,n!==103&&n!==7){const F=Fl(n,a,i,t);E(l,F.rows,18,124,F.sculpt,!0,F.shade);for(const T of[-1,1])Rl(T,l,E,t),a&&(S(k,.079*T,.064,-.004,.003,.005,.004,5),e>0&&!o&&!f&&(O(k,[.079*T,.064,0],[.081*T,.032,0],94e-5,5),S(y,.081*T,.032,0,.003,.006,.003,5)))}else{const F=(a?.059:.065)+.005*ce(n*4.13),T=[[.001,.019,.027,-.047],[.005,.032,.045,-.039],[.023,F-.008,.063,-.024],[.042,F,.076,-.014],[.057,.066,.083,-.006],[.074,.073,.089,-.001],[.088,.078,.095,.002],[.105,.077,.094,.002],[.122,.079,.097,.001],[.142,.08,.096,.002],[.171,.077,.086,.004],[.2,.059,.066],[.214,.035,.038],[.22,.009,.01]],U=[];for(let D=0;D<T.length-1;D++)for(let J=0;J<3;J+=t?3:1)U.push(T[D].map((ae,te)=>ae+((T[D+1][te]??0)-ae)*J/3));E(l,U,2,52,(D,J,ae)=>{if(ae<.1)return;const te=Math.abs(D[0]),ee=D[1],K=(se,re,ie,oe)=>Math.exp(-(((te-se)/ie)**2+((ee-re)/oe)**2));D[2]+=.009*K(.031,.104,.018,.012)-.006*K(.045,.079,.019,.018)-.003*K(.031,.12,.025,.008)-.003*K(.014,.047,.02,.016)-.005*K(.005,.022,.024,.011)+.002*K(.025,.056,.005,.009),D[0]*=1+(.069*ce(n*2.975)+(m?.068:0))*K(.045,.063,.04,.038),D[2]-=.0036*ye(n*2.33)*K(.047,.072,.02,.023),D[2]-=.004*K(0,.088,.012,.02)+.002*K(.014,.066,.011,.008),D[2]+=.0017*K(0,.059,.0026,.0048)+.0023*K(.008,.034,.016,.0034),D[2]-=.0027*K(.022,.067,.005,.013)+.0018*K(.024,.054,.011,.013),i&&(D[2]+=.0023*K(.032,.09,.023,.004)+.0021*K(.023,.057,.0037,.014)),m&&(D[2]-=.0032*K(.032,.054,.016,.013))}),E(l,[[.065,.006,.008,-.091],[.069,.011,.012,-.093],[.075,.012,.016,-.094],[.081,.009,.014,-.094],[.091,.007,.011,-.092],[.104,.0065,.008,-.092],[.123,.01,.007,-.092]],2,18);for(let D of[-1,1]){let ee=function(){return i?"766354":"513126"};S(l,.077*D,.084,.003,.013,.026,.018,2),S("8f503b",.088*D,.082,.002,.005,.015,.009,2),C(l,[[D*.085,.062,.004],[D*.089,.077,.017],[D*.09,.095,.018],[D*.086,.107,.011],[D*.081,.106,-.004],[D*.08,.095,-.01]],[.0026,.0024,.003,.0031,.0024,.0012],2),C(l,[[D*.088,.068,.002],[D*.091,.084,.01],[D*.086,.094,.002]],[.0012,.0025,.0014],2),C(l,[[D*.004,.068,-.099],[D*.004,.061,-.097],[D*.0065,.049,-.096]],[.0011,.0016,.001],2),S(l,.011*D,.073,-.092,.006,.006,.008,2),S("57291d",D*.009,.068,-.099,.004,.0019,.0028,4);let J=[],ae=[],te=[];for(let K=0;K<=12;K+=t?3:1){const se=K/12,re=ce(se*ut),ie=.0165+.029*se,oe=.101+.004*se,he=-.092+.015*se-.004*re;J.push([ie*D,oe+.0055*re,he-.001]),ae.push([ie*D,oe-.0046*re,he]),K%2===0&&te.push([D*(ie+.004*se),.119+.0053*re+.001*D,-.097+.017*se])}E("ded0ba",[[-1,0],[-.7,0],[0,0],[.7,0],[1,0]].map(([K])=>[.103+K*.005,.0149,.005,-.084,.031*D]),7,24,(K,se,re,ie)=>{const oe=(se*D+1)*.5;K[2]=-.092+.015*oe-.004*ce(oe*ut)-.0014*re,K[1]=.101+.004*oe+.0025*(ie-2)*Math.max(0,ce(oe*ut))}),_(c,J,.00134,8),_("915343",ae,93e-5,12);for(let K=1;K<te.length;K++){const se=(a?.00245:.00322)*(1-.64*((K-1)/5)**2);O(c,te[K-1],te[K],se,3)}if(_(i?"8d5b49":"995743",J.slice(1,-1).map(([K,se,re])=>[K,se+.0031,re+46e-5]),59e-5,12),!t)for(let K=1;K<12;K++){const[se,re,ie]=te[Math.floor(K/2)];C(K%4?c:ee(),[[se,re-.0013,ie],[se+D*.002,re+1e-4,ie-.002],[se+D*.0045,re+.0023,ie-.002]],[45e-5,71e-5,8e-5],3)}if(!t)for(let K=3;K<12;K+=2){let[se,re,ie]=J[K];O(c,[se,re,ie],[se+.0016*D,re+.0025,ie-.0018],52e-5,8)}a&&(S(k,.079*D,.058,-.004,.004,.008,.004,5),e>0&&!o&&!f&&(O(k,[.079*D,.059,0],[.081*D,.026,0],.0013,5),S(y,.081*D,.025,0,.004,.007,.004,5)))}if(S("351a18",0,.043,-.095,.02,.0034,.0021,11,18),t)S("904a42",0,.042,-.094,.02,.004,.0034,10,12);else{const D=.021+.0018*ce(n*4.2);for(const J of[!0,!1]){const ae=[],te=[];for(let ee=-9;ee<=9;ee++){const K=ee/9,se=Math.abs(K),re=1-se*se,ie=J?.0021*re+.0016*Math.exp(-((se-.32)**2)/.045):-.0031*re;ae.push([D*K,.0439+ie+7e-4*se,-.0908-.0057*re]),te.push((J?.00235:.00336)*Math.pow(re,.64)+3e-4)}C(J?a?"914039":"7e4034":a?"b45d55":"a65b48",ae,te,J?9:10)}for(let J=-3;J<=3;J++)B("d9b9a1",J*.00325,.042+16e-5*Math.abs(J),-.0971+24e-5*J*J,.00314,.002,6e-4,15)}}if(!d){ql({who:n,female:a,aged:i,far:t,hair:c,form:E,ribbon:C});const F=i?"968979":e===4?"472338":e===8?"4b3020":"352825";if(a){if(e===0||e===6||e===2||m||f||i){const T=e===6?.205:.151;S(c,0,T,.107,.062,.061,.062,3,18,9);for(let U=0;U<13;U++){const D=U*ut*2/13;_(U%4?c:F,[[.04*ce(D),T+.044*ye(D),.097],[.063*ce(D),T+.061*ye(D),.126],[.045*ce(D+.49),T+.044*ye(D+.49),.156],[.008*ce(D),T+.011*ye(D),.169]],.007,3)}O(y,[-.052,T-.039,.104],[.06,T+.008,.145],.004,5)}e!==6&&!i&&!f&&!m&&Nl({id:e,who:n,hair:c,strand:F,far:t,form:E,ribbon:C})}}if(r&&!d){const F=[];for(let D=0;D<=20;D++){let J=ut*D/20;F.push([.094*ye(J),.113+.129*ce(J),.006])}_(M,F,t?.007:.0046,4);const T=n%3===0?"c39967":n%3===1?"9caeb6":"be7852",U=n%3===0?"62fadb":n%3===1?"88dcff":"ffc16e";for(const D of[-1,1]){if(S(M,D*.092,.099,-.008,.015,.029,.028,4,t?8:18),t){S(T,D*.104,.099,-.008,.005,.021,.021,5,8);continue}const J=(te,ee,K,se,re)=>I(te,new tt(K,K,se,32).rotateZ(Math.PI/2).translate(D*ee,.099,-.008),re),ae=(te,ee,K,se,re,ie=0,oe=ut*2)=>{const he=new jn(K,se,5,Math.max(6,Math.ceil(36*oe/(2*ut))),oe);I(te,he.rotateZ(ie).rotateY(D*ut/2).translate(D*ee,.099,-.008),re)};J("20252a",.104,.023,.008,4),ae(T,.107,.0213,.0017,29),J("0b151c",.109,.0204,.003,4),ae("8d9393",.1106,.0176,55e-5,29),J("141c22",.111,.0157,.0016,30),ae(U,.1119,.0123,64e-5,6,.44,ut*1.24),ae(T,.1119,.0123,57e-5,29,4.5,1.88);for(let te=-2;te<=2;te++){const ee=.0022+.0019*(2-Math.abs(te));B(te===2?T:U,D*.112,.099,-.008+te*.0028,65e-5,ee*2,.0013,te===2?29:6)}for(let te=0;te<3;te++){const ee=ut*(.15+te*2/3);S(T,D*.111,.099+Math.cos(ee)*.019,-.008+Math.sin(ee)*.019,.001,.0011,.0011,29,7,4)}for(let te=0;te<2;te++)_(te?T:M,[[D*.102,.111,-.021],[D*.092,.119+te*.005,-.038],[D*.077,.116+te*.005,-.055]],te?.0012:.0023,te?29:4),B(T,D*.078,.116+te*.005,-.055,.003,.003,.006,29);for(let te=0;te<3;te++)B(te===2?T:"465458",D*(.093-te*.001),.131+.005*te,.003,.012,.0036,.012,29)}_(w,[[.09,.071,.01],[.094,.053,.089],[.043,-.077,.098],[.042,-.137,.152]],.004,4)}function Q(F,T,U){for(let D=F;D<P.length;D+=3)P[D]*=T,P[D+2]*=U}for(let F=0;F<2;F++){const T=F*2-1;if(z=3+F*3,!o){const ee=P.length,K=[[-.843,.056,.066],[-.829,.064,.067],[-.796,.064,.067],[-.774,.058,.061],[-.756,.062,.065],[-.72,.062,.067],[-.687,.063,.064],[-.65,.066,.073,.005],[-.612,.07,.079,.011],[-.57,.073,.077,.011],[-.539,.071,.072,.006],[-.517,.069,.068],[-.49,.063,.067],[-.473,.069,.069],[-.45,.068,.074,-.002],[-.433,.068,.076,-.004],[-.414,.072,.073,-.003],[-.39,.069,.072],[-.36,.073,.076],[-.337,.071,.079],[-.298,.076,.085],[-.254,.081,.093],[-.207,.083,.098],[-.163,.087,.103],[-.112,.089,.112],[-.076,.092,.114],[-.021,.088,.099],[.038,.074,.084]],se=t?[0,1,3,5,7,9,11,12,14,15,16,18,20,22,24,25,26,27]:null;E(s,t?se.map(ie=>K[ie]):K,13,20,(ie,oe,he,ge)=>{t&&(ge=se[ge]);const ke=ce(ge*1.31+oe*6+he*4),Be=ge<6||ge>=11&&ge<20?1:.38,ve=-ie[1],Pe=Math.exp(-(((ve-.248)/.107)**2)),je=Math.exp(-(((ve-.576)/.069)**2));ie[1]+=.008*ke*Be,ie[2]+=.003*Be*ce(11*oe+ge),ie[0]+=.002*ke,ie[0]+=T*(Pe*.004-je*.003)+.005*Pe*oe,ie[2]+=.009*je-.006*Pe,ve>.49&&(ie[0]*=.971),ve<.075&&(ie[2]*=.93)}),v||(B("394444",.075*T,-.234,0,.036,.152,.126),B(s,.092*T,-.179,0,.018,.032,.122),B(y,.104*T,-.173,-.002,.007,.008,.094),E(w,[[-.487,.058,.068,-.009],[-.465,.07,.078,-.009],[-.432,.071,.082,-.009],[-.394,.071,.079,-.009],[-.379,.059,.067,-.009]],13,18)),z++,v||E(y,[[-.258,.069,.077,.005],[-.246,.07,.079,.005]],1,18);for(let ie=ee;ie<P.length;ie+=3){const oe=N[2*(ie/3)]===z,he=-P[ie+1]+(oe?Dt.thigh:0),ge=De((he-.135)/.26),ke=De((he-.62)/.18);P[ie]*=1-ge*(R?.145:j?.082:.065)-.043*ke,P[ie+2]*=1-ge*(R?.088:.04)-.024*ke}z++;const re=P.length;if(p)nl(A,{trouser:s,trim:y,far:t,side:T});else{E(w,[[-.09,.061,.137,-.066],[-.08,.066,.142,-.067],[-.059,.065,.144,-.067],[-.054,.061,.139,-.067]],4,20),E(h,[[-.06,.064,.139,-.066],[-.038,.064,.139,-.066],[-.012,.062,.127,-.055],[.014,.052,.097,-.032],[.044,.055,.077,-.011],[.108,.061,.072],[.132,.058,.069]],4,20),S("292726",0,-.035,-.139,.056,.043,.066,4,14),E(w,[[.099,.064,.078],[.136,.063,.074]],4,16);for(let ie=0;ie<6;ie++){let oe=.01+ie*.017,he=-.119+.009*ie;for(let ge of[-1,1])O("9a8e6d",[ge*.026,oe,he],[-ge*.026,oe+.014,he+.006],.0028,1),S(k,ge*.026,oe,he,.004,.005,.004,5,6,4)}for(let ie=0;ie<6;ie++)B(M,0,-.085,-.16+ie*.035,.102,.009,.021,4)}Q(re,R?.86:j?.88:.94,1)}z=9+F*3;const U=P.length,D=fi.has(n)||x&&e!==3&&e!==6||n>=74&&n<=79,J=[[-.164,.061,.067],[-.145,.064,.068],[-.122,.068,.073],[-.094,.073,.078],[-.073,.076,.082],[-.048,.077,.084],[-.025,.07,.077,0,-T*.003],[-.003,.071,.077,0,-T*.006],[.016,.06,.069,0,-T*.012],[.036,.051,.056,0,-T*.021],[.049,.042,.043,0,-T*.034],[.059,.012,.016,0,-T*.041]],ae=[[-.521,.038,.039],[-.492,.041,.043],[-.472,.043,.044],[-.458,.041,.042],[-.443,.046,.048],[-.421,.046,.049],[-.403,.051,.052],[-.374,.054,.056],[-.351,.056,.057],[-.332,.055,.057],[-.317,.056,.056],[-.307,.051,.054],[-.296,.055,.055],[-.286,.053,.054],[-.274,.055,.057],[-.263,.054,.056],[-.245,.058,.061],[-.233,.055,.058],[-.216,.058,.063],[-.201,.058,.061],[-.18,.063,.067]],te=(ee,K,se,re)=>{const ie=.46+.54*ce(ee[1]*25)*ce(ee[1]*25),oe=4*K+3*se+1.57*re;ee[1]+=.0053*ie*ce(oe),ee[0]+=.0028*ie*K*ce(oe*1.41);const he=Math.exp(-(((ee[1]+.166)/.071)**2)),ge=Math.exp(-(((ee[1]+.249)/.067)**2)),ke=De((ee[1]+.092)/.145);ee[0]-=T*.009*ke,ee[1]-=.007*ke*K*T,ee[0]+=K*(.0035*ge-.004*ce(39*ee[1]+3*K+5*se)*he),ee[2]+=.0032*ie*ye(11*K+5*se+re)-.003*he,ee[1]+=.005*K*he,ee[0]+=ge*K*.0037*ce(174*ee[1]+3*se),ee[2]+=ge*se*.0042*ye(174*ee[1]+5*K)};if(!t&&(_(s,[[-T*.016,.037,-.026],[T*.023,.014,-.034],[T*.064,-.05,-.038],[T*.056,-.12,-.036],[T*.047,-.167,-.033]],.0016),D))for(let ee=0;ee<10;ee++){const K=se=>[.065*Math.sin(se),-.18,-.068*Math.cos(se)];O(y,K(ee*.627),K(ee*.627+.41),.001,1,4)}if(D?(E(l,[[-.544,.002,.002],[-.54,.014,.015],[-.533,.022,.023],[-.524,.025,.027],[-.516,.026,.029],[-.482,.029,.033],[-.448,.034,.036],[-.405,.04,.042],[-.368,.046,.048],[-.345,.047,.048],[-.325,.045,.046],[-.305,.04,.044,.001],[-.287,.039,.043,.003],[-.27,.041,.044],[-.246,.045,.046],[-.216,.048,.052],[-.184,.049,.056],[-.14,.053,.055]],14,18,(ee,K,se)=>{const re=-ee[1],ie=(oe,he)=>Math.exp(-(((re-oe)/he)**2));ee[0]+=T*(.003*ye(8*re)+.004*ie(.35,.04))+.002*K*ie(.228,.024),ee[2]+=.005*ie(.289,.032)-.004*ie(.213,.04)+.0012*ce(K*4+se*5-re*29),ee[1]+=.004*ie(.344,.038)*K}),E(u,[[-.192,.061,.065],[-.184,.064,.067],[-.178,.059,.062],...J],1,22,te),E(y,[[-.186,.044,.049,0,0,.65],[-.194,.05,.055,0,0,.75],[-.196,.063,.068],[-.192,.066,.071],[-.18,.067,.072],[-.174,.066,.071],[-.172,.061,.067]],1,22,(ee,K,se)=>{const re=2*se+5*K;ee[1]+=.0037*K+.0022*ce(re),ee[2]+=.0012*ce(4*K+se)-.003},!1)):(E(u,[...ae,...J],13,22,te),E(y,[[-.155,.069,.074],[-.143,.072,.076]],1,18)),!v&&!D){B(M,.07*T,-.096,0,.012,.055,.08,4);for(let ee=0;ee<3;ee++)B(ee===0?"cabf99":y,.077*T,-.082-.013*ee,0,.004,.007,.041)}if(z++,D||E(o?y:u,[[-.255,.034,.037],[-.249,.039,.041],[-.239,.04,.042],[-.218,.044,.046],[-.214,.042,.044]],1,18),D||E(s,[[-.249,.04,.042],[-.245,.041,.043]],1,18),F===0&&!o&&!m&&!D&&(B(w,0,-.21,-.039,.051,.047,.022,4),B("89dfcd",0,-.21,-.051,.038,.028,.004,6)),Q(U,R?.8:j?.878:.887,R?.831:.91),z++,d){ls(F?1:-1,t,4,{ell:S,line:O});continue}if(t1.has(Sn.get(n))){T1({j:F,job:Sn.get(n),far:t,skin:l,pos:P,point:Y,idx:L,ell:S,box:B,line:O});continue}if(!Jc({id:n,job:Sn.get(n),j:F,far:t,skin:l,add:I,ell:S,pos:P,idx:L,point:Y})){if(m&&F===1){il({far:t,skin:l,form:E,add:I,ell:S,pos:P,idx:L,point:Y});continue}if((Sn.get(n)==="drink"||Sn.get(n)==="date")&&F===(n===36?0:1)){Wc({id:n,j:F,far:t,skin:l,form:E,add:I,ell:S,pos:P,idx:L,point:Y});continue}if(x){if(Dr({id:e,j:F,far:t,skin:l,form:E,add:I,ell:S,line:O,join(ee,{p:K,indices:se,weight:re,shade:ie}){const oe=P.length/3,he=new it("#"+ee);for(let ge=0;ge<re.length;ge++)Y(K[ge*3],K[ge*3+1],K[ge*3+2],he,re[ge]?20+32*re[ge]:19,ie[ge]);for(const ge of se)L.push(oe+ge)}}),n<=63){const ee=N.length;T1({j:F,job:"probe",far:t,skin:l,pos:P,point:Y,idx:L,ell:S,box:B,line:O});for(let K=ee+1;K<N.length;K+=2)N[K]!==2&&(N[K]=17)}continue}if(n===1){if(T1({j:F,job:"fibre",far:t,skin:l,pos:P,point:Y,idx:L,ell:S,box:B,line:O}),!F&&!t){const ee=[];for(let K=0;K<=21;K++){const se=K/21*2*ut;ee.push([-.087-.017*ce(se),-.196-.075*ye(se),.034+.074*ce(se)])}_("ed731a",[Y1.toArray(),[.021,-.067,-.083],[.006,-.081,-.066],[-.033,-.125,.001],[-.072,-.142,.071],...ee.slice(3)],.004,4),O("f4db9e",Y1.toArray(),[.08,-.066,-.084],.0021,5),O("62dafa",[.08,-.066,-.084],[.091,-.066,-.086],.0018,6)}continue}if(t){S(l,0,-.055,-.005,.028,.079,.042,2);continue}if(n){vl(F,l,(ee,{p:K,indices:se,weight:re,shade:ie},oe)=>{const he=P.length/3,ge=new it("#"+ee);for(let ke=0;ke<re.length;ke++)Y(oe*K[ke*3],K[ke*3+1],K[ke*3+2],ge,28+re[ke]*32,ie[ke]);for(let ke=0;ke<se.length;ke+=3)L.push(he+se[ke],he+se[ke+(oe===1?1:2)],he+se[ke+(oe===1?2:1)])},S);continue}E(l,[[-.09,.013,.035],[-.079,.02,.041],[-.059,.024,.043],[-.034,.025,.038],[-.009,.026,.031],[.019,.025,.029]],2,14);for(let ee=0;ee<4;ee++){let K=(ee-1.5)*.018,se=-[.15,.161,.154,.134][ee];const re=-T*(.024+.009*ce(ee+.51)),ie=0;C(l,[[0,-.06,K],[T*.002,-.078,K],[-T*.004,se+.033,K],[-T*.013,se+.013+ie*.45,K],[re-T*ie,se+ie,K+.003]],[.011,.0091,.0084,.0081,.0068],2),S(l,re-T*ie,se+ie,K+.003,.0072,.0078,.007,2,7,4),S("d79d81",re-T*ie+T*.004,se+.004+ie,K+.003,.0049,.0052,.0053,2,7,4),S(l,.001*T,-.076,K,.0094,.009,.0092,2,7,4),C(l,[[T*.018,-.023,K*.6],[T*.022,-.046,K*.8],[T*.015,-.074,K]],[.0013,.0021,.0011],2)}_(l,[[-.016*T,-.029,-.023],[-.024*T,-.051,-.039],[-.039*T,-.079,-.033]],.011,2),S(l,-.039*T,-.079,-.033,.011,.011,.011,2,7,5)}}if(z=2,i)for(let F of[-1,1])for(let T=0;T<4;T++)O("847669",[F*.068,.154+T*.004,-.061],[F*.078,.103+T*.007,-.046],.0013,3);if([21,24,28,31,105].includes(n)){for(let F of[-1,1]){const T=[];for(let U=0;U<=20;U++){const D=U*ut*.1;T.push([F*(.033+.026*ye(D)),.103+.019*ce(D),-.106+.007*ye(D)])}_(i?k:M,T,.00165,5),O(M,[F*.059,.106,-.098],[F*.085,.108,.008],.0019,4)}O(k,[-.008,.107,-.11],[.008,.107,-.11],.0019,5)}if([21,22,25].includes(n)){const F=n===21?"efdfb7":"e79c2f";E(F,[[.148,.108,.123],[.169,.105,.117],[.213,.095,.105],[.248,.063,.073],[.257,.026,.038]],4,26),S(F,0,.154,-.054,.118,.009,.126,4,24);for(let T of[-.038,0,.038])_(F,[[T,.197,-.105],[T,.247,-.061],[T,.263,0],[T,.241,.073]],.006,4);B(M,0,.186,-.114,.061,.029,.005,4);for(let T of[-1,1])B(y,T*.012,.186,-.119,.006,.021,.004,4,0,0,-.24);z=1;for(let T of[-1,1])_(y,[[T*.109,.079,-.084],[T*.103,.323,-.121],[T*.114,.436,-.027],[T*.104,.316,.104],[T*.103,.104,.092]],.016,1);E(y,[[.098,.179,.122],[.13,.177,.118]],1,24)}if([26,29,30].includes(n)&&(E("782a27",[[.147,.094,.098],[.181,.093,.106],[.219,.072,.085],[.239,.04,.05],[.246,.008,.008]],1,28),S("842c24",0,.146,-.082,.099,.008,.087,1,22),B("ebb877",0,.183,-.105,.031,.008,.004,5)),n===23&&(_(M,[[.109,.091,-.014],[.099,.063,-.074],[.059,.048,-.109],[.026,.045,-.116]],.0023,4),S(w,.021,.045,-.116,.009,.005,.006,4)),n===22)for(let F of[-.084,.084])S("eee9de",F,.079,-.002,.01,.015,.009,4);if(f||n===24||n===28){z=1;for(let F of[-1,1])_("265862",[[F*.09,.465,-.035],[F*.078,.391,-.119],[0,.276,-.16]],.005,1);B("e0dbc4",0,.224,-.159,.074,.106,.007,4),B(f?"187771":"662416",0,.261,-.164,.071,.019,.003,4),B("66513a",-.012,.226,-.165,.027,.03,.003,4);for(let F=0;F<3;F++)B("354445",0,.204-F*.008,-.164,.055,.003,.002,4)}if(o){z=0;for(let U=0;U<3;U++)S(U===1?"8ea5a5":"e8dbbe",.014*ce(U),.088+U*.101,.439+U*.06,.365-U*.023,.146,.228,1,22,11);const F=new s0(1,1,40,29),T=F.attributes.position;for(let U=0;U<T.count;U++){const D=T.getX(U)*2,J=T.getY(U)+.5,ae=.024*ce(18*D+3*J)+.011*ce(27*J-6*D);T.setXYZ(U,D*.445,.152-.326*D**4-.069*J+ae,.069-1.067*J+.036*ce(4*D))}I("486e79",F,1);for(let U of[0,2,3]){const D=[];for(let J=0;J<=40;J++)D.push(be().fromBufferAttribute(T,U*41+J).toArray());_(U?"c9a87c":"c3d4c6",D,U?.0035:.011,1)}z=13;for(let U of[-.094,-.165])E("f5eaca",[[U-.012,.064,.065],[U+.012,.065,.065]],1,14);B("2382c6",.036,-.123,-.058,.035,.047,.031,4),_("3e8db9",[[.037,-.115,-.064],[.048,-.183,-.051],[.043,-.268,-.031],[.08,-.359,.024]],.006,4)}if(m){z=2,E("352c2a",[[.135,.094,.109],[.173,.098,.107],[.213,.089,.096],[.239,.064,.071],[.248,.015,.018]],1,30);for(let F=0;F<24;F++){const T=F*ut/12;for(let U of[-1,1]){let D=[];for(let J=0;J<6;J++){const ae=J*ut*.1,te=T+U*.86*ae,ee=ye(ae);D.push([.102*ee*ce(te),.14+.115*ce(ae),-.114*ee*ye(te)])}_("a49b82",D,86e-5,1)}}z=1;for(let F of[-1,1])_("e6ba7c",[[F*.119,.269,-.127],[F*.091,.396,-.115],[F*.092,.469,-.019],[F*.08,.482,.042]],.012,1);E("c19860",[[-.311,.241,.182,-.012],[-.251,.232,.178,-.012],[-.153,.222,.174,-.009],[-.081,.213,.166,-.005],[-.035,.202,.152,-.005],[.073,.182,.132,-.01]],1,28,(F,T,U)=>{F[2]+=.01*ce(16*T)}),B("d1ae76",0,.186,-.147,.264,.282,.018,1,-.08),B("77382c",0,.31,-.169,.262,.012,.012),B("ad7f4a",.008,.058,-.173,.159,.127,.019),B("eecfa2",.008,.115,-.179,.16,.009,.006)}if(n===7){z=14,B("264837",-.023,-.083,-.021,.132,.023,.093,4),B("132328",-.024,-.102,-.021,.055,.022,.05,4);for(let F=0;F<6;F++)B("a7a695",-.045+F*.008,-.115,-.02,.004,.005,.051,5);for(let F=0;F<3;F++)B("91f36c",.007,-.099,.014-F*.011,.006,.005,.005,6)}if(n===26&&(z=14,O("326157",[-.046,-.056,-.13],[-.046,-.056,.104],.048,5,18),O(k,[-.046,-.056,.099],[-.046,-.056,.15],.044,5,18),O("dfc199",[-.046,-.056,-.061],[-.046,-.056,-.054],.05,5,18)),n===27){z=14,O("8d897b",[0,-.071,.048],[0,-.071,-.203],.012,5);for(let F of[-1,1])_("aaa394",[[0,-.071,-.201],[F*.023,-.071,-.214],[F*.023,-.071,-.242]],.009,5)}if([20,24,28].includes(n)){z=14,B("675546",-.066,-.124,.032,.191,.247,.017,4),B("e8dcb8",-.066,-.124,.018,.178,.234,.009,1);for(let F=0;F<13;F++)B(F?"626261":"7e241f",-.069,-.03-F*.014,.012,.116+.032*ce(F),.0031,.003,4)}return d||El(n,{set:F=>{z=F},box:B,ell:S,line:O,chain:_,form:E}),ne();function ne(){const F=new Lt;F.setAttribute("position",new rt(P,3)),F.setIndex(L),F.computeVertexNormals();const T=U=>{const D=new Cs(U.length,3);for(let J=0;J<U.length;J++)D.array[J]=Wi.toHalfFloat(U[J]);return D};return F.setAttribute("normal",T(F.attributes.normal.array)),F.setAttribute("reflectance",T(H)),F.setAttribute("jointKind",new R0(N,2)),F.boundingSphere=new r0(be(0,.9,0),1.25),F}}const Jl=`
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
 ${Fr}
 #endif
 bool portrait=kind==18.;
 #ifdef LAN_HERO
 portrait=paintId==1.;
 #endif
 ${Dl}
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
 ${yr}
 if((j==11||j==14)&&p.y<-.071){
    // Close the free fingers into a loose fist in the running cycle.
    float q=smoothstep(.07,.157,-p.y)*affect.w;
    p.x-=(j==11?-1.:1.)*.024*q;
    p.y+=.036*q;
 }
 }
 #endif
 ${gl}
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
    float h=j<9?${Dt.thigh}:${Dt.upper},r=j<9?.088:.069,d=-p.y-h;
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
    vec3 centre=fore[3].xyz-fore[1].xyz*${Dt.fore};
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
}`,e3=`
vec3 sun=normalize(vec3(-.84,.41,-.32)),sunlight=vec3(4.,2.6,1.4);
float lamp=0.,shed=0.,flicker=1.,supply=1.,time=0.;
vec3 front=vec3(0.,0.,-1.);
float sunVisibility(vec3 p,vec3 n){return .3;}
vec3 probeGI(vec3 p,vec3 n,float s){return vec3(.2,.25,.28);}
vec3 skyBounce(vec3 n){return vec3(.22);}
vec4 roadLight[10];
vec3 roadFlux(vec4 s,vec3 L,float q){return vec3(0.);}
`,t3=`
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
${Bl}
${wl}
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
}`;function zn(e,n,t=0,d=0,g=0){return e.makeRotationFromEuler(new Gt(t,d,g,"YXZ")).setPosition(n)}function Pn(e,n,t,d){const g=t.clone().sub(n),x=g.length()/d;return e.makeRotationFromQuaternion(v1().setFromUnitVectors(ya,g.normalize())).scale(be(1,x,1)).setPosition(n)}function na(e,n,t,d){const g=e.material.uniforms;if(g.left)for(const x of[5,8]){const p=t[x].elements,i=Math.max(0,p[13]-.091)+d,o=Math.exp(-13*i);(x===5?g.left:g.right).value.set((p[12]-.062*p[8])*n.scale.x,(p[14]-.062*p[10])*n.scale.z,o)}}function pi({mesh:e,rig:n,shadow:t,mat:d},g,x,p){const i=g.bike,o=i.seat??1,m=ce(ut*o),f=i.side||-1,v=i.phase==="mount"&&i.clock<i.approachTime,u=v?i.clock*ut*2.62:0,s=i.pedal?.965:.83,y=De(Math.abs(i.speed)*1.63),b=be(f*.189*m,at.pelvis+(s-at.pelvis)*o+.052*m,o*(i.pedal?.145:.105));i.pedal&&(b.y-=.065*(1-y)*o,b.x+=.009*ce(i.crank)*y);const c=v?g.yaw:i.yaw;e.position.copy(g.p),e.rotation.set(i.grade||0,c,i.lean,"YXZ");const a=o*((i.pedal?-.264:-.192)+De((i.acceleration||0)*.012,-.072,.045))-.13*m;zn(n[0],b),zn(n[1],b,a),zn(n[2],be(0,.54,0).applyMatrix4(n[1]),-.04,i.bar*.48);for(const r of[-1,1]){const l=r===-1?0:3,h=be(r*.093,b.y-.003,b.z-.021),w=be(r*.195,.524,-.196),k=be(r*(.286-.085*y),.094+.266*y,.086-.128*y);i.pedal&&(k.set(r*.148,.403+r*.167*ye(i.crank),.078+r*.167*ce(i.crank)),r===f&&k.lerp(be(r*.255,.094,.076),1-y)),i.sky&&(o<1&&(k.lerp(be(r*.107,.094+.072*Math.max(0,r*ce(u)),r*.194*ce(u)),1-o),r!==f?(k.y+=.503*m,k.z-=.136*m):k.x+=r*.166*m),w.copy(qt(h,k,be(r*.075,0,-1),at.thigh,at.shin))),Pn(n[3+l],h,w,.437),Pn(n[4+l],w,k,.402),zn(n[5+l],k,0,-.113*r);const M=be(r*at.shoulder,at.clavicle,-.007).applyMatrix4(n[1]),P=Cc(i,r,e.scale,be());o<1&&P.lerp(be(r*.251,b.y-.083,-r*.159*ce(u)),1-De(o*1.86));const L=qt(M,P,be(r*.91,-1,.41),at.upper,at.fore);Pn(n[9+l],M,L,.283),Pn(n[10+l],L,P,.24),n[11+l].makeScale(1/e.scale.x,1/e.scale.y,1/e.scale.z).multiply(xa().makeRotationY(i.bar)).setPosition(P)}d.uniforms.firstPerson.value=x?0:1,d.uniforms.afterDark.value=Number(p)||0,d.uniforms.affect.value.set(0,.14,0,.8),d.uniforms.expression.value.set(0,0,0,0),na(t,e,n,0),t.material.uniforms.strength.value=.62,t.position.copy(g.p),t.position.y+=.01,t.rotation.y=c}function Ps(e,n,t,d,g,x,p,i){var Bo,E0,O0,Vo,so,Co,In,h0,m0,Ln,Uo;const{id:o,mesh:m,mat:f,rig:v,shadow:u,shape:s}=e;if(!o&&!n){m.visible=u.visible=!1;return}m.visible=u.visible=!0;const y=e.extra,b=!o;y&&(d+=y.route.offset);const c=d+o*3.736,a=y?y.pose.activity==="dance"&&y.pose.focus>.35:g>.5&&(o===3||o===4||o===39||o===40);if(b){const pe=(Bo=m.geometry)==null?void 0:Bo.userData.wardrobe;pe&&m.geometry.setDrawRange(...n.daily?n.daily.kind==="eat"?pe.eat:pe.rest:pe.street)}if(b&&n.daily)return kr(e,n,g,zn,Pn,na);if(b&&n.bike)return e.lastFootPos=null,pi(e,n,t,g);b&&(m.rotation.x=0,m.rotation.z=0);const r=b?null:(y==null?void 0:y.pose)||F0(o,d,g);if(r&&((O0=(E0=n==null?void 0:n.daily)==null?void 0:E0.foreground)!=null&&O0.call(E0,r.x,r.y||0,r.z))){m.visible=u.visible=!1;return}const l=r==null?void 0:r.seat,h=o===19,w=o===33,k=o>=60&&o<=63,M=o>=60&&o<=73&&(!k||g>.5),P=((Vo=e.wear)==null?void 0:Vo.ease)??0,L=y?r.course??.672:qr(d,o),H=pe=>De(pe)**2*(3-2*De(pe)),N=y?r.activity==="eat"?r.focus:0:1,z=M?H((N-.58)/.31)*H((L-.482)/.064)*H((.866-L)/.079):0,q=(n==null?void 0:n.p)||((so=f.uniforms.eye)==null?void 0:so.value),C=q&&r?Math.hypot(q.x-r.x,q.y-(r.y||0),q.z-r.z):0;if(!b){const pe=!(n!=null&&n.p)||n.talking===o||C<=32&&(!x||(C<=3.2||p1(x,r.x,(r.y??0)+.9,r.z,p))&&(C<=4||!(i!=null&&i(e,r,p)))),we=((Co=f.uniforms.figureScale)==null?void 0:Co.value)??1;let Ge=y?Math.max(3.3,3.7*we):6.75*we;we<1&&((In=f.uniforms.quality)==null?void 0:In.value)<2&&(Ge=Math.min(Ge,(y?3.42:4.75)*we));const Et=y?y.talking:(n==null?void 0:n.talking)===o||((h0=n==null?void 0:n.voice)==null?void 0:h0.speaker)===o,yt=!pe||!Et&&C>(e.low?Ge:Ge*(y?4.6/3.7:8.5/6.75));if(yt!==e.low){const Bt=e.geometry(yt);Bt&&(m.geometry=Bt,e.low=yt)}if(!pe){m.visible=u.visible=!1;return}}const Y=b?n.foot||0:(r==null?void 0:r.step)||0,E=De(b?n.gait||0:((r==null?void 0:r.speed)||0)/1.04),S=b&&n.hop||0,I=n==null?void 0:n.voice,B=!y&&(I==null?void 0:I.speaker)===o,O=y?y.talking:B||(n==null?void 0:n.talking)===o,_=d-(e.last??d),j=De(_,0,.12);e.last=d,e.attention=(e.attention||0)+((O?1:0)-(e.attention||0))*(1-Math.exp(-j*7));const R=Hl(o,d,y?1-r.focus:e.attention,e,j,k&&!M?"probe":void 0);M&&(e.response=(e.response||0)+(e.attention-(e.response||0))*(1-Math.exp(-j*3.91)));const $=M?Rr(L,N,e.response):null,G=($==null?void 0:$.lift)||0,X=y?O||r.chat?1:z:R!=null&&R.chat?1:z;t1.has(R==null?void 0:R.job)&&(R.pitch=-.19-.51*R.active+.07*R.lift,R.yaw=.062*ce(R.c*.92));const{x:Z=0,y:A=0,z:V=0,yaw:W=0}=r||{},Q=De(b?(n.speed-2)/2:(r.speed-1.65)/1.28),ne=b?De((1.57-(n.eye??1.57))/.504):0,F=b?n.p:be(Z,A,V),T=e.lastFootPos?Math.hypot(F.x-e.lastFootPos.x,F.z-e.lastFootPos.z):0,U=Y-(e.lastStep??Y),D=b&&t&&n.v&&Math.hypot(n.v.x,n.v.z)>.13?Math.atan2(-n.v.x,-n.v.z):null;if(!b||!t||!e.lastFootPos||T>1.8||U<0)m.rotation.y=b?D??n.yaw:W;else if(D!==null){const pe=D-m.rotation.y;m.rotation.y+=Math.atan2(ce(pe),ye(pe))*(1-Math.exp(-j*24))}const J=b?U>1e-4&&U<1.7&&T<1.9?T/U:0:(y==null?void 0:y.route.stride)??(o===17?21.41/30:22.4/30);e.lastStep=Y,(e.lastFootPos??(e.lastFootPos=be())).copy(F),m.position.copy(F);const ae=m.rotation.y,te=ye(ae),ee=ce(ae),K=Y*ut;if(b&&!t){const pe=.281+.065*De(-n.pitch);m.position.x+=pe*ee,m.position.z+=pe*te}const se=ce(c*1.61),re=!h&&!l&&!a&&!R&&!M&&!k&&o!==1&&o!==21&&o!==27&&o!==33,ie=re?(1-E)*(1-ne):0,oe=o%2?1:-1,he=ie*(.026*oe+.014*ce(c*.68)+.005*ye(c*1.13)),ge=ye(K-.24),ke=ce(K-.14),Be=l||h?0:(1-E)*(.011*ce(c*.84)+.008*ye(o*4.56)),ve=a&&(y!=null&&y.festival)?(m0=f.uniforms.fair)==null?void 0:m0.value:null,Pe=ve?y.route.seed:0,je=ve?ve.y*Math.PI+Pe%2*Math.PI+.21*ce(Pe):6.702*c,Ye=ve?(.69+.27*ce(Pe*3.53))*(1-.34*ve.z):1,ct=a?.058*Ye*ce(je):l&&M?.006*ce(.86*c)*(1-.42*G):Be+he-(.039-.02*Q)*E*ke,nt=l||h?0:Be*.97+.97*he-(.052-.023*Q)*ce(K+.19)*E,Wt=a?-.028+.026*Ye*ye(2*je):-E*(.037+.028*ye(K*2-.57)+Q*(.008+.026*ce(2*K-.31)-.018*ye(K*2))),ot=l?.025:h?0:ne*.132+.014*(1-E),Xe=be(h?0:ct,h?.643:l?l/m.scale.y+.094:s.pelvis-.317*ne+Wt-.009*ie,ot),en=!!(y!=null&&y.route.dj),to=en?-.19+.03*ye(2*je):h?.815+.007*ce(1.68*c):l?(M?-.064-.028*$.focus-.082*G:-.166)-((R==null?void 0:R.lean)||0)+.014*ce(1.62*c):-.026-((R==null?void 0:R.lean)||0)-.18*Q-.066*re*E-.028*ie-.46*ne-.009*se-(o===1?.391:k&&!M?.093:o===27?.184:w?.096:M?.043*$.focus+.094*G:0),xt=n&&!b?n.p.clone().sub(m.position):null,l0=xt?De((4.4-xt.length())/2.7):0,D0=l0?Math.atan2(-xt.x,-xt.z)-ae:0,f0=Math.atan2(ce(D0),ye(D0)),dn=(M?1-$.focus:1-((R==null?void 0:R.sipFocus)||0))*Math.max(e.attention,(y?.13+.34*(1-r.focus):o===1?.13:R?.12:1)*l0*De((2.52-Math.abs(f0))/.79)),qo=xt?Math.atan2(xt.y+(n.eye||1.57)-(Xe.y+.64)*m.scale.y,Math.hypot(xt.x,xt.z)):0,no=((R==null?void 0:R.turn)||0)+.038*ce(1.7*c)+(.116+.041*Q)*E*ge+oe*.053*ie+(a?.209*Ye*ce(ve?je*.5-.36:4*c):0)+dn*De(f0*.38,-.48,.48),oo=o===20&&ce(c*1.46)>.18||O&&!I?1:X,B0=B?I.open:(oo?De(.37+.28*ce(29*c)+.29*ce(15.8*c)+.18*ye(43*c))*oo:0)+(M?$.lip*(1-oo):0),p0=((R==null?void 0:R.smile)||0)+.37*X+e.attention*.45*(1-X)+(M?.2:.064)*ye(c*2.23),$n=(.45+.48*ye(8.35*c))*(O?1:X)+.115*ce(c*3.16)*(O?0:1-X),V0=o===1||w||M?0:(R==null?void 0:R.cupArm)!=null?.28:R?.77:l?.32+.26*ce(14.6*d+o):.2+.058*ce(1.8*c)+E*(.16+.066*ye(K*2-.83))+.43*Q;f.uniforms.affect.value.set(p0,$n,M?1:0,V0);const Ro=(d+o*.658)%(3.14+o%5*.36+P),ao=H(Ro/.077)*(1-H((Ro-.102)/.138));f.uniforms.expression.value.set(B0,ao,.12*Math.tanh(ce(c*1.87)*6)+.05*ce(c*4.2)-dn*De(f0*.52,-.7,.7),De(qo,-.6,.6)*dn),zn(v[0],Xe,0,h?0:-no*.67-.035*E*ye(K+.14),nt);const ht=n==null?void 0:n.v,Xt=b&&ht?Math.max(.01,Math.hypot(ht.x,ht.z)):1;b&&Xt>.035&&(e.trackX=ht.x/Xt,e.trackZ=ht.z/Xt);const C0=b&&e.trackX!=null&&T<1.8&&U>=0,No=C0?e.trackX*te-e.trackZ*ee:0,Do=C0?e.trackX*ee+e.trackZ*te:-1,U0=e.legs??(e.legs=[{},{}]);let u0=0;const Tn=b&&n.onStairs,tn=!Tn&&!l&&!h&&!a&&!S&&(!b||t),Yn=tn&&e.grounded&&_>=0&&_<.2&&T<.68&&U>=0&&U<.61;e.grounded=tn;for(let pe=0;pe<2;pe++){const we=pe*2-1,Ge=U0[pe],Et=(Ge.upper??(Ge.upper=be())).set(s.hip*we,0,0).applyMatrix4(v[0]),yt=Tn?.4+.17*Q:b?.86+.45*Q-.33*ne:.74666667,Bt=De(J||yt,.27,1.34),wt=zr(Y,we,E,Q,Bt,Tn,ne),{lead:mn,roll:Ot,raise:Kn,wave:Ze}=wt,Ue=s.stance*(1-.41*E)+.04*ne+.016*E*Ze*Ze,_e=(.023+.011*ce(3.7*o)+ie*.019)*we*(1-E),kt=(Ge.foot??(Ge.foot=be())).set(we*(l?.131:Ue)+No*mn/m.scale.x,.091,l?-.392+we*.043:Do*mn/m.scale.z+_e-.039*ne);h&&kt.set(.113*we,.635,-.809),l&&M&&kt.set(we*(o===73?.164:.12),.091,-.321-we*(o===72?-.043:.043)),o>=102&&!y&&(o===103?kt.set(we*.107,.206+.04*ce(d*4.2+we),-.327+.081*ye(d*4.2+we)):kt.set(we*.209,.091,-.157-.043*we));const v0=-(.115-.066*E)*we;if(tn?Mr(Ge,m,Y,we,wt,v0,Yn):(Ge.yaw=v0,kt.x+=No*wt.rock/m.scale.x,kt.z+=Do*wt.rock/m.scale.z),Tn){const Mt=n.p.z-ee*kt.x+te*kt.z;kt.y+=(n.homeStairs?De(Math.ceil((Mt-15.25)*4),0,20):De(Math.ceil((-1.9-Mt)*3.75),0,30))*.16-n.p.y+S}if(kt.y+=Kn+S*(pe?.44:.17),Ge.ankle=Ot,E>0&&!Tn&&!l&&!h&&!a){const Mt=s.thigh+s.shin-.004,g0=Math.sqrt(Math.max(0,Mt*Mt-(Et.x-kt.x)**2-(Et.z-kt.z)**2)),lt=Et.y-kt.y-g0-u0,Fe=De((lt+.017)/.034);u0+=Math.max(0,lt)+.017*Math.min(Fe,1-Fe)**2*2}}Xe.y-=u0,v[0].setPosition(Xe),zn(v[1],Xe,to,h?-.13:no,-nt*.61+.34*he),h||v[1].scale(be(1,1+.0033*se,1+.009*se));const hn=be(0,h||n!=null&&n.strike?.54:s.chin,h?0:-.009-.012*ie).applyMatrix4(v[1]);re&&(hn.y+=u0*.28+E*.008*ye(K*2-.52),hn.x-=ct*.26);const d0=e.attention*.073*ce(7.3*c)+.023*ce(c*1.93)+.058*X*ye(7*c)+(M?(-.346*$.focus+.171*G)*(1-X):0),Zn=en?-.32+.12*ye(.28*je)+.048*ye(2*je):h?.29+d0*.47:b?De(n.pitch,-.64,.51)*.52:(R?R.pitch:o===1?-.663:k&&!M?-.53:o===5||w||o===27?-.32:l?-.185:-.07)*(1-dn)+dn*De(qo,-.43,.44)+d0;if(zn(v[2],hn,Zn,(h?-.486:R?R.yaw:M?(.168+.045*ce(c))*(1-G)*$.focus+(.21+(o%2?-.47:.07)+.149*ce(c))*(1-$.focus):(.157-.11*E)*ce(c*.71)+no*(.61-.43*E))*(1-dn)+dn*De(f0,-1.41,1.41),-ct*.74+.025*ce(.87*c)),t1.has(R==null?void 0:R.job)){const pe=R.active*(1-dn);f.uniforms.expression.value.w-=pe*.73,f.uniforms.expression.value.z+=pe*.13*ce(1.06*R.c)}h||v[2].scale(s.headScale??be(s.head,s.head,s.head));const Ut=M?Nr($,o,c,P,Xe,v[2],!y&&o>=70):null;if(Ut){const{mid:pe,endPoint:we,open:Ge,portion:Et}=Ut;f.uniforms.pinch.value.set(pe.x,pe.y,pe.z,-Ge),f.uniforms.strand.value.set(we.x,we.y,we.z,Et);const yt=f.uniforms.expression.value,Bt=Ut.bowl.clone().lerp(Ut.target,.72-.41*G);Bt.applyMatrix4(xa().copy(v[2]).invert()).sub(be(0,.104,-.078));const wt=$.focus*(1-.41*e.attention),mn=Math.max(.168,-Bt.z);yt.z=yt.z*(1-wt)+wt*De(Bt.x*1.7/mn,-.75,.75),yt.w=yt.w*(1-wt)+wt*De(Bt.y*1.63/mn,-.99,.56);const Ot=H((L-.219)/.043)*H((.333-L)/.028);yt.y+=.18*Ot*$.ready*(1-yt.y)}for(let pe=0;pe<2;pe++){const we=pe*2-1,Ge=pe*3,Et=3+Ge,{upper:yt,foot:Bt,ankle:wt}=U0[pe];yt.y-=u0;const mn=qt(yt,Bt,be(we*(.101+.19*ne+(l?M?o===73?.057:.025:.16:0)),0,-1),s.thigh,s.shin);Pn(v[Et],yt,mn,Dt.thigh),Pn(v[Et+1],mn,Bt,Dt.shin),zn(v[Et+2],Bt,h?1.18:wt,U0[pe].yaw,0);const Ot=we*ye(K-.31)*E,Kn=we*ce(K-.31)*E,Ze=be(we*(s.shoulder-.005*ie),s.clavicle+.006*Ot+.007*Q+.003*se-ie*(.008+.004*we*oe),-.007-.017*Ot-.011*ie).applyMatrix4(v[1]);if(w&&pe===1){fl(e,Ze,d);continue}if((R==null?void 0:R.cupArm)===pe){Zc(e,Ze,pe,R);continue}let Ue=-.113+Ot*(.326+.294*Q)-.184*Q-.029*ie*we*oe,_e=.26+.103*E+.985*Q+.14*Ot+.64*ne+.095*Kn+ie*(.041*ye(c*.98)+.062*we*oe);if((l||o===5)&&(Ue=.28,_e=1.41+.118*ce(c*2.86+pe)),a){const He=je*(ve&&Pe%5<2?.5:1),Ke=ve&&pe===Pe%2?.5+.5*ye(.26*je+Pe):0;Ue=(o===3?.52:1.18)+.35*Ye*ce(He+pe*Math.PI),_e=1.38+.37*Ye*ce(He-.15+pe),ve&&(Ue=Ue*Ye+.79*Ke+.115*ye(Pe+pe),_e=.66+.46*_e-.39*Ke)}if(y&&!R&&!M&&r.activity==="chat"&&pe===(P>0?1:0)){const He=r.focus*(.53+.46*ce(c*2.7+P));Ue+=.51*He,_e+=.95*He}o===21&&(Ue=-.63,_e=.34),o===22&&(Ue=.42,_e=.97),o===27&&(Ue=.584+.18*ce(3.61*d+pe),_e=.847),o===26&&pe===1&&(Ue=.461,_e=1.104+.11*ce(d)),o===7&&pe===1&&(Ue=.506,_e=1.575),(o===20||o===24||o===28)&&pe===1&&(Ue=.416,_e=1.49),(o===41||o===43)&&(Ue=.41+.07*ce(c*3.17+pe),_e=1.11+.083*ye(13.4*c+pe)),o===42&&(Ue=.44,_e=pe?1.21+.093*ce(c*2.86):1.54),o===34&&(Ue=.63+.29*ce(d*3+pe),_e=.97),o>=35&&o<=38&&pe===1&&(Ue=.256,_e=1.45+.16*ye(d*3+o)),o===23&&pe===1&&(Ue=.31,_e=1.48),pe===0&&!h&&o!==21&&(Ue+=e.attention*(.39+.21*ce(4.8*c)-Ue),_e+=e.attention*(1.18+.27*ye(5.6*c)-_e)),Ue+=.032*ce(1.28*c+pe)+.41*ne;const kt=(b?.054:.05)+.017*Q+.026*ne+.007*ye(c*1.2+pe)+(ve?.046+.03*ce(je*.5+pe+Pe):0)+ie*(.009+.005*we*oe)-.01*Ot,v0=l?.074:.014+.022*E+.042*Q+.025*Ot+.007*ie*we*oe,Mt=Math.sqrt(s.upper**2-kt**2),g0=Math.sqrt(s.fore**2-v0**2),lt=Ze.clone().add(be(we*kt,-Mt*ye(Ue),-Mt*ce(Ue))),Fe=lt.clone().add(be(-we*v0,-g0*ye(_e+Ue),-g0*ce(_e+Ue)));let ft=Ue+_e*.86+.139*Kn+.048*ie*ce(c*1.52+we);if(en){const He=.31*je+pe*Math.PI,Ke=.5+.5*Math.tanh(3*ce(He)),vn=.083*(4*Ke*(1-Ke))+.006*(1+ce(je*2+.36*pe)),me=-1.02+.096*(pe?3-Ke:6+Ke);ft=1.095+.15*Ke,Fe.set(me,1.03+vn,-6.56+.051*Ke),Fe.sub(m.position).applyAxisAngle(be(0,1,0),-ae).divide(m.scale),Fe.sub(be(-we*.015,-.133,-.018).applyEuler(new Gt(ft,-we*.16,0,"YXZ"))),lt.copy(qt(Ze,Fe,be(we*.57,-1,.17),s.upper,s.fore))}if(o===23&&pe===1){const He=H((ce(.91*d)-.26)/.47);Fe.lerp(hn.clone().add(be(.124,-.036,-.044)),He),Fe.z-=.11*He*(1-He),lt.copy(qt(Ze,Fe,be(.57,-1,.061),s.upper,s.fore)),ft+=(2.99-ft)*He}if(h&&(lt.set(we*.224,.79,.14),Fe.set(we*.18,.859+.006*ce(c*1.53),-.095),ft=1.62),o===21&&(lt.set(we*.163,.981,.166),Fe.set(we*.043,.824,.174),ft=.21),l&&!(o===7&&pe===1)&&o!==24&&o!==28&&o!==20&&o!==23){const He=.008*ce(c*28+2.82*pe)*De(.5+.9*ce(c*2.1)),Ke=pe?1:1-H(e.attention);Fe.lerp(be(we*.116,(o<=12?.838:.818)/m.scale.y+He,-.406),Ke),lt.copy(qt(Ze,Fe,be(we*.37,-1,.61),s.upper,s.fore)),ft+=(1.501-ft)*Ke}if(o===1){const He=d*1.83,Ke=(1-ye(He))*.5,vn=e.attention,le=Ke**3,me=.5+.5*ce(He*2),xe=pe?be(15.284+.032*le,.979+.058*le+.006*me+.052*vn,-3.142+.014*le):be(15.29+.003*me,1.003+.008*le,-3.028+.007*le);xe.sub(m.position).applyAxisAngle(be(0,1,0),-ae).divide(m.scale);const Te=v[11+Ge];Te.makeRotationFromEuler(new Gt(pe?.38+.08*le:.14,pe?.51:-.25,pe?-.25:.17,"YXZ")),Fe.copy(xe).sub((pe?ha:Y1).clone().applyMatrix4(Te)),lt.copy(qt(Ze,Fe,be(we*.92,-.72,.39),s.upper,s.fore)),Te.setPosition(Fe)}if(M&&(ft=0,Fe.copy(pe?Ut.wrist:Ut.cradle),lt.copy(qt(Ze,Fe,be(we*(pe?1.02:.91),-1,pe?-.18:.22),s.upper,s.fore))),b&&n.strike&&pe===1){const He=n.swing,Ke=be(12.552,.884-.016*He,-3.168+.028*He);ft=1.11,Ke.sub(m.position).applyAxisAngle(be(0,1,0),-ae).divide(m.scale),Fe.copy(Ke).sub(be(-.015,-.122,-.025).applyEuler(new Gt(ft,-.16,0))),lt.copy(qt(Ze,Fe,be(.75,-1,.4),s.upper,s.fore))}t1.has(R==null?void 0:R.job)?ft=_c(e,pe,R,Ze,lt,Fe):R&&(ft=Gl(e,d,pe,R,hn,Ze,lt,Fe,ft)),Pn(v[9+Ge],Ze,lt,.283),Pn(v[10+Ge],lt,Fe,.24);const Eo=R||o===1||M||k;if(o!==1)if((Ln=R==null?void 0:R.support)!=null&&Ln[pe])v[11+Ge].copy(R.support[pe]);else if(M){const He=lt.clone().sub(Ze).normalize(),Ke=Fe.clone().sub(lt),vn=v1().setFromUnitVectors(He,Ke.clone().normalize());vn.multiply(v1().setFromUnitVectors(ya,He)),v[10+Ge].makeRotationFromQuaternion(vn).scale(be(1,Ke.length()/.24,1)).setPosition(lt),v[11+Ge].makeRotationFromQuaternion(pe?Ut.right:Ut.left).setPosition(pe?Ut.grip:Ut.bowl)}else{const He=re&&!(n!=null&&n.strike)?1-e.attention:0,Ke=He*(.117*Ot+.067*Kn+.064*ie*ye(c*.94+pe)),vn=He*(.06*Kn-.031*Ot+.038*ie*ce(c*1.28+pe));zn(v[11+Ge],Fe,ft,Eo?0:-we*(.16+.31*Q+Ke),Eo||l||h?0:we*(.032-.18*Q+vn))}}b&&((Uo=n==null?void 0:n.doors)!=null&&Uo.reach)&&hl(e,n,t,Pn),f.uniforms.firstPerson.value=b&&!t?1:0,f.uniforms.afterDark.value=Number(g)||0,na(u,m,v,S),u.visible=!h,u.position.copy(m.position),u.position.y+=.014-S,u.rotation.y=m.rotation.y,u.material.uniforms.strength.value=.66-S,Tn&&(u.position.y=Math.ceil((n.p.y-S)/.16)*.16+.013)}function n3(e,n={},t=e3,d=!1,g=[]){const x=[];function p(S,I,B){var _;const O=(_=n.eye)==null?void 0:_.value;return!O||!Oa(g,O,I.x,I.y??0,I.z)?!1:B===null||Oa(g,O,I.x,I.y??0,I.z,B)?!0:(x.push(S),!1)}const i=new Nt;i.name="Shift workers",e.add(i);const o=new s0(1.24,1.68).rotateX(-ut/2),m=zi(i),f=[0,1,2,3,4,5,6,7,8,7,3,4,8,5,4,7,2,1,8,8,7,7,7,6,6,7,7,7,7,7,2,8,6,8,7,6,3,4,5,7,2,6,7,4,2,7,8,7,4,3,8,5,6,7,2,7,8,2,6,7,6,7,4,5,2,7,4,3,6,7,8,5,6,3,2,7,6,3,4,5,6,7,4,2,7,8],v=new Map;function u(S,I,B,O=!1){const _=zs(S,I,B,O);if(d){_.userData.recipe=[S,I,B,O];for(const j of[_.index,...Object.values(_.attributes)])j.onUpload(function(){this.array=null})}return _}let s=1/0;const y=new Set,b={value:null},c={value:0};typeof document<"u"&&new Es().load("./cover/hem.webp",S=>{S.colorSpace=la,S.flipY=!1,S.anisotropy=8,b.value=S,c.value=1});function a(S,I,B){const O=(B==null?void 0:B.route.seed)||I,_={102:8,103:6,104:7,105:8,86:4,87:2,88:7,89:6,90:8,91:7,92:2,93:5,94:8,95:7,96:6}[I]??f[I]??(I%2?7:6),j=_%2===1||I===55,R=B?Il(O,Sn.get(I),B.riding,j):null,$=Array.from({length:15},xa),[G,X,Z]=i1[I]||wa[_],A=new it((R==null?void 0:R.dye)??"#"+G),V=new it((R==null?void 0:R.denim)??"#"+X),W=new it((R==null?void 0:R.edge)??"#"+Z);if(!B&&I>=9&&!i1[I]){const he=new it(.96+.65*ye(I*1.31),1+.59*ce(2.31*I),1+.64*ye(5.21*I));A.multiply(he),V.multiply(he)}const Q=I===0?be(1,1,1):Ms[I]?be(...Ms[I]):be(.974+.059*ce(I*2.71),.996+.077*ce(I*2.13),.962+.068*ye(I*1.125));R&&!B.riding&&Q.set(R.chest,R.waist,R.limbs);const ne=.88+.132*ye(O*1.95),F=be(ne,ne*(.934+.075*ce(3.67*I)),ne*(.876+.09*ye(1.431*I)));R&&F.set(1,.97-.106*R.warmth,.936-.218*R.warmth).multiplyScalar(R.tan);const T=(R==null?void 0:R.pattern)??(I===33?24:I===19||I===31?18:I>=60&&I<=79?[0,3,4,0,1,0,17,0,2,-14,0,3,1,0,0,0,3,0,4,1][I-60]:0),U=R?+R.elder:+[19,21,27,31,105].includes(I),D=[1,21,25,26,27,29,34].includes(I)?.71:0,J=I>=60&&I<=73,ae=new At({glslVersion:q0,defines:{...J?{DINER:1}:{},...n.lightTiles?{LIGHT_CELLS:1}:{}},uniforms:{...n,castSkin:b,plateLoaded:c,reliefPlate:{value:bl()},...J?{pinch:{value:new sn},strand:{value:new sn}}:{},plateIndex:{value:(R==null?void 0:R.portrait)??ri(I,!j)},fit:{value:Q},complexion:{value:F},character:{value:new sn(U,T,D,R?1+R.ease:0)},expression:{value:new sn},affect:{value:new sn},outfit:{value:A},denim:{value:V},edging:{value:W},rig:{value:$},firstPerson:{value:0},helmetOn:{value:0},afterDark:{value:0}},vertexShader:Jl,fragmentShader:t+`
`+t3}),te=I>=60&&I<=73?"meal":I>=74&&I<=82?"street":I>=83?"trade":"model",ee=i1[I]||I===7?"character"+I:te+_+(F0(I).seat?"seat":"stand")+(fi.has(I)?"short":"long")+(Sn.has(I)?":"+Sn.get(I):"");function K(he){const ke=(he&&J&&I>=64&&_!==2?ee.replace("seat","stand"):ee)+(B!=null&&B.riding?"Ride":"")+(he?"Low":"High");if(!v.has(ke)){if(!he&&I!==0){if(!s)return null;s--}const Be=u(_,I,he,!!(B!=null&&B.riding));Be.userData.lastSeen=0,v.set(ke,Be)}return v.get(ke)}const se=new Ve(K(I!==0),ae);se.name=S,i.add(se);const re=(B==null?void 0:B.route.height)??F0(I).height,ie=wr(I,j,Q,re);ie.headScale=be((R==null?void 0:R.faceWidth)??1,(R==null?void 0:R.faceHeight)??1,1).multiplyScalar(ie.head),se.scale.set(ie.width,re,ie.depth),ae.uniforms.contour={value:be(ie.rib,ie.pelvic,j?1:0)};const oe=new Ve(o,new At({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.66},left:{value:be()},right:{value:be()}},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float strength;uniform vec3 left,right;
    float contact(vec3 foot){
      vec2 d=(p-foot.xy)*vec2(14.,7.);
      return foot.z*exp(-dot(d,d));
    }
    void main(){
      float a=.37*exp(-dot(p,p)*17.)+.86*(contact(left)+contact(right));
      gl_FragColor=vec4(.003,.004,.006,strength*min(1.,a));
    }`}));return i.add(oe),{id:I,mesh:se,mat:ae,rig:$,shadow:oe,fit:Q,geometry:K,low:I!==0,male:j,shape:ie,extra:B,wear:R}}const r=Ws.map(([S],I)=>a(S,I)),l=Pl(),h=[],w=[],k=[];let M;function P(S,I,B){var _;if(S!=null&&S.bike&&!M){const j=zs(0,0,!1,!0),R=j.attributes.position.count;j.setAttribute("paintId",new R0(new Uint8Array(R),1)),j.setAttribute("uv",new rt(new Float32Array(R*2),2)),M=new Ve(j,r[0].mat),M.name="Lan · Mũ bảo hiểm",r[0].mesh.add(M)}M&&(M.visible=!!(S!=null&&S.bike)),r[0].mat.uniforms.helmetOn.value=S!=null&&S.bike?1:0;const O=(_=S==null?void 0:S.bike)==null?void 0:_.traffic;for(const j of k)j&&(j.mesh.visible=j.shadow.visible=!1);if(O){for(const j of O)if(j.visible){if(B&&!p1(B,j.x,j.y+.82,j.z,null))continue;const R=j.style;let $=k[R];if(!$){const G={riding:!0,route:{seed:40+R,height:1}};$=k[R]=a("Skyway · Giao hàng",[18,17,40,39][R%4],G),$.passenger={p:be(),bike:j},$.shadow.visible=!1}$.mesh.visible=!0,$.passenger.bike=j,$.passenger.p.set(j.x,j.y,j.z),pi($,$.passenger,!0,I)}}}function L(S,I,B,O,_){var $,G;const j=l.sample(S,I,B);for(const X of h)X.actor.low||w.push(X),X.actor.mesh.visible=X.actor.shadow.visible=X.drawn=!1;h.length=0;const R=Ll(j,($=S==null?void 0:S.p)==null?void 0:$.y,((G=n.quality)==null?void 0:G.value)===0);for(const X of j){if(h.length>=R)break;const Z=X.pose;if(O&&X.d>5&&!p1(O,Z.x,Z.y+.87,Z.z,_))continue;const A=X.actor??(X.actor=a(X.route.name,X.route.id,X));O&&X.d>4&&(S==null?void 0:S.talking)!==A.id&&p(A,Z,_)?A.mesh.visible=A.shadow.visible=!1:Ps(A,S,!1,I,B,null),X.drawn=!0,h.push(X),A.low||(y.add(A.mesh.geometry),A.mesh.geometry.userData.lastSeen=I)}for(const X of w)if(!X.drawn){const Z=X.actor;Z.mesh.geometry=Z.geometry(!0),Z.low=!0,Z.lastFootPos=null}w.length=0}const H=Vl(i,r[1].mat);typeof document<"u"&&Ql(r[0]).catch(S=>console.warn("Using base player mesh",S));function N(S,I,B,O,_,j=null){x.length=0,s=d&&_?1:1/0,H(S,B),m(S,B),y.clear();for(const R of r)Ps(R,S,I,B,O,_,j,p),R.low||(y.add(R.mesh.geometry),R.mesh.geometry.userData.lastSeen=B);L(S,B,O,_,j),P(S,O,_);for(const[R,$]of v)R.endsWith("High")&&!y.has($)&&Math.abs(B-$.userData.lastSeen)>4&&(v.delete(R),$.dispose())}const z=nc(g);N.eyeFocus=(S,I,B,O,_)=>z(S,r,h,I,B,O,_);const q=[];let C=0,Y=!1;function E(S,I,B){if(S.low||!S.mesh.visible||S.id===B)return;const O=S.mesh.position;if((O.x-I.x)**2+(O.z-I.z)**2<2.35**2)return;const _=S.geometry(!0);_&&_!==S.mesh.geometry&&(q.push(S.mesh,S.mesh.geometry),S.mesh.geometry=_)}return N.beforeMirror=(S,I,B)=>{const O=r[0].mat.uniforms.firstPerson;if(C=O.value,O.value=0,Y=!0,B&&d){for(let _=1;_<r.length;_++)E(r[_],S,I);for(const _ of h)E(_.actor,S,I)}},N.afterMirror=()=>{if(Y){for(let S=0;S<q.length;S+=2)q[S].geometry=q[S+1];q.length=0,r[0].mat.uniforms.firstPerson.value=C,Y=!1}for(let S=0;S<x.length;S++){const I=x[S];I.mesh.visible=I.shadow.visible=!1}},N.restore=()=>{if(!d)return;const S=new Map;for(const[I,B]of v){if(B.index.array)continue;const O=u(...B.userData.recipe);O.userData.lastSeen=B.userData.lastSeen,S.set(B,O),v.set(I,O)}for(const{mesh:I}of r)I.geometry=S.get(I.geometry)??I.geometry;for(const I of k)I&&(I.mesh.geometry=S.get(I.mesh.geometry)??I.mesh.geometry);for(const I of[...l.crowd,...l.dancers])if(I.actor){const{mesh:B}=I.actor;B.geometry=S.get(B.geometry)??B.geometry}},N}const Ss=`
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
`;function ui(e){return e.minFilter=e.magFilter=Lo,e.generateMipmaps=!1,e.needsUpdate=!0,{value:e}}const o3="./",a3="?b=d72fab12b8ae";async function To(e,n="auto"){const t=await fetch(o3+e+a3,{priority:n});if(!t.ok)throw Error(e+" HTTP "+t.status);return t}function ka(e){if(e.version!==1||!Number.isInteger(e.size)||e.size<1||e.grid.length!==3||!e.grid.every(n=>Number.isInteger(n)&&n>0)||!(e.step>0))throw Error("Wrong GI format")}async function oa(e){const n=await(await To(e+"bake.json")).json();ka(n);const[t,d,g]=await Promise.all(["lit","shed","sh"].map(async x=>new Uint8Array(await(await To(e+x+".bin")).arrayBuffer())));return{meta:n,lit:t,off:d,volume:g}}async function s3(e,n){if(!globalThis.DecompressionStream)return oa(e);try{const d=(await To("fast/"+n+".pack")).body.pipeThrough(new DecompressionStream("gzip")),g=new Uint8Array(await new Response(d).arrayBuffer()),x=g.indexOf(10);if(x<1||x>4096)throw Error("Missing bake header");const p=JSON.parse(new TextDecoder().decode(g.subarray(0,x)));ka(p);const i=x+1,o=p.size*p.size*4;if(g.length!==i+o*2+p.grid.reduce((m,f)=>m*f,24))throw Error("Invalid bake length");return{meta:p,lit:g.subarray(i,i+o),off:g.subarray(i+o,i+o*2),volume:g.subarray(i+o*2)}}catch(t){return console.warn("Retrying from original lightmaps.",t.message),oa(e)}}function di(e,n){const[t,d,g]=e.grid;if(n.length!==t*d*g*24)throw Error("Wrong probe count");const x=t*d*4,p=new Uint8Array(x),i=new Uint8Array(g*6),o=m=>m%6*g+Math.floor(m/6);for(let m=0;m<i.length;m++){if(i[m]||o(m)===m)continue;p.set(n.subarray(m*x,(m+1)*x));let f=m;for(;;){const v=o(f);if(i[f]=1,v===m)break;n.copyWithin(f*x,v*x,(v+1)*x),f=v}n.set(p,f*x)}return ui(new Xi(n,t,d*6,g))}function i3({meta:e,lit:n,off:t,volume:d}){const{size:g}=e;if(n.length!==g*g*4||t.length!==n.length)throw Error("Wrong lightmap size");const x=p=>ui(new Fo(p,g,g,Rs,ca));return{fcLightmapLit:x(n),fcLightmapShed:x(t),fcProbeVolume:di(e,d),fcProbeOrigin:{value:new fe(...e.origin)},fcProbeSize:{value:new fe(...e.grid)},fcProbeStep:{value:e.step}}}function r3(){let n=(d=>d.replace(/fc[A-Z]\w*/g,g=>"d"+g).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(Ss)+Ss.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const t={};for(const d of["","d"])for(const g of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])t[d+"fc"+g]={value:null};return{glsl:n,uniforms:t}}async function hi(e=!1,n=()=>{}){const t=await Promise.all(["day","night"].map(async(x,p)=>{const i=p?"gi/night/":"gi/",o=await(e?oa(i):s3(i,x)),m=i3(o);return n(x),{path:i,meta:o.meta,uniforms:m}})),d={...t[0].uniforms,...Object.fromEntries(Object.entries(t[1].uniforms).map(([x,p])=>["d"+x,p]))};async function g(x){const p=t[x],i=p.meta;if(e||i.step<=.625)return;const o=await(await To(p.path+"bake.json","low")).json();if(ka(o),o.step>=i.step||o.origin.join()!==i.origin.join()||o.grid.some((u,s)=>(u-1)*o.step!==(i.grid[s]-1)*i.step))return;const m=await(await To(p.path+"sh.bin","low")).arrayBuffer(),f=di(o,new Uint8Array(m));return{prefix:x?"d":"",t:f.value,meta:o}}return{uniforms:d,meta:t[0].meta,refine:g}}function aa(e,n,t){const d=new Ns(e,n,n,t);return d.wrapS=d.wrapT=pa,d.magFilter=Lo,d.minFilter=ua,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,{value:d}}function c3(e,n,t,d,g,x,p,i){const o=d-1,m=d*4,f=g*d/(510*x);let v=p*m;for(let u=p;u<i;u++){const s=u*m,y=(u-1&o)*m,b=(u+1&o)*m;for(let c=0;c<d;c++){const a=c*4+1,r=s+a,l=e[r];n[v++]=2*e[r-1]-l,n[v++]=2*e[r+1]-l,n[v++]=l;const h=(e[s+(c-1&o)*4+1]-e[s+(c+1&o)*4+1])*f,w=(e[y+a]-e[b+a])*f,k=127.5/Math.sqrt(1+h*h+w*w);t[v]=128+h*k,n[v++]=Math.trunc(128+w*k)}}}async function mi(e){if(typeof createImageBitmap!="function")return e;const n=await fetch(e);if(!n.ok)throw Error("Unable to load "+e);return n.blob()}async function vi(e){if(typeof e!="string")return createImageBitmap(e);const n=new Image;return n.src=e,await n.decode(),n}function gi(e){e.close?e.close():e.removeAttribute("src")}async function sa(e=()=>{}){const n=document.createElement("canvas");try{const g=["alb","nrm","arh"],x=await Promise.all(g.map(m=>mi("./fast/"+m+".webp"))),p=new Uint8Array(13*512*512*4),i=new Uint8Array(p.length);n.width=n.height=512;const o=n.getContext("2d",{willReadFrequently:!0});for(const[m,f]of g.entries()){const v=await vi(x[m]);try{if(v.width!==2048||v.height!==2048)throw Error("Material sheet size");for(let u=0;u<13;u++){o.drawImage(v,u%4*512,(u>>2)*512,512,512,0,0,512,512);const s=o.getImageData(0,0,512,512).data,y=u*512*512*4;if(m===1)for(let b=0;b<s.length;b+=4)p[y+b+3]=s[b],i[y+b+3]=s[b+1];else l3(m===0?p:i,s,y)}}finally{gi(v)}e(f)}return{albedo:aa(p,512,13),packedMap:aa(i,512,13)}}catch(t){console.warn("Retrying with separate materials.",t.message);const d=await Ma(512);for(const g of["alb","nrm","arh"])e(g);return d}finally{n.width=n.height=0}}function l3(e,n,t){for(let d=0;d<n.length;d+=4)e[t+d]=n[d],e[t+d+1]=n[d+1],e[t+d+2]=n[d+2]}const As=e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength);async function Ma(e,n,t){const d=await(await fetch("./textures/sets.json")).json(),g=!!(n&&(t!=null&&t.copyTextureToTexture)),x=document.createElement("canvas");x.width=x.height=e;const p=x.getContext("2d",{willReadFrequently:!0});async function i(b){const c=await vi(await mi(b));try{if(e===2048&&(c.width!==e||c.height!==e))throw Error("Invalid Ultra resolution: "+b);return p.drawImage(c,0,0,e,e),p.getImageData(0,0,e,e).data}finally{gi(c)}}const o=g?new Fo(null,e,e):null,m=new fe,f=d.length,v=e*e*4,u=()=>aa(g?null:new Uint8Array(v*f),e,f),s={packedMap:u(),albedo:u()};async function y(b,c,a){if(!g){b.image.data.set(c,a*v);return}await n(),o.image.data=As(c),b.generateMipmaps=a===f-1,t.copyTextureToTexture(o,b,null,m.set(0,0,a)),o.image.data=null}try{if(g)for(const{value:a}of Object.values(s))a.source.dataReady=!1,await n(a);const b=e===2048,c=b?new Uint8ClampedArray(v):null;for(const[a,[r,,,l,h]]of d.entries()){const w=(b?"./hi/":"./textures/")+r+"-",k=b?["alb","relief"]:["alb","arh","nrm"],M=await Promise.allSettled(k.map(N=>i(w+N+".webp"))),P=M.find(N=>N.status==="rejected");if(P)throw P.reason;const L=As(M[0].value),H=M[1].value;if(b){let N=performance.now();for(let z=0;z<e;z+=128)c3(H,c,L,e,l,h,z,z+128),g&&performance.now()-N>5&&(await n(),N=performance.now())}else{const N=M[2].value;for(let z=0;z<v;z+=4)L[z+3]=N[z],H[z+3]=N[z+1]}await y(s.packedMap.value,b?c:H,a),await y(s.albedo.value,L,a)}if(n&&!g)for(const{value:a}of Object.values(s))await n(a);return s}catch(b){for(const{value:c}of Object.values(s))c.dispose();throw b}finally{o&&(o.image.data=null,o.dispose()),x.width=x.height=0}}const Ko=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,js=`const float INV_PI=.318309886;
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
`,Ts=`in vec4 tint,params;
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
`,Is=`in vec4 pigments,props; in vec3 wp,wn;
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
`,f3=`// One short secondary ray per visible point, using the main camera depth.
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
`,p3=`in vec2 vUv;out vec4 color;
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
   float ax=clamp((dot(a,dir)*k-dot(a,u))/den,0.,-6.43/u.y);
   vec3 d=a+u*ax;
   float along=dot(d,dir);
   float radius=.047+.083*ax;
   float w=radius*inversesqrt(den);
   float visible=smoothstep(-w,w,along)*smoothstep(-w,w,dist-along);
   vec3 crossD=d-dir*along;
   float e=dot(crossD,crossD)/(radius*radius);
   if(visible>.001&&e<15.){
    // Avoid veiling faces when the viewer looks up the axis of a lamp.
    float halo=.38*exp(-2.08*e)+.063*exp(-.31*e);
    float attenuation=exp(-.028*max(0.,along))/(1.+.335*ax);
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
`,u3=`// Powered glass, its spill and the image in standing water share one drive.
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
`,d3=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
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
`,h3=`in vec2 vUv;out vec4 color;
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
`,de=e=>({value:e}),$t=(...e)=>new fe(...e),X0=(e=1,n=1,t=!1,d=!1)=>new l1(e,n,{depthBuffer:t,depthTexture:t?new ra(e,n,_1):null,type:Ki,generateMipmaps:d,minFilter:d?ua:Lo}),m3="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Yt=(e,n,t=m3,d={})=>new At({glslVersion:q0,vertexShader:t,fragmentShader:n,uniforms:e,depthWrite:!1,depthTest:!1,...d});function v3(e,n){return Promise.all([hi(e.capture,n),e.capture?Ma([512,1024,2048][e.tier]):sa(n)]).catch(t=>({error:t}))}async function P3(e,n,t,d=v3(t),g=()=>{},x=async()=>{}){Br();const p=new Ji({canvas:e,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!p.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const i=new Ha(64,1,.039,155),o=new bo,m=new bo,f=new G1(-1,1,1,-1,0,1),v=new G1(-22.7,22.7,17.025,-17.025,.1,83),u={format:Zi,type:Yi};function s(){if(t.capture)return!1;const le=p.getContext(),me=new l1(4,4,{...u,depthBuffer:!1});try{return p.setRenderTarget(me),le.checkFramebufferStatus(le.FRAMEBUFFER)===le.FRAMEBUFFER_COMPLETE}finally{p.setRenderTarget(null),me.dispose()}}const y=s();function b(le,me){const xe=X0(1,1,le,me);return y&&Object.assign(xe.texture,u),xe}const c=b(!0,!0),a=new Oe;let r=0;const l=b(!0,!1),h=b(!0,!0),w=new l1(1,1,{format:Ds,type:ca,depthTexture:new ra(1,1,_1)}),k=X0(),M=b(!1,!0),P=X0(64,64,!1,!0);let L=X0(),H=X0(),N=new Oe,z=!0,q=0,C=!0;const Y=r3(),E={albedo:de(null),packedMap:de(null)};let S=$t(...Pi).normalize(),I=new Oe,B=new Oe,O=new Oe;const _=new Float32Array(16),j={fair:de($t()),figureScale:de(1),exportBus:de(1),contacts:de(_),roadLight:de(null),feed:de(new K0(1,1)),cupSwing:de(0),...Y.uniforms,...E,rain:de(0),shower:de(0),rotor:de(0),night:de(0),supply:de(1),time:de(0),shed:de(0),heat:de(0),wet:de(.78),flicker:de(1),quality:de(t.tier),lamp:de(0),fog:de(1),eye:de(i.position),front:de($t()),sun:de(S),sunlight:de($t(10.6,7.27,4.02)),shadow:de(w.depthTexture),lightMatrix:de(I),lampBounds:de(null),practical:de([]),power:de([]),lights:de(0),splash:de(0),cloud:de(0),mirrorEye:de($t()),bankEye:de($t()),mirrorY:de(.009),lensEye:de(new sn),mirror:de(null),reflectOn:de(0),reflectedView:de(O),bankMap:de(null),bankView:de(a),bankOn:de(0),worldClip:de(new Oe),contactWeight:de(0),clipInv:de(B),size:de(new K0),zBuffer:de(l.depthTexture),src:de(l.texture),vol:de(k.texture),meter:de(null),bloom:de(M.texture),ev:de(0),previous:de(N),t:de(0),speed:de(0),shutterMix:de(0),focus:de(6),edge:de(1),roll:de(0),hdr:de(0),flare:de(0),sunUV:de(new K0)},R=$r();let $=null,G=null;Object.assign(j,{pathWeight:de(0),lightField:de(null),rayRows:de(R.data)});const X=Or(j);function Z(){return $??($=Wr().then(le=>{le&&(G=le.keys,j.lightField.value=p0(le.texture))}))}const A=c2(p.capabilities.maxFragmentUniforms),V=Ko+S2+`
`+(A?"#define NEON_STRIPS "+A+`
`:"")+u3+`
`,W=p.capabilities.maxFragmentUniforms>=288,Q=f2+`
`+(W?`#define TWO_LEVELS
`:"")+V+Y.glsl+`
`+Zr+`
`;Object.assign(j,{signCount:de(0),signCenter:de(null),signPanel:de(null),signPower:de(null)}),j.inspection=de(Array.from({length:5},()=>new fe));const ne=Yt(j,Q+js+c1+u1+Is,Ts,{depthWrite:!0,depthTest:!0,side:An}),F=Yt(j,`#define SHARD
`+Q+js+c1+u1+Is,Ts,{transparent:!0,side:An,depthTest:!0,forceSinglePass:!0}),T=new Ve(new Rt(128,32,16),Yt(j,Ko+Yr,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Qi,depthTest:!0}));T.renderOrder=4,o.add(T);let U=194;const D=()=>(U=Math.imul(1664525,U)+1013904223>>>0)/4294967296,J=new Lt,ae=[];for(let le=0;le<5900;le++)ae.push(D()*21-7.8,D()*8,D()*29-14.5);J.setAttribute("position",new rt(ae,3));const te=new Vs(J,Yt(j,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",Ko.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:Po}));o.add(te);const ee=Yt({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:An,colorWrite:!1}),K=Yt(j,Q+f3+`
`+p3),se=new Ve(new s0(2,2),K);se.frustumCulled=!1,m.add(se);function re(le,me){se.material=le,p.setRenderTarget(me),p.render(m,f)}const ie=Yt({src:j.src},d3),oe=Yt({src:j.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),he=Yt({avg:de(P.texture),old:de(null),dt:de(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),ge=X0(1,1,!1,!0);j.softScene=de(null);const ke=Yt(j,ss+`
  in vec2 vUv;uniform sampler2D src,zBuffer;uniform vec4 lensEye;
  uniform mat4 clipInv;out vec4 color;
  void main(){
   color=isolateFar(src,zBuffer,vUv,vec2(clipInv[3].w-clipInv[2].w,2.*clipInv[2].w),lensEye);
  }`),Be=Yt(j,Ko+ss+h3),ve=new Ha,Pe=new Ga($t(0,1,0),-.009),je=j.size.value,Ye=new bo;for(const le of[ne,F,K,ie,oe,he,ee])Ye.add(new Ve(se.geometry,le));const ct=new bo;ct.add(new Ve(se.geometry,Be)),p.setRenderTarget(l);const nt=p.compileAsync(Ye,f);p.setRenderTarget(null);const Wt=p.compileAsync(ct,f),ot=typeof n=="function"?await n():n,Xe=i2(ot.events);j.roadLight.value=Xe.data;const en=Qr(o,j),to=M2(o,j,ot.events),xt=R2(ot),l0=l2(ot.labels,A);j.signCenter.value=l0.centers,j.signPanel.value=l0.panels,j.signPower.value=l0.watts,j.practical.value=xt.positions,j.power.value=xt.power;const D0=new Fo(xt.cells,128,128,$i,_1);D0.needsUpdate=!0,j.lightTiles=de(D0);let f0=xt.revision;j.lampBounds.value=xt.bounds,j.lights.value=ot.lights.length;const dn=rc(o,ne),qo=fc(o,ne),no=mc(o,ne),x1=Ur(o,ne),oo=pc(o,ne);function B0(le){for(const me of[le.index,...Object.values(le.attributes)])me==null||me.onUpload(function(){this.array=null})}function p0(le){var me;return!t.capture&&((me=le==null?void 0:le.image)!=null&&me.data)&&(le.onUpdate=xe=>{xe.image.data=null}),le}const $n=[];for(let[le,me]of ot.draws??Wn(ot)){ot.draws&&B0(me);let xe=new Ve(me,le==="glass"?F:ne);xe.name=le,xe.frustumCulled=!!ot.draws,xe.renderOrder=le==="glass"?2:le==="out"?1:0,o.add(xe),$n.push(xe)}const V0=[["H-3 · Lantern gallery",g2,29],["Hẻm 12 · Shop fittings",z2,16],["05 · Rack hardware",F2,10],["Hẻm OS · Desktop",P2,8]].map(([le,me,xe])=>{const Te=me();ot.draws&&B0(Te);const Le=new Ve(Te,ne);return Le.name=le,Le.matrixAutoUpdate=!1,o.add(Le),{mesh:Le,build:me,range:xe}});ot.parts.length=0,g("mesh"),await x();const Ro=O2(er,o,!1,j.time,j.sun,j.sunlight),ao=tc(o,j,Yt,D,V);let ht,Xt=null;const C0=new Nt;async function No(le){let me=performance.now();Xt=new Nt,o.add(Xt),Xt.add(C0),ht=E2(le,t);for(let[xe,Te,Le,qe,Qe=0,mt=0,Fn=0]of ot.labels){performance.now()-me>25&&(await x(),me=performance.now());const qn=$s(xe)?-1:xe.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(xe)?2.2:0,Qn=/^(?:club-screen|run-\d|fab-(laser|mill|print|repair|matter)|owner-screen-|house-screen-|works-screen-|wing-screen|dock-screen-|wreck-screen-)/.test(xe),pt=Yt({...j,screen:de(Qn),luminous:de(xe.startsWith("metro-")?1.8:xe.startsWith("river-shop")?.48:qn),print:de(null)},Q+A2+`uniform bool screen;uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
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
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let zt=new Ve(new s0(Le,qe),pt);zt.position.set(...Te),zt.rotation.set(Fn,Qe,mt),zt.renderOrder=1,(Te[1]+qe*.5<7?C0:Xt).add(zt),ht.bind(zt,xe,Te[1]>3.2)}g("print"),await U0()}let Do;function U0(){return Do??(Do=u0())}async function u0(){const le=await d;if(d=null,le.error)throw le.error;const[me,xe]=le;Tn(me,xe),t.capture&&t.tier>0&&await Z(),await vn,g("gpu"),await x()}function Tn(le,me){for(const[xe,Te]of Object.entries({...le.uniforms,...me}))j[xe].value=p0(Te.value);Y.refine=le.refine,Y.meta=le.meta}let tn=0,Yn=t.capture?t.tier:0,hn=!1,d0=0,Zn=!1;const Ut=new Set;function Bo(le){if(t.capture||!Y.refine||Ut.has(le))return;Ut.add(le);const me=Fe;Y.refine(le).then(xe=>{if(!xe||me!==Fe)return;const{prefix:Te,t:Le,meta:qe}=xe,Qe=j[Te+"fcProbeVolume"];Qe.value.dispose(),Qe.value=p0(Le),j[Te+"fcProbeSize"].value.set(...qe.grid),j[Te+"fcProbeStep"].value=qe.step}).catch(xe=>{console.warn("Using compact lighting.",xe.message)})}function E0(){t.capture||!t.body||(t.tier&&Bo(t.night>=.5?1:0),Yn!==t.tier&&!Zn&&O0(t.tier).catch(le=>{le.name!=="AbortError"&&(console.warn("Keeping current materials.",le.message),t.tier=Yn,Ln())}))}async function O0(le,me=!1){const xe=++tn;Zn=!0;try{await Vo(le,xe,Fe,me)}finally{xe===tn&&(Zn=!1)}}async function Vo(le,me,xe,Te){if(ft)throw Error("Restoring graphics");if(le===Yn){!Te&&t.tier!==le&&(t.tier=le,Ln());return}const Le=()=>{if(xe!==Fe||me!==tn)throw new DOMException("Detail selection changed","AbortError")},qe=async mt=>{Le(),mt&&p.initTexture(p0(mt)),await x(),Le()},Qe=le===0?await sa():await Ma([512,1024,2048][le],qe,p);if(xe!==Fe||me!==tn){Object.values(Qe).forEach(mt=>mt.value.dispose());return}for(const mt of Object.keys(Qe))j[mt].value.dispose(),j[mt].value=p0(Qe[mt].value);Yn=le,!Te&&t.tier!==le&&(t.tier=le,Ln())}const so=q2(),Co=jr();let In=1,h0=!1,m0=null;function Ln(le=!1){le!==!0&&(so.reset(),In=1);const me=Math.max(1,e.clientWidth),xe=Math.max(1,e.clientHeight),[Te,Le]=Pr(me,xe,devicePixelRatio,t.tier,In,t.capture,t.adaptive);je.set(Te,Le),i.aspect=me/xe,i.fov=_n.radToDeg(2*Math.atan(1.196/Math.max(1.12,i.aspect))),i.updateProjectionMatrix(),(e.width!==Te||e.height!==Le)&&p.setSize(Te,Le,!1),l.setSize(Te,Le);const qe=t.adaptive&&!t.capture?In:1;j.figureScale.value=qe;const Qe=[.33,.485,qe<.8?.51:qe<1?.62:.705][t.tier],mt=t.capture?Qe:[.32,.43,.54][t.tier];h.setSize(Math.ceil(Te*Qe),Math.ceil(Le*Qe)),k.setSize(Math.ceil(Te*mt),Math.ceil(Le*mt)),M.setSize(Math.ceil(Te/3),Math.ceil(Le/3));const Fn=J2(Te,Le,t.tier);c.setSize(Math.max(1,Math.floor(Te*Fn)),Math.max(1,Math.floor(Le*Fn))),j.bankMap.value=null,j.bankOn.value=0;const qn=t.capture?4096:[2048,3072,4096][t.tier];w.setSize(qn,qn*.75),le?j.reflectOn.value=0:(C=!0,z=!0)}const Uo=Dc(o,ne);cc(o,j);const pe=n3(o,j,Q,!!ot.draws&&!t.capture,ot.occluders),we=o.getObjectByName("Shift workers"),Ge=Mc(we,ne),Et=h2(o,ne,j),yt=s2(we,ne);function Bt(){x1.beforeDepth(),we.visible=ao.group.visible=!1;const le=m0?$t(m0.x,6,Hs-18):h0?$t(-45,6,36):$t(7,4,0);v.position.copy(le).addScaledVector(S,40),v.lookAt(le),v.updateMatrixWorld(),I.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),to.visible=te.visible=T.visible=!1,Xt&&(Xt.visible=!1),en.visible=!1;for(const{mesh:me}of V0)me.visible=!0;o.overrideMaterial=ee,$n.forEach(me=>{me.visible=me.name!=="glass",me.geometry.setDrawRange(0,1/0)}),p.setRenderTarget(w),p.render(o,v),o.overrideMaterial=null,$n.forEach(me=>me.visible=!0),to.visible=te.visible=T.visible=!0,Xt&&(Xt.visible=!0),C=!1,ao.group.visible=!0}const wt=new _a,mn=new _a,Ot=j.worldClip.value,Kn=$t(),Ze=ot.draws?Si(ot.occluders):null;function Ue(le,me,xe=O,Te=j.mirrorY.value,Le=h.height){var qn,Qn;const qe=me?mn.setFromProjectionMatrix(xe):wt;en.visible=en.geometry.boundingBox.distanceToPoint(i.position)<9,Ze==null||Ze.prepare(le.position,qe,me?Te:null),ht==null||ht.face(le,me?Le:l.height,Ze);for(const{mesh:pt,range:zt}of V0){const Rn=pt.geometry.boundingBox;pt.visible=qe.intersectsBox(Rn)&&Rn.distanceToPoint(i.position)<zt*(t.tier===0?.65:1)}const Qe=i.position,mt=Qe.x<-8.3||Qe.z<-19.5||Qe.z>22||Qe.x>31;to.visible=Te<0||Qe.x<92&&(mt||Qe.y>4.52),C0.visible=le.position.y<15||j.front.value.y<-.54||!((Qn=(qn=t.body)==null?void 0:qn.bike)!=null&&Qn.sky);const Fn=Math.max(720,l.height/In)*.5*le.projectionMatrix.elements[5];for(const pt of $n){const zt=pt.geometry.boundingBox;if(pt.visible=!(me&&(pt.name==="glass"||pt.name==="detail"&&Te>=0))&&!(pt.name==="detail"&&zt&&le.position.y>16&&zt.max.y<5)&&(!ot.draws||!zt||(zt.max.x>-30||le.position.x<-17||zt.min.z<26||le.position.y>7)&&qe.intersectsBox(zt)),pt.visible&&zt&&(Ze!=null&&Ze.hides(zt))&&(pt.visible=!1),pt.visible&&pt.geometry.userData.ends){const Rn=ji(pt.geometry.userData.ends,zt.distanceToPoint(le.position),Fn);pt.geometry.setDrawRange(0,Rn),Rn||(pt.visible=!1)}}}const _e=$t(),kt=$t(),v0=new Ga,Mt=new sn,g0=new sn;function lt(le,me,xe){(me===c?j.bankEye:j.mirrorEye).value.copy(i.position),Pe.constant=-le,ve.copy(i),ve.position.y=-2*Pe.constant-i.position.y,i.getWorldDirection(_e),_e.y*=-1,ve.up.set(0,1,0).applyQuaternion(i.quaternion),ve.up.y*=-1,ve.lookAt(kt.copy(ve.position).add(_e)),ve.updateMatrixWorld();const Le=v0.copy(Pe).applyMatrix4(ve.matrixWorldInverse);Mt.set(Le.normal.x,Le.normal.y,Le.normal.z,Le.constant);const qe=ve.projectionMatrix.elements;g0.set((Math.sign(Mt.x)+qe[8])/qe[0],(Math.sign(Mt.y)+qe[9])/qe[5],-1,(1+qe[10])/qe[14]),Mt.multiplyScalar(2/Mt.dot(g0)),qe[2]=Mt.x,qe[6]=Mt.y,qe[10]=Mt.z+1,qe[14]=Mt.w,ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),xe.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),j.eye.value=ve.position,ve.getWorldDirection(j.front.value),Ue(ve,!0,xe,le,me.height),p.setRenderTarget(me),p.render(o,ve)}let Fe=0,ft=!1;ot.draws&&(e.addEventListener("webglcontextlost",le=>{le.preventDefault(),Fe++,ft=!0,tn++,Zn=!1,clearTimeout(d0)}),e.addEventListener("webglcontextrestored",async()=>{const le=Fe;try{const[me,xe,Te]=await Promise.all([Ai(x,203909,!0),hi(!1),sa()]);if(le!==Fe)return;me.draws.forEach(([,Le],qe)=>{B0(Le),$n[qe].geometry=Le});for(const Le of V0){const qe=Le.build();B0(qe),Le.mesh.geometry=qe}pe.restore(),X.release(),j.lightField.value=null,G=$=null,ot.draws=me.draws,Tn(xe,Te),Yn=tn=0,Ut.clear(),z=C=!0,ft=!1}catch(me){if(le!==Fe)return;console.error("Graphics recovery failed",me);const xe=document.getElementById("fail");xe&&(xe.hidden=!1,xe.textContent="Graphics unavailable. Reload to reconnect.")}}));function Eo(){if(!ft){hn=!0,tn++,Zn=!1,clearTimeout(d0),Yn>0&&(d0=setTimeout(()=>{hn&&!ft&&O0(0,!0).catch(le=>{le.name!=="AbortError"&&console.warn("Could not park materials.",le.message)})},3e3)),X.release(),r=0,j.bankMap.value=null,j.bankOn.value=0,j.mirror.value=null,j.reflectOn.value=0,ht==null||ht.trim(!0);for(const le of[l,h,c,w,k,M,P,L,H,ge])le.dispose();z=C=!0}}function He(le,me,xe){var ja,Ta,Ia,La,Fa,qa,Ra,Na,Da,Ba,Va,Ca,Ua,Ea;if(ft)return;hn&&(hn=!1,clearTimeout(d0),tn++,Zn=!1),q>=3&&E0();const Te=so.step(t.pacingDt??me,!t.capture&&!!t.adaptive);Te!==In&&(In=Te,Ln(!0));const Le=i.position.z>180&&!t.metro?Gs(i.position):null;Le!==m0&&(m0=Le,C=!0);const qe=i.position.x<(h0?-22:-24)&&i.position.z>23&&i.position.z<180;qe!==h0&&(h0=qe,C=!0);const Qe=j.feed.value,mt=z?1:1-Math.exp(-me*9);j.exportBus.value+=((((ja=xe.served)==null?void 0:ja.D)===!1?0:1)-j.exportBus.value)*mt,Qe.x+=((((Ta=xe.served)==null?void 0:Ta.B)===!1?.035:1)-Qe.x)*mt,Qe.y+=((((Ia=xe.served)==null?void 0:Ia.C)===!1?.025:1)-Qe.y)*mt,xt.update(i.position,xe,me,z,t.night??0),xt.revision!==f0&&(D0.needsUpdate=!0,f0=xt.revision);const Fn=t.rays!==!1&&t.tier>0;Fn?($||Z(),G&&X.update(p,R.update(xt,(La=t.body)==null?void 0:La.doors,G))):X.release();const qn=Fn&&G;j.pathWeight.value=qn?z||t.capture?1:Math.min(1,j.pathWeight.value+me*3.6):0,j.contactWeight.value=t.contact===!1?0:j.pathWeight.value,Xe.update((Fa=t.body)==null?void 0:Fa.bike),j.signCount.value=Xt?l0.update(i.position,t.tier):0,Uo(i.position),i.updateMatrixWorld(),i.getWorldDirection(j.front.value),B.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),z&&N.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),j.night.value=t.night??0,j.supply.value=t.supply??1,ht==null||ht.begin(q,le,{state:xe,copies:t.copies,licensed:t.licensed,posted:t.posted,bookings:t.bookings,cargo:t.cargo,lease:t.lease,exportMW:t.exportMW,arrayMW:t.arrayMW,punk:t.punk,net:t.net,rack:j.supply.value,night:j.night.value,fab:t.fab||{},supply:j.supply.value},p,i),j.cloud.value=t.cloud||0,j.rain.value=t.rain||0,j.shower.value=+!!t.shower,ao.update(),j.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-j.night.value)*(1-.83*(t.cloud||0))),j.rotor.value=Co.step(j.supply.value,me),j.shutterMix.value=z?0:Sr(me),j.time.value=j.t.value=le,j.heat.value=Math.max(0,(xe.temp-90)/60),j.shed.value+=((t.dark??xe.dark)-j.shed.value)*(z?1:1-Math.exp(-me*2.4)),j.flicker.value=.981+.017*Math.sin(47*le)-.25*Math.pow(.5+.5*Math.sin(16.32*le),23)*j.shed.value,j.lamp.value=t.lamp&&!i.userData.monitor?1:0,j.contacts.value=((Ra=(qa=t.body)==null?void 0:qa.ripples)==null?void 0:Ra.data)??_,j.wet.value=t.film??Math.min(1,t.wet*(1-.985*(t.summer||0))+j.rain.value),j.ev.value=t.ev+(i.userData.monitorEV||0)+.17*(t.summer||0),j.fog.value=t.fog+.71*j.rain.value,j.quality.value=t.tier,j.speed.value=t.motion??.5,j.focus.value=t.focus||6,j.edge.value=t.lens?1:0,j.splash.value=Math.max(0,1-Math.abs(le%23-8)*.5);const Qn=t.sunset||0;Math.abs(S.y-(.41-Qn*.115)/Math.hypot(.84,.41-Qn*.115,.32))>.0018&&(S.set(-.84,.41-Qn*.115,-.32).normalize(),C=!0),qo(le),no(le,t),oo(t.metro,i.position),dn((Na=t.body)==null?void 0:Na.doors)&&(C=!0),Ro(i),Et.visible=!1,C&&Bt(),we.visible=!0;const pt=i.position,Rn=pt.x>-18&&pt.x<19&&Math.abs(pt.z)<20&&pt.y<11&&t.friday;j.fair.value.set(Rn?1-.62*j.shed.value:0,t.fairBeat??le*128/60,t.reducedMotion?1:0),Et.refresh(Rn),x1(le,me,t,i.position),wt.setFromProjectionMatrix(Ot.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),Ge(t.body,le,i,wt.planes);const io=$2(i,wt),ro=io??.009;j.mirrorY.value!==ro&&(j.mirrorY.value=ro,j.bankMap.value=null,j.reflectOn.value=0);const za=Ar(i)&&j.wet.value>.015&&i.position.y>ro&&i.position.y<5.6&&!(i.position.z>15&&i.position.y>3.2),Pa=t.reflect&&(io!==null||za),bi=io===null?Ks(t.tier):t.tier===0&&!t.capture?2:1,y1=W&&t.reflect&&za&&i.position.y>.009&&j.wet.value>.12&&Q2(wt,io)&&!(t.capture&&t.bank===!1);y1||(j.bankMap.value=null,r>0&&(r=t.reflect?r-1:0,r||c.dispose()));const Oo=y1&&(z||!j.bankMap.value||q%[6,3,2][t.tier]===0),Sa=Pa&&(z||!j.reflectOn.value||Oo||q%bi===0);pe(t.body??null,!!t.third||!!i.userData.monitor,le,j.night.value,t.capture?null:wt.planes,Sa?ro:null),yt((Da=t.body)==null?void 0:Da.daily);const Aa=Kn.copy(i.position).addScaledVector(S,50).project(i);if(j.sunUV.value.set(.5+.5*Aa.x,.5+.5*Aa.y),j.flare.value=i.position.x<7.8&&j.front.value.dot(S)>.48?.087*j.sunlight.value.x/10.6:0,!t.reflect&&j.mirror.value&&(j.mirror.value=null,j.reflectOn.value=0,h.dispose()),Sa){pe.beforeMirror(i.position,((Ba=t.body)==null?void 0:Ba.talking)>0?t.body.talking:null,io===null);const Mi=j.bankMap.value;j.mirror.value=j.bankMap.value=null,j.reflectOn.value=0,te.visible=!1;try{lt(ro,h,O),Oo&&lt(.009,c,a)}finally{j.eye.value=i.position,i.getWorldDirection(j.front.value),te.visible=!0,pe.afterMirror()}j.mirror.value=h.texture,j.bankMap.value=Oo?c.texture:Mi,Oo&&(r=90),j.reflectOn.value=1}else Pa||(j.reflectOn.value=0);j.bankOn.value=+y1;const xi=t.portrait!==!1&&(!!t.body||!!t.portrait)&&!((Va=t.body)!=null&&Va.bike)&&!((Ca=t.body)!=null&&Ca.daily)&&!i.userData.monitor,yi=t.capture&&t.portraitActor&&!t.body?{talking:t.portraitActor}:t.body,wi=pe.eyeFocus(i,yi,me,z,xi),Ho=t.portrait!==!1&&!i.userData.monitor&&((Ea=(Ua=t.body)==null?void 0:Ua.daily)==null?void 0:Ea.lensInfo)||wi,ki=t.capture&&!t.body&&t.fStop?Math.max(1,t.fStop):1.45;j.lensEye.value.set(Ho.metres,Ho.halfSpan,oc(i.projectionMatrix.elements[5],Ho.metres,ki)*l.height*Ho.strength,Math.min(15,l.height*.018)),Ue(i,!1),p.setRenderTarget(l),p.render(o,i),re(K,k),re(ie,M),re(oe,P),he.uniforms.old.value=L.texture,he.uniforms.dt.value=z?12:me,re(he,H),j.meter.value=H.texture,[H,L]=[L,H],j.lensEye.value.z>.01?(ge.setSize(Math.ceil(l.width/2),Math.ceil(l.height/2)),j.softScene.value=null,re(ke,ge),j.softScene.value=ge.texture):j.softScene.value=null,re(Be,null),ht==null||ht.trim(),N.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),z=!1,q++}Ln(),p.setRenderTarget(l);const Ke=p.compileAsync(o,i);p.setRenderTarget(null);const vn=Promise.all([Ke,nt,Wt]);return t.capture&&await U0(),await x(),{cam:i,renderer:p,render:He,resize:Ln,quality:O0,park:Eo,get gi(){return Y.meta},addDecals:No,uniforms:j,resetMeter(){z=!0},triangles:$n.reduce((le,me)=>le+me.geometry.index.count/3,0)+V0.reduce((le,{mesh:me})=>le+me.geometry.attributes.position.count/3,0)}}export{P3 as engine,v3 as preload};
