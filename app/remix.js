'use strict';
// The way out of the builder: take the files, or pass the design on as a link that anybody can open and change.
// With publishing off there is only one thing to do, so Finish does it
act.finish=()=>{stopEdit();$('#finish [data-do=publish]').hidden?act.download():$('#finish').showModal()};act.noFinish=()=>$('#finish').close();
act.take=()=>{act.noFinish();act.download()};
act.remix=async()=>{const n=JSON.stringify([site.sections,site.pages]).match(/"(own|clip|song):/g)?.length,link=location.origin+location.pathname+'#remix='+await remixCode(clone(site)),box=$('#remix');stopEdit();$('input',box).value=link;$('.todo',box).hidden=!n;$('.todo',box).textContent=n?'Your own pictures, videos and songs are too big for a link. A flower stands in for them.':'';$('[data-do=share]',box).hidden=!navigator.share;box.showModal();$('input',box).select()};
act.noRemix=()=>$('#remix').close();
act.copyRemix=async()=>{const i=$('#remix input');try{await navigator.clipboard.writeText(i.value)}catch{i.select();document.execCommand('copy')}say('Link copied.')};
act.share=()=>navigator.share({title:site.name,text:`Remix my design “${site.name}” in Pastel`,url:$('#remix input').value}).catch(()=>{});

// Somebody opened such a link. Their own unfinished site is safe until they say yes
let offered=null;async function meetRemix(){const m=/^#remix=(.+)$/.exec(location.hash);if(!m)return;history.replaceState(null,'',location.pathname+location.search);
  try{offered=await openRemix(m[1])}catch(e){say(e.message);return}const s=kept(),set=setFor(offered),box=$('#gift');$('h2',box).textContent=`${offered.name} is yours to change.`;$('.gift-look',box).style.cssText=varsCSS(offered);$('.gift-look b',box).textContent=offered.name;fontIn(document,offered.type);
  $('.todo',box).hidden=!s;$('.todo',box).textContent=s?`This takes the place of ${s.name}, which this browser is keeping for you. Download it first if you still want it.`:'';const v=heroPic(offered);if(v)paintOf(v,set,'s').then(({url})=>{$('.gift-look img',box).src=url});stopDemo();document.body.append(box);box.showModal()}
act.noGift=()=>{offered=null;$('#gift').close()};
act.takeGift=()=>{const s=offered;act.noGift();if(!s)return;stopDemo();setSite(s);openNow='colors';enter()};
addEventListener('hashchange',meetRemix);meetRemix();
for(const q of['#finish','#remix','#gift','#publish'])$(q).addEventListener('click',e=>{if(e.target===$(q))$(q).close()});
