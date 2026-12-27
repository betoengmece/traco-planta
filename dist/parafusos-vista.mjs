// Quais cabeças de parafuso ficam à vista. Usado aqui e no 3D Builds.
const EI={x:0,y:1,z:2},frente=p=>/^(Porta|Frente)/.test(p.nome);
// Cabeças de parafuso à vista: nada a menos de 3,3 cm na frente delas, fora portas e frentes de gaveta. fechado = aparece até com tudo fechado.
export function expostos(m,PEDRA){
 const L=[[-5,0,-5,5,270,175],[285,0,-5,5,270,175],[-5,0,-5,295,270,5],...PEDRA],dentro=(b,p,f=0)=>[0,1,2].every(i=>p[i]>b[i]-f&&p[i]<b[i]+b[i+3]+f),out=[];
 for(const f of m.ferr){
  if(!f.comp||f.naCant||!['parafuso','moldura','longo','m50','uniao','parede','bucha8'].includes(f.tipo))continue;
  let cab=f.cab,dir=f.dir,dono;
  if(!cab){const k=EI[f.eixo];for(const s of [-1,1]){const e=[...f.c];e[k]+=s*f.comp/2;const q=[...f.c];q[k]=e[k]-s*.5;
    const p=m.pecas.find(p=>p.mod===f.mod&&dentro(p.box,q,.01)&&Math.abs(p.box[k+3]-p.esp/10)<.02&&Math.abs((s<0?p.box[k]:p.box[k]+p.box[k+3])-e[k])<.06);if(p){cab=e;dir=[0,0,0];dir[k]=-s;dono=p;break}}
   if(!cab)continue}
  dono??=m.pecas.find(p=>dentro(p.box,cab.map((v,i)=>v+dir[i]*.4),.01));
  if(dir[1]>0&&cab[1]<16||dir[1]<0&&cab[1]>150&&!m.pecas.some(p=>p.box[1]>cab[1]+5&&dentro(p.box,[cab[0],p.box[1]+.5,cab[2]])))continue; // embaixo da base e em cima dos aéreos ninguém vê
  let ok=true,porta=false;for(let k=.1;k<=60;k+=.2){const p=cab.map((v,i)=>v-dir[i]*k);
   if(k<3.3&&(L.some(b=>dentro(b,p))||m.pecas.some(o=>o!==dono&&!frente(o)&&dentro(o.box,p)))){ok=false;break}
   if(m.pecas.some(o=>o!==dono&&dentro(o.box,p))||L.some(b=>dentro(b,p))){porta=true;break}}
  if(ok)out.push({cab,dir,dono,tipo:f.tipo,mod:f.mod,fechado:!porta});
 }
 return out}
// Cantoneira como chapinha em L: uma aba de 2,5 mm em cada peça que ela toca. Devolve as abas, em cm.
export function abas(f,pecas){
 const b=f.box,t=.25,out=[];
 for(let k=0;k<3;k++)for(const s of [0,1]){const face=s?b[k]+b[k+3]:b[k],o=[0,1,2].filter(i=>i!==k);
  if(!pecas.some(p=>Math.abs((s?p.box[k]:p.box[k]+p.box[k+3])-face)<.13&&o.every(i=>Math.min(b[i]+b[i+3],p.box[i]+p.box[i+3])-Math.max(b[i],p.box[i])>.6)))continue;
  const q=[...b];q[k+3]=t;if(s)q[k]=face-t;out.push(q)}
 return out.length>1?out:[b];
}
