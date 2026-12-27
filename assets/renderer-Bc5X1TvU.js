import{b as kt,r as $t,m as rn,a as vo,S as go,g as bo}from"./build-BRUOyPIj.js";import{an as E0,c7 as xo,g as w1,c8 as Ue,c9 as Ut,ca as te,bC as de,av as it,C as Ae,cb as xt,cc as wt,cd as Jt,V as j0,a as Ze,ce as Gn,cf as Ct,ak as we,bO as j1,cg as cn,S as ln,ch as pe,al as ct,ci as Ke,cj as _n,bs as Y1,ck as wo,cl as Ce,cm as e1,D as rt,cn as fn,M as re,bE as lt,co as S1,cp as Wn,cq as xn,am as Yt,cr as yo,a1 as Xn,cs as $n,c6 as M1,ct as ko,cu as Yn,cv as Mo,b_ as zo,cw as Zn,i as Po,U as Kn,a3 as pn,bw as jo,L as Qn,P as wn,cx as d1,bJ as yn,b as Z1,n as Jn,aE as So,m as eo,af as kn,F as Mn,ax as Ao,aD as Io,H as No,B as Lo}from"./geometry-CrFqxRCq.js";import{W as To}from"./webgl-Cjr0kbQ0.js";import{l as Ro,c as Do,i as zn,f as Uo,p as Co,t as Fo,a as U1,b as Vo,d as z1,e as Eo,s as K1,g as Oo,h as Pn,j as jn,k as qo,m as Bo,n as Ho,o as yt,r as Go,w as Sn,q as to,u as Xe,v as Y0,x as st,y as _o,z as Wo,A as Xo,B as $o,C as Yo,D as Zo}from"./index-DvT4Dy7K.js";import{t as Ko,c as Qo}from"./club-Bn--N-uW.js";import{r as An,a as Jo,s as ut}from"./rail-gmol4UVL.js";const{sin:L0,cos:H0,PI:ht}=Math,C1=ht*2,At=(...r)=>new j0(...r),In={jade:[12,"0b796f",.04],rim:[11,"dfb167",.53],soup:[10,"c27326"],chilli:[10,"aa3210"],brisket:[9,"895046"],marrow:[9,"d4966e"],basil:[7,"286525"],onion:[9,"b1d66b"],milk:[9,"fff0bd"],pork:[9,"9c492a"],shrimp:[9,"ed7243"],cuke:[12,"99cb51"],straw:[9,"13393c"],herb:[7,"369333"],tea:[10,"a44910"],ice:[10,"c8e4c7"],mug:[12,"168782"],chalk:[8,"ffe8c7"],crust:[8,"ea9638"],cut:[8,"ffe0a1"],coffee:[10,"3a1809"],vermilion:[7,"b1412a"],stitch:[7,"e2a35a"]},ea=[[0,-.055],[.044,-.055],[.045,-.048],[.059,-.043],[.082,-.026],[.099,.004],[.11,.044],[.114,.049],[.111,.053],[.106,.051],[.099,.028],[.08,-.016],[0,-.026]];function ta(r,t){const i=r*(.0026+.0157*t);return[-.232*t-.029*i,.09*t-.996*i,-.091*t+.089*i]}function na(r,t){const i=[];function m(a,c,f=1){i.push({name:a,mat:In[a]||$t[a],gain:f,g:c,o:{}})}function g(a,c,f,k,y,A,N,I=0,H=1){m(a,new Ue(1,14,9).scale(y,A,N).rotateZ(I).translate(c,f,k),H)}function b(a,c,f,k,y){m(a,new te(f,k,y,32).translate(0,c,0))}function l(a,c,f,k,y=k){const A=At(...c),N=At(...f),I=N.clone().sub(A),H=A.add(N).multiplyScalar(.5),U=new te(y,k,I.length(),8);U.applyQuaternion(new Jt().setFromUnitVectors(At(0,1,0),I.normalize())),m(a,U.translate(H.x,H.y,H.z))}function e(a,c,f,k=11){const y=new xt(c.map(A=>At(...A)));m(a,new wt(y,k,f,5))}function n(a,c,f,k){m(a,new Ut(f,k,6,36).rotateX(ht/2).translate(0,c,0))}const{form:h,id:v}=t,d=h==="broth",p=h==="bread",u=v==="bun"||v==="rieu";if(r==="bowl"){m("porcelain",new xo(ea.map(a=>new w1(...a)),40),1.32),n("jade",.039,.109,.0032),n("rim",.05,.112,.0021),n("jade",-.045,.052,.0035);for(let a=0;a<22;a++){const c=a*C1/22;for(const f of[-1,1]){const k=new Ue(1,6,4).scale(.004,.014,.0015);k.rotateZ(.5*f).rotateX(.31).translate(.0055*f,.016,.104).rotateY(c),m(a%3?"jade":"rim",k)}}if(b(d?u?"chilli":"soup":"milk",.024,.101,.096,.014),d)for(let a=0;a<19;a++){const c=[];for(let f=0;f<=10;f++){const k=.04+.017*L0(f*.85+a*.49),y=f*.57+a*.78;c.push([H0(y)*k+.011*H0(a),.032+.005*L0(f+a),L0(y)*k+.019*L0(a)])}e("milk",c,.002,24)}else{for(let a=0;a<80;a++){const c=a*2.399,f=.081*Math.sqrt(a/80);g(v==="xoi"&&a%3?"yellow":"milk",L0(c)*f,.034+.009*H0(f*14),f*H0(c),.009,.004,.005,L0(a))}v!=="xoi"&&(g("porcelain",.038,.046,-.014,.047,.009,.049),g("yellow",.04,.053,-.017,.02,.013,.019))}if(v==="pho"||v==="bun"){for(let a=0;a<5;a++){const c=a*.453-.36,f=a*2.71,k=(I,H,U)=>{const T=.0045*L0(I*190+f)+.0019*H0(U*307+f);return At(I,.038+.0015*a+H+T+U*.32,.064+U).applyAxisAngle(At(0,1,0),c-1.38)},y=new Ue(1,16,8).scale(.026,.0035,.013),A=y.attributes.position;for(let I=0;I<A.count;I++){const H=k(A.getX(I),A.getY(I),A.getZ(I));A.setXYZ(I,H.x,H.y,H.z)}y.computeVertexNormals(),m("brisket",y,.94+.09*(a%3));const N=[];for(let I=-6;I<=6;I++){const H=I/7;N.push(k(.026*H,.0013,.012*Math.sqrt(1-H*H)).toArray())}e("marrow",N,.00128,12)}for(let a=0;a<5;a++){const c=a*2.39;m("onion",new Ut(.0055,.00115,5,14).rotateX(1.31+.39*H0(c)).rotateZ(.19*L0(c)).translate(.04*H0(c),.041+.002*L0(c),.04*L0(c)))}for(let a=0;a<3;a++)m(a===1?"herb":"basil",new Ue(1,10,6).scale(.008,.0018,.02).rotateX(.54).translate(0,0,-.014).rotateY(a*.84-.78).translate(.04,.04,-.029))}else for(let a=0;a<6;a++){const c=a*.43-.28;g(v==="ca"?"cut":v==="rieu"?"shrimp":v==="meal"||v==="xoi"?"mustard":"pork",-.049*H0(c),.046,.06*L0(c),.02,.007,.015,a*.52,1.23)}for(let a=0;a<26;a++){const c=a*13.21,f=.053+.03*L0(a*4.33);g(a%7===0?"red":a%2?"cuke":"herb",f*H0(c),(d?.038:.054)+.004*L0(a*3.7),f*L0(c),.003,.002,a%3?.005:.011,a*1.76)}if(d)for(let a=0;a<9;a++){const c=a*.31;g("chilli",H0(c)*.082,.032,L0(c)*.082,.005,.001,.005)}}else if(r==="sticks"){const a=d?2:1;for(let c=0;c<a;c++){const f=d?2*c-1:0,k=I=>ta(f,I),y=k(0),A=k(.831),N=k(1);l(d?"cardboard":"metal",y,A,.0022,d?.0042:.006),l(d?"maroon":"brass",A,N,.0042,.0047),d&&l("rim",A,k(.867),.0046)}d||g("metal",-.004,-.003,0,.027,.004,.017,-.29)}else if(r==="mouthful"){if(d)for(let a=0;a<6;a++){const c=.0035*(a-2.5),f=a%2?1:-1,k=-.074-.012*a;e("milk",[[c,-.013,.011],[c,.002,.001],[c,-.009,-.008],[c+f*.005,-.033,-.004+a*.001],[c+.008*H0(a),k*.69,-.014+.003*a],[c+.012*L0(a*5),k,-.012+.004*a]],.00174,20)}else g("milk",0,.005,0,.017,.007,.013),g(v==="tam"?"pork":"yellow",0,.013,0,.009,.005,.007);g("herb",-.005,.007,.004,.004,.002,.008,.71)}else if(r==="cup"){b("mug",-.033,.044,.033,.087),n("rim",-.074,.032,.002),n("ivory",.009,.044,.0024);for(let a=0;a<26;a++){const c=a*C1/26;l("jade",[.033*L0(c),-.066,.033*H0(c)],[.044*L0(c),.009,.044*H0(c)],.0012)}n("metal",.075,.047,.002),m("jade",new te(.047,.044,.065,36,1,!0).translate(0,.042,0)),n("ivory",.02,.045,.0015);for(let a=0;a<4;a++){const c=a*ht/2;l("metal",[.043*L0(c),.01,.043*H0(c)],[.047*L0(c),.075,.047*H0(c)],.001)}e("straw",[[.003,-.01,.009],[.009,.121,.035],[.011,.162,.048],[.012,.191,.075]],.004)}else if(r==="liquid"){b(v==="lime"?"cuke":v,.035,.046,.043,.066),v==="coffee"&&n("cut",.063,.044,.002);for(let a=0;a<6;a++){const c=a*C1/6;m("ice",new de(.018,.017,.019).rotateZ(.51*a).rotateX(c).translate(.026*H0(c),.069,.026*L0(c)))}v==="lime"&&g("cuke",0,.074,-.03,.031,.004,.019,.55)}else if(r==="wrap"){if(p){g("crust",0,.014,-.109,.042,.027,.116,0,1.48),g("crust",0,-.023,-.107,.041,.018,.112,0,1.18),g("cut",0,-.011,-.108,.044,.007,.11);for(let f=0;f<5;f++){const k=-.021-.036*f;g("pork",.002,-.006,k,.044,.008,.021,.06*f),g("cuke",.017,.003,k,.028,.004,.024,-.18),g("shrimp",-.02,0,k,.023,.005,.019,.2),g("cut",.002,.037-.017*((f-2)/2)**2,k-.016,.029,.003,.006);for(const y of[-1,1])g("herb",y*.041,.004,k,.014,.004,.012,y*.53)}}else{g("milk",0,0,-.069,.027,.024,.075);for(let f=0;f<4;f++){const k=-.018-f*.029;g("shrimp",-.006,.012,k,.02,.013,.012),g("cuke",.016,-.006,k,.012,.015,.016),g("herb",.001,.001,k,.012,.023,.016)}}const a=p?.045:.029,c=p?.175:.116;m("paper",new te(a+.002,a-.002,p?.112:.072,22,1,!0).rotateX(ht/2).translate(0,0,-c),.79),g("chalk",0,0,p?-.231:-.152,a*.96,a*.95,.007,0,.83);for(const[f,k,y]of[[.77,.006,"jade"],[.84,.002,"jade"],[1.18,.014,"jade"],[1.26,.004,"rim"]])m(y,new te(a+.0029,a+.0025,k,23,1,!0).rotateX(ht/2).translate(0,0,-c*f));for(let f=0;f<4;f++)for(const k of[-1,1]){const y=k*.54+f*.098;g("maroon",a*L0(y),a*H0(y),-c,.003,.002,.012,-y)}}else if(r==="quilt"){const a=new it(1,1,48,44);m("maroon",a,1.52)}const s=kt({parts:i})[0][1],o=s.attributes.params;for(let a=0;a<o.count;a++)o.setX(a,-3);if(r==="quilt"){const a=s.attributes.tint;for(let c=0;c<o.count;c++){const f=c%49,k=Math.floor(c/49),y=k===0||k===3||f===2||f===46,N=k===2&&f%3===1?[7,"b2754b"]:y?In.vermilion:$t.maroon,I=1.48+.11*H0(f*ht/3)*H0(k*ht/3)+.09*L0(f*3.3+k*4.87),H=new Ae("#"+N[1]).multiplyScalar(I);a.setXYZ(c,H.r,H.g,H.b)}}for(const a of i)a.g.dispose();return s}function oa(r,t){if(r.userData.taken===t.taken)return;const{position:i}=r.attributes;if(!r.userData.tip){const g=r.userData.tip=[],b=t.form==="bread",l=b?.044:.028;for(let e=0;e<i.count;e++){const n=i.getZ(e),h=i.getX(e)/l,v=i.getY(e)/l,d=Wt((n+(b?.108:.077))/(b?.101:.071));if(d<=0)continue;const p=1-.23*Math.min(1,h*h+.43*v*v);g.push(e,n,d*p)}}const m=r.userData.tip;for(let g=0;g<m.length;g+=3)i.setZ(m[g],m[g+1]-m[g+2]*t.taken);i.needsUpdate=!0,r.computeVertexNormals(),r.userData.taken=t.taken}function aa(r,t,i){const{position:m}=r.attributes;for(let g=0;g<m.count;g++){const b=g%49/48,l=1-Math.floor(g/49)/44,e=-.51+b*1.17,n=-.983+l*(1.067+t)+.01*H0(22*b)-l*l*.093*Wt((-e-.1)*5),h=.017*L0(35*b-2*l)+.009*H0(21*b+11*l)+.007*L0(45*b+14*l),v=1-Wt((Math.abs(e-.015)-.124)*3.78),d=.077*Math.exp(-((n+.817)**2)*112),p=.121*Math.exp(-((n+.406+.16*e)**2)*36),u=.034*Wt((l-.89)*14),s=.034*Math.sin(2.75*i)*Math.max(0,n),a=-.071-.055*Wt((-n-.35)*2.2)+v*(.289+p+d+s)+h+u-1.62*Math.max(0,-n-.934,-e-.416);m.setXYZ(g,e,a,n)}m.needsUpdate=!0,r.computeVertexNormals()}const Wt=r=>Math.max(0,Math.min(1,r))**2*(3-2*Math.max(0,Math.min(1,r)));function sa(r,t){const i=new Map;let m;return function(b){if(m!==b){for(const l of i.values())r.remove(l),l.geometry.dispose();i.clear(),m=b}if(b)for(const[l,e]of Object.entries(b.tools)){let n=i.get(l);n||(n=new E0(na(l,b),t),n.name="Lan · "+l,n.matrixAutoUpdate=!1,n.frustumCulled=!1,r.add(n),i.set(l,n)),l==="quilt"&&aa(n.geometry,b.pull,b.t),l==="wrap"&&oa(n.geometry,b),n.visible=l!=="mouthful"||b.swallow<.999,n.matrix.copy(e),n.matrixWorldNeedsUpdate=!0}}}function ra(r){const t=r.filter(n=>n[0]==="skyLamp").map(([,n,h,v,d])=>new Ze(n,h,v,d)),i=Array.from({length:10},()=>new Ze),m=new Float32Array(i.length),{sin:g,cos:b}=Math;function l(n,h,v,d,p,u,s){if(s>=m[h-1])return;let o=h-1;for(;o>n&&s<m[o-1];)i[o].copy(i[o-1]),m[o]=m[o-1],o--;m[o]=s,i[o].set(v,d,p,u)}function e(n){if(!(n!=null&&n.sky)||n.y<10){if(i[0].w!==0)for(const p of i)p.set(0,0,0,0);return}m.fill(1/0);const h=-g(n.yaw),v=-b(n.yaw);for(const p of t){const u=p.x-n.x-4*h,s=p.z-n.z-4*v;l(0,4,p.x,p.y,p.z,p.w,u*u+s*s)}const d=n.pedal?.86:.59;i[4].set(n.x+h*d,n.y+(n.pedal?.765:.986),n.z+v*d,10+n.yaw+n.bar),m[4]=0;for(const p of n.traffic){if(!p.visible)continue;const u=p.x-n.x,s=p.z-n.z,o=u*h+s*v;if(o<-6)continue;const a=p.yaw+p.bar;l(5,10,p.x-.645*g(a),p.y+.94,p.z-.645*b(a),(p.electric?10:-10)+a,u*u+s*s+Math.max(0,-o)*16)}for(let p=0;p<i.length;p++)m[p]===1/0&&i[p].set(0,0,0,0)}return{data:i,update:e}}const ia={danco:[.13,.67,1],repo:[.13,.76,1],power:[1,.43,.21],online:[.13,.4,1],mach:[.18,1,.27],net:[1,.072,.032],im:[.04,.99,.92],pulse:[.027,.45,1],os:[.095,.47,1],ride:[.042,.95,.86],maze:[1,.51,.104],fab:[1,.39,.16]},ca=r=>r>=288?4:0,no=r=>r==="nine-court"?"maze":r.startsWith("ident-")?r.slice(6):null;function la(r,t=4){const i=[],m=new Float32Array(t*4),g=new Float32Array(t*4),b=new Float32Array(t*4);for(const[h,v,d,p,u=0]of r){const s=ia[no(h)];if(!s||!(d>0&&p>0))continue;const[o,a,c]=v,f=Math.sin(u),k=Math.cos(u),y=i.find(I=>!I.both&&I.rgb===s&&I.w===d&&I.h===p&&I.nx*f+I.nz*k<-.999&&Math.hypot(I.x-o,I.y-a,I.z-c)<.24);if(y){y.both=!0,y.x=.5*(o+y.x),y.y=.5*(a+y.y),y.z=.5*(c+y.z);continue}const A=Math.min(8.5,3.05*d*p),N=Math.min(6.4,2.05+1.6*Math.sqrt(d*p));i.push({x:o,y:a,z:c,w:d,h:p,nx:f,nz:k,rgb:s,power:A,invReach:1/(N*N),both:!1})}const l=new Int32Array(t+1),e=new Float64Array(t+1);function n(h,v){if(!t)return 0;const d=v===0?Math.min(3,t):t;e.fill(196);for(let s=0;s<i.length;s++){const o=i[s],a=(o.x-h.x)**2+(o.y-h.y)**2+(o.z-h.z)**2;if(a>=e[d])continue;let c=d;for(;c&&e[c-1]>a;)e[c]=e[c-1],l[c]=l[c-1],c--;e[c]=a,l[c]=s}let p=0;const u=Math.sqrt(e[d]);for(;p<d&&e[p]<e[d];p++){const s=i[l[p]],o=p*4,a=Math.min(1,(u-Math.sqrt(e[p]))/1.9),c=s.power*a*a*(3-2*a);m[o]=s.x,m[o+1]=s.y,m[o+2]=s.z,m[o+3]=s.invReach,g[o]=s.nx,g[o+1]=s.nz,g[o+2]=(s.both?-.5:.5)*s.w,g[o+3]=.5*s.h,b[o]=s.rgb[0]*c,b[o+1]=s.rgb[1]*c,b[o+2]=s.rgb[2]*c,b[o+3]=.13+.305*s.w*s.h}return p}return{centers:m,panels:g,watts:b,update:n}}function fa(){if(typeof document>"u")return null;const r=document.createElement("canvas");r.width=512,r.height=1536;const t=r.getContext("2d"),i=["CHỢ ĐÊM","SỬA MÁY","TRẠM PIN","NHÀ TRỌ","ĐIỆN LẠNH","CHÍN TẦNG","BÚN BÒ","IN NHANH","DANCO  X","VẬN TẢI","KHO MÁY","TẦNG SỐ"];for(const[g,b]of i.entries())t.save(),t.translate(0,g*128),t.fillStyle=["#320f10","#042025","#041824","#211010"][g%4],t.fillRect(0,0,512,128),t.strokeStyle=t.fillStyle=["#ff6048","#89f2e6","#b9e0ee","#ffbf5c"][g%4],t.lineWidth=4,t.strokeRect(5,6,502,116),t.font="800 76px Arial",t.textAlign="center",t.fillText(b,256,92,458),t.restore();const m=new cn(r);return m.anisotropy=4,m.colorSpace=ln,m}function pa(r,t,i){const m=[],g=[];let b=47178;const l=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,e=(o,a,c,f,k,y,A,N=l())=>{m.push(o,a,c,N),g.push(f,k,y,A)};function n(o,a,c,f,k){const y=l();e(o,a+.17,c,f+.14,.34,k+.14,1,y),e(o+f*.24,a+.94,c-.48,f*.31,1.56,k*.44,1,y);for(let A=0;A<2;A++)e(o-f*.28,a+.83,c+.59-A*1.42,1.06,1.21,1.07,2),e(o-f*.28,a+1.45,c+.59-A*1.42,1.12,.087,1.13,1,y);if(y>.31){const A=o+f*.3,N=c-.8,I=2+4.3*y;e(A,a+I*.5+1.68,N,.089,I,.089,1),e(A+.06,a+I+1.42,N,1.53,.132,.11,1),e(A,a+I+1.75,N,.149,.21,.151,3,y)}y>.45&&(e(o,a+.668,c+k*.46,f*.76,.83,.39,4,y),e(o,a+.668,c-k*.46,f*.79,.83,.39,4,y))}function h(o,a,c,f){n(o,a,c,6.85,6.34);const k=f>=40,y=k?o>0?-1:1:c>0?-1:1,A=k?3.43:3.165,N=l();function I(U,T,L,O,W,_,B=1,X=N){const F=(A+L)*y;k?e(o+F,T,c-U*y,_,W,O,B,X):e(o+U*y,T,c+F,O,W,_,B,X)}e(o,a*.5,c,6.91,a,6.38,6,N);for(const U of[-1,1])I(2.98*U,a*.5,.32,.14,a,.15,2),I(3.04*U,a*.5,.18,.29,a,.34);const H=Math.min(7,Math.floor((a-.45)/2.781));for(let U=0;U<H;U++){const T=a-.91-U*2.781,L=l();if(I(0,T,.24,5.99,1.64,.22,7,L),I(0,T+.86,.39,6.1,.137,.82,1),L>.33){I(0,T-.57,.86,5.96,.116,.67,1),I(0,T-.13,1.14,5.91,.82,.035,8,L),I(0,T+.294,1.14,5.91,.057,.066);for(let O=-1;O<=1;O++)I(2.91*O,T-.13,1.14,.059,.87,.062);L>.61&&I(1.67,T-.18,1.18,1.25,.74,.08,4)}L<.48&&I(L<.25?1.67:-1.86,T+.23,.62,1.07,.61,.534,9,L),L>.69&&U>0&&I(-.94,T+.73,.75,3.59,.25,1.29,10,L)}if(f%4===1||f%7===2){const U=a<=24||N>.61,T=U?a+1.32:a-3.72,L=U?.3:1.43;for(const O of[-2.13,2.13])I(O,T-.35,L,.115,2.46,.17,1);I(0,T,L+.18,5.62,1.405,.24,11,((f*5+3)%12+.5)/12)}}let v=0;for(const[o,a,c,f]of i)o==="rimRoof"&&h(a,c,f,v++);function d(o,a,c,f,k,y=!1){const A=l(),N=k>39;if(e(o,k*.5-3,a,c,k+6,f,0,A),N||y){if(e(o+c*.37,k*.51,a,c*.35,k*1.05,f*.49,1,A),e(o,k+1.8,a,c*.86,3.96,f*.81,0,A),e(o,k+3.9,a,c*.9,.23,f*.84,A>.52?5:1,A),A>.46)for(const I of[-1,1])e(o+I*c*.415,k*.51,a-f*.505,.34,k*1.021,.39,1,A),e(o+I*c*.44,k*.51,a+f*.505,.39,k*1.021,.39,1,A);if(y){for(let I=0;I<3;I++){const H=.68-I*.16;e(o,k+7+I*5.99,a,c*H,6,f*H,0,A),e(o,k+10+I*5.99,a,c*H+.24,.25,f*H+.24,5,A)}e(o,k+27,a,.32,10,.32,1,A),e(o,k+32.3,a,.37,.46,.37,3,A)}else n(o,k+4,a,c*.78,f*.74)}else n(o,k,a,c,f)}for(let o=-10;o<=12;o++)for(let a=-10;a<=10;a++){const c=10.65*o+1.6*(l()-.5),f=10.65*a+1.7*(l()-.5);if(c>-81&&c<89&&f>-59&&f<60)continue;const k=Math.max(Math.abs(c-6)*.77,Math.abs(f)),y=k>79,A=y&&(o===2&&a===8||o===-10&&a===1||o===-1&&a===-9||o===9&&a===-8);if(!A&&y&&l()<.49)continue;const N=A?65:Math.floor((y?13:4)+(y?10:11)*l()**1.5)*2.81;d(c,f,6.2+3.7*l(),6.7+3.3*l(),N,A)}const p=new Gn().copy(new de);p.setAttribute("block",new Ct(new Float32Array(m),4)),p.setAttribute("span",new Ct(new Float32Array(g),4)),p.instanceCount=m.length/4;const u=new we({glslVersion:j1,uniforms:{...t,roofPrint:{value:fa()}},vertexShader:`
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
   }`}),s=new E0(p,u);return s.name="Saigon · Distant wards",s.frustumCulled=!1,s.renderOrder=2,r.add(s),s}const Nn=[1,.86,.73];function ua(){let r=0,t=0,i=0,m=0,g=0,b=.6,l=9,e=0;function n(h){t=i=m=g=0,b=h}return{reset(){r=0,l=9,e=0,n(.6)},step(h,v){return v?(!(h>0)||h>.12||(e=Math.max(0,e-h),b>0?b-=h:(t+=h,g++,i+=h>.024,m+=h<.019,t>=1.15&&g>=18&&(i>g*.08&&i>=3&&r<2?(e>0&&(l=Math.min(36,l*1.5)),r++,e=0,n(1.35)):r&&m>g*.97&&t>=l?(r--,e=5,n(2)):(m<=g*.97||!r)&&n(0)))),Nn[r]):(this.reset(),1)}}}const m1=96,qt=4,h1=Math.sqrt(54)+.001;function da({lights:r,events:t}){if(r.length>m1)throw Error("Practical light budget exceeded");const i=new Float32Array(4*m1),m=new Float32Array(3*m1),g=new Float32Array(4*m1/qt),b=r.slice(),l=Uint8Array.from(r,(f,k)=>k),e=new Uint8Array(r.length);function n(f,k,y=0,A=1){i[4*f]=k[0],i[4*f+1]=k[1],i[4*f+2]=k[2],i[4*f+3]=k[6],m[3*f]=(k[3]+y*.86)*A,m[3*f+1]=k[4]*(1-y*.89)*A,m[3*f+2]=k[5]*(1-y*.98)*A}function h(f,k){let y=1/0,A=-1/0,N=1/0,I=-1/0;for(let T=f;T<k;T++){const[L,,O]=b[l[T]];y=Math.min(L,y),A=Math.max(L,A),N=Math.min(O,N),I=Math.max(O,I)}if(k-f<=qt){const T=f/qt*4;g[T]=y-h1,g[T+1]=N-h1,g[T+2]=A+h1,g[T+3]=I+h1;for(let L=f;L<k;L++){const O=l[L];e[O]=L,n(L,b[O])}return}const H=A-y>I-N?0:2;l.subarray(f,k).sort((T,L)=>b[T][H]-b[L][H]||T-L);const U=f+qt*Math.ceil((k-f)/(2*qt));h(f,U),h(U,k)}const v=t.filter(f=>f[0]==="courtLight").map(f=>f.slice(1)),d=t.filter(f=>f[0]==="careLight").map(f=>f.slice(1)),p=r.map((f,k)=>f[0]>30?k:-1).filter(f=>f>=0),u=p.slice(v.length).sort((f,k)=>r[k][0]-r[f][0]);if(p.length<v.length+d.length)throw Error("Missing replacement light slots");let s=1,o=!1,a=!1;h(0,r.length);function c({x:f,z:k},y,A,N){const I=f<1&&k>19,H=Math.max(0,Math.min(1,(24-f)/5,(f+2)/6,(k+14)/6,(20-k)/6)),U=H>0;(I!==o||U!==a)&&(o=I,a=U,v.forEach((T,L)=>{b[p[L]]=I?T:r[p[L]]}),d.forEach((T,L)=>{b[u[L]]=U?T:r[u[L]]}),h(0,r.length)),s+=((y.voice===!1?0:1)-s)*(N?1:1-Math.exp(-A*9)),U&&d.forEach((T,L)=>n(e[u[L]],T,L===1?1-s:0,H))}return{positions:i,power:m,bounds:g,update:c}}const ma=new Set(["mural","roster","posters","card","tag","oil","bank","brass","tap","care","h3","rescue","tagging","market-iced","market-phin"]),ha=(r,t)=>"./prints/"+r+"-"+t+".webp";function va(r){const t=document.createElement("canvas");t.width=640,t.height=252;const i=t.getContext("2d");let m;function g(b,{state:l}={}){var a;const e=r.startsWith("run-copper"),n=r==="run-spur"||r==="run-back",h=l!=null&&l.relays?Ro(l):"house",v=r.slice(-1),d=n||(e?(a=l==null?void 0:l.relays)==null?void 0:a.has(v):!!h),p=n?"NHÀ TRỰC":e?"H-3   /   "+v:"H-3   ·   "+Do[h].toUpperCase(),u=n?"BANK  1    /    CONTROL":e?d?"ĐÃ NỐI   /   LINKED":"NỐI DÂY   /   RESET":l!=null&&l.answered?"MẸ NGHE RỒI":d?"ĐÃ NỐI    /    VOICE":"MẤT TÍN HIỆU";if(m===p+u)return!1;m=p+u;const s=d?"#72ffe5":"#ff965b";i.fillStyle="#071c21",i.fillRect(0,0,640,252),i.lineWidth=6,i.strokeStyle=s,i.strokeRect(10,10,620,232);function o(c,f,k,y,A,N){i.fillStyle=A,i.font="bold "+k+"px Arial",i.textAlign="center",i.fillText(y,c,f,N)}return n&&o(100,167,122,r==="run-back"?"→":"←",s,136),o(n?390:320,125,n?83:76,p,"#f5f4d9",n?432:562),o(n?390:320,201,44,u,s,n?425:558),!0}return g(),{canvas:t,update:g}}const{sin:v0,cos:Q0,PI:y1,abs:Bt,floor:je}=Math,ze=y1*2,ot=r=>Math.min(1,Math.max(0,Number.isFinite(r)?r:0)),It=r=>String(je(r)).padStart(2,"0"),Pe="#08151c",d0="#8af4cf",Ne="#65caff",ie="#fa537d",b0="#ffc266",p0="#f3ebd6",$0="#87abb1",F1=["laser","mill","print","repair","matter"],ga=["GASKET 014","ROTOR 293","IMPELLER","LOOP 08","BATCH 42"];function ba(r){if(/^run-(spur|back|voice|copper[ABC])$/.test(r))return va(r);const t=/^run-([0-9]|1[0-5])$/.exec(r),i=r.startsWith("link-neon-m"),m=r==="club-screenOS",g=r==="club-screenFlow",b=m?zn("ident-os",228):i?zn("ident-net",145):null,l=r.startsWith("fab-")?F1.indexOf(r.slice(4)):-1;if(!i&&!t&&!m&&!g&&l<0)return null;const e=t?Number(t[1]):-1,n=document.createElement("canvas"),h=n.getContext("2d",{alpha:!1}),v=640,d=l>=0?400:g?698:m?364:350;n.width=m?960:v,n.height=m?546:d,h.scale(n.width/v,n.height/d);const p="ui-monospace,Menlo,Consolas,monospace",u="Arial, sans-serif",s=(x,C,z,w,P)=>{h.fillStyle=x,h.fillRect(C,z,w,P)};function o(x,C,z,w,P=15,j=640,S="left",D=p){h.font="bold "+P+"px "+D,h.fillStyle=x,h.textAlign=S,h.fillText(C,z,w,j)}function a(x,C,z,w,P=0){h.beginPath(),h.arc(C,z,w,0,ze),P?(h.strokeStyle=x,h.lineWidth=P,h.stroke()):(h.fillStyle=x,h.fill())}function c(x,C,z=0){h.beginPath();for(const[w,P]of C)h.lineTo(w,P);z?(h.lineWidth=z,h.strokeStyle=x,h.stroke()):(h.fillStyle=x,h.fill())}const f=(x,C,z,w)=>c(x,Array.from({length:z+1},(P,j)=>w(j/z,j)),C),k=(x,C,z,w,P,j,S)=>f(x,2,48,D=>[C+w*Q0(j+(S-j)*D),z+P*v0(j+(S-j)*D)]);function y(x,C,z,w){const P=h.createLinearGradient(0,z,0,z+w);P.addColorStop(0,x),P.addColorStop(1,C),s(P,0,z,v,w)}function A(x,C,z,w,P=23){for(let j=0;j<z;j+=P)s("#d1ffff19",x+j,C,1,w);for(let j=0;j<w;j+=P)s("#d1ffff19",x,C+j,z,1)}function N(x,C,z,w,P,j=7){s("#97b9cc36",C,z,w,j),s(x,C,z,w*ot(P),j)}function I(x,C,z="MÁY  "+It(9+e%8)){s("#14232c",0,0,v,38),s(C,0,37,v,2),c(C,[[13,19],[24,8],[35,19],[24,30]]),c(Pe,[[20,19],[24,15],[28,19],[24,23]]),o(p0,x,46,26,18,381),o(C,z,622,25,15,186,"right")}function H(x,C,z,w,P,j,S){f(x,2.3,82,D=>[C+D*w,z+P*(1-ot(S*(.75+.13*v0(15*D+j)+.1*Q0(33*D+j)+.11*v0(57*D+2*j))))])}function U(x,C){const z=je(131+8*Q0(x*.71)+5*v0(x*1.76));if(C){I("BẾN ĐUA    /    VÒNG 03",b0,"TÂN PHÚ TRUNG"),o(b0,"01",24,125,70),o(p0,"LỤC BÌNH",120,98,28,180,"left",u),o($0,"CỰ LY   1.8 km",122,127,16);for(let j=0;j<4;j++){const S=180+j*41;o($0,It(j+2),24,S,20),o(p0,["HỒNG","MÈO MƯA","QUÂN","BẮC"][j],73,S,19),o(b0,"+"+(1.2+j*2.8+.28*v0(x+j)).toFixed(2),243,S,18),s("#29515a",22,S+9,268,1)}const P=j=>[463+106*v0(ze*j)+26*v0(3*ze*j+.31),173+93*Q0(ze*j)+31*v0(ze*2*j)];f("#274358",18,86,P),f(Ne,2,86,P);for(let j=4;j>=0;j--)a(j?ie:b0,...P((x*.043-j*.048)%1),j?5:9);o(b0,z+"  km/h",465,328,25,190,"center");return}y("#2a175a","#ff9165",0,174),a("#ffe384",345,131,86);for(let P=0;P<13;P++)s("#f05d68",254,76+P*8,184,1+P*.22);for(let P=0;P<49;P++){const j=12+Bt(v0(P*1.57+.2)*v0(P*23))*117*Math.min(1,Bt(P-25)/17);s("#271333",P*13,174-j,14,j),s("#784894",P*13,177-j,2,j);for(let S=0;S<j/9-1;S++)s(S%4?b0:ie,4+13*P,172-j+S*9,4,2)}y("#8f3363","#180f3e",173,179);for(let P=-12;P<=12;P++)c("#e68eff68",[[320+P*9,174],[320+P*78,350]],1);for(let P=0;P<13;P++){const j=(P+x*4)%13/13;s("#f5749d",0,174+176*j*j,640,1+j);for(const S of[-1,1])s(Ne,320+S*(21+290*j*j),172+176*j*j,3+8*j,1+4*j)}const w=315+107*v0(x*.68);for(let P of[-1,1])c("#71eff4aa",[[w+22*P,271],[w+77*P,350],[w+159*P,350]]),c(Pe,[[w,208],[w+53*P,277],[w+43*P,302],[w,309]]),c(ie,[[w,218],[w+48*P,275],[w+26*P,279]]),s(b0,w+(P<0?-42:18),284,24,7);o(p0,"BẾN ĐUA",18,41,28,206,"left",u),o(p0,"01 / 05",621,41,24,185,"right"),o(p0,z+" km/h",618,328,24,195,"right")}function T(x,C){if(C){I("CORTEX    /    VOICE",d0,"NHÀ    •    H-3"),A(20,64,600,181);for(let z=0;z<130;z++){const w=z/130,j=5+(.12+.48*v0(10*w)**2+.37*Q0(w*21)**2)*(18+59*Bt(v0(z*73.34+x*3)));s(w<x*.15%1?d0:"#428285",22+4.57*z,151-j,2.91,j*2)}s(b0,22+594*(x*.15%1),55,2,196),o(p0,"“Mẹ ơi, con đây.”",22,302,34,422,"left",u),o(b0,"00:0"+je(x%6.667),614,302,21,113,"right")}else{I("HẺM   /   CORTEX     •   mai.h3",Ne);const z=["# Gửi giọng con về nhà","voice = listen(H3)","when shed(C)",'  relay("Mẹ ơi, con đây.", H3)',"  keep(CARE)","end","","voice.preview()"],w=je(x*11)%106;s("#122630",0,39,56,284),z.forEach((P,j)=>{const S=76+30*j;o("#567179",It(j+1),14,S,16),o([$0,Ne,ie,b0,d0,ie,$0,p0][j],j===7?P.slice(0,w):P,77,S,19,483)}),s(d0,77+Math.min(w,z[7].length)*11.5,268,9,19),s("#18506a",0,319,640,31),o(p0,"LOCAL   /   H-3      UTF-8    •    8 LINES",17,341,15)}}function L(x,C){const z=[ie,b0,d0,Ne,"#aa99ff","#f789ac"];I("TẦNG SỐ    /    "+(C?"MIX":"TRACKS"),ie,"128 BPM    •    4/4");for(let w=0;w<(C?12:6);w++){const P=z[w%6],j=x*128/60,S=.5+.5*Q0((j+w*.23)*ze/(1+w%4));if(C){const D=23+w*50;for(let R=0;R<19;R++)s(R<S*9+6?R>12?ie:P:"#183742",D,231-R*9,36,6);a("#224757",D+17,271,18),c(p0,[[D+17,271],[D+17+14*v0(w),271-14*Q0(w)]],3),o(P,It(w+1),D+17,321,18,34,"center")}else{const D=65+w*43;s("#162737",13,D,613,39),s(P,13,D,5,39),o(P,["KICK","SNARE","CLAP","BASS","ĐÀN","RAIN"][w],29,D+25,15);for(let R=0;R<16;R++){const G=108+32*R,E=(R+2*w)%(w<3?4:3)===0||w>3&&R%7===1;if(s(E?P:"#2b3e54",G,D+4,29,30),E)for(let Z=0;Z<8;Z++){const K=1+11*Bt(v0(Z*34+w));s("#132133a0",G+Z*3+3,D+19-K,2,K*2)}}s(p0,108+32*(j%16),D-2,3,43)}}}function O(x,C,z){if(C){I("MẠNG XÓM    /    HẺM 12",b0,"4   ONLINE");const S=[["TÂN","Lan ơi, ăn cơm chưa?"],["LAN","Chưa. Còn một ca nữa."],["TÂN","Anh để phần dưới tiệm."],["LAN","Cảm ơn anh."]];for(const[D,[R,G]]of S.entries()){const E=D%2?215:23,Z=57+D*60,K=D%2?b0:d0;s(D%2?"#3d3232":"#14393a",E,Z,405,52),a(K,E+24,Z+26,13),o(K,R,E+48,Z+33,15),o(p0,G,E+102,Z+32,19,283,"left",u)}o($0,"TÂN",24,332);for(let D=0;D<3;D++)a(d0,91+D*15,326-3*v0(x*4-D),4);return}const w=z>.5;y(w?"#231853":"#226db2",w?"#ee8587":"#ffe7a3",0,197),a(w?"#ffeeca":"#ffdc69",451,94,42),w&&a("#493065",435,85,36);for(let S=0;S<3;S++){const D=je((S*257+x*(6+S))%831)-167,R=64+S*28;s("#ffe1c6ae",D,R,151,12),s("#ffe1c6ae",D+26,R-12,79,12)}for(let S=0;S<3;S++)for(let D=0;D<80;D++){const R=129+24*S+8*je(3*v0(D*.15+S)+Q0(D*.71));s(["#616594","#325678","#123d4e"][S],D*8,R,8,205-R)}y("#427f90","#0c263d",192,158);for(let S=0;S<79;S++)s(S%4?"#71c4b6":"#f9b57d",je((S*393+x*9)%640),197+S*43%151,7+S%27,3);const P=208+je(53*v0(.35*x)),j=229+je(3*v0(2*x));for(const S of[-1,1])for(let D=0;D<3;D++)s("#50262f",P+S*(72-D*7)-(S<0?0:72),j+D*6,73-D*7,6);s("#be5132",P-13,j-34,24,34),s("#ee9361",P-7,j-47,16,14),c("#ffdf95",[[P-25,j-44],[P,j-67],[P+26,j-44]]),c(Pe,[[P+6,j-16],[P+93,j-84],[P+126,j-79]],4),c(p0,[[P+126,j-79],[P+141,j+16]],1),a(ie,P+141,j+16,5),o(p0,"BẾN VẮNG",22,36,23),o(p0,"03   /   12",614,36,18,170,"right")}function W(x,C,z,w){if(C){I("TẢI GPU    /    RACK 02",Ne,"TÂN PHÚ TRUNG"),o(p0,"GPU",23,77,18);for(let P=0;P<8;P++){const j=107+P*29,S=ot(z*(1+.037*v0(x+P)));o(d0,It(P+1),23,j,17),N(P<6?d0:b0,63,j-13,162,S,13),o(p0,Math.round(100*S)+"%",288,j,17,56,"right")}A(329,73,281,182),H(Ne,329,72,281,180,x,w),H(b0,329,72,281,180,x+2,z*.73),o(p0,Math.round(z*100)+"%",333,307,41),o(Ne,"LOAD",606,303,22,115,"right")}else{I("MẠNG XÓM   /   MESH",d0,"H-3   ↔   CÁT LÁI");for(let S=-9;S<33;S++)c("#142c35",[[0,64+S*26],[640,S*26-240]],5),c("#1c3339",[[S*32,39],[193+S*32,350]],3);const P=S=>[S*640,192+83*v0(S*6.1+1)+21*Q0(S*9)];f("#357499",49,61,P),f("#18516d",46,61,P);const j=[[64,139],[161,224],[246,158],[331,182],[393,97],[475,209],[569,269]];c(Pe,j,10),c(d0,j,4);for(let S=0;S<6;S++){const D=j[S],R=j[S+1],G=(x*.65+S*.27)%1;a(p0,D[0]+(R[0]-D[0])*G,D[1]+(R[1]-D[1])*G,4)}for(const[S,[D,R]]of j.entries())a(Pe,D,R,13),a(S%2?b0:d0,D,R,7),o(p0,["H-3","TRẠM 1","PV","NET","CẦU","BẾN 2","CÁT LÁI"][S],D,R-20,16,90,"center");s(Pe,22,299,234,37),o(d0,"7 NODES   •   MESH",33,325,17)}}function _(x,C,z){if(I("XƯỞNG MỞ    /    "+(C?"JOBS":"CAD   293"),b0),C)for(const[w,P]of F1.entries()){const j=ot(z[P]),S=83+w*54;o($0,It(w+1),20,S,18),o(p0,ga[w],69,S,19,174),N(j===1?d0:b0,246,S-12,240,j,13),o(j?d0:$0,j?Math.round(j*100)+"%":"WAIT",609,S,18,101,"right")}else{A(8,41,640,320);for(let w=0;w<13;w++){const P=226-w*7,j=x*.32+w*.028;f(w===12?p0:w%4?"#367784":Ne,1.8,88,(S,D)=>{const R=D%8<4?122:148;return[281+Q0(j+ze*S)*R,P+v0(j+ze*S)*R*.51]}),k(w===12?p0:b0,281,P-17,51,27,0,ze)}o(b0,"ROTOR",479,103,27),o($0,"11 FINS",482,135,17),o(p0,"Ø 458",482,167,19),c(b0,[[399,146],[430,182],[476,182]],2),o($0,"ISO    /    Z+",24,328,16)}}function B(x,C){if(I("TUTOR    /    "+(C?"PHẢN HỒI":"HÌNH HỌC"),C?d0:b0),C){const z=[[106,138],[316,138],[525,138]];c($0,[[525,138],[525,263],[106,263],[106,138],[525,138]],4);for(let w=0;w<3;w++){const P=(x*.18+w/3)%1,j=106+Math.min(419,Math.max(0,Math.min(P*1088,1088-P*1088-125))),S=138+Math.min(125,Math.max(0,Math.min(P*1088-419,1088-P*1088)));a(b0,j,S,7)}for(const[w,[P,j]]of z.entries())a(Pe,P,j,58),a(d0,P,j,55,3),o(p0,["SENSE","COMPARE","ACT"][w],P,j+7,18,94,"center");o(d0,"WIENER   /   CYBERNETICS    •    1948",320,322,18,554,"center")}else{y("#502c58","#c86254",39,312),a("#ffb467",336,188,120);const z=156+v0(2*x)*42;c("#d6765d",[[282,197],[405,z-23],[343,225]]),c("#fff2d0",[[117,115],[248,178],[369,227],[447,175],[315,276]]),c("#733859",[[246,179],[303,146],[365,226]]),c("#fff1c1",[[243,191],[248,103],[299,187]]),c("#ead5ae",[[243,191],[247,92],[208,137],[244,126]]),c(p0,[[301,221],[516,z-41],[419,z+57],[359,246]]),c("#eeb591",[[299,223],[518,z-42],[359,245]]),o(p0,"HẠC GIẤY",20,319,23),o(p0,"08 / 12",618,319,19,180,"right")}}function X(x,C){I("QUỸ ĐẠO   /   "+(C?"TRACKING":"FLIGHT"),ie);for(let P=0;P<82;P++)s(P%3?$0:p0,P*31.71%640,42+(P*227+x*(8+P%18))%309,2,2);const z=314+177*Q0(x*.7),w=194+90*v0(x*.7);for(let P=0;P<4;P++)k(P===2?d0:"#27576a",314,194,89+44*P,44+23*P,0,ze);a("#4676ae",314,194,50),a("#192548",333,199,41),a(b0,314+133*Q0(x),194+67*v0(x),12),C?(c(d0,[[0,w],[640,w]],1),c(d0,[[z,39],[z,350]],1),a(p0,z,w,14,2),o(d0,"X  "+je(z),22,304,18),o(d0,"Y  "+je(w),22,328,18)):(h.save(),h.translate(z,w),h.rotate(Math.atan2(90*Q0(.7*x),-177*v0(.7*x))),c(ie,[[-12,-5],[-44,0],[-12,6]]),c(p0,[[-23,-17],[28,0],[-23,17],[-10,0]]),a(Pe,3,0,5),h.restore(),o(p0,"01",20,79,25),N(ie,65,63,116,.72+.12*v0(x),16))}function F(x,C,z){y("#174346","#111525",0,d),h.save(),h.translate(376,189),h.rotate(-.41),h.scale(1,.79);for(let P=0;P<24;P++){const j=x*.071+P*.123,S=45+P*8;k(P%4?"#598987":"#dd985e",0,0,S,S,j,j+4.54),a(P%6?d0:b0,S*Q0(j),S*v0(j),P%3?1:3)}h.restore(),I("HẺM / OS    4.7.1",d0,z?"LAN NGUYỄN   /   H-3":"TRẠM MẠNG    •    03"),h.drawImage(b,467,110,155,71);const w=["Dispatch","Power","Mesh","Cortex","Files"];for(let P=0;P<5;P++){const j=74+P*56;s("#0c1e28",21,j-18,36,31),P?P===4?c(b0,[[27,j-10],[35,j-10],[38,j-7],[51,j-7],[51,j+6],[27,j+6]]):a(P===1?b0:d0,39,j-2,9,2):c(d0,[[30,j-10],[38,j-4],[30,j+3]],2),o(p0,w[P],39,j+27,12,74,"center")}if(s("#07151bf2",99,77,352,214),s("#284048",99,77,352,31),s(b0,99,77,4,31),o(p0,z?"Cortex   /   Tin nhắn":"Power    /    Nguồn điện",114,99,15),o($0,"×",431,100,18),o(p0,z?"Chào Lan.":"Tân Phú Trung",122,153,32,275,"left",u),z){o(d0,"MẸ   /   GIỌNG NÓI   •   00:07",122,184,15,292);for(let P=0;P<72;P++){const j=3+27*Bt(v0(P*43.7)*v0(P*.18));s(P<72*(x%7)/7?b0:d0,124+4*P,232-j,2.2,2*j)}}else o(d0,"H-3    •    08 GPU",121,189,18),N(b0,122,216,252,C,18),o(p0,Math.round(100*C)+"%",422,233,17,44,"right"),o($0,"CÀ PHÊ NET    /    MÁY 03",122,267,14);s(Pe,0,330,640,34),o($0,"KHU 12   /   TÂN PHÚ TRUNG",15,352,14),o(d0,"GPU   "+Math.round(100*C)+"%",621,352,15,179,"right")}function M(x,C){I("TÂN PHÚ TRUNG",d0,"H-3"),o(p0,"LOOP  01",320,119,41,580,"center");for(let z=0;z<2;z++){const w=166+z*309,P=z?ie:d0,j=26+(z?11:3)*C+.32*v0(x*.51+z)*C;a("#253844",w,312,116,20),k(P,w,312,116,116,y1*.75,y1*(.75+j/50*1.5));for(let S=0;S<31;S++){const D=y1*(.75+S*.05);c($0,[[w+94*Q0(D),312+94*v0(D)],[w+101*Q0(D),312+101*v0(D)]],2)}o(p0,j.toFixed(1)+"°",w,328,46,186,"center"),o(P,z?"RETURN":"FLOW",w,493,30,240,"center")}N(d0,47,558,546,C,20),o(p0,C>.01?"COOLANT   •   "+Math.round(100*C)+"%":"STANDBY",320,642,33,565,"center")}const V=l<0?null:Uo(r);function q(x,C){if(h.drawImage(V,0,0),!C)return;const z=l%2?"#ffc044":"#85f1cd";s("#112627",20,209,345,129);for(let j=0;j<10;j++)N(z,31+j*30,231,23,C*10-j,40);o("#ffeac1",C===1?"DONE":Math.floor(C*100)+"%",30,328,31);const w=278-131*C,P=492+58*Q0(x*1.9);s(z,390,w,208,2),a(z,P,w,6),a(z,P,w,13,2)}const Y=[U,T,L,O,W,_,B,X];function $(x=0,C={}){var w;const z=ot(C.rack??C.supply??1);if(l>=0){q(x,ot((w=C.fab)==null?void 0:w[F1[l]]));return}if(s(Pe,0,0,v,d),i){A(0,0,v,d);const P=C.net,j=r.endsWith("meter"),S=j?P==null?void 0:P.fiber:P==null?void 0:P.ready;if(I(j?"CÁP QUANG   /   H-3":"MÂY   /   LEO   •   H-3",S?d0:b0,j?"TÂN   /   03":"VỆ TINH"),j){h.drawImage(b,475,51,138,63);const D=(P==null?void 0:P.repair)||0;f(b0,4,80,R=>[38+R*554,105+R*48+6*v0(R*40+x)+(R>.48&&D<2?100:0)]),o(p0,["LOS","BREAK  84m","TEST","LINK  OK"][D],32,310,54,572)}else{for(let D=0;D<4;D++)k($0,164,194,36+D*29,36+D*29,0,ze);c($0,[[39,194],[289,194]],2),c($0,[[164,69],[164,319]],2);for(let D=0;D<7;D++)a(D?Ne:d0,40+(((P==null?void 0:P.pass)||0)*250+D*38)%250,100+(D*66+79)%183,D?5:11);o(b0,"MÂY  "+((P==null?void 0:P.number)||317),326,113,36),o(p0,(P==null?void 0:P.path)||"Satellite",326,180,43),o(d0,(P==null?void 0:P.status)||"TRACKING",326,226,22,289),o($0,"AUTO  /  H-3",326,298,17),h.drawImage(b,481,258,138,63)}return}if(m?F(x,z,C.home):g?M(x,z):e%8===5?_(x,e>=8,C.fab||{}):e%8===3?O(x,e>=8,ot(C.night)):Y[e%8](x,e>=8,z,ot(C.supply??z)),C.net&&(t||m)){const P=C.net;s(Pe,v-227,d-31,227,31),o(P.ready?d0:ie,P.path.toUpperCase()+(P.ready?"   "+P.delay+" ms":"   LAN"),v-14,d-9,17,203,"right")}}return $(),{canvas:n,update:$}}const V1=new j0,oo=r=>r===2?1:r===1?2:4;function xa(r,t){if(r.width<=t)return r;const i=document.createElement("canvas");i.width=t,i.height=Math.max(1,Math.round(t*r.height/r.width));const m=i.getContext("2d");return m.imageSmoothingQuality="high",m.drawImage(r,0,0,i.width,i.height),r.width=r.height=0,i}function wa(r,t){const i=new Map;let m,g,b,l=0;function e(s){var o,a;s.pending=null,s.tex&&(s.tex.dispose(),s.photo?(a=(o=s.tex.image).close)==null||a.call(o):s.tex.image.width=s.tex.image.height=0,l-=s.bytes,s.tex=s.model=null,s.slot.value=null)}function n(s,o,a,c=!1){s.tex=new cn(o),s.tex.anisotropy=4,s.width=a,s.slot.value=s.tex,s.photo=c,s.bytes=o.width*o.height*4,l+=s.bytes,s.updated=-1/0}async function h(s){if(typeof createImageBitmap=="function"){const a=await fetch(s);if(!a.ok)throw Error("Unavailable print");return createImageBitmap(await a.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none"})}const o=new Image;return o.decoding="async",o.src=s,await o.decode(),o}function v(s,o){var c;if(((c=s.pending)==null?void 0:c.width)>=o)return;const a={width:o};s.pending=a,h(ha(s.name,o)).then(f=>{var k;if(s.pending!==a){(k=f.close)==null||k.call(f);return}e(s),n(s,f,o,!0)}).catch(()=>{s.pending===a&&(s.pending=null,s.fallback=!0)})}function d(s,o,a){const c=o+(o==="club-screenOS"&&a?"@home":"");i.has(c)||i.set(c,{name:o,home:a,slot:{value:null},last:-1});const f=i.get(c),k=!t.capture&&typeof Image<"u"&&Image.prototype.decode&&ma.has(o);s.material.uniforms.print=f.slot;const y=s.geometry.parameters.width,A=new j0(0,0,1).applyQuaternion(s.quaternion);s.onBeforeRender=(N,I,H)=>{var _;if(V1.subVectors(H.position,s.position),V1.dot(A)<0)return;const U=Math.max(.1,V1.length()),T=y*N.domElement.height*H.projectionMatrix.elements[5]/(2*U),L=t.capture?1/0:k?T>736?2048:T>330?768:T>156?384:192:T>290?2048:T>125?768:T>50?384:192,O=f;O.last=g;const W=O.tex&&!O.model&&L>O.width&&T>O.width*.6;if(k&&!O.fallback){(!O.tex||W)&&v(O,L);return}if(W&&e(O),!O.tex){O.model=o.startsWith("nine-")?Ko(o):ba(o);const B=((_=O.model)==null?void 0:_.canvas)??xa(r(o,L),L);n(O,B,L)}O.model&&(O.updated===-1/0||m<O.updated||U<14&&m-O.updated>(U<4?.083:.204))&&(O.updated=m,O.model.update(m,{...b,home:a})!==!1&&(O.tex.needsUpdate=!0))}}function p(s,o,a){g=s,m=o,b=a}function u(s=!1){if(s){for(const f of i.values())e(f);return}const o=[14,32,60][t.tier]*1048576;if(l<=o)return;const a=g-oo(t.tier),c=[...i.values()].filter(f=>f.tex&&f.last<=a).sort((f,k)=>f.last-k.last);for(const f of c)if(e(f),l<=o)break}return{bind:d,begin:p,trim:u}}function ya(r,t,i,m,g){const b=new pe;b.name="Street rain and bathroom plumbing",r.add(b);function l(p,u){const s=[];for(let c=0;c<p;c++){let f,k,y=m();if(u){let A=m()*6.2832,N=Math.sqrt(m())*.119;f=N*Math.cos(A),k=N*Math.sin(A)}else c%3===0?(f=3+m()*27,k=-24.07-m()*16):(f=15.45+m()*3.52,k=-14.89+m()*29.73);s.push(f,y,k,f,y,k)}const o=new ct;o.setAttribute("position",new Ke(s,3));const a=new wo(o,i(t,"in vec3 glint;in float strength;out vec4 col;void main(){col=vec4(glint,strength);}",g+`uniform float rain,shower;
   uniform vec4 lampBounds[24];uniform vec4 practical[96];uniform vec3 power[96];uniform int lights;
   out float strength;out vec3 glint;
   void main(){
    float tip=float(gl_VertexID%2);float seed=fract(43.329*position.x+15.274*position.z);
    vec3 p;glint=vec3(.61,.8,1.);
    ${u?`// Downward nozzle velocity, ballistic flight to the shower floor.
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
   }`,{depthTest:!0,transparent:!0,blending:Y1}));return a.frustumCulled=!1,a.renderOrder=3,b.add(a),a}const e=l(7100,!1),n=l(1220,!0),h=new ct,v=[];for(let p=0;p<72;p++)v.push(m(),m(),m());h.setAttribute("position",new Ke(v,3));const d=new _n(h,i(t,"in float alpha;out vec4 col;void main(){vec2 p=gl_PointCoord-.5;col=vec4(1.,.84,.69,alpha*(1.-smoothstep(.0,.25,dot(p,p))));}",`uniform float time;out float alpha;
  void main(){
   float h=fract(position.y+time*(.31+.16*position.x)),a=position.z*6.283+1.3*h;
   vec3 pos=vec3(15.736,1.12,5.604)+vec3(.145*cos(a)*position.x+h*h*.153,h*.735,.14*sin(a)*position.x+.047*sin(time*2.+a+h*3.2));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   gl_PointSize=clamp((44.+h*89.)/max(.35,gl_Position.w),2.,144.);
   alpha=.028*(1.-h)*smoothstep(0.,.14,h);
  }`,{depthTest:!0,transparent:!0,blending:Y1}));return d.frustumCulled=!1,d.renderOrder=3,b.add(d),{group:b,update(){e.visible=t.rain.value>.002,n.visible=t.shower.value>.01}}}const ka={metal:[11,"808688",.79],silver:[11,"b6bdb8",.81],dark:[11,"283437",.67],brass:[11,"e3a565",.92],rust:[4,"c98d6f",.53],rubber:[9,"151917",.03],blue:[12,"437193",.24],wine:[12,"80334b",.23],mint:[12,"63a498",.19],ochre:[12,"ce8533",.18],red:[12,"a6422d",.21],cream:[12,"e9dfc0",.12],wood:[6,"dab296",.04],frosted:[10,"89a9a9",.1]};function Ma(r,t){const i=[],m=[];let g=0,b=0,l=0;const{w:e,h:n,finish:h,kind:v}=r,d=e/2,p=v==="roller",u=v==="frosted",s=v==="panel",o=v==="bamboo",a=r.axis==="x"?-Math.PI/2:0;function c(O,W,_,B,X){O.translate(_,B,X).rotateY(a).translate(r.x,r.y,r.z);const F=.92+.13*(.5+.5*Math.sin(1.82*g));i.push({g:O,o:{},mat:ka[W],gain:F}),g+=O.attributes.position.count}function f(O,W,_,B,X,F,M,V=0){const q=new de(X,F,M);V&&q.rotateX(V),c(q,O,W,_,B)}function k(O,W,_,B,X,F,M="n",V=8){const q=new te(X,X,F,V);M==="n"&&q.rotateX(Math.PI/2),M==="u"&&q.rotateZ(Math.PI/2),c(q,O,W,_,B)}function y(O){l=O,b=g}function A(){m.push({leaf:l,first:3*b,last:3*g})}f(p?"dark":"metal",0,n-.036,0,e+.065,.078,p?.198:.118);for(const O of[-1,1]){const W=O*(d+.008);f("dark",W,n*.5,0,.031,n,.081),f(u?"silver":o?"wood":h,W,n*.5,0,.023,n,.097),f("dark",0,n-.08,O*.037,e,.015,.022),p&&f("metal",W,n-.126,0,.062,.21,.163)}if(p){y(0);const O=Math.ceil((n-.101)/.097),W=(n-.101)/O;for(let _=0;_<O;_++){const B=.095+W*(_+.5);f(_===4||_===5?"cream":_===6?"rust":h,0,B,0,e-.018,W+.001,.034,.082),f(_%9===7?"rust":"metal",0,B-W*.406,0,e-.025,.014,.052);for(const F of[-1,1])if(_%4===1&&k("dark",F*(d-.043),B,0,.008,.048,"n",6),_>O-6&&_<O-2)for(let M=1;M<14;M++)f("dark",F*d*(M-.083)/14,B,0,d/18,.021,.041)}f("metal",0,.071,0,e-.012,.087,.084),f("rubber",0,.019,0,e-.022,.031,.042),k("brass",0,.073,0,.034,.108,"n",12);for(const _ of[-1,1]){for(const B of[-.36,.36]){for(const X of[-1,1])k("rust",B+.09*X,.079,.059*_,.013,.048);k("silver",B,.079,.083*_,.014,.202,"u")}f("rubber",0,.073,_*.055,.022,.004,.007)}A()}else for(const O of o?[1]:[-1,1]){y(O);const W=o?e-.019:d-.013,_=o?0:O*(d*.5+.002),B=u?O*.038:0,X=u?"silver":o?"wood":v==="gate"?"dark":h;if(v==="gate"){for(let M=1;M<=13;M++){const V=_+W*(M/14-.5);f(M%4?"metal":"rust",V,n*.5,0,.024,n-.131,.025),f("ochre",V,n-.237,0,.032,.163,.036)}for(const M of[.22,.9,1.12,n-.33])f(h,_,M,0,W,.06,.051);f("metal",_,1,0,W,.165,.029);for(let M=0;M<10;M++)f(M%2?"dark":"ochre",_+W*((M+.5)/10-.5),1,0,W*.097,.154,.036)}else if(u){f("frosted",_,n*.5,B,W-.05,n-.099,.017);for(let M=1;M<=12;M++)f("frosted",_+W*(M/13-.5),n*.5,B,.009,n-.103,.024);for(let M=0;M<3;M++)f("cream",_,1.31+.043*M,B,W-.028,.018,.027)}else if(o){f("wood",_,n/2,0,W-.022,n-.045,.019);const M=W/19;for(let V=0;V<19;V++){const q=_+M*(V-9);f("wood",q,.567,0,M-.003,1.03,.031),f("wood",q,1.681,0,.023,n-1.18,.034),V%2===1&&f("mint",q,1.54,0,.032,.195,.037)}for(const V of[.157,.902,1.094,1.492,1.586,2.08])f("wood",_,V,0,W,.047,.044);for(let V=0;V<15;V++)f("wood",_,1.198+V*.069,0,W-.045,.046,.03,.397)}else{f(s?"wood":h,_,n/2,0,W-.025,n-.056,.039);for(const M of[-1,1]){const V=M*.026,q=s?"wood":"metal";f(h,_,.588,V,W-.106,.914,.021),f(h,_,(n+1.059)/2,V,W-.106,n-1.25,.02);for(const Y of[.135,1.041,n-.112])f(q,_,Y,M*.038,W-.069,.032,.018);s||f("cream",_,1.197,M*.038,W-.056,.067,.012),f("dark",_,n-.526,M*.04,W*.71,.548,.014);for(let Y=0;Y<8;Y++)f(Y===6&&!s?"rust":h,_,n-.743+Y*.064,M*.056,W*.697,.045,.021,.423*M);for(let Y=0;Y<3;Y++)f("metal",_+(Y-1)*W*.24,.616,M*.036,.015,.707,.013);for(const Y of[-1,1])for(const $ of[.18,.993,n-.155])k("brass",_+Y*(W*.5-.091),$,M*.038,.008,.011,"n",6)}}for(const M of[-1,1])f(X,_+M*(W/2-.021),n/2,B,.042,n-.025,u?.03:.075),f(X,_,M<0?.061:n-.049,B,W,.076,u?.036:.076);const F=o?d-.106:u?_-W*.5+.061:O*.092;if(!u||O===-1)for(const M of[-1,1]){const V=u?"silver":"brass";f("dark",F,1.036,B+M*.04,.059,.372,.016);for(const q of[.9,1.175])k(V,F,q,B+M*.065,.016,.052);k(V,F,1.037,B+M*.091,.015,.318,"v",10),u||k("brass",F,.805,M*.044,.022,.019,"n",12)}A()}const[[,N]]=kt({parts:i}),I=N.attributes.position,H=I.array.slice();I.setUsage(Ce),N.boundingSphere=new e1(new j0(r.x,r.y+n/2,r.z),Math.hypot(e*(o?1.53:1.04),n*.55));const U=new E0(N,t);U.name="Door • "+r.name;let T=-1;function L(O){if(O===T)return!1;T=O;const W=p?1:r.axis==="x"?2:0;for(const{leaf:_,first:B,last:X}of m){const F=Fo(r,_,O);for(let M=B+W;M<X;M+=3)I.array[M]=p?Math.min(H[M]+F,r.y+n-.024):H[M]+F}return I.clearUpdateRanges(),I.addUpdateRange(m[0].first,I.array.length-m[0].first),I.needsUpdate=!0,O===0||O===1}return L(1),{mesh:U,move:L}}function za(r,t){const i=Co.map(g=>Ma(g,t)),m=new pe;m.name="Shutters and gates";for(const{mesh:g}of i)m.add(g);return r.add(m),function(b){var e;let l=!1;for(let n=0;n<i.length;n++)i[n].move(((e=b==null?void 0:b.list[n])==null?void 0:e.f)??1)&&(l=!0);return l}}function Pa(r,t){const i=new Gn().copy(new it(.315,.315));let m=[];for(let l of[-1,1])for(let e=0;e<5;e++)m.push(21.43+e*1.11,2.524,-10+l*2.693);i.setAttribute("centre",new Ct(new Float32Array(m),3)),i.instanceCount=10;const g=new E0(i,new we({uniforms:t,side:rt,vertexShader:"attribute vec3 centre;varying vec2 p;varying float delay;void main(){delay=centre.x+centre.z;p=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*vec4(position+centre,1.);}",fragmentShader:`varying vec2 p;varying float delay; uniform float rotor,supply;
 void main(){float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float blade=smoothstep(-.025,.015,sin(7.*(a+.74*r-rotor*(1.+.017*sin(delay))+delay)));
 float screen=step(.89,cos(31.*r))+step(.995,cos(a*6.));vec3 x=mix(vec3(.008),vec3(.05,.11,.13)*(1.+.6*cos(a-1.)),blade);
 if(r<.23||r>.935||screen>.3)x=vec3(.044,.053,.056)*(1.+.8*cos(a));
 if(r>.88&&r<.925)x=vec3(.018,1.6,2.3)*supply;gl_FragColor=vec4(x,1.);}`}));g.frustumCulled=!1,r.add(g);const b=new fn(new te(.092,.092,2.39,20),new we({uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float rotor,supply;void main(){vec2 q=vec2(v.x*17.,v.y*51.+rotor*.63);
 q.y+=sin(floor(q.x)*345.)*13.;vec2 b=fract(q)-.5;float f=step(.84,fract(sin(dot(floor(q),vec2(34.67,63.12)))*4327.));
 float a=.17+.033*cos(q.y)+.13*pow(abs(sin(v.x*19.)),7.)+f*exp(-dot(b,b)*24.);
 gl_FragColor=vec4(vec3(.032,.97,1.26)*a*(.15+supply),1.);}`}),2);for(let l=0;l<2;l++)b.setMatrixAt(l,new re().makeTranslation(26.84,1.705,-10+(l?-.677:.677)));r.add(b)}const ja={oxblood:[12,"a13e31",.27],red:[12,"ba4934",.21],blue:[12,"365e72",.24],silver:[11,"b9b9ad",.76],brass:[11,"d99248",.87],metal:[11,"737777",.77],black:[11,"191e20",.51],rubber:[9,"1f2223"],rust:[4,"bc8972",.52],cream:[12,"f4dbb1",.12],yellow:[12,"e89f39",.17],glass:[10,"15364a",.41],lamp:[10,"ffd598",0,1],marker:[10,"ff1205",0,4],white:[10,"e3fffd",0,2]};function Sa(r,t){const i=[],m=[],g=Math.PI;let b=0;function l(y,A){A.translate(An,0,0),i.push({g:A,o:{},mat:ja[y],gain:.932+.061*Math.cos(b)}),b+=A.attributes.position.count}function e(y,A,N,I,H,U,T,L=0,O=0,W=0){const _=new de(H,U,T);(L||O||W)&&_.applyMatrix4(new re().makeRotationFromEuler(new lt(L,O,W))),l(y,_.translate(A,N,I))}function n(y,A,N,I,H=7){const U=new j0(...N).sub(new j0(...A)),T=new te(I,I,U.length(),H);T.applyQuaternion(new Jt().setFromUnitVectors(new j0(0,1,0),U.normalize())),l(y,T.translate(...A.map((L,O)=>(L+N[O])*.5)))}function h(y,A,N,I,H,U,T=!1){const L=new Ut(H,U,4,16);T&&L.rotateY(g/2),l(y,L.translate(A,N,I))}e("black",0,1.043,0,2.042,.276,8.379),e("blue",0,1.189,0,2.264,.143,8.611),e("cream",0,1.255,0,2.299,.053,8.61),e("black",0,.712,0,1.652,.592,2.419),e("oxblood",0,2.172,-1.597,1.686,1.831,5.105),e("cream",0,2.056,-1.615,1.714,.202,5.115),e("metal",0,3.106,-1.611,1.771,.109,5.236),e("black",0,3.181,-.311,.55,.116,.511),n("rust",[0,3.211,-.325],[0,3.583,-.325],.142,11),n("black",[0,3.558,-.325],[0,3.679,-.325],.172,11);for(const y of[-3.282,-1.956]){n("black",[0,3.132,y],[0,3.199,y],.571,16);for(let A=-6;A<=6;A++)e("metal",A*.079,3.205,y,.029,.042,2*Math.sqrt(.296-(A*.079)**2))}e("red",0,2.421,2.143,2.107,2.309,2.361),e("metal",0,3.604,2.166,2.236,.116,2.688),e("cream",0,2.05,2.141,2.144,.217,2.395),e("red",0,1.854,3.735,2.005,1.151,.923),e("cream",0,2.384,3.756,2.026,.093,.936),e("red",0,3.629,3.401,2.281,.061,.404,-.116),e("black",0,2.995,3.355,1.914,.881,.08);for(const y of[-1,1]){e("glass",y*.473,2.997,3.401,.864,.789,.025),e("black",y*1.075,2.994,2.437,.067,.908,1.363),e("glass",y*1.118,2.995,2.437,.033,.804,1.261),e("silver",y*1.136,2.987,2.477,.026,.828,.047),e("metal",y*1.084,2.417,1.384,.094,1.989,.638),e("blue",y*1.147,2.418,1.384,.037,1.947,.574),e("glass",y*1.172,2.965,1.384,.023,.819,.453),n("silver",[y*1.178,2.163,1.538],[y*1.178,2.163,1.296],.019),n("black",[y*.799,2.574,3.432],[y*.32,3.124,3.432],.016),n("metal",[y*.194,2.971,3.434],[y*.548,3.349,3.434],.017),n("cream",[y*.805,3.636,2.69],[y*.805,3.712,2.69],.061),n("brass",[y*.805,3.736,2.526],[y*.805,3.736,2.996],.052),n("black",[y*.805,3.736,2.996],[y*.805,3.736,3.081],.093),e("cream",y*.471,1.859,4.209,1.043,.172,.029,0,0,y*.376),e("cream",1.013*y,2.045,3.755,.035,.212,.913);const A=.692*y;n("black",[A,2.146,4.18],[A,2.146,4.288],.138,12),h("silver",A,2.146,4.296,.132,.021),n("lamp",[A,2.146,4.284],[A,2.146,4.303],.113,12),n("black",[A,1.658,4.212],[A,1.658,4.271],.068,10),n("marker",[A,1.658,4.261],[A,1.658,4.274],.049,10),n("marker",[A,2.774,-4.219],[A,2.774,-4.134],.084,10);for(let I=0;I<5;I++){const H=.457-I*.998;e("metal",y*.864,2.588,H,.046,.764,.904),e("black",y*.897,2.588,H,.022,.671,.824),e("red",y*.866,1.632,H,.056,.537,.906);for(let U=0;U<7;U++)e(U===1?"rust":"blue",y*.921,2.319+.091*U,H,.064,.035,.785,0,0,.28*y);e("silver",y*.899,1.823,H,.023,.031,.21)}for(let I=0;I<7;I++){const H=.823-.802*I;n("metal",[1.095*y,1.263,H],[1.095*y,2.105,H],.019),n("rust",[1.095*y,1.27,H],[1.095*y,1.407,H],.047)}n("yellow",[y*1.095,2.105,-4.067],[y*1.095,2.105,.839],.026);for(let I=0;I<4;I++)e("silver",y*1.134,.518+I*.201,1.396,.127,.047,.534);n("yellow",[y*1.185,1.154,1.829],[y*1.185,2.396,1.829],.022),n("rust",[y*.89,.671,-1.051],[y*.89,.671,1.05],.155,10),e("red",0,.856,y*4.206,2.164,.589,.174),e("black",0,.529,y*4.259,1.917,.182,.099),e("black",0,.785,y*4.484,.324,.35,.453),e("rust",0,.782,y*4.669,.42,.29,.129);for(let I=-4;I<=4;I++)e(I%2?"yellow":"black",I*.226,.661,y*4.311,.222,.19,.037,0,0,-.482);for(const I of[-1,1])n("black",[I*.698,.965,y*4.27],[I*.698,.965,y*4.511],.088),n("metal",[I*.698,.965,y*4.506],[I*.698,.965,y*4.57],.15,10),n("rubber",[I*.392,.939,y*4.26],[I*.346,.536,y*4.497],.027),n("brass",[I*.346,.526,y*4.497],[I*.386,.484,y*4.468],.038);const N=y*2.537;e("metal",0,.8,N,1.673,.248,2.286);for(const I of[-1,1]){e("metal",I*.94,.621,N,.145,.232,1.751);for(let H=0;H<4;H++)e("rust",I*.951,.711+H*.063,N,.174,.037,.726-H*.097);e("metal",I*.929,.848,N,.212,.097,.434)}}e("black",0,2.108,4.242,.778,.323,.061);for(const y of[-1,1]){const A=y*.139;for(const N of[1.99,2.225])e("cream",A,N,4.282,.18,.033,.026);e("cream",A+.085,2.107,4.283,.032,.238,.024),y<0?e("cream",A-.085,2.107,4.283,.032,.238,.024):e("cream",A,2.107,4.283,.181,.028,.022)}const v=.397,d=.219+v;for(const y of[-3.319,-1.755,1.755,3.319]){const A=b*3;n("black",[-.718,d,y],[.718,d,y],.087,8);for(const N of[-1,1]){n("black",[.465*N,d,y],[.654*N,d,y],v,16),h("silver",N*.604,d,y,.368,.032,!0),n("rust",[.652*N,d,y],[.745*N,d,y],.148,9);for(let I=0;I<8;I++){const H=I*g/4;n("metal",[N*.691,d+.134*Math.sin(H),y+.134*Math.cos(H)],[N*.691,d+.344*Math.sin(H),y+.344*Math.cos(H)],.033,5)}e("yellow",.716*N,d+.276,y,.022,.094,.062)}m.push({first:A,last:b*3,z:y})}const[[,p]]=kt({parts:i}),u=p.attributes.position,s=p.attributes.normal,o=u.array.slice(),a=s.array.slice();u.setUsage(Ce),s.setUsage(Ce),p.boundingSphere=new e1(new j0(An,1.92,0),5.38);const c=new E0(p,t);c.name="Hẻm Tàu • 03",r.add(c);let f=NaN;function k(y,A){const{z:N}=Jo(y);if(f===N)return;const I=(N+33.81)/v,H=Math.cos(I),U=Math.sin(I);for(let T=2;T<m[0].first;T+=3)u.array[T]=o[T]+N;for(const T of m)for(let L=T.first+1;L<T.last;L+=3){const O=o[L]-d,W=o[L+1]-T.z;u.array[L]=d+H*O-U*W,u.array[L+1]=N+T.z+H*W+U*O,s.array[L]=H*a[L]-U*a[L+1],s.array[L+1]=H*a[L+1]+U*a[L]}s.clearUpdateRanges(),s.addUpdateRange(m[0].first,s.array.length-m[0].first),u.needsUpdate=s.needsUpdate=!0,p.boundingSphere.center.z=N,f=N}return k(0),k}const Aa={orange:[12,"e27132",.19],yellow:[12,"d8a441",.21],silver:[11,"c2c8b9",.84],brass:[11,"ebae58",.83],iron:[11,"555f61",.75],wire:[9,"17202b"],enamel:[12,"266470",.21],face:[12,"374346",.4],chalk:[12,"e5d7ae",.14],led:[10,"91f0ff",0,2],hot:[10,"ffbd44",0,1]},Xt=.646,Q1=.636,vt=(...r)=>new j0(...r),_e=(r,t,i)=>{const m=Math.min(1,Math.max(0,(i-r)/(t-r)));return m*m*(3-2*m)};function Ia(){const r=[],t=[];let i=0;function m(d,p,u,s,o){d.translate(u,s,o),r.push({g:d,mat:Aa[p],gain:1,o:{}}),i+=d.attributes.position.count*3}function g(d,p,u,s,o,a,c){m(new de(o,a,c),d,p,u,s)}function b(d,p,u,s,o,a,c=!1,f=12){const k=new te(o,o,a,f);c&&k.rotateZ(Math.PI/2),m(k,d,p,u,s)}function l(d){const p=i,u=new re;return d(),t.push({start:p,end:i,m:u}),u}const e=Qo.map((d,p)=>{const u=p%2?"orange":"yellow",s=l(()=>{b("iron",0,-.098,0,.179,.188),g(u,0,-.013,0,.284,.184,.213),b("wire",0,0,0,.14,.324,!0,18);for(const k of[-1,1])b("silver",k*.162,0,0,.103,.038,!0)}),o=[Xt,Q1].map((k,y)=>l(()=>{g(u,0,k/2,0,.144,k,.118),g("iron",0,k*.518,-.067,.099,k*.639,.022),b("wire",-.084,k*.516,.017,.018,k*.839,!1,7),b("silver",.094,k*.509,0,.022,k*.712,!1,7),b("brass",.094,k*.647,0,.028,k*.215);for(const A of[.135,k-.139])g("wire",0,A,0,.218,.03,.129);b("iron",0,k,0,y?.099:.128,.206,!0,16);for(const A of[-1,1])b(u,A*.113,k,0,y?.073:.109,.033,!0),b("silver",A*.133,k,0,.049,.021,!0),b("wire",A*.149,k,0,.022,.013,!0,6)})),a=l(()=>{b("iron",0,-.088,0,.076,.114),b("silver",0,-.143,0,.069,.066),g("wire",0,-.183,0,.234,.064,.143),g("led",0,-.182,.073,.057,.014,.006),g("led",0,-.182,-.073,.057,.014,.006)}),c=[-1,1].map(k=>l(()=>{g("silver",0,-.238,0,.026,.105,.059),g("brass",-k*.01,-.28,0,.02,.023,.059)})),f=l(()=>{g("wire",0,0,0,.138,.025,.133),g("silver",0,.014,0,.103,.006,.092);for(const k of[-1,1])g("brass",0,0,k*.066,.104,.012,.007)});return{cell:d,base:s,links:o,wrist:a,fingers:c,die:f}}),n=[-1,1].map(d=>l(()=>{g("face",0,1.2,0,.104,2.388,.937);for(const p of[-1,1]){g("enamel",p*.052,.626,0,.028,.952,.81),g("wire",p*.052,1.794,0,.031,.744,.805);for(let u=0;u<8;u++)g("iron",p*.075,1.51+u*.082,0,.032,.047,.769);g("chalk",p*.057,1.27,0,.024,.089,.942),g("wire",p*.081,1.269,0,.027,.021,.941);for(let u=0;u<8;u++)g(u%2?"yellow":"wire",p*.057,.12,(u-3.5)*.111,.03,.087,.111);g("brass",p*.087,.911,-d*.337,.038,.332,.039),g("hot",p*.058,2.229,-d*.301,.015,.018,.236)}g("wire",0,1.2,-d*.472,.114,2.395,.022)})),h=l(()=>{for(let d=0;d<5;d++){const p=d*.127;g(d===0?"led":"silver",.532*Math.cos(p),.532*Math.sin(p),0,.034,.048,.049)}}),[[,v]]=kt({parts:r});return v.boundingSphere=new e1(vt(38.16,1.43,29.15),9.87),{g:v,bones:t,arms:e,door:n,halo:h}}function Na(r,t){const{base:i,links:m,wrist:g,fingers:b,die:l,cell:[e,n,h]}=r,v=_e(.035,.081,t)-_e(.532,.58,t),d=_e(.143,.449,t)-_e(.641,.951,t),p=_e(.082,.207,t)-_e(.385,.509,t)+_e(.582,.708,t)-_e(.891,1,t),u=vt(e,1.495,n-.417*h),s=vt(e+1.028*(d-.5),1.419+.316*p,n+.295*h),o=s.clone().sub(u),a=o.length();o.divideScalar(a);const c=vt(o.z,0,-o.x).normalize(),f=vt().crossVectors(o,c),k=(Xt*Xt-Q1*Q1+a*a)/(2*a),y=u.clone().addScaledVector(o,k).addScaledVector(f,Math.sqrt(Math.max(0,Xt*Xt-k*k)));function A(I,H,U){const T=vt().subVectors(U,H).normalize();I.makeBasis(c,T,vt().crossVectors(c,T)).setPosition(H)}i.makeRotationY(Math.atan2(o.x,o.z)).setPosition(u),A(m[0],u,y),A(m[1],y,s),g.makeTranslation(s.x,s.y,s.z);for(let I=0;I<2;I++)b[I].makeTranslation(s.x+(I*2-1)*(.116-.027*v),s.y,s.z);const N=t>.065&&t<.551;l.makeTranslation(N?s.x:e-.514,N?s.y-.297:1.12,s.z)}function La(r,t){const{g:i,bones:m,arms:g,door:b,halo:l}=Ia(),e=new E0(i,t);e.name="Assembly • two-link arms, transfer halo and secure sliding gate",r.add(e);const{position:n,normal:h}=i.attributes;n.setUsage(Ce),h.setUsage(Ce);const v=n.array,d=h.array,p=v.slice(),u=d.slice();let s=null,o=0,a=0,c=0,f=!0;function k(y,A={}){var L;const N=s===null?0:Math.min(.12,Math.max(0,y-s));s=y;const I=A.authorized?1:0,H=c;c+=Math.max(-N*1.73,Math.min(N*1.73,I-c));const U=Math.min(1,Math.max(0,A.supply??1));a+=N*U*(A.chips?.364:.214),o+=N*U*(A.upload?3.3:.415);const T=(L=A.body)==null?void 0:L.p;if(!(!f&&T&&(T.x<21||T.z<10||T.z>46))&&!(!f&&!U&&c===H)){f=!1;for(let O=0;O<g.length;O++)Na(g[O],(a+O*.284)%1);for(let O=0;O<2;O++)b[O].makeTranslation(45.6,0,29+(O*2-1)*(.475+_e(0,1,c)*.979));l.makeRotationZ(o).setPosition(40.593,1.5,32.592);for(const{start:O,end:W,m:_}of m){const B=_.elements;for(let X=O;X<W;X+=3){const F=p[X],M=p[X+1],V=p[X+2],q=u[X],Y=u[X+1],$=u[X+2];for(let x=0;x<3;x++)v[X+x]=F*B[x]+M*B[x+4]+V*B[x+8]+B[x+12],d[X+x]=q*B[x]+Y*B[x+4]+$*B[x+8]}}n.needsUpdate=h.needsUpdate=!0}}return k(0),k}function Ta(r,t,i){const m=[],g=[];function b(p,u,s,o){m.push(...u,...s,...o),g.push(p,p,p)}function l(p,u,s,o){const a=o.map(([f,k])=>[u-s/2,k,f]),c=o.map(([f,k])=>[u+s/2,k,f]);for(let f=0;f<a.length;f++){const k=(f+1)%a.length;b(p,a[f],c[f],c[k]),b(p,a[f],c[k],a[k]),f>0&&k>0&&(b(p,a[0],a[f],a[k]),b(p,c[0],c[k],c[f]))}}for(const p of[-.59,.59])l(0,0,.119,[[p-.225,.13],[p,0],[p+.225,.13],[p+.225,.39],[p,.52],[p-.225,.39]]);l(1,0,.342,[[-.315,.225],[.115,.225],[.746,.54],[.746,.71],[.024,.73]]),l(1,0,.246,[[-.662,.24],[-.326,.37],[-.406,1.022],[-.612,1.022]]),l(2,0,.377,[[-.045,.725],[.237,.714],[.108,1.304],[-.15,1.304]]);for(const p of[-1,1])l(0,p*.173,.102,[[-.153,.259],[.155,.717],[-.236,.573]]),l(2,p*.181,.106,[[-.468,1.007],[-.116,1.03],[-.067,1.306]]);l(3,0,.238,[[-.165,1.304],[.081,1.304],[.115,1.48],[.04,1.603],[-.12,1.603],[-.195,1.49]]),l(4,0,.495,[[.477,.707],[.883,.707],[.883,1.182],[.477,1.182]]);function e(p,u,s,o,a,c){const f=[-o/2,s-a/2,u],k=[o/2,s-a/2,u],y=[o/2,s+a/2,u],A=[-o/2,s+a/2,u];b(p,f,k,y),b(p,y,A,f),b(p,f,A,[-o/2,s,u-c*.106]),b(p,y,k,[o/2,s,u-c*.106])}e(5,-.634,.946,.262,.118,-1),e(6,.765,.613,.252,.098,1);const n=new ct;n.setAttribute("position",new Ke(m,3)),n.setAttribute("piece",new S1(g,1)),n.computeVertexNormals();const h=p=>new Ct(new Float32Array(i*p),p).setUsage(Ce);n.setAttribute("trim",h(2));const v=new we({glslVersion:j1,side:rt,uniforms:t,vertexShader:`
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
   void main(){color=vec4(lit,1.);}`}),d=new fn(n,v,i);return d.name="Skyway · distant",d.count=0,d.frustumCulled=!1,d.instanceColor=h(3),d.instanceMatrix.setUsage(Ce),r.add(d),d}function Ra(r){if(r.userData.monitor)return!1;const{x:t,y:i,z:m}=r.position;return i>=8?!0:!(r.matrixWorld.elements[9]>(i<3.2?0:.08)||m>-15&&m<15&&(t>-8&&t<14.1||t>20.1&&t<28.1||t>32&&t<42)||m>15&&m<23&&t>14&&t<20.1&&(i<3.2||m>17)||m>24&&t>28||m>23&&t>-8&&t<13.15&&(m<29||m>39))}function Da(){const r=Eo(K1[0],K1[0]).traffic,t=Math.ceil(Pn),i=Pn/t;for(const m of[-1,1]){const g=new Float32Array(t+1);for(let b=0;b<t;b++)g[b+1]=g[b]+i/Math.min(m>0?7.38:7.71,Oo((b+.5)*i,m));for(const b of r)if(b.dir===m){const l=Math.floor(b.s/i);b.clock=g,b.phase=g[l]+(g[l+1]-g[l])*(b.s/i-l)}}return m=>{for(const g of r){const b=g.clock,l=b[t],e=((g.phase+m*g.dir)%l+l)%l;let n=0,h=t;for(;h-n>1;){const v=n+h>>1;b[v]<=e?n=v:h=v}g.speed=i/(b[h]-b[n]),g.s=i*n+(e-b[n])*g.speed}return r}}function Ua(r,t,i,m){const g={},b={},l={},e=new lt(0,0,0,"YXZ"),n=new re;let h,v;return(d,p,u,s)=>{if(h&&(h.visible=!1,h.count=0),!u||!s||!Ra(u))return;const o=(d==null?void 0:d.traffic)??(v??(v=Da()))(p);for(const a of o){if(a.visible)continue;const{s:c,dir:f,style:k,speed:y}=a,A=.078*Math.sin(k*13.18)+.032*Math.sin(c*.32);if(U1(c,f*(Vo+A),f,g),!z1(s,g.x,g.y+.82,g.z,null))continue;U1(c+f*.59,0,f,b),U1(c-f*.59,0,f,l);const N=Math.asin((b.y-l.y)/1.18),I=b.yaw-l.yaw,H=Math.atan2(Math.sin(I),Math.cos(I))/1.18,U=Math.atan(y*y*H/9.81);n.makeRotationFromEuler(e.set(N,g.yaw,U)).setPosition(g.x,g.y,g.z),h??(h=Ta(r,t,i.length));const T=h.count++;h.setMatrixAt(T,n),h.setColorAt(T,i[k]);const L=a.kind==="delivery"?2:a.kind==="scooter"?1:0;h.geometry.attributes.trim.setXY(T,L*3+k%3,m(a,p))}h!=null&&h.count&&(h.visible=!0,h.instanceMatrix.needsUpdate=h.instanceColor.needsUpdate=h.geometry.attributes.trim.needsUpdate=!0)}}const oe=Math.PI,ee=(...r)=>new j0(...r);function Ca(r,t){const i=new we({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,fragmentShader:t.fragmentShader});i.vertexShader=t.vertexShader.replace("wp=position;wn=normal;","wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;").replace("viewMatrix*vec4(position","viewMatrix*vec4(wp");const m=[];function g(F,M){m.push({g:M,mat:$t[F],o:{},gain:1})}function b(F){const M=new E0(kt({parts:m})[0][1],i);return F.add(M),m.length=0,M}const l=(F,M,V,q,Y,$,x,C=0)=>g(F,new de(Y,$,x).rotateX(C).translate(M,V,q)),e=(F,M,V,q,Y,$,x,C=0)=>g(F,new Ue(1,18,10).scale(Y,$,x).rotateX(C).translate(M,V,q));function n(F,M,V,q,Y=10){const $=ee(...V).sub(ee(...M)),x=ee(...M).lerp(ee(...V),.5);g(F,new te(q,q,$.length(),Y).applyQuaternion(new Jt().setFromUnitVectors(ee(0,1,0),$.normalize())).translate(...x.toArray()))}function h(F,M,V,q,Y,$,x=oe*2){g(F,new Ut(Y,$,9,36,x).rotateY(oe/2).translate(M,V,q))}const v=new E0(new it(1.02,2.16).rotateX(-oe/2),new we({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){gl_FragColor=vec4(.006,.004,.003,.74*exp(-24.*dot(q,q)));}"}));function d(F){const M=new pe,V=new pe,q=new pe;M.name=F,V.name="frame",q.name="steer",r.add(M),M.add(V),V.add(q),q.position.z=-.59;const Y=v.clone();return Y.position.y=.012,M.add(Y),{root:M,frame:V,steer:q}}function p(F,M){const V=b(F.frame),q=V.clone();F.steer.add(q),V.position.set(0,M,.59),q.position.set(0,M,0),V.name="back",q.name="front",F.back=V,F.front=q}function u(F){const M=F?"paint":"red",V=F?"led":"brass",q=d(jn[F][2]),{frame:Y,steer:$}=q;h("rubber",0,0,0,.206,.054),h("metal",0,0,0,.154,.013);for(let x=0;x<36;x++){const C=x*oe/18,z=Math.sin(C),w=Math.cos(C);l("black",0,w*.258,z*.258,.063,.006,.014,C),x%3===0&&n(F?"black":"metal",[0,0,0],[0,w*.154,z*.154],F?.012:.006,6)}n("ash",[-.032,0,0],[.032,0,0],.087,18),n("brass",[-.072,0,0],[.072,0,0],.034);for(const x of[-1,1])h(V,x*.034,0,0,.155,.004);p(q,.26);for(const x of[-1,1])n("black",[x*.075,.27,0],[x*.075,.69,.104],.029),n("metal",[x*.075,.29,0],[x*.075,.425,.034],.031),n("black",[x*.075,.57,.07],[x*.075,.998,.142],.023),n("metal",[0,1,.142],[x*.32,1.01,.166],.017),n("rubber",[x*.202,1.01,.166],[x*.33,1.01,.166],.026),n("metal",[x*.193,1.03,.154],[x*.292,1.18,.074],.008),e("black",x*.29,1.18,.06,.073,.047,.026),e("metal",x*.29,1.18,.074,.064,.039,.017),e("mustard",x*.125,.92,.06,.034,.026,.055);h(M,0,.26,0,.298,.062,oe*.924),e(M,0,.69,.122,.172,.304,.081,.23),e("black",0,.981,.089,.145,.114,.112),e(F?"led":"bulb",0,.986,.007,.101,F?.036:.077,.05),l("metal",0,1.038,.17,.152,.071,.07,-.49),l("led",0,1.052,.199,.128,.042,.007,-.49);for(let x=0;x<6;x++)l("black",-.049+x*.019,1.052,.204,.008,.019,.005,-.49);b($),l("black",0,.238,-.058,.394,.089,.653),l(M,0,.326,-.36,.28,.109,.31,.61),e(M,0,.509,.318,.227,.21,.478,-.074),e("black",0,.68,.295,.212,.091,.422,-.063),e("rubber",0,.703,.297,.199,.082,.411,-.064),e("alarm",0,.59,.751,.135,.046,.034),l("ivory",0,.449,.813,.162,.103,.015,-.24);for(let x=0;x<7;x++)l("black",-.066+.022*x,.448,.823,.012,.04,.008,-.24);for(const x of[-1,1]){n("metal",[x*.084,.26,.59],[x*.084,.32,.032],.032),n("metal",[x*.12,.26,.59],[x*.12,.627,.46],.021),n("rebar",[x*.18,.702,.584],[x*.18,.817,.856],.016);for(let C=0;C<8;C++)h("metal",x*.121,.338+C*.022,.57-C*.008,.026,.005),l("black",x*.213,.464,.209+C*.027,.009,.055,.013,-.4);n(V,[x*.219,.551,.115],[x*.219,.566,.451],.008),l("rubber",x*.192,.275,-.11,.088,.018,.267)}for(let x=0;x<5;x++)n("metal",[-.18,.759+x*.014,.76+x*.024],[.18,.759+x*.014,.76+x*.024],.009);if(F){l("midnight",0,.407,.043,.36,.24,.21);for(let x=0;x<4;x++)l("led",0,.421+x*.024,-.066,.096,.011,.007)}else{n("metal",[.148,.211,.185],[.148,.343,.807],.065,16),n("black",[.148,.343,.807],[.148,.352,.845],.044);for(let x=0;x<6;x++)l("metal",0,.317+.023*x,.06,.306,.013,.191)}return b(Y),q}function s(){const F=d("Skyway · Xe đạp điện"),{frame:M,steer:V}=F;h("rubber",0,0,0,.294,.033),h("metal",0,0,0,.263,.012),n("midnight",[-.048,0,0],[.048,0,0],.074,20),n("metal",[-.079,0,0],[.079,0,0],.018),h("metal",-.058,0,0,.094,.009);for(let x=0;x<8;x++){const C=x*.25*oe,z=Math.cos(C),w=Math.sin(C);n("ash",[-.058,.063*z,.063*w],[-.058,.092*z,.092*w],.007,5),n("black",[-.068,.094*z,.094*w],[-.065,.094*z,.094*w],.004,5)}for(let x=0;x<32;x++){const C=x*oe/16;l("black",x%2?.013:-.013,.322*Math.cos(C),.322*Math.sin(C),.018,.006,.012,C)}for(const x of[-1,1]){h("cream",x*.029,0,0,.28,.003),h("brass",x*.046,0,0,.064,.005);for(let C=0;C<12;C++){const z=(C*2+(x+1)/2)*oe/12,w=z+(C%2?-.44:.44);n("metal",[x*.033,.067*Math.cos(w),.067*Math.sin(w)],[0,.26*Math.cos(z),.26*Math.sin(z)],.0022,4)}l("mustard",0,x*.218,0,.014,.023,.068)}p(F,.327);for(const x of[-1,1]){n("mustard",[x*.064,.327,0],[x*.054,.71,.055],.017),n("metal",[x*.054,.71,.055],[0,.755,.074],.016),n("black",[0,.795,.078],[x*.099,.778,.002],.009,6),n("metal",[0,.985,.119],[x*.218,1.023,.166],.014),n("rubber",[x*.206,1.023,.166],[x*.334,1.023,.166],.021),n("brass",[x*.33,1.023,.166],[x*.338,1.023,.166],.022),n("metal",[x*.186,1.023,.159],[x*.278,1.008,.111],.006);const C=new xt([[x*.195,1.018,.147],[x*.12,.972,.042],[x*.071,.823,.064],[x*.063,.454,.026]].map(z=>ee(...z)));g("rubber",new wt(C,9,.004,4)),n("rebar",[x*.064,.327,0],[x*.086,.741,-.122],.007,6);for(const z of[-.245,.002])n("black",[x*.151,.742,z],[x*.151,.95,z],.007,6)}n("black",[0,.713,.055],[0,.986,.119],.022),l("midnight",-.058,.416,.025,.035,.052,.061,-.23),l("brass",-.079,.424,.026,.008,.029,.039,-.23),n("metal",[-.059,.418,.042],[-.059,.451,.025],.011,6);for(const x of[-1,1]){for(let C=0;C<5;C++){const z=x*(.222+C*.022);n("black",[z,1.023,.166],[z+x*.005,1.023,.166],.022,8)}l("midnight",x*.203,1.028,.163,.042,.047,.049),l(x===1?"red":"green",x*.203,1.039,.189,.026,.014,.007)}h("paint",0,.327,0,.344,.013,oe),l("paint",0,.74,-.121,.313,.022,.257);for(const x of[.78,.83,.88,.945])for(const C of[-1,1])l("metal",C*.151,x,-.121,.008,.008,.25),l(x===.945?"mustard":"metal",0,x,-.121+C*.124,.31,.009,.009);for(let x=-3;x<=3;x++){l("metal",x*.04,.843,-.245,.004,.205,.004);for(const C of[-1,1])l("metal",C*.151,.843,-.121+.031*x,.004,.205,.004)}n("midnight",[0,.765,-.218],[0,.765,-.264],.047,16),n("led",[0,.765,-.265],[0,.765,-.271],.038,16),l("black",0,1.015,.111,.118,.074,.033,-.64),l("glass",0,1.026,.125,.108,.065,.005,-.64);for(let x=0;x<5;x++)l(x===4?"ash":"led",x*.019-.038,1.038,.124,.013,.019,.005,-.64);b(V),l("ember",.047,0,0,.094,.006,.006,-.64),F.gauge=b(V),F.gauge.name="Én · speed",F.gauge.position.set(-.047,1.012,.139),n("black",[0,0,0],[.074,0,.007],.007,8),n("metal",[.054,0,.005],[.081,0,.011],.008,8);const q=b(V);F.levers=[q,q.clone()],V.add(F.levers[1]),F.levers.forEach((x,C)=>{x.scale.x=C?1:-1,x.position.set((C?1:-1)*.271,1.009,.113)}),h("paint",0,.327,.59,.344,.013,oe);for(const x of[-1,1]){n("midnight",[x*.064,.327,.59],[x*.051,.306,0],.016),n("paint",[x*.065,.327,.59],[x*.035,.713,.126],.013),n("metal",[x*.026,.669,.101],[x*.086,.704,.328],.009),n("metal",[x*.065,.327,.59],[x*.086,.704,.76],.008),n("metal",[x*.086,.704,.76],[x*.086,.704,.311],.009),n("black",[x*.047,.702,.751],[x*.047,.67,.809],.009,6),l("navy",x*.132,.561,.62,.122,.262,.311,-.112),l("mustard",x*.132,.657,.61,.131,.085,.318,-.112),n("rubber",[x*.133,.686,.44],[x*.133,.686,.78],.027),n("mustard",[x*.133,.686,.774],[x*.133,.686,.784],.019),l("midnight",x*.132,.46,.624,.126,.05,.314,-.112),l("ivory",x*.132,.491,.786,.09,.024,.006,-.112);for(const C of[.515,.694])l("black",x*.2,.62,C,.012,.155,.024,-.112),l("brass",x*.207,.572,C+.005,.006,.03,.032)}for(let x=0;x<6;x++)l("metal",0,.702,.324+x*.088,.19,.012,.022);l("black",0,.67,.808,.177,.052,.034),l("alarm",0,.671,.828,.132,.027,.008),n("metal",[0,.306,0],[0,.863,.151],.02),n("paint",[0,.306,0],[0,.724,.113],.032),n("metal",[-.088,.307,0],[.087,.307,0],.042,12),l("midnight",-.058,.403,.55,.035,.051,.057,.27),l("brass",-.079,.413,.552,.008,.027,.036,.27),n("metal",[-.058,.402,.545],[-.064,.358,.554],.011,6),g("rubber",new wt(new xt([ee(-.069,.411,.548),ee(-.054,.53,.347),ee(-.034,.723,.094),ee(-.033,.796,-.46)]),12,.005,5)),g("red",new wt(new xt([ee(.041,.429,-.078),ee(.035,.351,.078),ee(.051,.353,.505),ee(.06,.327,.59)]),12,.005,5)),n("mustard",[0,.69,.104],[0,.731,.115],.034),e("black",0,.849,.158,.083,.032,.1),e("rubber",0,.873,.186,.091,.025,.099),e("rubber",0,.875,.074,.045,.022,.102,-.054),n("paint",[0,.306,0],[0,.728,-.52],.048,12),n("mustard",[0,.403,-.119],[0,.598,-.36],.052,12),n("paint",[0,.697,-.533],[0,.869,-.494],.037),n("cream",[0,.743,-.523],[0,.785,-.513],.038),n("midnight",[0,.485,.051],[0,.821,-.505],.019),l("black",0,.559,-.224,.121,.087,.378,.682),l("navy",0,.573,-.213,.124,.069,.326,.682),l("rust",0,.452,-.091,.132,.092,.031,.682),l("cream",0,.645,-.317,.124,.074,.032,.682),n("metal",[-.064,.571,-.217],[-.073,.571,-.217],.018,8),n("brass",[-.073,.571,-.217],[-.075,.571,-.217],.009,8),n("black",[-.066,.303,.093],[-.084,.303,.093],.024,8),n("metal",[-.082,.303,.093],[-.082,.322,.377],.008,6),l("rubber",-.082,.322,.387,.024,.029,.05);for(const x of[-1,1]){l("metal",x*.063,.641,-.289,.008,.053,.022,.682);for(let C=0;C<4;C++)l("led",x*.064,.52+C*.012,-.15-C*.015,.005,.015,.009,.682)}h("black",.081,.327,.59,.043,.008);for(const x of[-1,1])n("rubber",[.081,.306+x*.097,0],[.081,.327+x*.043,.59],.005,6);b(M),l("alarm",0,0,0,.16,.043,.012),F.stop=b(M),F.stop.name="Én · brake lamp",F.stop.position.set(0,.669,.833),h("black",.081,0,0,.097,.009);for(let x=0;x<5;x++){const C=x*oe*.4;n("metal",[.081,0,0],[.081,.097*Math.cos(C),.097*Math.sin(C)],.009,6)}n("metal",[-.117,0,0],[.117,0,0],.027);for(const x of[-1,1])n("black",[x*.102,0,0],[x*.102,x*.167,0],.012),n("metal",[x*.102,x*.167,0],[x*.148,x*.167,0],.009);F.crank=b(M),F.crank.name="crank",F.crank.position.y=.306,l("rubber",0,0,0,.092,.024,.074),l("mustard",0,0,.038,.062,.012,.004);const Y=b(F.crank),$=Y.clone();return Y.position.set(.148,.167,0),$.position.set(-.148,-.167,0),F.crank.add($),F.pedals=[$,Y],F}function o(F){const M=F.root.clone();M.name="Skyway · Xe máy điện",r.add(M);const V=M.getObjectByName("frame");l("midnight",0,.863,.701,.371,.159,.264),l("mustard",0,.944,.701,.382,.036,.275),l("rubber",0,.921,.702,.38,.012,.273),l("metal",0,.905,.845,.061,.047,.009),l("alarm",0,.828,.835,.254,.018,.005);for(const q of[-1,1]){l("cream",q*.191,.864,.701,.008,.027,.216),e("mustard",q*.2,.504,.328,.031,.096,.232,-.06);for(const Y of[.267,.313])l("ivory",q*.231,.509,Y,.004,.092,.022,.54);l("led",q*.231,.473,.41,.006,.013,.122)}return b(V),{root:M,frame:V,steer:M.getObjectByName("steer"),back:M.getObjectByName("back"),front:M.getObjectByName("front")}}function a(){const F=new pe;F.name="Skyway · carriage bank",r.add(F),l("black",0,-.091,0,1.17,.154,2.14),l("metal",0,-.012,0,2*ut.halfWidth-.006,.024,2*ut.halfLength-.006);for(const S of[-1,1]){l("mustard",S*.554,-.041,0,.084,.09,2.18),l("mustard",0,-.041,S*1.052,1.024,.09,.076),l("rubber",S*.332,.002,0,.279,.004,1.968),l("black",S*.114,.002,0,.017,.004,1.955),l("metal",S*.489,-.121,0,.145,.133,2.032);for(const D of[-.82,0,.82])l("ember",S*.557,.006,D,.03,.005,.251),l("ember",S*.5975,-.046,D,.005,.021,.254);for(let D=-5;D<=5;D++)l("ash",S*.332,.005,D*.183,.235,.003,.021);for(const D of[-.929,.929])n("brass",[S*.558,.003,D],[S*.558,.008,D],.018,6)}n("midnight",[0,-.244,0],[0,-.163,0],.312,12),n("brass",[0,-.249,0],[0,-.211,0],.269,12);const M=b(F),V=K1.map(S=>{const D=S.id?M.clone():M;return D.name="Skyway · berth "+S.number,S.id&&F.add(D),D.position.set(S.deckX,S.y-ut.drop,S.deckZ),D.rotation.y=S.yaw,D}),q=new pe;F.add(q),q.visible=!1;const Y=5;for(let S=0;S<Y;S++){const D=S/Y,R=(S+1)/Y,G=.194-.021*S;n(S?"metal":"midnight",[0,D,0],[0,R,0],G,10),n("rust",[0,R-.008,0],[0,R-.002,0],G+.028,10),n("brass",[0,R-.002,0],[0,R,0],G+.024,10)}const $=b(q);$.name="Skyway · ram",n("metal",[0,0,0],[0,1,0],.098,8),n("mustard",[0,0,0],[0,.52,0],.135,8),n("black",[0,.44,0],[0,.471,0],.14,8);const x=b(q);x.name="Skyway · transfer arm";const C=ee(0,1,0),z=ee(0,0,0);for(const S of[-1,1]){for(const D of[-.81,.81])n("black",[.54*S,0,D],[.54*S,.394,D],.028,7),n("metal",[.54*S,.388,D],[.54*S,.793,D],.018,7),n("mustard",[.54*S,.35,D],[.54*S,.412,D],.032,7);n("mustard",[.54*S,.793,-.83],[.54*S,.793,.83],.027,8),n("black",[.54*S,.793,-.368],[.54*S,.793,.368],.029,8),n("metal",[.54*S,.38,-.81],[.54*S,.38,.81],.016,6);for(const D of[-.74,.74])l("ember",S*.54,.814,D,.042,.019,.081)}const w=b(q);w.name="Skyway · interlocks";let P=null;function j(S){const D=V[S.id];D.position.set(S.deckX,S.y-ut.drop,S.deckZ),D.rotation.y=S.yaw}return S=>{const D=S!=null&&S.lift?S.station:null;if(P&&P!==D&&j(P),q.visible=!!D,P=D,!D)return;const R=V[D.id],G=qo(D);R.position.set(S.x,S.y,S.z),R.rotation.y=S.yaw;const E=Math.max(0,S.y-G);$.visible=E>.613,$.position.set(D.x,G,D.z),$.scale.y=Math.max(.001,E-.61),x.visible=E>.225,x.position.set(D.x,S.y-.61,D.z),z.set(S.x-D.x,.401,S.z-D.z),x.scale.y=z.length(),x.quaternion.setFromUnitVectors(C,z.normalize());const Z=Math.max(0,Math.min(1,E/.54,(D.y-ut.drop-S.y)/.54));w.visible=Z>.012,w.scale.y=Math.max(.001,Z*Z*(3-2*Z)),w.position.copy(R.position),w.rotation.y=S.yaw}}function c(F,M){var w;const{root:V,frame:q,steer:Y,back:$,front:x,crank:C,pedals:z}=F;if(V.visible=!0,V.position.set(M.x,M.y,M.z),V.rotation.set(M.grade||0,M.yaw,0,"YXZ"),q.rotation.z=M.lean,Y.rotation.y=M.bar,$.rotation.x=x.rotation.x=M.spin,C){C.rotation.x=M.crank,z[0].rotation.x=z[1].rotation.x=-M.crank;const P=H(M,((w=t.uniforms.time)==null?void 0:w.value)??0);F.gauge.scale.x=Math.max(.02,Math.min(1,M.speed/9)),F.levers[0].rotation.y=.4*P,F.levers[1].rotation.y=-.4*P,F.stop.visible=P>.2&&M.phase!=="mount"}}const f=jn.map((F,M)=>u(M));function k(F,M){function V(x,C,z=!1){const w=m.length;C();for(let P=w;P<m.length;P++)m[P].o.joint=4+x+(z?3:0)}function q(x){l("metal",0,.823,.655,x,.042,.36);for(const C of[-1,1])n("metal",[C*.133,.67,.68],[C*.175,.821,.763],.014,4)}function Y(x,C,z,w,P,j,S,D=0){g(x,(M?new Ue(1,7,4):new yo(1,0)).scale(P,j,S).rotateZ(D).translate(C,z,w))}function $(x,C){if(l(x,0,C,.654,.516,.172,.342),l(x,0,C+.087,.654,.542,.026,.365),!!M){l("midnight",0,C+.008,.828,.471,.083,.007);for(let z=-4;z<=4;z++)l(x,.053*z,C+.008,.833,.022,.094,.007);for(const z of[-1,1])l("black",z*.259,C+.019,.654,.005,.045,.117)}}F==="motorbike"?(V(0,()=>{q(.521),n("tarp",[-.292,.938,.634],[.292,.938,.634],.105,M?10:6);for(const x of[-1,1])l("navy",x*.225,.644,.575,.149,.333,.359,-.067),l("mustard",x*.225,.739,.571,.165,.127,.362,-.067),l("chalk",x*.225,.595,.763,.109,.023,.008,-.067),n("black",[x*.162,.938,.634],[x*.19,.938,.634],.11,M?10:6),M&&(n("midnight",[x*.292,.938,.634],[x*.297,.938,.634],.065,8),l("rubber",x*.176,.876,.746,.026,.143,.012),l("brass",x*.176,.873,.755,.035,.028,.01),l("black",x*.225,.725,.761,.03,.167,.015,-.067),l("metal",x*.225,.699,.77,.041,.034,.01))}),V(1,()=>{q(.484),l("cardboard",0,.96,.653,.504,.231,.367),l("cardboard",.014,1.16,.644,.413,.168,.344),l("cream",0,.962,.839,.069,.222,.005),l("cream",.014,1.158,.819,.061,.16,.005),l("cream",.014,1.246,.644,.061,.005,.342);for(const x of[-1,1])if(n("red",[x*.211,.815,.846],[x*.143,1.248,.821],.01,4),l("red",x*.143,1.248,.644,.018,.012,.358),M){n("red",[x*.211,.815,.459],[x*.143,1.248,.465],.01,4),l("ivory",x*.253,.964,.632,.006,.089,.148);for(const C of[-1,1])l("black",x*.258,.965+C*.017,.624,.004,.012,.109)}})):F==="scooter"?(V(0,()=>{q(.534),$("red",.93);for(const x of[-1,1])l("linen",x*.187,.935,.842,.018,.238,.012),Y("plant",x*.114,1.089,.659,.145,.124,.165),Y("leaves",x*.226,1.114,.661,.084,.186,.062,-x*.67);for(let x=0;x<(M?9:5);x++){const C=x*2.4,z=Math.cos(C)*(.09+.117*(x%2)),w=.643+Math.sin(C)*.129,P=1.214+.051*Math.sin(C*.6)-.053*(x%2);Y(x%3?"yellow":"orange",z,P,w,.083,.074,.084),M&&n("green",[.83*z,1.032,w],[z,P,w],.009,4)}}),V(1,()=>{l("black",0,.641,-.692,.343,.015,.258),Y("fabric",0,.749,-.705,.172,.128,.125),Y("leaves",-.096,.841,-.728,.085,.126,.061,.35),Y("cream",.104,.805,-.692,.056,.115,.063,-.31);for(const x of[-1,1])n("metal",[x*.079,.598,-.528],[x*.146,.643,-.744],.009,4),l("brass",x*.169,.714,-.811,.01,.156,.011),l("brass",x*.169,.79,-.688,.01,.012,.259);if(l("brass",0,.79,-.814,.341,.016,.012),M){for(let x=-3;x<=3;x++)l("metal",x*.044,.714,-.811,.005,.152,.006);for(const x of[.684,.738])l("metal",0,x,-.814,.342,.007,.006)}},!0)):(V(0,()=>{q(.549);for(const x of[-1,1]){const C=x*.132;if(n("tarp",[C,.844,.668],[C,1.144,.668],.127,M?10:6),Y("tarp",C,1.142,.668,.131,.097,.131),n("tarp",[C,1.211,.668],[C,1.27,.668],.046,6),n("ivory",[C,1.264,.668],[C,1.294,.668],.052,6),M){for(const z of[.875,1.086])n("bluePaint",[C,z,.668],[C,z+.018,.668],.131,10);l("black",x*.266,.988,.664,.013,.044,.238),l("metal",x*.265,.906,.775,.018,.191,.016)}}l("black",0,.988,.793,.54,.044,.017),l("cream",0,.99,.806,.123,.062,.01)}),V(1,()=>{q(.542),$("green",.93),$("green",1.116),l("tarp",0,1.232,.655,.548,.061,.369);for(const x of[-1,1])l("mustard",x*.156,1.04,.847,.019,.454,.012),l("mustard",x*.156,1.269,.654,.019,.011,.393),M&&l("metal",x*.156,1.113,.856,.033,.042,.011)}),V(2,()=>{q(.43),l("paint",0,.994,.694,.457,.309,.352),l("black",0,1.144,.694,.464,.018,.364),l("chalk",0,1.162,.694,.469,.024,.366),l("chalk",0,1.038,.874,.452,.051,.009);for(const x of[-1,1])l("chalk",.23*x,1.038,.694,.009,.051,.356),y(.164*x,.927,.874,.074,.043,.011),M&&(l("black",.147*x,.996,.881,.019,.311,.008),l("metal",.147*x,1.078,.887,.04,.042,.009),l("rubber",.147*x,1.176,.694,.019,.009,.37))}))}function y(...F){l("alarm",...F),m[m.length-1].o.stop=!0}function A(F,M){var z0;const V=F==="motorbike",q=M?10:6,Y=(e0,m0,g0,F0,W0,h0,U0,y0=0)=>g(e0,new Ue(1,q,M?6:4).scale(W0,h0,U0).rotateX(y0).translate(m0,g0,F0)),$=(e0,m0,g0,F0,W0,h0=oe*2)=>g(e0,new Ut(F0,W0,M?6:4,M?20:12,h0).rotateY(oe/2).translate(0,m0,g0)),x=e0=>{if($("rubber",.26,e0,.206,.054),M){$("metal",.26,e0,.15,.013),l("mustard",0,.378,e0,.027,.036,.023);for(let m0=0;m0<6;m0++){const g0=m0*oe/3;n("metal",[0,.26,e0],[0,.26+.15*Math.cos(g0),e0+.15*Math.sin(g0)],.012,4)}}n("black",[-.06,.26,e0],[.06,.26,e0],M?.085:.161,q),M&&n("brass",[-.086,.26,e0],[.086,.26,e0],.03,8)};x(.59);const C=m.length;x(-.59);const z=m.length;$("paint",.26,-.59,.298,V?.021:.046,oe);for(const e0 of[-1,1])n(V?"brass":"metal",[e0*.079,.26,-.59],[e0*.065,.94,-.45],.024,6),n("rubber",[0,.991,-.448],[e0*.33,1.01,-.424],.022,6),M&&(n("metal",[e0*.079,.26,-.59],[e0*.074,.448,-.55],.03,6),n("metal",[e0*.19,1.013,-.434],[e0*.297,1.163,-.52],.008,4),Y("black",e0*.297,1.163,-.523,.066,.045,.021),Y("metal",e0*.297,1.163,-.509,.059,.036,.012),n("black",[e0*.069,.921,-.485],[e0*.154,.919,-.53],.013,4),Y("ember",e0*.155,.919,-.54,.029,.024,.036));if(V)n("metal",[-.082,.789,-.47],[.082,.789,-.47],.023,6),n("midnight",[0,.94,-.425],[0,.94,-.612],.116,q),n("metal",[0,.94,-.611],[0,.94,-.641],.119,M?16:10),n("bulb",[0,.94,-.642],[0,.94,-.65],.093,M?16:10),M&&l("black",0,.94,-.651,.19,.01,.005);else if(Y("paint",0,.684,-.472,.173,.312,.089,.243),Y("paint",0,.956,-.517,.177,.104,.11),l("black",0,.944,-.602,.275,.095,.065),l("led",0,.95,-.638,.237,.048,.014),M){l("metal",0,.948,-.651,.024,.066,.014);for(const e0 of[-1,1])l("chalk",e0*.066,.697,-.556,.028,.196,.012,.24)}const w=m.length;Y("rubber",0,.706,.311,.188,.079,.414,-.071),l("black",0,.633,.588,.319,.094,.29),l("alarm",0,.616,.748,.178,.046,.051),y(0,.658,.739,.287,.019,.026);for(const e0 of[-1,1])n("metal",[e0*.084,.26,.59],[e0*.078,.326,.006],.032,6),n("black",[e0*.092,.26,.59],[e0*.118,.624,.408],.024,6),M&&(n("metal",[e0*.094,.29,.575],[e0*.109,.513,.463],.032,6),l("rubber",e0*.198,.261,-.085,.095,.03,.137),Y("ember",e0*.144,.601,.719,.027,.022,.036));if(V){Y("paint",0,.684,-.197,.162,.139,.266,-.211),Y("paint",0,.554,.264,.154,.134,.291,-.092),l("black",0,.431,-.066,.22,.224,.27),n("metal",[.13,.211,.171],[.13,.383,.801],.065,q);for(const e0 of[-1,1])n("black",[e0*.073,.315,-.196],[e0*.063,.798,-.444],.023,6),n("black",[e0*.117,.292,-.162],[e0*.141,.651,.331],.021,6),M&&(n("metal",[e0*.107,.358,-.117],[e0*.197,.26,-.085],.016,5),n("chalk",[e0*.152,.711,-.289],[e0*.162,.693,-.191],.012,5),n("chalk",[e0*.162,.693,-.191],[e0*.14,.672,-.064],.012,5),n("metal",[e0*.149,.677,.45],[e0*.14,.788,.687],.011,5));if(M){n("metal",[0,.799,-.227],[0,.835,-.227],.041,10),n("black",[.13,.375,.779],[.13,.39,.817],.043,10),n("copper",[.08,.419,-.203],[.13,.211,.171],.027,8),n("metal",[-.138,.369,.086],[.138,.369,.086],.098,10);for(let e0=0;e0<5;e0++)l("metal",0,.384+.027*e0,-.086,.272,.011,.249)}}else if(l("black",0,.238,-.058,.394,.083,.65),l("paint",0,.365,-.309,.265,.137,.345,.91),Y("paint",0,.487,.278,.224,.207,.471,-.109),l("midnight",0,.41,.06,.339,.238,.202),M)for(const e0 of[-1,1]){n("chalk",[e0*.218,.521,.19],[e0*.225,.509,.313],.012,5);for(let m0=0;m0<4;m0++)l("black",e0*.22,.465,.263+m0*.026,.009,.049,.009,-.47)}if(M){l("black",0,.552,.693,.111,.109,.031,-.21),l("ivory",0,.512,.721,.149,.096,.021,-.21);for(let e0=-2;e0<=2;e0++)l("black",.023*e0,.512,.731,.012,.039,.008,-.21)}k(F,M);let P=0,j=0;for(const{g:e0}of m)P+=e0.attributes.position.count,j+=((z0=e0.index)==null?void 0:z0.count)??e0.attributes.position.count;const S=new ct,D=new Uint16Array(j),R=new Wn(P*3,3),G=new xn(P*4,4,!0),E=new S1(P*4,4),Z=new xn(P*4,4),K=new Ae,t0=e0=>Math.round(Math.sqrt(e0)*255);let o0=0,l0=0;for(let e0=0;e0<m.length;e0++){const{mat:m0,g:g0,o:F0}=m[e0],W0=m0===$t.paint?-2:m0===$t.chalk?-3:-1,h0=F0.joint??(e0<C?1:e0<z?2:e0<w?3:0),{position:U0,normal:y0}=g0.attributes;K.set("#"+m0[1]);const O0=t0(K.r),_0=t0(K.g),ce=t0(K.b),X0=Math.round((m0[2]||0)*100),ft=F0.stop?6:m0[3]||0;for(let S0=0;S0<U0.count;S0++){const ye=o0+S0;R.setXYZ(ye,U0.getX(S0),U0.getY(S0),U0.getZ(S0)),G.setXYZ(ye,y0.getX(S0),y0.getY(S0),y0.getZ(S0)),E.setXYZW(ye,O0,_0,ce,m0[0]),Z.setXYZW(ye,W0,h0,X0,ft)}if(g0.index)for(const S0 of g0.index.array)D[l0++]=o0+S0;else for(let S0=0;S0<U0.count;S0++)D[l0++]=o0+S0;o0+=U0.count}return S.setAttribute("position",R),S.setAttribute("normal",G),S.setAttribute("tint",E),S.setAttribute("params",Z),S.setIndex(new Yt(D,1)),m.length=0,S}const N=["e13928","69d0bd","ffac38","f5ead3","244e73","ff7f28","b9c2b4","cc8d55","af2441","4f91c2","ffcb6c","32434b","1fa276","f8dcab","29343d","fb8c38","277ca2","6c4358","9e3023","f5b624","335947","ebcc91","93aa8b","a13a56","2b626d","ce9356","8193be","dd5944","595c68","ede6b1","cb5033","7bb2b5"].map(F=>new Ae("#"+F)),I=new WeakMap;function H(F,M){let V=I.get(F);V||(V={time:M,speed:F.speed,until:-1},I.set(F,V));const q=M-V.time;return q<0||q>.25?V.until=-1:q>0&&V.speed-F.speed>1.1*q&&(V.until=M+.21),V.time=M,V.speed=F.speed,F.speed<.16?1:Math.max(0,Math.min(1,(V.until-M)/.09))}function U(){const M=[Object.create(null),Object.create(null)],V=[],q=new we({glslVersion:t.glslVersion,uniforms:t.uniforms,side:t.side,vertexShader:`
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
    }`});function Y(j,S,D){const R=new fn(S,D,32);return R.name=j,R.count=0,R.visible=!1,R.instanceMatrix.setUsage(Ce),R.frustumCulled=!1,r.add(R),R}const $=v.material.clone();$.vertexShader=$.vertexShader.replace("modelViewMatrix*vec4","modelViewMatrix*instanceMatrix*vec4");const x=Y("Skyway · contacts",v.geometry,$);function C(j,S){const D=M[+S];if(D[j.kind])return D[j.kind];const R=j.kind+(S?".near":".far"),G=Y("Skyway · "+R,A(j.kind,S),q),E=Z=>new Ct(new Float32Array(Z*32),Z).setUsage(Ce);return G.geometry.setAttribute("drive",E(4)),G.geometry.setAttribute("payload",new Ct(new Uint8Array(32),1).setUsage(Ce)),G.instanceColor=E(3),V.push(G),D[j.kind]=G,G}const z=new re,w=new lt(0,0,0,"YXZ");function P(j){j.visible=j.count>0,j.visible&&(j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0,j.geometry.attributes.drive.needsUpdate=!0,j.geometry.attributes.payload.needsUpdate=!0))}return j=>{var D;const S=((D=t.uniforms.time)==null?void 0:D.value)??0;x.count=0;for(const R of V)R.count=0;if(j){for(const R of j.traffic)if(R.visible){const G=(j.x-R.x)**2+(j.y-R.y)**2+(j.z-R.z)**2,E=C(R,G<169),Z=E.count++;z.makeRotationFromEuler(w.set(R.grade,R.yaw,R.lean)).setPosition(R.x,R.y,R.z),E.setMatrixAt(Z,z),E.setColorAt(Z,N[R.style]),E.geometry.attributes.drive.setXYZW(Z,Math.cos(R.spin),Math.sin(R.spin),Math.sin(R.bar),H(R,S)),E.geometry.attributes.payload.setX(Z,R.style%3),z.makeRotationFromEuler(w.set(R.grade,R.yaw,0)).setPosition(R.x,R.y+.012,R.z),x.setMatrixAt(x.count++,z)}}P(x);for(const R of V)P(R)}}let T,L,O,W;const _=a(),B=Ua(r,t.uniforms,N,H);function X(F,M,V){if((F==null?void 0:F.phase)==="dismount"){if((W==null?void 0:W.station)!==F.station){const{station:P,x:j,y:S,z:D,yaw:R,dir:G,pedal:E,spin:Z,crank:K}=F;W={station:P,x:j,y:S,z:D,yaw:R,dir:G,pedal:E,spin:Z,crank:K,lean:0,bar:0,speed:0,phase:"up",clock:0,lift:!0}}return W.time=V,W.ready=V+1,F}if(F||!M||!W||V<W.time)return W=null,F;const q=W.station,Y=Math.cos(q.dockYaw),$=Math.sin(q.dockYaw),x=M.x-q.x,C=M.z-q.z,z=Math.abs(x*Y-C*$),w=Math.abs(x*$+C*Y);return W.y<M.y+1.8&&z<.35&&w<1||(W.clock||V>=W.ready&&(z>ut.halfWidth+.25||w>ut.halfLength+.25))&&(Bo(W,Math.min(.1,V-W.time)),!W.lift)?(W=null,null):(W.time=V,W)}return(F,M=0,V,q)=>{var C,z;const Y=(C=F==null?void 0:F.bike)!=null&&C.sky?F.bike:null,$=(z=F==null?void 0:F.fleet)==null?void 0:z.bikes;if($)for(let w=0;w<f.length;w++)$[w]===Y?f[w].root.visible=!1:c(f[w],$[w]);T&&(T.root.visible=!1),L&&(L.root.visible=!1);const x=X(Y,F==null?void 0:F.p,M);_(x),Y!=null&&Y.traffic?(O??(O=U()))(Y):O==null||O(null),B(Y,M,V,q),x&&c(x.pedal?T??(T=s()):L??(L=o(f[1])),x)}}const Ht=new j0;function ge(r,t,i,m,g,b){const l=2*Math.PI*g/4,e=Math.max(b-2*g,0),n=Math.PI/4;Ht.copy(t),Ht[m]=0,Ht.normalize();const h=.5*l/(l+e),v=1-Ht.angleTo(r)/n;return Math.sign(Ht[i])===1?v*h:e/(l+e)+h+h*(1-v)}class t1 extends de{constructor(t=1,i=1,m=1,g=2,b=.1){const l=g*2+1;if(b=Math.min(t/2,i/2,m/2,b),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:m,segments:g,radius:b},l===1)return;const e=this.toNonIndexed();this.index=null,this.attributes.position=e.attributes.position,this.attributes.normal=e.attributes.normal,this.attributes.uv=e.attributes.uv;const n=new j0,h=new j0,v=new j0(t,i,m).divideScalar(2).subScalar(b),d=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,s=d.length/6,o=new j0,a=.5/l;for(let c=0,f=0;c<d.length;c+=3,f+=2)switch(n.fromArray(d,c),h.copy(n),h.x-=Math.sign(h.x)*a,h.y-=Math.sign(h.y)*a,h.z-=Math.sign(h.z)*a,h.normalize(),d[c+0]=v.x*Math.sign(n.x)+h.x*b,d[c+1]=v.y*Math.sign(n.y)+h.y*b,d[c+2]=v.z*Math.sign(n.z)+h.z*b,p[c+0]=h.x,p[c+1]=h.y,p[c+2]=h.z,Math.floor(c/s)){case 0:o.set(1,0,0),u[f+0]=ge(o,h,"z","y",b,m),u[f+1]=1-ge(o,h,"y","z",b,i);break;case 1:o.set(-1,0,0),u[f+0]=1-ge(o,h,"z","y",b,m),u[f+1]=1-ge(o,h,"y","z",b,i);break;case 2:o.set(0,1,0),u[f+0]=1-ge(o,h,"x","z",b,t),u[f+1]=ge(o,h,"z","x",b,m);break;case 3:o.set(0,-1,0),u[f+0]=1-ge(o,h,"x","z",b,t),u[f+1]=1-ge(o,h,"z","x",b,m);break;case 4:o.set(0,0,1),u[f+0]=1-ge(o,h,"x","y",b,t),u[f+1]=1-ge(o,h,"y","x",b,i);break;case 5:o.set(0,0,-1),u[f+0]=ge(o,h,"x","y",b,t),u[f+1]=1-ge(o,h,"y","x",b,i);break}}static fromJSON(t){return new t1(t.width,t.height,t.depth,t.segments,t.radius)}}const gt=Math.PI,bt=2*gt,Fa=(...r)=>new j0(...r),Va=["Pelvis","Chest","Head","L thigh","L shin","L foot","R thigh","R shin","R foot","L arm","L forearm","L hand","R arm","R forearm","R hand"];function ao(r=3209){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}function se(r,t,i){const m=[],g=[],b=[];for(let e=0;e<=t;e++)for(let n=0;n<=r;n++){const h=n/r,v=e/t,[d,p,u,s=h,o=v]=i(h,v);if(m.push(d,p,u),g.push(s,o),n&&e){const a=e*(r+1)+n;b.push(a-r-2,a-r-1,a,a-r-2,a,a-1)}}const l=new ct;return l.setAttribute("position",new Ke(m,3)),l.setAttribute("uv",new Ke(g,2)),l.setIndex(b),l.computeVertexNormals(),l}function P1(r,t){const i=Math.min(r.length-2,Math.floor(t*(r.length-1))),m=t*(r.length-1)-i;return Array.from({length:Math.max(r[i].length,r[i+1].length)},(g,b)=>M1.lerp(r[i][b]??0,r[i+1][b]??0,m))}function Ln(r,t){const m=document.createElement("canvas");m.width=m.height=512;const g=m.getContext("2d"),b=g.createImageData(512,512),l=ao(r);for(let n=0;n<b.data.length;n+=4){const h=n/4%512,v=n/4/512|0,d=174+60*l()+14*Math.sin(h*1.57+v*.54)+10*Math.sin(v*1.57)-(h%32<1||v%32<1?16:0);b.data.set([d,d,d,255],n)}g.putImageData(b,0,0);for(let n=0;n<4500;n++){g.fillStyle=l()<.7?"rgba(22,19,17,.39)":"rgba(255,255,255,.63)";const h=l()*512,v=l()*512;if(g.fillRect(h,v,l()*1.3,1+l()*3),t&&n%28===0){g.fillStyle="rgba(20,31,36,.64)";for(let d=0;d<38;d++)g.fillRect(h+(l()-.5)*l()*25,v+(l()-.5)*l()*37,1+l()*3,l()*6)}}const e=new cn(m);return e.wrapS=e.wrapT=Xn,e.anisotropy=4,e}function Ea(r){const t=Ln(201,!1),i=Ln(523,!0),m=(b,l,e,n=0,h=null,v={})=>new $n({name:b,color:l,roughness:e,metalness:n,map:h,side:rt,...v}),g=(b,l,e=.59,n=t)=>m(b,l,e,0,n,{bumpMap:n,bumpScale:62e-5,roughnessMap:n});return{face:m("Lan · complexion",16777215,.67,0,r,{bumpMap:t,bumpScale:13e-5}),skin:m("Skin",13077875,.71),nail:m("Nail bed",13735812,.48),lip:m("Lip seam",7486514,.65),hair:m("Black hair",1052176,.47),silk:m("Sheen",2234394,.44),strand:m("Flyaway",2167830,.54),coat:g("Petrol shell",3294539,.73),web:g("Harness",2631466,.68),cloth:g("Padded twill",4279124,.85),orange:g("Rescue orange",12931100,.78,i),rubber:m("Elastomer",1251613,.66),rim:m("Piping",5858920,.41,.2),alloy:m("Weathered titanium",8751238,.35,.68),body:m("Graphite",2699576,.35,.48),copper:m("Copper",13926726,.3,.65),tape:g("Reflective trim",11651506,.28),red:m("Cable",12793878,.42),lamp:m("Optical status",9240575,.19,0,null,{emissive:322559,emissiveIntensity:1.7}),glass:m("Black ceramic",528914,.18,.24)}}function Oa(r,t,i=!1){const m=new pe;m.name="Lan Nguyen";const g=Va.map((c,f)=>{const k=new pe;return k.name=c,k.userData.joint=f,m.add(k),k}),b=new Map,l=ao(),e=t>0;let n,h;function v(c,f){n=c,h=f}function d(c,f,k=[0,0,0],y=[0,0,0]){f.rotateX(y[0]||0),f.rotateY(y[1]||0),f.rotateZ(y[2]||0),f.translate(...k);const A=[n,h,c].join("/");if(b.has(A)||b.set(A,[]),i&&!f.index){const N=f.attributes.position.count,I=N>65535?new Uint32Array(N):new Uint16Array(N);for(let H=0;H<N;H++)I[H]=H;f.setIndex(new Yt(I,1))}b.get(A).push(!i&&f.index?f.toNonIndexed():f)}function p(c,f,k,y,A=e?22:12){d(c,new Ue(1,A,Math.max(6,A>>1)).scale(...k),f,y)}function u(c,f,k,y=0,A){const N=y?new t1(...k,e?2:1,y):new de(...k);d(c,N,f,A)}function s(c,f,k,y=e?6:4,A){const N=new xt(f.map(I=>Fa(...I)));d(c,new wt(N,A??(f.length===2?1:(f.length-1)*(e?5:3)),k,y,!1))}function o(c,f,k=0,y=e?40:20,A=null){const N=(f.length-1)*(e?3:A?2:1);d(c,se(y,N,(I,H)=>{const[U,T,L,O=0,W=0]=P1(f,H),_=bt*I,B=k*(.64*Math.sin(.147*U+3*Math.cos(_)+.65*Math.sin(7*_))+.36*Math.sin(_*12+.065*U)),X=[W-(T+B)*Math.sin(_),U,O-(L+B)*Math.cos(_),2*I,H];return A&&A(X,U,_),X}))}function a(){for(const[c,f]of b){const[k,y,A]=c.split("/"),N=rn(f);N.scale(.001,.001,.001);const I=new E0(N,r[A]);I.name=c,I.userData={part:k,finish:A},I.castShadow=!0,I.receiveShadow=!0,g[+y].add(I),f.forEach(H=>H.dispose())}return b.clear(),{root:m,bones:g,materials:r}}return{set:v,put:d,sphere:p,box:u,cable:s,loft:o,finish:a,r:l,high:e}}const{sin:f0,cos:D0,PI:M0,abs:Kt}=Math,G0=2*M0,E1=(...r)=>new j0(...r),I0=(r,t)=>Array.from({length:r},(i,m)=>t(m)),qa={steel:[10726578,.27,.83],nickel:[14013898,.2,.72],graphite:[3423810,.35,.56],lacquer:[1053720,.146,.34],glass:[1521206,.16,.31],black:[1054234,.63],rubber:[2237219,.72],patina:[4353385,.47,.55],gold:[14193477,.27,.77],copper:[12016172,.31,.76],ceramic:[14934745,.29,.09],milk:[15656919,.51],saffron:[15233316,.33,.18],signal:[14629404,.36],mint:[7401184,.24,.2,3538881],fire:[16761678,.3,.12,16736295],plum:[9983185,.29,.11],denim:[3294293,.76],band:[5534068,.8],rib:[1845552,.79],carbon:[4477526,.5,.31],chalk:[14078653,.79],rain:[2179141,.55],tape:[12833477,.34,.29],orange:[14962972,.6],strap:[3027765,.83]},Ba=["Soft-Halo","Cassette","Ceramic","DANCO","Isolator","Forearm","Cuff","Tee","Storm"];function Ha(r){const t=new pe,i=new Map,m=new Map;t.name=Ba[r];let g=new re,b=t.name;function l(c,f,k,y){const A=g,N=b;g=g.clone().multiply(new re().makeRotationFromEuler(new lt(...k)).setPosition(...f)),b=c,y(),g=A,b=N}function e(c,f,k=[0,0,0],y=[],A=[1,1,1]){const N=new re().makeRotationFromEuler(new lt(...y)).scale(E1(...A)).setPosition(...k);f.applyMatrix4(N.premultiply(g)),f.index||f.setIndex(I0(f.attributes.position.count,H=>H));const I=b+"/"+c;i.has(I)||i.set(I,[]),i.get(I).push(f)}const n=(c,f,k,y=0,A)=>e(c,y?new t1(...k,1,y):new de(...k),f,A),h=(c,f,k,y)=>e(c,new Ue(1,20,14),f,y,k);function v(c,f,k,y,A=48,N=[0,0,0]){e(c,new te(k,k,y,A).rotateX(M0/2),f,N)}function d(c,f,k,y,A,N=G0){e(c,new Ut(k,y,9,Math.max(8,Math.ceil(72*N/G0)),N),f,A)}function p(c,f,k,y,A=!1){const N=new xt(f.map(I=>E1(...I)));if(e(c,new wt(N,y??(f.length===2?1:f.length*4),k,8)),A)for(const I of[f[0],f.at(-1)])h(c,I,[k,k,k])}function u(c,f,k,y,A,N,I=0){const H=(A-N)*D0(I)*.5,U=(A-N)*f0(I)*.5;p(c,[[f-H,k-U,y],[f+H,k+U,y]],N/2,1,!0)}function s(c,f,k,y=1.2){v("black",[c,f,k],y*1.19,y*.22,20),v("steel",[c,f,k+y*.155],y,y*.22,20),v("black",[c,f,k+y*.28],y*.52,y*.1,6)}const o={group:l,put:e,box:n,bulb:h,disc:v,ring:d,line:p,slit:u,bolt:s};[Ga,_a,Tn,Tn,Wa,Xa,$a,Rn,Rn][r](o,r);for(const[c,f]of i){const[k,y]=c.split("/"),A=rn(f);if(A.scale(.001,.001,.001),!m.has(y)){const[I,H,U=0,T=0]=qa[y];m.set(y,new $n({name:y,color:I,roughness:H,metalness:U,emissive:T,emissiveIntensity:T?1.4:1,side:rt}))}const N=new E0(A,m.get(y));N.name=c,N.userData.part=k,t.add(N),f.forEach(I=>I.dispose())}const a=new ko().setFromObject(t,!0).getCenter(E1());for(const c of t.children)c.geometry.translate(-a.x,-a.y,-a.z);return t}function Ga({put:r,line:t,group:i,box:m,disc:g,bolt:b,slit:l}){const e=(h,v,d=0)=>[f0(h)*(84+d),v+8*D0(h)-6*D0(2*h),D0(h)*(97+d)],n=[[-9,2],[-12,1],[-13,-1],[-12,-4],[-9,-6],[-4,-7],[5,-7],[10,-6],[12,-4],[13,-1],[12,1],[9,2],[-9,2]];r("band",se(128,12,(h,v)=>{const[d,p]=P1(n,v);return e(h*G0,d,p)}));for(const h of[-10,10])t("rib",I0(85,v=>e(v*G0/84,h,2)),1.6,150);for(const h of[-1,1]){for(let v=0;v<60;v++)t("tape",[e(v*.047*h,8,2),e((v+.56)*.047*h,8,2)],.31);for(let v=0;v<7;v++){const d=h*(.25+v*.419);i("Liner",e(d,0,-8),[0,d,0],()=>{m("rib",[0,0,0],[21,18,6],3);for(const p of[-4,4])g("gold",[p,0,-3],2.86,1.2,24)})}i("Hinge",e(1.48*h,0,0),[0,h*1.48,0],()=>{m("graphite",[0,0,1],[38,28,10],4),m("nickel",[0,0,6],[32,23,5],2),m("black",[0,0,8],[22,18,4],2);for(const v of[-2,-1,0,1,2])m(v===-2?"mint":"steel",[v*3,0,10],[1.5,12,1])});for(const v of[-4,-1,2])t(v===-4?"patina":"gold",I0(33,d=>e(h*(.18+1.13*d/32),v+2*f0(d*.24),2.3)),.52,48)}t("black",[[91,-7,12],[104,-15,20],[112,-36,41],[95,-48,66],[62,-29,83],[48,-6,81]],2.15,67),t("saffron",[[91,-7,12],[103,-15,20],[109,-36,41],[94,-45,65],[61,-27,82],[48,-6,81]],.85,67),i("Buckle",[0,-14,-97],[0,M0,0],()=>{m("black",[0,0,0],[38,26,9],4);for(const h of[-1,1])m("graphite",[h*10,0,5],[17,25,6],2);m("saffron",[0,0,8],[11,12,4],1.7)}),i("Receiver",[0,2,98],[],()=>{m("rib",[0,0,1],[58,31,8],4),m("ceramic",[0,0,6],[54,28,10],4.6),m("graphite",[0,0,11],[36,17,3],1.5),m("black",[0,0,12],[35,15,2],1),l("mint",-6,0,13,13,2);for(let h=0;h<4;h++)g("nickel",[4+h*2.4,0,13],.64,.38,12);for(const h of[-22,22])b(h,0,11)})}function _a({group:r,put:t,disc:i,ring:m,box:g,line:b,bolt:l,slit:e}){const n=(h,v,d,p=112)=>[p*D0(h),v+p*f0(h),d];for(const h of[-10,10])b("steel",I0(49,v=>n(v*M0/48,66,h)),2.5,80);t("rubber",se(80,28,(h,v)=>n(.16+h*(M0-.32),66,f0(v*G0)*18,105+D0(v*G0)*8+f0(h*117)*.45)));for(const h of[-16,16])b("copper",I0(49,v=>n(.19+v*(M0-.38)/48,66,h,107)),.98,64);for(const h of[-1,1])r(h===1?"Tape":"Monitor",[h*91,0,0],[0,h*M0/2,0],()=>{t("rubber",se(152,32,(v,d)=>{const p=v*G0,u=d*G0,s=11+f0(p*43+f0(p*7))*.54;return[(32+D0(u)*s)*D0(p),(43+D0(u)*s)*f0(p),-3+14*f0(u)]})),g("rib",[0,0,6],[60,76,6],3);for(let v=-7;v<=7;v++)g("black",[0,v*4,2.92],[38-Kt(v)*2,1.2,.2]);g("graphite",[0,0,21],[86,108,29],13),g("black",[0,0,32],[79,101,18],9),g("saffron",[0,0,39],[76,97,12],6),g("rubber",[0,0,45],[66,86,4],2);for(const v of[-1,1]){for(const d of[-1,1])l(v*28,d*37,47,1.65);b("graphite",[[v*43,0,23],[v*45,28,23],[v*35,56,22],[v*16,64,22],[0,65,22]],4),i("steel",[v*42,0,24],7,4,32,[0,M0/2,0])}g("graphite",[0,67,22],[34,21,12],3);for(let v=-2;v<3;v++)g("black",[v*5,67,28],[3,12,1]);if(h===1){g("graphite",[0,4,47.5],[61,51,3],1.5),g("glass",[0,9,49],[55,30,3],1.5);for(const v of[-13,13])i("black",[v,9,51],11.5,1.5),m("copper",[v,9,52],8,1.8),i("milk",[v,9,52],5,1,12),i("black",[v,9,52.6],2.6,1,6);e("gold",0,-2,51,32,1);for(let v=-2;v<=2;v++)g(v===1?"signal":"nickel",[v*9,-15,50],[7,7,4],1);for(let v=0;v<12;v++)g(v<4?"mint":"carbon",[v*3.6-20,-30,47.1],[2,3+v*.42,.4]);i("gold",[14,-55,21],4,8,16,[M0/2,0,0]),b("black",[[14,-58,21],[22,-77,21],[50,-83,15],[65,-70,10]],2),b("saffron",I0(157,v=>[60+5*D0(v*G0/12)+8*f0(v*M0/156),-70+v*.31,10+5*f0(v*G0/12)]),1.58,240),b("black",[[65,-21.64,10],[60,-7,9],[51,-4,12],[38,-10,13]],2.15,38)}else{i("graphite",[0,0,47],31,3);for(let v=0;v<6;v++)m(v===5?"gold":"black",[0,0,49],8+v*4,1);i("saffron",[0,0,49],6,3);for(const v of[-35,35])e("steel",0,v,47,28,2)}})}function Tn({group:r,put:t,disc:i,ring:m,line:g,box:b,bolt:l,slit:e},n){const h=n===3,v=h?"lacquer":"ceramic",d=h?"steel":"gold",p=h?"fire":"mint";for(const[u,s,o,a]of[["graphite",15,-1.9,1.4],[d,15.4,-1.1,.6],["black",15.1,0,1.6],[v,15.1,1.25,1.2],["graphite",13.2,1.95,.42],[v,12.65,2.32,.66]])i(u,[0,0,o],s,a,96);m(v,[0,0,1.19],14.88,.72),m(d,[0,0,2.5],12.41,.25),i("ceramic",[0,0,-2.55],13.8,.25);for(const u of[4,6,8,10,12])m("gold",[0,0,-2.7],u,.18);for(let u=0;u<72;u++){const s=u*G0/72;b("steel",[15.07*f0(s),15.07*D0(s),-.03],[.39,.24,1.21],0,[0,0,-s]),u%3===0&&i("gold",[11*f0(s),11*D0(s),-2.75],.4,.24,12),u%18===0&&l(14*f0(s+.17),14*D0(s+.17),1.93,.5)}for(let u=0;u<4;u++)m(u===1?p:d,[0,0,2.7],10.85,.165,[0,0,u*M0/2+.14],M0*.414);if(h){for(const[u,s]of[[.68,"nickel"],[.17,"fire"]])g(s,[[-3.6,-4.4,2.72],[-3.6,4.4,2.72]],u),g(s,[[-3.6,4.4,2.72],[.8,4.4,2.72],[4,2.65,2.72],[4.3,0,2.72],[4,-2.65,2.72],[.8,-4.4,2.72],[-3.6,-4.4,2.72]],u);for(const u of[-1,1])e("gold",.1,0,2.77,4.9,.5,u*.91);for(let u=0;u<15;u++)b(u<4?"fire":"steel",[u*.62-4.34,-7.4,2.68],[.31,u%5?.85:1.42,.11])}else{b("graphite",[0,7.94,2.69],[4.1,1.12,.4],.19),b("saffron",[.95,7.94,2.91],[1.8,1.12,.52],.18),i("patina",[0,0,2.65],6.9,.2),i("black",[0,0,2.79],5.9,.18);for(let u=0;u<7;u++)e(u===3?"mint":"ceramic",u*1.2-3.6,0,2.95,1.32+f0(u*M0/6)*5.8,.66,M0/2);for(let u=0;u<4;u++)i("graphite",[u*1.1-1.65,-8.43,2.65],.24,.09,12)}for(const u of[-1,1])r(u===-1?"A":"B",[u*4.1,-13.25,-1.46],[],()=>{b("graphite",[0,0,0],[6.8,4.2,2.25],.68),b(d,[0,-1.6,.26],[5.8,2,1.7],.35);const s=(o,a,c=0)=>[o+(h?.58:2.1)*f0(M0*a)**2+a*(h?-1.2:1.7),-2.1-a*((h?10:13)+u*1.8),c-1.37*f0(G0*a)+.6*a];t(h?"black":"copper",se(4,32,(o,a)=>s(5.3*(o-.5),a)));for(let o=-3;o<4;o++)g(d,I0(17,a=>s(o*.65,a/16,.05)),.096,32),b("gold",s(o*.65,1,.09),[.41,1.7,.15])})}function Wa({box:r,group:t,disc:i,ring:m,slit:g,line:b,bolt:l}){r("black",[0,0,0],[76,111,25],11),r("steel",[0,0,-8],[71,108,15],7),r("carbon",[0,0,6],[70,106,18],8),r("graphite",[0,0,13],[64,101,9],4),r("rubber",[0,-5,17.5],[54,75,3],1.4),r("black",[0,26,19],[53,27,4],2),r("glass",[0,26,21],[48,21,2],1);for(let e=-7;e<8;e++)r(Kt(e)<2?"mint":"patina",[e*2.8,26,22.25],[1.6,1.5+11*Math.exp(-e*e*.11),.45]);for(let e=0;e<9;e++)r(e%2?"rubber":"graphite",[0,-41+4*e,19],[49,3.4,4],1,[.17,0,0]);r("black",[0,-1,20],[51,19,3],1.4),g("steel",0,-1,21,45,8),g("rubber",0,-1,22,40,5),r("plum",[9,-1,25],[21,14,9],3);for(let e=-2;e<3;e++)r("black",[9+e*2.7,-1,29.5],[1,9,1]);for(const e of[-1,1]){for(const n of[-1,1])l(26*e,45*n,17.6,2);for(let n=-6;n<7;n++)r("black",[e*36,5*n,3],[5,2.8,17],1);r("saffron",[e*31,-28,15],[5,22,5],2)}for(let e=0;e<8;e++)r(e<3?"fire":"black",[-17+4.5*e,45,18],[2.7,4,.8]);t("Dial",[19,57,0],[-M0/2,0,0],()=>{i("black",[0,0,0],9,12),m("gold",[0,0,4],8.7,.95),i("graphite",[0,0,9],8,9);for(let e=0;e<26;e++)r("steel",[8*D0(e*G0/26),8*f0(e*G0/26),9],[.8,.8,7]);g("fire",3.4,0,13.32,6,1.5)}),m("steel",[-22,56,0],7,1.7),b("copper",[[-24,58,0],[-36,66,-2],[-54,52,0],[-55,12,3],[-49,2,3],[-43,18,3],[-46,44,2],[-33,62,-2],[-22,57,0]],2.25,63,!0),r("plum",[-48,47,-1],[13,9,9],2,[0,0,-.35]),r("black",[0,0,-17],[31,92,5],2),r("steel",[0,5,-21],[26,84,6],2),r("rubber",[0,0,-24],[19,54,1])}function Xa({group:r,put:t,box:i,disc:m,ring:g,bulb:b,line:l,bolt:e,slit:n}){const h=(v,d,p,u)=>m(v,[0,d,0],p,u,48,[M0/2,0,0]);for(const[v,d,p,u]of[["graphite",125,23,234],["steel",211,44,19],["black",233,49,30],["graphite",250,47,5],["gold",218,45,4],["graphite",18,34,22],["copper",3,31,10],["black",-7,32,11],["steel",-15,31,5]])h(v,d,p,u);for(let v=0;v<20;v++){const d=v*G0/20;i("rubber",[48*f0(d),234,48*D0(d)],[9,26,6],2,[0,d,0]),m("black",[39*f0(d),252.9,39*D0(d)],3,1,8,[M0/2,0,0])}h("black",253,31,3),h("steel",255,24,2),h("rubber",257,21,2);for(const v of[-1,1]){const d=v===1?"saffron":"carbon";l("steel",[[v*26,29,0],[v*38,205,0]],8),l("graphite",[[v*34,138,0],[v*39,202,0]],11),l("gold",[[v*34,135,0],[v*34,141,0]],12);for(const u of[-1,1])l(u===1?"black":"signal",[[v*23,8,u*8],[v*40,63,u*9],[v*42,92,u*13],[v*41,150,u*25],[v*22,216,u*22]],3.5);for(let u=0;u<6;u++)i("black",[v*34,140+u*8,-4],[23,3,21],1.5);const p=(u,s,o=0)=>{const a=(.18+u*1.07)*v,c=42+s*150+f0(u*M0)*12+s*u*7,f=30+s*14+f0(s*M0)*5+o;return[f0(a)*f,c,D0(a)*f]};t(d,se(24,22,p));for(const u of[0,1])l("steel",I0(13,s=>p(u,s/12)),1.74);for(const u of[0,1])l("graphite",I0(13,s=>p(s/12,u)),2);for(const u of[.07,.83,.89])l("black",I0(13,s=>p(s/12,u,.6)),2);for(const u of[.15,.75])e(...p(.22,u,.2),2.3);l("steel",[[v*12,26,-24],[v*17,192,-32]],8),l(v===1?"saffron":"patina",[[v*12,26,-24],[v*15,121,-31]],10)}i("rubber",[0,114,29],[16,171,15],4,[-.079,0,0]);for(let v=0;v<20;v++)i(v<6?"mint":"steel",[0,50+v*6.5,32+v*.53],[11,2.5,3]);i("rubber",[0,-49,0],[77,76,37],16),i("carbon",[0,-51,12],[69,69,25],10),i("saffron",[2,-51,24],[53,51,6],3,[0,0,.08]);for(const v of[-1,1])for(const d of[-1,1])e(20*v,-51+d*18,27,2);m("graphite",[0,-50,27],14,3),g("gold",[0,-50,29],11,1.8);for(let v=-2;v<=2;v++)n(v===-2?"mint":"black",0,-50+v*2.9,29.6,14,1.6);for(let v=0;v<5;v++){const d=v===4,p=[.95,1,.91,.75,.88][v],u=(v-1.5)*.08;r("Digit "+(v+1),d?[-33,-33,-3]:[(v-1.5)*19.4,-86+3*Kt(v-1),2],[d?.19:.1,d?.56:u,d?-.87:u],()=>{function s(o){const a=[36,27,21][o]*p;o>2||r("Digit "+(v+1),[0,0,0],[o===0?.02:d?.37:.26+v*.053,0,d&&o?.25:0],()=>{const c=(d?20:17)-o*1.3;m("graphite",[0,0,0],c*.51,c,20,[0,M0/2,0]);for(const f of[-1,1])m("gold",[f*c*.5,0,0],c*.29,1.1,12,[0,M0/2,0]);i("black",[0,-a*.52,0],[c*.8,a-2,c*.83],5),i(o===2?"carbon":"ceramic",[0,-a*.52,3.8],[c*.94,a*.71,c*.6],4);for(const f of[-1,1])l("copper",[[f*3,1,8],[f*3,-a*.5,9],[f*3,-a,6]],.92);o<2?r("Digit "+(v+1),[0,-a,0],[],()=>s(o+1)):b("rubber",[0,-a,0],[c*.43,7,c*.44])})}s(0)})}}function $a({line:r,box:t,bulb:i,group:m,disc:g,ring:b}){const l=[[-2,15,0],[-6,18,0],[-12,16,-1],[-14,8,-2],[-11,-.8,-3],[-7,-10,-2],[-2,-14,0],[3,-15,2],[6,-11,3],[5,-7,3]];r("nickel",l,.86,108),r("gold",l.map(([e,n,h])=>[e,n,h+.65]),.31,108),m("Driver",[4.8,-6,3],[.17,0,-.32],()=>{i("ceramic",[0,0,0],[3.9,6,3.3]),g("graphite",[0,1,3.14],2.18,.58),b("gold",[0,1,3.39],2,.28);for(let e=-1;e<2;e++)for(let n=-1;n<2;n++)g("black",[e*.81,1+n*.82,3.44],.23,.08,8);g("mint",[0,-2,3.14],.42,.3)}),m("Counterweight",[-1.5,13.5,0],[.23,.15,.27],()=>{i("graphite",[0,-2,0],[2.52,4.2,2.37]),i("ceramic",[0,1,0],[2.91,4.6,2.76]),b("gold",[0,-2,0],2.37,.23,[M0/2,0,0]);for(let e=-1;e<2;e++)t(e===0?"mint":"gold",[e*.94,1,2.68],[.39,2.6,.12])})}function Rn({put:r,line:t,box:i,group:m,bolt:g},b){const l=b===8,e=l?"rain":"chalk",n=l?"strap":"band",h=[[0,214,125],[9,216,126],[58,207,126],[90,218,126],[153,189,108],[222,179,115],[271,174,119],[323,192,126],[382,202,136],[448,210,126],[486,217,114],[515,200,98],[538,155,84],[558,90,77],[564,76,68]],v=(p,u,s=0)=>{const[o,a,c]=P1(h,u),f=f0(p*1.7+f0(p*3))*19,k=l?1:.87,y=2.8*f0(10*p+f0(o*.03))*f0(u*M0)**2+1.7*f0(18*p-.015*o)+3.3*f0(o*.09+5*f0(1.65*p))*Math.exp(-((u-.24)**2)*24),A=.85*f0(28*p+o*.04);return[(a*k+s+y+A)*f0(p),o+12*D0(2*p)*(1-u)-Math.max(0,D0(p))**6*u**8*(l?19:51),(c+s+y*1.25+A)*D0(p)+f*.42*f0(M0*u)]};r(e,se(140,84,(p,u)=>v((p-.5)*G0,u)));for(const p of[.007,.027,.043])t(n,I0(97,u=>v(u*G0/96,p,1.4)),1.36,172);function d(p,u,s=0){const[o,a,c]=v(p,1),f=(l?9:5)*f0(u*3.14)+s+u*(l?14:3);return[o+f*f0(p),a+u*(l?74-29*D0(p):16),c+f*D0(p)]}r(l?"rain":"rib",se(128,10,(p,u)=>d(p*G0,u)));for(const p of[0,.91,1])t(l?p===.91?"orange":"strap":"rib",I0(97,u=>d(u*G0/96,p,1.5)),2.1,140);for(const p of[-1,1]){for(const s of[0,M0])t(n,I0(31,o=>v(s+p*(1.54-.73*o/30),.55+.45*o/30,1)),1.66,73);t(n,I0(42,s=>v(p*(1.52+.08*f0(s*.19)),.01+.57*s/41,1.2)),2.54,72);const u=l?[[0,48,45],[19,47,44],[55,47,47],[60,58,56],[99,62,53],[178,67,58],[220,71,65],[256,64,62],[293,75,67],[365,81,75],[434,85,80],[480,95,77],[527,85,66],[555,61,50],[571,22,28],[575,0,0]]:[[0,76,58],[9,76,59],[48,83,64],[116,92,75],[143,82,70],[172,61,49],[194,31,26],[198,0,0]];m(p>0?"Left sleeve":"Right sleeve",[p*172,l?-29:319,0],[0,0,p*(l?.19:.38)],()=>{function s(a,c,f=0){const[k,y,A]=P1(u,c),N=p*(l?116:72),I=f0(c*M0)**2,H=3.5*f0(k*.096+4*f0(a)+2*D0(a*2))*I+1.33*f0(9*a-k*.051);return[N+(y+f+H)*f0(a),k,(A+f+H)*D0(a)-17*I]}const o=(a,c,f,k)=>r(a,se(64,Math.ceil((f-c)*56),(y,A)=>s(G0*y,c+(f-c)*A,k)));if(o("rib",0,.134,0),o(l?"rain":"denim",.134,.45,0),o(l?"tape":"band",.45,.501,0),l)o("orange",.501,.616,0),o("rib",.616,.678,0),o("orange",.678,1,0);else if(o("denim",.501,1,0),p===-1){r("strap",se(20,20,(a,c)=>s(-.35+.81*a,.57+.21*c,2.5)));for(let a=0;a<3;a++)t(a===0?"tape":"signal",I0(8,c=>s(-.21+.5*c/7,.61+a*.047,4)),2,16)}for(const a of[.01,.12,.45,.501])t("strap",I0(45,c=>s(c*G0/44,a,1.8)),1.68,84);for(const a of[.52,2.78])t("strap",I0(32,c=>s(a*p,c*.84/31,2.1)),1.47,64)})}if(l){const p=I0(57,a=>v(0,a/56,5)).concat(I0(10,a=>d(0,(a+1)/10,5)));t("rib",p,10,130),t("steel",p.map(([a,c,f])=>[a,c,f+8]),2.7,110);for(const a of[-1,1]){t("strap",I0(48,f=>v(a*.14,f/47,4)),3.1,83),t("tape",I0(30,f=>v(a*(.153+f*.031),.737+.024*f/29,4)),4,64);const c=(f,k,y=7)=>v(a*(.23+.69*f),k*.183+.157+f*.036,y);r("strap",se(28,18,c)),r("rain",se(28,12,(f,k)=>c(f,.78+k*.26,12)));for(const f of[0,.8,1])t("strap",I0(22,k=>c(k/21,f,14)),2.82,48);for(const f of[.18,.8])g(...c(f,.866,15),3.2);if(a===1){const f=c(.79,.14,9);i("rubber",f,[18,11,6],3);for(let k=0;k<3;k++)i("steel",[f[0]-5+k*5,f[1],f[2]+3],[1.3,5,1])}}const[u,s,o]=v(0,.775,14);i("steel",[u,s,o],[14,20,12],3),i("orange",[u,s-22,o+6],[12,42,8],3),t("strap",[v(-.35,.642,2),v(-.35,.635,21),v(-.37,.594,21),v(-.37,.588,2)],5),t("orange",I0(13,a=>v(-.41+.07*a/12,.619,24)),1.7,18);for(let a=0;a<7;a++)t(a===0?"orange":"tape",I0(19,c=>v(M0+(c/18-.5)*1.25,.649-a*.016,3)),1.6,32)}for(const p of[!1,!0]){const u=p?M0:.53,s=p?2.21:1,o=(a,c)=>v(u+s*a,.609+s*c,4);for(let a=-4;a<=4;a++){const c=Kt(a)>2?l?"orange":"signal":l?"tape":"denim",f=.0134*(5-Kt(a));t(c,I0(10,k=>o(a*.043+(k/9-.5)*.047,f*(k/4.5-1))),2.22*s,17)}t(l?"tape":"rib",I0(18,a=>o((a/17-.5)*.406,-.081)),1.9*s,35)}}function Ya(r,t){const i=[];function m(g,b,l,e,n,h=!1){const v=[],d=new j0(g,b,l);function p(k,y="17242a",A=.36,N=0){k.rotateY(e),k.translate(g,b,l),v.push({g:k,mat:[N?10:A>.4?11:12,y,A,N],gain:1,o:{}})}const u=(k,y,A,N,I,H,U,T,L)=>p(new de(k,y,A).translate(N,I,H),U,T,L),s=h?.26:.3;n===4&&u(.17,1.02,.16,0,-.51,0,"657974",.71),u(s,.033,.19,0,.018,0),u(s-.025,.006,.17,0,.037,0,"95a8a6",.8),u(s*.63,.006,.002,0,.018,.096,"80fff9",0,3);for(let k=0;k<6;k++)u(.009,.008,.01,-s*.4+k*.022,.042,.07,k%2?"25222a":"d47b3a");const o=Ha(n),a=n===0?.154:n===5?.255:n===1?.19:.118;u(.025,a,.024,0,a/2,-.052,"b38957",.75),u(.085,.025,.085,0,a,-.026);for(const k of o.children){const y=k.geometry,A=k.material;A.name==="steel"&&y.attributes.position.count>27e3||(n===0&&y.rotateX(.5),n===5&&y.rotateZ(Math.PI),y.translate(0,a,0),p(y,A.color.getHexString(),A.metalness,A.emissiveIntensity>1?2:0),A.dispose())}if(h){const k=[[0,.051,.014],[-.1,.042,.114],[-.08,.018,.159],[.1,.018,.185],[.21,.016,.134],[.19,.06,.048],[.11,.116,.006]];p(new wt(new xt(k.map(y=>new j0(...y))),31,.006,7),"eb7731")}const[[,c]]=kt({parts:v}),f=new E0(c,t);f.name="Display "+n,r.add(f),i.push([f,d])}return m(24.365,.775,6.47,.28,0,!0),m(26.981,1.287,21.144,-Math.PI/2,5),m(26.971,1.287,22.74,-Math.PI/2,1),m(41.305,1.023,30.942,Math.PI,4),m(24.887,1.105,41.075,Math.PI,3),g=>{for(const[b,l]of i)b.visible=l.distanceToSquared(g)<83}}const{abs:Le,sin:v1,cos:g1,max:qe,min:Be,sqrt:Gt}=Math,b1=18,O1=4,Za=[0,1].map(r=>to.map((t,i)=>yt(i,0,r)).filter((t,i)=>i&&i!==17&&i!==18));function Ka(r,t){return r.rank-t.rank}const Qa=[[1,0,1],[-1,0,1],[.8,.6,1],[-.8,.6,1],[.8,-.6,1],[-.8,-.6,1],[.8,.6,.82],[-.8,.6,.82],[.8,-.6,.82],[-.8,-.6,.82]];function Ja(){const r=Go.map(a=>({route:a,pose:{},drawn:!1,ox:0,oz:0,last:-1,d:0,rank:0,prevX:0,prevZ:0,fresh:!0})),t=[],i=[],m=[],g=[],b=[];let l=-1,e=1/0,n=1/0,h=-1,v=0;function d(a,c,f){e=a,n=c,h=f,t.length=b.length=0;for(const k of r){const y=k.route;y.shift!=="both"&&y.shift==="night"!==f||(a-y.x)**2+(c-y.z)**2<=(b1+O1+y.radius)**2&&t.push(k)}for(const k of Za[+f])(a-k.x)**2+(c-k.z)**2<=(O1+7)**2&&b.push(k)}function p(a,c,f,k){var y;return f>42.16&&Le(k)<23.75&&Le(c.y-Sn(f,k))>.45?!0:(y=a.footBlocked)==null?void 0:y.call(a,f,k)}function u(a,c,f,k,y){let A=.2304;for(let N=0;N<g.length;N++){const I=g[N];if(a===I||Le(a.y-I.y)>.65)continue;const H=c-I.x,U=f-I.z;if(H*H+U*U>9)continue;const T=k+I.speed*v1(I.yaw),L=y+I.speed*g1(I.yaw),O=Be(.4,qe(0,-(H*T+U*L)/qe(.001,T*T+L*L))),W=(H+O*T)**2+(U+O*L)**2;W<A&&(A=W)}return A}function s(a,c,f,k){var E,Z;const y=a.pose,{x:A,z:N}=y,I=A-c.p.x,H=N-c.p.z,U=-y.speed*v1(y.yaw),T=-y.speed*g1(y.yaw),L=U-(((E=c.v)==null?void 0:E.x)||0),O=T-(((Z=c.v)==null?void 0:Z.z)||0),W=L*L+O*O,_=c.bike&&!c.bike.sky&&Number.isFinite(c.bike.yaw),B=_?v1(c.bike.yaw):0,X=_?g1(c.bike.yaw):0,F=W>.001?Be(_?.56:.38,qe(0,-(I*L+H*O)/W)):0,M=I+F*L,V=H+F*O,q=Be(.59,qe(-.59,M*B+V*X)),Y=M-B*q,$=V-X*q,x=Y*Y+$*$,C=c.bike?.89:.615;let z=0,w=0;if(x<C*C){let K=Y,t0=$;_?(K=X,t0=-B):W>.04?(K=O,t0=-L):x<.01&&(K=g1(y.yaw),t0=-v1(y.yaw));const o0=Gt(K*K+t0*t0);K/=o0,t0/=o0;const l0=K*a.ox+t0*a.oz,z0=Y*K+$*t0;(Le(l0)>.08?l0<0:Le(z0)>.04?z0<0:a.route.seed%2)&&(K=-K,t0=-t0);let e0=1/0;for(const[m0,g0,F0]of Qa){const W0=m0*K-t0*g0,h0=m0*t0+K*g0,U0=Y*W0+$*h0,y0=Be(.94,Gt(U0*U0+C*C-x)-U0)*F0,O0=W0*y0,_0=h0*y0;if(p(c,y,A+O0,N+_0))continue;const ce=u(y,A+O0,N+_0,U,T),X0=Be(.59,qe(-.59,(M+O0)*B+(V+_0)*X)),S0=30*(_?qe(0,.7**2-(M+O0-B*X0)**2-(V+_0-X*X0)**2):0)+40*(.48*.48-ce)+.13*y0+(O0-a.ox)**2+(_0-a.oz)**2+(g0?.5:0)+(F0<1?.26:0)+(F>0&&p(c,y,A+O0+U*F,N+_0+T*F)?2:0);if(S0<e0&&(e0=S0,z=O0,w=_0),S0<.5)break}}else if(!a.ox&&!a.oz)return;const P=z-a.ox,j=w-a.oz,S=Gt(P*P+j*j),D=k?1:Be(1-Math.exp(-f*(x<C*C?15:7)),f*2.45/qe(.001,S));let R=a.ox+P*D,G=a.oz+j*D;R*R+G*G<4e-6&&(R=G=0);for(let K=0;K<3;K++){let t0=!1;for(let o0=-1;o0<g.length;o0++){const l0=o0<0?c.p:g[o0];if(y===l0||Le(y.y-l0.y)>.65)continue;const z0=A+R-l0.x,e0=N+G-l0.z,m0=o0<0&&_?Be(.59,qe(-.59,z0*B+e0*X)):0,g0=z0-m0*B,F0=e0-m0*X,W0=g0*g0+F0*F0,h0=o0<0?c.bike?.56:.485:.45;if(W0>=h0*h0||W0<1e-6)continue;const U0=Gt(W0);let y0=h0/U0-1;if(o0<0&&_&&p(c,y,A+R+g0*y0,N+G+F0*y0)){let O0=0,_0=y0;for(let ce=0;ce<4;ce++){const X0=(O0+_0)*.5;p(c,y,A+R+g0*X0,N+G+F0*X0)?_0=X0:O0=X0}y0=O0}R+=g0*y0,G+=F0*y0,t0=!0}if(!t0)break}if(!k){const K=A+R-a.prevX,t0=N+G-a.prevZ,o0=Gt(K*K+t0*t0);o0>f*4.7&&(R=a.prevX-A+K*f*4.7/o0,G=a.prevZ-N+t0*f*4.7/o0)}p(c,y,A+R,N+G)&&(!k&&!p(c,y,a.prevX,N+G)?R=a.prevX-A:!k&&!p(c,y,A+R,a.prevZ)?G=a.prevZ-N:R=G=0),a.ox=R,a.oz=G,y.x=A+R,y.z=N+G,y.x>42.16&&Le(y.z)<23.75&&(y.y=Sn(y.x,y.z))}function o(a,c,f){v++,m.length=i.length=g.length=0;const k=qe(0,Be(.1,c-l)),y=c<l||c-l>.3;if(l=c,!(a!=null&&a.p)||a.atHome||a.p.y>10)return m;const{x:A,y:N,z:I}=a.p,H=f>.5,U=a.bike?32:16;(h!==H||(e-A)**2+(n-I)**2>O1**2)&&d(A,I,H);for(let T=0;T<t.length;T++){const L=t[T],O=L.route;if((A-O.x)**2+(I-O.z)**2>(b1+O.radius)**2||!O.ramp&&Le(N-O.y)>5.5)continue;L.prevX=L.pose.x,L.prevZ=L.pose.z;const W=Ho(O,c,f,L.pose),_=(A-W.x)**2+(I-W.z)**2+2*(N-W.y)**2;_>=b1*b1||(L.d=_,L.rank=L.drawn?_-Be(.24*_,9):_,m.push(L),!(_>49||Le(N-W.y)>1.4||W.y===4.8)&&(L.fresh=L.last!==v-1||y,L.fresh&&(L.ox=L.oz=0),L.last=v,g.push(W),(_<U||L.ox||L.oz)&&i.push(L)))}if(i.length){for(const T of b)g.push(T);A>9&&A<25&&Le(I)<19&&g.push(yt(17,c,f),yt(18,c,f));for(const T of i)s(T,a,k,T.fresh)}return m.sort(Ka),m}return{crowd:r,sample:o}}const es=[3168621,12887159,7418929,9615276,11763763,2902341,4540006,12019015,13287593,3757652,8668242,5864087,8550485,4208708,13603194,6912361,2180962,12303267,14469024,3695717,5844803,10183243,6055793,2633277],ts=[2573912,5532774,11363128,4810106,9062461,3561307,6776655,12683062],ns=[2241603,4473414,2894127,6376509,4409405,2304053,4479597,4732483,7825489],os=[14531716,3948866,9020057,11902853,2112850,7683644,12370346];function as(r,t,i,m){let g=(r+1)*48271;const b=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,l=o=>o[Math.floor(o.length*b())],e=i||t==="cargo"||t==="scan"||t==="probe"||t==="radio",n=l(e?ts:es),h=l(ns),v=l(os),d=b(),p=e?i||d<.45?4:d<.7?3:0:d<.47?0:d<.62?1:d<.74?2:d<.88?3:d<.96?-14:17,u=b()-.5,s=!i&&t!=="cargo"&&b()<.085;return{dye:n,denim:h,edge:v,pattern:p,chest:1+u*.115+.062*(b()-.5),waist:1+u*.166+.115*(b()-.5),limbs:.974+u*.146+.064*(b()-.5),faceWidth:.94+.12*b(),faceHeight:.965+.07*b(),portrait:s?+m:(m?6:3)+Math.floor(b()*3),elder:s,tan:.71+.42*b(),warmth:b()-.5,pace:.87+.26*b(),ease:b()-.5}}function ss(r,t,i){if(r.length<=18)return 18;const m=i?23:34;let g=0,b=0;for(const l of r)if(!(l.d>=49||Math.abs(l.pose.y-t)>1.4)&&(g+=Math.min(1,(49-l.d)/24),l.d<16&&(b+=Math.min(1,(16-l.d)/7)),g>=8&&b>=2))return m;return g=Math.min(8,g)*Math.min(1,b*.5),18+Math.floor((m-18)*Math.max(0,g-4)*.25)}const Nt=[[0,11,62,-38],[5,31,73,-3],[14,44,79,19],[24,52,78,34],[42,60,79,57],[58,65,79,78],[80,72,80,94],[98,74,80,102],[112,75,80,104],[130,76,84,103],[151,77,84,98],[175,73,79,86],[197,57,64,69],[211,32,35,42],[217,3,1,8]],{sin:ae,cos:at,exp:rs,abs:so,max:J1,min:is,PI:q1}=Math,u0=(r,t)=>rs(-r*r/(t*t));function cs(r,t){return{19:0,21:1,27:1,31:0,33:2,23:5,105:0,1:7,2:3,4:4,5:6,18:3,24:5,37:4,55:8}[r]??(t?3+(r*7+(r>>2))%3:6+(r*5+(r>>2))%3)}function ls(r,t,i,m){const g=(t?.994:1.054)+.024*ae(r*3.16+.5),b=(t?-1:3)+2.4*at(r*1.45),l=1+.02*at(3.5*r),e=r===33?4:1.5*ae(r*.81),n=[];for(let h=0;h<Nt.length-1;h++){const v=Nt[h],d=Nt[h+1],p=Nt[J1(0,h-1)],u=Nt[is(h+2,Nt.length-1)],s=d[0]-v[0],o=m?1:Math.ceil(s/(v[0]<132?1.84:4.5));for(let a=0;a<o;a++){const c=a/o,f=v[0]+s*c,[k,y,A]=[1,2,3].map(N=>v[N]*(1+2*c)*(1-c)**2+d[N]*(3-2*c)*c*c+s*c*(1-c)*((1-c)*(d[N]-p[N])/(d[0]-p[0])-c*(u[N]-v[N])/(u[0]-v[0])));n.push([f/1e3,(g*k+b*u0(f-34,22)+e*u0(f-56,30))*.001,y*l*.001,A*.001])}}return n.push([.217,.002,.001,.008]),{rows:n,sculpt(h,v,d,p){const u=h[1]*1e3,s=so(h[0])*1e3;if(d<=0){h[2]=-n[p][3]*d;return}const o=u0(s-31,17),a=u0(s,8.7+at(r));let c=-1e3*n[p][2]*d**.76;c+=o*(9*u0(u-105,13)-5.7*u0(u-104,6)-4*u0(u-123,8)),c-=5.9*u0(s-39,22)*u0(u-82,18)+e*u0(s-36,20)*u0(u-64,22),c-=a*(12*u0(u-90,29)+2*u0(u-84,16))+(15+ae(r)*2)*u0(s,11.5)*u0(u-72,9),c-=8*u0(s-12,5.7)*u0(u-69,5.4)+3*u0(s,4)*u0(u-63,5),c+=2.7*u0(s-10,3.3)*u0(u-66,2.3)+1.6*u0(s,2.6)*u0(u-55,7),c-=5*u0(s,23)*u0(u-45,16)+3.4*u0(s-5,15)*u0(u-46,4)+4*u0(s,16)*u0(u-37,4.6),c+=2*u0(s,19)*u0(u-42,1.7)+2.5*u0(s,17)*u0(u-28,5)+3*u0(s-23,5)*u0(u-42,6),i&&(c+=1.4*u0(s-32,19)*u0(u-92,2.7)+1.9*u0(s-20+(u-56)*.39,2.4)*u0(u-56,15)),h[2]=c*.001}}}function fs({who:r,female:t,aged:i,far:m,hair:g,form:b,ribbon:l}){const e=.39*ae(r*1.8+.7),n=!t,h=i?"aea296":t?"49332f":"382723",v=m?6:18;function d(s,o,a){const c=at(s),f=ae(s),k=J1(0,c),y=J1(0,-c),A=87+k*(i?88:n?73:82)-y*51-20*u0(so(s)-1.23,.2)+2.2*ae(9*s+r)+2.8*at(3*s)+4*ae(4*s+r*.53)+1.6*at(21*s)+3*u0(s-e,.096),N=(1-o)*Math.acos((A-122)/110),I=ae(N),H=at(N);return[(84+a)*I*f*.001+.013*e*o,(122+(106+a)*H)*.001,((c<0?10:0)+3-(102+a)*I*c)*.001]}if(b(g,Array.from({length:v+1},(s,o)=>[o/v,.08,.1]),3,60,(s,o,a,c)=>{const f=Math.atan2(o,a),k=d(f,c/v,1.55*ae(13*f+r));s.splice(0,3,...k)}),m)return;for(let s=0;s<116;s++){const o=(s/116-.5)*2*q1,a=o<e?-1:1,c=ae(12*o+r),f=.5+.5*ae(1.26+s*87.81),k=[],y=[];for(let A=0;A<=8;A++){const N=A/8,I=ae(N*q1),H=o+(e-o)*.39*N+a*.06*I,U=d(H,N*.97,1+I*(2.6+f*3.3+c)+c*1.6);U[1]-=(.002+.009*f+(n?.006:.001)*c)*(1-N)**7,k.push(U),y.push(16e-5+.003*I**.65*(.65+.36*f))}l(s%9?g:h,k,y)}const p=e<0?1:-1,u=i?.007:n?.028:r%3===1?.035:.012;for(let s=0;s<64;s++){const o=s/63,a=1.93*(o-.5),c=.5+.5*ae(s*578.2341),f=[],k=[];for(let y=0;y<=8;y++){const A=y/8,N=ae(q1*A),I=d(a*(1-.45*A)-p*(.41*N+.12*A),.015+.57*A,1+3*c+3*N);I[1]-=u*(1-A)**4*(.16+.78*c+.1*ae(11*a)),I[2]-=.008*(1-A)**4,f.push(I),k.push((8e-5+.00175*N)*(.3+c*.7))}l(s%11?g:h,f,k)}for(const s of[-1,1])for(let o=0;o<12;o++){const a=s*(.72+.042*o),c=d(a,.12,2.3),f=d(a,0,2);l(o%6?g:h,[c,f,[f[0]+s*.004,f[1]-.012,f[2]+.002],[f[0]+s*.005,f[1]-.023-.008*at(o*4),f[2]+.008]],[.001,85e-5,58e-5,7e-5])}}const ps=`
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
`,us=`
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
`,{PI:Te,sin:be,cos:dt,min:B1,max:x1,abs:H1}=Math,Lt=17.11,G1=10.79,He=(...r)=>new j0(...r);function ds(r,t){const i=[],m=[],g=[],b=[],l=[];let e=0;function n(F,M,V=4){const q=new Ae("#"+F),Y=i.length/3;i.push(...M.attributes.position.array),m.push(...M.attributes.normal.array);for(let $=0;$<M.attributes.position.count;$++)b.push(e,V),g.push(q.r,q.g,q.b);if(M.index)for(let $ of M.index.array)l.push(Y+$);else for(let $=0;$<M.attributes.position.count;$++)l.push(Y+$);M.dispose()}const h="12191d",v="3e4c52",d="a83924",p="cf9d45",u="bcc2ae",s="93ffec",o=(F,M,V,q,Y,$,x,C=4,z=0)=>n(F,new de(Y,$,x).rotateY(z).translate(M,V,q),C),a=(F,M,V,q,Y,$,x=4)=>n(F,new te(Y,Y,$,18).translate(M,V,q),x),c=(F,M,V,q,Y=5)=>{const $=He(...V).sub(He(...M)),x=He(...M).lerp(He(...V),.5);n(F,new te(q,q,$.length(),7).applyQuaternion(new Jt().setFromUnitVectors(He(0,1,0),$.normalize())).translate(...x.toArray()),Y)},f=(F,M,V,q,Y,$,x)=>n(F,new t1(q,Y,$,2,x).translate(0,M,V));f(h,.145,0,.37,.177,.492,.048),f(p,.247,.007,.415,.196,.497,.059),f(v,.323,.104,.382,.143,.258,.038),o(h,0,.201,-.242,.303,.103,.021);for(let F of[-1,1]){o(s,F*.101,.216,-.257,.073,.016,.009,6),c(h,[F*.145,.182,-.149],[F*.179,.102,-.259],.018),a(u,F*.179,.099,-.259,.03,.064,5);for(let M=-2;M<=2;M++)o(v,F*.208,.266,.072+M*.035,.004,.059,.017);o(d,F*.116,.264,.255,.068,.024,.009,6);for(let M of[-1,1])o(u,F*.171,.277,M*.186,.017,.013,.021,5)}o(h,0,.053,-.209,.194,.067,.094);for(let F=-3;F<=3;F++)o(u,F*.023,.059,-.259,.006,.044,.009,5);a(h,0,.37,-.098,.075,.059),a(d,0,.398,-.098,.078,.02),a(v,0,.418,-.098,.063,.029,5),o(u,0,.395,.109,.272,.013,.14,5);for(let F=-3;F<=3;F++)o(h,F*.034,.403,.109,.017,.007,.108,4,-.4);e=1,o("ffae23",0,0,-.078,.035,.013,.01,6);for(let F of[-1,1]){e=F<0?2:3,a(v,0,.08,0,.086,.029),a(p,0,.096,0,.071,.013);for(let M=0;M<30;M++){const V=M*Te/15;c(M%7===0?"d49d59":"243434",[.065*be(V),.072,.065*dt(V)],[.136*be(V+.21*F),.014,.136*dt(V+.21*F)],.011,4),M%5===0&&o(u,.041*be(V),.105,.041*dt(V),.012,.009,.022,5,V)}e=F<0?4:5;for(let M of[-1,1]){const V=.188*M;n(h,new te(.072,.072,.066,20).rotateZ(Te/2).translate(V,0,0)),n(v,new te(.044,.044,.075,14).rotateZ(Te/2).translate(V,0,0),5);for(let q=0;q<5;q++){const Y=q*Te*.4;o(p,.228*M,.028*dt(Y),.028*be(Y),.009,.008,.008)}}}e=6,o("ffb122",0,0,0,.104,.014,.008,6);const k=[];for(let F=0;F<8;F++){e=F+7;const M=["dcc485","537246","ae5942","deb994"][F%4];for(let V of[-1,1])n(M,new de(.041,.003,.081).rotateZ(-V*.283).translate(.019*V,0,0));F%2===0&&o(v,0,.009,-.01,.034,.003,.012),k.push({x:Lt+.217*be(F*2.43),z:9.07-F*2.384+.412*dt(F*7.32),done:!1})}const y=new ct;for(let[F,M,V]of[["position",i,3],["normal",m,3],["reflectance",g,3],["jointKind",b,2]])y.setAttribute(F,new Ke(M,V));y.setIndex(l),y.boundingSphere=new e1(He(),24);const A=Array.from({length:15},()=>new re),N=new we({vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,glslVersion:t.glslVersion,uniforms:{...t.uniforms,rig:{value:A},firstPerson:{value:0},fit:{value:He(1,1,1)},outfit:{value:He(1,1,1)},expression:{value:new Ze},affect:{value:new Ze}}}),I=new E0(y,N);I.name="Chổi 07 · Alley recycler",r.add(I);const H=new E0(new it(.921,1.067).rotateX(-Te/2),new we({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.003,.006,.01,.68*exp(-dot(st,st)*18.));}"}));H.position.y=.008,I.add(H);let U=7.21,T=1,L=Te,O=.61,W=null,_=0,B=0,X=0;return I.userData.collected=0,(F,M)=>{const V=B1(.1,x1(0,W===null?0:M-W));W=M;const q=F==null?void 0:F.p;I.visible=!q||Math.hypot(q.x-Lt,q.z-U)<36;const Y=q&&q.y<1&&H1(q.x-Lt)<(F.bike?1.28:.88)&&H1(q.z-U)<(F.bike?3.1:1.56),$=Y&&(q.z-U)*T>-.25;if(_>0){_=x1(0,_-V);const x=_*_*(3-2*_);L=Te*(T===1?1-x:x)}else X=$?X+V:0,O+=($?0:.662-O)*(1-Math.exp(-V*3.6)),$&&(O*=Math.exp(-V*11)),U+=T*O*V,B+=O*V/.072,(H1(U)>=G1&&U*T>0||X>.78)&&(U=x1(-G1,B1(G1,U)),_=1,T*=-1,O=X=0);I.position.set(Lt,0,U),I.rotation.y=L,A[1].makeRotationY(M*5.12).setPosition(0,.398,-.098);for(let x of[-1,1])A[x<0?2:3].makeRotationY(x*13.74*M).setPosition(x*.179,0,-.259),A[x<0?4:5].makeRotationX(-B).setPosition(0,.077,.13*x);A[6].makeScale(Y&&be(M*15)>0?1:.001,1,1).setPosition(0,.29,-.245);for(let x=0;x<k.length;x++){const C=k[x],z=(C.z-U)*T;C.done&&z>8.3&&(!q||Math.hypot(q.x-Lt,q.z-C.z)>6)&&(C.done=!1),!C.done&&z<.182&&z>=.099&&!_&&(C.done=!0,I.userData.collected++);const w=C.done?1:_||z<0?0:B1(1,x1(0,(.612-z)/.43)),P=(C.x-Lt)*(1-w)+.048*be(8*w)*w*(1-w),j=C.z-U+.033*be(w*Te)*T,S=1-w*w;A[x+7].makeRotationFromEuler(new lt(.417*be(w*Te),x*6.9-L+w*3.12,.7*be(w*Te),"YXZ")).scale(He(S,S,S)).setPosition(P*dt(L)-j*be(L),.016+.049*w,P*be(L)+j*dt(L))}}}const{sin:Z0,cos:Dt}=Math,De=(...r)=>new j0(...r),ms=De(0,1,0),hs={check:[21,22,25,32,44,49,51,55,56,57,80,81,82,84,88,89,90],scan:[58,59,91],cargo:[29,95,98,101],credit:[53,74,75,76,77,79,86],radio:[30],probe:[42,48,50,54,78,83,85,94,96,97],drink:[37,38,47,92,99,104,105],kettle:[34,45,46],letters:[43,52,87],paper:[102,103],date:[35,36],mix:[5],keys:[41],array:[2],sing:[93],bass:[100]},Zt=new Map(Object.entries(hs).flatMap(([r,t])=>t.map(i=>[i,r])));function vs(r,{set:t,box:i,ell:m,line:g,chain:b,form:l}){const e=Zt.get(r),n="a0adb3",h="1d2933",v="e4a045",d="6dddc4";if(e==="cargo"){t(11),i("ad7d53",.17,-.056,-.054,.296,.183,.218,1),i("866246",.17,.036,-.054,.292,.004,.029,4),i("e7d9b3",.17,.04,-.054,.123,.005,.109,1);for(let p of[.074,.266])i(h,p,-.056,-.054,.019,.192,.222,4),i(v,p,.046,-.087,.027,.009,.031,5);for(let p=0;p<14;p++)i("292d3d",.13+.006*p,.044,-.067,.001+.002*(p%2),.002,.032,4);i("9e332e",.191,.044,-.025,.055,.002,.016,4)}if(e==="scan"||e==="radio"){t(14),i(h,-.026,-.061,0,.058,.163,.061,4),i("596069",-.026,-.06,-.03,.064,.109,.009,5);for(let p=0;p<6;p++)i("1a2832",-.026,-.093+.013*p,-.037,.052,.006,.008,4);if(i(n,-.026,.022,0,.066,.017,.074,5),e==="scan"){i("ad2828",-.026,.019,-.06,.075,.069,.133,4),i(h,-.026,.019,-.128,.066,.055,.011,4),i("ff452e",-.026,.019,-.135,.047,.008,.003,6),t(11),i("dfdbbb",.067,-.068,-.028,.106,.009,.076,4),i("a22728",.059,-.061,-.051,.088,.007,.014,4);for(let p=0;p<9;p++)i("1f2126",.033+.006*p,-.061,-.017,.003,.007,.02,4)}else g(h,[-.035,.03,-.013],[-.036,.182,-.011],.007,4),i(d,-.026,.003,-.034,.026,.011,.005,6)}if(e==="check"||e==="array"||e==="probe"||e==="credit"){t(11);const p=e==="probe",u=.107,s=-.039;if(i(h,u,-.065,s,.227,.029,.171,4),p){i("257054",u,-.046,s,.199,.012,.145,4),i("1c2432",u,-.036,s,.073,.019,.073,4),i(n,u,-.023,s,.054,.01,.054,5);for(let o=0;o<8;o++){for(let a of[-1,1])i("bf9258",u-.031+.009*o,-.038,s+.046*a,.006,.011,.019,5);i("c09150",.055+.015*o,-.04,.031,.008,.009,.014,5)}for(let o=0;o<3;o++)i(h,.173,-.036,-.077+.038*o,.033,.012,.021,4);i(d,.031,-.035,-.083,.017,.009,.014,6)}else{i("16363a",u,-.048,s,.203,.006,.139,4);for(let o=0;o<7;o++){const a=.064+.029*Dt(o*1.36+r);i(o%3===0?v:d,.024+a*.5,-.043,.012-o*.017,a,.002,.006,6);const c=.014+.084*Math.abs(Z0(o*.314+r));i(o<5?d:v,.13+o*.009,-.043,.016-c*.5,.006,.002,c,6)}i("967745",u,-.083,-.039,.074,.01,.018,5);for(let o=0;o<3;o++)i("769392",u,-.085,-.069+.008*o,.122,.007,.004,4)}t(14),e==="credit"?(i(v,-.063,-.074,-.048,.096,.067,.008,5),i(h,-.063,-.056,-.053,.087,.012,.003,4),i(d,-.086,-.087,-.053,.016,.014,.003,6)):(g(p?v:h,[.046,-.014,.052],[-.067,-.093,-.061],p?.015:.008,4,9),g(n,[-.067,-.093,-.061],[-.098,-.115,-.092],.004,5),p&&g("ff9636",[-.04,-.075,-.034],[-.051,-.083,-.045],.016,6))}if(e==="drink"||e==="kettle"||e==="date"){const p=r===36?-1:1;t(p===1?14:11);const u=-.045*p;e==="kettle"?r===34?(l(n,[[-.178,.037,.037,0,u],[-.018,.046,.046,0,u],[.019,.03,.03,0,u],[.046,.023,.023,0,u]],5,14),l("64402c",[[-.099,.042,.042,0,u],[-.072,.045,.045,0,u]],4,14)):(g("744b2e",[0,-.076,.052],[0,-.077,-.056],.015,4),g("beb9ac",[0,-.077,-.056],[0,-.137,-.207],.008,5),m("9f9c8e",0,-.138,-.239,.058,.011,.047,5),m(r===45?"c2934d":"ab5621",0,-.13,-.239,.051,.013,.041,4)):(l(r===105?"e5dcb7":"357073",[[-.139,.036,.036,0,u],[-.022,.045,.045,0,u],[-.007,.046,.046,0,u]],4,14),l("d2b371",[[-.036,.045,.045,0,u],[-.023,.047,.047,0,u]],5,14),m("623927",u,-.007,0,.043,.003,.043,4),r!==105&&g("efcc89",[u,-.021,0],[u+.02*p,.063,.023],.003,4))}if(e==="letters"){t(11);const p=r===87?"eee2bf":r===43?"4674be":"a85949";for(let u=0;u<4;u++)i(p,.087,-.072+u*.007,-.031,.222,.006,.172,1,0,u*.065);if(i(r===87?"a64326":"f3cb8c",.051,-.045,-.088,.115,.002,.022,1),r===87)for(let u=0;u<6;u++)i("413323",.089,-.044,-.063+u*.016,.14+.038*Z0(u),.002,.005,4);if(r!==87)for(let u=-2;u<3;u++)i("e7b25a",.071,-.044,-.025+u*.018,.164,.002,.003,1)}if(e==="paper"){t(14);const p=r===103?"eab34a":"d3e0d5";for(let u of[-1,1])i(p,-.049,-.026,u*.031,.186,.072,.006,1,-.51*u),i(p,-.049+u*.031,.023,0,.087,.072,.004,1,0,0,-u*.79);if(i("a94736",-.049,-.035,0,.163,.013,.059,1),r===103){t(1),i("1c5357",0,.212,.176,.287,.312,.122,4),i("da9854",0,.163,.24,.238,.134,.046,4),i("ffe8ad",0,.169,.265,.081,.028,.005,1);for(let u of[-1,1])b("213e43",[[u*.104,.175,.154],[u*.116,.434,.085],[u*.12,.457,-.055],[u*.116,.307,-.125],[u*.139,.136,-.066],[u*.106,.114,.156]],.018,1)}}if(e==="sing"&&(t(14),g(h,[.036,-.132,-.04],[-.047,.016,.064],.018,4),m(n,-.055,.027,.071,.034,.032,.034,5)),e==="bass"){t(1);const p="874330";m(p,.079,.078,-.205,.162,.153,.042,4),m(p,-.01,.087,-.205,.163,.117,.044,4),g("c98252",[.045,.082,-.205],[-.558,.294,-.21],.037,4,8);for(let u=-2;u<=1;u++)g("d9c694",[.142,.053+u*.009,-.251],[-.559,.303+u*.009,-.251],.0013,5);for(let u=0;u<10;u++)i("b69066",-.149-u*.036,.154+u*.0125,-.247,.004,.064,.006,5,0,0,-.34);b("453539",[[.157,.073,-.168],[.137,.393,.071],[-.087,.461,.054],[-.15,.402,-.065],[-.112,.116,-.208]],.019,4)}}const Dn=r=>(r=Math.max(0,Math.min(1,r)),r*r*(3-2*r));function gs(r,t,i=0){const m=(r*t+i)%1;return Dn((m-.07)*5)*(1-Dn((m-.48)*4.2))}function bs(r,t,i){const m=Zt.get(r);if(!m)return null;const g=t*(.946+.008*(r%13))+r*4.872,b=1-i,l=b*gs(g,.153),e=b*(.5+.5*Z0(g*3.67)),n=b*(.5+.5*Dt(g*1.91)),h=m==="date",v=m==="sing"||m==="bass",d=r>=102,p=m==="drink"||m==="date",u=m==="keys"||m==="kettle"||m==="mix"||m==="array",s=(t*.19+r%2*.5)%1,o=(h||d)&&s>.11&&s<.45;return{job:m,c:g,lift:l,beat:e,move:n,chat:o,active:b,lean:h?.035:d?.015+.084*l:u?.262+.079*n:p||v?.028:.105+.093*e,pitch:m==="scan"?-.47*l:h||v?-.03:d?-.31+.28*l:p?-.11+.19*l:u?-.49+.16*n:-.507+.32*l,yaw:m==="scan"?.61*Dt(g*.67)*(1-l):h?(r===35?1:-1)*(.33+.08*Z0(t*.92)):d?.087*Dt(g):.157*Z0(g*.87),turn:h?(r===35?1:-1)*.19:Z0(g*1.94)*(u||v?.137:.063),smile:h||d?.47:.03}}function xs(r,t,i,m,g,b,l,e,n){const{id:h,mesh:v}=r,d=i?1:-1,{job:p,c:u,lift:s,beat:o,move:a,active:c}=m,f=v.scale.y,k=(U,T,L)=>e.set(U/v.scale.x,T/f,L/v.scale.z),y=(U,T,L)=>e.set(U,T,L).sub(v.position).applyAxisAngle(ms,-v.rotation.y).divide(v.scale);let A=0;if(p==="cargo")e.set(d*.169,1.067+.147*s+.021*o,-.301-.056*s-.062*a);else if(p==="scan")i?e.set(.188-.164*s,1.122+.253*s,-.221-.022*a):e.set(-.098,1.1+.079*s,-.397),i&&(A=-.041+.836*s);else if(p==="radio"){if(!i)return n;e.set(.207,1.056,-.206).lerp(g.clone().add(De(.099,.041,-.159)),s)}else if(["check","probe","array","letters","credit"].includes(p)){const U=p==="probe",T=p==="letters",L=1.129+.188*s+.028*o,O=De(-.133+.044*a,L,-.346-.043*a+.056*s);if(e.copy(O),i)if(p==="credit")e.set(.227-.132*a,1.179+.102*s,-.271-.249*s);else if(T)e.add(De(.186-.089*a,.047+.084*o,-.019+.073*Z0(u*2.8)));else{const W=.5+.5*Dt(u*(U?7.21:10.128));e.add(De(.207+.058*Z0(u*1.84),.074+(U?.022:0)+.064*W*W,.055+.048*Z0(u*1.17))),p==="array"&&e.lerp(De(.113,1.28,-.557),o*c)}}else if(p==="mix"){y(26.744+.055*Z0(u*2.11+i),1.181+.021*o,i?-.256+.07*a:.239+.082*o);const U=i?s:0;e.lerp(g.clone().add(De(.126,.011,-.04)),U),A=1.347+1.51*U}else if(p==="keys"){const U=Math.pow(.5+.5*Z0(u*22+i*3.4),2)*c;y(29.707+.053*a,1.136-.022*U,-11.75+d*.093+.079*Z0(u*3.07+i)),A=1.29}else if(p==="kettle")if(h===34){const U=.066*Z0(u*13)*s;e.set(d*.125-.076*s,1.227+.169*s+U,-.341+.074*s+U),i||(e.x+=.113*s)}else i?e.set(.034+.127*Dt(u*2.1),1.184+.084*o,-.28+.085*Z0(u*2.1)):e.set(-.164,1.08+.078*a,-.354);else if(p==="drink"||p==="date")if(p==="date"&&i===(h===35?0:1)){const U=h===35?-1:1;y(22.105+U*.069,.979+.044*Z0(t*1.28)+.014*U,1.912+.024*Z0(t*.94)),A=.951}else if(i===(h===36?0:1)){const U=p==="date"?.45*s:s;e.set(.231*d,h>=104?.807:1.157+.021*a,-.256),e.lerp(g.clone().add(De(.074*d,.028,-.166)),U)}else if(h>=104)k(-.208,.692,-.348-.057*a),A=.889;else return n;else if(p==="paper"){const T=h===103?.719:.758;i?k(.075+.095*Z0(u*1.3),T+.139*s,-.362+.095*s-.076*a):k(-.114+.054*a,T-.041+.079*s,-.344+.091*s)}else if(p==="sing")i?e.copy(g).add(De(.064,.022,-.203-.14*s)):(e.set(-.281,1.174+.474*o,-.306),A=1.242+1.51*o);else if(p==="bass"){const U=.088*a;e.set(...i?[.082+.025*Z0(u*19),.181+.03*o,-.279]:[-.375+U,.263-.35*U,-.269]).applyMatrix4(r.rig[1])}else return n;const{upper:N,fore:I}=r.shape,H=e.clone().sub(b);return H.length()>N+I&&e.copy(b).add(H.setLength(N+I)),l.copy(Xe(b,e,De(d*.743,-1,.41),N,I)),A}const{sin:Re,cos:Tt,exp:ws,pow:_1,abs:Rt,max:en,min:tn,sqrt:ys}=Math,k0=(r,t)=>ws(-(r*r)/(t*t)),mt=[[-3,1,-46,-38],[0,22,-66,-15],[5,33,-74,-1],[14,47,-79,20],[27,57,-78,38],[44,64,-80,61],[66,69,-79,85],[84,73,-81,99],[105,74,-79,104],[122,74,-85,104],[148,76,-84,98],[165,73,-80,90],[181,66,-73,76],[198,46,-55,58],[210,23,-30,40],[215,1,4,7]];function W1(r){let t=0;for(;t<mt.length-2&&r>mt[t+1][0];)t++;const i=mt[t],m=mt[t+1],g=(r-i[0])/(m[0]-i[0]);return[1,2,3].map(b=>{const l=mt[en(0,t-1)],e=mt[tn(t+2,mt.length-1)],n=(m[b]-l[b])/(m[0]-l[0]),h=(e[b]-i[b])/(e[0]-i[0]);return(1-g)*(1-g)*((1+2*g)*i[b]+g*(m[0]-i[0])*n)+g*g*((3-2*g)*m[b]+(g-1)*(m[0]-i[0])*h)})}function X1(r,t){const i=Rt(r),m=k0(i-31,18);return 10*m*k0(t-109,12)-5*m*k0(t-108,6)-4*m*k0(t-126,8)-6*k0(i-38,23)*k0(t-86,17)-10*k0(i,9)*k0(t-90,32)-15*k0(i,12)*k0(t-74,10)-7*k0(i-12,6)*k0(t-69,5)+2*k0(i-9,3)*k0(t-66,2)-4.7*k0(i,22)*k0(t-48,17)-3.3*k0(i,18)*k0(t-45,4)-4*k0(i,17)*k0(t-35,5)+3*k0(i,16)*k0(t-26,5)-3*k0(i,21)*k0(t-15,10)+3*k0(i-25,6)*k0(t-39,5)}function ks(r){const{put:t,set:i,cable:m,sphere:g,box:b,loft:l,r:e,high:n}=r;i("face",1),l("skin",[[350,74,73,4],[415,55,59,3],[472,51,53,5],[514,45,50,11],[546,44,49,15],[566,47,51,15],[610,51,53,11]]),i("face",2),t("face",se(n?192:104,n?142:92,(p,u)=>{const s=(p-.5)*bt,o=-3+u*218,[a,c,f]=W1(o),k=-Re(s)*a,y=Tt(s),A=y>0?c*_1(y,.76)+X1(k,o)*y:f*-y,N=en(0,tn(1,(.37-y)*2.65)),I=N*N*(3-2*N),H=.5-k/209,U=.961-o/209;return[k,o,A,H*(1-I)+(.5-Math.sign(k)*.239)*I,1-en(.04,tn(.953,U*(1-I)+.662*I))]}));for(const p of[-1,1])if(g("skin",[p*73,89,0],[12,27,12],[.19,0,-p*.14]),g("lip",[p*82,91,-3],[3,15,8],[.3,0,-p*.15]),m("skin",[[p*78,74,-7],[p*84,90,6],[p*84,107,4],[p*79,111,-6],[p*77,93,-11]],2.55,8),g("skin",[p*83,87,-8],[3,6,5]),g("copper",[p*80,71,-6],[2.3,2.3,2.3]),n)for(let u=0;u<28;u++){const s=u/27,o=p*(18+26*s),a=106+6*Re(gt*s)+2*s,[c,f]=W1(a),k=ys(1-(o/c)**2),y=f*_1(k,.76)+X1(o,a)*k;m("hair",[[o,a,y],[o+p*s,a+.7,y-1.4],[o+p*s*2,a+2*e()+.7,y-2.6]],.125,3,3)}i("hair",2);function h(p,u,s=0){const o=111+70*Tt(p)-19*k0(Rt(p)-1.33,.24)-6*k0(p,.15)-6*k0(Rt(p)-.41,.21),a=o+(215-o)*Re(u*gt/2),[c,f,k]=W1(a),y=Tt(p),A=(5+s)*Tt(u*gt/2),N=-(c+A)*Re(p),I=(y>0?f*_1(y,.76)+X1(N,a)*y:k*-y)-A*y;return[N,a+(10+s)*Re(u*gt/2),I+u*u*6]}t("hair",se(80,26,(p,u)=>h((p-.5)*bt,u))),g("hair",[0,136,68],[67,75,55]);for(const p of[-1,1])for(let u=0;u<(n?44:18);u++){const s=e(),o=2*e(),a=18*e();m(u%5?"hair":"silk",[[p*(46+s*8),179,-62+s*17],[p*(65+o),159,-46+s*25],[p*(74+o),133,-30+s*27],[p*(73+o),110-a*.5,-18+s*25],[p*(74-o),91-a,-11+s*33]],.25+1*e(),4,n?17:8)}g("hair",[0,181,109],[55,53,53],[],36),g("web",[0,173,98],[54,21,40],[.7,0,0]);const v=n?298:94;for(let p=0;p<v;p++){const u=(e()-.5)*bt,s=e()*9,o=e(),a=[];for(let c=0;c<=7;c++){const f=c/7,k=h(u*(1-.25*f)+Re(f*gt)*.1,.011+f*.91,1+o*6);k[2]+=f*f*(85+s),k[1]+=Re(f*gt)*s-f**4*7,a.push(k)}m(p%4?"hair":p%8?"silk":"strand",a,.23+e()*(n?1.8:2.6),n?5:4,n?18:9)}for(let p=0;p<(n?82:30);p++){let u=[],s=e()*bt;for(let o=0;o<12;o++){const a=o*.42,c=s+o*.062,f=52+e()*4;u.push([Tt(a)*f,182+Re(a)*f*Tt(c),108+Re(a)*f*Re(c)])}m(p%4?"hair":"silk",u,.6+2*e(),4,n?26:12)}for(const p of[-1,1])for(let u=0;u<(n?31:13);u++){let s=48+e()*20,o=e()*39,a=6*e(),c=u%4?1:.32;m(u%4?"hair":"strand",[[p*(s-11),178-a,-62+o*.43],[p*s,166,-71+o*.36],[p*(s+7),127,-60+o*.42],[p*(s+13),104-c*24,-53+o*.42],[p*(s+2+a),89-c*(41+o*.45),-55+o*.41],[p*(s+9),72-c*(34+o),-47+o*.42]],.13+.62*e(),4,n?26:12)}for(let p=0;p<24;p++){const u=(e()-.5)*120;m("hair",[[u*.7,148,84],[u,107,90-Rt(u)*.31],[u,64,75-Rt(u)*.21],[u*1.1,12+40*e(),64-Rt(u)*.31]],.2+e()*1.4,4,10)}i("link",2);const d=-1;b("rubber",[d*75,67,11],[18,43,29],4,[.22,0,0]),b("alloy",[d*84,67,11],[4,39,24],1.8,[.22,0,0]),b("glass",[d*87,67,11],[4,36,22],1.8,[.22,0,0]),b("lamp",[d*89.2,67,9],[1,21,3],.4,[.22,0,0]);for(const p of[54,80])for(const u of[-5,5])g("copper",[d*89,p,11+u+(p-67)*.22],[1.15,1.35,1.35]);for(let p=0;p<5;p++)b("body",[d*89.5,61+2.5*p,15+p*.48],[1.3,1,5],.35);for(let p=0;p<2;p++){const u=d*(78+6*p);m(p?"body":"rubber",[[u,51,9],[u,33,11+p*5],[u*.9,-5,32+p*5],[u*.69,-58,29]],1.59,7),m("copper",[[u,45,9],[u,51,9]],2.26,8)}}const{sin:ue,cos:$e,abs:Ms}=Math,We=(r,t)=>Math.exp(-(r*r)/(t*t));function Un(r,t){return(i,m,g)=>{const b=-ue(g)*r,l=$e(g),e=-m,n=t?We(e-125,61):We(e-242,96),h=t?We(e-295,52):We(e-90,56)+.9*We(e-360,49),v=.12*e+b*2.7+l*ue(e*.016),d=h*(3.7*ue(v)+1.8*ue(1.63*v+2.6));i[0]+=r*(b*d+n*(t?3*b-2:4*b+3)),i[1]+=h*(b*5+ue(g*3+e*.033)*3),i[2]+=(t?9:-7)*n-l*d,t||(i[2]+=We(e-79,59)*5)}}function zs(r,t,i){const m=$e(i),g=-t,b=We(g-214,56)*(3.4*ue(.142*g+2.9*ue(i))+1.5*$e(7*i-.046*g));r[0]-=ue(i)*b,r[2]-=m*b+5*We(g-172,62)}function Ps(r){const{box:t,sphere:i,cable:m,set:g,loft:b,put:l,high:e,r:n}=r;g("shell",1),b("coat",[[-44,139,106,8],[-39,165,118,5],[3,163,118,5],[21,158,109,5],[46,149,102,5],[57,153,108,5],[68,144,99,4],[98,142,101,3],[117,137,99],[132,141,102],[143,138,101],[163,147,108],[215,155,118,-3],[273,166,133,-12],[320,165,124,-6],[361,174,105,2],[383,185,101,4],[409,178,93,4],[426,158,87,4],[446,107,74],[460,76,60]],3.4,e?48:28,(d,p,u)=>{const s=We(p-115,65)*ue(4*u+p*.064);d[1]+=s*7,d[2]-=$e(u)*s*3.5}),b("web",[[401,93,84,6],[441,85,82,7],[453,69,66,7],[475,64,63,8],[478,70,65,9],[485,68,67,8],[491,61,62,10],[514,60,61,11],[518,59,60,10],[519,44,47,12]],2.7);for(let d=0;d<5;d++){const p=Array.from({length:25},(u,s)=>{const o=bt*s/24;return[-63*ue(o),488+d*5+4*ue(3*o+.52*d),10-63*$e(o)]});m(d===1?"rim":"rubber",p,1.65,5,48)}const h=(d,p,u=0)=>{const s=(d-.5)*bt;return[-(98+12*p+u)*ue(s),397+p*(135-41*$e(s)-17*$e(2*s))+ue(5*s)*3*p,9-(106+p*15+u)*$e(s)]};l("coat",se(64,10,h));for(const d of[.04,.89,1])m(d===.89?"rim":"rubber",Array.from({length:33},(p,u)=>h(u/32,d,1)),d===1?4:2.2);const v=[[0,12,-111],[0,119,-103],[0,186,-124],[0,283,-150],[0,362,-115],[0,420,-106],[0,475,-116]];m("rubber",v,8),m("alloy",v.map(([d,p,u])=>[d,p,u-6]),2.5),t("alloy",[0,461,-118],[10,17,6],2),t("body",[0,441,-121],[12,32,3],1);for(const d of[-1,1]){g("shell",1);for(let s=0;s<2;s++)m(s?"rubber":"rim",[[d*(23+s*3),64,-102],[d*(21+s*3),161,-111],[d*(23+s*3),270,-148],[d*(23+s*3),358,-113],[d*(27+s*3),423,-97]],1.5);if(e)for(let s=0;s<24;s++){const o=Math.min(5,Math.floor(s/4)),a=s/4-o,[c,f]=[1,2].map(k=>v[o][k]*(1-a)+v[o+1][k]*a);t("rim",[d*8,c,f-2],[1.3,6,2])}for(let s=0;s<3;s++)t("tape",[d*(51+s*7),322-s*2,-130+s*2],[4,14,2],0,[.44,d*-.24,-.38]);t("web",[d*80,128,-81],[94,97,27],9,[.1,-d*.39,d*-.15]),t("rubber",[d*84,165,-96],[97,27,8],3,[.16,-d*.39,-d*.15]),g("rig",1);const p=[[d*126,94,-49],[d*115,183,-89],[d*92,292,-131],[d*113,382,-87],[d*137,425,-44],[d*136,434,33],[d*117,355,100],[d*111,170,94],[d*129,86,66]];for(let s=-3;s<=3;s++)m(s===0?"rubber":"web",p.map(([o,a,c])=>[o+s*5.4,a,c]),5.2);for(const s of[-1,1])m("rim",p.map(([o,a,c])=>[o+s*18.8,a,c-3]),1.1);for(const[s,o,a]of[[297,-132,.23],[213,-107,-.4]]){const c=d*(s===297?93:105);t("body",[c,s,o],[47,43,16],4,[a,0,.1*d]),t("alloy",[c,s,o-7],[42,34,6],2,[a,0,.1*d]),t("rubber",[c,s,o-11],[32,23,5],1,[a,0,.1*d]),t("web",[c,s,o-15],[34,12,5],1,[a,0,.1*d])}for(let s=0;s<4;s++)t("tape",[d*118,384+6*s,-94+3*s],[26,2,1],0,[.5,0,-d*.27]);const u=d<0?9:12;g("shell",u),b("coat",[[-314,31,38],[-276,53,56],[-250,61,57],[-236,54,57],[-207,56,58],[-171,56,61],[-151,59,64],[-109,61,67],[-68,66,72],[-21,70,82],[15,65,71,0,-5*d],[43,44,52,0,-13*d],[55,22,30,0,-24*d],[58,0,0,0,-31*d]],2.5,e?36:22,zs),b("orange",[[-149,65,68],[-120,67,69],[-65,71,77],[-19,75,86],[12,70,76,0,-3*d],[31,60,64,0,-10*d],[42,49,57,0,-14*d],[52,37,43,0,-21*d],[59,20,25,0,-30*d],[62,2,6,0,-37*d]],2.2),m("web",[[d*99,437,-14],[d*126,442,-13],[d*152,435,-11],[d*180,421,-10]].map(([s,o,a])=>[s-d*165,o-387,a]),5);for(let s=0;s<3;s++)m("rim",[[d*53,-180-10*s,-17],[d*54,-193-10*s,3],[d*55,-196-12*s,26]],1.2,4);b("web",[[-188,63,68],[-145,67,72]],1.4),b("tape",[[-176,66,70],[-156,68,73]],1.4);for(const s of[-1,1])m("rubber",[[-d*4,54,s*16],[d*43,23,s*40],[d*59,-46,s*52],[d*56,-143,s*43]],2.1);t("rubber",[d*73,-68,0],[9,85,67],4),t("web",[d*77,-68,0],[6,77,59],2);for(let s=0;s<3;s++)t("tape",[d*81,-58+s*12,0],[1,7,33],0,[.31,0,0]);if(t("orange",[d*81,-87,0],[2,3,41]),g("shell",u+1),b("coat",[[-245,39,41],[-218,43,40],[-205,46,47],[-177,47,48],[-141,49,53],[-111,54,57],[-83,55,59],[-56,55,58],[-39,54,57],[-21,51,54],[4,49,52],[25,39,41],[34,27,29]],2.5),b("rubber",[[-247,43,44],[-212,49,48],[-201,50,51]],1.2),t("web",[d*52,-103,-3],[16,124,73],7,[.02,0,-d*.05]),d===-1){t("body",[-60,-113,-5],[16,80,51],6),t("glass",[-70,-113,-5],[6,71,44],2);for(let s=0;s<7;s++)t(s<3?"lamp":"rim",[-74,-136+s*7,-9+s],[1,2,10+2*s])}g("gloves",u+2),b("web",[[-35,31,41],[-13,35,42],[5,34,36],[22,31,34]],1),m("rim",[[d*20,-24,-26],[d*27,-35,-11],[d*28,-36,15],[d*19,-37,33]],1.6,5),i("rubber",[0,-47,0],[29,61,47],[.11]),t("web",[d*21,-56,-2],[19,61,68],8);for(let s=0;s<4;s++){const o=-31+s*20,a=[66,71,67,55][s];m("rubber",[[d*6,-72,o],[d*10,-98,o],[d*2,-96-a*.47,o-3],[-19*d,-79-a,o-6]],9.4,8),i("coat",[d*26,-80,o],[11,17,10])}m("web",[[0,-24,-25],[-d*20,-61,-48],[-d*27,-96,-44]],14,9)}g("rig",1),t("web",[0,264,-148],[180,27,13],5),t("body",[15,264,-158],[62,35,17],4);for(const d of[-6,4,32,37])t("alloy",[d,264,-166],[3,21,3]);t("orange",[17,264,-168],[13,21,4],1);for(let d=0;d<6;d++)t("rim",[54+d*5,264,-156],[1,20,2]);g("pack",1),t("web",[0,255,112],[241,317,93],25),t("rubber",[0,258,159],[213,300,63],19),t("body",[0,266,189],[181,264,32],13),t("coat",[0,268,205],[164,245,14],5);for(const d of[-1,1]){t("alloy",[d*94,258,196],[10,239,15],4),t("web",[d*120,232,132],[46,151,74],10);for(let p=0;p<4;p++)t("rubber",[d*124,197+21*p,164],[41,11,11],3);for(let p=0;p<5;p++)i("alloy",[d*75,162+50*p,213],[3,3,3],[],9)}for(let d=0;d<9;d++)t("rubber",[0,164+d*10,214],[128,7,8],2),t("rim",[0,166+d*10,218],[121,1.5,3]);t("orange",[0,313,214],[131,93,9],3);for(const d of[14,28,39])t("web",[d,284,219.5],[3,18,2]);for(const d of[276,292])t("web",[21,d,219.5],[14,3,2]);for(let d=0;d<12;d++)t("alloy",[-44+8*d,334,228],[1,3,2]);t("rubber",[0,322,222],[116,49,10],4);for(let d=0;d<12;d++)t(d<7?"lamp":"body",[-44+8*d,321,228],[5,14,4]);for(let d=0;d<3;d++)t("tape",[-44+16*d,284,220],[9,18,2],0,[0,0,-.42]);for(let d=0;d<2;d++){const p=d*31+20;m("alloy",[[p,399,164],[p,423,164]],11,10),m(d?"red":"rubber",[[p,424,164],[p+13,468,150],[121+d*8,419,81],[149,419-d*7,57],[149,415,-48],[140,372,-83]],5,8);for(let u=0;u<4;u++)m("body",[[p,424+u*4,164],[p,426+u*4,164]],7,7)}m("rubber",[[-69,398,152],[-69,526,154]],5,8),m("body",[[-69,514,154],[-69,565,154]],3,8),m("copper",[[-69,552,154],[-69,557,154]],4,9)}function js(r){const{box:t,sphere:i,cable:m,set:g,loft:b,high:l}=r;g("pants",0),b("cloth",[[-111,54,65,9],[-98,116,93,8],[-89,143,112,8],[-71,163,123,8],[-46,174,126,10],[-34,177,124,11],[-11,171,121,8],[25,161,116,5],[65,139,102]],2.6),b("web",[[-39,178,129,10],[-34,179,130,10],[-3,174,128,9],[5,169,124,9]]),t("rubber",[0,-20,-122],[59,35,11],4),t("alloy",[0,-19,-129],[44,24,6],3),t("body",[0,-19,-133],[31,13,4],2),m("web",[[0,-93,-86],[0,-74,-115],[0,-52,-118],[0,-39,-119]],2.7,5);for(const e of[-1,1])t("cloth",[e*75,-17,-109],[14,51,8],2,[0,-e*.42,0]),m("rim",[[e*57,-38,-115],[e*108,-67,-87],[e*149,-85,-56]],1.7);b("rubber",[[7,161,115],[43,156,112]]);for(const e of[-1,1]){const n=e===-1?3:6;g("pants",n),b("cloth",[[-471,46,52],[-445,60,65],[-422,61,67],[-401,64,71],[-372,68,74],[-347,66,73],[-307,71,78],[-244,76,86],[-182,81,94],[-138,87,98],[-112,91,103],[-81,91,108],[-54,86,105],[-27,80,96],[0,72,81],[31,53,71]],2.3,l?40:24,Un(e,!1));for(const h of[-1,1])m("web",[[e*82,-103,29*h],[e*79,-206,29*h],[e*70,-305,29*h],[e*64,-367,21*h]],1.8,5);t("cloth",[e*98,-197,9],[25,126,106],10);for(let h=0;h<2;h++)t("web",[e*112,-174,37-53*h],[9,53,15],3),t("alloy",[e*117,-191,37-53*h],[5,12,12],2);t("web",[e*80,-181,9],[40,155,114],13,[.05,0,.03]),t("rubber",[e*101,-131,10],[12,50,113],5);for(const h of[-23,39])t("rim",[e*106,-149,h],[7,16,17],2);m("web",[[e*42,-36,-88],[e*60,-187,-64],[e*47,-345,-59]],2),g("pants",n+1),b("cloth",[[-414,44,43],[-332,52,61],[-306,57,64],[-283,55,63],[-256,51,61],[-209,54,62],[-164,61,68],[-105,64,69],[-68,62,66],[-37,57,63],[0,61,64],[26,52,46]],2.4,l?40:24,Un(e,!0));for(const h of[-92,-232]){const v=h===-92?66:57;b("web",[[h-12,v,v+4,6],[h-9,v+2,v+6,6],[h+9,v+2,v+6,6],[h+12,v,v+4,6]]),t("body",[e*(v+2),h,14],[9,24,41],4),t("rim",[e*(v+7),h,7],[4,16,15],1)}m("rim",[[e*44,-138,-44],[e*42,-203,-39],[e*40,-249,-40],[e*44,-300,-38]],2),t("web",[0,-19,-55],[108,126,43],21),t("body",[0,-16,-75],[89,92,18],8);for(let h=-2;h<=2;h++)t("rubber",[0,-17+15*h,-85],[72-9*Ms(h),6,6],2);g("boots",n+2),b("rubber",[[-84,60,144,-64],[-73,67,146,-64],[-51,66,147,-64],[-33,65,138,-59],[-11,57,121,-47],[16,54,87,-20],[47,57,69,-3],[103,61,75,0],[116,60,68],[119,34,51]]),b("web",[[-54,67,147,-65],[-32,65,139,-60],[-12,60,124,-49],[24,54,81,-10],[87,62,77],[100,64,77]],1.3),b("rubber",[[-65,54,59,-146],[-59,61,68,-146],[-45,62,70,-145],[-34,59,66,-145],[-24,55,60,-142],[-18,51,56,-138],[-13,45,49,-129],[-10,34,37,-121],[-8,18,16,-113]],.8,l?36:20,(h,v,d)=>{h[0]-=e*3.5*$e(d),h[1]+=Math.max(0,(-h[2]-162)*.104)});for(const h of[-1,1])m("rim",[[h*41,-13,-86],[h*47,-22,-126],[h*49,-27,-167],[h*31,-29,-197],[0,-29,-205]],1.45,5),m("web",[[h*38,8,-95],[h*54,-21,-99],[h*64,-38,-72],[h*56,-35,12],[h*56,25,26]],3.2,5);m("web",[[0,86,69],[0,127,78],[0,138,60],[0,110,52]],6.5,6);for(let h=0;h<11;h++)t("rubber",[0,-86,-187+24*h],[h===0||h===10?78:105,11,15],3,[0,.04*e,0]);for(let h=0;h<6;h++){const v=2+h*15,d=-105+Math.min(42,11*h);for(const p of[-1,1])i("alloy",[p*33,v,d],[5,5,5],[],10),m("rubber",[[p*33,v,d],[0,v+6,d-21],[-p*33,v+9,d+5]],3.2)}}}function Ss({set:r,loft:t,sphere:i,cable:m}){r("jersey",1),t("coat",[[-47,166,106],[-37,163,107],[-9,157,107],[8,155,107],[21,145,99],[49,153,105],[61,144,98],[86,139,94],[116,131,92],[130,129,91],[143,137,98],[156,138,98],[183,137,96],[219,143,102,-4],[272,157,116,-12],[299,160,113,-9],[331,159,103,-4],[374,171,92,2],[397,167,85,3],[419,147,79,3],[435,110,72],[443,71,59]],2.85,28,(b,l,e)=>{b[1]+=4*Math.sin(l*.085+3*e)*Math.min(1,Math.max(0,(391-l)/75)),b[2]+=3*Math.cos(5*e-l*.056)*Math.sin(l*.023)}),t("web",[[430,85,68],[441,80,65],[449,74,61],[450,66,59],[445,48,48]],1),t("tape",[[436,83,68],[439,81,67]],.36);for(let b=0;b<3;b++){const l=[];for(let e=0;e<=14;e++){const n=e*Math.PI/7,h=65+b*9+9*Math.sin(n);l.push([h,326+10*Math.cos(n),-109+.353*(h-59)])}m("orange",l,1.54,4,15)}for(const b of[-1,1]){const l=b<0?9:12;r("jersey",l),t("skin",[[-301,28,32],[-281,39,39],[-251,42,41],[-211,45,46],[-176,48,52],[-129,51,55],[-110,39,41]],0,20),t("coat",[[-171,54,57],[-168,59,62],[-158,60,62],[-149,56,59],[-127,58,60],[-112,60,63],[-77,63,64],[-42,66,73],[-6,65,71],[19,59,61,0,-6*b],[38,43,48,0,-14*b],[49,24,29,0,-20*b],[53,0,0,0,-23*b]],1.88,22),t("tape",[[-155,61,64],[-151,60,63]],.54),t("orange",[[-143,59,62],[-135,61,63]],.85),r("jersey",l+1),t("skin",[[-248,24,27],[-202,25,29],[-166,28,33],[-115,34,37],[-73,39,42],[-40,41,43],[-16,40,41],[4,38,37],[20,28,27],[30,2,6]],0,20),i("skin",[0,-13,3],[40,44,40],void 0,14),b===-1&&(t("web",[[-208,27,31],[-193,29,33]],.37),t("orange",[[-198,29,34],[-195,29,34]],.22)),r("hands",l+2),t("skin",[[-92,11,28],[-81,16,36],[-56,21,39],[-42,22,38],[-28,22,31],[-9,23,27],[15,24,28],[25,18,22]],0,16),i("skin",[-7*b,-48,-20],[17,31,19],[.25,0,-.095*b]);for(let n=0;n<4;n++){const h=n*17.9-26,v=[65,72,66,52][n],d=[8.7,8.85,8.4,7.55][n],p=[[2*b,-72,h],[6*b,-90,h],[3*b,-82-v*.42,h],[b*-3,-81-v*.75,h-2],[-b*14,-79-v,h-4]];m("skin",p,d,7,11),i("skin",p[4],[d,d*1.04,d],void 0,8),i("skin",p[2],[d*1.02,d*1.17,d*1.02],void 0,8),i("nail",[b*(-10+d*.81),-73-v,h-3.3],[1.52,6.38,d*.63],[.11,0,-.545*b],10)}const e=[-39*b,-94,-35];m("skin",[[0,-29,-19],[-13*b,-53,-36],[-29*b,-72,-43],e],10.31,8,10),i("skin",e,[10.2,10.2,10.2],void 0,8)}}function As(r){const t=r.map(e=>e.reduce((n,h)=>n+h.index.count,0)),[i,m,g,b,l]=t;return{street:[0,i+m+g],eat:[i,m+g+b],rest:[i+m,g+b+l]}}async function Is(r=1,t=!1,i=!1){const m=await new Yn().loadAsync("./cover/skin.webp");m.colorSpace=ln,m.anisotropy=8;const g=Oa(Ea(m),r,t);ks(g),Ps(g),js(g),i&&Ss(g);const b=g.finish(),l=b.bones,e=(...v)=>new j0(...v),n=e(0,-1,0);function h(v,d,p,u){const s=p.clone().sub(d);l[v].position.copy(d),l[v].scale.y=s.length()/u,l[v].quaternion.setFromUnitVectors(n,s.normalize())}l[0].position.y=l[1].position.y=Y0.pelvis,l[2].position.set(0,Y0.pelvis+Y0.chin,-.009);for(const v of[-1,1]){const d=v<0?0:3,p=e(v*Y0.hip,Y0.pelvis,0),u=e(v*Y0.stance,.0915,-.009+v*.015),s=Xe(p,u,e(v*.1,0,-1),Y0.thigh,Y0.shin);h(d+3,p,s,st.thigh),h(d+4,s,u,st.shin),l[d+5].position.copy(u),l[d+5].rotation.y=-v*.1;const o=e(v*Y0.shoulder,Y0.pelvis+Y0.clavicle,-.007),a=o.clone().add(e(v*.066,-.285,.022)),c=a.clone().add(e(v*.012,-.244,-.052));h(d+9,o,a,st.upper),h(d+10,a,c,st.fore),l[d+11].position.copy(c),l[d+11].rotation.set(.18,-v*.1,.035*v)}return b.root.updateMatrixWorld(!0),b}async function Ns({mesh:r,mat:t}){const{root:i,materials:m}=await Is(0,!0,!0),g=[[],[],[],[],[]];i.traverse(e=>{if(!e.isMesh)return;const n=e.geometry,h=e.parent.userData.joint,v=n.attributes.position.count,d=e.material,{finish:p,part:u}=e.userData,s=p==="face"?1:d.map===m.orange.map?3:d.map?2:p==="lamp"?4:0,o=p==="hair"||p==="silk"||p==="strand"?3:p==="skin"||p==="nail"||u==="face"&&p!=="copper"?2:d.metalness>0||p==="lamp"?4:1,a=new Float32Array(v*3),c=new Uint8Array(v*2),f=new Uint8Array(v).fill(s);for(let y=0;y<v;y++)if(d.color.toArray(a,y*3),c[y*2]=h,c[y*2+1]=o,(p==="skin"||p==="nail")&&(u==="hands"||u==="jersey")){const A=-n.attributes.position.getY(y),N=u==="hands"?M1.smoothstep(A,.018,.115):0,I=Math.abs(n.attributes.normal.getZ(y)),H=N*M1.smoothstep(I,.48,.96),U=N*Math.max(0,1-200*Math.min(Math.abs(A-.086),Math.abs(A-.108))),T=p==="nail"?1:.94-.3*H-.14*U;a[3*y]*=T*(.74-.04*N),a[3*y+1]*=T*(.67-.107*N),a[3*y+2]*=T*(.62-.095*N)}n.setAttribute("reflectance",new Yt(a,3)),n.setAttribute("jointKind",new Yt(c,2)),n.setAttribute("paintId",new Yt(f,1)),g[u==="gloves"?0:u==="shell"||u==="rig"||u==="pack"?1:u==="hands"?3:u==="jersey"?4:2].push(n)});const b=g.flat(),l=rn(b);if(!l)throw Error("Incompatible character streams");return l.userData.wardrobe=As(g),l.setDrawRange(...l.userData.wardrobe.street),r.geometry=l,r.frustumCulled=!1,b.forEach(e=>e.dispose()),t.uniforms.fit.value.set(1,1,1),t.uniforms.complexion.value.set(1,1,1),Object.assign(t.uniforms,{skinPlate:{value:m.face.map},weaveMap:{value:m.coat.map},wearMap:{value:m.orange.map}}),t.defines.LAN_HERO=1,t.side=rt,t.needsUpdate=!0,l.index.count/3}const a0=(...r)=>new j0(...r),Ls=()=>new re,un=a0(0,-1,0),ro=()=>new Jt,{sin:Q,cos:r0,PI:J0}=Math,T0=(r,t=0,i=1)=>Math.min(i,Math.max(t,r)),Cn={1:[1.015,.948,1.02],7:[.897,.924,.872],19:[.945,1.085,.871],21:[1.04,1.103,1.071],22:[1.055,.976,1.07],23:[.975,1.045,.987],25:[1.025,1.126,1.064],26:[1.015,1.084,1.029],27:[1.03,1.132,1.045],31:[.958,1.114,.902],33:[1.004,1.091,.981],34:[1.032,.957,1.029]},io=new Set([2,4,5,22,23,26,27,30,32,33,34,35,36,39,40,41,43,45]),dn=[["21494b","263340","e2af42","b36d45","21191b"],["706748","342f2d","d8d5ad","a26240","171419"],["8d3932","282f3b","f9c96d","c07c59","1b1514"],["302c46","1f2429","3cd7d9","b57149","17212c"],["6b2346","201f32","5be1bd","ca8a67","2d1529"],["262637","2e333b","f85b86","a96343","201b25"],["bc8148","262928","ffe674","b66b44","191418"],["5f7283","2d302b","eff7e7","ad6b4c","251a19"],["18594a","453736","e6c08b","d08761","241716"]],k1={102:["a03d3b","2a3039","f5bb6b","c97d56","271619"],103:["eab54c","374f62","b33c39","da9565","231716"],104:["426d75","242f35","bad5c4","ab6949","30231f"],105:["715771","36424d","e3be95","b67959","9e9588"],35:["4d6768","243139","ffcd98","ca8a67","291c25"],36:["913f44","232936","c9e2d8","b57149","171719"],86:["683c4d","1c2931","f1949a","bb7255","1a0d11"],87:["2c514d","1b2425","6de6c7","be7648","1b1916"],88:["1e2429","1b1e28","d93729","cc865c","271c18"],89:["78503a","343534","fcbd49","bd784d","241718"],90:["305663","233441","97ffdb","d99871","171315"],91:["323643","272329","f12828","9c5f47","1c1316"],93:["27252b","291c1b","ff69a6","b67c5d","5b112f"],1:dn[1],60:["595a7b","292e3e","f6dda3","b76843","281821"],61:["376156","222635","c7e8df","a46646","241817"],62:["a5493b","452834","e8ab65","c68757","231718"],63:["7a664d","212b32","e8bd72","9b6041","161419"],80:["334065","202d43","d0aa61","ad7758","282023"],81:["934738","342839","decab5","9e6046","211e1d"],82:["d9c794","634549","4c7989","c27b56","2a1919"],83:["1b5667","233543","ffe9a9","955638","181420"],84:["926031","34363a","d8f5ef","995739","282220"],85:["234460","242839","cef1d1","b3704a","26191d"],55:["d3d7bf","32454e","619b88","b17456","373735"],56:["4d746c","2f373c","d6a862","af6644","261619"],57:["44568b","232a32","8ed1cc","ba7955","191715"],41:["416067","31303b","e6ce91","aa6648","201716"],42:["77634d","2b302e","e08d3b","986145","2d201d"],43:["692838","32232e","d8a956","bd7959","21191a"],44:["276378","243445","c5dfa6","a06443","1a1513"],45:["9a482b","402e23","d8bd7c","aa6741","261e1c"],46:["3b5746","333130","d09743","ab6c45","261d1c"],19:["87aca2","759b99","eed6b4","c89070","655c56"],20:["97bac3","232737","f8f1e4","b17352","211d19"],21:["3e5662","283445","fbc85d","a96948","777168"],22:["ce6b2b","26344c","eeeac8","b67d57","211a17"],23:["398481","1e494a","e7f9ec","ca8765","312522"],24:["785143","373639","e6b572","c47d55","221a19"],25:["e28433","343843","f4e6b9","b0805c","3e3530"],26:["303b40","394248","dd5448","a56545","221d17"],27:["324a53","243138","bfa382","955637","453b32"],28:["667a71","293533","f7ce80","bc8256","28201a"],29:["7d3831","423d3a","f7b141","ac6a43","191714"],30:["2e5356","293337","ec6856","ba805b","2e1d19"],31:["663f67","331f2b","fccf8a","c38864","958779"],32:["b0d6d3","609591","d9faef","d69667","241b17"],33:["8f2d31","35302d","ffdca7","b97450","231b17"]};function Fn(r,t,i=!1,m=!1){const g=!!yt(t).seat,b=t>=60&&t<=73,l=t>=102||b||t>=74&&t<=82||[4,11,13,14,16,18,20,31,35,36,37,38,39,40].includes(t),e=[19,21,27,31,105].includes(t),n=t===19,h=t===33,v=t===23||t===32||t===55,d=l||v||n||h||[20,24,28,31].includes(t),[p,u,s,o,a]=k1[t]||dn[r],c=t===55?!1:r%2===0,f=t===23||t===57||t<19&&[0,2,3,5,6,8].includes(r),k="392b24",y="1d1e22",A="c09462",N="11141b",I=[],H=[],U=[],T=[];let L=0;function O(z,w){return w!==1&&w!==13?w:w+(z===p?32:z===u?64:z===s?96:0)}function W(z,w,P,j=3){if(i)return;j=O(z,j);const S=5,D=new Ae(j>=32?16777215:"#"+z),R=I.length/3;let G=a0(1,0,0);for(let E=0;E<w.length;E++){const Z=a0(...w[E]),K=a0(...w[Math.min(w.length-1,E+1)]).sub(a0(...w[Math.max(0,E-1)])).normalize();Math.abs(K.dot(G))>.99&&G.set(0,0,1);const t0=a0().crossVectors(K,G).normalize();G.crossVectors(t0,K).normalize();for(let o0=0;o0<S;o0++){const l0=o0*2*J0/S,z0=P[E],e0=Z.clone().addScaledVector(G,r0(l0)*z0).addScaledVector(t0,Q(l0)*z0*.84);_(e0.x,e0.y,e0.z,D,j,.85+.12*r0(l0));const m0=R+E*S+o0,g0=R+E*S+(o0+1)%S;E&&H.push(m0-S,g0-S,m0,g0-S,g0,m0)}}}function _(z,w,P,j,S,D=1){I.push(z,w,P),U.push(j.r*D,j.g*D,j.b*D),T.push(L,S)}function B(z,w,P=1,j=12,S=null){i&&(j=Math.min(j,P===18?22:L===2?12:9)),P=O(z,P);const D=new Ae(P>=32?16777215:"#"+z),R=I.length/3;for(let E=0;E<w.length;E++){let[Z,K,t0,o0=0,l0=0,z0=1]=w[E];for(let e0=0;e0<j;e0++){const m0=e0/j*J0*2,g0=Q(m0),F0=r0(m0),W0=[l0+g0*K,Z,o0-F0*t0];S&&S(W0,g0,F0,E),_(...W0,D,P,z0);let h0=R+E*j+e0,U0=R+E*j+(e0+1)%j;E&&H.push(h0-j,h0,U0,U0,U0-j,h0-j)}}const G=R+j*(w.length-1);for(let E=1;E<j-1;E++)H.push(R,R+E,R+E+1,G,G+E+1,G+E)}function X(z,w,P,j,S,D,R,G=1,E=10,Z=6){if(i){if(Math.max(S,D,R)<.017)return;Z=Math.min(4,Z),E=Math.min(7,E)}const K=[];for(let t0=0;t0<=Z;t0++){let o0=J0*(t0/Z-.5);K.push([P+D*Q(o0),S*r0(o0),R*r0(o0),j,w,.89+.11*Q(o0)])}B(z,K,G,E)}function F(z,w,P){P=O(z,P);const j=new Ae(P>=32?16777215:"#"+z),S=w.attributes.position,D=w.index.array,R=I.length/3;for(let G=0;G<S.count;G++)_(S.getX(G),S.getY(G),S.getZ(G),j,P);for(let G of D)H.push(R+G);w.dispose()}function M(z,w,P,j,S,D,R,G=1,E=0,Z=0,K=0){i&&Math.min(S,D,R)<.012||F(z,new de(S,D,R).rotateX(E).rotateY(Z).rotateZ(K).translate(w,P,j),G)}function V(z,w,P,j,S=1,D=6){if(i&&j<.007&&S!==16&&S!==8)return;let R=a0(...P).sub(a0(...w)),G=a0(...w).lerp(a0(...P),.5);R.lengthSq()<1e-9||F(z,new te(j,j,R.length(),i?4:D,1,!0).applyQuaternion(ro().setFromUnitVectors(un,R.normalize())).translate(...G),S)}function q(z,w,P,j=1){for(let S=1;S<w.length;S++)V(z,w[S-1],w[S],P,j)}if(m){L=2;const z=t===0?"ef9824":{17:"b84224",18:"f0b542",39:"a5d2cf",40:"365965"}[t]||s;B(z,[[.111,.118,.135,.013],[.152,.125,.143,.01],[.195,.114,.132,.012],[.229,.089,.107,.014],[.252,.056,.065,.016],[.26,.012,.015,.017]],4,28,(P,j,S,D)=>{D<3&&(P[1]-=(1-D*.33)*(.068-.091*Math.max(0,S)))});const w=(P,j,S)=>{P[1]+=.091*Math.max(0,S)};B(N,[[.036,.116,.137,.012],[.049,.121,.139,.012]],4,28,w),B("fce19e",[[.054,.122,.14,.012],[.062,.123,.141,.012]],5,28,w),B("172837",[[.073,.105,.127,-.006],[.094,.115,.139,-.007],[.141,.116,.14,-.008]],4,28,(P,j,S)=>{S<0&&(P[2]=.004)}),X(N,0,.151,-.113,.115,.01,.061,4,26,6);for(const P of[-1,1])X(N,P*.118,.103,.002,.012,.027,.028,4),X(A,P*.126,.103,.002,.009,.018,.018,5),V(N,[P*.094,.071,0],[P*.071,-.014,-.042],.009,4),V("ffe7be",[P*.038,.115,.147],[P*.016,.115,.153],.008,5);if(M(N,0,.117,.155,.104,.033,.015,4),M("ff3514",0,.117,.164,.08,.013,.013,6),!t)return C();L=0}B(u,[[-.11,.086,.074,.008],[-.094,.141,.103,.014],[-.067,.17,.123,.014],[-.034,.176,.124,.011],[.008,.167,.119,.007],[.036,.157,.105],[.095,.14,.094]],1,18);const Y=c?.14:.156,$=c?.156:.171;L=1,B(p,[[-.059,.168,.121,.007,0,.53],[-.05,.177,.126,.008],[-.022,.176,.125,.007],[.008,.171,.12],[.041,.165,.117],[.059,.166,.118,0,0,.69],[.072,.169,.122],[.086,.159,.112],[.102,Y+.011,.112],[.113,Y+.006,.106,0,0,.76],[.128,Y+.012,.113],[.151,Y,.105],[.166,Y,.105],[.185,Y+.007,.111],[.211,Y+.012,.11],[.242,$-.005,.116,-.003],[.272,$+.003,.12,-.006],[.302,$+.008,.125,-.008],[.328,$+.009,.127,-.005],[.358,$+.012,.117],[.382,$+.017,.107],[.399,$+.016,.102],[.413,$+.01,.098],[.428,$+.006,.091],[.44,$-.011,.087],[.457,.121,.077],[.472,.089,.069],[.479,.071,.061]],1,32,(z,w,P,j)=>{const S=(z[1]-.168)/.147,D=Math.exp(-S*S),R=Q(10*w+1.1*P+z[1]*32)*.004+r0(18*w-8*P+z[1]*21)*.002;z[1]+=D*(.013*w*Q(j*.887)+.009*Q(w*5+j*.45)),z[2]-=P*(R+.0025*Q(j*2.36))*D,z[0]+=w*R*.48;const G=Math.exp(-(((z[1]-.315)/.079)**2))*Math.abs(w)**4;z[2]+=G*(.007+.003*r0(155*z[1]+4*w)),z[0]-=G*w*(.014+.004*Q(113*z[1]-3*w)),c&&P>0&&(z[2]-=.009*Math.exp(-(((z[1]-.293)/.052)**2+((Math.abs(z[0])-.068)/.058)**2)))}),d||B(y,[[.018,.17,.122],[.059,.166,.12]],4,20);const x=l&&!v&&(r===4||r===5||r===7||r===8);x?(B(p,[[.441,.111,.091],[.466,.096,.081],[.477,.079,.073]],1,16),B(s,[[.46,.101,.083],[.469,.097,.081]],1,16,(z,w,P)=>{z[1]-=.009*P})):(B(p,[[.422,.101,.086],[.47,.094,.081],[.495,.085,.078]],1,16),B(s,[[.481,.091,.081],[.488,.089,.08]],1,16)),d||M(A,0,.044,-.121,.068,.042,.011,5),!n&&!l&&q(y,[[0,.05,-.113],[0,.156,-.118],[0,.305,-.145],[0,.37,-.125],[0,.464,-.071]],.006,4),!n&&!l&&M(A,.003,.352,-.132,.012,.034,.012,5);for(let z of[-1,1])if(!(n||x)){if(c&&r){q(s,[[z*.07,.452,-.053],[z*.042,.401,-.106],[z*.07,.35,-.129],[z*.13,.246,-.068]],.003,1);for(let w=0;w<3;w++){const P=.334-.027*w;V(s,[z*.008,P,-.144],[z*.036,P,-.139],.0028,1),X(A,z*.009,P,-.147,.005,.005,.004,5,8,4)}}else M(p,z*.093,.283,-.118,.092,.106,.029,1,0,-z*.31),M(s,z*.093,.329,-.136,.091,.012,.009,1,0,-z*.31);d||(M(k,z*.15,.025,.013,.067,.104,.091,4),M(A,z*.15,.027,-.035,.033,.015,.013,5))}if(l&&!x||v){for(const z of[-1,1])if(W(s,[[z*.072,.48,-.038],[z*.1,.435,-.056],[z*.059,.385,-.119],[z*.01,.422,-.095]],[.007,.009,.01,.003],1),q(u,[[z*.086,.432,.048],[z*.127,.433,.018],[z*.163,.417,.002]],.0026,1),!i)for(let w=0;w<8;w++){const P=.353-w*.017;V(s,[z*.009,P,-.142],[z*.009,P-.006,-.142],76e-5,1,4)}if(!i)for(let z=0;z<3;z++)X(s,0,.331-.046*z,-.144+z*.007,.0046,.0046,.002,4,8,4)}if(!r||r===1){const z=(w,P,j,S,D,R)=>{const G=[[-1,.69],[-.955,.861],[-.83,.95],[-.56,.99],[.04,1],[.47,.99],[.743,.976],[.911,.91],[.976,.76],[1,.54]];B(w,G.map(([E,Z])=>[j+E*D,S*Z,R*Z,P,0,.84+.16*E]),1,28,(E,Z,K,t0)=>{E[0]=S*G[t0][1]*Math.sign(Z)*Math.pow(Math.abs(Z),.46),E[2]=P-R*G[t0][1]*Math.sign(K)*Math.pow(Math.abs(K),.53),E[1]+=.004*Q(Z*4+t0)+.002*K})};z("343229",.153,.219,.144,.19,.084),z("57442f",.221,.196,.122,.119,.055),z(p,.219,.335,.138,.049,.048);for(const w of[-1,1])q("2b2520",[[w*.094,.082,.24],[w*.118,.113,.245],[w*.119,.272,.249],[w*.099,.309,.242]],.004,4),q("88745a",[[w*.096,.034,.196],[w*.134,.073,.195],[w*.144,.272,.188],[w*.136,.375,.19],[w*.095,.401,.184]],.0032,1),M("231e1b",w*.073,.31,.267,.022,.057,.014,4),M("997b52",w*.073,.287,.274,.024,.016,.008,5);for(let w of[-1,1])q(y,[[w*.1,.054,.224],[w*.106,.42,.201],[w*.133,.457,.008],[w*.138,.349,-.117],[w*.121,.112,-.081]],.017,4),M(A,w*.103,.266,.264,.033,.034,.012,5),M(y,w*.103,.176,.264,.022,.142,.01,4);M(N,0,.209,.278,.149,.077,.009,4);for(let w=0;w<3;w++)M(w===0?s:"72e1cb",-.029+w*.032,.218,.286,.017,.039-w*.009,.008,6);for(let w=0;w<7;w++)M("807765",-.041+w*.014,.129,.274,.006,.017,.006,5);V(N,[.119,.39,.161],[.13,.55,.18],.004,4)}if((r===2||r===8)&&!n&&!h&&!v&&!x){const z=g?-.047:t===18?-.076:-.127,w=(P,j,S)=>{P[2]+=.004*r0(17*j),P[1]+=.016*j+.029*Math.abs(j)**7};B(p,[[z,.192,.149,.009],[z+.026,.189,.143,.008],[-.018,.179,.136],[.03,.167,.123]],1,28,w),B(s,[[z+.006,.193,.152,.008],[z+.012,.193,.151,.008]],1,28,w)}if((r===4||r===6)&&t<19&&(q("432819",[[-.146,.09,-.08],[-.024,.248,-.135],[.125,.434,-.074],[.121,.452,.022],[-.11,.084,.097]],.017,4),M("3e2c23",-.16,.058,-.058,.132,.147,.078,4,0,.48,-.16),M(A,-.182,.061,-.096,.04,.032,.014,5)),r===0){for(let z of[-1,1]){V("665539",[z*.143,.121,.163],[z*.143,.278,.163],.032,4,14);for(let w=0;w<6;w++)V(w%2?"352b1c":"8c6c45",[z*.143,.145+.013*w,.163],[z*.143,.152+.013*w,.163],.034,4,12);V(s,[z*.142,.274,.163],[z*.142,.287,.163],.028,5,12);for(let w=0;w<9;w++)M("cab382",z*.072,.12+.014*w,.263,.003,.007,.002)}for(let z=0;z<4;z++)q(z%2?"2e2722":"70482c",[[-.112,.366,.2],[-.069,.354-.012*z,.266],[.05,.332-.012*z,.265],[.11,.354,.218]],.0045,4)}if(B(o,[[.418,.087,.069,.002,0,.52],[.456,.074,.063,.007,0,.64],[.485,.066,.058,.011,0,.79],[.511,c?.052:.058,.052,.012],[.543,c?.048:.055,.051,.01,0,.84],[.573,.052,.058,.008,0,.64],[.59,.051,.048]],2,22,(z,w,P,j)=>{j>=2&&(z[2]-=.004*P*Math.cos(9*w+z[1]*11))}),L=2,t!==103&&t!==7){const z=ls(t,c,e,i);B(o,z.rows,18,124,z.sculpt);for(const w of[-1,1])X(o,.077*w,.088,.002,.012,.026,.017,2,14,9),X("9d604b",.086*w,.088,.002,.004,.014,.008,2),W(o,[[w*.081,.067,.005],[w*.089,.078,.015],[w*.09,.099,.012],[w*.085,.111,.006],[w*.08,.108,-.007],[w*.08,.093,-.011]],[.002,.0026,.003,.0027,.0024,.0011],2),c&&(X(A,.079*w,.064,-.004,.003,.005,.004,5),r>0&&!n&&!v&&(V(A,[.079*w,.064,0],[.081*w,.032,0],94e-5,5),X(s,.081*w,.032,0,.003,.006,.003,5)))}else{const z=(c?.059:.065)+.005*Q(t*4.13),w=[[.001,.019,.027,-.047],[.005,.032,.045,-.039],[.023,z-.008,.063,-.024],[.042,z,.076,-.014],[.057,.066,.083,-.006],[.074,.073,.089,-.001],[.088,.078,.095,.002],[.105,.077,.094,.002],[.122,.079,.097,.001],[.142,.08,.096,.002],[.171,.077,.086,.004],[.2,.059,.066],[.214,.035,.038],[.22,.009,.01]],P=[];for(let j=0;j<w.length-1;j++)for(let S=0;S<3;S+=i?3:1)P.push(w[j].map((D,R)=>D+((w[j+1][R]??0)-D)*S/3));B(o,P,2,52,(j,S,D)=>{if(D<.1)return;const R=Math.abs(j[0]),G=j[1],E=(Z,K,t0,o0)=>Math.exp(-(((R-Z)/t0)**2+((G-K)/o0)**2));j[2]+=.009*E(.031,.104,.018,.012)-.006*E(.045,.079,.019,.018)-.003*E(.031,.12,.025,.008)-.003*E(.014,.047,.02,.016)-.005*E(.005,.022,.024,.011)+.002*E(.025,.056,.005,.009),j[0]*=1+(.069*Q(t*2.975)+(h?.068:0))*E(.045,.063,.04,.038),j[2]-=.0036*r0(t*2.33)*E(.047,.072,.02,.023),j[2]-=.004*E(0,.088,.012,.02)+.002*E(.014,.066,.011,.008),j[2]+=.0017*E(0,.059,.0026,.0048)+.0023*E(.008,.034,.016,.0034),j[2]-=.0027*E(.022,.067,.005,.013)+.0018*E(.024,.054,.011,.013),e&&(j[2]+=.0023*E(.032,.09,.023,.004)+.0021*E(.023,.057,.0037,.014)),h&&(j[2]-=.0032*E(.032,.054,.016,.013))}),B(o,[[.065,.006,.008,-.091],[.069,.011,.012,-.093],[.075,.012,.016,-.094],[.081,.009,.014,-.094],[.091,.007,.011,-.092],[.104,.0065,.008,-.092],[.123,.01,.007,-.092]],2,18);for(let j of[-1,1]){let G=function(){return e?"766354":"513126"};X(o,.077*j,.084,.003,.013,.026,.018,2),X("8f503b",.088*j,.082,.002,.005,.015,.009,2),W(o,[[j*.085,.062,.004],[j*.089,.077,.017],[j*.09,.095,.018],[j*.086,.107,.011],[j*.081,.106,-.004],[j*.08,.095,-.01]],[.0026,.0024,.003,.0031,.0024,.0012],2),W(o,[[j*.088,.068,.002],[j*.091,.084,.01],[j*.086,.094,.002]],[.0012,.0025,.0014],2),W(o,[[j*.004,.068,-.099],[j*.004,.061,-.097],[j*.0065,.049,-.096]],[.0011,.0016,.001],2),X(o,.011*j,.073,-.092,.006,.006,.008,2),X("57291d",j*.009,.068,-.099,.004,.0019,.0028,4);let S=[],D=[],R=[];for(let E=0;E<=12;E+=i?3:1){const Z=E/12,K=Q(Z*J0),t0=.0165+.029*Z,o0=.101+.004*Z,l0=-.092+.015*Z-.004*K;S.push([t0*j,o0+.0055*K,l0-.001]),D.push([t0*j,o0-.0046*K,l0]),E%2===0&&R.push([j*(t0+.004*Z),.119+.0053*K+.001*j,-.097+.017*Z])}B("ded0ba",[[-1,0],[-.7,0],[0,0],[.7,0],[1,0]].map(([E])=>[.103+E*.005,.0149,.005,-.084,.031*j]),7,24,(E,Z,K,t0)=>{const o0=(Z*j+1)*.5;E[2]=-.092+.015*o0-.004*Q(o0*J0)-.0014*K,E[1]=.101+.004*o0+.0025*(t0-2)*Math.max(0,Q(o0*J0))}),q(a,S,.00134,8),q("915343",D,93e-5,12);for(let E=1;E<R.length;E++){const Z=(c?.00245:.00322)*(1-.64*((E-1)/5)**2);V(a,R[E-1],R[E],Z,3)}if(q(e?"8d5b49":"995743",S.slice(1,-1).map(([E,Z,K])=>[E,Z+.0031,K+46e-5]),59e-5,12),!i)for(let E=1;E<12;E++){const[Z,K,t0]=R[Math.floor(E/2)];W(E%4?a:G(),[[Z,K-.0013,t0],[Z+j*.002,K+1e-4,t0-.002],[Z+j*.0045,K+.0023,t0-.002]],[45e-5,71e-5,8e-5],3)}if(!i)for(let E=3;E<12;E+=2){let[Z,K,t0]=S[E];V(a,[Z,K,t0],[Z+.0016*j,K+.0025,t0-.0018],52e-5,8)}c&&(X(A,.079*j,.058,-.004,.004,.008,.004,5),r>0&&!n&&!v&&(V(A,[.079*j,.059,0],[.081*j,.026,0],.0013,5),X(s,.081*j,.025,0,.004,.007,.004,5)))}if(X("351a18",0,.043,-.095,.02,.0034,.0021,11,18),i)X("904a42",0,.042,-.094,.02,.004,.0034,10,12);else{const j=.021+.0018*Q(t*4.2);for(const S of[!0,!1]){const D=[],R=[];for(let G=-9;G<=9;G++){const E=G/9,Z=Math.abs(E),K=1-Z*Z,t0=S?.0021*K+.0016*Math.exp(-((Z-.32)**2)/.045):-.0031*K;D.push([j*E,.0439+t0+7e-4*Z,-.0908-.0057*K]),R.push((S?.00235:.00336)*Math.pow(K,.64)+3e-4)}W(S?c?"914039":"7e4034":c?"b45d55":"a65b48",D,R,S?9:10)}for(let S=-3;S<=3;S++)M("d9b9a1",S*.00325,.042+16e-5*Math.abs(S),-.0971+24e-5*S*S,.00314,.002,6e-4,15)}}if(!m){fs({who:t,female:c,aged:e,far:i,hair:a,form:B,ribbon:W});const z=e?"968979":r===4?"472338":r===8?"4b3020":"352825";if(c){if(r===0||r===6||r===2||h||v||e){const w=r===6?.205:.151;X(a,0,w,.107,.062,.061,.062,3,18,9);for(let P=0;P<13;P++){const j=P*J0*2/13;q(P%4?a:z,[[.04*Q(j),w+.044*r0(j),.097],[.063*Q(j),w+.061*r0(j),.126],[.045*Q(j+.49),w+.044*r0(j+.49),.156],[.008*Q(j),w+.011*r0(j),.169]],.007,3)}V(s,[-.052,w-.039,.104],[.06,w+.008,.145],.004,5)}if(r!==6&&!e&&!v&&!h){const w=r===0?.206:r===4?.256:r===2?.312:.13;for(let P=0;P<18;P+=i?3:1){const j=J0*2*P/18,S=.043*Q(j),D=.032*r0(j),R=r===4?-.063:.03,G=r===8||r===4?.086:.052;if(q(P%5===0?z:a,[[S,.15,.092+D],[.86*S,.09,.118+D],[S+R*.31,.011,.125+D],[R+1.12*S,-w*.53,.142+D],[R*1.18+.65*S,-w+.04*Q(j*4),.133+D]],.013,3),P<6)for(const E of[-1,1])q(P===2?z:a,[[E*.069,.157,-.058],[E*(.069+.003*P),.109,-.05],[E*(.072+.003*P),.051,-.044],[E*G,-.01-.004*P,-.024+.003*P]],.0037,3)}}}}if(f&&!m){const z=[];for(let w=0;w<=20;w++){let P=J0*w/20;z.push([.094*r0(P),.113+.129*Q(P),.006])}q(N,z,.008,4);for(let w of[-1,1]){X(N,w*.093,.099,-.008,.018,.033,.035,4,14),X(A,w*.106,.099,-.008,.009,.027,.027,5,14),X(N,w*.114,.099,-.008,.004,.021,.021,4,12),V("6efaff",[w*.117,.108,-.018],[w*.117,.108,.002],.0024,6),V("6efaff",[w*.117,.097,-.021],[w*.117,.097,-.003],.0021,6);for(let P=0;P<3;P++)V(A,[w*.096,.111,-.008],[w*.075,.107+P*.008,-.057],.002,5)}q(y,[[.09,.071,.01],[.094,.053,.089],[.043,-.077,.098],[.042,-.137,.152]],.004,4)}for(let z=0;z<2;z++){const w=z*2-1;if(L=3+z*3,!n)if(B(u,[[-.843,.056,.066],[-.829,.064,.067],[-.796,.064,.067],[-.774,.058,.061],[-.756,.062,.065],[-.72,.062,.067],[-.687,.063,.064],[-.65,.066,.073,.005],[-.612,.07,.079,.011],[-.57,.073,.077,.011],[-.539,.071,.072,.006],[-.517,.069,.068],[-.49,.063,.067],[-.473,.069,.069],[-.45,.068,.074,-.002],[-.433,.068,.076,-.004],[-.414,.072,.073,-.003],[-.39,.069,.072],[-.36,.073,.076],[-.337,.071,.079],[-.298,.076,.085],[-.254,.081,.093],[-.207,.083,.098],[-.163,.087,.103],[-.112,.089,.112],[-.076,.092,.114],[-.021,.088,.099],[.038,.074,.084]],13,20,(R,G,E,Z)=>{const K=Q(Z*1.31+G*6+E*4),t0=Z<6||Z>=11&&Z<20?1:.38,o0=-R[1],l0=Math.exp(-(((o0-.248)/.107)**2)),z0=Math.exp(-(((o0-.576)/.069)**2));R[1]+=.008*K*t0,R[2]+=.003*t0*Q(11*G+Z),R[0]+=.002*K,R[0]+=w*(l0*.004-z0*.003)+.005*l0*G,R[2]+=.009*z0-.006*l0,o0>.49&&(R[0]*=.945),o0<.075&&(R[2]*=.93)}),d||(M("394444",.075*w,-.234,0,.036,.152,.126),M(u,.092*w,-.179,0,.018,.032,.122),M(s,.104*w,-.173,-.002,.007,.008,.094),B(y,[[-.487,.058,.068,-.009],[-.465,.07,.078,-.009],[-.432,.071,.082,-.009],[-.394,.071,.079,-.009],[-.379,.059,.067,-.009]],13,18)),L++,d||B(s,[[-.287,.065,.068],[-.277,.066,.069]],1,18),L++,l)B("b2a389",[[-.09,.061,.137,-.066],[-.084,.065,.141,-.067],[-.066,.064,.141,-.067]],4,16),B(u,[[-.067,.064,.139,-.066],[-.041,.064,.137,-.066],[-.016,.058,.125,-.054],[.011,.052,.099,-.031],[.034,.057,.072,-.006],[.067,.056,.068]],1,16),B(s,[[.019,.057,.091,-.024],[.025,.058,.089,-.022]],1,12);else{B(y,[[-.09,.061,.137,-.066],[-.08,.066,.142,-.067],[-.059,.065,.144,-.067],[-.054,.061,.139,-.067]],4,20),B(k,[[-.06,.064,.139,-.066],[-.038,.064,.139,-.066],[-.012,.062,.127,-.055],[.014,.052,.097,-.032],[.044,.055,.077,-.011],[.108,.061,.072],[.132,.058,.069]],4,20),X("292726",0,-.035,-.139,.056,.043,.066,4,14),B(y,[[.099,.064,.078],[.136,.063,.074]],4,16);for(let R=0;R<6;R++){let G=.01+R*.017,E=-.119+.009*R;for(let Z of[-1,1])V("9a8e6d",[Z*.026,G,E],[-Z*.026,G+.014,E+.006],.0028,1),X(A,Z*.026,G,E,.004,.005,.004,5,6,4)}for(let R=0;R<6;R++)M(N,0,-.085,-.16+R*.035,.102,.009,.021,4)}L=9+z*3;const P=io.has(t)||b&&r!==3&&r!==6||t>=74&&t<=79,j=[[-.164,.061,.067],[-.145,.064,.068],[-.122,.068,.073],[-.094,.073,.078],[-.073,.076,.082],[-.048,.077,.084],[-.025,.07,.077,0,-w*.003],[-.003,.071,.077,0,-w*.006],[.016,.06,.069,0,-w*.012],[.036,.051,.056,0,-w*.021],[.049,.042,.043,0,-w*.034],[.059,.012,.016,0,-w*.041]],S=[[-.521,.038,.039],[-.492,.041,.043],[-.472,.043,.044],[-.458,.041,.042],[-.443,.046,.048],[-.421,.046,.049],[-.403,.051,.052],[-.374,.054,.056],[-.351,.056,.057],[-.332,.055,.057],[-.317,.056,.056],[-.307,.051,.054],[-.296,.055,.055],[-.286,.053,.054],[-.274,.055,.057],[-.263,.054,.056],[-.245,.058,.061],[-.233,.055,.058],[-.216,.058,.063],[-.201,.058,.061],[-.18,.063,.067]],D=(R,G,E,Z)=>{const K=.46+.54*Q(R[1]*25)*Q(R[1]*25),t0=4*G+3*E+1.57*Z;R[1]+=.0053*K*Q(t0),R[0]+=.0028*K*G*Q(t0*1.41);const o0=Math.exp(-(((R[1]+.166)/.071)**2)),l0=Math.exp(-(((R[1]+.249)/.067)**2));R[2]+=.0032*K*r0(11*G+5*E+Z)-.003*o0,R[1]+=.005*G*o0,R[0]+=l0*G*.0037*Q(174*R[1]+3*E),R[2]+=l0*E*.0042*r0(174*R[1]+5*G)};if(!i&&(q(u,[[w*.018,.048,-.027],[w*.054,.011,-.033],[w*.067,-.05,-.036],[w*.057,-.12,-.036],[w*.051,-.167,-.033]],.0016),P))for(let R=0;R<10;R++){const G=E=>[.065*Math.sin(E),-.18,-.068*Math.cos(E)];V(s,G(R*.627),G(R*.627+.41),.001,1,4)}if(P?(B(o,[[-.542,.025,.028],[-.516,.028,.031],[-.482,.029,.033],[-.448,.034,.036],[-.405,.04,.042],[-.368,.046,.048],[-.345,.047,.048],[-.325,.045,.046],[-.305,.04,.044,.001],[-.287,.039,.043,.003],[-.27,.041,.044],[-.246,.045,.046],[-.216,.048,.052],[-.184,.049,.056],[-.14,.053,.055]],14,18,(R,G,E)=>{const Z=-R[1],K=(t0,o0)=>Math.exp(-(((Z-t0)/o0)**2));R[0]+=w*(.003*r0(8*Z)+.004*K(.35,.04))+.002*G*K(.228,.024),R[2]+=.005*K(.289,.032)-.004*K(.213,.04)+.0012*Q(G*4+E*5-Z*29),R[1]+=.004*K(.344,.038)*G}),B(p,[[-.192,.061,.065],[-.184,.064,.067],[-.178,.059,.062],...j],1,22,D),B(s,[[-.193,.061,.067],[-.184,.065,.069],[-.172,.065,.068]],1,20)):(B(p,[...S,...j],13,22,D),B(s,[[-.155,.065,.069],[-.143,.067,.071]],1,18)),!d&&!P){M(N,.07*w,-.096,0,.012,.055,.08,4);for(let R=0;R<3;R++)M(R===0?"cabf99":s,.077*w,-.082-.013*R,0,.004,.007,.041)}if(L++,P||B(n?s:p,[[-.255,.034,.037],[-.249,.039,.041],[-.239,.04,.042],[-.218,.044,.046],[-.214,.042,.044]],1,18),P||B(u,[[-.249,.04,.042],[-.245,.041,.043]],1,18),z===0&&!n&&!h&&!P&&(M(y,0,-.235,-.047,.064,.057,.027,4),M("89dfcd",0,-.235,-.062,.048,.033,.006,6)),L++,i){X(o,0,-.055,-.005,.028,.079,.042,2);continue}if(t===1){X(o,0,-.032,-.023,.038,.046,.038,2),X(o,-w*.009,-.049,-.046,.038,.033,.031,2);for(let G=0;G<4;G++){const E=(G-1.5)*.016*w,Z=-.054+.003*G,K=-.053+.006*G,t0=[[E,Z+.003,K+.007],[E-.003*w,Z-.012,K-.025],[E-.013*w,Z-.031,K-.023],[E-.018*w,Z-.039,K-.009]];!z&&G===0&&t0.splice(1,3,[.027,-.068,-.09],[.032,-.08,-.108]),q(o,t0,.0081,2),X(o,...t0.at(-1),.0084,.0081,.0081,2,8,4),X(o,...t0[1],.0098,.0098,.0098,2,8,4)}const R=z?[-.039,-.08,-.069]:[.03,-.092,-.105];if(q(o,[[-w*.026,-.028,-.026],[-w*.044,-.054,-.048],R],.0113,2),X("d69874",R[0]-w*.007,R[1],R[2],.006,.008,.007,2,8,4),z){for(const G of[-1,1]){const E=[.032,-.046+G*.006,-.006],Z=[-.045,-.084+G*.009,-.074];V(G<0?"d68421":"302f29",E,Z,.0072,4),q("d3c4a1",[Z,[-.085,-.114+G*.004,-.121],[-.095,-.125,-.134]],.0034,5)}V("b2914b",[-.008,-.059,-.038],[-.008,-.085,-.038],.007,5)}else{const G=[];for(let E=0;E<=21;E++){const Z=E/21*2*J0;G.push([-.087-.017*Q(Z),-.196-.075*r0(Z),.034+.074*Q(Z)])}q("ed731a",[[.029,-.087,-.108],[.018,-.084,-.083],[.006,-.094,-.053],[-.033,-.125,.001],[-.072,-.142,.071],...G.slice(3)],.004,4),V("f4db9e",[.029,-.087,-.108],[.047,-.099,-.121],.0021,5),V("62dafa",[.047,-.099,-.121],[.055,-.103,-.125],.0018,6)}continue}B(o,[[-.09,.013,.035],[-.079,.02,.041],[-.059,.024,.043],[-.034,.025,.038],[-.009,.026,.031],[.019,.025,.029]],2,14);for(let R=0;R<4;R++){let G=(R-1.5)*.018,E=-[.15,.161,.154,.134][R];const Z=-w*(.024+.009*Q(R+.51)),K=b?.023:0;W(o,[[0,-.06,G],[w*.002,-.078,G],[-w*.004,E+.033,G],[-w*.013,E+.013+K*.45,G],[Z-w*K,E+K,G+.003]],[.011,.0091,.0084,.0081,.0068],2),X(o,Z-w*K,E+K,G+.003,.0072,.0078,.007,2,7,4),X("d79d81",Z-w*K+w*.004,E+.004+K,G+.003,.0049,.0052,.0053,2,7,4),X(o,.001*w,-.076,G,.0094,.009,.0092,2,7,4),W(o,[[w*.018,-.023,G*.6],[w*.022,-.046,G*.8],[w*.015,-.074,G]],[.0013,.0021,.0011],2)}q(o,[[-.016*w,-.029,-.023],[-.024*w,-.051,-.039],[-.039*w,-.079,-.033]],.011,2),X(o,-.039*w,-.079,-.033,.011,.011,.011,2,7,5)}if(t>=60&&t<=63){L=11,M("414854",.113,-.081,-.149,.238,.016,.296,17),M("346555",.113,-.07,-.149,.205,.009,.263,17),M("181d23",.113,-.058,-.149,.102,.016,.102,17),M("b9bcc0",.113,-.049,-.149,.079,.005,.079,17);for(let z=0;z<9;z++)for(const w of[-1,1])M("ca9a54",.041+z*.018,-.061,-.149+w*.082,.008,.011,.023,17);L=14,V("343a46",[.026,-.021,.014],[-.072,-.096,-.088],.009,17),V("dcb771",[-.072,-.096,-.088],[-.088,-.103,-.106],.0034,17)}if(b){L=11,B("f5e3bc",[[-.102,.036,.036,-.061,.079],[-.087,.056,.056,-.061,.079],[-.04,.082,.082,-.061,.079],[-.031,.081,.081,-.061,.079],[-.031,.077,.077,-.061,.079],[-.076,.052,.052,-.061,.079]],16,18),B(["295a67","96362a","3e7070","2f415e"][r%4],[[-.046,.08,.08,-.061,.079],[-.041,.083,.083,-.061,.079]],16,18),X(r%2?"b87533":"a14e24",.079,-.049,-.061,.074,.007,.074,16,16);for(let z=0;z<10;z++)X(z%3?"65803c":"d09f67",.079+.047*r0(z*2.52),-.039,-.061+.041*Q(z*2.52),.013,.005,.007,16,6,4);L=14;for(let z of[-1,1])V("c49155",[.043,-.041+.014*z,.029],[-.158,-.094+.002*z,-.142],.0033,16,6);X("d7944a",-.158,-.094,-.142,.0085,.008,.0095,16,8,4)}if(L=2,e)for(let z of[-1,1])for(let w=0;w<4;w++)V("847669",[z*.068,.154+w*.004,-.061],[z*.078,.103+w*.007,-.046],.0013,3);if([21,24,28,31,105].includes(t)){for(let z of[-1,1]){const w=[];for(let P=0;P<=20;P++){const j=P*J0*.1;w.push([z*(.033+.026*r0(j)),.103+.019*Q(j),-.106+.007*r0(j)])}q(e?A:N,w,.00165,5),V(N,[z*.059,.106,-.098],[z*.085,.108,.008],.0019,4)}V(A,[-.008,.107,-.11],[.008,.107,-.11],.0019,5)}if([21,22,25].includes(t)){const z=t===21?"efdfb7":"e79c2f";B(z,[[.148,.108,.123],[.169,.105,.117],[.213,.095,.105],[.248,.063,.073],[.257,.026,.038]],4,26),X(z,0,.154,-.054,.118,.009,.126,4,24);for(let w of[-.038,0,.038])q(z,[[w,.197,-.105],[w,.247,-.061],[w,.263,0],[w,.241,.073]],.006,4);M(N,0,.186,-.114,.061,.029,.005,4);for(let w of[-1,1])M(s,w*.012,.186,-.119,.006,.021,.004,4,0,0,-.24);L=1;for(let w of[-1,1])q(s,[[w*.109,.079,-.084],[w*.103,.323,-.121],[w*.114,.436,-.027],[w*.104,.316,.104],[w*.103,.104,.092]],.016,1);B(s,[[.098,.179,.122],[.13,.177,.118]],1,24)}if([26,29,30].includes(t)&&(B("782a27",[[.147,.094,.098],[.181,.093,.106],[.219,.072,.085],[.239,.04,.05],[.246,.008,.008]],1,28),X("842c24",0,.146,-.082,.099,.008,.087,1,22),M("ebb877",0,.183,-.105,.031,.008,.004,5)),t===23&&(q(N,[[.109,.091,-.014],[.099,.063,-.074],[.059,.048,-.109],[.026,.045,-.116]],.0023,4),X(y,.021,.045,-.116,.009,.005,.006,4)),t===22)for(let z of[-.084,.084])X("eee9de",z,.079,-.002,.01,.015,.009,4);if(v||t===24||t===28){L=1;for(let z of[-1,1])q("265862",[[z*.09,.465,-.035],[z*.078,.391,-.119],[0,.276,-.16]],.005,1);M("e0dbc4",0,.224,-.159,.074,.106,.007,4),M(v?"187771":"662416",0,.261,-.164,.071,.019,.003,4),M("66513a",-.012,.226,-.165,.027,.03,.003,4);for(let z=0;z<3;z++)M("354445",0,.204-z*.008,-.164,.055,.003,.002,4)}if(n){L=0;for(let P=0;P<3;P++)X(P===1?"8ea5a5":"e8dbbe",.014*Q(P),.088+P*.101,.439+P*.06,.365-P*.023,.146,.228,1,22,11);const z=new it(1,1,40,29),w=z.attributes.position;for(let P=0;P<w.count;P++){const j=w.getX(P)*2,S=w.getY(P)+.5,D=.024*Q(18*j+3*S)+.011*Q(27*S-6*j);w.setXYZ(P,j*.445,.152-.326*j**4-.069*S+D,.069-1.067*S+.036*Q(4*j))}F("486e79",z,1);for(let P of[0,2,3]){const j=[];for(let S=0;S<=40;S++)j.push(a0().fromBufferAttribute(w,P*41+S).toArray());q(P?"c9a87c":"c3d4c6",j,P?.0035:.011,1)}L=13;for(let P of[-.094,-.165])B("f5eaca",[[P-.012,.064,.065],[P+.012,.065,.065]],1,14);M("2382c6",.036,-.123,-.058,.035,.047,.031,4),q("3e8db9",[[.037,-.115,-.064],[.048,-.183,-.051],[.043,-.268,-.031],[.08,-.359,.024]],.006,4)}if(h){L=2,B("352c2a",[[.135,.094,.109],[.173,.098,.107],[.213,.089,.096],[.239,.064,.071],[.248,.015,.018]],1,30);for(let z=0;z<24;z++){const w=z*J0/12;for(let P of[-1,1]){let j=[];for(let S=0;S<6;S++){const D=S*J0*.1,R=w+P*.86*D,G=r0(D);j.push([.102*G*Q(R),.14+.115*Q(D),-.114*G*r0(R)])}q("a49b82",j,86e-5,1)}}L=1;for(let z of[-1,1])q("e6ba7c",[[z*.119,.269,-.127],[z*.091,.396,-.115],[z*.092,.469,-.019],[z*.08,.482,.042]],.012,1);B("c19860",[[-.311,.241,.182,-.012],[-.251,.232,.178,-.012],[-.153,.222,.174,-.009],[-.081,.213,.166,-.005],[-.035,.202,.152,-.005],[.073,.182,.132,-.01]],1,28,(z,w,P)=>{z[2]+=.01*Q(16*w)}),M("d1ae76",0,.186,-.147,.264,.282,.018,1,-.08),M("77382c",0,.31,-.169,.262,.012,.012),M("ad7f4a",.008,.058,-.173,.159,.127,.019),M("eecfa2",.008,.115,-.179,.16,.009,.006),L=14,V(k,[.005,-.088,.073],[.009,-.089,-.058],.014,4),V("a4afb2",[.009,-.089,-.058],[.018,-.154,-.312],.009,5),X("bec1b5",.018,-.154,-.357,.069,.029,.074,5,16),X("694023",.018,-.139,-.355,.057,.018,.059,4,16)}if(t===7){L=14,M("264837",-.023,-.083,-.021,.132,.023,.093,4),M("132328",-.024,-.102,-.021,.055,.022,.05,4);for(let z=0;z<6;z++)M("a7a695",-.045+z*.008,-.115,-.02,.004,.005,.051,5);for(let z=0;z<3;z++)M("91f36c",.007,-.099,.014-z*.011,.006,.005,.005,6)}if(t===26&&(L=14,V("326157",[-.046,-.056,-.13],[-.046,-.056,.104],.048,5,18),V(A,[-.046,-.056,.099],[-.046,-.056,.15],.044,5,18),V("dfc199",[-.046,-.056,-.061],[-.046,-.056,-.054],.05,5,18)),t===27){L=14,V("8d897b",[0,-.071,.048],[0,-.071,-.203],.012,5);for(let z of[-1,1])q("aaa394",[[0,-.071,-.201],[z*.023,-.071,-.214],[z*.023,-.071,-.242]],.009,5)}if([20,24,28].includes(t)){L=14,M("675546",-.066,-.124,.032,.191,.247,.017,4),M("e8dcb8",-.066,-.124,.018,.178,.234,.009,1);for(let z=0;z<13;z++)M(z?"626261":"7e241f",-.069,-.03-z*.014,.012,.116+.032*Q(z),.0031,.003,4)}return m||vs(t,{set:z=>{L=z},box:M,ell:X,line:V,chain:q,form:B}),C();function C(){const z=new ct;z.setAttribute("position",new Ke(I,3)),z.setIndex(H),z.computeVertexNormals();const w=P=>{const j=new Wn(P.length,3);for(let S=0;S<P.length;S++)j.array[S]=Mo.toHalfFloat(P[S]);return j};return z.setAttribute("normal",w(z.attributes.normal.array)),z.setAttribute("reflectance",w(U)),z.setAttribute("jointKind",new S1(T,2)),z.boundingSphere=new e1(a0(0,.9,0),1.25),z}}const Ts=`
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
 ${ps}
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
    float h=j<9?${st.thigh}:${st.upper},r=j<9?.088:.069,d=-p.y-h;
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
}`,Rs=`
vec3 sun=normalize(vec3(-.84,.41,-.32)),sunlight=vec3(4.,2.6,1.4);
float lamp=0.,shed=0.,flicker=1.,supply=1.,time=0.;
vec3 front=vec3(0.,0.,-1.);
float sunVisibility(vec3 p,vec3 n){return .3;}
vec3 probeGI(vec3 p,vec3 n,float s){return vec3(.2,.25,.28);}
vec3 skyBounce(vec3 n){return vec3(.22);}
vec4 roadLight[10];
vec3 roadFlux(vec4 s,vec3 L,float q){return vec3(0.);}
`,Ds=`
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
${us}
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
}`;function Se(r,t,i=0,m=0,g=0){return r.makeRotationFromEuler(new lt(i,m,g,"YXZ")).setPosition(t)}function Ye(r,t,i,m){const g=i.clone().sub(t),b=g.length()/m;return r.makeRotationFromQuaternion(ro().setFromUnitVectors(un,g.normalize())).scale(a0(1,b,1)).setPosition(t)}function nn(r,t,i,m){const g=r.material.uniforms;if(g.left)for(const b of[5,8]){const l=i[b].elements,e=Math.max(0,l[13]-.091)+m,n=Math.exp(-13*e);(b===5?g.left:g.right).value.set((l[12]-.062*l[8])*t.scale.x,(l[14]-.062*l[10])*t.scale.z,n)}}function co({mesh:r,rig:t,shadow:i,mat:m},g,b,l){const e=g.bike,n=e.seat??1,h=Q(J0*n),v=e.side||-1,p=e.phase==="mount"&&e.clock<e.approachTime?e.clock*J0*2.62:0,u=e.pedal?.965:.83,s=T0(Math.abs(e.speed)*1.63),o=a0(v*.189*h,Y0.pelvis+(u-Y0.pelvis)*n+.052*h,n*(e.pedal?.145:.105));e.pedal&&(o.y-=.065*(1-s)*n,o.x+=.009*Q(e.crank)*s);const a=e.sky?g.yaw:e.yaw;r.position.copy(g.p),r.rotation.set(e.grade||0,a,e.lean,"YXZ");const c=n*((e.pedal?-.264:-.192)+T0((e.acceleration||0)*.012,-.072,.045))-.13*h;Se(t[0],o),Se(t[1],o,c),Se(t[2],a0(0,.54,0).applyMatrix4(t[1]),-.04,e.bar*.48);for(const f of[-1,1]){const k=f===-1?0:3,y=a0(f*.093,o.y-.003,o.z-.021),A=a0(f*.195,.524,-.196),N=a0(f*(.286-.085*s),.094+.266*s,.086-.128*s);e.pedal&&(N.set(f*.148,.403+f*.167*r0(e.crank),.078+f*.167*Q(e.crank)),f===v&&N.lerp(a0(f*.255,.094,.076),1-s)),e.sky&&(n<1&&(N.lerp(a0(f*.107,.094+.072*Math.max(0,f*Q(p)),f*.194*Q(p)),1-n),f!==v?(N.y+=.503*h,N.z-=.136*h):N.x+=f*.166*h),A.copy(Xe(y,N,a0(f*.075,0,-1),Y0.thigh,Y0.shin))),Ye(t[3+k],y,A,.437),Ye(t[4+k],A,N,.402),Se(t[5+k],N,0,-.113*f);const I=a0(f*Y0.shoulder,Y0.clavicle,-.007).applyMatrix4(t[1]),H=a0(f*.269,1.041,e.pedal?.166:.265).applyAxisAngle(un,e.sky?-e.bar:e.bar);H.z-=.59,n<1&&H.lerp(a0(f*.251,o.y-.083,-f*.159*Q(p)),1-T0(n*1.86));const U=Xe(I,H,a0(f*.91,-1,.41),Y0.upper,Y0.fore);Ye(t[9+k],I,U,.283),Ye(t[10+k],U,H,.24),Se(t[11+k],H,1.22,e.bar)}m.uniforms.firstPerson.value=b?0:1,m.uniforms.afterDark.value=Number(l)||0,m.uniforms.affect.value.set(0,.14,0,.8),m.uniforms.expression.value.set(0,0,0,0),nn(i,r,t,0),i.material.uniforms.strength.value=.62,i.position.copy(g.p),i.position.y+=.01,i.rotation.y=a}function Vn(r,t,i,m,g,b,l){var Ve,et,n1,o1,Pt,a1;const{id:e,mesh:n,mat:h,rig:v,shadow:d,shape:p}=r;if(!e&&!t){n.visible=d.visible=!1;return}n.visible=d.visible=!0;const u=r.extra,s=!e;u&&(m+=u.route.offset);const o=m+e*3.736,a=u?u.pose.activity==="dance"&&u.pose.focus>.35:g>.5&&(e===3||e===4||e===39||e===40);if(s){const i0=(Ve=n.geometry)==null?void 0:Ve.userData.wardrobe;i0&&n.geometry.setDrawRange(...t.daily?t.daily.kind==="eat"?i0.eat:i0.rest:i0.street)}if(s&&t.daily)return Wo(r,t,g,Se,Ye,nn);if(s&&t.bike)return r.lastFootPos=null,co(r,t,i,g);s&&(n.rotation.x=0,n.rotation.z=0);const c=s?null:(u==null?void 0:u.pose)||yt(e,m,g);if(c&&((n1=(et=t==null?void 0:t.daily)==null?void 0:et.foreground)!=null&&n1.call(et,c.x,c.y||0,c.z))){n.visible=d.visible=!1;return}const f=c==null?void 0:c.seat,k=e===19,y=e===33,A=e>=60&&e<=63,N=e>=60&&e<=73&&(!A||g>.5),I=((o1=r.wear)==null?void 0:o1.ease)??0,H=(m*.136*(((Pt=r.wear)==null?void 0:Pt.pace)??1)+e*.343)%1,U=i0=>T0(i0)**2*(3-2*T0(i0)),T=u?c.activity==="eat"?c.focus:0:1,L=N?T*U((H-.065)*5.8)*(1-U((H-.278)*6.8)):0,O=N&&T>.75&&H>.493&&H<.848,W=(t==null?void 0:t.p)||((a1=h.uniforms.eye)==null?void 0:a1.value),_=W&&c?Math.hypot(W.x-c.x,W.y-(c.y||0),W.z-c.z):0;if(!s){const i0=u?_>(r.low?3.7:4.6):_>(r.low?6.75:8.5)&&(t==null?void 0:t.talking)!==e;if(i0!==r.low){const x0=r.geometry(i0);x0&&(n.geometry=x0,r.low=i0)}}if(!s&&(t!=null&&t.p)&&t.talking!==e&&(_>32||b&&_>8.5&&!z1(b,c.x,(c.y??0)+.9,c.z,l))){n.visible=d.visible=!1;return}const B=s?t.foot||0:(c==null?void 0:c.step)||0,X=T0(s?t.gait||0:((c==null?void 0:c.speed)||0)/1.04),F=s&&t.hop||0,M=t==null?void 0:t.voice,V=!u&&(M==null?void 0:M.speaker)===e,q=!u&&(V||(t==null?void 0:t.talking)===e),Y=T0(m-(r.last??m),0,.12);r.last=m,r.attention=(r.attention||0)+((q?1:0)-(r.attention||0))*(1-Math.exp(-Y*7));const $=bs(e,m,u?1-c.focus:r.attention),x=u?c.chat||O:O||($==null?void 0:$.chat),{x:C=0,y:z=0,z:w=0,yaw:P=0}=c||{},j=T0(s?(t.speed-2)/2:(c.speed-1.65)/1.28),S=s?T0((1.57-(t.eye??1.57))/.504):0,D=s?t.p:a0(C,z,w),R=r.lastFootPos?Math.hypot(D.x-r.lastFootPos.x,D.z-r.lastFootPos.z):0,G=B-(r.lastStep??B),E=s&&i&&t.v&&Math.hypot(t.v.x,t.v.z)>.13?Math.atan2(-t.v.x,-t.v.z):null;if(!s||!i||!r.lastFootPos||R>1.8||G<0)n.rotation.y=s?E??t.yaw:P;else if(E!==null){const i0=E-n.rotation.y;n.rotation.y+=Math.atan2(Q(i0),r0(i0))*(1-Math.exp(-Y*24))}const Z=G>1e-4&&G<1.7&&R<1.9?R/G:0;r.lastStep=B,(r.lastFootPos??(r.lastFootPos=a0())).copy(D),n.position.copy(D);const K=n.rotation.y,t0=r0(K),o0=Q(K),l0=B*J0;if(s&&!i){const i0=.281+.065*T0(-t.pitch);n.position.x+=i0*o0,n.position.z+=i0*t0}const z0=Q(o*1.61),e0=f||k?0:(1-X)*(.011*Q(o*.84)+.008*r0(e*4.56)),m0=a?.058*Q(6.702*o):e0-.026*X*Q(l0),g0=f||k?0:e0*.97+.038*Q(l0)*X,F0=a?-.028+.026*r0(13.404*o):-X*(.044+.034*r0(l0*2)+j*(.002+.029*Q(2*l0-.17)-.016*r0(l0*2))),W0=f?.025:k?0:S*.132+.014*(1-X),h0=a0(k?0:m0,k?.643:f?f/n.scale.y+.094:p.pelvis-.317*S+F0,W0),U0=k?.815+.007*Q(1.68*o):f?-.166-(($==null?void 0:$.lean)||0)+.014*Q(1.62*o):-.026-(($==null?void 0:$.lean)||0)-.24*j-.46*S-.009*z0-(e===1?.391:A&&!N?.386:e===27?.184:y?.096:0),y0=t&&!s?t.p.clone().sub(n.position):null,O0=y0?T0((4.4-y0.length())/2.7):0,_0=O0?Math.atan2(-y0.x,-y0.z)-K:0,ce=Math.atan2(Q(_0),r0(_0)),X0=Math.max(r.attention,(u?.13+.34*(1-c.focus):e===1?.13:$?.12:1)*O0*T0((2.52-Math.abs(ce))/.79)),ft=y0?Math.atan2(y0.y+(t.eye||1.57)-(h0.y+.64)*n.scale.y,Math.hypot(y0.x,y0.z)):0,S0=(($==null?void 0:$.turn)||0)+.038*Q(1.7*o)+(.14+.06*j)*X*r0(l0)+(a?.24*Q(4*o):0)+X0*T0(ce*.38,-.48,.48),ye=e===20&&Q(o*1.46)>.18,Qe=V?M.open:ye||x||q&&!M?T0(.37+.28*Q(29*o)+.29*Q(15.8*o)+.18*r0(43*o)):N?.43*L+.061*(1+r0(17*o)):0,Ft=(($==null?void 0:$.smile)||0)+(x?.37:r.attention*.45)+(N?.2:.064)*r0(o*2.23),le=q||x?.45+.48*r0(8.35*o):.115*Q(o*3.16),ke=e===1||y||N?0:$?.77:f?.32+.26*Q(14.6*m+e):.22+.084*Q(1.8*o)+.2*X+.45*j;h.uniforms.affect.value.set(Ft,le,N?1:0,ke);const Mt=(m+e*.658)%(3.14+e%5*.36+I),A1=U(Mt/.077)*(1-U((Mt-.102)/.138));h.uniforms.expression.value.set(Qe,A1,.12*Math.tanh(Q(o*1.87)*6)+.05*Q(o*4.2)-X0*T0(ce*.52,-.7,.7),T0(ft,-.6,.6)*X0),Se(v[0],h0,0,k?0:-S0*.67,g0),Se(v[1],h0,U0,k?-.13:S0,-g0*.61),k||v[1].scale(a0(1,1+.0033*z0,1+.009*z0));const Vt=a0(0,k||t!=null&&t.strike?.54:p.chin,k?0:-.009).applyMatrix4(v[1]),Et=r.attention*.073*Q(7.3*o)+.023*Q(o*1.93)+(x?.058*r0(7*o):N?-.07*(1-L):0),I1=k?.29+Et*.47:s?T0(t.pitch,-.64,.51)*.52:($?$.pitch:e===1?-.663:A&&!N?-.53:e===5||y||e===27?-.32:f?-.185:-.07)*(1-X0)+X0*T0(ft,-.43,.44)+Et;Se(v[2],Vt,I1,(k?-.486:$?$.yaw:N?(.21+(e%2?-.47:.07)+.149*Q(o))*(1-L):.193*Q(o*.71)+S0*.63)*(1-X0)+X0*T0(ce,-1.41,1.41),-m0*.74+.025*Q(.87*o)),k||v[2].scale(p.headScale??a0(p.head,p.head,p.head));const me=t==null?void 0:t.v,Me=s&&me?Math.max(.01,Math.hypot(me.x,me.z)):1,Je=s&&me?(me.x*t0-me.z*o0)/Me:0,zt=s&&me?(me.x*o0+me.z*t0)/Me:-1,Fe=s&&t.onStairs;for(let i0=0;i0<2;i0++){const x0=i0*2-1,Ee=i0*3,tt=3+Ee,Oe=a0(p.hip*x0,0,0).applyMatrix4(v[0]),N1=Fe?.4+.17*j:s?.86+.45*j-.33*S:.74666667,s1=T0(Z||N1,.27,1.34),{lead:pt,roll:L1,raise:T1}=Xo(B,x0,X,j,s1,Fe,S),R1=p.stance*(1-.41*X)+.04*S,jt=(.023+.011*Q(3.7*e))*x0*(1-X),he=a0(x0*(f?.131:R1)+Je*pt/n.scale.x,.091,f?-.392+x0*.043:zt*pt/n.scale.z+jt-.039*S);if(k&&he.set(.113*x0,.635,-.809),e>=102&&!u&&(e===103?he.set(x0*.107,.206+.04*Q(m*4.2+x0),-.327+.081*r0(m*4.2+x0)):he.set(x0*.209,.091,-.157-.043*x0)),Fe){const P0=t.p.z-o0*he.x+t0*he.z;he.y+=(t.homeStairs?T0(Math.ceil((P0-15.25)*4),0,20):T0(Math.ceil((-1.9-P0)*3.75),0,30))*.16-t.p.y+F}he.y+=T1+F*(i0?.44:.17);const r1=Xe(Oe,he,a0(x0*(.101+.19*S+.16*(f?1:0)),0,-1),p.thigh,p.shin);Ye(v[tt],Oe,r1,st.thigh),Ye(v[tt+1],r1,he,st.shin),Se(v[tt+2],he,k?1.18:L1,-(.115-.066*X)*x0,0);const St=x0*r0(l0+.12)*X,Ie=a0(x0*p.shoulder,p.clavicle+.008*St+.007*j+.004*z0,-.007-.022*St).applyMatrix4(v[1]);let A0=-.082+St*(.37+.31*j)-.13*j,q0=.224+.101*X+1.04*j+.09*St+.64*S;if((f||e===5)&&(A0=.28,q0=1.41+.118*Q(o*2.86+i0)),a&&(A0=(e===3?.52:1.18)+.35*Q(o*6.702+i0*3.14),q0=1.38+.37*Q(o*6.702+i0)),u&&!$&&!N&&c.activity==="chat"&&i0===(I>0?1:0)){const P0=c.focus*(.53+.46*Q(o*2.7+I));A0+=.51*P0,q0+=.95*P0}e===21&&(A0=-.63,q0=.34),e===22&&(A0=.42,q0=.97),e===27&&(A0=.584+.18*Q(3.61*m+i0),q0=.847),e===26&&i0===1&&(A0=.461,q0=1.104+.11*Q(m)),e===7&&i0===1&&(A0=.506,q0=1.575),(e===20||e===24||e===28)&&i0===1&&(A0=.416,q0=1.49),(e===41||e===43)&&(A0=.41+.07*Q(o*3.17+i0),q0=1.11+.083*r0(13.4*o+i0)),e===42&&(A0=.44,q0=i0?1.21+.093*Q(o*2.86):1.54),e===34&&(A0=.63+.29*Q(m*3+i0),q0=.97),e>=35&&e<=38&&i0===1&&(A0=.256,q0=1.45+.16*r0(m*3+e)),e===23&&i0===1&&(A0=.31,q0=Q(.91*m)>.53?2.56:1.48),i0===0&&!k&&e!==21&&(A0+=r.attention*(.39+.21*Q(4.8*o)-A0),q0+=r.attention*(1.18+.27*r0(5.6*o)-q0)),A0+=.032*Q(1.28*o+i0)+.41*S;const i1=(s?.059:.05)+.017*j+.026*S+.007*r0(o*1.2+i0),ve=f?.074:.005+.028*X+.042*j,Ot=Math.sqrt(p.upper**2-i1**2),c1=Math.sqrt(p.fore**2-ve**2),V0=Ie.clone().add(a0(x0*i1,-Ot*r0(A0),-Ot*Q(A0))),N0=V0.clone().add(a0(-x0*ve,-c1*r0(q0+A0),-c1*Q(q0+A0)));let ne=A0+q0*.86;if(e===23&&i0===1&&Q(.91*m)>.53&&(V0.set(.247,.904,-.062),N0.copy(Vt).add(a0(.116,.013,-.018)),ne=2.91),k&&(V0.set(x0*.224,.79,.14),N0.set(x0*.18,.859+.006*Q(o*1.53),-.095),ne=1.62),e===21&&(V0.set(x0*.163,.981,.166),N0.set(x0*.043,.824,.174),ne=.21),f&&!(e===7&&i0===1)&&e!==24&&e!==28&&e!==20&&e!==23&&(!q||i0)){const P0=.008*Q(o*28+2.82*i0)*T0(.5+.9*Q(o*2.1));N0.set(x0*.116,(e<=12?.838:.818)/n.scale.y+P0,-.406),V0.copy(Xe(Ie,N0,a0(x0*.37,-1,.61),p.upper,p.fore)),ne=1.501}if(e===1){const P0=m*1.83,fe=(1-r0(P0))*.5,J=r.attention,n0=fe**3,c0=.5+.5*Q(P0*2),w0=i0?a0(15.284+.032*n0,.979+.058*n0+.006*c0+.052*J,-3.142+.014*n0):a0(15.29+.003*c0,1.003+.008*n0,-3.028+.007*n0);w0.sub(n.position).applyAxisAngle(a0(0,1,0),-K).divide(n.scale),ne=0,N0.copy(w0).sub(i0?a0(-.095,-.125,-.134):a0(.029,-.087,-.108)),V0.copy(Xe(Ie,N0,a0(x0*.71,-1,.35),p.upper,p.fore))}if(N||A){if(ne=0,N){const P0=u?1-T:0,fe=a0(-.084+.036*I,h0.y+.256+.028*I+.021*Q(o*2.15)+L*.037-.041*P0,-.322+.058*P0);if(!i0)N0.copy(fe).sub(a0(.079,-.046,-.061));else{const J=a0(0,.043,-.113).applyMatrix4(v[2]),n0=x?(.068+.038*I)*(1+r0(o*6)):.022,c0=fe.clone().add(a0(.038+.02*r0(o*5)+n0,.023+.014*Q(7*o)+n0,.011*Q(o*5)));c0.lerp(J,L),c0.y+=.085*L*(1-L),N0.copy(c0).sub(a0(-.158,-.094,-.142))}}else{const P0=.5+.5*Q(o*1.24),fe=o*3.8,J=a0(-.113,(1.099+.038*P0)/n.scale.y,-.506/n.scale.z+.048*P0);N0.copy(J),i0&&N0.add(a0(.201+.031*Q(fe),.059+.017*(1-r0(2*fe)),-.043+.024*r0(fe))),ne=0}V0.copy(Xe(Ie,N0,a0(x0*.89,-1,.61),p.upper,p.fore))}if(y&&i0===1){const P0=o*2.53;V0.set(.223+.032*r0(P0),1.063+.02*Q(P0),-.174),N0.set(-.051+.052*r0(P0),1.265+.022*Q(P0*2),-.224+.055*Q(P0)),ne=-.064}if(s&&t.strike&&i0===1){const P0=t.swing,fe=a0(12.552,.884-.016*P0,-3.168+.028*P0);ne=1.11,fe.sub(n.position).applyAxisAngle(a0(0,1,0),-K).divide(n.scale),N0.copy(fe).sub(a0(-.015,-.122,-.025).applyEuler(new lt(ne,-.16,0))),V0.copy(Xe(Ie,N0,a0(.75,-1,.4),p.upper,p.fore))}$&&(ne=xs(r,m,i0,$,Vt,Ie,V0,N0,ne)),Ye(v[9+Ee],Ie,V0,.283),Ye(v[10+Ee],V0,N0,.24);const l1=$||e===1||y&&i0===1||N||A;Se(v[11+Ee],N0,ne,l1?0:-x0*(.16+.31*j),l1||f||k?0:x0*(.032-.18*j))}h.uniforms.firstPerson.value=s&&!i?1:0,h.uniforms.afterDark.value=Number(g)||0,nn(d,n,v,F),d.visible=!k,d.position.copy(n.position),d.position.y+=.014-F,d.rotation.y=n.rotation.y,d.material.uniforms.strength.value=.66-F,Fe&&(d.position.y=Math.ceil((t.p.y-F)/.16)*.16+.013)}function Us(r,t={},i=Rs,m=!1){const g=new pe;g.name="Shift workers",r.add(g);const b=new it(1.24,1.68).rotateX(-J0/2),l=vo(g),e=[0,1,2,3,4,5,6,7,8,7,3,4,8,5,4,7,2,1,8,8,7,7,7,6,6,7,7,7,7,7,2,8,6,8,7,6,3,4,5,7,2,6,7,4,2,7,8,7,4,3,8,5,6,7,2,7,8,2,6,7,6,7,4,5,2,7,4,3,6,7,8,5,6,3,2,7,6,3,4,5,6,7,4,2,7,8],n=new Map;function h(U,T,L,O=!1){const W=Fn(U,T,L,O);if(m){W.userData.recipe=[U,T,L,O];for(const _ of[W.index,...Object.values(W.attributes)])_.onUpload(function(){this.array=null})}return W}let v=1/0;const d=new Set,p={value:null},u={value:0};typeof document<"u"&&new Yn().load("./cover/hem.webp",U=>{U.colorSpace=ln,U.flipY=!1,U.anisotropy=8,p.value=U,u.value=1});function s(U,T,L){const O=(L==null?void 0:L.route.seed)||T,W={102:8,103:6,104:7,105:8,86:4,87:2,88:7,89:6,90:8,91:7,92:2,93:5,94:8,95:7,96:6}[T]??e[T]??(T%2?7:6),_=W%2===1||T===55,B=L?as(O,Zt.get(T),L.riding,_):null,X=Array.from({length:15},Ls),[F,M,V]=k1[T]||dn[W],q=new Ae((B==null?void 0:B.dye)??"#"+F),Y=new Ae((B==null?void 0:B.denim)??"#"+M),$=new Ae((B==null?void 0:B.edge)??"#"+V);if(!L&&T>=9&&!k1[T]){const o0=new Ae(.96+.65*r0(T*1.31),1+.59*Q(2.31*T),1+.64*r0(5.21*T));q.multiply(o0),Y.multiply(o0)}const x=T===0?a0(1,1,1):Cn[T]?a0(...Cn[T]):a0(.974+.059*Q(T*2.71),.996+.077*Q(T*2.13),.962+.068*r0(T*1.125));B&&!L.riding&&x.set(B.chest,B.waist,B.limbs);const C=.88+.132*r0(O*1.95),z=a0(C,C*(.934+.075*Q(3.67*T)),C*(.876+.09*r0(1.431*T)));B&&z.set(1,.97-.106*B.warmth,.936-.218*B.warmth).multiplyScalar(B.tan);const w=(B==null?void 0:B.pattern)??(T===33?24:T===19||T===31?18:T>=60&&T<=79?[0,3,4,0,1,0,17,0,2,-14,0,3,1,0,0,0,3,0,4,1][T-60]:0),P=B?+B.elder:+[19,21,27,31,105].includes(T),j=[1,21,25,26,27,29,34].includes(T)?.71:0,S=new we({glslVersion:j1,uniforms:{...t,castSkin:p,plateLoaded:u,plateIndex:{value:(B==null?void 0:B.portrait)??cs(T,!_)},fit:{value:x},complexion:{value:z},character:{value:new Ze(P,w,j,B?1+B.ease:0)},expression:{value:new Ze},affect:{value:new Ze},outfit:{value:q},denim:{value:Y},edging:{value:$},rig:{value:X},firstPerson:{value:0},helmetOn:{value:0},afterDark:{value:0}},vertexShader:Ts,fragmentShader:i+`
`+Ds}),D=T>=60&&T<=73?"meal":T>=74&&T<=82?"street":T>=83?"trade":"model",R=k1[T]||T===7?"character"+T:D+W+(yt(T).seat?"seat":"stand")+(io.has(T)?"short":"long")+(Zt.has(T)?":"+Zt.get(T):"");function G(o0){const l0=R+(L!=null&&L.riding?"Ride":"")+(o0?"Low":"High");if(!n.has(l0)){if(!o0&&T!==0){if(!v)return null;v--}const z0=h(W,T,o0,!!(L!=null&&L.riding));z0.userData.lastSeen=0,n.set(l0,z0)}return n.get(l0)}const E=new E0(G(T!==0),S);E.name=U,g.add(E);const Z=(L==null?void 0:L.route.height)??yt(T).height,K=_o(T,_,x,Z);K.headScale=a0((B==null?void 0:B.faceWidth)??1,(B==null?void 0:B.faceHeight)??1,1).multiplyScalar(K.head),E.scale.set(K.width,Z,K.depth),S.uniforms.contour={value:a0(K.rib,K.pelvic,_?1:0)};const t0=new E0(b,new we({transparent:!0,depthWrite:!1,uniforms:{strength:{value:.66},left:{value:a0()},right:{value:a0()}},vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float strength;uniform vec3 left,right;
    float contact(vec3 foot){
      vec2 d=(p-foot.xy)*vec2(14.,7.);
      return foot.z*exp(-dot(d,d));
    }
    void main(){
      float a=.37*exp(-dot(p,p)*17.)+.86*(contact(left)+contact(right));
      gl_FragColor=vec4(.003,.004,.006,strength*min(1.,a));
    }`}));return g.add(t0),{id:T,mesh:E,mat:S,rig:X,shadow:t0,fit:x,geometry:G,low:T!==0,male:_,shape:K,extra:L,wear:B}}const o=to.map(([U],T)=>s(U,T)),a=Ja(),c=[],f=[],k=[];let y;function A(U,T,L){var W;if(U!=null&&U.bike&&!y){const _=Fn(0,0,!1,!0),B=_.attributes.position.count;_.setAttribute("paintId",new S1(new Uint8Array(B),1)),_.setAttribute("uv",new Ke(new Float32Array(B*2),2)),y=new E0(_,o[0].mat),y.name="Lan · Mũ bảo hiểm",o[0].mesh.add(y)}y&&(y.visible=!!(U!=null&&U.bike)),o[0].mat.uniforms.helmetOn.value=U!=null&&U.bike?1:0;const O=(W=U==null?void 0:U.bike)==null?void 0:W.traffic;for(const _ of k)_&&(_.mesh.visible=_.shadow.visible=!1);if(O){for(const _ of O)if(_.visible){if(L&&!z1(L,_.x,_.y+.82,_.z,null))continue;const B=_.style;let X=k[B];if(!X){const F={riding:!0,route:{seed:40+B,height:1}};X=k[B]=s("Skyway · Giao hàng",[18,17,40,39][B%4],F),X.passenger={p:a0(),bike:_},X.shadow.visible=!1}X.mesh.visible=!0,X.passenger.bike=_,X.passenger.p.set(_.x,_.y,_.z),co(X,X.passenger,!0,T)}}}function N(U,T,L,O,W){var X,F;const _=a.sample(U,T,L);for(const M of c)M.actor.low||f.push(M),M.actor.mesh.visible=M.actor.shadow.visible=M.drawn=!1;c.length=0;const B=ss(_,(X=U==null?void 0:U.p)==null?void 0:X.y,((F=t.quality)==null?void 0:F.value)===0);for(const M of _){if(c.length>=B)break;const V=M.pose;if(O&&M.d>5&&!z1(O,V.x,V.y+.87,V.z,W))continue;const q=M.actor??(M.actor=s(M.route.name,M.route.id,M));Vn(q,U,!1,T,L,null),M.drawn=!0,c.push(M),q.low||(d.add(q.mesh.geometry),q.mesh.geometry.userData.lastSeen=T)}for(const M of f)if(!M.drawn){const V=M.actor;V.mesh.geometry=V.geometry(!0),V.low=!0,V.lastFootPos=null}f.length=0}const I=ds(g,o[1].mat);typeof document<"u"&&Ns(o[0]).catch(U=>console.warn("Using base player mesh",U));function H(U,T,L,O,W,_=null){v=m&&W?1:1/0,I(U,L),l(U,L),d.clear();for(const B of o)Vn(B,U,T,L,O,W,_),B.low||(d.add(B.mesh.geometry),B.mesh.geometry.userData.lastSeen=L);N(U,L,O,W,_),A(U,O,W);for(const[B,X]of n)B.endsWith("High")&&!d.has(X)&&Math.abs(L-X.userData.lastSeen)>4&&(n.delete(B),X.dispose())}return H.restore=()=>{if(!m)return;const U=new Map;for(const[T,L]of n){if(L.index.array)continue;const O=h(...L.userData.recipe);O.userData.lastSeen=L.userData.lastSeen,U.set(L,O),n.set(T,O)}for(const{mesh:T}of o)T.geometry=U.get(T.geometry)??T.geometry;for(const T of k)T&&(T.mesh.geometry=U.get(T.mesh.geometry)??T.mesh.geometry);for(const T of a.crowd)if(T.actor){const{mesh:L}=T.actor;L.geometry=U.get(L.geometry)??L.geometry}},H}const En=`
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
`;function lo(r){return r.minFilter=r.magFilter=pn,r.generateMipmaps=!1,r.needsUpdate=!0,{value:r}}const Cs="./",Fs="?b=134fa267e88a";async function Qt(r,t="auto"){const i=await fetch(Cs+r+Fs,{priority:t});if(!i.ok)throw Error(r+" HTTP "+i.status);return i}function mn(r){if(r.version!==1||!Number.isInteger(r.size)||r.size<1||r.grid.length!==3||!r.grid.every(t=>Number.isInteger(t)&&t>0)||!(r.step>0))throw Error("Wrong GI format")}async function on(r){const t=await(await Qt(r+"bake.json")).json();mn(t);const[i,m,g]=await Promise.all(["lit","shed","sh"].map(async b=>new Uint8Array(await(await Qt(r+b+".bin")).arrayBuffer())));return{meta:t,lit:i,off:m,volume:g}}async function Vs(r,t){if(!globalThis.DecompressionStream)return on(r);try{const m=(await Qt("fast/"+t+".pack")).body.pipeThrough(new DecompressionStream("gzip")),g=new Uint8Array(await new Response(m).arrayBuffer()),b=g.indexOf(10);if(b<1||b>4096)throw Error("Missing bake header");const l=JSON.parse(new TextDecoder().decode(g.subarray(0,b)));mn(l);const e=b+1,n=l.size*l.size*4;if(g.length!==e+n*2+l.grid.reduce((h,v)=>h*v,24))throw Error("Invalid bake length");return{meta:l,lit:g.subarray(e,e+n),off:g.subarray(e+n,e+n*2),volume:g.subarray(e+n*2)}}catch(i){return console.warn("Retrying from original lightmaps.",i.message),on(r)}}function fo(r,t){const[i,m,g]=r.grid;if(t.length!==i*m*g*24)throw Error("Wrong probe count");const b=i*m*4,l=new Uint8Array(b),e=new Uint8Array(g*6),n=h=>h%6*g+Math.floor(h/6);for(let h=0;h<e.length;h++){if(e[h]||n(h)===h)continue;l.set(t.subarray(h*b,(h+1)*b));let v=h;for(;;){const d=n(v);if(e[v]=1,d===h)break;t.copyWithin(v*b,d*b,(d+1)*b),v=d}t.set(l,v*b)}return lo(new zo(t,i,m*6,g))}function Es({meta:r,lit:t,off:i,volume:m}){const{size:g}=r;if(t.length!==g*g*4||i.length!==t.length)throw Error("Wrong lightmap size");const b=l=>lo(new Zn(l,g,g,Po,Kn));return{fcLightmapLit:b(t),fcLightmapShed:b(i),fcProbeVolume:fo(r,m),fcProbeOrigin:{value:new j0(...r.origin)},fcProbeSize:{value:new j0(...r.grid)},fcProbeStep:{value:r.step}}}function Os(){let t=(m=>m.replace(/fc[A-Z]\w*/g,g=>"d"+g).replaceAll("probeGI","moonProbe").replaceAll("districtGI","moonDistrict"))(En)+En.replaceAll("probeGI","sunProbe").replaceAll("districtGI","sunDistrict")+`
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
 }`;const i={};for(const m of["","d"])for(const g of["LightmapLit","LightmapShed","ProbeOrigin","ProbeVolume","ProbeStep","ProbeSize"])i[m+"fc"+g]={value:null};return{glsl:t,uniforms:i}}async function po(r=!1,t=()=>{}){const i=await Promise.all(["day","night"].map(async(b,l)=>{const e=l?"gi/night/":"gi/",n=await(r?on(e):Vs(e,b)),h=Es(n);return t(b),{path:e,meta:n.meta,uniforms:h}})),m={...i[0].uniforms,...Object.fromEntries(Object.entries(i[1].uniforms).map(([b,l])=>["d"+b,l]))};async function g(b){const l=i[b],e=l.meta;if(r||e.step<=.625)return;const n=await(await Qt(l.path+"bake.json","low")).json();if(mn(n),n.step>=e.step||n.origin.join()!==e.origin.join()||n.grid.some((p,u)=>(p-1)*n.step!==(e.grid[u]-1)*e.step))return;const h=await(await Qt(l.path+"sh.bin","low")).arrayBuffer(),v=fo(n,new Uint8Array(h));return{prefix:b?"d":"",t:v.value,meta:n}}return{uniforms:m,meta:i[0].meta,refine:g}}function an(r,t,i){const m=new jo(r,t,t,i);return m.wrapS=m.wrapT=Xn,m.magFilter=pn,m.minFilter=Qn,m.generateMipmaps=!0,m.anisotropy=4,m.needsUpdate=!0,{value:m}}function qs(r,t,i,m,g,b,l,e){const n=m-1,h=m*4,v=g*m/(510*b);let d=l*h;for(let p=l;p<e;p++){const u=p*h,s=(p-1&n)*h,o=(p+1&n)*h;for(let a=0;a<m;a++){const c=a*4+1,f=u+c,k=r[f];t[d++]=2*r[f-1]-k,t[d++]=2*r[f+1]-k,t[d++]=k;const y=(r[u+(a-1&n)*4+1]-r[u+(a+1&n)*4+1])*v,A=(r[s+c]-r[o+c])*v,N=127.5/Math.sqrt(1+y*y+A*A);i[d]=128+y*N,t[d++]=Math.trunc(128+A*N)}}}async function uo(r){if(typeof createImageBitmap!="function")return r;const t=await fetch(r);if(!t.ok)throw Error("Unable to load "+r);return t.blob()}async function mo(r){if(typeof r!="string")return createImageBitmap(r);const t=new Image;return t.src=r,await t.decode(),t}function ho(r){r.close?r.close():r.removeAttribute("src")}async function sn(r=()=>{}){const t=document.createElement("canvas");try{const g=["alb","nrm","arh"],b=await Promise.all(g.map(h=>uo("./fast/"+h+".webp"))),l=new Uint8Array(13*512*512*4),e=new Uint8Array(l.length);t.width=t.height=512;const n=t.getContext("2d",{willReadFrequently:!0});for(const[h,v]of g.entries()){const d=await mo(b[h]);try{if(d.width!==2048||d.height!==2048)throw Error("Material sheet size");for(let p=0;p<13;p++){n.drawImage(d,p%4*512,(p>>2)*512,512,512,0,0,512,512);const u=n.getImageData(0,0,512,512).data,s=p*512*512*4;if(h===1)for(let o=0;o<u.length;o+=4)l[s+o+3]=u[o],e[s+o+3]=u[o+1];else Bs(h===0?l:e,u,s)}}finally{ho(d)}r(v)}return{albedo:an(l,512,13),packedMap:an(e,512,13)}}catch(i){console.warn("Retrying with separate materials.",i.message);const m=await hn(512);for(const g of["alb","nrm","arh"])r(g);return m}finally{t.width=t.height=0}}function Bs(r,t,i){for(let m=0;m<t.length;m+=4)r[i+m]=t[m],r[i+m+1]=t[m+1],r[i+m+2]=t[m+2]}const On=r=>new Uint8Array(r.buffer,r.byteOffset,r.byteLength);async function hn(r,t,i){const m=await(await fetch("./textures/sets.json")).json(),g=!!(t&&(i!=null&&i.copyTextureToTexture)),b=document.createElement("canvas");b.width=b.height=r;const l=b.getContext("2d",{willReadFrequently:!0});async function e(o){const a=await mo(await uo(o));try{if(r===2048&&(a.width!==r||a.height!==r))throw Error("Invalid Ultra resolution: "+o);return l.drawImage(a,0,0,r,r),l.getImageData(0,0,r,r).data}finally{ho(a)}}const n=g?new Zn(null,r,r):null,h=new j0,v=m.length,d=r*r*4,p=()=>an(g?null:new Uint8Array(d*v),r,v),u={packedMap:p(),albedo:p()};async function s(o,a,c){if(!g){o.image.data.set(a,c*d);return}await t(),n.image.data=On(a),o.generateMipmaps=c===v-1,i.copyTextureToTexture(n,o,null,h.set(0,0,c)),n.image.data=null}try{if(g)for(const{value:c}of Object.values(u))c.source.dataReady=!1,await t(c);const o=r===2048,a=o?new Uint8ClampedArray(d):null;for(const[c,[f,,,k,y]]of m.entries()){const A=(o?"./hi/":"./textures/")+f+"-",N=o?["alb","relief"]:["alb","arh","nrm"],I=await Promise.allSettled(N.map(L=>e(A+L+".webp"))),H=I.find(L=>L.status==="rejected");if(H)throw H.reason;const U=On(I[0].value),T=I[1].value;if(o){let L=performance.now();for(let O=0;O<r;O+=128)qs(T,a,U,r,k,y,O,O+128),g&&performance.now()-L>5&&(await t(),L=performance.now())}else{const L=I[2].value;for(let O=0;O<d;O+=4)U[O+3]=L[O],T[O+3]=L[O+1]}await s(u.packedMap.value,o?a:T,c),await s(u.albedo.value,U,c)}if(t&&!g)for(const{value:c}of Object.values(u))await t(c);return u}catch(o){for(const{value:a}of Object.values(u))a.dispose();throw o}finally{n&&(n.image.data=null,n.dispose()),b.width=b.height=0}}const $1=`uniform float night, supply, time, shed, wet, heat, lamp, flicker, quality;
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
`,Hs=`in vec2 vUv;out vec4 color;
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
`,Gs=`// Powered glass, its spill and the image in standing water share one drive.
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
`,_s=`in vec2 vUv;uniform sampler2D src;out vec4 outC;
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
`,Ws=`in vec2 vUv;out vec4 color;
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
`,s0=r=>({value:r}),Ge=(...r)=>new j0(...r),_t=(r=1,t=1,i=!1,m=!1)=>new Z1(r,t,{depthBuffer:i,depthTexture:i?new Jn(r,t,eo):null,type:No,generateMipmaps:m,minFilter:m?Qn:pn}),Xs="out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",xe=(r,t,i=Xs,m={})=>new we({glslVersion:j1,vertexShader:i,fragmentShader:t,uniforms:r,depthWrite:!1,depthTest:!1,...m});function $s(r,t){return Promise.all([po(r.capture,t),r.capture?hn([512,1024,2048][r.tier]):sn(t)]).catch(i=>({error:i}))}async function t2(r,t,i,m=$s(i),g=()=>{},b=async()=>{}){const l=new To({canvas:r,powerPreference:"high-performance",alpha:!1,antialias:!1});if(!l.extensions.has("EXT_color_buffer_float"))throw Error("This browser needs floating point WebGL 2 render targets.");const e=new wn(64,1,.039,155),n=new d1,h=new d1,v=new yn(-1,1,1,-1,0,1),d=new yn(-22.7,22.7,17.025,-17.025,.1,83),p={format:Io,type:Ao};function u(){if(i.capture)return!1;const J=l.getContext(),n0=new Z1(4,4,{...p,depthBuffer:!1});try{return l.setRenderTarget(n0),J.checkFramebufferStatus(J.FRAMEBUFFER)===J.FRAMEBUFFER_COMPLETE}finally{l.setRenderTarget(null),n0.dispose()}}const s=u();function o(J,n0){const c0=_t(1,1,J,n0);return s&&Object.assign(c0.texture,p),c0}const a=o(!0,!1),c=o(!0,!0),f=new Z1(1,1,{format:So,type:Kn,depthTexture:new Jn(1,1,eo)}),k=_t(),y=o(!1,!0),A=_t(64,64,!1,!0);let N=_t(),I=_t(),H=new re,U=!0,T=0,L=!0;const O=Os(),W={albedo:s0(null),packedMap:s0(null)};let _=Ge(...go).normalize(),B=new re,X=new re,F=new re;const M={roadLight:s0(null),feed:s0(new w1(1,1)),cupSwing:s0(0),...O.uniforms,...W,rain:s0(0),shower:s0(0),rotor:s0(0),night:s0(0),supply:s0(1),time:s0(0),shed:s0(0),heat:s0(0),wet:s0(.78),flicker:s0(1),quality:s0(i.tier),lamp:s0(0),fog:s0(1),eye:s0(e.position),front:s0(Ge()),sun:s0(_),sunlight:s0(Ge(10.6,7.27,4.02)),shadow:s0(f.depthTexture),lightMatrix:s0(B),lampBounds:s0(null),practical:s0([]),power:s0([]),lights:s0(0),splash:s0(0),mirror:s0(null),reflectOn:s0(0),reflectedView:s0(F),clipInv:s0(X),size:s0(new w1),zBuffer:s0(a.depthTexture),src:s0(a.texture),vol:s0(k.texture),meter:s0(null),bloom:s0(y.texture),ev:s0(0),previous:s0(H),t:s0(0),speed:s0(0),shutterMix:s0(0),focus:s0(6),edge:s0(1),roll:s0(0),hdr:s0(0),flare:s0(0),sunUV:s0(new w1)},V=ca(l.capabilities.maxFragmentUniforms),q=$1+`
`+(V?"#define NEON_STRIPS "+V+`
`:"")+Gs+`
`,Y=q+O.glsl+`
`;Object.assign(M,{signCount:s0(0),signCenter:s0(null),signPanel:s0(null),signPower:s0(null)});const $=xe(M,Y+qn+Hn,Bn,{depthWrite:!0,depthTest:!0,side:rt}),x=xe(M,`#define SHARD
`+Y+qn+Hn,Bn,{transparent:!0,side:rt,depthTest:!0,forceSinglePass:!0}),C=new E0(new Ue(128,32,16),xe(M,`in vec3 ray;uniform float night;uniform vec3 sun,sunlight;out vec4 color;void main(){
 vec3 v=normalize(ray);float c=dot(v,sun);float horizon=exp(-6.*abs(v.y));
 vec3 sky=mix(vec3(.57,1.12,1.93),vec3(3.95,3.03,2.17),horizon);
 // Same source extinction as the surfaces, haze and flare.
 vec3 disk=sunlight*(.15/(1.014-c)+63.*smoothstep(.999982,.999992,c))/10.6;
 color=vec4(mix(sky,vec3(.013,.022,.062)*(1.+horizon),night)+disk,1.);}`,"out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}",{side:Lo,depthTest:!0}));C.renderOrder=4,n.add(C);let z=194;const w=()=>(z=Math.imul(1664525,z)+1013904223>>>0)/4294967296,P=new ct,j=[];for(let J=0;J<5900;J++)j.push(w()*21-7.8,w()*8,w()*29-14.5);P.setAttribute("position",new Ke(j,3));const S=new _n(P,xe(M,"in float fade;out vec4 color;void main(){float a=1.-smoothstep(.06,.5,length(gl_PointCoord-.5));color=vec4(1.6,1.15,.71,a*fade);}",$1.split("float sunVisibility")[0]+`out float fade;void main(){vec3 p=position+.09*vec3(sin(time*.45+position.z),cos(time*.71+position.x),cos(time*.39+position.y));
 vec4 v=viewMatrix*vec4(p,1.);fade=(.06+.48*sunny(shadowP(p)))*smoothstep(.25,2.,-v.z)*(1.-smoothstep(3.,14.,-v.z));gl_Position=projectionMatrix*v;gl_PointSize=clamp(6./-v.z,1.,4.);}`,{depthTest:!0,transparent:!0,blending:Y1}));n.add(S);const D=xe({},"out vec4 c;void main(){c=vec4(1.);}","void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{depthWrite:!0,depthTest:!0,side:rt,colorWrite:!1}),R=xe(M,Y+Hs),G=new E0(new it(2,2),R);G.frustumCulled=!1,h.add(G);function E(J,n0){G.material=J,l.setRenderTarget(n0),l.render(h,v)}const Z=xe({src:M.src},_s),K=xe({src:M.src},`in vec2 vUv;uniform sampler2D src;out vec4 o;
 void main(){float l=dot(texture(src,vUv*.86+.07).rgb,vec3(.2126,.7152,.0722));o=vec4(log(max(.005,min(4.,l))),0.,0.,1.);}`),t0=xe({avg:s0(A.texture),old:s0(null),dt:s0(0)},`in vec2 vUv;uniform sampler2D avg,old;uniform float dt;out vec4 o;
 void main(){float g=exp(textureLod(avg,vec2(.5),6.).r);float v=texture(old,vec2(.5)).r;
 float x=clamp(.133/pow(g,.73),.49,2.91);
 o=vec4(mix(v,x,1.-exp(-dt*(x>v?1.18:3.54))),0.,0.,1.);}`),o0=xe(M,$1+Ws),l0=new wn,z0=new kn(Ge(0,1,0),-.009),e0=M.size.value,m0=new d1;for(const J of[$,x,R,Z,K,t0,D])m0.add(new E0(G.geometry,J));const g0=new d1;g0.add(new E0(G.geometry,o0)),l.setRenderTarget(a);const F0=l.compileAsync(m0,v);l.setRenderTarget(null);const W0=l.compileAsync(g0,v),h0=typeof t=="function"?await t():t,U0=ra(h0.events);M.roadLight.value=U0.data;const y0=pa(n,M,h0.events),O0=da(h0),_0=la(h0.labels,V);M.signCenter.value=_0.centers,M.signPanel.value=_0.panels,M.signPower.value=_0.watts,M.practical.value=O0.positions,M.power.value=O0.power,M.lampBounds.value=O0.bounds,M.lights.value=h0.lights.length;const ce=za(n,$),X0=Sa(n,$),ft=La(n,$);function S0(J){for(const n0 of[J.index,...Object.values(J.attributes)])n0.onUpload(function(){this.array=null})}function ye(J){var n0;return!i.capture&&((n0=J==null?void 0:J.image)!=null&&n0.data)&&(J.onUpdate=c0=>{c0.image.data=null}),J}const Qe=[];for(let[J,n0]of h0.draws??kt(h0)){h0.draws&&S0(n0);let c0=new E0(n0,J==="glass"?x:$);c0.name=J,c0.frustumCulled=!!h0.draws,c0.renderOrder=J==="glass"?2:J==="out"?1:0,n.add(c0),Qe.push(c0)}h0.parts.length=0,g("mesh"),await b();const Ft=ya(n,M,xe,w,q);let le,ke=null;const Mt=new pe;async function A1(J){let n0=performance.now();ke=new pe,n.add(ke),ke.add(Mt),le=wa(J,i);for(let[c0,w0,C0,R0,B0=0,K0=0,f1=0]of h0.labels){performance.now()-n0>25&&(await b(),n0=performance.now());const p1=no(c0)?-1:c0.startsWith("nine-")?1.48:/^(skyway-|owner-screen-|works-screen-|house-screen-|dock-screen-|wreck-screen-|run-|link-neon|wing-screen|river-dga|market-|fab-(laser|mill|print|repair|matter|shop)|club-screen|club-club|lane-(gpu|club|net))/.test(c0)?2.2:0,u1=xe({...M,luminous:s0(p1),print:s0(null)},Y+`uniform float luminous;uniform sampler2D print;in vec2 tc;in vec3 wp,wn;flat in vec3 origin;out vec4 c;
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
   }`,"out vec3 wp,wn;flat out vec3 origin;out vec2 tc;void main(){origin=modelMatrix[3].xyz;wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;tc=uv;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",{transparent:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});let nt=new E0(new it(C0,R0),u1);nt.position.set(...w0),nt.rotation.set(f1,B0,K0),nt.renderOrder=1,(w0[1]+R0*.5<7?Mt:ke).add(nt),le.bind(nt,c0,w0[1]>3.2)}g("print"),await Et()}let Vt;function Et(){return Vt??(Vt=I1())}async function I1(){const J=await m;if(m=null,J.error)throw J.error;const[n0,c0]=J;me(n0,c0),await fe,g("gpu"),await b()}function me(J,n0){for(const[c0,w0]of Object.entries({...J.uniforms,...n0}))M[c0].value=ye(w0.value);O.refine=J.refine,O.meta=J.meta}let Me=0,Je=i.capture?i.tier:0,zt=!1,Fe=0,Ve=!1;const et=new Set;function n1(J){if(i.capture||!O.refine||et.has(J))return;et.add(J);const n0=V0;O.refine(J).then(c0=>{if(!c0||n0!==V0)return;const{prefix:w0,t:C0,meta:R0}=c0,B0=M[w0+"fcProbeVolume"];B0.value.dispose(),B0.value=ye(C0),M[w0+"fcProbeSize"].value.set(...R0.grid),M[w0+"fcProbeStep"].value=R0.step}).catch(c0=>{console.warn("Using compact lighting.",c0.message)})}function o1(){i.capture||!i.body||(i.tier&&n1(i.night>=.5?1:0),Je!==i.tier&&!Ve&&Pt(i.tier).catch(J=>{J.name!=="AbortError"&&(console.warn("Keeping current materials.",J.message),i.tier=Je,Oe())}))}async function Pt(J,n0=!1){const c0=++Me;Ve=!0;try{await a1(J,c0,V0,n0)}finally{c0===Me&&(Ve=!1)}}async function a1(J,n0,c0,w0){if(N0)throw Error("Restoring graphics");if(J===Je){!w0&&i.tier!==J&&(i.tier=J,Oe());return}const C0=()=>{if(c0!==V0||n0!==Me)throw new DOMException("Detail selection changed","AbortError")},R0=async K0=>{C0(),K0&&l.initTexture(ye(K0)),await b(),C0()},B0=J===0?await sn():await hn([512,1024,2048][J],R0,l);if(c0!==V0||n0!==Me){Object.values(B0).forEach(K0=>K0.value.dispose());return}for(const K0 of Object.keys(B0))M[K0].value.dispose(),M[K0].value=ye(B0[K0].value);Je=J,!w0&&i.tier!==J&&(i.tier=J,Oe())}const i0=ua(),x0=Zo();let Ee=1,tt=!1;function Oe(J=!1){J!==!0&&(i0.reset(),Ee=1);const n0=Math.max(1,r.clientWidth),c0=Math.max(1,r.clientHeight),[w0,C0]=$o(n0,c0,devicePixelRatio,i.tier,Ee,i.capture,i.adaptive);e0.set(w0,C0),e.aspect=n0/c0,e.fov=M1.radToDeg(2*Math.atan(1.196/Math.max(1.12,e.aspect))),e.updateProjectionMatrix(),(r.width!==w0||r.height!==C0)&&l.setSize(w0,C0,!1),a.setSize(w0,C0);const R0=[.33,.485,.705][i.tier],B0=i.capture?R0:[.32,.43,.54][i.tier];c.setSize(Math.ceil(w0*R0),Math.ceil(C0*R0)),k.setSize(Math.ceil(w0*B0),Math.ceil(C0*B0)),y.setSize(Math.ceil(w0/3),Math.ceil(C0/3));const K0=i.capture?4096:[2048,3072,4096][i.tier];f.setSize(K0,K0*.75),J?M.reflectOn.value=0:(L=!0,U=!0)}const N1=Ya(n,$);Pa(n,M);const s1=Us(n,M,Y,!!h0.draws&&!i.capture),pt=n.getObjectByName("Shift workers"),L1=Ca(pt,$),T1=sa(pt,$);function R1(){pt.visible=Ft.group.visible=!1;const J=tt?Ge(-45,6,36):Ge(7,4,0);d.position.copy(J).addScaledVector(_,40),d.lookAt(J),d.updateMatrixWorld(),B.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),y0.visible=S.visible=C.visible=!1,ke&&(ke.visible=!1),n.overrideMaterial=D,Qe.forEach(n0=>n0.visible=n0.name!=="glass"),l.setRenderTarget(f),l.render(n,d),n.overrideMaterial=null,Qe.forEach(n0=>n0.visible=!0),y0.visible=S.visible=C.visible=!0,ke&&(ke.visible=!0),L=!1,Ft.group.visible=!0}const jt=new Mn,he=new Mn,r1=new re,St=Ge();function Ie(J,n0){var w0,C0;const c0=n0?he.setFromProjectionMatrix(F):jt;y0.visible=!n0&&J.position.y>5.5,Mt.visible=J.position.y<15||M.front.value.y<-.54||!((C0=(w0=i.body)==null?void 0:w0.bike)!=null&&C0.sky);for(const R0 of Qe){const B0=R0.geometry.boundingBox;R0.visible=!(n0&&(R0.name==="glass"||R0.name==="detail"))&&!(R0.name==="detail"&&B0&&J.position.y>16&&B0.max.y<5)&&(!h0.draws||!B0||(B0.max.x>-30||J.position.x<-17||B0.min.z<26||J.position.y>7)&&c0.intersectsBox(B0))}}const A0=Ge(),q0=Ge(),i1=new kn,ve=new Ze,Ot=new Ze;function c1(){l0.copy(e),l0.position.y=-2*z0.constant-e.position.y,e.getWorldDirection(A0),A0.y*=-1,l0.up.set(0,1,0).applyQuaternion(e.quaternion),l0.up.y*=-1,l0.lookAt(q0.copy(l0.position).add(A0)),l0.updateMatrixWorld();const J=i1.copy(z0).applyMatrix4(l0.matrixWorldInverse);ve.set(J.normal.x,J.normal.y,J.normal.z,J.constant);const n0=l0.projectionMatrix.elements;Ot.set((Math.sign(ve.x)+n0[8])/n0[0],(Math.sign(ve.y)+n0[9])/n0[5],-1,(1+n0[10])/n0[14]),ve.multiplyScalar(2/ve.dot(Ot)),n0[2]=ve.x,n0[6]=ve.y,n0[10]=ve.z+1,n0[14]=ve.w,F.multiplyMatrices(l0.projectionMatrix,l0.matrixWorldInverse),M.mirror.value=null,M.reflectOn.value=0,S.visible=!1,Ie(l0,!0),l.setRenderTarget(c),l.render(n,l0),S.visible=!0,M.mirror.value=c.texture,M.reflectOn.value=1}let V0=0,N0=!1;h0.draws&&(r.addEventListener("webglcontextlost",J=>{J.preventDefault(),V0++,N0=!0,Me++,Ve=!1,clearTimeout(Fe)}),r.addEventListener("webglcontextrestored",async()=>{const J=V0;try{const[n0,c0,w0]=await Promise.all([bo(b,203909,!0),po(!1),sn()]);if(J!==V0)return;n0.draws.forEach(([,C0],R0)=>{S0(C0),Qe[R0].geometry=C0}),s1.restore(),h0.draws=n0.draws,me(c0,w0),Je=Me=0,et.clear(),U=L=!0,N0=!1}catch(n0){if(J!==V0)return;console.error("Graphics recovery failed",n0);const c0=document.getElementById("fail");c0&&(c0.hidden=!1,c0.textContent="Graphics unavailable. Reload to reconnect.")}}));function ne(){if(!N0){zt=!0,Me++,Ve=!1,clearTimeout(Fe),Je>0&&(Fe=setTimeout(()=>{zt&&!N0&&Pt(0,!0).catch(J=>{J.name!=="AbortError"&&console.warn("Could not park materials.",J.message)})},3e3)),M.mirror.value=null,M.reflectOn.value=0,le==null||le.trim(!0);for(const J of[a,c,f,k,y,A,N,I])J.dispose();U=L=!0}}function l1(J,n0,c0){var nt,D1,vn,gn,bn;if(N0)return;zt&&(zt=!1,clearTimeout(Fe),Me++,Ve=!1),T>=3&&o1();const w0=i0.step(i.pacingDt??n0,!i.capture&&!!i.adaptive);w0!==Ee&&(Ee=w0,Oe(!0));const C0=e.position.x<(tt?-22:-24)&&e.position.z>23;C0!==tt&&(tt=C0,L=!0);const R0=M.feed.value,B0=U?1:1-Math.exp(-n0*9);R0.x+=((((nt=c0.served)==null?void 0:nt.B)===!1?.035:1)-R0.x)*B0,R0.y+=((((D1=c0.served)==null?void 0:D1.C)===!1?.025:1)-R0.y)*B0,O0.update(e.position,c0,n0,U),U0.update((vn=i.body)==null?void 0:vn.bike),M.signCount.value=ke?_0.update(e.position,i.tier):0,N1(e.position),e.updateMatrixWorld(),e.getWorldDirection(M.front.value),X.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse),U&&H.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),M.night.value=i.night??0,M.supply.value=i.supply??1,le==null||le.begin(T,J,{state:c0,copies:i.copies,licensed:i.licensed,posted:i.posted,cargo:i.cargo,lease:i.lease,exportMW:i.exportMW,arrayMW:i.arrayMW,punk:i.punk,net:i.net,rack:M.supply.value,night:M.night.value,fab:i.fab||{},supply:M.supply.value}),M.rain.value=i.rain||0,M.shower.value=+!!i.shower,Ft.update(),M.sunlight.value.set(10.6,7.27,4.02).multiplyScalar((1-M.night.value)*(1-.83*(i.cloud||0))),M.rotor.value=x0.step(M.supply.value,n0),M.shutterMix.value=U?0:Yo(n0),M.time.value=M.t.value=J,M.heat.value=Math.max(0,(c0.temp-90)/60),M.shed.value+=((i.dark??c0.dark)-M.shed.value)*(U?1:1-Math.exp(-n0*2.4)),M.flicker.value=.981+.017*Math.sin(47*J)-.25*Math.pow(.5+.5*Math.sin(16.32*J),23)*M.shed.value,M.lamp.value=i.lamp&&!e.userData.monitor?1:0,M.wet.value=Math.min(1,i.wet*(1-.985*(i.summer||0))+M.rain.value),M.ev.value=i.ev+(e.userData.monitorEV||0)+.17*(i.summer||0),M.fog.value=i.fog+.71*M.rain.value,M.quality.value=i.tier,M.speed.value=i.motion??.5,M.focus.value=i.focus||6,M.edge.value=i.lens?1:0,M.splash.value=Math.max(0,1-Math.abs(J%23-8)*.5);const K0=i.sunset||0;Math.abs(_.y-(.41-K0*.115)/Math.hypot(.84,.41-K0*.115,.32))>.0018&&(_.set(-.84,.41-K0*.115,-.32).normalize(),L=!0),X0(J),ft(J,i),ce((gn=i.body)==null?void 0:gn.doors)&&(L=!0),L&&R1(),pt.visible=!0,jt.setFromProjectionMatrix(r1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),L1(i.body,J,e,jt.planes);const f1=i.reflect&&M.wet.value>.015&&e.position.y>=0&&e.position.y<5.6&&!(e.position.z>15&&e.position.y>3.2),p1=f1&&(U||!M.reflectOn.value||T%oo(i.tier)===0);s1(i.body??null,!!i.third||!!e.userData.monitor,J,M.night.value,i.capture?null:jt.planes,p1?-z0.constant:null),T1((bn=i.body)==null?void 0:bn.daily);const u1=St.copy(e.position).addScaledVector(_,50).project(e);M.sunUV.value.set(.5+.5*u1.x,.5+.5*u1.y),M.flare.value=e.position.x<7.8&&M.front.value.dot(_)>.48?.087*M.sunlight.value.x/10.6:0,!i.reflect&&M.mirror.value&&(M.mirror.value=null,M.reflectOn.value=0,c.dispose()),p1?c1():f1||(M.reflectOn.value=0),Ie(e,!1),l.setRenderTarget(a),l.render(n,e),E(R,k),E(Z,y),E(K,A),t0.uniforms.old.value=N.texture,t0.uniforms.dt.value=U?12:n0,E(t0,I),M.meter.value=I.texture,[I,N]=[N,I],E(o0,null),le==null||le.trim(),H.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),U=!1,T++}Oe(),l.setRenderTarget(a);const P0=l.compileAsync(n,e);l.setRenderTarget(null);const fe=Promise.all([P0,F0,W0]);return i.capture&&await Et(),await b(),{cam:e,renderer:l,render:l1,resize:Oe,quality:Pt,park:ne,get gi(){return O.meta},addDecals:A1,uniforms:M,resetMeter(){U=!0},triangles:Qe.reduce((J,n0)=>J+n0.geometry.index.count/3,0)}}export{t2 as engine,$s as preload};
