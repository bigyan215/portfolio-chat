import cv2,sys,numpy as np
o=[]
for a in sys.argv[2:]:
    im=sum(float(w)*cv2.imread(f'out/3d/{n}.hdr',-1) for n,w in (p.split(':') for p in a.split('+')));x=np.maximum(im,0);x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);x=np.clip(x,0,1)**(1/2.2)*255;o.append(cv2.resize(x,(450,800)).astype('u1'))
cv2.imwrite(sys.argv[1],np.hstack(o))
