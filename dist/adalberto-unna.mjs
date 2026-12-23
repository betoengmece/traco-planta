import {cpuView} from './cpu-view.mjs';
import {cria as criaRaio} from './raiox12.mjs?v=3';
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
 #uKitchen #uTabs{padding-bottom:0}#uKitchen #uTabs button{flex:1}#uKitchen .uright p{font-size:13px}#uKitchen .uright b{color:#184e42}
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
 #uKitchen .uview{overflow:hidden;user-select:none;-webkit-user-select:none}#uKitchen #uCotas{position:absolute;inset:0;pointer-events:none}
 #uKitchen .uview.ufull{position:fixed;inset:0;width:100%;height:100%;z-index:9;background:#eeeee8}#uKitchen .ufs{position:absolute;right:10px;top:10px;display:flex;gap:6px}#uKitchen .uflat:not(.ufull) .ufs{top:auto;right:auto;bottom:10px;left:10px}#uKitchen .ufs button{height:40px;box-shadow:0 1px 4px #0003}#uKitchen .uview:not(.ufull) .uonly{display:none}
 #uKitchen .uzoom{position:absolute;right:10px;bottom:10px;display:flex;gap:6px}#uKitchen .uzoom button{width:40px;height:40px;padding:0;font-size:20px;line-height:1;box-shadow:0 1px 4px #0003}
 @media(max-width:800px){#uKitchen #uTabs button{flex:1 0 30%}#uKitchen .ulayout{display:block}#uKitchen .uview{height:min(95vw,48dvh)}#uKitchen .ubar{padding:8px;gap:4px}#uKitchen button{padding:8px;font-size:12px}#uKitchen h2{font-size:16px}}
 `;
 document.head.append(css);
 const btn=document.createElement('button');btn.id='uShow';btn.textContent='Cozinhas · 12';menu.prepend(btn);
 new MutationObserver(()=>{if(!menu.contains(btn))menu.prepend(btn);}).observe(menu,{childList:true});
 const dialog=document.createElement('dialog');dialog.id='uKitchen';dialog.setAttribute('aria-label','Cozinha em U da Casa Adalberto');
 const list=[["1 × Canto Unna","95 × 50 × 86,2","https://www.leroymerlin.com.br/balcao-canto-reto-1-porta-unna-poliman_1571484682"],["2 × Balcão Unna","80 × 50 × 84","https://www.madeiramadeira.com.br/balcao-2-portas-80cm-sem-tampo-para-pia-ou-cooktop-unna-cor-branco-poliman-895751455.html?seller=8254"],["1 × Apoio Unna","41 × 50 × 86","https://www.magazineluiza.com.br/balcao-com-tampo-1-porta-41cm-unna-poliman/p/jgfd8c7h0g/mo/otmo/?seller_id=multiloja"],["2 × Aéreo Unna gris","80 × 31 × 76","https://www.leroymerlin.com.br/armario-aereo-unna-2-portas-80cm-poliman-moveis_1572687273"],["Fabrinox PSD800","80 × 52","https://fabrinox.com.br/produtos/pia-de-aco-inox-pdl2000-6/"],["Fischer 26342","55 × 46 × 11,8","https://www.fischer.com.br/media/amasty/amfile/attach/CZ4tAjgvLgh6LpXnPd3FNmId6qVl06wG.pdf#page=10"],["Panasonic BT41PD1","60 × 75,9 × 180","https://pt.scribd.com/document/855085706/NR-BT41PD1XA-240210-094520"]];
 const catalog=[["2 × Canto reversível","94 × 55 × 84","https://www.madesa.com/products/balcao-de-canto-94-x-55-cm-100-mdf-1-porta-com-tampo-branco-preto-acordes-madesa?variant=42128233693287"],["2 × Duas portas","80 × 52 × 84","https://www.madesa.com/products/balcao-100-mdf-80-cm-2-portas-branco-preto-acordes-madesa"],["1 × Dois gavetões","80 × 52 × 84","https://www.madesa.com/products/balcao-mdf-80cm-2-gavetas-branco-preto-acordes-madesa"],["1 × Torre quente","70 × 52 × 210","https://www.madesa.com/products/torre-quente-100-mdf-70-cm-para-2-fornos-branco-preto-acordes-madesa"]];
 const catalog3=[["1 × Pia · 2 portas","80 × 52 × 84","https://www.madesa.com/products/balcao-100-mdf-80-cm-2-portas-branco-preto-acordes-madesa","442,00"],["2 × Canto reversível","94 × 55 × 84","https://www.madesa.com/products/balcao-de-canto-94-x-55-cm-100-mdf-1-porta-com-tampo-branco-preto-acordes-madesa?variant=42128233693287","1.071,00"],["1 × Gabinete 120 · cooktop","120 × 52 × 81","https://www.madesa.com/products/balcao-gabinete-pia-100-mdf-120-cm-2-portas-branco-preto-acordes-madesa","467,50"],["1 × Balcão 40","40 × 52 × 84","https://www.madesa.com/products/balcao-100-mdf-40-cm-1-porta-branco-preto-acordes-madesa","348,50"]];
 const row=([name,size,url])=>'<div class="uitem"><a target="_blank" rel="noopener noreferrer" href="'+url+'">'+name+'</a><span>'+size+'</span></div>';
 const info2=`<b>Cozinha · 5 balcões</b><p>Madesa Acordes · L × P × A em cm</p>
 ${catalog.slice(0,3).map(row).join('')}
 <p style="margin:8px 0"><b>R$ 2.635,20</b> · referência no Pix</p>
 <b>Cômodo auxiliar</b>
 ${row(catalog[3])}${row(['1 × Apoio opcional',...catalog[1].slice(1)])}
 <p style="margin:8px 0">Torre R$ 686,40 e apoio R$ 442,00.<br><b>Total com apoio · R$ 3.763,60</b></p>
 <p>Sem eletros, pia, ajustes, frete ou montagem. Preços e estoque sujeitos a mudança.</p>
 <details><summary style="cursor:pointer;padding:8px 0">Pia e eletros de referência</summary>${list.slice(4).map(row).join('')}<p>Forno e micro-ondas ilustrativos. Nicho do forno com 66,8 cm internos de largura. Conferir ventilação e medidas dos aparelhos antes da compra.</p></details>
 <p class="unote"><b>Antes da compra</b><br>Vão de 12 cm sem fechamento. A pia de 80 × 52 substitui o tampo de um balcão comum. Confirmar travessas, sifão, esgoto e guarnição da porta. Verificar recorte e afastamentos do cooktop.</p>
 <p style="margin-top:8px">Planta estimada · 280 × 245 cm e 325 × 245 cm. Simulação fixa baseada na planta original. Sem aéreos ou peças sob medida.</p>`;
 const catalog4=[["2 × Canto reto N727", "98 × 52 (59 com a régua) × 88", "https://www.kappesberg.com/balcao-de-canto-reto-celeste-kappesberg-100--mdf-1-porta-branco-98cm-1262/p", "888,76"], ["1 × 3 gavetas N734", "60 × 52 × 88", "https://www.kappesberg.com/balcao-3-gavetas-kappesberg-celeste-100--mdf-branco-60cm-2100/p", "501,77"], ["2 × 1 porta N723 · cooktop e parede oposta", "60 × 52 × 88", "https://www.kappesberg.com/balcao-celeste-kappesberg-100--mdf-1-porta-branco-60cm-1247/p", "682,24"], ["1 × 2 portas N725 · pia", "80 × 52 × 88", "https://www.kappesberg.com/balcao-celeste-kappesberg-100--mdf-2-portas-branco-80cm-1256/p", "387,02"], ["1 × Porta-condimentos N721", "20 × 52 × 88", "https://www.kappesberg.com/nicho-porta-condimentos-celeste-kappesberg-100--mdf-branco-20cm-1240/p", "305,15"]];
 const row3=([name,size,url,price])=>'<div class="uitem"><a target="_blank" rel="noopener noreferrer" href="'+url+'">'+name+'</a><span>'+size+'<br><b>R$ '+price+'</b></span></div>';
 const info3=`<b>Cozinha · 5 balcões, mais barata</b><p>Madesa Acordes branco/preto · L × P × A em cm · preços no Pix do site Madesa em 21/12/2026</p>
 ${catalog3.map(row3).join('')}
 <p style="margin:8px 0"><b>R$ 2.329,00</b> · cerca de R$ 300 a menos que o valor anotado na opção 2</p>
 <p>O canto da direita vira para a parede da porta do apoio. Assim a parede principal ganha um balcão de 120 cm com o cooktop no centro e uns 32 cm de bancada de cada lado.</p>
 <b>Cômodo auxiliar</b><p>Igual à opção 2: geladeira, torre quente e apoio opcional.</p>
 <p class="unote"><b>Antes da compra</b><br>O gabinete de 120 tem 81 cm de altura, 3 cm a menos que os outros: calçar ou regular os pés para o granito ficar nivelado. Vão de 11 cm na frente do canto direito, fechar com régua. Sem gavetas: trocar o 120 por 60 com 3 gavetas + 60 de 1 porta custa uns R$ 500 a mais.</p>
 <p style="margin-top:8px">Bancada contínua nas três paredes, mesmo comprimento da opção 2: a planta não comporta mais módulos da linha (larguras de 40, 60, 80, 120 e canto 94). Sem eletros, pia, granito, frete ou montagem. Preços e estoque sujeitos a mudança.</p>`;
 const info4=`<b>Cozinha · Kappesberg Celeste branco</b><p>Medidas da trena: fundo 285, lado da lavanderia 170, lado do apoio 166 até o batente · 100% MDF 15 mm · L × P × A em cm · preços no Pix da loja oficial em 22/12/2026</p>
 ${catalog4.map(row3).join('')}
 <p style="margin:8px 0">7 balcões: <b>R$ 2.764,94</b> no Pix, sem frete</p>
 <p><a target="_blank" rel="noopener noreferrer" href="https://www.kappesberg.com/checkout/cart/add?sku=1266&qty=2&seller=1&sku=2104&qty=1&seller=1&sku=1251&qty=2&seller=1&sku=1260&qty=1&seller=1&sku=1244&qty=1&seller=1&sc=1">Abrir o carrinho com as 7 peças</a> e calcular o frete para o CEP.</p>
 <p>Todos os balcões encostam na parede. O corpo do canto tem os mesmos 52 cm dos outros; a régua de 7 cm dele afasta o vizinho para as portas abrirem.</p>
 <p><b>Além dos balcões</b><br>Régua de MDF branco de 8 cm entre o cooktop e o canto direito · granito com 55 cm de profundidade, cerca de 2,7 m² mais frontão e saia · cuba de embutir de até 60 cm · torneira, sifão e válvula · cooktop de 4 bocas · parafusos de união, buchas e silicone</p>
 <b>Cômodo auxiliar</b><p>Igual à opção 2: geladeira, torre quente e apoio opcional.</p>
 <p class="unote"><b>Antes da compra</b><br><b>Medido na parede da pia</b> (do canto · do chão)<br>Água: 95 · 100 cm<br>Esgoto: 102 · 48 cm<br>Cuba centrada a 99 cm do canto. Recorte do esgoto no balcão a 43 cm da lateral do lado do canto.<br> Identificar os dois pontos na parede principal. Resolver a umidade antes de montar.</p>
 <p style="margin-top:8px">A profundidade da cozinha até a entrada é estimada. Aéreos ficam para depois. Preços e estoque sujeitos a mudança.</p>`;
 const catalog5=catalog4.map(item=>item[0].startsWith('2 × 1 porta')?['1 × 1 porta N723 · cooktop',item[1],item[2],'341,12']:item);
 const info5=`<b>Cozinha · Celeste com geladeira</b><p>Medidas da trena: fundo 285, lado da lavanderia 170, lado do apoio 166 até o batente · 100% MDF 15 mm · L × P × A em cm · preços no Pix da loja oficial em 22/12/2026</p>
 ${catalog5.map(row3).join('')}
 <p style="margin:8px 0">6 balcões: <b>R$ 2.423,82</b> no Pix, sem frete</p>
 <p><a target="_blank" rel="noopener noreferrer" href="https://www.kappesberg.com/checkout/cart/add?sku=1266&qty=2&seller=1&sku=2104&qty=1&seller=1&sku=1251&qty=1&seller=1&sku=1260&qty=1&seller=1&sku=1244&qty=1&seller=1&sc=1">Abrir o carrinho com as 6 peças</a> e calcular o frete para o CEP.</p>
 <p>Todos os balcões encostam na parede. O corpo do canto tem os mesmos 52 cm dos outros; a régua de 7 cm dele afasta o vizinho para as portas abrirem.</p>
 <p><b>Geladeira</b><br>Vão de 68 cm entre o canto e o batente. No desenho: 60 cm de largura, com 3 cm de um lado e 5 do outro. Uma geladeira de 70 não cabe neste arranjo.</p>
 <p><b>Além dos balcões</b><br>Régua de MDF branco de 8 cm entre o cooktop e o canto direito · granito com 55 cm de profundidade, cerca de 2,4 m² mais frontão e saia · cuba de embutir de até 60 cm · torneira, sifão e válvula · cooktop de 4 bocas · parafusos de união, buchas e silicone</p>
 <b>Cômodo auxiliar</b><p>A geladeira sai daqui e vai para a cozinha. Ficam a torre quente e o apoio opcional de 80 cm.</p>
 <p class="unote"><b>Antes da compra</b><br>Medir a geladeira e ver no manual as folgas laterais e de trás. Conferir se há tomada nessa parede. <b>Medido na parede da pia</b> (do canto · do chão)<br>Água: 95 · 100 cm<br>Esgoto: 102 · 48 cm<br>Cuba centrada a 99 cm do canto. Recorte do esgoto no balcão a 43 cm da lateral do lado do canto.<br> Identificar os dois pontos na parede principal. Resolver a umidade antes de montar.</p>
 <p style="margin-top:8px">A profundidade da cozinha até a entrada é estimada. Aéreos ficam para depois. Preços e estoque sujeitos a mudança.</p>`;
 const catalog6=[['1 × Canto reto N727',...catalog4[0].slice(1,3),'444,38'],catalog4[1],catalog5[2],['1 × 1 porta N722 · fim da bancada','40 × 52 × 88','https://www.kappesberg.com/balcao-celeste-kappesberg-100--mdf-1-porta-branco-40cm-1234/p','284,51'],...catalog4.slice(3)];
 const info6=`<b>Cozinha · Celeste em L, vão para geladeira maior</b><p>Medidas da trena: fundo 285, lado da lavanderia 170, lado do apoio 166 até o batente · 100% MDF 15 mm · L × P × A em cm · preços no Pix da loja oficial em 22/12/2026</p>
 ${catalog6.map(row3).join('')}
 <p style="margin:8px 0">6 balcões: <b>R$ 2.263,95</b> no Pix, sem frete</p>
 <p><a target="_blank" rel="noopener noreferrer" href="https://www.kappesberg.com/checkout/cart/add?sku=1266&qty=1&seller=1&sku=2104&qty=1&seller=1&sku=1251&qty=1&seller=1&sku=1260&qty=1&seller=1&sku=1244&qty=1&seller=1&sku=1238&qty=1&seller=1&sc=1">Abrir o carrinho com as 6 peças</a> e calcular o frete para o CEP.</p>
 <p>Todos os balcões encostam na parede. O corpo do canto tem os mesmos 52 cm dos outros; a régua de 7 cm dele afasta o vizinho para as portas abrirem.</p>
 <p><b>Geladeira</b><br>A parede de 166 fica sem balcão: são 111 cm livres entre a bancada e o batente. O desenho usa uma de 70 × 75 cm, com 5 cm atrás e 5 do lado da porta, e deixa 36 cm até a bancada.</p>
 <p><b>Balcão de 40 no fim</b><br>Ele fica atrás da geladeira, com acesso só por esses 36 cm. Serve para o que se usa pouco. Quanto mais larga a geladeira, menor o acesso.</p>
 <p><b>Além dos balcões</b><br>Painel de MDF branco de 27 cm depois do balcão de 40, com sarrafo na parede para apoiar o granito · granito com 55 cm de profundidade, cerca de 2,1 m² mais frontão e saia · cuba de embutir de até 60 cm · torneira, sifão e válvula · cooktop de 4 bocas · parafusos de união, buchas e silicone</p>
 <b>Cômodo auxiliar</b><p>A geladeira sai daqui e vai para a cozinha. Ficam a torre quente e o apoio opcional de 80 cm.</p>
 <p class="unote"><b>Antes da compra</b><br>Medir a geladeira e ver no manual as folgas laterais e de trás. Conferir se há tomada nessa parede. <b>Medido na parede da pia</b> (do canto · do chão)<br>Água: 95 · 100 cm<br>Esgoto: 102 · 48 cm<br>Cuba centrada a 99 cm do canto. Recorte do esgoto no balcão a 43 cm da lateral do lado do canto.<br> Identificar os dois pontos na parede principal. Resolver a umidade antes de montar.</p>
 <p style="margin-top:8px">A profundidade da cozinha até a entrada é estimada. Aéreos ficam para depois. Preços e estoque sujeitos a mudança.</p>`;
 const catalog7=[['1 × Canto reto C68-35','84 × 53,5 × 82','https://www.fenixeletromoveis.com.br/cozinha/balcoes/balcao-canto-reto-01-porta-connect-dunacristal-henn','804,00'],
['1 × 2 portas e 3 gavetas C66-35 · cooktop','120 × 51 × 82','https://www.fenixeletromoveis.com.br/piata/balcao-pia-02-gavetas-03-portas-connect-dunacristal-henn','1.509,00'],
['1 × 1 porta C62-35 · fim da bancada','40 × 51 × 82','https://www.fenixeletromoveis.com.br/produtos/balcao-01-porta-40-cm-connect-duna-cristal-10cc2/','565,00'],
['1 × 2 portas C64-35 · pia','80 × 51 × 82','https://www.lojaveneza.com.br/cozinha/cozinha-modulada/balcao/balcao-80cm-2-portas-connect-henn-dunacristal','819,00'],
['Opcional · Porta-toalha C65-23','20 × 49,5 × 67,5','https://www.fenixeletromoveis.com.br/produtos/balcao-porta-toalha-connect-duna-1pdk6/','427,00']];
 const info7=`<b>Cozinha · Henn Connect em L, Duna/Cristal</b><p>Medidas da trena: fundo 285, lado da lavanderia 170, lado do apoio 166 até o batente · 100% MDF · L × P × A em cm · preços do Catálogo Henn 2026</p>
 ${catalog7.map(row3).join('')}
 <p style="margin:8px 0">4 balcões essenciais: <b>R$ 3.697</b> no catálogo, sem tampo<br>Com o porta-toalha: <b>R$ 4.124</b></p>
 <p>Os mesmos 4 balcões à vista em lojas da internet, em 22/12/2026: R$ 1.481,77, sem frete. Com o porta-toalha: R$ 1.643,76.</p>
 <p><b>Canto</b><br>O módulo tem 84 cm e ocupa 94 na parede do fundo: o catálogo manda montar 10 cm afastado da parede lateral.</p>
 <p><b>Encaixe no fundo</b><br>94 + 120 + 40 = 254 cm. Os 31 cm restantes fecham com painel fixo, atrás da geladeira.</p>
 <p><b>Altura</b><br>82 cm mais 2,5 de granito: cerca de 85. Os pés regulam de 14,5 a 17 cm e levam a até 87.</p>
 <p><b>Geladeira</b><br>A parede de 166 fica com 111 cm livres. O desenho usa uma de 70 × 75 cm, com 36 cm até a bancada.</p>
 <p><b>Além dos balcões</b><br>Granito com 55 cm de profundidade, cerca de 2,1 m² mais frontão e saia · painel de MDF de 31 cm, com sarrafo na parede para apoiar o granito · cuba de embutir de até 60 cm · torneira, sifão e válvula · cooktop de 4 bocas · parafusos de união, buchas e silicone</p>
 <b>Cômodo auxiliar</b><p>Ficam a torre quente e o apoio opcional de 80 cm.</p>
 <p class="unote"><b>Antes da compra</b><br><b>Medido na parede da pia</b> (do canto · do chão)<br>Água: 95 · 100 cm<br>Esgoto: 102 · 48 cm<br>Cuba centrada a 93,5 cm do canto. Recorte do esgoto no balcão a 48,5 cm da lateral do lado do canto.<br> Resolver a umidade antes de montar.</p>`;
 const info8=`<b>Cozinha · Sob medida em L, branco e grafite</b><p>Medidas da trena: fundo 285, lado da lavanderia 170, lado do apoio 166 até o batente · MDF 15 mm · L × P × A em cm, com pés e sem granito</p>
 <div class="uitem">1 × Canto · 1 porta<span>103 × 56,5 × 85</span></div>
 <div class="uitem">1 × Cooktop · 3 gavetas e 3 portas<span>180 × 56,5 × 85</span></div>
 <div class="uitem">1 × Pia · 2 portas, sem fundo<span>90 × 56,5 × 85</span></div>
 <p style="margin:8px 0">Orçamento Corte Cloud nº 24883973, central Modullar, em 22/12/2026: <b>R$ 1.665,28</b><br>Materiais R$ 1.185,98 · corte e fita R$ 479,30</p>
 <p>Só as peças cortadas e com fita. Preços marcados pelo site como desatualizados: confirmar com a central.</p>
 <p><b>Fora do orçamento</b><br>Dobradiças, 3 pares de corrediças de 45 cm, puxadores, pés e parafusos · furação e montagem · embalagem e frete ou retirada em Cascavel · granito, cuba e cooktop</p>
 <p><b>Encaixe no fundo</b><br>103 + 180 = 283 cm. Sobram 2 cm de folga na ponta direita para parede fora de esquadro.</p>
 <p><b>Encaixe na pia</b><br>Fechamento de 7 cm junto ao canto e módulo de 63,5 a 153,5 cm. Sobram 16,5 cm até o vão da porta.</p>
 <p><b>Granito</b><br>58 cm de profundidade, cerca de 2,2 m² mais frontão e saia. Bancada a cerca de 87,5 cm do chão.</p>
 <p><b>Porta atrás da geladeira</b><br>A parede de 166 fica com 108 cm livres. Com a geladeira de 70 do desenho sobram 33 cm até a bancada, e a última porta, de 45, abre só em parte. Com uma de 60 sobram 43 cm e ela abre quase toda.</p>
 <details><summary style="cursor:pointer;padding:8px 0"><b>Lista das 51 peças</b></summary><p>Em cm. Sem cor indicada: branco.</p><p style="margin-top:8px"><b>Canto</b></p><div class="uitem">2 laterais<span>70 × 55</span></div><div class="uitem">1 base<span>100 × 55</span></div><div class="uitem">2 travessas<span>100 × 8</span></div><div class="uitem">1 prateleira<span>100 × 45</span></div><div class="uitem">1 fundo 6 mm<span>93 × 69</span></div><div class="uitem">1 porta grafite<span>69,4 × 41,2</span></div><div class="uitem">1 montante grafite<span>69,4 × 10</span></div><p style="margin-top:8px"><b>Cooktop</b></p><div class="uitem">2 laterais<span>70 × 55</span></div><div class="uitem">1 base<span>177 × 55</span></div><div class="uitem">2 travessas<span>177 × 8</span></div><div class="uitem">2 divisórias<span>67 × 53,5</span></div><div class="uitem">1 prateleira<span>88,3 × 45</span></div><div class="uitem">1 prateleira<span>42,5 × 45</span></div><div class="uitem">1 fundo 6 mm<span>179 × 69</span></div><div class="uitem">3 portas grafite<span>69,4 × 44,7</span></div><div class="uitem">3 frentes de gaveta grafite<span>44,7 × 22,9</span></div><div class="uitem">3 fundos de gaveta grafite<span>42 × 37,1</span></div><div class="uitem">6 laterais de gaveta grafite<span>45 × 15</span></div><div class="uitem">3 frentes internas grafite<span>37,1 × 15</span></div><div class="uitem">3 traseiras de gaveta<span>37,1 × 15</span></div><p style="margin-top:8px"><b>Pia</b></p><div class="uitem">1 lateral<span>70 × 55</span></div><div class="uitem">1 lateral grafite<span>70 × 55</span></div><div class="uitem">1 base<span>87 × 55</span></div><div class="uitem">3 travessas<span>87 × 8</span></div><div class="uitem">2 portas grafite<span>69,4 × 44,7</span></div><div class="uitem">1 fechamento grafite<span>69,4 × 7</span></div><p style="margin-top:8px"><b>Rodapés</b></p><div class="uitem">1 grafite<span>231,5 × 14</span></div><div class="uitem">1 grafite<span>100,5 × 14</span></div></details>
 <b>Cômodo auxiliar</b><p>Ficam a torre quente e o apoio opcional de 80 cm.</p>
 <p class="unote"><b>Antes de autorizar</b><br>Medir as paredes de novo. Escolher cooktop e cuba: o recorte pode mudar a travessa da frente.<br><b>Medido na parede da pia</b> (do canto · do chão)<br>Água: 95 · 100 cm<br>Esgoto: 102 · 48 cm<br>Os dois caem dentro do módulo da pia, que não tem fundo. Resolver a umidade antes de montar.</p>`;
 const info9=`<b>Allure em U · Linea Brasil</b><p>5 balcões • 100% MDF • Jequitibá / Gris Fosco<br>52 cm de profundidade e 89 cm de altura com tampo. Preços no Pix em 23/12/2026.</p>
<div class="uitem"><a target="_blank" rel="noopener" href="https://www.lojasmm.com/balcao-linea-allure-canto-com-tampo/p">2 × canto 93 cm ↗</a><span>R$ 879,80</span></div>
<div class="uitem"><a target="_blank" rel="noopener" href="https://www.lojasmm.com/balcao-linea-allure-80cm-c-tampo/p">2 × duas portas 80 cm ↗</a><span>R$ 839,80</span></div>
<div class="uitem"><a target="_blank" rel="noopener" href="https://www.lojasmm.com/balcao-1-porta-1-gaveta-allure-linea-brasil-80cm-100--mdf/p">1 × porta e gaveta 80 cm ↗</a><span>R$ 519,90</span></div>
<div class="uitem"><b>Total sem frete</b><b>R$ 2.239,50</b></div>
<p><b>Entrega em Guaíra · Lojas MM</b><br>Carrinho de 23/12/2026 · 5 balcões<br><b>Frete de R$ 422,75 • até 6 dias úteis</b> após confirmação do pagamento. A página do canto indicou até 9 dias úteis avulso. Ambos cabem em janeiro de 2027 se comprar agora. Reconfirmar ao pedir.</p>
<div class="uitem">Total do carrinho com frete<b>R$ 2.780,11</b></div>
<div class="uitem">Estimativa no Pix com frete<b>R$ 2.662,25</b></div>
<p>O Pix considera os preços individuais anunciados. Desconto sujeito a confirmação no pagamento.</p>
<p><b>Encaixe</b><br>Fundo de 285 cm com 93 + 80 + vão de 19 + 93. Folgas previstas de 5 cm nas duas viradas. Restam 33 cm até a porta da lavanderia e 29 até a do apoio. Geladeira e fornos no apoio.</p>
<p><b>Pia do lado da lavanderia</b><br>Entre 57 e 137 cm do canto, com centro em 97. Água a 95 cm e 100 cm do piso, acima do tampo. Esgoto a 102 cm e 48 cm do piso.</p>
<p class="unote"><b>Simulação de encaixe</b><br>Os balcões de duas portas vêm com tampo e prateleira. Confirmar recortes, travessas, vedação, ventilação e abertura dos cantos com o montador. Cuba e cooktop ilustrativos. Montagem, adaptações, fechamentos, cuba, eletros e móveis do apoio estão fora do total.</p>`;
 const info10=`<b>Allure MM · Geladeira na cozinha</b>
<p>Geladeira de 62 cm com reserva de <b>63 cm</b>. A torre de fornos e o apoio continuam no cômodo ao lado. Esta opção dispensa o balcão com gaveta.</p>
<b>Parede do apoio · 166 cm</b>
<div class="uitem">Profundidade do canto<span>52 cm</span></div>
<div class="uitem">Entre o canto e a geladeira<span>46 cm</span></div>
<div class="uitem">Largura reservada<span>63 cm</span></div>
<div class="uitem">Até o batente<span>5 cm</span></div>
<p><b>Passagem de 158 cm</b><br>Estimativa com geladeira de 70 cm de profundidade total, mais 5 cm atrás. Altura ilustrativa de 180 cm. Cada centímetro a mais na profundidade reduz a passagem em 1 cm.</p>
<p class="unote">Na planta, os arcos tracejados dos móveis mostram giros de 90° em separado. Com uma porta de canto estimada em 40 cm, sobram 6 cm até a geladeira fechada. Confirmar dobradiças, puxadores, ventilação e giro para retirar as gavetas da geladeira. Evitar abrir as duas portas ao mesmo tempo.</p>
<p>Fundo de 285 cm com dois cantos de 93 cm, balcão de 80 cm e vão de 19 cm. Na lavanderia, folga de 5 cm na virada e 33 cm até o batente.</p>
<p><b>Pia do lado da lavanderia</b><br>Entre 57 e 137 cm do canto, com centro em 97. Água a 95 cm e 100 cm do piso, acima do tampo. Esgoto a 102 cm e 48 cm do piso.</p>
<b>4 balcões · Linea Brasil · 100% MDF</b><p>Jequitibá / Gris Fosco • 52 cm de profundidade e 89 cm de altura com tampo. Valores no Pix.</p>
<div class="uitem"><a target="_blank" rel="noopener" href="https://www.lojasmm.com/balcao-linea-allure-canto-com-tampo/p">2 × canto 93 cm ↗</a><span>R$ 879,80</span></div>
<div class="uitem"><a target="_blank" rel="noopener" href="https://www.lojasmm.com/balcao-linea-allure-80cm-c-tampo/p">2 × duas portas 80 cm ↗</a><span>R$ 839,80</span></div>
<div class="uitem">Móveis<span>R$ 1.719,60</span></div>
<div class="uitem">Frete conjunto<span>R$ 388,81</span></div>
<div class="uitem">Estimativa no Pix com frete<b>R$ 2.108,41</b></div>
<p>MM em 23/12/2026 • Guaíra • Carrinho de R$ 2.198,91 com frete antes do desconto Pix. Até 6 dias úteis após confirmação do pagamento. Prazo compatível com janeiro se comprar agora. Reconfirmar preço e entrega ao pedir.</p>
<p class="unote"><b>Simulação de encaixe</b><br>Os balcões de duas portas vêm com tampo e prateleira. Confirmar recortes, travessas, vedação, ventilação e abertura dos cantos com o montador. Cuba e cooktop ilustrativos. Montagem, adaptações, fechamentos, cuba, eletros e móveis do apoio estão fora do total.</p>`;
 const info11=`<b>Planejada em U · com geladeira de 63 cm</b><p>Módulos do Corte Cloud · MDF 15 mm · corpo branco e frentes frapê · 55 cm de fundo, 70 de altura sobre pés de 15</p>
 <div class="uitem">1 × Pia · 2 portas, sem fundo<span>90 cm</span></div>
 <div class="uitem">1 × 3 gavetas e cooktop com 2 portas<span>125 cm</span></div>
 <div class="uitem">1 × Canto em L · 2 portas independentes<span>95 × 95 cm</span></div>
 <div class="uitem">Réguas de fechamento<span>4 peças</span></div>
 <div class="uitem"><b>Total na central</b><b>R$ 2.609,01</b></div>
 <p>Serviço 24887275, Modullar, 23/12/2026. Materiais R$ 1.629,21 · corte, fita e furação R$ 979,80. Já inclui dobradiças, trilhos, puxadores, parafusos e cavilhas. O site avisa que alguns preços podem estar desatualizados.</p>
 <p>Com frentes grafite e sem as réguas (serviço 24884443): R$ 2.885,32. O grafite só vende em chapa inteira.</p>
 <p><b>Fora do total</b><br>Granito, cerca de 2,4 m² · pés de 15 cm · embalagem e frete ou retirada · montagem · cuba e cooktop</p>
 <b>Parede do apoio · 166 cm</b>
 <div class="uitem">Balcão<span>95 cm</span></div><div class="uitem">Folga<span>3 cm</span></div><div class="uitem">Geladeira<span>63 cm</span></div><div class="uitem">Até o batente<span>5 cm</span></div>
 <p><b>Fundo · 285 cm</b><br>63,5 de canto fechado, 45 de gavetas, 80 de cooktop e 95 de canto em L. Sobra 1,5 cm.</p>
 <p><b>Pia</b><br>De 63,5 a 153,5 cm do canto. Água a 95 e esgoto a 102 caem dentro do módulo, que não tem fundo.</p>
 <p class="unote"><b>Bom saber</b><br>O canto perto da pia fica fechado, sem uso. A porta do canto ao lado da geladeira abre 90 graus. Gaveta e porta da pia não abrem juntas. Conferir a folga de ventilação no manual da geladeira.</p>`;
 const info12=`<b>Planejada em U · com temperos</b><p>Módulos do Corte Cloud · tudo em MDF 18 mm · 55 cm de fundo, 70 de altura sobre pés de 15</p>
 <div class="uitem"><span style="display:flex;align-items:center;gap:10px"><i style="width:54px;height:54px;border-radius:8px;background:#b7afa6;border:1px solid #9a938b"></i><b>Frapê Matt · Arauco</b></span><a href="https://arauco.com.br/produto/frape/" target="_blank" rel="noopener">Ver amostra</a></div>
 <div class="uitem"><span style="display:flex;align-items:center;gap:10px"><i style="width:54px;height:54px;border-radius:8px;background:#f6f5f1;border:1px solid #cfccc4"></i><b>Branco texturizado</b></span></div>
 <p>Frapê: frentes, réguas e as duas laterais à vista, ao lado da lavanderia e da geladeira. Branco: por dentro e nas laterais escondidas. A cor muda um pouco em cada tela, então confira numa amostra física.</p>
 <div class="uitem">1 × Pia · 2 portas, com fundo<span>90 cm</span></div>
 <div class="uitem">1 × Porta-pano<span>15 cm</span></div>
 <div class="uitem">1 × 3 gavetas e cooktop com 2 portas<span>125 cm</span></div>
 <div class="uitem">1 × Canto reto · 1 porta<span>96,5 cm</span></div>
 <div class="uitem">1 × Temperos · 2 bandejas de puxar<span>20 cm</span></div>
 <div class="uitem">Réguas soltas, em L<span>5,2 e 7 cm</span></div>
 <div class="uitem"><b>Total na central</b><b>R$ 3.066,15</b></div>
 <p>Serviço 24891055, Modullar, 23/12/2026. Materiais R$ 1.839,15 · corte, fita e furação R$ 1.227,00. Já inclui dobradiças, trilhos, puxadores, parafusos e cavilhas. O site avisa que alguns preços podem estar desatualizados.</p>
 <p>A opção 11 em 18 mm (serviço 24887753) ficou em R$ 2.509,01.</p>
 <p><b>Fora do total</b><br>Suporte cromado do porta-pano, deslizante de até 45 cm, uns R$ 40 a R$ 80 · granito, cerca de 2,5 m² · pés de 15 cm · embalagem e frete ou retirada · montagem · cuba e cooktop</p>
 <b>Parede do apoio · 166 cm</b>
 <div class="uitem">Canto fechado e régua<span>63 cm</span></div><div class="uitem">Temperos<span>20 cm</span></div><div class="uitem">Livre para a geladeira de 63<span>83 cm</span></div>
 <p><b>Fundo · 285 cm</b><br>62 de canto fechado, 45 de gavetas, 80 de cooktop e 96,5 de canto. Sobra 1,5 cm, para compensar parede fora de esquadro.</p>
 <p><b>Pia</b><br>De 62 a 152 cm do canto, depois o porta-pano até 167. A água, a 1 m do chão, sai acima do granito. O esgoto passa por um furo de 10 cm no fundo: centro a 40 cm da lateral do lado do canto e a 33 da base.</p>
 <p class="unote"><b>Bom saber</b><br>A central não fura peças com menos de 20 cm. Nos módulos de 15 e 20, a base, as travessas, as cabeceiras das bandejas e a frente do temperos vêm cortadas e com fita, para furar na montagem. A porta do canto e o temperos não abrem juntos. A porta da pia perto do canto e as gavetas também não abrem juntas. O canto perto da pia fica vazio, sem uso, e o granito precisa de apoio preso nas duas paredes.</p>
 <p class="unote"><b>Cooktop e cuba</b><br>Entre a travessa da frente e o fundo sobram 42 cm. O recorte no granito tem de caber aí: o Atlas U Top de 4 bocas cabe, com nicho de 51 × 34,5. Referência para o corte: centro a 146 cm da parede da lavanderia, de 9,5 a 44 cm da parede do fundo. Confira no gabarito. A cuba segue o mesmo limite.</p>`;
 dialog.innerHTML=`<div class="utop"><h2>Casa Adalberto · Cozinha em U</h2><button id="uClose">Fechar ×</button></div>
 <div class="ubar" id="uTabs"><button id="uOne">1 · Unna</button><button id="uTwo">2 · Acordes</button><button id="uThree">3 · Acordes 120</button><button id="uFour">4 · Celeste</button><button id="uFive">5 · Com geladeira</button><button id="uSix">6 · Em L</button><button id="uSeven">7 · Henn em L</button><button id="uEight">8 · Sob medida</button><button id="uNine">9 · Allure MM</button><button id="uTen">10 · Allure + geladeira</button><button id="uEleven">11 · Planejada em U</button><button id="uTwelve">12 · U com temperos</button></div><div class="ulayout"><div class="uleft"><div class="ubar"><button id="u3">3D</button><button id="u2">Planta</button><button id="uRoom">Cozinha</button><button id="uAux">Apoio</button><button id="uAll">Conjunto</button><button id="uAir">Aéreos</button><button id="uHeat">Cooktop</button><button id="uCota">Cotas</button><button id="uBack">Atrás da pia</button><button id="uRaio">Raio-x</button><button id="uFrente">Frentes</button><button id="uReset">Recentrar</button></div>
 <div class="uview" id="uView"><canvas id="uCanvas" hidden></canvas>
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
 <text x="29" y="195">Porta 90</text><text x="247" y="195">Porta 86</text><text x="140" y="261">Entrada · 100</text></g></svg>
<svg id="uNew" hidden viewBox="-25 -39 330 316" role="img" aria-label="Planta da cozinha Acordes e cômodo auxiliar" xmlns="http://www.w3.org/2000/svg">
<g stroke="#466456" stroke-width="4" fill="#fffdf8"><rect x="0" y="0" width="280" height="245"/><rect x="295" y="0" width="325" height="245"/></g>
<path d="M0 137.5v90M280 144.5v86M295 144.5v86M82.5 245h100M488 245h95" stroke="#fffdf8" stroke-width="6"/>
<path d="M0 227.5h90M280 230.5h-86M583 245v-95" stroke="#819690" fill="none"/>
<path d="M0 137.5a90 90 0 0 1 90 90M280 144.5a86 86 0 0 0-86 86M488 245a95 95 0 0 1 95-95" stroke="#819690" fill="none" stroke-dasharray="4 3"/>
<g fill="#dec298" stroke="#775737"><rect width="94" height="55"/><rect x="94" width="80" height="52"/><rect x="186" width="94" height="55"/><rect x="228" y="55" width="52" height="80"/><rect x="390" width="80" height="52"/></g>
<rect x="174" width="12" height="52" fill="#ffcf85" stroke="#bb7117" stroke-dasharray="3 2"/>
<g fill="#c4d9db" stroke="#53747c"><rect y="55" width="52" height="80"/><rect x="9" y="93" width="34" height="36" rx="4" fill="#96b5bb"/><rect x="315" y="5" width="60" height="75.9"/><rect x="470" width="70" height="52" fill="#9ab4aa"/></g>
<g id="uHob"><rect x="106.5" y="3" width="55" height="46" fill="#263735" rx="3"/><g stroke="white" fill="none"><circle cx="120" cy="16" r="8"/><circle cx="148" cy="16" r="8"/><circle cx="120" cy="35" r="8"/><circle cx="148" cy="35" r="8"/></g></g>
<g fill="#25463e" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="600">
<text x="140" y="-23" font-size="12">Cozinha · 280 cm</text><text x="457" y="-23" font-size="12">Apoio · 325 cm</text>
<text x="47" y="-7">94</text><text x="134" y="-7">80</text><text x="180" y="-7" fill="#985711">12</text><text x="233" y="-7">94</text>
<text x="47" y="30">Canto</text><text x="233" y="30">Canto</text><text x="134" y="69">Cooktop</text>
<text x="26" y="79">Pia 80</text><text transform="translate(257 95)rotate(90)">Gavetas 80</text>
<text transform="translate(-9 69)rotate(-90)">Lavanderia · 137,5</text>
<text x="140" y="109">176 livres</text><path d="M52 115h176M52 111v8M228 111v8" stroke="#508579"/>
<text x="30" y="192">90 cm</text><text x="247" y="192">86 cm</text><text x="132" y="263">Entrada</text>
<text x="345" y="38">Geladeira</text><text x="345" y="52">60</text><text x="430" y="23">Apoio</text><text x="430" y="37">80</text><text x="505" y="23">Torre</text><text x="505" y="37">70</text>
<text x="532" y="210">95 cm</text><text x="433" y="145">Área livre</text><text x="347" y="190">← Cozinha</text></g></svg>
<svg id="uCel" hidden viewBox="-25 -39 335 350" role="img" aria-label="Planta da opção 4, Kappesberg Celeste, 285 no fundo, 170 e 166 nas laterais" xmlns="http://www.w3.org/2000/svg">
<g stroke="#466456" stroke-width="4" fill="#fffdf8"><rect width="285" height="274"/><rect x="300" width="325" height="274"/></g>
<path d="M0 170v90M285 166v86M300 166v86M85 274h100M493 274h95" stroke="#fffdf8" stroke-width="6"/>
<path d="M0 260h90M285 252h-86M588 274v-95" stroke="#819690" fill="none"/>
<path d="M0 170a90 90 0 0 1 90 90M285 166a86 86 0 0 0-86 86M493 274a95 95 0 0 1 95-95" stroke="#819690" fill="none" stroke-dasharray="4 3"/>
<path d="M0 0h285v160h-55v-105H55v105H0z" fill="#9aa1a3" stroke="#5f6668"/>
<g fill="#dec298" stroke="#775737"><rect width="98" height="52"/><rect x="98" width="60" height="52"/><rect x="158" width="60" height="52"/><rect x="233" width="52" height="98"/><rect x="233" y="98" width="52" height="60"/><rect y="139" width="52" height="20"/><path d="M100 17h56M100 34h56" fill="none"/><rect x="395" width="80" height="52"/></g>
<path d="M52 52h2v7h-2zM226 52h7v2h-7z" fill="#775737"/><rect x="218" width="8" height="52" fill="#ffcf85" stroke="#bb7117"/>
<g fill="#c4d9db" stroke="#53747c"><rect y="59" width="52" height="80"/><rect x="9" y="74" width="36" height="50" rx="4" fill="#96b5bb"/><rect x="320" y="5" width="60" height="75.9"/><rect x="475" width="70" height="52" fill="#9ab4aa"/></g>
<g stroke="#fff" stroke-width=".8"><circle cx="3.5" cy="95" r="3" fill="#1f6fb5"/><circle cx="3.5" cy="102" r="3" fill="#7a4a21"/></g><g id="uHob4"><rect x="160.5" y="3" width="55" height="46" fill="#263735" rx="3"/><g stroke="white" fill="none"><circle cx="174" cy="16" r="8"/><circle cx="202" cy="16" r="8"/><circle cx="174" cy="35" r="8"/><circle cx="202" cy="35" r="8"/></g></g>
<g fill="#25463e" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="600">
<text x="142" y="-23" font-size="12">Cozinha · 285 cm</text><text x="462" y="-23" font-size="12">Apoio · 325 cm</text>
<text x="49" y="-7">98</text><text x="128" y="-7">60</text><text x="188" y="-7">60</text><text x="222" y="-7" fill="#9a5a0c">8</text><text x="255" y="-7">59</text>
<text x="49" y="29">Canto</text><text x="128" y="67">Gavetas</text><text x="188" y="67">Cooktop</text><text x="259" y="40">Canto</text><text x="259" y="53">98</text>
<text x="27" y="102">Pia 80</text><text x="26" y="152" font-size="8">Temperos 20</text><text x="259" y="131">1 porta 60</text>
<text transform="translate(-9 85)rotate(-90)">Lavanderia · 170</text><text transform="translate(290 128)rotate(90)" font-size="8">166</text>
<text x="142" y="109">175 livres</text><path d="M55 115h175M55 111v8M230 111v8" stroke="#508579"/><text x="142" y="142" font-size="8" fill="#5f6668">Granito 55 cm</text>
<text x="30" y="222">90 cm</text><text x="252" y="222">86 cm</text><text x="135" y="292">Entrada</text>
<text x="350" y="38">Geladeira</text><text x="350" y="52">60</text><text x="435" y="23">Apoio</text><text x="435" y="37">80</text><text x="510" y="23">Torre</text><text x="510" y="37">70</text>
<text x="537" y="243">95 cm</text><text x="438" y="145">Área livre</text><text x="352" y="215">← Cozinha</text></g></svg>
<svg id="uAllure" hidden viewBox="-25 -39 335 350" role="img" aria-label="Planta da opção 9, Linea Allure, 285 no fundo, 170 e 166 nas laterais" xmlns="http://www.w3.org/2000/svg">
<g stroke="#466456" stroke-width="4" fill="#fffdf8"><rect width="285" height="274"/><rect x="300" width="325" height="274"/></g>
<path d="M0 170v90M285 166v86M300 166v86M85 274h100M493 274h95" stroke="#fffdf8" stroke-width="6"/>
<path d="M0 260h90M285 252h-86M588 274v-95" stroke="#819690" fill="none"/>
<path d="M0 170a90 90 0 0 1 90 90M285 166a86 86 0 0 0-86 86M493 274a95 95 0 0 1 95-95" stroke="#819690" fill="none" stroke-dasharray="4 3"/>
<g fill="#cdb18d" stroke="#705337"><rect width="93" height="52"/><rect x="93" width="80" height="52"/><rect x="192" width="93" height="52"/><rect x="233" y="57" width="52" height="80"/><rect x="395" width="80" height="52"/></g>
<path d="M173 0h19v52h-19zM0 52h52v5H0zM233 52h52v5h-52z" fill="#ffdb9b" stroke="#c57a20"/>
<g fill="#c4d9db" stroke="#53747c"><rect y="57" width="52" height="80"/><rect x="9" y="72" width="36" height="50" rx="4" fill="#96b5bb"/><rect x="320" y="5" width="60" height="75.9"/><rect x="475" width="70" height="52" fill="#9ab4aa"/></g>
<g stroke="#fff" stroke-width=".8"><circle cx="3.5" cy="95" r="3" fill="#1f6fb5"/><circle cx="3.5" cy="102" r="3" fill="#7a4a21"/></g><g id="uHob9" transform="translate(-55 0)"><rect x="160.5" y="3" width="55" height="46" fill="#263735" rx="3"/><g stroke="white" fill="none"><circle cx="174" cy="16" r="8"/><circle cx="202" cy="16" r="8"/><circle cx="174" cy="35" r="8"/><circle cx="202" cy="35" r="8"/></g></g>
<g fill="#25463e" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="600">
<text x="142" y="-23" font-size="12">Cozinha · 285 cm</text><text x="462" y="-23" font-size="12">Apoio · 325 cm</text>
<text x="46" y="29">Canto 93</text><text x="133" y="69">Cooktop 80</text><text x="183" y="28">19</text><text x="239" y="29">Canto 93</text>
<text x="27" y="100">Pia 80</text><text x="259" y="96">Gaveta</text><text x="259" y="109">80</text><text x="26" y="156">33</text><text x="259" y="155">29</text>
<text transform="translate(-9 85)rotate(-90)">Lavanderia · 170</text><text transform="translate(290 128)rotate(90)" font-size="8">166</text>
<text x="142" y="109">181 livres</text><path d="M52 115h181M52 111v8M233 111v8" stroke="#508579"/><text x="142" y="143" font-size="8">Vãos em laranja</text>
<text x="30" y="222">90 cm</text><text x="252" y="222">86 cm</text><text x="135" y="292">Entrada</text>
<text x="350" y="38">Geladeira</text><text x="350" y="52">60</text><text x="435" y="23">Apoio</text><text x="435" y="37">80</text><text x="510" y="23">Torre</text><text x="510" y="37">70</text>
<text x="537" y="243">95 cm</text><text x="438" y="145">Área livre</text><text x="352" y="215">← Cozinha</text></g></svg>
<svg id="uCompact" hidden viewBox="-25 -39 335 350" role="img" aria-label="Planta da opção 10 com geladeira de 63 cm, Linea Allure, 285 no fundo, 170 e 166 nas laterais" xmlns="http://www.w3.org/2000/svg">
<g stroke="#466456" stroke-width="4" fill="#fffdf8"><rect width="285" height="274"/><rect x="300" width="325" height="274"/></g>
<path d="M0 170v90M285 166v86M300 166v86M85 274h100M493 274h95" stroke="#fffdf8" stroke-width="6"/>
<path d="M0 260h90M285 252h-86M588 274v-95" stroke="#819690" fill="none"/>
<path d="M0 170a90 90 0 0 1 90 90M285 166a86 86 0 0 0-86 86M493 274a95 95 0 0 1 95-95" stroke="#819690" fill="none" stroke-dasharray="4 3"/>
<g fill="#cdb18d" stroke="#705337"><rect width="93" height="52"/><rect x="93" width="80" height="52"/><rect x="192" width="93" height="52"/><rect x="395" width="80" height="52"/></g>
<path d="M173 0h19v52h-19zM0 52h52v5H0z" fill="#ffdb9b" stroke="#c57a20"/>
<g fill="#c4d9db" stroke="#53747c"><rect y="57" width="52" height="80"/><rect x="9" y="72" width="36" height="50" rx="4" fill="#96b5bb"/><rect x="210" y="98" width="70" height="63" rx="2"/><path d="M216 98v63" stroke="#53747c"/><rect x="475" width="70" height="52" fill="#9ab4aa"/></g>
<g fill="none" stroke-dasharray="3 2"><path d="M232 52A40 40 0 0 1 192 92H192V52" stroke="#976028"/><path d="M210 98A63 63 0 0 0 147 161H210" stroke="#356e7c"/></g>
<g stroke="#fff" stroke-width=".8"><circle cx="3.5" cy="95" r="3" fill="#1f6fb5"/><circle cx="3.5" cy="102" r="3" fill="#7a4a21"/></g><g id="uHob10" transform="translate(-55 0)"><rect x="160.5" y="3" width="55" height="46" fill="#263735" rx="3"/><g stroke="white" fill="none"><circle cx="174" cy="16" r="8"/><circle cx="202" cy="16" r="8"/><circle cx="174" cy="35" r="8"/><circle cx="202" cy="35" r="8"/></g></g>
<g fill="#25463e" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="600">
<text x="142" y="-23" font-size="12">Cozinha · 285 cm</text><text x="462" y="-23" font-size="12">Apoio · 325 cm</text>
<text x="46" y="29">Canto 93</text><text x="133" y="69">Cooktop 80</text><text x="183" y="28">19</text><text x="239" y="29">Canto 93</text>
<text x="27" y="100">Pia 80</text><text x="248" y="125">Geladeira</text><text x="248" y="140">63 × 70</text><text x="26" y="156">33</text><text x="256" y="78">46 livres</text><text x="247" y="174" font-size="8">5 até a porta</text>
<text transform="translate(-9 85)rotate(-90)">Lavanderia · 170</text><text transform="translate(290 128)rotate(90)" font-size="8">166</text>
<text x="127" y="105">158 livres</text><path d="M52 111h158M52 107v8M210 107v8" stroke="#508579"/><text x="114" y="143" font-size="8">Giros estimados</text>
<text x="30" y="222">90 cm</text><text x="252" y="222">86 cm</text><text x="135" y="292">Entrada</text>
<text x="435" y="23">Apoio</text><text x="435" y="37">80</text><text x="510" y="23">Torre</text><text x="510" y="37">70</text>
<text x="537" y="243">95 cm</text><text x="438" y="145">Área livre</text><text x="352" y="215">← Cozinha</text></g></svg>
<svg id="uOnze" hidden viewBox="-25 -39 335 350" role="img" aria-label="Planta da opção 11, planejada em U com geladeira de 63 cm" xmlns="http://www.w3.org/2000/svg">
<g stroke="#466456" stroke-width="4" fill="#fffdf8"><rect width="285" height="274"/><rect x="300" width="325" height="274"/></g>
<path d="M0 170v90M285 166v86M300 166v86M85 274h100M493 274h95" stroke="#fffdf8" stroke-width="6"/>
<path d="M0 260h90M285 252h-86M588 274v-95" stroke="#819690" fill="none"/>
<path d="M0 170a90 90 0 0 1 90 90M285 166a86 86 0 0 0-86 86M493 274a95 95 0 0 1 95-95" stroke="#819690" fill="none" stroke-dasharray="4 3"/>
<path d="M0 0h285v96h-59V58H58v97H0z" fill="#9aa1a3" stroke="#5f6668"/>
<g fill="#d8cdbf" stroke="#775737"><path d="M63.5 0h125v56.5h-125zM108.5 0v56.5M148.5 0v56.5M65 19h42M65 38h42M188.5 0h95v95h-56.5V56.5h-38.5z"/><rect x="395" width="80" height="52"/></g>
<path d="M56.5 55h7v1.5h-5.5v7h-1.5zM223.3 55h5.2v5h-1.5v-3.500h-3.700z" fill="#a4570c"/>
<g fill="none" stroke="#976028" stroke-dasharray="3 2"><path d="M223 56.5A34.200 34.200 0 0 1 188.800 90.700V56.500"/><path d="M227 60.500A34.200 34.200 0 0 0 192.800 94.700H227"/></g>
<g fill="#c4d9db" stroke="#53747c"><rect y="63.5" width="56.5" height="90"/><rect x="11" y="78" width="36" height="50" rx="4" fill="#96b5bb"/><rect x="211" y="98" width="69" height="63" rx="2"/><path d="M217 98v63"/><rect x="475" width="70" height="52" fill="#9ab4aa"/></g>
<g stroke="#fff" stroke-width=".8"><circle cx="3.5" cy="95" r="3" fill="#1f6fb5"/><circle cx="3.5" cy="102" r="3" fill="#7a4a21"/></g><g id="uHob11" transform="translate(-39.5 2)"><rect x="160.5" y="3" width="55" height="46" fill="#263735" rx="3"/><g stroke="white" fill="none"><circle cx="174" cy="16" r="8"/><circle cx="202" cy="16" r="8"/><circle cx="174" cy="35" r="8"/><circle cx="202" cy="35" r="8"/></g></g>
<g fill="#25463e" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="600">
<text x="142" y="-23" font-size="12">Cozinha · 285 cm</text><text x="462" y="-23" font-size="12">Apoio · 325 cm</text>
<text x="32" y="-7">63,5</text><text x="86" y="-7">45</text><text x="148" y="-7">80</text><text x="236" y="-7">95</text>
<text x="30" y="29" font-size="8" fill="#fff">Fechado</text><text x="86" y="70">Gavetas</text><text x="148" y="70">Cooktop</text><text x="240" y="30">Canto L</text>
<text x="28" y="142">Pia 90</text><text x="248" y="125">Geladeira</text><text x="248" y="138">63</text>
<text transform="translate(-9 85)rotate(-90)">Lavanderia · 170</text><text transform="translate(290 128)rotate(90)" font-size="8">166</text>
<text x="134" y="122">153 livres</text><path d="M58 128h153M58 124v8M211 124v8" stroke="#508579"/><text x="134" y="149" font-size="8" fill="#5f6668">Granito 58 cm</text>
<text x="30" y="222">90 cm</text><text x="252" y="222">86 cm</text><text x="135" y="292">Entrada</text>
<text x="435" y="23">Apoio</text><text x="435" y="37">80</text><text x="510" y="23">Torre</text><text x="510" y="37">70</text>
<text x="537" y="243">95 cm</text><text x="438" y="145">Área livre</text><text x="352" y="215">← Cozinha</text></g></svg>
<svg id="uDoze" hidden viewBox="-25 -39 335 350" role="img" aria-label="Planta da opção 12, planejada em U com temperos ao lado da geladeira" xmlns="http://www.w3.org/2000/svg">
<g stroke="#466456" stroke-width="4" fill="#fffdf8"><rect width="285" height="274"/><rect x="300" width="325" height="274"/></g>
<path d="M0 170v90M285 166v86M300 166v86M85 274h100M493 274h95" stroke="#fffdf8" stroke-width="6"/>
<path d="M0 260h90M285 252h-86M588 274v-95" stroke="#819690" fill="none"/>
<path d="M0 170a90 90 0 0 1 90 90M285 166a86 86 0 0 0-86 86M493 274a95 95 0 0 1 95-95" stroke="#819690" fill="none" stroke-dasharray="4 3"/>
<path d="M0 0h285v85h-59V58H58v111H0z" fill="#9aa1a3" stroke="#5f6668"/>
<g fill="#d8cdbf" stroke="#775737"><path d="M62 0h125v56.8h-125zM107 0v56.8M147 0v56.8M63.500 19h42M63.500 38h42M187 0h96.500v56.8h-96.500zM223.300 0v56.8M228.200 63h56.8v20h-56.8z"/><rect x="395" width="80" height="52"/></g>
<path d="M55 56.800h1.800v5.200h-1.800zM55 55h7v1.800h-7zM223.300 55h6.700v7.800h-1.800v-6h-4.900z" fill="#a4570c"/>
<g fill="none" stroke="#976028" stroke-dasharray="3 2"><path d="M223.300 56.800A36.300 36.300 0 0 1 187 93.100V56.800"/><path d="M228 63h-48v20h48"/></g>
<g fill="#c4d9db" stroke="#53747c"><rect y="62" width="56.8" height="90"/><rect y="152" width="56.8" height="15" fill="#d8cdbf"/><rect x="11" y="76.5" width="36" height="50" rx="4" fill="#96b5bb"/><rect x="211" y="98" width="69" height="63" rx="2"/><path d="M217 98v63"/><rect x="475" width="70" height="52" fill="#9ab4aa"/></g>
<g stroke="#fff" stroke-width=".8"><circle cx="3.5" cy="95" r="3" fill="#1f6fb5"/><circle cx="3.5" cy="102" r="3" fill="#7a4a21"/></g><g id="uHob12" transform="translate(-41 2)"><rect x="160.5" y="3" width="55" height="46" fill="#263735" rx="3"/><g stroke="white" fill="none"><circle cx="174" cy="16" r="8"/><circle cx="202" cy="16" r="8"/><circle cx="174" cy="35" r="8"/><circle cx="202" cy="35" r="8"/></g></g>
<g fill="#25463e" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="600">
<text x="142" y="-23" font-size="12">Cozinha · 285 cm</text><text x="462" y="-23" font-size="12">Apoio · 325 cm</text>
<text x="31" y="-7">62</text><text x="84" y="-7">45</text><text x="147" y="-7">80</text><text x="236" y="-7">96,5</text>
<text x="30" y="29" font-size="8" fill="#fff">Fechado</text><text x="86" y="70">Gavetas</text><text x="148" y="70">Cooktop</text><text x="240" y="30">Canto</text>
<text x="28" y="142">Pia 90</text><text x="28" y="163" font-size="8">Pano 15</text><text x="257" y="76" font-size="8">Temperos 20</text><text x="248" y="125">Geladeira</text><text x="248" y="138">63</text>
<text transform="translate(-9 85)rotate(-90)">Lavanderia · 170</text><text transform="translate(290 128)rotate(90)" font-size="8">166</text>
<text x="134" y="122">153 livres</text><path d="M58 128h153M58 124v8M211 124v8" stroke="#508579"/><text x="134" y="149" font-size="8" fill="#5f6668">Granito 58 cm</text>
<text x="30" y="222">90 cm</text><text x="252" y="222">86 cm</text><text x="135" y="292">Entrada</text>
<text x="435" y="23">Apoio</text><text x="435" y="37">80</text><text x="510" y="23">Torre</text><text x="510" y="37">70</text>
<text x="537" y="243">95 cm</text><text x="438" y="145">Área livre</text><text x="352" y="215">← Cozinha</text></g></svg>
<svg id="uFri" hidden viewBox="-25 -39 335 350" role="img" aria-label="Planta da opção 5, Celeste com geladeira na parede de 166, 285 no fundo, 170 e 166 nas laterais" xmlns="http://www.w3.org/2000/svg">
<g stroke="#466456" stroke-width="4" fill="#fffdf8"><rect width="285" height="274"/><rect x="300" width="325" height="274"/></g>
<path d="M0 170v90M285 166v86M300 166v86M85 274h100M493 274h95" stroke="#fffdf8" stroke-width="6"/>
<path d="M0 260h90M285 252h-86M588 274v-95" stroke="#819690" fill="none"/>
<path d="M0 170a90 90 0 0 1 90 90M285 166a86 86 0 0 0-86 86M493 274a95 95 0 0 1 95-95" stroke="#819690" fill="none" stroke-dasharray="4 3"/>
<path d="M0 0h285v99h-55v-44H55v105H0z" fill="#9aa1a3" stroke="#5f6668"/>
<g fill="#dec298" stroke="#775737"><rect width="98" height="52"/><rect x="98" width="60" height="52"/><rect x="158" width="60" height="52"/><rect x="233" width="52" height="98"/><rect y="139" width="52" height="20"/><path d="M100 17h56M100 34h56" fill="none"/><rect x="395" width="80" height="52"/></g>
<path d="M52 52h2v7h-2zM226 52h7v2h-7z" fill="#775737"/><rect x="218" width="8" height="52" fill="#ffcf85" stroke="#bb7117"/>
<g fill="#c4d9db" stroke="#53747c"><rect y="59" width="52" height="80"/><rect x="9" y="74" width="36" height="50" rx="4" fill="#96b5bb"/><rect x="204" y="101" width="76" height="60"/><rect x="475" width="70" height="52" fill="#9ab4aa"/></g>
<g stroke="#fff" stroke-width=".8"><circle cx="3.5" cy="95" r="3" fill="#1f6fb5"/><circle cx="3.5" cy="102" r="3" fill="#7a4a21"/></g><g id="uHob5"><rect x="160.5" y="3" width="55" height="46" fill="#263735" rx="3"/><g stroke="white" fill="none"><circle cx="174" cy="16" r="8"/><circle cx="202" cy="16" r="8"/><circle cx="174" cy="35" r="8"/><circle cx="202" cy="35" r="8"/></g></g>
<g fill="#25463e" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="600">
<text x="142" y="-23" font-size="12">Cozinha · 285 cm</text><text x="462" y="-23" font-size="12">Apoio · 325 cm</text>
<text x="49" y="-7">98</text><text x="128" y="-7">60</text><text x="188" y="-7">60</text><text x="222" y="-7" fill="#9a5a0c">8</text><text x="255" y="-7">59</text>
<text x="49" y="29">Canto</text><text x="128" y="67">Gavetas</text><text x="188" y="67">Cooktop</text><text x="259" y="40">Canto</text><text x="259" y="53">98</text>
<text x="27" y="102">Pia 80</text><text x="26" y="152" font-size="8">Temperos 20</text><text x="242" y="129">Geladeira</text><text x="242" y="142">60</text>
<text transform="translate(-9 85)rotate(-90)">Lavanderia · 170</text><text transform="translate(290 128)rotate(90)" font-size="8">166</text>
<text x="129" y="125">149 livres</text><path d="M55 131h149M55 127v8M204 127v8" stroke="#508579"/><text x="129" y="152" font-size="8" fill="#5f6668">Granito 55 cm</text>
<text x="30" y="222">90 cm</text><text x="252" y="222">86 cm</text><text x="135" y="292">Entrada</text>
<text x="435" y="23">Apoio</text><text x="435" y="37">80</text><text x="510" y="23">Torre</text><text x="510" y="37">70</text>
<text x="537" y="243">95 cm</text><text x="438" y="145">Área livre</text><text x="352" y="215">← Cozinha</text></g></svg>
<svg id="uEle" hidden viewBox="-25 -39 335 350" role="img" aria-label="Planta da opção 6, Celeste em L com geladeira maior, 285 no fundo, 170 e 166 nas laterais" xmlns="http://www.w3.org/2000/svg">
<g stroke="#466456" stroke-width="4" fill="#fffdf8"><rect width="285" height="274"/><rect x="300" width="325" height="274"/></g>
<path d="M0 170v90M285 166v86M300 166v86M85 274h100M493 274h95" stroke="#fffdf8" stroke-width="6"/>
<path d="M0 260h90M285 252h-86M588 274v-95" stroke="#819690" fill="none"/>
<path d="M0 170a90 90 0 0 1 90 90M285 166a86 86 0 0 0-86 86M493 274a95 95 0 0 1 95-95" stroke="#819690" fill="none" stroke-dasharray="4 3"/>
<path d="M0 0h285v55H55v105H0z" fill="#9aa1a3" stroke="#5f6668"/>
<g fill="#dec298" stroke="#775737"><rect width="98" height="52"/><rect x="98" width="60" height="52"/><rect x="158" width="60" height="52"/><rect x="218" width="40" height="52"/><rect y="139" width="52" height="20"/><path d="M100 17h56M100 34h56" fill="none"/><rect x="395" width="80" height="52"/></g>
<path d="M52 52h2v7h-2z" fill="#775737"/><rect x="258" width="27" height="52" fill="#ffcf85" stroke="#bb7117"/>
<g fill="#c4d9db" stroke="#53747c"><rect y="59" width="52" height="80"/><rect x="9" y="74" width="36" height="50" rx="4" fill="#96b5bb"/><rect x="205" y="91" width="75" height="70"/><rect x="475" width="70" height="52" fill="#9ab4aa"/></g>
<g stroke="#fff" stroke-width=".8"><circle cx="3.5" cy="95" r="3" fill="#1f6fb5"/><circle cx="3.5" cy="102" r="3" fill="#7a4a21"/></g><g id="uHob6"><rect x="160.5" y="3" width="55" height="46" fill="#263735" rx="3"/><g stroke="white" fill="none"><circle cx="174" cy="16" r="8"/><circle cx="202" cy="16" r="8"/><circle cx="174" cy="35" r="8"/><circle cx="202" cy="35" r="8"/></g></g>
<g fill="#25463e" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="600">
<text x="142" y="-23" font-size="12">Cozinha · 285 cm</text><text x="462" y="-23" font-size="12">Apoio · 325 cm</text>
<text x="49" y="-7">98</text><text x="128" y="-7">60</text><text x="188" y="-7">60</text><text x="238" y="-7">40</text><text x="271" y="-7" fill="#9a5a0c">27</text>
<text x="49" y="29">Canto</text><text x="128" y="67">Gavetas</text><text x="188" y="67">Cooktop</text><text x="238" y="29">1 porta</text>
<text x="27" y="102">Pia 80</text><text x="26" y="152" font-size="8">Temperos 20</text><text x="242" y="124">Geladeira</text><text x="242" y="137">70 × 75</text><path d="M242 55v36M238 55h8M238 91h8" stroke="#a4570c"/><text x="257" y="77" fill="#9a5a0c">36</text>
<text transform="translate(-9 85)rotate(-90)">Lavanderia · 170</text><text transform="translate(290 128)rotate(90)" font-size="8">166</text>
<text x="129" y="125">150 livres</text><path d="M55 131h150M55 127v8M205 127v8" stroke="#508579"/><text x="129" y="152" font-size="8" fill="#5f6668">Granito 55 cm</text>
<text x="30" y="222">90 cm</text><text x="252" y="222">86 cm</text><text x="135" y="292">Entrada</text>
<text x="435" y="23">Apoio</text><text x="435" y="37">80</text><text x="510" y="23">Torre</text><text x="510" y="37">70</text>
<text x="537" y="243">95 cm</text><text x="438" y="145">Área livre</text><text x="352" y="215">← Cozinha</text></g></svg>
<svg id="uHen" hidden viewBox="-25 -39 335 350" role="img" aria-label="Planta da opção 7, Henn Connect em L, 285 no fundo, 170 e 166 nas laterais" xmlns="http://www.w3.org/2000/svg">
<g stroke="#466456" stroke-width="4" fill="#fffdf8"><rect width="285" height="274"/><rect x="300" width="325" height="274"/></g>
<path d="M0 170v90M285 166v86M300 166v86M85 274h100M493 274h95" stroke="#fffdf8" stroke-width="6"/>
<path d="M0 260h90M285 252h-86M588 274v-95" stroke="#819690" fill="none"/>
<path d="M0 170a90 90 0 0 1 90 90M285 166a86 86 0 0 0-86 86M493 274a95 95 0 0 1 95-95" stroke="#819690" fill="none" stroke-dasharray="4 3"/>
<path d="M0 0h285v55H55v105H0z" fill="#9aa1a3" stroke="#5f6668"/>
<g fill="#dec298" stroke="#775737"><rect x="10" width="84" height="51"/><rect x="94" width="120" height="51"/><path d="M134 0v51M96 17h36M96 34h36" fill="none"/><rect x="214" width="40" height="51"/><rect y="133.5" width="49.5" height="20"/><rect x="395" width="80" height="52"/></g>
<path d="M52 51h2v2.5h-2z" fill="#775737"/><rect x="254" width="31" height="51" fill="#ffcf85" stroke="#bb7117"/>
<g fill="#c4d9db" stroke="#53747c"><rect y="53.5" width="51" height="80"/><rect x="9" y="68.5" width="36" height="50" rx="4" fill="#96b5bb"/><rect x="205" y="91" width="75" height="70"/><rect x="475" width="70" height="52" fill="#9ab4aa"/></g>
<g stroke="#fff" stroke-width=".8"><circle cx="3.5" cy="95" r="3" fill="#1f6fb5"/><circle cx="3.5" cy="102" r="3" fill="#7a4a21"/></g><g id="uHob7" transform="translate(-14 0)"><rect x="160.5" y="3" width="55" height="46" fill="#263735" rx="3"/><g stroke="white" fill="none"><circle cx="174" cy="16" r="8"/><circle cx="202" cy="16" r="8"/><circle cx="174" cy="35" r="8"/><circle cx="202" cy="35" r="8"/></g></g>
<g fill="#25463e" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="600">
<text x="142" y="-23" font-size="12">Cozinha · 285 cm</text><text x="462" y="-23" font-size="12">Apoio · 325 cm</text>
<text x="47" y="-7">94</text><text x="154" y="-7">120</text><text x="234" y="-7">40</text><text x="270" y="-7" fill="#9a5a0c">31</text>
<text x="52" y="29">Canto 84</text><text x="114" y="67">Gavetas</text><text x="174" y="67">Cooktop</text><text x="234" y="29">1 porta</text>
<text x="27" y="96">Pia 80</text><text x="25" y="146" font-size="8">Toalha 20</text><text x="242" y="124">Geladeira</text><text x="242" y="137">70 × 75</text><path d="M242 55v36M238 55h8M238 91h8" stroke="#a4570c"/><text x="257" y="77" fill="#9a5a0c">36</text>
<text transform="translate(-9 85)rotate(-90)">Lavanderia · 170</text><text transform="translate(290 128)rotate(90)" font-size="8">166</text>
<text x="129" y="125">150 livres</text><path d="M55 131h150M55 127v8M205 127v8" stroke="#508579"/><text x="129" y="152" font-size="8" fill="#5f6668">Granito 55 cm</text>
<text x="30" y="222">90 cm</text><text x="252" y="222">86 cm</text><text x="135" y="292">Entrada</text>
<text x="435" y="23">Apoio</text><text x="435" y="37">80</text><text x="510" y="23">Torre</text><text x="510" y="37">70</text>
<text x="537" y="243">95 cm</text><text x="438" y="145">Área livre</text><text x="352" y="215">← Cozinha</text></g></svg>
<svg id="uMed" hidden viewBox="-25 -39 335 350" role="img" aria-label="Planta da opção 8, sob medida em L, 285 no fundo, 170 e 166 nas laterais" xmlns="http://www.w3.org/2000/svg">
<g stroke="#466456" stroke-width="4" fill="#fffdf8"><rect width="285" height="274"/><rect x="300" width="325" height="274"/></g>
<path d="M0 170v90M285 166v86M300 166v86M85 274h100M493 274h95" stroke="#fffdf8" stroke-width="6"/>
<path d="M0 260h90M285 252h-86M588 274v-95" stroke="#819690" fill="none"/>
<path d="M0 170a90 90 0 0 1 90 90M285 166a86 86 0 0 0-86 86M493 274a95 95 0 0 1 95-95" stroke="#819690" fill="none" stroke-dasharray="4 3"/>
<path d="M0 0h285v58H58v97H0z" fill="#9aa1a3" stroke="#5f6668"/>
<g fill="#dec298" stroke="#775737"><rect width="103" height="56.5"/><rect x="103" width="180" height="56.5"/><path d="M148 0v56.5M238 0v56.5M105 19h41M105 38h41" fill="none"/><rect x="395" width="80" height="52"/></g>
<rect x="55" y="56.5" width="1.5" height="7" fill="#775737"/>
<g fill="#c4d9db" stroke="#53747c"><rect y="63.5" width="56.5" height="90"/><rect x="11" y="74" width="36" height="50" rx="4" fill="#96b5bb"/><rect x="205" y="91" width="75" height="70"/><rect x="475" width="70" height="52" fill="#9ab4aa"/></g>
<g stroke="#fff" stroke-width=".8"><circle cx="3.5" cy="95" r="3" fill="#1f6fb5"/><circle cx="3.5" cy="102" r="3" fill="#7a4a21"/></g><g id="uHob8" transform="translate(5 2)"><rect x="160.5" y="3" width="55" height="46" fill="#263735" rx="3"/><g stroke="white" fill="none"><circle cx="174" cy="16" r="8"/><circle cx="202" cy="16" r="8"/><circle cx="174" cy="35" r="8"/><circle cx="202" cy="35" r="8"/></g></g>
<g fill="#25463e" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="600">
<text x="142" y="-23" font-size="12">Cozinha · 285 cm</text><text x="462" y="-23" font-size="12">Apoio · 325 cm</text>
<text x="47" y="-7">103</text><text x="125" y="-7">45</text><text x="193" y="-7">90</text><text x="258" y="-7">45</text>
<text x="52" y="29">Canto</text><text x="125" y="70">Gavetas</text><text x="193" y="70">Cooktop</text><text x="260" y="31">1 porta</text>
<text x="28" y="102">Pia 90</text><text x="242" y="124">Geladeira</text><text x="242" y="137">70 × 75</text><path d="M242 58v33M238 58h8M238 91h8" stroke="#a4570c"/><text x="257" y="77" fill="#9a5a0c">33</text>
<text transform="translate(-9 85)rotate(-90)">Lavanderia · 170</text><text transform="translate(290 128)rotate(90)" font-size="8">166</text>
<text x="129" y="125">147 livres</text><path d="M58 131h147M58 127v8M205 127v8" stroke="#508579"/><text x="129" y="152" font-size="8" fill="#5f6668">Granito 58 cm</text>
<text x="30" y="222">90 cm</text><text x="252" y="222">86 cm</text><text x="135" y="292">Entrada</text>
<text x="435" y="23">Apoio</text><text x="435" y="37">80</text><text x="510" y="23">Torre</text><text x="510" y="37">70</text>
<text x="537" y="243">95 cm</text><text x="438" y="145">Área livre</text><text x="352" y="215">← Cozinha</text></g></svg>
<svg id="uAlt" hidden viewBox="-25 -39 330 316" role="img" aria-label="Planta da opção 3, Acordes com gabinete de 120 cm" xmlns="http://www.w3.org/2000/svg">
<g stroke="#466456" stroke-width="4" fill="#fffdf8"><rect x="0" y="0" width="280" height="245"/><rect x="295" y="0" width="325" height="245"/></g>
<path d="M0 137.5v90M280 144.5v86M295 144.5v86M82.5 245h100M488 245h95" stroke="#fffdf8" stroke-width="6"/>
<path d="M0 227.5h90M280 230.5h-86M583 245v-95" stroke="#819690" fill="none"/>
<path d="M0 137.5a90 90 0 0 1 90 90M280 144.5a86 86 0 0 0-86 86M488 245a95 95 0 0 1 95-95" stroke="#819690" fill="none" stroke-dasharray="4 3"/>
<g fill="#dec298" stroke="#775737"><rect width="94" height="55"/><rect x="94" width="120" height="52"/><rect x="225" width="55" height="94"/><rect x="228" y="94" width="52" height="40"/><rect x="390" width="80" height="52"/></g>
<rect x="214" width="11" height="52" fill="#ffcf85" stroke="#bb7117" stroke-dasharray="3 2"/>
<g fill="#c4d9db" stroke="#53747c"><rect y="55" width="52" height="80"/><rect x="9" y="93" width="34" height="36" rx="4" fill="#96b5bb"/><rect x="315" y="5" width="60" height="75.9"/><rect x="470" width="70" height="52" fill="#9ab4aa"/></g>
<g id="uHob3"><rect x="126.5" y="3" width="55" height="46" fill="#263735" rx="3"/><g stroke="white" fill="none"><circle cx="140" cy="16" r="8"/><circle cx="168" cy="16" r="8"/><circle cx="140" cy="35" r="8"/><circle cx="168" cy="35" r="8"/></g></g>
<g fill="#25463e" text-anchor="middle" font-family="system-ui" font-size="10" font-weight="600">
<text x="140" y="-23" font-size="12">Cozinha · 280 cm</text><text x="457" y="-23" font-size="12">Apoio · 325 cm</text>
<text x="47" y="-7">94</text><text x="154" y="-7">120</text><text x="219.5" y="-7" fill="#985711">11</text><text x="252.5" y="-7">55</text>
<text x="47" y="30">Canto</text><text x="252.5" y="30">Canto</text><text x="252.5" y="43">94</text><text x="154" y="69">Cooktop</text>
<text x="26" y="79">Pia 80</text><text x="254" y="118">40</text>
<text transform="translate(-9 69)rotate(-90)">Lavanderia · 137,5</text>
<text x="140" y="109">176 livres</text><path d="M52 115h176M52 111v8M228 111v8" stroke="#508579"/>
<text x="30" y="192">90 cm</text><text x="247" y="192">86 cm</text><text x="132" y="263">Entrada</text>
<text x="345" y="38">Geladeira</text><text x="345" y="52">60</text><text x="430" y="23">Apoio</text><text x="430" y="37">80</text><text x="505" y="23">Torre</text><text x="505" y="37">70</text>
<text x="532" y="210">95 cm</text><text x="433" y="145">Área livre</text><text x="347" y="190">← Cozinha</text></g></svg></div>
 <p class="usmall" id="uHint"></p></div>
 <div class="uright"><b>Peças de catálogo</b><p>Medidas em cm · largura × profundidade × altura</p>
 ${list.map(([name,size,url])=>'<div class="uitem"><a target="_blank" rel="noopener noreferrer" href="'+url+'">'+name+'</a><span>'+size+'</span></div>').join('')}
 <p class="unote"><b>Sem marcenaria adicional.</b> Vão de 55 cm ao lado do cooktop. O vidro indica a posição do aparelho. Falta um tampo compatível com o recorte e os afastamentos do manual. O balcão vem sem tampo.</p>
 <p style="margin-top:12px;font-size:13px">Planta estimada em 280 × 245 cm. Pia a 2,5 cm do vão da porta. Geladeira de referência com 5 cm atrás, a 10 cm do limite de 140 cm. Confira guarnições, esgoto, folgas e giro das portas no local. Cores, detalhes e posição da cuba ilustrativos. Aéreos a 150 cm do piso. Simulação independente, sem alterar as etapas.</p></div></div>`;
 document.body.append(dialog);
 const el=id=>dialog.querySelector('#u'+id);
 const panel=dialog.querySelector('.uright'),info1=panel.innerHTML;
 let opt={u:0,acordes:1,c3:2,c4:3,c5:4,c6:5,c7:6,c8:7,c9:8,c10:9,c11:10,c12:11}[params.get('cozinha')]??1,second=opt>0,view=0;
 function choose(next){
 opt=next;second=opt>0;view=0;if(raio)cota=true;raio=false;peca='';
 panel.innerHTML=[info1,info2,info3,info4,info5,info6,info7,info8,info9,info10,info11,info12][opt];
 for(const id of ['Room','Aux','All'])el(id).hidden=!second;
 el('Air').hidden=second;
 model?.reset();flat={k:1,x:0,y:0};refresh();
 }
 el('One').onclick=()=>choose(0);el('Two').onclick=()=>choose(1);el('Three').onclick=()=>choose(2);el('Four').onclick=()=>choose(3);el('Five').onclick=()=>choose(4);el('Six').onclick=()=>choose(5);el('Seven').onclick=()=>choose(6);el('Eight').onclick=()=>choose(7);el('Nine').onclick=()=>choose(8);el('Ten').onclick=()=>choose(9);el('Eleven').onclick=()=>choose(10);el('Twelve').onclick=()=>choose(11);
 ['Room','Aux','All'].forEach((v,i)=>el(v).onclick=()=>{view=i;model?.reset();flat={k:1,x:0,y:0};refresh()});
 let model,air=true,heat=true,cota=true,raio=false,frente=true,peca='',mode=false,flat={k:1,x:0,y:0};
 const box=el('View');
 box.insertAdjacentHTML('beforeend','<svg id="uCotas" aria-hidden="true"></svg><div id="uPeca" hidden style="position:absolute;left:10px;bottom:10px;max-width:calc(100% - 130px);padding:7px 10px;border-radius:8px;background:#0b6b5b;color:#fff;font:600 13px/1.3 system-ui;pointer-events:none"></div><div class="ufs"><button id="uFullCota" class="uonly">Cotas</button><button id="uFullRaio" class="uonly">Raio-x</button><button id="uFullReset" class="uonly">Recentrar</button><button id="uFull">⤢ Tela cheia</button></div><div class="uzoom"><button id="uMinus" aria-label="Diminuir zoom">−</button><button id="uPlus" aria-label="Aumentar zoom">+</button></div>');
 const plans=['Plan','New','Alt','Cel','Fri','Ele','Hen','Med','Allure','Compact','Onze','Doze'],baseBox={Plan:el('Plan').getAttribute('viewBox')};
 const planBox=()=>baseBox[plans[opt]].split(' ').map(Number);
 function applyFlat(){
 const [x,y,w,h]=planBox(),k=flat.k,limit=1-1/k;
 flat.x=Math.max(-w/2*limit,Math.min(w/2*limit,flat.x));flat.y=Math.max(-h/2*limit,Math.min(h/2*limit,flat.y));
 el(plans[opt]).setAttribute('viewBox',[x+w/2+flat.x-w/k/2,y+h/2+flat.y-h/k/2,w/k,h/k].join(' '));
 box.style.touchAction=mode||k>1?'none':'pan-y';
 }
 const unitPx=()=>{const [,,w,h]=planBox();return Math.min(box.clientWidth/w,box.clientHeight/h)*flat.k};
 const act={
 one(dx,dy){if(mode)model.turn(dx,dy);else if(flat.k>1)act.pan(dx,dy);else return;refresh()},
 pan(dx,dy){if(mode)model.pan(dx,dy);else{const u=unitPx();flat.x-=dx/u;flat.y-=dy/u}refresh()},
 zoom(f,px,py){
 if(mode)model.zoom(f,px,py);
 else{const u=unitPx(),k=Math.max(1,Math.min(8,flat.k*f)),d=1/u-flat.k/(u*k);flat.x+=px*d;flat.y+=py*d;flat.k=k}
 refresh();
 }
 };
 gestures(box,act);
 const full=on=>{box.classList.toggle('ufull',on);el('Full').textContent=on?'✕ Sair':'⤢ Tela cheia';refresh()};
 el('Full').onclick=()=>full(!box.classList.contains('ufull'));
 el('FullCota').onclick=()=>el('Cota').click();el('FullReset').onclick=()=>el('Reset').click();
 dialog.addEventListener('cancel',e=>{if(box.classList.contains('ufull')){e.preventDefault();full(false)}});
 el('Plus').onclick=()=>act.zoom(1.5,0,0);el('Minus').onclick=()=>act.zoom(1/1.5,0,0);
 const temRaio=()=>mode&&opt===11&&view!==1;
 const refresh=()=>{
 el('Raio').hidden=el('FullRaio').hidden=!temRaio();el('Frente').hidden=!temRaio()||!raio;
 for(const id of ['Raio','FullRaio'])el(id).setAttribute('aria-pressed',raio);el('Frente').setAttribute('aria-pressed',frente);
 el('Canvas').hidden=!mode;el('Plan').toggleAttribute('hidden',mode||opt!==0);
 el('New').toggleAttribute('hidden',mode||opt!==1);el('Alt').toggleAttribute('hidden',mode||opt!==2);el('Cel').toggleAttribute('hidden',mode||opt!==3);el('Fri').toggleAttribute('hidden',mode||opt!==4);el('Ele').toggleAttribute('hidden',mode||opt!==5);el('Hen').toggleAttribute('hidden',mode||opt!==6);el('Med').toggleAttribute('hidden',mode||opt!==7);el('Allure').toggleAttribute('hidden',mode||opt!==8);el('Compact').toggleAttribute('hidden',mode||opt!==9);el('Onze').toggleAttribute('hidden',mode||opt!==10);el('Doze').toggleAttribute('hidden',mode||opt!==11);
 el('Hob').style.display=heat?'':'none';el('Hob3').style.display=heat?'':'none';el('Hob4').style.display=el('Hob5').style.display=el('Hob6').style.display=el('Hob7').style.display=el('Hob8').style.display=heat?'':'none';el('Hob9').style.display=heat?'':'none';el('Hob10').style.display=el('Hob11').style.display=el('Hob12').style.display=heat?'':'none';
 for(const svg of ['New','Alt'])baseBox[svg]=(['-25 -39 330 316','272 -39 372 316','-25 -39 665 316'][view]);
 for(const svg of ['Cel','Fri','Ele','Hen','Med','Allure','Compact','Onze','Doze'])baseBox[svg]=(['-25 -39 335 350','277 -39 372 350','-25 -39 670 350'][view]);
 applyFlat();box.classList.toggle('uflat',!mode);
 el('Upper').style.display=air?'':'none';el('Burn').style.display=heat?'':'none';
 for(const [id,v] of [['One',opt===0],['Two',opt===1],['Three',opt===2],['Four',opt===3],['Five',opt===4],['Six',opt===5],['Seven',opt===6],['Eight',opt===7],['Nine',opt===8],['Ten',opt===9],['Eleven',opt===10],['Twelve',opt===11],['Room',view===0],['Aux',view===1],['All',view===2],['3',mode],['2',!mode],['Air',air],['Heat',heat],['Cota',cota]])el(id).setAttribute('aria-pressed',v);
 el('Reset').hidden=!mode&&flat.k===1;el('Cota').hidden=el('FullCota').hidden=!mode;el('Back').hidden=!mode||opt<3||view===1;el('FullCota').setAttribute('aria-pressed',cota);el('Cotas').toggleAttribute('hidden',!mode||!cota);el('Heat').hidden=second&&view===1;
 el('Hint').textContent=mode?'Arraste para girar. Use dois dedos para dar zoom e mover. A pia fica à esquerda, na divisa com a lavanderia.':'Vista de cima · Os aéreos aparecem em tracejado verde quando ativados. Os arcos mostram o giro das portas do ambiente.';
 if(second)el('Hint').textContent=(mode?'Arraste para girar. Use dois dedos para dar zoom e mover. ':'Medidas em centímetros. '+(opt>2?'Na parede da pia: azul é a água (95 do canto) e marrom é o esgoto (102). ':''))+[opt===11?'Planejada em U com temperos de 20 cm e 83 cm livres para a geladeira. Em laranja, as réguas fixas. A porta do canto e o temperos não abrem juntos.':opt===10?'Planejada em U com geladeira de 63 cm. Em laranja, as réguas fixas. No canto em L, cada porta abre sozinha.':opt===9?'Geladeira • 63 cm reservados, 46 cm até o canto e 5 cm até o batente. Na planta, veja os giros estimados.':opt===8?'Allure • 181 cm entre os balcões. Vão de 19 cm no fundo e folgas de 5 cm nas viradas. Cuba e cooktop ilustrativos.':opt===7?'Sob medida em L, corpo branco e frentes grafite. A parede de 166 fica livre para a geladeira: 108 cm. Com a de 70 do desenho, a última porta do fundo abre só em parte. Puxadores ilustrativos.':opt===6?'Henn Connect em L. A parede de 166 fica livre para a geladeira: 111 cm. Em laranja, painel fixo de 31 cm no canto. O canto de 84 fica a cerca de 10 cm da parede lateral.':opt===5?'Bancada em L. A parede de 166 fica livre para a geladeira: 111 cm entre a bancada e o batente. No desenho, geladeira de 70 cm, com 36 cm até a bancada. Em laranja, painel fixo de 27 cm no canto.':opt===4?'Geladeira na ponta da parede de 166, ao lado da porta do apoio, com 5 cm atrás. O vão tem 68 cm. Fundo e lado da pia iguais à opção 4. Há 149 cm livres na frente da geladeira.':opt===3?'Medidas da trena: fundo 285, lado da lavanderia 170 e lado do apoio 166 até o batente. Balcões encostados na parede e frentes alinhadas em 52 cm. Em laranja, a régua de 8 cm. Há 175 cm livres entre os braços.':opt===2?'A pia fica na divisa com a lavanderia. O cooktop fica no centro do balcão de 120 cm. O canto direito vira para a porta do apoio, com um balcão de 40 cm. Há 176 cm livres entre os braços.':'A pia fica na divisa com a lavanderia. O vão de 12 cm fica após o cooktop. Há 176 cm livres entre os braços.',opt>=4&&opt!==8?'A geladeira foi para a cozinha. Aqui ficam o balcão de 80 cm e a torre quente.':'A geladeira fica perto da passagem. O balcão de 80 cm separa os eletros e serve de apoio.','A porta de 86 cm liga a cozinha ao apoio. Veja os giros das portas na planta.'][view];
 if(temRaio()&&raio)el('Hint').textContent='Toque numa peça para ver nome e medida. Toque de novo para a de trás. '+'Cinza: parafuso. Laranja: cavilha. Azul: dobradiça e trilho. Roxo: cantoneira. Vermelho: peça sem furo, para furar na montagem. Marrom: furo do esgoto no fundo da pia. Verde: suporte do porta-pano, comprado à parte.';
 el('Peca').textContent=peca;el('Peca').hidden=!peca||!raio||!temRaio();if(raio&&temRaio())el('Heat').hidden=true;
 if(mode)model.draw(air,heat,opt,view,cota?el('Cotas'):null,raio&&temRaio(),frente);
 };
 async function three(){
 try {if(!model)model=makeScene(await import('three'),el('Canvas'),refresh);mode=true;refresh()}
 catch(e){console.warn(e);mode=false;refresh();el('Hint').textContent='Vista 3D indisponível neste aparelho. A planta mostra o encaixe em centímetros.'}
 }
 btn.onclick=()=>{dialog.showModal();choose(opt);three()};
 const liga=()=>{raio=!raio;cota=!raio;peca='';model.limpa();refresh()};el('Raio').onclick=liga;el('FullRaio').onclick=liga;
 el('Frente').onclick=()=>{frente=!frente;refresh()};
 let toque=null;
 box.addEventListener('pointerdown',e=>{toque=toque||e.target.closest('button')?null:[e.clientX,e.clientY]});
 box.addEventListener('pointerup',e=>{const t=toque;toque=null;if(!t||!raio||!temRaio()||Math.hypot(e.clientX-t[0],e.clientY-t[1])>7)return;
 const q=el('Canvas').getBoundingClientRect();peca=model.toca((e.clientX-q.left)/q.width*2-1,1-(e.clientY-q.top)/q.height*2);refresh()});
 el('Close').onclick=()=>dialog.close();
 el('2').onclick=()=>{mode=false;refresh()};el('3').onclick=three;
 el('Air').onclick=()=>{air=!air;refresh()};el('Heat').onclick=()=>{heat=!heat;refresh()};
 el('Reset').onclick=()=>{model?.reset();flat={k:1,x:0,y:0};refresh()};el('Cota').onclick=()=>{cota=!cota;refresh()};el('Back').onclick=()=>{cota=true;model.back();refresh()};
 new ResizeObserver(()=>{if(dialog.open&&mode)refresh()}).observe(el('Canvas').parentElement);
 if(['u','acordes','c3','c4','c5','c6','c7','c8','c9','c10','c11','c12'].includes(params.get('cozinha')))btn.click();
}

// Um dedo gira (ou move a planta ampliada); dois dedos ampliam e movem.
function gestures(target,act){
 const points=new Map();
 const at=(x,y)=>{const r=target.getBoundingClientRect();return [x-r.left-r.width/2,y-r.top-r.height/2]};
 target.addEventListener('pointerdown',e=>{
 if(e.target.closest('button')||points.size>1)return;
 target.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY]);
 });
 target.addEventListener('pointermove',e=>{
 const old=points.get(e.pointerId);if(!old)return;
 const now=[e.clientX,e.clientY];
 if(points.size===1){points.set(e.pointerId,now);if(e.shiftKey||e.buttons&6)act.pan(now[0]-old[0],now[1]-old[1]);else act.one(now[0]-old[0],now[1]-old[1]);return}
 const other=[...points].find(([id])=>id!==e.pointerId)[1];
 const gap=p=>Math.max(12,Math.hypot(p[0]-other[0],p[1]-other[1]));
 points.set(e.pointerId,now);
 act.pan((now[0]-old[0])/2,(now[1]-old[1])/2);
 act.zoom(gap(now)/gap(old),...at((now[0]+other[0])/2,(now[1]+other[1])/2));
 });
 for(const name of ['pointerup','pointercancel','lostpointercapture'])target.addEventListener(name,e=>points.delete(e.pointerId));
 target.addEventListener('contextmenu',e=>e.preventDefault());
 target.addEventListener('wheel',e=>{e.preventDefault();act.zoom(Math.exp(-Math.max(-120,Math.min(120,e.deltaY))*.0025),...at(e.clientX,e.clientY))},{passive:false});
}

// Frapê Matt da Arauco: #b7afa6 na amostra do fabricante. Cor e luz calibradas para a frente aparecer nesse tom no 3D.
const FRAPE={cor:0x8c857f,luz:0x8c857f};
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
 const start=scene.children.length;
 for(let x=0;x<280;x+=55)for(let z=0;z<245;z+=55)b(x,z,-3,Math.min(54.5,280-x),Math.min(54.5,245-z),3,0xd5cfc4);
 b(0,-5,0,280,5,234,0xe1ded6);
 const sides=[];
 for(const [x,depth,door] of [[-5,137.5,90],[280,144.5,86]]){
 sides.push(b(x,0,0,5,depth,234,0xe9e7df),b(x,depth+door,0,5,245-depth-door,234,0xe9e7df),b(x,depth,210,5,door,24,0xe9e7df));
 }
 for(let x=0;x<280;x+=40)for(let y=86;y<150;y+=16)b(x,.1,y,39.6,.4,15.6,0xf5f4ed);
 function unit(x,z,angle,w,h,kind,high=false){
 const parent=new T.Group();parent.position.set(x,high?150:0,z);parent.rotation.y=angle;
 (high?upper:scene).add(parent);if(!high)auto('u',x,z,angle,w,names[kind]);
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
 const shell=scene.children.slice(start),autos=[];
 const auto=(group,x,z,angle,w,name)=>autos.push({group,name,w,a:[x,z],b:[x+w*Math.cos(angle),z-w*Math.sin(angle)],d:[Math.sin(angle),Math.cos(angle)]});
 const names={left:'Canto',right:'Canto',corner:'Canto',cook:'Cooktop',sink:'Pia',side:'Lateral',drawers:'Gavetões',doors:'Cooktop',one:'1 porta'};
 const first=scene.children.length;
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
 const old=scene.children.slice(first);
 const kitchen=new T.Group(),kitchen3=new T.Group(),kitchen4=new T.Group(),arm4=new T.Group(),right4=new T.Group(),end6=new T.Group(),fridge6=new T.Group(),fridge5=new T.Group(),extra=new T.Group(),flame=burner.clone(),flame3=burner.clone(),flame4=burner.clone();scene.add(kitchen,kitchen3,kitchen4,arm4,right4,end6,fridge6,fridge5,extra,flame,flame3,flame4);flame4.position.set(53,6.6,1);for(const g of [kitchen4,arm4,right4,end6])g.scale.y=88/84;
 flame.position.set(-1,0,1);flame3.position.set(19,0,1);
 const stone=0x343739,front=0x363b40;
 function base(x,z,angle,w,d,type,parent=kitchen){
 const g=new T.Group();parent.add(g);g.position.set(x,0,z);g.rotation.y=angle;
 if(parent===kitchen||parent===kitchen3)auto(parent,x,z,angle,w,names[type]);
 const part=(...args)=>box(g,...args);
 part(1,2,0,w-2,d-6,13,0xdad9d5);part(0,0,13,w,d-2,68.5,white);
 const door=(u,size,h=68,y=13)=>{
 part(u+.25,d-2,y,size-.5,1.9,h-.8,[kitchen4,arm4,right4,end6].includes(parent)?0xfbfaf6:front);part(u+.25,d-.2,y+h-3,size-.5,.5,2,[kitchen4,arm4,right4,end6].includes(parent)?0xb8975a:steel);
 };
 if(type==='corner4'){part(0,d-2,13,59,2,68,white);door(59,39);part(52,d,0,2,7,81.5,white)}
 else if(type==='left'||type==='right'){
 const left=type==='left',bl=w-39;part(left?0:39,d-2,13,bl,2,68,white);door(left?bl:0,39);
 }else if(type==='drawers'){door(0,w,34);door(0,w,34,47)}
 else if(type==='one')door(0,w);
 else if(type==='drawers3'){door(0,w,22.6);door(0,w,22.6,35.7);door(0,w,22.6,58.4)}
 else{door(0,w/2);door(w/2,w/2)}
 part(0,0,81.5,w,d,2.5,type==='sink'?steel:stone);
 if(type==='gsink'){part(9,9,84,42,34,.25,0x657a83);part(28,4,84,2,2,24,steel);part(28,4,107,2,18,2,steel);part(28,20,102,2,2,6,steel)}
 if(type==='sink'){
 part(6,9,84,36,34,.25,0x657a83);
 for(let i=0;i<7;i++)part(47+i*4,9,84,1,34,.25,0xd3dfe1);
 part(22,4,84,2,2,24,steel);part(22,4,107,2,18,2,steel);part(22,20,102,2,2,6,steel);
 }
 }
 base(0,0,0,94,55,'left');base(94,0,0,80,52,'cook');base(186,0,0,94,55,'right');
 base(0,135,Math.PI/2,80,52,'sink');base(280,55,-Math.PI/2,80,52,'drawers');
 base(0,0,0,94,55,'left',kitchen3);base(94,0,0,120,52,'doors',kitchen3);base(280,0,-Math.PI/2,94,55,'left',kitchen3);
 base(280,94,-Math.PI/2,40,52,'one',kitchen3);base(0,135,Math.PI/2,80,52,'sink',kitchen3);
 base(0,0,0,98,52,'corner4',kitchen4);base(98,0,0,60,52,'drawers3',kitchen4);base(158,0,0,60,52,'one',kitchen4);
 base(285,0,-Math.PI/2,98,52,'corner4',right4);base(218,0,0,40,52,'one',end6);box(end6,258,50,0,27,2,81.5,white);base(285,98,-Math.PI/2,60,52,'one',arm4);
 base(0,139,Math.PI/2,80,52,'doors',kitchen4);base(0,159,Math.PI/2,20,52,'one',kitchen4);
 {const k=(...a)=>box(kitchen4,...a);
 box(right4,218,50,13,8,2,68.5,white);
 k(0,0,84,285,55,2.5,stone);k(0,55,84,55,105,2.5,stone);box(right4,230,55,84,55,44,2.5,stone);box(arm4,230,99,84,55,61,2.5,stone);
 k(10,74,86.5,34,50,.25,0x657a83);k(0,94,94.5,5,2,2,steel);k(4,94,94.5,2,2,18,steel);k(4,94,112,18,2,2,steel);k(20,94,107,2,2,6,steel);}
 const allure=new T.Group(),flame9=burner.clone();scene.add(allure,flame9);flame9.position.set(-2,4,1);let allureDrawer;const fridge10=new T.Group();scene.add(fridge10);
 {const wood=0xbf9870,gris=0x99958c;
 const mod=(x,z,r,w,faces)=>{
 const g=new T.Group();allure.add(g);g.position.set(x,0,z);g.rotation.y=r;const p=(...v)=>box(g,...v);
 for(const u of [3,w-6])for(const v of [3,45])p(u,v,0,3,3,13,iron);
 p(0,0,13,w,50,73,wood);p(0,0,86,w,52,3,wood);
 for(const [u,b,y=13,h=73,blind=false] of faces){
 p(u+.2,50,y,b-.4,2,h-.4,blind?wood:gris);
 if(!blind)p(u+.6,51.8,y+h-2.5,b-1.2,.25,1.6,iron)
 }};
 const pair=[[0,40],[40,40]];
 mod(0,0,0,93,[[0,53,13,73,true],[53,40]]);
 mod(93,0,0,80,pair);mod(192,0,0,93,[[0,40],[40,53,13,73,true]]);
 mod(0,137,Math.PI/2,80,pair);mod(285,57,-Math.PI/2,80,[[0,80,13,53],[0,80,66,20]]);allureDrawer=allure.children.at(-1);
 const k=(...v)=>box(allure,...v);
 k(9,72,89,36,50,.3,steel);k(11,74,89.3,32,46,.2,0x60767a);k(26,95,89.5,4,4,.2,steel);
 k(0,94,99,5,2,2,steel);k(4,94,99,2,2,15,steel);k(4,94,113,18,2,2,steel);k(20,94,108,2,2,6,steel);}
 // Opção 7: Henn Connect, caixa Duna, frentes Cristal, pés aparentes e puxador bronze.
 const henn=new T.Group(),flame7=burner.clone();scene.add(henn,flame7);flame7.position.set(39,.5,1);
 {const duna=0x998d7e,cristal=0xd2c6b8,bronze=0x67583f;
 const mod=(x,z,angle,w,fronts,d=51)=>{
 const g=new T.Group();henn.add(g);g.position.set(x,0,z);g.rotation.y=angle;const p=(...a)=>box(g,...a);
 p(0,0,14.5,w,d-2,67.5,duna);
 for(const u of [2,w-5])for(const v of [3,d-7])p(u,v,0,3,3,14.5,bronze);
 for(const [u,size,y,h,plain] of fronts){p(u+.25,d-2,y,size-.5,1.9,h-(plain?0:3.4),plain?duna:cristal);if(!plain)p(u+.25,d-1.6,y+h-3.2,size-.5,1.5,2.6,bronze)}
 return p;
 };
 const door=(u,size)=>[u,size,14.5,67.5];
 const corner=mod(10,0,0,84,[[0,44,14.5,67.5,true],door(44,40)]);corner(42,51,14.5,2,2.5,67.5,duna);
 mod(94,0,0,120,[[0,40,14.5,30],[0,40,44.5,18.7],[0,40,63.2,18.8],door(40,40),door(80,40)]);
 mod(214,0,0,40,[door(0,40)]);
 mod(0,133.5,Math.PI/2,80,[door(0,40),door(40,40)]);
 const h=(...a)=>box(henn,...a);
 h(254,49,0,31,2,82,duna);
 h(0,133.5,14.5,49.5,1.5,67.5,duna);h(0,152,14.5,49.5,1.5,67.5,duna);h(0,135,14.5,1.5,17,67.5,duna);
 for(const y of [38,60])h(2,143,y,46,1,1,bronze);
 h(0,0,82,285,55,2.5,stone);h(0,55,82,55,100,2.5,stone);
 h(10,68.5,84.5,34,50,.25,0x657a83);h(0,94,99,5,2,2,steel);h(4,94,99,2,2,18,steel);h(4,94,116,18,2,2,steel);h(20,94,111,2,2,6,steel);}
 // Opção 8: sob medida do Corte Cloud, corpo branco 15 mm e frentes grafite.
 const med=new T.Group(),flame8=burner.clone();scene.add(med,flame8);flame8.position.set(58,3.5,3);
 {const graf=0x5a5e63,m=(...a)=>box(med,...a);
 const run=(x,z,angle,w,fronts,end)=>{
 const g=new T.Group();med.add(g);g.position.set(x,0,z);g.rotation.y=angle;const p=(...a)=>box(g,...a);
 p(0,0,15,w,55,70,white);
 for(const u of [4,w-8])for(const v of [5,43])p(u,v,0,4,4,15,iron);
 if(end)p(end<0?-.1:w-1.5,0,15,1.6,55.1,70,graf);
 for(const [u,size,y,h,pull] of fronts){p(u+.15,55,y+.3,size-.3,1.5,h-.6,graf);if(pull==='h')p(u+size/2-7,56.5,y+h-6,14,1.6,1,steel);else if(pull)p(pull==='r'?u+size-5:u+4,56.5,y+h-20,1,1.6,14,steel)}
 };
 run(0,0,0,103,[[51.5,10,15,70],[61.5,41.5,15,70,'r']]);
 run(103,0,0,180,[[0,45,15,23.3,'h'],[0,45,38.3,23.3,'h'],[0,45,61.6,23.4,'h'],[45,45,15,70,'r'],[90,45,15,70,'l'],[135,45,15,70,'l']]);
 run(0,153.5,Math.PI/2,90,[[0,45,15,70,'r'],[45,45,15,70,'l']],-1);
 m(55,56.5,15.3,1.5,7,69.4,graf);
 m(51.5,49,.5,231.5,1.5,14,graf);m(49,53,.5,1.5,100.5,14,graf);
 m(0,0,85,285,58,2.5,stone);m(0,58,85,58,97,2.5,stone);
 m(11,74,87.5,34,50,.25,0x657a83);m(0,94,99,5,2,2,steel);m(4,94,99,2,2,18,steel);m(4,94,116,18,2,2,steel);m(20,94,111,2,2,6,steel);}
 // Opção 11: módulos do Corte Cloud em U, corpo branco e frentes frapê.
 const plan11=new T.Group(),flame11=burner.clone();scene.add(plan11,flame11);flame11.position.set(13.5,.5,3);
 {const fr=0xb3a89c,alu=0xc3c7cb,g=(...a)=>box(plan11,...a);
 const pes=(x,z,w,d)=>{for(const u of [x+4,x+w-8])for(const v of [z+4,z+d-8])g(u,v,0,4,4,15,iron)};
 // frente no plano z (fundo) ou no plano x (lados); h é a altura da porta, com o puxador perfil em cima
 const fz=(x,y,w,h)=>{g(x+.15,55,y,w-.3,1.5,h,fr);g(x+.15,55,y+h,w-.3,1.8,3.4,alu)};
 const fx=(x,z,y,w,h)=>{g(x,z+.15,y,1.5,w-.3,h,fr);g(x,z+.15,y+h,1.5,w-.3,3.4,alu)};
 g(63.5,0,15,125,55,70,white);pes(63.5,0,125,55);
 for(const y of [15.3,38.6,61.9])fz(63.5,y,44.5,19.4);
 fz(108.2,15.3,40.2,65.9);fz(148.4,15.3,40.1,65.9);
 g(188.5,0,15,95,55,70,white);g(228.5,55,15,55,40,70,white);pes(188.5,0,95,55);pes(228.5,50,55,45);
 fz(188.8,15.3,34.2,65.9);fx(227,60.5,15.3,34.2,65.9);
 g(223.3,55,15.3,3.7,1.5,69.4,fr);g(227,55,15.3,1.5,5.2,69.4,fr);
 g(0,63.5,15,55,90,70,white);pes(0,63.5,55,90);fx(55,63.5,15.3,45,65.9);fx(55,108.5,15.3,45,65.9);
 g(55,56.5,15,1.5,7,70,fr);g(56.5,55,15,7,1.5,70,fr);
 g(0,0,85,285,58,2.5,stone);g(0,58,85,58,97,2.5,stone);g(226,58,85,59,38,2.5,stone);
 g(11,78,87.5,34,50,.25,0x657a83);g(0,94,99,5,2,2,steel);g(4,94,99,2,2,18,steel);g(4,94,116,18,2,2,steel);g(20,94,111,2,2,6,steel);}
 // Opção 12: a mesma linha em 18 mm, canto reto de 1 porta, temperos de 20 e porta-pano de 15.
 materials.set(0xb7afa6,new T.MeshLambertMaterial({color:FRAPE.cor,emissive:FRAPE.luz}));
 const plan12=new T.Group(),flame12=burner.clone();scene.add(plan12,flame12);flame12.position.set(12,.5,3);
 {const fr=0xb7afa6,alu=0xc3c7cb,g=(...a)=>box(plan12,...a);
 const pes=(x,z,w,d)=>{for(const u of [x+3,x+w-7])for(const v of [z+3,z+d-7])g(u,v,0,4,4,15,iron)};
 const fz=(x,y,w,h)=>{g(x+.15,55,y,w-.3,1.8,h,fr);g(x+.15,55,y+h,w-.3,1.8,3.4,alu)};
 const fx=(x,z,y,w,h)=>{g(x,z+.15,y,1.8,w-.3,h,fr);g(x,z+.15,y+h,1.8,w-.3,3.4,alu)};
 g(62,0,15,125,55,70,white);pes(62,0,125,55);
 for(const y of [15.3,38.6,61.9])fz(62,y,44.5,19.4);
 fz(106.7,15.3,40.2,65.9);fz(146.9,15.3,40.1,65.9);
 g(187,0,15,96.5,55,70,white);pes(187,0,96.5,55);fz(187,15.3,36,65.9);
 g(223.3,55,15,60.2,1.8,70,fr);g(228.2,56.8,15,1.8,6,70,fr);
 g(230,63,15,55,18.2,70,white);g(230,81.2,15,55,1.8,70,fr);pes(230,63,55,20);fx(228.2,63,15.3,20,65.9);
 g(0,62,15,55,90,70,white);pes(0,62,55,90);fx(55,62,15.3,45,65.9);fx(55,107,15.3,45,65.9);
 g(0,152,15,55,13.2,70,white);g(0,165.2,15,55,1.8,70,fr);pes(0,152,55,15);fx(55,152,15.3,15,65.9);
 g(55,56.8,15,1.8,5.2,70,fr);g(55,55,15,7,1.8,70,fr);
 g(0,0,85,285,58,2.5,stone);g(0,58,85,58,111,2.5,stone);g(226,58,85,59,27,2.5,stone);
 g(11,76.5,87.5,34,50,.25,0x657a83);g(0,94,99,5,2,2,steel);g(4,94,99,2,2,18,steel);g(4,94,116,18,2,2,steel);g(20,94,111,2,2,6,steel);}
 const raio12=criaRaio(T,!gl),apoio12=new T.Group();scene.add(raio12.grupo,apoio12);
 {const g=(...a)=>box(apoio12,...a);
 for(const [x,z,w,d] of [[62,0,125,55],[187,0,96.5,55],[230,63,55,20],[0,62,55,90],[0,152,55,15]])for(const u of [x+3,x+w-7])for(const v of [z+3,z+d-7])g(u,v,0,4,4,15,iron);
 g(0,94,99,5,2,2,steel);g(4,94,99,2,2,18,steel);g(4,94,116,18,2,2,steel);g(20,94,111,2,2,6,steel);}
 for(const [g,z,w,d] of [[fridge5,101,60,70],[fridge6,91,70,69],[fridge10,98,63,63]]){const f=(...a)=>box(g,...a),x=280-d;
 f(x,z,0,d,w,180,steel);
 for(const [y,h] of [[0,120],[121,59]])f(x-5.9,z,y,5.9,w,h,0xd0d7d9);
 f(x-7,z+4,85,1.2,2,30,iron);f(x-7,z+4,125,1.2,2,22,iron);}
 // Opção 4: casca com as medidas da trena (285, 170 e 166); profundidade de 274 estimada.
 const shell4=new T.Group(),extra4=new T.Group(),D4=274;scene.add(shell4,extra4);
 const r=(...a)=>box(shell4,...a),e4=(...a)=>box(extra4,...a),sides4=[];
 for(let x=0;x<285;x+=55)for(let z=0;z<D4;z+=55)r(x,z,-3,Math.min(54.5,285-x),Math.min(54.5,D4-z),3,0xd5cfc4);
 r(0,-5,0,285,5,234,0xe1ded6);
 for(let x=0;x<285;x+=40)for(let y=86;y<150;y+=16)r(x,.1,y,Math.min(39.6,285-x),.4,15.6,0xf5f4ed);
 for(const [x,door,wide] of [[-5,90,170],[285,86,166]])sides4.push(r(x,0,0,5,wide,234,0xe9e7df),r(x,wide+door,0,5,D4-wide-door,234,0xe9e7df),r(x,wide,210,5,door,24,0xe9e7df));
 for(let x=300;x<625;x+=55)for(let z=0;z<D4;z+=55)e4(x,z,-3,Math.min(54.5,625-x),Math.min(54.5,D4-z),3,0xd5cfc4);
 e4(300,-5,0,325,5,234,0xe1ded6);
 const mid4=[e4(285,0,0,15,166,234,0xe9e7df),e4(285,252,0,15,22,234,0xe9e7df)],end4=e4(625,0,0,5,D4,234,0xe9e7df);
 const rooms=new T.Group();extra.add(rooms);const q=(...args)=>box(extra,...args),h0=(...args)=>box(rooms,...args);
 for(let x=295;x<620;x+=55)for(let z=0;z<245;z+=55)h0(x,z,-3,Math.min(54.5,620-x),Math.min(54.5,245-z),3,0xd5cfc4);
 h0(295,-5,0,325,5,234,0xe1ded6);
 h0(280,0,0,15,144.5,234,0xe9e7df);h0(280,230.5,0,15,14.5,234,0xe9e7df);
 const end=h0(620,0,0,5,245,234,0xe9e7df);
 const fr0=extra.children.length;
 q(315,5,0,60,70,180,steel);
 for(const [y,h] of [[0,120],[121,59]])q(315,75,y,60,5.9,h,0xd0d7d9);
 q(339,81,145,12,.4,18,iron);
 const auxFridge=extra.children.slice(fr0);
 base(390,0,0,80,52,'doors',extra);
 q(470,0,0,70,50,210,white);
 for(const [y,h] of [[13,58],[169,41]]){
 q(470,50,y,70,2,h,front);q(471,52,y+(y===13?h-3:1),68,.4,2,steel)
 }
 for(const [y,h] of [[72,53],[127,40]]){
 q(471.6,50,y,66.8,1.5,h,iron);q(475,51.5,y+3,60,.5,h-6,0x171f24);
 q(478,52,y+h-13,54,1.4,2,steel);q(522,52,y+h-8,7,.6,3,0x6bbaa3)
 }
 let yaw=0,pitch=.78,zoom=1,panX=0,panY=0,half=200,ratio=1;
 // Cotas: começo e fim de cada módulo na parede, com a divisa riscada sobre a bancada.
 function segments(opt,view){
 const list=[];
 if(view!==0){
 const shift=opt>2?5:0,y=218;
 for(const [from,w,name] of [[315,60,'Geladeira'],[390,80,'Apoio'],[470,70,'Torre']]){
 if(opt>=4&&opt!==8&&name==='Geladeira')continue;
 const u=from+shift;list.push({a:[u,y,1],b:[u+w,y,1],w,name,ticks:[[[u,y+5,1],[u,y-7,1]],[[u+w,y+5,1],[u+w,y-7,1]]]});
 }
 if(view===1)return list;
 }
 const top=opt>=10?87.8:opt>=8?89:opt===7?87.8:opt===6?84.8:opt>2?90.8:87,y=top+15,reach=opt>=10?58:opt>=8?52:opt===7?58:opt>2?55:51;
 const add=(a,b,d,w,name,free)=>{
 const tick=([x,z])=>free?[[x,y+4,z],[x,y-4,z]]:[[x,y+4,z],[x,top,z],[x+d[0]*reach,top,z+d[1]*reach]];
 list.push({a:[a[0],y,a[1]],b:[b[0],y,b[1]],w,name,free,ticks:[tick(a),tick(b)]});
 };
 if(opt<3){const group=[ 'u',kitchen,kitchen3][opt];for(const m of autos)if(m.group===group){const inn=p=>p.map((n,i)=>n+m.d[i]*.6);add(inn(m.a),inn(m.b),m.d,m.w,m.name)}return list}
 const back=(a,b,name,free)=>add([a,.6],[b,.6],[0,1],b-a,name,free);
 const left=(a,b,name,free)=>add([.6,a],[.6,b],[1,0],b-a,name,free);
 const right=(a,b,name,free)=>add([284.4,a],[284.4,b],[-1,0],b-a,name,free);
 if(opt===11){
 back(0,62,'Fechado',true);back(62,107,'Gavetas');back(107,187,'Cooktop');back(187,283.5,'Canto');back(283.5,285,'',true);
 left(0,56.8,'Fechado',true);left(56.8,62,'',true);left(62,152,'Pia');left(152,167,'Pano');right(0,63,'Fechado',true);right(63,83,'Temperos');
 for(const [a,b,name,free] of [[83,98,'Livre',true],[98,161,'Geladeira'],[161,166,'',true]])list.push({a:[205,.5,a],b:[205,.5,b],w:b-a,name,free,ticks:[a,b].map(z=>[[201,.5,z],[211,.5,z]])});
 return list;
 }
 if(opt===10){
 back(0,63.5,'Fechado',true);back(63.5,108.5,'Gavetas');back(108.5,188.5,'Cooktop');back(188.5,283.5,'Canto L');
 left(0,56.5,'Fechado',true);left(56.5,63.5,'Régua');left(63.5,153.5,'Pia');left(153.5,170,'Livre',true);right(0,95,'Canto L');
 for(const [a,b,name,free] of [[95,98,'',true],[98,161,'Geladeira'],[161,166,'',true]])list.push({a:[205,.5,a],b:[205,.5,b],w:b-a,name,free,ticks:[a,b].map(z=>[[201,.5,z],[211,.5,z]])});
 return list;
 }
 if(opt>=8){
 back(0,93,'Canto');back(93,173,'Cooktop');back(173,192,'Vão',true);back(192,285,'Canto');
 if(opt===9){
 left(0,52,'Canto');left(52,57,'',true);left(57,137,'Pia');left(137,170,'Livre',true);
 right(0,52,'Canto');right(52,98,'Livre',true);
 for(const [a,b,name,free] of [[98,161,'Geladeira'],[161,166,'',true]])list.push({a:[205,.5,a],b:[205,.5,b],w:b-a,name,free,ticks:[a,b].map(z=>[[201,.5,z],[211,.5,z]])});
 }else  for(const fn of [left,right]){fn(0,52,'Canto');fn(52,57,'',true);fn(57,137,fn===left?'Pia':'Gaveta');fn(137,fn===left?170:166,'Livre',true)}
 return list;
 }
 if(opt===6){
 back(0,94,'Canto');back(94,134,'Gavetas');back(134,214,'Cooktop');back(214,254,'1 porta');back(254,285,'Painel');
 left(0,53.5,'Canto');left(53.5,133.5,'Pia');left(133.5,153.5,'Toalha');left(153.5,170,'Livre',true);
 for(const [a,b,name,free] of [[55,91,'Livre',true],[91,161,'Geladeira'],[161,166,'Folga',true]])
 list.push({a:[196,.5,a],b:[196,.5,b],w:b-a,name,free,ticks:[[[190,.5,a],[204,.5,a]],[[190,.5,b],[204,.5,b]]]});
 list.push({a:[60,0,157],b:[60,84.5,157],w:84.5,text:'≈ 85',name:'Altura',ticks:[[[56,0,157],[64,0,157]],[[56,84.5,157],[64,84.5,157]]]});
 if(zoom>1.5){
 const f=(t,y)=>[t,y,52],l=(t,y)=>[52,y,t];
 for(const [a,b,name,at] of [[54,94,'Porta',f],[94,134,'Gavetas',f],[134,174,'Porta',f],[174,214,'Porta',f],[214,254,'1 porta',f],[254,285,'Painel',f],[53.5,133.5,'Pia',l],[133.5,153.5,'Toalha',l]])
 list.push({a:at(a,9),b:at(b,9),w:b-a,name,ticks:[a,b].map(t=>[at(t,6),at(t,81)])});
 }
 return list;
 }
 if(opt===7){
 back(0,103,'Canto');back(103,148,'Gavetas');back(148,238,'Cooktop');back(238,283,'1 porta');back(283,285,'Folga',true);
 left(0,56.5,'Canto');left(56.5,63.5,'Régua');left(63.5,153.5,'Pia');left(153.5,170,'Livre',true);
 for(const [a,b,name,free] of [[58,91,'Livre',true],[91,161,'Geladeira'],[161,166,'Folga',true]])
 list.push({a:[196,.5,a],b:[196,.5,b],w:b-a,name,free,ticks:[[[190,.5,a],[204,.5,a]],[[190,.5,b],[204,.5,b]]]});
 list.push({a:[63,0,157],b:[63,87.5,157],w:87.5,text:'≈ 87,5',name:'Altura',ticks:[[[59,0,157],[67,0,157]],[[59,87.5,157],[67,87.5,157]]]});
 if(zoom>1.5){
 const f=(t,y)=>[t,y,58],l=(t,y)=>[58,y,t];
 for(const [a,b,name,at] of [[61.5,103,'Porta',f],[103,148,'Gavetas',f],[148,193,'Porta',f],[193,238,'Porta',f],[238,283,'Porta',f],[63.5,108.5,'Porta',l],[108.5,153.5,'Porta',l]])
 list.push({a:at(a,9),b:at(b,9),w:b-a,name,ticks:[a,b].map(t=>[at(t,6),at(t,84)])});
 }
 return list;
 }
 back(0,98,'Canto');back(98,158,'Gavetas');back(158,218,'Cooktop');if(opt===5){back(218,258,'1 porta');back(258,285,'Painel')}else{back(218,226,'Régua');back(226,285,'Canto')}
 left(0,59,'Canto');left(59,139,'Pia');left(139,159,'Temperos');left(159,170,'Livre',true);
 if(opt!==5)right(0,98,'Canto');
 if(opt===3){right(98,158,'1 porta');right(158,166,'Livre',true)}
 else for(const [a,b,name,free] of opt===5?[[55,91,'Livre',true],[91,161,'Geladeira'],[161,166,'Folga',true]]:[[98,101,'Folga',true],[101,161,'Geladeira'],[161,166,'Folga',true]])
 list.push({a:[196,.5,a],b:[196,.5,b],w:b-a,name,free,ticks:[[[190,.5,a],[204,.5,a]],[[190,.5,b],[204,.5,b]]]});
 // Com zoom, a largura aparece também na frente, junto ao rodapé.
 if(zoom>1.5){
 const front=(a,b,w,name,at,seam)=>list.push({a:at(a,7),b:at(b,7),w,name,ticks:[a,b].map(t=>[at(t,4),at(t,seam??84)])});
 const f=(t,y)=>[t,y,53],l=(t,y)=>[53,y,t],q=(t,y)=>[232,y,t];
 front(59,98,39,'Porta',f);front(98,158,60,'Gavetas',f);front(158,218,60,'Cooktop',f);if(opt===5){front(218,258,40,'1 porta',f);front(258,285,27,'Painel',f)}else front(218,226,8,'Régua',f);
 front(59,139,80,'Pia',l);front(139,159,20,'Temperos',l);
 if(opt!==5)front(59,98,39,'Porta',q);if(opt===3)front(98,158,60,'1 porta',q);
 }
 list.push({a:[60,0,162],b:[60,90.5,162],w:90.5,text:'≈ 90',name:'Altura',ticks:[[[56,0,162],[64,0,162]],[[56,90.5,162],[64,90.5,162]]]});
 return list;
 }
 // Vista por trás da parede da pia: água e esgoto medidos com a trena, a partir do canto e do chão.
 const behind=(opt,view)=>opt>2&&view!==1&&yaw<-.25;
 function plumbing(opt,view){
 const list=segments(opt,view).filter(m=>!(m.a[0]===.6&&m.b[0]===.6)),x=-.6;
 const parts=opt===11?[[0,56.8,'Fechado',true],[56.8,62,'Régua'],[62,152,'Pia'],[152,167,'Pano'],[167,170,'',true]]:opt===10?[[0,56.5,'Fechado',true],[56.5,63.5,'Régua'],[63.5,153.5,'Pia'],[153.5,170,'Livre',true]]:opt>=8?[[0,52,'Canto'],[52,57,'',true],[57,137,'Pia'],[137,170,'Livre',true]]:opt===7?[[0,56.5,'Canto'],[56.5,63.5,'Régua'],[63.5,153.5,'Pia'],[153.5,170,'Livre',true]]:opt===6?[[0,53.5,'Canto'],[53.5,133.5,'Pia'],[133.5,153.5,'Toalha'],[153.5,170,'Livre',true]]:[[0,59,'Canto'],[59,139,'Pia'],[139,159,'Temperos'],[159,170,'Livre',true]];
 for(const [a,b,name,free] of parts)list.push({a:[x,-9,a],b:[x,-9,b],w:b-a,name,free,ticks:[a,b].map(t=>[[x,-13,t],[x,free&&t===b?-5:opt===7?85:opt===6?82:88,t]])});
 for(const [name,z,y,color,pos] of [['Água',95,100,'#1f6fb5',.78],['Esgoto',102,48,'#7a4a21',.5]]){
 list.push({a:[x,y,0],b:[x,y,z],w:z,name,color,first:true,dot:[x,y,z],ticks:[[[x,y-4,0],[x,y+4,0]]]});
 list.push({a:[x,0,z],b:[x,y,z],w:y,name:'Do chão',color,first:true,pos,ticks:[[[x,0,z-3],[x,0,z+3]]]});
 }
 return list;
 }
 const ray=new T.Raycaster();
 function paint(svg,opt,view,W,H){
 const at=p=>{const v=new T.Vector3(...p).project(camera);return [(v.x+1)*W/2,(1-v.y)*H/2]};
 const solid=[];scene.traverseVisible(o=>{if(o.isMesh)solid.push(o)});
 const seen=p=>{
 const v=new T.Vector3(...p),n=v.clone().project(camera);ray.setFromCamera(new T.Vector2(n.x,n.y),camera);
 const hit=ray.intersectObjects(solid,false)[0];return !hit||hit.distance>ray.ray.origin.distanceTo(v)-2;
 };
 const path=points=>points.map((p,i)=>(i?'L':'M')+at(p).map(n=>n.toFixed(1)).join(' ')).join('');
 let lines='',labels='',dots='';const used=[];
 const items=(behind(opt,view)?plumbing:segments)(opt,view).map(m=>{
 const a=at(m.a),b=at(m.b),mid=m.a.map((n,i)=>(n+m.b[i])/2);
 return {...m,pa:a,pb:b,size:Math.hypot(a[0]-b[0],a[1]-b[1]),visible:seen(mid)};
 }).sort((a,b)=>!!b.first-!!a.first||b.visible-a.visible||b.size-a.size);
 for(const m of items){
 const color=m.color??(m.free?'#a4570c':m.name==='Régua'||m.name==='Painel'?'#a4570c':'#0b6b5b'),fade=m.visible?1:.22;
 const parts=[[path([m.a,m.b]),fade],...m.ticks.map(t=>[path(t),seen(t[t.length-1])?1:.22])];
 for(const [d,o] of parts)lines+='<g opacity="'+o+'" fill="none"><path d="'+d+'" stroke="#fff" stroke-opacity=".75" stroke-width="3.4"/><path d="'+d+'" stroke="'+color+'" stroke-width="1.5"/></g>';
 if(m.dot){const [cx,cy]=at(m.dot);dots+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="6" fill="'+color+'" stroke="#fff" stroke-width="2"/>'}
 if(!m.visible)continue;
 const num=m.text??String(Math.round(m.w*10)/10).replace('.',','),pos=m.pos??.5,mx=m.pa[0]+(m.pb[0]-m.pa[0])*pos,y=m.pa[1]+(m.pb[1]-m.pa[1])*pos;
 for(const text of [m.name+' '+num,num]){
 const w=text.length*6.6+8,x=mx>=0&&mx<=W?Math.max(w/2+2,Math.min(W-w/2-2,mx)):mx,rect=[x-w/2,y-9,x+w/2,y+9];
 if(text!==num&&m.size<w*.8)continue;
 if(rect[2]<0||rect[0]>W||rect[3]<0||rect[1]>H||used.some(u=>u[0]<rect[2]&&u[2]>rect[0]&&u[1]<rect[3]&&u[3]>rect[1]))continue;
 used.push(rect);
 labels+='<rect x="'+rect[0].toFixed(1)+'" y="'+rect[1].toFixed(1)+'" width="'+w.toFixed(1)+'" height="18" rx="5" fill="'+color+'"/><text x="'+x.toFixed(1)+'" y="'+(y+4.2).toFixed(1)+'">'+text+'</text>';
 break;
 }
 }
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 svg.innerHTML=lines+dots+'<g fill="#fff" text-anchor="middle" font-family="system-ui" font-size="12" font-weight="650">'+labels+'</g>';
 }
 const clampPan=()=>{const m=1-1/zoom;panX=Math.max(-half*ratio*m,Math.min(half*ratio*m,panX));panY=Math.max(-half*m,Math.min(half*m,panY))};
 const perPx=()=>2*half/(zoom*(canvas.clientHeight||1));
 return {
 turn(dx,dy){const f=1/Math.sqrt(zoom);yaw=Math.max(-1.35,Math.min(1.35,yaw-dx*.009*f));pitch=Math.max(.1,Math.min(1.55,pitch+dy*.008*f))},
 pan(dx,dy){const u=perPx();panX-=dx*u;panY+=dy*u;clampPan()},
 zoom(f,px,py){const u=perPx(),next=Math.max(1,Math.min(8,zoom*f)),d=u*(1-zoom/next);panX+=px*d;panY-=py*d;zoom=next;clampPan()},
 reset(){yaw=0;pitch=.78;zoom=1;panX=panY=0},back(){yaw=-1.25;pitch=.3;zoom=1;panX=panY=0},
 limpa(){raio12.limpa()},toca(x,y){ray.setFromCamera(new T.Vector2(x,y),camera);return raio12.toca(ray,Math.round(x*14)+'/'+Math.round(y*14))},
 draw(air,heat,opt,view,svg,raio,frente){
 const second=opt>0;
 const main=!second||view!==1;
 const m4=opt>=3;auxFridge.forEach(o=>o.visible=opt<4||opt===8);shell.forEach(o=>o.visible=main&&!m4);shell4.visible=main&&m4;extra4.visible=m4&&view!==0;rooms.visible=!m4;extra.position.x=m4?5:0;old.forEach(o=>o.visible=!second);
 upper.visible=air&&!second;burner.visible=heat&&!second;
 kitchen.visible=opt===1&&main;flame.visible=kitchen.visible&&heat;
 kitchen3.visible=opt===2&&main;flame3.visible=kitchen3.visible&&heat;
 kitchen4.visible=m4&&main&&opt<6;med.visible=opt===7&&main;flame8.visible=med.visible&&heat;henn.visible=opt===6&&main;flame7.visible=henn.visible&&heat;arm4.visible=opt===3&&main;fridge5.visible=opt===4&&main;right4.visible=(opt===3||opt===4)&&main;end6.visible=opt===5&&main;fridge6.visible=opt>=5&&opt<8&&main;flame4.visible=kitchen4.visible&&heat;extra.visible=second&&view!==0;allureDrawer.visible=opt===8;allure.visible=(opt===8||opt===9)&&main;plan11.visible=opt===10&&main;flame11.visible=plan11.visible&&heat;plan12.visible=opt===11&&main;flame12.visible=plan12.visible&&heat;fridge10.visible=opt>=9&&main;raio12.grupo.visible=apoio12.visible=!!raio;if(raio){plan12.visible=flame12.visible=fridge10.visible=false;raio12.frentes(frente)}flame9.visible=allure.visible&&heat;
 end.visible=end4.visible=yaw<.05;mid4.forEach(o=>o.visible=view===2?Math.abs(yaw)<.3:yaw>-.05);
 rooms.children.filter(o=>o.position.x===287.5).forEach(o=>o.visible=view===2?Math.abs(yaw)<.3:yaw>-.05);
 const center=[140,457.5,310][view]+(m4?3:0),span=[290,335,630][view]+(m4?8:0),deep=m4?283:250,cz=m4?137:120;
 for(const list of [sides,sides4])list.forEach((o,i)=>o.visible=main&&(m4===(list===sides4))&&(i<3?yaw>-.05:(view!==2&&yaw<.05)));
 const W=canvas.clientWidth,H=canvas.clientHeight;if(!W||!H)return;
 renderer.setSize(W,H,false);const aspect=ratio=W/H;
 const width=span*Math.cos(yaw)+deep*Math.abs(Math.sin(yaw)),depth=span*Math.abs(Math.sin(yaw))+deep*Math.cos(yaw);
 half=.525*Math.max(width/aspect,234*Math.cos(pitch)+depth*Math.sin(pitch));
 clampPan();const hw=half*aspect/zoom,hh=half/zoom;
 Object.assign(camera,{left:panX-hw,right:panX+hw,top:panY+hh,bottom:panY-hh});
 camera.position.set(center+700*Math.sin(yaw)*Math.cos(pitch),117+700*Math.sin(pitch),cz+700*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(center,117,cz);camera.updateProjectionMatrix();renderer.render(scene,camera);if(svg)paint(svg,opt,view,W,H);
 }};
}

// Orthographic software rendering for devices with WebGL disabled.
