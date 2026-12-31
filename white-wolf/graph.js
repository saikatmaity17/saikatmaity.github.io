// A neighbourhood is rendered as real buttons over a static SVG edge layer.
// All node labels here are editorial strings. Imported notes never enter the SVG.
export const facets=[
 ['assumption','Assumption',36],['cause','Root cause',9],['precondition','Precondition',25],
 ['objective','Objective',6],['impact','Consequence',37],['detect','Detection',20],
 ['fix','Remediation',5],['verify','Verification',30]
];
export function web(c,selected,{btn,I,esc},mini=false){
 const nodes=facets.map(([id,l,icon],i)=>{
  const a=i*Math.PI/4-Math.PI/2;
  return {id,l,icon,x:50+36*Math.cos(a),y:50+41*Math.sin(a)}
 });
 const lines=nodes.map(({x,y},i)=>{
  const peer=nodes[(i+1)%nodes.length];
  return `<path d="M50 50L${x} ${y}L${peer.x} ${peer.y}" vector-effect="non-scaling-stroke"/>`
 }).join('');
 return `<div class="net ${mini?'mini':''}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g stroke="currentColor" fill="none" stroke-width="1.2">${lines}<ellipse cx="50" cy="50" rx="28" ry="32" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/></g></svg>
 <div class="hub">${btn('case:'+c.id,I(3,mini?22:29)+(mini?'':esc(c.tech)),'rootNode','Investigate '+c.title)}</div>
 ${nodes.map(({id,l,icon,x,y},i)=>`<div class="point tone${i%4}" style="left:${x}%;top:${y}%">${btn('facet:'+c.id+','+id,I(icon,mini?16:20)+(mini?'':l),selected===id&&!mini?'active':'',l+' · '+c.tech)}</div>`).join('')}</div>`
}
export function graphDetail(c,selected,{btn,I,esc,tag,ext,resourceLink,projectRow,card},cases,projects,lessons){
 const [key,label,icon]=facets.find(f=>f[0]===selected)||facets[0];
 const related=c.related.map(id=>cases.find(v=>v.id===id));
 const ws=lessons.filter(w=>w.caseId===c.id);
 const paper=({0:'alertpaper',1:'alertpaper',2:'alertpaper',3:'alertpaper',4:c.id==='agent'?'plus':'agentdojo',5:'alertpaper',6:'alertpaper',7:'alertpaper'})[c.track];
 return `<div class="webgrid">${card(esc(c.tech),web(c,key,{btn,I,esc})+`<div class="steps">${c.flow.map(esc).join(I(29,16))}</div>`,btn('case:'+c.id,'Open lab','link'))}
 ${card(I(icon)+' '+label,`<p>${esc(c[key])}</p><div class="actions">${facets.map(([id,l])=>btn('facet:'+c.id+','+id,l,key===id?'selected chip':'chip')).join('')}</div><h3>Possible interactions</h3>${related.map(v=>`${btn('graph:'+v.id,I(3)+esc(v.tech),'line')}<small>${esc(v.cause)} Check whether this condition also applies before combining the two cases.</small>`).join('')}`)}</div>
 <div class="webgrid">${card('Control review',`<p>Trace the decision boundary between each pair. These are fictional connections to test.</p>${[c,...related].map((x,i)=>`<details ${i?'':'open'}><summary>${esc(x.tech)}</summary><p>${esc(x.precondition)} ${esc(x.impact)}</p><b>Observe</b><p>${esc(x.detect)}</p><b>Prevent and retest</b><p>${esc(x.fix)} ${esc(x.verify)}</p></details>`).join('')}`)}
 ${card('Explore further',`${ws.map(w=>btn('week:'+w.i,I(15)+esc(w.title),'line')).join('')}${projectRow(projects.find(p=>p.id===c.project))}<h3>Research lens</h3>${resourceLink(paper)}<small>Compare the study’s evidence model with this case. The paper is background reading.</small><h3>Framework references</h3>${c.sources.map((u,i)=>ext(u,[c.cwe,c.attack].filter(Boolean)[i])).join(' · ')||'No direct framework mapping claimed.'}<small>Review date ${c.verified}. An ATT&CK tag identifies a monitoring hypothesis. It cannot attribute intent.</small>`)}</div>`
}
