// Four World Cup moments on one screen. Three have to go.
(()=>{const id='26-keep-one',M=[['The Mexico goal','Qatar 2022'],['Past Gvardiol','Qatar 2022'],['The England cross','World Cup 2026'],['The Egypt equaliser','World Cup 2026']],V=[['qatar',89.2,92],['qatar',342,344.8],['england',12.1,19.2],['runs',10.6,13.75]],s0=6.5,L=7.2,E=s0+4*L,X=[26,549],Y=[430,960],w=505,h=512;
REELS[id]={title:'Keep one. Delete three.',full:1,hits:[...M.map((_,i)=>[s0+i*L,'whoosh']),[E,'thud'],...[...Array(10)].map((_,k)=>[E+3+k*1.5,'tick']),[53.5,'goal']],
layers:V.map(([c,a,e],i)=>{const r=[],l=e-a;r.push([0,s0,c,a,a+l*.6]);const p=s0+i*L;if(i)r.push([s0,p,c,a,a+.001]);r.push([p,p+L,c,a,e]);if(i<3)r.push([p+L,E,c,e-.05,e-.049]);r.push([E,E+7.2,c,a,e],[E+7.2,E+14.4,c,a,e],[E+14.4,58,c,a,a+l*.98]);return r.map(q=>[...q,{x:[.5,.5,.55,.5][i],y:.45}])}),
draw(b){bg(INK);const cur=b<s0?-1:b<E?Math.floor((b-s0)/L):4;
  const tile=(i,s=1)=>{const x=X[i%2],y=Y[i>>1];g.save();g.translate(x+w/2,y+h/2);g.scale(s,s);g.translate(-x-w/2,-y-h/2);g.beginPath();g.roundRect(x,y,w,h,26);g.clip();foot(id,b,{x,y,w,h,layer:i});
    if(cur>=0&&cur<4&&cur!==i){g.fillStyle='rgba(7,18,37,.72)';g.fillRect(x,y,w,h)}g.restore();g.save();g.translate(x+w/2,y+h/2);g.scale(s,s);if(cur===i||cur===4){g.strokeStyle=GOLD;g.lineWidth=9;g.beginPath();g.roundRect(-w/2,-h/2,w,h,26);g.stroke()}
    g.fillStyle=GOLD;g.beginPath();g.arc(-w/2+52,-h/2+52,36,0,7);g.fill();T('1234'[i],-w/2+52,-h/2+71,54,INK);g.restore()};
  [0,1,2,3].forEach(i=>i!==cur&&tile(i));if(cur>=0&&cur<4)tile(cur,1+.05*Math.sin(Math.PI*P(b,s0+cur*L,L)));
  if(b<s0){const e=inn(P(b,s0-.6,.6));g.save();g.translate(0,-e*600);T('Keep one.',540,235,124,WHITE);T('Delete three.',540,365,124,GOLD);g.restore()}
  else if(cur<4){rise(b,s0+cur*L,M[cur][0],540,265,100,WHITE,{end:s0+(cur+1)*L});rise(b,s0+cur*L+.3,M[cur][1],540,360,60,GOLD,{w:700,end:s0+(cur+1)*L})}
  else{const n=Math.max(0,10-Math.floor(Math.max(0,b-E-3)/1.5));rise(b,E,b<53.5?'Which one stays?':'Time is up.',540,260,104,WHITE);if(b<53.5)T(b<E+3?'Ten seconds':String(n||1),540,370,b<E+3?60:104,GOLD)}
  stripe();outro(b,['1, 2, 3 or 4?'],'One number, no excuses',NAVY,'blinds');}};})();
