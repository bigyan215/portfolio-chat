// The sum on the board keeps growing: 1 v 1, 1 v 2, 1 v 3, 1 v 4. Real footage above, the sum below.
(()=>{const id='71-one-against',F=v=>v/30,L=[[4,16,1],[16,27,2],[27,40,3],[40,54,4]],C=['#f2c81e','#e9e9ef','#f2b81e','#14634a'];
REELS[id]={title:'One against',cuts:[[0,4,'s71y',F(0),F(48),{x:.42}],[4,16,'s71y',F(48),F(226),{x:[.45,.4]}],[16,27,'s71b',0,F(128),{x:[.55,.42]}],[27,40,'s71a',F(8),F(111),{x:[.55,.5],step:1,z:1.05}],[40,53,'s71s',0,F(196),{x:[.55,.55],z:1.05}],[53,64.5,'s71s',F(196),F(196.01),{x:.55,z:1.05}]],
hits:[[4,'flat'],[16,'thud'],[27,'thud'],[40,'thud'],[49.5,'flat']],draw(b){grad(-70,H,'#0f3a2c','#06160f');stripe();const Y=320,h=860;foot(id,b,{x:0,y:Y,w:W,h});g.fillStyle=GOLD;g.fillRect(0,Y-8,W,8);g.fillRect(0,Y+h,W,8);
 const l=L.find(l=>b>=l[0]&&b<l[1]),n=l?l[2]:0;
 if(b<4){T('How many men',500,130,88,WHITE);T('to stop him?',540,245,112,GOLD)}
 cap(b,4.1,10,'Start with one.',230,112);cap(b,10.2,15.8,'He waits. Then he goes.',230,92);cap(b,16.1,26.8,'Two? He turns between them.',230,80);cap(b,27.1,35,'Three?',230,130);cap(b,35.2,39.8,'One is on the floor.',230,104);cap(b,40.1,48.5,'OK. Four.',230,130);cap(b,49.3,54,'That did it. Just.',230,112,GOLD);
 if(n){const e=pop(b,l[0],.25,.8);scaled(540,1410,e,()=>{T('1',-250,90,300,GOLD);T('v',0,70,150,WHITE,{w:700});T(String(n),250,90,300,WHITE)});
  for(let i=0;i<4;i++){const on=i<n,x=540+(i-1.5)*130,s=i===n-1?pop(b,l[0]+.3,.4,.8):1;scaled(x,1620,s,()=>{g.globalAlpha=on?1:.18;g.fillStyle=on?C[n-1]:'#fff';g.beginPath();g.arc(0,-46,26,0,7);g.fill();g.beginPath();g.roundRect(-42,-14,84,74,[30,30,10,10]);g.fill()})}}
 if(n>1)flash(b,l[0],.45);outro(b,['How many would','you send?'],'Write the number',NAVY,'circle')}};})();
