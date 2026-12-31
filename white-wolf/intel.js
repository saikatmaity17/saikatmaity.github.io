const intelHosts=['github.com','www.bleepingcomputer.com','arxiv.org','www.cve.org','www.wireshark.org','suricata.io','www.microsoft.com','www.anthropic.com','raw.githubusercontent.com','api.github.com','epss.cyentia.com','rss.arxiv.org'];
export function sourceURL(url){
 try{
  const u=new URL(url);
  return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&intelHosts.includes(u.hostname)?u.href:''
 }catch{return ''}
}
export function briefIndex({groups,reading}){
 const scores=groups.FIRST.items||{},kev=groups.CISA.items;
 const listed=new Set(kev.map(x=>x.cve));
 const disclosures=new Map((groups.GitHub.items||[]).filter(x=>x.cve).map(x=>[x.cve,x]));
 const records=Object.entries(groups).flatMap(([source,g])=>source==='FIRST'?[]:(g.items||[]).map(x=>{
  const ref=disclosures.get(x.cve);
  return {...x,source,kev:listed.has(x.cve),epss:scores[x.cve],cvss:x.cvss??ref?.cvss,vector:x.vector||ref?.vector,
   url:x.url||'https://www.cve.org/CVERecord?id='+x.cve}
 }));
 return [...records,...reading].sort((a,b)=>b.date.localeCompare(a.date))
}
export function monthsFor(kev,date){
 const start=new Date(date+'T00:00:00Z');
 return Array.from({length:12},(_,i)=>{
  const month=new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+i-11,1)).toISOString().slice(0,7);
  return {month,n:kev.filter(x=>x.date.startsWith(month)).length}
 })
}
export function filterBrief(records,{topic,month,query,watch,order}){
 const terms=watch.toLowerCase().split(',').map(x=>x.trim()).filter(Boolean);
 const hits=records.filter(x=>{
  const text=[x.cve,x.title,x.summary,x.source,x.category].join(' ').toLowerCase();
  if(!text.includes(query.trim().toLowerCase())||!x.date.startsWith(month))return false;
  if(topic==='Watching')return terms.some(t=>text.includes(t));
  return topic==='All'||topic===x.category||(topic==='AI'&&x.ai)
 });
 if(order!=='date')hits.sort((a,b)=>(b[order]??-1)-(a[order]??-1));
 return hits
}
export function signalAge(group,now){
 if(!group.checked)return 'Unavailable';
 if(group.failed)return 'Refresh failed · saved copy';
 return now-Date.parse(group.checked)>48*3600000?'Check overdue':'Checked within 48h'
}
