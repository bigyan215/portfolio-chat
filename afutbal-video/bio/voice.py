"""python3 bio/voice.py <model dir> [voice]: narration, one wav per line, plus out/bio/vo.json with durations. Kokoro (Apache 2.0)."""
import json,sys,pathlib,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
D=pathlib.Path(__file__).parent;O=D.parent/"out/bio/vo";M=sys.argv[1];V=sys.argv[2] if len(sys.argv)>2 else "bm_george"
k=Kokoro(M+"/kokoro-v1.0.onnx",M+"/voices-v1.0.bin");r=[]
for id,ls in json.loads((D/"script.json").read_text()):
    for i,l in enumerate(ls):
        a,sr=k.create(l,voice=V,speed=.98,lang="en-gb" if V[0]=="b" else "en-us")
        n=np.where(np.abs(a)>.012)[0];a=a[max(0,n[0]-600):n[-1]+2200];sf.write(O/f"{id}-{i}.wav",a,sr);r.append([id,i,l,round(len(a)/sr,3)])
json.dump(r,open(D.parent/"out/bio/vo.json","w"));print(sum(x[3] for x in r));[print(x) for x in r]
