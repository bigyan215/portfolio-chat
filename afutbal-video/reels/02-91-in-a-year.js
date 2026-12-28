// 91 storeys: the camera climbs a tower of goals past the old records and out of the atmosphere.
(()=>{const F=74,TW=470,seg=[[59,'La Liga',GOLD],[13,'Champions League',SKY],[5,'Copa del Rey',WHITE],[2,'Spanish Super Cup',RED],[12,'Argentina','#9fd0f5']];
const n=b=>{const k=P(b,7,36);return Math.min(91,91*(k*k*.75+k*.25))},when=v=>{for(let b=7;b<44;b+=.05)if(n(b)>=v)return b};
const sg=i=>{let a=0;for(const s of seg){if(i<a+s[0])return [s,i-a];a+=s[0]}};
let W75,W85;const init=()=>{W75??=when(75);W85??=when(86)};init();
REELS['02-91-in-a-year']={title:'91 goals in one year',hits:[...[...Array(18)].map((_,i)=>[when((i+1)*5),'tick']),[W85,'goal'],[43,'goal']],draw(b){
  const v=n(b),z=io(P(b,45,3)),f=lerp(F,10.6,z),top=v*f,cam=lerp(Math.max(0,top-560),0,z),gy=lerp(1500,1590,z),Y=h=>gy-h+cam;
  const alt=lerp(clamp(v/91),.75,z),gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,mix('#3f78b5','#050b18',clamp(alt*1.5)));gr.addColorStop(1,mix('#a9d0f0','#0f2750',clamp(alt*1.25)));g.fillStyle=gr;g.fillRect(0,0,W,H);
  for(let i=0;i<90;i++){g.globalAlpha=clamp(alt*2-1)*(.3+.7*rnd(i+5));g.fillStyle=WHITE;const y=(rnd(i)*2400+cam*.12)%1920;g.fillRect(rnd(i+99)*W,y,4,4);}g.globalAlpha=1;
  for(let i=0;i<9;i++){const y=Y(900+i*330)+rnd(i)*100,x=rnd(i+3)*1100-60+b*4;if(y>-100&&y<2000&&z<.5){g.fillStyle=`rgba(255,255,255,${.5*(1-clamp(alt*1.6-.5))})`;g.beginPath();g.ellipse(x,y,150,36,0,0,7);g.ellipse(x+70,y-28,90,36,0,0,7);g.fill();}}
  g.fillStyle='#123a2c';g.fillRect(0,Y(0),W,H);const tw=lerp(TW,190,z),x0=lerp(90,300,z);
  for(let i=0;i<Math.ceil(v);i++){const y=Y((i+1)*f);if(y>H||y<-200)continue;const [s]=sg(i),drop=i===Math.ceil(v)-1&&v<91?(1-(v-i))*-70:0;
    g.fillStyle=s[2];g.fillRect(x0,y+drop,tw,f-Math.max(2,f*.07));if(z<.3){g.globalAlpha=1-z*3;g.fillStyle='rgba(7,18,37,.82)';for(let w=0;w<6;w++)if(rnd(i*7+w)>.3)g.fillRect(x0+28+w*72,y+drop+20,44,f-42);g.globalAlpha=1;}}
  // the marks he passed
  [[75,'Pelé, 1958'],[85,'Gerd Müller, 1972']].forEach(([m,l],i)=>{const y=Y(m*f);if(y<600&&z<.3)return;g.globalAlpha=z<.3?P(y,600,60):z;g.strokeStyle=WHITE;g.lineWidth=5;g.setLineDash([18,14]);g.beginPath();g.moveTo(z>.5?x0:60,y);g.lineTo(1020,y);g.stroke();g.setLineDash([]);
    const ty=z>.5?y+(i?-16:48):y-22;T(`${m}`,1010,ty,lerp(84,46,z),WHITE,{a:'right'});T(l,lerp(1010,930,z),z>.5?ty:y+48,lerp(40,34,z),WHITE,{a:'right',w:700,max:420});g.globalAlpha=1;});
  if(z<.2&&v>1){const [s,k]=sg(Math.min(90,Math.max(0,Math.floor(v)-1))),la=(1-z*5)*Math.min(...[75,85].map(m=>P(Math.abs(Y(m*f)-1140),110,40)));T(s[1],1010,1120,52,WHITE,{a:'right',w:700,max:400,al:la});T(`${k+1} of ${s[0]}`,1010,1190,52,GOLD,{a:'right',w:700,al:la});}
  if(b>43.4)ball(x0+tw/2,Y(91*f)-lerp(50,34,z),lerp(48,32,z),b*.4,GOLD);
  const dark=z<.5&&v<14?INK:WHITE;stripe();hook(b,['He scored 91','in one year'],'Lionel Messi, 2012',7,{c:INK,sc:INK});
  if(b>=6.8&&b<45)scaled(540,400,pop(b,43,.2),()=>T(String(Math.floor(v+.001)),0,0,290,v>85?GOLD:dark));
  if(b>=7&&b<45)T('goals in 2012',540,480,54,dark,{w:700});
  rise(b,47.2,'91 goals.',540,250,120,GOLD);rise(b,48,'69 games.',540,370,104,WHITE);rise(b,49.2,'The record still stands.',540,460,56,WHITE,{w:700});
  outro(b,['Will anyone','ever beat it?'],'Name one player',NAVY,'circle');}};})();
