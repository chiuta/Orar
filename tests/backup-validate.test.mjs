// node tests/backup-validate.test.mjs (needs playwright)
import {chromium} from 'playwright';
import {fileURLToPath} from 'url';import {dirname,join} from 'path';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+root+'/index.html');
await p.evaluate(()=>{localStorage.setItem('fff.orar.events','[]')});
const bad={format:'fff-bundle',schema:1,app:'orar',data:{}};
const kev='fff.orar.events';bad.data[kev]='{not json';
await p.setInputFiles('#d-bk-file',{name:'b.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(bad))});
await p.waitForFunction(()=>document.getElementById('d-bk-err').textContent.length>0,null,{timeout:5000});
const after=await p.evaluate(()=>localStorage.getItem('fff.orar.events'));
console.log(after,errs);
if(after!=='[]'||errs.length)process.exit(1);
await b.close();
