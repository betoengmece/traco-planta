// Cozinha completa da Casa Adalberto: balcões do serviço 24891055 + aéreos com moldura (tamponamento).
// Medidas em cm no ambiente (x = parede do fundo, z = laterais, y = altura) e em mm nas peças.
// Os aéreos são projeto nosso, com as regras de furação lidas nos balcões do Corte Cloud.
import {modelo as balcoes} from './raiox12.mjs?v=3';
const E=1.8,F6=.6,D=32,DC=45,X=[1,0,0],Y=[0,1,0],Z=[0,0,1],neg=v=>v.map(n=>-n||0);
export const PADRAO={y0:145,H:70,t:18,cor:'frape',teto:250,gel:180};
export const CAMPOS={y0:['Do chão até os aéreos',130,165],H:['Altura dos aéreos',60,85],teto:['Altura do teto',215,340],gel:['Altura da geladeira',140,200]};
const r1=v=>Math.round(v*10+1e-7)/10;
export const num=v=>String(r1(v)).replace('.',',');

// Lugar de cada parede: u = largura, y = altura, w = distância da parede. frente = para onde o móvel olha.
const fundo=(x0,y0=0)=>({b:(u,y,w,a,h,c)=>[x0+u,y0+y,w,a,h,c],eixo:{u:'x',y:'y',w:'z'},frente:Z,esp:false});
const esq=(z0,y0=0)=>({b:(u,y,w,a,h,c)=>[w,y0+y,z0+u,c,h,a],eixo:{u:'z',y:'y',w:'x'},frente:X,esp:true});
const dir=(z0,y0=0)=>({b:(u,y,w,a,h,c)=>[285-w-c,y0+y,z0+u,c,h,a],eixo:{u:'z',y:'y',w:'x'},frente:neg(X),esp:false});

export function cozinha(cfg={}){
 const c={...PADRAO,...cfg},{y0,H}=c,t=c.t/10,y1=y0+H,pecas=[],ferr=[],mods=[],Df=D+2,Dc=DC+2,R=39,avisos=[];
 // ---- balcões, como já orçados
 const b=balcoes(),lado={'Pia':X,'Porta-pano':X,'Temperos':neg(X)};
 const info={'Gavetas e cooktop':[125,70,55],'Pia':[90,70,55],'Porta-pano':[15,70,55],'Canto':[96.5,70,55],'Temperos':[20,70,55],'Réguas':[7,70,1.8]};
 for(const [n,m] of Object.entries(info))mods.push({nome:n==='Canto'?'Canto do balcão':n==='Réguas'?'Réguas do balcão':n,chave:n,grupo:'balcao',med:m,frente:lado[n]||Z});
 for(const p of b.pecas)pecas.push({...p,grupo:'balcao',esp:18,...(p.nome==='Régua 1'?{frente:X}:p.nome==='Vista do fechamento'?{frente:neg(X)}:{})});
 for(const f of b.ferr)ferr.push({...f,grupo:'balcao'});
 // ---- aéreos
 function movel(nome,loc,W,h,d=D){
  mods.push({nome,chave:nome,grupo:'aereo',med:[W,h,d],frente:loc.frente});const I=W-2*E;
  const p=(n,C,L,u,y,w,a,hh,cc,mat='caixa',esp=18)=>pecas.push({mod:nome,grupo:'aereo',nome:n,C:r1(C),L:r1(L),esp,box:loc.b(u,y,w,a,hh,cc),mat,manual:false});
  const cx=(tipo,u,y,w,a,hh,cc)=>ferr.push({mod:nome,grupo:'aereo',tipo,box:loc.b(u,y,w,a,hh,cc)});
  const cil=(tipo,dd,comp,e,u,y,w)=>ferr.push({mod:nome,grupo:'aereo',tipo,d:dd,comp,eixo:loc.eixo[e],c:loc.b(u,y,w,0,0,0).slice(0,3)});
  const junta=(k,f,s,y,w)=>k==='S'?cil('parafuso',.4,3.5,'u',f+s*1.75,y,w):cil('cavilha',.8,3,'u',f+s*(E+.4),y,w);
  const [n1,n2]=loc.esp?['esquerda','direita']:['direita','esquerda'],A=d-2.45;
  p('Base',I*10,d*10,E,0,0,I,E,d);p('Lateral '+n1,h*10,d*10,0,0,0,E,h,d);p('Tampo',I*10,d*10,E,h-E,0,I,E,d);
  p('Travessa de fixação',I*10,100,E,h-E-10,0,I,10,E);
  p('Fundo',(h-2.1)*10,(I+1.5)*10,E-.75,1.05,1.85,I+1.5,h-2.1,F6,'fundo',6);
  p('Lateral '+n2,h*10,d*10,W-E,0,0,E,h,d);
  for(const [f,s] of [[0,1],[W,-1]]){
   for(const y of [E/2,h-E/2])for(const [w,k] of [[3.7,'S'],[5.7,'K'],[A/2+1,'K'],[A-5.7,'K'],[A-3.7,'S']])junta(k,f,s,y,d-w);
   for(const [e,k] of [[2.2,'K'],[7.8,'S']])junta(k,f,s,h-E-e,E/2);
  }
  // fixação na parede: bucha 8 e parafuso 5×60, a até 8 cm de cada ponta e no meio dos largos
  for(const u of W>70?[8,W/2,W-8]:W>25?[8,W-8]:[W/2])cil('parede',.5,6,'w',u,h-E-5,-1.2);
  return {W,h,d,I,nome,loc,p,cx,cil,
   porta(n,larg,u,ladoA){const C=h*10-41,y=h-.3-C/10;
    p('Porta '+n,C,larg*10,u,y,d+.2,larg,C/10,E,'frente');cx('puxador',u,y-3.4,d+.2,larg,3.4,E);
    const q=C>=350?10:6;for(const v of [y+q,h-.3-q])cil('dobradica',3.5,1.25,'w',ladoA?u+2.15:u+larg-2.15,v,d+.2+.625)},
   prateleira(y=h/2,recuo=1){const L=I,P=A-.6-recuo;p('Prateleira',L*10,P*10,E,y,2.65,L,E,P);
    for(const u of [E,W-E-1.5])for(const w of [6,A-3])cx('cantoneira',u,y-1.5,w,1.5,1.5,1.2)}};
 }
 const nome2=l=>l.esp?['esquerda','direita']:['direita','esquerda'];
 const duas=m=>{const w=m.W/2-.45,[a,z]=nome2(m.loc);m.porta(a,w,.3,true);m.porta(z,w,m.W/2+.15,false)};
 // peça solta: moldura e réguas. para = lado dos armários (face escondida).
 const solta=(mod,n,C,L,box,mat,para,frente)=>{pecas.push({mod,grupo:'moldura',nome:n,C:r1(C*10),L:r1(L*10),esp:18,box,mat,para,frente,manual:false})};
 const grupoM=(nome,frente,med)=>mods.push({nome,chave:nome,grupo:'moldura',med,frente});
 // chapa da moldura; em 36 mm entram as réguas de engrosso (ou outra chapa inteira, onde os dois lados aparecem)
 function chapa(mod,n,loc,[u,y,w,a,h,cc],eixo,fora,dupla){
  const comp=eixo==='y'?a:h,cx=(du,dy,dw,aa,hh,c2)=>loc.b(u+du,y+dy,w+dw,aa,hh,c2),para=eixo==='y'?[0,-fora,0]:loc.esp||loc.eixo.u==='z'?[0,0,-fora]:[-fora,0,0];
  const poe=(nn,off,larg,dw)=>solta(mod,nn,comp,larg,eixo==='y'?cx(0,off,dw,a,E,larg):cx(off,0,dw,E,h,larg),'moldura',para,loc.frente);
  if(t<2){poe(n,0,cc,0);return}
  poe(n,fora>0?E:0,cc,0);const o=fora>0?0:E;
  if(dupla)poe(n+' · 2ª chapa',o,cc,0);else{poe(n+' · engrosso da frente',o,7,cc-7);poe(n+' · engrosso de trás',o,7,0)}
 }
 // 1. fundo: canto cego + 1 porta, até o depurador
 const n=(107-t-R)/2,A=[];
 {const m=movel('Aéreo do canto',fundo(0,y0),R+n,H);m.p('Batente',(H-2*E)*10,60,36,E,D-E,6,H-2*E,E);m.prateleira(H/2,1.6);m.porta('direita',n-.3,R+.15,false);A.push(m)}
 {const m=movel('Aéreo das gavetas',fundo(R+n,y0),n,H);m.prateleira();m.porta('direita',n-.3,.15,false);A.push(m)}
 const HC=H-26,yc=y1-HC;
 {const m=movel('Aéreo do depurador',fundo(107,yc),80,HC);duas(m);A.push(m)}
 // 2. coluna do micro-ondas, mais funda, com nicho de moldura
 const WC=64,Wi=WC-2*t,HN=36,HK=H-HN;
 {const m=movel('Coluna do micro-ondas',fundo(187+t,y0+HN),Wi,HK,DC);duas(m);A.push(m)}
 // 3. ponta direita do fundo, com 3 cm de régua na parede para a porta abrir
 {const m=movel('Aéreo da ponta',fundo(251,y0),31,H);m.prateleira();m.porta('esquerda',30.4,.3,false);A.push(m)}
 // 4. parede da pia
 const L=(167-t-R)/2;
 for(const i of [0,1]){const m=movel('Aéreo da pia '+(i+1),esq(R+i*L,y0),L,H);m.prateleira();duas(m);A.push(m)}
 // 5. em cima da geladeira
 const HG=25,yg=y1-HG;
 {const m=movel('Aéreo da geladeira',dir(83+t,yg),82-2*t,HG,DC);duas(m);A.push(m)}
 // ---- réguas de canto e de parede
 grupoM('Réguas dos aéreos',Z,[6.8,H,1.8]);
 const rg='Réguas dos aéreos',f0=fundo(0,y0),e0=esq(0,y0);
 solta(rg,'Régua do canto, no fundo',H,6.8,f0.b(D+.2,0,D+.2,6.8,H,E),'frente',neg(Z),Z);
 solta(rg,'Régua do canto, na pia',H,5,e0.b(Df,0,D+.2,5,H,E),'frente',neg(X),X);
 solta(rg,'Apoio da régua da pia',H,6,e0.b(R-E,0,D-6,E,H,6),'caixa',Z,X);
 solta(rg,'Régua da parede',H,3,f0.b(282,0,D+.2,3,H,E),'frente',neg(Z),Z);
 solta(rg,'Apoio da régua da parede',H,6,f0.b(282,0,D-6,E,H,6),'caixa',neg(X),Z);
 // ---- moldura
 const mf='Moldura do fundo',mp='Moldura da pia',mc='Moldura da coluna',mg='Moldura da geladeira';
 grupoM(mf,Z,[285,H+2*t,Df]);grupoM(mp,X,[167-Df,H+2*t,Df]);grupoM(mc,Z,[WC,H+2*t,Dc]);grupoM(mg,neg(X),[82,HG+2*t,Dc]);
 const F=fundo(0),P=esq(0),G=dir(0);
 chapa(mf,'Chapa de cima',F,[0,y1,0,187,t,Df],'y',1);
 chapa(mf,'Chapa de baixo',F,[0,y0-t,0,107-t,t,Df],'y',-1);
 chapa(mf,'Lateral do depurador',F,[107-t,y0-t,0,t,H+t,Df],'u',1,true);
 chapa(mf,'Chapa em cima do depurador',F,[107,yc-t,0,80,t,Df],'y',-1);
 chapa(mf,'Chapa de cima da ponta',F,[251,y1,0,34,t,Df],'y',1);
 chapa(mf,'Chapa de baixo da ponta',F,[251,y0-t,0,34,t,Df],'y',-1);
 chapa(mc,'Lateral da coluna, lado do depurador',F,[187,y0-t,0,t,H+2*t,Dc],'u',-1,true);
 chapa(mc,'Lateral da coluna, lado da ponta',F,[251-t,y0-t,0,t,H+2*t,Dc],'u',1,true);
 chapa(mc,'Chapa de cima da coluna',F,[187+t,y1,0,Wi,t,Dc],'y',1);
 chapa(mc,'Piso do nicho',F,[187+t,y0-t,0,Wi,t,Dc],'y',-1,true);
 solta(mc,'Travessa do nicho',Wi,10,F.b(187+t,y0,0,Wi,10,E),'moldura',Z,Z);
 chapa(mp,'Chapa de cima',P,[Df,y1,0,167-t-Df,t,Df],'y',1);
 chapa(mp,'Chapa de baixo',P,[Df,y0-t,0,167-t-Df,t,Df],'y',-1);
 chapa(mp,'Lateral da porta',P,[167-t,y0-t,0,t,H+2*t,Df],'u',1);
 chapa(mg,'Lateral do lado do canto',G,[83,yg-t,0,t,HG+2*t,Dc],'u',-1);
 chapa(mg,'Lateral do lado da porta',G,[165-t,yg-t,0,t,HG+2*t,Dc],'u',1);
 chapa(mg,'Chapa de cima',G,[83+t,y1,0,82-2*t,t,Dc],'y',1);
 chapa(mg,'Chapa de baixo',G,[83+t,yg-t,0,82-2*t,t,Dc],'y',-1);
 // parafusos da moldura: por dentro da caixa, 4,0×30
 const pm=(mod,eixo,p)=>ferr.push({mod,grupo:'moldura',tipo:'moldura',d:.4,comp:3,eixo,c:p});
 for(const m of A){
  const fim=m.W,us=fim>70?[9,fim/2,fim-9]:[7,fim-7],mol=m.nome.includes('pia')?mp:m.nome.startsWith('Coluna')?mc:m.nome.includes('geladeira')?mg:mf;
  for(const w of [4.5,m.d-5])for(const u of us){
   pm(mol,'y',m.loc.b(u,m.h-.3,w,0,0,0).slice(0,3));if(!m.nome.startsWith('Coluna'))pm(mol,'y',m.loc.b(u,.3,w,0,0,0).slice(0,3))}
 }
 const lateral=(mod,m,ladoB)=>{for(const w of [4.5,m.d-5])for(const y of [6,m.h-6])pm(mod,m.loc.eixo.u,m.loc.b(ladoB?m.W-.3:.3,y,w,0,0,0).slice(0,3))};
 lateral(mf,A[1],true);lateral(mc,A[3],false);lateral(mc,A[3],true);lateral(mp,A[6],true);lateral(mg,A[7],false);lateral(mg,A[7],true);
 for(const u of [187+t,251-t])for(const w of [6,DC/2,DC-6])ferr.push({mod:mc,grupo:'moldura',tipo:'cavilha',d:.8,comp:3,eixo:'x',c:[u+(u<200?.4:-.4),y0-t/2,w]});
 for(const u of [12,WC/2,WC-12])ferr.push({mod:mc,grupo:'moldura',tipo:'moldura',d:.4,comp:3.5,eixo:'y',c:[187+u,y0+(t<2?0:-.6),.9]},{mod:mc,grupo:'moldura',tipo:'parede',d:.5,comp:6,eixo:'z',c:[187+u,y0+6,-1.2]});
 // união entre caixas vizinhas
 for(const [a,m] of [[0,A[1]],[1,A[6]]])for(const w of [6,D-6])for(const y of [8,H-8])ferr.push({mod:m.nome,grupo:'aereo',tipo:'uniao',d:.4,comp:3,eixo:m.loc.eixo.u,c:m.loc.b(0,y,w,0,0,0).slice(0,3)});
 // ---- eletros e folgas
 const yd=yc-t-14,eletros={depurador:[107.2,yd,0,79.6,14,48],micro:[187+(WC-52)/2,y0,3,52,30,41],geladeira:[222,0,98,63,c.gel,63]};
 if(yd-87.5<65)avisos.push(`Do cooktop ao depurador ficam ${num(yd-87.5)} cm. O comum é pelo menos 65: suba os aéreos ou confira os manuais.`);
 const fg=yg-t-c.gel;if(fg<5)avisos.push(`Só ${num(fg)} cm entre a geladeira e o armário de cima. Deixe a folga do manual, em geral 5 a 10 cm.`);
 const ft=c.teto-y1-t;if(ft<0)avisos.push(`A moldura passa do teto em ${num(-ft)} cm.`);else if(ft<8)avisos.push(`Só ${num(ft)} cm até o teto: confira o friso de gesso.`);
 if(y0-t-87.5<50)avisos.push(`Entre o granito e os aéreos ficam ${num(y0-t-87.5)} cm. O comum é de 50 a 60.`);
 const m={cfg:c,pecas,ferr,mods,eletros,avisos,med:{y0,y1,t,yc,yd,yg,Df,Dc,n,L,Wi,R,ft,fg,yn:y0-t}};
 detalha(m);return m;
}

// ---------- desenho de cada peça: C1 na frente, L2 na outra borda, furos vistos por dentro (padrão Corte Cloud)
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vet=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const EIX={x:0,y:1,z:2},unit=i=>[0,1,2].map(k=>k===i?1:0),centro=b=>[0,1,2].map(i=>b[i]+b[i+3]/2);
export const CORREDICA={45:[0,64,128,320],50:[0,64,128,320,448]};
function detalha(m){
 const mod=Object.fromEntries(m.mods.map(x=>[x.chave,x])),caixa={};
 for(const p of m.pecas){const c=caixa[p.mod]??=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=0;i<3;i++){c[i]=Math.min(c[i],p.box[i]);c[i+3]=Math.max(c[i+3],p.box[i]+p.box[i+3])}}
 for(const p of m.pecas){
  const s=p.box.slice(3),fr=p.frente||mod[p.mod].frente,iw=fr.findIndex(Boolean),e=p.esp/10;
  let it=[0,1,2].find(i=>Math.abs(s[i]-e)<.02),resto=[0,1,2].filter(i=>i!==it);
  let ic=resto.find(i=>Math.abs(s[i]*10-p.C)<1&&(Math.abs(p.C-p.L)>1||i===1))??resto.find(i=>Math.abs(s[i]*10-p.C)<1)??resto[0],il=resto.find(i=>i!==ic);
  const meio=[0,1,2].map(i=>(caixa[p.mod][i]+caixa[p.mod][i+3])/2),ct=centro(p.box);
  let N=unit(it);
  if(p.para)N=neg(p.para);else if(it===iw)N=/^(Porta|Frente|Fechamento|Vista|Régua|Contra frente)/.test(p.nome)?fr:/Contra fundo/.test(p.nome)?neg(fr):/Batente|Apoio/.test(p.nome)?fr:neg(fr);
  else if(p.nome.includes('gaveta')&&!p.nome.startsWith('Fundo')){const g=p.nome.match(/\d/)?.[0]||'',ps=m.pecas.filter(q=>q.mod===p.mod&&q.nome.includes('gaveta')&&q.nome.endsWith(g)),k=ps.reduce((a,q)=>a+centro(q.box)[it],0)/ps.length;N=unit(it).map(v=>v*(ct[it]<k?-1:1))}
  else if(it===1)N=/Base|Fundo gaveta|Prateleira/.test(p.nome)?neg(Y):Y;
  else N=unit(it).map(v=>v*(ct[it]<meio[it]?-1:1));
  let U=unit(il);if(il===iw)U=neg(fr);const V=vet(N,U);
  const O=[0,1,2].map(i=>{const k=U[i]+V[i]+N[i];return k>0?p.box[i]:p.box[i]+s[i]});
  p.pos={O,U,V,N};p.furos=[];p.rasgos=[];p.fr=fr;
  p.loc=q=>{const d=[0,1,2].map(i=>q[i]-O[i]);return [dot(d,U)*10,dot(d,V)*10,dot(d,N)*10]};
  // fita: bordas à vista
  const f=[],vert=V.findIndex(v=>v)===1,baixo=V[1]>0?'L2':'L1',alto=V[1]>0?'L1':'L2';
  if(/^(Porta|Frente)/.test(p.nome)){f.push('C1','C2');const sem=p.grupo==='aereo'?baixo:alto;for(const k of ['L1','L2'])if(k!==sem)f.push(k);p.livre=sem}
  else if(/^(Fechamento|Vista|Régua)/.test(p.nome)&&p.mat==='frente')f.push('C1','C2','L1','L2');
  else if(p.mat==='moldura')f.push(...(/engrosso|2ª/.test(p.nome)?[]:p.nome==='Travessa do nicho'?['C1','C2']:/^Lateral/.test(p.nome)?['C1','L1','L2']:['C1']));
  else if(/^Lateral/.test(p.nome))f.push('C1','L1','L2');
  else if(/^(Base|Tampo|Prateleira|Divisória|Travessa d|Contra|Batente)/.test(p.nome))f.push('C1');
  p.fita=f.join(' ');
 }
 const furo=(p,x,y,d,prof,tipo,face)=>{x=r1(x);y=r1(y);if(!p.furos.some(f=>f.tipo===tipo&&f.face===face&&Math.hypot(f.x-x,f.y-y)<.3))p.furos.push({x,y,d,prof,tipo,face})};
 const por={};for(const p of m.pecas)(por[p.mod]??=[]).push(p);
 for(const f of m.ferr){
  if(['moldura','uniao','parede','comprar','puxador','furo'].includes(f.tipo)&&f.tipo!=='furo')continue;
  for(const p of por[f.mod]||[]){
   if(f.comp){
    const k=EIX[f.eixo],a=f.c[k]-f.comp/2,z=f.c[k]+f.comp/2,b0=p.box[k],b1=b0+p.box[k+3],ov=Math.min(z,b1)-Math.max(a,b0);
    if(ov<.15||[0,1,2].some(i=>i!==k&&(f.c[i]<p.box[i]+.05||f.c[i]>p.box[i]+p.box[i+3]-.05)))continue;
    const [x,y]=p.loc(f.c),{U,V,N}=p.pos,dirU=U[k],dirV=V[k];
    if(N[k]){
     const passa=ov>p.esp/10-.12,lado=p.loc([0,1,2].map(i=>i===k?(a<b0?b0:b1):f.c[i]))[2]<p.esp/2?'int':'ext';
     if(f.tipo==='parafuso')passa?furo(p,x,y,3,p.esp,'parafuso passante','int'):0;
     else if(f.tipo==='cavilha')furo(p,x,y,8,11,'cavilha',lado);
     else if(f.tipo==='dobradica')/^Porta/.test(p.nome)&&furo(p,x,y,35,12.5,'dobradiça 35','int');
     else if(f.tipo==='furo')furo(p,x,y,100,18,'esgoto','int');
    }else if(dirU){const c1=x<p.L/2;f.tipo==='parafuso'?furo(p,c1?0:p.L,y,3,15,'parafuso topo',c1?'C1':'C2'):f.tipo==='cavilha'&&furo(p,c1?0:p.L,y,8,20,'cavilha',c1?'C1':'C2')}
    else if(dirV){const l2=y<p.C/2;f.tipo==='parafuso'?furo(p,x,l2?0:p.C,3,15,'parafuso topo',l2?'L2':'L1'):f.tipo==='cavilha'&&furo(p,x,l2?0:p.C,8,20,'cavilha',l2?'L2':'L1')}
   }else if(f.tipo==='cantoneira'||f.tipo==='trilho'){
    const c=centro(f.box),t=p.pos.N.findIndex(Boolean),d=Math.min(Math.abs(p.box[t]-f.box[t]-f.box[t+3]),Math.abs(p.box[t]+p.box[t+3]-f.box[t]));
    if(d>.12||[0,1,2].some(i=>i!==t&&(c[i]<p.box[i]||c[i]>p.box[i]+p.box[i+3])))continue;
    const face=p.loc(c)[2]<0?'int':'ext',[x,y]=p.loc(c);
    if(f.tipo==='cantoneira')furo(p,x,y,3,10,'cantoneira',face);
    else if(/^(Lateral|Divisória)/.test(p.nome)){const g=/gaveta/.test(p.nome),comp=Math.round(Math.max(f.box[3],f.box[5]));
     const iw=p.fr.findIndex(Boolean),noC=!!p.pos.V[iw],deC1=p.pos.V[iw]*p.fr[iw]<0; // na gaveta, o comprimento é a profundidade
     for(const q of CORREDICA[comp]||[]){const k=(g?34:37)+q;noC?furo(p,x,deC1?k:p.C-k,3,10,'corrediça',face):furo(p,k,y,3,10,'corrediça',face)}}
   }
  }
  // calço da dobradiça: 37 mm da frente, ±16
  if(f.tipo==='dobradica'&&f.comp){
   const door=(por[f.mod]||[]).find(p=>/^Porta/.test(p.nome)&&p.furos.some(q=>{const w=p.loc(f.c);return q.tipo==='dobradiça 35'&&Math.hypot(q.x-w[0],q.y-w[1])<1}));if(!door)continue;
   const iu=door.pos.U.findIndex(Boolean),alvo=(por[f.mod]||[]).filter(p=>/^(Lateral (d|e)\w+$|Divisória)/.test(p.nome)).map(p=>({p,d:Math.abs(centro(p.box)[iu]-f.c[iu])})).sort((a,b)=>a.d-b.d)[0];
   if(alvo&&alvo.d<4)for(const k of [1.6,-1.6]){const q=[...f.c];q[1]+=k;const [,y,z]=alvo.p.loc(q);furo(alvo.p,37,y,3,10,'calço dobradiça',z<9?'int':'ext')}
   door.dob=(f.c[iu]<centro(door.box)[iu])?-1:1;
  }
 }
 // rasgos: onde o fundo entra nas outras peças
 for(const fd of m.pecas.filter(p=>p.nome.startsWith('Fundo')))for(const p of por[fd.mod]){
  if(p===fd||!/^(Lateral|Base|Tampo|Contra)/.test(p.nome)||fd.nome.includes('gaveta')!==p.nome.includes('gaveta')||fd.nome.includes('gaveta')&&fd.nome.slice(-1)!==p.nome.slice(-1))continue;
  const o=[0,1,2].map(i=>[Math.max(p.box[i],fd.box[i]),Math.min(p.box[i]+p.box[i+3],fd.box[i]+fd.box[i+3])]);if(o.some(([a,b])=>b-a<.04))continue;
  const a=p.loc(o.map(q=>q[0])),b=p.loc(o.map(q=>q[1])),x=Math.min(a[0],b[0]),w=Math.abs(a[0]-b[0]),y=Math.min(a[1],b[1]),h=Math.abs(a[1]-b[1]);
  if(h>=w)p.rasgos.push([r1(x),r1(w+.7),7.5]);else p.rasgoL=[r1(y),r1(h+.7),7.5];
 }
 for(const p of m.pecas)if(p.grupo!=='balcao'&&(p.C<200||p.L<200)&&p.furos.length&&(p.C<200&&p.L<200||p.L<60))p.manual=true;
}

// ---------- quantidades
export const COR={caixa:'Branco 18 mm',fundo:'Branco 6 mm',frente:'Frapê 18 mm',moldura:{frape:'Frapê 18 mm',branco:'Branco 18 mm',madeira:'Amadeirado 18 mm'}};
export const material=(p,c)=>p.mat==='moldura'?COR.moldura[c.cor]:COR[p.mat];
export function chapas(ps){ // encaixe em faixas, 2750 × 1850, serra de 4 mm: serve de estimativa
 const W=2735,H=1835,k=4,it=ps.map(p=>[Math.max(p.C,p.L),Math.min(p.C,p.L)]).sort((a,b)=>b[1]-a[1]||b[0]-a[0]),fx=[];
 for(let [w,h] of it){
  let f=fx.filter(f=>f.h>=h&&f.x+w<=W).sort((a,b)=>a.h-b.h||b.x-a.x)[0];
  if(!f){const g=fx.filter(f=>f.h>=w&&f.x+h<=W).sort((a,b)=>a.h-b.h)[0];if(g){g.x+=h+k;continue}fx.push(f={h,x:0})}
  f.x+=w+k;
 }
 const ch=[];for(const f of fx.sort((a,b)=>b.h-a.h)){const c=ch.find(c=>c+f.h<=H);if(c===undefined)ch.push(f.h+k);else ch[ch.indexOf(c)]+=f.h+k}
 const cheio=ch.length;return {n:cheio?cheio-1+Math.min(1,Math.ceil(ch[cheio-1]/H*2)/2):0,area:ps.reduce((a,p)=>a+p.C*p.L/1e6,0)};
}
export function totais(m,grupos){
 const ps=m.pecas.filter(p=>grupos.includes(p.grupo)),mat={},fer={},fita={};
 for(const p of ps){const k=material(p,m.cfg);(mat[k]??=[]).push(p);for(const b of p.fita.split(' ').filter(Boolean)){const q=k.replace(/ \d+ mm/,'');fita[q]=(fita[q]||0)+(b[0]==='C'?p.C:p.L)/1000}}
 const N={parafuso:'Parafuso 4,0×35 das caixas',cavilha:'Cavilha 8×30',cantoneira:'Cantoneira 2 furos',moldura:'Parafuso 4,0×30 da moldura',uniao:'Parafuso 4,0×30 para unir caixas',parede:'Parafuso 5×60 com bucha 8'};
 for(const f of m.ferr.filter(f=>grupos.includes(f.grupo))){
  if(f.tipo==='dobradica'&&f.comp)fer['Dobradiça 35 mm']=(fer['Dobradiça 35 mm']||0)+1;
  else if(f.tipo==='puxador')fer['Puxador perfil, metros']=(fer['Puxador perfil, metros']||0)+Math.max(f.box[3],f.box[5])/100;
  else if(f.tipo==='trilho')fer['Corrediça, par']=(fer['Corrediça, par']||0)+.5;
  else if(N[f.tipo])fer[N[f.tipo]]=(fer[N[f.tipo]]||0)+1;
 }
 return {n:ps.length,mat:Object.fromEntries(Object.entries(mat).map(([k,v])=>[k,chapas(v)])),fer,fita};
}
