/* USYK: The Last Dance. Site script: fight data, chapters and scroll, intro, WebGL and cloth, grain, closing gloves, the record strip, cursor. */

{
const fights=[["09.11.2013", "Felipe Romero", "TKO 5", "Kyiv", "Pro debut, at cruiserweight", 0, "fights/m01-romero-first-win", "A year after Olympic gold, Usyk turned professional with the Klitschko brothers' K2 Promotions and made his debut at home in Kyiv. Fighting at cruiserweight, he stopped Mexico's Felipe Romero in the fifth round at Kyiv's Palace of Sports. It was the first of what would become an unbeaten record.", "Round 5. The first of many.", 0.45], ["17.09.2016", "Krzysztof Głowacki", "UD 12", "Gdańsk", "First world title, WBO", 0, "fights/m02-glowacki-jab", "In only his tenth professional fight, Usyk travelled to the unbeaten Polish champion's home crowd. His footwork, hand speed and jab cut Głowacki's eye early, and he won a clear unanimous decision to become WBO cruiserweight champion.", "Round 9. The jab took over.", 0.5], ["21.07.2018", "Murat Gassiev", "UD 12", "Moscow", "Undisputed cruiserweight", 0, "fights/m03-gassiev-trophy", "The World Boxing Super Series final, in Moscow, against another unbeaten champion. Usyk controlled it from the start and won 120–108, 119–109 and 119–109, becoming the first cruiserweight to hold all four major belts at once. Gassiev called him the best opponent of his career.", "Moscow. The Ali Trophy.", 0.5], ["10.11.2018", "Tony Bellew", "TKO 8", "Manchester", "Farewell to cruiserweight", 0, "fights/m04-bellew-ropes", "His first defence as undisputed champion, against Liverpool's Tony Bellew in front of his fans at Manchester Arena. Usyk stopped him in the eighth round, and Bellew retired afterwards. It was Usyk's last fight at cruiserweight before he moved up to heavyweight.", "Round 8. Into the ropes.", 0.6], ["31.10.2020", "Derek Chisora", "UD 12", "London", "Heavyweight test passed", 0, "fights/m05-chisora-no-crowd", "Fought behind closed doors during the pandemic. Chisora's plan was to make it rough and keep the pressure on the smaller man. Usyk absorbed it, outboxed him over twelve rounds, and proved he belonged at heavyweight.", "No crowd. Twelve rounds.", 0.5], ["25.09.2021", "Anthony Joshua", "UD 12", "London", "WBA · IBF · WBO champion", 1, "fights/m06-joshua-bell", "In front of a huge crowd at Tottenham's stadium, the man critics called too small out-boxed the heavyweight champion on his home turf. Usyk won a unanimous decision and the WBA, IBF, WBO and IBO titles.", "Round 12. The bell saved him.", 0.35], ["20.08.2022", "Anthony Joshua", "SD 12", "Jeddah", "Won in wartime", 0, "fights/m07-joshua-flag", "Six months after Russia's full-scale invasion, which saw Usyk join a territorial defence unit in Kyiv, he met Joshua again in Saudi Arabia. He won a split decision, also took the vacant Ring Magazine title, and dedicated the victory to Ukraine.", "After the bell. One flag.", 0.5], ["26.08.2023", "Daniel Dubois", "KO 9", "Wrocław", "Defence in Poland", 0, "fights/m08-dubois-rain", "A stadium defence in Poland, scheduled close to Ukraine's Independence Day and filled with Ukrainian supporters. After a contested low blow in the fifth round, Usyk recovered and knocked Dubois out in the ninth.", "Round 9. Counted out in the rain.", 0.35], ["18.05.2024", "Tyson Fury", "SD 12", "Riyadh", "Undisputed heavyweight", 1, "fights/m09-fury-round-nine", "Two unbeaten champions with all four belts on the line. After a dramatic ninth round, Usyk won a split decision to become the first undisputed heavyweight champion of the four-belt era, and undisputed in a second weight class.", "Round 9. Fury on the ropes."], ["21.12.2024", "Tyson Fury", "UD 12", "Riyadh", "Rematch, 116–112 ×3", 0, "fights/m10-fury-knees", "The rematch removed any doubt. Usyk won a unanimous decision, 116–112 on all three scorecards, to remain unbeaten.", "The final bell. On his knees.", 0.45], ["19.07.2025", "Daniel Dubois", "KO 5", "London", "Undisputed again", 1, "fights/m11-dubois-left-hook", "At Wembley, Usyk knocked out Dubois in the fifth round to become undisputed heavyweight champion for the second time. Only Muhammad Ali had become a two-time undisputed heavyweight champion before him.", "Round 5. The left hook.", 0.3], ["23.05.2026", "Rico Verhoeven", "TKO 11", "Giza", "At the Pyramids", 0, "fights/m12-verhoeven-giza", "A WBC title defence against the kickboxing star at the Pyramids of Giza. Verhoeven pressed him with height and reach; Usyk stopped him in the eleventh, a finish that drew debate, and dedicated the win to Ukrainian soldiers. A month later he gave up his belts for one last dance.", "Round 11. The referee waves it off."]];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.__fights=fights;
{const e=document.querySelector('.end');if(e){const d=document.createElement('div');d.className='end-seal';d.innerHTML=emblem('OLEKSANDR USYK · SIMFEROPOL 1987 · UKRAINE ·','emEnd');e.prepend(d)}}
/* engraved seal: three onion domes with Orthodox crosses (a nod to the churches on Usyk's sleeve), double ring, text around */
function emblem(ring,id){
 const dome=(cx,by,w,h)=>`M${cx-w/2} ${by}C${cx-w*.62} ${by-h*.36} ${cx-w*.1} ${by-h*.6} ${cx} ${by-h}C${cx+w*.1} ${by-h*.6} ${cx+w*.62} ${by-h*.36} ${cx+w/2} ${by}Z`;
 const cross=(cx,ty,s)=>`M${cx} ${ty}V${ty-s}M${cx-s*.32} ${ty-s*.68}H${cx+s*.32}M${cx-s*.22} ${ty-s*.28}L${cx+s*.22} ${ty-s*.42}`;
 const D=[[50,47,21,24,7],[31,58,13,15,5],[69,58,13,15,5]];
 let body='';
 for(const [cx,by,w,h,c] of D){
  const dw=w*.74,dh=(76-by);
  body+=`<path d="${dome(cx,by,w,h)}" fill="url(#${id}h)"/><path d="${dome(cx,by,w,h)}"/>`;
  body+=`<rect x="${cx-dw/2}" y="${by}" width="${dw}" height="${dh}" fill="url(#${id}v)"/><rect x="${cx-dw/2}" y="${by}" width="${dw}" height="${dh}"/>`;
  const wr=dw*.17;body+=`<path d="M${cx-wr} ${by+dh*.78}V${by+dh*.3+wr}A${wr} ${wr} 0 0 1 ${cx+wr} ${by+dh*.3+wr}V${by+dh*.78}Z" fill="currentColor" fill-opacity=".55"/>`;
  body+=`<path d="${cross(cx,by-h,c)}"/>`;
 }
 return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs>`+
 `<pattern id="${id}h" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="2.6" stroke="currentColor" stroke-width=".7"/></pattern>`+
 `<pattern id="${id}v" width="2.2" height="2.2" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="2.2" stroke="currentColor" stroke-width=".5"/></pattern>`+
 `<path id="${id}r" d="M50 50m-42.5 0a42.5 42.5 0 1 1 85 0a42.5 42.5 0 1 1 -85 0"/></defs>`+
 `<g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"><circle cx="50" cy="50" r="48"/><circle cx="50" cy="50" r="37.5" stroke-width=".8"/>${body}<path d="M21 76.5H79M25 79.5H75" stroke-width=".9"/></g>`+
 `<text font-family="Manrope,system-ui,sans-serif" font-weight="800" font-size="6.2" letter-spacing="1.6" fill="currentColor"><textPath href="#${id}r" startOffset="0" textLength="262" lengthAdjust="spacing">${ring}</textPath></text></svg>`}
const nn=i=>String(i+1).padStart(2,'0');
document.getElementById('track').innerHTML=fights.map((f,i)=>`<article class="tix${f[5]?' champ':''}" tabindex="0" role="button" data-i="${i}" aria-label="${esc(f[1])}, ${esc(f[0])}${f[5]?', title won':''}: open the fight"><div class="d">${esc(f[0])} · ${esc(f[3])}</div><h3>${esc(f[1])}</h3><span class="r${f[5]?' gold':''}">${esc(f[2])}</span><p>${esc(f[4])}</p>${f[5]?`<span class="stamp seal">${emblem('TITLE WON · '+esc(f[0].slice(-4))+' · TITLE WON · '+esc(f[0].slice(-4))+' ·','em'+i)}</span>`:''}<div class="perf" aria-hidden="true"></div><div class="stub"><span class="no">Nº ${nn(i)} <small>/ ${fights.length}</small></span><span class="open">Open the fight →</span></div></article>`).join('');
/* timeline under the tickets: one mark per fight, placed by date */
{const T0=Date.UTC(2013,0,1),T1=Date.UTC(2026,11,31),at=d=>{const [dd,mm,yy]=d.split('.').map(Number);return (Date.UTC(yy,mm-1,dd)-T0)/(T1-T0)*100};let last='';
 document.getElementById('tlMarks').innerHTML=fights.map((f,i)=>{const y=f[0].slice(-4),lab=y!==last;last=y;return `<button type="button" class="tm${f[5]?' champ':''}" data-i="${i}" style="left:${at(f[0]).toFixed(2)}%" aria-label="Go to ${esc(f[1])}, ${esc(f[0])}"><i></i>${lab?`<span>${y}</span>`:''}</button>`}).join('');
 document.getElementById('tlTotal').textContent=fights.length}


/* split titles into words for the reveal */
document.querySelectorAll('.split').forEach(h=>{
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const w=document.createElement('span');w.className='w';const i=document.createElement('span');i.textContent=t;w.append(i);f.append(w)});c.replaceWith(f)}
    else if(c.nodeType===1&&c.tagName==='EM'){const w=document.createElement('span');w.className='w';c.replaceWith(w);const i=document.createElement('span');i.append(c);w.append(i)}
  })};walk(h)});

/* ---------- engraved scenes ---------- */
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const G=v=>{v=Math.max(0,Math.min(255,v|0));return`rgb(${v},${v},${v})`};
function lin(c,y0,y1,a,b){const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,G(a));g.addColorStop(1,G(b));return g}
function ridge(c,w,h,base,amp,fr,col,ph){c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=4){const t=x/w;const y=base+Math.sin(t*fr+ph)*amp*.5+Math.sin(t*fr*2.7+ph*2)*amp*.25+Math.sin(t*fr*6.1+ph)*amp*.08;c.lineTo(x,h*y)}c.lineTo(w,h);c.closePath();c.fillStyle=col;c.fill()}
function blob(c,x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fillStyle=col;c.fill()}
const S={
 hills(c,w,h){const k=Math.min(1,w*.55/h);c.fillStyle=lin(c,0,h,40,90);c.fillRect(0,0,w,h);ridge(c,w,h,.35,.5*k,5,lin(c,h*.1,h,200,70),1);ridge(c,w,h,.6,.3*k,7,lin(c,h*.4,h,150,50),3)},
 sea(c,w,h){ridge(c,w,h,.25,.35,4,lin(c,0,h,220,90),2);c.fillStyle=lin(c,h*.6,h,170,60);c.fillRect(0,h*.72,w,h);for(let i=0;i<40;i++)blob(c,rnd()*w,h*(.75+rnd()*.2),20+rnd()*60,2,G(230))},
 fields(c,w,h){blob(c,w*.72,h*.32,h*.2,h*.2,G(235));ridge(c,w,h,.45,.2,3,lin(c,h*.3,h,160,80),.5);for(let i=0;i<30;i++){c.fillStyle=G(60+i*2);c.fillRect(0,h*(.55+i*.015),w,2)}},
 farm(c,w,h){ridge(c,w,h,.3,.12,2,lin(c,0,h,190,110),4);const x=w*.18,y=h*.34;c.fillStyle=G(240);c.fillRect(x,y,w*.12,h*.18);c.beginPath();c.moveTo(x-10,y);c.lineTo(x+w*.06,y-h*.12);c.lineTo(x+w*.12+10,y);c.fillStyle=G(70);c.fill();c.fillStyle=G(40);c.fillRect(x+w*.04,y+h*.07,w*.025,h*.11);for(let i=0;i<9;i++){const px=w*(.5+i*.055),py=h*(.18+rnd()*.06);blob(c,px,py,w*.02,h*.16,G(70+rnd()*40));c.fillStyle=G(50);c.fillRect(px-2,py+h*.12,4,h*.1)}for(let i=0;i<w;i+=w*.03){c.fillStyle=G(235);c.fillRect(i,h*.55,5,h*.1)}c.fillRect(0,h*.58,w,4)},
 stands(c,w,h){c.fillStyle=lin(c,0,h,30,70);c.fillRect(0,0,w,h);for(let r=0;r<14;r++)for(let x=0;x<w;x+=10)blob(c,x+rnd()*6,h*(.2+r*.04),3,4,G(90+rnd()*120));for(let i=0;i<6;i++){c.fillStyle=G(220);c.fillRect(w*(.1+i*.16),h*.05,6,h*.12)}},
 pitch(c,w,h){c.fillStyle=lin(c,0,h,120,200);c.fillRect(0,h*.15,w,h);c.strokeStyle=G(255);c.lineWidth=6;c.beginPath();c.moveTo(w*.5,h*.15);c.lineTo(w*.5,h);c.stroke();c.beginPath();c.ellipse(w*.5,h*.6,w*.16,h*.22,0,0,7);c.stroke();c.strokeRect(-10,h*.35,w*.12,h*.5);c.strokeRect(w*.88,h*.35,w*.13,h*.5);const bx=w*.66,by=h*.72,r=h*.12;blob(c,bx,by,r,r,G(250));c.fillStyle=G(30);for(let i=0;i<5;i++){const a=i*1.256;c.beginPath();for(let k=0;k<5;k++){const b=k*1.256;c.lineTo(bx+Math.cos(a)*r*.62+Math.cos(b)*r*.18,by+Math.sin(a)*r*.62+Math.sin(b)*r*.18)}c.fill()}blob(c,bx,by+r*1.05,r*1.1,r*.18,G(60))},
 windows(c,w,h){c.fillStyle=G(35);c.fillRect(0,0,w,h);for(let i=0;i<4;i++){const x=w*(.12+i*.22);c.fillStyle=G(230);c.fillRect(x,h*.08,w*.1,h*.28);c.fillStyle=G(35);c.fillRect(x+w*.048,h*.08,6,h*.28);c.fillRect(x,h*.21,w*.1,6);c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.moveTo(x,h*.36);c.lineTo(x+w*.1,h*.36);c.lineTo(x+w*.18,h);c.lineTo(x+w*.02,h);c.fill()}},
 bag(c,w,h){c.fillStyle=lin(c,h*.7,h,120,60);c.fillRect(0,h*.82,w,h);const x=w*.32;c.fillStyle=G(160);c.fillRect(x-2,0,4,h*.12);const g=c.createLinearGradient(x-w*.06,0,x+w*.06,0);g.addColorStop(0,G(70));g.addColorStop(.4,G(230));g.addColorStop(1,G(40));c.fillStyle=g;c.beginPath();c.roundRect(x-w*.06,h*.1,w*.12,h*.62,w*.04);c.fill();for(let i=1;i<4;i++){c.fillStyle=G(40);c.fillRect(x-w*.06,h*(.1+i*.15),w*.12,5)}const x2=w*.62;c.fillStyle=G(160);c.fillRect(x2-2,0,4,h*.2);const g2=c.createLinearGradient(x2-w*.045,0,x2+w*.045,0);g2.addColorStop(0,G(60));g2.addColorStop(.4,G(200));g2.addColorStop(1,G(35));c.fillStyle=g2;c.beginPath();c.roundRect(x2-w*.045,h*.18,w*.09,h*.5,w*.03);c.fill();c.strokeStyle=G(200);c.lineWidth=5;c.beginPath();c.moveTo(w*.8,h*.84);c.bezierCurveTo(w*.84,h*.3,w*.92,h*.3,w*.96,h*.84);c.stroke()},
 arena(c,w,h){c.fillStyle=G(25);c.fillRect(0,0,w,h);for(let i=0;i<5;i++){c.fillStyle='rgba(255,255,255,.16)';c.beginPath();const x=w*(.1+i*.2);c.moveTo(x,0);c.lineTo(x+40,0);c.lineTo(w*.5+90,h);c.lineTo(w*.5-90,h);c.fill()}for(let r=0;r<10;r++)for(let x=0;x<w;x+=12)blob(c,x+rnd()*8,h*(.45+r*.05),3,4,G(60+rnd()*90))},
 medal(c,w,h){c.fillStyle=G(30);c.beginPath();c.moveTo(w*.42,0);c.lineTo(w*.5,h*.38);c.lineTo(w*.58,0);c.fill();c.fillStyle=lin(c,0,h,90,200);c.beginPath();c.moveTo(w*.44,0);c.lineTo(w*.5,h*.32);c.lineTo(w*.56,0);c.fill();const x=w*.5,y=h*.6,r=h*.28;const g=c.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r);g.addColorStop(0,G(255));g.addColorStop(.7,G(170));g.addColorStop(1,G(80));blob(c,x,y,r,r,g);c.strokeStyle=G(70);c.lineWidth=5;c.beginPath();c.arc(x,y,r*.78,0,7);c.stroke();c.fillStyle=G(80);c.font=`700 ${r*.5}px Archivo`;c.textAlign='center';c.textBaseline='middle';c.fillText('2012',x,y);c.fillStyle=G(100);c.fillRect(0,h*.92,w,h)},
 ropes(c,w,h){c.fillStyle=G(30);c.fillRect(0,0,w,h);for(let i=0;i<4;i++){c.fillStyle=lin(c,0,8,220,110);c.save();c.translate(0,h*(.2+i*.18));c.rotate(-.04);c.fillRect(-20,0,w+40,12);c.restore()}c.fillStyle=G(200);c.fillRect(w*.06,h*.12,w*.025,h)},
 belts(c,w,h){const belt=(cx,cy,s,rot)=>{c.save();c.translate(cx,cy);c.rotate(rot);c.fillStyle=G(45);c.beginPath();c.roundRect(-s*2.4,-s*.32,s*4.8,s*.64,s*.2);c.fill();c.fillStyle='rgba(255,255,255,.15)';c.fillRect(-s*2.4,-s*.3,s*4.8,s*.08);[-1.7,1.7].forEach(d=>blob(c,d*s,0,s*.3,s*.3,G(200)));const g=c.createRadialGradient(-s*.3,-s*.3,s*.1,0,0,s*.75);g.addColorStop(0,G(255));g.addColorStop(1,G(120));blob(c,0,0,s*.75,s*.75,g);c.strokeStyle=G(80);c.lineWidth=4;c.beginPath();c.arc(0,0,s*.55,0,7);c.stroke();c.restore()};const s=Math.min(w*.07,h*.22);belt(w*.22,h*.62,s,-.1);belt(w*.5,h*.4,s,.06);belt(w*.78,h*.66,s,.12);belt(w*.5,h*.86,s,-.04)},
 beams(c,w,h){c.fillStyle=lin(c,0,h,10,45);c.fillRect(0,0,w,h);[[.15,-.35],[.4,.2],[.7,-.15],[.88,.3]].forEach(([x,a])=>{c.save();c.translate(w*x,h);c.rotate(a);const g=c.createLinearGradient(0,0,0,-h);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(-8,0);c.lineTo(-60,-h*1.3);c.lineTo(60,-h*1.3);c.lineTo(8,0);c.fill();c.restore()});for(let i=0;i<120;i++)blob(c,rnd()*w,rnd()*h*.6,1.5,1.5,G(220))},
 kyiv(c,w,h){c.fillStyle=G(40);c.fillRect(0,h*.62,w,h);const dome=(x,base,bw,bh)=>{c.fillStyle=G(55);c.fillRect(x-bw/2,base-bh,bw,bh);for(let k=0;k<3;k++){c.fillStyle=G(30);c.fillRect(x-bw/2+bw*(.2+k*.25),base-bh*.7,bw*.1,bh*.3)}const dr=bw*.42;const g=c.createLinearGradient(x-dr,0,x+dr,0);g.addColorStop(0,G(120));g.addColorStop(.35,G(255));g.addColorStop(1,G(110));c.fillStyle=g;c.beginPath();c.moveTo(x-dr,base-bh);c.bezierCurveTo(x-dr*1.2,base-bh-dr*1.2,x-dr*.2,base-bh-dr*1.4,x,base-bh-dr*2.1);c.bezierCurveTo(x+dr*.2,base-bh-dr*1.4,x+dr*1.2,base-bh-dr*1.2,x+dr,base-bh);c.fill();c.fillStyle=G(230);c.fillRect(x-2,base-bh-dr*2.7,4,dr*.7);c.fillRect(x-dr*.22,base-bh-dr*2.5,dr*.44,4)};dome(w*.5,h*.7,w*.1,h*.28);dome(w*.36,h*.72,w*.06,h*.2);dome(w*.64,h*.72,w*.06,h*.2);dome(w*.27,h*.75,w*.04,h*.14);dome(w*.73,h*.75,w*.04,h*.14);for(let x=0;x<w;x+=w*.035){const bh=h*(.08+rnd()*.18);if(Math.abs(x-w*.5)<w*.28)continue;c.fillStyle=G(50+rnd()*25);c.fillRect(x,h*.68-bh,w*.03,bh+h*.1);for(let y=h*.68-bh+8;y<h*.7;y+=14)if(rnd()>.6){c.fillStyle=G(200);c.fillRect(x+6,y,5,6)}}},
 stadium(c,w,h){c.fillStyle=G(20);c.fillRect(0,0,w,h);[.12,.88].forEach(x=>{c.fillStyle=G(60);c.fillRect(w*x-3,h*.15,6,h);for(let i=0;i<12;i++)blob(c,w*x-28+(i%4)*19,h*.1+Math.floor(i/4)*14,7,6,G(255));const g=c.createRadialGradient(w*x,h*.12,0,w*x,h*.12,h*.7);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});c.fillStyle=lin(c,h*.45,h,90,50);c.beginPath();c.ellipse(w*.5,h*1.05,w*.62,h*.6,0,Math.PI,0);c.fill()},
 crowd(c,w,h){c.fillStyle=G(30);c.fillRect(0,h*.4,w,h);for(let r=0;r<9;r++)for(let x=-10;x<w+10;x+=16){const y=h*(.42+r*.065),s=6+r*1.4;blob(c,x+rnd()*10,y,s,s*1.1,G(50+rnd()*70));if(rnd()>.85){c.fillStyle=G(170+rnd()*80);c.fillRect(x+rnd()*10-2,y-s*3.2,4,s*2.3);blob(c,x+rnd()*4,y-s*3.4,3,3,G(255))}}const x=w*.5,y=h*.38;c.fillStyle=G(240);c.fillRect(x-w*.04,y,w*.08,h*.08);c.fillRect(x-w*.12,y-h*.02,w*.24,h*.03)},
 sun(c,w,h){c.fillStyle=lin(c,0,h,70,150);c.fillRect(0,0,w,h);const g=c.createRadialGradient(w*.62,h*.45,0,w*.62,h*.45,h*.6);g.addColorStop(0,G(255));g.addColorStop(.25,G(250));g.addColorStop(.26,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h)},
 pyramids(c,w,h){c.fillStyle=lin(c,h*.6,h,170,110);c.fillRect(0,h*.72,w,h);const pyr=(x,base,s)=>{c.fillStyle=G(215);c.beginPath();c.moveTo(x-s,base);c.lineTo(x,base-s*.95);c.lineTo(x+s*.1,base);c.fill();c.fillStyle=G(85);c.beginPath();c.moveTo(x+s*.1,base);c.lineTo(x,base-s*.95);c.lineTo(x+s*.9,base);c.fill();for(let i=1;i<14;i++){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x-s*(1-i/14),base-s*.95*(i/14),s*1.9*(1-i/14),2)}};pyr(w*.24,h*.78,h*.5);pyr(w*.56,h*.76,h*.62);pyr(w*.82,h*.8,h*.32);for(let i=0;i<6;i++)ridge(c,w,h,.86+i*.025,.04,3+i,G(150-i*12),i)}
};
const torn=(w,y0,amp,s)=>{seed=s;const p=[];for(let x=0;x<=w+20;x+=10+rnd()*22)p.push([x,y0+(rnd()-.5)*amp+Math.sin(x/w*6+s)*amp*.6]);return p};
function paint(el){
  const [kind,name]=el.dataset.s.split(':');
  const dpr=Math.min(devicePixelRatio||1,1.5),W=el.clientWidth,H=el.clientHeight;if(!W||!H)return;
  const w=Math.round(W*dpr),h=Math.round(H*dpr);
  const src=document.createElement('canvas');src.width=w;src.height=h;const sc=src.getContext('2d');
  seed=name.length*97+11;S[name](sc,w,h);
  const img=sc.getImageData(0,0,w,h).data;
  let cv=el.querySelector('canvas');if(!cv){cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');el.append(cv)}
  cv.width=w;cv.height=h;const c=cv.getContext('2d');
  const s0=name.length*13+(kind==='far'?3:5),amp=(kind==='far'?28:22)*dpr,top=(kind==='far'?14:18)*dpr;
  const outer=torn(w,top,amp,s0),inner=torn(w,top+11*dpr,amp*.8,s0+1);
  const shape=pts=>{c.beginPath();c.moveTo(-10,h+10);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(w+10,h+10);c.closePath()};
  c.clearRect(0,0,w,h);c.save();c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=30*dpr;c.shadowOffsetY=-6*dpr;shape(outer);c.fillStyle=kind==='far'?'#86806f':'#efe4cf';c.fill();c.restore();
  shape(inner);c.save();c.clip();c.fillStyle=kind==='far'?'#181715':'#0f0e0d';c.fillRect(0,0,w,h);
  const step=Math.max(4,Math.round((kind==='far'?5:6)*dpr)),fr=.018/dpr,ph=s0;
  c.fillStyle=kind==='far'?'#7b7568':'#efe4cf';
  for(let y=step/2;y<h;y+=step){
    const up=[],dn=[];
    for(let x=0;x<=w;x+=3){const xi=Math.min(w-1,x),yi=Math.min(h-1,y|0),i=(yi*w+xi)*4;
      let l=(img[i]*.3+img[i+1]*.59+img[i+2]*.11)/255;l=Math.pow(l,1.2)+(rnd()-.5)*.08;
      const t=Math.max(0,Math.min(1,l))*step*.92,wv=Math.sin(x*fr+y*.035+ph)*2.2*dpr+Math.sin(x*fr*3.1+y*.01)*1.1*dpr;
      up.push(x,y+wv-t/2);dn.push(x,y+wv+t/2)}
    c.beginPath();c.moveTo(up[0],up[1]);for(let k=2;k<up.length;k+=2)c.lineTo(up[k],up[k+1]);for(let k=dn.length-2;k>=0;k-=2)c.lineTo(dn[k],dn[k+1]);c.fill()}
  c.restore();
}
const layers=[...document.querySelectorAll('.layer')];
const paintAll=()=>layers.forEach(paint);
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(paintAll,250)});
(document.fonts?document.fonts.ready:Promise.resolve()).then(paintAll);

/* swallows */
false&&document.querySelectorAll('.stage').forEach((st,i)=>{if(st.closest('.strip'))return;for(let k=0;k<2;k++){const b=document.createElementNS('http://www.w3.org/2000/svg','svg');b.setAttribute('viewBox','0 0 110 76');b.setAttribute('class','bird');b.setAttribute('aria-hidden','true');b.innerHTML='<use href="#sw"/>';b.dataset.k=k;b.style.top=(18+k*14+(i%3)*6)+'vh';b.style.left='0';if(k)b.style.width='50px';st.append(b)}});

/* scroll choreography */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const GS=!!(window.gsap&&window.ScrollTrigger)&&!reduce;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=t=>1-Math.pow(1-clamp(t),3);
const secs=[...document.querySelectorAll('.ch,.strip')];
const bar=document.getElementById('bar'),track=document.getElementById('track');
function frame(){
  const vh=innerHeight;
  for(const s of secs){
    const r=s.getBoundingClientRect();if(r.bottom<-50||r.top>vh+50)continue;
    const p=clamp(-r.top/(r.height-vh));
    if(s.classList.contains('strip')){const max=track.scrollWidth-innerWidth+40,q=clamp((p-.07)/.88),tx=q*q*(3-2*q)*Math.max(0,max);track.style.transform=`translate3d(${-tx}px,0,0)`;window.__tl&&window.__tl(tx);continue}
    const far=s.querySelector('.far'),near=s.querySelector('.near');
    const hero=s.classList.contains('hero');
    s.querySelectorAll('.print').forEach((pr,j)=>{const q=ease((hero?.25+p*1.4:p*1.5-.05)-j*.12);pr.style.transform=`translate3d(0,${(1-q)*115-Math.max(0,p-.6)/.4*(hero?72:64)}%,0) rotate(${(1-q)*(j?-7:5)+(j?-3:-1.2)}deg)`;const im=pr.firstElementChild;im.style.transform=`scale(${1.14-q*.1-p*.04})`});
    const pf=hero?.35+p*1.2:p*1.6,pn=hero?.15+p*1.3:p*1.35-.12;
    if(far)far.style.transform=`translate3d(0,${(1-ease(pf))*42+58-Math.max(0,p-.6)/.4*54}%,0)`;
    if(near)near.style.transform=`translate3d(0,${(1-ease(pn))*105}%,0)`;
    if(!GS){const ws=s.querySelectorAll('.w>span');const tp=hero?1:ease((p+.02)*4);
    ws.forEach((w,i)=>{const q=clamp(tp*1.4-i*.12);w.style.transform=`translate3d(0,${(1-q)*105}%,0)`});
    const nt=s.querySelector('.note');if(nt){const q=ease((p-(hero?.02:.3))*4);nt.style.opacity=q;nt.style.transform=`translate3d(0,${(1-q)*40-p*60}px,0) rotate(${-3+q*2.2}deg)`}}
    s.querySelectorAll('.bird').forEach(b=>{const k=+b.dataset.k;const x=(p*1.3-.15-k*.1)*(innerWidth+120);b.style.transform=`translate3d(${x}px,${Math.sin(p*9+k)*30-p*80}px,0) rotate(${(k?-1:1)*(p*140-40)+Math.sin(p*9+k)*8}deg)${k?' scaleX(-1)':''}`});
  }
  const doc=document.documentElement;bar.style.transform=`scaleX(${scrollY/(doc.scrollHeight-innerHeight)})`;
}
if(reduce){{const I=document.getElementById('intro');if(I)I.remove();}document.querySelectorAll('video').forEach(v=>{v.removeAttribute('autoplay');try{v.pause()}catch(e){}});document.querySelectorAll('.w>span').forEach(w=>w.style.transform='none');document.querySelectorAll('.note').forEach(n=>{n.style.opacity=1;n.style.transform='none'});document.querySelectorAll('.layer,.print').forEach(l=>l.style.transform='none');addEventListener('scroll',()=>{const s=document.querySelector('.strip'),r=s.getBoundingClientRect();const p=clamp(-r.top/(r.height-innerHeight));const tx=p*Math.max(0,track.scrollWidth-innerWidth+40);track.style.transform=`translateX(${-tx}px)`;window.__tl&&window.__tl(tx)},{passive:true})}
else{
  let lenis=null;try{if(window.Lenis)lenis=new Lenis({lerp:.085,smoothWheel:true})}catch(e){lenis=null}
  window.__lenis=lenis;
  if(GS){
    gsap.registerPlugin(ScrollTrigger);document.documentElement.classList.add('gs');
    if(lenis){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
    gsap.ticker.add(frame);
    /* split every title word into letters */
    document.querySelectorAll('.split .w>span').forEach(w=>{const wr=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(wd=>{if(!wd)return;if(/^\s+$/.test(wd)){f.append(' ');return}const g=document.createElement('span');g.className='wd';[...wd].forEach(ch=>{const e=document.createElement('span');e.className='c';e.textContent=ch;g.append(e)});f.append(g)});c.replaceWith(f)}else if(c.nodeType===1)wr(c)})};wr(w)});
    document.querySelectorAll('.note').forEach(n=>{n.style.opacity='';n.style.transform=''});
    /* floating paper: each note sits in a wrapper that drifts on its own slow rhythm */
    document.querySelectorAll('.note').forEach((n,i)=>{const f=document.createElement('div');f.className='float';n.parentNode.insertBefore(f,n);f.append(n);
      gsap.to(f,{y:-12-(i%3)*3,x:(i%2?4:-4),rotation:(i%2?1.4:-1.2),duration:2.6+(i%4)*.45,ease:'sine.inOut',yoyo:true,repeat:-1,delay:-(i*.7)})});
    document.querySelectorAll('.tix').forEach((t,i)=>gsap.to(t,{y:'-=9',duration:2.2+(i%5)*.3,ease:'sine.inOut',yoyo:true,repeat:-1,delay:-(i*.5)}));
    document.querySelectorAll('.ch').forEach(sec=>{
      const hero=sec.classList.contains('hero'),chars=sec.querySelectorAll('.ttl .c'),yr=sec.querySelector('.yr'),note=sec.querySelector('.note'),copy=sec.querySelector('.copy');
      const tl=gsap.timeline(hero?{paused:true}:{scrollTrigger:{trigger:sec,start:'top 62%',toggleActions:'play none none reverse'}});if(hero)window.__heroTl=tl;
      tl.from(yr,{y:22,opacity:0,duration:.9,ease:'power3.out'})
        .from(chars,{yPercent:118,rotate:7,duration:1.25,ease:'expo.out',stagger:{each:.03}},'<.08');
      if(note){if(hero)tl.fromTo(note,{y:90,rotate:-8,opacity:0},{y:0,rotate:-1.2,opacity:1,duration:1.2,ease:'power3.out'},'-=.7');
        else gsap.fromTo(note,{y:90,rotate:-8,opacity:0},{y:0,rotate:-1.2,opacity:1,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:sec,start:'top -12%',toggleActions:'play none none reverse'}});}
      gsap.to(copy.querySelectorAll('.yr,.ttl'),{y:()=>innerWidth<760?-20:-70,ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:'bottom 100%',scrub:true}});
    });
    /* intro: real footage of two gloves colliding (65 frames on a canvas), then the paper tears away to the hero */
    {const I=document.getElementById('intro');if(I){document.documentElement.classList.add('intro-on');I.style.animation='none';window.__inert(true,I,document.querySelector('.top'));if(lenis)lenis.stop();
      const cv=document.getElementById('introCv'),cx=cv.getContext('2d'),N=38,HIT=9,FPS=24,T_HIT=.8,READY_AT=14,imgs=[];window.__HIT_MS=T_HIT*1000;let n=0,finished=false,started=false;
      const bar=I.querySelector('.load i'),edge=I.querySelector('.iedge'),rcq=q=>I.querySelector('.rcard '+q),rc={k:rcq('.rc-k'),t:rcq('.rc-t'),b:rcq('.rc-t b'),e:rcq('.rc-t em'),rw:rcq('.rc-r'),l:I.querySelectorAll('.rcard .rc-r i'),r:rcq('.rc-r span'),band:I.querySelector('.rcwrap')};
      const reveal=()=>{if(finished)return;finished=true;
        /* the page's first full frame (scroll unlock, layer paints, texture uploads) costs ~100 ms: do it while the round card holds still and covers the screen, not while the hero animates */
        const wake=()=>{document.documentElement.classList.remove('intro-on');window.__inert(false,I);if(lenis)lenis.start()};
        gsap.timeline({onComplete:()=>{wake();I.style.pointerEvents='none';I.style.visibility='hidden';/* hides its vignette too *//* removing the intro costs a frame: do it once the hero has finished arriving */setTimeout(()=>{(window.requestIdleCallback||setTimeout)(()=>I.remove())},2600)}})
          .call(()=>{if(AC&&window.SND.on){const t=AC.currentTime+.05;window.SND.bell(t);calm(AC,t+.6);window.SND.deferMusic=false;setTimeout(()=>{if(window.SND.on&&!window.SND.src)window.SND.play(0,5)},1400)}else if(window.SND)window.SND.deferMusic=false},null,0)
          .call(()=>{edge.style.animation='none'},null,0)
          .set(rc.k,{opacity:0,y:14}).set(rc.b,{yPercent:105}).set(rc.e,{yPercent:110,opacity:0}).set(rc.l,{scaleX:0}).set(rc.r,{opacity:0}).set(rc.band,{yPercent:100})
          .to(edge,{yPercent:0,y:()=>-innerHeight*.5,duration:.7,ease:'expo.out'},0)
          .to(edge,{y:()=>-innerHeight-2,duration:.42,ease:'power2.inOut'},'+=.02')
          .call(()=>{I.style.background='transparent';[...I.children].forEach(c=>{if(c!==edge)c.style.visibility='hidden'})})
          .to(rc.k,{opacity:1,y:0,duration:.6,ease:'power3.out'},'-=.25')
          .to(rc.b,{yPercent:0,duration:.8,ease:'expo.out'},'<.05')
          .to(rc.e,{yPercent:0,opacity:1,duration:.9,ease:'expo.out'},'<.12')
          .to(rc.l,{scaleX:1,duration:.7,ease:'power3.out'},'<.2')
          .to(rc.r,{opacity:1,duration:.5},'<.1')
          .to(rc.band,{yPercent:0,duration:1.1,ease:'expo.out'},'<-.6')
          /* one clean lift: the card, its text and the hills band ride up with the curtain, nothing fades */
          .call(wake,null,'+=.15')
          .call(()=>{window.__heroTl&&window.__heroTl.play()},null,'+=.6')
          .to(edge,{y:()=>-(innerHeight*2+edge.offsetHeight+4),duration:1,ease:'power3.inOut'},'<.1')};
      const fit=()=>{const d=Math.min(devicePixelRatio||1,1.5),W=Math.round(cv.clientWidth*d),H=Math.round(cv.clientHeight*d);if(W&&H&&(cv.width!==W||cv.height!==H)){cv.width=W;cv.height=H}};
      const ok=k=>{const im=imgs[k];return im&&im.complete&&im.naturalWidth};
      const put=(im,a)=>{const W=cv.width,H=cv.height,r=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*r,h=im.naturalHeight*r;cx.globalAlpha=a;cx.drawImage(im,(W-w)/2,(H-h)/2,w,h);cx.globalAlpha=1};
      /* fractional frame: blend the two nearest frames so slowed-down motion stays smooth; fall back to the last loaded frame */
      const draw=f=>{fit();let i=Math.max(0,Math.min(N-1,Math.floor(f))),t=f-i,j=i;while(j>0&&!ok(j))j--;if(!ok(j))return;put(imgs[j],1);if(j===i&&t>.02&&i+1<N&&ok(i+1))put(imgs[i+1],t)};
      const play=()=>{if(started)return;started=true;gsap.to('#intro .load',{opacity:0,duration:.3});gsap.to(cv,{opacity:1,duration:.35});
        const st={f:0};gsap.timeline({onComplete:reveal})
          .to(st,{f:HIT,duration:T_HIT,ease:'sine.in',onUpdate:()=>draw(st.f)})
          .to(st,{f:N-1,duration:1.05,ease:'sine.out',onUpdate:()=>draw(st.f)})
          .to('#intro .flashI',{opacity:1,duration:.05},T_HIT).to('#intro .flashI',{opacity:0,duration:.5,ease:'power2.out'},T_HIT+.05)
          .fromTo(cv,{scale:1},{keyframes:{scale:[1.06,.99,1.02,1]},duration:.45,ease:'power2.out'},T_HIT)
          .fromTo(cv,{x:0},{keyframes:{x:[16,-12,8,-4,0]},duration:.35,ease:'none'},T_HIT)};
      let AC=null;
      const sfx=()=>{AC=window.SND.init();if(AC){window.SND.deferMusic=true;window.SND.setOn(true)}};
      const out=ac=>window.SND&&window.SND.master||ac.destination;
      /* before impact: a held breath, two heartbeats, leather creak */
      const tension=(ac,t,d)=>{const s=noise(ac,d+.1),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(1300,t+d);f.Q.value=.9;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+d*.85);g.gain.linearRampToValueAtTime(0,t+d);s.connect(f).connect(g).connect(out(ac));s.start(t);s.stop(t+d+.1);
        [0,.42].forEach((o,k)=>{const b=ac.createOscillator(),bg=ac.createGain();b.type='sine';b.frequency.setValueAtTime(62,t+o);b.frequency.exponentialRampToValueAtTime(38,t+o+.16);bg.gain.setValueAtTime(0,t+o);bg.gain.linearRampToValueAtTime(.45-k*.1,t+o+.015);bg.gain.exponentialRampToValueAtTime(.001,t+o+.22);b.connect(bg).connect(out(ac));b.start(t+o);b.stop(t+o+.25)});
        const c=noise(ac,.12),cf=ac.createBiquadFilter(),cg=ac.createGain();cf.type='bandpass';cf.frequency.value=2600;cf.Q.value=6;cg.gain.setValueAtTime(0,t+d*.55);cg.gain.linearRampToValueAtTime(.05,t+d*.55+.03);cg.gain.exponentialRampToValueAtTime(.001,t+d*.55+.12);c.connect(cf).connect(cg).connect(out(ac));c.start(t+d*.55);c.stop(t+d*.55+.13)};
      /* at impact: a deep body under the punch */
      const sub=(ac,t)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(70,t);o.frequency.exponentialRampToValueAtTime(28,t+.9);g.gain.setValueAtTime(.8,t);g.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(g).connect(out(ac));o.start(t);o.stop(t+1.25)};
      /* after the bell: wind and a few distant birds while the score fades in */
      const calm=(ac,t)=>{const w=noise(ac,14),wf=ac.createBiquadFilter(),wg=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain();wf.type='lowpass';wf.frequency.value=480;lfo.frequency.value=.13;lg.gain.value=180;lfo.connect(lg).connect(wf.frequency);
        wg.gain.setValueAtTime(0,t);wg.gain.linearRampToValueAtTime(.16,t+2.5);wg.gain.linearRampToValueAtTime(.05,t+9);wg.gain.linearRampToValueAtTime(0,t+14);w.connect(wf).connect(wg).connect(out(ac));w.start(t);w.stop(t+14);lfo.start(t);lfo.stop(t+14);
        [1.6,2.05,4.3,4.6,7.2].forEach((o,k)=>{const b=ac.createOscillator(),g=ac.createGain(),f0=3200+((k*733)%900);b.type='sine';b.frequency.setValueAtTime(f0,t+o);b.frequency.exponentialRampToValueAtTime(f0*1.35,t+o+.07);b.frequency.exponentialRampToValueAtTime(f0*.9,t+o+.13);g.gain.setValueAtTime(0,t+o);g.gain.linearRampToValueAtTime(.025,t+o+.02);g.gain.exponentialRampToValueAtTime(.001,t+o+.15);b.connect(g).connect(out(ac));b.start(t+o);b.stop(t+o+.16)})};
      const noise=(ac,dur)=>{const b=ac.createBuffer(1,Math.ceil(ac.sampleRate*dur),ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource();s.buffer=b;return s};
      const whoosh=(ac,t)=>{const s=noise(ac,.45),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(400,t);f.frequency.exponentialRampToValueAtTime(2400,t+.34);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.28);g.gain.exponentialRampToValueAtTime(.001,t+.42);s.connect(f).connect(g).connect(window.SND&&window.SND.master||ac.destination);s.start(t);s.stop(t+.45)};
      const punch=(ac,t,v=1)=>{const o=ac.createOscillator(),og=ac.createGain();o.type='sine';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+.22);og.gain.setValueAtTime(.95*v,t);og.gain.exponentialRampToValueAtTime(.001,t+.45);o.connect(og).connect(window.SND&&window.SND.master||ac.destination);o.start(t);o.stop(t+.5);
        const s=noise(ac,.18),f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.setValueAtTime(3200,t);f.frequency.exponentialRampToValueAtTime(300,t+.14);g.gain.setValueAtTime(.8*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);s.connect(f).connect(g).connect(window.SND&&window.SND.master||ac.destination);s.start(t);s.stop(t+.18);
        const c=noise(ac,.06),cf=ac.createBiquadFilter(),cg=ac.createGain();cf.type='highpass';cf.frequency.value=1800;cg.gain.setValueAtTime(.45*v,t);cg.gain.exponentialRampToValueAtTime(.001,t+.05);c.connect(cf).connect(cg).connect(window.SND&&window.SND.master||ac.destination);c.start(t);c.stop(t+.06)};
      const dust=(ac,t)=>{const s=noise(ac,1.2),f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=900;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+1.1);s.connect(f).connect(g).connect(window.SND&&window.SND.master||ac.destination);s.start(t);s.stop(t+1.2)};
      const tt=I.querySelector('.it-t');
      {const wr=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{if(ch===' '){f.append(' ');return}const e=document.createElement('span');e.className='il';e.textContent=ch;f.append(e)});c.replaceWith(f)}else wr(c)})};wr(tt)}
      const ils=[...tt.querySelectorAll('.il')];
      gsap.from(ils,{yPercent:110,opacity:0,rotate:6,duration:1.1,ease:'expo.out',stagger:.045,delay:.15});
      gsap.set('#intro .iedge',{yPercent:110,animation:'none'});
      const blast=()=>{gsap.to(tt,{opacity:0,scale:1.03,filter:'blur(3px)',duration:.4,ease:'power2.out'})};
      const enter=I.querySelector('.enter');
      const ready=()=>{gsap.to('#intro .load',{opacity:0,duration:.3});draw(0);gsap.to(cv,{opacity:1,duration:.5});gsap.to(enter,{autoAlpha:1,y:0,duration:.6,ease:'power3.out',delay:.2});enter.querySelector('.go').focus({preventScroll:true})};
      gsap.set(enter,{y:20});
      enter.addEventListener('click',e=>{const b=e.target.closest('.go');if(!b||started)return;if(b.classList.contains('snd')){sfx();if(AC&&AC.state==='suspended')AC.resume()}
        gsap.to(enter,{autoAlpha:0,y:-10,duration:.3});blast();
        if(AC){const t0=AC.currentTime+.02;tension(AC,t0,T_HIT);whoosh(AC,t0+T_HIT-.38);punch(AC,t0+T_HIT);sub(AC,t0+T_HIT);dust(AC,t0+T_HIT+.05)}
        play()});
      for(let k=1;k<=N;k++){const im=new Image();im.decoding='async';im.onload=im.onerror=()=>{n++;bar.style.transform='scaleX('+Math.min(1,n/READY_AT)+')';if(n===READY_AT)ready()};im.src='frames/in'+(window.__SMALL?'-s':'')+'/'+String(k).padStart(3,'0')+'.webp';imgs.push(im)}
      gsap.delayedCall(8,()=>{if(n<READY_AT)ready()});
}}
    const eh=document.querySelectorAll('.end .c');
    gsap.from(eh,{yPercent:118,rotate:7,duration:1.25,ease:'expo.out',stagger:.025,scrollTrigger:{trigger:'.end',start:'top 70%',toggleActions:'play none none reverse'}});
    gsap.from('.grid>div',{y:40,opacity:0,duration:1,ease:'power3.out',stagger:.1,scrollTrigger:{trigger:'.grid',start:'top 85%'}});
    gsap.from('.strip h2',{y:60,opacity:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:'.strip',start:'top 70%',toggleActions:'play none none reverse'}});
  }else{
    {const I=document.getElementById('intro');if(I)I.remove();}
    const loop=t=>{if(lenis)lenis.raf(t);frame();requestAnimationFrame(loop)};requestAnimationFrame(loop);
  }
}
}



window.__FIN_N=76;

/* the baseline lift only applies when the italic word shares a line with capitals */
{const mark=()=>document.querySelectorAll('.w').forEach(w=>{if(!w.querySelector('em.s'))return;w.classList.remove('nl');let p=w.previousElementSibling;while(p&&!p.classList.contains('w'))p=p.previousElementSibling;
  if(!p||Math.abs(p.getBoundingClientRect().top-w.getBoundingClientRect().top)>p.getBoundingClientRect().height*.5)w.classList.add('nl')});
 (document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{mark();setTimeout(mark,600)});let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(mark,200)});}
/* sound mix */
/* feed the mix: overall page progress, and how far into the closing film */
{const fin=document.querySelector('.finale');const upd=()=>{if(!window.SND||!SND.on)return;const d=document.documentElement,page=Math.min(1,scrollY/Math.max(1,d.scrollHeight-innerHeight));let f=0;if(fin){const r=fin.getBoundingClientRect();f=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)))}SND.update(page,f)};
 if(window.gsap)gsap.ticker.add(upd);else setInterval(upd,100);
 const b=document.getElementById('sndBtn');if(b)b.addEventListener('click',()=>SND.setOn(!SND.on));}
/* closing film: frames follow the scroll, then the thank-you rises */
{const sec=document.querySelector('.finale'),cv=document.getElementById('finCv');if(sec&&cv){const cx=cv.getContext('2d'),N=window.__FIN_N||0,imgs=[];let last=-1,loaded=false;
 const t=sec.querySelector('.fin-t');{const wr=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(wd=>{if(!wd)return;if(/^\s+$/.test(wd)){f.append(' ');return}const g=document.createElement('span');g.className='wd';[...wd].forEach(ch=>{const e=document.createElement('span');e.className='fc';e.textContent=ch;g.append(e)});f.append(g)});c.replaceWith(f)}else wr(c)})};wr(t)}
 const chars=[...t.querySelectorAll('.fc')];
 const draw=k=>{const im=imgs[k];if(!im||!im.complete||!im.naturalWidth)return false;const d=Math.min(devicePixelRatio||1,1.5),W=Math.round(cv.clientWidth*d),H=Math.round(cv.clientHeight*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
   const r=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*r,h=im.naturalHeight*r;cx.drawImage(im,(W-w)/2,(H-h)/2,w,h);return true};
 const load=()=>{if(loaded||!N)return;loaded=true;for(let k=1;k<=N;k++){const im=new Image();im.decoding='async';im.src='frames/fin'+(window.__SMALL?'-s':'')+'/'+String(k).padStart(3,'0')+'.webp?v=3';im.onload=()=>{if(k===1&&last<0){draw(0);last=0}};imgs.push(im)}};
 new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){load();o.disconnect()}},{rootMargin:'200% 0px'}).observe(sec);
 const tick=()=>{const r=sec.getBoundingClientRect(),vh=innerHeight;if(r.bottom<0||r.top>vh)return;const p=Math.max(0,Math.min(1,-r.top/(r.height-vh)));
   const k=Math.min(N-1,Math.round(Math.min(1,p/.8)*(N-1)));if(k!==last&&draw(k))last=k;
   const ln=sec.querySelectorAll('.fin-lines p'),yr=sec.querySelector('.fin-yr');
   ln.forEach((l,i)=>{const a=Math.max(0,Math.min(1,(p-(.12+i*.13))/.08)),out=Math.max(0,Math.min(1,(p-.58)/.06));const o=a*(1-out);l.style.opacity=o;l.style.transform=`translateY(${(1-a)*24-out*20}px)`});
   if(yr){yr.style.opacity=Math.max(0,Math.min(1,(p-.62)/.06))}
   const q=Math.max(0,Math.min(1,(p-.64)/.22));chars.forEach((c,i)=>{const e=Math.max(0,Math.min(1,q*1.6-i*.04));const o=1-Math.pow(1-e,3);c.style.transform=`translateY(${(1-o)*110}%) rotate(${(1-o)*7}deg)`;c.style.opacity=o})};
 if(window.gsap)gsap.ticker.add(tick);else{const L=()=>{tick();requestAnimationFrame(L)};requestAnimationFrame(L)}
 addEventListener('resize',()=>{last=-1});}}
/* fight pages: a ticket grows into a full-screen page */
{const fights=window.__fights||[];const F=document.getElementById('fight');if(F){const img=F.querySelector('#fgImg'),$=id=>F.querySelector('#'+id);let cur=-1,lastT=null,busy=false;
 const fill=i=>{const f=fights[i];cur=i;img.src='frames/'+f[6]+'.webp?v=4';img.dataset.fx=f[9]!=null?f[9]:.5;img.style.objectPosition=(f[9]!=null?f[9]*100:50)+'% 50%';img.alt='Against '+f[1]+', '+f[3]+' '+f[0].slice(-4)+(f[8]?'. '+f[8]:'');$('fgMeta').textContent=f[0]+' · '+f[3];$('fgName').textContent=f[1];
   const r=$('fgRes');r.textContent=f[2];r.className='r'+(f[5]?' gold':'');$('fgMean').textContent=f[4];$('fgStory').textContent=f[7];{const st=$('fgStory');if(f[8]){const b=document.createElement('b');b.className='mo';b.textContent=f[8];st.prepend(b)}}$('fgCount').textContent=String(i+1).padStart(2,'0')+' / '+fights.length};
 const rectClip=el=>{const r=el.getBoundingClientRect(),W=innerWidth,H=innerHeight;return `inset(${Math.max(0,r.top)}px ${Math.max(0,W-r.right)}px ${Math.max(0,H-r.bottom)}px ${Math.max(0,r.left)}px round 4px)`};
 const G=!!window.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
 const lenisOf=()=>window.__lenis;
 const open=(i,t)=>{if(busy)return;busy=true;lastT=t;fill(i);F.hidden=false;window.__inert(true,F);document.documentElement.classList.add('fg-open');lenisOf()&&lenisOf().stop();
   const done=()=>{busy=false;F.querySelector('.fg-x').focus({preventScroll:true})};
   if(!G){F.style.clipPath='none';done();return}
   gsap.timeline({onComplete:done})
    .fromTo(F,{clipPath:rectClip(t)},{clipPath:'inset(0px 0px 0px 0px round 0px)',duration:.85,ease:'expo.inOut'})
    .fromTo(img,{scale:1.35},{scale:1.16,duration:1.4,ease:'expo.out'},0)
    .fromTo(F.querySelectorAll('.fg-meta,#fgName,.fg-row,#fgStory,.fg-nav'),{y:40,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',stagger:.07},.45)};
 const close=()=>{if(busy||F.hidden)return;busy=true;const t=document.querySelector('.tix[data-i="'+cur+'"]')||lastT;
   const end=()=>{F.hidden=true;window.__inert(false);document.documentElement.classList.remove('fg-open');t&&G&&gsap.to(t,{rotationX:0,rotationY:0,z:0,scale:1,duration:1,ease:'elastic.out(1,.6)',overwrite:true});lenisOf()&&lenisOf().start();busy=false;t&&t.focus({preventScroll:true})};
   if(!G){end();return}
   gsap.timeline({onComplete:end}).to(F.querySelectorAll('.fg-body > *:not(.fg-top)'),{opacity:0,y:-20,duration:.25,stagger:.03}).to(F,{clipPath:rectClip(t),duration:.7,ease:'expo.inOut'},.15)};
 const step=d=>{if(busy)return;const n=(cur+d+fights.length)%fights.length;
   if(!G){fill(n);return}busy=true;const parts=F.querySelectorAll('.fg-meta,#fgName,.fg-row,#fgStory');
   window.__glDir&&window.__glDir(d);const glOn=document.documentElement.classList.contains('webgl');
   gsap.timeline({onComplete:()=>{busy=false}}).to(parts,{opacity:0,x:-30*d,duration:.25,stagger:.03}).to(img,{opacity:glOn?1:0,duration:.25},0)
     .add(()=>fill(n)).fromTo(img,{opacity:glOn?1:0,scale:glOn?1.24:1.3},{opacity:1,scale:1.16,duration:1.1,ease:'expo.out'}).fromTo(parts,{opacity:0,x:30*d},{opacity:1,x:0,duration:.6,ease:'power3.out',stagger:.05},'<.1')};
 document.getElementById('track').addEventListener('click',e=>{const t=e.target.closest('.tix');if(!t)return;
   /* lift the ticket by the point that was clicked, hinged on the opposite edge, then open from it */
   if(G&&!busy&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&e.clientX){const r=t.getBoundingClientRect(),px=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),py=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
     gsap.to(t,{transformOrigin:((1-px)*100)+'% '+((1-py)*100)+'%',transformPerspective:700,rotationY:-(px-.5)*34,rotationX:(py-.5)*28,z:60,scale:1.04,duration:.3,ease:'power2.out',overwrite:true,onComplete:()=>open(+t.dataset.i,t)})}
   else open(+t.dataset.i,t)});
 document.getElementById('track').addEventListener('keydown',e=>{const t=e.target.closest('.tix');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(+t.dataset.i,t)}});
 F.querySelector('.fg-x').addEventListener('click',close);F.querySelector('.fg-prev').addEventListener('click',()=>step(-1));F.querySelector('.fg-next').addEventListener('click',()=>step(1));
 addEventListener('keydown',e=>{if(F.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
}}
/* opener: a 76-frame sequence drawn on a canvas. It "breathes": the camera glides forward, eases to a stop, drifts back and eases again, with neighbouring frames blended, so there is never a cut or a dissolve. Paused while off-screen. */
{const cv=document.getElementById('opener');if(cv){const c=cv.getContext('2d'),N=76,imgs=[];let loaded=0,start=0;
 const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const draw=(im,a=1)=>{if(im&&im.complete&&im.naturalWidth){c.globalAlpha=a;c.drawImage(im,0,0,cv.width,cv.height);c.globalAlpha=1}};
 /* the landscape frames load only once the visitor enters, so the title screen is light */
 const load=()=>{if(imgs.length)return;for(let i=1;i<=N;i++){const im=new Image();im.decoding='async';im.onload=()=>{loaded++;if(i===1)draw(im);if(loaded===N&&!red){start=performance.now();if(!running){running=true;requestAnimationFrame(tick)}}};im.src='frames/op'+(window.__SMALL?'-s':'')+'/'+String(i).padStart(3,'0')+'.webp';imgs.push(im)}};
 {const gos=document.querySelectorAll('#intro .go');if(gos.length&&document.getElementById('intro'))gos.forEach(b=>b.addEventListener('click',load,{once:true}));else load()}
 let vis=true,last=-1,running=false;
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&loaded===N&&!red&&!running){running=true;requestAnimationFrame(tick)}},{rootMargin:'120px'}).observe(cv);
 const CYCLE=2*(N-1)/15*1.3;
 const tick=now=>{if(!vis){running=false;return}running=true;
   const ph=((now-start)/1000)/CYCLE*Math.PI*2,pos=(1-Math.cos(ph))/2*(N-1);
   if(Math.abs(pos-last)>.01){last=pos;const f=Math.floor(pos),t=pos-f;draw(imgs[f]);if(t>.01&&f+1<N)draw(imgs[f+1],t)}
   requestAnimationFrame(tick)};}}

/* WebGL layer: one shared context renders shader effects into the prints, the fight tickets and the fight-page image */
{const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const G=document.createElement('canvas');const gl=!reduce&&(G.getContext('webgl',{premultipliedAlpha:false,antialias:false})||null);
 if(gl){document.documentElement.classList.add('webgl');
 const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
 const HEAD='precision highp float;varying vec2 v;uniform vec2 res;uniform vec2 mouse;uniform float hover,vel,time;float rnd(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}float noise(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x),f.y);}';
 /* picture: paper bend on scroll, mouse ripple, speed RGB split, grain, sheen */
 const FS_IMG=HEAD+'uniform sampler2D tex,prev;uniform vec2 isz;uniform float zoom,trans,tdir,usePrev,foc;vec2 cover(vec2 u){float ra=res.x/res.y,ia=isz.x/isz.y;vec2 s=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);vec2 sc=s/zoom;return (u-.5)*sc+.5+vec2((foc-.5)*max(0.,1.-sc.x),0.);}'+
  'void main(){vec2 uv=v;float bend=sin(uv.x*3.14159)*vel;uv.y+=bend*.05;uv.x+=sin(uv.y*3.14159)*vel*.012;'+
  'vec2 d=uv-mouse;float ds=length(d*vec2(res.x/res.y,1.));float rip=hover*.010*sin(ds*38.-time*5.)*exp(-ds*5.);uv+=normalize(d+1e-4)*rip;'+
  'float pk=sin(trans*3.14159)*usePrev;float nz=noise(v*vec2(5.,3.))*.65+noise(v*14.)*.35;'+
  'vec2 c=cover(vec2(uv.x-tdir*(1.-trans)*.22*nz*usePrev,1.-uv.y));float sh=.0012+abs(vel)*.012+hover*.0015+pk*.007;'+
  'vec3 col=vec3(texture2D(tex,c+vec2(sh,0.)).r,texture2D(tex,c).g,texture2D(tex,c-vec2(sh,0.)).b);'+
  'if(usePrev>.5){vec2 c2=cover(vec2(uv.x+tdir*trans*.22*nz,1.-uv.y));vec3 o=vec3(texture2D(prev,c2+vec2(sh,0.)).r,texture2D(prev,c2).g,texture2D(prev,c2-vec2(sh,0.)).b);'+
  'float x=tdir>0.?v.x:1.-v.x;float e=trans*1.5-.25;float m=smoothstep(e-.12,e+.12,x*.7+nz*.3);col=mix(col,o,m);col+=pk*.06;}'+
  'col+=hover*.10*exp(-ds*3.5);col+=(rnd(v*res+fract(time*7.))-.5)*.05;gl_FragColor=vec4(col,1.);}';
 /* ticket: living paper with fibres and a light that follows the pointer */
 const FS_PAPER=HEAD+'void main(){vec2 uv=v;vec2 q=uv*res/90.;float n=noise(q*3.)*.5+noise(q*9.)*.3+noise(vec2(q.x*40.,q.y*2.))*.2;'+
  'vec3 base=vec3(.937,.894,.812);vec3 col=base*(.94+n*.08);vec2 d=uv-mouse;float ds=length(d*vec2(res.x/res.y,1.));'+
  'col+=vec3(1.,.95,.82)*hover*.22*exp(-ds*ds*6.);col-=hover*.06*smoothstep(.2,.9,ds);'+
  'col*=1.-.12*pow(abs(uv.y-.5)*1.8,3.);col+=(rnd(uv*res+fract(time*5.))-.5)*.025;gl_FragColor=vec4(col,1.);}';
 const mk=(t,src)=>{const sh=gl.createShader(t);gl.shaderSource(sh,src);gl.compileShader(sh);return sh};
 const prog=fs=>{const pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,VS));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
   const u={};['res','mouse','hover','vel','time','tex','isz','zoom','prev','trans','tdir','usePrev','foc'].forEach(k=>u[k]=gl.getUniformLocation(pr,k));return {pr,u}};
 const PI=prog(FS_IMG),PP=prog(FS_PAPER);
 /* cloth: a pinned sheet simulated on the CPU (Verlet + distance constraints), drawn as a lit mesh. Ideas from Codrops' cloth carousel: drape from motion, spring back to flat, nothing simulated at rest */
 const CLOTH=matchMedia('(min-width:900px)').matches;
 const VS_C='attribute vec2 cp;attribute vec2 uv;attribute float lit;varying vec2 vu;varying float vl;void main(){vu=uv;vl=lit;gl_Position=vec4(cp,0.,1.);}';
 const FS_C='precision highp float;varying vec2 vu;varying float vl;uniform sampler2D tex;uniform vec2 res,isz,mouse;uniform float zoom,hover,time,foc;'+
  'float rnd(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}float noise(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x),f.y);}'+
  'vec2 cover(vec2 u){float ra=res.x/res.y,ia=isz.x/isz.y;vec2 s=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);vec2 sc=s/zoom;return (u-.5)*sc+.5+vec2((foc-.5)*max(0.,1.-sc.x),0.);}'+
  'void main(){float e=.010+.012*noise(vec2(vu.x*24.,1.))+.006*noise(vec2(vu.x*95.,7.));if(vu.y<e)discard;'+
  'vec3 col=texture2D(tex,cover(vu)).rgb*vl;col+=vec3(1.,.96,.86)*.09*smoothstep(1.03,1.22,vl);'+
  'vec2 d=(vu-mouse)*vec2(res.x/res.y,1.);col+=hover*.08*exp(-dot(d,d)*9.);'+
  'col+=(rnd(vu*res+fract(time*7.))-.5)*.045;gl_FragColor=vec4(col,1.);}';
 const PC=(()=>{const pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,VS_C));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,FS_C));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
   const u={};['tex','res','isz','mouse','zoom','hover','time','foc'].forEach(k=>u[k]=gl.getUniformLocation(pr,k));
   return {pr,u,cp:gl.getAttribLocation(pr,'cp'),uv:gl.getAttribLocation(pr,'uv'),lit:gl.getAttribLocation(pr,'lit')}})();
 const NX=18,NY=11,NV=NX*NY,BOX=[.08/1.16,.12/1.24,1-.08/1.16,1-.12/1.24];
 const cIdx=(()=>{const a=[];for(let j=0;j<NY-1;j++)for(let i=0;i<NX-1;i++){const k=j*NX+i;a.push(k,k+1,k+NX,k+1,k+NX+1,k+NX)}return new Uint16Array(a)})();
 const cIB=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,cIB);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,cIdx,gl.STATIC_DRAW);
 const cVB=gl.createBuffer(),cV=new Float32Array(NV*5);
 const clothInit=(t,W,H)=>{t.W=W;t.H=H;t.P=new Float32Array(NV*3);t.Q=new Float32Array(NV*3);t.R=new Float32Array(NV*2);
   for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=j*NX+i,x=i/(NX-1)*W,y=j/(NY-1)*H;t.R[k*2]=x;t.R[k*2+1]=y;t.P[k*3]=t.Q[k*3]=x;t.P[k*3+1]=t.Q[k*3+1]=y;t.P[k*3+2]=t.Q[k*3+2]=0}
   t.vyS=0;t.idle=0;t.lastTop=null;t.ph=(t.img.src.length%7)*.4-1.2;t.pmx=t.mx;t.pmy=t.my};
 const clothStep=t=>{const W=t.W,H=t.H,P=t.P,Q=t.Q,R=t.R,top=t.el.getBoundingClientRect().top;
   let vy=t.lastTop==null?0:top-t.lastTop;t.lastTop=top;vy=Math.max(-45,Math.min(45,vy));t.vyS+=(vy-t.vyS)*.22;
   const mvx=(t.mx-t.pmx)*W,mvy=(t.my-t.pmy)*H;t.pmx=t.mx;t.pmy=t.my;
   const active=Math.abs(t.vyS)>.08||t.h>.02||Math.abs(mvx)+Math.abs(mvy)>.5;
   if(!active&&t.idle>40)return false;
   let en=0;const sx=W*W*.035;
   for(let j=1;j<NY;j++){const fall=j/(NY-1),f2=fall*fall;for(let i=0;i<NX;i++){const k=j*NX+i,a=k*3,b=k*2;
     const vx=(P[a]-Q[a])*.9,vyy=(P[a+1]-Q[a+1])*.9,vz=(P[a+2]-Q[a+2])*.88;Q[a]=P[a];Q[a+1]=P[a+1];Q[a+2]=P[a+2];P[a]+=vx;P[a+1]+=vyy;P[a+2]+=vz;
     const u=i/(NX-1);P[a+1]-=t.vyS*.14*fall;P[a+2]+=-t.vyS*.55*f2*(.6+.4*Math.sin(u*Math.PI));P[a]+=t.vyS*.05*f2*Math.sin((u-.5)*Math.PI+t.ph);
     if(t.h>.01){const dx=P[a]-t.mx*W,dy=P[a+1]-t.my*H,g=Math.exp(-(dx*dx+dy*dy)/sx);P[a+2]-=t.h*1.4*g;P[a]+=mvx*.22*g*fall;P[a+1]+=mvy*.22*g*fall}
     P[a]+=(R[b]-P[a])*.025;P[a+1]+=(R[b+1]-P[a+1])*.025;P[a+2]*=.97;
     if(P[a+2]>W*.2)P[a+2]=W*.2;if(P[a+2]<-W*.2)P[a+2]=-W*.2;
     en+=Math.abs(P[a]-R[b])+Math.abs(P[a+1]-R[b+1])+Math.abs(P[a+2])}}
   const LX=W/(NX-1),LY=H/(NY-1);
   const sat=(k,m,L)=>{const a=k*3,b=m*3,dx=P[b]-P[a],dy=P[b+1]-P[a+1],dz=P[b+2]-P[a+2],d=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6,df=(d-L)/d;
     const wa=k<NX?0:1,wb=m<NX?0:1,ws=wa+wb;if(!ws)return;const ca=df*wa/ws,cb=df*wb/ws;P[a]+=dx*ca;P[a+1]+=dy*ca;P[a+2]+=dz*ca;P[b]-=dx*cb;P[b+1]-=dy*cb;P[b+2]-=dz*cb};
   for(let it=0;it<4;it++){for(let j=0;j<NY;j++)for(let i=0;i<NX-1;i++)sat(j*NX+i,j*NX+i+1,LX);for(let j=0;j<NY-1;j++)for(let i=0;i<NX;i++)sat(j*NX+i,(j+1)*NX+i,LY)}
   if(!active&&en<NV*.06){t.idle++;if(t.idle>40){for(let k=0;k<NV;k++){P[k*3]=Q[k*3]=R[k*2];P[k*3+1]=Q[k*3+1]=R[k*2+1];P[k*3+2]=Q[k*3+2]=0}}}else t.idle=0;
   return true};
 const clothMesh=t=>{const W=t.W,H=t.H,P=t.P,per=W*2.4,L=[-.32,-.48,.82],ll=Math.hypot(...L);
   for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=j*NX+i,a=k*3,o=k*5;
     let sx=BOX[0]+P[a]/W*(BOX[2]-BOX[0]),sy=BOX[1]+P[a+1]/H*(BOX[3]-BOX[1]);const f=per/(per-P[a+2]);sx=.5+(sx-.5)*f;sy=.5+(sy-.5)*f;
     const i0=Math.max(0,i-1),i1=Math.min(NX-1,i+1),j0=Math.max(0,j-1),j1=Math.min(NY-1,j+1),A=(j*NX+i1)*3,B=(j*NX+i0)*3,C=(j1*NX+i)*3,D=(j0*NX+i)*3;
     const ux=P[A]-P[B],uy=P[A+1]-P[B+1],uz=P[A+2]-P[B+2],wx=P[C]-P[D],wy=P[C+1]-P[D+1],wz=P[C+2]-P[D+2];
     let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;const nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;if(nz<0){nx=-nx;ny=-ny;nz=-nz}
     const lit=Math.max(.5,Math.min(1.28,(nx*L[0]+ny*L[1]+nz*L[2])/ll/(L[2]/ll)));
     cV[o]=sx*2-1;cV[o+1]=1-sy*2;cV[o+2]=i/(NX-1);cV[o+3]=j/(NY-1);cV[o+4]=lit}};
 const clothDraw=(t,w,h,time)=>{gl.enable(gl.SCISSOR_TEST);gl.scissor(0,G.height-h,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.SCISSOR_TEST);
   gl.useProgram(PC.pr);gl.bindBuffer(gl.ARRAY_BUFFER,cVB);gl.bufferData(gl.ARRAY_BUFFER,cV,gl.DYNAMIC_DRAW);
   gl.enableVertexAttribArray(PC.cp);gl.vertexAttribPointer(PC.cp,2,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(PC.uv);gl.vertexAttribPointer(PC.uv,2,gl.FLOAT,false,20,8);gl.enableVertexAttribArray(PC.lit);gl.vertexAttribPointer(PC.lit,1,gl.FLOAT,false,20,16);
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t.tex);gl.uniform1i(PC.u.tex,0);gl.uniform2f(PC.u.res,t.W,t.H);gl.uniform2f(PC.u.isz,t.img.naturalWidth,t.img.naturalHeight);
   const m=/scale\(([\d.]+)/.exec(t.img.style.transform||'');gl.uniform1f(PC.u.zoom,m?+m[1]:1.12);gl.uniform1f(PC.u.foc,.5);gl.uniform2f(PC.u.mouse,t.mx,t.my);gl.uniform1f(PC.u.hover,t.h);gl.uniform1f(PC.u.time,time);
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,cIB);gl.drawElements(gl.TRIANGLES,cIdx.length,gl.UNSIGNED_SHORT,0);
   gl.disableVertexAttribArray(PC.cp);gl.disableVertexAttribArray(PC.uv);gl.disableVertexAttribArray(PC.lit)};
 if(CLOTH&&PC)document.documentElement.classList.add('cloth-on');
 if(PI&&PP){
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const T=[];const dpr=()=>Math.min(devicePixelRatio||1,1.5);
 const track=(el,kind,img)=>{const c=document.createElement('canvas');c.className='glc '+kind;c.setAttribute('aria-hidden','true');
   const t={el,kind,img,c,ctx:c.getContext('2d'),tex:null,vis:false,mx:.5,my:.5,tx:.5,ty:.5,h:0,ht:0};
   if(kind==='img'){img.after(c)}else{el.prepend(c)}
   el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();t.tx=(e.clientX-r.left)/r.width;t.ty=(e.clientY-r.top)/r.height});
   el.addEventListener('pointerenter',()=>t.ht=1);el.addEventListener('pointerleave',()=>{t.ht=0});
   new IntersectionObserver(es=>{t.vis=es[0].isIntersecting},{rootMargin:'100px'}).observe(el);T.push(t);return t};
 const upload=t=>{const im=t.img;if(!im||!im.complete||!im.naturalWidth)return false;if(!t.tex||t.src!==im.currentSrc){if(t.fx&&t.tex){const k=t.prevTex;t.prevTex=t.tex;t.tex=k||null;t.trans=0;t.tStart=performance.now()}t.tex=t.tex||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t.tex);
   gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);t.src=im.currentSrc}return true};
 document.querySelectorAll('.print img').forEach(im=>{const t=track(im.parentElement,'img',im);if(CLOTH&&PC){t.cloth=true;t.c.classList.add('cloth')}});
 const fgImg=document.getElementById('fgImg');if(fgImg){const ft=track(fgImg.parentElement,'img',fgImg);ft.fx=true;ft.trans=1;ft.dir=1;window.__glDir=d=>{ft.dir=d}}
 const tixAdd=()=>document.querySelectorAll('.tix:not([data-gl])').forEach(x=>{x.dataset.gl=1;track(x,'paper')});tixAdd();
 /* 3D tilt for tickets */
 window.gsap&&document.querySelectorAll('.tix').forEach(x=>{x.addEventListener('pointermove',e=>{const r=x.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
   gsap.to(x,{rotationY:px*14,rotationX:-py*12,transformPerspective:900,duration:.5,ease:'power2.out',overwrite:'auto'})});
   x.addEventListener('pointerleave',()=>gsap.to(x,{rotationY:0,rotationX:0,duration:.9,ease:'elastic.out(1,.5)',overwrite:'auto'}))});
 let lastY=scrollY,vel=0,t0=performance.now();
 const frame=now=>{const time=(now-t0)/1000;const lv=window.__lenis&&typeof window.__lenis.velocity==='number'?window.__lenis.velocity:(scrollY-lastY);lastY=scrollY;
   vel+=(Math.max(-1,Math.min(1,lv/60))-vel)*.12;const D=dpr();
   for(const t of T){if(!t.vis)continue;const w=Math.max(2,Math.round(t.c.clientWidth*D)),h=Math.max(2,Math.round(t.c.clientHeight*D));if(!t.c.clientWidth)continue;
     if(t.c.width!==w||t.c.height!==h){t.c.width=w;t.c.height=h}
     if(G.width<w||G.height<h){G.width=Math.max(G.width,w);G.height=Math.max(G.height,h)}
     t.mx+=(t.tx-t.mx)*.12;t.my+=(t.ty-t.my)*.12;t.h+=(t.ht-t.h)*.08;
     const zm=t.img?((/scale\(([\d.]+)/.exec(t.img.style.transform||'')||[])[1]||''):'',sig=w+'x'+h+'|'+zm+'|'+(t.img?t.img.currentSrc+'|'+(t.img.dataset.fx||''):''),
       busy=(t.kind==='img'&&Math.abs(vel)>.002)||t.h>.003||Math.abs(t.ht-t.h)>.003||Math.abs(t.tx-t.mx)+Math.abs(t.ty-t.my)>.0015||(t.fx&&t.prevTex&&t.trans<1);
     if(t.cloth){if(!upload(t))continue;const W=t.el.clientWidth,H=t.el.clientHeight;if(!W||!H)continue;if(!t.P||t.W!==W||t.H!==H)clothInit(t,W,H);
       const moving=clothStep(t);if(!moving&&!busy&&t.sig===sig&&t.drawn)continue;t.sig=sig;t.drawn=1;clothMesh(t);gl.viewport(0,G.height-h,w,h);clothDraw(t,w,h,time);t.ctx.clearRect(0,0,w,h);t.ctx.drawImage(G,0,0,w,h,0,0,w,h);t.c.classList.add('on');continue}
     const P=t.kind==='img'?PI:PP;if(t.kind==='img'&&!upload(t))continue;
     if(!busy&&t.sig===sig&&t.drawn)continue;t.sig=sig;t.drawn=1;
     gl.useProgram(P.pr);gl.viewport(0,G.height-h,w,h);const loc=gl.getAttribLocation(P.pr,'p');gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
     gl.uniform2f(P.u.res,w,h);gl.uniform2f(P.u.mouse,t.mx,1.-t.my);gl.uniform1f(P.u.hover,t.h);gl.uniform1f(P.u.vel,t.kind==='img'?vel:0);gl.uniform1f(P.u.time,time);
     if(t.kind==='img'){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t.tex);gl.uniform1i(P.u.tex,0);gl.uniform2f(P.u.isz,t.img.naturalWidth,t.img.naturalHeight);
       const m=/scale\(([\d.]+)/.exec(t.img.style.transform||'');gl.uniform1f(P.u.zoom,m?+m[1]:1.12);if(P.u.foc)gl.uniform1f(P.u.foc,+(t.img.dataset.fx||.5))}
     if(t.kind==='img'){let tr=1;if(t.fx&&t.prevTex&&t.trans<1){const k=Math.min(1,(now-t.tStart)/1100);tr=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;t.trans=k}
       const on=t.fx&&t.prevTex&&t.trans<1?1:0;gl.uniform1f(P.u.usePrev,on);gl.uniform1f(P.u.trans,tr);gl.uniform1f(P.u.tdir,t.dir||1);
       gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,on?t.prevTex:t.tex);gl.uniform1i(P.u.prev,1);gl.activeTexture(gl.TEXTURE0)}
     gl.drawArrays(gl.TRIANGLE_STRIP,0,4);t.ctx.drawImage(G,0,0,w,h,0,0,w,h);t.c.classList.add('on')}
   requestAnimationFrame(frame)};
 requestAnimationFrame(frame);
 }}}

/* site-wide film grain: one generated noise tile on a fixed, composited layer */
{const t=document.createElement('canvas');t.width=t.height=180;const c=t.getContext('2d'),d=c.createImageData(180,180);
 for(let i=0;i<d.data.length;i+=4){const v=Math.random()<.5?0:255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=Math.random()*26}
 c.putImageData(d,0,0);const g=document.createElement('div');g.className='grainfx';g.setAttribute('aria-hidden','true');g.style.backgroundImage='url('+t.toDataURL()+')';document.body.appendChild(g)}
/* opener WebGL: the intro frames pass through a shader (smoke drift, mouse ripple, punch shockwave, RGB split, grain, vignette) */
{const I=document.getElementById('intro'),src=document.getElementById('introCv'),G=document.getElementById('introGL');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const gl=!reduce&&G&&G.getContext('webgl',{premultipliedAlpha:false,antialias:false});
 if(gl&&src){
  const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const FS='precision highp float;varying vec2 v;uniform sampler2D tex;uniform vec2 mouse,res;uniform float time,hover,spd,shock;'+
  'float rnd(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}'+
  'float nz(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x),f.y);}'+
  'void main(){vec2 uv=v;float asp=res.x/res.y;'+
  'vec2 drift=vec2(nz(uv*3.+vec2(time*.06,0.)),nz(uv*3.+vec2(0.,time*.05)+7.))-.5;uv+=drift*.012;'+
  'vec2 d=(v-mouse)*vec2(asp,1.);float r=length(d);float rip=sin(r*38.-time*5.)*exp(-r*7.)*hover;uv+=normalize(d+1e-5)*rip*.012/vec2(asp,1.);'+
  'vec2 c=(v-.5)*vec2(asp,1.);float cr=length(c);float w=shock*1.6;float ring=exp(-pow((cr-w)*9.,2.))*(1.-shock);uv-=normalize(c+1e-5)*ring*.05/vec2(asp,1.);'+
  'float sp=.0015+spd*.006+ring*.02;vec2 dir=normalize(c+1e-5)/vec2(asp,1.);'+
  'vec3 col=vec3(texture2D(tex,uv+dir*sp).r,texture2D(tex,uv).g,texture2D(tex,uv-dir*sp).b);'+
  'col+=vec3(.95,.76,.19)*exp(-r*9.)*hover*.06;'+
  'col+=(rnd(v*res+fract(time)*91.)-.5)*.07;'+
  'col*=1.-smoothstep(.45,1.05,length((v-.5)*vec2(1.15,1.)))*.55;'+
  'gl_FragColor=vec4(col,1.);}';
  const sh=(t,x)=>{const o=gl.createShader(t);gl.shaderSource(o,x);gl.compileShader(o);return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(gl.getProgramParameter(pr,gl.LINK_STATUS)){gl.useProgram(pr);
   const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
   const pl=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
   const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
   [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   const U=n=>gl.getUniformLocation(pr,n),uM=U('mouse'),uR=U('res'),uT=U('time'),uH=U('hover'),uS=U('spd'),uK=U('shock');
   let mx=.5,my=.5,tx2=.5,ty2=.5,hov=0,hovT=0,spd=0,hit=-1,lx=0,ly=0;const t0=performance.now();
   addEventListener('pointermove',e=>{const W=innerWidth,H=innerHeight,sc=Math.max(W/G.width,H/G.height),dw=G.width*sc,dh=G.height*sc;
    tx2=(e.clientX-(W-dw)/2)/dw;ty2=1-(e.clientY-(H-dh)/2)/dh;hovT=1;spd=Math.min(1,spd+Math.hypot(e.clientX-lx,e.clientY-ly)/180);lx=e.clientX;ly=e.clientY},{passive:true});
   I.querySelector('.enter').addEventListener('click',e=>{if(e.target.closest('.go')&&hit<0)hit=performance.now()+(window.__HIT_MS||375)},true);
   const loop=now=>{if(!I.isConnected||getComputedStyle(I).display==='none'||getComputedStyle(I).visibility==='hidden'){G.width=G.height=1;return}
    if(G.width!==src.width||G.height!==src.height){G.width=src.width;G.height=src.height}
    gl.viewport(0,0,G.width,G.height);
    mx+=(tx2-mx)*.12;my+=(ty2-my)*.12;hov+=(hovT-hov)*.06;spd*=.92;
    const k=hit<0||now<hit?0:Math.min(1,(now-hit)/900);
    try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)}catch(e){G.style.display='none';return}
    gl.uniform2f(uM,mx,my);gl.uniform2f(uR,G.width,G.height);gl.uniform1f(uT,(now-t0)/1000);gl.uniform1f(uH,hov);gl.uniform1f(uS,spd);gl.uniform1f(uK,hit<0||now<hit?1:k);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);G.style.opacity=getComputedStyle(src).opacity;requestAnimationFrame(loop)};
   requestAnimationFrame(loop)}}}

/* scroll hint: once the hero has landed, the paper below lifts and tilts a little, as if about to be turned; stops at the first scroll */
{const H=document.querySelector('.hero');const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(H&&window.gsap&&!reduce){const st={n:0,t:0},apply=()=>{H.style.setProperty('--nudge',st.n+'px');H.style.setProperty('--tilt',st.t+'deg')};
  const tl=gsap.timeline({paused:true,repeat:-1,repeatDelay:3.2,onUpdate:apply})
   .to(st,{n:-10,t:-.35,duration:1.4,ease:'sine.inOut',onUpdate:apply})
   .to(st,{n:0,t:0,duration:1.6,ease:'sine.inOut',onUpdate:apply});
  let begun=false;const begin=()=>{if(begun)return;begun=true;gsap.delayedCall(1.6,()=>{if(scrollY<20)tl.play()})};
  const stop=()=>{if(scrollY<20)return;tl.pause();gsap.to(st,{n:0,t:0,duration:.4,ease:'power2.out',onUpdate:apply});removeEventListener('scroll',stop)};
  addEventListener('scroll',stop,{passive:true});
  const wait=()=>{if(!document.getElementById('intro')){begin();return}requestAnimationFrame(wait)};wait();}}

/* Enter with sound: a gentle magnetic pull toward the cursor (fine pointers only) */
{const b=document.querySelector('#intro .go.snd');
 if(b&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  const R=140,MAX=9;const reset=()=>{b.style.setProperty('--mx','0px');b.style.setProperty('--my','0px')};
  addEventListener('pointermove',e=>{if(!b.isConnected)return;const r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,d=Math.hypot(dx/ (r.width/2+R)*R,dy/(r.height/2+R)*R);
   if(d>R){reset();return}const k=1-d/R;b.style.setProperty('--mx',Math.max(-MAX,Math.min(MAX,dx*.16*k+dx*.06))+'px');b.style.setProperty('--my',Math.max(-MAX*.6,Math.min(MAX*.6,dy*.2*k+dy*.06))+'px')},{passive:true});
  b.addEventListener('pointerleave',()=>setTimeout(()=>{if(!b.matches(':hover'))reset()},60));}}

/* closing: the intro's gloves, played backwards as you scroll, part again; the opening title returns and the bell rings once */
{const sec=document.querySelector('.glv');if(sec){
 const cv=sec.querySelector('.glv-cv'),cx=cv.getContext('2d'),copy=sec.querySelector('.glv-copy'),title=sec.querySelector('.glv-t'),
  N=9,imgs=[],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;let loaded=false,rang=false,last=-1;
 const load=()=>{if(loaded)return;loaded=true;for(let k=1;k<=N;k++){const im=new Image();im.decoding='async';im.src='frames/in'+(window.__SMALL?'-s':'')+'/'+String(k).padStart(3,'0')+'.webp';im.onload=()=>{last=-1};imgs.push(im)}};
 new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))load()},{rootMargin:'150% 0px'}).observe(sec);
 const ok=im=>im&&im.complete&&im.naturalWidth;
 const fit=()=>{const d=Math.min(devicePixelRatio||1,1.5),W=Math.round(cv.clientWidth*d),H=Math.round(cv.clientHeight*d);if(W&&H&&(cv.width!==W||cv.height!==H)){cv.width=W;cv.height=H;last=-1}};
 const put=(im,a)=>{const W=cv.width,H=cv.height,r=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*r,h=im.naturalHeight*r;cx.globalAlpha=a;cx.drawImage(im,(W-w)/2,(H-h)/2,w,h);cx.globalAlpha=1};
 const draw=f=>{fit();if(Math.abs(f-last)<.004)return;let i=Math.max(0,Math.min(N-1,Math.floor(f))),t=f-i,j=i;while(j>0&&!ok(imgs[j]))j--;if(!ok(imgs[j]))return;last=f;put(imgs[j],1);if(j===i&&t>.02&&ok(imgs[i+1]))put(imgs[i+1],t)};
 const cl=v=>Math.max(0,Math.min(1,v)),ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
 const tick=()=>{const r=sec.getBoundingClientRect(),vh=innerHeight;
  if(r.bottom>-50&&r.top<vh+50){const p=cl(-r.top/Math.max(1,r.height-vh));
   const q=reduce?1:ease(cl((p-.08)/.55));draw((N-1)*(1-q));
   const a=reduce?1:cl((p-.5)/.2);copy.style.opacity=a;title.style.transform='translateY('+((1-a)*30)+'px)';
   if(q>.97&&!rang){rang=true;const S=window.SND;if(S&&S.on&&S.bell){const ac=S.init&&S.init();if(ac)S.bell(ac.currentTime+.03,.45)}}
   if(p<.05)rang=false}
  requestAnimationFrame(tick)};
 requestAnimationFrame(tick)}}

/* the record: timeline follows the strip, marks jump to a fight, and the strip can be dragged with the mouse (with a little momentum) */
(()=>{const S=document.querySelector('.strip'),track=document.getElementById('track');if(!S||!track)return;
 const tix=[...track.querySelectorAll('.tix')],marks=[...document.querySelectorAll('.tm')],no=document.getElementById('tlNo'),fill=document.getElementById('tlFill');
 const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,GS=!!(window.gsap&&window.ScrollTrigger)&&!RM;
 const L=()=>window.__lenis;let tx=0,cur=-1;
 const maxT=()=>Math.max(1,track.scrollWidth-innerWidth+40);
 /* inverse of the scroll -> track mapping in frame(): a short hold, then smoothstep over p .07–.95 (linear with reduced motion) */
 const yFor=t=>{const e=Math.max(0,Math.min(1,t/maxT()));const p=GS?.07+.88*(.5-Math.sin(Math.asin(1-2*e)/3)):e;const top=S.getBoundingClientRect().top+scrollY;return top+Math.max(0,Math.min(1,p))*(S.offsetHeight-innerHeight)};
 const go=(t,o)=>{const y=yFor(t);L()?L().scrollTo(y,o||{duration:1.1}):scrollTo({top:y,behavior:o&&o.immediate?'auto':'smooth'})};
 /* the counter follows progress through the strip: 01 at the start, last at the end */
 window.__tl=t=>{tx=t;const best=Math.round(Math.max(0,Math.min(1,t/maxT()))*(tix.length-1));
  if(best!==cur){cur=best;no.textContent=String(best+1).padStart(2,'0');marks.forEach((m,i)=>m.classList.toggle('on',i===best));fill.style.width=marks[best].style.left}};
 marks.forEach((m,i)=>m.addEventListener('click',()=>go(i/(tix.length-1)*maxT())));
 /* mouse drag */
 let down=null,moved=false,v=0,lx=0,lt=0,t0=0;
 S.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('.tm,button,a'))return;down={x:e.clientX,t:tx};moved=false;v=0;lx=e.clientX;lt=performance.now()});
 addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-down.x;
  if(!moved&&Math.abs(dx)>6){moved=true;document.documentElement.classList.add('dragging')}
  if(!moved)return;const now=performance.now(),dt=Math.max(1,now-lt);v=v*.6+((e.clientX-lx)/dt)*.4;lx=e.clientX;lt=now;
  go(down.t-dx*1.15,{immediate:true})});
 addEventListener('pointerup',()=>{if(!down)return;if(moved){go(tx-(RM?0:v*260),{duration:.9});setTimeout(()=>{document.documentElement.classList.remove('dragging');moved=false},0)}down=null});
 /* a drag must not open the ticket it ended on */
 track.addEventListener('click',e=>{if(moved){e.stopImmediatePropagation();e.preventDefault();moved=false}},true);
 addEventListener('resize',()=>{cur=-1;window.__tl(tx)});
 requestAnimationFrame(()=>window.__tl(tx));
})();

/* custom cursor: a live cut-paper arrow. It sits exactly on the pointer; only its tilt, its gold edge and the ticket tag carry the motion (spring physics). Reduced motion keeps a static CSS arrow. */
(()=>{if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 const H=document.documentElement;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){H.classList.add('cur-css');return}
 H.classList.add('cur-dom');
 const C=document.getElementById('cur'),ca=C.querySelector('.ca'),sh=ca.querySelector('.sh'),tg=C.querySelector('.tg');
 const clamp=(v,m)=>Math.max(-m,Math.min(m,v));
 let x=-99,y=-99,px=0,py=0,svx=0,svy=0,pvx=0,a=0,av=0,ox=0,oy=0,ovx=0,ovy=0,th=0,tw=0,run=0,still=0;
 const tick=()=>{
  const vx=x-px,vy=y-py;px=x;py=y;
  svx+=(vx-svx)*.3;svy+=(vy-svy)*.3;
  const acc=svx-pvx;pvx=svx;
  // tilt: the paper body trails the tip, then wobbles back
  av+=(clamp(-svx*.9-svy*.2,15)-a)*.16;av*=.74;a+=av;
  // gold edge: lags opposite the motion on a spring
  ovx+=(clamp(-svx*.45,7)-ox)*.2;ovx*=.7;ox+=ovx;
  ovy+=(clamp(-svy*.45,7)-oy)*.2;ovy*=.7;oy+=ovy;
  // ticket tag: a pendulum hanging from the arrow, kicked by sideways acceleration
  tw+=-th*.05-acc*.9;tw*=.9;th+=tw;th=clamp(th,40);
  ca.style.translate=`${x}px ${y}px`;ca.style.rotate=a.toFixed(2)+'deg';
  sh.setAttribute('transform',`translate(${(2.6+ox).toFixed(2)} ${(2.6+oy).toFixed(2)})`);
  tg.style.translate=`${x+10}px ${y+22}px`;tg.style.rotate=th.toFixed(2)+'deg';
  const moving=Math.abs(vx)+Math.abs(vy)+Math.abs(av)+Math.abs(a)+Math.abs(ox)+Math.abs(oy)+Math.abs(tw)+Math.abs(th)>.08;
  still=moving?0:still+1;
  if(still<20)requestAnimationFrame(tick);else run=0};
 const wake=()=>{if(!run){run=1;requestAnimationFrame(tick)}};
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;
  if(!C.classList.contains('on')){x=px=e.clientX;y=py=e.clientY}
  x=e.clientX;y=e.clientY;C.classList.add('on');
  const t=e.target.closest&&e.target.closest('.tix,a,button,[role=button],label,summary');
  /* anywhere over the fights strip (tickets included) the swinging tag says Drag; tickets print their own "Open the fight" */
  const inStrip=!!e.target.closest('.strip .stage')&&!e.target.closest('.tm'),drag=H.classList.contains('dragging');
  const op=!drag&&!!e.target.closest('.tix .open');
  C.classList.toggle('lab',inStrip||drag);C.classList.toggle('opn',op);C.classList.toggle('hov',!!t&&!inStrip&&!drag);wake()},{passive:true});
 document.addEventListener('pointerleave',()=>C.classList.remove('on','lab','hov'));
 addEventListener('blur',()=>C.classList.remove('on'));
 addEventListener('pointerdown',()=>C.classList.add('dn'));
 addEventListener('pointerup',()=>C.classList.remove('dn'));
})();

/* round counter: follows the chapter labels (Round one to eight); hidden over the hero, the closing film, the end card and the gloves */
(()=>{const R=document.querySelector('.rnd'),no=document.getElementById('rndNo');if(!R||!no)return;
 const chs=[...document.querySelectorAll('.ch:not(.hero)')],strip=document.querySelector('.strip'),hero=document.querySelector('.ch.hero');
 const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;let cur=0,shown=false,raf=0;
 const set=n=>{if(n===cur)return;const up=n>cur;cur=n;const t=String(n).padStart(2,'0');
   if(RM||!window.gsap){no.textContent=t;return}
   gsap.to(no,{yPercent:up?-100:100,duration:.18,ease:'power2.in',onComplete:()=>{no.textContent=t;gsap.fromTo(no,{yPercent:up?100:-100},{yPercent:0,duration:.32,ease:'power3.out'})}})};
 const check=()=>{raf=0;const mid=innerHeight*.5;let n=0,on=false;
   chs.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.top<=mid){n=i+1;if(r.bottom>mid)on=true}});
   if(strip){const r=strip.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)on=true}
   if(document.documentElement.classList.contains('intro-on'))on=false;
   if(n)set(n);if(on!==shown){shown=on;R.classList.toggle('on',on)}};
 const q=()=>{if(!raf)raf=requestAnimationFrame(check)};
 addEventListener('scroll',q,{passive:true});addEventListener('resize',q);q();
})();
