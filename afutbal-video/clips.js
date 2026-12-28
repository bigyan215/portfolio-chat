// Match footage. Frames (30 per second) sit in out/clips/<name>/00000.jpg; they are not in git.
// A reel lists cuts: [from beat, to beat, clip, from second, to second, {x: focus 0-1 (or [start,end])}].
module.exports=p=>p.evaluate(()=>{const C=new Map();window.CUT=null;
  const at=(R,b)=>{const c=(R.cuts||[]).filter(c=>b>=c[0]&&b<c[1]).pop();if(!c)return null;const k=(b-c[0])/(c[1]-c[0]),f=lerp(c[3],c[4],k)*30;return {c,k,i:Math.floor(f+1e-6),r:f-Math.floor(f+1e-6)}};
  window.prep=async(id,bs)=>{const R=REELS[id];if(!R.cuts)return;const need=new Set();bs.forEach(b=>{const q=at(R,b);if(q){need.add(q.c[2]+'/'+q.i);need.add(q.c[2]+'/'+(q.i+1))}});
    for(const k of C.keys())if(!need.has(k))C.delete(k);
    await Promise.all([...need].filter(k=>!C.has(k)).map(async k=>{const [n,i]=k.split('/'),m=new Image();m.src=`out/clips/${n}/${i.padStart(5,'0')}.jpg`;try{await m.decode();C.set(k,m)}catch(e){}}))};
  const tiny=document.createElement('canvas');tiny.width=18;tiny.height=32;const tq=tiny.getContext('2d');
  // draw the current shot to fill a window; returns a function mapping a point in the shot (0-1) to the screen
  window.foot=(id,b,{x=0,y=-70,w=W,h=H,z=1}={})=>{const q=at(REELS[id],b);if(!q)return null;const a=C.get(q.c[2]+'/'+q.i),n=C.get(q.c[2]+'/'+(q.i+1));if(!a)throw Error('no frame '+q.c[2]+' '+q.i);
    const o=q.c[5]||{},fx=Array.isArray(o.x)?lerp(o.x[0],o.x[1],io(q.k)):o.x??.5,S=Math.max(w/a.width,h/a.height)*z*(o.z||1),sw=w/S,sh=h/S,sx=clamp(fx*a.width-sw/2,0,a.width-sw),sy=clamp((o.y??.5)*a.height-sh/2,0,a.height-sh);
    g.imageSmoothingQuality='high';g.drawImage(a,sx,sy,sw,sh,x,y,w,h);if(n&&q.r>.12&&(q.c[4]-q.c[3])/(q.c[1]-q.c[0])<.4){g.save();g.globalAlpha*=q.r;g.drawImage(n,sx,sy,sw,sh,x,y,w,h);g.restore();}
    return (u,v)=>[x+(u*a.width-sx)*S,y+(v*a.height-sy)*S]};
  window.backdrop=(id,b,dark=.7)=>{const q=at(REELS[id],b),a=q&&C.get(q.c[2]+'/'+q.i);bg(INK);if(!a)return;tq.drawImage(a,a.width*.25,0,a.width*.5,a.height,0,0,18,32);g.drawImage(tiny,-60,-130,W+120,H+120);g.fillStyle=`rgba(7,18,37,${dark})`;g.fillRect(0,-70,W,H)};
  window.shade=(y=960,a=.6)=>{const G=g.createLinearGradient(0,y,0,y+260);G.addColorStop(0,'rgba(5,12,26,0)');G.addColorStop(1,`rgba(5,12,26,${a})`);g.fillStyle=G;g.fillRect(0,y,W,260);g.fillStyle=`rgba(5,12,26,${a})`;g.fillRect(0,y+260,W,H)};
  window.cap=(b,a,end,big,sub,{y=1300,c=GOLD,s=112}={})=>{rise(b,a,big,540,y,s,c,{end});if(sub)rise(b,a+.4,sub,540,y+92,60,WHITE,{end,w:700})};
  window.ring=(b,a,end,x,y,r)=>{const p=io(P(b,a,.9));if(p<=0||b>=end)return;g.save();g.strokeStyle=GOLD;g.lineWidth=12;g.lineCap='round';g.beginPath();g.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*p);g.stroke();g.restore()};
  window.flash=(b,a,d=.8)=>{const f=b>=a?1-P(b,a,d):0;if(f>0){g.fillStyle=`rgba(255,255,255,${f*.9})`;g.fillRect(0,-70,W,H)}};
  // scoreboard under the stripes
  window.board=(b,l,ls,r,rs,min,p=1)=>{g.fillStyle='rgba(7,18,37,.88)';g.beginPath();g.roundRect(60,30,800,104,20);g.fill();T(l,100,101,50,WHITE,{a:'left',max:250});T(r,820,101,50,WHITE,{a:'right',max:250});scaled(460,84,p,()=>T(`${ls}-${rs}`,0,24,72,GOLD));if(min){g.fillStyle=GOLD;g.beginPath();g.roundRect(60,146,170,64,14);g.fill();T(min,145,194,44,INK)}};
});
