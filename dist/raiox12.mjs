// Raio-x da opção 12: as 72 peças do serviço 24891055 do Corte Cloud, em cm, no lugar de cada módulo.
// Medidas das peças: lista do serviço. Posição dos furos: regra dos módulos lidos na Marcenaria.
// folgas: montante no meio da pia, 2 mm a menos em prateleira e fundo, e canto da geladeira com 95 cm em vez de 96,5.
// canto: o balcão da pia vai até o canto. fundos: fundo também no porta-pano e nos temperos. Sem os dois, é o serviço como foi orçado.
// emL: temperos de 20 no lugar do porta-pano, na ponta da pia (que perde 5 cm), e 4 gavetas; o armário do canto ganha duas portas de 39,5 (cabem abertas antes da geladeira) e um fechamento até a parede.
// cantoL: o canto abre dos dois lados. O balcão do cooktop encosta no da pia (começa em 55, sem lateral desse lado) e um montante de cada caixa forma a coluna da quina. Saem o fechamento, as réguas e o calço do vão.
const E=1.8,CH=15,H=70;
export function modelo({canto=false,fundos=false,folgas=false,emL=false,cookEsq=false,cantoL=false}={}){
 const PF=cookEsq?4:3.5; // parafuso das quinas: 4,0×40 no modelo atual (entra 22 no topo da outra chapa), 4,0×35 no que foi orçado antes
 const J=folgas?.2:0,WC=folgas?95:96.5; // J = folga total na largura
 const pecas=[],ferr=[];
 // Local de cada módulo: u = largura, y = altura, w = profundidade a partir da parede.
 const fundo=x0=>({b:(u,y,w,a,h,c)=>[x0+u,y,w,a,h,c],eixo:{u:'x',w:'z',y:'y'}});
 const esq=z0=>({b:(u,y,w,a,h,c)=>[w,y,z0+u,c,h,a],eixo:{u:'z',w:'x',y:'y'}});
 const dir=z0=>({b:(u,y,w,a,h,c)=>[285-w-c,y,z0+u,c,h,a],eixo:{u:'z',w:'x',y:'y'}});
 function modulo(mod,loc,W,manual=[],frape=''){
  const r=v=>Math.round(v*100)/100,p=(nome,C,L,u,y,w,a,h,c,mat='caixa')=>{pecas.push({mod,nome,C:r(C),L:r(L),box:loc.b(u,y,w,a,h,c),mat:nome===frape?'frente':mat,manual:manual.includes(nome.replace(/ \d$/,''))})};
  const cx=(tipo,u,y,w,a,h,c)=>ferr.push({mod,tipo,box:loc.b(u,y,w,a,h,c)});
  const cil=(tipo,d,comp,eixo,u,y,w)=>{const c=loc.b(u,y,w,0,0,0);ferr.push({mod,tipo,d,comp,eixo:loc.eixo[eixo],c:c.slice(0,3)})};
  // Junta em u: s=1 a lateral fica antes da peça, s=-1 depois. face = face de fora da lateral.
  let sem=0;const junta=(t,face,s,y,w,c=PF)=>t==='S'&&s===sem?0:t==='S'?cil('parafuso',.4,c,'u',face+s*c/2,y,w):cil('cavilha',.8,3,'u',face+s*(E+.4),y,w);
  const porta=(nome,larg,u,lado,C=cantoL?658:659,abre)=>{ // cantoL: 5 mm até a pedra e 3 mm em todas as frestas, contando a do móvel vizinho
   p(nome,C,larg*10,u,CH+.3,55,larg,C/10,E,'frente');cx('puxador',u,CH+.3+C/10,55,larg,3.4,E);
   if(!lado)return;
   for(const y of [CH+.3+10,CH+.3+C/10-10]){cil('dobradica',3.5,1.3,'w',lado==='a'?u+2.15:u+larg-2.15,y,55.65);if(abre)ferr.at(-1).abre=true;
    cx('dobradica',lado==='a'?u+1.6:u+larg-2.8,y-.6,48.5,1.2,1.2,6.5)}
  };
  const prateleira=(nome,u,L,y)=>{p(nome,(L-J)*10,443.3,u+J/2,y,3.67,L-J,E,44.33);
   for(const a of [u,u+L-1.5])for(const w of [8,42]){cx('cantoneira',a,y-1.5,w,1.5,1.5,1.2)}};
  let vira=false;
  function caixa(comFundo,espelho,cor='caixa',aberto=false,limpo=false){vira=espelho;const A0=aberto?0:E;sem=limpo?-1:0; // limpo: a lateral à vista só leva cavilha, com cantoneiras por dentro
   // No Corte Cloud, a lateral direita é a que fica à esquerda de quem olha o móvel de frente.
   const [d,e]=espelho?['esquerda','direita']:['direita','esquerda'], I=W-E-A0,A=comFundo?51.33:55;
   if(!aberto)p('Lateral '+d,700,550,0,CH,0,E,H,55);p('Lateral '+e,700,550,W-E,CH,0,E,H,55);
   p('Base',I*10,550,A0,CH,0,I,E,55);p('Travessa dianteira',I*10,90,A0,CH+H-E,46,I,E,9);p('Travessa traseira',I*10,100,A0,CH+H-10,0,I,10,E);
   if(comFundo){const lf=I+(aberto?.75:1.5)-J;p('Fundo',689.5,lf*10,aberto?J/2:E-.75+J/2,CH+1.05,1.85,lf,68.95,E,cor)}
   for(const [f,s] of aberto?[[W,-1]]:[[0,1],[W,-1]]){
    for(const [w,t] of [[3.7,'S'],[5.7,'K'],[A/2-1,'S'],[A/2+1,'K'],[A-5.7,'K'],[A-3.7,'S']])junta(t,f,s,CH+E/2,55-w);
    junta('S',f,s,CH+H-E/2,52.8);junta('K',f,s,CH+H-E/2,48.2);
    for(const [d,t] of [[2.2,'K'],[5,'S'],[7.8,'K']])junta(t,f,s,CH+H-d,E/2);
   }sem=0;
  }
  // Gaveta: caixa de u0 até u1 por dentro do vão, com corrediça de 1,3 de cada lado.
  function gaveta(n,u0,u1,y,alt,prof,contra,fundoL,fundoP,trilho,solta){ // solta: contra frente e contra fundo sem rasgo, em cima do fundo inteiro (a central não usina menos de 200 mm)
   const fg=cookEsq?.1:0;fundoL-=fg;fundoP-=fg; // 1 mm a menos que o fundo dos rasgos, para a gaveta fechar no esquadro
   if(solta)fundoP=prof;const s=solta?2.8:0;
   const a=u0+1.35,b=u1-1.35-E,w0=55-prof,m=n?' '+n:'';
   p(`Lateral ${vira?'esquerda':'direita'} gaveta`+m,prof*10,alt*10,a,y,w0,E,alt,prof);p(`Lateral ${vira?'direita':'esquerda'} gaveta`+m,prof*10,alt*10,b,y,w0,E,alt,prof);
   for(const [nome,w] of [['Contra frente gaveta',55-E],['Contra fundo gaveta',w0]])p(nome+m,(b-a-E)*10,(contra-s)*10,a+E,y+s,w,b-a-E,contra-s,E);
   p('Fundo gaveta'+m,fundoL*10,fundoP*10,a+E-.75+fg/2,y+1,w0+(prof-fundoP)/2,fundoL,E,fundoP);
   for(const [f,s] of [[a,1],[b+E,-1]])for(const w of [55-E/2,w0+E/2])for(const h of [5.07,contra-2.2])junta('S',f,s,y+h,w,solta?3.5:PF); // o de baixo fica 22 acima do rasgo do fundo, que vai de 10 a 28,7
   for(const u of [u0,u1-1.3])cx('trilho',u,y+alt/2-2.2,55-trilho-.3,1.3,4.4,trilho);
  }
  // prateleira parafusada por fora: 4,0×40 escareado, pela lateral (eixo u, s = sentido) ou pelo fundo (eixo w)
  const porFora=(face,s,y,ws)=>{for(const w of ws)cil('parafuso',.4,PF,'u',face+s*PF/2,y+E/2,w)},porTras=(y,us)=>{for(const u of us)cil('parafuso',.4,PF,'w',u,y+E/2,1.85+PF/2)};
  const escondida=(...l)=>{for(const [u,y,w] of l){cx('cantoneira',u,y,w,1.5,1.5,1.2);ferr.at(-1).obra=true}}; // cantoneira no lugar do parafuso que apareceria
  return {porFora,porTras,escondida,p,cx,cil,porta,prateleira,caixa,gaveta};
 }
 if(cantoL){const W=132,G=37,m=modulo('Gavetas e cooktop',fundo(55),W),M=(u,a)=>W-u-a,DV=M(E+G,E);m.caixa(true,false,'caixa',true);
  m.p('Divisória',664,513.3,DV,CH+E,3.67,E,66.4,51.33);
  const sobe=(u,ws)=>{for(const w of ws)m.cil('parafuso',.4,PF,'y',u,CH+PF/2,w)},desce=(u,ws)=>{for(const w of ws)m.cil('parafuso',.4,PF,'y',u,CH+H-PF/2,w)};
  sobe(DV+E/2,[10,30,51]);desce(DV+E/2,[48.5,52.5]);
  for(let i=0,q=4,v=69.5/q,h=v-3.7;i<q;i++){const y=CH+.3+i*v,n=q-i;
   m.gaveta(n,M(E,G),M(E,G)+G,y+2.2,v-4.5,49.83,v-5,G-4.8,47.73,45);
   m.p('Frente gaveta '+n,h*10,(G+2.4)*10,M(.15,G+2.4),y,55,G+2.4,h,E,'frente');m.cx('puxador',M(.15,G+2.4),y+h,55,G+2.4,3.4,E)}
  // coluna da quina em L, com a quina para dentro: uma faixa de 5 cm à vista de cada lado, rente com a frente, atrás das portas
  m.p('Coluna da quina',664,50,0,CH+E,53.2,5,66.4,E,'frente');for(const u of [1.3,3.8])for(const y of [CH+PF/2,CH+H-PF/2])m.cil('parafuso',.4,PF,'y',u,y,54.1);
  m.p('Ripa do canto',495,50,0,CH+29,3.7,E,5,49.5);m.escondida([E,CH+31,3.67],[E,CH+29.3,52],[E,CH+30.9,52]); // metade da viga embaixo da emenda das prateleiras: da coluna ao fundo
  m.p('Montante central',664,70,45.5,CH+E,48,E,66.4,7,'frente');
  for(const u of [45.5+E/2]){sobe(u,[49.8,53.2]);desce(u,[49.8,53.2])}
  const y=CH+34,LP=DV-.1;m.porFora(DV+E,-1,y,[10,40]);m.porTras(y,[6,46,80]);m.p('Prateleira',LP*10,443.3,.1,y,3.67,LP,E,44.33);
  for(const [u,w] of [[45.65,46.8]])m.cx('cantoneira',u,y-1.5,w,1.5,1.5,1.2);
  const VP=(DV+.75-2.2-.3)/2;m.porta('Porta direita',VP,2.2,'b',658,true);m.porta('Porta esquerda',VP,DV+.75-VP,'b')}
 else {const m=modulo('Gavetas e cooktop',fundo(62),125);m.caixa(true);
  const M=(u,a)=>cookEsq?125-u-a:u; // cookEsq: o mesmo balcão espelhado, com o cooktop do lado do canto da pia
  m.p('Divisória',664,513.3,M(43.8,E),CH+E,3.67,E,66.4,51.33);
  if(cookEsq){const u=M(43.8,E)+E/2;for(const w of [10,30,51])m.cil('parafuso',.4,PF,'y',u,CH+PF/2,w);for(const w of [48.5,52.5])m.cil('parafuso',.4,PF,'y',u,CH+H-PF/2,w)} // segura corrediças, dobradiças e pedra: 3 por baixo da base e 2 por cima da travessa
  for(let i=0,q=emL?4:3,v=69.7/q;i<q;i++){const y=CH+.3+i*v,n=q-i; // v = altura de cada gaveta com o vão
   m.gaveta(n,M(E,42),M(E,42)+42,y+2.2,v-4.5,49.83,v-5,37.2,47.73,45);
   m.p('Frente gaveta '+n,(v-3.8)*10,442.5,M(.3,44.25),y,55,44.25,v-3.8,E,'frente');m.cx('puxador',M(.3,44.25),y+v-3.8,55,44.25,3.4,E)}
  m.prateleira('Prateleira',M(45.6,77.6),77.6,CH+34);
  if(emL){ // montante atrás do encontro das portas: segura a frente do cooktop e, com a cantoneira do fundo, o meio da prateleira
   m.p('Montante central',664,70,M(83.9,E),CH+E,48,E,66.4,7,'frente');for(const y of [CH+PF/2,CH+H-PF/2])for(const w of [49.8,53.2])m.cil('parafuso',.4,PF,'y',M(84.8,0),y,w);
   for(const w of [3.67,46.8])m.cx('cantoneira',M(84.05,1.5),CH+32.5,w,1.5,1.5,1.2)}
  if(cookEsq){m.porta('Porta direita',39.775,.3,'a');m.porta('Porta esquerda',39.775,40.325,'b')}
  else{m.porta('Porta direita',39.775,44.9,'a');m.porta('Porta esquerda',39.775,84.925,'b')}}
 {const PIA=cookEsq&&canto&&folgas,kj=canto?62:0,k=cantoL?55:kj,LP=cantoL?92:emL?85:90,VP=cantoL?44.675:(LP-.9)/2,meio=cantoL?101.2:k+LP/2,m=modulo('Pia',esq(62-kj),LP+k);m.caixa(true,true);
  if(folgas){ // janela de 30 × 30 no fundo, em volta do esgoto (102 do canto, 48 do chão, medido com trena), com tampa parafusada por dentro
   pecas.find(p=>p.mod==='Pia'&&p.nome==='Fundo').janela=PIA?[1.85,39.5,87,E,23.5,30]:[1.85,33,87,E,30,30];if(PIA)m.p('Tampa da janela',360,295,22+kj,36.5,3.65,36,29.5,E);else m.p('Tampa da janela',360,360,22+kj,30,3.65,36,36,E);pecas.at(-1).cano=[48,102,3];m.cil('furo',6,1.8,'w',40+kj,48,4.55)}
  else m.cil('furo',10,2.1,'w',40+kj,48,2.75);
  if(cantoL){m.porta('Porta esquerda',VP,57.2,'b',658,true);m.porta('Porta direita',VP,57.5+VP,'b')}
  else{m.porta('Porta esquerda',VP,k+.3,'a');m.porta('Porta direita',VP,k+VP+.6,'b')}
  if(canto){ // montante segura a porta; fechamento tapa a frente que fica atrás das gavetas. Em frapê: cabem na sobra da chapa
   if(cantoL){m.p('Coluna da quina',664,68,53.2,CH+E,53.2,6.8,66.4,E,'frente');for(const u of [55,58.4])for(const y of [CH+PF/2,CH+H-PF/2])m.cil('parafuso',.4,PF,'y',u,y,54.1)}
   else m.p('Montante',664,100,k,CH+E,45,E,66.4,10,'frente');if(cantoL){const y=CH+34;m.porFora(0,1,y,[10,45]);m.porTras(y,[14,42]);m.p('Prateleira do canto',512.3,513,1.8,y,3.67,51.3,E,51.23); // chega até a frente e encontra a do cooktop, no mesmo nível, em cima de uma ripa
    m.p('Ripa de união do piso',400,70,7.5,CH-E,51.5,40,E,7);m.p('Ripa do canto',514,50,1.8,y-5,53.2,51.4,5,E)}
   else{m.p('Fechamento do canto',664,602,E,CH+E,53.2,k-E,66.4,E,'frente');m.p('Prateleira do canto',602-J*10,443.3,E+J/2,CH+34,3.67,k-E-J,E,44.33,'frente')}
   if(folgas){m.p('Montante central',664,100,meio-E/2,CH+E,45,E,66.4,10,'frente');for(const y of [CH+PF/2,CH+H-PF/2])for(const w of [47.5,52.5])m.cil('parafuso',.4,PF,'y',meio,y,w)}
   for(const y of [CH+PF/2,CH+H-PF/2]){if(!cantoL)for(const w of [47.5,52.5])m.cil('parafuso',.4,PF,'y',k+E/2,y,w);if(!cantoL)for(const u of [10,32,54])m.cil('parafuso',.4,PF,'y',u,y,54.1)}
   for(const [u,w] of cantoL?[]:[[E,8],[E,42],[k-1.5,46],[50,3.67]])m.cx('cantoneira',u,CH+32.5,w,1.5,1.5,1.2);}
  // Prateleira embaixo da cuba: por baixo do sifão (o ponto mais baixo dele fica a uns 39,5 do chão) e da tampa do esgoto, que continua saindo sem mexer nela.
  // Encosta por trás nos dois montantes. Cantoneiras furadas na obra: a altura se acerta com a cuba e o sifão no lugar.
  if(PIA){const y=34.5,F=44.8;m.p('Prateleira da cuba',(LP-E-.1)*10,411.3,k,y,3.67,LP-E-.1,E,F-3.67);
   for(const [u,w] of [...(cantoL?[]:[[k+4,3.67]]),[k+42.5,3.67],[k+LP-E-6,3.67],...(cantoL?[]:[[k+.15,F-1.2]]),[meio-.75,cantoL?43.8:F-1.2],[k+LP-E-1.5,12],[k+LP-E-1.5,36]]){m.cx('cantoneira',u,y-1.5,w,1.5,1.5,1.2);ferr.at(-1).obra=true}
   if(cantoL){m.p('Ripa da prateleira da cuba',495,50,58.2,y-5,3.7,E,5,49.5);m.escondida([60,y-3,3.67],[56.7,y-4.7,52],[56.7,y-3.1,52],[60,y-1.5,20],[60,y-1.5,38])}}}
 if(!emL){const m=modulo('Porta-pano',esq(152),15,['Base','Travessa dianteira','Travessa traseira'],'Lateral direita');m.caixa(fundos,true,'frente');m.porta('Porta direita',14.4,.3,'b');
  m.cx('comprar',E,62,10,1.3,3.5,43.5);for(const [u,y] of [[4,60],[6.3,64],[8.6,60]])m.cil('comprar',.8,43,'w',u,y,32);m.cx('comprar',3.1,59,52.5,6.5,6,.6)}
 {const m=modulo('Canto',fundo(187),WC);m.caixa(true);if(!emL)m.prateleira('Prateleira',E,WC-2*E,CH+34);
  if(emL){ // divisória no meio das portas: a primeira abre para o lado da geladeira e deixa a passagem livre
   m.p('Divisória',664,513.3,39.05,CH+E,3.67,E,66.4,51.33);if(cantoL){const y=CH+34; // a 1 vai primeiro: a cabeça do lado da divisória fica atrás da 2, que ali usa cantoneira
    m.p('Prateleira 1',372.5,443.3,E,y,3.67,37.25,E,44.33);m.p('Prateleira 2',522.5,443.3,40.95,y,3.67,52.25,E,44.33);
    m.porFora(0,1,y,[10,40]);m.porFora(40.85,-1,y,[10,40]);m.porFora(WC,-1,y,[10,40]);for(const w of [8,42])m.cx('cantoneira',40.85,y-1.5,w,1.5,1.5,1.2)}
   else{m.prateleira('Prateleira 1',E,37.25,CH+34);m.prateleira('Prateleira 2',40.85,52.35,CH+34)}
   for(const w of [10,30,51])m.cil('parafuso',.4,PF,'y',39.95,CH+PF/2,w);for(const w of [48.5,52.5])m.cil('parafuso',.4,PF,'y',39.95,CH+H-PF/2,w);
   if(cantoL){m.porta('Porta direita',39.575,.15,'b');m.porta('Porta esquerda',39.575,40.025,'b')}else{m.porta('Porta direita',39.5,.3,'b');m.porta('Porta esquerda',39.5,40.1,'b')}
   m.p('Fechamento',700,cantoL?200:190,79.9,CH,55,98-79.9,H,E,'frente');pecas.at(-1).aparar='Vem com '+(cantoL?200:190)+' mm para aparar na obra, no vão que sobrar até a parede (uns 181).';
   m.p('Montante',664,70,78.1,CH+E,48,E,66.4,7);m.p('Apoio do fechamento',664,70,79.9,CH+E,53.2,7,66.4,E)}
  else{m.porta('Porta direita',35.6,.3,'a');
  m.p('Fechamento',700,(WC-36.2)*10,36.2,CH,55,WC-36.2,H,E,'frente');m.p('Vista do fechamento',700,60,41.2,CH,56.8,E,H,6,'frente');
  m.p('Batente',664,70,36.2,CH+E,48,E,66.4,7);m.p('Apoio do batente',664,70,38,CH+E,53.2,7,66.4,E)}}
 {const m=modulo('Temperos',emL?esq(147):dir(63),20,['Base','Travessa dianteira','Travessa traseira','Contra frente gaveta','Contra fundo gaveta','Frente do temperos'],emL?'Lateral direita':'Lateral esquerda'),g=fundos?[49.83,9.5,11.6,47.73,45]:[53.5,9.5,11.6,51.4,50];m.caixa(fundos,emL,'frente',false,cantoL);if(cantoL){m.escondida([16.7,16.8,12],[16.7,16.8,44],[16.7,81.7,48],[16.7,81.7,52],[16.7,36,3.67],[16.7,66,3.67]);m.cx('cantoneira',16.7,73.5,.3,1.5,1.5,1.2);ferr.at(-1).obra=true} // com fundo, a gaveta encurta e usa corrediça de 45
  if(fundos){const f=pecas.at(-1);f.C=682;f.box[1]+=.75;f.box[4]=68.2} // o fundo pousa na base, que não pode ter rasgo
  m.gaveta(1,E,18.2,48,10,...g,fundos);m.gaveta(2,E,18.2,18.5,10,...g,fundos);
  m.porta('Frente do temperos',cantoL?19.55:19.4,cantoL?.15:.3)}
 if(!cantoL)pecas.push({mod:'Réguas',nome:'Régua 1',C:700,L:52,box:[55,CH,56.8,E,H,5.2],mat:'frente'},{mod:'Réguas',nome:'Régua 2',C:700,L:70,box:[55,CH,55,7,H,E],mat:'frente'});
 // Calço em pé no fundo do vão de 7 cm: liga o gaveteiro ao balcão da pia. 1 mm a menos para o móvel deslizar.
 if(emL&&canto&&!cantoL)pecas.push({mod:'Réguas',nome:'Calço do vão',C:700,L:69,box:[55.1,CH,5,6.9,H,E],mat:'caixa'});
 return {pecas,ferr};
}

const CORES={parafuso:0x6f747a,cavilha:0xd98324,dobradica:0x2f6fb0,trilho:0x2f6fb0,cantoneira:0x7b4fa3,puxador:0xc3c7cb,comprar:0x1d8a57,furo:0x7a4a21};
const num=n=>String(Math.round(n)/10).replace('.',',');
export const texto=p=>`${p.mod} · ${p.nome.replace(' direita gaveta',' de gaveta').replace(' esquerda gaveta',' de gaveta').replace(/ (direita|esquerda)$/,'')} · ${num(p.C)} × ${num(p.L)} × 1,8 cm${p.manual?' · furar na montagem':''}`;
export function cria(T,simples){
 const g=new T.Group(),{pecas,ferr}=modelo(),geo=new T.BoxGeometry(),arestas=new T.EdgesGeometry(geo);
 const vidro=(color,opacity)=>new T.MeshLambertMaterial(simples?{color}:{color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide});
 const mats={caixa:vidro(0xe9e2d2,.16),frente:vidro(0xa3978a,.3),manual:vidro(0xd2493f,.34),alvo:vidro(0x0b6b5b,.62)};
 const linha=new T.LineBasicMaterial({color:0x7d7464,transparent:true,opacity:.75}),linhaM=new T.LineBasicMaterial({color:0xb5352c}),duro={};
 for(const [k,color] of Object.entries(CORES))duro[k]=new T.MeshLambertMaterial({color});
 const poe=(o,[x,y,z,a,b,c])=>{o.position.set(x+a/2,y+b/2,z+c/2);o.scale.set(a,b,c);g.add(o);return o};
 const chapas=pecas.map((p,i)=>{
  const m=poe(new T.Mesh(geo,mats[p.manual?'manual':p.mat]),p.box);m.userData.i=i;m.normal=m.material;
  if(!simples)m.linha=poe(new T.LineSegments(arestas,p.manual?linhaM:linha),p.box);
  return m;
 });
 for(const f of ferr){
  if(f.box){const o=poe(new T.Mesh(geo,duro[f.tipo]),f.box);o.frente=f.tipo==='puxador';continue}
  const o=new T.Mesh(new T.CylinderGeometry(f.d/2,f.d/2,f.comp,simples?6:12),duro[f.tipo]);
  if(f.eixo==='x')o.rotation.z=Math.PI/2;if(f.eixo==='z')o.rotation.x=Math.PI/2;o.position.set(...f.c);g.add(o);
 }
 let vezes=0,chave='';
 return {grupo:g,
  frentes(v){for(const o of g.children){const m=o.userData.i;if(o.frente||m!==undefined&&/^(Porta|Frente|Fechamento|Vista|Régua)/.test(pecas[m].nome)){o.visible=v;if(o.linha)o.linha.visible=v}}},
  // Toque repetido no mesmo lugar passa para a peça de trás.
  toca(ray,k){
   const h=ray.intersectObjects(chapas.filter(o=>o.visible),false).map(x=>x.object).filter((o,i,l)=>l.indexOf(o)===i);
   vezes=k===chave?vezes+1:0;chave=k;for(const c of chapas)c.material=c.normal;
   if(!h.length)return '';const o=h[vezes%h.length];o.material=mats.alvo;return texto(pecas[o.userData.i]);
  },
  limpa(){chave='';for(const c of chapas)c.material=c.normal}
 };
}
