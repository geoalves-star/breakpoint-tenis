// =============== narração por voz ===============
let VOICE=null;
function speak(t){if(!OPTS.voice||QUIET||SIMALL||typeof speechSynthesis==='undefined')return;try{const s=String(t).replace(EMOJI_RE,'').replace(/[★•]/g,'').trim();if(!s)return;const u=new SpeechSynthesisUtterance(s);u.lang='pt-BR';u.rate=1.08;u.pitch=1.05;if(!VOICE){VOICE=speechSynthesis.getVoices().find(v=>/pt[-_]BR/i.test(v.lang))||null}if(VOICE)u.voice=VOICE;speechSynthesis.speak(u)}catch(e){}}
function voiceToggle(){OPTS.voice=!OPTS.voice;try{localStorage.setItem('breakpoint_opts',JSON.stringify(OPTS))}catch(e){}if(OPTS.voice)setTimeout(()=>{const q=OPTS.voice;OPTS.voice=true;speak('Narração ligada. Bom jogo!');OPTS.voice=q},50);else try{speechSynthesis.cancel()}catch(e){}render()}
