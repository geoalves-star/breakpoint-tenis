// ===== v8.6: reserva da família para quem começa a carreira mais tarde =====
// quem começa aos 15+ não recebeu a ajuda da família dos anos anteriores: ela vem como reserva inicial
// (US$ 15 mil por ano depois dos 14, até US$ 45 mil). Não vale no modo treinador nem no modo veterano.
const BCRESF=15000,BCRESMAX=45000;
{const _ng=newGame;newGame=function(o){const r=_ng.apply(this,arguments);try{if(S&&S.me&&o&&!o.coach&&!o.leg&&!bcV2()){const a=meAge(),v=Math.min(BCRESMAX,Math.max(0,a-14)*BCRESF);
 if(v>0){S.me.money+=v;bcLedAdd('Apoio da família',v);news(L3(`👨‍👩‍👧 Sua família guardou ${money(v)} para o começo da sua carreira. Use com cuidado: a viagem é o maior gasto de quem está começando.`,`👨‍👩‍👧 Your family saved ${money(v)} for the start of your career. Spend it wisely: travel is the biggest cost when you are starting out.`,`👨‍👩‍👧 Tu familia ahorró ${money(v)} para el comienzo de tu carrera. Úsalo con cuidado: el viaje es el mayor gasto de quien empieza.`));save()}}}catch(e){console.error(e)}return r}}
