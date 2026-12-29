// Messi asks for the bill: a restaurant receipt prints line by line, then the whole receipt is torn off and stamped.
(()=>{const id='43-the-bill',INKR='#23262e',LH=78;
const L=[['h','TABLE 10'],['s','Rosario - Barcelona - Paris - Miami'],['-'],['i','La Liga',10,8],['i','Copa del Rey',7,11],['i','Champions League',4,14],['i','Ligue 1',2,17],['i','MLS Cup',1,19.5],['i',"Ballon d'Or",8,22],['i','Olympic gold',1,26],['i','Copa América',2,29],['-'],['r','World Cup finals lost',2,33],['g','WORLD CUP',1,40],['-'],['t','TOTAL','PRICELESS',44],['s2','Paid with: left foot',0,45.5]];
let t=4;const AT=L.map(l=>typeof l[3]==='number'?t=l[3]:t+=.5),HGT=L.length*LH+150;
const paper=(n,y0)=>{ // paper with its first line's top at y0; n = lines printed so far (fraction = being fed)
  const h=n*LH+70;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=36;g.fillStyle='#fbfaf4';g.beginPath();g.moveTo(120,y0);for(let x=120;x<960;x+=28){g.lineTo(x+14,y0-14);g.lineTo(x+28,y0)}g.lineTo(960,y0+h);g.lineTo(120,y0+h);g.fill();g.restore();
  L.forEach((l,i)=>{if(i>=n)return;const y=y0+80+i*LH,o={f:'Mono',w:600};if(l[0]==='h')T(l[1],540,y+4,76,INKR,{w:800});else if(l[0]==='s'||l[0]==='s2')T(l[1],540,y,l[0]==='s'?33:42,'#5a6070',{...o,max:780});else if(l[0]==='-'){g.strokeStyle='#9aa0ad';g.lineWidth=4;g.setLineDash([14,12]);g.beginPath();g.moveTo(160,y-16);g.lineTo(920,y-16);g.stroke();g.setLineDash([])}
    else{const c=l[0]==='r'?'#b3263a':INKR;if(l[0]==='g'){g.fillStyle=GOLD;g.fillRect(140,y-58,800,76)}T(l[1],165,y,l[0]==='t'?62:54,c,{...o,a:'left',max:560});T(l[0]==='t'?l[2]:'x'+l[2],915,y,l[0]==='t'?62:58,c,{...o,a:'right',max:420})}})};
REELS[id]={title:'The bill',full:1,hits:[...L.map((l,i)=>[AT[i],l[0]==='g'?'goal':l[0]==='-'?'touch':'write']).filter(h=>h[1]!=='write'||h[0]>7),[47,'flap'],[50,'thud']],
draw(b){bg('#7a1f2b');for(let i=0;i<14;i++)for(let j=0;j<25;j++)if((i+j)%2){g.fillStyle='rgba(255,255,255,.07)';g.fillRect(i*80,-70+j*80,80,80)}
  const S=1290,k=AT.filter(a=>b>=a).length,n=k?k-1+out(P(b,AT[k-1],.7)):0;
  if(b<47){const L0=L[k-1];if(n>0){g.save();g.beginPath();g.rect(0,-70,W,S+70);g.clip();paper(n,S-n*LH-46);g.restore()}
    const cur=b>=40&&b<44;g.fillStyle='#1c2230';g.beginPath();g.roundRect(70,S-14,940,330,36);g.fill();g.fillStyle='#0c101a';g.beginPath();g.roundRect(100,S-4,880,22,11);g.fill();g.fillStyle='#2b3446';g.beginPath();g.roundRect(130,S+60,820,170,22);g.fill();
    if(b>=7.5){const it=L.filter((l,i)=>typeof l[3]==='number'&&b>=AT[i]).pop();if(it){const s=it[0]==='t'?'Priceless.':it[0]==='s2'?'With his left foot.':it[1];scaled(540,S+172,pop(b,AT[L.indexOf(it)],.12,.35),()=>T(s,0,0,78,it[0]==='g'?GOLD:it[0]==='r'?'#ff8b8b':'#9fe3b0',{f:'Mono',w:600,max:770}))}}else T('Printing...',540,S+168,64,'#9fe3b0',{f:'Mono',w:600,al:.6+.4*Math.sin(b*5)});
    if(cur)flash(b,40,.6);
    if(b<7.6){const e=inn(P(b,6.9,.7));g.save();g.translate(0,-e*1100);T('Messi asks',540,380,150,WHITE);T('for the bill.',540,535,150,GOLD);T('20 years of football, one receipt',540,640,54,WHITE,{w:700});g.restore()}}
  else{const q=out(P(b,47,1)),z=lerp(1,.86,q);g.save();g.translate(540,700);g.rotate(-.025*q);g.scale(z,z);g.translate(-540,-HGT/2);paper(L.length,lerp(-60,0,q));g.restore();
    const p=P(b,50,.4);if(p>0){g.save();g.globalAlpha=Math.min(1,p*2);g.translate(655,515);g.rotate(-.12);const s=lerp(1.5,.5,out(p));g.scale(s,s);g.strokeStyle='#b3263a';g.lineWidth=13;g.beginPath();g.roundRect(-190,-88,380,176,22);g.stroke();T('PAID',0,40,116,'#b3263a');g.restore()}
    rise(b,51,'Main titles only, December 2026',540,1470,46,WHITE,{w:700})}
  stripe();outro(b,['What is missing','from his bill?'],'Add it below',NAVY,'up')}};})();
