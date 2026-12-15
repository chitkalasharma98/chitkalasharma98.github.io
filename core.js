// Shared engine for all swara games: ragas, audio, pitch detection, saved progress.
window.SG=(()=>{
const RAGAS={Mayamalavagowla:[1,16/15,5/4,4/3,3/2,8/5,15/8,2],Shankarabharanam:[1,9/8,5/4,4/3,3/2,5/3,15/8,2],
Kharaharapriya:[1,9/8,6/5,4/3,3/2,5/3,9/5,2],Kalyani:[1,9/8,5/4,45/32,3/2,5/3,15/8,2]};
const SHRUTI={"5 (G)":196,"5½ (G#)":207.65,"6 (A)":220,"6½ (A#)":233.08,"7 (B)":246.94,"1 (C)":261.63};
const NAMES={S:"Sa",R:"Ri",G:"Ga",M:"Ma",P:"Pa",D:"Da",N:"Ni",T:"Sa↑"};
const freq=(sw,raga,sa)=>sa*RAGAS[raga]["SRGMPDNT".indexOf(sw)];
let ctx,an,buf,droneT;
const audio=()=>{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();return ctx};
function play(f,dur=.8,vol=.3){const c=audio(),g=c.createGain(),t=c.currentTime;g.connect(c.destination);
  g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+dur);
  [1,2,3,4].forEach(h=>{const o=c.createOscillator(),a=c.createGain();o.frequency.value=f*h;a.gain.value=1/(h*h);o.connect(a).connect(g);o.start(t);o.stop(t+dur)})}
function drone(on,sa){clearInterval(droneT);if(!on)return;let k=0;droneT=setInterval(()=>play(sa()*[.75,1,1,.5][k++%4],2.4,.08),800)}
async function mic(){const c=audio();if(an)return;const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,autoGainControl:true}});
  an=c.createAnalyser();an.fftSize=2048;buf=new Float32Array(2048);c.createMediaStreamSource(s).connect(an)}
function pitch(){if(!an)return 0;an.getFloatTimeDomainData(buf);const sr=ctx.sampleRate,W=1024;let e=0;
  for(let j=0;j<W;j++)e+=buf[j]*buf[j];if(Math.sqrt(e/W)<.012)return 0;
  const d=[1],max=Math.min(1023,Math.floor(sr/100));let sum=0;
  for(let t=1;t<=max;t++){let x=0;for(let j=0;j<W;j++){const y=buf[j]-buf[j+t];x+=y*y}sum+=x;d[t]=x*t/(sum||1)}
  for(let t=Math.floor(sr/1000);t<max;t++)if(d[t]<.15){while(t+1<max&&d[t+1]<d[t])t++;
    const a=d[t-1],b=d[t],c=d[t+1],q=a-2*b+c;return sr/(t+(q?(a-c)/(2*q):0))}
  return 0}
// Distance in cents from the target, ignoring octave
const cents=(f,target)=>{const c=1200*Math.log2(f/target);return c-1200*Math.round(c/1200)};
const KEY="swaraGames";
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const save=all=>{try{localStorage.setItem(KEY,JSON.stringify(all));return true}catch(e){return false}};
return {RAGAS,SHRUTI,NAMES,freq,play,drone,mic,pitch,cents,load,save};
})();
