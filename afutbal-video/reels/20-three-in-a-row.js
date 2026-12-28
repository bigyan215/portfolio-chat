// The MVP gallery: one trophy a year, and the third arrives on the drop.
(()=>{const id='20-three-in-a-row',HH=1440;REELS[id]={title:'Three MVPs in a row',full:1,hits:[[41,'goal']],
cuts:[[0,8,'mvp',3.6,4.7],[8,16,'mvp',.62,3.4],[16,24,'mvp',5,8],[24,36,'mvp',10,16.8],[36,46,'miami',9.9,15.6,{y:.36}],[46,57.6,'miami',16.15,21.3,{y:.36}]],
draw(b){bg(INK);foot(id,b,{h:HH});fade(HH-70-240,HH-70,'rgba(7,18,37,0)',INK);const o={y:1330};
  if(b<8){const e=inn(P(b,7.4,.6));g.save();g.translate(0,-e*1500);T('Nobody had won',540,560,104,WHITE);T('MLS MVP 3 times.',540,680,104,GOLD);T('Then this happened',540,770,56,WHITE,{w:700});g.restore();}
  cap(b,8.2,16,'2024','MLS Most Valuable Player',{...o,s:170});cap(b,16.2,24,'2025','The first back-to-back winner',{...o,s:170});cap(b,24.1,36,'2026','26 goals, 17 assists',{...o,s:190});
  cap(b,36.3,46,'Same summer','A record 14th Leagues Cup goal',o);cap(b,46.3,56.4,'Three in a row','At 39 years old',o);flash(b,24,.8);
  for(let n=0;n<3;n++){const a=[8.2,16.2,24.1][n],x=540+(n-1)*110;if(b>=a)ball(x,1540,38*back(P(b,a,1)),0,GOLD);else{g.strokeStyle='#4a5b7a';g.lineWidth=6;g.beginPath();g.arc(x,1540,32,0,7);g.stroke();}}
  stripe();outro(b,['Will he make','it four?'],'Yes or no, below',NAVY,'side');}};})();
