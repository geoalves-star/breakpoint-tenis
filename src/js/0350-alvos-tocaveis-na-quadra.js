// =============== alvos tocáveis na quadra ===============
let CTGT=null;
const TGTPOS={srv:{fh:[.19,.24,'Aberto no FH'],T:[.5,.24,'No T'],bh:[.81,.24,'Aberto no BH'],corpo:[.32,.39,'No corpo'],seg:[.68,.39,'Seguro'],sbx:[.5,.53,'Por baixo']},
 ret:{agr:[.22,.26,'Agressiva'],fundo:[.5,.2,'Profunda'],bloq:[.78,.34,'Bloquear']},
 ral:{para:[.19,.22,'Paralela'],base:[.5,.18,'Do fundo'],lob:[.81,.22,'Lob'],curta:[.5,.36,'Curtinha'],rede:[.5,.56,'Subir à rede']}};
function courtTap(e){if(!CTGT||!CTGT.pts||!IM||IM.anim)return;const r=e.currentTarget.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let best=null,bd=26;
 for(const p of CTGT.pts){const dx=Math.max(0,Math.abs(x-p.x)-p.w/2),dy=Math.max(0,Math.abs(y-p.y)-p.h/2),d=Math.hypot(dx,dy);if(d<bd){bd=d;best=p}}if(!best)return;if(CTGT.kind==='ral')imRally(best.k);else imChoose(best.k)}
function drawTargets(x,P){const T=CTGT,pos=TGTPOS[T.kind];if(!pos)return;T.pts=[];const keys=T.opts||Object.keys(pos),W=x.canvas.clientWidth,H=x.canvas.clientHeight;
 x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,0,W,H);
 for(const k of keys){const q=pos[k];if(!q)continue;const hint=T.hint===k,lbl=(hint?'★ ':'')+q[2];x.font='600 12.5px system-ui,-apple-system,sans-serif';const w=x.measureText(lbl).width+26,h=30,cx=q[0]*W,cy=q[1]*H;T.pts.push({k,x:cx,y:cy,w,h});
  x.beginPath();if(x.roundRect)x.roundRect(cx-w/2,cy-h/2,w,h,15);else x.rect(cx-w/2,cy-h/2,w,h);x.fillStyle='rgba(255,255,255,.95)';x.fill();x.lineWidth=hint?3:1.5;x.strokeStyle=hint?'#e0a400':'#0f6e56';x.stroke();
  x.fillStyle=hint?'#7a5600':'#0b3d2e';x.textAlign='center';x.fillText(lbl,cx,cy+4.5);x.textAlign='left'}
 x.font='500 11px system-ui,sans-serif';x.fillStyle='rgba(255,255,255,.9)';x.textAlign='center';x.fillText('Toque na jogada',W/2,H-10);x.textAlign='left'}
