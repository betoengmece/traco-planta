// Tela "Cozinha completa": a cozinha da Casa Adalberto inteira, balcões + aéreos + moldura, peça por peça.
import {cozinha,totais,material,num,PADRAO,CAMPOS} from './conjunto-modelo.mjs?v=2';
import {arquivo} from './marcenaria-modulo.mjs?v=m3';
import {cpuView} from './cpu-view.mjs';

const CHAVE='traco-conjunto-v1',menu=document.querySelector('.project-links');
const TIPOS={'cavilha':['Cavilha ø8','#b9702c'],'parafuso passante':['Parafuso, furo passante ø3','#7a4bb0'],'parafuso topo':['Furo guia do parafuso ø3','#2f6fb5'],
 'dobradiça 35':['Caneco da dobradiça ø35','#c2323f'],'calço dobradiça':['Calço da dobradiça ø3','#c2323f'],'cantoneira':['Cantoneira ø3','#178071'],'corrediça':['Corrediça ø3','#178071'],'esgoto':['Passagem do esgoto ø100','#7a4a21']};
const BORDA={L1:'topo L1',L2:'topo L2',C1:'topo C1',C2:'topo C2',ext:'face de fora'};
const GRUPO={aereo:'Aéreos',moldura:'Moldura e réguas',balcao:'Balcões, já orçados'};
const CORM={frape:['Frapê',0x8c857f],branco:['Branco',0xf1eee6],madeira:['Amadeirado',0xb8936a]};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const medida=p=>`${num(p.C)} × ${num(p.L)} × ${p.esp}`;
const calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- ordem de montagem
const mod=(...n)=>p=>n.includes(p.mod),porta=p=>/^(Porta|Frente)/.test(p.nome);
const JUNTO=[
 ['Marque o nível','Risque na parede a linha de baixo dos aéreos e confira com o nível nas três paredes. Meça as paredes de novo nessa altura.',()=>false],
 ['Balcões do fundo','Gavetas e cooktop primeiro, depois o canto. Nivele nos pés e una com parafuso, bem alinhados na frente.',mod('Gavetas e cooktop','Canto')],
 ['Balcões da pia e réguas','Pia, porta-pano e as duas réguas do canto. O esgoto passa pelo furo do fundo.',mod('Pia','Porta-pano','Réguas')],
 ['Temperos','Na parede da geladeira, encostado na régua do canto.',mod('Temperos')],
 ['Granito','Só depois dos balcões nivelados e unidos.',()=>false,'granito'],
 ['Aéreo do canto','É o primeiro aéreo: todo o resto se alinha por ele. Prenda na parede pela travessa de fixação.',p=>p.mod==='Aéreo do canto'&&!porta(p)],
 ['Resto do fundo','Aéreo das gavetas e o do depurador, alinhados por cima e pela frente. Una as caixas com parafuso.',p=>['Aéreo das gavetas','Aéreo do depurador'].includes(p.mod)&&!porta(p)],
 ['Aéreos da pia','Comece pelo que fica junto do canto e una os dois antes de apertar na parede.',p=>p.mod.startsWith('Aéreo da pia')&&!porta(p)],
 ['Coluna do micro-ondas','Monte no chão a caixa, as duas laterais da moldura, o piso e a travessa do nicho. Suba inteira, em duas pessoas.',p=>['Coluna do micro-ondas','Moldura da coluna'].includes(p.mod)&&!porta(p)],
 ['Aéreo da ponta','Encosta na coluna. Os 3 cm até a parede fecham com a régua.',p=>p.mod==='Aéreo da ponta'&&!porta(p)],
 ['Aéreo da geladeira','Mais fundo que os outros, para alcançar melhor.',p=>p.mod==='Aéreo da geladeira'&&!porta(p)],
 ['Réguas dos aéreos','As duas do canto formam um L. Prenda por trás, no batente e nos apoios.',mod('Réguas dos aéreos')],
 ['Moldura','Chapas inteiriças, parafusadas por dentro das caixas. A frente passa 2 cm e fica rente com as portas.',mod('Moldura do fundo','Moldura da pia','Moldura da geladeira')],
 ['Portas','Coloque todas e só então regule, até a folga ficar igual em volta.',p=>p.grupo==='aereo'&&porta(p)],
 ['Eletros','Depurador preso embaixo do armário dele, micro-ondas no nicho e geladeira com folga em volta.',()=>false,'eletros']
].map(([titulo,texto,sel,extra])=>({titulo,texto,sel,extra}));
const ORDEM=[[/^Base$/,'A face com o rasgo fica para cima e o rasgo atrás.'],[/^Lateral (direita|esquerda)$/,'Cavilhas com cola e parafusos 4,0×35 de fora para dentro.',1],[/^Tampo/,'Igual à base, com o rasgo para baixo.'],[/^Travessa de fixação/,'Em pé atrás, encostada no tampo. É ela que segura o armário na parede.'],
 [/^Travessa/,'Presa nas duas laterais.'],[/^Divisória/,'Separa as gavetas do vão das portas.'],[/^Fundo$/,'Entra nos rasgos antes de fechar a última lateral. Deixa o móvel no esquadro.'],[/^Lateral (direita|esquerda)$/,'Fecha a caixa. Confira as duas diagonais antes de apertar tudo.',2],
 [/^(Batente|Apoio)/,'Preso por dentro. Dá encosto para a porta e segura a régua.'],[/^Prateleira/,'Apoia em 4 cantoneiras.'],[/gaveta/,'Monte a caixa com o fundo no rasgo e encaixe nas corrediças.'],[/^(Fechamento|Vista|Régua)/,'Peça fixa, à vista.'],[/^Lateral/,'Parafusada por dentro da caixa.'],[/^Piso/,'Vai entre as duas laterais, com 3 cavilhas e cola de cada lado.'],[/^Chapa/,'Parafusada por dentro da caixa, rente com as portas.'],[/^(Porta|Frente)/,'Regule até sobrar 3 mm em volta.']];
function passosDe(ps){
 const vi=new Set(),out=[];let lat=0;
 for(const [re,texto,q] of ORDEM){
  let l=ps.filter(p=>!vi.has(p)&&re.test(p.nome));if(q){l=l.slice(0,1)}if(!l.length)continue;
  const junta=/gaveta/.source===re.source?[l]:l.map(p=>[p]);
  for(const g of junta){g.forEach(p=>vi.add(p));out.push({titulo:g.length>1?'Gavetas':g[0].nome,texto,sel:p=>g.includes(p)})}
 }
 const r=ps.filter(p=>!vi.has(p));if(r.length)out.push({titulo:'Demais peças',texto:'',sel:p=>r.includes(p)});return out;
}

function setup(){
 const css=document.createElement('style');
 css.textContent=`
 .project-links #cShow{margin:0;background:#205d50;color:#fff;order:-2}
 #cTela{box-sizing:border-box;width:100vw;max-width:none;height:100dvh;max-height:none;margin:0;padding:0;border:0;background:#faf9f6;color:#203e38;font:15px/1.4 "DM Sans",system-ui,sans-serif;overflow:hidden}
 #cTela[open]{display:grid;grid-template:auto minmax(0,1fr)/minmax(0,1fr) 390px}
 #cTela *{box-sizing:border-box}#cTela [hidden]{display:none!important}
 #cTela header{grid-column:1/-1;display:flex;align-items:center;gap:6px;padding:8px 12px;border-bottom:1px solid #ddded6;background:#fff}
 #cTela h2{font:800 19px Manrope,system-ui;margin:0 auto 0 0}#cTela h3{font-size:15px;margin:22px 0 6px}
 #cTela button{font:600 14px/1.2 "DM Sans",system-ui,sans-serif;border:1px solid #cfd6cf;background:#fff;border-radius:8px;min-height:40px;padding:0 12px;color:#203e38}
 #cTela button.on{background:#205d50;border-color:#205d50;color:#fff}#cTela button:disabled{opacity:.4}
 .cv{position:relative;display:flex;flex-direction:column;min-height:0;background:#eeeee8}
 .cc{position:relative;flex:1;min-height:0;overflow:hidden}
 .cc canvas,.cc .cot{position:absolute;inset:0;width:100%;height:100%}.cc canvas{touch-action:none;cursor:grab}.cc .cot{pointer-events:none}
 .cz{position:absolute;right:8px;top:8px;display:grid;gap:6px}.cz button{width:44px;padding:0!important;font-size:19px!important}
 .cf{position:absolute;left:8px;top:8px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 68px)}
 #cTela .cf button{min-height:36px;padding:0 10px;font-size:13px}
 .cp{position:absolute;left:8px;right:8px;bottom:8px;display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#fff;border:1px solid #cfd6cf;border-radius:10px;padding:8px 10px}
 .cp span{flex:1 1 180px;font-size:13px;line-height:1.35}.cp b{display:block;font-size:14px}
 .cb{background:#fff;border-top:1px solid #ddded6;padding:8px 12px}
 .cb .passo{display:flex;align-items:center;gap:8px}.cb .passo>div{flex:1;min-width:0}.cb .passo b{display:block}
 .cb .passo span{display:block;font-size:13px;line-height:1.35;color:#4c625a;min-height:36px}
 .cb .acao{display:flex;align-items:center;gap:8px;font-size:14px;margin-top:4px}.cb input{flex:1;min-width:50px;accent-color:#205d50;height:30px}
 .cs{overflow:auto;padding:4px 16px 28px;background:#faf9f6;overscroll-behavior:contain}
 .cg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cg label{font-size:13px;color:#4c625a;display:block}
 .cg input,.cg select{display:block;width:100%;height:42px;margin-top:3px;border:1px solid #cfd6cf;border-radius:8px;background:#fff;padding:0 10px;font-size:16px;color:#203e38}
 .cg input[aria-invalid=true]{border-color:#b3261e;background:#fdf0ee}
 .cav{background:#fff3d6;border-radius:8px;padding:9px 11px;margin:10px 0 0;font-size:14px}.cav.erro{background:#fbe3e0}
 .cl{list-style:none;margin:0;padding:0}.cl li{border-bottom:1px solid #e2e3dc}
 #cTela .cl li button,.cl li>div{display:flex;width:100%;justify-content:space-between;align-items:center;gap:12px;border:0;background:none;border-radius:0;padding:8px 2px;text-align:left;font-weight:500}
 .cl small{color:#4c625a;font-size:13px;white-space:nowrap;text-align:right}.cs .ok{width:100%;margin-top:8px}
 #cTela .nota{font-size:13px;color:#4c625a;margin:8px 0}
 .cvi{position:absolute;inset:0;overflow:auto;background:#faf9f6;padding:56px 12px 24px}.cvi figure{margin:0 auto 26px;max-width:1100px}.cvi figcaption{font-weight:700;margin-bottom:4px}
 .cvi svg{display:block;width:100%;height:auto}.cvi .rola{overflow-x:auto}
 .cpc{position:absolute;inset:0;z-index:3;background:#faf9f6;overflow:auto;padding:0 14px 30px}
 .cpc .cab{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:10px;background:#faf9f6;padding:9px 0}.cpc .cab b{flex:1;font-size:16px}
 .ccol{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,420px);gap:28px;max-width:1080px;margin:auto}.ccol svg{width:100%;height:auto;max-height:78vh;display:block}
 .cfu{width:100%;border-collapse:collapse;font-size:14px}.cfu th{font-size:12.5px;color:#4c625a;text-align:right;font-weight:600;padding:4px}.cfu th:first-child,.cfu td:first-child{text-align:left}
 .cfu td{padding:8px 4px;border-top:1px solid #e2e3dc;text-align:right;font-variant-numeric:tabular-nums}.cfu tr[data-f]{cursor:pointer}.cfu tr.on td{background:#ffedb8}
 .cfu i{width:11px;height:11px;border-radius:50%;display:inline-block;margin-right:6px}.cfu small{display:block;color:#4c625a;margin-left:17px}
 @media(max-width:800px){
  #cTela[open]{grid-template:auto 60dvh minmax(0,1fr)/minmax(0,1fr)}#cTela header{padding:6px 8px;gap:5px}#cTela h2{font-size:16px}#cTela header button{padding:0 9px}
  .cb{padding:6px 8px}.cf{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-bottom:4px}#cTela .cf button{flex:none}.ccol{display:block}.ccol svg{max-height:62vh}.cvi .rola svg{min-width:640px}
 }`;
 document.head.append(css);
 const btn=document.createElement('button');btn.id='cShow';btn.textContent='Cozinha completa';btn.onclick=()=>abrir();
 const por=()=>{if(!btn.isConnected)menu.prepend(btn)};por();new MutationObserver(por).observe(menu,{childList:true});

 let cfg={...PADRAO};try{cfg={...cfg,...JSON.parse(localStorage.getItem(CHAVE)||'{}')}}catch{}
 let tela,cena,m,ets=JUNTO,passo=JUNTO.length,separa=0,aberto=0,tocando=0,espera=0,anima=0,iso='',sel=null,vistas=false,erro3d='';
 const ver={raio:false,portas:true,moldura:true,aereos:true,balcoes:true,cotas:false};
 const $=s=>tela.querySelector(s);

 async function abrir(){
  if(!tela)monta();tela.showModal();refaz();
  if(!cena)try{cena=criaCena(await import('three'),$('canvas'),$('.cc'),$('.cot'),toque);cena.mostra(m);desenha()}
  catch(e){console.error(e);erro3d='O 3D não abriu neste aparelho. As vistas, peças e medidas continuam funcionando.';refaz()}
  else desenha();
 }
 function monta(){
  tela=document.createElement('dialog');tela.id='cTela';tela.setAttribute('aria-label','Cozinha completa');
  tela.innerHTML=`<header><h2>Cozinha completa</h2><button data-v="3d">3D</button><button data-v="vistas">Vistas</button><button data-x aria-label="Fechar">✕</button></header>
  <section class="cv"><div class="cc"><canvas aria-label="Cozinha em 3D. Arraste para girar, toque numa peça para ver o que é."></canvas><svg class="cot" aria-hidden="true"></svg><div class="cvi" hidden></div>
  <div class="cf"><button data-iso="" hidden>‹ Cozinha toda</button><button data-k="raio">Raio-x</button><button data-k="portas">Portas</button><button data-k="moldura">Moldura</button><button data-k="aereos">Aéreos</button><button data-k="balcoes">Balcões</button><button data-k="cotas">Cotas</button></div>
  <div class="cz"><button data-z="1.3" aria-label="Aproximar">+</button><button data-z=".77" aria-label="Afastar">−</button><button data-centro aria-label="Recentrar">⌂</button></div>
  <div class="cp" hidden></div></div>
  <div class="cb"><div class="passo"><button data-p="-1" aria-label="Passo anterior">‹</button><div aria-live="polite"><b></b><span></span></div><button data-p="1" aria-label="Próximo passo">›</button></div>
  <div class="acao"><button data-play>Montar</button><button data-abre>Abrir</button><span id="cSep">Separar</span><input type="range" min="0" max="100" value="0" aria-labelledby="cSep"></div></div></section>
  <section class="cs"><h3>Medidas para conferir na parede, em cm</h3><div class="cg"></div><div data-out></div></section>`;
  document.body.append(tela);tela.addEventListener('close',para);
  tela.addEventListener('cancel',e=>{const p=$('.cpc');if(p){e.preventDefault();p.remove()}});
  $('.cg').innerHTML=Object.entries(CAMPOS).map(([k,[t,a,b]])=>`<label>${t}<input name="${k}" type="number" inputmode="decimal" min="${a}" max="${b}" value="${cfg[k]}"></label>`).join('')+
   `<label>Espessura da moldura<select name="t"><option value="18">18 mm, uma chapa</option><option value="36">36 mm, com engrosso</option></select></label><label>Cor da moldura<select name="cor">${Object.entries(CORM).map(([k,[n]])=>`<option value="${k}">${n}</option>`).join('')}</select></label>`;
  $('[name=t]').value=cfg.t;$('[name=cor]').value=cfg.cor;
  $('.cg').addEventListener('input',e=>{const k=e.target.name;cfg[k]=k==='cor'?e.target.value:e.target.value===''?NaN:+e.target.value;refaz()});
  $('input[type=range]').oninput=e=>{para();separa=e.target.value/100;if(separa&&passo<ets.length)vai(ets.length);desenha()};
  tela.onclick=e=>{
   const b=e.target.closest('button');if(!b)return;const d=b.dataset;
   if('x' in d)tela.close();
   else if(d.v){vistas=d.v==='vistas';para();botoes();if(vistas)desenhaVistas();else desenha()}
   else if(d.k){ver[d.k]=!ver[d.k];if(d.k==='portas')aberto=0;botoes();vistas?desenhaVistas():desenha()}
   else if(d.z)cena?.zoom(+d.z);
   else if('centro' in d)cena?.centra();
   else if(d.p){para();vai(passo+ +d.p,+d.p>0)}
   else if('play' in d)tocando?para():toca();
   else if('abre' in d){const de=aberto,al=de?0:1;para();ver.portas=true;if(passo<ets.length)vai(ets.length);botoes();corre(900,k=>{aberto=de+(al-de)*k*k*(3-2*k);desenha()});$('[data-abre]').textContent=al?'Fechar':'Abrir'}
   else if('iso' in d)isola(d.iso);
   else if(d.peca)abrePeca(m.pecas[+d.peca]);
   else if('solta' in d){sel=null;chip();desenha()}
   else if('json' in d)baixaJson();else if('csv' in d)baixaCsv();
  };
  new ResizeObserver(()=>desenha()).observe($('.cc'));
 }
 const botoes=()=>{
  tela.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.classList.toggle('on',ver[k]);b.setAttribute('aria-pressed',ver[k]);b.hidden=iso&&!['raio','portas','cotas'].includes(k)||vistas&&k!=='portas'});
  tela.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',(b.dataset.v==='vistas')===vistas));
  $('.cvi').hidden=!vistas;$('.cz').hidden=vistas;$('.cb').hidden=vistas;$('.cf [data-iso]').hidden=!iso||vistas;if(vistas)$('.cp').hidden=true;else chip();
 };
 function refaz(){
  let erro='';for(const [k,[t,a,b]] of Object.entries(CAMPOS)){const ruim=!(cfg[k]>=a&&cfg[k]<=b);$(`[name=${k}]`).setAttribute('aria-invalid',ruim);if(ruim)erro=`${t}: use de ${a} a ${b} cm.`}
  if(erro){if(!m)m=cozinha();painel(erro);return}
  m=cozinha(cfg);try{localStorage.setItem(CHAVE,JSON.stringify(cfg))}catch{}
  sel=null;para();if(iso&&!m.mods.some(x=>x.chave===iso))iso='';ets=iso?passosDe(daIso()):JUNTO;passo=ets.length;
  painel();botoes();cena?.mostra(m);vai(passo);if(vistas)desenhaVistas();
 }
 const daIso=()=>m.pecas.filter(p=>p.mod===iso);
 function isola(n){para();iso=n;sel=null;separa=0;aberto=0;$('input[type=range]').value=0;ets=iso?passosDe(daIso()):JUNTO;passo=ets.length;if(vistas)vistas=false;painel();botoes();cena?.centra(iso);vai(passo);$('.cs').scrollTop=0}
 function painel(erro){
  const li=ps=>`<ul class="cl">${ps.map(p=>`<li><button data-peca="${m.pecas.indexOf(p)}"><span>${esc(p.nome)}</span><small>${medida(p)}</small></button></li>`).join('')}</ul>`;
  const av=erro?[`<p class="cav erro" role="alert">${esc(erro)} O desenho continua com a última medida válida.</p>`]:m.avisos.map(a=>`<p class="cav">${esc(a)}</p>`);if(erro3d)av.unshift(`<p class="cav">${erro3d}</p>`);
  if(iso){
   const x=m.mods.find(x=>x.chave===iso),ps=daIso();
   $('[data-out]').innerHTML=av.join('')+`<h3>${esc(x.nome)}</h3><p class="nota">${x.med.map(num).join(' × ')} cm, largura × altura × profundidade. ${x.grupo==='balcao'?'Já está no orçamento 24891055, com a furação da central.':x.grupo==='aereo'?'Portas à parte: somam 2 cm na profundidade.':'Peças soltas, sem furo de fábrica. Parafuse por dentro das caixas.'}</p><h3>Peças · ${ps.length}</h3><p class="nota">Em mm. Toque para ver o desenho e os furos.</p>${li(ps)}<button class="ok" data-iso="">Voltar para a cozinha toda</button>`;return;
  }
  const t=totais(m,['aereo','moldura']),f=v=>num(v),lista=o=>`<ul class="cl">${o.map(([a,b])=>`<li><div><span>${esc(a)}</span><b>${b}</b></div></li>`).join('')}</ul>`;
  $('[data-out]').innerHTML=av.join('')+
  Object.entries(GRUPO).map(([g,n])=>`<h3>${n}</h3>${g==='aereo'?'<p class="nota">Toque num móvel para ver só ele, com peças, furos e montagem.</p>':''}<ul class="cl">${m.mods.filter(x=>x.grupo===g).map(x=>`<li><button data-iso="${esc(x.chave)}"><span>${esc(x.nome)}</span><small>${x.grupo==='moldura'?m.pecas.filter(p=>p.mod===x.chave).length+' peças':x.med.map(f).join(' × ')}</small></button></li>`).join('')}</ul>`).join('')+
  `<h3>Material dos aéreos e da moldura</h3>${lista(Object.entries(t.mat).map(([k,v])=>[k,`${f(v.area)} m² · ≈ ${String(v.n).replace('.',',')} chapa${v.n>1?'s':''}`]))}<p class="nota">Chapas estimadas por um encaixe simples. Quem define é o plano de corte da central.</p>
  ${lista(Object.entries(t.fer).map(([k,n])=>k.startsWith('Puxador')?['Puxador perfil 18-35',f(n)+' m']:[k,Math.ceil(n)]))}
  <h3>Levar para o Corte Cloud</h3><button class="on ok" data-json>Baixar aéreos e moldura com os furos</button><button class="ok" data-csv>Baixar lista de peças (planilha)</button>
  <p class="nota">No computador: Novo serviço, Serviço completo, Importar peças, Carregar arquivo Cortecloud. Ligue cada material à chapa e à fita da central. As ferragens não vão no arquivo. Confira os furos no botão do olho antes de autorizar.</p>`;
 }
 const salva=(nome,txt,tipo)=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([txt],{type:tipo}));a.href=u;a.download=nome;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9e3)};
 function baixaJson(){
  const parts=m.mods.filter(x=>x.grupo!=='balcao').flatMap(x=>arquivo({nome:x.nome,pecas:m.pecas.filter(p=>p.mod===x.chave).map(p=>{const k=material(p,m.cfg).replace(/ \d+ mm/,'').toLowerCase();return {...p,funcao:p.nome,mat:k,furos:p.manual?[]:p.furos,rasgos:p.rasgos}})}).parts);
  salva('cozinha-adalberto-aereos.json',JSON.stringify({parts},null,1),'application/json');
 }
 function baixaCsv(){
  const l=[['Grupo','Móvel','Peça','C (mm)','L (mm)','Espessura','Material','Fita','Furos'],...m.pecas.map(p=>[GRUPO[p.grupo],p.mod,p.nome,num(p.C),num(p.L),p.esp,material(p,m.cfg),p.fita,p.furos.length])];
  salva('cozinha-adalberto-pecas.csv','\ufeff'+l.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(';')).join('\r\n'),'text/csv');
 }

 // ---------- passo a passo
 function corre(dur,quadro,fim){cancelAnimationFrame(anima);if(calmo()){quadro(1);fim&&(espera=setTimeout(fim,1400));return}const t0=performance.now();(function q(t){const k=Math.min(1,Math.max(0,(t-t0)/dur));quadro(k);if(k<1)anima=requestAnimationFrame(q);else fim?.()})(t0)}
 function vai(n,mov,fim){
  passo=Math.max(1,Math.min(ets.length,n));const e=ets[passo-1],todo=passo===ets.length&&!mov,x=m.mods.find(x=>x.chave===iso);
  $('.passo b').textContent=todo?(iso?x.nome:'Balcões, aéreos e moldura'):`${passo} de ${ets.length} · ${e.titulo}`;
  $('.passo span').textContent=todo?(iso?'Montar mostra peça por peça. Separar afasta as peças.':'Toque numa peça para saber o que é. Separar mostra a moldura e as portas saindo.'):e.texto;
  $('[data-p="-1"]').disabled=passo<=1;$('[data-p="1"]').disabled=passo>=ets.length;
  if(!mov){desenha();return}corre(900,k=>desenha((1-k)**3),fim);
 }
 function toca(){if(!cena)return;separa=0;aberto=0;$('[data-abre]').textContent='Abrir';$('input[type=range]').value=0;tocando=1;$('[data-play]').textContent='Pausar';const segue=n=>{if(tocando)vai(n,true,()=>{espera=setTimeout(()=>n<ets.length?segue(n+1):para(),iso?1100:1900)})};segue(passo>=ets.length?1:passo+1)}
 function para(){tocando=0;clearTimeout(espera);cancelAnimationFrame(anima);if(!tela)return;$('[data-play]').textContent='Montar';if(aberto){aberto=0;$('[data-abre]').textContent='Abrir'}if(cena&&m&&!vistas)desenha()}
 function desenha(ch=0){if(vistas||!m)return;cena?.desenha({ets,passo,separa,ch,aberto,iso,sel,ver})}
 function toque(p){sel=sel===p?null:p;chip();desenha()}
 function chip(){
  const c=$('.cp');c.hidden=!sel;if(!sel)return;
  c.innerHTML=`<span><b>${esc(sel.nome)}</b>${esc(sel.mod)} · ${medida(sel)} mm · ${material(sel,m.cfg).replace(/ \d+ mm/,'')}</span><button class="on" data-peca="${m.pecas.indexOf(sel)}">Ver desenho</button>${iso?'':`<button data-iso="${esc(sel.mod)}">Só este móvel</button>`}<button data-solta aria-label="Soltar a peça">✕</button>`;
 }

 // ---------- desenho da peça
 function abrePeca(p){
  para();$('.cpc')?.remove();const d=document.createElement('section');d.className='cpc';
  const fs=p.furos.map((f,k)=>({...f,k})),ordem=Object.keys(TIPOS);fs.sort((a,b)=>ordem.indexOf(a.tipo)-ordem.indexOf(b.tipo)||a.x-b.x||a.y-b.y);
  const S=Math.max(p.L,p.C*.62,260),u=S/330,mx=(S-p.L)/2+34*u,my=26*u,VW=p.L+2*mx,VH=p.C+2*my;
  const B={C1:[-3*u,0,3*u,p.C],C2:[p.L,0,3*u,p.C],L2:[0,-3*u,p.L,3*u],L1:[0,p.C,p.L,3*u]};
  const txt=(x,y,t,r='')=>`<text x="${x}" y="${y}" font-size="${12*u}" text-anchor="middle" fill="#4c625a"${r}>${t}</text>`,gira=(x)=>` transform="rotate(-90 ${x} ${p.C/2})"`;
  const irmas=m.pecas.filter(q=>q.mod===p.mod),i=irmas.indexOf(p),onde=p.pos.U[1]||p.pos.V[1]<0?'O desenho está de cabeça para baixo em relação ao móvel montado.':'';
  d.innerHTML=`<div class="cab"><button data-volta>‹ Voltar</button><b>${esc(p.nome)}</b><button data-irma="${i-1}" ${i?'':'disabled'} aria-label="Peça anterior">‹</button><button data-irma="${i+1}" ${i<irmas.length-1?'':'disabled'} aria-label="Próxima peça">›</button></div><div class="ccol"><div>
  <svg viewBox="${-mx} ${-my} ${VW} ${VH}" role="img" aria-label="Desenho da peça com os furos"><rect width="${p.L}" height="${p.C}" fill="#fff" stroke="#87968e" stroke-width="${u}"/>
  ${p.rasgos.map(([x,w])=>`<rect x="${x}" width="${w}" height="${p.C}" fill="#cfd6d0"/>`).join('')}${p.rasgoL?`<rect y="${p.rasgoL[0]}" height="${p.rasgoL[1]}" width="${p.L}" fill="#cfd6d0"/>`:''}
  ${p.fita.split(' ').filter(Boolean).map(b=>{const [x,y,w,h]=B[b];return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e08a1e"/>`}).join('')}
  ${txt(p.L/2,-9*u,`L2 · ${num(p.L)}`)}${txt(p.L/2,p.C+17*u,'L1')}${txt(-10*u,p.C/2,`C1 · ${num(p.C)}`,gira(-10*u))}${txt(p.L+17*u,p.C/2,'C2',gira(p.L+17*u))}<g data-guia></g>
  ${fs.map(f=>{const c=TIPOS[f.tipo][1],fora=f.face==='ext';if(f.face in B){const v=f.face[0]==='L',s=f.face==='L2'||f.face==='C1';return `<rect x="${v?f.x-4:s?f.x:f.x-f.prof}" y="${v?(s?0:p.C-f.prof):f.y-4}" width="${v?8:f.prof}" height="${v?f.prof:8}" fill="${c}" fill-opacity=".45"/>`}
   return `<circle cx="${f.x}" cy="${f.y}" r="${Math.max(f.d/2,2.6*u)}" fill="${c}" fill-opacity="${fora?0:f.d>40?.25:.85}" stroke="${c}" stroke-width="${1.3*u}"${fora?` stroke-dasharray="${2*u}"`:''}/>`}).join('')}</svg></div><div>
  <p class="nota">${esc(p.mod)} · ${medida(p)} mm · ${material(p,m.cfg)}. Visto pela face de dentro. Fita, em laranja: ${p.fita?p.fita.split(' ').join(', '):'nenhuma'}.${p.livre?' O lado do puxador fica sem fita.':''}${p.rasgos.length?` Rasgo de ${num(p.rasgos[0][1])} mm a ${num(p.rasgos[0][0])} de C1, com 7,5 de fundo.`:''} ${onde}</p>
  ${p.grupo==='balcao'?'<p class="nota">Furos calculados pela regra dos módulos lidos. No pedido, valem os da central.</p>':p.manual?'<p class="cav">Peça pequena: a central pode não furar. Fure na montagem.</p>':''}${p.mod==='Réguas dos aéreos'?'<p class="nota">Peça estreita: confirme a largura mínima de corte e fita da central.</p>':''}
  ${fs.length?`<p class="nota">Toque num furo para ver a medida no desenho.</p><table class="cfu"><thead><tr><th>Furo</th><th>De C1</th><th>De L2</th><th>Fundo</th></tr></thead><tbody>${fs.map(f=>`<tr data-f="${f.k}"><td><i style="background:${TIPOS[f.tipo][1]}"></i>${TIPOS[f.tipo][0]}${BORDA[f.face]?`<small>${BORDA[f.face]}</small>`:''}</td><td>${num(f.x)}</td><td>${num(f.y)}</td><td>${num(f.prof)}</td></tr>`).join('')}</tbody></table>`:`<p>Sem furo de fábrica.${p.mat==='moldura'||p.mod.startsWith('Réguas')?' O parafuso 4,0×30 vem de dentro da caixa, na montagem.':''}</p>`}</div></div>`;
  tela.append(d);d.querySelector('[data-volta]').onclick=()=>d.remove();d.querySelectorAll('[data-irma]').forEach(b=>b.onclick=()=>abrePeca(irmas[+b.dataset.irma]));
  const marca=(k,rola)=>{
   const f=p.furos[k];d.querySelectorAll('tr.on').forEach(e=>e.classList.remove('on'));const tr=d.querySelector(`tr[data-f="${k}"]`);tr.classList.add('on');if(rola)tr.scrollIntoView({block:'nearest'});
   const y=f.y<11*u?f.y+13*u:f.y-5*u,larg=v=>num(v).length*7*u+5*u,ry=Math.max(9*u,f.y/2),rx=f.x+larg(f.y)/2+5*u>p.L?f.x-larg(f.y)/2-4*u:f.x+larg(f.y)/2+4*u;
   const et=(x,y,v)=>`<rect x="${x-larg(v)/2}" y="${y-11*u}" width="${larg(v)}" height="${15*u}" rx="${3*u}" fill="#203e38"/><text x="${x}" y="${y}" font-size="${12*u}" text-anchor="middle" fill="#fff" font-weight="700">${num(v)}</text>`;
   d.querySelector('[data-guia]').innerHTML=`<path d="M0 ${f.y}H${f.x}M${f.x} 0V${f.y}" stroke="#203e38" stroke-width="${1.4*u}"/><circle cx="${f.x}" cy="${f.y}" r="${Math.max(f.d/2,3*u)+4*u}" fill="#ffd54a"/>${f.x?et(Math.max(f.x/2,larg(f.x)/2),y,f.x):''}${f.y>20*u?et(rx,ry+4*u,f.y):''}`;
  };
  d.querySelectorAll('tr[data-f]').forEach(r=>r.onclick=()=>marca(+r.dataset.f));
  const svg=d.querySelector('svg');svg.onclick=e=>{if(!fs.length)return;const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()),n=fs.map(f=>[Math.hypot(f.x-q.x,f.y-q.y),f.k]).sort((a,b)=>a[0]-b[0])[0];if(n[0]<30*u)marca(n[1],true)};
 }

 // ---------- vistas de frente, com cotas
 function desenhaVistas(){
  $('.cvi').innerHTML=[['Parede do fundo','z',1,285,q=>q[2]>0],['Parede da pia, divisa com a lavanderia','x',-1,170,q=>q[0]>0],['Parede da geladeira, lado do apoio','x',1,166,q=>q[0]<0]].map(a=>`<figure><figcaption>${a[0]}</figcaption><div class="rola">${vista(...a)}</div></figure>`).join('')+'<p class="nota">Medidas em cm. Desligue Portas para ver prateleiras e divisões. A altura do teto e a da geladeira são estimadas até você medir.</p>';
 }
 function vista(titulo,prof,sentido,W,sel){
  const {y0,y1,t,yc}=m.med,T=cfg.teto,i=prof==='z'?0:2,ip=prof==='z'?2:0,fundoP=titulo.includes('geladeira');
  const X=v=>sentido>0?v:W-v,Yv=y=>T-y,cor={caixa:'#fbfaf6',fundo:'#f0eee7',frente:'#b7afa6',moldura:{frape:'#a89f95',branco:'#ffffff',madeira:'#cfae86'}[m.cfg.cor]};
  const ret=(b,fill,extra='')=>{const a=X(sentido>0?b[i]:b[i]+b[i+3]);return `<rect x="${a.toFixed(2)}" y="${Yv(b[1]+b[4]).toFixed(2)}" width="${b[i+3].toFixed(2)}" height="${b[4].toFixed(2)}" fill="${fill}" stroke="#5f6668" stroke-width=".35"${extra}/>`};
  const daqui=x=>sel(x.fr||x.frente),dist=b=>fundoP?285-b[0]:b[ip]+b[ip+3];
  const alvo=m.pecas.filter(p=>daqui(p)&&(ver.portas||!porta(p))).map(p=>[dist(p.box),ret(p.box,cor[p.mat])]);
  const pux=ver.portas?m.ferr.filter(f=>f.tipo==='puxador'&&daqui(m.mods.find(x=>x.chave===f.mod))).map(f=>[dist(f.box)+.01,ret(f.box,'#c3c7cb')]):[];
  const el=m.eletros,ex=[];
  if(prof==='z')ex.push([60,ret([107.2,87.5,0,79.6,1.5,46],'#263735')],[49,ret(el.depurador,'#f7f7f5')],[48,ret(el.micro,'#e9ecee')+ret([el.micro[0]+3,el.micro[1]+4,0,36,22,1],'#5a656a')]);
  else if(fundoP)ex.push([80,ret(el.geladeira,'#dfe5e7')]);
  else ex.push([5,`<circle cx="${X(95)}" cy="${Yv(100)}" r="2.2" fill="#1f6fb5"/><circle cx="${X(102)}" cy="${Yv(48)}" r="3" fill="none" stroke="#7a4a21" stroke-width="1"/>`]);
  // perfil dos móveis das outras paredes, em cinza
  const perf=[],risca=(a,b,y,h,so)=>perf.push(`<rect x="${Math.min(X(a),X(b))}" y="${Yv(y+h)}" width="${Math.abs(b-a)}" height="${h}" fill="${so?'none':'url(#cRis)'}" stroke="#8b938f" stroke-width="${so?.6:.35}"${so?' stroke-dasharray="3 2"':''}/>`);
  if(prof==='z'){risca(0,56.8,15,70);risca(0,m.med.Df,y0-t,y1-y0+2*t);risca(228.2,285,15,70);risca(285-m.med.Dc,285,m.med.yg-t,25+2*t,true)}
  else{risca(0,56.8,15,70);risca(0,fundoP?m.med.Df:m.med.Df,y0-t,y1-y0+2*t)}
  const pecas=[...alvo,...pux,...ex].sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('');
  const cota=(a,b,y,txt)=>{const [p,q]=[X(a),X(b)].sort((x,y)=>x-y),w=q-p,s=num(txt??b-a);return `<path d="M${p} ${y-2.5}v5M${q} ${y-2.5}v5M${p} ${y}H${q}" stroke="#205d50" stroke-width=".5" fill="none"/><text x="${(p+q)/2}" y="${y-(w<11?3.4:1.6)}" font-size="${w<11?4.6:5.6}" text-anchor="middle" fill="#203e38">${w<1?'':s}</text>`};
  const mods=(g,lim)=>m.mods.filter(x=>x.grupo===g&&daqui(x)&&x.med[2]>5&&(!lim||lim(x))).map(x=>{const b=m.pecas.filter(p=>p.mod===x.chave&&/^Lateral/.test(p.nome)&&!/gaveta/.test(p.nome)).map(p=>p.box);return [Math.min(...b.map(q=>q[i])),Math.max(...b.map(q=>q[i]+q[i+3]))]}).sort((a,b)=>a[0]-b[0]);
  const fila=(l,y)=>{let p=0,o='';for(const [a,b] of l){if(a-p>.05)o+=cota(p,a,y);o+=cota(a,b,y);p=b}if(W-p>.05)o+=cota(p,W,y);return o};
  const alt=[0,15,85,87.5,y0-t,y0,...(prof==='z'?[yc]:fundoP?[m.med.yg]:[]),y1,y1+t,T],altura=alt.slice(1).map((y,k)=>{const a=alt[k],h=y-a,ym=Yv((a+y)/2);return `<path d="M${W+9} ${Yv(a)}h5M${W+9} ${Yv(y)}h5M${W+11.5} ${Yv(a)}V${Yv(y)}" stroke="#205d50" stroke-width=".5"/>${h>1?`<text x="${W+16}" y="${ym+1.8}" font-size="${h<5?4:5.6}" fill="#203e38">${num(h)}</text>`:''}`}).join('')+
   [y0,y1].map(y=>`<text x="${W+31}" y="${Yv(y)+1.8}" font-size="5" fill="#a4570c">▸ ${num(y)} do chão</text>`).join('');
  return `<svg viewBox="-8 -30 ${W+80} ${T+58}" role="img" aria-label="${titulo}, vista de frente com medidas"><defs><pattern id="cRis" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#e9ebe5"/><path d="M0 0V5" stroke="#c3c9c2" stroke-width="1"/></pattern></defs>
  <rect width="${W}" height="${T}" fill="#fffefb" stroke="#465952" stroke-width="1.2"/>${m.mods.filter(x=>x.grupo==='balcao'&&daqui(x)&&x.med[2]>5).map(x=>{const b=m.pecas.find(p=>p.mod===x.chave&&p.nome==='Base').box,a=b[i],w=b[i+3];return [a+2,a+w-6].map(u=>ret([i===0?u:0,0,i===2?u:0,4,15,4],'#4a5557')).join('')}).join('')}${pecas}${perf.join('')}
  <rect y="${Yv(87.5)}" width="${W===285?285:fundoP?85:169}" ${W===285?'':`x="${sentido>0?0:W-169}"`} height="2.5" fill="#6d7471"/>
  ${fila(mods('aereo'),-14)}<text x="0" y="-23" font-size="6" font-weight="700" fill="#203e38">Aéreos</text>${fila(mods('balcao'),T+11)}<text x="0" y="${T+22}" font-size="6" font-weight="700" fill="#203e38">Balcões · total ${W}</text>${altura}</svg>`;
 }
 if(new URLSearchParams(location.search).has('conjunto'))abrir();
}

// ---------- 3D
function criaCena(T,canvas,area,cot,toque){
 let r,cpu=false;
 try{r=new T.WebGLRenderer({canvas,antialias:true,alpha:true})}catch{const novo=canvas.cloneNode();canvas.replaceWith(novo);canvas=novo;r=cpuView(T,canvas);cpu=true}
 r.setPixelRatio(Math.min(2,devicePixelRatio||1));
 const S=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,-3000,3000),alvo=new T.Vector3(),pan=new T.Vector2();
 S.add(new T.HemisphereLight(0xfffaf2,0xd1dfe5,1.95));const sol=new T.DirectionalLight(0xfff8ef,1.85);sol.position.set(-180,370,270);S.add(sol);
 let giro=.32,alto=.3,esc=1,tam=[340,250],M,ult,foco=null;
 const L=(color,o={})=>new T.MeshLambertMaterial({color,...o}),frape={color:0x8c857f,emissive:0x8c857f};
 const liso={caixa:L(0xf4f1ea),fundo:L(0xe9e5da),frente:L(frape.color,{emissive:frape.emissive}),moldura:L(0x8c857f)},vid=(c,o)=>L(c,cpu?{}:{transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide});
 const raio={caixa:vid(0xe9e2d2,.16),fundo:vid(0xd5dce0,.14),frente:vid(0xa3978a,.3),moldura:vid(0xc58a3c,.42)},marca=L(0x0b6b5b,cpu?{}:{transparent:true,opacity:.8});
 const FC={parafuso:0x6f747a,cavilha:0xd98324,dobradica:0x2f6fb0,trilho:0x2f6fb0,cantoneira:0x7b4fa3,puxador:0xc3c7cb,comprar:0x1d8a57,furo:0x7a4a21,moldura:0xc2323f,uniao:0x1f6fb5,parede:0x222222},fm=Object.fromEntries(Object.entries(FC).map(([k,c])=>[k,L(c)]));
 const cubo=new T.BoxGeometry(),arestas=new T.EdgesGeometry(cubo),traco=new T.LineBasicMaterial({color:0x6d675b,transparent:true,opacity:.55}),cores=new Map();
 const fixo=new T.Group(),din=new T.Group();S.add(fixo,din);let pecas=[],ferr=[];
 const poe=(g,[x,y,z,a,b,c],mat)=>{if(typeof mat==='number'){if(!cores.has(mat))cores.set(mat,L(mat));mat=cores.get(mat)}const o=new T.Mesh(cubo,mat);o.position.set(x+a/2,y+b/2,z+c/2);o.scale.set(a,b,c);g.add(o);return o};
 const amb={};
 function ambiente(){
  fixo.clear();const TT=M.cfg.teto,g=n=>{const k=amb[n]=new T.Group();fixo.add(k);return k},el=M.eletros;
  const ch=g('chao');for(let x=0;x<285;x+=55)for(let z=0;z<200;z+=55)poe(ch,[x,-3,z,Math.min(54.5,285-x),3,Math.min(54.5,200-z)],0xd5cfc4);
  const f=g('fundo');poe(f,[0,0,-5,285,TT,5],0xe1ded6);for(let x=0;x<285;x+=33)for(let y=0;y<TT-6;y+=50)poe(f,[x+.2,y+.2,-.05,Math.min(32.6,284.8-x),Math.min(49.6,TT-6-y),.1],0xf5f4ed);
  poe(g('esq'),[-5,0,0,5,TT,170],0xe9e7df);poe(g('dir'),[285,0,0,5,TT,166],0xe9e7df);
  const pe=g('pes');for(const [x,z,w,d] of [[62,0,125,55],[187,0,96.5,55],[230,63,55,20],[0,62,55,90],[0,152,55,15]])for(const u of [x+3,x+w-7])for(const v of [z+3,z+d-7])poe(pe,[u,0,v,4,15,4],0x354043);
  const gr=g('granito'),st=0x5d6663;for(const b of [[0,85,0,285,2.5,58],[0,85,58,58,2.5,111],[226,85,58,59,2.5,27]])poe(gr,b,st);
  poe(gr,[11,87.5,76.5,34,.25,50],0x9aabb0);poe(gr,[14,87.6,79.5,28,.3,44],0x657a83);for(const b of [[0,99,94,5,2,2],[4,99,94,2,18,2],[4,116,94,18,2,2],[20,111,94,2,6,2]])poe(gr,b,0xaab9bf);
  poe(gr,[119.5,87.5,4,55,1.2,46],0x202626);for(const [x,z] of [[133,16],[161,16],[133,37],[161,37]])poe(gr,[x-6,88.7,z-6,12,1.4,12],0x4a5557);
  const e=g('eletros'),d=el.depurador;poe(e,d,0xf3f3f0);poe(e,[d[0]+30,d[1]+3,d[5],20,2,.3],0x9aa5a8);
  const k=el.micro;poe(e,k,0xeceeee);poe(e,[k[0]+3,k[1]+4,k[2]+k[5],35,22,.4],0x59656a);poe(e,[k[0]+41,k[1]+4,k[2]+k[5],8,22,.4],0xb9c2c4);
  const q=el.geladeira,h=Math.round(q[4]*.67),vg=vid(0xb9c6cb,.38),ini=e.children.length;poe(e,[q[0]+6,0,q[2],q[3]-6,q[4],q[5]],0xaab9bf);poe(e,[q[0],2,q[2],5.9,h-2,q[5]],0xd0d7d9);poe(e,[q[0],h+1,q[2],5.9,q[4]-h-1,q[5]],0xd0d7d9);poe(e,[q[0]-1.2,h-34,q[2]+4,1.2,28,2],0x354043);poe(e,[q[0]-1.2,h+5,q[2]+4,1.2,22,2],0x354043);e.children.slice(ini,ini+3).forEach(o=>o.material=vg);
 }
 const V=a=>new T.Vector3(...a),porta=p=>/^(Porta|Frente)/.test(p.nome);
 // Não abrem junto com a vizinha: no canto, uma porta passa na frente da outra.
 const presa=p=>p.mod==='Aéreo da pia 1'&&p.nome==='Porta esquerda'||p.mod==='Temperos'||p.mod==='Pia'&&p.nome==='Porta esquerda';
 function mostra(m){
  M=m;din.clear();ambiente();liso.moldura.color.set({frape:0x7d766f,branco:0xf1eee6,madeira:0xa8927a}[m.cfg.cor]);liso.moldura.emissive.set({frape:0x7d766f,branco:0,madeira:0x4a3c2c}[m.cfg.cor]);
  pecas=m.pecas.map(p=>{
   const g=new T.Group();g.matrixAutoUpdate=false;const o=poe(g,p.box,liso[p.mat]);o.userData.p=p;if(!cpu){const l=new T.LineSegments(arestas,traco);l.position.copy(o.position);l.scale.copy(o.scale);g.add(l);g.l=l}
   din.add(g);const b=p.box,c=V([b[0]+b[3]/2,b[1]+b[4]/2,b[2]+b[5]/2]);let abre=V(p.fr);
   if(porta(p))abre.multiplyScalar(26);else if(p.mat==='moldura'||p.mod==='Réguas dos aéreos'){abre.multiplyScalar(13);if(p.para)abre.addScaledVector(V(p.para),-13)}else abre.set(0,0,0);
   let eixo=null;if(/^Porta/.test(p.nome)&&p.dob){const iu=p.pos.U.findIndex(Boolean),iw=p.fr.findIndex(Boolean),q=[c.x,c.y,c.z];q[iu]=p.dob<0?b[iu]:b[iu]+b[iu+3];q[iw]=p.fr[iw]>0?b[iw]+b[iw+3]:b[iw];
    // gira para fora: o lado livre vai no sentido da frente
    const livre=[0,0,0];livre[iu]=-p.dob;const s=new T.Vector3(0,1,0).cross(V(livre)).dot(V(p.fr))>0?1:-1;eixo={c:V(q),s}}
   return {p,g,o,c,abre,eixo};
  });
  ferr=m.ferr.map(f=>{
   let o,c;if(f.box){o=new T.Group();poe(o,f.box,fm[f.tipo]);const b=f.box;c=[b[0]+b[3]/2,b[1]+b[4]/2,b[2]+b[5]/2]}
   else{o=new T.Group();const q=new T.Mesh(new T.CylinderGeometry(f.d/2,f.d/2,f.comp,cpu?6:10),fm[f.tipo]);if(f.eixo==='x')q.rotation.z=Math.PI/2;if(f.eixo==='z')q.rotation.x=Math.PI/2;q.position.set(...f.c);o.add(q);c=f.c}
   o.matrixAutoUpdate=false;din.add(o);
   // puxador anda com a porta dele
   let dono=null;if(f.tipo==='puxador')dono=pecas.filter(x=>x.p.mod===f.mod&&porta(x.p)).sort((a,b)=>a.c.distanceTo(V(c))-b.c.distanceTo(V(c))).find(x=>{const iu=x.p.pos.U.findIndex(Boolean);return Math.abs(x.c.getComponent(iu)-c[iu])<1})||null;
   return {f,o,c,dono};
  });
 }
 const I=new T.Matrix4();
 function matriz(x,u){
  const mt=I.clone();if(u.aberto&&!(presa(x.p)&&!u.iso)){
   if(x.eixo)mt.multiply(new T.Matrix4().makeTranslation(x.eixo.c)).multiply(new T.Matrix4().makeRotationY(x.eixo.s*u.aberto*1.5)).multiply(new T.Matrix4().makeTranslation(x.eixo.c.clone().negate()));
   else if(/gaveta|^Frente/.test(x.p.nome)){const n=+(x.p.nome.match(/\d/)?.[0]||1);mt.makeTranslation(V(x.p.fr).multiplyScalar(u.aberto*(x.p.mod==='Temperos'?34:12+9*(x.p.mod.startsWith('Gavetas')?n-1:0))))}
  }
  return mt;
 }
 function desloca(x,u,i){
  const d=x.abre.clone().multiplyScalar(u.separa);
  if(u.iso&&u.separa&&x.p.mat!=='moldura'){const cs=pecas.filter(q=>q.p.mod===u.iso),m0=cs.reduce((a,q)=>a.add(q.c),new T.Vector3()).divideScalar(cs.length),v=x.c.clone().sub(m0),q=V(x.p.fr);d.copy(v).multiplyScalar(.55*u.separa).addScaledVector(q,porta(x.p)?14*u.separa:0)}
  if(u.ch&&i===u.passo-1)d.addScaledVector(V(x.p.fr),70*u.ch).y+=porta(x.p)?0:22*u.ch;
  return d;
 }
 function desenha(u){
  if(!M)return;ult=u;const {ver,iso}=u,toda=!iso,raioX=ver.raio;
  const vis=new Map();
  for(const x of pecas){
   const {p}=x,i=u.ets.findIndex(e=>e.sel(p)),g=x.g;
   let v=i<u.passo&&(toda?(p.grupo==='balcao'?ver.balcoes:p.grupo==='aereo'?ver.aereos:ver.moldura):p.mod===iso);if(porta(p)&&!ver.portas)v=false;if(toda&&!ver.portas&&/^(Frente|Fechamento|Vista)/.test(p.nome))v=false;
   g.visible=v;vis.set(p,v);x.o.material=u.sel===p?marca:(raioX?raio:liso)[p.mat];const mt=matriz(x,u),d=desloca(x,u,i);x.m=new T.Matrix4().makeTranslation(d).multiply(mt);g.matrix.copy(x.m);g.matrixWorldNeedsUpdate=true;
  }
  const mostraF=raioX||iso;
  for(const x of ferr){
   const {f,o}=x;let v,m0=I;
   if(f.tipo==='puxador'){v=x.dono&&vis.get(x.dono.p);if(x.dono)m0=x.dono.m}
   else{const viz=f.grupo==='moldura'?(toda?ver.moldura&&u.passo===u.ets.length:f.mod===iso):toda?(f.grupo==='balcao'?ver.balcoes:ver.aereos)&&u.passo===u.ets.length:f.mod===iso&&u.passo===u.ets.length;v=mostraF&&viz&&!u.separa&&!u.aberto&&(raioX||['dobradica','cantoneira','trilho','comprar'].includes(f.tipo));if(f.tipo==='dobradica'&&!ver.portas)v=false}
   o.visible=!!v;o.matrix.copy(m0);o.matrixWorldNeedsUpdate=true;
  }
  const at=k=>{const i=u.ets.findIndex(e=>e.extra===k);return i<0||i<u.passo};
  amb.granito.visible=toda&&ver.balcoes&&!raioX&&at('granito');amb.eletros.visible=toda&&!raioX&&at('eletros');amb.pes.visible=toda&&ver.balcoes&&u.passo>1;
  amb.eletros.children.forEach(o=>o.visible=true);
  for(const k of ['chao','fundo'])amb[k].visible=toda;amb.fundo.visible=toda&&Math.cos(giro)>-.05;amb.esq.visible=toda&&Math.sin(giro)>-.03;amb.dir.visible=toda&&Math.sin(giro)<.03;
  if(foco!==iso){foco=iso;centra(iso)}
  logo();
 }
 function centra(iso){
  esc=1;pan.set(0,0);
  if(!iso){giro=.2;alto=.27;alvo.set(142,122,60);tam=[345,285]}
  else{const x=M.mods.find(x=>x.chave===iso),ps=pecas.filter(q=>q.p.mod===iso),bb=new T.Box3();for(const q of ps){const b=q.p.box;bb.expandByPoint(V([b[0],b[1],b[2]]));bb.expandByPoint(V([b[0]+b[3],b[1]+b[4],b[2]+b[5]]))}
   bb.getCenter(alvo);const s=bb.getSize(new T.Vector3()),d=s.length()*1.12;tam=[d,d*.86];giro=(x.frente[0]>0?Math.PI/2:x.frente[0]<0?-Math.PI/2:0)+(x.frente[0]>0?-.5:.5);alto=.32}
 }
 function pinta(){
  const w=area.clientWidth,h=area.clientHeight;if(!w||!h||!M||!ult)return;
  r.setSize(w,h,false);const k=Math.max(tam[1]*(1+.25*ult.separa)/h,tam[0]*(1+.2*ult.separa)/w)/esc;Object.assign(cam,{left:-w*k/2,right:w*k/2,top:h*k/2,bottom:-h*k/2});cam.updateProjectionMatrix();
  cam.position.copy(alvo).addScaledVector(new T.Vector3(Math.sin(giro)*Math.cos(alto),Math.sin(alto),Math.cos(giro)*Math.cos(alto)),900);cam.lookAt(alvo);cam.updateMatrixWorld();
  cam.position.addScaledVector(new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),-pan.x*k).addScaledVector(new T.Vector3().setFromMatrixColumn(cam.matrixWorld,1),pan.y*k);cam.updateMatrixWorld();
  r.render(S,cam);cotas(w,h);
 }
 function cotas(w,h){
  cot.innerHTML='';if(!ult.ver.cotas||ult.separa||ult.passo<ult.ets.length)return;
  const vista=new T.Vector3(Math.sin(giro),0,Math.cos(giro)),pj=p=>{const v=V(p).project(cam);return [(v.x+1)*w/2,(1-v.y)*h/2]},usa=[];let li='',tx='';
  const linha=(a,b,t,cor='#0b6b5b')=>{const p=pj(a),q=pj(b),x=(p[0]+q[0])/2,y=(p[1]+q[1])/2,lw=t.length*6.5+8,r0=[x-lw/2,y-9,x+lw/2,y+9];
   li+=`<path d="M${p}L${q}" stroke="#fff" stroke-width="4" opacity=".7"/><path d="M${p}L${q}" stroke="${cor}" stroke-width="1.6"/>`+[p,q].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="2.4" fill="${cor}"/>`).join('');
   if(usa.some(u=>u[0]<r0[2]&&u[2]>r0[0]&&u[1]<r0[3]&&u[3]>r0[1]))return;usa.push(r0);tx+=`<rect x="${r0[0]}" y="${r0[1]}" width="${lw}" height="18" rx="5" fill="${cor}"/><text x="${x}" y="${y+4.2}">${t}</text>`};
  for(const x of M.mods){
   if(ult.iso?x.chave!==ult.iso:x.grupo==='moldura'||x.med[2]<5||!(x.grupo==='aereo'?ult.ver.aereos:ult.ver.balcoes))continue;
   if(V(x.frente).dot(vista)<.12&&!ult.iso)continue;
   const ps=M.pecas.filter(p=>p.mod===x.chave),mi=[0,1,2].map(i=>Math.min(...ps.map(p=>p.box[i]))),ma=[0,1,2].map(i=>Math.max(...ps.map(p=>p.box[i]+p.box[i+3]))),iu=x.frente[0]?2:0,iw=x.frente[0]?0:2,f=x.frente[iw]>0?ma[iw]+1:mi[iw]-1,y=x.grupo==='aereo'?ma[1]-6:ma[1]-8;
   const a=[0,y,0],b=[0,y,0];a[iu]=mi[iu];b[iu]=mi[iu]+x.med[0];a[iw]=b[iw]=f;linha(a,b,num(x.med[0]));
   if(ult.iso){const c=[...a],d=[...a];c[1]=mi[1];d[1]=ma[1];linha(c,d,num(x.med[1]));const e=[...b],g=[...b];e[iw]=mi[iw];g[iw]=ma[iw];e[1]=g[1]=mi[1];linha(e,g,num(ma[iw]-mi[iw]))}
  }
  if(!ult.iso&&ult.ver.aereos){const m=M.med;linha([106,87.5,59],[106,m.yn,59],num(m.yn-87.5),'#a4570c');linha([147,87.5,50],[147,m.yd,50],num(m.yd-87.5),'#a4570c');linha([60,m.y1+m.t,30],[60,M.cfg.teto,30],num(m.ft),'#a4570c')}
  cot.setAttribute('viewBox',`0 0 ${w} ${h}`);cot.innerHTML=li+`<g fill="#fff" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="650">${tx}</g>`;
 }
 let pede=0;const logo=()=>{if(!pede)pede=requestAnimationFrame(()=>{pede=0;pinta()})};
 const zoom=k=>{const n=Math.max(.5,Math.min(9,esc*k));pan.multiplyScalar(n/esc);esc=n};
 const dedos=new Map();let mexeu=0,dist=0,meio=null,vez=0,onde='';
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);if(!dedos.size)mexeu=0;dedos.set(e.pointerId,[e.clientX,e.clientY]);dist=0;if(dedos.size>1)mexeu=99};
 canvas.onpointermove=e=>{
  const a=dedos.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];dedos.set(e.pointerId,[e.clientX,e.clientY]);mexeu+=Math.abs(dx)+Math.abs(dy);
  if(dedos.size===1){if(e.shiftKey||e.buttons===2){pan.x+=dx;pan.y+=dy}else{giro-=dx*.008;alto=Math.max(-.9,Math.min(1.5,alto+dy*.008))}}
  else{const [p,q]=[...dedos.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]),c=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(dist){zoom(d/dist);pan.x+=c[0]-meio[0];pan.y+=c[1]-meio[1]}dist=d;meio=c}
  if(ult)desenha(ult);
 };
 canvas.onpointerup=canvas.onpointercancel=e=>{
  dedos.delete(e.pointerId);dist=0;if(e.type!=='pointerup'||mexeu>8||dedos.size||!ult)return;
  const b=canvas.getBoundingClientRect(),ray=new T.Raycaster(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;S.updateMatrixWorld();ray.setFromCamera(new T.Vector2(x*2-1,1-y*2),cam);
  const h=ray.intersectObjects(pecas.filter(q=>q.g.visible).map(q=>q.o),false).map(q=>q.object.userData.p).filter((p,i,l)=>l.indexOf(p)===i),k=Math.round(x*14)+'/'+Math.round(y*14);
  vez=k===onde&&ult.ver.raio?vez+1:0;onde=k;if(h.length)toque(h[vez%h.length]);
 };
 canvas.oncontextmenu=e=>e.preventDefault();canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0012));logo()},{passive:false});
 return {mostra,desenha,centra(){centra(ult?.iso||'');ult&&desenha(ult)},zoom(k){zoom(k);logo()}};
}
if(menu)setup();
