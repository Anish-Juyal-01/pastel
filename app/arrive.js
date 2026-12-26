'use strict';
// How the front page makes its entrance: a pastel stick colors it in, and things further down are colored in when you reach them

/* ---------- the first look ---------- */
// The P is colored in on a plain cover while the room is painted. app.css fades the cover after six seconds even if nothing here works
if(ROOT.classList.contains('curtained')){const began=performance.now(),cover=$('#curtain');let up=false,s=null,again=false;try{again=!!sessionStorage.getItem('pastel-seen');sessionStorage.setItem('pastel-seen','1')}catch{}
  const over=()=>{s?.end();cover.remove();ROOT.classList.remove('curtained')};
  // The whole show plays once per visit. After that the cover only fades
  const open=async()=>{if(up)return;up=true;if(again||sheet||view!=='home'){cover.classList.add('quick');await rest(300);return over()}
    cover.classList.add('off');await rest(120);if(!cover.isConnected)return;s=newSheet('#f8d5d2',true);cover.classList.add('bare');await s.rub(850,true,'#c4193a');over()};
  const ready=()=>{const t=performance.now()-began;if(up)return;if(view!=='home'||t>3900||t>(again?0:480)&&shown&&(!room||$('#room').classList.contains('on')))open();else setTimeout(ready,40)};ready();
  // Anybody in a hurry gets the page at once
  for(const n of['pointerdown','wheel','keydown'])addEventListener(n,()=>{if(cover.isConnected){up=true;over()}},{once:true,passive:true})}
else $('#curtain').remove();

/* ---------- arriving further down ---------- */
if(CALM)$$('.mark-it').forEach(underline);
else{const OUT='cubic-bezier(.16,1,.3,1)',BOUNCE=getComputedStyle(ROOT).getPropertyValue('--spring').trim()||OUT,words=$$('#home section h2,.h-foot h2'),things=$$('.all .choose>:is(.big,.see,.groups),.over .big,.kindrow,.told>.big,.files li,.told>.btn,.faq details,.faq-pic,.h-foot .wrap>:not(h2)'+(slowNow?',.screen':'')),huge=$('.huge');
  const seen=new IntersectionObserver(es=>{let i=0;for(const{isIntersecting:on,target:e}of es)if(on){seen.unobserve(e);e.classList.remove('wait');const d=70*i++;if(e===huge){rubIn($('span',e),0,1200);$$('.ontop img',e).forEach((im,j)=>im.animate([{transform:'translateY(-70vh) rotate(-30deg)',opacity:0},{opacity:1,offset:.1},{transform:'none',opacity:1}],{duration:1300,delay:350+j*110,easing:BOUNCE,fill:'backwards'}))}
    else if(words.includes(e))rubIn(e,d).then(()=>underline($('.mark-it',e)));else rubIn(e,d,600)}},{rootMargin:'0px 0px -9% 0px'});
  for(const e of[...words,...things,huge]){e.classList.add('wait');seen.observe(e)}}
