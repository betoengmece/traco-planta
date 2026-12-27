import sys,json; exec(open('cargas_bancada.py').read().split("if __name__")[0])
t=int(sys.argv[1]);mont=int(sys.argv[2])
P=[(300,580,1540,1690),(430,580,680,980),(720,1020,430,580),(1320,1620,430,580),(2400,2700,430,580)]
M=monta(t,True);s=apoios(True)
if mont:
    for j in range(48,56): s[nid(147,j)]=EM*18/664.*h
K,us,B0,Dm=M
import numpy as np
out=[]
for kg in (0,100):
  for c in (P if kg else P[:1]):
    f=forca(t,[(*c,kg)] if kg else []);b,w,R,u=resolve(M,s,f,t)
    S=np.full((nx,ny),np.nan)
    for i,j in els:
        d=np.array([[3*n,3*n+1,3*n+2] for n in (nid(i,j),nid(i+1,j),nid(i+1,j+1),nid(i,j+1))]).ravel()
        m=Dm@(B0@u[d]);q=(m[0]+m[1])/2;r=np.hypot((m[0]-m[1])/2,m[2]);S[i,j]=6*max(abs(q+r),abs(q-r))/t**2
    out.append(S);print(t,mont,kg,c,round(b[0],2),b[1:],flush=True)
np.save(f's{t}_{mont}.npy',np.array(out))
