'use strict';
// How the front page makes its entrance, and how things further down are colored in when you reach them

/* ---------- the first look ---------- */
// index.html and app.css drop the letters of the name, so they fall smoothly while everything else is still loading. Here the sheet goes up once the room is painted
if(ROOT.classList.contains('curtained')){const cover=$('#curtain'),again=ROOT.classList.contains('again'),t0=performance.now();let up=false;try{sessionStorage.setItem('pastel-seen','1')}catch{}
  const over=()=>{cover.remove();ROOT.classList.remove('curtained','again')};
  const open=()=>{if(up)return;up=true;if(view!=='home')return over();cover.classList.add('up');const OUT='cubic-bezier(.16,1,.3,1)',from=(e,y,delay)=>e.animate([{transform:`translateY(${y}px)`},{transform:'none'}],{duration:900,delay,easing:OUT,fill:'backwards'});
    // the page comes up to meet you while the sheet leaves
    from($('.hello h1'),130,170);from($('.hello p'),150,240);from($('.try'),170,330);setTimeout(over,900)};
  // Long enough for the last thing to land, unless this is not the first time
  const ready=()=>{const now=performance.now(),fell=cover.began?now-cover.began:0;if(up)return;if(view!=='home'||now-t0>5000||(again||fell>1480)&&shown&&(!room||$('#room').classList.contains('on')))open();else setTimeout(ready,40)};ready();
  // Anybody in a hurry gets the page at once
  for(const n of['pointerdown','wheel','keydown'])addEventListener(n,()=>{if(cover.isConnected){up=true;over()}},{once:true,passive:true})}
else $('#curtain').remove();

/* ---------- arriving further down ---------- */
if(CALM)$$('.mark-it').forEach(underline);
else{const OUT='cubic-bezier(.16,1,.3,1)',BOUNCE=getComputedStyle(ROOT).getPropertyValue('--spring').trim()||OUT,words=$$('#home section h2,.h-foot h2'),things=$$('.all .choose>:is(.big,.see,.groups),.over .big,.kindrow,.told>.big,.files li,.told>.btn,.faq details,.faq-pic,.h-foot .wrap>:not(h2)'+(slowNow?',.screen':'')),huge=$('.huge');
  const seen=new IntersectionObserver(es=>{let i=0;for(const{isIntersecting:on,target:e}of es)if(on){seen.unobserve(e);e.classList.remove('wait');const d=70*i++;if(e===huge){rubIn($('span',e),0,1200);$$('.ontop img',e).forEach((im,j)=>im.animate([{transform:'translateY(-70vh) rotate(-30deg)',opacity:0},{opacity:1,offset:.1},{transform:'none',opacity:1}],{duration:1300,delay:350+j*110,easing:BOUNCE,fill:'backwards'}))}
    else if(words.includes(e))rubIn(e,d).then(()=>underline($('.mark-it',e)));else rubIn(e,d,600)}},{rootMargin:'0px 0px -9% 0px'});
  for(const e of[...words,...things,huge]){e.classList.add('wait');seen.observe(e)}}
