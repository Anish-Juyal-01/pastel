'use strict';
// Christmas on the front page. room.js decides XMAS and colors the bulbs. Delete this file and XMAS to take it all out.
let dressRoom=()=>{};
if(XMAS){document.documentElement.classList.add('xmas');
  $('.crate').insertAdjacentHTML('beforeend','<span class="bow"><img data-art="bow" alt=""></span>');$('.crate .tag span').textContent='Merry Christmas';
  for(const[was,now]of[['cup','gift'],['boot','santa'],['vase','fir'],['teapot','snowman']])$(`.ontop [data-art=${was}]`).dataset.art=now;
  // The lights are plain layers that only fade, so nothing is drawn again while they twinkle
  const box=document.createElement('div');box.className='merry';box.setAttribute('aria-hidden','true');$('#room').after(box);
  let size='';dressRoom=()=>{const b=bulbs(room.name),r=b.r/room.fit[1]*innerHeight,now=[room.name,ROOT.clientWidth,innerHeight].join();if(now===size)return;size=now;
    box.innerHTML=[0,1,2].map(k=>`<div class="t${k}">${Array.from({length:b.n},(_,i)=>{if(i%3!==k)return'';const[x,y]=spotXY(b.at[2*i],b.at[2*i+1]);return`<b style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${(r*7).toFixed(1)}px"></b>`}).join('')}</div>`).join('')}}
