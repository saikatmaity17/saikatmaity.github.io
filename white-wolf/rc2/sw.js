const root=self.registration.scope,prefix='wolf:'+root+'|',key=prefix+'8b3b69c55ba4a4e92943da59df8faddae738987c5d72bc31a608b39ce8664674';
const assets=new Set(["commercial.js","campus.js","sync72.js","pulse71.js","collect71.mjs","data/pulse.json","LICENSE.txt","home70.js","icon-192.png","icon-512.png","accounts.js","tenant.js","engine68.js","engine-source68.js","laboratory.js","assessment.js","operations.js","snapshot66.js","weekly65.js","research65.js","mentor.js","mentor-runner.js","certifications.js","data/reading-pack.json","shelf.js","approved.js","NOTICE.txt","data/registry.json","data/archive.json","index.html","style.css","summit.webp","Apache.txt","FontLicense.txt","OpenSans-Semibold.ttf","OpenSans-Regular.ttf","OpenSans-Bold.ttf","directory.js","discovery.js","foundation.js","app.js","intel.js","coach.js","kit.js","workbench.js","scholar.js","career.js","career-ui.js","paired-kit.js","paired.js","paired-ui.js","hf-kit.js","hf.js","planner.js","runner57.js","center.js","digest.js","rules59.js","practice.js","netlab.js","network.js","catalog.js","agents.js","enterprise.js","curriculum.js","feed.js","graph.js","icons.js","model.js","plan.js","data/cases.json","data/papers.json","data/intel.json","data/career.json","data/kev-schema.json","data/projects.json","data/resources.json","manifest.webmanifest","register.js","profile.js"].map(path=>new URL(path,root).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll([...assets].map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(!u.href.startsWith(root))return;
 if(e.request.mode==='navigate'){u.search='';u.hash='';}
 const url=u.href===root?root+'index.html':u.href;
 if(assets.has(url))e.respondWith(caches.open(key).then(c=>c.match(url)).then(r=>r||fetch(e.request)));
});