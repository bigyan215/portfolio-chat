// The story behind his celebration. Real footage and photos; the one scene without a photo is drawn as silhouettes.
(()=>{const id='69-why-the-sky',F=v=>v/30;
const full=(m,cx,cy,vh)=>{const k=(H+70)/vh,vw=W/k,sx=clamp(cx-vw/2,0,m.width-vw),sy=clamp(cy-vh/2,0,m.height-vh);g.imageSmoothingQuality='high';g.drawImage(m,sx,sy,vw,vh,0,-70,W,H+70)};
const low=(a=.8)=>{const t=g.createLinearGradient(0,1150,0,1560);t.addColorStop(0,'rgba(5,12,26,0)');t.addColorStop(1,`rgba(5,12,26,${a})`);g.fillStyle=t;g.fillRect(0,1150,W,H)},li=(b,a,z)=>clamp((b-a)/(z-a));
const win=b=>{backdrop(id,b,.5);foot(id,b,{x:0,y:330,w:W,h:1180});g.fillStyle=GOLD;g.fillRect(0,322,W,8);g.fillRect(0,1510,W,8)};
const man=(x,y,s,o)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#0b1428';g.strokeStyle='#0b1428';g.lineCap='round';g.lineJoin='round';o();g.restore()};
const line=(w,...p)=>{g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()},head=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const field=b=>{grad(-70,1300,'#33507f','#e7a04f','#f6cf7c');g.fillStyle='rgba(255,244,205,.9)';head(760,1040,120);g.fillStyle='#3a2f3c';g.fillRect(0,1230,W,H);g.fillStyle='#2a2431';g.fillRect(0,1300,W,H);
 g.strokeStyle='rgba(20,18,32,.75)';g.lineWidth=12;g.strokeRect(70,1060,250,180);
 const step=io(P(b,16,1.6)),gx=lerp(470,560,step);
 man(860,1420,1,()=>{head(0,-560,52);g.beginPath();g.roundRect(-72,-500,144,270,46);g.fill();line(50,-34,-250,-40,0);line(50,34,-250,42,0);line(38,-62,-460,-112,-390,20,-360);line(38,62,-460,110,-380,-10,-345)});
 man(gx,1420,1,()=>{head(0,-490,48);head(30,-525,26);g.beginPath();g.moveTo(-52,-440);g.quadraticCurveTo(0,-470,52,-440);g.lineTo(104,-70);g.lineTo(-104,-70);g.fill();line(30,-34,-80,-36,0);line(30,34,-80,36,0);const a=step;line(34,46,-410,lerp(90,120,a),lerp(-320,-400,a),lerp(70,205,a),lerp(-240,-430,a));line(34,-46,-410,-96,-330,-136,-270)});
 man(gx-170,1420,1,()=>{head(0,-262,42);g.beginPath();g.roundRect(-44,-222,88,120,26);g.fill();line(30,-20,-110,-24,0);line(30,20,-110,28,0);line(24,36,-200,54,-150,40,-110);line(24,-36,-200,-58,-150,-52,-100)});ball(gx-275,1392,30)};
REELS[id]={title:'Why the sky',full:1,imgs:{kid:'album/orange.jpg',nob:'album/newells.jpg',sun:'bio/img/sunset.jpg',nga:'bio/img/nga2.jpg',kiss:'album/kiss.jpg'},hits:[[7,'whoosh'],[12,'thud'],[16,'touch'],[20,'goal'],[25,'thud'],[31,'whoosh'],[37,'whoosh'],[43,'thud'],[51,'goal']],
cuts:[[0,7.2,'barca',F(18),F(50),{x:[.64,.71]}],[31,37.2,'barca',F(56),F(88),{x:[.55,.72]}]],draw(b){bg(INK);
 if(b<7){win(b);T('Why does he',540,150,96,WHITE);T('point to the sky?',540,265,112,GOLD)}
 else if(b<12){full(IMG.kid,368,lerp(540,510,li(b,7,12)),lerp(1056,970,li(b,7,12)));low();cap(b,7.1,11.9,'He was about four.',1480,98);cap(b,8.6,11.9,'He only wanted to play.',1590,76,GOLD)}
 else if(b<20){field(b);cap(b,12.1,15.8,'The coach said no.',250,104);cap(b,13.4,15.8,'The others were older.',360,78,GOLD);cap(b,16.1,19.9,'Grandma Celia',250,110,GOLD);cap(b,16.8,19.9,'fought for him.',365,104);T('Illustration',540,1640,44,'rgba(255,255,255,.75)',{w:700})}
 else if(b<25){const m=IMG.nob,z=li(b,20,25),vh=lerp(820,760,z);full(m,345,430,Math.min(vh,m.height));low();cap(b,20.1,24.9,'He played.',1460,104);cap(b,21.2,24.9,'He scored twice.',1580,104,GOLD);T('Photo: a few years later',540,1680,42,'rgba(255,255,255,.8)',{w:700})}
 else if(b<31){full(IMG.sun,lerp(1300,1380,li(b,25,31)),720,lerp(1440,1330,li(b,25,31)));cap(b,25.4,30.9,'In 1998, she died.',330,100);cap(b,27.6,30.9,'He was still a boy.',445,80,GOLD)}
 else if(b<37){win(b);cap(b,31.1,36.9,'So when he scores,',160,92);cap(b,32.2,36.9,'he looks up.',275,112,GOLD)}
 else if(b<43){const m=IMG.nga,z=li(b,37,43),h=lerp(m.height,m.height*.9,z);full(m,m.width*.47,m.height*.5,h);low();cap(b,37.1,42.9,'World Cup 2018.',1470,84);cap(b,38.4,42.9,'For her.',1600,140,GOLD)}
 else if(b<51){grad(-70,H,'#050b1c','#0f2350');for(let i=0;i<90;i++){g.fillStyle=`rgba(255,255,255,${.25+.55*Math.abs(Math.sin(b*.7+i))})`;g.beginPath();g.arc(rnd(i)*W,rnd(i+99)*1500,1.5+rnd(i+7)*3.5,0,7);g.fill()}
  cap(b,43.1,46.3,'18 December 2022',760,92,GOLD);cap(b,44.2,46.3,'One kick from the World Cup.',880,66);cap(b,46.5,50.9,'He looked up. He seemed to say:',640,60);cap(b,47.6,50.9,'“It could be today,',810,98,GOLD);cap(b,48.6,50.9,'Grandma.”',930,120,GOLD)}
 else{const z=li(b,51,58);full(IMG.kiss,420,lerp(440,400,z),lerp(918,800,z));low();cap(b,51.4,57.5,'It was.',1560,170,GOLD)}
 flash(b,20,.5);flash(b,51,1);outro(b,['Who do you','look up for?'],'Write their name',NAVY,'circle')}};})();
