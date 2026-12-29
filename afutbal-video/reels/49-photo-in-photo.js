// The "photo inside a photo" zoom: every picture hides an older one, from 2026 back to the baby, then all the way out again.
(()=>{const id='49-photo-in-photo',HH=1990;
// key, year line, caption, crop centre x,y, crop width, hiding place x,y (photo pixels), zoom
const S=[['e26b','2026','His last World Cup',2060,1280,1430,2075,1130],['beck','2025','MLS Cup, Miami',300,460,508,232,560],['kiss','2022','World champion',400,459,505,372,470],['copa21','2021','Copa América',360,552,608,330,470],['m18','2018','World Cup in Russia',360,500,548,430,760],['berlin','2015','Champion of Europe',380,502,552,440,430],['poy','2011','The best in the world',900,1186,1300,900,900],['rome','2009','Rome',368,654,720,590,330],['gold08','2008','Olympic gold',200,297,326,166,392],['m2005','2005','Number 30',440,684,755,470,560],['smile','Age 13','A new city',368,524,575,372,960],['newells','Newell\'s','Rosario',340,450,495,415,775],['orange','Before that','Him and a ball',400,528,580,535,790],['baby','The start','Born 24 June 1987',368,482,530,368,482]];
const n=S.length-1,A=2.5,L=3.45,Z=6.2,END=A+n*L;
const at=b=>{if(b<A)return 0;if(b<END){const u=(b-A)/L,k=Math.floor(u),t=u-k;return k+clamp(t-Math.sin(t*2*Math.PI)/(2*Math.PI)*.92,0,1)}if(b<50.2)return n;return n*(1-io(P(b,50.2,4.4)))};
REELS[id]={title:'Photo inside a photo',full:1,imgs:Object.fromEntries(S.map(s=>[s[0],['e26b','m18','poy','m2005'].includes(s[0])?`bio/img/${s[0]}.jpg`:`album/${s[0]}.jpg`])),hits:[...S.slice(1).map((_,i)=>[A+(i+1)*L-.6,'touch']),[END,'goal'],[50.2,'whoosh']],
draw(b){const z=at(b),k=Math.min(n,Math.floor(z+1e-6)),f=z-k;
  // where the next picture sits inside picture j, in screen units
  const spot=j=>{const s=S[j],m=IMG[s[0]],q=W/s[5],sw=s[5],sh=HH/q,sx=clamp(s[3]-sw/2,0,m.width-sw),sy=clamp(s[4]-sh/2,0,Math.max(0,m.height-sh));const w=W/Z,h=HH/Z;return [clamp((s[6]-sx)*q-w/2,60,W-w-60),clamp((s[7]-sy)*q-h/2,120,985),w,h]};
  const zs=Z**f,pic=(j,d)=>{const s=S[j];cam(IMG[s[0]],s[3],s[4],W/s[5],0,0,W,HH);if(j<n&&d){const [x,y,w,h]=spot(j);g.save();g.beginPath();g.roundRect(x,y,w,h,14);g.clip();g.translate(x,y);g.scale(1/Z,1/Z);pic(j+1,d-1);g.restore();g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=5/(j===k?zs**.8:1);g.beginPath();g.roundRect(x,y,w,h,14);g.stroke()}};
  g.save();g.translate(0,-70);if(f>0){const [x,y]=spot(k),px=x/(1-1/Z),py=y/(1-1/Z),s=Z**f;g.translate(px,py);g.scale(s,s);g.translate(-px,-py)}pic(k,3);g.restore();
  shade(1180,.72);const c=f>.55?Math.min(n,k+1):k,s=S[c];
  if(b<A){T('How far back',540,1360,116,WHITE);T('can we go?',540,1480,116,GOLD)}else if(b<50.4){const t=c?A+(c-.45)*L:A,e=c===n?1:clamp((b-t)/.3,0,1);g.globalAlpha=e;T(s[1],540,1390,150,GOLD);T(s[2],540,1480,66,WHITE,{w:700});g.globalAlpha=1}else{T('One boy.',540,1370,110,WHITE);rise(b,52.4,'39 years later.',540,1485,110,GOLD)}
  flash(b,END,.5);stripe();outro(b,['Which photo','would you frame?'],'Tell us the year',NAVY,'circle')}};})();
