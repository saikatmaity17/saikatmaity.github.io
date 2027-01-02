import {validate} from './model.js';

const groups72=[
 ['Study activity',['events','active','paused','skip','cycles','checks','ratings']],
 ['Study clock',['timer','sessions']],
 ['Evidence and projects',['evidence']],
 ['Display name',['name']],['Study hours',['hours']],['Interests',['interests']],
 ['Focus',['focus']],['Theme',['light']]
];
const canonical72=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
const clean72=x=>validate(JSON.parse(JSON.stringify(x)));
export function compare72(original,draft,saved){
 const [base,local,cloud]=[original,draft,saved].map(clean72);
 const result=clean72(cloud),conflicts=[];
 let mine=0,theirs=0;
 function field(label,b,l,c,write){
  const source=canonical72(b),left=canonical72(l),right=canonical72(c);
  if(left===right)return;
  if(left===source){theirs++;return}
  if(right===source){mine++;write(l);return}
  conflicts.push({label,local:l,cloud:c,write});
 }
 for(const [label,keys] of groups72){
  const pick=x=>Object.fromEntries(keys.map(k=>[k,x[k]]));
  field(label,pick(base),pick(local),pick(cloud),x=>Object.assign(result,x));
 }
 for(const d of new Set([...Object.keys(base.notes),...Object.keys(local.notes),...Object.keys(cloud.notes)])){
  field('Journal · '+d,base.notes[d],local.notes[d],cloud.notes[d],value=>{
   if(value===undefined)delete result.notes[d];else result.notes[d]=value;
  });
 }
 return {mine,theirs,conflicts,resolve(choices){
  if(choices.length!==conflicts.length||conflicts.some((_,i)=>!['local','cloud'].includes(choices[i])))throw Error('Choose a version for each conflict');
  conflicts.forEach((item,i)=>item.write(item[choices[i]]));
  return clean72(result);
 }};
}

export function review72(review,esc,btn){
 if(!review)return '';
 const {plan,revision}=review;
 const show=value=>esc(value===undefined?'Removed':typeof value==='string'?value:JSON.stringify(value,null,2));
 return `<section class="card reconcile72"><div class="eyebrow">Review revision ${revision}</div>
 <h2>Compare your changes</h2><p>${plan.mine} changes from this tab and ${plan.theirs} from the cloud can be combined. ${plan.conflicts.length} need your decision. Related activity stays together.</p>
 ${plan.conflicts.map((x,i)=>`<fieldset><legend>${esc(x.label)}</legend><div class="grid71">${['local','cloud'].map(key=>`<label><input type="radio" name="pick72-${i}" value="${key}"> ${key==='local'?'This tab':'Cloud'}<pre>${show(x[key])}</pre></label>`).join('')}</div></fieldset>`).join('')}
 <p>Applying creates an unsynced draft. Export a copy before replacing your changes. Automatic sync stays paused.</p>
 <div class="actions">${btn('acctApply72','Apply to draft','primary')+btn('backup','Export this tab')+btn('acctExport72','Export cloud copy')+btn('acctCancel72','Cancel')}</div></section>`;
}
