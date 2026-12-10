// =============== desafio entre amigos ===============
const CH_ALPHA='23456789ABCDEFGHJKMNPQRSTUVWXYZ';
function chNewCode(){let c='';for(let i=0;i<6;i++)c+=CH_ALPHA[Math.floor(Math.random()*CH_ALPHA.length)];return c}
function chBuild(code){code=String(code||'').toUpperCase().replace(/[^0-9A-Z]/g,'').slice(0,6);if(code.length<4)return null;const old=RNG;RNG=seeded(seedHash('DESAFIO'+code));try{
 const surf=pick(['hard','hard','clay','grass']),evn=pick(['Copa dos Amigos','Desafio Breakpoint','Taça da Rivalidade','Open dos Desafiantes']),city=pick([['Florianópolis','BR'],['Valência','ES'],['Monte Carlo','MC'],['Miami','US'],['Melbourne','AU'],['Londres','GB'],['Buenos Aires','AR'],['Tóquio','JP']]);
 const field=[];for(let i=0;i<15;i++){const c=ri(0,34);field.push({n:genName(c,CIRC()==='WTA'),c,d:0,b:ri(-3,3)})}
 // caminho: R16, QF, SF, F
 const path=[R()*4-6,R()*4-3,R()*3,R()*3+2.5];return{code,surf,name:evn,city:city[0],iso:city[1],field,path,round:0,res:[],over:false,tac:S.me.tac||'equil',base:null}}finally{RNG=old}}
function chStart(code){const c=chBuild(code||chNewCode());if(!c){TOAST='Código inválido. Use 4 a 6 letras ou números.';render();return}c.base=Math.round(ovr());S.chal=c;INMENU='chal';save();render()}
function chOpp(c){const i=c.round,p=c.field[[0,8,12,14][i]];return{...p,r:Math.round((c.base+c.path[i])*10)/10}}
const CHR=['Oitavas','Quartas','Semifinal','Final'];
function chPlay(){const c=S.chal;if(!c||c.over)return;const o=chOpp(c),ev={iso:c.iso,city:c.city,surf:c.surf,key:'DESAFIO',tier:'A250',name:c.name};const ce=CUR_EV;CUR_EV=ev;
 try{const A=eff('me',c.surf,c.tac,null),f=.8,B={sv:o.r+o.b+f,rt:o.r-o.b+f,me:o.r,v:2,fi:o.r*.85+7};const res=simMatch(A,B,false,false);c.res.push({o:o.n,oc:o.c,or:o.r,win:res.win,s:scoreStr(res.sets),tac:c.tac});if(res.win){c.round++;if(c.round>=4){c.over=true;c.champ=true}}else c.over=true}finally{CUR_EV=ce}
 save();render()}
function chStage(c){return c.champ?'Campeão':c.over?(['nas oitavas','nas quartas','na semifinal','na final'][c.round]):(CHR[c.round])}
function chShareText(c){return `🎾 Desafio Breakpoint Tênis ${c.code}: ${c.champ?'fui campeão':'caí '+chStage(c)} (${c.res.map(r=>(r.win?'V ':'D ')+r.s).join(' · ')}). Consegue fazer melhor? No Breakpoint Tênis, abra ☰ → Desafio entre amigos e digite ${c.code}.`}
function chShare(){const c=S.chal;if(!c)return;const t=chShareText(c);try{if(navigator.share){navigator.share({text:t}).catch(()=>{});return}}catch(e){}try{navigator.clipboard.writeText(t).then(()=>{TOAST='Resultado copiado. Cole para o seu amigo.';render()},()=>{TOAST=t;render()})}catch(e){TOAST=t;render()}}
function chView(){const c=S.chal;const back=`<button class="sec" onclick="INMENU=true;render()">← Voltar</button>`;
 if(!c)return `<div class="modal"><div class="box">${back}<h3 style="margin:12px 0 4px">🤝 Desafio entre amigos</h3><p class="small mut" style="margin:0 0 12px">Uma chave de 16 jogadores gerada por um código. Quem digitar o mesmo código enfrenta os mesmos adversários, no mesmo piso, com força proporcional ao nível de cada um. Vale só pela resenha: não mexe no seu ranking, energia ou estatísticas.</p>
  <button class="full big" onclick="chStart()">Criar desafio novo</button><div class="sec-t" style="margin-top:14px">Recebeu um código?</div><div class="row" style="gap:8px"><input id="chcode" placeholder="Ex.: K7Q2PX" maxlength="6" style="flex:1;text-transform:uppercase"><button onclick="chStart(document.getElementById('chcode').value)">Aceitar</button></div></div></div>`;
 const o=c.over?null:chOpp(c);
 return `<div class="modal"><div class="box">${back}<div class="mk" style="margin-top:12px">Código ${c.code} · ${SURF[c.surf]} · ${c.city}</div><h3 style="margin:4px 0 8px">${c.name}</h3>
 <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">${CHR.map((n,i)=>`<span class="chip ${i<c.round||c.champ?'s-grass':i===c.round&&!c.over?'t':''}" style="${i===c.round&&!c.over?'outline:1px solid var(--acc)':''}">${n}</span>`).join('')}</div>
 ${c.res.map(r=>`<div class="small" style="padding:6px 0;border-bottom:1px solid var(--line)"><b class="${r.win?'win':'loss'}">${r.win?'V':'D'}</b> ${flag(r.oc)} ${esc(r.o)} <span class="mut">(nível ${Math.round(r.or)})</span> · ${r.s}</div>`).join('')}
 ${o?`<div class="card" style="margin-top:10px"><div class="mk">${CHR[c.round]}</div><div class="row" style="margin:6px 0"><b style="flex:1">${flag(o.c)} ${esc(o.n)}</b><span class="small mut">nível ${Math.round(o.r)} · ${o.b>=2?'sacador':o.b<=-2?'devolvedor':'completo'}</span></div>
  <div class="chips">${Object.entries(TAC).map(([k,t])=>`<button class="${c.tac===k?'on':''}" onclick="S.chal.tac='${k}';render()">${t.n}</button>`).join('')}</div><div class="xs mut" style="margin-bottom:8px">${TAC[c.tac].d}</div><button class="full" onclick="chPlay()">Jogar ${CHR[c.round].toLowerCase()}</button></div>`
 :`<div class="card dec" style="margin-top:10px"><div class="mk">Resultado</div><h2 class="dect">${c.champ?'🏆 Campeão do desafio!':'Você caiu '+chStage(c)}</h2><p class="small">Mande o código <b>${c.code}</b> para um amigo e veja quem vai mais longe.</p><div class="g2"><button onclick="chShare()">Compartilhar</button><button class="sec" onclick="S.chal=null;render()">Novo desafio</button></div></div>`}
 </div></div>`}
