// A training board: three lessons, each shown by one real move that stops at the moment that matters.
(()=>{const id='73-three-lessons',F=v=>v/30,hold=(a,z,c,f,o)=>[a,z,c,F(f),F(f)+.0005,o],Y=420,h=900;
const A={x:[.72,.72]},A2={x:[.72,.8]},B={step:1,x:.5,y:.52},C1={x:.32,step:1},C2={x:[.32,.5],step:1};
REELS[id]={title:'Three lessons',cuts:[[0,5,'s73c',F(14),F(29),{x:.55,step:1,z:1.05}],
[5,8,'s73a',0,F(24),A],hold(8,10.5,'s73a',24,A),[10.5,12.5,'s73a',F(24),F(60),A],hold(12.5,15,'s73a',60,A),[15,20.5,'s73a',F(60),F(190),A2],
[20.5,23.5,'runs',F(728),F(777),B],hold(23.5,26,'runs',728,B),[26,29,'runs',F(728),F(758),B],hold(29,31.5,'runs',758,B),[31.5,33.5,'runs',F(758),F(777.9),B],hold(33.5,36,'runs',777,B),
[36,38,'s73b',F(1),F(12),C1],hold(38,41,'s73b',12,C1),[41,44,'s73b',F(12),F(30),C2],hold(44,46.5,'s73b',30,{x:.5}),[46.5,50,'s73b',F(30),F(51),{x:[.5,.55],step:1}],hold(50,64.5,'s73b',51,{x:.55})],
hits:[[5,'flat'],[8,'tick'],[12.5,'tick'],[15,'whoosh'],[20.5,'flat'],[23.5,'tick'],[29,'tick'],[33.5,'tick'],[36,'flat'],[38,'tick'],[44,'tick'],[50,'goal'],[52,'write'],[53,'write'],[54,'write']],draw(b){grad(-70,H,'#1d5a3c','#0b2b1d');
 g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=6;g.beginPath();g.arc(540,1560,300,0,7);g.moveTo(0,1560);g.lineTo(W,1560);g.stroke();stripe();
 const at=b<52?foot(id,b,{x:0,y:Y,w:W,h}):null;if(at){g.strokeStyle='#f4f1e6';g.lineWidth=10;g.strokeRect(5,Y,W-10,h)}
 const chalk=(a,z,f)=>{if(b<a||b>=z)return;g.save();g.strokeStyle='#fff';g.lineWidth=10;g.lineCap='round';g.beginPath();g.rect(0,Y,W,h);g.clip();f(io(P(b,a,.9)));g.restore()};
 const circ=(u,v,r)=>p=>{const [x,y]=at(u,v);g.beginPath();g.ellipse(x,y,r,r*.9,-.3,-1.2,-1.2+6.6*p);g.stroke()};
 const arrow=(u,v,u2,v2)=>p=>{const [x,y]=at(u,v),[x2,y2]=at(u2,v2),X=lerp(x,x2,p),Yy=lerp(y,y2,p),a=Math.atan2(y2-y,x2-x);g.beginPath();g.moveTo(x,y);g.lineTo(X,Yy);g.moveTo(X-46*Math.cos(a-.55),Yy-46*Math.sin(a-.55));g.lineTo(X,Yy);g.lineTo(X-46*Math.cos(a+.55),Yy-46*Math.sin(a+.55));g.stroke()};
 const head=(a,n,t)=>{const z=a===5?20.5:a===20.5?36:52;if(b<a||b>=z)return;scaled(130,190,pop(b,a,.3,.7),()=>{g.fillStyle=GOLD;g.beginPath();g.arc(0,0,88,0,7);g.fill();T(n,0,42,120,INK)});T(t,250,225,104,WHITE,{a:'left',max:780})};
 if(b<5){T('3 dribbling lessons',500,160,84,WHITE);T('from Leo Messi.',540,285,112,GOLD)}
 head(5,'1','Wait.');head(20.5,'2','Keep it close.');head(36,'3','Let it go.');
 const say=(a,z,t)=>cap(b,a,z,t,1450,88);
 if(at){chalk(8.1,10.5,circ(.765,.86,62));say(8.1,12.4,'Show him the ball.');chalk(12.6,15,arrow(.62,.55,.47,.55));say(12.6,15,'He goes the wrong way.');say(15.2,20.4,'Now you go.');
 say(20.6,23.4,'Full sprint.');chalk(23.6,26,circ(.56,.695,80));say(23.6,28.8,'The ball is at his feet.');chalk(29.1,31.5,circ(.345,.672,80));say(29.1,33.4,'One step away.');chalk(33.6,36,circ(.395,.64,80));say(33.6,35.9,'Back at his feet.');
 chalk(38.1,41,circ(.27,.42,170));say(38.1,43.9,'Men all around him?');chalk(44.1,46.5,arrow(.5,.6,.72,.6));say(44.1,49.9,'A friend is free. Pass.');say(50.1,52,'Goal, Piqué.')}
 if(b>=52){['1. Wait.','2. Keep it close.','3. Let it go.'].forEach((t,i)=>rise(b,52+i,t,540,640+i*210,124,i===1?WHITE:GOLD))}
 flash(b,20.5,.35);flash(b,36,.35);outro(b,['Which lesson','is the hardest?'],'1, 2 or 3?',NAVY,'circle')}};})();
