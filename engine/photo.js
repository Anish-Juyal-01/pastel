'use strict';
// Color sets from a photo. The few colors that make up the photo are found first, then each gets a job its words stay readable in.
function mainColors(px,k=6){const P=[];const step=Math.max(4,Math.floor(px.length/4/2400)*4);
  for(let i=0;i<px.length;i+=step){if(px[i+3]<128)continue;const[L,C,H]=toLch('#'+[px[i],px[i+1],px[i+2]].map(v=>v.toString(16).padStart(2,'0')).join(''));P.push([L,Math.cos(H)*C*2.2,Math.sin(H)*C*2.2])}
  if(!P.length)P.push([.5,0,0]);const far=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2;
  // Starts from colors that are far apart, so a small bright thing in a grey photo still counts
  const M=[P[0].slice()];while(M.length<k){let best=P[0],d=-1;for(const p of P){const m=Math.min(...M.map(q=>far(p,q)));if(m>d){d=m;best=p}}if(d<1e-4)break;M.push(best.slice())}
  let n=[];for(let t=0;t<8;t++){const S=M.map(()=>[0,0,0,0]);for(const p of P){let b=0;for(let i=1;i<M.length;i++)if(far(p,M[i])<far(p,M[b]))b=i;S[b][0]+=p[0];S[b][1]+=p[1];S[b][2]+=p[2];S[b][3]++}S.forEach((s,i)=>{if(s[3])M[i]=[s[0]/s[3],s[1]/s[3],s[2]/s[3]]});n=S.map(s=>s[3]/P.length)}
  return M.map(([L,a,b],i)=>({L,C:Math.hypot(a,b)/2.2,H:Math.atan2(b,a),n:n[i]})).filter(c=>c.n>.004)}
function setsFromPixels(px){const all=mainColors(px),by=f=>all.reduce((a,b)=>f(b)>f(a)?b:a),turn=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
  const star=by(c=>c.C*c.n**.35),grey=star.C<.03,second=by(c=>(turn(c.H,star.H)>.5?1:.25)*(c===star?.1:1)*(c.C+.01)*c.n**.35),pale=by(c=>c.L*c.n**.1),deep=by(c=>(1-c.L)*c.n**.1),cap=(c,m)=>Math.min(c.C,m),on=(...x)=>toHex(...x),fin=s=>({...s,on:readable(s.a,'#ffffff','#000000'),con:readable(s.c,'#ffffff','#000000')}),mid=(v,a,b)=>Math.min(b,Math.max(a,v)),strong=grey?0:Math.max(star.C,.09);
  return[['Light',fin({bg:on(.955,cap(pale,.03),pale.H),ink:on(.22,cap(deep,.06),deep.H),a:on(grey?.3:mid(star.L,.46,.7),strong,star.H),b:on(.87,cap(second,.09),second.H),c:on(.38,cap(second,.11),second.H)})],
    ['Colorful',fin({bg:on(mid(star.L,.8,.87),Math.min(strong,.13),star.H),ink:on(.2,cap(deep,.05),deep.H),a:on(.41,Math.max(cap(second,.15),grey?0:.07),second.H),b:on(.95,cap(pale,.04),pale.H),c:on(.31,cap(deep,.09),deep.H)})],
    ['Soft',fin({bg:on(.92,cap(second,.045),second.H),ink:on(.25,cap(deep,.06),deep.H),a:on(.44,Math.min(strong,.12),star.H),b:on(.84,Math.min(strong,.08),star.H),c:on(.42,cap(deep,.08),deep.H)})],
    ['Dark',fin({bg:on(.2,cap(deep,.05),deep.H),ink:on(.96,cap(pale,.02),pale.H),a:on(Math.max(.74,star.L),strong,star.H),b:on(.88,cap(second,.07),second.H),c:on(.4,cap(second,.11),second.H)})]].map(([name,s])=>({name,set:Object.fromEntries(ROLES.map(r=>[r,s[r]]))}))}
