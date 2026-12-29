"""python3 bio/mix.py -> out/bio/mix.wav: narration, the score timed so its peak meets "Champion of the world", and light original effects."""
import json,subprocess,sys,wave,pathlib,numpy as np
OWN=sys.argv[1:]==["own"]   # "own": our own score from music/own_bio.py, written to mix-own.wav
D=pathlib.Path(__file__).parent;B=D.parent/"out/bio";SR=48000;p=json.loads(subprocess.check_output(["node",str(D/"plan.js")]));at=p["at"];N=int(p["end"]*SR);info=json.loads((B/"info.json").read_text())
def load(f):return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",str(f),"-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
def env(x,n):return np.convolve(x,np.ones(n)/n,"same")
vo=np.zeros((N,2));talk=np.zeros(N//480+1)
for l in p["L"]:
    v=load(B/"vo"/(l["id"]+".wav"));i=int(l["a"]*SR);vo[i:i+len(v)]+=v[:N-i];talk[i//480:(i+len(v))//480]=1
m=np.abs(vo[:,0])>.02;vo*=10**(-17/20)/np.sqrt(np.mean(vo[m,0]**2))
PEAK=161.0;off=int((PEAK-at["champion-0"])*SR);mu=load(B/("own.wav" if OWN else "music.mp3"));off=0 if OWN else off;x=mu[off:off+N];x=np.pad(x,((0,N-len(x)),(0,0)))
# even out the score's very wide range by about half, then set it under or beside the voice
e=env(np.array([np.sqrt(np.mean(x[i*480:(i+1)*480]**2)+1e-9) for i in range(N//480+1)]),500);lv=20*np.log10(e+1e-5);g=(-24-lv)*.7
k=np.exp(-np.linspace(-3,3,90)**2);k/=k.sum();t=np.convolve(np.pad(talk,45,"edge"),k,"same")[45:-45][:len(g)]
hold=np.zeros(len(g));c=at["champion-0"];hold[int((c+2.5)*100):int((at["miami-0"]-.3)*100)]=6;hold[int((c-.3)*100):int((c+2.5)*100)]=-6;hold=np.convolve(hold,k,"same")
G=np.interp(np.arange(N),np.arange(len(g))*480,10**((g-13*t+hold+2)/20));mus=x*G[:,None]
fx=np.zeros((N,2));rng=np.random.default_rng(10);T=lambda d:np.arange(int(SR*d))/SR;nz=lambda t:rng.normal(size=len(t));sm=lambda v,n:np.convolve(v,np.ones(n)/n,"same")
def add(s,t,a,pan=0):
    i=int(max(0,t)*SR);s=s[:N-i];fx[i:i+len(s)]+=(s*a)[:,None]*[1-max(0,pan),1+min(0,pan)]
def whoosh():t=T(.6);c=nz(t);return (sm(c,6)-sm(c,60))*np.exp(-((t-.3)/.11)**2)
def boom(f=46,d=1.2,k=4):t=T(d);return np.sin(2*np.pi*(f*t+7*(1-np.exp(-t*24))))*np.exp(-t*k)
def roar(d):t=T(d);c=nz(t);c=sm(c,14)-sm(c,110);return c*np.minimum(1,t/.35)*np.minimum(1,(d-t)/1.6)*(1+.2*np.sin(2*np.pi*.9*t))
def write(d):t=T(d);c=nz(t);return (sm(c,3)-sm(c,12))*(.5+.5*np.sin(2*np.pi*6.5*t))**2*np.minimum(1,(d-t)*8)
def thump():t=T(.2);return np.sin(2*np.pi*(140*t+3*(1-np.exp(-t*50))))*np.exp(-t*26)
for a in info["whips"]:add(whoosh(),a-.18,.10)
for a in info["flashes"]:add(boom(),a,.28)
add(boom(40,2.2,2),at["mute-2"]+2.5,.4);add(boom(36,2.5,1.6),c-.35,.4);add(roar(6),c+2.2,.30)
for a,d in((-1.4,.9),(-.3,.8),(.6,.7),(1.4,.5)):add(write(d),at["napkin-3"]+a,.10)
for i in range(3):add(thump(),at["pain-4"]-.1+i*.95,.22);add(thump(),at["pain-4"]+.14+i*.95,.13)
add(thump(),at["pain-3"]+1.0,.6);[add(thump(),at["end-1"]-.2+i/1.5,.22) for i in range(1,5)]
for i in range(4):add(boom(300,.12,40),at["qatar-2"]+.35+i*.4,.12)
y=vo+mus+fx;f=int(2*SR);y[-f:]*=np.linspace(1,0,f)[:,None]**1.3;y=np.tanh(y*1.1);y*=.8/np.abs(y).max()
with wave.open(str(B/("mix-own.wav" if OWN else "mix.wav")),"wb") as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype("<i2").tobytes())
db=lambda v:20*np.log10(np.sqrt(np.mean(v**2))+1e-9)
for l in p["L"]:
    s=slice(int(l["a"]*SR),int((l["a"]+l["d"])*SR));print(l["id"],"voice over music dB",round(db(vo[s])-db(mus[s]+fx[s]),1),end=" | ")
print("\noffset",off/SR)
