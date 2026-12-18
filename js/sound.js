/* sound engine: score follows the scroll, bell to open, crowd roar for the finale */
window.__SMALL=Math.min(screen.width,innerWidth)<760||((navigator.connection||{}).saveData===true);
window.SND=(()=>{const S={ac:null,on:false,master:null,mus:null,musBuf:null,lp:null,mg:null,crowd:null,cg:null,src:null,climaxed:false,boomed:false};
 const noiseBuf=(ac,dur)=>{const b=ac.createBuffer(1,Math.ceil(ac.sampleRate*dur),ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
 S.init=()=>{if(S.ac)return S.ac;try{S.ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}const ac=S.ac;
  S.master=ac.createGain();S.master.gain.value=0;S.master.connect(ac.destination);
  S.lp=ac.createBiquadFilter();S.lp.type='lowpass';S.lp.frequency.value=600;S.lp.Q.value=.4;S.mg=ac.createGain();S.mg.gain.value=.12;S.lp.connect(S.mg).connect(S.master);
  const n=ac.createBufferSource();n.buffer=noiseBuf(ac,4);n.loop=true;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=900;bp.Q.value=.6;const lp2=ac.createBiquadFilter();lp2.type='lowpass';lp2.frequency.value=2600;
  S.cg=ac.createGain();S.cg.gain.value=0;n.connect(bp).connect(lp2).connect(S.cg).connect(S.master);n.start();
  fetch('audio/bell.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).then(buf=>{S.bellBuf=buf}).catch(()=>{});
  fetch('audio/score.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).then(buf=>{S.musBuf=buf;if(S.on&&!S.src&&!S.deferMusic)S.play(0)}).catch(()=>{});
  document.addEventListener('visibilitychange',()=>{if(!S.ac)return;if(document.hidden)S.ac.suspend();else if(S.on)S.ac.resume()});
  return ac};
 S.play=(offset,fade=2.5,loop=true)=>{const ac=S.ac;if(!ac||!S.musBuf)return;const old=S.src,og=S.srcGain,t=ac.currentTime;
  const src=ac.createBufferSource();src.buffer=S.musBuf;src.loop=loop;const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+fade);src.connect(g).connect(S.lp);src.start(t,Math.max(0,Math.min(offset,S.musBuf.duration-1)));
  if(old){og.gain.cancelScheduledValues(t);og.gain.setValueAtTime(og.gain.value,t);og.gain.linearRampToValueAtTime(0,t+fade);old.stop(t+fade+.1)}S.src=src;S.srcGain=g};
 S.bell=(t,v=.55)=>{const ac=S.ac;if(!ac)return;if(S.bellBuf){const b=ac.createBufferSource(),g=ac.createGain();b.buffer=S.bellBuf;g.gain.value=.9;b.connect(g).connect(S.master);b.start(t);return}[0,.62].forEach(dt=>{const t0=t+dt;[[1,1],[2.76,.5],[5.4,.28],[8.93,.14]].forEach(([r,a])=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=780*r;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v*a,t0+.004);g.gain.exponentialRampToValueAtTime(.0005,t0+2.4/Math.sqrt(r));o.connect(g).connect(S.master);o.start(t0);o.stop(t0+2.6)});
   const nb=ac.createBufferSource();nb.buffer=noiseBuf(ac,.05);const hf=ac.createBiquadFilter();hf.type='highpass';hf.frequency.value=3000;const ng=ac.createGain();ng.gain.setValueAtTime(v*.5,t0);ng.gain.exponentialRampToValueAtTime(.001,t0+.05);nb.connect(hf).connect(ng).connect(S.master);nb.start(t0)})};
 S.boom=t=>{const ac=S.ac;if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(32,t+1.2);g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.001,t+1.8);o.connect(g).connect(S.master);o.start(t);o.stop(t+2)};
 S.setOn=v=>{S.on=v;const ac=S.init();if(!ac)return;const t=ac.currentTime;S.master.gain.cancelScheduledValues(t);S.master.gain.setTargetAtTime(v?1:0,t,.25);
  if(v){ac.resume();if(S.musBuf&&!S.src&&!S.deferMusic)S.play(0)}const b=document.getElementById('sndBtn');if(b){b.setAttribute('aria-pressed',v);b.querySelector('.snd-l em').textContent=v?'On':'Off'}};
 /* called every frame: page progress and finale progress shape the mix */
 S.update=(page,fin)=>{if(!S.ac||!S.on)return;const t=S.ac.currentTime;
  const vol=.14+.5*Math.pow(page,1.4)+(fin>0?.36*Math.min(1,fin/.6):0),cut=500+19000*Math.pow(Math.min(1,page*1.05+fin),2);
  S.mg.gain.setTargetAtTime(Math.min(1,vol),t,.4);S.lp.frequency.setTargetAtTime(Math.min(20000,cut),t,.4);
  S.cg.gain.setTargetAtTime(fin>.15?Math.min(.28,(fin-.15)*.5):0,t,.6);
  if(fin>.05&&!S.climaxed&&S.musBuf){S.climaxed=true;S.play(S.musBuf.duration-34,3,false)}
  if(fin>.78&&!S.boomed){S.boomed=true;S.boom(t+.02)}};
 return S})();
