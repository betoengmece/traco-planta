const home='09b5ff243bed4e4daeac84d3b9d22d34';
const params=new URLSearchParams(location.search);
const menu=document.querySelector('.project-links');
if(menu && new URLSearchParams(location.hash.slice(1)).get('p')===home) setup(menu);

function setup(menu){
 const css=document.createElement('style');
 css.textContent=`
 .project-links #uShow{margin:0;background:#205d50;color:white;order:-1}
 #uKitchen{box-sizing:border-box;width:min(1130px,97vw);max-width:none;height:auto;max-height:95dvh;overflow:auto;padding:0;border:none;border-radius:16px;background:#faf9f6;color:#203e38;font:14px/1.45 system-ui;margin:auto}
 #uKitchen::backdrop{background:#102924aa}
 #uKitchen *{box-sizing:border-box}
 #uKitchen h2,#uKitchen p{margin:0}
 #uKitchen h2{font-size:19px}
 #uKitchen .utop,#uKitchen .ubar{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:12px 16px}
 #uKitchen .utop{justify-content:space-between;background:#fff;position:sticky;top:0;z-index:2;border-bottom:1px solid #ddd}
 #uKitchen button{font:600 13px system-ui;padding:8px 11px;border-radius:8px;cursor:pointer;border:1px solid #ced8d3;background:white;color:#205d50}
 #uKitchen button[aria-pressed=true]{background:#205d50;color:white}
 #uKitchen .ulayout{display:grid;grid-template-columns:1fr 344px}
 #uKitchen .uleft{min-width:0;background:#eeeee8}
 #uKitchen .uright{padding:16px;display:block;background:#fff}
 #uKitchen .uitem{display:flex;align-items:center;justify-content:space-between;gap:6px;border-bottom:1px solid #e6e7df;padding:9px 0;font-size:13px}
 #uKitchen a{color:#1b5b50;text-underline-offset:3px}
 #uKitchen .uitem span{font-variant-numeric:tabular-nums;white-space:nowrap}
 #uKitchen .unote{font-size:13px;padding:12px;background:#fcf0d9;color:#704623;border-radius:10px;margin-top:12px}
 #uKitchen .uview{height:clamp(300px,56dvh,600px);width:100%;position:relative}
 #uKitchen svg,#uKitchen canvas{display:block;width:100%;height:100%;position:static}
 #uKitchen canvas{touch-action:none;cursor:grab}
 #uKitchen [hidden]{display:none!important}
 #uKitchen .usmall{padding:8px 16px 14px;font-size:13px}
 @media(max-width:800px){#uKitchen .ulayout{display:block}#uKitchen .uview{height:min(95vw,48dvh)}#uKitchen .ubar{padding:8px;gap:4px}#uKitchen button{padding:8px;font-size:12px}#uKitchen h2{font-size:16px}}
 `;
 document.head.append(css);
 const btn=document.createElement('button');btn.id='uShow';btn.textContent='Cozinha U';menu.prepend(btn);
 new MutationObserver(()=>{if(!menu.contains(btn))menu.prepend(btn);}).observe(menu,{childList:true});
 const dialog=document.createElement('dialog');dialog.id='uKitchen';dialog.setAttribute('aria-label','Cozinha em U da Casa Adalberto');
 const list=[["1 × Canto Unna","95 × 50 × 86,2","https://www.leroymerlin.com.br/balcao-canto-reto-1-porta-unna-poliman_1571484682"],["2 × Balcão Unna","80 × 50 × 84","https://www.madeiramadeira.com.br/balcao-2-portas-80cm-sem-tampo-para-pia-ou-cooktop-unna-cor-branco-poliman-895751455.html?seller=8254"],["1 × Apoio Unna","41 × 50 × 86","https://www.magazineluiza.com.br/balcao-com-tampo-1-porta-41cm-unna-poliman/p/jgfd8c7h0g/mo/otmo/?seller_id=multiloja"],["2 × Aéreo Unna gris","80 × 31 × 76","https://www.leroymerlin.com.br/armario-aereo-unna-2-portas-80cm-poliman-moveis_1572687273"],["Fabrinox PSD800","80 × 52","https://fabrinox.com.br/produtos/pia-de-aco-inox-pdl2000-6/"],["Fischer 26342","55 × 46 × 11,8","https://www.fischer.com.br/media/amasty/amfile/attach/CZ4tAjgvLgh6LpXnPd3FNmId6qVl06wG.pdf#page=10"],["Panasonic BT41PD1","60 × 75,9 × 180","https://pt.scribd.com/document/855085706/NR-BT41PD1XA-240210-094520"]];
 dialog.innerHTML=`<div class="utop"><h2>Casa Adalberto · Cozinha em U</h2><button id="uClose">Fechar ×</button></div>
 <div class="ulayout"><div class="uleft"><div class="ubar"><button id="u3">3D</button><button id="u2">Planta</button><button id="uAir">Aéreos</button><button id="uHeat">Cooktop</button><button id="uReset">Recentrar</button></div>
 <div class="uview"><canvas id="uCanvas" hidden></canvas>
 <svg id="uPlan" viewBox="-34 -37 348 316" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Planta cotada, parede comprida em cima e pia à esquerda">
 <defs><pattern id="uTile" width="55" height="55" patternUnits="userSpaceOnUse"><rect width="55" height="55" fill="#fdfcf8" stroke="#dddcd5" stroke-width=".55"/></pattern></defs>
 <rect width="280" height="245" fill="url(#uTile)"/>
 <path d="M0 137.5V0H280V144.5M0 227.5V245H90M190 245H280V230.5" stroke="#465952" stroke-width="5" fill="none"/>
 <g fill="none" stroke="#879f97" stroke-width="1"><path d="M0 227.5h90M280 230.5h-86"/><path stroke-dasharray="3 2" d="M0 137.5a90 90 0 0 1 90 90M280 144.5a86 86 0 0 0-86 86"/></g>
 <g stroke="#835c30" stroke-width=".9" fill="#e9ccab"><rect width="95" height="50"/><rect x="95" width="80" height="50" fill="#eee0cd"/><rect x="230" width="50" height="41"/></g>
 <rect x="175" y="0" width="55" height="50" stroke="#b37940" stroke-dasharray="3 2" fill="#fff4df"/>
 <rect y="55" width="52" height="80" fill="#bfd8da" stroke="#4a737d"/><rect x="9" y="93" width="34" height="36" rx="4" fill="#93b8c1" stroke="#4a737d"/>
 <rect x="199.1" y="70" width="75.9" height="60" fill="#cdd7dc" stroke="#435b65"/>
 <g id="uBurn" fill="#303937"><rect x="107.5" y="2" width="55" height="46" rx="2"/><g stroke="white" fill="none"><circle cx="121" cy="15" r="8"/><circle cx="149" cy="15" r="8"/><circle cx="121" cy="34" r="8"/><circle cx="149" cy="34" r="8"/></g></g>
 <path id="uUpper" stroke="#147f72" fill="#40a291" fill-opacity=".12" stroke-width="1.6" stroke-dasharray="4 2" d="M10 0h80v31H10z M0 55h31v80H0z"/>
 <g font-family="system-ui" font-size="10" text-anchor="middle" fill="#23453e" font-weight="600">
 <text x="140" y="-21">Parede principal · 280 cm</text>
 <text x="47.5" y="-6">95</text><text x="135" y="-6">80</text><text x="202.5" y="-6">55</text><text x="255" y="-6">50</text>
 <text x="48" y="23">Canto</text><text x="202.5" y="26" fill="#95602e">Vão</text><text x="255" y="18">Apoio</text><text x="255" y="31">41</text>
 <text x="135" y="64">Balcão 80</text><text x="26" y="78">Pia 80</text><text x="237" y="98">Geladeira</text><text x="237" y="111">60 × 75,9</text>
 <text transform="translate(-10 69) rotate(-90)">Lavanderia · 137,5</text><text transform="translate(294 72) rotate(90)">Limite · 140</text>
 <path d="M52 116h147.1M52 112v8M199.1 112v8" stroke="#497d71"/><text x="125" y="111">147,1 livres</text>
 <text x="29" y="195">Porta 90</text><text x="247" y="195">Porta 86</text><text x="140" y="261">Entrada · 100</text></g></svg></div>
 <p class="usmall" id="uHint"></p></div>
 <div class="uright"><b>Peças de catálogo</b><p>Medidas em cm · largura × profundidade × altura</p>
 ${list.map(([name,size,url])=>'<div class="uitem"><a target="_blank" rel="noopener noreferrer" href="'+url+'">'+name+'</a><span>'+size+'</span></div>').join('')}
 <p class="unote"><b>Sem marcenaria adicional.</b> Vão de 55 cm ao lado do cooktop. O vidro indica a posição do aparelho. Falta um tampo compatível com o recorte e os afastamentos do manual. O balcão vem sem tampo.</p>
 <p style="margin-top:12px;font-size:13px">Planta estimada em 280 × 245 cm. Pia a 2,5 cm do vão da porta. Geladeira de referência com 5 cm atrás, a 10 cm do limite de 140 cm. Confira guarnições, esgoto, folgas e giro das portas no local. Cores, detalhes e posição da cuba ilustrativos. Aéreos a 150 cm do piso. Simulação independente, sem alterar as etapas.</p></div></div>`;
 document.body.append(dialog);
 const el=id=>dialog.querySelector('#u'+id);
 let model,air=true,heat=true,mode=false;
 const refresh=()=>{
 el('Canvas').hidden=!mode;el('Plan').hidden=mode;
 el('Upper').style.display=air?'':'none';el('Burn').style.display=heat?'':'none';
 for(const [id,v] of [['3',mode],['2',!mode],['Air',air],['Heat',heat]])el(id).setAttribute('aria-pressed',v);
 el('Reset').hidden=!mode;
 el('Hint').textContent=mode?'Arraste para girar e ver de cima. A pia fica à esquerda, na divisa com a lavanderia.':'Vista de cima · Os aéreos aparecem em tracejado verde quando ativados. Os arcos mostram o giro das portas do ambiente.';
 if(mode)model.draw(air,heat);
 };
 async function three(){
 try {if(!model)model=makeScene(await import('three'),el('Canvas'),refresh);mode=true;refresh()}
 catch(e){console.warn(e);mode=false;refresh();el('Hint').textContent='Vista 3D indisponível neste aparelho. A planta mostra o encaixe em centímetros.'}
 }
 btn.onclick=()=>{dialog.showModal();refresh();three()};
 el('Close').onclick=()=>dialog.close();
 el('2').onclick=()=>{mode=false;refresh()};el('3').onclick=three;
 el('Air').onclick=()=>{air=!air;refresh()};el('Heat').onclick=()=>{heat=!heat;refresh()};
 el('Reset').onclick=()=>{model.reset();refresh()};
 new ResizeObserver(()=>{if(dialog.open&&mode)refresh()}).observe(el('Canvas').parentElement);
 if(params.get('cozinha')==='u')btn.click();
}

function makeScene(T,canvas,refresh){
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:true});
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true}):cpuView(T,canvas);
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-200,200,200,-200,1,2000);
 scene.add(new T.HemisphereLight(0xfffaf2,0xd1dfe5,1.95));
 const lamp=new T.DirectionalLight(0xfff8ef,1.85);lamp.position.set(-180,370,270);scene.add(lamp);
 const upper=new T.Group(),burner=new T.Group();scene.add(upper,burner);
 const geo=new T.BoxGeometry(),materials=new Map();
 function box(parent,x,z,y,w,d,h,color){
 if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.72}));
 const obj=new T.Mesh(geo,materials.get(color));obj.position.set(x+w/2,y+h/2,z+d/2);obj.scale.set(w,h,d);parent.add(obj);return obj;
 }
 const b=(...args)=>box(scene,...args);
 const white=0xf6f3eb,wood=0xc3986b,steel=0xaab9bf,iron=0x354043;
 for(let x=0;x<280;x+=55)for(let z=0;z<245;z+=55)b(x,z,-3,Math.min(54.5,280-x),Math.min(54.5,245-z),3,0xd5cfc4);
 b(0,-5,0,280,5,234,0xe1ded6);
 const sides=[];
 for(const [x,depth,door] of [[-5,137.5,90],[280,144.5,86]]){
 sides.push(b(x,0,0,5,depth,234,0xe9e7df),b(x,depth+door,0,5,245-depth-door,234,0xe9e7df),b(x,depth,210,5,door,24,0xe9e7df));
 }
 for(let x=0;x<280;x+=40)for(let y=86;y<150;y+=16)b(x,.1,y,39.6,.4,15.6,0xf5f4ed);
 function unit(x,z,angle,w,h,kind,high=false){
 const parent=new T.Group();parent.position.set(x,high?150:0,z);parent.rotation.y=angle;
 (high?upper:scene).add(parent);
 const p=(...args)=>box(parent,...args);
 const d=high?31:50,base=high?0:14.5,col=high?0x8e968c:white;
 if(!high)p(1,3,0,w-2,43,base,0xc8c4b9);
 p(0,0,base,w,1.5,h-base,col);p(0,0,base,1.5,d-2,h-base,col);p(w-1.5,0,base,1.5,d-2,h-base,col);p(0,1,base,w,d-3,1.5,col);
 if(high)p(0,0,h-1.5,w,d-2,1.5,col);
 if(kind==='corner')p(0,47.5,base,55.5,2,h-base,white);
 let n=kind==='corner'||w<50?1:2,f=kind==='corner'?39:w/n;
 for(let i=0;i<n;i++){
 const start=(kind==='corner'?55.7:0)+i*f+.2,H=h-base-.4;
 p(start,d-2,base,f-.4,1.5,H,col);
 for(let edge of [start,start+f-5.4])p(edge,d-.5,base,5,.5,H,col);
 for(let yy of [base,base+H-5])p(start+5,d-.5,yy,f-10.4,.5,5,col);
 const px=start+(n===2&&i===0?f-3:2);
 p(px,d,high?7:h-19,1,2,12,iron);
 }
 if(kind==='corner'||kind==='side')p(0,0,h,w,50,2.7,wood);
 if(kind==='sink'){
 p(0,0,h,80,52,1.6,steel);p(6,9,h+1.6,36,34,.25,0x64787f);
 for(let i=0;i<7;i++)p(47+i*4,9,h+1.6,1,34,.3,0xcbd6da);
 p(22,4,h+1.6,2.6,2.6,25,steel);p(22,4,h+25,2.6,18,2,steel);p(22,20,h+20,2.6,2,6,steel);
 }
 }
 unit(0,0,0,95,83.5,'corner');unit(95,0,0,80,84,'cook');
 unit(0,135,Math.PI/2,80,84,'sink');unit(280,0,-Math.PI/2,41,83.3,'side');
 unit(10,0,0,80,76,'air',true);unit(0,135,Math.PI/2,80,76,'air',true);
 box(burner,112,7,76.6,46,36,8.4,iron);box(burner,107.5,2,85,55,46,1.5,0x202626);
 for(let x of [121,148])for(let z of [14,34]){
 const ring=new T.Mesh(new T.TorusGeometry(8,.7,8,32),materials.get(iron));ring.rotation.x=Math.PI/2;ring.position.set(x,88,z);burner.add(ring);
 for(let a of [0,Math.PI/2])box(burner,x-9,z-.6,87,18,1.2,1.4,iron).rotation.y=a;
 }
 b(205,70,1,70,60,179,0xa3adb0);
 for(const [y,h] of [[1,120],[122,58]]){b(199.1,70,y,5.9,60,h,0xc0c9ce);b(199,71,y,1,58,1,iron)}
 b(198.8,94,145,.4,12,18,iron);
 let yaw=0,pitch=.58,drag;
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
 canvas.onpointermove=e=>{if(!drag)return;yaw=Math.max(-1.35,Math.min(1.35,drag[2]-(e.clientX-drag[0])*.009));pitch=Math.max(.1,Math.min(1.55,drag[3]+(e.clientY-drag[1])*.008));refresh()};
 canvas.onlostpointercapture=canvas.onpointerup=()=>drag=null;
 return {reset(){yaw=0;pitch=.58},draw(air,heat){
 upper.visible=air;burner.visible=heat;
 sides.forEach((o,i)=>o.visible=i<3?yaw>-.05:yaw<.05);
 const W=canvas.clientWidth,H=canvas.clientHeight;if(!W||!H)return;
 renderer.setSize(W,H,false);const aspect=W/H;
 const width=290*Math.cos(yaw)+250*Math.abs(Math.sin(yaw)),depth=290*Math.abs(Math.sin(yaw))+250*Math.cos(yaw);
 const half=.525*Math.max(width/aspect,234*Math.cos(pitch)+depth*Math.sin(pitch));
 Object.assign(camera,{left:-half*aspect,right:half*aspect,top:half,bottom:-half});
 camera.position.set(140+700*Math.sin(yaw)*Math.cos(pitch),117+700*Math.sin(pitch),120+700*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(140,117,120);camera.updateProjectionMatrix();renderer.render(scene,camera);
 }};
}

// Orthographic software rendering for devices with WebGL disabled.
function cpuView(T,canvas){
 const ctx=canvas.getContext('2d');
 let w,h,frame,pixels,depth;
 return {
 setPixelRatio(){},
 setSize(W,H){
 const scale=Math.min(2,Math.sqrt(1300000/(W*H)));
 if(w===Math.round(W*scale)&&h===Math.round(H*scale))return;
 w=canvas.width=Math.max(1,Math.round(W*scale));h=canvas.height=Math.max(1,Math.round(H*scale));
 frame=ctx.createImageData(w,h);pixels=new Uint32Array(frame.data.buffer);depth=new Float32Array(w*h);
 },
 render(scene,camera){
 pixels.fill(0);depth.fill(Infinity);scene.updateMatrixWorld();camera.updateMatrixWorld();
 const pv=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
 const light=new T.Vector3(-.55,.8,.5).normalize();
 scene.traverseVisible(obj=>{
 if(!obj.isMesh)return;
 const g=obj.geometry,idx=g.index.array,mat=new T.Matrix4().multiplyMatrices(pv,obj.matrixWorld);
 const color=obj.material.color.clone().convertLinearToSRGB();
 const verts=[],world=[];
 for(let i=0;i<g.attributes.position.count;i++){
 const p=new T.Vector3().fromBufferAttribute(g.attributes.position,i);
 world.push(p.clone().applyMatrix4(obj.matrixWorld));
 p.applyMatrix4(mat);p.x=(1+p.x)*w*.5;p.y=(1-p.y)*h*.5;verts.push(p);
 }
 for(let j=0;j<idx.length;j+=3){
 const ia=idx[j],ib=idx[j+1],ic=idx[j+2],a=verts[ia],b=verts[ib],c=verts[ic];
 const bx=b.x-a.x,by=b.y-a.y,cx=c.x-a.x,cy=c.y-a.y,det=bx*cy-by*cx;
 if(det>=-1e-8)continue;
 const normal=world[ib].clone().sub(world[ia]).cross(world[ic].clone().sub(world[ia])).normalize();
 const lum=.79+.22*Math.max(0,normal.dot(light))+.055*normal.y;
 const rgb=0xff000000|(Math.min(255,color.b*lum*255)<<16)|(Math.min(255,color.g*lum*255)<<8)|Math.min(255,color.r*lum*255);
 const x0=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))),x1=Math.min(w-1,Math.ceil(Math.max(a.x,b.x,c.x)));
 const y0=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))),y1=Math.min(h-1,Math.ceil(Math.max(a.y,b.y,c.y)));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
 const dx=x+.5-a.x,dy=y+.5-a.y;
 const u=(dx*cy-dy*cx)/det,v=(dy*bx-dx*by)/det;
 if(u<0||v<0||u+v>1)continue;
 const z=a.z+u*(b.z-a.z)+v*(c.z-a.z),k=y*w+x;
 if(z<depth[k]){depth[k]=z;pixels[k]=rgb}
 }
 }
 });
 ctx.putImageData(frame,0,0);
 }
 };
}
