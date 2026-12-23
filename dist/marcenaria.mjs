import {balcao,gaveteiro,canto,aberturas,compra,ALCA,etapas,totais,arquivo,nome} from './marcenaria-modulo.mjs?v=m3';
import {cpuView} from "./cpu-view.mjs";

const CHAVE='traco-marcenaria-v1',menu=document.querySelector('.project-links');
const DIM={balcao:{W:900,D:550},gaveteiro:{W:500,D:550},canto:{W:900,P:800,D:350}};
const CAMPOS_CANTO={W:['Parede do fundo',600,1500],P:['Parede do lado',600,1500],H:['Altura',500,900],D:['Profundidade',350,650]};
const camposDe=c=>c.tipo==='canto'?CAMPOS_CANTO:CAMPOS;
const CAMPOS={W:['Largura',300,1500],H:['Altura',500,900],D:['Profundidade',350,650],rodape:['Rodapé',0,150]};
const TIPOS={ // rótulo, cor
 'cavilha':['Cavilha ø8','#b9702c'],'minifix haste':['Haste do minifix ø8, no topo','#2f6fb5'],'minifix tambor':['Tambor do minifix ø15','#2f6fb5'],
 'parafuso topo':['Furo guia do parafuso ø3','#2f6fb5'],'parafuso passante':['Parafuso, furo passante ø3','#7a4bb0'],'guia da frente':['Guia do parafuso da frente ø3','#555'],
 'minifix pino':['Pino do minifix ø5','#7a4bb0'],'dobradiça 35':['Caneco da dobradiça ø35','#c2323f'],'calço dobradiça':['Calço da dobradiça ø3','#c2323f'],
 'cantoneira':['Cantoneira ø3','#178071'],'corrediça':['Corrediça ø3','#178071'],'parafuso da frente':['Parafuso da frente, passante ø3','#555']};
const LADO={L1:'topo L1',L2:'topo L2',C1:'topo C1',C2:'topo C2',ext:'face de fora'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const nomePeca=p=>p.funcao.replace('Prateleira conjunto prateleiras','Prateleira').replace('traseira v','traseira').replace('reforçado emenda y','do lado, emenda').replace('reforçado y','do lado').replace(/ y$/,', braço do lado');
const medida=p=>`${nome(p.C)} × ${nome(p.L)} × ${p.esp}`;
if(menu)setup();

function setup(){
 const css=document.createElement('style');
 css.textContent=`
 .project-links #mShow{margin:0;background:#7a4b22;color:#fff;order:-1}
 #mTela{box-sizing:border-box;width:100vw;max-width:none;height:100dvh;max-height:none;margin:0;padding:0;border:0;background:#faf9f6;color:#203e38;font:15px/1.4 "DM Sans",system-ui,sans-serif;overflow:hidden}
 #mTela[open]{display:grid;grid-template:auto minmax(0,1fr)/minmax(0,1fr) 390px}
 #mTela *{box-sizing:border-box}
 #mTela header{grid-column:1/-1;display:flex;align-items:center;gap:10px;padding:8px 12px;border-bottom:1px solid #ddded6;background:#fff}
 #mTela h2{font:800 19px Manrope,system-ui;margin:0 auto 0 0}
 #mTela h3{font-size:15px;margin:22px 0 8px}
 #mTela button{font:600 14px/1.2 inherit;font-family:inherit;border:1px solid #cfd6cf;background:#fff;border-radius:8px;min-height:40px;padding:0 12px;color:#203e38}
 #mTela button.on{background:#205d50;border-color:#205d50;color:#fff}
 #mTela .seg{display:flex;gap:4px}
 .mv{position:relative;display:flex;flex-direction:column;min-height:0;background:#eeeee8}
 .mc{position:relative;flex:1;min-height:0;overflow:hidden}
 .mc canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
 .mc .cota{position:absolute;transform:translate(-50%,-50%);background:#203e38;color:#fff;font:700 12px system-ui;border-radius:5px;padding:2px 6px;pointer-events:none}
 .mc .zoom{position:absolute;right:8px;top:8px;display:grid;gap:6px}
 .mc .zoom button{width:42px;padding:0!important;font-size:19px!important}
 .mb{background:#fff;border-top:1px solid #ddded6;padding:8px 12px}
 .mb .passo{display:flex;align-items:center;gap:8px}
 .mb .passo>div{flex:1;min-width:0}
 .mb .passo b{display:block}
 .mb .passo span{display:block;font-size:13px;line-height:1.35;color:#4c625a;min-height:36px}
 .mb label{display:flex;align-items:center;gap:10px;font-size:14px;margin-top:4px}
 .mb input{flex:1;min-width:60px;accent-color:#205d50;height:30px}
 .mp{overflow:auto;padding:4px 16px 28px;background:#faf9f6;overscroll-behavior:contain}
 .mg{display:grid;grid-template-columns:1fr 1fr;gap:10px}
 .mg label{font-size:13px;color:#4c625a;display:block}
 .mg input,.mg select{display:block;width:100%;height:42px;margin-top:3px;border:1px solid #cfd6cf;border-radius:8px;background:#fff;padding:0 10px;font-size:16px;color:#203e38}
 .mg input[aria-invalid=true]{border-color:#b3261e;background:#fdf0ee}
 .maviso{background:#fff3d6;border-radius:8px;padding:9px 11px;margin-top:10px;font-size:14px}
 .maviso.erro{background:#fbe3e0}
 .ml{list-style:none;margin:0;padding:0}
 .ml li{border-bottom:1px solid #e2e3dc}
 .ml li button,.ml li>div{display:flex;width:100%;justify-content:space-between;align-items:center;gap:12px;border:0!important;background:none!important;border-radius:0!important;padding:8px 2px!important;text-align:left;font-weight:500!important}
 .ml small{color:#4c625a;font-size:13px;white-space:nowrap}
 .mp .ok{width:100%;margin-top:10px}
 #mTela .nota{font-size:13px;color:#4c625a;margin:8px 0}
 .mpeca{position:absolute;inset:0;z-index:3;background:#faf9f6;overflow:auto;padding:0 14px 30px}
 .mpeca .cab{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:10px;background:#faf9f6;padding:9px 0;margin-bottom:4px}
 .mpeca .cab b{flex:1;font-size:16px}
 .mcols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,420px);gap:28px;max-width:1080px;margin:auto}
 .mcols svg{width:100%;height:auto;max-height:78vh;display:block;touch-action:manipulation}
 .mfuros{width:100%;border-collapse:collapse;font-size:14px}
 .mfuros th{font-size:12.5px;color:#4c625a;text-align:right;font-weight:600;padding:4px}
 .mfuros th:first-child,.mfuros td:first-child{text-align:left}
 .mfuros td{padding:8px 4px;border-top:1px solid #e2e3dc;text-align:right;font-variant-numeric:tabular-nums}
 .mfuros tr[data-f]{cursor:pointer}.mfuros tr.on td{background:#ffedb8}
 .mfuros i{width:11px;height:11px;border-radius:50%;display:inline-block;margin-right:6px}
 .mfuros small{display:block;color:#4c625a;margin-left:17px}
 @media(max-width:800px){
  #mTela[open]{grid-template:auto 57dvh minmax(0,1fr)/minmax(0,1fr)}
  #mTela header{padding:6px 8px;gap:5px}#mTela h2{font-size:16px}#mTela header button{padding:0 9px}#mTela .mb label{gap:6px}
  .mb{padding:6px 8px}.mcols{display:block}.mcols svg{max-height:62vh}
 }`;
 document.head.append(css);
 const btn=document.createElement('button');btn.id='mShow';btn.textContent='Marcenaria';btn.onclick=()=>abrir();
 const por=()=>{if(!btn.isConnected)menu.prepend(btn)};por();new MutationObserver(por).observe(menu,{childList:true});

 let cfg={tipo:'balcao',W:900,H:700,D:550,rodape:80,portas:2,gavetas:3,prateleiras:1,puxador:'perfil',fundo:15,fix:'parafuso',fundoGaveta:15,P:800,portasCanto:'livres'};
 try{cfg={...cfg,...JSON.parse(localStorage.getItem(CHAVE)||'{}')}}catch{}
 let tela,cena,m,ets,passo=0,separa=0,tocando=0,erro3d='';
 const $=s=>tela.querySelector(s);

 async function abrir(){
  if(!tela)monta();
  tela.showModal();refaz();
  if(!cena){
   try{cena=criaCena(await import('three'),$('canvas'),$('.mc'),abrePeca);cena.mostra(m,true);desenha()}
   catch(e){console.error(e);erro3d='O 3D não abriu neste aparelho. As peças e medidas continuam funcionando.';refaz()}
  }else desenha();
 }
 function monta(){
  tela=document.createElement('dialog');tela.id='mTela';tela.setAttribute('aria-label','Marcenaria');
  tela.innerHTML=`<header><h2>Marcenaria</h2><div class="seg"><button data-t="balcao">Portas</button><button data-t="gaveteiro">Gavetas</button><button data-t="canto">Canto</button></div><button data-x aria-label="Fechar">✕</button></header>
  <section class="mv"><div class="mc"><canvas aria-label="Móvel em 3D. Arraste para girar, toque numa peça para ver os furos."></canvas><div class="zoom"><button data-z="1.25" aria-label="Aproximar">+</button><button data-z=".8" aria-label="Afastar">−</button><button data-raio aria-pressed="false" aria-label="Deixar as peças transparentes" style="font-size:12px!important">Raio X</button></div></div>
  <div class="mb"><div class="passo"><button data-p="-1" aria-label="Passo anterior">‹</button><div aria-live="polite"><b></b><span></span></div><button data-p="1" aria-label="Próximo passo">›</button></div>
  <label><button data-play>Montar</button><button data-abre>Abrir</button><span>Separar</span><input type="range" min="0" max="100" value="0" aria-label="Separar as peças"></label></div></section>
  <section class="mp"><h3>Medidas do móvel, em mm</h3><div class="mg"></div><div data-out></div></section>`;
  document.body.append(tela);
  tela.addEventListener('close',para);
  tela.addEventListener('cancel',e=>{const p=$('.mpeca');if(p){e.preventDefault();p.remove()}});
  tela.onclick=e=>{
   const b=e.target.closest('button');if(!b)return;const d=b.dataset;
   if('x' in d)tela.close();
   else if(d.t){if(d.t===cfg.tipo)return;cfg.dim={...cfg.dim,[cfg.tipo]:{W:cfg.W,D:cfg.D,P:cfg.P}};cfg={...cfg,...DIM[d.t],...cfg.dim[d.t],tipo:d.t};$('.mg').innerHTML='';refaz(true)}
   else if(d.z)cena?.zoom(+d.z);
   else if('raio' in d){const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);b.classList.toggle('on',v);cena?.raio(v)}
   else if(d.p){para();vai(passo+ +d.p,+d.p>0)}
   else if('play' in d)tocando?para():toca();
   else if('abre' in d)abre();
   else if(d.peca)abrePeca(+d.peca);
   else if('baixar' in d)baixa();
  };
  $('input[type=range]').oninput=e=>{para();separa=e.target.value/100;if(separa&&passo<ets.length)vai(ets.length,false);desenha()};
  $('.mg').addEventListener('input',e=>{
   const k=e.target.name,v=e.target.value;cfg[k]=['puxador','fix','portasCanto'].includes(k)?v:v===''?NaN:+v;refaz();
  });
  new ResizeObserver(()=>desenha()).observe($('.mc'));
 }
 function campos(){
  const op=(k,t,os)=>`<label>${t}<select name="${k}">${os.map(([v,n])=>`<option value="${v}"${String(cfg[k])===String(v)?' selected':''}>${n}</option>`).join('')}</select></label>`;
  const C=cfg.tipo==='canto';
  $('.mg').innerHTML=Object.entries(camposDe(cfg)).map(([k,[t,a,b]])=>`<label>${t}<input name="${k}" type="number" inputmode="decimal" min="${a}" max="${b}" value="${cfg[k]}"></label>`).join('')+
   (C?op('portasCanto','Portas',[['livres','Independentes'],['original','Como no original']])+op('prateleiras','Prateleira',[[1,'1 prateleira'],[0,'Nenhuma']]):cfg.tipo==='balcao'?op('portas','Portas',[[2,'2 portas'],[1,'1 porta'],[0,'Sem porta']])+op('prateleiras','Prateleira',[[1,'1 prateleira'],[0,'Nenhuma']]):op('gavetas','Gavetas',[[2,'2 gavetas'],[3,'3 gavetas'],[4,'4 gavetas']])+op('fundoGaveta','Fundo da gaveta',[[15,'15 mm'],[6,'6 mm']]))+
   (C?'':op('fix','Montagem',[['parafuso','Parafuso'],['cavilha','Minifix e cavilha']]))+
   op('puxador','Puxador',[['perfil','Perfil no topo'],['comum','Alça 128 mm']])+(C?'':op('fundo','Fundo',[[15,'15 mm'],[6,'6 mm'],[0,'Sem fundo']]));
 }
 function refaz(enquadra){
  if(!$('.mg').children.length)campos();
  tela.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===cfg.tipo));
  let erro='';
  for(const [k,[t,a,b]] of Object.entries(camposDe(cfg))){
   const ruim=!(cfg[k]>=a&&cfg[k]<=b)||(k==='rodape'&&cfg[k]>0&&cfg[k]<60);
   $(`[name=${k}]`).setAttribute('aria-invalid',ruim);
   if(ruim)erro=k==='rodape'?'Rodapé: use 0 para tirar, ou de 60 a 150 mm.':`${t}: use de ${a} a ${b} mm.`;
  }
  let novo;
  if(!erro)try{
   novo={balcao,gaveteiro,canto}[cfg.tipo](cfg);
  }catch(e){erro=e.message}
  if(erro){$('[data-out]').innerHTML=`<p class="maviso erro" role="alert">${esc(erro)} O desenho continua com a última medida válida.</p>`;if(m)return;novo=balcao({W:900,H:700,D:550,rodape:80})}
  else try{localStorage.setItem(CHAVE,JSON.stringify(cfg))}catch{}
  m=novo;ets=etapas(m);passo=ets.length;para();
  if(!erro)painel();
  cena?.mostra(m,enquadra);vai(passo,false);
 }
 function painel(){
  const t=totais(m),av=[...m.avisos];
  if(cfg.tipo!=='gaveteiro'&&cfg.prateleiras&&cfg.W>830)av.push(`Prateleira de ${nome((cfg.W-30)/10)} cm em MDF de 15 pode envergar com muito peso.`);
  if(cfg.tipo==='balcao'&&cfg.portas===1&&cfg.W>600)av.push('Uma porta só com mais de 60 cm fica pesada para 2 dobradiças.');
  if(cfg.tipo==='balcao'&&cfg.portas===2&&cfg.W<500)av.push('Nessa largura, uma porta só costuma funcionar melhor.');
  if(erro3d)av.unshift(erro3d);
  const mat={caixa:'MDF da caixa',frente:'MDF das portas',fundo:'MDF do fundo'};if(cfg.tipo==='gaveteiro')mat.frente='MDF das frentes';
  $('[data-out]').innerHTML=av.map(a=>`<p class="maviso">${esc(a)}</p>`).join('')+
  `<h3>Peças · ${m.pecas.length}</h3><p class="nota">Toque numa peça, aqui ou no 3D, para ver os furos.</p><ul class="ml">${m.pecas.map((p,i)=>`<li><button data-peca="${i}"><span>${esc(nomePeca(p))}</span><small>${medida(p)}</small></button></li>`).join('')}</ul>
  <h3>Ferragens</h3><ul class="ml">${Object.entries(m.ferragens).map(([k,n])=>`<li><div><span>${esc(k)}${compra(k,n)[1]?`<br><small>${compra(k,n)[1]}</small>`:''}</span><b>${compra(k,n)[0]}</b></div></li>`).join('')}</ul>${cfg.puxador==='comum'?'<p class="nota">O Corte Cloud não fura para a alça. Fure depois, com as portas no lugar.</p>':''}${cfg.fix==='parafuso'||cfg.tipo==='canto'?'<p class="nota">A cabeça do parafuso aparece por fora das laterais. No lado que fica à vista, cubra com tapa-furo.</p>':''}
  <h3>Material</h3><ul class="ml">${Object.entries(t.area).map(([k,a])=>{const [q,e]=k.split(' ');return `<li><div><span>${mat[q]} ${e} mm</span><b>${a.toFixed(2).replace('.',',')} m²</b></div></li>`}).join('')}<li><div><span>Fita de borda</span><b>${t.fita.toFixed(2).replace('.',',')} m</b></div></li></ul>
  <h3>Corte Cloud</h3><button class="on ok" data-baixar>Baixar arquivo com os furos</button><p class="nota">No computador: serviço completo, Importar peças, Carregar arquivo Cortecloud. As ferragens não vão no arquivo, adicione na aba Componentes.</p>`;
 }
 function baixa(){
  const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(arquivo(m),null,1)],{type:'application/json'}));
  a.href=u;a.download=`${cfg.tipo}-${m.cfg.W}x${m.cfg.H}x${m.cfg.D}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9e3);
 }

 // Montagem passo a passo. passo = quantas etapas já entraram.
 let anima=0;
 let aberto={},estado=0,gira=0;
 function abre(){
  const l=aberturas(m);if(!l.length||!cena)return;para(true);separa=0;$('input[type=range]').value=0;
  if(passo<ets.length)vai(ets.length,false);
  estado=(estado+1)%(l.length+1);const [t,x,alvo]=l[estado-1]||['','',{}],de=aberto,ks=[...new Set([...Object.keys(de),...Object.keys(alvo)])];
  if(estado){$('.passo b').textContent=t;$('.passo span').textContent=x}else vai(passo,false);
  $('[data-abre]').textContent=estado===l.length?'Fechar':estado?'Próxima':'Abrir';
  const t0=performance.now(),dur=matchMedia('(prefers-reduced-motion:reduce)').matches?1:1100;cancelAnimationFrame(gira);
  // Primeiro fecha o que vai fechar, depois abre: assim uma porta nunca passa por dentro da outra.
  const fecha=ks.some(k=>(de[k]||0)>(alvo[k]||0)),sobe=ks.some(k=>(alvo[k]||0)>(de[k]||0)),total=dur*(fecha&&sobe?2:1),sua=k=>Math.min(1,Math.max(0,k));
  (function q(t){const p=Math.max(0,t-t0),a=sua(p/dur),b=sua((p-(fecha?dur:0))/dur),s=v=>v*v*(3-2*v);
   aberto=Object.fromEntries(ks.map(k=>{const i=de[k]||0,f=alvo[k]||0;return [k,i+(f-i)*s(f<i?a:b)]}));desenha();if(p<total)gira=requestAnimationFrame(q)})(t0);
 }
 function fechaTudo(){cancelAnimationFrame(gira);aberto={};estado=0;if(tela){const b=$('[data-abre]');b.textContent='Abrir';b.disabled=!m||!aberturas(m).length}}
 function vai(n,mov,fim){
  cancelAnimationFrame(anima);passo=Math.max(1,Math.min(ets.length,n));const e=ets[passo-1],todo=passo===ets.length&&!mov;
  $('.passo b').textContent=todo?m.nome:`${passo} de ${ets.length} · ${e.titulo.replace('traseira v','traseira')}`;
  $('.passo span').textContent=todo?'Toque em Montar para ver peça por peça. Separe para ver onde vai cada fixação.':e.texto;
  $('[data-p="-1"]').disabled=passo<=1;$('[data-p="1"]').disabled=passo>=ets.length;
  if(!mov||matchMedia('(prefers-reduced-motion:reduce)').matches){desenha();fim&&(anima=setTimeout(fim,1500));return}
  const t0=performance.now();
  (function quadro(t){const k=Math.min(1,Math.max(0,(t-t0)/900)),s=1-(1-k)**3;desenha(1-s);if(k<1)anima=requestAnimationFrame(quadro);else fim?.()})(t0);
 }
 let espera=0;
 function toca(){
  if(!cena)return;
  separa=0;$('input[type=range]').value=0;tocando=1;$('[data-play]').textContent='Pausar';
  const ini=passo>=ets.length?1:passo+1;
  const segue=n=>{if(tocando)vai(n,true,()=>{espera=setTimeout(()=>n<ets.length?segue(n+1):para(),1300)})};segue(ini);
 }
 function para(mantem){if(mantem!==true)fechaTudo();tocando=0;clearTimeout(espera);cancelAnimationFrame(anima);if(tela)$('[data-play]').textContent='Montar';if(ets&&cena)desenha()}
 function desenha(chegando=0){cena?.desenha(ets,passo,separa,chegando,aberto)}

 function abrePeca(i){
  para(true);$('.mpeca')?.remove();
  const p=m.pecas[i],d=document.createElement('section');d.className='mpeca';
  const fs=p.furos.map((f,k)=>({...f,k})),fitas=p.fita?p.fita.split(' ').join(', '):'nenhuma';
  const ordem=Object.keys(TIPOS);fs.sort((a,b)=>ordem.indexOf(a.tipo)-ordem.indexOf(b.tipo)||a.x-b.x||a.y-b.y);
  const S=Math.max(p.L,p.C*.62,260),u=S/330,mx=(S-p.L)/2+34*u,my=26*u,VW=p.L+2*mx,VH=p.C+2*my;
  const B={C1:[-3*u,0,3*u,p.C],C2:[p.L,0,3*u,p.C],L2:[0,-3*u,p.L,3*u],L1:[0,p.C,p.L,3*u]};
  const txt=(x,y,t,a='middle',r='')=>`<text x="${x}" y="${y}" font-size="${12*u}" text-anchor="${a}" fill="#4c625a"${r}>${t}</text>`;
  d.innerHTML=`<div class="cab"><button data-volta>‹ Voltar</button><b>${esc(nomePeca(p))}</b></div><div class="mcols"><div>
  <svg viewBox="${-mx} ${-my} ${VW} ${VH}" role="img" aria-label="Desenho da peça com os furos">
  <rect width="${p.L}" height="${p.C}" fill="#fff" stroke="#87968e" stroke-width="${u}"/>
  ${p.rasgos.map(([x,w])=>`<rect x="${x}" width="${w}" height="${p.C}" fill="#cfd6d0"/>`).join('')}
  ${p.fita.split(' ').filter(Boolean).map(b=>{const [x,y,w,h]=B[b];return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e08a1e"/>`}).join('')}
  ${txt(p.L/2,-9*u,`L2 · ${nome(p.L)}`)}${txt(p.L/2,p.C+17*u,'L1')}${txt(-10*u,p.C/2,`C1 · ${nome(p.C)}`,'middle',` transform="rotate(-90 ${-10*u} ${p.C/2})"`)}${txt(p.L+17*u,p.C/2,'C2','middle',` transform="rotate(-90 ${p.L+17*u} ${p.C/2})"`)}
  <g data-guia></g>
  ${fs.map(f=>{const c=TIPOS[f.tipo][1],fora=f.face==='ext';
   if(f.face in B){const v=f.face[0]==='L',s=f.face==='L2'||f.face==='C1'?1:-1;return `<rect data-f="${f.k}" x="${v?f.x-4:s>0?f.x:f.x-f.prof}" y="${v?(s>0?0:p.C-f.prof):f.y-4}" width="${v?8:f.prof}" height="${v?f.prof:8}" fill="${c}" fill-opacity=".45"/>`}
   return `<circle data-f="${f.k}" cx="${f.x}" cy="${f.y}" r="${Math.max(f.d/2,2.6*u)}" fill="${c}" fill-opacity="${fora?0:.85}" stroke="${c}" stroke-width="${1.3*u}"${fora?` stroke-dasharray="${2*u}"`:''}/>`}).join('')}
  </svg></div><div>
  <p class="nota">${medida(p)} mm, visto pela face de dentro. Fita, em laranja: ${fitas}.${p.livre?` O topo da ${p.funcao.startsWith('Porta')?'porta':'frente'} fica sem fita, no lado do puxador.`:''}${p.rasgos.length?` Rasgo de ${nome(p.rasgos[0][1])} mm a ${nome(p.rasgos[0][0])} de C1, com ${nome(p.rasgos[0][2])} de fundo.`:''}${p.obs?' '+esc(p.obs):''}</p>
  ${fs.length?`<p class="nota">Toque num furo para ver a medida no desenho.</p><table class="mfuros"><thead><tr><th>Furo</th><th>De C1</th><th>De L2</th><th>Fundo</th></tr></thead><tbody>${fs.map(f=>`<tr data-f="${f.k}"><td><i style="background:${TIPOS[f.tipo][1]}"></i>${TIPOS[f.tipo][0]}${LADO[f.face]?`<small>${LADO[f.face]}</small>`:''}</td><td>${nome(f.x)}</td><td>${nome(f.y)}</td><td>${nome(f.prof)}</td></tr>`).join('')}</tbody></table>`:'<p>Esta peça não leva furo.</p>'}</div></div>`;
  tela.append(d);d.querySelector('[data-volta]').onclick=()=>d.remove();
  const marca=(k,rola)=>{
   const f=p.furos[k];d.querySelectorAll('tr.on').forEach(e=>e.classList.remove('on'));const tr=d.querySelector(`tr[data-f="${k}"]`);tr.classList.add('on');
   if(rola)tr.scrollIntoView({block:'nearest',behavior:'smooth'});
   const y=f.y<11*u?f.y+13*u:f.y-5*u,meio=f.x/2,larg=v=>nome(v).length*7*u+5*u,ry=Math.max(9*u,f.y/2),rx=f.x+larg(f.y)/2+5*u>p.L?f.x-larg(f.y)/2-4*u:f.x+larg(f.y)/2+4*u;
   const et=(x,y,v)=>`<rect x="${x-larg(v)/2}" y="${y-11*u}" width="${larg(v)}" height="${15*u}" rx="${3*u}" fill="#203e38"/><text x="${x}" y="${y}" font-size="${12*u}" text-anchor="middle" fill="#fff" font-weight="700">${nome(v)}</text>`;
   d.querySelector('[data-guia]').innerHTML=`<path d="M0 ${f.y}H${f.x}M${f.x} 0V${f.y}" stroke="#203e38" stroke-width="${1.4*u}"/><circle cx="${f.x}" cy="${f.y}" r="${Math.max(f.d/2,3*u)+4*u}" fill="#ffd54a"/>${f.x?et(Math.max(meio,larg(f.x)/2),y,f.x):''}${f.y>20*u?et(rx,ry+4*u,f.y):''}`;
  };
  d.querySelectorAll('tr[data-f]').forEach(r=>r.onclick=()=>marca(+r.dataset.f));
  const svg=d.querySelector('svg');svg.onclick=e=>{
   if(!fs.length)return;const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
   const n=fs.map(f=>[Math.hypot(f.x-q.x,f.y-q.y),f.k]).sort((a,b)=>a[0]-b[0])[0];if(n[0]<30*u)marca(n[1],true);
  };
 }
 if(new URLSearchParams(location.search).has('marcenaria'))abrir();
}

function criaCena(T,canvas,area,toque){
 let r,cpu=false;
 try{r=new T.WebGLRenderer({canvas,antialias:true,alpha:true})}catch{const novo=canvas.cloneNode();canvas.replaceWith(novo);canvas=novo;r=cpuView(T,canvas);cpu=true}
 r.setPixelRatio(Math.min(2,devicePixelRatio||1));
 const cena=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,-8000,8000),alvo=new T.Vector3(),pan=new T.Vector2();
 cena.add(new T.HemisphereLight(0xffffff,0xb9b3a6,2.3));const sol=new T.DirectionalLight(0xffffff,1.5);sol.position.set(-.55,.8,.9);cena.add(sol);
 let giro=.55,alto=.38,esc=1,tam=1000,movel,grupos=[],cotas=[],ult,raioX=false,canto3d=false;
 const cor=(c,o={})=>new T.MeshLambertMaterial({color:c,...o});
 const mats={caixa:cor(0xf4f1ea),frente:cor(0x7a5a43),fundo:cor(0xe3ddd0),furo:cor(0x3a352f),rasgo:cor(0xb5ab99),cavilha:cor(0xd08a45),aco:cor(0x8d8f94),metal:cor(0x5b86b8),puxador:cor(0xc3c7cb)};
 const traco=new T.LineBasicMaterial({color:0x8a8272}),seg=cpu?8:18;
 const geos=new Map(),cil=(d,h)=>{const k=d+'/'+h;if(!geos.has(k))geos.set(k,new T.CylinderGeometry(d/2,d/2,h,seg));return geos.get(k)};
 function pecaGrupo(p,i){
  const g=new T.Group(),{O,U,V,N}=p.pos;g.matrixAutoUpdate=false;
  g.base=new T.Matrix4().makeBasis(new T.Vector3(...U),new T.Vector3(...V),new T.Vector3(...N));g.o=new T.Vector3(...O);g.p=p;
  const geo=new T.BoxGeometry(p.L,p.C,p.esp),chapa=new T.Mesh(geo,mats[p.mat]);chapa.position.set(p.L/2,p.C/2,p.esp/2);chapa.userData.i=i;g.add(chapa);
  if(!cpu){const l=new T.LineSegments(new T.EdgesGeometry(geo),traco);l.position.copy(chapa.position);g.add(l)}
  if(p.puxador){
   const caixa=(x,y,z,a,b,c)=>{const q=new T.Mesh(new T.BoxGeometry(a,b,c),mats.puxador);q.position.set(x,y,z);g.add(q);return q},s=p.cimaEmL2?-1:1,y0=p.cimaEmL2?0:p.C;
   if(p.puxador==='perfil'){caixa(p.L/2,y0+s*16,1.5,p.L,32,3);caixa(p.L/2,y0+s*33.5,p.esp/2+1.5,p.L,3,p.esp+3);caixa(p.L/2,y0+s*28,p.esp+1.5,p.L,14,3)}
   else{const deita=p.n,F=ALCA.furos,x=deita?p.L/2:ALCA.borda,y=deita?p.C/2:y0-s*(ALCA.borda+F/2),z=p.esp+ALCA.sai;
    for(const k of [-F/2,F/2])caixa(deita?x+k:x,deita?y:y+k,p.esp+ALCA.sai/2,9,9,ALCA.sai);caixa(x,y,z-4,deita?F+24:10,deita?10:F+24,8)}
  }
  // eixo 'x','y' ou 'z' do cilindro, centro em c
  const pino=(d,h,eixo,c,mat)=>{const q=new T.Mesh(cil(d,h),mat);if(eixo==='x')q.rotation.z=Math.PI/2;if(eixo==='z')q.rotation.x=Math.PI/2;q.position.set(...c);g.add(q)};
  for(const [x,w] of p.rasgos){const q=new T.Mesh(new T.BoxGeometry(w,p.C,1),mats.rasgo);q.position.set(x+w/2,p.C/2,0);g.add(q)}
  for(const f of p.furos){
   const e=f.face;
   if(e==='int'||e==='ext'){
    const z=e==='int'?0:p.esp;pino(f.d,1.4,'z',[f.x,f.y,z],f.tipo==='minifix tambor'||f.tipo==='dobradiça 35'?mats.metal:mats.furo);
    if(f.tipo==='parafuso passante'){const q=e==='int'?1:-1;pino(3.6,38,'z',[f.x,f.y,z-q*4],mats.aco);pino(8,2,'z',[f.x,f.y,e==='int'?p.esp:0],mats.aco)}
    if(f.tipo==='minifix pino')pino(6,24,'z',[f.x,f.y,-12],mats.metal);
   }else{
    const C=e[0]==='C',s=e==='L2'||e==='C1'?-1:1;pino(f.d+(f.tipo==='cavilha'?1:0),1.4,C?'x':'y',[f.x,f.y,p.esp/2],mats.furo);
    if(f.tipo==='cavilha')pino(8,30,C?'x':'y',C?[f.x-s*5,f.y,p.esp/2]:[f.x,f.y-s*5,p.esp/2],mats.cavilha);
   }
  }
  return g;
 }
 function pinta(){
  const w=area.clientWidth,h=area.clientHeight;if(!w||!h||!movel)return;
  r.setSize(w,h,false);const k=Math.max(tam*1.28/h,tam*1.22/w)/esc;
  cam.left=-w*k/2;cam.right=w*k/2;cam.top=h*k/2;cam.bottom=-h*k/2;cam.updateProjectionMatrix();
  const dir=new T.Vector3(Math.sin(giro)*Math.cos(alto),Math.sin(alto),Math.cos(giro)*Math.cos(alto));
  cam.position.copy(alvo).addScaledVector(dir,2000);cam.lookAt(alvo);cam.updateMatrixWorld();
  cam.position.addScaledVector(new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),-pan.x*k).addScaledVector(new T.Vector3().setFromMatrixColumn(cam.matrixWorld,1),pan.y*k);
  cam.updateMatrixWorld();r.render(cena,cam);
  const inteiro=ult&&!Object.values(ult.ab||{}).some(Boolean)&&!ult.sep&&!ult.ch&&ult.passo===ult.ets.length,{W,H,P}=movel.cfg,D=P||movel.cfg.D,lado=Math.sin(giro)>=0?W+18:-18,fz=Math.cos(giro)>=0?(P?movel.cfg.D:D)+40:-20;
  [[P?(W-movel.cfg.D)*.3:W/2,-22,fz],[lado,H/2,fz>0&&!(P&&lado<0)?D+15:0],P?[W-movel.cfg.D-60,-22,(movel.cfg.D+P)/2]:[lado,-22,D/2]].forEach((p,i)=>{
   const v=new T.Vector3(...p).project(cam),c=cotas[i];c.hidden=!inteiro;c.style.left=(v.x+1)*w/2+'px';c.style.top=(1-v.y)*h/2+'px';
  });
 }
 let pede=0;const logo=()=>{if(!pede)pede=requestAnimationFrame(()=>{pede=0;pinta()})};
 // Um dedo gira, dois dão zoom e arrastam, toque curto abre a peça.
 const dedos=new Map();let mexeu=0,dist=0,meio=null;
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);if(!dedos.size)mexeu=0;dedos.set(e.pointerId,[e.clientX,e.clientY]);dist=0;if(dedos.size>1)mexeu=99};
 canvas.onpointermove=e=>{
  const a=dedos.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];dedos.set(e.pointerId,[e.clientX,e.clientY]);mexeu+=Math.abs(dx)+Math.abs(dy);
  if(dedos.size===1){if(e.shiftKey||e.buttons===2){pan.x+=dx;pan.y+=dy}else{giro-=dx*.009;alto=Math.max(-1.35,Math.min(1.5,alto+dy*.009))}}
  else{const [p,q]=[...dedos.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]),c=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(dist){zoom(d/dist);pan.x+=c[0]-meio[0];pan.y+=c[1]-meio[1]}dist=d;meio=c}
  logo();
 };
 canvas.onpointerup=canvas.onpointercancel=e=>{
  dedos.delete(e.pointerId);dist=0;if(e.type!=='pointerup'||mexeu>8||dedos.size)return;
  const b=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);
  const alvo=ray.intersectObjects(grupos.filter(g=>g.visible),true).find(x=>x.object.userData.i!==undefined);if(alvo)toque(alvo.object.userData.i);
 };
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0012));logo()},{passive:false});
 const zoom=k=>{const n=Math.max(.35,Math.min(9,esc*k));pan.multiplyScalar(n/esc);esc=n};
 for(let i=0;i<3;i++){const c=document.createElement('span');c.className='cota';area.append(c);cotas.push(c)}
 return {
  zoom(k){zoom(k);logo()},
  raio(v){raioX=v;for(const k of ['caixa','frente','fundo'])Object.assign(mats[k],{transparent:v,opacity:v?.22:1,depthWrite:!v,needsUpdate:true});logo()},
  mostra(m,enquadra){
   for(const g of grupos){cena.remove(g);g.traverse(o=>{if(o.geometry&&![...geos.values()].includes(o.geometry))o.geometry.dispose()})}
   movel=m;grupos=m.pecas.map(pecaGrupo);grupos.forEach(g=>cena.add(g));
   const {W,H,D,P}=m.cfg;[W,H,P||D].forEach((v,i)=>cotas[i].textContent=nome(v/10)+' cm');
   if(enquadra||(!!P!==canto3d)){canto3d=!!P;giro=P?-.62:.55;alto=.38;esc=1;pan.set(0,0)}
  },
  desenha(ets,passo,sep,ch,ab={}){
   if(!movel)return;ult={ets,passo,sep,ch,ab};const {W,H,P}=movel.cfg,D=P||movel.cfg.D,gav=movel.cfg.gavetas,E=Math.max(W,H)*.42;
   for(const g of grupos){
    const i=ets.findIndex(e=>e.pecas.includes(g.p));g.visible=i<passo;
    const d=g.o.clone().addScaledVector(new T.Vector3(...g.p.abre),sep*E);
    if(ch&&i===passo-1)d.addScaledVector(new T.Vector3(...g.p.chega),ch*380);
    const a=ab[gav?`Frente gaveta ${g.p.n}`:g.p.funcao]||0;if(a&&gav)d.z+=a*(D-60);
    g.matrix.copy(g.base).setPosition(d);
    if(a&&!gav)g.matrix.multiply(new T.Matrix4().makeTranslation(g.p.L,0,g.p.esp)).multiply(new T.Matrix4().makeRotationY(a*Math.PI/2)).multiply(new T.Matrix4().makeTranslation(-g.p.L,0,-g.p.esp));g.matrixWorldNeedsUpdate=true;
   }
   alvo.set(W/2,H/2+sep*E*-.12,D/2+sep*E*.3);tam=Math.hypot(W,H*.75,D)*(1+sep*.42);logo();
  }
 };
}
