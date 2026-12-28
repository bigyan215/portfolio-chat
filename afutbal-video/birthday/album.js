// Second birthday collage, from the page owner's own photos: node birthday/album.js  -> out/album/collage-<post|story>.png
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),D=path.join(__dirname,'..');
const K=['baby','orange','newells','smile','header','rome','dor1','berlin','copa21','copas','mls','kiss','sleep'];
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
await p.goto('file://'+D+'/reels.html');await require('../photos.js')(p);
await p.evaluate(async K=>{await Promise.all(['800 50px Mont','700 50px Hand'].map(x=>document.fonts.load(x)));for(const k of [...K,'stadium']){const i=new Image();i.src=k==='stadium'?'out/bday/stadium.jpg':`out/album/${k}.jpg`;await i.decode();IMG[k]=i}},K);
for(const name of ['post','story']){const url=await p.evaluate(name=>{const story=name==='story',w=1080,h=story?1920:1350,c=g.canvas;c.width=w*2;c.height=h*2;g.setTransform(2,0,0,2,0,0);g.imageSmoothingQuality='high';
  cam(IMG.stadium,540,900,1,0,0,w,h);g.fillStyle='rgba(7,18,37,.62)';g.fillRect(0,0,w,h);
  // [photo, focus x, focus y (0-1), share of the row]
  const rows=[[['baby',.55,.33,1],['orange',.58,.3,1],['newells',.45,.28,1.12],['smile',.42,.38,1]],
    [['header',.5,.45,1],['40',0,0,1.35],['rome',.52,.52,1]],
    [['dor1',.5,.4,1],['kiss',.55,.35,1.35],['berlin',.45,.4,1]],
    [['copa21',.45,.32,1],['copas',.5,.42,1.3],['mls',.5,.45,1],['sleep',.42,.42,1.15]]];
  const gap=10,m=24,top=story?330:196,bot=story?1700:h-24,hs=[1,1.12,1.3,.9],tot=hs.reduce((a,b)=>a+b),av=bot-top-gap*3;let y=top;
  rows.forEach((r,i)=>{const rh=av*hs[i]/tot,sw=r.reduce((a,t)=>a+t[3],0),aw=w-2*m-gap*(r.length-1);let x=m;
    for(const [k,u,v,s] of r){const tw=aw*s/sw;g.save();g.beginPath();g.roundRect(x,y,tw,rh,10);g.clip();
      if(k==='40'){const G=g.createLinearGradient(x,y,x+tw,y+rh);G.addColorStop(0,'#123064');G.addColorStop(1,NAVY);g.fillStyle=G;g.fillRect(x,y,tw,rh);const cx=x+tw/2,F=g.createLinearGradient(0,y+rh*.2,0,y+rh*.75);F.addColorStop(0,'#fff0b0');F.addColorStop(.5,GOLD);F.addColorStop(1,'#b07a12');T('40',cx,y+rh*.66,story?270:225,F,{max:tw*.86});T('today',cx,y+rh*.87,story?64:54,WHITE,{f:'Hand',w:700})}
      else{const im=IMG[k];cam(im,u*im.width,v*im.height,0,x,y,tw,rh)}g.restore();x+=tw+gap}y+=rh+gap});
  g.fillStyle=SKY;g.fillRect(0,0,w,story?40:26);g.fillStyle=WHITE;g.fillRect(0,story?14:9,w,story?13:9);
  const y0=story?210:112;T('Happy 40th, Leo',540,y0,story?112:92,WHITE,{max:story?960:780});T('24 June 2027',540,y0+(story?70:56),story?52:42,GOLD,{w:700});g.drawImage(IMG.emblem,story?460:958,story?1738:44,story?160:100,story?134:84);return c.toDataURL('image/png')},name);
  fs.writeFileSync(`${D}/out/album/collage-${name}.png`,Buffer.from(url.split(',')[1],'base64'))}await b.close()})();
