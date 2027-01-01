// node build.js <id-prefix | all>  -> out/<id>.mp4   (run music/pick.py first)
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path');
const D=__dirname,O=path.join(D,'out'),FPS=+process.env.FPS||30,tracks=JSON.parse(fs.readFileSync(D+'/music/tracks.json'));
async function make(b,id){const tr=tracks[id],N=Math.floor(tr.seconds*FPS),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(id,e);process.exit(1)});
  await p.goto('file://'+D+'/reels.html');await require('./photos.js')(p);await require('./clips.js')(p);await require('./toon.js')(p);await p.addScriptTag({path:`${D}/reels/${id}.js`});
  const hits=await p.evaluate(async id=>{await Promise.all(['800 50px Mont','600 50px Int','600 50px Hand','600 50px Mono'].map(f=>document.fonts.load(f)));return REELS[id].hits},id);
  fs.writeFileSync(`${O}/${id}.hits.json`,JSON.stringify(hits));execFileSync('python3',[D+'/mix.py',id,`${O}/${id}.hits.json`,`${O}/${id}.wav`],{stdio:'inherit'});
  const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-i',`${O}/${id}.wav`,'-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','19','-preset','veryfast','-af','loudnorm=I=-14:TP=-2:LRA=11,aresample=48000,lowpass=f=16500,alimiter=limit=0.7:level=false','-ar','48000','-c:a','aac','-b:a','256k','-shortest','-metadata','comment='+tr.credit,'-movflags','+faststart',`${O}/${id}.mp4`],{stdio:['pipe','inherit','inherit']});
  const done=new Promise((ok,no)=>ff.on('close',x=>x?no(Error(id+' ffmpeg '+x)):ok()));
  for(let i=0;i<N;i+=10){const fr=await p.evaluate(async([id,i,n,k])=>{await prep(id,Array.from({length:n-i},(_,j)=>(i+j)*k));const r=[];for(let j=i;j<n;j++){frame(id,j*k);r.push(document.getElementById('c').toDataURL('image/jpeg',.94).split(',')[1])}return r},[id,i,Math.min(N,i+10),tr.bpm/60/FPS]);
    for(const f of fr)if(!ff.stdin.write(Buffer.from(f,'base64')))await new Promise(r=>ff.stdin.once('drain',r));}
  ff.stdin.end();await done;await p.close();console.log('done',id);}
(async()=>{fs.mkdirSync(O,{recursive:true});const q=Object.keys(tracks).filter(k=>process.argv[2]==='all'||process.argv.slice(2).some(a=>k.startsWith(a)));
  await Promise.all([0,1,2].map(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});while(q.length)await make(b,q.shift());await b.close();}));})().catch(e=>{console.error(e);process.exit(1)});
