# Aereo do canto: prateleira e base em L, duas chapas de MDF de 18 ligadas por minifix (so transmite forca, sem ajuda de giro). Uso: python3 cargas_canto.py
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl
src=open(__file__.replace('cargas_canto','cargas_bancada')).read().split('nx,ny=')[0];exec(src)
E,nu=2200.,.25;h=10.;t=18
def L(ax,az,bx,bz,linhas,pontos,pinos,q,mult=1,extra=()):
    # chapa X: ax por az; chapa Y: bx por bz, encostada na borda z=az. mm. q em kg/m2
    D=E*t**3/12/(1-nu**2)*mult;K,B0,Dm=ke(h/2,h/2,D)
    n1,n2,m1,m2=[round(v/h) for v in(ax,az,bx,bz)];N1=(n1+1)*(n2+1)
    nx=lambda i,j:i*(n2+1)+j
    ny=lambda i,j:N1+i*(m2+1)+j
    els=[(nx,i,j) for i in range(n1) for j in range(n2)]+[(ny,i,j) for i in range(m1) for j in range(m2)];N=3*(N1+(m1+1)*(m2+1))
    I=[];J=[];V=[];f=np.zeros(N);dd=[]
    for no,i,j in els:
        d=np.array([[3*n,3*n+1,3*n+2] for n in(no(i,j),no(i+1,j),no(i+1,j+1),no(i,j+1))]).ravel();dd.append(d)
        I.append(np.repeat(d,12));J.append(np.tile(d,12));V.append(K.ravel());f[d[::3]]+=(q+t*mult*730e-3)*h*h*9.81e-6/4
    for p,x,z,kg in extra: f[3*(nx if p=='x' else ny)(round(x/h),round(z/h))]+=kg*9.81
    k=np.zeros(N)
    for p,x0,x1,z0,z1 in linhas:
        for i in range(round(x0/h),round(x1/h)+1):
            for j in range(round(z0/h),round(z1/h)+1): k[3*(nx if p=='x' else ny)(i,j)]=500
    pt=[3*(nx if p=='x' else ny)(round(x/h),round(z/h)) for p,x,z in pontos];k[pt]=500
    for x in pinos:
        a,b=3*nx(round(x/h),n2),3*ny(round(x/h),0);I.append([a,a,b,b]);J.append([a,b,a,b]);V.append([1000,-1000,-1000,1000])
    A=sp.csc_matrix((np.concatenate(V),(np.concatenate(I),np.concatenate(J))),shape=(N,N))+sp.diags(k)
    u=sl.spsolve(A.tocsc(),f);s=0
    for d in dd:
        m=Dm@(B0@u[d]);c=(m[0]+m[1])/2;r=np.hypot((m[0]-m[1])/2,m[2]);s=max(s,6*max(abs(c+r),abs(c-r))/t**2/mult)
    w=u[::3];i=int(w.argmax());lug=('X',*(h*v for v in divmod(i,n2+1))) if i<N1 else ('Y',*(h*v for v in divmod(i-N1,m2+1)))
    return w.max()*2,lug,s,[round(u[p]*500/9.81,1) for p in pt],[round((u[3*nx(round(x/h),n2)]-u[3*ny(round(x/h),0)])*1000/9.81,1) for x in pinos],f.sum()/9.81
AREA=.65*.28+.28*.34
PR=dict(linhas=[],pontos=[('x',640,20),('x',640,240),('x',10,30),('x',10,260),('y',10,30),('y',40,340),('y',240,340)],pinos=[60,200])
print('Prateleira: conteudo kg, cede mm (dobrado pelo tempo), onde, tensao MPa, cantoneiras kg, minifix kg, total')
for kg in (10,15,18,25,40): print(kg,*L(650,280,280,340,q=kg/AREA,**PR))
print('Sem apoio do braco (so o ramo comprido, como na conta reta)');print(18,*L(650,280,280,340,[],PR['pontos'][:4]+[('y',10,30),('y',240,30),('y',40,340),('y',240,340)],[],18/AREA))
AB=.68*.32+.32*.33
BA=dict(linhas=[('x',0,680,0,10),('x',680,680,0,320),('x',0,10,0,80),('x',0,10,270,320),('y',0,10,0,50),('y',0,320,330,330)],pontos=[],pinos=[60,160,260])
print('Base')
for m,n in ((1,'so a base'),(2,'com a chapa de moldura parafusada')):
    for kg in (21,40): r=L(680,320,320,330,q=kg/AB,mult=m,**BA);print(n,kg,*r[:3],r[4:])
print('Prateleira com 10 kg espalhados e mais 10 kg num ponto, no bico de dentro do L');print(*L(650,280,280,340,q=10/AREA,extra=[('x',280,270,10)],**PR))
