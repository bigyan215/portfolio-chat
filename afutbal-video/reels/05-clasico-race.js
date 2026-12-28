// Three balls race up the all-time Clasico scoring chart; two stop at 18.
(()=>{const L=[['Di Stéfano',18,SKY,230],['Messi',26,GOLD,540],['Ronaldo',18,WHITE,850]],yb=1480,u=33;
const v=(b,i)=>{const base=18*io(P(b,7,20)),w=Math.sin(b*.9+i*2.1)*1.3*Math.sin(Math.PI*P(b,7,20));if(b<27)return clamp(base+w,0,18);if(i!==1)return 18;let n=18;for(let k=0;k<8;k++)n+=back(P(b,29+k*2,.8));return n};
REELS['05-clasico-race']={title:'King of El Clásico',hits:[[27,'flap'],...[...Array(8)].map((_,k)=>[29+k*2,k===7?'goal':'touch'])],draw(b){
  bg(NAVY);g.fillStyle='#0d2246';g.fillRect(395,560,290,yb-540);
  for(let k=0;k<=26;k+=2){const y=yb-k*u;g.strokeStyle='rgba(116,170,222,.22)';g.lineWidth=2;g.beginPath();g.moveTo(90,y);g.lineTo(1000,y);g.stroke();T(String(k),72,y+10,28,SKY,{w:700,a:'right'});}
  if(b>27){g.strokeStyle=WHITE;g.globalAlpha=P(b,27,1);g.lineWidth=5;g.setLineDash([16,12]);g.beginPath();g.moveTo(90,yb-18*u);g.lineTo(1000,yb-18*u);g.stroke();g.setLineDash([]);g.globalAlpha=1;}
  L.forEach(([n,m,c,x],i)=>{const q=v(b,i),y=yb-q*u;g.fillStyle=c;g.globalAlpha=.28;g.fillRect(x-46,y,92,yb-y);g.globalAlpha=1;g.fillRect(x-7,y,14,yb-y);
    const jump=i===1&&b>29&&b<45?Math.sin(Math.PI*((b-29)%2/1))*(((b-29)%2)<1?14:0):0;ball(x,y-jump,54,q*.7*(i%2?1:-1),c);T(n,x,yb+104,44,c,{w:700});T(String(Math.round(q)),x+(i===2?-112:112),y+16,64,c);});
  stripe();hook(b,['Barça v Madrid.','Who scored most?'],'El Clásico, all-time goals',7,{y:250,size:106});
  rise(b,8,'Neck and neck',540,300,104,WHITE,{end:26.5});rise(b,9,'Three legends, one fixture',540,400,54,SKY,{w:700,end:26.5});
  rise(b,27.2,'Two stop at 18.',540,300,110,WHITE,{end:33});rise(b,33.2,'One keeps going.',540,300,110,GOLD,{end:45.5});
  rise(b,46,'26 goals.',540,270,150,GOLD);rise(b,47.5,'His first hat-trick came at 19.',540,375,58,WHITE,{w:700,end:51.5});rise(b,51.8,'Another came at the Bernabéu.',540,375,58,WHITE,{w:700});
  outro(b,['Will anyone','reach 26?'],'Drop a name',SKY,'side');}};})();
