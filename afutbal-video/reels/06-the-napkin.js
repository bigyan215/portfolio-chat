// The contract on a paper napkin, written out by hand on paper white.
(()=>{const pen='#1f3f9a';
function write(b,at,d,s,x,y,size,o={}){const p=P(b,at,d),e=o.end?P(b,o.end-.6,.6):0;if(p<=0||e>=1)return;g.save();g.globalAlpha=1-e;g.font=`${o.w||600} ${size}px Hand`;const m=Math.min(g.measureText(s).width,o.max||860),x0=x-m/2;
  g.beginPath();g.rect(x0-20,y-size,m*p+ (p<1?14:60),size*1.5);g.clip();T(s,x,y,size,o.c||pen,{f:'Hand',w:o.w||600,max:o.max||860});g.restore();
  if(p<1){const nx=x0+m*p,ny=y-size*.2+Math.sin(b*22)*size*.13;g.save();g.translate(nx,ny);g.rotate(-.62);g.fillStyle=INK;g.beginPath();g.moveTo(0,0);g.lineTo(46,-15);g.lineTo(46,15);g.fill();g.fillStyle=pen;g.fillRect(46,-19,300,38);g.fillStyle=GOLD;g.fillRect(70,-19,16,38);g.restore();}}
function napkin(cx,cy,s,r){g.save();g.translate(cx,cy);g.rotate(r);g.fillStyle='rgba(7,18,37,.16)';g.fillRect(-s/2+16,-s/2+22,s,s);g.fillStyle='#fffefa';g.fillRect(-s/2,-s/2,s,s);
  g.strokeStyle='rgba(7,18,37,.09)';g.lineWidth=3;g.strokeRect(-s/2+34,-s/2+34,s-68,s-68);g.strokeRect(-s/2+50,-s/2+50,s-100,s-100);g.fillStyle='rgba(7,18,37,.07)';for(let i=0;i<34;i++)for(const q of[-s/2+17,s/2-17]){g.beginPath();g.arc(-s/2+17+i*(s-34)/33,q,5,0,7);g.arc(q,-s/2+17+i*(s-34)/33,5,0,7);g.fill();}
  g.strokeStyle='rgba(7,18,37,.07)';g.beginPath();g.moveTo(0,-s/2);g.lineTo(0,s/2);g.moveTo(-s/2,0);g.lineTo(s/2,0);g.stroke();g.restore();}
REELS['06-the-napkin']={title:'The napkin contract',hits:[[8,'write'],[12,'write'],[18,'write'],[24,'write'],[28,'write'],[34,'flap'],[41,'goal'],[48.5,'goal']],draw(b){
  bg('#8fbbe6');for(let i=0;i<20;i++){g.fillStyle=i%2?'rgba(255,255,255,.28)':'rgba(255,255,255,0)';g.fillRect(i*108-54,0,108,H);g.fillRect(0,i*108-54,W,108);}
  const o=inn(P(b,33,1.2)),s=960;napkin(540,1010-o*1700,s,lerp(-.035,.2,o));
  hook(b,['The greatest','contract ever'],'was written on a napkin',7,{y:260,c:INK,sc:INK});
  g.save();g.translate(0,-o*1700);
  write(b,8,2.4,'Barcelona, 14 December 2000',540,760,76,{end:17});write(b,12,2,'Lionel Messi',540,960,150,{end:17});write(b,14.4,1.2,'is 13 years old',540,1090,90,{end:17});
  write(b,18,2,'No paper on the table.',540,820,88,{end:23.5});write(b,20.6,2,'So they used a napkin.',540,990,96,{end:23.5});
  write(b,24,2.6,'Carles Rexach agrees',540,780,92);write(b,26.8,2.2,'to sign the player',540,890,92);write(b,29.2,1.4,'Lionel Messi',540,1010,110);
  if(b>30.6){const p=P(b,30.6,1.8);g.strokeStyle=pen;g.lineWidth=5;g.lineCap='round';g.beginPath();for(let i=0;i<=p*120;i++)g.lineTo(330+i*3.6,1180+Math.sin(i*.42)*38*Math.cos(i*.05)+i*.12);g.stroke();}
  g.restore();
  T('Signed at a tennis club',540,330,68,INK,{w:700,al:Math.min(P(b,7.5,.6),1-P(b,17,.5))});T('His father wanted an answer',540,330,68,INK,{w:700,al:Math.min(P(b,18,.6),1-P(b,23.2,.5))});T('Director Carles Rexach wrote it',540,330,68,INK,{w:700,al:Math.min(P(b,24,.6),1-P(b,33,.5))});
  if(b>33.6){const e=P(b,48,.6);g.globalAlpha=1-e;rise(b,34.2,'In 2024 it was sold',540,620,88,INK);rise(b,34.8,'at auction for',540,730,88,INK);
    const k=out(P(b,37,4));if(b>37)scaled(540,960,pop(b,41,.12),()=>T('£'+Math.round(762400*k).toLocaleString('en-GB'),0,0,190,INK));rise(b,42,'for a paper napkin',540,1070,64,INK,{w:700});g.globalAlpha=1;
    rise(b,48.6,'What Barça got:',540,700,86,INK,{w:700});rise(b,49.6,'672 goals',540,890,190,INK);rise(b,51,'35 trophies',540,1070,150,INK);rise(b,52.6,'1 Messi',540,1230,150,pen);}
  stripe();outro(b,['Best deal in','football history?'],'Yes or no, below',WHITE,'up');}};})();
