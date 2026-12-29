// Barcelona's 2018-19 Champions League as a train line to the final in Madrid. The line closes at Anfield.
(()=>{const id='35-next-stop-madrid',K='camp19',GAP=760;
// station: arrives at beat, name, score, line, Messi goals at Camp Nou after it
const ST=[[5,'PSV','4-0','Messi hat-trick',3],[14,'Inter','2-0','Rafinha and Alba',3],[19,'Tottenham','1-1','Dembélé, all alone',3],[26,'Lyon','5-1','Messi chips a penalty',5],[33,'Man United','3-0','Messi, twice in four minutes',7],[42,'Liverpool','3-0','Messi’s 600th for Barcelona',9]],END=50,STOP=52;
REELS[id]={title:'Next stop: Madrid',full:1,hits:[...ST.map(s=>[s[0],'touch']),[11.9,'thud'],[28.4,'thud'],[47.4,'goal'],[STOP,'flat']],
cuts:[[0,5,K,137.3,138.6],[5,9,K,1,3.25],[9,14,K,32.9,35.35],[14,19,K,40.2,42.6],[19,26,K,67.3,71],[26,30.4,K,75.75,78.1],[30.4,33,K,80,81.4],[33,37.5,K,134.4,136.95],[37.5,42,K,143.75,146.2],[42,45.4,K,175.8,177.6],[45.4,50.2,K,186.2,188.75]],
draw(b){bg(INK);const G=g.createLinearGradient(0,-70,0,H);G.addColorStop(0,'#0d1f3f');G.addColorStop(1,'#060d1c');g.fillStyle=G;g.fillRect(0,-70,W,H);
  const cur=ST.filter(s=>b>=s[0]).pop(),n=cur?ST.indexOf(cur):-1;
  // where the train is, in stations
  let pos=n<0?-1+io(P(b,3.4,1.6)):n+(n<5?io(P(b,ST[n+1][0]-1.4,1.4)):0);if(b>=END)pos=5+.55*(1-(1-P(b,END,STOP-END))**2);
  // departure display
  g.fillStyle='#04070e';g.beginPath();g.roundRect(60,20,800,130,18);g.fill();g.strokeStyle='#2b4676';g.lineWidth=4;g.stroke();const closed=b>=STOP,blink=closed&&Math.floor(b*2)%4===3;T(closed?'LINE CLOSED':n>=0&&b<END&&Math.abs(pos-n)<.01?'NOW AT':'NEXT STOP',90,72,38,closed?RED:'#8fa9d1',{f:'Mono',a:'left',w:700});if(!blink)T(closed?'ANFIELD 4-0':(b>=END?'MADRID':n<0?'MADRID':(Math.abs(pos-n)<.01?cur:ST[n+1])[1].toUpperCase()),90,132,62,closed?RED:GOLD,{f:'Mono',a:'left',w:700,max:740});
  if(b<END){g.fillStyle='#2b4676';g.fillRect(0,344,W,615);foot(id,b,{x:0,y:350,w:W,h:603});T('Footage: FC Barcelona',1040,990,26,'rgba(255,255,255,.65)',{f:'Int',w:500,a:'right'})}
  if(b<4.6){const e=inn(P(b,4.1,.5));g.save();g.globalAlpha=1-e;T('The train that never',540,240,90,WHITE);T('reached Madrid',540,328,90,GOLD);g.restore()}
  if(n>=0&&b<END){rise(b,cur[0]+.1,cur[3],540,270,74,WHITE,{end:(ST[n+1]?.[0]??END)})}
  if(b>=END){rise(b,END,'Next: the final in Madrid.',540,360,74,WHITE,{end:STOP});if(closed){rise(b,STOP,'Six days later',540,360,72,WHITE,{w:700});rise(b,STOP+.5,'Liverpool 4-0',540,520,132,RED);rise(b,STOP+.9,'Barcelona',540,655,132,RED);rise(b,STOP+1.8,'Out, 4-3 on aggregate.',540,775,66,WHITE,{w:700})}}
  if(b<4.6)T('Barcelona, Champions League 2018-19',540,1330,58,'#b9c8e4',{w:700,al:1-P(b,4,.5)});
  // the line
  const Y=1150,X=i=>540+(i-pos)*GAP;g.lineCap='butt';g.strokeStyle='#23395f';g.lineWidth=26;g.beginPath();g.moveTo(X(-1.6),Y);g.lineTo(X(6),Y);g.stroke();g.strokeStyle='#33507f';g.lineWidth=5;for(let i=-60;i<250;i++){const x=X(i/30);if(x<-20||x>1100||i>180)continue;g.beginPath();g.moveTo(x,Y-26);g.lineTo(x,Y+26);g.stroke()}
  g.strokeStyle=GOLD;g.lineWidth=14;g.beginPath();g.moveTo(X(-1.6),Y);g.lineTo(540,Y);g.stroke();
  ST.forEach((s,i)=>{const x=X(i);if(x<-450||x>1530)return;const on=b>=s[0];g.fillStyle=on?GOLD:WHITE;g.beginPath();g.arc(x,Y,34,0,7);g.fill();g.fillStyle=INK;g.beginPath();g.arc(x,Y,17,0,7);g.fill();T(s[1],x,Y+118,82,on?WHITE:'#7f93b8',{max:620});if(on&&b<END)scaled(x,Y+205,back(P(b,s[0]+.3,.7)),()=>T(s[2],0,30,110,GOLD))});
  {const x=X(6);if(x<1600){g.fillStyle=closed?'#5a6680':WHITE;g.beginPath();g.arc(x,Y,46,0,7);g.fill();g.fillStyle=INK;g.beginPath();g.arc(x,Y,24,0,7);g.fill();T('MADRID',x,Y+140,96,closed?'#5a6680':GOLD);T('Final',x,Y+215,60,closed?'#5a6680':WHITE,{w:700})}}
  if(b>=END){const x=540+150,p=back(P(b,STOP-.3,.6));if(p>0){g.save();g.translate(x,Y+40);g.scale(1,p);g.fillStyle='#e9edf5';g.fillRect(-14,-190,28,190);g.beginPath();g.roundRect(-110,-250,220,80,12);g.fillStyle=WHITE;g.fill();g.save();g.beginPath();g.roundRect(-110,-250,220,80,12);g.clip();g.fillStyle=RED;for(let i=-3;i<5;i++){g.beginPath();g.moveTo(i*56-20,-170);g.lineTo(i*56+8,-170);g.lineTo(i*56+48,-250);g.lineTo(i*56+20,-250);g.fill()}g.restore();g.restore()}}
  // the train
  g.save();g.translate(540,Y-16+(Math.abs(pos-Math.round(pos))>.01&&b<STOP?Math.sin(b*22)*2:0));for(let c=0;c<3;c++){g.save();g.translate(-c*232,0);g.fillStyle='#1c2f7c';g.beginPath();g.roundRect(-160,-112,222,96,c?14:[14,54,14,14]);g.fill();g.fillStyle='#a3183f';g.fillRect(-160,-52,222,20);g.fillStyle='#ffe9a8';for(let w=0;w<3;w++){g.beginPath();g.roundRect(-144+w*62,-96,46,34,7);g.fill()}g.fillStyle='#0b1220';for(const w of [-120,20]){g.beginPath();g.arc(w,-10,17,0,7);g.fill()}g.restore()}g.restore();
  if(b<END&&b>4.6){const c=n<0?0:cur[4],was=n>0?ST[n-1][4]:0;T('Messi goals at Camp Nou',430,1512,48,'#b9c8e4',{w:700,max:640});scaled(860,1500,c>was&&n>=0?pop(b,cur[0]+.6,.35,.8):1,()=>T(String(n>=0&&b<cur[0]+.6?was:c),0,32,120,GOLD))}
  if(closed)rise(b,STOP+2.4,'18 home goals. Messi scored 9.',540,1500,58,WHITE,{w:700});
  if(b>=STOP&&b<STOP+.6){g.fillStyle=`rgba(224,86,79,${.5*(1-P(b,STOP,.6))})`;g.fillRect(0,-70,W,H)}
  stripe();outro(b,['What went wrong','at Anfield?'],'One word',NAVY,'circle');}};})();
