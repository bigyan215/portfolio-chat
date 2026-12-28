// Five shirts, three numbers. Guess the goals before the count.
(()=>{const id='28-same-left-foot',S=[['barca','30','Barcelona, 2004-06',8,'His first shirt'],['barca','19','Barcelona, 2006-08',34,'The Getafe goal was in this one'],['barca','10','Barcelona, 2008-21',630,'It was Ronaldinho’s before him'],['paris','30','PSG, 2021-23',32,'Neymar already had the 10'],['miami','10','Inter Miami, 2023-',null,'Contract until 2028']],s0=6.5,L=[9,9,11.5,9,11.4],A=L.map((_,i)=>s0+L.slice(0,i).reduce((a,c)=>a+c,0));
REELS[id]={title:'Guess the goals in each shirt',full:1,hits:A.flatMap((a,i)=>[[a,'whoosh'],[a+4.2,i===2?'goal':'thud']]),draw(b){
  let i=A.filter(a=>b>=a).length-1;const first=i<0;i=Math.max(0,i);const a=first?0:A[i],t=b-a,s=S[i],e=a+(first?s0:L[i]);
  const tint={barca:'#2b2f7c',paris:'#24386e',miami:'#7c3355'}[s[0]],G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,tint);G.addColorStop(1,INK);g.fillStyle=G;g.fillRect(0,-70,W,H);
  g.fillStyle='rgba(255,255,255,.05)';T(s[1],540,1250,1150,WHITE,{al:.05,max:1400});
  // hanger rail
  g.strokeStyle='#8fa3c8';g.lineWidth=14;g.beginPath();g.moveTo(0,470);g.lineTo(W,470);g.stroke();
  const slide=(k,x)=>{const q=S[k],sw=.03*Math.sin(b*1.57)+.12*Math.exp(-t*.8)*Math.sin(t*3);g.save();g.translate(540+x,470);g.rotate(sw);g.lineWidth=9;g.strokeStyle='#c9d3e6';g.beginPath();g.arc(0,8,22,Math.PI*.9,Math.PI*2.4);g.stroke();g.beginPath();g.moveTo(0,30);g.lineTo(-150,100);g.moveTo(0,30);g.lineTo(150,100);g.stroke();jersey(0,380,1.22,q[0],q[1]);g.restore()};
  const k=first?1:out(P(t,0,1));if(k<1&&i)slide(i-1,-k*1200);slide(i,first?0:i?(1-k)*1200:0);
  if(first){const z=inn(P(b,s0-.6,.6));g.save();g.translate(0,-z*700);T('5 shirts.',540,230,124,WHITE);T('Guess the goals.',540,355,110,GOLD);g.restore()}else{rise(b,a+.2,s[2],540,265,84,WHITE,{end:e});rise(b,a+.5,s[4],540,360,54,GOLD,{w:700,end:e})}
  if(!first){if(t<4.2){T('?',540,1420,210,WHITE,{al:P(t,.6,.5)})}else if(s[3]!=null){scaled(540,1360,pop(b,a+4.2,.3),()=>T(String(Math.round(s[3]*out(P(t,4.2,i===2?2.2:1)))),0,60,230,GOLD));T('goals',540,1490,64,WHITE,{w:700})}else{rise(b,a+4.2,'Still counting',540,1400,108,GOLD,{end:56.4});rise(b,a+4.8,'Same left foot.',540,1490,64,WHITE,{w:700,end:56.4})}}
  stripe();outro(b,['Which number is','Messi to you?'],'30, 19 or 10',NAVY,'side');}};})();
