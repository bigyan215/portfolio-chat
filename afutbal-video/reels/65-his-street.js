// A quiet street, real photos only: the clue is painted on the kerb, and the camera finds it.
(()=>{const full=(m,cx,cy,vh)=>{const k=(H+70)/vh,vw=W/k,sx=clamp(cx-vw/2,0,m.width-vw),sy=clamp(cy-vh/2,0,m.height-vh);g.imageSmoothingQuality='high';g.drawImage(m,sx,sy,vw,vh,0,-70,W,H+70)};
const veil=(a=.55)=>{const t=g.createLinearGradient(0,-70,0,620);t.addColorStop(0,`rgba(5,12,26,${a+.15})`);t.addColorStop(1,'rgba(5,12,26,0)');g.fillStyle=t;g.fillRect(0,-70,W,690)};
const mv=(b,a,z)=>io(clamp((b-a)/(z-a))),li=(b,a,z)=>clamp((b-a)/(z-a));
// the crowd wave at the end is the same street photo again, so the story closes where it began
REELS['65-his-street']={title:'His street',full:true,imgs:{h3:'bio/img/casa3.jpg',h1:'bio/img/casa1.jpg',h2:'bio/img/casa2.jpg',kid:'album/orange.jpg',nob:'bio/img/newells.jpg',sky:'bio/img/rosario.jpg',sun:'bio/img/sunset.jpg',kiss:'album/kiss.jpg',ob:'bio/img/obel1.jpg'},
hits:[[10,'whoosh'],[14,'tick'],[19,'tick'],[24,'goal'],[30,'whoosh'],[36,'whoosh'],[44,'goal'],[49,'whoosh']],draw(b){bg(INK);
  if(b<14){const k=mv(b,7,12.5),d=li(b,0,7);full(IMG.h3,lerp(1750+d*90,1500,k),lerp(1436,2560,k),lerp(2860-d*120,560,k));veil(.6);cap(b,-1,6.8,'You would walk past',240,100);cap(b,-1,6.8,'this house.',360,124,GOLD);cap(b,7.6,13.9,'Look at the kerb.',260,112)}
  else if(b<19){full(IMG.h1,lerp(560,620,li(b,14,19)),760,lerp(1420,1240,li(b,14,19)));veil(.55);cap(b,14.2,18.9,'LEO.',260,190,GOLD)}
  else if(b<24){full(IMG.h2,lerp(2760,2980,li(b,19,24)),lerp(1350,1250,li(b,19,24)),lerp(2850,2050,li(b,19,24)));veil(.5);cap(b,19.2,23.9,'And a number 10.',260,112,GOLD)}
  else if(b<30){const z=li(b,24,30);full(IMG.kid,368,lerp(540,500,z),lerp(1056,960,z));veil(.6);cap(b,24.1,29.9,'Messi grew up here.',1470,104);cap(b,25.6,29.9,'Rosario, Argentina',1580,80,GOLD)}
  else if(b<36){const z=li(b,30,36);full(IMG.sky,lerp(620,1350,z),384,769);veil(.5);cap(b,30.2,35.9,'A quiet neighbourhood.',240,90);cap(b,31.8,35.9,'A boy and a ball.',350,84,GOLD)}
  else if(b<40.5){const z=li(b,36,40.5);full(IMG.nob,lerp(420,900,z),374,749);veil(.55);cap(b,36.2,40.4,'His boyhood club.',240,104);cap(b,37.4,40.4,"Newell's Old Boys",350,84,GOLD)}
  else if(b<44){const z=li(b,40.5,44);full(IMG.sun,lerp(1300,1380,z),720,lerp(1440,1330,z));veil(.5);cap(b,40.7,43.9,'At 13, he left home.',250,104)}
  else if(b<49){const z=li(b,44,49);full(IMG.kiss,420,lerp(440,400,z),lerp(918,800,z));veil(.45);cap(b,44.1,48.9,'This is how he',1430,104);cap(b,44.6,48.9,'came back.',1560,130,GOLD)}
  else if(b<53){const z=li(b,49,53);full(IMG.ob,960,lerp(1280,1500,z),lerp(2559,2100,z));veil(.35);cap(b,49.2,52.9,'About 4 million people',240,92);cap(b,50.2,52.9,'Buenos Aires, 20 Dec 2022',345,72,GOLD)}
  else{const z=li(b,53,57);full(IMG.h3,1600,lerp(1900,1436,io(z)),lerp(1900,2800,io(z)));veil(.6);cap(b,53.2,57,'And still the kerb says',240,96);cap(b,54.2,57,'LEO.',380,160,GOLD)}
  flash(b,24,.7);flash(b,44,.9);outro(b,['Would you visit','this street?'],'Yes or no?',NAVY,'circle')}};})();
