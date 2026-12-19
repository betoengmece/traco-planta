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
  if(current && valid(mother) && current!==mother){
    projects.set(mother,'Casa da mãe');
    projects.set(current,'Casa Adalberto');
    history.replaceState(null,'',location.pathname+location.search+'#p='+current);
  }
  const render=id=>{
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
      try { target=projectCode(new URL(input).hash); } catch { target=null; }
      if(!target)return window.alert('Confira o link do projeto.');
    }
    if(!valid(target)||target===active)return;
    // Navigate as a document so the previous editor and sync loop are closed.
    location.replace(location.pathname+location.search+'#p='+target);
    location.reload();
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
