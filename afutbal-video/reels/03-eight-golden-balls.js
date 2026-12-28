// A golden clock face: one year per tick, 2009 to 2023. The hand stops on every win.
(()=>{const win=[2009,2010,2011,2012,2015,2019,2021,2023],step=3,s0=7,C=[540,1060],R=370;
const A=y=>-Math.PI/2+(y-2009)*2*Math.PI/15,t=y=>s0+(y-2009)*step;
REELS['03-eight-golden-balls']={title:'8 Ballons d’Or',hits:[...Array(15)].map((_,i)=>[t(2009+i),win.includes(2009+i)?'goal':'tick']),draw(b){
  bg(INK);const glow=g.createRadialGradient(...C,40,...C,760);glow.addColorStop(0,'#3a2d0b');glow.addColorStop(1,INK);g.fillStyle=glow;g.fillRect(0,0,W,H);
  const yr=clamp((b-s0)/step+2009,2009,2023),y=Math.floor(yr+.0001),fr=yr-y,hand=A(y+(y<2023?back(clamp((fr-.78)/.22))*(fr>.78?1:0):0));
  g.strokeStyle='rgba(233,185,46,.35)';g.lineWidth=3;g.beginPath();g.arc(...C,R,0,7);g.stroke();
  for(let i=0;i<75;i++){const a=i*2*Math.PI/75;g.globalAlpha=.4;g.beginPath();g.moveTo(C[0]+(R-46)*Math.cos(a),C[1]+(R-46)*Math.sin(a));g.lineTo(C[0]+(R-62)*Math.cos(a),C[1]+(R-62)*Math.sin(a));g.stroke();}g.globalAlpha=1;
  for(let i=0;i<15;i++){const Y=2009+i,a=A(Y),x=C[0]+R*Math.cos(a),yy=C[1]+R*Math.sin(a),on=b>=t(Y),w=win.includes(Y);
    if(on&&w){const q=b-t(Y);if(q<2){g.strokeStyle=GOLD;g.globalAlpha=1-q/2;g.lineWidth=8;for(let k=0;k<12;k++){const e=k*Math.PI/6,r1=70+q*50,r2=r1+40*(1-q/2);g.beginPath();g.moveTo(x+r1*Math.cos(e),yy+r1*Math.sin(e));g.lineTo(x+r2*Math.cos(e),yy+r2*Math.sin(e));g.stroke();}g.globalAlpha=1;}
      ball(x,yy,58*Math.max(0,back(P(b,t(Y),.7)))*(1+.12*Math.sin(Math.PI*P(b,52.5+i*.12,1))),a+b*.15,GOLD);}
    else{g.fillStyle=on?'#8b98ad':'#33425e';g.beginPath();g.arc(x,yy,on?13:10,0,7);g.fill();}
    T(`’${String(Y).slice(2)}`,C[0]+(R+92)*Math.cos(a),C[1]+(R+92)*Math.sin(a)+14,38,on&&w?GOLD:'#8b98ad',{w:700});}
  if(b<52){g.strokeStyle=WHITE;g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(C[0]+215*Math.cos(hand),C[1]+215*Math.sin(hand));g.lineTo(C[0]+(R-72)*Math.cos(hand),C[1]+(R-72)*Math.sin(hand));g.stroke();}
  const c=win.filter(w=>b>=t(w)).length,last=win[c-1];scaled(C[0],C[1]+70,pop(b,last?t(last):-9,.22),()=>T(String(b<s0?0:c),0,0,240,GOLD));
  T(c===1?'golden ball':'golden balls',C[0],C[1]+135,42,WHITE,{w:700,max:330});
  stripe();hook(b,['Nobody else','has eight'],'The Ballon d’Or, 2009 to 2023',7,{y:260});
  if(b>=7&&b<51.5){T(String(y),540,330,230,win.includes(y)?GOLD:WHITE);
    const note={2009:'The first one',2010:'Two in a row',2011:'Three in a row',2012:'Four in a row',2013:'Ronaldo',2014:'Ronaldo',2015:'He takes it back',2016:'Ronaldo',2017:'Ronaldo',2018:'Modrić',2019:'Number six, a record',2020:'Cancelled',2021:'After the Copa América',2022:'Benzema',2023:'After the World Cup'}[y];T(note,540,430,60,win.includes(y)?WHITE:'#8b98ad',{w:700});}
  rise(b,52,'8 wins.',540,300,140,GOLD);rise(b,53,'14 years apart, first to last.',540,410,60,WHITE,{w:700});
  outro(b,['Which one did he','deserve most?'],'Comment the year',INK,'circle');}};})();
