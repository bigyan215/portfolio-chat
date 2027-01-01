// Quiz with real photos: a wall, a figure or a ceiling with Messi on it, then a flight over the real map to the answer.
(()=>{const Y0=430,PH=1060,MX=(lo)=>(lo+180)/360*3840,MY=la=>(90-la)/180*1920;
// [photo, [focus x from,to], focus y, visible height, lon, lat, country, place, fact]
const Q=[['santa',[915,915],760,1180,1.6,41.56,'SPAIN','Santa Margarida de Montbui','A small town in Catalonia'],
['statue',[905,905],760,1040,102.25,2.19,'MALAYSIA','Malaysia Heritage Studios','16,000 km from Rosario'],
['kaz1',[700,820],690,1180,49.1,55.79,'RUSSIA','Kazan','Argentina lost here in 2018'],
['capilla',[700,150],340,800,-58.37,-34.64,'ARGENTINA','A club ceiling in Buenos Aires','Maradona reaches out to Messi']];
const S=i=>5+i*11,pan=(m,cx,cy,vh,a=1)=>{const k=PH/vh,vw=W/k,sx=clamp(cx-vw/2,0,m.width-vw),sy=clamp(cy-vh/2,0,Math.max(0,m.height-vh));g.save();g.globalAlpha*=a;g.beginPath();g.rect(0,Y0,W,PH);g.clip();g.imageSmoothingQuality='high';g.drawImage(m,sx,sy,vw,vh,0,Y0,W,PH);g.restore()};
const map=(b,i)=>{const s=S(i)+4,k=io(clamp((b-s)/1.6)),A=i?Q[i-1]:[0,0,0,0,-60.6,-32.9],B=Q[i],x=lerp(MX(A[4]),MX(B[4]),k),y=lerp(MY(A[5]),MY(B[5]),k),vw=lerp(900,620,k)+Math.sin(Math.PI*k)*900,vh=vw*PH/W,sx=clamp(x-vw/2,0,3840-vw),sy=clamp(y-vh/2,0,1920-vh),z=W/vw;
  g.save();g.beginPath();g.rect(0,Y0,W,PH);g.clip();g.drawImage(IMG.map,sx,sy,vw,vh,0,Y0,W,PH);g.fillStyle='rgba(10,27,56,.18)';g.fillRect(0,Y0,W,PH);
  const px=(MX(B[4])-sx)*z,py=Y0+(MY(B[5])-sy)*z,ax=(MX(A[4])-sx)*z,ay=Y0+(MY(A[5])-sy)*z,X=(x-sx)*z,Yc=Y0+(y-sy)*z;g.strokeStyle='#fff';g.lineWidth=8;g.setLineDash([22,18]);g.beginPath();g.moveTo(ax,ay);g.lineTo(X,Yc);g.stroke();g.setLineDash([]);
  const d=back(P(b,s+1.5,.6));if(d>0)scaled(px,py,Math.max(.01,d),()=>{g.fillStyle='#e0564f';g.strokeStyle='#fff';g.lineWidth=7;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-20,-46,-50,-60,-50,-98);g.arc(0,-98,50,Math.PI,0);g.bezierCurveTo(50,-60,20,-46,0,0);g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(0,-98,19,0,7);g.fill()});g.restore()};
REELS['66-guess-the-country']={title:'Guess the country',imgs:{santa:'world/santa.jpg',statue:'world/statue.jpg',kaz1:'world/kaz1.jpg',capilla:'world/capilla.jpg',fans:'world/fr18.jpg',map:'world/map.jpg'},
hits:Q.flatMap((_,i)=>[[S(i)+1,'tick'],[S(i)+2,'tick'],[S(i)+3,'tick'],[S(i)+4,'whoosh'],[S(i)+5.5,i===3?'goal':'thud']]).concat([[49.5,'whoosh']]),draw(b){grad(-70,H,'#123a78','#071225');stripe();
  const line=()=>{g.fillStyle=GOLD;g.fillRect(0,Y0-8,W,8);g.fillRect(0,Y0+PH,W,8)};
  if(b<5){const k=b/5;pan(IMG.kaz1,lerp(700,760,k),700,lerp(1180,1060,k));line();const e=inn(P(b,4.5,.5));g.save();g.translate(0,-e*500);T('You will see Messi.',540,230,98,WHITE);T('Name the country.',540,350,104,GOLD);g.restore();T('4 rounds. Keep your score.',540,1590,58,SKY,{w:700})}
  else if(b<49){const i=Math.min(3,Math.floor((b-5)/11)),q=Q[i],u=b-S(i),m=IMG[q[0]],z=clamp(u/11);
    if(u<4||u>=7)pan(m,lerp(q[1][0],q[1][1],clamp(u<4?u/4:(u-7)/4)),q[2],q[3]*(1-.1*z));if(u>=4&&u<7)map(b,i);if(u>=7&&u<7.5){g.fillStyle=`rgba(255,255,255,${.6*(1-(u-7)*2)})`;g.fillRect(0,Y0,W,PH)}line();
    if(u<4){rise(b,S(i),'Where is this?',540,330,118,WHITE);T(`Round ${i+1} of 4`,540,200,56,GOLD,{w:700});const n=3-Math.floor(Math.max(0,u-1));if(u>=1)scaled(930,Y0+120,pop(b,S(i)+4-n,.25,.5),()=>{g.fillStyle=GOLD;g.beginPath();g.arc(0,0,78,0,7);g.fill();T(String(n),0,38,108,INK,{w:900})})}
    else{rise(b,S(i)+5.3,q[6],540,320,150,GOLD);if(u>=7){rise(b,S(i)+7.1,q[7],540,1590,66,WHITE);rise(b,S(i)+7.8,q[8],540,1680,54,SKY,{w:700})}}}
  else{const k=clamp((b-49)/7);pan(IMG.fans,lerp(960,1045,k),lerp(660,610,k),lerp(1300,960,io(k)));line();rise(b,49.2,'His fans wrote:',540,210,84,WHITE);rise(b,50.4,'All my life',540,310,92,GOLD);rise(b,51,'for this dream',540,404,92,GOLD);rise(b,52,'World Cup 2018, Kazan',540,1590,56,SKY,{w:700})}
  outro(b,['How many did','you get right?'],'0, 1, 2, 3 or 4?',NAVY,'circle')}};})();
