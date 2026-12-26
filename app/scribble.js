'use strict';
// A pastel stick colors things in: the first look at the page, a design that opens, headings, new designs on the wall, buttons.
// When something takes a moment, the P of the logo is colored in.
const peekHTML=$('#curtain .peek').outerHTML;let peekN=0;const newPeek=()=>peekHTML.replaceAll('pk0','pk'+ ++peekN);
const smooth=p=>p<.5?2*p*p:1-(2-2*p)**2/2,random=(seed=7)=>()=>(seed=seed*16807%2147483647)/2147483647;
const eachFrame=(ms,f)=>new Promise(done=>{let t0;const step=t=>{t0??=t;const p=Math.min(1,(t-t0)/ms);f(p)===false||p===1?done():requestAnimationFrame(step)};requestAnimationFrame(step)});
// The brush is a round stamp with a crumbly edge, one for every color and size
const brushes=new Map;function brush(color,r){const k=color+r;if(brushes.has(k))return brushes.get(k);const c=document.createElement('canvas'),x=(c.width=c.height=r*2,c.getContext('2d')),n=parseInt(color.slice(1),16),im=x.createImageData(r*2,r*2),any=random();
  for(let j=0,q=0;j<r*2;j++)for(let i=0;i<r*2;i++,q+=4){const d=Math.hypot(i-r,j-r)/r;im.data.set([n>>16,n>>8&255,n&255,d<.72?255:d<1&&any()>(d-.72)*3.75?235:0],q)}
  x.putImageData(im,0,0);if(brushes.size>40)brushes.clear();brushes.set(k,c);return c}
const along=(path,t)=>{const f=t*(path.length-1),i=Math.min(path.length-2,f|0),u=smooth(f-i),[a,b]=[path[i],path[i+1]];return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]};
// Up and down across a box, leaning, the way anybody colors something in
const zigzag=(w,h,n)=>[[-w*.1,h*.35],...Array.from({length:n},(_,i)=>[w*((i+1)/n*1.04+((i&1)?-.13:.12)),h*(i&1?1.03:-.05)])];
// Follows the path in small steps, so a late frame never cuts a corner. `tip` hears where the stick is
async function draw(x,path,r,color,ms,{erase,tip,go}={}){const b=brush(color,r);let was=0;x.globalCompositeOperation=erase?'destination-out':'source-over';
  await eachFrame(ms,p=>{if(go&&!go())return false;const n=Math.ceil((p-was)*(path.length-1)*26);for(let i=1;i<=n;i++){const[a,c]=along(path,was+(p-was)*i/n);x.drawImage(b,a-r,c-r)}was=p;tip?.(along(path,p))})}

/* ---------- the whole screen ---------- */
const STICK='<svg class="stick" viewBox="0 0 92 210"><path d="M14 22a14 14 0 0 1 14-14h36a14 14 0 0 1 14 14v150q-6 26-32 28-26-2-32-28z" fill="currentColor"/><path d="M10 34h72v84H10z" fill="#fff5f1"/><path d="M10 34h72v12H10zM10 106h72v12H10z" fill="#3a0b1b"/><path d="M62 118h16v54q-3 12-10 19-6-30-6-73z" fill="#0002"/></svg>';
let sheet=null; // only one at a time
function newSheet(color,full){const e=document.createElement('div'),c=document.createElement('canvas'),S=.5,w=c.width=Math.ceil(innerWidth*S),h=c.height=Math.ceil(innerHeight*S);e.id='sheet';e.setAttribute('aria-hidden','true');e.innerHTML=newPeek()+STICK;e.prepend(c);document.body.append(e);
  const x=c.getContext('2d'),stick=$('.stick',e),n=w>h?7:5,path=zigzag(w,h,n),r=Math.round(Math.max(w/n*1.12,h*.17)),fill=()=>{x.globalCompositeOperation='source-over';x.fillStyle=color;x.fillRect(0,0,w,h)};if(full)fill();
  const o={e,on:true,fill,rub:(ms,erase,hue=color)=>{stick.style.color=hue;let last;return draw(x,path,r,color,ms,{erase,go:()=>o.on,tip:([a,b])=>{const lean=Math.max(-12,Math.min(12,(b-(last??b))*.25));last=b;stick.style.transform=`translate(${a/S}px,${b/S}px) rotate(${24+lean}deg)`}})},end(){o.on=false;e.remove();if(sheet===o)sheet=null}};return sheet=o}
// Colors the screen in, changes what is behind it, and rubs the color away again. A press skips it
async function scribble(color,swap,ready){if(CALM||sheet){swap();return ready?.()}
  const s=newSheet(color);await s.rub(400);s.fill();swap();if(!s.on)return ready?.();
  const late=setTimeout(()=>s.e.classList.add('waiting'),260);await Promise.race([ready?.(),rest(2600)]);clearTimeout(late);s.e.classList.remove('waiting');await s.rub(560,true);s.end()}

/* ---------- small things ---------- */
// One picture of a rough edge, solid on the left and empty on the right. Slid across anything as a mask, it colors that thing in
{const c=document.createElement('canvas'),w=c.width=720,h=c.height=200,x=c.getContext('2d'),r=17,path=[];x.fillStyle='#000';x.fillRect(0,0,w*.36,h);for(let i=0;i<8;i++)path.push([w*(i&1?.3:.6-(i%3)*.05),h*(i/7*1.1-.05)]);
  const b=brush('#000000',r);for(let i=0;i<=520;i++){const[a,d]=along(path,i/520);x.drawImage(b,a-r,d-r)}document.head.append(Object.assign(document.createElement('style'),{textContent:`:root{--rough:url(${c.toDataURL()})}`}))}
const rubIn=(e,delay=0,ms=750)=>{e.classList.add('rubbed');return e.animate([{maskPosition:'100% 0',webkitMaskPosition:'100% 0'},{maskPosition:'0 0',webkitMaskPosition:'0 0'}],{duration:ms,delay,easing:'cubic-bezier(.45,.1,.3,1)',fill:'backwards'}).finished.catch(()=>{}).then(()=>e.classList.remove('rubbed'))};
// A quick double line under the word that matters
function underline(e){if(!e||$('svg',e))return;e.insertAdjacentHTML('beforeend','<svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M6 34Q70 8 130 26T290 18M284 24Q180 34 60 48M66 48Q160 40 250 46"/></svg>')}
// Six pictures change under six patches of color
let patchN=0;async function patches(slots,colors,swap){const n=++patchN;await Promise.all(slots.map(async(c,i)=>{const w=c.width=240,h=c.height=156,x=c.getContext('2d'),path=zigzag(w,h,9),go=()=>n===patchN;c.hidden=false;await rest(i%3*60+(i/3|0)*40);if(!go())return;await draw(x,path,27,colors[i],300,{go});if(!go())return;x.globalCompositeOperation='source-over';x.fillStyle=colors[i];x.fillRect(0,0,w,h);swap(i);await rest(50);await draw(x,path,27,colors[i],400,{erase:true,go});if(go())c.hidden=true}))}
