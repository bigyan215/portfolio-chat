// node render.js            -> out/<name>.mp4
// node render.js --stills   -> out/still-*.png at a few times, for checking
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const dir=__dirname,out=path.join(dir,'out'),name='afutbal-messi-21-goals';
const reel=JSON.parse(fs.readFileSync(path.join(dir,'reel.json')));
(async()=>{
  fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch(),open=async()=>{
    const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{throw e});
    await p.goto('file://'+path.join(dir,'reel.html'));
    await p.evaluate(async d=>{await Promise.all(['800 50px Mont','600 50px Int'].map(f=>document.fonts.load(f)));init(d)},reel);return p;};
  const grab=async(p,t,type)=>Buffer.from((await p.evaluate(([t,type])=>{draw(t);return c.toDataURL(type,.96)},[t,type])).split(',')[1],'base64');
  if(process.argv.includes('--stills')){const p=await open();
    for(const t of [0,1.5,4.6,6.8,9.8,12.3,14.2,16.1,17.5,18.7,20.9,22.5,25.5,29])fs.writeFileSync(path.join(out,`still-${t.toFixed(1).padStart(4,'0')}.png`),await grab(p,t,'image/png'));
    return b.close();}
  const wav=path.join(out,'audio.wav');execFileSync('python3',[path.join(dir,'audio.py'),wav],{stdio:'inherit'});
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',reel.fps,'-i','-','-i',wav,
    '-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
    '-c:v','libx264','-crf','17','-preset','medium','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',path.join(out,name+'.mp4')],{stdio:['pipe','inherit','inherit']});
  const done=new Promise((ok,no)=>ff.on('close',x=>x?no(Error('ffmpeg '+x)):ok()));
  const N=reel.fps*reel.duration,pages=await Promise.all([1,2,3,4].map(open));
  for(let i=0;i<N;i+=4)for(const f of await Promise.all(pages.map((p,k)=>i+k<N?grab(p,(i+k)/reel.fps,'image/jpeg'):null)))
    if(f&&!ff.stdin.write(f))await new Promise(r=>ff.stdin.once('drain',r));
  ff.stdin.end();await done;await b.close();console.log('wrote',path.join(out,name+'.mp4'));
})().catch(e=>{console.error(e);process.exit(1)});
