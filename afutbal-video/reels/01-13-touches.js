// Top-down camera follows the ball through the 2007 Getafe run, one touch at a time.
(()=>{const S=21,pt=[[51,49],[54,53],[51,57],[55,62],[56,68],[54,74],[51,79],[48,84],[45,88],[43,92],[44,96],[47,99],[46.5,101.5]],goal=[36,106.4];
const at=[9,12,15,18,21,24,26.5,29,31.5,34,36,38,40],shot=41.5;
const D=[[46,55,4],[57,58,9],[50,66,14],[59,75,17],[44,82,20],[43,99.5,24]];
const pos=b=>{const L=[[53,40],...pt,goal],A=[5,...at,shot];if(b<=A[0])return L[0];for(let i=1;i<A.length;i++)if(b<A[i]){const k=i===A.length-1?(b-A[i-1])/(A[i]-A[i-1]):1-Math.pow(1-(b-A[i-1])/(A[i]-A[i-1]),1.8);return [lerp(L[i-1][0],L[i][0],k),lerp(L[i-1][1],L[i][1],k)]}return goal};
REELS['01-13-touches']={title:'13 touches',hits:[...at.map(b=>[b,'touch']),[shot,'goal']],draw(b){
  bg(NAVY);const z=io(P(b,44,2.5)),s=lerp(S,15.4,z),p=pos(b),cx=lerp(p[0]*.55+34*.45,34,z),cy=lerp(p[1]+5,78,z);
  const X=x=>540+(x-cx)*s,Y=y=>lerp(1080,1130,z)-(y-cy)*s;
  for(let i=0;i<22;i++){g.fillStyle=i%2?'#0d2246':'#0a1b38';g.fillRect(X(0),Y(i*5.25+5.25),68*s,5.25*s+1);}
  g.strokeStyle='rgba(116,170,222,.6)';g.lineWidth=4;const box=(x,y,w,h)=>g.strokeRect(X(x),Y(y+h),w*s,h*s);
  box(0,0,68,105);box(13.84,88.5,40.32,16.5);box(24.84,99.5,18.32,5.5);g.beginPath();g.moveTo(X(0),Y(52.5));g.lineTo(X(68),Y(52.5));g.stroke();
  g.beginPath();g.arc(X(34),Y(52.5),9.15*s,0,7);g.stroke();g.strokeStyle=WHITE;g.lineWidth=8;box(30.34,105,7.32,2.4);
  // the route
  g.lineJoin=g.lineCap='round';g.strokeStyle=GOLD;g.lineWidth=9;g.beginPath();for(let t=5;t<=Math.min(b,shot);t+=.1){const q=pos(t);g.lineTo(X(q[0]),Y(q[1]));}g.lineTo(X(p[0]),Y(p[1]));g.stroke();
  pt.forEach((q,i)=>{if(b<at[i])return;const r=P(b,at[i],1.4);if(r<1){g.strokeStyle=GOLD;g.globalAlpha=1-r;g.lineWidth=6;g.beginPath();g.arc(X(q[0]),Y(q[1]),20+r*90,0,7);g.stroke();g.globalAlpha=1;}
    g.fillStyle=GOLD;g.beginPath();g.arc(X(q[0]),Y(q[1]),lerp(13,17,z),0,7);g.fill();if(z>.6)T(String(i+1),X(q[0])+(i%2?-34:34),Y(q[1])+10,28,WHITE,{al:P(z,.6,.4)});});
  // defenders lunge towards the ball then are left behind
  D.forEach(([x,y,t0],i)=>{const near=clamp(1-Math.hypot(p[0]-x,p[1]-y)/14),dx=(p[0]-x)*near*.32,dy=(p[1]-y)*near*.32,passed=p[1]>y+1;
    g.globalAlpha=passed?.45:1;g.fillStyle=i===5?SKY:WHITE;g.beginPath();g.arc(X(x+dx),Y(y+dy),lerp(27,20,z),0,7);g.fill();g.globalAlpha=1;});
  ball(X(p[0]),Y(p[1]),lerp(30,24,z),b<shot?b*1.6:shot*1.6,GOLD);
  // top panel
  g.fillStyle=NAVY;g.fillRect(0,0,W,lerp(560,600,z));stripe();
  const n=at.filter(t=>b>=t).length;
  hook(b,['13 touches.','One goal.'],'Barcelona v Getafe, 18 April 2007',7,{y:270});
  if(b>=6.8&&b<44){const l=at[n-1]??0;scaled(260,430,pop(b,l,.18),()=>T(String(n),0,0,270,n===13?GOLD:WHITE));T(n===1?'touch':'touches',490,430,86,SKY,{a:'left'});T(b>=shot?'GOAL':n<2?'His own half':n<8?'Getafe closing in':'Into the box',490,330,54,GOLD,{a:'left',w:700});}
  rise(b,45,'11 seconds.',540,240,104,WHITE);rise(b,46.5,'5 defenders and the keeper.',540,350,78,WHITE);rise(b,48,'He was 19.',540,470,96,GOLD);
  if(z>.9)T('Route is an illustration',300,1400,32,SKY,{f:'Int',w:500,al:P(b,47,1)});
  outro(b,['His best','goal ever?'],'Yes or no, below',NAVY,'up');}};})();
