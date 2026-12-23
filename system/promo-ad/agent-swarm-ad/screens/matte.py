import json,sys,os,numpy as np,cv2,onnxruntime as ort,time
D='/tmp/claude-0/s/469856706621/scratchpad/imgly/package/dist/'
m='/tmp/claude-0/s/469856706621/scratchpad/imgly/medium.onnx'
if not os.path.exists(m):
    r=json.load(open(D+'resources.json'))['/models/medium'];open(m,'wb').write(b''.join(open(D+c['hash'],'rb').read() for c in sorted(r['chunks'],key=lambda c:c['offsets'][0])))
so=ort.SessionOptions();so.intra_op_num_threads=int(os.environ.get('T','4'))
s=ort.InferenceSession(m,so,providers=['CPUExecutionProvider']);inp=s.get_inputs()[0]
os.makedirs('m',exist_ok=True)
fr=[int(x) for x in sys.argv[1].split(',')] if ',' in sys.argv[1] else list(range(*map(int,sys.argv[1].split(':'))))
for i in fr:
    im=cv2.cvtColor(cv2.imread(f'f/{i:03d}.png'),cv2.COLOR_BGR2RGB)
    g=np.clip((im/255.)**0.6*255,0,255)          # lift the shadows: black clothes in a dark room
    x=cv2.resize(g.astype('f4'),(1024,1024),interpolation=cv2.INTER_AREA);x=(x-128)/256;x=x.transpose(2,0,1)[None].astype('f4')
    y=s.run(None,{inp.name:x})[0].squeeze();cv2.imwrite(f'm/{i:03d}.png',cv2.resize((np.clip(y,0,1)*255).astype('u1'),(720,1280),interpolation=cv2.INTER_CUBIC))
