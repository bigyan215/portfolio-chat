// An empty stadium at night (3D), the page's own clips on the big screen, then the floodlights come on. python3 three/stadium.py, three/comp.py first.
(()=>{const id='45-lights-on';
REELS[id]={title:'Lights on',full:1,hits:[[8,'whoosh'],[16,'thud'],[21,'whoosh'],[27,'thud'],[34,'whoosh'],[42,'goal'],[50,'thud']],cuts:[[0,64.2,'lights45',0,64.2*60/104]],
draw(b){foot(id,b);const low=b>=8&&b<16||b>=50;if(low){const G=g.createLinearGradient(0,800,0,1240);G.addColorStop(0,'rgba(5,12,26,0)');G.addColorStop(.35,'rgba(5,12,26,.62)');G.addColorStop(.7,'rgba(5,12,26,.62)');G.addColorStop(1,'rgba(5,12,26,0)');g.fillStyle=G;g.fillRect(0,800,W,440)}else shade(1120,b<42?.35:.55);const c=(a,e,x,y,o)=>cap(b,a,e,x,y,{y:1330,s:112,...o});
  c(.2,7.6,'Nobody is here','But the screen is still on');c(8.4,15.7,'Barcelona','672 goals for one club',{y:1010});c(16.4,20.8,'17 seasons','in the first team');c(21.4,26.7,'One home','The lights go out in 2021',{});
  c(27.4,33.7,'Then Argentina','Qatar, 18 December 2022');c(34.4,40.8,'World champion','at 35 years old',{c:WHITE});c(42.6,49.7,'Lights on','World Cup 2026, still scoring',{s:130});
  rise(b,50.3,'Barcelona made him',540,985,86,WHITE,{end:56.2});rise(b,52.4,'Argentina waited',540,1100,96,GOLD,{end:56.2});flash(b,42,.7);
  stripe();outro(b,['Which Messi','do you keep?'],'Barcelona or Argentina?',NAVY,'up')}};})();
