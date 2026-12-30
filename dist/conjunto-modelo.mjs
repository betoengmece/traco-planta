// Cozinha completa da Casa Adalberto: balcões do serviço 24891055, com o da pia esticado até o canto, + aéreos com moldura (tamponamento).
// Medidas em cm no ambiente (x = parede do fundo, z = laterais, y = altura) e em mm nas peças.
// Os aéreos são projeto nosso, com as regras de furação lidas nos balcões do Corte Cloud.
import {modelo as balcoes} from './raiox12.mjs?v=27';
import {arquivo} from './marcenaria-modulo.mjs?v=m4';
const E=1.8,F6=.6,D=32,DC=45,X=[1,0,0],Y=[0,1,0],Z=[0,0,1],neg=v=>v.map(n=>-n||0);
export const PADRAO={y0:165,H:70,yn:118,t:18,cor:'frape',teto:270,gel:180,canto:'movel',cook:'dir',bal:'reto'}; // bal 'L' = canto de baixo aberto pelos dois lados (só com cook 'esq' e canto 'movel'). // cook: 'dir' = como orçado; 'esq' = cooktop e depurador do lado do canto da pia, gavetas à direita
export const YN={dir:118,esq:145}; // base do micro-ondas em cada opção: 145 é a altura da casa atual do dono
export const Y0={dir:165,esq:170}; // base dos aéreos: na opção à esquerda subiu 5 cm para o depurador ficar a 71 do cooktop (o manual do Suggar Slim pede de 70 a 85)
export const HOOD={dir:[80,14,48],esq:[60,8.5,48]}; // depurador: largura, altura e fundo. esq = Suggar Slim de 60
const VIDRO=1.2; // o vidro do cooktop passa isto do granito
export const CAMPOS={y0:['Do chão até os aéreos',130,180],H:['Altura dos aéreos',60,85],yn:['Do chão até o micro-ondas',115,150],gel:['Altura da geladeira',140,200],teto:['Do chão ao friso do teto',215,340]};
const r1=v=>Math.round(v*10+1e-7)/10;
export const num=v=>String(r1(v)).replace('.',',');
// O que já existe na parede da pia. Medido nas fotos com a trena (erro de uns 2 cm). z = do canto, y = do chão.
export const PONTOS=[ // l = lado do nome no desenho
 {nome:'Torneira',z:96.5,y:99,cor:'#1f6fb5',l:1,nota:'A água costuma descer pela parede, bem em cima dela.'},
 {nome:'Ponto tampado',z:25.5,y:110.5,cor:'#1f6fb5',l:0,nota:'Tem um bujão quadrado. Descubra se é água, talvez de filtro, ou gás.'},
 {nome:'Esgoto',z:102,y:48,cor:'#7a4a21',l:1,nota:'Medido com trena. Fica dentro da janela do fundo da pia.'},
 {nome:'Bucha antiga',z:63.6,y:159.4,cor:'#6b6b6b',l:0,nota:''},
 {nome:'Bucha antiga',z:127.5,y:159.4,cor:'#6b6b6b',l:0,nota:''},
 {nome:'Tubo aberto',x:129,y:119,cor:'#1f6fb5',l:-1,nota:'Atrás do cooktop. Sai da parede, com a boca para cima. Descubra se é água, gás ou só suporte antigo.'},
 {nome:'Tubo aberto',x:161.5,y:119,cor:'#1f6fb5',l:1,nota:'Igual ao outro, do lado direito da tomada.'},
 {nome:'Tubo aberto',x:210,y:105.5,cor:'#1f6fb5',l:1,nota:'Embaixo do nicho do micro-ondas, acima do granito.'}];
// Tomadas que existem, lidas nas fotos e no vídeo de 19/12 com o rejunte (32,3 × 55,7 cm) de régua: erro de uns 3 cm. canto = do canto da pia (fundo e pia) ou do canto do fundo (geladeira).
export const TOMADAS=[
 {nome:'Tomada da pia, com interruptor',curto:'Pia',parede:'Pia',canto:109,chao:111,larg:12,nota:'A uns 12 cm da torneira. Peça para conferir se o circuito tem DR.'},
 {nome:'Tomada atrás do cooktop',curto:'Cooktop',parede:'Fundo',canto:147.5,chao:110.5,larg:7.5,nota:'No meio do cooktop, uns 17 cm acima do granito. Pega calor e gordura.',notaEsq:'Fica uns 14 cm à direita do cooktop, em cima das gavetas. Boa para a bancada.'},
 {nome:'Tomada da direita, com canaleta',curto:'Direita',parede:'Fundo',canto:260,chao:111,larg:7.5,canaleta:[259.5,117,181],nota:'Fica livre, embaixo do aéreo da ponta. A canaleta sobe até 181 cm e passa atrás dele.'},
 {nome:'Tomada da geladeira',curto:'Geladeira',parede:'Geladeira',canto:148,chao:109,larg:7.5,nota:'Fica atrás da geladeira. Deixe espaço para o plugue ou use um plugue chato.'}];
export const USA={fundo:[282,282],pia:[167],geladeira:[165]}; // largura que os móveis ocupam em cada parede; no fundo, balcões e aéreos
export const PROIBIDOF=[[121,170,'tomada e tubos'],[202,218,'tubo'],[256.5,262,'canaleta']],PROIBIDOG=[[140,156,'tomada']]; // o mesmo na parede do fundo e na da geladeira
export const PROIBIDO=[[16,35.5,'ponto tampado'],[87,118,'torneira e tomada']]; // faixas em z, parede da pia, de cima a baixo
export const RODAPE=[[53.5,52.3,231.5,1.2],[52.3,53.5,1.2,111.7],[0,164,52.3,1.2]]; // x, z, largura, fundo
export const JUNTAS={x:[32.3,64.6,96.9,129.2,161.5,193.8,226.1,258.4],z:[31.8,64.1,96.4,128.7,161],y:[48,103.7,159.4,215.1]}; // rejunte da parede da pia
const MICRO=[53.9,30,42.4]; // 34 L, medidas do Electrolux MEO44
export const pes=(a,c)=>c>100?[a+3,a+c/2-2,a+c-7]:[a+3,a+c-7]; // pés de 4 cm ao longo do balcão
// Todos os pés de um balcão, [ao longo, fundo]. Na pia com canto, um fica sob cada montante e o do meio das portas é só na frente.
export const pesDe=(mod,a,c,d0,d,esp,L)=>L&&mod==='Gavetas e cooktop'?[[2,0],[2,1],[90.3,0],[90.3,1],[c-7,0],[c-7,1],[44.4,1]].map(([u,k])=>[a+u,pes(d0,d)[k]]):mod==='Pia'&&c>100?[...[3,L?54:61,c-7].flatMap(u=>pes(d0,d).map(v=>[a+u,v])),[a+(L?99.2:(62+c)/2-2),pes(d0,d).at(-1)]]:(mod==='Gavetas e cooktop'?[a+3,esp?a+c-46.7:a+42.7,a+c-7]:[...pes(a,c),...(mod==='Canto'?[a+37.95]:[])]).flatMap(u=>pes(d0,d).map(v=>[u,v])).concat(mod==='Gavetas e cooktop'?[[esp?a+c-86.8:a+82.8,pes(d0,d).at(-1)]]:[]); // dois sob a divisória de cada balcão do fundo, por onde desce o peso da pedra; o 7º fica na frente, sob o montante do cooktop
// Balcões e onde começam: módulo, x, z, largura e fundo na planta.
export const LUGAR=(comCanto,L)=>[['Gavetas e cooktop',L?55:62,0,L?132:125,55],['Canto',187,0,95,55],['Pia',0,comCanto?0:62,55,comCanto?147:85],['Temperos',0,147,55,20]];
export const PEDRA=[[0,85,0,285,2,58],[0,85,58,58,2,111]]; // bancada em L: fundo e pia
export const GRANITO=87; // topo da bancada, do chão: pedra de 20 mm

// Lugar de cada parede: u = largura, y = altura, w = distância da parede. frente = para onde o móvel olha.
const fundo=(x0,y0=0)=>({b:(u,y,w,a,h,c)=>[x0+u,y0+y,w,a,h,c],v:(u,y,w)=>[u,y,w],eixo:{u:'x',y:'y',w:'z'},frente:Z,esp:false});
const esq=(z0,y0=0)=>({b:(u,y,w,a,h,c)=>[w,y0+y,z0+u,c,h,a],v:(u,y,w)=>[w,y,u],eixo:{u:'z',y:'y',w:'x'},frente:X,esp:true});
const dir=(z0,y0=0)=>({b:(u,y,w,a,h,c)=>[285-w-c,y0+y,z0+u,c,h,a],v:(u,y,w)=>[-w,y,u],eixo:{u:'z',y:'y',w:'x'},frente:neg(X),esp:false});

export function cozinha(cfg={}){
 const c={...PADRAO,...cfg},{y0,H,yn}=c,t=c.t/10,y1=y0+H,pecas=[],ferr=[],mods=[],Df=D+2,Dc=DC+2,avisos=[];
 // ---- balcões: canto = o da pia vai até o canto; sem ele, fica o vazio de 62 × 62 do orçamento 24891055
 const PF=c.cook==='esq'?4:3.5; // parafuso das quinas, igual ao dos balcões
 const comCanto=c.canto!=='vazio',BL=c.bal==='L'&&comCanto&&c.cook==='esq',b=balcoes({canto:comCanto,fundos:true,folgas:true,emL:true,cookEsq:c.cook==='esq',cantoL:BL}),lado={'Pia':X,'Temperos':X};
 // Parafuso posto na obra: cab = cabeça, dir = para onde entra. Os furos dele não vêm da central.
 const obra=(mod,grupo,tipo,comp,cab,d,dd=.4)=>{const k=d.findIndex(Boolean);ferr.push({mod,grupo,tipo,d:dd,comp,eixo:'xyz'[k],c:cab.map((v,i)=>v+d[i]*comp/2),cab,dir:d})};
 const canton=(mod,grupo,box)=>ferr.push({mod,grupo,tipo:'cantoneira',box,obra:true});
 const info={'Gavetas e cooktop':[BL?132:125,70,55],'Pia':[comCanto?147:85,70,55],'Temperos':[20,70,55],'Canto':[95,70,55],...(BL?{}:{'Réguas':[7,70,1.8]})};
 for(const [n,m] of Object.entries(info))mods.push({nome:n==='Canto'?'Canto da geladeira':n==='Réguas'?'Réguas do balcão':n==='Pia'&&comCanto?'Pia com canto':n,mudou:n!=='Réguas',chave:n,grupo:'balcao',med:m,frente:lado[n]||Z});
 for(const p of b.pecas)pecas.push({...p,grupo:'balcao',esp:18,...(BL&&/^(Pia|Gavetas)/.test(p.mod)&&/^Porta/.test(p.nome)?{canto2:true}:{}),...(p.nome==='Régua 1'?{frente:X}:{})});
 for(const f of b.ferr)ferr.push({...f,grupo:'balcao'});
 // O que o pedido da central não prende: frentes de gaveta, fechamento do canto e réguas. banca = parafusado antes de ir para o lugar.
 const solto=(mod,comp,cab,d,banca)=>{obra(mod,'balcao',comp>3?'longo':'moldura',comp,cab,d);if(banca)ferr.at(-1).banca=true};
 for(const p of b.pecas.filter(p=>p.nome.startsWith('Contra frente gaveta'))){const [x,y,z,a,h,w]=p.box;
  for(const u of [.22,.78])for(const v of [.42,.8])p.mod==='Temperos'?solto(p.mod,3,[x,y+h*v,z+w*u],X,1):solto(p.mod,3,[x+a*u,y+h*v,z],Z,1)}
 // gavetas dos temperos: o fundo entra por baixo e se prende na contra frente e no contra fundo
 for(const p of b.pecas.filter(p=>p.mod==='Temperos'&&p.nome.startsWith('Contra f'))){const [x,y,z,a,,w]=p.box;for(const u of [.36,.64])solto('Temperos',3.5,[x+a/2,y-1.8,z+w*u],Y,1)}
 for(const [y,d] of [[15,Y],[85,neg(Y)]]){for(const w of [49.5,53.2])solto('Canto',PF,[266,y,w],d,1);for(const u of [268.9,272.3])solto('Canto',PF,[u,y,54.1],d,1)}
 for(const y of [35,50,62])solto('Canto',PF,[265.1,y,54.1],X,1); // montante no apoio do fechamento, longe dos calços das dobradiças
 if(BL){ // coluna da quina: a faixa da pia no topo da do cooktop, por dentro do canto. As duas ripas do canto, uma de cada caixa, viram uma viga de 36 × 50 da coluna à parede, embaixo da emenda das prateleiras. A do piso já vai na pia
  for(const y of [24,38,76])solto('Pia',PF,[53.2,y,54.1],X);
  // ripas e prateleiras: cantoneiras por baixo e por trás da coluna, sem parafuso à vista (em raiox12)
  
  for(const z of [13,27,41])solto('Pia',3,[53.2,13.2,z],Y,1); // por baixo, na bancada; a base do cooktop só pousa nela
  for(const z of [10,28,46])solto('Pia',3,[53.2,45.2,z],X);for(const y of [45.2,47.8])solto('Pia',PF,[54.1,y,0],Z,1);
  for(const y of [77.5,82.5])solto('Gavetas e cooktop',3,[60,y,0],Z,1)} // travessa de trás no fundo, na ponta sem lateral
 for(const y of [24,45,76])if(comCanto&&!BL){solto('Réguas',PF,[53.2,y,5.9],X,1);solto('Réguas',PF,[63.8,y+3,5.9],neg(X))} // calço do vão: primeiro por dentro da pia, na bancada; depois pelo gaveteiro, sem as gavetas
 for(const y of [24,50,76]){solto('Canto',3,[270.3,y,53.2],Z);if(BL)continue;solto('Réguas',PF,[55.9,y,55],Z,1);
  if(comCanto)solto('Réguas',3,[53.2,y,59.4],X);else{canton('Réguas','balcao',[60.5,y-1,53.8,1.5,1.5,1.2]);canton('Réguas','balcao',[53.8,y-1,60.5,1.2,1.5,1.5])}}
 for(const y of [c.cook==='esq'&&comCanto?38:31.5,64.5])for(const z of [85.5,118.5])solto('Pia',3,[5.45,y,z],neg(X),1); // tampa da janela do esgoto
 for(const u of [276.5])for(const y of [16.8,81.7])canton('Canto','balcao',[u,y,53.8,1.5,1.5,1.2]);
 // ---- aéreos
 // Sarrafo na parede: duas tiras de MDF 6 mm, 12 × 70 mm (sai da sobra da chapa), dentro do vão de trás da caixa: a travessa de fixação pousa nele. Fica lá para sempre, escondido.
 const SR='Sarrafos dos aéreos';
 const sarrafo=(nome,loc,u,comp,h,us)=>{const n=nome[0].toLowerCase()+nome.slice(1);
  for(const k of [0,1])solta(SR,'Sarrafo, '+n+(k?' · 2ª tira':''),comp,7,loc.b(u,h-E-17,k*.6,comp,7,.6),'tira',neg(loc.frente),loc.frente,{esp:6});
  for(const x of us)obra(SR,'moldura','bucha8',5,loc.b(x,h-E-13.5,1.2,0,0,0).slice(0,3),neg(loc.frente),.5)};
 function movel(nome,loc,W,h,d=D,paredeU=[8,W-8]){
  mods.push({nome,chave:nome,grupo:'aereo',med:[W,h,d],frente:loc.frente});const I=W-2*E;
  const p=(n,C,L,u,y,w,a,hh,cc,mat='caixa',esp=18)=>pecas.push({mod:nome,grupo:'aereo',nome:n,C:r1(C),L:r1(L),esp,box:loc.b(u,y,w,a,hh,cc),mat,manual:false});
  const cx=(tipo,u,y,w,a,hh,cc)=>ferr.push({mod:nome,grupo:'aereo',tipo,box:loc.b(u,y,w,a,hh,cc)});
  const pt=(u,y,w)=>loc.b(u,y,w,0,0,0).slice(0,3);
  const cil=(tipo,dd,comp,e,u,y,w)=>ferr.push({mod:nome,grupo:'aereo',tipo,d:dd,comp,eixo:loc.eixo[e],c:pt(u,y,w)});
  const junta=(k,f,s,y,w)=>k==='S'?cil('parafuso',.4,PF,'u',f+s*PF/2,y,w):cil('cavilha',.8,3,'u',f+s*(E+.4),y,w);
  const [n1,n2]=loc.esp?['esquerda','direita']:['direita','esquerda'],A=d-2.45;
  p('Base',I*10,d*10,E,0,0,I,E,d);p('Lateral '+n1,h*10,d*10,0,0,0,E,h,d);p('Tampo',I*10,d*10,E,h-E,0,I,E,d);
  p('Travessa de fixação',I*10,100,E,h-E-10,0,I,10,E);
  // 0,5 mm de folga em cada rasgo, para a caixa fechar
  p('Fundo',(h-2.2)*10,(I+1.4)*10,E-.7,1.1,1.85,I+1.4,h-2.2,F6,'fundo',6);
  p('Lateral '+n2,h*10,d*10,W-E,0,0,E,h,d);
  for(const [f,s] of [[0,1],[W,-1]]){
   for(const y of [E/2,h-E/2])for(const [w,k] of [[3.7,'S'],[5.7,'K'],[A/2+1,'K'],[A-5.7,'K'],[A-3.7,'S']])junta(k,f,s,y,d-w);
   for(const [e,k] of [[2.2,'K'],[7.8,'S']])junta(k,f,s,h-E-e,E/2);
  }
  for(const u of W>45?[W*.3,W*.7]:[W/2])cil('parafuso',.4,PF,'y',u,h-PF/2,E/2); // tampo na travessa
  // Parede: parafuso 6×90 com bucha 10, por dentro do armário. Atravessa o fundo e a travessa.
  for(const u of paredeU)obra(nome,'aereo','parede',9,pt(u,h-E-5,2.5),loc.v(0,0,-1),.6);
  sarrafo(nome,loc,E+.5,I-1,h,paredeU);
  return {W,h,d,I,nome,loc,p,cx,cil,pt,
   porta(n,larg,u,ladoA){const C=h*10-41,y=h-.3-C/10;
    p('Porta '+n,C,larg*10,u,y,d+.2,larg,C/10,E,'frente');cx('puxador',u,y-3.4,d+.2,larg,3.4,E);
    const q=C>=350?10:6;for(const v of [y+q,h-.3-q])cil('dobradica',3.5,1.25,'w',ladoA?u+2.15:u+larg-2.15,v,d+.2+.625)},
   basculante(){const C=h*10-41,y=h-.3-C/10,larg=W-.6;
    p('Porta basculante',C,larg*10,.3,y,d+.2,larg,C/10,E,'frente');cx('puxador',.3,y-3.4,d+.2,larg,3.4,E);
    for(const u of [10.3,W-10.3])cil('dobradica',3.5,1.25,'w',u,h-.3-2.15,d+.2+.625);
    const kg=C*larg/1e5*KG[18];cx('pistao',E,h-25.6,d-9.5,1.2,18,1.2);ferr.at(-1).forca=[60,80,100,120,150,180].find(n=>n>=kg*9.81*(C/2000)/.098)||200},
   prateleira(y=h/2,recuo=1){const fp=cookE&&!BL?.2:0,L=I-fp,P=A-.6-recuo;p('Prateleira',L*10,P*10,E+fp/2,y,2.65,L,E,P); // 1 mm de folga de cada lado, menos quando é parafusada
    if(BL)for(const [f,s] of [[0,1],[W,-1]])for(const w of [8,22])junta('S',f,s,y+E/2,w); // por fora, escareado: o vizinho, a moldura ou a parede escondem
    else for(const u of [E,W-E-1.5])for(const w of [6,A-3])cx('cantoneira',u,y-1.5,w,1.5,1.5,1.2)},
   // ripa em pé sob a borda da frente da prateleira, para vão de uns 62: presa pelas laterais, por fora, e pela prateleira, por cima
   ripa(y=h/2,recuo=1){const w0=2.65+A-.6-recuo-E,w=w0+E/2;p('Ripa da frente',I*10,50,E,y-5,w0,I,5,E);pecas.at(-1).frente=neg(Y);
    const ob=(u,yy,dd)=>{obra(nome,'aereo','longo',PF,pt(u,yy,w),dd);ferr.at(-1).banca=true};
    for(const q of [3,.9]){ob(0,y-q,loc.v(1,0,0));ob(W,y-q,loc.v(-1,0,0))}if(BL)for(const u of [.25,.75]){cx('cantoneira',E+I*u,y-1.5,w0-1.2,1.5,1.5,1.2);ferr.at(-1).obra=true}else for(const u of [.12,.37,.63,.88])ob(E+I*u,y+E,neg(Y))}};
 }
 const nome2=l=>l.esp?['esquerda','direita']:['direita','esquerda'];
 // a e b: até a borda. Com vizinho, meia fresta (1,5) de cada um; com moldura ou parede, 3 mm
 const V=BL?.15:.3,duas=(m,a=.3,b=.3)=>{const w=(m.W-a-b-.3)/2,[x,z]=nome2(m.loc);m.porta(x,w,a,true);m.porta(z,w,m.W-b-w,false)};
 // peça solta: moldura e réguas. para = lado dos armários (face escondida).
 const solta=(mod,n,C,L,box,mat,para,frente,mais={})=>{pecas.push({mod,grupo:'moldura',nome:n,C:r1(C*10),L:r1(L*10),esp:18,box,mat,para,frente,manual:false,...mais})};
 const grupoM=(nome,frente,med)=>mods.push({nome,chave:nome,grupo:'moldura',med,frente});
 // chapa da moldura; em 36 mm entram as réguas de engrosso (ou outra chapa inteira, onde os dois lados aparecem)
 function chapa(mod,n,loc,[u,y,w,a,h,cc],eixo,fora,dupla){
  const comp=eixo==='y'?a:h,cx=(du,dy,dw,aa,hh,c2)=>loc.b(u+du,y+dy,w+dw,aa,hh,c2),para=eixo==='y'?[0,-fora,0]:loc.eixo.u==='z'?[0,0,-fora]:[-fora,0,0];
  const poe=(nn,off,larg,dw)=>solta(mod,nn,comp,larg,eixo==='y'?cx(0,off,dw,a,E,larg):cx(off,0,dw,E,h,larg),'moldura',para,loc.frente);
  if(t<2){poe(n,0,cc,0);return}
  poe(n,fora>0?E:0,cc,0);const o=fora>0?0:E;
  if(dupla||cc<=RC)poe(n+' · 2ª chapa',o,cc,0);else{poe(n+' · engrosso da frente',o,7,cc-7);poe(n+' · engrosso de trás',o,7,0)}
 }
 // Os armários vão antes e a moldura encosta neles: sem folga. O que sobrar na largura sai na régua da parede.
 const FA=0,FL=0,Hc=H;
 // 1. canto em L, igual ao módulo Aéreo L 2 portas da central: só peças retas, tudo emendado no canto. As duas portas giram nas pontas.
 const VAO=81,XD=107,XC=XD+VAO,WC=64,XP=XC+WC,WP=285-3-XP,PT=D+2.2,Xg=XD-t-FL,Ze=167-t-FL,xL=r1((Xg-.15+PT)/2),zL=r1((Ze/3+PT-.15)*.75),cookE=c.cook==='esq',XDn=cookE?xL:XD,MEIO=102.2,WD=cookE?r1(2*(MEIO-xL)):VAO,XG=cookE?xL+WD:xL,n=cookE?XC-XG:Xg-xL,cq='Aéreo do canto';
 const canto=(()=>{const h=Hc,I=xL-E,K=zL-E,B=(x,y,z,a,b,c)=>[x,y0+y,z,a,b,c],P=BL?27.5:28,zp=2.65+P,q=(nome,C,L,box,mais={})=>pecas.push({mod:cq,grupo:'aereo',nome,C:r1(C*10),L:r1(L*10),esp:18,box,mat:'caixa',manual:false,...mais}),fx={frente:X};
  mods.push({nome:'Aéreo do canto em L',chave:cq,grupo:'aereo',med:[xL,h,zL],frente:Z,emL:true});
  q('Base',I,D,B(0,0,0,I,E,D));q('Base y',K-D,D,B(0,0,D,D,E,K-D),fx);q('Lateral direita',h,D,B(I,0,0,E,h,D));q('Tampo',I,D,B(0,h-E,0,I,E,D));q('Tampo y',K-D,D,B(0,h-E,D,D,E,K-D),fx);
  q('Travessa de fixação',I,10,B(0,h-E-10,0,I,10,E));q('Travessa de reforço',I,9,B(0,E,0,I,9,E));
  q('Fundo',h-2.2,I-1.15,B(1.85,1.1,1.85,I-1.15,h-2.2,F6),{esp:6,mat:'fundo'});
  // Na parede da pia, igual aos outros: fundo de 6 mm recuado e vão de 18 mm atrás. Dois reforços em pé ligam base e tampo: um no canto, outro em cima da emenda.
  q('Fundo do lado da pia',h-2.2,K+.7-D,B(1.85,1.1,D,F6,h-2.2,K+.7-D),{esp:6,mat:'fundo',...fx}); // a central só faz um rasgo por peça, no comprimento: no trecho da base que corre pelo fundo, o de 6 mm vai sem rasgo, preso nos reforços
  q('Fundo do canto',h-2*E,D-2.45,B(1.85,E,2.45,F6,h-2*E,D-2.45),{esp:6,mat:'fundo',...fx});
  q('Reforço do canto',h-2*E,8,B(0,E,E,E,h-2*E,8),fx);q('Reforço da emenda',h-2*E,10,B(0,E,D-5,E,h-2*E,10),fx);q('Travessa de fixação do lado',K-D-5,10,B(0,h-E-10,D+5,E,10,K-D-5),fx);
  q('Lateral esquerda',h,D,B(0,0,K,D,h,E),fx);
  q('Prateleira',I-2.65-(cookE&&!BL?.1:0),P,B(2.65,h/2,2.65,I-2.65-(cookE&&!BL?.1:0),E,P));q('Prateleira y',K-zp-(cookE&&!BL?.1:0),P,B(2.65,h/2,zp,P,E,K-zp-(cookE&&!BL?.1:0)),fx);
  const cil=(tipo,d,comp,eixo,x,y,z)=>ferr.push({mod:cq,grupo:'aereo',tipo,d,comp,eixo,c:[x,y0+y,z]}),EI={x:0,y:1,z:2};
  const jt=(k,eixo,f,s,c)=>{const v=[...c],i=EI[eixo];v[i]=f+s*(k==='S'?PF/2:E+.4);k==='S'?cil('parafuso',.4,PF,eixo,...v):cil('cavilha',.8,3,eixo,...v)},mf=(eixo,x,y,z)=>cil('minifix',.8,4.4,eixo,x,y,z);
  const W=[[3.7,'S'],[5.7,'K'],[15.8,'K'],[23.8,'K'],[25.8,'S']];
  for(const y of [E/2,h-E/2]){for(const [w,k] of W){jt(k,'x',xL,-1,[0,y,D-w]);jt(k,'z',zL,-1,[D-w,y,0])}for(const x of [6,16,26])mf('z',x,y,D)}
  for(const [y,k] of [[E+2.2,'K'],[E+6.8,'S'],[h-E-2.2,'K'],[h-E-6.8,'S']])jt(k,'x',xL,-1,[0,y,E/2]);
  for(const [y,k] of [[h-E-2.2,'K'],[h-E-7.8,'S']])jt(k,'z',zL,-1,[E/2,y,0]);
  for(const [f,s] of [[0,1],[h,-1]]){for(const z of [4,7.8,29,35,...(f?[D+12,K-7]:[])])jt('S','y',f,s,[E/2,0,z]);for(const x of [xL*.3,xL*.7])jt('S','y',f,s,[x,0,E/2])}
  for(const x of [9,23])mf('z',x,h/2+E/2,zp);
  const ct=(x,z,a=1.5,c=1.2)=>ferr.push({mod:cq,grupo:'aereo',tipo:'cantoneira',box:B(x,h/2-1.5,z,a,1.5,c)});
  if(BL){const y=h/2+E/2;for(const w of [8,22]){jt('S','x',xL,-1,[0,y,w]);jt('S','z',zL,-1,[w,y,0])}
   for(const z of [6,28,34]){obra(cq,'aereo','m50',5,[0,y0+y,z],X);ferr.at(-1).banca=true}} // por trás, nos dois reforços
  else{for(const z of [4,26])ct(I-1.5,z);for(const z of [5,cookE?27.4:28,33])ct(2.45,z);for(const x of [6,26])ct(x,K-1.5,1.2,1.5)}
  // Ripa em pé sob a emenda das prateleiras: vai do reforço da emenda à lateral e tira a barriga do bico de dentro do L, que não tem apoio.
  if(cookE){const w=zp-E/2,yr=y0+h/2;q('Ripa da prateleira',I-2.45,5,B(2.45,h/2-5,zp-E,I-2.45,5,E),{frente:neg(Y)});
   for(const y of [yr-4.1,yr-2]){obra(cq,'aereo','longo',PF,[xL,y,w],neg(X));ferr.at(-1).banca=true;obra(cq,'aereo','m50',5,[0,y,w],X);ferr.at(-1).banca=true}
   if(BL)for(const x of [15,34,53]){ct(x,zp-E-1.2);ferr.at(-1).obra=true}else for(const x of [15,30,45,60]){obra(cq,'aereo','longo',PF,[x,yr+E,w],neg(Y));ferr.at(-1).banca=true}}
  // Coluna em L no encontro das portas, como a dos balcões: atrás da fresta aparece ela, e não o armário por dentro. 4 cm à vista de cada lado, da cor das portas.
  if(BL){const X=4,a=D-E;q('Coluna do canto',h-2*E,E+X,B(a,E,a,E+X,h-2*E,E),{mat:'frente'});q('Coluna do canto y',h-2*E,X,B(a,E,D,E,h-2*E,X),{mat:'frente',...fx});
   for(const [f,s] of [[0,1],[h,-1]]){for(const x of [a+1.3,a+4.4])jt('S','y',f,s,[x,0,D-E/2]);jt('S','y',f,s,[D-E/2,0,D+2.2])}
   for(const y of [10,45,60]){obra(cq,'aereo','longo',PF,[D-E/2,y0+y,a],Z);ferr.at(-1).banca=true} // uma na outra, por dentro
   for(const y of [h/2-3.8,h/2-1.6]){obra(cq,'aereo','uniao',3,[D-E/2+.3,y0+y,zp-E],Z);ferr.at(-1).banca=true}} // a ripa da prateleira segura o meio dela
  for(const x of [8,xL/2,xL-8])obra(cq,'aereo','parede',9,[x,y0+h-E-5,2.5],neg(Z),.6);for(const z of [40,61])obra(cq,'aereo','parede',9,[2.5,y0+h-E-5,z],neg(X),.6);
  sarrafo(cq,fundo(0,y0),2.3,I-2.8,h,[8,xL/2,xL-8]);sarrafo(cq+', lado da pia',esq(0,y0),D+7,K-D-7.5,h,[D+11,61]);
  const C=h*10-41,y=h-.3-C/10,wa=xL-V-PT,wb=zL-V-PT,pux=b=>ferr.push({mod:cq,grupo:'aereo',tipo:'puxador',box:b});
  q('Porta direita',C/10,wa,B(PT,y,D+.2,wa,C/10,E),{mat:'frente'});pux(B(PT,y-3.4,D+.2,wa,3.4,E));q('Porta esquerda',C/10,wb,B(D+.2,y,PT,E,C/10,wb),{mat:'frente',frente:X});pux(B(D+.2,y-3.4,PT,E,3.4,wb));
  for(const v of [y+10,h-10.3]){cil('dobradica',3.5,1.25,'z',xL-V-2.15,v,D+.2+.625);cil('dobradica',3.5,1.25,'x',D+.2+.625,v,zL-V-2.15)}
  return {h}})();
 const gav=movel('Aéreo das gavetas',fundo(XG,y0),n,Hc,D,cookE?[n-15.4,n-5.9]:[7,n-12]);gav.prateleira();
 // cookE: o armário do depurador encolhe até o meio das portas cair no meio das de baixo, do cooktop e do depurador (102,2); a sobra vem para este, que ganha duas portas. A que encosta na coluna para a 90°, com limitador.
 if(cookE){duas(gav,V);pecas.find(p=>p.mod===gav.nome&&p.nome==='Porta esquerda').limite=90}else gav.porta('direita',n-.45,.15,false);
 const HD=HOOD[cookE?'esq':'dir'][1],HC=r1(Math.max(30,y1-t-HD-Math.min(Math.max(y0-t,157.5),167.5))),yk=y1-HC,HCd=cookE?Hc:HC,yc=y1-HCd,VD=WD-FL,dep=movel('Aéreo do depurador',fundo(XDn,yc),VD,HCd,D,cookE?[5.4,17,31,48]:[5,12,VD-12,VD-5]); // nada no meio: ali descem o fio da tomada e os dois tubos
 // Porta que abre para cima só quando dá para alcançá-la aberta. Se são duas, a da coluna para a 90°, com limitador.
 const sobeDep=!cookE&&HC<=44&&y1<=216;if(sobeDep)dep.basculante();else{duas(dep,V,V);if(cookE){dep.prateleira();dep.ripa()}else pecas.find(p=>p.mod===dep.nome&&p.nome==='Porta esquerda').limite=90}
 if(!cookE)dep.cil('passagem',5,E,'y',VAO-12-FL/2,E/2,8);
 // 2. coluna do micro-ondas, mais funda, com nicho de moldura. Prateleira 10 cm acima dele e a 10 da parede, para o ar quente subir por trás; o armário desce até a linha do armário do depurador
 const Wi=WC-2*t,ys=yn+MICRO[1]+10,ATRAS=10,abre=yk-t-ys-E>=12,HK=abre?HC:cookE?Math.min(45,Math.max(34,y1-yn-MICRO[1]-15)):Math.max(34,y1-yn-MICRO[1]-30),col=movel('Coluna do micro-ondas',fundo(XC+t,y1-HK),Wi,HK,DC,[8,Wi/2,Wi-8]);duas(col);if(cookE)pecas.find(p=>p.mod===col.nome&&p.nome==='Base').mat='frente'; // é o teto do nicho: aparece de baixo

 // 3. ponta direita do fundo, com 3 cm até a parede, fechados por uma régua aparada na obra
 const pon=movel('Aéreo da ponta',fundo(XP+FL/2,y0),WP-FL/2,Hc,D,[12,WP-6.5]);pon.prateleira();pon.porta('esquerda',WP-FL/2-.6,.3,false);
 const limitaPonta=()=>{const p=pecas.find(p=>p.mod===pon.nome&&/^Porta/.test(p.nome));if(cookE&&p)p.limite=90}; // a 96° ela bate na parede
 // 4. parede da pia: furos longe da torneira, da tomada e do rejunte
 const L=(Ze-zL)/3,pia=[[zL,L,[71,84]],[zL+L,2*L,[120,140,157.5]]].map(([z0,w,fz],i)=>{const m=movel('Aéreo da pia '+(i+1),esq(z0,y0),w,Hc,D,fz.map(z=>z-z0));m.prateleira();if(i&&cookE)m.ripa();i?duas(m,V):m.porta('direita',BL?w-.3:w-.45,.15,false);return m});
 // 5. em cima da geladeira, com 8 cm de folga: fundo, por isso 4 buchas
 const HG=r1(Math.min(45,Math.max(25,y1-t-c.gel-8.2))),yg=y1-HG,gel=movel('Aéreo da geladeira',dir(83+t,yg),82-2*t,HG,DC,[6,28,52,76-2*t+1.6]);duas(gel);
 // ---- réguas de canto e de parede
 const rg='Réguas dos aéreos',f0=fundo(0,y0),F=fundo(0),P=esq(0),G=dir(0),m35='longo';
 grupoM(rg,Z,[3,H,1.8]);
 solta(rg,'Régua da parede',Hc,7,f0.b(282,0,D+.2,3,Hc,E),'frente',neg(Z),Z,{aparar:'Vem com 70 mm para aparar na obra, no vão que sobrar até a parede (uns 30). Corte o lado da parede e prenda no apoio com cantoneiras.'});
 solta(rg,'Apoio da régua da parede',Hc,6,f0.b(282,0,D-6,E,Hc,6),'caixa',neg(X),Z);
  for(const y of [10,35,60])ferr.push({mod:rg,grupo:'moldura',tipo:'cantoneira',box:[283.8,y0+y,D-1.3,1.2,1.5,1.5],obra:true});
 for(const y of [24,47])obra(rg,'moldura','moldura',3,[282-E,y0+H*y/70,D-3],X);
 // Em cima e embaixo do mesmo vão, uma régua solta em cada, como a da frente, com apoio próprio na lateral do aéreo da ponta.
 const SOLTAS=BL&&t<2;
 if(SOLTAS){
  const ap={aparar:'Vem com 70 mm para aparar na obra, no vão que sobrar até a parede (uns 30). Corte o lado da parede.'};
  solta(rg,'Régua de baixo da parede',Df,7,[282,y0-t,0,3,E,Df],'frente',Y,Z,{...ap});solta(rg,'Apoio da régua de baixo',25,6,[282,y0,1,E,6,25],'caixa',neg(X),neg(Y));
  solta(rg,'Régua de cima da parede',Df,7,[282,y1,0,3,E,Df],'frente',neg(Y),Z,{...ap});solta(rg,'Apoio da régua de cima',25,6,[282,y1-6,1,E,6,25],'caixa',neg(X),Y);
  for(const z of [5,18,D+.2-1.5])ferr.push({mod:rg,grupo:'moldura',tipo:'cantoneira',box:[283.8,y0,z,1.2,1.5,1.5],obra:true}); // a da frente junta a de baixo com a da frente
  for(const z of [6,20]){for(const y of [y0+4.6,y1-4.6])obra(rg,'moldura','moldura',3,[282-E,y,z],X);obra(rg,'moldura','moldura',3,[282.9,y1+E,z],neg(Y))}
 }
 // ---- moldura. Vai depois dos armários, parafusada por dentro deles. Em cima basta uma régua de 12 cm na frente: o resto ninguém vê.
 grupoM(SR,Z,[285,7,1.2]);const RC=12;
 const mf='Moldura do fundo',mp='Moldura da pia',mc='Moldura da coluna',mg='Moldura da geladeira',yb=y0-t,HL=y1+t-(yn-t);
 grupoM(mf,Z,[285,H+2*t,Df]);grupoM(mp,X,[167-Df,H+2*t,Df]);grupoM(mc,Z,[WC,HL,Dc]);grupoM(mg,neg(X),[82,HG+2*t,Dc]);
 chapa(mf,'Régua de cima',F,[Df-RC,y1,Df-RC,XC-Df+RC,t,RC],'y',1);
 if(cookE)chapa(mf,'Chapa de baixo',F,[.3,yb,0,XC-.3,t,Df],'y',-1); // tudo na mesma altura: uma chapa só, do canto à coluna, com o depurador preso embaixo
 else{chapa(mf,'Chapa de baixo',F,[.3,yb,0,XD-t-.3,t,Df],'y',-1);
 chapa(mf,'Lateral do depurador',F,[XD-t,yb,0,t,H+t,Df],'u',1,true);
 chapa(mf,'Chapa em cima do depurador',F,[XD+.05,yc-t,0,VAO-.1,t,Df],'y',-1)}
 if(!cookE)ferr.push({mod:mf,grupo:'moldura',tipo:'passagem',d:5,comp:t,eixo:'y',c:[XDn+VAO-12,yc-t/2,8]});
 chapa(mf,'Régua de cima da ponta',F,[XP,y1,Df-RC,(SOLTAS?282:285)-XP,t,RC],'y',1);
 chapa(mf,'Chapa de baixo da ponta',F,[XP,yb,0,(SOLTAS?282:285)-XP,t,Df],'y',-1);
 chapa(mc,'Lateral da coluna, lado do depurador',F,[XC,yn-t,0,t,HL,Dc],'u',-1,true);
 chapa(mc,'Lateral da coluna, lado da ponta',F,[XP-t,yn-t,0,t,HL,Dc],'u',1,true);
 chapa(mc,'Régua de cima da coluna',F,[XC+t,y1,Dc-RC,Wi,t,RC],'y',1);
 // cookE: o piso para na frente da travessa, que desce até o nível dele e é PASSA mais curta. Sobra um vão de 6 × 1,8 cm no canto de trás para a canaleta subir, sem recorte.
 const PASSA=6,wt=cookE?Wi-PASSA:Wi;
 chapa(mc,'Piso do nicho',F,[XC+t,yn-t,cookE?E:0,Wi,t,cookE?Dc-E:Dc],'y',-1,true);
 solta(mc,'Travessa do nicho',wt,10,F.b(XC+t,cookE?yn-t:yn,0,wt,10,E),'moldura',Z,Z);
 if(abre){chapa(mc,'Chapa de baixo da coluna',F,[XC+t,y1-HK-t,0,Wi,t,Dc],'y',-1);solta(mc,'Prateleira do nicho',Wi,Dc-ATRAS,F.b(XC+t,ys,ATRAS,Wi,E,Dc-ATRAS),'moldura',neg(Y),Z);
  for(const [u,d] of [[XC,X],[XP,neg(X)]])for(const w of [16,40])obra(mc,'moldura',t<2?m35:'m50',t<2?PF:5,[u,ys+E/2,w],d);ferr.slice(-4).forEach(f=>f.banca=true)} // antes de subir a coluna: depois os vizinhos tapam
 chapa(mp,'Régua de cima',P,[Df,y1,Df-RC,167-t-Df,t,RC],'y',1);
 chapa(mp,'Chapa de baixo',P,[Df,yb,0,167-t-Df,t,Df],'y',-1);
 chapa(mp,'Lateral da porta',P,[167-t,yb,0,t,H+2*t,Df],'u',1);
 chapa(mg,'Lateral do lado do canto',G,[83,yg-t,0,t,HG+2*t,Dc],'u',-1);
 chapa(mg,'Lateral do lado da porta',G,[165-t,yg-t,0,t,HG+2*t,Dc],'u',1);
 chapa(mg,'Régua de cima',G,[83+t,y1,Dc-RC,82-2*t,t,RC],'y',1);
 chapa(mg,'Chapa de baixo',G,[83+t,yg-t,0,82-2*t,t,Dc],'y',-1);
 // Tudo por dentro das caixas. Só na coluna e na geladeira, montadas no chão, a régua de cima entra por fora.
 const baixoY=neg(Y),comp=t<2?3:5,tipoC=t<2?'moldura':'m50';
 const emCima=(mod,m,us=[m.W*.22,m.W*.78],wf=m.d-3)=>{for(const u of us)for(const w of [wf-5,wf])obra(mod,'moldura',tipoC,comp,m.pt(u,m.h+t,w),baixoY)};
 const emBaixo=(mod,m,us=[m.W*.22,m.W*.78],deFora)=>{for(const u of us)for(const w of [5,m.d-3])deFora?obra(mod,'moldura',tipoC,comp,m.pt(u,-t,w),Y):obra(mod,'moldura','moldura',3,m.pt(u,E,w),baixoY)};
 const porDentro=(mod,m,us=[m.W*.22,m.W*.78])=>{for(const u of us)for(const w of BL?[m.d-5]:[m.d-7,m.d-3])obra(mod,'moldura','moldura',3,m.pt(u,m.h-E,w),Y)};
 porDentro(mf,gav,cookE?undefined:[n/2]);porDentro(mf,dep,cookE?undefined:[22,VAO-22]);porDentro(mf,pon);emCima(mc,col);porDentro(mp,pia[0],[L/2]);porDentro(mp,pia[1]);emCima(mg,gel);
 for(const [x,z] of [[14,5],[xL-14,5],[14,29],[xL-14,29]])obra(mf,'moldura','moldura',3,[x,y0+E,z],baixoY);for(const [x,z] of [[5,44],[29,44],[5,zL-8],[29,zL-8]])obra(mp,'moldura','moldura',3,[x,y0+E,z],baixoY);
 obra(mf,'moldura','moldura',3,[xL-14,y0+Hc-E,29],Y);obra(mp,'moldura','moldura',3,[29,y0+Hc-E,zL-14],Y);
 // minifix: haste na borda, tambor na face escondida
 const mx=(mod,eixo,...c)=>ferr.push({mod,grupo:'moldura',tipo:'minifix',d:.8,comp:4.4,eixo,c}),yB=y0-E/2,yT=y1+E/2;
 // só no encontro das duas paredes: embaixo e em cima o L sobe já unido
 if(t<2){for(const w of [8,26])mx(mp,'z',w,yB,Df);for(const w of [25,31])mx(mp,'z',w,yT,Df)}
 emBaixo(mf,gav,cookE?undefined:[n/2]);emBaixo(mf,dep,cookE?undefined:[22,VAO-26]);emBaixo(mf,pon);emBaixo(mp,pia[0],[L/2]);emBaixo(mp,pia[1]);emBaixo(mg,gel,undefined,true);if(abre)emBaixo(mc,col);
 // laterais: longe do calço da dobradiça e da prateleira
 const lateral=(mod,m,ladoB,ps)=>{for(const [y,w] of ps)obra(mod,'moldura','moldura',3,m.pt(ladoB?m.W-E:E,y,w),m.loc.v(ladoB?1:-1,0,0))};
 // União dos aéreos, só nesta versão: dois 4,0×30 por divisa, logo abaixo da prateleira. Onde há ripa, ela os esconde.
 const unir=(mod,grupo,tipo,m,ladoB)=>{for(const w of [6,24.5])obra(mod,grupo,tipo,3,m.pt(ladoB?m.W-E:E,m.h/2-3.6,w),m.loc.v(ladoB?1:-1,0,0))};
 const meio=m=>[[m.h*.34,5],[m.h*.68,5],[m.h*.34,m.d-3],[m.h*.68,m.d-3]],baixa=m=>[[6,5],[m.h-7,5],[m.h*.57,m.d-3]],hood=[[6,9],[HCd-8,9],[6,24],[HCd*(cookE?.62:.53),24]]; // fora da linha dos parafusos do vizinho, que mordem a mesma chapa do outro lado
 if(BL)unir(mc,'moldura','moldura',gav,true);else if(cookE)lateral(mc,gav,true,hood);else{lateral(mf,gav,true,meio(gav));lateral(mf,dep,false,hood);lateral(mc,dep,true,hood)}lateral(mc,col,false,baixa(col));lateral(mc,col,true,baixa(col).map(([y,w],i)=>[y,i<2?9:w]));
 if(BL){unir(mc,'moldura','moldura',pon,false);if(t<2){unir(mp,'moldura','moldura',pia[1],true);lateral(mp,pia[1],true,[[7,15],[pia[1].h-9,15]])}else lateral(mp,pia[1],true,meio(pia[1]))}else{lateral(mc,pon,false,meio(pon));lateral(mp,pia[1],true,meio(pia[1]))}lateral(mg,gel,false,baixa(gel));lateral(mg,gel,true,baixa(gel));
 for(const u of [XC+t,XP-t])for(const w of [6,DC/2,DC-6])ferr.push({mod:mc,grupo:'moldura',tipo:'cavilha',d:.8,comp:3,eixo:'x',c:[u+(u<200+t?.4:-.4),yn-E/2,w]});
 for(const u of [12,WC/2,WC-12]){if(cookE){obra(mc,'moldura',m35,PF,[XC+u,yn-t+E/2,0],Z);ferr.at(-1).banca=true}else obra(mc,'moldura',t<2?m35:'m50',t<2?PF:5,[XC+u,yn-t,E/2],Y);obra(mc,'moldura','parede',9,[XC+u,yn+(cookE?4:6),E],neg(Z),.6)}
 if(BL)for(const z of [8,36])for(const x of [XC+t,XP-t-1.5])ferr.push({mod:mc,grupo:'moldura',tipo:'cantoneira',box:[x,yn,z,1.5,1.5,1.2],obra:true}); // piso do nicho sem cola: escondidas ao lado do micro-ondas
 limitaPonta();
 // união entre caixas vizinhas
 if(BL){for(const m of [dep,...pia])unir(m.nome,'aereo','uniao',m,false);unir(dep.nome,'aereo','uniao',dep,true)}else for(const [m,ps] of [...(cookE?[[dep,meio(dep)]]:[]),[gav,meio(gav)],[pia[0],meio(pia[0])],[pia[1],meio(pia[1])]])for(const [y,w] of ps)obra(m.nome,'aereo','uniao',3,m.pt(E,y,w),m.loc.v(-1,0,0));
 // ---- eletros e folgas
 const yd=yc-t-HD,HW=HOOD[cookE?'esq':'dir'],eletros={depurador:[cookE?r1(MEIO-HW[0]/2):XD+(VAO-HW[0])/2,yd,0,...HW],micro:[XC+(WC-MICRO[0])/2,yn,Dc-MICRO[2],...MICRO],geladeira:[205,0,98,80,c.gel,63]};
 const lat=(Wi-MICRO[0])/2,sobe=abre?10:y1-HK-yn-MICRO[1];
 if(cookE){const v=r1(yd-GRANITO-VIDRO);if(v<70||v>85)avisos.push(`Do cooktop ao depurador ficam ${num(v)} cm. O manual do Suggar Slim pede de 70 a 85: ${v<70?'suba':'baixe'} os aéreos.`)}
 else if(yd-GRANITO<60||yd-GRANITO>90)avisos.push(`Do granito ao depurador ficam ${num(yd-GRANITO)} cm. O manual do Atlas pede de 60 a 90: ${yd-GRANITO<60?'suba':'baixe'} os aéreos.`);
 if(sobe<8)avisos.push(`Só ${num(sobe)} cm livres em cima do micro-ondas: baixe o piso dele ou aumente os aéreos.`);
 if(yn-t-GRANITO<28)avisos.push(`Entre o granito e a coluna do micro-ondas ficam ${num(yn-t-GRANITO)} cm. Fica difícil usar a bancada ali.`);
 const fg=yg-t-c.gel;if(fg<5)avisos.push(`Só ${num(fg)} cm entre a geladeira e o armário de cima. Deixe a folga do manual, em geral 5 a 10 cm.`);
 const ft=c.teto-y1-t;if(ft<0)avisos.push(`A moldura passa do friso do teto em ${num(-ft)} cm.`);else if(ft<2)avisos.push(`Só ${num(ft)} cm até o friso: a régua de cima não entra.`);
 if(yb-GRANITO<50)avisos.push(`Entre o granito e os aéreos ficam ${num(yb-GRANITO)} cm. O comum é de 50 a 60.`);
 // Sobra para acertar na parede (p.aparar): só nas três réguas do vão da geladeira e no fechamento do canto. A moldura vem na medida exata.
 const m={cfg:c,pecas,ferr,mods,eletros,avisos,med:{linha:r1(y1-E-10),y0,y1,t,yc,yd,yg,yn,Df,Dc,n,L,Wi,xL,zL,ft,fg,yb,XD:XDn,cookE,cookX:cookE?74.7:119.5,XC,XP,VAO,HK,HC:HCd,HG,lat,sobe,ys,abre,sobeDep,comCanto,BL}};
 detalha(m);marcaPassos(m);m.obra=paraObra(m);return m;
}

// ---------- ordem de montagem. sel = peças que entram; vem = por onde entram (f frente, c cima, b baixo, d diagonal do canto)
const deMod=(...n)=>p=>n.includes(p.mod),ePorta=p=>/^(Porta|Frente)/.test(p.nome),semPorta=f=>p=>f(p)&&!ePorta(p),nada=()=>false;
const comeca=(mod,...ns)=>p=>p.mod===mod&&ns.some(n=>p.nome.startsWith(n));
export const JUNTO=[
 ['Confira a parede','Risque o nível nas três paredes. Marque o cano da torneira e o fio da tomada: ali não se fura.',[]],
 ['Balcão da pia',m=>m.med.BL?'É o primeiro, encostado no canto, sem as portas. Leve já com a ripa do piso parafusada embaixo da base, sobrando 3,5 cm para fora: é nela que o balcão do cooktop pousa. Nivele nos 7 pés, com duas pessoas: um fica embaixo da coluna da quina e outro embaixo do montante. Parafuse os dois por baixo antes de pôr esses pés: eles cobrem os parafusos.':m.med.comCanto?'É o primeiro, encostado no canto: depois das gavetas ele não entra. Leve já com o calço do vão parafusado, por dentro do armário do canto. Nivele nos 7 pés, com duas pessoas: um fica embaixo de cada montante, porque é por ali que o peso da pedra desce. Parafuse os montantes por baixo antes de pôr esses pés: eles cobrem os parafusos.':'É o primeiro. Nivele nos pés: o resto se alinha por ele.',[[p=>p.mod==='Pia'&&!(ePorta(p)&&p.canto2)||p.nome==='Calço do vão','f']]],
 ['Balcões do fundo',m=>m.med.BL?'O do cooktop, sem as portas, encosta de frente no da pia: não sobra vão, por isso o canto tem que estar no esquadro. A base pousa na ripa do piso e não precisa de parafuso. Na quina, 3 parafusos postos por dentro do canto passam pela faixa da pia e entram no topo da faixa dele. As duas ripas do canto se encostam: 3 parafusos de 30, por dentro, fazem delas uma viga só. A prateleira de 912 entra na bancada, antes da coluna e do montante. Por último, o canto da geladeira. São 7 e 6 pés, com um embaixo de cada montante e dois embaixo de cada divisória.':'Gavetas e cooktop, depois o canto da geladeira. '+(m.med.cookE?'Por dentro do armário do cooktop':'Sem as gavetas')+', parafuse a lateral no calço do vão: é o que prende este lado ao da pia. Nivele nos pés e una, alinhados na frente. Cada um leva dois pés embaixo da divisória, e o do cooktop mais um na frente, embaixo do montante: é por ali que o peso da pedra desce. São 7 e 6. Ponha a prateleira antes do montante, e parafuse divisórias e montante por baixo antes desses pés.',[[p=>deMod('Gavetas e cooktop','Canto')(p)&&!p.canto2,'f']]],
 ['Temperos e réguas',m=>m.med.BL?'Temperos na ponta da pia e as quatro portas dos dois balcões. A lateral de fora dos temperos não leva parafuso, porque fica à vista: cavilhas e sete cantoneiras por dentro. Ponha-as com o sargento apertando a caixa. Nas duas do canto, dobradiça de 155° ou 165°. Não há réguas: a coluna da quina já fecha o encontro.':'Temperos na ponta da pia. As réguas descem por cima, já juntas em L, e se prendem '+(m.med.comCanto?'por dentro do armário do canto.':'com cantoneiras por dentro do canto. Depois do granito não há acesso.'),[[deMod('Temperos'),'f'],[p=>p.canto2,'f'],[deMod('Réguas'),'c']]],
 ['Granito',m=>(m.med.comCanto?'Só com os balcões nivelados e unidos. No canto a pedra já fica apoiada.':'Antes, prenda um sarrafo na parede do canto vazio, de 62 × 62 cm, para apoiar a pedra.')+' Frontão até 6 cm, por causa da torneira.',[],'granito'],
 ['Sarrafos',m=>'Risque uma linha de nível só, a '+num(m.med.linha)+' cm do chão ('+num(m.med.linha-GRANITO)+' do granito): é a borda de cima de todos. Cada um são duas tiras de 6 mm, uma na frente da outra: o próprio parafuso de parede atravessa e aperta as duas. Embuta a cabeça dele. Ficam para sempre, dentro do vão de trás, que tem 18 mm: sobram 6 para a parede torta.',[[p=>p.mod==='Sarrafos dos aéreos','f']]],
 ['Aéreo do canto','É o primeiro, em duas pessoas. A travessa de trás pousa no sarrafo e segura o peso enquanto você aperta as buchas nas duas paredes. Confira o prumo e o esquadro: todos os outros seguem este.',[[semPorta(deMod('Aéreo do canto')),'d']]],
 ['Aéreos do fundo',m=>(m.med.cookE?'O do depurador, encostado no canto, e depois o das gavetas, encostado nele.':'Gavetas, encostado no canto. Depois a lateral da moldura, por dentro dele, e o do depurador encostado nela.')+' Una as caixas alinhadas na frente antes de apertar na parede'+(m.med.BL?', com dois 4,0×30 logo abaixo da prateleira. As prateleiras já vêm presas da bancada, por fora: confira se todas as cabeças estão rentes, senão as caixas não encostam':'')+'. A passagem do cabo do depurador já vem aberta, com serra-copo.',[[semPorta(deMod('Aéreo das gavetas')),'f'],[comeca('Moldura do fundo','Lateral do depurador'),'f'],[semPorta(deMod('Aéreo do depurador')),'f']]],
 ['Coluna do micro-ondas','Monte no chão, com a moldura dela. Suba em duas pessoas e encoste no do depurador.',[[p=>semPorta(deMod('Coluna do micro-ondas'))(p)||p.mod==='Moldura da coluna','f']]],
 ['Aéreo da ponta','Encoste na coluna. O que sobrar até a parede fica para a régua.',[[p=>semPorta(deMod('Aéreo da ponta'))(p),'f']]],
 ['Aéreos da pia','O de uma porta primeiro, encostado no do canto. Una as caixas antes de apertar na parede, pelo mesmo jeito dos do fundo.',[[semPorta(deMod('Aéreo da pia 1','Aéreo da pia 2')),'f']]],
 ['Aéreo da geladeira','Monte no chão, com a moldura, e suba em duas pessoas. É fundo e puxa mais o parafuso: use as 4 buchas.',[[p=>semPorta(deMod('Aéreo da geladeira'))(p)||p.mod==='Moldura da geladeira','f']]],
 ['Moldura','Agora ela, por dentro dos armários. As duas chapas de baixo e as duas réguas de cima se unem em L no chão, com minifix, e sobem inteiras. Depois as da ponta, a do depurador e, por último, a lateral da porta. Prenda com sargento, alinhe a frente e parafuse.',[[p=>/^Moldura d[oa] (fundo|pia)$/.test(p.mod)&&/^Chapa/.test(p.nome),'b'],[p=>/^Moldura d[oa] (fundo|pia)$/.test(p.mod)&&/^Régua/.test(p.nome),'c'],[comeca('Moldura da pia','Lateral'),'f']]],
 ['Régua da parede','Meça o vão em cima e embaixo e apare a régua. Na bancada, prenda-a no apoio com três cantoneiras, do lado da parede. Entram as duas juntas, pela frente, e se parafusam por dentro do aéreo da ponta. No modelo atual, a de baixo vai junto com a da frente, em L, com o apoio dela. A de cima fica por último: dois parafusos por cima, que saem se cair algo no vão.',[[p=>/^(Régua da parede|Régua de baixo da parede|Apoio da régua)/.test(p.nome),'f'],[p=>p.nome==='Régua de cima da parede','c']]],
 ['Portas',m=>'Coloque todas e só então regule a folga. '+(m.med.sobeDep?'O pistão da porta de cima vai por último.':m.med.cookE?'Duas portas levam limitador de 90°: a do aéreo das gavetas ao lado da coluna e a da ponta, que bateria na parede. Nos cantos, abra uma porta até o fim e só depois a outra: juntas, elas se batem.':'A porta do depurador ao lado da coluna leva limitador de abertura.'),[[p=>p.grupo==='aereo'&&ePorta(p),'f']]],
 ['Rodapé','Encaixa nos pés com presilhas. Ponha depois de usar a pia por um dia: se pingar, você vê.',[],'rodape'],
 ['Eletros','Depurador preso embaixo do armário dele, micro-ondas no nicho e geladeira com folga em volta.',[],'eletros']
].map(([titulo,texto,grupos,extra])=>({titulo,texto:typeof texto==='function'?texto:()=>texto,grupos,extra,sel:p=>grupos.some(([s])=>s(p))}));

const pega=(f,p)=>{const k=EIX[f.eixo],a=f.c[k]-f.comp/2,z=f.c[k]+f.comp/2;return Math.min(z,p.box[k]+p.box[k+3])-Math.max(a,p.box[k])>.45&&[0,1,2].every(i=>i===k||f.c[i]>p.box[i]&&f.c[i]<p.box[i]+p.box[i+3])};
function marcaPassos(m){ // passo = quando entra. chao = junta peças que sobem juntas, então se aperta antes de subir
 const grupo=new Map();JUNTO.forEach((s,i)=>s.grupos.forEach(([f],g)=>m.pecas.forEach(p=>{if(!grupo.has(p)&&f(p))grupo.set(p,[i,g])})));
 for(const f of m.ferr.filter(f=>f.cab)){const l=(f.em?m.pecas.filter(p=>p.mod===f.em[0]&&p.nome===f.em[1]):m.pecas.filter(p=>pega(f,p))).map(p=>grupo.get(p));f.passo=Math.max(...l.map(g=>g[0]));f.chao=!!f.banca||!/^(parede|bucha8)$/.test(f.tipo)&&l.every(g=>g[0]===l[0][0]&&g[1]===l[0][1])}
}
export function parafusos(m,i){ // resumo do passo i para a tela
 const N=[['de 30 mm','moldura','uniao'],['de 40 mm','longo4'],['de 35 mm','longo3.5'],['de 50 mm','m50'],['na parede','parede'],['de 50 mm com bucha 8','bucha8']],bal=JUNTO[i].grupos.some(([f])=>m.pecas.some(p=>p.grupo==='balcao'&&f(p)));
 const conta=chao=>N.map(([n,...t])=>[m.ferr.filter(f=>f.cab&&f.passo===i&&f.chao===chao&&t.includes(f.tipo==='longo'?f.tipo+f.comp:f.tipo)).length,n]).filter(([q])=>q).map(([q,n])=>q+' '+n).join(', ').replace(/, ([^,]*)$/,' e $1');
 const a=conta(true),b=conta(false);return a||b?'Parafusos '+[a&&`${bal?'na bancada':'antes de subir'}: ${a}.`,b&&`${a?'No':'no'} lugar: ${b}.`].filter(Boolean).join(' '):'';
}

// ---------- dados para o dia da obra
export const KG={18:13.2,15:7.5,6:4.8}; // kg por m² de MDF
export const peso=ps=>ps.reduce((a,p)=>a+p.C*p.L/1e6*KG[p.esp],0);
export function barras(cortes,tam=300,serra=.4){ // corte do puxador em barras de 3 m
 const l=[];for(const c of [...cortes].sort((a,b)=>b.cm-a.cm)){let b=l.find(b=>b.sobra>=c.cm+serra);if(!b)l.push(b={cortes:[],sobra:tam});b.cortes.push(c);b.sobra-=c.cm+serra}return l;
}
function paraObra(m){
 const {med}=m,mod=Object.fromEntries(m.mods.map(x=>[x.chave,x])),par={x:'Fundo',z:'Pia',g:'Geladeira'};
 const furos=m.ferr.filter(f=>f.tipo==='parede').map(f=>{const k=f.dir[2]?'x':f.dir[0]<0?'z':'g';return {parede:par[k],mod:f.mod,canto:r1(k==='x'?f.cab[0]:f.cab[2]),chao:r1(f.cab[1])}});
 const cj=[['Aéreo do canto'],['Aéreo das gavetas'],['Aéreo do depurador'],['Coluna do micro-ondas','Moldura da coluna'],['Aéreo da ponta'],['Aéreo da pia 1'],['Aéreo da pia 2'],['Aéreo da geladeira','Moldura da geladeira']];
 const pesos=cj.map(([a,...mais])=>{const ps=m.pecas.filter(p=>p.mod===a&&!ePorta(p)||mais.some(n=>p.mod===n||p.mod!==a&&p.nome.startsWith(n)&&/^Moldura/.test(p.mod))),[w,,d]=mod[a].med,cheio=peso(m.pecas.filter(p=>p.mod===a||ps.includes(p)))+(mod[a].emL?(w+d-D)*D:w*d)/1e4*65*(1+m.pecas.filter(p=>p.mod===a&&p.nome==='Prateleira').length)+(a.startsWith('Coluna')?16:0),n=m.ferr.filter(f=>f.tipo==='parede'&&(f.mod===a||mais.includes(f.mod))).length;
  return {nome:a,sobe:peso(ps),cheio,n}});
 const nomeP=f=>{const p=m.pecas.filter(p=>p.mod===f.mod&&ePorta(p)).sort((a,b)=>{const d=q=>Math.hypot(...[0,1,2].map(i=>q.box[i]+q.box[i+3]/2-f.box[i]-f.box[i+3]/2));return d(a)-d(b)})[0];return p?p.nome:''};
 const cortes=g=>m.ferr.filter(f=>f.tipo==='puxador'&&f.grupo===g).map(f=>({cm:r1(Math.max(f.box[3],f.box[5])),de:f.mod+' · '+nomeP(f)}));
 const bal=barras(cortes('balcao')),todas=(()=>{const l=bal.map(b=>({cortes:[],sobra:b.sobra,usada:true}));for(const c of cortes('aereo').sort((a,b)=>b.cm-a.cm)){let b=l.find(b=>b.sobra>=c.cm+.4);if(!b)l.push(b={cortes:[],sobra:300});b.cortes.push(c);b.sobra-=c.cm+.4}return l})();
 // Tomadas a fazer, combinadas com o dono (só na opção à esquerda): caixa de sobrepor e canaleta de 20 × 10 por fora do azulejo. fio = caminho, em cm.
 const novas=!med.cookE?[]:[{nome:'Tomada do depurador',curto:'Depurador',canto:147.5,chao:r1(med.yb-8.2),larg:7.5,alt:11.5,fio:[[147.5,116.5],[147.5,r1(med.yb-14)]],nota:'À direita dele, encostada embaixo do armário, a uns 15 cm do aparelho. A canaleta sobe reta da tomada da bancada, uns '+Math.round(med.yb-130.5)+' cm.'},
  ...(med.abre?[]:[{nome:'Tomada do micro-ondas',curto:'Micro',canto:243,chao:med.yn+36,larg:12,alt:7.5,fio:[[259.5,117],[259.5,med.yn-5.3],[247.2,med.yn-5.3],[247.2,med.yn+32.2]],nota:'Em cima dele, deitada. A canaleta passa por baixo do nicho e sobe pelo vão do piso.'}])];
 return {novas,furos,pesos,puxadores:{balcao:bal,aereo:todas}};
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
  if(p.para)N=neg(p.para);else if(it===iw)N=/^(Porta|Frente|Fechamento|Coluna|Vista|Régua|Contra frente)/.test(p.nome)?fr:/Contra fundo/.test(p.nome)?neg(fr):/Batente|Apoio/.test(p.nome)?fr:neg(fr);
  else if(p.nome.includes('gaveta')&&!p.nome.startsWith('Fundo')){const g=p.nome.match(/\d/)?.[0]||'',ps=m.pecas.filter(q=>q.mod===p.mod&&q.nome.includes('gaveta')&&q.nome.endsWith(g)),k=ps.reduce((a,q)=>a+centro(q.box)[it],0)/ps.length;N=unit(it).map(v=>v*(ct[it]<k?-1:1))}
  else if(it===1)N=/Base|Fundo gaveta|Prateleira/.test(p.nome)?neg(Y):Y;
  else N=unit(it).map(v=>v*(ct[it]<meio[it]?-1:1));
  let U=unit(il);if(il===iw)U=neg(fr);else if(/^(Lateral|Contra).* gaveta/.test(p.nome))U=neg(U); // C1, a borda com fita, é a de cima da gaveta
  const V=vet(N,U);
  const O=[0,1,2].map(i=>{const k=U[i]+V[i]+N[i];return k>0?p.box[i]:p.box[i]+s[i]});
  p.pos={O,U,V,N};p.furos=[];p.rasgoL=undefined;p.rasgos=[];p.fr=fr;
  p.loc=q=>{const d=[0,1,2].map(i=>q[i]-O[i]);return [dot(d,U)*10,dot(d,V)*10,dot(d,N)*10]};
  // fita: bordas à vista
  const f=[],vert=V.findIndex(v=>v)===1,baixo=V[1]>0?'L2':'L1',alto=V[1]>0?'L1':'L2';
  if(/^(Porta|Frente)/.test(p.nome)){f.push('C1','C2');const sem=p.grupo==='aereo'?baixo:alto;for(const k of ['L1','L2'])if(k!==sem)f.push(k);p.livre=sem}
  else if(p.nome==='Tampa da janela'||/^(Fechamento$|Vista|Régua)/.test(p.nome)&&p.mat==='frente')f.push('C1','C2','L1','L2');
  else if(p.mat==='moldura')f.push(...(/engrosso|2ª/.test(p.nome)?[]:/^(Travessa|Prateleira) do nicho/.test(p.nome)?['C1','C2']:/^Lateral/.test(p.nome)?['C1','L1','L2']:['C1']));
  else if(/^Lateral/.test(p.nome))f.push('C1','L1','L2');
  else if(/^Coluna d[ao] (quina|canto)/.test(p.nome))f.push('C1','C2');
  else if(p.nome==='Prateleira da cuba')f.push('C1','C2','L1','L2'); // fica embaixo de água: selada em toda a volta
  else if(/^(Base|Tampo|Prateleira|Divisória|Montante|Travessa d|Contra|Batente|Ripa)/.test(p.nome))f.push('C1');
  // em 36 mm a borda à vista leva uma fita só, de 45 mm, colada depois do engrosso
  if(p.mat==='moldura'&&m.cfg.t===36&&!/do nicho/.test(p.nome)){if(!/engrosso|2ª/.test(p.nome))p.larga=f.join(' ');f.length=0}
  p.fita=f.join(' ');
 }
 const furo=(p,x,y,d,prof,tipo,face)=>{x=r1(x);y=r1(y);if(!p.furos.some(f=>f.tipo===tipo&&f.face===face&&Math.hypot(f.x-x,f.y-y)<.3))p.furos.push({x,y,d,prof,tipo,face})};
 const por={};for(const p of m.pecas)(por[p.mod]??=[]).push(p);
 for(const f of m.ferr){
  if(['moldura','longo','m50','uniao','parede','bucha8','comprar','puxador','pistao'].includes(f.tipo)||f.obra)continue;
  for(const p of f.tipo==='minifix'?m.pecas:por[f.mod]||[]){
   if(f.comp){
    const k=EIX[f.eixo],a=f.c[k]-f.comp/2,z=f.c[k]+f.comp/2,b0=p.box[k],b1=b0+p.box[k+3],ov=Math.min(z,b1)-Math.max(a,b0);
    if(ov<.15||[0,1,2].some(i=>i!==k&&(f.c[i]<p.box[i]+.05||f.c[i]>p.box[i]+p.box[i+3]-.05)))continue;
    const [x,y]=p.loc(f.c),{U,V,N}=p.pos,dirU=U[k],dirV=V[k];
    if(N[k]){
     const passa=ov>p.esp/10-.12,lado=p.loc([0,1,2].map(i=>i===k?(a<b0?b0:b1):f.c[i]))[2]<p.esp/2?'int':'ext';
     if(f.tipo==='parafuso')passa?furo(p,x,y,3,p.esp,'parafuso passante','int'):0;
     else if(f.tipo==='cavilha')furo(p,x,y,8,11,'cavilha',lado);
     else if(f.tipo==='minifix')furo(p,x,y,5,11,'minifix pino',lado);
     else if(f.tipo==='dobradica')/^Porta/.test(p.nome)&&furo(p,x,y,35,12.5,'dobradiça 35','int');
     else if(f.tipo==='furo')furo(p,x,y,f.d*10,18,'esgoto','int');
     else if(f.tipo==='passagem')furo(p,x,y,50,p.esp,'passagem','int');
    }else if(f.tipo==='minifix'){const c=dirU?(x<p.L/2?'C1':'C2'):y<p.C/2?'L2':'L1',h=dirU?[c==='C1'?0:p.L,y]:[x,c==='L2'?0:p.C],q=dirU?[c==='C1'?34:p.L-34,y]:[x,c==='L2'?34:p.C-34];furo(p,...h,8,34,'minifix haste',c);furo(p,...q,15,13,'minifix tambor','int')}
    else if(dirU){const c1=x<p.L/2;f.tipo==='parafuso'?furo(p,c1?0:p.L,y,3,15,'parafuso topo',c1?'C1':'C2'):f.tipo==='cavilha'&&furo(p,c1?0:p.L,y,8,20,'cavilha',c1?'C1':'C2')}
    else if(dirV){const l2=y<p.C/2;f.tipo==='parafuso'?furo(p,x,l2?0:p.C,3,15,'parafuso topo',l2?'L2':'L1'):f.tipo==='cavilha'&&furo(p,x,l2?0:p.C,8,20,'cavilha',l2?'L2':'L1')}
   }else if(f.tipo==='cantoneira'||f.tipo==='trilho'){
    const c=centro(f.box),t=p.pos.N.findIndex(Boolean),d=Math.min(Math.abs(p.box[t]-f.box[t]-f.box[t+3]),Math.abs(p.box[t]+p.box[t+3]-f.box[t]));
    if(p.esp<10||d>.12||[0,1,2].some(i=>i!==t&&(c[i]<p.box[i]||c[i]>p.box[i]+p.box[i+3])))continue;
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
   if(door.nome==='Porta basculante'){ // calço no tampo, a 37 mm da frente
    const tp=por[f.mod].find(p=>p.nome==='Tampo'),iu=door.fr[2]?0:2;for(const k of [1.6,-1.6]){const q=[...f.c];q[iu]+=k;furo(tp,37,tp.loc(q)[1],3,10,'calço dobradiça','int')}
    door.sobe=true;continue}
   const iu=door.pos.U.findIndex(Boolean),alvo=(por[f.mod]||[]).filter(p=>/^(Lateral (d|e)\w+$|Divisória|Montante)/.test(p.nome)).map(p=>({p,d:Math.abs(centro(p.box)[iu]-f.c[iu])})).sort((a,b)=>a.d-b.d)[0];
   // reta: a porta cobre quase toda a chapa (15 a 16,5); curva: divide a chapa com a vizinha (7)
   if(alvo){const i=door.fr[2]?0:2,b=door.box,q=alvo.p.box,dir=f.c[i]>b[i]+b[i+3]/2;f.curva=(dir?b[i]+b[i+3]-q[i]:q[i]+q[i+3]-b[i])<1.1}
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
 for(const p of m.pecas)if(/^Coluna d/.test(p.nome)&&p.L<70&&p.furos.length)p.manual=true; // a central recusa usinar peça com menos de 70
 for(const p of m.pecas)if(p.L>1000&&p.furos.length)p.manual=true; // a central só usina com L até 1000 e C a partir de 200
}

// ---------- quantidades
export const COR={tira:'Branco 6 mm',caixa:'Branco 18 mm',fundo:'Branco 6 mm',frente:'Frapê 18 mm',moldura:{frape:'Frapê 18 mm',branco:'Branco 18 mm',madeira:'Amadeirado 18 mm'}};
// Ripas a mais, tiradas da sobra das chapas: calço, apoio, conserto e teste de broca. Não aparecem no 3D.
export const EXTRAS=[
 {nome:'Ripa extra de 7 cm',C:1350,L:70,esp:18,mat:'caixa',fita:'',q:4,uso:'calço, apoio e suporte'},
 {nome:'Ripa extra de 10 cm',C:1350,L:100,esp:18,mat:'caixa',fita:'',q:2,uso:'refazer uma travessa'},
 {nome:'Ripa extra frapê',C:1350,L:120,esp:18,mat:'moldura',fita:'C1',q:2,uso:'refazer uma régua da moldura'},
 {nome:'Retalho de teste branco',C:300,L:150,esp:18,mat:'caixa',fita:'',q:1,uso:'testar broca e parafuso'},
 {nome:'Retalho de teste frapê',C:300,L:150,esp:18,mat:'moldura',fita:'',q:1,uso:'testar broca e parafuso'}];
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
 const ps=m.pecas.filter(p=>grupos.includes(p.grupo)),mat={},fer={},fita={};let larga=0;
 for(const p of ps){const k=material(p,m.cfg);(mat[k]??=[]).push(p);const q=k.replace(/ \d+ mm/,''),borda=b=>(b[0]==='C'?p.C:p.L)/1000;
  for(const b of p.fita.split(' ').filter(Boolean))fita[q]=(fita[q]||0)+borda(b);for(const b of (p.larga||'').split(' ').filter(Boolean))larga+=borda(b)}
 const N={cavilha:'Cavilha 8×30',cantoneira:'Cantoneira 2 furos',moldura:'Parafuso 4,0×30, moldura e união',uniao:'Parafuso 4,0×30, moldura e união',m50:'Parafuso 4,0×50, moldura de 36',parede:'Parafuso 6×90 com bucha 10',bucha8:'Parafuso 5×50 com bucha 8',minifix:'Minifix de haste dupla, com 2 tambores',pistao:'Pistão a gás'};
 for(const f of m.ferr.filter(f=>grupos.includes(f.grupo))){
  if(f.tipo==='dobradica'&&f.comp){const n=f.mod==='Aéreo do canto'||f.abre?'Dobradiça 35 mm de 155° ou 165°, reta, canto':'Dobradiça 35 mm de 110°, '+(f.curva?'curva':'reta');fer[n]=(fer[n]||0)+1}
  else if(f.tipo==='puxador')fer['Puxador perfil, metros']=(fer['Puxador perfil, metros']||0)+Math.max(f.box[3],f.box[5])/100;
  else if(f.tipo==='trilho')fer['Corrediça, par']=(fer['Corrediça, par']||0)+.5;
  else if(f.tipo==='parafuso'||f.tipo==='longo'){const n=`Parafuso 4,0×${f.comp*10}`;fer[n]=(fer[n]||0)+1}
  else if(N[f.tipo]){const n=N[f.tipo]+(f.forca?` ${f.forca} N`:'');fer[n]=(fer[n]||0)+1}
 }
 if(grupos.includes('moldura'))for(const e of EXTRAS)for(let i=0;i<e.q;i++){const k=material(e,m.cfg),q=k.replace(/ \d+ mm/,'');(mat[k]??=[]).push(e);if(e.fita)fita[q]=(fita[q]||0)+e.C/1000}
 return {n:ps.length+(grupos.includes('moldura')?EXTRAS.reduce((a,e)=>a+e.q,0):0),mat:Object.fromEntries(Object.entries(mat).map(([k,v])=>[k,chapas(v)])),fer,fita,larga};
}

// Peças de um pedido no formato do Corte Cloud (Importar peças > Carregar arquivo Cortecloud). q = 'balcoes', 'aereos' ou 'tudo' (balcões primeiro).
export const NA_OBRA=['passagem','esgoto']; // serra-copo: maior que as brocas da central
export function paraCentral(m,q){
 const mat=p=>material(p,m.cfg).replace(/ \d+ mm/,'').toLowerCase();
 const parts=m.mods.filter(x=>q==='tudo'||(x.grupo==='balcao')===(q==='balcoes')).flatMap(x=>arquivo({nome:x.nome,pecas:m.pecas.filter(p=>p.mod===x.chave).map(p=>({...p,funcao:p.nome,mat:mat(p),furos:p.manual?[]:p.furos.filter(f=>!NA_OBRA.includes(f.tipo))}))}).parts);
 if(q!=='balcoes')parts.push(...arquivo({nome:'Extras da sobra',pecas:EXTRAS.map(e=>({...e,funcao:e.nome,mat:mat(e),furos:[],rasgos:[]}))}).parts);
 return {parts};
}
