// One photo, five details: the camera travels around the page's own team photo.
(()=>{const D=[[548,112,3.0,95,'The cup','18-carat gold,','6.175 kg of it'],[592,345,2.6,82,'The cloak','A bisht, a gift from','the Emir of Qatar'],[222,500,2.5,120,'Number 11','Di María: won a penalty,','then scored in this final'],[985,500,2.5,115,'Number 22','Lautaro: hit the winning penalty','against the Netherlands'],[525,315,2.7,95,'The captain','35 years old,','at his fifth World Cup']],B=[8,17,26,35,44],WH=1130,Y=-70;
REELS['13-one-photo']={title:'One photo, five details',full:1,hits:[...B.map(x=>[x,'whoosh']),...B.map(x=>[x+1.2,'touch']),[53,'goal']],draw(b){const im=IMG.team;bg(INK);
  const V=[[0,540,359,1.6],...B.map((x,i)=>[x,...D[i]]),[53,540,359,1]];let i=0;V.forEach((v,k)=>{if(b>=v[0])i=k});const A=V[Math.max(0,i-1)],Z=V[i],t=i?io(P(b,Z[0],1.3)):1;
  let cx=lerp(A[1],Z[1],t),cy=lerp(A[2],Z[2],t),s=lerp(A[3],Z[3],t);if(i>0&&i<6)s*=1+.05*P(b,Z[0]+1.3,8);if(!i)cx=lerp(430,640,io(P(b,0,8)));
  const full=b>=53,k=full?io(P(b,53,1.3)):0;
  if(k>0){g.drawImage(soft('team',14,.55),330,0,400,718,0,-70,W,H);}
  const h=lerp(WH,718,k),y=lerp(Y,430,k),at=cam(im,cx,cy,lerp(s,1,k),0,y,W,h);
  if(!full){fade(Y+WH-260,Y+WH,'rgba(7,18,37,0)',INK);
    if(i>=1&&i<=5){const d=D[i-1],q=P(b,B[i-1]+1.1,.7);if(q>0&&b<(B[i]??53)){const [x,yy,S]=at(d[0],d[1]);g.save();g.beginPath();g.rect(0,Y,W,WH);g.clip();g.strokeStyle=GOLD;g.lineWidth=12;g.lineCap='round';g.beginPath();g.arc(x,yy,d[3]*S*.95,-Math.PI/2,-Math.PI/2+Math.PI*2*io(q));g.stroke();g.restore();}
      const e=(B[i]??53)+.1,a=B[i-1]+.9;rise(b,a,d[4],540,1185,116,GOLD,{end:e});rise(b,a+.4,d[5],540,1290,64,WHITE,{end:e,w:700});rise(b,a+.6,d[6],540,1372,64,WHITE,{end:e,w:700});
      for(let n=0;n<5;n++){const x=540+(n-2)*76;if(n<i)ball(x,1480,22*(n===i-1?back(P(b,B[n]+.9,.6)):1),0,GOLD);else{g.strokeStyle='#3b4a66';g.lineWidth=5;g.beginPath();g.arc(x,1480,19,0,7);g.stroke();}}}
    const e=inn(P(b,7.4,.6));if(e<1){g.save();g.translate(0,e*700);T('One photo.',540,1200,136,WHITE);T('Five details.',540,1345,136,GOLD);T('How many did you notice?',540,1440,56,SKY,{w:700});g.restore();}}
  else{rise(b,53.7,'18 December 2022',540,310,84,WHITE);rise(b,54.1,'Argentina, champions',540,1290,84,GOLD);}
  stripe();outro(b,['Which detail','did you miss?'],'Tell us below',NAVY,'up');}};})();
