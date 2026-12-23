// Gerador de balcões no padrão do Corte Cloud. Mesmas regras de ferramentas/marcenaria/modulos.py (medidas em mm).
// Furos: x a partir de C1, y a partir de L2, como no desenho do Corte Cloud.
const TRAVROD=600,GUIA=15,E=15,FOLGA=3,VAO=38,SOBRA=.7,RP=7.5,M=37,TOPO=20,FACE=11,TAMBOR=24;
export const r1=v=>Math.round(v*10+1e-7)/10;
const r2=v=>Math.round(v*100+1e-6)/100;
export const nome=v=>String(r2(v)).replace('.',',');

function peca(funcao,C,L,fita='',mat='caixa',esp=E){
 const p={funcao,C,L,fita,mat,esp,furos:[],rasgos:[]};
 p.furo=(x,y,d,prof,tipo,face='int')=>p.furos.push({x:r1(x),y:r1(y),d,prof,tipo,face});
 p.topo=(x,tipo)=>{for(const [face,y] of [['L2',0],['L1',C]]){
  if(tipo==='parafuso')p.furo(x,y,3,GUIA,'parafuso topo',face);
  else if(tipo==='cavilha')p.furo(x,y,8,TOPO,'cavilha',face);
  else{p.furo(x,y,8,TAMBOR,'minifix haste',face);p.furo(x,y?C-TAMBOR:TAMBOR,15,12.5,'minifix tambor')}
 }};
 p.face=(x,y,tipo,face='int')=>tipo==='parafuso'?p.furo(x,y,3,esp,'parafuso passante',face):tipo==='cavilha'?p.furo(x,y,8,FACE,'cavilha',face):p.furo(x,y,5,11,'minifix pino',face);
 return p;
}
const soma=(f,k,n)=>f[k]=(f[k]||0)+n;
// Posição: O = canto C1/L2 na face interna; U = sentido da largura (x), V = do comprimento (y), N = para dentro da chapa.
const por=(p,O,U,V,N,passo,abre,chega=abre)=>Object.assign(p,{pos:{O,U,V,N},passo,abre,chega});
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],neg=v=>v.map(n=>-n||0);

function caixa({W,H,D,rodape:R,fundo:F,fix}){
 const PAR=fix==='parafuso',S='parafuso',meioRod=W>TRAVROD;
 const I=W-2*E,A=F?D-E-F-SOBRA:D,fer={},ps=[];
 const lateral=lado=>{const p=peca('Lateral '+lado,H,D,'C1 L1 L2');if(F)p.rasgos.push([r1(A),F+SOBRA,RP]);p.alt=lado==='direita'?h=>H-h:h=>h;return p};
 const d=lateral('direita'),e=lateral('esquerda'),lados=[d,e];
 // De frente para o móvel, a lateral direita do Corte Cloud fica à esquerda de quem olha.
 por(d,[E,H,D],neg(Z),neg(Y),neg(X),'lateral1',[-1,0,0]);por(e,[W-E,0,D],neg(Z),Y,X,'lateral2',[1,0,0]);
 const base=peca('Base',I,D,'C1');if(F)base.rasgos.push([r1(A),F+SOBRA,RP]);
 por(base,[E,R+E,D],neg(Z),X,neg(Y),'base',[0,-.35,0],[0,1,0]);
 for(const [x,t] of PAR?[[M,S],[A/2,S],[A-M,S]]:[[M,'minifix'],[M+20,'cavilha'],[A/2-10,'minifix'],[A/2+10,'cavilha'],[A-M-20,'cavilha'],[A-M,'minifix']]){
  base.topo(x,t);for(const l of lados)l.face(x,l.alt(R+E/2),t);
 }
 const td=por(peca('Travessa dianteira',I,90,'C1'),[W-E,H-E,D],neg(Z),neg(X),Y,'travessas',[0,.4,.25],[1,0,0]);
 for(const [x,t] of PAR?[[22,S],[68,S]]:[[22,'minifix'],[68,'cavilha']]){td.topo(x,t);for(const l of lados)l.face(x,l.alt(H-E/2),t)}
 const tt=por(peca('Travessa traseira v',I,100,'C1 C2'),[E,H,0],neg(Y),X,Z,'travessas',[0,.4,-.35],[1,0,0]);
 for(const [x,t] of PAR?[[22,S],[78,S]]:[[22,'cavilha'],[50,'minifix'],[78,'cavilha']]){tt.topo(x,t);for(const l of lados)l.face(D-E/2,l.alt(H-x),t)}
 if(PAR)soma(fer,'Parafuso 4,0×40',14);else{soma(fer,'Minifix 15 com pino',10);soma(fer,'Cavilha 8×30',12)}
 ps.push(d,e,base,td,tt);
 if(F)ps.push(por(peca('Fundo',H-R-RP,I+2*RP,'',F===E?'caixa':'fundo',F),[RP,H,D-A-SOBRA/2],X,neg(Y),neg(Z),'fundo',[0,.05,-.75],[0,1.3,0]));
 if(R){
  const xf=20,xt=D-55,T=xt-xf-E,j=PAR?S:'cavilha';
  for(const x0 of [xf,xt]){
   const p=peca('Rodapé',I,R,'C1');
   for(const x of [22,R-22]){p.topo(x,j);if(meioRod)p.face(x,I/2,j,x0===xf?'int':'ext');for(const l of lados)l.face(x0+E/2,l.alt(x),j)}
   ps.push(por(p,[W-E,0,D-x0-E],Y,neg(X),Z,'rodape',[0,-.75,x0===xf?.2:-.2],meioRod?[0,0,x0===xf?1:-1]:[1,0,0]));
  }
  if(meioRod){const t=peca('Travessa rodapé',T,R,'C1');for(const x of [22,R-22])t.topo(x,j);
  for(const xb of [93,A-92]){if(PAR)t.furo(R,xb-xf-E,3,GUIA,'parafuso topo','C2');else t.furo(R,xb-xf-E,8,TOPO,'cavilha','C2');base.face(xb,I/2,j,'ext')}
  ps.push(por(t,[W/2+E/2,0,D-xf-E],Y,neg(Z),neg(X),'rodape',[0,-.75,0],[0,1,0]))}
  soma(fer,PAR?'Parafuso 4,0×40':'Cavilha 8×30',meioRod?14:8);
 }
 return {ps,d,e,fer,A,I};
}

function prateleira({W,D},A,hc,d,e,fer){
 const I=W-2*E,P=r1(A-70),p=peca('Prateleira conjunto prateleiras',I,P,'C1');
 for(const [x,y] of [[M,8],[P-M-10,8],[M+10,I-8],[P-M,I-8]])p.furo(x,y,3,10,'cantoneira');
 for(const [l,xs] of [[d,[M+80,A-M]],[e,[M+70,A-M-10]]])for(const x of xs)l.furo(x,l.alt(hc-15),3,10,'cantoneira');
 soma(fer,'Cantoneira 2 furos',4);soma(fer,'Parafuso 4,0×16',8);
 return por(p,[W-E,hc-E/2,D-70],neg(Z),neg(X),Y,'prateleira',[0,0,.8]);
}

function porta({W,D},h,w,lado,chao,lat,livre,fer){
 const dir=lado==='direita',p=peca('Porta '+lado,h,w,livre?'C1 C2 '+(dir?'L1':'L2'):'C1 C2 L1 L2','frente');
 for(const t of dir?[100,h-100]:[90,h-110]){
  p.furo(w-21.5,dir?t:h-t,35,12.5,'dobradiça 35');
  for(const k of [16,-16])lat.furo(M,lat.alt(chao+h-t+k),3,10,'calço dobradiça');
 }
 soma(fer,'Dobradiça 35 reta',2);soma(fer,'Parafuso 4,0×16',8);
 p.livre=livre;p.cimaEmL2=dir;
 return dir?por(p,[FOLGA+w,chao+h,D],neg(X),neg(Y),Z,'frentes',[0,0,1.3]):por(p,[W-FOLGA-w,chao,D],X,Y,Z,'frentes',[0,0,1.3]);
}

export function balcao(c){
 const {W,H,D,rodape:R=0,portas=2,prateleiras=1,fundo=15,puxador='perfil',fix='parafuso'}=c,cfg={W,H,D,rodape:R,fundo,fix};
 const {ps,d,e,fer,A}=caixa(cfg),avisos=[],perfil=puxador==='perfil';
 if(prateleiras)ps.push(prateleira(cfg,A,(R+H)/2,d,e,fer));
 const h=H-R-(perfil?VAO:FOLGA)-FOLGA;
 if(portas===2){const w=(W-3*FOLGA)/2;ps.push(porta(cfg,h,w,'direita',R+FOLGA,d,perfil,fer),porta(cfg,h,w,'esquerda',R+FOLGA,e,perfil,fer))}
 else if(portas===1){ps.push(porta(cfg,h,W-2*FOLGA,'direita',R+FOLGA,d,perfil,fer));avisos.push('Porta única: medida deduzida com a mesma folga de 3 mm.')}
 if(fundo===6)avisos.push('Fundo de 6 mm: o rasgo foi deduzido da regra usada no fundo de gaveta.');
 if(!fundo)avisos.push('Sem fundo: a posição dos furos de trás da base foi deduzida.');
 if(!perfil)avisos.push('Puxador comum: a altura da porta foi deduzida.');
 return {nome:`Balcão ${nome(W/10)} cm${R?' com rodapé':''}`,pecas:ps,ferragens:fer,avisos,cfg:{...cfg,portas,puxador}};
}

// Corrediça telescópica: 400 e 500 lidas no original; as outras, deduzidas.
export const furosCorredica=n=>n>=500?[0,64,128,320,448]:n>=400?[0,64,128,320]:[0,64,128,64*Math.floor((n-44)/64)];

function gaveta(I,prof,alt,n,{W,D,cima,F,fix,corredica}){
 const recuo=13.5,reb=5,B=r1(I-2*recuo-2*E),altc=r2(alt-reb),rx=alt-10-F-SOBRA,rc=altc-10-F-SOBRA,out=[],zb=D-prof,x0=E+recuo,xs=[22,rc-22],j=fix==='parafuso'?'parafuso':'minifix';
 for(const lado of ['direita','esquerda']){
  const dir=lado==='direita',l=peca(`Lateral ${lado} gaveta ${n}`,prof,alt,'C1');l.rasgos.push([r1(rx),F+SOBRA,RP]);
  for(const y of [E/2,prof-E/2])for(const x of xs)l.face(x+reb,y,j);
  for(const f of furosCorredica(corredica))l.furo(alt/2,dir?prof-34-f:34+f,3,10,'corrediça','ext');
  l.n=n;
  out.push(dir?por(l,[x0+E,cima,zb],neg(Y),Z,neg(X),'gavetas',[-.12,0,1]):por(l,[W-x0-E,cima,D],neg(Y),neg(Z),X,'gavetas',[.12,0,1]));
 }
 for(const fn of ['Contra frente','Contra fundo']){
  const c=peca(`${fn} gaveta ${n}`,B,altc,'C1');c.rasgos.push([r1(rc),F+SOBRA,RP]);for(const x of xs)c.topo(x,j);
  if(fn==='Contra frente'){for(const [x,y] of [[30,60],[rc-30,B/2],[30,B-60]])c.furo(x,y,3,E,'parafuso da frente');por(c,[x0+E,cima-reb,D-E],neg(Y),X,Z,'gavetas',[0,0,1.12])}
  else por(c,[W-x0-E,cima-reb,zb+E],neg(Y),neg(X),neg(Z),'gavetas',[0,0,.88]);
  c.n=n;out.push(c);
 }
 out.push(por(peca(`Fundo gaveta ${n}`,B+15,r1(prof-15),'',F===E?'caixa':'fundo',F),[x0+E-RP,cima-rx-SOBRA/2,D-RP],neg(Z),X,neg(Y),'gavetas',[0,-.1,1]));
 out.at(-1).n=n;
 return out;
}

export function gaveteiro(c){
 const {W,H,D,rodape:R=0,gavetas=3,fundo=15,puxador='perfil',fix='parafuso',fundoGaveta=15}=c,cfg={W,H,D,rodape:R,fundo,fix};
 const {ps,d,e,fer,A,I}=caixa(cfg),perfil=puxador==='perfil',topo=perfil?VAO:FOLGA,avisos=[];
 const h=r2((H-R-topo*gavetas-FOLGA)/gavetas),prof=r1((fundo?A:D-E)-15),corredica=Math.min(500,Math.floor(prof/50)*50),alt=r2(h-36),L=W-2*FOLGA;let y=topo;
 if(alt<85)throw Error('Gavetas demais para essa altura.');
 for(let i=1;i<=gavetas;i++){
  const cx=gaveta(I,prof,alt,i,{W,D,cima:H-y-18,F:fundoGaveta,fix,corredica}),cf=cx[2];ps.push(...cx);
  if(fix==='parafuso')soma(fer,'Parafuso 4,0×40',8);else soma(fer,'Minifix 15 com pino',8);
  soma(fer,'Parafuso 4,0×25',3);
  const f=peca(`Frente gaveta ${i}`,h,L,perfil?'C1 C2 L2':'C1 C2 L1 L2','frente');f.livre=perfil;   // L2 é a borda de baixo
  for(const q of cf.furos)if(q.tipo==='parafuso da frente')f.furo(L/2-cf.C/2+q.y,h-23-q.x,3,10,'guia da frente');
  for(const l of [d,e])for(const k of furosCorredica(corredica))l.furo(M+k,l.alt(H-y-h/2),3,10,'corrediça');
  ps.push(por(f,[FOLGA,H-y-h,D],X,Y,Z,'frentes',[0,0,1.5]));
  soma(fer,`Par de corrediças telescópicas ${corredica}`,1);soma(fer,'Parafuso 4,0×16',4*furosCorredica(corredica).length);y+=h+topo;
 }
 if(corredica<400||corredica===450)avisos.push(`Furos da corrediça de ${corredica} foram deduzidos. Confira no manual dela antes de furar.`);
 if(perfil)avisos.push('Vão do puxador perfil entre as gavetas: deduzido da porta.');
 return {nome:`Gaveteiro ${nome(W/10)} cm`,pecas:ps,ferragens:fer,avisos,cfg:{...cfg,gavetas,puxador}};
}

export const mundo=(p,x,y,z=0)=>p.pos.O.map((o,i)=>o+p.pos.U[i]*x+p.pos.V[i]*y+p.pos.N[i]*z);

export function totais(m){
 let fita=0;const area={};
 for(const p of m.pecas){
  for(const b of p.fita.split(' ').filter(Boolean))fita+=(b[0]==='C'?p.C:p.L)/1000;
  const k=`${p.mat} ${p.esp}`;area[k]=(area[k]||0)+p.C*p.L/1e6;
 }
 return {fita,area};
}

function usinagem(p){
 if(!p.furos.length&&!p.rasgos.length)return null;
 const horizontalDrills=[],verticalDrills=[];
 for(const f of p.furos){
  const cima=f.y<=p.C/2,x=cima?f.y:r1(p.C-f.y),fim={depth:f.prof,diameter:f.d};
  if(f.face==='L1'||f.face==='L2')horizontalDrills.push({corner:f.face==='L2'?0:1,direction:'XP',x:0,y:f.x,z:p.esp/2,...fim,face:'i'});
  else if(f.face==='C2'||f.face==='C1')horizontalDrills.push({corner:f.face==='C1'?(cima?0:1):(cima?3:2),direction:'YP',x,y:0,z:p.esp/2,...fim,face:'i'});
  else verticalDrills.push({corner:cima?0:1,bolthole:f.tipo==='parafuso passante'||f.tipo==='parafuso da frente',x,y:f.x,...fim,face:f.face==='int'?'i':'e'});
 }
 const [r]=p.rasgos;
 return {x:p.C,y:p.L,z:p.esp,startSide:0,horizontalDrills,verticalDrills,furrowMachining:r?{face:'i',depth:r[2],width:r1(r[1]),distance:r1(p.L-r[0]-r[1])}:null,furrowMachiningPair:null};
}
// Formato: apis.cortecloud.com.br/docs/en/guias/importacao-json
export const arquivo=m=>({parts:m.pecas.map(p=>{
 const lado=k=>p.fita.split(' ').includes(k)?`fita ${p.mat}`:null;
 return {quantity:1,c:p.C,l:p.L,function:p.funcao,complement:m.nome,c1:lado('C1'),c2:lado('C2'),l1:lado('L1'),l2:lado('L2'),material:`${p.mat} ${p.esp}`,machining:usinagem(p)};
})});

// Ordem de montagem: quadro do rodapé, base em cima dele, primeira lateral, travessas, segunda lateral, fundo por cima e o resto.
export function etapas(m){
 const de=passo=>m.pecas.filter(p=>p.passo===passo),out=[],put=(titulo,texto,...ps)=>out.push({titulo,texto,pecas:ps});
 const conta=(p,face,tipo)=>p.furos.filter(f=>f.face===face&&f.tipo===tipo).length;
 const pontas=p=>{const c=conta(p,'L2','cavilha'),x=conta(p,'L2','minifix haste'),s=conta(p,'L2','parafuso topo');return [s&&`${s} parafusos 4,0×40`,c&&`${c} cavilha${c>1?'s':''}`,x&&`${x} minifix`].filter(Boolean).join(' e ')+' em cada ponta'};
 const PAR=m.cfg.fix==='parafuso',rod=de('rodape'),quadro=rod.length===3,[b]=de('base'),aperta='Aperte de fora para dentro, com as peças presas num grampo.';
 if(quadro){
  put('Travessa do rodapé',`Comece pelo quadro do rodapé, com ${pontas(rod[2])}.`,rod[2]);
  put('Rodapé da frente',PAR?'Parafuse na travessa.':'Encaixe nas cavilhas da travessa.',rod[0]);
  put('Rodapé de trás','Feche o quadro. Confira o esquadro medindo as duas diagonais.',rod[1]);
 }
 put('Base',quadro?`Vai sobre o quadro, presa em 2 ${PAR?'parafusos':'cavilhas'}. A face com o rasgo fica para cima.`:'A face com o rasgo fica para cima e o rasgo atrás.',b);
 put('Lateral direita',PAR?`Prende na base com 3 parafusos 4,0×40. ${aperta}`:`Rosqueie os pinos do minifix na lateral. Encaixe a base: ${pontas(b)}. Gire os tambores para travar.`,de('lateral1')[0]);
 if(!quadro)rod.forEach((p,i)=>put(i?'Rodapé de trás':'Rodapé da frente',`Embaixo da base, ${pontas(p)}.`,p));
 const [td,tt]=de('travessas');
 put('Travessa da frente',`Deitada, ${pontas(td)}.`,td);put('Travessa de trás',`Em pé, ${pontas(tt)}.`,tt);
 put('Lateral esquerda',PAR?`Alinhe tudo antes de apertar. ${aperta}`:'Encaixe tudo de uma vez, começando pela base, e trave os tambores.',de('lateral2')[0]);
 for(const p of de('fundo'))put('Fundo','Desce por cima, dentro dos rasgos das laterais e da base. Ele deixa o móvel no esquadro.',p);
 for(const p of de('prateleira'))put('Prateleira','Apoia em 4 cantoneiras, recuada 7 cm da frente.',p);
 for(let n=m.cfg.gavetas||0;n>0;n--)put(`Gaveta ${n}`,'Monte a caixa com o fundo no rasgo antes de fechar a última lateral. Depois encaixe nas corrediças.',...de('gavetas').filter(p=>p.n===n));
 for(const p of de('frentes'))put(p.funcao,p.funcao.startsWith('Porta')?'2 dobradiças de 35 mm. Regule até sobrar 3 mm em volta.':'3 parafusos por dentro da contra frente.',p);
 return out;
}
