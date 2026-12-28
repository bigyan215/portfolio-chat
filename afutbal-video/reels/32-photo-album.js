// A family album: one page per moment, from baby to champion. The last page is blank, because it is today's.
(()=>{const id='32-photo-album';
// [beat, photo, focus x, focus y, two handwritten lines]
const S=[[0,'baby',.52,.45,'',''],[6,'orange',.55,.45,'First came the ball.',''],[10,'newells',.48,.45,"Then Newell's Old Boys.",'Rosario'],[14,'smile',.44,.45,'Then a new city.','Barcelona'],[18,'rome',.5,.6,'He scored with his head.','Rome, 2009'],[22,'dor1',.5,.5,"His first Ballon d'Or.",'2009'],[26,'berlink',.5,.45,'The treble.','Berlin, 2015'],[30,'copa21',.5,.42,'The one he was missing.','Copa América, 2021'],[34,'kiss',.5,.5,'Then the big one.','World Cup, 2022'],[39,'sleep',.45,.5,'He took it to bed.',''],[44,'mls',.5,.55,'And he kept winning.','MLS Cup, 2025'],[48,null]];
const D=.95,PX=50,PY=0,PW=980,PH=1500;
const page=(i,b)=>{const s=S[i],t=b-s[0];g.save();g.fillStyle='#f6efdf';g.beginPath();g.roundRect(PX,PY,PW,PH,[8,26,26,8]);g.fill();g.clip();
  for(let k=0;k<70;k++){g.fillStyle=`rgba(140,110,60,${.025+.03*rnd(k+i*9)})`;g.beginPath();g.arc(PX+rnd(k*3+i)*PW,PY+rnd(k*7+i)*PH,2+rnd(k)*26,0,7);g.fill()}
  const G=g.createLinearGradient(PX,0,PX+130,0);G.addColorStop(0,'rgba(70,45,15,.38)');G.addColorStop(1,'rgba(70,45,15,0)');g.fillStyle=G;g.fillRect(PX,PY,130,PH);
  if(s[1]){const im=IMG[s[1]],first=i===0,w=first?700:760,h=first?860:980,cx=555,cy=first?865:590,z=1+.05*P(t,0,7);g.save();g.translate(cx,cy);g.rotate([-.03,.025,-.02,.03,-.025][i%5]);g.shadowColor='rgba(60,40,10,.45)';g.shadowBlur=30;g.shadowOffsetY=10;g.fillStyle='#fff';g.fillRect(-w/2-18,-h/2-18,w+36,h+36);g.shadowColor='transparent';
      cam(im,s[2]*im.width,s[3]*im.height,Math.max(w/im.width,h/im.height)*z,-w/2,-h/2,w,h);g.fillStyle='rgba(233,205,130,.72)';for(const [x,y,r] of [[-w/2,-h/2,-.75],[w/2,-h/2,.75],[-w/2,h/2,.75],[w/2,h/2,-.75]]){g.save();g.translate(x,y);g.rotate(r);g.fillRect(-72,-22,144,44);g.restore()}g.restore();
    if(first){T('This baby',540,190,128,NAVY,{max:760});T('turns 40 today.',540,340,128,'#b98512',{max:900})}
    else{const wr=(x,y,q,s1,c,p)=>{if(!x||p<=0)return;g.save();g.beginPath();g.rect(PX,y-110,PW*io(p)+20,170);g.clip();T(x,q,y,s1,c,{f:'Hand',w:700,max:860});g.restore()};wr(s[4],1240,540,104,NAVY,P(t,.5,1.3));wr(s[5],1350,540,76,'#a2730f',P(t,1.5,1))}}
  else{const wr=(x,y,s1,c,a)=>{const p=P(b,a,1.3);if(p<=0)return;g.save();g.beginPath();g.rect(PX,y-150,PW*io(p)+20,220);g.clip();T(x,540,y,s1,c,{f:'Hand',w:700,max:860});g.restore()};wr('Page 40',470,190,NAVY,49);wr('Still being written.',680,112,'#a2730f',51.2);wr('Happy birthday, Leo.',930,112,NAVY,52.8);g.strokeStyle='rgba(120,95,50,.22)';g.lineWidth=3;for(let y=1080;y<1420;y+=90){g.beginPath();g.moveTo(170,y);g.lineTo(940,y);g.stroke()}}
  g.restore()};
REELS[id]={title:'The birthday album',full:1,imgs:Object.fromEntries(S.filter(s=>s[1]).map(s=>[s[1],`album/${s[1]}.jpg`])),hits:[...S.slice(1).map(s=>[s[0],'flap']),[34.6,'goal']],
draw(b){const G=g.createRadialGradient(540,800,100,540,800,1300);G.addColorStop(0,'#1d4483');G.addColorStop(1,INK);g.fillStyle=G;g.fillRect(0,-70,W,H);
  g.fillStyle='#5b3517';g.beginPath();g.roundRect(PX-26,PY-14,PW+50,PH+36,22);g.fill();for(let k=4;k>0;k--){g.fillStyle=k%2?'#e6dcc4':'#f1e8d3';g.beginPath();g.roundRect(PX,PY+k*3,PW+k*4,PH+k*1,[8,26,26,8]);g.fill()}
  let i=0;while(i<S.length-1&&b>=S[i+1][0])i++;const q=i?P(b,S[i][0]-0,D):1;page(i,b);
  if(q<1){const e=io(q),sx=Math.cos(e*Math.PI/2);g.fillStyle=`rgba(40,25,5,${.4*(1-e)})`;g.fillRect(PX,PY,PW,PH);if(sx>.01){g.save();g.transform(sx,-.10*Math.sin(e*Math.PI/2),0,1,PX*(1-sx),.10*Math.sin(e*Math.PI/2)*PX);page(i-1,b);g.fillStyle=`rgba(40,25,5,${.35*e})`;g.fillRect(PX,PY,PW,PH);g.restore()}}
  stripe();outro(b,['Which page','is your favourite?'],'Tell us in the comments',NAVY,'side')}};})();
