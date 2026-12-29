// Blind ranking: five trophies, one at a time, no going back. The World Cup comes last and only third place is free.
(()=>{const id='50-blind-ranking';
const S=[['gold08','Olympic gold','Beijing, 2008',195,235,380,4,'Lovely. Fourth.'],['beck','MLS Cup','Miami, 2025',330,390,700,5,'Fifth. Sorry, Miami.'],['berlin','Champions League','Berlin, 2015',400,420,700,2,'The treble. Second.'],['copa21','Copa América','Maracanã, 2021',368,420,700,1,'28 years of waiting. First!'],['kiss','World Cup','Qatar, 2022',380,430,700,3,'']],A=[6,13.5,21,28.5,40],PL=[10.4,17.9,25.4,32.9,46];
REELS[id]={title:'Blind ranking',full:1,imgs:Object.fromEntries(S.map(s=>[s[0],`album/${s[0]}.jpg`])),hits:[...A.slice(0,4).flatMap((a,i)=>[[a,'whoosh'],[PL[i],'touch']]),[36.4,'tick'],[37.4,'tick'],[38.4,'tick'],[40,'goal'],[46,'thud']],
draw(b){bg('#0d2350');const G=g.createRadialGradient(540,560,80,540,560,1000);G.addColorStop(0,'#24509c');G.addColorStop(1,'rgba(10,27,56,0)');g.fillStyle=G;g.fillRect(0,-70,W,H);
  const sy=r=>1010+(r-1)*106,cols=['#e9b92e','#c9d2de','#cd8b4e','#5d7fb5','#5d7fb5'];T('Blind ranking',80,120,84,WHITE,{a:'left',max:760});T('One look. No going back.',80,185,46,SKY,{a:'left',w:700});
  let i=-1;A.forEach((a,k)=>{if(b>=a)i=k});const free=i===4&&b<46;
  for(let r=1;r<=5;r++){const k=S.findIndex(s=>s[6]===r),on=b>=PL[k]+.5,y=sy(r),bl=free&&r===3||b>35.6&&b<40&&r===3?.5+.5*Math.sin(b*7):0;g.fillStyle=on?(k===4?'#a8232f':'#f4f6fa'):`rgba(255,255,255,${.1+.3*bl})`;g.beginPath();g.roundRect(80,y,920,92,20);g.fill();g.fillStyle=cols[r-1];g.beginPath();g.roundRect(80,y,110,92,20);g.fill();T(String(r),135,y+69,70,INK);if(on)T(S[k][1],225,y+66,60,k===4?WHITE:INK,{a:'left',max:620});if(on)cam(IMG[S[k][0]],S[k][3],S[k][4]-40,92/S[k][5]*1.9,870,y,130,92)}
  // the photo card
  const X=170,Y=240,CW=740,CH=720;
  if(i>=0&&!(i<4&&b>35.4)){const s=S[i],p=io(P(b,PL[i],.6)),e=back(P(b,A[i],.7));if(p<1){const x=lerp(X,870,p),y=lerp(Y,sy(s[6]),p),w=lerp(CW,130,p),h=lerp(CH,92,p);g.save();if(p===0)g.translate((1-e)*1100,0);g.beginPath();g.roundRect(x,y,w,h,30*(1-p)+4);g.clip();cam(IMG[s[0]],s[3],s[4],Math.max(w/s[5],.1)*(1+.05*P(b,A[i],7)),x,y,w,h);if(p===0){fade(Y+CH-330,Y+CH,'rgba(5,12,26,0)','rgba(5,12,26,.92)');T(s[1],540,Y+CH-95,96,i===4?GOLD:WHITE,{max:660});T(s[2],540,Y+CH-35,50,WHITE,{w:700})}g.restore()}
    else if(s[7]&&b<(A[i+1]??99)&&i<3||i===3&&p>=1&&b<35.4)T(s[7],540,620,84,GOLD,{max:920})}
  if(b>=35.4&&b<40){T('One trophy left.',540,520,104,WHITE);T('One place left.',540,640,104,GOLD);T(b<36.4?'':b<37.4?'3':b<38.4?'2':'1',540,860,190,WHITE)}
  if(b>=43&&b<46)scaled(540,330,1,()=>{g.fillStyle='#a8232f';g.beginPath();g.roundRect(-300,-62,600,110,24);g.fill();T('Wait. Oh no.',0,20,84,WHITE)});
  if(b>=46.6){rise(b,46.7,'The World Cup',540,470,118,WHITE);rise(b,47.2,'is third?!',540,610,150,GOLD);rise(b,49.4,'We need your help.',540,760,76,WHITE);rise(b,51.4,'Fix our list below.',540,860,76,SKY)}
  if(b<6){const e=inn(P(b,5.4,.6));g.save();g.translate(0,-e*1200);g.fillStyle='rgba(7,18,37,.55)';g.beginPath();g.roundRect(80,250,920,690,30);g.fill();T('5 Messi trophies.',540,440,96,WHITE,{max:830});T('Rank them',540,590,140,GOLD);T('without looking ahead.',540,700,72,WHITE,{w:700,max:830});T('Play along!',540,850,84,SKY);g.restore()}
  flash(b,40,.6);stripe();outro(b,['What is your','top five?'],'Write it 1 to 5',NAVY,'side')}};})();
