// Loads the page owner's own photos and logos into the canvas page as IMG.<name>. They live in out/photos (not in git: this repo is public).
const fs=require('fs');
module.exports=async p=>{const d=__dirname+'/out/photos/',m={};for(const [k,f] of [['team','team.jpg'],['trophy','trophy.jpg'],['emblem','emblem.png'],['wordmark','wordmark.png']])if(fs.existsSync(d+f))m[k]=`data:image/${f.endsWith('png')?'png':'jpeg'};base64,`+fs.readFileSync(d+f,'base64');
  await p.evaluate(async m=>{window.IMG={};for(const k in m){const i=new Image();i.src=m[k];await i.decode();IMG[k]=i}
    // soft, dark versions for backdrops and the slow reveal
    window.blurred={};window.soft=(k,r,dark=0)=>{const id=k+r+'/'+dark;if(blurred[id])return blurred[id];const i=IMG[k],c=document.createElement('canvas');c.width=i.width;c.height=i.height;const q=c.getContext('2d');q.filter=`blur(${r}px)`;q.drawImage(i,-r*2,-r*2,i.width+r*4,i.height+r*4);q.filter='none';if(dark){q.fillStyle=`rgba(7,18,37,${dark})`;q.fillRect(0,0,c.width,c.height)}return blurred[id]=c};
    // show image point (cx,cy) at the middle of a window, never past the photo's edge
    window.cam=(im,cx,cy,s,x,y,w,h)=>{const S=Math.max(s,w/im.width,h/im.height),sw=w/S,sh=h/S,sx=clamp(cx-sw/2,0,im.width-sw),sy=clamp(cy-sh/2,0,im.height-sh);g.drawImage(im,sx,sy,sw,sh,x,y,w,h);return (px,py)=>[x+(px-sx)*S,y+(py-sy)*S,S]};
    window.fade=(y0,y1,c0,c1)=>{const G=g.createLinearGradient(0,y0,0,y1);G.addColorStop(0,c0);G.addColorStop(1,c1);g.fillStyle=G;g.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0))};},m)};
