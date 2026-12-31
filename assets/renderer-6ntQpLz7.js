import{bK as g1,cy as Dn,s as kt,cx as i0,cp as ht,n as R1,as as Os,af as Hs,a7 as fo,b as Vo,U as q1,aH as Gs,cX as Qn,q as wt,bk as _s,bP as gn,t as De,cm as po,i as Ya,aC as Ws,bx as Za,aF as Ka,aa as Xs,ca as Z0,V as de,d0 as bn,bD as mt,d9 as Vn,cC as Qa,g as no,d1 as At,d5 as q0,cl as $e,aw as $0,C as it,ce as R0,d7 as W0,cU as Yt,a as _t,D as b0,r as $t,cA as qn,cd as D1,S as V1,M as Ke,ak as $s,ao as Lt,bt as so,cH as B1,ct as jt,cP as Ja,cr as Ys,cZ as Zs,cY as Zo,cO as Ks,cz as Ho,bF as x0,cf as Qs,bL as Js,cs as es,cu as ei,cL as Y0,a5 as C1,cM as ts,L as U1,d4 as ns,cn as ti,b$ as ni,P as da,m as b1,aj as ha,aJ as oi,F as ma,ay as ai,aE as si,H as ii,B as ri}from"./geometry-BZTEUwC5.js";import{W as ci,T as li}from"./webgl-D_avGAQ3.js";import{p as cn,t as x1,c as Ko,a as fi,g as Bo,l as pi,b as ui,i as va,f as di,d as E1,e as dn,r as os,m as as,s as ss,h as Io,j as hi,k as mi,n as Co,o as vi,q as gi,u as oo,v as bi,w as ga,x as xi,y as yi,z as wi,A as Wt,B as yt,C as ki,D as Mi,E as vn,F as ba,G as is,H as zi,I as Pi,J as Si,K as Xe,L as Ai,M as ji,N as Ti,O as Ii,P as Li,Q as Fi,R as Ni,S as Ri}from"./index-DcPfkYAt.js";import{m as uo,b as K0,r as X0,a as qi,c as xa,S as Di,w as Vi,g as Bi,p as Ci}from"./build-DDYSZ3oN.js";import{q as Uo,a as Ui,p as Ei,t as Oi,f as rs,s as cs,b as Hi,c as Gi}from"./club-_9e-kJFs.js";import{b as Lo,d as _i,l as ya,o as Wi,g as wa,r as ka,a as Xi,s as on}from"./runoff-DlkUYHkS.js";import{s as O1,p as $i,m as Yi,d as Zi,a as Ki,t as Qi,b as Ji}from"./supper-D_CdhdRb.js";const er=`// Updated only on a fixture hand-off or a moving leaf. Each pixel is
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
`;function tr(n){const t=new g1(-1,1,1,-1,0,1),a=new Dn;a.setAttribute("position",new kt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),a.setIndex([0,1,2,2,1,3]);const u=new i0(new Float32Array(96),1).setUsage(ht);a.setAttribute("fixture",u);const m=new R1(1,1,Os);m.compareFunction=Hs,m.minFilter=m.magFilter=fo;const g=new Vo(1,1,{depthTexture:m,format:Gs,type:q1}),c=m.clone();c.needsUpdate=!0,Object.assign(n,{byLamp:{value:c},tintedLeaf:{value:null},raySize:{value:160}});const e=new Qn,o=new wt({glslVersion:gn,uniforms:n,fragmentShader:er,depthFunc:_s,depthWrite:!0,depthTest:!0,vertexShader:`in float fixture;
  uniform highp sampler2D rayRows;
  uniform vec4 practical[96];
  flat out int slot;flat out vec2 meta;flat out vec3 origin;
  void main(){
   slot=int(fixture);
   origin=practical[slot].xyz;
   meta=texelFetch(rayRows,ivec2(slot,0),0).xy;
   vec2 xy=vec2(slot%12,slot/12)+(position.xy*.5+.5);
   gl_Position=vec4(xy/vec2(6.,4.)-1.,0.,1.);
  }`}),v=new De(a,o);v.frustumCulled=!1,e.add(v);const f=new Float32Array(n.rayRows.value.image.data.length);function x(r,y){const b=n.byLamp.value===c;if(!y&&!b)return;const l=n.rayRows.value.image.data;let s=0;for(let w=0;w<96;w++){let z=b;for(let M=4*w;M<l.length;M+=384)for(let A=M;A<M+4;A++)l[A]!==f[A]&&(z=!0,f[A]=l[A]);z&&(u.array[s++]=w)}if(!s)return;const i=n.lightField.value.image.width;n.raySize.value=i,g.setSize(12*(i+4),8*(i+4)),a.instanceCount=s,u.needsUpdate=!0;const p=r.autoClear,d=r.getRenderTarget();try{r.autoClear=!1,r.setRenderTarget(g),r.render(e,t),n.byLamp.value=g.depthTexture,n.tintedLeaf.value=g.texture}finally{r.autoClear=p,r.setRenderTarget(d)}}function h(){n.byLamp.value!==c&&(g.dispose(),n.byLamp.value=c,n.tintedLeaf.value=null)}return{update:x,release:h}}const nr="./",or="?b=d72fab12b8ae",an=96,Qo=8,ls=(n,t,a)=>Math.fround(n)+","+Math.fround(t)+","+Math.fround(a);function ar(n){const t=n.indexOf(10);if(t<1||t>32768)throw Error("Bad light field header");const{version:a,side:u,lamps:m}=JSON.parse(new TextDecoder().decode(n.subarray(0,t)));if(a!==1||!Number.isInteger(u)||u<16||u>512||!Array.isArray(m)||m.length>256||!m.length||n.length!==t+1+u*u*m.length)throw Error("Invalid light field");const g=new Map;for(const e of m){if(!Array.isArray(e)||e.length!==3||!e.every(o=>Number.isFinite(o)&&Number.isFinite(Math.fround(o))))throw Error("Invalid light origin");g.set(ls(...e),g.size)}if(g.size!==m.length)throw Error("Repeated light origin");const c=new Za(n.subarray(t+1),u,u,m.length);return c.format=Ka,c.minFilter=c.magFilter=Xs,c.needsUpdate=!0,{texture:c,keys:g}}async function sr(){if(!globalThis.DecompressionStream)return null;try{const n=await fetch(nr+"fast/traced.pack"+or,{priority:"low"});if(!n.ok)throw Error("Light field HTTP "+n.status);const t=n.body.pipeThrough(new DecompressionStream("gzip"));return ar(new Uint8Array(await new Response(t).arrayBuffer()))}catch(n){return console.warn("Using direct lighting without the static shadow field.",n.message),null}}function ir(n,t,a,u){const m=n.kind==="roller",g=n.kind==="bamboo",c=n.kind==="frosted",e=n.w*.5,o=m?x1(n,0,t):0,v=g?x1(n,1,t):c?e*t:0;a[u]=n.x+(n.axis==="z"?v:0),a[u+1]=n.y+(o+n.h)*.5,a[u+2]=n.z+(n.axis==="x"?v:0),a[u+3]=(n.axis==="x"?1:-1)*(n.kind==="gate"?.31:n.kind==="frosted"?.48:g?.93:1),a[u+4]=c?e*(1-t):e,a[u+5]=(n.h-o)*.5,a[u+6]=g||m||c?0:e*t,a[u+7]=0}function rr(){const n=new Float32Array(an*4*(1+Qo*2)),t=new po(n,an,1+Qo*2,Ya,Ws),a=new Float64Array(cn.length).fill(-1),u=new Float32Array(8),m=Array.from({length:an},()=>[]);let g=-1,c=null;function e(o,v,f){let x=g!==o.revision||c!==f;const h=v==null?void 0:v.list;for(let r=0;r<cn.length;r++){const y=h?h[r].f:cn[r].court?0:1;a[r]!==y&&(a[r]=y,x=!0)}if(!x)return!1;if(g!==o.revision||c!==f){c=f,g=o.revision;const r=o.positions;for(let y=0;y<an;y++){const b=y*4,l=r[b],s=r[b+1],i=r[b+2],p=m[y];n[b]=(f==null?void 0:f.get(ls(l,s,i)))??-1,p.length=0;for(let d=0;d<cn.length;d++){const w=cn[d],z=w.axis==="x",M=z?l-w.x:i-w.z,A=Math.max(0,Math.abs(z?i-w.z:l-w.x)-w.w*(w.kind==="bamboo"?1.5:.5)),I=Math.max(0,w.y-s,s-w.y-w.h);M*M+I*I+A*A<54.5&&p.push(d)}}}for(let r=0;r<an;r++){let y=0;for(const b of m[r]){const l=cn[b],s=a[b];if(s>=.999&&l.kind!=="roller"&&l.kind!=="bamboo")continue;if(y===Qo)break;ir(l,s,u,0);const i=4*(r+an*(1+2*y));for(let p=0;p<4;p++)n[i+p]=u[p],n[i+an*4+p]=u[4+p];y++}n[4*r+1]=y}return t.needsUpdate=!0,!0}return{data:t,update:e,candidates:m}}const cr=`// The direct renderer shares one radial depth cache across still scenery,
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
`;function lr(){const n=[];function t(c,e,o,v,f,x,h){const r=new mt(v,f,x).translate(c,e,o);r.setAttribute("part",new Vn(new Uint8Array(24).fill(h),1)),n.push(r)}t(0,0,.002,.071,.107,.005,0),t(0,.009,.009,.056,.061,.011,1),t(0,.009,.016,.049,.052,.004,2),t(0,-.035,.009,.054,.014,.009,3);for(const c of[-1,1])t(c*.029,.009,.012,.005,.018,.017,4);const a=new Dn().copy(uo(n)),u=new Float32Array(4*Ko),m=new Z0,g=new de;for(let c=0;c<Ko;c++)u.set(fi(c),4*c),m.expandByPoint(g.fromArray(u,4*c));return a.boundingBox=m.expandByVector(new de(.036,.054,.021)),a.boundingSphere=a.boundingBox.getBoundingSphere(new bn),a.setAttribute("socket",new i0(u,4)),a.instanceCount=Ko,a}function fr(n,t){const a=lr(),u=new wt({glslVersion:gn,uniforms:t,vertexShader:`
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
   }`}),m=new De(a,u);return m.name="Hall 4 · DANCO export array",m.matrixAutoUpdate=!1,m.visible=!1,n.add(m),m}const{sin:Ne,cos:Ee,PI:ln}=Math,ao=ln*2,m0=(...n)=>new de(...n),Ma={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],silk:[10,"ebcf99"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},pr=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function za(n,t,a=0){const u=n?.244*t:.042+.159*t;if(!n)return[u,.0028+.08*u,0];if(n<0)return[u,-.0028,0];const m=-.119*a,g=Bo.pivot[0]*.001,c=Bo.pivot[1]*.001,e=u-g,o=.0028+.08*u-c;return[g+Ee(m)*e-Ne(m)*o,c+Ne(m)*e+Ee(m)*o,0]}function ur(n,t){const a=[];let u=0;function m(s,i,p=1){a.push({name:s,mat:Ma[s]||X0[s],gain:p,g:i,o:{}})}function g(s,i,p,d,w,z,M,A=0,I=1){m(s,new At(1,14,9).scale(w,z,M).rotateZ(A).translate(i,p,d),I)}function c(s,i,p,d,w){m(s,new $e(p,d,w,32).translate(0,i,0))}function e(s,i,p,d,w=d){const z=m0(...i),M=m0(...p),A=M.clone().sub(z),I=z.add(M).multiplyScalar(.5),O=new $e(w,d,A.length(),8);O.applyQuaternion(new Yt().setFromUnitVectors(m0(0,1,0),A.normalize())),m(s,O.translate(I.x,I.y,I.z))}function o(s,i,p,d=11){const w=new R0(i.map(z=>m0(...z)));m(s,new W0(w,d,p,5))}function v(s,i,p,d){m(s,new q0(p,d,6,36).rotateX(ln/2).translate(0,i,0))}const{form:f,id:x}=t,h=f==="broth",r=f==="bread",y=x==="bun"||x==="rieu";if(n==="bowl"){m("porcelain",new Qa(pr.map(s=>new no(...s)),40),1.32),v("jade",.039,.109,.0032),v("rim",.05,.112,.0021),v("jade",-.045,.052,.0035);for(let s=0;s<22;s++){const i=s*ao/22;for(const p of[-1,1]){const d=new At(1,6,4).scale(.004,.014,.0015);d.rotateZ(.5*p).rotateX(.31).translate(.0055*p,.016,.104).rotateY(i),m(s%3?"jade":"rim",d)}}if(c(h?y?"chilli":"soup":"milk",.024,.101,.096,.014),h)for(let s=0;s<19;s++){const i=[];for(let p=0;p<=10;p++){const d=.04+.017*Ne(p*.85+s*.49),w=p*.57+s*.78;i.push([Ee(w)*d+.011*Ee(s),.032+.005*Ne(p+s),Ne(w)*d+.019*Ne(s)])}o("milk",i,.002,24)}else{for(let s=0;s<80;s++){const i=s*2.399,p=.081*Math.sqrt(s/80);g(x==="xoi"&&s%3?"yellow":"milk",Ne(i)*p,.034+.009*Ee(p*14),p*Ee(i),.009,.004,.005,Ne(s))}x!=="xoi"&&(g("porcelain",.038,.046,-.014,.047,.009,.049),g("yellow",.04,.053,-.017,.02,.013,.019))}if(x==="pho"||x==="bun"){for(let s=0;s<5;s++){const i=s*.453-.36,p=s*2.71,d=(A,I,O)=>{const U=.0045*Ne(A*190+p)+.0019*Ee(O*307+p);return m0(A,.038+.0015*s+I+U+O*.32,.064+O).applyAxisAngle(m0(0,1,0),i-1.38)},w=new At(1,16,8).scale(.026,.0035,.013),z=w.attributes.position;for(let A=0;A<z.count;A++){const I=d(z.getX(A),z.getY(A),z.getZ(A));z.setXYZ(A,I.x,I.y,I.z)}w.computeVertexNormals(),m("brisket",w,.94+.09*(s%3));const M=[];for(let A=-6;A<=6;A++){const I=A/7;M.push(d(.026*I,.0013,.012*Math.sqrt(1-I*I)).toArray())}o("marrow",M,.00128,12)}for(let s=0;s<5;s++){const i=s*2.39;m("onion",new q0(.0055,.00115,5,14).rotateX(1.31+.39*Ee(i)).rotateZ(.19*Ne(i)).translate(.04*Ee(i),.041+.002*Ne(i),.04*Ne(i)))}for(let s=0;s<3;s++)m(s===1?"herb":"basil",new At(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(s*.84-.78).translate(.04,.04,-.029))}else for(let s=0;s<6;s++){const i=s*.43-.28;g(x==="ca"?"cut":x==="rieu"?"shrimp":x==="meal"||x==="xoi"?"mustard":"pork",-.049*Ee(i),.046,.06*Ne(i),.02,.007,.015,s*.52,1.23)}for(let s=0;s<26;s++){const i=s*13.21,p=.053+.03*Ne(s*4.33);g(s%7===0?"red":s%2?"cuke":"herb",p*Ee(i),(h?.038:.054)+.004*Ne(s*3.7),p*Ne(i),.003,.002,s%3?.005:.011,s*1.76)}if(h)for(let s=0;s<9;s++){const i=s*.31;g("chilli",Ee(i)*.082,.032,Ne(i)*.082,.005,.001,.005)}}else if(n==="sticks"){const s=h?2:1;for(let i=0;i<s;i++){const p=h?2*i-1:0;p>0&&(u=a.reduce((A,I)=>A+I.g.attributes.position.count,0));const d=A=>za(p,A),w=d(0),z=d(.831),M=d(1);e(h?"cardboard":"metal",w,z,.0022,.0042),e(h?"maroon":"brass",z,M,.0042,.0047),h&&e("rim",z,d(.867),.0046)}if(!h){e("metal",[.03,4e-4,0],za(0,0),.0033,.0022);const i=new At(1,24,12).scale(.024,.0012,.016),p=i.attributes.position;for(let d=0;d<p.count;d++){const w=p.getX(d),z=p.getZ(d);p.setY(d,p.getY(d)+.006*((w/.024)**2+(z/.016)**2))}i.rotateZ(-.147).translate(.009,-.001,0).computeVertexNormals(),m("metal",i)}}else if(n==="mouthful"){if(h)for(let s=0;s<6;s++)o(s%2?"milk":"silk",[[0,0,0],[0,-.08,0]],.0017,24);else g("milk",.006,.006,0,.017,.007,.013,-.147),g(x==="tam"?"pork":"yellow",.006,.013,0,.009,.005,.007,-.147);h||g("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(n==="cup"){c("mug",-.033,.044,.033,.087),v("rim",-.074,.032,.002),v("ivory",.009,.044,.0024);for(let s=0;s<26;s++){const i=s*ao/26;e("jade",[.033*Ne(i),-.066,.033*Ee(i)],[.044*Ne(i),.009,.044*Ee(i)],.0012)}v("metal",.075,.047,.002),m("jade",new $e(.047,.044,.065,36,1,!0).translate(0,.042,0)),v("ivory",.02,.045,.0015);for(let s=0;s<4;s++){const i=s*ln/2;e("metal",[.043*Ne(i),.01,.043*Ee(i)],[.047*Ne(i),.075,.047*Ee(i)],.001)}o("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(n==="liquid"){c(x==="lime"?"cuke":x,.035,.046,.043,.066),x==="coffee"&&v("cut",.063,.044,.002);for(let s=0;s<6;s++){const i=s*ao/6;m("ice",new mt(.018,.017,.019).rotateZ(.51*s).rotateX(i).translate(.026*Ee(i),.069,.026*Ne(i)))}x==="lime"&&g("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(n==="wrap"){if(r){g("crust",0,.014,-.109,.042,.027,.116,0,1.48),g("crust",0,-.023,-.107,.041,.018,.112,0,1.18),g("cut",0,-.011,-.108,.044,.007,.11);for(let p=0;p<5;p++){const d=-.021-.036*p;g("pork",.002,-.006,d,.044,.008,.021,.06*p),g("cuke",.017,.003,d,.028,.004,.024,-.18),g("shrimp",-.02,0,d,.023,.005,.019,.2),g("cut",.002,.037-.017*((p-2)/2)**2,d-.016,.029,.003,.006);for(const w of[-1,1])g("herb",w*.041,.004,d,.014,.004,.012,w*.53)}}else{g("milk",0,0,-.069,.027,.024,.075);for(let p=0;p<4;p++){const d=-.018-p*.029;g("shrimp",-.006,.012,d,.02,.013,.012),g("cuke",.016,-.006,d,.012,.015,.016),g("herb",.001,.001,d,.012,.023,.016)}}const s=r?.045:.029,i=r?.175:.116;m("paper",new $e(s+.002,s-.002,r?.112:.072,22,1,!0).rotateX(ln/2).translate(0,0,-i),.79),g("chalk",0,0,r?-.231:-.152,s*.96,s*.95,.007,0,.83);for(const[p,d,w]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])m(w,new $e(s+.0029,s+.0025,d,23,1,!0).rotateX(ln/2).translate(0,0,-i*p));for(let p=0;p<4;p++)for(const d of[-1,1]){const w=d*.54+p*.098;g("maroon",s*Ne(w),s*Ee(w),-i,.003,.002,.012,-w)}}else if(n==="quilt"){const s=new $0(1,1,48,44);m("maroon",s,1.52)}const b=K0({parts:a})[0][1];if(n==="mouthful"&&h&&(b.attributes.position.setUsage(ht),b.attributes.normal.setUsage(ht)),u){const{position:s,normal:i}=b.attributes;b.userData.pick={upper:u,xyz:s.array.slice(u*3),normals:i.array.slice(u*3)},s.setUsage(ht),i.setUsage(ht)}const l=b.attributes.params;for(let s=0;s<l.count;s++)l.setX(s,-3);if(n==="quilt"){const s=b.attributes.tint;for(let i=0;i<l.count;i++){const p=i%49,d=Math.floor(i/49),w=d===0||d===3||p===2||p===46,M=d===2&&p%3===1?[7,"b2754b"]:w?Ma.vermilion:X0.maroon,A=1.48+.11*Ee(p*ln/3)*Ee(d*ln/3)+.09*Ne(p*3.3+d*4.87),I=new it("#"+M[1]).multiplyScalar(A);s.setXYZ(i,I.r,I.g,I.b)}}for(const s of a)s.g.dispose();return b}function dr(n,t){if(n.userData.taken===t.taken)return;const{position:a}=n.attributes;if(!n.userData.tip){const m=n.userData.tip=[],g=t.form==="bread",c=g?.044:.028;for(let e=0;e<a.count;e++){const o=a.getZ(e),v=a.getX(e)/c,f=a.getY(e)/c,x=F0((o+(g?.108:.077))/(g?.101:.071));if(x<=0)continue;const h=1-.23*Math.min(1,v*v+.43*f*f);m.push(e,o,x*h)}}const u=n.userData.tip;for(let m=0;m<u.length;m+=3)a.setZ(u[m],u[m+1]-u[m+2]*t.taken);a.needsUpdate=!0,n.computeVertexNormals(),n.userData.taken=t.taken}function hr(n,t){const{position:a,normal:u}=n.attributes,{upper:m,xyz:g,normals:c}=n.userData.pick;if(n.userData.opening===t)return;n.userData.opening=t;const e=-.119*t,o=Ee(e),v=Ne(e),f=Bo.pivot[0]*.001,x=Bo.pivot[1]*.001;for(let h=0;h<g.length;h+=3){const r=m+h/3,y=g[h]-f,b=g[h+1]-x;a.setXY(r,f+o*y-v*b,x+v*y+o*b),u.setXY(r,o*c[h]-v*c[h+1],v*c[h]+o*c[h+1])}a.needsUpdate=u.needsUpdate=!0}function mr(n,t){var y;const{position:a}=n.attributes,{t:u,fall:m,swallow:g,lipDelta:c}=t,e=Math.max(0,m.y-.028),o=(y=n.userData).pts??(y.pts=Array.from({length:25},()=>m0())),v=m0(),f=m0(),x=m0(),h=g>0,r=h?c.length():0;for(let b=0;b<6;b++){const l=b*2.373+(u>2.1?.86:0),s=(.078+.029*b)*(1-g),i=Math.min(s,e+.012),p=F0((e-s+.01)*23),d=(b-2.5)*.0022,w=F0(e*11),z=t.pickup;for(let M=0;M<=24;M++){const A=(M-3)/21,I=Math.abs(A)*(A<0?.1*(1-g):i),O=r>1e-7?Math.max(0,1-I/r):0,U=Math.max(0,I-r),k=i>.001?U/i:0,j=(1-p)*k*k,F=F0(k*4)*(.003+.006*p)*w,B=-m.x*j*.46+.018*k*p*Ne(8*u+l*.24),C=-m.z*j-.02*k*p*Ne(u*11+l*.165),T=c.x*O+d+B+F*Ne(12*k+l+3*u),N=c.y*O+.002-U,V=c.z*O+C+.0038*Math.tanh(21*A)+F*Ee(9*k-l+3*u),_=o[M].set(T,N,V);if(_.y+m.y<.073){const Y=Math.hypot(T+m.x,V+m.z),S=.074+.033*F0((_.y+m.y-.024)*20);Y>S&&(_.x=S*(T+m.x)/Y-m.x,_.z=S*(V+m.z)/Y-m.z)}}for(let M=0;M<=24;M++){v.copy(o[Math.min(M+1,24)]).sub(o[Math.max(0,M-1)]).normalize(),f.set(0,v.z,-v.y).normalize(),x.crossVectors(v,f);const A=.00152*z*(M===0||M===24?.42:1);for(let I=0;I<6;I++){const O=A*Ee(I*ao/5),U=A*Ne(I*ao/5),k=o[M];a.setXYZ(b*150+M*6+I,k.x+O*f.x+U*x.x,k.y+O*f.y+U*x.y,k.z+O*f.z+U*x.z)}}}a.needsUpdate=!0,n.computeVertexNormals()}function vr(n,t,a){const{position:u}=n.attributes;for(let m=0;m<u.count;m++){const g=m%49/48,c=1-Math.floor(m/49)/44,e=-.51+g*1.17,o=-.983+c*(1.067+t)+.01*Ee(22*g)-c*c*.093*F0((-e-.1)*5),v=.017*Ne(35*g-2*c)+.009*Ee(21*g+11*c)+.007*Ne(45*g+14*c),f=1-F0((Math.abs(e-.015)-.124)*3.78),x=.077*Math.exp(-((o+.817)**2)*112),h=.121*Math.exp(-((o+.406+.16*e)**2)*36),r=.034*F0((c-.89)*14),y=.034*Math.sin(2.75*a)*Math.max(0,o),l=-.071-.055*F0((-o-.35)*2.2)+f*(.289+h+x+y)+v+r-1.62*Math.max(0,-o-.934,-e-.416);u.setXYZ(m,e,l,o)}u.needsUpdate=!0,n.computeVertexNormals()}const F0=n=>Math.max(0,Math.min(1,n))**2*(3-2*Math.max(0,Math.min(1,n)));function gr(n,t){const a=new Map;let u;return function(g){if(u!==g){for(const c of a.values())n.remove(c),c.geometry.dispose();a.clear(),u=g}if(g)for(const[c,e]of Object.entries(g.tools)){let o=a.get(c);o||(o=new De(ur(c,g),t),o.name="Lan · "+c,o.matrixAutoUpdate=!1,o.frustumCulled=!1,n.add(o),a.set(c,o)),c==="quilt"&&vr(o.geometry,g.pull,g.t),c==="wrap"&&dr(o.geometry,g),c==="sticks"&&g.form==="broth"&&hr(o.geometry,g.open),o.visible=c!=="mouthful"||g.swallow<.999,c==="mouthful"&&g.form==="broth"&&(o.visible=g.pickup>.001,o.visible&&mr(o.geometry,g)),o.matrix.copy(e),o.matrixWorldNeedsUpdate=!0}}}function br(n){const t=n.filter(o=>o[0]==="skyLamp").map(([,o,v,f,x])=>new _t(o,v,f,x)),a=Array.from({length:10},()=>new _t),u=new Float32Array(a.length),{sin:m,cos:g}=Math;function c(o,v,f,x,h,r,y){if(y>=u[v-1])return;let b=v-1;for(;b>o&&y<u[b-1];)a[b].copy(a[b-1]),u[b]=u[b-1],b--;u[b]=y,a[b].set(f,x,h,r)}function e(o){if(!(o!=null&&o.sky)||o.y<10){if(a[0].w!==0)for(const h of a)h.set(0,0,0,0);return}u.fill(1/0);const v=-m(o.yaw),f=-g(o.yaw);for(const h of t){const r=h.x-o.x-4*v,y=h.z-o.z-4*f;c(0,4,h.x,h.y,h.z,h.w,r*r+y*y)}const x=o.pedal?.86:.59;a[4].set(o.x+v*x,o.y+(o.pedal?.765:.986),o.z+f*x,10+o.yaw+o.bar),u[4]=0;for(const h of o.traffic){if(!h.visible)continue;const r=h.x-o.x,y=h.z-o.z,b=r*v+y*f;if(b<-6)continue;const l=h.yaw+h.bar;c(5,10,h.x-.645*m(l),h.y+.94,h.z-.645*g(l),(h.electric?10:-10)+l,r*r+y*y+Math.max(0,-b)*16)}for(let h=0;h<a.length;h++)u[h]===1/0&&a[h].set(0,0,0,0)}return{data:a,update:e}}const xr={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},yr=n=>n>=288?4:0,fs=n=>n==="nine-court"?"maze":n.startsWith("ident-")?n.slice(6):null;function wr(n,t=4){const a=[],u=new Float32Array(t*4),m=new Float32Array(t*4),g=new Float32Array(t*4);for(const[v,f,x,h,r=0]of n){const y=v.startsWith("skyway-")&&v.endsWith("-bay"),b=y?[.51,.84,1]:xr[fs(v)];if(!b||!(x>0&&h>0))continue;const[l,s,i]=f,p=Math.sin(r),d=Math.cos(r),w=a.find(A=>!A.both&&A.rgb===b&&A.w===x&&A.h===h&&A.nx*p+A.nz*d<-.999&&Math.hypot(A.x-l,A.y-s,A.z-i)<.24);if(w){w.both=!0,w.x=.5*(l+w.x),w.y=.5*(s+w.y),w.z=.5*(i+w.z);continue}const z=Math.min(8.5,(y?9.8:3.05)*x*h),M=Math.min(6.4,2.05+1.6*Math.sqrt(x*h));a.push({x:l,y:s,z:i,w:x,h,nx:p,nz:d,rgb:b,power:z,invReach:1/(M*M),both:!1})}const c=new Int32Array(t+1),e=new Float64Array(t+1);function o(v,f){if(!t)return 0;const x=f===0?Math.min(3,t):t;e.fill(196);for(let y=0;y<a.length;y++){const b=a[y],l=(b.x-v.x)**2+(b.y-v.y)**2+(b.z-v.z)**2;if(l>=e[x])continue;let s=x;for(;s&&e[s-1]>l;)e[s]=e[s-1],c[s]=c[s-1],s--;e[s]=l,c[s]=y}let h=0;const r=Math.sqrt(e[x]);for(;h<x&&e[h]<e[x];h++){const y=a[c[h]],b=h*4,l=Math.min(1,(r-Math.sqrt(e[h]))/1.9),s=y.power*l*l*(3-2*l);u[b]=y.x,u[b+1]=y.y,u[b+2]=y.z,u[b+3]=y.invReach,m[b]=y.nx,m[b+1]=y.nz,m[b+2]=(y.both?-.5:.5)*y.w,m[b+3]=.5*y.h,g[b]=y.rgb[0]*s,g[b+1]=y.rgb[1]*s,g[b+2]=y.rgb[2]*s,g[b+3]=.13+.305*y.w*y.h}return h}return{centers:u,panels:m,watts:g,update:o}}const zn=2*Math.PI,T0=(n,t,a)=>new de(n,t,a),y1=(n,t,a,u)=>T0(n.x+t,n.y+a,n.z+u),Pt=(n,t,a,u)=>y1(n,a*Math.cos(t),u,a*Math.sin(t)),kr=[["Hẻm 12",.402,[[18.971,7.781,.87],[19.442,2.518,3.16],[15.034,7.331,2.28],[14.809,-3.758,3.21],[14.749,-12.09,2.97],[19.017,-13.68,2.81],[15.543,-10.91,2.31]]],...Ui.map(([n,t,a,u],m)=>[a>0?"Cát Lái · bờ sông":"Biên Hòa",u,Ei[m].map(([g,c])=>[n+a*Oi,t+g,c-rs.ground-cs])])];function Mr(n,t){const[,a,u]=n,m=[],g=[],c=[],e=[],o=s=>Math.round(127*Math.min(1,Math.max(-1,s)));function v(s,i,p,d,w,z){m.push(s.x,s.y,s.z),g.push(o(i.x),o(i.y),o(i.z)),c.push(o(p),o(d),o(w),o(z))}const f=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,x=()=>f()-.5;let h=0;function r(s,i,p){let d=T0(1,0,0);for(let w=0;w<s.length;w++){const z=s[Math.min(w+1,s.length-1)].clone().sub(s[Math.max(0,w-1)]).normalize();Math.abs(z.dot(d))>.99&&(d=T0(0,0,1));const M=z.clone().cross(d).normalize();d=M.clone().cross(z).normalize();for(let A=0;A<p;A++){const I=zn*A/p,O=d.clone().multiplyScalar(Math.cos(I)).addScaledVector(M,Math.sin(I)),U=i[w]*(1+.054*Math.cos(5*I+w*.31)+.066*h*Math.sin(3*I+w*.65)),k=s[w].clone().addScaledVector(O,U),j=m.length/3;if(v(k,O,Math.sin(I),Math.cos(I),-.68-.32*h,Math.min(.87,.26+(k.y-a)*.61)),w){const F=A+1===p?j+1-p:j+1;e.push(j-p,F-p,j,F-p,F,j)}}}}function y(s,i){const p=T0(0,1,0),d=12,w=Math.min(.37+.093*h,Math.abs(s.x+13.59)-.058);for(let z=0;z<d;z++){const M=i+z*zn/d,A=M+zn/d,I=Pt(T0(0,0,0),(M+A)*.5,1,0),O=m.length/3;v(y1(s,0,.035,0),p,0,0,-.21,.24),v(Pt(s,M,w-.036,.014),p,0,0,-.21,.82),v(Pt(s,A,w-.036,.014),p,0,0,-.21,.82),e.push(O,O+1,O+2);const U=.78+.19*Math.cos(z*7.79+h),k=.041+.013*Math.sin(M*7+.7);for(const j of[M+.009,A-.009]){const F=m.length/3;if(v(Pt(s,j,w-.061,.006),I.clone().negate(),0,0,-.45,.31),v(Pt(s,j,w-.054,k),p,0,0,-.45,U),v(Pt(s,j,w-.007,k+.007),p,0,0,-.45,U),v(Pt(s,j,w,.002),I,0,0,-.45,.32),j>M+.02)for(let B=F;B<F+3;B++)e.push(B-4,B,B+1,B+1,B-3,B-4)}}}function b(s,i,p,d,w,z){const M=Math.cos(i),A=Math.sin(i),I=m.length/3,O=p*(.17+.12*f()),U=x()*.86,k=T0(-d*M,1,-d*A).normalize(),j=T0(-A,0,M);v(s,k,0,0,w,z*.61);for(let F=-1;F<=1;F++){const B=Pt(s,i,p*(.47+.11*x()),p*(.49*d+.16)+O*(F*U+.21*Math.abs(F))),C=k.clone().addScaledVector(j,-U-.51*F).normalize();v(B.addScaledVector(j,O*F),C,F,.48,w,z)}v(Pt(s,i,p,p*d),k.addScaledVector(T0(M,0,A),.53).normalize(),0,1,w,z),e.push(I,I+1,I+2,I+1,I+4,I+2,I,I+2,I+3,I+2,I+4,I+3)}for(const[s,i,p]of u){const d=a>0,w=a<0;h=.5+.5*Math.sin(s*10.71+i*(w?2.82:0));const z=d?.031+h*.023:w?.116+h*.092:.143+h*.071,M=d?.64:w?2.14:2.23,A=T0(s,w?a+rs.ground+cs-.018:a,i),I=zn*f(),O=d?s>17?-.23:.23:w?s>0?-.46:.46:-.3,U=w?.55*x():d?.21*x():.6,k=[0,.064,.32,.56,.77,1].map(F=>y1(A,F*O+z*.23*x(),F*p,F*U+z*.23*x()));if(!w&&!d&&(k[1].x+=z*.33*Math.sin(I),k[2].z+=z*.36*Math.cos(I),y(A,I)),k.push(Pt(k[5],I,M*.144,.33*M)),r(k,[1.58,1.17,1,.92,.85,.79,.017].map(F=>z*F),d?6:10),!d)for(let F=0;F<5;F++){const B=F*2.4+I,C=z*(2.13+f());r([k[1],Pt(A,B,z*1.38,.069),Pt(A,B+.28,C*.83,.037),Pt(A,B+.31,C,-.016)],[z*.49,z*.46,z*.18,.006],5)}if(!d&&!w)for(let F=0;F<15;F++){const B=Pt(A,zn*f(),z*1.29+f()*.125,.024);for(let C=0;C<6;C++)b(B,zn*f(),.039+.11*f(),.13+1.4*f(),.55*f(),.49)}const j=d?6:9;for(let F=0;F<j;F++){const B=F/(j-1),C=2+3.44*B,T=k[Math.floor(C)].clone().lerp(k[Math.ceil(C)],C%1),N=I+F*2.39996+x()*.67,V=Math.sin(N+I*.53+i*.81),_=M*(.5+.47*f())*(1-.39*B)*(1+.29*V),Y=(Z,P,R,H)=>{const K=Pt(Z,P,R,H);if(w){const te=Math.sign(s),q=(K.x-s)*te;q>.12&&(K.x=s+te*(.12+.17*Math.tanh((q-.12)/.17)))}return K},S=Y(T,N+x()*.86,_*.38,p*(.134+.092*x())),D=d?.39:Math.max(.33,2.14-S.y)+f()*.59+.24*V,$=Y(S,N,_*.34,D),G=S.clone().lerp(T,.28),W=S.clone().lerp($,.24);r([T,G,W,$],[z*.49,z*.34,z*.255,z*.135],d?4:6);for(const Z of[-1,1]){const P=N+Z*(.51+f()*.72),R=Y($,P,_*(.47+.17*Z*V),M*(.11+.32*f()));r([$,R],[z*.166,z*.067],4);const H=d?3:4,K=f()*.77+.14;for(let te=0;te<H;te++){const q=$.clone().lerp(R,(te+1)/H),L=P+te*2.4+x(),X=Y(q,L,M*(.13+.25*f()),M*(.04+.39*x()));r([q,X],[z*.061,.003],3);const E=d?7:14;for(let Q=0;Q<E;Q++){const ie=(Q+.14)/E,oe=q.clone().lerp(X,ie),ne=L+(Q%2?1:-1)*(1.68-ie*.95+x()*.86),J=(d?.228:w?.425:.363)*(.46+.92*f())*(1+.135*V);b(oe,ne,J,x()*.96-.33*ie,K+x()*.26,.53+.23*B+.24*ie)}}}}}const l=new $t;return l.setAttribute("position",new kt(m,3)),l.setAttribute("normal",new qn(g,3,!0)),l.setAttribute("profile",new qn(c,4,!0)),l.setIndex(e),l.computeBoundingBox(),l.computeBoundingSphere(),l}function zr(n,t,a){const u=new wt({glslVersion:gn,uniforms:t,side:b0,vertexShader:`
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
  ${Uo}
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
  }`}),m=a.filter(g=>g[0]==="canopy").map(g=>g.slice(1));for(const[g,c]of[["Cát Lái",0,m],...kr].entries()){if(!c[2].length)continue;const e=new De(Mr(c,9087+g*17),u);e.name="Canopy · "+c[0],n.add(e)}}function Pr(){if(typeof document>"u")return null;const n=document.createElement("canvas");n.width=512,n.height=1536;const t=n.getContext("2d"),a=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[m,g]of a.entries())t.save(),t.translate(0,m*128),t.fillStyle=["#320f10","#042025","#041824","#211010"][m%4],t.fillRect(0,0,512,128),t.strokeStyle=t.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][m%4],t.lineWidth=4,t.strokeRect(5,6,502,116),t.font="800 76px Arial",t.textAlign="center",t.fillText(g,256,92,458),t.restore();const u=new D1(n);return u.anisotropy=4,u.colorSpace=V1,u}function Sr(n,t,a){zr(n,t,a);const u=[],m=[];let g=47178;const c=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,e=(b,l,s,i,p,d,w,z=c())=>{u.push(b,l,s,z),m.push(i,p,d,w)};function o(b,l,s,i,p){const d=c();e(b,l+.17,s,i+.14,.34,p+.14,1,d),e(b+i*.24,l+.94,s-.48,i*.31,1.56,p*.44,1,d);for(let w=0;w<2;w++)e(b-i*.28,l+.83,s+.59-w*1.42,1.06,1.21,1.07,2),e(b-i*.28,l+1.45,s+.59-w*1.42,1.12,.087,1.13,1,d);if(d>.31){const w=b+i*.3,z=s-.8,M=2+4.3*d;e(w,l+M*.5+1.68,z,.089,M,.089,1),e(w+.06,l+M+1.42,z,1.53,.132,.11,1),e(w,l+M+1.75,z,.149,.21,.151,3,d)}d>.45&&(e(b,l+.668,s+p*.46,i*.76,.83,.39,4,d),e(b,l+.668,s-p*.46,i*.79,.83,.39,4,d))}function v(b,l,s,i){o(b,l,s,6.85,6.34);const p=i>=40,d=p?b>0?-1:1:s>0?-1:1,w=p?3.43:3.165,z=c();function M(I,O,U,k,j,F,B=1,C=z){const T=(w+U)*d;p?e(b+T,O,s-I*d,F,j,k,B,C):e(b+I*d,O,s+T,k,j,F,B,C)}e(b,l*.5,s,6.91,l,6.38,6,z);for(const I of[-1,1])M(2.98*I,l*.5,.32,.14,l,.15,2),M(3.04*I,l*.5,.18,.29,l,.34);const A=Math.min(7,Math.floor((l-.45)/2.781));for(let I=0;I<A;I++){const O=l-.91-I*2.781,U=c();if(M(0,O,.24,5.99,1.64,.22,7,U),M(0,O+.86,.39,6.1,.137,.82,1),U>.33){M(0,O-.57,.86,5.96,.116,.67,1),M(0,O-.13,1.14,5.91,.82,.035,8,U),M(0,O+.294,1.14,5.91,.057,.066);for(let k=-1;k<=1;k++)M(2.91*k,O-.13,1.14,.059,.87,.062);U>.61&&M(1.67,O-.18,1.18,1.25,.74,.08,4)}U<.48&&M(U<.25?1.67:-1.86,O+.23,.62,1.07,.61,.534,9,U),U>.69&&I>0&&M(-.94,O+.73,.75,3.59,.25,1.29,10,U)}if(i%4===1||i%7===2){const I=l<=24||z>.61,O=I?l+1.32:l-3.72,U=I?.3:1.43;for(const k of[-2.13,2.13])M(k,O-.35,U,.115,2.46,.17,1);M(0,O,U+.18,5.62,1.405,.24,11,((i*5+3)%12+.5)/12)}}let f=0;for(const[b,l,s,i]of a)b==="rimRoof"&&v(l,s,i,f++);function x(b,l,s,i,p,d=!1){const w=c(),z=p>39;if(e(b,p*.5-3,l,s,p+6,i,0,w),z||d){if(e(b+s*.37,p*.51,l,s*.35,p*1.05,i*.49,1,w),e(b,p+1.8,l,s*.86,3.96,i*.81,0,w),e(b,p+3.9,l,s*.9,.23,i*.84,w>.52?5:1,w),w>.46)for(const M of[-1,1])e(b+M*s*.415,p*.51,l-i*.505,.34,p*1.021,.39,1,w),e(b+M*s*.44,p*.51,l+i*.505,.39,p*1.021,.39,1,w);if(d){for(let M=0;M<3;M++){const A=.68-M*.16;e(b,p+7+M*5.99,l,s*A,6,i*A,0,w),e(b,p+10+M*5.99,l,s*A+.24,.25,i*A+.24,5,w)}e(b,p+27,l,.32,10,.32,1,w),e(b,p+32.3,l,.37,.46,.37,3,w)}else o(b,p+4,l,s*.78,i*.74)}else o(b,p,l,s,i)}for(let b=-10;b<=12;b++)for(let l=-10;l<=10;l++){const s=10.65*b+1.6*(c()-.5),i=10.65*l+1.7*(c()-.5);if(s>-81&&s<89&&i>-59&&i<60)continue;const p=Math.max(Math.abs(s-6)*.77,Math.abs(i)),d=p>79,w=d&&(b===2&&l===8||b===-10&&l===1||b===-1&&l===-9||b===9&&l===-8);if(!w&&d&&c()<.49)continue;const z=w?65:Math.floor((d?13:4)+(d?10:11)*c()**1.5)*2.81;x(s,i,6.2+3.7*c(),6.7+3.3*c(),z,w)}const h=new Dn().copy(new mt);h.setAttribute("block",new i0(new Float32Array(u),4)),h.setAttribute("span",new i0(new Float32Array(m),4)),h.instanceCount=u.length/4;const r=new wt({glslVersion:gn,uniforms:{...t,roofPrint:{value:Pr()}},vertexShader:`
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
   }`}),y=new De(h,r);return y.name="Saigon · Distant wards",y.frustumCulled=!1,y.renderOrder=2,n.add(y),y}const{sin:Pn,cos:wo,hypot:Ar}=Math,ps=[7,"e3ba88"],Pa=[9,"fff2dd"],jr=[12,"142326"],Jo=[12,"ec4533"],Sa=[[7,"326669"],[7,"953832"],[7,"c6954a"],ps,[7,"344464"]];function Tr(){const t=new Float32Array(98304),a=new Int8Array(4*32768),u=new Uint8Array(4*32768),m=new Int8Array(4*32768),g=new it,c=new mt,e=new Map,o=new Ke,v=new $s,f=new de(0,1,0),x=new de,h=new Yt,r=new de,y=new de,b=new de,l=new de;let s=0;const i=k=>Math.round(255*Math.sqrt(Math.min(1,k/1.125)));function p(k,j,F,B,C,T,N,V){const[_,Y,S=0]=typeof j=="string"?X0[j]:j;g.set("#"+Y);const D=i(g.r),$=i(g.g),G=i(g.b);o.compose(b.set(F,B,C),h,l.set(T,N,V)),v.getNormalMatrix(o);const{position:W,normal:Z}=k.attributes;if(s+k.index.count>32768)throw Error("Alley detail exceeds geometry budget");for(const P of k.index.array){r.fromBufferAttribute(W,P).applyMatrix4(o),y.fromBufferAttribute(Z,P).applyNormalMatrix(v);const R=4*s;t[s*3]=r.x,t[s*3+1]=r.y,t[s*3+2]=r.z,a[R]=Math.round(127*y.x),a[R+1]=Math.round(127*y.y),a[R+2]=Math.round(127*y.z),u[R]=D,u[R+1]=$,u[R+2]=G,u[R+3]=_,m[R]=m[R+1]=m[R+3]=-1,m[R+2]=Math.round(100*S),s++}}function d(k,j,F,B,C,T,N,V=0){h.setFromAxisAngle(x.set(1,0,0),V),p(c,k,j,F,B,C,T,N)}function w(k,[j,F,B],[C,T,N],V,_=8,Y=1){const S=_+":"+Y;e.has(S)||e.set(S,new $e(Y,1,1,_)),x.set(C-j,T-F,N-B);const D=x.length();h.setFromUnitVectors(f,x.normalize()),p(e.get(S),k,(C+j)/2,(T+F)/2,(N+B)/2,V,D,V)}const z=(k,j,F,B,C,T,N,V)=>w(k,[j,F,B],[j,F+T,B],C,N,V);function M(k,j,F,B,C){const T=(N,V,_,Y,S=18)=>w(N,[k+V,j,F],[k+V+Y,j,F],B*_,S);T("black",0,1,.012),T("brass",.011,.93,.005),T(Pa,.015,.84,.003);for(let N=-6;N<=6;N++){const V=N*.36;d(N>4?Jo:jr,k+.019,j+.7*B*wo(V),F+.7*B*Pn(V),.003,B*(N%2?.148:.225),B*.047,V)}d(Jo,k+.022,j+B*.25*wo(C),F+B*.25*Pn(C),.004,B*.8,B*.061,C),T("black",.02,.097,.006,8)}for(let k=0;k<4;k++){const j=-13.622+8.847*k,F=15.295;d("rust",F-.091,1.903,j,.214,.022,.378),d("black",F,1.692,j,.009,.335,.276),d(k%2?"cream":"bluePaint",F+.006,1.692,j,.009,.324,.264),M(F+.01,1.736,j,.096,[.45,-1.27,1.52,-.52][k]),d("black",F+.012,1.588,j,.008,.064,.191);for(let B=-2;B<=2;B++)d(B===2?Jo:"ivory",F+.017,1.588,j+.032*B,.004,.038,.023),d("black",F+.02,1.59+.006*Pn(B*4+k),j+.032*B,.003,.005,.014);for(const B of[-1,1])w("metal",[F-.019,1.522,j+B*.142],[F-.019,1.599,j+B*.142],.013),d("metal",F+.003,1.47,j+B*.079,.011,.036,.077),w("black",[F-.087,1.416,j+B*.051],[F-.087,1.365,j+B*.051],.026,6),w(B===1?"copper":"rubber",[F-.087,1.371,j+B*.051],[F-.165,1.26,j+B*.038],.011,5);z("metal",15.097,1.236,j,.1,.037,10),z("metal",15.097,1.986,j,.1,.037,10)}for(const k of[-12.29,-6.3,-1.127,4.186,13.033]){w("metal",[15.683,2.742,k-1.698],[15.683,2.742,k+1.698],.021,8);for(let F=-5;F<=5;F++){const B=k+.306*F,C=(F+5)%3?"maroon":ps,T=.012*Pn(F+k);d(C,15.683+.018,2.673+T,B,.015,.16-2*T,.305);for(const N of[-1,1]){const V=.027+T,_=N*Math.atan2(V,.152),Y=Ar(.152,V);d(C,15.683+.018,2.595+T*2-V*.5,B+N*.076,.015,.075,Y,_),d("linen",15.683+.027,2.563+T*2-V*.5,B+N*.076,.004,.01,Y,_)}}}const A=1.2445,I=14.708,O=5.324;d("rubber",I,A+.014,O,.229,.028,.307),d("green",I,A+.049,O,.212,.049,.284),d("green",I,A+.133,O,.158,.174,.158),w("paint",[I-.083,A+.182,O],[I+.081,A+.182,O],.129,20),M(I+.08,A+.182,O,.12,-2.14),z("brass",I,A+.301,O,.03,.031),z("metal",I,A+.33,O,.084,.051,18,1.64),z("black",I,A+.38,O,.129,.002,18),z("metal",I,A+.382,O,.112,.001,18);for(let k=0;k<3;k++){const j=13.428+.206*k,F=14.708-.038*wo(k*2);z(Pa,F,A,j,.084,.013,12),z("cream",F,A+.013,j,.045,.077,12,.91),z("oil",F,A+.09,j,.037,.02,12),z("metal",F,A+.11,j,.065,.006,14),z(k===2?"copper":"metal",F,A+.116,j,.048,.063,14),z("brass",F,A+.179,j,.054,.008,14),z("black",F,A+.187,j,.017,.014),d("metal",F+.066,A+.162,j,.048,.008,.022)}for(const k of[-1,1]){for(let j=0;j<5;j++){const F=-1.127+k*(.789+.024*Pn(9*j)),B=14.681+.011*wo(j);d(Sa[j],B,A+.03+.06*j,F,.283,.06,.522),d("navy",B+.141,A+.032+.06*j,F,.004,.009,.479),d("linen",B+.145,A+.03+.06*j,F+.138*k,.005,.06,.033)}for(let j=0;j<3;j++){const F=14.695+.041*Pn(j*4),B=-1.127+k*(.114+j*.134);z("wood",F,A,B,.027,.181,8),z(Sa[k+1+j],F,A+.006,B,.056,.129+.017*j,10,.74)}}for(const[k,j]of[[-10,"bluePaint"],[0,"maroon"],[10,"cream"]]){const F=k+2.216;d("rust",19.973,1.745,F,.064,.473,.358),d("black",19.929,1.746,F,.047,.443,.324),d(j,19.891,1.746,F,.046,.438,.307),d("metal",19.911,1.989,F,.18,.022,.389),d("black",19.863,1.851,F,.014,.141,.256);for(let B=-2;B<=2;B++)d("metal",19.854,1.851+.026*B,F,.008,.009,.216);for(let B=0;B<3;B++){const C=1.705-.067*B;w("brass",[19.872,C,F-.092],[19.847,C,F-.092],.026,6),w("ivory",[19.848,C,F-.092],[19.838,C,F-.092],.017,6),d("midnight",19.861,C,F+.035,.018,.052,.179),d("paper",19.851,C,F+.035,.005,.04,.161),d("black",19.847,C,F+.051-.006*B,.004,.006,.087+.019*B)}w("metal",[19.959,1.992,F],[19.959,2.644,F],.018,6),w("metal",[19.959,2.635,F],[19.959,2.719,F-.078],.018,6),w("metal",[19.959,2.714,F-.069],[19.959,2.714,F-.38],.018,6);for(const B of[2.123,2.526])d("rust",19.973,B,F,.079,.03,.061)}const U=new $t;return U.setAttribute("position",new Lt(t.slice(0,3*s),3)),U.setAttribute("normal",new Lt(a.slice(0,4*s),4,!0)),U.setAttribute("tint",new Lt(u.slice(0,4*s),4)),U.setAttribute("params",new Lt(m.slice(0,4*s),4)),U.computeBoundingBox(),U.computeBoundingSphere(),U}function Ir(){const n=[],t=[],a=[],u=[];let m=1,g=0,c=0;const e=new Map;function o(l,s,i,p,d,w,z){let M=e.get(l);M||(M=new it("#"+l).toArray().map(U=>Math.round(255*Math.sqrt(U/1.125))),e.set(l,M));const A=new de(...d).sub(new de(...p)),I=new de(...z).sub(new de(...p)),O=A.cross(I).normalize().multiplyScalar(127);for(const[U,k,j]of[p,d,w,p,w,z])n.push(g+m*U,k,c+m*j),t.push(Math.round(m*O.x),Math.round(O.y),Math.round(m*O.z),0),a.push(...M,i>.4?11:9),u.push(-1,-s,Math.round(i*100),-1)}const v="242d36",f="98a4ae",x="070c11",h="e2d7bc";function r(l,s,i,p,d,w,z=4,M=.13){const A=s-d/2,I=s+d/2,O=i-w/2,U=i+w/2;o(l,z,M,[A,O,p],[I,O,p],[I,U,p],[A,U,p])}function y(l,s,i){const p=(s+(i-1)*.5-6.5)*.032,d=.313+l*.032,w=.0158*i-.002,z=.013,M=l===0&&s===0?.826:.819,A=l===0&&s===0?"ec6631":s===13&&l===2?"3f7a7c":l===3?"344451":"1c252d",I=[[-1,1],[1,1],[1,-1],[-1,-1]],O=I.map(([k,j])=>[p+k*(w-.0025),M+.005,d+j*(z-.002)]),U=I.map(([k,j])=>[p+k*w,.8157,d+j*z]);o(A,4,.05,...O);for(let k=0;k<4;k++){const j=(k+1)%4;o(A,4,.05,U[k],U[j],O[j],O[k])}if(i===1){const k=M+.0052,j=p-.008,F=j+.004+s%3*.001;o(h,4,0,[j,k,d-.004],[F,k,d-.004],[F,k,d-.006],[j,k,d-.006])}}for(m of[1,-1]){c=10-m*3.937;for(g of[21.48,23.14,24.8,26.46]){for(let s=0;s<4;s++)for(let i=0;i<14;){const p=s===3&&i===4?6:1;y(s,i,p),i+=p}for(const s of[-1,1])r(v,s*.459,1.214,.012,.018,.55),r(f,s*.45,1.214,.013,.0016,.537,3,.78),r(v,0,1.214+s*.265,.012,.908,.019);r("111820",0,.933,.004,.722,.021);for(let s=0;s<40;s++)r("59616b",-.344+.008*s,.933,.0045,.002,.009,3,.62);for(let s=0;s<5;s++)r("77828b",.22+.027*s,.933,.0045,.015,.004,3,.6);const l=.592;for(const s of[-1,1]){r(v,l+s*.095,1.08,.137,.014,.558),r(f,l+s*.102,1.08,.1375,.002,.555,3,.72);for(const i of[.817,1.059,1.344])r(f,l+s*.095,i,.138,.008,.008,3,.79),r(x,l+s*.095,i,.1384,.004,.002)}r(x,l,1.304,.137,.159,.071);for(let s=0;s<13;s++)r(f,l-.07+s*.007,1.306,.138,.002,.045,3,.71);for(const s of[1.293,1.313])r(f,l+.047,s,.138,.046,.014,3,.75),r(x,l+.047,s,.139,.041,.01),r("bd6233",l+.047,s,.14,.034,.003);for(const s of[0,1]){const i=.952+s*.211,p=d=>[l+.0725*Math.cos(d*Math.PI/12),i+.0725*Math.sin(d*Math.PI/12),.161];for(let d=0;d<24;d+=2)o(x,6+s,.05,[l,i,.161],p(d),p(d+1),p(d+2))}}}const b=new $t;return b.setAttribute("position",new kt(n,3)),b.setAttribute("normal",new qn(t,4,!0)),b.setAttribute("tint",new Vn(a,4)),b.setAttribute("params",new qn(u,4)),b.computeBoundingBox(),b.computeBoundingSphere(),b}const Lr=`// Projected solid angle of the nearest display in each row. The partitions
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

`,Fr=`// Physical display overlay on existing program canvases. The dielectric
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
`,Nr={alloy:[11,"cad3c7",.69],ink:[9,"0e151b"],cable:[9,"168fbd"],shell:[12,"738a91",.32],fiber:[9,"fca43a"],cold:[12,"1b6683",.1]};function Rr([n,t,a=0,u=0]){return[...new it("#"+t).toArray().map(g=>Math.round(255*Math.sqrt(g/1.125))),n,Math.round(100*a),-1-u]}const qr=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"],Dr={a:[0,.04,.04,.008],g:[0,0,.04,.008],d:[0,-.04,.04,.008],b:[.02,.02,.008,.032],c:[.02,-.02,.008,.032],e:[-.02,-.02,.008,.032],f:[-.02,.02,.008,.032]};function Vr(){const t=new Float32Array(189e3),a=new Int8Array(4*63e3),u=new Uint8Array(4*63e3),m=new Int8Array(4*63e3),g={};let c=0,e=0,o=0,v=1;function f(l,s,i,p,d){const w=i[0]-s[0],z=i[1]-s[1],M=(i[2]-s[2])*v,A=p[0]-s[0],I=p[1]-s[1],O=(p[2]-s[2])*v,U=z*O-M*I,k=M*A-w*O,j=w*I-z*A,F=127/Math.sqrt(U*U+k*k+j*j),B=g[l]??(g[l]=Rr(Nr[l]||X0[l]));for(const C of[s,i,p,s,p,d]){const T=c*3,N=c++*4;t[T]=e+C[0],t[T+1]=C[1],t[T+2]=o+C[2]*v,a[N]=Math.round(U*F),a[N+1]=Math.round(k*F),a[N+2]=Math.round(j*F),u[N]=B[0],u[N+1]=B[1],u[N+2]=B[2],u[N+3]=B[3],m[N]=-1,m[N+1]=l==="alloy"?-3:l==="shell"?-4:l==="cable"||l==="fiber"?-5:-1,m[N+2]=B[4],m[N+3]=B[5]}}function x(l,s,i,p,d,w,z=0){const M=[s-d/2,i-w/2,p],A=[s+d/2,i-w/2,p],I=[A[0],i+w/2,p],O=[M[0],I[1],p];if(f(l,M,A,I,O),!z)return;const U=p-z,k=[M[0],M[1],U],j=[A[0],A[1],U],F=[I[0],I[1],U],B=[O[0],O[1],U];f(l,M,k,j,A),f(l,A,j,F,I),f(l,I,F,B,O),f(l,O,B,k,M)}function h(l,s,i,p,d,w){let z;for(let M=0;M<=6;M++){const A=Math.PI*M/6,I=Math.cos(A),O=Math.sin(A),U=[];for(let k=0;k<5;k++){const j=k*Math.PI*.4,F=w+p*Math.cos(j);U.push([s+p*Math.sin(j),i+I*F,d+O*F])}if(z)for(let k=0;k<5;k++){const j=(k+1)%5;f(l,z[k],z[j],U[j],U[k])}z=U}}function r(l){for(const p of[.083,.135,.17]){let d,w;for(let z=0;z<=20;z++){const M=Math.PI*z/10,A=Math.cos(M),I=Math.sin(M),O=[A*p,2.524+I*p,.082],U=[A*(p+.005),2.524+I*(p+.005),.082];z&&f("alloy",d,w,U,O),d=O,w=U}}for(const p of[-1,1])x("metal",p*.06,2.524,.086,.007,.38,.006),x("black",p*.06,2.524-.187,.087,.022,.032,.094),x("black",p*.06,2.524+.187,.087,.022,.032,.094);x("midnight",-.286,2.524,.015,.154,.154,.029);for(let p=0;p<2;p++){const d=-.286+v*(p-.5)*.063;for(const w of qr[p?l%10:Math.floor(l/10)]){const[z,M,A,I]=Dr[w];x("ivory",d+v*z,2.524+M,.017,A,I)}}const i=.281;x("black",i,2.524,.017,.124,.144,.034);for(let p=0;p<5;p++)x(p===4?"mustard":"alloy",i,2.524-.046+.023*p,.019,.072,.009)}function y(l,s){const i=.282+l*.173;for(let M=0;M<6;M++){const A=i-.042+.016*M;for(const I of[-.254,-.039])f(M===5?"alloy":"shell",[I-.101,A,.051],[I+.101,A,.051],[I+.101,A+.008,.066],[I-.101,A+.008,.066])}x("metal",-.146,i,.069,.012,.106,.018),x("alloy",.101,i,.079,.011,.112,.041),x("ink",.241,i+.046,.042,.21,.026,.003);const p=(s*17+l*31)%61+2;for(let M=0;M<6;M++)x(p&1<<M?"paper":"shell",.155+.025*M,i+.046,.0424,M%2?.009:.017,.018);x(l%4===0?"orange":"cream",.318,i+.046,.0424,.033,.018);const d=l%2===1,w=.1685+.049*((l>>1)%4),z=(s+(l>>1))%3===0?"fiber":"cable";x("black",w,i-.045,.055,.054,.045,.016),x("alloy",w,i-.045,.068,.032,.029,.014),x(z,w,i-.045,.096,.019,.019,.029),d&&h(z,w,i-.045-.0865,.006,.095,.0865)}for(const l of[-1,1]){o=-10+l*2.758,v=-l;for(let s=0;s<5;s++){e=21.43+1.11*s;const i=s+1+(l===1?5:0);r(i);for(let p=0;p<12;p++)y(p,i);for(const p of[-.47,.47])x("shell",p,1.454,.021,.021,2.714,.036);x("black",0,.129,.031,.751,.104,.051);for(let p=0;p<12;p++)x("metal",-.318+p*.057,.129,.034,.03,.052)}}if(c>63e3)throw Error("Edge cabinet triangle budget exceeded");const b=new $t;return b.setAttribute("position",new Lt(t.subarray(0,3*c),3)),b.setAttribute("normal",new Lt(a.subarray(0,4*c),4,!0)),b.setAttribute("tint",new Lt(u.subarray(0,4*c),4)),b.setAttribute("params",new Lt(m.subarray(0,4*c),4)),b.computeBoundingBox(),b.computeBoundingSphere(),b}const Aa=[1,.86,.73];function Br(){let n=0,t=0,a=0,u=0,m=0,g=.6,c=9,e=0;function o(v){t=a=u=m=0,g=v}return{reset(){n=0,c=9,e=0,o(.6)},step(v,f){return f?(!(v>0)||v>.12||(e=Math.max(0,e-v),g>0?g-=v:(t+=v,m++,a+=v>.024,u+=v<.019,t>=1.15&&m>=18&&(a>m*.08&&a>=3&&n<2?(e>0&&(c=Math.min(36,c*1.5)),n++,e=0,o(1.35)):n&&u>m*.97&&t>=c?(n--,e=5,o(2)):(u<=m*.97||!n)&&o(0)))),Aa[n]):(this.reset(),1)}}}const ko=96,Gn=4,l0=Math.sqrt(54)+.001;function Cr({lights:n,events:t}){if(n.length>ko)throw Error("Practical light budget exceeded");const a=new Float32Array(4*ko),u=new Float32Array(3*ko),m=new Float32Array(4*ko/Gn),g=new Uint32Array(16384*4);let c=0;function e(){const k=j=>Math.max(0,Math.min(127,Math.floor(j/3)));g.fill(0);for(let j=0;j<n.length;j++){const F=a[4*j]+132,B=a[4*j+2]+96,C=k(F-l0),T=k(F+l0),N=k(B-l0),V=k(B+l0);for(let _=N;_<=V;_++)for(let Y=C;Y<=T;Y++){const S=Math.max(Y===0?-1/0:3*Y-F,Y===127?-1/0:F-3*(Y+1),0),D=Math.max(_===0?-1/0:3*_-B,_===127?-1/0:B-3*(_+1),0);S*S+D*D<=l0*l0&&(g[4*(_*128+Y)+(j>>5)]|=1<<(j&31))}}c++}const o=n.slice(),v=Uint8Array.from(n,(k,j)=>j),f=new Uint8Array(n.length);function x(k,j,F=0,B=1){a[4*k]=j[0],a[4*k+1]=j[1],a[4*k+2]=j[2],a[4*k+3]=j[6],u[3*k]=(j[3]+F*.86)*B,u[3*k+1]=j[4]*(1-F*.89)*B,u[3*k+2]=j[5]*(1-F*.98)*B}function h(k,j){let F=1/0,B=-1/0,C=1/0,T=-1/0;for(let _=k;_<j;_++){const[Y,,S]=o[v[_]];F=Math.min(Y,F),B=Math.max(Y,B),C=Math.min(S,C),T=Math.max(S,T)}if(j-k<=Gn){const _=k/Gn*4;m[_]=F-l0,m[_+1]=C-l0,m[_+2]=B+l0,m[_+3]=T+l0;for(let Y=k;Y<j;Y++){const S=v[Y];f[S]=Y,x(Y,o[S])}return}const N=B-F>T-C?0:2;v.subarray(k,j).sort((_,Y)=>o[_][N]-o[Y][N]||_-Y);const V=k+Gn*Math.ceil((j-k)/(2*Gn));h(k,V),h(V,j)}const r=t.filter(k=>k[0]==="courtLight").map(k=>k.slice(1)),y=t.filter(k=>k[0]==="highCourtLight").map(k=>k.slice(1));let b=!1;const l=t.filter(k=>k[0]==="careLight").map(k=>k.slice(1)),s=n.map((k,j)=>k[0]>30?j:-1).filter(k=>k>=0),i=s.slice(r.length).sort((k,j)=>n[j][0]-n[k][0]);if(s.length<Math.max(r.length,y.length)+l.length)throw Error("Missing replacement light slots");const p=t.filter(k=>k[0]==="streetLamp").map(k=>k.slice(1)),d=n.map((k,j)=>k[0]<2?j:-1).filter(k=>k>=0).sort((k,j)=>n[k][0]-n[j][0]);if(d.length<p.length)throw Error("Missing street light slots");let w=1,z=!1,M=!1;const A=t.filter(k=>k[0]==="metroLight").map(k=>k.slice(1));if(A.length>n.length)throw Error("Metro fixture budget exceeded");let I=!1;function O(){h(0,n.length),e()}O();function U({x:k,y:j=0,z:F},B,C,T,N=0){if(F>180&&A.length){if(!I){I=!0;for(let $=0;$<A.length;$++)o[$]=A[$];O()}return}if(I){I=!1;for(let $=0;$<A.length;$++)o[$]=n[$];z=!(k<1&&F>19)}const V=k<1&&F>19,_=V&&j>5.5&&j<17&&k>=-30&&k<-7.6&&F>27.5&&F<44.5,Y=Math.max(0,Math.min(1,(24-k)/5,(k+2)/6,(F+14)/6,(20-F)/6)),S=Y>0;let D=V!==z||S!==M||_!==b;if(D){z=V,M=S,b=_;for(let $=0;$<Math.max(r.length,y.length);$++)o[s[$]]=V&&(_?y[$]:r[$])||n[s[$]];l.forEach(($,G)=>{o[i[G]]=S?$:n[i[G]]})}for(let $=0;$<p.length;$++){const G=p[$],W=d[$],Z=N>0&&k>G[0]-14?G:n[W];o[W]!==Z&&(D=!0,o[W]=Z)}D&&O();for(let $=0;$<p.length;$++){const G=p[$],W=d[$];o[W]===G&&x(f[W],G,0,N*Math.min(1,(k-G[0]+14)/6))}w+=((B.voice===!1?0:1)-w)*(T?1:1-Math.exp(-C*9)),S&&l.forEach(($,G)=>x(f[i[G]],$,G===1?1-w:0,Y))}return{positions:a,power:u,bounds:m,cells:g,get revision(){return c},update:U}}const us=new Set(["number1","number2","number3","number4","number5","number6","damp","stain","club-club","market-menu","market-sen","work-smr","work-micro","work-pv","work-turbine"]),Ur=new Set([...us,"mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),Er=(n,t)=>"./prints/"+n+"-"+t+".webp";function Or(n,t=640){const a=document.createElement("canvas");a.width=Math.min(640,Math.max(256,t)),a.height=Math.round(a.width*252/640);const u=a.getContext("2d");a.width!==640&&u.scale(a.width/640,a.height/252);let m;function g(c,{state:e}={}){var s;const o=n.startsWith("run-copper"),v=n==="run-spur"||n==="run-back",f=e!=null&&e.relays?pi(e):"house",x=n.slice(-1),h=v||(o?(s=e==null?void 0:e.relays)==null?void 0:s.has(x):!!f),r=v?"NHÀ TRỰC":o?"H-3   /   "+x:"H-3   ·   "+ui[f].toUpperCase(),y=v?"BANK  1    /    CONTROL":o?h?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":e!=null&&e.answered?"MẸ NGHE RỒI":h?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(m===r+y)return!1;m=r+y;const b=h?"#72ffe5":"#ff965b";u.fillStyle="#071c21",u.fillRect(0,0,640,252),u.lineWidth=6,u.strokeStyle=b,u.strokeRect(10,10,620,232);function l(i,p,d,w,z,M){u.fillStyle=z,u.font="bold "+d+"px Arial",u.textAlign="center",u.fillText(w,i,p,M)}return v&&l(100,167,122,n==="run-back"?"→":"←",b,136),l(v?390:320,125,v?83:76,r,"#f5f4d9",v?432:562),l(v?390:320,201,44,y,b,v?425:558),!0}return g(),{canvas:a,update:g,fullWidth:640}}const{sin:Ie,cos:ut,PI:Fo,abs:_n,floor:a0}=Math,n0=Fo*2,O0=n=>Math.min(1,Math.max(0,Number.isFinite(n)?n:0)),Sn=n=>String(a0(n)).padStart(2,"0"),o0="#08151c",Te="#8af4cf",f0="#65caff",It="#fa537d",Fe="#ffc266",Se="#f3ebd6",at="#87abb1",e1=["laser","mill","print","repair","matter"],Hr=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function Gr(n,t=1/0){if(/^run-(spur|back|voice|copper[ABC])$/.test(n))return Or(n,t);const a=/^run-([0-9]|1[0-5])$/.exec(n),u=n.startsWith("link-neon-m"),m=n==="club-screenOS",g=n==="club-screenFlow",c=m?va("ident-os",228):u?va("ident-net",145):null,e=n.startsWith("fab-")?e1.indexOf(n.slice(4)):-1;if(!u&&!a&&!m&&!g&&e<0)return null;const o=a?Number(a[1]):-1,v=document.createElement("canvas"),f=v.getContext("2d",{alpha:!1}),x=640,h=e>=0?400:g?698:m?364:350,r=m?960:x;v.width=Math.min(r,Math.max(256,t)),v.height=Math.round(v.width*h/x),f.scale(v.width/x,v.height/h);const y="ui-monospace,Menlo,Consolas,monospace",b="Arial, sans-serif",l=(G,W,Z,P,R)=>{f.fillStyle=G,f.fillRect(W,Z,P,R)};function s(G,W,Z,P,R=15,H=640,K="left",te=y){f.font="bold "+R+"px "+te,f.fillStyle=G,f.textAlign=K,f.fillText(W,Z,P,H)}function i(G,W,Z,P,R=0){f.beginPath(),f.arc(W,Z,P,0,n0),R?(f.strokeStyle=G,f.lineWidth=R,f.stroke()):(f.fillStyle=G,f.fill())}function p(G,W,Z=0){f.beginPath();for(const[P,R]of W)f.lineTo(P,R);Z?(f.lineWidth=Z,f.strokeStyle=G,f.stroke()):(f.fillStyle=G,f.fill())}const d=(G,W,Z,P)=>p(G,Array.from({length:Z+1},(R,H)=>P(H/Z,H)),W),w=(G,W,Z,P,R,H,K)=>d(G,2,48,te=>[W+P*ut(H+(K-H)*te),Z+R*Ie(H+(K-H)*te)]);function z(G,W,Z,P){const R=f.createLinearGradient(0,Z,0,Z+P);R.addColorStop(0,G),R.addColorStop(1,W),l(R,0,Z,x,P)}function M(G,W,Z,P,R=23){for(let H=0;H<Z;H+=R)l("#d1ffff19",G+H,W,1,P);for(let H=0;H<P;H+=R)l("#d1ffff19",G,W+H,Z,1)}function A(G,W,Z,P,R,H=7){l("#97b9cc36",W,Z,P,H),l(G,W,Z,P*O0(R),H)}function I(G,W,Z="MÁY  "+Sn(9+o%8)){l("#14232c",0,0,x,38),l(W,0,37,x,2),p(W,[[13,19],[24,8],[35,19],[24,30]]),p(o0,[[20,19],[24,15],[28,19],[24,23]]),s(Se,G,46,26,18,381),s(W,Z,622,25,15,186,"right")}function O(G,W,Z,P,R,H,K){d(G,2.3,82,te=>[W+te*P,Z+R*(1-O0(K*(.75+.13*Ie(15*te+H)+.1*ut(33*te+H)+.11*Ie(57*te+2*H))))])}function U(G,W){const Z=a0(131+8*ut(G*.71)+5*Ie(G*1.76));if(W){I("BẾN ĐUA    /    VÒNG 03",Fe,"TÂN PHÚ TRUNG"),s(Fe,"01",24,125,70),s(Se,"LỤC BÌNH",120,98,28,180,"left",b),s(at,"CỰ LY   1.8 km",122,127,16);for(let H=0;H<4;H++){const K=180+H*41;s(at,Sn(H+2),24,K,20),s(Se,["HỒNG","MÈO MƯA","QUÂN","BẮC"][H],73,K,19),s(Fe,"+"+(1.2+H*2.8+.28*Ie(G+H)).toFixed(2),243,K,18),l("#29515a",22,K+9,268,1)}const R=H=>[463+106*Ie(n0*H)+26*Ie(3*n0*H+.31),173+93*ut(n0*H)+31*Ie(n0*2*H)];d("#274358",18,86,R),d(f0,2,86,R);for(let H=4;H>=0;H--)i(H?It:Fe,...R((G*.043-H*.048)%1),H?5:9);s(Fe,Z+"  km/h",465,328,25,190,"center");return}z("#2a175a","#ff9165",0,174),i("#ffe384",345,131,86);for(let R=0;R<13;R++)l("#f05d68",254,76+R*8,184,1+R*.22);for(let R=0;R<49;R++){const H=12+_n(Ie(R*1.57+.2)*Ie(R*23))*117*Math.min(1,_n(R-25)/17);l("#271333",R*13,174-H,14,H),l("#784894",R*13,177-H,2,H);for(let K=0;K<H/9-1;K++)l(K%4?Fe:It,4+13*R,172-H+K*9,4,2)}z("#8f3363","#180f3e",173,179);for(let R=-12;R<=12;R++)p("#e68eff68",[[320+R*9,174],[320+R*78,350]],1);for(let R=0;R<13;R++){const H=(R+G*4)%13/13;l("#f5749d",0,174+176*H*H,640,1+H);for(const K of[-1,1])l(f0,320+K*(21+290*H*H),172+176*H*H,3+8*H,1+4*H)}const P=315+107*Ie(G*.68);for(let R of[-1,1])p("#71eff4aa",[[P+22*R,271],[P+77*R,350],[P+159*R,350]]),p(o0,[[P,208],[P+53*R,277],[P+43*R,302],[P,309]]),p(It,[[P,218],[P+48*R,275],[P+26*R,279]]),l(Fe,P+(R<0?-42:18),284,24,7);s(Se,"BẾN ĐUA",18,41,28,206,"left",b),s(Se,"01 / 05",621,41,24,185,"right"),s(Se,Z+" km/h",618,328,24,195,"right")}function k(G,W){if(W){I("CORTEX    /    VOICE",Te,"NHÀ    •    H-3"),M(20,64,600,181);for(let Z=0;Z<130;Z++){const P=Z/130,H=5+(.12+.48*Ie(10*P)**2+.37*ut(P*21)**2)*(18+59*_n(Ie(Z*73.34+G*3)));l(P<G*.15%1?Te:"#428285",22+4.57*Z,151-H,2.91,H*2)}l(Fe,22+594*(G*.15%1),55,2,196),s(Se,"“Mẹ ơi, con đây.”",22,302,34,422,"left",b),s(Fe,"00:0"+a0(G%6.667),614,302,21,113,"right")}else{I("HẺM   /   CORTEX     •   mai.h3",f0);const Z=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],P=a0(G*11)%106;l("#122630",0,39,56,284),Z.forEach((R,H)=>{const K=76+30*H;s("#567179",Sn(H+1),14,K,16),s([at,f0,It,Fe,Te,It,at,Se][H],H===7?R.slice(0,P):R,77,K,19,483)}),l(Te,77+Math.min(P,Z[7].length)*11.5,268,9,19),l("#18506a",0,319,640,31),s(Se,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function j(G,W){const Z=[It,Fe,Te,f0,"#aa99ff","#f789ac"];I("TẦNG SỐ    /    "+(W?"MIX":"TRACKS"),It,"128 BPM    •    4/4");for(let P=0;P<(W?12:6);P++){const R=Z[P%6],H=G*128/60,K=.5+.5*ut((H+P*.23)*n0/(1+P%4));if(W){const te=23+P*50;for(let q=0;q<19;q++)l(q<K*9+6?q>12?It:R:"#183742",te,231-q*9,36,6);i("#224757",te+17,271,18),p(Se,[[te+17,271],[te+17+14*Ie(P),271-14*ut(P)]],3),s(R,Sn(P+1),te+17,321,18,34,"center")}else{const te=65+P*43;l("#162737",13,te,613,39),l(R,13,te,5,39),s(R,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][P],29,te+25,15);for(let q=0;q<16;q++){const L=108+32*q,X=(q+2*P)%(P<3?4:3)===0||P>3&&q%7===1;if(l(X?R:"#2b3e54",L,te+4,29,30),X)for(let E=0;E<8;E++){const Q=1+11*_n(Ie(E*34+P));l("#132133a0",L+E*3+3,te+19-Q,2,Q*2)}}l(Se,108+32*(H%16),te-2,3,43)}}}function F(G,W,Z){if(W){I("MẠNG XÓM    /    HẺM 12",Fe,"4   ONLINE");const K=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[te,[q,L]]of K.entries()){const X=te%2?215:23,E=57+te*60,Q=te%2?Fe:Te;l(te%2?"#3d3232":"#14393a",X,E,405,52),i(Q,X+24,E+26,13),s(Q,q,X+48,E+33,15),s(Se,L,X+102,E+32,19,283,"left",b)}s(at,"TÂN",24,332);for(let te=0;te<3;te++)i(Te,91+te*15,326-3*Ie(G*4-te),4);return}const P=Z>.5;z(P?"#231853":"#226db2",P?"#ee8587":"#ffe7a3",0,197),i(P?"#ffeeca":"#ffdc69",451,94,42),P&&i("#493065",435,85,36);for(let K=0;K<3;K++){const te=a0((K*257+G*(6+K))%831)-167,q=64+K*28;l("#ffe1c6ae",te,q,151,12),l("#ffe1c6ae",te+26,q-12,79,12)}for(let K=0;K<3;K++)for(let te=0;te<80;te++){const q=129+24*K+8*a0(3*Ie(te*.15+K)+ut(te*.71));l(["#616594","#325678","#123d4e"][K],te*8,q,8,205-q)}z("#427f90","#0c263d",192,158);for(let K=0;K<79;K++)l(K%4?"#71c4b6":"#f9b57d",a0((K*393+G*9)%640),197+K*43%151,7+K%27,3);const R=208+a0(53*Ie(.35*G)),H=229+a0(3*Ie(2*G));for(const K of[-1,1])for(let te=0;te<3;te++)l("#50262f",R+K*(72-te*7)-(K<0?0:72),H+te*6,73-te*7,6);l("#be5132",R-13,H-34,24,34),l("#ee9361",R-7,H-47,16,14),p("#ffdf95",[[R-25,H-44],[R,H-67],[R+26,H-44]]),p(o0,[[R+6,H-16],[R+93,H-84],[R+126,H-79]],4),p(Se,[[R+126,H-79],[R+141,H+16]],1),i(It,R+141,H+16,5),s(Se,"BẾN VẮNG",22,36,23),s(Se,"03   /   12",614,36,18,170,"right")}function B(G,W,Z,P){if(W){I("TẢI GPU    /    RACK 02",f0,"TÂN PHÚ TRUNG"),s(Se,"GPU",23,77,18);for(let R=0;R<8;R++){const H=107+R*29,K=O0(Z*(1+.037*Ie(G+R)));s(Te,Sn(R+1),23,H,17),A(R<6?Te:Fe,63,H-13,162,K,13),s(Se,Math.round(100*K)+"%",288,H,17,56,"right")}M(329,73,281,182),O(f0,329,72,281,180,G,P),O(Fe,329,72,281,180,G+2,Z*.73),s(Se,Math.round(Z*100)+"%",333,307,41),s(f0,"LOAD",606,303,22,115,"right")}else{I("MẠNG XÓM   /   MESH",Te,"H-3   ↔   CÁT LÁI");for(let K=-9;K<33;K++)p("#142c35",[[0,64+K*26],[640,K*26-240]],5),p("#1c3339",[[K*32,39],[193+K*32,350]],3);const R=K=>[K*640,192+83*Ie(K*6.1+1)+21*ut(K*9)];d("#357499",49,61,R),d("#18516d",46,61,R);const H=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];p(o0,H,10),p(Te,H,4);for(let K=0;K<6;K++){const te=H[K],q=H[K+1],L=(G*.65+K*.27)%1;i(Se,te[0]+(q[0]-te[0])*L,te[1]+(q[1]-te[1])*L,4)}for(const[K,[te,q]]of H.entries())i(o0,te,q,13),i(K%2?Fe:Te,te,q,7),s(Se,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][K],te,q-20,16,90,"center");l(o0,22,299,234,37),s(Te,"7 NODES   •   MESH",33,325,17)}}function C(G,W,Z){if(I("XƯỞNG MỞ    /    "+(W?"JOBS":"CAD   293"),Fe),W)for(const[P,R]of e1.entries()){const H=O0(Z[R]),K=83+P*54;s(at,Sn(P+1),20,K,18),s(Se,Hr[P],69,K,19,174),A(H===1?Te:Fe,246,K-12,240,H,13),s(H?Te:at,H?Math.round(H*100)+"%":"WAIT",609,K,18,101,"right")}else{M(8,41,640,320);for(let P=0;P<13;P++){const R=226-P*7,H=G*.32+P*.028;d(P===12?Se:P%4?"#367784":f0,1.8,88,(K,te)=>{const q=te%8<4?122:148;return[281+ut(H+n0*K)*q,R+Ie(H+n0*K)*q*.51]}),w(P===12?Se:Fe,281,R-17,51,27,0,n0)}s(Fe,"ROTOR",479,103,27),s(at,"11 FINS",482,135,17),s(Se,"Ø 458",482,167,19),p(Fe,[[399,146],[430,182],[476,182]],2),s(at,"ISO    /    Z+",24,328,16)}}function T(G,W){if(I("TUTOR    /    "+(W?"PHẢN HỒI":"HÌNH HỌC"),W?Te:Fe),W){const Z=[[106,138],[316,138],[525,138]];p(at,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let P=0;P<3;P++){const R=(G*.18+P/3)%1,H=106+Math.min(419,Math.max(0,Math.min(R*1088,1088-R*1088-125))),K=138+Math.min(125,Math.max(0,Math.min(R*1088-419,1088-R*1088)));i(Fe,H,K,7)}for(const[P,[R,H]]of Z.entries())i(o0,R,H,58),i(Te,R,H,55,3),s(Se,["SENSE","COMPARE","ACT"][P],R,H+7,18,94,"center");s(Te,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{z("#502c58","#c86254",39,312),i("#ffb467",336,188,120);const Z=156+Ie(2*G)*42;p("#d6765d",[[282,197],[405,Z-23],[343,225]]),p("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),p("#733859",[[246,179],[303,146],[365,226]]),p("#fff1c1",[[243,191],[248,103],[299,187]]),p("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),p(Se,[[301,221],[516,Z-41],[419,Z+57],[359,246]]),p("#eeb591",[[299,223],[518,Z-42],[359,245]]),s(Se,"HẠC GIẤY",20,319,23),s(Se,"08 / 12",618,319,19,180,"right")}}function N(G,W){I("QUỸ ĐẠO   /   "+(W?"TRACKING":"FLIGHT"),It);for(let R=0;R<82;R++)l(R%3?at:Se,R*31.71%640,42+(R*227+G*(8+R%18))%309,2,2);const Z=314+177*ut(G*.7),P=194+90*Ie(G*.7);for(let R=0;R<4;R++)w(R===2?Te:"#27576a",314,194,89+44*R,44+23*R,0,n0);i("#4676ae",314,194,50),i("#192548",333,199,41),i(Fe,314+133*ut(G),194+67*Ie(G),12),W?(p(Te,[[0,P],[640,P]],1),p(Te,[[Z,39],[Z,350]],1),i(Se,Z,P,14,2),s(Te,"X  "+a0(Z),22,304,18),s(Te,"Y  "+a0(P),22,328,18)):(f.save(),f.translate(Z,P),f.rotate(Math.atan2(90*ut(.7*G),-177*Ie(.7*G))),p(It,[[-12,-5],[-44,0],[-12,6]]),p(Se,[[-23,-17],[28,0],[-23,17],[-10,0]]),i(o0,3,0,5),f.restore(),s(Se,"01",20,79,25),A(It,65,63,116,.72+.12*Ie(G),16))}function V(G,W,Z){z("#174346","#111525",0,h),f.save(),f.translate(376,189),f.rotate(-.41),f.scale(1,.79);for(let R=0;R<24;R++){const H=G*.071+R*.123,K=45+R*8;w(R%4?"#598987":"#dd985e",0,0,K,K,H,H+4.54),i(R%6?Te:Fe,K*ut(H),K*Ie(H),R%3?1:3)}f.restore(),I("HẺM / OS    4.7.1",Te,Z?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),f.drawImage(c,467,110,155,71);const P=["Dispatch","Power","Mesh","Cortex","Files"];for(let R=0;R<5;R++){const H=74+R*56;l("#0c1e28",21,H-18,36,31),R?R===4?p(Fe,[[27,H-10],[35,H-10],[38,H-7],[51,H-7],[51,H+6],[27,H+6]]):i(R===1?Fe:Te,39,H-2,9,2):p(Te,[[30,H-10],[38,H-4],[30,H+3]],2),s(Se,P[R],39,H+27,12,74,"center")}if(l("#07151bf2",99,77,352,214),l("#284048",99,77,352,31),l(Fe,99,77,4,31),s(Se,Z?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),s(at,"×",431,100,18),s(Se,Z?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",b),Z){s(Te,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let R=0;R<72;R++){const H=3+27*_n(Ie(R*43.7)*Ie(R*.18));l(R<72*(G%7)/7?Fe:Te,124+4*R,232-H,2.2,2*H)}}else s(Te,"H-3    •    08 GPU",121,189,18),A(Fe,122,216,252,W,18),s(Se,Math.round(100*W)+"%",422,233,17,44,"right"),s(at,"CÀ PHÊ NET    /    MÁY 03",122,267,14);l(o0,0,330,640,34),s(at,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),s(Te,"GPU   "+Math.round(100*W)+"%",621,352,15,179,"right")}function _(G,W){I("TÂN PHÚ TRUNG",Te,"H-3"),s(Se,"LOOP  01",320,119,41,580,"center");for(let Z=0;Z<2;Z++){const P=166+Z*309,R=Z?It:Te,H=26+(Z?11:3)*W+.32*Ie(G*.51+Z)*W;i("#253844",P,312,116,20),w(R,P,312,116,116,Fo*.75,Fo*(.75+H/50*1.5));for(let K=0;K<31;K++){const te=Fo*(.75+K*.05);p(at,[[P+94*ut(te),312+94*Ie(te)],[P+101*ut(te),312+101*Ie(te)]],2)}s(Se,H.toFixed(1)+"°",P,328,46,186,"center"),s(R,Z?"RETURN":"FLOW",P,493,30,240,"center")}A(Te,47,558,546,W,20),s(Se,W>.01?"COOLANT   •   "+Math.round(100*W)+"%":"STANDBY",320,642,33,565,"center")}const Y=e<0?null:di(n);function S(G,W){if(f.drawImage(Y,0,0),!W)return;const Z=e%2?"#ffc044":"#85f1cd";l("#112627",20,209,345,129);for(let H=0;H<10;H++)A(Z,31+H*30,231,23,W*10-H,40);s("#ffeac1",W===1?"DONE":Math.floor(W*100)+"%",30,328,31);const P=278-131*W,R=492+58*ut(G*1.9);l(Z,390,P,208,2),i(Z,R,P,6),i(Z,R,P,13,2)}const D=[U,k,j,F,B,C,T,N];function $(G=0,W={}){var P;const Z=O0(W.rack??W.supply??1);if(e>=0){S(G,O0((P=W.fab)==null?void 0:P[e1[e]]));return}if(l(o0,0,0,x,h),u){M(0,0,x,h);const R=W.net,H=n.endsWith("meter"),K=H?R==null?void 0:R.fiber:R==null?void 0:R.ready;if(I(H?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",K?Te:Fe,H?"TÂN   /   03":"VỆ TINH"),H){f.drawImage(c,475,51,138,63);const te=(R==null?void 0:R.repair)||0;d(Fe,4,80,q=>[38+q*554,105+q*48+6*Ie(q*40+G)+(q>.48&&te<2?100:0)]),s(Se,["LOS","BREAK  84m","TEST","LINK  OK"][te],32,310,54,572)}else{for(let te=0;te<4;te++)w(at,164,194,36+te*29,36+te*29,0,n0);p(at,[[39,194],[289,194]],2),p(at,[[164,69],[164,319]],2);for(let te=0;te<7;te++)i(te?f0:Te,40+(((R==null?void 0:R.pass)||0)*250+te*38)%250,100+(te*66+79)%183,te?5:11);s(Fe,"MÂY  "+((R==null?void 0:R.number)||317),326,113,36),s(Se,(R==null?void 0:R.path)||"Satellite",326,180,43),s(Te,(R==null?void 0:R.status)||"TRACKING",326,226,22,289),s(at,"AUTO  /  H-3",326,298,17),f.drawImage(c,481,258,138,63)}return}if(m?V(G,Z,W.home):g?_(G,Z):o%8===5?C(G,o>=8,W.fab||{}):o%8===3?F(G,o>=8,O0(W.night)):D[o%8](G,o>=8,Z,O0(W.supply??Z)),W.net&&(a||m)){const R=W.net;l(o0,x-227,h-31,227,31),s(R.ready?Te:It,R.path.toUpperCase()+(R.ready?"   "+R.delay+" ms":"   LAN"),x-14,h-9,17,203,"right")}}return $(),{canvas:v,update:$,fullWidth:r}}const P0=new de,ds=n=>n===2?1:n===1?2:4;function _r(n,t){if(n.width<=t)return n;const a=document.createElement("canvas");a.width=t,a.height=Math.max(1,Math.round(t*n.height/n.width));const u=a.getContext("2d");return u.imageSmoothingQuality="high",u.drawImage(n,0,0,a.width,a.height),n.width=n.height=0,a}function Wr(n,t){const a=new Map,u=[],m=[],g=[];let c,e,o,v=0,f,x,h,r;const y=(k,j)=>t.capture?1/0:k.coarse?j>736?2048:j>330?768:j>156?384:192:j>290?2048:j>125?768:j>50?384:192,b=(k,j,F)=>!k.tex||j>k.width&&F>k.width*.6&&(!k.model||k.tex.image.width<k.model.fullWidth);function l(k){var j,F;k.pending=null,k.tex&&(k.tex.dispose(),k.photo?(F=(j=k.tex.image).close)==null||F.call(j):k.tex.image.width=k.tex.image.height=0,v-=k.bytes,k.tex=k.model=null,k.slot.value=null)}function s(k,j,F,B=!1){k.tex=new D1(j),k.tex.anisotropy=4,k.width=F,k.slot.value=k.tex,k.photo=B,k.bytes=j.width*j.height*4,v+=k.bytes,k.updated=-1/0}async function i(k){if(typeof createImageBitmap=="function"){const F=await fetch(k);if(!F.ok)throw Error("Unavailable print");return createImageBitmap(await F.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const j=new Image;return j.decoding="async",j.src=k,await j.decode(),j}function p(k,j){var B;if(((B=k.pending)==null?void 0:B.width)>=j)return;const F={width:j};k.pending=F,i(Er(k.name,j)).then(C=>{var T;if(k.pending!==F){(T=C.close)==null||T.call(C);return}l(k),s(k,C,j,!0)}).catch(()=>{k.pending===F&&(k.pending=null,k.fallback=!0)})}function d(k,j){var C;const{name:F}=k;k.tex&&l(k),k.model=F.startsWith("nine-")?Hi(F,j):Gr(F,j);const B=((C=k.model)==null?void 0:C.canvas)??_r(n(F,j),j);s(k,B,j)}function w(k,j){if(k.model&&(k.updated===-1/0||c<k.updated||j<14&&c-k.updated>(j<4?.083:.204))){const{home:F}=k;k.updated=c,k.model.update(c,{...o,home:F})!==!1&&(k.tex.needsUpdate=!0)}}function z(k,j,F){const B=j+(j==="club-screenOS"&&F?"@home":"");a.has(B)||a.set(B,{name:j,home:F,slot:{value:null},last:-1});const C=a.get(B),T=!t.capture&&typeof Image<"u"&&Image.prototype.decode&&Ur.has(j);C.baked=T,C.coarse=T&&!us.has(j),k.material.uniforms.print=C.slot;const N=k.geometry.parameters.width,V=new de(0,0,1).applyQuaternion(k.quaternion);k.updateMatrix(),k.matrixAutoUpdate=!1,k.geometry.computeBoundingBox();const _=new Z0().copy(k.geometry.boundingBox).applyMatrix4(k.matrix).expandByScalar(.01);u.push({mesh:k,entry:C,span:N,forward:V,position:k.position,box:_}),k.onBeforeRender=(Y,S,D)=>{if(P0.subVectors(D.position,k.position),D!==h&&P0.dot(V)<0)return;const $=Math.max(.1,P0.length()),G=(D===h?r:null)??Y.domElement.height,W=N*G*D.projectionMatrix.elements[5]/(2*$),Z=C,P=y(Z,W);if(Z.last=e,b(Z,P,W)){if(Z.baked&&!Z.fallback){p(Z,P);return}f?Z.queued!==e?(Z.queued=e,Z.score=W,Z.wanted=P,m.push(Z)):W>Z.score&&(Z.score=W,Z.wanted=P):d(Z,P)}w(Z,$)}}function M(k,j,F){h=k,r=j;for(let B=0;B<u.length;B++){const{mesh:C,forward:T,position:N,box:V}=u[B];C.visible=P0.subVectors(k.position,N).dot(T)>=-.001&&!(F!=null&&F.hides(V))}}function A(k,j){if(g.length=0,!k)return;const F=f.domElement.height*j.projectionMatrix.elements[5]*.5,B=Math.sin(k.exit),C=Math.cos(k.exit),T=new Map;for(const{entry:N,span:V,forward:_,position:Y}of u){P0.set(k.x-Y.x,1.65-Y.y,k.z-Y.z);const S=P0.length();if(S>68||P0.dot(_)<-2.7||S>12&&B*P0.x+C*P0.z<S*.4-3.25)continue;const D=V*F/Math.max(1,S-1);if(D<(S<14?10:S<42?24:30))continue;const $=T.get(N);$?($.px=Math.max(D,$.px),$.dist=Math.min(S,$.dist)):T.set(N,{e:N,px:D,dist:S})}for(const N of T.values()){const{e:V,px:_,dist:Y}=N;V.berth=k,V.priority=_+(Y<14?180:0);const S=_<102?192:_<204?384:_<425?768:2048;N.width=Math.min(y(V,_),S),b(V,N.width,_)&&g.push(N)}g.sort((N,V)=>N.e.priority-V.e.priority)}function I(k,j,F,B,C){var V;if(e=k,c=j,o=F,h=null,f=t.capture?null:B,!f)return;const T=(V=t.body)==null?void 0:V.bike,N=T!=null&&T.sky&&(T.phase==="down"||T.phase==="dismount")?T.to:null;x!==N&&(x=N,A(N,C)),N&&T.phase==="dismount"&&(g.length=0)}function O(){var F;if(!m.length&&!g.length)return;m.length>1&&m.sort((B,C)=>C.score-B.score);const k=performance.now()+(t.tier===0?1.6:2.5);let j=0;for(let B=0;B<4;B++){let C,T;if(j<m.length)C=m[j++],T=C.wanted;else if(g.length){const N=g.pop();if(C=N.e,T=N.width,!b(C,T,N.px))continue;if(C.baked&&!C.fallback){p(C,T);continue}}else break;if(d(C,T),w(C,0),(F=f.initTexture)==null||F.call(f,C.tex),performance.now()>=k)break}m.length=0}function U(k=!1){if(k){m.length=g.length=0,x=f=null;for(const T of a.values())l(T),T.queued=-1;return}f&&O();const j=[14,32,60][t.tier]*1048576;if(v<=j)return;const F=e-ds(t.tier),B=T=>x&&T.berth===x?T.priority:0,C=[...a.values()].filter(T=>T.tex&&T.last<=F).sort((T,N)=>B(T)-B(N)||T.last-N.last);for(const T of C)if(l(T),v<=j)break}return{bind:z,begin:I,face:M,trim:U}}function Xr(n,t,a,u,m,g){const c=[[-1.145,[[-29.33,2.92,3],[-31.08,-.83,3],[-30.74,-.38,2],[-28.17,.46,1],[-30.47,-5.28,5],[-31.24,-8.37,4],[-31.67,-12.77,3],[-29.16,1.93,0],[-28.94,5.42,1]]],[-.53,[[155.32,221.1,1],[155.98,220.41,2],[159.52,216.92,5],[159.64,224.73,4],[158.97,225.15,3],[159.24,227.41,2],[159.12,232.54,3],[156.11,218.6,0],[157.53,221.68,0]]]],e=new n.ShaderMaterial({uniforms:{clock:u,sun:m,sunlight:g},side:n.DoubleSide,vertexShader:`attribute vec4 tint;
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
   }`});let o=31828;const v=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,{sin:f,cos:x,PI:h}=Math,r=[];for(const[y,b]of c){let w=function(A,I,O,U,k,j,F){const B=new n.Color(j),C=U*(F?.209:.357),T=f(O),N=x(O),V=l.length/3;for(let _=0;_<6;_++){const Y=_/5,S=Math.pow(Y,.77),D=C*(.019+f(h*S)**.67),$=F?.009*f(Y*h):Math.sin(S*h*.55)*U*k;for(let G=-1;G<=1;G++){const W=y+.004+$+Math.abs(G)*.147*D-.081*U*Y*Y,Z=U*(Y-.063*G*G);l.push(A+T*Z+D*G*N,W,I+N*Z-D*G*T);const P=.24+.76*S;if(s.push(B.r*P,B.g*P,B.b*P,d),i.push(G,S),G>-1&&_){const R=V+3*_+G+1;p.push(R-4,R-1,R,R-4,R,R-3)}}}};const l=[],s=[],i=[],p=[];let d=0;for(const[A,I,O]of b){d=v()*18;for(let U=0;U<O;U++){const k=U*2.4,j=.174*Math.sqrt(U),F=A+f(k)*j,B=I+x(k)*j;for(let C=0;C<7;C++){const T=.079+v()*.086;w(F,B,2.4*C+d+.24*v(),T,.21+.63*v(),[7574579,5733172,5794597,3296295,9547089][Math.floor(5*v())],!1)}}for(let U=0;U<8;U++)w(A+(v()-.5)*1.69,I+(v()-.5)*1.74,v()*h*2,.061+.093*v(),0,U%3?9987121:13928759,!0)}const z=new n.BufferGeometry;z.setAttribute("position",new n.Float32BufferAttribute(l,3)),z.setAttribute("tint",new n.Float32BufferAttribute(s,4)),z.setAttribute("uv",new n.Float32BufferAttribute(i,2)),z.setIndex(p),z.computeVertexNormals(),z.computeBoundingSphere(),z.boundingSphere.radius+=.24;const M=new n.Mesh(z,e);M.name="Lục bình",t.add(M),r.push(M)}return y=>{for(const b of r){const l=b.geometry.boundingSphere;b.visible=y.position.distanceToSquared(l.center)<(l.radius+35)**2}}}const w1=`
float rainClock(vec2 cell,float t,out float rate){
 float seed=hash21(cell);
 rate=1.26+.91*seed;
 return 13.*seed+t*rate;
}
vec2 rainSite(vec2 cell,float hit){
 vec2 seed=vec2(hash21(cell+hit),hash21(cell-5.7-hit));
 return .5+(seed-.5)*.49;
}
`,$r=`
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
`;function Yr(n){const t=[];function a(u,m,g,c,e,o){const v=u%2?2.7:2.3;for(let f=Math.floor(c*v);f<Math.ceil(e*v);f++)for(let x=Math.floor(m*v);x<Math.ceil(g*v);x++){const h=(x+.5)/v,r=(f+.5)/v;h<m||h>=g||r<c||r>=e||o!=null&&o(h,r)||t.push(x,f,u)}}return n?(a(0,-34.1,-25.8,-7.2,19.45,(u,m)=>u>-28.21&&m>4.95&&m<14.28),a(1,-28.21,-25.8,4.95,14.28),a(1,-25.8,-21.16,4.9,14.28)):(a(2,154.5,160.46,212.74,235.32),a(3,139.32,154.5,213.85,231.25)),new Int16Array(t)}function Zr(n,t,a,u){const m=a(t,"in vec3 glint;in float strength,trail;out vec4 col;void main(){col=vec4(glint,strength*4.*trail*(1.-trail));}",u+w1+Uo+$r,{depthTest:!0,transparent:!0,blending:so});function g(o){const v=new Dn,f=Yr(o);v.setAttribute("position",new kt([0,1,0,1,1,0,0,2,0,1,2,0,0,0,0,1,0,0],3)),v.setAttribute("impact",new i0(f,3)),v.instanceCount=f.length/3,v.boundingSphere=new bn(o?new de(-28,6,6):new de(150,6,224),20);const x=new B1(v,m);return x.name=o?"Cát Lái · rain":"Biên Hòa · rain",x.renderOrder=3,n.add(x),x}const c=g(!0),e=g(!1);return()=>{const{x:o,z:v}=t.eye.value,f=t.rain.value>.002;c.visible=f&&o<-5&&o>-50&&v>-25&&v<38,e.visible=f&&o>121&&o<179&&v>194&&v<254}}const Kr=new Z0(new de(-55.064,-1.151,-80),new de(-25,-1.144,80)),Qr=new Z0(new de(154.5,-.531,203.5),new de(164.5,-.529,240.5));function Jr(n,t){const{x:a,y:u,z:m}=n.position;return u>10||u<=-.52?null:a<-17.2&&a>-40&&m>-19&&m<15.2&&t.intersectsBox(Kr)?-1.145:a>135&&a<155&&m>211&&m<233&&t.intersectsBox(Qr)?-.53:null}const e2=new Z0(new de(-28.23,-.012,4.64),new de(-25.4,.016,14.41)),t2=new Z0(new de(-25.6,-.012,-19),new de(-13,.016,21)),n2=new Z0(new de(135,-.012,207),new de(154.52,.016,238));function o2(n,t){return t===null?!1:t<-1?n.intersectsBox(e2)||n.intersectsBox(t2):n.intersectsBox(n2)}function a2(n,t,a){return Math.min([.19,.235,.28][a],Math.sqrt([48e3,96e3,147456][a]/(n*t)))}function s2(n,t,a,u){const m=new Dn;m.setAttribute("position",new kt([0,0,0,1,0,0],3));const g=a(t,`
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
  }`,{depthTest:!0,transparent:!0,blending:so}),c=new B1(m,g);return c.name="Skyway · rain",c.frustumCulled=!1,c.renderOrder=3,n.add(c),()=>(c.visible=t.rain.value>.002&&t.eye.value.y>15,c.visible&&(m.instanceCount=t.quality.value>1.5?8192:t.quality.value>.5?5376:3072),c.visible)}function i2(n,t,a,u,m){const g=new jt;g.name="Street rain and bathroom plumbing",n.add(g);function c(y,b){const l=[];for(let p=0;p<y;p++){let d,w,z=u();if(b){let M=u()*6.2832,A=Math.sqrt(u())*.119;d=A*Math.cos(M),w=A*Math.sin(M)}else p%3===0?(d=3+u()*27,w=-24.07-u()*16):(d=15.45+u()*3.52,w=-14.89+u()*29.73);l.push(d,z,w,d,z,w)}if(!b)for(const p of _i)for(let d=0;d<184;d++){const w=d<108?0:1,z=-(d+.5)/184;l.push(w,z,p,w,z,p)}const s=new $t;s.setAttribute("position",new kt(l,3));const i=new B1(s,a(t,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",m+`uniform float rain,shower;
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
      const float H=${ya}-.035;
      const float V=.88;
      float fall=2.*H/(V+sqrt(V*V+19.62*H));
      if(position.x<.5){
       float age=max(0.,fract(id*.618+time/fall)*fall-.013*tip);
       float u=age/fall;
       p=vec3(mix(${Wi},${wa},u),${ya}-age*(V+4.905*age),position.z);
       p.xz+=radial*q*(.036+.055*u*u)*(.5+.5*flow);
       strength=(.23+.33*q)*flow;
      }else{
       float vy=.35+1.48*q,period=2.*vy/9.81;
       float age=max(0.,fract(id*.382+time/period)*period-.007*tip);
       vec2 hit=vec2(${wa},position.z)+radial*(.033+age*(.26+.64*fract(7.83*id)));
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
   }`,{depthTest:!0,transparent:!0,blending:so}));return i.frustumCulled=!1,i.renderOrder=3,g.add(i),i}const e=c(7100,!1),o=c(1220,!0),v=new $t,f=[];for(let y=0;y<72;y++)f.push(u(),u(),u());v.setAttribute("position",new kt(f,3));const x=new Ja(v,a(t,`in float alpha;in vec3 tint;out vec4 col;void main(){
   vec2 p=gl_PointCoord-.5;
   float r=dot(p,p);
   col=vec4(tint,alpha*(1.-smoothstep(.0,.245,r)));
  }`,`uniform float time,night,rain;out float alpha;out vec3 tint;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   float pulse=.5+.5*sin(5.2*h-3.2*time);
   vec3 pos=vec3(${Lo.join(",")})+vec3(.149*cos(a)*position.x+h*h*(.16+.155*rain),
     .033+h*(.86+.14*pulse),.14*sin(a)*position.x+.065*sin(time*2.+a+h*3.2)+h*.109*cos(time*2.3+h));
   tint=mix(vec3(.88,.82,.71),vec3(1.,.54,.32),night);
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.066*(.69+.7*pulse)*(1.-h)*smoothstep(0.,.1,h)*smoothstep(.15,.77,gl_Position.w);
   alpha*=1.-smoothstep(4.,9.,gl_Position.w);
  }`,{depthTest:!0,transparent:!0,blending:so}));x.frustumCulled=!1,x.renderOrder=3,g.add(x);const h=Zr(g,t,a,m),r=s2(g,t,a,m);return{group:g,update(){h();const y=r();e.visible=t.rain.value>.002&&!y,o.visible=t.shower.value>.01}}}function r2(n=[]){const t=new Ke,a=new de,u=new de,m=new de,g=new de,c={metres:6,halfSpan:0,strength:0,subject:null};let e=null,o,v=6,f=0,x=null,h=0,r=0,y=0,b=0;function l(s,i,p,d){const{mesh:w,rig:z}=s;if(!w.visible||s.low)return;const M=w.position;if((M.x-i.position.x)**2+(M.z-i.position.z)**2>12.25)return;w.updateWorldMatrix(!0,!1),t.multiplyMatrices(w.matrixWorld,z[2]).premultiply(i.matrixWorldInverse),u.set(-.031,.103,-.0899).applyMatrix4(t),m.set(.031,.103,-.0899).applyMatrix4(t),a.addVectors(u,m).multiplyScalar(.5);const I=-a.z;if(I<.26||I>(p?3.45:1.9))return;const O=t.elements;if(a.x*O[8]+a.y*O[9]+a.z*O[10]<.06*I)return;const U=i.projectionMatrix.elements,k=a.x*U[0]/I,j=a.y*U[5]/I,F=Math.hypot(k,j);if(p?Math.abs(k)>.84||Math.abs(j)>.82:F>d)return;const B=F+.07*I-(s===x?.11:0)-(p?2:0);if(B>=o)return;g.copy(u).lerp(m,.5).applyMatrix4(i.matrixWorld);const C=i.position;for(const T of n){const N=T.acrossX?"z":"x",V=T.acrossX?"x":"z",_=(T.plane-C[N])/(g[N]-C[N]);if(!(_>0&&_<1))continue;const Y=C[V]+_*(g[V]-C[V]),S=C.y+_*(g.y-C.y);if(Y>T.lo&&Y<T.hi&&S>T.bottom&&S<T.top)return}o=B,e=s,v=I,f=.5*Math.abs(u.z-m.z)+.013}return function(i,p,d,w,z,M,A){var O;if(e=null,o=1/0,A){const U=(w==null?void 0:w.talking)??-1,k=((w==null?void 0:w.speed)??0)<.3;if(U>0&&p[U]&&l(p[U],i,!0,.4),k&&!e){for(let j=1;j<p.length;j++){const F=p[j];l(F,i,!1,x===F?.39:.3)}for(const j of d)j.actor&&l(j.actor,i,!!j.talking,x===j.actor?.39:.3)}}if((M||c.strength<.12)&&(b=0),e){if(x!==e&&!M&&c.strength>=.12){const U=Math.abs(1/c.metres-1/v);h=1/c.metres,r=c.halfSpan,b=U<.025?0:.14+.12*Math.min(1,U/.72),y=0}if(b&&(y+=z)<b){const U=y/b,k=U*U*U*(10+U*(6*U-15));c.metres=1/(h+(1/v-h)*k),c.halfSpan=r+(f-r)*k}else b=0,c.metres=v,c.halfSpan=f}const I=e?1:0;return!A||M?c.strength=I:c.strength+=(I-c.strength)*-Math.expm1(-z*(e?7:17)),c.strength<.002&&!e&&(c.strength=0),(e||c.strength===0)&&(x=e),c.subject=((O=e==null?void 0:e.mesh)==null?void 0:O.name)??null,c}}function c2(n,t,a,u=.024){const m=.5*u*n;return m*m*t/(2*u*a*Math.max(.05,t-m))}const ja=`// Distances in metres. Blur radius is positive behind both eyes, negative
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
`,l2={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1],enamel:[12,"19504f",.22],opal:[10,"a77541",.1,2],pilot:[10,"238575",0,2]};function f2(){const n=new Zo;n.moveTo(0,66).lineTo(19,80).lineTo(32,80).lineTo(32,13).lineTo(47,13).lineTo(47,0).lineTo(0,0).lineTo(0,13).lineTo(16,13).lineTo(16,60).lineTo(0,50).closePath();const t=new Zo;t.moveTo(56,55).bezierCurveTo(57,91,112,89,112,57).bezierCurveTo(112,39,92,31,76,14).lineTo(112,14).lineTo(112,0).lineTo(56,0).lineTo(56,13).bezierCurveTo(77,36,96,44,96,57).bezierCurveTo(96,71,73,72,71,55).closePath();const a=new Zo;a.moveTo(125,0).lineTo(125,80).lineTo(153,80).bezierCurveTo(184,80,190,53,171,42).bezierCurveTo(194,33,185,0,155,0).closePath();for(const u of[14,48]){const m=new Ks;m.moveTo(141,u).lineTo(155,u).bezierCurveTo(170,u,170,u+18,155,u+18).lineTo(141,u+18).closePath(),a.holes.push(m)}return[n,t,a]}function p2(n,t){const a=[],u=[];let m=0,g=0,c=0;const{w:e,h:o,finish:v,kind:f}=n,x=e/2,h=f==="roller",r=f==="frosted",y=f==="panel",b=f==="bamboo",l=n.axis==="x"?-Math.PI/2:0;function s(k,j,F,B,C){k.translate(F,B,C).rotateY(l).translate(n.x,n.y,n.z);const T=.92+.13*(.5+.5*Math.sin(1.82*m));a.push({g:k,o:{},mat:l2[j],gain:T}),m+=k.attributes.position.count}function i(k,j,F,B,C,T,N,V=0){const _=new mt(C,T,N);V&&_.rotateX(V),s(_,k,j,F,B)}function p(k,j,F,B,C,T,N="n",V=8){const _=new $e(C,C,T,V);N==="n"&&_.rotateX(Math.PI/2),N==="u"&&_.rotateZ(Math.PI/2),s(_,k,j,F,B)}function d(k){c=k,g=m}function w(){u.push({leaf:c,first:3*g,last:3*m})}i(h?"dark":"metal",0,o-.036,0,e+.065,.078,h?.198:.118);for(const k of[-1,1]){const j=k*(x+.008);i("dark",j,o*.5,0,.031,o,.081),i(r?"silver":b?"wood":v,j,o*.5,0,.023,o,.097),i("dark",0,o-.08,k*.037,e,.015,.022),h&&i("metal",j,o-.126,0,.062,.21,.163)}if(h){d(0);const k=Math.ceil((o-.101)/.097),j=(o-.101)/k;for(let F=0;F<k;F++){const B=.095+j*(F+.5);i(F===4||F===5?"cream":F===6?"rust":v,0,B,0,e-.018,j+.001,.034,.082),i(F%9===7?"rust":"metal",0,B-j*.406,0,e-.025,.014,.052);for(const T of[-1,1])if(F%4===1&&p("dark",T*(x-.043),B,0,.008,.048,"n",6),F>k-6&&F<k-2)for(let N=1;N<14;N++)i("dark",T*x*(N-.083)/14,B,0,x/18,.021,.041)}i("metal",0,.071,0,e-.012,.087,.084),i("rubber",0,.019,0,e-.022,.031,.042),p("brass",0,.073,0,.034,.108,"n",12);for(const F of[-1,1]){for(const B of[-.36,.36]){for(const C of[-1,1])p("rust",B+.09*C,.079,.059*F,.013,.048);p("silver",B,.079,.083*F,.014,.202,"u")}i("rubber",0,.073,F*.055,.022,.004,.007)}w()}else for(const k of b?[1]:[-1,1]){d(k);const j=b?e-.019:x-.013,F=b?0:k*(x*.5+.002),B=r?k*.038:0,C=r?"silver":b?"wood":f==="gate"?"dark":v;if(f==="gate"){for(let N=1;N<=13;N++){const V=F+j*(N/14-.5);i(N%4?"metal":"rust",V,o*.5,0,.024,o-.131,.025),i("ochre",V,o-.237,0,.032,.163,.036)}for(const N of[.22,.9,1.12,o-.33])i(v,F,N,0,j,.06,.051);i("metal",F,1,0,j,.165,.029);for(let N=0;N<10;N++)i(N%2?"dark":"ochre",F+j*((N+.5)/10-.5),1,0,j*.097,.154,.036)}else if(r){i("frosted",F,o*.5,B,j-.05,o-.099,.017);for(let N=1;N<=12;N++)i("frosted",F+j*(N/13-.5),o*.5,B,.009,o-.103,.024);for(let N=0;N<3;N++)i("cream",F,1.31+.043*N,B,j-.028,.018,.027)}else if(b){i("wood",F,o/2,0,j-.022,o-.045,.019);const N=j/19;for(let V=0;V<19;V++){const _=F+N*(V-9);i("wood",_,.567,0,N-.003,1.03,.031),i("wood",_,1.681,0,.023,o-1.18,.034),V%2===1&&i("mint",_,1.54,0,.032,.195,.037)}for(const V of[.157,.902,1.094,1.492,1.586,2.08])i("wood",F,V,0,j,.047,.044);for(let V=0;V<15;V++)i("wood",F,1.198+V*.069,0,j-.045,.046,.03,.397);if(n.id==="flat"){for(const D of[-1,1])i("dark",D*.129,1.628,.029,.032,.114,.014),i("brass",D*.737,1.657,.026,.01,1.111,.012),i("brass",D*.737,.568,.019,.01,.943,.01);i("brass",0,1.628,.04,.331,.164,.01),i("enamel",0,1.628,.046,.321,.154,.004);for(const D of[-1,1])i("brass",0,1.628+D*.064,.049,.289,.0028,.002),i("brass",D*.145,1.628,.049,.0028,.13,.002),p("brass",D*.127,1.628,.05,.006,.005,"n",12),i("dark",D*.127,1.628,.0529,.007,.0014,.001);const V=f2(),_=new Ys(V,{depth:3,bevelThickness:.9,bevelSize:1.2,bevelSegments:1,curveSegments:5});s(_.scale(.001,.001,.001),"brass",-.092,1.588,.048);const Y=new Zs(V,5);s(Y.scale(.001,.001,.001),"opal",-.092,1.588,.052);const S=x-.165;i("brass",S,1.31,.034,.131,.199,.025),i("dark",S,1.31,.05,.121,.189,.009),i("pilot",S,1.365,.055,.069,.006,.002);for(const D of[.018,.026,.034])s(new q0(D,.0016,4,16,Math.PI*1.36).rotateZ(-.56),"silver",S,1.295,.056);p("pilot",S,1.295,.056,.006,.002,"n",12)}}else{i(y?"wood":v,F,o/2,0,j-.025,o-.056,.039);for(const N of[-1,1]){const V=N*.026,_=y?"wood":"metal";i(v,F,.588,V,j-.106,.914,.021),i(v,F,(o+1.059)/2,V,j-.106,o-1.25,.02);for(const Y of[.135,1.041,o-.112])i(_,F,Y,N*.038,j-.069,.032,.018);y||i("cream",F,1.197,N*.038,j-.056,.067,.012),i("dark",F,o-.526,N*.04,j*.71,.548,.014);for(let Y=0;Y<8;Y++)i(Y===6&&!y?"rust":v,F,o-.743+Y*.064,N*.056,j*.697,.045,.021,.423*N);for(let Y=0;Y<3;Y++)i("metal",F+(Y-1)*j*.24,.616,N*.036,.015,.707,.013);for(const Y of[-1,1])for(const S of[.18,.993,o-.155])p("brass",F+Y*(j*.5-.091),S,N*.038,.008,.011,"n",6)}}for(const N of[-1,1])i(C,F+N*(j/2-.021),o/2,B,.042,o-.025,r?.03:.075),i(C,F,N<0?.061:o-.049,B,j,.076,r?.036:.076);const T=r?F-j*.5+.061:E1(n,k,0);if(!r||k===-1)for(const N of[-1,1]){const V=r?"silver":"brass";i("dark",T,1.036,B+N*.04,.059,.372,.016);for(const _ of[.9,1.175])p(V,T,_,B+N*.065,.016,.052);p(V,T,dn.height,B+N*dn.depth,dn.radius,dn.length,"v",10),r||p("brass",T,.805,N*.044,.022,.019,"n",12)}w()}const[[,z]]=K0({parts:a}),M=z.attributes.position,A=M.array.slice();M.setUsage(ht),z.boundingSphere=new bn(new de(n.x,n.y+o/2,n.z),Math.hypot(e*(b?1.53:1.04),o*.55));const I=new De(z,t);I.name="Door • "+n.name;let O=-1;function U(k){if(k===O)return!1;O=k;const j=h?1:n.axis==="x"?2:0;for(const{leaf:F,first:B,last:C}of u){const T=x1(n,F,k);for(let N=B+j;N<C;N+=3)M.array[N]=h?Math.min(A[N]+T,n.y+o-.024):A[N]+T}return M.clearUpdateRanges(),M.addUpdateRange(u[0].first,M.array.length-u[0].first),M.needsUpdate=!0,k===0||k===1}return U(1),{mesh:I,move:U}}function u2(n,t){const a=cn.map(m=>p2(m,t)),u=new jt;u.name="Shutters and gates";for(const{mesh:m}of a)u.add(m);return n.add(u),function(g){var e;let c=!1;for(let o=0;o<a.length;o++)a[o].move(((e=g==null?void 0:g.list[o])==null?void 0:e.f)??1)&&(c=!0);return c}}function d2(n,t){const a=new Dn().copy(new $0(.315,.315));let u=[];for(let c of[-1,1])for(let e=0;e<5;e++)u.push(21.43+e*1.11,2.524,-10+c*2.693);a.setAttribute("centre",new i0(new Float32Array(u),3)),a.instanceCount=10;const m=new De(a,new wt({uniforms:t,side:b0,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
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
  gl_FragColor=vec4(x,1.);}`}));m.frustumCulled=!1,n.add(m);const g=new Ho(new $e(.092,.092,2.39,20),new wt({uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let c=0;c<2;c++)g.setMatrixAt(c,new Ke().makeTranslation(26.84,1.705,-10+(c?-.677:.677)));n.add(g)}const h2={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function m2(n,t){const a=[],u=[],m=Math.PI;let g=0;function c(d,w){w.translate(ka,0,0),a.push({g:w,o:{},mat:h2[d],gain:.932+.061*Math.cos(g)}),g+=w.attributes.position.count}function e(d,w,z,M,A,I,O,U=0,k=0,j=0){const F=new mt(A,I,O);(U||k||j)&&F.applyMatrix4(new Ke().makeRotationFromEuler(new x0(U,k,j))),c(d,F.translate(w,z,M))}function o(d,w,z,M,A=7){const I=new de(...z).sub(new de(...w)),O=new $e(M,M,I.length(),A);O.applyQuaternion(new Yt().setFromUnitVectors(new de(0,1,0),I.normalize())),c(d,O.translate(...w.map((U,k)=>(U+z[k])*.5)))}function v(d,w,z,M,A,I,O=!1){const U=new q0(A,I,4,16);O&&U.rotateY(m/2),c(d,U.translate(w,z,M))}e("black",0,1.043,0,2.042,.276,8.379),e("blue",0,1.189,0,2.264,.143,8.611),e("cream",0,1.255,0,2.299,.053,8.61),e("black",0,.712,0,1.652,.592,2.419),e("oxblood",0,2.172,-1.597,1.686,1.831,5.105),e("cream",0,2.056,-1.615,1.714,.202,5.115),e("metal",0,3.106,-1.611,1.771,.109,5.236),e("black",0,3.181,-.311,.55,.116,.511),o("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),o("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const d of[-3.282,-1.956]){o("black",[0,3.132,d],[0,3.199,d],.571,16);for(let w=-6;w<=6;w++)e("metal",w*.079,3.205,d,.029,.042,2*Math.sqrt(.296-(w*.079)**2))}e("red",0,2.421,2.143,2.107,2.309,2.361),e("metal",0,3.604,2.166,2.236,.116,2.688),e("cream",0,2.05,2.141,2.144,.217,2.395),e("red",0,1.854,3.735,2.005,1.151,.923),e("cream",0,2.384,3.756,2.026,.093,.936),e("red",0,3.629,3.401,2.281,.061,.404,-.116),e("black",0,2.995,3.355,1.914,.881,.08);for(const d of[-1,1]){e("glass",d*.473,2.997,3.401,.864,.789,.025),e("black",d*1.075,2.994,2.437,.067,.908,1.363),e("glass",d*1.118,2.995,2.437,.033,.804,1.261),e("silver",d*1.136,2.987,2.477,.026,.828,.047),e("metal",d*1.084,2.417,1.384,.094,1.989,.638),e("blue",d*1.147,2.418,1.384,.037,1.947,.574),e("glass",d*1.172,2.965,1.384,.023,.819,.453),o("silver",[d*1.178,2.163,1.538],[d*1.178,2.163,1.296],.019),o("black",[d*.799,2.574,3.432],[d*.32,3.124,3.432],.016),o("metal",[d*.194,2.971,3.434],[d*.548,3.349,3.434],.017),o("cream",[d*.805,3.636,2.69],[d*.805,3.712,2.69],.061),o("brass",[d*.805,3.736,2.526],[d*.805,3.736,2.996],.052),o("black",[d*.805,3.736,2.996],[d*.805,3.736,3.081],.093),e("cream",d*.471,1.859,4.209,1.043,.172,.029,0,0,d*.376),e("cream",1.013*d,2.045,3.755,.035,.212,.913);const w=.692*d;o("black",[w,2.146,4.18],[w,2.146,4.288],.138,12),v("silver",w,2.146,4.296,.132,.021),o("lamp",[w,2.146,4.284],[w,2.146,4.303],.113,12),o("black",[w,1.658,4.212],[w,1.658,4.271],.068,10),o("marker",[w,1.658,4.261],[w,1.658,4.274],.049,10),o("marker",[w,2.774,-4.219],[w,2.774,-4.134],.084,10);for(let M=0;M<5;M++){const A=.457-M*.998;e("metal",d*.864,2.588,A,.046,.764,.904),e("black",d*.897,2.588,A,.022,.671,.824),e("red",d*.866,1.632,A,.056,.537,.906);for(let I=0;I<7;I++)e(I===1?"rust":"blue",d*.921,2.319+.091*I,A,.064,.035,.785,0,0,.28*d);e("silver",d*.899,1.823,A,.023,.031,.21)}for(let M=0;M<7;M++){const A=.823-.802*M;o("metal",[1.095*d,1.263,A],[1.095*d,2.105,A],.019),o("rust",[1.095*d,1.27,A],[1.095*d,1.407,A],.047)}o("yellow",[d*1.095,2.105,-4.067],[d*1.095,2.105,.839],.026);for(let M=0;M<4;M++)e("silver",d*1.134,.518+M*.201,1.396,.127,.047,.534);o("yellow",[d*1.185,1.154,1.829],[d*1.185,2.396,1.829],.022),o("rust",[d*.89,.671,-1.051],[d*.89,.671,1.05],.155,10),e("red",0,.856,d*4.206,2.164,.589,.174),e("black",0,.529,d*4.259,1.917,.182,.099),e("black",0,.785,d*4.484,.324,.35,.453),e("rust",0,.782,d*4.669,.42,.29,.129);for(let M=-4;M<=4;M++)e(M%2?"yellow":"black",M*.226,.661,d*4.311,.222,.19,.037,0,0,-.482);for(const M of[-1,1])o("black",[M*.698,.965,d*4.27],[M*.698,.965,d*4.511],.088),o("metal",[M*.698,.965,d*4.506],[M*.698,.965,d*4.57],.15,10),o("rubber",[M*.392,.939,d*4.26],[M*.346,.536,d*4.497],.027),o("brass",[M*.346,.526,d*4.497],[M*.386,.484,d*4.468],.038);const z=d*2.537;e("metal",0,.8,z,1.673,.248,2.286);for(const M of[-1,1]){e("metal",M*.94,.621,z,.145,.232,1.751);for(let A=0;A<4;A++)e("rust",M*.951,.711+A*.063,z,.174,.037,.726-A*.097);e("metal",M*.929,.848,z,.212,.097,.434)}}e("black",0,2.108,4.242,.778,.323,.061);for(const d of[-1,1]){const w=d*.139;for(const z of[1.99,2.225])e("cream",w,z,4.282,.18,.033,.026);e("cream",w+.085,2.107,4.283,.032,.238,.024),d<0?e("cream",w-.085,2.107,4.283,.032,.238,.024):e("cream",w,2.107,4.283,.181,.028,.022)}const f=.397,x=.219+f;for(const d of[-3.319,-1.755,1.755,3.319]){const w=g*3;o("black",[-.718,x,d],[.718,x,d],.087,8);for(const z of[-1,1]){o("black",[.465*z,x,d],[.654*z,x,d],f,16),v("silver",z*.604,x,d,.368,.032,!0),o("rust",[.652*z,x,d],[.745*z,x,d],.148,9);for(let M=0;M<8;M++){const A=M*m/4;o("metal",[z*.691,x+.134*Math.sin(A),d+.134*Math.cos(A)],[z*.691,x+.344*Math.sin(A),d+.344*Math.cos(A)],.033,5)}e("yellow",.716*z,x+.276,d,.022,.094,.062)}u.push({first:w,last:g*3,z:d})}const[[,h]]=K0({parts:a}),r=h.attributes.position,y=h.attributes.normal,b=r.array.slice(),l=y.array.slice();r.setUsage(ht),y.setUsage(ht),h.boundingSphere=new bn(new de(ka,1.92,0),5.38);const s=new De(h,t);s.name="Hẻm Tàu • 03",n.add(s);let i=NaN;function p(d,w){const{z}=Xi(d);if(i===z)return;const M=(z+33.81)/f,A=Math.cos(M),I=Math.sin(M);for(let O=2;O<u[0].first;O+=3)r.array[O]=b[O]+z;for(const O of u)for(let U=O.first+1;U<O.last;U+=3){const k=b[U]-x,j=b[U+1]-O.z;r.array[U]=x+A*k-I*j,r.array[U+1]=z+O.z+A*j+I*k,y.array[U]=A*l[U]-I*l[U+1],y.array[U+1]=A*l[U+1]+I*l[U]}y.clearUpdateRanges(),y.addUpdateRange(u[0].first,y.array.length-u[0].first),r.needsUpdate=y.needsUpdate=!0,h.boundingSphere.center.z=z,i=z}return p(0),p}function v2(n,t){const a=new jt;a.name="M1 • suburban express",n.add(a),a.position.z=os;let u;function m(){const g=[];function c(f,x,h,r,y){g.push({g:x.translate(h,r,y),mat:X0[f],gain:.98,o:{}})}const e=(f,x,h,r,y,b,l)=>c(f,new mt(y,b,l),x,h,r),o=(f,x,h,r,y,b=.025)=>c(f,new $e(b,b,y,8),x,h,r),v=f=>{const[[,x]]=K0({parts:g}),h=x.attributes.params;for(let y=0;y<h.count;y++)h.setX(y,-3);const r=new De(x,t);return r.name=f,a.add(r),g.length=0,r};e("rubber",0,-.084,0,15.55,.15,2.95),e("cream",0,2.713,0,15.56,.139,2.96),e("bluePaint",0,2.917,0,14.72,.31,2.55);for(const f of[-1,1]){e("midnight",f*7.705,1.33,0,.125,2.69,2.91),e("black",f*7.705,-.294,0,.107,.473,2.84),e("ivory",f*7.79,1.26,0,.049,2.46,2.42),e("midnight",f*7.83,1.6,0,.04,1.19,2.25),e("led",f*7.866,.52,.825,.015,.158,.364),e("alarm",f*7.866,.52,-.825,.015,.123,.264),e("led",0,2.605,f*.897,14.83,.046,.132),e("metal",0,2.413,f*.728,14.77,.051,.048);for(let x=-9;x<=9;x++){const h=x*.741;o("black",h,2.307,f*.728,.219,.012),c("mustard",new q0(.089,.015,6,14),h,2.091,f*.728)}for(const x of[-1,1]){const h=x*1.441;e("ivory",f*4.382,.444,h,6.654,.896,.087),e("bluePaint",f*4.382,.598,h-.061*x,6.647,.247,.069),e("yellow",f*4.382,.824,h-.061*x,6.647,.032,.067),e("bluePaint",f*4.382,.598,h+.061*x,6.647,.247,.069),e("ivory",f*4.382,2.375,h,6.654,.624,.087),e("midnight",f*4.377,2.144,h,6.639,.178,.109);for(let r=0;r<4;r++){const y=f*(1.17+r*2.132);e("midnight",y,1.494,h,.233,1.258,.113),e("metal",y,1.487,h,.073,1.256,.126)}e("bluePaint",f*4.33,.49,x*1.092,5.85,.144,.505),e("bluePaint",f*4.33,.72,x*1.322,5.85,.463,.113);for(let r=0;r<9;r++)e("black",f*(1.731+.647*r),.57,x*1.092,.016,.011,.504);for(const r of[1.169,3.445,6.912])o("metal",f*r,1.364,x*.796,2.628);for(const r of[5.14,6.38])c("black",new $e(.372,.372,.138,20).rotateX(Math.PI/2),f*r,-.478,x*.72)}}e("midnight",0,1.31,1.44,2.135,2.631,.091),e("midnight",0,2.45,-1.44,2.19,.413,.094),e("led",0,2.414,-1.38,1.18,.055,.013),e("led",0,2.414,-1.5,1.18,.055,.013),v("M1 · body"),u=[-1,1].map(f=>{e("metal",0,.361,0,1.044,.722,.062),e("bluePaint",0,.481,0,1.044,.19,.073),e("metal",0,2.14,0,1.044,.222,.062);for(const x of[-1,1])e("metal",x*.478,1.416,0,.087,1.502,.069),e("rubber",x*.438,1.397,0,.031,1.346,.074),e("mustard",x*.505,1.073,0,.03,2.052,.076);return e("rubber",0,2.01,0,.856,.051,.073),e("rubber",0,.734,0,.856,.046,.073),v("M1 · sliding door "+f)})}return(g,c)=>{if(a.visible=!!g||c.z>180,!a.visible)return;u||m(),a.position.x=(g==null?void 0:g.x)??as(c).x;const e=.529+.989*((g==null?void 0:g.open)??0);u[0].position.set(-e,0,-1.33),u[1].position.set(e,0,-1.33)}}const g2={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},Jn=.646,k1=.636,fn=(...n)=>new de(...n),I0=(n,t,a)=>{const u=Math.min(1,Math.max(0,(a-n)/(t-n)));return u*u*(3-2*u)};function b2(){const n=[],t=[];let a=0;function u(x,h,r,y,b){x.translate(r,y,b),n.push({g:x,mat:g2[h],gain:1,o:{}}),a+=x.attributes.position.count*3}function m(x,h,r,y,b,l,s){u(new mt(b,l,s),x,h,r,y)}function g(x,h,r,y,b,l,s=!1,i=12){const p=new $e(b,b,l,i);s&&p.rotateZ(Math.PI/2),u(p,x,h,r,y)}function c(x){const h=a,r=new Ke;return x(),t.push({start:h,end:a,m:r}),r}const e=Gi.map((x,h)=>{const r=h%2?"orange":"yellow",y=c(()=>{g("iron",0,-.098,0,.179,.188),m(r,0,-.013,0,.284,.184,.213),g("wire",0,0,0,.14,.324,!0,18);for(const p of[-1,1])g("silver",p*.162,0,0,.103,.038,!0)}),b=[Jn,k1].map((p,d)=>c(()=>{m(r,0,p/2,0,.144,p,.118),m("iron",0,p*.518,-.067,.099,p*.639,.022),g("wire",-.084,p*.516,.017,.018,p*.839,!1,7),g("silver",.094,p*.509,0,.022,p*.712,!1,7),g("brass",.094,p*.647,0,.028,p*.215);for(const w of[.135,p-.139])m("wire",0,w,0,.218,.03,.129);g("iron",0,p,0,d?.099:.128,.206,!0,16);for(const w of[-1,1])g(r,w*.113,p,0,d?.073:.109,.033,!0),g("silver",w*.133,p,0,.049,.021,!0),g("wire",w*.149,p,0,.022,.013,!0,6)})),l=c(()=>{g("iron",0,-.088,0,.076,.114),g("silver",0,-.143,0,.069,.066),m("wire",0,-.183,0,.234,.064,.143),m("led",0,-.182,.073,.057,.014,.006),m("led",0,-.182,-.073,.057,.014,.006)}),s=[-1,1].map(p=>c(()=>{m("silver",0,-.238,0,.026,.105,.059),m("brass",-p*.01,-.28,0,.02,.023,.059)})),i=c(()=>{m("wire",0,0,0,.138,.025,.133),m("silver",0,.014,0,.103,.006,.092);for(const p of[-1,1])m("brass",0,0,p*.066,.104,.012,.007)});return{cell:x,base:y,links:b,wrist:l,fingers:s,die:i}}),o=[-1,1].map(x=>c(()=>{m("face",0,1.2,0,.104,2.388,.937);for(const h of[-1,1]){m("enamel",h*.052,.626,0,.028,.952,.81),m("wire",h*.052,1.794,0,.031,.744,.805);for(let r=0;r<8;r++)m("iron",h*.075,1.51+r*.082,0,.032,.047,.769);m("chalk",h*.057,1.27,0,.024,.089,.942),m("wire",h*.081,1.269,0,.027,.021,.941);for(let r=0;r<8;r++)m(r%2?"yellow":"wire",h*.057,.12,(r-3.5)*.111,.03,.087,.111);m("brass",h*.087,.911,-x*.337,.038,.332,.039),m("hot",h*.058,2.229,-x*.301,.015,.018,.236)}m("wire",0,1.2,-x*.472,.114,2.395,.022)})),v=c(()=>{for(let x=0;x<5;x++){const h=x*.127;m(x===0?"led":"silver",.532*Math.cos(h),.532*Math.sin(h),0,.034,.048,.049)}}),[[,f]]=K0({parts:n});return f.boundingSphere=new bn(fn(38.16,1.43,29.15),9.87),{g:f,bones:t,arms:e,door:o,halo:v}}function x2(n,t){const{base:a,links:u,wrist:m,fingers:g,die:c,cell:[e,o,v]}=n,f=I0(.035,.081,t)-I0(.532,.58,t),x=I0(.143,.449,t)-I0(.641,.951,t),h=I0(.082,.207,t)-I0(.385,.509,t)+I0(.582,.708,t)-I0(.891,1,t),r=fn(e,1.495,o-.417*v),y=fn(e+1.028*(x-.5),1.419+.316*h,o+.295*v),b=y.clone().sub(r),l=b.length();b.divideScalar(l);const s=fn(b.z,0,-b.x).normalize(),i=fn().crossVectors(b,s),p=(Jn*Jn-k1*k1+l*l)/(2*l),d=r.clone().addScaledVector(b,p).addScaledVector(i,Math.sqrt(Math.max(0,Jn*Jn-p*p)));function w(M,A,I){const O=fn().subVectors(I,A).normalize();M.makeBasis(s,O,fn().crossVectors(s,O)).setPosition(A)}a.makeRotationY(Math.atan2(b.x,b.z)).setPosition(r),w(u[0],r,d),w(u[1],d,y),m.makeTranslation(y.x,y.y,y.z);for(let M=0;M<2;M++)g[M].makeTranslation(y.x+(M*2-1)*(.116-.027*f),y.y,y.z);const z=t>.065&&t<.551;c.makeTranslation(z?y.x:e-.514,z?y.y-.297:1.12,y.z)}function y2(n,t){const{g:a,bones:u,arms:m,door:g,halo:c}=b2(),e=new De(a,t);e.name="Assembly • two-link arms, transfer halo and secure sliding gate",n.add(e);const{position:o,normal:v}=a.attributes;o.setUsage(ht),v.setUsage(ht);const f=o.array,x=v.array,h=f.slice(),r=x.slice();let y=null,b=0,l=0,s=0,i=!0;function p(d,w={}){var U;const z=y===null?0:Math.min(.12,Math.max(0,d-y));y=d;const M=w.authorized?1:0,A=s;s+=Math.max(-z*1.73,Math.min(z*1.73,M-s));const I=Math.min(1,Math.max(0,w.supply??1));l+=z*I*(w.chips?.364:.214),b+=z*I*(w.upload?3.3:.415);const O=(U=w.body)==null?void 0:U.p;if(!(!i&&O&&(O.x<21||O.z<10||O.z>46))&&!(!i&&!I&&s===A)){i=!1;for(let k=0;k<m.length;k++)x2(m[k],(l+k*.284)%1);for(let k=0;k<2;k++)g[k].makeTranslation(45.6,0,29+(k*2-1)*(.475+I0(0,1,s)*.979));c.makeRotationZ(b).setPosition(40.593,1.5,32.592);for(const{start:k,end:j,m:F}of u){const B=F.elements;for(let C=k;C<j;C+=3){const T=h[C],N=h[C+1],V=h[C+2],_=r[C],Y=r[C+1],S=r[C+2];for(let D=0;D<3;D++)f[C+D]=T*B[D]+N*B[D+4]+V*B[D+8]+B[D+12],x[C+D]=_*B[D]+Y*B[D+4]+S*B[D+8]}}o.needsUpdate=v.needsUpdate=!0}}return p(0),p}const t1=0,n1=1,Wn=2;function w2(n,t,a){if(t==="outbound"||t==="inbound"){if(!a||a.dir!==-1)return Wn;if(t==="outbound"){if(a.from!==n||a.done>=a.outSpan)return Wn}else{if(a.to!==n||a.done<a.outSpan)return Wn;if(a.remaining>=a.inSpan+17)return a.remaining<a.inSpan+25?n1:Wn}return a.crossingBusy?n1:t1}return(a==null?void 0:a.from)!==n||a.dir!==t||a.crossingBusy?t1:a.phase==="up"&&a.vertical>.85?n1:a.phase==="merge"?Wn:t1}function k2(){const n=[];function t(u,m=0){u.setAttribute("tag",new Lt(new Int8Array(u.attributes.position.count).fill(m),1)),n.push(u)}const a=(u,m,g,c,e,o)=>t(new mt(u,m,g).translate(0,c,e),o);a(.079,.35,.078,.52,0,-3),a(.165,.037,.1,.686,0,-3),a(.317,.766,.155,0,0),a(.296,.738,.015,0,.082,-2),a(.274,.718,.011,0,.092);for(let u=0;u<3;u++){const m=(1-u)*.231;t(new $e(.102,.106,.031,16).rotateX(Math.PI/2).translate(0,m,.108),-1),t(new Qs(.089,16).translate(0,m,.125),u+1),t(new $e(.107,.107,.101,12,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).translate(0,m,.153))}return uo(n)}function M2(n,t){const a=[];for(const o of ss){let b=function(i,p,d,w,z,M=1){const A=new Ke().makeRotationY(z);A.scale(new de(M,M,M)).setPosition(f+p*r+w*y,h+d,x-p*y+w*r),a.push({st:o,role:i,matrix:A})};const{yaw:v,deckX:f,deckZ:x,y:h}=o,r=Math.cos(v),y=Math.sin(v);for(const i of[-1,1])b(i,.709,1.59,-i*1.422,v+(i<0?Math.PI:0),.68);b("inbound",-1.01,2.13,1.422,v);const l=Io(o.s-o.before,hi-.07),s=new Ke().makeRotationY(l.yaw).setPosition(l.x,l.y+1.74,l.z);a.push({st:o,role:"outbound",matrix:s})}const u=k2(),m=new i0(new Uint8Array(a.length),1);m.setUsage(ht),u.setAttribute("aspect",m);const g=new wt({uniforms:t,side:b0,vertexShader:`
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
 `}),c=new Ho(u,g,a.length);c.name="Skyway · merge signals",c.frustumCulled=!1;const e=new jt;return e.add(c),n.add(e),(o,v)=>{const f=v==null?void 0:v.position;if(c.count=0,!f||f.y>10)for(const{st:x,role:h,matrix:r}of a){if(f&&(x.deckX-f.x)**2+(x.deckZ-f.z)**2>48**2)continue;const y=c.count++;c.setMatrixAt(y,r);const b=w2(x,h,o),l=h==="inbound"?0:h==="outbound"?3:h===1?6:9;m.setX(y,l+b)}c.visible=c.count>0,c.visible&&(c.instanceMatrix.needsUpdate=m.needsUpdate=!0)}}function z2(n,t,a){const u=[],m=[],g=Math.PI*2;function c(d,w,z,M){u.push(...w,...z,...M),m.push(d,d,d)}function e(d,w,z){for(let M=0;M<w.length;M++){const A=(M+1)%w.length;c(d,w[M],z[M],z[A]),c(d,w[M],z[A],w[A])}}function o(d,w){for(let z=1;z<w.length-1;z++)c(d,w[0],w[z],w[z+1])}function v(d,w){const z=I=>w.map(([O,U,k])=>[I*k,U,O]),M=z(-1),A=z(1);e(d,M,A),o(d,M),o(d,A.reverse())}const f=(d,w,z,M,A,I,O=0)=>Array.from({length:d},(U,k)=>{const j=O+k*g/d;return[w+A*Math.cos(j),z,M+I*Math.sin(j)]});for(const d of[-.59,.59]){const w=z=>Array.from({length:8},(M,A)=>[z,.26+.26*Math.cos(A*g/8),d+.26*Math.sin(A*g/8)]);e(0,w(-.055),w(.055));for(const z of[-.055,.055])o(7,[[z,0,d-.26],[z,.52,d-.26],[z,.52,d+.26],[z,0,d+.26]])}v(1,[[-.432,.19,.112],[.198,.19,.143],[.763,.55,.151],[.753,.724,.179],[-.018,.745,.193]]),v(8,[[-.645,.251,.073],[-.291,.215,.119],[-.346,1.01,.208],[-.619,1.03,.135]]);const x=f(6,0,.715,.083,.163,.15),h=f(6,0,1.271,-.031,.212,.176);e(2,x,h),o(2,h);const r=f(5,0,1.272,-.063,.115,.122,-Math.PI/2),y=f(5,0,1.486,-.071,.158,.188,-Math.PI/2);e(3,r,y),o(3,r);for(let d=0;d<5;d++)c(3,y[d],y[(d+1)%5],[0,1.626,-.057]);for(const d of[-1,1]){const w=f(3,d*.176,.575,-.244,.089,.104,-Math.PI/2),z=f(3,d*.167,.27,-.193,.09,.179,-Math.PI/2);e(9,w,z);const M=f(3,d*.219,1.019,-.143,.082,.1,Math.PI/2),A=f(3,d*.19,.992,-.444,.063,.062,Math.PI/2).map(([I,O,U])=>[I,O+U+.444,-.444]);e(2,M,A),o(2,A);for(let I=0;I<3;I++){const O=(I+1)%3;c(9,w[I],w[O],[d*.116,.802,.143]),c(2,M[I],M[O],[d*.176,1.273,-.026])}}v(4,[[.477,.707,.247],[.883,.707,.247],[.883,1.182,.247],[.477,1.182,.247]]);function b(d,w,z,M,A,I){const O=[-M/2,z-A/2,w],U=[M/2,z-A/2,w],k=[M/2,z+A/2,w],j=[-M/2,z+A/2,w];c(d,O,U,k),c(d,k,j,O),c(d,O,j,[-M/2,z,w-I*.106]),c(d,k,U,[M/2,z,w-I*.106])}b(5,-.634,.946,.262,.118,-1),b(6,.765,.613,.252,.098,1);const l=new $t;l.setAttribute("position",new kt(u,3)),l.setAttribute("piece",new Vn(m,1)),l.computeVertexNormals();const s=d=>new i0(new Float32Array(a*d),d).setUsage(ht);l.setAttribute("trim",s(3));const i=new wt({glslVersion:gn,side:b0,uniforms:t,vertexShader:`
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
   }`}),p=new Ho(l,i,a);return p.name="Skyway · distant",p.count=0,p.frustumCulled=!1,p.instanceColor=s(3),p.instanceMatrix.setUsage(ht),n.add(p),p}function P2(n){if(n.userData.monitor)return!1;const{x:t,y:a,z:u}=n.position;return a>=8?!0:!(n.matrixWorld.elements[9]>(a<3.2?0:.08)||u>-15&&u<15&&(t>-8&&t<14.1||t>20.1&&t<28.1||t>32&&t<42)||u>15&&u<23&&t>14&&t<20.1&&(a<3.2||u>17)||u>24&&t>28||u>23&&t>-8&&t<13.15&&(u<29||u>39))}function S2(){const n=vi(0,1),t=Math.ceil(oo),a=oo/t;for(const g of[-1,1]){const c=new Float32Array(t+1);for(let v=0;v<t;v++)c[v+1]=c[v]+a/Math.min(g>0?7.38:7.71,gi((v+.5)*a,g));const e=c[t];let o=0;for(const v of n)if(v.dir===g){const f=(o+.5)/bi;o++,v.clock=c,v.phase=e*(.51*v.s/oo+.49*f)}}let u,m;return(g,c=0)=>{const e=Math.sqrt(1-.31*Math.max(0,Math.min(1,c)));u===void 0||g<u?m=g:m+=(g-u)*e,u=g;for(const o of n){const v=o.clock,f=v[t],x=((o.phase+m*o.dir)%f+f)%f;let h=0,r=t;for(;r-h>1;){const b=h+r>>1;v[b]<=x?h=b:r=b}const y=a/(v[r]-v[h]);o.speed=y*e,o.s=a*h+(x-v[h])*y}return n}}function A2(n,t,a,u){const m={},g={},c={},e=new x0(0,0,0,"YXZ"),o=new Ke,v=Math.round(oo/(2*Math.PI*.26))*2*Math.PI/oo;let f,x;return(h,r,y,b)=>{var s;if(f&&(f.visible=!1,f.count=0),!y||!b||!P2(y))return;const l=(h==null?void 0:h.traffic)??(x??(x=S2()))(r,(s=t.rain)==null?void 0:s.value);for(const i of l){if(i.visible)continue;const{s:p,dir:d,style:w,speed:z}=i,M=.078*Math.sin(w*13.18)+.032*Math.sin(p*.32);if(Io(p,d*(mi+M),d,m),!Co(b,m.x,m.y+.82,m.z,null))continue;Io(p+d*.59,0,d,g),Io(p-d*.59,0,d,c);const A=Math.asin((g.y-c.y)/1.18),I=g.yaw-c.yaw,O=Math.atan2(Math.sin(I),Math.cos(I))/1.18,U=Math.atan(z*z*O/9.81);o.makeRotationFromEuler(e.set(A,m.yaw,U)).setPosition(m.x,m.y,m.z),f??(f=z2(n,t,a.length));const k=f.count++;f.setMatrixAt(k,o),f.setColorAt(k,a[w]);const j=i.kind==="delivery"?2:i.kind==="scooter"?1:0;f.geometry.attributes.trim.setXYZ(k,j*3+w%3,u(i,r),d*p*v)}f!=null&&f.count&&(f.visible=!0,f.instanceMatrix.needsUpdate=f.instanceColor.needsUpdate=f.geometry.attributes.trim.needsUpdate=!0)}}const St=Math.PI,bt=(...n)=>new de(...n);function j2(n,t){const a=new wt({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,fragmentShader:t.fragmentShader});a.vertexShader=t.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const u=[];function m(S,D){u.push({g:D,mat:X0[S],o:{},gain:1})}function g(S){const D=new De(K0({parts:u})[0][1],a);return S.add(D),u.length=0,D}const c=(S,D,$,G,W,Z,P,R=0)=>m(S,new mt(W,Z,P).rotateX(R).translate(D,$,G)),e=(S,D,$,G,W,Z,P,R=0)=>m(S,new At(1,18,10).scale(W,Z,P).rotateX(R).translate(D,$,G));function o(S,D,$,G,W=10){const Z=bt(...$).sub(bt(...D)),P=bt(...D).lerp(bt(...$),.5);m(S,new $e(G,G,Z.length(),W).applyQuaternion(new Yt().setFromUnitVectors(bt(0,1,0),Z.normalize())).translate(...P.toArray()))}function v(S,D,$,G,W,Z,P=St*2){m(S,new q0(W,Z,9,36,P).rotateY(St/2).translate(D,$,G))}const f=new De(new $0(1.02,2.16).rotateX(-St/2),new wt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function x(S){const D=new jt,$=new jt,G=new jt;D.name=S,$.name="frame",G.name="steer",n.add(D),D.add($),$.add(G),G.position.z=-.59;const W=f.clone();return W.position.y=.012,D.add(W),{root:D,frame:$,steer:G}}function h(S,D){const $=g(S.frame),G=$.clone();S.steer.add(G),$.position.set(0,D,.59),G.position.set(0,D,0),$.name="back",G.name="front",S.back=$,S.front=G}const r=wi(),y=new Js({color:new it(8,2.15,.022)}),b=new At(1,10,6).scale(.04,.026,.022);function l(S,D=!1){for(const $ of[!0,!1]){const G=new De(b,y);G.name=$?"turn.front":"turn.rear",G.visible=!1,$?(G.position.set(0,D?.88:.92,D?-.256:.007),S.steer.add(G),S.indicatorFront=G):(G.position.set(0,D?.669:.59,D?.833:.787),S.frame.add(G),S.indicatorRear=G)}return S}function s(S){const D=S?"paint":"red",$=S?"led":"brass",G=x(ga[S][2]),{frame:W,steer:Z}=G;v("rubber",0,0,0,.206,.054),v("metal",0,0,0,.154,.013);for(let P=0;P<36;P++){const R=P*St/18,H=Math.sin(R),K=Math.cos(R);c("black",0,K*.258,H*.258,.063,.006,.014,R),P%3===0&&o(S?"black":"metal",[0,0,0],[0,K*.154,H*.154],S?.012:.006,6)}o("ash",[-.032,0,0],[.032,0,0],.087,18),o("brass",[-.072,0,0],[.072,0,0],.034);for(const P of[-1,1])v($,P*.034,0,0,.155,.004);h(G,.26);for(const P of[-1,1])o("black",[P*.075,.27,0],[P*.075,.69,.104],.029),o("metal",[P*.075,.29,0],[P*.075,.425,.034],.031),o("black",[P*.075,.57,.07],[P*.075,.998,.142],.023),o("metal",[0,1,.142],[P*.32,1.01,.166],.017),o("rubber",[P*.202,1.01,.166],[P*.33,1.01,.166],.026),o("metal",[P*.193,1.03,.154],[P*.292,1.18,.074],.008),e("black",P*.29,1.18,.06,.073,.047,.026),e("metal",P*.29,1.18,.074,.064,.039,.017),e("black",P*.139,.92,.06,.048,.033,.054),e("mustard",P*.139,.92,.015,.04,.026,.023);v(D,0,.26,0,.298,.062,St*.924),e(D,0,.69,.122,.172,.304,.081,.23),e("black",0,.981,.089,.145,.114,.112),e(S?"led":"bulb",0,.986,.007,.101,S?.036:.077,.05),c("metal",0,1.038,.17,.152,.071,.07,-.49),c("led",0,1.052,.199,.128,.042,.007,-.49);for(let P=0;P<6;P++)c("black",-.049+P*.019,1.052,.204,.008,.019,.005,-.49);g(Z),c("black",0,.238,-.058,.394,.089,.653),c(D,0,.326,-.36,.28,.109,.31,.61),e(D,0,.509,.318,.227,.21,.478,-.074),e("black",0,.68,.295,.212,.091,.422,-.063),e("rubber",0,.703,.297,.199,.082,.411,-.064),e("alarm",0,.59,.751,.135,.046,.034),c("ivory",0,.449,.813,.162,.103,.015,-.24);for(let P=0;P<7;P++)c("black",-.066+.022*P,.448,.823,.012,.04,.008,-.24);for(const P of[-1,1]){e("black",P*.158,.59,.753,.05,.035,.038),e("mustard",P*.158,.59,.78,.04,.026,.022),o("metal",[P*.084,.26,.59],[P*.084,.32,.032],.032),o("metal",[P*.12,.26,.59],[P*.12,.627,.46],.021),o("rebar",[P*.18,.702,.584],[P*.18,.817,.856],.016);for(let R=0;R<8;R++)v("metal",P*.121,.338+R*.022,.57-R*.008,.026,.005),c("black",P*.213,.464,.209+R*.027,.009,.055,.013,-.4);o($,[P*.219,.551,.115],[P*.219,.566,.451],.008),c("rubber",P*.192,.275,-.11,.088,.018,.267)}for(let P=0;P<5;P++)o("metal",[-.18,.759+P*.014,.76+P*.024],[.18,.759+P*.014,.76+P*.024],.009);if(S){c("midnight",0,.407,.043,.36,.24,.21);for(let P=0;P<4;P++)c("led",0,.421+P*.024,-.066,.096,.011,.007)}else{o("metal",[.148,.211,.185],[.148,.343,.807],.065,16),o("black",[.148,.343,.807],[.148,.352,.845],.044);for(let P=0;P<6;P++)c("metal",0,.317+.023*P,.06,.306,.013,.191)}return g(W),l(G)}function i(){const S=x("Skyway · Xe đạp điện"),{frame:D,steer:$}=S;v("rubber",0,0,0,.294,.033),v("metal",0,0,0,.263,.012),o("midnight",[-.048,0,0],[.048,0,0],.074,20),o("metal",[-.079,0,0],[.079,0,0],.018),v("metal",-.058,0,0,.094,.009);for(let P=0;P<8;P++){const R=P*.25*St,H=Math.cos(R),K=Math.sin(R);o("ash",[-.058,.063*H,.063*K],[-.058,.092*H,.092*K],.007,5),o("black",[-.068,.094*H,.094*K],[-.065,.094*H,.094*K],.004,5)}for(let P=0;P<32;P++){const R=P*St/16;c("black",P%2?.013:-.013,.322*Math.cos(R),.322*Math.sin(R),.018,.006,.012,R)}for(const P of[-1,1]){v("cream",P*.029,0,0,.28,.003),v("brass",P*.046,0,0,.064,.005);for(let R=0;R<12;R++){const H=(R*2+(P+1)/2)*St/12,K=H+(R%2?-.44:.44);o("metal",[P*.033,.067*Math.cos(K),.067*Math.sin(K)],[0,.26*Math.cos(H),.26*Math.sin(H)],.0022,4)}c("mustard",0,P*.218,0,.014,.023,.068)}h(S,.327);for(const P of[-1,1]){o("mustard",[P*.064,.327,0],[P*.054,.71,.055],.017),o("metal",[P*.054,.71,.055],[0,.755,.074],.016),o("black",[0,.795,.078],[P*.099,.778,.002],.009,6),o("metal",[0,.985,.119],[P*.218,1.023,.166],.014),o("rubber",[P*.206,1.023,.166],[P*.334,1.023,.166],.021),o("brass",[P*.33,1.023,.166],[P*.338,1.023,.166],.022),o("metal",[P*.186,1.023,.159],[P*.278,1.008,.111],.006);const R=new R0([[P*.195,1.018,.147],[P*.12,.972,.042],[P*.071,.823,.064],[P*.063,.454,.026]].map(H=>bt(...H)));m("rubber",new W0(R,9,.004,4)),o("rebar",[P*.064,.327,0],[P*.086,.741,-.122],.007,6),e("black",P*.121,.88,-.238,.047,.034,.023),e("mustard",P*.121,.88,-.249,.04,.026,.022);for(const H of[-.245,.002])o("black",[P*.151,.742,H],[P*.151,.95,H],.007,6)}o("black",[0,.713,.055],[0,.986,.119],.022),c("midnight",-.058,.416,.025,.035,.052,.061,-.23),c("brass",-.079,.424,.026,.008,.029,.039,-.23),o("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const P of[-1,1]){for(let R=0;R<5;R++){const H=P*(.222+R*.022);o("black",[H,1.023,.166],[H+P*.005,1.023,.166],.022,8)}c("midnight",P*.203,1.028,.163,.042,.047,.049),c(P===1?"red":"green",P*.203,1.039,.189,.026,.014,.007)}v("paint",0,.327,0,.344,.013,St),c("paint",0,.74,-.121,.313,.022,.257);for(const P of[.78,.83,.88,.945])for(const R of[-1,1])c("metal",R*.151,P,-.121,.008,.008,.25),c(P===.945?"mustard":"metal",0,P,-.121+R*.124,.31,.009,.009);for(let P=-3;P<=3;P++){c("metal",P*.04,.843,-.245,.004,.205,.004);for(const R of[-1,1])c("metal",R*.151,.843,-.121+.031*P,.004,.205,.004)}o("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),o("led",[0,.765,-.265],[0,.765,-.271],.038,16),c("black",0,1.015,.111,.118,.074,.033,-.64),c("glass",0,1.026,.125,.108,.065,.005,-.64);for(let P=0;P<5;P++)c(P===4?"ash":"led",P*.019-.038,1.038,.124,.013,.019,.005,-.64);g($),c("ember",.047,0,0,.094,.006,.006,-.64),S.gauge=g($),S.gauge.name="Én · speed",S.gauge.position.set(-.047,1.012,.139),o("black",[0,0,0],[.074,0,.007],.007,8),o("metal",[.054,0,.005],[.081,0,.011],.008,8);const G=g($);S.levers=[G,G.clone()],$.add(S.levers[1]),S.levers.forEach((P,R)=>{P.scale.x=R?1:-1,P.position.set((R?1:-1)*.271,1.009,.113)}),v("paint",0,.327,.59,.344,.013,St);for(const P of[-1,1]){o("midnight",[P*.064,.327,.59],[P*.051,.306,0],.016),o("paint",[P*.065,.327,.59],[P*.035,.713,.126],.013),o("metal",[P*.026,.669,.101],[P*.086,.704,.328],.009),o("metal",[P*.065,.327,.59],[P*.086,.704,.76],.008),o("metal",[P*.086,.704,.76],[P*.086,.704,.311],.009),o("black",[P*.047,.702,.751],[P*.047,.67,.809],.009,6),e("black",P*.121,.669,.805,.048,.035,.032),e("mustard",P*.121,.669,.826,.04,.026,.022),c("navy",P*.132,.561,.62,.122,.262,.311,-.112),c("mustard",P*.132,.657,.61,.131,.085,.318,-.112),o("rubber",[P*.133,.686,.44],[P*.133,.686,.78],.027),o("mustard",[P*.133,.686,.774],[P*.133,.686,.784],.019),c("midnight",P*.132,.46,.624,.126,.05,.314,-.112),c("ivory",P*.132,.491,.786,.09,.024,.006,-.112);for(const R of[.515,.694])c("black",P*.2,.62,R,.012,.155,.024,-.112),c("brass",P*.207,.572,R+.005,.006,.03,.032)}for(let P=0;P<6;P++)c("metal",0,.702,.324+P*.088,.19,.012,.022);c("black",0,.67,.808,.177,.052,.034),c("alarm",0,.671,.828,.132,.027,.008),o("metal",[0,.306,0],[0,.863,.151],.02),o("paint",[0,.306,0],[0,.724,.113],.032),o("metal",[-.088,.307,0],[.087,.307,0],.042,12),c("midnight",-.058,.403,.55,.035,.051,.057,.27),c("brass",-.079,.413,.552,.008,.027,.036,.27),o("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),m("rubber",new W0(new R0([bt(-.069,.411,.548),bt(-.054,.53,.347),bt(-.034,.723,.094),bt(-.033,.796,-.46)]),12,.005,5)),m("red",new W0(new R0([bt(.041,.429,-.078),bt(.035,.351,.078),bt(.051,.353,.505),bt(.06,.327,.59)]),12,.005,5)),o("mustard",[0,.69,.104],[0,.731,.115],.034),e("black",0,.849,.158,.083,.032,.1),e("rubber",0,.873,.186,.091,.025,.099),e("rubber",0,.875,.074,.045,.022,.102,-.054),o("paint",[0,.306,0],[0,.728,-.52],.048,12),o("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),o("paint",[0,.697,-.533],[0,.869,-.494],.037),o("cream",[0,.743,-.523],[0,.785,-.513],.038),o("midnight",[0,.485,.051],[0,.821,-.505],.019),c("black",0,.559,-.224,.121,.087,.378,.682),c("navy",0,.573,-.213,.124,.069,.326,.682),c("rust",0,.452,-.091,.132,.092,.031,.682),c("cream",0,.645,-.317,.124,.074,.032,.682),o("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),o("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),o("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),o("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),c("rubber",-.082,.322,.387,.024,.029,.05);for(const P of[-1,1]){c("metal",P*.063,.641,-.289,.008,.053,.022,.682);for(let R=0;R<4;R++)c("led",P*.064,.52+R*.012,-.15-R*.015,.005,.015,.009,.682)}v("black",.081,.327,.59,.043,.008);for(const P of[-1,1])o("rubber",[.081,.306+P*.097,0],[.081,.327+P*.043,.59],.005,6);g(D),c("alarm",0,0,0,.16,.043,.012),S.stop=g(D),S.stop.name="Én · brake lamp",S.stop.position.set(0,.669,.833),v("black",.081,0,0,.097,.009);for(let P=0;P<5;P++){const R=P*St*.4;o("metal",[.081,0,0],[.081,.097*Math.cos(R),.097*Math.sin(R)],.009,6)}o("metal",[-.117,0,0],[.117,0,0],.027);for(const P of[-1,1])o("black",[P*.102,0,0],[P*.102,P*.167,0],.012),o("metal",[P*.102,P*.167,0],[P*.148,P*.167,0],.009);S.crank=g(D),S.crank.name="crank",S.crank.position.y=.306,c("rubber",0,0,0,.092,.024,.074),c("mustard",0,0,.038,.062,.012,.004);const W=g(S.crank),Z=W.clone();return W.position.set(.148,.167,0),Z.position.set(-.148,-.167,0),S.crank.add(Z),S.pedals=[Z,W],l(S,!0)}function p(S){const D=S.root.clone();D.name="Skyway · Xe máy điện",n.add(D);const $=D.getObjectByName("frame");c("midnight",0,.863,.701,.371,.159,.264),c("mustard",0,.944,.701,.382,.036,.275),c("rubber",0,.921,.702,.38,.012,.273),c("metal",0,.905,.845,.061,.047,.009),c("alarm",0,.828,.835,.254,.018,.005);for(const G of[-1,1]){c("cream",G*.191,.864,.701,.008,.027,.216),e("mustard",G*.2,.504,.328,.031,.096,.232,-.06);for(const W of[.267,.313])c("ivory",G*.231,.509,W,.004,.092,.022,.54);c("led",G*.231,.473,.41,.006,.013,.122)}return g($),{root:D,frame:$,indicatorFront:D.getObjectByName("turn.front"),indicatorRear:D.getObjectByName("turn.rear"),steer:D.getObjectByName("steer"),back:D.getObjectByName("back"),front:D.getObjectByName("front")}}function d(){const S=new jt;S.name="Skyway · carriage bank",n.add(S),c("black",0,-.091,0,1.17,.154,2.14),c("metal",0,-.012,0,2*on.halfWidth-.006,.024,2*on.halfLength-.006);for(const L of[-1,1]){c("mustard",L*.554,-.041,0,.084,.09,2.18),c("mustard",0,-.041,L*1.052,1.024,.09,.076),c("rubber",L*.332,.002,0,.279,.004,1.968),c("black",L*.114,.002,0,.017,.004,1.955),c("metal",L*.489,-.121,0,.145,.133,2.032);for(const X of[-.82,0,.82])c("ember",L*.557,.006,X,.03,.005,.251),c("ember",L*.5975,-.046,X,.005,.021,.254);for(let X=-5;X<=5;X++)c("ash",L*.332,.005,X*.183,.235,.003,.021);for(const X of[-.929,.929])o("brass",[L*.558,.003,X],[L*.558,.008,X],.018,6)}o("midnight",[0,-.244,0],[0,-.163,0],.312,12),o("brass",[0,-.249,0],[0,-.211,0],.269,12);const D=g(S),$=ss.map(L=>{const X=L.id?D.clone():D;return X.name="Skyway · berth "+L.number,L.id&&S.add(X),X.position.set(L.deckX,L.y-on.drop,L.deckZ),X.rotation.y=L.yaw,X}),G=new jt;S.add(G),G.visible=!1;const W=5;for(let L=0;L<W;L++){const X=L/W,E=(L+1)/W,Q=.194-.021*L;o(L?"metal":"midnight",[0,X,0],[0,E,0],Q,10),o("rust",[0,E-.008,0],[0,E-.002,0],Q+.028,10),o("brass",[0,E-.002,0],[0,E,0],Q+.024,10)}const Z=g(G);Z.name="Skyway · ram",o("metal",[0,0,0],[0,1,0],.098,8),o("mustard",[0,0,0],[0,.52,0],.135,8),o("black",[0,.44,0],[0,.471,0],.14,8);const P=g(G);P.name="Skyway · transfer arm";const R=bt(0,1,0),H=bt(0,0,0);for(const L of[-1,1]){for(const X of[-.81,.81])o("black",[.54*L,0,X],[.54*L,.394,X],.028,7),o("metal",[.54*L,.388,X],[.54*L,.793,X],.018,7),o("mustard",[.54*L,.35,X],[.54*L,.412,X],.032,7);o("mustard",[.54*L,.793,-.83],[.54*L,.793,.83],.027,8),o("black",[.54*L,.793,-.368],[.54*L,.793,.368],.029,8),o("metal",[.54*L,.38,-.81],[.54*L,.38,.81],.016,6);for(const X of[-.74,.74])c("ember",L*.54,.814,X,.042,.019,.081)}const K=g(G);K.name="Skyway · interlocks";let te=null;function q(L){const X=$[L.id];X.position.set(L.deckX,L.y-on.drop,L.deckZ),X.rotation.y=L.yaw}return L=>{const X=L!=null&&L.lift?L.station:null;if(te&&te!==X&&q(te),G.visible=!!X,te=X,!X)return;const E=$[X.id],Q=xi(X);E.position.set(L.x,L.y,L.z),E.rotation.y=L.yaw;const ie=Math.max(0,L.y-Q);Z.visible=ie>.613,Z.position.set(X.x,Q,X.z),Z.scale.y=Math.max(.001,ie-.61),P.visible=ie>.225,P.position.set(X.x,L.y-.61,X.z),H.set(L.x-X.x,.401,L.z-X.z),P.scale.y=H.length(),P.quaternion.setFromUnitVectors(R,H.normalize());const oe=Math.max(0,Math.min(1,ie/.54,(X.y-on.drop-L.y)/.54));K.visible=oe>.012,K.scale.y=Math.max(.001,oe*oe*(3-2*oe)),K.position.copy(E.position),K.rotation.y=L.yaw}}function w(S,D){var te,q;const{root:$,frame:G,steer:W,back:Z,front:P,crank:R,pedals:H}=S,K=D.indicator??r(D,((te=t.uniforms.time)==null?void 0:te.value)??0);if(S.indicatorFront.visible=S.indicatorRear.visible=!!K,S.indicatorFront.position.x=K*(R?.121:.139),S.indicatorRear.position.x=K*(R?.121:.158),$.visible=!0,$.position.set(D.x,D.y,D.z),$.rotation.set(D.grade||0,D.yaw,0,"YXZ"),G.rotation.z=D.lean,W.rotation.y=D.bar,Z.rotation.x=P.rotation.x=D.spin,R){R.rotation.x=D.crank,H[0].rotation.x=H[1].rotation.x=-D.crank;const L=k(D,((q=t.uniforms.time)==null?void 0:q.value)??0);S.gauge.scale.x=Math.max(.02,Math.min(1,D.speed/9)),S.levers[0].rotation.y=.4*L,S.levers[1].rotation.y=-.4*L,S.stop.visible=L>.2&&D.phase!=="mount"}}const z=ga.map((S,D)=>s(D));function M(S,D){function $(P,R,H=!1){const K=u.length;R();for(let te=K;te<u.length;te++)u[te].o.joint=4+P+(H?3:0)}function G(P){c("metal",0,.823,.655,P,.042,.36);for(const R of[-1,1])o("metal",[R*.133,.67,.68],[R*.175,.821,.763],.014,4)}function W(P,R,H,K,te,q,L,X=0){m(P,(D?new At(1,7,4):new ei(1,0)).scale(te,q,L).rotateZ(X).translate(R,H,K))}function Z(P,R){if(c(P,0,R,.654,.516,.172,.342),c(P,0,R+.087,.654,.542,.026,.365),!!D){c("midnight",0,R+.008,.828,.471,.083,.007);for(let H=-4;H<=4;H++)c(P,.053*H,R+.008,.833,.022,.094,.007);for(const H of[-1,1])c("black",H*.259,R+.019,.654,.005,.045,.117)}}S==="motorbike"?($(0,()=>{G(.521),o("tarp",[-.292,.938,.634],[.292,.938,.634],.105,D?10:6);for(const P of[-1,1])c("navy",P*.225,.644,.575,.149,.333,.359,-.067),c("mustard",P*.225,.739,.571,.165,.127,.362,-.067),c("chalk",P*.225,.595,.763,.109,.023,.008,-.067),o("black",[P*.162,.938,.634],[P*.19,.938,.634],.11,D?10:6),D&&(o("midnight",[P*.292,.938,.634],[P*.297,.938,.634],.065,8),c("rubber",P*.176,.876,.746,.026,.143,.012),c("brass",P*.176,.873,.755,.035,.028,.01),c("black",P*.225,.725,.761,.03,.167,.015,-.067),c("metal",P*.225,.699,.77,.041,.034,.01))}),$(1,()=>{G(.484),c("cardboard",0,.96,.653,.504,.231,.367),c("cardboard",.014,1.16,.644,.413,.168,.344),c("cream",0,.962,.839,.069,.222,.005),c("cream",.014,1.158,.819,.061,.16,.005),c("cream",.014,1.246,.644,.061,.005,.342);for(const P of[-1,1])if(o("red",[P*.211,.815,.846],[P*.143,1.248,.821],.01,4),c("red",P*.143,1.248,.644,.018,.012,.358),D){o("red",[P*.211,.815,.459],[P*.143,1.248,.465],.01,4),c("ivory",P*.253,.964,.632,.006,.089,.148);for(const R of[-1,1])c("black",P*.258,.965+R*.017,.624,.004,.012,.109)}})):S==="scooter"?($(0,()=>{G(.534),Z("red",.93);for(const P of[-1,1])c("linen",P*.187,.935,.842,.018,.238,.012),W("plant",P*.114,1.089,.659,.145,.124,.165),W("leaves",P*.226,1.114,.661,.084,.186,.062,-P*.67);for(let P=0;P<(D?9:5);P++){const R=P*2.4,H=Math.cos(R)*(.09+.117*(P%2)),K=.643+Math.sin(R)*.129,te=1.214+.051*Math.sin(R*.6)-.053*(P%2);W(P%3?"yellow":"orange",H,te,K,.083,.074,.084),D&&o("green",[.83*H,1.032,K],[H,te,K],.009,4)}}),$(1,()=>{c("black",0,.641,-.692,.343,.015,.258),W("fabric",0,.749,-.705,.172,.128,.125),W("leaves",-.096,.841,-.728,.085,.126,.061,.35),W("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const P of[-1,1])o("metal",[P*.079,.598,-.528],[P*.146,.643,-.744],.009,4),c("brass",P*.169,.714,-.811,.01,.156,.011),c("brass",P*.169,.79,-.688,.01,.012,.259);if(c("brass",0,.79,-.814,.341,.016,.012),D){for(let P=-3;P<=3;P++)c("metal",P*.044,.714,-.811,.005,.152,.006);for(const P of[.684,.738])c("metal",0,P,-.814,.342,.007,.006)}},!0)):($(0,()=>{G(.549);for(const P of[-1,1]){const R=P*.132;if(o("tarp",[R,.844,.668],[R,1.144,.668],.127,D?10:6),W("tarp",R,1.142,.668,.131,.097,.131),o("tarp",[R,1.211,.668],[R,1.27,.668],.046,6),o("ivory",[R,1.264,.668],[R,1.294,.668],.052,6),D){for(const H of[.875,1.086])o("bluePaint",[R,H,.668],[R,H+.018,.668],.131,10);c("black",P*.266,.988,.664,.013,.044,.238),c("metal",P*.265,.906,.775,.018,.191,.016)}}c("black",0,.988,.793,.54,.044,.017),c("cream",0,.99,.806,.123,.062,.01)}),$(1,()=>{G(.542),Z("green",.93),Z("green",1.116),c("tarp",0,1.232,.655,.548,.061,.369);for(const P of[-1,1])c("mustard",P*.156,1.04,.847,.019,.454,.012),c("mustard",P*.156,1.269,.654,.019,.011,.393),D&&c("metal",P*.156,1.113,.856,.033,.042,.011)}),$(2,()=>{G(.43),c("paint",0,.994,.694,.457,.309,.352),c("black",0,1.144,.694,.464,.018,.364),c("chalk",0,1.162,.694,.469,.024,.366),c("chalk",0,1.038,.874,.452,.051,.009);for(const P of[-1,1])c("chalk",.23*P,1.038,.694,.009,.051,.356),A(.164*P,.927,.874,.074,.043,.011),D&&(c("black",.147*P,.996,.881,.019,.311,.008),c("metal",.147*P,1.078,.887,.04,.042,.009),c("rubber",.147*P,1.176,.694,.019,.009,.37))}))}function A(...S){c("alarm",...S),u[u.length-1].o.stop=!0}function I(S,D){var se;const $=S==="motorbike",G=D?10:6,W=(ee,ue,he,we,Pe,xe,Le,Oe=0)=>m(ee,new At(1,G,D?6:4).scale(Pe,xe,Le).rotateX(Oe).translate(ue,he,we)),Z=(ee,ue,he,we,Pe,xe=St*2)=>m(ee,new q0(we,Pe,D?6:4,D?20:12,xe).rotateY(St/2).translate(0,ue,he)),P=ee=>{if(Z("rubber",.26,ee,.206,.054),D){Z("metal",.26,ee,.15,.013),c("mustard",0,.378,ee,.027,.036,.023);for(let ue=0;ue<6;ue++){const he=ue*St/3;o("metal",[0,.26,ee],[0,.26+.15*Math.cos(he),ee+.15*Math.sin(he)],.012,4)}}o("black",[-.06,.26,ee],[.06,.26,ee],D?.085:.161,G),D&&o("brass",[-.086,.26,ee],[.086,.26,ee],.03,8)};P(.59);const R=u.length;P(-.59);const H=u.length;Z("paint",.26,-.59,.298,$?.021:.046,St);for(const ee of[-1,1])o($?"brass":"metal",[ee*.079,.26,-.59],[ee*.065,.94,-.45],.024,6),o("rubber",[0,.991,-.448],[ee*.33,1.01,-.424],.022,6),D?(o("metal",[ee*.079,.26,-.59],[ee*.074,.448,-.55],.03,6),o("metal",[ee*.19,1.013,-.434],[ee*.297,1.163,-.52],.008,4),W("black",ee*.297,1.163,-.523,.066,.045,.021),W("metal",ee*.297,1.163,-.509,.059,.036,.012),o("black",[ee*.069,.921,-.485],[ee*.154,.919,-.53],.013,4),W("ember",ee*.161,.919,-.54,.033,.026,.036)):c("ember",ee*.145,.976,-.466,.055,.055,.045),u.at(-1).o.blink=!0;if($)o("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),o("midnight",[0,.94,-.425],[0,.94,-.612],.116,G),o("metal",[0,.94,-.611],[0,.94,-.641],.119,D?16:10),o("bulb",[0,.94,-.642],[0,.94,-.65],.093,D?16:10),D&&c("black",0,.94,-.651,.19,.01,.005);else if(W("paint",0,.684,-.472,.173,.312,.089,.243),W("paint",0,.956,-.517,.177,.104,.11),c("black",0,.944,-.602,.275,.095,.065),c("led",0,.95,-.638,.237,.048,.014),D){c("metal",0,.948,-.651,.024,.066,.014);for(const ee of[-1,1])c("chalk",ee*.066,.697,-.556,.028,.196,.012,.24)}const K=u.length;W("rubber",0,.706,.311,.188,.079,.414,-.071),c("black",0,.633,.588,.319,.094,.29),c("alarm",0,.616,.748,.178,.046,.051),A(0,.658,.739,.287,.019,.026);for(const ee of[-1,1])o("metal",[ee*.084,.26,.59],[ee*.078,.326,.006],.032,6),o("black",[ee*.092,.26,.59],[ee*.118,.624,.408],.024,6),D?(o("metal",[ee*.094,.29,.575],[ee*.109,.513,.463],.032,6),c("rubber",ee*.198,.261,-.085,.095,.03,.137),W("ember",ee*.144,.613,.732,.033,.024,.036)):c("ember",ee*.132,.616,.735,.055,.042,.045),u.at(-1).o.blink=!0;if($){W("paint",0,.684,-.197,.162,.139,.266,-.211),W("paint",0,.554,.264,.154,.134,.291,-.092),c("black",0,.431,-.066,.22,.224,.27),o("metal",[.13,.211,.171],[.13,.383,.801],.065,G);for(const ee of[-1,1])o("black",[ee*.073,.315,-.196],[ee*.063,.798,-.444],.023,6),o("black",[ee*.117,.292,-.162],[ee*.141,.651,.331],.021,6),D&&(o("metal",[ee*.107,.358,-.117],[ee*.197,.26,-.085],.016,5),o("chalk",[ee*.152,.711,-.289],[ee*.162,.693,-.191],.012,5),o("chalk",[ee*.162,.693,-.191],[ee*.14,.672,-.064],.012,5),o("metal",[ee*.149,.677,.45],[ee*.14,.788,.687],.011,5));if(D){o("metal",[0,.799,-.227],[0,.835,-.227],.041,10),o("black",[.13,.375,.779],[.13,.39,.817],.043,10),o("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),o("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let ee=0;ee<5;ee++)c("metal",0,.384+.027*ee,-.086,.272,.011,.249)}}else if(c("black",0,.238,-.058,.394,.083,.65),c("paint",0,.365,-.309,.265,.137,.345,.91),W("paint",0,.487,.278,.224,.207,.471,-.109),c("midnight",0,.41,.06,.339,.238,.202),D)for(const ee of[-1,1]){o("chalk",[ee*.218,.521,.19],[ee*.225,.509,.313],.012,5);for(let ue=0;ue<4;ue++)c("black",ee*.22,.465,.263+ue*.026,.009,.049,.009,-.47)}if(D){c("black",0,.552,.693,.111,.109,.031,-.21),c("ivory",0,.512,.721,.149,.096,.021,-.21);for(let ee=-2;ee<=2;ee++)c("black",.023*ee,.512,.731,.012,.039,.008,-.21)}M(S,D);let te=0,q=0;for(const{g:ee}of u)te+=ee.attributes.position.count,q+=((se=ee.index)==null?void 0:se.count)??ee.attributes.position.count;const L=new $t,X=new Uint16Array(q),E=new es(te*3,3),Q=new qn(te*4,4,!0),ie=new Vn(te*4,4),oe=new qn(te*4,4),ne=new it,J=ee=>Math.round(Math.sqrt(ee)*255);let ae=0,re=0;for(let ee=0;ee<u.length;ee++){const{mat:ue,g:he,o:we}=u[ee],Pe=ue===X0.paint?-2:ue===X0.chalk?-3:-1,xe=we.joint??(ee<R?1:ee<H?2:ee<K?3:0),{position:Le,normal:Oe}=he.attributes;ne.set("#"+ue[1]);const He=J(ne.r),Zt=J(ne.g),Mt=J(ne.b),V0=Math.round((ue[2]||0)*100),Ue=we.blink?7:we.stop?6:ue[3]||0;for(let et=0;et<Le.count;et++){const r0=ae+et;E.setXYZ(r0,Le.getX(et),Le.getY(et),Le.getZ(et)),Q.setXYZ(r0,Oe.getX(et),Oe.getY(et),Oe.getZ(et)),ie.setXYZW(r0,He,Zt,Mt,ue[0]),oe.setXYZW(r0,Pe,xe,V0,Ue)}if(he.index)for(const et of he.index.array)X[re++]=ae+et;else for(let et=0;et<Le.count;et++)X[re++]=ae+et;ae+=Le.count}return L.setAttribute("position",E),L.setAttribute("normal",Q),L.setAttribute("tint",ie),L.setAttribute("params",oe),L.setIndex(new Lt(X,1)),u.length=0,L}const O=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5","733442","d7aa32","212931","408e95","bbe4ed","c11a14","c89966","dadeda","e1bfa7","1f293c","e47829","476662","7b1526","3e7093","c89521","40824c","93487f","c64411","acbfd5","3a4a61","e55451","efd6c1","178289","85443b","c4d08a","a52c23","ffc05c","407c6f","cf9761","f8e2a2","15667a","622b31"].map(S=>new it("#"+S)),U=new WeakMap;function k(S,D){let $=U.get(S);$||($={time:D,speed:S.speed,until:-1},U.set(S,$));const G=D-$.time;return G<0||G>.25?$.until=-1:G>0&&$.speed-S.speed>1.1*G&&($.until=D+.21),$.time=D,$.speed=S.speed,S.speed<.16?1:Math.max(0,Math.min(1,($.until-D)/.09))}function j(){const S=O.length,D=[Object.create(null),Object.create(null)],$=[],G=new wt({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,vertexShader:`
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
    }`});function W(q,L,X){const E=new Ho(L,X,S);return E.name=q,E.count=0,E.visible=!1,E.instanceMatrix.setUsage(ht),E.frustumCulled=!1,n.add(E),E}const Z=f.material.clone();Z.vertexShader=Z.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const P=W("Skyway · contacts",f.geometry,Z);function R(q,L){const X=D[+L];if(X[q.kind])return X[q.kind];const E=q.kind+(L?".near":".far"),Q=W("Skyway · "+E,I(q.kind,L),G),ie=oe=>new i0(new Float32Array(oe*S),oe).setUsage(ht);return Q.geometry.setAttribute("drive",ie(4)),Q.geometry.setAttribute("blink",new i0(new Int8Array(S),1).setUsage(ht)),Q.geometry.setAttribute("payload",new i0(new Uint8Array(S),1).setUsage(ht)),Q.instanceColor=ie(3),$.push(Q),X[q.kind]=Q,Q}const H=new Ke,K=new x0(0,0,0,"YXZ");function te(q){q.visible=q.count>0,q.visible&&(q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0,q.geometry.attributes.drive.needsUpdate=!0,q.geometry.attributes.payload.needsUpdate=!0,q.geometry.attributes.blink.needsUpdate=!0))}return q=>{var X;const L=((X=t.uniforms.time)==null?void 0:X.value)??0;P.count=0;for(const E of $)E.count=0;if(q){for(const E of q.traffic)if(E.visible){const Q=(q.x-E.x)**2+(q.y-E.y)**2+(q.z-E.z)**2,ie=R(E,Q<169),oe=ie.count++;H.makeRotationFromEuler(K.set(E.grade,E.yaw,E.lean)).setPosition(E.x,E.y,E.z),ie.setMatrixAt(oe,H),ie.setColorAt(oe,O[E.style]),ie.geometry.attributes.drive.setXYZW(oe,Math.cos(E.spin),Math.sin(E.spin),Math.sin(E.bar),k(E,L)),ie.geometry.attributes.blink.setX(oe,r(E,L)),ie.geometry.attributes.payload.setX(oe,E.style%3),H.makeRotationFromEuler(K.set(E.grade,E.yaw,0)).setPosition(E.x,E.y+.012,E.z),P.setMatrixAt(P.count++,H)}}te(P);for(const E of $)te(E)}}let F,B,C,T;const N=d(),V=M2(n,t.uniforms),_=A2(n,t.uniforms,O,k);function Y(S,D,$){if((S==null?void 0:S.phase)==="dismount"){if((T==null?void 0:T.station)!==S.station){const{station:te,x:q,y:L,z:X,yaw:E,dir:Q,pedal:ie,spin:oe,crank:ne}=S;T={station:te,x:q,y:L,z:X,yaw:E,dir:Q,pedal:ie,spin:oe,crank:ne,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return T.time=$,T.ready=$+1,S}if(S||!D||!T||$<T.time)return T=null,S;const G=T.station,W=Math.cos(G.dockYaw),Z=Math.sin(G.dockYaw),P=D.x-G.x,R=D.z-G.z,H=Math.abs(P*W-R*Z),K=Math.abs(P*Z+R*W);return T.y<D.y+1.8&&H<.35&&K<1||(T.clock||$>=T.ready&&(H>on.halfWidth+.25||K>on.halfLength+.25))&&(yi(T,Math.min(.1,$-T.time)),!T.lift)?(T=null,null):(T.time=$,T)}return(S,D=0,$,G)=>{var R,H;const W=(R=S==null?void 0:S.bike)!=null&&R.sky?S.bike:null,Z=(H=S==null?void 0:S.fleet)==null?void 0:H.bikes;if(Z)for(let K=0;K<z.length;K++)Z[K]===W?z[K].root.visible=!1:w(z[K],Z[K]);F&&(F.root.visible=!1),B&&(B.root.visible=!1);const P=Y(W,S==null?void 0:S.p,D);N(P),V(W,$),W!=null&&W.traffic?(C??(C=j()))(W):C==null||C(null),_(W,D,$,G),P&&w(P.pedal?F??(F=i()):B??(B=p(z[1])),P)}}const Xn=new de;function Ot(n,t,a,u,m,g){const c=2*Math.PI*m/4,e=Math.max(g-2*m,0),o=Math.PI/4;Xn.copy(t),Xn[u]=0,Xn.normalize();const v=.5*c/(c+e),f=1-Xn.angleTo(n)/o;return Math.sign(Xn[a])===1?f*v:e/(c+e)+v+v*(1-f)}class Bn extends mt{constructor(t=1,a=1,u=1,m=2,g=.1){const c=m*2+1;if(g=Math.min(t/2,a/2,u/2,g),super(1,1,1,c,c,c),this.type="RoundedBoxGeometry",this.parameters={width:t,height:a,depth:u,segments:m,radius:g},c===1)return;const e=this.toNonIndexed();this.index=null,this.attributes.position=e.attributes.position,this.attributes.normal=e.attributes.normal,this.attributes.uv=e.attributes.uv;const o=new de,v=new de,f=new de(t,a,u).divideScalar(2).subScalar(g),x=this.attributes.position.array,h=this.attributes.normal.array,r=this.attributes.uv.array,y=x.length/6,b=new de,l=.5/c;for(let s=0,i=0;s<x.length;s+=3,i+=2)switch(o.fromArray(x,s),v.copy(o),v.x-=Math.sign(v.x)*l,v.y-=Math.sign(v.y)*l,v.z-=Math.sign(v.z)*l,v.normalize(),x[s+0]=f.x*Math.sign(o.x)+v.x*g,x[s+1]=f.y*Math.sign(o.y)+v.y*g,x[s+2]=f.z*Math.sign(o.z)+v.z*g,h[s+0]=v.x,h[s+1]=v.y,h[s+2]=v.z,Math.floor(s/y)){case 0:b.set(1,0,0),r[i+0]=Ot(b,v,"z","y",g,u),r[i+1]=1-Ot(b,v,"y","z",g,a);break;case 1:b.set(-1,0,0),r[i+0]=1-Ot(b,v,"z","y",g,u),r[i+1]=1-Ot(b,v,"y","z",g,a);break;case 2:b.set(0,1,0),r[i+0]=1-Ot(b,v,"x","z",g,t),r[i+1]=Ot(b,v,"z","x",g,u);break;case 3:b.set(0,-1,0),r[i+0]=1-Ot(b,v,"x","z",g,t),r[i+1]=1-Ot(b,v,"z","x",g,u);break;case 4:b.set(0,0,1),r[i+0]=1-Ot(b,v,"x","y",g,t),r[i+1]=1-Ot(b,v,"y","x",g,a);break;case 5:b.set(0,0,-1),r[i+0]=Ot(b,v,"x","y",g,t),r[i+1]=1-Ot(b,v,"y","x",g,a);break}}static fromJSON(t){return new Bn(t.width,t.height,t.depth,t.segments,t.radius)}}const un=Math.PI,v0=2*un,T2=(...n)=>new de(...n),I2=["Pelvis","Chest","Head","L thigh","L shin","L foot","R thigh","R shin","R foot","L arm","L forearm","L hand","R arm","R forearm","R hand"];function hs(n=3209){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function xt(n,t,a){const u=[],m=[],g=[];for(let e=0;e<=t;e++)for(let o=0;o<=n;o++){const v=o/n,f=e/t,[x,h,r,y=v,b=f]=a(v,f);if(u.push(x,h,r),m.push(y,b),o&&e){const l=e*(n+1)+o;g.push(l-n-2,l-n-1,l,l-n-2,l,l-1)}}const c=new $t;return c.setAttribute("position",new kt(u,3)),c.setAttribute("uv",new kt(m,2)),c.setIndex(g),c.computeVertexNormals(),c}function Eo(n,t){const a=Math.min(n.length-2,Math.floor(t*(n.length-1))),u=t*(n.length-1)-a;return Array.from({length:Math.max(n[a].length,n[a+1].length)},(m,g)=>Y0.lerp(n[a][g]??0,n[a+1][g]??0,u))}function Ta(n,t){const u=document.createElement("canvas");u.width=u.height=512;const m=u.getContext("2d"),g=m.createImageData(512,512),c=hs(n);for(let o=0;o<g.data.length;o+=4){const v=o/4%512,f=o/4/512|0,x=174+60*c()+14*Math.sin(v*1.57+f*.54)+10*Math.sin(f*1.57)-(v%32<1||f%32<1?16:0);g.data.set([x,x,x,255],o)}m.putImageData(g,0,0);for(let o=0;o<4500;o++){m.fillStyle=c()<.7?"rgba(22,19,17,.39)":"rgba(255,255,255,.63)";const v=c()*512,f=c()*512;if(m.fillRect(v,f,c()*1.3,1+c()*3),t&&o%28===0){m.fillStyle="rgba(20,31,36,.64)";for(let x=0;x<38;x++)m.fillRect(v+(c()-.5)*c()*25,f+(c()-.5)*c()*37,1+c()*3,c()*6)}}const e=new D1(u);return e.wrapS=e.wrapT=C1,e.anisotropy=4,e}function L2(n){const t=Ta(201,!1),a=Ta(523,!0),u=(g,c,e,o=0,v=null,f={})=>new ts({name:g,color:c,roughness:e,metalness:o,map:v,side:b0,...f}),m=(g,c,e=.59,o=t)=>u(g,c,e,0,o,{bumpMap:o,bumpScale:62e-5,roughnessMap:o});return{face:u("Lan · complexion",16777215,.67,0,n,{vertexColors:!0,bumpMap:t,bumpScale:13e-5}),glint:u("Corneal reflection",10862276,.23,0,null,{emissive:7702404}),neck:u("Throat",12090204,.78,0,null,{vertexColors:!0,bumpMap:t,bumpScale:12e-5}),skin:u("Skin",13077875,.71),nail:u("Nail bed",13735812,.48),lip:u("Lip seam",7486514,.65),hair:u("Black hair",1117969,.57),silk:u("Sheen",2169114,.49),strand:u("Flyaway",2167830,.54),coat:m("Petrol shell",3294539,.73),web:m("Harness",2631466,.68),cloth:m("Padded twill",4279124,.85),orange:m("Rescue orange",12931100,.78,a),rubber:u("Elastomer",1251613,.66),rim:u("Piping",5858920,.41,.2),alloy:u("Weathered titanium",8751238,.35,.68),body:u("Graphite",2699576,.35,.48),copper:u("Copper",13926726,.3,.65),tape:m("Reflective trim",11651506,.28),red:u("Cable",12793878,.42),lamp:u("Optical status",9240575,.19,0,null,{emissive:322559,emissiveIntensity:1.7}),glass:u("Black ceramic",528914,.18,.24)}}function F2(n,t,a=!1){const u=new jt;u.name="Lan Nguyen";const m=I2.map((s,i)=>{const p=new jt;return p.name=s,p.userData.joint=i,u.add(p),p}),g=new Map,c=hs(),e=t>0;let o,v;function f(s,i){o=s,v=i}function x(s,i,p=[0,0,0],d=[0,0,0]){i.rotateX(d[0]||0),i.rotateY(d[1]||0),i.rotateZ(d[2]||0),i.translate(...p);const w=[o,v,s].join("/");if(g.has(w)||g.set(w,[]),a&&!i.index){const z=i.attributes.position.count,M=z>65535?new Uint32Array(z):new Uint16Array(z);for(let A=0;A<z;A++)M[A]=A;i.setIndex(new Lt(M,1))}g.get(w).push(!a&&i.index?i.toNonIndexed():i)}function h(s,i,p,d,w=e?22:12){x(s,new At(1,w,Math.max(6,w>>1)).scale(...p),i,d)}function r(s,i,p,d=0,w){const z=d?new Bn(...p,e?2:1,d):new mt(...p);x(s,z,i,w)}function y(s,i,p,d=e?6:4,w){const z=new R0(i.map(M=>T2(...M)));x(s,new W0(z,w??(i.length===2?1:(i.length-1)*(e?5:3)),p,d,!1))}function b(s,i,p=0,d=e?40:20,w=null){const z=(i.length-1)*(e?3:w?2:1);x(s,xt(d,z,(M,A)=>{const[I,O,U,k=0,j=0]=Eo(i,A),F=v0*M,B=p*(.64*Math.sin(.147*I+3*Math.cos(F)+.65*Math.sin(7*F))+.36*Math.sin(F*12+.065*I)),C=[j-(O+B)*Math.sin(F),I,k-(U+B)*Math.cos(F),2*M,A];return w&&w(C,I,F),C}))}function l(){for(const[s,i]of g){const[p,d,w]=s.split("/"),z=uo(i);if(z.scale(.001,.001,.001),w==="neck"){const A=z.attributes.position,I=[];for(let O=0;O<A.count;O++){const U=A.getY(O),k=Math.abs(A.getX(O)),j=1-.45*Y0.smoothstep(U,.468,.529)-.1*Y0.smoothstep(k,.056,.082);I.push(j,j,j)}z.setAttribute("color",new kt(I,3))}const M=new De(z,n[w]);M.name=s,M.userData={part:p,finish:w},M.castShadow=!0,M.receiveShadow=!0,m[+d].add(M),i.forEach(A=>A.dispose())}return g.clear(),{root:u,bones:m,materials:n}}return{set:f,put:x,sphere:h,box:r,cable:y,loft:b,finish:l,r:c,high:e}}const{sin:ze,cos:_e,PI:qe,abs:io}=Math,Je=2*qe,o1=(...n)=>new de(...n),Ce=(n,t)=>Array.from({length:n},(a,u)=>t(u)),N2={steel:[10726578,.27,.83],nickel:[14013898,.2,.72],graphite:[3423810,.35,.56],lacquer:[1053720,.146,.34],glass:[1521206,.16,.31],black:[1054234,.63],rubber:[2237219,.72],patina:[4353385,.47,.55],gold:[14193477,.27,.77],copper:[12016172,.31,.76],ceramic:[14934745,.29,.09],milk:[15656919,.51],saffron:[15233316,.33,.18],signal:[14629404,.36],mint:[7401184,.24,.2,3538881],fire:[16761678,.3,.12,16736295],plum:[9983185,.29,.11],denim:[3294293,.76],band:[5534068,.8],rib:[1845552,.79],carbon:[4477526,.5,.31],chalk:[14078653,.79],rain:[2179141,.55],tape:[12833477,.34,.29],orange:[14962972,.6],strap:[3027765,.83]},R2=["Soft-Halo","Cassette","Ceramic","DANCO","Isolator","Forearm","Cuff","Tee","Storm"];function q2(n){const t=new jt,a=new Map,u=new Map;t.name=R2[n];let m=new Ke,g=t.name;function c(s,i,p,d){const w=m,z=g;m=m.clone().multiply(new Ke().makeRotationFromEuler(new x0(...p)).setPosition(...i)),g=s,d(),m=w,g=z}function e(s,i,p=[0,0,0],d=[],w=[1,1,1]){const z=new Ke().makeRotationFromEuler(new x0(...d)).scale(o1(...w)).setPosition(...p);i.applyMatrix4(z.premultiply(m)),i.index||i.setIndex(Ce(i.attributes.position.count,A=>A));const M=g+"/"+s;a.has(M)||a.set(M,[]),a.get(M).push(i)}const o=(s,i,p,d=0,w)=>e(s,d?new Bn(...p,1,d):new mt(...p),i,w),v=(s,i,p,d)=>e(s,new At(1,20,14),i,d,p);function f(s,i,p,d,w=48,z=[0,0,0]){e(s,new $e(p,p,d,w).rotateX(qe/2),i,z)}function x(s,i,p,d,w,z=Je){e(s,new q0(p,d,9,Math.max(8,Math.ceil(72*z/Je)),z),i,w)}function h(s,i,p,d,w=!1){const z=new R0(i.map(M=>o1(...M)));if(e(s,new W0(z,d??(i.length===2?1:i.length*4),p,8)),w)for(const M of[i[0],i.at(-1)])v(s,M,[p,p,p])}function r(s,i,p,d,w,z,M=0){const A=(w-z)*_e(M)*.5,I=(w-z)*ze(M)*.5;h(s,[[i-A,p-I,d],[i+A,p+I,d]],z/2,1,!0)}function y(s,i,p,d=1.2){f("black",[s,i,p],d*1.19,d*.22,20),f("steel",[s,i,p+d*.155],d,d*.22,20),f("black",[s,i,p+d*.28],d*.52,d*.1,6)}const b={group:c,put:e,box:o,bulb:v,disc:f,ring:x,line:h,slit:r,bolt:y};[D2,V2,Ia,Ia,B2,C2,U2,La,La][n](b,n);for(const[s,i]of a){const[p,d]=s.split("/"),w=uo(i);if(w.scale(.001,.001,.001),!u.has(d)){const[M,A,I=0,O=0]=N2[d];u.set(d,new ts({name:d,color:M,roughness:A,metalness:I,emissive:O,emissiveIntensity:O?1.4:1,side:b0}))}const z=new De(w,u.get(d));z.name=s,z.userData.part=p,t.add(z),i.forEach(M=>M.dispose())}const l=new Z0().setFromObject(t,!0).getCenter(o1());for(const s of t.children)s.geometry.translate(-l.x,-l.y,-l.z);return t}function D2({put:n,line:t,group:a,box:u,disc:m,bolt:g,slit:c}){const e=(v,f,x=0)=>[ze(v)*(84+x),f+8*_e(v)-6*_e(2*v),_e(v)*(97+x)],o=[[-9,2],[-12,1],[-13,-1],[-12,-4],[-9,-6],[-4,-7],[5,-7],[10,-6],[12,-4],[13,-1],[12,1],[9,2],[-9,2]];n("band",xt(128,12,(v,f)=>{const[x,h]=Eo(o,f);return e(v*Je,x,h)}));for(const v of[-10,10])t("rib",Ce(85,f=>e(f*Je/84,v,2)),1.6,150);for(const v of[-1,1]){for(let f=0;f<60;f++)t("tape",[e(f*.047*v,8,2),e((f+.56)*.047*v,8,2)],.31);for(let f=0;f<7;f++){const x=v*(.25+f*.419);a("Liner",e(x,0,-8),[0,x,0],()=>{u("rib",[0,0,0],[21,18,6],3);for(const h of[-4,4])m("gold",[h,0,-3],2.86,1.2,24)})}a("Hinge",e(1.48*v,0,0),[0,v*1.48,0],()=>{u("graphite",[0,0,1],[38,28,10],4),u("nickel",[0,0,6],[32,23,5],2),u("black",[0,0,8],[22,18,4],2);for(const f of[-2,-1,0,1,2])u(f===-2?"mint":"steel",[f*3,0,10],[1.5,12,1])});for(const f of[-4,-1,2])t(f===-4?"patina":"gold",Ce(33,x=>e(v*(.18+1.13*x/32),f+2*ze(x*.24),2.3)),.52,48)}t("black",[[91,-7,12],[104,-15,20],[112,-36,41],[95,-48,66],[62,-29,83],[48,-6,81]],2.15,67),t("saffron",[[91,-7,12],[103,-15,20],[109,-36,41],[94,-45,65],[61,-27,82],[48,-6,81]],.85,67),a("Buckle",[0,-14,-97],[0,qe,0],()=>{u("black",[0,0,0],[38,26,9],4);for(const v of[-1,1])u("graphite",[v*10,0,5],[17,25,6],2);u("saffron",[0,0,8],[11,12,4],1.7)}),a("Receiver",[0,2,98],[],()=>{u("rib",[0,0,1],[58,31,8],4),u("ceramic",[0,0,6],[54,28,10],4.6),u("graphite",[0,0,11],[36,17,3],1.5),u("black",[0,0,12],[35,15,2],1),c("mint",-6,0,13,13,2);for(let v=0;v<4;v++)m("nickel",[4+v*2.4,0,13],.64,.38,12);for(const v of[-22,22])g(v,0,11)})}function V2({group:n,put:t,disc:a,ring:u,box:m,line:g,bolt:c,slit:e}){const o=(v,f,x,h=112)=>[h*_e(v),f+h*ze(v),x];for(const v of[-10,10])g("steel",Ce(49,f=>o(f*qe/48,66,v)),2.5,80);t("rubber",xt(80,28,(v,f)=>o(.16+v*(qe-.32),66,ze(f*Je)*18,105+_e(f*Je)*8+ze(v*117)*.45)));for(const v of[-16,16])g("copper",Ce(49,f=>o(.19+f*(qe-.38)/48,66,v,107)),.98,64);for(const v of[-1,1])n(v===1?"Tape":"Monitor",[v*91,0,0],[0,v*qe/2,0],()=>{t("rubber",xt(152,32,(f,x)=>{const h=f*Je,r=x*Je,y=11+ze(h*43+ze(h*7))*.54;return[(32+_e(r)*y)*_e(h),(43+_e(r)*y)*ze(h),-3+14*ze(r)]})),m("rib",[0,0,6],[60,76,6],3);for(let f=-7;f<=7;f++)m("black",[0,f*4,2.92],[38-io(f)*2,1.2,.2]);m("graphite",[0,0,21],[86,108,29],13),m("black",[0,0,32],[79,101,18],9),m("saffron",[0,0,39],[76,97,12],6),m("rubber",[0,0,45],[66,86,4],2);for(const f of[-1,1]){for(const x of[-1,1])c(f*28,x*37,47,1.65);g("graphite",[[f*43,0,23],[f*45,28,23],[f*35,56,22],[f*16,64,22],[0,65,22]],4),a("steel",[f*42,0,24],7,4,32,[0,qe/2,0])}m("graphite",[0,67,22],[34,21,12],3);for(let f=-2;f<3;f++)m("black",[f*5,67,28],[3,12,1]);if(v===1){m("graphite",[0,4,47.5],[61,51,3],1.5),m("glass",[0,9,49],[55,30,3],1.5);for(const f of[-13,13])a("black",[f,9,51],11.5,1.5),u("copper",[f,9,52],8,1.8),a("milk",[f,9,52],5,1,12),a("black",[f,9,52.6],2.6,1,6);e("gold",0,-2,51,32,1);for(let f=-2;f<=2;f++)m(f===1?"signal":"nickel",[f*9,-15,50],[7,7,4],1);for(let f=0;f<12;f++)m(f<4?"mint":"carbon",[f*3.6-20,-30,47.1],[2,3+f*.42,.4]);a("gold",[14,-55,21],4,8,16,[qe/2,0,0]),g("black",[[14,-58,21],[22,-77,21],[50,-83,15],[65,-70,10]],2),g("saffron",Ce(157,f=>[60+5*_e(f*Je/12)+8*ze(f*qe/156),-70+f*.31,10+5*ze(f*Je/12)]),1.58,240),g("black",[[65,-21.64,10],[60,-7,9],[51,-4,12],[38,-10,13]],2.15,38)}else{a("graphite",[0,0,47],31,3);for(let f=0;f<6;f++)u(f===5?"gold":"black",[0,0,49],8+f*4,1);a("saffron",[0,0,49],6,3);for(const f of[-35,35])e("steel",0,f,47,28,2)}})}function Ia({group:n,put:t,disc:a,ring:u,line:m,box:g,bolt:c,slit:e},o){const v=o===3,f=v?"lacquer":"ceramic",x=v?"steel":"gold",h=v?"fire":"mint";for(const[r,y,b,l]of[["graphite",15,-1.9,1.4],[x,15.4,-1.1,.6],["black",15.1,0,1.6],[f,15.1,1.25,1.2],["graphite",13.2,1.95,.42],[f,12.65,2.32,.66]])a(r,[0,0,b],y,l,96);u(f,[0,0,1.19],14.88,.72),u(x,[0,0,2.5],12.41,.25),a("ceramic",[0,0,-2.55],13.8,.25);for(const r of[4,6,8,10,12])u("gold",[0,0,-2.7],r,.18);for(let r=0;r<72;r++){const y=r*Je/72;g("steel",[15.07*ze(y),15.07*_e(y),-.03],[.39,.24,1.21],0,[0,0,-y]),r%3===0&&a("gold",[11*ze(y),11*_e(y),-2.75],.4,.24,12),r%18===0&&c(14*ze(y+.17),14*_e(y+.17),1.93,.5)}for(let r=0;r<4;r++)u(r===1?h:x,[0,0,2.7],10.85,.165,[0,0,r*qe/2+.14],qe*.414);if(v){for(const[r,y]of[[.68,"nickel"],[.17,"fire"]])m(y,[[-3.6,-4.4,2.72],[-3.6,4.4,2.72]],r),m(y,[[-3.6,4.4,2.72],[.8,4.4,2.72],[4,2.65,2.72],[4.3,0,2.72],[4,-2.65,2.72],[.8,-4.4,2.72],[-3.6,-4.4,2.72]],r);for(const r of[-1,1])e("gold",.1,0,2.77,4.9,.5,r*.91);for(let r=0;r<15;r++)g(r<4?"fire":"steel",[r*.62-4.34,-7.4,2.68],[.31,r%5?.85:1.42,.11])}else{g("graphite",[0,7.94,2.69],[4.1,1.12,.4],.19),g("saffron",[.95,7.94,2.91],[1.8,1.12,.52],.18),a("patina",[0,0,2.65],6.9,.2),a("black",[0,0,2.79],5.9,.18);for(let r=0;r<7;r++)e(r===3?"mint":"ceramic",r*1.2-3.6,0,2.95,1.32+ze(r*qe/6)*5.8,.66,qe/2);for(let r=0;r<4;r++)a("graphite",[r*1.1-1.65,-8.43,2.65],.24,.09,12)}for(const r of[-1,1])n(r===-1?"A":"B",[r*4.1,-13.25,-1.46],[],()=>{g("graphite",[0,0,0],[6.8,4.2,2.25],.68),g(x,[0,-1.6,.26],[5.8,2,1.7],.35);const y=(b,l,s=0)=>[b+(v?.58:2.1)*ze(qe*l)**2+l*(v?-1.2:1.7),-2.1-l*((v?10:13)+r*1.8),s-1.37*ze(Je*l)+.6*l];t(v?"black":"copper",xt(4,32,(b,l)=>y(5.3*(b-.5),l)));for(let b=-3;b<4;b++)m(x,Ce(17,l=>y(b*.65,l/16,.05)),.096,32),g("gold",y(b*.65,1,.09),[.41,1.7,.15])})}function B2({box:n,group:t,disc:a,ring:u,slit:m,line:g,bolt:c}){n("black",[0,0,0],[76,111,25],11),n("steel",[0,0,-8],[71,108,15],7),n("carbon",[0,0,6],[70,106,18],8),n("graphite",[0,0,13],[64,101,9],4),n("rubber",[0,-5,17.5],[54,75,3],1.4),n("black",[0,26,19],[53,27,4],2),n("glass",[0,26,21],[48,21,2],1);for(let e=-7;e<8;e++)n(io(e)<2?"mint":"patina",[e*2.8,26,22.25],[1.6,1.5+11*Math.exp(-e*e*.11),.45]);for(let e=0;e<9;e++)n(e%2?"rubber":"graphite",[0,-41+4*e,19],[49,3.4,4],1,[.17,0,0]);n("black",[0,-1,20],[51,19,3],1.4),m("steel",0,-1,21,45,8),m("rubber",0,-1,22,40,5),n("plum",[9,-1,25],[21,14,9],3);for(let e=-2;e<3;e++)n("black",[9+e*2.7,-1,29.5],[1,9,1]);for(const e of[-1,1]){for(const o of[-1,1])c(26*e,45*o,17.6,2);for(let o=-6;o<7;o++)n("black",[e*36,5*o,3],[5,2.8,17],1);n("saffron",[e*31,-28,15],[5,22,5],2)}for(let e=0;e<8;e++)n(e<3?"fire":"black",[-17+4.5*e,45,18],[2.7,4,.8]);t("Dial",[19,57,0],[-qe/2,0,0],()=>{a("black",[0,0,0],9,12),u("gold",[0,0,4],8.7,.95),a("graphite",[0,0,9],8,9);for(let e=0;e<26;e++)n("steel",[8*_e(e*Je/26),8*ze(e*Je/26),9],[.8,.8,7]);m("fire",3.4,0,13.32,6,1.5)}),u("steel",[-22,56,0],7,1.7),g("copper",[[-24,58,0],[-36,66,-2],[-54,52,0],[-55,12,3],[-49,2,3],[-43,18,3],[-46,44,2],[-33,62,-2],[-22,57,0]],2.25,63,!0),n("plum",[-48,47,-1],[13,9,9],2,[0,0,-.35]),n("black",[0,0,-17],[31,92,5],2),n("steel",[0,5,-21],[26,84,6],2),n("rubber",[0,0,-24],[19,54,1])}function C2({group:n,put:t,box:a,disc:u,ring:m,bulb:g,line:c,bolt:e,slit:o}){const v=(f,x,h,r)=>u(f,[0,x,0],h,r,48,[qe/2,0,0]);for(const[f,x,h,r]of[["graphite",125,23,234],["steel",211,44,19],["black",233,49,30],["graphite",250,47,5],["gold",218,45,4],["graphite",18,34,22],["copper",3,31,10],["black",-7,32,11],["steel",-15,31,5]])v(f,x,h,r);for(let f=0;f<20;f++){const x=f*Je/20;a("rubber",[48*ze(x),234,48*_e(x)],[9,26,6],2,[0,x,0]),u("black",[39*ze(x),252.9,39*_e(x)],3,1,8,[qe/2,0,0])}v("black",253,31,3),v("steel",255,24,2),v("rubber",257,21,2);for(const f of[-1,1]){const x=f===1?"saffron":"carbon";c("steel",[[f*26,29,0],[f*38,205,0]],8),c("graphite",[[f*34,138,0],[f*39,202,0]],11),c("gold",[[f*34,135,0],[f*34,141,0]],12);for(const r of[-1,1])c(r===1?"black":"signal",[[f*23,8,r*8],[f*40,63,r*9],[f*42,92,r*13],[f*41,150,r*25],[f*22,216,r*22]],3.5);for(let r=0;r<6;r++)a("black",[f*34,140+r*8,-4],[23,3,21],1.5);const h=(r,y,b=0)=>{const l=(.18+r*1.07)*f,s=42+y*150+ze(r*qe)*12+y*r*7,i=30+y*14+ze(y*qe)*5+b;return[ze(l)*i,s,_e(l)*i]};t(x,xt(24,22,h));for(const r of[0,1])c("steel",Ce(13,y=>h(r,y/12)),1.74);for(const r of[0,1])c("graphite",Ce(13,y=>h(y/12,r)),2);for(const r of[.07,.83,.89])c("black",Ce(13,y=>h(y/12,r,.6)),2);for(const r of[.15,.75])e(...h(.22,r,.2),2.3);c("steel",[[f*12,26,-24],[f*17,192,-32]],8),c(f===1?"saffron":"patina",[[f*12,26,-24],[f*15,121,-31]],10)}a("rubber",[0,114,29],[16,171,15],4,[-.079,0,0]);for(let f=0;f<20;f++)a(f<6?"mint":"steel",[0,50+f*6.5,32+f*.53],[11,2.5,3]);a("rubber",[0,-49,0],[77,76,37],16),a("carbon",[0,-51,12],[69,69,25],10),a("saffron",[2,-51,24],[53,51,6],3,[0,0,.08]);for(const f of[-1,1])for(const x of[-1,1])e(20*f,-51+x*18,27,2);u("graphite",[0,-50,27],14,3),m("gold",[0,-50,29],11,1.8);for(let f=-2;f<=2;f++)o(f===-2?"mint":"black",0,-50+f*2.9,29.6,14,1.6);for(let f=0;f<5;f++){const x=f===4,h=[.95,1,.91,.75,.88][f],r=(f-1.5)*.08;n("Digit "+(f+1),x?[-33,-33,-3]:[(f-1.5)*19.4,-86+3*io(f-1),2],[x?.19:.1,x?.56:r,x?-.87:r],()=>{function y(b){const l=[36,27,21][b]*h;b>2||n("Digit "+(f+1),[0,0,0],[b===0?.02:x?.37:.26+f*.053,0,x&&b?.25:0],()=>{const s=(x?20:17)-b*1.3;u("graphite",[0,0,0],s*.51,s,20,[0,qe/2,0]);for(const i of[-1,1])u("gold",[i*s*.5,0,0],s*.29,1.1,12,[0,qe/2,0]);a("black",[0,-l*.52,0],[s*.8,l-2,s*.83],5),a(b===2?"carbon":"ceramic",[0,-l*.52,3.8],[s*.94,l*.71,s*.6],4);for(const i of[-1,1])c("copper",[[i*3,1,8],[i*3,-l*.5,9],[i*3,-l,6]],.92);b<2?n("Digit "+(f+1),[0,-l,0],[],()=>y(b+1)):g("rubber",[0,-l,0],[s*.43,7,s*.44])})}y(0)})}}function U2({line:n,box:t,bulb:a,group:u,disc:m,ring:g}){const c=[[-2,15,0],[-6,18,0],[-12,16,-1],[-14,8,-2],[-11,-.8,-3],[-7,-10,-2],[-2,-14,0],[3,-15,2],[6,-11,3],[5,-7,3]];n("nickel",c,.86,108),n("gold",c.map(([e,o,v])=>[e,o,v+.65]),.31,108),u("Driver",[4.8,-6,3],[.17,0,-.32],()=>{a("ceramic",[0,0,0],[3.9,6,3.3]),m("graphite",[0,1,3.14],2.18,.58),g("gold",[0,1,3.39],2,.28);for(let e=-1;e<2;e++)for(let o=-1;o<2;o++)m("black",[e*.81,1+o*.82,3.44],.23,.08,8);m("mint",[0,-2,3.14],.42,.3)}),u("Counterweight",[-1.5,13.5,0],[.23,.15,.27],()=>{a("graphite",[0,-2,0],[2.52,4.2,2.37]),a("ceramic",[0,1,0],[2.91,4.6,2.76]),g("gold",[0,-2,0],2.37,.23,[qe/2,0,0]);for(let e=-1;e<2;e++)t(e===0?"mint":"gold",[e*.94,1,2.68],[.39,2.6,.12])})}function La({put:n,line:t,box:a,group:u,bolt:m},g){const c=g===8,e=c?"rain":"chalk",o=c?"strap":"band",v=[[0,214,125],[9,216,126],[58,207,126],[90,218,126],[153,189,108],[222,179,115],[271,174,119],[323,192,126],[382,202,136],[448,210,126],[486,217,114],[515,200,98],[538,155,84],[558,90,77],[564,76,68]],f=(h,r,y=0)=>{const[b,l,s]=Eo(v,r),i=ze(h*1.7+ze(h*3))*19,p=c?1:.87,d=2.8*ze(10*h+ze(b*.03))*ze(r*qe)**2+1.7*ze(18*h-.015*b)+3.3*ze(b*.09+5*ze(1.65*h))*Math.exp(-((r-.24)**2)*24),w=.85*ze(28*h+b*.04);return[(l*p+y+d+w)*ze(h),b+12*_e(2*h)*(1-r)-Math.max(0,_e(h))**6*r**8*(c?19:51),(s+y+d*1.25+w)*_e(h)+i*.42*ze(qe*r)]};n(e,xt(140,84,(h,r)=>f((h-.5)*Je,r)));for(const h of[.007,.027,.043])t(o,Ce(97,r=>f(r*Je/96,h,1.4)),1.36,172);function x(h,r,y=0){const[b,l,s]=f(h,1),i=(c?9:5)*ze(r*3.14)+y+r*(c?14:3);return[b+i*ze(h),l+r*(c?74-29*_e(h):16),s+i*_e(h)]}n(c?"rain":"rib",xt(128,10,(h,r)=>x(h*Je,r)));for(const h of[0,.91,1])t(c?h===.91?"orange":"strap":"rib",Ce(97,r=>x(r*Je/96,h,1.5)),2.1,140);for(const h of[-1,1]){for(const y of[0,qe])t(o,Ce(31,b=>f(y+h*(1.54-.73*b/30),.55+.45*b/30,1)),1.66,73);t(o,Ce(42,y=>f(h*(1.52+.08*ze(y*.19)),.01+.57*y/41,1.2)),2.54,72);const r=c?[[0,48,45],[19,47,44],[55,47,47],[60,58,56],[99,62,53],[178,67,58],[220,71,65],[256,64,62],[293,75,67],[365,81,75],[434,85,80],[480,95,77],[527,85,66],[555,61,50],[571,22,28],[575,0,0]]:[[0,76,58],[9,76,59],[48,83,64],[116,92,75],[143,82,70],[172,61,49],[194,31,26],[198,0,0]];u(h>0?"Left sleeve":"Right sleeve",[h*172,c?-29:319,0],[0,0,h*(c?.19:.38)],()=>{function y(l,s,i=0){const[p,d,w]=Eo(r,s),z=h*(c?116:72),M=ze(s*qe)**2,A=3.5*ze(p*.096+4*ze(l)+2*_e(l*2))*M+1.33*ze(9*l-p*.051);return[z+(d+i+A)*ze(l),p,(w+i+A)*_e(l)-17*M]}const b=(l,s,i,p)=>n(l,xt(64,Math.ceil((i-s)*56),(d,w)=>y(Je*d,s+(i-s)*w,p)));if(b("rib",0,.134,0),b(c?"rain":"denim",.134,.45,0),b(c?"tape":"band",.45,.501,0),c)b("orange",.501,.616,0),b("rib",.616,.678,0),b("orange",.678,1,0);else if(b("denim",.501,1,0),h===-1){n("strap",xt(20,20,(l,s)=>y(-.35+.81*l,.57+.21*s,2.5)));for(let l=0;l<3;l++)t(l===0?"tape":"signal",Ce(8,s=>y(-.21+.5*s/7,.61+l*.047,4)),2,16)}for(const l of[.01,.12,.45,.501])t("strap",Ce(45,s=>y(s*Je/44,l,1.8)),1.68,84);for(const l of[.52,2.78])t("strap",Ce(32,s=>y(l*h,s*.84/31,2.1)),1.47,64)})}if(c){const h=Ce(57,l=>f(0,l/56,5)).concat(Ce(10,l=>x(0,(l+1)/10,5)));t("rib",h,10,130),t("steel",h.map(([l,s,i])=>[l,s,i+8]),2.7,110);for(const l of[-1,1]){t("strap",Ce(48,i=>f(l*.14,i/47,4)),3.1,83),t("tape",Ce(30,i=>f(l*(.153+i*.031),.737+.024*i/29,4)),4,64);const s=(i,p,d=7)=>f(l*(.23+.69*i),p*.183+.157+i*.036,d);n("strap",xt(28,18,s)),n("rain",xt(28,12,(i,p)=>s(i,.78+p*.26,12)));for(const i of[0,.8,1])t("strap",Ce(22,p=>s(p/21,i,14)),2.82,48);for(const i of[.18,.8])m(...s(i,.866,15),3.2);if(l===1){const i=s(.79,.14,9);a("rubber",i,[18,11,6],3);for(let p=0;p<3;p++)a("steel",[i[0]-5+p*5,i[1],i[2]+3],[1.3,5,1])}}const[r,y,b]=f(0,.775,14);a("steel",[r,y,b],[14,20,12],3),a("orange",[r,y-22,b+6],[12,42,8],3),t("strap",[f(-.35,.642,2),f(-.35,.635,21),f(-.37,.594,21),f(-.37,.588,2)],5),t("orange",Ce(13,l=>f(-.41+.07*l/12,.619,24)),1.7,18);for(let l=0;l<7;l++)t(l===0?"orange":"tape",Ce(19,s=>f(qe+(s/18-.5)*1.25,.649-l*.016,3)),1.6,32)}for(const h of[!1,!0]){const r=h?qe:.53,y=h?2.21:1,b=(l,s)=>f(r+y*l,.609+y*s,4);for(let l=-4;l<=4;l++){const s=io(l)>2?c?"orange":"signal":c?"tape":"denim",i=.0134*(5-io(l));t(s,Ce(10,p=>b(l*.043+(p/9-.5)*.047,i*(p/4.5-1))),2.22*y,17)}t(c?"tape":"rib",Ce(18,l=>b((l/17-.5)*.406,-.081)),1.9*y,35)}}function E2(n,t){const a=[];function u(m,g,c,e,o,v=!1){const f=[],x=new de(m,g,c),h=[];function r(U,k="17242a",j=.36,F=0,B=.38){h.push([U.attributes.position.count,-2-B]),U.rotateY(e),U.translate(m,g,c),f.push({g:U,mat:[F?10:j>.4?11:12,k,j,F],gain:1,o:{}})}const y=(U,k,j,F,B,C,T,N,V)=>r((Math.min(U,k,j)<.005?new mt(U,k,j):new Bn(U,k,j,1,Math.min(.004,U*.15,k*.15,j*.15))).translate(F,B,C),T,N,V),b=v?.224:o===3?.138:.3,l=v?.159:o===3?.13:.19,s=l*.5,i=(U,k,j,F,B,C,T=.73)=>r(new $e(F,F,B,24).translate(U,k,j),C,T),p=(U,k,j)=>r(new W0(new R0(U.map(F=>new de(...F))),24,k,7),j,.06,0,.59);o===4&&y(.17,1.02,.16,0,-.51,0,"657974",.71),y(b,.032,l,0,.016,0),y(b-.01,.002,l-.01,0,.033,0,"c29253",.77),y(b-.014,.006,l-.014,0,.037,0,"4a5961",.5),y(b*.76,.008,.002,0,.018,s,"060b11"),y(b*.69,.002,.002,0,.018,s+.001,"80fff9",0,2);for(const U of[-1,1])for(const k of[-1,1])i(U*(b/2-.016),.04,k*(s-.016),.0032,.0015,"b3bbc0"),i(U*(b/2-.016),.0409,k*(s-.016),.0016,4e-4,"151d21",0);for(let U=0;U<9;U++)y(.003,.001,.011,-b*.32+U*.005,.04,s-.022,"0a1016");for(let U=0;U<3;U++)y(.008,.004,.01,b*.21+U*.011,.041,s-.021,U?"151c21":"ff8236",.14,U?0:2);const d=s-.021;y(b*.21,.004,.006,0,.041,d,"cbf6ff",0,2);const w=a.length;t.uniforms.inspection.value[w].set(m+Math.sin(e)*d,g+.044,c+Math.cos(e)*d);const z=q2(o),M=o===0?.134:o===5?.265:o===1?.197:o===3?.118:.109;if(o===3){i(0,.044,-.024,.029,.008,"0d1a1d"),i(0,.078,-.024,.005,.06,"c39058");for(const U of[-1,1])y(.003,.06,.004,U*.007,.077,-.024,"8899a1",.78);y(.017,.017,.025,0,.109,-.016,"202b2d")}else if(o===5||o===4)i(0,.043,0,o===5?.061:.033,.006,"131b20"),i(0,.049,0,o===5?.042:.024,.006,"a77843");else{const U=v?.17:.311,k=v?-.062:-.07;i(0,.044,k,.016,.008,"10161d"),i(0,(U+.044)/2,k,.007,U-.044,"a68056"),y(.017,.012,v?.036:.088,0,U,v?-.072:-.035,"233641",.47),y(.058,.011,.023,0,U+.009,v?-.077:0,"11191d")}for(const U of z.children){const k=U.geometry,j=U.material;o===3&&k.rotateX(-.22),o===0&&k.rotateX(.5),o===5&&k.rotateZ(Math.PI),k.translate(0,M,0),r(k,j.color.getHexString(),j.metalness,j.emissiveIntensity>1?2:0,j.roughness),j.dispose()}v&&p([[.106,.02,.026],[.119,.02,.027],[.122,.006,-.03],[.115,.004,-.091],[.094,.008,-.111],[.077,.006,-.19],[.079,.008,-.212]],.003,"eb7731");const[[,A]]=K0({parts:f});let I=0;for(const[U,k]of h){const j=I+U;for(;I<j;I++)A.attributes.params.setXY(I,-1.05-w*.08,k)}const O=new De(A,t);O.name="Display "+o,n.add(O),a.push([O,x])}return u(24.427,.771,6.224,.08,0,!0),u(26.912,1.284,21.12,-Math.PI/2,5),u(26.866,1.284,21.648,-2.12,1),u(41.305,1.023,30.942,Math.PI,4),u(24.887,1.102,41.075,Math.PI,3),m=>{for(const[g,c]of a)g.visible=c.distanceToSquared(m)<83}}function ms({pos:n,idx:t,point:a,panel:u},m,g){const c={r:1,g:1,b:1},e=2*Math.PI/g;function o(f,x,h=0){const r=Math.floor(f),y=Math.floor(x),b=f-r,l=x-y,s=m+3*(g*y+(r%g+g)%g),i=m+3*(g*y+((r+1)%g+g)%g),p=s+3*g,d=i+3*g,w=z=>n[s+z]*(1-Math.max(b,l))+n[d+z]*Math.min(b,l)+n[i+z]*Math.max(0,b-l)+n[p+z]*Math.max(0,l-b);return[w(0)+h*Math.sin(f*e),w(1),w(2)-h*Math.cos(f*e)]}function v(f,x,h,r,y=!1){const b=u(f,1),l=n.length/3;for(let s=0;s<h.length;s++)for(let i=0;i<x.length;i++){const[p,d]=r(x[i],h[s],i,s);if(a(...p,c,b,d),!i||!s)continue;const w=l+s*x.length+i,z=w-1,M=w-x.length,A=M-1;y?t.push(A,w,z,w,A,M):t.push(A,z,w,w,M,A)}}return{cut:v,pin:o}}function O2(n,t,{coat:a,trim:u,fitted:m,neckline:g,far:c}){const{form:e,ribbon:o,ell:v}=n,f=(l,s,i)=>{g(l,s,i),l[1]-=Math.max(0,1-Math.abs(s)*3.8)*Math.max(i,0)*(m?.005:.012)};if(c){e(a,[[.459,.124,.083],[.483,.085,.076],[.488,.067,.06]],1,9,f,!1);return}e(a,[[.455,.121,.078,0,0,.48],[.461,.116,.08,0,0,.91],[.468,.102,.077],[.48,.088,.073],[.489,.08,.071,0,0,1.07],[.491,.077,.069],[.49,.063,.059,0,0,.66],[.483,.058,.057,0,0,.45]],1,32,f,!1);const{pin:x,cut:h}=ms(n,t,32);m&&e(u,[[.4855,.0833,.072],[.4876,.0821,.0718]],1,32,f,!1);const r=Array.from({length:24},(l,s)=>s+2);h(a,[-.4,-.36,-.29,0,.29,.36,.39],r,(l,s,i)=>{const p=[15e-5,.002,.0032,.0039,.0034,.0027,35e-5][i];return[x(l,s,p),[.35,.74,1.34,1.18,1.09,.86,.31][i]]});for(const l of[-1,1])h(u,[.271,.303],r,(s,i)=>[x(l*s,i,.00382),m?.52:.24],l<0);for(const l of[4.6,9.3,12.85,15.15,17.3,19.52,22.8]){const[s,i,p]=x(.015,l,.0052);v("d5b68e",s,i,p,.0052,.0052,.0026,5,8,4),v("634635",s,i,p-.0025,.0013,64e-5,45e-5,4,5,3)}if(m){for(const l of[17.3,19.52,22.8])for(const s of[-1,1]){const i=(p,d)=>x(s*p,l+d,.00485-.004*Math.max(0,(p-.36)/.43));o(u,[i(.15,.02),i(.36,.074),i(.62,.072),i(.79,.023),i(.74,-.043),i(.58,-.057),i(.18,-.041)],[85e-5,.00115,.00108,.00125,.00107,.00114,81e-5],1)}return}const y=[[.32,22.96],[.72,22.26],[1.24,21.45],[1.76,20.61],[2.29,21.46],[2.98,22.6],[3.81,23.73],[4.9,24.54],[5.91,25.04],[6.95,25.35]];for(const l of[-1,1]){let s=function([i,p],d,w,z){const M=i+(.52+.722*w-i)*d,A=p+(26.71-.053*w-p)*d,I=x(l*M,A,z+.004*Math.sin(d*Math.PI));return I[1]+=.003*d+.004*d*d,I};h(a,y,[0,.016,.06,.21,.38,.56,.73,.86,1],(i,p,d,w)=>[s(i,p,d,w===0?1e-4:w===1?.0045:.0059),w===0?.26:w===1?.42:1.32+.21*Math.cos(p*Math.PI)],l<0),h(u,y,[.065,.095],(i,p,d)=>[s(i,p,d,.00655),.41],l<0)}const b=[1.12,1.21,1.55,2,2.5,3,3.53,3.95,4.124,4.2];h(a,b,[14.62,14.76,15,16,17,17.72,18,18.14,18.23],(l,s,i,p)=>{const d=Math.abs((l-2.66)/1.54),w=i===0||i===b.length-1,z=s+(p<2?.58*d*d:0),M=w||p===0?45e-5:.0038+.0029*(1-d*d)+(p>5?.002:0);return[x(l,z,M),w||!p?.35:p===1?1.32:p===5?.6:p>5?1.45:1.15]}),h(u,b.slice(1,-1),[18,18.115],(l,s)=>{const i=(l-2.66)/1.54;return[x(l,s,.00652+.0029*(1-i*i)),.5]})}function H2(n,{trouser:t,trim:a,side:u,far:m}){const{form:g,pos:c}=n;function e(l,s,i){const p=Math.max(0,i),d=Math.max(0,-u*s),w=Math.min(1,(.024-l[1])*13);w>0&&(l[0]+=w*s*(.019*p*p-.008*d*(1-p)),l[0]-=u*.005*w*p*p,l[1]+=w*.009*p**6)}const o=[[-.09,.061,.137,-.066,0,.48],[-.085,.064,.14,-.067,0,.71],[-.08,.065,.141,-.067,0,.87],[-.069,.065,.141,-.067],[-.065,.064,.14,-.067,0,.87]],v=[[-.066,.063,.139,-.066,0,.58],[-.056,.064,.138,-.066],[-.043,.063,.137,-.065,0,1.2],[-.034,.063,.132,-.062,0,1.35],[-.028,.061,.127,-.059,0,1.41],[-.024,.059,.121,-.055,0,.88],[-.02,.059,.116,-.05,0,1.24],[-.013,.058,.109,-.043,0,1.19],[-.002,.055,.102,-.034,0,1.18],[.012,.053,.094,-.026,0,1.26],[.021,.052,.087,-.019],[.029,.053,.081,-.013],[.034,.054,.078,-.01,0,.69],[.031,.051,.071,-.008,0,.5],[.043,.05,.062,-.003,0,.77],[.066,.052,.06]];if(m){g("b4a589",[o[0],o[2],o[4]],4,9,e),g(t,[v[0],v[2],v[5],v[8],v[12],v[15]],1,9,e);return}g("b4a589",o,4,20,e),g("493f37",[[-.083,.06495,.141,-.067],[-.081,.06528,.14145,-.067]],4,20,e,!1);const f=c.length;g(t,v,1,20,e);const{pin:x,cut:h}=ms(n,f,20),r=[-4,-3,-2,-1,0,1,2,3,4];function y(l,s,i=0){const p=Math.abs(l)*.25,d=x(l,s-2.4*p*p,58e-5+i*p);return d[1]+=.00105-66e-5*p+i*(1-p),d}h(t,r,[6.37,6.52,6.69,6.87],(l,s,i,p)=>[y(l,s),[.35,1.8,1.55,.66][p]]),h(a,r,[6.525,6.708],(l,s)=>[y(l,s,7e-4),.37]);for(const l of[-1,1]){const s=[1.69,1.78,1.98,2.19,2.32,2.39],i=[7,8,9,10,11,12],p=(d,w,z)=>x(l*(d+(12-w)*.24),w,z);h(t,s,i,(d,w,z)=>{const M=p(d,w,.00165);return M[1]+=75e-5,[M,[.55,1.7,.57,.78,1.5,.5][z]]},l<0),h(a,[1.758,1.815],i,(d,w)=>[p(d,w,.00243),.26],l<0)}const b=Array.from({length:21},(l,s)=>s-10);h(t,b,[10.94,11.38,11.76],(l,s,i,p)=>[x(l,s,.001),[.66,1.52,1.13][p]]),h(a,b,[11.47,11.71],(l,s)=>[x(l,s,.00155),.35]),h(a,[9.68,10,10.32],[3,5,7,9,11],(l,s)=>[x(l,s,.0013),.43])}const Xt=(...n)=>new de(...n),{cos:ro,sin:N0,min:eo,max:No}=Math,vs=[[28,9.05,1.51],[8.6,9.38,1.645],[-10.9,8.85,1.49],[-29,7.78,1.16]],G2=Xt(.058,-.04,.065),to=Xt(-.069,.148,.062);function _2(){const n=O1(4),t=(...a)=>n.stamp(...a,0);t(58,-40,65,20,23,20),t(57,-26,49,21,28,24),t(55,-10,32,18,33,22),t(53,-3,16,15,38,25),t(51,.5,2,12.7,35,16),t(37,3,48,15,23,15),n.segment([[44,-9,51,15],[32,11,48,13.2],[16,21,49,11.6],[-1,26,48.7,10.4],[-14,29,46.7,10],[-26,30,40,9.7],[-36,29,31,9]],0);for(const[a,u,m]of vs){const g=[[52,.83*a,20,u+2.8],[50,a,4,u+1.66]];for(let c=0;c<=6;c++){const e=c/6,o=m*e,v=u+.69-1.61*e,f=38+v+.39;g.push([ro(o)*f,a-4*e*e,-N0(o)*f,v])}n.segment(g,0)}return n.mesh()}const M1=(n,t)=>n.setX(n.x*t);function W2({id:n,j:t,far:a,skin:u,form:m,add:g,ell:c,pos:e,idx:o,point:v}){const f=t?1:-1;if(a)c(u,.055*f,-.017,.04,.021,.043,.046,2),c(u,.046*f,0,-.009,.018,.04,.034,2),c(u,.018*f,-.006,-.041,.031,.035,.013,2);else{const{p:y,indices:b,shade:l}=_2(),s=e.length/3,i=new it("#"+u);for(let d=0,w=0;d<l.length;d++,w+=3){const z=y[w],M=y[w+1],A=y[w+2],I=eo(1,.6+No(0,Math.hypot(z,A)-.038)*29),O=M+.004*eo(1,No(0,-A/.046)**3),U=eo(Math.abs(O-.0182),Math.abs(O+.0012),Math.abs(O+.02)),k=1-.48*eo(1,No(0,(.012-A)*70))*Math.exp(-((U/.00216)**2));v(f*z,M,A,i,2,I*k*l[d])}for(let d=0;d<b.length;d+=3)o.push(s+b[d],s+b[t?d+1:d+2],s+b[t?d+2:d+1]);const p=(d,w,z,M)=>{const A=new At(1,9,5).scale(.00132,M,.0062).rotateY(d*f);g("cb9076",A.translate(f*z*ro(d),w,-z*N0(d)),2)};for(const[d,w,z]of vs)p(z-.045,.001*(d-3.8),.001*(36+2*w),55e-5*w);p(-2.357,.029,.0563,.0055)}const x=n===105?"e6d7b3":n===36?"514459":n===37?"913d3c":"2e7675",h=(y,b,l,s=!1)=>m(y,l.map(([i,p,d])=>[.001*i,.001*p,.001*p,0,0,d]),b,22,null,s);h(x,26,a?[[-68,33],[-45,38],[49,38],[65,42]]:[[-69,30],[-67,33],[-63,34],[-46,38,.92],[-38,38,.75],[38,38,.78],[44,38],[60,41],[65,41,.72]],!0),h("d4ab68",5,[[52,40],[54,41.6],[63,42.3],[65,41]]),h("203337",4,[[64,42],[68,42],[71,37],[72,36]],!0),a||(h("d3a972",5,[[-53,36.8],[-51,37.5],[-49,37.6]]),h("498383",26,[[71,29],[73,29],[73,27],[71,26]]),c("a87b47",-.01*f,.072,.01,.0076,.0037,.0076,5));const r=[Xt(-.01,.071,.01),Xt(-.015,.107,.014),Xt(-.021,.122,.019),Xt(-.034,.132,.032),to.clone()].map(y=>M1(y,f));g("e5c987",new W0(new R0(r),a?4:13,.0038,a?5:9,!1),4),a||c("4d3427",f*to.x,to.y,to.z,.00312,.00312,.00312,4)}const Fa=n=>(n=eo(1,No(0,n)),n*n*(3-2*n));function X2(n,t,a,u,m,g,c){if(g){const l=g.drinkActive??m;m=g.drinkActive=l+(m-l)*(1-Math.exp(-c*4.4))}const e=u==="date",o=e||n>=104,v=n===36?-1:1,f=o?(t/8.64+.5*(n%2))%1:(t*(.099+.004*(n%6))+n*.173)%1,x=(l,s)=>Fa((f-l)/(s-l)),h=(x(.024,.192)-x(.408,.613))*m,r=(x(.072,.244)-x(.374,.544))*m,y=(x(.19,.25)-x(.363,.414))*Fa((r-.84)/.16),b=.5+.5*ro(a*1.91);return{job:u,c:a,active:m,move:b,cupArm:v===1?1:0,sipFocus:h,lift:r,seal:y,chat:o&&f>.61&&f<.94,lean:.03+.053*h,pitch:-.036-.166*h+.128*y,yaw:(e?v*(.33+.07*N0(t*.92)):.155*N0(a*.87))*(1-h)-v*.083*h,turn:(e?v*.19:.061*N0(a*1.94))*(1-.8*h),smile:o?.43:.076}}const $2=Xt(0,-1,0),p0=Xt(),Na=Xt(),Mo=Xt(),a1=Xt(),Ra=Xt(),s1=new Yt,qa=new Yt,Y2=new x0;function Z2({id:n,rig:t,shape:a,mat:u},m,g,{c,lift:e,seal:o,sipFocus:v}){const f=g?1:-1,x=g?12:9,h=t[x+2],r=u.uniforms.expression.value;r.x+=(.245-r.x)*o,r.y+=(1-r.y)*o*(.19+.08*N0(4*c)),r.z*=1-.78*v,r.w-=(.56-.32*o)*v,u.uniforms.affect.value.x*=1-.83*o,h.makeRotationFromEuler(Y2.set(.036+.268*e+.024*N0(2*c),f*(.36+.192*e+.054*ro(c)),f*.05*e,"YXZ")),p0.copy(to).multiplyScalar(-1),M1(p0,f).applyMatrix4(h),Na.set(0,.04,-.082).applyMatrix4(t[2]).add(p0),p0.set(f*(.112+.017*ro(c)),.26+(n>=104?.064:0)+.015*N0(c*1.28),-.347+.012*N0(c)),p0.add(Mo.setFromMatrixPosition(t[0])).lerp(Na,e),p0.z-=.047*e*(1-e)*4,h.setPosition(p0),M1(Mo.copy(G2),f).applyMatrix4(h);const y=Wt(m,Mo,p0.set(f*.45,-1,.34),a.upper,a.fore);a1.subVectors(y,m).normalize(),Ra.subVectors(Mo,y).normalize(),s1.setFromUnitVectors($2,a1),t[x].makeRotationFromQuaternion(s1).scale(p0.set(1,a.upper/yt.upper,1)).setPosition(m),qa.setFromUnitVectors(a1,Ra).multiply(s1),t[x+1].makeRotationFromQuaternion(qa).scale(p0.set(1,a.fore/yt.fore,1)).setPosition(y)}const D0=(...n)=>new de(...n),{sin:Ro,cos:z1}=Math,K2=D0(.011,-.008,.072),P1=D0(0,-.268,0),S1=.75,gs=[27.6,8.6,-10.3,-27.6];function Q2(){const n=O1(2),t=(...u)=>n.stamp(...u,0),a=u=>n.segment(u,0);t(11,-8,72,21,26,20),t(12,-7,56,22,30,24),t(17,-4,39,21,35,22),t(24,-3,19,15.9,38,24),t(26,-1,6,12.6,34,16),t(-4,13,38,16,24,19),a([[2,4,52,15],[-11,21,33,12.7],[-21,33,22,11.5],[-24,40,6,10.6],[-20,43,-10,9.9],[-12,43,-19,9.1]]);for(const[u,m]of gs.entries()){const g=[9.4,9.7,9.1,8.25][u],c=(1.5-u)*.78,e=u===3?2:0;a([[27,m*.82,21,g+2.8],[27,m,1,g+1.42],[22,m+c,-10,g+.97],[13,m+c,-19,g+.32],[1,m,-22,g],[-11,m-1,-19,g-.35],[-19,m-2,-11,g-.72],[-21+e*.24,m-3,1-e*3,g-1]])}return n.mesh()}function J2({far:n,skin:t,form:a,add:u,ell:m,pos:g,idx:c,point:e}){if(n)m(t,.012,-.007,.052,.024,.031,.041,2),m(t,.011,.001,.008,.031,.044,.039,2),m(t,-.012,.029,.004,.016,.019,.034,2);else{const{p:f,indices:x,shade:h}=Q2(),r=g.length/3,y=new it("#"+t);for(let l=0;l<h.length;l++){const s=3*l,i=f[s],p=f[s+1],d=f[s+2],w=Math.min(1,.63+Math.max(0,Math.hypot(i,d)-.012)*28),z=Math.min(1,Math.max(0,(.024-d)*54)),M=p-.112*d,A=Math.min(Math.abs(M-.0181),Math.abs(M+85e-5),Math.abs(M+.019)),I=1-.49*z*Math.exp(-((A/.00214)**2));e(i,p,d,y,2,h[l]*w*I)}for(const l of x)c.push(r+l);const b=(l,s,i,p,d,w=1)=>{const z=new At(1,10,6).scale(.00142,d,.0067*w).rotateY(p).translate(l,s,i);u("cb927c",z,2)};for(const[l,s]of gs.entries())b(l===3?-.0266:-.0281,(s-3)*.001,l===3?-.007:-.002,l===3?-.29:-.085,l===3?.0041:.0049);b(-.0192,.043,-.0231,-.83,.0058,1.11)}const o=(f,x,h,r=14)=>a(f,h.map(([y,b,l=0,s=1])=>[y*.001,b*.001,b*.001,l*.001,0,s]),x,r,null,!1);o("6d3721",1,[[-68,10,0,.72],[-65,14],[-62,15],[-56,15],[-52,14],[-42,12.5,0,.79],[48,12.5,0,.63],[55,14],[66,15],[71,13.5],[74,8],[75,0]],18),o("c89c55",5,[[-72,7],[-69,12],[-66,14],[-64,14],[-63,13]]),o("473a2d",4,[[-61,15.4],[-59,15.4]]),o("b4834a",5,[[59,14.7],[61,14.9]]),o("81949d",5,[[-244,6,29,.69],[-240,9,27,.79],[-234,8,19],[-226,7,9],[-216,6.3,2],[-201,5.7],[-136,5.7],[-77,7.7,0,.77],[-72,8.3,0,.62],[-68,9.1,0,.44]],12);const v=(f,x,h)=>{const r=new Qa(x.map(([y,b])=>new no(.001*y,.001*b)),n?10:22);u(f,r.rotateX(-S1).translate(...P1),h)};if(v("b8bebb",[[0,-37],[13,-36],[26,-30],[35,-21],[41,-11],[42,-2],[43,0],[42,2],[40,1],[38,-9],[33,-19],[21,-29],[0,-34]],5),v("9b4922",[[40,-5.6],[35,-5],[13,-4.7],[0,-4.7]],4),!n)for(let f=0;f<5;f++){const x=f*2.4,h=new At(1,7,4).scale(.0042,.0019,.0071).rotateY(x+.64).translate(.02*Ro(x),-.0046,.02*z1(x));u(["608835","ca6128","99af47","8a2420","dfbe79"][f],h.rotateX(-S1).translate(...P1),4)}}const ec=D0(0,1,0),tc=D0(0,-1,0),i1=D0(),r1=D0(),c1=D0(),Da=D0(),$n=D0(),l1=new Yt,Va=new Yt,nc=new x0;function oc({mesh:n,rig:t,shape:a,attention:u},m,g){const c=g*1.917+.18*Ro(2.42*g),e=(.5+.5*z1(c/3))**9,o=(1-e)**6,v=(.24+.76*o)*(1-.57*u),f=v*z1(c),x=v*Ro(c);i1.set(Lo[0]+.031*o-.035*x,Lo[1]-.022-.004*Ro(2*c)+.066*e,Lo[2]-.029*o+.044*f),i1.sub(n.position).applyAxisAngle(ec,-n.rotation.y).divide(n.scale);const h=t[14];h.makeRotationFromEuler(nc.set(S1+.041*x,.713-.086*f-.048*e,0,"YXZ")),$n.copy(P1).applyMatrix4(h),h.setPosition(i1.sub($n)),r1.copy(K2).applyMatrix4(h);const r=Wt(m,r1,$n.set(.74,-1,.81),a.upper,a.fore);c1.subVectors(r,m).normalize(),Da.subVectors(r1,r).normalize(),l1.setFromUnitVectors(tc,c1),t[12].makeRotationFromQuaternion(l1).scale($n.set(1,a.upper/yt.upper,1)).setPosition(m),Va.setFromUnitVectors(c1,Da).multiply(l1),t[13].makeRotationFromQuaternion(Va).scale($n.set(1,a.fore/yt.fore,1)).setPosition(r)}const co=new de(0,1,0),bs=n=>Math.min(1,Math.max(0,n)),Ln=n=>(n=bs(n),n*n*(3-2*n)),pn=n=>new de().setFromMatrixPosition(n),H1=n=>n===9?-1:1,G0=.033,ac=.39,A1=(n,t,a)=>E1(n.d,t,Ln(n.start+(2*n.target-1)*a/n.d.seconds));function sc(n,t,a){const{d:u,x:m}=t,g=Math.sign(m-u.x);return new de(u.x+g*(dn.depth+dn.radius),u.y+dn.height+.084,u.z+a).sub(n.position).applyAxisAngle(co,-n.rotation.y).divide(n.scale)}function j1(n,t,a,u,m,g){const c=H1(a),e=sc(n,t,u),o=new de(Math.sign(t.x-t.d.x),0,0).applyAxisAngle(co,-n.rotation.y),v=g.clone().sub(e);v.y*=.35,v.normalize().lerp(o,.32).normalize();const f=co.clone().cross(v).normalize(),x=new Ke().makeBasis(f,v,f.clone().cross(v)),h=new Yt().setFromRotationMatrix(x),r=new de(-c*(.01824+.024*m),-.15+.036*m,-.01632).applyQuaternion(h),y=new de(.02016*c,.02063,.00288).normalize().applyQuaternion(h),b=o.clone().addScaledVector(y,-o.dot(y));return r.addScaledVector(b,-.0094/Math.max(.26,b.length())),{wrist:e.sub(r),rotation:h}}function ic(n,t,a){const{d:u}=t,{mesh:m,rig:g,shape:c}=n,e=new de(Math.sign(t.x-u.x),0,0).applyAxisAngle(co,-m.rotation.y);if(e.z<.16)return null;let o=1/0,v=null;for(const f of u.court?[-1,1]:[1])for(let x=0;x<=22;x++){const h=.26+x*.018,r=A1(t,f,h);if(!(Math.abs(r)>u.w*.5-.085))for(const y of[9,12]){const b=pn(g[y]),{wrist:l}=j1(m,t,y,r,.35,b),s=l.sub(b),i=s.length();if(s.z>.01||i>c.upper+c.fore+.14||i<.18)continue;const p=Math.abs(s.x)*.72+Math.abs(i-.464)+.48*Math.abs(h-.374)+Math.max(0,-H1(y)*s.x-.154)+(!a&&t.target?4.8*(1-e.z)*(h-.26)+Math.max(0,.486+s.z)*2:0);p>=o||[-G0,G0].some(d=>{const w=A1(t,f,h+d);if(Math.abs(w)>u.w*.5-.067)return!0;const{wrist:z}=j1(m,t,y,w,.35,b);return z.distanceTo(b)>c.upper+c.fore+.125})||(o=p,v={index:y,leaf:f,t:h,third:a})}}return v}function rc(n,t,a,u){const m=t.doors.reach,{mesh:g,rig:c,shape:e,mat:o}=n;if(m.plan===void 0&&(m.plan=m.cancel==null?ic(n,m,a):null),!m.plan||a!==m.plan.third)return;const{index:v,leaf:f,t:x}=m.plan,h=H1(v),r=m.age,y=r-x,b=Ln(r/(x-G0)),l=Ln((y-G0)/ac),s=m.cancel==null?1:1-Ln((r-m.cancel)/.18),i=b*(1-l)*s;if(!i)return;const p=Math.min(.065,Math.abs(y)),d=p-Math.max(0,p-G0)**2/(2*(.065-G0)),w=Math.abs(y)<G0?E1(m.d,f):A1(m,f,x+Math.sign(y)*d),z=j1(g,m,v,w,.35,pn(c[v])),M=pn(c[1]),A=z.wrist.clone().sub(pn(c[v])),I=e.upper+e.fore-8e-4,O=bs((A.length()-I+.03)/.16)*.408;A.y=0;const U=co.clone().cross(A.normalize()),k=new Ke().makeRotationAxis(U,i*O);k.setPosition(M.clone().sub(M.clone().applyMatrix4(k)));for(const D of[1,2,9,10,11,12,13,14])c[D].premultiply(k);const j=pn(c[v]),F=pn(c[v+2]),B=pn(c[v+1]),C=F.lerp(z.wrist,i);C.sub(j).clampLength(Math.abs(e.upper-e.fore)+.002,I).add(j);const T=B.sub(j).normalize().lerp(new de(h*.83,-1,.34),i),N=Wt(j,C,T,e.upper,e.fore);u(c[v],j,N,yt.upper),u(c[v+1],N,C,yt.fore);const V=c[v+2],_=new Yt().setFromRotationMatrix(V).slerp(z.rotation,i);V.makeRotationFromQuaternion(_).setPosition(C);const Y=o.uniforms.affect.value,S=.06+.29*Ln((y+.126)/.093)*(1-Ln((y-G0)/.102));Y.w+=(S-Y.w)*i}function cc(){const n=O1(3);n.stamp(0,-3,1,22.5,20,26,0),n.stamp(-1,-21,0,21,29,32,0),n.stamp(-1,-37,1,18.1,29,36,0),n.stamp(-12,-35,-17,13,26,18,.12),n.stamp(-7,-44,23,11,27,14,0),n.stamp(-1,-56,1,14.9,20,36,0),n.segment([[-8,-15,-17,13],[-16,-32,-28,13],[-22,-49,-36,12],[-26,-63,-43,10.7],[-29,-74,-41,9.8],[-29,-86,-36,9],[-28,-91,-35,6.4]],1);for(let t=0;t<4;t++){const a=t-1.5,u=18.7*a,m=[9.45,9.58,9.08,8.05][t],g=[-79,-82,-78,-71][t],c=[74,80,74,61][t],e=[.77,1,1.12,1.33][t],o=[.6,1,0,-3][t];n.segment([[o,-43,u*.76,m+5.8],[o,-62,u*.96,m+3.5],[o,g,u,m+.8],[o-2*e,g-c*.28,u+a*.8,m-.23],[o-5*e,g-c*.485,u+a,m+.18],[o-12*e,g-c*.696,u+1.3*a,m-1.13],[o-15*e,g-c*.779,u+1.3*a,m-1.19],[o-23*e,g-c*.927,u+a,m-1.3],[o-26*e,g-c*.96,u+a,m-2.39]],0),n.segment([[o+14,-23,u*.45,4.7],[o+13,-55,u*.92,3.56],[o+9,g+3,u,3]],0)}return n.mesh()}function lc(n,t,a,u){const m=n?1:-1;a(t,cc(),m);for(let g=0;g<4;g++){const c=(g-1.5)*.0197,e=[-.1435,-.151,-.141,-.121][g],o=[-.0084,-.0138,-.0172,-.0256][g]*m;u("c68770",o,e,c,.0047,.006,.0054,28,8,6)}}const fc=`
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
`;let f1;function pc(){if(f1)return f1;const n=256;let t=147533;function a(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}const u=new Uint8Array(n*n*4),m=[4,8,16,32,64,128].map(e=>{const o=Float32Array.from({length:e*e},()=>a()-.5);return(v,f)=>{const x=v*e/n,h=f*e/n,r=x|0,y=h|0,b=(r+1)%e,l=(y+1)%e,s=(x-r)**2*(3-2*(x-r)),i=(h-y)**2*(3-2*(h-y));return(o[y*e+r]*(1-s)+o[y*e+b]*s)*(1-i)+(o[l*e+r]*(1-s)+o[l*e+b]*s)*i}}),g=e=>Math.min(255,Math.max(0,Math.round(128+e*255)));for(let e=0;e<n;e++)for(let o=0;o<n;o++){const v=4*(o+e*n),f=m[0](o,e),x=m[1](o,e),h=m[2](o,e),r=m[3](o,e),y=m[4](o,e),b=m[5](o,e),l=a()-.5,s=o+.71*h+.24*y,i=e+.53*x+.31*r,p=Math.floor(s/4)+Math.floor(i/4)&1,d=Math.sin(s*1.5707963),w=Math.sin(i*1.5707963);u[v]=g((p?d:w)*.27+.085*(d+w)+.16*l+.12*r),u[v+1]=g(.51*l+.47*b+.23*y-(b>.34?.22:0)),u[v+2]=g(.39*b+.4*y+.48*r+.18*l),u[v+3]=g(.66*f+.46*x+.28*h+.13*r)}const c=new po(u,n,n);return c.name="Indigo · twill, pores, pigment and dye",c.wrapS=c.wrapT=C1,c.minFilter=U1,c.magFilter=fo,c.generateMipmaps=!0,c.needsUpdate=!0,f1=c,c}const uc=["b98370","ac775f","be8875","bd8c76","b7836c","b88972","b8846e","b6826c","b2816d"];function dc(n){return uc[n]||"b6816a"}const hc=`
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
`,{abs:u0,sin:Yn,cos:Zn,max:S0,min:A0,sqrt:Kn}=Math,zo=18,p1=4,mc=[0,1].map(n=>is.map((t,a)=>vn(a,0,n)).filter((t,a)=>a&&a!==17&&a!==18));function vc(n,t){return n.rank-t.rank}const gc=[[1,0,1],[-1,0,1],[.8,.6,1],[-.8,.6,1],[.8,-.6,1],[-.8,-.6,1],[.8,.6,.82],[-.8,.6,.82],[.8,-.6,.82],[-.8,-.6,.82]];function bc(){const n=ki.map(i=>({route:i,pose:{},drawn:!1,ox:0,oz:0,last:-1,d:0,rank:0,prevX:0,prevZ:0,fresh:!0})),t=new Map(n.map(i=>[i.route,i])),a={v:{},footBlocked:(i,p)=>a.player.footBlocked(i,p)},u=[],m=[],g=[],c=[],e=[];let o=-1,v=1/0,f=1/0,x=-1,h=0;function r(i,p,d){v=i,f=p,x=d,u.length=e.length=0;for(const w of n){const z=w.route;z.shift!=="both"&&z.shift==="night"!==d||(i-z.x)**2+(p-z.z)**2<=(zo+p1+z.radius)**2&&u.push(w)}for(const w of mc[+d])(i-w.x)**2+(p-w.z)**2<=(p1+7)**2&&e.push(w)}function y(i,p,d,w){var z;return d>42.16&&u0(w)<23.75&&u0(p.y-ba(d,w))>.45?!0:(z=i.footBlocked)==null?void 0:z.call(i,d,w)}function b(i,p,d,w,z){let M=.2304;for(let A=0;A<c.length;A++){const I=c[A];if(i===I||u0(i.y-I.y)>.65)continue;const O=p-I.x,U=d-I.z;if(O*O+U*U>9)continue;const k=w+I.speed*Yn(I.yaw),j=z+I.speed*Zn(I.yaw),F=A0(.4,S0(0,-(O*k+U*j)/S0(.001,k*k+j*j))),B=(O+F*k)**2+(U+F*j)**2;B<M&&(M=B)}return M}function l(i,p,d,w){var X,E;const z=i.pose,{x:M,z:A}=z,I=M-p.p.x,O=A-p.p.z,U=-z.speed*Yn(z.yaw),k=-z.speed*Zn(z.yaw),j=U-(((X=p.v)==null?void 0:X.x)||0),F=k-(((E=p.v)==null?void 0:E.z)||0),B=j*j+F*F,C=p.bike&&!p.bike.sky&&Number.isFinite(p.bike.yaw),T=C?Yn(p.bike.yaw):0,N=C?Zn(p.bike.yaw):0,V=B>.001?A0(C?.56:.38,S0(0,-(I*j+O*F)/B)):0,_=I+V*j,Y=O+V*F,S=A0(.59,S0(-.59,_*T+Y*N)),D=_-T*S,$=Y-N*S,G=D*D+$*$,W=p.bike?.89:.615;let Z=0,P=0;if(G<W*W){let Q=D,ie=$;C?(Q=N,ie=-T):B>.04?(Q=F,ie=-j):G<.01&&(Q=Zn(z.yaw),ie=-Yn(z.yaw));const oe=Kn(Q*Q+ie*ie);Q/=oe,ie/=oe;const ne=Q*i.ox+ie*i.oz,J=D*Q+$*ie;(u0(ne)>.08?ne<0:u0(J)>.04?J<0:i.route.seed%2)&&(Q=-Q,ie=-ie);let ae=1/0;for(const[re,se,ee]of gc){const ue=re*Q-ie*se,he=re*ie+Q*se,we=D*ue+$*he,Pe=A0(.94,Kn(we*we+W*W-G)-we)*ee,xe=ue*Pe,Le=he*Pe;if(y(p,z,M+xe,A+Le))continue;const Oe=b(z,M+xe,A+Le,U,k),He=A0(.59,S0(-.59,(_+xe)*T+(Y+Le)*N)),Mt=30*(C?S0(0,.7**2-(_+xe-T*He)**2-(Y+Le-N*He)**2):0)+40*(.48*.48-Oe)+.13*Pe+(xe-i.ox)**2+(Le-i.oz)**2+(se?.5:0)+(ee<1?.26:0)+(V>0&&y(p,z,M+xe+U*V,A+Le+k*V)?2:0);if(Mt<ae&&(ae=Mt,Z=xe,P=Le),Mt<.5)break}}else if(!i.ox&&!i.oz)return;const R=Z-i.ox,H=P-i.oz,K=Kn(R*R+H*H),te=w?1:A0(1-Math.exp(-d*(G<W*W?15:7)),d*2.45/S0(.001,K));let q=i.ox+R*te,L=i.oz+H*te;q*q+L*L<4e-6&&(q=L=0);for(let Q=0;Q<3;Q++){let ie=!1;for(let oe=-1;oe<c.length;oe++){const ne=oe<0?p.p:c[oe];if(z===ne||u0(z.y-ne.y)>.65)continue;const J=M+q-ne.x,ae=A+L-ne.z,re=oe<0&&C?A0(.59,S0(-.59,J*T+ae*N)):0,se=J-re*T,ee=ae-re*N,ue=se*se+ee*ee,he=oe<0?p.bike?.56:.485:.45;if(ue>=he*he||ue<1e-6)continue;const we=Kn(ue);let Pe=he/we-1;if(oe<0&&C&&y(p,z,M+q+se*Pe,A+L+ee*Pe)){let xe=0,Le=Pe;for(let Oe=0;Oe<4;Oe++){const He=(xe+Le)*.5;y(p,z,M+q+se*He,A+L+ee*He)?Le=He:xe=He}Pe=xe}q+=se*Pe,L+=ee*Pe,ie=!0}if(!ie)break}if(!w){const Q=M+q-i.prevX,ie=A+L-i.prevZ,oe=Kn(Q*Q+ie*ie);oe>d*4.7&&(q=i.prevX-M+Q*d*4.7/oe,L=i.prevZ-A+ie*d*4.7/oe)}y(p,z,M+q,A+L)&&(!w&&!y(p,z,i.prevX,A+L)?q=i.prevX-M:!w&&!y(p,z,M+q,i.prevZ)?L=i.prevZ-A:q=L=0),i.ox=q,i.oz=L,z.x=M+q,z.z=A+L,z.x>42.16&&u0(z.z)<23.75&&(z.y=ba(z.x,z.z))}function s(i,p,d){var F;h++,g.length=m.length=c.length=0;const w=S0(0,A0(.1,p-o)),z=p<o||p-o>.3;o=p;const M=i==null?void 0:i.company;if(M==null||M.nearby.clear(),!(i!=null&&i.p)||i.atHome||i.p.y>10)return g;const{x:A,y:I,z:O}=i.p,U=d>.5,k=i.bike?32:16,j=t.get((F=M==null?void 0:M.active)==null?void 0:F.route);if(j&&M.actor){const B=Object.assign(j.pose,M.actor);j.d=(A-B.x)**2+(O-B.z)**2,j.rank=-1,j.talking=M.conversation===M.active,j.talking&&(B.speed=0,B.focus=1,B.yaw=Math.atan2(B.x-A,B.z-O)),g.push(j),c.push(B),M.nearby.set(M.active,B)}(x!==U||(v-A)**2+(f-O)**2>p1**2)&&r(A,O,U);for(let B=0;B<u.length;B++){const C=u[B],T=C.route;if(C===j||(A-T.x)**2+(O-T.z)**2>(zo+T.radius)**2||!T.ramp&&u0(I-T.y)>5.5)continue;C.prevX=C.pose.x,C.prevZ=C.pose.z;const N=M==null?void 0:M.identify(T);C.talking=!!N&&M.conversation===N;const V=C.talking&&C.last===h-1?C.pose:Mi(T,p,d,C.pose),_=(A-V.x)**2+(O-V.z)**2+2*(I-V.y)**2;_>=zo*zo||(C.d=_,C.rank=N&&_<9?0:C.drawn?_-A0(.24*_,9):_,g.push(C),!(_>49||u0(I-V.y)>1.4||V.y===4.8)&&(C.fresh=C.last!==h-1||z,C.fresh&&(C.ox=C.oz=0),C.last=h,c.push(V),N&&M.nearby.set(N,V),C.talking?(V.speed=0,V.focus=1,V.activity="chat",V.chat=!0,V.yaw=Math.atan2(V.x-A,V.z-O)):(_<k||C.ox||C.oz)&&m.push(C)))}if(m.length){for(const B of e)c.push(B);if(A>9&&A<25&&u0(O)<19&&c.push(vn(17,p,d),vn(18,p,d)),j&&M.actor){const B=M.actor;a.player=i,a.p=B,a.v.x=-B.speed*Yn(B.yaw),a.v.z=-B.speed*Zn(B.yaw),c.push(i.p);for(const C of m){const T=(C.pose.x-B.x)**2+(C.pose.z-B.z)**2;l(C,T<C.d?a:i,w,C.fresh)}}else for(const B of m)l(B,i,w,B.fresh)}return g.sort(vc),g}return{crowd:n,sample:s}}const xc=[3168621,12887159,7418929,9615276,11763763,2902341,4540006,12019015,13287593,3757652,8668242,5864087,8550485,4208708,13603194,6912361,2180962,12303267,14469024,3695717,5844803,10183243,6055793,2633277],yc=[2573912,5532774,11363128,4810106,9062461,3561307,6776655,12683062],wc=[2241603,4473414,2894127,6376509,4409405,2304053,4479597,4732483,7825489],kc=[14531716,3948866,9020057,11902853,2112850,7683644,12370346];function Mc(n,t,a,u){let m=(n+1)*48271;const g=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,c=b=>b[Math.floor(b.length*g())],e=a||t==="cargo"||t==="scan"||t==="probe"||t==="radio",o=c(e?yc:xc),v=c(wc),f=c(kc),x=g(),h=e?a||x<.45?4:x<.7?3:0:x<.47?0:x<.62?1:x<.74?2:x<.88?3:x<.96?-14:17,r=g()-.5,y=!a&&t!=="cargo"&&g()<.085;return{dye:o,denim:v,edge:f,pattern:h,chest:1+r*.115+.062*(g()-.5),waist:1+r*.166+.115*(g()-.5),limbs:.974+r*.146+.064*(g()-.5),faceWidth:.94+.12*g(),faceHeight:.965+.07*g(),portrait:y?+u:(u?6:3)+Math.floor(g()*3),elder:y,tan:.71+.42*g(),warmth:g()-.5,pace:.87+.26*g(),ease:g()-.5}}function zc(n,t,a){if(n.length<=18)return 18;const u=a?23:34;let m=0,g=0;for(const c of n)if(!(c.d>=49||Math.abs(c.pose.y-t)>1.4)&&(m+=Math.min(1,(49-c.d)/24),c.d<16&&(g+=Math.min(1,(16-c.d)/7)),m>=8&&g>=2))return u;return m=Math.min(8,m)*Math.min(1,g*.5),18+Math.floor((u-18)*Math.max(0,m-4)*.25)}const An=[[0,11,62,-38],[5,31,73,-3],[14,44,79,19],[24,52,78,34],[42,60,79,57],[58,65,79,78],[80,72,80,94],[98,74,80,102],[112,75,80,104],[130,76,84,103],[151,77,84,98],[175,73,79,86],[197,57,64,69],[211,32,35,42],[217,3,1,8]],{sin:Be,cos:Gt,exp:Pc,abs:G1,max:hn,min:T1,PI:Po}=Math,ge=(n,t)=>Pc(-n*n/(t*t));function xs(n,t){return{19:0,21:1,27:1,31:0,33:2,23:5,105:0,1:7,2:3,4:4,5:6,18:3,24:5,37:4,55:8}[n]??(t?3+(n*7+(n>>2))%3:6+(n*5+(n>>2))%3)}function Sc(n,t,a,u){const m=(t?.994:1.054)+.024*Be(n*3.16+.5),g=(t?-1:3)+2.4*Gt(n*1.45),c=1+.02*Gt(3.5*n),e=n===33?4:1.5*Be(n*.81),o=[],{line:v}=ys(n,t,a),f=new Map;function x(h,r,y){if(h<.028)return 1;let b=f.get(r);(b===void 0||b.back!==y<0)&&(b={height:v(Math.atan2(r,y),y),back:y<0},f.set(r,b));const l=T1(1,hn(0,(h*1e3-b.height+11+hn(0,-y)*9)/(y>.56?13:26)));return 1-.963*l*l*(3-2*l)}for(let h=0;h<An.length-1;h++){const r=An[h],y=An[h+1],b=An[hn(0,h-1)],l=An[T1(h+2,An.length-1)],s=y[0]-r[0],i=u?1:Math.ceil(s/(r[0]<132?1.84:4.5));for(let p=0;p<i;p++){const d=p/i,w=r[0]+s*d,[z,M,A]=[1,2,3].map(I=>r[I]*(1+2*d)*(1-d)**2+y[I]*(3-2*d)*d*d+s*d*(1-d)*((1-d)*(y[I]-b[I])/(y[0]-b[0])-d*(l[I]-r[I])/(l[0]-r[0])));o.push([w/1e3,(m*z+g*ge(w-34,22)+e*ge(w-56,30))*.001,M*c*.001,A*.001])}}return o.push([.217,.002,.001,.008]),{rows:o,shade:x,sculpt(h,r,y,b){const l=h[1]*1e3,s=G1(h[0])*1e3;if(y<=0){h[2]=-o[b][3]*y;return}const i=ge(s-31,17),p=ge(s,8.7+Gt(n));let d=-1e3*o[b][2]*y**.76;d+=i*(9*ge(l-105,13)-5.7*ge(l-104,6)-4*ge(l-123,8)),d-=5.9*ge(s-39,22)*ge(l-82,18)+e*ge(s-36,20)*ge(l-64,22),d-=p*(12*ge(l-90,29)+2*ge(l-84,16))+(15+Be(n)*2)*ge(s,11.5)*ge(l-72,9),d-=8*ge(s-12,5.7)*ge(l-69,5.4)+3*ge(s,4)*ge(l-63,5),d+=2.7*ge(s-10,3.3)*ge(l-66,2.3)+1.6*ge(s,2.6)*ge(l-55,7),d-=5*ge(s,23)*ge(l-45,16)+3.4*ge(s-5,15)*ge(l-46,4)+4*ge(s,16)*ge(l-37,4.6),d+=2*ge(s,19)*ge(l-42,1.7)+2.5*ge(s,17)*ge(l-28,5)+3*ge(s-23,5)*ge(l-42,6),a&&(d+=1.4*ge(s-32,19)*ge(l-92,2.7)+1.9*ge(s-20+(l-56)*.39,2.4)*ge(l-56,15)),h[2]=d*.001}}}function ys(n,t,a){const u=.39*Be(n*1.8+.7),m=!t,g=u<0?1:-1,c=m?.5+.5*Be(1.53*n+.869):a?.8:.43,e=u-.18*g;function o(v,f){const x=hn(0,f),h=hn(0,-f),r=G1(v);return 91+x**.73*(a?90:m?65+14*c:83)-h*(34+6*c)-28*ge(r-1.25,.148)+27*ge(r-1.62,.29)+9*ge(r-1.93,.24)+9*ge(r-.79,.24)*c+7*ge(v-e,.105)+2.2*Be(9*v+n)+2.8*Gt(3*v)+4*Be(4*v+n*.53)+1.6*Gt(21*v)}return{part:u,short:m,crop:c,sidePart:e,line:o}}function Ac({who:n,female:t,aged:a,far:u,hair:m,form:g,ribbon:c}){const{part:e,short:o,crop:v,sidePart:f,line:x}=ys(n,t,a),h=a?"aea296":t?"49332f":"382723",r=u?6:19,y=e<0?1:-1;function b(s,i,p){const d=Gt(s),w=Be(s),z=hn(0,-d),M=x(s,d),A=(1-i)*Math.acos((M-122)/110),I=Be(A),O=Gt(A),U=.46*e*Be(Po*i),k=o?-1:1,j=ge(s-f-y*.49,.65)*ge(i-.29,.39),F=ge(i-.49,.29)*(3.8+2.6*Be(n*2.7+k*s)+1.6*Gt(6*s+n))+j*(4+5*(1-v))-3.2*ge(s-f,.114+.28*i)*ge(i-.18,.41),B=ge(i,.106),C=p+F+2.25-.62*v-4*B+2.1*ge(i-.28,.19)*G1(w),T=d<0?114*d:102*d**.79,N=(1-T1(1,i*4))*z**1.7;return[(.087+C*.001-.004*B-.0017*v)*I*w+.006*e*i+.0022*y*j,.122+(.107+C*.001)*O+.009*U*w,.002-.001*(T+C*d)*I-.018*N]}if(g(m,Array.from({length:r+1},(s,i)=>[i/r,.08,.1]),3,60,(s,i,p,d)=>{const w=Math.atan2(i,p),z=d/r,M=b(w,z,1.1*Be(13*w+n)+1.25*Be(18*w+4*z+n));d||(M[0]*=.88,M[2]*=.82,M[1]+=.0019*Gt(23*w+n)),s.splice(0,3,...M)},!1),u)return;for(let s=0;s<116;s++){const i=((s+.41*Be(19*s+n))/116-.5)*2*Po,p=i<f?-1:1,d=Be(12*i+n),w=.5+.5*Be(1.26+s*87.81),z=[],M=[];for(let A=0;A<=8;A++){const I=A/8,O=Be(I*Po),U=i+(f-i)*.31*I+p*(.025+.061*d)*O+.056*Be(9*I+s*221)*O,k=b(U,.017+I*.964,1.1+O*(1.3+w*2.1+d)+d*1.35);k[1]-=(.001+.009*w+(o?.004:.002)*d)*(1-I)**7,z.push(k),M.push(135e-6+.0031*O**.68*(.64+.39*w))}c(s%9?m:h,z,M)}const l=a?.009:o?.034-.017*v:n%3===1?.028:.016;for(let s=0;s<28;s++){const i=(s-13.5+.29*Be(s*342+n))*.092,p=i<f?-1:1,d=.19+.16*ge(i-f-y*.57,.63),w=Be(18*i+n)*.092,z=.51+.37*Be(13*i+n)+.23*Be(s*197);for(let M=-1;M<=1;M++){const A=s*167.7+n+M*43.71,I=.5+.5*Be(A),O=[],U=[];for(let k=0;k<7;k++){const j=k/6,F=Be(Po*j),B=(1-j)**3,C=i-p*d*F+.048*M*(1-.56*j)+w*Gt(4.2*j)+.035*Be(5*j+A)*B,T=b(C,.013+.58*j,(M===0?3:2)+I*3+3*F+2*B);T[1]-=l*B*(.67*z+.35*I+.21*ge(i,.68)),T[2]-=B*(.002+.005*I)*hn(0,Gt(i)),O.push(T),U.push(1e-4+(M===0?.00355:.00145)*F**.78*(.65+I*.38))}c((s+5*M)%17?m:h,O,U)}}for(const s of[-1,1])for(let i=0;i<12;i++){const p=s*(1.003+.024*i+.009*Be(i*23)),d=.5+.5*Gt(i*491.33+n),w=[b(p-.055*s,.19,2.8),b(p,.084,2.9),b(p+.028*s,.036,3.49),b(p+.041*s,.02,3)];w[2][1]-=.007*d,w[3][1]-=.006+.011*d,w[3][2]+=.0027*Be(i*19+n),c(i%7?m:h,w,[.001,.00135,64e-5,64e-6])}}function jc(n,t,a,u){const m=u?[[.01,77,.5],[.75,85,.84],[1,81,.92],[.84,68,.78]]:[[.02,76,.49],[.23,76,.48],[.34,78,.61],[.47,82,.86],[.59,83.6,.95],[.69,81,.68],[.76,81,.75],[.83,85,.97],[.91,86,.99],[.99,84,.95],[1.02,80,.89],[.96,76,.78],[.77,67,.62]];a(t,m.map(([,,g])=>[0,1,1,0,0,g]),2,26,(g,c,e,o)=>{const[v,f]=m[o],x=e*v,h=c*n*v,r=ge(x+.76,.36),y=ge(h+.53,.17)*ge(x+.046,.26),b=ge(h+.41,.19)*ge(x-.39,.27),l=ge(h+.74,.21)*ge(x-.05,.32);g[0]=n*.001*(f+2.3*h+1.57*x+5*y+7.5*r*(1-v)-3*b-6*l-1.8*ge(x-.57,.36)),g[1]=.089+.0276*x-.0026*h,g[2]=7e-4+.0156*h*(1+.22*x-.18*r)+.0061*x+.0042*l+.0031*b-.0013*r})}const Tc=`
 if(j==2 && portrait){
  vec2 q=p.xy*1000.;
  float x=abs(q.x),y=q.y;
  float face=1.-smoothstep(-.067,-.022,p.z);
  float speech=expression.x*face;
  float chin=(1.-smoothstep(29.,61.,y))*speech;
  p.y-=.0085*chin;
  p.z+=.0028*chin;
  float cheekLift=exp(-dot((vec2(x,y)-vec2(39.,72.))/vec2(22.,19.),(vec2(x,y)-vec2(39.,72.))/vec2(22.,19.)));
  p.y+=.0027*cheekLift*face*affect.x;
  float mouth=(1.-smoothstep(1.,18.,abs(y-42.)))*(1.-smoothstep(13.,32.,x))*face;
  p.y+=mouth*(.0038*affect.x*smoothstep(2.,21.,x)+speech*.003*smoothstep(39.,45.,y));
  p.x*=1.+mouth*(.064*affect.x-.032*expression.x);
  p.y+=.0035*affect.y*face*(1.-smoothstep(2.,13.,abs(y-124.)))*(1.-smoothstep(14.,27.,abs(x-31.)));
 }
`,Ic=`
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
 vec2 move=expression.zw*vec2(3.4,3.35)*(1.-smoothstep(4.,11.,iris))*mask;
 vec3 albedo=sampleHead(facialUV(p-vec3(move*.001,0.)));
 float blink=expression.y+(1.-expression.y)*lookDown*.231;
 // Cover the iris with skin from above the lid and narrow the lash line.
 float edge=mix(aperture+1.,-aperture*.63,blink);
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
 vec3 scatter=radiance+vec3(.063,.056,.052)*(.7+.3*n.y);
 float oily=exp(-.002*x*x)*smoothstep(53.,70.,q.y);
 float damp=.4+.39*oily+.12*smoothstep(112.,135.,q.y);
 vec3 outColor=base*scatter+shine*damp;
 vec2 glint=eye-vec2(move.x*sign(q.x),move.y)-vec2(1.75*sign(q.x),1.46);
 float spec=(1.-smoothstep(.1,1.12,length(glint)))*mask*(1.-blink)*detail;
 outColor+=min(vec3(.66),radiance*.49)*spec;
 outColor+=mask*(1.-cover)*shine*.8;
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
`,{PI:d0,sin:Ht,cos:sn,min:u1,max:So,abs:d1}=Math,jn=17.11,h1=10.79,j0=(...n)=>new de(...n);function Lc(n,t){const a=[],u=[],m=[],g=[],c=[];let e=0;function o(T,N,V=4){const _=new it("#"+T),Y=a.length/3;a.push(...N.attributes.position.array),u.push(...N.attributes.normal.array);for(let S=0;S<N.attributes.position.count;S++)g.push(e,V),m.push(_.r,_.g,_.b);if(N.index)for(let S of N.index.array)c.push(Y+S);else for(let S=0;S<N.attributes.position.count;S++)c.push(Y+S);N.dispose()}const v="12191d",f="3e4c52",x="a83924",h="cf9d45",r="bcc2ae",y="93ffec",b=(T,N,V,_,Y,S,D,$=4,G=0)=>o(T,new mt(Y,S,D).rotateY(G).translate(N,V,_),$),l=(T,N,V,_,Y,S,D=4)=>o(T,new $e(Y,Y,S,18).translate(N,V,_),D),s=(T,N,V,_,Y=5)=>{const S=j0(...V).sub(j0(...N)),D=j0(...N).lerp(j0(...V),.5);o(T,new $e(_,_,S.length(),7).applyQuaternion(new Yt().setFromUnitVectors(j0(0,1,0),S.normalize())).translate(...D.toArray()),Y)},i=(T,N,V,_,Y,S,D)=>o(T,new Bn(_,Y,S,2,D).translate(0,N,V));i(v,.145,0,.37,.177,.492,.048),i(h,.247,.007,.415,.196,.497,.059),i(f,.323,.104,.382,.143,.258,.038),b(v,0,.201,-.242,.303,.103,.021);for(let T of[-1,1]){b(y,T*.101,.216,-.257,.073,.016,.009,6),s(v,[T*.145,.182,-.149],[T*.179,.102,-.259],.018),l(r,T*.179,.099,-.259,.03,.064,5);for(let N=-2;N<=2;N++)b(f,T*.208,.266,.072+N*.035,.004,.059,.017);b(x,T*.116,.264,.255,.068,.024,.009,6);for(let N of[-1,1])b(r,T*.171,.277,N*.186,.017,.013,.021,5)}b(v,0,.053,-.209,.194,.067,.094);for(let T=-3;T<=3;T++)b(r,T*.023,.059,-.259,.006,.044,.009,5);l(v,0,.37,-.098,.075,.059),l(x,0,.398,-.098,.078,.02),l(f,0,.418,-.098,.063,.029,5),b(r,0,.395,.109,.272,.013,.14,5);for(let T=-3;T<=3;T++)b(v,T*.034,.403,.109,.017,.007,.108,4,-.4);e=1,b("ffae23",0,0,-.078,.035,.013,.01,6);for(let T of[-1,1]){e=T<0?2:3,l(f,0,.08,0,.086,.029),l(h,0,.096,0,.071,.013);for(let N=0;N<30;N++){const V=N*d0/15;s(N%7===0?"d49d59":"243434",[.065*Ht(V),.072,.065*sn(V)],[.136*Ht(V+.21*T),.014,.136*sn(V+.21*T)],.011,4),N%5===0&&b(r,.041*Ht(V),.105,.041*sn(V),.012,.009,.022,5,V)}e=T<0?4:5;for(let N of[-1,1]){const V=.188*N;o(v,new $e(.072,.072,.066,20).rotateZ(d0/2).translate(V,0,0)),o(f,new $e(.044,.044,.075,14).rotateZ(d0/2).translate(V,0,0),5);for(let _=0;_<5;_++){const Y=_*d0*.4;b(h,.228*N,.028*sn(Y),.028*Ht(Y),.009,.008,.008)}}}e=6,b("ffb122",0,0,0,.104,.014,.008,6);const p=[];for(let T=0;T<8;T++){e=T+7;const N=["dcc485","537246","ae5942","deb994"][T%4];for(let V of[-1,1])o(N,new mt(.041,.003,.081).rotateZ(-V*.283).translate(.019*V,0,0));T%2===0&&b(f,0,.009,-.01,.034,.003,.012),p.push({x:jn+.217*Ht(T*2.43),z:9.07-T*2.384+.412*sn(T*7.32),done:!1})}const d=new $t;for(let[T,N,V]of[["position",a,3],["normal",u,3],["reflectance",m,3],["jointKind",g,2]])d.setAttribute(T,new kt(N,V));d.setIndex(c),d.boundingSphere=new bn(j0(),24);const w=Array.from({length:15},()=>new Ke),z=new wt({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,glslVersion:t.glslVersion,uniforms:{...t.uniforms,rig:{value:w},firstPerson:{value:0},fit:{value:j0(1,1,1)},outfit:{value:j0(1,1,1)},expression:{value:new _t},affect:{value:new _t}}}),M=new De(d,z);M.name="Chổi 07 · Alley recycler",n.add(M);const A=new De(new $0(.921,1.067).rotateX(-d0/2),new wt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.003,.006,.01,.68*exp(-dot(st,st)*18.));}"}));A.position.y=.008,M.add(A);let I=7.21,O=1,U=d0,k=.61,j=null,F=0,B=0,C=0;return M.userData.collected=0,(T,N)=>{const V=u1(.1,So(0,j===null?0:N-j));j=N;const _=T==null?void 0:T.p;M.visible=!_||Math.hypot(_.x-jn,_.z-I)<36;const Y=_&&_.y<1&&d1(_.x-jn)<(T.bike?1.28:.88)&&d1(_.z-I)<(T.bike?3.1:1.56),S=Y&&(_.z-I)*O>-.25;if(F>0){F=So(0,F-V);const D=F*F*(3-2*F);U=d0*(O===1?1-D:D)}else C=S?C+V:0,k+=(S?0:.662-k)*(1-Math.exp(-V*3.6)),S&&(k*=Math.exp(-V*11)),I+=O*k*V,B+=k*V/.072,(d1(I)>=h1&&I*O>0||C>.78)&&(I=So(-h1,u1(h1,I)),F=1,O*=-1,k=C=0);M.position.set(jn,0,I),M.rotation.y=U,w[1].makeRotationY(N*5.12).setPosition(0,.398,-.098);for(let D of[-1,1])w[D<0?2:3].makeRotationY(D*13.74*N).setPosition(D*.179,0,-.259),w[D<0?4:5].makeRotationX(-B).setPosition(0,.077,.13*D);w[6].makeScale(Y&&Ht(N*15)>0?1:.001,1,1).setPosition(0,.29,-.245);for(let D=0;D<p.length;D++){const $=p[D],G=($.z-I)*O;$.done&&G>8.3&&(!_||Math.hypot(_.x-jn,_.z-$.z)>6)&&($.done=!1),!$.done&&G<.182&&G>=.099&&!F&&($.done=!0,M.userData.collected++);const W=$.done?1:F||G<0?0:u1(1,So(0,(.612-G)/.43)),Z=($.x-jn)*(1-W)+.048*Ht(8*W)*W*(1-W),P=$.z-I+.033*Ht(W*d0)*O,R=1-W*W;w[D+7].makeRotationFromEuler(new x0(.417*Ht(W*d0),D*6.9-U+W*3.12,.7*Ht(W*d0),"YXZ")).scale(j0(R,R,R)).setPosition(Z*sn(U)-P*Ht(U),.016+.049*W,Z*Ht(U)+P*sn(U))}}}const{sin:dt,cos:Rn}=Math,L0=(...n)=>new de(...n),Fc=L0(0,1,0),Nc={check:[21,22,25,32,44,49,51,55,56,57,80,81,82,84,88,89,90],scan:[58,59,91],cargo:[29,95,98,101],credit:[53,74,75,76,77,79,86],radio:[30],probe:[42,48,50,54,78,83,85,94,96,97],drink:[37,38,47,92,99,104,105],kettle:[34,45,46],letters:[43,52,87],paper:[102,103],date:[35,36],mix:[5],keys:[41],array:[2],sing:[93],bass:[100]},mn=new Map(Object.entries(Nc).flatMap(([n,t])=>t.map(a=>[a,n])));function Rc(n,{set:t,box:a,ell:u,line:m,chain:g,form:c}){const e=mn.get(n),o="a0adb3",v="1d2933",f="e4a045",x="6dddc4";if(e==="cargo"){t(11),a("ad7d53",.17,-.056,-.054,.296,.183,.218,1),a("866246",.17,.036,-.054,.292,.004,.029,4),a("e7d9b3",.17,.04,-.054,.123,.005,.109,1);for(let h of[.074,.266])a(v,h,-.056,-.054,.019,.192,.222,4),a(f,h,.046,-.087,.027,.009,.031,5);for(let h=0;h<14;h++)a("292d3d",.13+.006*h,.044,-.067,.001+.002*(h%2),.002,.032,4);a("9e332e",.191,.044,-.025,.055,.002,.016,4)}if(e==="scan"||e==="radio"){t(14),a(v,-.026,-.061,0,.058,.163,.061,4),a("596069",-.026,-.06,-.03,.064,.109,.009,5);for(let h=0;h<6;h++)a("1a2832",-.026,-.093+.013*h,-.037,.052,.006,.008,4);if(a(o,-.026,.022,0,.066,.017,.074,5),e==="scan"){a("ad2828",-.026,.019,-.06,.075,.069,.133,4),a(v,-.026,.019,-.128,.066,.055,.011,4),a("ff452e",-.026,.019,-.135,.047,.008,.003,6),t(11),a("dfdbbb",.067,-.068,-.028,.106,.009,.076,4),a("a22728",.059,-.061,-.051,.088,.007,.014,4);for(let h=0;h<9;h++)a("1f2126",.033+.006*h,-.061,-.017,.003,.007,.02,4)}else m(v,[-.035,.03,-.013],[-.036,.182,-.011],.007,4),a(x,-.026,.003,-.034,.026,.011,.005,6)}if(e==="check"||e==="array"||e==="probe"||e==="credit"){t(11);const h=e==="probe",r=.107,y=-.039;if(a(v,r,-.065,y,.227,.029,.171,4),h){a("257054",r,-.046,y,.199,.012,.145,4),a("1c2432",r,-.036,y,.073,.019,.073,4),a(o,r,-.023,y,.054,.01,.054,5);for(let b=0;b<8;b++){for(let l of[-1,1])a("bf9258",r-.031+.009*b,-.038,y+.046*l,.006,.011,.019,5);a("c09150",.055+.015*b,-.04,.031,.008,.009,.014,5)}for(let b=0;b<3;b++)a(v,.173,-.036,-.077+.038*b,.033,.012,.021,4);a(x,.031,-.035,-.083,.017,.009,.014,6)}else{a("16363a",r,-.048,y,.203,.006,.139,4);for(let b=0;b<7;b++){const l=.064+.029*Rn(b*1.36+n);a(b%3===0?f:x,.024+l*.5,-.043,.012-b*.017,l,.002,.006,6);const s=.014+.084*Math.abs(dt(b*.314+n));a(b<5?x:f,.13+b*.009,-.043,.016-s*.5,.006,.002,s,6)}a("967745",r,-.083,-.039,.074,.01,.018,5);for(let b=0;b<3;b++)a("769392",r,-.085,-.069+.008*b,.122,.007,.004,4)}t(14),e==="credit"?(a(f,-.063,-.074,-.048,.096,.067,.008,5),a(v,-.063,-.056,-.053,.087,.012,.003,4),a(x,-.086,-.087,-.053,.016,.014,.003,6)):(m(h?f:v,[.046,-.014,.052],[-.067,-.093,-.061],h?.015:.008,4,9),m(o,[-.067,-.093,-.061],[-.098,-.115,-.092],.004,5),h&&m("ff9636",[-.04,-.075,-.034],[-.051,-.083,-.045],.016,6))}if(e==="kettle"){t(14);const h=-.045;n===34?(c(o,[[-.178,.037,.037,0,h],[-.018,.046,.046,0,h],[.019,.03,.03,0,h],[.046,.023,.023,0,h]],5,14),c("64402c",[[-.099,.042,.042,0,h],[-.072,.045,.045,0,h]],4,14)):(m("744b2e",[0,-.076,.052],[0,-.077,-.056],.015,4),m("beb9ac",[0,-.077,-.056],[0,-.137,-.207],.008,5),u("9f9c8e",0,-.138,-.239,.058,.011,.047,5),u(n===45?"c2934d":"ab5621",0,-.13,-.239,.051,.013,.041,4))}if(e==="letters"){t(11);const h=n===87?"eee2bf":n===43?"4674be":"a85949";for(let r=0;r<4;r++)a(h,.087,-.072+r*.007,-.031,.222,.006,.172,1,0,r*.065);if(a(n===87?"a64326":"f3cb8c",.051,-.045,-.088,.115,.002,.022,1),n===87)for(let r=0;r<6;r++)a("413323",.089,-.044,-.063+r*.016,.14+.038*dt(r),.002,.005,4);if(n!==87)for(let r=-2;r<3;r++)a("e7b25a",.071,-.044,-.025+r*.018,.164,.002,.003,1)}if(e==="paper"){t(14);const h=n===103?"eab34a":"d3e0d5";for(let r of[-1,1])a(h,-.049,-.026,r*.031,.186,.072,.006,1,-.51*r),a(h,-.049+r*.031,.023,0,.087,.072,.004,1,0,0,-r*.79);if(a("a94736",-.049,-.035,0,.163,.013,.059,1),n===103){t(1),a("1c5357",0,.212,.176,.287,.312,.122,4),a("da9854",0,.163,.24,.238,.134,.046,4),a("ffe8ad",0,.169,.265,.081,.028,.005,1);for(let r of[-1,1])g("213e43",[[r*.104,.175,.154],[r*.116,.434,.085],[r*.12,.457,-.055],[r*.116,.307,-.125],[r*.139,.136,-.066],[r*.106,.114,.156]],.018,1)}}if(e==="sing"&&(t(14),m(v,[.036,-.132,-.04],[-.047,.016,.064],.018,4),u(o,-.055,.027,.071,.034,.032,.034,5)),e==="bass"){t(1);const h="874330";u(h,.079,.078,-.205,.162,.153,.042,4),u(h,-.01,.087,-.205,.163,.117,.044,4),m("c98252",[.045,.082,-.205],[-.558,.294,-.21],.037,4,8);for(let r=-2;r<=1;r++)m("d9c694",[.142,.053+r*.009,-.251],[-.559,.303+r*.009,-.251],.0013,5);for(let r=0;r<10;r++)a("b69066",-.149-r*.036,.154+r*.0125,-.247,.004,.064,.006,5,0,0,-.34);g("453539",[[.157,.073,-.168],[.137,.393,.071],[-.087,.461,.054],[-.15,.402,-.065],[-.112,.116,-.208]],.019,4)}}const Ba=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function qc(n,t,a=0){const u=(n*t+a)%1;return Ba((u-.07)*5)*(1-Ba((u-.48)*4.2))}function Dc(n,t,a,u,m){const g=mn.get(n);if(!g)return null;const c=t*(.946+.008*(n%13))+n*4.872,e=1-a;if(g==="drink"||g==="date")return X2(n,t,c,g,e,u,m);const o=e*qc(c,.153),v=e*(.5+.5*dt(c*3.67)),f=e*(.5+.5*Rn(c*1.91)),x=g==="sing"||g==="bass",h=n>=102,r=g==="keys"||g==="kettle"||g==="mix"||g==="array",y=(t*.19+n%2*.5)%1,b=h&&y>.11&&y<.45;return{job:g,c,lift:o,beat:v,move:f,chat:b,active:e,lean:h?.015+.084*o:r?.262+.079*f:x?.028:.105+.093*v,pitch:g==="scan"?-.47*o:x?-.03:h?-.31+.28*o:r?-.49+.16*f:-.507+.32*o,yaw:g==="scan"?.61*Rn(c*.67)*(1-o):h?.087*Rn(c):.157*dt(c*.87),turn:dt(c*1.94)*(r||x?.137:.063),smile:h?.47:.03}}function Vc(n,t,a,u,m,g,c,e,o){const{id:v,mesh:f}=n,x=a?1:-1,{job:h,c:r,lift:y,beat:b,move:l,active:s}=u,i=f.scale.y,p=(I,O,U)=>e.set(I/f.scale.x,O/i,U/f.scale.z),d=(I,O,U)=>e.set(I,O,U).sub(f.position).applyAxisAngle(Fc,-f.rotation.y).divide(f.scale);let w=0;if(h==="cargo")e.set(x*.169,1.067+.147*y+.021*b,-.301-.056*y-.062*l);else if(h==="scan")a?e.set(.188-.164*y,1.122+.253*y,-.221-.022*l):e.set(-.098,1.1+.079*y,-.397),a&&(w=-.041+.836*y);else if(h==="radio"){if(!a)return o;e.set(.207,1.056,-.206).lerp(m.clone().add(L0(.099,.041,-.159)),y)}else if(["check","probe","array","letters","credit"].includes(h)){const I=h==="probe",O=h==="letters",U=1.129+.188*y+.028*b,k=L0(-.133+.044*l,U,-.346-.043*l+.056*y);if(e.copy(k),a)if(h==="credit")e.set(.227-.132*l,1.179+.102*y,-.271-.249*y);else if(O)e.add(L0(.186-.089*l,.047+.084*b,-.019+.073*dt(r*2.8)));else{const j=.5+.5*Rn(r*(I?7.21:10.128));e.add(L0(.207+.058*dt(r*1.84),.074+(I?.022:0)+.064*j*j,.055+.048*dt(r*1.17))),h==="array"&&e.lerp(L0(.113,1.28,-.557),b*s)}}else if(h==="mix"){d(26.744+.055*dt(r*2.11+a),1.181+.021*b,a?-.256+.07*l:.239+.082*b);const I=a?y:0;e.lerp(m.clone().add(L0(.126,.011,-.04)),I),w=1.347+1.51*I}else if(h==="keys"){const I=Math.pow(.5+.5*dt(r*22+a*3.4),2)*s;d(29.707+.053*l,1.136-.022*I,-11.75+x*.093+.079*dt(r*3.07+a)),w=1.29}else if(h==="kettle")if(v===34){const I=.066*dt(r*13)*y;e.set(x*.125-.076*y,1.227+.169*y+I,-.341+.074*y+I),a||(e.x+=.113*y)}else a?e.set(.034+.127*Rn(r*2.1),1.184+.084*b,-.28+.085*dt(r*2.1)):e.set(-.164,1.08+.078*l,-.354);else if(h==="drink"||h==="date")if(h==="date"&&a===(v===35?0:1)){const I=v===35?-1:1;d(22.105+I*.069,.979+.044*dt(t*1.28)+.014*I,1.912+.024*dt(t*.94)),w=.951}else if(v>=104)p(-.208,.692,-.348-.057*l),w=.889;else return o;else if(h==="paper"){const O=v===103?.719:.758;a?p(.075+.095*dt(r*1.3),O+.139*y,-.362+.095*y-.076*l):p(-.114+.054*l,O-.041+.079*y,-.344+.091*y)}else if(h==="sing")a?e.copy(m).add(L0(.064,.022,-.203-.14*y)):(e.set(-.281,1.174+.474*b,-.306),w=1.242+1.51*b);else if(h==="bass"){const I=.088*l;e.set(...a?[.082+.025*dt(r*19),.181+.03*b,-.279]:[-.375+I,.263-.35*I,-.269]).applyMatrix4(n.rig[1])}else return o;const{upper:z,fore:M}=n.shape,A=e.clone().sub(g);return A.length()>z+M&&e.copy(g).add(A.setLength(z+M)),c.copy(Wt(g,e,L0(x*.743,-1,.41),z,M)),w}const{sin:rt,cos:H0,exp:Bc,pow:Ao,abs:_0,max:Fn,min:Nn,sqrt:Ca}=Math,ke=(n,t)=>Bc(-(n*n)/(t*t)),rn=[[-3,1,-46,-38],[0,22,-66,-15],[5,33,-74,-1],[14,47,-79,20],[27,57,-78,38],[44,64,-80,61],[66,69,-79,85],[84,73,-81,99],[105,74,-79,104],[122,74,-85,104],[148,76,-84,98],[165,73,-80,90],[181,66,-73,76],[198,46,-55,58],[210,23,-30,40],[215,1,4,7]];function jo(n){let t=0;for(;t<rn.length-2&&n>rn[t+1][0];)t++;const a=rn[t],u=rn[t+1],m=(n-a[0])/(u[0]-a[0]);return[1,2,3].map(g=>{const c=rn[Fn(0,t-1)],e=rn[Nn(t+2,rn.length-1)],o=(u[g]-c[g])/(u[0]-c[0]),v=(e[g]-a[g])/(e[0]-a[0]);return(1-m)*(1-m)*((1+2*m)*a[g]+m*(u[0]-a[0])*o)+m*m*((3-2*m)*u[g]+(m-1)*(u[0]-a[0])*v)})}function To(n,t){const a=_0(n),u=ke(a-31,18);return 8.4*u*ke(t-109,13)-5.3*u*ke(t-108,6)-3.3*u*ke(t-126,8)-6*ke(a-39,23)*ke(t-86,17)-10*ke(a,9)*ke(t-90,32)-14*ke(a,12)*ke(t-74,10)-7*ke(a-12,6)*ke(t-69,5)+2*ke(a-9,3)*ke(t-66,2)+1.15*ke(a,3.4)*ke(t-55,6)-5.1*ke(a,23)*ke(t-46,16)-3.7*ke(a-5,14)*ke(t-45,4)-4.6*ke(a,17)*ke(t-35,5)+1.55*ke(a,16)*ke(t-40,1.7)+2.2*ke(a,16)*ke(t-26,5)-2.8*ke(a,21)*ke(t-15,10)+2.4*ke(a-24,6)*ke(t-40,6)}function Cc(n){const{position:t}=n.attributes,a=[];for(let u=0;u<t.count;u++){const m=_0(t.getX(u)),g=t.getY(u),c=t.getZ(u),e=Nn(1,Fn(0,(-c-30)/26)),o=ke(g-39.8,8.9)*ke(m,19)*e,v=ke(g-83,17)*ke(m-43,20)*e,x=1-.22*(ke(g-116-.11*(m-31),4.7)*ke(m-34,14)*e)-.16*ke(g-2,8);a.push(x,x*(1-.355*o-.096*v),x*(1-.133*o-.047*v))}return n.setAttribute("color",new kt(a,3))}function Tn(n,t,a,u,m,g){const c=new R0(a.map(f=>new de(...f))),e=c.getSpacedPoints(g),{normals:o,binormals:v}=c.computeFrenetFrames(g,!1);n.put(t,xt(m,g,(f,x)=>{const h=Math.round(g*x),r=f*v0,y=u*(.025+.975*rt(x*un)**.63);return e[h].clone().addScaledVector(o[h],y*H0(r)).addScaledVector(v[h],.6*y*rt(r)).toArray()}))}function Uc(n){const{put:t,set:a,cable:u,sphere:m,box:g,loft:c,r:e,high:o}=n;a("face",1),c("neck",[[350,75,73,4],[412,87,67,3],[437,79,60,6],[453,68,55,8],[472,57,53,10],[491,51,48,12],[514,49,48,13],[536,51,51,15],[556,53,55,15],[588,51,53,11]],0,o?46:24,(h,r,y)=>{const b=ke(_0(rt(y))-.46-.005*(r-469),.15)*ke(r-493,46);h[2]-=H0(y)*4.5*b}),a("face",2),t("face",Cc(xt(o?192:112,o?142:96,(h,r)=>{const y=(h-.5)*v0,b=-3+r*218,[l,s,i]=jo(b),p=H0(y),d=-rt(y)*(l-3.3*ke(b-32,25)-1.6*ke(b-126,20)),w=p>0?s*Ao(p,.76)+To(d,b)*p:i*-p,z=Fn(0,Nn(1,(.43-p)*2.4)),M=z*z*(3-2*z),A=.5-d/209,I=.961-b/209,O=(2.25-.04*d)*ke(_0(d)-23,10)*ke(b-40,11)*Fn(0,p);return[d,b+O,w,A*(1-M)+(.5-Math.sign(d)*.239)*M,1-Fn(.04,Nn(.953,I*(1-M)+.662*M))]})));for(const h of[-1,1]){if(m("skin",[h*72,89,0],[11,26,12],[.19,0,-h*.14]),m("lip",[h*81,91,-3],[3,15,8],[.3,0,-h*.15]),u("skin",[[h*77,74,-7],[h*83,90,6],[h*83,107,4],[h*78,111,-6],[h*76,93,-11]],2.55,8),m("skin",[h*82,87,-8],[3,6,5]),m("copper",[h*79,70,-7],[2.45,2.45,2.45]),o){const r=h*30.6+1.73,y=111.5,[b,l]=jo(y),s=Ca(1-(r/b)**2),i=l*Ao(s,.76)+To(r,y)*s;m("glint",[r,y,i-.16],[.73,.55,.44],void 0,9),m("glint",[r-1.53,y+.42,i-.15-.5*h],[.29,.31,.29],void 0,7)}if(o)for(let r=0;r<28;r++){const y=r/27,b=h*(18+28*y),l=106.8+7.15*rt(un*y)**.72+2.2*y,[s,i]=jo(l),p=Ca(1-(b/s)**2),d=i*Ao(p,.76)+To(b,l)*p;Tn(n,"hair",[[b,l,d+.25],[b+h*y,l+.7,d-1.5],[b+h*y*2.2,l+2*e()+1.1,d-2.9]],.2,3,4)}}a("hair",2);function v(h,r,y=0){const b=H0(h),l=rt(r*un/2),s=90+88*Fn(0,b)+51*Nn(0,b)-14*ke(_0(h)-1.29,.24)-5*ke(h-.03,.15)+2.4*rt(7*h)+1.4*H0(13*h)+.7*rt(31*h),i=s+(215-s)*l,[p,d,w]=jo(i),z=(.8+5*Nn(1,l*7)+y)*H0(r*un/2),M=-(p+z)*rt(h),A=(b>0?d*Ao(b,.76)+To(M,i)*b:w*-b)-z*b;return[M,i+(9+y)*l,A+l*l*6]}t("hair",xt(o?108:72,24,(h,r)=>v((h-.5)*v0,r))),m("hair",[0,139,75],[64,70,49]),m("hair",[-4,175,114],[54,51,51],[.24,.06,-.28],32),m("web",[0,167,102],[54,21,40],[.7,0,0]);const f=o?272:107;for(let h=0;h<f;h++){const r=((h+.83*e())/f-.5)*v0,y=e()*9,b=e(),l=[];for(let s=0;s<=9;s++){const i=s/9,p=rt(i*un),d=(.29+.13*rt(4*r)+.08*rt(r*12))*p*ke(r,1.32),w=v(r+d+.038*rt(5*i+14*r)*p,i*.89,p*(.8+b*5.1));w[2]+=i**3*(84+y),w[1]+=p*y-i**5*14,s||(w[1]-=e()*5),l.push(w)}Tn(n,h%5?"hair":h%10?"silk":"strand",l,.64+e()*(o?1.64:2.34),o?5:4,o?22:12)}for(let h=0;h<(o?86:31);h++){const r=[],y=e()*v0,b=e()*v0,l=h%7===0;for(let s=0;s<=12;s++){const i=s*.49+b,p=y+s*.095,d=49+e()*6+(l?8:0);r.push([-4+H0(i)*d,175+rt(i)*d*H0(p),114+rt(i)*d*rt(p)])}Tn(n,h%5?"hair":"silk",r,l?.51:1+2.5*e(),4,o?24:14)}for(const h of[-1,1]){for(let y=0;y<(o?46:20);y++){const b=e(),l=16*e(),s=9*e(),i=h*(69+b*4);Tn(n,y%6?"hair":"silk",[[h*(44+b*6),181,-64+b*15],[h*(63+b*5),160,-53+b*20],[i,132,-39+b*19],[h*(75+b*3),104+l,-16+b*16],[h*(72+b*3),94+l,-10+b*32],[i,73+s,3+l]],.54+e()*1.25,4,o?16:9)}const r=[[[22,183,-78],[31,171,-88],[46,151,-82],[58,122,-72],[62,93,-65],[55,63,-68],[51,27,-62],[61,7,-55]],[[43,175,-67],[59,160,-70],[68,129,-60],[73,96,-46],[70,71,-43],[60,39,-58],[63,21,-52]],[[50,171,-65],[67,156,-49],[74,126,-35],[78,97,-25],[72,68,-22],[71,43,-30],[76,28,-38]],[[7,185,-77],[15,171,-91],[24,160,-91],[29,149,-89],[33,142,-84]]];for(let y=0;y<r.length;y++)for(let b=0;b<(y===3?h===1?0:3:o?10:5);b++){const l=(e()-.5)*5,s=(e()-.5)*47,i=3*e(),p=e()*v0,d=r[y].map(([w,z,M],A)=>{const I=A/(r[y].length-1),O=rt(7*I+p);return[h*(w+l+O*2.4+(h===1?10*rt(un*I):0)),z+I*I*(s+(h===1&&y===0?34:0)),M-i+O*1.3]});Tn(n,b%4?"hair":"strand",d,(.18+.59*e())*(y===3?.65:1),4,o?23:13)}}for(let h=0;h<26;h++){const r=(e()-.5)*120;Tn(n,"hair",[[r*.7,153,92],[r,107,105-_0(r)*.31],[r,61,78-_0(r)*.21],[r*1.1,1+40*e(),64-_0(r)*.31]],.32+e()*1.5,4,10)}a("link",2);const x=-1;g("rubber",[x*75,67,11],[18,43,29],4,[.22,0,0]),g("alloy",[x*84,67,11],[4,39,24],1.8,[.22,0,0]),g("glass",[x*87,67,11],[4,36,22],1.8,[.22,0,0]),g("lamp",[x*89.2,67,9],[1,21,3],.4,[.22,0,0]);for(const h of[54,80])for(const r of[-5,5])m("copper",[x*89,h,11+r+(h-67)*.22],[1.15,1.35,1.35]);for(let h=0;h<5;h++)g("body",[x*89.5,61+2.5*h,15+h*.48],[1.3,1,5],.35);for(let h=0;h<2;h++){const r=x*(78+6*h);u(h?"body":"rubber",[[r,51,9],[r,33,11+h*5],[r*.9,-5,32+h*5],[r*.69,-58,29]],1.59,7),u("copper",[[r,45,9],[r,51,9]],2.26,8)}}const{sin:Bt,cos:Vt,abs:qo}=Math,st=(n,t)=>Math.exp(-(n*n)/(t*t));function Ua(n,t){return(a,u,m)=>{const g=-Bt(m)*n,c=Vt(m),e=-u,o=t?st(e-125,61):st(e-242,96),v=t?st(e-295,52):st(e-90,56)+.9*st(e-360,49),f=.12*e+g*2.7+c*Bt(e*.016),x=v*(3.7*Bt(f)+1.8*Bt(1.63*f+2.6));a[0]+=n*(g*x+o*(t?3*g-2:4*g+3)),a[1]+=v*(g*5+Bt(m*3+e*.033)*3),a[2]+=(t?9:-7)*o-c*x,t||(a[0]*=1-.117*st(e-419,134),a[2]+=st(e-80,67)*(6+Math.max(0,-c)*13)+c*st(e-419,125)*5)}}function Ec(n,t,a){const u=Vt(a),m=-t,g=st(m-214,56)*(3.4*Bt(.142*m+2.9*Bt(a))+1.5*Vt(7*a-.046*m));n[0]-=Bt(a)*g,n[2]-=u*g+5*st(m-172,62)}function Oc(n){const{box:t,sphere:a,cable:u,set:m,loft:g,put:c,high:e}=n;m("shell",1);const o=[[20,144,103,7],[23,163,116,6],[45,154,111,6],[57,151,108,5],[68,146,104,4],[87,139,101,3],[108,133,96,2],[128,129,94,1],[140,132,97],[152,129,94],[167,133,99],[192,137,103],[216,146,111,-3],[242,153,119,-8],[269,159,126,-13],[293,160,125,-12],[316,158,118,-8],[343,154,110,-3],[365,159,101,2],[387,170,95,4],[409,165,89,5],[426,145,82,6],[446,107,74],[460,76,60]],v=(r,y,b)=>{const l=st(y-115,65)*Bt(4*b+y*.064);r[1]+=l*7,r[2]-=Vt(b)*l*3.5,Vt(b)>0&&(r[2]-=st(y-278,59)*st(qo(r[0])-72,53)*13),r[2]-=st(y-129,68)*Math.max(0,-Vt(b))*8};g("coat",o,2.25,e?48:28,v),g("web",[[401,93,84,6],[438,85,82,7],[448,69,66,7],[454,64,63,8],[458,70,65,9],[465,68,67,8],[471,61,62,10],[487,60,61,11],[491,59,60,10],[492,44,47,12]],1.7);for(let r=0;r<5;r++){const y=Array.from({length:25},(b,l)=>{const s=v0*l/24;return[-63*Bt(s),466+r*5+3*Bt(3*s+.52*r),10-63*Vt(s)]});u(r===1?"rim":"rubber",y,1.65,5,48)}const f=(r,y,b=0)=>{const l=(r-.5)*v0;return[-(96+9*y+b)*Bt(l),397+y*(107-39*Vt(l)-10*Vt(2*l))+Bt(5*l)*3*y,9-(104+y*10+b)*Vt(l)]};c("coat",xt(64,10,f));for(const r of[.04,.84,.93,1])u(r===.84?"rim":r===.93?"orange":"rubber",Array.from({length:33},(y,b)=>f(b/32,r,1)),r===1?3.5:r===.93?1.25:1.9);function x(r){const y=o.filter(([b])=>b>=45&&b<=387).map(([b,l,s,i=0])=>{const p=-Math.asin(r/l),d=[r,b,i-(s+2)*Vt(p)];return v(d,b,p),d});return r?y.push([r,397,-91]):y.push([0,400,-98],[0,424,-104],[0,455,-108]),y}const h=x(0);u("rubber",h,8),u("alloy",h.map(([r,y,b])=>[r,y,b-6]),2.5),t("alloy",[0,446,-113],[10,17,6],2),t("body",[0,425,-115],[12,32,3],1);for(const r of[-1,1]){m("shell",1);for(let l=0;l<2;l++)u(l?"rubber":"rim",x(r*(22+l*3)),1.55);if(e)for(let l=0;l<h.length-1;l++){const[s,i]=[1,2].map(p=>(h[l][p]+h[l+1][p])*.5);t("rim",[r*8,s,i-1.5],[1.3,6,2])}for(let l=0;l<3;l++)t("tape",[r*(51+l*7),320-l*2,-129+l*2],[4,14,2],0,[.44,r*-.24,-.38]);t("web",[r*73,113,-76],[74,86,20],8,[.09,-r*.45,-r*.15]),t("rubber",[r*75,144,-86],[76,19,7],3,[.14,-r*.45,-r*.15]),t("copper",[r*54,144,-101],[19,3,3],1,[0,-r*.45,-r*.15]),m("rig",1);const y=[[r*113,68,-53],[r*101,178,-74],[r*90,287,-132],[r*112,382,-81],[r*131,425,-42],[r*131,434,33],[r*116,355,94],[r*102,170,81],[r*119,76,63]];for(let l=-3;l<=3;l++)u(l===0?"rubber":"web",y.map(([s,i,p])=>[s+l*5.4,i,p]),5.2);for(const l of[-1,1])u("rim",y.map(([s,i,p])=>[s+l*18.8,i,p-3]),1.1);for(const[l,s,i]of[[297,-131,.23],[213,-96,-.4]]){const p=r*(l===297?91:99);t("body",[p,l,s],[47,43,16],4,[i,0,.1*r]),t("alloy",[p,l,s-7],[42,34,6],2,[i,0,.1*r]),t("rubber",[p,l,s-11],[32,23,5],1,[i,0,.1*r]),t("web",[p,l,s-15],[34,12,5],1,[i,0,.1*r])}for(let l=0;l<4;l++)t("tape",[r*115,384+6*l,-87+3*l],[26,2,1],0,[.5,0,-r*.27]);const b=r<0?9:12;m("shell",b),g("coat",[[-314,31,38],[-276,53,56],[-250,61,57],[-236,54,57],[-207,56,58],[-171,56,61],[-151,59,64],[-109,61,67],[-68,66,72],[-21,70,82],[15,65,71,0,-5*r],[43,44,52,0,-13*r],[55,22,30,0,-24*r],[58,0,0,0,-31*r]],2.5,e?36:22,Ec),g("orange",[[-149,65,68],[-120,67,69],[-65,71,77],[-19,75,86],[12,70,76,0,-3*r],[31,60,64,0,-10*r],[42,49,57,0,-14*r],[52,37,43,0,-21*r],[59,20,25,0,-30*r],[62,2,6,0,-37*r]],2.2),u("web",[[r*99,437,-14],[r*126,442,-13],[r*152,435,-11],[r*180,421,-10]].map(([l,s,i])=>[l-r*165,s-387,i]),5);for(let l=0;l<3;l++)u("rim",[[r*53,-180-10*l,-17],[r*54,-193-10*l,3],[r*55,-196-12*l,26]],1.2,4);g("web",[[-188,63,68],[-145,67,72]],1.4),g("tape",[[-176,66,70],[-156,68,73]],1.4);for(const l of[-1,1])u("rubber",[[-r*4,54,l*16],[r*43,23,l*40],[r*59,-46,l*52],[r*56,-143,l*43]],2.1);t("rubber",[r*73,-68,0],[9,85,67],4),t("web",[r*77,-68,0],[6,77,59],2);for(let l=0;l<3;l++)t("tape",[r*81,-58+l*12,0],[1,7,33],0,[.31,0,0]);if(t("orange",[r*81,-87,0],[2,3,41]),m("shell",b+1),g("coat",[[-245,39,41],[-218,43,40],[-205,46,47],[-177,47,48],[-141,49,53],[-111,54,57],[-83,55,59],[-56,55,58],[-39,54,57],[-21,51,54],[4,49,52],[25,39,41],[34,27,29]],2.5),g("rubber",[[-247,43,44],[-212,49,48],[-201,50,51]],1.2),t("web",[r*52,-103,-3],[16,124,73],7,[.02,0,-r*.05]),r===-1){t("body",[-60,-113,-5],[16,80,51],6),t("glass",[-70,-113,-5],[6,71,44],2);for(let l=0;l<7;l++)t(l<3?"lamp":"rim",[-74,-136+l*7,-9+l],[1,2,10+2*l])}m("gloves",b+2),g("web",[[-35,31,41],[-13,35,42],[5,34,36],[22,31,34]],1),u("rim",[[r*20,-24,-26],[r*27,-35,-11],[r*28,-36,15],[r*19,-37,33]],1.6,5),a("rubber",[0,-47,0],[29,61,47],[.11]),t("web",[r*21,-56,-2],[19,61,68],8);for(let l=0;l<4;l++){const s=-31+l*20,i=[66,71,67,55][l];u("rubber",[[r*6,-72,s],[r*10,-98,s],[r*2,-96-i*.47,s-3],[-19*r,-79-i,s-6]],9.4,8),a("coat",[r*26,-80,s],[11,17,10])}u("web",[[0,-24,-25],[-r*20,-61,-48],[-r*27,-96,-44]],14,9)}m("rig",1),t("web",[0,264,-148],[180,27,13],5),t("body",[15,264,-158],[62,35,17],4);for(const r of[-6,4,32,37])t("alloy",[r,264,-166],[3,21,3]);t("orange",[17,264,-168],[13,21,4],1);for(let r=0;r<6;r++)t("rim",[54+r*5,264,-156],[1,20,2]);m("pack",1),t("web",[0,255,112],[241,317,93],25),t("rubber",[0,258,159],[213,300,63],19),t("body",[0,266,189],[181,264,32],13),t("coat",[0,268,205],[164,245,14],5);for(const r of[-1,1]){t("alloy",[r*94,258,196],[10,239,15],4),t("web",[r*120,232,132],[46,151,74],10);for(let y=0;y<4;y++)t("rubber",[r*124,197+21*y,164],[41,11,11],3);for(let y=0;y<5;y++)a("alloy",[r*75,162+50*y,213],[3,3,3],[],9)}for(let r=0;r<9;r++)t("rubber",[0,164+r*10,214],[128,7,8],2),t("rim",[0,166+r*10,218],[121,1.5,3]);t("orange",[0,313,214],[131,93,9],3);for(const r of[14,28,39])t("web",[r,284,219.5],[3,18,2]);for(const r of[276,292])t("web",[21,r,219.5],[14,3,2]);for(let r=0;r<12;r++)t("alloy",[-44+8*r,334,228],[1,3,2]);t("rubber",[0,322,222],[116,49,10],4);for(let r=0;r<12;r++)t(r<7?"lamp":"body",[-44+8*r,321,228],[5,14,4]);for(let r=0;r<3;r++)t("tape",[-44+16*r,284,220],[9,18,2],0,[0,0,-.42]);for(let r=0;r<2;r++){const y=r*31+20;u("alloy",[[y,399,164],[y,423,164]],11,10),u(r?"red":"rubber",[[y,424,164],[y+13,468,150],[121+r*8,419,81],[149,419-r*7,57],[149,415,-48],[140,372,-83]],5,8);for(let b=0;b<4;b++)u("body",[[y,424+b*4,164],[y,426+b*4,164]],7,7)}u("rubber",[[-69,398,152],[-69,526,154]],5,8),u("body",[[-69,514,154],[-69,565,154]],3,8),u("copper",[[-69,552,154],[-69,557,154]],4,9)}function Hc(n){const{box:t,sphere:a,cable:u,set:m,loft:g,high:c}=n;m("pants",0),g("cloth",[[-103,53,55,11],[-95,99,78,13],[-85,149,105,13],[-73,174,119,14],[-56,183,126,14],[-37,184,128,13],[-12,181,127,11],[14,174,122,9],[37,165,117,7],[57,154,109,6],[70,140,99,5]],1.33,c?56:30,(e,o,v)=>{const f=Math.max(0,-Vt(v));e[2]+=f*st(o+53,62)*(st(qo(e[0])-84,56)*13-st(e[0],18)*8),e[1]-=f*st(o+83,39)*st(qo(e[0])-86,52)*24}),g("web",[[12,176,124,8],[15,179,126,8],[48,163,118,6],[52,159,114,6]]),t("rubber",[0,32,-117],[63,36,12],4),t("alloy",[0,32,-125],[47,25,6],3),t("body",[0,32,-129],[34,14,4],2),t("orange",[0,32,-132],[21,4,3],1),u("web",[[0,-89,-88],[0,-66,-107],[0,-42,-115],[0,12,-117]],2.1,5);for(const e of[-1,1]){t("cloth",[e*75,33,-102],[13,49,8],2,[.12,-e*.4,0]),u("rim",[[e*53,12,-112],[e*109,-8,-93],[e*159,-32,-53]],1.45);const o=[[e*34,-10,138],[e*71,-8,138],[e*103,-12,127],[e*123,-19,114]];u("web",o,5.4),u("rim",o.map(([v,f,x])=>[v,f+4,x+3]),1.1)}for(const e of[-1,1]){const o=e===-1?3:6;m("pants",o),g("cloth",[[-471,46,52],[-445,60,65],[-422,61,67],[-401,64,71],[-372,68,74],[-347,66,73],[-307,71,78],[-244,73,84],[-182,79,94],[-138,86,101],[-112,90,108],[-81,91,114],[-54,90,114],[-27,84,102],[0,71,85],[27,51,64]],1.74,c?40:24,Ua(e,!1));for(const v of[-1,1])u("web",[[e*82,-103,29*v],[e*79,-206,29*v],[e*64,-305,29*v],[e*55,-367,21*v]],1.8,5);t("cloth",[e*98,-197,9],[25,126,106],10);for(let v=0;v<2;v++)t("web",[e*112,-174,37-53*v],[9,53,15],3),t("alloy",[e*117,-191,37-53*v],[5,12,12],2);t("web",[e*80,-181,9],[40,155,114],13,[.05,0,.03]),t("rubber",[e*101,-131,10],[12,50,113],5);for(const v of[-23,39])t("rim",[e*106,-149,v],[7,16,17],2);u("web",[[e*42,-36,-88],[e*60,-187,-64],[e*47,-345,-59]],2),m("pants",o+1),g("cloth",[[-414,44,43],[-332,47,55],[-306,51,59],[-283,53,61],[-256,51,61],[-209,54,62],[-164,61,68],[-105,64,69],[-68,62,66],[-37,57,63],[0,61,64],[26,52,46]],2.4,c?40:24,Ua(e,!0));for(const v of[-92,-232]){const f=v===-92?69:58;g("web",[[v-12,f,f+4,6],[v-9,f+2,f+6,6],[v+9,f+2,f+6,6],[v+12,f,f+4,6]]),t("body",[e*(f+2),v,14],[9,24,41],4),t("rim",[e*(f+7),v,7],[4,16,15],1)}u("rim",[[e*44,-138,-44],[e*42,-203,-39],[e*40,-249,-40],[e*44,-300,-38]],2),t("web",[0,-19,-55],[108,126,43],21),t("body",[0,-16,-75],[89,92,18],8);for(let v=-2;v<=2;v++)t("rubber",[0,-17+15*v,-85],[72-9*qo(v),6,6],2);m("boots",o+2),g("rubber",[[-84,60,144,-64],[-73,67,146,-64],[-51,66,147,-64],[-33,65,138,-59],[-11,57,121,-47],[16,54,87,-20],[47,57,69,-3],[103,61,75,0],[116,60,68],[119,34,51]]),g("web",[[-54,67,147,-65],[-32,65,139,-60],[-12,60,124,-49],[24,54,81,-10],[87,62,77],[100,64,77]],1.3),g("rubber",[[-65,54,59,-146],[-59,61,68,-146],[-45,62,70,-145],[-34,59,66,-145],[-24,55,60,-142],[-18,51,56,-138],[-13,45,49,-129],[-10,34,37,-121],[-8,18,16,-113]],.8,c?36:20,(v,f,x)=>{v[0]-=e*3.5*Vt(x),v[1]+=Math.max(0,(-v[2]-162)*.104)});for(const v of[-1,1])u("rim",[[v*41,-13,-86],[v*47,-22,-126],[v*49,-27,-167],[v*31,-29,-197],[0,-29,-205]],1.45,5),u("web",[[v*38,8,-95],[v*54,-21,-99],[v*64,-38,-72],[v*56,-35,12],[v*56,25,26]],3.2,5);u("web",[[0,86,69],[0,127,78],[0,138,60],[0,110,52]],6.5,6);for(let v=0;v<11;v++)t("rubber",[0,-86,-187+24*v],[v===0||v===10?78:105,11,15],3,[0,.04*e,0]);for(let v=0;v<6;v++){const f=2+v*15,x=-105+Math.min(42,11*v);for(const h of[-1,1])a("alloy",[h*33,f,x],[5,5,5],[],10),u("rubber",[[h*33,f,x],[0,f+6,x-21],[-h*33,f+9,x+5]],3.2)}}}function m1(n,t){const a=new de,u=new de;for(const m of n.children){if(m.userData.finish!=="cloth")continue;const{position:g,normal:c}=m.geometry.attributes;for(let e=0;e<g.count;e++){const o=g.getX(e)+t,v=g.getY(e),f=g.getZ(e)-.01;if(v<-.132||v>.015)continue;const x=.78*Y0.smoothstep(Math.abs(f),.046,.094)*(1-Y0.smoothstep(Math.abs(v+.046),.036,.081));a.set(.5*o,.44*(v+.028),f).normalize(),u.fromBufferAttribute(c,e).lerp(a,x).normalize(),c.setXYZ(e,u.x,u.y,u.z)}}}async function Gc(n=1,t=!1,a=!1){const u=await new ns().loadAsync("./cover/skin.webp");u.colorSpace=V1,u.anisotropy=8;const m=F2(L2(u),n,t);Uc(m),Oc(m),Hc(m),a&&(Pi(m),Si(m));const g=m.finish(),c=g.bones;m1(c[0],0),m1(c[3],-Xe.hip),m1(c[6],Xe.hip);for(const f of[0,3]){for(const x of c[4+f].children)x.geometry.scale(.88,1,.915);for(const x of c[5+f].children)x.geometry.scale(.86,1,1);for(const x of c[9+f].children)x.geometry.scale(.835,1,.864);for(const x of c[10+f].children)x.geometry.scale(.862,1,.888);for(const x of c[11+f].children)x.userData.part==="gloves"&&x.geometry.scale(.96,1,.96)}const e=(...f)=>new de(...f),o=e(0,-1,0);function v(f,x,h,r){const y=h.clone().sub(x);c[f].position.copy(x),c[f].scale.y=y.length()/r,c[f].quaternion.setFromUnitVectors(o,y.normalize())}c[0].position.y=c[1].position.y=Xe.pelvis,c[2].position.set(0,Xe.pelvis+Xe.chin,-.009);for(const f of[-1,1]){const x=f<0?0:3,h=e(f*Xe.hip,Xe.pelvis,0),r=e(f*Xe.stance,.0915,-.009+f*.015),y=Wt(h,r,e(f*.1,0,-1),Xe.thigh,Xe.shin);v(x+3,h,y,yt.thigh),v(x+4,y,r,yt.shin),c[x+5].position.copy(r),c[x+5].rotation.y=-f*.1;const b=e(f*Xe.shoulder,Xe.pelvis+Xe.clavicle,-.007),l=b.clone().add(e(f*.062,-Math.sqrt(Xe.upper**2-.062**2-.027**2),.027)),s=l.clone().add(e(f*.014,-Math.sqrt(Xe.fore**2-.014**2-.069**2),-.069));v(x+9,b,l,yt.upper),v(x+10,l,s,yt.fore),c[x+11].position.copy(s),c[x+11].rotation.set(.18,-f*.1,.035*f)}return g.root.updateMatrixWorld(!0),g}async function _c({mesh:n,mat:t}){const{root:a,materials:u}=await Gc(0,!0,!0),m=[[],[],[],[],[]];a.traverse(e=>{var w;if(!e.isMesh)return;const o=e.geometry,v=e.parent.userData.joint,f=o.attributes.position.count,x=e.material,{finish:h,part:r}=e.userData,y=h==="face"?1:x.map===u.orange.map?3:x.map?2:h==="lamp"?4:0,b=r==="support"||r==="pinch",l=b?r==="support"?19:20:h==="hair"||h==="silk"||h==="strand"?3:h==="skin"||h==="nail"||r==="face"&&h!=="copper"?2:x.metalness>0||h==="lamp"?4:1,s=new Float32Array(f*3),i=new Uint8Array(f*2),p=new Uint8Array(f).fill(y);for(let z=0;z<f;z++)if(x.color.toArray(s,z*3),i[z*2]=v,i[z*2+1]=l,b){const M=((w=o.attributes.color)==null?void 0:w.getX(z))??1;s[3*z]*=.69*M,s[3*z+1]*=.536*M,s[3*z+2]*=.455*M}else if((h==="skin"||h==="nail")&&(r==="hands"||r==="jersey")){const M=-o.attributes.position.getY(z),A=r==="hands"?Y0.smoothstep(M,.018,.115):0,I=Math.abs(o.attributes.normal.getZ(z)),O=A*Y0.smoothstep(I,.48,.96),U=A*Math.max(0,1-200*Math.min(Math.abs(M-.086),Math.abs(M-.108))),k=h==="nail"?1:.94-.3*O-.14*U;s[3*z]*=k*(.74-.04*A),s[3*z+1]*=k*(.67-.107*A),s[3*z+2]*=k*(.62-.095*A)}if(o.attributes.color){if(!b)for(let z=0;z<s.length;z++)s[z]*=o.attributes.color.array[z];o.deleteAttribute("color")}o.setAttribute("reflectance",new Lt(s,3)),o.setAttribute("jointKind",new Lt(i,2)),o.setAttribute("paintId",new Lt(p,1)),m[r==="gloves"?0:r==="shell"||r==="rig"||r==="pack"?1:r==="hands"||b?3:r==="jersey"?4:2].push(o)});const g=m.flat(),c=uo(g);if(!c)throw Error("Incompatible character streams");return c.userData.wardrobe=zi(m),c.setDrawRange(...c.userData.wardrobe.street),n.geometry=c,n.frustumCulled=!1,g.forEach(e=>e.dispose()),t.uniforms.fit.value.set(1,1,1),t.uniforms.complexion.value.set(1,1,1),Object.assign(t.uniforms,{skinPlate:{value:u.face.map},weaveMap:{value:u.coat.map},wearMap:{value:u.orange.map}}),t.defines.LAN_HERO=1,t.side=b0,t.needsUpdate=!0,c.index.count/3}const me=(...n)=>new de(...n),ws=()=>new Ke,Go=me(0,-1,0),Oo=()=>new Yt,{sin:ce,cos:ye,PI:Ze}=Math,Re=(n,t=0,a=1)=>Math.min(a,Math.max(t,n)),Ea={1:[1.015,.948,1.02],7:[.897,.924,.872],19:[.945,1.085,.871],21:[1.04,1.103,1.071],22:[1.055,.976,1.07],23:[.975,1.045,.987],25:[1.025,1.126,1.064],26:[1.015,1.084,1.029],27:[1.03,1.132,1.045],31:[.958,1.114,.902],33:[1.004,1.091,.981],34:[1.032,.957,1.029]},ks=new Set([2,4,5,22,23,26,27,30,32,33,34,35,36,39,40,41,43,45]),_1=[["21494b","263340","e2af42","b36d45","21191b"],["706748","342f2d","d8d5ad","a26240","171419"],["8d3932","282f3b","f9c96d","c07c59","1b1514"],["302c46","1f2429","3cd7d9","b57149","17212c"],["6b2346","201f32","5be1bd","ca8a67","2d1529"],["262637","2e333b","f85b86","a96343","201b25"],["bc8148","262928","ffe674","b66b44","191418"],["5f7283","2d302b","eff7e7","ad6b4c","251a19"],["18594a","453736","e6c08b","d08761","241716"]],Do={102:["a03d3b","2a3039","f5bb6b","c97d56","271619"],103:["eab54c","374f62","b33c39","da9565","231716"],104:["426d75","242f35","bad5c4","ab6949","30231f"],105:["715771","36424d","e3be95","b67959","9e9588"],35:["4d6768","243139","ffcd98","ca8a67","291c25"],36:["913f44","232936","c9e2d8","b57149","171719"],86:["683c4d","1c2931","f1949a","bb7255","1a0d11"],87:["2c514d","1b2425","6de6c7","be7648","1b1916"],88:["1e2429","1b1e28","d93729","cc865c","271c18"],89:["78503a","343534","fcbd49","bd784d","241718"],90:["305663","233441","97ffdb","d99871","171315"],91:["323643","272329","f12828","9c5f47","1c1316"],93:["27252b","291c1b","ff69a6","b67c5d","5b112f"],1:_1[1],60:["595a7b","292e3e","f6dda3","b76843","281821"],61:["376156","222635","c7e8df","a46646","241817"],62:["a5493b","452834","e8ab65","c68757","231718"],63:["7a664d","212b32","e8bd72","9b6041","161419"],80:["334065","202d43","d0aa61","ad7758","282023"],81:["934738","342839","decab5","9e6046","211e1d"],82:["d9c794","634549","4c7989","c27b56","2a1919"],83:["1b5667","233543","ffe9a9","955638","181420"],84:["926031","34363a","d8f5ef","995739","282220"],85:["234460","242839","cef1d1","b3704a","26191d"],55:["d3d7bf","32454e","619b88","b17456","373735"],56:["4d746c","2f373c","d6a862","af6644","261619"],57:["44568b","232a32","8ed1cc","ba7955","191715"],41:["416067","31303b","e6ce91","aa6648","201716"],42:["77634d","2b302e","e08d3b","986145","2d201d"],43:["692838","32232e","d8a956","bd7959","21191a"],44:["276378","243445","c5dfa6","a06443","1a1513"],45:["9a482b","402e23","d8bd7c","aa6741","261e1c"],46:["3b5746","333130","d09743","ab6c45","261d1c"],19:["87aca2","759b99","eed6b4","c89070","655c56"],20:["97bac3","232737","f8f1e4","b17352","211d19"],21:["3e5662","283445","fbc85d","a96948","777168"],22:["ce6b2b","26344c","eeeac8","b67d57","211a17"],23:["398481","1e494a","e7f9ec","ca8765","312522"],24:["785143","373639","e6b572","c47d55","221a19"],25:["e28433","343843","f4e6b9","b0805c","3e3530"],26:["303b40","394248","dd5448","a56545","221d17"],27:["324a53","243138","bfa382","955637","453b32"],28:["667a71","293533","f7ce80","bc8256","28201a"],29:["7d3831","423d3a","f7b141","ac6a43","191714"],30:["2e5356","293337","ec6856","ba805b","2e1d19"],31:["663f67","331f2b","fccf8a","c38864","958779"],32:["b0d6d3","609591","d9faef","d69667","241b17"],33:["8f2d31","35302d","ffdca7","b97450","231b17"]};function Oa(n,t,a=!1,u=!1){const m=!!vn(t).seat,g=t>=60&&t<=73,c=t>=102||g||t>=74&&t<=82||[4,11,13,14,16,18,20,31,35,36,37,38,39,40].includes(t),e=[19,21,27,31,105].includes(t),o=t===19,v=t===33,f=t===23||t===32||t===55,x=c||f||o||v||[20,24,28,31].includes(t),[h,r,y,b,l]=Do[t]||_1[n],s=t===55?!1:n%2===0,i=t===23||t===57||t<19&&[0,2,3,5,6,8].includes(n),p=t&&t!==103&&t!==7?dc(xs(t,s)):b,d="392b24",w="1d1e22",z="c09462",M="11141b",A=[],I=[],O=[],U=[];let k=0;function j(q,L){return L!==1&&L!==13?L:L+(q===h?32:q===r?64:q===y?96:0)}function F(q,L,X,E=3){if(a)return;E=j(q,E);const Q=5,ie=new it(E>=32?16777215:"#"+q),oe=A.length/3;let ne=me(1,0,0);for(let J=0;J<L.length;J++){const ae=me(...L[J]),re=me(...L[Math.min(L.length-1,J+1)]).sub(me(...L[Math.max(0,J-1)])).normalize();Math.abs(re.dot(ne))>.99&&ne.set(0,0,1);const se=me().crossVectors(re,ne).normalize();ne.crossVectors(se,re).normalize();for(let ee=0;ee<Q;ee++){const ue=ee*2*Ze/Q,he=X[J],we=ae.clone().addScaledVector(ne,ye(ue)*he).addScaledVector(se,ce(ue)*he*.84);B(we.x,we.y,we.z,ie,E,.85+.12*ye(ue));const Pe=oe+J*Q+ee,xe=oe+J*Q+(ee+1)%Q;J&&I.push(Pe-Q,xe-Q,Pe,xe-Q,xe,Pe)}}}function B(q,L,X,E,Q,ie=1){A.push(q,L,X),O.push(E.r*ie,E.g*ie,E.b*ie),U.push(k,Q)}function C(q,L,X=1,E=12,Q=null,ie=!0,oe=null){a&&(E=Math.min(E,X===18?22:k===2?12:9)),X=j(q,X);const ne=new it(X>=32?16777215:"#"+q),J=A.length/3;for(let re=0;re<L.length;re++){let[se,ee,ue,he=0,we=0,Pe=1]=L[re];for(let xe=0;xe<E;xe++){const Le=xe/E*Ze*2,Oe=ce(Le),He=ye(Le),Zt=[we+Oe*ee,se,he-He*ue];Q&&Q(Zt,Oe,He,re),B(...Zt,ne,X,oe?Pe*oe(se,Oe,He):Pe);let Mt=J+re*E+xe,V0=J+re*E+(xe+1)%E;re&&I.push(Mt-E,Mt,V0,V0,V0-E,Mt-E)}}if(!ie)return;const ae=J+E*(L.length-1);for(let re=1;re<E-1;re++)I.push(J,J+re,J+re+1,ae,ae+re+1,ae+re)}function T(q,L,X,E,Q,ie,oe,ne=1,J=10,ae=6){if(a){if(Math.max(Q,ie,oe)<.017)return;ae=Math.min(4,ae),J=Math.min(7,J)}const re=[];for(let se=0;se<=ae;se++){let ee=Ze*(se/ae-.5);re.push([X+ie*ce(ee),Q*ye(ee),oe*ye(ee),E,L,.89+.11*ce(ee)])}C(q,re,ne,J)}function N(q,L,X){X=j(q,X);const E=new it(X>=32?16777215:"#"+q),Q=L.attributes.position,ie=L.index.array,oe=A.length/3;for(let ne=0;ne<Q.count;ne++)B(Q.getX(ne),Q.getY(ne),Q.getZ(ne),E,X);for(let ne of ie)I.push(oe+ne);L.dispose()}function V(q,L,X,E,Q,ie,oe,ne=1,J=0,ae=0,re=0){a&&Math.min(Q,ie,oe)<.012||N(q,new mt(Q,ie,oe).rotateX(J).rotateY(ae).rotateZ(re).translate(L,X,E),ne)}function _(q,L,X,E,Q=1,ie=6){if(a&&E<.007&&Q!==16&&Q!==8)return;let oe=me(...X).sub(me(...L)),ne=me(...L).lerp(me(...X),.5);oe.lengthSq()<1e-9||N(q,new $e(E,E,oe.length(),a?4:ie,1,!0).applyQuaternion(Oo().setFromUnitVectors(Go,oe.normalize())).translate(...ne),Q)}function Y(q,L,X,E=1){for(let Q=1;Q<L.length;Q++)_(q,L[Q-1],L[Q],X,E)}if(u){k=2;const q=t===0?"ef9824":{17:"b84224",18:"f0b542",39:"a5d2cf",40:"365965"}[t]||y;C(q,[[.111,.118,.135,.013],[.152,.125,.143,.01],[.195,.114,.132,.012],[.229,.089,.107,.014],[.252,.056,.065,.016],[.26,.012,.015,.017]],4,28,(X,E,Q,ie)=>{ie<3&&(X[1]-=(1-ie*.33)*(.068-.091*Math.max(0,Q)))});const L=(X,E,Q)=>{X[1]+=.091*Math.max(0,Q)};C(M,[[.036,.116,.137,.012],[.049,.121,.139,.012]],4,28,L),C("fce19e",[[.054,.122,.14,.012],[.062,.123,.141,.012]],5,28,L),C("172837",[[.073,.105,.127,-.006],[.094,.115,.139,-.007],[.141,.116,.14,-.008]],4,28,(X,E,Q)=>{Q<0&&(X[2]=.004)}),T(M,0,.151,-.113,.115,.01,.061,4,26,6);for(const X of[-1,1])T(M,X*.118,.103,.002,.012,.027,.028,4),T(z,X*.126,.103,.002,.009,.018,.018,5),_(M,[X*.094,.071,0],[X*.071,-.014,-.042],.009,4),_("ffe7be",[X*.038,.115,.147],[X*.016,.115,.153],.008,5);if(V(M,0,.117,.155,.104,.033,.015,4),V("ff3514",0,.117,.164,.08,.013,.013,6),!t)return te();k=0}const S=t===7||t===103,D=s&&!S,$=D?.132:S?.144:.154,G=D?.154:S?.152:.174;C(r,[[-.107,.061,.064,.008],[-.094,.132,.096,.014],[-.067,.17,.119,.014],[-.034,.176,.124,.011],[.008,.171,.121,.007],[.036,.16,.109],[.095,.14,.094]],1,18,(q,L,X)=>{const E=Math.exp(-(((q[1]+.049)/.053)**2));q[0]+=L*(D?.004:.001)*E,X<0&&(q[2]-=X*E*(.004+.009*Math.sin(2.8*L)**2))}),k=1;const W=c&&!f&&(n===4||n===5||n===7||n===8),Z=c&&!W||f,P={pos:A,idx:I,point:B,panel:j,form:C,ribbon:F,ell:T},R=A.length,H=(q,L,X)=>{const E=Re((q[1]-.385)/.085);q[1]-=(.006+.015*X+.001*L)*E*E*(3-2*E),q[2]-=.003*X*X*E};C(h,[[x?-.021:.021,x?.181:.159,x?.135:.109,.007,0,.66],[x?-.012:.028,x?.183:.161,x?.137:.112,.008],[x?.003:.035,x?.181:.162,x?.133:.112,.007],[x?.019:.042,x?.176:.161,x?.127:.113],[.049,.16,.114],[.059,.159,.115,0,0,.76],[.072,.16,.116],[.086,$+.016,.108],[.102,$+.009,.108],[.113,$+.004,.106,0,0,.81],[.128,$+.008,.108],[.151,$,.105],[.166,$,.105],[.185,$+.007,.111],[.211,$+.012,.11],[.242,G-.005,.116,-.003],[.272,G+.003,.12,-.006],[.302,G+.008,.125,-.008],[.328,G+.009,.127,-.005],[.358,G+.012,.117],[.382,G+.017,.107],[.399,G+.016,.102],[.413,G+.01,.098],[.428,G+.006,.091],[.44,G-.011,.087],[.457,.121,.077],[.472,.089,.069],[.479,.071,.061]],1,32,(q,L,X,E)=>{if((W||Z)&&q[1]>.385){H(q,L,X);return}const Q=(q[1]-.168)/.147,ie=Math.exp(-Q*Q),oe=ce(10*L+1.1*X+q[1]*32)*.004+ye(18*L-8*X+q[1]*21)*.002;q[1]+=ie*(.008*L*ce(E*.887)+.006*ce(L*5+E*.45)),q[2]-=X*(oe+.0025*ce(E*2.36))*ie,q[0]+=L*oe*.48;const ne=Math.exp(-(((q[1]-.315)/.079)**2))*Math.abs(L)**4;q[2]+=ne*(.007+.003*ye(155*q[1]+4*L)),q[0]-=ne*L*(.014+.004*ce(113*q[1]-3*L)),D&&(q[2]+=.009*X*Math.exp(-(((q[1]-.147)/.075)**2)),X>0&&(q[2]-=.015*Math.exp(-(((q[1]-.284)/.055)**2+((Math.abs(q[0])-.067)/.052)**2))))}),x||C(w,[[.014,.182,.13,.005],[.057,.17,.123,.003]],4,20),W?(C(y,[[.46,.112,.074,0,0,.59],[.463,.112,.078,0,0,.9],[.466,.107,.077],[.47,.098,.075],[.475,.088,.071],[.479,.077,.067],[.48,.069,.062,0,0,.72],[.476,.062,.057,0,0,.52]],1,32,H,!1),a||C(h,[[.464,.111,.078],[.4655,.1085,.0778]],1,32,H,!1)):Z?O2(P,R,{coat:h,trim:y,fitted:D,neckline:H,far:a}):(C(h,[[.422,.101,.086],[.47,.094,.081],[.495,.085,.078],[.495,.063,.055],[.491,.049,.041]],1,20,null,!1),C(y,[[.481,.091,.081],[.488,.089,.08]],1,20,null,!1)),x||V(z,0,.044,-.121,.068,.042,.011,5),!o&&!c&&!f&&Y(w,[[0,.05,-.113],[0,.156,-.118],[0,.305,-.145],[0,.37,-.125],[0,.464,-.071]],.006,4),!o&&!c&&!f&&V(z,.003,.352,-.132,.012,.034,.012,5);for(let q of[-1,1])if(!(o||W||Z)){if(s&&n){Y(y,[[q*.07,.452,-.053],[q*.042,.401,-.106],[q*.07,.35,-.129],[q*.13,.246,-.068]],.003,1);for(let L=0;L<3;L++){const X=.334-.027*L;_(y,[q*.008,X,-.144],[q*.036,X,-.139],.0028,1),T(z,q*.009,X,-.147,.005,.005,.004,5,8,4)}}else V(h,q*.093,.283,-.118,.092,.106,.029,1,0,-q*.31),V(y,q*.093,.329,-.136,.091,.012,.009,1,0,-q*.31);x||(V(d,q*.15,.025,.013,.067,.104,.091,4),V(z,q*.15,.027,-.035,.033,.015,.013,5))}if(!n||n===1){const q=(L,X,E,Q,ie,oe)=>{const ne=[[-1,.69],[-.955,.861],[-.83,.95],[-.56,.99],[.04,1],[.47,.99],[.743,.976],[.911,.91],[.976,.76],[1,.54]];C(L,ne.map(([J,ae])=>[E+J*ie,Q*ae,oe*ae,X,0,.84+.16*J]),1,28,(J,ae,re,se)=>{J[0]=Q*ne[se][1]*Math.sign(ae)*Math.pow(Math.abs(ae),.46),J[2]=X-oe*ne[se][1]*Math.sign(re)*Math.pow(Math.abs(re),.53),J[1]+=.004*ce(ae*4+se)+.002*re})};q("343229",.153,.219,.144,.19,.084),q("57442f",.221,.196,.122,.119,.055),q(h,.219,.335,.138,.049,.048);for(const L of[-1,1])Y("2b2520",[[L*.094,.082,.24],[L*.118,.113,.245],[L*.119,.272,.249],[L*.099,.309,.242]],.004,4),Y("88745a",[[L*.096,.034,.196],[L*.134,.073,.195],[L*.144,.272,.188],[L*.136,.375,.19],[L*.095,.401,.184]],.0032,1),V("231e1b",L*.073,.31,.267,.022,.057,.014,4),V("997b52",L*.073,.287,.274,.024,.016,.008,5);for(let L of[-1,1])Y(w,[[L*.1,.054,.224],[L*.106,.42,.201],[L*.133,.457,.008],[L*.138,.349,-.117],[L*.121,.112,-.081]],.017,4),V(z,L*.103,.266,.264,.033,.034,.012,5),V(w,L*.103,.176,.264,.022,.142,.01,4);V(M,0,.209,.278,.149,.077,.009,4);for(let L=0;L<3;L++)V(L===0?y:"72e1cb",-.029+L*.032,.218,.286,.017,.039-L*.009,.008,6);for(let L=0;L<7;L++)V("807765",-.041+L*.014,.129,.274,.006,.017,.006,5);_(M,[.119,.39,.161],[.13,.55,.18],.004,4)}if(x&&(n===2||n===8)&&!o&&!v&&!f&&!W){const q=m?-.047:t===18?-.071:-.097,L=(X,E,Q)=>{X[2]-=Q*(.008+.019*E*E)+.003*ye(17*E),X[1]+=.009*E+.018*Math.abs(E)**7};C(h,[[q,.192,.149,.009],[q+.026,.189,.143,.008],[-.018,.179,.136],[.03,.167,.123]],1,28,L),C(y,[[q+.006,.193,.152,.008],[q+.012,.193,.151,.008]],1,28,L)}if((n===4||n===6)&&t<19&&(Y("432819",[[-.146,.09,-.08],[-.024,.248,-.14],[.054,.336,-.138],[.125,.434,-.074],[.121,.452,.022],[-.11,.084,.097]],.014,4),V("3e2c23",-.16,.058,-.058,.132,.147,.078,4,0,.48,-.16),V(z,-.182,.061,-.096,.04,.032,.014,5)),n===0){for(let q of[-1,1]){_("665539",[q*.143,.121,.163],[q*.143,.278,.163],.032,4,14);for(let L=0;L<6;L++)_(L%2?"352b1c":"8c6c45",[q*.143,.145+.013*L,.163],[q*.143,.152+.013*L,.163],.034,4,12);_(y,[q*.142,.274,.163],[q*.142,.287,.163],.028,5,12);for(let L=0;L<9;L++)V("cab382",q*.072,.12+.014*L,.263,.003,.007,.002)}for(let q=0;q<4;q++)Y(q%2?"2e2722":"70482c",[[-.112,.366,.2],[-.069,.354-.012*q,.266],[.05,.332-.012*q,.265],[.11,.354,.218]],.0045,4)}if(C(p,[[.418,.09,.072,.002,0,.52],[.456,.076,.066,.007,0,.64],[.485,.063,.059,.011,0,.79],[.511,s?.052:.058,.052,.012],[.543,s?.048:.054,.053,.012,0,.84],[.567,.052,.057,.014,0,.75],[.588,.051,.055,.017,0,.66],[.614,.048,.051,.016,0,.54],[.642,.042,.034,.015,0,.49]],2,22,(q,L,X,E)=>{E>=2&&(q[2]-=.00165*X*Math.cos(7*L+q[1]*8))}),k=2,t!==103&&t!==7){const q=Sc(t,s,e,a);C(p,q.rows,18,124,q.sculpt,!0,q.shade);for(const L of[-1,1])jc(L,p,C,a),s&&(T(z,.079*L,.064,-.004,.003,.005,.004,5),n>0&&!o&&!f&&(_(z,[.079*L,.064,0],[.081*L,.032,0],94e-5,5),T(y,.081*L,.032,0,.003,.006,.003,5)))}else{const q=(s?.059:.065)+.005*ce(t*4.13),L=[[.001,.019,.027,-.047],[.005,.032,.045,-.039],[.023,q-.008,.063,-.024],[.042,q,.076,-.014],[.057,.066,.083,-.006],[.074,.073,.089,-.001],[.088,.078,.095,.002],[.105,.077,.094,.002],[.122,.079,.097,.001],[.142,.08,.096,.002],[.171,.077,.086,.004],[.2,.059,.066],[.214,.035,.038],[.22,.009,.01]],X=[];for(let E=0;E<L.length-1;E++)for(let Q=0;Q<3;Q+=a?3:1)X.push(L[E].map((ie,oe)=>ie+((L[E+1][oe]??0)-ie)*Q/3));C(p,X,2,52,(E,Q,ie)=>{if(ie<.1)return;const oe=Math.abs(E[0]),ne=E[1],J=(ae,re,se,ee)=>Math.exp(-(((oe-ae)/se)**2+((ne-re)/ee)**2));E[2]+=.009*J(.031,.104,.018,.012)-.006*J(.045,.079,.019,.018)-.003*J(.031,.12,.025,.008)-.003*J(.014,.047,.02,.016)-.005*J(.005,.022,.024,.011)+.002*J(.025,.056,.005,.009),E[0]*=1+(.069*ce(t*2.975)+(v?.068:0))*J(.045,.063,.04,.038),E[2]-=.0036*ye(t*2.33)*J(.047,.072,.02,.023),E[2]-=.004*J(0,.088,.012,.02)+.002*J(.014,.066,.011,.008),E[2]+=.0017*J(0,.059,.0026,.0048)+.0023*J(.008,.034,.016,.0034),E[2]-=.0027*J(.022,.067,.005,.013)+.0018*J(.024,.054,.011,.013),e&&(E[2]+=.0023*J(.032,.09,.023,.004)+.0021*J(.023,.057,.0037,.014)),v&&(E[2]-=.0032*J(.032,.054,.016,.013))}),C(p,[[.065,.006,.008,-.091],[.069,.011,.012,-.093],[.075,.012,.016,-.094],[.081,.009,.014,-.094],[.091,.007,.011,-.092],[.104,.0065,.008,-.092],[.123,.01,.007,-.092]],2,18);for(let E of[-1,1]){let ne=function(){return e?"766354":"513126"};T(p,.077*E,.084,.003,.013,.026,.018,2),T("8f503b",.088*E,.082,.002,.005,.015,.009,2),F(p,[[E*.085,.062,.004],[E*.089,.077,.017],[E*.09,.095,.018],[E*.086,.107,.011],[E*.081,.106,-.004],[E*.08,.095,-.01]],[.0026,.0024,.003,.0031,.0024,.0012],2),F(p,[[E*.088,.068,.002],[E*.091,.084,.01],[E*.086,.094,.002]],[.0012,.0025,.0014],2),F(p,[[E*.004,.068,-.099],[E*.004,.061,-.097],[E*.0065,.049,-.096]],[.0011,.0016,.001],2),T(p,.011*E,.073,-.092,.006,.006,.008,2),T("57291d",E*.009,.068,-.099,.004,.0019,.0028,4);let Q=[],ie=[],oe=[];for(let J=0;J<=12;J+=a?3:1){const ae=J/12,re=ce(ae*Ze),se=.0165+.029*ae,ee=.101+.004*ae,ue=-.092+.015*ae-.004*re;Q.push([se*E,ee+.0055*re,ue-.001]),ie.push([se*E,ee-.0046*re,ue]),J%2===0&&oe.push([E*(se+.004*ae),.119+.0053*re+.001*E,-.097+.017*ae])}C("ded0ba",[[-1,0],[-.7,0],[0,0],[.7,0],[1,0]].map(([J])=>[.103+J*.005,.0149,.005,-.084,.031*E]),7,24,(J,ae,re,se)=>{const ee=(ae*E+1)*.5;J[2]=-.092+.015*ee-.004*ce(ee*Ze)-.0014*re,J[1]=.101+.004*ee+.0025*(se-2)*Math.max(0,ce(ee*Ze))}),Y(l,Q,.00134,8),Y("915343",ie,93e-5,12);for(let J=1;J<oe.length;J++){const ae=(s?.00245:.00322)*(1-.64*((J-1)/5)**2);_(l,oe[J-1],oe[J],ae,3)}if(Y(e?"8d5b49":"995743",Q.slice(1,-1).map(([J,ae,re])=>[J,ae+.0031,re+46e-5]),59e-5,12),!a)for(let J=1;J<12;J++){const[ae,re,se]=oe[Math.floor(J/2)];F(J%4?l:ne(),[[ae,re-.0013,se],[ae+E*.002,re+1e-4,se-.002],[ae+E*.0045,re+.0023,se-.002]],[45e-5,71e-5,8e-5],3)}if(!a)for(let J=3;J<12;J+=2){let[ae,re,se]=Q[J];_(l,[ae,re,se],[ae+.0016*E,re+.0025,se-.0018],52e-5,8)}s&&(T(z,.079*E,.058,-.004,.004,.008,.004,5),n>0&&!o&&!f&&(_(z,[.079*E,.059,0],[.081*E,.026,0],.0013,5),T(y,.081*E,.025,0,.004,.007,.004,5)))}if(T("351a18",0,.043,-.095,.02,.0034,.0021,11,18),a)T("904a42",0,.042,-.094,.02,.004,.0034,10,12);else{const E=.021+.0018*ce(t*4.2);for(const Q of[!0,!1]){const ie=[],oe=[];for(let ne=-9;ne<=9;ne++){const J=ne/9,ae=Math.abs(J),re=1-ae*ae,se=Q?.0021*re+.0016*Math.exp(-((ae-.32)**2)/.045):-.0031*re;ie.push([E*J,.0439+se+7e-4*ae,-.0908-.0057*re]),oe.push((Q?.00235:.00336)*Math.pow(re,.64)+3e-4)}F(Q?s?"914039":"7e4034":s?"b45d55":"a65b48",ie,oe,Q?9:10)}for(let Q=-3;Q<=3;Q++)V("d9b9a1",Q*.00325,.042+16e-5*Math.abs(Q),-.0971+24e-5*Q*Q,.00314,.002,6e-4,15)}}if(!u){Ac({who:t,female:s,aged:e,far:a,hair:l,form:C,ribbon:F});const q=e?"968979":n===4?"472338":n===8?"4b3020":"352825";if(s){if(n===0||n===6||n===2||v||f||e){const L=n===6?.205:.151;T(l,0,L,.107,.062,.061,.062,3,18,9);for(let X=0;X<13;X++){const E=X*Ze*2/13;Y(X%4?l:q,[[.04*ce(E),L+.044*ye(E),.097],[.063*ce(E),L+.061*ye(E),.126],[.045*ce(E+.49),L+.044*ye(E+.49),.156],[.008*ce(E),L+.011*ye(E),.169]],.007,3)}_(y,[-.052,L-.039,.104],[.06,L+.008,.145],.004,5)}if(n!==6&&!e&&!f&&!v){const L=n===0?.206:n===4?.256:n===2?.312:.13;for(let X=0;X<18;X+=a?3:1){const E=Ze*2*X/18,Q=.043*ce(E),ie=.032*ye(E),oe=n===4?-.063:.03,ne=n===8||n===4?.086:.052;if(Y(X%5===0?q:l,[[Q,.15,.092+ie],[.86*Q,.09,.118+ie],[Q+oe*.31,.011,.125+ie],[oe+1.12*Q,-L*.53,.142+ie],[oe*1.18+.65*Q,-L+.04*ce(E*4),.133+ie]],.013,3),X<6)for(const J of[-1,1])Y(X===2?q:l,[[J*.069,.157,-.058],[J*(.069+.003*X),.109,-.05],[J*(.072+.003*X),.051,-.044],[J*ne,-.01-.004*X,-.024+.003*X]],.0037,3)}}}}if(i&&!u){const q=[];for(let E=0;E<=20;E++){let Q=Ze*E/20;q.push([.094*ye(Q),.113+.129*ce(Q),.006])}Y(M,q,a?.007:.0046,4);const L=t%3===0?"c39967":t%3===1?"9caeb6":"be7852",X=t%3===0?"62fadb":t%3===1?"88dcff":"ffc16e";for(const E of[-1,1]){if(T(M,E*.092,.099,-.008,.015,.029,.028,4,a?8:18),a){T(L,E*.104,.099,-.008,.005,.021,.021,5,8);continue}const Q=(oe,ne,J,ae,re)=>N(oe,new $e(J,J,ae,32).rotateZ(Math.PI/2).translate(E*ne,.099,-.008),re),ie=(oe,ne,J,ae,re,se=0,ee=Ze*2)=>{const ue=new q0(J,ae,5,Math.max(6,Math.ceil(36*ee/(2*Ze))),ee);N(oe,ue.rotateZ(se).rotateY(E*Ze/2).translate(E*ne,.099,-.008),re)};Q("20252a",.104,.023,.008,4),ie(L,.107,.0213,.0017,29),Q("0b151c",.109,.0204,.003,4),ie("8d9393",.1106,.0176,55e-5,29),Q("141c22",.111,.0157,.0016,30),ie(X,.1119,.0123,64e-5,6,.44,Ze*1.24),ie(L,.1119,.0123,57e-5,29,4.5,1.88);for(let oe=-2;oe<=2;oe++){const ne=.0022+.0019*(2-Math.abs(oe));V(oe===2?L:X,E*.112,.099,-.008+oe*.0028,65e-5,ne*2,.0013,oe===2?29:6)}for(let oe=0;oe<3;oe++){const ne=Ze*(.15+oe*2/3);T(L,E*.111,.099+Math.cos(ne)*.019,-.008+Math.sin(ne)*.019,.001,.0011,.0011,29,7,4)}for(let oe=0;oe<2;oe++)Y(oe?L:M,[[E*.102,.111,-.021],[E*.092,.119+oe*.005,-.038],[E*.077,.116+oe*.005,-.055]],oe?.0012:.0023,oe?29:4),V(L,E*.078,.116+oe*.005,-.055,.003,.003,.006,29);for(let oe=0;oe<3;oe++)V(oe===2?L:"465458",E*(.093-oe*.001),.131+.005*oe,.003,.012,.0036,.012,29)}Y(w,[[.09,.071,.01],[.094,.053,.089],[.043,-.077,.098],[.042,-.137,.152]],.004,4)}function K(q,L,X){for(let E=q;E<A.length;E+=3)A[E]*=L,A[E+2]*=X}for(let q=0;q<2;q++){const L=q*2-1;if(k=3+q*3,!o){const ne=A.length,J=[[-.843,.056,.066],[-.829,.064,.067],[-.796,.064,.067],[-.774,.058,.061],[-.756,.062,.065],[-.72,.062,.067],[-.687,.063,.064],[-.65,.066,.073,.005],[-.612,.07,.079,.011],[-.57,.073,.077,.011],[-.539,.071,.072,.006],[-.517,.069,.068],[-.49,.063,.067],[-.473,.069,.069],[-.45,.068,.074,-.002],[-.433,.068,.076,-.004],[-.414,.072,.073,-.003],[-.39,.069,.072],[-.36,.073,.076],[-.337,.071,.079],[-.298,.076,.085],[-.254,.081,.093],[-.207,.083,.098],[-.163,.087,.103],[-.112,.089,.112],[-.076,.092,.114],[-.021,.088,.099],[.038,.074,.084]],ae=a?[0,1,3,5,7,9,11,12,14,15,16,18,20,22,24,25,26,27]:null;C(r,a?ae.map(se=>J[se]):J,13,20,(se,ee,ue,he)=>{a&&(he=ae[he]);const we=ce(he*1.31+ee*6+ue*4),Pe=he<6||he>=11&&he<20?1:.38,xe=-se[1],Le=Math.exp(-(((xe-.248)/.107)**2)),Oe=Math.exp(-(((xe-.576)/.069)**2));se[1]+=.008*we*Pe,se[2]+=.003*Pe*ce(11*ee+he),se[0]+=.002*we,se[0]+=L*(Le*.004-Oe*.003)+.005*Le*ee,se[2]+=.009*Oe-.006*Le,xe>.49&&(se[0]*=.971),xe<.075&&(se[2]*=.93)}),x||(V("394444",.075*L,-.234,0,.036,.152,.126),V(r,.092*L,-.179,0,.018,.032,.122),V(y,.104*L,-.173,-.002,.007,.008,.094),C(w,[[-.487,.058,.068,-.009],[-.465,.07,.078,-.009],[-.432,.071,.082,-.009],[-.394,.071,.079,-.009],[-.379,.059,.067,-.009]],13,18)),k++,x||C(y,[[-.258,.069,.077,.005],[-.246,.07,.079,.005]],1,18);for(let se=ne;se<A.length;se+=3){const ee=U[2*(se/3)]===k,ue=-A[se+1]+(ee?yt.thigh:0),he=Re((ue-.135)/.26),we=Re((ue-.62)/.18);A[se]*=1-he*(D?.145:S?.082:.065)-.043*we,A[se+2]*=1-he*(D?.088:.04)-.024*we}k++;const re=A.length;if(c)H2(P,{trouser:r,trim:y,far:a,side:L});else{C(w,[[-.09,.061,.137,-.066],[-.08,.066,.142,-.067],[-.059,.065,.144,-.067],[-.054,.061,.139,-.067]],4,20),C(d,[[-.06,.064,.139,-.066],[-.038,.064,.139,-.066],[-.012,.062,.127,-.055],[.014,.052,.097,-.032],[.044,.055,.077,-.011],[.108,.061,.072],[.132,.058,.069]],4,20),T("292726",0,-.035,-.139,.056,.043,.066,4,14),C(w,[[.099,.064,.078],[.136,.063,.074]],4,16);for(let se=0;se<6;se++){let ee=.01+se*.017,ue=-.119+.009*se;for(let he of[-1,1])_("9a8e6d",[he*.026,ee,ue],[-he*.026,ee+.014,ue+.006],.0028,1),T(z,he*.026,ee,ue,.004,.005,.004,5,6,4)}for(let se=0;se<6;se++)V(M,0,-.085,-.16+se*.035,.102,.009,.021,4)}K(re,D?.86:S?.88:.94,1)}k=9+q*3;const X=A.length,E=ks.has(t)||g&&n!==3&&n!==6||t>=74&&t<=79,Q=[[-.164,.061,.067],[-.145,.064,.068],[-.122,.068,.073],[-.094,.073,.078],[-.073,.076,.082],[-.048,.077,.084],[-.025,.07,.077,0,-L*.003],[-.003,.071,.077,0,-L*.006],[.016,.06,.069,0,-L*.012],[.036,.051,.056,0,-L*.021],[.049,.042,.043,0,-L*.034],[.059,.012,.016,0,-L*.041]],ie=[[-.521,.038,.039],[-.492,.041,.043],[-.472,.043,.044],[-.458,.041,.042],[-.443,.046,.048],[-.421,.046,.049],[-.403,.051,.052],[-.374,.054,.056],[-.351,.056,.057],[-.332,.055,.057],[-.317,.056,.056],[-.307,.051,.054],[-.296,.055,.055],[-.286,.053,.054],[-.274,.055,.057],[-.263,.054,.056],[-.245,.058,.061],[-.233,.055,.058],[-.216,.058,.063],[-.201,.058,.061],[-.18,.063,.067]],oe=(ne,J,ae,re)=>{const se=.46+.54*ce(ne[1]*25)*ce(ne[1]*25),ee=4*J+3*ae+1.57*re;ne[1]+=.0053*se*ce(ee),ne[0]+=.0028*se*J*ce(ee*1.41);const ue=Math.exp(-(((ne[1]+.166)/.071)**2)),he=Math.exp(-(((ne[1]+.249)/.067)**2));ne[2]+=.0032*se*ye(11*J+5*ae+re)-.003*ue,ne[1]+=.005*J*ue,ne[0]+=he*J*.0037*ce(174*ne[1]+3*ae),ne[2]+=he*ae*.0042*ye(174*ne[1]+5*J)};if(!a&&(Y(r,[[-L*.016,.037,-.026],[L*.023,.014,-.034],[L*.064,-.05,-.038],[L*.056,-.12,-.036],[L*.047,-.167,-.033]],.0016),E))for(let ne=0;ne<10;ne++){const J=ae=>[.065*Math.sin(ae),-.18,-.068*Math.cos(ae)];_(y,J(ne*.627),J(ne*.627+.41),.001,1,4)}if(E?(C(p,[[-.544,.002,.002],[-.54,.014,.015],[-.533,.022,.023],[-.524,.025,.027],[-.516,.026,.029],[-.482,.029,.033],[-.448,.034,.036],[-.405,.04,.042],[-.368,.046,.048],[-.345,.047,.048],[-.325,.045,.046],[-.305,.04,.044,.001],[-.287,.039,.043,.003],[-.27,.041,.044],[-.246,.045,.046],[-.216,.048,.052],[-.184,.049,.056],[-.14,.053,.055]],14,18,(ne,J,ae)=>{const re=-ne[1],se=(ee,ue)=>Math.exp(-(((re-ee)/ue)**2));ne[0]+=L*(.003*ye(8*re)+.004*se(.35,.04))+.002*J*se(.228,.024),ne[2]+=.005*se(.289,.032)-.004*se(.213,.04)+.0012*ce(J*4+ae*5-re*29),ne[1]+=.004*se(.344,.038)*J}),C(h,[[-.192,.061,.065],[-.184,.064,.067],[-.178,.059,.062],...Q],1,22,oe),C(y,[[-.186,.044,.049,0,0,.65],[-.194,.05,.055,0,0,.75],[-.196,.063,.068],[-.192,.066,.071],[-.18,.067,.072],[-.174,.066,.071],[-.172,.061,.067]],1,22,(ne,J,ae)=>{const re=2*ae+5*J;ne[1]+=.0037*J+.0022*ce(re),ne[2]+=.0012*ce(4*J+ae)-.003},!1)):(C(h,[...ie,...Q],13,22,oe),C(y,[[-.155,.069,.074],[-.143,.072,.076]],1,18)),!x&&!E){V(M,.07*L,-.096,0,.012,.055,.08,4);for(let ne=0;ne<3;ne++)V(ne===0?"cabf99":y,.077*L,-.082-.013*ne,0,.004,.007,.041)}if(k++,E||C(o?y:h,[[-.255,.034,.037],[-.249,.039,.041],[-.239,.04,.042],[-.218,.044,.046],[-.214,.042,.044]],1,18),E||C(r,[[-.249,.04,.042],[-.245,.041,.043]],1,18),q===0&&!o&&!v&&!E&&(V(w,0,-.235,-.047,.064,.057,.027,4),V("89dfcd",0,-.235,-.062,.048,.033,.006,6)),K(X,D?.867:S?.904:.939,D?.891:.95),k++,v&&q===1){J2({far:a,skin:p,form:C,add:N,ell:T,pos:A,idx:I,point:B});continue}if((mn.get(t)==="drink"||mn.get(t)==="date")&&q===(t===36?0:1)){W2({id:t,j:q,far:a,skin:p,form:C,add:N,ell:T,pos:A,idx:I,point:B});continue}if(!(g&&(Qi({id:n,j:q,far:a,skin:p,form:C,add:N,ell:T,line:_,join(ne,{p:J,indices:ae,weight:re,shade:se}){const ee=A.length/3,ue=new it("#"+ne);for(let he=0;he<re.length;he++)B(J[he*3],J[he*3+1],J[he*3+2],ue,re[he]?20+32*re[he]:19,se[he]);for(const he of ae)I.push(ee+he)}}),t>63))){if(a){T(p,0,-.055,-.005,.028,.079,.042,2);continue}if(t===1){T(p,0,-.032,-.023,.038,.046,.038,2),T(p,-L*.009,-.049,-.046,.038,.033,.031,2);for(let J=0;J<4;J++){const ae=(J-1.5)*.016*L,re=-.054+.003*J,se=-.053+.006*J,ee=[[ae,re+.003,se+.007],[ae-.003*L,re-.012,se-.025],[ae-.013*L,re-.031,se-.023],[ae-.018*L,re-.039,se-.009]];!q&&J===0&&ee.splice(1,3,[.027,-.068,-.09],[.032,-.08,-.108]),Y(p,ee,.0081,2),T(p,...ee.at(-1),.0084,.0081,.0081,2,8,4),T(p,...ee[1],.0098,.0098,.0098,2,8,4)}const ne=q?[-.039,-.08,-.069]:[.03,-.092,-.105];if(Y(p,[[-L*.026,-.028,-.026],[-L*.044,-.054,-.048],ne],.0113,2),T("d69874",ne[0]-L*.007,ne[1],ne[2],.006,.008,.007,2,8,4),q){for(const J of[-1,1]){const ae=[.032,-.046+J*.006,-.006],re=[-.045,-.084+J*.009,-.074];_(J<0?"d68421":"302f29",ae,re,.0072,4),Y("d3c4a1",[re,[-.085,-.114+J*.004,-.121],[-.095,-.125,-.134]],.0034,5)}_("b2914b",[-.008,-.059,-.038],[-.008,-.085,-.038],.007,5)}else{const J=[];for(let ae=0;ae<=21;ae++){const re=ae/21*2*Ze;J.push([-.087-.017*ce(re),-.196-.075*ye(re),.034+.074*ce(re)])}Y("ed731a",[[.029,-.087,-.108],[.018,-.084,-.083],[.006,-.094,-.053],[-.033,-.125,.001],[-.072,-.142,.071],...J.slice(3)],.004,4),_("f4db9e",[.029,-.087,-.108],[.047,-.099,-.121],.0021,5),_("62dafa",[.047,-.099,-.121],[.055,-.103,-.125],.0018,6)}continue}if(t){lc(q,p,(ne,{p:J,indices:ae,weight:re,shade:se},ee)=>{const ue=A.length/3,he=new it("#"+ne);for(let we=0;we<re.length;we++)B(ee*J[we*3],J[we*3+1],J[we*3+2],he,28+re[we]*32,se[we]);for(let we=0;we<ae.length;we+=3)I.push(ue+ae[we],ue+ae[we+(ee===1?1:2)],ue+ae[we+(ee===1?2:1)])},T);continue}C(p,[[-.09,.013,.035],[-.079,.02,.041],[-.059,.024,.043],[-.034,.025,.038],[-.009,.026,.031],[.019,.025,.029]],2,14);for(let ne=0;ne<4;ne++){let J=(ne-1.5)*.018,ae=-[.15,.161,.154,.134][ne];const re=-L*(.024+.009*ce(ne+.51)),se=0;F(p,[[0,-.06,J],[L*.002,-.078,J],[-L*.004,ae+.033,J],[-L*.013,ae+.013+se*.45,J],[re-L*se,ae+se,J+.003]],[.011,.0091,.0084,.0081,.0068],2),T(p,re-L*se,ae+se,J+.003,.0072,.0078,.007,2,7,4),T("d79d81",re-L*se+L*.004,ae+.004+se,J+.003,.0049,.0052,.0053,2,7,4),T(p,.001*L,-.076,J,.0094,.009,.0092,2,7,4),F(p,[[L*.018,-.023,J*.6],[L*.022,-.046,J*.8],[L*.015,-.074,J]],[.0013,.0021,.0011],2)}Y(p,[[-.016*L,-.029,-.023],[-.024*L,-.051,-.039],[-.039*L,-.079,-.033]],.011,2),T(p,-.039*L,-.079,-.033,.011,.011,.011,2,7,5)}}if(t>=60&&t<=63){k=11,V("414854",.113,-.081,-.149,.238,.016,.296,17),V("346555",.113,-.07,-.149,.205,.009,.263,17),V("181d23",.113,-.058,-.149,.102,.016,.102,17),V("b9bcc0",.113,-.049,-.149,.079,.005,.079,17);for(let q=0;q<9;q++)for(const L of[-1,1])V("ca9a54",.041+q*.018,-.061,-.149+L*.082,.008,.011,.023,17);k=14,_("343a46",[.026,-.021,.014],[-.072,-.096,-.088],.009,17),_("dcb771",[-.072,-.096,-.088],[-.088,-.103,-.106],.0034,17)}if(k=2,e)for(let q of[-1,1])for(let L=0;L<4;L++)_("847669",[q*.068,.154+L*.004,-.061],[q*.078,.103+L*.007,-.046],.0013,3);if([21,24,28,31,105].includes(t)){for(let q of[-1,1]){const L=[];for(let X=0;X<=20;X++){const E=X*Ze*.1;L.push([q*(.033+.026*ye(E)),.103+.019*ce(E),-.106+.007*ye(E)])}Y(e?z:M,L,.00165,5),_(M,[q*.059,.106,-.098],[q*.085,.108,.008],.0019,4)}_(z,[-.008,.107,-.11],[.008,.107,-.11],.0019,5)}if([21,22,25].includes(t)){const q=t===21?"efdfb7":"e79c2f";C(q,[[.148,.108,.123],[.169,.105,.117],[.213,.095,.105],[.248,.063,.073],[.257,.026,.038]],4,26),T(q,0,.154,-.054,.118,.009,.126,4,24);for(let L of[-.038,0,.038])Y(q,[[L,.197,-.105],[L,.247,-.061],[L,.263,0],[L,.241,.073]],.006,4);V(M,0,.186,-.114,.061,.029,.005,4);for(let L of[-1,1])V(y,L*.012,.186,-.119,.006,.021,.004,4,0,0,-.24);k=1;for(let L of[-1,1])Y(y,[[L*.109,.079,-.084],[L*.103,.323,-.121],[L*.114,.436,-.027],[L*.104,.316,.104],[L*.103,.104,.092]],.016,1);C(y,[[.098,.179,.122],[.13,.177,.118]],1,24)}if([26,29,30].includes(t)&&(C("782a27",[[.147,.094,.098],[.181,.093,.106],[.219,.072,.085],[.239,.04,.05],[.246,.008,.008]],1,28),T("842c24",0,.146,-.082,.099,.008,.087,1,22),V("ebb877",0,.183,-.105,.031,.008,.004,5)),t===23&&(Y(M,[[.109,.091,-.014],[.099,.063,-.074],[.059,.048,-.109],[.026,.045,-.116]],.0023,4),T(w,.021,.045,-.116,.009,.005,.006,4)),t===22)for(let q of[-.084,.084])T("eee9de",q,.079,-.002,.01,.015,.009,4);if(f||t===24||t===28){k=1;for(let q of[-1,1])Y("265862",[[q*.09,.465,-.035],[q*.078,.391,-.119],[0,.276,-.16]],.005,1);V("e0dbc4",0,.224,-.159,.074,.106,.007,4),V(f?"187771":"662416",0,.261,-.164,.071,.019,.003,4),V("66513a",-.012,.226,-.165,.027,.03,.003,4);for(let q=0;q<3;q++)V("354445",0,.204-q*.008,-.164,.055,.003,.002,4)}if(o){k=0;for(let X=0;X<3;X++)T(X===1?"8ea5a5":"e8dbbe",.014*ce(X),.088+X*.101,.439+X*.06,.365-X*.023,.146,.228,1,22,11);const q=new $0(1,1,40,29),L=q.attributes.position;for(let X=0;X<L.count;X++){const E=L.getX(X)*2,Q=L.getY(X)+.5,ie=.024*ce(18*E+3*Q)+.011*ce(27*Q-6*E);L.setXYZ(X,E*.445,.152-.326*E**4-.069*Q+ie,.069-1.067*Q+.036*ce(4*E))}N("486e79",q,1);for(let X of[0,2,3]){const E=[];for(let Q=0;Q<=40;Q++)E.push(me().fromBufferAttribute(L,X*41+Q).toArray());Y(X?"c9a87c":"c3d4c6",E,X?.0035:.011,1)}k=13;for(let X of[-.094,-.165])C("f5eaca",[[X-.012,.064,.065],[X+.012,.065,.065]],1,14);V("2382c6",.036,-.123,-.058,.035,.047,.031,4),Y("3e8db9",[[.037,-.115,-.064],[.048,-.183,-.051],[.043,-.268,-.031],[.08,-.359,.024]],.006,4)}if(v){k=2,C("352c2a",[[.135,.094,.109],[.173,.098,.107],[.213,.089,.096],[.239,.064,.071],[.248,.015,.018]],1,30);for(let q=0;q<24;q++){const L=q*Ze/12;for(let X of[-1,1]){let E=[];for(let Q=0;Q<6;Q++){const ie=Q*Ze*.1,oe=L+X*.86*ie,ne=ye(ie);E.push([.102*ne*ce(oe),.14+.115*ce(ie),-.114*ne*ye(oe)])}Y("a49b82",E,86e-5,1)}}k=1;for(let q of[-1,1])Y("e6ba7c",[[q*.119,.269,-.127],[q*.091,.396,-.115],[q*.092,.469,-.019],[q*.08,.482,.042]],.012,1);C("c19860",[[-.311,.241,.182,-.012],[-.251,.232,.178,-.012],[-.153,.222,.174,-.009],[-.081,.213,.166,-.005],[-.035,.202,.152,-.005],[.073,.182,.132,-.01]],1,28,(q,L,X)=>{q[2]+=.01*ce(16*L)}),V("d1ae76",0,.186,-.147,.264,.282,.018,1,-.08),V("77382c",0,.31,-.169,.262,.012,.012),V("ad7f4a",.008,.058,-.173,.159,.127,.019),V("eecfa2",.008,.115,-.179,.16,.009,.006)}if(t===7){k=14,V("264837",-.023,-.083,-.021,.132,.023,.093,4),V("132328",-.024,-.102,-.021,.055,.022,.05,4);for(let q=0;q<6;q++)V("a7a695",-.045+q*.008,-.115,-.02,.004,.005,.051,5);for(let q=0;q<3;q++)V("91f36c",.007,-.099,.014-q*.011,.006,.005,.005,6)}if(t===26&&(k=14,_("326157",[-.046,-.056,-.13],[-.046,-.056,.104],.048,5,18),_(z,[-.046,-.056,.099],[-.046,-.056,.15],.044,5,18),_("dfc199",[-.046,-.056,-.061],[-.046,-.056,-.054],.05,5,18)),t===27){k=14,_("8d897b",[0,-.071,.048],[0,-.071,-.203],.012,5);for(let q of[-1,1])Y("aaa394",[[0,-.071,-.201],[q*.023,-.071,-.214],[q*.023,-.071,-.242]],.009,5)}if([20,24,28].includes(t)){k=14,V("675546",-.066,-.124,.032,.191,.247,.017,4),V("e8dcb8",-.066,-.124,.018,.178,.234,.009,1);for(let q=0;q<13;q++)V(q?"626261":"7e241f",-.069,-.03-q*.014,.012,.116+.032*ce(q),.0031,.003,4)}return u||Rc(t,{set:q=>{k=q},box:V,ell:T,line:_,chain:Y,form:C}),te();function te(){const q=new $t;q.setAttribute("position",new kt(A,3)),q.setIndex(I),q.computeVertexNormals();const L=X=>{const E=new es(X.length,3);for(let Q=0;Q<X.length;Q++)E.array[Q]=ti.toHalfFloat(X[Q]);return E};return q.setAttribute("normal",L(q.attributes.normal.array)),q.setAttribute("reflectance",L(O)),q.setAttribute("jointKind",new Vn(U,2)),q.boundingSphere=new bn(me(0,.9,0),1.25),q}}const Wc=`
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
 ${$i}
 #endif
 bool portrait=kind==18.;
 #ifdef LAN_HERO
 portrait=paintId==1.;
 #endif
 ${Tc}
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
 ${Ai}
 if((j==11||j==14)&&p.y<-.071){
    // Close the free fingers into a loose fist in the running cycle.
    float q=smoothstep(.07,.157,-p.y)*affect.w;
    p.x-=(j==11?-1.:1.)*.024*q;
    p.y+=.036*q;
 }
 #endif
 ${fc}
 if((j==11||j==14)&&kind==2.&&p.y<-.07){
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
    float h=j<9?${yt.thigh}:${yt.upper},r=j<9?.088:.069,d=-p.y-h;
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
    vec3 centre=fore[3].xyz-fore[1].xyz*${yt.fore};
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
}`,Xc=`
vec3 sun=normalize(vec3(-.84,.41,-.32)),sunlight=vec3(4.,2.6,1.4);
float lamp=0.,shed=0.,flicker=1.,supply=1.,time=0.;
vec3 front=vec3(0.,0.,-1.);
float sunVisibility(vec3 p,vec3 n){return .3;}
vec3 probeGI(vec3 p,vec3 n,float s){return vec3(.2,.25,.28);}
vec3 skyBounce(vec3 n){return vec3(.22);}
vec4 roadLight[10];
vec3 roadFlux(vec4 s,vec3 L,float q){return vec3(0.);}
`,$c=`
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
${Ic}
${hc}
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
    float folds=.088*creases-.081*smoothstep(.76,1.,creases);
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
}`;function s0(n,t,a=0,u=0,m=0){return n.makeRotationFromEuler(new x0(a,u,m,"YXZ")).setPosition(t)}function g0(n,t,a,u){const m=a.clone().sub(t),g=m.length()/u;return n.makeRotationFromQuaternion(Oo().setFromUnitVectors(Go,m.normalize())).scale(me(1,g,1)).setPosition(t)}function I1(n,t,a,u){const m=n.material.uniforms;if(m.left)for(const g of[5,8]){const c=a[g].elements,e=Math.max(0,c[13]-.091)+u,o=Math.exp(-13*e);(g===5?m.left:m.right).value.set((c[12]-.062*c[8])*t.scale.x,(c[14]-.062*c[10])*t.scale.z,o)}}function Ms({mesh:n,rig:t,shadow:a,mat:u},m,g,c){const e=m.bike,o=e.seat??1,v=ce(Ze*o),f=e.side||-1,h=e.phase==="mount"&&e.clock<e.approachTime?e.clock*Ze*2.62:0,r=e.pedal?.965:.83,y=Re(Math.abs(e.speed)*1.63),b=me(f*.189*v,Xe.pelvis+(r-Xe.pelvis)*o+.052*v,o*(e.pedal?.145:.105));e.pedal&&(b.y-=.065*(1-y)*o,b.x+=.009*ce(e.crank)*y);const l=e.sky?m.yaw:e.yaw;n.position.copy(m.p),n.rotation.set(e.grade||0,l,e.lean,"YXZ");const s=o*((e.pedal?-.264:-.192)+Re((e.acceleration||0)*.012,-.072,.045))-.13*v;s0(t[0],b),s0(t[1],b,s),s0(t[2],me(0,.54,0).applyMatrix4(t[1]),-.04,e.bar*.48);for(const i of[-1,1]){const p=i===-1?0:3,d=me(i*.093,b.y-.003,b.z-.021),w=me(i*.195,.524,-.196),z=me(i*(.286-.085*y),.094+.266*y,.086-.128*y);e.pedal&&(z.set(i*.148,.403+i*.167*ye(e.crank),.078+i*.167*ce(e.crank)),i===f&&z.lerp(me(i*.255,.094,.076),1-y)),e.sky&&(o<1&&(z.lerp(me(i*.107,.094+.072*Math.max(0,i*ce(h)),i*.194*ce(h)),1-o),i!==f?(z.y+=.503*v,z.z-=.136*v):z.x+=i*.166*v),w.copy(Wt(d,z,me(i*.075,0,-1),Xe.thigh,Xe.shin))),g0(t[3+p],d,w,.437),g0(t[4+p],w,z,.402),s0(t[5+p],z,0,-.113*i);const M=me(i*Xe.shoulder,Xe.clavicle,-.007).applyMatrix4(t[1]),A=me(i*.269,1.041,e.pedal?.166:.265).applyAxisAngle(Go,e.sky?-e.bar:e.bar);A.z-=.59,o<1&&A.lerp(me(i*.251,b.y-.083,-i*.159*ce(h)),1-Re(o*1.86));const I=Wt(M,A,me(i*.91,-1,.41),Xe.upper,Xe.fore);g0(t[9+p],M,I,.283),g0(t[10+p],I,A,.24),s0(t[11+p],A,1.22,e.bar)}u.uniforms.firstPerson.value=g?0:1,u.uniforms.afterDark.value=Number(c)||0,u.uniforms.affect.value.set(0,.14,0,.8),u.uniforms.expression.value.set(0,0,0,0),I1(a,n,t,0),a.material.uniforms.strength.value=.62,a.position.copy(m.p),a.position.y+=.01,a.rotation.y=l}function Ha(n,t,a,u,m,g,c,e){var mo,C0,ct,Ut,yn,vo,go;const{id:o,mesh:v,mat:f,rig:x,shadow:h,shape:r}=n;if(!o&&!t){v.visible=h.visible=!1;return}v.visible=h.visible=!0;const y=n.extra,b=!o;y&&(u+=y.route.offset);const l=u+o*3.736,s=y?y.pose.activity==="dance"&&y.pose.focus>.35:m>.5&&(o===3||o===4||o===39||o===40);if(b){const ve=(mo=v.geometry)==null?void 0:mo.userData.wardrobe;ve&&v.geometry.setDrawRange(...t.daily?t.daily.kind==="eat"?ve.eat:ve.rest:ve.street)}if(b&&t.daily)return Ti(n,t,m,s0,g0,I1);if(b&&t.bike)return n.lastFootPos=null,Ms(n,t,a,m);b&&(v.rotation.x=0,v.rotation.z=0);const i=b?null:(y==null?void 0:y.pose)||vn(o,u,m);if(i&&((ct=(C0=t==null?void 0:t.daily)==null?void 0:C0.foreground)!=null&&ct.call(C0,i.x,i.y||0,i.z))){v.visible=h.visible=!1;return}const p=i==null?void 0:i.seat,d=o===19,w=o===33,z=o>=60&&o<=63,M=o>=60&&o<=73&&(!z||m>.5),A=((Ut=n.wear)==null?void 0:Ut.ease)??0,I=y?i.course??.672:Yi(u,o),O=ve=>Re(ve)**2*(3-2*Re(ve)),U=y?i.activity==="eat"?i.focus:0:1,k=M?O((U-.58)/.31)*O((I-.482)/.064)*O((.866-I)/.079):0,j=(t==null?void 0:t.p)||((yn=f.uniforms.eye)==null?void 0:yn.value),F=j&&i?Math.hypot(j.x-i.x,j.y-(i.y||0),j.z-i.z):0;if(!b){const ve=((vo=f.uniforms.figureScale)==null?void 0:vo.value)??1,je=y?Math.max(3.3,3.7*ve):6.75*ve,zt=F>(n.low?je:je*(y?4.6/3.7:8.5/6.75))&&(!!y||(t==null?void 0:t.talking)!==o);if(zt!==n.low){const lt=n.geometry(zt);lt&&(v.geometry=lt,n.low=zt)}}if(!b&&(t!=null&&t.p)&&t.talking!==o&&(F>32||g&&F>3.2&&!Co(g,i.x,(i.y??0)+.9,i.z,c)||g&&F>4&&(e!=null&&e(n,i,c)))){v.visible=h.visible=!1;return}const B=b?t.foot||0:(i==null?void 0:i.step)||0,C=Re(b?t.gait||0:((i==null?void 0:i.speed)||0)/1.04),T=b&&t.hop||0,N=t==null?void 0:t.voice,V=!y&&(N==null?void 0:N.speaker)===o,_=y?y.talking:V||(t==null?void 0:t.talking)===o,Y=Re(u-(n.last??u),0,.12);n.last=u,n.attention=(n.attention||0)+((_?1:0)-(n.attention||0))*(1-Math.exp(-Y*7));const S=Dc(o,u,y?1-i.focus:n.attention,n,Y);M&&(n.response=(n.response||0)+(n.attention-(n.response||0))*(1-Math.exp(-Y*3.91)));const D=M?Zi(I,U,n.response):null,$=(D==null?void 0:D.lift)||0,G=y?_||i.chat?1:k:S!=null&&S.chat?1:k,{x:W=0,y:Z=0,z:P=0,yaw:R=0}=i||{},H=Re(b?(t.speed-2)/2:(i.speed-1.65)/1.28),K=b?Re((1.57-(t.eye??1.57))/.504):0,te=b?t.p:me(W,Z,P),q=n.lastFootPos?Math.hypot(te.x-n.lastFootPos.x,te.z-n.lastFootPos.z):0,L=B-(n.lastStep??B),X=b&&a&&t.v&&Math.hypot(t.v.x,t.v.z)>.13?Math.atan2(-t.v.x,-t.v.z):null;if(!b||!a||!n.lastFootPos||q>1.8||L<0)v.rotation.y=b?X??t.yaw:R;else if(X!==null){const ve=X-v.rotation.y;v.rotation.y+=Math.atan2(ce(ve),ye(ve))*(1-Math.exp(-Y*24))}const E=L>1e-4&&L<1.7&&q<1.9?q/L:0;n.lastStep=B,(n.lastFootPos??(n.lastFootPos=me())).copy(te),v.position.copy(te);const Q=v.rotation.y,ie=ye(Q),oe=ce(Q),ne=B*Ze;if(b&&!a){const ve=.281+.065*Re(-t.pitch);v.position.x+=ve*oe,v.position.z+=ve*ie}const J=ce(l*1.61),ae=p||d?0:(1-C)*(.011*ce(l*.84)+.008*ye(o*4.56)),re=s?.058*ce(6.702*l):p&&M?.006*ce(.86*l)*(1-.42*$):ae-.026*C*ce(ne),se=p||d?0:ae*.97+.038*ce(ne)*C,ee=s?-.028+.026*ye(13.404*l):-C*(.044+.034*ye(ne*2)+H*(.002+.029*ce(2*ne-.17)-.016*ye(ne*2))),ue=p?.025:d?0:K*.132+.014*(1-C),he=me(d?0:re,d?.643:p?p/v.scale.y+.094:r.pelvis-.317*K+ee,ue),we=d?.815+.007*ce(1.68*l):p?(M?-.064-.028*D.focus-.082*$:-.166)-((S==null?void 0:S.lean)||0)+.014*ce(1.62*l):-.026-((S==null?void 0:S.lean)||0)-.24*H-.46*K-.009*J-(o===1?.391:z&&!M?.386:o===27?.184:w?.096:M?.043*D.focus+.094*$:0),Pe=t&&!b?t.p.clone().sub(v.position):null,xe=Pe?Re((4.4-Pe.length())/2.7):0,Le=xe?Math.atan2(-Pe.x,-Pe.z)-Q:0,Oe=Math.atan2(ce(Le),ye(Le)),He=(M?1-D.focus:1-((S==null?void 0:S.sipFocus)||0))*Math.max(n.attention,(y?.13+.34*(1-i.focus):o===1?.13:S?.12:1)*xe*Re((2.52-Math.abs(Oe))/.79)),Zt=Pe?Math.atan2(Pe.y+(t.eye||1.57)-(he.y+.64)*v.scale.y,Math.hypot(Pe.x,Pe.z)):0,Mt=((S==null?void 0:S.turn)||0)+.038*ce(1.7*l)+(.14+.06*H)*C*ye(ne)+(s?.24*ce(4*l):0)+He*Re(Oe*.38,-.48,.48),Ue=o===20&&ce(l*1.46)>.18||_&&!N?1:G,et=V?N.open:(Ue?Re(.37+.28*ce(29*l)+.29*ce(15.8*l)+.18*ye(43*l))*Ue:0)+(M?D.lip*(1-Ue):0),r0=((S==null?void 0:S.smile)||0)+.37*G+n.attention*.45*(1-G)+(M?.2:.064)*ye(l*2.23),Cn=(.45+.48*ye(8.35*l))*(_?1:G)+.115*ce(l*3.16)*(_?0:1-G),Kt=o===1||w||M?0:(S==null?void 0:S.cupArm)!=null?.28:S?.77:p?.32+.26*ce(14.6*u+o):.22+.084*ce(1.8*l)+.2*C+.45*H;f.uniforms.affect.value.set(r0,Cn,M?1:0,Kt);const Q0=(u+o*.658)%(3.14+o%5*.36+A),Un=O(Q0/.077)*(1-O((Q0-.102)/.138));f.uniforms.expression.value.set(et,Un,.12*Math.tanh(ce(l*1.87)*6)+.05*ce(l*4.2)-He*Re(Oe*.52,-.7,.7),Re(Zt,-.6,.6)*He),s0(x[0],he,0,d?0:-Mt*.67,se),s0(x[1],he,we,d?-.13:Mt,-se*.61),d||x[1].scale(me(1,1+.0033*J,1+.009*J));const xn=me(0,d||t!=null&&t.strike?.54:r.chin,d?0:-.009).applyMatrix4(x[1]),ho=n.attention*.073*ce(7.3*l)+.023*ce(l*1.93)+.058*G*ye(7*l)+(M?(-.346*D.focus+.171*$)*(1-G):0),_o=d?.29+ho*.47:b?Re(t.pitch,-.64,.51)*.52:(S?S.pitch:o===1?-.663:z&&!M?-.53:o===5||w||o===27?-.32:p?-.185:-.07)*(1-He)+He*Re(Zt,-.43,.44)+ho;s0(x[2],xn,_o,(d?-.486:S?S.yaw:M?(.168+.045*ce(l))*(1-$)*D.focus+(.21+(o%2?-.47:.07)+.149*ce(l))*(1-D.focus):.193*ce(l*.71)+Mt*.63)*(1-He)+He*Re(Oe,-1.41,1.41),-re*.74+.025*ce(.87*l)),d||x[2].scale(r.headScale??me(r.head,r.head,r.head));const Ct=M?Ki(D,o,l,A,he,x[2],!y&&o>=70):null;if(Ct){const{mid:ve,endPoint:je,open:zt,portion:lt}=Ct;f.uniforms.pinch.value.set(ve.x,ve.y,ve.z,-zt),f.uniforms.strand.value.set(je.x,je.y,je.z,lt);const vt=f.uniforms.expression.value,Jt=Ct.bowl.clone().lerp(Ct.target,.72-.41*$);Jt.applyMatrix4(ws().copy(x[2]).invert()).sub(me(0,.104,-.078));const e0=D.focus*(1-.41*n.attention),Et=Math.max(.168,-Jt.z);vt.z=vt.z*(1-e0)+e0*Re(Jt.x*1.7/Et,-.75,.75),vt.w=vt.w*(1-e0)+e0*Re(Jt.y*1.63/Et,-.99,.56);const tn=O((I-.219)/.043)*O((.333-I)/.028);vt.y+=.18*tn*D.ready*(1-vt.y)}const Qt=t==null?void 0:t.v,J0=b&&Qt?Math.max(.01,Math.hypot(Qt.x,Qt.z)):1,en=b&&Qt?(Qt.x*ie-Qt.z*oe)/J0:0,B0=b&&Qt?(Qt.x*oe+Qt.z*ie)/J0:-1,y0=b&&t.onStairs;for(let ve=0;ve<2;ve++){const je=ve*2-1,zt=ve*3,lt=3+zt,vt=me(r.hip*je,0,0).applyMatrix4(x[0]),Jt=y0?.4+.17*H:b?.86+.45*H-.33*K:.74666667,e0=Re(E||Jt,.27,1.34),{lead:Et,roll:tn,raise:Wo}=Ii(B,je,C,H,e0,y0,K),Xo=r.stance*(1-.41*C)+.04*K,En=(.023+.011*ce(3.7*o))*je*(1-C),Ft=me(je*(p?.131:Xo)+en*Et/v.scale.x,.091,p?-.392+je*.043:B0*Et/v.scale.z+En-.039*K);if(d&&Ft.set(.113*je,.635,-.809),p&&M&&Ft.set(je*(o===73?.164:.12),.091,-.321-je*(o===72?-.043:.043)),o>=102&&!y&&(o===103?Ft.set(je*.107,.206+.04*ce(u*4.2+je),-.327+.081*ye(u*4.2+je)):Ft.set(je*.209,.091,-.157-.043*je)),y0){const Qe=t.p.z-oe*Ft.x+ie*Ft.z;Ft.y+=(t.homeStairs?Re(Math.ceil((Qe-15.25)*4),0,20):Re(Math.ceil((-1.9-Qe)*3.75),0,30))*.16-t.p.y+T}Ft.y+=Wo+T*(ve?.44:.17);const On=Wt(vt,Ft,me(je*(.101+.19*K+(p?M?o===73?.057:.025:.16:0)),0,-1),r.thigh,r.shin);g0(x[lt],vt,On,yt.thigh),g0(x[lt+1],On,Ft,yt.shin),s0(x[lt+2],Ft,d?1.18:tn,-(.115-.066*C)*je,0);const wn=je*ye(ne+.12)*C,ft=me(je*r.shoulder,r.clavicle+.008*wn+.007*H+.004*J,-.007-.022*wn).applyMatrix4(x[1]);if(w&&ve===1){oc(n,ft,u);continue}if((S==null?void 0:S.cupArm)===ve){Z2(n,ft,ve,S);continue}let Ve=-.082+wn*(.37+.31*H)-.13*H,Ge=.224+.101*C+1.04*H+.09*wn+.64*K;if((p||o===5)&&(Ve=.28,Ge=1.41+.118*ce(l*2.86+ve)),s&&(Ve=(o===3?.52:1.18)+.35*ce(l*6.702+ve*3.14),Ge=1.38+.37*ce(l*6.702+ve)),y&&!S&&!M&&i.activity==="chat"&&ve===(A>0?1:0)){const Qe=i.focus*(.53+.46*ce(l*2.7+A));Ve+=.51*Qe,Ge+=.95*Qe}o===21&&(Ve=-.63,Ge=.34),o===22&&(Ve=.42,Ge=.97),o===27&&(Ve=.584+.18*ce(3.61*u+ve),Ge=.847),o===26&&ve===1&&(Ve=.461,Ge=1.104+.11*ce(u)),o===7&&ve===1&&(Ve=.506,Ge=1.575),(o===20||o===24||o===28)&&ve===1&&(Ve=.416,Ge=1.49),(o===41||o===43)&&(Ve=.41+.07*ce(l*3.17+ve),Ge=1.11+.083*ye(13.4*l+ve)),o===42&&(Ve=.44,Ge=ve?1.21+.093*ce(l*2.86):1.54),o===34&&(Ve=.63+.29*ce(u*3+ve),Ge=.97),o>=35&&o<=38&&ve===1&&(Ve=.256,Ge=1.45+.16*ye(u*3+o)),o===23&&ve===1&&(Ve=.31,Ge=ce(.91*u)>.53?2.56:1.48),ve===0&&!d&&o!==21&&(Ve+=n.attention*(.39+.21*ce(4.8*l)-Ve),Ge+=n.attention*(1.18+.27*ye(5.6*l)-Ge)),Ve+=.032*ce(1.28*l+ve)+.41*K;const w0=(b?.059:.05)+.017*H+.026*K+.007*ye(l*1.2+ve),bo=p?.074:.005+.028*C+.042*H,U0=Math.sqrt(r.upper**2-w0**2),nn=Math.sqrt(r.fore**2-bo**2),gt=ft.clone().add(me(je*w0,-U0*ye(Ve),-U0*ce(Ve))),nt=gt.clone().add(me(-je*bo,-nn*ye(Ge+Ve),-nn*ce(Ge+Ve)));let Tt=Ve+Ge*.86;if(o===23&&ve===1&&ce(.91*u)>.53&&(gt.set(.247,.904,-.062),nt.copy(xn).add(me(.116,.013,-.018)),Tt=2.91),d&&(gt.set(je*.224,.79,.14),nt.set(je*.18,.859+.006*ce(l*1.53),-.095),Tt=1.62),o===21&&(gt.set(je*.163,.981,.166),nt.set(je*.043,.824,.174),Tt=.21),p&&!(o===7&&ve===1)&&o!==24&&o!==28&&o!==20&&o!==23&&(!_||ve)){const Qe=.008*ce(l*28+2.82*ve)*Re(.5+.9*ce(l*2.1));nt.set(je*.116,(o<=12?.838:.818)/v.scale.y+Qe,-.406),gt.copy(Wt(ft,nt,me(je*.37,-1,.61),r.upper,r.fore)),Tt=1.501}if(o===1){const Qe=u*1.83,Nt=(1-ye(Qe))*.5,E0=n.attention,Rt=Nt**3,Hn=.5+.5*ce(Qe*2),kn=ve?me(15.284+.032*Rt,.979+.058*Rt+.006*Hn+.052*E0,-3.142+.014*Rt):me(15.29+.003*Hn,1.003+.008*Rt,-3.028+.007*Rt);kn.sub(v.position).applyAxisAngle(me(0,1,0),-Q).divide(v.scale),Tt=0,nt.copy(kn).sub(ve?me(-.095,-.125,-.134):me(.029,-.087,-.108)),gt.copy(Wt(ft,nt,me(je*.71,-1,.35),r.upper,r.fore))}if(M||z){if(Tt=0,M)nt.copy(ve?Ct.wrist:Ct.cradle);else{const Qe=.5+.5*ce(l*1.24),Nt=l*3.8,E0=me(-.113,(1.099+.038*Qe)/v.scale.y,-.506/v.scale.z+.048*Qe);nt.copy(E0),ve&&nt.add(me(.201+.031*ce(Nt),.059+.017*(1-ye(2*Nt)),-.043+.024*ye(Nt))),Tt=0}gt.copy(Wt(ft,nt,M?me(je*(ve?1.02:.91),-1,ve?-.18:.22):me(je*.89,-1,.61),r.upper,r.fore))}if(b&&t.strike&&ve===1){const Qe=t.swing,Nt=me(12.552,.884-.016*Qe,-3.168+.028*Qe);Tt=1.11,Nt.sub(v.position).applyAxisAngle(me(0,1,0),-Q).divide(v.scale),nt.copy(Nt).sub(me(-.015,-.122,-.025).applyEuler(new x0(Tt,-.16,0))),gt.copy(Wt(ft,nt,me(.75,-1,.4),r.upper,r.fore))}S&&(Tt=Vc(n,u,ve,S,xn,ft,gt,nt,Tt)),g0(x[9+zt],ft,gt,.283),g0(x[10+zt],gt,nt,.24);const k0=S||o===1||M||z;if(M){const Qe=gt.clone().sub(ft).normalize(),Nt=nt.clone().sub(gt),E0=Oo().setFromUnitVectors(Qe,Nt.clone().normalize());E0.multiply(Oo().setFromUnitVectors(Go,Qe)),x[10+zt].makeRotationFromQuaternion(E0).scale(me(1,Nt.length()/.24,1)).setPosition(gt),x[11+zt].makeRotationFromQuaternion(ve?Ct.right:Ct.left).setPosition(ve?Ct.grip:Ct.bowl)}else s0(x[11+zt],nt,Tt,k0?0:-je*(.16+.31*H),k0||p||d?0:je*(.032-.18*H))}b&&((go=t==null?void 0:t.doors)!=null&&go.reach)&&rc(n,t,a,g0),f.uniforms.firstPerson.value=b&&!a?1:0,f.uniforms.afterDark.value=Number(m)||0,I1(h,v,x,T),h.visible=!d,h.position.copy(v.position),h.position.y+=.014-T,h.rotation.y=v.rotation.y,h.material.uniforms.strength.value=.66-T,y0&&(h.position.y=Math.ceil((t.p.y-T)/.16)*.16+.013)}function Yc(n,t={},a=Xc,u=!1,m=[]){const g=[];function c(T,N,V){var Y;const _=(Y=t.eye)==null?void 0:Y.value;return!_||!xa(m,_,N.x,N.y??0,N.z)?!1:V===null||xa(m,_,N.x,N.y??0,N.z,V)?!0:(g.push(T),!1)}const e=new jt;e.name="Shift workers",n.add(e);const o=new $0(1.24,1.68).rotateX(-Ze/2),v=qi(e),f=[0,1,2,3,4,5,6,7,8,7,3,4,8,5,4,7,2,1,8,8,7,7,7,6,6,7,7,7,7,7,2,8,6,8,7,6,3,4,5,7,2,6,7,4,2,7,8,7,4,3,8,5,6,7,2,7,8,2,6,7,6,7,4,5,2,7,4,3,6,7,8,5,6,3,2,7,6,3,4,5,6,7,4,2,7,8],x=new Map;function h(T,N,V,_=!1){const Y=Oa(T,N,V,_);if(u){Y.userData.recipe=[T,N,V,_];for(const S of[Y.index,...Object.values(Y.attributes)])S.onUpload(function(){this.array=null})}return Y}let r=1/0;const y=new Set,b={value:null},l={value:0};typeof document<"u"&&new ns().load("./cover/hem.webp",T=>{T.colorSpace=V1,T.flipY=!1,T.anisotropy=8,b.value=T,l.value=1});function s(T,N,V){const _=(V==null?void 0:V.route.seed)||N,Y={102:8,103:6,104:7,105:8,86:4,87:2,88:7,89:6,90:8,91:7,92:2,93:5,94:8,95:7,96:6}[N]??f[N]??(N%2?7:6),S=Y%2===1||N===55,D=V?Mc(_,mn.get(N),V.riding,S):null,$=Array.from({length:15},ws),[G,W,Z]=Do[N]||_1[Y],P=new it((D==null?void 0:D.dye)??"#"+G),R=new it((D==null?void 0:D.denim)??"#"+W),H=new it((D==null?void 0:D.edge)??"#"+Z);if(!V&&N>=9&&!Do[N]){const ue=new it(.96+.65*ye(N*1.31),1+.59*ce(2.31*N),1+.64*ye(5.21*N));P.multiply(ue),R.multiply(ue)}const K=N===0?me(1,1,1):Ea[N]?me(...Ea[N]):me(.974+.059*ce(N*2.71),.996+.077*ce(N*2.13),.962+.068*ye(N*1.125));D&&!V.riding&&K.set(D.chest,D.waist,D.limbs);const te=.88+.132*ye(_*1.95),q=me(te,te*(.934+.075*ce(3.67*N)),te*(.876+.09*ye(1.431*N)));D&&q.set(1,.97-.106*D.warmth,.936-.218*D.warmth).multiplyScalar(D.tan);const L=(D==null?void 0:D.pattern)??(N===33?24:N===19||N===31?18:N>=60&&N<=79?[0,3,4,0,1,0,17,0,2,-14,0,3,1,0,0,0,3,0,4,1][N-60]:0),X=D?+D.elder:+[19,21,27,31,105].includes(N),E=[1,21,25,26,27,29,34].includes(N)?.71:0,Q=N>=60&&N<=73,ie=new wt({glslVersion:gn,defines:{...Q?{DINER:1}:{},...t.lightTiles?{LIGHT_CELLS:1}:{}},uniforms:{...t,castSkin:b,plateLoaded:l,reliefPlate:{value:pc()},...Q?{pinch:{value:new _t},strand:{value:new _t}}:{},plateIndex:{value:(D==null?void 0:D.portrait)??xs(N,!S)},fit:{value:K},complexion:{value:q},character:{value:new _t(X,L,E,D?1+D.ease:0)},expression:{value:new _t},affect:{value:new _t},outfit:{value:P},denim:{value:R},edging:{value:H},rig:{value:$},firstPerson:{value:0},helmetOn:{value:0},afterDark:{value:0}},vertexShader:Wc,fragmentShader:a+`
`+$c}),oe=N>=60&&N<=73?"meal":N>=74&&N<=82?"street":N>=83?"trade":"model",ne=Do[N]||N===7?"character"+N:oe+Y+(vn(N).seat?"seat":"stand")+(ks.has(N)?"short":"long")+(mn.has(N)?":"+mn.get(N):"");function J(ue){const we=(ue&&Q&&N>=64&&Y!==2?ne.replace("seat","stand"):ne)+(V!=null&&V.riding?"Ride":"")+(ue?"Low":"High");if(!x.has(we)){if(!ue&&N!==0){if(!r)return null;r--}const Pe=h(Y,N,ue,!!(V!=null&&V.riding));Pe.userData.lastSeen=0,x.set(we,Pe)}return x.get(we)}const ae=new De(J(N!==0),ie);ae.name=T,e.add(ae);const re=(V==null?void 0:V.route.height)??vn(N).height,se=ji(N,S,K,re);se.headScale=me((D==null?void 0:D.faceWidth)??1,(D==null?void 0:D.faceHeight)??1,1).multiplyScalar(se.head),ae.scale.set(se.width,re,se.depth),ie.uniforms.contour={value:me(se.rib,se.pelvic,S?1:0)};const ee=new De(o,new wt({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.66},left:{value:me()},right:{value:me()}},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float strength;uniform vec3 left,right;
    float contact(vec3 foot){
      vec2 d=(p-foot.xy)*vec2(14.,7.);
      return foot.z*exp(-dot(d,d));
    }
    void main(){
      float a=.37*exp(-dot(p,p)*17.)+.86*(contact(left)+contact(right));
      gl_FragColor=vec4(.003,.004,.006,strength*min(1.,a));
    }`}));return e.add(ee),{id:N,mesh:ae,mat:ie,rig:$,shadow:ee,fit:K,geometry:J,low:N!==0,male:S,shape:se,extra:V,wear:D}}const i=is.map(([T],N)=>s(T,N)),p=bc(),d=[],w=[],z=[];let M;function A(T,N,V){var Y;if(T!=null&&T.bike&&!M){const S=Oa(0,0,!1,!0),D=S.attributes.position.count;S.setAttribute("paintId",new Vn(new Uint8Array(D),1)),S.setAttribute("uv",new kt(new Float32Array(D*2),2)),M=new De(S,i[0].mat),M.name="Lan · Mũ bảo hiểm",i[0].mesh.add(M)}M&&(M.visible=!!(T!=null&&T.bike)),i[0].mat.uniforms.helmetOn.value=T!=null&&T.bike?1:0;const _=(Y=T==null?void 0:T.bike)==null?void 0:Y.traffic;for(const S of z)S&&(S.mesh.visible=S.shadow.visible=!1);if(_){for(const S of _)if(S.visible){if(V&&!Co(V,S.x,S.y+.82,S.z,null))continue;const D=S.style;let $=z[D];if(!$){const G={riding:!0,route:{seed:40+D,height:1}};$=z[D]=s("Skyway · Giao hàng",[18,17,40,39][D%4],G),$.passenger={p:me(),bike:S},$.shadow.visible=!1}$.mesh.visible=!0,$.passenger.bike=S,$.passenger.p.set(S.x,S.y,S.z),Ms($,$.passenger,!0,N)}}}function I(T,N,V,_,Y){var $,G;const S=p.sample(T,N,V);for(const W of d)W.actor.low||w.push(W),W.actor.mesh.visible=W.actor.shadow.visible=W.drawn=!1;d.length=0;const D=zc(S,($=T==null?void 0:T.p)==null?void 0:$.y,((G=t.quality)==null?void 0:G.value)===0);for(const W of S){if(d.length>=D)break;const Z=W.pose;if(_&&W.d>5&&!Co(_,Z.x,Z.y+.87,Z.z,Y))continue;const P=W.actor??(W.actor=s(W.route.name,W.route.id,W));_&&W.d>4&&(T==null?void 0:T.talking)!==P.id&&c(P,Z,Y)?P.mesh.visible=P.shadow.visible=!1:Ha(P,T,!1,N,V,null),W.drawn=!0,d.push(W),P.low||(y.add(P.mesh.geometry),P.mesh.geometry.userData.lastSeen=N)}for(const W of w)if(!W.drawn){const Z=W.actor;Z.mesh.geometry=Z.geometry(!0),Z.low=!0,Z.lastFootPos=null}w.length=0}const O=Lc(e,i[1].mat);typeof document<"u"&&_c(i[0]).catch(T=>console.warn("Using base player mesh",T));function U(T,N,V,_,Y,S=null){g.length=0,r=u&&Y?1:1/0,O(T,V),v(T,V),y.clear();for(const D of i)Ha(D,T,N,V,_,Y,S,c),D.low||(y.add(D.mesh.geometry),D.mesh.geometry.userData.lastSeen=V);I(T,V,_,Y,S),A(T,_,Y);for(const[D,$]of x)D.endsWith("High")&&!y.has($)&&Math.abs(V-$.userData.lastSeen)>4&&(x.delete(D),$.dispose())}const k=r2(m);U.eyeFocus=(T,N,V,_,Y)=>k(T,i,d,N,V,_,Y);const j=[];let F=0,B=!1;function C(T,N,V){if(T.low||!T.mesh.visible||T.id===V)return;const _=T.mesh.position;if((_.x-N.x)**2+(_.z-N.z)**2<2.35**2)return;const Y=T.geometry(!0);Y&&Y!==T.mesh.geometry&&(j.push(T.mesh,T.mesh.geometry),T.mesh.geometry=Y)}return U.beforeMirror=(T,N,V)=>{const _=i[0].mat.uniforms.firstPerson;if(F=_.value,_.value=0,B=!0,V&&u){for(let Y=1;Y<i.length;Y++)C(i[Y],T,N);for(const Y of d)C(Y.actor,T,N)}},U.afterMirror=()=>{if(B){for(let T=0;T<j.length;T+=2)j[T].geometry=j[T+1];j.length=0,i[0].mat.uniforms.firstPerson.value=F,B=!1}for(let T=0;T<g.length;T++){const N=g[T];N.mesh.visible=N.shadow.visible=!1}},U.restore=()=>{if(!u)return;const T=new Map;for(const[N,V]of x){if(V.index.array)continue;const _=h(...V.userData.recipe);_.userData.lastSeen=V.userData.lastSeen,T.set(V,_),x.set(N,_)}for(const{mesh:N}of i)N.geometry=T.get(N.geometry)??N.geometry;for(const N of z)N&&(N.mesh.geometry=T.get(N.mesh.geometry)??N.mesh.geometry);for(const N of p.crowd)if(N.actor){const{mesh:V}=N.actor;V.geometry=T.get(V.geometry)??V.geometry}},U}const Ga=`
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
`;function zs(n){return n.minFilter=n.magFilter=fo,n.generateMipmaps=!1,n.needsUpdate=!0,{value:n}}const Zc="./",Kc="?b=d72fab12b8ae";async function lo(n,t="auto"){const a=await fetch(Zc+n+Kc,{priority:t});if(!a.ok)throw Error(n+" HTTP "+a.status);return a}function W1(n){if(n.version!==1||!Number.isInteger(n.size)||n.size<1||n.grid.length!==3||!n.grid.every(t=>Number.isInteger(t)&&t>0)||!(n.step>0))throw Error("Wrong GI format")}async function L1(n){const t=await(await lo(n+"bake.json")).json();W1(t);const[a,u,m]=await Promise.all(["lit","shed","sh"].map(async g=>new Uint8Array(await(await lo(n+g+".bin")).arrayBuffer())));return{meta:t,lit:a,off:u,volume:m}}async function Qc(n,t){if(!globalThis.DecompressionStream)return L1(n);try{const u=(await lo("fast/"+t+".pack")).body.pipeThrough(new DecompressionStream("gzip")),m=new Uint8Array(await new Response(u).arrayBuffer()),g=m.indexOf(10);if(g<1||g>4096)throw Error("Missing bake header");const c=JSON.parse(new TextDecoder().decode(m.subarray(0,g)));W1(c);const e=g+1,o=c.size*c.size*4;if(m.length!==e+o*2+c.grid.reduce((v,f)=>v*f,24))throw Error("Invalid bake length");return{meta:c,lit:m.subarray(e,e+o),off:m.subarray(e+o,e+o*2),volume:m.subarray(e+o*2)}}catch(a){return console.warn("Retrying from original lightmaps.",a.message),L1(n)}}function Ps(n,t){const[a,u,m]=n.grid;if(t.length!==a*u*m*24)throw Error("Wrong probe count");const g=a*u*4,c=new Uint8Array(g),e=new Uint8Array(m*6),o=v=>v%6*m+Math.floor(v/6);for(let v=0;v<e.length;v++){if(e[v]||o(v)===v)continue;c.set(t.subarray(v*g,(v+1)*g));let f=v;for(;;){const x=o(f);if(e[f]=1,x===v)break;t.copyWithin(f*g,x*g,(x+1)*g),f=x}t.set(c,f*g)}return zs(new ni(t,a,u*6,m))}function Jc({meta:n,lit:t,off:a,volume:u}){const{size:m}=n;if(t.length!==m*m*4||a.length!==t.length)throw Error("Wrong lightmap size");const g=c=>zs(new po(c,m,m,Ya,q1));return{fcLightmapLit:g(t),fcLightmapShed:g(a),fcProbeVolume:Ps(n,u),fcProbeOrigin:{value:new de(...n.origin)},fcProbeSize:{value:new de(...n.grid)},fcProbeStep:{value:n.step}}}function el(){let t=(u=>u.replace(/fc[A-Z]\w*/g,m=>"d"+m).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(Ga)+Ga.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const a={};for(const u of["","d"])for(const m of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])a[u+"fc"+m]={value:null};return{glsl:t,uniforms:a}}async function Ss(n=!1,t=()=>{}){const a=await Promise.all(["day","night"].map(async(g,c)=>{const e=c?"gi/night/":"gi/",o=await(n?L1(e):Qc(e,g)),v=Jc(o);return t(g),{path:e,meta:o.meta,uniforms:v}})),u={...a[0].uniforms,...Object.fromEntries(Object.entries(a[1].uniforms).map(([g,c])=>["d"+g,c]))};async function m(g){const c=a[g],e=c.meta;if(n||e.step<=.625)return;const o=await(await lo(c.path+"bake.json","low")).json();if(W1(o),o.step>=e.step||o.origin.join()!==e.origin.join()||o.grid.some((h,r)=>(h-1)*o.step!==(e.grid[r]-1)*e.step))return;const v=await(await lo(c.path+"sh.bin","low")).arrayBuffer(),f=Ps(o,new Uint8Array(v));return{prefix:g?"d":"",t:f.value,meta:o}}return{uniforms:u,meta:a[0].meta,refine:m}}function F1(n,t,a){const u=new Za(n,t,t,a);return u.wrapS=u.wrapT=C1,u.magFilter=fo,u.minFilter=U1,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,{value:u}}function tl(n,t,a,u,m,g,c,e){const o=u-1,v=u*4,f=m*u/(510*g);let x=c*v;for(let h=c;h<e;h++){const r=h*v,y=(h-1&o)*v,b=(h+1&o)*v;for(let l=0;l<u;l++){const s=l*4+1,i=r+s,p=n[i];t[x++]=2*n[i-1]-p,t[x++]=2*n[i+1]-p,t[x++]=p;const d=(n[r+(l-1&o)*4+1]-n[r+(l+1&o)*4+1])*f,w=(n[y+s]-n[b+s])*f,z=127.5/Math.sqrt(1+d*d+w*w);a[x]=128+d*z,t[x++]=Math.trunc(128+w*z)}}}async function As(n){if(typeof createImageBitmap!="function")return n;const t=await fetch(n);if(!t.ok)throw Error("Unable to load "+n);return t.blob()}async function js(n){if(typeof n!="string")return createImageBitmap(n);const t=new Image;return t.src=n,await t.decode(),t}function Ts(n){n.close?n.close():n.removeAttribute("src")}async function N1(n=()=>{}){const t=document.createElement("canvas");try{const m=["alb","nrm","arh"],g=await Promise.all(m.map(v=>As("./fast/"+v+".webp"))),c=new Uint8Array(13*512*512*4),e=new Uint8Array(c.length);t.width=t.height=512;const o=t.getContext("2d",{willReadFrequently:!0});for(const[v,f]of m.entries()){const x=await js(g[v]);try{if(x.width!==2048||x.height!==2048)throw Error("Material sheet size");for(let h=0;h<13;h++){o.drawImage(x,h%4*512,(h>>2)*512,512,512,0,0,512,512);const r=o.getImageData(0,0,512,512).data,y=h*512*512*4;if(v===1)for(let b=0;b<r.length;b+=4)c[y+b+3]=r[b],e[y+b+3]=r[b+1];else nl(v===0?c:e,r,y)}}finally{Ts(x)}n(f)}return{albedo:F1(c,512,13),packedMap:F1(e,512,13)}}catch(a){console.warn("Retrying with separate materials.",a.message);const u=await X1(512);for(const m of["alb","nrm","arh"])n(m);return u}finally{t.width=t.height=0}}function nl(n,t,a){for(let u=0;u<t.length;u+=4)n[a+u]=t[u],n[a+u+1]=t[u+1],n[a+u+2]=t[u+2]}const _a=n=>new Uint8Array(n.buffer,n.byteOffset,n.byteLength);async function X1(n,t,a){const u=await(await fetch("./textures/sets.json")).json(),m=!!(t&&(a!=null&&a.copyTextureToTexture)),g=document.createElement("canvas");g.width=g.height=n;const c=g.getContext("2d",{willReadFrequently:!0});async function e(b){const l=await js(await As(b));try{if(n===2048&&(l.width!==n||l.height!==n))throw Error("Invalid Ultra resolution: "+b);return c.drawImage(l,0,0,n,n),c.getImageData(0,0,n,n).data}finally{Ts(l)}}const o=m?new po(null,n,n):null,v=new de,f=u.length,x=n*n*4,h=()=>F1(m?null:new Uint8Array(x*f),n,f),r={packedMap:h(),albedo:h()};async function y(b,l,s){if(!m){b.image.data.set(l,s*x);return}await t(),o.image.data=_a(l),b.generateMipmaps=s===f-1,a.copyTextureToTexture(o,b,null,v.set(0,0,s)),o.image.data=null}try{if(m)for(const{value:s}of Object.values(r))s.source.dataReady=!1,await t(s);const b=n===2048,l=b?new Uint8ClampedArray(x):null;for(const[s,[i,,,p,d]]of u.entries()){const w=(b?"./hi/":"./textures/")+i+"-",z=b?["alb","relief"]:["alb","arh","nrm"],M=await Promise.allSettled(z.map(U=>e(w+U+".webp"))),A=M.find(U=>U.status==="rejected");if(A)throw A.reason;const I=_a(M[0].value),O=M[1].value;if(b){let U=performance.now();for(let k=0;k<n;k+=128)tl(O,l,I,n,p,d,k,k+128),m&&performance.now()-U>5&&(await t(),U=performance.now())}else{const U=M[2].value;for(let k=0;k<x;k+=4)I[k+3]=U[k],O[k+3]=U[k+1]}await y(r.packedMap.value,b?l:O,s),await y(r.albedo.value,I,s)}if(t&&!m)for(const{value:s}of Object.values(r))await t(s);return r}catch(b){for(const{value:l}of Object.values(r))l.dispose();throw b}finally{o&&(o.image.data=null,o.dispose()),g.width=g.height=0}}const v1=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,Wa=`const float INV_PI=.318309886;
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
`,Xa=`in vec4 tint,params;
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
`,$a=`in vec4 pigments,props; in vec3 wp,wn;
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
`,ol=`// One short secondary ray per visible point, using the main camera depth.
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
`,al=`in vec2 vUv;out vec4 color;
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
`,sl=`// Powered glass, its spill and the image in standing water share one drive.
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
`,il=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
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
`,rl=`in vec2 vUv;out vec4 color;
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
`,fe=n=>({value:n}),h0=(...n)=>new de(...n),In=(n=1,t=1,a=!1,u=!1)=>new Vo(n,t,{depthBuffer:a,depthTexture:a?new R1(n,t,b1):null,type:ii,generateMipmaps:u,minFilter:u?U1:fo}),cl="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",Dt=(n,t,a=cl,u={})=>new wt({glslVersion:gn,vertexShader:a,fragmentShader:t,uniforms:n,depthWrite:!1,depthTest:!1,...u});function ll(n,t){return Promise.all([Ss(n.capture,t),n.capture?X1([512,1024,2048][n.tier]):N1(t)]).catch(a=>({error:a}))}async function bl(n,t,a,u=ll(a),m=()=>{},g=async()=>{}){Ji();const c=new ci({canvas:n,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!c.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const e=new da(64,1,.039,155),o=new Qn,v=new Qn,f=new g1(-1,1,1,-1,0,1),x=new g1(-22.7,22.7,17.025,-17.025,.1,83),h={format:si,type:ai};function r(){if(a.capture)return!1;const le=c.getContext(),pe=new Vo(4,4,{...h,depthBuffer:!1});try{return c.setRenderTarget(pe),le.checkFramebufferStatus(le.FRAMEBUFFER)===le.FRAMEBUFFER_COMPLETE}finally{c.setRenderTarget(null),pe.dispose()}}const y=r();function b(le,pe){const be=In(1,1,le,pe);return y&&Object.assign(be.texture,h),be}const l=b(!0,!0),s=new Ke;let i=0;const p=b(!0,!1),d=b(!0,!0),w=new Vo(1,1,{format:Ka,type:q1,depthTexture:new R1(1,1,b1)}),z=In(),M=b(!1,!0),A=In(64,64,!1,!0);let I=In(),O=In(),U=new Ke,k=!0,j=0,F=!0;const B=el(),C={albedo:fe(null),packedMap:fe(null)};let T=h0(...Di).normalize(),N=new Ke,V=new Ke,_=new Ke;const Y=new Float32Array(16),S={figureScale:fe(1),exportBus:fe(1),contacts:fe(Y),roadLight:fe(null),feed:fe(new no(1,1)),cupSwing:fe(0),...B.uniforms,...C,rain:fe(0),shower:fe(0),rotor:fe(0),night:fe(0),supply:fe(1),time:fe(0),shed:fe(0),heat:fe(0),wet:fe(.78),flicker:fe(1),quality:fe(a.tier),lamp:fe(0),fog:fe(1),eye:fe(e.position),front:fe(h0()),sun:fe(T),sunlight:fe(h0(10.6,7.27,4.02)),shadow:fe(w.depthTexture),lightMatrix:fe(N),lampBounds:fe(null),practical:fe([]),power:fe([]),lights:fe(0),splash:fe(0),mirrorY:fe(.009),lensEye:fe(new _t),mirror:fe(null),reflectOn:fe(0),reflectedView:fe(_),bankMap:fe(null),bankView:fe(s),bankOn:fe(0),worldClip:fe(new Ke),contactWeight:fe(0),clipInv:fe(V),size:fe(new no),zBuffer:fe(p.depthTexture),src:fe(p.texture),vol:fe(z.texture),meter:fe(null),bloom:fe(M.texture),ev:fe(0),previous:fe(U),t:fe(0),speed:fe(0),shutterMix:fe(0),focus:fe(6),edge:fe(1),roll:fe(0),hdr:fe(0),flare:fe(0),sunUV:fe(new no)},D=rr();let $=null,G=null;Object.assign(S,{pathWeight:fe(0),lightField:fe(null),rayRows:fe(D.data)});const W=tr(S);function Z(){return $??($=sr().then(le=>{le&&(G=le.keys,S.lightField.value=en(le.texture))}))}const P=yr(c.capabilities.maxFragmentUniforms),R=v1+Lr+`
`+(P?"#define NEON_STRIPS "+P+`
`:"")+sl+`
`,H=c.capabilities.maxFragmentUniforms>=288,K=(H?`#define TWO_LEVELS
`:"")+R+B.glsl+`
`+cr+`
`;Object.assign(S,{signCount:fe(0),signCenter:fe(null),signPanel:fe(null),signPower:fe(null)}),S.inspection=fe(Array.from({length:5},()=>new de));const te=Dt(S,K+Wa+Uo+w1+$a,Xa,{depthWrite:!0,depthTest:!0,side:b0}),q=Dt(S,`#define SHARD
`+K+Wa+Uo+w1+$a,Xa,{transparent:!0,side:b0,depthTest:!0,forceSinglePass:!0}),L=new De(new At(128,32,16),Dt(S,`in vec3 ray;uniform float night;uniform vec3 sun,sunlight;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 // Same source extinction as the surfaces, haze and flare.
 vec3 disk=sunlight*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c))/10.6;
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night)+disk,1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:ri,depthTest:!0}));L.renderOrder=4,o.add(L);let X=194;const E=()=>(X=Math.imul(1664525,X)+1013904223>>>0)/4294967296,Q=new $t,ie=[];for(let le=0;le<5900;le++)ie.push(E()*21-7.8,E()*8,E()*29-14.5);Q.setAttribute("position",new kt(ie,3));const oe=new Ja(Q,Dt(S,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",v1.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:so}));o.add(oe);const ne=Dt({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:b0,colorWrite:!1}),J=Dt(S,K+ol+`
`+al),ae=new De(new $0(2,2),J);ae.frustumCulled=!1,v.add(ae);function re(le,pe){ae.material=le,c.setRenderTarget(pe),c.render(v,f)}const se=Dt({src:S.src},il),ee=Dt({src:S.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),ue=Dt({avg:fe(A.texture),old:fe(null),dt:fe(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),he=In(1,1,!1,!0);S.softScene=fe(null);const we=Dt(S,ja+`
  in vec2 vUv;uniform sampler2D src,zBuffer;uniform vec4 lensEye;
  uniform mat4 clipInv;out vec4 color;
  void main(){
   color=isolateFar(src,zBuffer,vUv,vec2(clipInv[3].w-clipInv[2].w,2.*clipInv[2].w),lensEye);
  }`),Pe=Dt(S,v1+ja+rl),xe=new da,Le=new ha(h0(0,1,0),-.009),Oe=S.size.value,He=new Qn;for(const le of[te,q,J,se,ee,ue,ne])He.add(new De(ae.geometry,le));const Zt=new Qn;Zt.add(new De(ae.geometry,Pe)),c.setRenderTarget(p);const Mt=c.compileAsync(He,f);c.setRenderTarget(null);const V0=c.compileAsync(Zt,f),Ue=typeof t=="function"?await t():t,et=br(Ue.events);S.roadLight.value=et.data;const r0=fr(o,S),Cn=Sr(o,S,Ue.events),Kt=Cr(Ue),Q0=wr(Ue.labels,P);S.signCenter.value=Q0.centers,S.signPanel.value=Q0.panels,S.signPower.value=Q0.watts,S.practical.value=Kt.positions,S.power.value=Kt.power;const Un=new po(Kt.cells,128,128,oi,b1);Un.needsUpdate=!0,S.lightTiles=fe(Un);let xn=Kt.revision;S.lampBounds.value=Kt.bounds,S.lights.value=Ue.lights.length;const ho=u2(o,te),_o=m2(o,te),Ct=y2(o,te),Qt=v2(o,te);function J0(le){for(const pe of[le.index,...Object.values(le.attributes)])pe==null||pe.onUpload(function(){this.array=null})}function en(le){var pe;return!a.capture&&((pe=le==null?void 0:le.image)!=null&&pe.data)&&(le.onUpdate=be=>{be.image.data=null}),le}const B0=[];for(let[le,pe]of Ue.draws??K0(Ue)){Ue.draws&&J0(pe);let be=new De(pe,le==="glass"?q:te);be.name=le,be.frustumCulled=!!Ue.draws,be.renderOrder=le==="glass"?2:le==="out"?1:0,o.add(be),B0.push(be)}const y0=[["Hẻm 12 · Shop fittings",Tr,16],["05 · Rack hardware",Vr,10],["Hẻm OS · Desktop",Ir,8]].map(([le,pe,be])=>{const Ae=pe();Ue.draws&&J0(Ae);const Me=new De(Ae,te);return Me.name=le,Me.matrixAutoUpdate=!1,o.add(Me),{mesh:Me,build:pe,range:be}});Ue.parts.length=0,m("mesh"),await g();const mo=Xr(li,o,!1,S.time,S.sun,S.sunlight),C0=i2(o,S,Dt,E,R);let ct,Ut=null;const yn=new jt;async function vo(le){let pe=performance.now();Ut=new jt,o.add(Ut),Ut.add(yn),ct=Wr(le,a);for(let[be,Ae,Me,We,ot=0,tt=0,c0=0]of Ue.labels){performance.now()-pe>25&&(await g(),pe=performance.now());const Ye=fs(be)?-1:be.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(be)?2.2:0,pt=/^(?:club-screen|run-\d|fab-(laser|mill|print|repair|matter)|owner-screen-|house-screen-|works-screen-|wing-screen|dock-screen-|wreck-screen-)/.test(be),qt=Dt({...S,screen:fe(pt),luminous:fe(be.startsWith("metro-")?1.8:be.startsWith("river-shop")?.48:Ye),print:fe(null)},K+Fr+`uniform bool screen;uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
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
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let t0=new De(new $0(Me,We),qt);t0.position.set(...Ae),t0.rotation.set(c0,ot,tt),t0.renderOrder=1,(Ae[1]+We*.5<7?yn:Ut).add(t0),ct.bind(t0,be,Ae[1]>3.2)}m("print"),await ve()}let go;function ve(){return go??(go=je())}async function je(){const le=await u;if(u=null,le.error)throw le.error;const[pe,be]=le;zt(pe,be),a.capture&&a.tier>0&&await Z(),await qs,m("gpu"),await g()}function zt(le,pe){for(const[be,Ae]of Object.entries({...le.uniforms,...pe}))S[be].value=en(Ae.value);B.refine=le.refine,B.meta=le.meta}let lt=0,vt=a.capture?a.tier:0,Jt=!1,e0=0,Et=!1;const tn=new Set;function Wo(le){if(a.capture||!B.refine||tn.has(le))return;tn.add(le);const pe=z0;B.refine(le).then(be=>{if(!be||pe!==z0)return;const{prefix:Ae,t:Me,meta:We}=be,ot=S[Ae+"fcProbeVolume"];ot.value.dispose(),ot.value=en(Me),S[Ae+"fcProbeSize"].value.set(...We.grid),S[Ae+"fcProbeStep"].value=We.step}).catch(be=>{console.warn("Using compact lighting.",be.message)})}function Xo(){a.capture||!a.body||(a.tier&&Wo(a.night>=.5?1:0),vt!==a.tier&&!Et&&En(a.tier).catch(le=>{le.name!=="AbortError"&&(console.warn("Keeping current materials.",le.message),a.tier=vt,w0())}))}async function En(le,pe=!1){const be=++lt;Et=!0;try{await Ft(le,be,z0,pe)}finally{be===lt&&(Et=!1)}}async function Ft(le,pe,be,Ae){if(Mn)throw Error("Restoring graphics");if(le===vt){!Ae&&a.tier!==le&&(a.tier=le,w0());return}const Me=()=>{if(be!==z0||pe!==lt)throw new DOMException("Detail selection changed","AbortError")},We=async tt=>{Me(),tt&&c.initTexture(en(tt)),await g(),Me()},ot=le===0?await N1():await X1([512,1024,2048][le],We,c);if(be!==z0||pe!==lt){Object.values(ot).forEach(tt=>tt.value.dispose());return}for(const tt of Object.keys(ot))S[tt].value.dispose(),S[tt].value=en(ot[tt].value);vt=le,!Ae&&a.tier!==le&&(a.tier=le,w0())}const On=Br(),wn=Ri();let ft=1,Ve=!1,Ge=null;function w0(le=!1){le!==!0&&(On.reset(),ft=1);const pe=Math.max(1,n.clientWidth),be=Math.max(1,n.clientHeight),[Ae,Me]=Li(pe,be,devicePixelRatio,a.tier,ft,a.capture,a.adaptive);Oe.set(Ae,Me),e.aspect=pe/be,e.fov=Y0.radToDeg(2*Math.atan(1.196/Math.max(1.12,e.aspect))),e.updateProjectionMatrix(),(n.width!==Ae||n.height!==Me)&&c.setSize(Ae,Me,!1),p.setSize(Ae,Me);const We=a.adaptive&&!a.capture?ft:1;S.figureScale.value=We;const ot=[.33,.485,We<.8?.51:We<1?.62:.705][a.tier],tt=a.capture?ot:[.32,.43,.54][a.tier];d.setSize(Math.ceil(Ae*ot),Math.ceil(Me*ot)),z.setSize(Math.ceil(Ae*tt),Math.ceil(Me*tt)),M.setSize(Math.ceil(Ae/3),Math.ceil(Me/3));const c0=a2(Ae,Me,a.tier);l.setSize(Math.max(1,Math.floor(Ae*c0)),Math.max(1,Math.floor(Me*c0))),S.bankMap.value=null,S.bankOn.value=0;const Ye=a.capture?4096:[2048,3072,4096][a.tier];w.setSize(Ye,Ye*.75),le?S.reflectOn.value=0:(F=!0,k=!0)}const bo=E2(o,te);d2(o,S);const U0=Yc(o,S,K,!!Ue.draws&&!a.capture,Ue.occluders),nn=o.getObjectByName("Shift workers"),gt=j2(nn,te),nt=gr(nn,te);function Tt(){nn.visible=C0.group.visible=!1;const le=Ge?h0(Ge.x,6,os-18):Ve?h0(-45,6,36):h0(7,4,0);x.position.copy(le).addScaledVector(T,40),x.lookAt(le),x.updateMatrixWorld(),N.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),Cn.visible=oe.visible=L.visible=!1,Ut&&(Ut.visible=!1),r0.visible=!1;for(const{mesh:pe}of y0)pe.visible=!0;o.overrideMaterial=ne,B0.forEach(pe=>{pe.visible=pe.name!=="glass",pe.geometry.setDrawRange(0,1/0)}),c.setRenderTarget(w),c.render(o,x),o.overrideMaterial=null,B0.forEach(pe=>pe.visible=!0),Cn.visible=oe.visible=L.visible=!0,Ut&&(Ut.visible=!0),F=!1,C0.group.visible=!0}const k0=new ma,Qe=new ma,Nt=S.worldClip.value,E0=h0(),Rt=Ue.draws?Vi(Ue.occluders):null;function Hn(le,pe,be=_,Ae=S.mirrorY.value,Me=d.height){var tt,c0;const We=pe?Qe.setFromProjectionMatrix(be):k0;r0.visible=r0.geometry.boundingBox.distanceToPoint(e.position)<9,Rt==null||Rt.prepare(le.position,We,pe?Ae:null),ct==null||ct.face(le,pe?Me:p.height,Rt);for(const{mesh:Ye,range:pt}of y0){const qt=Ye.geometry.boundingBox;Ye.visible=We.intersectsBox(qt)&&qt.distanceToPoint(e.position)<pt*(a.tier===0?.65:1)}Cn.visible=pe?Ae<0:le.position.y>5.5||Ae<0,yn.visible=le.position.y<15||S.front.value.y<-.54||!((c0=(tt=a.body)==null?void 0:tt.bike)!=null&&c0.sky);const ot=Math.max(720,p.height/ft)*.5*le.projectionMatrix.elements[5];for(const Ye of B0){const pt=Ye.geometry.boundingBox;if(Ye.visible=!(pe&&(Ye.name==="glass"||Ye.name==="detail"&&Ae>=0))&&!(Ye.name==="detail"&&pt&&le.position.y>16&&pt.max.y<5)&&(!Ue.draws||!pt||(pt.max.x>-30||le.position.x<-17||pt.min.z<26||le.position.y>7)&&We.intersectsBox(pt)),Ye.visible&&pt&&(Rt!=null&&Rt.hides(pt))&&(Ye.visible=!1),Ye.visible&&Ye.geometry.userData.ends){const qt=Ci(Ye.geometry.userData.ends,pt.distanceToPoint(le.position),ot);Ye.geometry.setDrawRange(0,qt),qt||(Ye.visible=!1)}}}const kn=h0(),Is=h0(),Ls=new ha,M0=new _t,$1=new _t;function Y1(le,pe,be){Le.constant=-le,xe.copy(e),xe.position.y=-2*Le.constant-e.position.y,e.getWorldDirection(kn),kn.y*=-1,xe.up.set(0,1,0).applyQuaternion(e.quaternion),xe.up.y*=-1,xe.lookAt(Is.copy(xe.position).add(kn)),xe.updateMatrixWorld();const Ae=Ls.copy(Le).applyMatrix4(xe.matrixWorldInverse);M0.set(Ae.normal.x,Ae.normal.y,Ae.normal.z,Ae.constant);const Me=xe.projectionMatrix.elements;$1.set((Math.sign(M0.x)+Me[8])/Me[0],(Math.sign(M0.y)+Me[9])/Me[5],-1,(1+Me[10])/Me[14]),M0.multiplyScalar(2/M0.dot($1)),Me[2]=M0.x,Me[6]=M0.y,Me[10]=M0.z+1,Me[14]=M0.w,xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),be.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),S.eye.value=xe.position,xe.getWorldDirection(S.front.value),Hn(xe,!0,be,le,pe.height),c.setRenderTarget(pe),c.render(o,xe)}let z0=0,Mn=!1;Ue.draws&&(n.addEventListener("webglcontextlost",le=>{le.preventDefault(),z0++,Mn=!0,lt++,Et=!1,clearTimeout(e0)}),n.addEventListener("webglcontextrestored",async()=>{const le=z0;try{const[pe,be,Ae]=await Promise.all([Bi(g,203909,!0),Ss(!1),N1()]);if(le!==z0)return;pe.draws.forEach(([,Me],We)=>{J0(Me),B0[We].geometry=Me});for(const Me of y0){const We=Me.build();J0(We),Me.mesh.geometry=We}U0.restore(),W.release(),S.lightField.value=null,G=$=null,Ue.draws=pe.draws,zt(be,Ae),vt=lt=0,tn.clear(),k=F=!0,Mn=!1}catch(pe){if(le!==z0)return;console.error("Graphics recovery failed",pe);const be=document.getElementById("fail");be&&(be.hidden=!1,be.textContent="Graphics unavailable. Reload to reconnect.")}}));function Fs(){if(!Mn){Jt=!0,lt++,Et=!1,clearTimeout(e0),vt>0&&(e0=setTimeout(()=>{Jt&&!Mn&&En(0,!0).catch(le=>{le.name!=="AbortError"&&console.warn("Could not park materials.",le.message)})},3e3)),W.release(),i=0,S.bankMap.value=null,S.bankOn.value=0,S.mirror.value=null,S.reflectOn.value=0,ct==null||ct.trim(!0);for(const le of[p,d,l,w,z,M,A,I,O,he])le.dispose();k=F=!0}}function Ns(le,pe,be){var J1,ea,ta,na,oa,aa,sa,ia,ra,ca,la,fa,pa,ua;if(Mn)return;Jt&&(Jt=!1,clearTimeout(e0),lt++,Et=!1),j>=3&&Xo();const Ae=On.step(a.pacingDt??pe,!a.capture&&!!a.adaptive);Ae!==ft&&(ft=Ae,w0(!0));const Me=e.position.z>180&&!a.metro?as(e.position):null;Me!==Ge&&(Ge=Me,F=!0);const We=e.position.x<(Ve?-22:-24)&&e.position.z>23&&e.position.z<180;We!==Ve&&(Ve=We,F=!0);const ot=S.feed.value,tt=k?1:1-Math.exp(-pe*9);S.exportBus.value+=((((J1=be.served)==null?void 0:J1.D)===!1?0:1)-S.exportBus.value)*tt,ot.x+=((((ea=be.served)==null?void 0:ea.B)===!1?.035:1)-ot.x)*tt,ot.y+=((((ta=be.served)==null?void 0:ta.C)===!1?.025:1)-ot.y)*tt,Kt.update(e.position,be,pe,k,a.night??0),Kt.revision!==xn&&(Un.needsUpdate=!0,xn=Kt.revision);const c0=a.rays!==!1&&a.tier>0;c0?($||Z(),G&&W.update(c,D.update(Kt,(na=a.body)==null?void 0:na.doors,G))):W.release();const Ye=c0&&G;S.pathWeight.value=Ye?k||a.capture?1:Math.min(1,S.pathWeight.value+pe*3.6):0,S.contactWeight.value=a.contact===!1?0:S.pathWeight.value,et.update((oa=a.body)==null?void 0:oa.bike),S.signCount.value=Ut?Q0.update(e.position,a.tier):0,bo(e.position),e.updateMatrixWorld(),e.getWorldDirection(S.front.value),V.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),k&&U.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),S.night.value=a.night??0,S.supply.value=a.supply??1,ct==null||ct.begin(j,le,{state:be,copies:a.copies,licensed:a.licensed,posted:a.posted,bookings:a.bookings,cargo:a.cargo,lease:a.lease,exportMW:a.exportMW,arrayMW:a.arrayMW,punk:a.punk,net:a.net,rack:S.supply.value,night:S.night.value,fab:a.fab||{},supply:S.supply.value},c,e),S.rain.value=a.rain||0,S.shower.value=+!!a.shower,C0.update(),S.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-S.night.value)*(1-.83*(a.cloud||0))),S.rotor.value=wn.step(S.supply.value,pe),S.shutterMix.value=k?0:Fi(pe),S.time.value=S.t.value=le,S.heat.value=Math.max(0,(be.temp-90)/60),S.shed.value+=((a.dark??be.dark)-S.shed.value)*(k?1:1-Math.exp(-pe*2.4)),S.flicker.value=.981+.017*Math.sin(47*le)-.25*Math.pow(.5+.5*Math.sin(16.32*le),23)*S.shed.value,S.lamp.value=a.lamp&&!e.userData.monitor?1:0,S.contacts.value=((sa=(aa=a.body)==null?void 0:aa.ripples)==null?void 0:sa.data)??Y,S.wet.value=a.film??Math.min(1,a.wet*(1-.985*(a.summer||0))+S.rain.value),S.ev.value=a.ev+(e.userData.monitorEV||0)+.17*(a.summer||0),S.fog.value=a.fog+.71*S.rain.value,S.quality.value=a.tier,S.speed.value=a.motion??.5,S.focus.value=a.focus||6,S.edge.value=a.lens?1:0,S.splash.value=Math.max(0,1-Math.abs(le%23-8)*.5);const pt=a.sunset||0;Math.abs(T.y-(.41-pt*.115)/Math.hypot(.84,.41-pt*.115,.32))>.0018&&(T.set(-.84,.41-pt*.115,-.32).normalize(),F=!0),_o(le),Ct(le,a),Qt(a.metro,e.position),ho((ia=a.body)==null?void 0:ia.doors)&&(F=!0),mo(e),F&&Tt(),nn.visible=!0,k0.setFromProjectionMatrix(Nt.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),gt(a.body,le,e,k0.planes);const qt=Jr(e,k0),t0=qt??.009;S.mirrorY.value!==t0&&(S.mirrorY.value=t0,S.bankMap.value=null,S.reflectOn.value=0);const $o=Ni(e)&&S.wet.value>.015&&e.position.y>t0&&e.position.y<5.6&&!(e.position.z>15&&e.position.y>3.2),Z1=a.reflect&&(qt!==null||$o),Ds=qt===null?ds(a.tier):a.tier===0&&!a.capture?2:1,Yo=H&&a.reflect&&$o&&e.position.y>.009&&S.wet.value>.12&&o2(k0,qt)&&!(a.capture&&a.bank===!1);Yo||(S.bankMap.value=null,i>0&&(i=a.reflect?i-1:0,i||l.dispose()));const xo=Yo&&(k||!S.bankMap.value||j%[6,3,2][a.tier]===0),K1=Z1&&(k||!S.reflectOn.value||xo||j%Ds===0);U0(a.body??null,!!a.third||!!e.userData.monitor,le,S.night.value,a.capture?null:k0.planes,K1?t0:null),nt((ra=a.body)==null?void 0:ra.daily);const Q1=E0.copy(e.position).addScaledVector(T,50).project(e);if(S.sunUV.value.set(.5+.5*Q1.x,.5+.5*Q1.y),S.flare.value=e.position.x<7.8&&S.front.value.dot(T)>.48?.087*S.sunlight.value.x/10.6:0,!a.reflect&&S.mirror.value&&(S.mirror.value=null,S.reflectOn.value=0,d.dispose()),K1){U0.beforeMirror(e.position,((ca=a.body)==null?void 0:ca.talking)>0?a.body.talking:null,qt===null);const Es=S.bankMap.value;S.mirror.value=S.bankMap.value=null,S.reflectOn.value=0,oe.visible=!1;try{Y1(t0,d,_),xo&&Y1(.009,l,s)}finally{S.eye.value=e.position,e.getWorldDirection(S.front.value),oe.visible=!0,U0.afterMirror()}S.mirror.value=d.texture,S.bankMap.value=xo?l.texture:Es,xo&&(i=90),S.reflectOn.value=1}else Z1||(S.reflectOn.value=0);S.bankOn.value=+Yo;const Vs=a.portrait!==!1&&(!!a.body||!!a.portrait)&&!((la=a.body)!=null&&la.bike)&&!((fa=a.body)!=null&&fa.daily)&&!e.userData.monitor,Bs=a.capture&&a.portraitActor&&!a.body?{talking:a.portraitActor}:a.body,Cs=U0.eyeFocus(e,Bs,pe,k,Vs),yo=a.portrait!==!1&&!e.userData.monitor&&((ua=(pa=a.body)==null?void 0:pa.daily)==null?void 0:ua.lensInfo)||Cs,Us=a.capture&&!a.body&&a.fStop?Math.max(1,a.fStop):1.45;S.lensEye.value.set(yo.metres,yo.halfSpan,c2(e.projectionMatrix.elements[5],yo.metres,Us)*p.height*yo.strength,Math.min(15,p.height*.018)),Hn(e,!1),c.setRenderTarget(p),c.render(o,e),re(J,z),re(se,M),re(ee,A),ue.uniforms.old.value=I.texture,ue.uniforms.dt.value=k?12:pe,re(ue,O),S.meter.value=O.texture,[O,I]=[I,O],S.lensEye.value.z>.01?(he.setSize(Math.ceil(p.width/2),Math.ceil(p.height/2)),S.softScene.value=null,re(we,he),S.softScene.value=he.texture):S.softScene.value=null,re(Pe,null),ct==null||ct.trim(),U.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),k=!1,j++}w0(),c.setRenderTarget(p);const Rs=c.compileAsync(o,e);c.setRenderTarget(null);const qs=Promise.all([Rs,Mt,V0]);return a.capture&&await ve(),await g(),{cam:e,renderer:c,render:Ns,resize:w0,quality:En,park:Fs,get gi(){return B.meta},addDecals:vo,uniforms:S,resetMeter(){k=!0},triangles:B0.reduce((le,pe)=>le+pe.geometry.index.count/3,0)+y0.reduce((le,{mesh:pe})=>le+pe.geometry.attributes.position.count/3,0)}}export{bl as engine,ll as preload};
