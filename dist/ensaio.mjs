import * as T from 'three'
import {cpuView} from './cpu-view.mjs'
import {cozinha,paraCentral,JUNTO,PADRAO,Y0,YN} from './conjunto-modelo.mjs?v=56'
import {normal,rebuild,analyze,rect,pose,motions,trial,bench,escapes,shift} from './montagem-fisica.mjs?v=11'
const $=q=>document.querySelector(q),aside=$('aside'),foot=$('#bottom'),canvas=$('canvas'),fmt=n=>Number(n.toFixed(2)).toLocaleString('pt-BR'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const cfg={...PADRAO,cook:'esq',bal:'L',yn:YN.esq,y0:Y0.esq}
try{const v=JSON.parse(localStorage.getItem('traco-conjunto-v5')||'{}');for(const k of ['y0','t','yn','H','teto','gel','cor','canto'])if(k in v)cfg[k]=v[k]}catch{}
const query=new URLSearchParams(location.search)
for(const k of Object.keys(cfg))if(query.has(k)){const x=query.get(k);if(typeof cfg[k]==='number'){if(Number(x)>0&&Number(x)<=350)cfg[k]=Number(x)}else if(/^[a-zA-Z0-9-]+$/.test(x))cfg[k]=x}
const model=cozinha(cfg),original=JSON.parse(JSON.stringify(paraCentral(model,'tudo')))
let fall=null,data,source,rec,s={...normal},order,audit,moves,checks,tab=0,selected=[],sequence=0,progress=100,ma=0,mb=-1,angle=0,bangle=0,part=0,sub=0,pct=100,plan,focus,clock,active,alertItems=[]
const scene=new T.Scene(),cam=new T.OrthographicCamera(-200,200,150,-150,.1,2400),render=cpuView(T,canvas),cube=new T.BoxGeometry(),objects=[],ray=new T.Raycaster()
let yaw=-.33,tilt=.45,zoom=1,center=[142,121,65],raf=0
function addBox(r,color,p){
 const i=active++,mesh=objects[i]??new T.Mesh(cube,new T.MeshBasicMaterial())
 if(!objects[i]){objects.push(mesh);scene.add(mesh)}
 mesh.visible=true;mesh.userData.p=p;mesh.material.color.set(color)
 mesh.position.set(r.x,r.y+r.h/2,r.z);mesh.scale.set(Math.max(.04,2*r.w-.075),Math.max(.04,r.h-.075),Math.max(.04,2*r.d-.075));mesh.rotation.y=r.a
}
function line(x,z,X,Z,h,color,y=0,d=.45){
 addBox({x:(x+X)/2,z:(z+Z)/2,w:Math.hypot(X-x,Z-z)/2,d,y,h,a:-Math.atan2(Z-z,X-x)},color)
}
function color(p){
 if(p.env)return p.group.step===15?'#363531':p.mod.startsWith('Granito')?'#384543':'#98a9af'
 if(/^Porta|^Frente/.test(p.nome))return p.id%2?'#e5c7a1':'#d8b88e'
 if(p.mat==='frente'||/^frap/i.test(p.j.material))return '#d7b995'
 return p.j.material.endsWith('6')?'#b4b9ae':'#f2e9d8'
}
function draw(){if(!raf)raf=requestAnimationFrame(paint)}
function paint(){
 raf=0;active=0;const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return
 const level=tab===1?order[sequence]:null,only=$('#only').checked&&selected.length
 const poses=new Map,red=new Set
 let message=focus||'Arraste para girar • Toque numa peça para identificar'
 if(!only&&tab!==2){
  addBox(rect({b:[-12,-2,-12,315,2,205]}),'#dce0d7')
  line(0,0,s.w,0,3,'#404d49');line(0,0,s.left/10,s.L,3,'#126d61');line(s.w,0,s.w-s.right/10,s.R,3,'#126d61')
  for(let i of [0,s.w])addBox(rect({b:[i-.45,0,0,.9,cfg.teto,.9]}),'#81958a')
  if(tab===4){line(0,0,s.left/10,s.L,1,'#08786c',245);line(s.w,0,s.w-s.right/10,s.R,1,'#08786c',245)}
 }
 if(level){
  const hit=audit.paths.get(level),dist=level.len*(1-progress/100)
  for(const p of level.items)poses.set(p,rect({...p,b:shift(p.b,level.dir,dist)}))
  message='Faltam '+fmt(dist)+' cm • '+level.name
  if(hit){red.add(hit.p);red.add(hit.q);message='Bloqueio no percurso • '+(hit.q?.name||hit.side)}
 }
 if(tab===2&&fall){
  const p=rec.ps[part]
  poses.set(p,rect({...p,b:shift(p.b,[0,-1,0],fall.dy)}))
  message='Queda vertical • '+fmt(fall.dy*10)+' mm'
 }else if(tab===2&&plan){
  const a=plan.steps[sub];if(a)poses.set(a.p,rect({...a.p,b:shift(a.p.b,a.dir.v,(100-pct)*.45)}))
  message=a?'Entrada por '+a.dir.name+' • '+a.p.name:'Grupo sem sequência livre'
 }
 if(tab===3&&moves.length){
  for(const [k,n] of [[ma,angle],[mb,bangle]])if(k>=0)for(const p of moves[k].items)poses.set(p,pose(moves[k],p,n))
  const hit=trial(rec,s,moves[ma],moves[mb],angle,bangle,true)
  if(hit){red.add(hit.p);red.add(hit.q);message='Contato agora • '+hit.p.name+' × '+(hit.q?.name||hit.side)}
  else message='Sem sobreposição nesta posição • veja o percurso abaixo'
 }
 if(tab===4)for(const e of audit.errors)if(e[3]==='Parede')red.add(e[1])
 for(const p of rec.ps){
  if(only&&!selected.includes(p))continue
  if(level&&order.indexOf(p.group)>sequence)continue
  if(tab===2&&fall&&p.group!==rec.ps[part].group)continue
  if(tab===2&&!fall&&!plan.left.includes(p)&&!plan.steps.slice(0,sub+1).some(a=>a.p===p))continue
  const low=p.grupo==='balcao'||p.mod==='geladeira'
  if(!$(low?'#lower':'#upper').checked)continue
  const col=red.has(p)?'#e74e36':selected.includes(p)?(tab===0?'#e5633f':'#12a68e'):color(p)
  addBox(poses.get(p)||rect({...p,b:p.b}),col,p)
 }
 for(let i=active;i<objects.length;i++)objects[i].visible=false
 const span=Math.max(386,392*h/w)/zoom
 cam.left=-span*w/h/2;cam.right=-cam.left;cam.top=span/2;cam.bottom=-cam.top
 cam.position.set(center[0]+900*Math.sin(yaw)*Math.cos(tilt),center[1]+900*Math.sin(tilt),center[2]+900*Math.cos(yaw)*Math.cos(tilt));cam.lookAt(...center);cam.updateProjectionMatrix()
 render.setSize(w,h);render.render(scene,cam)
 $('#caption').textContent=message;$('#tag').textContent=['01   /   Conferência','02   /   Instalação','03   /   Pré-montagem','04   /   Movimento','05   /   Esquadro'][tab]
}
let drag
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,tilt];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){yaw=drag[2]-(e.clientX-drag[0])/130;tilt=Math.max(-1.45,Math.min(1.57,drag[3]+(e.clientY-drag[1])/130));draw()}}
canvas.onpointerup=e=>{
 if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5){
  const r=canvas.getBoundingClientRect();ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},cam)
  const p=ray.intersectObjects(objects.slice(0,active)).find(a=>a.object.userData.p)?.object.userData.p
  if(p){$('#caption').textContent=describe(p);if(tab===0){focus=describe(p);selected=[p];draw()}}
 }
 drag=null
}
canvas.onpointercancel=()=>drag=null
function describe(p){return p.name+' • '+(p.j?[p.j.c,p.j.l,p.esp].map(fmt).join(' × ')+' mm':p.box.slice(3).map(fmt).join(' × ')+' cm')}
function fit(ps=[]){
 const b=ps.map(p=>p.b)
 center=[142,120,65];zoom=1
 if(b.length){const lo=[0,1,2].map(i=>Math.min(...b.map(a=>a[i]))),hi=lo.map((_,i)=>Math.max(...b.map(a=>a[i]+a[i+3])))
 center=lo.map((l,i)=>(l+hi[i])/2);zoom=Math.min(6,235/Math.max(...lo.map((l,i)=>hi[i]-l)))}
 draw()
}
$('#home').onclick=()=>{tilt=.45;yaw=-.33;fit(tab===2?rec.ps[part].group.items:[])}
$('#front').onclick=()=>{yaw=tilt=0;draw()}
$('#top').onclick=()=>{yaw=0;tilt=1.57079;draw()}
for(const [id,f] of [['plus',1.23],['minus',1/1.23]])$('#'+id).onclick=()=>{zoom=Math.min(10,Math.max(.45,zoom*f));draw()}
for(const id of ['upper','lower','only'])$('#'+id).onchange=()=>fit($('#only').checked?selected:tab===2?rec.ps[part].group.items:[])
new ResizeObserver(draw).observe($('#stage'))
const titles=['Revisão','Montagem','Bancada','Portas e gavetas','Paredes']
const options=(items,i)=>items.map((a,k)=>'<option value="'+k+'" '+(i===k?'selected':'')+'>'+esc(a.name)+'</option>').join('')
const info=(t,w=false)=>'<div class="note '+(w?'warn':'')+'">'+esc(t)+'</div>'
function issues(rows){
 return rows.map(row=>'<button class="item" data-err="'+(alertItems.push(row)-1)+'"><b>'+esc(row[3]||'Arquivo')+'</b>'+esc(row[0])+'</button>').join('')
}
function refresh(){
 audit=analyze(rec,s,order)
 checks=[]
 for(const [i,a] of moves.entries()){
  const hit=trial(rec,s,a)
  if(hit)checks.push([a.name+' toca '+(hit.q?.name||hit.side)+' em '+fmt(hit.a)+(a.door?'°':' cm'),hit.p,hit.q,'Abertura',hit.a,i,-1])
 }
 for(const [i,a] of moves.entries())for(let j=i+1;j<moves.length;j++){
  const b=moves[j]
  if(!a.door||!b.door||a.items[0].fr[0]===b.items[0].fr[0])continue
  const h=trial(rec,s,a,b,Math.min(a.max,b.max),Math.min(a.max,b.max))
  if(h&&b.items.includes(h.q))checks.push([a.name+' × '+b.name+' • primeiro contato a '+fmt(h.a)+'°',h.p,h.q,'Juntas',h.a,i,j])
 }
}
function load(json,name){
 const result=rebuild(model,json)
 rec=result;data=json;source=name;order=[...rec.blocks];moves=motions(rec);ma=part=sub=sequence=0;mb=-1;progress=pct=100
 refresh();switchTo(0)
}
function switchTo(k){
 cancelAnimationFrame(clock);if(tab!==k){tilt=.45;yaw=-.33}tab=k;fall=null;focus='';selected=[];alertItems=[]
 for(const id of ['upper','lower'])$('#'+id).checked=true
 $('#only').checked=false
 $('#tabs').innerHTML=titles.map((t,i)=>'<button data-tab="'+i+'" class="'+(i===tab?'on':'')+'">'+t+'</button>').join('')+'<span id="status">'+rec.total+' peças · '+esc(source)+'</span>'
 foot.innerHTML='';aside.scrollTop=0;fit()
 ;[overview,mount,workbench,movement,wallsPanel][k]();draw()
}
$('#tabs').onclick=e=>{if(e.target.dataset.tab)switchTo(+e.target.dataset.tab)}
aside.addEventListener('click',e=>{
 const btn=e.target.closest('[data-err]');if(!btn)return
 const [msg,p,q,t,n,i,j]=alertItems[+btn.dataset.err]
 if(t==='Entrada'){sequence=order.indexOf(p.group);progress=100*(1-n/p.group.len);switchTo(1);return}
 if(t==='Abertura'||t==='Juntas'){ma=i;mb=j;angle=bangle=n;switchTo(3);return}
 if(!p)return
 selected=[p,q].filter(Boolean);focus=msg;$('#only').checked=!!q;fit(q?selected:[])
})
function overview(){
 const rows=[...rec.notes,...audit.errors,...audit.access,...checks]
 aside.innerHTML='<h2>Ensaio de montagem</h2><div class="stats"><div><b>'+(rec.ps.filter(p=>p.j).length)+'</b>no móvel</div><div><b>'+rec.extra+'</b>extras</div><div><b>'+rec.pairs+'</b>cavilhas pareadas</div></div>'+
 '<p>'+esc(source)+' · '+(model.med.BL?'Canto em L':'Canto reto')+' · cooktop à '+(model.med.cookE?'esquerda':'direita')+'. Medidas do JSON em mm.</p>'+
 (rec.notes.length?info('O arquivo difere do projeto. Peças ausentes ou sem posição não participam do teste. Revise antes de usar os resultados.',true):info('Lista compatível com o modelo de referência. '+order.length+' movimentos de instalação.'))+
 model.avisos.map(a=>info(a,true)).join('')+
 '<h3>'+rows.length+' pontos para conferir</h3><p>Toque em um aviso para localizar as peças. As colisões em dupla simulam as duas portas começando juntas.</p>'+issues(rows)+
 '<details><summary>O que este teste cobre</summary><p>Sem coordenadas no JSON, uso a posição e os eixos do Traço Planta. Leio dimensões, material e furos do arquivo, preservando os acabamentos aparados. O emparelhamento confere os centros das cavilhas de 8 × 20 mm. Fundos nos rasgos previstos são aceitos.</p><p>Corpos rígidos, tolerância de 0,15 mm. Sem deformação, resistência de fixações, folgas reais da ferragem, puxadores, pessoas ou instalações ocultas. Granito sem recortes, eletros em caixas simplificadas. Não verifica o embutimento do cooktop nem o giro da geladeira. Confira com os gabaritos antes do corte.</p></details>'+
 '<details><summary>Localizar peça da lista</summary><select id="find">'+options(rec.ps,part)+'</select><p id="piece"></p></details>'
 $('#find').onchange=e=>{part=+e.target.value;const p=rec.ps[part];selected=[p];focus=$('#piece').textContent=describe(p);$('#only').checked=true;fit(selected)}
}
function travel(val,fn){
 foot.innerHTML='<div class="row"><button id="play">▶ Simular</button><label style="flex:4">Entrada <output id="progress"></output><input type="range" id="slide" value="'+val+'"></label></div>'
 const slide=$('#slide'),set=n=>{slide.value=n;$('#progress').textContent=Math.round(n)+'%';fn(n);draw()}
 slide.oninput=()=>{cancelAnimationFrame(clock);set(+slide.value)}
 $('#play').onclick=()=>{cancelAnimationFrame(clock);const start=performance.now();function frame(t){const k=Math.min(100,(t-start)/22);set(k);if(k<100)clock=requestAnimationFrame(frame)}clock=requestAnimationFrame(frame)}
 set(val)
}
function mount(){
 const g=order[sequence],hit=audit.paths.get(g),step=JUNTO[g.step],tool=audit.access.filter(a=>a[5].passo===g.step)
 selected=[...g.items,hit?.q].filter(Boolean)
 aside.innerHTML='<h2>Instalação no ambiente</h2><select id="seq">'+options(order.map((a,i)=>({name:(i+1)+' · '+a.name})),sequence)+'</select><div class="row"><button id="prev">← Anterior</button><button class="primary" id="next">Próximo →</button></div>'+
 info(hit?'Percurso bloqueado por '+(hit.q?.name||hit.side)+' a '+fmt(hit.dist)+' cm do destino.':'Sem obstáculo novo neste trajeto de '+g.len+' cm. Confira também o encaixe final em Revisão.',!!hit)+
 '<h3>'+esc(step.titulo)+'</h3><p>'+esc(step.texto(model))+'</p><p>'+g.items.length+' componente(s) em verde. As caixas entram pré-montadas. A animação permite atravessar obstáculos para investigar.</p>'+
 '<button id="bench">Ver montagem na bancada</button><h3>Experimentar outra ordem</h3><div class="row"><button id="earlier">↑ Antecipar</button><button id="later">↓ Adiar</button></div><button id="restore">Restaurar sequência</button>'+
 '<p>O teste verifica a aproximação final em linha reta. Mudar a ordem testa o espaço, sem validar sustentação ou mudar o roteiro original.</p>'+
 '<label>Comprimento livre para ferramenta (cm)<input type="number" min="5" max="55" id="tool" value="'+s.tool+'"></label><p>Teste axial com raio de 12 mm nos parafusos de obra cadastrados após a etapa. Exclui aperto em bancada, empunhadura e cabos.</p>'+issues(tool)+
 '<h3>Bloqueios de entrada • '+audit.paths.size+'</h3>'+issues(audit.errors.filter(e=>e[3]==='Entrada'))
 const move=(n,swap=false)=>{if(n<0||n>=order.length)return;if(swap){order.splice(sequence,1);order.splice(n,0,g);refresh()}sequence=n;progress=100;switchTo(1)}
 $('#seq').onchange=e=>move(+e.target.value)
 for(const [id,d] of [['prev',-1],['next',1],['earlier',-1],['later',1]]){const b=$('#'+id);b.disabled=!order[sequence+d];b.onclick=()=>move(sequence+d,id==='earlier'||id==='later')}
 $('#restore').onclick=()=>{order=[...rec.blocks];refresh();move(g.index)}
 $('#tool').onchange=e=>{if(e.target.value&&e.target.checkValidity()){s.tool=+e.target.value;refresh();switchTo(1)}}
 $('#bench').onclick=()=>{part=rec.ps.indexOf(g.items[0]);switchTo(2)}
 travel(progress,n=>progress=n)
}
function workbench(){
 const p=rec.ps[part],g=p.group
 plan=bench(g.items);sub=Math.min(sub,Math.max(0,plan.steps.length-1))
 const a=plan.steps[sub],routes=escapes(p,g.items),free=routes.filter(r=>!r.obstacle)
 selected=[a?.p||p]
 aside.innerHTML='<h2>Caixa por peça</h2><label>Peça a testar depois de fechar o conjunto</label><select id="part">'+options(rec.ps,part)+'</select><p>'+esc(describe(p))+'</p>'+
 info(free.length?'Ainda entra por '+free.map(e=>e.name).join(', ')+'.':'Presa nos seis sentidos. Insira antes de fechar o conjunto ou teste uma rotação fora do simulador.',!free.length)+
 '<button id="drop">Soltar peça sem fixações</button><div id="fall"></div>'+
 '<details><summary>O que impede a entrada?</summary>'+routes.map(e=>'<p>'+e.name+' · '+(e.obstacle?fmt(e.dist)+' cm até '+esc(e.obstacle.name):'livre')+'</p>').join('')+'</details>'+
 '<h3>Sequência geométrica possível</h3><p>'+esc(g.name)+' • simulação do conjunto fora da cozinha. O algoritmo tenta desmontar pelas seis direções e inverte a ordem. Confira cavilhas, rasgos e acesso aos parafusos à parte.</p>'+
 (plan.left.length?info('Núcleo sem retirada reta. Estude os encaixes de '+plan.left.map(p=>p.nome).join(', ')+'. A sequência começa com esse núcleo montado.',true):'')+
 (a?'<select id="sub">'+options(plan.steps.map(({p},i)=>({name:(i+1)+' · '+p.nome})),sub)+'</select><div class="row"><button id="back">← Anterior</button><button class="primary" id="advance">Próxima →</button></div><p>'+esc(describe(a.p))+'</p>':'')+
 '<button id="return">Ir à instalação deste conjunto</button>'
 fit(g.items)
 $('#part').onchange=e=>{part=+e.target.value;const q=rec.ps[part];sub=Math.max(0,bench(q.group.items).steps.findIndex(x=>x.p===q));pct=100;switchTo(2)}
 $('#drop').onclick=()=>{
  cancelAnimationFrame(clock)
  const base=p.b[1]-Math.min(...g.items.map(q=>q.b[1])),r=routes.find(x=>x.name==='baixo'),limit=Math.max(0,Math.min(base,r.dist-.015))
  selected=[p];fall={dy:0};$('#only').checked=false
  $('#fall').innerHTML=info('Queda de '+fmt(limit*10)+' mm até '+(base<=r.dist?'a bancada':r.obstacle.name)+'. Demais peças fixas. Apenas translação vertical, sem avaliar tombamento ou resistência.',limit>.02)
  const start=performance.now()
  function tick(t){fall.dy=Math.min(limit,490.5*((t-start)/1000)**2);draw();if(fall.dy<limit)clock=requestAnimationFrame(tick)}
  clock=requestAnimationFrame(tick)
 }
 $('#return').onclick=()=>{sequence=order.indexOf(g);progress=100;switchTo(1)}
 if(!a)return
 const go=i=>{sub=i;pct=100;switchTo(2)}
 $('#sub').onchange=e=>go(+e.target.value);$('#back').disabled=sub===0;$('#back').onclick=()=>go(sub-1);$('#advance').disabled=sub===plan.steps.length-1;$('#advance').onclick=()=>go(sub+1)
 travel(pct,n=>{pct=n;fall=null;selected=[a.p];$('#fall').innerHTML=''})
}
function movement(){
 if(!moves.length){aside.innerHTML=info('Sem portas ou gavetas reconhecidas neste arquivo.',true);return}
 const a=moves[ma],b=moves[mb],unit=x=>x.door?'°':' cm'
 selected=[...a.items,...(b?.items||[])]
 aside.innerHTML='<h2>Teste de abertura</h2><label>Primeiro movimento</label><select id="first">'+options(moves,ma)+'</select><label>Segundo movimento</label><select id="second"><option value="-1">Somente um</option>'+options(moves,mb)+'</select><div class="row"><button id="corner">Canto inferior</button><button id="high">Canto aéreo</button></div><div id="result"></div><div class="row"><button id="sim" class="primary">Abrir '+(b?'juntos':'')+'</button><button id="close">Fechar</button></div><p>Giro pelo canto frontal da porta e curso estimado de 45 cm nas corrediças. O teste percorre até a posição escolhida em passos de até 0,5° ou 5 mm. A dobradiça real pode deslocar o eixo.</p><h3>Alertas de abertura</h3>'+issues(checks)
 $('#second').options[ma+1].disabled=true
 const change=(i,j)=>{ma=i;mb=i===j?-1:j;angle=bangle=0;switchTo(3)}
 $('#first').onchange=e=>change(+e.target.value,mb)
 $('#second').onchange=e=>change(ma,+e.target.value)
 for(const [k,mod,mod2] of [['corner','Gavetas e cooktop','Pia'],['high','Aéreo do canto','Aéreo do canto']]){
  const i=moves.findIndex(x=>x.door&&x.items[0].mod===mod&&x.items[0].nome==='Porta direita'),j=moves.findIndex(x=>x.door&&x.items[0].mod===mod2&&x.items[0].nome==='Porta esquerda')
  $('#'+k).disabled=i<0||j<0;$('#'+k).onclick=()=>change(i,j)
 }
 foot.innerHTML=[a,b].filter(Boolean).map((x,i)=>'<label>'+(i?'B':'A')+' · '+esc(x.items[0].mod)+'<output id="o'+i+'"></output><input type="range" id="r'+i+'" max="'+x.max+'" step=".5"></label>').join('')
 const update=(test=true)=>{
  for(const [i,x] of [a,b].entries())if(x){const n=i?bangle:angle;$('#r'+i).value=n;$('#o'+i).textContent=fmt(n)+unit(x)}
  if(test){
   const h=trial(rec,s,a,b,angle,bangle)
   $('#result').innerHTML=info(h?'Primeiro contato em '+fmt(h.a)+unit(a)+(b?' e '+fmt(h.b)+unit(b):'')+' • '+h.p.name+' × '+(h.q?.name||h.side):'Percurso livre até a posição selecionada.',!!h)
   selected=[...a.items,...b?.items||[],h?.q].filter(Boolean)
  }
  draw()
 }
 $('#r0').oninput=e=>{cancelAnimationFrame(clock);angle=+e.target.value;update()}
 if(b)$('#r1').oninput=e=>{cancelAnimationFrame(clock);bangle=+e.target.value;update()}
 $('#close').onclick=()=>{cancelAnimationFrame(clock);angle=bangle=0;update()}
 $('#sim').onclick=()=>{cancelAnimationFrame(clock);const start=performance.now();function frame(t){const k=Math.min(1,(t-start)/2800);angle=a.max*k;bangle=(b?.max||0)*k;update(k===1);if(k<1)clock=requestAnimationFrame(frame)}clock=requestAnimationFrame(frame)}
 if(a.items[0].grupo==='balcao')$('#upper').checked=false
 tilt=.94;yaw=0;update()
}
function wallsPanel(){
 const fields=[['w','Fundo (cm)',200,380],['L','Pia (cm)',80,250],['R','Geladeira (cm)',80,250],['left','Desvio pia (mm)',-150,150],['right','Desvio geladeira (mm)',-150,150],['dx','Mover à direita (mm)',-100,100],['dz','Afastar do fundo (mm)',-100,100]]
 aside.innerHTML='<h2>Paredes fora de esquadro</h2><p>Use a linha do fundo como referência. Meça a diferença na ponta de cada lateral em relação à perpendicular. Positivo fecha o ambiente, negativo abre. As caixas ficam em ângulo reto.</p><div class="grid">'+fields.map(([k,l,min,max])=>'<label>'+l+'<input type="number" step="any" min="'+min+'" max="'+max+'" id="'+k+'" value="'+s[k]+'"></label>').join('')+'</div><div class="row"><button id="example">Pia fecha 10 mm</button><button id="zero">Restaurar medidas</button></div><div id="report"></div>'
 function report(){
  alertItems=[]
  const rows=audit.errors.filter(e=>e[3]==='Parede'||e[3]==='Entrada'),off=(d,l)=>fmt(90-Math.atan(d/10/l)*180/Math.PI)+'°'
  const gaps=[['Pia',s.L-Math.max(...rec.ps.filter(p=>/Pia|pia|Temperos/.test(p.mod)).map(p=>p.b[2]+p.b[5]))],['Geladeira',s.R-Math.max(...rec.ps.filter(p=>/geladeira/.test(p.mod)).map(p=>p.b[2]+p.b[5]))]]
  $('#report').innerHTML='<p>Ângulos internos • pia '+off(s.left,s.L)+' · geladeira '+off(s.right,s.R)+'</p>'+gaps.filter(a=>Number.isFinite(a[1])).map(([name,g])=>info(name+' • '+fmt(10*Math.abs(g))+' mm '+(g<0?'além do limite':'até o fim da parede'),g<0)).join('')+
  '<p>Distância entre as laterais a 55 cm do fundo: '+fmt(s.w-5.5*(s.left/s.L+s.right/s.R))+' cm. Ao abrir o ângulo, confira a fresta e o apoio dos sarrafos. Sem correção automática de cortes, prumo ou fixações.</p>'+
  info(rows.length?rows.length+' interferências de parede ou percurso. Vermelho indica invasão na posição final.':'Sem invasão de parede ou bloqueio no percurso testado.',!!rows.length)+issues(rows)
  draw()
 }
 for(const [k] of fields)$('#'+k).onchange=e=>{if(e.target.value&&e.target.checkValidity()){s[k]=+e.target.value;refresh();report()}else e.target.value=s[k]}
 $('#example').onclick=()=>{s.left=10;refresh();wallsPanel()};$('#zero').onclick=()=>{s={...normal};refresh();wallsPanel()}
 yaw=0;tilt=1.57079;report()
}
$('#file').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>8e6)throw Error('Arquivo maior que 8 MB.');load(JSON.parse(await f.text()),'JSON local');$('#bad').textContent=''}catch(err){$('#bad').textContent='Falha ao ler o JSON. '+err.message}e.target.value=''}
$('#save').onclick=()=>{const a=document.createElement('a');a.download='cozinha-conferida-lista.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
$('#reset').onclick=()=>{s={...normal};$('#bad').textContent='';load(original,'Traço Planta')}
load(original,'Traço Planta')
