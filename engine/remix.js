'use strict';
// A whole design inside a link. Nothing is stored anywhere: the part after # never even reaches the server.
// Own pictures and videos are far too big for a link, so a flower stands in for them.
const REMIX_MOST=400000;
function forRemix(site){const j=structuredClone(site);j.own={};delete j.meta;return JSON.stringify(j).replace(/"song:[^"]*"/g,'""').replace(/"(own|clip):[^"]*"/g,'"flower"')}
const through=async(bytes,stream)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
async function remixCode(site){const b=await through(new TextEncoder().encode(forRemix(site)),new CompressionStream('deflate-raw'));let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
// Links come from anybody, so a small link that unpacks into something huge is stopped on the way, and openSite checks the rest
async function openRemix(code){const no=()=>Error('That link is broken or cut short. Ask for it again.');if(!/^[\w-]{20,200000}$/.test(code))throw no();let text='';
  try{const r=new Blob([Uint8Array.from(atob(code.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),d=new TextDecoder;let n=0;for(;;){const{done,value}=await r.read();if(done)break;n+=value.length;if(n>REMIX_MOST){r.cancel();throw no()}text+=d.decode(value,{stream:true})}text+=d.decode();return openSite(text)}catch{throw no()}}
