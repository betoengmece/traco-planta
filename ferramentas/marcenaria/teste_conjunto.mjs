// Confere a Cozinha completa: medidas, colisões, furos, giro das portas, ordem de montagem e parafusos. Uso: node ferramentas/marcenaria/teste_conjunto.mjs [-v]
import {cozinha,PEDRA,totais,JUNTO,PROIBIDO,PROIBIDOF,PROIBIDOG,JUNTAS} from '../../dist/conjunto-modelo.mjs';
let erros=0;const erro=(...a)=>{erros++;console.log(...a)},V=process.argv.includes('-v'),EIX={x:0,y:1,z:2};
const nome=p=>p.mod+' · '+p.nome,sobra=(a,b)=>[0,1,2].map(k=>Math.min(a[k]+a[k+3],b[k]+b[k+3])-Math.max(a[k],b[k]));
const dentro=(b,p,f=0)=>[0,1,2].every(i=>p[i]>b[i]-f&&p[i]<b[i]+b[i+3]+f);
const move=(b,d,k)=>b.map((v,i)=>i<3?v+d[i]*k:v),varre=(b,d,k)=>{const c=move(b,d,k);return [0,1,2].map(i=>Math.min(b[i],c[i])).concat([0,1,2].map(i=>b[i+3]+Math.abs(d[i]*k)))};
const PAREDES=[{nome:'parede da pia',box:[-5,0,0,5,270,170]},{nome:'parede da geladeira',box:[285,0,0,5,270,166]},{nome:'parede do fundo',box:[-5,0,-5,295,270,5]},{nome:'chão',box:[0,-5,0,285,5,200]}];
const GRANITO=PEDRA.map(box=>({nome:'granito',box}));
for(const cfg of [{},{t:36},{canto:'vazio'},{y0:145},{y0:145,canto:'vazio',t:36},{y0:150,H:80,t:36,teto:280},{H:60},{H:85,yn:140,teto:300},{y0:180,H:60,teto:290},{y0:155,gel:170},{cook:'esq'},{cook:'esq',t:36},{cook:'esq',H:60},{cook:'esq',canto:'vazio'},{cook:'esq',yn:145},{cook:'esq',yn:145,y0:170},{cook:'esq',yn:145,t:36},{cook:'esq',yn:145,y0:170,bal:'L'},{cook:'esq',yn:145,bal:'L',t:36}]){
 const m=cozinha(cfg),{pecas}=m,mod=Object.fromEntries(m.mods.map(x=>[x.chave,x]));
 for(const p of pecas){
  const d=p.box.slice(3).map(v=>v*10).sort((a,b)=>b-a),e=[p.C,p.L,p.esp].sort((a,b)=>b-a);if(d.some((v,i)=>Math.abs(v-e[i])>.8)&&!p.aparar)erro('medida',nome(p),d,e);
  const {U,V,N}=p.pos,v=[N[1]*U[2]-N[2]*U[1],N[2]*U[0]-N[0]*U[2],N[0]*U[1]-N[1]*U[0]];if(v.some((n,i)=>Math.abs(n-V[i])>1e-6))erro('eixos',nome(p));
  const c=p.loc([0,1,2].map(i=>p.box[i]+p.box[i+3]/2));if(!p.aparar&&(Math.abs(c[0]-p.L/2)>.6||Math.abs(c[1]-p.C/2)>.6||Math.abs(c[2]-p.esp/2)>.1))erro('origem',nome(p),c,p.L,p.C);
  if(!p.aparar&&m.med.BL)for(const [w,k] of [[p.C,V],[p.L,U]]){const i=k.findIndex(n=>Math.abs(n)>.5);if(Math.abs(p.box[i+3]*10-w)>.35)erro('C e L trocados?',nome(p),p.C,p.L,p.box.slice(3))}
  for(const f of p.furos)if(f.x<-.05||f.x>p.L+.05||f.y<-.05||f.y>p.C+.05)erro('furo fora',nome(p),f);
  if(Math.max(p.C,p.L)>2735||Math.min(p.C,p.L)>1835)erro('maior que a chapa',nome(p));
 }
 const caixas=[...pecas.map(p=>({n:nome(p),b:p.box,f:/Fundo/.test(p.nome)})),...Object.entries(m.eletros).map(([n,b])=>({n,b})),...GRANITO.map(g=>({n:g.nome,b:g.box})),...PAREDES.map(g=>({n:g.nome,b:g.box}))];
 for(let i=0;i<caixas.length;i++)for(let j=i+1;j<caixas.length;j++){const a=caixas[i],b=caixas[j],o=sobra(a.b,b.b);
  if(Math.min(...o)>.06&&!a.f&&!b.f&&!/parede|chão/.test(a.n+b.n.slice(0,0))&&!(b.n==='geladeira'&&m.avisos.some(t=>t.includes('geladeira'))))erro('colide',a.n,'|',b.n,o.map(v=>v.toFixed(2)))}
 // cada furo de topo tem o par na face da vizinha
 const mundo=(p,f)=>p.pos.O.map((o,i)=>o+(p.pos.U[i]*f.x+p.pos.V[i]*f.y+p.pos.N[i]*({int:0,ext:p.esp}[f.face]??p.esp/2))/10);
 let pares=0;for(const p of pecas)for(const f of p.furos.filter(f=>/^[CL]/.test(f.face))){
  const q=mundo(p,f),ok=pecas.some(o=>o!==p&&(o.mod===p.mod||/^minifix/.test(f.tipo))&&o.furos.some(g=>g.tipo.split(' ')[0]===f.tipo.split(' ')[0]&&Math.hypot(...mundo(o,g).map((v,i)=>v-q[i]))<1.9));ok?pares++:erro('sem par',nome(p),f)}
 for(const p of pecas.filter(p=>/^Porta/.test(p.nome))){if(p.furos.filter(f=>f.tipo==='dobradiça 35').length!==2)erro('dobradiça',nome(p),p.furos);if(!p.dob&&!p.sobe)erro('sem calço',nome(p))}

 // 1. nenhuma peça solta: parafuso, cavilha, corrediça, dobradiça, cantoneira ou cola
 const pega=(f,p)=>{if(f.comp){const k=EIX[f.eixo],a=f.c[k]-f.comp/2,z=f.c[k]+f.comp/2;return Math.min(z,p.box[k]+p.box[k+3])-Math.max(a,p.box[k])>.45&&[0,1,2].every(i=>i===k||f.c[i]>p.box[i]&&f.c[i]<p.box[i]+p.box[i+3])}return Math.min(...sobra(f.box,p.box))>-.12};
 const fixa=m.ferr.filter(f=>!['puxador','furo','comprar','passagem','pistao'].includes(f.tipo));
 const corpo=p=>pecas.filter(o=>o.mod===p.mod&&o.nome.split(' · ')[0]===p.nome.split(' · ')[0]); // em 36 mm, a chapa e os engrossos são colados
 for(const p of pecas){const c=corpo(p),n=fixa.filter(f=>(!f.box||f.mod===p.mod)&&c.some(q=>pega(f,q))).length;if(!n&&!/^Fundo/.test(p.nome)&&!p.aparar)erro('sem fixação',nome(p));else if(n<2&&!/^Fundo/.test(p.nome)&&!p.aparar&&V)console.log('  só',n,'fixação',nome(p))}
 // 2. parafuso da obra: morde a 2ª peça sem furar do outro lado, e não bate em outro nem no calço
 const ob=m.ferr.filter(f=>f.cab),pt=(f,k)=>f.cab.map((v,i)=>v+f.dir[i]*k);
 for(const f of ob){
  const l=pecas.filter(p=>pega(f,p));if(!/^(parede|bucha8)$/.test(f.tipo)&&l.length<2)erro('parafuso pega uma peça só',f.mod,f.tipo,f.cab,l.map(nome));
  const fim=pt(f,f.comp+.12);if(!/^(parede|bucha8)$/.test(f.tipo)&&!l.some(p=>dentro(p.box,fim)))erro('parafuso sai do outro lado',f.mod,f.tipo,f.cab.map(v=>v.toFixed(1)),l.map(nome));
  const cab=pt(f,-.06),tampa=!f.banca&&!f.antes&&pecas.find(p=>dentro(p.box,cab,-.01));if(tampa)erro('cabeça enterrada',f.mod,f.tipo,nome(tampa));
 }
 for(let i=0;i<fixa.length;i++)for(let j=i+1;j<fixa.length;j++){const a=fixa[i],b=fixa[j];if(!a.comp||!b.comp||!a.cab&&!b.cab||a.tipo==='dobradica'||b.tipo==='dobradica')continue;
  const seg=f=>{const k=EIX[f.eixo],b=f.c.map(v=>v-f.d/2).concat([f.d,f.d,f.d]);b[k]=f.c[k]-f.comp/2;b[k+3]=f.comp;return b};
  if(Math.min(...sobra(seg(a),seg(b)))>-.15)erro('parafusos se batem',a.mod,a.tipo,a.c.map(v=>v.toFixed(1)).join(),'|',b.mod,b.tipo,b.c.map(v=>v.toFixed(1)).join())}
 for(const p of pecas.filter(p=>p.furos.some(f=>f.tipo==='calço dobradiça'))){const cs=p.furos.filter(f=>f.tipo==='calço dobradiça'),k=p.pos.N.findIndex(Boolean),mx=[];
  for(const a of cs)for(const b of cs){const d=[b.x-a.x,b.y-a.y];if(Math.abs(Math.hypot(...d)-32)<1&&(d[0]>1||d[1]>1))mx.push([(a.x+b.x)/2,(a.y+b.y)/2,d[0]>1])}
  for(const f of ob.filter(f=>EIX[f.eixo]===k&&pega(f,p))){const [x,y]=p.loc(f.c);for(const [cx,cy,h] of mx)if(Math.abs(x-cx)<(h?30:18)&&Math.abs(y-cy)<(h?18:30))erro('parafuso no calço',nome(p),x.toFixed(0),y.toFixed(0),'calço',cx,cy)}}
 // 3. parede: fora do cano, do fio e do rejunte; cabeça à frente do fundo; duas buchas ou mais por móvel
 for(const f of m.ferr.filter(f=>/^(parede|bucha8)$/.test(f.tipo))){const pia=f.dir[0]<0,z=f.cab[2],[c,pr]=f.dir[2]?[f.cab[0],PROIBIDOF]:pia?[z,PROIBIDO]:[z,PROIBIDOG];
  if(pr.some(([a,b])=>c>a&&c<b))erro('fura cano ou fio',f.mod,c);if(f.dir[2]&&JUNTAS.x.some(j=>Math.abs(j-c)<2))erro('fura no rejunte do fundo',f.mod,c);
  if(pia&&JUNTAS.z.some(j=>Math.abs(j-z)<2))erro('fura no rejunte',f.mod,z);
  if(f.tipo==='parede'&&!m.obra.furos.some(o=>o.mod===f.mod))erro('fora do gabarito',f.mod)}
 for(const x of m.mods.filter(x=>x.grupo==='aereo'))if(m.ferr.filter(f=>f.tipo==='parede'&&f.mod===x.chave).length<2)erro('poucas buchas',x.nome);
 // 4. ordem: cada grupo entra pelo lado previsto sem bater no que já está no lugar; e sobra espaço para a parafusadeira
 const ja=[],DIR={c:[0,1,0],b:[0,-1,0],d:[.707,0,.707]},vi=new Set(),curtos=[];let menor=60;
 for(const s of JUNTO){
  if(s.extra==='granito')ja.push(...GRANITO.map(g=>({n:'granito',b:g.box})));
  const passo=[],grupos=[];
  for(const [f,vem] of s.grupos){
   const g=pecas.filter(p=>f(p)&&!vi.has(p));if(!g.length&&!(m.med.cookE&&s.titulo==='Aéreos do fundo')&&!/^(Temperos|Balcões do fundo|Régua da parede)/.test(s.titulo))erro('grupo vazio',s.titulo);g.forEach(p=>vi.add(p));
   for(const p of g){const d=DIR[vem]||mod[p.mod].frente,alvo=[...ja,...PAREDES.map(w=>({n:w.nome,b:w.box}))].filter(o=>o.n!=='chão'||vem==='b');
    let bate=null;if(vem==='d'){for(let k=1;k<=80&&!bate;k++)bate=alvo.find(o=>Math.min(...sobra(move(p.box,d,k*.7),o.b))>.06)}
    else bate=alvo.find(o=>Math.min(...sobra(varre(p.box,d,vem==='c'||vem==='b'?25:/^Porta/.test(p.nome)?32:/^(Apoio da régua|Régua da parede|Régua de baixo da parede)/.test(p.nome)?45:80),o.b))>.06);
    if(bate&&!/^Fundo/.test(p.nome)&&!(p.aparar))erro('não entra',s.titulo,nome(p),'bate em',bate.n)}
   ja.push(...g.map(p=>({n:nome(p),b:p.box,p})));passo.push(...g);grupos.push(g);
  }
  for(const f of ob.filter(f=>!f.feito&&f.mod&&passo.some(p=>p.mod===f.mod||pega(f,p)))){
   const l=pecas.filter(p=>pega(f,p));if(l.some(p=>!vi.has(p)))continue;f.feito=true;if(f.banca)continue;
   const junto=!/^(parede|bucha8)$/.test(f.tipo)&&grupos.find(g=>l.every(p=>g.includes(p))); // montado no chão, antes de subir
   const lim=junto?junto.map(p=>({n:nome(p),b:p.box})).filter(o=>!/· (Prateleira|Porta)/.test(o.n)):[...ja.filter(o=>!/· (Prateleira|Porta)/.test(o.n)&&!(f.mod==='Réguas'&&/gaveta \d/.test(o.n))) // o calço do vão se prende sem as gavetas
   ,...PAREDES.map(w=>({n:w.nome,b:w.box}))];let livre=60,quem='';
   for(const o of lim){for(let k=1;k<livre;k++)if(pt(f,-k).every((v,i)=>{const r=f.dir[i]?0:1.2;return v>o.b[i]-r&&v<o.b[i]+o.b[i+3]+r})){livre=k;quem=o.n;break}}
   f.livre=livre;f.passo=s.titulo;menor=Math.min(menor,livre);if(livre<24)curtos.push([livre,f,quem]);if(livre<9)erro('parafusadeira não entra',s.titulo,f.mod,f.tipo,f.cab.map(v=>v.toFixed(1)),livre,quem)}
 }
 for(const p of pecas)if(!vi.has(p))erro('fora da ordem',nome(p));for(const f of ob)if(!f.feito)erro('parafuso sem passo',f.mod,f.tipo,f.cab);
 // 5. portas: abrem pelo menos 95° com as outras fechadas
 const el=[...Object.entries(m.eletros).map(([n,b])=>({mod:'',nome:n,box:b})),...GRANITO.map(g=>({...g,mod:''})),...PAREDES.map(g=>({...g,mod:''}))],giros=[];
 for(const p of pecas.filter(p=>/^Porta/.test(p.nome)&&(p.dob||p.sobe))){
  const iw=p.fr.findIndex(Boolean),s=p.fr[iw],b=p.box,iu=p.sobe?1:iw?0:2,io=[0,1,2].find(i=>i!==iw&&i!==iu),lado=p.sobe?1:p.dob;
  const px=lado<0?b[iu]:b[iu]+b[iu+3],pw=s>0?b[iw]+b[iw+3]:b[iw],lu=-lado;let ate=null;
  for(let g=3;g<=110&&!ate;g++){const a=g*Math.PI/180;
   for(let i=0;i<=24&&!ate;i++)for(const q of [0,.9,1.8])for(const y of [b[io]+1,b[io]+b[io+3]/2,b[io]+b[io+3]-1]){
    const du=b[iu+3]*i/24,u=du*Math.cos(a)+q*Math.sin(a),w=du*Math.sin(a)-q*Math.cos(a),c=[0,0,0];c[io]=y;c[iu]=px+lu*u;c[iw]=pw+s*w;
    const h=pecas.find(o=>o!==p&&dentro(o.box,c,-.05)&&!(o.mod===p.mod&&!/^Porta|^Frente|Fechamento|Vista/.test(o.nome)))||el.find(o=>dentro(o.box,c,-.05));if(h){ate=[g,nome(h)];break}}}
  if(ate){giros.push([nome(p),...ate]);if(ate[0]<(p.limite||95))erro('porta abre pouco',nome(p),ate)}
 }
 // 6. eletros com folga, portas com vão e fundo em todo balcão
 for(const x of m.mods.filter(x=>x.grupo!=='moldura'&&x.nome!=='Réguas do balcão'))if(!pecas.some(p=>p.mod===x.chave&&p.nome==='Fundo'))erro('sem fundo',x.nome);
 if(!m.avisos.length&&(m.med.yd-87<60||m.med.yd-87>90))erro('altura do depurador',m.med.yd);
 if(m.med.VAO-80<.5)erro('vão do depurador');if(m.eletros.micro[2]<2)erro('micro-ondas encosta na parede');
 for(const p of pecas.filter(p=>/^Porta/.test(p.nome)&&p.grupo==='aereo'))for(const o of pecas.filter(o=>o!==p&&(o.mat==='moldura'||/^Régua|^Porta/.test(o.nome)))){const iw=p.fr.findIndex(Boolean),iu=iw?0:2,s=sobra(p.box,o.box);if(s[iw]<.5||s[1]<1)continue;const g=-s[iu];if(g>-.01&&g<.25)erro('folga da porta',nome(p),'|',nome(o),(g*10).toFixed(1)+' mm')}
 // 7. sarrafo: dentro do vão, com a travessa pousada nele, escondido pelo fundo e sem passar do alinhamento das outras linhas
 const sr=pecas.filter(p=>p.mat==='tira');for(const p of sr){const k=p.fr.findIndex(Boolean),tv=pecas.filter(o=>/^Travessa de fixação/.test(o.nome)&&Math.abs(o.box[1]-p.box[1]-p.box[4])<.01&&Math.min(sobra(o.box,p.box)[k],sobra(o.box,p.box)[2-k])>.5);
  if(tv.length!==1)erro('travessa não pousa no sarrafo',nome(p),tv.map(nome));if(Math.abs(p.box[1]+7-m.med.linha)>.01)erro('sarrafo fora da linha',nome(p))}
 if(sr.length!==18)erro('sarrafos',sr.length);
 console.log(JSON.stringify(cfg),pecas.length,'peças',m.ferr.length,'ferragens',pares,'pares','menor espaço para a parafusadeira',menor,'cm',m.avisos);
 if(V&&!Object.keys(cfg).length){console.log(giros);const q={};for(const [l,f,o] of curtos){const k=f.mod+' '+f.tipo+' '+o;(q[k]??=[]).push(l)}console.log(q);console.log(JSON.stringify(totais(m,['aereo','moldura'])),JSON.stringify(totais(m,['balcao'])),m.med)}
}
console.log(erros?erros+' erros':'tudo certo');process.exitCode=erros?1:0;
