// His club goals per season as a live trading chart: one candle a season. Numbers: Wikipedia career table, read 29 December 2026.
(()=>{const id='48-leo-stock',GR='#1fc77e',RD='#f0525b',GRID='#1c2740',TX='#8c9ab5';
const V=[1,8,17,16,38,47,53,73,60,41,58,41,54,45,51,31,38,11,21,11,23,43,30],N=V.map((_,i)=>i<19?`${2004+i}-${String(5+i).padStart(2,'0')}`:String(2004+i));
const A=V.map((_,i)=>i<17?6+i*1.72:[36,40,42.4,44.4,46.4,48.8][i-17]),open=i=>i?V[i-1]:0;
const NEWS={0:['Listed at 17','First goal, v Albacete'],1:['Up 700%','8 goals, aged 18'],2:['Doubled','17 goals'],3:['First small dip','16 goals'],4:['Treble','38 goals'],5:['Still climbing','47 goals'],6:['Past 50','53 goals'],7:['ALL-TIME HIGH','73 goals in one season'],8:['Off the top','Still 60 goals'],9:['Selling day','41 goals'],10:['Second treble','58 goals'],11:['Down again','41 goals'],12:['Bounce','54 goals'],13:['League and cup','45 goals'],14:['Still over 50','At 31 years old'],15:['Sliding','31 goals'],16:['Last Barcelona year','38 goals'],17:['CRASH: DOWN 71%','He leaves Barcelona'],18:['World Cup won','Buyers come back'],19:['Moves to Miami','Joins halfway through'],20:['Climbing again','23 goals in 25 games'],21:['UP 87%','43 goals and the MLS Cup'],22:['30 more in 2026','He turned 39 in June']};
REELS[id]={title:'LEO stock',full:1,hits:[[A[4],'touch'],[A[7],'goal'],[A[10],'touch'],[A[17],'thud'],[A[18],'touch'],[A[21],'goal'],[52,'whoosh']],
draw(b){let i=-1;A.forEach((a,k)=>{if(b>=a)i=k});const live=k=>{const d=(A[k+1]??50.8)-A[k],p=io(P(b,A[k],Math.min(1.5,d*.85))),w=p<1&&p>0?(rnd(Math.floor(b*9)+k*31)-.5)*Math.abs(V[k]-open(k))*.35:0;return lerp(open(k),V[k],p)+w*(1-p)};
  bg('#0b1322');const crash=i===17?1-P(b,36.3,3):0;if(crash>0){g.fillStyle=`rgba(200,30,45,${.32*crash})`;g.fillRect(0,-70,W,H)}
  const cur=i<0?0:live(i),pr=i<1?0:V[i-1],pct=i<1?null:Math.round((cur/pr-1)*100),col=i<1||cur>=pr?GR:RD,sh=crash>0?Math.sin(b*40)*9*crash:0;
  g.save();g.translate(sh,0);
  T('LEO',80,150,120,WHITE,{a:'left'});T('Club goals per season',80,215,42,TX,{a:'left',w:600});
  if(i>=0){T(String(Math.max(0,Math.round(cur))),80,420,210,col,{a:'left',f:'Mono',w:700});if(pct!==null){g.fillStyle=col;const s=(pct>=0?'+':'')+pct+'%';g.beginPath();g.roundRect(430,300,290,96,18);g.fill();T(s,575,370,64,'#08101f',{f:'Mono',w:700,max:260})}T(N[i],i<1?430:745,370,56,WHITE,{a:'left',f:'Mono',w:600,max:250})}
  // chart
  const X0=60,X1=900,Y0=520,Y1=1235,z=io(P(b,51,1.6)),vis=lerp(11,23.6,z),right=lerp(Math.max(10.4,i+P(b,A[Math.max(0,i)],.5)+1.2),23.4,z),cw=(X1-X0)/vis,x=k=>X1-(right-k)*cw,y=v=>Y1-v/82*(Y1-Y0);
  for(let v=0;v<=80;v+=20){g.fillStyle=GRID;g.fillRect(X0,y(v)-1.5,X1-X0,3);T(String(v),930,y(v)+16,44,TX,{a:'left',f:'Mono',w:500})}
  g.save();g.beginPath();g.rect(X0-20,Y0-60,X1-X0+30,Y1-Y0+160);g.clip();
  for(let k=0;k<=i;k++){const o=open(k),c=k===i?cur:V[k],up=c>=o,q=x(k+.5),w=cw*.62,hi=Math.max(o,c)+(1.5+rnd(k+3)*3.5),lo=Math.max(0,Math.min(o,c)-(1+rnd(k+9)*3));g.fillStyle=up?GR:RD;g.fillRect(q-2.5,y(hi),5,y(lo)-y(hi));g.fillRect(q-w/2,Math.min(y(o),y(c)),w,Math.max(6,Math.abs(y(o)-y(c))));
    if(cw>60)T(k<19?"'"+N[k].slice(-2):"'"+N[k].slice(2),q,Y1+56,38,k===i?WHITE:TX,{f:'Mono',w:600});else if([0,7,17,22].includes(k))T(["'05","'12","'22","'26"][[0,7,17,22].indexOf(k)],q,Y1+56,38,WHITE,{f:'Mono',w:600})}
  if(i>=7){const ya=y(73);g.strokeStyle=GOLD;g.lineWidth=4;g.setLineDash([16,14]);g.beginPath();g.moveTo(X0,ya);g.lineTo(X1,ya);g.stroke();g.setLineDash([]);if(b>38)T('73, all-time high',X0+10,ya-18,40,GOLD,{a:'left',w:700})}
  g.restore();
  if(i>=0&&z<.5){const yy=y(cur);g.fillStyle=col;g.fillRect(X0,yy-2,X1-X0,4);g.beginPath();g.roundRect(906,yy-34,130,68,12);g.fill();T(String(Math.max(0,Math.round(cur))),971,yy+18,50,'#08101f',{f:'Mono',w:700})}
  // news line
  const nk=Object.keys(NEWS).map(Number).filter(k=>k<=i).pop();if(nk!==undefined&&b<51.4){const e=out(P(b,A[nk]+.25,.6)),d=nk===17;g.save();g.translate((1-e)*-1100,0);g.fillStyle=d?RD:nk===7||nk===21?GOLD:'#1d2a47';g.beginPath();g.roundRect(60,1365,960,180,26);g.fill();const c=d||nk===7||nk===21?INK:WHITE;T(NEWS[nk][0],540,1448,82,c,{max:880});T(NEWS[nk][1],540,1515,50,c,{w:700,max:880});g.restore()}
  if(b>=51.4){[['BUY',GR],['HOLD',GOLD],['SELL',RD]].forEach(([t,c],k)=>{const p=back(P(b,51.8+k*.4,.7));scaled(220+k*320,1470,p,()=>{g.fillStyle=c;g.beginPath();g.roundRect(-145,-80,290,160,30);g.fill();T(t,0,28,80,'#08101f')})});T('From 1 to 30: up 2,900%',540,1590-240+5,52,WHITE,{w:700,al:P(b,51.6,.6)})}
  g.restore();
  if(b<6.2){const e=inn(P(b,5.5,.7));g.save();g.globalAlpha=1-e;g.fillStyle='rgba(7,14,28,.9)';g.fillRect(0,480,W,860);T('What if Messi',540,760,128,WHITE);T('was a stock?',540,895,128,GOLD);T('Watch the crash. Then watch 2025.',540,990,52,WHITE,{w:700});
    [3,5,4,7,6,9,8,12].forEach((v,k)=>{const h=v*22*out(P(b,k*.25-1,.8)),q=205+k*96,u=k%2===0||k===7;g.fillStyle=u?GR:RD;g.fillRect(q-24,1300-h,48,h*.7)});g.restore()}
  T('Fan chart of real goals. Not a real share, not advice.',540,1600,32,TX,{w:600});if(i===17)flash(b,36,.3);
  stripe();outro(b,['Buy, hold','or sell?'],'Tell us your trade',NAVY,'up')}};})();
