// =============== menu dentro do jogo: atalhos e seções que abrem e fecham ===============
let BCMS=null;
const BCMSEC=[['visual','Visual e idioma',['Tema de cores','Idioma','Tamanho do texto','Modo econômico']],
 ['partida','Partida e som',['Narração','Vibração','Replay','Lances','Jogar as duplas','Intervalos','Trilha sonora','Volume da música','Música baixinha','Volume dos sons']],
 ['carreira','Carreira e jogadores',['Sem polêmicas','Pular entrevistas','Editor de jogadores','Imagens dos torneios']],
 ['backup','Backup e amigos',['Enviar backup','Exportar como texto','Desafio entre amigos','Instalar como app']],
 ['a11y','Acessibilidade',['Cores','Alto contraste']],
 ['ajuda','Ajuda',['O que é cada coisa','Sobre e novidades','Reportar um problema','Rever o passo a passo']]];
const BCMQ=[['Salvar agora','<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>'],['Baixar backup','<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'],['Sons','<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>'],['Como jogar','<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .8-1 1.5v.6M12 17h.01"/>']];
function bcMsT(k){BCMS=BCMS===k?null:k;document.querySelectorAll('.bcms').forEach(e=>e.classList.toggle('on',e.dataset.k===BCMS))}
function bcMenuFix(){try{if(INMENU!==true)return;const box=document.querySelector('.modal .box');if(!box||box.dataset.bcm)return;const mk=box.querySelector(':scope>.mk');if(!mk||!/Menu/i.test(mk.textContent))return;
 const tx=e=>{const c=e.cloneNode(true);c.querySelectorAll('small').forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ').trim().replace(/^[^A-Za-zÀ-ú]+/,'')};
 const items=[];let cur=null,h2=null,tail=[];
 for(const e of [...box.children]){if(e===mk)continue;if(e.tagName==='H2'){h2=e;continue}
  if(e.classList.contains('sec-t')||e.classList.contains('small')){cur={k:tx(e),els:[e]};items.push(cur);continue}
  if(e.matches('button.opt,div.opt')){cur=null;items.push({k:tx(e),els:[e]});continue}
  if(e.matches('button.full')){tail.push(e);continue}
  if(cur)cur.els.push(e);else items.push({k:tx(e),els:[e]})}
 const take=pre=>{const i=items.findIndex(x=>x.k.startsWith(pre));return i<0?null:items.splice(i,1)[0]};
 box.dataset.bcm=1;box.classList.add('bcmenu');
 const top=document.createElement('div');top.className='bcmtop';top.innerHTML=`<div></div><button class="bcmx" onclick="INMENU=false;render()" aria-label="Fechar">✕</button>`;top.firstChild.append(mk);if(h2)top.firstChild.append(h2);box.append(top);
 const q=document.createElement('div');q.className='bcmq';for(const [pre,ic] of BCMQ){const it=take(pre);if(!it)continue;const b=it.els[0];b.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic}</svg>`);q.append(...it.els)}box.append(q);
 const mp=take('Menu principal');const op=take('Opções');if(op)op.els.forEach(e=>e.remove());
 const sec=(key,title,list)=>{if(!list.length)return;const d=document.createElement('div');d.className='bcms'+(BCMS===key?' on':'');d.dataset.k=key;d.innerHTML=`<button class="bcmh" onclick="bcMsT('${key}')"><span>${title}</span><em>${list.length} ${list.length>1?'itens':'item'}</em><i>›</i></button><div class="bcmb"></div>`;list.forEach(x=>d.lastChild.append(...x.els));box.append(d)};
 for(const [key,title,pres] of BCMSEC)sec(key,title,pres.map(take).filter(Boolean));
 sec('mais','Mais',items.splice(0));
 if(mp)box.append(...mp.els);box.append(...tail)}catch(e){console.error(e)}}
{const _r=render;render=function(...a){const v=_r.apply(this,a);bcMenuFix();return v}}

