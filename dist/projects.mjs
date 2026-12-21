import {projectCode} from './sync.mjs?v=20261124-original';

const storage='traco-projetos-v1';
const valid=id=>typeof id==='string' && /^[A-Za-z0-9_-]{16,64}$/.test(id);

export function projectMenu(select) {
  const params=new URLSearchParams(location.hash.slice(1));
  const current=projectCode(location.hash);
  const projects=new Map();
  try {
    for(const [id,label] of JSON.parse(localStorage.getItem(storage)||'[]'))
      if(valid(id) && typeof label==='string') projects.set(id,label);
  } catch {}
  const mother=params.get('mae');
  const other=params.get('adalberto');
  if(current && valid(other) && current!==other){
    projects.set(current,'Casa da mãe');
    projects.set(other,'Casa Adalberto');
  }
  if(current && valid(mother) && current!==mother){
    projects.set(mother,'Casa da mãe');
    projects.set(current,'Casa Adalberto');

  }
  // Keep private project codes in the fragment or local storage only.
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
    const mom=entries.find(([,label])=>label==='Casa da mãe')?.[0];
    const home=entries.find(([,label])=>label==='Casa Adalberto')?.[0];
    if(mom && home){
      const both=document.createElement('button');
      both.textContent='Copiar os dois';
      both.title='Copiar um link privado que abre as duas casas em outro aparelho';
      both.setAttribute('aria-live','polite');
      both.onclick=async()=>{
        const url=id===mom?address(mom)+'&adalberto='+home:address(home)+'&mae='+mom;
        try {
          await navigator.clipboard.writeText(url);
          both.textContent='Link copiado';
          setTimeout(()=>both.textContent='Copiar os dois',2000);
        } catch {window.prompt('Link privado das duas casas',url);}
      };
      nav.append(both);
    }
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
