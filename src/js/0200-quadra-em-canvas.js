// =============== quadra em canvas ===============
let CRT=null,CRTRAF=0,CRTID=0;
const CRK={D:26,F:1.157,K:13.95,hz:-.188,AR:.95};
const crR=(a,b)=>a+Math.random()*(b-a),crSm=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
function crBuild(I,r){const BL=11.885,sA=r.sA,side=(I.ptn=(I.ptn||0)+1)%2?1:-1,dir=h=>h==='me'?1:-1;
 // hitters: 'me' hits toward +y, 'op' toward -y
 const srv=sA?'me':'op',rcv=sA?'op':'me',oth=h=>h==='me'?'op':'me';
 let n=r.raw==='ace'||r.raw==='df'?1:r.rl==='curta'?2:r.rl==='rede'?2:r.rl==='base'?(4+Math.floor(Math.random()*3)):(2+Math.floor(Math.random()*3));
 const winH=r.aw?'me':'op',loseH=oth(winH),err=r.raw==='ue'||r.raw==='df',lastH=err?loseH:winH;
 // number of shots k with correct last hitter (shot 0 = server)
 let k=n;if(((k-1)%2===0?srv:rcv)!==lastH)k++;if(r.raw==='ace'||r.raw==='df')k=1;
 const shots=[];let c={x:side*crR(.4,1),y:(sA?-1:1)*(BL+.25),z:2.7};let h=srv;
 for(let i=0;i<k;i++){const d=dir(h),last=i===k-1,serve=i===0;let b,arc;
  if(serve){b={x:-side*(r.raw==='ace'?(Math.random()<.5?crR(.15,.9):crR(3.3,4)):crR(.8,3.6)),y:d*crR(3.2,6.1)};arc=.25}
  else{b={x:crR(-3.6,3.6),y:d*crR(5,10.6)};arc=crR(1,1.6);if(last&&!err&&r.rl==='curta'){b.y=d*crR(.9,2.6);arc=.9}if(last&&!err&&r.rl==='lob'){b.y=d*crR(9.5,11.2);arc=5.2}if(last&&!err&&r.rl==='para'){b.x=Math.sign(c.x||1)*crR(3.4,4)}}
  let out=null;
  if(last&&err){const m=Math.random();if(r.raw==='df'||m<.4){out={x:b.x*.6,y:d*.05,z:crR(.35,.8),net:1};b=null}else if(m<.7){b={x:b.x,y:d*crR(12.3,13.4)}}else{b={x:Math.sign(b.x||1)*crR(4.4,5.3),y:b.y}}}
  const s={h,c,b,arc,out,serve};shots.push(s);
  if(b&&!last){// next contact on the other side
   const nx=clamp(b.x*1.15+crR(-.6,.6),-5,5),ny=d*(r.rl==='rede'&&i===k-2&&oth(h)===winH?crR(2.2,3.4):crR(BL-.3,BL+1.6));c={x:nx,y:ny,z:crR(.7,1.1)};}
  h=oth(h)}
 // end of ball after last shot
 const L=shots[shots.length-1],ld=dir(L.h);let end;
 if(L.out)end={x:L.out.x,y:-ld*.6,z:0};else end={x:clamp(L.b.x*1.25,-7,7),y:ld*(BL+(err?3.5:4.5)),z:err?.2:.5};
 // timeline
 const T=Math.min(1.3,.35+n*.22)*1000,seg=[];let tot=0;
 shots.forEach((s,i)=>{const a=s.c,b1=s.b||s.out;const d1=Math.hypot(b1.x-a.x,b1.y-a.y);seg.push({a:{...a},b:{x:b1.x,y:b1.y,z:s.b?0:b1.z},h:s.arc,len:d1*(s.serve?.75:1),bounce:!!s.b,hit:s.h});tot+=seg[seg.length-1].len;
  const nb=i<shots.length-1?shots[i+1].c:end;const d2=Math.hypot(nb.x-b1.x,nb.y-b1.y);seg.push({a:{x:b1.x,y:b1.y,z:s.b?0:b1.z},b:{...nb,z:nb.z||0},h:s.b?.9:0,len:d2*(s.b?1:.5),post:1});tot+=seg[seg.length-1].len});
 let acc=0;for(const g of seg){g.t0=acc/tot*T;acc+=g.len;g.t1=acc/tot*T}
 // players keyframes
 const kf={me:[],op:[]};const home=h=>({x:0,y:-dir(h)*(BL+.8)});
 const st=h=>h===srv?{x:shots[0].c.x+(h==='me'?.35:-.35),y:shots[0].c.y-dir(h)*.2}:{x:-side*2.9,y:-dir(h)*(BL+.9)};
 kf.me.push({t:0,...st('me')});kf.op.push({t:0,...st('op')});
 seg.forEach((g,i)=>{if(g.post)return;const pl=g.hit;const px={x:g.a.x+(pl==='me'?.55:-.55),y:g.a.y-dir(pl)*.25};if(i>0)kf[pl].push({t:g.t0,...px,sw:1});else kf[pl][0].sw=1;
  const rec={x:g.a.x*.35,y:Math.abs(g.a.y)<6?g.a.y:-dir(pl)*(BL+.7)};kf[pl].push({t:Math.min(T,g.t0+(g.t1-g.t0)*1.6),...rec})});
 // loser lunges at the end
 if(!err&&L.b){const pl=oth(L.h);const tl=seg[seg.length-1];kf[pl].push({t:T,x:clamp(L.b.x*.8,-6,6),y:clamp(ld*Math.min(Math.abs(L.b.y)+.6,BL+1.2),-13.5,13.5)})}
 for(const p of['me','op'])kf[p].sort((a,b)=>a.t-b.t);
 return{id:r,t0:performance.now(),T,seg,kf,side,marks:[],surf:I.ev.surf,big:/POINT/.test(r.key||'')||['brk','set','match','ace'].includes(r.ev),aw:r.aw}}
function crPos(kf,t){if(t<=kf[0].t)return kf[0];for(let i=1;i<kf.length;i++){if(t<=kf[i].t){const a=kf[i-1],b=kf[i],u=crSm((t-a.t)/Math.max(1,b.t-a.t));return{x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u}}}return kf[kf.length-1]}
function crSwing(kf,t){let m=9;for(const k of kf)if(k.sw)m=Math.min(m,Math.abs(t-k.t)/140);return m<1?1-m:0}
function crBall(C,t){for(const g of C.seg){if(t<=g.t1){const u=Math.max(0,(t-g.t0)/Math.max(1,g.t1-g.t0));return{x:g.a.x+(g.b.x-g.a.x)*u,y:g.a.y+(g.b.y-g.a.y)*u,z:Math.max(0,g.a.z+(g.b.z-g.a.z)*u+g.h*4*u*(1-u)),g}}}const g=C.seg[C.seg.length-1];return{...g.b,g,done:1}}
const CRPAL={hard:['#2d5986','#3a6ea6','#ffffff'],clay:['#a9573a','#c26a43','#fff7ef'],grass:['#477f40','#56934c','#ffffff']};
function courtDraw(cv,now,I0){const I=I0||IM;if(!I)return false;const dpr=Math.min(2,window.devicePixelRatio||1),W=cv.clientWidth||300,H=Math.round(W*CRK.AR);if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.height=H+'px'}
 const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);const F=CRK.F*W,K=CRK.K*H,hz=CRK.hz*H,camH=K/F;
 const P=(px,py,pz=0)=>{const d=py+CRK.D;return[W/2+px*F/d,hz+(camH-pz)*F/d,F/d]};
 const sf=I.ev.surf,pal=CRPAL[sf]||CRPAL.hard,cl=climateOf(I.ev,S.w),night=bcNight(I.ev,I.stage,cl,I.opp);
 const r=I.ball;let C=null;if(r&&I.anim){if(I0){if(!I0._C)I0._C=crBuild(I0,r);C=I0._C}else{if(!CRT||CRT.id!==r)CRT=crBuild(I,r);C=CRT}}
 const t=C?(OPTS.eco?C.T:Math.min(C.T,now-C.t0)):0;
 // background
 x.fillStyle=shade(pal[0],-.28);x.fillRect(0,0,W,H);
 const poly=(pts,fill)=>{x.beginPath();pts.forEach((p,i)=>{const q=P(p[0],p[1],p[2]||0);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.closePath();x.fillStyle=fill;x.fill()};
 poly([[-9.5,-17],[9.5,-17],[9.5,19],[-9.5,19]],pal[0]);
 // back wall
 const wl=P(-30,19),wr=P(30,19,0);x.fillStyle=shade(pal[0],-.38);x.fillRect(0,0,W,wl[1]);
 x.fillStyle='#ffffff10';x.fillRect(0,wl[1]-4,W,1.5);
 const BL=11.885,DW=5.485,SW=4.115,SV=6.4;
 poly([[-DW,-BL],[DW,-BL],[DW,BL],[-DW,BL]],pal[1]);
 if(sf==='grass'){for(let i=0;i<12;i++){if(i%2)continue;const y0=-BL+i*BL*2/12,y1=y0+BL*2/12;poly([[-DW,y0],[DW,y0],[DW,y1],[-DW,y1]],'#ffffff0d')}}
 // lines
 const ln=(a,b,c,d)=>{const p=P(a,b),q=P(c,d);x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.lineWidth=Math.max(1,.07*(p[2]+q[2])/2);x.strokeStyle=pal[2];x.globalAlpha=.92;x.stroke();x.globalAlpha=1};
 ln(-DW,-BL,DW,-BL);ln(-DW,BL,DW,BL);ln(-DW,-BL,-DW,BL);ln(DW,-BL,DW,BL);ln(-SW,-BL,-SW,BL);ln(SW,-BL,SW,BL);ln(-SW,-SV,SW,-SV);ln(-SW,SV,SW,SV);ln(0,-SV,0,SV);ln(0,-BL,0,-BL+.25);ln(0,BL,0,BL-.25);
 // marks
 if(C){C.seg.forEach(g=>{if(g.bounce&&t>=g.t1){const age=t-g.t1,p=P(g.b.x,g.b.y);const a=sf==='clay'?.55:Math.max(0,.7-age/700);if(a>0){x.beginPath();x.ellipse(p[0],p[1],Math.max(2,.16*p[2]),Math.max(1,.07*p[2]),0,0,7);x.fillStyle=sf==='clay'?'#6e2f17':'#ffffff';x.globalAlpha=a;x.fill();x.globalAlpha=1}}})}
 // entities
 const me=S.me,mc=myAv(),pp=IDX.get(I.opp),oc=pAv(pp),col=c=>({sk:SKIN[c.sk]||SKIN[1],hc:HAIRC[c.hc]||HAIRC[0],sh:SHIRT[c.sh]||SHIRT[0],f:c.g==='f'});
 const ME=col(mc),OP=col(oc);let pm,po,swm=0,swo=0;
 if(C){pm=crPos(C.kf.me,t);po=crPos(C.kf.op,t);swm=crSwing(C.kf.me,t);swo=crSwing(C.kf.op,t)}
 else{const sd=((I.ptn||0)+1)%2?1:-1,sA=eSrv(I.E);pm=sA?{x:sd*.9+.35,y:-BL-.45}:{x:-sd*2.9,y:-BL-.9};po=sA?{x:-sd*2.9,y:BL+.9}:{x:sd*.9-.35,y:BL+.45}}
 const ball=C?crBall(C,t):null;
 const fig=(p,c,near,sw)=>{const g=P(p.x,p.y),s=g[2]*(near?1.15:1.45),Z=near?1.15:1.45,P2=(a,b,z)=>{const q=P(a,b,0);return[g[0]+(q[0]-g[0])*Z,q[1]-(q[1]-P(a,b,z)[1])*Z]};x.beginPath();x.ellipse(g[0],g[1],.42*s,.14*s,0,0,7);x.fillStyle='#0000002e';x.fill();
  const lw=Math.max(1.4,.16*s);x.lineCap='round';const leg=(dx)=>{const a=P2(p.x+dx,p.y,0),b=P2(p.x+dx*.6,p.y,.85);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.strokeStyle='#f3f1ea';x.lineWidth=lw;x.stroke()};leg(-.14);leg(.14);
  const hipL=P2(p.x-.22,p.y,.8),shR=P2(p.x+.24,p.y,1.48),sh=P2(p.x,p.y,1.48);x.fillStyle=c.sh;x.beginPath();if(x.roundRect)x.roundRect(hipL[0],shR[1],shR[0]-hipL[0],hipL[1]-shR[1],.12*s);else x.rect(hipL[0],shR[1],shR[0]-hipL[0],hipL[1]-shR[1]);x.fill();
  const hd=P2(p.x,p.y,1.66);x.beginPath();x.arc(hd[0],hd[1],Math.max(2.2,.15*s),0,7);x.fillStyle=near?c.hc:c.sk;x.fill();if(!near){x.beginPath();x.arc(hd[0],hd[1]-.03*s,Math.max(2.2,.15*s),Math.PI,0);x.fillStyle=c.hc;x.fill()}
  // racket arm
  const ang=(near?-1:1)*(-.9+sw*2.2),hand=P2(p.x+.28,p.y,1.2),L=.62*s;const rx=hand[0]+Math.cos(ang)*L,ry=hand[1]-Math.sin(Math.abs(ang)+.4)*L*.6;
  x.beginPath();x.moveTo(sh[0]+.2*s,sh[1]+.05*s);x.lineTo(hand[0],hand[1]);x.strokeStyle=c.sk;x.lineWidth=lw*.9;x.stroke();
  x.beginPath();x.moveTo(hand[0],hand[1]);x.lineTo(rx,ry);x.strokeStyle='#222';x.lineWidth=Math.max(1,lw*.45);x.stroke();
  x.beginPath();x.ellipse(rx+(rx-hand[0])*.25,ry+(ry-hand[1])*.25,.13*s,.18*s,ang,0,7);x.strokeStyle='#2b2b2b';x.lineWidth=Math.max(1,lw*.4);x.stroke()};
 const drawBall=b=>{if(!b)return;const g=P(b.x,b.y,0),q=P(b.x,b.y,b.z),rad=Math.max(2.6,.11*q[2]);x.beginPath();x.ellipse(g[0],g[1],rad*1.1,rad*.45,0,0,7);x.fillStyle=`rgba(0,0,0,${Math.max(.08,.3-b.z*.05)})`;x.fill();
  if(C&&!OPTS.eco){x.beginPath();for(let i=6;i>=0;i--){const bb=crBall(C,Math.max(0,t-i*22)),pp2=P(bb.x,bb.y,bb.z);i===6?x.moveTo(pp2[0],pp2[1]):x.lineTo(pp2[0],pp2[1])}x.strokeStyle='#e6ff5a55';x.lineWidth=rad*.9;x.stroke()}
  x.beginPath();x.arc(q[0],q[1],rad,0,7);x.fillStyle='#dcf53c';x.fill();x.lineWidth=1;x.strokeStyle='#8ca51e';x.stroke()};
 const net=()=>{const a=P(-6.4,0,0),b=P(6.4,0,0),c=P(6.4,0,1.07),d=P(0,0,.914),e=P(-6.4,0,1.07);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(c[0],c[1]);x.lineTo(d[0],d[1]);x.lineTo(e[0],e[1]);x.closePath();x.fillStyle='#1a1a1a73';x.fill();
  x.save();x.clip();x.strokeStyle='#ffffff1c';x.lineWidth=1;for(let i=-64;i<=64;i+=2){const p=P(i/10,0,0),q=P(i/10,0,1.1);x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}x.restore();
  x.beginPath();x.moveTo(e[0],e[1]);x.lineTo(d[0],d[1]);x.lineTo(c[0],c[1]);x.strokeStyle='#f4f4f0';x.lineWidth=Math.max(1.5,.06*d[2]);x.stroke();
  for(const q of[[a,e],[b,c]]){x.beginPath();x.moveTo(q[0][0],q[0][1]);x.lineTo(q[1][0],q[1][1]);x.strokeStyle='#3a3a3a';x.lineWidth=2;x.stroke()}};
 const farBall=ball&&ball.y>0,staticBall=!C;
 fig(po,OP,false,swo);if(farBall)drawBall(ball);if(staticBall&&!eSrv(I.E))drawBall({x:po.x+.3,y:po.y,z:1.1});
 net();
 if(ball&&!farBall)drawBall(ball);if(staticBall&&eSrv(I.E))drawBall({x:pm.x+.3,y:pm.y,z:1.1});
 fig(pm,ME,true,swm);
 if(!I0&&!C&&CTGT&&!I.anim){try{drawTargets(x,P)}catch(e){}}
 // overlays
 if(cl==='indoor'||I.covered){x.fillStyle='#00000014';x.fillRect(0,0,W,H)}
 if(night){x.fillStyle='#00001a38';x.fillRect(0,0,W,H)}
 if(I.rainP){x.fillStyle='#0a1a3355';x.fillRect(0,0,W,H);x.strokeStyle='#cfe9ffb0';x.lineWidth=1.2;for(let i=0;i<70;i++){const sp=.5+(i%5)*.12,yy=((now/1000/sp+i*.137)%1)*(H+20)-10,xx=(i*53)%W;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx-3,yy+10);x.stroke()}}
 if(C&&t>=C.T&&C.big){const a=Math.max(0,1-(now-C.t0-C.T)/500);if(a>0){x.fillStyle=C.aw?`rgba(93,202,165,${.22*a})`:`rgba(226,75,74,${.18*a})`;x.fillRect(0,0,W,H)}}
 return !!(I.rainP||(C&&now-C.t0<C.T+600))}
function courtTick(now){CRTRAF=0;const cv=document.getElementById('courtc');if(!cv||!IM)return;if(!cv.onclick)cv.onclick=courtTap;let more=false;try{more=courtDraw(cv,now||performance.now())}catch(e){console.error(e)}if(more)CRTRAF=requestAnimationFrame(courtTick)}
function courtMount(){if(!IM)return;if(CRTRAF)cancelAnimationFrame(CRTRAF);CRTRAF=requestAnimationFrame(courtTick)}

function courtView(){CTGT=null;const I=IM,E=I.E,p=IDX.get(I.opp),m=S.me,sA=eSrv(E),key=eKey(E),c=myCoach(),best=imBest();const[pa,pb]=ptS(E.a,E.b,E.tb);setChk(I);
 const cell=(v,w)=>`<td class="${w?'sw':''}">${v}</td>`;
 const row=isMe=>`<tr><td class="nm">${isMe?av(m.name,m.c,'xs',myAv()):av(p.n,p.c,'xs',pAv(p))}<span>${esc(isMe?m.name.split(' ')[0]:p.n.split(' ').slice(-1)[0])}</span>${sA===isMe?'<b class="ball">🎾</b>':''}</td>${E.sets.map(x=>cell(isMe?x[0]:x[1],isMe?x[0]>x[1]:x[1]>x[0])).join('')}${cell(isMe?E.ga:E.gb,false)}<td class="pt">${isMe?pa:pb}</td></tr>`;
 const hasC=c&&c.q>=3,cn=c?esc(c.n.split(' ')[0]):'';
 let panel='';
 if(I.toss==='win'){panel=`<div class="card" style="margin-top:8px;border-color:var(--acc)"><b>🪙 Você ganhou o cara ou coroa!</b><div class="g2" style="margin-top:8px"><button onclick="tossChoose('sacar')">🎾 Sacar primeiro</button><button class="sec" onclick="tossChoose('receber')">🔙 Receber</button></div></div>`}
 else if(I.sig&&!I.anim){panel=`<div class="card" style="margin-top:8px;border-color:var(--acc)"><b>🧑‍🏫 Sinal da arquibancada</b><div class="small">${esc(myCoach()?myCoach().n.split(' ')[0]:'O treinador')} faz um gesto: quer que você passe a ${I.sig.t}.</div><div class="g2" style="margin-top:8px"><button onclick="sigAns(true)">👍 Seguir</button><button class="sec" onclick="sigAns(false)">🙅 Ignorar</button></div></div>`}
 else if(I.cramp===1){panel=`<div class="card" style="margin-top:8px;border-color:var(--bad)"><b>😖 Cãibra!</b><div class="small mut">Seu corpo está no limite. Seguir jogando derruba seu rendimento até o fim da partida.</div><div class="g2" style="margin-top:8px"><button onclick="crampAns('go')">💪 Seguir com dor</button><button class="sec" onclick="crampAns('ret')">🏳️ Abandonar</button></div></div>`}
 else if(I.rainP){panel=`<div class="card" style="margin-top:8px;border-color:#39c0ff"><b>${I.rainNext?'🌧️ Temporal: partida suspensa até amanhã':'🌧️ Jogo interrompido pela chuva'}</b><div class="small mut">Você recupera um pouco de energia no vestiário, mas o embalo do jogo zera para os dois lados.</div><button class="full" style="margin-top:8px" onclick="rainGo()">☀️ Voltar para a quadra</button></div>`}
 else if(I.brk){const tb=hasC?tacBest():null;panel=`<div class="sec-t" style="margin-top:8px">🪑 Intervalo de set · escolha a tática${tb?` · 🧑‍🏫 ${cn} indica uma`:''}</div><div class="choices">${SETTAC.map(([k,l,d])=>`<button class="opt cho ${tb===k?'hint':''}" onclick="setTac('${k}')">${l}${tb===k?' 🧑‍🏫':''}<small>${d}</small></button>`).join('')}</div>`}
 else if(I.chal&&!I.anim){panel=`<div class="card" style="margin-top:8px;border-color:var(--acc)"><b>🦅 ${esc(I.chal.txt)}</b><div class="small mut">Desafios restantes neste set: ${I.ch.n}</div><div class="g2" style="margin-top:8px"><button ${I.ch.n?'':'disabled'} onclick="imChallenge(true)">🦅 Pedir desafio</button><button class="sec" onclick="imChallenge(false)">Seguir o jogo</button></div></div>`}
 else if(I.pend){const rb=hasC?rallyBest():null;if(!I.anim)CTGT={kind:'ral',hint:rb};panel=`<div class="sec-t" style="margin-top:8px">🔁 No rali, qual jogada?${rb?` · 🧑‍🏫 ${cn} indica uma`:''}</div><div class="choices">${RALO.concat(SPEC.filter(x=>x[0]!=='sbx'&&(S.me.shots||{})[x[0]]).map(x=>[x[0],'🪄 '+x[1],x[2]])).map(([k,l,d])=>`<button class="opt cho ${rb===k?'hint':''}" onclick="imRally('${k}')">${l}${rb===k?' 🧑‍🏫':''}<small>${d}</small></button>`).join('')}</div><button class="sec full" style="margin-top:6px" onclick="IM.pend=null;render()">← Trocar ${I.pend.sA?'o saque':'a devolução'}</button>`}
 else{const sh=S.me.shots||{},opts=sA?SRVO.concat(sh.sbx?[['sbx','🪄 Saque por baixo','Surpresa: só funciona uma vez por set']]:[]):RETO,hint=hasC?best:((STF().ana||0)?(sA?I.weak:anaRet(I.opp)):null);if(!I.anim)CTGT={kind:sA?'srv':'ret',hint,opts:opts.map(o=>o[0])};panel=`<div class="sec-t" style="margin-top:8px">${sA?'🎾 Seu saque':'🔙 Sua devolução'}${hint?` · 🧑‍🏫 ${cn} indica uma opção`:I.learned&&sA?' · 🔎 você já leu o ponto fraco':''}</div>
 <div class="choices">${opts.map(([k,l,d])=>`<button class="opt cho ${hint===k?'hint':''}" ${I.anim?'disabled':''} onclick="imChoose('${k}')">${l}${hint===k?' 🧑‍🏫':''}<small>${d}</small></button>`).join('')}</div>`}
 const mo=E.run||0,conf=Math.round(m.conf??50);
 return `<div class="liveov courtov">${S.tips&&S.tips.court?'':`<div style="margin-bottom:8px">${tip('court')}</div>`}<div class="lvtop"><span class="row" style="gap:8px">${emb(I.ev,30)}<span class="mk">${esc(I.ev.name)} · ${esc(I.stage)}${bcCourtTag(I.ev,I.stage,I.opp)}</span></span><span class="live-dot">${I.rainP?'🌧️ PARALISADO':({quente:'☀️ ',frio:'❄️ ',indoor:'🏟️ ',altitude:'⛰️ '}[climateOf(I.ev,S.w)]||'')+(I.covered?'🏟️ ':'')+'● EM QUADRA'}</span></div>
 <table class="board">${row(true)}${row(false)}</table>
 <div class="keyline ${key&&/CONTRA/.test(key)?'bad':key?'good':''}">${I.rainP?'CHUVA':I.brk?'INTERVALO DE SET':key||(sA?'VOCÊ SACA':'VOCÊ DEVOLVE')}</div>
 <div class="momo"><span>🔥 Confiança ${conf}</span><div class="mbar"><i style="left:${50+clamp(mo,-5,5)*9}%"></i></div><span>${mo>=3?'Embalado':mo<=-3?'Pressionado':'Equilibrado'}</span></div>
 <canvas id="courtc" class="courtc" role="img" aria-label="Quadra"></canvas>
 <div class="lastpt ${I.last?(I.last.aw?'w':'l'):''}" style="margin-top:8px">${I.last?esc(I.last.txt):'A partida vai começar. Escolha sua jogada.'}</div>
 <div class="feed small" style="min-height:0;margin:8px 0">${I.feed.slice(I.last?1:0,4).map((x,i)=>`<div style="opacity:${1-i*.2}">${esc(x)}</div>`).join('')}</div>
 ${I.stats?liveStats():''}${panel}
 <button class="ghost" style="width:100%;margin-top:6px" onclick="IM.stats=!IM.stats;render()">📊 ${I.stats?'Esconder':'Ver'} estatísticas ao vivo</button>
 <div class="g3" style="margin-top:6px">${I.mode==='all'?`<button class="sec" ${I.brk||I.chal||I.rainP||I.cramp===1?'disabled':''} onclick="imSimKey()">⏩ Até o decisivo</button>`:`<button class="sec" onclick="IM.mode='all';render()">🎯 Todos os pontos</button>`}<button class="sec" ${I.med?'disabled':''} onclick="imMedical()">🩺 Médico</button><button class="sec" onclick="imSimAll()">⏭️ Simular</button></div></div>`}

