// Stable route names and storage are public compatibility contracts.
export const routes60 = [
 'today','curriculum','quests','skills','resources','defence','assessment','automation','agents','review-code',
 'cloud','projects','portfolio','certifications','dubai','research','interviews','progress','notes','intelligence',
 'knowledge','cases','mindset','capstone','teams','revision','foundations','videos','offline','drills',
 'learning','studio','career','lab','study','center','practice','network','mentor','assessments','laboratory','account','campus','commercial'
]

export function routeIndex60(hash       )        {
 return Math.max(0,routes60.findIndex(name=>hash==='#'+name))
}
export const groups60 = [
 [0,41,42,39,38,34,2,25,17,18],
 [1,26,37,5,6,24,7,8,9,10,3,30],
 [40,36,21,22,29,33,31,35],
 [15,20,19],
 [32,14,13,16,11,23,12],
 [4,27,28,43]
]

export function profileStore60   (db        ,parse               ){
 const active='ww.academy.v6', legacy='ww.academy.v1', previous=active+'.previous'
 let expected=db.getItem(active)
 const original=db.getItem(legacy)
 const raw=expected??original
 const decode=(text       )=>parse(JSON.parse(text))
 const initial=raw===null?null:decode(raw)
 const checkCurrent=()=>{
  if(db.getItem(active)!==expected || (expected===null && db.getItem(legacy)!==original))
   throw Error('Another tab changed your work. Export your edits and reload.')
 }
 function commit(value  ,restore=false){
  const text=JSON.stringify(value)
  if(restore)decode(text)
  checkCurrent()
  const before=expected
  if(restore && before!==null){
   db.setItem(previous,before)
   if(db.getItem(previous)!==before)throw Error('Recovery snapshot unavailable')
  }
  checkCurrent()
  db.setItem(active,text)
  try{
   if(db.getItem(active)!==text)throw Error('Save could not be verified')
   expected=text
  }catch(error){
   if(db.getItem(active)===text){
    if(before===null)db.removeItem(active)
    else db.setItem(active,before)
   }
   throw error
  }
 }
 function recover(){
  const text=db.getItem(previous)??original
  return text===null?null:decode(text)
 }
 return {initial,commit,recover,legacy:expected===null && original!==null}
}
export async function readData60(name       ){
 const response=await fetch('./data/'+name+'.json',{signal:AbortSignal.timeout(12000)})
 if(!response.ok)throw Error(name)
 return response.json()
}
