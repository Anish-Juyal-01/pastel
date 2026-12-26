// The only code that runs on our server. It swaps a Vercel sign-in for a key that lasts an hour, and stores nothing.
// The secret never leaves this file. The person's browser keeps a signed note saying which connection is theirs, so publishing again needs no new sign-in.
import{createHmac,timingSafeEqual}from'node:crypto';
const HOME='https://pastel-anish.vercel.app',NOTE='__Host-pastel',env=()=>({slug:process.env.PUBLISH_SLUG,id:process.env.PUBLISH_ID,secret:process.env.PUBLISH_SECRET});
const json=(o,status=200,more={})=>new Response(JSON.stringify(o),{status,headers:{'content-type':'application/json','cache-control':'no-store',...more}}),sign=(v,s)=>createHmac('sha256',s).update('pastel:'+v).digest('base64url');
const readNote=(r,s)=>{const m=new RegExp(`(?:^|; )${NOTE}=(icfg_\\w{1,60})\\.([\\w-]{43})(?:;|$)`).exec(r.headers.get('cookie')||'');return m&&timingSafeEqual(Buffer.from(m[2]),Buffer.from(sign(m[1],s)))?m[1]:null};
// Says whether publishing is set up. Until it is, the builder doesn't show the button
export function GET(){const e=env();return json({slug:e.slug&&e.id&&e.secret&&/^[\w-]{1,64}$/.test(e.slug)?e.slug:null,home:HOME})}
export async function POST(request){const e=env();if(!e.id||!e.secret)return json({error:'off'},503);
  if(request.headers.get('origin')!==HOME)return json({error:'origin'},403);
  let b;try{const t=await request.text();if(t.length>4000)throw 0;b=JSON.parse(t)}catch{return json({error:'request'},400)}
  const form={client_id:e.id,client_secret:e.secret};
  if(typeof b?.code==='string'&&/^[\w-]{8,200}$/.test(b.code))Object.assign(form,{code:b.code,redirect_uri:HOME+'/connected.html'});
  else{const i=readNote(request,e.secret);if(!i)return json({error:'connect'},401);Object.assign(form,{grant_type:'client_credentials',installation_id:i})}
  let r,j;try{r=await fetch('https://api.vercel.com/v2/oauth/access_token',{method:'POST',body:new URLSearchParams(form),signal:AbortSignal.timeout(9000)});j=await r.json()}catch{return json({error:'vercel'},502)}
  // A refusal means the connection is gone, so forget the note and let them connect again. Anything else is Vercel having a bad moment
  if(!r.ok||typeof j.access_token!=='string')return r.status>=500||r.status===429?json({error:'vercel'},502):json({error:'connect'},401,{'set-cookie':`${NOTE}=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0`});
  const i=j.installation_id;return json({key:j.access_token,team:j.team_id||null},200,/^icfg_\w{1,60}$/.test(i||'')?{'set-cookie':`${NOTE}=${i}.${sign(i,e.secret)}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=7776000`}:{})}
