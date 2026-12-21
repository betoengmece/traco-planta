import {projectCode} from './sync.mjs?v=20261124-original';

const storage='traco-projetos-v1';
const valid=id=>typeof id==='string' && /^[A-Za-z0-9_-]{16,64}$/.test(id);

export function projectMenu(select) {
  const home='09b5ff243bed4e4daeac84d3b9d22d34';
  const mother='Cn5vQhxeiEcyNuU4rBT5J4';
  const projects=new Map([[home,'Casa Adalberto'],[mother,'Casa da mãe']]);
  const current=projectCode(location.hash)||home;
  if(!projectCode(location.hash))history.replaceState(null,'',location.pathname+location.search+'#p='+current);
  try {
    for(const [id,label] of JSON.parse(localStorage.getItem(storage)||'[]'))
      if(valid(id) && !projects.has(id) && typeof label==='string') projects.set(id,label);
  } catch {}
  const nav=document.createElement('nav');
  nav.setAttribute('aria-label','Links dos projetos');
  nav.className='project-links';
  const style=document.createElement('style');
  style.textContent=`
    .project-links{display:flex;align-items:center;flex:none;gap:6px;background:var(--white);border-bottom:1px solid var(--line);padding:5px 12px;overflow-x:auto}
    .project-links a,.project-links button{font:600 13px/1.25 system-ui;white-space:nowrap;background:transparent;border:1px solid var(--line);border-radius:8px;text-decoration:none;color:var(--accent);padding:7px 11px}
    .project-links a[aria-current]{background:var(--accent);border-color:var(--accent);color:white}
    .project-links a:hover:not([aria-current]),.project-links button:hover{background:var(--pale)}
    .project-links button{margin-left:auto;border-color:transparent}
    .project-links [aria-disabled=true],.project-links button:disabled{opacity:.55;pointer-events:none}
    @media(max-width:540px){.project-links{padding:4px 6px;gap:4px}.project-links a,.project-links button{font-size:12px;padding:8px 6px}}
  `;
  document.head.append(style);
  select.closest('header').after(nav);
  const address=id=>location.origin+location.pathname+'#p='+id;
  const syncLock=()=>{
    for(const link of nav.querySelectorAll('a')){
      if(select.disabled)link.setAttribute('aria-disabled','true');
      else link.removeAttribute('aria-disabled');
    }
    for(const button of nav.querySelectorAll('button'))button.disabled=select.disabled;
  };
  new MutationObserver(syncLock).observe(select,{attributes:true,attributeFilter:['disabled']});
  function navigate(hash){
    if(select.disabled)return;
    location.replace(location.pathname+location.search+hash);
    location.reload();
  }
  function renderLinks(id){
    nav.replaceChildren();
    nav.hidden=!projects.size;
    const entries=[...projects];
    for(const [code,name] of entries){
      const link=document.createElement('a');
      link.textContent=name;
      link.href=address(code);
      if(code===id)link.setAttribute('aria-current','page');
      link.onclick=event=>{
        if(!select.disabled && (event.ctrlKey||event.metaKey||event.shiftKey))return;
        event.preventDefault();
        if(code!==id)navigate(link.hash);
      };
      nav.append(link);
    }
    const both=document.createElement('button');
    both.textContent='Copiar link geral';
    both.title='Qualquer pessoa com o link pode abrir e editar as duas casas';
    both.setAttribute('aria-live','polite');
    both.onclick=async()=>{
      const url=location.origin+location.pathname;
      try {
        await navigator.clipboard.writeText(url);
        both.textContent='Link copiado';
        setTimeout(()=>both.textContent='Copiar link geral',2000);
      } catch {window.prompt('Link público das duas casas',url);}
    };
    nav.append(both);
    syncLock();
  }
  const render=id=>{
    renderLinks(id);
    select.replaceChildren();
    if(!projects.has(id)) select.add(new Option('Projetos',''));
    for(const [code,name] of projects) select.add(new Option(name,code));
    select.add(new Option('Abrir outro link…','link'));
    select.value=projects.has(id)?id:'';
    select.title=(projects.get(id)||'Projetos')+' · Trocar projeto';
  };
  function persist(){
    try { localStorage.setItem(storage,JSON.stringify([...projects])); } catch {}
  }
  persist();
  render(current);
  select.onchange=()=>{
    let target=select.value;
    const active=projectCode(location.hash);
    render(active);
    if(target==='link'){
      const input=window.prompt('Cole o link do outro projeto');
      if(!input)return;
      try {
        const hash=new URL(input).hash;
        target=projectCode(hash);
        if(target && /&(mae|adalberto)=/.test(hash))return navigate(hash);
      } catch { target=null; }
      if(!target)return window.alert('Confira o link do projeto.');
    }
    if(!valid(target)||target===active)return;
    // Navigate as a document so the previous editor and sync loop are closed.
    navigate('#p='+target);
  };
  return data=>{
    const id=projectCode(location.hash);
    if(!id)return;
    const name=data.original?.name||data.name;
    if(!projects.has(id)) projects.set(id,name==='Levantamento da casa'?'Casa da mãe':name||'Projeto');
    persist();
    render(id);
    document.title=projects.get(id)+' · Traço Planta';
  };
}
