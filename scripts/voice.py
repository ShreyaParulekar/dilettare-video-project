import json,soundfile as sf,sys,numpy as np
from kokoro_onnx import Kokoro
S=sys.argv[1]; k=Kokoro(S+'/tts/kokoro-v1.0.onnx',S+'/tts/voices-v1.0.bin')
n=json.load(open('narr.json'))
tot=0
for i,t in enumerate(n):
    t=t.replace('Dilettare','Dilettáre').replace('Uncage','Un-cage').replace('Supabase','Soopa-base').replace('PostgreSQL','Postgres Q L').replace('Kaapi','Kaapee')
    a,r=k.create(t,voice='af_heart',speed=1.0,lang='en-us'); sf.write(f'n{i+1:02d}.wav',a,r); d=len(a)/r; tot+=d; print(i+1,round(d,1))
print(tot)
for v in ['af_heart','hf_alpha']:
    a,r=k.create("Dilettáre is a small Instagram tiramisu bakery. This is how I redesigned its website.",voice=v,speed=1.0,lang='en-us'); sf.write(f'sample-{v}.wav',a,r)
