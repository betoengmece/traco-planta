import {modelo} from '../../dist/raiox12.mjs';
const {pecas,ferr}=modelo();
const L=`700x550*10 689.5x879 1214x550 1214x90 1214x100 689.5x1229 664x513.3 498.3x187.33*6 357x182.33*6 372x477.3*3 194.33x442.5*3 776x443.3 659x397.75*2 864x550 864x90 864x100 659x445.5*2 700x52 700x70 114x550 114x90 114x100 659x144 164x550 164x90 164x100 535x100*4 101x95*4 116x514*2 659x194 929x550 929x90 929x100 689.5x944 700x603 700x60 664x70*2 929x443.3 659x356`;
const c=(a,b)=>[a,b].map(n=>Math.round(n)).sort((x,y)=>x-y).join('x'),q={};let t=0;
for(const s of L.split(' ')){const [d,n=1]=s.split('*'),[a,b]=d.split('x').map(Number);q[c(a,b)]=(q[c(a,b)]||0)+ +n;t+=+n}
for(const p of pecas){q[c(p.C,p.L)]=(q[c(p.C,p.L)]||0)-1;
 const d=p.box.slice(3).map(v=>v*10).sort((a,b)=>b-a),e=[p.C,p.L,18].sort((a,b)=>b-a);if(d.some((v,i)=>Math.abs(v-e[i])>.8))console.log('medida',p.mod,p.nome,d,e)}
console.log(t,pecas.length,Object.entries(q).filter(e=>e[1]));
// colisões (o fundo entra nos rasgos, 0,75)
for(let i=0;i<pecas.length;i++)for(let j=i+1;j<pecas.length;j++){const a=pecas[i].box,b=pecas[j].box,o=[0,1,2].map(k=>Math.min(a[k]+a[k+3],b[k]+b[k+3])-Math.max(a[k],b[k]));
 if(Math.min(...o)>.06&&!/Fundo/.test(pecas[i].nome+pecas[j].nome))console.log('colide',pecas[i].mod,pecas[i].nome,'|',pecas[j].mod,pecas[j].nome,o.map(v=>v.toFixed(2)))}
const n={};for(const f of ferr)n[f.tipo]=(n[f.tipo]||0)+1;console.log(n,pecas.filter(p=>p.manual).length);
