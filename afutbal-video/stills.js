// node stills.js <id-prefix> [beats...]  -> out/check-<id>.jpg contact sheet
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const [,,pre,...bs]=process.argv,b=await chromium.launch({args:['--allow-file-access-from-files']});
await Promise.all(fs.readdirSync(__dirname+'/reels').filter(f=>f.startsWith(pre)||pre==='all').map(async f=>{const p=await b.newPage();p.on('pageerror',e=>console.error(f,e.message));
  await p.goto('file://'+__dirname+'/reels.html');await require('./photos.js')(p);await require('./clips.js')(p);await require('./toon.js')(p);await p.addScriptTag({path:path.join(__dirname,'reels',f)});
  const url=await p.evaluate(async([id,bs])=>{await Promise.all(['800 50px Mont','600 50px Int','600 50px Hand','600 50px Mono'].map(x=>document.fonts.load(x)));
    const s=document.createElement('canvas');s.width=bs.length/2*306;s.height=1080;const q=s.getContext('2d');await prep(id,bs);bs.forEach((b,i)=>{frame(id,b);q.drawImage(document.getElementById('c'),i%(bs.length/2)*306,Math.floor(i/(bs.length/2))*540,302,537)});return s.toDataURL('image/jpeg',.9)},
    [f.slice(0,-3),(bs.length?bs.map(Number):[0,4,9,14,20,26,32,38,43.5,47,50,52.5,55.5,61])]);
  fs.mkdirSync(__dirname+'/out',{recursive:true});fs.writeFileSync(`${__dirname}/out/check-${f.slice(0,-3)}.jpg`,Buffer.from(url.split(',')[1],'base64'));}));await b.close();})();
