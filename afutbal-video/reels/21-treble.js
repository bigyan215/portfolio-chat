// 2014-15 in three chapters, one per trophy, with the goal count running.
(()=>{const id='21-treble',HH=1180,X=[[8,24,'La Liga',43],[24,38,'Copa del Rey',5],[38,54,'Champions League',10]];
const cuts=[[0,4,'barca',1.8,2.9,{x:.62}],[4,8,'barca',3.1,4.85,{x:.5}],[8,12,'barca',88,90.2,{x:.62}],[12,15,'barca',48.6,50.1,{x:.55}],[15,19,'barca',66,67.85,{x:.45}],[19,22,'barca',79.7,81.2,{x:.5}],[22,24,'barca',77.4,78.5,{x:.62}],[24,28,'barca',82,83.9,{x:.82}],[28,34,'barca',84.1,86.6,{x:[.5,.4]}],[34,38,'barca',15.5,17.5,{x:[.7,.8]}],[38,42,'barca',27.3,29.2,{x:.3}],[42,44,'barca',35.95,36.85,{x:.58}],[44,48,'barca',37.6,39.6,{x:.5}],[48,54,'barca',32,35.5,{x:.4}],[54,57.6,'barca',45.2,47.2,{x:.52}]];
REELS[id]={title:'58 goals, one season',full:1,cuts,hits:[...cuts.slice(2).map(c=>[c[0],'touch']),[8,'whoosh'],[24,'thud'],[38,'thud'],[54,'goal']],draw(b){bg(INK);const c=cuts.filter(c=>b>=c[0]).pop();foot(id,b,{h:HH,z:1.08-.08*out(P(b,c[0],1.2))});fade(HH-70-220,HH-70,'rgba(7,18,37,0)',INK);
  if(b<8){const e=inn(P(b,7.4,.6));g.save();g.translate(0,e*700);T('1 season.',540,1190,124,WHITE);T('58 goals. 3 trophies.',540,1310,96,GOLD);T('Messi, Barcelona 2014-15',540,1400,54,WHITE,{w:700});g.restore();}
  X.forEach(([a,e,n,v],k)=>{if(b<a||b>=e)return;rise(b,a+.1,n,540,1190,n.length>12?96:112,GOLD,{end:e});rise(b,a+.5,`${Math.round(v*io(P(b,a+.5,e-a-3)))}${Math.round(v*io(P(b,a+.5,e-a-3)))===1?' goal':' goals'}`,540,1310,100,WHITE,{end:e});});
  if(b>=8&&b<56.4){const t=X.reduce((s,[a,e,,v])=>s+Math.round(v*io(P(b,a+.5,e-a-3))),0);
    if(b>=54){rise(b,54.1,'The treble.',540,1200,124,GOLD);rise(b,54.4,'58 goals in 57 games',540,1310,68,WHITE,{w:700});}
    g.fillStyle='#1b2c4c';g.beginPath();g.roundRect(90,1385,900,26,13);g.fill();g.fillStyle=GOLD;g.beginPath();g.roundRect(90,1385,Math.max(26,900*t/58),26,13);g.fill();T(`${t} of 58`,540,1475,50,SKY,{w:700});}
  stripe();outro(b,['His best','season ever?'],'Comment the year',NAVY,'up');}};})();
