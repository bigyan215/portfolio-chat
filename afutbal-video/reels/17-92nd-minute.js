// The England semi-final, from 85 minutes on, with a live scoreboard.
(()=>{const id='17-92nd-minute';REELS[id]={title:'Two passes in seven minutes',full:1,hits:[[8,'whoosh'],[16,'goal'],[18,'whoosh'],[32,'thud'],[43,'goal'],[46,'whoosh'],[49,'whoosh'],[52,'whoosh']],
cuts:[[0,8,'england',28.05,28.62],[8,18,'england',0,4.9],[18,31.5,'england',5.05,12.05],[31.5,34,'england',12.05,12.06],[34,46,'england',12.05,19.3],[46,49,'england',19.8,21.1],[49,52,'england',21.2,22.25],[52,57.6,'england',31.8,34.6]],
draw(b){const at=foot(id,b);shade();if(b>=31.5&&b<34){const p=at(.79,.69);ring(b,31.6,34,p[0],p[1],110)}
  if(b<8){const e=inn(P(b,7.4,.6));g.save();g.translate(0,e*700);T('England lead 1-0.',540,1230,104,WHITE);T('5 minutes left.',540,1355,126,GOLD);T('World Cup semi-final, 2026',540,1450,54,WHITE,{w:700});g.restore();}
  cap(b,8.4,16,'Messi finds Enzo','Edge of the box');cap(b,16.1,17.9,'1-1','',{s:190,y:1370});
  cap(b,18.5,31.5,'He is 39','And still running at them');cap(b,34.2,42.8,'One more cross','');
  cap(b,43,49,'Lautaro!','Header, 92nd minute');cap(b,49.2,56.4,'Two assists','One place in the final');
  if(b>=1)board(b,'Argentina',b<16?0:b<43?1:2,'England',1,b<18?"85’":"92’",b<43?pop(b,16):pop(b,43));flash(b,16,.5);flash(b,43,.7);
  stripe();outro(b,['Best comeback','of 2026?'],'Yes or no, below',NAVY,'blinds');}};})();
