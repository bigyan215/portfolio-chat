// The 2022 final as a tug of war: two colours push the halfway line as the clock runs.
(()=>{const E=[[23,'Messi','Penalty',1,0],[36,'Di María','Finishes a team move',2,0],[80,'Mbappé','Penalty',2,1],[81,'Mbappé','A volley, one minute later',2,2],[108,'Messi','Over the line, just',3,2],[118,'Mbappé','Penalty, his hat-trick',3,3]],B=[10,14.5,20.5,22.5,30,35.5];
const FR='#1d2f6f',K=[[0,1],[1,1],[0,0],[1,1],[0,0],[1,1],[0,1],[1,1]],k0=41,ks=1.25,names=['Mbappé','Messi','Coman','Dybala','Tchouaméni','Paredes','Kolo Muani','Montiel'];
const min=b=>{const X=[[7,0],...B.map((x,i)=>[x,E[i][0]]),[38.5,120]];for(let i=1;i<X.length;i++)if(b<X[i][0])return lerp(X[i-1][1],X[i][1],P(b,X[i-1][0]+(i>1?1.2:0),X[i][0]-X[i-1][0]-(i>1?1.2:0)));return 120};
REELS['11-the-final']={title:'The wildest final ever',hits:[...B.map(x=>[x,'goal']),...K.map((k,i)=>[k0+i*ks,k[1]?(i===7?'goal':'touch'):'thud'])],draw(b){
  let i=-1;B.forEach((x,k)=>{if(b>=x)i=k});const lv=[1030,1160,1290,1160,1030,1160,1030];let y=lv[0];for(let k=0;k<=i;k++)y=lerp(y,lv[k+1],back(P(b,B[k],1)));if(b>48)y=lerp(y,2150,io(P(b,49.8,1.6)));
  bg(FR);const edge=x=>y+Math.sin(x*.009+b*1.2)*16+Math.sin(x*.021-b*1.7)*8;g.fillStyle=SKY;g.beginPath();g.moveTo(0,0);for(let x=0;x<=W;x+=20)g.lineTo(x,edge(x));g.lineTo(W,0);g.fill();
  g.save();g.beginPath();g.moveTo(0,0);for(let x=0;x<=W;x+=20)g.lineTo(x,edge(x));g.lineTo(W,0);g.clip();g.fillStyle='rgba(255,255,255,.9)';g.fillRect(180,0,180,H);g.fillRect(720,0,180,H);g.restore();
  g.strokeStyle=GOLD;g.lineWidth=10;g.beginPath();for(let x=0;x<=W;x+=20)g.lineTo(x,edge(x));g.stroke();
  const [sa,sf]=i<0?[0,0]:[E[i][3],E[i][4]];const card=(x,yy,w,h,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,yy,w,h,24);g.fill();};
  if(b<7.2){const e=inn(P(b,6.6,.6));g.save();g.translate(0,-e*900);card(60,170,960,370,INK);T('The wildest',540,310,122,WHITE);T('final ever',540,435,122,WHITE);T('Lusail, 18 December 2022',540,505,46,GOLD,{w:700});g.restore();}
  ball(540,edge(540),62*(b<50.5?1:Math.max(0,1-P(b,50.5,.5))),b*.5,GOLD);
  if(b>=7&&b<40){card(330,170,420,190,INK);T(`${Math.floor(min(b))}’`,540,312,140,WHITE);if(min(b)>=91)T('Extra time',540,410,40,INK,{w:700});
    scaled(540,y-150,sa&&i>=0&&E[i][1]!=='Mbappé'?pop(b,B[i],.25):1,()=>{card(-330,-120,660,170,INK);T('Argentina',-290,-12,66,SKY,{a:'left'});T(String(sa),280,8,130,WHITE,{a:'right'});});
    scaled(540,y+190,i>=0&&E[i][1]==='Mbappé'?pop(b,B[i],.25):1,()=>{card(-330,-95,660,170,INK);T('France',-290,12,66,WHITE,{a:'left'});T(String(sf),280,34,130,WHITE,{a:'right'});});
    if(i>=0){const e=b-B[i],d=(B[i+1]??40)-B[i],a=Math.min(P(e,0,.25),1-P(e,d-.3,.3));g.globalAlpha=a;card(110,450,860,200,E[i][1]==='Mbappé'?WHITE:GOLD);T(E[i][1],540,550,100,INK);T(E[i][2],540,618,46,INK,{w:700,max:780});g.globalAlpha=1;}}
  if(b>=40&&b<56.6){card(60,170,960,470,INK);const n=K.filter((_,k)=>b>=k0+k*ks).length,A=K.slice(0,n).filter(k=>k[0]&&k[1]).length,Fz=K.slice(0,n).filter(k=>!k[0]&&k[1]).length,win=b>=50.2;
    T(win?'World champions':'Penalties',540,270,win?92:76,win?GOLD:WHITE,{max:880});T('Argentina',110,390,56,SKY,{a:'left'});T('France',110,520,56,WHITE,{a:'left'});T(String(A),970,400,92,SKY,{a:'right'});T(String(Fz),970,530,92,WHITE,{a:'right'});
    K.forEach((k,j)=>{const x=500+Math.floor(j/2)*96,yy=k[0]?372:502,on=b>=k0+j*ks;g.lineWidth=6;g.strokeStyle='#3b4a66';g.beginPath();g.arc(x,yy,32,0,7);g.stroke();if(on){if(k[1])ball(x,yy,34*back(P(b,k0+j*ks,.6)),0,k[0]?GOLD:WHITE);else{g.strokeStyle=RED;g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(x-17,yy-17);g.lineTo(x+17,yy+17);g.moveTo(x+17,yy-17);g.lineTo(x-17,yy+17);g.stroke();}}});
    if(n&&!win)T(`${names[n-1]} ${K[n-1][1]?'scores':'misses'}`,540,610,48,K[n-1][1]?WHITE:RED,{w:700});if(win)T('3-3, then 4-2 on penalties',540,610,48,WHITE,{w:700});
    if(win){rise(b,51.4,'Messi: 2 goals,',540,980,110,INK);rise(b,51.8,'1 in the shootout,',540,1100,110,INK);rise(b,52.2,'1 World Cup.',540,1220,110,INK);}}
  stripe();outro(b,['Best final','of all time?'],'Yes or no, below',INK,'side');}};})();
