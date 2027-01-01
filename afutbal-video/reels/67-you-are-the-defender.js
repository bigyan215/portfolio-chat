// Real footage stops just before the move. The viewer is the defender and has three seconds to choose.
(()=>{const id='67-you-are-the-defender',F=v=>v/30;
// [first frame, freeze, last frame, focus x before, focus x after, options, right answer]
const Q=[[884,889,917,.52,.34,['LEFT','RIGHT'],0,'He went left.'],
[1453,1462,1496,.3,.6,['LEFT','BETWEEN','RIGHT'],1,'Between two men.'],
[1208,1217,1240,.55,.62,['LEFT','MY LEGS','RIGHT'],1,'Through the legs!'],
[1501,1520,1596,.53,.52,['LEFT','RIGHT','OVER ME'],2,'Over your head!']];
const S=i=>5+i*12,Y0=300,SZ=1080;
REELS[id]={title:'You are the defender',hits:Q.flatMap((_,i)=>[[S(i)+2,'flat'],[S(i)+3.5,'tick'],[S(i)+4.5,'tick'],[S(i)+5.5,'tick'],[S(i)+6.5,i===3?'goal':'whoosh']]),
cuts:[[0,5,'barca',F(1209),F(1217)],...Q.flatMap((q,i)=>[[S(i),S(i)+2,'barca',F(q[0]),F(q[1]),{x:q[3]}],[S(i)+2,S(i)+6.5,'barca',F(q[1]),F(q[1])+.001,{x:q[3]}],[S(i)+6.5,S(i)+12,'barca',F(q[1]),F(q[2]),{x:[q[3],q[4]]}]]),[53,64.5,'barca',F(2319),F(2367),{x:.66}]],
draw(b){grad(-70,H,'#123a78','#071225');stripe();const box=()=>{g.fillStyle=GOLD;g.fillRect(0,Y0-8,W,8);g.fillRect(0,Y0+SZ,W,8)};
 foot(id,b,{x:0,y:Y0,w:W,h:SZ});
 if(b<5){box();T('You are',540,130,92,WHITE);T('the defender.',540,240,120,GOLD);T('4 attacks. Can you stop him?',540,1500,62,SKY,{w:700})}
 else if(b<53){const i=Math.floor((b-5)/12),q=Q[i],u=b-S(i),n=q[5].length,bw=n===2?440:304;box();
  if(u>=2&&u<6.5){g.fillStyle='rgba(7,18,37,.22)';g.fillRect(0,Y0,W,SZ)}
  if(u<6.5){T(`Attack ${i+1} of 4`,540,120,56,SKY,{w:700});T(u<2?'Here he comes...':'Where does he go?',540,232,96,WHITE)}else rise(b,S(i)+6.9,q[7],540,210,112,GOLD,{end:S(i)+12});
  if(u>=2)q[5].forEach((t,j)=>{const p=back(P(b,S(i)+2+j*.25,.6)),x=540+(j-(n-1)/2)*(bw+26),won=u>=6.5&&j===q[6],off=u>=6.5&&!won;if(p>0)scaled(x,1490,Math.max(.01,p)*(won?1.06:1),()=>{g.globalAlpha*=off?.35:1;g.fillStyle=won?GOLD:WHITE;g.beginPath();g.roundRect(-bw/2,-70,bw,140,30);g.fill();T(t,0,18,54,INK,{max:bw-36})})});
  if(u>=2.5&&u<6.5){const k=Math.min(3,Math.floor(u-2.5)),s=3-k;if(s>0)scaled(930,Y0+130,pop(b,S(i)+2.5+k,.3,.5),()=>{g.fillStyle=GOLD;g.beginPath();g.arc(0,0,86,0,7);g.fill();T(String(s),0,42,120,INK,{w:900})})}
  flash(b,S(i)+6.5,.45)}
 else{box();rise(b,53.1,'Do not worry.',540,130,84,WHITE);rise(b,53.9,'Nobody stopped him.',540,240,92,GOLD)}
 outro(b,['How many times did','you stop him?'],'Be honest: 0, 1, 2, 3 or 4?',NAVY,'circle')}};})();
