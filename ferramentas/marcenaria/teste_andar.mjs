// Andar pela cozinha e realidade aumentada: node teste_andar.mjs
import fs from 'node:fs';import {cozinha,PEDRA,GRANITO} from '../../dist/conjunto-modelo.mjs';import {anda,livre,pedraComCuba,OLHOS} from '../../dist/andar.mjs';import {solidos,usda,usdz,CFG} from './ra.mjs';
let erros=0;const ok=(c,t)=>{if(!c){erros++;console.log('ERRO',t)}},m=cozinha(CFG),el=m.eletros,cx=[...PEDRA,el.depurador,el.micro,el.geladeira,...m.pecas.map(p=>p.box)];
ok(livre([175,OLHOS,250],cx),'começa dentro de alguma coisa');
let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
let p=[175,OLHOS,250],n=0,perto=1e9;for(let i=0;i<20000;i++){if(i%40===0){var d=[rnd()-.5,(rnd()-.5)*.6,rnd()-.5].map(v=>v*14)}p=anda(p,d,cx);n++;ok(livre(p,cx,6.9),'atravessou '+p);perto=Math.min(perto,p[2])}
let q=anda([110,OLHOS,250],[0,0,-400],cx);ok(q[2]>=34+6.9&&q[2]<45||q[1]<170,'de pé, chega perto dos aéreos '+q);q=anda([110,60,250],[0,0,-400],cx);ok(q[2]>57&&q[2]<68,'agachado, para nos balcões '+q);
const pc=pedraComCuba(PEDRA,GRANITO),area=l=>l.reduce((a,b)=>a+b[3]*b[5],0);ok(Math.abs(area(PEDRA)-34*56-area(pc.pedra))<.01,'recorte da cuba');
for(const [k,a] of [['fechada',false],['aberta',true]]){const S=solidos(m,a),f=new URL(`../../dist/assets/cozinha-${k}.usdz`,import.meta.url);ok(fs.readFileSync(f).equals(usdz(usda(S))),`cozinha-${k}.usdz está velho: rode ra.mjs`);ok(S.every(s=>s.b.slice(3).every(v=>v>0)),'sólido sem espessura')}
console.log(n,'passos, chegou a',perto.toFixed(1),'cm do fundo');console.log(erros?erros+' erros':'tudo certo');process.exitCode=erros?1:0;
