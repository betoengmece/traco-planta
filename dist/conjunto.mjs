// Tela "Cozinha completa": a cozinha da Casa Adalberto inteira, balcões + aéreos + moldura, peça por peça.
import {cozinha,totais,material,EXTRAS,paraCentral,num,parafusos,PADRAO,YN,Y0,HOOD,CAMPOS,JUNTO,PONTOS,TOMADAS,PROIBIDO,PROIBIDOF,PROIBIDOG,RODAPE,GRANITO,PEDRA,LUGAR,USA,pes,pesDe} from './conjunto-modelo.mjs?v=58';
import {cpuView} from './cpu-view.mjs';
import {expostos,abas} from './parafusos-vista.mjs?v=4';
import {andar,pedraComCuba} from './andar.mjs?v=1';

const CHAVE='traco-conjunto-v5',OBRA='traco-obra-v1',menu=document.querySelector('.project-links');
const TIPOS={'cavilha':['Cavilha ø8','#b9702c'],'parafuso passante':['Parafuso, furo passante ø3','#7a4bb0'],'parafuso topo':['Furo guia do parafuso ø3','#2f6fb5'],
 'dobradiça 35':['Caneco da dobradiça ø35','#c2323f'],'calço dobradiça':['Calço da dobradiça ø3','#c2323f'],'cantoneira':['Cantoneira ø3','#178071'],'corrediça':['Corrediça ø3','#178071'],'minifix pino':['Pino do minifix ø5','#0f7a8a'],'minifix haste':['Haste do minifix ø8','#0f7a8a'],'minifix tambor':['Tambor do minifix ø15','#0f7a8a'],'esgoto':['Passagem do esgoto','#7a4a21'],'passagem':['Passagem do cabo ø50, serra-copo','#7a4a21']};
const BORDA={L1:'topo L1',L2:'topo L2',C1:'topo C1',C2:'topo C2',ext:'face de fora'};
const GRUPO={aereo:'Aéreos',moldura:'Moldura e réguas',balcao:'Balcões'};
const CORM={frape:['Frapê',0x8c857f],branco:['Branco',0xf1eee6],madeira:['Amadeirado',0xb8936a]};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const medida=p=>`${num(p.C)} × ${num(p.L)} × ${p.esp}`;
const calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- montagem de um móvel, peça por peça (a ordem do conjunto está no modelo)
const porta=p=>/^(Porta|Frente)/.test(p.nome);
const ORDEM=[[/^Base$/,'A face com o rasgo fica para cima e o rasgo atrás.'],[/^Lateral (direita|esquerda)$/,'Cavilhas secas, sem cola, e parafusos 4,0×40 de fora para dentro.',1],[/^Tampo/,'Igual à base, com o rasgo para baixo.'],[/^(Base|Tampo) y$/,'Emenda no canto, de topo com a outra, por minifix. Confira se as faces ficaram no mesmo plano.'],[/^Travessa de fixação/,'Em pé atrás, encostada no tampo. É ela que pousa no sarrafo e segura o armário na parede.'],
 [/^Travessa/,'Presa nas duas laterais.'],[/^Divisória/,'Divide o armário em dois vãos e segura a dobradiça de uma porta. Três parafusos 4,0×40 por baixo da base e dois por cima da travessa.'],[/^Fundo$/,'Entra nos rasgos antes de fechar a última lateral. Deixa o móvel no esquadro.'],[/^Reforço/,'Em pé atrás do fundo, entre a base e o tampo. O da emenda pega as duas metades de cada um.'],[/^Fundo do canto/,'Sem rasgo: preguinhos ou pinos nos dois reforços.'],[/^Fundo do lado/,'Corre no rasgo pela ponta aberta, por dentro dos reforços, até encostar no do canto.'],[/^Lateral (direita|esquerda)$/,'Fecha a caixa. Confira as duas diagonais antes de apertar tudo.',2],
 [/^Prateleira da cuba/,'Deixe-a solta sobre a base antes do granito e do sifão: com o sifão montado ela não vira lá dentro. Depois suba até uns 3 cm abaixo dele e prenda por baixo com cinco cantoneiras, furadas na hora: duas no fundo, uma no montante e duas na lateral. A ponta do canto pousa na ripa. Leva fita em toda a volta, por causa da água.'],[/^Tampa da janela/,'Quatro parafusos 4,0×30: é por ela que se chega ao esgoto.'],[/^Montante central/,'Em pé entre a base e a travessa, no encontro das portas. Segura a frente da pedra.'],[/^Coluna da quina/,'Uma das duas faixas da coluna, de frente, rente com a base. Juntas fazem um L com a quina para dentro, com 5 cm à vista de cada lado. Três parafusos 4,0×40, por dentro do canto, passam pela da pia e entram no topo da do cooktop.'],[/^Montante/,'Em pé entre a base e a travessa. A porta da esquerda gira nele.'],[/^Fechamento do canto/,'Tapa a frente que fica atrás das gavetas. Ninguém vê.'],[/^(Batente|Apoio)/,'Preso por dentro. Dá encosto para a porta e segura a régua.'],[/^Prateleira do nicho/,'Fica 10 cm acima do micro-ondas e a 10 cm da parede, para o ar quente subir por trás. Não encha o espaço de trás. Dois parafusos de cada lado, por fora: os vizinhos escondem.'],[/^Calço do vão/,'Em pé no fundo do vão. Prende o gaveteiro no balcão da pia.'],[/^Ripa de união do piso/,'Embaixo da base, metade para cada balcão. Três parafusos 4,0×30 por baixo, na base da pia, com o móvel na bancada. A do cooktop só pousa nela: nada aparece no piso do armário.'],[/^Ripa do canto/,'Em pé, embaixo do encontro das duas prateleiras, da coluna até a parede, com a fita para baixo. Cada balcão tem a sua. No lugar, três parafusos 4,0×30 juntam as duas numa viga só. Na coluna, no fundo e nas prateleiras, só cantoneiras, por baixo: nada aparece.'],[/^Ripa da prateleira da cuba/,'Em pé, embaixo da ponta dela, da coluna até o fundo. Duas cantoneiras atrás da coluna, uma no fundo e duas na prateleira, todas por baixo. Marque a altura junto com a prateleira.'],[/^Ripa da frente/,'Em pé, embaixo da borda da frente da prateleira, com a fita para baixo. Dois parafusos 4,0×40 por fora de cada lateral. Encoste na prateleira e prenda por trás dela, por baixo, com cantoneiras: nada aparece em cima.'],[/^Ripa da prateleira/,'Em pé, embaixo da emenda das duas prateleiras, com a fita para baixo. Dois parafusos 4,0×40 por fora da lateral e dois 4,0×50 por trás do reforço da emenda. Encoste na prateleira comprida e prenda por trás dela, por baixo, com cantoneiras: nada aparece em cima.'],[/^Prateleira y$/,'Encosta na outra prateleira, no mesmo nível, com minifix, e apoia em cantoneiras. As de trás pegam nos reforços: use ali parafuso de 25 mm, que atravessa o fundo.'],[/^Prateleira/,'Na bancada, com a caixa fechada: dois parafusos 4,0×40 por fora de cada lateral, escareados e rentes. O vizinho ou a parede esconde. Só a do lado da geladeira usa cantoneira na divisória.'],[/^Coluna do canto/,'Uma das duas faixas que fecham a fresta entre as portas, da cor delas, com 4 cm à vista de cada lado. Una as duas em L na bancada: três 4,0×40 por dentro. Encaixe pela frente, entre a base e o tampo, e prenda com 4,0×40 por fora, três em cima e três embaixo: a moldura cobre. No meio, dois 4,0×30 vêm por trás da ripa da prateleira. As faixas chegam sem furo: abra com broca de 2,5 mm.'],[/^Sarrafo/,'Na parede, no nível, antes dos armários. Uma tira na frente da outra: o parafuso de parede atravessa e aperta as duas.'],[/^Régua de cima/,'Rente com a frente, parafusada por dentro da caixa.'],[/gaveta/,'Monte a caixa com o fundo no rasgo e encaixe nas corrediças.'],[/^(Fechamento|Vista|Régua)/,'Peça fixa, à vista.'],[/^Lateral/,'Parafusada por dentro da caixa.'],[/^Piso/,'Vai entre as duas laterais, com 3 cavilhas de cada lado, sem cola, e duas cantoneiras de cada lado por cima, escondidas ao lado do micro-ondas. Também se prende na travessa, por trás.'],[/^Chapa/,'Parafusada por dentro da caixa, rente com as portas.'],[/^(Porta|Frente)/,'Regule até sobrar 3 mm em volta.']];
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
 .project-links #uShow{display:none}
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
 .ck2{position:absolute;left:8px;bottom:8px;display:flex;gap:8px;align-items:center;font-size:13px;font-weight:700;background:#fff3cf;border:1px solid #e0c36a;border-radius:10px;padding:5px 5px 5px 10px}
 .chi{position:absolute;inset:0;z-index:5;background:#16211d80;display:flex;align-items:center;justify-content:center;padding:16px}.chi>div{background:#fff;border-radius:14px;padding:16px;width:min(420px,100%);max-height:100%;overflow:auto;display:grid;gap:8px}.chi h3{margin:0 0 4px;font-size:18px}#cTela .chi button{text-align:left;padding:10px 12px}.chi small{display:block;font-weight:400;font-size:13px;opacity:.85;margin-top:2px}#cTela .chi [data-fecha]{text-align:center}.ras{display:grid;grid-template-columns:1fr 1fr;gap:8px}.chi .ra{position:relative;border:1px solid #cfd6cf;border-radius:8px;padding:10px 12px;color:#203e38;text-decoration:none;font-size:14px}.chi .ra b,.chi .ra img{display:block}.chi .ra img{width:34px;height:34px;margin-bottom:6px}#cTela .ck2 button{min-height:36px;padding:0 10px;font-size:13px}.ck2[hidden]{display:none}
 .cf{position:absolute;left:8px;top:8px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 68px)}
 #cTela .cf button{min-height:36px;padding:0 10px;font-size:13px}
 .cp{position:absolute;left:8px;right:8px;bottom:8px;display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#fff;border:1px solid #cfd6cf;border-radius:10px;padding:8px 10px}
 .cp span{flex:1 1 180px;font-size:13px;line-height:1.35}.cp b{display:block;font-size:14px}
 .cb{background:#fff;border-top:1px solid #ddded6;padding:8px 12px}
 .cb .passo{display:flex;align-items:center;gap:8px}.cb .passo>div{flex:1;min-width:0}.cb .passo b{display:block}
 .cb .passo span{display:block;font-size:13px;line-height:1.35;color:#4c625a;min-height:36px}
 .cb .passo i{display:block;font:600 13px/1.35 "DM Sans",system-ui,sans-serif}.cb .acao{display:flex;align-items:center;gap:8px;font-size:14px;margin-top:4px}.cb input{flex:1;min-width:50px;accent-color:#205d50;height:30px}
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
 #cTela h2{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 #cTela.obra[open]{grid-template:auto minmax(0,1fr)/minmax(0,1fr)}#cTela.obra .cs{display:none}
 .cob{position:absolute;inset:0;overflow:auto;overscroll-behavior:contain;background:#faf9f6;padding:4px 16px 48px}.cob>*{max-width:860px;margin-inline:auto}
 .cob details{border-bottom:1px solid #ddded6}.cob summary{display:flex;align-items:baseline;gap:10px;padding:15px 0;cursor:pointer;list-style:none}.cob summary::-webkit-details-marker{display:none}
 .cob summary b{flex:1;font-size:17px}.cob summary::before{content:"›";font-size:20px;line-height:1;color:#205d50;transition:transform .15s}.cob details[open]>summary::before{transform:rotate(90deg)}
 .cob summary small{color:#4c625a;font-size:14px}.cob details>:last-child{margin-bottom:20px}.cob details details{border:0}.cob details details summary b{font-size:15px}
 .cob p{margin:0 0 10px;max-width:68ch}.cob h3{margin:20px 0 4px}.cob li span small{display:block;white-space:normal;text-align:left;font-weight:400;line-height:1.35}.cob li b{white-space:nowrap}
 .cob .ck label{display:flex;gap:12px;padding:10px 2px;border-bottom:1px solid #e2e3dc;cursor:pointer}.cob .ck input{flex:none;width:24px;height:24px;margin:0;accent-color:#205d50}.cob .ck small{display:block;color:#4c625a;font-size:14px}
 .cob .ck input:checked+span{opacity:.55}.cob .me{border:0;margin:0 0 14px;padding:0;min-width:0}.cob .me legend{font-weight:700;padding:0;margin-bottom:2px}.cob .me div{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
 .cob .me label{font-size:13px;color:#4c625a}.cob .me input{display:block;width:100%;height:42px;margin-top:2px;border:1px solid #cfd6cf;border-radius:8px;background:#fff;padding:0 10px;font-size:16px;color:#203e38}
 .cob .me output{display:block;font-size:14px;margin-top:5px;min-height:20px}.cob .me output.ruim{color:#a3221a;font-weight:600}
 .cob .rola{overflow-x:auto;margin:6px 0 4px}.cob figure{margin:0 0 18px}.cob figcaption{font-weight:700}.cob svg{display:block;width:100%;height:auto}
 .cob table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.cob th{font-size:13px;color:#4c625a;font-weight:600;text-align:right;padding:4px 0 4px 8px}.cob td{text-align:right;border-top:1px solid #e2e3dc;padding:8px 0 8px 8px}.cob th:first-child,.cob td:first-child{text-align:left;padding-left:0}
 .cpc{position:absolute;inset:0;z-index:3;background:#faf9f6;overflow:auto;padding:0 14px 30px}
 .cpc .cab{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:10px;background:#faf9f6;padding:9px 0}.cpc .cab b{flex:1;font-size:16px}
 .ccol{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,420px);gap:28px;max-width:1080px;margin:auto}.ccol svg{width:100%;height:auto;max-height:78vh;display:block}
 .cfu{width:100%;border-collapse:collapse;font-size:14px}.cfu th{font-size:12.5px;color:#4c625a;text-align:right;font-weight:600;padding:4px}.cfu th:first-child,.cfu td:first-child{text-align:left}
 .cfu td{padding:8px 4px;border-top:1px solid #e2e3dc;text-align:right;font-variant-numeric:tabular-nums}.cfu tr[data-f]{cursor:pointer}.cfu tr.on td{background:#ffedb8}
 .cfu i{width:11px;height:11px;border-radius:50%;display:inline-block;margin-right:6px}.cfu small{display:block;color:#4c625a;margin-left:17px}
 @media(max-width:800px){
  #cTela[open]{grid-template:auto 60dvh minmax(0,1fr)/minmax(0,1fr)}#cTela header{flex-wrap:wrap;padding:6px 8px;gap:5px}#cTela h2{font-size:16px}#cTela header button{padding:0 9px}
  .cb{padding:6px 8px}.cf{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-bottom:4px}#cTela .cf button{flex:none}.ccol{display:block}.ccol svg{max-height:62vh}.cvi .rola svg{min-width:640px}
 }`;
 document.head.append(css);
 const btn=document.createElement('button');btn.id='cShow';btn.textContent='Cozinha completa';btn.onclick=()=>abrir();
 const por=()=>{if(!btn.isConnected)menu.prepend(btn)};por();new MutationObserver(por).observe(menu,{childList:true});

 const le=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},grava=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
 // O modelo em que estamos trabalhando. O app abre sempre nele; os anteriores ficam no botão Histórico.
 const ATUAL={...PADRAO,cook:'esq',bal:'L',y0:Y0.esq,yn:YN.esq},V4={...PADRAO,...le('traco-conjunto-v4',{})},dele=le(CHAVE)?{}:Object.fromEntries(['H','t','cor','teto','gel'].filter(k=>V4[k]!==PADRAO[k]).map(k=>[k,V4[k]]));
 const VELHOS={reto:{nome:'Canto de baixo só pela porta da pia',nota:'Orçamento 24905139, de 27/12/2026. A cuba tapa o canto. Não autorize.',cfg:{...ATUAL,bal:'reto'}},dir:{nome:'Cooktop à direita',nota:'Orçamento 24904184, de 27/12/2026. Não autorize: a divisória das gavetas está sem parafusos.',cfg:{...PADRAO}}};
 let guardada={...ATUAL,...dele,...le(CHAVE,{})},cfg=guardada,velho='',obra={ok:[],med:{},...le(OBRA,{})};
 let tela,cena,m,ets=JUNTO,passo=JUNTO.length,separa=0,aberto=0,tocando=0,espera=0,anima=0,iso='',sel=null,modo='3d',erro3d='';
 const ver={raio:false,portas:true,moldura:true,aereos:true,balcoes:true,cotas:false,furos:false,tomadas:true,granito:true,parafusos:true,cantos:true,aparar:false};
 const $=s=>tela.querySelector(s);

 async function abrir(){
  if(!tela)monta();tela.showModal();if(velho)muda('');else refaz();
  if(!cena)try{cena=criaCena(await import('three'),$('canvas'),$('.cc'),$('.cot'),toque);cena.mostra(m);desenha()}
  catch(e){console.error(e);erro3d='O 3D não abriu neste aparelho. As vistas, peças e medidas continuam funcionando.';refaz()}
  else desenha();
 }
 function monta(){
  tela=document.createElement('dialog');tela.id='cTela';tela.setAttribute('aria-label','Cozinha completa');
  tela.innerHTML=`<header><h2>Cozinha completa</h2><button data-v="3d">3D</button><button data-v="vistas">Vistas</button><button data-v="obra">Obra</button><button data-ensaio style="background:#145d50;color:white">Ensaio</button><button data-anda aria-haspopup="dialog" style="background:#a4570c;border-color:#a4570c;color:white">Andar</button><button data-hist aria-haspopup="dialog">Histórico</button><button data-x aria-label="Fechar">✕</button></header>
  <section class="cv"><div class="cc"><canvas aria-label="Cozinha em 3D. Arraste para girar, toque numa peça para ver o que é."></canvas><svg class="cot" aria-hidden="true"></svg><div class="cvi" hidden></div><div class="cob" hidden></div>
  <div class="cf"><button data-iso="" hidden>‹ Cozinha toda</button><button data-k="raio">Raio-x</button><button data-k="portas">Portas</button><button data-k="moldura">Moldura</button><button data-k="aereos">Aéreos</button><button data-k="balcoes">Balcões</button><button data-k="granito">Granito</button><button data-k="cotas">Cotas</button><button data-k="tomadas">Tomadas</button><button data-k="parafusos">Parafusos</button><button data-k="cantos">Cantoneiras</button><button data-k="aparar">Cortar em casa</button><button data-k="furos">Furos e canos</button></div>
  <div class="ck2" role="status" hidden><span></span><button data-modelo="">Voltar ao atual</button></div>
  <div class="cz"><button data-z="1.3" aria-label="Aproximar">+</button><button data-z=".77" aria-label="Afastar">−</button><button data-centro aria-label="Recentrar">⌂</button></div>
  <div class="cp" hidden></div></div>
  <div class="cb"><div class="passo"><button data-p="-1" aria-label="Passo anterior">‹</button><div aria-live="polite"><b></b><span></span><i></i></div><button data-p="1" aria-label="Próximo passo">›</button></div>
  <div class="acao"><button data-play>Montar</button><button data-abre>Abrir</button><span id="cSep">Separar</span><input type="range" min="0" max="100" value="0" aria-labelledby="cSep"></div></div></section>
  <section class="cs"><h3>Medidas para conferir na parede, em cm</h3><div class="cg"></div><div data-out></div></section>`;
  document.body.append(tela);tela.addEventListener('close',para);
  $('.cob').addEventListener('input',e=>{const d=e.target.dataset;
   if(d.med){const v=parseFloat(e.target.value);if(v>0)obra.med[d.med]=v;else delete obra.med[d.med];diz(d.med.slice(0,-1))}
   if(d.ok){obra.ok=obra.ok.filter(k=>k!==d.ok).concat(e.target.checked?d.ok:[]);$('[data-s=antes] summary small').textContent=`${obra.ok.length} de ${ANTES().length}`}
   grava(OBRA,obra)});
  tela.addEventListener('cancel',e=>{const p=$('.cpc')||$('.chi');if(p){e.preventDefault();p.remove()}});
  $('.cg').innerHTML=Object.entries(CAMPOS).map(([k,[t,a,b]])=>`<label>${t}<input name="${k}" type="number" inputmode="decimal" min="${a}" max="${b}" value="${cfg[k]}"></label>`).join('')+
   `<label>Espessura da moldura<select name="t"><option value="18">18 mm, uma chapa</option><option value="36">36 mm, com engrosso</option></select></label><label>Cor da moldura<select name="cor">${Object.entries(CORM).map(([k,[n]])=>`<option value="${k}">${n}</option>`).join('')}</select></label><label>Canto da pia<select name="canto"><option value="movel">Com armário</option><option value="vazio">Fechado, sem uso</option></select></label>`;
  for(const k of ['t','cor','canto'])$(`[name=${k}]`).value=cfg[k];
  $('.cg').addEventListener('input',e=>{const k=e.target.name;cfg[k]=k==='cor'||k==='canto'?e.target.value:e.target.value===''?NaN:+e.target.value;refaz()});
  $('input[type=range]').oninput=e=>{para();separa=e.target.value/100;if(separa&&passo<ets.length)vai(ets.length);desenha()};
  tela.onclick=e=>{
   const b=e.target.closest('button');if(!b)return;const d=b.dataset;
   if('x' in d)tela.close();
   else if(d.v){modo=d.v;para();botoes();modo==='vistas'?desenhaVistas():modo==='obra'?desenhaObra():desenha()}
   else if('ensaio' in d)window.open('./ensaio.html?'+new URLSearchParams(m.cfg),'_blank','noopener');
   else if('hist' in d)historico();
   else if('anda' in d)escolheAndar();
   else if('dentro' in d){$('.chi')?.remove();entra(true)}
   else if('modelo' in d){$('.chi')?.remove();muda(d.modelo)}
   else if('propostas' in d){tela.close();document.querySelector('#uShow')?.click()}
   else if('fecha' in d)$('.chi').remove();
   else if(d.k){ver[d.k]=!ver[d.k];if(d.k==='portas')aberto=0;if(d.k==='aparar'){para();sel=null;separa=0;$('input[type=range]').value=0;if(ver.aparar){cena?.viraCorte();vai(ets.length)}painel();$('.cs').scrollTop=ver.aparar?$('[data-out]').offsetTop-$('.cs').offsetTop-12:0}botoes();modo==='vistas'?desenhaVistas():desenha()}
   else if(d.z)cena?.zoom(+d.z);
   else if('centro' in d)cena?.centra();
   else if(d.p){para();vai(passo+ +d.p,+d.p>0)}
   else if('play' in d)tocando?para():toca();
   else if('abre' in d){const de=aberto,al=de?0:1;para();ver.portas=true;if(passo<ets.length)vai(ets.length);botoes();corre(900,k=>{aberto=de+(al-de)*k*k*(3-2*k);desenha()});$('[data-abre]').textContent=al?'Fechar':'Abrir'}
   else if('iso' in d)isola(d.iso);
   else if(d.peca)abrePeca(m.pecas[+d.peca]);
   else if('solta' in d){sel=null;chip();desenha()}
   else if('json' in d)baixaJson(d.json);else if('csv' in d)baixaCsv();
  };
  new ResizeObserver(()=>desenha()).observe($('.cc'));
 }
 // Troca entre o modelo atual e um do histórico. O que ele mexer num modelo antigo não é gravado.
 function muda(k){velho=k;cfg=k?{...VELHOS[k].cfg}:guardada;for(const n of [...Object.keys(CAMPOS),'t','cor','canto'])$(`[name=${n}]`).value=cfg[n];separa=0;aberto=0;$('input[type=range]').value=0;sel=null;iso='';refaz();if(modo==='obra')desenhaObra()}
 function historico(){
  $('.chi')?.remove();const h=document.createElement('div');h.className='chi';h.setAttribute('role','dialog');h.setAttribute('aria-label','Histórico');
  h.innerHTML=`<div><h3>Histórico</h3><button data-modelo="" class="${velho?'':'on'}"><b>Modelo atual</b><small>Cooktop à esquerda, canto de baixo aberto pelos dois lados</small></button>${Object.entries(VELHOS).map(([k,v])=>`<button data-modelo="${k}" class="${velho===k?'on':''}"><b>${v.nome}</b><small>${v.nota}</small></button>`).join('')}<button data-propostas><b>As 12 propostas de cozinha</b><small>Do começo, com móveis prontos de loja e as primeiras versões em L e em U.</small></button><button data-fecha>Fechar</button></div>`;
  tela.append(h);h.querySelector('button').focus();
 }
 // Andar pela cozinha: dentro do desenho, ou em tamanho real pela câmera do iPhone (arquivos feitos por ferramentas/marcenaria/ra.mjs).
 function escolheAndar(){
  $('.chi')?.remove();const h=document.createElement('div'),ra=document.createElement('a').relList?.supports?.('ar');h.className='chi';h.setAttribute('role','dialog');h.setAttribute('aria-label','Andar pela cozinha');
  const l=(a,t,n)=>`<a class="ra" rel="ar" href="./assets/cozinha-${a}.usdz?v=1#allowsContentScaling=0"><img alt="" src="./assets/ra.svg"><b>${t}</b><small>${n}</small></a>`;
  h.innerHTML=`<div><h3>Andar pela cozinha</h3><button data-dentro class="on"><b>Andar dentro do desenho</b><small>O celular é a janela: vire para olhar, use a bolinha para andar e toque nas portas para abrir.</small></button>${ra?`<div class="ras">${l('fechada','Ver no meu espaço','Pela câmera, em tamanho real. Você anda de verdade.')}${l('aberta','Com tudo aberto','O mesmo, com portas e gavetas abertas.')}</div><p class="nota">Precisa de uns 3 × 3 m livres. Aponte para o chão até ela aparecer. Um dedo arrasta, dois dedos giram.</p>`:'<p class="nota">No iPhone, pelo Safari, também dá para ver a cozinha em tamanho real pela câmera e andar em volta.</p>'}<button data-fecha>Fechar</button></div>`;
  tela.append(h);h.querySelector('button').focus();
 }
 function entra(toque){
  if(!cena){erro3d&&painel();return}
  para();iso&&isola('');modo='3d';separa=0;sel=null;botoes();vai(ets.length);
  const a=cena.anda(tela,()=>{botoes();desenha()});if(toque&&matchMedia('(pointer:coarse)').matches)a.gira();
 }
 const tapa=m=>{const l=expostos(m,PEDRA),f=l.filter(e=>/^(frente|moldura)$/.test(e.dono?.mat)).length;return `${l.length-f} brancos e ${f} frapê`};
const botoes=()=>{
  tela.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.classList.toggle('on',ver[k]);b.setAttribute('aria-pressed',ver[k]);b.hidden=modo==='vistas'?!['portas','granito','tomadas','furos'].includes(k):k==='furos'||k==='aparar'&&!paraCortar(m).length||!!iso&&!['raio','portas','cotas','parafusos','cantos'].includes(k)});
  tela.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===modo));tela.classList.toggle('obra',modo==='obra');const fora=modo!=='3d';
  $('.cvi').hidden=modo!=='vistas';$('.cob').hidden=modo!=='obra';$('.cf').hidden=modo==='obra';$('.cz').hidden=$('.cb').hidden=fora;$('.ck2').hidden=!velho;$('.ck2 span').textContent=velho?`Modelo antigo: ${VELHOS[velho].nome.toLowerCase()}`:'';$('.cf [data-iso]').hidden=!iso||fora;if(fora)$('.cp').hidden=true;else chip();
 };
 function refaz(){
  let erro='';for(const [k,[t,a,b]] of Object.entries(CAMPOS)){const ruim=!(cfg[k]>=a&&cfg[k]<=b);$(`[name=${k}]`).setAttribute('aria-invalid',ruim);if(ruim)erro=`${t}: use de ${a} a ${b} cm.`}
  if(erro){if(!m)m=cozinha();painel(erro);return}
  m=cozinha(cfg);if(!velho)grava(CHAVE,guardada=cfg);
  sel=null;para();if(iso&&!m.mods.some(x=>x.chave===iso))iso='';ets=iso?passosDe(daIso()):JUNTO;passo=ets.length;
  painel();botoes();cena?.mostra(m);vai(passo);if(modo==='vistas')desenhaVistas();
 }
 const daIso=()=>m.pecas.filter(p=>p.mod===iso);
 function isola(n){para();iso=n;sel=null;separa=0;aberto=0;$('input[type=range]').value=0;ets=iso?passosDe(daIso()):JUNTO;passo=ets.length;modo='3d';painel();botoes();cena?.centra(iso);vai(passo);$('.cs').scrollTop=0}
 function painel(erro){
  const li=ps=>`<ul class="cl">${ps.map(p=>`<li><button data-peca="${m.pecas.indexOf(p)}"><span>${esc(p.nome)}</span><small>${medida(p)}</small></button></li>`).join('')}</ul>`;
  const av=erro?[`<p class="cav erro" role="alert">${esc(erro)} O desenho continua com a última medida válida.</p>`]:m.avisos.map(a=>`<p class="cav">${esc(a)}</p>`);if(erro3d)av.unshift(`<p class="cav">${erro3d}</p>`);
  if(iso){
   const x=m.mods.find(x=>x.chave===iso),ps=daIso();
   $('[data-out]').innerHTML=av.join('')+`<h3>${esc(x.nome)}</h3><p class="nota">${x.med.map(num).join(' × ')} cm, largura × altura × profundidade. ${x.grupo==='balcao'?'Furação pela regra da central.':x.grupo==='aereo'?'Portas à parte: somam 2 cm na profundidade.':x.chave==='Sarrafos dos aéreos'?'Duas tiras de MDF 6 mm, sem cola, tiradas da sobra da chapa. Vão na parede antes dos armários e ficam escondidas atrás deles. Embuta a cabeça dos parafusos.':'Peças soltas, sem furo de fábrica. Parafuse por dentro das caixas.'}</p><h3>Peças · ${ps.length}</h3><p class="nota">Em mm. Toque para ver o desenho e os furos.</p>${li(ps)}<button class="ok" data-iso="">Voltar para a cozinha toda</button>`;return;
  }
  const t=totais(m,['aereo','moldura']),f=v=>num(v),lista=o=>`<ul class="cl">${o.map(([a,b])=>`<li><div><span>${esc(a)}</span><b>${b}</b></div></li>`).join('')}</ul>`;
  const corta=ver.aparar?paraCortar(m):[];
  $('[data-out]').innerHTML=av.join('')+(corta.length?`<h3>Para cortar em casa · ${corta.length}</h3><p class="nota">Em laranja no 3D. A linha vermelha é o lado do corte, que encosta na parede. Meça a parede antes: a medida final é para parede reta.</p><ul class="cl">${corta.map((p,i)=>`<li><button data-peca="${m.pecas.indexOf(p)}"><span>${i+1}. ${esc(p.nome)}<br><small>${esc(p.mod)}</small></span><small>${p.janela?`janela ${num(p.janela[5])} × ${num(p.janela[4])} cm`:`${num(p.L>p.C?p.L:p.C)} × ${num(p.L>p.C?p.C:p.L)} → ${finalDe(p)}`}</small></button></li>`).join('')}</ul>`:'')+
  Object.entries(GRUPO).map(([g,n])=>`<h3>${n}</h3>${g==='aereo'?'<p class="nota"><b>Fora do preço da central:</b> 12 minifix de haste dupla, que a central não vende, e os parafusos e buchas de parede.</p><p class="nota">Toque num móvel para ver só ele, com peças, furos e montagem.</p>':g==='balcao'?`<p class="nota">${velho?VELHOS[velho].nota+(velho==='dir'?' R$ 7.565,95':' R$ 7.396,91')+', sem frete e embalagem.':'Ainda sem preço com o canto aberto pelos dois lados. O último, 24905139, da Modullar, deu <b>R$ 7.396,91</b> em 27/12/2026 com o canto antigo e sem a prateleira da cuba.'}</p>`:''}<ul class="cl">${m.mods.filter(x=>x.grupo===g).map(x=>`<li><button data-iso="${esc(x.chave)}"><span>${esc(x.nome)}</span><small>${x.grupo==='moldura'?m.pecas.filter(p=>p.mod===x.chave).length+' peças':x.med.map(f).join(' × ')}</small></button></li>`).join('')}</ul>`).join('')+
  `<h3>Material dos aéreos e da moldura</h3>${lista(Object.entries(t.mat).map(([k,v])=>[k,`${f(v.area)} m² · ≈ ${String(v.n).replace('.',',')} chapa${v.n>1?'s':''}`]))}<p class="nota">Já com as peças extras da sobra: ${EXTRAS.map(e=>`${e.q} × ${e.nome.toLowerCase()}, ${e.C} × ${e.L} (${e.uso})`).join('; ')}.</p><p class="nota">Chapas estimadas por um encaixe simples. Quem define é o plano de corte da central.</p>
  ${lista(Object.entries(t.fer).map(([k,n])=>k.startsWith('Puxador')?['Puxador perfil 18-35',f(n)+' m']:[k,Math.ceil(n)]).concat(t.larga?[['Fita de 45 mm, metros',f(t.larga)+' m']]:[]))}
  <p class="nota">O que comprar à parte, os pesos e o gabarito dos furos estão em Obra.</p><h3>Levar para o Corte Cloud</h3><button class="on ok" data-json="tudo">Baixar a cozinha toda com os furos</button><p class="nota">Um arquivo só, com balcões, aéreos, moldura, sarrafos e peças extras: ${paraCentral(m,'tudo').parts.reduce((a,p)=>a+p.quantity,0)} peças. No Corte Cloud, os materiais e as fitas se ligam uma vez só. As peças pequenas dos temperos e os dois fundos maiores vêm sem furo; a janela do esgoto e os furos de serra-copo são feitos na obra.</p><button class="ok" data-json="balcoes">Só os balcões</button><button class="ok" data-json="aereos">Só os aéreos e a moldura</button><button class="ok" data-csv>Baixar lista de peças (planilha)</button>
  <p class="nota">No computador: Novo serviço, Serviço completo, Importar peças, Carregar arquivo Cortecloud. Ligue cada material à chapa e à fita da central. As ferragens não vão no arquivo. Confira os furos no botão do olho antes de autorizar.</p>`;
 }
 const salva=(nome,txt,tipo)=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([txt],{type:tipo}));a.href=u;a.download=nome;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9e3)};
 const carimbo=()=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return `${z(d.getDate())}-${z(d.getMonth()+1)}-${z(d.getHours())}h${z(d.getMinutes())}`}; // no nome do arquivo, para não confundir com um download antigo
 function baixaJson(q){ // a cozinha toda num arquivo, ou balcões e aéreos em separado
  salva(`cozinha-adalberto-${m.med.cookE?'':'modelo-antigo-'}${q==='tudo'?'completa':q}-${carimbo()}.json`,JSON.stringify(paraCentral(m,q),null,1),'application/json');
 }
 function baixaCsv(){
  const l=[['Grupo','Móvel','Peça','C (mm)','L (mm)','Espessura','Material','Fita','Furos'],...m.pecas.map(p=>[GRUPO[p.grupo],p.mod,p.nome,num(p.C),num(p.L),p.esp,material(p,m.cfg),p.fita||(p.larga?`${p.larga} (45 mm, na obra)`:''),p.furos.length])];
  salva(`cozinha-adalberto-${m.med.cookE?'':'modelo-antigo-'}${m.pecas.length}-pecas-${carimbo()}.csv`,'\ufeff'+l.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(';')).join('\r\n'),'text/csv');
 }

 // ---------- passo a passo
 function corre(dur,quadro,fim){cancelAnimationFrame(anima);if(calmo()){quadro(1);fim&&(espera=setTimeout(fim,1400));return}const t0=performance.now();(function q(t){const k=Math.min(1,Math.max(0,(t-t0)/dur));quadro(k);if(k<1)anima=requestAnimationFrame(q);else fim?.()})(t0)}
 function vai(n,mov,fim){
  passo=Math.max(1,Math.min(ets.length,n));const e=ets[passo-1],todo=passo===ets.length&&!mov,x=m.mods.find(x=>x.chave===iso);
  $('.passo b').textContent=todo?(iso?x.nome:'Balcões, aéreos e moldura'):`${passo} de ${ets.length} · ${e.titulo}`;
  $('.passo span').textContent=todo?(iso?'Montar mostra peça por peça. Separar afasta as peças.':'Toque numa peça para saber o que é. Separar mostra a moldura e as portas saindo.'):typeof e.texto==='function'?e.texto(m):e.texto;$('.passo i').textContent=todo||iso?'':parafusos(m,passo-1);
  $('[data-p="-1"]').disabled=passo<=1;$('[data-p="1"]').disabled=passo>=ets.length;
  if(!mov){desenha();return}corre(900,k=>desenha((1-k)**3),fim);
 }
 function toca(){if(!cena)return;separa=0;aberto=0;$('[data-abre]').textContent='Abrir';$('input[type=range]').value=0;tocando=1;$('[data-play]').textContent='Pausar';const segue=n=>{if(tocando)vai(n,true,()=>{espera=setTimeout(()=>n<ets.length?segue(n+1):para(),iso?1100:1900)})};segue(passo>=ets.length?1:passo+1)}
 function para(){tocando=0;clearTimeout(espera);cancelAnimationFrame(anima);if(!tela)return;$('[data-play]').textContent='Montar';if(aberto){aberto=0;$('[data-abre]').textContent='Abrir'}if(cena&&m&&modo==='3d')desenha()}
 function desenha(ch=0){if(modo!=='3d'||!m)return;cena?.desenha({ets,passo,separa,ch,aberto,iso,sel,ver})}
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
  ${p.janela?(([a,b])=>{const x=Math.min(a[0],b[0]),y=Math.min(a[1],b[1]),w=Math.abs(a[0]-b[0]),h=Math.abs(a[1]-b[1]);return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#efe3d8" stroke="#7a4a21" stroke-width="${1.5*u}"/>${txt(x+w/2,y+h+16*u,`Janela ${num(w)} × ${num(h)}`)}${txt(x+w/2,y+h+31*u,`${num(x)} de C1 · ${num(y)} de L2`)}`})([p.loc(p.janela),p.loc(p.janela.slice(0,3).map((v,i)=>v+p.janela[i+3]))]):''}
  ${txt(p.L/2,-9*u,`L2 · ${num(p.L)}`)}${txt(p.L/2,p.C+17*u,'L1')}${txt(-10*u,p.C/2,`C1 · ${num(p.C)}`,gira(-10*u))}${txt(p.L+17*u,p.C/2,'C2',gira(p.L+17*u))}<g data-guia></g>
  ${fs.map(f=>{const c=TIPOS[f.tipo][1],fora=f.face==='ext';if(f.face in B){const v=f.face[0]==='L',s=f.face==='L2'||f.face==='C1';return `<rect x="${v?f.x-4:s?f.x:f.x-f.prof}" y="${v?(s?0:p.C-f.prof):f.y-4}" width="${v?8:f.prof}" height="${v?f.prof:8}" fill="${c}" fill-opacity=".45"/>`}
   return `<circle cx="${f.x}" cy="${f.y}" r="${Math.max(f.d/2,2.6*u)}" fill="${c}" fill-opacity="${fora?0:f.d>40?.25:.85}" stroke="${c}" stroke-width="${1.3*u}"${fora?` stroke-dasharray="${2*u}"`:''}/>`}).join('')}</svg></div><div>
  <p class="nota">${esc(p.mod)} · ${medida(p)} mm · ${material(p,m.cfg)}. Visto pela face de dentro. Fita, em laranja: ${p.fita?p.fita.split(' ').join(', '):'nenhuma'}.${p.larga?` Depois de colar o engrosso, passe fita de 45 mm em ${p.larga.split(' ').join(', ')}.`:''}${p.aparar?' '+p.aparar:''}${p.livre?' O lado do puxador fica sem fita.':''}${p.janela?' '+(p.grupo==='aereo'?'A janela é a passagem para o armário do canto. Corte em casa, com serra tico-tico, antes de montar: um furo em cada canto primeiro, para não trincar. Depois passe fita branca nas bordas.':'A janela é cortada em casa, com serra tico-tico, depois de conferir o esgoto com o móvel no lugar. Sele as bordas do corte.'):''}${p.rasgos.length?` Rasgo de ${num(p.rasgos[0][1])} mm a ${num(p.rasgos[0][0])} de C1, com 7,5 de fundo.`:''} ${onde}</p>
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

 // ---------- obra: o que medir, onde furar, peso, compras
 function camada(par,X,Y,yb,yt,so){ // faixas proibidas, canos, tomadas e furos de uma parede
  const T=(x,y,t,a='middle',c='#203e38',f=5)=>`<text x="${x}" y="${y}" font-size="${f}" text-anchor="${a}" fill="${c}" stroke="#fffefb" stroke-width="1.6" paint-order="stroke">${t}</text>`;let o='';
  if(!so)o+={Pia:PROIBIDO,Fundo:PROIBIDOF,Geladeira:PROIBIDOG}[par].map(([a,b])=>`<rect x="${Math.min(X(a),X(b))}" y="${Y(yt)}" width="${b-a}" height="${yt-yb}" fill="#b3261e" fill-opacity=".14" stroke="#b3261e" stroke-width=".4" stroke-dasharray="2 1.6"/>${b-a>12?T(X((a+b)/2),Y(yb+34),'não fure','middle','#8f1d16',5.4):''}`).join('')+
   PONTOS.filter(p=>(p.x?'Fundo':'Pia')===par).map(p=>{const u=X(p.x??p.z);return `<circle cx="${u}" cy="${Y(p.y)}" r="2.4" fill="#fff" stroke="${p.cor}" stroke-width="1.3"/>${T(u+5*p.l,Y(p.y)+(p.l?1.8:8),p.nome,p.l>0?'start':p.l<0?'end':'middle',p.cor)}`}).join('');
  o+=TOMADAS.filter(e=>e.parede===par).map(e=>{const u=X(e.canto),v=Y(e.chao),q=m.med.cookE&&!m.med.abre?0:e.canaleta,h=e.larg>8?3.8:5.8;return (q?`<path d="M${X(q[0])} ${Y(q[1])}V${Y(q[2])}" stroke="#b3261e" stroke-width="2" stroke-opacity=".55"/>`:'')+`<rect x="${u-e.larg/2}" y="${v-h}" width="${e.larg}" height="${2*h}" rx="1" fill="#b3261e" stroke="#fff" stroke-width=".5"/><path d="M${u-1.4} ${v-1.6}v3.2m2.8-3.2v3.2" stroke="#fff" stroke-width="1"/>${T(u,v+h+6,`${num(e.canto)} do canto, ${num(e.chao)} do chão`,'middle','#b3261e')}`}).join('');
  if(par==='Fundo')o+=m.obra.novas.map(e=>`<path d="M${e.fio.map(([x,y])=>X(x)+' '+Y(y)).join('L')}" fill="none" stroke="#1f6fb5" stroke-width="2" stroke-opacity=".7"/><rect x="${X(e.canto)-e.larg/2}" y="${Y(e.chao)-e.alt/2}" width="${e.larg}" height="${e.alt}" rx="1" fill="#1f6fb5" stroke="#fff" stroke-width=".5"/><path d="M${X(e.canto)-1.4} ${Y(e.chao)-1.6}v3.2m2.8-3.2v3.2" stroke="#fff" stroke-width="1"/>`).join('');
  if(so)return o;
  return o+m.obra.furos.filter(f=>f.parede===par).map(f=>`<circle cx="${X(f.canto)}" cy="${Y(f.chao)}" r="1.5" fill="#203e38" stroke="#fffefb" stroke-width=".5"/>`).join('');
 }
 function gabarito(par,W,s){
  const {y0,y1,t}=m.med,X=v=>s>0?v:W-v,yt=y1+t+22,Y=y=>yt-y,b={Geladeira:70,Pia:36,Fundo:46}[par],i=par==='Fundo'?0:2,fs=m.obra.furos.filter(f=>f.parede===par),alto=Math.max(...fs.map(f=>f.chao)),fr={Fundo:[2,1],Pia:[0,1],Geladeira:[0,-1]}[par];
  const cx=m.mods.filter(x=>x.grupo==='aereo'&&(x.frente[fr[0]]===fr[1]||x.emL&&par==='Pia')).map(x=>{const q=m.pecas.filter(p=>p.mod===x.chave&&/^Lateral/.test(p.nome)).map(p=>p.box),a=Math.min(...q.map(q=>q[i])),z=Math.max(...q.map(q=>q[i]+q[i+3])),y=q[0][1],h=q[0][4],n=x.nome.replace(/^Aéreo d[aeo]s? /,'').replace(' em L','').replace(' do micro-ondas','');
   return `<rect x="${Math.min(X(a),X(z))}" y="${Y(y+h)}" width="${z-a}" height="${h}" fill="#e9ede6" stroke="#8b938f" stroke-width=".5"/><text x="${X((a+z)/2)}" y="${Y(y+h/2)+1.8}" font-size="5.2" text-anchor="middle" fill="#4c625a">${n[0].toUpperCase()+n.slice(1)}</text>`}).join('');
  const cota=(y,txt)=>`<path d="M0 ${Y(y)}H${W+3}" stroke="#205d50" stroke-width=".4" stroke-dasharray="3 2"/><text x="${W+5}" y="${Y(y)+1.8}" font-size="5.4" fill="#203e38">${txt}</text>`;
  const w=W+62;return `<svg viewBox="-4 -4 ${w} ${yt-b+12}" style="min-width:${Math.round(w*1.9)}px;max-width:${Math.round(w*2.45)}px" role="img" aria-label="Gabarito da parede: ${par}"><rect width="${W}" height="${yt-b}" fill="#fffefb" stroke="#465952"/>${cx}<rect x="${s>0?0:W-(par==='Pia'?167:285)}" y="${Y(GRANITO)}" width="${par==='Fundo'?285:par==='Pia'?167:58}" height="2.5" fill="#6d7471"/>
  ${cota(alto,num(alto)+' do chão')}${cota(y0,num(y0)+' base das caixas')}${cota(GRANITO,num(GRANITO)+' granito')}${camada(par,X,Y,88,yt)}
  ${fs.map((f,k)=>`<text x="${X(f.canto)}" y="${Y(f.chao)-(f.chao===alto&&k%2?10:4)}" font-size="5.6" font-weight="700" text-anchor="middle" fill="#203e38" stroke="#fffefb" stroke-width="1.6" paint-order="stroke">${num(f.canto)}</text>`).join('')}
  <text x="${X(0)+2*s}" y="${yt-b-3}" font-size="5.6" fill="#203e38" text-anchor="${s>0?'start':'end'}">${s>0?'◂ canto':'canto ▸'}</text></svg>`;
 }
 const PAR=[['fundo','Parede do fundo'],['pia','Parede da pia, do canto ao batente'],['geladeira','Parede da geladeira, do canto ao batente']],ALT=['no chão','a 90 cm','a 2 m'];
 function cabe(k){ // compara o que ele mediu com o que os móveis ocupam
  const v=ALT.map((_,i)=>obra.med[k+i]),l=v.filter(x=>x>0),[usa,cima]=USA[k];if(!l.length)return ['',`Os móveis ocupam ${num(usa)} cm.`];
  const menor=Math.min(...l);if(menor<usa)return ['ruim',`Não cabe: os móveis ocupam ${num(usa)} cm. Faltam ${num(usa-menor)}.`];
  if(k==='fundo'){const r=v[2]>0?v[2]-cima:0;return r>7?['ruim',`Cabe, mas a régua dos aéreos teria ${num(r)} cm e só tem 7.`]:['',`Cabe, com ${num(menor-usa)} cm de folga nos balcões.${r?` Corte a régua dos aéreos com ${num(r)} cm.`:''}`]}
  return ['',`Cabe, com ${num(menor-usa)} cm de folga.`];
 }
 const ANTES=()=>[
  ['esq','Esquadro dos dois cantos','Meça antes de pedir o corte, em três alturas: perto do chão, a 90 cm e a 2 m. Marque 90 cm na parede do fundo e 120 na outra: a diagonal tem que dar 150. Cada 4 mm a menos é 1 cm de parede fechando na ponta. Até 1 cm se resolve na obra, afastando os móveis da parede da pia e aparando o lado oposto. Mais que isso, ajuste o projeto antes do corte.'],
  ['teto','Altura até o friso do teto',`Pelas fotos, perto de 270. O projeto usa ${num(cfg.teto)}, e sobram ${num(m.med.ft)} em cima da moldura.`],
  ['alcance','Alcance dos aéreos',`Cole fita crepe na parede a ${num(m.med.y0)} e a ${num(m.med.y0+cfg.H/2)} cm do chão: são a base e a prateleira do meio. Fique a 60 cm da parede, como se o balcão já estivesse lá, e veja se alcança.`],
  ['umido','Vazamento na parede da pia','Nas fotos há manchas escuras no rejunte, bem em cima da torneira, mofo no canto e marca marrom no esgoto. Resolva antes de cobrir com MDF.'],
  ['tampado','O ponto tampado perto do canto','A uns 25 cm do canto e 110 do chão. Descubra se é água ou gás.'],
  ['tubos','Os três tubos na parede do fundo','Dois ficam a 129 e 161,5 cm do canto e 119 do chão, atrás ou perto do cooktop; o outro, a 210 e 105. Descubra o que são antes do granito. Por isso não há parafuso de parede entre 121 e 170 cm.'],
  ['canaleta','A canaleta da tomada da direita',m.med.cookE?`Peça ao eletricista para cortar a canaleta em ${num(m.med.yn-6)} cm do chão. Dali ela vira para a esquerda, encostada embaixo do nicho, por uns 15 cm, e sobe pelo vão de 6 × 1,8 cm no canto direito do piso. Use canaleta de 20 × 10 mm. A tomada nova fica em cima do micro-ondas, a uns ${num(m.med.yn+36)} do chão, deitada. Faça depois de pôr a coluna no lugar.`:'Ela sobe até 181 cm e o aéreo da ponta começa em 163. Peça ao eletricista para encurtar ou embutir. Se ficar, faça um dente de uns 3 × 2 cm atrás, na chapa da moldura e na base do armário, a 259,5 cm do canto.'],
  ['gas','Ponto de gás','O manual do Atlas não deixa a mangueira encostar em gaveta nem passar por onde se guardam coisas. Deixe o ponto pronto antes do granito.'],
  ['modelos','Modelos da cuba, do cooktop e do depurador','A cuba já está definida: 56 × 34 × 17 cm, de embutir por baixo, e a pedra tem 58 de fundo e 20 mm de espessura. Aguenta o uso normal com folga, mas ninguém pode sentar nem subir nela, principalmente na frente da cuba e do cooktop. Centro da cuba a 95,5 cm do canto e a 25,5 da parede da pia, na direção da torneira. Confira a medida de fora, com a aba: até 60 × 38 cabe, com 5 mm até o montante central. Faltam o cooktop e o depurador. '+(m.med.cookE?'O desenho conta com o Suggar Slim de 60 × 8,5 × 48 cm. O manual pede de 70 a 85 cm até a placa do fogão e aqui ficam '+num(m.med.yd-88.2)+': meça a altura do granito com o cooktop antes de furar a parede.':'O depurador tem que ter 80 cm de largura e até 14 de altura.')],
  ['micro','Micro-ondas no nicho',`O manual do Electrolux de 34 L diz que ele não é de embutir e pede 10 cm livres de cada lado e 30 em cima. Aqui sobram ${num(m.med.lat)} e ${num(m.med.sobe)}. ${m.med.abre?'A prateleira fica a 10 cm da parede para o ar subir por trás, mas isso não troca a folga do manual. ':''}Um modelo menor folga melhor. Não feche a frente do nicho.`],
  ['forno','Forno','Vai ficar em outro ambiente, fora deste projeto.'],
  ['tijolo','Tijolo maciço ou furado','Faça um furo de teste atrás de um aéreo. Se a broca cai no vazio, é furado, e a bucha comum gira.'],
  ['dono','Autorização do dono',`São ${m.obra.furos.length} furos na parede, fora as tomadas. Peça por escrito.`]];
 function desenhaObra(){
  const o=m.obra,C=$('.cob'),aberta=[...C.querySelectorAll('details[open]')].map(d=>d.dataset.s),pri=!C.innerHTML,lista=ANTES();
  const sec=(id,t,x,html)=>`<details data-s="${id}"${(pri?id==='antes':aberta.includes(id))?' open':''}><summary><b>${t}</b><small>${x}</small></summary>${html}</details>`;
  const li=l=>`<ul class="cl">${l.map(([a,b,c])=>`<li><div><span>${a}${c?`<small>${c}</small>`:''}</span><b>${b}</b></div></li>`).join('')}</ul>`;
  const alto=Math.max(...o.furos.map(f=>f.chao)),de=par=>{const l=[];for(const f of o.furos.filter(f=>f.parede===par)){let q=l.find(q=>q.m===f.mod);if(!q)l.push(q={m:f.mod,c:f.chao,v:[]});q.v.push(num(f.canto))}return li(l.map(q=>[q.m==='Moldura da coluna'?'Nicho do micro-ondas':q.m,q.v.join(' · '),q.c===alto?'':`a ${num(q.c)} do chão`]))};
  const T=totais(m,['aereo','moldura']),ex={};for(const f of m.ferr)if(f.grupo==='balcao'&&(f.cab||f.obra)){const k=f.tipo==='longo'?`Parafuso 4,0×${f.comp*10}`:f.tipo;ex[k]=(ex[k]||0)+1;if(f.tipo==='longo')T.fer[k]??=0}
  const fer=Object.entries(T.fer).filter(([k])=>!k.startsWith('Puxador')).map(([k,n])=>{const mais=k.startsWith('Parafuso 4,0×30')?ex.moldura:k in ex?ex[k]:k.startsWith('Cantoneira')?ex.cantoneira:0;return [k.replace(', moldura e união','').replace(', moldura de 36',''),Math.ceil(n+mais),k.startsWith('Parafuso 6')?'Bucha própria para tijolo furado, se for o caso. Use arruela.':mais?`${mais} são dos balcões: frentes de gaveta, fechamento e união do canto, que vêm sem furo.`:k.includes('155°')?'Para as portas do canto: duas no aéreo'+(m.med.BL?' e duas nos balcões':'')+'. Têm de ser RETAS: a curva deixa a porta uns 9 mm fora do lugar. Peça furo a 4 mm da borda (K), caneco de até 12,5 de fundo e calço de 2 ou 3 mm, com parafusos a 37 da frente e 32 entre si. No Corte Cloud (Modullar) chama "Dobradica 35 Mm Reta Slow Clip 165º": é a única de 165° de lá e a mesma que os móveis de canto deles usam.':k.includes('110°, curva')?'Para as portas que dividem uma chapa com a vizinha: a do cooktop junto às gavetas e a do meio do canto da geladeira. No Corte Cloud: "Curva Slow Slide On 110º". Não entra sozinha, tem de somar na aba Componentes.':k.startsWith('Minifix')?'Para emendar chapa de topo com chapa: canto em L e moldura. Furo de 8 mm com 34 de fundo e tambor de 15 dos dois lados. A haste comum, de um lado só, não serve.':k.startsWith('Pistão')?'Para a porta que abre para cima, no armário do depurador.':'']}).concat(m.med.sobeDep?[]:[['Limitador de abertura','2',`Um por dobradiça, da mesma marca, na porta ${m.med.cookE?'do aéreo das gavetas':'do depurador'} que fica ao lado da coluna. Sem ele, ela bate a 92°.`]]).sort((a,b)=>{const k=x=>['Parafuso 6','Parafuso 4','Cavilha','Cantoneira','Dobradiça'].findIndex(n=>x[0].startsWith(n));return (k(a)+9)%9-(k(b)+9)%9}),bar=o.puxadores,nb=bar.balcao.length+bar.aereo.filter(b=>!b.usada).length;
  const rod=RODAPE.reduce((a,r)=>a+Math.max(r[2],r[3]),0)/100,comprar=[...fer,
   ['Puxador perfil, barra de 3 m',nb,'Para balcões e aéreos. Comprando junto, a sobra de um serve no outro. Sobra pouco: um corte errado pede mais uma barra.'],
   ['Rodapé de 15 cm, barra de 3 m',Math.ceil(rod/3),`${num(rod)} m à vista, com presilhas para os pés. Sem ele, os pés aparecem.`],
   ...(T.larga?[['Fita de 45 mm',num(T.larga)+' m','A borda de 36 mm leva uma fita só, colada depois do engrosso.']]:[]),
   ['Selador ou verniz','1','Passe em todo corte feito na obra, nas bordas da janela do fundo da pia e no furo da tampa. MDF cru incha com água.'],
   ['Silicone antifungo','1','Entre granito e parede, e na cuba.'],
   ['Tapa-furo adesivo',tapa(m),'Um por cabeça de parafuso à vista, as que o 3D mostra em rosa. Quase todas só aparecem com a porta ou a gaveta aberta.'],['Batente de silicone','1 cartela','O batente vai também na porta da ponta, que encosta na parede a 97°.']];
  C.innerHTML=sec('antes','Antes de pedir',`${lista.filter(l=>obra.ok.includes(l[0])).length} de ${lista.length}`,`<p>Meça cada parede em três alturas, em cm. O app diz se cabe.</p>${PAR.map(([k,n])=>`<fieldset class="me"><legend>${n}</legend><div>${ALT.map((a,i)=>`<label>${a}<input type="number" inputmode="decimal" step="0.1" min="0" data-med="${k+i}" value="${obra.med[k+i]??''}"></label>`).join('')}</div><output data-cabe="${k}"></output></fieldset>`).join('')}<div class="ck">${lista.map(([id,t,d])=>`<label><input type="checkbox" data-ok="${id}"${obra.ok.includes(id)?' checked':''}><span><b>${t}</b><small>${d}</small></span></label>`).join('')}</div>`)+
  sec('pontos','Canos e tomadas',`${PONTOS.length+TOMADAS.length} pontos`,`<h3>Tomadas que existem</h3><p>Do canto × do chão, em cm. Lidas nas fotos, com o rejunte de régua: erro de uns 3 cm. Confira com a trena antes de furar.</p>${li(TOMADAS.map(e=>[m.med.cookE&&e.notaEsq?'Tomada ao lado do cooktop':e.nome,`${num(e.canto)} × ${num(e.chao)}`,m.med.cookE&&e.notaEsq||e.nota]))}${o.novas.length?`<h3>Tomadas a fazer</h3><p>De sobrepor, com canaleta de 20 × 10 mm por fora do azulejo. Peça ao eletricista para conferir fio, disjuntor e terra antes.</p>${li(o.novas.map(e=>[e.nome,`${num(e.canto)} × ${num(e.chao)}`,e.nota]))}`:''}<h3>Canos e buchas</h3><p>Na parede da pia e na do fundo, contando do canto entre as duas.</p>${li(PONTOS.map(p=>[p.nome+(p.x?', fundo':', pia'),`${num(p.x??p.z)} × ${num(p.y)}`,p.nota||(p.y>m.med.yb?'Fica escondida atrás do aéreo.':'Fica à vista, logo abaixo dos aéreos. Tampe com massa ou rejunte.')]))}`)+
  sec('furos','Gabarito dos furos',`${o.furos.length} furos`,`<p>Os furos de cima ficam numa linha só: ${num(alto)} cm do chão, ou ${num(alto-GRANITO)} acima do granito. Marque com o móvel já pousado no sarrafo, 5 cm abaixo desta linha. Os números servem para conferir e fugir dos canos. Todos contam a partir do canto da pia com o fundo; na parede da geladeira, do canto dela com o fundo.</p>${[['Fundo','Parede do fundo',285,1],['Pia','Parede da pia',170,-1],['Geladeira','Parede da geladeira',166,1]].map(([p,n,W,s])=>`<figure><figcaption>${n}</figcaption><div class="rola">${gabarito(p,W,s)}</div>${de(p)}</figure>`).join('')}`)+
  sec('peso','Peso',`até ${Math.round(Math.max(...o.pesos.map(p=>p.sobe)))} kg`,`<p>A borda de cima dos sarrafos fica a ${num(m.med.linha)} cm do chão, ou ${num(m.med.linha-GRANITO)} do granito, igual em todos. Cada armário pousa no dele; ainda assim, só solte depois de apertar as buchas. Suba sem portas e sem prateleiras.</p><table><thead><tr><th>Móvel</th><th>Sobe, kg</th><th>Cheio, kg</th></tr></thead><tbody>${o.pesos.map(p=>`<tr><td>${p.nome}</td><td>${Math.round(p.sobe)}</td><td>${Math.round(p.cheio)}</td></tr>`).join('')}</tbody></table><p class="nota">Cheio é estimativa: peso do móvel mais 65 kg por m² de prateleira.</p>`)+
  sec('compras','Ferragens e extras',`${comprar.length} itens`,`<p>Aéreos, moldura e o que falta nos balcões. Veja antes o que a central já incluiu.</p>${li(comprar)}<details data-s="barras"${aberta.includes('barras')?' open':''}><summary><b>Como cortar os puxadores</b><small>cm</small></summary>${li([...bar.balcao.map((b,i)=>[`Barra ${i+1}`,`sobra ${num(b.sobra)}`,b]),...bar.aereo.map((b,i)=>[b.usada?`Sobra da barra ${i+1}`:`Barra ${i+1}`,`sobra ${num(b.sobra)}`,b])].filter(l=>l[2].cortes.length).map(([a,b,c])=>[a,b,c.cortes.map(x=>num(x.cm)).join(' + ')]))}</details>`)+
  sec('dicas','Ferramentas e atalhos','',li([
   ['Comece pelos temperos','','É o menor. Serve de treino antes dos grandes.'],
   ['Quinas com parafuso 4,0×40','','Os furos já vêm da central, com 3 mm. No topo da peça de dentro, aprofunde o de 15 para 25 mm, com a mesma broca de 3. Na peça de fora, alargue para 4,5 mm: assim a rosca não morde nela e a cabeça puxa as duas. Escareie até a cabeça ficar rente, não mais.'],
   ['Marque a broca com fita','','Fita crepe a 25 mm da ponta para aprofundar o topo, e também a 25 mm para 4,0×30 em duas chapas deitadas. No 4,0×16, 10 mm. Teste antes nos retalhos.'],
   ['Torque baixo','','Comece com a embreagem da parafusadeira no 3 ou 4 e suba aos poucos. Pare quando a cabeça ficar rente: apertar mais espana o MDF ou afunda a ponta.'],
   ['Montagem sem cola','','A cavilha entra seca, só para alinhar: quem segura é o parafuso. Feche a caixa com o sargento, confira as duas diagonais e só então aperte. Assim tudo desmonta se um dia precisar.'],
   ['Coluna e moldura da geladeira no chão','','Aperte quase tudo antes de subir. No alto sobram os da parede e os do vizinho.'],
   ['Parafusadeira de até 25 cm com a ponta','','O vão livre mais apertado tem 27 cm. Não precisa de adaptador em ângulo.'],
   ['Azulejo','','Fita crepe no ponto, broca de vídia 10 e sem impacto até passar a cerâmica.'],
   ['Papelão no granito','','Protege a pedra enquanto você sobe os armários. Deixe a etiqueta da central em cada peça até o fim.']]));
  for(const [k] of PAR)diz(k);
 }
 const diz=k=>{const [c,t]=cabe(k),e=$(`[data-cabe=${k}]`);e.className=c;e.textContent=t};
 // ---------- vistas de frente, com cotas
 function desenhaVistas(){
  $('.cvi').innerHTML=[['Parede do fundo','z',1,285,q=>q[2]>0],['Parede da pia, divisa com a lavanderia','x',-1,170,q=>q[0]>0],['Parede da geladeira, lado do apoio','x',1,166,q=>q[0]<0]].map(a=>`<figure><figcaption>${a[0]}</figcaption><div class="rola">${vista(...a)}</div></figure>`).join('')+'<p class="nota">Medidas em cm. Desligue Portas para ver prateleiras e divisões. Furos e canos mostra onde fixar e onde não furar. A altura do teto e a da geladeira são estimadas até você medir.</p>';
 }
 function vista(titulo,prof,sentido,W,sel){
  const {y0,y1,t,yc}=m.med,T=cfg.teto,i=prof==='z'?0:2,ip=prof==='z'?2:0,fundoP=titulo.includes('geladeira');
  const X=v=>sentido>0?v:W-v,Yv=y=>T-y,cor={tira:'#dcb67c',caixa:'#fbfaf6',fundo:'#f0eee7',frente:'#b7afa6',moldura:{frape:'#b7afa6',branco:'#ffffff',madeira:'#cfae86'}[m.cfg.cor]};
  const ret=(b,fill,extra='')=>{const a=X(sentido>0?b[i]:b[i]+b[i+3]);return `<rect x="${a.toFixed(2)}" y="${Yv(b[1]+b[4]).toFixed(2)}" width="${b[i+3].toFixed(2)}" height="${b[4].toFixed(2)}" fill="${fill}" stroke="#5f6668" stroke-width=".35"${extra}/>`};
  const daqui=x=>sel(x.fr||x.frente),dist=b=>fundoP?285-b[0]:b[ip]+b[ip+3];
  const alvo=m.pecas.filter(p=>daqui(p)&&(ver.portas||!porta(p))).map(p=>[dist(p.box),ret(p.box,cor[p.mat])]);
  const pux=ver.portas?m.ferr.filter(f=>f.tipo==='puxador'&&daqui(m.mods.find(x=>x.chave===f.mod))).map(f=>[dist(f.box)+.01,ret(f.box,'#c3c7cb')]):[];
  const el=m.eletros,ex=[];
  if(prof==='z')ex.push(...(ver.granito?[[60,ret([m.med.cookX,87,0,55,1.5,46],'#263735')]]:[]),[49,ret(el.depurador,'#f7f7f5')],[48,ret(el.micro,'#e9ecee')+ret([el.micro[0]+3,el.micro[1]+4,0,36,22,1],'#5a656a')]);
  else if(fundoP)ex.push([80,ret(el.geladeira,'#dfe5e7')]);
  // perfil dos móveis das outras paredes, em cinza
  const perf=[],risca=(a,b,y,h,so)=>perf.push(`<rect x="${Math.min(X(a),X(b))}" y="${Yv(y+h)}" width="${Math.abs(b-a)}" height="${h}" fill="${so?'none':'url(#cRis)'}" stroke="#8b938f" stroke-width="${so?.6:.35}"${so?' stroke-dasharray="3 2"':''}/>`);
  if(prof==='z'){risca(0,56.8,15,70);risca(0,m.med.Df,y0-t,y1-y0+2*t);risca(285-m.med.Dc,285,m.med.yg-t,m.med.HG+2*t,true)}
  else{risca(0,56.8,15,70);risca(0,fundoP?m.med.Df:m.med.Df,y0-t,y1-y0+2*t)}
  const pecas=[...alvo,...pux,...ex].sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('');
  const cota=(a,b,y,txt)=>{const [p,q]=[X(a),X(b)].sort((x,y)=>x-y),w=q-p,s=num(txt??b-a);return `<path d="M${p} ${y-2.5}v5M${q} ${y-2.5}v5M${p} ${y}H${q}" stroke="#205d50" stroke-width=".5" fill="none"/><text x="${(p+q)/2}" y="${y-(w<11?3.4:1.6)}" font-size="${w<11?4.6:5.6}" text-anchor="middle" fill="#203e38">${w<1?'':s}</text>`};
  const mods=(g,lim)=>m.mods.filter(x=>x.grupo===g&&(daqui(x)||x.emL&&prof!=='z'&&!fundoP)&&x.med[2]>5&&(!lim||lim(x))).map(x=>{const b=m.pecas.filter(p=>p.mod===x.chave&&/^Lateral/.test(p.nome)&&!/gaveta/.test(p.nome)).map(p=>p.box);return [Math.min(...b.map(q=>q[i])),Math.max(...b.map(q=>q[i]+q[i+3]))]}).sort((a,b)=>a[0]-b[0]);
  const fila=(l,y)=>{let p=0,o='';for(const [a,b] of l){if(a-p>.05)o+=cota(p,a,y);o+=cota(a,b,y);p=b}if(W-p>.05)o+=cota(p,W,y);return o};
  const alt=[0,15,85,87,y0-t,y0,...(prof==='z'?[yc]:fundoP?[m.med.yg]:[]),y1,y1+t,T],altura=alt.slice(1).map((y,k)=>{const a=alt[k],h=y-a,ym=Yv((a+y)/2);return `<path d="M${W+9} ${Yv(a)}h5M${W+9} ${Yv(y)}h5M${W+11.5} ${Yv(a)}V${Yv(y)}" stroke="#205d50" stroke-width=".5"/>${h>1?`<text x="${W+16}" y="${ym+1.8}" font-size="${h<5?4:5.6}" fill="#203e38">${num(h)}</text>`:''}`}).join('')+
   [y0,y1].map(y=>`<text x="${W+31}" y="${Yv(y)+1.8}" font-size="5" fill="#a4570c">▸ ${num(y)} do chão</text>`).join('');
  return `<svg viewBox="-8 -30 ${W+80} ${T+58}" role="img" aria-label="${titulo}, vista de frente com medidas"><defs><pattern id="cRis" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#e9ebe5"/><path d="M0 0V5" stroke="#c3c9c2" stroke-width="1"/></pattern></defs>
  <rect width="${W}" height="${T}" fill="#fffefb" stroke="#465952" stroke-width="1.2"/>${m.mods.filter(x=>x.grupo==='balcao'&&daqui(x)&&x.med[2]>5).map(x=>{const b=m.pecas.find(p=>p.mod===x.chave&&p.nome==='Base').box,a=b[i],w=b[i+3];return (x.chave==='Pia'?[...new Set(pesDe('Pia',a-1.8,w+3.6,0,55,0,m.med.BL).map(q=>q[0]))]:pes(a-1,w+2)).map(u=>ret([i===0?u:0,0,i===2?u:0,4,15,4],'#4a5557')).join('')}).join('')}${pecas}${perf.join('')}
  ${ver.granito?`<rect y="${Yv(87)}" width="${W===285?285:fundoP?85:169}" ${W===285?'':`x="${sentido>0?0:W-169}"`} height="2.5" fill="#6d7471"/>`:''}
  ${ver.furos||ver.tomadas?camada(fundoP?'Geladeira':prof==='z'?'Fundo':'Pia',X,Yv,88,T,!ver.furos):''}${fila(mods('aereo'),-14)}<text x="0" y="-23" font-size="6" font-weight="700" fill="#203e38">Aéreos</text>${fila(mods('balcao'),T+11)}<text x="0" y="${T+22}" font-size="6" font-weight="700" fill="#203e38">Balcões · total ${W}</text>${altura}</svg>`;
 }
 if(new URLSearchParams(location.search).has('conjunto'))abrir();
}

// Peças que se cortam em casa: as que vêm maiores para aparar na parede e a da janela do esgoto. O número é o mesmo no 3D e na lista.
const ORDEMC=['Moldura da coluna','Moldura da pia','Moldura da geladeira','Moldura do fundo','Canto','Réguas dos aéreos','Pia'];
const paraCortar=m=>m.pecas.filter(p=>p.aparar||p.janela).sort((a,b)=>ORDEMC.indexOf(a.mod)-ORDEMC.indexOf(b.mod));
const finalDe=p=>{const b=p.box.slice(3).filter(v=>v>1.9).map(v=>Math.round(v*10));return b.length<2?'medir':(p.mat==='frente'?'≈ ':'')+(M=>{const fica=b.find(v=>M.some(q=>Math.abs(q-v)<1.5)),muda=b.find((v,i)=>i!==b.indexOf(fica));return Math.abs(M[0]-fica)<1.5?`${fica} × ${muda}`:`${muda} × ${fica}`})([Math.max(p.C,p.L),Math.min(p.C,p.L)])};
// Barra vermelha no lado que encosta na parede (ou em volta da janela).
function ladoDoCorte(p){
 if(p.janela){const [x,y,z,a,b,c]=p.janela,e=1.4;return [[x-.4,y-e,z-e,a+.8,e,c+2*e],[x-.4,y+b,z-e,a+.8,e,c+2*e],[x-.4,y,z-e,a+.8,b,e],[x-.4,y,z+c,a+.8,b,e]]}
 const b=[...p.box],k=p.mod==='Moldura da coluna'?2:0;if(k||p.mod==='Moldura da pia')b[k+3]=1.6;else{b[0]+=b[3]-1.6;b[3]=1.6}
 return [b.map((v,i)=>i===k||i===k+3?v:i<3?v-.4:v+.8)];
}

// ---------- 3D
function criaCena(T,canvas,area,cot,toque){
 let r,cpu=false;
 try{r=new T.WebGLRenderer({canvas,antialias:true,alpha:true})}catch{const novo=canvas.cloneNode();canvas.replaceWith(novo);canvas=novo;r=cpuView(T,canvas);cpu=true}
 r.setPixelRatio(Math.min(2,devicePixelRatio||1));
 const S=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,-3000,3000),alvo=new T.Vector3(),pan=new T.Vector2();
 S.add(new T.HemisphereLight(0xfffaf2,0xd1dfe5,1.95));const sol=new T.DirectionalLight(0xfff8ef,1.85);sol.position.set(-180,370,270);S.add(sol);
 let passeio=null,giro=.32,alto=.3,esc=1,tam=[340,250],M,ult,foco=null;
 const L=(color,o={})=>new T.MeshLambertMaterial({color,...o}),frape={color:0x8c857f,emissive:0x8c857f};
 const liso={tira:L(0xd9b07a),caixa:L(0xf4f1ea),fundo:L(0xe9e5da),frente:L(frape.color,{emissive:frape.emissive}),moldura:L(0x8c857f)},vid=(c,o)=>L(c,cpu?{}:{transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide});
 const raio={tira:vid(0xd98324,.75),caixa:vid(0xe9e2d2,.16),fundo:vid(0xd5dce0,.14),frente:vid(0xa3978a,.3),moldura:vid(0xc58a3c,.42)},marca=L(0x0b6b5b,cpu?{}:{transparent:true,opacity:.8});
 const FC={parafuso:0x6f747a,cavilha:0xd98324,dobradica:0x2f6fb0,trilho:0x2f6fb0,cantoneira:0x8a1fe0,puxador:0xc3c7cb,comprar:0x1d8a57,furo:0x7a4a21,moldura:0xc2323f,longo:0xc2323f,m50:0xc2323f,uniao:0x1f6fb5,parede:0x222222,bucha8:0x222222,minifix:0x0f7a8a,pistao:0x8d979b,passagem:0x7a4a21},fm=Object.fromEntries(Object.entries(FC).map(([k,c])=>[k,L(c)]));
 const cubo=new T.BoxGeometry(),arestas=new T.EdgesGeometry(cubo),traco=new T.LineBasicMaterial({color:0x6d675b,transparent:true,opacity:.55}),cores=new Map();
 const fixo=new T.Group(),din=new T.Group();S.add(fixo,din);let pecas=[],ferr=[],cortes=[];const laranja=L(0xf28c1b),verm=new T.MeshBasicMaterial({color:0xd0101a});
 const poe=(g,[x,y,z,a,b,c],mat)=>{if(typeof mat==='number'){if(!cores.has(mat))cores.set(mat,L(mat));mat=cores.get(mat)}const o=new T.Mesh(cubo,mat);o.position.set(x+a/2,y+b/2,z+c/2);o.scale.set(a,b,c);g.add(o);return o};
 const amb={};
 function ambiente(){
  fixo.clear();const TT=M.cfg.teto,g=n=>{const k=amb[n]=new T.Group();fixo.add(k);return k},el=M.eletros;
  const ch=g('chao');for(let x=0;x<285;x+=55)for(let z=0;z<200;z+=55)poe(ch,[x,-3,z,Math.min(54.5,285-x),3,Math.min(54.5,200-z)],0xd5cfc4);
  const an=g('anda');for(let x=0;x<285;x+=55)for(let z=200;z<450;z+=55)poe(an,[x,-3,z,Math.min(54.5,285-x),3,54.5],0xd5cfc4);for(const e of TOMADAS){const w=e.larg,v=w>8?8:12,[x,z]=e.parede==='Pia'?[.4,e.canto]:e.parede==='Fundo'?[e.canto,.4]:[284.6,e.canto],b=e.parede==='Fundo'?[w,v,.9]:[.9,v,w],o=poe(an,[x-b[0]/2,e.chao-v/2,z-b[2]/2,...b],0xfafafa);for(const k of [-1.2,1.2])poe(an,[x+(b[2]>b[0]?0:k)-(b[2]>b[0]?.55:.3),e.chao-.8,z+(b[2]>b[0]?k:0)-(b[2]>b[0]?.3:.55),b[2]>b[0]?1.1:.6,1.6,b[2]>b[0]?.6:1.1],0x354043)}
  const f=g('fundo');poe(f,[0,0,-5,285,TT,5],0xe1ded6);for(let x=0;x<285;x+=33)for(let y=0;y<TT-6;y+=50)poe(f,[x+.2,y+.2,-.05,Math.min(32.6,284.8-x),Math.min(49.6,TT-6-y),.1],0xf5f4ed);
  poe(g('esq'),[-5,0,0,5,TT,170],0xe9e7df);poe(g('dir'),[285,0,0,5,TT,166],0xe9e7df);
  const pe=g('pes');for(const [mod,x,z,w,d] of LUGAR(M.med.comCanto,M.med.BL)){const lado=mod==='Pia';for(const [p,q] of lado?pesDe(mod,z,d,x,w,0,M.med.BL):pesDe(mod,x,w,z,d,M.med.cookE,M.med.BL))poe(pe,[lado?q:p,0,lado?p:q,4,15,4],0x354043).userData.mod=mod}
  const gr=g('granito'),to=g('torneira'),st=0x5d6663;const pc=pedraComCuba(PEDRA,GRANITO);for(const b of pc.pedra)poe(gr,b,st);for(const b of pc.cuba)poe(gr,b,0xaeb9bd);poe(gr,pc.ralo,0x6d787c);for(const b of [[0,98,95.5,5,2,2],[4,98,95.5,2,19,2],[4,116,95.5,18,2,2],[20,111,95.5,2,6,2]])poe(to,b,0xaab9bf);
  const cx=M.med.cookX;poe(gr,[cx,87,4,55,1.2,46],0x202626);for(const [x,z] of [[13.5,16],[41.5,16],[13.5,37],[41.5,37]])poe(gr,[cx+x-6,88.2,z-6,12,1.4,12],0x4a5557);
  const ro=g('rodape');for(const [x,z,w,d] of RODAPE)poe(ro,[x,.4,z,w,14.4,d],0xa9afb1);
  const po=g('pontos');for(const p of PONTOS.filter(p=>p.z))poe(po,[.1,p.y-2.5,p.z-2.5,.8,5,5],parseInt(p.cor.slice(1),16));for(const [a,b] of PROIBIDO)poe(po,[.05,88,a,.3,TT-88,b-a],0xffffff).material=vid(0xb3261e,.24);
  const fi=g('fios');for(const n of M.obra.novas){for(let i=1;i<n.fio.length;i++){const [a,b]=n.fio[i-1],[c,d]=n.fio[i];poe(fi,[Math.min(a,c)-1,Math.min(b,d)-1,0,Math.abs(a-c)+2,Math.abs(b-d)+2,1],0xffffff)}poe(fi,[n.canto-n.larg/2,n.chao-n.alt/2,0,n.larg,n.alt,3.5],0xffffff);for(const k of [-1.2,1.2])poe(fi,[n.canto+k-.3,n.chao-.9,3.5,.6,1.8,.15],0x354043)}
  const e=g('eletros'),d=el.depurador;poe(e,d,0xf3f3f0);poe(e,[d[0]+30,d[1]+3,d[5],20,2,.3],0x9aa5a8);
  const k=el.micro;poe(e,k,0xeceeee);poe(e,[k[0]+3,k[1]+4,k[2]+k[5],35,22,.4],0x59656a);poe(e,[k[0]+41,k[1]+4,k[2]+k[5],8,22,.4],0xb9c2c4);
  const q=el.geladeira,h=Math.round(q[4]*.67),vg=vid(0xb9c6cb,.38),ini=e.children.length;poe(e,[q[0]+6,0,q[2],q[3]-6,q[4],q[5]],0xaab9bf);poe(e,[q[0],2,q[2],5.9,h-2,q[5]],0xd0d7d9);poe(e,[q[0],h+1,q[2],5.9,q[4]-h-1,q[5]],0xd0d7d9);poe(e,[q[0]-1.2,h-34,q[2]+4,1.2,28,2],0x354043);poe(e,[q[0]-1.2,h+5,q[2]+4,1.2,22,2],0x354043);e.children.slice(ini,ini+3).forEach(o=>{o.userData.cheio=o.material;o.userData.vidro=o.material=vg});
 }
 const V=a=>new T.Vector3(...a),porta=p=>/^(Porta|Frente)/.test(p.nome);
 // Não abrem junto com a vizinha: no canto, uma porta passa na frente da outra.
 const presa=p=>p.mod==='Aéreo do canto'&&p.nome==='Porta esquerda'||p.mod==='Pia'&&p.nome==='Porta esquerda'&&!M.med.BL;
 const abreAng=p=>p.canto2&&(p.mod==='Pia')===(p.nome==='Porta esquerda')?1.92:1.5; // as duas do canto abrem 110°: a 86 as pontas se batem
 function vazada(g,p){ // chapa em pé com a janela ou o furo do cano abertos
  if(p.janela&&p.box[5]<2){const [x,y,z,w,h,e]=p.box,[jx,jy,,jw,jh]=p.janela,s=new T.Shape(),v=new T.Path(),r=(c,x,y,w,h)=>c.moveTo(x,y).lineTo(x+w,y).lineTo(x+w,y+h).lineTo(x,y+h).closePath();r(s,x,y,w,h);r(v,jx,jy,jw,jh);s.holes.push(v);const geo=new T.ExtrudeGeometry(s,{depth:e,bevelEnabled:false});geo.translate(0,0,z);const o=new T.Mesh(geo,liso[p.mat]);g.add(o);return o}
  const [x,y,z,e,h,w]=p.box,j=p.janela,s=new T.Shape(),v=new T.Path(),ret=(c,y,z,h,w)=>c.moveTo(-z,y).lineTo(-z-w,y).lineTo(-z-w,y+h).lineTo(-z,y+h).closePath();ret(s,y,z,h,w);if(j)ret(v,j[1],j[2],j[4],j[5]);else v.absarc(-p.cano[1],p.cano[0],p.cano[2],0,Math.PI*2,true);s.holes.push(v);
  const geo=new T.ExtrudeGeometry(s,{depth:e,bevelEnabled:false});geo.rotateY(Math.PI/2);geo.translate(x,0,0);const o=new T.Mesh(geo,liso[p.mat]);g.add(o);return o;
 }
 function mostra(m){
  M=m;din.clear();ambiente();liso.moldura.color.set({frape:0x8c857f,branco:0xf1eee6,madeira:0xa8927a}[m.cfg.cor]);liso.moldura.emissive.set({frape:0x8c857f,branco:0,madeira:0x4a3c2c}[m.cfg.cor]);
  pecas=m.pecas.map(p=>{
   const g=new T.Group();g.matrixAutoUpdate=false;const o=p.janela||p.cano?vazada(g,p):poe(g,p.box,liso[p.mat]);o.userData.p=p;if(!cpu){const l=new T.LineSegments(p.janela||p.cano?new T.EdgesGeometry(o.geometry,30):arestas,traco);l.position.copy(o.position);l.scale.copy(o.scale);g.add(l);g.l=l}
   din.add(g);const b=p.box,c=V([b[0]+b[3]/2,b[1]+b[4]/2,b[2]+b[5]/2]);let abre=V(p.fr);
   if(porta(p))abre.multiplyScalar(26);else if(p.mat==='moldura'||p.mod==='Réguas dos aéreos'){abre.multiplyScalar(13);if(p.para)abre.addScaledVector(V(p.para),-13)}else abre.set(0,0,0);if(p.mat==='tira')abre.set(0,0,0);
   let eixo=null;if(p.sobe){const a=V([0,1,2].map(k=>Math.abs(p.pos.U[k]))),iw=p.fr.findIndex(Boolean),q=[c.x,b[1]+b[4],c.z];q[iw]=p.fr[iw]>0?b[iw]+b[iw+3]:b[iw];eixo={c:V(q),a,s:a.clone().cross(V([0,-1,0])).dot(V(p.fr))>0?1:-1}}
   else if(/^Porta/.test(p.nome)&&p.dob){const iu=p.pos.U.findIndex(Boolean),iw=p.fr.findIndex(Boolean),q=[c.x,c.y,c.z];q[iu]=p.dob<0?b[iu]:b[iu]+b[iu+3];q[iw]=p.fr[iw]>0?b[iw]+b[iw+3]:b[iw];
    // gira para fora: o lado livre vai no sentido da frente
    const livre=[0,0,0];livre[iu]=-p.dob;const s=new T.Vector3(0,1,0).cross(V(livre)).dot(V(p.fr))>0?1:-1;eixo={c:V(q),a:V([0,1,0]),s}}
   return {p,g,o,c,abre,eixo};
  });
  // cabeças de parafuso à vista, em rosa e maiores que o real, presas à peça delas
  rosas=expostos(m,PEDRA).map(e=>{const x=pecas.find(q=>q.p===e.dono),k=e.dir.findIndex(Boolean),o=new T.Mesh(new T.CylinderGeometry(1.1,1.1,.4,cpu?6:14),rosa);if(!k)o.rotation.z=Math.PI/2;if(k===2)o.rotation.x=Math.PI/2;o.position.set(...e.cab.map((v,i)=>v-e.dir[i]*.1));x?.g.add(o);return o});
  cortes=paraCortar(m).map(p=>{const g=new T.Group();for(const b of ladoDoCorte(p))poe(g,b,verm);din.add(g);return {p,g}});
  ferr=m.ferr.map(f=>{
   let o,c;if(f.box){o=new T.Group();for(const q of f.tipo==='cantoneira'?abas(f,m.pecas):[f.box])poe(o,q,fm[f.tipo]);const b=f.box;c=[b[0]+b[3]/2,b[1]+b[4]/2,b[2]+b[5]/2]}
   else{o=new T.Group();const q=new T.Mesh(new T.CylinderGeometry(f.d/2,f.d/2,f.comp,cpu?6:10),fm[f.tipo]);if(f.eixo==='x')q.rotation.z=Math.PI/2;if(f.eixo==='z')q.rotation.x=Math.PI/2;q.position.set(...f.c);o.add(q);c=f.c}
   o.matrixAutoUpdate=false;din.add(o);
   // puxador anda com a porta dele
   let dono=null;if(f.tipo==='puxador')dono=pecas.filter(x=>x.p.mod===f.mod&&porta(x.p)).sort((a,b)=>a.c.distanceTo(V(c))-b.c.distanceTo(V(c))).find(x=>{const iu=x.p.pos.U.findIndex(Boolean);return Math.abs(x.c.getComponent(iu)-c[iu])<1})||null;
   return {f,o,c,dono};
  });
 }
 const I=new T.Matrix4(),rosa=new T.MeshBasicMaterial({color:0xff1fa2});let rosas=[];
 function matriz(x,u){
  const mt=I.clone(),ab=passeio?x.ab||0:u.aberto;if(ab&&(passeio||!(presa(x.p)&&!u.iso))){
   if(x.eixo)mt.multiply(new T.Matrix4().makeTranslation(x.eixo.c)).multiply(new T.Matrix4().makeRotationAxis(x.eixo.a,x.eixo.s*ab*(passeio&&x.p.limite?1.5:abreAng(x.p)))).multiply(new T.Matrix4().makeTranslation(x.eixo.c.clone().negate()));
   else if(/gaveta|^Frente/.test(x.p.nome)){const n=+(x.p.nome.match(/\d/)?.[0]||1);mt.makeTranslation(V(x.p.fr).multiplyScalar(ab*(passeio?42:x.p.mod==='Temperos'?34:12+9*(n-1))))}
  }
  return mt;
 }
 function desloca(x,u,i){
  const d=x.abre.clone().multiplyScalar(u.separa);
  if(u.iso&&u.separa&&x.p.mat!=='moldura'){const cs=pecas.filter(q=>q.p.mod===u.iso),m0=cs.reduce((a,q)=>a.add(q.c),new T.Vector3()).divideScalar(cs.length),v=x.c.clone().sub(m0),q=V(x.p.fr);d.copy(v).multiplyScalar(.55*u.separa).addScaledVector(q,porta(x.p)?14*u.separa:0)}
  if(u.ch&&i===u.passo-1){const v=u.ets[i].grupos?.find(([f])=>f(x.p))?.[1],e={c:[0,34,0],b:[0,-30,0],d:[36,0,36]}[v];if(e)d.addScaledVector(V(e),u.ch);else d.addScaledVector(V(x.p.fr),70*u.ch).y+=porta(x.p)?0:22*u.ch}
  return d;
 }
 function desenha(u){
  if(!M)return;ult=u;if(passeio)u={...u,ver:{...u.ver,raio:false,portas:true,moldura:true,aereos:true,balcoes:true,granito:true,aparar:false,parafusos:passeio.ferr,cantos:passeio.ferr},iso:'',aberto:0,separa:0,sel:null};const {ver,iso}=u,toda=!iso,corte=ver.aparar&&toda&&u.passo===u.ets.length&&!u.separa&&!u.aberto,raioX=ver.raio||corte;
  const vis=new Map();
  for(const x of pecas){
   const {p}=x,i=u.ets.findIndex(e=>e.sel(p)),g=x.g;
   let v=i<u.passo&&(toda?(p.grupo==='balcao'?ver.balcoes:p.grupo==='aereo'?ver.aereos:ver.moldura):p.mod===iso);if(porta(p)&&!ver.portas)v=false;if(toda&&!ver.portas&&/^(Frente|Fechamento|Vista)/.test(p.nome))v=false;
   const alvoC=corte&&(p.aparar||p.janela);if(corte)v=!!alvoC||!porta(p);
   g.visible=v;vis.set(p,v);x.o.material=u.sel===p?marca:alvoC?laranja:corte?raio.caixa:(raioX?raio:liso)[p.mat];const mt=matriz(x,u),d=desloca(x,u,i);x.m=new T.Matrix4().makeTranslation(d).multiply(mt);g.matrix.copy(x.m);g.matrixWorldNeedsUpdate=true;
  }
  for(const c of cortes)c.g.visible=corte;
  for(const o of rosas)o.visible=!corte&&ver.parafusos&&u.passo===u.ets.length;
  const mostraF=raioX||iso;
  for(const x of ferr){
   const {f,o}=x;let v,m0=I;
   if(f.tipo==='puxador'){v=x.dono&&vis.get(x.dono.p);if(x.dono)m0=x.dono.m}
   else{const viz=toda&&u.passo<u.ets.length?f.passo===u.passo-1:f.grupo==='moldura'?(toda?ver.moldura&&u.passo===u.ets.length:f.mod===iso):toda?(f.grupo==='balcao'?ver.balcoes:ver.aereos)&&u.passo===u.ets.length:f.mod===iso&&u.passo===u.ets.length;v=mostraF&&viz&&!u.separa&&!u.aberto&&(raioX||['dobradica','cantoneira','trilho','comprar','pistao'].includes(f.tipo));if(f.tipo==='dobradica'&&!ver.portas)v=false;if(f.tipo==='cantoneira')v=ver.cantos&&viz&&!u.separa}
   if(corte)v=false;o.visible=!!v;o.matrix.copy(m0);o.matrixWorldNeedsUpdate=true;
  }
  const at=k=>{const i=u.ets.findIndex(e=>e.extra===k);return i<0||i<u.passo};
  amb.torneira.visible=toda&&ver.balcoes&&!raioX&&at('granito');amb.granito.visible=amb.torneira.visible&&ver.granito;amb.eletros.visible=toda&&!raioX&&at('eletros');amb.pes.visible=toda&&ver.balcoes;if(toda)for(const o of amb.pes.children)o.visible=u.ets.findIndex(e=>e.sel({mod:o.userData.mod,nome:'Base'}))<u.passo;amb.rodape.visible=toda&&ver.balcoes&&!raioX&&at('rodape');
  amb.eletros.children.forEach(o=>o.visible=true);
  for(const k of ['chao','fundo'])amb[k].visible=toda;amb.fundo.visible=toda&&Math.cos(giro)>-.05;amb.fios.visible=amb.fundo.visible&&u.passo===u.ets.length;amb.esq.visible=toda&&Math.sin(giro)>-.03;amb.dir.visible=toda&&Math.sin(giro)<.03;amb.pontos.visible=raioX&&amb.esq.visible;
  amb.anda.visible=!!passeio;for(const o of amb.eletros.children)if(o.userData.vidro)o.material=passeio?o.userData.cheio:o.userData.vidro;if(passeio){for(const k of ['fundo','esq','dir','fios'])amb[k].visible=true;if(!passeio.ferr)for(const x of ferr)if(x.f.tipo==='trilho'){const g=pecas.find(q=>q.p.mod===x.f.mod&&/^Lateral/.test(q.p.nome));x.o.visible=!!g?.g.visible}return}
  if(foco!==iso){foco=iso;centra(iso)}
  logo();
 }
 function centra(iso){
  esc=1;pan.set(0,0);
  if(!iso){giro=.2;alto=.27;alvo.set(142,128,60);tam=[368,325]}
  else{const x=M.mods.find(x=>x.chave===iso),ps=pecas.filter(q=>q.p.mod===iso),bb=new T.Box3();for(const q of ps){const b=q.p.box;bb.expandByPoint(V([b[0],b[1],b[2]]));bb.expandByPoint(V([b[0]+b[3],b[1]+b[4],b[2]+b[5]]))}
   bb.getCenter(alvo);const s=bb.getSize(new T.Vector3()),d=s.length()*1.12;tam=[d,d*.86];giro=(x.frente[0]>0?Math.PI/2:x.frente[0]<0?-Math.PI/2:0)+(x.frente[0]>0?-.5:.5);alto=.32}
 }
 function pinta(){
  const w=area.clientWidth,h=area.clientHeight;if(!w||!h||!M||!ult||passeio)return;
  r.setSize(w,h,false);const k=Math.max(tam[1]*(1+.25*ult.separa)/h,tam[0]*(1+.2*ult.separa)/w)/esc;Object.assign(cam,{left:-w*k/2,right:w*k/2,top:h*k/2,bottom:-h*k/2});cam.updateProjectionMatrix();
  cam.position.copy(alvo).addScaledVector(new T.Vector3(Math.sin(giro)*Math.cos(alto),Math.sin(alto),Math.cos(giro)*Math.cos(alto)),900);cam.lookAt(alvo);cam.updateMatrixWorld();
  cam.position.addScaledVector(new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),-pan.x*k).addScaledVector(new T.Vector3().setFromMatrixColumn(cam.matrixWorld,1),pan.y*k);cam.updateMatrixWorld();
  r.render(S,cam);cotas(w,h);if(cortes[0]?.g.visible)numeros(w,h);else tomadas(w,h);
 }
 function numeros(w,h){
  cot.setAttribute('viewBox',`0 0 ${w} ${h}`);const ja=[];cot.insertAdjacentHTML('beforeend',cortes.map(({p},i)=>{const b=p.janela||p.box,v=V([b[0]+b[3]/2,b[1]+b[4]/2,b[2]+b[5]/2]).project(cam),x=(v.x+1)*w/2;let y=(1-v.y)*h/2;for(let n=0;n<4&&ja.some(q=>Math.hypot(q[0]-x,q[1]-y)<25);n++)y+=13;ja.push([x,y]);return `<circle cx="${x}" cy="${y}" r="12" fill="#203e38" stroke="#fffefb" stroke-width="2"/><text x="${x}" y="${y+4.6}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${i+1}</text>`}).join(''));
 }
 // Tomadas que existem, por cima do 3D.
 function tomadas(w,h){
  if(!ult.ver.tomadas||ult.iso||ult.separa||ult.passo<ult.ets.length)return;
  const onde={Pia:(c,y)=>[.6,y,c],Fundo:(c,y)=>[c,y,.6],Geladeira:(c,y)=>[284.4,y,c]},vis={Pia:amb.esq,Fundo:amb.fundo,Geladeira:amb.dir},pj=p=>{const v=V(p).project(cam);return [(v.x+1)*w/2,(1-v.y)*h/2]};
  cot.setAttribute('viewBox',`0 0 ${w} ${h}`);cot.insertAdjacentHTML('beforeend',TOMADAS.filter(e=>vis[e.parede].visible).map(e=>{const [x,y]=pj(onde[e.parede](e.canto,e.chao)),q=M.med.cookE&&!M.med.abre?0:e.canaleta,a=e.larg>8?13:9,b=e.larg>8?9:12,m=e.curto.length*3.6+4;
   return (q?`<path d="M${pj(onde[e.parede](q[0],q[1]))}L${pj(onde[e.parede](q[0],q[2]))}" stroke="#b3261e" stroke-width="3" stroke-opacity=".6"/>`:'')+`<rect x="${x-a}" y="${y-b}" width="${2*a}" height="${2*b}" rx="3" fill="#b3261e" stroke="#fffefb" stroke-width="1.6"/><path d="M${x-3} ${y-3.5}v7m6-7v7" stroke="#fffefb" stroke-width="2" stroke-linecap="round"/><text x="${Math.max(m,Math.min(w-m,x))}" y="${y+b+13}" text-anchor="middle" font-size="12" font-weight="700" fill="#b3261e" stroke="#fffefb" stroke-width="3.5" paint-order="stroke">${M.med.cookE&&e.notaEsq?'Bancada':e.curto}</text>`}).join(''));
  const nv=amb.fundo.visible?M.obra.novas:[];if(!nv.length)return;
  cot.insertAdjacentHTML('beforeend',nv.map(e=>{const [x,y]=pj([e.canto,e.chao,3.5]),a=e.larg>8?12:8,b=e.larg>8?8:11,k=e.curto.length*3.6+4;
   return `<path d="M${e.fio.map(([u,v])=>pj([u,v,1])).join('L')}" fill="none" stroke="#1f6fb5" stroke-width="3" stroke-opacity=".75"/><rect x="${x-a}" y="${y-b}" width="${2*a}" height="${2*b}" rx="3" fill="#1f6fb5" stroke="#fffefb" stroke-width="1.6"/><path d="M${x-3} ${y-3.5}v7m6-7v7" stroke="#fffefb" stroke-width="2" stroke-linecap="round"/><text x="${Math.max(k,Math.min(w-k,x))}" y="${y-b-5}" text-anchor="middle" font-size="12" font-weight="700" fill="#1f6fb5" stroke="#fffefb" stroke-width="3.5" paint-order="stroke">${e.curto}</text>`}).join('')+`<text x="10" y="${h-56}" font-size="12" font-weight="700" stroke="#fffefb" stroke-width="3.5" paint-order="stroke"><tspan fill="#b3261e">Vermelha: já existe</tspan><tspan fill="#1f6fb5"> · Azul: a fazer</tspan></text>`);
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
  if(!ult.iso&&ult.ver.aereos){const m=M.med;linha([106,87,59],[106,m.yn,59],num(m.yn-87),'#a4570c');linha([m.cookX+27.5,87,50],[m.cookX+27.5,m.yd,50],num(m.yd-87),'#a4570c');linha([60,m.y1+m.t,30],[60,M.cfg.teto,30],num(m.ft),'#a4570c')}
  cot.setAttribute('viewBox',`0 0 ${w} ${h}`);cot.innerHTML=li+`<g fill="#fff" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="650">${tx}</g>`;
 }
  // ---------- andar pela cozinha
 function anda(tela,fim){
  const olho=new T.PerspectiveCamera(68,1,1.5,1500),abertos=new Set(),movel=x=>/^Porta/.test(x.p.nome)&&x.eixo&&!x.p.sobe||/gaveta/i.test(x.p.nome)&&x.p.mat!=='tira'||x.p.nome==='Frente do temperos',grupo=x=>/^Porta/.test(x.p.nome)?[x]:pecas.filter(q=>q.p.mod===x.p.mod&&movel(q)&&!/^Porta/.test(q.p.nome)&&(x.p.mod==='Temperos'||q.p.nome.match(/\d/)?.[0]===x.p.nome.match(/\d/)?.[0]));
  passeio={cam:olho,ferr:false};for(const x of pecas){x.ab=0;x.vaiA=0}
  const el=M.eletros,fixas=[...PEDRA,el.depurador,el.micro,el.geladeira];let caixas=[],refaz=()=>{caixas=[...fixas,...pecas.filter(x=>!x.vaiA).map(x=>x.p.box)]};refaz();
  const poeAb=(xs,v)=>{for(const x of xs)x.vaiA=v;refaz()},u=ult;desenha(u);
  return andar(tela,area,{T,canvas,cam:olho,caixas:()=>caixas,
   aplica(){const w=area.clientWidth,h=area.clientHeight;if(!w||!h)return;r.setSize(w,h,false);olho.aspect=w/h;olho.fov=w<h?74:58;olho.updateProjectionMatrix();olho.updateMatrixWorld();cot.innerHTML='';r.render(S,olho)},
   anima(dt){let m=false;for(const x of pecas)if(x.ab!==x.vaiA){const d=dt/.55;x.ab=x.vaiA>x.ab?Math.min(x.vaiA,x.ab+d):Math.max(x.vaiA,x.ab-d);m=true}if(m)desenha(ult);return m},
   tudo(v){poeAb(pecas.filter(x=>movel(x)&&!(v&&presa(x.p))),v?1:0)},ferragens(v){passeio.ferr=v;desenha(ult)},
   toca(x,y){const ray=new T.Raycaster();S.updateMatrixWorld();ray.setFromCamera(new T.Vector2(x*2-1,1-y*2),olho);
    const t=ray.intersectObjects(pecas.filter(q=>q.g.visible).map(q=>q.o).concat(amb.granito.children,ferr.filter(f=>f.f.tipo==='puxador'&&f.o.visible).flatMap(f=>f.o.children)),false)[0]?.object;if(!t)return'';
    const q=pecas.find(q=>q.o===t)||ferr.find(f=>f.o.children.includes(t))?.dono;if(!q)return'Bancada de granito, 20 mm, a 87 cm do chão';
    if(movel(q)){const v=q.vaiA?0:1;poeAb(grupo(q),v);if(/^Porta/.test(q.p.nome)||v)return`${q.p.mod}: ${q.p.nome.toLowerCase()}`;return''}
    return `${q.p.nome}, ${q.p.mod}: ${num(q.p.C)} × ${num(q.p.L)} × ${q.p.esp} mm`}
  },()=>{passeio=null;for(const x of pecas)x.ab=x.vaiA=0;fim()});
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
  const h=ray.intersectObjects(pecas.filter(q=>q.g.visible&&(!cortes[0]?.g.visible||q.p.aparar||q.p.janela)).map(q=>q.o),false).map(q=>q.object.userData.p).filter((p,i,l)=>l.indexOf(p)===i),k=Math.round(x*14)+'/'+Math.round(y*14);
  vez=k===onde&&ult.ver.raio?vez+1:0;onde=k;if(h.length)toque(h[vez%h.length]);
 };
 canvas.oncontextmenu=e=>e.preventDefault();canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0012));logo()},{passive:false});
 return {mostra,desenha,anda,viraCorte(){centra('');giro=-.42;alto=.2;esc=.9;pan.set(-14,0)},centra(){centra(ult?.iso||'');ult&&desenha(ult)},zoom(k){zoom(k);logo()}};
}
if(menu)setup();
