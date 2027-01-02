import {hfKit} from './hf-kit.js';
export function readHF(data){
 const fail=()=>{throw Error('Use an unmodified White Wolf Hugging Face JSON report.')};
 const {tasks,model,version,rows}=data||{};
 if(version!=='wolf-hf-55'||typeof model!=='string'||model.length>120||/hf_/i.test(model)||!/^[\w.-]+\/[\w.-]+(?::[\w-]+)?$/.test(model))fail();
 if(!Array.isArray(tasks)||!tasks.length||new Set(tasks).size!==tasks.length||tasks.some(k=>!Object.keys(hfKit.tasks).includes(k))||!Array.isArray(rows))fail();
 const clean=tasks.flatMap(k=>{
  const {inputs,fields}=hfKit.tasks[k];
  return Object.keys(inputs).map(key=>{
   const r=rows.find(x=>x?.key===key);
   if(!r||!Number.isSafeInteger(r.ms)||r.ms<0||r.ms>3600000||!r.result)fail();
   if(r.result.error==='invalid'&&Object.keys(r.result).length===1)return {key,ms:r.ms,result:{error:'invalid'}};
   if(Object.keys(r.result).length!==Object.keys(fields).length||Object.entries(fields).some(([f,vals])=>!vals.includes(r.result[f])))fail();
   return {key,ms:r.ms,result:Object.fromEntries(Object.keys(fields).map(f=>[f,r.result[f]]))}
  })
 });
 if(clean.length!==rows.length)fail();
 return {tasks,model,version,rows:clean}
}
export function hfScores(run){
 const right=r=>Object.entries(hfKit.expected[r.key]).every(([k,v])=>r.result[k]===v);
 return run.tasks.map(k=>{
  const task=hfKit.tasks[k],rows=run.rows.filter(r=>Object.hasOwn(task.inputs,r.key));
  return {title:task.title,correct:rows.filter(right).length,total:rows.length,errors:rows.filter(r=>r.result.error).length,rows}
 })
}
