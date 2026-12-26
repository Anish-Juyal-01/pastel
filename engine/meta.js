'use strict';
// What Google and shared links show. site.meta = {url, icon, card, pages:{<page>:{title,about}}}, and everything in it can be missing.
const metaFor=(site,id)=>site.meta?.pages?.[id]||{};
function titleOf(site,p,first){return metaFor(site,p.id).title||(first?site.name+(p.sections[0]?.title?': '+p.sections[0].title.replace(/\.$/,''):''):p.name+': '+site.name)}
// Without words of its own, a page is described by the first text on it, so nothing is left over from the starting design
function aboutOf(site,p){return metaFor(site,p.id).about||p.sections.flatMap(s=>[s,...(s.add||[])]).find(s=>s.text)?.text||site.name}
// The address where the site lives, always ending in a slash. Empty when it isn't a web address
function siteURL(t){t=String(t||'').trim();if(!t)return'';try{const u=new URL(/^https?:\/\//i.test(t)?t:'https://'+t);return/^https?:$/.test(u.protocol)&&/\.[a-z0-9-]{2,}$/i.test(u.hostname)&&!u.username?u.origin+u.pathname.replace(/[^/]*\.html?$/i,'').replace(/\/*$/,'/'):''}catch{return''}}
const letterIcon=(site,set)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${set.a}"/><text x="16" y="23" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="20" fill="${set.on}">${esc([...(site.name||'P').trim()][0].toUpperCase())}</text></svg>`)}`;
// extras: which picture files were made for this download, {icon,card}
function metaHTML(site,p,first,extras={}){const set=setFor(site),t=esc(titleOf(site,p,first)),d=esc(aboutOf(site,p)),url=siteURL(site.meta?.url),at=url+(first?'':fileOf(site,p.id));
  return`<title>${t}</title>
<meta name="description" content="${d}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
${url?`<link rel="canonical" href="${esc(at)}">\n<meta property="og:url" content="${esc(at)}">\n`:''}${extras.card?`<meta property="og:image" content="${esc(url+extras.card)}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">\n`:''}<meta name="theme-color" content="${set.bg}">
<link rel="icon" href="${extras.icon||letterIcon(site,set)}">${extras.icon?`\n<link rel="apple-touch-icon" href="${extras.icon}">`:''}`}

/* ---------- pictures made in the browser ---------- */
const heroPic=site=>pagesOf(site)[0].sections.map(s=>s.pic||s.pics?.[0]||s.items?.[0]?.pic).find(v=>v&&!isClip(v));
const loadPic=site=>async v=>{const url=isClip(v)?'':v.startsWith('own:')?site.own?.[v.slice(4)]:(await paintOf(v,setFor(site),'')).url;if(!url)return null;const im=new Image;im.src=url;await im.decode();return im};
// load(value) gives back something that can be drawn
async function drawIcon(site,load){const v=site.meta?.icon==='hero'?heroPic(site):site.meta?.icon,im=v&&await load(v).catch(()=>null);if(!im)return null;const set=setFor(site),own=isMine(v),c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;x.imageSmoothingQuality='high';x.beginPath();x.roundRect(0,0,256,256,56);x.clip();if(!own){x.fillStyle=set.b;x.fillRect(0,0,256,256)}const k=(own?Math.max:Math.min)(256/w,256/h);x.drawImage(im,(256-w*k)/2,(256-h*k)/2,w*k,h*k);return c}
async function drawCard(site,load){const set=setFor(site),t=TYPES[site.type],c=document.createElement('canvas'),W=c.width=1200,H=c.height=630,x=c.getContext('2d'),own=site.meta?.card&&await load(site.meta.card).catch(()=>null);x.imageSmoothingQuality='high';
  if(own){const w=own.naturalWidth||own.width,h=own.naturalHeight||own.height,k=Math.max(W/w,H/h);x.fillStyle=set.bg;x.fillRect(0,0,W,H);x.drawImage(own,(W-w*k)/2,(H-h*k)/2,w*k,h*k);return c}
  x.fillStyle=set.bg;x.fillRect(0,0,W,H);x.fillStyle=set.b;x.beginPath();x.arc(930,330,290,0,7);x.fill();
  const v=heroPic(site),im=v&&await load(v).catch(()=>null);if(im){const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,mine=isMine(v),k=(mine?Math.max:Math.min)(560/w,560/h);x.save();if(mine){x.beginPath();x.arc(930,330,270,0,7);x.clip()}x.drawImage(im,930-w*k/2,330-h*k/2,w*k,h*k);x.restore()}
  await Promise.race([Promise.all([document.fonts.load(`${t[2]} 100px "${t[1]}"`),document.fonts.load(`400 32px "${t[4]}"`)]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{});
  // The largest size that fits, on up to three lines
  const wrap=(text,font,size,wide,most)=>{for(let s=size;s>=22;s-=4){x.font=font(s);const L=[];let l='';for(const w of text.split(/\s+/)){if(l&&x.measureText(l+' '+w).width>wide){L.push(l);l=w}else l=l?l+' '+w:w}L.push(l);if(L.length<=most&&L.every(q=>x.measureText(q).width<=wide))return[L,s]}return[[text.slice(0,24)],22]};
  x.textBaseline='alphabetic';const name=t[8]?site.name.toUpperCase():site.name,[N,ns]=wrap(name,s=>`${t[2]} ${s}px "${t[1]}"`,132,600,2),[S,ss]=wrap(aboutOf(site,pagesOf(site)[0]).slice(0,120),s=>`400 ${s}px "${t[4]}"`,34,520,3);let y=(H-N.length*ns-28-S.length*ss*1.4)/2+ns*.82;
  x.fillStyle=contrast(set.a,set.bg)>=3?set.a:set.ink;x.font=`${t[2]} ${ns}px "${t[1]}"`;for(const l of N){x.fillText(l,70,y);y+=ns}y+=28-ns+ss*1.2;x.fillStyle=set.ink;x.font=`400 ${ss}px "${t[4]}"`;for(const l of S){x.fillText(l,72,y);y+=ss*1.4}return c}
const canvasFile=(c,type,q)=>new Promise(r=>c.toBlob(async b=>r(new Uint8Array(await b.arrayBuffer())),type,q));
