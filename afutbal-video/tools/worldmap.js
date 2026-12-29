// node tools/worldmap.js -> out/worldmap.png: the biography's map outlines as one picture (x = 6 * (lon+180)/360*1000, y = 6 * (mercator - 150)).
const {chromium}=require('playwright'),fs=require('fs'),D=__dirname+'/../out/';
(async()=>{const m=JSON.parse(fs.readFileSync(D+'bio/map.json')),b=await chromium.launch(),p=await b.newPage({viewport:{width:6000,height:3300}});
  await p.setContent(`<body style="margin:0;background:#2f6fb3"><svg width="6000" height="3300" viewBox="0 150 1000 550"><path d="${m.land}" fill="#7fb77e" stroke="#e8f3e6" stroke-width=".35"/></svg>`);await p.screenshot({path:D+'worldmap.png'});await b.close()})();
