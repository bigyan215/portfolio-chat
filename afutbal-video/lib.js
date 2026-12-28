// Shared kit for the AFutbal reels. Time is in beats: every reel is 64 beats long,
// so a track between 96 and 128 bpm gives a 30-40 second video cut to the music.
const W=1080,H=1920,NAVY='#0a1b38',INK='#071225',SKY='#74aade',GOLD='#e9b92e',WHITE='#ffffff',RED='#e0564f';
const REELS={},g=document.getElementById('c').getContext('2d');
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const P=(b,a,d)=>clamp((b-a)/d),out=x=>1-Math.pow(1-x,4),inn=x=>x*x*x,io=x=>x<.5?4*x*x*x:1-Math.pow(2-2*x,3)/2;
const back=x=>1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2);
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const mix=(a,b,t)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=h(a),B=h(b);return `rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],t))).join()})`};
const bg=c=>{g.globalAlpha=1;g.fillStyle=c;g.fillRect(0,-70,W,H+70)};
let striped=false;const stripe=()=>{striped=true};
// One frame. Scenes sit 70px low so headlines survive Instagram's profile-grid crop; the top row is stretched up to fill.
const DROP=70;function frame(id,b){const E=REELS[id].end||56.4;striped=false;g.setTransform(1,0,0,1,0,DROP);g.globalAlpha=1;REELS[id].draw(b);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
  if(!REELS[id].full||b>=E)g.drawImage(g.canvas,0,DROP+1,W,1,0,0,W,DROP+1);if(striped&&b<E+.6){g.fillStyle=SKY;g.fillRect(0,0,W,48);g.fillStyle=WHITE;g.fillRect(0,18,W,16);}
  if(b<E&&window.IMG?.emblem){g.globalAlpha=.92;g.drawImage(IMG.emblem,936,64,112,94);g.globalAlpha=1;}}
// text that shrinks to fit max
function T(s,x,y,size,color,{w=800,f='Mont',a='center',al=1,ls=0,max=940}={}){
  if(al<=0||s==='')return;g.save();g.globalAlpha*=al;g.letterSpacing=ls+'px';g.font=`${w} ${size}px ${f}`;
  const m=g.measureText(s).width;if(m>max)g.font=`${w} ${size*max/m}px ${f}`;
  g.textAlign=a;g.fillStyle=color;g.fillText(s,x,y);g.restore();}
// a line that rises out of a mask at beat `at`, and leaves at `end`
function rise(b,at,s,x,y,size,color,o={}){const p=P(b,at,.9),e=o.end?P(b,o.end-.5,.5):0;if(p<=0||e>=1)return;
  g.save();g.beginPath();g.rect(0,y-size*.98,W,size*1.28);g.clip();T(s,x,y+(1-out(p))*size*1.28-inn(e)*size*1.28,size,color,o);g.restore();}
// hook: on screen from the very first frame, so it doubles as the cover
function hook(b,lines,sub,end,{y=300,size=118,c=WHITE,sc=GOLD,x=540,a='center'}={}){const e=inn(P(b,end-.6,.6));if(e>=1)return;
  g.save();g.translate(0,-e*(y+size*lines.length+160));lines.forEach((l,i)=>T(l,x,y+i*size*1.08,size,c,{a}));
  if(sub)T(sub,x,y+lines.length*size*1.08-size*.18,52,sc,{a,w:700});g.restore();}
const pop=(b,at,amt=.25,d=.6)=>{const q=b-at;return q>=0&&q<d?1+amt*(1-q/d):1};
function scaled(x,y,s,fn){g.save();g.translate(x,y);g.scale(s,s);fn();g.restore();}
function poly(cx,cy,r,rot,n=5){g.beginPath();for(let k=0;k<n;k++){const a=rot+k*2*Math.PI/n;g.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}g.closePath();}
function ball(x,y,r,rot,col,dark=INK){g.save();g.translate(x,y);g.rotate(rot);g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=col;g.fill();g.clip();
  g.fillStyle=dark;g.strokeStyle=dark;g.lineWidth=r*.07;g.lineJoin='round';poly(0,0,r*.36,-Math.PI/2);g.fill();
  const at=(q,t)=>[q*r*Math.cos(t),q*r*Math.sin(t)];
  for(let k=0;k<5;k++){const a=-Math.PI/2+k*2*Math.PI/5,m=a+Math.PI/5;
    g.beginPath();g.moveTo(...at(.36,a));g.lineTo(...at(.68,a));g.lineTo(...at(.82,m));g.lineTo(...at(.68,a+2*Math.PI/5));g.moveTo(...at(.82,m));g.lineTo(...at(1,m));g.stroke();
    poly(r*.98*Math.cos(a),r*.98*Math.sin(a),r*.34,a+Math.PI);g.fill();}
  g.beginPath();g.arc(0,0,r*.95,0,7);g.strokeStyle=col;g.lineWidth=r*.1;g.stroke();g.restore();}
function shield(cx,cy,s){g.save();g.translate(cx,cy);g.scale(s,s);g.translate(-528,-640);
  const sh=new Path2D('M528 54Q340 178 63 231Q58 340 60 430C66 800 230 1080 528 1228C826 1080 990 800 996 430Q998 340 993 231Q716 178 528 54Z');
  g.fillStyle=INK;g.fill(sh);g.save();g.clip(sh);g.fillStyle='#5facE4';g.fill(new Path2D('M60 770C200 470 560 290 962 296C640 350 250 480 128 800Z'));g.restore();
  g.fillStyle='#fff';g.fill(new Path2D('M528 132L877 862L781 943L787 865L528 314L268 865L274 943L170 862Z'));
  g.strokeStyle='#cc9e1f';g.lineWidth=24;g.lineJoin='miter';g.stroke(sh);ball(528,598,112,0,'#cc9e1f');g.lineWidth=9;g.beginPath();g.arc(528,598,118,0,7);g.stroke();g.restore();}
// shared sign-off, beats 57-64: a dark ground floods in (the logo needs one), then logo, question, prompt, wordmark
function outro(b,q,sub,ground=NAVY,from='circle'){if(b<56.4)return;const k=out(P(b,56.4,1)),logo=window.IMG?.emblem;if(ground===SKY||ground===WHITE)ground=NAVY;
  g.globalAlpha=1;g.fillStyle=ground;if(from==='circle'){g.beginPath();g.arc(540,900,k*1300,0,7);g.fill();}
  else if(from==='up')g.fillRect(0,H*(1-k),W,H);else if(from==='side')g.fillRect(0,0,W*k,H);
  else for(let i=0;i<6;i++)g.fillRect(0,i*H/6,W*out(P(b,56.4+i*.08,.8)),H/6+1);
  const s=P(b,57,1);if(s>0){const z=Math.max(0,back(s));if(logo){scaled(540,600,z,()=>{const G=g.createRadialGradient(0,0,0,0,0,480);G.addColorStop(0,'rgba(46,84,160,.55)');G.addColorStop(1,'rgba(46,84,160,0)');g.fillStyle=G;g.fillRect(-480,-480,960,960);g.drawImage(logo,-310,-260,620,520);});}else shield(540,620,.46*z);}
  q.forEach((l,i)=>rise(b,57.4+i*.25,l,540,1030+i*112,98,WHITE));rise(b,58.2,sub,540,1030+q.length*112,54,GOLD,{w:700});
  const a=P(b,58.7,.8),y=1100+q.length*112;if(a>0){if(logo){g.globalAlpha=a;g.drawImage(IMG.wordmark,290,y,500,140);g.globalAlpha=1;}else rise(b,58.7,'AFUTBAL',540,y+90,54,SKY,{ls:6});}}
