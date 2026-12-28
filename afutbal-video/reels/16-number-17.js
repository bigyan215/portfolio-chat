// One goal, stopped three times: the 2015 semi-final, told from the defender's side.
(()=>{const id='16-number-17';REELS[id]={title:'Watch number 17',full:1,hits:[[8,'thud'],[9,'touch'],[16,'whoosh'],[24,'thud'],[25,'touch'],[32,'whoosh'],[40,'goal'],[44,'whoosh']],
cuts:[[0,8,'bayern',0,4],[8,16,'bayern',4,4.01],[16,24,'bayern',4,5.8],[24,32,'bayern',5.8,5.81],[32,40,'bayern',5.8,10.5],[40,45,'bayern',10.5,10.51],[45,57.6,'bayern',10.5,14.85]],
draw(b){const still=(b>=8&&b<16)||(b>=24&&b<32)||(b>=40&&b<45),s0=b<16?8:b<32?24:40,at=foot(id,b,{z:still?1+.05*P(b,s0,8):1.0001});if(still){g.fillStyle='rgba(5,12,26,.28)';g.fillRect(0,-70,W,H)}shade();
  if(b<8){const e=inn(P(b,7.4,.6));g.save();g.translate(0,e*700);T('Watch',540,1240,130,WHITE);T('number 17.',540,1375,150,GOLD);T('Barcelona v Bayern, 6 May 2015',540,1465,52,WHITE,{w:700});g.restore();}
  if(b>=8&&b<16){const p=at(.74,.25);ring(b,8.6,16,p[0],p[1],300);cap(b,8.8,16,'Jérôme Boateng','World champion ten months earlier',{s:104})}
  cap(b,16.3,24,'One feint','Messi shapes to go inside');
  if(b>=24&&b<32){const p=at(.6,.2);ring(b,24.6,32,p[0],p[1],290);cap(b,24.8,32,'Too late','Next step, he is on the floor')}
  cap(b,32.4,40,'Now the keeper','Manuel Neuer comes out');
  if(b>=40&&b<45){const p=at(.6,.13);ring(b,40.4,45,p[0],p[1],120);cap(b,40.4,45,'Over him','With his right foot')}
  cap(b,45.4,56.4,'80th minute, 2-0','His second goal in three minutes',{s:104});flash(b,8,.4);flash(b,24,.4);flash(b,40,.4);
  stripe();outro(b,['Best finish','of his career?'],'Yes or no, below',NAVY,'side');}};})();
