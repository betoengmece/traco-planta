# Placa fina (elemento ACM) da bancada em L sobre apoios elasticos de MDF, so compressao.
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl
E,nu,g=50000.,.25,9.81; EM=2200.
h=10.; 
def ke(a,b,D):  # a,b meios lados; integra numerica com polinomio de 12 termos
    ex=[(0,0),(1,0),(0,1),(2,0),(1,1),(0,2),(3,0),(2,1),(1,2),(0,3),(3,1),(1,3)]
    def P(x,y,dx=0,dy=0):
        r=[]
        for p,q in ex:
            c=1.
            for k in range(dx): c*=p-k
            for k in range(dy): c*=q-k
            r.append(0. if p<dx or q<dy else c*x**(p-dx)*y**(q-dy))
        return np.array(r)
    A=[]
    for x,y in [(-a,-b),(a,-b),(a,b),(-a,b)]: A+= [P(x,y),P(x,y,0,1),P(x,y,1,0)]
    Ai=np.linalg.inv(np.array(A)); Dm=D*np.array([[1,nu,0],[nu,1,0],[0,0,(1-nu)/2]])
    K=np.zeros((12,12)); gp=np.array([-.7745966692,0,.7745966692]);gw=[5/9,8/9,5/9]
    for i in range(3):
        for j in range(3):
            x,y=gp[i]*a,gp[j]*b;B=np.array([P(x,y,2,0),P(x,y,0,2),2*P(x,y,1,1)])@Ai;K+=B.T@Dm@B*gw[i]*gw[j]*a*b
    B0=np.array([P(0,0,2,0),P(0,0,0,2),2*P(0,0,1,1)])@Ai
    return K,B0,Dm
nx,ny=285,169
def dentro(x,z):
    if x>580 and z>580: return False
    if 73<x<423 and 730<z<1180: return False
    if 1220<x<1720 and 60<z<450: return False
    return True
els=[(i,j) for i in range(nx) for j in range(ny) if dentro(i*h+5,j*h+5)]
nid=lambda i,j:i*(ny+1)+j
N=(nx+1)*(ny+1)*3
def apoios(pe_div):
    s={} # no -> rigidez
    def linha(x0,x1,z0,z1,k):
        ii=[i for i in range(nx+1) if x0-1e-6<=i*h<=x1+1e-6];jj=[j for j in range(ny+1) if z0-1e-6<=j*h<=z1+1e-6]
        for i in ii:
            for j in jj: s[nid(i,j)]=max(s.get(nid(i,j),0),k*h/ max(1,min(len(ii),len(jj))))
    kp=EM*18/700.
    for x in (630,1860,1880,2810): linha(x,x,0,550,kp)     # laterais do fundo
    # divisorias: sem pe embaixo a base cede
    linha(1070,1070,40,550,kp if pe_div else 109/225.)
    linha(2270,2270,40,550,kp)
    for z in (10,1460,1480,1660): linha(0,550,z,z,kp)      # laterais da pia
    for z in (630,1050): linha(450,550,z,z,EM*18/664.)     # montantes
    linha(620,2820,20,20,kp); linha(20,20,0,1670,kp)       # fundo em pe
    return s
def vigas(): # travessa dianteira deitada 90x18, solta da pedra
    I=90*18**3/12;return EM*I
def monta(t,pe_div):
    D=E*t**3/12/(1-nu**2);K,B0,Dm=ke(h/2,h/2,D)
    I=[];J=[];V=[]
    for i,j in els:
        d=np.array([[3*n,3*n+1,3*n+2] for n in (nid(i,j),nid(i+1,j),nid(i+1,j+1),nid(i,j+1))]).ravel()
        I.append(np.repeat(d,12));J.append(np.tile(d,12));V.append(K.ravel())
    EI=vigas();L=h;kb=EI/L**3*np.array([[12,6*L,-12,6*L],[6*L,4*L*L,-6*L,2*L*L],[-12,-6*L,12,-6*L],[6*L,2*L*L,-6*L,4*L*L]])
    for i in range(62,282):
        if 1: 
            a,b=nid(i,50),nid(i+1,50);d=np.array([3*a,3*a+2,3*b,3*b+2]);I.append(np.repeat(d,4));J.append(np.tile(d,4));V.append(kb.ravel())
    for j in range(0,167):
        a,b=nid(50,j),nid(50,j+1);d=np.array([3*a,3*a+1,3*b,3*b+1]);I.append(np.repeat(d,4));J.append(np.tile(d,4));V.append(kb.ravel())
    KK=sp.csc_matrix((np.concatenate(V),(np.concatenate(I),np.concatenate(J))),shape=(N,N))
    us=np.unique(np.concatenate(I));return KK,us,B0,Dm
def forca(t,cargas,ro=2700e-9):
    f=np.zeros(N)
    for i,j in els:
        p=ro*t*h*h*g
        for n in (nid(i,j),nid(i+1,j),nid(i+1,j+1),nid(i,j+1)): f[3*n]+=p/4
    for (x0,x1,z0,z1,kg) in cargas:
        l=[(i,j) for i,j in els if x0<i*h+5<x1 and z0<j*h+5<z1]
        for i,j in l:
            for n in (nid(i,j),nid(i+1,j),nid(i+1,j+1),nid(i,j+1)): f[3*n]+=kg*g/len(l)/4
    return f
def resolve(M,s,f,t):
    KK,us,B0,Dm=M;at=dict(s)
    for it in range(25):
        di=np.zeros(N)
        for n,k in at.items(): di[3*n]+=k
        A=(KK+sp.diags(di)).tocsc()[us][:,us];u=np.zeros(N);u[us]=sl.spsolve(A,f[us])
        novo={n:k for n,k in s.items() if u[3*n]>-1e-9}
        if novo.keys()==at.keys(): break
        at=novo
    best=(0,0,0)
    for i,j in els:
        d=np.array([[3*n,3*n+1,3*n+2] for n in (nid(i,j),nid(i+1,j),nid(i+1,j+1),nid(i,j+1))]).ravel()
        k=B0@u[d];k[2]=k[2];m=Dm@k;c=(m[0]+m[1])/2;r=np.hypot((m[0]-m[1])/2,m[2]);s1=6*max(abs(c+r),abs(c-r))/t**2
        if s1>best[0]: best=(s1,i*h+5,j*h+5)
    R={n:at[n]*u[3*n] for n in at};return best,u[0::3].max(),R,u
if __name__=='__main__':
    # verificacao: faixa bi-apoiada
    casos={'so a pedra':[], '50 kg na frente do cooktop':[(1370,1570,480,580,50)],'100 kg sentado, frente do cooktop':[(1320,1620,430,580,100)],
     '50 kg frente da cuba':[(480,580,750,950,50)],'100 kg sentado, frente da cuba':[(430,580,680,980,100)],'100 kg canto da geladeira':[(2400,2700,430,580,100)],'100 kg nas gavetas':[(720,1020,430,580,100)],'100 kg na ponta da pia':[(300,580,1540,1690,100)],
     '100 kg em pe, meio do cooktop-geladeira':[(1950,2150,250,450,100)]}
    for t in (20,25,30):
        for pe in ((False,True) if t==20 else (True,)):
            M=monta(t,pe);s=apoios(pe)
            for n,c in casos.items():
                b,w,R,u=resolve(M,s,forca(t,c),t)
                div=sum(v for k,v in R.items() if k//(ny+1)==107)/g;div2=sum(v for k,v in R.items() if k//(ny+1)==227)/g
                print(f't{t} pe_div={pe} {n:42s} tens {b[0]:5.2f} MPa em x{b[1]:.0f} z{b[2]:.0f} flecha {w:.2f} mm  divGav {div:.0f} kg divCanto {div2:.0f} total {sum(R.values())/g:.0f}')
