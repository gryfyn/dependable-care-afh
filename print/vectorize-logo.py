# Rebuilds public/assets/logo-mark.svg from the glowing source logo.png.
# Needs intermediate label maps from the session that created it; kept for reference.

import cv2, numpy as np, json, sys
S=sys.argv[1]
final=np.load(S+'/final_labels2.npy'); cols={int(k):tuple(v) for k,v in json.load(open(S+'/final_cols2.json')).items()}
H,W=final.shape
yy,xx=np.mgrid[0:H,0:W]
def nearest_fill(mask, exclude=()):
    src=np.isin(final,[0,*exclude])
    d,l=cv2.distanceTransformWithLabels(src.astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    ys,xs=np.nonzero(~src); idm=np.zeros(l.max()+1,np.int32); idm[l[ys,xs]]=final[ys,xs]
    final[mask]=idm[l][mask]
# 1. slivers: fill small gaps, drop spurious hairline regions 15/17
sil=(final>0).astype(np.uint8)
closed=cv2.morphologyEx(sil,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
nearest_fill((closed>0)&(final==0))
for k in (15,17):
    nearest_fill(final==k, exclude=(15,17)); cols.pop(k,None)
# 2. exact pill outline
X0,X1,TOP,BOT=410,621.5,83,914; r=(X1-X0)/2; cx=(X0+X1)/2
pill=(xx>=X0)&(xx<=X1)&(yy>=TOP+r)&(yy<=BOT-r)
pill|=((xx-cx)**2+(yy-(TOP+r))**2<=r*r)|((xx-cx)**2+(yy-(BOT-r))**2<=r*r)
wavezone=(yy>330)&(yy<640); colband=(xx>=X0-10)&(xx<=X1+10)
final[colband&~pill&~wavezone]=0
nearest_fill(pill&(final==0))
# 3. regularize lime/teal boundaries inside the bar
def smooth(v,a=21,b=11):
    v=np.array(v,float); med=np.array([np.median(v[max(0,i-a//2):i+a//2+1]) for i in range(len(v))])
    return np.array([med[max(0,i-b//2):i+b//2+1].mean() for i in range(len(v))])
def rebuild(y0,y1,left,right):
    rows=[];bx=[]
    for y in range(y0,y1):
        inrow=np.nonzero(pill[y]&np.isin(final[y],[left,right]))[0]
        R=np.nonzero(pill[y]&(final[y]==right))[0]; L=np.nonzero(pill[y]&(final[y]==left))[0]
        if len(R) and len(L): rows.append(y); bx.append(R.min())
    b=smooth(bx)
    for y,x in zip(rows,b):
        seg=pill[y]&np.isin(final[y],[left,right])
        final[y,seg&(xx[y]<x)]=left; final[y,seg&(xx[y]>=x)]=right
    return rows
rebuild(TOP,370,1,2)      # top: lime left, teal right
rebuild(595,BOT,8,9)      # bottom: teal left, lime right
# 4. despeckle
labels=sorted(cols)
stack=np.stack([cv2.blur((final==k).astype(np.float32),(7,7)) for k in labels]+[cv2.blur((final==0).astype(np.float32),(7,7))])
maj=np.array(labels+[0])[stack.argmax(0)]
final=np.where(final>0,np.where(maj>0,maj,final),0)
final[colband&~pill&~wavezone]=0
# 5. vectorize
paths=[]
for k in sorted(cols,key=lambda k:-(final==k).sum()):
    m=(final==k).astype(np.float32)
    if m.sum()<150: continue
    m=cv2.GaussianBlur(cv2.resize(m,(W*4,H*4),interpolation=cv2.INTER_LINEAR),(0,0),5.0)
    cnts,_=cv2.findContours((m>0.5).astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
    d=[]
    for c in cnts:
        if cv2.contourArea(c)<1500: continue
        p=c[:,0,:].astype(float); w=6
        sm=sum(np.roll(p,i,0) for i in range(-w,w+1))/(2*w+1)
        ap=cv2.approxPolyDP(sm.astype(np.float32).reshape(-1,1,2),1.0,True)[:,0,:]/4
        d.append("M"+" L".join(f"{x:.1f} {y:.1f}" for x,y in ap)+"Z")
    if d:
        c='#%02x%02x%02x'%cols[k]
        paths.append(f'<path fill="{c}" stroke="{c}" stroke-width="0.9" stroke-linejoin="round" fill-rule="evenodd" d="{" ".join(d)}"/>')
ys,xs=np.nonzero(final>0); pad=6
x0,y0,x1,y1=xs.min()-pad,ys.min()-pad,xs.max()+pad,ys.max()+pad
w,h=x1-x0,y1-y0; s=max(w,h); x0-=(s-w)/2; y0-=(s-h)/2
open('logo-mark.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.0f} {y0:.0f} {s:.0f} {s:.0f}">'+"".join(paths)+'</svg>')
print(len(paths),'paths')
