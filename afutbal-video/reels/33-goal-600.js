// Goal 1 and goal 600 fell on the same date. A wall calendar tears through the fourteen years between them.
(()=>{const id='33-goal-600',K='camp19';
const page=(x,y,s,yr,o={})=>{g.save();g.translate(x,y);g.rotate(o.r||0);g.scale(s,s);g.globalAlpha*=o.al??1;g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=40;g.shadowOffsetY=16;g.fillStyle='#fbfaf5';g.beginPath();g.roundRect(-300,-340,600,680,26);g.fill();g.shadowColor='transparent';g.fillStyle='#b3263a';g.beginPath();g.roundRect(-300,-340,600,150,[26,26,0,0]);g.fill();
  T('MAY',0,-234,100,WHITE);T('1',0,110,340,INK);T(String(yr),0,270,120,'#b3263a');for(const h of [-170,170]){g.fillStyle=INK;g.beginPath();g.arc(h,-318,13,0,7);g.fill();g.fillStyle='#c9ced8';g.beginPath();g.roundRect(h-7,-372,14,58,7);g.fill()}g.restore()};
const win=(b,y=470)=>{backdrop(id,b,.62);g.fillStyle=GOLD;g.fillRect(0,y-6,W,615);foot(id,b,{x:0,y,w:W,h:603});T('Footage: FC Barcelona',1040,y+640,26,'rgba(255,255,255,.65)',{f:'Int',w:500,a:'right'})};
REELS[id]={title:'Goal 600',full:1,hits:[...Array.from({length:14},(_,i)=>[9+i*.45,'touch']),[15.3,'thud'],[17,'whoosh'],[39.8,'goal']],
cuts:[[0,5.2,K,178.2,179.1],[17,22,K,170.2,173.2],[22,29,K,173.75,177.6],[29,34,K,178.6,179.75],[34,41,K,182.45,184.85],[41,47,K,185.3,188.75],[47,59,K,189.3,192.7]],
draw(b){bg(INK);
  if(b<5){win(b);const e=inn(P(b,4.5,.5));g.save();g.translate(0,-e*900);T('Goal 1 and goal 600.',540,240,96,WHITE);T('Same date.',540,385,150,GOLD);g.restore();page(300,1370,.55+0*b,2005,{r:-.05});page(780,1370,.55,2019,{r:.05})}
  else if(b<17){const R=g.createRadialGradient(540,820,60,540,820,1000);R.addColorStop(0,'#24508f');R.addColorStop(1,INK);g.fillStyle=R;g.fillRect(0,-70,W,H);
    const n=clamp((b-9)/.45,0,14),i=Math.floor(n),f=n-i,z=1.05*(b>=15.3?pop(b,15.3,.12,1):1);
    page(540,820,z,Math.min(2019,2005+i+(i<14?1:0)));if(i<14)page(540+f*f*760,820-Math.sin(f*2.4)*150+f*f*500,z,2005+i,{r:f*.9,al:1-f*f*.8});
    rise(b,5.2,'Goal 1',540,230,140,GOLD,{end:9});rise(b,5.7,'v Albacete. He is 17.',540,335,64,WHITE,{w:700,end:9});
    rise(b,9.1,'Year after year...',540,280,92,WHITE,{end:14.8});rise(b,15.3,'14 years later',540,230,120,WHITE,{end:17});rise(b,15.6,'to the day',540,340,84,GOLD,{end:17})}
  else if(b<29){win(b);board(b,'BAR',b<26.2?1:2,'LIV',0,"75'",b>=26.2?pop(b,26.2,.3,.8):1);rise(b,17.2,'Suárez hits the bar.',540,1260,88,WHITE,{end:22});rise(b,17.8,'Champions League semi-final',540,1355,54,SKY,{w:700,end:22});rise(b,22.2,'He follows it in.',540,1260,96,WHITE,{end:29});rise(b,26.2,'Goal 599',540,1400,140,GOLD,{end:29})}
  else if(b<39.8){win(b);board(b,'BAR',2,'LIV',0,"82'");rise(b,29.2,'One more to go.',540,1270,104,WHITE,{end:34});rise(b,30,'And he has a free kick.',540,1375,68,SKY,{w:700,end:34});rise(b,34.2,'30 yards out.',540,1270,108,WHITE,{end:39.8});rise(b,35.5,'Watch the top corner.',540,1375,68,SKY,{w:700,end:39.8})}
  else if(b<47){win(b);board(b,'BAR',3,'LIV',0,"82'",pop(b,39.8,.3,.8));const s=back(P(b,39.8,.8));scaled(540,1330,Math.max(.01,s),()=>T('600',0,90,360,GOLD));rise(b,41.4,'in 683 games for Barcelona',540,1520,58,WHITE,{w:700,end:47});flash(b,39.8,.9)}
  else{win(b);rise(b,47.2,'1 May 2005: goal 1',540,240,82,WHITE);rise(b,48.6,'1 May 2019: goal 600',540,360,82,GOLD);rise(b,50.4,'Some dates',540,1270,104,WHITE);rise(b,51.2,'belong to him.',540,1390,104,WHITE)}
  stripe();outro(b,['His best','free kick?'],'Yes, or name a better one',NAVY,'circle');}};})();
