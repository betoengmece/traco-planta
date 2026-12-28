// cm no espaço, mm no arquivo. Encaixe cinemático de sólidos rígidos.
import {JUNTO,PEDRA,RODAPE,paraCentral} from './conjunto-modelo.mjs?v=51'
const axes=[0,1,2],tol=.015,rad=Math.PI/180
export const shift=(b,v,k)=>b.map((x,i)=>i<3?x+k*v[i]:x)
const label=p=>p.mod+' · '+p.nome
const key=j=>JSON.stringify([j.complement,j.function])
function canonical(x){return JSON.stringify(x,(_,o)=>o&&typeof o==='object'&&!Array.isArray(o)?Object.fromEntries(Object.keys(o).sort().map(k=>[k,o[k]])):o)}
export function rebuild(m,data){
 const ref=paraCentral(m,'tudo').parts, slots=m.mods.flatMap(x=>m.pecas.filter(p=>p.mod===x.chave)),pool=new Map,notes=[],ps=[],holes=[]
 if(!Array.isArray(data?.parts)||!data.parts.length||data.parts.length>600)throw Error('Escolha o JSON completo exportado pelo Traço Planta.')
 let extra=0,total=0
 for(const j of data.parts){
  if(!Number.isInteger(j.quantity)||j.quantity<1||j.quantity>500||![j.c,j.l].every(n=>Number.isFinite(n)&&n>0&&n<6000)||typeof j.function!=='string'||typeof j.complement!=='string'||typeof j.material!=='string'||(total+=j.quantity)>1000)throw Error('Há uma linha inválida na lista de corte.')
  if(j.complement==='Extras da sobra'){extra+=j.quantity;continue}
  if(!pool.has(key(j)))pool.set(key(j),[])
  for(let n=0;n<j.quantity;n++)pool.get(key(j)).push(j)
 }
 for(const [id,p] of slots.entries()){
  const r=ref[id],arr=pool.get(key(r)),ix=arr?.findIndex(o=>canonical(o)===canonical(r)),j=arr?.splice(Math.max(ix,0),1)[0]
  if(!j){notes.push(['Falta '+label(p)]);continue}
  const e=Number(j.material.match(/(\d+(?:\.\d+)?)\s*(?:mm)?$/i)?.[1]||j.machining?.z)
  if(!(e>0&&e<=100))throw Error('Espessura desconhecida em '+label(p))
  const {O,U,V,N}=p.pos,xyz=(c,l,z)=>axes.map(k=>O[k]+(V[k]*c+U[k]*l+N[k]*z)/10)
  const size=axes.map(k=>(Math.abs(V[k])*j.c+Math.abs(U[k])*j.l+Math.abs(N[k])*e)/10)
  // Reconstrói a partir do canto de referência, preservando só a parte aparada na obra.
  const end=xyz(j.c,j.l,e), box=O.map((x,i)=>Math.min(x,end[i])).concat(size)
  if(p.aparar)for(const k of axes)if(p.box[k+3]<size[k]){box[k]=p.box[k];box[k+3]=p.box[k+3]}
  const q={...p,id,box,esp:e,j,name:label(p),dir:p.fr,changed:false}
  ps.push(q)
  if(canonical(r)!==canonical(j)){
   q.changed=true
   const dif=[j.c!==r.c||j.l!==r.l?'corte '+j.c+' × '+j.l+' em vez de '+r.c+' × '+r.l+' mm':'',r.material!==j.material?'material ou espessura':'',canonical(r.machining)!==canonical(j.machining)?'usinagem':''].filter(Boolean)
   notes.push([q.name+' • '+(dif.join(', ')||'acabamento ou outros campos'),q])
  }
  if(j.machining)for(const d of [...j.machining.horizontalDrills,...j.machining.verticalDrills]){
   const c=[0,3].includes(d.corner)?d.x:j.c-d.x,l=d.corner<2?d.y:j.l-d.y
   holes.push({q,d,w:xyz(c,l,d.direction?d.z:d.face==='i'?0:e)})
  }
 }
 if(!ps.length)throw Error('Não encontrei peças da cozinha atual nesse arquivo.')
 for(const a of pool.values())if(a.length)notes.push([a.length+' sem posição • '+a[0].complement+' · '+a[0].function])
 let pairs=0
 for(const h of holes.filter(h=>h.d.direction&&h.d.diameter===8&&h.d.depth===20)){
  if(holes.some(o=>o.q!==h.q&&o.d.diameter===8&&Math.hypot(...o.w.map((v,i)=>v-h.w[i]))<.06))pairs++
  else notes.push(['Cavilha sem par • '+h.q.name,h.q])
 }
 const blocks=[],seen=new Set
 function add(name,items,step,dir,len){
  if(!items.length)return
  const group={name,items,step,dir,len,index:blocks.length}
  blocks.push(group);for(const p of items){seen.add(p);p.group=group}
 }
 function env(name,box,step,dir,len){
  const p={name,mod:name,nome:name,box,id:500+ps.length,env:true,grupo:step===4||step===15?'balcao':'eletro'}
  ps.push(p);add(name,[p],step,dir,len)
 }
 JUNTO.forEach((s,i)=>{
  if(s.extra==='granito')PEDRA.forEach((b,k)=>env('Granito '+(k?'da pia':'do fundo'),b,i,[0,1,0],24))
  if(s.extra==='rodape')RODAPE.forEach(([x,z,w,d],k)=>env('Rodapé '+(k+1),[x,0,z,w,15,d],i,k===1?[1,0,0]:[0,0,1],12))
  if(s.extra==='eletros')for(const [n,b] of Object.entries(m.eletros))env(n,b,i,n==='geladeira'?[-1,0,0]:[0,0,1],65)
  let list=s.grupos.map(([f,d])=>[ps.filter(p=>!p.env&&!seen.has(p)&&f(p)),d])
  if(i===7&&m.med.cookE)list.reverse()
  for(const [a,d] of list){
   const split=[2,10,14].includes(i),names=split?[...new Set(a.map(p=>p.mod))]:[null]
   for(const n of names){
    const items=a.filter(p=>!seen.has(p)&&(!n||n===p.mod));if(!items.length)continue
    let dir=({d:[Math.SQRT1_2,0,Math.SQRT1_2],b:[0,-1,0],c:[0,1,0]})[d]||m.mods.find(x=>x.chave===items[0].mod).frente
    if(i===5||i===14||i===3&&items[0].canto2){
     for(const p of items)add(label(p),[p],i,p.fr||dir,i===5?8:32)
    }else add(n||([7,12].includes(i)?items[0].mod+' · '+items[0].nome:s.titulo),items,i,dir,d==='c'||d==='b'?25:i===13?45:80)
   }
  }
 })
 for(const p of ps)if(!seen.has(p)){notes.push(['Sem etapa • '+p.name,p]);add(p.name,[p],16,[0,0,1],30)}
 return {ps,blocks,notes,total,extra,pairs,m}
}
// Intervalo de interseção no percurso linear, incluindo a diagonal do canto.
export function sweep(a,b,v=[0,0,0],len=0){
 let lo=0,hi=len
 for(const i of axes){
  let l=b[i]-a[i]-a[i+3]+tol,r=b[i]+b[i+3]-a[i]-tol
  if(!v[i]){if(l>=0||r<=0)return null;continue}
  lo=Math.max(lo,Math.min(l/v[i],r/v[i]));hi=Math.min(hi,Math.max(l/v[i],r/v[i]))
  if(lo>hi)return null
 }
 return [lo,hi]
}
export const normal={w:285,L:170,R:166,left:0,right:0,dx:0,dz:0,tool:24}
export function walls(b,s){
 let [x,y,z,w,h,d]=b,r=[]
 for(const [name,n,len,offset] of [['Pia',s.left,s.L,x],['Geladeira',s.right,s.R,s.w-x-w]]){
  if(z>=len||z+d<0)continue
  const a=n/10/len,pen=a*(a>0?Math.min(len,z+d):Math.max(0,z))-offset
  if(pen>tol)r.push([name,pen])
 }
 if(z< -tol)r.push(['Fundo',-z])
 return r
}
function groove(p,q){
 return p.mod===q.mod&&/^Fundo/.test(p.nome+'')&&!!q.j?.machining?.furrowMachining
}
export function analyze(rec,s,order=rec.blocks){
 const {m,ps}=rec,errors=[],paths=new Map,ready=[],access=[],done=new Set()
 const origin=[s.dx/10,0,s.dz/10]
 for(const p of ps)p.b=shift(p.box,origin,1)
 for(const g of order){
  let danger=null
  for(const p of g.items){
   for(const [side,v] of walls(p.b,s))errors.push([side+' invade '+(v*10).toFixed(1)+' mm · '+p.name,p,null,'Parede'])
   if(p.b[1]+p.b[4]>m.cfg.teto+tol)errors.push(['Acima do teto · '+p.name,p,null,'Parede'])
   for(const q of ready){
    const hit=sweep(p.b,q.b,g.dir,g.len)
    if(!hit)continue
    if(hit[0]===0)continue
    if(!danger||danger.dist<hit[1])danger={p,q,dist:hit[1],mid:(hit[0]+hit[1])/2}
   }
   for(const t of [g.len, ...[s.L,s.R].flatMap(z=>[z-.001,z-p.b[5]+.001]).map(z=>(z-p.b[2])/g.dir[2]).filter(t=>t>0&&t<g.len)]){
    const b=shift(p.b,g.dir,t),side=walls(b,s)[0]?.[0]||(b[1]+b[4]>m.cfg.teto+tol?'Teto':'')
    if(side&&!walls(p.b,s).length&&(!danger||t>danger.dist))danger={p,dist:t,mid:t,side}
   }
  }
  if(danger){paths.set(g,danger);errors.push([g.name+' → '+(danger.q?.name||danger.side),danger.p,danger.q,'Entrada',danger.mid])}
  ready.push(...g.items)
  // Acesso axial depois de assentar as peças deste passo. Não ignora portas ou prateleiras já colocadas.
  if(order.slice(order.indexOf(g)+1).some(k=>k.step===g.step))continue
  for(const f of m.ferr.filter(f=>f.cab&&!f.chao&&!f.antes&&f.passo===g.step&&!done.has(f))){
   done.add(f)
   const v=f.dir.map(x=>-x),b=f.cab.map((x,i)=>x+origin[i]+v[i]*.1-(v[i]?.01:1.2)).concat(v.map(x=>x?.02:2.4))
   let limit=60,target
   for(const q of ready){const a=sweep(b,q.b,v,limit);if(a&&a[0]<limit){limit=a[0];target=q}}
   for(let d=0;d<Math.min(s.tool,limit);d+=.1){
    const pos=shift(b,v,d),side=walls(pos,s)[0]?.[0]||(pos[1]+pos[4]>m.cfg.teto?'Teto':pos[1]<0?'Piso':'')
    if(side){limit=d;target={name:'limite físico ('+side+')',wall:true};break}
   }
   if(limit<s.tool)access.push([f.mod+' · '+limit.toFixed(1)+' cm até '+target.name,target.wall?g.items[0]:target,null,'Ferramenta',0,f])
  }
 }
 for(let i=0;i<ps.length;i++)for(let j=0;j<i;j++){
  const p=ps[i],q=ps[j]
  if(!sweep(p.b,q.b))continue
  if(!p.changed&&!q.changed&&(groove(p,q)||groove(q,p)))continue
  const v=Math.min(...axes.map(k=>Math.min(p.b[k]+p.b[k+3],q.b[k]+q.b[k+3])-Math.max(p.b[k],q.b[k])))
  errors.push([p.name+' × '+q.name+' · '+(v*10).toFixed(1)+' mm',p,q,'Encaixe'])
 }
 return {errors,access,paths}
}
// Portas em planta. SAT em quatro eixos, sem aproximação por caixas alinhadas após o giro.
export function rect(p,angle=0){
 const b=p.b,iw=p.fr?.[0]?0:2,iu=2-iw,sign=p.fr?.[iw]||1,side=p.dob||1
 const a=angle*rad*side*sign*(iw===2?1:-1),c=Math.cos(a),s=Math.sin(a)
 const pivot=[b[0],b[2]];pivot[iu/2]+=side>0?b[iu+3]:0;pivot[iw/2]+=sign>0?b[iw+3]:0
 const u=b[0]+b[3]/2-pivot[0],v=b[2]+b[5]/2-pivot[1]
 return {x:pivot[0]+u*c+v*s,z:pivot[1]-u*s+v*c,w:b[3]/2,d:b[5]/2,c,s,a,y:b[1],h:b[4]}
}
function overlap(a,b){
 if(a.y>=b.y+b.h-tol||b.y>=a.y+a.h-tol)return false
 const x=b.x-a.x,z=b.z-a.z,c=Math.abs(a.c*b.c+a.s*b.s),s=Math.abs(a.c*b.s-a.s*b.c)
 return Math.abs(x*a.c-z*a.s)<a.w+b.w*c+b.d*s-tol&&Math.abs(x*a.s+z*a.c)<a.d+b.d*c+b.w*s-tol&&Math.abs(x*b.c-z*b.s)<b.w+a.w*c+a.d*s-tol&&Math.abs(x*b.s+z*b.c)<b.d+a.d*c+a.w*s-tol
}
export function motions({ps}){
 const moves=ps.filter(p=>p.dob&&!p.sobe).map(p=>({name:p.name,items:[p],max:p.limite||(/Aéreo do canto/.test(p.mod)||p.canto2?165:110),door:true}))
 for(const p of ps.filter(p=>/^Frente (gaveta|do temperos)/.test(p.nome))){
  const items=ps.filter(o=>o.mod===p.mod&&(o===p||(/gaveta/.test(o.nome)&&(p.mod==='Temperos'||o.nome.endsWith(p.nome.split(' ').at(-1))))))
  moves.push({items,name:p.name,max:45})
 }
 return moves
}
export const pose=(move,p,n)=>move.door?rect(p,n):rect({...p,b:shift(p.b,p.fr,n)})
export function trial(rec,s,move,other,n=move.max,second=n,onlyNow=false){
 const set=new Set([...move.items,...other?.items||[]]),fixed=rec.ps.filter(p=>!set.has(p)).map(p=>[p,rect(p)])
 const count=onlyNow?1:Math.max(1,Math.ceil(Math.max(n,other?second:0)*2))
 for(let i=1;i<=count;i++){
  const a=n*i/count,b=second*i/count,active=move.items.map(p=>[p,pose(move,p,a)])
  if(other)active.push(...other.items.map(p=>[p,pose(other,p,b)]))
  for(const [j,[p,r]] of active.entries()){
   for(const k of [-1,1])for(const l of [-1,1]){
    const x=r.x+r.w*r.c*k+r.d*r.s*l,z=r.z-r.w*r.s*k+r.d*r.c*l
    const side=walls([x,r.y,z,0,r.h,0],s)[0]
    if(side)return {a,b,p,side:side[0]}
   }
   for(const [q,t] of fixed)if(overlap(r,t))return {a,b,p,q}
   if(j<move.items.length)for(const [q,t] of active.slice(move.items.length))if(overlap(r,t))return {a,b,p,q}
  }
 }
}
// Retirada inversa: se uma chapa não pode sair por um eixo, também não entra por ele.
export const ways=[['frente',[0,0,1]],['direita',[1,0,0]],['esquerda',[-1,0,0]],['cima',[0,1,0]],['baixo',[0,-1,0]],['trás',[0,0,-1]]]
export function escapes(p,others){
 return ways.map(([name,v])=>{
  const k=v.findIndex(Boolean)
  let obstacle,dist=Infinity
  for(const q of others){
   if(p===q)continue
   const hit=sweep(p.b,q.b,v,500)
   if(!hit||hit[0]>=dist)continue
   if(hit[0]===0&&(Math.sign(q.b[k]+q.b[k+3]/2-p.b[k]-p.b[k+3]/2)!==v[k]))continue
   dist=hit[0];obstacle=q
  }
  return {name,v,dist,obstacle}
 })
}
export function bench(items){
 const left=[...items],steps=[]
 while(left.length){
  let best
  for(const p of left){
   const free=escapes(p,left).filter(e=>!e.obstacle)
   if(!free.length)continue
   const rank=/Porta|Frente/.test(p.nome)?0:/Lateral|Tampo|Montante|Travessa/.test(p.nome)?1:/Base/.test(p.nome)?4:2
   const dir=free.sort((a,b)=>p.b[a.v.findIndex(Boolean)+3]-p.b[b.v.findIndex(Boolean)+3])[0]
   if(!best||rank<best.rank)best={p,rank,dir}
  }
  if(!best)break
  steps.unshift(best);left.splice(left.indexOf(best.p),1)
 }
 return {steps,left}
}
