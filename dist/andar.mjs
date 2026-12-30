// Andar pela cozinha: câmera na altura dos olhos, que olha para onde o celular aponta. Medidas em cm, como no modelo.
// Pedra com o rasgo e a cuba de verdade (56 × 34 × 17), usada no 3D e no arquivo de realidade aumentada.
export function pedraComCuba(PEDRA,topo){
 const [f,p]=PEDRA,C=[8.5,67.5,34,56],[x,y,z,a,b,c]=p,[cx,cz,cw,cd]=C;
 return {C,pedra:[f,[x,y,z,a,b,cz-z],[x,y,cz+cd,a,b,z+c-cz-cd],[x,y,cz,cx-x,b,cd],[cx+cw,y,cz,x+a-cx-cw,b,cd]],
  cuba:[[cx-1,topo-19.2,cz-1,cw+2,.2,cd+2],[cx-1,topo-19,cz-1,1,17,cd+2],[cx+cw,topo-19,cz-1,1,17,cd+2],[cx,topo-19,cz-1,cw,17,1],[cx,topo-19,cz+cd,cw,17,1]],ralo:[cx+cw/2-4.5,topo-19,cz+cd/2-4.5,9,.3,9]};
}
export const OLHOS=165,RAIO=7,VEL=95,LIMITE={x:[8,277],y:[12,262],z:[8,430]};
// Os olhos cabem ali? caixas = peças fechadas, pedra e aparelhos.
export const livre=(p,caixas,r=RAIO)=>!caixas.some(b=>{let d=0;for(let i=0;i<3;i++){const v=Math.max(b[i]-p[i],0,p[i]-b[i]-b[i+3]);d+=v*v}return d<r*r});
// Anda d em passos curtos; encostou, desliza pelo lado que estiver livre.
export function anda(p,d,caixas){
 const n=Math.max(1,Math.ceil(Math.hypot(...d)/3)),q=[...p],lim=[LIMITE.x,LIMITE.y,LIMITE.z];
 for(let k=0;k<n;k++)for(let i=0;i<3;i++){const t=[...q];t[i]=Math.min(lim[i][1],Math.max(lim[i][0],t[i]+d[i]/n));if(livre(t,caixas))q[i]=t[i]}
 return q;
}
// Giroscópio para quaternion da câmera (alfa, beta, gama do aparelho; giro da tela), sem o rumo da bússola.
export function mira(T,a,b,g,tela){
 const r=Math.PI/180,q=new T.Quaternion().setFromEuler(new T.Euler(b*r,a*r,-g*r,'YXZ'));
 return q.multiply(new T.Quaternion(-Math.SQRT1_2,0,0,Math.SQRT1_2)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-tela*r));
}
const CSS=`
#cTela.andando[open]{grid-template:minmax(0,1fr)/minmax(0,1fr)}#cTela.andando>header,#cTela.andando .cs,#cTela.andando .cb,#cTela.andando .cf,#cTela.andando .cz,#cTela.andando .cp,#cTela.andando .ck2{display:none!important}
.an{position:absolute;inset:0;pointer-events:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.an>*{position:absolute;pointer-events:auto}
#cTela .an button{background:#fffffff0;touch-action:manipulation}#cTela .an button.on{background:#205d50}
.an .cima{left:max(10px,env(safe-area-inset-left));right:max(10px,env(safe-area-inset-right));top:max(10px,env(safe-area-inset-top));display:flex;gap:6px;flex-wrap:wrap;pointer-events:none}.an .cima button{pointer-events:auto}
.an .pau{left:max(22px,env(safe-area-inset-left));bottom:max(26px,env(safe-area-inset-bottom));width:124px;height:124px;border-radius:50%;background:#ffffff66;border:2px solid #ffffffd9;box-shadow:0 0 0 1px #203e3840;touch-action:none}
.an .pau i{position:absolute;left:36px;top:36px;width:48px;height:48px;border-radius:50%;background:#205d50;box-shadow:0 2px 6px #0004}
.an .alt{right:max(18px,env(safe-area-inset-right));bottom:max(26px,env(safe-area-inset-bottom));display:grid;gap:8px;text-align:center;touch-action:none}#cTela .an .alt button{width:92px;min-height:50px;padding:0;touch-action:none}
.an .alt output{background:#203e38d9;color:#fff;border-radius:8px;font-size:13px;padding:3px 0}
.an .diz{left:50%;transform:translateX(-50%);bottom:calc(max(26px,env(safe-area-inset-bottom)) + 142px);max-width:min(340px,86vw);width:max-content;background:#203e38e6;color:#fff;border-radius:10px;padding:8px 12px;font-size:14px;text-align:center;pointer-events:none}.an .diz:empty{display:none}`;
// cena = ligação com o 3D: {T, canvas, cam, caixas(), aplica(), toca(x,y) -> texto, tudo(abre), ferragens(liga)}
export function andar(tela,area,cena,fim){
 const {T,canvas,cam}=cena;if(!document.getElementById('anCSS')){const s=document.createElement('style');s.id='anCSS';s.textContent=CSS;document.head.append(s)}
 const ui=document.createElement('div');ui.className='an';
 ui.innerHTML=`<div class="cima"><button data-an="sai">‹ Sair</button><button data-an="gira" aria-pressed="false">Mirar com o celular</button><button data-an="tudo" aria-pressed="false">Abrir tudo</button><button data-an="ferr" aria-pressed="false">Ferragens</button></div><div class="pau" role="application" aria-label="Arraste para andar"><i></i></div><div class="alt"><button data-an="sobe" aria-label="Subir os olhos">▲</button><output></output><button data-an="desce" aria-label="Abaixar os olhos">▼</button></div><div class="diz" role="status"></div>`;
 area.append(ui);tela.classList.add('andando');
 const $=s=>ui.querySelector(s),diz=t=>{$('.diz').textContent=t;clearTimeout(diz.t);diz.t=setTimeout(()=>$('.diz').textContent='',t.length>60?7000:3500)};
 let p=[175,OLHOS,250],rumo=.12,inc=-.08,pau=[0,0],vert=0,vivo=true,antes=performance.now(),giro=null,base=0,sujo=true;const teclas=new Set(),dedos=new Map();
 const quat=new T.Quaternion(),Yx=new T.Vector3(0,1,0),frente=new T.Vector3();
 const pare=e=>e.preventDefault();
 function quadro(t){
  if(!vivo)return;const dt=Math.min(.05,(t-antes)/1000);antes=t;
  const tx=(teclas.has('d')||teclas.has('arrowright')?1:0)-(teclas.has('a')||teclas.has('arrowleft')?1:0)+pau[0],tz=(teclas.has('w')||teclas.has('arrowup')?1:0)-(teclas.has('s')||teclas.has('arrowdown')?1:0)-pau[1],ty=vert+(teclas.has('e')?1:0)-(teclas.has('q')?1:0);
  if(giro)quat.setFromAxisAngle(Yx,base).multiply(giro);else quat.setFromEuler(new T.Euler(inc,rumo,0,'YXZ'));
  frente.set(0,0,-1).applyQuaternion(quat);frente.y=0;
  if(frente.lengthSq()<.02){frente.set(0,1,0).applyQuaternion(quat);frente.y=0} // olhando para o chão ou para o teto
  frente.normalize();
  if(tx||tz||ty){const v=VEL*dt;p=anda(p,[(frente.x*tz-frente.z*tx)*v,ty*v*.8,(frente.z*tz+frente.x*tx)*v],cena.caixas());sujo=true}
  if(cena.anima(dt)||giro)sujo=true;
  if(sujo){cam.position.set(...p);cam.quaternion.copy(quat);$('output').textContent=`${Math.round(p[1])} cm`;cena.aplica();sujo=false}
  requestAnimationFrame(quadro);
 }
 const orienta=e=>{if(e.beta==null)return;const q=mira(T,e.alpha||0,e.beta,e.gamma,screen.orientation?.angle??window.orientation??0);
  if(!giro){const f=new T.Vector3(0,0,-1).applyQuaternion(q);if(Math.hypot(f.x,f.z)<.25)return;base=rumo-Math.atan2(-f.x,-f.z);botao('gira',true);diz('Agora vire o celular para olhar em volta. A bolinha faz andar.')}
  giro=q};
 const botao=(k,v)=>{const b=$(`[data-an=${k}]`);b.classList.toggle('on',v);b.setAttribute('aria-pressed',v)};
 function desliga(){removeEventListener('deviceorientation',orienta);if(giro){const e=new T.Euler().setFromQuaternion(quat,'YXZ');rumo=e.y;inc=e.x}giro=null;sujo=true;botao('gira',false)}
 async function gira(){
  if(giro){desliga();return}
  const D=window.DeviceOrientationEvent;if(!D){diz('Este aparelho não tem giroscópio. Arraste a tela para olhar.');return}
  try{if(D.requestPermission&&await D.requestPermission()!=='granted'){diz('Sem permissão de movimento. Arraste a tela para olhar, ou feche o Safari e permita na próxima vez.');return}}catch{diz('Toque de novo em Mirar com o celular.');return}
  if(!vivo)return;addEventListener('deviceorientation',orienta);setTimeout(()=>{if(vivo&&!giro){removeEventListener('deviceorientation',orienta);diz('O celular não enviou o movimento. Arraste a tela para olhar.')}},2500);
 }
 let tudo=false,ferr=false;
 ui.addEventListener('click',e=>{e.stopPropagation();const k=e.target.closest('[data-an]')?.dataset.an;if(k==='sai')sai();else if(k==='gira')gira();else if(k==='tudo'){tudo=!tudo;cena.tudo(tudo);botao('tudo',tudo);$('[data-an=tudo]').textContent=tudo?'Fechar tudo':'Abrir tudo'}else if(k==='ferr'){ferr=!ferr;cena.ferragens(ferr);botao('ferr',ferr);sujo=true;if(ferr)diz('Roxo: cantoneiras. Rosa: parafusos que ficam à vista, desenhados maiores.')}});
 const P=$('.pau'),bola=P.querySelector('i');let dono=null;
 const puxa=e=>{const b=P.getBoundingClientRect();let x=(e.clientX-b.left)/b.width*2-1,y=(e.clientY-b.top)/b.height*2-1;const n=Math.hypot(x,y);if(n>1){x/=n;y/=n}pau=n<.12?[0,0]:[x*Math.abs(x)**.5,y*Math.abs(y)**.5];bola.style.transform=`translate(${x*38}px,${y*38}px)`};
 P.onpointerdown=e=>{dono=e.pointerId;P.setPointerCapture(dono);puxa(e);e.preventDefault()};P.onpointermove=e=>{if(e.pointerId===dono)puxa(e)};P.onpointerup=P.onpointercancel=P.onlostpointercapture=()=>{dono=null;pau=[0,0];bola.style.transform=''};
 for(const [k,v] of [['sobe',1],['desce',-1]]){const b=$(`[data-an=${k}]`);b.onpointerdown=e=>{vert=v;b.setPointerCapture(e.pointerId);e.preventDefault()};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>vert=0}
 // No desenho: arrastar olha em volta, tocar abre ou fecha.
 const des=e=>{canvas.setPointerCapture(e.pointerId);dedos.set(e.pointerId,[e.clientX,e.clientY,0]);e.stopImmediatePropagation()};
 const mov=e=>{const a=dedos.get(e.pointerId);if(!a)return;e.stopImmediatePropagation();const dx=e.clientX-a[0],dy=e.clientY-a[1];dedos.set(e.pointerId,[e.clientX,e.clientY,a[2]+Math.abs(dx)+Math.abs(dy)]);if(a[2]<6)return;const k=.0045;if(giro)base+=dx*k;else{rumo+=dx*k;inc=Math.max(-1.5,Math.min(1.5,inc+dy*k))}sujo=true};
 const sol=e=>{const a=dedos.get(e.pointerId);dedos.delete(e.pointerId);e.stopImmediatePropagation();if(!a||e.type!=='pointerup'||a[2]>8)return;const b=canvas.getBoundingClientRect(),t=cena.toca((e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height);sujo=true;if(t)diz(t)};
 const roda=e=>{e.preventDefault();e.stopImmediatePropagation()};
 const tec=e=>{const k=e.key.toLowerCase();if(k==='escape'&&e.type==='keydown'){e.preventDefault();sai();return}if(!/^(w|a|s|d|q|e|arrow.*)$/.test(k))return;e.preventDefault();e.type==='keydown'?teclas.add(k):teclas.delete(k)};
 const ouve=[['pointerdown',des],['pointermove',mov],['pointerup',sol],['pointercancel',sol],['wheel',roda]];for(const [n,f] of ouve)canvas.addEventListener(n,f,{capture:true,passive:false});
 tela.addEventListener('keydown',tec);tela.addEventListener('keyup',tec);const solta=()=>teclas.clear();addEventListener('blur',solta);const fecha=()=>sai();tela.addEventListener('close',fecha);ui.addEventListener('contextmenu',pare);const muda=()=>{sujo=true};const ro=new ResizeObserver(muda);ro.observe(area);
 function sai(){if(!vivo)return;vivo=false;desliga();clearTimeout(diz.t);for(const [n,f] of ouve)canvas.removeEventListener(n,f,{capture:true});tela.removeEventListener('keydown',tec);tela.removeEventListener('keyup',tec);tela.removeEventListener('close',fecha);removeEventListener('blur',solta);ro.disconnect();ui.remove();tela.classList.remove('andando');fim()}
 requestAnimationFrame(quadro);diz('Bolinha: andar. Arraste a tela: olhar. Toque numa porta ou gaveta: abrir.');
 const toque=matchMedia('(pointer:coarse)').matches;if(!toque)$('[data-an=gira]').hidden=true;
 return {sai,gira,onde:()=>({p,rumo,inc})};
}
