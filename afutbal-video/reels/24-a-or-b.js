// Two careers with the names off. Ends level, with the obvious thing left out on purpose.
(()=>{const id='24-a-or-b',S=[['Champions League goals',140,129],['Champions League titles',5,4],['World Cup goals',11,21],["Ballon d'Or wins",5,8]],s0=7,L=9.7,RV=46;
REELS[id]={title:'Player A or player B?',full:1,hits:[...S.flatMap((_,i)=>[[s0+i*L,'whoosh'],[s0+i*L+4.6,'thud']]),[RV+1,'goal']],draw(b){
  const i=clamp(Math.floor((b-s0)/L),0,3),t=b-s0-i*L,q=S[i],live=b>=s0&&b<RV,k=live?io(P(t,3.4,1.2))*(1-io(P(t,L-.9,.9))):0,sh=live?(q[1]/(q[1]+q[2])-.5)*k:0,X=540+sh*W;
  bg('#101c36');g.fillStyle='#8c2233';g.fillRect(0,-70,X,H);g.fillStyle='#2f6fb0';g.fillRect(X,-70,W,H);
  g.save();g.globalAlpha=.1;g.fillStyle=WHITE;for(let j=0;j<9;j++){g.beginPath();g.moveTo(j*260-300+(b*9)%260,H);g.lineTo(j*260-170+(b*9)%260,H);g.lineTo(j*260+330+(b*9)%260,-70);g.lineTo(j*260+200+(b*9)%260,-70);g.fill()}g.restore();
  g.fillStyle=WHITE;g.fillRect(X-5,-70,10,H);
  const w=n=>S.filter((s,j)=>b>=s0+j*L+4.6&&(n?s[2]>s[1]:s[1]>s[2])).length;
  if(b<s0){const e=inn(P(b,s0-.6,.6));g.save();g.translate(0,-e*1300);T('Two legends.',540,330,120,WHITE);T('No names.',540,460,120,WHITE);T('Who are you picking?',540,560,64,GOLD,{w:700});g.restore();}
  if(b<RV+1){const y=1000,m=b<s0?1:.9;[['A',270],['B',810]].forEach(([l,x],n)=>{const cx=n?(X+W)/2:X/2,big=live&&t>3.4,win=live&&t>=4.6&&(n?q[2]>q[1]:q[1]>q[2]);
      if(!big){scaled(x,y,m*(1+.03*Math.sin(b*1.57+n*3)),()=>T(l,0,130,430,WHITE))}
      else{T(l,cx,y-250,110,WHITE,{al:.75});scaled(cx,y,win?pop(b,s0+i*L+4.6,.3):1,()=>T(String(Math.round((n?q[2]:q[1])*out(P(t,3.4,1.2)))),0,90,n||q[1]<100?270:230,win?GOLD:WHITE,{max:(n?W-X:X)*.82}))}});}
  if(live){rise(b,s0+i*L+.1,q[0],540,330,84,WHITE,{end:s0+(i+1)*L});if(t<3.4)rise(b,s0+i*L+.6,'Pick one',540,430,60,GOLD,{w:700});}
  if(b>=s0)[X/2,(X+W)/2].forEach((x,n)=>{for(let j=0;j<w(n);j++)ball(x+(j-(w(n)-1)/2)*110,1340,44,0,GOLD)});
  if(b>=RV){const p=b-RV-1;rise(b,RV+.2,'Two each.',540,330,130,GOLD);
    if(p>=0){[['Ronaldo','A',270],['Messi','B',810]].forEach(([n,l,x],j)=>{T(l,x,750,110,WHITE,{al:.75});scaled(x,0,pop(b,RV+1,.2),()=>T(n,0,1010,116,WHITE,{max:480}))});rise(b,RV+3,'Now you decide.',540,450,80,WHITE);}}
  stripe();outro(b,['What did we','leave out?'],'Tell us below',NAVY,'blinds');}};})();
