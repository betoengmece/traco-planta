// Buchas dos aéreos, prateleiras e pés. Uso: node cargas_aereos.mjs [dir|esq]
import {cozinha,LUGAR,pesDe} from '../../dist/conjunto-modelo.mjs';
const esq=process.argv[2]!=='dir',m=esq?cozinha({cook:'esq',yn:145,y0:170}):cozinha(),RHO=730,KGM2=65; // 65 kg por m² em cada nível: armário bem cheio de louça
// Carga recomendada pela fischer para a SX 10x50, por bucha, em kgf (já com segurança). Tijolo furado = Hlz 12; maciço = Mz 12.
const FURADO=26,MACICO=70,f=n=>n.toFixed(1).padStart(6);
const kg=p=>p.box[3]*p.box[4]*p.box[5]*RHO/1e6,porta=p=>/^Porta/.test(p.nome);
const par={x:[2,5],z:[0,3],g:[0,3]};
console.log('kg cheio | tração por bucha: fechado, portas abertas | resultante | folga no tijolo furado e no maciço | conteúdo máximo no furado');
for(const nome of ['Aéreo do canto','Aéreo das gavetas','Aéreo do depurador','Coluna do micro-ondas','Aéreo da ponta','Aéreo da pia 1','Aéreo da pia 2','Aéreo da geladeira']){
 const ps=m.pecas.filter(p=>p.mod===nome),g=nome==='Aéreo da geladeira',pia=/pia/.test(nome),i=g||pia?0:2,j=i+3,X0=g?285:0,dist=p=>Math.abs((p.box[i]+p.box[j]/2)-X0);
 let W=0,Mo=0,WP=0,MP=0,MA=0;const poe=(w,e)=>{W+=w;Mo+=w*e};
 for(const p of ps){const w=kg(p),e=dist(p);if(porta(p)){const L=Math.max(p.box[3],p.box[5]);W+=w;WP+=w;MP+=w*e;MA+=w*(e+L/2)}else poe(w,e)}
 const mol=m.pecas.filter(p=>nome.startsWith('Coluna')?p.mod==='Moldura da coluna':g?p.mod==='Moldura da geladeira':0);for(const p of mol)poe(kg(p),dist(p));
 const base=ps.find(p=>p.nome==='Base'),A=ps.filter(p=>/^(Base|Prateleira)/.test(p.nome));
 if(!mol.length)poe(base.box[3]*base.box[5]*1.8*RHO/1e6*1.15,17); // chapa de baixo e régua da moldura
 let WC=0,MC=0;for(const p of A){const w=p.box[3]*p.box[5]/1e4*KGM2;WC+=w;MC+=w*dist(p)}
 if(nome.startsWith('Coluna'))poe(16,26); // micro-ondas com comida
 if(nome==='Aéreo do depurador')poe(10,24); // depurador inteiro neste armário, a favor da segurança
 const b=m.ferr.filter(q=>q.tipo==='parede'&&(q.mod===nome||mol.length&&q.mod===mol[0].mod)).map(q=>q.cab[1]),giro=Math.min(...ps.concat(mol).map(p=>p.box[1])),S=b.reduce((a,y)=>a+(y-giro)**2,0),top=Math.max(...b)-giro;
 const T=M=>M*top/S,t1=T(Mo+MC+MP),t2=T(Mo+MC+MA),n8=m.ferr.filter(q=>q.tipo==='bucha8'&&perto(q)).length;
 function perto(q){return m.ferr.some(z=>z.tipo==='parede'&&z.mod===nome&&Math.hypot(z.cab[0]-q.cab[0],z.cab[2]-q.cab[2])<4)}
 const V=(W+WC)/(b.length+n8),R=Math.hypot(t2,V);
 let k=0;for(let q=0;q<6;q+=.01){const r=Math.hypot(T(Mo+MA+MC*q),(W+WC*q)/(b.length+n8));if(r<=FURADO)k=q}
 console.log(nome.padEnd(22),f(W+WC),'|',f(t1),f(t2),'|',f(R),`(${b.length} de 10, ${n8} de 8)`,'|',f(FURADO/R),f(MACICO/R),'|',f(k*WC),'kg; na conta',f(WC));
}
console.log('\nPrateleiras e bases: vão, cede em mm com 65 kg/m², dobrado pelo tempo, limite vão/200');
for(const p of m.pecas.filter(p=>/^(Base|Prateleira|Piso do nicho|Fundo gaveta)/.test(p.nome))){
 let L=Math.max(p.box[3],p.box[5])*10,b=Math.min(p.box[3],p.box[5])*10;if(p.mod==='Gavetas e cooktop'&&p.nome==='Prateleira')L/=2;if(p.box[4]<1||p.nome==='Base'&&!/reo|Coluna/.test(p.mod))continue;
 const piso=p.nome.startsWith('Piso'),q=(piso?0:KGM2)+RHO*.018,w=q*b*9.81/1e6,I=b*18**3/12*(/^Base/.test(p.nome)?2:1); // base com a chapa de moldura parafusada: duas de 18
 const pe=piso?16*9.81/2*60*(3*L*L-4*60**2)/(24*2200*I)*2:0; // micro-ondas de 16 kg com os pés a 6 cm das laterais
 console.log((p.mod+' · '+p.nome).padEnd(48),L.toFixed(0),f(5*w*L**4/384/2200/I*2+pe),f(L/200));
}
console.log('\nDepurador: 10 kg +',f(m.pecas.find(p=>p.nome==='Chapa de baixo'&&p.mod==='Moldura do fundo').box.slice(3).reduce((a,b)=>a*b)*RHO/1e6),'kg da chapa, em',m.ferr.filter(q=>q.mod==='Moldura do fundo'&&q.c?.[1]===165.3&&q.c[0]<188).length,'parafusos 4 x 30');
for(const [mod,x,z,w,d] of LUGAR(true))console.log('Pés',mod,pesDe(mod,x,w,z,d,m.med.cookE).length);
