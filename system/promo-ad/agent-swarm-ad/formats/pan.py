# pan.py <fmt> <clip1 frames dir 720x1280 24fps %04d.png> <clip2 logo frames dir 1080x1920 %03d.png> <out.mp4>
# Dominic's two clips cut for one shape at 30 fps, 13 s, no sound. The crop follows him (tops read by eye, in 225x400 units), sub-pixel, so nothing jumps.
import cv2,numpy as np,subprocess,sys
from scipy.interpolate import PchipInterpolator as P
fmt,A,B,out=sys.argv[1:]
W,H={'4x5':(1080,1350),'1x1':(1080,1080),'16x9':(1920,1080)}[fmt]
K1={'16x9':([0,1.2,2.4,3.0,3.3,3.65,4.0,4.6,5],[104,105,108,106,86,52,40,33,28]),'1x1':([0,1.4,2.4,3.0,3.35,3.75,4.3,5],[80,82,92,96,80,46,34,22]),'4x5':([0,1.4,2.4,3.0,3.35,3.75,4.3,5],[74,78,90,90,76,45,35,24])}[fmt]
K2={'16x9':([0,2.1,3.1,3.7,4.3,5.8,8],[60,58,55,47,36,32,32]),'1x1':([0,2.1,3.1,3.7,4.3,5.8,8],[45,43,41,36,27,22,22]),'4x5':([0,3.1,3.7,4.3,5.8,8],[40,38,33,25,22,22])}[fmt]
y1,y2=P(*K1),P(*K2)
p=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-an','-vf','unsharp=5:5:0.5','-c:v','libx264','-preset','fast','-crf','12','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',out],stdin=subprocess.PIPE)
last=(None,None)
for i in range(390):
    t=i/30
    if t<5:f,top,u=f'{A}/{min(int(t*24+1e-6),119)+1:04d}.png',float(y1(t)),720/225
    else:f,top,u=f'{B}/{min(int((t-5)*24+1e-6),191):03d}.png',float(y2(t-5)),1080/225
    im=last[1] if f==last[0] else cv2.imread(f);last=(f,im);s=W/im.shape[1]
    p.stdin.write(cv2.warpAffine(im,np.float32([[s,0,(s-1)/2],[0,s,-top*u*s+(s-1)/2]]),(W,H),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE).tobytes())
p.stdin.close();sys.exit(p.wait())
