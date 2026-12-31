// New Year wishes as football results on a stadium scoreboard: you against Mondays, bad luck and your old self.
(()=>{const id='57-your-2027-results',A=5,L=7.2;
const M=[['YOU','MONDAYS',5,0,'Never in doubt.','run13',285,250,553],['YOU','BAD LUCK',3,1,'You turned it round.','berlin',380,320,735],['YOU','SELF-DOUBT',1,0,'Winner in the 94th minute.','run15',215,190,407],['FAMILY','FRIENDS',4,4,'Everybody won.','nga1',690,430,1180],['YOU','OLD YOU',2,1,'After extra time.','copas',368,280,736],['YOU','2027',0,0,'Kick-off: midnight.','team',540,330,1000]],t0=i=>A+i*L;
const sched=m=>{const n=m[2]+m[3],o=[];let a=0,c=0;for(let k=0;k<n;k++){const home=m[3]===0||(m[2]===m[3]?k%2===0:m[3]===1?k!==0:true);home?a++:c++;o.push([1.2+k*(n>5?.4:n>3?.55:.8),a,c])}return o};
const X=M.map(sched);
REELS[id]={title:'Your 2027 results',full:1,imgs:{sky:'bday/stadium.jpg',nga1:'bio/img/nga1.jpg',...Object.fromEntries(['run13','berlin','run15','copas'].map(k=>[k,`album/${k}.jpg`]))},hits:[...M.slice(0,5).flatMap((_,i)=>[[t0(i),'flap'],...X[i].map(x=>[t0(i)+x[0],'touch'])]),[41,'flap'],[43,'tick'],[44,'tick'],[45,'tick'],[46,'goal']],
draw(b){bg('#050b18');cam(IMG.sky,540,960,1.05,0,-70,W,H);g.fillStyle='rgba(4,10,24,.74)';g.fillRect(0,-70,W,H);
  let i=-1;M.forEach((_,k)=>{if(b>=t0(k))i=k});const fin=b>=46,s=M[Math.max(0,i)],d=i<0?0:b-t0(i),XY=[60,190,960,620];
  // big screen
  if(!fin){g.fillStyle='#0c1220';g.beginPath();g.roundRect(XY[0]-18,XY[1]-18,XY[2]+36,XY[3]+36,18);g.fill();g.save();g.beginPath();g.rect(...XY);g.clip();const m=i<0?M[5]:s;cam(IMG[m[5]],m[6],m[7],960/m[8]*(1+.07*clamp(d/L,0,1)),...XY);
    const wipe=clamp(d/.6,0,1);if(i>=0&&wipe<1){g.fillStyle='#0c1220';for(let k=0;k<12;k++)if(wipe*12<k+1)g.fillRect(60+k*80,190,81*(1-clamp(wipe*12-k,0,1)),620)}g.globalAlpha=.13;g.fillStyle='#000';for(let y=190;y<810;y+=6)g.fillRect(60,y,960,2);g.restore()}
  // scoreboard
  const led=(t,x,y,z,c,mx)=>T(t,x,y,z,c,{f:'Mono',w:700,max:mx}),grid=(x,y,w,h)=>{g.fillStyle='rgba(6,10,20,.42)';for(let k=0;k<w;k+=8)g.fillRect(x+k,y,2,h);for(let k=0;k<h;k+=8)g.fillRect(x,y+k,w,2)};
  if(i>=0&&!fin){g.fillStyle='#0a0f1c';g.strokeStyle='#26334f';g.lineWidth=8;g.beginPath();g.roundRect(46,850,988,440,24);g.fill();g.stroke();
    let a=0,c=0,last=-9;X[i].forEach(x=>{if(d>=x[0]){a=x[1];c=x[2];last=x[0]}});const hot=d-last<.35;
    led(s[0],285,950,84,'#ffb02e',400);led(s[1],795,950,84,'#ffb02e',400);led(String(a),285,1225,300,hot?'#fff':'#ff5a3c',300);led('-',540,1200,170,'#ff5a3c',100);led(String(c),795,1225,300,hot?'#fff':'#ff5a3c',300);grid(54,858,972,424);
    const done=X[i].length?X[i][X[i].length-1][0]+.5:1.2,p=out(clamp((d-done)/.6,0,1));if(p>0){g.globalAlpha=p;if(i<5){g.fillStyle=GOLD;g.beginPath();g.roundRect(400,1318,280,64,14);g.fill();T('FULL TIME',540,1367,44,INK,{max:250})}T(s[4],540,i<5?1470:1420,82,WHITE,{max:930});g.globalAlpha=1}}
  if(i<0){const e=1-clamp((b-4.5)/.45,0,1);g.globalAlpha=e;T('Your 2027 results',540,1010,120,WHITE,{max:940});T('are already in.',540,1140,120,GOLD,{max:940});T('Wait for the last game.',540,1260,64,'#d5e2f5',{w:700});g.globalAlpha=1}
  if(fin){cam(IMG.team,540,340,1080/760*(1+.05*P(b,46,10)),0,60,W,900);fade(-70,140,'rgba(5,11,24,1)','rgba(5,11,24,0)');g.fillStyle='#050b18';g.fillRect(0,-70,W,131);fade(660,960,'rgba(5,11,24,0)','rgba(5,11,24,1)');g.fillStyle='#050b18';g.fillRect(0,959,W,961);
    for(let k=0;k<90;k++){const x=rnd(k)*1080+Math.sin(b*.9+k)*36,y=-120+((rnd(k+40)*1900+(b-46)*(120+rnd(k+7)*130))%2050);g.save();g.translate(x,y);g.rotate(b*(1+rnd(k+2)*2)+k);g.fillStyle=[GOLD,SKY,WHITE,'#ff5d7a'][k%4];g.fillRect(-11,-5*Math.abs(Math.cos(b*2+k)),22,12);g.restore()}
    rise(b,46.2,'Happy New Year!',540,1090,124,WHITE);rise(b,47.6,'The pitch is yours.',540,1220,96,GOLD);rise(b,49.4,'Go and win 2027.',540,1330,84,WHITE);rise(b,51.4,'With love from AFutbal',540,1435,58,SKY,{w:700})}
  flash(b,46,.8);stripe();outro(b,['Who do you want','to beat in 2027?'],'Give us the score',NAVY,'up')}};})();
