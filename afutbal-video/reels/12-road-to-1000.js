// Night drive past every hundredth goal, with 1,000 on the horizon.
(()=>{const M=[[1,'May 2005','v Albacete'],[500,'April 2016','v Valencia'],[600,'March 2018','v Atlético Madrid'],[700,'June 2020','v Atlético Madrid'],[800,'March 2023','v Panama'],[900,'March 2026','v Nashville'],[937,'Dec 2026','where he is now']],t=i=>9.5+i*5.6,hy=800;
const num=b=>{const X=[[7,0],...M.map((m,i)=>[t(i),m[0]])];for(let i=1;i<X.length;i++)if(b<X[i][0])return Math.floor(lerp(X[i-1][1],X[i][1],Math.pow(P(b,X[i-1][0],X[i][0]-X[i-1][0]),1.6)));return 937};
REELS['12-road-to-1000']={title:'The road to 1,000',hits:M.map((_,i)=>[t(i),i===6?'goal':'whoosh']),draw(b){
  const stop=io(P(b,43,2)),dist=b<43?b:43+(1-Math.pow(1-P(b,43,2),2)),sk=g.createLinearGradient(0,0,0,hy);sk.addColorStop(0,'#050b18');sk.addColorStop(.65,'#1b2d5e');sk.addColorStop(1,'#e58f4a');g.fillStyle=sk;g.fillRect(0,0,W,hy);
  const sun=g.createRadialGradient(540,hy,20,540,hy,430);sun.addColorStop(0,'rgba(255,214,120,.95)');sun.addColorStop(1,'rgba(233,185,46,0)');g.fillStyle=sun;g.fillRect(0,300,W,hy-300);
  T('1000',540,hy-14,lerp(90,150,P(b,7,44)),'#fff3cf',{al:.95});
  g.fillStyle='#0a1b38';g.fillRect(0,hy,W,H-hy);
  // perspective: depth d (1 = at the camera) -> screen
  const Y=d=>hy+1150/d,X=(x,d)=>540+x/d;
  for(let k=0;k<40;k++){const a=1+((k*1.4-dist*4)%56+56)%56,c=a+.7;g.fillStyle='#0f2650';g.beginPath();g.rect(0,Y(c),W,Y(a)-Y(c));g.fill();}
  g.fillStyle='#1a2436';g.beginPath();g.moveTo(X(-620,1),Y(1));g.lineTo(X(620,1),Y(1));g.lineTo(X(620,60),Y(60));g.lineTo(X(-620,60),Y(60));g.fill();
  for(let k=0;k<20;k++){const a=1+((k*2.8-dist*4)%56+56)%56,c=a+1.2,q=(x1,x2,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(X(x1,a),Y(a));g.lineTo(X(x2,a),Y(a));g.lineTo(X(x2,c),Y(c));g.lineTo(X(x1,c),Y(c));g.fill();};q(-16,16,WHITE);q(-600,-560,SKY);q(560,600,SKY);}
  const sd=b<43?b:dist;
  M.map((m,i)=>[m,i,1.55+(t(i)-sd)*4]).sort((a,c)=>c[2]-a[2]).forEach(([m,i,d])=>{if(i===6)d=Math.max(d,1.55);if(d<.55||d>40)return;const side=i===6?0:i%2?1:-1,s=1/d,x=540+side*560*s,y=Y(d);g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=clamp((d-.55)*4)*clamp((40-d)/8);
    if(i===6){g.restore();return;}g.fillStyle='#8b98ad';g.fillRect(-16,-560,32,560);g.fillStyle=i?'#14539a':GOLD;g.strokeStyle=WHITE;g.lineWidth=12;g.beginPath();g.roundRect(-330,-900,660,400,34);g.fill();g.stroke();const c=i?WHITE:INK;T(i?String(m[0]):'Goal 1',0,-712,190,c,{max:580});T(m[1],0,-620,76,c,{w:700,max:580});T(m[2],0,-540,62,c,{w:700,max:580});g.restore();});
  const bob=Math.abs(Math.sin(b*Math.PI))*16*(1-stop);g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(540,1478,90,18,0,0,7);g.fill();ball(540,1390-bob,88,dist*5,GOLD);
  stripe();hook(b,['Will Messi reach','1,000 goals?'],'The milestones so far',7,{y:260});
  const n=num(b),last=M.filter((_,i)=>b>=t(i)).length-1;if(b>=6.9&&b<46)scaled(540,400,last>=0?pop(b,t(last),.15):1,()=>T(String(n),0,0,250,last===6?GOLD:WHITE));if(b>=6.9&&b<46)T(last===6?'goals, December 2026':'career goals',540,480,54,SKY,{w:700});
  rise(b,46.4,'63 to go.',540,310,170,GOLD);rise(b,48,'He is 39.',540,440,110,WHITE);rise(b,50,'Only club goals can get him there now.',540,520,50,SKY,{w:700});
  outro(b,['Does he get','to 1,000?'],'Yes or no, below',NAVY,'up');}};})();
