import {collect71,syncDocs71,check71} from './pulse71.js';
import {readFile,writeFile} from 'node:fs/promises';
const p=await collect71();
const old=check71(JSON.parse(await readFile('./data/pulse.json')));
if(old.release>p.release)throw Error('Refusing older data');
try{
 const docs=await syncDocs71();
 const existing=JSON.parse(await readFile('./data/reading-pack.json'));
 if(JSON.stringify(existing.texts)!==JSON.stringify(docs.texts))throw Error('Pack differs');
 p.verified=true;
}catch{console.warn('::warning::Document verification failed. Keeping approved files.')}
await writeFile('./data/pulse.json',JSON.stringify(check71(p))+'\n');
