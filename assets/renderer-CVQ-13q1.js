import{b as H0,m as bo,r as en,a as di,c as Ra,S as hi,w as mi,g as gi,p as vi}from"./build-DPFfY3aU.js";import{t as ws,i as Wo,q as Xo,a as bi,p as xi,b as yi,f as ks,s as Ms,c as wi,d as ki}from"./club-B3HgctF4.js";import{t as Ve,r as Bt,s as ht,cC as K1,g as Hn,bD as gt,d0 as on,V as pe,q as wt,cL as O0,d5 as S0,bK as R1,cy as Wn,cx as l0,cp as yt,n as Q1,as as Mi,af as zi,a7 as xo,b as $o,U as J1,aH as Pi,cX as so,bk as Si,bP as Sn,cm as yo,i as zs,aC as Ai,bx as Ps,aF as Ss,aa as ji,ca as an,d9 as Xn,d1 as Pt,cl as Ke,aw as nn,C as it,ce as E0,d7 as tn,cU as Zt,a as n0,D as P0,cA as Gn,cd as ea,S as ta,M as Ce,ak as Ii,ao as Vt,bt as uo,cH as na,ct as Rt,cP as As,cr as Ti,cZ as Li,cY as f1,cO as Fi,cz as t1,bF as Yt,cf as qi,bL as Ri,cs as js,cu as Ni,a5 as oa,cM as Is,L as aa,d4 as Ts,cn as Di,b$ as Vi,P as Na,m as N1,aj as Da,aJ as Bi,F as Va,ay as Ci,aE as Ui,H as Ei,B as Oi}from"./geometry-BZTEUwC5.js";import{W as Hi,T as _i}from"./webgl-D_avGAQ3.js";import{p as vn,t as D1,c as p1,a as Gi,g as Yo,l as Wi,b as Xi,i as Ba,f as $i,d as sa,e as Mn,r as Ls,m as Fs,s as qs,h as Do,j as Yi,k as Zi,n as Zo,o as Ki,q as Qi,u as fo,v as Ji,w as Ca,x as er,y as tr,z as nr,A as qt,B as St,C as or,D as ar,E as Pn,F as Ua,G as Rs,H as sr,I as ir,J as rr,K as Ze,L as cr,M as lr,N as fr,O as pr,P as ur,Q as dr,R as hr,S as mr}from"./index-DbhKorOT.js";import{b as Vo,d as gr,l as Ea,o as vr,g as Oa,r as Ha,a as br,s as un}from"./runoff-CBYmWPCU.js";import{s as An,p as xr,m as yr,d as wr,a as kr,t as Mr,b as zr}from"./supper-BrtHe5FC.js";function Pr(){const e=[],t=(f,i)=>e.push({g:f,mat:i,o:{},gain:1}),o=[],u=[];for(let f=0;f<19;f++){const i=o.length/3;for(let y=0;y<=7;y++)for(let x=0;x<=4;x++){const c=y/7,a=x/4,r=.185+c*(Wo.r-.185),h=2*Math.PI*f/19+.45*c-.19*c*c+(.279-.062*c)*a,d=(a-.5)*(.123+.024*c)-.036*Math.sin(a*Math.PI)+.036*c*c;if(o.push(d,r*Math.cos(h),r*Math.sin(h)),x===4||y===7)continue;const w=i+y*5+x,k=w+4+1;u.push(w,w+1,k,k,w+1,k+1)}}const s=new Bt;s.setAttribute("position",new ht(o,3)),s.setIndex(u),s.computeVertexNormals(),t(s,[11,"a0b8ba",.56]);const n=(f,i,y,x)=>t(new S0(i,y,5,36).rotateY(Math.PI/2).translate(f,0,0),x),g=new K1([[.001,-.262],[.049,-.257],[.119,-.221],[.185,-.132],[.219,-.034],[.22,.101]].map(([f,i])=>new Hn(f,i)),30);t(g.rotateZ(-Math.PI/2),[12,"274859",.34]),n(-.145,.181,.01,[12,"e6b645",.31]),n(.077,Wo.r,.022,[11,"aeb0a9",.72]);for(const f of[0,.42,.84])t(new gt(.061,.012,.026).rotateZ(.46).translate(-.091,.199,0).rotateX(f),[12,"f7e2b1",.23]);const p=H0({parts:e})[0][1],b=p.attributes.params;for(let f=0;f<b.count;f++)b.setXY(f,-3,-2.364);return p.computeBoundingSphere(),p}function Sr(){const e=[],t=[],o=[];for(const[l,s]of ws.entries())for(let n=0;n<22;n++){const g=e.length/3;for(let p=0;p<4;p++)e.push(26.455,12.045,s),t.push(p%2*2-1,(p>>1)*2-1,(n+.67*l)/22,Math.cos(n*5.13+l));o.push(g,g+1,g+2,g+1,g+3,g+2)}const u=new Bt;u.setAttribute("position",new ht(e,3)),u.setAttribute("seed",new ht(t,4)),u.setIndex(o),u.boundingSphere=new on(new pe(27,15,-29),7);const m=new wt({uniforms:{clock:{value:0},density:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),v=new Ve(u,m);return v.name="Mưa Nắng · vapour",v.visible=!1,v}function Ar(e,t){const o=Pr(),u=ws.map((g,p)=>{const b=new Ve(o,t);return b.name="GT 0"+(p+1)+" · Mưa Nắng",b.position.set(Wo.x,Wo.y,g),e.add(b),b}),m=Sr();e.add(m);const v=()=>{m.visible=!1};let l=0,s=0;function n(g,p,b,f){const i=O0.clamp((b.exportMW||0)/6,0,1),y=i>l?.86:2.2,x=Math.max(0,p),c=-Math.expm1(-x/y);s=(s+12.43*(i*x+(l-i)*c*y))%(2*Math.PI),l+=(i-l)*c;for(let a=0;a<u.length;a++){const r=u[a];r.visible=r.position.distanceToSquared(f)<36**2,r.rotation.x=s+a*1.17}return m.visible=l>.015&&m.geometry.boundingSphere.center.distanceToSquared(f)<65**2,m.material.uniforms.clock.value=g,m.material.uniforms.density.value=l*(.062-.042*(b.night||0)),l}return n.beforeDepth=v,n}const jr=`// Updated only on a fixture hand-off or a moving leaf. Each pixel is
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
`;function Ir(e){const t=new R1(-1,1,1,-1,0,1),o=new Wn;o.setAttribute("position",new ht([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),o.setIndex([0,1,2,2,1,3]);const u=new l0(new Float32Array(96),1).setUsage(yt);o.setAttribute("fixture",u);const m=new Q1(1,1,Mi);m.compareFunction=zi,m.minFilter=m.magFilter=xo;const v=new $o(1,1,{depthTexture:m,format:Pi,type:J1}),l=m.clone();l.needsUpdate=!0,Object.assign(e,{byLamp:{value:l},tintedLeaf:{value:null},raySize:{value:160}});const s=new so,n=new wt({glslVersion:Sn,uniforms:e,fragmentShader:jr,depthFunc:Si,depthWrite:!0,depthTest:!0,vertexShader:`in float fixture;
  uniform highp sampler2D rayRows;
  uniform vec4 practical[96];
  flat out int slot;flat out vec2 meta;flat out vec3 origin;
  void main(){
   slot=int(fixture);
   origin=practical[slot].xyz;
   meta=texelFetch(rayRows,ivec2(slot,0),0).xy;
   vec2 xy=vec2(slot%12,slot/12)+(position.xy*.5+.5);
   gl_Position=vec4(xy/vec2(6.,4.)-1.,0.,1.);
  }`}),g=new Ve(o,n);g.frustumCulled=!1,s.add(g);const p=new Float32Array(e.rayRows.value.image.data.length);function b(i,y){const x=e.byLamp.value===l;if(!y&&!x)return;const c=e.rayRows.value.image.data;let a=0;for(let w=0;w<96;w++){let k=x;for(let M=4*w;M<c.length;M+=384)for(let A=M;A<M+4;A++)c[A]!==p[A]&&(k=!0,p[A]=c[A]);k&&(u.array[a++]=w)}if(!a)return;const r=e.lightField.value.image.width;e.raySize.value=r,v.setSize(12*(r+4),8*(r+4)),o.instanceCount=a,u.needsUpdate=!0;const h=i.autoClear,d=i.getRenderTarget();try{i.autoClear=!1,i.setRenderTarget(v),i.render(s,t),e.byLamp.value=v.depthTexture,e.tintedLeaf.value=v.texture}finally{i.autoClear=h,i.setRenderTarget(d)}}function f(){e.byLamp.value!==l&&(v.dispose(),e.byLamp.value=l,e.tintedLeaf.value=null)}return{update:b,release:f}}const Tr="./",Lr="?b=d72fab12b8ae",dn=96,u1=8,Ns=(e,t,o)=>Math.fround(e)+","+Math.fround(t)+","+Math.fround(o);function Fr(e){const t=e.indexOf(10);if(t<1||t>32768)throw Error("Bad light field header");const{version:o,side:u,lamps:m}=JSON.parse(new TextDecoder().decode(e.subarray(0,t)));if(o!==1||!Number.isInteger(u)||u<16||u>512||!Array.isArray(m)||m.length>256||!m.length||e.length!==t+1+u*u*m.length)throw Error("Invalid light field");const v=new Map;for(const s of m){if(!Array.isArray(s)||s.length!==3||!s.every(n=>Number.isFinite(n)&&Number.isFinite(Math.fround(n))))throw Error("Invalid light origin");v.set(Ns(...s),v.size)}if(v.size!==m.length)throw Error("Repeated light origin");const l=new Ps(e.subarray(t+1),u,u,m.length);return l.format=Ss,l.minFilter=l.magFilter=ji,l.needsUpdate=!0,{texture:l,keys:v}}async function qr(){if(!globalThis.DecompressionStream)return null;try{const e=await fetch(Tr+"fast/traced.pack"+Lr,{priority:"low"});if(!e.ok)throw Error("Light field HTTP "+e.status);const t=e.body.pipeThrough(new DecompressionStream("gzip"));return Fr(new Uint8Array(await new Response(t).arrayBuffer()))}catch(e){return console.warn("Using direct lighting without the static shadow field.",e.message),null}}function Rr(e,t,o,u){const m=e.kind==="roller",v=e.kind==="bamboo",l=e.kind==="frosted",s=e.w*.5,n=m?D1(e,0,t):0,g=v?D1(e,1,t):l?s*t:0;o[u]=e.x+(e.axis==="z"?g:0),o[u+1]=e.y+(n+e.h)*.5,o[u+2]=e.z+(e.axis==="x"?g:0),o[u+3]=(e.axis==="x"?1:-1)*(e.kind==="gate"?.31:e.kind==="frosted"?.48:v?.93:1),o[u+4]=l?s*(1-t):s,o[u+5]=(e.h-n)*.5,o[u+6]=v||m||l?0:s*t,o[u+7]=0}function Nr(){const e=new Float32Array(dn*4*(1+u1*2)),t=new yo(e,dn,1+u1*2,zs,Ai),o=new Float64Array(vn.length).fill(-1),u=new Float32Array(8),m=Array.from({length:dn},()=>[]);let v=-1,l=null;function s(n,g,p){let b=v!==n.revision||l!==p;const f=g==null?void 0:g.list;for(let i=0;i<vn.length;i++){const y=f?f[i].f:vn[i].court?0:1;o[i]!==y&&(o[i]=y,b=!0)}if(!b)return!1;if(v!==n.revision||l!==p){l=p,v=n.revision;const i=n.positions;for(let y=0;y<dn;y++){const x=y*4,c=i[x],a=i[x+1],r=i[x+2],h=m[y];e[x]=(p==null?void 0:p.get(Ns(c,a,r)))??-1,h.length=0;for(let d=0;d<vn.length;d++){const w=vn[d],k=w.axis==="x",M=k?c-w.x:r-w.z,A=Math.max(0,Math.abs(k?r-w.z:c-w.x)-w.w*(w.kind==="bamboo"?1.5:.5)),T=Math.max(0,w.y-a,a-w.y-w.h);M*M+T*T+A*A<54.5&&h.push(d)}}}for(let i=0;i<dn;i++){let y=0;for(const x of m[i]){const c=vn[x],a=o[x];if(a>=.999&&c.kind!=="roller"&&c.kind!=="bamboo")continue;if(y===u1)break;Rr(c,a,u,0);const r=4*(i+dn*(1+2*y));for(let h=0;h<4;h++)e[r+h]=u[h],e[r+dn*4+h]=u[4+h];y++}e[4*i+1]=y}return t.needsUpdate=!0,!0}return{data:t,update:s,candidates:m}}const Dr=`// The direct renderer shares one radial depth cache across still scenery,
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
`;function Vr(){const e=[];function t(l,s,n,g,p,b,f){const i=new gt(g,p,b).translate(l,s,n);i.setAttribute("part",new Xn(new Uint8Array(24).fill(f),1)),e.push(i)}t(0,0,.002,.071,.107,.005,0),t(0,.009,.009,.056,.061,.011,1),t(0,.009,.016,.049,.052,.004,2),t(0,-.035,.009,.054,.014,.009,3);for(const l of[-1,1])t(l*.029,.009,.012,.005,.018,.017,4);const o=new Wn().copy(bo(e)),u=new Float32Array(4*p1),m=new an,v=new pe;for(let l=0;l<p1;l++)u.set(Gi(l),4*l),m.expandByPoint(v.fromArray(u,4*l));return o.boundingBox=m.expandByVector(new pe(.036,.054,.021)),o.boundingSphere=o.boundingBox.getBoundingSphere(new on),o.setAttribute("socket",new l0(u,4)),o.instanceCount=p1,o}function Br(e,t){const o=Vr(),u=new wt({glslVersion:Sn,uniforms:t,vertexShader:`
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
   }`}),m=new Ve(o,u);return m.name="Hall 4 · DANCO export array",m.matrixAutoUpdate=!1,m.visible=!1,e.add(m),m}const{sin:De,cos:_e,PI:bn}=Math,po=bn*2,y0=(...e)=>new pe(...e),_a={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],silk:[10,"ebcf99"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},Cr=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function Ga(e,t,o=0){const u=e?.244*t:.042+.159*t;if(!e)return[u,.0028+.08*u,0];if(e<0)return[u,-.0028,0];const m=-.119*o,v=Yo.pivot[0]*.001,l=Yo.pivot[1]*.001,s=u-v,n=.0028+.08*u-l;return[v+_e(m)*s-De(m)*n,l+De(m)*s+_e(m)*n,0]}function Ur(e,t){const o=[];let u=0;function m(a,r,h=1){o.push({name:a,mat:_a[a]||en[a],gain:h,g:r,o:{}})}function v(a,r,h,d,w,k,M,A=0,T=1){m(a,new Pt(1,14,9).scale(w,k,M).rotateZ(A).translate(r,h,d),T)}function l(a,r,h,d,w){m(a,new Ke(h,d,w,32).translate(0,r,0))}function s(a,r,h,d,w=d){const k=y0(...r),M=y0(...h),A=M.clone().sub(k),T=k.add(M).multiplyScalar(.5),E=new Ke(w,d,A.length(),8);E.applyQuaternion(new Zt().setFromUnitVectors(y0(0,1,0),A.normalize())),m(a,E.translate(T.x,T.y,T.z))}function n(a,r,h,d=11){const w=new E0(r.map(k=>y0(...k)));m(a,new tn(w,d,h,5))}function g(a,r,h,d){m(a,new S0(h,d,6,36).rotateX(bn/2).translate(0,r,0))}const{form:p,id:b}=t,f=p==="broth",i=p==="bread",y=b==="bun"||b==="rieu";if(e==="bowl"){m("porcelain",new K1(Cr.map(a=>new Hn(...a)),40),1.32),g("jade",.039,.109,.0032),g("rim",.05,.112,.0021),g("jade",-.045,.052,.0035);for(let a=0;a<22;a++){const r=a*po/22;for(const h of[-1,1]){const d=new Pt(1,6,4).scale(.004,.014,.0015);d.rotateZ(.5*h).rotateX(.31).translate(.0055*h,.016,.104).rotateY(r),m(a%3?"jade":"rim",d)}}if(l(f?y?"chilli":"soup":"milk",.024,.101,.096,.014),f)for(let a=0;a<19;a++){const r=[];for(let h=0;h<=10;h++){const d=.04+.017*De(h*.85+a*.49),w=h*.57+a*.78;r.push([_e(w)*d+.011*_e(a),.032+.005*De(h+a),De(w)*d+.019*De(a)])}n("milk",r,.002,24)}else{for(let a=0;a<80;a++){const r=a*2.399,h=.081*Math.sqrt(a/80);v(b==="xoi"&&a%3?"yellow":"milk",De(r)*h,.034+.009*_e(h*14),h*_e(r),.009,.004,.005,De(a))}b!=="xoi"&&(v("porcelain",.038,.046,-.014,.047,.009,.049),v("yellow",.04,.053,-.017,.02,.013,.019))}if(b==="pho"||b==="bun"){for(let a=0;a<5;a++){const r=a*.453-.36,h=a*2.71,d=(A,T,E)=>{const U=.0045*De(A*190+h)+.0019*_e(E*307+h);return y0(A,.038+.0015*a+T+U+E*.32,.064+E).applyAxisAngle(y0(0,1,0),r-1.38)},w=new Pt(1,16,8).scale(.026,.0035,.013),k=w.attributes.position;for(let A=0;A<k.count;A++){const T=d(k.getX(A),k.getY(A),k.getZ(A));k.setXYZ(A,T.x,T.y,T.z)}w.computeVertexNormals(),m("brisket",w,.94+.09*(a%3));const M=[];for(let A=-6;A<=6;A++){const T=A/7;M.push(d(.026*T,.0013,.012*Math.sqrt(1-T*T)).toArray())}n("marrow",M,.00128,12)}for(let a=0;a<5;a++){const r=a*2.39;m("onion",new S0(.0055,.00115,5,14).rotateX(1.31+.39*_e(r)).rotateZ(.19*De(r)).translate(.04*_e(r),.041+.002*De(r),.04*De(r)))}for(let a=0;a<3;a++)m(a===1?"herb":"basil",new Pt(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(a*.84-.78).translate(.04,.04,-.029))}else for(let a=0;a<6;a++){const r=a*.43-.28;v(b==="ca"?"cut":b==="rieu"?"shrimp":b==="meal"||b==="xoi"?"mustard":"pork",-.049*_e(r),.046,.06*De(r),.02,.007,.015,a*.52,1.23)}for(let a=0;a<26;a++){const r=a*13.21,h=.053+.03*De(a*4.33);v(a%7===0?"red":a%2?"cuke":"herb",h*_e(r),(f?.038:.054)+.004*De(a*3.7),h*De(r),.003,.002,a%3?.005:.011,a*1.76)}if(f)for(let a=0;a<9;a++){const r=a*.31;v("chilli",_e(r)*.082,.032,De(r)*.082,.005,.001,.005)}}else if(e==="sticks"){const a=f?2:1;for(let r=0;r<a;r++){const h=f?2*r-1:0;h>0&&(u=o.reduce((A,T)=>A+T.g.attributes.position.count,0));const d=A=>Ga(h,A),w=d(0),k=d(.831),M=d(1);s(f?"cardboard":"metal",w,k,.0022,.0042),s(f?"maroon":"brass",k,M,.0042,.0047),f&&s("rim",k,d(.867),.0046)}if(!f){s("metal",[.03,4e-4,0],Ga(0,0),.0033,.0022);const r=new Pt(1,24,12).scale(.024,.0012,.016),h=r.attributes.position;for(let d=0;d<h.count;d++){const w=h.getX(d),k=h.getZ(d);h.setY(d,h.getY(d)+.006*((w/.024)**2+(k/.016)**2))}r.rotateZ(-.147).translate(.009,-.001,0).computeVertexNormals(),m("metal",r)}}else if(e==="mouthful"){if(f)for(let a=0;a<6;a++)n(a%2?"milk":"silk",[[0,0,0],[0,-.08,0]],.0017,24);else v("milk",.006,.006,0,.017,.007,.013,-.147),v(b==="tam"?"pork":"yellow",.006,.013,0,.009,.005,.007,-.147);f||v("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(e==="cup"){l("mug",-.033,.044,.033,.087),g("rim",-.074,.032,.002),g("ivory",.009,.044,.0024);for(let a=0;a<26;a++){const r=a*po/26;s("jade",[.033*De(r),-.066,.033*_e(r)],[.044*De(r),.009,.044*_e(r)],.0012)}g("metal",.075,.047,.002),m("jade",new Ke(.047,.044,.065,36,1,!0).translate(0,.042,0)),g("ivory",.02,.045,.0015);for(let a=0;a<4;a++){const r=a*bn/2;s("metal",[.043*De(r),.01,.043*_e(r)],[.047*De(r),.075,.047*_e(r)],.001)}n("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(e==="liquid"){l(b==="lime"?"cuke":b,.035,.046,.043,.066),b==="coffee"&&g("cut",.063,.044,.002);for(let a=0;a<6;a++){const r=a*po/6;m("ice",new gt(.018,.017,.019).rotateZ(.51*a).rotateX(r).translate(.026*_e(r),.069,.026*De(r)))}b==="lime"&&v("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(e==="wrap"){if(i){v("crust",0,.014,-.109,.042,.027,.116,0,1.48),v("crust",0,-.023,-.107,.041,.018,.112,0,1.18),v("cut",0,-.011,-.108,.044,.007,.11);for(let h=0;h<5;h++){const d=-.021-.036*h;v("pork",.002,-.006,d,.044,.008,.021,.06*h),v("cuke",.017,.003,d,.028,.004,.024,-.18),v("shrimp",-.02,0,d,.023,.005,.019,.2),v("cut",.002,.037-.017*((h-2)/2)**2,d-.016,.029,.003,.006);for(const w of[-1,1])v("herb",w*.041,.004,d,.014,.004,.012,w*.53)}}else{v("milk",0,0,-.069,.027,.024,.075);for(let h=0;h<4;h++){const d=-.018-h*.029;v("shrimp",-.006,.012,d,.02,.013,.012),v("cuke",.016,-.006,d,.012,.015,.016),v("herb",.001,.001,d,.012,.023,.016)}}const a=i?.045:.029,r=i?.175:.116;m("paper",new Ke(a+.002,a-.002,i?.112:.072,22,1,!0).rotateX(bn/2).translate(0,0,-r),.79),v("chalk",0,0,i?-.231:-.152,a*.96,a*.95,.007,0,.83);for(const[h,d,w]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])m(w,new Ke(a+.0029,a+.0025,d,23,1,!0).rotateX(bn/2).translate(0,0,-r*h));for(let h=0;h<4;h++)for(const d of[-1,1]){const w=d*.54+h*.098;v("maroon",a*De(w),a*_e(w),-r,.003,.002,.012,-w)}}else if(e==="quilt"){const a=new nn(1,1,48,44);m("maroon",a,1.52)}const x=H0({parts:o})[0][1];if(e==="mouthful"&&f&&(x.attributes.position.setUsage(yt),x.attributes.normal.setUsage(yt)),u){const{position:a,normal:r}=x.attributes;x.userData.pick={upper:u,xyz:a.array.slice(u*3),normals:r.array.slice(u*3)},a.setUsage(yt),r.setUsage(yt)}const c=x.attributes.params;for(let a=0;a<c.count;a++)c.setX(a,-3);if(e==="quilt"){const a=x.attributes.tint;for(let r=0;r<c.count;r++){const h=r%49,d=Math.floor(r/49),w=d===0||d===3||h===2||h===46,M=d===2&&h%3===1?[7,"b2754b"]:w?_a.vermilion:en.maroon,A=1.48+.11*_e(h*bn/3)*_e(d*bn/3)+.09*De(h*3.3+d*4.87),T=new it("#"+M[1]).multiplyScalar(A);a.setXYZ(r,T.r,T.g,T.b)}}for(const a of o)a.g.dispose();return x}function Er(e,t){if(e.userData.taken===t.taken)return;const{position:o}=e.attributes;if(!e.userData.tip){const m=e.userData.tip=[],v=t.form==="bread",l=v?.044:.028;for(let s=0;s<o.count;s++){const n=o.getZ(s),g=o.getX(s)/l,p=o.getY(s)/l,b=C0((n+(v?.108:.077))/(v?.101:.071));if(b<=0)continue;const f=1-.23*Math.min(1,g*g+.43*p*p);m.push(s,n,b*f)}}const u=e.userData.tip;for(let m=0;m<u.length;m+=3)o.setZ(u[m],u[m+1]-u[m+2]*t.taken);o.needsUpdate=!0,e.computeVertexNormals(),e.userData.taken=t.taken}function Or(e,t){const{position:o,normal:u}=e.attributes,{upper:m,xyz:v,normals:l}=e.userData.pick;if(e.userData.opening===t)return;e.userData.opening=t;const s=-.119*t,n=_e(s),g=De(s),p=Yo.pivot[0]*.001,b=Yo.pivot[1]*.001;for(let f=0;f<v.length;f+=3){const i=m+f/3,y=v[f]-p,x=v[f+1]-b;o.setXY(i,p+n*y-g*x,b+g*y+n*x),u.setXY(i,n*l[f]-g*l[f+1],g*l[f]+n*l[f+1])}o.needsUpdate=u.needsUpdate=!0}function Hr(e,t){var y;const{position:o}=e.attributes,{t:u,fall:m,swallow:v,lipDelta:l}=t,s=Math.max(0,m.y-.028),n=(y=e.userData).pts??(y.pts=Array.from({length:25},()=>y0())),g=y0(),p=y0(),b=y0(),f=v>0,i=f?l.length():0;for(let x=0;x<6;x++){const c=x*2.373+(u>2.1?.86:0),a=(.078+.029*x)*(1-v),r=Math.min(a,s+.012),h=C0((s-a+.01)*23),d=(x-2.5)*.0022,w=C0(s*11),k=t.pickup;for(let M=0;M<=24;M++){const A=(M-3)/21,T=Math.abs(A)*(A<0?.1*(1-v):r),E=i>1e-7?Math.max(0,1-T/i):0,U=Math.max(0,T-i),z=r>.001?U/r:0,j=(1-h)*z*z,L=C0(z*4)*(.003+.006*h)*w,B=-m.x*j*.46+.018*z*h*De(8*u+c*.24),D=-m.z*j-.02*z*h*De(u*11+c*.165),I=l.x*E+d+B+L*De(12*z+c+3*u),F=l.y*E+.002-U,C=l.z*E+D+.0038*Math.tanh(21*A)+L*_e(9*z-c+3*u),G=n[M].set(I,F,C);if(G.y+m.y<.073){const Z=Math.hypot(I+m.x,C+m.z),P=.074+.033*C0((G.y+m.y-.024)*20);Z>P&&(G.x=P*(I+m.x)/Z-m.x,G.z=P*(C+m.z)/Z-m.z)}}for(let M=0;M<=24;M++){g.copy(n[Math.min(M+1,24)]).sub(n[Math.max(0,M-1)]).normalize(),p.set(0,g.z,-g.y).normalize(),b.crossVectors(g,p);const A=.00152*k*(M===0||M===24?.42:1);for(let T=0;T<6;T++){const E=A*_e(T*po/5),U=A*De(T*po/5),z=n[M];o.setXYZ(x*150+M*6+T,z.x+E*p.x+U*b.x,z.y+E*p.y+U*b.y,z.z+E*p.z+U*b.z)}}}o.needsUpdate=!0,e.computeVertexNormals()}function _r(e,t,o){const{position:u}=e.attributes;for(let m=0;m<u.count;m++){const v=m%49/48,l=1-Math.floor(m/49)/44,s=-.51+v*1.17,n=-.983+l*(1.067+t)+.01*_e(22*v)-l*l*.093*C0((-s-.1)*5),g=.017*De(35*v-2*l)+.009*_e(21*v+11*l)+.007*De(45*v+14*l),p=1-C0((Math.abs(s-.015)-.124)*3.78),b=.077*Math.exp(-((n+.817)**2)*112),f=.121*Math.exp(-((n+.406+.16*s)**2)*36),i=.034*C0((l-.89)*14),y=.034*Math.sin(2.75*o)*Math.max(0,n),c=-.071-.055*C0((-n-.35)*2.2)+p*(.289+f+b+y)+g+i-1.62*Math.max(0,-n-.934,-s-.416);u.setXYZ(m,s,c,n)}u.needsUpdate=!0,e.computeVertexNormals()}const C0=e=>Math.max(0,Math.min(1,e))**2*(3-2*Math.max(0,Math.min(1,e)));function Gr(e,t){const o=new Map;let u;return function(v){if(u!==v){for(const l of o.values())e.remove(l),l.geometry.dispose();o.clear(),u=v}if(v)for(const[l,s]of Object.entries(v.tools)){let n=o.get(l);n||(n=new Ve(Ur(l,v),t),n.name="Lan · "+l,n.matrixAutoUpdate=!1,n.frustumCulled=!1,e.add(n),o.set(l,n)),l==="quilt"&&_r(n.geometry,v.pull,v.t),l==="wrap"&&Er(n.geometry,v),l==="sticks"&&v.form==="broth"&&Or(n.geometry,v.open),n.visible=l!=="mouthful"||v.swallow<.999,l==="mouthful"&&v.form==="broth"&&(n.visible=v.pickup>.001,n.visible&&Hr(n.geometry,v)),n.matrix.copy(s),n.matrixWorldNeedsUpdate=!0}}}function Wr(e){const t=e.filter(n=>n[0]==="skyLamp").map(([,n,g,p,b])=>new n0(n,g,p,b)),o=Array.from({length:10},()=>new n0),u=new Float32Array(o.length),{sin:m,cos:v}=Math;function l(n,g,p,b,f,i,y){if(y>=u[g-1])return;let x=g-1;for(;x>n&&y<u[x-1];)o[x].copy(o[x-1]),u[x]=u[x-1],x--;u[x]=y,o[x].set(p,b,f,i)}function s(n){if(!(n!=null&&n.sky)||n.y<10){if(o[0].w!==0)for(const f of o)f.set(0,0,0,0);return}u.fill(1/0);const g=-m(n.yaw),p=-v(n.yaw);for(const f of t){const i=f.x-n.x-4*g,y=f.z-n.z-4*p;l(0,4,f.x,f.y,f.z,f.w,i*i+y*y)}const b=n.pedal?.86:.59;o[4].set(n.x+g*b,n.y+(n.pedal?.765:.986),n.z+p*b,10+n.yaw+n.bar),u[4]=0;for(const f of n.traffic){if(!f.visible)continue;const i=f.x-n.x,y=f.z-n.z,x=i*g+y*p;if(x<-6)continue;const c=f.yaw+f.bar;l(5,10,f.x-.645*m(c),f.y+.94,f.z-.645*v(c),(f.electric?10:-10)+c,i*i+y*y+Math.max(0,-x)*16)}for(let f=0;f<o.length;f++)u[f]===1/0&&o[f].set(0,0,0,0)}return{data:o,update:s}}const Xr={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},$r=e=>e>=288?4:0,Ds=e=>e==="nine-court"?"maze":e.startsWith("ident-")?e.slice(6):null;function Yr(e,t=4){const o=[],u=new Float32Array(t*4),m=new Float32Array(t*4),v=new Float32Array(t*4);for(const[g,p,b,f,i=0]of e){const y=g.startsWith("skyway-")&&g.endsWith("-bay"),x=y?[.51,.84,1]:Xr[Ds(g)];if(!x||!(b>0&&f>0))continue;const[c,a,r]=p,h=Math.sin(i),d=Math.cos(i),w=o.find(A=>!A.both&&A.rgb===x&&A.w===b&&A.h===f&&A.nx*h+A.nz*d<-.999&&Math.hypot(A.x-c,A.y-a,A.z-r)<.24);if(w){w.both=!0,w.x=.5*(c+w.x),w.y=.5*(a+w.y),w.z=.5*(r+w.z);continue}const k=Math.min(8.5,(y?9.8:3.05)*b*f),M=Math.min(6.4,2.05+1.6*Math.sqrt(b*f));o.push({x:c,y:a,z:r,w:b,h:f,nx:h,nz:d,rgb:x,power:k,invReach:1/(M*M),both:!1})}const l=new Int32Array(t+1),s=new Float64Array(t+1);function n(g,p){if(!t)return 0;const b=p===0?Math.min(3,t):t;s.fill(196);for(let y=0;y<o.length;y++){const x=o[y],c=(x.x-g.x)**2+(x.y-g.y)**2+(x.z-g.z)**2;if(c>=s[b])continue;let a=b;for(;a&&s[a-1]>c;)s[a]=s[a-1],l[a]=l[a-1],a--;s[a]=c,l[a]=y}let f=0;const i=Math.sqrt(s[b]);for(;f<b&&s[f]<s[b];f++){const y=o[l[f]],x=f*4,c=Math.min(1,(i-Math.sqrt(s[f]))/1.9),a=y.power*c*c*(3-2*c);u[x]=y.x,u[x+1]=y.y,u[x+2]=y.z,u[x+3]=y.invReach,m[x]=y.nx,m[x+1]=y.nz,m[x+2]=(y.both?-.5:.5)*y.w,m[x+3]=.5*y.h,v[x]=y.rgb[0]*a,v[x+1]=y.rgb[1]*a,v[x+2]=y.rgb[2]*a,v[x+3]=.13+.305*y.w*y.h}return f}return{centers:u,panels:m,watts:v,update:n}}const Nn=2*Math.PI,D0=(e,t,o)=>new pe(e,t,o),V1=(e,t,o,u)=>D0(e.x+t,e.y+o,e.z+u),Lt=(e,t,o,u)=>V1(e,o*Math.cos(t),u,o*Math.sin(t)),Zr=[["Hẻm 12",.402,[[18.971,7.781,.87],[19.442,2.518,3.16],[15.034,7.331,2.28],[14.809,-3.758,3.21],[14.749,-12.09,2.97],[19.017,-13.68,2.81],[15.543,-10.91,2.31]]],...bi.map(([e,t,o,u],m)=>[o>0?"Cát Lái · bờ sông":"Biên Hòa",u,xi[m].map(([v,l])=>[e+o*yi,t+v,l-ks.ground-Ms])])];function Kr(e,t){const[,o,u]=e,m=[],v=[],l=[],s=[],n=a=>Math.round(127*Math.min(1,Math.max(-1,a)));function g(a,r,h,d,w,k){m.push(a.x,a.y,a.z),v.push(n(r.x),n(r.y),n(r.z)),l.push(n(h),n(d),n(w),n(k))}const p=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,b=()=>p()-.5;let f=0;function i(a,r,h){let d=D0(1,0,0);for(let w=0;w<a.length;w++){const k=a[Math.min(w+1,a.length-1)].clone().sub(a[Math.max(0,w-1)]).normalize();Math.abs(k.dot(d))>.99&&(d=D0(0,0,1));const M=k.clone().cross(d).normalize();d=M.clone().cross(k).normalize();for(let A=0;A<h;A++){const T=Nn*A/h,E=d.clone().multiplyScalar(Math.cos(T)).addScaledVector(M,Math.sin(T)),U=r[w]*(1+.054*Math.cos(5*T+w*.31)+.066*f*Math.sin(3*T+w*.65)),z=a[w].clone().addScaledVector(E,U),j=m.length/3;if(g(z,E,Math.sin(T),Math.cos(T),-.68-.32*f,Math.min(.87,.26+(z.y-o)*.61)),w){const L=A+1===h?j+1-h:j+1;s.push(j-h,L-h,j,L-h,L,j)}}}}function y(a,r){const h=D0(0,1,0),d=12,w=Math.min(.37+.093*f,Math.abs(a.x+13.59)-.058);for(let k=0;k<d;k++){const M=r+k*Nn/d,A=M+Nn/d,T=Lt(D0(0,0,0),(M+A)*.5,1,0),E=m.length/3;g(V1(a,0,.035,0),h,0,0,-.21,.24),g(Lt(a,M,w-.036,.014),h,0,0,-.21,.82),g(Lt(a,A,w-.036,.014),h,0,0,-.21,.82),s.push(E,E+1,E+2);const U=.78+.19*Math.cos(k*7.79+f),z=.041+.013*Math.sin(M*7+.7);for(const j of[M+.009,A-.009]){const L=m.length/3;if(g(Lt(a,j,w-.061,.006),T.clone().negate(),0,0,-.45,.31),g(Lt(a,j,w-.054,z),h,0,0,-.45,U),g(Lt(a,j,w-.007,z+.007),h,0,0,-.45,U),g(Lt(a,j,w,.002),T,0,0,-.45,.32),j>M+.02)for(let B=L;B<L+3;B++)s.push(B-4,B,B+1,B+1,B-3,B-4)}}}function x(a,r,h,d,w,k){const M=Math.cos(r),A=Math.sin(r),T=m.length/3,E=h*(.17+.12*p()),U=b()*.86,z=D0(-d*M,1,-d*A).normalize(),j=D0(-A,0,M);g(a,z,0,0,w,k*.61);for(let L=-1;L<=1;L++){const B=Lt(a,r,h*(.47+.11*b()),h*(.49*d+.16)+E*(L*U+.21*Math.abs(L))),D=z.clone().addScaledVector(j,-U-.51*L).normalize();g(B.addScaledVector(j,E*L),D,L,.48,w,k)}g(Lt(a,r,h,h*d),z.addScaledVector(D0(M,0,A),.53).normalize(),0,1,w,k),s.push(T,T+1,T+2,T+1,T+4,T+2,T,T+2,T+3,T+2,T+4,T+3)}for(const[a,r,h]of u){const d=o>0,w=o<0;f=.5+.5*Math.sin(a*10.71+r*(w?2.82:0));const k=d?.031+f*.023:w?.116+f*.092:.143+f*.071,M=d?.64:w?2.14:2.23,A=D0(a,w?o+ks.ground+Ms-.018:o,r),T=Nn*p(),E=d?a>17?-.23:.23:w?a>0?-.46:.46:-.3,U=w?.55*b():d?.21*b():.6,z=[0,.064,.32,.56,.77,1].map(L=>V1(A,L*E+k*.23*b(),L*h,L*U+k*.23*b()));if(!w&&!d&&(z[1].x+=k*.33*Math.sin(T),z[2].z+=k*.36*Math.cos(T),y(A,T)),z.push(Lt(z[5],T,M*.144,.33*M)),i(z,[1.58,1.17,1,.92,.85,.79,.017].map(L=>k*L),d?6:10),!d)for(let L=0;L<5;L++){const B=L*2.4+T,D=k*(2.13+p());i([z[1],Lt(A,B,k*1.38,.069),Lt(A,B+.28,D*.83,.037),Lt(A,B+.31,D,-.016)],[k*.49,k*.46,k*.18,.006],5)}if(!d&&!w)for(let L=0;L<15;L++){const B=Lt(A,Nn*p(),k*1.29+p()*.125,.024);for(let D=0;D<6;D++)x(B,Nn*p(),.039+.11*p(),.13+1.4*p(),.55*p(),.49)}const j=d?6:9;for(let L=0;L<j;L++){const B=L/(j-1),D=2+3.44*B,I=z[Math.floor(D)].clone().lerp(z[Math.ceil(D)],D%1),F=T+L*2.39996+b()*.67,C=Math.sin(F+T*.53+r*.81),G=M*(.5+.47*p())*(1-.39*B)*(1+.29*C),Z=(Y,S,R,H)=>{const K=Lt(Y,S,R,H);if(w){const te=Math.sign(a),N=(K.x-a)*te;N>.12&&(K.x=a+te*(.12+.17*Math.tanh((N-.12)/.17)))}return K},P=Z(I,F+b()*.86,G*.38,h*(.134+.092*b())),V=d?.39:Math.max(.33,2.14-P.y)+p()*.59+.24*C,$=Z(P,F,G*.34,V),_=P.clone().lerp(I,.28),W=P.clone().lerp($,.24);i([I,_,W,$],[k*.49,k*.34,k*.255,k*.135],d?4:6);for(const Y of[-1,1]){const S=F+Y*(.51+p()*.72),R=Z($,S,G*(.47+.17*Y*C),M*(.11+.32*p()));i([$,R],[k*.166,k*.067],4);const H=d?3:4,K=p()*.77+.14;for(let te=0;te<H;te++){const N=$.clone().lerp(R,(te+1)/H),q=S+te*2.4+b(),X=Z(N,q,M*(.13+.25*p()),M*(.04+.39*b()));i([N,X],[k*.061,.003],3);const O=d?7:14;for(let Q=0;Q<O;Q++){const ce=(Q+.14)/O,oe=N.clone().lerp(X,ce),ne=q+(Q%2?1:-1)*(1.68-ce*.95+b()*.86),J=(d?.228:w?.425:.363)*(.46+.92*p())*(1+.135*C);x(oe,ne,J,b()*.96-.33*ce,K+b()*.26,.53+.23*B+.24*ce)}}}}}const c=new Bt;return c.setAttribute("position",new ht(m,3)),c.setAttribute("normal",new Gn(v,3,!0)),c.setAttribute("profile",new Gn(l,4,!0)),c.setIndex(s),c.computeBoundingBox(),c.computeBoundingSphere(),c}function Qr(e,t,o){const u=new wt({glslVersion:Sn,uniforms:t,side:P0,vertexShader:`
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
  ${Xo}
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
  }`}),m=o.filter(v=>v[0]==="canopy").map(v=>v.slice(1));for(const[v,l]of[["Cát Lái",0,m],...Zr].entries()){if(!l[2].length)continue;const s=new Ve(Kr(l,9087+v*17),u);s.name="Canopy · "+l[0],e.add(s)}}function Jr(){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=512,e.height=1536;const t=e.getContext("2d"),o=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[m,v]of o.entries())t.save(),t.translate(0,m*128),t.fillStyle=["#320f10","#042025","#041824","#211010"][m%4],t.fillRect(0,0,512,128),t.strokeStyle=t.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][m%4],t.lineWidth=4,t.strokeRect(5,6,502,116),t.font="800 76px Arial",t.textAlign="center",t.fillText(v,256,92,458),t.restore();const u=new ea(e);return u.anisotropy=4,u.colorSpace=ta,u}function e2(e,t,o){Qr(e,t,o);const u=[],m=[];let v=47178;const l=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296,s=(x,c,a,r,h,d,w,k=l())=>{u.push(x,c,a,k),m.push(r,h,d,w)};function n(x,c,a,r,h){const d=l();s(x,c+.17,a,r+.14,.34,h+.14,1,d),s(x+r*.24,c+.94,a-.48,r*.31,1.56,h*.44,1,d);for(let w=0;w<2;w++)s(x-r*.28,c+.83,a+.59-w*1.42,1.06,1.21,1.07,2),s(x-r*.28,c+1.45,a+.59-w*1.42,1.12,.087,1.13,1,d);if(d>.31){const w=x+r*.3,k=a-.8,M=2+4.3*d;s(w,c+M*.5+1.68,k,.089,M,.089,1),s(w+.06,c+M+1.42,k,1.53,.132,.11,1),s(w,c+M+1.75,k,.149,.21,.151,3,d)}d>.45&&(s(x,c+.668,a+h*.46,r*.76,.83,.39,4,d),s(x,c+.668,a-h*.46,r*.79,.83,.39,4,d))}function g(x,c,a,r){n(x,c,a,6.85,6.34);const h=r>=40,d=h?x>0?-1:1:a>0?-1:1,w=h?3.43:3.165,k=l();function M(T,E,U,z,j,L,B=1,D=k){const I=(w+U)*d;h?s(x+I,E,a-T*d,L,j,z,B,D):s(x+T*d,E,a+I,z,j,L,B,D)}s(x,c*.5,a,6.91,c,6.38,6,k);for(const T of[-1,1])M(2.98*T,c*.5,.32,.14,c,.15,2),M(3.04*T,c*.5,.18,.29,c,.34);const A=Math.min(7,Math.floor((c-.45)/2.781));for(let T=0;T<A;T++){const E=c-.91-T*2.781,U=l();if(M(0,E,.24,5.99,1.64,.22,7,U),M(0,E+.86,.39,6.1,.137,.82,1),U>.33){M(0,E-.57,.86,5.96,.116,.67,1),M(0,E-.13,1.14,5.91,.82,.035,8,U),M(0,E+.294,1.14,5.91,.057,.066);for(let z=-1;z<=1;z++)M(2.91*z,E-.13,1.14,.059,.87,.062);U>.61&&M(1.67,E-.18,1.18,1.25,.74,.08,4)}U<.48&&M(U<.25?1.67:-1.86,E+.23,.62,1.07,.61,.534,9,U),U>.69&&T>0&&M(-.94,E+.73,.75,3.59,.25,1.29,10,U)}if(r%4===1||r%7===2){const T=c<=24||k>.61,E=T?c+1.32:c-3.72,U=T?.3:1.43;for(const z of[-2.13,2.13])M(z,E-.35,U,.115,2.46,.17,1);M(0,E,U+.18,5.62,1.405,.24,11,((r*5+3)%12+.5)/12)}}let p=0;for(const[x,c,a,r]of o)x==="rimRoof"&&g(c,a,r,p++);function b(x,c,a,r,h,d=!1){const w=l(),k=h>39;if(s(x,h*.5-3,c,a,h+6,r,0,w),k||d){if(s(x+a*.37,h*.51,c,a*.35,h*1.05,r*.49,1,w),s(x,h+1.8,c,a*.86,3.96,r*.81,0,w),s(x,h+3.9,c,a*.9,.23,r*.84,w>.52?5:1,w),w>.46)for(const M of[-1,1])s(x+M*a*.415,h*.51,c-r*.505,.34,h*1.021,.39,1,w),s(x+M*a*.44,h*.51,c+r*.505,.39,h*1.021,.39,1,w);if(d){for(let M=0;M<3;M++){const A=.68-M*.16;s(x,h+7+M*5.99,c,a*A,6,r*A,0,w),s(x,h+10+M*5.99,c,a*A+.24,.25,r*A+.24,5,w)}s(x,h+27,c,.32,10,.32,1,w),s(x,h+32.3,c,.37,.46,.37,3,w)}else n(x,h+4,c,a*.78,r*.74)}else n(x,h,c,a,r)}for(let x=-10;x<=12;x++)for(let c=-10;c<=10;c++){const a=10.65*x+1.6*(l()-.5),r=10.65*c+1.7*(l()-.5);if(a>-81&&a<89&&r>-59&&r<60)continue;const h=Math.max(Math.abs(a-6)*.77,Math.abs(r)),d=h>79,w=d&&(x===2&&c===8||x===-10&&c===1||x===-1&&c===-9||x===9&&c===-8);if(!w&&d&&l()<.49)continue;const k=w?65:Math.floor((d?13:4)+(d?10:11)*l()**1.5)*2.81;b(a,r,6.2+3.7*l(),6.7+3.3*l(),k,w)}const f=new Wn().copy(new gt);f.setAttribute("block",new l0(new Float32Array(u),4)),f.setAttribute("span",new l0(new Float32Array(m),4)),f.instanceCount=u.length/4;const i=new wt({glslVersion:Sn,uniforms:{...t,roofPrint:{value:Jr()}},vertexShader:`
   in vec4 block,span;
   out vec3 P,N,local;
   flat out vec4 building;
   flat out float seed;
   void main(){
    local=position*span.xyz;
    P=local+block.xyz;N=normal;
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
    float screen=step(abs(nearUV.y-.367),.103)*step(x,.19);
    shade*=1.-.84*step(depth,hit.z)*max(desk,screen);
    return mix(shade,1.,smoothstep(32.,82.,d));
   }
   void main(){
    vec3 V=normalize(cameraPosition-P);
    float d=distance(P,cameraPosition),a=building.w;
    float face=max(0.,dot(sun,N)),rim=pow(1.-max(0.,dot(N,V)),4.);
    float top=smoothstep(.1,.5,local.y/building.y);
    float shade=mix(.41,1.,smoothstep(-.1,28.,P.y));
    vec3 paint=mix(vec3(.084,.107,.122),vec3(.278,.209,.154),seed);
    vec3 ambient=mix(vec3(.22,.31,.45),vec3(.043,.069,.123),night);
    vec3 light=ambient+sunlight*face*.213;
    vec3 lo=paint*shade*light;
    float u=local.x*N.z-local.z*N.x;
    float across=dot(abs(N.zx),building.xz);
    float frontU=u/max(.001,across)+.5;
    float frontV=local.y/building.y+.5;
    if(a<.5&&N.y==0.){
     float x=local.x*N.z-local.z*N.x;
     float width=dot(abs(N.zx),building.xz);
     vec2 v=vec2((x/width+.5)*floor(width/(1.02+.61*seed)),P.y/2.81);
     vec2 cell=floor(v),f=fract(v);
     float r=hash(cell+seed*135.),street=hash(vec2(seed*42.,cell.y));
     float wall=mix(.11,.31,step(.44,seed)*step(seed,.73));
     float pane=step(wall,f.x)*step(f.x,1.-wall)*step(.26+.14*seed,f.y)*step(f.y,.86);
     float mullion=.69*(1.-smoothstep(.009,.039,abs(f.x-.5)))*step(.37,seed);
     float louvre=.18*step(.72,seed)*step(.73,fract(f.y*13.));
     float balcony=step(.74,street)*step(.13,f.y)*step(f.y,.211);
     float rib=step(.965,f.x)*step(seed,.5);
     lo*=(.83+.24*street)*(.73+.29*f.y)*(1.-.45*rib);
     vec3 glass=ambient*(.21+.24*r)+sunlight*(.002+.007*rim);
     glass+=sunlight*pow(max(0.,dot(reflect(-V,N),sun)),34.)*(.19+.21*r);
     float occupied=step(.82-.19*night+.17*shed,r);
     vec3 lamp=mix(vec3(1.31,.51,.174),vec3(.32,.83,1.03),step(.63,street));
     vec3 room=lamp*(.3+1.02*hash(cell*2.86+seed))*(.51+night)*occupied;
     if(quality>.5&&pane*occupied>.5&&d<82.){
      vec2 start=vec2(wall,.26+.14*seed),span=vec2(1.-wall,.86)-start;
      vec2 size=span*vec2(width/max(1.,floor(width/(1.02+.61*seed))),2.81);
      room*=interior(V,(f-start)/span,size,hash(cell+seed),d);
     }
     room*=1.-.59*step(.58,f.x)*step(.51,hash(cell+seed));
     lo=mix(lo,(glass+room)*(.49+.44*f.y)*(1.-mullion-louvre),pane);
     lo+=.08*light*step(.964,f.y)*step(.5,street);
     lo=mix(lo,paint*light*(.55+top),balcony);
     lo+=rim*ambient*.15;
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
     float damp=hash(floor(vec2(u*5.,P.y*.32)));
     lo*=.47+.37*damp+.19*panel+.24*f.y;
     float sash=step(.55,hash(vec2(cell.x,seed)+91.))*step(.22,f.y)*step(f.y,.71)*step(.13,f.x)*step(f.x,.83);
     vec3 window=ambient*.14+step(.68,panel)*vec3(.71,.37,.157)*(.33+night);
     lo=mix(lo,window,sash);
     lo*=1.-.52*step(.97,f.x)-.24*step(.946,f.y);
    }else if(a>6.5&&a<7.5&&across>3.){
     float pane=frontU*(seed>.48?6.:4.),cell=floor(pane),fx=fract(pane);
     float r=hash(vec2(cell,seed*382.));
     float bars=step(.056,fx)*step(fx,.941)*step(.046,frontV)*step(frontV,.949);
     bars*=1.-.75*step(.74,frontV)*step(frontV,.776);
     vec3 glow=mix(vec3(.96,.45,.18),vec3(.21,.62,.61),step(.81,seed));
     float bright=step(.47-.19*night+.18*shed,hash(vec2(floor(cell*.5),seed*172.)));
     glow*=bright*(.31+.64*night)*(.21+.75*r)*(.42+.47*frontV);
     if(quality>.5&&bars*bright>.5&&d<82.){
      vec2 opening=vec2(.885,.903);
      vec2 size=opening*vec2(across/(seed>.48?6.:4.),building.y);
      glow*=interior(V,(vec2(fx,frontV)-vec2(.056,.046))/opening,size,r,d);
     }
     float curtain=step(.47,seed)*(.76+.24*sin(fx*34.));
     glow*=1.-.48*curtain-.43*step(.6,r)*step(frontV,.29);
     vec3 glass=glow+ambient*(.075+.138*r)+light*.071*rim;
     lo=mix(light*.034,glass,bars);
    }else if(a>7.5&&a<8.5){
     if(across>3.&&fract(frontU*24.)>.146&&frontV>.075&&abs(frontV-.72)>.035)discard;
     lo*=.53;
    }else if(a>8.5&&a<9.5){
     vec2 p=vec2((frontU-.35)*1.69,frontV-.52);
     float vent=length(p)<.359?.44+.15*step(.54,fract(length(p)*31.)):1.;
     lo=vec3(.41,.38,.31)*light*vent;
    }else if(a>9.5&&a<10.5){
     lo=light*mix(vec3(.19,.059,.033),vec3(.37,.31,.21),step(.57,fract((P.x+P.z)*4.)));
    }else if(a>10.5&&across>4.){
     vec3 ink=texture(roofPrint,vec2(frontU,1.-seed+(frontV-.5)/12.)).rgb;
     lo=ink*(.73+night*1.05)*(1.-.78*shed)+light*.044;
    }
    float mist=1.-exp(-max(0.,d-35.)*(.004+.005*rain));
    vec3 haze=mix(vec3(.207,.347,.531)+vec3(.67,.37,.13)*pow(max(0.,dot(-V,sun)),7.),vec3(.013,.026,.054),night);
    color=vec4(mix(lo,haze,mist),1.);
   }`}),y=new Ve(f,i);return y.name="Saigon · Distant wards",y.frustumCulled=!1,y.renderOrder=2,e.add(y),y}const{sin:Dn,cos:jo,hypot:t2}=Math,Vs=[7,"e3ba88"],Wa=[9,"fff2dd"],n2=[12,"142326"],d1=[12,"ec4533"],Xa=[[7,"326669"],[7,"953832"],[7,"c6954a"],Vs,[7,"344464"]];function o2(){const t=new Float32Array(98304),o=new Int8Array(4*32768),u=new Uint8Array(4*32768),m=new Int8Array(4*32768),v=new it,l=new gt,s=new Map,n=new Ce,g=new Ii,p=new pe(0,1,0),b=new pe,f=new Zt,i=new pe,y=new pe,x=new pe,c=new pe;let a=0;const r=z=>Math.round(255*Math.sqrt(Math.min(1,z/1.125)));function h(z,j,L,B,D,I,F,C){const[G,Z,P=0]=typeof j=="string"?en[j]:j;v.set("#"+Z);const V=r(v.r),$=r(v.g),_=r(v.b);n.compose(x.set(L,B,D),f,c.set(I,F,C)),g.getNormalMatrix(n);const{position:W,normal:Y}=z.attributes;if(a+z.index.count>32768)throw Error("Alley detail exceeds geometry budget");for(const S of z.index.array){i.fromBufferAttribute(W,S).applyMatrix4(n),y.fromBufferAttribute(Y,S).applyNormalMatrix(g);const R=4*a;t[a*3]=i.x,t[a*3+1]=i.y,t[a*3+2]=i.z,o[R]=Math.round(127*y.x),o[R+1]=Math.round(127*y.y),o[R+2]=Math.round(127*y.z),u[R]=V,u[R+1]=$,u[R+2]=_,u[R+3]=G,m[R]=m[R+1]=m[R+3]=-1,m[R+2]=Math.round(100*P),a++}}function d(z,j,L,B,D,I,F,C=0){f.setFromAxisAngle(b.set(1,0,0),C),h(l,z,j,L,B,D,I,F)}function w(z,[j,L,B],[D,I,F],C,G=8,Z=1){const P=G+":"+Z;s.has(P)||s.set(P,new Ke(Z,1,1,G)),b.set(D-j,I-L,F-B);const V=b.length();f.setFromUnitVectors(p,b.normalize()),h(s.get(P),z,(D+j)/2,(I+L)/2,(F+B)/2,C,V,C)}const k=(z,j,L,B,D,I,F,C)=>w(z,[j,L,B],[j,L+I,B],D,F,C);function M(z,j,L,B,D){const I=(F,C,G,Z,P=18)=>w(F,[z+C,j,L],[z+C+Z,j,L],B*G,P);I("black",0,1,.012),I("brass",.011,.93,.005),I(Wa,.015,.84,.003);for(let F=-6;F<=6;F++){const C=F*.36;d(F>4?d1:n2,z+.019,j+.7*B*jo(C),L+.7*B*Dn(C),.003,B*(F%2?.148:.225),B*.047,C)}d(d1,z+.022,j+B*.25*jo(D),L+B*.25*Dn(D),.004,B*.8,B*.061,D),I("black",.02,.097,.006,8)}for(let z=0;z<4;z++){const j=-13.622+8.847*z,L=15.295;d("rust",L-.091,1.903,j,.214,.022,.378),d("black",L,1.692,j,.009,.335,.276),d(z%2?"cream":"bluePaint",L+.006,1.692,j,.009,.324,.264),M(L+.01,1.736,j,.096,[.45,-1.27,1.52,-.52][z]),d("black",L+.012,1.588,j,.008,.064,.191);for(let B=-2;B<=2;B++)d(B===2?d1:"ivory",L+.017,1.588,j+.032*B,.004,.038,.023),d("black",L+.02,1.59+.006*Dn(B*4+z),j+.032*B,.003,.005,.014);for(const B of[-1,1])w("metal",[L-.019,1.522,j+B*.142],[L-.019,1.599,j+B*.142],.013),d("metal",L+.003,1.47,j+B*.079,.011,.036,.077),w("black",[L-.087,1.416,j+B*.051],[L-.087,1.365,j+B*.051],.026,6),w(B===1?"copper":"rubber",[L-.087,1.371,j+B*.051],[L-.165,1.26,j+B*.038],.011,5);k("metal",15.097,1.236,j,.1,.037,10),k("metal",15.097,1.986,j,.1,.037,10)}for(const z of[-12.29,-6.3,-1.127,4.186,13.033]){w("metal",[15.683,2.742,z-1.698],[15.683,2.742,z+1.698],.021,8);for(let L=-5;L<=5;L++){const B=z+.306*L,D=(L+5)%3?"maroon":Vs,I=.012*Dn(L+z);d(D,15.683+.018,2.673+I,B,.015,.16-2*I,.305);for(const F of[-1,1]){const C=.027+I,G=F*Math.atan2(C,.152),Z=t2(.152,C);d(D,15.683+.018,2.595+I*2-C*.5,B+F*.076,.015,.075,Z,G),d("linen",15.683+.027,2.563+I*2-C*.5,B+F*.076,.004,.01,Z,G)}}}const A=1.2445,T=14.708,E=5.324;d("rubber",T,A+.014,E,.229,.028,.307),d("green",T,A+.049,E,.212,.049,.284),d("green",T,A+.133,E,.158,.174,.158),w("paint",[T-.083,A+.182,E],[T+.081,A+.182,E],.129,20),M(T+.08,A+.182,E,.12,-2.14),k("brass",T,A+.301,E,.03,.031),k("metal",T,A+.33,E,.084,.051,18,1.64),k("black",T,A+.38,E,.129,.002,18),k("metal",T,A+.382,E,.112,.001,18);for(let z=0;z<3;z++){const j=13.428+.206*z,L=14.708-.038*jo(z*2);k(Wa,L,A,j,.084,.013,12),k("cream",L,A+.013,j,.045,.077,12,.91),k("oil",L,A+.09,j,.037,.02,12),k("metal",L,A+.11,j,.065,.006,14),k(z===2?"copper":"metal",L,A+.116,j,.048,.063,14),k("brass",L,A+.179,j,.054,.008,14),k("black",L,A+.187,j,.017,.014),d("metal",L+.066,A+.162,j,.048,.008,.022)}for(const z of[-1,1]){for(let j=0;j<5;j++){const L=-1.127+z*(.789+.024*Dn(9*j)),B=14.681+.011*jo(j);d(Xa[j],B,A+.03+.06*j,L,.283,.06,.522),d("navy",B+.141,A+.032+.06*j,L,.004,.009,.479),d("linen",B+.145,A+.03+.06*j,L+.138*z,.005,.06,.033)}for(let j=0;j<3;j++){const L=14.695+.041*Dn(j*4),B=-1.127+z*(.114+j*.134);k("wood",L,A,B,.027,.181,8),k(Xa[z+1+j],L,A+.006,B,.056,.129+.017*j,10,.74)}}for(const[z,j]of[[-10,"bluePaint"],[0,"maroon"],[10,"cream"]]){const L=z+2.216;d("rust",19.973,1.745,L,.064,.473,.358),d("black",19.929,1.746,L,.047,.443,.324),d(j,19.891,1.746,L,.046,.438,.307),d("metal",19.911,1.989,L,.18,.022,.389),d("black",19.863,1.851,L,.014,.141,.256);for(let B=-2;B<=2;B++)d("metal",19.854,1.851+.026*B,L,.008,.009,.216);for(let B=0;B<3;B++){const D=1.705-.067*B;w("brass",[19.872,D,L-.092],[19.847,D,L-.092],.026,6),w("ivory",[19.848,D,L-.092],[19.838,D,L-.092],.017,6),d("midnight",19.861,D,L+.035,.018,.052,.179),d("paper",19.851,D,L+.035,.005,.04,.161),d("black",19.847,D,L+.051-.006*B,.004,.006,.087+.019*B)}w("metal",[19.959,1.992,L],[19.959,2.644,L],.018,6),w("metal",[19.959,2.635,L],[19.959,2.719,L-.078],.018,6),w("metal",[19.959,2.714,L-.069],[19.959,2.714,L-.38],.018,6);for(const B of[2.123,2.526])d("rust",19.973,B,L,.079,.03,.061)}const U=new Bt;return U.setAttribute("position",new Vt(t.slice(0,3*a),3)),U.setAttribute("normal",new Vt(o.slice(0,4*a),4,!0)),U.setAttribute("tint",new Vt(u.slice(0,4*a),4)),U.setAttribute("params",new Vt(m.slice(0,4*a),4)),U.computeBoundingBox(),U.computeBoundingSphere(),U}function a2(){const e=[],t=[],o=[],u=[];let m=1,v=0,l=0;const s=new Map;function n(c,a,r,h,d,w,k){let M=s.get(c);M||(M=new it("#"+c).toArray().map(U=>Math.round(255*Math.sqrt(U/1.125))),s.set(c,M));const A=new pe(...d).sub(new pe(...h)),T=new pe(...k).sub(new pe(...h)),E=A.cross(T).normalize().multiplyScalar(127);for(const[U,z,j]of[h,d,w,h,w,k])e.push(v+m*U,z,l+m*j),t.push(Math.round(m*E.x),Math.round(E.y),Math.round(m*E.z),0),o.push(...M,r>.4?11:9),u.push(-1,-a,Math.round(r*100),-1)}const g="242d36",p="98a4ae",b="070c11",f="e2d7bc";function i(c,a,r,h,d,w,k=4,M=.13){const A=a-d/2,T=a+d/2,E=r-w/2,U=r+w/2;n(c,k,M,[A,E,h],[T,E,h],[T,U,h],[A,U,h])}function y(c,a,r){const h=(a+(r-1)*.5-6.5)*.032,d=.313+c*.032,w=.0158*r-.002,k=.013,M=c===0&&a===0?.826:.819,A=c===0&&a===0?"ec6631":a===13&&c===2?"3f7a7c":c===3?"344451":"1c252d",T=[[-1,1],[1,1],[1,-1],[-1,-1]],E=T.map(([z,j])=>[h+z*(w-.0025),M+.005,d+j*(k-.002)]),U=T.map(([z,j])=>[h+z*w,.8157,d+j*k]);n(A,4,.05,...E);for(let z=0;z<4;z++){const j=(z+1)%4;n(A,4,.05,U[z],U[j],E[j],E[z])}if(r===1){const z=M+.0052,j=h-.008,L=j+.004+a%3*.001;n(f,4,0,[j,z,d-.004],[L,z,d-.004],[L,z,d-.006],[j,z,d-.006])}}for(m of[1,-1]){l=10-m*3.937;for(v of[21.48,23.14,24.8,26.46]){for(let a=0;a<4;a++)for(let r=0;r<14;){const h=a===3&&r===4?6:1;y(a,r,h),r+=h}for(const a of[-1,1])i(g,a*.459,1.214,.012,.018,.55),i(p,a*.45,1.214,.013,.0016,.537,3,.78),i(g,0,1.214+a*.265,.012,.908,.019);i("111820",0,.933,.004,.722,.021);for(let a=0;a<40;a++)i("59616b",-.344+.008*a,.933,.0045,.002,.009,3,.62);for(let a=0;a<5;a++)i("77828b",.22+.027*a,.933,.0045,.015,.004,3,.6);const c=.592;for(const a of[-1,1]){i(g,c+a*.095,1.08,.137,.014,.558),i(p,c+a*.102,1.08,.1375,.002,.555,3,.72);for(const r of[.817,1.059,1.344])i(p,c+a*.095,r,.138,.008,.008,3,.79),i(b,c+a*.095,r,.1384,.004,.002)}i(b,c,1.304,.137,.159,.071);for(let a=0;a<13;a++)i(p,c-.07+a*.007,1.306,.138,.002,.045,3,.71);for(const a of[1.293,1.313])i(p,c+.047,a,.138,.046,.014,3,.75),i(b,c+.047,a,.139,.041,.01),i("bd6233",c+.047,a,.14,.034,.003);for(const a of[0,1]){const r=.952+a*.211,h=d=>[c+.0725*Math.cos(d*Math.PI/12),r+.0725*Math.sin(d*Math.PI/12),.161];for(let d=0;d<24;d+=2)n(b,6+a,.05,[c,r,.161],h(d),h(d+1),h(d+2))}}}const x=new Bt;return x.setAttribute("position",new ht(e,3)),x.setAttribute("normal",new Gn(t,4,!0)),x.setAttribute("tint",new Xn(o,4)),x.setAttribute("params",new Gn(u,4)),x.computeBoundingBox(),x.computeBoundingSphere(),x}const s2=`// Projected solid angle of the nearest display in each row. The partitions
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

`,i2=`// Physical display overlay on existing program canvases. The dielectric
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
`,r2={alloy:[11,"cad3c7",.69],ink:[9,"0e151b"],cable:[9,"168fbd"],shell:[12,"738a91",.32],fiber:[9,"fca43a"],cold:[12,"1b6683",.1]};function c2([e,t,o=0,u=0]){return[...new it("#"+t).toArray().map(v=>Math.round(255*Math.sqrt(v/1.125))),e,Math.round(100*o),-1-u]}const l2=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],f2={a:[0,.04,.04,.008],g:[0,0,.04,.008],d:[0,-.04,.04,.008],b:[.02,.02,.008,.032],c:[.02,-.02,.008,.032],e:[-.02,-.02,.008,.032],f:[-.02,.02,.008,.032]};function p2(){const t=new Float32Array(189e3),o=new Int8Array(4*63e3),u=new Uint8Array(4*63e3),m=new Int8Array(4*63e3),v={};let l=0,s=0,n=0,g=1;function p(c,a,r,h,d){const w=r[0]-a[0],k=r[1]-a[1],M=(r[2]-a[2])*g,A=h[0]-a[0],T=h[1]-a[1],E=(h[2]-a[2])*g,U=k*E-M*T,z=M*A-w*E,j=w*T-k*A,L=127/Math.sqrt(U*U+z*z+j*j),B=v[c]??(v[c]=c2(r2[c]||en[c]));for(const D of[a,r,h,a,h,d]){const I=l*3,F=l++*4;t[I]=s+D[0],t[I+1]=D[1],t[I+2]=n+D[2]*g,o[F]=Math.round(U*L),o[F+1]=Math.round(z*L),o[F+2]=Math.round(j*L),u[F]=B[0],u[F+1]=B[1],u[F+2]=B[2],u[F+3]=B[3],m[F]=-1,m[F+1]=c==="alloy"?-3:c==="shell"?-4:c==="cable"||c==="fiber"?-5:-1,m[F+2]=B[4],m[F+3]=B[5]}}function b(c,a,r,h,d,w,k=0){const M=[a-d/2,r-w/2,h],A=[a+d/2,r-w/2,h],T=[A[0],r+w/2,h],E=[M[0],T[1],h];if(p(c,M,A,T,E),!k)return;const U=h-k,z=[M[0],M[1],U],j=[A[0],A[1],U],L=[T[0],T[1],U],B=[E[0],E[1],U];p(c,M,z,j,A),p(c,A,j,L,T),p(c,T,L,B,E),p(c,E,B,z,M)}function f(c,a,r,h,d,w){let k;for(let M=0;M<=6;M++){const A=Math.PI*M/6,T=Math.cos(A),E=Math.sin(A),U=[];for(let z=0;z<5;z++){const j=z*Math.PI*.4,L=w+h*Math.cos(j);U.push([a+h*Math.sin(j),r+T*L,d+E*L])}if(k)for(let z=0;z<5;z++){const j=(z+1)%5;p(c,k[z],k[j],U[j],U[z])}k=U}}function i(c){for(const h of[.083,.135,.17]){let d,w;for(let k=0;k<=20;k++){const M=Math.PI*k/10,A=Math.cos(M),T=Math.sin(M),E=[A*h,2.524+T*h,.082],U=[A*(h+.005),2.524+T*(h+.005),.082];k&&p("alloy",d,w,U,E),d=E,w=U}}for(const h of[-1,1])b("metal",h*.06,2.524,.086,.007,.38,.006),b("black",h*.06,2.524-.187,.087,.022,.032,.094),b("black",h*.06,2.524+.187,.087,.022,.032,.094);b("midnight",-.286,2.524,.015,.154,.154,.029);for(let h=0;h<2;h++){const d=-.286+g*(h-.5)*.063;for(const w of l2[h?c%10:Math.floor(c/10)]){const[k,M,A,T]=f2[w];b("ivory",d+g*k,2.524+M,.017,A,T)}}const r=.281;b("black",r,2.524,.017,.124,.144,.034);for(let h=0;h<5;h++)b(h===4?"mustard":"alloy",r,2.524-.046+.023*h,.019,.072,.009)}function y(c,a){const r=.282+c*.173;for(let M=0;M<6;M++){const A=r-.042+.016*M;for(const T of[-.254,-.039])p(M===5?"alloy":"shell",[T-.101,A,.051],[T+.101,A,.051],[T+.101,A+.008,.066],[T-.101,A+.008,.066])}b("metal",-.146,r,.069,.012,.106,.018),b("alloy",.101,r,.079,.011,.112,.041),b("ink",.241,r+.046,.042,.21,.026,.003);const h=(a*17+c*31)%61+2;for(let M=0;M<6;M++)b(h&1<<M?"paper":"shell",.155+.025*M,r+.046,.0424,M%2?.009:.017,.018);b(c%4===0?"orange":"cream",.318,r+.046,.0424,.033,.018);const d=c%2===1,w=.1685+.049*((c>>1)%4),k=(a+(c>>1))%3===0?"fiber":"cable";b("black",w,r-.045,.055,.054,.045,.016),b("alloy",w,r-.045,.068,.032,.029,.014),b(k,w,r-.045,.096,.019,.019,.029),d&&f(k,w,r-.045-.0865,.006,.095,.0865)}for(const c of[-1,1]){n=-10+c*2.758,g=-c;for(let a=0;a<5;a++){s=21.43+1.11*a;const r=a+1+(c===1?5:0);i(r);for(let h=0;h<12;h++)y(h,r);for(const h of[-.47,.47])b("shell",h,1.454,.021,.021,2.714,.036);b("black",0,.129,.031,.751,.104,.051);for(let h=0;h<12;h++)b("metal",-.318+h*.057,.129,.034,.03,.052)}}if(l>63e3)throw Error("Edge cabinet triangle budget exceeded");const x=new Bt;return x.setAttribute("position",new Vt(t.subarray(0,3*l),3)),x.setAttribute("normal",new Vt(o.subarray(0,4*l),4,!0)),x.setAttribute("tint",new Vt(u.subarray(0,4*l),4)),x.setAttribute("params",new Vt(m.subarray(0,4*l),4)),x.computeBoundingBox(),x.computeBoundingSphere(),x}const $a=[1,.86,.73];function u2(){let e=0,t=0,o=0,u=0,m=0,v=.6,l=9,s=0;function n(g){t=o=u=m=0,v=g}return{reset(){e=0,l=9,s=0,n(.6)},step(g,p){return p?(!(g>0)||g>.12||(s=Math.max(0,s-g),v>0?v-=g:(t+=g,m++,o+=g>.024,u+=g<.019,t>=1.15&&m>=18&&(o>m*.08&&o>=3&&e<2?(s>0&&(l=Math.min(36,l*1.5)),e++,s=0,n(1.35)):e&&u>m*.97&&t>=l?(e--,s=5,n(2)):(u<=m*.97||!e)&&n(0)))),$a[e]):(this.reset(),1)}}}const Io=96,Kn=4,h0=Math.sqrt(54)+.001;function d2({lights:e,events:t}){if(e.length>Io)throw Error("Practical light budget exceeded");const o=new Float32Array(4*Io),u=new Float32Array(3*Io),m=new Float32Array(4*Io/Kn),v=new Uint32Array(16384*4);let l=0;function s(){const z=j=>Math.max(0,Math.min(127,Math.floor(j/3)));v.fill(0);for(let j=0;j<e.length;j++){const L=o[4*j]+132,B=o[4*j+2]+96,D=z(L-h0),I=z(L+h0),F=z(B-h0),C=z(B+h0);for(let G=F;G<=C;G++)for(let Z=D;Z<=I;Z++){const P=Math.max(Z===0?-1/0:3*Z-L,Z===127?-1/0:L-3*(Z+1),0),V=Math.max(G===0?-1/0:3*G-B,G===127?-1/0:B-3*(G+1),0);P*P+V*V<=h0*h0&&(v[4*(G*128+Z)+(j>>5)]|=1<<(j&31))}}l++}const n=e.slice(),g=Uint8Array.from(e,(z,j)=>j),p=new Uint8Array(e.length);function b(z,j,L=0,B=1){o[4*z]=j[0],o[4*z+1]=j[1],o[4*z+2]=j[2],o[4*z+3]=j[6],u[3*z]=(j[3]+L*.86)*B,u[3*z+1]=j[4]*(1-L*.89)*B,u[3*z+2]=j[5]*(1-L*.98)*B}function f(z,j){let L=1/0,B=-1/0,D=1/0,I=-1/0;for(let G=z;G<j;G++){const[Z,,P]=n[g[G]];L=Math.min(Z,L),B=Math.max(Z,B),D=Math.min(P,D),I=Math.max(P,I)}if(j-z<=Kn){const G=z/Kn*4;m[G]=L-h0,m[G+1]=D-h0,m[G+2]=B+h0,m[G+3]=I+h0;for(let Z=z;Z<j;Z++){const P=g[Z];p[P]=Z,b(Z,n[P])}return}const F=B-L>I-D?0:2;g.subarray(z,j).sort((G,Z)=>n[G][F]-n[Z][F]||G-Z);const C=z+Kn*Math.ceil((j-z)/(2*Kn));f(z,C),f(C,j)}const i=t.filter(z=>z[0]==="courtLight").map(z=>z.slice(1)),y=t.filter(z=>z[0]==="highCourtLight").map(z=>z.slice(1));let x=!1;const c=t.filter(z=>z[0]==="careLight").map(z=>z.slice(1)),a=e.map((z,j)=>z[0]>30?j:-1).filter(z=>z>=0),r=a.slice(i.length).sort((z,j)=>e[j][0]-e[z][0]);if(a.length<Math.max(i.length,y.length)+c.length)throw Error("Missing replacement light slots");const h=t.filter(z=>z[0]==="streetLamp").map(z=>z.slice(1)),d=e.map((z,j)=>z[0]<2?j:-1).filter(z=>z>=0).sort((z,j)=>e[z][0]-e[j][0]);if(d.length<h.length)throw Error("Missing street light slots");let w=1,k=!1,M=!1;const A=t.filter(z=>z[0]==="metroLight").map(z=>z.slice(1));if(A.length>e.length)throw Error("Metro fixture budget exceeded");let T=!1;function E(){f(0,e.length),s()}E();function U({x:z,y:j=0,z:L},B,D,I,F=0){if(L>180&&A.length){if(!T){T=!0;for(let $=0;$<A.length;$++)n[$]=A[$];E()}return}if(T){T=!1;for(let $=0;$<A.length;$++)n[$]=e[$];k=!(z<1&&L>19)}const C=z<1&&L>19,G=C&&j>5.5&&j<17&&z>=-30&&z<-7.6&&L>27.5&&L<44.5,Z=Math.max(0,Math.min(1,(24-z)/5,(z+2)/6,(L+14)/6,(20-L)/6)),P=Z>0;let V=C!==k||P!==M||G!==x;if(V){k=C,M=P,x=G;for(let $=0;$<Math.max(i.length,y.length);$++)n[a[$]]=C&&(G?y[$]:i[$])||e[a[$]];c.forEach(($,_)=>{n[r[_]]=P?$:e[r[_]]})}for(let $=0;$<h.length;$++){const _=h[$],W=d[$],Y=F>0&&z>_[0]-14?_:e[W];n[W]!==Y&&(V=!0,n[W]=Y)}V&&E();for(let $=0;$<h.length;$++){const _=h[$],W=d[$];n[W]===_&&b(p[W],_,0,F*Math.min(1,(z-_[0]+14)/6))}w+=((B.voice===!1?0:1)-w)*(I?1:1-Math.exp(-D*9)),P&&c.forEach(($,_)=>b(p[r[_]],$,_===1?1-w:0,Z))}return{positions:o,power:u,bounds:m,cells:v,get revision(){return l},update:U}}const Bs=new Set(["number1","number2","number3","number4","number5","number6","damp","stain","club-club","market-menu","market-sen","work-smr","work-micro","work-pv","work-turbine"]),h2=new Set([...Bs,"mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),m2=(e,t)=>"./prints/"+e+"-"+t+".webp";function g2(e,t=640){const o=document.createElement("canvas");o.width=Math.min(640,Math.max(256,t)),o.height=Math.round(o.width*252/640);const u=o.getContext("2d");o.width!==640&&u.scale(o.width/640,o.height/252);let m;function v(l,{state:s}={}){var a;const n=e.startsWith("run-copper"),g=e==="run-spur"||e==="run-back",p=s!=null&&s.relays?Wi(s):"house",b=e.slice(-1),f=g||(n?(a=s==null?void 0:s.relays)==null?void 0:a.has(b):!!p),i=g?"NHÀ TRỰC":n?"H-3   /   "+b:"H-3   ·   "+Xi[p].toUpperCase(),y=g?"BANK  1    /    CONTROL":n?f?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":s!=null&&s.answered?"MẸ NGHE RỒI":f?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(m===i+y)return!1;m=i+y;const x=f?"#72ffe5":"#ff965b";u.fillStyle="#071c21",u.fillRect(0,0,640,252),u.lineWidth=6,u.strokeStyle=x,u.strokeRect(10,10,620,232);function c(r,h,d,w,k,M){u.fillStyle=k,u.font="bold "+d+"px Arial",u.textAlign="center",u.fillText(w,r,h,M)}return g&&c(100,167,122,e==="run-back"?"→":"←",x,136),c(g?390:320,125,g?83:76,i,"#f5f4d9",g?432:562),c(g?390:320,201,44,y,x,g?425:558),!0}return v(),{canvas:o,update:v,fullWidth:640}}const{sin:Fe,cos:xt,PI:Bo,abs:Qn,floor:c0}=Math,i0=Bo*2,$0=e=>Math.min(1,Math.max(0,Number.isFinite(e)?e:0)),Vn=e=>String(c0(e)).padStart(2,"0"),r0="#08151c",Ie="#8af4cf",m0="#65caff",Dt="#fa537d",qe="#ffc266",Ae="#f3ebd6",ut="#87abb1",h1=["laser","mill","print","repair","matter"],v2=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function b2(e,t=1/0){if(/^run-(spur|back|voice|copper[ABC])$/.test(e))return g2(e,t);const o=/^run-([0-9]|1[0-5])$/.exec(e),u=e.startsWith("link-neon-m"),m=e==="club-screenOS",v=e==="club-screenFlow",l=m?Ba("ident-os",228):u?Ba("ident-net",145):null,s=e.startsWith("fab-")?h1.indexOf(e.slice(4)):-1;if(!u&&!o&&!m&&!v&&s<0)return null;const n=o?Number(o[1]):-1,g=document.createElement("canvas"),p=g.getContext("2d",{alpha:!1}),b=640,f=s>=0?400:v?698:m?364:350,i=m?960:b;g.width=Math.min(i,Math.max(256,t)),g.height=Math.round(g.width*f/b),p.scale(g.width/b,g.height/f);const y="ui-monospace,Menlo,Consolas,monospace",x="Arial, sans-serif",c=(_,W,Y,S,R)=>{p.fillStyle=_,p.fillRect(W,Y,S,R)};function a(_,W,Y,S,R=15,H=640,K="left",te=y){p.font="bold "+R+"px "+te,p.fillStyle=_,p.textAlign=K,p.fillText(W,Y,S,H)}function r(_,W,Y,S,R=0){p.beginPath(),p.arc(W,Y,S,0,i0),R?(p.strokeStyle=_,p.lineWidth=R,p.stroke()):(p.fillStyle=_,p.fill())}function h(_,W,Y=0){p.beginPath();for(const[S,R]of W)p.lineTo(S,R);Y?(p.lineWidth=Y,p.strokeStyle=_,p.stroke()):(p.fillStyle=_,p.fill())}const d=(_,W,Y,S)=>h(_,Array.from({length:Y+1},(R,H)=>S(H/Y,H)),W),w=(_,W,Y,S,R,H,K)=>d(_,2,48,te=>[W+S*xt(H+(K-H)*te),Y+R*Fe(H+(K-H)*te)]);function k(_,W,Y,S){const R=p.createLinearGradient(0,Y,0,Y+S);R.addColorStop(0,_),R.addColorStop(1,W),c(R,0,Y,b,S)}function M(_,W,Y,S,R=23){for(let H=0;H<Y;H+=R)c("#d1ffff19",_+H,W,1,S);for(let H=0;H<S;H+=R)c("#d1ffff19",_,W+H,Y,1)}function A(_,W,Y,S,R,H=7){c("#97b9cc36",W,Y,S,H),c(_,W,Y,S*$0(R),H)}function T(_,W,Y="MÁY  "+Vn(9+n%8)){c("#14232c",0,0,b,38),c(W,0,37,b,2),h(W,[[13,19],[24,8],[35,19],[24,30]]),h(r0,[[20,19],[24,15],[28,19],[24,23]]),a(Ae,_,46,26,18,381),a(W,Y,622,25,15,186,"right")}function E(_,W,Y,S,R,H,K){d(_,2.3,82,te=>[W+te*S,Y+R*(1-$0(K*(.75+.13*Fe(15*te+H)+.1*xt(33*te+H)+.11*Fe(57*te+2*H))))])}function U(_,W){const Y=c0(131+8*xt(_*.71)+5*Fe(_*1.76));if(W){T("BẾN ĐUA    /    VÒNG 03",qe,"TÂN PHÚ TRUNG"),a(qe,"01",24,125,70),a(Ae,"LỤC BÌNH",120,98,28,180,"left",x),a(ut,"CỰ LY   1.8 km",122,127,16);for(let H=0;H<4;H++){const K=180+H*41;a(ut,Vn(H+2),24,K,20),a(Ae,["HỒNG","MÈO MƯA","QUÂN","BẮC"][H],73,K,19),a(qe,"+"+(1.2+H*2.8+.28*Fe(_+H)).toFixed(2),243,K,18),c("#29515a",22,K+9,268,1)}const R=H=>[463+106*Fe(i0*H)+26*Fe(3*i0*H+.31),173+93*xt(i0*H)+31*Fe(i0*2*H)];d("#274358",18,86,R),d(m0,2,86,R);for(let H=4;H>=0;H--)r(H?Dt:qe,...R((_*.043-H*.048)%1),H?5:9);a(qe,Y+"  km/h",465,328,25,190,"center");return}k("#2a175a","#ff9165",0,174),r("#ffe384",345,131,86);for(let R=0;R<13;R++)c("#f05d68",254,76+R*8,184,1+R*.22);for(let R=0;R<49;R++){const H=12+Qn(Fe(R*1.57+.2)*Fe(R*23))*117*Math.min(1,Qn(R-25)/17);c("#271333",R*13,174-H,14,H),c("#784894",R*13,177-H,2,H);for(let K=0;K<H/9-1;K++)c(K%4?qe:Dt,4+13*R,172-H+K*9,4,2)}k("#8f3363","#180f3e",173,179);for(let R=-12;R<=12;R++)h("#e68eff68",[[320+R*9,174],[320+R*78,350]],1);for(let R=0;R<13;R++){const H=(R+_*4)%13/13;c("#f5749d",0,174+176*H*H,640,1+H);for(const K of[-1,1])c(m0,320+K*(21+290*H*H),172+176*H*H,3+8*H,1+4*H)}const S=315+107*Fe(_*.68);for(let R of[-1,1])h("#71eff4aa",[[S+22*R,271],[S+77*R,350],[S+159*R,350]]),h(r0,[[S,208],[S+53*R,277],[S+43*R,302],[S,309]]),h(Dt,[[S,218],[S+48*R,275],[S+26*R,279]]),c(qe,S+(R<0?-42:18),284,24,7);a(Ae,"BẾN ĐUA",18,41,28,206,"left",x),a(Ae,"01 / 05",621,41,24,185,"right"),a(Ae,Y+" km/h",618,328,24,195,"right")}function z(_,W){if(W){T("CORTEX    /    VOICE",Ie,"NHÀ    •    H-3"),M(20,64,600,181);for(let Y=0;Y<130;Y++){const S=Y/130,H=5+(.12+.48*Fe(10*S)**2+.37*xt(S*21)**2)*(18+59*Qn(Fe(Y*73.34+_*3)));c(S<_*.15%1?Ie:"#428285",22+4.57*Y,151-H,2.91,H*2)}c(qe,22+594*(_*.15%1),55,2,196),a(Ae,"“Mẹ ơi, con đây.”",22,302,34,422,"left",x),a(qe,"00:0"+c0(_%6.667),614,302,21,113,"right")}else{T("HẺM   /   CORTEX     •   mai.h3",m0);const Y=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],S=c0(_*11)%106;c("#122630",0,39,56,284),Y.forEach((R,H)=>{const K=76+30*H;a("#567179",Vn(H+1),14,K,16),a([ut,m0,Dt,qe,Ie,Dt,ut,Ae][H],H===7?R.slice(0,S):R,77,K,19,483)}),c(Ie,77+Math.min(S,Y[7].length)*11.5,268,9,19),c("#18506a",0,319,640,31),a(Ae,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function j(_,W){const Y=[Dt,qe,Ie,m0,"#aa99ff","#f789ac"];T("TẦNG SỐ    /    "+(W?"MIX":"TRACKS"),Dt,"128 BPM    •    4/4");for(let S=0;S<(W?12:6);S++){const R=Y[S%6],H=_*128/60,K=.5+.5*xt((H+S*.23)*i0/(1+S%4));if(W){const te=23+S*50;for(let N=0;N<19;N++)c(N<K*9+6?N>12?Dt:R:"#183742",te,231-N*9,36,6);r("#224757",te+17,271,18),h(Ae,[[te+17,271],[te+17+14*Fe(S),271-14*xt(S)]],3),a(R,Vn(S+1),te+17,321,18,34,"center")}else{const te=65+S*43;c("#162737",13,te,613,39),c(R,13,te,5,39),a(R,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][S],29,te+25,15);for(let N=0;N<16;N++){const q=108+32*N,X=(N+2*S)%(S<3?4:3)===0||S>3&&N%7===1;if(c(X?R:"#2b3e54",q,te+4,29,30),X)for(let O=0;O<8;O++){const Q=1+11*Qn(Fe(O*34+S));c("#132133a0",q+O*3+3,te+19-Q,2,Q*2)}}c(Ae,108+32*(H%16),te-2,3,43)}}}function L(_,W,Y){if(W){T("MẠNG XÓM    /    HẺM 12",qe,"4   ONLINE");const K=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[te,[N,q]]of K.entries()){const X=te%2?215:23,O=57+te*60,Q=te%2?qe:Ie;c(te%2?"#3d3232":"#14393a",X,O,405,52),r(Q,X+24,O+26,13),a(Q,N,X+48,O+33,15),a(Ae,q,X+102,O+32,19,283,"left",x)}a(ut,"TÂN",24,332);for(let te=0;te<3;te++)r(Ie,91+te*15,326-3*Fe(_*4-te),4);return}const S=Y>.5;k(S?"#231853":"#226db2",S?"#ee8587":"#ffe7a3",0,197),r(S?"#ffeeca":"#ffdc69",451,94,42),S&&r("#493065",435,85,36);for(let K=0;K<3;K++){const te=c0((K*257+_*(6+K))%831)-167,N=64+K*28;c("#ffe1c6ae",te,N,151,12),c("#ffe1c6ae",te+26,N-12,79,12)}for(let K=0;K<3;K++)for(let te=0;te<80;te++){const N=129+24*K+8*c0(3*Fe(te*.15+K)+xt(te*.71));c(["#616594","#325678","#123d4e"][K],te*8,N,8,205-N)}k("#427f90","#0c263d",192,158);for(let K=0;K<79;K++)c(K%4?"#71c4b6":"#f9b57d",c0((K*393+_*9)%640),197+K*43%151,7+K%27,3);const R=208+c0(53*Fe(.35*_)),H=229+c0(3*Fe(2*_));for(const K of[-1,1])for(let te=0;te<3;te++)c("#50262f",R+K*(72-te*7)-(K<0?0:72),H+te*6,73-te*7,6);c("#be5132",R-13,H-34,24,34),c("#ee9361",R-7,H-47,16,14),h("#ffdf95",[[R-25,H-44],[R,H-67],[R+26,H-44]]),h(r0,[[R+6,H-16],[R+93,H-84],[R+126,H-79]],4),h(Ae,[[R+126,H-79],[R+141,H+16]],1),r(Dt,R+141,H+16,5),a(Ae,"BẾN VẮNG",22,36,23),a(Ae,"03   /   12",614,36,18,170,"right")}function B(_,W,Y,S){if(W){T("TẢI GPU    /    RACK 02",m0,"TÂN PHÚ TRUNG"),a(Ae,"GPU",23,77,18);for(let R=0;R<8;R++){const H=107+R*29,K=$0(Y*(1+.037*Fe(_+R)));a(Ie,Vn(R+1),23,H,17),A(R<6?Ie:qe,63,H-13,162,K,13),a(Ae,Math.round(100*K)+"%",288,H,17,56,"right")}M(329,73,281,182),E(m0,329,72,281,180,_,S),E(qe,329,72,281,180,_+2,Y*.73),a(Ae,Math.round(Y*100)+"%",333,307,41),a(m0,"LOAD",606,303,22,115,"right")}else{T("MẠNG XÓM   /   MESH",Ie,"H-3   ↔   CÁT LÁI");for(let K=-9;K<33;K++)h("#142c35",[[0,64+K*26],[640,K*26-240]],5),h("#1c3339",[[K*32,39],[193+K*32,350]],3);const R=K=>[K*640,192+83*Fe(K*6.1+1)+21*xt(K*9)];d("#357499",49,61,R),d("#18516d",46,61,R);const H=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];h(r0,H,10),h(Ie,H,4);for(let K=0;K<6;K++){const te=H[K],N=H[K+1],q=(_*.65+K*.27)%1;r(Ae,te[0]+(N[0]-te[0])*q,te[1]+(N[1]-te[1])*q,4)}for(const[K,[te,N]]of H.entries())r(r0,te,N,13),r(K%2?qe:Ie,te,N,7),a(Ae,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][K],te,N-20,16,90,"center");c(r0,22,299,234,37),a(Ie,"7 NODES   •   MESH",33,325,17)}}function D(_,W,Y){if(T("XƯỞNG MỞ    /    "+(W?"JOBS":"CAD   293"),qe),W)for(const[S,R]of h1.entries()){const H=$0(Y[R]),K=83+S*54;a(ut,Vn(S+1),20,K,18),a(Ae,v2[S],69,K,19,174),A(H===1?Ie:qe,246,K-12,240,H,13),a(H?Ie:ut,H?Math.round(H*100)+"%":"WAIT",609,K,18,101,"right")}else{M(8,41,640,320);for(let S=0;S<13;S++){const R=226-S*7,H=_*.32+S*.028;d(S===12?Ae:S%4?"#367784":m0,1.8,88,(K,te)=>{const N=te%8<4?122:148;return[281+xt(H+i0*K)*N,R+Fe(H+i0*K)*N*.51]}),w(S===12?Ae:qe,281,R-17,51,27,0,i0)}a(qe,"ROTOR",479,103,27),a(ut,"11 FINS",482,135,17),a(Ae,"Ø 458",482,167,19),h(qe,[[399,146],[430,182],[476,182]],2),a(ut,"ISO    /    Z+",24,328,16)}}function I(_,W){if(T("TUTOR    /    "+(W?"PHẢN HỒI":"HÌNH HỌC"),W?Ie:qe),W){const Y=[[106,138],[316,138],[525,138]];h(ut,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let S=0;S<3;S++){const R=(_*.18+S/3)%1,H=106+Math.min(419,Math.max(0,Math.min(R*1088,1088-R*1088-125))),K=138+Math.min(125,Math.max(0,Math.min(R*1088-419,1088-R*1088)));r(qe,H,K,7)}for(const[S,[R,H]]of Y.entries())r(r0,R,H,58),r(Ie,R,H,55,3),a(Ae,["SENSE","COMPARE","ACT"][S],R,H+7,18,94,"center");a(Ie,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{k("#502c58","#c86254",39,312),r("#ffb467",336,188,120);const Y=156+Fe(2*_)*42;h("#d6765d",[[282,197],[405,Y-23],[343,225]]),h("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),h("#733859",[[246,179],[303,146],[365,226]]),h("#fff1c1",[[243,191],[248,103],[299,187]]),h("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),h(Ae,[[301,221],[516,Y-41],[419,Y+57],[359,246]]),h("#eeb591",[[299,223],[518,Y-42],[359,245]]),a(Ae,"HẠC GIẤY",20,319,23),a(Ae,"08 / 12",618,319,19,180,"right")}}function F(_,W){T("QUỸ ĐẠO   /   "+(W?"TRACKING":"FLIGHT"),Dt);for(let R=0;R<82;R++)c(R%3?ut:Ae,R*31.71%640,42+(R*227+_*(8+R%18))%309,2,2);const Y=314+177*xt(_*.7),S=194+90*Fe(_*.7);for(let R=0;R<4;R++)w(R===2?Ie:"#27576a",314,194,89+44*R,44+23*R,0,i0);r("#4676ae",314,194,50),r("#192548",333,199,41),r(qe,314+133*xt(_),194+67*Fe(_),12),W?(h(Ie,[[0,S],[640,S]],1),h(Ie,[[Y,39],[Y,350]],1),r(Ae,Y,S,14,2),a(Ie,"X  "+c0(Y),22,304,18),a(Ie,"Y  "+c0(S),22,328,18)):(p.save(),p.translate(Y,S),p.rotate(Math.atan2(90*xt(.7*_),-177*Fe(.7*_))),h(Dt,[[-12,-5],[-44,0],[-12,6]]),h(Ae,[[-23,-17],[28,0],[-23,17],[-10,0]]),r(r0,3,0,5),p.restore(),a(Ae,"01",20,79,25),A(Dt,65,63,116,.72+.12*Fe(_),16))}function C(_,W,Y){k("#174346","#111525",0,f),p.save(),p.translate(376,189),p.rotate(-.41),p.scale(1,.79);for(let R=0;R<24;R++){const H=_*.071+R*.123,K=45+R*8;w(R%4?"#598987":"#dd985e",0,0,K,K,H,H+4.54),r(R%6?Ie:qe,K*xt(H),K*Fe(H),R%3?1:3)}p.restore(),T("HẺM / OS    4.7.1",Ie,Y?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),p.drawImage(l,467,110,155,71);const S=["Dispatch","Power","Mesh","Cortex","Files"];for(let R=0;R<5;R++){const H=74+R*56;c("#0c1e28",21,H-18,36,31),R?R===4?h(qe,[[27,H-10],[35,H-10],[38,H-7],[51,H-7],[51,H+6],[27,H+6]]):r(R===1?qe:Ie,39,H-2,9,2):h(Ie,[[30,H-10],[38,H-4],[30,H+3]],2),a(Ae,S[R],39,H+27,12,74,"center")}if(c("#07151bf2",99,77,352,214),c("#284048",99,77,352,31),c(qe,99,77,4,31),a(Ae,Y?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),a(ut,"×",431,100,18),a(Ae,Y?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",x),Y){a(Ie,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let R=0;R<72;R++){const H=3+27*Qn(Fe(R*43.7)*Fe(R*.18));c(R<72*(_%7)/7?qe:Ie,124+4*R,232-H,2.2,2*H)}}else a(Ie,"H-3    •    08 GPU",121,189,18),A(qe,122,216,252,W,18),a(Ae,Math.round(100*W)+"%",422,233,17,44,"right"),a(ut,"CÀ PHÊ NET    /    MÁY 03",122,267,14);c(r0,0,330,640,34),a(ut,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),a(Ie,"GPU   "+Math.round(100*W)+"%",621,352,15,179,"right")}function G(_,W){T("TÂN PHÚ TRUNG",Ie,"H-3"),a(Ae,"LOOP  01",320,119,41,580,"center");for(let Y=0;Y<2;Y++){const S=166+Y*309,R=Y?Dt:Ie,H=26+(Y?11:3)*W+.32*Fe(_*.51+Y)*W;r("#253844",S,312,116,20),w(R,S,312,116,116,Bo*.75,Bo*(.75+H/50*1.5));for(let K=0;K<31;K++){const te=Bo*(.75+K*.05);h(ut,[[S+94*xt(te),312+94*Fe(te)],[S+101*xt(te),312+101*Fe(te)]],2)}a(Ae,H.toFixed(1)+"°",S,328,46,186,"center"),a(R,Y?"RETURN":"FLOW",S,493,30,240,"center")}A(Ie,47,558,546,W,20),a(Ae,W>.01?"COOLANT   •   "+Math.round(100*W)+"%":"STANDBY",320,642,33,565,"center")}const Z=s<0?null:$i(e);function P(_,W){if(p.drawImage(Z,0,0),!W)return;const Y=s%2?"#ffc044":"#85f1cd";c("#112627",20,209,345,129);for(let H=0;H<10;H++)A(Y,31+H*30,231,23,W*10-H,40);a("#ffeac1",W===1?"DONE":Math.floor(W*100)+"%",30,328,31);const S=278-131*W,R=492+58*xt(_*1.9);c(Y,390,S,208,2),r(Y,R,S,6),r(Y,R,S,13,2)}const V=[U,z,j,L,B,D,I,F];function $(_=0,W={}){var S;const Y=$0(W.rack??W.supply??1);if(s>=0){P(_,$0((S=W.fab)==null?void 0:S[h1[s]]));return}if(c(r0,0,0,b,f),u){M(0,0,b,f);const R=W.net,H=e.endsWith("meter"),K=H?R==null?void 0:R.fiber:R==null?void 0:R.ready;if(T(H?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",K?Ie:qe,H?"TÂN   /   03":"VỆ TINH"),H){p.drawImage(l,475,51,138,63);const te=(R==null?void 0:R.repair)||0;d(qe,4,80,N=>[38+N*554,105+N*48+6*Fe(N*40+_)+(N>.48&&te<2?100:0)]),a(Ae,["LOS","BREAK  84m","TEST","LINK  OK"][te],32,310,54,572)}else{for(let te=0;te<4;te++)w(ut,164,194,36+te*29,36+te*29,0,i0);h(ut,[[39,194],[289,194]],2),h(ut,[[164,69],[164,319]],2);for(let te=0;te<7;te++)r(te?m0:Ie,40+(((R==null?void 0:R.pass)||0)*250+te*38)%250,100+(te*66+79)%183,te?5:11);a(qe,"MÂY  "+((R==null?void 0:R.number)||317),326,113,36),a(Ae,(R==null?void 0:R.path)||"Satellite",326,180,43),a(Ie,(R==null?void 0:R.status)||"TRACKING",326,226,22,289),a(ut,"AUTO  /  H-3",326,298,17),p.drawImage(l,481,258,138,63)}return}if(m?C(_,Y,W.home):v?G(_,Y):n%8===5?D(_,n>=8,W.fab||{}):n%8===3?L(_,n>=8,$0(W.night)):V[n%8](_,n>=8,Y,$0(W.supply??Y)),W.net&&(o||m)){const R=W.net;c(r0,b-227,f-31,227,31),a(R.ready?Ie:Dt,R.path.toUpperCase()+(R.ready?"   "+R.delay+" ms":"   LAN"),b-14,f-9,17,203,"right")}}return $(),{canvas:g,update:$,fullWidth:i}}const F0=new pe,Cs=e=>e===2?1:e===1?2:4;function x2(e,t){if(e.width<=t)return e;const o=document.createElement("canvas");o.width=t,o.height=Math.max(1,Math.round(t*e.height/e.width));const u=o.getContext("2d");return u.imageSmoothingQuality="high",u.drawImage(e,0,0,o.width,o.height),e.width=e.height=0,o}function y2(e,t){const o=new Map,u=[],m=[],v=[];let l,s,n,g=0,p,b,f,i;const y=(z,j)=>t.capture?1/0:z.coarse?j>736?2048:j>330?768:j>156?384:192:j>290?2048:j>125?768:j>50?384:192,x=(z,j,L)=>!z.tex||j>z.width&&L>z.width*.6&&(!z.model||z.tex.image.width<z.model.fullWidth);function c(z){var j,L;z.pending=null,z.tex&&(z.tex.dispose(),z.photo?(L=(j=z.tex.image).close)==null||L.call(j):z.tex.image.width=z.tex.image.height=0,g-=z.bytes,z.tex=z.model=null,z.slot.value=null)}function a(z,j,L,B=!1){z.tex=new ea(j),z.tex.anisotropy=4,z.width=L,z.slot.value=z.tex,z.photo=B,z.bytes=j.width*j.height*4,g+=z.bytes,z.updated=-1/0}async function r(z){if(typeof createImageBitmap=="function"){const L=await fetch(z);if(!L.ok)throw Error("Unavailable print");return createImageBitmap(await L.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const j=new Image;return j.decoding="async",j.src=z,await j.decode(),j}function h(z,j){var B;if(((B=z.pending)==null?void 0:B.width)>=j)return;const L={width:j};z.pending=L,r(m2(z.name,j)).then(D=>{var I;if(z.pending!==L){(I=D.close)==null||I.call(D);return}c(z),a(z,D,j,!0)}).catch(()=>{z.pending===L&&(z.pending=null,z.fallback=!0)})}function d(z,j){var D;const{name:L}=z;z.tex&&c(z),z.model=L.startsWith("nine-")?wi(L,j):b2(L,j);const B=((D=z.model)==null?void 0:D.canvas)??x2(e(L,j),j);a(z,B,j)}function w(z,j){if(z.model&&(z.updated===-1/0||l<z.updated||j<14&&l-z.updated>(j<4?.083:.204))){const{home:L}=z;z.updated=l,z.model.update(l,{...n,home:L})!==!1&&(z.tex.needsUpdate=!0)}}function k(z,j,L){const B=j+(j==="club-screenOS"&&L?"@home":"");o.has(B)||o.set(B,{name:j,home:L,slot:{value:null},last:-1});const D=o.get(B),I=!t.capture&&typeof Image<"u"&&Image.prototype.decode&&h2.has(j);D.baked=I,D.coarse=I&&!Bs.has(j),z.material.uniforms.print=D.slot;const F=z.geometry.parameters.width,C=new pe(0,0,1).applyQuaternion(z.quaternion);z.updateMatrix(),z.matrixAutoUpdate=!1,z.geometry.computeBoundingBox();const G=new an().copy(z.geometry.boundingBox).applyMatrix4(z.matrix).expandByScalar(.01);u.push({mesh:z,entry:D,span:F,forward:C,position:z.position,box:G}),z.onBeforeRender=(Z,P,V)=>{if(F0.subVectors(V.position,z.position),V!==f&&F0.dot(C)<0)return;const $=Math.max(.1,F0.length()),_=(V===f?i:null)??Z.domElement.height,W=F*_*V.projectionMatrix.elements[5]/(2*$),Y=D,S=y(Y,W);if(Y.last=s,x(Y,S,W)){if(Y.baked&&!Y.fallback){h(Y,S);return}p?Y.queued!==s?(Y.queued=s,Y.score=W,Y.wanted=S,m.push(Y)):W>Y.score&&(Y.score=W,Y.wanted=S):d(Y,S)}w(Y,$)}}function M(z,j,L){f=z,i=j;for(let B=0;B<u.length;B++){const{mesh:D,forward:I,position:F,box:C}=u[B];D.visible=F0.subVectors(z.position,F).dot(I)>=-.001&&!(L!=null&&L.hides(C))}}function A(z,j){if(v.length=0,!z)return;const L=p.domElement.height*j.projectionMatrix.elements[5]*.5,B=Math.sin(z.exit),D=Math.cos(z.exit),I=new Map;for(const{entry:F,span:C,forward:G,position:Z}of u){F0.set(z.x-Z.x,1.65-Z.y,z.z-Z.z);const P=F0.length();if(P>68||F0.dot(G)<-2.7||P>12&&B*F0.x+D*F0.z<P*.4-3.25)continue;const V=C*L/Math.max(1,P-1);if(V<(P<14?10:P<42?24:30))continue;const $=I.get(F);$?($.px=Math.max(V,$.px),$.dist=Math.min(P,$.dist)):I.set(F,{e:F,px:V,dist:P})}for(const F of I.values()){const{e:C,px:G,dist:Z}=F;C.berth=z,C.priority=G+(Z<14?180:0);const P=G<102?192:G<204?384:G<425?768:2048;F.width=Math.min(y(C,G),P),x(C,F.width,G)&&v.push(F)}v.sort((F,C)=>F.e.priority-C.e.priority)}function T(z,j,L,B,D){var C;if(s=z,l=j,n=L,f=null,p=t.capture?null:B,!p)return;const I=(C=t.body)==null?void 0:C.bike,F=I!=null&&I.sky&&(I.phase==="down"||I.phase==="dismount")?I.to:null;b!==F&&(b=F,A(F,D)),F&&I.phase==="dismount"&&(v.length=0)}function E(){var L;if(!m.length&&!v.length)return;m.length>1&&m.sort((B,D)=>D.score-B.score);const z=performance.now()+(t.tier===0?1.6:2.5);let j=0;for(let B=0;B<4;B++){let D,I;if(j<m.length)D=m[j++],I=D.wanted;else if(v.length){const F=v.pop();if(D=F.e,I=F.width,!x(D,I,F.px))continue;if(D.baked&&!D.fallback){h(D,I);continue}}else break;if(d(D,I),w(D,0),(L=p.initTexture)==null||L.call(p,D.tex),performance.now()>=z)break}m.length=0}function U(z=!1){if(z){m.length=v.length=0,b=p=null;for(const I of o.values())c(I),I.queued=-1;return}p&&E();const j=[14,32,60][t.tier]*1048576;if(g<=j)return;const L=s-Cs(t.tier),B=I=>b&&I.berth===b?I.priority:0,D=[...o.values()].filter(I=>I.tex&&I.last<=L).sort((I,F)=>B(I)-B(F)||I.last-F.last);for(const I of D)if(c(I),g<=j)break}return{bind:k,begin:T,face:M,trim:U}}function w2(e,t,o,u,m,v){const l=[[-1.145,[[-29.33,2.92,3],[-31.08,-.83,3],[-30.74,-.38,2],[-28.17,.46,1],[-30.47,-5.28,5],[-31.24,-8.37,4],[-31.67,-12.77,3],[-29.16,1.93,0],[-28.94,5.42,1]]],[-.53,[[155.32,221.1,1],[155.98,220.41,2],[159.52,216.92,5],[159.64,224.73,4],[158.97,225.15,3],[159.24,227.41,2],[159.12,232.54,3],[156.11,218.6,0],[157.53,221.68,0]]]],s=new e.ShaderMaterial({uniforms:{clock:u,sun:m,sunlight:v},side:e.DoubleSide,vertexShader:`attribute vec4 tint;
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
   }`});let n=31828;const g=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,{sin:p,cos:b,PI:f}=Math,i=[];for(const[y,x]of l){let w=function(A,T,E,U,z,j,L){const B=new e.Color(j),D=U*(L?.209:.357),I=p(E),F=b(E),C=c.length/3;for(let G=0;G<6;G++){const Z=G/5,P=Math.pow(Z,.77),V=D*(.019+p(f*P)**.67),$=L?.009*p(Z*f):Math.sin(P*f*.55)*U*z;for(let _=-1;_<=1;_++){const W=y+.004+$+Math.abs(_)*.147*V-.081*U*Z*Z,Y=U*(Z-.063*_*_);c.push(A+I*Y+V*_*F,W,T+F*Y-V*_*I);const S=.24+.76*P;if(a.push(B.r*S,B.g*S,B.b*S,d),r.push(_,P),_>-1&&G){const R=C+3*G+_+1;h.push(R-4,R-1,R,R-4,R,R-3)}}}};const c=[],a=[],r=[],h=[];let d=0;for(const[A,T,E]of x){d=g()*18;for(let U=0;U<E;U++){const z=U*2.4,j=.174*Math.sqrt(U),L=A+p(z)*j,B=T+b(z)*j;for(let D=0;D<7;D++){const I=.079+g()*.086;w(L,B,2.4*D+d+.24*g(),I,.21+.63*g(),[7574579,5733172,5794597,3296295,9547089][Math.floor(5*g())],!1)}}for(let U=0;U<8;U++)w(A+(g()-.5)*1.69,T+(g()-.5)*1.74,g()*f*2,.061+.093*g(),0,U%3?9987121:13928759,!0)}const k=new e.BufferGeometry;k.setAttribute("position",new e.Float32BufferAttribute(c,3)),k.setAttribute("tint",new e.Float32BufferAttribute(a,4)),k.setAttribute("uv",new e.Float32BufferAttribute(r,2)),k.setIndex(h),k.computeVertexNormals(),k.computeBoundingSphere(),k.boundingSphere.radius+=.24;const M=new e.Mesh(k,s);M.name="Lục bình",t.add(M),i.push(M)}return y=>{for(const x of i){const c=x.geometry.boundingSphere;x.visible=y.position.distanceToSquared(c.center)<(c.radius+35)**2}}}const B1=`
float rainClock(vec2 cell,float t,out float rate){
 float seed=hash21(cell);
 rate=1.26+.91*seed;
 return 13.*seed+t*rate;
}
vec2 rainSite(vec2 cell,float hit){
 vec2 seed=vec2(hash21(cell+hit),hash21(cell-5.7-hit));
 return .5+(seed-.5)*.49;
}
`,k2=`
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
`;function M2(e){const t=[];function o(u,m,v,l,s,n){const g=u%2?2.7:2.3;for(let p=Math.floor(l*g);p<Math.ceil(s*g);p++)for(let b=Math.floor(m*g);b<Math.ceil(v*g);b++){const f=(b+.5)/g,i=(p+.5)/g;f<m||f>=v||i<l||i>=s||n!=null&&n(f,i)||t.push(b,p,u)}}return e?(o(0,-34.1,-25.8,-7.2,19.45,(u,m)=>u>-28.21&&m>4.95&&m<14.28),o(1,-28.21,-25.8,4.95,14.28),o(1,-25.8,-21.16,4.9,14.28)):(o(2,154.5,160.46,212.74,235.32),o(3,139.32,154.5,213.85,231.25)),new Int16Array(t)}function z2(e,t,o,u){const m=o(t,"in vec3 glint;in float strength,trail;out vec4 col;void main(){col=vec4(glint,strength*4.*trail*(1.-trail));}",u+B1+Xo+k2,{depthTest:!0,transparent:!0,blending:uo});function v(n){const g=new Wn,p=M2(n);g.setAttribute("position",new ht([0,1,0,1,1,0,0,2,0,1,2,0,0,0,0,1,0,0],3)),g.setAttribute("impact",new l0(p,3)),g.instanceCount=p.length/3,g.boundingSphere=new on(n?new pe(-28,6,6):new pe(150,6,224),20);const b=new na(g,m);return b.name=n?"Cát Lái · rain":"Biên Hòa · rain",b.renderOrder=3,e.add(b),b}const l=v(!0),s=v(!1);return()=>{const{x:n,z:g}=t.eye.value,p=t.rain.value>.002;l.visible=p&&n<-5&&n>-50&&g>-25&&g<38,s.visible=p&&n>121&&n<179&&g>194&&g<254}}const P2=new an(new pe(-55.064,-1.151,-80),new pe(-25,-1.144,80)),S2=new an(new pe(154.5,-.531,203.5),new pe(164.5,-.529,240.5));function A2(e,t){const{x:o,y:u,z:m}=e.position;return u>10||u<=-.52?null:o<-17.2&&o>-40&&m>-19&&m<15.2&&t.intersectsBox(P2)?-1.145:o>135&&o<155&&m>211&&m<233&&t.intersectsBox(S2)?-.53:null}const j2=new an(new pe(-28.23,-.012,4.64),new pe(-25.4,.016,14.41)),I2=new an(new pe(-25.6,-.012,-19),new pe(-13,.016,21)),T2=new an(new pe(135,-.012,207),new pe(154.52,.016,238));function L2(e,t){return t===null?!1:t<-1?e.intersectsBox(j2)||e.intersectsBox(I2):e.intersectsBox(T2)}function F2(e,t,o){return Math.min([.19,.235,.28][o],Math.sqrt([48e3,96e3,147456][o]/(e*t)))}function q2(e,t,o,u){const m=new Wn;m.setAttribute("position",new ht([0,0,0,1,0,0],3));const v=o(t,`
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
  }`,{depthTest:!0,transparent:!0,blending:uo}),l=new na(m,v);return l.name="Skyway · rain",l.frustumCulled=!1,l.renderOrder=3,e.add(l),()=>(l.visible=t.rain.value>.002&&t.eye.value.y>15,l.visible&&(m.instanceCount=t.quality.value>1.5?8192:t.quality.value>.5?5376:3072),l.visible)}function R2(e,t,o,u,m){const v=new Rt;v.name="Street rain and bathroom plumbing",e.add(v);function l(y,x){const c=[];for(let h=0;h<y;h++){let d,w,k=u();if(x){let M=u()*6.2832,A=Math.sqrt(u())*.119;d=A*Math.cos(M),w=A*Math.sin(M)}else h%3===0?(d=3+u()*27,w=-24.07-u()*16):(d=15.45+u()*3.52,w=-14.89+u()*29.73);c.push(d,k,w,d,k,w)}if(!x)for(const h of gr)for(let d=0;d<184;d++){const w=d<108?0:1,k=-(d+.5)/184;c.push(w,k,h,w,k,h)}const a=new Bt;a.setAttribute("position",new ht(c,3));const r=new na(a,o(t,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",m+`uniform float rain,shower;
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
     p+=vec3(-.006,.092+.107*size,.002)*tip;
     strength=rain*(.086+.18*size)*smoothstep(.3,1.7,d)*(1.-smoothstep(3.,16.,d));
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
       p=vec3(mix(${vr},${Oa},u),${Ea}-age*(V+4.905*age),position.z);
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
   }`,{depthTest:!0,transparent:!0,blending:uo}));return r.frustumCulled=!1,r.renderOrder=3,v.add(r),r}const s=l(7100,!1),n=l(1220,!0),g=new Bt,p=[];for(let y=0;y<72;y++)p.push(u(),u(),u());g.setAttribute("position",new ht(p,3));const b=new As(g,o(t,`in float alpha;in vec3 tint;out vec4 col;void main(){
   vec2 p=gl_PointCoord-.5;
   float r=dot(p,p);
   col=vec4(tint,alpha*(1.-smoothstep(.0,.245,r)));
  }`,`uniform float time,night,rain;out float alpha;out vec3 tint;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   float pulse=.5+.5*sin(5.2*h-3.2*time);
   vec3 pos=vec3(${Vo.join(",")})+vec3(.149*cos(a)*position.x+h*h*(.16+.155*rain),
     .033+h*(.86+.14*pulse),.14*sin(a)*position.x+.065*sin(time*2.+a+h*3.2)+h*.109*cos(time*2.3+h));
   tint=mix(vec3(.88,.82,.71),vec3(1.,.54,.32),night);
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.066*(.69+.7*pulse)*(1.-h)*smoothstep(0.,.1,h)*smoothstep(.15,.77,gl_Position.w);
   alpha*=1.-smoothstep(4.,9.,gl_Position.w);
  }`,{depthTest:!0,transparent:!0,blending:uo}));b.frustumCulled=!1,b.renderOrder=3,v.add(b);const f=z2(v,t,o,m),i=q2(v,t,o,m);return{group:v,update(){f();const y=i();s.visible=t.rain.value>.002&&!y,n.visible=t.shower.value>.01}}}function N2(e=[]){const t=new Ce,o=new pe,u=new pe,m=new pe,v=new pe,l={metres:6,halfSpan:0,strength:0,subject:null};let s=null,n,g=6,p=0,b=null,f=0,i=0,y=0,x=0;function c(a,r,h,d){const{mesh:w,rig:k}=a;if(!w.visible||a.low)return;const M=w.position;if((M.x-r.position.x)**2+(M.z-r.position.z)**2>12.25)return;w.updateWorldMatrix(!0,!1),t.multiplyMatrices(w.matrixWorld,k[2]).premultiply(r.matrixWorldInverse),u.set(-.031,.103,-.0899).applyMatrix4(t),m.set(.031,.103,-.0899).applyMatrix4(t),o.addVectors(u,m).multiplyScalar(.5);const T=-o.z;if(T<.26||T>(h?3.45:1.9))return;const E=t.elements;if(o.x*E[8]+o.y*E[9]+o.z*E[10]<.06*T)return;const U=r.projectionMatrix.elements,z=o.x*U[0]/T,j=o.y*U[5]/T,L=Math.hypot(z,j);if(h?Math.abs(z)>.84||Math.abs(j)>.82:L>d)return;const B=L+.07*T-(a===b?.11:0)-(h?2:0);if(B>=n)return;v.copy(u).lerp(m,.5).applyMatrix4(r.matrixWorld);const D=r.position;for(const I of e){const F=I.acrossX?"z":"x",C=I.acrossX?"x":"z",G=(I.plane-D[F])/(v[F]-D[F]);if(!(G>0&&G<1))continue;const Z=D[C]+G*(v[C]-D[C]),P=D.y+G*(v.y-D.y);if(Z>I.lo&&Z<I.hi&&P>I.bottom&&P<I.top)return}n=B,s=a,g=T,p=.5*Math.abs(u.z-m.z)+.013}return function(r,h,d,w,k,M,A){var E;if(s=null,n=1/0,A){const U=(w==null?void 0:w.talking)??-1,z=((w==null?void 0:w.speed)??0)<.3;if(U>0&&h[U]&&c(h[U],r,!0,.4),z&&!s){for(let j=1;j<h.length;j++){const L=h[j];c(L,r,!1,b===L?.39:.3)}for(const j of d)j.actor&&c(j.actor,r,!!j.talking,b===j.actor?.39:.3)}}if((M||l.strength<.12)&&(x=0),s){if(b!==s&&!M&&l.strength>=.12){const U=Math.abs(1/l.metres-1/g);f=1/l.metres,i=l.halfSpan,x=U<.025?0:.14+.12*Math.min(1,U/.72),y=0}if(x&&(y+=k)<x){const U=y/x,z=U*U*U*(10+U*(6*U-15));l.metres=1/(f+(1/g-f)*z),l.halfSpan=i+(p-i)*z}else x=0,l.metres=g,l.halfSpan=p}const T=s?1:0;return!A||M?l.strength=T:l.strength+=(T-l.strength)*-Math.expm1(-k*(s?7:17)),l.strength<.002&&!s&&(l.strength=0),(s||l.strength===0)&&(b=s),l.subject=((E=s==null?void 0:s.mesh)==null?void 0:E.name)??null,l}}function D2(e,t,o,u=.024){const m=.5*u*e;return m*m*t/(2*u*o*Math.max(.05,t-m))}const Ya=`// Distances in metres. Blur radius is positive behind both eyes, negative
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
`,V2={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1],enamel:[12,"19504f",.22],opal:[10,"a77541",.1,2],pilot:[10,"238575",0,2]};function B2(){const e=new f1;e.moveTo(0,66).lineTo(19,80).lineTo(32,80).lineTo(32,13).lineTo(47,13).lineTo(47,0).lineTo(0,0).lineTo(0,13).lineTo(16,13).lineTo(16,60).lineTo(0,50).closePath();const t=new f1;t.moveTo(56,55).bezierCurveTo(57,91,112,89,112,57).bezierCurveTo(112,39,92,31,76,14).lineTo(112,14).lineTo(112,0).lineTo(56,0).lineTo(56,13).bezierCurveTo(77,36,96,44,96,57).bezierCurveTo(96,71,73,72,71,55).closePath();const o=new f1;o.moveTo(125,0).lineTo(125,80).lineTo(153,80).bezierCurveTo(184,80,190,53,171,42).bezierCurveTo(194,33,185,0,155,0).closePath();for(const u of[14,48]){const m=new Fi;m.moveTo(141,u).lineTo(155,u).bezierCurveTo(170,u,170,u+18,155,u+18).lineTo(141,u+18).closePath(),o.holes.push(m)}return[e,t,o]}function C2(e,t){const o=[],u=[];let m=0,v=0,l=0;const{w:s,h:n,finish:g,kind:p}=e,b=s/2,f=p==="roller",i=p==="frosted",y=p==="panel",x=p==="bamboo",c=e.axis==="x"?-Math.PI/2:0;function a(z,j,L,B,D){z.translate(L,B,D).rotateY(c).translate(e.x,e.y,e.z);const I=.92+.13*(.5+.5*Math.sin(1.82*m));o.push({g:z,o:{},mat:V2[j],gain:I}),m+=z.attributes.position.count}function r(z,j,L,B,D,I,F,C=0){const G=new gt(D,I,F);C&&G.rotateX(C),a(G,z,j,L,B)}function h(z,j,L,B,D,I,F="n",C=8){const G=new Ke(D,D,I,C);F==="n"&&G.rotateX(Math.PI/2),F==="u"&&G.rotateZ(Math.PI/2),a(G,z,j,L,B)}function d(z){l=z,v=m}function w(){u.push({leaf:l,first:3*v,last:3*m})}r(f?"dark":"metal",0,n-.036,0,s+.065,.078,f?.198:.118);for(const z of[-1,1]){const j=z*(b+.008);r("dark",j,n*.5,0,.031,n,.081),r(i?"silver":x?"wood":g,j,n*.5,0,.023,n,.097),r("dark",0,n-.08,z*.037,s,.015,.022),f&&r("metal",j,n-.126,0,.062,.21,.163)}if(f){d(0);const z=Math.ceil((n-.101)/.097),j=(n-.101)/z;for(let L=0;L<z;L++){const B=.095+j*(L+.5);r(L===4||L===5?"cream":L===6?"rust":g,0,B,0,s-.018,j+.001,.034,.082),r(L%9===7?"rust":"metal",0,B-j*.406,0,s-.025,.014,.052);for(const I of[-1,1])if(L%4===1&&h("dark",I*(b-.043),B,0,.008,.048,"n",6),L>z-6&&L<z-2)for(let F=1;F<14;F++)r("dark",I*b*(F-.083)/14,B,0,b/18,.021,.041)}r("metal",0,.071,0,s-.012,.087,.084),r("rubber",0,.019,0,s-.022,.031,.042),h("brass",0,.073,0,.034,.108,"n",12);for(const L of[-1,1]){for(const B of[-.36,.36]){for(const D of[-1,1])h("rust",B+.09*D,.079,.059*L,.013,.048);h("silver",B,.079,.083*L,.014,.202,"u")}r("rubber",0,.073,L*.055,.022,.004,.007)}w()}else for(const z of x?[1]:[-1,1]){d(z);const j=x?s-.019:b-.013,L=x?0:z*(b*.5+.002),B=i?z*.038:0,D=i?"silver":x?"wood":p==="gate"?"dark":g;if(p==="gate"){for(let F=1;F<=13;F++){const C=L+j*(F/14-.5);r(F%4?"metal":"rust",C,n*.5,0,.024,n-.131,.025),r("ochre",C,n-.237,0,.032,.163,.036)}for(const F of[.22,.9,1.12,n-.33])r(g,L,F,0,j,.06,.051);r("metal",L,1,0,j,.165,.029);for(let F=0;F<10;F++)r(F%2?"dark":"ochre",L+j*((F+.5)/10-.5),1,0,j*.097,.154,.036)}else if(i){r("frosted",L,n*.5,B,j-.05,n-.099,.017);for(let F=1;F<=12;F++)r("frosted",L+j*(F/13-.5),n*.5,B,.009,n-.103,.024);for(let F=0;F<3;F++)r("cream",L,1.31+.043*F,B,j-.028,.018,.027)}else if(x){r("wood",L,n/2,0,j-.022,n-.045,.019);const F=j/19;for(let C=0;C<19;C++){const G=L+F*(C-9);r("wood",G,.567,0,F-.003,1.03,.031),r("wood",G,1.681,0,.023,n-1.18,.034),C%2===1&&r("mint",G,1.54,0,.032,.195,.037)}for(const C of[.157,.902,1.094,1.492,1.586,2.08])r("wood",L,C,0,j,.047,.044);for(let C=0;C<15;C++)r("wood",L,1.198+C*.069,0,j-.045,.046,.03,.397);if(e.id==="flat"){for(const V of[-1,1])r("dark",V*.129,1.628,.029,.032,.114,.014),r("brass",V*.737,1.657,.026,.01,1.111,.012),r("brass",V*.737,.568,.019,.01,.943,.01);r("brass",0,1.628,.04,.331,.164,.01),r("enamel",0,1.628,.046,.321,.154,.004);for(const V of[-1,1])r("brass",0,1.628+V*.064,.049,.289,.0028,.002),r("brass",V*.145,1.628,.049,.0028,.13,.002),h("brass",V*.127,1.628,.05,.006,.005,"n",12),r("dark",V*.127,1.628,.0529,.007,.0014,.001);const C=B2(),G=new Ti(C,{depth:3,bevelThickness:.9,bevelSize:1.2,bevelSegments:1,curveSegments:5});a(G.scale(.001,.001,.001),"brass",-.092,1.588,.048);const Z=new Li(C,5);a(Z.scale(.001,.001,.001),"opal",-.092,1.588,.052);const P=b-.165;r("brass",P,1.31,.034,.131,.199,.025),r("dark",P,1.31,.05,.121,.189,.009),r("pilot",P,1.365,.055,.069,.006,.002);for(const V of[.018,.026,.034])a(new S0(V,.0016,4,16,Math.PI*1.36).rotateZ(-.56),"silver",P,1.295,.056);h("pilot",P,1.295,.056,.006,.002,"n",12)}}else{r(y?"wood":g,L,n/2,0,j-.025,n-.056,.039);for(const F of[-1,1]){const C=F*.026,G=y?"wood":"metal";r(g,L,.588,C,j-.106,.914,.021),r(g,L,(n+1.059)/2,C,j-.106,n-1.25,.02);for(const Z of[.135,1.041,n-.112])r(G,L,Z,F*.038,j-.069,.032,.018);y||r("cream",L,1.197,F*.038,j-.056,.067,.012),r("dark",L,n-.526,F*.04,j*.71,.548,.014);for(let Z=0;Z<8;Z++)r(Z===6&&!y?"rust":g,L,n-.743+Z*.064,F*.056,j*.697,.045,.021,.423*F);for(let Z=0;Z<3;Z++)r("metal",L+(Z-1)*j*.24,.616,F*.036,.015,.707,.013);for(const Z of[-1,1])for(const P of[.18,.993,n-.155])h("brass",L+Z*(j*.5-.091),P,F*.038,.008,.011,"n",6)}}for(const F of[-1,1])r(D,L+F*(j/2-.021),n/2,B,.042,n-.025,i?.03:.075),r(D,L,F<0?.061:n-.049,B,j,.076,i?.036:.076);const I=i?L-j*.5+.061:sa(e,z,0);if(!i||z===-1)for(const F of[-1,1]){const C=i?"silver":"brass";r("dark",I,1.036,B+F*.04,.059,.372,.016);for(const G of[.9,1.175])h(C,I,G,B+F*.065,.016,.052);h(C,I,Mn.height,B+F*Mn.depth,Mn.radius,Mn.length,"v",10),i||h("brass",I,.805,F*.044,.022,.019,"n",12)}w()}const[[,k]]=H0({parts:o}),M=k.attributes.position,A=M.array.slice();M.setUsage(yt),k.boundingSphere=new on(new pe(e.x,e.y+n/2,e.z),Math.hypot(s*(x?1.53:1.04),n*.55));const T=new Ve(k,t);T.name="Door • "+e.name;let E=-1;function U(z){if(z===E)return!1;E=z;const j=f?1:e.axis==="x"?2:0;for(const{leaf:L,first:B,last:D}of u){const I=D1(e,L,z);for(let F=B+j;F<D;F+=3)M.array[F]=f?Math.min(A[F]+I,e.y+n-.024):A[F]+I}return M.clearUpdateRanges(),M.addUpdateRange(u[0].first,M.array.length-u[0].first),M.needsUpdate=!0,z===0||z===1}return U(1),{mesh:T,move:U}}function U2(e,t){const o=vn.map(m=>C2(m,t)),u=new Rt;u.name="Shutters and gates";for(const{mesh:m}of o)u.add(m);return e.add(u),function(v){var s;let l=!1;for(let n=0;n<o.length;n++)o[n].move(((s=v==null?void 0:v.list[n])==null?void 0:s.f)??1)&&(l=!0);return l}}function E2(e,t){const o=new Wn().copy(new nn(.315,.315));let u=[];for(let l of[-1,1])for(let s=0;s<5;s++)u.push(21.43+s*1.11,2.524,-10+l*2.693);o.setAttribute("centre",new l0(new Float32Array(u),3)),o.instanceCount=10;const m=new Ve(o,new wt({uniforms:t,side:P0,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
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
  gl_FragColor=vec4(x,1.);}`}));m.frustumCulled=!1,e.add(m);const v=new t1(new Ke(.092,.092,2.39,20),new wt({uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let l=0;l<2;l++)v.setMatrixAt(l,new Ce().makeTranslation(26.84,1.705,-10+(l?-.677:.677)));e.add(v)}const O2={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function H2(e,t){const o=[],u=[],m=Math.PI;let v=0;function l(d,w){w.translate(Ha,0,0),o.push({g:w,o:{},mat:O2[d],gain:.932+.061*Math.cos(v)}),v+=w.attributes.position.count}function s(d,w,k,M,A,T,E,U=0,z=0,j=0){const L=new gt(A,T,E);(U||z||j)&&L.applyMatrix4(new Ce().makeRotationFromEuler(new Yt(U,z,j))),l(d,L.translate(w,k,M))}function n(d,w,k,M,A=7){const T=new pe(...k).sub(new pe(...w)),E=new Ke(M,M,T.length(),A);E.applyQuaternion(new Zt().setFromUnitVectors(new pe(0,1,0),T.normalize())),l(d,E.translate(...w.map((U,z)=>(U+k[z])*.5)))}function g(d,w,k,M,A,T,E=!1){const U=new S0(A,T,4,16);E&&U.rotateY(m/2),l(d,U.translate(w,k,M))}s("black",0,1.043,0,2.042,.276,8.379),s("blue",0,1.189,0,2.264,.143,8.611),s("cream",0,1.255,0,2.299,.053,8.61),s("black",0,.712,0,1.652,.592,2.419),s("oxblood",0,2.172,-1.597,1.686,1.831,5.105),s("cream",0,2.056,-1.615,1.714,.202,5.115),s("metal",0,3.106,-1.611,1.771,.109,5.236),s("black",0,3.181,-.311,.55,.116,.511),n("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),n("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const d of[-3.282,-1.956]){n("black",[0,3.132,d],[0,3.199,d],.571,16);for(let w=-6;w<=6;w++)s("metal",w*.079,3.205,d,.029,.042,2*Math.sqrt(.296-(w*.079)**2))}s("red",0,2.421,2.143,2.107,2.309,2.361),s("metal",0,3.604,2.166,2.236,.116,2.688),s("cream",0,2.05,2.141,2.144,.217,2.395),s("red",0,1.854,3.735,2.005,1.151,.923),s("cream",0,2.384,3.756,2.026,.093,.936),s("red",0,3.629,3.401,2.281,.061,.404,-.116),s("black",0,2.995,3.355,1.914,.881,.08);for(const d of[-1,1]){s("glass",d*.473,2.997,3.401,.864,.789,.025),s("black",d*1.075,2.994,2.437,.067,.908,1.363),s("glass",d*1.118,2.995,2.437,.033,.804,1.261),s("silver",d*1.136,2.987,2.477,.026,.828,.047),s("metal",d*1.084,2.417,1.384,.094,1.989,.638),s("blue",d*1.147,2.418,1.384,.037,1.947,.574),s("glass",d*1.172,2.965,1.384,.023,.819,.453),n("silver",[d*1.178,2.163,1.538],[d*1.178,2.163,1.296],.019),n("black",[d*.799,2.574,3.432],[d*.32,3.124,3.432],.016),n("metal",[d*.194,2.971,3.434],[d*.548,3.349,3.434],.017),n("cream",[d*.805,3.636,2.69],[d*.805,3.712,2.69],.061),n("brass",[d*.805,3.736,2.526],[d*.805,3.736,2.996],.052),n("black",[d*.805,3.736,2.996],[d*.805,3.736,3.081],.093),s("cream",d*.471,1.859,4.209,1.043,.172,.029,0,0,d*.376),s("cream",1.013*d,2.045,3.755,.035,.212,.913);const w=.692*d;n("black",[w,2.146,4.18],[w,2.146,4.288],.138,12),g("silver",w,2.146,4.296,.132,.021),n("lamp",[w,2.146,4.284],[w,2.146,4.303],.113,12),n("black",[w,1.658,4.212],[w,1.658,4.271],.068,10),n("marker",[w,1.658,4.261],[w,1.658,4.274],.049,10),n("marker",[w,2.774,-4.219],[w,2.774,-4.134],.084,10);for(let M=0;M<5;M++){const A=.457-M*.998;s("metal",d*.864,2.588,A,.046,.764,.904),s("black",d*.897,2.588,A,.022,.671,.824),s("red",d*.866,1.632,A,.056,.537,.906);for(let T=0;T<7;T++)s(T===1?"rust":"blue",d*.921,2.319+.091*T,A,.064,.035,.785,0,0,.28*d);s("silver",d*.899,1.823,A,.023,.031,.21)}for(let M=0;M<7;M++){const A=.823-.802*M;n("metal",[1.095*d,1.263,A],[1.095*d,2.105,A],.019),n("rust",[1.095*d,1.27,A],[1.095*d,1.407,A],.047)}n("yellow",[d*1.095,2.105,-4.067],[d*1.095,2.105,.839],.026);for(let M=0;M<4;M++)s("silver",d*1.134,.518+M*.201,1.396,.127,.047,.534);n("yellow",[d*1.185,1.154,1.829],[d*1.185,2.396,1.829],.022),n("rust",[d*.89,.671,-1.051],[d*.89,.671,1.05],.155,10),s("red",0,.856,d*4.206,2.164,.589,.174),s("black",0,.529,d*4.259,1.917,.182,.099),s("black",0,.785,d*4.484,.324,.35,.453),s("rust",0,.782,d*4.669,.42,.29,.129);for(let M=-4;M<=4;M++)s(M%2?"yellow":"black",M*.226,.661,d*4.311,.222,.19,.037,0,0,-.482);for(const M of[-1,1])n("black",[M*.698,.965,d*4.27],[M*.698,.965,d*4.511],.088),n("metal",[M*.698,.965,d*4.506],[M*.698,.965,d*4.57],.15,10),n("rubber",[M*.392,.939,d*4.26],[M*.346,.536,d*4.497],.027),n("brass",[M*.346,.526,d*4.497],[M*.386,.484,d*4.468],.038);const k=d*2.537;s("metal",0,.8,k,1.673,.248,2.286);for(const M of[-1,1]){s("metal",M*.94,.621,k,.145,.232,1.751);for(let A=0;A<4;A++)s("rust",M*.951,.711+A*.063,k,.174,.037,.726-A*.097);s("metal",M*.929,.848,k,.212,.097,.434)}}s("black",0,2.108,4.242,.778,.323,.061);for(const d of[-1,1]){const w=d*.139;for(const k of[1.99,2.225])s("cream",w,k,4.282,.18,.033,.026);s("cream",w+.085,2.107,4.283,.032,.238,.024),d<0?s("cream",w-.085,2.107,4.283,.032,.238,.024):s("cream",w,2.107,4.283,.181,.028,.022)}const p=.397,b=.219+p;for(const d of[-3.319,-1.755,1.755,3.319]){const w=v*3;n("black",[-.718,b,d],[.718,b,d],.087,8);for(const k of[-1,1]){n("black",[.465*k,b,d],[.654*k,b,d],p,16),g("silver",k*.604,b,d,.368,.032,!0),n("rust",[.652*k,b,d],[.745*k,b,d],.148,9);for(let M=0;M<8;M++){const A=M*m/4;n("metal",[k*.691,b+.134*Math.sin(A),d+.134*Math.cos(A)],[k*.691,b+.344*Math.sin(A),d+.344*Math.cos(A)],.033,5)}s("yellow",.716*k,b+.276,d,.022,.094,.062)}u.push({first:w,last:v*3,z:d})}const[[,f]]=H0({parts:o}),i=f.attributes.position,y=f.attributes.normal,x=i.array.slice(),c=y.array.slice();i.setUsage(yt),y.setUsage(yt),f.boundingSphere=new on(new pe(Ha,1.92,0),5.38);const a=new Ve(f,t);a.name="Hẻm Tàu • 03",e.add(a);let r=NaN;function h(d,w){const{z:k}=br(d);if(r===k)return;const M=(k+33.81)/p,A=Math.cos(M),T=Math.sin(M);for(let E=2;E<u[0].first;E+=3)i.array[E]=x[E]+k;for(const E of u)for(let U=E.first+1;U<E.last;U+=3){const z=x[U]-b,j=x[U+1]-E.z;i.array[U]=b+A*z-T*j,i.array[U+1]=k+E.z+A*j+T*z,y.array[U]=A*c[U]-T*c[U+1],y.array[U+1]=A*c[U+1]+T*c[U]}y.clearUpdateRanges(),y.addUpdateRange(u[0].first,y.array.length-u[0].first),i.needsUpdate=y.needsUpdate=!0,f.boundingSphere.center.z=k,r=k}return h(0),h}function _2(e,t){const o=new Rt;o.name="M1 • suburban express",e.add(o),o.position.z=Ls;let u;function m(){const v=[];function l(p,b,f,i,y){v.push({g:b.translate(f,i,y),mat:en[p],gain:.98,o:{}})}const s=(p,b,f,i,y,x,c)=>l(p,new gt(y,x,c),b,f,i),n=(p,b,f,i,y,x=.025)=>l(p,new Ke(x,x,y,8),b,f,i),g=p=>{const[[,b]]=H0({parts:v}),f=b.attributes.params;for(let y=0;y<f.count;y++)f.setX(y,-3);const i=new Ve(b,t);return i.name=p,o.add(i),v.length=0,i};s("rubber",0,-.084,0,15.55,.15,2.95),s("cream",0,2.713,0,15.56,.139,2.96),s("bluePaint",0,2.917,0,14.72,.31,2.55);for(const p of[-1,1]){s("midnight",p*7.705,1.33,0,.125,2.69,2.91),s("black",p*7.705,-.294,0,.107,.473,2.84),s("ivory",p*7.79,1.26,0,.049,2.46,2.42),s("midnight",p*7.83,1.6,0,.04,1.19,2.25),s("led",p*7.866,.52,.825,.015,.158,.364),s("alarm",p*7.866,.52,-.825,.015,.123,.264),s("led",0,2.605,p*.897,14.83,.046,.132),s("metal",0,2.413,p*.728,14.77,.051,.048);for(let b=-9;b<=9;b++){const f=b*.741;n("black",f,2.307,p*.728,.219,.012),l("mustard",new S0(.089,.015,6,14),f,2.091,p*.728)}for(const b of[-1,1]){const f=b*1.441;s("ivory",p*4.382,.444,f,6.654,.896,.087),s("bluePaint",p*4.382,.598,f-.061*b,6.647,.247,.069),s("yellow",p*4.382,.824,f-.061*b,6.647,.032,.067),s("bluePaint",p*4.382,.598,f+.061*b,6.647,.247,.069),s("ivory",p*4.382,2.375,f,6.654,.624,.087),s("midnight",p*4.377,2.144,f,6.639,.178,.109);for(let i=0;i<4;i++){const y=p*(1.17+i*2.132);s("midnight",y,1.494,f,.233,1.258,.113),s("metal",y,1.487,f,.073,1.256,.126)}s("bluePaint",p*4.33,.49,b*1.092,5.85,.144,.505),s("bluePaint",p*4.33,.72,b*1.322,5.85,.463,.113);for(let i=0;i<9;i++)s("black",p*(1.731+.647*i),.57,b*1.092,.016,.011,.504);for(const i of[1.169,3.445,6.912])n("metal",p*i,1.364,b*.796,2.628);for(const i of[5.14,6.38])l("black",new Ke(.372,.372,.138,20).rotateX(Math.PI/2),p*i,-.478,b*.72)}}s("midnight",0,1.31,1.44,2.135,2.631,.091),s("midnight",0,2.45,-1.44,2.19,.413,.094),s("led",0,2.414,-1.38,1.18,.055,.013),s("led",0,2.414,-1.5,1.18,.055,.013),g("M1 · body"),u=[-1,1].map(p=>{s("metal",0,.361,0,1.044,.722,.062),s("bluePaint",0,.481,0,1.044,.19,.073),s("metal",0,2.14,0,1.044,.222,.062);for(const b of[-1,1])s("metal",b*.478,1.416,0,.087,1.502,.069),s("rubber",b*.438,1.397,0,.031,1.346,.074),s("mustard",b*.505,1.073,0,.03,2.052,.076);return s("rubber",0,2.01,0,.856,.051,.073),s("rubber",0,.734,0,.856,.046,.073),g("M1 · sliding door "+p)})}return(v,l)=>{if(o.visible=!!v||l.z>180,!o.visible)return;u||m(),o.position.x=(v==null?void 0:v.x)??Fs(l).x;const s=.529+.989*((v==null?void 0:v.open)??0);u[0].position.set(-s,0,-1.33),u[1].position.set(s,0,-1.33)}}const G2={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},io=.646,C1=.636,xn=(...e)=>new pe(...e),V0=(e,t,o)=>{const u=Math.min(1,Math.max(0,(o-e)/(t-e)));return u*u*(3-2*u)};function W2(){const e=[],t=[];let o=0;function u(b,f,i,y,x){b.translate(i,y,x),e.push({g:b,mat:G2[f],gain:1,o:{}}),o+=b.attributes.position.count*3}function m(b,f,i,y,x,c,a){u(new gt(x,c,a),b,f,i,y)}function v(b,f,i,y,x,c,a=!1,r=12){const h=new Ke(x,x,c,r);a&&h.rotateZ(Math.PI/2),u(h,b,f,i,y)}function l(b){const f=o,i=new Ce;return b(),t.push({start:f,end:o,m:i}),i}const s=ki.map((b,f)=>{const i=f%2?"orange":"yellow",y=l(()=>{v("iron",0,-.098,0,.179,.188),m(i,0,-.013,0,.284,.184,.213),v("wire",0,0,0,.14,.324,!0,18);for(const h of[-1,1])v("silver",h*.162,0,0,.103,.038,!0)}),x=[io,C1].map((h,d)=>l(()=>{m(i,0,h/2,0,.144,h,.118),m("iron",0,h*.518,-.067,.099,h*.639,.022),v("wire",-.084,h*.516,.017,.018,h*.839,!1,7),v("silver",.094,h*.509,0,.022,h*.712,!1,7),v("brass",.094,h*.647,0,.028,h*.215);for(const w of[.135,h-.139])m("wire",0,w,0,.218,.03,.129);v("iron",0,h,0,d?.099:.128,.206,!0,16);for(const w of[-1,1])v(i,w*.113,h,0,d?.073:.109,.033,!0),v("silver",w*.133,h,0,.049,.021,!0),v("wire",w*.149,h,0,.022,.013,!0,6)})),c=l(()=>{v("iron",0,-.088,0,.076,.114),v("silver",0,-.143,0,.069,.066),m("wire",0,-.183,0,.234,.064,.143),m("led",0,-.182,.073,.057,.014,.006),m("led",0,-.182,-.073,.057,.014,.006)}),a=[-1,1].map(h=>l(()=>{m("silver",0,-.238,0,.026,.105,.059),m("brass",-h*.01,-.28,0,.02,.023,.059)})),r=l(()=>{m("wire",0,0,0,.138,.025,.133),m("silver",0,.014,0,.103,.006,.092);for(const h of[-1,1])m("brass",0,0,h*.066,.104,.012,.007)});return{cell:b,base:y,links:x,wrist:c,fingers:a,die:r}}),n=[-1,1].map(b=>l(()=>{m("face",0,1.2,0,.104,2.388,.937);for(const f of[-1,1]){m("enamel",f*.052,.626,0,.028,.952,.81),m("wire",f*.052,1.794,0,.031,.744,.805);for(let i=0;i<8;i++)m("iron",f*.075,1.51+i*.082,0,.032,.047,.769);m("chalk",f*.057,1.27,0,.024,.089,.942),m("wire",f*.081,1.269,0,.027,.021,.941);for(let i=0;i<8;i++)m(i%2?"yellow":"wire",f*.057,.12,(i-3.5)*.111,.03,.087,.111);m("brass",f*.087,.911,-b*.337,.038,.332,.039),m("hot",f*.058,2.229,-b*.301,.015,.018,.236)}m("wire",0,1.2,-b*.472,.114,2.395,.022)})),g=l(()=>{for(let b=0;b<5;b++){const f=b*.127;m(b===0?"led":"silver",.532*Math.cos(f),.532*Math.sin(f),0,.034,.048,.049)}}),[[,p]]=H0({parts:e});return p.boundingSphere=new on(xn(38.16,1.43,29.15),9.87),{g:p,bones:t,arms:s,door:n,halo:g}}function X2(e,t){const{base:o,links:u,wrist:m,fingers:v,die:l,cell:[s,n,g]}=e,p=V0(.035,.081,t)-V0(.532,.58,t),b=V0(.143,.449,t)-V0(.641,.951,t),f=V0(.082,.207,t)-V0(.385,.509,t)+V0(.582,.708,t)-V0(.891,1,t),i=xn(s,1.495,n-.417*g),y=xn(s+1.028*(b-.5),1.419+.316*f,n+.295*g),x=y.clone().sub(i),c=x.length();x.divideScalar(c);const a=xn(x.z,0,-x.x).normalize(),r=xn().crossVectors(x,a),h=(io*io-C1*C1+c*c)/(2*c),d=i.clone().addScaledVector(x,h).addScaledVector(r,Math.sqrt(Math.max(0,io*io-h*h)));function w(M,A,T){const E=xn().subVectors(T,A).normalize();M.makeBasis(a,E,xn().crossVectors(a,E)).setPosition(A)}o.makeRotationY(Math.atan2(x.x,x.z)).setPosition(i),w(u[0],i,d),w(u[1],d,y),m.makeTranslation(y.x,y.y,y.z);for(let M=0;M<2;M++)v[M].makeTranslation(y.x+(M*2-1)*(.116-.027*p),y.y,y.z);const k=t>.065&&t<.551;l.makeTranslation(k?y.x:s-.514,k?y.y-.297:1.12,y.z)}function $2(e,t){const{g:o,bones:u,arms:m,door:v,halo:l}=W2(),s=new Ve(o,t);s.name="Assembly • two-link arms, transfer halo and secure sliding gate",e.add(s);const{position:n,normal:g}=o.attributes;n.setUsage(yt),g.setUsage(yt);const p=n.array,b=g.array,f=p.slice(),i=b.slice();let y=null,x=0,c=0,a=0,r=!0;function h(d,w={}){var U;const k=y===null?0:Math.min(.12,Math.max(0,d-y));y=d;const M=w.authorized?1:0,A=a;a+=Math.max(-k*1.73,Math.min(k*1.73,M-a));const T=Math.min(1,Math.max(0,w.supply??1));c+=k*T*(w.chips?.364:.214),x+=k*T*(w.upload?3.3:.415);const E=(U=w.body)==null?void 0:U.p;if(!(!r&&E&&(E.x<21||E.z<10||E.z>46))&&!(!r&&!T&&a===A)){r=!1;for(let z=0;z<m.length;z++)X2(m[z],(c+z*.284)%1);for(let z=0;z<2;z++)v[z].makeTranslation(45.6,0,29+(z*2-1)*(.475+V0(0,1,a)*.979));l.makeRotationZ(x).setPosition(40.593,1.5,32.592);for(const{start:z,end:j,m:L}of u){const B=L.elements;for(let D=z;D<j;D+=3){const I=f[D],F=f[D+1],C=f[D+2],G=i[D],Z=i[D+1],P=i[D+2];for(let V=0;V<3;V++)p[D+V]=I*B[V]+F*B[V+4]+C*B[V+8]+B[V+12],b[D+V]=G*B[V]+Z*B[V+4]+P*B[V+8]}}n.needsUpdate=g.needsUpdate=!0}}return h(0),h}const m1=0,g1=1,Jn=2;function Y2(e,t,o){if(t==="outbound"||t==="inbound"){if(!o||o.dir!==-1)return Jn;if(t==="outbound"){if(o.from!==e||o.done>=o.outSpan)return Jn}else{if(o.to!==e||o.done<o.outSpan)return Jn;if(o.remaining>=o.inSpan+17)return o.remaining<o.inSpan+25?g1:Jn}return o.crossingBusy?g1:m1}return(o==null?void 0:o.from)!==e||o.dir!==t||o.crossingBusy?m1:o.phase==="up"&&o.vertical>.85?g1:o.phase==="merge"?Jn:m1}function Z2(){const e=[];function t(u,m=0){u.setAttribute("tag",new Vt(new Int8Array(u.attributes.position.count).fill(m),1)),e.push(u)}const o=(u,m,v,l,s,n)=>t(new gt(u,m,v).translate(0,l,s),n);o(.079,.35,.078,.52,0,-3),o(.165,.037,.1,.686,0,-3),o(.317,.766,.155,0,0),o(.296,.738,.015,0,.082,-2),o(.274,.718,.011,0,.092);for(let u=0;u<3;u++){const m=(1-u)*.231;t(new Ke(.102,.106,.031,16).rotateX(Math.PI/2).translate(0,m,.108),-1),t(new qi(.089,16).translate(0,m,.125),u+1),t(new Ke(.107,.107,.101,12,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).translate(0,m,.153))}return bo(e)}function K2(e,t){const o=[];for(const n of qs){let x=function(r,h,d,w,k,M=1){const A=new Ce().makeRotationY(k);A.scale(new pe(M,M,M)).setPosition(p+h*i+w*y,f+d,b-h*y+w*i),o.push({st:n,role:r,matrix:A})};const{yaw:g,deckX:p,deckZ:b,y:f}=n,i=Math.cos(g),y=Math.sin(g);for(const r of[-1,1])x(r,.709,1.59,-r*1.422,g+(r<0?Math.PI:0),.68);x("inbound",-1.01,2.13,1.422,g);const c=Do(n.s-n.before,Yi-.07),a=new Ce().makeRotationY(c.yaw).setPosition(c.x,c.y+1.74,c.z);o.push({st:n,role:"outbound",matrix:a})}const u=Z2(),m=new l0(new Uint8Array(o.length),1);m.setUsage(yt),u.setAttribute("aspect",m);const v=new wt({uniforms:t,side:P0,vertexShader:`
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
 `}),l=new t1(u,v,o.length);l.name="Skyway · merge signals",l.frustumCulled=!1;const s=new Rt;return s.add(l),e.add(s),(n,g)=>{const p=g==null?void 0:g.position;if(l.count=0,!p||p.y>10)for(const{st:b,role:f,matrix:i}of o){if(p&&(b.deckX-p.x)**2+(b.deckZ-p.z)**2>48**2)continue;const y=l.count++;l.setMatrixAt(y,i);const x=Y2(b,f,n),c=f==="inbound"?0:f==="outbound"?3:f===1?6:9;m.setX(y,c+x)}l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=m.needsUpdate=!0)}}function Q2(e,t,o){const u=[],m=[],v=Math.PI*2;function l(d,w,k,M){u.push(...w,...k,...M),m.push(d,d,d)}function s(d,w,k){for(let M=0;M<w.length;M++){const A=(M+1)%w.length;l(d,w[M],k[M],k[A]),l(d,w[M],k[A],w[A])}}function n(d,w){for(let k=1;k<w.length-1;k++)l(d,w[0],w[k],w[k+1])}function g(d,w){const k=T=>w.map(([E,U,z])=>[T*z,U,E]),M=k(-1),A=k(1);s(d,M,A),n(d,M),n(d,A.reverse())}const p=(d,w,k,M,A,T,E=0)=>Array.from({length:d},(U,z)=>{const j=E+z*v/d;return[w+A*Math.cos(j),k,M+T*Math.sin(j)]});for(const d of[-.59,.59]){const w=k=>Array.from({length:8},(M,A)=>[k,.26+.26*Math.cos(A*v/8),d+.26*Math.sin(A*v/8)]);s(0,w(-.055),w(.055));for(const k of[-.055,.055])n(7,[[k,0,d-.26],[k,.52,d-.26],[k,.52,d+.26],[k,0,d+.26]])}g(1,[[-.432,.19,.112],[.198,.19,.143],[.763,.55,.151],[.753,.724,.179],[-.018,.745,.193]]),g(8,[[-.645,.251,.073],[-.291,.215,.119],[-.346,1.01,.208],[-.619,1.03,.135]]);const b=p(6,0,.715,.083,.163,.15),f=p(6,0,1.271,-.031,.212,.176);s(2,b,f),n(2,f);const i=p(5,0,1.272,-.063,.115,.122,-Math.PI/2),y=p(5,0,1.486,-.071,.158,.188,-Math.PI/2);s(3,i,y),n(3,i);for(let d=0;d<5;d++)l(3,y[d],y[(d+1)%5],[0,1.626,-.057]);for(const d of[-1,1]){const w=p(3,d*.176,.575,-.244,.089,.104,-Math.PI/2),k=p(3,d*.167,.27,-.193,.09,.179,-Math.PI/2);s(9,w,k);const M=p(3,d*.219,1.019,-.143,.082,.1,Math.PI/2),A=p(3,d*.19,.992,-.444,.063,.062,Math.PI/2).map(([T,E,U])=>[T,E+U+.444,-.444]);s(2,M,A),n(2,A);for(let T=0;T<3;T++){const E=(T+1)%3;l(9,w[T],w[E],[d*.116,.802,.143]),l(2,M[T],M[E],[d*.176,1.273,-.026])}}g(4,[[.477,.707,.247],[.883,.707,.247],[.883,1.182,.247],[.477,1.182,.247]]);function x(d,w,k,M,A,T){const E=[-M/2,k-A/2,w],U=[M/2,k-A/2,w],z=[M/2,k+A/2,w],j=[-M/2,k+A/2,w];l(d,E,U,z),l(d,z,j,E),l(d,E,j,[-M/2,k,w-T*.106]),l(d,z,U,[M/2,k,w-T*.106])}x(5,-.634,.946,.262,.118,-1),x(6,.765,.613,.252,.098,1);const c=new Bt;c.setAttribute("position",new ht(u,3)),c.setAttribute("piece",new Xn(m,1)),c.computeVertexNormals();const a=d=>new l0(new Float32Array(o*d),d).setUsage(yt);c.setAttribute("trim",a(3));const r=new wt({glslVersion:Sn,side:P0,uniforms:t,vertexShader:`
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
   }`}),h=new t1(c,r,o);return h.name="Skyway · distant",h.count=0,h.frustumCulled=!1,h.instanceColor=a(3),h.instanceMatrix.setUsage(yt),e.add(h),h}function J2(e){if(e.userData.monitor)return!1;const{x:t,y:o,z:u}=e.position;return o>=8?!0:!(e.matrixWorld.elements[9]>(o<3.2?0:.08)||u>-15&&u<15&&(t>-8&&t<14.1||t>20.1&&t<28.1||t>32&&t<42)||u>15&&u<23&&t>14&&t<20.1&&(o<3.2||u>17)||u>24&&t>28||u>23&&t>-8&&t<13.15&&(u<29||u>39))}function ec(){const e=Ki(0,1),t=Math.ceil(fo),o=fo/t;for(const v of[-1,1]){const l=new Float32Array(t+1);for(let g=0;g<t;g++)l[g+1]=l[g]+o/Math.min(v>0?7.38:7.71,Qi((g+.5)*o,v));const s=l[t];let n=0;for(const g of e)if(g.dir===v){const p=(n+.5)/Ji;n++,g.clock=l,g.phase=s*(.51*g.s/fo+.49*p)}}let u,m;return(v,l=0)=>{const s=Math.sqrt(1-.31*Math.max(0,Math.min(1,l)));u===void 0||v<u?m=v:m+=(v-u)*s,u=v;for(const n of e){const g=n.clock,p=g[t],b=((n.phase+m*n.dir)%p+p)%p;let f=0,i=t;for(;i-f>1;){const x=f+i>>1;g[x]<=b?f=x:i=x}const y=o/(g[i]-g[f]);n.speed=y*s,n.s=o*f+(b-g[f])*y}return e}}function tc(e,t,o,u){const m={},v={},l={},s=new Yt(0,0,0,"YXZ"),n=new Ce,g=Math.round(fo/(2*Math.PI*.26))*2*Math.PI/fo;let p,b;return(f,i,y,x)=>{var a;if(p&&(p.visible=!1,p.count=0),!y||!x||!J2(y))return;const c=(f==null?void 0:f.traffic)??(b??(b=ec()))(i,(a=t.rain)==null?void 0:a.value);for(const r of c){if(r.visible)continue;const{s:h,dir:d,style:w,speed:k}=r,M=.078*Math.sin(w*13.18)+.032*Math.sin(h*.32);if(Do(h,d*(Zi+M),d,m),!Zo(x,m.x,m.y+.82,m.z,null))continue;Do(h+d*.59,0,d,v),Do(h-d*.59,0,d,l);const A=Math.asin((v.y-l.y)/1.18),T=v.yaw-l.yaw,E=Math.atan2(Math.sin(T),Math.cos(T))/1.18,U=Math.atan(k*k*E/9.81);n.makeRotationFromEuler(s.set(A,m.yaw,U)).setPosition(m.x,m.y,m.z),p??(p=Q2(e,t,o.length));const z=p.count++;p.setMatrixAt(z,n),p.setColorAt(z,o[w]);const j=r.kind==="delivery"?2:r.kind==="scooter"?1:0;p.geometry.attributes.trim.setXYZ(z,j*3+w%3,u(r,i),d*h*g)}p!=null&&p.count&&(p.visible=!0,p.instanceMatrix.needsUpdate=p.instanceColor.needsUpdate=p.geometry.attributes.trim.needsUpdate=!0)}}const Ft=Math.PI,Mt=(...e)=>new pe(...e);function nc(e,t){const o=new wt({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,fragmentShader:t.fragmentShader});o.vertexShader=t.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const u=[];function m(P,V){u.push({g:V,mat:en[P],o:{},gain:1})}function v(P){const V=new Ve(H0({parts:u})[0][1],o);return P.add(V),u.length=0,V}const l=(P,V,$,_,W,Y,S,R=0)=>m(P,new gt(W,Y,S).rotateX(R).translate(V,$,_)),s=(P,V,$,_,W,Y,S,R=0)=>m(P,new Pt(1,18,10).scale(W,Y,S).rotateX(R).translate(V,$,_));function n(P,V,$,_,W=10){const Y=Mt(...$).sub(Mt(...V)),S=Mt(...V).lerp(Mt(...$),.5);m(P,new Ke(_,_,Y.length(),W).applyQuaternion(new Zt().setFromUnitVectors(Mt(0,1,0),Y.normalize())).translate(...S.toArray()))}function g(P,V,$,_,W,Y,S=Ft*2){m(P,new S0(W,Y,9,36,S).rotateY(Ft/2).translate(V,$,_))}const p=new Ve(new nn(1.02,2.16).rotateX(-Ft/2),new wt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function b(P){const V=new Rt,$=new Rt,_=new Rt;V.name=P,$.name="frame",_.name="steer",e.add(V),V.add($),$.add(_),_.position.z=-.59;const W=p.clone();return W.position.y=.012,V.add(W),{root:V,frame:$,steer:_}}function f(P,V){const $=v(P.frame),_=$.clone();P.steer.add(_),$.position.set(0,V,.59),_.position.set(0,V,0),$.name="back",_.name="front",P.back=$,P.front=_}const i=nr(),y=new Ri({color:new it(8,2.15,.022)}),x=new Pt(1,10,6).scale(.04,.026,.022);function c(P,V=!1){for(const $ of[!0,!1]){const _=new Ve(x,y);_.name=$?"turn.front":"turn.rear",_.visible=!1,$?(_.position.set(0,V?.88:.92,V?-.256:.007),P.steer.add(_),P.indicatorFront=_):(_.position.set(0,V?.669:.59,V?.833:.787),P.frame.add(_),P.indicatorRear=_)}return P}function a(P){const V=P?"paint":"red",$=P?"led":"brass",_=b(Ca[P][2]),{frame:W,steer:Y}=_;g("rubber",0,0,0,.206,.054),g("metal",0,0,0,.154,.013);for(let S=0;S<36;S++){const R=S*Ft/18,H=Math.sin(R),K=Math.cos(R);l("black",0,K*.258,H*.258,.063,.006,.014,R),S%3===0&&n(P?"black":"metal",[0,0,0],[0,K*.154,H*.154],P?.012:.006,6)}n("ash",[-.032,0,0],[.032,0,0],.087,18),n("brass",[-.072,0,0],[.072,0,0],.034);for(const S of[-1,1])g($,S*.034,0,0,.155,.004);f(_,.26);for(const S of[-1,1])n("black",[S*.075,.27,0],[S*.075,.69,.104],.029),n("metal",[S*.075,.29,0],[S*.075,.425,.034],.031),n("black",[S*.075,.57,.07],[S*.075,.998,.142],.023),n("metal",[0,1,.142],[S*.32,1.01,.166],.017),n("rubber",[S*.202,1.01,.166],[S*.33,1.01,.166],.026),n("metal",[S*.193,1.03,.154],[S*.292,1.18,.074],.008),s("black",S*.29,1.18,.06,.073,.047,.026),s("metal",S*.29,1.18,.074,.064,.039,.017),s("black",S*.139,.92,.06,.048,.033,.054),s("mustard",S*.139,.92,.015,.04,.026,.023);g(V,0,.26,0,.298,.062,Ft*.924),s(V,0,.69,.122,.172,.304,.081,.23),s("black",0,.981,.089,.145,.114,.112),s(P?"led":"bulb",0,.986,.007,.101,P?.036:.077,.05),l("metal",0,1.038,.17,.152,.071,.07,-.49),l("led",0,1.052,.199,.128,.042,.007,-.49);for(let S=0;S<6;S++)l("black",-.049+S*.019,1.052,.204,.008,.019,.005,-.49);v(Y),l("black",0,.238,-.058,.394,.089,.653),l(V,0,.326,-.36,.28,.109,.31,.61),s(V,0,.509,.318,.227,.21,.478,-.074),s("black",0,.68,.295,.212,.091,.422,-.063),s("rubber",0,.703,.297,.199,.082,.411,-.064),s("alarm",0,.59,.751,.135,.046,.034),l("ivory",0,.449,.813,.162,.103,.015,-.24);for(let S=0;S<7;S++)l("black",-.066+.022*S,.448,.823,.012,.04,.008,-.24);for(const S of[-1,1]){s("black",S*.158,.59,.753,.05,.035,.038),s("mustard",S*.158,.59,.78,.04,.026,.022),n("metal",[S*.084,.26,.59],[S*.084,.32,.032],.032),n("metal",[S*.12,.26,.59],[S*.12,.627,.46],.021),n("rebar",[S*.18,.702,.584],[S*.18,.817,.856],.016);for(let R=0;R<8;R++)g("metal",S*.121,.338+R*.022,.57-R*.008,.026,.005),l("black",S*.213,.464,.209+R*.027,.009,.055,.013,-.4);n($,[S*.219,.551,.115],[S*.219,.566,.451],.008),l("rubber",S*.192,.275,-.11,.088,.018,.267)}for(let S=0;S<5;S++)n("metal",[-.18,.759+S*.014,.76+S*.024],[.18,.759+S*.014,.76+S*.024],.009);if(P){l("midnight",0,.407,.043,.36,.24,.21);for(let S=0;S<4;S++)l("led",0,.421+S*.024,-.066,.096,.011,.007)}else{n("metal",[.148,.211,.185],[.148,.343,.807],.065,16),n("black",[.148,.343,.807],[.148,.352,.845],.044);for(let S=0;S<6;S++)l("metal",0,.317+.023*S,.06,.306,.013,.191)}return v(W),c(_)}function r(){const P=b("Skyway · Xe đạp điện"),{frame:V,steer:$}=P;g("rubber",0,0,0,.294,.033),g("metal",0,0,0,.263,.012),n("midnight",[-.048,0,0],[.048,0,0],.074,20),n("metal",[-.079,0,0],[.079,0,0],.018),g("metal",-.058,0,0,.094,.009);for(let S=0;S<8;S++){const R=S*.25*Ft,H=Math.cos(R),K=Math.sin(R);n("ash",[-.058,.063*H,.063*K],[-.058,.092*H,.092*K],.007,5),n("black",[-.068,.094*H,.094*K],[-.065,.094*H,.094*K],.004,5)}for(let S=0;S<32;S++){const R=S*Ft/16;l("black",S%2?.013:-.013,.322*Math.cos(R),.322*Math.sin(R),.018,.006,.012,R)}for(const S of[-1,1]){g("cream",S*.029,0,0,.28,.003),g("brass",S*.046,0,0,.064,.005);for(let R=0;R<12;R++){const H=(R*2+(S+1)/2)*Ft/12,K=H+(R%2?-.44:.44);n("metal",[S*.033,.067*Math.cos(K),.067*Math.sin(K)],[0,.26*Math.cos(H),.26*Math.sin(H)],.0022,4)}l("mustard",0,S*.218,0,.014,.023,.068)}f(P,.327);for(const S of[-1,1]){n("mustard",[S*.064,.327,0],[S*.054,.71,.055],.017),n("metal",[S*.054,.71,.055],[0,.755,.074],.016),n("black",[0,.795,.078],[S*.099,.778,.002],.009,6),n("metal",[0,.985,.119],[S*.218,1.023,.166],.014),n("rubber",[S*.206,1.023,.166],[S*.334,1.023,.166],.021),n("brass",[S*.33,1.023,.166],[S*.338,1.023,.166],.022),n("metal",[S*.186,1.023,.159],[S*.278,1.008,.111],.006);const R=new E0([[S*.195,1.018,.147],[S*.12,.972,.042],[S*.071,.823,.064],[S*.063,.454,.026]].map(H=>Mt(...H)));m("rubber",new tn(R,9,.004,4)),n("rebar",[S*.064,.327,0],[S*.086,.741,-.122],.007,6),s("black",S*.121,.88,-.238,.047,.034,.023),s("mustard",S*.121,.88,-.249,.04,.026,.022);for(const H of[-.245,.002])n("black",[S*.151,.742,H],[S*.151,.95,H],.007,6)}n("black",[0,.713,.055],[0,.986,.119],.022),l("midnight",-.058,.416,.025,.035,.052,.061,-.23),l("brass",-.079,.424,.026,.008,.029,.039,-.23),n("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const S of[-1,1]){for(let R=0;R<5;R++){const H=S*(.222+R*.022);n("black",[H,1.023,.166],[H+S*.005,1.023,.166],.022,8)}l("midnight",S*.203,1.028,.163,.042,.047,.049),l(S===1?"red":"green",S*.203,1.039,.189,.026,.014,.007)}g("paint",0,.327,0,.344,.013,Ft),l("paint",0,.74,-.121,.313,.022,.257);for(const S of[.78,.83,.88,.945])for(const R of[-1,1])l("metal",R*.151,S,-.121,.008,.008,.25),l(S===.945?"mustard":"metal",0,S,-.121+R*.124,.31,.009,.009);for(let S=-3;S<=3;S++){l("metal",S*.04,.843,-.245,.004,.205,.004);for(const R of[-1,1])l("metal",R*.151,.843,-.121+.031*S,.004,.205,.004)}n("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),n("led",[0,.765,-.265],[0,.765,-.271],.038,16),l("black",0,1.015,.111,.118,.074,.033,-.64),l("glass",0,1.026,.125,.108,.065,.005,-.64);for(let S=0;S<5;S++)l(S===4?"ash":"led",S*.019-.038,1.038,.124,.013,.019,.005,-.64);v($),l("ember",.047,0,0,.094,.006,.006,-.64),P.gauge=v($),P.gauge.name="Én · speed",P.gauge.position.set(-.047,1.012,.139),n("black",[0,0,0],[.074,0,.007],.007,8),n("metal",[.054,0,.005],[.081,0,.011],.008,8);const _=v($);P.levers=[_,_.clone()],$.add(P.levers[1]),P.levers.forEach((S,R)=>{S.scale.x=R?1:-1,S.position.set((R?1:-1)*.271,1.009,.113)}),g("paint",0,.327,.59,.344,.013,Ft);for(const S of[-1,1]){n("midnight",[S*.064,.327,.59],[S*.051,.306,0],.016),n("paint",[S*.065,.327,.59],[S*.035,.713,.126],.013),n("metal",[S*.026,.669,.101],[S*.086,.704,.328],.009),n("metal",[S*.065,.327,.59],[S*.086,.704,.76],.008),n("metal",[S*.086,.704,.76],[S*.086,.704,.311],.009),n("black",[S*.047,.702,.751],[S*.047,.67,.809],.009,6),s("black",S*.121,.669,.805,.048,.035,.032),s("mustard",S*.121,.669,.826,.04,.026,.022),l("navy",S*.132,.561,.62,.122,.262,.311,-.112),l("mustard",S*.132,.657,.61,.131,.085,.318,-.112),n("rubber",[S*.133,.686,.44],[S*.133,.686,.78],.027),n("mustard",[S*.133,.686,.774],[S*.133,.686,.784],.019),l("midnight",S*.132,.46,.624,.126,.05,.314,-.112),l("ivory",S*.132,.491,.786,.09,.024,.006,-.112);for(const R of[.515,.694])l("black",S*.2,.62,R,.012,.155,.024,-.112),l("brass",S*.207,.572,R+.005,.006,.03,.032)}for(let S=0;S<6;S++)l("metal",0,.702,.324+S*.088,.19,.012,.022);l("black",0,.67,.808,.177,.052,.034),l("alarm",0,.671,.828,.132,.027,.008),n("metal",[0,.306,0],[0,.863,.151],.02),n("paint",[0,.306,0],[0,.724,.113],.032),n("metal",[-.088,.307,0],[.087,.307,0],.042,12),l("midnight",-.058,.403,.55,.035,.051,.057,.27),l("brass",-.079,.413,.552,.008,.027,.036,.27),n("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),m("rubber",new tn(new E0([Mt(-.069,.411,.548),Mt(-.054,.53,.347),Mt(-.034,.723,.094),Mt(-.033,.796,-.46)]),12,.005,5)),m("red",new tn(new E0([Mt(.041,.429,-.078),Mt(.035,.351,.078),Mt(.051,.353,.505),Mt(.06,.327,.59)]),12,.005,5)),n("mustard",[0,.69,.104],[0,.731,.115],.034),s("black",0,.849,.158,.083,.032,.1),s("rubber",0,.873,.186,.091,.025,.099),s("rubber",0,.875,.074,.045,.022,.102,-.054),n("paint",[0,.306,0],[0,.728,-.52],.048,12),n("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),n("paint",[0,.697,-.533],[0,.869,-.494],.037),n("cream",[0,.743,-.523],[0,.785,-.513],.038),n("midnight",[0,.485,.051],[0,.821,-.505],.019),l("black",0,.559,-.224,.121,.087,.378,.682),l("navy",0,.573,-.213,.124,.069,.326,.682),l("rust",0,.452,-.091,.132,.092,.031,.682),l("cream",0,.645,-.317,.124,.074,.032,.682),n("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),n("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),n("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),n("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),l("rubber",-.082,.322,.387,.024,.029,.05);for(const S of[-1,1]){l("metal",S*.063,.641,-.289,.008,.053,.022,.682);for(let R=0;R<4;R++)l("led",S*.064,.52+R*.012,-.15-R*.015,.005,.015,.009,.682)}g("black",.081,.327,.59,.043,.008);for(const S of[-1,1])n("rubber",[.081,.306+S*.097,0],[.081,.327+S*.043,.59],.005,6);v(V),l("alarm",0,0,0,.16,.043,.012),P.stop=v(V),P.stop.name="Én · brake lamp",P.stop.position.set(0,.669,.833),g("black",.081,0,0,.097,.009);for(let S=0;S<5;S++){const R=S*Ft*.4;n("metal",[.081,0,0],[.081,.097*Math.cos(R),.097*Math.sin(R)],.009,6)}n("metal",[-.117,0,0],[.117,0,0],.027);for(const S of[-1,1])n("black",[S*.102,0,0],[S*.102,S*.167,0],.012),n("metal",[S*.102,S*.167,0],[S*.148,S*.167,0],.009);P.crank=v(V),P.crank.name="crank",P.crank.position.y=.306,l("rubber",0,0,0,.092,.024,.074),l("mustard",0,0,.038,.062,.012,.004);const W=v(P.crank),Y=W.clone();return W.position.set(.148,.167,0),Y.position.set(-.148,-.167,0),P.crank.add(Y),P.pedals=[Y,W],c(P,!0)}function h(P){const V=P.root.clone();V.name="Skyway · Xe máy điện",e.add(V);const $=V.getObjectByName("frame");l("midnight",0,.863,.701,.371,.159,.264),l("mustard",0,.944,.701,.382,.036,.275),l("rubber",0,.921,.702,.38,.012,.273),l("metal",0,.905,.845,.061,.047,.009),l("alarm",0,.828,.835,.254,.018,.005);for(const _ of[-1,1]){l("cream",_*.191,.864,.701,.008,.027,.216),s("mustard",_*.2,.504,.328,.031,.096,.232,-.06);for(const W of[.267,.313])l("ivory",_*.231,.509,W,.004,.092,.022,.54);l("led",_*.231,.473,.41,.006,.013,.122)}return v($),{root:V,frame:$,indicatorFront:V.getObjectByName("turn.front"),indicatorRear:V.getObjectByName("turn.rear"),steer:V.getObjectByName("steer"),back:V.getObjectByName("back"),front:V.getObjectByName("front")}}function d(){const P=new Rt;P.name="Skyway · carriage bank",e.add(P),l("black",0,-.091,0,1.17,.154,2.14),l("metal",0,-.012,0,2*un.halfWidth-.006,.024,2*un.halfLength-.006);for(const q of[-1,1]){l("mustard",q*.554,-.041,0,.084,.09,2.18),l("mustard",0,-.041,q*1.052,1.024,.09,.076),l("rubber",q*.332,.002,0,.279,.004,1.968),l("black",q*.114,.002,0,.017,.004,1.955),l("metal",q*.489,-.121,0,.145,.133,2.032);for(const X of[-.82,0,.82])l("ember",q*.557,.006,X,.03,.005,.251),l("ember",q*.5975,-.046,X,.005,.021,.254);for(let X=-5;X<=5;X++)l("ash",q*.332,.005,X*.183,.235,.003,.021);for(const X of[-.929,.929])n("brass",[q*.558,.003,X],[q*.558,.008,X],.018,6)}n("midnight",[0,-.244,0],[0,-.163,0],.312,12),n("brass",[0,-.249,0],[0,-.211,0],.269,12);const V=v(P),$=qs.map(q=>{const X=q.id?V.clone():V;return X.name="Skyway · berth "+q.number,q.id&&P.add(X),X.position.set(q.deckX,q.y-un.drop,q.deckZ),X.rotation.y=q.yaw,X}),_=new Rt;P.add(_),_.visible=!1;const W=5;for(let q=0;q<W;q++){const X=q/W,O=(q+1)/W,Q=.194-.021*q;n(q?"metal":"midnight",[0,X,0],[0,O,0],Q,10),n("rust",[0,O-.008,0],[0,O-.002,0],Q+.028,10),n("brass",[0,O-.002,0],[0,O,0],Q+.024,10)}const Y=v(_);Y.name="Skyway · ram",n("metal",[0,0,0],[0,1,0],.098,8),n("mustard",[0,0,0],[0,.52,0],.135,8),n("black",[0,.44,0],[0,.471,0],.14,8);const S=v(_);S.name="Skyway · transfer arm";const R=Mt(0,1,0),H=Mt(0,0,0);for(const q of[-1,1]){for(const X of[-.81,.81])n("black",[.54*q,0,X],[.54*q,.394,X],.028,7),n("metal",[.54*q,.388,X],[.54*q,.793,X],.018,7),n("mustard",[.54*q,.35,X],[.54*q,.412,X],.032,7);n("mustard",[.54*q,.793,-.83],[.54*q,.793,.83],.027,8),n("black",[.54*q,.793,-.368],[.54*q,.793,.368],.029,8),n("metal",[.54*q,.38,-.81],[.54*q,.38,.81],.016,6);for(const X of[-.74,.74])l("ember",q*.54,.814,X,.042,.019,.081)}const K=v(_);K.name="Skyway · interlocks";let te=null;function N(q){const X=$[q.id];X.position.set(q.deckX,q.y-un.drop,q.deckZ),X.rotation.y=q.yaw}return q=>{const X=q!=null&&q.lift?q.station:null;if(te&&te!==X&&N(te),_.visible=!!X,te=X,!X)return;const O=$[X.id],Q=er(X);O.position.set(q.x,q.y,q.z),O.rotation.y=q.yaw;const ce=Math.max(0,q.y-Q);Y.visible=ce>.613,Y.position.set(X.x,Q,X.z),Y.scale.y=Math.max(.001,ce-.61),S.visible=ce>.225,S.position.set(X.x,q.y-.61,X.z),H.set(q.x-X.x,.401,q.z-X.z),S.scale.y=H.length(),S.quaternion.setFromUnitVectors(R,H.normalize());const oe=Math.max(0,Math.min(1,ce/.54,(X.y-un.drop-q.y)/.54));K.visible=oe>.012,K.scale.y=Math.max(.001,oe*oe*(3-2*oe)),K.position.copy(O.position),K.rotation.y=q.yaw}}function w(P,V){var te,N;const{root:$,frame:_,steer:W,back:Y,front:S,crank:R,pedals:H}=P,K=V.indicator??i(V,((te=t.uniforms.time)==null?void 0:te.value)??0);if(P.indicatorFront.visible=P.indicatorRear.visible=!!K,P.indicatorFront.position.x=K*(R?.121:.139),P.indicatorRear.position.x=K*(R?.121:.158),$.visible=!0,$.position.set(V.x,V.y,V.z),$.rotation.set(V.grade||0,V.yaw,0,"YXZ"),_.rotation.z=V.lean,W.rotation.y=V.bar,Y.rotation.x=S.rotation.x=V.spin,R){R.rotation.x=V.crank,H[0].rotation.x=H[1].rotation.x=-V.crank;const q=z(V,((N=t.uniforms.time)==null?void 0:N.value)??0);P.gauge.scale.x=Math.max(.02,Math.min(1,V.speed/9)),P.levers[0].rotation.y=.4*q,P.levers[1].rotation.y=-.4*q,P.stop.visible=q>.2&&V.phase!=="mount"}}const k=Ca.map((P,V)=>a(V));function M(P,V){function $(S,R,H=!1){const K=u.length;R();for(let te=K;te<u.length;te++)u[te].o.joint=4+S+(H?3:0)}function _(S){l("metal",0,.823,.655,S,.042,.36);for(const R of[-1,1])n("metal",[R*.133,.67,.68],[R*.175,.821,.763],.014,4)}function W(S,R,H,K,te,N,q,X=0){m(S,(V?new Pt(1,7,4):new Ni(1,0)).scale(te,N,q).rotateZ(X).translate(R,H,K))}function Y(S,R){if(l(S,0,R,.654,.516,.172,.342),l(S,0,R+.087,.654,.542,.026,.365),!!V){l("midnight",0,R+.008,.828,.471,.083,.007);for(let H=-4;H<=4;H++)l(S,.053*H,R+.008,.833,.022,.094,.007);for(const H of[-1,1])l("black",H*.259,R+.019,.654,.005,.045,.117)}}P==="motorbike"?($(0,()=>{_(.521),n("tarp",[-.292,.938,.634],[.292,.938,.634],.105,V?10:6);for(const S of[-1,1])l("navy",S*.225,.644,.575,.149,.333,.359,-.067),l("mustard",S*.225,.739,.571,.165,.127,.362,-.067),l("chalk",S*.225,.595,.763,.109,.023,.008,-.067),n("black",[S*.162,.938,.634],[S*.19,.938,.634],.11,V?10:6),V&&(n("midnight",[S*.292,.938,.634],[S*.297,.938,.634],.065,8),l("rubber",S*.176,.876,.746,.026,.143,.012),l("brass",S*.176,.873,.755,.035,.028,.01),l("black",S*.225,.725,.761,.03,.167,.015,-.067),l("metal",S*.225,.699,.77,.041,.034,.01))}),$(1,()=>{_(.484),l("cardboard",0,.96,.653,.504,.231,.367),l("cardboard",.014,1.16,.644,.413,.168,.344),l("cream",0,.962,.839,.069,.222,.005),l("cream",.014,1.158,.819,.061,.16,.005),l("cream",.014,1.246,.644,.061,.005,.342);for(const S of[-1,1])if(n("red",[S*.211,.815,.846],[S*.143,1.248,.821],.01,4),l("red",S*.143,1.248,.644,.018,.012,.358),V){n("red",[S*.211,.815,.459],[S*.143,1.248,.465],.01,4),l("ivory",S*.253,.964,.632,.006,.089,.148);for(const R of[-1,1])l("black",S*.258,.965+R*.017,.624,.004,.012,.109)}})):P==="scooter"?($(0,()=>{_(.534),Y("red",.93);for(const S of[-1,1])l("linen",S*.187,.935,.842,.018,.238,.012),W("plant",S*.114,1.089,.659,.145,.124,.165),W("leaves",S*.226,1.114,.661,.084,.186,.062,-S*.67);for(let S=0;S<(V?9:5);S++){const R=S*2.4,H=Math.cos(R)*(.09+.117*(S%2)),K=.643+Math.sin(R)*.129,te=1.214+.051*Math.sin(R*.6)-.053*(S%2);W(S%3?"yellow":"orange",H,te,K,.083,.074,.084),V&&n("green",[.83*H,1.032,K],[H,te,K],.009,4)}}),$(1,()=>{l("black",0,.641,-.692,.343,.015,.258),W("fabric",0,.749,-.705,.172,.128,.125),W("leaves",-.096,.841,-.728,.085,.126,.061,.35),W("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const S of[-1,1])n("metal",[S*.079,.598,-.528],[S*.146,.643,-.744],.009,4),l("brass",S*.169,.714,-.811,.01,.156,.011),l("brass",S*.169,.79,-.688,.01,.012,.259);if(l("brass",0,.79,-.814,.341,.016,.012),V){for(let S=-3;S<=3;S++)l("metal",S*.044,.714,-.811,.005,.152,.006);for(const S of[.684,.738])l("metal",0,S,-.814,.342,.007,.006)}},!0)):($(0,()=>{_(.549);for(const S of[-1,1]){const R=S*.132;if(n("tarp",[R,.844,.668],[R,1.144,.668],.127,V?10:6),W("tarp",R,1.142,.668,.131,.097,.131),n("tarp",[R,1.211,.668],[R,1.27,.668],.046,6),n("ivory",[R,1.264,.668],[R,1.294,.668],.052,6),V){for(const H of[.875,1.086])n("bluePaint",[R,H,.668],[R,H+.018,.668],.131,10);l("black",S*.266,.988,.664,.013,.044,.238),l("metal",S*.265,.906,.775,.018,.191,.016)}}l("black",0,.988,.793,.54,.044,.017),l("cream",0,.99,.806,.123,.062,.01)}),$(1,()=>{_(.542),Y("green",.93),Y("green",1.116),l("tarp",0,1.232,.655,.548,.061,.369);for(const S of[-1,1])l("mustard",S*.156,1.04,.847,.019,.454,.012),l("mustard",S*.156,1.269,.654,.019,.011,.393),V&&l("metal",S*.156,1.113,.856,.033,.042,.011)}),$(2,()=>{_(.43),l("paint",0,.994,.694,.457,.309,.352),l("black",0,1.144,.694,.464,.018,.364),l("chalk",0,1.162,.694,.469,.024,.366),l("chalk",0,1.038,.874,.452,.051,.009);for(const S of[-1,1])l("chalk",.23*S,1.038,.694,.009,.051,.356),A(.164*S,.927,.874,.074,.043,.011),V&&(l("black",.147*S,.996,.881,.019,.311,.008),l("metal",.147*S,1.078,.887,.04,.042,.009),l("rubber",.147*S,1.176,.694,.019,.009,.37))}))}function A(...P){l("alarm",...P),u[u.length-1].o.stop=!0}function T(P,V){var ie;const $=P==="motorbike",_=V?10:6,W=(ee,me,ge,ke,Le,ye,Ne,et=0)=>m(ee,new Pt(1,_,V?6:4).scale(Le,ye,Ne).rotateX(et).translate(me,ge,ke)),Y=(ee,me,ge,ke,Le,ye=Ft*2)=>m(ee,new S0(ke,Le,V?6:4,V?20:12,ye).rotateY(Ft/2).translate(0,me,ge)),S=ee=>{if(Y("rubber",.26,ee,.206,.054),V){Y("metal",.26,ee,.15,.013),l("mustard",0,.378,ee,.027,.036,.023);for(let me=0;me<6;me++){const ge=me*Ft/3;n("metal",[0,.26,ee],[0,.26+.15*Math.cos(ge),ee+.15*Math.sin(ge)],.012,4)}}n("black",[-.06,.26,ee],[.06,.26,ee],V?.085:.161,_),V&&n("brass",[-.086,.26,ee],[.086,.26,ee],.03,8)};S(.59);const R=u.length;S(-.59);const H=u.length;Y("paint",.26,-.59,.298,$?.021:.046,Ft);for(const ee of[-1,1])n($?"brass":"metal",[ee*.079,.26,-.59],[ee*.065,.94,-.45],.024,6),n("rubber",[0,.991,-.448],[ee*.33,1.01,-.424],.022,6),V?(n("metal",[ee*.079,.26,-.59],[ee*.074,.448,-.55],.03,6),n("metal",[ee*.19,1.013,-.434],[ee*.297,1.163,-.52],.008,4),W("black",ee*.297,1.163,-.523,.066,.045,.021),W("metal",ee*.297,1.163,-.509,.059,.036,.012),n("black",[ee*.069,.921,-.485],[ee*.154,.919,-.53],.013,4),W("ember",ee*.161,.919,-.54,.033,.026,.036)):l("ember",ee*.145,.976,-.466,.055,.055,.045),u.at(-1).o.blink=!0;if($)n("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),n("midnight",[0,.94,-.425],[0,.94,-.612],.116,_),n("metal",[0,.94,-.611],[0,.94,-.641],.119,V?16:10),n("bulb",[0,.94,-.642],[0,.94,-.65],.093,V?16:10),V&&l("black",0,.94,-.651,.19,.01,.005);else if(W("paint",0,.684,-.472,.173,.312,.089,.243),W("paint",0,.956,-.517,.177,.104,.11),l("black",0,.944,-.602,.275,.095,.065),l("led",0,.95,-.638,.237,.048,.014),V){l("metal",0,.948,-.651,.024,.066,.014);for(const ee of[-1,1])l("chalk",ee*.066,.697,-.556,.028,.196,.012,.24)}const K=u.length;W("rubber",0,.706,.311,.188,.079,.414,-.071),l("black",0,.633,.588,.319,.094,.29),l("alarm",0,.616,.748,.178,.046,.051),A(0,.658,.739,.287,.019,.026);for(const ee of[-1,1])n("metal",[ee*.084,.26,.59],[ee*.078,.326,.006],.032,6),n("black",[ee*.092,.26,.59],[ee*.118,.624,.408],.024,6),V?(n("metal",[ee*.094,.29,.575],[ee*.109,.513,.463],.032,6),l("rubber",ee*.198,.261,-.085,.095,.03,.137),W("ember",ee*.144,.613,.732,.033,.024,.036)):l("ember",ee*.132,.616,.735,.055,.042,.045),u.at(-1).o.blink=!0;if($){W("paint",0,.684,-.197,.162,.139,.266,-.211),W("paint",0,.554,.264,.154,.134,.291,-.092),l("black",0,.431,-.066,.22,.224,.27),n("metal",[.13,.211,.171],[.13,.383,.801],.065,_);for(const ee of[-1,1])n("black",[ee*.073,.315,-.196],[ee*.063,.798,-.444],.023,6),n("black",[ee*.117,.292,-.162],[ee*.141,.651,.331],.021,6),V&&(n("metal",[ee*.107,.358,-.117],[ee*.197,.26,-.085],.016,5),n("chalk",[ee*.152,.711,-.289],[ee*.162,.693,-.191],.012,5),n("chalk",[ee*.162,.693,-.191],[ee*.14,.672,-.064],.012,5),n("metal",[ee*.149,.677,.45],[ee*.14,.788,.687],.011,5));if(V){n("metal",[0,.799,-.227],[0,.835,-.227],.041,10),n("black",[.13,.375,.779],[.13,.39,.817],.043,10),n("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),n("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let ee=0;ee<5;ee++)l("metal",0,.384+.027*ee,-.086,.272,.011,.249)}}else if(l("black",0,.238,-.058,.394,.083,.65),l("paint",0,.365,-.309,.265,.137,.345,.91),W("paint",0,.487,.278,.224,.207,.471,-.109),l("midnight",0,.41,.06,.339,.238,.202),V)for(const ee of[-1,1]){n("chalk",[ee*.218,.521,.19],[ee*.225,.509,.313],.012,5);for(let me=0;me<4;me++)l("black",ee*.22,.465,.263+me*.026,.009,.049,.009,-.47)}if(V){l("black",0,.552,.693,.111,.109,.031,-.21),l("ivory",0,.512,.721,.149,.096,.021,-.21);for(let ee=-2;ee<=2;ee++)l("black",.023*ee,.512,.731,.012,.039,.008,-.21)}M(P,V);let te=0,N=0;for(const{g:ee}of u)te+=ee.attributes.position.count,N+=((ie=ee.index)==null?void 0:ie.count)??ee.attributes.position.count;const q=new Bt,X=new Uint16Array(N),O=new js(te*3,3),Q=new Gn(te*4,4,!0),ce=new Xn(te*4,4),oe=new Gn(te*4,4),ne=new it,J=ee=>Math.round(Math.sqrt(ee)*255);let ae=0,se=0;for(let ee=0;ee<u.length;ee++){const{mat:me,g:ge,o:ke}=u[ee],Le=me===en.paint?-2:me===en.chalk?-3:-1,ye=ke.joint??(ee<R?1:ee<H?2:ee<K?3:0),{position:Ne,normal:et}=ge.attributes;ne.set("#"+me[1]);const Xe=J(ne.r),f0=J(ne.g),rt=J(ne.b),p0=Math.round((me[2]||0)*100),Ge=ke.blink?7:ke.stop?6:me[3]||0;for(let $e=0;$e<Ne.count;$e++){const vt=ae+$e;O.setXYZ(vt,Ne.getX($e),Ne.getY($e),Ne.getZ($e)),Q.setXYZ(vt,et.getX($e),et.getY($e),et.getZ($e)),ce.setXYZW(vt,Xe,f0,rt,me[0]),oe.setXYZW(vt,Le,ye,p0,Ge)}if(ge.index)for(const $e of ge.index.array)X[se++]=ae+$e;else for(let $e=0;$e<Ne.count;$e++)X[se++]=ae+$e;ae+=Ne.count}return q.setAttribute("position",O),q.setAttribute("normal",Q),q.setAttribute("tint",ce),q.setAttribute("params",oe),q.setIndex(new Vt(X,1)),u.length=0,q}const E=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5","733442","d7aa32","212931","408e95","bbe4ed","c11a14","c89966","dadeda","e1bfa7","1f293c","e47829","476662","7b1526","3e7093","c89521","40824c","93487f","c64411","acbfd5","3a4a61","e55451","efd6c1","178289","85443b","c4d08a","a52c23","ffc05c","407c6f","cf9761","f8e2a2","15667a","622b31"].map(P=>new it("#"+P)),U=new WeakMap;function z(P,V){let $=U.get(P);$||($={time:V,speed:P.speed,until:-1},U.set(P,$));const _=V-$.time;return _<0||_>.25?$.until=-1:_>0&&$.speed-P.speed>1.1*_&&($.until=V+.21),$.time=V,$.speed=P.speed,P.speed<.16?1:Math.max(0,Math.min(1,($.until-V)/.09))}function j(){const P=E.length,V=[Object.create(null),Object.create(null)],$=[],_=new wt({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,vertexShader:`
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
    }`});function W(N,q,X){const O=new t1(q,X,P);return O.name=N,O.count=0,O.visible=!1,O.instanceMatrix.setUsage(yt),O.frustumCulled=!1,e.add(O),O}const Y=p.material.clone();Y.vertexShader=Y.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const S=W("Skyway · contacts",p.geometry,Y);function R(N,q){const X=V[+q];if(X[N.kind])return X[N.kind];const O=N.kind+(q?".near":".far"),Q=W("Skyway · "+O,T(N.kind,q),_),ce=oe=>new l0(new Float32Array(oe*P),oe).setUsage(yt);return Q.geometry.setAttribute("drive",ce(4)),Q.geometry.setAttribute("blink",new l0(new Int8Array(P),1).setUsage(yt)),Q.geometry.setAttribute("payload",new l0(new Uint8Array(P),1).setUsage(yt)),Q.instanceColor=ce(3),$.push(Q),X[N.kind]=Q,Q}const H=new Ce,K=new Yt(0,0,0,"YXZ");function te(N){N.visible=N.count>0,N.visible&&(N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0,N.geometry.attributes.drive.needsUpdate=!0,N.geometry.attributes.payload.needsUpdate=!0,N.geometry.attributes.blink.needsUpdate=!0))}return N=>{var X;const q=((X=t.uniforms.time)==null?void 0:X.value)??0;S.count=0;for(const O of $)O.count=0;if(N){for(const O of N.traffic)if(O.visible){const Q=(N.x-O.x)**2+(N.y-O.y)**2+(N.z-O.z)**2,ce=R(O,Q<169),oe=ce.count++;H.makeRotationFromEuler(K.set(O.grade,O.yaw,O.lean)).setPosition(O.x,O.y,O.z),ce.setMatrixAt(oe,H),ce.setColorAt(oe,E[O.style]),ce.geometry.attributes.drive.setXYZW(oe,Math.cos(O.spin),Math.sin(O.spin),Math.sin(O.bar),z(O,q)),ce.geometry.attributes.blink.setX(oe,i(O,q)),ce.geometry.attributes.payload.setX(oe,O.style%3),H.makeRotationFromEuler(K.set(O.grade,O.yaw,0)).setPosition(O.x,O.y+.012,O.z),S.setMatrixAt(S.count++,H)}}te(S);for(const O of $)te(O)}}let L,B,D,I;const F=d(),C=K2(e,t.uniforms),G=tc(e,t.uniforms,E,z);function Z(P,V,$){if((P==null?void 0:P.phase)==="dismount"){if((I==null?void 0:I.station)!==P.station){const{station:te,x:N,y:q,z:X,yaw:O,dir:Q,pedal:ce,spin:oe,crank:ne}=P;I={station:te,x:N,y:q,z:X,yaw:O,dir:Q,pedal:ce,spin:oe,crank:ne,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return I.time=$,I.ready=$+1,P}if(P||!V||!I||$<I.time)return I=null,P;const _=I.station,W=Math.cos(_.dockYaw),Y=Math.sin(_.dockYaw),S=V.x-_.x,R=V.z-_.z,H=Math.abs(S*W-R*Y),K=Math.abs(S*Y+R*W);return I.y<V.y+1.8&&H<.35&&K<1||(I.clock||$>=I.ready&&(H>un.halfWidth+.25||K>un.halfLength+.25))&&(tr(I,Math.min(.1,$-I.time)),!I.lift)?(I=null,null):(I.time=$,I)}return(P,V=0,$,_)=>{var R,H;const W=(R=P==null?void 0:P.bike)!=null&&R.sky?P.bike:null,Y=(H=P==null?void 0:P.fleet)==null?void 0:H.bikes;if(Y)for(let K=0;K<k.length;K++)Y[K]===W?k[K].root.visible=!1:w(k[K],Y[K]);L&&(L.root.visible=!1),B&&(B.root.visible=!1);const S=Z(W,P==null?void 0:P.p,V);F(S),C(W,$),W!=null&&W.traffic?(D??(D=j()))(W):D==null||D(null),G(W,V,$,_),S&&w(S.pedal?L??(L=r()):B??(B=h(k[1])),S)}}const eo=new pe;function e0(e,t,o,u,m,v){const l=2*Math.PI*m/4,s=Math.max(v-2*m,0),n=Math.PI/4;eo.copy(t),eo[u]=0,eo.normalize();const g=.5*l/(l+s),p=1-eo.angleTo(e)/n;return Math.sign(eo[o])===1?p*g:s/(l+s)+g+g*(1-p)}class $n extends gt{constructor(t=1,o=1,u=1,m=2,v=.1){const l=m*2+1;if(v=Math.min(t/2,o/2,u/2,v),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:t,height:o,depth:u,segments:m,radius:v},l===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const n=new pe,g=new pe,p=new pe(t,o,u).divideScalar(2).subScalar(v),b=this.attributes.position.array,f=this.attributes.normal.array,i=this.attributes.uv.array,y=b.length/6,x=new pe,c=.5/l;for(let a=0,r=0;a<b.length;a+=3,r+=2)switch(n.fromArray(b,a),g.copy(n),g.x-=Math.sign(g.x)*c,g.y-=Math.sign(g.y)*c,g.z-=Math.sign(g.z)*c,g.normalize(),b[a+0]=p.x*Math.sign(n.x)+g.x*v,b[a+1]=p.y*Math.sign(n.y)+g.y*v,b[a+2]=p.z*Math.sign(n.z)+g.z*v,f[a+0]=g.x,f[a+1]=g.y,f[a+2]=g.z,Math.floor(a/y)){case 0:x.set(1,0,0),i[r+0]=e0(x,g,"z","y",v,u),i[r+1]=1-e0(x,g,"y","z",v,o);break;case 1:x.set(-1,0,0),i[r+0]=1-e0(x,g,"z","y",v,u),i[r+1]=1-e0(x,g,"y","z",v,o);break;case 2:x.set(0,1,0),i[r+0]=1-e0(x,g,"x","z",v,t),i[r+1]=e0(x,g,"z","x",v,u);break;case 3:x.set(0,-1,0),i[r+0]=1-e0(x,g,"x","z",v,t),i[r+1]=1-e0(x,g,"z","x",v,u);break;case 4:x.set(0,0,1),i[r+0]=1-e0(x,g,"x","y",v,t),i[r+1]=1-e0(x,g,"y","x",v,o);break;case 5:x.set(0,0,-1),i[r+0]=e0(x,g,"x","y",v,t),i[r+1]=1-e0(x,g,"y","x",v,o);break}}static fromJSON(t){return new $n(t.width,t.height,t.depth,t.segments,t.radius)}}const kn=Math.PI,w0=2*kn,oc=(...e)=>new pe(...e),ac=["Pelvis","Chest","Head","L thigh","L shin","L foot","R thigh","R shin","R foot","L arm","L forearm","L hand","R arm","R forearm","R hand"];function Us(e=3209){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function zt(e,t,o){const u=[],m=[],v=[];for(let s=0;s<=t;s++)for(let n=0;n<=e;n++){const g=n/e,p=s/t,[b,f,i,y=g,x=p]=o(g,p);if(u.push(b,f,i),m.push(y,x),n&&s){const c=s*(e+1)+n;v.push(c-e-2,c-e-1,c,c-e-2,c,c-1)}}const l=new Bt;return l.setAttribute("position",new ht(u,3)),l.setAttribute("uv",new ht(m,2)),l.setIndex(v),l.computeVertexNormals(),l}function Ko(e,t){const o=Math.min(e.length-2,Math.floor(t*(e.length-1))),u=t*(e.length-1)-o;return Array.from({length:Math.max(e[o].length,e[o+1].length)},(m,v)=>O0.lerp(e[o][v]??0,e[o+1][v]??0,u))}function Za(e,t){const u=document.createElement("canvas");u.width=u.height=512;const m=u.getContext("2d"),v=m.createImageData(512,512),l=Us(e);for(let n=0;n<v.data.length;n+=4){const g=n/4%512,p=n/4/512|0,b=174+60*l()+14*Math.sin(g*1.57+p*.54)+10*Math.sin(p*1.57)-(g%32<1||p%32<1?16:0);v.data.set([b,b,b,255],n)}m.putImageData(v,0,0);for(let n=0;n<4500;n++){m.fillStyle=l()<.7?"rgba(22,19,17,.39)":"rgba(255,255,255,.63)";const g=l()*512,p=l()*512;if(m.fillRect(g,p,l()*1.3,1+l()*3),t&&n%28===0){m.fillStyle="rgba(20,31,36,.64)";for(let b=0;b<38;b++)m.fillRect(g+(l()-.5)*l()*25,p+(l()-.5)*l()*37,1+l()*3,l()*6)}}const s=new ea(u);return s.wrapS=s.wrapT=oa,s.anisotropy=4,s}function sc(e){const t=Za(201,!1),o=Za(523,!0),u=(v,l,s,n=0,g=null,p={})=>new Is({name:v,color:l,roughness:s,metalness:n,map:g,side:P0,...p}),m=(v,l,s=.59,n=t)=>u(v,l,s,0,n,{bumpMap:n,bumpScale:62e-5,roughnessMap:n});return{face:u("Lan · complexion",16777215,.67,0,e,{vertexColors:!0,bumpMap:t,bumpScale:13e-5}),glint:u("Corneal reflection",10862276,.23,0,null,{emissive:7702404}),neck:u("Throat",12090204,.78,0,null,{vertexColors:!0,bumpMap:t,bumpScale:12e-5}),skin:u("Skin",13077875,.71),nail:u("Nail bed",13735812,.48),lip:u("Lip seam",7486514,.65),hair:u("Black hair",1117969,.57),silk:u("Sheen",2169114,.49),strand:u("Flyaway",2167830,.54),coat:m("Petrol shell",3294539,.73),web:m("Harness",2631466,.68),cloth:m("Padded twill",4279124,.85),orange:m("Rescue orange",12931100,.78,o),rubber:u("Elastomer",1251613,.66),rim:u("Piping",5858920,.41,.2),alloy:u("Weathered titanium",8751238,.35,.68),body:u("Graphite",2699576,.35,.48),copper:u("Copper",13926726,.3,.65),tape:m("Reflective trim",11651506,.28),red:u("Cable",12793878,.42),lamp:u("Optical status",9240575,.19,0,null,{emissive:322559,emissiveIntensity:1.7}),glass:u("Black ceramic",528914,.18,.24)}}function ic(e,t,o=!1){const u=new Rt;u.name="Lan Nguyen";const m=ac.map((a,r)=>{const h=new Rt;return h.name=a,h.userData.joint=r,u.add(h),h}),v=new Map,l=Us(),s=t>0;let n,g;function p(a,r){n=a,g=r}function b(a,r,h=[0,0,0],d=[0,0,0]){r.rotateX(d[0]||0),r.rotateY(d[1]||0),r.rotateZ(d[2]||0),r.translate(...h);const w=[n,g,a].join("/");if(v.has(w)||v.set(w,[]),o&&!r.index){const k=r.attributes.position.count,M=k>65535?new Uint32Array(k):new Uint16Array(k);for(let A=0;A<k;A++)M[A]=A;r.setIndex(new Vt(M,1))}v.get(w).push(!o&&r.index?r.toNonIndexed():r)}function f(a,r,h,d,w=s?22:12){b(a,new Pt(1,w,Math.max(6,w>>1)).scale(...h),r,d)}function i(a,r,h,d=0,w){const k=d?new $n(...h,s?2:1,d):new gt(...h);b(a,k,r,w)}function y(a,r,h,d=s?6:4,w){const k=new E0(r.map(M=>oc(...M)));b(a,new tn(k,w??(r.length===2?1:(r.length-1)*(s?5:3)),h,d,!1))}function x(a,r,h=0,d=s?40:20,w=null){const k=(r.length-1)*(s?3:w?2:1);b(a,zt(d,k,(M,A)=>{const[T,E,U,z=0,j=0]=Ko(r,A),L=w0*M,B=h*(.64*Math.sin(.147*T+3*Math.cos(L)+.65*Math.sin(7*L))+.36*Math.sin(L*12+.065*T)),D=[j-(E+B)*Math.sin(L),T,z-(U+B)*Math.cos(L),2*M,A];return w&&w(D,T,L),D}))}function c(){for(const[a,r]of v){const[h,d,w]=a.split("/"),k=bo(r);if(k.scale(.001,.001,.001),w==="neck"){const A=k.attributes.position,T=[];for(let E=0;E<A.count;E++){const U=A.getY(E),z=Math.abs(A.getX(E)),j=1-.45*O0.smoothstep(U,.468,.529)-.1*O0.smoothstep(z,.056,.082);T.push(j,j,j)}k.setAttribute("color",new ht(T,3))}const M=new Ve(k,e[w]);M.name=a,M.userData={part:h,finish:w},M.castShadow=!0,M.receiveShadow=!0,m[+d].add(M),r.forEach(A=>A.dispose())}return v.clear(),{root:u,bones:m,materials:e}}return{set:p,put:b,sphere:f,box:i,cable:y,loft:x,finish:c,r:l,high:s}}const{sin:Se,cos:We,PI:Be,abs:ho}=Math,st=2*Be,v1=(...e)=>new pe(...e),He=(e,t)=>Array.from({length:e},(o,u)=>t(u)),rc={steel:[10726578,.27,.83],nickel:[14013898,.2,.72],graphite:[3423810,.35,.56],lacquer:[1053720,.146,.34],glass:[1521206,.16,.31],black:[1054234,.63],rubber:[2237219,.72],patina:[4353385,.47,.55],gold:[14193477,.27,.77],copper:[12016172,.31,.76],ceramic:[14934745,.29,.09],milk:[15656919,.51],saffron:[15233316,.33,.18],signal:[14629404,.36],mint:[7401184,.24,.2,3538881],fire:[16761678,.3,.12,16736295],plum:[9983185,.29,.11],denim:[3294293,.76],band:[5534068,.8],rib:[1845552,.79],carbon:[4477526,.5,.31],chalk:[14078653,.79],rain:[2179141,.55],tape:[12833477,.34,.29],orange:[14962972,.6],strap:[3027765,.83]},cc=["Soft-Halo","Cassette","Ceramic","DANCO","Isolator","Forearm","Cuff","Tee","Storm"];function lc(e){const t=new Rt,o=new Map,u=new Map;t.name=cc[e];let m=new Ce,v=t.name;function l(a,r,h,d){const w=m,k=v;m=m.clone().multiply(new Ce().makeRotationFromEuler(new Yt(...h)).setPosition(...r)),v=a,d(),m=w,v=k}function s(a,r,h=[0,0,0],d=[],w=[1,1,1]){const k=new Ce().makeRotationFromEuler(new Yt(...d)).scale(v1(...w)).setPosition(...h);r.applyMatrix4(k.premultiply(m)),r.index||r.setIndex(He(r.attributes.position.count,A=>A));const M=v+"/"+a;o.has(M)||o.set(M,[]),o.get(M).push(r)}const n=(a,r,h,d=0,w)=>s(a,d?new $n(...h,1,d):new gt(...h),r,w),g=(a,r,h,d)=>s(a,new Pt(1,20,14),r,d,h);function p(a,r,h,d,w=48,k=[0,0,0]){s(a,new Ke(h,h,d,w).rotateX(Be/2),r,k)}function b(a,r,h,d,w,k=st){s(a,new S0(h,d,9,Math.max(8,Math.ceil(72*k/st)),k),r,w)}function f(a,r,h,d,w=!1){const k=new E0(r.map(M=>v1(...M)));if(s(a,new tn(k,d??(r.length===2?1:r.length*4),h,8)),w)for(const M of[r[0],r.at(-1)])g(a,M,[h,h,h])}function i(a,r,h,d,w,k,M=0){const A=(w-k)*We(M)*.5,T=(w-k)*Se(M)*.5;f(a,[[r-A,h-T,d],[r+A,h+T,d]],k/2,1,!0)}function y(a,r,h,d=1.2){p("black",[a,r,h],d*1.19,d*.22,20),p("steel",[a,r,h+d*.155],d,d*.22,20),p("black",[a,r,h+d*.28],d*.52,d*.1,6)}const x={group:l,put:s,box:n,bulb:g,disc:p,ring:b,line:f,slit:i,bolt:y};[fc,pc,Ka,Ka,uc,dc,hc,Qa,Qa][e](x,e);for(const[a,r]of o){const[h,d]=a.split("/"),w=bo(r);if(w.scale(.001,.001,.001),!u.has(d)){const[M,A,T=0,E=0]=rc[d];u.set(d,new Is({name:d,color:M,roughness:A,metalness:T,emissive:E,emissiveIntensity:E?1.4:1,side:P0}))}const k=new Ve(w,u.get(d));k.name=a,k.userData.part=h,t.add(k),r.forEach(M=>M.dispose())}const c=new an().setFromObject(t,!0).getCenter(v1());for(const a of t.children)a.geometry.translate(-c.x,-c.y,-c.z);return t}function fc({put:e,line:t,group:o,box:u,disc:m,bolt:v,slit:l}){const s=(g,p,b=0)=>[Se(g)*(84+b),p+8*We(g)-6*We(2*g),We(g)*(97+b)],n=[[-9,2],[-12,1],[-13,-1],[-12,-4],[-9,-6],[-4,-7],[5,-7],[10,-6],[12,-4],[13,-1],[12,1],[9,2],[-9,2]];e("band",zt(128,12,(g,p)=>{const[b,f]=Ko(n,p);return s(g*st,b,f)}));for(const g of[-10,10])t("rib",He(85,p=>s(p*st/84,g,2)),1.6,150);for(const g of[-1,1]){for(let p=0;p<60;p++)t("tape",[s(p*.047*g,8,2),s((p+.56)*.047*g,8,2)],.31);for(let p=0;p<7;p++){const b=g*(.25+p*.419);o("Liner",s(b,0,-8),[0,b,0],()=>{u("rib",[0,0,0],[21,18,6],3);for(const f of[-4,4])m("gold",[f,0,-3],2.86,1.2,24)})}o("Hinge",s(1.48*g,0,0),[0,g*1.48,0],()=>{u("graphite",[0,0,1],[38,28,10],4),u("nickel",[0,0,6],[32,23,5],2),u("black",[0,0,8],[22,18,4],2);for(const p of[-2,-1,0,1,2])u(p===-2?"mint":"steel",[p*3,0,10],[1.5,12,1])});for(const p of[-4,-1,2])t(p===-4?"patina":"gold",He(33,b=>s(g*(.18+1.13*b/32),p+2*Se(b*.24),2.3)),.52,48)}t("black",[[91,-7,12],[104,-15,20],[112,-36,41],[95,-48,66],[62,-29,83],[48,-6,81]],2.15,67),t("saffron",[[91,-7,12],[103,-15,20],[109,-36,41],[94,-45,65],[61,-27,82],[48,-6,81]],.85,67),o("Buckle",[0,-14,-97],[0,Be,0],()=>{u("black",[0,0,0],[38,26,9],4);for(const g of[-1,1])u("graphite",[g*10,0,5],[17,25,6],2);u("saffron",[0,0,8],[11,12,4],1.7)}),o("Receiver",[0,2,98],[],()=>{u("rib",[0,0,1],[58,31,8],4),u("ceramic",[0,0,6],[54,28,10],4.6),u("graphite",[0,0,11],[36,17,3],1.5),u("black",[0,0,12],[35,15,2],1),l("mint",-6,0,13,13,2);for(let g=0;g<4;g++)m("nickel",[4+g*2.4,0,13],.64,.38,12);for(const g of[-22,22])v(g,0,11)})}function pc({group:e,put:t,disc:o,ring:u,box:m,line:v,bolt:l,slit:s}){const n=(g,p,b,f=112)=>[f*We(g),p+f*Se(g),b];for(const g of[-10,10])v("steel",He(49,p=>n(p*Be/48,66,g)),2.5,80);t("rubber",zt(80,28,(g,p)=>n(.16+g*(Be-.32),66,Se(p*st)*18,105+We(p*st)*8+Se(g*117)*.45)));for(const g of[-16,16])v("copper",He(49,p=>n(.19+p*(Be-.38)/48,66,g,107)),.98,64);for(const g of[-1,1])e(g===1?"Tape":"Monitor",[g*91,0,0],[0,g*Be/2,0],()=>{t("rubber",zt(152,32,(p,b)=>{const f=p*st,i=b*st,y=11+Se(f*43+Se(f*7))*.54;return[(32+We(i)*y)*We(f),(43+We(i)*y)*Se(f),-3+14*Se(i)]})),m("rib",[0,0,6],[60,76,6],3);for(let p=-7;p<=7;p++)m("black",[0,p*4,2.92],[38-ho(p)*2,1.2,.2]);m("graphite",[0,0,21],[86,108,29],13),m("black",[0,0,32],[79,101,18],9),m("saffron",[0,0,39],[76,97,12],6),m("rubber",[0,0,45],[66,86,4],2);for(const p of[-1,1]){for(const b of[-1,1])l(p*28,b*37,47,1.65);v("graphite",[[p*43,0,23],[p*45,28,23],[p*35,56,22],[p*16,64,22],[0,65,22]],4),o("steel",[p*42,0,24],7,4,32,[0,Be/2,0])}m("graphite",[0,67,22],[34,21,12],3);for(let p=-2;p<3;p++)m("black",[p*5,67,28],[3,12,1]);if(g===1){m("graphite",[0,4,47.5],[61,51,3],1.5),m("glass",[0,9,49],[55,30,3],1.5);for(const p of[-13,13])o("black",[p,9,51],11.5,1.5),u("copper",[p,9,52],8,1.8),o("milk",[p,9,52],5,1,12),o("black",[p,9,52.6],2.6,1,6);s("gold",0,-2,51,32,1);for(let p=-2;p<=2;p++)m(p===1?"signal":"nickel",[p*9,-15,50],[7,7,4],1);for(let p=0;p<12;p++)m(p<4?"mint":"carbon",[p*3.6-20,-30,47.1],[2,3+p*.42,.4]);o("gold",[14,-55,21],4,8,16,[Be/2,0,0]),v("black",[[14,-58,21],[22,-77,21],[50,-83,15],[65,-70,10]],2),v("saffron",He(157,p=>[60+5*We(p*st/12)+8*Se(p*Be/156),-70+p*.31,10+5*Se(p*st/12)]),1.58,240),v("black",[[65,-21.64,10],[60,-7,9],[51,-4,12],[38,-10,13]],2.15,38)}else{o("graphite",[0,0,47],31,3);for(let p=0;p<6;p++)u(p===5?"gold":"black",[0,0,49],8+p*4,1);o("saffron",[0,0,49],6,3);for(const p of[-35,35])s("steel",0,p,47,28,2)}})}function Ka({group:e,put:t,disc:o,ring:u,line:m,box:v,bolt:l,slit:s},n){const g=n===3,p=g?"lacquer":"ceramic",b=g?"steel":"gold",f=g?"fire":"mint";for(const[i,y,x,c]of[["graphite",15,-1.9,1.4],[b,15.4,-1.1,.6],["black",15.1,0,1.6],[p,15.1,1.25,1.2],["graphite",13.2,1.95,.42],[p,12.65,2.32,.66]])o(i,[0,0,x],y,c,96);u(p,[0,0,1.19],14.88,.72),u(b,[0,0,2.5],12.41,.25),o("ceramic",[0,0,-2.55],13.8,.25);for(const i of[4,6,8,10,12])u("gold",[0,0,-2.7],i,.18);for(let i=0;i<72;i++){const y=i*st/72;v("steel",[15.07*Se(y),15.07*We(y),-.03],[.39,.24,1.21],0,[0,0,-y]),i%3===0&&o("gold",[11*Se(y),11*We(y),-2.75],.4,.24,12),i%18===0&&l(14*Se(y+.17),14*We(y+.17),1.93,.5)}for(let i=0;i<4;i++)u(i===1?f:b,[0,0,2.7],10.85,.165,[0,0,i*Be/2+.14],Be*.414);if(g){for(const[i,y]of[[.68,"nickel"],[.17,"fire"]])m(y,[[-3.6,-4.4,2.72],[-3.6,4.4,2.72]],i),m(y,[[-3.6,4.4,2.72],[.8,4.4,2.72],[4,2.65,2.72],[4.3,0,2.72],[4,-2.65,2.72],[.8,-4.4,2.72],[-3.6,-4.4,2.72]],i);for(const i of[-1,1])s("gold",.1,0,2.77,4.9,.5,i*.91);for(let i=0;i<15;i++)v(i<4?"fire":"steel",[i*.62-4.34,-7.4,2.68],[.31,i%5?.85:1.42,.11])}else{v("graphite",[0,7.94,2.69],[4.1,1.12,.4],.19),v("saffron",[.95,7.94,2.91],[1.8,1.12,.52],.18),o("patina",[0,0,2.65],6.9,.2),o("black",[0,0,2.79],5.9,.18);for(let i=0;i<7;i++)s(i===3?"mint":"ceramic",i*1.2-3.6,0,2.95,1.32+Se(i*Be/6)*5.8,.66,Be/2);for(let i=0;i<4;i++)o("graphite",[i*1.1-1.65,-8.43,2.65],.24,.09,12)}for(const i of[-1,1])e(i===-1?"A":"B",[i*4.1,-13.25,-1.46],[],()=>{v("graphite",[0,0,0],[6.8,4.2,2.25],.68),v(b,[0,-1.6,.26],[5.8,2,1.7],.35);const y=(x,c,a=0)=>[x+(g?.58:2.1)*Se(Be*c)**2+c*(g?-1.2:1.7),-2.1-c*((g?10:13)+i*1.8),a-1.37*Se(st*c)+.6*c];t(g?"black":"copper",zt(4,32,(x,c)=>y(5.3*(x-.5),c)));for(let x=-3;x<4;x++)m(b,He(17,c=>y(x*.65,c/16,.05)),.096,32),v("gold",y(x*.65,1,.09),[.41,1.7,.15])})}function uc({box:e,group:t,disc:o,ring:u,slit:m,line:v,bolt:l}){e("black",[0,0,0],[76,111,25],11),e("steel",[0,0,-8],[71,108,15],7),e("carbon",[0,0,6],[70,106,18],8),e("graphite",[0,0,13],[64,101,9],4),e("rubber",[0,-5,17.5],[54,75,3],1.4),e("black",[0,26,19],[53,27,4],2),e("glass",[0,26,21],[48,21,2],1);for(let s=-7;s<8;s++)e(ho(s)<2?"mint":"patina",[s*2.8,26,22.25],[1.6,1.5+11*Math.exp(-s*s*.11),.45]);for(let s=0;s<9;s++)e(s%2?"rubber":"graphite",[0,-41+4*s,19],[49,3.4,4],1,[.17,0,0]);e("black",[0,-1,20],[51,19,3],1.4),m("steel",0,-1,21,45,8),m("rubber",0,-1,22,40,5),e("plum",[9,-1,25],[21,14,9],3);for(let s=-2;s<3;s++)e("black",[9+s*2.7,-1,29.5],[1,9,1]);for(const s of[-1,1]){for(const n of[-1,1])l(26*s,45*n,17.6,2);for(let n=-6;n<7;n++)e("black",[s*36,5*n,3],[5,2.8,17],1);e("saffron",[s*31,-28,15],[5,22,5],2)}for(let s=0;s<8;s++)e(s<3?"fire":"black",[-17+4.5*s,45,18],[2.7,4,.8]);t("Dial",[19,57,0],[-Be/2,0,0],()=>{o("black",[0,0,0],9,12),u("gold",[0,0,4],8.7,.95),o("graphite",[0,0,9],8,9);for(let s=0;s<26;s++)e("steel",[8*We(s*st/26),8*Se(s*st/26),9],[.8,.8,7]);m("fire",3.4,0,13.32,6,1.5)}),u("steel",[-22,56,0],7,1.7),v("copper",[[-24,58,0],[-36,66,-2],[-54,52,0],[-55,12,3],[-49,2,3],[-43,18,3],[-46,44,2],[-33,62,-2],[-22,57,0]],2.25,63,!0),e("plum",[-48,47,-1],[13,9,9],2,[0,0,-.35]),e("black",[0,0,-17],[31,92,5],2),e("steel",[0,5,-21],[26,84,6],2),e("rubber",[0,0,-24],[19,54,1])}function dc({group:e,put:t,box:o,disc:u,ring:m,bulb:v,line:l,bolt:s,slit:n}){const g=(p,b,f,i)=>u(p,[0,b,0],f,i,48,[Be/2,0,0]);for(const[p,b,f,i]of[["graphite",125,23,234],["steel",211,44,19],["black",233,49,30],["graphite",250,47,5],["gold",218,45,4],["graphite",18,34,22],["copper",3,31,10],["black",-7,32,11],["steel",-15,31,5]])g(p,b,f,i);for(let p=0;p<20;p++){const b=p*st/20;o("rubber",[48*Se(b),234,48*We(b)],[9,26,6],2,[0,b,0]),u("black",[39*Se(b),252.9,39*We(b)],3,1,8,[Be/2,0,0])}g("black",253,31,3),g("steel",255,24,2),g("rubber",257,21,2);for(const p of[-1,1]){const b=p===1?"saffron":"carbon";l("steel",[[p*26,29,0],[p*38,205,0]],8),l("graphite",[[p*34,138,0],[p*39,202,0]],11),l("gold",[[p*34,135,0],[p*34,141,0]],12);for(const i of[-1,1])l(i===1?"black":"signal",[[p*23,8,i*8],[p*40,63,i*9],[p*42,92,i*13],[p*41,150,i*25],[p*22,216,i*22]],3.5);for(let i=0;i<6;i++)o("black",[p*34,140+i*8,-4],[23,3,21],1.5);const f=(i,y,x=0)=>{const c=(.18+i*1.07)*p,a=42+y*150+Se(i*Be)*12+y*i*7,r=30+y*14+Se(y*Be)*5+x;return[Se(c)*r,a,We(c)*r]};t(b,zt(24,22,f));for(const i of[0,1])l("steel",He(13,y=>f(i,y/12)),1.74);for(const i of[0,1])l("graphite",He(13,y=>f(y/12,i)),2);for(const i of[.07,.83,.89])l("black",He(13,y=>f(y/12,i,.6)),2);for(const i of[.15,.75])s(...f(.22,i,.2),2.3);l("steel",[[p*12,26,-24],[p*17,192,-32]],8),l(p===1?"saffron":"patina",[[p*12,26,-24],[p*15,121,-31]],10)}o("rubber",[0,114,29],[16,171,15],4,[-.079,0,0]);for(let p=0;p<20;p++)o(p<6?"mint":"steel",[0,50+p*6.5,32+p*.53],[11,2.5,3]);o("rubber",[0,-49,0],[77,76,37],16),o("carbon",[0,-51,12],[69,69,25],10),o("saffron",[2,-51,24],[53,51,6],3,[0,0,.08]);for(const p of[-1,1])for(const b of[-1,1])s(20*p,-51+b*18,27,2);u("graphite",[0,-50,27],14,3),m("gold",[0,-50,29],11,1.8);for(let p=-2;p<=2;p++)n(p===-2?"mint":"black",0,-50+p*2.9,29.6,14,1.6);for(let p=0;p<5;p++){const b=p===4,f=[.95,1,.91,.75,.88][p],i=(p-1.5)*.08;e("Digit "+(p+1),b?[-33,-33,-3]:[(p-1.5)*19.4,-86+3*ho(p-1),2],[b?.19:.1,b?.56:i,b?-.87:i],()=>{function y(x){const c=[36,27,21][x]*f;x>2||e("Digit "+(p+1),[0,0,0],[x===0?.02:b?.37:.26+p*.053,0,b&&x?.25:0],()=>{const a=(b?20:17)-x*1.3;u("graphite",[0,0,0],a*.51,a,20,[0,Be/2,0]);for(const r of[-1,1])u("gold",[r*a*.5,0,0],a*.29,1.1,12,[0,Be/2,0]);o("black",[0,-c*.52,0],[a*.8,c-2,a*.83],5),o(x===2?"carbon":"ceramic",[0,-c*.52,3.8],[a*.94,c*.71,a*.6],4);for(const r of[-1,1])l("copper",[[r*3,1,8],[r*3,-c*.5,9],[r*3,-c,6]],.92);x<2?e("Digit "+(p+1),[0,-c,0],[],()=>y(x+1)):v("rubber",[0,-c,0],[a*.43,7,a*.44])})}y(0)})}}function hc({line:e,box:t,bulb:o,group:u,disc:m,ring:v}){const l=[[-2,15,0],[-6,18,0],[-12,16,-1],[-14,8,-2],[-11,-.8,-3],[-7,-10,-2],[-2,-14,0],[3,-15,2],[6,-11,3],[5,-7,3]];e("nickel",l,.86,108),e("gold",l.map(([s,n,g])=>[s,n,g+.65]),.31,108),u("Driver",[4.8,-6,3],[.17,0,-.32],()=>{o("ceramic",[0,0,0],[3.9,6,3.3]),m("graphite",[0,1,3.14],2.18,.58),v("gold",[0,1,3.39],2,.28);for(let s=-1;s<2;s++)for(let n=-1;n<2;n++)m("black",[s*.81,1+n*.82,3.44],.23,.08,8);m("mint",[0,-2,3.14],.42,.3)}),u("Counterweight",[-1.5,13.5,0],[.23,.15,.27],()=>{o("graphite",[0,-2,0],[2.52,4.2,2.37]),o("ceramic",[0,1,0],[2.91,4.6,2.76]),v("gold",[0,-2,0],2.37,.23,[Be/2,0,0]);for(let s=-1;s<2;s++)t(s===0?"mint":"gold",[s*.94,1,2.68],[.39,2.6,.12])})}function Qa({put:e,line:t,box:o,group:u,bolt:m},v){const l=v===8,s=l?"rain":"chalk",n=l?"strap":"band",g=[[0,214,125],[9,216,126],[58,207,126],[90,218,126],[153,189,108],[222,179,115],[271,174,119],[323,192,126],[382,202,136],[448,210,126],[486,217,114],[515,200,98],[538,155,84],[558,90,77],[564,76,68]],p=(f,i,y=0)=>{const[x,c,a]=Ko(g,i),r=Se(f*1.7+Se(f*3))*19,h=l?1:.87,d=2.8*Se(10*f+Se(x*.03))*Se(i*Be)**2+1.7*Se(18*f-.015*x)+3.3*Se(x*.09+5*Se(1.65*f))*Math.exp(-((i-.24)**2)*24),w=.85*Se(28*f+x*.04);return[(c*h+y+d+w)*Se(f),x+12*We(2*f)*(1-i)-Math.max(0,We(f))**6*i**8*(l?19:51),(a+y+d*1.25+w)*We(f)+r*.42*Se(Be*i)]};e(s,zt(140,84,(f,i)=>p((f-.5)*st,i)));for(const f of[.007,.027,.043])t(n,He(97,i=>p(i*st/96,f,1.4)),1.36,172);function b(f,i,y=0){const[x,c,a]=p(f,1),r=(l?9:5)*Se(i*3.14)+y+i*(l?14:3);return[x+r*Se(f),c+i*(l?74-29*We(f):16),a+r*We(f)]}e(l?"rain":"rib",zt(128,10,(f,i)=>b(f*st,i)));for(const f of[0,.91,1])t(l?f===.91?"orange":"strap":"rib",He(97,i=>b(i*st/96,f,1.5)),2.1,140);for(const f of[-1,1]){for(const y of[0,Be])t(n,He(31,x=>p(y+f*(1.54-.73*x/30),.55+.45*x/30,1)),1.66,73);t(n,He(42,y=>p(f*(1.52+.08*Se(y*.19)),.01+.57*y/41,1.2)),2.54,72);const i=l?[[0,48,45],[19,47,44],[55,47,47],[60,58,56],[99,62,53],[178,67,58],[220,71,65],[256,64,62],[293,75,67],[365,81,75],[434,85,80],[480,95,77],[527,85,66],[555,61,50],[571,22,28],[575,0,0]]:[[0,76,58],[9,76,59],[48,83,64],[116,92,75],[143,82,70],[172,61,49],[194,31,26],[198,0,0]];u(f>0?"Left sleeve":"Right sleeve",[f*172,l?-29:319,0],[0,0,f*(l?.19:.38)],()=>{function y(c,a,r=0){const[h,d,w]=Ko(i,a),k=f*(l?116:72),M=Se(a*Be)**2,A=3.5*Se(h*.096+4*Se(c)+2*We(c*2))*M+1.33*Se(9*c-h*.051);return[k+(d+r+A)*Se(c),h,(w+r+A)*We(c)-17*M]}const x=(c,a,r,h)=>e(c,zt(64,Math.ceil((r-a)*56),(d,w)=>y(st*d,a+(r-a)*w,h)));if(x("rib",0,.134,0),x(l?"rain":"denim",.134,.45,0),x(l?"tape":"band",.45,.501,0),l)x("orange",.501,.616,0),x("rib",.616,.678,0),x("orange",.678,1,0);else if(x("denim",.501,1,0),f===-1){e("strap",zt(20,20,(c,a)=>y(-.35+.81*c,.57+.21*a,2.5)));for(let c=0;c<3;c++)t(c===0?"tape":"signal",He(8,a=>y(-.21+.5*a/7,.61+c*.047,4)),2,16)}for(const c of[.01,.12,.45,.501])t("strap",He(45,a=>y(a*st/44,c,1.8)),1.68,84);for(const c of[.52,2.78])t("strap",He(32,a=>y(c*f,a*.84/31,2.1)),1.47,64)})}if(l){const f=He(57,c=>p(0,c/56,5)).concat(He(10,c=>b(0,(c+1)/10,5)));t("rib",f,10,130),t("steel",f.map(([c,a,r])=>[c,a,r+8]),2.7,110);for(const c of[-1,1]){t("strap",He(48,r=>p(c*.14,r/47,4)),3.1,83),t("tape",He(30,r=>p(c*(.153+r*.031),.737+.024*r/29,4)),4,64);const a=(r,h,d=7)=>p(c*(.23+.69*r),h*.183+.157+r*.036,d);e("strap",zt(28,18,a)),e("rain",zt(28,12,(r,h)=>a(r,.78+h*.26,12)));for(const r of[0,.8,1])t("strap",He(22,h=>a(h/21,r,14)),2.82,48);for(const r of[.18,.8])m(...a(r,.866,15),3.2);if(c===1){const r=a(.79,.14,9);o("rubber",r,[18,11,6],3);for(let h=0;h<3;h++)o("steel",[r[0]-5+h*5,r[1],r[2]+3],[1.3,5,1])}}const[i,y,x]=p(0,.775,14);o("steel",[i,y,x],[14,20,12],3),o("orange",[i,y-22,x+6],[12,42,8],3),t("strap",[p(-.35,.642,2),p(-.35,.635,21),p(-.37,.594,21),p(-.37,.588,2)],5),t("orange",He(13,c=>p(-.41+.07*c/12,.619,24)),1.7,18);for(let c=0;c<7;c++)t(c===0?"orange":"tape",He(19,a=>p(Be+(a/18-.5)*1.25,.649-c*.016,3)),1.6,32)}for(const f of[!1,!0]){const i=f?Be:.53,y=f?2.21:1,x=(c,a)=>p(i+y*c,.609+y*a,4);for(let c=-4;c<=4;c++){const a=ho(c)>2?l?"orange":"signal":l?"tape":"denim",r=.0134*(5-ho(c));t(a,He(10,h=>x(c*.043+(h/9-.5)*.047,r*(h/4.5-1))),2.22*y,17)}t(l?"tape":"rib",He(18,c=>x((c/17-.5)*.406,-.081)),1.9*y,35)}}function mc(e,t){const o=[];function u(m,v,l,s,n,g=!1){const p=[],b=new pe(m,v,l),f=[];function i(U,z="17242a",j=.36,L=0,B=.38){f.push([U.attributes.position.count,-2-B]),U.rotateY(s),U.translate(m,v,l),p.push({g:U,mat:[L?10:j>.4?11:12,z,j,L],gain:1,o:{}})}const y=(U,z,j,L,B,D,I,F,C)=>i((Math.min(U,z,j)<.005?new gt(U,z,j):new $n(U,z,j,1,Math.min(.004,U*.15,z*.15,j*.15))).translate(L,B,D),I,F,C),x=g?.224:n===3?.138:.3,c=g?.159:n===3?.13:.19,a=c*.5,r=(U,z,j,L,B,D,I=.73)=>i(new Ke(L,L,B,24).translate(U,z,j),D,I),h=(U,z,j)=>i(new tn(new E0(U.map(L=>new pe(...L))),24,z,7),j,.06,0,.59);n===4&&y(.17,1.02,.16,0,-.51,0,"657974",.71),y(x,.032,c,0,.016,0),y(x-.01,.002,c-.01,0,.033,0,"c29253",.77),y(x-.014,.006,c-.014,0,.037,0,"4a5961",.5),y(x*.76,.008,.002,0,.018,a,"060b11"),y(x*.69,.002,.002,0,.018,a+.001,"80fff9",0,2);for(const U of[-1,1])for(const z of[-1,1])r(U*(x/2-.016),.04,z*(a-.016),.0032,.0015,"b3bbc0"),r(U*(x/2-.016),.0409,z*(a-.016),.0016,4e-4,"151d21",0);for(let U=0;U<9;U++)y(.003,.001,.011,-x*.32+U*.005,.04,a-.022,"0a1016");for(let U=0;U<3;U++)y(.008,.004,.01,x*.21+U*.011,.041,a-.021,U?"151c21":"ff8236",.14,U?0:2);const d=a-.021;y(x*.21,.004,.006,0,.041,d,"cbf6ff",0,2);const w=o.length;t.uniforms.inspection.value[w].set(m+Math.sin(s)*d,v+.044,l+Math.cos(s)*d);const k=lc(n),M=n===0?.134:n===5?.265:n===1?.197:n===3?.118:.109;if(n===3){r(0,.044,-.024,.029,.008,"0d1a1d"),r(0,.078,-.024,.005,.06,"c39058");for(const U of[-1,1])y(.003,.06,.004,U*.007,.077,-.024,"8899a1",.78);y(.017,.017,.025,0,.109,-.016,"202b2d")}else if(n===5||n===4)r(0,.043,0,n===5?.061:.033,.006,"131b20"),r(0,.049,0,n===5?.042:.024,.006,"a77843");else{const U=g?.17:.311,z=g?-.062:-.07;r(0,.044,z,.016,.008,"10161d"),r(0,(U+.044)/2,z,.007,U-.044,"a68056"),y(.017,.012,g?.036:.088,0,U,g?-.072:-.035,"233641",.47),y(.058,.011,.023,0,U+.009,g?-.077:0,"11191d")}for(const U of k.children){const z=U.geometry,j=U.material;n===3&&z.rotateX(-.22),n===0&&z.rotateX(.5),n===5&&z.rotateZ(Math.PI),z.translate(0,M,0),i(z,j.color.getHexString(),j.metalness,j.emissiveIntensity>1?2:0,j.roughness),j.dispose()}g&&h([[.106,.02,.026],[.119,.02,.027],[.122,.006,-.03],[.115,.004,-.091],[.094,.008,-.111],[.077,.006,-.19],[.079,.008,-.212]],.003,"eb7731");const[[,A]]=H0({parts:p});let T=0;for(const[U,z]of f){const j=T+U;for(;T<j;T++)A.attributes.params.setXY(T,-1.05-w*.08,z)}const E=new Ve(A,t);E.name="Display "+n,e.add(E),o.push([E,b])}return u(24.427,.771,6.224,.08,0,!0),u(26.912,1.284,21.12,-Math.PI/2,5),u(26.866,1.284,21.648,-2.12,1),u(41.305,1.023,30.942,Math.PI,4),u(24.887,1.102,41.075,Math.PI,3),m=>{for(const[v,l]of o)v.visible=l.distanceToSquared(m)<83}}const gc=new pe(0,1,0),vc=new pe(0,-.033,-.073);function bc(e,t,o,u){return u.set(t*.269,e.pedal?1.023:1.01,.166).sub(vc).applyAxisAngle(gc,e.bar).addScaledVector(xc,-.59).divide(o)}const xc=new pe(0,0,1);function Ja(e,t,o,{ell:u,line:m}){const v="1a2127",l="303938",s="866744",n=(p,b,f,i,y,x,c)=>u(p,b*e,f,i,y,x,c,o,12,6);if(n(v,0,0,.004,.034,.03,.029),n(v,0,.005,-.034,.044,.022,.052),n(l,0,.008,-.065,.045,.014,.025),t){n(v,0,-.011,-.096,.042,.024,.018),n(v,0,-.035,-.106,.04,.023,.012),n(v,-.036,-.028,-.028,.015,.026,.022);return}const g=(p,b,f)=>{for(let i=0;i<b.length;i++){const y=b[i];i&&m(p,b[i-1],y,f,o,8),u(p,...y,f,f,f,o,8,4)}};for(let p=0;p<4;p++){const b=e*(-.031+.0205*p),f=.0105-4e-4*p,i=[];for(let y=0;y<=7;y++){const x=y*(.392-.014*p);i.push([b,-.033+.035*Math.cos(x),-.073-.035*Math.sin(x)])}g(v,i,f),n(l,b*e,.016,-.064,.009,.006,.015),n(s,b*e,.011,-.086,.006,.003,.003)}g(v,[[-.019*e,0,-.012],[-.035*e,-.018,-.031],[-.04*e,-.041,-.036],[-.037*e,-.059,-.048],[-.029*e,-.067,-.071]],.013)}const Co=new Set(["probe","check","array","letters","credit"]),Gt=(...e)=>new pe(...e),{sin:En,cos:yc}=Math,es=Gt(-.017,-.077,.069),ia=Gt(-.078,-.104,-.119),U1=Gt(.056,-.066,-.08),wc=Gt(-.04,.059,-.026),ra=[3.67,[-135,-143,-172],70,61,79];function kc(){const e=An(5,ra);e.stamp(-19,-77,69,22,22,22,0),e.segment([[-20,-78,66,19],[-12,-99,35,17],[13,-99,12,17]],0),e.stamp(20,-98,11,37,15,28,0),e.stamp(-22,-86,28,13,21,26,0),e.segment([[-23,-79,42,13],[-23,-65,21,12],[-22,-49,6,11],[-12,-39,-6,10],[3,-37,-19,9.5],[12,-31,-25,8.8]],0);for(let t=0;t<4;t++){const o=-6+18.8*t,u=9.6-.46*t,m=[-64,-68,-56,-38][t];e.segment([[o-5,-99,21,u+4],[o,-99,-5,u+2],[o+8,-97,m*.47,u],[o+17,-93,m*.8,u-.36],[o+25,-88,m,u-1.1]],0)}return e.mesh()}function Mc(){const e=An(6,ra);return e.stamp(0,0,0,24,24,24,0),e.segment([[0,0,2,21],[-5,-5,-25,20],[-17,-15,-54,19]],0),e.stamp(-13,-18,-43,18,36,30,0),e.stamp(-26,-9,-32,17,20,23,0),e.segment([[-25,-9,-26,16],[-46,-20,-40,13],[-67,-28,-53,12],[-80,-38,-68,10],[-83,-55,-87,9]],0),e.segment([[-15,6,-38,13],[-26,5,-64,11],[-35,-10,-90,10],[-39,-26,-103,9],[-46,-42,-101,8.6],[-53,-55,-99,8]],0),e.segment([[-12,-8,-45,13],[-17,-14,-74,11],[-23,-32,-97,10],[-31,-53,-98,9.4],[-49,-67,-86,9],[-61,-72,-84,8]],0),e.segment([[-9,-25,-43,13],[-10,-34,-68,10],[-13,-51,-86,9],[-26,-65,-83,8],[-39,-69,-68,7.8],[-41,-63,-58,7]],0),e.segment([[-6,-42,-34,10],[-6,-50,-57,8],[-9,-65,-70,7.7],[-20,-76,-63,7.4],[-31,-73,-51,6.8]],0),e.mesh()}function ts(e=!1){const t=An(e?14:7,ra);t.stamp(0,0,0,25,22,23,0),t.stamp(-17,-8,-40,34,18,35,0),e?t.segment([[-15,-6,-26,18],[-35,-25,-44,14],[-46,-53,-52,11],[-54,-74,-62,10],[-57,-76,-82,9]],0):t.segment([[-15,-6,-26,18],[-37,-16,-41,14],[-55,-29,-60,11],[-61,-42,-65,9]],0);for(let o=0;o<4;o++){const u=-47+o*18,m=9.9-o*.76;t.segment([[u+8,-9,-39,m+5],[u,-13,-67+o*3,m+1],[u-6,-23,-93+o*8,m],[u-11,-40+o*2,-110+o*12,m-.6],[u-15,e?-56-o*.71:-56+o*3,-118+o*15,m-1]],0)}return t.mesh()}function b1({j:e,job:t,far:o,skin:u,pos:m,point:v,idx:l,ell:s,box:n,line:g}){const p=t==="fibre",b=t==="probe",f=t==="credit",i=t==="letters";if(o)p&&!e?s(u,.031,-.02,-.049,.041,.045,.066,2):e?s(u,-.023,-.02,-.043,.041,.045,.061,2):s(u,.011,-.092,.007,.051,.023,.078,2);else{const y=p&&!e,{p:x,indices:c,shade:a}=y?ts(!0):e?f||i?ts(f):Mc():kc(),r=m.length/3,h=new it("#"+u);for(let d=0;d<a.length;d++)v((y?-1:1)*x[3*d],x[3*d+1],x[3*d+2],h,2,a[d]);if(y)for(let d=0;d<c.length;d+=3)l.push(r+c[d],r+c[d+2],r+c[d+1]);else for(const d of c)l.push(d+r);if(p&&!e)return;e?!f&&!i&&(s("be826b",-.09,-.051,-.082,.002,.009,.006,2,10,5),s("c79179",-.049,-.048,-.108,.0055,.007,.0022,2,10,4)):s("c18c78",.006,-.027,-.019,.006,.002,.007,2,10,4)}if(!(p&&!e)){if(e){if(i)return;if(f){n("cea765",-.068,-.066,-.102,.088,.003,.055,5),n("353c44",-.068,-.064,-.094,.085,.002,.009,4),n("86eac9",-.094,-.064,-.116,.011,.002,.009,6);return}const y=wc,x=c=>y.clone().lerp(ia,c).toArray();if(p){for(const c of[-1,1]){const a=x(.73),r=x(.88);a[0]+=.005*c,r[0]+=.004*c,g(c<0?"db8427":"232832",x(.11),a,.006,4,9),g("bbbab1",a,r,.003,5,8),g("e7d5a1",r,x(1),.0021,5,8)}s("8e8a7c",...x(.11),.007,.007,.007,5,8,3);return}g(b?"c38132":"36404c",x(0),x(.765),b?.0095:.008,4,12),g("273230",x(.33),x(.68),.0102,4,12),g("a9a398",x(.756),x(.845),.006,5,10),g("d9d3b9",x(.84),x(1),.0026,5,8),g(b?"ff7a25":"77d8f7",x(.21),x(.248),.0098,6,12),s("263338",...x(0),.009,.009,.009,4,9,4);return}if(!i){if(n("28323a",.107,-.065,-.039,.227,.029,.171,4),b){n("215d4e",.107,-.046,-.039,.199,.012,.145,4),n("16272d",.107,-.036,-.039,.073,.019,.073,4),n("a0adb3",.107,-.023,-.039,.054,.01,.054,5);for(let y=0;y<8;y++){for(const x of[-1,1])n("bf9258",.076+.009*y,-.038,-.039+.046*x,.006,.011,.019,5);n("c09150",.055+.015*y,-.04,.031,.008,.009,.014,5)}for(let y=0;y<3;y++)n("1c2432",.173,-.036,-.077+.038*y,.033,.012,.021,4);if(n("6dddc4",.031,-.035,-.083,.017,.009,.014,6),!o)for(let y=0;y<7;y++)n("968357",.04+.002*y,-.039,-.083+.012*y,.0012,.001,.058,5),n("26373b",.026,-.036,-.068+.013*y,.016,.009,.007,4)}else{n("16363a",.107,-.048,-.039,.203,.006,.139,4);for(let y=0;y<7;y++){const x=.064+.029*yc(y*1.36);n(y%3===0?"e4a045":"6dddc4",.024+x*.5,-.043,.012-y*.017,x,.002,.006,6);const c=.014+.084*Math.abs(En(y*.314));n(y<5?"6dddc4":"e4a045",.13+y*.009,-.043,.016-c*.5,.006,.002,c,6)}}if(!o)for(const y of[.003,.211])for(const x of[-.115,.037])s("807767",y,-.05,x,.003,.001,.003,5,8,3)}}}function zc(e,t,o,u,m,v){const{job:l,c:s,lift:n,beat:g,move:p,active:b}=o,f=l==="probe",i=l==="letters",y=l==="credit",{upper:x,fore:c}=e.shape,a=e.boardFrame??(e.boardFrame=new Ce),r=e.toolFrame??(e.toolFrame=new Ce),h=.18+.114*n+.041*p;t||a.makeRotationFromEuler(new Yt(h,-.103+.071*p,.051-.054*g,"YXZ"));const d=Gt(-.135+.019*p,1.047+.055*n+.016*g,-.34-.016*p+.02*n),w=d.clone().sub(u);if(t){const k=s*(f?1.08:1.43),M=Math.floor(k),A=k-M,T=F=>{const C=Math.max(0,Math.min(1,F));return C*C*(3-2*C)},E=T((A-.29)/.58),U=F=>3.5+3.5*En(F*1.9),z=U(M)+(U(M+1)-U(M))*E,j=En(Math.PI*T((A-.16)/.84))**2,L=(1-b)*.063+b*j*.044,B=y?Gt(-.068,-.086,-.102):i?Gt(-.062,-.065,-.118):ia,D=y?Gt(.143,-.033+L+.017*g,-.025):i?Gt(.123+.028*p,-.043+L,.016-.064*p):f?Gt(.076+z*.009,-.0315+L,.007):Gt(.054+z*.012,-.0405+L,.012-.017*(2+En(M)+(En(M+1)-En(M))*E));r.makeRotationFromEuler(new Yt(y||i?.28:.417-.047*g,.45+.067*p,-.32+.085*g,"YXZ")),v.copy(D).applyMatrix4(a).sub(B.clone().applyMatrix4(r));const I=v.clone().sub(u);I.length()>x+c-.004&&v.copy(u).add(I.setLength(x+c-.004)),r.setPosition(v)}else{const k=x+c-.018;w.length()>k&&d.copy(u).add(w.setLength(k)),a.setPosition(d.sub(es.clone().applyMatrix4(a))),v.copy(es).applyMatrix4(a)}return m.copy(qt(u,v,t?Gt(1.1,-.64,.54):Gt(-.32,-1,.19),x,c)),o.support??(o.support=[]),o.support[t]=t?r:a,0}const o0=(...e)=>new pe(...e),{cos:mo,sin:U0,min:ro,max:Uo}=Math,Es=[[28,9.05,1.51],[8.6,9.38,1.645],[-10.9,8.85,1.49],[-29,7.78,1.16]],Os=o0(.058,-.04,.065),co=o0(-.069,.148,.062);function Hs(){const e=An(4),t=(...o)=>e.stamp(...o,0);t(58,-40,65,20,23,20),t(57,-26,49,21,28,24),t(55,-10,32,18,33,22),t(53,-3,16,15,38,25),t(51,.5,2,12.7,35,16),t(37,3,48,15,23,15),e.segment([[44,-9,51,15],[32,11,48,13.2],[16,21,49,11.6],[-1,26,48.7,10.4],[-14,29,46.7,10],[-26,30,40,9.7],[-36,29,31,9]],0);for(const[o,u,m]of Es){const v=[[52,.83*o,20,u+2.8],[50,o,4,u+1.66]];for(let l=0;l<=6;l++){const s=l/6,n=m*s,g=u+.69-1.61*s,p=38+g+.39;v.push([mo(n)*p,o-4*s*s,-U0(n)*p,g])}e.segment(v,0)}return e.mesh()}const E1=(e,t)=>e.setX(e.x*t);function Pc({id:e,j:t,far:o,skin:u,form:m,add:v,ell:l,pos:s,idx:n,point:g}){const p=t?1:-1;if(o)l(u,.055*p,-.017,.04,.021,.043,.046,2),l(u,.046*p,0,-.009,.018,.04,.034,2),l(u,.018*p,-.006,-.041,.031,.035,.013,2);else{const{p:y,indices:x,shade:c}=Hs(),a=s.length/3,r=new it("#"+u);for(let d=0,w=0;d<c.length;d++,w+=3){const k=y[w],M=y[w+1],A=y[w+2],T=ro(1,.6+Uo(0,Math.hypot(k,A)-.038)*29),E=M+.004*ro(1,Uo(0,-A/.046)**3),U=ro(Math.abs(E-.0182),Math.abs(E+.0012),Math.abs(E+.02)),z=1-.48*ro(1,Uo(0,(.012-A)*70))*Math.exp(-((U/.00216)**2));g(p*k,M,A,r,2,T*z*c[d])}for(let d=0;d<x.length;d+=3)n.push(a+x[d],a+x[t?d+1:d+2],a+x[t?d+2:d+1]);const h=(d,w,k,M)=>{const A=new Pt(1,9,5).scale(.00132,M,.0062).rotateY(d*p);v("cb9076",A.translate(p*k*mo(d),w,-k*U0(d)),2)};for(const[d,w,k]of Es)h(k-.045,.001*(d-3.8),.001*(36+2*w),55e-5*w);h(-2.357,.029,.0563,.0055)}const b=e===105?"e6d7b3":e===36?"514459":e===37?"913d3c":"2e7675",f=(y,x,c,a=!1)=>m(y,c.map(([r,h,d])=>[.001*r,.001*h,.001*h,0,0,d]),x,22,null,a);f(b,26,o?[[-68,33],[-45,38],[49,38],[65,42]]:[[-69,30],[-67,33],[-63,34],[-46,38,.92],[-38,38,.75],[38,38,.78],[44,38],[60,41],[65,41,.72]],!0),f("d4ab68",5,[[52,40],[54,41.6],[63,42.3],[65,41]]),f("203337",4,[[64,42],[68,42],[71,37],[72,36]],!0),o||(f("d3a972",5,[[-53,36.8],[-51,37.5],[-49,37.6]]),f("498383",26,[[71,29],[73,29],[73,27],[71,26]]),l("a87b47",-.01*p,.072,.01,.0076,.0037,.0076,5));const i=[o0(-.01,.071,.01),o0(-.015,.107,.014),o0(-.021,.122,.019),o0(-.034,.132,.032),co.clone()].map(y=>E1(y,p));v("e5c987",new tn(new E0(i),o?4:13,.0038,o?5:9,!1),4),o||l("4d3427",p*co.x,co.y,co.z,.00312,.00312,.00312,4)}const ns=e=>(e=ro(1,Uo(0,e)),e*e*(3-2*e));function Sc(e,t,o,u,m,v,l){if(v){const c=v.drinkActive??m;m=v.drinkActive=c+(m-c)*(1-Math.exp(-l*4.4))}const s=u==="date",n=s||e>=104,g=e===36?-1:1,p=n?(t/8.64+.5*(e%2))%1:(t*(.099+.004*(e%6))+e*.173)%1,b=(c,a)=>ns((p-c)/(a-c)),f=(b(.024,.192)-b(.408,.613))*m,i=(b(.072,.244)-b(.374,.544))*m,y=(b(.19,.25)-b(.363,.414))*ns((i-.84)/.16),x=.5+.5*mo(o*1.91);return{job:u,c:o,active:m,move:x,cupArm:g===1?1:0,sipFocus:f,lift:i,seal:y,chat:n&&p>.61&&p<.94,lean:.03+.053*f,pitch:-.036-.166*f+.128*y,yaw:(s?g*(.33+.07*U0(t*.92)):.155*U0(o*.87))*(1-f)-g*.083*f,turn:(s?g*.19:.061*U0(o*1.94))*(1-.8*f),smile:n?.43:.076}}const Ac=o0(0,-1,0),g0=o0(),os=o0(),To=o0(),x1=o0(),as=o0(),y1=new Zt,ss=new Zt,jc=new Yt;function Ic({id:e,rig:t,shape:o,mat:u},m,v,{c:l,lift:s,seal:n,sipFocus:g}){const p=v?1:-1,b=v?12:9,f=t[b+2],i=u.uniforms.expression.value;i.x+=(.245-i.x)*n,i.y+=(1-i.y)*n*(.19+.08*U0(4*l)),i.z*=1-.78*g,i.w-=(.56-.32*n)*g,u.uniforms.affect.value.x*=1-.83*n,f.makeRotationFromEuler(jc.set(.036+.268*s+.024*U0(2*l),p*(.36+.192*s+.054*mo(l)),p*.05*s,"YXZ")),g0.copy(co).multiplyScalar(-1),E1(g0,p).applyMatrix4(f),os.set(0,.04,-.082).applyMatrix4(t[2]).add(g0),g0.set(p*(.112+.017*mo(l)),.26+(e>=104?.064:0)+.015*U0(l*1.28),-.347+.012*U0(l)),g0.add(To.setFromMatrixPosition(t[0])).lerp(os,s),g0.z-=.047*s*(1-s)*4,f.setPosition(g0),E1(To.copy(Os),p).applyMatrix4(f);const y=qt(m,To,g0.set(p*.45,-1,.34),o.upper,o.fore);x1.subVectors(y,m).normalize(),as.subVectors(To,y).normalize(),y1.setFromUnitVectors(Ac,x1),t[b].makeRotationFromQuaternion(y1).scale(g0.set(1,o.upper/St.upper,1)).setPosition(m),ss.setFromUnitVectors(x1,as).multiply(y1),t[b+1].makeRotationFromQuaternion(ss).scale(g0.set(1,o.fore/St.fore,1)).setPosition(y)}const mt=(...e)=>new pe(...e),is=()=>new Zt,Qo=mt(0,1,0),Tc=mt(1,0,0),rs=mt(0,0,1),{sin:yn,cos:Eo}=Math,w1=new Map;function ca(e){if(w1.has(e))return w1.get(e);const t=[],o=[],u=[],m=(...p)=>o.push(p),v=(...p)=>u.push(p);if(e===8||e===9){t.push(-36,-21,67),m(...t,23,20,23),m(-24,-21,40,24,21,32),m(-4,-18,16,25,17,38),m(18,-15,4,21,14,38);for(let p=0;p<4;p++){const b=-25+19.4*p,f=[89,96,88,71][p],i=[9,9.2,8.6,7.5][p];v([10,-15,b+6,i+4],[29,-12,b,i+1.3],[f*.64,-10,b-5,i],[f*.87,-9,b-8,i-.28],[f,-8,b-10,i-1.14])}e===9?v([-33,-13,45,15],[-23,1,34,12],[-9,19,29,11],[8,22,22,10],[26,18,17,9]):v([-36,-17,41,15],[-25,3,30,13],[-14,19,22,11],[-10,37,16,10],[-9,50,10,9])}else if(e===10||e===11){const p=e===10,b=p?30:17,f=b+22;t.push(f,-22,b+41),m(...t,20,22,23),m(f,-8,b+20,20,30,25),m(b+16,-2,b,18,37,25),m(b+14,0,1,14,37,26);for(let i=0;i<4;i++){const y=29-i*19.5,x=[9.1,9.35,8.83,7.8][i];if(p)v([45,y*.84,7,x+4],[42,y,-20,x+2],[39,y,-36,x+1],[24,y-2,-49,x],[3,y-3,-50,x-.44],[-13+3*i,y-4,-49,x-1.2]);else{const c=[[32,y*.81,14,x+3]];for(let a=0;a<=7;a++){const r=a/7,h=r*(2.63-.033*i*i);c.push([(b+x+2-2.8*r)*Eo(h),y-3*r,-(b+x+2-2.8*r)*yn(h),x+1-2*r])}v(...c)}}v([f-7,-10,b+24,15],[b-3,8,b+16,14],[0,19,b+12,11],[-b+6,24,b+10,10],[-b-8,28,b-3,9.2])}else if(e===12){t.push(-7,-77,24),m(...t,23,22,23),m(-3,-61,6,34,20,24),m(1,-52,-13,37,16,22),v([11,-64,28,16],[18,-37,39,13],[20,-15,46,10],[17,6,47,9]);for(let p=0;p<4;p++){const b=29-p*19,f=9.4-p*.39;v([b*.81,-52,-16,f+2],[b,-44,-35,f+1],[b,-26,-53,f],[b,-11,-56,f-.4],[b,2+p%2*7,-50,f-1.1])}}else{t.push(47,102,-24),m(...t,21,22,21),m(33,75,-28,29,31,20),m(16,46,-30,34,24,17),v([25,71,-18,16],[0,59,-15,13],[-21,44,-12,11],[-34,29,-10,9.2]);for(let p=0;p<4;p++){const b=-12+19*p,f=9.4-p*.41;v([b,46,-31,f+3],[b-8,28,-37,f+1],[b-13,10,-31-3*p,f],[b-14,3+2*p,-16-6*p,f-.33],[b-10,6+2*p,-8-5*p,f-1])}}const l=[...o,...u.flat()],s=[0,1,2].map(p=>Math.min(...l.map(b=>b[p]-b[3+(p===0||b.length===4?0:p)]))-14),n=s.map((p,b)=>Math.ceil((Math.max(...l.map(f=>f[b]+f[3+(b===0||f.length===4?0:b)]))+14-p)/4)),g={wrist:mt(...t).multiplyScalar(.001),pads:o,digits:u,bounds:[4,s,...n]};return w1.set(e,g),g}const k1=new Map;function _s(e,t,o){const u=(e==="kettle"&&t===34?"shaker":e)+o;if(k1.has(u))return k1.get(u);let m,v=mt(),l=is(),s=mt(1,1,1);if(e==="cargo"||e==="paper"){const b=e==="cargo";m=8,v=b?mt(o?.318:.022,-.1475,-.049):mt(o?.044:-.142,-.059,0),o&&(s.x=-1),b||(s.x*=.83,s.y=.85,s.z=.82)}else if(e==="scan"&&!o)m=9,v.set(.014,-.0725,-.028);else if((e==="scan"||e==="radio")&&o)m=10,v.set(-.026,-.066,0);else if(e==="kettle"&&t===34)m=4,v.set(-.045,o?-.034:-.125,0),s.set(o?1.18:-1.059,1,o?1.18:1.059);else if(e==="kettle"&&o)m=11,v.set(0,-.077,0),l.setFromAxisAngle(Tc,-Math.PI/2);else if(e==="sing"&&o)m=11,v.set(-.006,-.057,.012),l.setFromUnitVectors(Qo,mt(-.083,.148,.104).normalize()).multiply(is().setFromAxisAngle(Qo,.31));else if(e==="bass")m=o?13:12;else return null;const n=new Ce().compose(v,l,s),g=(m===4?Os:ca(m).wrist).clone().applyMatrix4(n),p={type:m,matrix:n,wrist:g};return k1.set(u,p),p}function Lc(e){const t=ca(e),o=An(e,t.bounds);for(const u of t.pads)o.stamp(...u,0);for(const u of t.digits)o.segment(u,0);return o.mesh()}function Fc({id:e,job:t,j:o,far:u,skin:m,ell:v,pos:l,idx:s,point:n,add:g}){const p=_s(t,e,o);if(!p)return!1;const{type:b,matrix:f}=p,i=b===4?null:ca(b);if(u){const k=(M,A,T,E,U,z)=>{const j=mt(M,A,T).multiplyScalar(.001).applyMatrix4(f);v(m,j.x,j.y,j.z,.001*E,.001*U,.001*z,2,6,3)};if(i){for(const A of i.pads)k(...A);const M=i.digits[1].at(-2);k(...M.slice(0,3),b<=9?36:23,b<=9?13:28,b<=9?27:19)}else k(55,-12,39,22,35,35),k(49,0,0,14,40,28),k(19,0,-39,27,35,14);return!0}const y=i?Lc(b):Hs(),{p:x,indices:c,shade:a}=y,r=l.length/3,h=new it("#"+m),d=mt();for(let k=0;k<a.length;k++)d.fromArray(x,3*k).applyMatrix4(f),n(d.x,d.y,d.z,h,2,a[k]);const w=f.determinant()<0;for(let k=0;k<c.length;k+=3)s.push(r+c[k],r+c[k+(w?2:1)],r+c[k+(w?1:2)]);if(i)for(const k of i.digits){const[M,A,T,E]=k.at(-1),U=mt(M,A,T),z=U.clone().sub(mt(...k.at(-2))).normalize(),j=b<=9?A>0?Qo.clone():Qo.clone().negate():b===12?rs.clone().multiplyScalar(Math.sign(T)):b===13?rs.clone().negate():mt(M,0,T).normalize(),L=j.addScaledVector(z,-j.dot(z)).normalize(),B=mt().crossVectors(L,z),D=new Ce().makeBasis(B,L,z).setPosition(U.addScaledVector(L,E*.85).addScaledVector(z,-2).multiplyScalar(.001)),I=new Pt(1,8,4).scale(.005,.00164,.0064).applyMatrix4(D).applyMatrix4(f);if(w){const F=I.index.array;for(let C=0;C<F.length;C+=3)[F[C],F[C+1]]=[F[C+1],F[C]]}g("c69278",I,2)}return!0}function qc(e,t,o,u,m){const{job:v,lift:l,beat:s,c:n,move:g}=o,p=e.id,b=_s(v,p,t);if(!b)return!1;const f=new Ce;if(v==="cargo")f.makeRotationY(.055*yn(n*1.9)).setPosition(-.17,1.153+.106*l+.012*s,-.322-.04*g);else if(v==="paper"){const i=e.mesh.scale.y;f.makeRotationY(.32*yn(n*1.34)).setPosition(.049+.031*yn(n),(.838+.087*l)/i,-.346-.043*g)}else if(v==="kettle"&&p===34){const i=yn(n*11)*l;f.makeRotationZ(.21+.39*l+.16*i).setPosition(.063-.072*l,1.241+.133*l+.044*i,-.406+.027*i)}else if(v==="kettle")f.makeRotationY(.37*Eo(n*2.1)).multiply(new Ce().makeRotationX(-.16+.22*s)),f.setPosition(.059+.089*Eo(n*2.1),1.195+.075*s,-.393+.045*yn(n*2.1));else if(v==="scan")t?f.makeRotationX(-.33-.76*l).setPosition(.171-.176*l,1.19+.104*l,-.309-.041*g):f.setPosition(-.118,1.104+.043*l,-.42);else if(v==="radio")f.makeRotationZ(.16*l).setPosition(mt(.182,1.158,-.351).lerp(u.clone().add(mt(.126,.048,-.246)),l));else if(v==="sing")f.setPosition(u.clone().add(mt(.066,.017,-.216-.093*l)));else if(v==="bass"){const i=t?.046+.012*Eo(n*3.1):-.374+.095*g;f.makeRotationZ(-.339).setPosition(i,.097-.352*i+(t?.008*yn(n*18):0),t?-.251:-.209),f.premultiply(e.rig[1])}return o.support??(o.support=[]),o.support[t]=f,m.copy(b.wrist).applyMatrix4(f),!0}function la({pos:e,idx:t,point:o,panel:u},m,v){const l={r:1,g:1,b:1},s=2*Math.PI/v;function n(p,b,f=0){const i=Math.floor(p),y=Math.floor(b),x=p-i,c=b-y,a=m+3*(v*y+(i%v+v)%v),r=m+3*(v*y+((i+1)%v+v)%v),h=a+3*v,d=r+3*v,w=k=>e[a+k]*(1-Math.max(x,c))+e[d+k]*Math.min(x,c)+e[r+k]*Math.max(0,x-c)+e[h+k]*Math.max(0,c-x);return[w(0)+f*Math.sin(p*s),w(1),w(2)-f*Math.cos(p*s)]}function g(p,b,f,i,y=!1){const x=u(p,1),c=e.length/3;for(let a=0;a<f.length;a++)for(let r=0;r<b.length;r++){const[h,d]=i(b[r],f[a],r,a);if(o(...h,l,x,d),!r||!a)continue;const w=c+a*b.length+r,k=w-1,M=w-b.length,A=M-1;y?t.push(A,w,k,w,A,M):t.push(A,k,w,w,M,A)}}return{cut:g,pin:n}}function Rc(e,t,{coat:o,trim:u,fitted:m,neckline:v,far:l}){const{form:s,ribbon:n,ell:g}=e,p=(c,a,r)=>{v(c,a,r),c[1]-=Math.max(0,1-Math.abs(a)*3.8)*Math.max(r,0)*(m?.005:.012)};if(l){s(o,[[.459,.124,.083],[.483,.085,.076],[.488,.067,.06]],1,9,p,!1);return}s(o,[[.455,.121,.078,0,0,.48],[.461,.116,.08,0,0,.91],[.468,.102,.077],[.48,.088,.073],[.489,.08,.071,0,0,1.07],[.491,.077,.069],[.49,.063,.059,0,0,.66],[.483,.058,.057,0,0,.45]],1,32,p,!1);const{pin:b,cut:f}=la(e,t,32);m&&s(u,[[.4855,.0833,.072],[.4876,.0821,.0718]],1,32,p,!1);const i=Array.from({length:24},(c,a)=>a+2);f(o,[-.4,-.36,-.29,0,.29,.36,.39],i,(c,a,r)=>{const h=[15e-5,.002,.0032,.0039,.0034,.0027,35e-5][r];return[b(c,a,h),[.35,.74,1.34,1.18,1.09,.86,.31][r]]});for(const c of[-1,1])f(u,[.271,.303],i,(a,r)=>[b(c*a,r,.00382),m?.52:.24],c<0);for(const c of[4.6,9.3,12.85,15.15,17.3,19.52,22.8]){const[a,r,h]=b(.015,c,.0052);g("d5b68e",a,r,h,.0052,.0052,.0026,5,8,4),g("634635",a,r,h-.0025,.0013,64e-5,45e-5,4,5,3)}if(m){for(const c of[17.3,19.52,22.8])for(const a of[-1,1]){const r=(h,d)=>b(a*h,c+d,.00485-.004*Math.max(0,(h-.36)/.43));n(u,[r(.15,.02),r(.36,.074),r(.62,.072),r(.79,.023),r(.74,-.043),r(.58,-.057),r(.18,-.041)],[85e-5,.00115,.00108,.00125,.00107,.00114,81e-5],1)}return}const y=[[.32,22.96],[.72,22.26],[1.24,21.45],[1.76,20.61],[2.29,21.46],[2.98,22.6],[3.81,23.73],[4.9,24.54],[5.91,25.04],[6.95,25.35]];for(const c of[-1,1]){let a=function([r,h],d,w,k){const M=r+(.52+.722*w-r)*d,A=h+(26.71-.053*w-h)*d,T=b(c*M,A,k+.004*Math.sin(d*Math.PI));return T[1]+=.003*d+.004*d*d,T};f(o,y,[0,.016,.06,.21,.38,.56,.73,.86,1],(r,h,d,w)=>[a(r,h,d,w===0?1e-4:w===1?.0045:.0059),w===0?.26:w===1?.42:1.32+.21*Math.cos(h*Math.PI)],c<0),f(u,y,[.065,.095],(r,h,d)=>[a(r,h,d,.00655),.41],c<0)}const x=[1.12,1.21,1.55,2,2.5,3,3.53,3.95,4.124,4.2];f(o,x,[14.62,14.76,15,16,17,17.72,18,18.14,18.23],(c,a,r,h)=>{const d=Math.abs((c-2.66)/1.54),w=r===0||r===x.length-1,k=a+(h<2?.58*d*d:0),M=w||h===0?45e-5:.0038+.0029*(1-d*d)+(h>5?.002:0);return[b(c,k,M),w||!h?.35:h===1?1.32:h===5?.6:h>5?1.45:1.15]}),f(u,x.slice(1,-1),[18,18.115],(c,a)=>{const r=(c-2.66)/1.54;return[b(c,a,.00652+.0029*(1-r*r)),.5]})}function Nc(e,{trouser:t,trim:o,side:u,far:m}){const{form:v,pos:l}=e;function s(c,a,r){const h=Math.max(0,r),d=Math.max(0,-u*a),w=Math.min(1,(.024-c[1])*13);w>0&&(c[0]+=w*a*(.019*h*h-.008*d*(1-h)),c[0]-=u*.005*w*h*h,c[1]+=w*.009*h**6)}const n=[[-.09,.061,.137,-.066,0,.48],[-.085,.064,.14,-.067,0,.71],[-.08,.065,.141,-.067,0,.87],[-.069,.065,.141,-.067],[-.065,.064,.14,-.067,0,.87]],g=[[-.066,.063,.139,-.066,0,.58],[-.056,.064,.138,-.066],[-.043,.063,.137,-.065,0,1.2],[-.034,.063,.132,-.062,0,1.35],[-.028,.061,.127,-.059,0,1.41],[-.024,.059,.121,-.055,0,.88],[-.02,.059,.116,-.05,0,1.24],[-.013,.058,.109,-.043,0,1.19],[-.002,.055,.102,-.034,0,1.18],[.012,.053,.094,-.026,0,1.26],[.021,.052,.087,-.019],[.029,.053,.081,-.013],[.034,.054,.078,-.01,0,.69],[.031,.051,.071,-.008,0,.5],[.043,.05,.062,-.003,0,.77],[.066,.052,.06]];if(m){v("b4a589",[n[0],n[2],n[4]],4,9,s),v(t,[g[0],g[2],g[5],g[8],g[12],g[15]],1,9,s);return}v("b4a589",n,4,20,s),v("493f37",[[-.083,.06495,.141,-.067],[-.081,.06528,.14145,-.067]],4,20,s,!1);const p=l.length;v(t,g,1,20,s);const{pin:b,cut:f}=la(e,p,20),i=[-4,-3,-2,-1,0,1,2,3,4];function y(c,a,r=0){const h=Math.abs(c)*.25,d=b(c,a-2.4*h*h,58e-5+r*h);return d[1]+=.00105-66e-5*h+r*(1-h),d}f(t,i,[6.37,6.52,6.69,6.87],(c,a,r,h)=>[y(c,a),[.35,1.8,1.55,.66][h]]),f(o,i,[6.525,6.708],(c,a)=>[y(c,a,7e-4),.37]);for(const c of[-1,1]){const a=[1.69,1.78,1.98,2.19,2.32,2.39],r=[7,8,9,10,11,12],h=(d,w,k)=>b(c*(d+(12-w)*.24),w,k);f(t,a,r,(d,w,k)=>{const M=h(d,w,.00165);return M[1]+=75e-5,[M,[.55,1.7,.57,.78,1.5,.5][k]]},c<0),f(o,[1.758,1.815],r,(d,w)=>[h(d,w,.00243),.26],c<0)}const x=Array.from({length:21},(c,a)=>a-10);f(t,x,[10.94,11.38,11.76],(c,a,r,h)=>[b(c,a,.001),[.66,1.52,1.13][h]]),f(o,x,[11.47,11.71],(c,a)=>[b(c,a,.00155),.35]),f(o,[9.68,10,10.32],[3,5,7,9,11],(c,a)=>[b(c,a,.0013),.43])}function Dc(e,t,{coat:o,trim:u,trouser:m,pack:v,far:l}){const{ell:s,box:n}=e,g=l?9:32,{cut:p,pin:b}=la(e,t,g),f=(x,c,a)=>b(x*g/32,c,a),i=l?[7,12,16,20,23,25]:Array.from({length:24},(x,c)=>c+3);if(p(o,l?[-.26,.26]:[-.38,-.27,-.19,-.06,.07,.16,.26,.38],i,(x,c,a)=>{const r=l?.003:[.001,.004,.005,.005,.005,.006,.004,.001][a];return[f(x,c,r),l?.42:[.49,.63,.18,1.24,.5,.15,.85,.37][a]]}),!l){const[x,c,a]=f(0,19,.009);n("a08763",x,c,a,.011,.015,.009,5),n("342c26",x,c-.015,a-.004,.009,.028,.004,4,-.24);for(let r=0;r<17;r++){const h=f(.013,5+r*.8,.0057);n("766f66",...h,.004,.0017,.0018,5)}}for(const x of[-1,1]){const c=v?2.3:3.74,a=l?[0,.5,1]:[0,.024,.069,.24,.5,.75,.934,.977,1],r=(w,k,M)=>f(x*(.72+w*(c-.72)),k+.14*w,M);if(p(o,a,l?[14,17,18]:[13.78,13.91,14,15,16,17,17.81,17.94,18.02],(w,k)=>{const M=Math.min(1,w*19,(1-w)*19,(k-13.78)*6),A=.6+.4*Math.sin(w*Math.PI);return[r(w,k,.001+M*.012*A),.39+M*(.44+.11*A)]},x<0),!l)if(p(o,a,[17.14,17.18,17.33,17.91,18.49,18.81],(w,k,M)=>{const A=[.009,.018,.019,.016,.007,.001][M];return[r(w,k-.16*Math.sin(w*Math.PI),A),[.19,.47,1.37,1.01,.9,.62][M]]},x<0),s("74695c",...r(.5,17.39,.0193),.0046,.0045,.0024,5,8,4),x<0)p(u,a,[18.25,18.44],(w,k)=>[r(w,k,.0125),.74],!0);else for(let w=0;w<3;w++)p(u,[.1+w*.128,.177+w*.128],[18.17,18.51],(k,M)=>[r(k+.18*(M-18.17),M,.014),.86]);if(!v)continue;const h=l?[5,12,16,20,22,24]:Array.from({length:22},(w,k)=>k+3),d=w=>3.22+.031*(w-18)**2/2-.061*Math.max(0,15-w)+.39*Math.max(0,w-22);if(p(m,l?[-.67,.67]:[-.71,-.66,-.58,-.52,-.45,0,.45,.52,.58,.66,.71],h,(w,k,M)=>{const A=Math.abs(w);return[f((d(k)+w)*x,k,.014-.008*A),l?.4:[.11,.72,.23,.96,.38,.42,.38,.96,.23,.72,.11][M]]},x<0),!l){p(u,[-.42,.42],[20.48,20.68],(w,k)=>[f((d(k)+w)*x,k,.0155),.9],x<0);for(const[w,k]of[[11.3,.19],[12.04,.14],[12.89,.17]])p(u,[-.69,-.32,.32,.69],[w,w+k],(M,A)=>[f((d(A)+M)*x,A,.0157),.55],x<0)}}}const _0=(...e)=>new pe(...e),{sin:Oo,cos:O1}=Math,Vc=_0(.011,-.008,.072),H1=_0(0,-.268,0),_1=.75,Gs=[27.6,8.6,-10.3,-27.6];function Bc(){const e=An(2),t=(...u)=>e.stamp(...u,0),o=u=>e.segment(u,0);t(11,-8,72,21,26,20),t(12,-7,56,22,30,24),t(17,-4,39,21,35,22),t(24,-3,19,15.9,38,24),t(26,-1,6,12.6,34,16),t(-4,13,38,16,24,19),o([[2,4,52,15],[-11,21,33,12.7],[-21,33,22,11.5],[-24,40,6,10.6],[-20,43,-10,9.9],[-12,43,-19,9.1]]);for(const[u,m]of Gs.entries()){const v=[9.4,9.7,9.1,8.25][u],l=(1.5-u)*.78,s=u===3?2:0;o([[27,m*.82,21,v+2.8],[27,m,1,v+1.42],[22,m+l,-10,v+.97],[13,m+l,-19,v+.32],[1,m,-22,v],[-11,m-1,-19,v-.35],[-19,m-2,-11,v-.72],[-21+s*.24,m-3,1-s*3,v-1]])}return e.mesh()}function Cc({far:e,skin:t,form:o,add:u,ell:m,pos:v,idx:l,point:s}){if(e)m(t,.012,-.007,.052,.024,.031,.041,2),m(t,.011,.001,.008,.031,.044,.039,2),m(t,-.012,.029,.004,.016,.019,.034,2);else{const{p,indices:b,shade:f}=Bc(),i=v.length/3,y=new it("#"+t);for(let c=0;c<f.length;c++){const a=3*c,r=p[a],h=p[a+1],d=p[a+2],w=Math.min(1,.63+Math.max(0,Math.hypot(r,d)-.012)*28),k=Math.min(1,Math.max(0,(.024-d)*54)),M=h-.112*d,A=Math.min(Math.abs(M-.0181),Math.abs(M+85e-5),Math.abs(M+.019)),T=1-.49*k*Math.exp(-((A/.00214)**2));s(r,h,d,y,2,f[c]*w*T)}for(const c of b)l.push(i+c);const x=(c,a,r,h,d,w=1)=>{const k=new Pt(1,10,6).scale(.00142,d,.0067*w).rotateY(h).translate(c,a,r);u("cb927c",k,2)};for(const[c,a]of Gs.entries())x(c===3?-.0266:-.0281,(a-3)*.001,c===3?-.007:-.002,c===3?-.29:-.085,c===3?.0041:.0049);x(-.0192,.043,-.0231,-.83,.0058,1.11)}const n=(p,b,f,i=14)=>o(p,f.map(([y,x,c=0,a=1])=>[y*.001,x*.001,x*.001,c*.001,0,a]),b,i,null,!1);n("6d3721",1,[[-68,10,0,.72],[-65,14],[-62,15],[-56,15],[-52,14],[-42,12.5,0,.79],[48,12.5,0,.63],[55,14],[66,15],[71,13.5],[74,8],[75,0]],18),n("c89c55",5,[[-72,7],[-69,12],[-66,14],[-64,14],[-63,13]]),n("473a2d",4,[[-61,15.4],[-59,15.4]]),n("b4834a",5,[[59,14.7],[61,14.9]]),n("81949d",5,[[-244,6,29,.69],[-240,9,27,.79],[-234,8,19],[-226,7,9],[-216,6.3,2],[-201,5.7],[-136,5.7],[-77,7.7,0,.77],[-72,8.3,0,.62],[-68,9.1,0,.44]],12);const g=(p,b,f)=>{const i=new K1(b.map(([y,x])=>new Hn(.001*y,.001*x)),e?10:22);u(p,i.rotateX(-_1).translate(...H1),f)};if(g("b8bebb",[[0,-37],[13,-36],[26,-30],[35,-21],[41,-11],[42,-2],[43,0],[42,2],[40,1],[38,-9],[33,-19],[21,-29],[0,-34]],5),g("9b4922",[[40,-5.6],[35,-5],[13,-4.7],[0,-4.7]],4),!e)for(let p=0;p<5;p++){const b=p*2.4,f=new Pt(1,7,4).scale(.0042,.0019,.0071).rotateY(b+.64).translate(.02*Oo(b),-.0046,.02*O1(b));u(["608835","ca6128","99af47","8a2420","dfbe79"][p],f.rotateX(-_1).translate(...H1),4)}}const Uc=_0(0,1,0),Ec=_0(0,-1,0),M1=_0(),z1=_0(),P1=_0(),cs=_0(),to=_0(),S1=new Zt,ls=new Zt,Oc=new Yt;function Hc({mesh:e,rig:t,shape:o,attention:u},m,v){const l=v*1.917+.18*Oo(2.42*v),s=(.5+.5*O1(l/3))**9,n=(1-s)**6,g=(.24+.76*n)*(1-.57*u),p=g*O1(l),b=g*Oo(l);M1.set(Vo[0]+.031*n-.035*b,Vo[1]-.022-.004*Oo(2*l)+.066*s,Vo[2]-.029*n+.044*p),M1.sub(e.position).applyAxisAngle(Uc,-e.rotation.y).divide(e.scale);const f=t[14];f.makeRotationFromEuler(Oc.set(_1+.041*b,.713-.086*p-.048*s,0,"YXZ")),to.copy(H1).applyMatrix4(f),f.setPosition(M1.sub(to)),z1.copy(Vc).applyMatrix4(f);const i=qt(m,z1,to.set(.74,-1,.81),o.upper,o.fore);P1.subVectors(i,m).normalize(),cs.subVectors(z1,i).normalize(),S1.setFromUnitVectors(Ec,P1),t[12].makeRotationFromQuaternion(S1).scale(to.set(1,o.upper/St.upper,1)).setPosition(m),ls.setFromUnitVectors(P1,cs).multiply(S1),t[13].makeRotationFromQuaternion(ls).scale(to.set(1,o.fore/St.fore,1)).setPosition(i)}const go=new pe(0,1,0),Ws=e=>Math.min(1,Math.max(0,e)),On=e=>(e=Ws(e),e*e*(3-2*e)),wn=e=>new pe().setFromMatrixPosition(e),fa=e=>e===9?-1:1,Y0=.033,_c=.39,G1=(e,t,o)=>sa(e.d,t,On(e.start+(2*e.target-1)*o/e.d.seconds));function Gc(e,t,o){const{d:u,x:m}=t,v=Math.sign(m-u.x);return new pe(u.x+v*(Mn.depth+Mn.radius),u.y+Mn.height+.084,u.z+o).sub(e.position).applyAxisAngle(go,-e.rotation.y).divide(e.scale)}function W1(e,t,o,u,m,v){const l=fa(o),s=Gc(e,t,u),n=new pe(Math.sign(t.x-t.d.x),0,0).applyAxisAngle(go,-e.rotation.y),g=v.clone().sub(s);g.y*=.35,g.normalize().lerp(n,.32).normalize();const p=go.clone().cross(g).normalize(),b=new Ce().makeBasis(p,g,p.clone().cross(g)),f=new Zt().setFromRotationMatrix(b),i=new pe(-l*(.01824+.024*m),-.15+.036*m,-.01632).applyQuaternion(f),y=new pe(.02016*l,.02063,.00288).normalize().applyQuaternion(f),x=n.clone().addScaledVector(y,-n.dot(y));return i.addScaledVector(x,-.0094/Math.max(.26,x.length())),{wrist:s.sub(i),rotation:f}}function Wc(e,t,o){const{d:u}=t,{mesh:m,rig:v,shape:l}=e,s=new pe(Math.sign(t.x-u.x),0,0).applyAxisAngle(go,-m.rotation.y);if(s.z<.16)return null;let n=1/0,g=null;for(const p of u.court?[-1,1]:[1])for(let b=0;b<=22;b++){const f=.26+b*.018,i=G1(t,p,f);if(!(Math.abs(i)>u.w*.5-.085))for(const y of[9,12]){const x=wn(v[y]),{wrist:c}=W1(m,t,y,i,.35,x),a=c.sub(x),r=a.length();if(a.z>.01||r>l.upper+l.fore+.14||r<.18)continue;const h=Math.abs(a.x)*.72+Math.abs(r-.464)+.48*Math.abs(f-.374)+Math.max(0,-fa(y)*a.x-.154)+(!o&&t.target?4.8*(1-s.z)*(f-.26)+Math.max(0,.486+a.z)*2:0);h>=n||[-Y0,Y0].some(d=>{const w=G1(t,p,f+d);if(Math.abs(w)>u.w*.5-.067)return!0;const{wrist:k}=W1(m,t,y,w,.35,x);return k.distanceTo(x)>l.upper+l.fore+.125})||(n=h,g={index:y,leaf:p,t:f,third:o})}}return g}function Xc(e,t,o,u){const m=t.doors.reach,{mesh:v,rig:l,shape:s,mat:n}=e;if(m.plan===void 0&&(m.plan=m.cancel==null?Wc(e,m,o):null),!m.plan||o!==m.plan.third)return;const{index:g,leaf:p,t:b}=m.plan,f=fa(g),i=m.age,y=i-b,x=On(i/(b-Y0)),c=On((y-Y0)/_c),a=m.cancel==null?1:1-On((i-m.cancel)/.18),r=x*(1-c)*a;if(!r)return;const h=Math.min(.065,Math.abs(y)),d=h-Math.max(0,h-Y0)**2/(2*(.065-Y0)),w=Math.abs(y)<Y0?sa(m.d,p):G1(m,p,b+Math.sign(y)*d),k=W1(v,m,g,w,.35,wn(l[g])),M=wn(l[1]),A=k.wrist.clone().sub(wn(l[g])),T=s.upper+s.fore-8e-4,E=Ws((A.length()-T+.03)/.16)*.408;A.y=0;const U=go.clone().cross(A.normalize()),z=new Ce().makeRotationAxis(U,r*E);z.setPosition(M.clone().sub(M.clone().applyMatrix4(z)));for(const V of[1,2,9,10,11,12,13,14])l[V].premultiply(z);const j=wn(l[g]),L=wn(l[g+2]),B=wn(l[g+1]),D=L.lerp(k.wrist,r);D.sub(j).clampLength(Math.abs(s.upper-s.fore)+.002,T).add(j);const I=B.sub(j).normalize().lerp(new pe(f*.83,-1,.34),r),F=qt(j,D,I,s.upper,s.fore);u(l[g],j,F,St.upper),u(l[g+1],F,D,St.fore);const C=l[g+2],G=new Zt().setFromRotationMatrix(C).slerp(k.rotation,r);C.makeRotationFromQuaternion(G).setPosition(D);const Z=n.uniforms.affect.value,P=.06+.29*On((y+.126)/.093)*(1-On((y-Y0)/.102));Z.w+=(P-Z.w)*r}function $c(){const e=An(3);e.stamp(0,-3,1,22.5,20,26,0),e.stamp(-1,-21,0,21,29,32,0),e.stamp(-1,-37,1,18.1,29,36,0),e.stamp(-12,-35,-17,13,26,18,.12),e.stamp(-7,-44,23,11,27,14,0),e.stamp(-1,-56,1,14.9,20,36,0),e.segment([[-8,-15,-17,13],[-16,-32,-28,13],[-22,-49,-36,12],[-26,-63,-43,10.7],[-29,-74,-41,9.8],[-29,-86,-36,9],[-28,-91,-35,6.4]],1);for(let t=0;t<4;t++){const o=t-1.5,u=18.7*o,m=[9.45,9.58,9.08,8.05][t],v=[-79,-82,-78,-71][t],l=[74,80,74,61][t],s=[.77,1,1.12,1.33][t],n=[.6,1,0,-3][t];e.segment([[n,-43,u*.76,m+5.8],[n,-62,u*.96,m+3.5],[n,v,u,m+.8],[n-2*s,v-l*.28,u+o*.8,m-.23],[n-5*s,v-l*.485,u+o,m+.18],[n-12*s,v-l*.696,u+1.3*o,m-1.13],[n-15*s,v-l*.779,u+1.3*o,m-1.19],[n-23*s,v-l*.927,u+o,m-1.3],[n-26*s,v-l*.96,u+o,m-2.39]],0),e.segment([[n+14,-23,u*.45,4.7],[n+13,-55,u*.92,3.56],[n+9,v+3,u,3]],0)}return e.mesh()}function Yc(e,t,o,u){const m=e?1:-1;o(t,$c(),m);for(let v=0;v<4;v++){const l=(v-1.5)*.0197,s=[-.1435,-.151,-.141,-.121][v],n=[-.0084,-.0138,-.0172,-.0256][v]*m;u("c68770",n,s,l,.0047,.006,.0054,28,8,6)}}const Zc=`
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
`;let A1;function Kc(){if(A1)return A1;const e=256;let t=147533;function o(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}const u=new Uint8Array(e*e*4),m=[4,8,16,32,64,128].map(s=>{const n=Float32Array.from({length:s*s},()=>o()-.5);return(g,p)=>{const b=g*s/e,f=p*s/e,i=b|0,y=f|0,x=(i+1)%s,c=(y+1)%s,a=(b-i)**2*(3-2*(b-i)),r=(f-y)**2*(3-2*(f-y));return(n[y*s+i]*(1-a)+n[y*s+x]*a)*(1-r)+(n[c*s+i]*(1-a)+n[c*s+x]*a)*r}}),v=s=>Math.min(255,Math.max(0,Math.round(128+s*255)));for(let s=0;s<e;s++)for(let n=0;n<e;n++){const g=4*(n+s*e),p=m[0](n,s),b=m[1](n,s),f=m[2](n,s),i=m[3](n,s),y=m[4](n,s),x=m[5](n,s),c=o()-.5,a=n+.71*f+.24*y,r=s+.53*b+.31*i,h=Math.floor(a/4)+Math.floor(r/4)&1,d=Math.sin(a*1.5707963),w=Math.sin(r*1.5707963);u[g]=v((h?d:w)*.27+.085*(d+w)+.16*c+.12*i),u[g+1]=v(.51*c+.47*x+.23*y-(x>.34?.22:0)),u[g+2]=v(.39*x+.4*y+.48*i+.18*c),u[g+3]=v(.66*p+.46*b+.28*f+.13*i)}const l=new yo(u,e,e);return l.name="Indigo · twill, pores, pigment and dye",l.wrapS=l.wrapT=oa,l.minFilter=aa,l.magFilter=xo,l.generateMipmaps=!0,l.needsUpdate=!0,A1=l,l}const Qc=["b98370","ac775f","be8875","bd8c76","b7836c","b88972","b8846e","b6826c","b2816d"];function Jc(e){return Qc[e]||"b6816a"}const el=`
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
`,{abs:v0,sin:no,cos:oo,max:q0,min:R0,sqrt:ao}=Math,Lo=18,j1=4,tl=[0,1].map(e=>Rs.map((t,o)=>Pn(o,0,e)).filter((t,o)=>o&&o!==17&&o!==18));function nl(e,t){return e.rank-t.rank}const ol=[[1,0,1],[-1,0,1],[.8,.6,1],[-.8,.6,1],[.8,-.6,1],[-.8,-.6,1],[.8,.6,.82],[-.8,.6,.82],[.8,-.6,.82],[-.8,-.6,.82]];function al(){const e=or.map(r=>({route:r,pose:{},drawn:!1,ox:0,oz:0,last:-1,d:0,rank:0,prevX:0,prevZ:0,fresh:!0})),t=new Map(e.map(r=>[r.route,r])),o={v:{},footBlocked:(r,h)=>o.player.footBlocked(r,h)},u=[],m=[],v=[],l=[],s=[];let n=-1,g=1/0,p=1/0,b=-1,f=0;function i(r,h,d){g=r,p=h,b=d,u.length=s.length=0;for(const w of e){const k=w.route;k.shift!=="both"&&k.shift==="night"!==d||(r-k.x)**2+(h-k.z)**2<=(Lo+j1+k.radius)**2&&u.push(w)}for(const w of tl[+d])(r-w.x)**2+(h-w.z)**2<=(j1+7)**2&&s.push(w)}function y(r,h,d,w){var k;return d>42.16&&v0(w)<23.75&&v0(h.y-Ua(d,w))>.45?!0:(k=r.footBlocked)==null?void 0:k.call(r,d,w)}function x(r,h,d,w,k){let M=.2304;for(let A=0;A<l.length;A++){const T=l[A];if(r===T||v0(r.y-T.y)>.65)continue;const E=h-T.x,U=d-T.z;if(E*E+U*U>9)continue;const z=w+T.speed*no(T.yaw),j=k+T.speed*oo(T.yaw),L=R0(.4,q0(0,-(E*z+U*j)/q0(.001,z*z+j*j))),B=(E+L*z)**2+(U+L*j)**2;B<M&&(M=B)}return M}function c(r,h,d,w){var X,O;const k=r.pose,{x:M,z:A}=k,T=M-h.p.x,E=A-h.p.z,U=-k.speed*no(k.yaw),z=-k.speed*oo(k.yaw),j=U-(((X=h.v)==null?void 0:X.x)||0),L=z-(((O=h.v)==null?void 0:O.z)||0),B=j*j+L*L,D=h.bike&&!h.bike.sky&&Number.isFinite(h.bike.yaw),I=D?no(h.bike.yaw):0,F=D?oo(h.bike.yaw):0,C=B>.001?R0(D?.56:.38,q0(0,-(T*j+E*L)/B)):0,G=T+C*j,Z=E+C*L,P=R0(.59,q0(-.59,G*I+Z*F)),V=G-I*P,$=Z-F*P,_=V*V+$*$,W=h.bike?.89:.615;let Y=0,S=0;if(_<W*W){let Q=V,ce=$;D?(Q=F,ce=-I):B>.04?(Q=L,ce=-j):_<.01&&(Q=oo(k.yaw),ce=-no(k.yaw));const oe=ao(Q*Q+ce*ce);Q/=oe,ce/=oe;const ne=Q*r.ox+ce*r.oz,J=V*Q+$*ce;(v0(ne)>.08?ne<0:v0(J)>.04?J<0:r.route.seed%2)&&(Q=-Q,ce=-ce);let ae=1/0;for(const[se,ie,ee]of ol){const me=se*Q-ce*ie,ge=se*ce+Q*ie,ke=V*me+$*ge,Le=R0(.94,ao(ke*ke+W*W-_)-ke)*ee,ye=me*Le,Ne=ge*Le;if(y(h,k,M+ye,A+Ne))continue;const et=x(k,M+ye,A+Ne,U,z),Xe=R0(.59,q0(-.59,(G+ye)*I+(Z+Ne)*F)),rt=30*(D?q0(0,.7**2-(G+ye-I*Xe)**2-(Z+Ne-F*Xe)**2):0)+40*(.48*.48-et)+.13*Le+(ye-r.ox)**2+(Ne-r.oz)**2+(ie?.5:0)+(ee<1?.26:0)+(C>0&&y(h,k,M+ye+U*C,A+Ne+z*C)?2:0);if(rt<ae&&(ae=rt,Y=ye,S=Ne),rt<.5)break}}else if(!r.ox&&!r.oz)return;const R=Y-r.ox,H=S-r.oz,K=ao(R*R+H*H),te=w?1:R0(1-Math.exp(-d*(_<W*W?15:7)),d*2.45/q0(.001,K));let N=r.ox+R*te,q=r.oz+H*te;N*N+q*q<4e-6&&(N=q=0);for(let Q=0;Q<3;Q++){let ce=!1;for(let oe=-1;oe<l.length;oe++){const ne=oe<0?h.p:l[oe];if(k===ne||v0(k.y-ne.y)>.65)continue;const J=M+N-ne.x,ae=A+q-ne.z,se=oe<0&&D?R0(.59,q0(-.59,J*I+ae*F)):0,ie=J-se*I,ee=ae-se*F,me=ie*ie+ee*ee,ge=oe<0?h.bike?.56:.485:.45;if(me>=ge*ge||me<1e-6)continue;const ke=ao(me);let Le=ge/ke-1;if(oe<0&&D&&y(h,k,M+N+ie*Le,A+q+ee*Le)){let ye=0,Ne=Le;for(let et=0;et<4;et++){const Xe=(ye+Ne)*.5;y(h,k,M+N+ie*Xe,A+q+ee*Xe)?Ne=Xe:ye=Xe}Le=ye}N+=ie*Le,q+=ee*Le,ce=!0}if(!ce)break}if(!w){const Q=M+N-r.prevX,ce=A+q-r.prevZ,oe=ao(Q*Q+ce*ce);oe>d*4.7&&(N=r.prevX-M+Q*d*4.7/oe,q=r.prevZ-A+ce*d*4.7/oe)}y(h,k,M+N,A+q)&&(!w&&!y(h,k,r.prevX,A+q)?N=r.prevX-M:!w&&!y(h,k,M+N,r.prevZ)?q=r.prevZ-A:N=q=0),r.ox=N,r.oz=q,k.x=M+N,k.z=A+q,k.x>42.16&&v0(k.z)<23.75&&(k.y=Ua(k.x,k.z))}function a(r,h,d){var L;f++,v.length=m.length=l.length=0;const w=q0(0,R0(.1,h-n)),k=h<n||h-n>.3;n=h;const M=r==null?void 0:r.company;if(M==null||M.nearby.clear(),!(r!=null&&r.p)||r.atHome||r.p.y>10)return v;const{x:A,y:T,z:E}=r.p,U=d>.5,z=r.bike?32:16,j=t.get((L=M==null?void 0:M.active)==null?void 0:L.route);if(j&&M.actor){const B=Object.assign(j.pose,M.actor);j.d=(A-B.x)**2+(E-B.z)**2,j.rank=-1,j.talking=M.conversation===M.active,j.talking&&(B.speed=0,B.focus=1,B.yaw=Math.atan2(B.x-A,B.z-E)),v.push(j),l.push(B),M.nearby.set(M.active,B)}(b!==U||(g-A)**2+(p-E)**2>j1**2)&&i(A,E,U);for(let B=0;B<u.length;B++){const D=u[B],I=D.route;if(D===j||(A-I.x)**2+(E-I.z)**2>(Lo+I.radius)**2||!I.ramp&&v0(T-I.y)>5.5)continue;D.prevX=D.pose.x,D.prevZ=D.pose.z;const F=M==null?void 0:M.identify(I);D.talking=!!F&&M.conversation===F;const C=D.talking&&D.last===f-1?D.pose:ar(I,h,d,D.pose),G=(A-C.x)**2+(E-C.z)**2+2*(T-C.y)**2;G>=Lo*Lo||(D.d=G,D.rank=F&&G<9?0:D.drawn?G-R0(.24*G,9):G,v.push(D),!(G>49||v0(T-C.y)>1.4||C.y===4.8)&&(D.fresh=D.last!==f-1||k,D.fresh&&(D.ox=D.oz=0),D.last=f,l.push(C),F&&M.nearby.set(F,C),D.talking?(C.speed=0,C.focus=1,C.activity="chat",C.chat=!0,C.yaw=Math.atan2(C.x-A,C.z-E)):(G<z||D.ox||D.oz)&&m.push(D)))}if(m.length){for(const B of s)l.push(B);if(A>9&&A<25&&v0(E)<19&&l.push(Pn(17,h,d),Pn(18,h,d)),j&&M.actor){const B=M.actor;o.player=r,o.p=B,o.v.x=-B.speed*no(B.yaw),o.v.z=-B.speed*oo(B.yaw),l.push(r.p);for(const D of m){const I=(D.pose.x-B.x)**2+(D.pose.z-B.z)**2;c(D,I<D.d?o:r,w,D.fresh)}}else for(const B of m)c(B,r,w,B.fresh)}return v.sort(nl),v}return{crowd:e,sample:a}}const sl=[3168621,12887159,7418929,9615276,11763763,2902341,4540006,12019015,13287593,3757652,8668242,5864087,8550485,4208708,13603194,6912361,2180962,12303267,14469024,3695717,5844803,10183243,6055793,2633277],il=[2573912,5532774,11363128,4810106,9062461,3561307,6776655,12683062],rl=[2241603,4473414,2894127,6376509,4409405,2304053,4479597,4732483,7825489],cl=[14531716,3948866,9020057,11902853,2112850,7683644,12370346];function ll(e,t,o,u){let m=(e+1)*48271;const v=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,l=x=>x[Math.floor(x.length*v())],s=o||t==="cargo"||t==="scan"||t==="probe"||t==="radio",n=l(s?il:sl),g=l(rl),p=l(cl),b=v(),f=s?o||b<.45?4:b<.7?3:0:b<.47?0:b<.62?1:b<.74?2:b<.88?3:b<.96?-14:17,i=v()-.5,y=!o&&t!=="cargo"&&v()<.085;return{dye:n,denim:g,edge:p,pattern:f,chest:1+i*.115+.062*(v()-.5),waist:1+i*.166+.115*(v()-.5),limbs:.974+i*.146+.064*(v()-.5),faceWidth:.94+.12*v(),faceHeight:.965+.07*v(),portrait:y?+u:(u?6:3)+Math.floor(v()*3),elder:y,tan:.71+.42*v(),warmth:v()-.5,pace:.87+.26*v(),ease:v()-.5}}function fl(e,t,o){if(e.length<=18)return 18;const u=o?23:34;let m=0,v=0;for(const l of e)if(!(l.d>=49||Math.abs(l.pose.y-t)>1.4)&&(m+=Math.min(1,(49-l.d)/24),l.d<16&&(v+=Math.min(1,(16-l.d)/7)),m>=8&&v>=2))return u;return m=Math.min(8,m)*Math.min(1,v*.5),18+Math.floor((u-18)*Math.max(0,m-4)*.25)}const Bn=[[0,11,62,-38],[5,31,73,-3],[14,44,79,19],[24,52,78,34],[42,60,79,57],[58,65,79,78],[80,72,80,94],[98,74,80,102],[112,75,80,104],[130,76,84,103],[151,77,84,98],[175,73,79,86],[197,57,64,69],[211,32,35,42],[217,3,1,8]],{sin:ze,cos:ft,exp:pl,abs:Jo,max:K0,min:Ho,PI:Q0}=Math,fe=(e,t)=>pl(-e*e/(t*t));function Xs(e,t){return{19:0,21:1,27:1,31:0,33:2,23:5,105:0,1:7,2:3,4:4,5:6,18:3,24:5,37:4,55:8}[e]??(t?3+(e*7+(e>>2))%3:6+(e*5+(e>>2))%3)}function ul(e,t,o,u){const m=(t?.994:1.054)+.024*ze(e*3.16+.5),v=(t?-1:3)+2.4*ft(e*1.45),l=1+.02*ft(3.5*e),s=e===33?4:1.5*ze(e*.81),n=[],{line:g}=$s(e,t,o),p=new Map;function b(f,i,y){if(f<.028)return 1;let x=p.get(i);(x===void 0||x.back!==y<0)&&(x={height:g(Math.atan2(i,y),y),back:y<0},p.set(i,x));const c=Ho(1,K0(0,(f*1e3-x.height+11+K0(0,-y)*9)/(y>.56?13:26)));return 1-.963*c*c*(3-2*c)}for(let f=0;f<Bn.length-1;f++){const i=Bn[f],y=Bn[f+1],x=Bn[K0(0,f-1)],c=Bn[Ho(f+2,Bn.length-1)],a=y[0]-i[0],r=u?1:Math.ceil(a/(i[0]<132?1.84:4.5));for(let h=0;h<r;h++){const d=h/r,w=i[0]+a*d,[k,M,A]=[1,2,3].map(T=>i[T]*(1+2*d)*(1-d)**2+y[T]*(3-2*d)*d*d+a*d*(1-d)*((1-d)*(y[T]-x[T])/(y[0]-x[0])-d*(c[T]-i[T])/(c[0]-i[0])));n.push([w/1e3,(m*k+v*fe(w-34,22)+s*fe(w-56,30))*.001,M*l*.001,A*.001])}}return n.push([.217,.002,.001,.008]),{rows:n,shade:b,sculpt(f,i,y,x){const c=f[1]*1e3,a=Jo(f[0])*1e3;if(y<=0){f[2]=-n[x][3]*y;return}const r=fe(a-31,17),h=fe(a,8.7+ft(e)),d=f[0]<0?-1:1,w=d*ft(e*18.1),k=fe(c-38,31);f[0]*=1-.031*fe(c-22,20)+.014*fe(c-67,18)+w*.011*k;const M=Ho(1,a/12);f[1]+=M*92e-5*w*fe(a-41,29)*fe(c-58,47);let A=-1e3*n[x][2]*y**.76;A+=r*(9*fe(c-105,13)-5.7*fe(c-104,6)-4*fe(c-123,8));const T=a-31,E=c-104-.077*T,U=K0(0,1-(T/16)**2);A-=1.95*fe(T,10)*fe(E,6.3),A-=1.28*fe(E-5.8*U,2.55)*U+.99*fe(E+6.8*U,2.75)*U,A+=1.09*fe(E-8.1*U-1.7,1.85)*U,A-=5.55*fe(a-39,22)*fe(c-82,18)+(s+1.15)*fe(a-36,20)*fe(c-64,22),A-=2.95*fe(a,23)*fe(c-14,10),A+=.88*fe(a-21+(c-52)*.31,4.8)*fe(c-52,12),A+=.91*fe(a-13,4)*fe(c-64,2.7)-1.41*fe(a,3.4)*fe(c-64,3.2),A-=h*(12*fe(c-90,29)+2*fe(c-84,16))+(15+ze(e)*2)*fe(a,11.5)*fe(c-72,9),A-=8*fe(a-12,5.7)*fe(c-69,5.4)+3*fe(a,4)*fe(c-63,5),A+=2.7*fe(a-10,3.3)*fe(c-66,2.3)+1.6*fe(a,2.6)*fe(c-55,7),A-=5*fe(a,23)*fe(c-45,16)+3.4*fe(a-5,15)*fe(c-46,4)+4*fe(a,16)*fe(c-37,4.6),A+=2*fe(a,19)*fe(c-42,1.7)+2.5*fe(a,17)*fe(c-28,5)+3*fe(a-23,5)*fe(c-42,6),o&&(A+=1.4*fe(a-32,19)*fe(c-92,2.7)+1.9*fe(a-20+(c-56)*.39,2.4)*fe(c-56,15)),f[2]=A*.001,f[1]+=M*9e-4*(1+.58*w)*fe(a-21,11)*fe(c-42,10)}}}function $s(e,t,o){const u=.39*ze(e*1.8+.7),m=!t,v=u<0?1:-1,l=m?.5+.5*ze(1.53*e+.869):o?.8:.43,s=u-.18*v;function n(g,p){const b=K0(0,p),f=K0(0,-p),i=Jo(g);return 91+b**.73*(o?90:m?65+14*l:83)-f*(34+6*l)-28*fe(i-1.25,.148)+27*fe(i-1.62,.29)+9*fe(i-1.93,.24)+9*fe(i-.79,.24)*l+7*fe(g-s,.105)+2.2*ze(9*g+e)+2.8*ft(3*g)+4*ze(4*g+e*.53)+1.6*ft(21*g)}return{part:u,short:m,crop:l,sidePart:s,line:n}}function dl({who:e,female:t,aged:o,far:u,hair:m,form:v,ribbon:l}){const{part:s,short:n,crop:g,sidePart:p,line:b}=$s(e,t,o),f=o?"aea296":t?"49332f":"382723",i=u?6:19,y=s<0?1:-1;function x(a,r,h){const d=ft(a),w=ze(a),k=K0(0,-d),M=b(a,d),A=(1-r)*Math.acos((M-122)/110),T=ze(A),E=ft(A),U=.46*s*ze(Q0*r),z=n?-1:1,j=fe(a-p-y*.49,.65)*fe(r-.29,.39),L=fe(r-.49,.29)*(3.8+2.6*ze(e*2.7+z*a)+1.6*ft(6*a+e))+j*(4+5*(1-g))-3.2*fe(a-p,.114+.28*r)*fe(r-.18,.41),B=fe(r,.106),D=h+L+2.25-.62*g-4*B+2.1*fe(r-.28,.19)*Jo(w),I=d<0?114*d:102*d**.79,F=(1-Ho(1,r*4))*k**1.7;return[(.087+D*.001-.004*B-.0017*g)*T*w+.006*s*r+.0022*y*j,.122+(.107+D*.001)*E+.009*U*w,.002-.001*(I+D*d)*T-.018*F]}if(v(m,Array.from({length:i+1},(a,r)=>[r/i,.08,.1]),3,60,(a,r,h,d)=>{const w=Math.atan2(r,h),k=d/i,M=x(w,k,1.1*ze(13*w+e)+1.25*ze(18*w+4*k+e));d||(M[0]*=.88,M[2]*=.82,M[1]+=.0019*ft(23*w+e)),a.splice(0,3,...M)},!1),u)return;for(let a=0;a<116;a++){const r=((a+.41*ze(19*a+e))/116-.5)*2*Q0,h=r<p?-1:1,d=ze(12*r+e),w=.5+.5*ze(1.26+a*87.81),k=[],M=[];for(let A=0;A<=8;A++){const T=A/8,E=ze(T*Q0),U=r+(p-r)*.31*T+h*(.025+.061*d)*E+.056*ze(9*T+a*221)*E,z=x(U,.017+T*.964,1.1+E*(1.3+w*2.1+d)+d*1.35);z[1]-=(.001+.009*w+(n?.004:.002)*d)*(1-T)**7,k.push(z),M.push(135e-6+.0031*E**.68*(.64+.39*w))}l(a%9?m:f,k,M)}const c=o?.01:n?.041-.017*g:.017+.024*(.5+.5*ze(1.3+e*1.7));for(let a=0;a<28;a++){const r=(a-13.5+.29*ze(a*342+e))*.092,h=r<p?-1:1,d=.22+.19*fe(r-p-y*.57,.63),w=ze(18*r+e)*.092,k=.51+.37*ze(13*r+e)+.23*ze(a*197);for(let M=-1;M<=1;M++){const A=a*167.7+e+M*43.71,T=.5+.5*ze(A),E=[],U=[];for(let z=0;z<7;z++){const j=z/6,L=ze(Q0*j),B=(1-j)**3,D=r-h*d*L+.048*M*(1-.56*j)+w*ft(4.2*j)+.035*ze(5*j+A)*B,I=x(D,.013+.58*j,(M===0?3:2)+T*3+3*L+2*B),F=c*B*(.55*k+.34*T+.24*fe(r,.68));I[0]+=h*F*(.46+.22*ft(a*1.212))*fe(r,.79),I[0]*=1-.076*B*fe(Jo(r)-1.27,.34),I[1]-=F,I[2]-=B*(.004+.008*T+.24*F)*K0(0,ft(r)),E.push(I),U.push(1e-4+(M===0?.00355:.00145)*L**.78*(.65+T*.38))}l((a+5*M)%17?m:f,E,U)}}for(const a of[-1,1])for(let r=0;r<12;r++){const h=a*(1.003+.024*r+.009*ze(r*23)),d=.5+.5*ft(r*491.33+e),w=[x(h-.055*a,.19,2.8),x(h,.084,2.9),x(h+.028*a,.036,3.49),x(h+.041*a,.02,3)];w[2][1]-=.007*d,w[3][1]-=.006+.011*d,w[3][2]+=.0027*ze(r*19+e),l(r%7?m:f,w,[.001,.00135,64e-5,64e-6])}}function hl(e,t,o,u){const m=u?[[.01,77,.5],[.75,85,.84],[1,81,.92],[.84,68,.78]]:[[.02,76,.49],[.23,76,.48],[.34,78,.61],[.47,82,.86],[.59,83.6,.95],[.69,81,.68],[.76,81,.75],[.83,85,.97],[.91,86,.99],[.99,84,.95],[1.02,80,.89],[.96,76,.78],[.77,67,.62]];o(t,m.map(([,,v])=>[0,1,1,0,0,v]),2,26,(v,l,s,n)=>{const[g,p]=m[n],b=s*g,f=l*e*g,i=fe(b+.76,.36),y=fe(f+.53,.17)*fe(b+.046,.26),x=fe(f+.41,.19)*fe(b-.39,.27),c=fe(f+.74,.21)*fe(b-.05,.32),a=fe(f-.21+.33*b,.16)*fe(b-.22,.51),r=fe(b-.38-f*.27,.12)*fe(f+.09,.36),h=fe(f+.23,.34)*fe(b+.13,.25);v[0]=e*.001*(p+2.3*f+1.57*b+5*y+7.5*i*(1-g)+4.2*a+3.1*r-3.2*h-3*x-6*c-1.8*fe(b-.57,.36)),v[1]=.089+.0276*b-.0026*f,v[2]=7e-4+.0156*f*(1+.22*b-.18*i)+.0061*b+.0042*c+.0031*x-.0013*i})}function ml({id:e,who:t,hair:o,strand:u,far:m,form:v,ribbon:l}){const s=e===0?.206:e===4?.256:e===2?.312:.13,n=e===4?-.063:.03,g=t*2.19,p=(f,i,y=1)=>{const x=ze(f*Q0),c=f**3,a=(1-f)**6,r=i+.3*ze(f*4+g)+.57*f+.117*ze(8*f+g),h=.043*(.76+.36*x-.63*c)*y;return[n*f+.008*x*ze(6*f+g)+h*ze(r),.147-(.147+s)*f+.008*c*ft(3*i+g),.145-.04*a+.025*x+.016*c+.71*h*ft(r)]},b=m?8:16;if(v(o,Array.from({length:b+1},(f,i)=>[i,.04,.04]),3,m?9:18,(f,i,y,x)=>f.splice(0,3,...p(1-x/b,Math.atan2(i,y),.98+.07*ze(i*12+y*5+x*.4)))),!m){for(let f=0;f<32;f++){const i=2*Q0*f/32,y=f*25.77+g,x=[],c=[];for(let a=0;a<=13;a++){const r=a/13,h=r*(1-.135*(1+ze(y))*.5),d=r**5,w=p(h,i+.16*ze(8*h+y),.96+.124*ft(y));w[0]+=d*.012*ft(y),w[1]-=d*(.019+.022*ft(y+.4)),w[2]+=d*.014*ze(y),x.push(w),c.push(15e-5+(.0018+.0018*(1+ze(y)))*ze(Q0*r)**.54)}l(f%8?o:u,x,c)}for(const f of[-1,1]){const i=f*ze(t*1.8+.7)>0;for(let y=0;y<12;y++){const x=y*51.251+g+f,c=.5+.5*ft(x),a=[],r=[];for(let h=0;h<=10;h++){const d=h/10,w=ze(d*Q0),k=.052+.022*(1-(1-d)**5)+.004*w+.0027*c+.006*ze(6*d+x)*d*d-.011*d**4,M=-.071+.046*d+.009*ze(6*d)*w+.012*c+.005*ze(5*d+x)+.009*d*d*d;a.push([f*k,.172-(i?.097:.148)*d-.043*c*d*d-.02*d**3,M]),r.push(95e-6+(75e-5+.0014*c)*w**.7)}l(y%7?o:u,a,r)}}}}const gl=`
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
`,vl=`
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
vec3 madeFace(vec3 p,vec3 n,vec3 v,vec3 radiance,vec3 shine,float width){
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
 vec3 scatter=radiance+vec3(.063,.056,.052)*(.7+.3*n.y);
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
 vec2 glint=eye-vec2(move.x*sign(q.x),move.y)-vec2(1.75*sign(q.x),1.46);
 float clarity=cornea*detail;
 float aa=clamp(width*405.,.2,.96);
 float spec=1.-smoothstep(.18,1.+aa,length(glint*vec2(.86,1.16)));
 vec2 secondary=glint-vec2(-2.62*sign(q.x),.46);
 spec+=.37*(1.-smoothstep(.06,.62+aa,length(secondary)));
 float irisBody=length(glint+vec2(1.75*sign(q.x),1.46));
 float fleck=exp(-1.01*(irisBody-4.14)*(irisBody-4.14))*smoothstep(.07,3.1,-glint.y);
 outColor+=clarity*(min(vec3(.65),radiance*.43)*spec + radiance*fleck*vec3(.036,.017,.008));
 outColor+=cornea*min(vec3(.09),shine*.18);
 float lash=exp(-.576*(curve-edge)*(curve-edge));
 outColor*=1.-.22*lash*clarity;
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
`,{PI:b0,sin:t0,cos:hn,min:I1,max:Fo,abs:T1}=Math,Cn=17.11,L1=10.79,N0=(...e)=>new pe(...e);function bl(e,t){const o=[],u=[],m=[],v=[],l=[];let s=0;function n(I,F,C=4){const G=new it("#"+I),Z=o.length/3;o.push(...F.attributes.position.array),u.push(...F.attributes.normal.array);for(let P=0;P<F.attributes.position.count;P++)v.push(s,C),m.push(G.r,G.g,G.b);if(F.index)for(let P of F.index.array)l.push(Z+P);else for(let P=0;P<F.attributes.position.count;P++)l.push(Z+P);F.dispose()}const g="12191d",p="3e4c52",b="a83924",f="cf9d45",i="bcc2ae",y="93ffec",x=(I,F,C,G,Z,P,V,$=4,_=0)=>n(I,new gt(Z,P,V).rotateY(_).translate(F,C,G),$),c=(I,F,C,G,Z,P,V=4)=>n(I,new Ke(Z,Z,P,18).translate(F,C,G),V),a=(I,F,C,G,Z=5)=>{const P=N0(...C).sub(N0(...F)),V=N0(...F).lerp(N0(...C),.5);n(I,new Ke(G,G,P.length(),7).applyQuaternion(new Zt().setFromUnitVectors(N0(0,1,0),P.normalize())).translate(...V.toArray()),Z)},r=(I,F,C,G,Z,P,V)=>n(I,new $n(G,Z,P,2,V).translate(0,F,C));r(g,.145,0,.37,.177,.492,.048),r(f,.247,.007,.415,.196,.497,.059),r(p,.323,.104,.382,.143,.258,.038),x(g,0,.201,-.242,.303,.103,.021);for(let I of[-1,1]){x(y,I*.101,.216,-.257,.073,.016,.009,6),a(g,[I*.145,.182,-.149],[I*.179,.102,-.259],.018),c(i,I*.179,.099,-.259,.03,.064,5);for(let F=-2;F<=2;F++)x(p,I*.208,.266,.072+F*.035,.004,.059,.017);x(b,I*.116,.264,.255,.068,.024,.009,6);for(let F of[-1,1])x(i,I*.171,.277,F*.186,.017,.013,.021,5)}x(g,0,.053,-.209,.194,.067,.094);for(let I=-3;I<=3;I++)x(i,I*.023,.059,-.259,.006,.044,.009,5);c(g,0,.37,-.098,.075,.059),c(b,0,.398,-.098,.078,.02),c(p,0,.418,-.098,.063,.029,5),x(i,0,.395,.109,.272,.013,.14,5);for(let I=-3;I<=3;I++)x(g,I*.034,.403,.109,.017,.007,.108,4,-.4);s=1,x("ffae23",0,0,-.078,.035,.013,.01,6);for(let I of[-1,1]){s=I<0?2:3,c(p,0,.08,0,.086,.029),c(f,0,.096,0,.071,.013);for(let F=0;F<30;F++){const C=F*b0/15;a(F%7===0?"d49d59":"243434",[.065*t0(C),.072,.065*hn(C)],[.136*t0(C+.21*I),.014,.136*hn(C+.21*I)],.011,4),F%5===0&&x(i,.041*t0(C),.105,.041*hn(C),.012,.009,.022,5,C)}s=I<0?4:5;for(let F of[-1,1]){const C=.188*F;n(g,new Ke(.072,.072,.066,20).rotateZ(b0/2).translate(C,0,0)),n(p,new Ke(.044,.044,.075,14).rotateZ(b0/2).translate(C,0,0),5);for(let G=0;G<5;G++){const Z=G*b0*.4;x(f,.228*F,.028*hn(Z),.028*t0(Z),.009,.008,.008)}}}s=6,x("ffb122",0,0,0,.104,.014,.008,6);const h=[];for(let I=0;I<8;I++){s=I+7;const F=["dcc485","537246","ae5942","deb994"][I%4];for(let C of[-1,1])n(F,new gt(.041,.003,.081).rotateZ(-C*.283).translate(.019*C,0,0));I%2===0&&x(p,0,.009,-.01,.034,.003,.012),h.push({x:Cn+.217*t0(I*2.43),z:9.07-I*2.384+.412*hn(I*7.32),done:!1})}const d=new Bt;for(let[I,F,C]of[["position",o,3],["normal",u,3],["reflectance",m,3],["jointKind",v,2]])d.setAttribute(I,new ht(F,C));d.setIndex(l),d.boundingSphere=new on(N0(),24);const w=Array.from({length:15},()=>new Ce),k=new wt({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,glslVersion:t.glslVersion,uniforms:{...t.uniforms,rig:{value:w},firstPerson:{value:0},fit:{value:N0(1,1,1)},outfit:{value:N0(1,1,1)},expression:{value:new n0},affect:{value:new n0}}}),M=new Ve(d,k);M.name="Chổi 07 · Alley recycler",e.add(M);const A=new Ve(new nn(.921,1.067).rotateX(-b0/2),new wt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.003,.006,.01,.68*exp(-dot(st,st)*18.));}"}));A.position.y=.008,M.add(A);let T=7.21,E=1,U=b0,z=.61,j=null,L=0,B=0,D=0;return M.userData.collected=0,(I,F)=>{const C=I1(.1,Fo(0,j===null?0:F-j));j=F;const G=I==null?void 0:I.p;M.visible=!G||Math.hypot(G.x-Cn,G.z-T)<36;const Z=G&&G.y<1&&T1(G.x-Cn)<(I.bike?1.28:.88)&&T1(G.z-T)<(I.bike?3.1:1.56),P=Z&&(G.z-T)*E>-.25;if(L>0){L=Fo(0,L-C);const V=L*L*(3-2*L);U=b0*(E===1?1-V:V)}else D=P?D+C:0,z+=(P?0:.662-z)*(1-Math.exp(-C*3.6)),P&&(z*=Math.exp(-C*11)),T+=E*z*C,B+=z*C/.072,(T1(T)>=L1&&T*E>0||D>.78)&&(T=Fo(-L1,I1(L1,T)),L=1,E*=-1,z=D=0);M.position.set(Cn,0,T),M.rotation.y=U,w[1].makeRotationY(F*5.12).setPosition(0,.398,-.098);for(let V of[-1,1])w[V<0?2:3].makeRotationY(V*13.74*F).setPosition(V*.179,0,-.259),w[V<0?4:5].makeRotationX(-B).setPosition(0,.077,.13*V);w[6].makeScale(Z&&t0(F*15)>0?1:.001,1,1).setPosition(0,.29,-.245);for(let V=0;V<h.length;V++){const $=h[V],_=($.z-T)*E;$.done&&_>8.3&&(!G||Math.hypot(G.x-Cn,G.z-$.z)>6)&&($.done=!1),!$.done&&_<.182&&_>=.099&&!L&&($.done=!0,M.userData.collected++);const W=$.done?1:L||_<0?0:I1(1,Fo(0,(.612-_)/.43)),Y=($.x-Cn)*(1-W)+.048*t0(8*W)*W*(1-W),S=$.z-T+.033*t0(W*b0)*E,R=1-W*W;w[V+7].makeRotationFromEuler(new Yt(.417*t0(W*b0),V*6.9-U+W*3.12,.7*t0(W*b0),"YXZ")).scale(N0(R,R,R)).setPosition(Y*hn(U)-S*t0(U),.016+.049*W,Y*t0(U)+S*hn(U))}}}const{sin:Xt,cos:_n}=Math,lo=(...e)=>new pe(...e),xl=lo(0,1,0),yl={check:[21,22,25,32,44,49,51,55,56,57,80,81,82,84,88,89,90],scan:[58,59,91],cargo:[29,95,98,101],credit:[53,74,75,76,77,79,86],radio:[30],probe:[42,48,50,54,78,83,85,94,96,97],drink:[37,38,47,92,99,104,105],kettle:[34,45,46],letters:[43,52,87],paper:[102,103],date:[35,36],mix:[5],keys:[41],array:[2],sing:[93],bass:[100]},z0=new Map(Object.entries(yl).flatMap(([e,t])=>t.map(o=>[o,e])));function wl(e,{set:t,box:o,ell:u,line:m,chain:v,form:l}){const s=z0.get(e),n="a0adb3",g="1d2933",p="e4a045",b="6dddc4";if(s==="cargo"){t(11),o("ad7d53",.17,-.056,-.054,.296,.183,.218,1),o("866246",.17,.036,-.054,.292,.004,.029,4),o("e7d9b3",.17,.04,-.054,.123,.005,.109,1);for(let f of[.074,.266])o(g,f,-.056,-.054,.019,.192,.222,4),o(p,f,.046,-.087,.027,.009,.031,5);for(let f=0;f<14;f++)o("292d3d",.13+.006*f,.044,-.067,.001+.002*(f%2),.002,.032,4);o("9e332e",.191,.044,-.025,.055,.002,.016,4)}if(s==="scan"||s==="radio"){t(14),o(g,-.026,-.061,0,.058,.163,.061,4),o("596069",-.026,-.06,-.03,.064,.109,.009,5);for(let f=0;f<6;f++)o("1a2832",-.026,-.093+.013*f,-.037,.052,.006,.008,4);if(o(n,-.026,.022,0,.066,.017,.074,5),s==="scan"){o("ad2828",-.026,.019,-.06,.075,.069,.133,4),o(g,-.026,.019,-.128,.066,.055,.011,4),o("ff452e",-.026,.019,-.135,.047,.008,.003,6),t(11),o("dfdbbb",.067,-.068,-.028,.106,.009,.076,4),o("a22728",.059,-.061,-.051,.088,.007,.014,4);for(let f=0;f<9;f++)o("1f2126",.033+.006*f,-.061,-.017,.003,.007,.02,4)}else m(g,[-.035,.03,-.013],[-.036,.182,-.011],.007,4),o(b,-.026,.003,-.034,.026,.011,.005,6)}if(s==="kettle"){t(14);const f=-.045;if(e===34){l(n,[[-.178,.037,.037,0,f],[-.018,.046,.046,0,f],[.019,.03,.03,0,f],[.046,.023,.023,0,f]],5,14),l("64402c",[[-.099,.042,.042,0,f],[-.072,.045,.045,0,f]],4,14),l(g,[[.018,.032,.032,0,f],[.022,.032,.032,0,f],[.024,.029,.029,0,f]],4,18),l("bc9154",[[.041,.025,.025,0,f],[.047,.024,.024,0,f],[.048,.019,.019,0,f]],5,18);for(const i of[-.102,-.072,-.021]){const y=i<-.09?.043:.0465;l("c69851",[[i,y,y,0,f],[i+.003,y,y,0,f]],5,16,null,!1)}}else m("744b2e",[0,-.076,.052],[0,-.077,-.056],.015,4),m("beb9ac",[0,-.077,-.056],[0,-.137,-.207],.008,5),u("9f9c8e",0,-.138,-.239,.058,.011,.047,5),u(e===45?"c2934d":"ab5621",0,-.13,-.239,.051,.013,.041,4)}if(s==="letters"){t(11);const f=e===87?"eee2bf":e===43?"4674be":"a85949";for(let i=0;i<4;i++)o(f,.107,-.076+i*.0085,-.031,.222,.008,.172,1,0,i*.008);if(o(e===87?"a64326":"f3cb8c",.051,-.045,-.088,.115,.002,.022,1),e===87)for(let i=0;i<6;i++)o("413323",.089,-.044,-.063+i*.016,.14+.038*Xt(i),.002,.005,4);if(e!==87)for(let i=-2;i<3;i++)o("e7b25a",.071,-.044,-.025+i*.018,.164,.002,.003,1)}if(s==="paper"){t(14);const f=e===103?"eab34a":"d3e0d5";for(let i of[-1,1])o(f,-.049,-.026,i*.031,.186,.072,.006,1,-.51*i),o(f,-.049+i*.031,.023,0,.087,.072,.004,1,0,0,-i*.79);if(o("a94736",-.049,-.035,0,.163,.013,.059,1),e===103){t(1),o("1c5357",0,.212,.176,.287,.312,.122,4),o("da9854",0,.163,.24,.238,.134,.046,4),o("ffe8ad",0,.169,.265,.081,.028,.005,1);for(let i of[-1,1])v("213e43",[[i*.104,.175,.154],[i*.116,.434,.085],[i*.12,.457,-.055],[i*.116,.307,-.125],[i*.139,.136,-.066],[i*.106,.114,.156]],.018,1)}}if(s==="sing"){t(14),m(g,[.036,-.132,-.04],[-.047,.016,.064],.018,4),u("433e42",-.055,.027,.071,.034,.032,.034,5,16,10);const f=new pe(-.083,.148,.104).normalize(),i=new pe(f.y,-f.x,0).normalize(),y=new pe().crossVectors(f,i),x=(c,a,r)=>new pe(-.055,.027,.071).addScaledVector(f,r).addScaledVector(i,c).addScaledVector(y,a).toArray();for(let c=-4;c<=4;c++){const a=c*.0065,r=Math.sqrt(.034**2-a*a),h=[];for(let d=0;d<=16;d++)h.push(x(r*_n(d*Math.PI/8),r*Xt(d*Math.PI/8),a));v(c===0?"c18355":n,h,c===0?.0024:68e-5,5)}for(let c=0;c<12;c++){const a=c*Math.PI/6,r=[];for(let h=0;h<=10;h++){const d=h*.314159,w=.034*Xt(d);r.push(x(w*_n(a),w*Xt(a),.033*_n(d)))}v(n,r,53e-5,5)}m("c6884e",x(0,0,-.05),x(0,0,-.044),.019,5),m("675e50",x(0,0,-.204),x(0,0,-.199),.019,5)}if(s==="bass"){t(1);const f="874330";u(f,.079,.078,-.205,.162,.153,.042,4),u(f,-.01,.087,-.205,.163,.117,.044,4),m("c98252",[.045,.082,-.205],[-.558,.294,-.21],.037,4,8);for(const i of[.024,.073])o("221f20",i,.092-.35*i,-.247,.021,.064,.007,4,0,0,-.34);o("936743",.14,.047,-.247,.031,.06,.008,5,0,0,-.34);for(let i=-2;i<=1;i++)m("d9c694",[.142,.053+i*.009,-.251],[-.559,.303+i*.009,-.251],.0013,5);for(let i=0;i<10;i++)o("b69066",-.149-i*.036,.154+i*.0125,-.247,.004,.064,.006,5,0,0,-.34);v("453539",[[.157,.073,-.168],[.137,.393,.071],[-.087,.461,.054],[-.15,.402,-.065],[-.112,.116,-.208]],.019,4)}}const fs=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function kl(e,t,o=0){const u=(e*t+o)%1;return fs((u-.07)*5)*(1-fs((u-.48)*4.2))}function Ml(e,t,o,u,m,v=z0.get(e)){if(!v)return null;const l=t*(.946+.008*(e%13))+e*4.872,s=1-o;if(v==="drink"||v==="date")return Sc(e,t,l,v,s,u,m);const n=s*kl(l,.153),g=s*(.5+.5*Xt(l*3.67)),p=s*(.5+.5*_n(l*1.91)),b=v==="sing"||v==="bass",f=e>=102,i=v==="keys"||v==="kettle"||v==="mix"||v==="array",y=(t*.19+e%2*.5)%1,x=f&&y>.11&&y<.45;return{job:v,c:l,lift:n,beat:g,move:p,chat:x,active:s,lean:f?.015+.084*n:i?.262+.079*p:b?.028:.105+.093*g,pitch:v==="scan"?-.47*n:b?-.03:f?-.31+.28*n:i?-.49+.16*p:-.507+.32*n,yaw:v==="scan"?.61*_n(l*.67)*(1-n):f?.087*_n(l):.157*Xt(l*.87),turn:Xt(l*1.94)*(i||b?.137:.063),smile:f?.47:.03}}function zl(e,t,o,u,m,v,l,s,n){const{id:g,mesh:p}=e,b=o?1:-1,{job:f,c:i,lift:y,beat:x,move:c,active:a}=u,r=p.scale.y,h=(T,E,U)=>s.set(T/p.scale.x,E/r,U/p.scale.z),d=(T,E,U)=>s.set(T,E,U).sub(p.position).applyAxisAngle(xl,-p.rotation.y).divide(p.scale);let w=0;if(qc(e,o,u,m,s)){const{upper:T,fore:E}=e.shape,U=f==="bass"&&!o?lo(-.94,-1,.21):lo(b*.86,-1,.38);return l.copy(qt(v,s,U,T,E)),0}if(f==="radio")return n;if(f==="sing")s.set(-.272,1.177+.38*x,-.286),w=1.242+1.51*x;else if(f==="kettle")s.set(-.177,1.101+.052*c,-.247),w=1.165+.097*Xt(i*2.1);else if(f==="mix"){d(26.744+.055*Xt(i*2.11+o),1.181+.021*x,o?-.256+.07*c:.239+.082*x);const T=o?y:0;s.lerp(m.clone().add(lo(.126,.011,-.04)),T),w=1.347+1.51*T}else if(f==="keys"){const T=Math.pow(.5+.5*Xt(i*22+o*3.4),2)*a;d(29.707+.053*c,1.136-.022*T,-11.75+b*.093+.079*Xt(i*3.07+o)),w=1.29}else if(f==="drink"||f==="date")if(f==="date"&&o===(g===35?0:1)){const T=g===35?-1:1;d(22.105+T*.069,.979+.044*Xt(t*1.28)+.014*T,1.912+.024*Xt(t*.94)),w=.951}else if(g>=104)h(-.208,.692,-.348-.057*c),w=.889;else return n;else return n;const{upper:k,fore:M}=e.shape,A=s.clone().sub(v);return A.length()>k+M&&s.copy(v).add(A.setLength(k+M)),l.copy(qt(v,s,lo(b*.743,-1,.41),k,M)),w}const{sin:ot,cos:B0,exp:Pl,pow:qo,abs:Z0,max:J0,min:zn,sqrt:ps}=Math,ve=(e,t)=>Pl(-(e*e)/(t*t)),mn=[[-3,1,-46,-38],[0,22,-66,-15],[5,33,-74,-1],[14,47,-79,20],[27,57,-78,38],[44,64,-80,61],[66,69,-79,85],[84,73,-81,99],[105,74,-79,104],[122,74,-85,104],[148,76,-84,98],[165,73,-80,90],[181,66,-73,76],[198,46,-55,58],[210,23,-30,40],[215,1,4,7]];function Ro(e){let t=0;for(;t<mn.length-2&&e>mn[t+1][0];)t++;const o=mn[t],u=mn[t+1],m=(e-o[0])/(u[0]-o[0]);return[1,2,3].map(v=>{const l=mn[J0(0,t-1)],s=mn[zn(t+2,mn.length-1)],n=(u[v]-l[v])/(u[0]-l[0]),g=(s[v]-o[v])/(s[0]-o[0]);return(1-m)*(1-m)*((1+2*m)*o[v]+m*(u[0]-o[0])*n)+m*m*((3-2*m)*u[v]+(m-1)*(u[0]-o[0])*g)})}function No(e,t){const o=Z0(e),u=ve(o-31,18),m=o-30.6,v=J0(0,1-(m/16)**2),l=t-109.6-.075*m;return 8.4*u*ve(t-109,13)-5.3*u*ve(t-108,6)-3.3*u*ve(t-126,8)-1.95*ve(m,10)*ve(l,6.5)-1.13*v*ve(l-5.6*v,2.5)-.93*v*ve(l+6.8*v,2.8)+1.01*v*ve(l-8.4*v-1.7,2.1)+.87*ve(o-20+.33*(t-52),4.25)*ve(t-52,12)+1.2*ve(o-12,4.6)*ve(t-64,2.2)-1.1*ve(o,3.8)*ve(t-64,3.25)-6*ve(o-39,23)*ve(t-86,17)-10*ve(o,9)*ve(t-90,32)-14*ve(o,12)*ve(t-74,10)-7*ve(o-12,6)*ve(t-69,5)+2*ve(o-9,3)*ve(t-66,2)+1.15*ve(o,3.4)*ve(t-55,6)-5.1*ve(o,23)*ve(t-46,16)-3.7*ve(o-5,14)*ve(t-45,4)-4.6*ve(o,17)*ve(t-35,5)+1.55*ve(o,16)*ve(t-40,1.7)+2.2*ve(o,16)*ve(t-26,5)-2.8*ve(o,21)*ve(t-15,10)+2.4*ve(o-24,6)*ve(t-40,6)}function Sl(e){const{position:t}=e.attributes,o=[];for(let u=0;u<t.count;u++){const m=Z0(t.getX(u)),v=t.getY(u),l=t.getZ(u),s=zn(1,J0(0,(-l-30)/26)),n=ve(v-39.8,8.9)*ve(m,19)*s,g=ve(v-83,17)*ve(m-43,20)*s,p=ve(v-116-.11*(m-31),4.7)*ve(m-34,14)*s,b=178-72*(m/76)**2,f=.51*ve(v-b,11)*zn(1,J0(0,(-l-12)/27)),i=1-.22*p-.16*ve(v-2,8)-f;o.push(i,i*(1-.355*n-.096*g),i*(1-.133*n-.047*g))}return e.setAttribute("color",new ht(o,3))}function gn(e,t,o,u,m,v){const l=new E0(o.map(p=>new pe(...p))),s=l.getSpacedPoints(v),{normals:n,binormals:g}=l.computeFrenetFrames(v,!1);e.put(t,zt(m,v,(p,b)=>{const f=Math.round(v*b),i=p*w0,y=u*(.025+.975*ot(b*kn)**.63);return s[f].clone().addScaledVector(n[f],y*B0(i)).addScaledVector(g[f],.6*y*ot(i)).toArray()}))}function Al(e){const{put:t,set:o,cable:u,sphere:m,box:v,loft:l,r:s,high:n}=e;o("face",1),l("neck",[[350,75,73,4],[412,87,67,3],[437,79,60,6],[453,68,55,8],[472,57,53,10],[491,51,48,12],[514,49,48,13],[536,51,51,15],[556,53,55,15],[588,51,53,11]],0,n?46:24,(f,i,y)=>{const x=ve(Z0(ot(y))-.46-.005*(i-469),.15)*ve(i-493,46);f[2]-=B0(y)*4.5*x}),o("face",2),t("face",Sl(zt(n?192:112,n?142:96,(f,i)=>{const y=(f-.5)*w0,x=-3+i*218,[c,a,r]=Ro(x),h=B0(y),d=-ot(y)*(c-3.3*ve(x-32,25)-1.6*ve(x-126,20)+1.36*ve(x-67,15)-.94*ve(x-22,20)+.72*ot(y)*ve(x-53,29)),w=h>0?a*qo(h,.76)+No(d,x)*h:r*-h,k=J0(0,zn(1,(.43-h)*2.4)),M=k*k*(3-2*k),A=.5-d/209,T=.961-x/209,E=(2.25-.04*d)*ve(Z0(d)-23,10)*ve(x-40,11)*J0(0,h);return[d,x+E,w,A*(1-M)+(.5-Math.sign(d)*.239)*M,1-J0(.04,zn(.953,T*(1-M)+.662*M))]})));for(const f of[-1,1]){if(m("skin",[f*72,89,0],[11,26,12],[.19,0,-f*.14]),m("lip",[f*81,91,-3],[2.6,13,7.8],[.3,0,-f*.15]),u("skin",[[f*79,74,0],[f*83,80,3],[f*84,89,3],[f*84,99,0],[f*81,104,-7]],1.92,8),u("skin",[[f*83,89,3],[f*83,96,-1],[f*82,97,-6]],1.49,5),u("skin",[[f*77,74,-7],[f*83,90,6],[f*83,107,4],[f*78,111,-6],[f*76,93,-11]],2.55,8),m("skin",[f*82,87,-8],[2.1,4.4,3.4]),m("copper",[f*79,70,-7],[2.45,2.45,2.45]),n){const i=f*30.6+1.73,y=111.5,[x,c]=Ro(y),a=ps(1-(i/x)**2),r=c*qo(a,.76)+No(i,y)*a;m("glint",[i,y,r-.16],[.73,.55,.44],void 0,9),m("glint",[i-1.53,y+.42,r-.15-.5*f],[.29,.31,.29],void 0,7)}if(n)for(let i=0;i<28;i++){const y=i/27,x=f*(18+28*y),c=106.8+7.15*ot(kn*y)**.72+2.2*y,[a,r]=Ro(c),h=ps(1-(x/a)**2),d=r*qo(h,.76)+No(x,c)*h;gn(e,"hair",[[x,c,d+.25],[x+f*y,c+.7,d-1.5],[x+f*y*2.2,c+2*s()+1.1,d-2.9]],.2,3,4)}}o("hair",2);function g(f,i,y=0){const x=B0(f),c=ot(i*kn/2),a=90+88*J0(0,x)+51*zn(0,x)-14*ve(Z0(f)-1.29,.24)-5*ve(f-.03,.15)+2.4*ot(7*f)+1.4*B0(13*f)+.7*ot(31*f),r=a+(215-a)*c,[h,d,w]=Ro(r),k=(.8+5*zn(1,c*7)+y)*B0(i*kn/2),M=-(h+k)*ot(f),A=(x>0?d*qo(x,.76)+No(M,r)*x:w*-x)-k*x;return[M,r+(9+y)*c,A+c*c*6]}t("hair",zt(n?108:72,24,(f,i)=>g((f-.5)*w0,i))),m("hair",[0,139,75],[64,70,49]),m("hair",[-4,175,114],[54,51,51],[.24,.06,-.28],32),m("web",[0,167,102],[54,21,40],[.7,0,0]);const p=n?272:107;for(let f=0;f<p;f++){const i=((f+.83*s())/p-.5)*w0,y=s()*9,x=s(),c=[];for(let a=0;a<=9;a++){const r=a/9,h=ot(r*kn),d=(.29+.13*ot(4*i)+.08*ot(i*12))*h*ve(i,1.32),w=g(i+d+.038*ot(5*r+14*i)*h,r*.89,h*(.8+x*5.1));w[2]+=r**3*(84+y),w[1]+=h*y-r**5*14,a||(w[1]-=s()*5),c.push(w)}gn(e,f%5?"hair":f%10?"silk":"strand",c,.64+s()*(n?1.64:2.34),n?5:4,n?22:12)}for(let f=0;f<(n?86:31);f++){const i=[],y=s()*w0,x=s()*w0,c=f%7===0;for(let a=0;a<=12;a++){const r=a*.49+x,h=y+a*.095,d=49+s()*6+(c?8:0);i.push([-4+B0(r)*d,175+ot(r)*d*B0(h),114+ot(r)*d*ot(h)])}gn(e,f%5?"hair":"silk",i,c?.51:1+2.5*s(),4,n?24:14)}for(const f of[-1,1]){for(let y=0;y<(n?46:20);y++){const x=s(),c=16*s(),a=9*s(),r=f*(69+x*4);gn(e,y%6?"hair":"silk",[[f*(44+x*6),181,-64+x*15],[f*(63+x*5),160,-53+x*20],[r,132,-39+x*19],[f*(75+x*3),104+c,-16+x*16],[f*(72+x*3),94+c,-10+x*32],[r,73+a,3+c]],.54+s()*1.25,4,n?16:9)}const i=[[[22,183,-78],[31,171,-88],[46,151,-82],[58,122,-72],[62,93,-65],[55,63,-68],[51,27,-62],[61,7,-55]],[[43,175,-67],[59,160,-70],[68,129,-60],[73,96,-46],[70,71,-43],[60,39,-58],[63,21,-52]],[[50,171,-65],[67,156,-49],[74,126,-35],[78,97,-25],[72,68,-22],[71,43,-30],[76,28,-38]],[[7,185,-77],[15,171,-91],[24,160,-91],[29,149,-89],[33,142,-84]]];for(let y=0;y<i.length;y++)for(let x=0;x<(y===3?f===1?0:3:n?10:5);x++){const c=(s()-.5)*5,a=(s()-.5)*47,r=3*s(),h=s()*w0,d=i[y].map(([w,k,M],A)=>{const T=A/(i[y].length-1),E=ot(7*T+h);return[f*(w+c+E*2.4+(f===1?10*ot(kn*T):0)),k+T*T*(a+(f===1&&y===0?34:0)),M-r+E*1.3]});gn(e,x%4?"hair":"strand",d,(.18+.59*s())*(y===3?.65:1),4,n?23:13)}}for(let f=0;f<26;f++){const i=(s()-.5)*120;gn(e,"hair",[[i*.7,153,92],[i,107,105-Z0(i)*.31],[i,61,78-Z0(i)*.21],[i*1.1,1+40*s(),64-Z0(i)*.31]],.32+s()*1.5,4,10)}for(let f=0;f<(n?92:48);f++){const i=(f/(n?91:47)-.5)*2.44,y=f*541.49,x=.5+.5*ot(y),c=3+7*x,a=[];for(let r=0;r<6;r++){const h=r/5,d=(1-h)**3,w=g(i-(.066*ot(y)+.035)*d+.154*h+.014*B0(5*h+y),.012+h*.201,1.27);w[1]-=c*d,w[2]-=(1.8+1.3*x)*d,a.push(w)}gn(e,f%5?"hair":"silk",a,.44+x*.43,3,n?11:7)}o("link",2);const b=-1;v("rubber",[b*75,67,11],[18,43,29],4,[.22,0,0]),v("alloy",[b*84,67,11],[4,39,24],1.8,[.22,0,0]),v("glass",[b*87,67,11],[4,36,22],1.8,[.22,0,0]),v("lamp",[b*89.2,67,9],[1,21,3],.4,[.22,0,0]);for(const f of[54,80])for(const i of[-5,5])m("copper",[b*89,f,11+i+(f-67)*.22],[1.15,1.35,1.35]);for(let f=0;f<5;f++)v("body",[b*89.5,61+2.5*f,15+f*.48],[1.3,1,5],.35);for(let f=0;f<2;f++){const i=b*(78+6*f);u(f?"body":"rubber",[[i,51,9],[i,33,11+f*5],[i*.9,-5,32+f*5],[i*.69,-58,29]],1.59,7),u("copper",[[i,45,9],[i,51,9]],2.26,8)}}const{sin:$t,cos:Wt,abs:_o}=Math,dt=(e,t)=>Math.exp(-(e*e)/(t*t));function us(e,t){return(o,u,m)=>{const v=-$t(m)*e,l=Wt(m),s=-u,n=t?dt(s-125,61):dt(s-242,96),g=t?dt(s-295,52):dt(s-90,56)+.9*dt(s-360,49),p=.12*s+v*2.7+l*$t(s*.016),b=g*(3.7*$t(p)+1.8*$t(1.63*p+2.6));o[0]+=e*(v*b+n*(t?3*v-2:4*v+3)),o[1]+=g*(v*5+$t(m*3+s*.033)*3),o[2]+=(t?9:-7)*n-l*b,t||(o[0]*=1-.117*dt(s-419,134),o[2]+=dt(s-80,67)*(6+Math.max(0,-l)*13)+l*dt(s-419,125)*5)}}function jl(e,t,o){const u=Wt(o),m=-t,v=dt(m-214,56)*(3.4*$t(.142*m+2.9*$t(o))+1.5*Wt(7*o-.046*m));e[0]-=$t(o)*v,e[2]-=u*v+5*dt(m-172,62)}function Il(e){const{box:t,sphere:o,cable:u,set:m,loft:v,put:l,high:s}=e;m("shell",1);const n=[[20,144,103,7],[23,163,116,6],[45,154,111,6],[57,151,108,5],[68,146,104,4],[87,139,101,3],[108,133,96,2],[128,129,94,1],[140,132,97],[152,129,94],[167,133,99],[192,137,103],[216,146,111,-3],[242,153,119,-8],[269,159,126,-13],[293,160,125,-12],[316,158,118,-8],[343,154,110,-3],[365,159,101,2],[387,170,95,4],[409,165,89,5],[426,145,82,6],[446,107,74],[460,76,60]],g=(i,y,x)=>{const c=dt(y-115,65)*$t(4*x+y*.064);i[1]+=c*7,i[2]-=Wt(x)*c*3.5,Wt(x)>0&&(i[2]-=dt(y-278,59)*dt(_o(i[0])-72,53)*13),i[2]-=dt(y-129,68)*Math.max(0,-Wt(x))*8};v("coat",n,2.25,s?48:28,g),v("web",[[401,93,84,6],[438,85,82,7],[448,69,66,7],[454,64,63,8],[458,70,65,9],[465,68,67,8],[471,61,62,10],[487,60,61,11],[491,59,60,10],[492,44,47,12]],1.7);for(let i=0;i<5;i++){const y=Array.from({length:25},(x,c)=>{const a=w0*c/24;return[-63*$t(a),466+i*5+3*$t(3*a+.52*i),10-63*Wt(a)]});u(i===1?"rim":"rubber",y,1.65,5,48)}const p=(i,y,x=0)=>{const c=(i-.5)*w0;return[-(96+9*y+x)*$t(c),397+y*(107-39*Wt(c)-10*Wt(2*c))+$t(5*c)*3*y,9-(104+y*10+x)*Wt(c)]};l("coat",zt(64,10,p));for(const i of[.04,.84,.93,1])u(i===.84?"rim":i===.93?"orange":"rubber",Array.from({length:33},(y,x)=>p(x/32,i,1)),i===1?3.5:i===.93?1.25:1.9);function b(i){const y=n.filter(([x])=>x>=45&&x<=387).map(([x,c,a,r=0])=>{const h=-Math.asin(i/c),d=[i,x,r-(a+2)*Wt(h)];return g(d,x,h),d});return i?y.push([i,397,-91]):y.push([0,400,-98],[0,424,-104],[0,455,-108]),y}const f=b(0);u("rubber",f,8),u("alloy",f.map(([i,y,x])=>[i,y,x-6]),2.5),t("alloy",[0,446,-113],[10,17,6],2),t("body",[0,425,-115],[12,32,3],1);for(const i of[-1,1]){m("shell",1);for(let c=0;c<2;c++)u(c?"rubber":"rim",b(i*(22+c*3)),1.55);if(s)for(let c=0;c<f.length-1;c++){const[a,r]=[1,2].map(h=>(f[c][h]+f[c+1][h])*.5);t("rim",[i*8,a,r-1.5],[1.3,6,2])}for(let c=0;c<3;c++)t("tape",[i*(51+c*7),320-c*2,-129+c*2],[4,14,2],0,[.44,i*-.24,-.38]);t("web",[i*73,113,-76],[74,86,20],8,[.09,-i*.45,-i*.15]),t("rubber",[i*75,144,-86],[76,19,7],3,[.14,-i*.45,-i*.15]),t("copper",[i*54,144,-101],[19,3,3],1,[0,-i*.45,-i*.15]),m("rig",1);const y=[[i*113,68,-53],[i*101,178,-74],[i*90,287,-132],[i*112,382,-81],[i*131,425,-42],[i*131,434,33],[i*116,355,94],[i*102,170,81],[i*119,76,63]];for(let c=-3;c<=3;c++)u(c===0?"rubber":"web",y.map(([a,r,h])=>[a+c*5.4,r,h]),5.2);for(const c of[-1,1])u("rim",y.map(([a,r,h])=>[a+c*18.8,r,h-3]),1.1);for(const[c,a,r]of[[297,-131,.23],[213,-96,-.4]]){const h=i*(c===297?91:99);t("body",[h,c,a],[47,43,16],4,[r,0,.1*i]),t("alloy",[h,c,a-7],[42,34,6],2,[r,0,.1*i]),t("rubber",[h,c,a-11],[32,23,5],1,[r,0,.1*i]),t("web",[h,c,a-15],[34,12,5],1,[r,0,.1*i])}for(let c=0;c<4;c++)t("tape",[i*115,384+6*c,-87+3*c],[26,2,1],0,[.5,0,-i*.27]);const x=i<0?9:12;m("shell",x),v("coat",[[-314,31,38],[-276,53,56],[-250,61,57],[-236,54,57],[-207,56,58],[-171,56,61],[-151,59,64],[-109,61,67],[-68,66,72],[-21,70,82],[15,65,71,0,-5*i],[43,44,52,0,-13*i],[55,22,30,0,-24*i],[58,0,0,0,-31*i]],2.5,s?36:22,jl),v("orange",[[-149,65,68],[-120,67,69],[-65,71,77],[-19,75,86],[12,70,76,0,-3*i],[31,60,64,0,-10*i],[42,49,57,0,-14*i],[52,37,43,0,-21*i],[59,20,25,0,-30*i],[62,2,6,0,-37*i]],2.2),u("web",[[i*99,437,-14],[i*126,442,-13],[i*152,435,-11],[i*180,421,-10]].map(([c,a,r])=>[c-i*165,a-387,r]),5);for(let c=0;c<3;c++)u("rim",[[i*53,-180-10*c,-17],[i*54,-193-10*c,3],[i*55,-196-12*c,26]],1.2,4);v("web",[[-188,63,68],[-145,67,72]],1.4),v("tape",[[-176,66,70],[-156,68,73]],1.4);for(const c of[-1,1])u("rubber",[[-i*4,54,c*16],[i*43,23,c*40],[i*59,-46,c*52],[i*56,-143,c*43]],2.1);t("rubber",[i*73,-68,0],[9,85,67],4),t("web",[i*77,-68,0],[6,77,59],2);for(let c=0;c<3;c++)t("tape",[i*81,-58+c*12,0],[1,7,33],0,[.31,0,0]);if(t("orange",[i*81,-87,0],[2,3,41]),m("shell",x+1),v("coat",[[-245,39,41],[-218,43,40],[-205,46,47],[-177,47,48],[-141,49,53],[-111,54,57],[-83,55,59],[-56,55,58],[-39,54,57],[-21,51,54],[4,49,52],[25,39,41],[34,27,29]],2.5),v("rubber",[[-247,43,44],[-212,49,48],[-201,50,51]],1.2),t("web",[i*52,-103,-3],[16,124,73],7,[.02,0,-i*.05]),i===-1){t("body",[-60,-113,-5],[16,80,51],6),t("glass",[-70,-113,-5],[6,71,44],2);for(let c=0;c<7;c++)t(c<3?"lamp":"rim",[-74,-136+c*7,-9+c],[1,2,10+2*c])}m("gloves",x+2),v("web",[[-35,31,41],[-13,35,42],[5,34,36],[22,31,34]],1),u("rim",[[i*20,-24,-26],[i*27,-35,-11],[i*28,-36,15],[i*19,-37,33]],1.6,5),o("rubber",[0,-47,0],[29,61,47],[.11]),t("web",[i*21,-56,-2],[19,61,68],8);for(let c=0;c<4;c++){const a=-31+c*20,r=[66,71,67,55][c];u("rubber",[[i*6,-72,a],[i*10,-98,a],[i*2,-96-r*.47,a-3],[-19*i,-79-r,a-6]],9.4,8),o("coat",[i*26,-80,a],[11,17,10])}u("web",[[0,-24,-25],[-i*20,-61,-48],[-i*27,-96,-44]],14,9)}m("rig",1),t("web",[0,264,-148],[180,27,13],5),t("body",[15,264,-158],[62,35,17],4);for(const i of[-6,4,32,37])t("alloy",[i,264,-166],[3,21,3]);t("orange",[17,264,-168],[13,21,4],1);for(let i=0;i<6;i++)t("rim",[54+i*5,264,-156],[1,20,2]);m("pack",1),t("web",[0,255,112],[241,317,93],25),t("rubber",[0,258,159],[213,300,63],19),t("body",[0,266,189],[181,264,32],13),t("coat",[0,268,205],[164,245,14],5);for(const i of[-1,1]){t("alloy",[i*94,258,196],[10,239,15],4),t("web",[i*120,232,132],[46,151,74],10);for(let y=0;y<4;y++)t("rubber",[i*124,197+21*y,164],[41,11,11],3);for(let y=0;y<5;y++)o("alloy",[i*75,162+50*y,213],[3,3,3],[],9)}for(let i=0;i<9;i++)t("rubber",[0,164+i*10,214],[128,7,8],2),t("rim",[0,166+i*10,218],[121,1.5,3]);t("orange",[0,313,214],[131,93,9],3);for(const i of[14,28,39])t("web",[i,284,219.5],[3,18,2]);for(const i of[276,292])t("web",[21,i,219.5],[14,3,2]);for(let i=0;i<12;i++)t("alloy",[-44+8*i,334,228],[1,3,2]);t("rubber",[0,322,222],[116,49,10],4);for(let i=0;i<12;i++)t(i<7?"lamp":"body",[-44+8*i,321,228],[5,14,4]);for(let i=0;i<3;i++)t("tape",[-44+16*i,284,220],[9,18,2],0,[0,0,-.42]);for(let i=0;i<2;i++){const y=i*31+20;u("alloy",[[y,399,164],[y,423,164]],11,10),u(i?"red":"rubber",[[y,424,164],[y+13,468,150],[121+i*8,419,81],[149,419-i*7,57],[149,415,-48],[140,372,-83]],5,8);for(let x=0;x<4;x++)u("body",[[y,424+x*4,164],[y,426+x*4,164]],7,7)}u("rubber",[[-69,398,152],[-69,526,154]],5,8),u("body",[[-69,514,154],[-69,565,154]],3,8),u("copper",[[-69,552,154],[-69,557,154]],4,9)}function Tl(e){const{box:t,sphere:o,cable:u,set:m,loft:v,high:l}=e;m("pants",0),v("cloth",[[-103,53,55,11],[-95,99,78,13],[-85,149,105,13],[-73,174,119,14],[-56,183,126,14],[-37,184,128,13],[-12,181,127,11],[14,174,122,9],[37,165,117,7],[57,154,109,6],[70,140,99,5]],1.33,l?56:30,(s,n,g)=>{const p=Math.max(0,-Wt(g));s[2]+=p*dt(n+53,62)*(dt(_o(s[0])-84,56)*13-dt(s[0],18)*8),s[1]-=p*dt(n+83,39)*dt(_o(s[0])-86,52)*24}),v("web",[[12,176,124,8],[15,179,126,8],[48,163,118,6],[52,159,114,6]]),t("rubber",[0,32,-117],[63,36,12],4),t("alloy",[0,32,-125],[47,25,6],3),t("body",[0,32,-129],[34,14,4],2),t("orange",[0,32,-132],[21,4,3],1),u("web",[[0,-89,-88],[0,-66,-107],[0,-42,-115],[0,12,-117]],2.1,5);for(const s of[-1,1]){t("cloth",[s*75,33,-102],[13,49,8],2,[.12,-s*.4,0]),u("rim",[[s*53,12,-112],[s*109,-8,-93],[s*159,-32,-53]],1.45);const n=[[s*34,-10,138],[s*71,-8,138],[s*103,-12,127],[s*123,-19,114]];u("web",n,5.4),u("rim",n.map(([g,p,b])=>[g,p+4,b+3]),1.1)}for(const s of[-1,1]){const n=s===-1?3:6;m("pants",n),v("cloth",[[-471,46,52],[-445,60,65],[-422,61,67],[-401,64,71],[-372,68,74],[-347,66,73],[-307,71,78],[-244,73,84],[-182,79,94],[-138,86,101],[-112,90,108],[-81,91,114],[-54,90,114],[-27,84,102],[0,71,85],[27,51,64]],1.74,l?40:24,us(s,!1));for(const g of[-1,1])u("web",[[s*82,-103,29*g],[s*79,-206,29*g],[s*64,-305,29*g],[s*55,-367,21*g]],1.8,5);t("cloth",[s*98,-197,9],[25,126,106],10);for(let g=0;g<2;g++)t("web",[s*112,-174,37-53*g],[9,53,15],3),t("alloy",[s*117,-191,37-53*g],[5,12,12],2);t("web",[s*80,-181,9],[40,155,114],13,[.05,0,.03]),t("rubber",[s*101,-131,10],[12,50,113],5);for(const g of[-23,39])t("rim",[s*106,-149,g],[7,16,17],2);u("web",[[s*42,-36,-88],[s*60,-187,-64],[s*47,-345,-59]],2),m("pants",n+1),v("cloth",[[-414,44,43],[-332,47,55],[-306,51,59],[-283,53,61],[-256,51,61],[-209,54,62],[-164,61,68],[-105,64,69],[-68,62,66],[-37,57,63],[0,61,64],[26,52,46]],2.4,l?40:24,us(s,!0));for(const g of[-92,-232]){const p=g===-92?69:58;v("web",[[g-12,p,p+4,6],[g-9,p+2,p+6,6],[g+9,p+2,p+6,6],[g+12,p,p+4,6]]),t("body",[s*(p+2),g,14],[9,24,41],4),t("rim",[s*(p+7),g,7],[4,16,15],1)}u("rim",[[s*44,-138,-44],[s*42,-203,-39],[s*40,-249,-40],[s*44,-300,-38]],2),t("web",[0,-19,-55],[108,126,43],21),t("body",[0,-16,-75],[89,92,18],8);for(let g=-2;g<=2;g++)t("rubber",[0,-17+15*g,-85],[72-9*_o(g),6,6],2);m("boots",n+2),v("rubber",[[-84,60,144,-64],[-73,67,146,-64],[-51,66,147,-64],[-33,65,138,-59],[-11,57,121,-47],[16,54,87,-20],[47,57,69,-3],[103,61,75,0],[116,60,68],[119,34,51]]),v("web",[[-54,67,147,-65],[-32,65,139,-60],[-12,60,124,-49],[24,54,81,-10],[87,62,77],[100,64,77]],1.3),v("rubber",[[-65,54,59,-146],[-59,61,68,-146],[-45,62,70,-145],[-34,59,66,-145],[-24,55,60,-142],[-18,51,56,-138],[-13,45,49,-129],[-10,34,37,-121],[-8,18,16,-113]],.8,l?36:20,(g,p,b)=>{g[0]-=s*3.5*Wt(b),g[1]+=Math.max(0,(-g[2]-162)*.104)});for(const g of[-1,1])u("rim",[[g*41,-13,-86],[g*47,-22,-126],[g*49,-27,-167],[g*31,-29,-197],[0,-29,-205]],1.45,5),u("web",[[g*38,8,-95],[g*54,-21,-99],[g*64,-38,-72],[g*56,-35,12],[g*56,25,26]],3.2,5);u("web",[[0,86,69],[0,127,78],[0,138,60],[0,110,52]],6.5,6);for(let g=0;g<11;g++)t("rubber",[0,-86,-187+24*g],[g===0||g===10?78:105,11,15],3,[0,.04*s,0]);for(let g=0;g<6;g++){const p=2+g*15,b=-105+Math.min(42,11*g);for(const f of[-1,1])o("alloy",[f*33,p,b],[5,5,5],[],10),u("rubber",[[f*33,p,b],[0,p+6,b-21],[-f*33,p+9,b+5]],3.2)}}}function F1(e,t){const o=new pe,u=new pe;for(const m of e.children){if(m.userData.finish!=="cloth")continue;const{position:v,normal:l}=m.geometry.attributes;for(let s=0;s<v.count;s++){const n=v.getX(s)+t,g=v.getY(s),p=v.getZ(s)-.01;if(g<-.132||g>.015)continue;const b=.78*O0.smoothstep(Math.abs(p),.046,.094)*(1-O0.smoothstep(Math.abs(g+.046),.036,.081));o.set(.5*n,.44*(g+.028),p).normalize(),u.fromBufferAttribute(l,s).lerp(o,b).normalize(),l.setXYZ(s,u.x,u.y,u.z)}}}async function Ll(e=1,t=!1,o=!1){const u=await new Ts().loadAsync("./cover/skin.webp");u.colorSpace=ta,u.anisotropy=8;const m=ic(sc(u),e,t);Al(m),Il(m),Tl(m),o&&(ir(m),rr(m));const v=m.finish(),l=v.bones;F1(l[0],0),F1(l[3],-Ze.hip),F1(l[6],Ze.hip);for(const p of[0,3]){for(const b of l[4+p].children)b.geometry.scale(.88,1,.915);for(const b of l[5+p].children)b.geometry.scale(.86,1,1);for(const b of l[9+p].children)b.geometry.scale(.835,1,.864);for(const b of l[10+p].children)b.geometry.scale(.862,1,.888);for(const b of l[11+p].children)b.userData.part==="gloves"&&b.geometry.scale(.96,1,.96)}const s=(...p)=>new pe(...p),n=s(0,-1,0);function g(p,b,f,i){const y=f.clone().sub(b);l[p].position.copy(b),l[p].scale.y=y.length()/i,l[p].quaternion.setFromUnitVectors(n,y.normalize())}l[0].position.y=l[1].position.y=Ze.pelvis,l[2].position.set(0,Ze.pelvis+Ze.chin,-.009);for(const p of[-1,1]){const b=p<0?0:3,f=s(p*Ze.hip,Ze.pelvis,0),i=s(p*Ze.stance,.0915,-.009+p*.015),y=qt(f,i,s(p*.1,0,-1),Ze.thigh,Ze.shin);g(b+3,f,y,St.thigh),g(b+4,y,i,St.shin),l[b+5].position.copy(i),l[b+5].rotation.y=-p*.1;const x=s(p*Ze.shoulder,Ze.pelvis+Ze.clavicle,-.007),c=x.clone().add(s(p*.062,-Math.sqrt(Ze.upper**2-.062**2-.027**2),.027)),a=c.clone().add(s(p*.014,-Math.sqrt(Ze.fore**2-.014**2-.069**2),-.069));g(b+9,x,c,St.upper),g(b+10,c,a,St.fore),l[b+11].position.copy(a),l[b+11].rotation.set(.18,-p*.1,.035*p)}return v.root.updateMatrixWorld(!0),v}async function Fl({mesh:e,mat:t}){const{root:o,materials:u}=await Ll(0,!0,!0),m=[[],[],[],[],[]];o.traverse(s=>{var w;if(!s.isMesh)return;const n=s.geometry,g=s.parent.userData.joint,p=n.attributes.position.count,b=s.material,{finish:f,part:i}=s.userData,y=f==="face"?1:b.map===u.orange.map?3:b.map?2:f==="lamp"?4:0,x=i==="support"||i==="pinch",c=x?i==="support"?19:20:f==="hair"||f==="silk"||f==="strand"?3:f==="skin"||f==="nail"||i==="face"&&f!=="copper"?2:b.metalness>0||f==="lamp"?4:1,a=new Float32Array(p*3),r=new Uint8Array(p*2),h=new Uint8Array(p).fill(y);for(let k=0;k<p;k++)if(b.color.toArray(a,k*3),r[k*2]=g,r[k*2+1]=c,x){const M=((w=n.attributes.color)==null?void 0:w.getX(k))??1;a[3*k]*=.69*M,a[3*k+1]*=.536*M,a[3*k+2]*=.455*M}else if((f==="skin"||f==="nail")&&(i==="hands"||i==="jersey")){const M=-n.attributes.position.getY(k),A=i==="hands"?O0.smoothstep(M,.018,.115):0,T=Math.abs(n.attributes.normal.getZ(k)),E=A*O0.smoothstep(T,.48,.96),U=A*Math.max(0,1-200*Math.min(Math.abs(M-.086),Math.abs(M-.108))),z=f==="nail"?1:.94-.3*E-.14*U;a[3*k]*=z*(.74-.04*A),a[3*k+1]*=z*(.67-.107*A),a[3*k+2]*=z*(.62-.095*A)}if(n.attributes.color){if(!x)for(let k=0;k<a.length;k++)a[k]*=n.attributes.color.array[k];n.deleteAttribute("color")}n.setAttribute("reflectance",new Vt(a,3)),n.setAttribute("jointKind",new Vt(r,2)),n.setAttribute("paintId",new Vt(h,1)),m[i==="gloves"?0:i==="shell"||i==="rig"||i==="pack"?1:i==="hands"||x?3:i==="jersey"?4:2].push(n)});const v=m.flat(),l=bo(v);if(!l)throw Error("Incompatible character streams");return l.userData.wardrobe=sr(m),l.setDrawRange(...l.userData.wardrobe.street),e.geometry=l,e.frustumCulled=!1,v.forEach(s=>s.dispose()),t.uniforms.fit.value.set(1,1,1),t.uniforms.complexion.value.set(1,1,1),Object.assign(t.uniforms,{skinPlate:{value:u.face.map},weaveMap:{value:u.coat.map},wearMap:{value:u.orange.map}}),t.defines.LAN_HERO=1,t.side=P0,t.needsUpdate=!0,l.index.count/3}const be=(...e)=>new pe(...e),pa=()=>new Ce,ua=be(0,-1,0),e1=()=>new Zt,{sin:re,cos:we,PI:at}=Math,Re=(e,t=0,o=1)=>Math.min(o,Math.max(t,e)),ds={1:[1.015,.948,1.02],7:[.897,.924,.872],19:[.945,1.085,.871],21:[1.04,1.103,1.071],22:[1.055,.976,1.07],23:[.975,1.045,.987],25:[1.025,1.126,1.064],26:[1.015,1.084,1.029],27:[1.03,1.132,1.045],31:[.958,1.114,.902],33:[1.004,1.091,.981],34:[1.032,.957,1.029]},Ys=new Set([2,4,5,22,23,26,27,30,32,33,34,35,36,39,40,41,43,45]),da=[["21494b","263340","e2af42","b36d45","21191b"],["706748","342f2d","d8d5ad","a26240","171419"],["8d3932","282f3b","f9c96d","c07c59","1b1514"],["302c46","1f2429","3cd7d9","b57149","17212c"],["6b2346","201f32","5be1bd","ca8a67","2d1529"],["262637","2e333b","f85b86","a96343","201b25"],["bc8148","262928","ffe674","b66b44","191418"],["5f7283","2d302b","eff7e7","ad6b4c","251a19"],["18594a","453736","e6c08b","d08761","241716"]],Go={102:["a03d3b","2a3039","f5bb6b","c97d56","271619"],103:["eab54c","374f62","b33c39","da9565","231716"],104:["426d75","242f35","bad5c4","ab6949","30231f"],105:["715771","36424d","e3be95","b67959","9e9588"],35:["4d6768","243139","ffcd98","ca8a67","291c25"],36:["913f44","232936","c9e2d8","b57149","171719"],86:["683c4d","1c2931","f1949a","bb7255","1a0d11"],87:["2c514d","1b2425","6de6c7","be7648","1b1916"],88:["1e2429","1b1e28","d93729","cc865c","271c18"],89:["78503a","343534","fcbd49","bd784d","241718"],90:["305663","233441","97ffdb","d99871","171315"],91:["323643","272329","f12828","9c5f47","1c1316"],93:["27252b","291c1b","ff69a6","b67c5d","5b112f"],1:da[1],60:["595a7b","292e3e","f6dda3","b76843","281821"],61:["376156","222635","c7e8df","a46646","241817"],62:["a5493b","452834","e8ab65","c68757","231718"],63:["7a664d","212b32","e8bd72","9b6041","161419"],80:["334065","202d43","d0aa61","ad7758","282023"],81:["934738","342839","decab5","9e6046","211e1d"],82:["d9c794","634549","4c7989","c27b56","2a1919"],83:["1b5667","233543","ffe9a9","955638","181420"],84:["926031","34363a","d8f5ef","995739","282220"],85:["234460","242839","cef1d1","b3704a","26191d"],55:["d3d7bf","32454e","619b88","b17456","373735"],56:["4d746c","2f373c","d6a862","af6644","261619"],57:["44568b","232a32","8ed1cc","ba7955","191715"],41:["416067","31303b","e6ce91","aa6648","201716"],42:["77634d","2b302e","e08d3b","986145","2d201d"],43:["692838","32232e","d8a956","bd7959","21191a"],44:["276378","243445","c5dfa6","a06443","1a1513"],45:["9a482b","402e23","d8bd7c","aa6741","261e1c"],46:["3b5746","333130","d09743","ab6c45","261d1c"],19:["87aca2","759b99","eed6b4","c89070","655c56"],20:["97bac3","232737","f8f1e4","b17352","211d19"],21:["3e5662","283445","fbc85d","a96948","777168"],22:["ce6b2b","26344c","eeeac8","b67d57","211a17"],23:["398481","1e494a","e7f9ec","ca8765","312522"],24:["785143","373639","e6b572","c47d55","221a19"],25:["e28433","343843","f4e6b9","b0805c","3e3530"],26:["303b40","394248","dd5448","a56545","221d17"],27:["324a53","243138","bfa382","955637","453b32"],28:["667a71","293533","f7ce80","bc8256","28201a"],29:["7d3831","423d3a","f7b141","ac6a43","191714"],30:["2e5356","293337","ec6856","ba805b","2e1d19"],31:["663f67","331f2b","fccf8a","c38864","958779"],32:["b0d6d3","609591","d9faef","d69667","241b17"],33:["8f2d31","35302d","ffdca7","b97450","231b17"]};function hs(e,t,o=!1,u=!1){const m=!!Pn(t).seat,v=t>=60&&t<=73,l=t>=102||v||t>=74&&t<=82||[4,11,13,14,16,18,20,31,35,36,37,38,39,40].includes(t),s=[19,21,27,31,105].includes(t),n=t===19,g=t===33,p=t===23||t===32||t===55,b=l||p||n||g||[20,24,28,31].includes(t),[f,i,y,x,c]=Go[t]||da[e],a=t===55?!1:e%2===0,r=t===23||t===57||t<19&&[0,2,3,5,6,8].includes(e),h=t&&t!==103&&t!==7?Jc(Xs(t,a)):x,d="392b24",w="1d1e22",k="c09462",M="11141b",A=[],T=[],E=[],U=[];let z=0;function j(N,q){return q!==1&&q!==13?q:q+(N===f?32:N===i?64:N===y?96:0)}function L(N,q,X,O=3){if(o)return;O=j(N,O);const Q=5,ce=new it(O>=32?16777215:"#"+N),oe=A.length/3;let ne=be(1,0,0);for(let J=0;J<q.length;J++){const ae=be(...q[J]),se=be(...q[Math.min(q.length-1,J+1)]).sub(be(...q[Math.max(0,J-1)])).normalize();Math.abs(se.dot(ne))>.99&&ne.set(0,0,1);const ie=be().crossVectors(se,ne).normalize();ne.crossVectors(ie,se).normalize();for(let ee=0;ee<Q;ee++){const me=ee*2*at/Q,ge=X[J],ke=ae.clone().addScaledVector(ne,we(me)*ge).addScaledVector(ie,re(me)*ge*.84);B(ke.x,ke.y,ke.z,ce,O,.85+.12*we(me));const Le=oe+J*Q+ee,ye=oe+J*Q+(ee+1)%Q;J&&T.push(Le-Q,ye-Q,Le,ye-Q,ye,Le)}}}function B(N,q,X,O,Q,ce=1){A.push(N,q,X),E.push(O.r*ce,O.g*ce,O.b*ce),U.push(z,Q)}function D(N,q,X=1,O=12,Q=null,ce=!0,oe=null){o&&(O=Math.min(O,X===18?22:z===2?12:9)),X=j(N,X);const ne=new it(X>=32?16777215:"#"+N),J=A.length/3;for(let se=0;se<q.length;se++){let[ie,ee,me,ge=0,ke=0,Le=1]=q[se];for(let ye=0;ye<O;ye++){const Ne=ye/O*at*2,et=re(Ne),Xe=we(Ne),f0=[ke+et*ee,ie,ge-Xe*me];Q&&Q(f0,et,Xe,se),B(...f0,ne,X,oe?Le*oe(ie,et,Xe):Le);let rt=J+se*O+ye,p0=J+se*O+(ye+1)%O;se&&T.push(rt-O,rt,p0,p0,p0-O,rt-O)}}if(!ce)return;const ae=J+O*(q.length-1);for(let se=1;se<O-1;se++)T.push(J,J+se,J+se+1,ae,ae+se+1,ae+se)}function I(N,q,X,O,Q,ce,oe,ne=1,J=10,ae=6){if(o){if(Math.max(Q,ce,oe)<.017)return;ae=Math.min(4,ae),J=Math.min(7,J)}const se=[];for(let ie=0;ie<=ae;ie++){let ee=at*(ie/ae-.5);se.push([X+ce*re(ee),Q*we(ee),oe*we(ee),O,q,.89+.11*re(ee)])}D(N,se,ne,J)}function F(N,q,X){X=j(N,X);const O=new it(X>=32?16777215:"#"+N),Q=q.attributes.position,ce=q.index.array,oe=A.length/3;for(let ne=0;ne<Q.count;ne++)B(Q.getX(ne),Q.getY(ne),Q.getZ(ne),O,X);for(let ne of ce)T.push(oe+ne);q.dispose()}function C(N,q,X,O,Q,ce,oe,ne=1,J=0,ae=0,se=0){o&&Math.min(Q,ce,oe)<.012||F(N,new gt(Q,ce,oe).rotateX(J).rotateY(ae).rotateZ(se).translate(q,X,O),ne)}function G(N,q,X,O,Q=1,ce=6){if(o&&O<.007&&Q!==16&&Q!==8)return;let oe=be(...X).sub(be(...q)),ne=be(...q).lerp(be(...X),.5);oe.lengthSq()<1e-9||F(N,new Ke(O,O,oe.length(),o?4:ce,1,!0).applyQuaternion(e1().setFromUnitVectors(ua,oe.normalize())).translate(...ne),Q)}function Z(N,q,X,O=1){for(let Q=1;Q<q.length;Q++)G(N,q[Q-1],q[Q],X,O)}if(u){z=2;const N=t===0?"ef9824":{17:"b84224",18:"f0b542",39:"a5d2cf",40:"365965"}[t]||y;D(N,[[.111,.118,.135,.013],[.152,.125,.143,.01],[.195,.114,.132,.012],[.229,.089,.107,.014],[.252,.056,.065,.016],[.26,.012,.015,.017]],4,28,(X,O,Q,ce)=>{ce<3&&(X[1]-=(1-ce*.33)*(.068-.091*Math.max(0,Q)))});const q=(X,O,Q)=>{X[1]+=.091*Math.max(0,Q)};D(M,[[.036,.116,.137,.012],[.049,.121,.139,.012]],4,28,q),D("fce19e",[[.054,.122,.14,.012],[.062,.123,.141,.012]],5,28,q),D("172837",[[.073,.105,.127,-.006],[.094,.115,.139,-.007],[.141,.116,.14,-.008]],4,28,(X,O,Q)=>{Q<0&&(X[2]=.004)}),I(M,0,.151,-.113,.115,.01,.061,4,26,6);for(const X of[-1,1])I(M,X*.118,.103,.002,.012,.027,.028,4),I(k,X*.126,.103,.002,.009,.018,.018,5),G(M,[X*.094,.071,0],[X*.071,-.014,-.042],.009,4),G("ffe7be",[X*.038,.115,.147],[X*.016,.115,.153],.008,5);if(C(M,0,.117,.155,.104,.033,.015,4),C("ff3514",0,.117,.164,.08,.013,.013,6),!t){for(const X of[-1,1])z=X<0?11:14,Ja(X,!1,29,{ell:I,line:G});return te()}z=0}const P=t===7||t===103,V=a&&!P,$=V?.13:P?.142:.149,_=V?.151:P?.149:.17;D(i,[[-.107,.061,.064,.008],[-.094,.132,.096,.014],[-.067,.17,.119,.014],[-.034,.176,.124,.011],[.008,.171,.121,.007],[.036,.16,.109],[.095,.14,.094]],1,18,(N,q,X)=>{const O=Math.exp(-(((N[1]+.049)/.053)**2));N[0]+=q*(V?.004:.001)*O,X<0&&(N[2]-=X*O*(.004+.009*Math.sin(2.8*q)**2))}),z=1;const W=l&&!p&&(e===4||e===5||e===7||e===8),Y=l&&!W||p,S={pos:A,idx:T,point:B,panel:j,form:D,ribbon:L,ell:I,box:C},R=A.length,H=(N,q,X)=>{const O=Re((N[1]-.385)/.085);N[1]-=(.006+.015*X+.001*q)*O*O*(3-2*O),N[2]-=.003*X*X*O};D(f,[[b?-.021:.021,b?.181:.159,b?.135:.109,.007,0,.66],[b?-.012:.028,b?.183:.161,b?.137:.112,.008],[b?.003:.035,b?.181:.162,b?.133:.112,.007],[b?.019:.042,b?.176:.161,b?.127:.113],[.049,.16,.114],[.059,.159,.115,0,0,.76],[.072,.16,.116],[.086,$+.016,.108],[.102,$+.009,.108],[.113,$+.004,.106,0,0,.81],[.128,$+.008,.108],[.151,$,.105],[.166,$,.105],[.185,$+.007,.111],[.211,$+.012,.11],[.242,_-.005,.116,-.003],[.272,_+.003,.12,-.006],[.302,_+.008,.125,-.008],[.328,_+.009,.127,-.005],[.358,_+.012,.117],[.382,_+.017,.107],[.399,_+.016,.102],[.413,_+.01,.098],[.428,_+.006,.091],[.44,_-.011,.087],[.457,.121,.077],[.472,.089,.069],[.479,.071,.061]],1,32,(N,q,X,O)=>{if((W||Y)&&N[1]>.385){H(N,q,X);return}const Q=(N[1]-.168)/.147,ce=Math.exp(-Q*Q),oe=re(10*q+1.1*X+N[1]*32)*.004+we(18*q-8*X+N[1]*21)*.002,J=Math.exp(-(((N[1]-.125)/.079)**2))*.005*re(125*N[1]+6*q+3*X+re(43*N[1]));if(N[0]+=q*J,N[2]-=X*J,b){const se=1-Re((N[1]-.015)/.105);N[0]*=1+.056*se,N[2]-=X*se*(.012+.023*q*q)}N[1]+=ce*(.008*q*re(O*.887)+.006*re(q*5+O*.45)),N[2]-=X*(oe+.0025*re(O*2.36))*ce,N[0]+=q*oe*.48;const ae=Math.exp(-(((N[1]-.315)/.079)**2))*Math.abs(q)**4;N[2]+=ae*(.007+.003*we(155*N[1]+4*q)),N[0]-=ae*q*(.014+.004*re(113*N[1]-3*q)),V&&(N[2]+=.009*X*Math.exp(-(((N[1]-.147)/.075)**2)),X>0&&(N[2]-=.015*Math.exp(-(((N[1]-.284)/.055)**2+((Math.abs(N[0])-.067)/.052)**2))))}),b||D(w,[[.014,.182,.13,.005],[.057,.17,.123,.003]],4,20),W?(D(y,[[.46,.112,.074,0,0,.59],[.463,.112,.078,0,0,.9],[.466,.107,.077],[.47,.098,.075],[.475,.088,.071],[.479,.077,.067],[.48,.069,.062,0,0,.72],[.476,.062,.057,0,0,.52]],1,32,H,!1),o||D(f,[[.464,.111,.078],[.4655,.1085,.0778]],1,32,H,!1)):Y?Rc(S,R,{coat:f,trim:y,fitted:V,neckline:H,far:o}):(D(f,[[.422,.101,.086],[.47,.094,.081],[.495,.085,.078],[.495,.063,.055],[.491,.049,.041]],1,20,null,!1),D(y,[[.481,.091,.081],[.488,.089,.08]],1,20,null,!1)),b||C(k,0,.044,-.121,.068,.042,.011,5),!n&&!l&&!p&&Dc(S,R,{coat:f,trim:y,trouser:i,pack:e===1||!e,far:o});for(const N of[-1,1])b||(C(d,N*.15,.025,.013,.067,.104,.091,4),C(k,N*.15,.027,-.035,.033,.015,.013,5));if(!e||e===1){const N=(q,X,O,Q,ce,oe)=>{const ne=[[-1,.69],[-.955,.861],[-.83,.95],[-.56,.99],[.04,1],[.47,.99],[.743,.976],[.911,.91],[.976,.76],[1,.54]];D(q,ne.map(([J,ae])=>[O+J*ce,Q*ae,oe*ae,X,0,.84+.16*J]),1,28,(J,ae,se,ie)=>{J[0]=Q*ne[ie][1]*Math.sign(ae)*Math.pow(Math.abs(ae),.46),J[2]=X-oe*ne[ie][1]*Math.sign(se)*Math.pow(Math.abs(se),.53),J[1]+=.004*re(ae*4+ie)+.002*se})};N("343229",.153,.219,.144,.19,.084),N("57442f",.221,.196,.122,.119,.055),N(f,.219,.335,.138,.049,.048);for(const q of[-1,1])Z("2b2520",[[q*.094,.082,.24],[q*.118,.113,.245],[q*.119,.272,.249],[q*.099,.309,.242]],.004,4),Z("88745a",[[q*.096,.034,.196],[q*.134,.073,.195],[q*.144,.272,.188],[q*.136,.375,.19],[q*.095,.401,.184]],.0032,1),C("231e1b",q*.073,.31,.267,.022,.057,.014,4),C("997b52",q*.073,.287,.274,.024,.016,.008,5);for(let q of[-1,1])Z(w,[[q*.1,.27,.181],[q*.106,.392,.134],[q*.125,.45,.024],[q*.113,.438,-.021]],.013,4),C(k,q*.103,.266,.264,.033,.034,.012,5),C(w,q*.103,.176,.264,.022,.142,.01,4);C(M,0,.209,.278,.149,.077,.009,4);for(let q=0;q<3;q++)C(q===0?y:"72e1cb",-.029+q*.032,.218,.286,.017,.039-q*.009,.008,6);for(let q=0;q<7;q++)C("807765",-.041+q*.014,.129,.274,.006,.017,.006,5);G(M,[.119,.39,.161],[.13,.55,.18],.004,4)}if(b&&(e===2||e===8)&&!n&&!g&&!p&&!W){const N=m?-.028:t===18?-.057:-.084,q=(X,O,Q)=>{X[2]-=Q*(.013+.029*O*O)+.003*we(17*O),X[1]+=.009*O+.018*Math.abs(O)**7};D(f,[[N,.192,.149,.009],[N+.026,.189,.143,.008],[-.018,.179,.136],[.03,.167,.123]],1,28,q),D(y,[[N+.006,.193,.152,.008],[N+.012,.193,.151,.008]],1,28,q)}if((e===4||e===6)&&t<19&&(Z("432819",[[-.146,.09,-.08],[-.024,.248,-.14],[.054,.336,-.138],[.125,.434,-.074],[.121,.452,.022],[-.11,.084,.097]],.014,4),C("3e2c23",-.16,.058,-.058,.132,.147,.078,4,0,.48,-.16),C(k,-.182,.061,-.096,.04,.032,.014,5)),e===0){for(let N of[-1,1]){G("665539",[N*.143,.121,.163],[N*.143,.278,.163],.032,4,14);for(let q=0;q<6;q++)G(q%2?"352b1c":"8c6c45",[N*.143,.145+.013*q,.163],[N*.143,.152+.013*q,.163],.034,4,12);G(y,[N*.142,.274,.163],[N*.142,.287,.163],.028,5,12);for(let q=0;q<9;q++)C("cab382",N*.072,.12+.014*q,.263,.003,.007,.002)}for(let N=0;N<4;N++)Z(N%2?"2e2722":"70482c",[[-.112,.366,.2],[-.069,.354-.012*N,.266],[.05,.332-.012*N,.265],[.11,.354,.218]],.0045,4)}if(D(h,[[.418,.09,.072,.002,0,.52],[.456,.076,.066,.007,0,.64],[.485,.063,.059,.011,0,.79],[.511,a?.052:.058,.052,.012],[.543,a?.048:.054,.053,.012,0,.84],[.567,.052,.057,.014,0,.75],[.588,.051,.055,.017,0,.66],[.614,.048,.051,.016,0,.54],[.642,.042,.034,.015,0,.49]],2,22,(N,q,X,O)=>{O>=2&&(N[2]-=.00165*X*Math.cos(7*q+N[1]*8))}),z=2,t!==103&&t!==7){const N=ul(t,a,s,o);D(h,N.rows,18,124,N.sculpt,!0,N.shade);for(const q of[-1,1])hl(q,h,D,o),a&&(I(k,.079*q,.064,-.004,.003,.005,.004,5),e>0&&!n&&!p&&(G(k,[.079*q,.064,0],[.081*q,.032,0],94e-5,5),I(y,.081*q,.032,0,.003,.006,.003,5)))}else{const N=(a?.059:.065)+.005*re(t*4.13),q=[[.001,.019,.027,-.047],[.005,.032,.045,-.039],[.023,N-.008,.063,-.024],[.042,N,.076,-.014],[.057,.066,.083,-.006],[.074,.073,.089,-.001],[.088,.078,.095,.002],[.105,.077,.094,.002],[.122,.079,.097,.001],[.142,.08,.096,.002],[.171,.077,.086,.004],[.2,.059,.066],[.214,.035,.038],[.22,.009,.01]],X=[];for(let O=0;O<q.length-1;O++)for(let Q=0;Q<3;Q+=o?3:1)X.push(q[O].map((ce,oe)=>ce+((q[O+1][oe]??0)-ce)*Q/3));D(h,X,2,52,(O,Q,ce)=>{if(ce<.1)return;const oe=Math.abs(O[0]),ne=O[1],J=(ae,se,ie,ee)=>Math.exp(-(((oe-ae)/ie)**2+((ne-se)/ee)**2));O[2]+=.009*J(.031,.104,.018,.012)-.006*J(.045,.079,.019,.018)-.003*J(.031,.12,.025,.008)-.003*J(.014,.047,.02,.016)-.005*J(.005,.022,.024,.011)+.002*J(.025,.056,.005,.009),O[0]*=1+(.069*re(t*2.975)+(g?.068:0))*J(.045,.063,.04,.038),O[2]-=.0036*we(t*2.33)*J(.047,.072,.02,.023),O[2]-=.004*J(0,.088,.012,.02)+.002*J(.014,.066,.011,.008),O[2]+=.0017*J(0,.059,.0026,.0048)+.0023*J(.008,.034,.016,.0034),O[2]-=.0027*J(.022,.067,.005,.013)+.0018*J(.024,.054,.011,.013),s&&(O[2]+=.0023*J(.032,.09,.023,.004)+.0021*J(.023,.057,.0037,.014)),g&&(O[2]-=.0032*J(.032,.054,.016,.013))}),D(h,[[.065,.006,.008,-.091],[.069,.011,.012,-.093],[.075,.012,.016,-.094],[.081,.009,.014,-.094],[.091,.007,.011,-.092],[.104,.0065,.008,-.092],[.123,.01,.007,-.092]],2,18);for(let O of[-1,1]){let ne=function(){return s?"766354":"513126"};I(h,.077*O,.084,.003,.013,.026,.018,2),I("8f503b",.088*O,.082,.002,.005,.015,.009,2),L(h,[[O*.085,.062,.004],[O*.089,.077,.017],[O*.09,.095,.018],[O*.086,.107,.011],[O*.081,.106,-.004],[O*.08,.095,-.01]],[.0026,.0024,.003,.0031,.0024,.0012],2),L(h,[[O*.088,.068,.002],[O*.091,.084,.01],[O*.086,.094,.002]],[.0012,.0025,.0014],2),L(h,[[O*.004,.068,-.099],[O*.004,.061,-.097],[O*.0065,.049,-.096]],[.0011,.0016,.001],2),I(h,.011*O,.073,-.092,.006,.006,.008,2),I("57291d",O*.009,.068,-.099,.004,.0019,.0028,4);let Q=[],ce=[],oe=[];for(let J=0;J<=12;J+=o?3:1){const ae=J/12,se=re(ae*at),ie=.0165+.029*ae,ee=.101+.004*ae,me=-.092+.015*ae-.004*se;Q.push([ie*O,ee+.0055*se,me-.001]),ce.push([ie*O,ee-.0046*se,me]),J%2===0&&oe.push([O*(ie+.004*ae),.119+.0053*se+.001*O,-.097+.017*ae])}D("ded0ba",[[-1,0],[-.7,0],[0,0],[.7,0],[1,0]].map(([J])=>[.103+J*.005,.0149,.005,-.084,.031*O]),7,24,(J,ae,se,ie)=>{const ee=(ae*O+1)*.5;J[2]=-.092+.015*ee-.004*re(ee*at)-.0014*se,J[1]=.101+.004*ee+.0025*(ie-2)*Math.max(0,re(ee*at))}),Z(c,Q,.00134,8),Z("915343",ce,93e-5,12);for(let J=1;J<oe.length;J++){const ae=(a?.00245:.00322)*(1-.64*((J-1)/5)**2);G(c,oe[J-1],oe[J],ae,3)}if(Z(s?"8d5b49":"995743",Q.slice(1,-1).map(([J,ae,se])=>[J,ae+.0031,se+46e-5]),59e-5,12),!o)for(let J=1;J<12;J++){const[ae,se,ie]=oe[Math.floor(J/2)];L(J%4?c:ne(),[[ae,se-.0013,ie],[ae+O*.002,se+1e-4,ie-.002],[ae+O*.0045,se+.0023,ie-.002]],[45e-5,71e-5,8e-5],3)}if(!o)for(let J=3;J<12;J+=2){let[ae,se,ie]=Q[J];G(c,[ae,se,ie],[ae+.0016*O,se+.0025,ie-.0018],52e-5,8)}a&&(I(k,.079*O,.058,-.004,.004,.008,.004,5),e>0&&!n&&!p&&(G(k,[.079*O,.059,0],[.081*O,.026,0],.0013,5),I(y,.081*O,.025,0,.004,.007,.004,5)))}if(I("351a18",0,.043,-.095,.02,.0034,.0021,11,18),o)I("904a42",0,.042,-.094,.02,.004,.0034,10,12);else{const O=.021+.0018*re(t*4.2);for(const Q of[!0,!1]){const ce=[],oe=[];for(let ne=-9;ne<=9;ne++){const J=ne/9,ae=Math.abs(J),se=1-ae*ae,ie=Q?.0021*se+.0016*Math.exp(-((ae-.32)**2)/.045):-.0031*se;ce.push([O*J,.0439+ie+7e-4*ae,-.0908-.0057*se]),oe.push((Q?.00235:.00336)*Math.pow(se,.64)+3e-4)}L(Q?a?"914039":"7e4034":a?"b45d55":"a65b48",ce,oe,Q?9:10)}for(let Q=-3;Q<=3;Q++)C("d9b9a1",Q*.00325,.042+16e-5*Math.abs(Q),-.0971+24e-5*Q*Q,.00314,.002,6e-4,15)}}if(!u){dl({who:t,female:a,aged:s,far:o,hair:c,form:D,ribbon:L});const N=s?"968979":e===4?"472338":e===8?"4b3020":"352825";if(a){if(e===0||e===6||e===2||g||p||s){const q=e===6?.205:.151;I(c,0,q,.107,.062,.061,.062,3,18,9);for(let X=0;X<13;X++){const O=X*at*2/13;Z(X%4?c:N,[[.04*re(O),q+.044*we(O),.097],[.063*re(O),q+.061*we(O),.126],[.045*re(O+.49),q+.044*we(O+.49),.156],[.008*re(O),q+.011*we(O),.169]],.007,3)}G(y,[-.052,q-.039,.104],[.06,q+.008,.145],.004,5)}e!==6&&!s&&!p&&!g&&ml({id:e,who:t,hair:c,strand:N,far:o,form:D,ribbon:L})}}if(r&&!u){const N=[];for(let O=0;O<=20;O++){let Q=at*O/20;N.push([.094*we(Q),.113+.129*re(Q),.006])}Z(M,N,o?.007:.0046,4);const q=t%3===0?"c39967":t%3===1?"9caeb6":"be7852",X=t%3===0?"62fadb":t%3===1?"88dcff":"ffc16e";for(const O of[-1,1]){if(I(M,O*.092,.099,-.008,.015,.029,.028,4,o?8:18),o){I(q,O*.104,.099,-.008,.005,.021,.021,5,8);continue}const Q=(oe,ne,J,ae,se)=>F(oe,new Ke(J,J,ae,32).rotateZ(Math.PI/2).translate(O*ne,.099,-.008),se),ce=(oe,ne,J,ae,se,ie=0,ee=at*2)=>{const me=new S0(J,ae,5,Math.max(6,Math.ceil(36*ee/(2*at))),ee);F(oe,me.rotateZ(ie).rotateY(O*at/2).translate(O*ne,.099,-.008),se)};Q("20252a",.104,.023,.008,4),ce(q,.107,.0213,.0017,29),Q("0b151c",.109,.0204,.003,4),ce("8d9393",.1106,.0176,55e-5,29),Q("141c22",.111,.0157,.0016,30),ce(X,.1119,.0123,64e-5,6,.44,at*1.24),ce(q,.1119,.0123,57e-5,29,4.5,1.88);for(let oe=-2;oe<=2;oe++){const ne=.0022+.0019*(2-Math.abs(oe));C(oe===2?q:X,O*.112,.099,-.008+oe*.0028,65e-5,ne*2,.0013,oe===2?29:6)}for(let oe=0;oe<3;oe++){const ne=at*(.15+oe*2/3);I(q,O*.111,.099+Math.cos(ne)*.019,-.008+Math.sin(ne)*.019,.001,.0011,.0011,29,7,4)}for(let oe=0;oe<2;oe++)Z(oe?q:M,[[O*.102,.111,-.021],[O*.092,.119+oe*.005,-.038],[O*.077,.116+oe*.005,-.055]],oe?.0012:.0023,oe?29:4),C(q,O*.078,.116+oe*.005,-.055,.003,.003,.006,29);for(let oe=0;oe<3;oe++)C(oe===2?q:"465458",O*(.093-oe*.001),.131+.005*oe,.003,.012,.0036,.012,29)}Z(w,[[.09,.071,.01],[.094,.053,.089],[.043,-.077,.098],[.042,-.137,.152]],.004,4)}function K(N,q,X){for(let O=N;O<A.length;O+=3)A[O]*=q,A[O+2]*=X}for(let N=0;N<2;N++){const q=N*2-1;if(z=3+N*3,!n){const ne=A.length,J=[[-.843,.056,.066],[-.829,.064,.067],[-.796,.064,.067],[-.774,.058,.061],[-.756,.062,.065],[-.72,.062,.067],[-.687,.063,.064],[-.65,.066,.073,.005],[-.612,.07,.079,.011],[-.57,.073,.077,.011],[-.539,.071,.072,.006],[-.517,.069,.068],[-.49,.063,.067],[-.473,.069,.069],[-.45,.068,.074,-.002],[-.433,.068,.076,-.004],[-.414,.072,.073,-.003],[-.39,.069,.072],[-.36,.073,.076],[-.337,.071,.079],[-.298,.076,.085],[-.254,.081,.093],[-.207,.083,.098],[-.163,.087,.103],[-.112,.089,.112],[-.076,.092,.114],[-.021,.088,.099],[.038,.074,.084]],ae=o?[0,1,3,5,7,9,11,12,14,15,16,18,20,22,24,25,26,27]:null;D(i,o?ae.map(ie=>J[ie]):J,13,20,(ie,ee,me,ge)=>{o&&(ge=ae[ge]);const ke=re(ge*1.31+ee*6+me*4),Le=ge<6||ge>=11&&ge<20?1:.38,ye=-ie[1],Ne=Math.exp(-(((ye-.248)/.107)**2)),et=Math.exp(-(((ye-.576)/.069)**2));ie[1]+=.008*ke*Le,ie[2]+=.003*Le*re(11*ee+ge),ie[0]+=.002*ke,ie[0]+=q*(Ne*.004-et*.003)+.005*Ne*ee,ie[2]+=.009*et-.006*Ne,ye>.49&&(ie[0]*=.971),ye<.075&&(ie[2]*=.93)}),b||(C("394444",.075*q,-.234,0,.036,.152,.126),C(i,.092*q,-.179,0,.018,.032,.122),C(y,.104*q,-.173,-.002,.007,.008,.094),D(w,[[-.487,.058,.068,-.009],[-.465,.07,.078,-.009],[-.432,.071,.082,-.009],[-.394,.071,.079,-.009],[-.379,.059,.067,-.009]],13,18)),z++,b||D(y,[[-.258,.069,.077,.005],[-.246,.07,.079,.005]],1,18);for(let ie=ne;ie<A.length;ie+=3){const ee=U[2*(ie/3)]===z,me=-A[ie+1]+(ee?St.thigh:0),ge=Re((me-.135)/.26),ke=Re((me-.62)/.18);A[ie]*=1-ge*(V?.145:P?.082:.065)-.043*ke,A[ie+2]*=1-ge*(V?.088:.04)-.024*ke}z++;const se=A.length;if(l)Nc(S,{trouser:i,trim:y,far:o,side:q});else{D(w,[[-.09,.061,.137,-.066],[-.08,.066,.142,-.067],[-.059,.065,.144,-.067],[-.054,.061,.139,-.067]],4,20),D(d,[[-.06,.064,.139,-.066],[-.038,.064,.139,-.066],[-.012,.062,.127,-.055],[.014,.052,.097,-.032],[.044,.055,.077,-.011],[.108,.061,.072],[.132,.058,.069]],4,20),I("292726",0,-.035,-.139,.056,.043,.066,4,14),D(w,[[.099,.064,.078],[.136,.063,.074]],4,16);for(let ie=0;ie<6;ie++){let ee=.01+ie*.017,me=-.119+.009*ie;for(let ge of[-1,1])G("9a8e6d",[ge*.026,ee,me],[-ge*.026,ee+.014,me+.006],.0028,1),I(k,ge*.026,ee,me,.004,.005,.004,5,6,4)}for(let ie=0;ie<6;ie++)C(M,0,-.085,-.16+ie*.035,.102,.009,.021,4)}K(se,V?.86:P?.88:.94,1)}z=9+N*3;const X=A.length,O=Ys.has(t)||v&&e!==3&&e!==6||t>=74&&t<=79,Q=[[-.164,.061,.067],[-.145,.064,.068],[-.122,.068,.073],[-.094,.073,.078],[-.073,.076,.082],[-.048,.077,.084],[-.025,.07,.077,0,-q*.003],[-.003,.071,.077,0,-q*.006],[.016,.06,.069,0,-q*.012],[.036,.051,.056,0,-q*.021],[.049,.042,.043,0,-q*.034],[.059,.012,.016,0,-q*.041]],ce=[[-.521,.038,.039],[-.492,.041,.043],[-.472,.043,.044],[-.458,.041,.042],[-.443,.046,.048],[-.421,.046,.049],[-.403,.051,.052],[-.374,.054,.056],[-.351,.056,.057],[-.332,.055,.057],[-.317,.056,.056],[-.307,.051,.054],[-.296,.055,.055],[-.286,.053,.054],[-.274,.055,.057],[-.263,.054,.056],[-.245,.058,.061],[-.233,.055,.058],[-.216,.058,.063],[-.201,.058,.061],[-.18,.063,.067]],oe=(ne,J,ae,se)=>{const ie=.46+.54*re(ne[1]*25)*re(ne[1]*25),ee=4*J+3*ae+1.57*se;ne[1]+=.0053*ie*re(ee),ne[0]+=.0028*ie*J*re(ee*1.41);const me=Math.exp(-(((ne[1]+.166)/.071)**2)),ge=Math.exp(-(((ne[1]+.249)/.067)**2)),ke=Re((ne[1]+.092)/.145);ne[0]-=q*.009*ke,ne[1]-=.007*ke*J*q,ne[0]+=J*(.0035*ge-.004*re(39*ne[1]+3*J+5*ae)*me),ne[2]+=.0032*ie*we(11*J+5*ae+se)-.003*me,ne[1]+=.005*J*me,ne[0]+=ge*J*.0037*re(174*ne[1]+3*ae),ne[2]+=ge*ae*.0042*we(174*ne[1]+5*J)};if(!o&&(Z(i,[[-q*.016,.037,-.026],[q*.023,.014,-.034],[q*.064,-.05,-.038],[q*.056,-.12,-.036],[q*.047,-.167,-.033]],.0016),O))for(let ne=0;ne<10;ne++){const J=ae=>[.065*Math.sin(ae),-.18,-.068*Math.cos(ae)];G(y,J(ne*.627),J(ne*.627+.41),.001,1,4)}if(O?(D(h,[[-.544,.002,.002],[-.54,.014,.015],[-.533,.022,.023],[-.524,.025,.027],[-.516,.026,.029],[-.482,.029,.033],[-.448,.034,.036],[-.405,.04,.042],[-.368,.046,.048],[-.345,.047,.048],[-.325,.045,.046],[-.305,.04,.044,.001],[-.287,.039,.043,.003],[-.27,.041,.044],[-.246,.045,.046],[-.216,.048,.052],[-.184,.049,.056],[-.14,.053,.055]],14,18,(ne,J,ae)=>{const se=-ne[1],ie=(ee,me)=>Math.exp(-(((se-ee)/me)**2));ne[0]+=q*(.003*we(8*se)+.004*ie(.35,.04))+.002*J*ie(.228,.024),ne[2]+=.005*ie(.289,.032)-.004*ie(.213,.04)+.0012*re(J*4+ae*5-se*29),ne[1]+=.004*ie(.344,.038)*J}),D(f,[[-.192,.061,.065],[-.184,.064,.067],[-.178,.059,.062],...Q],1,22,oe),D(y,[[-.186,.044,.049,0,0,.65],[-.194,.05,.055,0,0,.75],[-.196,.063,.068],[-.192,.066,.071],[-.18,.067,.072],[-.174,.066,.071],[-.172,.061,.067]],1,22,(ne,J,ae)=>{const se=2*ae+5*J;ne[1]+=.0037*J+.0022*re(se),ne[2]+=.0012*re(4*J+ae)-.003},!1)):(D(f,[...ce,...Q],13,22,oe),D(y,[[-.155,.069,.074],[-.143,.072,.076]],1,18)),!b&&!O){C(M,.07*q,-.096,0,.012,.055,.08,4);for(let ne=0;ne<3;ne++)C(ne===0?"cabf99":y,.077*q,-.082-.013*ne,0,.004,.007,.041)}if(z++,O||D(n?y:f,[[-.255,.034,.037],[-.249,.039,.041],[-.239,.04,.042],[-.218,.044,.046],[-.214,.042,.044]],1,18),O||D(i,[[-.249,.04,.042],[-.245,.041,.043]],1,18),N===0&&!n&&!g&&!O&&(C(w,0,-.21,-.039,.051,.047,.022,4),C("89dfcd",0,-.21,-.051,.038,.028,.004,6)),K(X,V?.8:P?.878:.887,V?.831:.91),z++,u){Ja(N?1:-1,o,4,{ell:I,line:G});continue}if(Co.has(z0.get(t))){b1({j:N,job:z0.get(t),far:o,skin:h,pos:A,point:B,idx:T,ell:I,box:C,line:G});continue}if(!Fc({id:t,job:z0.get(t),j:N,far:o,skin:h,add:F,ell:I,pos:A,idx:T,point:B})){if(g&&N===1){Cc({far:o,skin:h,form:D,add:F,ell:I,pos:A,idx:T,point:B});continue}if((z0.get(t)==="drink"||z0.get(t)==="date")&&N===(t===36?0:1)){Pc({id:t,j:N,far:o,skin:h,form:D,add:F,ell:I,pos:A,idx:T,point:B});continue}if(v){if(Mr({id:e,j:N,far:o,skin:h,form:D,add:F,ell:I,line:G,join(ne,{p:J,indices:ae,weight:se,shade:ie}){const ee=A.length/3,me=new it("#"+ne);for(let ge=0;ge<se.length;ge++)B(J[ge*3],J[ge*3+1],J[ge*3+2],me,se[ge]?20+32*se[ge]:19,ie[ge]);for(const ge of ae)T.push(ee+ge)}}),t<=63){const ne=U.length;b1({j:N,job:"probe",far:o,skin:h,pos:A,point:B,idx:T,ell:I,box:C,line:G});for(let J=ne+1;J<U.length;J+=2)U[J]!==2&&(U[J]=17)}continue}if(t===1){if(b1({j:N,job:"fibre",far:o,skin:h,pos:A,point:B,idx:T,ell:I,box:C,line:G}),!N&&!o){const ne=[];for(let J=0;J<=21;J++){const ae=J/21*2*at;ne.push([-.087-.017*re(ae),-.196-.075*we(ae),.034+.074*re(ae)])}Z("ed731a",[U1.toArray(),[.021,-.067,-.083],[.006,-.081,-.066],[-.033,-.125,.001],[-.072,-.142,.071],...ne.slice(3)],.004,4),G("f4db9e",U1.toArray(),[.08,-.066,-.084],.0021,5),G("62dafa",[.08,-.066,-.084],[.091,-.066,-.086],.0018,6)}continue}if(o){I(h,0,-.055,-.005,.028,.079,.042,2);continue}if(t){Yc(N,h,(ne,{p:J,indices:ae,weight:se,shade:ie},ee)=>{const me=A.length/3,ge=new it("#"+ne);for(let ke=0;ke<se.length;ke++)B(ee*J[ke*3],J[ke*3+1],J[ke*3+2],ge,28+se[ke]*32,ie[ke]);for(let ke=0;ke<ae.length;ke+=3)T.push(me+ae[ke],me+ae[ke+(ee===1?1:2)],me+ae[ke+(ee===1?2:1)])},I);continue}D(h,[[-.09,.013,.035],[-.079,.02,.041],[-.059,.024,.043],[-.034,.025,.038],[-.009,.026,.031],[.019,.025,.029]],2,14);for(let ne=0;ne<4;ne++){let J=(ne-1.5)*.018,ae=-[.15,.161,.154,.134][ne];const se=-q*(.024+.009*re(ne+.51)),ie=0;L(h,[[0,-.06,J],[q*.002,-.078,J],[-q*.004,ae+.033,J],[-q*.013,ae+.013+ie*.45,J],[se-q*ie,ae+ie,J+.003]],[.011,.0091,.0084,.0081,.0068],2),I(h,se-q*ie,ae+ie,J+.003,.0072,.0078,.007,2,7,4),I("d79d81",se-q*ie+q*.004,ae+.004+ie,J+.003,.0049,.0052,.0053,2,7,4),I(h,.001*q,-.076,J,.0094,.009,.0092,2,7,4),L(h,[[q*.018,-.023,J*.6],[q*.022,-.046,J*.8],[q*.015,-.074,J]],[.0013,.0021,.0011],2)}Z(h,[[-.016*q,-.029,-.023],[-.024*q,-.051,-.039],[-.039*q,-.079,-.033]],.011,2),I(h,-.039*q,-.079,-.033,.011,.011,.011,2,7,5)}}if(z=2,s)for(let N of[-1,1])for(let q=0;q<4;q++)G("847669",[N*.068,.154+q*.004,-.061],[N*.078,.103+q*.007,-.046],.0013,3);if([21,24,28,31,105].includes(t)){for(let N of[-1,1]){const q=[];for(let X=0;X<=20;X++){const O=X*at*.1;q.push([N*(.033+.026*we(O)),.103+.019*re(O),-.106+.007*we(O)])}Z(s?k:M,q,.00165,5),G(M,[N*.059,.106,-.098],[N*.085,.108,.008],.0019,4)}G(k,[-.008,.107,-.11],[.008,.107,-.11],.0019,5)}if([21,22,25].includes(t)){const N=t===21?"efdfb7":"e79c2f";D(N,[[.148,.108,.123],[.169,.105,.117],[.213,.095,.105],[.248,.063,.073],[.257,.026,.038]],4,26),I(N,0,.154,-.054,.118,.009,.126,4,24);for(let q of[-.038,0,.038])Z(N,[[q,.197,-.105],[q,.247,-.061],[q,.263,0],[q,.241,.073]],.006,4);C(M,0,.186,-.114,.061,.029,.005,4);for(let q of[-1,1])C(y,q*.012,.186,-.119,.006,.021,.004,4,0,0,-.24);z=1;for(let q of[-1,1])Z(y,[[q*.109,.079,-.084],[q*.103,.323,-.121],[q*.114,.436,-.027],[q*.104,.316,.104],[q*.103,.104,.092]],.016,1);D(y,[[.098,.179,.122],[.13,.177,.118]],1,24)}if([26,29,30].includes(t)&&(D("782a27",[[.147,.094,.098],[.181,.093,.106],[.219,.072,.085],[.239,.04,.05],[.246,.008,.008]],1,28),I("842c24",0,.146,-.082,.099,.008,.087,1,22),C("ebb877",0,.183,-.105,.031,.008,.004,5)),t===23&&(Z(M,[[.109,.091,-.014],[.099,.063,-.074],[.059,.048,-.109],[.026,.045,-.116]],.0023,4),I(w,.021,.045,-.116,.009,.005,.006,4)),t===22)for(let N of[-.084,.084])I("eee9de",N,.079,-.002,.01,.015,.009,4);if(p||t===24||t===28){z=1;for(let N of[-1,1])Z("265862",[[N*.09,.465,-.035],[N*.078,.391,-.119],[0,.276,-.16]],.005,1);C("e0dbc4",0,.224,-.159,.074,.106,.007,4),C(p?"187771":"662416",0,.261,-.164,.071,.019,.003,4),C("66513a",-.012,.226,-.165,.027,.03,.003,4);for(let N=0;N<3;N++)C("354445",0,.204-N*.008,-.164,.055,.003,.002,4)}if(n){z=0;for(let X=0;X<3;X++)I(X===1?"8ea5a5":"e8dbbe",.014*re(X),.088+X*.101,.439+X*.06,.365-X*.023,.146,.228,1,22,11);const N=new nn(1,1,40,29),q=N.attributes.position;for(let X=0;X<q.count;X++){const O=q.getX(X)*2,Q=q.getY(X)+.5,ce=.024*re(18*O+3*Q)+.011*re(27*Q-6*O);q.setXYZ(X,O*.445,.152-.326*O**4-.069*Q+ce,.069-1.067*Q+.036*re(4*O))}F("486e79",N,1);for(let X of[0,2,3]){const O=[];for(let Q=0;Q<=40;Q++)O.push(be().fromBufferAttribute(q,X*41+Q).toArray());Z(X?"c9a87c":"c3d4c6",O,X?.0035:.011,1)}z=13;for(let X of[-.094,-.165])D("f5eaca",[[X-.012,.064,.065],[X+.012,.065,.065]],1,14);C("2382c6",.036,-.123,-.058,.035,.047,.031,4),Z("3e8db9",[[.037,-.115,-.064],[.048,-.183,-.051],[.043,-.268,-.031],[.08,-.359,.024]],.006,4)}if(g){z=2,D("352c2a",[[.135,.094,.109],[.173,.098,.107],[.213,.089,.096],[.239,.064,.071],[.248,.015,.018]],1,30);for(let N=0;N<24;N++){const q=N*at/12;for(let X of[-1,1]){let O=[];for(let Q=0;Q<6;Q++){const ce=Q*at*.1,oe=q+X*.86*ce,ne=we(ce);O.push([.102*ne*re(oe),.14+.115*re(ce),-.114*ne*we(oe)])}Z("a49b82",O,86e-5,1)}}z=1;for(let N of[-1,1])Z("e6ba7c",[[N*.119,.269,-.127],[N*.091,.396,-.115],[N*.092,.469,-.019],[N*.08,.482,.042]],.012,1);D("c19860",[[-.311,.241,.182,-.012],[-.251,.232,.178,-.012],[-.153,.222,.174,-.009],[-.081,.213,.166,-.005],[-.035,.202,.152,-.005],[.073,.182,.132,-.01]],1,28,(N,q,X)=>{N[2]+=.01*re(16*q)}),C("d1ae76",0,.186,-.147,.264,.282,.018,1,-.08),C("77382c",0,.31,-.169,.262,.012,.012),C("ad7f4a",.008,.058,-.173,.159,.127,.019),C("eecfa2",.008,.115,-.179,.16,.009,.006)}if(t===7){z=14,C("264837",-.023,-.083,-.021,.132,.023,.093,4),C("132328",-.024,-.102,-.021,.055,.022,.05,4);for(let N=0;N<6;N++)C("a7a695",-.045+N*.008,-.115,-.02,.004,.005,.051,5);for(let N=0;N<3;N++)C("91f36c",.007,-.099,.014-N*.011,.006,.005,.005,6)}if(t===26&&(z=14,G("326157",[-.046,-.056,-.13],[-.046,-.056,.104],.048,5,18),G(k,[-.046,-.056,.099],[-.046,-.056,.15],.044,5,18),G("dfc199",[-.046,-.056,-.061],[-.046,-.056,-.054],.05,5,18)),t===27){z=14,G("8d897b",[0,-.071,.048],[0,-.071,-.203],.012,5);for(let N of[-1,1])Z("aaa394",[[0,-.071,-.201],[N*.023,-.071,-.214],[N*.023,-.071,-.242]],.009,5)}if([20,24,28].includes(t)){z=14,C("675546",-.066,-.124,.032,.191,.247,.017,4),C("e8dcb8",-.066,-.124,.018,.178,.234,.009,1);for(let N=0;N<13;N++)C(N?"626261":"7e241f",-.069,-.03-N*.014,.012,.116+.032*re(N),.0031,.003,4)}return u||wl(t,{set:N=>{z=N},box:C,ell:I,line:G,chain:Z,form:D}),te();function te(){const N=new Bt;N.setAttribute("position",new ht(A,3)),N.setIndex(T),N.computeVertexNormals();const q=X=>{const O=new js(X.length,3);for(let Q=0;Q<X.length;Q++)O.array[Q]=Di.toHalfFloat(X[Q]);return O};return N.setAttribute("normal",q(N.attributes.normal.array)),N.setAttribute("reflectance",q(E)),N.setAttribute("jointKind",new Xn(U,2)),N.boundingSphere=new on(be(0,.9,0),1.25),N}}const ql=`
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
out vec3 wp,nn,tint,localP;flat out float kind,boneID;
void main(){
 int j=int(jointKind.x);mat4 B=modelMatrix*rig[j];
 vec3 p=position;kind=jointKind.y;
 float dye=floor(kind/32.);
 kind-=dye*32.;
 vec3 radialN=normal;
 #ifdef DINER
 ${xr}
 #endif
 bool portrait=kind==18.;
 #ifdef LAN_HERO
 portrait=paintId==1.;
 #endif
 ${gl}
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
 ${cr}
 if((j==11||j==14)&&p.y<-.071){
    // Close the free fingers into a loose fist in the running cycle.
    float q=smoothstep(.07,.157,-p.y)*affect.w;
    p.x-=(j==11?-1.:1.)*.024*q;
    p.y+=.036*q;
 }
 }
 #endif
 ${Zc}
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
    float h=j<9?${St.thigh}:${St.upper},r=j<9?.088:.069,d=-p.y-h;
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
      surface=mix(surface,radial*9.,.87*crown);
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
    vec3 centre=fore[3].xyz-fore[1].xyz*${St.fore};
    vec3 ray=wp-centre;
    float along=dot(ray,axis);
    vec3 radial=ray-axis*along;
    float w=(1.-smoothstep(.004,.032,abs(along)))*(1.-smoothstep(.031,.044,length(ray)));
    nn=mix(nn,radial*39.,.971*w);
 }
 #endif
 tint=reflectance;localP=portrait?position:p;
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
}`,Rl=`
vec3 sun=normalize(vec3(-.84,.41,-.32)),sunlight=vec3(4.,2.6,1.4);
float lamp=0.,shed=0.,flicker=1.,supply=1.,time=0.;
vec3 front=vec3(0.,0.,-1.);
float sunVisibility(vec3 p,vec3 n){return .3;}
vec3 probeGI(vec3 p,vec3 n,float s){return vec3(.2,.25,.28);}
vec3 skyBounce(vec3 n){return vec3(.22);}
vec4 roadLight[10];
vec3 roadFlux(vec4 s,vec3 L,float q){return vec3(0.);}
`,Nl=`
#ifdef LAN_HERO
flat in float paint;in vec2 heroUV;
uniform sampler2D skinPlate,weaveMap,wearMap;
#endif
in vec3 wp,nn,tint,localP;flat in float kind,boneID;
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
${vl}
${el}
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
 float matRough=clamp(mix(.69,.58-.18*oil,skin)+.16*structure.a+.1*wear,.34,.84);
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
 vec3 c=tint*l+spec+l*rim*(.014+.041*cloth);
 #ifdef LAN_HERO

 if(paint==2.)c*=texture(weaveMap,heroUV).rgb;
 if(paint==3.)c*=texture(wearMap,heroUV).rgb;
 #endif
 if(portrait){
   // Match the contact sheet to the exposed arms, leaving highlights alone.
   // The untextured back of the head already has the vertex-stage skin tint.
   c=madeFace(localP,n,v,l,spec,width);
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
    float y=localP.y;
    float outer=abs(localP.x);
    float nearFold=torso?abs(y-.143):min(abs(y+.282),abs(y+.448));
    float pinch=(1.-smoothstep(.013,.103,nearFold))*clamp(outer*11.,.23,1.);
    float pleat=sin(203.*y+sin(67.*localP.x)+45.*localP.z+wear*4.);
    c*=1.+.071*weave+pinch*(.129*pleat-.117);
    if(sleeve){
      float seam=abs(y+.145+localP.z*.08);
      float aa=max(width*.33,.0004);
      c*=1.-.31*(1.-smoothstep(.001,.003+aa,abs(seam-.012)));
    }
    float stitch=sin(2380.*localP.y+571.*(localP.x-localP.z))*(1.-smoothstep(.001,.004,width));
    c*=.952+.68*folds+.085*pores+.109*wear+.26*fibre+.021*stitch+.125*fleck+.094*mottling;
    c+=tint*l*(.019+.085*rim)*(.7+fibre);
    if(boneID==1.){
     float contact=smoothstep(.30,.42,localP.y)*(1.-smoothstep(.445,.482,localP.y));
     c*=1.-.105*contact*exp(-740.*pow(abs(length(localP.xz)-.084),2.));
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
      c*=.79-.28*throat*smoothstep(.48,.528,yp);
      c*=1.-.49*smoothstep(.54,.598,yp);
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
    float strand=sin(2630.*localP.x+51.*localP.y+9.*sin(32.*localP.y+localP.z*51.))*(1.-smoothstep(.001,.004,width));
    vec3 tangent=normalize(vec3(.22*sin(localP.y*21.),1.,.31*cos(localP.x*17.)));
    c+=.026*l*pow(max(0.,1.-abs(dot(v,tangent))),5.);
    c=mix(c,tint*l,.58);
    c*=.89+.14*strand+.13*grain;
    c+=vec3(.039,.03,.025)*rim*max(0.,dot(n,sun))*(1.-afterDark);
    c+=l*vec3(.039,.031,.027)*(.69+.31*strand)*gloss;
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
}`;function k0(e,t,o=0,u=0,m=0){return e.makeRotationFromEuler(new Yt(o,u,m,"YXZ")).setPosition(t)}function M0(e,t,o,u){const m=o.clone().sub(t),v=m.length()/u;return e.makeRotationFromQuaternion(e1().setFromUnitVectors(ua,m.normalize())).scale(be(1,v,1)).setPosition(t)}function X1(e,t,o,u){const m=e.material.uniforms;if(m.left)for(const v of[5,8]){const l=o[v].elements,s=Math.max(0,l[13]-.091)+u,n=Math.exp(-13*s);(v===5?m.left:m.right).value.set((l[12]-.062*l[8])*t.scale.x,(l[14]-.062*l[10])*t.scale.z,n)}}function Zs({mesh:e,rig:t,shadow:o,mat:u},m,v,l){const s=m.bike,n=s.seat??1,g=re(at*n),p=s.side||-1,b=s.phase==="mount"&&s.clock<s.approachTime,f=b?s.clock*at*2.62:0,i=s.pedal?.965:.83,y=Re(Math.abs(s.speed)*1.63),x=be(p*.189*g,Ze.pelvis+(i-Ze.pelvis)*n+.052*g,n*(s.pedal?.145:.105));s.pedal&&(x.y-=.065*(1-y)*n,x.x+=.009*re(s.crank)*y);const c=b?m.yaw:s.yaw;e.position.copy(m.p),e.rotation.set(s.grade||0,c,s.lean,"YXZ");const a=n*((s.pedal?-.264:-.192)+Re((s.acceleration||0)*.012,-.072,.045))-.13*g;k0(t[0],x),k0(t[1],x,a),k0(t[2],be(0,.54,0).applyMatrix4(t[1]),-.04,s.bar*.48);for(const r of[-1,1]){const h=r===-1?0:3,d=be(r*.093,x.y-.003,x.z-.021),w=be(r*.195,.524,-.196),k=be(r*(.286-.085*y),.094+.266*y,.086-.128*y);s.pedal&&(k.set(r*.148,.403+r*.167*we(s.crank),.078+r*.167*re(s.crank)),r===p&&k.lerp(be(r*.255,.094,.076),1-y)),s.sky&&(n<1&&(k.lerp(be(r*.107,.094+.072*Math.max(0,r*re(f)),r*.194*re(f)),1-n),r!==p?(k.y+=.503*g,k.z-=.136*g):k.x+=r*.166*g),w.copy(qt(d,k,be(r*.075,0,-1),Ze.thigh,Ze.shin))),M0(t[3+h],d,w,.437),M0(t[4+h],w,k,.402),k0(t[5+h],k,0,-.113*r);const M=be(r*Ze.shoulder,Ze.clavicle,-.007).applyMatrix4(t[1]),A=bc(s,r,e.scale,be());n<1&&A.lerp(be(r*.251,x.y-.083,-r*.159*re(f)),1-Re(n*1.86));const T=qt(M,A,be(r*.91,-1,.41),Ze.upper,Ze.fore);M0(t[9+h],M,T,.283),M0(t[10+h],T,A,.24),t[11+h].makeScale(1/e.scale.x,1/e.scale.y,1/e.scale.z).multiply(pa().makeRotationY(s.bar)).setPosition(A)}u.uniforms.firstPerson.value=v?0:1,u.uniforms.afterDark.value=Number(l)||0,u.uniforms.affect.value.set(0,.14,0,.8),u.uniforms.expression.value.set(0,0,0,0),X1(o,e,t,0),o.material.uniforms.strength.value=.62,o.position.copy(m.p),o.position.y+=.01,o.rotation.y=c}function ms(e,t,o,u,m,v,l,s){var Mo,rn,a0,I0,cn,ln,T0,Ln;const{id:n,mesh:g,mat:p,rig:b,shadow:f,shape:i}=e;if(!n&&!t){g.visible=f.visible=!1;return}g.visible=f.visible=!0;const y=e.extra,x=!n;y&&(u+=y.route.offset);const c=u+n*3.736,a=y?y.pose.activity==="dance"&&y.pose.focus>.35:m>.5&&(n===3||n===4||n===39||n===40);if(x){const ue=(Mo=g.geometry)==null?void 0:Mo.userData.wardrobe;ue&&g.geometry.setDrawRange(...t.daily?t.daily.kind==="eat"?ue.eat:ue.rest:ue.street)}if(x&&t.daily)return fr(e,t,m,k0,M0,X1);if(x&&t.bike)return e.lastFootPos=null,Zs(e,t,o,m);x&&(g.rotation.x=0,g.rotation.z=0);const r=x?null:(y==null?void 0:y.pose)||Pn(n,u,m);if(r&&((a0=(rn=t==null?void 0:t.daily)==null?void 0:rn.foreground)!=null&&a0.call(rn,r.x,r.y||0,r.z))){g.visible=f.visible=!1;return}const h=r==null?void 0:r.seat,d=n===19,w=n===33,k=n>=60&&n<=63,M=n>=60&&n<=73&&(!k||m>.5),A=((I0=e.wear)==null?void 0:I0.ease)??0,T=y?r.course??.672:yr(u,n),E=ue=>Re(ue)**2*(3-2*Re(ue)),U=y?r.activity==="eat"?r.focus:0:1,z=M?E((U-.58)/.31)*E((T-.482)/.064)*E((.866-T)/.079):0,j=(t==null?void 0:t.p)||((cn=p.uniforms.eye)==null?void 0:cn.value),L=j&&r?Math.hypot(j.x-r.x,j.y-(r.y||0),j.z-r.z):0;if(!x){const ue=((ln=p.uniforms.figureScale)==null?void 0:ln.value)??1,Me=y?Math.max(3.3,3.7*ue):6.75*ue,Ue=L>(e.low?Me:Me*(y?4.6/3.7:8.5/6.75))&&(!!y||(t==null?void 0:t.talking)!==n);if(Ue!==e.low){const Nt=e.geometry(Ue);Nt&&(g.geometry=Nt,e.low=Ue)}}if(!x&&(t!=null&&t.p)&&t.talking!==n&&(L>32||v&&L>3.2&&!Zo(v,r.x,(r.y??0)+.9,r.z,l)||v&&L>4&&(s!=null&&s(e,r,l)))){g.visible=f.visible=!1;return}const B=x?t.foot||0:(r==null?void 0:r.step)||0,D=Re(x?t.gait||0:((r==null?void 0:r.speed)||0)/1.04),I=x&&t.hop||0,F=t==null?void 0:t.voice,C=!y&&(F==null?void 0:F.speaker)===n,G=y?y.talking:C||(t==null?void 0:t.talking)===n,Z=Re(u-(e.last??u),0,.12);e.last=u,e.attention=(e.attention||0)+((G?1:0)-(e.attention||0))*(1-Math.exp(-Z*7));const P=Ml(n,u,y?1-r.focus:e.attention,e,Z,k&&!M?"probe":void 0);M&&(e.response=(e.response||0)+(e.attention-(e.response||0))*(1-Math.exp(-Z*3.91)));const V=M?wr(T,U,e.response):null,$=(V==null?void 0:V.lift)||0,_=y?G||r.chat?1:z:P!=null&&P.chat?1:z;Co.has(P==null?void 0:P.job)&&(P.pitch=-.19-.51*P.active+.07*P.lift,P.yaw=.062*re(P.c*.92));const{x:W=0,y:Y=0,z:S=0,yaw:R=0}=r||{},H=Re(x?(t.speed-2)/2:(r.speed-1.65)/1.28),K=x?Re((1.57-(t.eye??1.57))/.504):0,te=x?t.p:be(W,Y,S),N=e.lastFootPos?Math.hypot(te.x-e.lastFootPos.x,te.z-e.lastFootPos.z):0,q=B-(e.lastStep??B),X=x&&o&&t.v&&Math.hypot(t.v.x,t.v.z)>.13?Math.atan2(-t.v.x,-t.v.z):null;if(!x||!o||!e.lastFootPos||N>1.8||q<0)g.rotation.y=x?X??t.yaw:R;else if(X!==null){const ue=X-g.rotation.y;g.rotation.y+=Math.atan2(re(ue),we(ue))*(1-Math.exp(-Z*24))}const O=x?q>1e-4&&q<1.7&&N<1.9?N/q:0:(y==null?void 0:y.route.stride)??(n===17?21.41/30:22.4/30);e.lastStep=B,(e.lastFootPos??(e.lastFootPos=be())).copy(te),g.position.copy(te);const Q=g.rotation.y,ce=we(Q),oe=re(Q),ne=B*at;if(x&&!o){const ue=.281+.065*Re(-t.pitch);g.position.x+=ue*oe,g.position.z+=ue*ce}const J=re(c*1.61),ae=!d&&!h&&!a&&!P&&!M&&!k&&n!==1&&n!==21&&n!==27&&n!==33,se=ae?(1-D)*(1-K):0,ie=n%2?1:-1,ee=se*(.018*ie+.009*re(c*.68)+.004*we(c*1.13)),me=we(ne-.18),ge=re(ne-.09),ke=h||d?0:(1-D)*(.011*re(c*.84)+.008*we(n*4.56)),Le=a?.058*re(6.702*c):h&&M?.006*re(.86*c)*(1-.42*$):ke+ee-(.034-.016*H)*D*ge,ye=h||d?0:ke*.97-.83*ee+.041*ge*D,Ne=a?-.028+.026*we(13.404*c):-D*(.042+.031*we(ne*2-.18)+H*(.003+.026*re(2*ne-.31)-.018*we(ne*2))),et=h?.025:d?0:K*.132+.014*(1-D),Xe=be(d?0:Le,d?.643:h?h/g.scale.y+.094:i.pelvis-.317*K+Ne-.009*se,et),f0=d?.815+.007*re(1.68*c):h?(M?-.064-.028*V.focus-.082*$:-.166)-((P==null?void 0:P.lean)||0)+.014*re(1.62*c):-.026-((P==null?void 0:P.lean)||0)-.18*H-.066*ae*D-.028*se-.46*K-.009*J-(n===1?.391:k&&!M?.093:n===27?.184:w?.096:M?.043*V.focus+.094*$:0),rt=t&&!x?t.p.clone().sub(g.position):null,p0=rt?Re((4.4-rt.length())/2.7):0,Ge=p0?Math.atan2(-rt.x,-rt.z)-Q:0,$e=Math.atan2(re(Ge),we(Ge)),vt=(M?1-V.focus:1-((P==null?void 0:P.sipFocus)||0))*Math.max(e.attention,(y?.13+.34*(1-r.focus):n===1?.13:P?.12:1)*p0*Re((2.52-Math.abs($e))/.79)),jn=rt?Math.atan2(rt.y+(t.eye||1.57)-(Xe.y+.64)*g.scale.y,Math.hypot(rt.x,rt.z)):0,Ct=((P==null?void 0:P.turn)||0)+.038*re(1.7*c)+(.116+.041*H)*D*me+ie*.053*se+(a?.24*re(4*c):0)+vt*Re($e*.38,-.48,.48),sn=n===20&&re(c*1.46)>.18||G&&!F?1:_,wo=C?F.open:(sn?Re(.37+.28*re(29*c)+.29*re(15.8*c)+.18*we(43*c))*sn:0)+(M?V.lip*(1-sn):0),n1=((P==null?void 0:P.smile)||0)+.37*_+e.attention*.45*(1-_)+(M?.2:.064)*we(c*2.23),o1=(.45+.48*we(8.35*c))*(G?1:_)+.115*re(c*3.16)*(G?0:1-_),a1=n===1||w||M?0:(P==null?void 0:P.cupArm)!=null?.28:P?.77:h?.32+.26*re(14.6*u+n):.22+.084*re(1.8*c)+.2*D+.45*H;p.uniforms.affect.value.set(n1,o1,M?1:0,a1);const Zn=(u+n*.658)%(3.14+n%5*.36+A),s1=E(Zn/.077)*(1-E((Zn-.102)/.138));p.uniforms.expression.value.set(wo,s1,.12*Math.tanh(re(c*1.87)*6)+.05*re(c*4.2)-vt*Re($e*.52,-.7,.7),Re(jn,-.6,.6)*vt),k0(b[0],Xe,0,d?0:-Ct*.67-.035*D*we(ne+.14),ye);const u0=t==null?void 0:t.v,A0=x&&u0?Math.max(.01,Math.hypot(u0.x,u0.z)):1;x&&A0>.035&&(e.trackX=u0.x/A0,e.trackZ=u0.z/A0);const j0=x&&e.trackX!=null&&N<1.8&&q>=0,In=j0?e.trackX*ce-e.trackZ*oe:0,i1=j0?e.trackX*oe+e.trackZ*ce:-1,Tn=e.legs??(e.legs=[{},{}]);let ct=0;const At=x&&t.onStairs;for(let ue=0;ue<2;ue++){const Me=ue*2-1,Ue=Tn[ue],Nt=(Ue.upper??(Ue.upper=be())).set(i.hip*Me,0,0).applyMatrix4(b[0]),jt=At?.4+.17*H:x?.86+.45*H-.33*K:.74666667,Kt=Re(O||jt,.27,1.34),{lead:kt,roll:Qt,raise:It}=pr(B,Me,D,H,Kt,At,K),tt=i.stance*(1-.41*D)+.04*K,Ee=(.023+.011*re(3.7*n)+se*.019)*Me*(1-D),Te=(Ue.foot??(Ue.foot=be())).set(Me*(h?.131:tt)+In*kt/g.scale.x,.091,h?-.392+Me*.043:i1*kt/g.scale.z+Ee-.039*K);if(d&&Te.set(.113*Me,.635,-.809),h&&M&&Te.set(Me*(n===73?.164:.12),.091,-.321-Me*(n===72?-.043:.043)),n>=102&&!y&&(n===103?Te.set(Me*.107,.206+.04*re(u*4.2+Me),-.327+.081*we(u*4.2+Me)):Te.set(Me*.209,.091,-.157-.043*Me)),At){const Et=t.p.z-oe*Te.x+ce*Te.z;Te.y+=(t.homeStairs?Re(Math.ceil((Et-15.25)*4),0,20):Re(Math.ceil((-1.9-Et)*3.75),0,30))*.16-t.p.y+I}if(Te.y+=It+I*(ue?.44:.17),Ue.ankle=Qt,D>0&&!At&&!h&&!d&&!a){const Et=i.thigh+i.shin-.004,Fn=Math.sqrt(Math.max(0,Et*Et-(Nt.x-Te.x)**2-(Nt.z-Te.z)**2)),fn=Nt.y-Te.y-Fn-ct,pn=Re((fn+.017)/.034);ct+=Math.max(0,fn)+.017*Math.min(pn,1-pn)**2*2}}Xe.y-=ct,b[0].setPosition(Xe),k0(b[1],Xe,f0,d?-.13:Ct,-ye*.61+.043*ee),d||b[1].scale(be(1,1+.0033*J,1+.009*J));const G0=be(0,d||t!=null&&t.strike?.54:i.chin,d?0:-.009-.012*se).applyMatrix4(b[1]);ae&&(G0.y+=ct*.28);const ko=e.attention*.073*re(7.3*c)+.023*re(c*1.93)+.058*_*we(7*c)+(M?(-.346*V.focus+.171*$)*(1-_):0),r1=d?.29+ko*.47:x?Re(t.pitch,-.64,.51)*.52:(P?P.pitch:n===1?-.663:k&&!M?-.53:n===5||w||n===27?-.32:h?-.185:-.07)*(1-vt)+vt*Re(jn,-.43,.44)+ko;if(k0(b[2],G0,r1,(d?-.486:P?P.yaw:M?(.168+.045*re(c))*(1-$)*V.focus+(.21+(n%2?-.47:.07)+.149*re(c))*(1-V.focus):(.157-.11*D)*re(c*.71)+Ct*(.61-.43*D))*(1-vt)+vt*Re($e,-1.41,1.41),-Le*.74+.025*re(.87*c)),Co.has(P==null?void 0:P.job)){const ue=P.active*(1-vt);p.uniforms.expression.value.w-=ue*.73,p.uniforms.expression.value.z+=ue*.13*re(1.06*P.c)}d||b[2].scale(i.headScale??be(i.head,i.head,i.head));const Ut=M?kr(V,n,c,A,Xe,b[2],!y&&n>=70):null;if(Ut){const{mid:ue,endPoint:Me,open:Ue,portion:Nt}=Ut;p.uniforms.pinch.value.set(ue.x,ue.y,ue.z,-Ue),p.uniforms.strand.value.set(Me.x,Me.y,Me.z,Nt);const jt=p.uniforms.expression.value,Kt=Ut.bowl.clone().lerp(Ut.target,.72-.41*$);Kt.applyMatrix4(pa().copy(b[2]).invert()).sub(be(0,.104,-.078));const kt=V.focus*(1-.41*e.attention),Qt=Math.max(.168,-Kt.z);jt.z=jt.z*(1-kt)+kt*Re(Kt.x*1.7/Qt,-.75,.75),jt.w=jt.w*(1-kt)+kt*Re(Kt.y*1.63/Qt,-.99,.56);const It=E((T-.219)/.043)*E((.333-T)/.028);jt.y+=.18*It*V.ready*(1-jt.y)}for(let ue=0;ue<2;ue++){const Me=ue*2-1,Ue=ue*3,Nt=3+Ue,{upper:jt,foot:Kt,ankle:kt}=Tn[ue];jt.y-=ct;const Qt=qt(jt,Kt,be(Me*(.101+.19*K+(h?M?n===73?.057:.025:.16:0)),0,-1),i.thigh,i.shin);M0(b[Nt],jt,Qt,St.thigh),M0(b[Nt+1],Qt,Kt,St.shin),k0(b[Nt+2],Kt,d?1.18:kt,-(.115-.066*D)*Me,0);const It=Me*we(ne-.16)*D,tt=be(Me*(i.shoulder-.005*se),i.clavicle+.006*It+.007*H+.003*J-se*(.008+.004*Me*ie),-.007-.017*It-.011*se).applyMatrix4(b[1]);if(w&&ue===1){Hc(e,tt,u);continue}if((P==null?void 0:P.cupArm)===ue){Ic(e,tt,ue,P);continue}let Ee=-.098+It*(.291+.34*H)-.184*H-.02*se*Me*ie,Te=.245+.083*D+.998*H+.103*It+.64*K+.062*Me*D*re(ne-.16)+se*(.028*we(c*.98)+.05*Me*ie);if((h||n===5)&&(Ee=.28,Te=1.41+.118*re(c*2.86+ue)),a&&(Ee=(n===3?.52:1.18)+.35*re(c*6.702+ue*3.14),Te=1.38+.37*re(c*6.702+ue)),y&&!P&&!M&&r.activity==="chat"&&ue===(A>0?1:0)){const Oe=r.focus*(.53+.46*re(c*2.7+A));Ee+=.51*Oe,Te+=.95*Oe}n===21&&(Ee=-.63,Te=.34),n===22&&(Ee=.42,Te=.97),n===27&&(Ee=.584+.18*re(3.61*u+ue),Te=.847),n===26&&ue===1&&(Ee=.461,Te=1.104+.11*re(u)),n===7&&ue===1&&(Ee=.506,Te=1.575),(n===20||n===24||n===28)&&ue===1&&(Ee=.416,Te=1.49),(n===41||n===43)&&(Ee=.41+.07*re(c*3.17+ue),Te=1.11+.083*we(13.4*c+ue)),n===42&&(Ee=.44,Te=ue?1.21+.093*re(c*2.86):1.54),n===34&&(Ee=.63+.29*re(u*3+ue),Te=.97),n>=35&&n<=38&&ue===1&&(Ee=.256,Te=1.45+.16*we(u*3+n)),n===23&&ue===1&&(Ee=.31,Te=1.48),ue===0&&!d&&n!==21&&(Ee+=e.attention*(.39+.21*re(4.8*c)-Ee),Te+=e.attention*(1.18+.27*we(5.6*c)-Te)),Ee+=.032*re(1.28*c+ue)+.41*K;const Et=(x?.054:.05)+.017*H+.026*K+.007*we(c*1.2+ue)+se*(.009+.005*Me*ie)-.01*It,Fn=h?.074:.012+.021*D+.039*H+.018*It+.007*se*Me*ie,fn=Math.sqrt(i.upper**2-Et**2),pn=Math.sqrt(i.fore**2-Fn**2),Qe=tt.clone().add(be(Me*Et,-fn*we(Ee),-fn*re(Ee))),nt=Qe.clone().add(be(-Me*Fn,-pn*we(Te+Ee),-pn*re(Te+Ee)));let Tt=Ee+Te*.86+.092*Me*D*re(ne-.23)+.031*se*re(c*1.52+Me);if(n===23&&ue===1){const Oe=E((re(.91*u)-.26)/.47);nt.lerp(G0.clone().add(be(.124,-.036,-.044)),Oe),nt.z-=.11*Oe*(1-Oe),Qe.copy(qt(tt,nt,be(.57,-1,.061),i.upper,i.fore)),Tt+=(2.99-Tt)*Oe}if(d&&(Qe.set(Me*.224,.79,.14),nt.set(Me*.18,.859+.006*re(c*1.53),-.095),Tt=1.62),n===21&&(Qe.set(Me*.163,.981,.166),nt.set(Me*.043,.824,.174),Tt=.21),h&&!(n===7&&ue===1)&&n!==24&&n!==28&&n!==20&&n!==23){const Oe=.008*re(c*28+2.82*ue)*Re(.5+.9*re(c*2.1)),Ot=ue?1:1-E(e.attention);nt.lerp(be(Me*.116,(n<=12?.838:.818)/g.scale.y+Oe,-.406),Ot),Qe.copy(qt(tt,nt,be(Me*.37,-1,.61),i.upper,i.fore)),Tt+=(1.501-Tt)*Ot}if(n===1){const Oe=u*1.83,Ot=(1-we(Oe))*.5,W0=e.attention,X0=Ot**3,Po=.5+.5*re(Oe*2),Jt=ue?be(15.284+.032*X0,.979+.058*X0+.006*Po+.052*W0,-3.142+.014*X0):be(15.29+.003*Po,1.003+.008*X0,-3.028+.007*X0);Jt.sub(g.position).applyAxisAngle(be(0,1,0),-Q).divide(g.scale);const qn=b[11+Ue];qn.makeRotationFromEuler(new Yt(ue?.38+.08*X0:.14,ue?.51:-.25,ue?-.25:.17,"YXZ")),nt.copy(Jt).sub((ue?ia:U1).clone().applyMatrix4(qn)),Qe.copy(qt(tt,nt,be(Me*.92,-.72,.39),i.upper,i.fore)),qn.setPosition(nt)}if(M&&(Tt=0,nt.copy(ue?Ut.wrist:Ut.cradle),Qe.copy(qt(tt,nt,be(Me*(ue?1.02:.91),-1,ue?-.18:.22),i.upper,i.fore))),x&&t.strike&&ue===1){const Oe=t.swing,Ot=be(12.552,.884-.016*Oe,-3.168+.028*Oe);Tt=1.11,Ot.sub(g.position).applyAxisAngle(be(0,1,0),-Q).divide(g.scale),nt.copy(Ot).sub(be(-.015,-.122,-.025).applyEuler(new Yt(Tt,-.16,0))),Qe.copy(qt(tt,nt,be(.75,-1,.4),i.upper,i.fore))}Co.has(P==null?void 0:P.job)?Tt=zc(e,ue,P,tt,Qe,nt):P&&(Tt=zl(e,u,ue,P,G0,tt,Qe,nt,Tt)),M0(b[9+Ue],tt,Qe,.283),M0(b[10+Ue],Qe,nt,.24);const zo=P||n===1||M||k;if(n!==1)if((T0=P==null?void 0:P.support)!=null&&T0[ue])b[11+Ue].copy(P.support[ue]);else if(M){const Oe=Qe.clone().sub(tt).normalize(),Ot=nt.clone().sub(Qe),W0=e1().setFromUnitVectors(Oe,Ot.clone().normalize());W0.multiply(e1().setFromUnitVectors(ua,Oe)),b[10+Ue].makeRotationFromQuaternion(W0).scale(be(1,Ot.length()/.24,1)).setPosition(Qe),b[11+Ue].makeRotationFromQuaternion(ue?Ut.right:Ut.left).setPosition(ue?Ut.grip:Ut.bowl)}else k0(b[11+Ue],nt,Tt,zo?0:-Me*(.16+.31*H),zo||h||d?0:Me*(.032-.18*H))}x&&((Ln=t==null?void 0:t.doors)!=null&&Ln.reach)&&Xc(e,t,o,M0),p.uniforms.firstPerson.value=x&&!o?1:0,p.uniforms.afterDark.value=Number(m)||0,X1(f,g,b,I),f.visible=!d,f.position.copy(g.position),f.position.y+=.014-I,f.rotation.y=g.rotation.y,f.material.uniforms.strength.value=.66-I,At&&(f.position.y=Math.ceil((t.p.y-I)/.16)*.16+.013)}function Dl(e,t={},o=Rl,u=!1,m=[]){const v=[];function l(I,F,C){var Z;const G=(Z=t.eye)==null?void 0:Z.value;return!G||!Ra(m,G,F.x,F.y??0,F.z)?!1:C===null||Ra(m,G,F.x,F.y??0,F.z,C)?!0:(v.push(I),!1)}const s=new Rt;s.name="Shift workers",e.add(s);const n=new nn(1.24,1.68).rotateX(-at/2),g=di(s),p=[0,1,2,3,4,5,6,7,8,7,3,4,8,5,4,7,2,1,8,8,7,7,7,6,6,7,7,7,7,7,2,8,6,8,7,6,3,4,5,7,2,6,7,4,2,7,8,7,4,3,8,5,6,7,2,7,8,2,6,7,6,7,4,5,2,7,4,3,6,7,8,5,6,3,2,7,6,3,4,5,6,7,4,2,7,8],b=new Map;function f(I,F,C,G=!1){const Z=hs(I,F,C,G);if(u){Z.userData.recipe=[I,F,C,G];for(const P of[Z.index,...Object.values(Z.attributes)])P.onUpload(function(){this.array=null})}return Z}let i=1/0;const y=new Set,x={value:null},c={value:0};typeof document<"u"&&new Ts().load("./cover/hem.webp",I=>{I.colorSpace=ta,I.flipY=!1,I.anisotropy=8,x.value=I,c.value=1});function a(I,F,C){const G=(C==null?void 0:C.route.seed)||F,Z={102:8,103:6,104:7,105:8,86:4,87:2,88:7,89:6,90:8,91:7,92:2,93:5,94:8,95:7,96:6}[F]??p[F]??(F%2?7:6),P=Z%2===1||F===55,V=C?ll(G,z0.get(F),C.riding,P):null,$=Array.from({length:15},pa),[_,W,Y]=Go[F]||da[Z],S=new it((V==null?void 0:V.dye)??"#"+_),R=new it((V==null?void 0:V.denim)??"#"+W),H=new it((V==null?void 0:V.edge)??"#"+Y);if(!C&&F>=9&&!Go[F]){const me=new it(.96+.65*we(F*1.31),1+.59*re(2.31*F),1+.64*we(5.21*F));S.multiply(me),R.multiply(me)}const K=F===0?be(1,1,1):ds[F]?be(...ds[F]):be(.974+.059*re(F*2.71),.996+.077*re(F*2.13),.962+.068*we(F*1.125));V&&!C.riding&&K.set(V.chest,V.waist,V.limbs);const te=.88+.132*we(G*1.95),N=be(te,te*(.934+.075*re(3.67*F)),te*(.876+.09*we(1.431*F)));V&&N.set(1,.97-.106*V.warmth,.936-.218*V.warmth).multiplyScalar(V.tan);const q=(V==null?void 0:V.pattern)??(F===33?24:F===19||F===31?18:F>=60&&F<=79?[0,3,4,0,1,0,17,0,2,-14,0,3,1,0,0,0,3,0,4,1][F-60]:0),X=V?+V.elder:+[19,21,27,31,105].includes(F),O=[1,21,25,26,27,29,34].includes(F)?.71:0,Q=F>=60&&F<=73,ce=new wt({glslVersion:Sn,defines:{...Q?{DINER:1}:{},...t.lightTiles?{LIGHT_CELLS:1}:{}},uniforms:{...t,castSkin:x,plateLoaded:c,reliefPlate:{value:Kc()},...Q?{pinch:{value:new n0},strand:{value:new n0}}:{},plateIndex:{value:(V==null?void 0:V.portrait)??Xs(F,!P)},fit:{value:K},complexion:{value:N},character:{value:new n0(X,q,O,V?1+V.ease:0)},expression:{value:new n0},affect:{value:new n0},outfit:{value:S},denim:{value:R},edging:{value:H},rig:{value:$},firstPerson:{value:0},helmetOn:{value:0},afterDark:{value:0}},vertexShader:ql,fragmentShader:o+`
`+Nl}),oe=F>=60&&F<=73?"meal":F>=74&&F<=82?"street":F>=83?"trade":"model",ne=Go[F]||F===7?"character"+F:oe+Z+(Pn(F).seat?"seat":"stand")+(Ys.has(F)?"short":"long")+(z0.has(F)?":"+z0.get(F):"");function J(me){const ke=(me&&Q&&F>=64&&Z!==2?ne.replace("seat","stand"):ne)+(C!=null&&C.riding?"Ride":"")+(me?"Low":"High");if(!b.has(ke)){if(!me&&F!==0){if(!i)return null;i--}const Le=f(Z,F,me,!!(C!=null&&C.riding));Le.userData.lastSeen=0,b.set(ke,Le)}return b.get(ke)}const ae=new Ve(J(F!==0),ce);ae.name=I,s.add(ae);const se=(C==null?void 0:C.route.height)??Pn(F).height,ie=lr(F,P,K,se);ie.headScale=be((V==null?void 0:V.faceWidth)??1,(V==null?void 0:V.faceHeight)??1,1).multiplyScalar(ie.head),ae.scale.set(ie.width,se,ie.depth),ce.uniforms.contour={value:be(ie.rib,ie.pelvic,P?1:0)};const ee=new Ve(n,new wt({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.66},left:{value:be()},right:{value:be()}},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float strength;uniform vec3 left,right;
    float contact(vec3 foot){
      vec2 d=(p-foot.xy)*vec2(14.,7.);
      return foot.z*exp(-dot(d,d));
    }
    void main(){
      float a=.37*exp(-dot(p,p)*17.)+.86*(contact(left)+contact(right));
      gl_FragColor=vec4(.003,.004,.006,strength*min(1.,a));
    }`}));return s.add(ee),{id:F,mesh:ae,mat:ce,rig:$,shadow:ee,fit:K,geometry:J,low:F!==0,male:P,shape:ie,extra:C,wear:V}}const r=Rs.map(([I],F)=>a(I,F)),h=al(),d=[],w=[],k=[];let M;function A(I,F,C){var Z;if(I!=null&&I.bike&&!M){const P=hs(0,0,!1,!0),V=P.attributes.position.count;P.setAttribute("paintId",new Xn(new Uint8Array(V),1)),P.setAttribute("uv",new ht(new Float32Array(V*2),2)),M=new Ve(P,r[0].mat),M.name="Lan · Mũ bảo hiểm",r[0].mesh.add(M)}M&&(M.visible=!!(I!=null&&I.bike)),r[0].mat.uniforms.helmetOn.value=I!=null&&I.bike?1:0;const G=(Z=I==null?void 0:I.bike)==null?void 0:Z.traffic;for(const P of k)P&&(P.mesh.visible=P.shadow.visible=!1);if(G){for(const P of G)if(P.visible){if(C&&!Zo(C,P.x,P.y+.82,P.z,null))continue;const V=P.style;let $=k[V];if(!$){const _={riding:!0,route:{seed:40+V,height:1}};$=k[V]=a("Skyway · Giao hàng",[18,17,40,39][V%4],_),$.passenger={p:be(),bike:P},$.shadow.visible=!1}$.mesh.visible=!0,$.passenger.bike=P,$.passenger.p.set(P.x,P.y,P.z),Zs($,$.passenger,!0,F)}}}function T(I,F,C,G,Z){var $,_;const P=h.sample(I,F,C);for(const W of d)W.actor.low||w.push(W),W.actor.mesh.visible=W.actor.shadow.visible=W.drawn=!1;d.length=0;const V=fl(P,($=I==null?void 0:I.p)==null?void 0:$.y,((_=t.quality)==null?void 0:_.value)===0);for(const W of P){if(d.length>=V)break;const Y=W.pose;if(G&&W.d>5&&!Zo(G,Y.x,Y.y+.87,Y.z,Z))continue;const S=W.actor??(W.actor=a(W.route.name,W.route.id,W));G&&W.d>4&&(I==null?void 0:I.talking)!==S.id&&l(S,Y,Z)?S.mesh.visible=S.shadow.visible=!1:ms(S,I,!1,F,C,null),W.drawn=!0,d.push(W),S.low||(y.add(S.mesh.geometry),S.mesh.geometry.userData.lastSeen=F)}for(const W of w)if(!W.drawn){const Y=W.actor;Y.mesh.geometry=Y.geometry(!0),Y.low=!0,Y.lastFootPos=null}w.length=0}const E=bl(s,r[1].mat);typeof document<"u"&&Fl(r[0]).catch(I=>console.warn("Using base player mesh",I));function U(I,F,C,G,Z,P=null){v.length=0,i=u&&Z?1:1/0,E(I,C),g(I,C),y.clear();for(const V of r)ms(V,I,F,C,G,Z,P,l),V.low||(y.add(V.mesh.geometry),V.mesh.geometry.userData.lastSeen=C);T(I,C,G,Z,P),A(I,G,Z);for(const[V,$]of b)V.endsWith("High")&&!y.has($)&&Math.abs(C-$.userData.lastSeen)>4&&(b.delete(V),$.dispose())}const z=N2(m);U.eyeFocus=(I,F,C,G,Z)=>z(I,r,d,F,C,G,Z);const j=[];let L=0,B=!1;function D(I,F,C){if(I.low||!I.mesh.visible||I.id===C)return;const G=I.mesh.position;if((G.x-F.x)**2+(G.z-F.z)**2<2.35**2)return;const Z=I.geometry(!0);Z&&Z!==I.mesh.geometry&&(j.push(I.mesh,I.mesh.geometry),I.mesh.geometry=Z)}return U.beforeMirror=(I,F,C)=>{const G=r[0].mat.uniforms.firstPerson;if(L=G.value,G.value=0,B=!0,C&&u){for(let Z=1;Z<r.length;Z++)D(r[Z],I,F);for(const Z of d)D(Z.actor,I,F)}},U.afterMirror=()=>{if(B){for(let I=0;I<j.length;I+=2)j[I].geometry=j[I+1];j.length=0,r[0].mat.uniforms.firstPerson.value=L,B=!1}for(let I=0;I<v.length;I++){const F=v[I];F.mesh.visible=F.shadow.visible=!1}},U.restore=()=>{if(!u)return;const I=new Map;for(const[F,C]of b){if(C.index.array)continue;const G=f(...C.userData.recipe);G.userData.lastSeen=C.userData.lastSeen,I.set(C,G),b.set(F,G)}for(const{mesh:F}of r)F.geometry=I.get(F.geometry)??F.geometry;for(const F of k)F&&(F.mesh.geometry=I.get(F.mesh.geometry)??F.mesh.geometry);for(const F of h.crowd)if(F.actor){const{mesh:C}=F.actor;C.geometry=I.get(C.geometry)??C.geometry}},U}const gs=`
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
`;function Ks(e){return e.minFilter=e.magFilter=xo,e.generateMipmaps=!1,e.needsUpdate=!0,{value:e}}const Vl="./",Bl="?b=d72fab12b8ae";async function vo(e,t="auto"){const o=await fetch(Vl+e+Bl,{priority:t});if(!o.ok)throw Error(e+" HTTP "+o.status);return o}function ha(e){if(e.version!==1||!Number.isInteger(e.size)||e.size<1||e.grid.length!==3||!e.grid.every(t=>Number.isInteger(t)&&t>0)||!(e.step>0))throw Error("Wrong GI format")}async function $1(e){const t=await(await vo(e+"bake.json")).json();ha(t);const[o,u,m]=await Promise.all(["lit","shed","sh"].map(async v=>new Uint8Array(await(await vo(e+v+".bin")).arrayBuffer())));return{meta:t,lit:o,off:u,volume:m}}async function Cl(e,t){if(!globalThis.DecompressionStream)return $1(e);try{const u=(await vo("fast/"+t+".pack")).body.pipeThrough(new DecompressionStream("gzip")),m=new Uint8Array(await new Response(u).arrayBuffer()),v=m.indexOf(10);if(v<1||v>4096)throw Error("Missing bake header");const l=JSON.parse(new TextDecoder().decode(m.subarray(0,v)));ha(l);const s=v+1,n=l.size*l.size*4;if(m.length!==s+n*2+l.grid.reduce((g,p)=>g*p,24))throw Error("Invalid bake length");return{meta:l,lit:m.subarray(s,s+n),off:m.subarray(s+n,s+n*2),volume:m.subarray(s+n*2)}}catch(o){return console.warn("Retrying from original lightmaps.",o.message),$1(e)}}function Qs(e,t){const[o,u,m]=e.grid;if(t.length!==o*u*m*24)throw Error("Wrong probe count");const v=o*u*4,l=new Uint8Array(v),s=new Uint8Array(m*6),n=g=>g%6*m+Math.floor(g/6);for(let g=0;g<s.length;g++){if(s[g]||n(g)===g)continue;l.set(t.subarray(g*v,(g+1)*v));let p=g;for(;;){const b=n(p);if(s[p]=1,b===g)break;t.copyWithin(p*v,b*v,(b+1)*v),p=b}t.set(l,p*v)}return Ks(new Vi(t,o,u*6,m))}function Ul({meta:e,lit:t,off:o,volume:u}){const{size:m}=e;if(t.length!==m*m*4||o.length!==t.length)throw Error("Wrong lightmap size");const v=l=>Ks(new yo(l,m,m,zs,J1));return{fcLightmapLit:v(t),fcLightmapShed:v(o),fcProbeVolume:Qs(e,u),fcProbeOrigin:{value:new pe(...e.origin)},fcProbeSize:{value:new pe(...e.grid)},fcProbeStep:{value:e.step}}}function El(){let t=(u=>u.replace(/fc[A-Z]\w*/g,m=>"d"+m).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(gs)+gs.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const o={};for(const u of["","d"])for(const m of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])o[u+"fc"+m]={value:null};return{glsl:t,uniforms:o}}async function Js(e=!1,t=()=>{}){const o=await Promise.all(["day","night"].map(async(v,l)=>{const s=l?"gi/night/":"gi/",n=await(e?$1(s):Cl(s,v)),g=Ul(n);return t(v),{path:s,meta:n.meta,uniforms:g}})),u={...o[0].uniforms,...Object.fromEntries(Object.entries(o[1].uniforms).map(([v,l])=>["d"+v,l]))};async function m(v){const l=o[v],s=l.meta;if(e||s.step<=.625)return;const n=await(await vo(l.path+"bake.json","low")).json();if(ha(n),n.step>=s.step||n.origin.join()!==s.origin.join()||n.grid.some((f,i)=>(f-1)*n.step!==(s.grid[i]-1)*s.step))return;const g=await(await vo(l.path+"sh.bin","low")).arrayBuffer(),p=Qs(n,new Uint8Array(g));return{prefix:v?"d":"",t:p.value,meta:n}}return{uniforms:u,meta:o[0].meta,refine:m}}function Y1(e,t,o){const u=new Ps(e,t,t,o);return u.wrapS=u.wrapT=oa,u.magFilter=xo,u.minFilter=aa,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,{value:u}}function Ol(e,t,o,u,m,v,l,s){const n=u-1,g=u*4,p=m*u/(510*v);let b=l*g;for(let f=l;f<s;f++){const i=f*g,y=(f-1&n)*g,x=(f+1&n)*g;for(let c=0;c<u;c++){const a=c*4+1,r=i+a,h=e[r];t[b++]=2*e[r-1]-h,t[b++]=2*e[r+1]-h,t[b++]=h;const d=(e[i+(c-1&n)*4+1]-e[i+(c+1&n)*4+1])*p,w=(e[y+a]-e[x+a])*p,k=127.5/Math.sqrt(1+d*d+w*w);o[b]=128+d*k,t[b++]=Math.trunc(128+w*k)}}}async function ei(e){if(typeof createImageBitmap!="function")return e;const t=await fetch(e);if(!t.ok)throw Error("Unable to load "+e);return t.blob()}async function ti(e){if(typeof e!="string")return createImageBitmap(e);const t=new Image;return t.src=e,await t.decode(),t}function ni(e){e.close?e.close():e.removeAttribute("src")}async function Z1(e=()=>{}){const t=document.createElement("canvas");try{const m=["alb","nrm","arh"],v=await Promise.all(m.map(g=>ei("./fast/"+g+".webp"))),l=new Uint8Array(13*512*512*4),s=new Uint8Array(l.length);t.width=t.height=512;const n=t.getContext("2d",{willReadFrequently:!0});for(const[g,p]of m.entries()){const b=await ti(v[g]);try{if(b.width!==2048||b.height!==2048)throw Error("Material sheet size");for(let f=0;f<13;f++){n.drawImage(b,f%4*512,(f>>2)*512,512,512,0,0,512,512);const i=n.getImageData(0,0,512,512).data,y=f*512*512*4;if(g===1)for(let x=0;x<i.length;x+=4)l[y+x+3]=i[x],s[y+x+3]=i[x+1];else Hl(g===0?l:s,i,y)}}finally{ni(b)}e(p)}return{albedo:Y1(l,512,13),packedMap:Y1(s,512,13)}}catch(o){console.warn("Retrying with separate materials.",o.message);const u=await ma(512);for(const m of["alb","nrm","arh"])e(m);return u}finally{t.width=t.height=0}}function Hl(e,t,o){for(let u=0;u<t.length;u+=4)e[o+u]=t[u],e[o+u+1]=t[u+1],e[o+u+2]=t[u+2]}const vs=e=>new Uint8Array(e.buffer,e.byteOffset,e.byteLength);async function ma(e,t,o){const u=await(await fetch("./textures/sets.json")).json(),m=!!(t&&(o!=null&&o.copyTextureToTexture)),v=document.createElement("canvas");v.width=v.height=e;const l=v.getContext("2d",{willReadFrequently:!0});async function s(x){const c=await ti(await ei(x));try{if(e===2048&&(c.width!==e||c.height!==e))throw Error("Invalid Ultra resolution: "+x);return l.drawImage(c,0,0,e,e),l.getImageData(0,0,e,e).data}finally{ni(c)}}const n=m?new yo(null,e,e):null,g=new pe,p=u.length,b=e*e*4,f=()=>Y1(m?null:new Uint8Array(b*p),e,p),i={packedMap:f(),albedo:f()};async function y(x,c,a){if(!m){x.image.data.set(c,a*b);return}await t(),n.image.data=vs(c),x.generateMipmaps=a===p-1,o.copyTextureToTexture(n,x,null,g.set(0,0,a)),n.image.data=null}try{if(m)for(const{value:a}of Object.values(i))a.source.dataReady=!1,await t(a);const x=e===2048,c=x?new Uint8ClampedArray(b):null;for(const[a,[r,,,h,d]]of u.entries()){const w=(x?"./hi/":"./textures/")+r+"-",k=x?["alb","relief"]:["alb","arh","nrm"],M=await Promise.allSettled(k.map(U=>s(w+U+".webp"))),A=M.find(U=>U.status==="rejected");if(A)throw A.reason;const T=vs(M[0].value),E=M[1].value;if(x){let U=performance.now();for(let z=0;z<e;z+=128)Ol(E,c,T,e,h,d,z,z+128),m&&performance.now()-U>5&&(await t(),U=performance.now())}else{const U=M[2].value;for(let z=0;z<b;z+=4)T[z+3]=U[z],E[z+3]=U[z+1]}await y(i.packedMap.value,x?c:E,a),await y(i.albedo.value,T,a)}if(t&&!m)for(const{value:a}of Object.values(i))await t(a);return i}catch(x){for(const{value:c}of Object.values(i))c.dispose();throw x}finally{n&&(n.image.data=null,n.dispose()),v.width=v.height=0}}const q1=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,bs=`const float INV_PI=.318309886;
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
`,xs=`in vec4 tint,params;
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
`,ys=`in vec4 pigments,props; in vec3 wp,wn;
uniform highp sampler2DArray albedo, packedMap;
uniform highp usampler2D lightTiles;
uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
uniform sampler2D mirror;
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
  basin+=.16*channel;
  pool=ground*smoothstep(.47,.57,basin+(wet-.78)*.31)*smoothstep(.01,.82,wet);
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
 base*=1.-moisture*pores;
 // Water filling fine pores damps slopes. The coat and substrate keep
 // separate roughnesses, avoiding a second mirror on damp concrete.
 rough*=1.-.17*film;
 float reliefGain=tooth*(.77+.21*(1.-smoothstep(3.,43.,distance2))*aged)*(1.+.38*pit-.29*film);
 vec3 n=normalize(N+(1.-pool)*grad*reliefGain);
 rough=filteredRoughness(rough,n);

 float nl=max(0.,dot(N,sun));float vis=nl>0.&&sunlight.r>0.?sunVisibility(wp,N):0.;
 vec3 GI=wp.y>19.?skyBounce(N):districtGI(wp,N,foliage?vec2(-1.):props.xy,shed);
 float fresnelView=grazing(max(0.,dot(n,V)))*(1.-rough);
 vec3 indirectF=mix(mix(vec3(.04),base,met),vec3(1.),fresnelView);
 vec3 bounce=GI;
 if(device&&quality>.5&&rough<.65&&distance2<9.){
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
  vec2 r=vec2(0.);
  bool bankRain=(wp.x>139.32&&wp.x<154.5&&wp.z>213.85&&wp.z<231.25)||
                 (wp.x> -28.21&&wp.x< -21.16&&wp.z>4.9&&wp.z<14.28);
  if(rain>.01&&(bankRain||(wp.x>14.&&wp.x<20.&&abs(wp.z)<15.)||wp.z< -24.)){
   r+=rain*.069*rainRing(wp.xz*2.7,time);
   r.x+=rain*channel*.005*sin(23.*wp.z+time*4.+noise*5.);
  }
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
  vec2 wobble=r+grad.xz*(.018*(1.-pool)+.004*rain*exposed);
  // Pools reflect at the roughness of the air–water boundary. Merely
  // damp grains retain a broad, pitted reflection instead.
  float lod=mix(.38+rough*3.28,.64+rough*.58,.86*pool)+.44*rain*exposed;
  vec3 ref;
  #ifdef TWO_LEVELS
  if(bankOn>.5)ref=reflection(bankMap,bankView,wp,wobble,max(0.,lod-1.),lo);
  else
  #endif
  ref=reflection(mirror,reflectedView,wp,wobble,lod,lo);
  float F=waterFresnel(dot(n,V));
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
`,_l=`// One short secondary ray per visible point, using the main camera depth.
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
`,Gl=`in vec2 vUv;out vec4 color;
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

void main(){
 vec3 P=unproject(vUv,texture(zBuffer,vUv).x);
 float dist=distance(P,eye);
 vec3 dir=(P-eye)/dist;
 float reach=min(38.,dist);
 float jitter=rnd(gl_FragCoord.xy);
 float n=quality<.5?19.:quality>1.5?56.:36.;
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
 if(elevated<1.)ambient=probeGI(eye+dir*min(reach*.44,5.),-dir,shed)*.47+vec3(.033,.058,.119);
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
 float obsc=0.,angle=jitter*6.283;
 vec2 axis=vec2(cos(angle),sin(angle));
 if(dist<30.&&quality>.1){
 for(int j=0;j<9;j++){
  vec2 q=clamp(vUv+axis*min(.086,(float(j)+1.)*.021/max(.2,dist))*vec2(size.y/size.x,1.),.001,.999);
  vec3 v=unproject(q,texture(zBuffer,q).r)-P;
  float d=length(v);
  obsc+=max(0.,dot(v,nrm)/max(d,.0001)-.093)*(1.-smoothstep(.05,.39,d));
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
 color=vec4(scatter,trans*clamp(1.-.202*obsc,.31,1.));
}
`,Wl=`// Powered glass, its spill and the image in standing water share one drive.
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
`,Xl=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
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
`,$l=`in vec2 vUv;out vec4 color;
uniform sampler2D src,zBuffer,vol,meter,bloom;
uniform vec2 size,sunUV;uniform float fog,flare,t,ev,speed,shutterMix,ldr,focus,edge,roll,hdr;
uniform mat4 previous,clipInv;
uniform vec4 lensEye;
float rand(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 filmic(vec3 x){
 // Shoulder, linear segment and gentle toe. Reserve extended values on HDR.
 x=max(x,0.);
 vec3 m=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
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
 vec2 uv=.5+.5*p*(1.+.051*r2)/1.108;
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
 vec2 ca=.00022*p*r2*edge;
 vec2 pixel=1./size;
 vec2 tap=pixel*(quality>.5&&quality<1.5?.15:.21)+vec2(defocus);
 vec3 a=texture(src,uv+ca+tap+move*.53).rgb,b=texture(src,uv-ca-tap-move*.36).rgb;
 vec3 c=texture(src,uv+vec2(tap.x,-tap.y)+move*.24).rgb,d=texture(src,uv-vec2(tap.x,-tap.y)-move*.6).rgb;
 x=.28*x+.18*(c+d)+vec3(.32,.18,.04)*a+vec3(.04,.18,.32)*b;
 // Locally bounded restoration on the linear HDR image. The midtone
 // boost fades across saturated emitters, motion and defocused edges.
 if(quality>1.5){
  vec2 h=vec2(pixel.x,0.),v=vec2(0.,pixel.y);
  vec3 ring=(texture(src,uv-h).rgb+texture(src,uv+h).rgb+
             texture(src,uv-v).rgb+texture(src,uv+v).rgb)*.25;
  float still=1.-smoothstep(.25,2.,length(move*size)+defocus*size.y);
  vec3 correction=clamp((x-ring)*.49,-.14*x,.18*x);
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
 x+=glow+streak+glow*(.17*pow(scratch,12.)+.76*smoothstep(.63,.92,smear))*edge;
 vec2 ds=(uv-sunUV)*vec2(size.x/size.y,1.);
 float ray=pow(abs(cos(5.*atan(ds.y,ds.x))),31.);
 if(flare>0.)x+=sunny(shadowP(eye))*flare*vec3(1.,.693,.32)*(.058+.075*ray)/(length(ds)+.019);
 x*=texture(meter,vec2(.5)).x*exp2(ev)*(1.-edge*.42*smoothstep(.45,2.2,r2));
 // Cooled shadow response, warm exposure rolloff; no pre-lit textures.
 x+=vec3(.0013,.0022,.0042);
 vec3 col=filmic(x);
 col=pow(max(col,vec3(0.)),vec3(1./2.2));
 col+=(rand(gl_FragCoord.xy+fract(t)*263.)-.5)*.023*edge;
 col*=1.-0.56*edge*smoothstep(1.1,1.67,pow(abs(p.x),13.)+pow(abs(p.y),13.));
 color=vec4(col/mix(1.,1.52,hdr),1.);
}
`,de=e=>({value:e}),x0=(...e)=>new pe(...e),Un=(e=1,t=1,o=!1,u=!1)=>new $o(e,t,{depthBuffer:o,depthTexture:o?new Q1(e,t,N1):null,type:Ei,generateMipmaps:u,minFilter:u?aa:xo}),Yl="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",_t=(e,t,o=Yl,u={})=>new wt({glslVersion:Sn,vertexShader:o,fragmentShader:t,uniforms:e,depthWrite:!1,depthTest:!1,...u});function Zl(e,t){return Promise.all([Js(e.capture,t),e.capture?ma([512,1024,2048][e.tier]):Z1(t)]).catch(o=>({error:o}))}async function s3(e,t,o,u=Zl(o),m=()=>{},v=async()=>{}){zr();const l=new Hi({canvas:e,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!l.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const s=new Na(64,1,.039,155),n=new so,g=new so,p=new R1(-1,1,1,-1,0,1),b=new R1(-22.7,22.7,17.025,-17.025,.1,83),f={format:Ui,type:Ci};function i(){if(o.capture)return!1;const le=l.getContext(),he=new $o(4,4,{...f,depthBuffer:!1});try{return l.setRenderTarget(he),le.checkFramebufferStatus(le.FRAMEBUFFER)===le.FRAMEBUFFER_COMPLETE}finally{l.setRenderTarget(null),he.dispose()}}const y=i();function x(le,he){const xe=Un(1,1,le,he);return y&&Object.assign(xe.texture,f),xe}const c=x(!0,!0),a=new Ce;let r=0;const h=x(!0,!1),d=x(!0,!0),w=new $o(1,1,{format:Ss,type:J1,depthTexture:new Q1(1,1,N1)}),k=Un(),M=x(!1,!0),A=Un(64,64,!1,!0);let T=Un(),E=Un(),U=new Ce,z=!0,j=0,L=!0;const B=El(),D={albedo:de(null),packedMap:de(null)};let I=x0(...hi).normalize(),F=new Ce,C=new Ce,G=new Ce;const Z=new Float32Array(16),P={figureScale:de(1),exportBus:de(1),contacts:de(Z),roadLight:de(null),feed:de(new Hn(1,1)),cupSwing:de(0),...B.uniforms,...D,rain:de(0),shower:de(0),rotor:de(0),night:de(0),supply:de(1),time:de(0),shed:de(0),heat:de(0),wet:de(.78),flicker:de(1),quality:de(o.tier),lamp:de(0),fog:de(1),eye:de(s.position),front:de(x0()),sun:de(I),sunlight:de(x0(10.6,7.27,4.02)),shadow:de(w.depthTexture),lightMatrix:de(F),lampBounds:de(null),practical:de([]),power:de([]),lights:de(0),splash:de(0),mirrorY:de(.009),lensEye:de(new n0),mirror:de(null),reflectOn:de(0),reflectedView:de(G),bankMap:de(null),bankView:de(a),bankOn:de(0),worldClip:de(new Ce),contactWeight:de(0),clipInv:de(C),size:de(new Hn),zBuffer:de(h.depthTexture),src:de(h.texture),vol:de(k.texture),meter:de(null),bloom:de(M.texture),ev:de(0),previous:de(U),t:de(0),speed:de(0),shutterMix:de(0),focus:de(6),edge:de(1),roll:de(0),hdr:de(0),flare:de(0),sunUV:de(new Hn)},V=Nr();let $=null,_=null;Object.assign(P,{pathWeight:de(0),lightField:de(null),rayRows:de(V.data)});const W=Ir(P);function Y(){return $??($=qr().then(le=>{le&&(_=le.keys,P.lightField.value=A0(le.texture))}))}const S=$r(l.capabilities.maxFragmentUniforms),R=q1+s2+`
`+(S?"#define NEON_STRIPS "+S+`
`:"")+Wl+`
`,H=l.capabilities.maxFragmentUniforms>=288,K=(H?`#define TWO_LEVELS
`:"")+R+B.glsl+`
`+Dr+`
`;Object.assign(P,{signCount:de(0),signCenter:de(null),signPanel:de(null),signPower:de(null)}),P.inspection=de(Array.from({length:5},()=>new pe));const te=_t(P,K+bs+Xo+B1+ys,xs,{depthWrite:!0,depthTest:!0,side:P0}),N=_t(P,`#define SHARD
`+K+bs+Xo+B1+ys,xs,{transparent:!0,side:P0,depthTest:!0,forceSinglePass:!0}),q=new Ve(new Pt(128,32,16),_t(P,`in vec3 ray;uniform float night;uniform vec3 sun,sunlight;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 // Same source extinction as the surfaces, haze and flare.
 vec3 disk=sunlight*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c))/10.6;
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night)+disk,1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Oi,depthTest:!0}));q.renderOrder=4,n.add(q);let X=194;const O=()=>(X=Math.imul(1664525,X)+1013904223>>>0)/4294967296,Q=new Bt,ce=[];for(let le=0;le<5900;le++)ce.push(O()*21-7.8,O()*8,O()*29-14.5);Q.setAttribute("position",new ht(ce,3));const oe=new As(Q,_t(P,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",q1.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:uo}));n.add(oe);const ne=_t({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:P0,colorWrite:!1}),J=_t(P,K+_l+`
`+Gl),ae=new Ve(new nn(2,2),J);ae.frustumCulled=!1,g.add(ae);function se(le,he){ae.material=le,l.setRenderTarget(he),l.render(g,p)}const ie=_t({src:P.src},Xl),ee=_t({src:P.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),me=_t({avg:de(A.texture),old:de(null),dt:de(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),ge=Un(1,1,!1,!0);P.softScene=de(null);const ke=_t(P,Ya+`
  in vec2 vUv;uniform sampler2D src,zBuffer;uniform vec4 lensEye;
  uniform mat4 clipInv;out vec4 color;
  void main(){
   color=isolateFar(src,zBuffer,vUv,vec2(clipInv[3].w-clipInv[2].w,2.*clipInv[2].w),lensEye);
  }`),Le=_t(P,q1+Ya+$l),ye=new Na,Ne=new Da(x0(0,1,0),-.009),et=P.size.value,Xe=new so;for(const le of[te,N,J,ie,ee,me,ne])Xe.add(new Ve(ae.geometry,le));const f0=new so;f0.add(new Ve(ae.geometry,Le)),l.setRenderTarget(h);const rt=l.compileAsync(Xe,p);l.setRenderTarget(null);const p0=l.compileAsync(f0,p),Ge=typeof t=="function"?await t():t,$e=Wr(Ge.events);P.roadLight.value=$e.data;const vt=Br(n,P),jn=e2(n,P,Ge.events),Ct=d2(Ge),Yn=Yr(Ge.labels,S);P.signCenter.value=Yn.centers,P.signPanel.value=Yn.panels,P.signPower.value=Yn.watts,P.practical.value=Ct.positions,P.power.value=Ct.power;const sn=new yo(Ct.cells,128,128,Bi,N1);sn.needsUpdate=!0,P.lightTiles=de(sn);let wo=Ct.revision;P.lampBounds.value=Ct.bounds,P.lights.value=Ge.lights.length;const n1=U2(n,te),o1=H2(n,te),a1=$2(n,te),Zn=Ar(n,te),s1=_2(n,te);function u0(le){for(const he of[le.index,...Object.values(le.attributes)])he==null||he.onUpload(function(){this.array=null})}function A0(le){var he;return!o.capture&&((he=le==null?void 0:le.image)!=null&&he.data)&&(le.onUpdate=xe=>{xe.image.data=null}),le}const j0=[];for(let[le,he]of Ge.draws??H0(Ge)){Ge.draws&&u0(he);let xe=new Ve(he,le==="glass"?N:te);xe.name=le,xe.frustumCulled=!!Ge.draws,xe.renderOrder=le==="glass"?2:le==="out"?1:0,n.add(xe),j0.push(xe)}const In=[["Hẻm 12 · Shop fittings",o2,16],["05 · Rack hardware",p2,10],["Hẻm OS · Desktop",a2,8]].map(([le,he,xe])=>{const je=he();Ge.draws&&u0(je);const Pe=new Ve(je,te);return Pe.name=le,Pe.matrixAutoUpdate=!1,n.add(Pe),{mesh:Pe,build:he,range:xe}});Ge.parts.length=0,m("mesh"),await v();const i1=w2(_i,n,!1,P.time,P.sun,P.sunlight),Tn=R2(n,P,_t,O,R);let ct,At=null;const G0=new Rt;async function ko(le){let he=performance.now();At=new Rt,n.add(At),At.add(G0),ct=y2(le,o);for(let[xe,je,Pe,Ye,pt=0,lt=0,d0=0]of Ge.labels){performance.now()-he>25&&(await v(),he=performance.now());const Je=Ds(xe)?-1:xe.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(xe)?2.2:0,bt=/^(?:club-screen|run-\d|fab-(laser|mill|print|repair|matter)|owner-screen-|house-screen-|works-screen-|wing-screen|dock-screen-|wreck-screen-)/.test(xe),Ht=_t({...P,screen:de(bt),luminous:de(xe.startsWith("metro-")?1.8:xe.startsWith("river-shop")?.48:Je),print:de(null)},K+i2+`uniform bool screen;uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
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
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let s0=new Ve(new nn(Pe,Ye),Ht);s0.position.set(...je),s0.rotation.set(d0,pt,lt),s0.renderOrder=1,(je[1]+Ye*.5<7?G0:At).add(s0),ct.bind(s0,xe,je[1]>3.2)}m("print"),await Ut()}let r1;function Ut(){return r1??(r1=Mo())}async function Mo(){const le=await u;if(u=null,le.error)throw le.error;const[he,xe]=le;rn(he,xe),o.capture&&o.tier>0&&await Y(),await ii,m("gpu"),await v()}function rn(le,he){for(const[xe,je]of Object.entries({...le.uniforms,...he}))P[xe].value=A0(je.value);B.refine=le.refine,B.meta=le.meta}let a0=0,I0=o.capture?o.tier:0,cn=!1,ln=0,T0=!1;const Ln=new Set;function ue(le){if(o.capture||!B.refine||Ln.has(le))return;Ln.add(le);const he=L0;B.refine(le).then(xe=>{if(!xe||he!==L0)return;const{prefix:je,t:Pe,meta:Ye}=xe,pt=P[je+"fcProbeVolume"];pt.value.dispose(),pt.value=A0(Pe),P[je+"fcProbeSize"].value.set(...Ye.grid),P[je+"fcProbeStep"].value=Ye.step}).catch(xe=>{console.warn("Using compact lighting.",xe.message)})}function Me(){o.capture||!o.body||(o.tier&&ue(o.night>=.5?1:0),I0!==o.tier&&!T0&&Ue(o.tier).catch(le=>{le.name!=="AbortError"&&(console.warn("Keeping current materials.",le.message),o.tier=I0,tt())}))}async function Ue(le,he=!1){const xe=++a0;T0=!0;try{await Nt(le,xe,L0,he)}finally{xe===a0&&(T0=!1)}}async function Nt(le,he,xe,je){if(Rn)throw Error("Restoring graphics");if(le===I0){!je&&o.tier!==le&&(o.tier=le,tt());return}const Pe=()=>{if(xe!==L0||he!==a0)throw new DOMException("Detail selection changed","AbortError")},Ye=async lt=>{Pe(),lt&&l.initTexture(A0(lt)),await v(),Pe()},pt=le===0?await Z1():await ma([512,1024,2048][le],Ye,l);if(xe!==L0||he!==a0){Object.values(pt).forEach(lt=>lt.value.dispose());return}for(const lt of Object.keys(pt))P[lt].value.dispose(),P[lt].value=A0(pt[lt].value);I0=le,!je&&o.tier!==le&&(o.tier=le,tt())}const jt=u2(),Kt=mr();let kt=1,Qt=!1,It=null;function tt(le=!1){le!==!0&&(jt.reset(),kt=1);const he=Math.max(1,e.clientWidth),xe=Math.max(1,e.clientHeight),[je,Pe]=ur(he,xe,devicePixelRatio,o.tier,kt,o.capture,o.adaptive);et.set(je,Pe),s.aspect=he/xe,s.fov=O0.radToDeg(2*Math.atan(1.196/Math.max(1.12,s.aspect))),s.updateProjectionMatrix(),(e.width!==je||e.height!==Pe)&&l.setSize(je,Pe,!1),h.setSize(je,Pe);const Ye=o.adaptive&&!o.capture?kt:1;P.figureScale.value=Ye;const pt=[.33,.485,Ye<.8?.51:Ye<1?.62:.705][o.tier],lt=o.capture?pt:[.32,.43,.54][o.tier];d.setSize(Math.ceil(je*pt),Math.ceil(Pe*pt)),k.setSize(Math.ceil(je*lt),Math.ceil(Pe*lt)),M.setSize(Math.ceil(je/3),Math.ceil(Pe/3));const d0=F2(je,Pe,o.tier);c.setSize(Math.max(1,Math.floor(je*d0)),Math.max(1,Math.floor(Pe*d0))),P.bankMap.value=null,P.bankOn.value=0;const Je=o.capture?4096:[2048,3072,4096][o.tier];w.setSize(Je,Je*.75),le?P.reflectOn.value=0:(L=!0,z=!0)}const Ee=mc(n,te);E2(n,P);const Te=Dl(n,P,K,!!Ge.draws&&!o.capture,Ge.occluders),Et=n.getObjectByName("Shift workers"),Fn=nc(Et,te),fn=Gr(Et,te);function pn(){Zn.beforeDepth(),Et.visible=Tn.group.visible=!1;const le=It?x0(It.x,6,Ls-18):Qt?x0(-45,6,36):x0(7,4,0);b.position.copy(le).addScaledVector(I,40),b.lookAt(le),b.updateMatrixWorld(),F.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),jn.visible=oe.visible=q.visible=!1,At&&(At.visible=!1),vt.visible=!1;for(const{mesh:he}of In)he.visible=!0;n.overrideMaterial=ne,j0.forEach(he=>{he.visible=he.name!=="glass",he.geometry.setDrawRange(0,1/0)}),l.setRenderTarget(w),l.render(n,b),n.overrideMaterial=null,j0.forEach(he=>he.visible=!0),jn.visible=oe.visible=q.visible=!0,At&&(At.visible=!0),L=!1,Tn.group.visible=!0}const Qe=new Va,nt=new Va,Tt=P.worldClip.value,zo=x0(),Oe=Ge.draws?mi(Ge.occluders):null;function Ot(le,he,xe=G,je=P.mirrorY.value,Pe=d.height){var lt,d0;const Ye=he?nt.setFromProjectionMatrix(xe):Qe;vt.visible=vt.geometry.boundingBox.distanceToPoint(s.position)<9,Oe==null||Oe.prepare(le.position,Ye,he?je:null),ct==null||ct.face(le,he?Pe:h.height,Oe);for(const{mesh:Je,range:bt}of In){const Ht=Je.geometry.boundingBox;Je.visible=Ye.intersectsBox(Ht)&&Ht.distanceToPoint(s.position)<bt*(o.tier===0?.65:1)}jn.visible=he?je<0:le.position.y>5.5||je<0,G0.visible=le.position.y<15||P.front.value.y<-.54||!((d0=(lt=o.body)==null?void 0:lt.bike)!=null&&d0.sky);const pt=Math.max(720,h.height/kt)*.5*le.projectionMatrix.elements[5];for(const Je of j0){const bt=Je.geometry.boundingBox;if(Je.visible=!(he&&(Je.name==="glass"||Je.name==="detail"&&je>=0))&&!(Je.name==="detail"&&bt&&le.position.y>16&&bt.max.y<5)&&(!Ge.draws||!bt||(bt.max.x>-30||le.position.x<-17||bt.min.z<26||le.position.y>7)&&Ye.intersectsBox(bt)),Je.visible&&bt&&(Oe!=null&&Oe.hides(bt))&&(Je.visible=!1),Je.visible&&Je.geometry.userData.ends){const Ht=vi(Je.geometry.userData.ends,bt.distanceToPoint(le.position),pt);Je.geometry.setDrawRange(0,Ht),Ht||(Je.visible=!1)}}}const W0=x0(),X0=x0(),Po=new Da,Jt=new n0,qn=new n0;function ga(le,he,xe){Ne.constant=-le,ye.copy(s),ye.position.y=-2*Ne.constant-s.position.y,s.getWorldDirection(W0),W0.y*=-1,ye.up.set(0,1,0).applyQuaternion(s.quaternion),ye.up.y*=-1,ye.lookAt(X0.copy(ye.position).add(W0)),ye.updateMatrixWorld();const je=Po.copy(Ne).applyMatrix4(ye.matrixWorldInverse);Jt.set(je.normal.x,je.normal.y,je.normal.z,je.constant);const Pe=ye.projectionMatrix.elements;qn.set((Math.sign(Jt.x)+Pe[8])/Pe[0],(Math.sign(Jt.y)+Pe[9])/Pe[5],-1,(1+Pe[10])/Pe[14]),Jt.multiplyScalar(2/Jt.dot(qn)),Pe[2]=Jt.x,Pe[6]=Jt.y,Pe[10]=Jt.z+1,Pe[14]=Jt.w,ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),xe.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),P.eye.value=ye.position,ye.getWorldDirection(P.front.value),Ot(ye,!0,xe,le,he.height),l.setRenderTarget(he),l.render(n,ye)}let L0=0,Rn=!1;Ge.draws&&(e.addEventListener("webglcontextlost",le=>{le.preventDefault(),L0++,Rn=!0,a0++,T0=!1,clearTimeout(ln)}),e.addEventListener("webglcontextrestored",async()=>{const le=L0;try{const[he,xe,je]=await Promise.all([gi(v,203909,!0),Js(!1),Z1()]);if(le!==L0)return;he.draws.forEach(([,Pe],Ye)=>{u0(Pe),j0[Ye].geometry=Pe});for(const Pe of In){const Ye=Pe.build();u0(Ye),Pe.mesh.geometry=Ye}Te.restore(),W.release(),P.lightField.value=null,_=$=null,Ge.draws=he.draws,rn(xe,je),I0=a0=0,Ln.clear(),z=L=!0,Rn=!1}catch(he){if(le!==L0)return;console.error("Graphics recovery failed",he);const xe=document.getElementById("fail");xe&&(xe.hidden=!1,xe.textContent="Graphics unavailable. Reload to reconnect.")}}));function oi(){if(!Rn){cn=!0,a0++,T0=!1,clearTimeout(ln),I0>0&&(ln=setTimeout(()=>{cn&&!Rn&&Ue(0,!0).catch(le=>{le.name!=="AbortError"&&console.warn("Could not park materials.",le.message)})},3e3)),W.release(),r=0,P.bankMap.value=null,P.bankOn.value=0,P.mirror.value=null,P.reflectOn.value=0,ct==null||ct.trim(!0);for(const le of[h,d,c,w,k,M,A,T,E,ge])le.dispose();z=L=!0}}function ai(le,he,xe){var ya,wa,ka,Ma,za,Pa,Sa,Aa,ja,Ia,Ta,La,Fa,qa;if(Rn)return;cn&&(cn=!1,clearTimeout(ln),a0++,T0=!1),j>=3&&Me();const je=jt.step(o.pacingDt??he,!o.capture&&!!o.adaptive);je!==kt&&(kt=je,tt(!0));const Pe=s.position.z>180&&!o.metro?Fs(s.position):null;Pe!==It&&(It=Pe,L=!0);const Ye=s.position.x<(Qt?-22:-24)&&s.position.z>23&&s.position.z<180;Ye!==Qt&&(Qt=Ye,L=!0);const pt=P.feed.value,lt=z?1:1-Math.exp(-he*9);P.exportBus.value+=((((ya=xe.served)==null?void 0:ya.D)===!1?0:1)-P.exportBus.value)*lt,pt.x+=((((wa=xe.served)==null?void 0:wa.B)===!1?.035:1)-pt.x)*lt,pt.y+=((((ka=xe.served)==null?void 0:ka.C)===!1?.025:1)-pt.y)*lt,Ct.update(s.position,xe,he,z,o.night??0),Ct.revision!==wo&&(sn.needsUpdate=!0,wo=Ct.revision);const d0=o.rays!==!1&&o.tier>0;d0?($||Y(),_&&W.update(l,V.update(Ct,(Ma=o.body)==null?void 0:Ma.doors,_))):W.release();const Je=d0&&_;P.pathWeight.value=Je?z||o.capture?1:Math.min(1,P.pathWeight.value+he*3.6):0,P.contactWeight.value=o.contact===!1?0:P.pathWeight.value,$e.update((za=o.body)==null?void 0:za.bike),P.signCount.value=At?Yn.update(s.position,o.tier):0,Ee(s.position),s.updateMatrixWorld(),s.getWorldDirection(P.front.value),C.multiplyMatrices(s.matrixWorld,s.projectionMatrixInverse),z&&U.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),P.night.value=o.night??0,P.supply.value=o.supply??1,ct==null||ct.begin(j,le,{state:xe,copies:o.copies,licensed:o.licensed,posted:o.posted,bookings:o.bookings,cargo:o.cargo,lease:o.lease,exportMW:o.exportMW,arrayMW:o.arrayMW,punk:o.punk,net:o.net,rack:P.supply.value,night:P.night.value,fab:o.fab||{},supply:P.supply.value},l,s),P.rain.value=o.rain||0,P.shower.value=+!!o.shower,Tn.update(),P.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-P.night.value)*(1-.83*(o.cloud||0))),P.rotor.value=Kt.step(P.supply.value,he),P.shutterMix.value=z?0:dr(he),P.time.value=P.t.value=le,P.heat.value=Math.max(0,(xe.temp-90)/60),P.shed.value+=((o.dark??xe.dark)-P.shed.value)*(z?1:1-Math.exp(-he*2.4)),P.flicker.value=.981+.017*Math.sin(47*le)-.25*Math.pow(.5+.5*Math.sin(16.32*le),23)*P.shed.value,P.lamp.value=o.lamp&&!s.userData.monitor?1:0,P.contacts.value=((Sa=(Pa=o.body)==null?void 0:Pa.ripples)==null?void 0:Sa.data)??Z,P.wet.value=o.film??Math.min(1,o.wet*(1-.985*(o.summer||0))+P.rain.value),P.ev.value=o.ev+(s.userData.monitorEV||0)+.17*(o.summer||0),P.fog.value=o.fog+.71*P.rain.value,P.quality.value=o.tier,P.speed.value=o.motion??.5,P.focus.value=o.focus||6,P.edge.value=o.lens?1:0,P.splash.value=Math.max(0,1-Math.abs(le%23-8)*.5);const bt=o.sunset||0;Math.abs(I.y-(.41-bt*.115)/Math.hypot(.84,.41-bt*.115,.32))>.0018&&(I.set(-.84,.41-bt*.115,-.32).normalize(),L=!0),o1(le),a1(le,o),s1(o.metro,s.position),n1((Aa=o.body)==null?void 0:Aa.doors)&&(L=!0),i1(s),L&&pn(),Et.visible=!0,Zn(le,he,o,s.position),Qe.setFromProjectionMatrix(Tt.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),Fn(o.body,le,s,Qe.planes);const Ht=A2(s,Qe),s0=Ht??.009;P.mirrorY.value!==s0&&(P.mirrorY.value=s0,P.bankMap.value=null,P.reflectOn.value=0);const c1=hr(s)&&P.wet.value>.015&&s.position.y>s0&&s.position.y<5.6&&!(s.position.z>15&&s.position.y>3.2),va=o.reflect&&(Ht!==null||c1),ri=Ht===null?Cs(o.tier):o.tier===0&&!o.capture?2:1,l1=H&&o.reflect&&c1&&s.position.y>.009&&P.wet.value>.12&&L2(Qe,Ht)&&!(o.capture&&o.bank===!1);l1||(P.bankMap.value=null,r>0&&(r=o.reflect?r-1:0,r||c.dispose()));const So=l1&&(z||!P.bankMap.value||j%[6,3,2][o.tier]===0),ba=va&&(z||!P.reflectOn.value||So||j%ri===0);Te(o.body??null,!!o.third||!!s.userData.monitor,le,P.night.value,o.capture?null:Qe.planes,ba?s0:null),fn((ja=o.body)==null?void 0:ja.daily);const xa=zo.copy(s.position).addScaledVector(I,50).project(s);if(P.sunUV.value.set(.5+.5*xa.x,.5+.5*xa.y),P.flare.value=s.position.x<7.8&&P.front.value.dot(I)>.48?.087*P.sunlight.value.x/10.6:0,!o.reflect&&P.mirror.value&&(P.mirror.value=null,P.reflectOn.value=0,d.dispose()),ba){Te.beforeMirror(s.position,((Ia=o.body)==null?void 0:Ia.talking)>0?o.body.talking:null,Ht===null);const ui=P.bankMap.value;P.mirror.value=P.bankMap.value=null,P.reflectOn.value=0,oe.visible=!1;try{ga(s0,d,G),So&&ga(.009,c,a)}finally{P.eye.value=s.position,s.getWorldDirection(P.front.value),oe.visible=!0,Te.afterMirror()}P.mirror.value=d.texture,P.bankMap.value=So?c.texture:ui,So&&(r=90),P.reflectOn.value=1}else va||(P.reflectOn.value=0);P.bankOn.value=+l1;const ci=o.portrait!==!1&&(!!o.body||!!o.portrait)&&!((Ta=o.body)!=null&&Ta.bike)&&!((La=o.body)!=null&&La.daily)&&!s.userData.monitor,li=o.capture&&o.portraitActor&&!o.body?{talking:o.portraitActor}:o.body,fi=Te.eyeFocus(s,li,he,z,ci),Ao=o.portrait!==!1&&!s.userData.monitor&&((qa=(Fa=o.body)==null?void 0:Fa.daily)==null?void 0:qa.lensInfo)||fi,pi=o.capture&&!o.body&&o.fStop?Math.max(1,o.fStop):1.45;P.lensEye.value.set(Ao.metres,Ao.halfSpan,D2(s.projectionMatrix.elements[5],Ao.metres,pi)*h.height*Ao.strength,Math.min(15,h.height*.018)),Ot(s,!1),l.setRenderTarget(h),l.render(n,s),se(J,k),se(ie,M),se(ee,A),me.uniforms.old.value=T.texture,me.uniforms.dt.value=z?12:he,se(me,E),P.meter.value=E.texture,[E,T]=[T,E],P.lensEye.value.z>.01?(ge.setSize(Math.ceil(h.width/2),Math.ceil(h.height/2)),P.softScene.value=null,se(ke,ge),P.softScene.value=ge.texture):P.softScene.value=null,se(Le,null),ct==null||ct.trim(),U.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),z=!1,j++}tt(),l.setRenderTarget(h);const si=l.compileAsync(n,s);l.setRenderTarget(null);const ii=Promise.all([si,rt,p0]);return o.capture&&await Ut(),await v(),{cam:s,renderer:l,render:ai,resize:tt,quality:Ue,park:oi,get gi(){return B.meta},addDecals:ko,uniforms:P,resetMeter(){z=!0},triangles:j0.reduce((le,he)=>le+he.geometry.index.count/3,0)+In.reduce((le,{mesh:he})=>le+he.geometry.attributes.position.count/3,0)}}export{s3 as engine,Zl as preload};
