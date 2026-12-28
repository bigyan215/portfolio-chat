// Qatar 2022 told on a split-flap board, row by row.
(()=>{const rows=[[10,'SAUDI ARABIA','Penalty','Lost 1-2'],[64,'MEXICO','From outside the box','Won 2-0'],[35,'AUSTRALIA','Low into the corner','Won 2-1'],[73,'NETHERLANDS','Penalty','Won on penalties'],[34,'CROATIA','Penalty','Won 3-0'],[23,'FRANCE','Penalty, the final','1-0 up'],[108,'FRANCE','Extra time, the final','World champions']];
const st=6.2,s0=7,t=i=>s0+i*st,ch=' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',N=16,cw=58,rh=112,x0=(W-N*cw)/2,y0=640;
const str=r=>`${String(r[0]).padStart(3)} ${r[1]}`.padEnd(N);
function flap(x,y,c,k,col){g.fillStyle='#141d2e';g.beginPath();g.roundRect(x+3,y,cw-6,rh-16,8);g.fill();T(c,x+cw/2,y+72,66,col,{f:'Mono',w:600});
  if(k>0&&k<1){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x+3,y+(rh-16)/2*(k<.5?0:1),cw-6,(rh-16)/2);}g.fillStyle='#050a14';g.fillRect(x,y+(rh-16)/2-2,cw,4);}
REELS['04-departure-board']={title:'Qatar 2022: 7 goals',hits:rows.flatMap((_,i)=>[[t(i),'flap'],[t(i)+1.8,'goal']]),draw(b){
  bg('#070c16');stripe();g.fillStyle='#0c1422';g.fillRect(40,y0-84,W-80,rh*7+110);
  T('MIN',x0+6,y0-28,34,SKY,{a:'left',w:700});T('OPPONENT',x0+4*cw,y0-28,34,SKY,{a:'left',w:700});
  rows.forEach((r,i)=>{const s=str(r);for(let c=0;c<N;c++){const e=t(i)+.3+c*.09,q=b-e,on=b>=t(i),tgt=s[c],spin=on&&q<.0+.3;
    const cc=!on?' ':q>.3?tgt:ch[Math.floor(rnd(i*31+c*7+Math.floor(b*9))*ch.length)];flap(x0+c*cw,y0+i*rh,cc,spin?(b*4+c*.3)%1:0,c<3?GOLD:WHITE);}});
  const i=Math.floor((b-s0)/st);hook(b,['7 goals won','the World Cup'],'Messi, Qatar 2022',7,{y:260});
  if(i>=0&&i<7){const r=rows[i];rise(b,t(i)+1,`Goal ${i+1}`,540,260,130,GOLD,{end:t(i)+st});rise(b,t(i)+1.4,r[2],540,370,68,WHITE,{w:700,end:t(i)+st});rise(b,t(i)+2.4,r[3],540,470,68,SKY,{w:700,end:t(i)+st});}
  rise(b,51,'He scored in',540,250,100,WHITE);rise(b,51.4,'every knockout round.',540,360,82,GOLD);rise(b,53,'Last 16, quarter, semi, final.',540,460,54,SKY,{w:700});
  outro(b,['Which goal','was the biggest?'],'Comment the opponent',NAVY,'blinds');}};})();
