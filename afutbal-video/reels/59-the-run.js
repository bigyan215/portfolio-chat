// Cartoon: the 2007 run against Getafe, side on, one defender at a time.
(()=>{const G=1400,LX=400,D=[[10.5,'slide'],[16.5,'spin'],[22.5,'slide'],[28.5,'spin'],[34.5,'keep']],V=300,goal=38.5;
const slow=b=>{let w=b*V;return w};
REELS['59-the-run']={title:'The run',full:true,hits:[...D.map(d=>[d[0],'whoosh']),[37.3,'touch'],[goal,'goal']],draw(b){const end=36.8,bb=Math.min(b,end),off=slow(bb),z=1+.1*D.reduce((a,d)=>Math.max(a,1-Math.min(1,Math.abs(b-d[0])/1.3)),0);
  g.save();g.translate(540,1000);g.scale(z,z);g.translate(-540,-1000);grad(-120,G,'#0e2450','#3b76c8');for(let i=0;i<4;i++){const X=((i*380-off*.12)%1520+1520)%1520-200;g.fillStyle='#cfe0f5';g.fillRect(X+66,150,12,420);g.fillStyle='#fffbe0';g.fillRect(X,120,144,76)}crowd(560,G-110,off*.45,b,['#1f3f97','#a31c44','#f0c66b','#dfe8f5'],b>goal?1.8:.35);g.fillStyle='#0b1730';g.fillRect(-60,G-120,1200,120);for(let i=-1;i<4;i++)T('18 APRIL 2007',i*640+220-((off*.9)%640),G-38,62,i%2?GOLD:SKY,{max:999});grass(G,off);
  const gx=LX+(end+1.1)*V-off+150;if(gx<1400)goalNet(gx,G+20,360,500,b>goal?Math.exp(-(b-goal)*1.1)*Math.cos((b-goal)*5):0);
  // who he leaves behind
  const pl=(d,i)=>{const X=LX+d[0]*V-off+(d[1]==='keep'?60:40),q=b-d[0];if(X<-420||X>1500)return;const k=clamp((q+1.1)/1.1),o={who:'gen',hair:['#2b2b33','#7a4a2a','#1d1d22','#c79a4b','#4a2f22'][i],skin:[0,1,2,0,2][i],kit:d[1]==='keep'?'keeper':'blue',num:['5','8','3','4','1'][i],flip:true,s:1.42};
    if(d[1]==='slide'){if(k<=0)toon({...o,x:X,y:G+70,pose:runPose(b*3.5),face:{turn:.7}});else{g.save();g.translate(X+40,G+40);g.rotate(io(k)*1.25);toon({...o,x:0,y:20*k,shadow:false,pose:{hl:-.25*k,kl:-.2,hr:.5*k,kr:.1,sl:-1.1,el:-1,sr:1,er:1.4},face:{turn:.5,mood:q>0?'shock':'flat',dizzy:q>.9}});g.restore();g.fillStyle='rgba(255,255,255,.5)';for(let m=0;m<5;m++){g.beginPath();g.arc(X+60+m*44,G+70-rnd(m+i)*50*k,18*k*(1-clamp(q/2)),0,7);g.fill()}}}
    else if(d[1]==='spin'){const r=clamp(q/1.2);toon({...o,x:X+Math.sin(r*9)*16,y:G+70,pose:q<0?{...runPose(b*3.5,.7),sr:1.4,er:1.5}:{hl:-.75*r,kl:.5*r,hr:.75*r,kr:-.5*r,bob:60*r,sl:-1.5,el:-2,sr:1.5,er:2,lean:Math.sin(q*6)*.15},face:{turn:q<0?.7:Math.sin(q*6),mood:q>0?'shock':'flat'}});if(q>.3)for(let m=0;m<3;m++){const a=b*3+m*2.1;T('★',X+Math.cos(a)*120,G-500+Math.sin(a)*34,54,GOLD)}}
    else{g.save();g.translate(X-40*clamp(k),G-60*Math.sin(Math.PI*clamp(k*.9)));g.rotate(-io(clamp(k))*1.35);toon({...o,flip:true,x:0,y:60,shadow:false,pose:{sl:-2.6,el:-2.8,sr:2.6,er:2.9,hl:-.2,kl:-.5,hr:.25,kr:.1},face:{mood:q>0?'shock':'flat',turn:.5}});g.restore()}};
  D.forEach((d,i)=>{if(d[1]!=='slide')pl(d,i)});
  // Leo: runs, hops over the slides, shoots, slides on his knees
  const hop=D.reduce((a,d)=>d[1]==='keep'?a:Math.max(a,Math.sin(Math.PI*clamp((b-d[0]+.55)/1.3))),0),sh=P(b,36.9,.8);let ps=runPose(b*3.5),x=LX,y=G+80,f={mood:hop>.3?'grin':'focus',turn:.85};if(hop>0)ps={...ps,bob:ps.bob-120*hop,lean:.12+.12*hop};
  if(b>36.8&&b<37.7)ps={lean:-.15,hr:lerp(-1,1.25,out(sh)),kr:lerp(-1.7,1.1,out(sh)),hl:-.1,kl:-.1,sl:-1.2,el:-1,sr:-.6,er:-.2};
  if(b>=37.7&&b<goal)ps={hl:-.15,kl:-.15,hr:.2,kr:.2,sl:-.9,el:-1.3,sr:.9,er:1.3};
  if(b>=goal){f={mood:'shout',turn:.1};ps={bob:-90*Math.abs(Math.sin((b-goal)*1.57)),sl:-2.5,el:-2.75,sr:2.5,er:2.75,reach:1.15,hl:-.35,kl:-.6,hr:.35,kr:.1}}
  if(b<36.8){g.globalAlpha=.16;[2,1].forEach(k=>toon({x:x-k*62,y,s:1.5,age:'young',kit:'barca',num:'19',shadow:false,pose:runPose((b-k*.12)*3.5),face:f}));g.globalAlpha=1}
  toon({x,y,s:1.5,age:'young',kit:'barca',num:'19',pose:ps,face:f});
  const fl=P(b,37.3,goal-37.3);let bx=LX+215+40*Math.sin(b*3.5),by=G+46-150*hop;if(fl>0){bx=lerp(bx,gx+235,fl);by=lerp(G+46,G-210,Math.sin(fl*1.7));if(b>goal)by=Math.min(G+20,lerp(G-210,G+20,Math.pow(clamp((b-goal)/1.1),2)))}cball(bx,by,34,b*5);D.forEach((d,i)=>{if(d[1]==='slide')pl(d,i)});g.restore();
  confetti(b,goal,90,['#1f3f97','#a31c44','#f3c23a','#fff']);cap(b,-1,6.6,'He was 19.',250,140);cap(b,-1,6.6,'Watch what he does.',385,92,GOLD);
  D.forEach((d,i)=>{const e=i<4?D[i+1][0]-1:37;cap(b,d[0],e,i<4?['One.','Two.','Three.','Four.'][i]:'And the keeper.',330,i<4?200:120,i<4?WHITE:GOLD)});cap(b,7,9.9,'From the halfway line',300,88);
  cap(b,goal,46,'GOAL!',350,240,GOLD);cap(b,46.3,51,'Barcelona v Getafe',240,100);cap(b,47.6,51,'Cup semi-final, 2007',355,80,GOLD);cap(b,51.2,56.8,'Still talked about.',240,104);cap(b,52.4,56.8,'Every single year.',360,88,GOLD);flash(b,goal,.8);outro(b,['His best','solo goal?'],'Yes, or name a better one',NAVY,'up')}};})();
