// The trophy as the only actor: one photo, measured, weighed and passed between three captains.
(()=>{const S=[[0,538,820,.9],[8,538,960,1.0],[16,560,620,1.55],[24,538,1640,2.4],[32,500,700,1.25],[40,538,960,1.0]],C=[[41,'1978','Passarella'],[44,'1986','Maradona'],[47,'2022','Messi']];
REELS['14-the-trophy']={title:'You can’t keep this',full:1,hits:[[8,'whoosh'],[9,'touch'],[16,'whoosh'],[17,'thud'],[24,'whoosh'],[25,'touch'],[32,'whoosh'],[33,'touch'],[41,'thud'],[44,'thud'],[47,'thud'],[50.5,'goal']],draw(b){bg('#03070f');
  let i=0;S.forEach((v,k)=>{if(b>=v[0])i=k});const A=S[Math.max(0,i-1)],Z=S[i],t=i?io(P(b,Z[0],1.4)):1,v=[1,2,3].map(j=>lerp(A[j],Z[j],t)),im=IMG.trophy;
  if(b<50.5){const at=cam(im,v[0]+Math.sin(b*.25)*12,v[1],v[2]*(1+.0025*(b-Z[0])),0,-70,W,H);
    const dim=b>=40?.72*P(b,40,1):0;fade(760,1120,'rgba(3,7,15,0)','rgba(3,7,15,.86)');g.fillStyle='rgba(3,7,15,.86)';g.fillRect(0,1120,W,H);if(dim){g.fillStyle=`rgba(3,7,15,${dim})`;g.fillRect(0,-70,W,H);}
    if(b<8){const e=inn(P(b,7.4,.6));g.save();g.translate(0,e*800);T('Win this,',540,1190,140,WHITE);T('you can’t keep it.',540,1325,112,GOLD);T('Champions take home a replica',540,1420,54,SKY,{w:700});g.restore();}
    const line=(a,e,big,s1,s2,c=GOLD)=>{rise(b,a,big,540,1210,150,c,{end:e});rise(b,a+.4,s1,540,1320,62,WHITE,{end:e,w:700});if(s2)rise(b,a+.6,s2,540,1402,62,WHITE,{end:e,w:700});};
    line(9,16,'36.5 cm','Shorter than you think','');line(17,24,'6.175 kg','18-carat gold','');line(25,32,'Malachite','The two green rings','are real stone','#4fc09a');line(33,40,'50+ designs','Silvio Gazzaniga of Milan','won with this one');
    if(b>9&&b<16){const p=io(P(b,9,1.2))*(1-P(b,15.4,.5)),y0=at(538,238)[1],y1=at(538,1600)[1];g.strokeStyle=GOLD;g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(84,y1);g.lineTo(84,lerp(y1,y0,p));g.stroke();if(p>0)for(let k=0;k<=9;k++){const q=k/9;if(q<=p){g.beginPath();g.moveTo(84,lerp(y1,y0,q));g.lineTo(84+(k%3?26:48),lerp(y1,y0,q));g.stroke();}}}
    if(b>=40){rise(b,40.2,'Same trophy.',540,330,112,WHITE);rise(b,40.5,'Three Argentina captains.',540,430,66,SKY,{w:700});C.forEach(([a,yr,n],k)=>{rise(b,a,yr,120,700+k*230,150,GOLD,{a:'left'});rise(b,a+.3,n,960,700+k*230,84,WHITE,{a:'right',max:470});});}}
  else{const at=cam(IMG.team,540,lerp(230,300,io(P(b,50.5,6))),lerp(3.4,2.67,out(P(b,50.5,5))),0,-70,W,H);fade(820,1160,'rgba(3,7,15,0)','rgba(3,7,15,.88)');g.fillStyle='rgba(3,7,15,.88)';g.fillRect(0,1160,W,H);
    rise(b,51.2,'In use since 1974.',540,1210,96,WHITE);rise(b,51.7,'Lifted by Messi.',540,1330,110,GOLD);const f=1-P(b,50.5,.8);if(f>0){g.fillStyle=`rgba(255,255,255,${f})`;g.fillRect(0,-70,W,H);}}
  stripe();outro(b,['Who lifts it','in 2030?'],'Your pick, below',INK,'circle');}};})();
