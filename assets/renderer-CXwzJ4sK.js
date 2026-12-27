import{b as Mt,r as Yt,m as rn,a as go,S as bo,g as xo}from"./build-DVXDB_bp.js";import{an as E0,c7 as wo,g as y1,c8 as Ue,c9 as Ct,ca as te,bC as de,av as ct,C as Ae,cb as wt,cc as yt,cd as e1,V as j0,a as Ze,ce as Gn,cf as Ft,ak as we,bO as S1,cg as cn,S as ln,ch as pe,al as lt,ci as Ke,cj as _n,bs as Y1,ck as yo,cl as Ce,cm as t1,D as it,cn as fn,M as re,bE as ft,co as A1,cp as Wn,cq as xn,am as Zt,cr as ko,a1 as Xn,cs as $n,c6 as z1,ct as Mo,cu as Yn,cv as zo,b_ as Po,cw as Zn,i as jo,U as Kn,a3 as pn,bw as So,L as Qn,P as wn,cx as m1,bJ as yn,b as Z1,n as Jn,aE as Ao,m as eo,af as kn,F as Mn,ax as Io,aD as No,H as Lo,B as To}from"./geometry-CrFqxRCq.js";import{W as Ro}from"./webgl-Cjr0kbQ0.js";import{l as Do,c as Uo,i as zn,f as Co,p as Fo,t as Vo,a as C1,b as Eo,d as P1,e as Oo,s as K1,g as qo,h as Pn,j as jn,k as Bo,m as Ho,n as Go,o as kt,r as _o,w as Sn,q as to,u as Xe,v as Y0,x as rt,y as Wo,z as Xo,A as $o,B as Yo,C as Zo,D as Ko}from"./index-iatzGcSn.js";import{t as Qo,c as Jo}from"./club-CZCDNGI9.js";import{r as An,a as ea,s as dt}from"./rail-BZQ6L7Vn.js";const{sin:L0,cos:H0,PI:vt}=Math,F1=vt*2,It=(...a)=>new j0(...a),In={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},ta=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function na(a,t){const r=a*(.0026+.0157*t);return[-.232*t-.029*r,.09*t-.996*r,-.091*t+.089*r]}function oa(a,t){const r=[];function m(n,s,c=1){r.push({name:n,mat:In[n]||Yt[n],gain:c,g:s,o:{}})}function g(n,s,c,x,w,S,U,T=0,_=1){m(n,new Ue(1,14,9).scale(w,S,U).rotateZ(T).translate(s,c,x),_)}function b(n,s,c,x,w){m(n,new te(c,x,w,32).translate(0,s,0))}function i(n,s,c,x,w=x){const S=It(...s),U=It(...c),T=U.clone().sub(S),_=S.add(U).multiplyScalar(.5),A=new te(w,x,T.length(),8);A.applyQuaternion(new e1().setFromUnitVectors(It(0,1,0),T.normalize())),m(n,A.translate(_.x,_.y,_.z))}function e(n,s,c,x=11){const w=new wt(s.map(S=>It(...S)));m(n,new yt(w,x,c,5))}function o(n,s,c,x){m(n,new Ct(c,x,6,36).rotateX(vt/2).translate(0,s,0))}const{form:v,id:h}=t,u=v==="broth",l=v==="bread",p=h==="bun"||h==="rieu";if(a==="bowl"){m("porcelain",new wo(ta.map(n=>new y1(...n)),40),1.32),o("jade",.039,.109,.0032),o("rim",.05,.112,.0021),o("jade",-.045,.052,.0035);for(let n=0;n<22;n++){const s=n*F1/22;for(const c of[-1,1]){const x=new Ue(1,6,4).scale(.004,.014,.0015);x.rotateZ(.5*c).rotateX(.31).translate(.0055*c,.016,.104).rotateY(s),m(n%3?"jade":"rim",x)}}if(b(u?p?"chilli":"soup":"milk",.024,.101,.096,.014),u)for(let n=0;n<19;n++){const s=[];for(let c=0;c<=10;c++){const x=.04+.017*L0(c*.85+n*.49),w=c*.57+n*.78;s.push([H0(w)*x+.011*H0(n),.032+.005*L0(c+n),L0(w)*x+.019*L0(n)])}e("milk",s,.002,24)}else{for(let n=0;n<80;n++){const s=n*2.399,c=.081*Math.sqrt(n/80);g(h==="xoi"&&n%3?"yellow":"milk",L0(s)*c,.034+.009*H0(c*14),c*H0(s),.009,.004,.005,L0(n))}h!=="xoi"&&(g("porcelain",.038,.046,-.014,.047,.009,.049),g("yellow",.04,.053,-.017,.02,.013,.019))}if(h==="pho"||h==="bun"){for(let n=0;n<5;n++){const s=n*.453-.36,c=n*2.71,x=(T,_,A)=>{const L=.0045*L0(T*190+c)+.0019*H0(A*307+c);return It(T,.038+.0015*n+_+L+A*.32,.064+A).applyAxisAngle(It(0,1,0),s-1.38)},w=new Ue(1,16,8).scale(.026,.0035,.013),S=w.attributes.position;for(let T=0;T<S.count;T++){const _=x(S.getX(T),S.getY(T),S.getZ(T));S.setXYZ(T,_.x,_.y,_.z)}w.computeVertexNormals(),m("brisket",w,.94+.09*(n%3));const U=[];for(let T=-6;T<=6;T++){const _=T/7;U.push(x(.026*_,.0013,.012*Math.sqrt(1-_*_)).toArray())}e("marrow",U,.00128,12)}for(let n=0;n<5;n++){const s=n*2.39;m("onion",new Ct(.0055,.00115,5,14).rotateX(1.31+.39*H0(s)).rotateZ(.19*L0(s)).translate(.04*H0(s),.041+.002*L0(s),.04*L0(s)))}for(let n=0;n<3;n++)m(n===1?"herb":"basil",new Ue(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(n*.84-.78).translate(.04,.04,-.029))}else for(let n=0;n<6;n++){const s=n*.43-.28;g(h==="ca"?"cut":h==="rieu"?"shrimp":h==="meal"||h==="xoi"?"mustard":"pork",-.049*H0(s),.046,.06*L0(s),.02,.007,.015,n*.52,1.23)}for(let n=0;n<26;n++){const s=n*13.21,c=.053+.03*L0(n*4.33);g(n%7===0?"red":n%2?"cuke":"herb",c*H0(s),(u?.038:.054)+.004*L0(n*3.7),c*L0(s),.003,.002,n%3?.005:.011,n*1.76)}if(u)for(let n=0;n<9;n++){const s=n*.31;g("chilli",H0(s)*.082,.032,L0(s)*.082,.005,.001,.005)}}else if(a==="sticks"){const n=u?2:1;for(let s=0;s<n;s++){const c=u?2*s-1:0,x=T=>na(c,T),w=x(0),S=x(.831),U=x(1);i(u?"cardboard":"metal",w,S,.0022,u?.0042:.006),i(u?"maroon":"brass",S,U,.0042,.0047),u&&i("rim",S,x(.867),.0046)}u||g("metal",-.004,-.003,0,.027,.004,.017,-.29)}else if(a==="mouthful"){if(u)for(let n=0;n<6;n++){const s=.0035*(n-2.5),c=n%2?1:-1,x=-.074-.012*n;e("milk",[[s,-.013,.011],[s,.002,.001],[s,-.009,-.008],[s+c*.005,-.033,-.004+n*.001],[s+.008*H0(n),x*.69,-.014+.003*n],[s+.012*L0(n*5),x,-.012+.004*n]],.00174,20)}else g("milk",0,.005,0,.017,.007,.013),g(h==="tam"?"pork":"yellow",0,.013,0,.009,.005,.007);g("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(a==="cup"){b("mug",-.033,.044,.033,.087),o("rim",-.074,.032,.002),o("ivory",.009,.044,.0024);for(let n=0;n<26;n++){const s=n*F1/26;i("jade",[.033*L0(s),-.066,.033*H0(s)],[.044*L0(s),.009,.044*H0(s)],.0012)}o("metal",.075,.047,.002),m("jade",new te(.047,.044,.065,36,1,!0).translate(0,.042,0)),o("ivory",.02,.045,.0015);for(let n=0;n<4;n++){const s=n*vt/2;i("metal",[.043*L0(s),.01,.043*H0(s)],[.047*L0(s),.075,.047*H0(s)],.001)}e("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(a==="liquid"){b(h==="lime"?"cuke":h,.035,.046,.043,.066),h==="coffee"&&o("cut",.063,.044,.002);for(let n=0;n<6;n++){const s=n*F1/6;m("ice",new de(.018,.017,.019).rotateZ(.51*n).rotateX(s).translate(.026*H0(s),.069,.026*L0(s)))}h==="lime"&&g("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(a==="wrap"){if(l){g("crust",0,.014,-.109,.042,.027,.116,0,1.48),g("crust",0,-.023,-.107,.041,.018,.112,0,1.18),g("cut",0,-.011,-.108,.044,.007,.11);for(let c=0;c<5;c++){const x=-.021-.036*c;g("pork",.002,-.006,x,.044,.008,.021,.06*c),g("cuke",.017,.003,x,.028,.004,.024,-.18),g("shrimp",-.02,0,x,.023,.005,.019,.2),g("cut",.002,.037-.017*((c-2)/2)**2,x-.016,.029,.003,.006);for(const w of[-1,1])g("herb",w*.041,.004,x,.014,.004,.012,w*.53)}}else{g("milk",0,0,-.069,.027,.024,.075);for(let c=0;c<4;c++){const x=-.018-c*.029;g("shrimp",-.006,.012,x,.02,.013,.012),g("cuke",.016,-.006,x,.012,.015,.016),g("herb",.001,.001,x,.012,.023,.016)}}const n=l?.045:.029,s=l?.175:.116;m("paper",new te(n+.002,n-.002,l?.112:.072,22,1,!0).rotateX(vt/2).translate(0,0,-s),.79),g("chalk",0,0,l?-.231:-.152,n*.96,n*.95,.007,0,.83);for(const[c,x,w]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])m(w,new te(n+.0029,n+.0025,x,23,1,!0).rotateX(vt/2).translate(0,0,-s*c));for(let c=0;c<4;c++)for(const x of[-1,1]){const w=x*.54+c*.098;g("maroon",n*L0(w),n*H0(w),-s,.003,.002,.012,-w)}}else if(a==="quilt"){const n=new ct(1,1,48,44);m("maroon",n,1.52)}const d=Mt({parts:r})[0][1],f=d.attributes.params;for(let n=0;n<f.count;n++)f.setX(n,-3);if(a==="quilt"){const n=d.attributes.tint;for(let s=0;s<f.count;s++){const c=s%49,x=Math.floor(s/49),w=x===0||x===3||c===2||c===46,U=x===2&&c%3===1?[7,"b2754b"]:w?In.vermilion:Yt.maroon,T=1.48+.11*H0(c*vt/3)*H0(x*vt/3)+.09*L0(c*3.3+x*4.87),_=new Ae("#"+U[1]).multiplyScalar(T);n.setXYZ(s,_.r,_.g,_.b)}}for(const n of r)n.g.dispose();return d}function aa(a,t){if(a.userData.taken===t.taken)return;const{position:r}=a.attributes;if(!a.userData.tip){const g=a.userData.tip=[],b=t.form==="bread",i=b?.044:.028;for(let e=0;e<r.count;e++){const o=r.getZ(e),v=r.getX(e)/i,h=r.getY(e)/i,u=Xt((o+(b?.108:.077))/(b?.101:.071));if(u<=0)continue;const l=1-.23*Math.min(1,v*v+.43*h*h);g.push(e,o,u*l)}}const m=a.userData.tip;for(let g=0;g<m.length;g+=3)r.setZ(m[g],m[g+1]-m[g+2]*t.taken);r.needsUpdate=!0,a.computeVertexNormals(),a.userData.taken=t.taken}function sa(a,t,r){const{position:m}=a.attributes;for(let g=0;g<m.count;g++){const b=g%49/48,i=1-Math.floor(g/49)/44,e=-.51+b*1.17,o=-.983+i*(1.067+t)+.01*H0(22*b)-i*i*.093*Xt((-e-.1)*5),v=.017*L0(35*b-2*i)+.009*H0(21*b+11*i)+.007*L0(45*b+14*i),h=1-Xt((Math.abs(e-.015)-.124)*3.78),u=.077*Math.exp(-((o+.817)**2)*112),l=.121*Math.exp(-((o+.406+.16*e)**2)*36),p=.034*Xt((i-.89)*14),d=.034*Math.sin(2.75*r)*Math.max(0,o),n=-.071-.055*Xt((-o-.35)*2.2)+h*(.289+l+u+d)+v+p-1.62*Math.max(0,-o-.934,-e-.416);m.setXYZ(g,e,n,o)}m.needsUpdate=!0,a.computeVertexNormals()}const Xt=a=>Math.max(0,Math.min(1,a))**2*(3-2*Math.max(0,Math.min(1,a)));function ra(a,t){const r=new Map;let m;return function(b){if(m!==b){for(const i of r.values())a.remove(i),i.geometry.dispose();r.clear(),m=b}if(b)for(const[i,e]of Object.entries(b.tools)){let o=r.get(i);o||(o=new E0(oa(i,b),t),o.name="Lan · "+i,o.matrixAutoUpdate=!1,o.frustumCulled=!1,a.add(o),r.set(i,o)),i==="quilt"&&sa(o.geometry,b.pull,b.t),i==="wrap"&&aa(o.geometry,b),o.visible=i!=="mouthful"||b.swallow<.999,o.matrix.copy(e),o.matrixWorldNeedsUpdate=!0}}}function ia(a){const t=a.filter(o=>o[0]==="skyLamp").map(([,o,v,h,u])=>new Ze(o,v,h,u)),r=Array.from({length:10},()=>new Ze),m=new Float32Array(r.length),{sin:g,cos:b}=Math;function i(o,v,h,u,l,p,d){if(d>=m[v-1])return;let f=v-1;for(;f>o&&d<m[f-1];)r[f].copy(r[f-1]),m[f]=m[f-1],f--;m[f]=d,r[f].set(h,u,l,p)}function e(o){if(!(o!=null&&o.sky)||o.y<10){if(r[0].w!==0)for(const l of r)l.set(0,0,0,0);return}m.fill(1/0);const v=-g(o.yaw),h=-b(o.yaw);for(const l of t){const p=l.x-o.x-4*v,d=l.z-o.z-4*h;i(0,4,l.x,l.y,l.z,l.w,p*p+d*d)}const u=o.pedal?.86:.59;r[4].set(o.x+v*u,o.y+(o.pedal?.765:.986),o.z+h*u,10+o.yaw+o.bar),m[4]=0;for(const l of o.traffic){if(!l.visible)continue;const p=l.x-o.x,d=l.z-o.z,f=p*v+d*h;if(f<-6)continue;const n=l.yaw+l.bar;i(5,10,l.x-.645*g(n),l.y+.94,l.z-.645*b(n),(l.electric?10:-10)+n,p*p+d*d+Math.max(0,-f)*16)}for(let l=0;l<r.length;l++)m[l]===1/0&&r[l].set(0,0,0,0)}return{data:r,update:e}}const ca={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},la=a=>a>=288?4:0,no=a=>a==="nine-court"?"maze":a.startsWith("ident-")?a.slice(6):null;function fa(a,t=4){const r=[],m=new Float32Array(t*4),g=new Float32Array(t*4),b=new Float32Array(t*4);for(const[v,h,u,l,p=0]of a){const d=ca[no(v)];if(!d||!(u>0&&l>0))continue;const[f,n,s]=h,c=Math.sin(p),x=Math.cos(p),w=r.find(T=>!T.both&&T.rgb===d&&T.w===u&&T.h===l&&T.nx*c+T.nz*x<-.999&&Math.hypot(T.x-f,T.y-n,T.z-s)<.24);if(w){w.both=!0,w.x=.5*(f+w.x),w.y=.5*(n+w.y),w.z=.5*(s+w.z);continue}const S=Math.min(8.5,3.05*u*l),U=Math.min(6.4,2.05+1.6*Math.sqrt(u*l));r.push({x:f,y:n,z:s,w:u,h:l,nx:c,nz:x,rgb:d,power:S,invReach:1/(U*U),both:!1})}const i=new Int32Array(t+1),e=new Float64Array(t+1);function o(v,h){if(!t)return 0;const u=h===0?Math.min(3,t):t;e.fill(196);for(let d=0;d<r.length;d++){const f=r[d],n=(f.x-v.x)**2+(f.y-v.y)**2+(f.z-v.z)**2;if(n>=e[u])continue;let s=u;for(;s&&e[s-1]>n;)e[s]=e[s-1],i[s]=i[s-1],s--;e[s]=n,i[s]=d}let l=0;const p=Math.sqrt(e[u]);for(;l<u&&e[l]<e[u];l++){const d=r[i[l]],f=l*4,n=Math.min(1,(p-Math.sqrt(e[l]))/1.9),s=d.power*n*n*(3-2*n);m[f]=d.x,m[f+1]=d.y,m[f+2]=d.z,m[f+3]=d.invReach,g[f]=d.nx,g[f+1]=d.nz,g[f+2]=(d.both?-.5:.5)*d.w,g[f+3]=.5*d.h,b[f]=d.rgb[0]*s,b[f+1]=d.rgb[1]*s,b[f+2]=d.rgb[2]*s,b[f+3]=.13+.305*d.w*d.h}return l}return{centers:m,panels:g,watts:b,update:o}}function pa(){if(typeof document>"u")return null;const a=document.createElement("canvas");a.width=512,a.height=1536;const t=a.getContext("2d"),r=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[g,b]of r.entries())t.save(),t.translate(0,g*128),t.fillStyle=["#320f10","#042025","#041824","#211010"][g%4],t.fillRect(0,0,512,128),t.strokeStyle=t.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][g%4],t.lineWidth=4,t.strokeRect(5,6,502,116),t.font="800 76px Arial",t.textAlign="center",t.fillText(b,256,92,458),t.restore();const m=new cn(a);return m.anisotropy=4,m.colorSpace=ln,m}function ua(a,t,r){const m=[],g=[];let b=47178;const i=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,e=(f,n,s,c,x,w,S,U=i())=>{m.push(f,n,s,U),g.push(c,x,w,S)};function o(f,n,s,c,x){const w=i();e(f,n+.17,s,c+.14,.34,x+.14,1,w),e(f+c*.24,n+.94,s-.48,c*.31,1.56,x*.44,1,w);for(let S=0;S<2;S++)e(f-c*.28,n+.83,s+.59-S*1.42,1.06,1.21,1.07,2),e(f-c*.28,n+1.45,s+.59-S*1.42,1.12,.087,1.13,1,w);if(w>.31){const S=f+c*.3,U=s-.8,T=2+4.3*w;e(S,n+T*.5+1.68,U,.089,T,.089,1),e(S+.06,n+T+1.42,U,1.53,.132,.11,1),e(S,n+T+1.75,U,.149,.21,.151,3,w)}w>.45&&(e(f,n+.668,s+x*.46,c*.76,.83,.39,4,w),e(f,n+.668,s-x*.46,c*.79,.83,.39,4,w))}function v(f,n,s,c){o(f,n,s,6.85,6.34);const x=c>=40,w=x?f>0?-1:1:s>0?-1:1,S=x?3.43:3.165,U=i();function T(A,L,R,H,G,q,O=1,W=U){const F=(S+R)*w;x?e(f+F,L,s-A*w,q,G,H,O,W):e(f+A*w,L,s+F,H,G,q,O,W)}e(f,n*.5,s,6.91,n,6.38,6,U);for(const A of[-1,1])T(2.98*A,n*.5,.32,.14,n,.15,2),T(3.04*A,n*.5,.18,.29,n,.34);const _=Math.min(7,Math.floor((n-.45)/2.781));for(let A=0;A<_;A++){const L=n-.91-A*2.781,R=i();if(T(0,L,.24,5.99,1.64,.22,7,R),T(0,L+.86,.39,6.1,.137,.82,1),R>.33){T(0,L-.57,.86,5.96,.116,.67,1),T(0,L-.13,1.14,5.91,.82,.035,8,R),T(0,L+.294,1.14,5.91,.057,.066);for(let H=-1;H<=1;H++)T(2.91*H,L-.13,1.14,.059,.87,.062);R>.61&&T(1.67,L-.18,1.18,1.25,.74,.08,4)}R<.48&&T(R<.25?1.67:-1.86,L+.23,.62,1.07,.61,.534,9,R),R>.69&&A>0&&T(-.94,L+.73,.75,3.59,.25,1.29,10,R)}if(c%4===1||c%7===2){const A=n<=24||U>.61,L=A?n+1.32:n-3.72,R=A?.3:1.43;for(const H of[-2.13,2.13])T(H,L-.35,R,.115,2.46,.17,1);T(0,L,R+.18,5.62,1.405,.24,11,((c*5+3)%12+.5)/12)}}let h=0;for(const[f,n,s,c]of r)f==="rimRoof"&&v(n,s,c,h++);function u(f,n,s,c,x,w=!1){const S=i(),U=x>39;if(e(f,x*.5-3,n,s,x+6,c,0,S),U||w){if(e(f+s*.37,x*.51,n,s*.35,x*1.05,c*.49,1,S),e(f,x+1.8,n,s*.86,3.96,c*.81,0,S),e(f,x+3.9,n,s*.9,.23,c*.84,S>.52?5:1,S),S>.46)for(const T of[-1,1])e(f+T*s*.415,x*.51,n-c*.505,.34,x*1.021,.39,1,S),e(f+T*s*.44,x*.51,n+c*.505,.39,x*1.021,.39,1,S);if(w){for(let T=0;T<3;T++){const _=.68-T*.16;e(f,x+7+T*5.99,n,s*_,6,c*_,0,S),e(f,x+10+T*5.99,n,s*_+.24,.25,c*_+.24,5,S)}e(f,x+27,n,.32,10,.32,1,S),e(f,x+32.3,n,.37,.46,.37,3,S)}else o(f,x+4,n,s*.78,c*.74)}else o(f,x,n,s,c)}for(let f=-10;f<=12;f++)for(let n=-10;n<=10;n++){const s=10.65*f+1.6*(i()-.5),c=10.65*n+1.7*(i()-.5);if(s>-81&&s<89&&c>-59&&c<60)continue;const x=Math.max(Math.abs(s-6)*.77,Math.abs(c)),w=x>79,S=w&&(f===2&&n===8||f===-10&&n===1||f===-1&&n===-9||f===9&&n===-8);if(!S&&w&&i()<.49)continue;const U=S?65:Math.floor((w?13:4)+(w?10:11)*i()**1.5)*2.81;u(s,c,6.2+3.7*i(),6.7+3.3*i(),U,S)}const l=new Gn().copy(new de);l.setAttribute("block",new Ft(new Float32Array(m),4)),l.setAttribute("span",new Ft(new Float32Array(g),4)),l.instanceCount=m.length/4;const p=new we({glslVersion:S1,uniforms:{...t,roofPrint:{value:pa()}},vertexShader:`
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
   uniform float night,shed,time,rain;
   uniform vec3 sun,sunlight;
   uniform sampler2D roofPrint;
   out vec4 color;
   float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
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
    float mist=1.-exp(-max(0.,d-20.)*(.009+.006*rain));
    vec3 haze=mix(vec3(.394,.496,.589)+vec3(.75,.37,.094)*pow(max(0.,dot(-V,sun)),4.),vec3(.013,.026,.054),night);
    color=vec4(mix(lo,haze,mist),1.);
   }`}),d=new E0(l,p);return d.name="Saigon · Distant wards",d.frustumCulled=!1,d.renderOrder=2,a.add(d),d}const Nn=[1,.86,.73];function da(){let a=0,t=0,r=0,m=0,g=0,b=.6,i=9,e=0;function o(v){t=r=m=g=0,b=v}return{reset(){a=0,i=9,e=0,o(.6)},step(v,h){return h?(!(v>0)||v>.12||(e=Math.max(0,e-v),b>0?b-=v:(t+=v,g++,r+=v>.024,m+=v<.019,t>=1.15&&g>=18&&(r>g*.08&&r>=3&&a<2?(e>0&&(i=Math.min(36,i*1.5)),a++,e=0,o(1.35)):a&&m>g*.97&&t>=i?(a--,e=5,o(2)):(m<=g*.97||!a)&&o(0)))),Nn[a]):(this.reset(),1)}}}const h1=96,Bt=4,v1=Math.sqrt(54)+.001;function ma({lights:a,events:t}){if(a.length>h1)throw Error("Practical light budget exceeded");const r=new Float32Array(4*h1),m=new Float32Array(3*h1),g=new Float32Array(4*h1/Bt),b=a.slice(),i=Uint8Array.from(a,(c,x)=>x),e=new Uint8Array(a.length);function o(c,x,w=0,S=1){r[4*c]=x[0],r[4*c+1]=x[1],r[4*c+2]=x[2],r[4*c+3]=x[6],m[3*c]=(x[3]+w*.86)*S,m[3*c+1]=x[4]*(1-w*.89)*S,m[3*c+2]=x[5]*(1-w*.98)*S}function v(c,x){let w=1/0,S=-1/0,U=1/0,T=-1/0;for(let L=c;L<x;L++){const[R,,H]=b[i[L]];w=Math.min(R,w),S=Math.max(R,S),U=Math.min(H,U),T=Math.max(H,T)}if(x-c<=Bt){const L=c/Bt*4;g[L]=w-v1,g[L+1]=U-v1,g[L+2]=S+v1,g[L+3]=T+v1;for(let R=c;R<x;R++){const H=i[R];e[H]=R,o(R,b[H])}return}const _=S-w>T-U?0:2;i.subarray(c,x).sort((L,R)=>b[L][_]-b[R][_]||L-R);const A=c+Bt*Math.ceil((x-c)/(2*Bt));v(c,A),v(A,x)}const h=t.filter(c=>c[0]==="courtLight").map(c=>c.slice(1)),u=t.filter(c=>c[0]==="careLight").map(c=>c.slice(1)),l=a.map((c,x)=>c[0]>30?x:-1).filter(c=>c>=0),p=l.slice(h.length).sort((c,x)=>a[x][0]-a[c][0]);if(l.length<h.length+u.length)throw Error("Missing replacement light slots");let d=1,f=!1,n=!1;v(0,a.length);function s({x:c,z:x},w,S,U){const T=c<1&&x>19,_=Math.max(0,Math.min(1,(24-c)/5,(c+2)/6,(x+14)/6,(20-x)/6)),A=_>0;(T!==f||A!==n)&&(f=T,n=A,h.forEach((L,R)=>{b[l[R]]=T?L:a[l[R]]}),u.forEach((L,R)=>{b[p[R]]=A?L:a[p[R]]}),v(0,a.length)),d+=((w.voice===!1?0:1)-d)*(U?1:1-Math.exp(-S*9)),A&&u.forEach((L,R)=>o(e[p[R]],L,R===1?1-d:0,_))}return{positions:r,power:m,bounds:g,update:s}}const oo=new Set(["number1","number2","number3","number4","number5","number6","damp","stain","club-club","market-menu","market-sen","work-smr","work-micro","work-pv","work-turbine"]),ha=new Set([...oo,"mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),va=(a,t)=>"./prints/"+a+"-"+t+".webp";function ga(a,t=640){const r=document.createElement("canvas");r.width=Math.min(640,Math.max(256,t)),r.height=Math.round(r.width*252/640);const m=r.getContext("2d");r.width!==640&&m.scale(r.width/640,r.height/252);let g;function b(i,{state:e}={}){var s;const o=a.startsWith("run-copper"),v=a==="run-spur"||a==="run-back",h=e!=null&&e.relays?Do(e):"house",u=a.slice(-1),l=v||(o?(s=e==null?void 0:e.relays)==null?void 0:s.has(u):!!h),p=v?"NHÀ TRỰC":o?"H-3   /   "+u:"H-3   ·   "+Uo[h].toUpperCase(),d=v?"BANK  1    /    CONTROL":o?l?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":e!=null&&e.answered?"MẸ NGHE RỒI":l?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(g===p+d)return!1;g=p+d;const f=l?"#72ffe5":"#ff965b";m.fillStyle="#071c21",m.fillRect(0,0,640,252),m.lineWidth=6,m.strokeStyle=f,m.strokeRect(10,10,620,232);function n(c,x,w,S,U,T){m.fillStyle=U,m.font="bold "+w+"px Arial",m.textAlign="center",m.fillText(S,c,x,T)}return v&&n(100,167,122,a==="run-back"?"→":"←",f,136),n(v?390:320,125,v?83:76,p,"#f5f4d9",v?432:562),n(v?390:320,201,44,d,f,v?425:558),!0}return b(),{canvas:r,update:b,fullWidth:640}}const{sin:v0,cos:Q0,PI:k1,abs:Ht,floor:je}=Math,ze=k1*2,ot=a=>Math.min(1,Math.max(0,Number.isFinite(a)?a:0)),Nt=a=>String(je(a)).padStart(2,"0"),Pe="#08151c",d0="#8af4cf",Ne="#65caff",ie="#fa537d",b0="#ffc266",p0="#f3ebd6",$0="#87abb1",V1=["laser","mill","print","repair","matter"],ba=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function xa(a,t=1/0){if(/^run-(spur|back|voice|copper[ABC])$/.test(a))return ga(a,t);const r=/^run-([0-9]|1[0-5])$/.exec(a),m=a.startsWith("link-neon-m"),g=a==="club-screenOS",b=a==="club-screenFlow",i=g?zn("ident-os",228):m?zn("ident-net",145):null,e=a.startsWith("fab-")?V1.indexOf(a.slice(4)):-1;if(!m&&!r&&!g&&!b&&e<0)return null;const o=r?Number(r[1]):-1,v=document.createElement("canvas"),h=v.getContext("2d",{alpha:!1}),u=640,l=e>=0?400:b?698:g?364:350,p=g?960:u;v.width=Math.min(p,Math.max(256,t)),v.height=Math.round(v.width*l/u),h.scale(v.width/u,v.height/l);const d="ui-monospace,Menlo,Consolas,monospace",f="Arial, sans-serif",n=(z,M,D,j,k)=>{h.fillStyle=z,h.fillRect(M,D,j,k)};function s(z,M,D,j,k=15,N=640,I="left",C=d){h.font="bold "+k+"px "+C,h.fillStyle=z,h.textAlign=I,h.fillText(M,D,j,N)}function c(z,M,D,j,k=0){h.beginPath(),h.arc(M,D,j,0,ze),k?(h.strokeStyle=z,h.lineWidth=k,h.stroke()):(h.fillStyle=z,h.fill())}function x(z,M,D=0){h.beginPath();for(const[j,k]of M)h.lineTo(j,k);D?(h.lineWidth=D,h.strokeStyle=z,h.stroke()):(h.fillStyle=z,h.fill())}const w=(z,M,D,j)=>x(z,Array.from({length:D+1},(k,N)=>j(N/D,N)),M),S=(z,M,D,j,k,N,I)=>w(z,2,48,C=>[M+j*Q0(N+(I-N)*C),D+k*v0(N+(I-N)*C)]);function U(z,M,D,j){const k=h.createLinearGradient(0,D,0,D+j);k.addColorStop(0,z),k.addColorStop(1,M),n(k,0,D,u,j)}function T(z,M,D,j,k=23){for(let N=0;N<D;N+=k)n("#d1ffff19",z+N,M,1,j);for(let N=0;N<j;N+=k)n("#d1ffff19",z,M+N,D,1)}function _(z,M,D,j,k,N=7){n("#97b9cc36",M,D,j,N),n(z,M,D,j*ot(k),N)}function A(z,M,D="MÁY  "+Nt(9+o%8)){n("#14232c",0,0,u,38),n(M,0,37,u,2),x(M,[[13,19],[24,8],[35,19],[24,30]]),x(Pe,[[20,19],[24,15],[28,19],[24,23]]),s(p0,z,46,26,18,381),s(M,D,622,25,15,186,"right")}function L(z,M,D,j,k,N,I){w(z,2.3,82,C=>[M+C*j,D+k*(1-ot(I*(.75+.13*v0(15*C+N)+.1*Q0(33*C+N)+.11*v0(57*C+2*N))))])}function R(z,M){const D=je(131+8*Q0(z*.71)+5*v0(z*1.76));if(M){A("BẾN ĐUA    /    VÒNG 03",b0,"TÂN PHÚ TRUNG"),s(b0,"01",24,125,70),s(p0,"LỤC BÌNH",120,98,28,180,"left",f),s($0,"CỰ LY   1.8 km",122,127,16);for(let N=0;N<4;N++){const I=180+N*41;s($0,Nt(N+2),24,I,20),s(p0,["HỒNG","MÈO MƯA","QUÂN","BẮC"][N],73,I,19),s(b0,"+"+(1.2+N*2.8+.28*v0(z+N)).toFixed(2),243,I,18),n("#29515a",22,I+9,268,1)}const k=N=>[463+106*v0(ze*N)+26*v0(3*ze*N+.31),173+93*Q0(ze*N)+31*v0(ze*2*N)];w("#274358",18,86,k),w(Ne,2,86,k);for(let N=4;N>=0;N--)c(N?ie:b0,...k((z*.043-N*.048)%1),N?5:9);s(b0,D+"  km/h",465,328,25,190,"center");return}U("#2a175a","#ff9165",0,174),c("#ffe384",345,131,86);for(let k=0;k<13;k++)n("#f05d68",254,76+k*8,184,1+k*.22);for(let k=0;k<49;k++){const N=12+Ht(v0(k*1.57+.2)*v0(k*23))*117*Math.min(1,Ht(k-25)/17);n("#271333",k*13,174-N,14,N),n("#784894",k*13,177-N,2,N);for(let I=0;I<N/9-1;I++)n(I%4?b0:ie,4+13*k,172-N+I*9,4,2)}U("#8f3363","#180f3e",173,179);for(let k=-12;k<=12;k++)x("#e68eff68",[[320+k*9,174],[320+k*78,350]],1);for(let k=0;k<13;k++){const N=(k+z*4)%13/13;n("#f5749d",0,174+176*N*N,640,1+N);for(const I of[-1,1])n(Ne,320+I*(21+290*N*N),172+176*N*N,3+8*N,1+4*N)}const j=315+107*v0(z*.68);for(let k of[-1,1])x("#71eff4aa",[[j+22*k,271],[j+77*k,350],[j+159*k,350]]),x(Pe,[[j,208],[j+53*k,277],[j+43*k,302],[j,309]]),x(ie,[[j,218],[j+48*k,275],[j+26*k,279]]),n(b0,j+(k<0?-42:18),284,24,7);s(p0,"BẾN ĐUA",18,41,28,206,"left",f),s(p0,"01 / 05",621,41,24,185,"right"),s(p0,D+" km/h",618,328,24,195,"right")}function H(z,M){if(M){A("CORTEX    /    VOICE",d0,"NHÀ    •    H-3"),T(20,64,600,181);for(let D=0;D<130;D++){const j=D/130,N=5+(.12+.48*v0(10*j)**2+.37*Q0(j*21)**2)*(18+59*Ht(v0(D*73.34+z*3)));n(j<z*.15%1?d0:"#428285",22+4.57*D,151-N,2.91,N*2)}n(b0,22+594*(z*.15%1),55,2,196),s(p0,"“Mẹ ơi, con đây.”",22,302,34,422,"left",f),s(b0,"00:0"+je(z%6.667),614,302,21,113,"right")}else{A("HẺM   /   CORTEX     •   mai.h3",Ne);const D=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],j=je(z*11)%106;n("#122630",0,39,56,284),D.forEach((k,N)=>{const I=76+30*N;s("#567179",Nt(N+1),14,I,16),s([$0,Ne,ie,b0,d0,ie,$0,p0][N],N===7?k.slice(0,j):k,77,I,19,483)}),n(d0,77+Math.min(j,D[7].length)*11.5,268,9,19),n("#18506a",0,319,640,31),s(p0,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function G(z,M){const D=[ie,b0,d0,Ne,"#aa99ff","#f789ac"];A("TẦNG SỐ    /    "+(M?"MIX":"TRACKS"),ie,"128 BPM    •    4/4");for(let j=0;j<(M?12:6);j++){const k=D[j%6],N=z*128/60,I=.5+.5*Q0((N+j*.23)*ze/(1+j%4));if(M){const C=23+j*50;for(let E=0;E<19;E++)n(E<I*9+6?E>12?ie:k:"#183742",C,231-E*9,36,6);c("#224757",C+17,271,18),x(p0,[[C+17,271],[C+17+14*v0(j),271-14*Q0(j)]],3),s(k,Nt(j+1),C+17,321,18,34,"center")}else{const C=65+j*43;n("#162737",13,C,613,39),n(k,13,C,5,39),s(k,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][j],29,C+25,15);for(let E=0;E<16;E++){const K=108+32*E,Z=(E+2*j)%(j<3?4:3)===0||j>3&&E%7===1;if(n(Z?k:"#2b3e54",K,C+4,29,30),Z)for(let t0=0;t0<8;t0++){const o0=1+11*Ht(v0(t0*34+j));n("#132133a0",K+t0*3+3,C+19-o0,2,o0*2)}}n(p0,108+32*(N%16),C-2,3,43)}}}function q(z,M,D){if(M){A("MẠNG XÓM    /    HẺM 12",b0,"4   ONLINE");const I=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[C,[E,K]]of I.entries()){const Z=C%2?215:23,t0=57+C*60,o0=C%2?b0:d0;n(C%2?"#3d3232":"#14393a",Z,t0,405,52),c(o0,Z+24,t0+26,13),s(o0,E,Z+48,t0+33,15),s(p0,K,Z+102,t0+32,19,283,"left",f)}s($0,"TÂN",24,332);for(let C=0;C<3;C++)c(d0,91+C*15,326-3*v0(z*4-C),4);return}const j=D>.5;U(j?"#231853":"#226db2",j?"#ee8587":"#ffe7a3",0,197),c(j?"#ffeeca":"#ffdc69",451,94,42),j&&c("#493065",435,85,36);for(let I=0;I<3;I++){const C=je((I*257+z*(6+I))%831)-167,E=64+I*28;n("#ffe1c6ae",C,E,151,12),n("#ffe1c6ae",C+26,E-12,79,12)}for(let I=0;I<3;I++)for(let C=0;C<80;C++){const E=129+24*I+8*je(3*v0(C*.15+I)+Q0(C*.71));n(["#616594","#325678","#123d4e"][I],C*8,E,8,205-E)}U("#427f90","#0c263d",192,158);for(let I=0;I<79;I++)n(I%4?"#71c4b6":"#f9b57d",je((I*393+z*9)%640),197+I*43%151,7+I%27,3);const k=208+je(53*v0(.35*z)),N=229+je(3*v0(2*z));for(const I of[-1,1])for(let C=0;C<3;C++)n("#50262f",k+I*(72-C*7)-(I<0?0:72),N+C*6,73-C*7,6);n("#be5132",k-13,N-34,24,34),n("#ee9361",k-7,N-47,16,14),x("#ffdf95",[[k-25,N-44],[k,N-67],[k+26,N-44]]),x(Pe,[[k+6,N-16],[k+93,N-84],[k+126,N-79]],4),x(p0,[[k+126,N-79],[k+141,N+16]],1),c(ie,k+141,N+16,5),s(p0,"BẾN VẮNG",22,36,23),s(p0,"03   /   12",614,36,18,170,"right")}function O(z,M,D,j){if(M){A("TẢI GPU    /    RACK 02",Ne,"TÂN PHÚ TRUNG"),s(p0,"GPU",23,77,18);for(let k=0;k<8;k++){const N=107+k*29,I=ot(D*(1+.037*v0(z+k)));s(d0,Nt(k+1),23,N,17),_(k<6?d0:b0,63,N-13,162,I,13),s(p0,Math.round(100*I)+"%",288,N,17,56,"right")}T(329,73,281,182),L(Ne,329,72,281,180,z,j),L(b0,329,72,281,180,z+2,D*.73),s(p0,Math.round(D*100)+"%",333,307,41),s(Ne,"LOAD",606,303,22,115,"right")}else{A("MẠNG XÓM   /   MESH",d0,"H-3   ↔   CÁT LÁI");for(let I=-9;I<33;I++)x("#142c35",[[0,64+I*26],[640,I*26-240]],5),x("#1c3339",[[I*32,39],[193+I*32,350]],3);const k=I=>[I*640,192+83*v0(I*6.1+1)+21*Q0(I*9)];w("#357499",49,61,k),w("#18516d",46,61,k);const N=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];x(Pe,N,10),x(d0,N,4);for(let I=0;I<6;I++){const C=N[I],E=N[I+1],K=(z*.65+I*.27)%1;c(p0,C[0]+(E[0]-C[0])*K,C[1]+(E[1]-C[1])*K,4)}for(const[I,[C,E]]of N.entries())c(Pe,C,E,13),c(I%2?b0:d0,C,E,7),s(p0,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][I],C,E-20,16,90,"center");n(Pe,22,299,234,37),s(d0,"7 NODES   •   MESH",33,325,17)}}function W(z,M,D){if(A("XƯỞNG MỞ    /    "+(M?"JOBS":"CAD   293"),b0),M)for(const[j,k]of V1.entries()){const N=ot(D[k]),I=83+j*54;s($0,Nt(j+1),20,I,18),s(p0,ba[j],69,I,19,174),_(N===1?d0:b0,246,I-12,240,N,13),s(N?d0:$0,N?Math.round(N*100)+"%":"WAIT",609,I,18,101,"right")}else{T(8,41,640,320);for(let j=0;j<13;j++){const k=226-j*7,N=z*.32+j*.028;w(j===12?p0:j%4?"#367784":Ne,1.8,88,(I,C)=>{const E=C%8<4?122:148;return[281+Q0(N+ze*I)*E,k+v0(N+ze*I)*E*.51]}),S(j===12?p0:b0,281,k-17,51,27,0,ze)}s(b0,"ROTOR",479,103,27),s($0,"11 FINS",482,135,17),s(p0,"Ø 458",482,167,19),x(b0,[[399,146],[430,182],[476,182]],2),s($0,"ISO    /    Z+",24,328,16)}}function F(z,M){if(A("TUTOR    /    "+(M?"PHẢN HỒI":"HÌNH HỌC"),M?d0:b0),M){const D=[[106,138],[316,138],[525,138]];x($0,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let j=0;j<3;j++){const k=(z*.18+j/3)%1,N=106+Math.min(419,Math.max(0,Math.min(k*1088,1088-k*1088-125))),I=138+Math.min(125,Math.max(0,Math.min(k*1088-419,1088-k*1088)));c(b0,N,I,7)}for(const[j,[k,N]]of D.entries())c(Pe,k,N,58),c(d0,k,N,55,3),s(p0,["SENSE","COMPARE","ACT"][j],k,N+7,18,94,"center");s(d0,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{U("#502c58","#c86254",39,312),c("#ffb467",336,188,120);const D=156+v0(2*z)*42;x("#d6765d",[[282,197],[405,D-23],[343,225]]),x("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),x("#733859",[[246,179],[303,146],[365,226]]),x("#fff1c1",[[243,191],[248,103],[299,187]]),x("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),x(p0,[[301,221],[516,D-41],[419,D+57],[359,246]]),x("#eeb591",[[299,223],[518,D-42],[359,245]]),s(p0,"HẠC GIẤY",20,319,23),s(p0,"08 / 12",618,319,19,180,"right")}}function y(z,M){A("QUỸ ĐẠO   /   "+(M?"TRACKING":"FLIGHT"),ie);for(let k=0;k<82;k++)n(k%3?$0:p0,k*31.71%640,42+(k*227+z*(8+k%18))%309,2,2);const D=314+177*Q0(z*.7),j=194+90*v0(z*.7);for(let k=0;k<4;k++)S(k===2?d0:"#27576a",314,194,89+44*k,44+23*k,0,ze);c("#4676ae",314,194,50),c("#192548",333,199,41),c(b0,314+133*Q0(z),194+67*v0(z),12),M?(x(d0,[[0,j],[640,j]],1),x(d0,[[D,39],[D,350]],1),c(p0,D,j,14,2),s(d0,"X  "+je(D),22,304,18),s(d0,"Y  "+je(j),22,328,18)):(h.save(),h.translate(D,j),h.rotate(Math.atan2(90*Q0(.7*z),-177*v0(.7*z))),x(ie,[[-12,-5],[-44,0],[-12,6]]),x(p0,[[-23,-17],[28,0],[-23,17],[-10,0]]),c(Pe,3,0,5),h.restore(),s(p0,"01",20,79,25),_(ie,65,63,116,.72+.12*v0(z),16))}function V(z,M,D){U("#174346","#111525",0,l),h.save(),h.translate(376,189),h.rotate(-.41),h.scale(1,.79);for(let k=0;k<24;k++){const N=z*.071+k*.123,I=45+k*8;S(k%4?"#598987":"#dd985e",0,0,I,I,N,N+4.54),c(k%6?d0:b0,I*Q0(N),I*v0(N),k%3?1:3)}h.restore(),A("HẺM / OS    4.7.1",d0,D?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),h.drawImage(i,467,110,155,71);const j=["Dispatch","Power","Mesh","Cortex","Files"];for(let k=0;k<5;k++){const N=74+k*56;n("#0c1e28",21,N-18,36,31),k?k===4?x(b0,[[27,N-10],[35,N-10],[38,N-7],[51,N-7],[51,N+6],[27,N+6]]):c(k===1?b0:d0,39,N-2,9,2):x(d0,[[30,N-10],[38,N-4],[30,N+3]],2),s(p0,j[k],39,N+27,12,74,"center")}if(n("#07151bf2",99,77,352,214),n("#284048",99,77,352,31),n(b0,99,77,4,31),s(p0,D?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),s($0,"×",431,100,18),s(p0,D?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",f),D){s(d0,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let k=0;k<72;k++){const N=3+27*Ht(v0(k*43.7)*v0(k*.18));n(k<72*(z%7)/7?b0:d0,124+4*k,232-N,2.2,2*N)}}else s(d0,"H-3    •    08 GPU",121,189,18),_(b0,122,216,252,M,18),s(p0,Math.round(100*M)+"%",422,233,17,44,"right"),s($0,"CÀ PHÊ NET    /    MÁY 03",122,267,14);n(Pe,0,330,640,34),s($0,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),s(d0,"GPU   "+Math.round(100*M)+"%",621,352,15,179,"right")}function B(z,M){A("TÂN PHÚ TRUNG",d0,"H-3"),s(p0,"LOOP  01",320,119,41,580,"center");for(let D=0;D<2;D++){const j=166+D*309,k=D?ie:d0,N=26+(D?11:3)*M+.32*v0(z*.51+D)*M;c("#253844",j,312,116,20),S(k,j,312,116,116,k1*.75,k1*(.75+N/50*1.5));for(let I=0;I<31;I++){const C=k1*(.75+I*.05);x($0,[[j+94*Q0(C),312+94*v0(C)],[j+101*Q0(C),312+101*v0(C)]],2)}s(p0,N.toFixed(1)+"°",j,328,46,186,"center"),s(k,D?"RETURN":"FLOW",j,493,30,240,"center")}_(d0,47,558,546,M,20),s(p0,M>.01?"COOLANT   •   "+Math.round(100*M)+"%":"STANDBY",320,642,33,565,"center")}const $=e<0?null:Co(a);function X(z,M){if(h.drawImage($,0,0),!M)return;const D=e%2?"#ffc044":"#85f1cd";n("#112627",20,209,345,129);for(let N=0;N<10;N++)_(D,31+N*30,231,23,M*10-N,40);s("#ffeac1",M===1?"DONE":Math.floor(M*100)+"%",30,328,31);const j=278-131*M,k=492+58*Q0(z*1.9);n(D,390,j,208,2),c(D,k,j,6),c(D,k,j,13,2)}const P=[R,H,G,q,O,W,F,y];function Y(z=0,M={}){var j;const D=ot(M.rack??M.supply??1);if(e>=0){X(z,ot((j=M.fab)==null?void 0:j[V1[e]]));return}if(n(Pe,0,0,u,l),m){T(0,0,u,l);const k=M.net,N=a.endsWith("meter"),I=N?k==null?void 0:k.fiber:k==null?void 0:k.ready;if(A(N?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",I?d0:b0,N?"TÂN   /   03":"VỆ TINH"),N){h.drawImage(i,475,51,138,63);const C=(k==null?void 0:k.repair)||0;w(b0,4,80,E=>[38+E*554,105+E*48+6*v0(E*40+z)+(E>.48&&C<2?100:0)]),s(p0,["LOS","BREAK  84m","TEST","LINK  OK"][C],32,310,54,572)}else{for(let C=0;C<4;C++)S($0,164,194,36+C*29,36+C*29,0,ze);x($0,[[39,194],[289,194]],2),x($0,[[164,69],[164,319]],2);for(let C=0;C<7;C++)c(C?Ne:d0,40+(((k==null?void 0:k.pass)||0)*250+C*38)%250,100+(C*66+79)%183,C?5:11);s(b0,"MÂY  "+((k==null?void 0:k.number)||317),326,113,36),s(p0,(k==null?void 0:k.path)||"Satellite",326,180,43),s(d0,(k==null?void 0:k.status)||"TRACKING",326,226,22,289),s($0,"AUTO  /  H-3",326,298,17),h.drawImage(i,481,258,138,63)}return}if(g?V(z,D,M.home):b?B(z,D):o%8===5?W(z,o>=8,M.fab||{}):o%8===3?q(z,o>=8,ot(M.night)):P[o%8](z,o>=8,D,ot(M.supply??D)),M.net&&(r||g)){const k=M.net;n(Pe,u-227,l-31,227,31),s(k.ready?d0:ie,k.path.toUpperCase()+(k.ready?"   "+k.delay+" ms":"   LAN"),u-14,l-9,17,203,"right")}}return Y(),{canvas:v,update:Y,fullWidth:p}}const at=new j0,ao=a=>a===2?1:a===1?2:4;function wa(a,t){if(a.width<=t)return a;const r=document.createElement("canvas");r.width=t,r.height=Math.max(1,Math.round(t*a.height/a.width));const m=r.getContext("2d");return m.imageSmoothingQuality="high",m.drawImage(a,0,0,r.width,r.height),a.width=a.height=0,r}function ya(a,t){const r=new Map,m=[],g=[],b=[];let i,e,o,v=0,h,u;const l=(A,L)=>t.capture?1/0:A.coarse?L>736?2048:L>330?768:L>156?384:192:L>290?2048:L>125?768:L>50?384:192,p=(A,L,R)=>!A.tex||L>A.width&&R>A.width*.6&&(!A.model||A.tex.image.width<A.model.fullWidth);function d(A){var L,R;A.pending=null,A.tex&&(A.tex.dispose(),A.photo?(R=(L=A.tex.image).close)==null||R.call(L):A.tex.image.width=A.tex.image.height=0,v-=A.bytes,A.tex=A.model=null,A.slot.value=null)}function f(A,L,R,H=!1){A.tex=new cn(L),A.tex.anisotropy=4,A.width=R,A.slot.value=A.tex,A.photo=H,A.bytes=L.width*L.height*4,v+=A.bytes,A.updated=-1/0}async function n(A){if(typeof createImageBitmap=="function"){const R=await fetch(A);if(!R.ok)throw Error("Unavailable print");return createImageBitmap(await R.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const L=new Image;return L.decoding="async",L.src=A,await L.decode(),L}function s(A,L){var H;if(((H=A.pending)==null?void 0:H.width)>=L)return;const R={width:L};A.pending=R,n(va(A.name,L)).then(G=>{var q;if(A.pending!==R){(q=G.close)==null||q.call(G);return}d(A),f(A,G,L,!0)}).catch(()=>{A.pending===R&&(A.pending=null,A.fallback=!0)})}function c(A,L){var G;const{name:R}=A;A.tex&&d(A),A.model=R.startsWith("nine-")?Qo(R,L):xa(R,L);const H=((G=A.model)==null?void 0:G.canvas)??wa(a(R,L),L);f(A,H,L)}function x(A,L){if(A.model&&(A.updated===-1/0||i<A.updated||L<14&&i-A.updated>(L<4?.083:.204))){const{home:R}=A;A.updated=i,A.model.update(i,{...o,home:R})!==!1&&(A.tex.needsUpdate=!0)}}function w(A,L,R){const H=L+(L==="club-screenOS"&&R?"@home":"");r.has(H)||r.set(H,{name:L,home:R,slot:{value:null},last:-1});const G=r.get(H),q=!t.capture&&typeof Image<"u"&&Image.prototype.decode&&ha.has(L);G.baked=q,G.coarse=q&&!oo.has(L),A.material.uniforms.print=G.slot;const O=A.geometry.parameters.width,W=new j0(0,0,1).applyQuaternion(A.quaternion);t.capture||m.push({entry:G,span:O,forward:W,position:A.position}),A.onBeforeRender=(F,y,V)=>{if(at.subVectors(V.position,A.position),at.dot(W)<0)return;const B=Math.max(.1,at.length()),$=O*F.domElement.height*V.projectionMatrix.elements[5]/(2*B),X=G,P=l(X,$);if(X.last=e,p(X,P,$)){if(X.baked&&!X.fallback){s(X,P);return}h?X.queued!==e?(X.queued=e,X.score=$,X.wanted=P,g.push(X)):$>X.score&&(X.score=$,X.wanted=P):c(X,P)}x(X,B)}}function S(A,L){if(b.length=0,!A)return;const R=h.domElement.height*L.projectionMatrix.elements[5]*.5,H=Math.sin(A.exit),G=Math.cos(A.exit),q=new Map;for(const{entry:O,span:W,forward:F,position:y}of m){at.set(A.x-y.x,1.65-y.y,A.z-y.z);const V=at.length();if(V>68||at.dot(F)<-2.7||V>12&&H*at.x+G*at.z<V*.4-3.25)continue;const B=W*R/Math.max(1,V-1);if(B<(V<14?10:V<42?24:30))continue;const $=q.get(O);$?($.px=Math.max(B,$.px),$.dist=Math.min(V,$.dist)):q.set(O,{e:O,px:B,dist:V})}for(const O of q.values()){const{e:W,px:F,dist:y}=O;W.berth=A,W.priority=F+(y<14?180:0);const V=F<102?192:F<204?384:F<425?768:2048;O.width=Math.min(l(W,F),V),p(W,O.width,F)&&b.push(O)}b.sort((O,W)=>O.e.priority-W.e.priority)}function U(A,L,R,H,G){var W;if(e=A,i=L,o=R,h=t.capture?null:H,!h)return;const q=(W=t.body)==null?void 0:W.bike,O=q!=null&&q.sky&&(q.phase==="down"||q.phase==="dismount")?q.to:null;u!==O&&(u=O,S(O,G)),O&&q.phase==="dismount"&&(b.length=0)}function T(){var R;if(!g.length&&!b.length)return;g.length>1&&g.sort((H,G)=>G.score-H.score);const A=performance.now()+(t.tier===0?1.6:2.5);let L=0;for(let H=0;H<4;H++){let G,q;if(L<g.length)G=g[L++],q=G.wanted;else if(b.length){const O=b.pop();if(G=O.e,q=O.width,!p(G,q,O.px))continue;if(G.baked&&!G.fallback){s(G,q);continue}}else break;if(c(G,q),x(G,0),(R=h.initTexture)==null||R.call(h,G.tex),performance.now()>=A)break}g.length=0}function _(A=!1){if(A){g.length=b.length=0,u=h=null;for(const q of r.values())d(q),q.queued=-1;return}h&&T();const L=[14,32,60][t.tier]*1048576;if(v<=L)return;const R=e-ao(t.tier),H=q=>u&&q.berth===u?q.priority:0,G=[...r.values()].filter(q=>q.tex&&q.last<=R).sort((q,O)=>H(q)-H(O)||q.last-O.last);for(const q of G)if(d(q),v<=L)break}return{bind:w,begin:U,trim:_}}function ka(a,t,r,m,g){const b=new pe;b.name="Street rain and bathroom plumbing",a.add(b);function i(l,p){const d=[];for(let s=0;s<l;s++){let c,x,w=m();if(p){let S=m()*6.2832,U=Math.sqrt(m())*.119;c=U*Math.cos(S),x=U*Math.sin(S)}else s%3===0?(c=3+m()*27,x=-24.07-m()*16):(c=15.45+m()*3.52,x=-14.89+m()*29.73);d.push(c,w,x,c,w,x)}const f=new lt;f.setAttribute("position",new Ke(d,3));const n=new yo(f,r(t,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",g+`uniform float rain,shower;
   uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float seed=fract(43.329*position.x+15.274*position.z);
    vec3 p;glint=vec3(.61,.8,1.);
    ${p?`// Downward nozzle velocity, ballistic flight to the shower floor.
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
   }`,{depthTest:!0,transparent:!0,blending:Y1}));return n.frustumCulled=!1,n.renderOrder=3,b.add(n),n}const e=i(7100,!1),o=i(1220,!0),v=new lt,h=[];for(let l=0;l<72;l++)h.push(m(),m(),m());v.setAttribute("position",new Ke(h,3));const u=new _n(v,r(t,"in float alpha;out vec4 col;void main(){vec2 p=gl_PointCoord-.5;col=vec4(1.,.84,.69,alpha*(1.-smoothstep(.0,.25,dot(p,p))));}",`uniform float time;out float alpha;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   vec3 pos=vec3(15.736,1.12,5.604)+vec3(.145*cos(a)*position.x+h*h*.153,h*.735,.14*sin(a)*position.x+.047*sin(time*2.+a+h*3.2));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.028*(1.-h)*smoothstep(0.,.14,h);
  }`,{depthTest:!0,transparent:!0,blending:Y1}));return u.frustumCulled=!1,u.renderOrder=3,b.add(u),{group:b,update(){e.visible=t.rain.value>.002,o.visible=t.shower.value>.01}}}const Ma={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1]};function za(a,t){const r=[],m=[];let g=0,b=0,i=0;const{w:e,h:o,finish:v,kind:h}=a,u=e/2,l=h==="roller",p=h==="frosted",d=h==="panel",f=h==="bamboo",n=a.axis==="x"?-Math.PI/2:0;function s(H,G,q,O,W){H.translate(q,O,W).rotateY(n).translate(a.x,a.y,a.z);const F=.92+.13*(.5+.5*Math.sin(1.82*g));r.push({g:H,o:{},mat:Ma[G],gain:F}),g+=H.attributes.position.count}function c(H,G,q,O,W,F,y,V=0){const B=new de(W,F,y);V&&B.rotateX(V),s(B,H,G,q,O)}function x(H,G,q,O,W,F,y="n",V=8){const B=new te(W,W,F,V);y==="n"&&B.rotateX(Math.PI/2),y==="u"&&B.rotateZ(Math.PI/2),s(B,H,G,q,O)}function w(H){i=H,b=g}function S(){m.push({leaf:i,first:3*b,last:3*g})}c(l?"dark":"metal",0,o-.036,0,e+.065,.078,l?.198:.118);for(const H of[-1,1]){const G=H*(u+.008);c("dark",G,o*.5,0,.031,o,.081),c(p?"silver":f?"wood":v,G,o*.5,0,.023,o,.097),c("dark",0,o-.08,H*.037,e,.015,.022),l&&c("metal",G,o-.126,0,.062,.21,.163)}if(l){w(0);const H=Math.ceil((o-.101)/.097),G=(o-.101)/H;for(let q=0;q<H;q++){const O=.095+G*(q+.5);c(q===4||q===5?"cream":q===6?"rust":v,0,O,0,e-.018,G+.001,.034,.082),c(q%9===7?"rust":"metal",0,O-G*.406,0,e-.025,.014,.052);for(const F of[-1,1])if(q%4===1&&x("dark",F*(u-.043),O,0,.008,.048,"n",6),q>H-6&&q<H-2)for(let y=1;y<14;y++)c("dark",F*u*(y-.083)/14,O,0,u/18,.021,.041)}c("metal",0,.071,0,e-.012,.087,.084),c("rubber",0,.019,0,e-.022,.031,.042),x("brass",0,.073,0,.034,.108,"n",12);for(const q of[-1,1]){for(const O of[-.36,.36]){for(const W of[-1,1])x("rust",O+.09*W,.079,.059*q,.013,.048);x("silver",O,.079,.083*q,.014,.202,"u")}c("rubber",0,.073,q*.055,.022,.004,.007)}S()}else for(const H of f?[1]:[-1,1]){w(H);const G=f?e-.019:u-.013,q=f?0:H*(u*.5+.002),O=p?H*.038:0,W=p?"silver":f?"wood":h==="gate"?"dark":v;if(h==="gate"){for(let y=1;y<=13;y++){const V=q+G*(y/14-.5);c(y%4?"metal":"rust",V,o*.5,0,.024,o-.131,.025),c("ochre",V,o-.237,0,.032,.163,.036)}for(const y of[.22,.9,1.12,o-.33])c(v,q,y,0,G,.06,.051);c("metal",q,1,0,G,.165,.029);for(let y=0;y<10;y++)c(y%2?"dark":"ochre",q+G*((y+.5)/10-.5),1,0,G*.097,.154,.036)}else if(p){c("frosted",q,o*.5,O,G-.05,o-.099,.017);for(let y=1;y<=12;y++)c("frosted",q+G*(y/13-.5),o*.5,O,.009,o-.103,.024);for(let y=0;y<3;y++)c("cream",q,1.31+.043*y,O,G-.028,.018,.027)}else if(f){c("wood",q,o/2,0,G-.022,o-.045,.019);const y=G/19;for(let V=0;V<19;V++){const B=q+y*(V-9);c("wood",B,.567,0,y-.003,1.03,.031),c("wood",B,1.681,0,.023,o-1.18,.034),V%2===1&&c("mint",B,1.54,0,.032,.195,.037)}for(const V of[.157,.902,1.094,1.492,1.586,2.08])c("wood",q,V,0,G,.047,.044);for(let V=0;V<15;V++)c("wood",q,1.198+V*.069,0,G-.045,.046,.03,.397)}else{c(d?"wood":v,q,o/2,0,G-.025,o-.056,.039);for(const y of[-1,1]){const V=y*.026,B=d?"wood":"metal";c(v,q,.588,V,G-.106,.914,.021),c(v,q,(o+1.059)/2,V,G-.106,o-1.25,.02);for(const $ of[.135,1.041,o-.112])c(B,q,$,y*.038,G-.069,.032,.018);d||c("cream",q,1.197,y*.038,G-.056,.067,.012),c("dark",q,o-.526,y*.04,G*.71,.548,.014);for(let $=0;$<8;$++)c($===6&&!d?"rust":v,q,o-.743+$*.064,y*.056,G*.697,.045,.021,.423*y);for(let $=0;$<3;$++)c("metal",q+($-1)*G*.24,.616,y*.036,.015,.707,.013);for(const $ of[-1,1])for(const X of[.18,.993,o-.155])x("brass",q+$*(G*.5-.091),X,y*.038,.008,.011,"n",6)}}for(const y of[-1,1])c(W,q+y*(G/2-.021),o/2,O,.042,o-.025,p?.03:.075),c(W,q,y<0?.061:o-.049,O,G,.076,p?.036:.076);const F=f?u-.106:p?q-G*.5+.061:H*.092;if(!p||H===-1)for(const y of[-1,1]){const V=p?"silver":"brass";c("dark",F,1.036,O+y*.04,.059,.372,.016);for(const B of[.9,1.175])x(V,F,B,O+y*.065,.016,.052);x(V,F,1.037,O+y*.091,.015,.318,"v",10),p||x("brass",F,.805,y*.044,.022,.019,"n",12)}S()}const[[,U]]=Mt({parts:r}),T=U.attributes.position,_=T.array.slice();T.setUsage(Ce),U.boundingSphere=new t1(new j0(a.x,a.y+o/2,a.z),Math.hypot(e*(f?1.53:1.04),o*.55));const A=new E0(U,t);A.name="Door • "+a.name;let L=-1;function R(H){if(H===L)return!1;L=H;const G=l?1:a.axis==="x"?2:0;for(const{leaf:q,first:O,last:W}of m){const F=Vo(a,q,H);for(let y=O+G;y<W;y+=3)T.array[y]=l?Math.min(_[y]+F,a.y+o-.024):_[y]+F}return T.clearUpdateRanges(),T.addUpdateRange(m[0].first,T.array.length-m[0].first),T.needsUpdate=!0,H===0||H===1}return R(1),{mesh:A,move:R}}function Pa(a,t){const r=Fo.map(g=>za(g,t)),m=new pe;m.name="Shutters and gates";for(const{mesh:g}of r)m.add(g);return a.add(m),function(b){var e;let i=!1;for(let o=0;o<r.length;o++)r[o].move(((e=b==null?void 0:b.list[o])==null?void 0:e.f)??1)&&(i=!0);return i}}function ja(a,t){const r=new Gn().copy(new ct(.315,.315));let m=[];for(let i of[-1,1])for(let e=0;e<5;e++)m.push(21.43+e*1.11,2.524,-10+i*2.693);r.setAttribute("centre",new Ft(new Float32Array(m),3)),r.instanceCount=10;const g=new E0(r,new we({uniforms:t,side:it,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
 void main(){float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float blade=smoothstep(-.025,.015,sin(7.*(a+.74*r-rotor*(1.+.017*sin(delay))+delay)));
 float screen=step(.89,cos(31.*r))+step(.995,cos(a*6.));vec3 x=mix(vec3(.008),vec3(.05,.11,.13)*(1.+.6*cos(a-1.)),blade);
 if(r<.23||r>.935||screen>.3)x=vec3(.044,.053,.056)*(1.+.8*cos(a));
 if(r>.88&&r<.925)x=vec3(.018,1.6,2.3)*supply;gl_FragColor=vec4(x,1.);}`}));g.frustumCulled=!1,a.add(g);const b=new fn(new te(.092,.092,2.39,20),new we({uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let i=0;i<2;i++)b.setMatrixAt(i,new re().makeTranslation(26.84,1.705,-10+(i?-.677:.677)));a.add(b)}const Sa={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function Aa(a,t){const r=[],m=[],g=Math.PI;let b=0;function i(w,S){S.translate(An,0,0),r.push({g:S,o:{},mat:Sa[w],gain:.932+.061*Math.cos(b)}),b+=S.attributes.position.count}function e(w,S,U,T,_,A,L,R=0,H=0,G=0){const q=new de(_,A,L);(R||H||G)&&q.applyMatrix4(new re().makeRotationFromEuler(new ft(R,H,G))),i(w,q.translate(S,U,T))}function o(w,S,U,T,_=7){const A=new j0(...U).sub(new j0(...S)),L=new te(T,T,A.length(),_);L.applyQuaternion(new e1().setFromUnitVectors(new j0(0,1,0),A.normalize())),i(w,L.translate(...S.map((R,H)=>(R+U[H])*.5)))}function v(w,S,U,T,_,A,L=!1){const R=new Ct(_,A,4,16);L&&R.rotateY(g/2),i(w,R.translate(S,U,T))}e("black",0,1.043,0,2.042,.276,8.379),e("blue",0,1.189,0,2.264,.143,8.611),e("cream",0,1.255,0,2.299,.053,8.61),e("black",0,.712,0,1.652,.592,2.419),e("oxblood",0,2.172,-1.597,1.686,1.831,5.105),e("cream",0,2.056,-1.615,1.714,.202,5.115),e("metal",0,3.106,-1.611,1.771,.109,5.236),e("black",0,3.181,-.311,.55,.116,.511),o("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),o("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const w of[-3.282,-1.956]){o("black",[0,3.132,w],[0,3.199,w],.571,16);for(let S=-6;S<=6;S++)e("metal",S*.079,3.205,w,.029,.042,2*Math.sqrt(.296-(S*.079)**2))}e("red",0,2.421,2.143,2.107,2.309,2.361),e("metal",0,3.604,2.166,2.236,.116,2.688),e("cream",0,2.05,2.141,2.144,.217,2.395),e("red",0,1.854,3.735,2.005,1.151,.923),e("cream",0,2.384,3.756,2.026,.093,.936),e("red",0,3.629,3.401,2.281,.061,.404,-.116),e("black",0,2.995,3.355,1.914,.881,.08);for(const w of[-1,1]){e("glass",w*.473,2.997,3.401,.864,.789,.025),e("black",w*1.075,2.994,2.437,.067,.908,1.363),e("glass",w*1.118,2.995,2.437,.033,.804,1.261),e("silver",w*1.136,2.987,2.477,.026,.828,.047),e("metal",w*1.084,2.417,1.384,.094,1.989,.638),e("blue",w*1.147,2.418,1.384,.037,1.947,.574),e("glass",w*1.172,2.965,1.384,.023,.819,.453),o("silver",[w*1.178,2.163,1.538],[w*1.178,2.163,1.296],.019),o("black",[w*.799,2.574,3.432],[w*.32,3.124,3.432],.016),o("metal",[w*.194,2.971,3.434],[w*.548,3.349,3.434],.017),o("cream",[w*.805,3.636,2.69],[w*.805,3.712,2.69],.061),o("brass",[w*.805,3.736,2.526],[w*.805,3.736,2.996],.052),o("black",[w*.805,3.736,2.996],[w*.805,3.736,3.081],.093),e("cream",w*.471,1.859,4.209,1.043,.172,.029,0,0,w*.376),e("cream",1.013*w,2.045,3.755,.035,.212,.913);const S=.692*w;o("black",[S,2.146,4.18],[S,2.146,4.288],.138,12),v("silver",S,2.146,4.296,.132,.021),o("lamp",[S,2.146,4.284],[S,2.146,4.303],.113,12),o("black",[S,1.658,4.212],[S,1.658,4.271],.068,10),o("marker",[S,1.658,4.261],[S,1.658,4.274],.049,10),o("marker",[S,2.774,-4.219],[S,2.774,-4.134],.084,10);for(let T=0;T<5;T++){const _=.457-T*.998;e("metal",w*.864,2.588,_,.046,.764,.904),e("black",w*.897,2.588,_,.022,.671,.824),e("red",w*.866,1.632,_,.056,.537,.906);for(let A=0;A<7;A++)e(A===1?"rust":"blue",w*.921,2.319+.091*A,_,.064,.035,.785,0,0,.28*w);e("silver",w*.899,1.823,_,.023,.031,.21)}for(let T=0;T<7;T++){const _=.823-.802*T;o("metal",[1.095*w,1.263,_],[1.095*w,2.105,_],.019),o("rust",[1.095*w,1.27,_],[1.095*w,1.407,_],.047)}o("yellow",[w*1.095,2.105,-4.067],[w*1.095,2.105,.839],.026);for(let T=0;T<4;T++)e("silver",w*1.134,.518+T*.201,1.396,.127,.047,.534);o("yellow",[w*1.185,1.154,1.829],[w*1.185,2.396,1.829],.022),o("rust",[w*.89,.671,-1.051],[w*.89,.671,1.05],.155,10),e("red",0,.856,w*4.206,2.164,.589,.174),e("black",0,.529,w*4.259,1.917,.182,.099),e("black",0,.785,w*4.484,.324,.35,.453),e("rust",0,.782,w*4.669,.42,.29,.129);for(let T=-4;T<=4;T++)e(T%2?"yellow":"black",T*.226,.661,w*4.311,.222,.19,.037,0,0,-.482);for(const T of[-1,1])o("black",[T*.698,.965,w*4.27],[T*.698,.965,w*4.511],.088),o("metal",[T*.698,.965,w*4.506],[T*.698,.965,w*4.57],.15,10),o("rubber",[T*.392,.939,w*4.26],[T*.346,.536,w*4.497],.027),o("brass",[T*.346,.526,w*4.497],[T*.386,.484,w*4.468],.038);const U=w*2.537;e("metal",0,.8,U,1.673,.248,2.286);for(const T of[-1,1]){e("metal",T*.94,.621,U,.145,.232,1.751);for(let _=0;_<4;_++)e("rust",T*.951,.711+_*.063,U,.174,.037,.726-_*.097);e("metal",T*.929,.848,U,.212,.097,.434)}}e("black",0,2.108,4.242,.778,.323,.061);for(const w of[-1,1]){const S=w*.139;for(const U of[1.99,2.225])e("cream",S,U,4.282,.18,.033,.026);e("cream",S+.085,2.107,4.283,.032,.238,.024),w<0?e("cream",S-.085,2.107,4.283,.032,.238,.024):e("cream",S,2.107,4.283,.181,.028,.022)}const h=.397,u=.219+h;for(const w of[-3.319,-1.755,1.755,3.319]){const S=b*3;o("black",[-.718,u,w],[.718,u,w],.087,8);for(const U of[-1,1]){o("black",[.465*U,u,w],[.654*U,u,w],h,16),v("silver",U*.604,u,w,.368,.032,!0),o("rust",[.652*U,u,w],[.745*U,u,w],.148,9);for(let T=0;T<8;T++){const _=T*g/4;o("metal",[U*.691,u+.134*Math.sin(_),w+.134*Math.cos(_)],[U*.691,u+.344*Math.sin(_),w+.344*Math.cos(_)],.033,5)}e("yellow",.716*U,u+.276,w,.022,.094,.062)}m.push({first:S,last:b*3,z:w})}const[[,l]]=Mt({parts:r}),p=l.attributes.position,d=l.attributes.normal,f=p.array.slice(),n=d.array.slice();p.setUsage(Ce),d.setUsage(Ce),l.boundingSphere=new t1(new j0(An,1.92,0),5.38);const s=new E0(l,t);s.name="Hẻm Tàu • 03",a.add(s);let c=NaN;function x(w,S){const{z:U}=ea(w);if(c===U)return;const T=(U+33.81)/h,_=Math.cos(T),A=Math.sin(T);for(let L=2;L<m[0].first;L+=3)p.array[L]=f[L]+U;for(const L of m)for(let R=L.first+1;R<L.last;R+=3){const H=f[R]-u,G=f[R+1]-L.z;p.array[R]=u+_*H-A*G,p.array[R+1]=U+L.z+_*G+A*H,d.array[R]=_*n[R]-A*n[R+1],d.array[R+1]=_*n[R+1]+A*n[R]}d.clearUpdateRanges(),d.addUpdateRange(m[0].first,d.array.length-m[0].first),p.needsUpdate=d.needsUpdate=!0,l.boundingSphere.center.z=U,c=U}return x(0),x}const Ia={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},$t=.646,Q1=.636,gt=(...a)=>new j0(...a),_e=(a,t,r)=>{const m=Math.min(1,Math.max(0,(r-a)/(t-a)));return m*m*(3-2*m)};function Na(){const a=[],t=[];let r=0;function m(u,l,p,d,f){u.translate(p,d,f),a.push({g:u,mat:Ia[l],gain:1,o:{}}),r+=u.attributes.position.count*3}function g(u,l,p,d,f,n,s){m(new de(f,n,s),u,l,p,d)}function b(u,l,p,d,f,n,s=!1,c=12){const x=new te(f,f,n,c);s&&x.rotateZ(Math.PI/2),m(x,u,l,p,d)}function i(u){const l=r,p=new re;return u(),t.push({start:l,end:r,m:p}),p}const e=Jo.map((u,l)=>{const p=l%2?"orange":"yellow",d=i(()=>{b("iron",0,-.098,0,.179,.188),g(p,0,-.013,0,.284,.184,.213),b("wire",0,0,0,.14,.324,!0,18);for(const x of[-1,1])b("silver",x*.162,0,0,.103,.038,!0)}),f=[$t,Q1].map((x,w)=>i(()=>{g(p,0,x/2,0,.144,x,.118),g("iron",0,x*.518,-.067,.099,x*.639,.022),b("wire",-.084,x*.516,.017,.018,x*.839,!1,7),b("silver",.094,x*.509,0,.022,x*.712,!1,7),b("brass",.094,x*.647,0,.028,x*.215);for(const S of[.135,x-.139])g("wire",0,S,0,.218,.03,.129);b("iron",0,x,0,w?.099:.128,.206,!0,16);for(const S of[-1,1])b(p,S*.113,x,0,w?.073:.109,.033,!0),b("silver",S*.133,x,0,.049,.021,!0),b("wire",S*.149,x,0,.022,.013,!0,6)})),n=i(()=>{b("iron",0,-.088,0,.076,.114),b("silver",0,-.143,0,.069,.066),g("wire",0,-.183,0,.234,.064,.143),g("led",0,-.182,.073,.057,.014,.006),g("led",0,-.182,-.073,.057,.014,.006)}),s=[-1,1].map(x=>i(()=>{g("silver",0,-.238,0,.026,.105,.059),g("brass",-x*.01,-.28,0,.02,.023,.059)})),c=i(()=>{g("wire",0,0,0,.138,.025,.133),g("silver",0,.014,0,.103,.006,.092);for(const x of[-1,1])g("brass",0,0,x*.066,.104,.012,.007)});return{cell:u,base:d,links:f,wrist:n,fingers:s,die:c}}),o=[-1,1].map(u=>i(()=>{g("face",0,1.2,0,.104,2.388,.937);for(const l of[-1,1]){g("enamel",l*.052,.626,0,.028,.952,.81),g("wire",l*.052,1.794,0,.031,.744,.805);for(let p=0;p<8;p++)g("iron",l*.075,1.51+p*.082,0,.032,.047,.769);g("chalk",l*.057,1.27,0,.024,.089,.942),g("wire",l*.081,1.269,0,.027,.021,.941);for(let p=0;p<8;p++)g(p%2?"yellow":"wire",l*.057,.12,(p-3.5)*.111,.03,.087,.111);g("brass",l*.087,.911,-u*.337,.038,.332,.039),g("hot",l*.058,2.229,-u*.301,.015,.018,.236)}g("wire",0,1.2,-u*.472,.114,2.395,.022)})),v=i(()=>{for(let u=0;u<5;u++){const l=u*.127;g(u===0?"led":"silver",.532*Math.cos(l),.532*Math.sin(l),0,.034,.048,.049)}}),[[,h]]=Mt({parts:a});return h.boundingSphere=new t1(gt(38.16,1.43,29.15),9.87),{g:h,bones:t,arms:e,door:o,halo:v}}function La(a,t){const{base:r,links:m,wrist:g,fingers:b,die:i,cell:[e,o,v]}=a,h=_e(.035,.081,t)-_e(.532,.58,t),u=_e(.143,.449,t)-_e(.641,.951,t),l=_e(.082,.207,t)-_e(.385,.509,t)+_e(.582,.708,t)-_e(.891,1,t),p=gt(e,1.495,o-.417*v),d=gt(e+1.028*(u-.5),1.419+.316*l,o+.295*v),f=d.clone().sub(p),n=f.length();f.divideScalar(n);const s=gt(f.z,0,-f.x).normalize(),c=gt().crossVectors(f,s),x=($t*$t-Q1*Q1+n*n)/(2*n),w=p.clone().addScaledVector(f,x).addScaledVector(c,Math.sqrt(Math.max(0,$t*$t-x*x)));function S(T,_,A){const L=gt().subVectors(A,_).normalize();T.makeBasis(s,L,gt().crossVectors(s,L)).setPosition(_)}r.makeRotationY(Math.atan2(f.x,f.z)).setPosition(p),S(m[0],p,w),S(m[1],w,d),g.makeTranslation(d.x,d.y,d.z);for(let T=0;T<2;T++)b[T].makeTranslation(d.x+(T*2-1)*(.116-.027*h),d.y,d.z);const U=t>.065&&t<.551;i.makeTranslation(U?d.x:e-.514,U?d.y-.297:1.12,d.z)}function Ta(a,t){const{g:r,bones:m,arms:g,door:b,halo:i}=Na(),e=new E0(r,t);e.name="Assembly • two-link arms, transfer halo and secure sliding gate",a.add(e);const{position:o,normal:v}=r.attributes;o.setUsage(Ce),v.setUsage(Ce);const h=o.array,u=v.array,l=h.slice(),p=u.slice();let d=null,f=0,n=0,s=0,c=!0;function x(w,S={}){var R;const U=d===null?0:Math.min(.12,Math.max(0,w-d));d=w;const T=S.authorized?1:0,_=s;s+=Math.max(-U*1.73,Math.min(U*1.73,T-s));const A=Math.min(1,Math.max(0,S.supply??1));n+=U*A*(S.chips?.364:.214),f+=U*A*(S.upload?3.3:.415);const L=(R=S.body)==null?void 0:R.p;if(!(!c&&L&&(L.x<21||L.z<10||L.z>46))&&!(!c&&!A&&s===_)){c=!1;for(let H=0;H<g.length;H++)La(g[H],(n+H*.284)%1);for(let H=0;H<2;H++)b[H].makeTranslation(45.6,0,29+(H*2-1)*(.475+_e(0,1,s)*.979));i.makeRotationZ(f).setPosition(40.593,1.5,32.592);for(const{start:H,end:G,m:q}of m){const O=q.elements;for(let W=H;W<G;W+=3){const F=l[W],y=l[W+1],V=l[W+2],B=p[W],$=p[W+1],X=p[W+2];for(let P=0;P<3;P++)h[W+P]=F*O[P]+y*O[P+4]+V*O[P+8]+O[P+12],u[W+P]=B*O[P]+$*O[P+4]+X*O[P+8]}}o.needsUpdate=v.needsUpdate=!0}}return x(0),x}function Ra(a,t,r){const m=[],g=[];function b(l,p,d,f){m.push(...p,...d,...f),g.push(l,l,l)}function i(l,p,d,f){const n=f.map(([c,x])=>[p-d/2,x,c]),s=f.map(([c,x])=>[p+d/2,x,c]);for(let c=0;c<n.length;c++){const x=(c+1)%n.length;b(l,n[c],s[c],s[x]),b(l,n[c],s[x],n[x]),c>0&&x>0&&(b(l,n[0],n[c],n[x]),b(l,s[0],s[x],s[c]))}}for(const l of[-.59,.59])i(0,0,.119,[[l-.225,.13],[l,0],[l+.225,.13],[l+.225,.39],[l,.52],[l-.225,.39]]);i(1,0,.342,[[-.315,.225],[.115,.225],[.746,.54],[.746,.71],[.024,.73]]),i(1,0,.246,[[-.662,.24],[-.326,.37],[-.406,1.022],[-.612,1.022]]),i(2,0,.377,[[-.045,.725],[.237,.714],[.108,1.304],[-.15,1.304]]);for(const l of[-1,1])i(0,l*.173,.102,[[-.153,.259],[.155,.717],[-.236,.573]]),i(2,l*.181,.106,[[-.468,1.007],[-.116,1.03],[-.067,1.306]]);i(3,0,.238,[[-.165,1.304],[.081,1.304],[.115,1.48],[.04,1.603],[-.12,1.603],[-.195,1.49]]),i(4,0,.495,[[.477,.707],[.883,.707],[.883,1.182],[.477,1.182]]);function e(l,p,d,f,n,s){const c=[-f/2,d-n/2,p],x=[f/2,d-n/2,p],w=[f/2,d+n/2,p],S=[-f/2,d+n/2,p];b(l,c,x,w),b(l,w,S,c),b(l,c,S,[-f/2,d,p-s*.106]),b(l,w,x,[f/2,d,p-s*.106])}e(5,-.634,.946,.262,.118,-1),e(6,.765,.613,.252,.098,1);const o=new lt;o.setAttribute("position",new Ke(m,3)),o.setAttribute("piece",new A1(g,1)),o.computeVertexNormals();const v=l=>new Ft(new Float32Array(r*l),l).setUsage(Ce);o.setAttribute("trim",v(2));const h=new we({glslVersion:S1,side:it,uniforms:t,vertexShader:`
   in float piece;
   in vec2 trim;
   uniform vec3 sun,sunlight;
   uniform float night;
   out vec3 lit;
   void main(){
    float kind=floor(trim.x/3.);
    vec3 p=position,paint=instanceColor,cargo=paint;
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
    vec3 n=mat3(instanceMatrix)*normal;
    vec3 albedo=vec3(.025,.032,.033);
    if(piece==1.)albedo=paint;
    if(piece==2.)albedo=kind==2.?paint*.67:mix(vec3(.025,.046,.065),paint,.17);
    if(piece==3.)albedo=mix(paint,vec3(.88,.79,.56),.61);
    if(piece==4.)albedo=cargo;
    lit=albedo*(mix(vec3(.27,.32,.42),vec3(.052,.077,.11),night)
                +.24*sunlight*max(0.,dot(n,sun)));
    if(piece>=5.){
     float front=dot(-instanceMatrix[2].xyz,normalize(cameraPosition-wp.xyz));
     vec3 head=kind==0.?vec3(1.,.69,.34):vec3(.77,.93,1.);
     lit=piece==5.?head*(2.3+9.7*pow(max(0.,front),2.))
                  :vec3(1.,.022,.006)*(2.+trim.y*6.);
    }
    gl_Position=projectionMatrix*viewMatrix*wp;
   }`,fragmentShader:`in vec3 lit;out vec4 color;
   void main(){color=vec4(lit,1.);}`}),u=new fn(o,h,r);return u.name="Skyway · distant",u.count=0,u.frustumCulled=!1,u.instanceColor=v(3),u.instanceMatrix.setUsage(Ce),a.add(u),u}function Da(a){if(a.userData.monitor)return!1;const{x:t,y:r,z:m}=a.position;return r>=8?!0:!(a.matrixWorld.elements[9]>(r<3.2?0:.08)||m>-15&&m<15&&(t>-8&&t<14.1||t>20.1&&t<28.1||t>32&&t<42)||m>15&&m<23&&t>14&&t<20.1&&(r<3.2||m>17)||m>24&&t>28||m>23&&t>-8&&t<13.15&&(m<29||m>39))}function Ua(){const a=Oo(K1[0],K1[0]).traffic,t=Math.ceil(Pn),r=Pn/t;for(const m of[-1,1]){const g=new Float32Array(t+1);for(let b=0;b<t;b++)g[b+1]=g[b]+r/Math.min(m>0?7.38:7.71,qo((b+.5)*r,m));for(const b of a)if(b.dir===m){const i=Math.floor(b.s/r);b.clock=g,b.phase=g[i]+(g[i+1]-g[i])*(b.s/r-i)}}return m=>{for(const g of a){const b=g.clock,i=b[t],e=((g.phase+m*g.dir)%i+i)%i;let o=0,v=t;for(;v-o>1;){const h=o+v>>1;b[h]<=e?o=h:v=h}g.speed=r/(b[v]-b[o]),g.s=r*o+(e-b[o])*g.speed}return a}}function Ca(a,t,r,m){const g={},b={},i={},e=new ft(0,0,0,"YXZ"),o=new re;let v,h;return(u,l,p,d)=>{if(v&&(v.visible=!1,v.count=0),!p||!d||!Da(p))return;const f=(u==null?void 0:u.traffic)??(h??(h=Ua()))(l);for(const n of f){if(n.visible)continue;const{s,dir:c,style:x,speed:w}=n,S=.078*Math.sin(x*13.18)+.032*Math.sin(s*.32);if(C1(s,c*(Eo+S),c,g),!P1(d,g.x,g.y+.82,g.z,null))continue;C1(s+c*.59,0,c,b),C1(s-c*.59,0,c,i);const U=Math.asin((b.y-i.y)/1.18),T=b.yaw-i.yaw,_=Math.atan2(Math.sin(T),Math.cos(T))/1.18,A=Math.atan(w*w*_/9.81);o.makeRotationFromEuler(e.set(U,g.yaw,A)).setPosition(g.x,g.y,g.z),v??(v=Ra(a,t,r.length));const L=v.count++;v.setMatrixAt(L,o),v.setColorAt(L,r[x]);const R=n.kind==="delivery"?2:n.kind==="scooter"?1:0;v.geometry.attributes.trim.setXY(L,R*3+x%3,m(n,l))}v!=null&&v.count&&(v.visible=!0,v.instanceMatrix.needsUpdate=v.instanceColor.needsUpdate=v.geometry.attributes.trim.needsUpdate=!0)}}const oe=Math.PI,ee=(...a)=>new j0(...a);function Fa(a,t){const r=new we({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,fragmentShader:t.fragmentShader});r.vertexShader=t.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const m=[];function g(F,y){m.push({g:y,mat:Yt[F],o:{},gain:1})}function b(F){const y=new E0(Mt({parts:m})[0][1],r);return F.add(y),m.length=0,y}const i=(F,y,V,B,$,X,P,Y=0)=>g(F,new de($,X,P).rotateX(Y).translate(y,V,B)),e=(F,y,V,B,$,X,P,Y=0)=>g(F,new Ue(1,18,10).scale($,X,P).rotateX(Y).translate(y,V,B));function o(F,y,V,B,$=10){const X=ee(...V).sub(ee(...y)),P=ee(...y).lerp(ee(...V),.5);g(F,new te(B,B,X.length(),$).applyQuaternion(new e1().setFromUnitVectors(ee(0,1,0),X.normalize())).translate(...P.toArray()))}function v(F,y,V,B,$,X,P=oe*2){g(F,new Ct($,X,9,36,P).rotateY(oe/2).translate(y,V,B))}const h=new E0(new ct(1.02,2.16).rotateX(-oe/2),new we({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function u(F){const y=new pe,V=new pe,B=new pe;y.name=F,V.name="frame",B.name="steer",a.add(y),y.add(V),V.add(B),B.position.z=-.59;const $=h.clone();return $.position.y=.012,y.add($),{root:y,frame:V,steer:B}}function l(F,y){const V=b(F.frame),B=V.clone();F.steer.add(B),V.position.set(0,y,.59),B.position.set(0,y,0),V.name="back",B.name="front",F.back=V,F.front=B}function p(F){const y=F?"paint":"red",V=F?"led":"brass",B=u(jn[F][2]),{frame:$,steer:X}=B;v("rubber",0,0,0,.206,.054),v("metal",0,0,0,.154,.013);for(let P=0;P<36;P++){const Y=P*oe/18,z=Math.sin(Y),M=Math.cos(Y);i("black",0,M*.258,z*.258,.063,.006,.014,Y),P%3===0&&o(F?"black":"metal",[0,0,0],[0,M*.154,z*.154],F?.012:.006,6)}o("ash",[-.032,0,0],[.032,0,0],.087,18),o("brass",[-.072,0,0],[.072,0,0],.034);for(const P of[-1,1])v(V,P*.034,0,0,.155,.004);l(B,.26);for(const P of[-1,1])o("black",[P*.075,.27,0],[P*.075,.69,.104],.029),o("metal",[P*.075,.29,0],[P*.075,.425,.034],.031),o("black",[P*.075,.57,.07],[P*.075,.998,.142],.023),o("metal",[0,1,.142],[P*.32,1.01,.166],.017),o("rubber",[P*.202,1.01,.166],[P*.33,1.01,.166],.026),o("metal",[P*.193,1.03,.154],[P*.292,1.18,.074],.008),e("black",P*.29,1.18,.06,.073,.047,.026),e("metal",P*.29,1.18,.074,.064,.039,.017),e("mustard",P*.125,.92,.06,.034,.026,.055);v(y,0,.26,0,.298,.062,oe*.924),e(y,0,.69,.122,.172,.304,.081,.23),e("black",0,.981,.089,.145,.114,.112),e(F?"led":"bulb",0,.986,.007,.101,F?.036:.077,.05),i("metal",0,1.038,.17,.152,.071,.07,-.49),i("led",0,1.052,.199,.128,.042,.007,-.49);for(let P=0;P<6;P++)i("black",-.049+P*.019,1.052,.204,.008,.019,.005,-.49);b(X),i("black",0,.238,-.058,.394,.089,.653),i(y,0,.326,-.36,.28,.109,.31,.61),e(y,0,.509,.318,.227,.21,.478,-.074),e("black",0,.68,.295,.212,.091,.422,-.063),e("rubber",0,.703,.297,.199,.082,.411,-.064),e("alarm",0,.59,.751,.135,.046,.034),i("ivory",0,.449,.813,.162,.103,.015,-.24);for(let P=0;P<7;P++)i("black",-.066+.022*P,.448,.823,.012,.04,.008,-.24);for(const P of[-1,1]){o("metal",[P*.084,.26,.59],[P*.084,.32,.032],.032),o("metal",[P*.12,.26,.59],[P*.12,.627,.46],.021),o("rebar",[P*.18,.702,.584],[P*.18,.817,.856],.016);for(let Y=0;Y<8;Y++)v("metal",P*.121,.338+Y*.022,.57-Y*.008,.026,.005),i("black",P*.213,.464,.209+Y*.027,.009,.055,.013,-.4);o(V,[P*.219,.551,.115],[P*.219,.566,.451],.008),i("rubber",P*.192,.275,-.11,.088,.018,.267)}for(let P=0;P<5;P++)o("metal",[-.18,.759+P*.014,.76+P*.024],[.18,.759+P*.014,.76+P*.024],.009);if(F){i("midnight",0,.407,.043,.36,.24,.21);for(let P=0;P<4;P++)i("led",0,.421+P*.024,-.066,.096,.011,.007)}else{o("metal",[.148,.211,.185],[.148,.343,.807],.065,16),o("black",[.148,.343,.807],[.148,.352,.845],.044);for(let P=0;P<6;P++)i("metal",0,.317+.023*P,.06,.306,.013,.191)}return b($),B}function d(){const F=u("Skyway · Xe đạp điện"),{frame:y,steer:V}=F;v("rubber",0,0,0,.294,.033),v("metal",0,0,0,.263,.012),o("midnight",[-.048,0,0],[.048,0,0],.074,20),o("metal",[-.079,0,0],[.079,0,0],.018),v("metal",-.058,0,0,.094,.009);for(let P=0;P<8;P++){const Y=P*.25*oe,z=Math.cos(Y),M=Math.sin(Y);o("ash",[-.058,.063*z,.063*M],[-.058,.092*z,.092*M],.007,5),o("black",[-.068,.094*z,.094*M],[-.065,.094*z,.094*M],.004,5)}for(let P=0;P<32;P++){const Y=P*oe/16;i("black",P%2?.013:-.013,.322*Math.cos(Y),.322*Math.sin(Y),.018,.006,.012,Y)}for(const P of[-1,1]){v("cream",P*.029,0,0,.28,.003),v("brass",P*.046,0,0,.064,.005);for(let Y=0;Y<12;Y++){const z=(Y*2+(P+1)/2)*oe/12,M=z+(Y%2?-.44:.44);o("metal",[P*.033,.067*Math.cos(M),.067*Math.sin(M)],[0,.26*Math.cos(z),.26*Math.sin(z)],.0022,4)}i("mustard",0,P*.218,0,.014,.023,.068)}l(F,.327);for(const P of[-1,1]){o("mustard",[P*.064,.327,0],[P*.054,.71,.055],.017),o("metal",[P*.054,.71,.055],[0,.755,.074],.016),o("black",[0,.795,.078],[P*.099,.778,.002],.009,6),o("metal",[0,.985,.119],[P*.218,1.023,.166],.014),o("rubber",[P*.206,1.023,.166],[P*.334,1.023,.166],.021),o("brass",[P*.33,1.023,.166],[P*.338,1.023,.166],.022),o("metal",[P*.186,1.023,.159],[P*.278,1.008,.111],.006);const Y=new wt([[P*.195,1.018,.147],[P*.12,.972,.042],[P*.071,.823,.064],[P*.063,.454,.026]].map(z=>ee(...z)));g("rubber",new yt(Y,9,.004,4)),o("rebar",[P*.064,.327,0],[P*.086,.741,-.122],.007,6);for(const z of[-.245,.002])o("black",[P*.151,.742,z],[P*.151,.95,z],.007,6)}o("black",[0,.713,.055],[0,.986,.119],.022),i("midnight",-.058,.416,.025,.035,.052,.061,-.23),i("brass",-.079,.424,.026,.008,.029,.039,-.23),o("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const P of[-1,1]){for(let Y=0;Y<5;Y++){const z=P*(.222+Y*.022);o("black",[z,1.023,.166],[z+P*.005,1.023,.166],.022,8)}i("midnight",P*.203,1.028,.163,.042,.047,.049),i(P===1?"red":"green",P*.203,1.039,.189,.026,.014,.007)}v("paint",0,.327,0,.344,.013,oe),i("paint",0,.74,-.121,.313,.022,.257);for(const P of[.78,.83,.88,.945])for(const Y of[-1,1])i("metal",Y*.151,P,-.121,.008,.008,.25),i(P===.945?"mustard":"metal",0,P,-.121+Y*.124,.31,.009,.009);for(let P=-3;P<=3;P++){i("metal",P*.04,.843,-.245,.004,.205,.004);for(const Y of[-1,1])i("metal",Y*.151,.843,-.121+.031*P,.004,.205,.004)}o("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),o("led",[0,.765,-.265],[0,.765,-.271],.038,16),i("black",0,1.015,.111,.118,.074,.033,-.64),i("glass",0,1.026,.125,.108,.065,.005,-.64);for(let P=0;P<5;P++)i(P===4?"ash":"led",P*.019-.038,1.038,.124,.013,.019,.005,-.64);b(V),i("ember",.047,0,0,.094,.006,.006,-.64),F.gauge=b(V),F.gauge.name="Én · speed",F.gauge.position.set(-.047,1.012,.139),o("black",[0,0,0],[.074,0,.007],.007,8),o("metal",[.054,0,.005],[.081,0,.011],.008,8);const B=b(V);F.levers=[B,B.clone()],V.add(F.levers[1]),F.levers.forEach((P,Y)=>{P.scale.x=Y?1:-1,P.position.set((Y?1:-1)*.271,1.009,.113)}),v("paint",0,.327,.59,.344,.013,oe);for(const P of[-1,1]){o("midnight",[P*.064,.327,.59],[P*.051,.306,0],.016),o("paint",[P*.065,.327,.59],[P*.035,.713,.126],.013),o("metal",[P*.026,.669,.101],[P*.086,.704,.328],.009),o("metal",[P*.065,.327,.59],[P*.086,.704,.76],.008),o("metal",[P*.086,.704,.76],[P*.086,.704,.311],.009),o("black",[P*.047,.702,.751],[P*.047,.67,.809],.009,6),i("navy",P*.132,.561,.62,.122,.262,.311,-.112),i("mustard",P*.132,.657,.61,.131,.085,.318,-.112),o("rubber",[P*.133,.686,.44],[P*.133,.686,.78],.027),o("mustard",[P*.133,.686,.774],[P*.133,.686,.784],.019),i("midnight",P*.132,.46,.624,.126,.05,.314,-.112),i("ivory",P*.132,.491,.786,.09,.024,.006,-.112);for(const Y of[.515,.694])i("black",P*.2,.62,Y,.012,.155,.024,-.112),i("brass",P*.207,.572,Y+.005,.006,.03,.032)}for(let P=0;P<6;P++)i("metal",0,.702,.324+P*.088,.19,.012,.022);i("black",0,.67,.808,.177,.052,.034),i("alarm",0,.671,.828,.132,.027,.008),o("metal",[0,.306,0],[0,.863,.151],.02),o("paint",[0,.306,0],[0,.724,.113],.032),o("metal",[-.088,.307,0],[.087,.307,0],.042,12),i("midnight",-.058,.403,.55,.035,.051,.057,.27),i("brass",-.079,.413,.552,.008,.027,.036,.27),o("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),g("rubber",new yt(new wt([ee(-.069,.411,.548),ee(-.054,.53,.347),ee(-.034,.723,.094),ee(-.033,.796,-.46)]),12,.005,5)),g("red",new yt(new wt([ee(.041,.429,-.078),ee(.035,.351,.078),ee(.051,.353,.505),ee(.06,.327,.59)]),12,.005,5)),o("mustard",[0,.69,.104],[0,.731,.115],.034),e("black",0,.849,.158,.083,.032,.1),e("rubber",0,.873,.186,.091,.025,.099),e("rubber",0,.875,.074,.045,.022,.102,-.054),o("paint",[0,.306,0],[0,.728,-.52],.048,12),o("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),o("paint",[0,.697,-.533],[0,.869,-.494],.037),o("cream",[0,.743,-.523],[0,.785,-.513],.038),o("midnight",[0,.485,.051],[0,.821,-.505],.019),i("black",0,.559,-.224,.121,.087,.378,.682),i("navy",0,.573,-.213,.124,.069,.326,.682),i("rust",0,.452,-.091,.132,.092,.031,.682),i("cream",0,.645,-.317,.124,.074,.032,.682),o("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),o("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),o("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),o("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),i("rubber",-.082,.322,.387,.024,.029,.05);for(const P of[-1,1]){i("metal",P*.063,.641,-.289,.008,.053,.022,.682);for(let Y=0;Y<4;Y++)i("led",P*.064,.52+Y*.012,-.15-Y*.015,.005,.015,.009,.682)}v("black",.081,.327,.59,.043,.008);for(const P of[-1,1])o("rubber",[.081,.306+P*.097,0],[.081,.327+P*.043,.59],.005,6);b(y),i("alarm",0,0,0,.16,.043,.012),F.stop=b(y),F.stop.name="Én · brake lamp",F.stop.position.set(0,.669,.833),v("black",.081,0,0,.097,.009);for(let P=0;P<5;P++){const Y=P*oe*.4;o("metal",[.081,0,0],[.081,.097*Math.cos(Y),.097*Math.sin(Y)],.009,6)}o("metal",[-.117,0,0],[.117,0,0],.027);for(const P of[-1,1])o("black",[P*.102,0,0],[P*.102,P*.167,0],.012),o("metal",[P*.102,P*.167,0],[P*.148,P*.167,0],.009);F.crank=b(y),F.crank.name="crank",F.crank.position.y=.306,i("rubber",0,0,0,.092,.024,.074),i("mustard",0,0,.038,.062,.012,.004);const $=b(F.crank),X=$.clone();return $.position.set(.148,.167,0),X.position.set(-.148,-.167,0),F.crank.add(X),F.pedals=[X,$],F}function f(F){const y=F.root.clone();y.name="Skyway · Xe máy điện",a.add(y);const V=y.getObjectByName("frame");i("midnight",0,.863,.701,.371,.159,.264),i("mustard",0,.944,.701,.382,.036,.275),i("rubber",0,.921,.702,.38,.012,.273),i("metal",0,.905,.845,.061,.047,.009),i("alarm",0,.828,.835,.254,.018,.005);for(const B of[-1,1]){i("cream",B*.191,.864,.701,.008,.027,.216),e("mustard",B*.2,.504,.328,.031,.096,.232,-.06);for(const $ of[.267,.313])i("ivory",B*.231,.509,$,.004,.092,.022,.54);i("led",B*.231,.473,.41,.006,.013,.122)}return b(V),{root:y,frame:V,steer:y.getObjectByName("steer"),back:y.getObjectByName("back"),front:y.getObjectByName("front")}}function n(){const F=new pe;F.name="Skyway · carriage bank",a.add(F),i("black",0,-.091,0,1.17,.154,2.14),i("metal",0,-.012,0,2*dt.halfWidth-.006,.024,2*dt.halfLength-.006);for(const k of[-1,1]){i("mustard",k*.554,-.041,0,.084,.09,2.18),i("mustard",0,-.041,k*1.052,1.024,.09,.076),i("rubber",k*.332,.002,0,.279,.004,1.968),i("black",k*.114,.002,0,.017,.004,1.955),i("metal",k*.489,-.121,0,.145,.133,2.032);for(const N of[-.82,0,.82])i("ember",k*.557,.006,N,.03,.005,.251),i("ember",k*.5975,-.046,N,.005,.021,.254);for(let N=-5;N<=5;N++)i("ash",k*.332,.005,N*.183,.235,.003,.021);for(const N of[-.929,.929])o("brass",[k*.558,.003,N],[k*.558,.008,N],.018,6)}o("midnight",[0,-.244,0],[0,-.163,0],.312,12),o("brass",[0,-.249,0],[0,-.211,0],.269,12);const y=b(F),V=K1.map(k=>{const N=k.id?y.clone():y;return N.name="Skyway · berth "+k.number,k.id&&F.add(N),N.position.set(k.deckX,k.y-dt.drop,k.deckZ),N.rotation.y=k.yaw,N}),B=new pe;F.add(B),B.visible=!1;const $=5;for(let k=0;k<$;k++){const N=k/$,I=(k+1)/$,C=.194-.021*k;o(k?"metal":"midnight",[0,N,0],[0,I,0],C,10),o("rust",[0,I-.008,0],[0,I-.002,0],C+.028,10),o("brass",[0,I-.002,0],[0,I,0],C+.024,10)}const X=b(B);X.name="Skyway · ram",o("metal",[0,0,0],[0,1,0],.098,8),o("mustard",[0,0,0],[0,.52,0],.135,8),o("black",[0,.44,0],[0,.471,0],.14,8);const P=b(B);P.name="Skyway · transfer arm";const Y=ee(0,1,0),z=ee(0,0,0);for(const k of[-1,1]){for(const N of[-.81,.81])o("black",[.54*k,0,N],[.54*k,.394,N],.028,7),o("metal",[.54*k,.388,N],[.54*k,.793,N],.018,7),o("mustard",[.54*k,.35,N],[.54*k,.412,N],.032,7);o("mustard",[.54*k,.793,-.83],[.54*k,.793,.83],.027,8),o("black",[.54*k,.793,-.368],[.54*k,.793,.368],.029,8),o("metal",[.54*k,.38,-.81],[.54*k,.38,.81],.016,6);for(const N of[-.74,.74])i("ember",k*.54,.814,N,.042,.019,.081)}const M=b(B);M.name="Skyway · interlocks";let D=null;function j(k){const N=V[k.id];N.position.set(k.deckX,k.y-dt.drop,k.deckZ),N.rotation.y=k.yaw}return k=>{const N=k!=null&&k.lift?k.station:null;if(D&&D!==N&&j(D),B.visible=!!N,D=N,!N)return;const I=V[N.id],C=Bo(N);I.position.set(k.x,k.y,k.z),I.rotation.y=k.yaw;const E=Math.max(0,k.y-C);X.visible=E>.613,X.position.set(N.x,C,N.z),X.scale.y=Math.max(.001,E-.61),P.visible=E>.225,P.position.set(N.x,k.y-.61,N.z),z.set(k.x-N.x,.401,k.z-N.z),P.scale.y=z.length(),P.quaternion.setFromUnitVectors(Y,z.normalize());const K=Math.max(0,Math.min(1,E/.54,(N.y-dt.drop-k.y)/.54));M.visible=K>.012,M.scale.y=Math.max(.001,K*K*(3-2*K)),M.position.copy(I.position),M.rotation.y=k.yaw}}function s(F,y){var M;const{root:V,frame:B,steer:$,back:X,front:P,crank:Y,pedals:z}=F;if(V.visible=!0,V.position.set(y.x,y.y,y.z),V.rotation.set(y.grade||0,y.yaw,0,"YXZ"),B.rotation.z=y.lean,$.rotation.y=y.bar,X.rotation.x=P.rotation.x=y.spin,Y){Y.rotation.x=y.crank,z[0].rotation.x=z[1].rotation.x=-y.crank;const D=_(y,((M=t.uniforms.time)==null?void 0:M.value)??0);F.gauge.scale.x=Math.max(.02,Math.min(1,y.speed/9)),F.levers[0].rotation.y=.4*D,F.levers[1].rotation.y=-.4*D,F.stop.visible=D>.2&&y.phase!=="mount"}}const c=jn.map((F,y)=>p(y));function x(F,y){function V(P,Y,z=!1){const M=m.length;Y();for(let D=M;D<m.length;D++)m[D].o.joint=4+P+(z?3:0)}function B(P){i("metal",0,.823,.655,P,.042,.36);for(const Y of[-1,1])o("metal",[Y*.133,.67,.68],[Y*.175,.821,.763],.014,4)}function $(P,Y,z,M,D,j,k,N=0){g(P,(y?new Ue(1,7,4):new ko(1,0)).scale(D,j,k).rotateZ(N).translate(Y,z,M))}function X(P,Y){if(i(P,0,Y,.654,.516,.172,.342),i(P,0,Y+.087,.654,.542,.026,.365),!!y){i("midnight",0,Y+.008,.828,.471,.083,.007);for(let z=-4;z<=4;z++)i(P,.053*z,Y+.008,.833,.022,.094,.007);for(const z of[-1,1])i("black",z*.259,Y+.019,.654,.005,.045,.117)}}F==="motorbike"?(V(0,()=>{B(.521),o("tarp",[-.292,.938,.634],[.292,.938,.634],.105,y?10:6);for(const P of[-1,1])i("navy",P*.225,.644,.575,.149,.333,.359,-.067),i("mustard",P*.225,.739,.571,.165,.127,.362,-.067),i("chalk",P*.225,.595,.763,.109,.023,.008,-.067),o("black",[P*.162,.938,.634],[P*.19,.938,.634],.11,y?10:6),y&&(o("midnight",[P*.292,.938,.634],[P*.297,.938,.634],.065,8),i("rubber",P*.176,.876,.746,.026,.143,.012),i("brass",P*.176,.873,.755,.035,.028,.01),i("black",P*.225,.725,.761,.03,.167,.015,-.067),i("metal",P*.225,.699,.77,.041,.034,.01))}),V(1,()=>{B(.484),i("cardboard",0,.96,.653,.504,.231,.367),i("cardboard",.014,1.16,.644,.413,.168,.344),i("cream",0,.962,.839,.069,.222,.005),i("cream",.014,1.158,.819,.061,.16,.005),i("cream",.014,1.246,.644,.061,.005,.342);for(const P of[-1,1])if(o("red",[P*.211,.815,.846],[P*.143,1.248,.821],.01,4),i("red",P*.143,1.248,.644,.018,.012,.358),y){o("red",[P*.211,.815,.459],[P*.143,1.248,.465],.01,4),i("ivory",P*.253,.964,.632,.006,.089,.148);for(const Y of[-1,1])i("black",P*.258,.965+Y*.017,.624,.004,.012,.109)}})):F==="scooter"?(V(0,()=>{B(.534),X("red",.93);for(const P of[-1,1])i("linen",P*.187,.935,.842,.018,.238,.012),$("plant",P*.114,1.089,.659,.145,.124,.165),$("leaves",P*.226,1.114,.661,.084,.186,.062,-P*.67);for(let P=0;P<(y?9:5);P++){const Y=P*2.4,z=Math.cos(Y)*(.09+.117*(P%2)),M=.643+Math.sin(Y)*.129,D=1.214+.051*Math.sin(Y*.6)-.053*(P%2);$(P%3?"yellow":"orange",z,D,M,.083,.074,.084),y&&o("green",[.83*z,1.032,M],[z,D,M],.009,4)}}),V(1,()=>{i("black",0,.641,-.692,.343,.015,.258),$("fabric",0,.749,-.705,.172,.128,.125),$("leaves",-.096,.841,-.728,.085,.126,.061,.35),$("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const P of[-1,1])o("metal",[P*.079,.598,-.528],[P*.146,.643,-.744],.009,4),i("brass",P*.169,.714,-.811,.01,.156,.011),i("brass",P*.169,.79,-.688,.01,.012,.259);if(i("brass",0,.79,-.814,.341,.016,.012),y){for(let P=-3;P<=3;P++)i("metal",P*.044,.714,-.811,.005,.152,.006);for(const P of[.684,.738])i("metal",0,P,-.814,.342,.007,.006)}},!0)):(V(0,()=>{B(.549);for(const P of[-1,1]){const Y=P*.132;if(o("tarp",[Y,.844,.668],[Y,1.144,.668],.127,y?10:6),$("tarp",Y,1.142,.668,.131,.097,.131),o("tarp",[Y,1.211,.668],[Y,1.27,.668],.046,6),o("ivory",[Y,1.264,.668],[Y,1.294,.668],.052,6),y){for(const z of[.875,1.086])o("bluePaint",[Y,z,.668],[Y,z+.018,.668],.131,10);i("black",P*.266,.988,.664,.013,.044,.238),i("metal",P*.265,.906,.775,.018,.191,.016)}}i("black",0,.988,.793,.54,.044,.017),i("cream",0,.99,.806,.123,.062,.01)}),V(1,()=>{B(.542),X("green",.93),X("green",1.116),i("tarp",0,1.232,.655,.548,.061,.369);for(const P of[-1,1])i("mustard",P*.156,1.04,.847,.019,.454,.012),i("mustard",P*.156,1.269,.654,.019,.011,.393),y&&i("metal",P*.156,1.113,.856,.033,.042,.011)}),V(2,()=>{B(.43),i("paint",0,.994,.694,.457,.309,.352),i("black",0,1.144,.694,.464,.018,.364),i("chalk",0,1.162,.694,.469,.024,.366),i("chalk",0,1.038,.874,.452,.051,.009);for(const P of[-1,1])i("chalk",.23*P,1.038,.694,.009,.051,.356),w(.164*P,.927,.874,.074,.043,.011),y&&(i("black",.147*P,.996,.881,.019,.311,.008),i("metal",.147*P,1.078,.887,.04,.042,.009),i("rubber",.147*P,1.176,.694,.019,.009,.37))}))}function w(...F){i("alarm",...F),m[m.length-1].o.stop=!0}function S(F,y){var z0;const V=F==="motorbike",B=y?10:6,$=(e0,m0,g0,F0,W0,h0,U0,y0=0)=>g(e0,new Ue(1,B,y?6:4).scale(W0,h0,U0).rotateX(y0).translate(m0,g0,F0)),X=(e0,m0,g0,F0,W0,h0=oe*2)=>g(e0,new Ct(F0,W0,y?6:4,y?20:12,h0).rotateY(oe/2).translate(0,m0,g0)),P=e0=>{if(X("rubber",.26,e0,.206,.054),y){X("metal",.26,e0,.15,.013),i("mustard",0,.378,e0,.027,.036,.023);for(let m0=0;m0<6;m0++){const g0=m0*oe/3;o("metal",[0,.26,e0],[0,.26+.15*Math.cos(g0),e0+.15*Math.sin(g0)],.012,4)}}o("black",[-.06,.26,e0],[.06,.26,e0],y?.085:.161,B),y&&o("brass",[-.086,.26,e0],[.086,.26,e0],.03,8)};P(.59);const Y=m.length;P(-.59);const z=m.length;X("paint",.26,-.59,.298,V?.021:.046,oe);for(const e0 of[-1,1])o(V?"brass":"metal",[e0*.079,.26,-.59],[e0*.065,.94,-.45],.024,6),o("rubber",[0,.991,-.448],[e0*.33,1.01,-.424],.022,6),y&&(o("metal",[e0*.079,.26,-.59],[e0*.074,.448,-.55],.03,6),o("metal",[e0*.19,1.013,-.434],[e0*.297,1.163,-.52],.008,4),$("black",e0*.297,1.163,-.523,.066,.045,.021),$("metal",e0*.297,1.163,-.509,.059,.036,.012),o("black",[e0*.069,.921,-.485],[e0*.154,.919,-.53],.013,4),$("ember",e0*.155,.919,-.54,.029,.024,.036));if(V)o("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),o("midnight",[0,.94,-.425],[0,.94,-.612],.116,B),o("metal",[0,.94,-.611],[0,.94,-.641],.119,y?16:10),o("bulb",[0,.94,-.642],[0,.94,-.65],.093,y?16:10),y&&i("black",0,.94,-.651,.19,.01,.005);else if($("paint",0,.684,-.472,.173,.312,.089,.243),$("paint",0,.956,-.517,.177,.104,.11),i("black",0,.944,-.602,.275,.095,.065),i("led",0,.95,-.638,.237,.048,.014),y){i("metal",0,.948,-.651,.024,.066,.014);for(const e0 of[-1,1])i("chalk",e0*.066,.697,-.556,.028,.196,.012,.24)}const M=m.length;$("rubber",0,.706,.311,.188,.079,.414,-.071),i("black",0,.633,.588,.319,.094,.29),i("alarm",0,.616,.748,.178,.046,.051),w(0,.658,.739,.287,.019,.026);for(const e0 of[-1,1])o("metal",[e0*.084,.26,.59],[e0*.078,.326,.006],.032,6),o("black",[e0*.092,.26,.59],[e0*.118,.624,.408],.024,6),y&&(o("metal",[e0*.094,.29,.575],[e0*.109,.513,.463],.032,6),i("rubber",e0*.198,.261,-.085,.095,.03,.137),$("ember",e0*.144,.601,.719,.027,.022,.036));if(V){$("paint",0,.684,-.197,.162,.139,.266,-.211),$("paint",0,.554,.264,.154,.134,.291,-.092),i("black",0,.431,-.066,.22,.224,.27),o("metal",[.13,.211,.171],[.13,.383,.801],.065,B);for(const e0 of[-1,1])o("black",[e0*.073,.315,-.196],[e0*.063,.798,-.444],.023,6),o("black",[e0*.117,.292,-.162],[e0*.141,.651,.331],.021,6),y&&(o("metal",[e0*.107,.358,-.117],[e0*.197,.26,-.085],.016,5),o("chalk",[e0*.152,.711,-.289],[e0*.162,.693,-.191],.012,5),o("chalk",[e0*.162,.693,-.191],[e0*.14,.672,-.064],.012,5),o("metal",[e0*.149,.677,.45],[e0*.14,.788,.687],.011,5));if(y){o("metal",[0,.799,-.227],[0,.835,-.227],.041,10),o("black",[.13,.375,.779],[.13,.39,.817],.043,10),o("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),o("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let e0=0;e0<5;e0++)i("metal",0,.384+.027*e0,-.086,.272,.011,.249)}}else if(i("black",0,.238,-.058,.394,.083,.65),i("paint",0,.365,-.309,.265,.137,.345,.91),$("paint",0,.487,.278,.224,.207,.471,-.109),i("midnight",0,.41,.06,.339,.238,.202),y)for(const e0 of[-1,1]){o("chalk",[e0*.218,.521,.19],[e0*.225,.509,.313],.012,5);for(let m0=0;m0<4;m0++)i("black",e0*.22,.465,.263+m0*.026,.009,.049,.009,-.47)}if(y){i("black",0,.552,.693,.111,.109,.031,-.21),i("ivory",0,.512,.721,.149,.096,.021,-.21);for(let e0=-2;e0<=2;e0++)i("black",.023*e0,.512,.731,.012,.039,.008,-.21)}x(F,y);let D=0,j=0;for(const{g:e0}of m)D+=e0.attributes.position.count,j+=((z0=e0.index)==null?void 0:z0.count)??e0.attributes.position.count;const k=new lt,N=new Uint16Array(j),I=new Wn(D*3,3),C=new xn(D*4,4,!0),E=new A1(D*4,4),K=new xn(D*4,4),Z=new Ae,t0=e0=>Math.round(Math.sqrt(e0)*255);let o0=0,l0=0;for(let e0=0;e0<m.length;e0++){const{mat:m0,g:g0,o:F0}=m[e0],W0=m0===Yt.paint?-2:m0===Yt.chalk?-3:-1,h0=F0.joint??(e0<Y?1:e0<z?2:e0<M?3:0),{position:U0,normal:y0}=g0.attributes;Z.set("#"+m0[1]);const O0=t0(Z.r),_0=t0(Z.g),ce=t0(Z.b),X0=Math.round((m0[2]||0)*100),pt=F0.stop?6:m0[3]||0;for(let S0=0;S0<U0.count;S0++){const ye=o0+S0;I.setXYZ(ye,U0.getX(S0),U0.getY(S0),U0.getZ(S0)),C.setXYZ(ye,y0.getX(S0),y0.getY(S0),y0.getZ(S0)),E.setXYZW(ye,O0,_0,ce,m0[0]),K.setXYZW(ye,W0,h0,X0,pt)}if(g0.index)for(const S0 of g0.index.array)N[l0++]=o0+S0;else for(let S0=0;S0<U0.count;S0++)N[l0++]=o0+S0;o0+=U0.count}return k.setAttribute("position",I),k.setAttribute("normal",C),k.setAttribute("tint",E),k.setAttribute("params",K),k.setIndex(new Zt(N,1)),m.length=0,k}const U=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5"].map(F=>new Ae("#"+F)),T=new WeakMap;function _(F,y){let V=T.get(F);V||(V={time:y,speed:F.speed,until:-1},T.set(F,V));const B=y-V.time;return B<0||B>.25?V.until=-1:B>0&&V.speed-F.speed>1.1*B&&(V.until=y+.21),V.time=y,V.speed=F.speed,F.speed<.16?1:Math.max(0,Math.min(1,(V.until-y)/.09))}function A(){const y=[Object.create(null),Object.create(null)],V=[],B=new we({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,vertexShader:`
    in vec4 tint,params,drive;
    in float payload;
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
    }`});function $(j,k,N){const I=new fn(k,N,32);return I.name=j,I.count=0,I.visible=!1,I.instanceMatrix.setUsage(Ce),I.frustumCulled=!1,a.add(I),I}const X=h.material.clone();X.vertexShader=X.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const P=$("Skyway · contacts",h.geometry,X);function Y(j,k){const N=y[+k];if(N[j.kind])return N[j.kind];const I=j.kind+(k?".near":".far"),C=$("Skyway · "+I,S(j.kind,k),B),E=K=>new Ft(new Float32Array(K*32),K).setUsage(Ce);return C.geometry.setAttribute("drive",E(4)),C.geometry.setAttribute("payload",new Ft(new Uint8Array(32),1).setUsage(Ce)),C.instanceColor=E(3),V.push(C),N[j.kind]=C,C}const z=new re,M=new ft(0,0,0,"YXZ");function D(j){j.visible=j.count>0,j.visible&&(j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0,j.geometry.attributes.drive.needsUpdate=!0,j.geometry.attributes.payload.needsUpdate=!0))}return j=>{var N;const k=((N=t.uniforms.time)==null?void 0:N.value)??0;P.count=0;for(const I of V)I.count=0;if(j){for(const I of j.traffic)if(I.visible){const C=(j.x-I.x)**2+(j.y-I.y)**2+(j.z-I.z)**2,E=Y(I,C<169),K=E.count++;z.makeRotationFromEuler(M.set(I.grade,I.yaw,I.lean)).setPosition(I.x,I.y,I.z),E.setMatrixAt(K,z),E.setColorAt(K,U[I.style]),E.geometry.attributes.drive.setXYZW(K,Math.cos(I.spin),Math.sin(I.spin),Math.sin(I.bar),_(I,k)),E.geometry.attributes.payload.setX(K,I.style%3),z.makeRotationFromEuler(M.set(I.grade,I.yaw,0)).setPosition(I.x,I.y+.012,I.z),P.setMatrixAt(P.count++,z)}}D(P);for(const I of V)D(I)}}let L,R,H,G;const q=n(),O=Ca(a,t.uniforms,U,_);function W(F,y,V){if((F==null?void 0:F.phase)==="dismount"){if((G==null?void 0:G.station)!==F.station){const{station:D,x:j,y:k,z:N,yaw:I,dir:C,pedal:E,spin:K,crank:Z}=F;G={station:D,x:j,y:k,z:N,yaw:I,dir:C,pedal:E,spin:K,crank:Z,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return G.time=V,G.ready=V+1,F}if(F||!y||!G||V<G.time)return G=null,F;const B=G.station,$=Math.cos(B.dockYaw),X=Math.sin(B.dockYaw),P=y.x-B.x,Y=y.z-B.z,z=Math.abs(P*$-Y*X),M=Math.abs(P*X+Y*$);return G.y<y.y+1.8&&z<.35&&M<1||(G.clock||V>=G.ready&&(z>dt.halfWidth+.25||M>dt.halfLength+.25))&&(Ho(G,Math.min(.1,V-G.time)),!G.lift)?(G=null,null):(G.time=V,G)}return(F,y=0,V,B)=>{var Y,z;const $=(Y=F==null?void 0:F.bike)!=null&&Y.sky?F.bike:null,X=(z=F==null?void 0:F.fleet)==null?void 0:z.bikes;if(X)for(let M=0;M<c.length;M++)X[M]===$?c[M].root.visible=!1:s(c[M],X[M]);L&&(L.root.visible=!1),R&&(R.root.visible=!1);const P=W($,F==null?void 0:F.p,y);q(P),$!=null&&$.traffic?(H??(H=A()))($):H==null||H(null),O($,y,V,B),P&&s(P.pedal?L??(L=d()):R??(R=f(c[1])),P)}}const Gt=new j0;function ge(a,t,r,m,g,b){const i=2*Math.PI*g/4,e=Math.max(b-2*g,0),o=Math.PI/4;Gt.copy(t),Gt[m]=0,Gt.normalize();const v=.5*i/(i+e),h=1-Gt.angleTo(a)/o;return Math.sign(Gt[r])===1?h*v:e/(i+e)+v+v*(1-h)}class n1 extends de{constructor(t=1,r=1,m=1,g=2,b=.1){const i=g*2+1;if(b=Math.min(t/2,r/2,m/2,b),super(1,1,1,i,i,i),this.type="RoundedBoxGeometry",this.parameters={width:t,height:r,depth:m,segments:g,radius:b},i===1)return;const e=this.toNonIndexed();this.index=null,this.attributes.position=e.attributes.position,this.attributes.normal=e.attributes.normal,this.attributes.uv=e.attributes.uv;const o=new j0,v=new j0,h=new j0(t,r,m).divideScalar(2).subScalar(b),u=this.attributes.position.array,l=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,f=new j0,n=.5/i;for(let s=0,c=0;s<u.length;s+=3,c+=2)switch(o.fromArray(u,s),v.copy(o),v.x-=Math.sign(v.x)*n,v.y-=Math.sign(v.y)*n,v.z-=Math.sign(v.z)*n,v.normalize(),u[s+0]=h.x*Math.sign(o.x)+v.x*b,u[s+1]=h.y*Math.sign(o.y)+v.y*b,u[s+2]=h.z*Math.sign(o.z)+v.z*b,l[s+0]=v.x,l[s+1]=v.y,l[s+2]=v.z,Math.floor(s/d)){case 0:f.set(1,0,0),p[c+0]=ge(f,v,"z","y",b,m),p[c+1]=1-ge(f,v,"y","z",b,r);break;case 1:f.set(-1,0,0),p[c+0]=1-ge(f,v,"z","y",b,m),p[c+1]=1-ge(f,v,"y","z",b,r);break;case 2:f.set(0,1,0),p[c+0]=1-ge(f,v,"x","z",b,t),p[c+1]=ge(f,v,"z","x",b,m);break;case 3:f.set(0,-1,0),p[c+0]=1-ge(f,v,"x","z",b,t),p[c+1]=1-ge(f,v,"z","x",b,m);break;case 4:f.set(0,0,1),p[c+0]=1-ge(f,v,"x","y",b,t),p[c+1]=1-ge(f,v,"y","x",b,r);break;case 5:f.set(0,0,-1),p[c+0]=ge(f,v,"x","y",b,t),p[c+1]=1-ge(f,v,"y","x",b,r);break}}static fromJSON(t){return new n1(t.width,t.height,t.depth,t.segments,t.radius)}}const bt=Math.PI,xt=2*bt,Va=(...a)=>new j0(...a),Ea=["Pelvis","Chest","Head","L thigh","L shin","L foot","R thigh","R shin","R foot","L arm","L forearm","L hand","R arm","R forearm","R hand"];function so(a=3209){return()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296}function se(a,t,r){const m=[],g=[],b=[];for(let e=0;e<=t;e++)for(let o=0;o<=a;o++){const v=o/a,h=e/t,[u,l,p,d=v,f=h]=r(v,h);if(m.push(u,l,p),g.push(d,f),o&&e){const n=e*(a+1)+o;b.push(n-a-2,n-a-1,n,n-a-2,n,n-1)}}const i=new lt;return i.setAttribute("position",new Ke(m,3)),i.setAttribute("uv",new Ke(g,2)),i.setIndex(b),i.computeVertexNormals(),i}function j1(a,t){const r=Math.min(a.length-2,Math.floor(t*(a.length-1))),m=t*(a.length-1)-r;return Array.from({length:Math.max(a[r].length,a[r+1].length)},(g,b)=>z1.lerp(a[r][b]??0,a[r+1][b]??0,m))}function Ln(a,t){const m=document.createElement("canvas");m.width=m.height=512;const g=m.getContext("2d"),b=g.createImageData(512,512),i=so(a);for(let o=0;o<b.data.length;o+=4){const v=o/4%512,h=o/4/512|0,u=174+60*i()+14*Math.sin(v*1.57+h*.54)+10*Math.sin(h*1.57)-(v%32<1||h%32<1?16:0);b.data.set([u,u,u,255],o)}g.putImageData(b,0,0);for(let o=0;o<4500;o++){g.fillStyle=i()<.7?"rgba(22,19,17,.39)":"rgba(255,255,255,.63)";const v=i()*512,h=i()*512;if(g.fillRect(v,h,i()*1.3,1+i()*3),t&&o%28===0){g.fillStyle="rgba(20,31,36,.64)";for(let u=0;u<38;u++)g.fillRect(v+(i()-.5)*i()*25,h+(i()-.5)*i()*37,1+i()*3,i()*6)}}const e=new cn(m);return e.wrapS=e.wrapT=Xn,e.anisotropy=4,e}function Oa(a){const t=Ln(201,!1),r=Ln(523,!0),m=(b,i,e,o=0,v=null,h={})=>new $n({name:b,color:i,roughness:e,metalness:o,map:v,side:it,...h}),g=(b,i,e=.59,o=t)=>m(b,i,e,0,o,{bumpMap:o,bumpScale:62e-5,roughnessMap:o});return{face:m("Lan · complexion",16777215,.67,0,a,{bumpMap:t,bumpScale:13e-5}),skin:m("Skin",13077875,.71),nail:m("Nail bed",13735812,.48),lip:m("Lip seam",7486514,.65),hair:m("Black hair",1052176,.47),silk:m("Sheen",2234394,.44),strand:m("Flyaway",2167830,.54),coat:g("Petrol shell",3294539,.73),web:g("Harness",2631466,.68),cloth:g("Padded twill",4279124,.85),orange:g("Rescue orange",12931100,.78,r),rubber:m("Elastomer",1251613,.66),rim:m("Piping",5858920,.41,.2),alloy:m("Weathered titanium",8751238,.35,.68),body:m("Graphite",2699576,.35,.48),copper:m("Copper",13926726,.3,.65),tape:g("Reflective trim",11651506,.28),red:m("Cable",12793878,.42),lamp:m("Optical status",9240575,.19,0,null,{emissive:322559,emissiveIntensity:1.7}),glass:m("Black ceramic",528914,.18,.24)}}function qa(a,t,r=!1){const m=new pe;m.name="Lan Nguyen";const g=Ea.map((s,c)=>{const x=new pe;return x.name=s,x.userData.joint=c,m.add(x),x}),b=new Map,i=so(),e=t>0;let o,v;function h(s,c){o=s,v=c}function u(s,c,x=[0,0,0],w=[0,0,0]){c.rotateX(w[0]||0),c.rotateY(w[1]||0),c.rotateZ(w[2]||0),c.translate(...x);const S=[o,v,s].join("/");if(b.has(S)||b.set(S,[]),r&&!c.index){const U=c.attributes.position.count,T=U>65535?new Uint32Array(U):new Uint16Array(U);for(let _=0;_<U;_++)T[_]=_;c.setIndex(new Zt(T,1))}b.get(S).push(!r&&c.index?c.toNonIndexed():c)}function l(s,c,x,w,S=e?22:12){u(s,new Ue(1,S,Math.max(6,S>>1)).scale(...x),c,w)}function p(s,c,x,w=0,S){const U=w?new n1(...x,e?2:1,w):new de(...x);u(s,U,c,S)}function d(s,c,x,w=e?6:4,S){const U=new wt(c.map(T=>Va(...T)));u(s,new yt(U,S??(c.length===2?1:(c.length-1)*(e?5:3)),x,w,!1))}function f(s,c,x=0,w=e?40:20,S=null){const U=(c.length-1)*(e?3:S?2:1);u(s,se(w,U,(T,_)=>{const[A,L,R,H=0,G=0]=j1(c,_),q=xt*T,O=x*(.64*Math.sin(.147*A+3*Math.cos(q)+.65*Math.sin(7*q))+.36*Math.sin(q*12+.065*A)),W=[G-(L+O)*Math.sin(q),A,H-(R+O)*Math.cos(q),2*T,_];return S&&S(W,A,q),W}))}function n(){for(const[s,c]of b){const[x,w,S]=s.split("/"),U=rn(c);U.scale(.001,.001,.001);const T=new E0(U,a[S]);T.name=s,T.userData={part:x,finish:S},T.castShadow=!0,T.receiveShadow=!0,g[+w].add(T),c.forEach(_=>_.dispose())}return b.clear(),{root:m,bones:g,materials:a}}return{set:h,put:u,sphere:l,box:p,cable:d,loft:f,finish:n,r:i,high:e}}const{sin:f0,cos:D0,PI:M0,abs:Qt}=Math,G0=2*M0,E1=(...a)=>new j0(...a),I0=(a,t)=>Array.from({length:a},(r,m)=>t(m)),Ba={steel:[10726578,.27,.83],nickel:[14013898,.2,.72],graphite:[3423810,.35,.56],lacquer:[1053720,.146,.34],glass:[1521206,.16,.31],black:[1054234,.63],rubber:[2237219,.72],patina:[4353385,.47,.55],gold:[14193477,.27,.77],copper:[12016172,.31,.76],ceramic:[14934745,.29,.09],milk:[15656919,.51],saffron:[15233316,.33,.18],signal:[14629404,.36],mint:[7401184,.24,.2,3538881],fire:[16761678,.3,.12,16736295],plum:[9983185,.29,.11],denim:[3294293,.76],band:[5534068,.8],rib:[1845552,.79],carbon:[4477526,.5,.31],chalk:[14078653,.79],rain:[2179141,.55],tape:[12833477,.34,.29],orange:[14962972,.6],strap:[3027765,.83]},Ha=["Soft-Halo","Cassette","Ceramic","DANCO","Isolator","Forearm","Cuff","Tee","Storm"];function Ga(a){const t=new pe,r=new Map,m=new Map;t.name=Ha[a];let g=new re,b=t.name;function i(s,c,x,w){const S=g,U=b;g=g.clone().multiply(new re().makeRotationFromEuler(new ft(...x)).setPosition(...c)),b=s,w(),g=S,b=U}function e(s,c,x=[0,0,0],w=[],S=[1,1,1]){const U=new re().makeRotationFromEuler(new ft(...w)).scale(E1(...S)).setPosition(...x);c.applyMatrix4(U.premultiply(g)),c.index||c.setIndex(I0(c.attributes.position.count,_=>_));const T=b+"/"+s;r.has(T)||r.set(T,[]),r.get(T).push(c)}const o=(s,c,x,w=0,S)=>e(s,w?new n1(...x,1,w):new de(...x),c,S),v=(s,c,x,w)=>e(s,new Ue(1,20,14),c,w,x);function h(s,c,x,w,S=48,U=[0,0,0]){e(s,new te(x,x,w,S).rotateX(M0/2),c,U)}function u(s,c,x,w,S,U=G0){e(s,new Ct(x,w,9,Math.max(8,Math.ceil(72*U/G0)),U),c,S)}function l(s,c,x,w,S=!1){const U=new wt(c.map(T=>E1(...T)));if(e(s,new yt(U,w??(c.length===2?1:c.length*4),x,8)),S)for(const T of[c[0],c.at(-1)])v(s,T,[x,x,x])}function p(s,c,x,w,S,U,T=0){const _=(S-U)*D0(T)*.5,A=(S-U)*f0(T)*.5;l(s,[[c-_,x-A,w],[c+_,x+A,w]],U/2,1,!0)}function d(s,c,x,w=1.2){h("black",[s,c,x],w*1.19,w*.22,20),h("steel",[s,c,x+w*.155],w,w*.22,20),h("black",[s,c,x+w*.28],w*.52,w*.1,6)}const f={group:i,put:e,box:o,bulb:v,disc:h,ring:u,line:l,slit:p,bolt:d};[_a,Wa,Tn,Tn,Xa,$a,Ya,Rn,Rn][a](f,a);for(const[s,c]of r){const[x,w]=s.split("/"),S=rn(c);if(S.scale(.001,.001,.001),!m.has(w)){const[T,_,A=0,L=0]=Ba[w];m.set(w,new $n({name:w,color:T,roughness:_,metalness:A,emissive:L,emissiveIntensity:L?1.4:1,side:it}))}const U=new E0(S,m.get(w));U.name=s,U.userData.part=x,t.add(U),c.forEach(T=>T.dispose())}const n=new Mo().setFromObject(t,!0).getCenter(E1());for(const s of t.children)s.geometry.translate(-n.x,-n.y,-n.z);return t}function _a({put:a,line:t,group:r,box:m,disc:g,bolt:b,slit:i}){const e=(v,h,u=0)=>[f0(v)*(84+u),h+8*D0(v)-6*D0(2*v),D0(v)*(97+u)],o=[[-9,2],[-12,1],[-13,-1],[-12,-4],[-9,-6],[-4,-7],[5,-7],[10,-6],[12,-4],[13,-1],[12,1],[9,2],[-9,2]];a("band",se(128,12,(v,h)=>{const[u,l]=j1(o,h);return e(v*G0,u,l)}));for(const v of[-10,10])t("rib",I0(85,h=>e(h*G0/84,v,2)),1.6,150);for(const v of[-1,1]){for(let h=0;h<60;h++)t("tape",[e(h*.047*v,8,2),e((h+.56)*.047*v,8,2)],.31);for(let h=0;h<7;h++){const u=v*(.25+h*.419);r("Liner",e(u,0,-8),[0,u,0],()=>{m("rib",[0,0,0],[21,18,6],3);for(const l of[-4,4])g("gold",[l,0,-3],2.86,1.2,24)})}r("Hinge",e(1.48*v,0,0),[0,v*1.48,0],()=>{m("graphite",[0,0,1],[38,28,10],4),m("nickel",[0,0,6],[32,23,5],2),m("black",[0,0,8],[22,18,4],2);for(const h of[-2,-1,0,1,2])m(h===-2?"mint":"steel",[h*3,0,10],[1.5,12,1])});for(const h of[-4,-1,2])t(h===-4?"patina":"gold",I0(33,u=>e(v*(.18+1.13*u/32),h+2*f0(u*.24),2.3)),.52,48)}t("black",[[91,-7,12],[104,-15,20],[112,-36,41],[95,-48,66],[62,-29,83],[48,-6,81]],2.15,67),t("saffron",[[91,-7,12],[103,-15,20],[109,-36,41],[94,-45,65],[61,-27,82],[48,-6,81]],.85,67),r("Buckle",[0,-14,-97],[0,M0,0],()=>{m("black",[0,0,0],[38,26,9],4);for(const v of[-1,1])m("graphite",[v*10,0,5],[17,25,6],2);m("saffron",[0,0,8],[11,12,4],1.7)}),r("Receiver",[0,2,98],[],()=>{m("rib",[0,0,1],[58,31,8],4),m("ceramic",[0,0,6],[54,28,10],4.6),m("graphite",[0,0,11],[36,17,3],1.5),m("black",[0,0,12],[35,15,2],1),i("mint",-6,0,13,13,2);for(let v=0;v<4;v++)g("nickel",[4+v*2.4,0,13],.64,.38,12);for(const v of[-22,22])b(v,0,11)})}function Wa({group:a,put:t,disc:r,ring:m,box:g,line:b,bolt:i,slit:e}){const o=(v,h,u,l=112)=>[l*D0(v),h+l*f0(v),u];for(const v of[-10,10])b("steel",I0(49,h=>o(h*M0/48,66,v)),2.5,80);t("rubber",se(80,28,(v,h)=>o(.16+v*(M0-.32),66,f0(h*G0)*18,105+D0(h*G0)*8+f0(v*117)*.45)));for(const v of[-16,16])b("copper",I0(49,h=>o(.19+h*(M0-.38)/48,66,v,107)),.98,64);for(const v of[-1,1])a(v===1?"Tape":"Monitor",[v*91,0,0],[0,v*M0/2,0],()=>{t("rubber",se(152,32,(h,u)=>{const l=h*G0,p=u*G0,d=11+f0(l*43+f0(l*7))*.54;return[(32+D0(p)*d)*D0(l),(43+D0(p)*d)*f0(l),-3+14*f0(p)]})),g("rib",[0,0,6],[60,76,6],3);for(let h=-7;h<=7;h++)g("black",[0,h*4,2.92],[38-Qt(h)*2,1.2,.2]);g("graphite",[0,0,21],[86,108,29],13),g("black",[0,0,32],[79,101,18],9),g("saffron",[0,0,39],[76,97,12],6),g("rubber",[0,0,45],[66,86,4],2);for(const h of[-1,1]){for(const u of[-1,1])i(h*28,u*37,47,1.65);b("graphite",[[h*43,0,23],[h*45,28,23],[h*35,56,22],[h*16,64,22],[0,65,22]],4),r("steel",[h*42,0,24],7,4,32,[0,M0/2,0])}g("graphite",[0,67,22],[34,21,12],3);for(let h=-2;h<3;h++)g("black",[h*5,67,28],[3,12,1]);if(v===1){g("graphite",[0,4,47.5],[61,51,3],1.5),g("glass",[0,9,49],[55,30,3],1.5);for(const h of[-13,13])r("black",[h,9,51],11.5,1.5),m("copper",[h,9,52],8,1.8),r("milk",[h,9,52],5,1,12),r("black",[h,9,52.6],2.6,1,6);e("gold",0,-2,51,32,1);for(let h=-2;h<=2;h++)g(h===1?"signal":"nickel",[h*9,-15,50],[7,7,4],1);for(let h=0;h<12;h++)g(h<4?"mint":"carbon",[h*3.6-20,-30,47.1],[2,3+h*.42,.4]);r("gold",[14,-55,21],4,8,16,[M0/2,0,0]),b("black",[[14,-58,21],[22,-77,21],[50,-83,15],[65,-70,10]],2),b("saffron",I0(157,h=>[60+5*D0(h*G0/12)+8*f0(h*M0/156),-70+h*.31,10+5*f0(h*G0/12)]),1.58,240),b("black",[[65,-21.64,10],[60,-7,9],[51,-4,12],[38,-10,13]],2.15,38)}else{r("graphite",[0,0,47],31,3);for(let h=0;h<6;h++)m(h===5?"gold":"black",[0,0,49],8+h*4,1);r("saffron",[0,0,49],6,3);for(const h of[-35,35])e("steel",0,h,47,28,2)}})}function Tn({group:a,put:t,disc:r,ring:m,line:g,box:b,bolt:i,slit:e},o){const v=o===3,h=v?"lacquer":"ceramic",u=v?"steel":"gold",l=v?"fire":"mint";for(const[p,d,f,n]of[["graphite",15,-1.9,1.4],[u,15.4,-1.1,.6],["black",15.1,0,1.6],[h,15.1,1.25,1.2],["graphite",13.2,1.95,.42],[h,12.65,2.32,.66]])r(p,[0,0,f],d,n,96);m(h,[0,0,1.19],14.88,.72),m(u,[0,0,2.5],12.41,.25),r("ceramic",[0,0,-2.55],13.8,.25);for(const p of[4,6,8,10,12])m("gold",[0,0,-2.7],p,.18);for(let p=0;p<72;p++){const d=p*G0/72;b("steel",[15.07*f0(d),15.07*D0(d),-.03],[.39,.24,1.21],0,[0,0,-d]),p%3===0&&r("gold",[11*f0(d),11*D0(d),-2.75],.4,.24,12),p%18===0&&i(14*f0(d+.17),14*D0(d+.17),1.93,.5)}for(let p=0;p<4;p++)m(p===1?l:u,[0,0,2.7],10.85,.165,[0,0,p*M0/2+.14],M0*.414);if(v){for(const[p,d]of[[.68,"nickel"],[.17,"fire"]])g(d,[[-3.6,-4.4,2.72],[-3.6,4.4,2.72]],p),g(d,[[-3.6,4.4,2.72],[.8,4.4,2.72],[4,2.65,2.72],[4.3,0,2.72],[4,-2.65,2.72],[.8,-4.4,2.72],[-3.6,-4.4,2.72]],p);for(const p of[-1,1])e("gold",.1,0,2.77,4.9,.5,p*.91);for(let p=0;p<15;p++)b(p<4?"fire":"steel",[p*.62-4.34,-7.4,2.68],[.31,p%5?.85:1.42,.11])}else{b("graphite",[0,7.94,2.69],[4.1,1.12,.4],.19),b("saffron",[.95,7.94,2.91],[1.8,1.12,.52],.18),r("patina",[0,0,2.65],6.9,.2),r("black",[0,0,2.79],5.9,.18);for(let p=0;p<7;p++)e(p===3?"mint":"ceramic",p*1.2-3.6,0,2.95,1.32+f0(p*M0/6)*5.8,.66,M0/2);for(let p=0;p<4;p++)r("graphite",[p*1.1-1.65,-8.43,2.65],.24,.09,12)}for(const p of[-1,1])a(p===-1?"A":"B",[p*4.1,-13.25,-1.46],[],()=>{b("graphite",[0,0,0],[6.8,4.2,2.25],.68),b(u,[0,-1.6,.26],[5.8,2,1.7],.35);const d=(f,n,s=0)=>[f+(v?.58:2.1)*f0(M0*n)**2+n*(v?-1.2:1.7),-2.1-n*((v?10:13)+p*1.8),s-1.37*f0(G0*n)+.6*n];t(v?"black":"copper",se(4,32,(f,n)=>d(5.3*(f-.5),n)));for(let f=-3;f<4;f++)g(u,I0(17,n=>d(f*.65,n/16,.05)),.096,32),b("gold",d(f*.65,1,.09),[.41,1.7,.15])})}function Xa({box:a,group:t,disc:r,ring:m,slit:g,line:b,bolt:i}){a("black",[0,0,0],[76,111,25],11),a("steel",[0,0,-8],[71,108,15],7),a("carbon",[0,0,6],[70,106,18],8),a("graphite",[0,0,13],[64,101,9],4),a("rubber",[0,-5,17.5],[54,75,3],1.4),a("black",[0,26,19],[53,27,4],2),a("glass",[0,26,21],[48,21,2],1);for(let e=-7;e<8;e++)a(Qt(e)<2?"mint":"patina",[e*2.8,26,22.25],[1.6,1.5+11*Math.exp(-e*e*.11),.45]);for(let e=0;e<9;e++)a(e%2?"rubber":"graphite",[0,-41+4*e,19],[49,3.4,4],1,[.17,0,0]);a("black",[0,-1,20],[51,19,3],1.4),g("steel",0,-1,21,45,8),g("rubber",0,-1,22,40,5),a("plum",[9,-1,25],[21,14,9],3);for(let e=-2;e<3;e++)a("black",[9+e*2.7,-1,29.5],[1,9,1]);for(const e of[-1,1]){for(const o of[-1,1])i(26*e,45*o,17.6,2);for(let o=-6;o<7;o++)a("black",[e*36,5*o,3],[5,2.8,17],1);a("saffron",[e*31,-28,15],[5,22,5],2)}for(let e=0;e<8;e++)a(e<3?"fire":"black",[-17+4.5*e,45,18],[2.7,4,.8]);t("Dial",[19,57,0],[-M0/2,0,0],()=>{r("black",[0,0,0],9,12),m("gold",[0,0,4],8.7,.95),r("graphite",[0,0,9],8,9);for(let e=0;e<26;e++)a("steel",[8*D0(e*G0/26),8*f0(e*G0/26),9],[.8,.8,7]);g("fire",3.4,0,13.32,6,1.5)}),m("steel",[-22,56,0],7,1.7),b("copper",[[-24,58,0],[-36,66,-2],[-54,52,0],[-55,12,3],[-49,2,3],[-43,18,3],[-46,44,2],[-33,62,-2],[-22,57,0]],2.25,63,!0),a("plum",[-48,47,-1],[13,9,9],2,[0,0,-.35]),a("black",[0,0,-17],[31,92,5],2),a("steel",[0,5,-21],[26,84,6],2),a("rubber",[0,0,-24],[19,54,1])}function $a({group:a,put:t,box:r,disc:m,ring:g,bulb:b,line:i,bolt:e,slit:o}){const v=(h,u,l,p)=>m(h,[0,u,0],l,p,48,[M0/2,0,0]);for(const[h,u,l,p]of[["graphite",125,23,234],["steel",211,44,19],["black",233,49,30],["graphite",250,47,5],["gold",218,45,4],["graphite",18,34,22],["copper",3,31,10],["black",-7,32,11],["steel",-15,31,5]])v(h,u,l,p);for(let h=0;h<20;h++){const u=h*G0/20;r("rubber",[48*f0(u),234,48*D0(u)],[9,26,6],2,[0,u,0]),m("black",[39*f0(u),252.9,39*D0(u)],3,1,8,[M0/2,0,0])}v("black",253,31,3),v("steel",255,24,2),v("rubber",257,21,2);for(const h of[-1,1]){const u=h===1?"saffron":"carbon";i("steel",[[h*26,29,0],[h*38,205,0]],8),i("graphite",[[h*34,138,0],[h*39,202,0]],11),i("gold",[[h*34,135,0],[h*34,141,0]],12);for(const p of[-1,1])i(p===1?"black":"signal",[[h*23,8,p*8],[h*40,63,p*9],[h*42,92,p*13],[h*41,150,p*25],[h*22,216,p*22]],3.5);for(let p=0;p<6;p++)r("black",[h*34,140+p*8,-4],[23,3,21],1.5);const l=(p,d,f=0)=>{const n=(.18+p*1.07)*h,s=42+d*150+f0(p*M0)*12+d*p*7,c=30+d*14+f0(d*M0)*5+f;return[f0(n)*c,s,D0(n)*c]};t(u,se(24,22,l));for(const p of[0,1])i("steel",I0(13,d=>l(p,d/12)),1.74);for(const p of[0,1])i("graphite",I0(13,d=>l(d/12,p)),2);for(const p of[.07,.83,.89])i("black",I0(13,d=>l(d/12,p,.6)),2);for(const p of[.15,.75])e(...l(.22,p,.2),2.3);i("steel",[[h*12,26,-24],[h*17,192,-32]],8),i(h===1?"saffron":"patina",[[h*12,26,-24],[h*15,121,-31]],10)}r("rubber",[0,114,29],[16,171,15],4,[-.079,0,0]);for(let h=0;h<20;h++)r(h<6?"mint":"steel",[0,50+h*6.5,32+h*.53],[11,2.5,3]);r("rubber",[0,-49,0],[77,76,37],16),r("carbon",[0,-51,12],[69,69,25],10),r("saffron",[2,-51,24],[53,51,6],3,[0,0,.08]);for(const h of[-1,1])for(const u of[-1,1])e(20*h,-51+u*18,27,2);m("graphite",[0,-50,27],14,3),g("gold",[0,-50,29],11,1.8);for(let h=-2;h<=2;h++)o(h===-2?"mint":"black",0,-50+h*2.9,29.6,14,1.6);for(let h=0;h<5;h++){const u=h===4,l=[.95,1,.91,.75,.88][h],p=(h-1.5)*.08;a("Digit "+(h+1),u?[-33,-33,-3]:[(h-1.5)*19.4,-86+3*Qt(h-1),2],[u?.19:.1,u?.56:p,u?-.87:p],()=>{function d(f){const n=[36,27,21][f]*l;f>2||a("Digit "+(h+1),[0,0,0],[f===0?.02:u?.37:.26+h*.053,0,u&&f?.25:0],()=>{const s=(u?20:17)-f*1.3;m("graphite",[0,0,0],s*.51,s,20,[0,M0/2,0]);for(const c of[-1,1])m("gold",[c*s*.5,0,0],s*.29,1.1,12,[0,M0/2,0]);r("black",[0,-n*.52,0],[s*.8,n-2,s*.83],5),r(f===2?"carbon":"ceramic",[0,-n*.52,3.8],[s*.94,n*.71,s*.6],4);for(const c of[-1,1])i("copper",[[c*3,1,8],[c*3,-n*.5,9],[c*3,-n,6]],.92);f<2?a("Digit "+(h+1),[0,-n,0],[],()=>d(f+1)):b("rubber",[0,-n,0],[s*.43,7,s*.44])})}d(0)})}}function Ya({line:a,box:t,bulb:r,group:m,disc:g,ring:b}){const i=[[-2,15,0],[-6,18,0],[-12,16,-1],[-14,8,-2],[-11,-.8,-3],[-7,-10,-2],[-2,-14,0],[3,-15,2],[6,-11,3],[5,-7,3]];a("nickel",i,.86,108),a("gold",i.map(([e,o,v])=>[e,o,v+.65]),.31,108),m("Driver",[4.8,-6,3],[.17,0,-.32],()=>{r("ceramic",[0,0,0],[3.9,6,3.3]),g("graphite",[0,1,3.14],2.18,.58),b("gold",[0,1,3.39],2,.28);for(let e=-1;e<2;e++)for(let o=-1;o<2;o++)g("black",[e*.81,1+o*.82,3.44],.23,.08,8);g("mint",[0,-2,3.14],.42,.3)}),m("Counterweight",[-1.5,13.5,0],[.23,.15,.27],()=>{r("graphite",[0,-2,0],[2.52,4.2,2.37]),r("ceramic",[0,1,0],[2.91,4.6,2.76]),b("gold",[0,-2,0],2.37,.23,[M0/2,0,0]);for(let e=-1;e<2;e++)t(e===0?"mint":"gold",[e*.94,1,2.68],[.39,2.6,.12])})}function Rn({put:a,line:t,box:r,group:m,bolt:g},b){const i=b===8,e=i?"rain":"chalk",o=i?"strap":"band",v=[[0,214,125],[9,216,126],[58,207,126],[90,218,126],[153,189,108],[222,179,115],[271,174,119],[323,192,126],[382,202,136],[448,210,126],[486,217,114],[515,200,98],[538,155,84],[558,90,77],[564,76,68]],h=(l,p,d=0)=>{const[f,n,s]=j1(v,p),c=f0(l*1.7+f0(l*3))*19,x=i?1:.87,w=2.8*f0(10*l+f0(f*.03))*f0(p*M0)**2+1.7*f0(18*l-.015*f)+3.3*f0(f*.09+5*f0(1.65*l))*Math.exp(-((p-.24)**2)*24),S=.85*f0(28*l+f*.04);return[(n*x+d+w+S)*f0(l),f+12*D0(2*l)*(1-p)-Math.max(0,D0(l))**6*p**8*(i?19:51),(s+d+w*1.25+S)*D0(l)+c*.42*f0(M0*p)]};a(e,se(140,84,(l,p)=>h((l-.5)*G0,p)));for(const l of[.007,.027,.043])t(o,I0(97,p=>h(p*G0/96,l,1.4)),1.36,172);function u(l,p,d=0){const[f,n,s]=h(l,1),c=(i?9:5)*f0(p*3.14)+d+p*(i?14:3);return[f+c*f0(l),n+p*(i?74-29*D0(l):16),s+c*D0(l)]}a(i?"rain":"rib",se(128,10,(l,p)=>u(l*G0,p)));for(const l of[0,.91,1])t(i?l===.91?"orange":"strap":"rib",I0(97,p=>u(p*G0/96,l,1.5)),2.1,140);for(const l of[-1,1]){for(const d of[0,M0])t(o,I0(31,f=>h(d+l*(1.54-.73*f/30),.55+.45*f/30,1)),1.66,73);t(o,I0(42,d=>h(l*(1.52+.08*f0(d*.19)),.01+.57*d/41,1.2)),2.54,72);const p=i?[[0,48,45],[19,47,44],[55,47,47],[60,58,56],[99,62,53],[178,67,58],[220,71,65],[256,64,62],[293,75,67],[365,81,75],[434,85,80],[480,95,77],[527,85,66],[555,61,50],[571,22,28],[575,0,0]]:[[0,76,58],[9,76,59],[48,83,64],[116,92,75],[143,82,70],[172,61,49],[194,31,26],[198,0,0]];m(l>0?"Left sleeve":"Right sleeve",[l*172,i?-29:319,0],[0,0,l*(i?.19:.38)],()=>{function d(n,s,c=0){const[x,w,S]=j1(p,s),U=l*(i?116:72),T=f0(s*M0)**2,_=3.5*f0(x*.096+4*f0(n)+2*D0(n*2))*T+1.33*f0(9*n-x*.051);return[U+(w+c+_)*f0(n),x,(S+c+_)*D0(n)-17*T]}const f=(n,s,c,x)=>a(n,se(64,Math.ceil((c-s)*56),(w,S)=>d(G0*w,s+(c-s)*S,x)));if(f("rib",0,.134,0),f(i?"rain":"denim",.134,.45,0),f(i?"tape":"band",.45,.501,0),i)f("orange",.501,.616,0),f("rib",.616,.678,0),f("orange",.678,1,0);else if(f("denim",.501,1,0),l===-1){a("strap",se(20,20,(n,s)=>d(-.35+.81*n,.57+.21*s,2.5)));for(let n=0;n<3;n++)t(n===0?"tape":"signal",I0(8,s=>d(-.21+.5*s/7,.61+n*.047,4)),2,16)}for(const n of[.01,.12,.45,.501])t("strap",I0(45,s=>d(s*G0/44,n,1.8)),1.68,84);for(const n of[.52,2.78])t("strap",I0(32,s=>d(n*l,s*.84/31,2.1)),1.47,64)})}if(i){const l=I0(57,n=>h(0,n/56,5)).concat(I0(10,n=>u(0,(n+1)/10,5)));t("rib",l,10,130),t("steel",l.map(([n,s,c])=>[n,s,c+8]),2.7,110);for(const n of[-1,1]){t("strap",I0(48,c=>h(n*.14,c/47,4)),3.1,83),t("tape",I0(30,c=>h(n*(.153+c*.031),.737+.024*c/29,4)),4,64);const s=(c,x,w=7)=>h(n*(.23+.69*c),x*.183+.157+c*.036,w);a("strap",se(28,18,s)),a("rain",se(28,12,(c,x)=>s(c,.78+x*.26,12)));for(const c of[0,.8,1])t("strap",I0(22,x=>s(x/21,c,14)),2.82,48);for(const c of[.18,.8])g(...s(c,.866,15),3.2);if(n===1){const c=s(.79,.14,9);r("rubber",c,[18,11,6],3);for(let x=0;x<3;x++)r("steel",[c[0]-5+x*5,c[1],c[2]+3],[1.3,5,1])}}const[p,d,f]=h(0,.775,14);r("steel",[p,d,f],[14,20,12],3),r("orange",[p,d-22,f+6],[12,42,8],3),t("strap",[h(-.35,.642,2),h(-.35,.635,21),h(-.37,.594,21),h(-.37,.588,2)],5),t("orange",I0(13,n=>h(-.41+.07*n/12,.619,24)),1.7,18);for(let n=0;n<7;n++)t(n===0?"orange":"tape",I0(19,s=>h(M0+(s/18-.5)*1.25,.649-n*.016,3)),1.6,32)}for(const l of[!1,!0]){const p=l?M0:.53,d=l?2.21:1,f=(n,s)=>h(p+d*n,.609+d*s,4);for(let n=-4;n<=4;n++){const s=Qt(n)>2?i?"orange":"signal":i?"tape":"denim",c=.0134*(5-Qt(n));t(s,I0(10,x=>f(n*.043+(x/9-.5)*.047,c*(x/4.5-1))),2.22*d,17)}t(i?"tape":"rib",I0(18,n=>f((n/17-.5)*.406,-.081)),1.9*d,35)}}function Za(a,t){const r=[];function m(g,b,i,e,o,v=!1){const h=[],u=new j0(g,b,i);function l(x,w="17242a",S=.36,U=0){x.rotateY(e),x.translate(g,b,i),h.push({g:x,mat:[U?10:S>.4?11:12,w,S,U],gain:1,o:{}})}const p=(x,w,S,U,T,_,A,L,R)=>l(new de(x,w,S).translate(U,T,_),A,L,R),d=v?.26:.3;o===4&&p(.17,1.02,.16,0,-.51,0,"657974",.71),p(d,.033,.19,0,.018,0),p(d-.025,.006,.17,0,.037,0,"95a8a6",.8),p(d*.63,.006,.002,0,.018,.096,"80fff9",0,3);for(let x=0;x<6;x++)p(.009,.008,.01,-d*.4+x*.022,.042,.07,x%2?"25222a":"d47b3a");const f=Ga(o),n=o===0?.154:o===5?.255:o===1?.19:.118;p(.025,n,.024,0,n/2,-.052,"b38957",.75),p(.085,.025,.085,0,n,-.026);for(const x of f.children){const w=x.geometry,S=x.material;S.name==="steel"&&w.attributes.position.count>27e3||(o===0&&w.rotateX(.5),o===5&&w.rotateZ(Math.PI),w.translate(0,n,0),l(w,S.color.getHexString(),S.metalness,S.emissiveIntensity>1?2:0),S.dispose())}if(v){const x=[[0,.051,.014],[-.1,.042,.114],[-.08,.018,.159],[.1,.018,.185],[.21,.016,.134],[.19,.06,.048],[.11,.116,.006]];l(new yt(new wt(x.map(w=>new j0(...w))),31,.006,7),"eb7731")}const[[,s]]=Mt({parts:h}),c=new E0(s,t);c.name="Display "+o,a.add(c),r.push([c,u])}return m(24.365,.775,6.47,.28,0,!0),m(26.981,1.287,21.144,-Math.PI/2,5),m(26.971,1.287,22.74,-Math.PI/2,1),m(41.305,1.023,30.942,Math.PI,4),m(24.887,1.105,41.075,Math.PI,3),g=>{for(const[b,i]of r)b.visible=i.distanceToSquared(g)<83}}const{abs:Le,sin:g1,cos:b1,max:qe,min:Be,sqrt:_t}=Math,x1=18,O1=4,Ka=[0,1].map(a=>to.map((t,r)=>kt(r,0,a)).filter((t,r)=>r&&r!==17&&r!==18));function Qa(a,t){return a.rank-t.rank}const Ja=[[1,0,1],[-1,0,1],[.8,.6,1],[-.8,.6,1],[.8,-.6,1],[-.8,-.6,1],[.8,.6,.82],[-.8,.6,.82],[.8,-.6,.82],[-.8,-.6,.82]];function es(){const a=_o.map(n=>({route:n,pose:{},drawn:!1,ox:0,oz:0,last:-1,d:0,rank:0,prevX:0,prevZ:0,fresh:!0})),t=[],r=[],m=[],g=[],b=[];let i=-1,e=1/0,o=1/0,v=-1,h=0;function u(n,s,c){e=n,o=s,v=c,t.length=b.length=0;for(const x of a){const w=x.route;w.shift!=="both"&&w.shift==="night"!==c||(n-w.x)**2+(s-w.z)**2<=(x1+O1+w.radius)**2&&t.push(x)}for(const x of Ka[+c])(n-x.x)**2+(s-x.z)**2<=(O1+7)**2&&b.push(x)}function l(n,s,c,x){var w;return c>42.16&&Le(x)<23.75&&Le(s.y-Sn(c,x))>.45?!0:(w=n.footBlocked)==null?void 0:w.call(n,c,x)}function p(n,s,c,x,w){let S=.2304;for(let U=0;U<g.length;U++){const T=g[U];if(n===T||Le(n.y-T.y)>.65)continue;const _=s-T.x,A=c-T.z;if(_*_+A*A>9)continue;const L=x+T.speed*g1(T.yaw),R=w+T.speed*b1(T.yaw),H=Be(.4,qe(0,-(_*L+A*R)/qe(.001,L*L+R*R))),G=(_+H*L)**2+(A+H*R)**2;G<S&&(S=G)}return S}function d(n,s,c,x){var E,K;const w=n.pose,{x:S,z:U}=w,T=S-s.p.x,_=U-s.p.z,A=-w.speed*g1(w.yaw),L=-w.speed*b1(w.yaw),R=A-(((E=s.v)==null?void 0:E.x)||0),H=L-(((K=s.v)==null?void 0:K.z)||0),G=R*R+H*H,q=s.bike&&!s.bike.sky&&Number.isFinite(s.bike.yaw),O=q?g1(s.bike.yaw):0,W=q?b1(s.bike.yaw):0,F=G>.001?Be(q?.56:.38,qe(0,-(T*R+_*H)/G)):0,y=T+F*R,V=_+F*H,B=Be(.59,qe(-.59,y*O+V*W)),$=y-O*B,X=V-W*B,P=$*$+X*X,Y=s.bike?.89:.615;let z=0,M=0;if(P<Y*Y){let Z=$,t0=X;q?(Z=W,t0=-O):G>.04?(Z=H,t0=-R):P<.01&&(Z=b1(w.yaw),t0=-g1(w.yaw));const o0=_t(Z*Z+t0*t0);Z/=o0,t0/=o0;const l0=Z*n.ox+t0*n.oz,z0=$*Z+X*t0;(Le(l0)>.08?l0<0:Le(z0)>.04?z0<0:n.route.seed%2)&&(Z=-Z,t0=-t0);let e0=1/0;for(const[m0,g0,F0]of Ja){const W0=m0*Z-t0*g0,h0=m0*t0+Z*g0,U0=$*W0+X*h0,y0=Be(.94,_t(U0*U0+Y*Y-P)-U0)*F0,O0=W0*y0,_0=h0*y0;if(l(s,w,S+O0,U+_0))continue;const ce=p(w,S+O0,U+_0,A,L),X0=Be(.59,qe(-.59,(y+O0)*O+(V+_0)*W)),S0=30*(q?qe(0,.7**2-(y+O0-O*X0)**2-(V+_0-W*X0)**2):0)+40*(.48*.48-ce)+.13*y0+(O0-n.ox)**2+(_0-n.oz)**2+(g0?.5:0)+(F0<1?.26:0)+(F>0&&l(s,w,S+O0+A*F,U+_0+L*F)?2:0);if(S0<e0&&(e0=S0,z=O0,M=_0),S0<.5)break}}else if(!n.ox&&!n.oz)return;const D=z-n.ox,j=M-n.oz,k=_t(D*D+j*j),N=x?1:Be(1-Math.exp(-c*(P<Y*Y?15:7)),c*2.45/qe(.001,k));let I=n.ox+D*N,C=n.oz+j*N;I*I+C*C<4e-6&&(I=C=0);for(let Z=0;Z<3;Z++){let t0=!1;for(let o0=-1;o0<g.length;o0++){const l0=o0<0?s.p:g[o0];if(w===l0||Le(w.y-l0.y)>.65)continue;const z0=S+I-l0.x,e0=U+C-l0.z,m0=o0<0&&q?Be(.59,qe(-.59,z0*O+e0*W)):0,g0=z0-m0*O,F0=e0-m0*W,W0=g0*g0+F0*F0,h0=o0<0?s.bike?.56:.485:.45;if(W0>=h0*h0||W0<1e-6)continue;const U0=_t(W0);let y0=h0/U0-1;if(o0<0&&q&&l(s,w,S+I+g0*y0,U+C+F0*y0)){let O0=0,_0=y0;for(let ce=0;ce<4;ce++){const X0=(O0+_0)*.5;l(s,w,S+I+g0*X0,U+C+F0*X0)?_0=X0:O0=X0}y0=O0}I+=g0*y0,C+=F0*y0,t0=!0}if(!t0)break}if(!x){const Z=S+I-n.prevX,t0=U+C-n.prevZ,o0=_t(Z*Z+t0*t0);o0>c*4.7&&(I=n.prevX-S+Z*c*4.7/o0,C=n.prevZ-U+t0*c*4.7/o0)}l(s,w,S+I,U+C)&&(!x&&!l(s,w,n.prevX,U+C)?I=n.prevX-S:!x&&!l(s,w,S+I,n.prevZ)?C=n.prevZ-U:I=C=0),n.ox=I,n.oz=C,w.x=S+I,w.z=U+C,w.x>42.16&&Le(w.z)<23.75&&(w.y=Sn(w.x,w.z))}function f(n,s,c){h++,m.length=r.length=g.length=0;const x=qe(0,Be(.1,s-i)),w=s<i||s-i>.3;if(i=s,!(n!=null&&n.p)||n.atHome||n.p.y>10)return m;const{x:S,y:U,z:T}=n.p,_=c>.5,A=n.bike?32:16;(v!==_||(e-S)**2+(o-T)**2>O1**2)&&u(S,T,_);for(let L=0;L<t.length;L++){const R=t[L],H=R.route;if((S-H.x)**2+(T-H.z)**2>(x1+H.radius)**2||!H.ramp&&Le(U-H.y)>5.5)continue;R.prevX=R.pose.x,R.prevZ=R.pose.z;const G=Go(H,s,c,R.pose),q=(S-G.x)**2+(T-G.z)**2+2*(U-G.y)**2;q>=x1*x1||(R.d=q,R.rank=R.drawn?q-Be(.24*q,9):q,m.push(R),!(q>49||Le(U-G.y)>1.4||G.y===4.8)&&(R.fresh=R.last!==h-1||w,R.fresh&&(R.ox=R.oz=0),R.last=h,g.push(G),(q<A||R.ox||R.oz)&&r.push(R)))}if(r.length){for(const L of b)g.push(L);S>9&&S<25&&Le(T)<19&&g.push(kt(17,s,c),kt(18,s,c));for(const L of r)d(L,n,x,L.fresh)}return m.sort(Qa),m}return{crowd:a,sample:f}}const ts=[3168621,12887159,7418929,9615276,11763763,2902341,4540006,12019015,13287593,3757652,8668242,5864087,8550485,4208708,13603194,6912361,2180962,12303267,14469024,3695717,5844803,10183243,6055793,2633277],ns=[2573912,5532774,11363128,4810106,9062461,3561307,6776655,12683062],os=[2241603,4473414,2894127,6376509,4409405,2304053,4479597,4732483,7825489],as=[14531716,3948866,9020057,11902853,2112850,7683644,12370346];function ss(a,t,r,m){let g=(a+1)*48271;const b=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,i=f=>f[Math.floor(f.length*b())],e=r||t==="cargo"||t==="scan"||t==="probe"||t==="radio",o=i(e?ns:ts),v=i(os),h=i(as),u=b(),l=e?r||u<.45?4:u<.7?3:0:u<.47?0:u<.62?1:u<.74?2:u<.88?3:u<.96?-14:17,p=b()-.5,d=!r&&t!=="cargo"&&b()<.085;return{dye:o,denim:v,edge:h,pattern:l,chest:1+p*.115+.062*(b()-.5),waist:1+p*.166+.115*(b()-.5),limbs:.974+p*.146+.064*(b()-.5),faceWidth:.94+.12*b(),faceHeight:.965+.07*b(),portrait:d?+m:(m?6:3)+Math.floor(b()*3),elder:d,tan:.71+.42*b(),warmth:b()-.5,pace:.87+.26*b(),ease:b()-.5}}function rs(a,t,r){if(a.length<=18)return 18;const m=r?23:34;let g=0,b=0;for(const i of a)if(!(i.d>=49||Math.abs(i.pose.y-t)>1.4)&&(g+=Math.min(1,(49-i.d)/24),i.d<16&&(b+=Math.min(1,(16-i.d)/7)),g>=8&&b>=2))return m;return g=Math.min(8,g)*Math.min(1,b*.5),18+Math.floor((m-18)*Math.max(0,g-4)*.25)}const Lt=[[0,11,62,-38],[5,31,73,-3],[14,44,79,19],[24,52,78,34],[42,60,79,57],[58,65,79,78],[80,72,80,94],[98,74,80,102],[112,75,80,104],[130,76,84,103],[151,77,84,98],[175,73,79,86],[197,57,64,69],[211,32,35,42],[217,3,1,8]],{sin:ae,cos:st,exp:is,abs:ro,max:J1,min:cs,PI:q1}=Math,u0=(a,t)=>is(-a*a/(t*t));function ls(a,t){return{19:0,21:1,27:1,31:0,33:2,23:5,105:0,1:7,2:3,4:4,5:6,18:3,24:5,37:4,55:8}[a]??(t?3+(a*7+(a>>2))%3:6+(a*5+(a>>2))%3)}function fs(a,t,r,m){const g=(t?.994:1.054)+.024*ae(a*3.16+.5),b=(t?-1:3)+2.4*st(a*1.45),i=1+.02*st(3.5*a),e=a===33?4:1.5*ae(a*.81),o=[];for(let v=0;v<Lt.length-1;v++){const h=Lt[v],u=Lt[v+1],l=Lt[J1(0,v-1)],p=Lt[cs(v+2,Lt.length-1)],d=u[0]-h[0],f=m?1:Math.ceil(d/(h[0]<132?1.84:4.5));for(let n=0;n<f;n++){const s=n/f,c=h[0]+d*s,[x,w,S]=[1,2,3].map(U=>h[U]*(1+2*s)*(1-s)**2+u[U]*(3-2*s)*s*s+d*s*(1-s)*((1-s)*(u[U]-l[U])/(u[0]-l[0])-s*(p[U]-h[U])/(p[0]-h[0])));o.push([c/1e3,(g*x+b*u0(c-34,22)+e*u0(c-56,30))*.001,w*i*.001,S*.001])}}return o.push([.217,.002,.001,.008]),{rows:o,sculpt(v,h,u,l){const p=v[1]*1e3,d=ro(v[0])*1e3;if(u<=0){v[2]=-o[l][3]*u;return}const f=u0(d-31,17),n=u0(d,8.7+st(a));let s=-1e3*o[l][2]*u**.76;s+=f*(9*u0(p-105,13)-5.7*u0(p-104,6)-4*u0(p-123,8)),s-=5.9*u0(d-39,22)*u0(p-82,18)+e*u0(d-36,20)*u0(p-64,22),s-=n*(12*u0(p-90,29)+2*u0(p-84,16))+(15+ae(a)*2)*u0(d,11.5)*u0(p-72,9),s-=8*u0(d-12,5.7)*u0(p-69,5.4)+3*u0(d,4)*u0(p-63,5),s+=2.7*u0(d-10,3.3)*u0(p-66,2.3)+1.6*u0(d,2.6)*u0(p-55,7),s-=5*u0(d,23)*u0(p-45,16)+3.4*u0(d-5,15)*u0(p-46,4)+4*u0(d,16)*u0(p-37,4.6),s+=2*u0(d,19)*u0(p-42,1.7)+2.5*u0(d,17)*u0(p-28,5)+3*u0(d-23,5)*u0(p-42,6),r&&(s+=1.4*u0(d-32,19)*u0(p-92,2.7)+1.9*u0(d-20+(p-56)*.39,2.4)*u0(p-56,15)),v[2]=s*.001}}}function ps({who:a,female:t,aged:r,far:m,hair:g,form:b,ribbon:i}){const e=.39*ae(a*1.8+.7),o=!t,v=r?"aea296":t?"49332f":"382723",h=m?6:18;function u(d,f,n){const s=st(d),c=ae(d),x=J1(0,s),w=J1(0,-s),S=87+x*(r?88:o?73:82)-w*51-20*u0(ro(d)-1.23,.2)+2.2*ae(9*d+a)+2.8*st(3*d)+4*ae(4*d+a*.53)+1.6*st(21*d)+3*u0(d-e,.096),U=(1-f)*Math.acos((S-122)/110),T=ae(U),_=st(U);return[(84+n)*T*c*.001+.013*e*f,(122+(106+n)*_)*.001,((s<0?10:0)+3-(102+n)*T*s)*.001]}if(b(g,Array.from({length:h+1},(d,f)=>[f/h,.08,.1]),3,60,(d,f,n,s)=>{const c=Math.atan2(f,n),x=u(c,s/h,1.55*ae(13*c+a));d.splice(0,3,...x)}),m)return;for(let d=0;d<116;d++){const f=(d/116-.5)*2*q1,n=f<e?-1:1,s=ae(12*f+a),c=.5+.5*ae(1.26+d*87.81),x=[],w=[];for(let S=0;S<=8;S++){const U=S/8,T=ae(U*q1),_=f+(e-f)*.39*U+n*.06*T,A=u(_,U*.97,1+T*(2.6+c*3.3+s)+s*1.6);A[1]-=(.002+.009*c+(o?.006:.001)*s)*(1-U)**7,x.push(A),w.push(16e-5+.003*T**.65*(.65+.36*c))}i(d%9?g:v,x,w)}const l=e<0?1:-1,p=r?.007:o?.028:a%3===1?.035:.012;for(let d=0;d<64;d++){const f=d/63,n=1.93*(f-.5),s=.5+.5*ae(d*578.2341),c=[],x=[];for(let w=0;w<=8;w++){const S=w/8,U=ae(q1*S),T=u(n*(1-.45*S)-l*(.41*U+.12*S),.015+.57*S,1+3*s+3*U);T[1]-=p*(1-S)**4*(.16+.78*s+.1*ae(11*n)),T[2]-=.008*(1-S)**4,c.push(T),x.push((8e-5+.00175*U)*(.3+s*.7))}i(d%11?g:v,c,x)}for(const d of[-1,1])for(let f=0;f<12;f++){const n=d*(.72+.042*f),s=u(n,.12,2.3),c=u(n,0,2);i(f%6?g:v,[s,c,[c[0]+d*.004,c[1]-.012,c[2]+.002],[c[0]+d*.005,c[1]-.023-.008*st(f*4),c[2]+.008]],[.001,85e-5,58e-5,7e-5])}}const us=`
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
`,ds=`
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
 float edge=clamp(164.-max(0.,67.-y)*.7,104.,164.);
 float px=m.x-sign(x)*min(r*width,edge);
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
 float front=1.-smoothstep(-.057,-.018,p.z);
 float detail=1.-smoothstep(.002,.009,width);


 float eyeX=eye.x/15.;
 float curve=eye.y-.085*eye.x;
 float arc=clamp(1.-eyeX*eyeX,0.,1.);
 float aperture=5.6*pow(arc,.7);
 float mask=(1.-smoothstep(aperture+.9,aperture+2.4,abs(curve)))*(1.-smoothstep(14.,17.,abs(eye.x)))*front;
 float iris=length(eye);
 vec2 move=expression.zw*vec2(3.4,2.6)*(1.-smoothstep(4.,11.,iris))*mask;
 vec3 albedo=sampleHead(facialUV(p-vec3(move*.001,0.)));
 float blink=expression.y;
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
 vec3 base=mix(vec3(.49,.231,.143),albedo,front);
 #else
 vec3 base=mix(tint,albedo,front*plateLoaded);
 #endif
 vec3 scatter=radiance+vec3(.063,.056,.052)*(.7+.3*n.y);
 float oily=exp(-.002*x*x)*smoothstep(53.,70.,q.y);
 float damp=.4+.39*oily+.12*smoothstep(112.,135.,q.y);
 vec3 outColor=base*scatter+shine*damp;
 vec2 glint=eye-vec2(move.x*sign(q.x),move.y)-vec2(1.75*sign(q.x),1.46);
 float spec=(1.-smoothstep(.1,1.12,length(glint)))*mask*(1.-blink)*detail;
 outColor+=min(vec3(.66),radiance*.49)*spec;
 outColor+=mask*(1.-cover)*shine*.8;
 return outColor;
}
`,{PI:Te,sin:be,cos:mt,min:B1,max:w1,abs:H1}=Math,Tt=17.11,G1=10.79,He=(...a)=>new j0(...a);function ms(a,t){const r=[],m=[],g=[],b=[],i=[];let e=0;function o(F,y,V=4){const B=new Ae("#"+F),$=r.length/3;r.push(...y.attributes.position.array),m.push(...y.attributes.normal.array);for(let X=0;X<y.attributes.position.count;X++)b.push(e,V),g.push(B.r,B.g,B.b);if(y.index)for(let X of y.index.array)i.push($+X);else for(let X=0;X<y.attributes.position.count;X++)i.push($+X);y.dispose()}const v="12191d",h="3e4c52",u="a83924",l="cf9d45",p="bcc2ae",d="93ffec",f=(F,y,V,B,$,X,P,Y=4,z=0)=>o(F,new de($,X,P).rotateY(z).translate(y,V,B),Y),n=(F,y,V,B,$,X,P=4)=>o(F,new te($,$,X,18).translate(y,V,B),P),s=(F,y,V,B,$=5)=>{const X=He(...V).sub(He(...y)),P=He(...y).lerp(He(...V),.5);o(F,new te(B,B,X.length(),7).applyQuaternion(new e1().setFromUnitVectors(He(0,1,0),X.normalize())).translate(...P.toArray()),$)},c=(F,y,V,B,$,X,P)=>o(F,new n1(B,$,X,2,P).translate(0,y,V));c(v,.145,0,.37,.177,.492,.048),c(l,.247,.007,.415,.196,.497,.059),c(h,.323,.104,.382,.143,.258,.038),f(v,0,.201,-.242,.303,.103,.021);for(let F of[-1,1]){f(d,F*.101,.216,-.257,.073,.016,.009,6),s(v,[F*.145,.182,-.149],[F*.179,.102,-.259],.018),n(p,F*.179,.099,-.259,.03,.064,5);for(let y=-2;y<=2;y++)f(h,F*.208,.266,.072+y*.035,.004,.059,.017);f(u,F*.116,.264,.255,.068,.024,.009,6);for(let y of[-1,1])f(p,F*.171,.277,y*.186,.017,.013,.021,5)}f(v,0,.053,-.209,.194,.067,.094);for(let F=-3;F<=3;F++)f(p,F*.023,.059,-.259,.006,.044,.009,5);n(v,0,.37,-.098,.075,.059),n(u,0,.398,-.098,.078,.02),n(h,0,.418,-.098,.063,.029,5),f(p,0,.395,.109,.272,.013,.14,5);for(let F=-3;F<=3;F++)f(v,F*.034,.403,.109,.017,.007,.108,4,-.4);e=1,f("ffae23",0,0,-.078,.035,.013,.01,6);for(let F of[-1,1]){e=F<0?2:3,n(h,0,.08,0,.086,.029),n(l,0,.096,0,.071,.013);for(let y=0;y<30;y++){const V=y*Te/15;s(y%7===0?"d49d59":"243434",[.065*be(V),.072,.065*mt(V)],[.136*be(V+.21*F),.014,.136*mt(V+.21*F)],.011,4),y%5===0&&f(p,.041*be(V),.105,.041*mt(V),.012,.009,.022,5,V)}e=F<0?4:5;for(let y of[-1,1]){const V=.188*y;o(v,new te(.072,.072,.066,20).rotateZ(Te/2).translate(V,0,0)),o(h,new te(.044,.044,.075,14).rotateZ(Te/2).translate(V,0,0),5);for(let B=0;B<5;B++){const $=B*Te*.4;f(l,.228*y,.028*mt($),.028*be($),.009,.008,.008)}}}e=6,f("ffb122",0,0,0,.104,.014,.008,6);const x=[];for(let F=0;F<8;F++){e=F+7;const y=["dcc485","537246","ae5942","deb994"][F%4];for(let V of[-1,1])o(y,new de(.041,.003,.081).rotateZ(-V*.283).translate(.019*V,0,0));F%2===0&&f(h,0,.009,-.01,.034,.003,.012),x.push({x:Tt+.217*be(F*2.43),z:9.07-F*2.384+.412*mt(F*7.32),done:!1})}const w=new lt;for(let[F,y,V]of[["position",r,3],["normal",m,3],["reflectance",g,3],["jointKind",b,2]])w.setAttribute(F,new Ke(y,V));w.setIndex(i),w.boundingSphere=new t1(He(),24);const S=Array.from({length:15},()=>new re),U=new we({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,glslVersion:t.glslVersion,uniforms:{...t.uniforms,rig:{value:S},firstPerson:{value:0},fit:{value:He(1,1,1)},outfit:{value:He(1,1,1)},expression:{value:new Ze},affect:{value:new Ze}}}),T=new E0(w,U);T.name="Chổi 07 · Alley recycler",a.add(T);const _=new E0(new ct(.921,1.067).rotateX(-Te/2),new we({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.003,.006,.01,.68*exp(-dot(st,st)*18.));}"}));_.position.y=.008,T.add(_);let A=7.21,L=1,R=Te,H=.61,G=null,q=0,O=0,W=0;return T.userData.collected=0,(F,y)=>{const V=B1(.1,w1(0,G===null?0:y-G));G=y;const B=F==null?void 0:F.p;T.visible=!B||Math.hypot(B.x-Tt,B.z-A)<36;const $=B&&B.y<1&&H1(B.x-Tt)<(F.bike?1.28:.88)&&H1(B.z-A)<(F.bike?3.1:1.56),X=$&&(B.z-A)*L>-.25;if(q>0){q=w1(0,q-V);const P=q*q*(3-2*q);R=Te*(L===1?1-P:P)}else W=X?W+V:0,H+=(X?0:.662-H)*(1-Math.exp(-V*3.6)),X&&(H*=Math.exp(-V*11)),A+=L*H*V,O+=H*V/.072,(H1(A)>=G1&&A*L>0||W>.78)&&(A=w1(-G1,B1(G1,A)),q=1,L*=-1,H=W=0);T.position.set(Tt,0,A),T.rotation.y=R,S[1].makeRotationY(y*5.12).setPosition(0,.398,-.098);for(let P of[-1,1])S[P<0?2:3].makeRotationY(P*13.74*y).setPosition(P*.179,0,-.259),S[P<0?4:5].makeRotationX(-O).setPosition(0,.077,.13*P);S[6].makeScale($&&be(y*15)>0?1:.001,1,1).setPosition(0,.29,-.245);for(let P=0;P<x.length;P++){const Y=x[P],z=(Y.z-A)*L;Y.done&&z>8.3&&(!B||Math.hypot(B.x-Tt,B.z-Y.z)>6)&&(Y.done=!1),!Y.done&&z<.182&&z>=.099&&!q&&(Y.done=!0,T.userData.collected++);const M=Y.done?1:q||z<0?0:B1(1,w1(0,(.612-z)/.43)),D=(Y.x-Tt)*(1-M)+.048*be(8*M)*M*(1-M),j=Y.z-A+.033*be(M*Te)*L,k=1-M*M;S[P+7].makeRotationFromEuler(new ft(.417*be(M*Te),P*6.9-R+M*3.12,.7*be(M*Te),"YXZ")).scale(He(k,k,k)).setPosition(D*mt(R)-j*be(R),.016+.049*M,D*be(R)+j*mt(R))}}}const{sin:Z0,cos:Ut}=Math,De=(...a)=>new j0(...a),hs=De(0,1,0),vs={check:[21,22,25,32,44,49,51,55,56,57,80,81,82,84,88,89,90],scan:[58,59,91],cargo:[29,95,98,101],credit:[53,74,75,76,77,79,86],radio:[30],probe:[42,48,50,54,78,83,85,94,96,97],drink:[37,38,47,92,99,104,105],kettle:[34,45,46],letters:[43,52,87],paper:[102,103],date:[35,36],mix:[5],keys:[41],array:[2],sing:[93],bass:[100]},Kt=new Map(Object.entries(vs).flatMap(([a,t])=>t.map(r=>[r,a])));function gs(a,{set:t,box:r,ell:m,line:g,chain:b,form:i}){const e=Kt.get(a),o="a0adb3",v="1d2933",h="e4a045",u="6dddc4";if(e==="cargo"){t(11),r("ad7d53",.17,-.056,-.054,.296,.183,.218,1),r("866246",.17,.036,-.054,.292,.004,.029,4),r("e7d9b3",.17,.04,-.054,.123,.005,.109,1);for(let l of[.074,.266])r(v,l,-.056,-.054,.019,.192,.222,4),r(h,l,.046,-.087,.027,.009,.031,5);for(let l=0;l<14;l++)r("292d3d",.13+.006*l,.044,-.067,.001+.002*(l%2),.002,.032,4);r("9e332e",.191,.044,-.025,.055,.002,.016,4)}if(e==="scan"||e==="radio"){t(14),r(v,-.026,-.061,0,.058,.163,.061,4),r("596069",-.026,-.06,-.03,.064,.109,.009,5);for(let l=0;l<6;l++)r("1a2832",-.026,-.093+.013*l,-.037,.052,.006,.008,4);if(r(o,-.026,.022,0,.066,.017,.074,5),e==="scan"){r("ad2828",-.026,.019,-.06,.075,.069,.133,4),r(v,-.026,.019,-.128,.066,.055,.011,4),r("ff452e",-.026,.019,-.135,.047,.008,.003,6),t(11),r("dfdbbb",.067,-.068,-.028,.106,.009,.076,4),r("a22728",.059,-.061,-.051,.088,.007,.014,4);for(let l=0;l<9;l++)r("1f2126",.033+.006*l,-.061,-.017,.003,.007,.02,4)}else g(v,[-.035,.03,-.013],[-.036,.182,-.011],.007,4),r(u,-.026,.003,-.034,.026,.011,.005,6)}if(e==="check"||e==="array"||e==="probe"||e==="credit"){t(11);const l=e==="probe",p=.107,d=-.039;if(r(v,p,-.065,d,.227,.029,.171,4),l){r("257054",p,-.046,d,.199,.012,.145,4),r("1c2432",p,-.036,d,.073,.019,.073,4),r(o,p,-.023,d,.054,.01,.054,5);for(let f=0;f<8;f++){for(let n of[-1,1])r("bf9258",p-.031+.009*f,-.038,d+.046*n,.006,.011,.019,5);r("c09150",.055+.015*f,-.04,.031,.008,.009,.014,5)}for(let f=0;f<3;f++)r(v,.173,-.036,-.077+.038*f,.033,.012,.021,4);r(u,.031,-.035,-.083,.017,.009,.014,6)}else{r("16363a",p,-.048,d,.203,.006,.139,4);for(let f=0;f<7;f++){const n=.064+.029*Ut(f*1.36+a);r(f%3===0?h:u,.024+n*.5,-.043,.012-f*.017,n,.002,.006,6);const s=.014+.084*Math.abs(Z0(f*.314+a));r(f<5?u:h,.13+f*.009,-.043,.016-s*.5,.006,.002,s,6)}r("967745",p,-.083,-.039,.074,.01,.018,5);for(let f=0;f<3;f++)r("769392",p,-.085,-.069+.008*f,.122,.007,.004,4)}t(14),e==="credit"?(r(h,-.063,-.074,-.048,.096,.067,.008,5),r(v,-.063,-.056,-.053,.087,.012,.003,4),r(u,-.086,-.087,-.053,.016,.014,.003,6)):(g(l?h:v,[.046,-.014,.052],[-.067,-.093,-.061],l?.015:.008,4,9),g(o,[-.067,-.093,-.061],[-.098,-.115,-.092],.004,5),l&&g("ff9636",[-.04,-.075,-.034],[-.051,-.083,-.045],.016,6))}if(e==="drink"||e==="kettle"||e==="date"){const l=a===36?-1:1;t(l===1?14:11);const p=-.045*l;e==="kettle"?a===34?(i(o,[[-.178,.037,.037,0,p],[-.018,.046,.046,0,p],[.019,.03,.03,0,p],[.046,.023,.023,0,p]],5,14),i("64402c",[[-.099,.042,.042,0,p],[-.072,.045,.045,0,p]],4,14)):(g("744b2e",[0,-.076,.052],[0,-.077,-.056],.015,4),g("beb9ac",[0,-.077,-.056],[0,-.137,-.207],.008,5),m("9f9c8e",0,-.138,-.239,.058,.011,.047,5),m(a===45?"c2934d":"ab5621",0,-.13,-.239,.051,.013,.041,4)):(i(a===105?"e5dcb7":"357073",[[-.139,.036,.036,0,p],[-.022,.045,.045,0,p],[-.007,.046,.046,0,p]],4,14),i("d2b371",[[-.036,.045,.045,0,p],[-.023,.047,.047,0,p]],5,14),m("623927",p,-.007,0,.043,.003,.043,4),a!==105&&g("efcc89",[p,-.021,0],[p+.02*l,.063,.023],.003,4))}if(e==="letters"){t(11);const l=a===87?"eee2bf":a===43?"4674be":"a85949";for(let p=0;p<4;p++)r(l,.087,-.072+p*.007,-.031,.222,.006,.172,1,0,p*.065);if(r(a===87?"a64326":"f3cb8c",.051,-.045,-.088,.115,.002,.022,1),a===87)for(let p=0;p<6;p++)r("413323",.089,-.044,-.063+p*.016,.14+.038*Z0(p),.002,.005,4);if(a!==87)for(let p=-2;p<3;p++)r("e7b25a",.071,-.044,-.025+p*.018,.164,.002,.003,1)}if(e==="paper"){t(14);const l=a===103?"eab34a":"d3e0d5";for(let p of[-1,1])r(l,-.049,-.026,p*.031,.186,.072,.006,1,-.51*p),r(l,-.049+p*.031,.023,0,.087,.072,.004,1,0,0,-p*.79);if(r("a94736",-.049,-.035,0,.163,.013,.059,1),a===103){t(1),r("1c5357",0,.212,.176,.287,.312,.122,4),r("da9854",0,.163,.24,.238,.134,.046,4),r("ffe8ad",0,.169,.265,.081,.028,.005,1);for(let p of[-1,1])b("213e43",[[p*.104,.175,.154],[p*.116,.434,.085],[p*.12,.457,-.055],[p*.116,.307,-.125],[p*.139,.136,-.066],[p*.106,.114,.156]],.018,1)}}if(e==="sing"&&(t(14),g(v,[.036,-.132,-.04],[-.047,.016,.064],.018,4),m(o,-.055,.027,.071,.034,.032,.034,5)),e==="bass"){t(1);const l="874330";m(l,.079,.078,-.205,.162,.153,.042,4),m(l,-.01,.087,-.205,.163,.117,.044,4),g("c98252",[.045,.082,-.205],[-.558,.294,-.21],.037,4,8);for(let p=-2;p<=1;p++)g("d9c694",[.142,.053+p*.009,-.251],[-.559,.303+p*.009,-.251],.0013,5);for(let p=0;p<10;p++)r("b69066",-.149-p*.036,.154+p*.0125,-.247,.004,.064,.006,5,0,0,-.34);b("453539",[[.157,.073,-.168],[.137,.393,.071],[-.087,.461,.054],[-.15,.402,-.065],[-.112,.116,-.208]],.019,4)}}const Dn=a=>(a=Math.max(0,Math.min(1,a)),a*a*(3-2*a));function bs(a,t,r=0){const m=(a*t+r)%1;return Dn((m-.07)*5)*(1-Dn((m-.48)*4.2))}function xs(a,t,r){const m=Kt.get(a);if(!m)return null;const g=t*(.946+.008*(a%13))+a*4.872,b=1-r,i=b*bs(g,.153),e=b*(.5+.5*Z0(g*3.67)),o=b*(.5+.5*Ut(g*1.91)),v=m==="date",h=m==="sing"||m==="bass",u=a>=102,l=m==="drink"||m==="date",p=m==="keys"||m==="kettle"||m==="mix"||m==="array",d=(t*.19+a%2*.5)%1,f=(v||u)&&d>.11&&d<.45;return{job:m,c:g,lift:i,beat:e,move:o,chat:f,active:b,lean:v?.035:u?.015+.084*i:p?.262+.079*o:l||h?.028:.105+.093*e,pitch:m==="scan"?-.47*i:v||h?-.03:u?-.31+.28*i:l?-.11+.19*i:p?-.49+.16*o:-.507+.32*i,yaw:m==="scan"?.61*Ut(g*.67)*(1-i):v?(a===35?1:-1)*(.33+.08*Z0(t*.92)):u?.087*Ut(g):.157*Z0(g*.87),turn:v?(a===35?1:-1)*.19:Z0(g*1.94)*(p||h?.137:.063),smile:v||u?.47:.03}}function ws(a,t,r,m,g,b,i,e,o){const{id:v,mesh:h}=a,u=r?1:-1,{job:l,c:p,lift:d,beat:f,move:n,active:s}=m,c=h.scale.y,x=(A,L,R)=>e.set(A/h.scale.x,L/c,R/h.scale.z),w=(A,L,R)=>e.set(A,L,R).sub(h.position).applyAxisAngle(hs,-h.rotation.y).divide(h.scale);let S=0;if(l==="cargo")e.set(u*.169,1.067+.147*d+.021*f,-.301-.056*d-.062*n);else if(l==="scan")r?e.set(.188-.164*d,1.122+.253*d,-.221-.022*n):e.set(-.098,1.1+.079*d,-.397),r&&(S=-.041+.836*d);else if(l==="radio"){if(!r)return o;e.set(.207,1.056,-.206).lerp(g.clone().add(De(.099,.041,-.159)),d)}else if(["check","probe","array","letters","credit"].includes(l)){const A=l==="probe",L=l==="letters",R=1.129+.188*d+.028*f,H=De(-.133+.044*n,R,-.346-.043*n+.056*d);if(e.copy(H),r)if(l==="credit")e.set(.227-.132*n,1.179+.102*d,-.271-.249*d);else if(L)e.add(De(.186-.089*n,.047+.084*f,-.019+.073*Z0(p*2.8)));else{const G=.5+.5*Ut(p*(A?7.21:10.128));e.add(De(.207+.058*Z0(p*1.84),.074+(A?.022:0)+.064*G*G,.055+.048*Z0(p*1.17))),l==="array"&&e.lerp(De(.113,1.28,-.557),f*s)}}else if(l==="mix"){w(26.744+.055*Z0(p*2.11+r),1.181+.021*f,r?-.256+.07*n:.239+.082*f);const A=r?d:0;e.lerp(g.clone().add(De(.126,.011,-.04)),A),S=1.347+1.51*A}else if(l==="keys"){const A=Math.pow(.5+.5*Z0(p*22+r*3.4),2)*s;w(29.707+.053*n,1.136-.022*A,-11.75+u*.093+.079*Z0(p*3.07+r)),S=1.29}else if(l==="kettle")if(v===34){const A=.066*Z0(p*13)*d;e.set(u*.125-.076*d,1.227+.169*d+A,-.341+.074*d+A),r||(e.x+=.113*d)}else r?e.set(.034+.127*Ut(p*2.1),1.184+.084*f,-.28+.085*Z0(p*2.1)):e.set(-.164,1.08+.078*n,-.354);else if(l==="drink"||l==="date")if(l==="date"&&r===(v===35?0:1)){const A=v===35?-1:1;w(22.105+A*.069,.979+.044*Z0(t*1.28)+.014*A,1.912+.024*Z0(t*.94)),S=.951}else if(r===(v===36?0:1)){const A=l==="date"?.45*d:d;e.set(.231*u,v>=104?.807:1.157+.021*n,-.256),e.lerp(g.clone().add(De(.074*u,.028,-.166)),A)}else if(v>=104)x(-.208,.692,-.348-.057*n),S=.889;else return o;else if(l==="paper"){const L=v===103?.719:.758;r?x(.075+.095*Z0(p*1.3),L+.139*d,-.362+.095*d-.076*n):x(-.114+.054*n,L-.041+.079*d,-.344+.091*d)}else if(l==="sing")r?e.copy(g).add(De(.064,.022,-.203-.14*d)):(e.set(-.281,1.174+.474*f,-.306),S=1.242+1.51*f);else if(l==="bass"){const A=.088*n;e.set(...r?[.082+.025*Z0(p*19),.181+.03*f,-.279]:[-.375+A,.263-.35*A,-.269]).applyMatrix4(a.rig[1])}else return o;const{upper:U,fore:T}=a.shape,_=e.clone().sub(b);return _.length()>U+T&&e.copy(b).add(_.setLength(U+T)),i.copy(Xe(b,e,De(u*.743,-1,.41),U,T)),S}const{sin:Re,cos:Rt,exp:ys,pow:_1,abs:Dt,max:en,min:tn,sqrt:ks}=Math,k0=(a,t)=>ys(-(a*a)/(t*t)),ht=[[-3,1,-46,-38],[0,22,-66,-15],[5,33,-74,-1],[14,47,-79,20],[27,57,-78,38],[44,64,-80,61],[66,69,-79,85],[84,73,-81,99],[105,74,-79,104],[122,74,-85,104],[148,76,-84,98],[165,73,-80,90],[181,66,-73,76],[198,46,-55,58],[210,23,-30,40],[215,1,4,7]];function W1(a){let t=0;for(;t<ht.length-2&&a>ht[t+1][0];)t++;const r=ht[t],m=ht[t+1],g=(a-r[0])/(m[0]-r[0]);return[1,2,3].map(b=>{const i=ht[en(0,t-1)],e=ht[tn(t+2,ht.length-1)],o=(m[b]-i[b])/(m[0]-i[0]),v=(e[b]-r[b])/(e[0]-r[0]);return(1-g)*(1-g)*((1+2*g)*r[b]+g*(m[0]-r[0])*o)+g*g*((3-2*g)*m[b]+(g-1)*(m[0]-r[0])*v)})}function X1(a,t){const r=Dt(a),m=k0(r-31,18);return 10*m*k0(t-109,12)-5*m*k0(t-108,6)-4*m*k0(t-126,8)-6*k0(r-38,23)*k0(t-86,17)-10*k0(r,9)*k0(t-90,32)-15*k0(r,12)*k0(t-74,10)-7*k0(r-12,6)*k0(t-69,5)+2*k0(r-9,3)*k0(t-66,2)-4.7*k0(r,22)*k0(t-48,17)-3.3*k0(r,18)*k0(t-45,4)-4*k0(r,17)*k0(t-35,5)+3*k0(r,16)*k0(t-26,5)-3*k0(r,21)*k0(t-15,10)+3*k0(r-25,6)*k0(t-39,5)}function Ms(a){const{put:t,set:r,cable:m,sphere:g,box:b,loft:i,r:e,high:o}=a;r("face",1),i("skin",[[350,74,73,4],[415,55,59,3],[472,51,53,5],[514,45,50,11],[546,44,49,15],[566,47,51,15],[610,51,53,11]]),r("face",2),t("face",se(o?192:104,o?142:92,(l,p)=>{const d=(l-.5)*xt,f=-3+p*218,[n,s,c]=W1(f),x=-Re(d)*n,w=Rt(d),S=w>0?s*_1(w,.76)+X1(x,f)*w:c*-w,U=en(0,tn(1,(.37-w)*2.65)),T=U*U*(3-2*U),_=.5-x/209,A=.961-f/209;return[x,f,S,_*(1-T)+(.5-Math.sign(x)*.239)*T,1-en(.04,tn(.953,A*(1-T)+.662*T))]}));for(const l of[-1,1])if(g("skin",[l*73,89,0],[12,27,12],[.19,0,-l*.14]),g("lip",[l*82,91,-3],[3,15,8],[.3,0,-l*.15]),m("skin",[[l*78,74,-7],[l*84,90,6],[l*84,107,4],[l*79,111,-6],[l*77,93,-11]],2.55,8),g("skin",[l*83,87,-8],[3,6,5]),g("copper",[l*80,71,-6],[2.3,2.3,2.3]),o)for(let p=0;p<28;p++){const d=p/27,f=l*(18+26*d),n=106+6*Re(bt*d)+2*d,[s,c]=W1(n),x=ks(1-(f/s)**2),w=c*_1(x,.76)+X1(f,n)*x;m("hair",[[f,n,w],[f+l*d,n+.7,w-1.4],[f+l*d*2,n+2*e()+.7,w-2.6]],.125,3,3)}r("hair",2);function v(l,p,d=0){const f=111+70*Rt(l)-19*k0(Dt(l)-1.33,.24)-6*k0(l,.15)-6*k0(Dt(l)-.41,.21),n=f+(215-f)*Re(p*bt/2),[s,c,x]=W1(n),w=Rt(l),S=(5+d)*Rt(p*bt/2),U=-(s+S)*Re(l),T=(w>0?c*_1(w,.76)+X1(U,n)*w:x*-w)-S*w;return[U,n+(10+d)*Re(p*bt/2),T+p*p*6]}t("hair",se(80,26,(l,p)=>v((l-.5)*xt,p))),g("hair",[0,136,68],[67,75,55]);for(const l of[-1,1])for(let p=0;p<(o?44:18);p++){const d=e(),f=2*e(),n=18*e();m(p%5?"hair":"silk",[[l*(46+d*8),179,-62+d*17],[l*(65+f),159,-46+d*25],[l*(74+f),133,-30+d*27],[l*(73+f),110-n*.5,-18+d*25],[l*(74-f),91-n,-11+d*33]],.25+1*e(),4,o?17:8)}g("hair",[0,181,109],[55,53,53],[],36),g("web",[0,173,98],[54,21,40],[.7,0,0]);const h=o?298:94;for(let l=0;l<h;l++){const p=(e()-.5)*xt,d=e()*9,f=e(),n=[];for(let s=0;s<=7;s++){const c=s/7,x=v(p*(1-.25*c)+Re(c*bt)*.1,.011+c*.91,1+f*6);x[2]+=c*c*(85+d),x[1]+=Re(c*bt)*d-c**4*7,n.push(x)}m(l%4?"hair":l%8?"silk":"strand",n,.23+e()*(o?1.8:2.6),o?5:4,o?18:9)}for(let l=0;l<(o?82:30);l++){let p=[],d=e()*xt;for(let f=0;f<12;f++){const n=f*.42,s=d+f*.062,c=52+e()*4;p.push([Rt(n)*c,182+Re(n)*c*Rt(s),108+Re(n)*c*Re(s)])}m(l%4?"hair":"silk",p,.6+2*e(),4,o?26:12)}for(const l of[-1,1])for(let p=0;p<(o?31:13);p++){let d=48+e()*20,f=e()*39,n=6*e(),s=p%4?1:.32;m(p%4?"hair":"strand",[[l*(d-11),178-n,-62+f*.43],[l*d,166,-71+f*.36],[l*(d+7),127,-60+f*.42],[l*(d+13),104-s*24,-53+f*.42],[l*(d+2+n),89-s*(41+f*.45),-55+f*.41],[l*(d+9),72-s*(34+f),-47+f*.42]],.13+.62*e(),4,o?26:12)}for(let l=0;l<24;l++){const p=(e()-.5)*120;m("hair",[[p*.7,148,84],[p,107,90-Dt(p)*.31],[p,64,75-Dt(p)*.21],[p*1.1,12+40*e(),64-Dt(p)*.31]],.2+e()*1.4,4,10)}r("link",2);const u=-1;b("rubber",[u*75,67,11],[18,43,29],4,[.22,0,0]),b("alloy",[u*84,67,11],[4,39,24],1.8,[.22,0,0]),b("glass",[u*87,67,11],[4,36,22],1.8,[.22,0,0]),b("lamp",[u*89.2,67,9],[1,21,3],.4,[.22,0,0]);for(const l of[54,80])for(const p of[-5,5])g("copper",[u*89,l,11+p+(l-67)*.22],[1.15,1.35,1.35]);for(let l=0;l<5;l++)b("body",[u*89.5,61+2.5*l,15+l*.48],[1.3,1,5],.35);for(let l=0;l<2;l++){const p=u*(78+6*l);m(l?"body":"rubber",[[p,51,9],[p,33,11+l*5],[p*.9,-5,32+l*5],[p*.69,-58,29]],1.59,7),m("copper",[[p,45,9],[p,51,9]],2.26,8)}}const{sin:ue,cos:$e,abs:zs}=Math,We=(a,t)=>Math.exp(-(a*a)/(t*t));function Un(a,t){return(r,m,g)=>{const b=-ue(g)*a,i=$e(g),e=-m,o=t?We(e-125,61):We(e-242,96),v=t?We(e-295,52):We(e-90,56)+.9*We(e-360,49),h=.12*e+b*2.7+i*ue(e*.016),u=v*(3.7*ue(h)+1.8*ue(1.63*h+2.6));r[0]+=a*(b*u+o*(t?3*b-2:4*b+3)),r[1]+=v*(b*5+ue(g*3+e*.033)*3),r[2]+=(t?9:-7)*o-i*u,t||(r[2]+=We(e-79,59)*5)}}function Ps(a,t,r){const m=$e(r),g=-t,b=We(g-214,56)*(3.4*ue(.142*g+2.9*ue(r))+1.5*$e(7*r-.046*g));a[0]-=ue(r)*b,a[2]-=m*b+5*We(g-172,62)}function js(a){const{box:t,sphere:r,cable:m,set:g,loft:b,put:i,high:e,r:o}=a;g("shell",1),b("coat",[[-44,139,106,8],[-39,165,118,5],[3,163,118,5],[21,158,109,5],[46,149,102,5],[57,153,108,5],[68,144,99,4],[98,142,101,3],[117,137,99],[132,141,102],[143,138,101],[163,147,108],[215,155,118,-3],[273,166,133,-12],[320,165,124,-6],[361,174,105,2],[383,185,101,4],[409,178,93,4],[426,158,87,4],[446,107,74],[460,76,60]],3.4,e?48:28,(u,l,p)=>{const d=We(l-115,65)*ue(4*p+l*.064);u[1]+=d*7,u[2]-=$e(p)*d*3.5}),b("web",[[401,93,84,6],[441,85,82,7],[453,69,66,7],[475,64,63,8],[478,70,65,9],[485,68,67,8],[491,61,62,10],[514,60,61,11],[518,59,60,10],[519,44,47,12]],2.7);for(let u=0;u<5;u++){const l=Array.from({length:25},(p,d)=>{const f=xt*d/24;return[-63*ue(f),488+u*5+4*ue(3*f+.52*u),10-63*$e(f)]});m(u===1?"rim":"rubber",l,1.65,5,48)}const v=(u,l,p=0)=>{const d=(u-.5)*xt;return[-(98+12*l+p)*ue(d),397+l*(135-41*$e(d)-17*$e(2*d))+ue(5*d)*3*l,9-(106+l*15+p)*$e(d)]};i("coat",se(64,10,v));for(const u of[.04,.89,1])m(u===.89?"rim":"rubber",Array.from({length:33},(l,p)=>v(p/32,u,1)),u===1?4:2.2);const h=[[0,12,-111],[0,119,-103],[0,186,-124],[0,283,-150],[0,362,-115],[0,420,-106],[0,475,-116]];m("rubber",h,8),m("alloy",h.map(([u,l,p])=>[u,l,p-6]),2.5),t("alloy",[0,461,-118],[10,17,6],2),t("body",[0,441,-121],[12,32,3],1);for(const u of[-1,1]){g("shell",1);for(let d=0;d<2;d++)m(d?"rubber":"rim",[[u*(23+d*3),64,-102],[u*(21+d*3),161,-111],[u*(23+d*3),270,-148],[u*(23+d*3),358,-113],[u*(27+d*3),423,-97]],1.5);if(e)for(let d=0;d<24;d++){const f=Math.min(5,Math.floor(d/4)),n=d/4-f,[s,c]=[1,2].map(x=>h[f][x]*(1-n)+h[f+1][x]*n);t("rim",[u*8,s,c-2],[1.3,6,2])}for(let d=0;d<3;d++)t("tape",[u*(51+d*7),322-d*2,-130+d*2],[4,14,2],0,[.44,u*-.24,-.38]);t("web",[u*80,128,-81],[94,97,27],9,[.1,-u*.39,u*-.15]),t("rubber",[u*84,165,-96],[97,27,8],3,[.16,-u*.39,-u*.15]),g("rig",1);const l=[[u*126,94,-49],[u*115,183,-89],[u*92,292,-131],[u*113,382,-87],[u*137,425,-44],[u*136,434,33],[u*117,355,100],[u*111,170,94],[u*129,86,66]];for(let d=-3;d<=3;d++)m(d===0?"rubber":"web",l.map(([f,n,s])=>[f+d*5.4,n,s]),5.2);for(const d of[-1,1])m("rim",l.map(([f,n,s])=>[f+d*18.8,n,s-3]),1.1);for(const[d,f,n]of[[297,-132,.23],[213,-107,-.4]]){const s=u*(d===297?93:105);t("body",[s,d,f],[47,43,16],4,[n,0,.1*u]),t("alloy",[s,d,f-7],[42,34,6],2,[n,0,.1*u]),t("rubber",[s,d,f-11],[32,23,5],1,[n,0,.1*u]),t("web",[s,d,f-15],[34,12,5],1,[n,0,.1*u])}for(let d=0;d<4;d++)t("tape",[u*118,384+6*d,-94+3*d],[26,2,1],0,[.5,0,-u*.27]);const p=u<0?9:12;g("shell",p),b("coat",[[-314,31,38],[-276,53,56],[-250,61,57],[-236,54,57],[-207,56,58],[-171,56,61],[-151,59,64],[-109,61,67],[-68,66,72],[-21,70,82],[15,65,71,0,-5*u],[43,44,52,0,-13*u],[55,22,30,0,-24*u],[58,0,0,0,-31*u]],2.5,e?36:22,Ps),b("orange",[[-149,65,68],[-120,67,69],[-65,71,77],[-19,75,86],[12,70,76,0,-3*u],[31,60,64,0,-10*u],[42,49,57,0,-14*u],[52,37,43,0,-21*u],[59,20,25,0,-30*u],[62,2,6,0,-37*u]],2.2),m("web",[[u*99,437,-14],[u*126,442,-13],[u*152,435,-11],[u*180,421,-10]].map(([d,f,n])=>[d-u*165,f-387,n]),5);for(let d=0;d<3;d++)m("rim",[[u*53,-180-10*d,-17],[u*54,-193-10*d,3],[u*55,-196-12*d,26]],1.2,4);b("web",[[-188,63,68],[-145,67,72]],1.4),b("tape",[[-176,66,70],[-156,68,73]],1.4);for(const d of[-1,1])m("rubber",[[-u*4,54,d*16],[u*43,23,d*40],[u*59,-46,d*52],[u*56,-143,d*43]],2.1);t("rubber",[u*73,-68,0],[9,85,67],4),t("web",[u*77,-68,0],[6,77,59],2);for(let d=0;d<3;d++)t("tape",[u*81,-58+d*12,0],[1,7,33],0,[.31,0,0]);if(t("orange",[u*81,-87,0],[2,3,41]),g("shell",p+1),b("coat",[[-245,39,41],[-218,43,40],[-205,46,47],[-177,47,48],[-141,49,53],[-111,54,57],[-83,55,59],[-56,55,58],[-39,54,57],[-21,51,54],[4,49,52],[25,39,41],[34,27,29]],2.5),b("rubber",[[-247,43,44],[-212,49,48],[-201,50,51]],1.2),t("web",[u*52,-103,-3],[16,124,73],7,[.02,0,-u*.05]),u===-1){t("body",[-60,-113,-5],[16,80,51],6),t("glass",[-70,-113,-5],[6,71,44],2);for(let d=0;d<7;d++)t(d<3?"lamp":"rim",[-74,-136+d*7,-9+d],[1,2,10+2*d])}g("gloves",p+2),b("web",[[-35,31,41],[-13,35,42],[5,34,36],[22,31,34]],1),m("rim",[[u*20,-24,-26],[u*27,-35,-11],[u*28,-36,15],[u*19,-37,33]],1.6,5),r("rubber",[0,-47,0],[29,61,47],[.11]),t("web",[u*21,-56,-2],[19,61,68],8);for(let d=0;d<4;d++){const f=-31+d*20,n=[66,71,67,55][d];m("rubber",[[u*6,-72,f],[u*10,-98,f],[u*2,-96-n*.47,f-3],[-19*u,-79-n,f-6]],9.4,8),r("coat",[u*26,-80,f],[11,17,10])}m("web",[[0,-24,-25],[-u*20,-61,-48],[-u*27,-96,-44]],14,9)}g("rig",1),t("web",[0,264,-148],[180,27,13],5),t("body",[15,264,-158],[62,35,17],4);for(const u of[-6,4,32,37])t("alloy",[u,264,-166],[3,21,3]);t("orange",[17,264,-168],[13,21,4],1);for(let u=0;u<6;u++)t("rim",[54+u*5,264,-156],[1,20,2]);g("pack",1),t("web",[0,255,112],[241,317,93],25),t("rubber",[0,258,159],[213,300,63],19),t("body",[0,266,189],[181,264,32],13),t("coat",[0,268,205],[164,245,14],5);for(const u of[-1,1]){t("alloy",[u*94,258,196],[10,239,15],4),t("web",[u*120,232,132],[46,151,74],10);for(let l=0;l<4;l++)t("rubber",[u*124,197+21*l,164],[41,11,11],3);for(let l=0;l<5;l++)r("alloy",[u*75,162+50*l,213],[3,3,3],[],9)}for(let u=0;u<9;u++)t("rubber",[0,164+u*10,214],[128,7,8],2),t("rim",[0,166+u*10,218],[121,1.5,3]);t("orange",[0,313,214],[131,93,9],3);for(const u of[14,28,39])t("web",[u,284,219.5],[3,18,2]);for(const u of[276,292])t("web",[21,u,219.5],[14,3,2]);for(let u=0;u<12;u++)t("alloy",[-44+8*u,334,228],[1,3,2]);t("rubber",[0,322,222],[116,49,10],4);for(let u=0;u<12;u++)t(u<7?"lamp":"body",[-44+8*u,321,228],[5,14,4]);for(let u=0;u<3;u++)t("tape",[-44+16*u,284,220],[9,18,2],0,[0,0,-.42]);for(let u=0;u<2;u++){const l=u*31+20;m("alloy",[[l,399,164],[l,423,164]],11,10),m(u?"red":"rubber",[[l,424,164],[l+13,468,150],[121+u*8,419,81],[149,419-u*7,57],[149,415,-48],[140,372,-83]],5,8);for(let p=0;p<4;p++)m("body",[[l,424+p*4,164],[l,426+p*4,164]],7,7)}m("rubber",[[-69,398,152],[-69,526,154]],5,8),m("body",[[-69,514,154],[-69,565,154]],3,8),m("copper",[[-69,552,154],[-69,557,154]],4,9)}function Ss(a){const{box:t,sphere:r,cable:m,set:g,loft:b,high:i}=a;g("pants",0),b("cloth",[[-111,54,65,9],[-98,116,93,8],[-89,143,112,8],[-71,163,123,8],[-46,174,126,10],[-34,177,124,11],[-11,171,121,8],[25,161,116,5],[65,139,102]],2.6),b("web",[[-39,178,129,10],[-34,179,130,10],[-3,174,128,9],[5,169,124,9]]),t("rubber",[0,-20,-122],[59,35,11],4),t("alloy",[0,-19,-129],[44,24,6],3),t("body",[0,-19,-133],[31,13,4],2),m("web",[[0,-93,-86],[0,-74,-115],[0,-52,-118],[0,-39,-119]],2.7,5);for(const e of[-1,1])t("cloth",[e*75,-17,-109],[14,51,8],2,[0,-e*.42,0]),m("rim",[[e*57,-38,-115],[e*108,-67,-87],[e*149,-85,-56]],1.7);b("rubber",[[7,161,115],[43,156,112]]);for(const e of[-1,1]){const o=e===-1?3:6;g("pants",o),b("cloth",[[-471,46,52],[-445,60,65],[-422,61,67],[-401,64,71],[-372,68,74],[-347,66,73],[-307,71,78],[-244,76,86],[-182,81,94],[-138,87,98],[-112,91,103],[-81,91,108],[-54,86,105],[-27,80,96],[0,72,81],[31,53,71]],2.3,i?40:24,Un(e,!1));for(const v of[-1,1])m("web",[[e*82,-103,29*v],[e*79,-206,29*v],[e*70,-305,29*v],[e*64,-367,21*v]],1.8,5);t("cloth",[e*98,-197,9],[25,126,106],10);for(let v=0;v<2;v++)t("web",[e*112,-174,37-53*v],[9,53,15],3),t("alloy",[e*117,-191,37-53*v],[5,12,12],2);t("web",[e*80,-181,9],[40,155,114],13,[.05,0,.03]),t("rubber",[e*101,-131,10],[12,50,113],5);for(const v of[-23,39])t("rim",[e*106,-149,v],[7,16,17],2);m("web",[[e*42,-36,-88],[e*60,-187,-64],[e*47,-345,-59]],2),g("pants",o+1),b("cloth",[[-414,44,43],[-332,52,61],[-306,57,64],[-283,55,63],[-256,51,61],[-209,54,62],[-164,61,68],[-105,64,69],[-68,62,66],[-37,57,63],[0,61,64],[26,52,46]],2.4,i?40:24,Un(e,!0));for(const v of[-92,-232]){const h=v===-92?66:57;b("web",[[v-12,h,h+4,6],[v-9,h+2,h+6,6],[v+9,h+2,h+6,6],[v+12,h,h+4,6]]),t("body",[e*(h+2),v,14],[9,24,41],4),t("rim",[e*(h+7),v,7],[4,16,15],1)}m("rim",[[e*44,-138,-44],[e*42,-203,-39],[e*40,-249,-40],[e*44,-300,-38]],2),t("web",[0,-19,-55],[108,126,43],21),t("body",[0,-16,-75],[89,92,18],8);for(let v=-2;v<=2;v++)t("rubber",[0,-17+15*v,-85],[72-9*zs(v),6,6],2);g("boots",o+2),b("rubber",[[-84,60,144,-64],[-73,67,146,-64],[-51,66,147,-64],[-33,65,138,-59],[-11,57,121,-47],[16,54,87,-20],[47,57,69,-3],[103,61,75,0],[116,60,68],[119,34,51]]),b("web",[[-54,67,147,-65],[-32,65,139,-60],[-12,60,124,-49],[24,54,81,-10],[87,62,77],[100,64,77]],1.3),b("rubber",[[-65,54,59,-146],[-59,61,68,-146],[-45,62,70,-145],[-34,59,66,-145],[-24,55,60,-142],[-18,51,56,-138],[-13,45,49,-129],[-10,34,37,-121],[-8,18,16,-113]],.8,i?36:20,(v,h,u)=>{v[0]-=e*3.5*$e(u),v[1]+=Math.max(0,(-v[2]-162)*.104)});for(const v of[-1,1])m("rim",[[v*41,-13,-86],[v*47,-22,-126],[v*49,-27,-167],[v*31,-29,-197],[0,-29,-205]],1.45,5),m("web",[[v*38,8,-95],[v*54,-21,-99],[v*64,-38,-72],[v*56,-35,12],[v*56,25,26]],3.2,5);m("web",[[0,86,69],[0,127,78],[0,138,60],[0,110,52]],6.5,6);for(let v=0;v<11;v++)t("rubber",[0,-86,-187+24*v],[v===0||v===10?78:105,11,15],3,[0,.04*e,0]);for(let v=0;v<6;v++){const h=2+v*15,u=-105+Math.min(42,11*v);for(const l of[-1,1])r("alloy",[l*33,h,u],[5,5,5],[],10),m("rubber",[[l*33,h,u],[0,h+6,u-21],[-l*33,h+9,u+5]],3.2)}}}function As({set:a,loft:t,sphere:r,cable:m}){a("jersey",1),t("coat",[[-47,166,106],[-37,163,107],[-9,157,107],[8,155,107],[21,145,99],[49,153,105],[61,144,98],[86,139,94],[116,131,92],[130,129,91],[143,137,98],[156,138,98],[183,137,96],[219,143,102,-4],[272,157,116,-12],[299,160,113,-9],[331,159,103,-4],[374,171,92,2],[397,167,85,3],[419,147,79,3],[435,110,72],[443,71,59]],2.85,28,(b,i,e)=>{b[1]+=4*Math.sin(i*.085+3*e)*Math.min(1,Math.max(0,(391-i)/75)),b[2]+=3*Math.cos(5*e-i*.056)*Math.sin(i*.023)}),t("web",[[430,85,68],[441,80,65],[449,74,61],[450,66,59],[445,48,48]],1),t("tape",[[436,83,68],[439,81,67]],.36);for(let b=0;b<3;b++){const i=[];for(let e=0;e<=14;e++){const o=e*Math.PI/7,v=65+b*9+9*Math.sin(o);i.push([v,326+10*Math.cos(o),-109+.353*(v-59)])}m("orange",i,1.54,4,15)}for(const b of[-1,1]){const i=b<0?9:12;a("jersey",i),t("skin",[[-301,28,32],[-281,39,39],[-251,42,41],[-211,45,46],[-176,48,52],[-129,51,55],[-110,39,41]],0,20),t("coat",[[-171,54,57],[-168,59,62],[-158,60,62],[-149,56,59],[-127,58,60],[-112,60,63],[-77,63,64],[-42,66,73],[-6,65,71],[19,59,61,0,-6*b],[38,43,48,0,-14*b],[49,24,29,0,-20*b],[53,0,0,0,-23*b]],1.88,22),t("tape",[[-155,61,64],[-151,60,63]],.54),t("orange",[[-143,59,62],[-135,61,63]],.85),a("jersey",i+1),t("skin",[[-248,24,27],[-202,25,29],[-166,28,33],[-115,34,37],[-73,39,42],[-40,41,43],[-16,40,41],[4,38,37],[20,28,27],[30,2,6]],0,20),r("skin",[0,-13,3],[40,44,40],void 0,14),b===-1&&(t("web",[[-208,27,31],[-193,29,33]],.37),t("orange",[[-198,29,34],[-195,29,34]],.22)),a("hands",i+2),t("skin",[[-92,11,28],[-81,16,36],[-56,21,39],[-42,22,38],[-28,22,31],[-9,23,27],[15,24,28],[25,18,22]],0,16),r("skin",[-7*b,-48,-20],[17,31,19],[.25,0,-.095*b]);for(let o=0;o<4;o++){const v=o*17.9-26,h=[65,72,66,52][o],u=[8.7,8.85,8.4,7.55][o],l=[[2*b,-72,v],[6*b,-90,v],[3*b,-82-h*.42,v],[b*-3,-81-h*.75,v-2],[-b*14,-79-h,v-4]];m("skin",l,u,7,11),r("skin",l[4],[u,u*1.04,u],void 0,8),r("skin",l[2],[u*1.02,u*1.17,u*1.02],void 0,8),r("nail",[b*(-10+u*.81),-73-h,v-3.3],[1.52,6.38,u*.63],[.11,0,-.545*b],10)}const e=[-39*b,-94,-35];m("skin",[[0,-29,-19],[-13*b,-53,-36],[-29*b,-72,-43],e],10.31,8,10),r("skin",e,[10.2,10.2,10.2],void 0,8)}}function Is(a){const t=a.map(e=>e.reduce((o,v)=>o+v.index.count,0)),[r,m,g,b,i]=t;return{street:[0,r+m+g],eat:[r,m+g+b],rest:[r+m,g+b+i]}}async function Ns(a=1,t=!1,r=!1){const m=await new Yn().loadAsync("./cover/skin.webp");m.colorSpace=ln,m.anisotropy=8;const g=qa(Oa(m),a,t);Ms(g),js(g),Ss(g),r&&As(g);const b=g.finish(),i=b.bones,e=(...h)=>new j0(...h),o=e(0,-1,0);function v(h,u,l,p){const d=l.clone().sub(u);i[h].position.copy(u),i[h].scale.y=d.length()/p,i[h].quaternion.setFromUnitVectors(o,d.normalize())}i[0].position.y=i[1].position.y=Y0.pelvis,i[2].position.set(0,Y0.pelvis+Y0.chin,-.009);for(const h of[-1,1]){const u=h<0?0:3,l=e(h*Y0.hip,Y0.pelvis,0),p=e(h*Y0.stance,.0915,-.009+h*.015),d=Xe(l,p,e(h*.1,0,-1),Y0.thigh,Y0.shin);v(u+3,l,d,rt.thigh),v(u+4,d,p,rt.shin),i[u+5].position.copy(p),i[u+5].rotation.y=-h*.1;const f=e(h*Y0.shoulder,Y0.pelvis+Y0.clavicle,-.007),n=f.clone().add(e(h*.066,-.285,.022)),s=n.clone().add(e(h*.012,-.244,-.052));v(u+9,f,n,rt.upper),v(u+10,n,s,rt.fore),i[u+11].position.copy(s),i[u+11].rotation.set(.18,-h*.1,.035*h)}return b.root.updateMatrixWorld(!0),b}async function Ls({mesh:a,mat:t}){const{root:r,materials:m}=await Ns(0,!0,!0),g=[[],[],[],[],[]];r.traverse(e=>{if(!e.isMesh)return;const o=e.geometry,v=e.parent.userData.joint,h=o.attributes.position.count,u=e.material,{finish:l,part:p}=e.userData,d=l==="face"?1:u.map===m.orange.map?3:u.map?2:l==="lamp"?4:0,f=l==="hair"||l==="silk"||l==="strand"?3:l==="skin"||l==="nail"||p==="face"&&l!=="copper"?2:u.metalness>0||l==="lamp"?4:1,n=new Float32Array(h*3),s=new Uint8Array(h*2),c=new Uint8Array(h).fill(d);for(let w=0;w<h;w++)if(u.color.toArray(n,w*3),s[w*2]=v,s[w*2+1]=f,(l==="skin"||l==="nail")&&(p==="hands"||p==="jersey")){const S=-o.attributes.position.getY(w),U=p==="hands"?z1.smoothstep(S,.018,.115):0,T=Math.abs(o.attributes.normal.getZ(w)),_=U*z1.smoothstep(T,.48,.96),A=U*Math.max(0,1-200*Math.min(Math.abs(S-.086),Math.abs(S-.108))),L=l==="nail"?1:.94-.3*_-.14*A;n[3*w]*=L*(.74-.04*U),n[3*w+1]*=L*(.67-.107*U),n[3*w+2]*=L*(.62-.095*U)}o.setAttribute("reflectance",new Zt(n,3)),o.setAttribute("jointKind",new Zt(s,2)),o.setAttribute("paintId",new Zt(c,1)),g[p==="gloves"?0:p==="shell"||p==="rig"||p==="pack"?1:p==="hands"?3:p==="jersey"?4:2].push(o)});const b=g.flat(),i=rn(b);if(!i)throw Error("Incompatible character streams");return i.userData.wardrobe=Is(g),i.setDrawRange(...i.userData.wardrobe.street),a.geometry=i,a.frustumCulled=!1,b.forEach(e=>e.dispose()),t.uniforms.fit.value.set(1,1,1),t.uniforms.complexion.value.set(1,1,1),Object.assign(t.uniforms,{skinPlate:{value:m.face.map},weaveMap:{value:m.coat.map},wearMap:{value:m.orange.map}}),t.defines.LAN_HERO=1,t.side=it,t.needsUpdate=!0,i.index.count/3}const a0=(...a)=>new j0(...a),Ts=()=>new re,un=a0(0,-1,0),io=()=>new e1,{sin:Q,cos:r0,PI:J0}=Math,T0=(a,t=0,r=1)=>Math.min(r,Math.max(t,a)),Cn={1:[1.015,.948,1.02],7:[.897,.924,.872],19:[.945,1.085,.871],21:[1.04,1.103,1.071],22:[1.055,.976,1.07],23:[.975,1.045,.987],25:[1.025,1.126,1.064],26:[1.015,1.084,1.029],27:[1.03,1.132,1.045],31:[.958,1.114,.902],33:[1.004,1.091,.981],34:[1.032,.957,1.029]},co=new Set([2,4,5,22,23,26,27,30,32,33,34,35,36,39,40,41,43,45]),dn=[["21494b","263340","e2af42","b36d45","21191b"],["706748","342f2d","d8d5ad","a26240","171419"],["8d3932","282f3b","f9c96d","c07c59","1b1514"],["302c46","1f2429","3cd7d9","b57149","17212c"],["6b2346","201f32","5be1bd","ca8a67","2d1529"],["262637","2e333b","f85b86","a96343","201b25"],["bc8148","262928","ffe674","b66b44","191418"],["5f7283","2d302b","eff7e7","ad6b4c","251a19"],["18594a","453736","e6c08b","d08761","241716"]],M1={102:["a03d3b","2a3039","f5bb6b","c97d56","271619"],103:["eab54c","374f62","b33c39","da9565","231716"],104:["426d75","242f35","bad5c4","ab6949","30231f"],105:["715771","36424d","e3be95","b67959","9e9588"],35:["4d6768","243139","ffcd98","ca8a67","291c25"],36:["913f44","232936","c9e2d8","b57149","171719"],86:["683c4d","1c2931","f1949a","bb7255","1a0d11"],87:["2c514d","1b2425","6de6c7","be7648","1b1916"],88:["1e2429","1b1e28","d93729","cc865c","271c18"],89:["78503a","343534","fcbd49","bd784d","241718"],90:["305663","233441","97ffdb","d99871","171315"],91:["323643","272329","f12828","9c5f47","1c1316"],93:["27252b","291c1b","ff69a6","b67c5d","5b112f"],1:dn[1],60:["595a7b","292e3e","f6dda3","b76843","281821"],61:["376156","222635","c7e8df","a46646","241817"],62:["a5493b","452834","e8ab65","c68757","231718"],63:["7a664d","212b32","e8bd72","9b6041","161419"],80:["334065","202d43","d0aa61","ad7758","282023"],81:["934738","342839","decab5","9e6046","211e1d"],82:["d9c794","634549","4c7989","c27b56","2a1919"],83:["1b5667","233543","ffe9a9","955638","181420"],84:["926031","34363a","d8f5ef","995739","282220"],85:["234460","242839","cef1d1","b3704a","26191d"],55:["d3d7bf","32454e","619b88","b17456","373735"],56:["4d746c","2f373c","d6a862","af6644","261619"],57:["44568b","232a32","8ed1cc","ba7955","191715"],41:["416067","31303b","e6ce91","aa6648","201716"],42:["77634d","2b302e","e08d3b","986145","2d201d"],43:["692838","32232e","d8a956","bd7959","21191a"],44:["276378","243445","c5dfa6","a06443","1a1513"],45:["9a482b","402e23","d8bd7c","aa6741","261e1c"],46:["3b5746","333130","d09743","ab6c45","261d1c"],19:["87aca2","759b99","eed6b4","c89070","655c56"],20:["97bac3","232737","f8f1e4","b17352","211d19"],21:["3e5662","283445","fbc85d","a96948","777168"],22:["ce6b2b","26344c","eeeac8","b67d57","211a17"],23:["398481","1e494a","e7f9ec","ca8765","312522"],24:["785143","373639","e6b572","c47d55","221a19"],25:["e28433","343843","f4e6b9","b0805c","3e3530"],26:["303b40","394248","dd5448","a56545","221d17"],27:["324a53","243138","bfa382","955637","453b32"],28:["667a71","293533","f7ce80","bc8256","28201a"],29:["7d3831","423d3a","f7b141","ac6a43","191714"],30:["2e5356","293337","ec6856","ba805b","2e1d19"],31:["663f67","331f2b","fccf8a","c38864","958779"],32:["b0d6d3","609591","d9faef","d69667","241b17"],33:["8f2d31","35302d","ffdca7","b97450","231b17"]};function Fn(a,t,r=!1,m=!1){const g=!!kt(t).seat,b=t>=60&&t<=73,i=t>=102||b||t>=74&&t<=82||[4,11,13,14,16,18,20,31,35,36,37,38,39,40].includes(t),e=[19,21,27,31,105].includes(t),o=t===19,v=t===33,h=t===23||t===32||t===55,u=i||h||o||v||[20,24,28,31].includes(t),[l,p,d,f,n]=M1[t]||dn[a],s=t===55?!1:a%2===0,c=t===23||t===57||t<19&&[0,2,3,5,6,8].includes(a),x="392b24",w="1d1e22",S="c09462",U="11141b",T=[],_=[],A=[],L=[];let R=0;function H(z,M){return M!==1&&M!==13?M:M+(z===l?32:z===p?64:z===d?96:0)}function G(z,M,D,j=3){if(r)return;j=H(z,j);const k=5,N=new Ae(j>=32?16777215:"#"+z),I=T.length/3;let C=a0(1,0,0);for(let E=0;E<M.length;E++){const K=a0(...M[E]),Z=a0(...M[Math.min(M.length-1,E+1)]).sub(a0(...M[Math.max(0,E-1)])).normalize();Math.abs(Z.dot(C))>.99&&C.set(0,0,1);const t0=a0().crossVectors(Z,C).normalize();C.crossVectors(t0,Z).normalize();for(let o0=0;o0<k;o0++){const l0=o0*2*J0/k,z0=D[E],e0=K.clone().addScaledVector(C,r0(l0)*z0).addScaledVector(t0,Q(l0)*z0*.84);q(e0.x,e0.y,e0.z,N,j,.85+.12*r0(l0));const m0=I+E*k+o0,g0=I+E*k+(o0+1)%k;E&&_.push(m0-k,g0-k,m0,g0-k,g0,m0)}}}function q(z,M,D,j,k,N=1){T.push(z,M,D),A.push(j.r*N,j.g*N,j.b*N),L.push(R,k)}function O(z,M,D=1,j=12,k=null){r&&(j=Math.min(j,D===18?22:R===2?12:9)),D=H(z,D);const N=new Ae(D>=32?16777215:"#"+z),I=T.length/3;for(let E=0;E<M.length;E++){let[K,Z,t0,o0=0,l0=0,z0=1]=M[E];for(let e0=0;e0<j;e0++){const m0=e0/j*J0*2,g0=Q(m0),F0=r0(m0),W0=[l0+g0*Z,K,o0-F0*t0];k&&k(W0,g0,F0,E),q(...W0,N,D,z0);let h0=I+E*j+e0,U0=I+E*j+(e0+1)%j;E&&_.push(h0-j,h0,U0,U0,U0-j,h0-j)}}const C=I+j*(M.length-1);for(let E=1;E<j-1;E++)_.push(I,I+E,I+E+1,C,C+E+1,C+E)}function W(z,M,D,j,k,N,I,C=1,E=10,K=6){if(r){if(Math.max(k,N,I)<.017)return;K=Math.min(4,K),E=Math.min(7,E)}const Z=[];for(let t0=0;t0<=K;t0++){let o0=J0*(t0/K-.5);Z.push([D+N*Q(o0),k*r0(o0),I*r0(o0),j,M,.89+.11*Q(o0)])}O(z,Z,C,E)}function F(z,M,D){D=H(z,D);const j=new Ae(D>=32?16777215:"#"+z),k=M.attributes.position,N=M.index.array,I=T.length/3;for(let C=0;C<k.count;C++)q(k.getX(C),k.getY(C),k.getZ(C),j,D);for(let C of N)_.push(I+C);M.dispose()}function y(z,M,D,j,k,N,I,C=1,E=0,K=0,Z=0){r&&Math.min(k,N,I)<.012||F(z,new de(k,N,I).rotateX(E).rotateY(K).rotateZ(Z).translate(M,D,j),C)}function V(z,M,D,j,k=1,N=6){if(r&&j<.007&&k!==16&&k!==8)return;let I=a0(...D).sub(a0(...M)),C=a0(...M).lerp(a0(...D),.5);I.lengthSq()<1e-9||F(z,new te(j,j,I.length(),r?4:N,1,!0).applyQuaternion(io().setFromUnitVectors(un,I.normalize())).translate(...C),k)}function B(z,M,D,j=1){for(let k=1;k<M.length;k++)V(z,M[k-1],M[k],D,j)}if(m){R=2;const z=t===0?"ef9824":{17:"b84224",18:"f0b542",39:"a5d2cf",40:"365965"}[t]||d;O(z,[[.111,.118,.135,.013],[.152,.125,.143,.01],[.195,.114,.132,.012],[.229,.089,.107,.014],[.252,.056,.065,.016],[.26,.012,.015,.017]],4,28,(D,j,k,N)=>{N<3&&(D[1]-=(1-N*.33)*(.068-.091*Math.max(0,k)))});const M=(D,j,k)=>{D[1]+=.091*Math.max(0,k)};O(U,[[.036,.116,.137,.012],[.049,.121,.139,.012]],4,28,M),O("fce19e",[[.054,.122,.14,.012],[.062,.123,.141,.012]],5,28,M),O("172837",[[.073,.105,.127,-.006],[.094,.115,.139,-.007],[.141,.116,.14,-.008]],4,28,(D,j,k)=>{k<0&&(D[2]=.004)}),W(U,0,.151,-.113,.115,.01,.061,4,26,6);for(const D of[-1,1])W(U,D*.118,.103,.002,.012,.027,.028,4),W(S,D*.126,.103,.002,.009,.018,.018,5),V(U,[D*.094,.071,0],[D*.071,-.014,-.042],.009,4),V("ffe7be",[D*.038,.115,.147],[D*.016,.115,.153],.008,5);if(y(U,0,.117,.155,.104,.033,.015,4),y("ff3514",0,.117,.164,.08,.013,.013,6),!t)return Y();R=0}O(p,[[-.11,.086,.074,.008],[-.094,.141,.103,.014],[-.067,.17,.123,.014],[-.034,.176,.124,.011],[.008,.167,.119,.007],[.036,.157,.105],[.095,.14,.094]],1,18);const $=s?.14:.156,X=s?.156:.171;R=1,O(l,[[-.059,.168,.121,.007,0,.53],[-.05,.177,.126,.008],[-.022,.176,.125,.007],[.008,.171,.12],[.041,.165,.117],[.059,.166,.118,0,0,.69],[.072,.169,.122],[.086,.159,.112],[.102,$+.011,.112],[.113,$+.006,.106,0,0,.76],[.128,$+.012,.113],[.151,$,.105],[.166,$,.105],[.185,$+.007,.111],[.211,$+.012,.11],[.242,X-.005,.116,-.003],[.272,X+.003,.12,-.006],[.302,X+.008,.125,-.008],[.328,X+.009,.127,-.005],[.358,X+.012,.117],[.382,X+.017,.107],[.399,X+.016,.102],[.413,X+.01,.098],[.428,X+.006,.091],[.44,X-.011,.087],[.457,.121,.077],[.472,.089,.069],[.479,.071,.061]],1,32,(z,M,D,j)=>{const k=(z[1]-.168)/.147,N=Math.exp(-k*k),I=Q(10*M+1.1*D+z[1]*32)*.004+r0(18*M-8*D+z[1]*21)*.002;z[1]+=N*(.013*M*Q(j*.887)+.009*Q(M*5+j*.45)),z[2]-=D*(I+.0025*Q(j*2.36))*N,z[0]+=M*I*.48;const C=Math.exp(-(((z[1]-.315)/.079)**2))*Math.abs(M)**4;z[2]+=C*(.007+.003*r0(155*z[1]+4*M)),z[0]-=C*M*(.014+.004*Q(113*z[1]-3*M)),s&&D>0&&(z[2]-=.009*Math.exp(-(((z[1]-.293)/.052)**2+((Math.abs(z[0])-.068)/.058)**2)))}),u||O(w,[[.018,.17,.122],[.059,.166,.12]],4,20);const P=i&&!h&&(a===4||a===5||a===7||a===8);P?(O(l,[[.441,.111,.091],[.466,.096,.081],[.477,.079,.073]],1,16),O(d,[[.46,.101,.083],[.469,.097,.081]],1,16,(z,M,D)=>{z[1]-=.009*D})):(O(l,[[.422,.101,.086],[.47,.094,.081],[.495,.085,.078]],1,16),O(d,[[.481,.091,.081],[.488,.089,.08]],1,16)),u||y(S,0,.044,-.121,.068,.042,.011,5),!o&&!i&&B(w,[[0,.05,-.113],[0,.156,-.118],[0,.305,-.145],[0,.37,-.125],[0,.464,-.071]],.006,4),!o&&!i&&y(S,.003,.352,-.132,.012,.034,.012,5);for(let z of[-1,1])if(!(o||P)){if(s&&a){B(d,[[z*.07,.452,-.053],[z*.042,.401,-.106],[z*.07,.35,-.129],[z*.13,.246,-.068]],.003,1);for(let M=0;M<3;M++){const D=.334-.027*M;V(d,[z*.008,D,-.144],[z*.036,D,-.139],.0028,1),W(S,z*.009,D,-.147,.005,.005,.004,5,8,4)}}else y(l,z*.093,.283,-.118,.092,.106,.029,1,0,-z*.31),y(d,z*.093,.329,-.136,.091,.012,.009,1,0,-z*.31);u||(y(x,z*.15,.025,.013,.067,.104,.091,4),y(S,z*.15,.027,-.035,.033,.015,.013,5))}if(i&&!P||h){for(const z of[-1,1])if(G(d,[[z*.072,.48,-.038],[z*.1,.435,-.056],[z*.059,.385,-.119],[z*.01,.422,-.095]],[.007,.009,.01,.003],1),B(p,[[z*.086,.432,.048],[z*.127,.433,.018],[z*.163,.417,.002]],.0026,1),!r)for(let M=0;M<8;M++){const D=.353-M*.017;V(d,[z*.009,D,-.142],[z*.009,D-.006,-.142],76e-5,1,4)}if(!r)for(let z=0;z<3;z++)W(d,0,.331-.046*z,-.144+z*.007,.0046,.0046,.002,4,8,4)}if(!a||a===1){const z=(M,D,j,k,N,I)=>{const C=[[-1,.69],[-.955,.861],[-.83,.95],[-.56,.99],[.04,1],[.47,.99],[.743,.976],[.911,.91],[.976,.76],[1,.54]];O(M,C.map(([E,K])=>[j+E*N,k*K,I*K,D,0,.84+.16*E]),1,28,(E,K,Z,t0)=>{E[0]=k*C[t0][1]*Math.sign(K)*Math.pow(Math.abs(K),.46),E[2]=D-I*C[t0][1]*Math.sign(Z)*Math.pow(Math.abs(Z),.53),E[1]+=.004*Q(K*4+t0)+.002*Z})};z("343229",.153,.219,.144,.19,.084),z("57442f",.221,.196,.122,.119,.055),z(l,.219,.335,.138,.049,.048);for(const M of[-1,1])B("2b2520",[[M*.094,.082,.24],[M*.118,.113,.245],[M*.119,.272,.249],[M*.099,.309,.242]],.004,4),B("88745a",[[M*.096,.034,.196],[M*.134,.073,.195],[M*.144,.272,.188],[M*.136,.375,.19],[M*.095,.401,.184]],.0032,1),y("231e1b",M*.073,.31,.267,.022,.057,.014,4),y("997b52",M*.073,.287,.274,.024,.016,.008,5);for(let M of[-1,1])B(w,[[M*.1,.054,.224],[M*.106,.42,.201],[M*.133,.457,.008],[M*.138,.349,-.117],[M*.121,.112,-.081]],.017,4),y(S,M*.103,.266,.264,.033,.034,.012,5),y(w,M*.103,.176,.264,.022,.142,.01,4);y(U,0,.209,.278,.149,.077,.009,4);for(let M=0;M<3;M++)y(M===0?d:"72e1cb",-.029+M*.032,.218,.286,.017,.039-M*.009,.008,6);for(let M=0;M<7;M++)y("807765",-.041+M*.014,.129,.274,.006,.017,.006,5);V(U,[.119,.39,.161],[.13,.55,.18],.004,4)}if((a===2||a===8)&&!o&&!v&&!h&&!P){const z=g?-.047:t===18?-.076:-.127,M=(D,j,k)=>{D[2]+=.004*r0(17*j),D[1]+=.016*j+.029*Math.abs(j)**7};O(l,[[z,.192,.149,.009],[z+.026,.189,.143,.008],[-.018,.179,.136],[.03,.167,.123]],1,28,M),O(d,[[z+.006,.193,.152,.008],[z+.012,.193,.151,.008]],1,28,M)}if((a===4||a===6)&&t<19&&(B("432819",[[-.146,.09,-.08],[-.024,.248,-.135],[.125,.434,-.074],[.121,.452,.022],[-.11,.084,.097]],.017,4),y("3e2c23",-.16,.058,-.058,.132,.147,.078,4,0,.48,-.16),y(S,-.182,.061,-.096,.04,.032,.014,5)),a===0){for(let z of[-1,1]){V("665539",[z*.143,.121,.163],[z*.143,.278,.163],.032,4,14);for(let M=0;M<6;M++)V(M%2?"352b1c":"8c6c45",[z*.143,.145+.013*M,.163],[z*.143,.152+.013*M,.163],.034,4,12);V(d,[z*.142,.274,.163],[z*.142,.287,.163],.028,5,12);for(let M=0;M<9;M++)y("cab382",z*.072,.12+.014*M,.263,.003,.007,.002)}for(let z=0;z<4;z++)B(z%2?"2e2722":"70482c",[[-.112,.366,.2],[-.069,.354-.012*z,.266],[.05,.332-.012*z,.265],[.11,.354,.218]],.0045,4)}if(O(f,[[.418,.087,.069,.002,0,.52],[.456,.074,.063,.007,0,.64],[.485,.066,.058,.011,0,.79],[.511,s?.052:.058,.052,.012],[.543,s?.048:.055,.051,.01,0,.84],[.573,.052,.058,.008,0,.64],[.59,.051,.048]],2,22,(z,M,D,j)=>{j>=2&&(z[2]-=.004*D*Math.cos(9*M+z[1]*11))}),R=2,t!==103&&t!==7){const z=fs(t,s,e,r);O(f,z.rows,18,124,z.sculpt);for(const M of[-1,1])W(f,.077*M,.088,.002,.012,.026,.017,2,14,9),W("9d604b",.086*M,.088,.002,.004,.014,.008,2),G(f,[[M*.081,.067,.005],[M*.089,.078,.015],[M*.09,.099,.012],[M*.085,.111,.006],[M*.08,.108,-.007],[M*.08,.093,-.011]],[.002,.0026,.003,.0027,.0024,.0011],2),s&&(W(S,.079*M,.064,-.004,.003,.005,.004,5),a>0&&!o&&!h&&(V(S,[.079*M,.064,0],[.081*M,.032,0],94e-5,5),W(d,.081*M,.032,0,.003,.006,.003,5)))}else{const z=(s?.059:.065)+.005*Q(t*4.13),M=[[.001,.019,.027,-.047],[.005,.032,.045,-.039],[.023,z-.008,.063,-.024],[.042,z,.076,-.014],[.057,.066,.083,-.006],[.074,.073,.089,-.001],[.088,.078,.095,.002],[.105,.077,.094,.002],[.122,.079,.097,.001],[.142,.08,.096,.002],[.171,.077,.086,.004],[.2,.059,.066],[.214,.035,.038],[.22,.009,.01]],D=[];for(let j=0;j<M.length-1;j++)for(let k=0;k<3;k+=r?3:1)D.push(M[j].map((N,I)=>N+((M[j+1][I]??0)-N)*k/3));O(f,D,2,52,(j,k,N)=>{if(N<.1)return;const I=Math.abs(j[0]),C=j[1],E=(K,Z,t0,o0)=>Math.exp(-(((I-K)/t0)**2+((C-Z)/o0)**2));j[2]+=.009*E(.031,.104,.018,.012)-.006*E(.045,.079,.019,.018)-.003*E(.031,.12,.025,.008)-.003*E(.014,.047,.02,.016)-.005*E(.005,.022,.024,.011)+.002*E(.025,.056,.005,.009),j[0]*=1+(.069*Q(t*2.975)+(v?.068:0))*E(.045,.063,.04,.038),j[2]-=.0036*r0(t*2.33)*E(.047,.072,.02,.023),j[2]-=.004*E(0,.088,.012,.02)+.002*E(.014,.066,.011,.008),j[2]+=.0017*E(0,.059,.0026,.0048)+.0023*E(.008,.034,.016,.0034),j[2]-=.0027*E(.022,.067,.005,.013)+.0018*E(.024,.054,.011,.013),e&&(j[2]+=.0023*E(.032,.09,.023,.004)+.0021*E(.023,.057,.0037,.014)),v&&(j[2]-=.0032*E(.032,.054,.016,.013))}),O(f,[[.065,.006,.008,-.091],[.069,.011,.012,-.093],[.075,.012,.016,-.094],[.081,.009,.014,-.094],[.091,.007,.011,-.092],[.104,.0065,.008,-.092],[.123,.01,.007,-.092]],2,18);for(let j of[-1,1]){let C=function(){return e?"766354":"513126"};W(f,.077*j,.084,.003,.013,.026,.018,2),W("8f503b",.088*j,.082,.002,.005,.015,.009,2),G(f,[[j*.085,.062,.004],[j*.089,.077,.017],[j*.09,.095,.018],[j*.086,.107,.011],[j*.081,.106,-.004],[j*.08,.095,-.01]],[.0026,.0024,.003,.0031,.0024,.0012],2),G(f,[[j*.088,.068,.002],[j*.091,.084,.01],[j*.086,.094,.002]],[.0012,.0025,.0014],2),G(f,[[j*.004,.068,-.099],[j*.004,.061,-.097],[j*.0065,.049,-.096]],[.0011,.0016,.001],2),W(f,.011*j,.073,-.092,.006,.006,.008,2),W("57291d",j*.009,.068,-.099,.004,.0019,.0028,4);let k=[],N=[],I=[];for(let E=0;E<=12;E+=r?3:1){const K=E/12,Z=Q(K*J0),t0=.0165+.029*K,o0=.101+.004*K,l0=-.092+.015*K-.004*Z;k.push([t0*j,o0+.0055*Z,l0-.001]),N.push([t0*j,o0-.0046*Z,l0]),E%2===0&&I.push([j*(t0+.004*K),.119+.0053*Z+.001*j,-.097+.017*K])}O("ded0ba",[[-1,0],[-.7,0],[0,0],[.7,0],[1,0]].map(([E])=>[.103+E*.005,.0149,.005,-.084,.031*j]),7,24,(E,K,Z,t0)=>{const o0=(K*j+1)*.5;E[2]=-.092+.015*o0-.004*Q(o0*J0)-.0014*Z,E[1]=.101+.004*o0+.0025*(t0-2)*Math.max(0,Q(o0*J0))}),B(n,k,.00134,8),B("915343",N,93e-5,12);for(let E=1;E<I.length;E++){const K=(s?.00245:.00322)*(1-.64*((E-1)/5)**2);V(n,I[E-1],I[E],K,3)}if(B(e?"8d5b49":"995743",k.slice(1,-1).map(([E,K,Z])=>[E,K+.0031,Z+46e-5]),59e-5,12),!r)for(let E=1;E<12;E++){const[K,Z,t0]=I[Math.floor(E/2)];G(E%4?n:C(),[[K,Z-.0013,t0],[K+j*.002,Z+1e-4,t0-.002],[K+j*.0045,Z+.0023,t0-.002]],[45e-5,71e-5,8e-5],3)}if(!r)for(let E=3;E<12;E+=2){let[K,Z,t0]=k[E];V(n,[K,Z,t0],[K+.0016*j,Z+.0025,t0-.0018],52e-5,8)}s&&(W(S,.079*j,.058,-.004,.004,.008,.004,5),a>0&&!o&&!h&&(V(S,[.079*j,.059,0],[.081*j,.026,0],.0013,5),W(d,.081*j,.025,0,.004,.007,.004,5)))}if(W("351a18",0,.043,-.095,.02,.0034,.0021,11,18),r)W("904a42",0,.042,-.094,.02,.004,.0034,10,12);else{const j=.021+.0018*Q(t*4.2);for(const k of[!0,!1]){const N=[],I=[];for(let C=-9;C<=9;C++){const E=C/9,K=Math.abs(E),Z=1-K*K,t0=k?.0021*Z+.0016*Math.exp(-((K-.32)**2)/.045):-.0031*Z;N.push([j*E,.0439+t0+7e-4*K,-.0908-.0057*Z]),I.push((k?.00235:.00336)*Math.pow(Z,.64)+3e-4)}G(k?s?"914039":"7e4034":s?"b45d55":"a65b48",N,I,k?9:10)}for(let k=-3;k<=3;k++)y("d9b9a1",k*.00325,.042+16e-5*Math.abs(k),-.0971+24e-5*k*k,.00314,.002,6e-4,15)}}if(!m){ps({who:t,female:s,aged:e,far:r,hair:n,form:O,ribbon:G});const z=e?"968979":a===4?"472338":a===8?"4b3020":"352825";if(s){if(a===0||a===6||a===2||v||h||e){const M=a===6?.205:.151;W(n,0,M,.107,.062,.061,.062,3,18,9);for(let D=0;D<13;D++){const j=D*J0*2/13;B(D%4?n:z,[[.04*Q(j),M+.044*r0(j),.097],[.063*Q(j),M+.061*r0(j),.126],[.045*Q(j+.49),M+.044*r0(j+.49),.156],[.008*Q(j),M+.011*r0(j),.169]],.007,3)}V(d,[-.052,M-.039,.104],[.06,M+.008,.145],.004,5)}if(a!==6&&!e&&!h&&!v){const M=a===0?.206:a===4?.256:a===2?.312:.13;for(let D=0;D<18;D+=r?3:1){const j=J0*2*D/18,k=.043*Q(j),N=.032*r0(j),I=a===4?-.063:.03,C=a===8||a===4?.086:.052;if(B(D%5===0?z:n,[[k,.15,.092+N],[.86*k,.09,.118+N],[k+I*.31,.011,.125+N],[I+1.12*k,-M*.53,.142+N],[I*1.18+.65*k,-M+.04*Q(j*4),.133+N]],.013,3),D<6)for(const E of[-1,1])B(D===2?z:n,[[E*.069,.157,-.058],[E*(.069+.003*D),.109,-.05],[E*(.072+.003*D),.051,-.044],[E*C,-.01-.004*D,-.024+.003*D]],.0037,3)}}}}if(c&&!m){const z=[];for(let M=0;M<=20;M++){let D=J0*M/20;z.push([.094*r0(D),.113+.129*Q(D),.006])}B(U,z,.008,4);for(let M of[-1,1]){W(U,M*.093,.099,-.008,.018,.033,.035,4,14),W(S,M*.106,.099,-.008,.009,.027,.027,5,14),W(U,M*.114,.099,-.008,.004,.021,.021,4,12),V("6efaff",[M*.117,.108,-.018],[M*.117,.108,.002],.0024,6),V("6efaff",[M*.117,.097,-.021],[M*.117,.097,-.003],.0021,6);for(let D=0;D<3;D++)V(S,[M*.096,.111,-.008],[M*.075,.107+D*.008,-.057],.002,5)}B(w,[[.09,.071,.01],[.094,.053,.089],[.043,-.077,.098],[.042,-.137,.152]],.004,4)}for(let z=0;z<2;z++){const M=z*2-1;if(R=3+z*3,!o)if(O(p,[[-.843,.056,.066],[-.829,.064,.067],[-.796,.064,.067],[-.774,.058,.061],[-.756,.062,.065],[-.72,.062,.067],[-.687,.063,.064],[-.65,.066,.073,.005],[-.612,.07,.079,.011],[-.57,.073,.077,.011],[-.539,.071,.072,.006],[-.517,.069,.068],[-.49,.063,.067],[-.473,.069,.069],[-.45,.068,.074,-.002],[-.433,.068,.076,-.004],[-.414,.072,.073,-.003],[-.39,.069,.072],[-.36,.073,.076],[-.337,.071,.079],[-.298,.076,.085],[-.254,.081,.093],[-.207,.083,.098],[-.163,.087,.103],[-.112,.089,.112],[-.076,.092,.114],[-.021,.088,.099],[.038,.074,.084]],13,20,(I,C,E,K)=>{const Z=Q(K*1.31+C*6+E*4),t0=K<6||K>=11&&K<20?1:.38,o0=-I[1],l0=Math.exp(-(((o0-.248)/.107)**2)),z0=Math.exp(-(((o0-.576)/.069)**2));I[1]+=.008*Z*t0,I[2]+=.003*t0*Q(11*C+K),I[0]+=.002*Z,I[0]+=M*(l0*.004-z0*.003)+.005*l0*C,I[2]+=.009*z0-.006*l0,o0>.49&&(I[0]*=.945),o0<.075&&(I[2]*=.93)}),u||(y("394444",.075*M,-.234,0,.036,.152,.126),y(p,.092*M,-.179,0,.018,.032,.122),y(d,.104*M,-.173,-.002,.007,.008,.094),O(w,[[-.487,.058,.068,-.009],[-.465,.07,.078,-.009],[-.432,.071,.082,-.009],[-.394,.071,.079,-.009],[-.379,.059,.067,-.009]],13,18)),R++,u||O(d,[[-.287,.065,.068],[-.277,.066,.069]],1,18),R++,i)O("b2a389",[[-.09,.061,.137,-.066],[-.084,.065,.141,-.067],[-.066,.064,.141,-.067]],4,16),O(p,[[-.067,.064,.139,-.066],[-.041,.064,.137,-.066],[-.016,.058,.125,-.054],[.011,.052,.099,-.031],[.034,.057,.072,-.006],[.067,.056,.068]],1,16),O(d,[[.019,.057,.091,-.024],[.025,.058,.089,-.022]],1,12);else{O(w,[[-.09,.061,.137,-.066],[-.08,.066,.142,-.067],[-.059,.065,.144,-.067],[-.054,.061,.139,-.067]],4,20),O(x,[[-.06,.064,.139,-.066],[-.038,.064,.139,-.066],[-.012,.062,.127,-.055],[.014,.052,.097,-.032],[.044,.055,.077,-.011],[.108,.061,.072],[.132,.058,.069]],4,20),W("292726",0,-.035,-.139,.056,.043,.066,4,14),O(w,[[.099,.064,.078],[.136,.063,.074]],4,16);for(let I=0;I<6;I++){let C=.01+I*.017,E=-.119+.009*I;for(let K of[-1,1])V("9a8e6d",[K*.026,C,E],[-K*.026,C+.014,E+.006],.0028,1),W(S,K*.026,C,E,.004,.005,.004,5,6,4)}for(let I=0;I<6;I++)y(U,0,-.085,-.16+I*.035,.102,.009,.021,4)}R=9+z*3;const D=co.has(t)||b&&a!==3&&a!==6||t>=74&&t<=79,j=[[-.164,.061,.067],[-.145,.064,.068],[-.122,.068,.073],[-.094,.073,.078],[-.073,.076,.082],[-.048,.077,.084],[-.025,.07,.077,0,-M*.003],[-.003,.071,.077,0,-M*.006],[.016,.06,.069,0,-M*.012],[.036,.051,.056,0,-M*.021],[.049,.042,.043,0,-M*.034],[.059,.012,.016,0,-M*.041]],k=[[-.521,.038,.039],[-.492,.041,.043],[-.472,.043,.044],[-.458,.041,.042],[-.443,.046,.048],[-.421,.046,.049],[-.403,.051,.052],[-.374,.054,.056],[-.351,.056,.057],[-.332,.055,.057],[-.317,.056,.056],[-.307,.051,.054],[-.296,.055,.055],[-.286,.053,.054],[-.274,.055,.057],[-.263,.054,.056],[-.245,.058,.061],[-.233,.055,.058],[-.216,.058,.063],[-.201,.058,.061],[-.18,.063,.067]],N=(I,C,E,K)=>{const Z=.46+.54*Q(I[1]*25)*Q(I[1]*25),t0=4*C+3*E+1.57*K;I[1]+=.0053*Z*Q(t0),I[0]+=.0028*Z*C*Q(t0*1.41);const o0=Math.exp(-(((I[1]+.166)/.071)**2)),l0=Math.exp(-(((I[1]+.249)/.067)**2));I[2]+=.0032*Z*r0(11*C+5*E+K)-.003*o0,I[1]+=.005*C*o0,I[0]+=l0*C*.0037*Q(174*I[1]+3*E),I[2]+=l0*E*.0042*r0(174*I[1]+5*C)};if(!r&&(B(p,[[M*.018,.048,-.027],[M*.054,.011,-.033],[M*.067,-.05,-.036],[M*.057,-.12,-.036],[M*.051,-.167,-.033]],.0016),D))for(let I=0;I<10;I++){const C=E=>[.065*Math.sin(E),-.18,-.068*Math.cos(E)];V(d,C(I*.627),C(I*.627+.41),.001,1,4)}if(D?(O(f,[[-.542,.025,.028],[-.516,.028,.031],[-.482,.029,.033],[-.448,.034,.036],[-.405,.04,.042],[-.368,.046,.048],[-.345,.047,.048],[-.325,.045,.046],[-.305,.04,.044,.001],[-.287,.039,.043,.003],[-.27,.041,.044],[-.246,.045,.046],[-.216,.048,.052],[-.184,.049,.056],[-.14,.053,.055]],14,18,(I,C,E)=>{const K=-I[1],Z=(t0,o0)=>Math.exp(-(((K-t0)/o0)**2));I[0]+=M*(.003*r0(8*K)+.004*Z(.35,.04))+.002*C*Z(.228,.024),I[2]+=.005*Z(.289,.032)-.004*Z(.213,.04)+.0012*Q(C*4+E*5-K*29),I[1]+=.004*Z(.344,.038)*C}),O(l,[[-.192,.061,.065],[-.184,.064,.067],[-.178,.059,.062],...j],1,22,N),O(d,[[-.193,.061,.067],[-.184,.065,.069],[-.172,.065,.068]],1,20)):(O(l,[...k,...j],13,22,N),O(d,[[-.155,.065,.069],[-.143,.067,.071]],1,18)),!u&&!D){y(U,.07*M,-.096,0,.012,.055,.08,4);for(let I=0;I<3;I++)y(I===0?"cabf99":d,.077*M,-.082-.013*I,0,.004,.007,.041)}if(R++,D||O(o?d:l,[[-.255,.034,.037],[-.249,.039,.041],[-.239,.04,.042],[-.218,.044,.046],[-.214,.042,.044]],1,18),D||O(p,[[-.249,.04,.042],[-.245,.041,.043]],1,18),z===0&&!o&&!v&&!D&&(y(w,0,-.235,-.047,.064,.057,.027,4),y("89dfcd",0,-.235,-.062,.048,.033,.006,6)),R++,r){W(f,0,-.055,-.005,.028,.079,.042,2);continue}if(t===1){W(f,0,-.032,-.023,.038,.046,.038,2),W(f,-M*.009,-.049,-.046,.038,.033,.031,2);for(let C=0;C<4;C++){const E=(C-1.5)*.016*M,K=-.054+.003*C,Z=-.053+.006*C,t0=[[E,K+.003,Z+.007],[E-.003*M,K-.012,Z-.025],[E-.013*M,K-.031,Z-.023],[E-.018*M,K-.039,Z-.009]];!z&&C===0&&t0.splice(1,3,[.027,-.068,-.09],[.032,-.08,-.108]),B(f,t0,.0081,2),W(f,...t0.at(-1),.0084,.0081,.0081,2,8,4),W(f,...t0[1],.0098,.0098,.0098,2,8,4)}const I=z?[-.039,-.08,-.069]:[.03,-.092,-.105];if(B(f,[[-M*.026,-.028,-.026],[-M*.044,-.054,-.048],I],.0113,2),W("d69874",I[0]-M*.007,I[1],I[2],.006,.008,.007,2,8,4),z){for(const C of[-1,1]){const E=[.032,-.046+C*.006,-.006],K=[-.045,-.084+C*.009,-.074];V(C<0?"d68421":"302f29",E,K,.0072,4),B("d3c4a1",[K,[-.085,-.114+C*.004,-.121],[-.095,-.125,-.134]],.0034,5)}V("b2914b",[-.008,-.059,-.038],[-.008,-.085,-.038],.007,5)}else{const C=[];for(let E=0;E<=21;E++){const K=E/21*2*J0;C.push([-.087-.017*Q(K),-.196-.075*r0(K),.034+.074*Q(K)])}B("ed731a",[[.029,-.087,-.108],[.018,-.084,-.083],[.006,-.094,-.053],[-.033,-.125,.001],[-.072,-.142,.071],...C.slice(3)],.004,4),V("f4db9e",[.029,-.087,-.108],[.047,-.099,-.121],.0021,5),V("62dafa",[.047,-.099,-.121],[.055,-.103,-.125],.0018,6)}continue}O(f,[[-.09,.013,.035],[-.079,.02,.041],[-.059,.024,.043],[-.034,.025,.038],[-.009,.026,.031],[.019,.025,.029]],2,14);for(let I=0;I<4;I++){let C=(I-1.5)*.018,E=-[.15,.161,.154,.134][I];const K=-M*(.024+.009*Q(I+.51)),Z=b?.023:0;G(f,[[0,-.06,C],[M*.002,-.078,C],[-M*.004,E+.033,C],[-M*.013,E+.013+Z*.45,C],[K-M*Z,E+Z,C+.003]],[.011,.0091,.0084,.0081,.0068],2),W(f,K-M*Z,E+Z,C+.003,.0072,.0078,.007,2,7,4),W("d79d81",K-M*Z+M*.004,E+.004+Z,C+.003,.0049,.0052,.0053,2,7,4),W(f,.001*M,-.076,C,.0094,.009,.0092,2,7,4),G(f,[[M*.018,-.023,C*.6],[M*.022,-.046,C*.8],[M*.015,-.074,C]],[.0013,.0021,.0011],2)}B(f,[[-.016*M,-.029,-.023],[-.024*M,-.051,-.039],[-.039*M,-.079,-.033]],.011,2),W(f,-.039*M,-.079,-.033,.011,.011,.011,2,7,5)}if(t>=60&&t<=63){R=11,y("414854",.113,-.081,-.149,.238,.016,.296,17),y("346555",.113,-.07,-.149,.205,.009,.263,17),y("181d23",.113,-.058,-.149,.102,.016,.102,17),y("b9bcc0",.113,-.049,-.149,.079,.005,.079,17);for(let z=0;z<9;z++)for(const M of[-1,1])y("ca9a54",.041+z*.018,-.061,-.149+M*.082,.008,.011,.023,17);R=14,V("343a46",[.026,-.021,.014],[-.072,-.096,-.088],.009,17),V("dcb771",[-.072,-.096,-.088],[-.088,-.103,-.106],.0034,17)}if(b){R=11,O("f5e3bc",[[-.102,.036,.036,-.061,.079],[-.087,.056,.056,-.061,.079],[-.04,.082,.082,-.061,.079],[-.031,.081,.081,-.061,.079],[-.031,.077,.077,-.061,.079],[-.076,.052,.052,-.061,.079]],16,18),O(["295a67","96362a","3e7070","2f415e"][a%4],[[-.046,.08,.08,-.061,.079],[-.041,.083,.083,-.061,.079]],16,18),W(a%2?"b87533":"a14e24",.079,-.049,-.061,.074,.007,.074,16,16);for(let z=0;z<10;z++)W(z%3?"65803c":"d09f67",.079+.047*r0(z*2.52),-.039,-.061+.041*Q(z*2.52),.013,.005,.007,16,6,4);R=14;for(let z of[-1,1])V("c49155",[.043,-.041+.014*z,.029],[-.158,-.094+.002*z,-.142],.0033,16,6);W("d7944a",-.158,-.094,-.142,.0085,.008,.0095,16,8,4)}if(R=2,e)for(let z of[-1,1])for(let M=0;M<4;M++)V("847669",[z*.068,.154+M*.004,-.061],[z*.078,.103+M*.007,-.046],.0013,3);if([21,24,28,31,105].includes(t)){for(let z of[-1,1]){const M=[];for(let D=0;D<=20;D++){const j=D*J0*.1;M.push([z*(.033+.026*r0(j)),.103+.019*Q(j),-.106+.007*r0(j)])}B(e?S:U,M,.00165,5),V(U,[z*.059,.106,-.098],[z*.085,.108,.008],.0019,4)}V(S,[-.008,.107,-.11],[.008,.107,-.11],.0019,5)}if([21,22,25].includes(t)){const z=t===21?"efdfb7":"e79c2f";O(z,[[.148,.108,.123],[.169,.105,.117],[.213,.095,.105],[.248,.063,.073],[.257,.026,.038]],4,26),W(z,0,.154,-.054,.118,.009,.126,4,24);for(let M of[-.038,0,.038])B(z,[[M,.197,-.105],[M,.247,-.061],[M,.263,0],[M,.241,.073]],.006,4);y(U,0,.186,-.114,.061,.029,.005,4);for(let M of[-1,1])y(d,M*.012,.186,-.119,.006,.021,.004,4,0,0,-.24);R=1;for(let M of[-1,1])B(d,[[M*.109,.079,-.084],[M*.103,.323,-.121],[M*.114,.436,-.027],[M*.104,.316,.104],[M*.103,.104,.092]],.016,1);O(d,[[.098,.179,.122],[.13,.177,.118]],1,24)}if([26,29,30].includes(t)&&(O("782a27",[[.147,.094,.098],[.181,.093,.106],[.219,.072,.085],[.239,.04,.05],[.246,.008,.008]],1,28),W("842c24",0,.146,-.082,.099,.008,.087,1,22),y("ebb877",0,.183,-.105,.031,.008,.004,5)),t===23&&(B(U,[[.109,.091,-.014],[.099,.063,-.074],[.059,.048,-.109],[.026,.045,-.116]],.0023,4),W(w,.021,.045,-.116,.009,.005,.006,4)),t===22)for(let z of[-.084,.084])W("eee9de",z,.079,-.002,.01,.015,.009,4);if(h||t===24||t===28){R=1;for(let z of[-1,1])B("265862",[[z*.09,.465,-.035],[z*.078,.391,-.119],[0,.276,-.16]],.005,1);y("e0dbc4",0,.224,-.159,.074,.106,.007,4),y(h?"187771":"662416",0,.261,-.164,.071,.019,.003,4),y("66513a",-.012,.226,-.165,.027,.03,.003,4);for(let z=0;z<3;z++)y("354445",0,.204-z*.008,-.164,.055,.003,.002,4)}if(o){R=0;for(let D=0;D<3;D++)W(D===1?"8ea5a5":"e8dbbe",.014*Q(D),.088+D*.101,.439+D*.06,.365-D*.023,.146,.228,1,22,11);const z=new ct(1,1,40,29),M=z.attributes.position;for(let D=0;D<M.count;D++){const j=M.getX(D)*2,k=M.getY(D)+.5,N=.024*Q(18*j+3*k)+.011*Q(27*k-6*j);M.setXYZ(D,j*.445,.152-.326*j**4-.069*k+N,.069-1.067*k+.036*Q(4*j))}F("486e79",z,1);for(let D of[0,2,3]){const j=[];for(let k=0;k<=40;k++)j.push(a0().fromBufferAttribute(M,D*41+k).toArray());B(D?"c9a87c":"c3d4c6",j,D?.0035:.011,1)}R=13;for(let D of[-.094,-.165])O("f5eaca",[[D-.012,.064,.065],[D+.012,.065,.065]],1,14);y("2382c6",.036,-.123,-.058,.035,.047,.031,4),B("3e8db9",[[.037,-.115,-.064],[.048,-.183,-.051],[.043,-.268,-.031],[.08,-.359,.024]],.006,4)}if(v){R=2,O("352c2a",[[.135,.094,.109],[.173,.098,.107],[.213,.089,.096],[.239,.064,.071],[.248,.015,.018]],1,30);for(let z=0;z<24;z++){const M=z*J0/12;for(let D of[-1,1]){let j=[];for(let k=0;k<6;k++){const N=k*J0*.1,I=M+D*.86*N,C=r0(N);j.push([.102*C*Q(I),.14+.115*Q(N),-.114*C*r0(I)])}B("a49b82",j,86e-5,1)}}R=1;for(let z of[-1,1])B("e6ba7c",[[z*.119,.269,-.127],[z*.091,.396,-.115],[z*.092,.469,-.019],[z*.08,.482,.042]],.012,1);O("c19860",[[-.311,.241,.182,-.012],[-.251,.232,.178,-.012],[-.153,.222,.174,-.009],[-.081,.213,.166,-.005],[-.035,.202,.152,-.005],[.073,.182,.132,-.01]],1,28,(z,M,D)=>{z[2]+=.01*Q(16*M)}),y("d1ae76",0,.186,-.147,.264,.282,.018,1,-.08),y("77382c",0,.31,-.169,.262,.012,.012),y("ad7f4a",.008,.058,-.173,.159,.127,.019),y("eecfa2",.008,.115,-.179,.16,.009,.006),R=14,V(x,[.005,-.088,.073],[.009,-.089,-.058],.014,4),V("a4afb2",[.009,-.089,-.058],[.018,-.154,-.312],.009,5),W("bec1b5",.018,-.154,-.357,.069,.029,.074,5,16),W("694023",.018,-.139,-.355,.057,.018,.059,4,16)}if(t===7){R=14,y("264837",-.023,-.083,-.021,.132,.023,.093,4),y("132328",-.024,-.102,-.021,.055,.022,.05,4);for(let z=0;z<6;z++)y("a7a695",-.045+z*.008,-.115,-.02,.004,.005,.051,5);for(let z=0;z<3;z++)y("91f36c",.007,-.099,.014-z*.011,.006,.005,.005,6)}if(t===26&&(R=14,V("326157",[-.046,-.056,-.13],[-.046,-.056,.104],.048,5,18),V(S,[-.046,-.056,.099],[-.046,-.056,.15],.044,5,18),V("dfc199",[-.046,-.056,-.061],[-.046,-.056,-.054],.05,5,18)),t===27){R=14,V("8d897b",[0,-.071,.048],[0,-.071,-.203],.012,5);for(let z of[-1,1])B("aaa394",[[0,-.071,-.201],[z*.023,-.071,-.214],[z*.023,-.071,-.242]],.009,5)}if([20,24,28].includes(t)){R=14,y("675546",-.066,-.124,.032,.191,.247,.017,4),y("e8dcb8",-.066,-.124,.018,.178,.234,.009,1);for(let z=0;z<13;z++)y(z?"626261":"7e241f",-.069,-.03-z*.014,.012,.116+.032*Q(z),.0031,.003,4)}return m||gs(t,{set:z=>{R=z},box:y,ell:W,line:V,chain:B,form:O}),Y();function Y(){const z=new lt;z.setAttribute("position",new Ke(T,3)),z.setIndex(_),z.computeVertexNormals();const M=D=>{const j=new Wn(D.length,3);for(let k=0;k<D.length;k++)j.array[k]=zo.toHalfFloat(D[k]);return j};return z.setAttribute("normal",M(z.attributes.normal.array)),z.setAttribute("reflectance",M(A)),z.setAttribute("jointKind",new A1(L,2)),z.boundingSphere=new t1(a0(0,.9,0),1.25),z}}const Rs=`
#ifdef LAN_HERO
in float paintId;flat out float paint;out vec2 heroUV;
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
 bool portrait=kind==18.;
 #ifdef LAN_HERO
 portrait=paintId==1.;
 #endif
 ${us}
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
 if((j==11||j==14)&&p.y<-.071){
    // Close the free fingers into a loose fist in the running cycle.
    float q=smoothstep(.07,.157,-p.y)*affect.w;
    p.x-=(j==11?-1.:1.)*.024*q;
    p.y+=.036*q;
 }
 #endif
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
    float h=j<9?${rt.thigh}:${rt.upper},r=j<9?.088:.069,d=-p.y-h;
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
    vec3 surface=normal;
    if(j==2&&kind==3.&&character.w>0.){
      // Individual locks share the underlying scalp normal at the roots.
      // Otherwise every thin strand catches a separate specular highlight.
      vec3 radial=(p-vec3(0.,.121,.009))*vec3(1.42,1.,1.);
      float crown=smoothstep(.034,.108,p.y)*(1.-smoothstep(.109,.148,p.z));
      surface=mix(surface,radial*9.,.81*crown);
      float part=character.w-1.;
      float sweep=smoothstep(.159,.23,p.y);
      p.x+=.025*part*sweep;
      p.y+=sweep*(.008+.014*part+.085*part*p.x);
    }
    wp=(B*vec4(p,1.)).xyz;nn=mat3(B)*surface;
 }
 tint=reflectance;localP=portrait?position:p;
 #ifdef LAN_HERO
 heroUV=uv;paint=paintId;
 #endif
 if(kind==2.||kind==18.)tint*=complexion;
 if(dye==1.)tint*=outfit;
 else if(dye==2.)tint*=denim;
 else if(dye==3.)tint*=edging;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 if(helmetOn>.5&&j==2&&kind==3.||firstPerson>.5 && j==2||kind==15.&&expression.x<.24||kind==16.&&affect.z<.5||kind==17.&&affect.z>.5)
   gl_Position=vec4(2.,2.,2.,1.);
}`,Ds=`
vec3 sun=normalize(vec3(-.84,.41,-.32)),sunlight=vec3(4.,2.6,1.4);
float lamp=0.,shed=0.,flicker=1.,supply=1.,time=0.;
vec3 front=vec3(0.,0.,-1.);
float sunVisibility(vec3 p,vec3 n){return .3;}
vec3 probeGI(vec3 p,vec3 n,float s){return vec3(.2,.25,.28);}
vec3 skyBounce(vec3 n){return vec3(.22);}
vec4 roadLight[10];
vec3 roadFlux(vec4 s,vec3 L,float q){return vec3(0.);}
`,Us=`
#ifdef LAN_HERO
flat in float paint;in vec2 heroUV;
uniform sampler2D skinPlate,weaveMap,wearMap;
#endif
in vec3 wp,nn,tint,localP;flat in float kind,boneID;
uniform vec4 lampBounds[24];
uniform vec4 practical[96];
uniform vec3 power[96];
uniform int lights;
uniform float afterDark;uniform vec4 expression,character;uniform vec3 complexion,edging;
out vec4 col;
${ds}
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
 float weave=(localP.x+localP.z)*1514.;
 float fiber=cos(localP.y*1602.)*sin(weave)*(1.-smoothstep(.001,.0045,width));
 float grain=fract(sin(dot(floor(localP*766.),vec3(3.165,12.2,31.71)))*3569.35);
 float creases=sin(96.*localP.y+2.3*sin(26.*localP.x+7.*localP.y)+2.*cos(17.*localP.z));
 float wear=sin(dot(localP,vec3(42.,71.,38.))+sin(weave*.019))*sin(dot(localP,vec3(114.,27.,102.)));
 float pores=(1.-smoothstep(.001,.005,width))*(grain-.5);
 // A tiny correlated perturbation breaks up the waxen, unbroken specular
 // lobe while staying attached to the garment or cheek as the person moves.
 vec3 dx=dFdx(wp),dy=dFdy(wp),r1=cross(dy,n),r2=cross(n,dx);
 float det=dot(dx,r1),relief=skin*(pores*.000032+wear*.000058)+cloth*(fiber*.000083+creases*.00039);
 vec3 slope=r1*dFdx(relief)+r2*dFdy(relief);
 n=normalize(n-sign(det)*slope/max(.00000001,abs(det)));
 vec3 l=(wp.y>19.?skyBounce(n):probeGI(wp,n,shed))+vec3(.039,.038,.042)*(.77+.23*n.y);
 vec3 spec=vec3(0.);
 float gloss=0.;
 // Direct fixtures use the environment's actual light positions and shed
 // response. Soft diffuse wrap approximates scattering under the skin.
 // Group -1 holds only the sun. Groups 0..23 match fixtures.js.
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
    vec3 L,radiance;
    if(i<0){
      L=sun;
      radiance=sunlight*sunVisibility(wp,n);
    }else{
      vec4 fixture=practical[i];
      vec3 offset=fixture.xyz-wp;
      float d2=dot(offset,offset);
      if(d2>39.)continue;
      if((wp.x-20.)*(fixture.x-20.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.8)continue;
      if((wp.x-8.)*(fixture.x-8.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.8)continue;
      if(wp.z>15.&&fixture.z>15.&&wp.x>15.45&&(wp.y-3.16)*(fixture.y-3.16)<0.)continue;
      L=offset*inversesqrt(max(.00001,d2));
      float fade=1.-d2/39.;
      radiance=power[i]*fade*fade/(d2+.177)*(1.-shed*fixture.w)*mix(1.,flicker,fixture.w);
      if(fixture.x>20.&&fixture.x<28.2&&abs(fixture.z)<5.)radiance*=mix(.12,1.+.24*sin(13.404*time),afterDark);
      if(fixture.x>20.&&fixture.z< -5.)radiance*=supply;
    }
    float nl=dot(n,L);
    vec3 wrap=skin*vec3(.31,.145,.09);
    l+=radiance*.268*max(vec3(0.),vec3(nl)+wrap)/(1.+wrap);
    if(nl>0.){
      vec3 H=normalize(L+v);
      float ndh=clamp(dot(n,H),.001,1.);
      float shine=pow(ndh,mix(17.,51.,max(skin,step(3.5,kind))));
      float fresnel=pow(1.-clamp(dot(v,H),.0,1.),5.);
      float f0=mix(.023,.055,step(3.5,kind));
      spec+=radiance*nl*shine*mix(f0,.23,fresnel);
      gloss=max(gloss,shine);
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
   if(nl>0.)spec+=.03*flux*nl*pow(max(0.,dot(reflect(-L,n),v)),12.);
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
   float plate=character.w>0.?(1.-smoothstep(-.057,-.018,localP.z))*plateLoaded:0.;
   c=madeFace(localP,n,v,l*mix(vec3(1.),complexion,plate),spec,width);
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
    c*=.957+folds+.093*pores+.037*wear+.10*fiber+.037*stitch;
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
    c+=tint*vec3(.057,.039,.024)*(.38+.62*max(0.,n.y));
    if(boneID==1.)c*=.67+.27*smoothstep(.52,.57,yp);
    if(boneID==9.||boneID==12.){
      float elbow=exp(-pow(abs(yp+.284)*18.,2.));
      c*=vec3(1.-.07*elbow,1.-.18*elbow,1.-.16*elbow);
    }
    float pore=1.-smoothstep(.001,.005,length(fwidth(localP)));
    c*=1.+.117*pores+.036*wear;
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
 }else if(kind==6.)c+=tint*2.1;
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
 #ifdef LAN_HERO
 if(paint==4.)c+=vec3(.04,2.1,2.4);
 #endif
 col=vec4(max(c,vec3(.00001)),1.);
}`;function Se(a,t,r=0,m=0,g=0){return a.makeRotationFromEuler(new ft(r,m,g,"YXZ")).setPosition(t)}function Ye(a,t,r,m){const g=r.clone().sub(t),b=g.length()/m;return a.makeRotationFromQuaternion(io().setFromUnitVectors(un,g.normalize())).scale(a0(1,b,1)).setPosition(t)}function nn(a,t,r,m){const g=a.material.uniforms;if(g.left)for(const b of[5,8]){const i=r[b].elements,e=Math.max(0,i[13]-.091)+m,o=Math.exp(-13*e);(b===5?g.left:g.right).value.set((i[12]-.062*i[8])*t.scale.x,(i[14]-.062*i[10])*t.scale.z,o)}}function lo({mesh:a,rig:t,shadow:r,mat:m},g,b,i){const e=g.bike,o=e.seat??1,v=Q(J0*o),h=e.side||-1,l=e.phase==="mount"&&e.clock<e.approachTime?e.clock*J0*2.62:0,p=e.pedal?.965:.83,d=T0(Math.abs(e.speed)*1.63),f=a0(h*.189*v,Y0.pelvis+(p-Y0.pelvis)*o+.052*v,o*(e.pedal?.145:.105));e.pedal&&(f.y-=.065*(1-d)*o,f.x+=.009*Q(e.crank)*d);const n=e.sky?g.yaw:e.yaw;a.position.copy(g.p),a.rotation.set(e.grade||0,n,e.lean,"YXZ");const s=o*((e.pedal?-.264:-.192)+T0((e.acceleration||0)*.012,-.072,.045))-.13*v;Se(t[0],f),Se(t[1],f,s),Se(t[2],a0(0,.54,0).applyMatrix4(t[1]),-.04,e.bar*.48);for(const c of[-1,1]){const x=c===-1?0:3,w=a0(c*.093,f.y-.003,f.z-.021),S=a0(c*.195,.524,-.196),U=a0(c*(.286-.085*d),.094+.266*d,.086-.128*d);e.pedal&&(U.set(c*.148,.403+c*.167*r0(e.crank),.078+c*.167*Q(e.crank)),c===h&&U.lerp(a0(c*.255,.094,.076),1-d)),e.sky&&(o<1&&(U.lerp(a0(c*.107,.094+.072*Math.max(0,c*Q(l)),c*.194*Q(l)),1-o),c!==h?(U.y+=.503*v,U.z-=.136*v):U.x+=c*.166*v),S.copy(Xe(w,U,a0(c*.075,0,-1),Y0.thigh,Y0.shin))),Ye(t[3+x],w,S,.437),Ye(t[4+x],S,U,.402),Se(t[5+x],U,0,-.113*c);const T=a0(c*Y0.shoulder,Y0.clavicle,-.007).applyMatrix4(t[1]),_=a0(c*.269,1.041,e.pedal?.166:.265).applyAxisAngle(un,e.sky?-e.bar:e.bar);_.z-=.59,o<1&&_.lerp(a0(c*.251,f.y-.083,-c*.159*Q(l)),1-T0(o*1.86));const A=Xe(T,_,a0(c*.91,-1,.41),Y0.upper,Y0.fore);Ye(t[9+x],T,A,.283),Ye(t[10+x],A,_,.24),Se(t[11+x],_,1.22,e.bar)}m.uniforms.firstPerson.value=b?0:1,m.uniforms.afterDark.value=Number(i)||0,m.uniforms.affect.value.set(0,.14,0,.8),m.uniforms.expression.value.set(0,0,0,0),nn(r,a,t,0),r.material.uniforms.strength.value=.62,r.position.copy(g.p),r.position.y+=.01,r.rotation.y=n}function Vn(a,t,r,m,g,b,i){var Ve,et,o1,a1,jt,s1;const{id:e,mesh:o,mat:v,rig:h,shadow:u,shape:l}=a;if(!e&&!t){o.visible=u.visible=!1;return}o.visible=u.visible=!0;const p=a.extra,d=!e;p&&(m+=p.route.offset);const f=m+e*3.736,n=p?p.pose.activity==="dance"&&p.pose.focus>.35:g>.5&&(e===3||e===4||e===39||e===40);if(d){const i0=(Ve=o.geometry)==null?void 0:Ve.userData.wardrobe;i0&&o.geometry.setDrawRange(...t.daily?t.daily.kind==="eat"?i0.eat:i0.rest:i0.street)}if(d&&t.daily)return Xo(a,t,g,Se,Ye,nn);if(d&&t.bike)return a.lastFootPos=null,lo(a,t,r,g);d&&(o.rotation.x=0,o.rotation.z=0);const s=d?null:(p==null?void 0:p.pose)||kt(e,m,g);if(s&&((o1=(et=t==null?void 0:t.daily)==null?void 0:et.foreground)!=null&&o1.call(et,s.x,s.y||0,s.z))){o.visible=u.visible=!1;return}const c=s==null?void 0:s.seat,x=e===19,w=e===33,S=e>=60&&e<=63,U=e>=60&&e<=73&&(!S||g>.5),T=((a1=a.wear)==null?void 0:a1.ease)??0,_=(m*.136*(((jt=a.wear)==null?void 0:jt.pace)??1)+e*.343)%1,A=i0=>T0(i0)**2*(3-2*T0(i0)),L=p?s.activity==="eat"?s.focus:0:1,R=U?L*A((_-.065)*5.8)*(1-A((_-.278)*6.8)):0,H=U&&L>.75&&_>.493&&_<.848,G=(t==null?void 0:t.p)||((s1=v.uniforms.eye)==null?void 0:s1.value),q=G&&s?Math.hypot(G.x-s.x,G.y-(s.y||0),G.z-s.z):0;if(!d){const i0=p?q>(a.low?3.7:4.6):q>(a.low?6.75:8.5)&&(t==null?void 0:t.talking)!==e;if(i0!==a.low){const x0=a.geometry(i0);x0&&(o.geometry=x0,a.low=i0)}}if(!d&&(t!=null&&t.p)&&t.talking!==e&&(q>32||b&&q>8.5&&!P1(b,s.x,(s.y??0)+.9,s.z,i))){o.visible=u.visible=!1;return}const O=d?t.foot||0:(s==null?void 0:s.step)||0,W=T0(d?t.gait||0:((s==null?void 0:s.speed)||0)/1.04),F=d&&t.hop||0,y=t==null?void 0:t.voice,V=!p&&(y==null?void 0:y.speaker)===e,B=!p&&(V||(t==null?void 0:t.talking)===e),$=T0(m-(a.last??m),0,.12);a.last=m,a.attention=(a.attention||0)+((B?1:0)-(a.attention||0))*(1-Math.exp(-$*7));const X=xs(e,m,p?1-s.focus:a.attention),P=p?s.chat||H:H||(X==null?void 0:X.chat),{x:Y=0,y:z=0,z:M=0,yaw:D=0}=s||{},j=T0(d?(t.speed-2)/2:(s.speed-1.65)/1.28),k=d?T0((1.57-(t.eye??1.57))/.504):0,N=d?t.p:a0(Y,z,M),I=a.lastFootPos?Math.hypot(N.x-a.lastFootPos.x,N.z-a.lastFootPos.z):0,C=O-(a.lastStep??O),E=d&&r&&t.v&&Math.hypot(t.v.x,t.v.z)>.13?Math.atan2(-t.v.x,-t.v.z):null;if(!d||!r||!a.lastFootPos||I>1.8||C<0)o.rotation.y=d?E??t.yaw:D;else if(E!==null){const i0=E-o.rotation.y;o.rotation.y+=Math.atan2(Q(i0),r0(i0))*(1-Math.exp(-$*24))}const K=C>1e-4&&C<1.7&&I<1.9?I/C:0;a.lastStep=O,(a.lastFootPos??(a.lastFootPos=a0())).copy(N),o.position.copy(N);const Z=o.rotation.y,t0=r0(Z),o0=Q(Z),l0=O*J0;if(d&&!r){const i0=.281+.065*T0(-t.pitch);o.position.x+=i0*o0,o.position.z+=i0*t0}const z0=Q(f*1.61),e0=c||x?0:(1-W)*(.011*Q(f*.84)+.008*r0(e*4.56)),m0=n?.058*Q(6.702*f):e0-.026*W*Q(l0),g0=c||x?0:e0*.97+.038*Q(l0)*W,F0=n?-.028+.026*r0(13.404*f):-W*(.044+.034*r0(l0*2)+j*(.002+.029*Q(2*l0-.17)-.016*r0(l0*2))),W0=c?.025:x?0:k*.132+.014*(1-W),h0=a0(x?0:m0,x?.643:c?c/o.scale.y+.094:l.pelvis-.317*k+F0,W0),U0=x?.815+.007*Q(1.68*f):c?-.166-((X==null?void 0:X.lean)||0)+.014*Q(1.62*f):-.026-((X==null?void 0:X.lean)||0)-.24*j-.46*k-.009*z0-(e===1?.391:S&&!U?.386:e===27?.184:w?.096:0),y0=t&&!d?t.p.clone().sub(o.position):null,O0=y0?T0((4.4-y0.length())/2.7):0,_0=O0?Math.atan2(-y0.x,-y0.z)-Z:0,ce=Math.atan2(Q(_0),r0(_0)),X0=Math.max(a.attention,(p?.13+.34*(1-s.focus):e===1?.13:X?.12:1)*O0*T0((2.52-Math.abs(ce))/.79)),pt=y0?Math.atan2(y0.y+(t.eye||1.57)-(h0.y+.64)*o.scale.y,Math.hypot(y0.x,y0.z)):0,S0=((X==null?void 0:X.turn)||0)+.038*Q(1.7*f)+(.14+.06*j)*W*r0(l0)+(n?.24*Q(4*f):0)+X0*T0(ce*.38,-.48,.48),ye=e===20&&Q(f*1.46)>.18,Qe=V?y.open:ye||P||B&&!y?T0(.37+.28*Q(29*f)+.29*Q(15.8*f)+.18*r0(43*f)):U?.43*R+.061*(1+r0(17*f)):0,Vt=((X==null?void 0:X.smile)||0)+(P?.37:a.attention*.45)+(U?.2:.064)*r0(f*2.23),le=B||P?.45+.48*r0(8.35*f):.115*Q(f*3.16),ke=e===1||w||U?0:X?.77:c?.32+.26*Q(14.6*m+e):.22+.084*Q(1.8*f)+.2*W+.45*j;v.uniforms.affect.value.set(Vt,le,U?1:0,ke);const zt=(m+e*.658)%(3.14+e%5*.36+T),I1=A(zt/.077)*(1-A((zt-.102)/.138));v.uniforms.expression.value.set(Qe,I1,.12*Math.tanh(Q(f*1.87)*6)+.05*Q(f*4.2)-X0*T0(ce*.52,-.7,.7),T0(pt,-.6,.6)*X0),Se(h[0],h0,0,x?0:-S0*.67,g0),Se(h[1],h0,U0,x?-.13:S0,-g0*.61),x||h[1].scale(a0(1,1+.0033*z0,1+.009*z0));const Et=a0(0,x||t!=null&&t.strike?.54:l.chin,x?0:-.009).applyMatrix4(h[1]),Ot=a.attention*.073*Q(7.3*f)+.023*Q(f*1.93)+(P?.058*r0(7*f):U?-.07*(1-R):0),N1=x?.29+Ot*.47:d?T0(t.pitch,-.64,.51)*.52:(X?X.pitch:e===1?-.663:S&&!U?-.53:e===5||w||e===27?-.32:c?-.185:-.07)*(1-X0)+X0*T0(pt,-.43,.44)+Ot;Se(h[2],Et,N1,(x?-.486:X?X.yaw:U?(.21+(e%2?-.47:.07)+.149*Q(f))*(1-R):.193*Q(f*.71)+S0*.63)*(1-X0)+X0*T0(ce,-1.41,1.41),-m0*.74+.025*Q(.87*f)),x||h[2].scale(l.headScale??a0(l.head,l.head,l.head));const me=t==null?void 0:t.v,Me=d&&me?Math.max(.01,Math.hypot(me.x,me.z)):1,Je=d&&me?(me.x*t0-me.z*o0)/Me:0,Pt=d&&me?(me.x*o0+me.z*t0)/Me:-1,Fe=d&&t.onStairs;for(let i0=0;i0<2;i0++){const x0=i0*2-1,Ee=i0*3,tt=3+Ee,Oe=a0(l.hip*x0,0,0).applyMatrix4(h[0]),L1=Fe?.4+.17*j:d?.86+.45*j-.33*k:.74666667,r1=T0(K||L1,.27,1.34),{lead:ut,roll:T1,raise:R1}=$o(O,x0,W,j,r1,Fe,k),D1=l.stance*(1-.41*W)+.04*k,St=(.023+.011*Q(3.7*e))*x0*(1-W),he=a0(x0*(c?.131:D1)+Je*ut/o.scale.x,.091,c?-.392+x0*.043:Pt*ut/o.scale.z+St-.039*k);if(x&&he.set(.113*x0,.635,-.809),e>=102&&!p&&(e===103?he.set(x0*.107,.206+.04*Q(m*4.2+x0),-.327+.081*r0(m*4.2+x0)):he.set(x0*.209,.091,-.157-.043*x0)),Fe){const P0=t.p.z-o0*he.x+t0*he.z;he.y+=(t.homeStairs?T0(Math.ceil((P0-15.25)*4),0,20):T0(Math.ceil((-1.9-P0)*3.75),0,30))*.16-t.p.y+F}he.y+=R1+F*(i0?.44:.17);const i1=Xe(Oe,he,a0(x0*(.101+.19*k+.16*(c?1:0)),0,-1),l.thigh,l.shin);Ye(h[tt],Oe,i1,rt.thigh),Ye(h[tt+1],i1,he,rt.shin),Se(h[tt+2],he,x?1.18:T1,-(.115-.066*W)*x0,0);const At=x0*r0(l0+.12)*W,Ie=a0(x0*l.shoulder,l.clavicle+.008*At+.007*j+.004*z0,-.007-.022*At).applyMatrix4(h[1]);let A0=-.082+At*(.37+.31*j)-.13*j,q0=.224+.101*W+1.04*j+.09*At+.64*k;if((c||e===5)&&(A0=.28,q0=1.41+.118*Q(f*2.86+i0)),n&&(A0=(e===3?.52:1.18)+.35*Q(f*6.702+i0*3.14),q0=1.38+.37*Q(f*6.702+i0)),p&&!X&&!U&&s.activity==="chat"&&i0===(T>0?1:0)){const P0=s.focus*(.53+.46*Q(f*2.7+T));A0+=.51*P0,q0+=.95*P0}e===21&&(A0=-.63,q0=.34),e===22&&(A0=.42,q0=.97),e===27&&(A0=.584+.18*Q(3.61*m+i0),q0=.847),e===26&&i0===1&&(A0=.461,q0=1.104+.11*Q(m)),e===7&&i0===1&&(A0=.506,q0=1.575),(e===20||e===24||e===28)&&i0===1&&(A0=.416,q0=1.49),(e===41||e===43)&&(A0=.41+.07*Q(f*3.17+i0),q0=1.11+.083*r0(13.4*f+i0)),e===42&&(A0=.44,q0=i0?1.21+.093*Q(f*2.86):1.54),e===34&&(A0=.63+.29*Q(m*3+i0),q0=.97),e>=35&&e<=38&&i0===1&&(A0=.256,q0=1.45+.16*r0(m*3+e)),e===23&&i0===1&&(A0=.31,q0=Q(.91*m)>.53?2.56:1.48),i0===0&&!x&&e!==21&&(A0+=a.attention*(.39+.21*Q(4.8*f)-A0),q0+=a.attention*(1.18+.27*r0(5.6*f)-q0)),A0+=.032*Q(1.28*f+i0)+.41*k;const c1=(d?.059:.05)+.017*j+.026*k+.007*r0(f*1.2+i0),ve=c?.074:.005+.028*W+.042*j,qt=Math.sqrt(l.upper**2-c1**2),l1=Math.sqrt(l.fore**2-ve**2),V0=Ie.clone().add(a0(x0*c1,-qt*r0(A0),-qt*Q(A0))),N0=V0.clone().add(a0(-x0*ve,-l1*r0(q0+A0),-l1*Q(q0+A0)));let ne=A0+q0*.86;if(e===23&&i0===1&&Q(.91*m)>.53&&(V0.set(.247,.904,-.062),N0.copy(Et).add(a0(.116,.013,-.018)),ne=2.91),x&&(V0.set(x0*.224,.79,.14),N0.set(x0*.18,.859+.006*Q(f*1.53),-.095),ne=1.62),e===21&&(V0.set(x0*.163,.981,.166),N0.set(x0*.043,.824,.174),ne=.21),c&&!(e===7&&i0===1)&&e!==24&&e!==28&&e!==20&&e!==23&&(!B||i0)){const P0=.008*Q(f*28+2.82*i0)*T0(.5+.9*Q(f*2.1));N0.set(x0*.116,(e<=12?.838:.818)/o.scale.y+P0,-.406),V0.copy(Xe(Ie,N0,a0(x0*.37,-1,.61),l.upper,l.fore)),ne=1.501}if(e===1){const P0=m*1.83,fe=(1-r0(P0))*.5,J=a.attention,n0=fe**3,c0=.5+.5*Q(P0*2),w0=i0?a0(15.284+.032*n0,.979+.058*n0+.006*c0+.052*J,-3.142+.014*n0):a0(15.29+.003*c0,1.003+.008*n0,-3.028+.007*n0);w0.sub(o.position).applyAxisAngle(a0(0,1,0),-Z).divide(o.scale),ne=0,N0.copy(w0).sub(i0?a0(-.095,-.125,-.134):a0(.029,-.087,-.108)),V0.copy(Xe(Ie,N0,a0(x0*.71,-1,.35),l.upper,l.fore))}if(U||S){if(ne=0,U){const P0=p?1-L:0,fe=a0(-.084+.036*T,h0.y+.256+.028*T+.021*Q(f*2.15)+R*.037-.041*P0,-.322+.058*P0);if(!i0)N0.copy(fe).sub(a0(.079,-.046,-.061));else{const J=a0(0,.043,-.113).applyMatrix4(h[2]),n0=P?(.068+.038*T)*(1+r0(f*6)):.022,c0=fe.clone().add(a0(.038+.02*r0(f*5)+n0,.023+.014*Q(7*f)+n0,.011*Q(f*5)));c0.lerp(J,R),c0.y+=.085*R*(1-R),N0.copy(c0).sub(a0(-.158,-.094,-.142))}}else{const P0=.5+.5*Q(f*1.24),fe=f*3.8,J=a0(-.113,(1.099+.038*P0)/o.scale.y,-.506/o.scale.z+.048*P0);N0.copy(J),i0&&N0.add(a0(.201+.031*Q(fe),.059+.017*(1-r0(2*fe)),-.043+.024*r0(fe))),ne=0}V0.copy(Xe(Ie,N0,a0(x0*.89,-1,.61),l.upper,l.fore))}if(w&&i0===1){const P0=f*2.53;V0.set(.223+.032*r0(P0),1.063+.02*Q(P0),-.174),N0.set(-.051+.052*r0(P0),1.265+.022*Q(P0*2),-.224+.055*Q(P0)),ne=-.064}if(d&&t.strike&&i0===1){const P0=t.swing,fe=a0(12.552,.884-.016*P0,-3.168+.028*P0);ne=1.11,fe.sub(o.position).applyAxisAngle(a0(0,1,0),-Z).divide(o.scale),N0.copy(fe).sub(a0(-.015,-.122,-.025).applyEuler(new ft(ne,-.16,0))),V0.copy(Xe(Ie,N0,a0(.75,-1,.4),l.upper,l.fore))}X&&(ne=ws(a,m,i0,X,Et,Ie,V0,N0,ne)),Ye(h[9+Ee],Ie,V0,.283),Ye(h[10+Ee],V0,N0,.24);const f1=X||e===1||w&&i0===1||U||S;Se(h[11+Ee],N0,ne,f1?0:-x0*(.16+.31*j),f1||c||x?0:x0*(.032-.18*j))}v.uniforms.firstPerson.value=d&&!r?1:0,v.uniforms.afterDark.value=Number(g)||0,nn(u,o,h,F),u.visible=!x,u.position.copy(o.position),u.position.y+=.014-F,u.rotation.y=o.rotation.y,u.material.uniforms.strength.value=.66-F,Fe&&(u.position.y=Math.ceil((t.p.y-F)/.16)*.16+.013)}function Cs(a,t={},r=Ds,m=!1){const g=new pe;g.name="Shift workers",a.add(g);const b=new ct(1.24,1.68).rotateX(-J0/2),i=go(g),e=[0,1,2,3,4,5,6,7,8,7,3,4,8,5,4,7,2,1,8,8,7,7,7,6,6,7,7,7,7,7,2,8,6,8,7,6,3,4,5,7,2,6,7,4,2,7,8,7,4,3,8,5,6,7,2,7,8,2,6,7,6,7,4,5,2,7,4,3,6,7,8,5,6,3,2,7,6,3,4,5,6,7,4,2,7,8],o=new Map;function v(A,L,R,H=!1){const G=Fn(A,L,R,H);if(m){G.userData.recipe=[A,L,R,H];for(const q of[G.index,...Object.values(G.attributes)])q.onUpload(function(){this.array=null})}return G}let h=1/0;const u=new Set,l={value:null},p={value:0};typeof document<"u"&&new Yn().load("./cover/hem.webp",A=>{A.colorSpace=ln,A.flipY=!1,A.anisotropy=8,l.value=A,p.value=1});function d(A,L,R){const H=(R==null?void 0:R.route.seed)||L,G={102:8,103:6,104:7,105:8,86:4,87:2,88:7,89:6,90:8,91:7,92:2,93:5,94:8,95:7,96:6}[L]??e[L]??(L%2?7:6),q=G%2===1||L===55,O=R?ss(H,Kt.get(L),R.riding,q):null,W=Array.from({length:15},Ts),[F,y,V]=M1[L]||dn[G],B=new Ae((O==null?void 0:O.dye)??"#"+F),$=new Ae((O==null?void 0:O.denim)??"#"+y),X=new Ae((O==null?void 0:O.edge)??"#"+V);if(!R&&L>=9&&!M1[L]){const o0=new Ae(.96+.65*r0(L*1.31),1+.59*Q(2.31*L),1+.64*r0(5.21*L));B.multiply(o0),$.multiply(o0)}const P=L===0?a0(1,1,1):Cn[L]?a0(...Cn[L]):a0(.974+.059*Q(L*2.71),.996+.077*Q(L*2.13),.962+.068*r0(L*1.125));O&&!R.riding&&P.set(O.chest,O.waist,O.limbs);const Y=.88+.132*r0(H*1.95),z=a0(Y,Y*(.934+.075*Q(3.67*L)),Y*(.876+.09*r0(1.431*L)));O&&z.set(1,.97-.106*O.warmth,.936-.218*O.warmth).multiplyScalar(O.tan);const M=(O==null?void 0:O.pattern)??(L===33?24:L===19||L===31?18:L>=60&&L<=79?[0,3,4,0,1,0,17,0,2,-14,0,3,1,0,0,0,3,0,4,1][L-60]:0),D=O?+O.elder:+[19,21,27,31,105].includes(L),j=[1,21,25,26,27,29,34].includes(L)?.71:0,k=new we({glslVersion:S1,uniforms:{...t,castSkin:l,plateLoaded:p,plateIndex:{value:(O==null?void 0:O.portrait)??ls(L,!q)},fit:{value:P},complexion:{value:z},character:{value:new Ze(D,M,j,O?1+O.ease:0)},expression:{value:new Ze},affect:{value:new Ze},outfit:{value:B},denim:{value:$},edging:{value:X},rig:{value:W},firstPerson:{value:0},helmetOn:{value:0},afterDark:{value:0}},vertexShader:Rs,fragmentShader:r+`
`+Us}),N=L>=60&&L<=73?"meal":L>=74&&L<=82?"street":L>=83?"trade":"model",I=M1[L]||L===7?"character"+L:N+G+(kt(L).seat?"seat":"stand")+(co.has(L)?"short":"long")+(Kt.has(L)?":"+Kt.get(L):"");function C(o0){const l0=I+(R!=null&&R.riding?"Ride":"")+(o0?"Low":"High");if(!o.has(l0)){if(!o0&&L!==0){if(!h)return null;h--}const z0=v(G,L,o0,!!(R!=null&&R.riding));z0.userData.lastSeen=0,o.set(l0,z0)}return o.get(l0)}const E=new E0(C(L!==0),k);E.name=A,g.add(E);const K=(R==null?void 0:R.route.height)??kt(L).height,Z=Wo(L,q,P,K);Z.headScale=a0((O==null?void 0:O.faceWidth)??1,(O==null?void 0:O.faceHeight)??1,1).multiplyScalar(Z.head),E.scale.set(Z.width,K,Z.depth),k.uniforms.contour={value:a0(Z.rib,Z.pelvic,q?1:0)};const t0=new E0(b,new we({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.66},left:{value:a0()},right:{value:a0()}},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float strength;uniform vec3 left,right;
    float contact(vec3 foot){
      vec2 d=(p-foot.xy)*vec2(14.,7.);
      return foot.z*exp(-dot(d,d));
    }
    void main(){
      float a=.37*exp(-dot(p,p)*17.)+.86*(contact(left)+contact(right));
      gl_FragColor=vec4(.003,.004,.006,strength*min(1.,a));
    }`}));return g.add(t0),{id:L,mesh:E,mat:k,rig:W,shadow:t0,fit:P,geometry:C,low:L!==0,male:q,shape:Z,extra:R,wear:O}}const f=to.map(([A],L)=>d(A,L)),n=es(),s=[],c=[],x=[];let w;function S(A,L,R){var G;if(A!=null&&A.bike&&!w){const q=Fn(0,0,!1,!0),O=q.attributes.position.count;q.setAttribute("paintId",new A1(new Uint8Array(O),1)),q.setAttribute("uv",new Ke(new Float32Array(O*2),2)),w=new E0(q,f[0].mat),w.name="Lan · Mũ bảo hiểm",f[0].mesh.add(w)}w&&(w.visible=!!(A!=null&&A.bike)),f[0].mat.uniforms.helmetOn.value=A!=null&&A.bike?1:0;const H=(G=A==null?void 0:A.bike)==null?void 0:G.traffic;for(const q of x)q&&(q.mesh.visible=q.shadow.visible=!1);if(H){for(const q of H)if(q.visible){if(R&&!P1(R,q.x,q.y+.82,q.z,null))continue;const O=q.style;let W=x[O];if(!W){const F={riding:!0,route:{seed:40+O,height:1}};W=x[O]=d("Skyway · Giao hàng",[18,17,40,39][O%4],F),W.passenger={p:a0(),bike:q},W.shadow.visible=!1}W.mesh.visible=!0,W.passenger.bike=q,W.passenger.p.set(q.x,q.y,q.z),lo(W,W.passenger,!0,L)}}}function U(A,L,R,H,G){var W,F;const q=n.sample(A,L,R);for(const y of s)y.actor.low||c.push(y),y.actor.mesh.visible=y.actor.shadow.visible=y.drawn=!1;s.length=0;const O=rs(q,(W=A==null?void 0:A.p)==null?void 0:W.y,((F=t.quality)==null?void 0:F.value)===0);for(const y of q){if(s.length>=O)break;const V=y.pose;if(H&&y.d>5&&!P1(H,V.x,V.y+.87,V.z,G))continue;const B=y.actor??(y.actor=d(y.route.name,y.route.id,y));Vn(B,A,!1,L,R,null),y.drawn=!0,s.push(y),B.low||(u.add(B.mesh.geometry),B.mesh.geometry.userData.lastSeen=L)}for(const y of c)if(!y.drawn){const V=y.actor;V.mesh.geometry=V.geometry(!0),V.low=!0,V.lastFootPos=null}c.length=0}const T=ms(g,f[1].mat);typeof document<"u"&&Ls(f[0]).catch(A=>console.warn("Using base player mesh",A));function _(A,L,R,H,G,q=null){h=m&&G?1:1/0,T(A,R),i(A,R),u.clear();for(const O of f)Vn(O,A,L,R,H,G,q),O.low||(u.add(O.mesh.geometry),O.mesh.geometry.userData.lastSeen=R);U(A,R,H,G,q),S(A,H,G);for(const[O,W]of o)O.endsWith("High")&&!u.has(W)&&Math.abs(R-W.userData.lastSeen)>4&&(o.delete(O),W.dispose())}return _.restore=()=>{if(!m)return;const A=new Map;for(const[L,R]of o){if(R.index.array)continue;const H=v(...R.userData.recipe);H.userData.lastSeen=R.userData.lastSeen,A.set(R,H),o.set(L,H)}for(const{mesh:L}of f)L.geometry=A.get(L.geometry)??L.geometry;for(const L of x)L&&(L.mesh.geometry=A.get(L.mesh.geometry)??L.mesh.geometry);for(const L of n.crowd)if(L.actor){const{mesh:R}=L.actor;R.geometry=A.get(R.geometry)??R.geometry}},_}const En=`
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
  if (shed <= 0.) return a;
  return mix(a, fcState(coord, n, 3.), min(1., shed));
}
vec3 districtGI(vec3 p, vec3 n, vec2 uv, float shed) {
  if (min(uv.x, uv.y) < 0.) return probeGI(p, n, shed);
  vec4 a = texture(fcLightmapLit, uv);
  if (a.a < .95) return probeGI(p, n, shed);
  vec3 b = texture(fcLightmapShed, uv).rgb;
  return 4. * mix(a.rgb * a.rgb, b * b, clamp(shed, 0., 1.));
}
`;function fo(a){return a.minFilter=a.magFilter=pn,a.generateMipmaps=!1,a.needsUpdate=!0,{value:a}}const Fs="./",Vs="?b=134fa267e88a";async function Jt(a,t="auto"){const r=await fetch(Fs+a+Vs,{priority:t});if(!r.ok)throw Error(a+" HTTP "+r.status);return r}function mn(a){if(a.version!==1||!Number.isInteger(a.size)||a.size<1||a.grid.length!==3||!a.grid.every(t=>Number.isInteger(t)&&t>0)||!(a.step>0))throw Error("Wrong GI format")}async function on(a){const t=await(await Jt(a+"bake.json")).json();mn(t);const[r,m,g]=await Promise.all(["lit","shed","sh"].map(async b=>new Uint8Array(await(await Jt(a+b+".bin")).arrayBuffer())));return{meta:t,lit:r,off:m,volume:g}}async function Es(a,t){if(!globalThis.DecompressionStream)return on(a);try{const m=(await Jt("fast/"+t+".pack")).body.pipeThrough(new DecompressionStream("gzip")),g=new Uint8Array(await new Response(m).arrayBuffer()),b=g.indexOf(10);if(b<1||b>4096)throw Error("Missing bake header");const i=JSON.parse(new TextDecoder().decode(g.subarray(0,b)));mn(i);const e=b+1,o=i.size*i.size*4;if(g.length!==e+o*2+i.grid.reduce((v,h)=>v*h,24))throw Error("Invalid bake length");return{meta:i,lit:g.subarray(e,e+o),off:g.subarray(e+o,e+o*2),volume:g.subarray(e+o*2)}}catch(r){return console.warn("Retrying from original lightmaps.",r.message),on(a)}}function po(a,t){const[r,m,g]=a.grid;if(t.length!==r*m*g*24)throw Error("Wrong probe count");const b=r*m*4,i=new Uint8Array(b),e=new Uint8Array(g*6),o=v=>v%6*g+Math.floor(v/6);for(let v=0;v<e.length;v++){if(e[v]||o(v)===v)continue;i.set(t.subarray(v*b,(v+1)*b));let h=v;for(;;){const u=o(h);if(e[h]=1,u===v)break;t.copyWithin(h*b,u*b,(u+1)*b),h=u}t.set(i,h*b)}return fo(new Po(t,r,m*6,g))}function Os({meta:a,lit:t,off:r,volume:m}){const{size:g}=a;if(t.length!==g*g*4||r.length!==t.length)throw Error("Wrong lightmap size");const b=i=>fo(new Zn(i,g,g,jo,Kn));return{fcLightmapLit:b(t),fcLightmapShed:b(r),fcProbeVolume:po(a,m),fcProbeOrigin:{value:new j0(...a.origin)},fcProbeSize:{value:new j0(...a.grid)},fcProbeStep:{value:a.step}}}function qs(){let t=(m=>m.replace(/fc[A-Z]\w*/g,g=>"d"+g).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(En)+En.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const r={};for(const m of["","d"])for(const g of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])r[m+"fc"+g]={value:null};return{glsl:t,uniforms:r}}async function uo(a=!1,t=()=>{}){const r=await Promise.all(["day","night"].map(async(b,i)=>{const e=i?"gi/night/":"gi/",o=await(a?on(e):Es(e,b)),v=Os(o);return t(b),{path:e,meta:o.meta,uniforms:v}})),m={...r[0].uniforms,...Object.fromEntries(Object.entries(r[1].uniforms).map(([b,i])=>["d"+b,i]))};async function g(b){const i=r[b],e=i.meta;if(a||e.step<=.625)return;const o=await(await Jt(i.path+"bake.json","low")).json();if(mn(o),o.step>=e.step||o.origin.join()!==e.origin.join()||o.grid.some((l,p)=>(l-1)*o.step!==(e.grid[p]-1)*e.step))return;const v=await(await Jt(i.path+"sh.bin","low")).arrayBuffer(),h=po(o,new Uint8Array(v));return{prefix:b?"d":"",t:h.value,meta:o}}return{uniforms:m,meta:r[0].meta,refine:g}}function an(a,t,r){const m=new So(a,t,t,r);return m.wrapS=m.wrapT=Xn,m.magFilter=pn,m.minFilter=Qn,m.generateMipmaps=!0,m.anisotropy=4,m.needsUpdate=!0,{value:m}}function Bs(a,t,r,m,g,b,i,e){const o=m-1,v=m*4,h=g*m/(510*b);let u=i*v;for(let l=i;l<e;l++){const p=l*v,d=(l-1&o)*v,f=(l+1&o)*v;for(let n=0;n<m;n++){const s=n*4+1,c=p+s,x=a[c];t[u++]=2*a[c-1]-x,t[u++]=2*a[c+1]-x,t[u++]=x;const w=(a[p+(n-1&o)*4+1]-a[p+(n+1&o)*4+1])*h,S=(a[d+s]-a[f+s])*h,U=127.5/Math.sqrt(1+w*w+S*S);r[u]=128+w*U,t[u++]=Math.trunc(128+S*U)}}}async function mo(a){if(typeof createImageBitmap!="function")return a;const t=await fetch(a);if(!t.ok)throw Error("Unable to load "+a);return t.blob()}async function ho(a){if(typeof a!="string")return createImageBitmap(a);const t=new Image;return t.src=a,await t.decode(),t}function vo(a){a.close?a.close():a.removeAttribute("src")}async function sn(a=()=>{}){const t=document.createElement("canvas");try{const g=["alb","nrm","arh"],b=await Promise.all(g.map(v=>mo("./fast/"+v+".webp"))),i=new Uint8Array(13*512*512*4),e=new Uint8Array(i.length);t.width=t.height=512;const o=t.getContext("2d",{willReadFrequently:!0});for(const[v,h]of g.entries()){const u=await ho(b[v]);try{if(u.width!==2048||u.height!==2048)throw Error("Material sheet size");for(let l=0;l<13;l++){o.drawImage(u,l%4*512,(l>>2)*512,512,512,0,0,512,512);const p=o.getImageData(0,0,512,512).data,d=l*512*512*4;if(v===1)for(let f=0;f<p.length;f+=4)i[d+f+3]=p[f],e[d+f+3]=p[f+1];else Hs(v===0?i:e,p,d)}}finally{vo(u)}a(h)}return{albedo:an(i,512,13),packedMap:an(e,512,13)}}catch(r){console.warn("Retrying with separate materials.",r.message);const m=await hn(512);for(const g of["alb","nrm","arh"])a(g);return m}finally{t.width=t.height=0}}function Hs(a,t,r){for(let m=0;m<t.length;m+=4)a[r+m]=t[m],a[r+m+1]=t[m+1],a[r+m+2]=t[m+2]}const On=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);async function hn(a,t,r){const m=await(await fetch("./textures/sets.json")).json(),g=!!(t&&(r!=null&&r.copyTextureToTexture)),b=document.createElement("canvas");b.width=b.height=a;const i=b.getContext("2d",{willReadFrequently:!0});async function e(f){const n=await ho(await mo(f));try{if(a===2048&&(n.width!==a||n.height!==a))throw Error("Invalid Ultra resolution: "+f);return i.drawImage(n,0,0,a,a),i.getImageData(0,0,a,a).data}finally{vo(n)}}const o=g?new Zn(null,a,a):null,v=new j0,h=m.length,u=a*a*4,l=()=>an(g?null:new Uint8Array(u*h),a,h),p={packedMap:l(),albedo:l()};async function d(f,n,s){if(!g){f.image.data.set(n,s*u);return}await t(),o.image.data=On(n),f.generateMipmaps=s===h-1,r.copyTextureToTexture(o,f,null,v.set(0,0,s)),o.image.data=null}try{if(g)for(const{value:s}of Object.values(p))s.source.dataReady=!1,await t(s);const f=a===2048,n=f?new Uint8ClampedArray(u):null;for(const[s,[c,,,x,w]]of m.entries()){const S=(f?"./hi/":"./textures/")+c+"-",U=f?["alb","relief"]:["alb","arh","nrm"],T=await Promise.allSettled(U.map(R=>e(S+R+".webp"))),_=T.find(R=>R.status==="rejected");if(_)throw _.reason;const A=On(T[0].value),L=T[1].value;if(f){let R=performance.now();for(let H=0;H<a;H+=128)Bs(L,n,A,a,x,w,H,H+128),g&&performance.now()-R>5&&(await t(),R=performance.now())}else{const R=T[2].value;for(let H=0;H<u;H+=4)A[H+3]=R[H],L[H+3]=R[H+1]}await d(p.packedMap.value,f?n:L,s),await d(p.albedo.value,A,s)}if(t&&!g)for(const{value:s}of Object.values(p))await t(s);return p}catch(f){for(const{value:n}of Object.values(p))n.dispose();throw f}finally{o&&(o.image.data=null,o.dispose()),b.width=b.height=0}}const $1=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,qn=`const float INV_PI=.318309886;
// Unpolarised Fresnel at the air / water boundary, n = 1.333.
const float WATER_F0=.02037;
float grazing(float c){float k=clamp(1.-c,0.,1.);return k*k*k*k*k;}
float waterFresnel(float c){return mix(WATER_F0,1.,grazing(c));}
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
 float a=rough*rough;
 // A dielectric of index 1.5 reflects less at its boundary with water
 // than with air. Conductors keep their coloured normal reflectance.
 float dielectric=mix(.04,.0035,film);
 vec3 F=mix(mix(vec3(dielectric),base,metal),vec3(1.),grazing(lh));
 vec3 lit=base*(1.-metal)*(1.-F)*INV_PI+ggxSmith(nl,nv,nh,a*a)*F;
 if(film<=0.)return nl*lit;
 float coatF=waterFresnel(lh)*film;
 float transmission=(1.-film*waterFresnel(nl))*(1.-film*waterFresnel(nv));
 return nl*(transmission*lit+coatF*ggxSmith(nl,nv,nh,.00014));
}
`,Bn=`in vec4 tint,params;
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
}
`,Hn=`in vec4 pigments,props; in vec3 wp,wn;
uniform highp sampler2DArray albedo, packedMap;
uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
uniform sampler2D mirror;
uniform mat4 reflectedView;uniform float reflectOn, splash, rain, shower;
uniform vec2 drift;
out vec4 color;
const float period[13]=float[13](3.,3.4,2.1,2.2,1.2,.65,1.5,.72,.65,1.,1.3,1.42,1.44);
// Each alpha pair stores the XY slopes of this projection. Transform those
// slopes into world space before weighting, so edges cannot mix axes.
void faceSample(vec2 uv,vec2 dx,vec2 dy,float id,float weight,
                inout vec3 A,inout vec3 orm,out vec2 slope){
 vec4 a=textureGrad(albedo,vec3(uv,id),dx,dy);
 vec4 b=textureGrad(packedMap,vec3(uv,id),dx,dy);
 A+=weight*a.rgb;orm+=weight*b.rgb;
 slope=weight*(2.*vec2(a.a,b.a)-1.);
}
vec3 reflection(vec3 p,vec2 offset,float blur,vec3 fallback){
 vec4 h=reflectedView*vec4(p,1.);
 if(h.w<=.001)return fallback;
 vec2 q=h.xy/h.w*.5+.5+offset;
 vec2 edge=min(q,1.-q);
 float coverage=smoothstep(0.,.032,min(edge.x,edge.y));
 vec3 s=textureLod(mirror,q,blur).rgb;
 return mix(fallback,min(s,vec3(29.)),coverage);
}
void main(){
 float id=floor(pigments.a+.5),met=props.z;
 vec3 N=normalize(wn)*(gl_FrontFacing?1.:-1.);
 vec3 V=normalize(cameraPosition-wp),n2=N*N;
 vec3 nw=n2*n2*n2*abs(N);nw/=nw.x+nw.y+nw.z;
 // Derivatives must be taken outside divergent control flow. The maps
 // already contain world-scale height normals, including the fine detail.
 float scale=1./period[int(id)];
 vec3 P=wp*scale,dx=dFdx(wp)*scale,dy=dFdy(wp)*scale;
 vec3 A=vec3(0.),orm=vec3(0.),grad=vec3(0.);
 vec2 slope;
 if(nw.x>.001){faceSample(P.zy,dx.zy,dy.zy,id,nw.x,A,orm,slope);grad.zy+=slope;}
 if(nw.y>.001){faceSample(P.xz,dx.xz,dy.xz,id,nw.y,A,orm,slope);grad.xz+=slope;}
 if(nw.z>.001){faceSample(P.xy,dx.xy,dy.xy,id,nw.z,A,orm,slope);grad.xy+=slope;}
 grad-=N*dot(grad,N);
 vec3 base=pow(A,vec3(2.2))*pigments.rgb;
 vec2 plane=vec2(wp.z*nw.x+wp.x*(nw.y+nw.z),wp.y*(1.-nw.y)+wp.z*nw.y);
 float noise=grime(plane*1.871);
 float floorY=max(0.,wp.y);
 float streak=grime(plane*vec2(18.,.73)+.73);
 float grimeMask=smoothstep(.42,.83,noise+.15*streak+.158*(1.-smoothstep(.01,1.8,floorY)));
 float occlusion=orm.r;
 float rough=orm.g;
 float ground=(1.-smoothstep(.001,.009,abs(wp.y)))*max(0.,N.y);
 float deck=smoothstep(21.8,22.1,wp.y)*(1.-smoothstep(26.7,27.,wp.y))*max(N.y,0.);
 float aged=float(id<6.5||id>10.5);
 float moss=aged*grimeMask*(1.-nw.y)*exp(-floorY*.99);
 float salt=aged*(1.-nw.y)*smoothstep(.64,.84,streak+.15*noise);
 float soot=0.;
 if(aged>0.&&floorY>3.)soot=smoothstep(.36,.82,grime(plane*.36))*smoothstep(3.,9.,floorY);
 base=mix(base,vec3(.26,.221,.17),salt*.32);
 base=mix(base,vec3(.043,.065,.027),moss*.73);
 base*=1.-.42*soot-.43*aged*grimeMask;
 if(ground>0.&&wp.x< -2.7){
  float bird=ground*(1.-smoothstep(-6.4,-2.7,wp.x))*smoothstep(.781,.846,grime(wp.xz*10.31)+.099*noise);
  base=mix(base,vec3(.52,.491,.391),bird);
 }
 if(id==1.&&ground>.05){
    vec2 seams=abs(fract(wp.xz*.33333)-.5)*3.;
    float joint=(1.-smoothstep(.002,.013,min(seams.x,seams.y)))*(.5+.5*noise);
    base*=1.-.79*joint;occlusion*=1.-.49*joint;
 }
 if(id==7.&&pigments.g>pigments.r*1.19){
    base*=.74+.68*noise2(floor(wp.xz*4.2));
 }
 float oxide=met*smoothstep(.49,.76,noise*.66+streak*.37);
 base=mix(base,vec3(.203,.056,.014),oxide*.76);
 met*=(1.-oxide)*(1.-aged*grimeMask*.68);rough=clamp(rough+.19*oxide+.12*grimeMask,.06,.91);
 float channel=0.,pool=0.;
 if(ground>0.&&wet>.01){
  float basin=grime(wp.xz*.43+3.18)*.75+.19*noise+.065*(1.-smoothstep(-6.,-3.,wp.x))+.06*orm.b;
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
  float basin=grime(wp.xz*.59)*.63+noise*.28+orm.b*.09;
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
 if(id==7.&&wp.z>15.&&wp.z<22.5&&wp.x>14.&&wp.x<20.&&wp.y>3.1&&wp.y<6.4){
  // Dry cloth in the upstairs bedroom stays matte through the monsoon.
  film=0.;moisture=0.;rough=max(.8,rough);
 }
 base*=1.-moisture*pores;
 rough=mix(rough,.085,film);
 vec3 n=normalize(N+(1.-pool)*grad*.77);

 float nl=max(0.,dot(N,sun));float vis=nl>0.&&sunlight.r>0.?sunVisibility(wp,N):0.;
 vec3 GI=wp.y>19.?skyBounce(N):districtGI(wp,N,props.xy,shed);
 vec3 lo=GI*base*(1.-met)*occlusion+GI*(.036+met*.55)*mix(vec3(1.),base,met)*(1.-.63*rough);
 if(sunlight.r>0.&&vis>0.)lo+=sunlight*vis*brdf(n,sun,V,base,met,rough,film);
 if(sunlight.r>0.&&id==7.&&pigments.g>pigments.r*1.19)lo+=base*sunlight*.42*sunVisibility(wp,-N)*max(.1,-dot(sun,N));
 float emit=props.w;
 if(emit>.5){
  float f=emit<1.5?5.*(1.-shed*.94)*flicker:emit<2.5?3.2*(1.-shed*.78):emit<3.5?3.+sin(time*14.)*.34:emit<4.5?1.+6.*pow(.5+.5*sin(time*2.1),5.):5.*(1.-shed*.78);
  if(wp.y>19.&&id==7.)f*=(.36+.65*night)*(.78+.22*smoothstep(-.08,.1,sin(wp.y*118.)));
  if(wp.y<19.&&wp.x>20.&&wp.x<28.2&&abs(wp.z)<5.)f*=mix(.04,1.+.23*sin(time*13.404+wp.x),night);
  if(wp.y<19.&&wp.x>20.&&wp.z< -5.)f*=supply;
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
 }else for(int g=0;g<24;g++){
  vec4 bb=lampBounds[g];
  if(any(lessThan(wp.xz,bb.xy))||any(greaterThan(wp.xz,bb.zw)))continue;
  for(int j=0;j<4;j++){
   int i=g*4+j;
   if(i>=lights)break;
   vec3 delta=practical[i].xyz-wp;float d2=dot(delta,delta);
   if(d2>54.||dot(delta,n)<=0.)continue;
   if(wp.z>15.&&practical[i].z>15.&&wp.x>15.45&&(wp.y-3.16)*(practical[i].y-3.16)<0.)continue;
   if((wp.x-8.)*(practical[i].x-8.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.78)continue;
   float s=1.-d2/54.;
   if((wp.x-20.)*(practical[i].x-20.)<0.&&abs(mod(wp.z+5.,10.)-5.)>1.8)continue;
   vec3 Li=power[i]*feeder(practical[i].xyz)*s*s/(d2+.064)*(1.-shed*practical[i].w)*mix(1.,flicker,practical[i].w);
   if(practical[i].x>20.&&practical[i].x<28.2&&abs(practical[i].z)<5.) Li*=mix(.12,1.0+.24*sin(13.404*time),night);
   if(practical[i].x>20.&&practical[i].z< -5.) Li*=supply;
   lo+=Li*brdf(n,normalize(delta),V,base,met,rough,film);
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
 if(ground>.1&&film>.001&&reflectOn>.5){
  vec2 r=vec2(0.);
  if(rain>.01&&((wp.x>14.&&wp.x<20.&&abs(wp.z)<15.)||wp.z< -24.)){
   vec2 cell=wp.xz*2.7;
   float seed=hash21(floor(cell));
   float cycle=13.*seed+time*(1.26+.91*seed);
   float age=fract(cycle);
   vec2 center=vec2(hash21(floor(cell)+floor(cycle)),hash21(floor(cell)-5.7-floor(cycle)));
   vec2 v=fract(cell)-.5-(center-.5)*.49;
   float rr=length(v),a=rr-age*.49;
   float rim=1.-smoothstep(.32,.5,max(abs(fract(cell.x)-.5),abs(fract(cell.y)-.5)));
   r+=rain*rim*.069*v*cos(a*63.)*exp(-169.*a*a)*(1.-age);
   r.x+=rain*channel*.005*sin(23.*wp.z+time*4.+noise*5.);
  }
  vec3 ref=reflection(wp,r+grad.xz*(.018*(1.-pool)+.004*rain*exposed),.35+rough*3.1+.42*rain*exposed,lo);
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
`,Gs=`in vec2 vUv;out vec4 color;
uniform mat4 clipInv;
uniform sampler2D zBuffer;
uniform vec2 size;
uniform float fog;
vec3 unproject(vec2 uv,float z){vec4 w=clipInv*vec4(uv*2.-1.,z*2.-1.,1.);return w.xyz/w.w;}
void main(){
 vec3 P=unproject(vUv,texture(zBuffer,vUv).x);
 float dist=distance(P,eye);
 vec3 dir=(P-eye)/dist;
 float reach=min(38.,dist);
 float jitter=rnd(gl_FragCoord.xy);
 float n=quality<.5?19.:quality>1.5?56.:36.;
 float inc=reach/n;
 float g=.43;float phase=(1.-g*g)*.07958/pow(1.+g*g-2.*g*dot(dir,sun),1.5);
 vec3 baseFog=probeGI(eye+dir*min(reach*.44,5.),-dir,shed);
 float trans=1.;vec3 scatter=vec3(0.);
 vec3 stepP=dir*inc, pos=eye+stepP*jitter;
 vec3 sc=shadowP(pos), ds=(lightMatrix*vec4(stepP,0.)).xyz*.5;
 // Integrate uniform extinction exactly. At night, outside the club,
 // there is no solar shadow term and the probe radiance is constant.
 vec3 endP=eye+dir*reach;
 vec3 low=min(eye,endP),high=max(eye,endP);
 bool club=night>.01&&high.x>20.&&low.x<28.&&low.z<4.94&&high.z> -4.94&&low.y<3.25;
 bool uniformAir=low.z>= -8.&&(low.x>= -8.3||high.x< -8.3);
 vec3 ambient=baseFog*.47+vec3(.033,.058,.119);
 bool dark=sunlight.r==0.;
 if(fog>0.&&!club&&uniformAir){
  // The source integral is analytic except for occlusion. Evaluate
  // Beer-Lambert extinction once, then integrate the visibility samples
  // with the same front-to-back weights as the varying-density path.
  float depth=(eye.x< -8.3?.021:.011)*fog*reach;
  trans=exp(-depth);
  scatter=ambient*(1.-trans);
  if(!dark){
   float T=exp(-depth/n),weight=1.-T;
   float beam=0.;
   for(int i=0;i<56;i++){
    if(float(i)>=n)break;
    beam+=weight*sunny(sc);
    weight*=T;sc+=ds;
   }
   scatter+=beam*sunlight*(.009+.288*phase)*vec3(1.,.96,.87);
  }
 }else if(fog>0.)for(int i=0;i<56;i++){
  if(float(i)>=n)break;
  float haze=1.+1.9*smoothstep(8.,13.,-pos.z)*exp(-max(0.,pos.y)*.77);
  float density=(pos.x< -8.3?.021:.011)*haze*fog;
  float scatterWeight=1.-exp(-density*inc);
  float lit=dark?0.:sunny(sc);
  vec3 radiance=lit*sunlight*(.009+.288*phase)*vec3(1.,.96,.87)+ambient;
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
  sc+=ds;pos+=stepP;
 }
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
 color=vec4(scatter,trans*clamp(1.-.202*obsc,.31,1.));
}
`,_s=`// Powered glass, its spill and the image in standing water share one drive.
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
`,Ws=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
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
`,Xs=`in vec2 vUv;out vec4 color;
uniform sampler2D src,zBuffer,vol,meter,bloom;
uniform vec2 size,sunUV;uniform float flare,t,ev,speed,shutterMix,ldr,focus,edge,roll,hdr;
uniform mat4 previous,clipInv;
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
 float defocus=clamp(abs(1./focus-w.w)*.00073-.00029,0.,.0014);
 vec2 ca=.00022*p*r2*edge;
 vec2 pixel=1./size;
 vec2 tap=pixel*.21+vec2(defocus);
 vec3 a=texture(src,uv+ca+tap+move*.53).rgb,b=texture(src,uv-ca-tap-move*.36).rgb;
 vec3 c=texture(src,uv+vec2(tap.x,-tap.y)+move*.24).rgb,d=texture(src,uv-vec2(tap.x,-tap.y)-move*.6).rgb;
 x=.28*x+.18*(c+d)+vec3(.32,.18,.04)*a+vec3(.04,.18,.32)*b;
 vec4 f=texture(vol,uv)*.25;vec2 vx=1./vec2(textureSize(vol,0));
 for(int i=0;i<8;i++){float a1=float(i)*.785398;
 f+=texture(vol,uv+vec2(cos(a1),sin(a1))*vx*1.34)*.09375;}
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
`,s0=a=>({value:a}),Ge=(...a)=>new j0(...a),Wt=(a=1,t=1,r=!1,m=!1)=>new Z1(a,t,{depthBuffer:r,depthTexture:r?new Jn(a,t,eo):null,type:Lo,generateMipmaps:m,minFilter:m?Qn:pn}),$s="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",xe=(a,t,r=$s,m={})=>new we({glslVersion:S1,vertexShader:r,fragmentShader:t,uniforms:a,depthWrite:!1,depthTest:!1,...m});function Ys(a,t){return Promise.all([uo(a.capture,t),a.capture?hn([512,1024,2048][a.tier]):sn(t)]).catch(r=>({error:r}))}async function n2(a,t,r,m=Ys(r),g=()=>{},b=async()=>{}){const i=new Ro({canvas:a,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!i.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const e=new wn(64,1,.039,155),o=new m1,v=new m1,h=new yn(-1,1,1,-1,0,1),u=new yn(-22.7,22.7,17.025,-17.025,.1,83),l={format:No,type:Io};function p(){if(r.capture)return!1;const J=i.getContext(),n0=new Z1(4,4,{...l,depthBuffer:!1});try{return i.setRenderTarget(n0),J.checkFramebufferStatus(J.FRAMEBUFFER)===J.FRAMEBUFFER_COMPLETE}finally{i.setRenderTarget(null),n0.dispose()}}const d=p();function f(J,n0){const c0=Wt(1,1,J,n0);return d&&Object.assign(c0.texture,l),c0}const n=f(!0,!1),s=f(!0,!0),c=new Z1(1,1,{format:Ao,type:Kn,depthTexture:new Jn(1,1,eo)}),x=Wt(),w=f(!1,!0),S=Wt(64,64,!1,!0);let U=Wt(),T=Wt(),_=new re,A=!0,L=0,R=!0;const H=qs(),G={albedo:s0(null),packedMap:s0(null)};let q=Ge(...bo).normalize(),O=new re,W=new re,F=new re;const y={roadLight:s0(null),feed:s0(new y1(1,1)),cupSwing:s0(0),...H.uniforms,...G,rain:s0(0),shower:s0(0),rotor:s0(0),night:s0(0),supply:s0(1),time:s0(0),shed:s0(0),heat:s0(0),wet:s0(.78),flicker:s0(1),quality:s0(r.tier),lamp:s0(0),fog:s0(1),eye:s0(e.position),front:s0(Ge()),sun:s0(q),sunlight:s0(Ge(10.6,7.27,4.02)),shadow:s0(c.depthTexture),lightMatrix:s0(O),lampBounds:s0(null),practical:s0([]),power:s0([]),lights:s0(0),splash:s0(0),mirror:s0(null),reflectOn:s0(0),reflectedView:s0(F),clipInv:s0(W),size:s0(new y1),zBuffer:s0(n.depthTexture),src:s0(n.texture),vol:s0(x.texture),meter:s0(null),bloom:s0(w.texture),ev:s0(0),previous:s0(_),t:s0(0),speed:s0(0),shutterMix:s0(0),focus:s0(6),edge:s0(1),roll:s0(0),hdr:s0(0),flare:s0(0),sunUV:s0(new y1)},V=la(i.capabilities.maxFragmentUniforms),B=$1+`
`+(V?"#define NEON_STRIPS "+V+`
`:"")+_s+`
`,$=B+H.glsl+`
`;Object.assign(y,{signCount:s0(0),signCenter:s0(null),signPanel:s0(null),signPower:s0(null)});const X=xe(y,$+qn+Hn,Bn,{depthWrite:!0,depthTest:!0,side:it}),P=xe(y,`#define SHARD
`+$+qn+Hn,Bn,{transparent:!0,side:it,depthTest:!0,forceSinglePass:!0}),Y=new E0(new Ue(128,32,16),xe(y,`in vec3 ray;uniform float night;uniform vec3 sun,sunlight;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 // Same source extinction as the surfaces, haze and flare.
 vec3 disk=sunlight*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c))/10.6;
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night)+disk,1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:To,depthTest:!0}));Y.renderOrder=4,o.add(Y);let z=194;const M=()=>(z=Math.imul(1664525,z)+1013904223>>>0)/4294967296,D=new lt,j=[];for(let J=0;J<5900;J++)j.push(M()*21-7.8,M()*8,M()*29-14.5);D.setAttribute("position",new Ke(j,3));const k=new _n(D,xe(y,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",$1.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:Y1}));o.add(k);const N=xe({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:it,colorWrite:!1}),I=xe(y,$+Gs),C=new E0(new ct(2,2),I);C.frustumCulled=!1,v.add(C);function E(J,n0){C.material=J,i.setRenderTarget(n0),i.render(v,h)}const K=xe({src:y.src},Ws),Z=xe({src:y.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),t0=xe({avg:s0(S.texture),old:s0(null),dt:s0(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),o0=xe(y,$1+Xs),l0=new wn,z0=new kn(Ge(0,1,0),-.009),e0=y.size.value,m0=new m1;for(const J of[X,P,I,K,Z,t0,N])m0.add(new E0(C.geometry,J));const g0=new m1;g0.add(new E0(C.geometry,o0)),i.setRenderTarget(n);const F0=i.compileAsync(m0,h);i.setRenderTarget(null);const W0=i.compileAsync(g0,h),h0=typeof t=="function"?await t():t,U0=ia(h0.events);y.roadLight.value=U0.data;const y0=ua(o,y,h0.events),O0=ma(h0),_0=fa(h0.labels,V);y.signCenter.value=_0.centers,y.signPanel.value=_0.panels,y.signPower.value=_0.watts,y.practical.value=O0.positions,y.power.value=O0.power,y.lampBounds.value=O0.bounds,y.lights.value=h0.lights.length;const ce=Pa(o,X),X0=Aa(o,X),pt=Ta(o,X);function S0(J){for(const n0 of[J.index,...Object.values(J.attributes)])n0.onUpload(function(){this.array=null})}function ye(J){var n0;return!r.capture&&((n0=J==null?void 0:J.image)!=null&&n0.data)&&(J.onUpdate=c0=>{c0.image.data=null}),J}const Qe=[];for(let[J,n0]of h0.draws??Mt(h0)){h0.draws&&S0(n0);let c0=new E0(n0,J==="glass"?P:X);c0.name=J,c0.frustumCulled=!!h0.draws,c0.renderOrder=J==="glass"?2:J==="out"?1:0,o.add(c0),Qe.push(c0)}h0.parts.length=0,g("mesh"),await b();const Vt=ka(o,y,xe,M,B);let le,ke=null;const zt=new pe;async function I1(J){let n0=performance.now();ke=new pe,o.add(ke),ke.add(zt),le=ya(J,r);for(let[c0,w0,C0,R0,B0=0,K0=0,p1=0]of h0.labels){performance.now()-n0>25&&(await b(),n0=performance.now());const u1=no(c0)?-1:c0.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(c0)?2.2:0,d1=xe({...y,luminous:s0(u1),print:s0(null)},$+`uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
   void main(){
    vec4 p=texture(print,tc); if(p.a<.025)discard;
    vec3 N=normalize(wn);vec3 l=probeGI(wp,N,shed)+.3183*sunlight*sunVisibility(wp,N)*max(0.,dot(N,sun));
    float beam=smoothstep(.824,.989,dot(front,normalize(wp-eye)));l+=lamp*beam*vec3(10.,11.,12.)/(.28+dot(wp-eye,wp-eye));
    l+=vec3(.16,.156,.141)/(1.+.23*distance(wp,eye));
    if(luminous<0.){
     // White printed strokes get a lower drive than saturated tubes so
     // their counters stay open. Do not brighten the black glass substrate.
     float peak=max(p.r,max(p.g,p.b)),low=min(p.r,min(p.g,p.b));
     float tube=smoothstep(.11,.64,peak-low)*(1.-smoothstep(.28,.64,low));
     vec3 phosphor=pow(p.rgb,vec3(2.68+.68*tube));
     float current=signDrive(origin)*mix(1.38-.34*night,3.61,tube);
     c=vec4(phosphor*(l*.16+current),p.a);
    }else c=vec4(pow(p.rgb,vec3(2.2))*(l+luminous*feeder(wp)*(1.-.32*shed)),p.a);
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let nt=new E0(new ct(C0,R0),d1);nt.position.set(...w0),nt.rotation.set(p1,B0,K0),nt.renderOrder=1,(w0[1]+R0*.5<7?zt:ke).add(nt),le.bind(nt,c0,w0[1]>3.2)}g("print"),await Ot()}let Et;function Ot(){return Et??(Et=N1())}async function N1(){const J=await m;if(m=null,J.error)throw J.error;const[n0,c0]=J;me(n0,c0),await fe,g("gpu"),await b()}function me(J,n0){for(const[c0,w0]of Object.entries({...J.uniforms,...n0}))y[c0].value=ye(w0.value);H.refine=J.refine,H.meta=J.meta}let Me=0,Je=r.capture?r.tier:0,Pt=!1,Fe=0,Ve=!1;const et=new Set;function o1(J){if(r.capture||!H.refine||et.has(J))return;et.add(J);const n0=V0;H.refine(J).then(c0=>{if(!c0||n0!==V0)return;const{prefix:w0,t:C0,meta:R0}=c0,B0=y[w0+"fcProbeVolume"];B0.value.dispose(),B0.value=ye(C0),y[w0+"fcProbeSize"].value.set(...R0.grid),y[w0+"fcProbeStep"].value=R0.step}).catch(c0=>{console.warn("Using compact lighting.",c0.message)})}function a1(){r.capture||!r.body||(r.tier&&o1(r.night>=.5?1:0),Je!==r.tier&&!Ve&&jt(r.tier).catch(J=>{J.name!=="AbortError"&&(console.warn("Keeping current materials.",J.message),r.tier=Je,Oe())}))}async function jt(J,n0=!1){const c0=++Me;Ve=!0;try{await s1(J,c0,V0,n0)}finally{c0===Me&&(Ve=!1)}}async function s1(J,n0,c0,w0){if(N0)throw Error("Restoring graphics");if(J===Je){!w0&&r.tier!==J&&(r.tier=J,Oe());return}const C0=()=>{if(c0!==V0||n0!==Me)throw new DOMException("Detail selection changed","AbortError")},R0=async K0=>{C0(),K0&&i.initTexture(ye(K0)),await b(),C0()},B0=J===0?await sn():await hn([512,1024,2048][J],R0,i);if(c0!==V0||n0!==Me){Object.values(B0).forEach(K0=>K0.value.dispose());return}for(const K0 of Object.keys(B0))y[K0].value.dispose(),y[K0].value=ye(B0[K0].value);Je=J,!w0&&r.tier!==J&&(r.tier=J,Oe())}const i0=da(),x0=Ko();let Ee=1,tt=!1;function Oe(J=!1){J!==!0&&(i0.reset(),Ee=1);const n0=Math.max(1,a.clientWidth),c0=Math.max(1,a.clientHeight),[w0,C0]=Yo(n0,c0,devicePixelRatio,r.tier,Ee,r.capture,r.adaptive);e0.set(w0,C0),e.aspect=n0/c0,e.fov=z1.radToDeg(2*Math.atan(1.196/Math.max(1.12,e.aspect))),e.updateProjectionMatrix(),(a.width!==w0||a.height!==C0)&&i.setSize(w0,C0,!1),n.setSize(w0,C0);const R0=[.33,.485,.705][r.tier],B0=r.capture?R0:[.32,.43,.54][r.tier];s.setSize(Math.ceil(w0*R0),Math.ceil(C0*R0)),x.setSize(Math.ceil(w0*B0),Math.ceil(C0*B0)),w.setSize(Math.ceil(w0/3),Math.ceil(C0/3));const K0=r.capture?4096:[2048,3072,4096][r.tier];c.setSize(K0,K0*.75),J?y.reflectOn.value=0:(R=!0,A=!0)}const L1=Za(o,X);ja(o,y);const r1=Cs(o,y,$,!!h0.draws&&!r.capture),ut=o.getObjectByName("Shift workers"),T1=Fa(ut,X),R1=ra(ut,X);function D1(){ut.visible=Vt.group.visible=!1;const J=tt?Ge(-45,6,36):Ge(7,4,0);u.position.copy(J).addScaledVector(q,40),u.lookAt(J),u.updateMatrixWorld(),O.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),y0.visible=k.visible=Y.visible=!1,ke&&(ke.visible=!1),o.overrideMaterial=N,Qe.forEach(n0=>n0.visible=n0.name!=="glass"),i.setRenderTarget(c),i.render(o,u),o.overrideMaterial=null,Qe.forEach(n0=>n0.visible=!0),y0.visible=k.visible=Y.visible=!0,ke&&(ke.visible=!0),R=!1,Vt.group.visible=!0}const St=new Mn,he=new Mn,i1=new re,At=Ge();function Ie(J,n0){var w0,C0;const c0=n0?he.setFromProjectionMatrix(F):St;y0.visible=!n0&&J.position.y>5.5,zt.visible=J.position.y<15||y.front.value.y<-.54||!((C0=(w0=r.body)==null?void 0:w0.bike)!=null&&C0.sky);for(const R0 of Qe){const B0=R0.geometry.boundingBox;R0.visible=!(n0&&(R0.name==="glass"||R0.name==="detail"))&&!(R0.name==="detail"&&B0&&J.position.y>16&&B0.max.y<5)&&(!h0.draws||!B0||(B0.max.x>-30||J.position.x<-17||B0.min.z<26||J.position.y>7)&&c0.intersectsBox(B0))}}const A0=Ge(),q0=Ge(),c1=new kn,ve=new Ze,qt=new Ze;function l1(){l0.copy(e),l0.position.y=-2*z0.constant-e.position.y,e.getWorldDirection(A0),A0.y*=-1,l0.up.set(0,1,0).applyQuaternion(e.quaternion),l0.up.y*=-1,l0.lookAt(q0.copy(l0.position).add(A0)),l0.updateMatrixWorld();const J=c1.copy(z0).applyMatrix4(l0.matrixWorldInverse);ve.set(J.normal.x,J.normal.y,J.normal.z,J.constant);const n0=l0.projectionMatrix.elements;qt.set((Math.sign(ve.x)+n0[8])/n0[0],(Math.sign(ve.y)+n0[9])/n0[5],-1,(1+n0[10])/n0[14]),ve.multiplyScalar(2/ve.dot(qt)),n0[2]=ve.x,n0[6]=ve.y,n0[10]=ve.z+1,n0[14]=ve.w,F.multiplyMatrices(l0.projectionMatrix,l0.matrixWorldInverse),y.mirror.value=null,y.reflectOn.value=0,k.visible=!1,Ie(l0,!0),i.setRenderTarget(s),i.render(o,l0),k.visible=!0,y.mirror.value=s.texture,y.reflectOn.value=1}let V0=0,N0=!1;h0.draws&&(a.addEventListener("webglcontextlost",J=>{J.preventDefault(),V0++,N0=!0,Me++,Ve=!1,clearTimeout(Fe)}),a.addEventListener("webglcontextrestored",async()=>{const J=V0;try{const[n0,c0,w0]=await Promise.all([xo(b,203909,!0),uo(!1),sn()]);if(J!==V0)return;n0.draws.forEach(([,C0],R0)=>{S0(C0),Qe[R0].geometry=C0}),r1.restore(),h0.draws=n0.draws,me(c0,w0),Je=Me=0,et.clear(),A=R=!0,N0=!1}catch(n0){if(J!==V0)return;console.error("Graphics recovery failed",n0);const c0=document.getElementById("fail");c0&&(c0.hidden=!1,c0.textContent="Graphics unavailable. Reload to reconnect.")}}));function ne(){if(!N0){Pt=!0,Me++,Ve=!1,clearTimeout(Fe),Je>0&&(Fe=setTimeout(()=>{Pt&&!N0&&jt(0,!0).catch(J=>{J.name!=="AbortError"&&console.warn("Could not park materials.",J.message)})},3e3)),y.mirror.value=null,y.reflectOn.value=0,le==null||le.trim(!0);for(const J of[n,s,c,x,w,S,U,T])J.dispose();A=R=!0}}function f1(J,n0,c0){var nt,U1,vn,gn,bn;if(N0)return;Pt&&(Pt=!1,clearTimeout(Fe),Me++,Ve=!1),L>=3&&a1();const w0=i0.step(r.pacingDt??n0,!r.capture&&!!r.adaptive);w0!==Ee&&(Ee=w0,Oe(!0));const C0=e.position.x<(tt?-22:-24)&&e.position.z>23;C0!==tt&&(tt=C0,R=!0);const R0=y.feed.value,B0=A?1:1-Math.exp(-n0*9);R0.x+=((((nt=c0.served)==null?void 0:nt.B)===!1?.035:1)-R0.x)*B0,R0.y+=((((U1=c0.served)==null?void 0:U1.C)===!1?.025:1)-R0.y)*B0,O0.update(e.position,c0,n0,A),U0.update((vn=r.body)==null?void 0:vn.bike),y.signCount.value=ke?_0.update(e.position,r.tier):0,L1(e.position),e.updateMatrixWorld(),e.getWorldDirection(y.front.value),W.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),A&&_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),y.night.value=r.night??0,y.supply.value=r.supply??1,le==null||le.begin(L,J,{state:c0,copies:r.copies,licensed:r.licensed,posted:r.posted,cargo:r.cargo,lease:r.lease,exportMW:r.exportMW,arrayMW:r.arrayMW,punk:r.punk,net:r.net,rack:y.supply.value,night:y.night.value,fab:r.fab||{},supply:y.supply.value},i,e),y.rain.value=r.rain||0,y.shower.value=+!!r.shower,Vt.update(),y.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-y.night.value)*(1-.83*(r.cloud||0))),y.rotor.value=x0.step(y.supply.value,n0),y.shutterMix.value=A?0:Zo(n0),y.time.value=y.t.value=J,y.heat.value=Math.max(0,(c0.temp-90)/60),y.shed.value+=((r.dark??c0.dark)-y.shed.value)*(A?1:1-Math.exp(-n0*2.4)),y.flicker.value=.981+.017*Math.sin(47*J)-.25*Math.pow(.5+.5*Math.sin(16.32*J),23)*y.shed.value,y.lamp.value=r.lamp&&!e.userData.monitor?1:0,y.wet.value=Math.min(1,r.wet*(1-.985*(r.summer||0))+y.rain.value),y.ev.value=r.ev+(e.userData.monitorEV||0)+.17*(r.summer||0),y.fog.value=r.fog+.71*y.rain.value,y.quality.value=r.tier,y.speed.value=r.motion??.5,y.focus.value=r.focus||6,y.edge.value=r.lens?1:0,y.splash.value=Math.max(0,1-Math.abs(J%23-8)*.5);const K0=r.sunset||0;Math.abs(q.y-(.41-K0*.115)/Math.hypot(.84,.41-K0*.115,.32))>.0018&&(q.set(-.84,.41-K0*.115,-.32).normalize(),R=!0),X0(J),pt(J,r),ce((gn=r.body)==null?void 0:gn.doors)&&(R=!0),R&&D1(),ut.visible=!0,St.setFromProjectionMatrix(i1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),T1(r.body,J,e,St.planes);const p1=r.reflect&&y.wet.value>.015&&e.position.y>=0&&e.position.y<5.6&&!(e.position.z>15&&e.position.y>3.2),u1=p1&&(A||!y.reflectOn.value||L%ao(r.tier)===0);r1(r.body??null,!!r.third||!!e.userData.monitor,J,y.night.value,r.capture?null:St.planes,u1?-z0.constant:null),R1((bn=r.body)==null?void 0:bn.daily);const d1=At.copy(e.position).addScaledVector(q,50).project(e);y.sunUV.value.set(.5+.5*d1.x,.5+.5*d1.y),y.flare.value=e.position.x<7.8&&y.front.value.dot(q)>.48?.087*y.sunlight.value.x/10.6:0,!r.reflect&&y.mirror.value&&(y.mirror.value=null,y.reflectOn.value=0,s.dispose()),u1?l1():p1||(y.reflectOn.value=0),Ie(e,!1),i.setRenderTarget(n),i.render(o,e),E(I,x),E(K,w),E(Z,S),t0.uniforms.old.value=U.texture,t0.uniforms.dt.value=A?12:n0,E(t0,T),y.meter.value=T.texture,[T,U]=[U,T],E(o0,null),le==null||le.trim(),_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),A=!1,L++}Oe(),i.setRenderTarget(n);const P0=i.compileAsync(o,e);i.setRenderTarget(null);const fe=Promise.all([P0,F0,W0]);return r.capture&&await Ot(),await b(),{cam:e,renderer:i,render:f1,resize:Oe,quality:jt,park:ne,get gi(){return H.meta},addDecals:I1,uniforms:y,resetMeter(){A=!0},triangles:Qe.reduce((J,n0)=>J+n0.geometry.index.count/3,0)}}export{n2 as engine,Ys as preload};
