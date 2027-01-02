// All editorial studies are local. Third-party texts are read as data only.
export function selectSources(list,filters,checks,focus){
 const {q='',track='',level='',mode='All',format='',status=''}=filters;
 const terms=q.toLowerCase().trim().split(/\s+/);
 return list.filter(x=>{
  const done=checks['read.'+x.id],saved=checks['save.'+x.id];
  if(track&&track!==x.track||level&&level!==x.level||format&&format!==x.type)return false;
  if(mode==='Free'&&x.cost!=='Free'||mode==='YouTube'&&x.type!=='Video'||mode==='Offline'&&!x.archive||mode==='Saved'&&!saved)return false;
  if(status==='Completed'&&!done||status==='To study'&&done||status==='Paid'&&x.cost!=='Paid'||status==='Freemium'&&x.cost!=='Freemium')return false;
  const hay=[x.title,x.provider,x.topic,x.track,x.learn,x.exercise,x.type].join(' ').toLowerCase();
  return terms.every(t=>hay.includes(t))
 }).sort((a,b)=>Number(b.track===focus)-Number(a.track===focus)||Number(!!checks['read.'+a.id])-Number(!!checks['read.'+b.id])||Number(b.cost==='Free')-Number(a.cost==='Free')||a.title.localeCompare(b.title))
}
export function studyGuide(items,heading){
 return ['# '+heading,'Study time is an estimate for the exercise. Video duration can vary.',...items.map(x=>[
  '## '+x.title,x.provider+' · '+x.track+' · '+x.level+' · '+x.cost,x.url,x.learn,
  '**Practice** '+x.exercise,'**Publication** '+x.date,'**Checked** '+x.verified+' · '+x.status,
  '**Reuse** '+x.license
 ].join('\n\n'))].join('\n\n')
}
export function catalogUI({filters:f,tracks,items,checks,focus,btn,options,I,esc,videos}){
 const source=(label,field,values)=>`<select data-source="${field}" aria-label="${label}"><option value="">${label}</option>${options(values,f[field])}</select>`;
 const modes=videos?['All','Saved']:['All','Free','YouTube','Offline','Saved'];
 return `<div class="shelfhead"><div class="actions">${modes.map(m=>btn('shelf:'+m,m+' · '+selectSources(items,{mode:m},checks,focus).length,(f.mode||'All')===m?'btn selected chip':'btn chip')).join('')}</div>
 <div class="filters"><input type="search" data-source="q" value="${esc(f.q||'')}" aria-label="Search the collection" placeholder="Topic, title or publisher">
 ${source('All paths','track',tracks)}${source('All levels','level',['Beginner','Intermediate','Advanced'])}
 ${source('Any format','format',[...new Set(items.map(x=>x.type))].sort())}
 ${source('More filters','status',videos?['To study','Completed']:['To study','Completed','Freemium','Paid'])}${btn('shelf:All','Clear','link')}</div>
 <div class="between wrap"><small id="totals" aria-live="polite"></small>${btn('saveList',I(15)+'Save reading list','link')}</div></div>
 <div id="results" class="grid"></div><div class="actions" id="more"></div>`
}
export function sourceCard(x,{btn,card,tag,box,esc,bookmark,I,checks}){
 const video=x.type==='Video';
 return card(btn('res:'+x.id,esc(x.title),'plain'),`<div class="actions">${tag(x.track)}${tag(x.cost)}${x.archive?tag('Offline'):''}</div>
 <p>${esc(x.learn)}</p><small>${esc(x.provider)} · ${esc(x.level)}</small>
 <small>${esc(x.date)} · ${esc(x.type)}</small><div class="between wrap">
 ${btn('res:'+x.id,I(video?26:15,16)+(video?'Watch & practise':x.archive?'Read offline':'Study details'),'link')}
 ${box('read.'+x.id,(checks['read.'+x.id]?'Completed':'Complete')+'<span class="sr"> '+esc(x.title)+'</span>')}</div>`,bookmark(x))
}
