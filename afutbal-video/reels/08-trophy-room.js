// 48 trophies land on the shelves of one cabinet, competition by competition.
(()=>{const S=[['La Liga',10,'cup','Barcelona'],['Champions League',4,'ears','Barcelona'],['Copa del Rey',7,'tall','Barcelona'],['Spanish Super Cup',8,'cup','Barcelona'],['UEFA Super Cup',3,'tall','Barcelona'],['Club World Cup',3,'globe','Barcelona'],
 ['Ligue 1',2,'plate','Paris'],['Trophée des Champions',1,'plate','Paris'],['Leagues Cup, Supporters’ Shield, MLS Cup, Campeones Cup',4,'cup','Miami'],['Youth World Cup, Olympic gold',2,'medal','Argentina'],['Copa América',2,'ears','Argentina'],['Finalissima',1,'cup','Argentina'],['World Cup',1,'world','Argentina']];
const it=[];S.forEach(s=>{for(let k=0;k<s[1];k++)it.push([s,k+1])});const t=i=>7+(i<35?i*.72:25.2+(i-35)*1.2+(i===47?2:0)),end=t(47);
const cw=136,y0=700,sh=152;
function cup(kind,x,y,c){g.save();g.translate(x,y);g.fillStyle=c;g.strokeStyle=c;g.lineWidth=7;const base=()=>{g.fillRect(-20,-12,40,12);g.fillRect(-6,-36,12,28);};
  if(kind==='cup'||kind==='ears'){base();const e=kind==='ears';g.beginPath();g.moveTo(-28,-98);g.lineTo(28,-98);g.quadraticCurveTo(26,-40,0,-34);g.quadraticCurveTo(-26,-40,-28,-98);g.fill();for(const s of[-1,1]){g.beginPath();g.ellipse(s*(e?32:29),e?-76:-80,e?17:11,e?26:14,0,0,7);g.stroke();}}
  if(kind==='tall'){base();g.beginPath();g.moveTo(-18,-108);g.lineTo(18,-108);g.lineTo(9,-34);g.lineTo(-9,-34);g.fill();g.fillRect(-24,-112,48,9);}
  if(kind==='globe'){base();g.beginPath();g.arc(0,-68,31,0,7);g.fill();g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.ellipse(0,-68,14,31,0,0,7);g.moveTo(-31,-68);g.lineTo(31,-68);g.stroke();}
  if(kind==='plate'){base();g.beginPath();g.arc(0,-68,36,0,7);g.fill();g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.arc(0,-68,23,0,7);g.stroke();}
  if(kind==='medal'){g.lineWidth=12;g.beginPath();g.moveTo(-20,-110);g.lineTo(0,-56);g.lineTo(20,-110);g.stroke();g.beginPath();g.arc(0,-34,28,0,7);g.fill();g.fillStyle=INK;poly(0,-34,13,-Math.PI/2);g.fill();}
  if(kind==='world'){g.fillRect(-24,-14,48,14);g.beginPath();g.moveTo(-20,-14);g.bezierCurveTo(-6,-50,-34,-60,-28,-92);g.lineTo(28,-92);g.bezierCurveTo(34,-60,6,-50,20,-14);g.fill();g.beginPath();g.arc(0,-94,29,0,7);g.fill();}
  g.restore();}
REELS['08-trophy-room']={title:'48 trophies',hits:it.map((_,i)=>[t(i)+.4,i===47?'goal':'tick']),draw(b){
  bg('#10284f');stripe();const n=it.filter((_,i)=>b>=t(i)+.4).length,cur=Math.max(0,it.findIndex((_,i)=>b<t(i))-1),ci=b>=end?47:cur,[s,k]=it[ci];
  g.fillStyle=INK;g.fillRect(40,y0-150,W-80,sh*7+46);
  for(let r=0;r<7;r++){const y=y0+r*sh,rw=r<5?GOLD:SKY,lit=b<6||n>r*7;const gl=g.createLinearGradient(0,y-sh+16,0,y);gl.addColorStop(0,lit?'rgba(233,185,46,.02)':'rgba(255,255,255,0)');gl.addColorStop(1,lit?'rgba(233,185,46,.2)':'rgba(255,255,255,.03)');g.fillStyle=gl;g.fillRect(58,y-sh+18,W-116,sh-18);g.fillStyle='#2a4675';g.fillRect(50,y,W-100,14);}
  it.forEach(([s],i)=>{const p=b<7?1-P(b,5.4+rnd(i),.4):P(b,t(i),.5);if(p<=0)return;const r=Math.floor(i/7),x=540+(i%7-3)*cw,y=y0+r*sh,q=b-t(i)-.4;
    const dy=-(1-p*p)*(b<7?0:120),sq=q>0&&q<.5?1-.14*Math.sin(q/.5*Math.PI):1;g.save();g.globalAlpha=clamp(p*3);g.translate(x,y);g.scale(1,sq);cup(s[2],0,dy,s[2]==='world'?GOLD:s[3]==='Argentina'?SKY:s[3]==='Miami'?'#f2a7c3':s[3]==='Paris'?WHITE:GOLD);g.restore();
    if(i===47&&q>0&&q<3){g.strokeStyle=WHITE;g.globalAlpha=1-q/3;g.lineWidth=8;for(let e=0;e<14;e++){const a=e*Math.PI/7,r1=80+q*70;g.beginPath();g.moveTo(x+r1*Math.cos(a),y-60+r1*Math.sin(a));g.lineTo(x+(r1+44)*Math.cos(a),y-60+(r1+44)*Math.sin(a));g.stroke();}g.globalAlpha=1;}});
  hook(b,['The biggest','trophy cabinet'],'in football history',7,{y:230});
  if(b>=6.9&&b<end+4){scaled(210,420,pop(b,t(Math.max(0,n-1))+.4,.1),()=>T(String(n),0,0,230,WHITE,{max:330}));
    const nm=s[3]==='Miami'?['Leagues Cup','Supporters’ Shield','MLS Cup','Campeones Cup'][k-1]:s[0]==='Youth World Cup, Olympic gold'?['Youth World Cup','Olympic gold'][k-1]:s[0];
    T(nm,410,335,70,GOLD,{a:'left',max:600});T(s[1]>1&&!['Miami'].includes(s[3])&&!s[0].startsWith('Youth')?`${k} of ${s[1]}`:s[0]==='World Cup'?'Qatar 2022':s[3]==='Miami'?['2023','2024','2025','2026'][k-1]:s[0].startsWith('Youth')?['2005','2008'][k-1]:'2022',410,420,62,WHITE,{a:'left',w:700});T({Miami:'Inter Miami',Paris:'Paris Saint-Germain'}[s[3]]||s[3],410,240,46,SKY,{a:'left',w:700});}
  rise(b,end+4.1,'48 trophies.',540,320,140,GOLD);rise(b,end+5.2,'The World Cup took him five tries.',540,430,56,WHITE,{w:700});
  outro(b,['Which trophy','meant the most?'],'Comment yours',NAVY,'side');}};})();
