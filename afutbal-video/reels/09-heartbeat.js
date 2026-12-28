// Nine finals with Argentina as a heart monitor: dips, a flatline, then life.
(()=>{const F=[[2007,'Brazil','0-3',0,'Copa América'],[2014,'Germany','0-1',0,'World Cup'],[2015,'Chile','on penalties',0,'Copa América'],[2016,'Chile','on penalties',0,'Copa América'],[2021,'Brazil','1-0',1,'Copa América'],[2022,'Italy','3-0',1,'Finalissima'],[2022,'France','on penalties',1,'World Cup'],[2024,'Colombia','1-0',1,'Copa América'],[2026,'Spain','0-1',0,'World Cup']];
const T0=[8,12.5,17,21.5,33.5,37,40.5,44.5,48],cy=1060,sp=120;
const wave=u=>{let y=Math.sin(u*2.2)*4;for(let i=0;i<9;i++){const d=u-T0[i];if(d>-.5&&d<1.3){const w=F[i][3],a=w?(i===6?430:310):230;const k=d<0?-(d+.5)*.12:d<.16?lerp(-.06,1,d/.16):d<.42?lerp(1,-.42,(d-.16)/.26):d<.62?lerp(-.42,0,(d-.42)/.2):Math.sin((d-.62)/.68*Math.PI)*.12;y+=(w?-1:1)*k*a;}}if(u>24.5&&u<31.5)return 0;return y};
REELS['09-heartbeat']={title:'Nine finals',hits:F.map((f,i)=>[T0[i]+.1,f[3]?'goal':'thud']).concat([[24.6,'flat']]),draw(b){
  bg('#06101f');g.strokeStyle='rgba(116,170,222,.10)';g.lineWidth=2;const off=(b*sp)%90;for(let x=-off;x<W;x+=90){g.beginPath();g.moveTo(x,560);g.lineTo(x,1560);g.stroke();}for(let y=570;y<1560;y+=90){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
  stripe();const hx=760,i=T0.filter(t=>b>=t).length-1,f=F[i],flat=b>=24.5&&b<31.5,col=flat?'#7e8ca3':b<33.5?WHITE:GOLD;
  const segc=u=>u<31.5?(u>24.5?'#7e8ca3':WHITE):u>47.6?WHITE:GOLD;g.lineWidth=11;g.lineJoin=g.lineCap='round';
  for(let x=-10;x<hx;x+=6){const u=b-(hx-x)/sp,u2=b-(hx-x-6)/sp;g.strokeStyle=segc(u);g.globalAlpha=clamp((x+60)/260);g.beginPath();g.moveTo(x,cy+wave(u));g.lineTo(x+6,cy+wave(u2));g.stroke();}g.globalAlpha=1;
  // each final leaves its year under the trace
  T0.forEach((t,k)=>{const x=hx-(b-t)*sp;if(b<t||x<-80)return;T(String(F[k][0]),x+20,F[k][3]?cy+250:cy-150,44,F[k][3]?GOLD:'#8b98ad',{w:700,al:clamp((x+60)/200)});});
  ball(hx,cy+wave(b),44,b*.8,segc(b));
  hook(b,['He played 9 finals','for Argentina'],'and lost the first four',7.6,{y:270,size:104});
  if(f&&!flat&&b<51.4){const e=i<8?(i===3?24.5:T0[i+1]):51.4;rise(b,T0[i],`${f[4]} ${f[0]}`,540,250,64,SKY,{w:700,end:e});rise(b,T0[i]+.1,f[3]?'WON':'LOST',540,410,170,f[3]?GOLD:WHITE,{end:e});rise(b,T0[i]+.35,`${f[1]}, ${f[2]}`,540,500,58,f[3]?WHITE:'#aeb9ca',{w:700,end:e});}
  rise(b,24.9,'He quits Argentina.',540,330,92,WHITE,{end:28.6});rise(b,25.6,'June 2016, aged 29',540,430,56,'#aeb9ca',{w:700,end:28.6});rise(b,28.8,'Then he comes back.',540,330,92,GOLD,{end:33.3});
  rise(b,51.6,'4 won. 5 lost.',540,280,120,WHITE);rise(b,52.4,'He never stopped',540,400,78,GOLD);rise(b,52.7,'reaching them.',540,490,78,GOLD);
  for(let k=0;k<9;k++){const on=b>=T0[k],x=540+(k-4)*92;g.fillStyle=on?(F[k][3]?GOLD:'#5b6a84'):'#17253d';g.beginPath();g.arc(x,1480,on?26*pop(b,T0[k],.5):20,0,7);g.fill();}
  outro(b,['Which final hurt','you the most?'],'Comment the year',NAVY,'circle');}};})();
