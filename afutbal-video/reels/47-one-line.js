// 3D animation: a ball rolls up a pitch line past eight years of his life and into the net. 24 pictures a second. python3 three/roll.py first.
(()=>{const id='47-one-line',B=i=>3.5+i*6.5,F=b=>Math.min(b,56)*60/124*24/30;
const G=[['Rosario','A boy is born'],['Barcelona','He leaves home at 13'],['First game','in the league for Barcelona'],['Rome','He scores in the European final'],['91 goals','in one calendar year'],['Final lost','his third in three years'],['Maracanã','First senior title with Argentina']];
REELS[id]={title:'One line',full:1,hits:[...G.map((_,i)=>[B(i),i===5?'thud':'touch']),[50.1,'goal']],cuts:[[0,56,'roll47',0,F(56)],[56,64.2,'roll47',F(56)-.001,F(56)]],
draw(b){foot(id,b);const G2=g.createLinearGradient(0,-70,0,620);G2.addColorStop(0,'rgba(5,12,26,.82)');G2.addColorStop(1,'rgba(5,12,26,0)');g.fillStyle=G2;g.fillRect(0,-70,W,690);
  G.forEach((t,i)=>cap(b,B(i)-(i?2.3:3.2),B(i)+3.9,t[0],t[1],{y:205,s:124,c:i===5?WHITE:GOLD}));cap(b,50.1,56.3,'World champion','Lusail, 2022',{y:205,s:112});flash(b,50.1,.3);
  stripe();outro(b,['Which year','is your favourite?'],'Write it below',NAVY,'up')}};})();
