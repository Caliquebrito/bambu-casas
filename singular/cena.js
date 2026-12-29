/* As mesmas peças contam a história toda: banco, casa, voz, disciplinas, prancha. */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
if(!window.THREE)return document.body.classList.add('semgl');
let rd;try{rd=new THREE.WebGLRenderer({canvas:$('#c'),antialias:true})}catch(e){return document.body.classList.add('semgl')}
const T=THREE,calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,sc=new T.Scene();
rd.setClearColor(0xF1F3F3);rd.outputEncoding=T.sRGBEncoding;rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;
const cam=new T.PerspectiveCamera(26,1,.5,200);sc.add(new T.HemisphereLight(0xffffff,0xcdd3d5,.8));
const sol=new T.DirectionalLight(0xffffff,.62);sol.position.set(-9,16,10);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:44});sol.shadow.bias=-.0006;sol.shadow.normalBias=.03;sol.shadow.radius=4;sc.add(sol);
const ch=new T.Mesh(new T.PlaneGeometry(120,120),new T.ShadowMaterial({opacity:.13}));ch.rotation.x=-Math.PI/2;ch.position.y=-.2;ch.receiveShadow=true;sc.add(ch);
const C=h=>new T.Color(h).convertSRGBToLinear(),cA=C(0xA9F010),cS=C(0xF97C62),cH=C(0x2E9DF0),cE=C(0xFFC72E),bra=C(0xFBFBFA),pis=C(0xDDE1E1),ink=C(0x1A1C1E),pap=C(0xFFFFFF);
let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647,gs=()=>(r()+r()+r()-1.5)*.9;
/* planta 12 x 8: [x1,z1,x2,z2] */
const PL=[[-6,-4,6,-4],[-6,4,-1,4],[1,4,6,4],[-6,-4,-6,4],[6,-4,6,4],[-1,-4,-1,-1.2],[-1,1,-1,4],[-6,0,-2.2,0],[2.6,-4,2.6,-.6],[2.6,.9,6,.9],[2.6,.9,2.6,2.6]];
const P=[],J=[[-4.8,-4],[-3,-4],[1,-4],[4.4,-4],[-6,2],[-6,-2],[6,-2],[6,2.6],[3.4,4],[-3.6,4]];/* janelas */
for(const [a,b,c,d] of PL){const L=Math.hypot(c-a,d-b),n=Math.round(L/.6),v=a===c;for(let i=0;i<n;i++){const x=a+(c-a)*(i+.5)/n,z=b+(d-b)*(i+.5)/n,w=L/n;for(let j=0;j<4;j++){const jan=(j===1||j===2)&&J.some(q=>Math.hypot(q[0]-x,q[1]-z)<.62);if(jan)continue;P.push({k:'a',x,z,y:.35+j*.7,w:v?.17:w,d:v?w:.17,h:.7,j})}}}
for(let i=0;i<12;i++)for(let j=0;j<8;j++)P.push({k:'s',x:-5.5+i,z:-3.5+j,y:-.08,w:.985,d:.985,h:.14,j:0});
const pe=(x,z,y,w=.2,d=.2,h=.2)=>P.push({k:'e',x,z,y,w,d,h}),ph=(x,z,y,w,d,h)=>P.push({k:'h',x,z,y,w,d,h});
const lin=(f,x1,z1,x2,z2,y,g)=>{const L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(L/.5));for(let i=0;i<n;i++)f(x1+(x2-x1)*(i+.5)/n,z1+(z2-z1)*(i+.5)/n,y,x1===x2?g:L/n,x1===x2?L/n:g,g)};
for(const [x,z] of [[-5.7,-2.6],[-5.7,1.4],[-3.6,-3.7],[-1.3,-2.6],[-1.3,2.4],[-4,3.7],[-.7,-2.4],[.4,-3.7],[1.8,-3.7],[3,-2],[5.7,-3],[5.7,-.8],[3,1.2],[5.7,1.8],[2.2,3.7],[-.7,2.2]]){pe(x,z,1.1,.26,.26,.26);lin(pe,x,z,x,0,2.86,.07)}
lin(pe,-5.7,0,5.7,0,2.86,.09);for(const [x,z] of [[-3.5,-2],[-3.5,2],[.8,-2],[.8,1.6],[4.3,-1.6],[4.3,2.4]])pe(x,z,2.7,.42,.42,.1);
for(const [x,z] of [[.2,-3.6],[1.1,-3.6],[3.1,-3.5],[4,-3.5],[5.3,-3.5],[3.2,1.4],[4.2,1.4],[5.4,1.4]]){ph(x,z,.6,.3,.3,.3);for(let j=0;j<4;j++)ph(x,z,.1+j*.5,.08,.08,.5)}
lin(ph,-.4,-3.8,5.7,-3.8,.12,.12);lin(ph,5.7,-3.8,5.7,3.6,.12,.12);lin(ph,3,1.4,5.7,1.4,.12,.12);ph(5.2,3.2,.5,.9,.9,.9);
const N=P.length,cen={a:[0,-2.6,.6],s:[.2,-.3,-.3],h:[3.2,1.3,-.2],e:[-3,1.9,.2]};
/* estados por peça: x,y,z,w,h,d | cor | esfera */
const ES=[];const est=()=>{const e={p:new Float32Array(N*6),c:[]};ES.push(e);return e},pu=(e,i,x,y,z,w,h,d,c)=>{e.p.set([x,y,z,w,h,d],i*6);e.c[i]=c};
const cor={a:cA,s:cS,h:cH,e:cE};
{const e=est();P.forEach((q,i)=>{const c=cen[q.k],a=q.k==='a',f=a?1.7:1.35,t=r()<.045?.62:.13+r()*.16;let x=c[0]+gs()*2*f,y=c[1]+gs()*1.7*f,z=c[2]+gs()*2*f;if(a&&r()<.35){const n=r()*6.28,k=3+r()*2;x=Math.cos(n)*k;y=Math.sin(n)*k*.8;z=gs()*2}pu(e,i,x,y+3.6,z,t,t,t,cor[q.k])})}
{const e=est();P.forEach((q,i)=>pu(e,i,q.x,q.y,q.z,q.w,q.h,q.d,q.k==='a'?bra:q.k==='s'?pis:cor[q.k]))}
{const e=est(),M=44;P.forEach((q,i)=>{const m=i%M,k=Math.floor(i/M),n=Math.ceil(N/M),u=m/(M-1),a=Math.max(.16,Math.abs(Math.sin(u*9.2)*.62+Math.sin(u*23+1)*.38))*Math.sin(Math.PI*Math.min(1,u*1.04+.02))*3.1+.14;pu(e,i,-6.2+u*12.4,2.6+((k+.5)/n*2-1)*a,0,.17,a*2/n*1.02,.17,m%7===3?cA:ink)})}
const AL={h:0,s:2.1,a:3.4,e:7.9};
{const e=est();P.forEach((q,i)=>pu(e,i,q.x,q.y+AL[q.k]-1.2,q.z,q.w,q.h,q.d,q.k==='a'?bra:q.k==='s'?cS:cor[q.k]))}
{const e=est();P.forEach((q,i)=>{const y={s:-.1,a:.02,h:.07,e:.1}[q.k];let c=q.k==='a'?ink:q.k==='s'?pap:cor[q.k];pu(e,i,q.x,y+(q.j||0)*.001,q.z,q.w,.02,q.d,c)})}
const geo=new T.BoxGeometry(1,1,1,4,4,4),U={uS:{value:1}},mat=new T.MeshStandardMaterial({roughness:.62});
mat.onBeforeCompile=h=>{h.uniforms.uS=U.uS;h.vertexShader='uniform float uS;\n'+h.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(mix(normal,normalize(position),uS));').replace('#include <begin_vertex>','vec3 transformed=mix(position,normalize(position)*.6,uS);')};
const im=new T.InstancedMesh(geo,mat,N);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;for(let i=0;i<N;i++)im.setColorAt(i,cA);sc.add(im);
const ord=P.map(()=>r());
/* fios do banco */
const gr=[];{const a=ES[0].p,g={};P.forEach((q,i)=>(g[q.k]=g[q.k]||[]).push(i));P.forEach((q,i)=>{const L=g[q.k];let b=-1,bd=1e9;for(let t=0;t<14;t++){const j=L[Math.floor(r()*L.length)];if(j===i)continue;const d=Math.hypot(a[j*6]-a[i*6],a[j*6+1]-a[i*6+1],a[j*6+2]-a[i*6+2])-a[j*6+3]*2;if(d<bd){bd=d;b=j}}gr.push(i,b);if(r()<.12)gr.push(i,Math.floor(r()*N))})}
const fg=new T.BufferGeometry(),fp=new Float32Array(gr.length*3);gr.forEach((i,n)=>fp.set(ES[0].p.subarray(i*6,i*6+3),n*3));fg.setAttribute('position',new T.BufferAttribute(fp,3));const fio=new T.LineSegments(fg,new T.LineBasicMaterial({color:0x1A1C1E,transparent:true,opacity:.14}));sc.add(fio);
/* folha */
const fol=new T.Mesh(new T.PlaneGeometry(19.4,12.6),new T.MeshBasicMaterial({color:0xffffff,transparent:true}));fol.rotation.x=-Math.PI/2;fol.position.set(2,-.16,0);sc.add(fol);
const L=[],li=(a,b,c,d)=>L.push(a,.13,b,c,.13,d);const X0=-7.4,X1=11.4,Z0=-6,Z1=6;li(X0,Z0,X1,Z0);li(X1,Z0,X1,Z1);li(X1,Z1,X0,Z1);li(X0,Z1,X0,Z0);li(7.2,Z0,7.2,Z1);
const ct=(x1,z1,x2,z2)=>{li(x1,z1,x2,z2);for(const [x,z] of [[x1,z1],[x2,z2]])li(x-.13,z+.13,x+.13,z-.13)};ct(-6,-4.7,-1,-4.7);ct(-1,-4.7,2.6,-4.7);ct(2.6,-4.7,6,-4.7);ct(-6,-5.3,6,-5.3);ct(-6.7,-4,-6.7,0);ct(-6.7,0,-6.7,4);
for(let k=0;k<6;k++)li(7.6,-3.6+k*1.25,11,-3.6+k*1.25);
const pl=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(L,3)),new T.LineBasicMaterial({color:0x1A1C1E,transparent:true}));sc.add(pl);
const bar=[[2.9,0x1A1C1E],[2.1,0xF97C62],[1.6,0xFFC72E],[1.2,0x2E9DF0],[2.5,0xA9F010]].map(([w,c],k)=>{const m=new T.Mesh(new T.PlaneGeometry(1,.3),new T.MeshBasicMaterial({color:c,transparent:true}));m.rotation.x=-Math.PI/2;m.position.set(7.6+w/2,.13,-3.85+k*1.25+.0);m.userData.w=w;sc.add(m);return m});
/* rótulos: texto, posição, estado, cor */
const R=[['Arquitetura',[0,1.2,1],1,'#A9F010'],['Elétrica',[-3,5.6,0],1,'#FFC72E'],['Hidráulica',[3.6,5,0],1,'#2E9DF0'],['Estrutura',[.6,3.3,0],1,'#F97C62'],['Elétrica',[-6,9.6,4],4,'#FFC72E'],['Arquitetura',[-6,4.2,4],4,'#fff'],['Laje e piso',[-6,.9,4],4,'#F97C62'],['Hidráulica',[6,-1,4],4,'#2E9DF0'],['Planta de pontos',[-4.6,.1,5.2],5,''],['Quantitativos',[9.3,.1,-5.1],5,'']].map(([t,p,k,c])=>{const e=document.createElement('div');if(c){const i=document.createElement('i');i.style.background=c;if(c==='#fff')i.style.boxShadow='inset 0 0 0 1.5px #1A1C1E';e.append(i)}else{e.className='pl'}e.append(t);$('#rot').append(e);return{e,p:new T.Vector3(...p),k}});
/* câmera por estado: giro, altura, largura da vista, centro */
const CA=[[.35,.1,13,3.4],[.75,.16,11.6,3.6],[.72,.62,14.6,1],[.0,.06,14.2,2.6],[.72,.3,17.5,4],[0,1.5607,20.6,0]],mapa=[0,0,1,2,3,4],bt=$$('.beat'),sm=t=>t<0?0:t>1?1:t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t,v=new T.Vector3(),o=new T.Object3D(),co=new T.Color();
let W,H,alto,alvo=0,at=0,ve=true,sujo=true,mx=0,mxa=0,ultima=-1;
function rola(){const m=innerHeight*(alto?.8:.55),c=bt.map(b=>{const q=(b.querySelector('.tx')||b).getBoundingClientRect();return b.dataset.k==='0'?innerHeight*.5+b.getBoundingClientRect().top:(q.top+Math.min(q.bottom,q.top+innerHeight))/2});let a=0;for(let i=0;i<c.length;i++){if(c[i]<=m)a=i;}if(a<c.length-1){const f=(m-c[a])/(c[a+1]-c[a]);a+=sm((f-.32)/.5)}alvo=calmo?Math.round(a):a;const s=$('.solo').getBoundingClientRect().top;ve=s>-200;$('#rot').style.opacity=s<innerHeight*.8?0:1;sujo=true}
function tam(){W=innerWidth;H=$('#c').clientHeight;alto=W<861;rd.setPixelRatio(Math.min(devicePixelRatio,alto?1.75:2));rd.setSize(W,H,false);cam.aspect=W/H;sujo=true}
let lw=innerWidth;addEventListener('scroll',rola,{passive:true});addEventListener('resize',()=>{if(innerWidth===lw&&innerWidth<861)return;lw=innerWidth;tam();rola()});addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=(e.clientX/innerWidth-.5)*.3;sujo=true}});
function q(t){requestAnimationFrame(q);if(!ve||document.hidden)return;const d=alvo-at;if(Math.abs(d)>.0004)at+=calmo?d:d*.09;else at=alvo;mxa+=(mx-mxa)*.07;
 const k0=Math.min(4,Math.floor(at)),fr=at-k0,vivo=!calmo&&(at<1.6||Math.abs(at-3)<.6||Math.abs(at-4)<.6);if(!sujo&&!vivo&&at===alvo&&Math.abs(mx-mxa)<.001)return;sujo=at!==alvo;
 const a=ES[mapa[k0]],b=ES[mapa[k0+1]],igual=a===b,seg=t/1000;U.uS.value=1-sm((at-1)*1.6);
 const onda=Math.max(0,1-Math.abs(at-3)*2.2),var_=Math.max(0,1-Math.abs(at-4)*2.5);
 for(let i=0;i<N;i++){const w=igual?0:sm(fr*1.7-ord[i]*.7),A=a.p,B=b.p,n=i*6,arc=Math.sin(Math.PI*w)*(k0===4?0:.9);let x=mix(A[n],B[n],w),y=mix(A[n+1],B[n+1],w)+arc,z=mix(A[n+2],B[n+2],w)+arc*(ord[i]-.5),hh=mix(A[n+4],B[n+4],w);
  if(onda>0&&!calmo){const am=1+Math.sin(seg*5+x*1.7)*.22*onda;y=2.6+(y-2.6)*am;hh*=am}
  o.position.set(x,y,z);o.scale.set(mix(A[n+3],B[n+3],w),hh,mix(A[n+5],B[n+5],w));o.updateMatrix();im.setMatrixAt(i,o.matrix);co.copy(a.c[i]).lerp(b.c[i],w);
  if(var_>0&&!calmo){const f=((seg*3.4)%19)-9,g=Math.max(0,1-Math.abs(P[i].x-f)*.9)*var_*.75;co.lerp(cA,g)}im.setColorAt(i,co)}
 im.instanceMatrix.needsUpdate=im.instanceColor.needsUpdate=true;
 fio.material.opacity=.15*(1-sm((at-1)*4));fio.visible=at<1.27;const pr=sm((at-4.35)/.5);fol.visible=pl.visible=pr>.01;fol.material.opacity=pr;pl.material.opacity=pr;bar.forEach(m=>{m.visible=pr>.01;m.material.opacity=1;m.scale.x=Math.max(.001,m.userData.w*pr);m.position.x=7.6+m.userData.w*pr/2});
 ch.material.opacity=.13*(1-pr)*sm((at-1.2)*2);im.castShadow=pr<.6;mat.emissive.setScalar(0);mat.emissive.set(0x000000);
 const c0=CA[k0],c1=CA[k0+1],f=sm(fr),gi=mix(c0[0],c1[0],f)+(at<1.6&&!calmo?Math.sin(seg*.16)*.5*(1-sm((at-.9)/.6)):0)+mxa*(1-pr),al=mix(c0[1],c1[1],f),la=mix(c0[2],c1[2],f),cy=mix(c0[3],c1[3],f),cx=2*pr;
 const hero=1-sm(at*1.4);let rx,ry,rw,rh;if(alto){const cd=bt[Math.round(at)].querySelector('.tx'),h=cd?cd.offsetHeight:0,liv=Math.max(190,innerHeight-h-100);rx=W/2;ry=mix(78+liv/2,innerHeight*.27,hero);rw=W*.94;rh=mix(liv,innerHeight*.4,hero)}else{rx=W*mix(.695,.73,hero);ry=H*mix(.52,.48,hero);rw=W*.54;rh=H*.8}
 const an=mix(.86,.64,pr),px=Math.min(rw,rh/an)/la;const dist=H/px/(2*Math.tan(cam.fov*Math.PI/360));cam.position.set(cx+Math.sin(gi)*Math.cos(al)*dist,cy+Math.sin(al)*dist,Math.cos(gi)*Math.cos(al)*dist);cam.near=Math.max(.5,dist-25);cam.far=dist+60;cam.lookAt(cx,cy,0);if(alto){aly=(aly==null?ry:aly+(ry-aly)*.12);if(Math.abs(aly-ry)>.5)sujo=true;ry=aly}cam.setViewOffset(W,H,W/2-rx,H/2-ry,W,H);cam.updateMatrixWorld();
 for(const l of R){const op=Math.max(0,1-Math.abs(at-l.k)*4);l.e.style.opacity=op;if(op){v.copy(l.p).project(cam);const lx=Math.max(6,Math.min(W-l.e.offsetWidth-6,(v.x+1)/2*W-l.e.offsetWidth/2));l.e.style.transform=`translate(${lx}px,${(1-v.y)/2*H-l.e.offsetHeight/2}px)`}}
 rd.render(sc,cam)}
let aly=null;tam();rola();at=alvo;requestAnimationFrame(q);
})();
