export {weeks} from './curriculum.js';
export const tracks=['Foundations','Cyber Defence','Penetration Testing','AI Automation','Agentic AI','Vulnerability Research','Cloud Security','Red & Purple Team'];
export const day=86400000;
export const today=()=>new Date(Date.now()+4*3600000).toISOString().slice(0,10);
