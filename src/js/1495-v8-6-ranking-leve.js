// ===== v8.6 · ranking leve no celular =====
// Cada rosto do ranking é um desenho com ~130 peças. Com 100 linhas, a tela passava de 15 mil elementos.
// Agora só os primeiros rostos são desenhados na hora; os outros entram quando a linha chega perto da tela.
let BCLZ=null,BCLZQ={g:0,q:[]};const BCLZN=12;
{const _av=av;av=function(name,c,cls,cfg){if(BCLZ&&cfg&&BCLZ.n++>=BCLZN){const i=BCLZ.q.push([name,c,cls,cfg])-1;return `<div class="av svgav ${cls||''}" data-lz="${BCLZ.g}:${i}"><span class="fl">${flag(c)}</span></div>`}return _av.apply(this,arguments)}}
{const _rv=rankView;rankView=function(){if(BCLZ||typeof IntersectionObserver==='undefined')return _rv.apply(this,arguments);BCLZ={g:BCLZQ.g+1,n:0,q:[]};try{return _rv.apply(this,arguments)}finally{BCLZQ={g:BCLZ.g,q:BCLZ.q};BCLZ=null}}}
function bcLzFill(el){const[g,i]=(el.dataset.lz||'').split(':').map(Number),a=g===BCLZQ.g&&BCLZQ.q[i];if(!a)return;el.removeAttribute('data-lz');el.outerHTML=av(...a)}
let BCLZIO=null;
function bcLzWatch(){if(BCLZIO){BCLZIO.disconnect();BCLZIO=null}const L=document.querySelectorAll('#app [data-lz]');if(!L.length)return;
 BCLZIO=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){BCLZIO.unobserve(e.target);bcLzFill(e.target)}},{rootMargin:'400px 0px'});L.forEach(el=>BCLZIO.observe(el))}
{const _r=render;render=function(...a){const v=_r.apply(this,a);try{bcLzWatch()}catch(e){console.error(e)}return v}}
