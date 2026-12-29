// A lift ride: every floor is a shirt number, the doors open on that part of his career.
(()=>{const id='44-going-up';
const S=[[7,'30','Barcelona','The new boy, 2004 to 2006','m2005',430,430,800],[14.5,'19','Barcelona','2006 to 2008','getafe',300,250,420],[22,'10','Barcelona','13 seasons, 2008 to 2021','run15',210,250,407],[29.5,'30','Paris','Back to his first number','psg',1900,1250,2700],[37,'10','Miami','Since 2023','mia2',960,760,1500],[44.4,'10','Argentina','126 goals. Top floor.','kiss',368,420,735]];
const DUR=5.4;
REELS[id]={title:'Going up',full:1,imgs:{m2005:'bio/img/m2005.jpg',getafe:'bio/img/getafe.jpg',run15:'album/run15.jpg',psg:'bio/img/psg.jpg',mia2:'bio/img/mia2.jpg',kiss:'album/kiss.jpg'},hits:S.flatMap((s,i)=>[[s[0]-.3,'tick'],[s[0],i===5?'goal':'touch']]),
draw(b){const cur=S.filter(s=>b>=s[0]).pop(),i=S.indexOf(cur),nx=S[i+1],a=cur?out(P(b,cur[0],.8)):0,cl=cur&&nx?io(P(b,cur[0]+DUR,.8)):0,op=a*(1-cl),mv=!cur||cl>=1||b<S[0][0];
  const X0=90,X1=990,Y0=330,Y1=1330,shake=mv&&b>4.6?Math.sin(b*23)*2:0;bg('#2a3040');const G=g.createLinearGradient(0,0,W,0);G.addColorStop(0,'#3b4356');G.addColorStop(.5,'#525c73');G.addColorStop(1,'#343b4d');g.fillStyle=G;g.fillRect(0,-70,W,H);g.save();g.translate(0,shake);
  g.fillStyle='#161b27';g.fillRect(X0-26,Y0-26,X1-X0+52,Y1-Y0+52);
  if(cur){g.save();g.beginPath();g.rect(X0,Y0,X1-X0,Y1-Y0);g.clip();cam(IMG[cur[4]],cur[5],cur[6],(X1-X0)/cur[7]*(1+.07*P(b,cur[0],6)),X0,Y0,X1-X0,Y1-Y0);fade(Y1-420,Y1,'rgba(5,12,26,0)','rgba(5,12,26,.92)');T(cur[2],540,Y1-140,120,i===5?GOLD:WHITE,{max:820});T(cur[3],540,Y1-55,58,WHITE,{w:700,max:820});g.restore()}
  // doors
  const w=(X1-X0)/2,d=op*w;[0,1].forEach(k=>{const x=k?540+d:X0-d,V=Math.max(0,w);g.save();g.beginPath();g.rect(X0,Y0,X1-X0,Y1-Y0);g.clip();const D=g.createLinearGradient(x,0,x+V,0);D.addColorStop(0,'#aeb8c9');D.addColorStop(.45,'#dfe5ee');D.addColorStop(1,'#98a3b7');g.fillStyle=D;g.fillRect(x,Y0,V,Y1-Y0);g.fillStyle='rgba(20,28,45,.55)';g.fillRect(k?x:x+V-4,Y0,4,Y1-Y0);if(IMG.emblem&&op<.98){const E=IMG.emblem;g.beginPath();g.rect(x,Y0,V,Y1-Y0);g.clip();g.globalAlpha=.9;g.drawImage(E,(k?x:x+V)-230,Y0+310,460,386)}g.restore()});
  // display
  g.fillStyle='#0a0e17';g.beginPath();g.roundRect(290,40,500,230,26);g.fill();g.strokeStyle='#5d6880';g.lineWidth=6;g.stroke();
  const next=b<S[0][0]?S[0]:cl>.5&&nx?nx:cur,col=i===5?GOLD:'#ff6b4a';if(b<4.6)T('10',590,235,200,'#ff6b4a',{f:'Mono',w:600});else if(!(mv||cl>.5))scaled(590,235,pop(b,cur[0],.12,.4),()=>T(cur[1],0,0,200,col,{f:'Mono',w:600}));else{const q=(b*2.2)%1;g.save();g.beginPath();g.rect(300,50,480,210);g.clip();T(String(10+Math.floor(rnd(Math.floor(b*2.2))*21)),590,235+(1-q)*190,200,col,{f:'Mono',w:600});T(next[1],590,235-q*190,200,col,{f:'Mono',w:600});g.restore()}
  const up=mv||cl>.5||b<4.6,yy=up?-((b*60)%36):0;g.fillStyle=up?GOLD:'#39435a';g.save();g.beginPath();g.rect(310,60,140,190);g.clip();for(let k=0;k<(up?3:1);k++){const y=170+yy+k*50-20;g.beginPath();g.moveTo(330,y+36);g.lineTo(380,y-14);g.lineTo(430,y+36);g.closePath();g.fill()}g.restore();
  // row of floor buttons
  S.forEach((s,k)=>{const x=165+k*150,on=b>=s[0],c=k===i&&op>.3;g.fillStyle=c?GOLD:on?'#5d6880':'#1a2130';g.beginPath();g.arc(x,1430,54,0,7);g.fill();g.strokeStyle='#8d98ae';g.lineWidth=5;g.stroke();T(on?s[1]:'?',x,1450,52,c?INK:WHITE)});
  g.restore();
  if(b<6.3){const e=inn(P(b,5.6,.7));g.save();g.globalAlpha=1-e;g.fillStyle='rgba(7,18,37,.9)';g.beginPath();g.roundRect(X0,Y0+560,X1-X0,440,0);g.fill();T('Every floor is',540,1040,104,WHITE);T('a shirt number.',540,1155,104,GOLD);T('Which one is home?',540,1255,58,WHITE,{w:700});g.restore()}
  if(i===5)flash(b,44.4,.6);stripe();outro(b,['Which floor','is home?'],'30, 19 or 10?',NAVY,'up')}};})();
