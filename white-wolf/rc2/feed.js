// Keep only bounded, displayable fields from the official schema.
export function parseFeed(input){
 const safe=(v,n=300)=>typeof v==='string'&&v.length>0&&v.length<=n;
 if(!input||!Array.isArray(input.vulnerabilities)||input.vulnerabilities.length<1||
 input.vulnerabilities.length>50000||!Number.isInteger(input.count)||input.count!==input.vulnerabilities.length||
 !safe(input.dateReleased,60)||!Number.isFinite(Date.parse(input.dateReleased)))throw Error('Invalid catalogue');
 const records=input.vulnerabilities.map(x=>{
  const {cveID,vendorProject,product,dateAdded,requiredAction}=x;
  if(!safe(cveID,40)||!/^CVE-\d{4}-\d{4,19}$/.test(cveID)||!safe(vendorProject)||!safe(product)||
  !safe(dateAdded,10)||!/^\d{4}-\d\d-\d\d$/.test(dateAdded)||!Number.isFinite(Date.parse(dateAdded))||new Date(dateAdded).toISOString().slice(0,10)!==dateAdded||
  !safe(requiredAction,4000))throw Error('Invalid KEV fields');
  return {cveID,vendorProject,product,dateAdded,requiredAction}
 });
 return {dateReleased:input.dateReleased,count:input.count,vulnerabilities:records.sort((a,b)=>b.dateAdded.localeCompare(a.dateAdded)).slice(0,10)}
}
