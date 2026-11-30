// Lager PNG (2x, 1200×600) av hver illustrasjon til ghost/tema/assets/bilder/epost/.
// Bilder i e-post må være PNG/JPG, ikke SVG. Bruk: node ghost/velkomstmail/kilder/lag-png.cjs
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:600,height:300},deviceScaleFactor:2});
for(const f of fs.readdirSync(__dirname).filter(f=>/^\d\d-.*\.html$/.test(f))){
 await p.goto('file://'+path.join(__dirname,f));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);
 const ut=path.join(__dirname,'..','..','tema','assets','bilder','epost',f.replace('.html','.png'));await p.locator('.kort').screenshot({path:ut});console.log(ut)}
await b.close()})();
