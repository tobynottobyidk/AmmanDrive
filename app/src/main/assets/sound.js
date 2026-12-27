"use strict";
// all sounds are generated here, so there are no audio files
(()=>{let ac,eng,eng2,gain,filter,lastHit=0,beat='',money=SAVE.money+SAVE.tmoney;
function init(){if(ac){if(ac.state==='suspended')ac.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();
 gain=ac.createGain();gain.gain.value=0;filter=ac.createBiquadFilter();filter.type='lowpass';filter.connect(gain);gain.connect(ac.destination);
 eng=ac.createOscillator();eng.type='sawtooth';eng2=ac.createOscillator();eng2.type='square';for(const o of[eng,eng2]){o.connect(filter);o.start()}}
addEventListener('pointerdown',init,true);addEventListener('keydown',init,true);
function beep(f,len,type='sine',vol=.2){if(!ac||!S.sound)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+len)}
const hit=onHit;onHit=speed=>{const now=performance.now();if(speed>=2&&now-lastHit>900){lastHit=now;beep(70,.3,'square',Math.min(.4,.1+speed*.01))}hit(speed)};
setInterval(()=>{if(!ac)return;const paused=$('menu').style.display==='flex'||$('hub').style.display==='flex'||document.hidden;
 // the pitch climbs through five gears
 const v=Math.abs(P.v),top=PERF.max/5,gear=Math.min(4,Math.floor(v/top)),rev=Math.min(1,(v-gear*top)/top),f=45+rev*75+gear*9,t=ac.currentTime;
 eng.frequency.setTargetAtTime(f,t,.06);eng2.frequency.setTargetAtTime(f*.5,t,.06);filter.frequency.setTargetAtTime(220+rev*500+(K.G?500:0),t,.08);
 gain.gain.setTargetAtTime(!S.sound||paused?0:K.G?.11:.05,t,.08);
 const R=MODE.race,n=R&&R.count>0?String(Math.ceil(R.count-.5)):R?'go':'';if(n!==beat){if(n==='go')beep(900,.5);else if(n&&n!=='0')beep(450,.18);beat=n}
 const m=SAVE.money+SAVE.tmoney;if(m>money){beep(660,.15);setTimeout(()=>beep(990,.3),130)}money=m},60)})();
