// Confere o gerador do app (dist/marcenaria-modulo.mjs) com o modulos.py e com o encaixe das peças em 3D.
import {execFileSync} from 'node:child_process';import {fileURLToPath} from 'node:url';import {dirname} from 'node:path';
import {balcao,gaveteiro,canto,arquivo,mundo,etapas,ALCA} from '../../dist/marcenaria-modulo.mjs';
const aqui=dirname(fileURLToPath(import.meta.url)),casos=[];
for(const W of [450,500,600,900,1000])for(const [H,D] of [[700,550],[720,500]])for(const rodape of [0,80,100])for(const fundo of [15,6])for(const puxador of ['perfil','comum'])for(const fix of ['parafuso','cavilha'])
 casos.push(['b',{W,H,D,rodape,fundo,puxador,fix,portas:2,prateleiras:1}],['b',{W,H,D,rodape,fundo,puxador,fix,portas:1,prateleiras:0}],...[2,3].map(gavetas=>['g',{fundoGaveta:gavetas===2?6:15,W,H,D,rodape,fundo,puxador,fix,gavetas}]));
for(const [W,P,D] of [[900,800,350],[900,900,350],[1000,1200,350],[900,900,550],[1100,950,500],[750,750,400]])for(const H of [700,800])for(const portasCanto of ['livres','original'])for(const puxador of ['perfil','comum'])for(const prateleiras of [0,1])casos.push(['c',{W,P,D,H,portasCanto,puxador,prateleiras,rodape:0,fundo:15}]);
const feito=(t,c)=>({b:balcao,g:gaveteiro,c:canto})[t](c);
const py=JSON.parse(execFileSync('python3',['-c',`
import sys,json;sys.path.insert(0,${JSON.stringify(aqui)})
from modulos import *
o=[]
for t,c in json.load(sys.stdin):
    if t=='c':
        m=canto(c['W'],c['P'],c['H'],c['D'],c['prateleiras'],c['puxador'],c['portasCanto']);o.append([[p.funcao,p.C,p.L,p.fita,p.mat,p.esp,usinagem(p)] for p in m.pecas]);continue
    a=(c['W'],c['H'],c['D'],c['rodape']);k=dict(fundo=float(c['fundo']),puxador=c['puxador'],fix=c['fix'])
    m=balcao(*a,portas=c['portas'],prateleiras=c['prateleiras'],**k) if t=='b' else gaveteiro(*a,gavetas=c['gavetas'],fundo_gaveta=float(c['fundoGaveta']),**k)
    o.append([[p.funcao,p.C,p.L,p.fita,p.mat,p.esp,usinagem(p)] for p in m.pecas])
print(json.dumps(o))`],{input:JSON.stringify(casos),maxBuffer:1e9}));
const igual=(a,b)=>typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<.11:a&&b&&typeof a==='object'?Object.keys(b).length===Object.keys(a).length&&Object.keys(b).every(k=>igual(a[k],b[k])):a===b;
let erros=0,pares=0;
casos.forEach(([t,c],i)=>{
 const m=feito(t,c),js=arquivo(m).parts.map((q,j)=>[q.function,q.c,q.l,m.pecas[j].fita,m.pecas[j].mat,m.pecas[j].esp,q.machining]);
 if(!igual(js,py[i])){erros++;if(erros<4)console.log('DIFERENTE do Python',t,JSON.stringify(c),js.find((v,j)=>!igual(v,py[i][j])))}
 // Cada furo de topo tem de encontrar o furo da face vizinha, no mesmo ponto do espaço.
 const faces=[],raso=f=>f.tipo==='cavilha'&&f.prof===11&&/[CL]/.test(f.face);
 const et=etapas(m).flatMap(e=>e.pecas);if(et.length!==m.pecas.length||new Set(et).size!==et.length){erros++;console.log('ETAPAS',t,et.length,m.pecas.length)}
 for(const p of m.pecas)for(const f of p.furos)if(f.face==='int'||f.face==='ext'||raso(f))faces.push({p,f,at:mundo(p,f.x,f.y,raso(f)?p.esp/2:f.face==='int'?0:p.esp),usado:0});
 for(const p of m.pecas)for(const f of p.furos){
  const alvo={cavilha:'cavilha','minifix haste':'minifix pino','parafuso topo':'parafuso passante','parafuso da frente':'guia da frente'}[f.tipo],frente=f.tipo==='parafuso da frente';if(!alvo||raso(f)||!(frente||['L1','L2','C1','C2'].includes(f.face)))continue;
  const a=mundo(p,f.x,f.y,frente?p.esp:p.esp/2),b=faces.find(q=>q.p!==p&&!q.usado&&q.f.tipo===alvo&&Math.hypot(...q.at.map((v,k)=>v-a[k]))<.8);
  if(b){b.usado=1;pares++}else{erros++;if(erros<8)console.log('SEM PAR',p.funcao,f,a.map(Math.round),JSON.stringify(c))}
 }
 for(const q of faces)if(['cavilha','minifix pino','parafuso passante','guia da frente'].includes(q.f.tipo)&&!q.usado){erros++;if(erros<8)console.log('FURO SOLTO',q.p.funcao,q.f)}
 // Corrediça: furo da gaveta e o da lateral na mesma altura, 3 mm um do outro.
 const cor=re=>m.pecas.filter(p=>re.test(p.funcao)).flatMap(p=>p.furos.filter(f=>f.tipo==='corrediça').map(f=>mundo(p,f.x,f.y))),fixos=cor(/^Lateral (direita|esquerda)$/);
 for(const a of cor(/gaveta/))if(!fixos.some(b=>Math.abs(a[1]-b[1])<.2&&Math.abs(a[2]-b[2]-3)<.2)){erros++;if(erros<8)console.log('CORREDIÇA',a)}
});
// Canto: gira cada porta sozinha, com puxador (no original só a chapa, lá o puxador da esquerda já pega na direita), e vê se encosta na outra (fechada) ou na régua. Vista de cima.
const cx=(p,x0,x1,z0,z1,a=0)=>{const pts=[];for(let i=0;i<=60;i++)for(let j=0;j<=4;j++){const u=x0+(x1-x0)*i/60-p.L,v=z0+(z1-z0)*j/4-p.esp,q=mundo(p,p.L+u*Math.cos(a)+v*Math.sin(a),0,p.esp-u*Math.sin(a)+v*Math.cos(a));pts.push([q[0],q[2]])}return pts};
const corpo=(p,a,so)=>[[0,p.L,0,p.esp],...(so?[]:p.puxador==='perfil'?[[0,p.L,0,p.esp+3]]:p.puxador?[[ALCA.borda-6,ALCA.borda+6,p.esp,p.esp+ALCA.sai]]:[])].map(b=>cx(p,...b,a));
const cruza=(a,b)=>a.some(A=>b.some(B=>{const l=k=>[Math.min(...B.map(q=>q[k])),Math.max(...B.map(q=>q[k]))],[x0,x1]=l(0),[y0,y1]=l(1);return A.some(([x,y])=>x>x0+.01&&x<x1-.01&&y>y0+.01&&y<y1-.01)}));
let giros=0;
for(const [t,c] of casos)if(t==='c'){
 const m=canto(c),ac=n=>m.pecas.find(p=>p.funcao===n),d=ac('Porta direita'),e=ac('Porta esquerda'),rs=[ac('Régua do canto'),ac('Régua do canto y')].filter(Boolean).flatMap(p=>corpo(p,0));
 for(const [q,o] of [[e,d],[d,e]]){let bate=false;const so=c.portasCanto==='original';for(let g=1;g<=105;g+=2)if(cruza(corpo(q,g*Math.PI/180,so),[...corpo(o,0,so),...rs])||cruza([...corpo(o,0,so),...rs],corpo(q,g*Math.PI/180,so))){bate=true;break}
  giros++;const espera=c.portasCanto==='original'&&q===e;if(bate!==espera){erros++;console.log('PORTA',q.funcao,bate?'bate':'não bate',JSON.stringify(c))}}
}
console.log(giros,'aberturas de porta conferidas');
console.log(casos.length,'módulos,',pares,'encaixes conferidos,',erros,'erros');process.exit(erros?1:0);
