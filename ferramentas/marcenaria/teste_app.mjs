// Confere o gerador do app (dist/marcenaria-modulo.mjs) com o modulos.py e com o encaixe das peças em 3D.
import {execFileSync} from 'node:child_process';import {fileURLToPath} from 'node:url';import {dirname} from 'node:path';
import {balcao,gaveteiro,arquivo,mundo} from '../../dist/marcenaria-modulo.mjs';
const aqui=dirname(fileURLToPath(import.meta.url)),casos=[];
for(const W of [450,500,600,900,1000])for(const [H,D] of [[700,550],[720,500]])for(const rodape of [0,80,100])for(const fundo of [15,6])for(const puxador of ['perfil','comum'])for(const fix of ['parafuso','cavilha'])
 casos.push(['b',{W,H,D,rodape,fundo,puxador,fix,portas:2,prateleiras:1}],['b',{W,H,D,rodape,fundo,puxador,fix,portas:1,prateleiras:0}],...[2,3].map(gavetas=>['g',{fundoGaveta:gavetas===2?6:15,W,H,D,rodape,fundo,puxador,fix,gavetas}]));
const py=JSON.parse(execFileSync('python3',['-c',`
import sys,json;sys.path.insert(0,${JSON.stringify(aqui)})
from modulos import *
o=[]
for t,c in json.load(sys.stdin):
    a=(c['W'],c['H'],c['D'],c['rodape']);k=dict(fundo=float(c['fundo']),puxador=c['puxador'],fix=c['fix'])
    m=balcao(*a,portas=c['portas'],prateleiras=c['prateleiras'],**k) if t=='b' else gaveteiro(*a,gavetas=c['gavetas'],fundo_gaveta=float(c['fundoGaveta']),**k)
    o.append([[p.funcao,p.C,p.L,p.fita,p.mat,p.esp,usinagem(p)] for p in m.pecas])
print(json.dumps(o))`],{input:JSON.stringify(casos),maxBuffer:1e9}));
const igual=(a,b)=>typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<.11:a&&b&&typeof a==='object'?Object.keys(b).length===Object.keys(a).length&&Object.keys(b).every(k=>igual(a[k],b[k])):a===b;
let erros=0,pares=0;
casos.forEach(([t,c],i)=>{
 const m=t==='b'?balcao(c):gaveteiro(c),js=arquivo(m).parts.map((q,j)=>[q.function,q.c,q.l,m.pecas[j].fita,m.pecas[j].mat,m.pecas[j].esp,q.machining]);
 if(!igual(js,py[i])){erros++;if(erros<4)console.log('DIFERENTE do Python',t,JSON.stringify(c),js.find((v,j)=>!igual(v,py[i][j])))}
 // Cada furo de topo tem de encontrar o furo da face vizinha, no mesmo ponto do espaço.
 const faces=[];
 for(const p of m.pecas)for(const f of p.furos)if(f.face==='int'||f.face==='ext')faces.push({p,f,at:mundo(p,f.x,f.y,f.face==='int'?0:p.esp),usado:0});
 for(const p of m.pecas)for(const f of p.furos){
  const alvo={cavilha:'cavilha','minifix haste':'minifix pino','parafuso topo':'parafuso passante','parafuso da frente':'guia da frente'}[f.tipo],frente=f.tipo==='parafuso da frente';if(!alvo||!(frente||['L1','L2','C1','C2'].includes(f.face)))continue;
  const a=mundo(p,f.x,f.y,frente?p.esp:p.esp/2),b=faces.find(q=>q.p!==p&&!q.usado&&q.f.tipo===alvo&&Math.hypot(...q.at.map((v,k)=>v-a[k]))<.8);
  if(b){b.usado=1;pares++}else{erros++;if(erros<8)console.log('SEM PAR',p.funcao,f,a.map(Math.round),JSON.stringify(c))}
 }
 for(const q of faces)if(['cavilha','minifix pino','parafuso passante','guia da frente'].includes(q.f.tipo)&&!q.usado){erros++;if(erros<8)console.log('FURO SOLTO',q.p.funcao,q.f)}
 // Corrediça: furo da gaveta e o da lateral na mesma altura, 3 mm um do outro.
 const cor=re=>m.pecas.filter(p=>re.test(p.funcao)).flatMap(p=>p.furos.filter(f=>f.tipo==='corrediça').map(f=>mundo(p,f.x,f.y))),fixos=cor(/^Lateral (direita|esquerda)$/);
 for(const a of cor(/gaveta/))if(!fixos.some(b=>Math.abs(a[1]-b[1])<.2&&Math.abs(a[2]-b[2]-3)<.2)){erros++;if(erros<8)console.log('CORREDIÇA',a)}
});
console.log(casos.length,'módulos,',pares,'encaixes conferidos,',erros,'erros');process.exit(erros?1:0);
