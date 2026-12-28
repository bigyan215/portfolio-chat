// Birthday photo collage. node birthday/collage.js [post|story]  -> out/bday/collage-<name>.png
// Photos and the generated cake and stadium live in out/ (not in git). Every print carries the true year of its photo.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),D=path.join(__dirname,'..');
const IM={stadium:'bday/stadium.jpg',cake:'bday/cakecut.png',m2005:0,m2008:0,poy:0,f14b:0,m18:0,psg:0,mia3:0,e26c:0,getafe:0};
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
await p.goto('file://'+D+'/reels.html');await require('../photos.js')(p);
await p.evaluate(async IM=>{await Promise.all(['800 50px Mont','600 50px Int','700 50px Hand'].map(x=>document.fonts.load(x)));for(const k in IM){const i=new Image();i.src='out/'+(IM[k]||`bio/img/${k}.jpg`);await i.decode();IMG[k]=i}},IM);
for(const name of process.argv[2]?[process.argv[2]]:['post','story']){const url=await p.evaluate(name=>{
  const story=name==='story',w=1080,h=story?1920:1350,c=g.canvas;c.width=w*2;c.height=h*2;g.setTransform(2,0,0,2,0,0);g.imageSmoothingQuality='high';
  cam(IMG.stadium,540,story?960:760,1,0,0,w,h);const G=g.createLinearGradient(0,0,0,h);G.addColorStop(0,'rgba(7,18,37,.88)');G.addColorStop(.3,'rgba(7,18,37,.45)');G.addColorStop(1,'rgba(7,18,37,.35)');g.fillStyle=G;g.fillRect(0,0,w,h);
  // a print: photo, window centre, print centre and size, tilt, label
  const print=(k,cx,cy,cw,x,y,pw,ph,rot,label)=>{g.save();g.translate(x,y);g.rotate(rot*Math.PI/180);g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=36;g.shadowOffsetY=14;g.fillStyle='#fbfaf5';g.fillRect(-pw/2-10,-ph/2-10,pw+20,ph+64);g.shadowColor='transparent';
    cam(IMG[k],cx,cy,pw/cw,-pw/2,-ph/2,pw,ph);T(label,0,ph/2+42,46,NAVY,{f:'Hand',w:700,max:pw});g.restore()};
  const P1=story?[
    ['m2005',440,400,640,205,560,300,350,-5,'2005'],['poy',900,900,1650,875,570,300,350,5,'2011'],
    ['getafe',330,250,560,190,975,280,250,4,'2007'],['m18',353,390,640,890,990,280,300,-4,'2018'],
    ['f14b',1230,800,1000,185,1340,270,300,-5,'2014'],['mia3',930,760,1400,900,1385,270,300,6,'2025'],
    ['team',530,262,520,540,755,400,470,-1,'2022']]
  :[['m2005',440,400,640,170,385,250,290,-6,'2005'],['poy',900,900,1650,912,385,250,290,6,'2011'],
    ['getafe',330,250,560,150,725,240,215,5,'2007'],['m18',353,390,640,930,740,230,250,-5,'2018'],
    ['f14b',1230,800,1000,160,1065,230,250,-5,'2014'],['mia3',930,760,1400,925,1085,230,260,6,'2025'],
    ['team',530,262,520,540,452,360,390,-1,'2022']];
  P1.forEach(a=>print(...a));
  // cake
  const cw=story?520:430,ch=cw*1145/950,cx=540-cw/2,cy=story?1118:812,s=cw/950;g.save();g.fillStyle='rgba(0,0,0,.5)';g.filter='blur(24px)';g.beginPath();g.ellipse(540,cy+ch*.9,cw*.56,46,0,0,7);g.fill();g.restore();
  g.save();g.globalCompositeOperation='lighter';const R=g.createRadialGradient(540,cy+40,0,540,cy+40,cw*.75);R.addColorStop(0,'rgba(255,170,60,.5)');R.addColorStop(1,'rgba(255,150,40,0)');g.fillStyle=R;g.fillRect(0,0,w,h);g.restore();
  g.drawImage(IMG.cake,cx,cy,cw,ch);
  for(const fx of [407,569]){const x=cx+fx*s,y=cy+18*s;g.save();g.shadowColor='#ffb347';g.shadowBlur=60;const F=g.createLinearGradient(0,y-95*s,0,y);F.addColorStop(0,'#ffb52e');F.addColorStop(.5,'#fff3c4');F.addColorStop(1,'#ff9a2e');g.fillStyle=F;g.beginPath();g.moveTo(x,y-105*s);g.bezierCurveTo(x+34*s,y-45*s,x+24*s,y,x,y);g.bezierCurveTo(x-24*s,y,x-34*s,y-45*s,x,y-105*s);g.fill();g.fill();g.restore()}
  // headline
  g.fillStyle=SKY;g.fillRect(0,0,w,story?40:26);g.fillStyle=WHITE;g.fillRect(0,story?14:9,w,story?13:9);
  const y0=story?250:128;g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=24;T('Happy 40th, Leo',540,y0,story?118:104,WHITE,{max:story?960:770});T('24 June 2027',540,y0+(story?74:64),story?56:48,GOLD,{w:700});g.shadowBlur=0;
  g.drawImage(IMG.emblem,story?460:958,story?1772:44,story?160:100,story?134:84);
  return c.toDataURL('image/png')},name);
  fs.writeFileSync(`${D}/out/bday/collage-${name}.png`,Buffer.from(url.split(',')[1],'base64'))}
await b.close()})();
