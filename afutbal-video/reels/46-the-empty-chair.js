// A living room in Rosario (3D) with the 2022 final on an old television. python3 three/room.py, three/comp.py first.
(()=>{const id='46-the-empty-chair';
REELS[id]={title:'The empty chair',full:1,hits:[[8,'goal'],[13,'goal'],[18,'thud'],[25,'whoosh'],[28.6,'goal'],[32,'thud'],[37,'touch'],[44,'goal']],cuts:[[0,64.2,'room46',0,64.2*60/100]],
draw(b){foot(id,b);shade(1230,.55);const c=(a,e,x,y,o)=>cap(b,a,e,x,y,{y:1480,s:112,...o});const S=[[8.6,13,1,0,"23'",1],[15.4,18,2,0,"36'",1],[19.2,21.4,2,1,"80'",0],[21.4,25,2,2,"81'",0],[28.6,32,3,2,"108'",1],[33,37,3,3,"118'",0],[37,44,3,3,'Pens',0]].find(s=>b>=s[0]&&b<s[1]);
  if(S)board(b,'Argentina',S[2],'France',S[3],S[4],S[5]?pop(b,S[0],.3,.6):1);
  c(.3,7.7,'Rosario, 2022','Nobody can sit down');c(8.6,12.8,'Messi. Penalty.','His whole city jumps',{s:104});c(13.6,17.8,'Di María','A boy from Rosario too');c(18.4,24.8,'Mbappé, twice','Two minutes. All level.',{s:104});
  c(25.3,28.4,'Extra time','Nobody says a word');c(28.7,31.8,'Messi again!','3-2 in the 108th minute');c(32.4,36.8,'Mbappé again','Hat-trick. 3-3.',{s:104});c(37.3,43.8,'Penalties','Hold my hand');
  c(44.4,49.4,'Open the windows','Argentina are world champions',{s:96});c(49.8,56.2,'36 years','since the last one',{s:130});flash(b,44,.7);
  if(b<56)T('Illustration, match footage on screen',540,1650,32,'rgba(255,255,255,.75)',{w:600});
  stripe();outro(b,['Where were you','for this final?'],'Tell us in the comments',NAVY,'side')}};})();
