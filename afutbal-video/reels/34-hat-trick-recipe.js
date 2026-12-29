// A hat-trick written as a recipe card: the footage is the picture on the card, each goal ticks off a step.
(()=>{const id='34-hat-trick-recipe',K='camp19',RED2='#b3263a',PEN='#24406f';
const ST=[[6,'Curl one free kick','over the wall.',"31'",9.6],[20,'Add one chipped pass.','Finish first time.',"77'",24.6],[33,'Stir in a Suárez pass.','Shoot low.',"87'",39.6]];
REELS[id]={title:'Hat-trick recipe',full:1,hits:[...ST.map(s=>[s[4],'goal']),...ST.map(s=>[s[0],'write']),[47.5,'thud']],
cuts:[[0,6,K,36.5,36.95],[6,12,K,.2,3.3],[12,20,K,3.75,7.65],[20,26.5,K,20.2,23.35],[26.5,33,K,23.75,26.1],[33,41,K,27.4,31.35],[41,47,K,31.95,35.35],[47,59,K,35.95,38.55]],
draw(b){bg('#eef4fb');for(let i=0;i<12;i++){g.fillStyle='rgba(116,170,222,.42)';if(i%2)g.fillRect(i*90,-70,90,H);}for(let j=0;j<22;j++)if(j%2){g.fillStyle='rgba(116,170,222,.42)';g.fillRect(0,-70+j*90,W,90)}
  const H1=(s,x,y,z,c=PEN,o={})=>T(s,x,y,z,c,{f:'Hand',w:700,...o});
  g.save();g.translate(540,790);g.rotate(-.008);g.translate(-540,-790);g.shadowColor='rgba(10,27,56,.4)';g.shadowBlur=50;g.shadowOffsetY=18;g.fillStyle='#fffaf0';g.beginPath();g.roundRect(50,50,980,1500,30);g.fill();g.shadowColor='transparent';
  g.fillStyle=RED2;g.fillRect(50,268,980,7);const L=b<6;
  if(b<47){T(L?'How to cook':'Recipe: one hat-trick',L?510:470,L?165:185,L?100:78,INK,{max:L?760:740});if(L)T('a hat-trick',510,252,92,RED2)}else{T('Recipe: one hat-trick',470,185,78,INK,{max:740})}
  g.fillStyle='#fff';g.shadowColor='rgba(10,27,56,.35)';g.shadowBlur=20;g.fillRect(74,300,932,530);g.shadowColor='transparent';foot(id,b,{x:84,y:310,w:912,h:510});T('Footage: FC Barcelona',996,866,25,'#76819a',{f:'Int',w:500,a:'right'});
  if(L){H1('You will need:',110,955,72,RED2,{a:'left'});['1 free kick','1 chipped pass','1 good friend (Suárez)'].forEach((s,i)=>{const p=out(P(b,-3+i*.3,.8));g.globalAlpha=p;g.fillStyle=GOLD;g.beginPath();g.arc(135,1052+i*108,14,0,7);g.fill();H1(s,175,1075+i*108,78,PEN,{a:'left',max:820});g.globalAlpha=1});H1('Barcelona v PSV, 18 September 2018',540,1440,54,'#76819a',{max:880})}
  else if(b<47){ST.forEach((s,i)=>{const y=985+i*190,on=b>=s[0],done=b>=s[4],p=P(b,s[0],1.8);g.globalAlpha=on?1:.28;g.lineWidth=6;g.strokeStyle=done?GOLD:'#b9c2d3';g.fillStyle=done?GOLD:'#fffaf0';g.beginPath();g.arc(140,y-10,46,0,7);g.fill();g.stroke();
      if(done){g.strokeStyle=INK;g.lineWidth=11;g.lineCap='round';g.lineJoin='round';const q=P(b,s[4],.5);g.beginPath();g.moveTo(118,y-10);g.lineTo(134,y+8);if(q>.3)g.lineTo(134+30*q,y+8-42*q);g.stroke()}else T(String(i+1),140,y+10,56,PEN);
      if(on){g.save();g.beginPath();g.rect(205,y-90,790*Math.min(1,p*1.05),170);g.clip();H1(s[1],215,y-12,70,PEN,{a:'left',max:640});H1(s[2],215,y+62,70,PEN,{a:'left',max:640});g.restore()}else H1('...',215,y,70,PEN,{a:'left'});
      if(done)scaled(935,y+4,back(P(b,s[4],.6)),()=>T(s[3],0,12,64,RED2));g.globalAlpha=1})}
  else{H1('Serve at once.',540,985,100,PEN);g.save();const p=P(b,47.5,.45);if(p>0){g.globalAlpha=Math.min(1,p*2);g.translate(540,1190);g.rotate(-.07);const z=lerp(2.2,1,out(p));g.scale(z,z);g.strokeStyle=RED2;g.lineWidth=12;g.beginPath();g.roundRect(-400,-95,800,190,24);g.stroke();T('4-0. ALL DONE.',0,34,96,RED2,{max:740})}g.restore();
    const q=P(b,49.6,.8);g.globalAlpha=q;T('His 8th Champions League hat-trick',540,1385,50,INK,{w:700});T('A record that night',540,1465,62,RED2);g.globalAlpha=1}
  g.restore();ST.forEach(s=>flash(b,s[4],.5));
  stripe();outro(b,['Which goal','tastes best?'],'1, 2 or 3?',NAVY,'circle');}};})();
