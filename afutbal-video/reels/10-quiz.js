// Three questions, a shrinking ring, one answer each.
(()=>{const Q=[['What number did he wear','on his Barça league debut?',['10','19','30'],2,'October 2004, against Espanyol'],['Who did he score his first','Barça league goal against?',['Albacete','Getafe','Real Betis'],0,'May 2005, set up by Ronaldinho'],['How many goals did he','score for Argentina?',['98','112','126'],2,'In 208 games, a national record']];
const s0=6,L=16.6,ask=1.6,think=7,lab='ABC';
REELS['10-quiz']={title:'Can you get 3 out of 3?',hits:Q.flatMap((_,i)=>[...[0,1,2,3,4,5,6].map(k=>[s0+i*L+ask+1.4+k,'tick']),[s0+i*L+ask+1.4+think,'goal']]),draw(b){
  bg(SKY);const i=clamp(Math.floor((b-s0)/L),0,2),t=b-s0-i*L,q=Q[i],rv=t-(ask+1.4+think),end=L;
  // pitch arcs in the ground rotate to each question
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=6;for(let k=0;k<5;k++){g.beginPath();g.arc(1080*(i%2),1920,300+k*190+Math.sin(b*.3)*14,0,7);g.stroke();}
  stripe();hook(b,['Only real fans','get 3 out of 3'],'Messi quiz. Keep score.',6.2,{y:620,size:124,c:INK,sc:INK});
  if(b<6.2){for(let k=0;k<3;k++){g.save();g.translate(0,-inn(P(b,5.6,.6))*1500);ball(540+(k-1)*220,1120+Math.sin(b*1.57+k)*18,84,b*.4+k,WHITE);g.restore();}return;}
  if(b<56.6){const S=s0+i*L;for(let k=0;k<3;k++){g.fillStyle=k<i||(k===i&&rv>0)?INK:'rgba(7,18,37,.25)';g.fillRect(90+k*306,150,288,14);}
    rise(b,S+.1,q[0],540,270,74,INK,{end:S+end});rise(b,S+.3,q[1],540,360,74,INK,{end:S+end});
    q[2].forEach((a,k)=>{const p=back(P(b,S+ask+k*.3,.8))*(1-inn(P(b,S+end-.5,.5)));if(p<=0)return;const y=960+k*200,right=k===q[3],on=rv>0;
      scaled(540,y,p*(on&&right?pop(b,S+ask+1.4+think,.1,.8):1),()=>{g.globalAlpha=on&&!right?.35:1;g.fillStyle=on&&right?GOLD:WHITE;g.beginPath();g.roundRect(-450,-82,900,164,82);g.fill();g.fillStyle=on&&right?INK:NAVY;g.beginPath();g.arc(-368,0,56,0,7);g.fill();T(lab[k],-368,22,62,WHITE);T(a,40,28,84,INK,{max:640});g.globalAlpha=1;});});
    const c=P(t,ask+1.4,think);if(t>ask&&rv<=0){g.lineWidth=26;g.strokeStyle='rgba(7,18,37,.18)';g.beginPath();g.arc(540,625,130,0,7);g.stroke();g.strokeStyle=INK;g.lineCap='round';g.beginPath();g.arc(540,625,130,-Math.PI/2,-Math.PI/2+2*Math.PI*(1-c)+.001);g.stroke();T(String(Math.ceil(think*(1-c))||1),540,668,120,INK);}
    if(rv>0){const e=1-inn(P(b,S+end-.5,.5));if(e>0)ball(540,600,100*back(clamp(rv/.7))*e,rv,GOLD);rise(b,S+ask+1.7+think,q[4],540,790,58,INK,{w:700,end:S+end});}}
  outro(b,['How many did','you get?'],'Be honest: 0, 1, 2 or 3',NAVY,'blinds');}};})();
