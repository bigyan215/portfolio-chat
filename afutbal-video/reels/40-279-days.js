// One tackle, a day counter, and the same two men again: Madrid in March, the World Cup semi-final in December.
(()=>{const id='40-279-days',M='modric',Q='qatar',V=[0,430,1080,582];
REELS[id]={title:'279 days',full:1,hits:[[3.6,'thud'],[8,'whoosh'],[16,'thud'],[26,'whoosh'],[32,'goal'],[37,'goal'],[42,'whoosh'],[48,'touch'],[50.5,'goal']],
cuts:[[0,8,M,8,10.6],[8,14,M,0,3.2],[14,18,M,3.3,4.95],[18,26,M,5.85,7.75],[26,32,M,7.75,7.76],[32,35,Q,322.05,322.8],[35,37,Q,323.95,324.95],[37,39,Q,325.05,325.92],[39,42,Q,331.55,332.9],[42,44,Q,341.62,342.44],[44,47.5,Q,342.55,344.38],[47.5,50.5,Q,345.55,347.15],[50.5,53,Q,347.25,348.2],[53,59,Q,476,479]],
draw(b){
  if(b<26){foot(id,b,{z:b<8?1+.05*P(b,0,8):1.0001});shade(b<8?1000:1040,.7);
    if(b<8){const e=inn(P(b,7.4,.6));g.save();g.translate(0,e*700);T('Remember',540,1240,130,WHITE);T('this tackle?',540,1375,150,GOLD);T('Modrić on Messi, 9 March 2022',540,1465,54,WHITE,{w:700});g.restore()}
    cap(b,8.3,14,'Messi breaks','Real Madrid v PSG, Champions League');cap(b,15.6,18.2,'Not today','Ball, man, everything');
    cap(b,18.6,26,'PSG are out','Madrid win 3-1 that night, 3-2 overall');flash(b,8,.4)}
  else if(b<32){foot(id,b,{z:1+.12*P(b,26,6)});g.fillStyle='rgba(5,12,26,.74)';g.fillRect(0,-70,W,H);
    const k=io(P(b,26.4,4.8)),n=Math.round(279*k),d=new Date(Date.UTC(2022,2,9+n));
    T(d.toLocaleDateString('en-GB',{day:'numeric',month:'long',timeZone:'UTC'}),540,560,84,SKY,{w:700});scaled(540,900,pop(b,31.2,.16,.6),()=>T(String(n),0,0,400,GOLD));T('days later',540,1060,100,WHITE);
    g.fillStyle='rgba(255,255,255,.18)';g.fillRect(140,1180,800,14);g.fillStyle=GOLD;g.fillRect(140,1180,800*k,14);ball(140+800*k,1187,34,k*22,WHITE)}
  else{backdrop(id,b,.66);foot(id,b,{x:V[0],y:V[1],w:V[2],h:V[3],z:1.06});g.fillStyle=SKY;g.fillRect(0,V[1]-8,W,8);g.fillRect(0,V[1]+V[3],W,8);
    const end=b>=53;if(!end){const s=b<37?0:b<42?1:b<50.5?2:3;board(b,'Argentina',s,'Croatia',0,b<35?'':b<42?"34'":"69'",pop(b,s===1?37:s===3?50.5:-9,.3,.6));T('World Cup semi-final, Qatar',540,330,58,WHITE,{w:700})}
    const c=(a,e,x,y,o)=>cap(b,a,e,x,y,{y:1210,...o});
    c(32.3,35,'Same two men','13 December 2022',{s:120});c(35.2,42,'Penalty. Goal.','Messi, top corner',{s:120});c(42.3,50.5,'Then he turns Gvardiol','and gives Álvarez the third',{s:92});c(50.8,53,'In the final','Argentina 3-0 Croatia',{s:120});
    if(end){rise(b,53,'2022',540,330,170,GOLD);rise(b,53.4,'Modrić: Champions League',540,1180,72,WHITE);rise(b,54,'Messi: World Cup',540,1300,96,GOLD)}
    flash(b,32,.6);flash(b,37,.4);flash(b,50.5,.4)}
  stripe();outro(b,['Who had the','better 2022?'],'Modrić or Messi?',NAVY,'side')}};})();
