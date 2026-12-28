// World Cup 2026 split in two by his birthday: five goals at 38, three at 39.
(()=>{const id='19-birthday';REELS[id]={title:'He turned 39 at the World Cup',full:1,hits:[[8,'whoosh'],[15,'goal'],[21,'touch'],[27,'goal'],[36,'touch'],[38,'whoosh'],[43.5,'whoosh'],[48,'goal'],[53.4,'goal']],
cuts:[[0,8,'crowd',0,.9],[8,16,'runs',.2,4.3],[16,22,'runs',46,49.2],[22,28,'runs',21,23.9],[28,38,'runs',30,35.4],[38,43.5,'crowd',0,.6],[43.5,49,'runs',5.6,8.6],[49,55,'runs',10.4,13.75],[55,57.6,'runs',13.9,14.85]],
draw(b){const c=b<8||(b>=38&&b<43.5);foot(id,b,{z:c?1.02+.05*P(b,b<8?0:38,8):1.0001});if(c){g.fillStyle='rgba(5,12,26,.5)';g.fillRect(0,-70,W,H)}else shade();
  if(b<8){const e=inn(P(b,7.4,.6));g.save();g.translate(0,-e*1500);T('He turned 39',540,640,124,WHITE);T('at this World Cup.',540,765,100,GOLD);T('Watch the goals either side',540,860,56,WHITE,{w:700});g.restore();}
  cap(b,8.4,22,'v Algeria','A hat-trick, aged 38');cap(b,22.3,38,'v Austria','Two more, aged 38');
  if(b>=38&&b<43.5){rise(b,38.2,'24 June',540,620,84,SKY,{end:43.5});rise(b,38.5,'Happy 39th.',540,760,140,GOLD,{end:43.5});rise(b,39.6,'Goal 6: a free kick',540,880,64,WHITE,{end:43.5,w:700});rise(b,39.9,'against Jordan',540,960,64,WHITE,{end:43.5,w:700});}
  cap(b,43.8,49,'v Cape Verde','Goal 7, aged 39');cap(b,49.2,56.4,'v Egypt','Goal 8, the 83rd-minute equaliser');
  if(b>=8){const n=b<15?0:b<21?1:b<22?3:b<27?3:b<36?4:b<39.6?5:b<48?6:b<53.4?7:8,la=[15,21,27,36,39.6,48,53.4].filter(x=>b>=x).pop()??-9;g.fillStyle='rgba(7,18,37,.88)';g.beginPath();g.roundRect(60,30,330,120,20);g.fill();scaled(140,90,pop(b,la,.35),()=>T(String(n),0,32,92,GOLD));T(n===1?'goal':'goals',205,110,56,WHITE,{a:'left',w:700});}
  stripe();outro(b,['Which was his','best World Cup?'],'2014, 2022 or 2026',NAVY,'up');}};})();
