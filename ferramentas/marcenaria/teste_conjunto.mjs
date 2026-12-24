// Confere a Cozinha completa: medidas, colisões, furos que se encontram, rasgos e folgas. Uso: node ferramentas/marcenaria/teste_conjunto.mjs
import {cozinha,totais} from '../../dist/conjunto-modelo.mjs';
let erros=0;const erro=(...a)=>{erros++;console.log(...a)};
for(const cfg of [{},{t:36},{y0:150,H:80,t:36,teto:280},{H:60}]){
 const m=cozinha(cfg),{pecas}=m,nome=p=>p.mod+' · '+p.nome;
 for(const p of pecas){
  const d=p.box.slice(3).map(v=>v*10).sort((a,b)=>b-a),e=[p.C,p.L,p.esp].sort((a,b)=>b-a);if(d.some((v,i)=>Math.abs(v-e[i])>.8))erro('medida',nome(p),d,e);
  const {U,V,N}=p.pos,v=[N[1]*U[2]-N[2]*U[1],N[2]*U[0]-N[0]*U[2],N[0]*U[1]-N[1]*U[0]];if(v.some((n,i)=>Math.abs(n-V[i])>1e-6))erro('eixos',nome(p));
  const c=p.loc([0,1,2].map(i=>p.box[i]+p.box[i+3]/2));if(Math.abs(c[0]-p.L/2)>.6||Math.abs(c[1]-p.C/2)>.6||Math.abs(c[2]-p.esp/2)>.1)erro('origem',nome(p),c,p.L,p.C);
  for(const f of p.furos)if(f.x<-.05||f.x>p.L+.05||f.y<-.05||f.y>p.C+.05)erro('furo fora',nome(p),f);
  if(Math.max(p.C,p.L)>2735||Math.min(p.C,p.L)>1835)erro('maior que a chapa',nome(p));
 }
 const caixas=[...pecas.map(p=>({n:nome(p),b:p.box,f:/Fundo/.test(p.nome)})),...Object.entries(m.eletros).map(([n,b])=>({n,b})),{n:'granito',b:[0,85,0,285,2.5,58]},{n:'parede dir',b:[285,0,0,5,234,170]}];
 for(let i=0;i<caixas.length;i++)for(let j=i+1;j<caixas.length;j++){const a=caixas[i],b=caixas[j],o=[0,1,2].map(k=>Math.min(a.b[k]+a.b[k+3],b.b[k]+b.b[k+3])-Math.max(a.b[k],b.b[k]));
  if(Math.min(...o)>.06&&!a.f&&!b.f&&!(b.n==='geladeira'&&m.avisos.some(t=>t.includes('geladeira'))))erro('colide',a.n,'|',b.n,o.map(v=>v.toFixed(2)))}
 // cada furo de topo tem o par na face da vizinha
 const mundo=(p,f)=>p.pos.O.map((o,i)=>o+(p.pos.U[i]*f.x+p.pos.V[i]*f.y+p.pos.N[i]*({int:0,ext:p.esp}[f.face]??p.esp/2))/10);
 let pares=0;for(const p of pecas)for(const f of p.furos.filter(f=>/^[CL]/.test(f.face))){
  const q=mundo(p,f),ok=pecas.some(o=>o!==p&&o.mod===p.mod&&o.furos.some(g=>!/^[CL]/.test(g.face)&&g.tipo.split(' ')[0]===f.tipo.split(' ')[0]&&Math.hypot(...mundo(o,g).map((v,i)=>v-q[i]))<1.9));ok?pares++:erro('sem par',nome(p),f)}
 for(const p of pecas.filter(p=>/^Porta/.test(p.nome))){if(p.furos.filter(f=>f.tipo==='dobradiça 35').length!==2)erro('dobradiça',nome(p),p.furos);if(!p.dob)erro('sem calço',nome(p))}
 console.log(JSON.stringify(cfg),pecas.length,'peças',m.ferr.length,'ferragens',pares,'pares',m.avisos);
 if(!Object.keys(cfg).length||cfg.t===36&&!cfg.H)console.log(JSON.stringify(totais(m,['aereo','moldura'])),JSON.stringify(totais(m,['balcao'])),m.med);
}
console.log(erros?erros+' erros':'tudo certo');process.exitCode=erros?1:0;
