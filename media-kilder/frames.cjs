const {chromium}=require('playwright');const [,,html,out,dur,fps,w,h]=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w,height:+h},deviceScaleFactor:1});await p.goto('file://'+html);await p.waitForTimeout(300);
const n=Math.round(dur*fps);for(let i=0;i<n;i++){await p.evaluate(t=>render(t),i/fps);await p.screenshot({path:`${out}/f${String(i).padStart(4,'0')}.png`});}await b.close();})();
