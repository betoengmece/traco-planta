// Confere o arquivo do Corte Cloud da cozinha toda: lê de volta pela regra da central e compara com o 3D. Uso: node teste_arquivo.mjs [saida.json]
import fs from 'node:fs';import {cozinha,paraCentral,EXTRAS,NA_OBRA} from '../../dist/conjunto-modelo.mjs';
const m=cozinha(),{parts}=paraCentral(m,'tudo'),ps=m.mods.flatMap(x=>m.pecas.filter(p=>p.mod===x.chave));
let erros=0;const erro=(...a)=>{erros++;console.log(...a)},sem=[];
if(parts.length!==ps.length+EXTRAS.length)erro('quantidade',parts.length,ps.length);
const mundo=[];
parts.slice(0,ps.length).forEach((j,i)=>{const p=ps[i],n=p.mod+' · '+p.nome,u=j.machining;
 if(j.c!==p.C||j.l!==p.L||j.function!==p.nome)erro('ordem',n);if(!(j.c>0&&j.l>0&&j.quantity>0))erro('medida',n);
 if(p.rasgoL)erro('rasgo atravessado, a central não faz',n,p.rasgoL);if(p.rasgos.length>1)erro('dois rasgos',n);
 if(u&&(p.L>1000||p.C<200))erro('a central recusa usinar',n);
 if(p.manual){if(p.furos.length)sem.push(n);if(u?.horizontalDrills.length||u?.verticalDrills.length)erro('pequena com furo',n);return}
 if(!u)return;if(p.C<200)erro('menos de 200 mm e com furo',n);
 const l=[];for(const d of [...u.horizontalDrills,...u.verticalDrills]){const hz=!!d.direction;
  // canto 0 = C1/L2, 1 = C1/L1, 2 = C2/L1, 3 = C2/L2. x corre em C, y em L
  const C=[0,3].includes(d.corner)?d.x:p.C-d.x,L=[0,1].includes(d.corner)?d.y:p.L-d.y,z=hz?d.z:d.face==='i'?0:p.esp;
  l.push({C,L,d,hz});mundo.push({n,p,d,hz,w:p.pos.O.map((o,k)=>o+(p.pos.U[k]*L+p.pos.V[k]*C+p.pos.N[k]*z)/10)});
  if(C<-.1||C>p.C+.1||L<-.1||L>p.L+.1)erro('fora da peça',n,C,L);
  if(!hz&&d.depth>p.esp+.01)erro('mais fundo que a peça',n,d);if(!hz&&!d.bolthole&&d.depth>p.esp-3)erro('quase vara',n,d);
  if(!hz&&Math.min(C,L,p.C-C,p.L-L)<d.diameter/2)erro('furo cortado na borda',n,C.toFixed(1),L.toFixed(1),d.diameter)}
 const f=p.furos.filter(f=>!NA_OBRA.includes(f.tipo));if(l.length!==f.length)erro('faltam furos',n);
 for(const q of f)if(!l.some(h=>Math.hypot(h.L-q.x,h.C-q.y)<.15&&h.d.diameter===q.d&&h.d.depth===q.prof))erro('furo mudou de lugar',n,q);
 for(let a=0;a<l.length;a++)for(let b=a+1;b<l.length;b++){const A=l[a],B=l[b];if(A.hz===B.hz&&(A.hz||A.d.face===B.d.face)&&Math.hypot(A.C-B.C,A.L-B.L)<(A.d.diameter+B.d.diameter)/2+.5)erro('furos se encostam',n,A.C.toFixed(1),A.L.toFixed(1),A.d.diameter,B.C.toFixed(1),B.L.toFixed(1),B.d.diameter)}
 const g=u.furrowMachining;if(g){const L0=p.L-g.distance-g.width;if(Math.abs(L0-p.rasgos[0][0])>.11)erro('rasgo',n);for(const h of l)if(!h.hz&&h.d.face==='i'&&h.L>L0-h.d.diameter/2&&h.L<L0+g.width+h.d.diameter/2)erro('furo no rasgo',n,h.C,h.L)}
});
// cavilha: cada furo de topo encontra o da face, no mesmo ponto do móvel montado
let pares=0;for(const h of mundo.filter(h=>h.hz&&h.d.diameter===8&&h.d.depth===20))mundo.some(o=>o.p!==h.p&&o.d.diameter===8&&Math.hypot(...o.w.map((v,k)=>v-h.w[k]))<.06)?pares++:erro('cavilha sem par',h.n,h.w);
const q=parts.reduce((a,p)=>a+p.quantity,0),mat={};for(const p of parts)mat[p.material]=(mat[p.material]||0)+p.quantity;
console.log(q,'peças',mat,'com usinagem',parts.filter(p=>p.machining).length,'cavilhas com par',pares,'| sem furo por serem pequenas:',sem);
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify({parts},null,1));
console.log(erros?erros+' erros':'tudo certo');process.exitCode=erros?1:0;
