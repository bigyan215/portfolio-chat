// Dallas, stoppage time. The celebration lands on the drop of the song (beat 24).
(()=>{const id='18-goal-18',L=[['Messi','that night',18],['Klose','since 2014',16]];REELS[id]={title:'World Cup goal 18',full:1,hits:[[20,'goal']],
cuts:[[0,8,'dallas',14.7,17.6],[8,24,'dallas',0,5.95],[24,37,'dallas',6,11.3],[37,46,'dallas',12.5,15.6],[46,57.6,'dallas',18.4,23.2]],
draw(b){foot(id,b);shade(b>=37&&b<46?860:960);
  if(b<8){const e=inn(P(b,7.4,.6));g.save();g.translate(0,e*700);T('He missed a penalty.',540,1230,92,WHITE);T('Then he did this.',540,1350,112,GOLD);T('Argentina v Austria, World Cup 2026',540,1445,50,WHITE,{w:700});g.restore();}
  cap(b,8.4,14,"95th minute",'Dallas, 22 June 2026');cap(b,14.2,19.8,'First try: blocked','');cap(b,20,24,'Second try: in','');
  if(b>=24&&b<37){const s=back(P(b,24,.8));g.save();g.globalAlpha=P(b,24,.2)*(1-P(b,36.5,.5));scaled(540,1290,s,()=>T('18',0,60,330,GOLD));T('World Cup goals',540,1450,66,WHITE,{w:700});g.restore();}
  if(b>=37&&b<46){const o=1-P(b,45.5,.5);g.save();g.globalAlpha=o;T('The old record is gone',540,1100,66,WHITE);L.forEach(([n,m,v],k)=>{const p=out(P(b,37.6+(1-k)*1.5,1)),y=1150+k*150,w=(v/18)*940;if(p<=0)return;g.fillStyle=k?'rgba(255,255,255,.25)':GOLD;g.beginPath();g.roundRect(70,y,w*p,126,18);g.fill();const c=k?WHITE:INK;T(n,105,y+86,68,c,{a:'left',al:o*p});T(m,340,y+82,44,c,{a:'left',al:o*p,w:600});T(String(v),w+40,y+90,80,c,{a:'right',al:o*p});});g.restore();}
  cap(b,46.3,56.4,'He finished on 21','Six World Cups, 34 games',{s:104});flash(b,24,.8);
  stripe();outro(b,['Would you have','given up?'],'Be honest',NAVY,'circle');}};})();
