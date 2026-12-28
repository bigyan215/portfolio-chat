// Every lit window is a goal: 17 Barcelona seasons as a night skyline.
(()=>{const G=[1,8,17,16,38,47,53,73,60,41,58,41,54,45,51,31,38],s0=7,st=2.5,t=i=>s0+i*st,bw=54,x0=(W-17*bw)/2,base=1400,wh=34,tot=G.map((_,i)=>G.slice(0,i+1).reduce((a,c)=>a+c));
const lab=i=>`${2004+i}-${String(5+i).padStart(2,'0')}`;
REELS['07-skyline']={title:'672 windows',hits:G.map((v,i)=>[t(i)+.6,v===73?'goal':'tick']),draw(b){
  const gr=g.createLinearGradient(0,0,0,base);gr.addColorStop(0,'#050b18');gr.addColorStop(.7,'#132c5c');gr.addColorStop(1,'#35639a');g.fillStyle=gr;g.fillRect(0,0,W,base);
  for(let i=0;i<60;i++){g.globalAlpha=.3+.5*Math.abs(Math.sin(b*.3+i));g.fillStyle=WHITE;g.fillRect(rnd(i)*W,60+rnd(i+50)*800,4,4);}g.globalAlpha=1;
  const i=Math.min(16,Math.floor((b-s0)/st)),fin=P(b,50,1);
  const city=refl=>G.forEach((v,k)=>{const rows=Math.ceil(v/4),h=rows*wh+34+rnd(k)*26,x=x0+k*bw,grow=out(P(b,t(k)-.6,.9)),hh=h*grow,y=base-hh;if(grow<=0)return;
    g.fillStyle=k===i&&b<50?'#1b3766':INK;g.fillRect(x+1,y,bw-2,hh);if(k%4===1){g.fillRect(x+bw/2-3,y-34*grow,6,34);}if(k%5===3)g.fillRect(x+10,y-16*grow,bw-20,16);
    const lit=b<t(k)?0:Math.ceil(v*P(b,t(k)+.1,1.3));for(let w=0;w<lit;w++){const tw=b>50?Math.sin(b*2.4-k*.5):0;g.fillStyle=v===73?WHITE:GOLD;g.globalAlpha=(refl?.8:1)*(tw>.75?.35:1);g.fillRect(x+7+(w%4)*11,base-26-Math.floor(w/4)*wh,8,17);}g.globalAlpha=1;});
  // far hills, then the city, then its reflection in the harbour
  g.fillStyle='#0c2146';g.beginPath();g.moveTo(0,base);for(let x=0;x<=W;x+=30)g.lineTo(x,base-150-70*Math.sin(x*.005+1)-26*Math.sin(x*.017));g.lineTo(W,base);g.fill();
  const B=b;if(B<7)b=49;const sink=B<7?inn(P(B,5.6,1.2)):0;g.save();g.beginPath();g.rect(0,0,W,base);g.clip();g.translate(0,sink*800);city(false);g.restore();g.fillStyle='#081a38';g.fillRect(0,base,W,H-base);g.save();g.beginPath();g.rect(0,base,W,H-base);g.clip();g.translate(0,2*base);g.scale(1,-1);g.translate(0,sink*800);g.globalAlpha=.3;city(true);g.restore();b=B;
  g.fillStyle='rgba(8,26,56,.55)';for(let k=0;k<14;k++)g.fillRect(0,base+18+k*34+6*Math.sin(b*.6+k),W,10+k);
  stripe();hook(b,['Every window','is a Messi goal'],'His 17 seasons at Barcelona',7,{y:260});
  if(b>=6.9&&b<50){T(lab(i),540,250,84,WHITE,{al:Math.min(1,P(b,t(i),.2))});const run=(i?tot[i-1]:0)+Math.ceil(G[i]*P(b,t(i)+.1,1.3));scaled(540,440,pop(b,t(i)+1.4,.08),()=>T(String(run),0,0,200,GOLD));T(G[i]===73?'73 this season, his best':`+${G[i]} this season`,540,520,50,G[i]===73?WHITE:SKY,{w:700});}
  rise(b,50.3,'672 goals.',540,300,150,GOLD);rise(b,51.3,'One club.',540,430,110,WHITE);rise(b,52.5,'No man has more for one team.',540,520,50,SKY,{w:700});
  outro(b,['Which season','was peak Messi?'],'Comment the year',INK,'up');}};})();
