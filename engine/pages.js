'use strict';
// More than one page. The page being changed is always site.sections, the others wait in site.pages with their own sections.
// site.on says which one is open. A site with one page has no list at all, or a list of one
const PAGES={blank:['Blank page','New page',['blank']],about:['About','About',['opening','story','numbers','footer']],work:['Pictures','Gallery',['opening','gallery','footer']],prices:['Prices','Prices',['opening','prices','questions','footer']],ask:['Questions','Questions',['opening','questions','contact','footer']],contact:['Contact','Contact',['opening','contact','footer']]};
const PAGE_SAYS={about:'Say who is behind this, in one plain line.',work:'Say what people are looking at.',prices:'Say what is included, in one plain line.',ask:'The things people ask most.',contact:'Say how fast you usually answer.'},MOST_PAGES=12;
const pagesOf=site=>site.pages?.length?site.pages.map(p=>p.id===site.on?{...p,sections:site.sections}:p):[{id:'home',name:'Home',sections:site.sections}];
const manyPages=site=>site.pages?.length>1;
// The same site, seen from another page
const viewOf=(site,id)=>{const pages=pagesOf(site),p=pages.find(x=>x.id===id)||pages[0];return{...site,pages,on:p.id,sections:p.sections}};
// Every section of every page in one list, for questions about the whole site
const wholeOf=site=>manyPages(site)?{...site,pages:undefined,on:undefined,sections:pagesOf(site).flatMap(p=>p.sections)}:site;
// The first page is index.html, the others are named after themselves
function fileOf(site,id){const used=new Set(['index']);for(const[i,p]of pagesOf(site).entries()){let n='index';if(i){const s=slug(p.name),b=/[a-z0-9]/i.test(p.name.normalize('NFKD'))?s:'page';n=b;for(let k=2;used.has(n);k++)n=b+'-'+k;used.add(n)}if(p.id===id)return n+'.html'}return'index.html'}
// Where a link typed by somebody goes: {href, page}. Null when there is no such place
function wayTo(site,link){const l=safeLink(link||'#contact');
  if(l.startsWith('page:')){const p=pagesOf(site).find(x=>x.id===l.slice(5));return p?{href:fileOf(site,p.id),page:p.id}:null}
  if(l[0]!=='#')return{href:l};const has=v=>v.sections.some(s=>anchor(v,s)===l.slice(1));if(l==='#top'||has(site))return{href:l};
  if(manyPages(site))for(const p of pagesOf(site))if(p.id!==site.on&&has(viewOf(site,p.id)))return{href:fileOf(site,p.id)+l,page:p.id};return null}
const hrefTo=(site,link,edit)=>{const w=wayTo(site,link)||{href:link?.startsWith('page:')?'index.html':safeLink(link||'#contact')};return`href="${esc(w.href)}"${edit&&w.page?` data-page="${w.page}"`:''}`};

/* ---------- changing the pages of a site ---------- */
const listPages=s=>{if(!s.pages?.length){s.pages=[{id:'home',name:'Home'}];s.on='home'}return s.pages};
function turnTo(s,id){const L=listPages(s),to=L.find(p=>p.id===id);if(!to||id===s.on)return;L.find(p=>p.id===s.on).sections=s.sections;s.sections=to.sections;delete to.sections;s.on=id}
// A new page starts with the last line of the page before it, so they belong together
function addPage(s,kind){const L=listPages(s),[,name,kinds]=PAGES[kind],id=newId(),foot=s.sections.find(x=>x.kind==='footer');let n=name;for(let k=2;L.some(p=>p.name===n);k++)n=name+' '+k;
  const sections=kinds.map(k=>({...structuredClone(k==='footer'&&foot?foot:k==='opening'?{kind:k,design:SECTIONS.opening.designs.findIndex(d=>d[0]==='Just a title'),title:name,text:PAGE_SAYS[kind]}:{kind:k,design:0,...SECTIONS[k].blank}),id:newId()}));
  for(const x of sections)for(const a of x.add||[])a.id=newId();L.push({id,name:n,sections});turnTo(s,id);return id}
function dropPage(s,id){if(!manyPages(s))return;if(s.on===id)turnTo(s,s.pages.find(p=>p.id!==id).id);s.pages=s.pages.filter(p=>p.id!==id);if(s.meta?.pages)delete s.meta.pages[id]}
function movePage(s,id,by){const i=s.pages.findIndex(p=>p.id===id),j=i+by;if(i<0||j<0||j>=s.pages.length)return;s.pages.splice(j,0,s.pages.splice(i,1)[0])}
