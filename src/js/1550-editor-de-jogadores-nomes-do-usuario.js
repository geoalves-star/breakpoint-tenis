// =============== editor de jogadores (nomes do usuário) ===============
const NKEY='breakpoint_names';let NEDCAT='pro',NEDBACK=false;
const IOC={BRA:'BR',ARG:'AR',ESP:'ES',ITA:'IT',FRA:'FR',USA:'US',SRB:'RS',GER:'DE',GBR:'GB',AUS:'AU',CZE:'CZ',CHI:'CL',JPN:'JP',CAN:'CA',NOR:'NO',DEN:'DK',POR:'PT',COL:'CO',POL:'PL',GRE:'GR',NED:'NL',SUI:'CH',KOR:'KR',MEX:'MX',CRO:'HR',BEL:'BE',SWE:'SE',CHN:'CN',KAZ:'KZ',UKR:'UA',AUT:'AT',HUN:'HU',RUS:'RU',IND:'IN',ROU:'RO',ARM:'AM',BIH:'BA',BUL:'BG',BOL:'BO',BLR:'BY',EST:'EE',EGY:'EG',FIN:'FI',GEO:'GE',HKG:'HK',INA:'ID',LTU:'LT',LAT:'LV',MON:'MC',PER:'PE',PHI:'PH',PAR:'PY',SLO:'SI',SVK:'SK',THA:'TH',TUR:'TR',UZB:'UZ',RSA:'ZA',AND:'AD',BDI:'BI',CIV:'CI',CYP:'CY',DOM:'DO',ECU:'EC',ISR:'IL',JAM:'JM',JOR:'JO',KEN:'KE',LBN:'LB',LIE:'LI',LUX:'LU',MAR:'MA',MAS:'MY',MKD:'MK',MLT:'MT',NMI:'MP',NZL:'NZ',TPE:'TW',TUN:'TN',URU:'UY'};
const nrm=t=>String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
function ctryOf(t){t=String(t||'').trim();if(!t)return null;const u=t.toUpperCase();let i=COUNTRIES.findIndex(c=>c[0]===u);if(i<0&&IOC[u])i=COUNTRIES.findIndex(c=>c[0]===IOC[u]);if(i<0)i=COUNTRIES.findIndex(c=>nrm(c[1])===nrm(t));return i<0?null:i}
function renameP(p,n,c){if(!p)return;n=n?String(n).trim().slice(0,40):p.n;if(c==null||!COUNTRIES[c])c=p.c;if(n===p.n&&c===p.c)return false;if(p.n0==null){p.n0=p.n;p.c0=p.c}if(n)p.n=String(n).slice(0,40);if(c!=null&&COUNTRIES[c])p.c=c;p.ed=1;const id=p.id;S.hist.forEach(h=>{if(h.o===id){h.on=p.n;h.oc=p.c}});if(S.chD&&S.chD[id]!=null&&S.chP&&S.chP[S.chD[id]]){S.chP[S.chD[id]][0]=p.n;S.chP[S.chD[id]][1]=p.c}try{PSC=null}catch(e){}return true}
const nedList=cat=>[...(cat==='pro'?S.pro:S.jr)].sort((a,b)=>(RK[cat][a.id]||1e9)-(RK[cat][b.id]||1e9));
function nedParse(txt){txt=String(txt||'').trim();if(!txt)return null;
 if(txt[0]==='{'){try{const j=JSON.parse(txt);if(j&&(j.pro||j.jr))return{json:j}}catch(e){return{err:'O arquivo não é uma base de nomes válida.'}}}
 const rows=txt.split(/\r?\n/).map(l=>l.replace(/^\s*#?\d+\s*[\.\)\-:–]\s*/,'').trim()).filter(l=>l&&!l.startsWith('//'));
 return{rows:rows.map(l=>{const m=l.split(/\s*[;,\t|]\s*|\s+[-–]\s+(?=[A-Za-zÀ-ú]{2,}\s*$)/);const n=m[0].trim(),c=m.length>1?ctryOf(m[m.length-1]):null;return{n,c}}).filter(r=>r.n.length>=2)}}
function nedApplyRows(cat,rows){const L=nedList(cat);let k=0;rows.forEach((r,i)=>{const p=L[i];if(p&&r&&r.n&&renameP(p,r.n,r.c))k++});return k}
function nedApplyJson(j){let k=0;for(const cat of['pro','jr']){const arr=j[cat]||[];if(!arr.length)continue;const sameW=j.seed&&S.seed&&j.seed===S.seed;if(sameW&&arr.every(x=>x.id!=null)){arr.forEach(x=>{const p=IDX.get(x.id);if(p&&renameP(p,x.n,ctryOf(x.c)))k++})}else k+=nedApplyRows(cat,arr.map(x=>({n:x.n,c:ctryOf(x.c)})))}return k}
function nedImport(){const t=document.getElementById('nimp'),auto=document.getElementById('nauto'),cat=NEDCAT;const r=nedParse(t&&t.value);if(!r){TOAST='Cole uma lista de nomes ou escolha um arquivo.';render();return}if(r.err){TOAST=r.err;render();return}
 const k=r.json?nedApplyJson(r.json):nedApplyRows(cat,r.rows);
 try{if(auto&&auto.checked){const base=r.json?{pro:(r.json.pro||[]).map(x=>({n:x.n,c:x.c})),jr:(r.json.jr||[]).map(x=>({n:x.n,c:x.c}))}:{[cat]:r.rows.map(x=>({n:x.n,c:x.c!=null?COUNTRIES[x.c][0]:null}))};nedSaveBase(base,(r.json&&r.json.circ)||CIRC())}}catch(e){}
 save();INMENU='names';TOAST=`${k} jogador(es) renomeado(s).`;render()}
function nedAutoApply(){try{const b=nedBaseOf(CIRC());if(!b)return;nedApplyJson({pro:b.pro||[],jr:b.jr||[]})}catch(e){}}
function nedAutoOff(){try{const o=nedStore();if(o&&o.v===2){delete o[CIRC()];localStorage.setItem(NKEY,JSON.stringify(o))}else localStorage.removeItem(NKEY)}catch(e){}TOAST=`Base automática ${CIRC()} desligada. Novas carreiras ${CIRC()} usam os nomes do jogo.`;render()}
function nedRestore(){let k=0;for(const p of[...S.pro,...S.jr])if(p.n0!=null){renameP(p,p.n0,p.c0);delete p.n0;delete p.c0;delete p.ed;k++}save();TOAST=k?`${k} nome(s) restaurado(s).`:'Nenhum jogador foi editado.';render()}
function nedExportObj(){const m=cat=>nedList(cat).slice(0,cat==='pro'?300:120).map(p=>({rk:RK[cat][p.id]||null,id:p.id,n:p.n,c:COUNTRIES[p.c][0]}));return{app:'breakpoint-nomes',v:1,circ:CIRC(),seed:S.seed||null,pro:m('pro'),jr:m('jr')}}
function dlText(fn,data,type){if(DLNS){DLNS.save({filename:fn,data}).then(()=>{TOAST='Arquivo salvo.';render()}).catch(()=>{});return}try{const b=new Blob([data],{type}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);TOAST='Arquivo baixado.'}catch(e){TOAST='Não deu para baixar aqui. Use Copiar como texto.'}render()}
function nedExport(){dlText(`breakpoint_nomes_${CIRC()}.json`,JSON.stringify(nedExportObj(),null,1),'application/json')}
function nedCopy(){const t=nedList(NEDCAT).slice(0,NEDCAT==='pro'?300:120).map(p=>`${p.n};${COUNTRIES[p.c][0]}`).join('\n');try{navigator.clipboard.writeText(t).then(()=>{TOAST='Lista copiada. Edite e cole de volta em Importar.';render()},()=>{TOAST='Não deu para copiar aqui.';render()})}catch(e){TOAST='Não deu para copiar aqui.';render()}}
function nedFile(inp){const f=inp.files&&inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{const t=document.getElementById('nimp');if(t)t.value=rd.result};rd.readAsText(f)}
function nedFilter(q){q=nrm(q);document.querySelectorAll('.nedrow').forEach(el=>{el.style.display=!q||el.dataset.k.includes(q)?'':'none'})}
function nedOpen(id){NEDBACK=true;INMENU=false;PCARD=id;render()}
function nedView(){const L=nedList(NEDCAT).slice(0,NEDCAT==='pro'?300:120),ed=[...S.pro,...S.jr].filter(p=>p.n0!=null).length;let auto=nedHasAuto(CIRC());
 return `<div class="modal"><div class="box"><button class="sec" onclick="INMENU=true;render()">← Voltar</button>
 <h3 style="margin:12px 0 4px">Editor de jogadores</h3><p class="small mut" style="margin:0 0 10px">Troque nome e país de qualquer jogador. As mudanças ficam só neste aparelho e nesta carreira.</p>
 <div class="seg"><button class="${NEDCAT==='pro'?'on':''}" onclick="NEDCAT='pro';render()">Profissional</button><button class="${NEDCAT==='jr'?'on':''}" onclick="NEDCAT='jr';render()">Juvenil</button></div>
 <div class="g2" style="margin:8px 0"><button onclick="INMENU='nimp';render()">Importar lista</button><button class="sec" onclick="nedExport()">Exportar base</button></div>
 <div class="g2" style="margin-bottom:8px"><button class="sec" onclick="nedCopy()">Copiar como texto</button><button class="sec" ${ed?'':'disabled'} onclick="nedRestore()">Restaurar originais${ed?` (${ed})`:''}</button></div>
 ${auto?`<div class="small" style="margin:4px 0 8px">Sua base ${CIRC()} é aplicada em toda carreira ${CIRC()} nova.${nedHasAuto(CIRC()==='ATP'?'WTA':'ATP')?' A base '+(CIRC()==='ATP'?'WTA':'ATP')+' também está salva.':''} <button class="ghost" onclick="nedAutoOff()">Desligar</button></div>`:''}
 <input placeholder="Buscar jogador" oninput="nedFilter(this.value)" style="margin-bottom:6px">
 <div>${L.map(p=>`<button class="pend nedrow" data-k="${esc(nrm(p.n+' '+COUNTRIES[p.c][1]))}" onclick="nedOpen(${p.id})"><span><span class="mut" style="display:inline-block;min-width:34px">${RK[NEDCAT][p.id]||'—'}</span>${flag(p.c)} ${esc(p.n)}${p.n0!=null?' <span class="chip t">editado</span>':''}</span><i>›</i></button>`).join('')}</div></div></div>`}
function nedImpView(){return `<div class="modal"><div class="box"><button class="sec" onclick="INMENU='names';render()">← Voltar</button>
 <h3 style="margin:12px 0 4px">Importar nomes · ${NEDCAT==='pro'?'Profissional':'Juvenil'}</h3>
 <p class="small mut" style="margin:0 0 8px">Uma linha por jogador, na ordem do ranking atual: a 1ª linha vira o número 1, a 2ª o número 2, e assim por diante. O país é opcional, depois de ponto e vírgula (sigla como ES, ESP ou o nome do país).</p>
 <pre class="small" style="background:var(--card2);border-radius:10px;padding:10px;margin:0 0 8px;white-space:pre-wrap">Nome Sobrenome;ES\nOutro Nome;ITA\nMais Um Nome;Brasil</pre>
 <label class="opt" style="display:block;cursor:pointer">Escolher arquivo<small>.txt com a lista ou .json exportado pelo editor</small><input type="file" accept=".txt,.json,.csv,text/plain,application/json" style="display:none" onchange="nedFile(this)"></label>
 <textarea id="nimp" style="width:100%;height:170px;background:var(--card);color:var(--txt);border:1px solid var(--line);border-radius:12px;padding:10px"></textarea>
 <label class="small" style="display:flex;gap:8px;align-items:center;margin:10px 0"><input type="checkbox" id="nauto" style="width:auto"> Usar esta base nas próximas carreiras ${CIRC()}</label>
 <button class="full" onclick="nedImport()">Aplicar nomes</button>
 <p class="xs mut" style="margin-top:8px">O Breakpoint Tênis vem só com nomes fictícios e não distribui nomes de atletas reais. O que você importar é responsabilidade sua e fica apenas neste aparelho.</p></div></div>`}

function pcardView(){
 const p=IDX.get(PCARD);if(!p)return'';const cat=S.pro.some(x=>x.id===p.id)?'pro':'jr',[w,l]=h2h(p.id),isRv=p.id===S.rival;
 const last=S.hist.filter(h=>h.o===p.id).slice(0,5);
 return `<div class="pcard" onclick="if(event.target===this)closeP()"><div class="box" style="background:var(--app);border:1px solid var(--line);border-radius:22px 22px 0 0;max-width:460px;width:100%;padding:18px;max-height:88vh;overflow:auto">
 <div class="row">${av(p.n,p.c,'lg'+(isRv?' rv':''),pAv(p))}<div style="flex:1"><div class="mk">${isRv?'⚔️ Seu rival':cat==='pro'?'Profissional':'Juvenil'}</div><div class="big">${esc(p.n)}</div><div class="small mut">${flag(p.c)} ${COUNTRIES[p.c][1]} · ${ageOf(p)} anos${p.hand==='canhoto'?' · '+L3('canhoto','left-handed','zurdo'):''}</div></div></div>
 <div class="g3" style="margin:14px 0"><div class="pill"><b>${RK[cat][p.id]?'#'+RK[cat][p.id]:'—'}</b><span>${cat==='pro'?CIRC():'Juvenil'}</span></div><div class="pill"><b>${Math.round(p.r)}</b><span>Nível</span></div><div class="pill"><b>${w}-${l}</b><span>Contra você</span></div>
 <div class="pill"><b style="font-size:13px">${oppStyle(p)}</b><span>Estilo</span></div><div class="pill"><b style="font-size:13px">${SURF[['hard','clay','grass'][p.fs]]}</b><span>Piso favorito</span></div><div class="pill"><b>${fmt(PTS[cat][p.id]||0)}</b><span>Pontos</span></div></div>
 ${p.co&&COI.get(p.co)?`<div class="small" style="margin:-4px 0 6px">🧑‍🏫 Treinador: ${flag(COI.get(p.co).c)} ${esc(COI.get(p.co).n)} <span class="stars">${'★'.repeat(COI.get(p.co).q)}</span></div>`:'<div class="small mut" style="margin:-4px 0 6px">🧑‍🏫 Sem treinador</div>'}
 ${aiAttrCard(p)}
 <div class="small" style="margin:10px 0 10px">Fase da carreira: <b class="${phase((S.w-p.born)/52,p.pk||28)[1]}">${phase((S.w-p.born)/52,p.pk||28)[0]}</b></div>
 ${last.length?`<div class="sec-t">Últimos confrontos</div>${last.map(h=>`<div class="hist"><div class="wl ${h.win?'w':'l'}">${h.win?'V':'D'}</div><div style="flex:1" class="xs">${h.e} · ${h.rd}</div><b class="small">${h.s}</b></div>`).join('')}`:''}
 <button class="sec full" style="margin-top:10px" onclick="PCMP=!PCMP;render()">⚖️ ${PCMP?'Esconder comparação':'Comparar comigo'}</button>${PCMP?cmpHTML(p):''}
 <div class="sec-t" style="margin-top:12px">Editar jogador</div>
 <div class="form" style="margin:6px 0 10px"><input id="pN" value="${esc(p.n)}" maxlength="40"><select id="pC">${COUNTRIES.map((c,i)=>`<option value="${i}" ${i===p.c?'selected':''}>${isoFlag(c[0])} ${c[1]}</option>`).join('')}</select></div>
 <div class="g2"><button onclick="saveP(${p.id})">Salvar</button><button class="sec" onclick="closeP()">Fechar</button></div></div></div>`;
}

