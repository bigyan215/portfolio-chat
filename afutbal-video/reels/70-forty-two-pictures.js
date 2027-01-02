// One run lasts 1.4 seconds, which is 42 pictures of video. Play it, then walk through every picture on a film strip.
(()=>{const id='70-forty-two-pictures',A=1865,N=41,Fr=v=>(A+clamp(v,0,N))/30;
// [from beat, to beat, from picture, to picture]: 0 is the first
const S=[[0,1.6,0,0],[1.6,4.4,0,41],[4.4,9,41,41],[9,10,0,0],[10,17,0,7.99],[17,19.5,7,7],[19.5,27,8,20.99],[27,29.5,20,20],[29.5,35,21,30.99],[35,37.5,30,30],[37.5,41,31,35.99],[41,43.5,35,35],[43.5,48,36,41],[48,49,0,0],[49,51.8,0,41]];
const at=b=>{const s=S.find(s=>b>=s[0]&&b<s[1]);return s?Math.floor(lerp(s[2],s[3],(b-s[0])/(s[1]-s[0]))+1e-6):41};
const lay=o=>S.map(s=>[s[0],s[1],'barca',Fr(s[2]+o),Fr(s[3]+o)+(s[2]===s[3]?.0005:0),{x:[.48,.52],step:1}]);
const M=[[17,19.5,'A leg comes in.'],[27,29.5,'The ball is still his.'],[35,37.5,'Number 16 blocks him.'],[41,43.5,'Already past.']];
REELS[id]={title:'42 pictures',layers:[[...lay(0),[51.8,55,'barca',1957/30,1979/30,{x:.55,step:1}],[55,64.5,'barca',1979/30,1979/30+.0005,{x:.62}]],lay(-2),lay(-1),lay(0),lay(1),lay(2)],
hits:[[1.6,'whoosh'],[4.4,'flat'],...Array.from({length:38},(_,i)=>[10+i,'tick']),...M.map(m=>[m[0],'flat']),[49,'whoosh'],[51.8,'goal']],draw(b){bg(INK);
 const Y=330,Hh=880,strip=b>=9&&b<48;
 if(b<51.8){foot(id,b,{x:0,y:Y,w:W,h:Hh});g.fillStyle=GOLD;g.fillRect(0,Y-8,W,8);g.fillRect(0,Y+Hh,W,8);
  // film strip: two pictures before, this one, two after
  const e=b<48?out(P(b,9,.8)):1-inn(P(b,48,.6));if(e>0){g.save();g.translate(0,(1-e)*600);g.fillStyle='#04080f';g.fillRect(0,1290,W,270);g.fillStyle='#e9e4d2';for(let i=0;i<20;i++){g.fillRect(14+i*54,1304,26,18);g.fillRect(14+i*54,1528,26,18)}
   for(let i=-2;i<=2;i++){const k=at(b)+i;if(k<0||k>41)continue;const w=i?190:236,h=i?150:186,x=540+i*214-w/2+(i?Math.sign(i)*16:0);g.save();g.globalAlpha=i?.55:1;foot(id,b,{x,y:1425-h/2,w,h,layer:i+3});g.restore();if(!i){g.strokeStyle=GOLD;g.lineWidth=8;g.strokeRect(x,1425-h/2,w,h)}}g.restore();
   }
  if(b<4.4){T('This run lasts',540,130,92,WHITE);T('1.4 seconds.',540,250,124,GOLD)}
  else if(b<9){rise(b,4.5,'That is 42 pictures.',470,140,82,WHITE);rise(b,6.2,'Look at every one.',540,255,104,GOLD)}
  else if(b<48){const m=M.find(m=>b>=m[0]&&b<m[1]);if(m)T(m[2],540,230,98,GOLD);else{T('Picture',300,225,80,WHITE,{w:700});T(String(at(b)+1),610,240,150,GOLD);T('of 42',840,225,80,WHITE,{w:700})}
   if(strip){g.fillStyle='rgba(255,255,255,.18)';g.fillRect(90,1630,900,14);g.fillStyle=GOLD;g.fillRect(90,1630,900*(at(b)+1)/42,14)}}
  else{T('Now at full speed.',540,210,104,GOLD)}}
 else{foot(id,b,{x:0,y:-70,w:W,h:H+70});const t=g.createLinearGradient(0,-70,0,560);t.addColorStop(0,'rgba(5,12,26,.85)');t.addColorStop(1,'rgba(5,12,26,0)');g.fillStyle=t;g.fillRect(0,-70,W,630);rise(b,51.9,'You saw it',540,190,110,WHITE);rise(b,52.6,'this time.',540,320,130,GOLD)}
 flash(b,51.8,.6);outro(b,['Which picture','is the best one?'],'Pause and tell us the number',NAVY,'circle')}};})();
