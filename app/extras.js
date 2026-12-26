'use strict';
// Google and sharing, sounds, and colors from a photo: what these parts of the list show and do.

/* ---------- Google and sharing ---------- */
const openPage=()=>pagesOf(site).find(p=>p.id===site.on)||pagesOf(site)[0];
function googleHTML(){const p=openPage(),first=pagesOf(site)[0].id===p.id,m=metaFor(site,p.id),url=siteURL(site.meta?.url),typed=site.meta?.url||'',about=aboutOf(site,p),icon=site.meta?.icon||'',many=manyPages(site);
  return`<div class="found" aria-label="In Google"><span class="found-at"><img alt="" class="found-icon"><span>${esc(site.name)}<small>${esc(url?url.replace(/^https?:\/\/|\/$/g,'')+(first?'':'/'+fileOf(site,p.id)):'your address')}</small></span></span><b>${esc(titleOf(site,p,first))}</b><p>${esc(about.length>155?about.slice(0,152).trimEnd()+'…':about)}</p></div>
  ${many?`<p class="sub">For the page called ${esc(p.name)}</p>`:''}<label class="field"><span>Title</span><input data-write="meta.pages.${p.id}.title" value="${esc(m.title||'')}" maxlength="70" placeholder="${esc(titleOf(site,p,first))}"></label>
  <label class="field"><span>What it is, in a sentence or two</span><textarea rows="2" data-write="meta.pages.${p.id}.about" maxlength="200" placeholder="${esc(about.slice(0,155))}">${esc(m.about||'')}</textarea></label>
  <p class="sub">Icon in the browser tab</p><div class="chips">${button('','data-icon=""',!icon,'First letter')}${button('','data-icon="hero"',icon==='hero','Main picture')}${button('','data-icon="own"',isMine(icon||''),'Your own')}</div>
  <p class="sub">When somebody shares your link</p><div class="link-card"><img alt="Preview of the shared link"></div><div class="chips">${button('','data-card=""',!site.meta?.card,'Made for you')}${button('','data-card="own"',!!site.meta?.card,'Your own picture')}</div>
  <label class="field"><span>Your site’s address, once you have one</span><input data-write="meta.url" value="${esc(typed)}" maxlength="200" placeholder="my-site.com" inputmode="url" spellcheck="false" autocomplete="off"></label><p class="sub">${typed&&!url?'That doesn’t look like a web address yet.':url?'Good. Shared links can find your picture there.':'WhatsApp, X and others need it to find the picture. You can add it later and download again.'}</p>`}
let googleN=0;async function drawGoogle(box){const n=++googleN,s=clone(site),load=loadPic(s),put=(q,url)=>{const im=$(q,box);if(n===googleN&&im)im.src=url};put('.found-icon',letterIcon(s,setFor(s)));const i=await drawIcon(s,load).catch(()=>null);if(i)put('.found-icon',i.toDataURL());const c=await drawCard(s,load).catch(()=>null);if(c)put('.link-card img',c.toDataURL('image/jpeg',.8))}

/* ---------- sounds ---------- */
const soundHTML_=()=>`<div class="opts">${['',...Object.keys(SOUNDS)].map(k=>button('opt',`data-sound="${k}"`,(site.sound||'')===k,`<span class="hum" aria-hidden="true">${k?SOUNDS[k][1].slice(0,3).map(([,a,b,s])=>`<i style="--h:${Math.round(14+Math.min(1,Math.max(a,b)/2200)*34)}px;--w:${Math.round(5+s*40)}px"></i>`).join(''):'<i style="--h:3px;--w:34px"></i>'}</span><b>${k?SOUNDS[k][0]:'Quiet'}</b>`)).join('')}</div><p class="sub">Plays when somebody presses a button or a link.</p>`;

/* ---------- colors from a photo ---------- */
let photoNow=null;
async function photoColors(f){try{const b=await createImageBitmap(f),k=Math.min(1,900/Math.max(b.width,b.height)),c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});c.width=Math.max(1,Math.round(b.width*k));c.height=Math.max(1,Math.round(b.height*k));x.drawImage(b,0,0,c.width,c.height);
    const s=document.createElement('canvas'),y=s.getContext('2d',{willReadFrequently:true});s.width=s.height=72;y.drawImage(c,0,0,72,72);photoNow={url:c.toDataURL('image/webp',.8),sets:setsFromPixels(y.getImageData(0,0,72,72).data)};wallFam='Photo';wall.open?drawWall():act.wall()}catch(e){console.warn(e);say('That file could not be opened as a picture. Try a JPG or PNG.')}}
act.photo=()=>askFile('colors','photo');

/* ---------- sections that do something ---------- */
const localTime=iso=>{const d=new Date(iso);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16)};
function partFields(s){if(s.kind==='countdown')return`<label class="field"><span>Counting down to</span><input type="datetime-local" data-moment="${s.id}" value="${localTime(whenOf(s))}"></label>`;
  if(s.kind==='map')return`<label class="field"><span>The address or place</span><input data-write="${s.id}.place" value="${esc(s.place||'')}" maxlength="120" placeholder="Eiffel Tower, Paris" autocomplete="off"></label>`;
  if(s.kind==='music')return`<p class="sub">Song files</p><div class="chips">${(s.items||[]).map((x,i)=>button('',`data-songfile="song:${s.id}:${i}"`,!!x.song,esc(x.t||'Song '+(i+1))+(x.song?'':': choose'))).join('')}</div><p class="sub">Only use music you made, or are allowed to use.</p>`;
  if(s.kind==='calculator')return'<p class="sub">Click a price on your page to change it. The sum follows.</p>';return''}
$('.parts').addEventListener('change',e=>{const id=e.target.dataset.moment;if(!id||!e.target.value)return;const v=new Date(e.target.value).toISOString();change(s=>{s.sections.find(x=>x.id===id).when=v})});
async function placeSong(f,to){const[,id,i]=to.split(':'),mb=f.size/1048576,kind={'audio/mpeg':'mp3','audio/mp3':'mp3','audio/mp4':'m4a','audio/x-m4a':'m4a','audio/aac':'m4a','audio/ogg':'ogg','audio/wav':'wav','audio/x-wav':'wav'}[f.type]||(/\.(mp3|m4a|ogg|wav)$/i.exec(f.name)||[])[1]?.toLowerCase();
  if(!kind){say('Choose an MP3, M4A, OGG or WAV file.');return}if(mb>BIGGEST){say(`That song is ${Math.round(mb)} MB. The most is ${BIGGEST} MB. An MP3 is much smaller.`);return}const v=`song:s${Date.now().toString(36)}${Math.random().toString(36).slice(2,5)}.${kind}`,blob=new Blob([f],{type:KINDS[kind]}),u=URL.createObjectURL(blob),a=new Audio;
  try{await Promise.race([new Promise((ok,no)=>{a.onloadedmetadata=ok;a.onerror=no;a.src=u}),rest(9000).then(()=>{throw 0})])}catch{say('This browser can’t play that file. Try an MP3.');return}finally{a.removeAttribute('src');URL.revokeObjectURL(u)}
  const kept=await saveClip(v,blob);change(s=>{const x=s.sections.find(y=>y.id===id)?.items?.[+i];if(x)x.song=v});say(kept?'Your song is in. Press “Try it” to hear it on your page.':'Your song is in, but this browser has no room to keep it. Download your site before you close this page.')}

/* ---------- festivals ---------- */
const seasonHTML=()=>{const now=site.season?.is||'',S=SEASONS[now];return`<div class="opts">${['',...Object.keys(SEASONS)].map(k=>button('opt',`data-season="${k}"`,now===k,`<span class="feast" style="${k?`background:${SEASONS[k].colors.bg}`:''}">${k?SEASONS[k].pics.slice(0,2).map(p=>`<img alt="" data-feast="${k}" data-pic="${p}">`).join(''):'<i></i>'}</span><b>${k?SEASONS[k].name:'None'}</b>`)).join('')}</div>`+(S?`<p class="sub">Opening</p><div class="chips">${button('','data-play="1"',site.season.play&&!site.fx.opening,'Let visitors play it')}${button('','data-play=""',!site.season.play||!!site.fx.opening,'Straight in')}${playOf(site)?button('','data-again',null,'Show me again'):''}</div><p class="sub">${esc(S.how)} After two seconds it opens by itself.</p>`:'')+'<p class="sub">Your words and your own pictures stay. Press None and your old look comes back.</p>'};
const drawSeasons=box=>{for(const im of $$('[data-feast]',box))paint(im.dataset.pic,SEASONS[im.dataset.feast].colors,0,'s').then(({url})=>{im.src=url},()=>{})};
const playSeason=()=>{const k=playOf(site);if(k&&site.on===undefined||k&&site.on===pagesOf(site)[0].id)PG.seasonPlay(k,SEASONS[k].say,true)};
function wearSeason(k){PG.playEnd?.();change(s=>{k?dress(s,k):undress(s)});settled().then(()=>{if((site.season?.is||'')!==k)return;PG.scrollTo({top:0,behavior:CALM?'instant':'smooth'});setTimeout(playSeason,CALM?0:350)})}

function extraDo(d){if('season'in d){if(d.season!==(site.season?.is||''))wearSeason(d.season);else if(d.season)playSeason();return true}if('play'in d){change(s=>{s.season.play=!!d.play;if(d.play)s.fx.opening=''},{quiet:false});settled().then(playSeason);return true}if('again'in d){PG.scrollTo({top:0,behavior:'instant'});playSeason();return true}
  if(d.songfile){askFile(d.songfile,'song');return true}if('sound'in d){change(s=>{if(d.sound)s.sound=d.sound;else delete s.sound},{quiet:true});if(d.sound)blip(SOUNDS[d.sound][1]);return true}
  if('icon'in d||'card'in d){const k='icon'in d?'icon':'card',v=d[k];if(v==='own')askFile('meta.'+k,'photo');else change(s=>write(s,'meta.'+k,v));return true}return false}
