import {measure,changed,cost} from './quantities.mjs';

const fmt=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:2});
const cash=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const presets=[
  ['Piso','floor'],['Azulejo','net'],['Pintura de paredes','net'],['Pintura de teto','floor'],
  ['Rodapé','edge','m'],['Hidráulica',null,'ponto'],['Elétrica',null,'ponto'],
  ['Demolição','demo'],['Construção de parede','build'],['Impermeabilização','floor'],
  ['Retirada de piso','floor'],['Entulho',null,'m³'],['Outro serviço',null,'verba']
];
const sum=(arr,key)=>arr.reduce((s,v)=>s+(v[key]||0),0);
const numberBox=(key,value,placeholder='0')=>`<input data-k="${key}" inputmode="decimal" value="${esc(value?.toString().replace('.',',')??'')}" placeholder="${placeholder}">`;
function parse(s){
  s=s.trim();
  if(!s)return null;
  if(/^\d{1,3}(\.\d{3})+,\d+$/.test(s))s=s.replaceAll('.','');
  return /^\d+([.,]\d*)?$/.test(s)&&Number(s.replace(',','.'))<=1e8?Number(s.replace(',','.')):NaN;
}

export function openBudget(el,p,prev,title,data,save,toast){
  const {rooms,cells}=measure(p);
  const general={id:'all',name:'Obra geral',demo:prev?changed(prev,p):0,build:changed(p,prev)};
  const draft=structuredClone(data??{areas:{},reserve:0});
  const areas=[...rooms,general];
  for(const id of Object.keys(draft.areas)){
    if(!areas.some(a=>a.id===id))areas.push({id,name:draft.areas[id].name||id,manual:true,missing:!id.startsWith('extra-')});
  }
  for(const a of areas){
    a.info=draft.areas[a.id]??={rows:[],name:a.name};
  }
  let active=rooms.find(r=>r.name==='Cozinha')??areas[0],dirty=false,busy=false;
  const $=sel=>el.querySelector(sel);
  const rows=()=>areas.flatMap(a=>{
    const covered=a.info.rows.filter(r=>r.tile).reduce((v,r)=>v+cost(r,a).qty,0);
    return a.info.rows.map((r,i)=>({a,r,i,covered,...cost(r,r.discount?{...a,net:Math.max(0,(a.net||0)-covered)}:a)}));
  });
  const totals=()=>{
    const list=rows(),base=sum(list,'total'),reserve=Math.round(base*(draft.reserve||0))/100;
    return {list,base,reserve,total:base+reserve};
  };
  function issue(msg){$('#notice').textContent=msg;}
  function edit(){dirty=true;issue('Alterações não salvas');}
  const guard=e=>{if(dirty)e.preventDefault();};
  window.addEventListener('beforeunload',guard);
  function close(){
    if(busy||dirty&&!confirm('Descartar as alterações do orçamento?'))return;
    window.removeEventListener('beforeunload',guard);el.close();el.replaceChildren();
  }
  el.oncancel=e=>{e.preventDefault();close();};
  el.innerHTML=`<header><div><small>${esc(p.name)} · ${esc(title)}</small><h2>Orçamento da etapa</h2></div>
    <button id="csv" class="plain">Baixar CSV</button><button class="plain" id="dismiss" aria-label="Fechar">✕</button></header>
    <section class="bbody"><aside><div class="bmap"></div><div id="places"></div>
    <button class="plain" id="extra">+ Ambiente manual</button></aside>
    <div class="bmain"><div id="details"></div><div id="lineitems"></div>
    <details class="bhelp"><summary>Como as medidas e os custos são calculados?</summary>
    <p>O piso usa a área interna entre as faces das paredes. O teto segue a área do piso. Portas e janelas são descontadas da parede bruta conforme a altura e o peitoril. O comprimento das paredes inclui os vãos. Ajuste o rodapé para descontar portas.</p>
    <p>As medidas são estimativas. Confira a divisão dos ambientes integrados, paredes inclinadas e espaços sem fechamento. Depois de alterar a planta, revise os ambientes numerados. Use um ambiente manual em áreas externas.</p>
    <p>Uma quantidade digitada fica fixa. Apague para voltar à medida da planta. Perdas aumentam só o material. Se usar azulejo e pintura na mesma parede, divida as áreas entre os dois itens. Para preço fechado, informe o valor em uma única coluna e use quantidade 1.</p>
    <p>Em Obra geral, demolição e construção comparam os trechos de parede com a etapa anterior, uma vez por parede, descontando vãos. Mudanças só na altura, espessura ou abertura precisam de lançamento manual. Cada etapa tem orçamento independente.</p></details></div></section>
    <footer><div id="summary"></div><label>Reserva (%)${numberBox('reserve',draft.reserve)}</label><div class="btotal">Total da etapa<strong></strong></div>
    <div class="bsave"><button class="primary" id="savecost">Salvar orçamento</button><small id="notice" role="status"></small></div></footer>`;
  $('#dismiss').onclick=close;
  function valid(){
    const bad=$('[aria-invalid=true]');
    if(bad){bad.focus();issue('Confira o valor destacado.');return false;}
    return true;
  }
  function select(a){if(valid()){active=a;render();}}
  $('#extra').onclick=()=>{
    if(!valid())return;
    const id='extra-'+crypto.randomUUID(),info=draft.areas[id]={name:'Novo ambiente',rows:[]};
    const a={id,manual:true,info};areas.push(a);edit();select(a);$('#areaName').select();
  };
  function map(){
    if(!cells.length)return;
    const lo=Math.min(...cells.map(c=>c[0])),top=Math.min(...cells.map(c=>c[1]));
    const w=Math.max(...cells.map(c=>c[0]+c[2]))-lo,h=Math.max(...cells.map(c=>c[1]+c[3]))-top;
    $('.bmap').innerHTML=`<svg role="img" aria-label="Selecione o cômodo na planta" viewBox="${lo} ${top} ${w} ${h}" shape-rendering="crispEdges">${cells.map(([x,y,width,height,id])=>`<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${!id?'#35564d':id===active.id?'#73d8ae':'#dfebe4'}" ${id?'data-area="'+rooms.findIndex(r=>r.id===id)+'"':''}/>`).join('')}</svg>`;
    $('.bmap').onclick=e=>{if(e.target.hasAttribute('data-area'))select(rooms[+e.target.dataset.area]);};
  }
  function render(){
    map();
    $('#places').innerHTML=areas.map((a,i)=>`<button data-a="${i}" aria-pressed="${active===a}"><span>${esc(a.info.name)}</span><small></small></button>`).join('');
    $('#places').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>select(areas[i]));
    const a=active,g=a===general;
    const metrics=g?[[sum(rooms,'floor'),'Piso medido'],[sum(rooms,'net'),'Paredes líquidas'],[a.demo,'A demolir'],[a.build,'A construir']]:
      [[a.floor,'Piso / teto'],[a.gross,'Parede bruta'],[a.holes,'Portas e janelas'],[a.net,'Parede líquida']];
    $('#details').innerHTML=`<div class="bname">${g?'<h2>Obra geral</h2>':'<input id="areaName" aria-label="Nome do ambiente" maxlength="55" value="'+esc(a.info.name)+'">'}<strong id="subtotal"></strong></div>
      ${a.manual?'<p>'+ (a.missing?'Ambiente sem correspondência na planta. Confira as quantidades antes de salvar.':'Informe as quantidades de cada serviço.')+'</p><button class="plain" id="drop">Excluir ambiente</button>':
      '<div class="bmetrics">'+metrics.map(([n,name])=>`<div>${name}<strong>${fmt(n)} m²</strong></div>`).join('')+'</div>'}
      ${g?'<p>'+(prev?'Comparação com a etapa anterior.':'A Original não tem etapa anterior. Informe as quantidades manualmente.')+' Lance aqui os serviços comuns à obra.</p>':''}
      <h3>Adicionar serviço</h3><div class="bchips">${presets.map(([name],i)=>`<button class="plain" data-add="${i}">+ ${name}</button>`).join('')}</div>`;
    if($('#drop'))$('#drop').onclick=()=>{
      if(!confirm('Excluir o ambiente e seus itens?'))return;
      delete draft.areas[a.id];areas.splice(areas.indexOf(a),1);edit();active=areas[0];render();
    };
    el.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{
      if(!valid())return;
      const [name,base,unit='m²']=presets[b.dataset.add];
      const auto=a[base]!=null?base:null;
      a.info.rows.push({name,tile:b.dataset.add==='1',paint:b.dataset.add==='2'&&!!auto,base:auto,unit,qty:auto?null:1});
      edit();lines();
      const last=$('#lineitems').lastElementChild;
      last.scrollIntoView({block:'nearest'});last.querySelector('[data-k="'+(auto?'mat':'qty')+'"]').select();
    });
    lines();$('.bmain').scrollTop=0;
  }
  function lines(){
    $('#lineitems').innerHTML=active.info.rows.map((r,i)=>`<article data-i="${i}">
      <div><input aria-label="Serviço" maxlength="90" data-k="name" value="${esc(r.name)}"><strong></strong><button class="plain" aria-label="Excluir item" data-del="${i}">×</button></div>
      <section><label>Qtd. ${r.base?'· planta':''}${numberBox('qty',r.qty,fmt(active[r.base]??0))}</label>
      <label>Unidade<input data-k="unit" maxlength="12" value="${esc(r.unit)}"></label>
      <label>Material R$/un.${numberBox('mat',r.mat)}</label>
      <label>Mão de obra R$/un.${numberBox('work',r.work)}</label>
      <label>Perda (%)${numberBox('loss',r.loss)}</label></section>
      ${r.paint?'<label class="discount"><input type="checkbox" data-k="discount" '+(r.discount?'checked':'')+'> Descontar azulejos da metragem automática</label>':''}
      <small></small></article>`).join('')||'<p>Escolha um serviço acima para lançar o primeiro custo.</p>';
    el.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{
      if(!confirm('Remover este item do orçamento?'))return;
      active.info.rows.splice(+b.dataset.del,1);edit();lines();
    });
    update();
  }
  function update(){
    const {list,total,reserve}=totals();
    areas.forEach((a,i)=>{
      const value=cash(sum(list.filter(l=>l.a===a),'total'));
      const b=$('[data-a="'+i+'"]');b.querySelector('small').textContent=value;b.querySelector('span').textContent=a.info.name;
      if(a===active)$('#subtotal').textContent=value;
    });
    for(const {a,i,r,qty,total,material,labor,covered} of list)if(a===active){
      const node=$('[data-i="'+i+'"]');
      node.querySelector('strong').textContent=cash(total);
      if(r.paint){
        node.querySelector('[data-k=discount]').disabled=r.qty!=null;
        node.querySelector('[data-k=qty]').placeholder=fmt(qty);
      }
      node.querySelector('small').textContent=(r.paint&&r.qty==null&&covered&&!r.discount?'Confira se há sobreposição com azulejos. ':'')+(r.base&&r.qty==null?'Da planta':'Manual')+' · '+fmt(qty)+' '+r.unit+' · Compra com perda '+fmt(qty*(1+(r.loss||0)/100))+' '+r.unit+' · Material '+cash(material)+' · Mão de obra '+cash(labor);
    }
    $('#summary').innerHTML='Materiais <b>'+cash(sum(list,'material'))+'</b><br>Mão de obra <b>'+cash(sum(list,'labor'))+'</b><br>Reserva <b>'+cash(reserve)+'</b>';
    $('.btotal strong').textContent=cash(total);
  }
  el.oninput=e=>{
    const t=e.target,k=t.dataset.k;
    const target=t.id==='areaName'?active.info:k==='reserve'?draft:active.info.rows[t.closest('article').dataset.i];
    const v=t.type==="checkbox"?t.checked:t.inputMode==='decimal'?parse(t.value):t.value;
    const bad=Number.isNaN(v)||typeof v==='string'&&!v.trim()||k==='qty'&&v==null&&!target.base;
    t.setAttribute('aria-invalid',String(bad));
    edit();
    if(bad)return issue('Preencha o campo destacado.');
    target[k||'name']=v;update();
  };
  $('#savecost').onclick=async()=>{
    if(!valid()||busy)return;
    busy=true;issue('Salvando…');el.inert=true;
    let result;
    try{result=await save(draft);}catch{result='error';}
    el.inert=false;busy=false;
    if(result==='saved'){dirty=false;close();toast('Orçamento salvo na nuvem.');}
    else issue(result==='conflict'?'Projeto alterado em outro aparelho. Baixe o CSV e reabra a etapa.':'Falha ao salvar. Tente novamente.');
  };
  $('#csv').onclick=()=>{
    if(!valid())return;
    const {list,base,reserve,total}=totals();
    const lines=[['Etapa','Ambiente','Serviço','Qtd.','Unidade','Material/un.','Mão de obra/un.','Perda %','Material','Mão de obra','Total'],
      ...list.map(({a,r,qty,material,labor,total})=>[title,a.info.name,r.name,qty,r.unit,r.mat||0,r.work||0,r.loss||0,material,labor,total]),
      ['Subtotal',base],['Reserva',reserve],['Total',total],[],['Ambiente','Piso m²','Parede bruta m²','Vãos m²','Parede líquida m²'],
      ...rooms.map(a=>[a.info.name,a.floor,a.gross,a.holes,a.net])];
    const csv=lines.map(line=>line.map(v=>typeof v==='number'?v.toFixed(4).replace('.',','):'"'+String(v).replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"').join(';')).join('\r\n');
    const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));
    link.download='Orçamento - '+title+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  };
  render();el.showModal();$('[aria-pressed=true]').scrollIntoView({inline:"nearest",block:"nearest"});
}
