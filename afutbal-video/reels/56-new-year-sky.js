// New Year greeting from the page: a drone light show over a stadium. The same 1,300 lights become every picture.
(()=>{const id='56-new-year-sky',N=1300,CY=590;
const SH=[[0,'2026'],[6,'ball'],[13,'shirt'],[20,'cup'],[27,'heart'],[35,'3'],[38,'2'],[41,'1'],[44,'2027'],[50.4,'logo']];
const LINES=[[6.6,12.6,'Thank you for','every game we watched.'],[13.6,19.6,'Thank you for','every comment.'],[20.6,26.6,'Thank you for','every Messi debate.'],[27.6,34.2,'Thank you for','being part of AFutbal.']];
let S=null;const spr={};
const glow=c=>{if(spr[c])return spr[c];const o=document.createElement('canvas');o.width=o.height=48;const q=o.getContext('2d'),G=q.createRadialGradient(24,24,0,24,24,24);G.addColorStop(0,'#fff');G.addColorStop(.16,c);G.addColorStop(.3,c.replace('rgb','rgba').replace(')',',.35)'));G.addColorStop(1,c.replace('rgb','rgba').replace(')',',0)'));q.fillStyle=G;q.fillRect(0,0,48,48);return spr[c]=o};
const make=k=>{const o=document.createElement('canvas');o.width=o.height=1080;const q=o.getContext('2d',{willReadFrequently:true});q.textAlign='center';
  if(k==='ball'||k==='shirt'){g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1080,1990);if(k==='ball')ball(540,540,340,.2,'#ffffff');else jersey(540,540,1.32,'arg','10');q.drawImage(g.canvas,0,0,1080,1080,0,0,1080,1080);g.restore()}
  else if(k==='cup'){const m=IMG.trophy;q.drawImage(m,210,200,650,1500,360,90,390,900)}
  else if(k==='logo')q.drawImage(IMG.emblem,120,190,840,704);
  else if(k==='heart'){q.fillStyle='#ff7a90';q.translate(540,560);q.scale(3.5,3.5);q.fill(new Path2D('M0 90C-40 55-110 20-110-35C-110-75-80-95-55-95C-30-95-10-80 0-60C10-80 30-95 55-95C80-95 110-75 110-35C110 20 40 55 0 90Z'))}
  else{const y=k.length>1;q.font=`800 ${y?360:760}px Mont`;q.fillStyle=k==='2026'?'#9cc7ff':'#ffc93c';q.fillText(k,540,y?670:810)}
  const d=q.getImageData(0,0,1080,1080).data,min=k==='cup'?92:k==='logo'?70:80;let P0=[];
  for(let st=26;st>=5;st-=.5){P0=[];for(let y=0;y<1080;y+=st)for(let x=(Math.round(y/st)%2)*st/2;x<1080;x+=st){const i=(Math.floor(y)*1080+Math.floor(x))*4,L=d[i]*.3+d[i+1]*.59+d[i+2]*.11;if(d[i+3]>140&&L>min)P0.push([x,y,d[i],d[i+1],d[i+2]])}if(P0.length>=N)break}
  const n=P0.length;P0=Array.from({length:N},(_,i)=>P0[Math.floor(i*n/N)%n]);
  return P0.map(([x,y,r,v,b])=>{const m=235/Math.max(r,v,b,1),f=c=>Math.min(255,Math.round(c*m/24)*24);return {x:x-540,y:y-540,c:`rgb(${f(r)},${f(v)},${f(b)})`}}).sort((a,b)=>(a.x+a.y*.35)-(b.x+b.y*.35))};
const burst=(b,at,x,y,r,c,s)=>{const u=b-at;if(u<0||u>3)return;const e=out(clamp(u/1.5,0,1)),a=1-clamp((u-.7)/1.9,0,1);if(a<=0)return;g.globalAlpha=a;for(let n=0;n<110;n++){const t=n*2.399+s,m=.35+.65*rnd(n+s*7),px=x+Math.cos(t)*r*m*e,py=y+Math.sin(t)*r*m*e+u*u*16;g.drawImage(glow(c),px-21,py-21,42,42)}g.globalAlpha=1};
REELS[id]={title:'New Year sky',full:1,imgs:{sky:'bday/stadium.jpg'},hits:[[4.6,'whoosh'],[11.6,'whoosh'],[18.6,'whoosh'],[25.6,'whoosh'],[35,'tick'],[38,'tick'],[41,'tick'],[44,'goal'],[50.4,'whoosh']],
draw(b){if(!S)S=Object.fromEntries(SH.map(s=>[s[1],make(s[1])]));
  bg('#050b18');cam(IMG.sky,540,960+b*1.2,1.06,0,-70,W,H);const G=g.createLinearGradient(0,-70,0,1500);G.addColorStop(0,'rgba(3,8,20,.93)');G.addColorStop(.62,'rgba(3,8,20,.8)');G.addColorStop(1,'rgba(3,8,20,.5)');g.fillStyle=G;g.fillRect(0,-70,W,H);
  g.save();g.globalCompositeOperation='lighter';
  if(b>=44){const lit=.5+.5*Math.sin(b*3);g.fillStyle=`rgba(255,190,80,${.05+.05*lit})`;g.fillRect(0,-70,W,H);const C=['rgb(255,201,60)','rgb(255,255,255)','rgb(116,170,222)','rgb(255,93,122)'];for(let k=0;k<24;k++)burst(b,44+k*.5,90+rnd(k+3)*900,60+rnd(k+31)*(b<50?330:260),230+rnd(k+8)*170,C[k%4],k)}
  let i=0;SH.forEach((s,k)=>{const lead=k>4?1:1.9;if(b>=s[0]-lead)i=k});const lead=i>4?1:1.9,p=i?clamp((b-SH[i][0]+lead)/lead,0,1):1,A=S[SH[Math.max(0,i-1)][1]],B=S[SH[i][1]],boom=SH[i][1]==='2027',yaw=Math.cos(Math.sin(b*.35)*.38);
  for(let n=0;n<N;n++){const a=A[n],z=B[n],e=io(clamp((p-rnd(n)*.25)/.75,0,1)),w=Math.sin(Math.PI*e),t=rnd(n+5)*6.28,r=(boom?430:130)*w*(.4+rnd(n+9)),x=540+lerp(a.x,z.x,e)*yaw+Math.cos(t)*r+Math.sin(b*1.3+n)*2,y=CY+lerp(a.y,z.y,e)+Math.sin(t)*r+Math.cos(b*1.1+n*2)*2,q=(SH[i][1]==='heart'?35:28)+5*Math.sin(b*2+n);g.drawImage(glow(e<.5?a.c:z.c),x-q/2,y-q/2,q,q)}
  g.restore();
  if(b<5.4){const a=1-clamp((b-4.7)/.5,0,1);g.globalAlpha=a;T('One last look',540,1130,116,WHITE);T('at this year.',540,1255,116,SKY);T('1,300 lights. Watch the sky.',540,1350,56,'#d5e2f5',{w:700});g.globalAlpha=1}
  LINES.forEach(([a,z,l1,l2])=>{rise(b,a,l1,540,1210,76,WHITE,{end:z,w:700});rise(b,a+.4,l2,540,1320,96,GOLD,{end:z})});
  if(b>=34.4&&b<44)T('Ready?',540,1290,100,WHITE,{al:clamp((b-34.4)/.5,0,1)});
  if(b>=44){rise(b,44.5,'Happy New Year!',540,1130,122,WHITE);rise(b,45.6,'May your team win.',540,1240,72,GOLD,{end:50});rise(b,46.8,'May you win too.',540,1330,72,SKY,{end:50});rise(b,51,'From all of us at AFutbal',540,1240,72,GOLD)}
  flash(b,44,.8);stripe();outro(b,['What is your','wish for 2027?'],'Write it below',NAVY,'circle')}};})();
