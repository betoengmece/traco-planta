// Roda a análise da aba Ensaio na cozinha atual, sem navegador. Falha se houver encaixe, parede ou percurso bloqueado.
import {readFileSync} from 'node:fs';
const D=new URL('../../dist/',import.meta.url),v=readFileSync(new URL('montagem-fisica.mjs',D),'utf8').match(/conjunto-modelo\.mjs(\?v=\d+)/)[1];
const {cozinha,paraCentral}=await import(new URL('conjunto-modelo.mjs'+v,D)),{normal,rebuild,analyze,motions,trial}=await import(new URL('montagem-fisica.mjs',D));
const m=cozinha({cook:'esq',bal:'L',yn:145,y0:170}),r=rebuild(m,JSON.parse(JSON.stringify(paraCentral(m,'tudo')))),a=analyze(r,normal);
const ruim=[...r.notes,...a.errors,...a.access].map(e=>e[0]);for(const x of motions(r)){const h=trial(r,normal,x);if(h)ruim.push(x.name+' toca '+(h.q?.name||h.side)+' em '+h.a)}
console.log(r.total,'peças',r.pairs,'cavilhas com par',r.blocks.length,'movimentos');if(ruim.length){console.log(ruim);process.exit(1)}console.log('tudo certo');
