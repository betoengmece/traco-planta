import {interval} from './geometry.mjs';

// Cotas da cozinha da Casa Adalberto, tiradas da própria planta: mudam junto com as paredes.
export function adalbertoDimensions(project) {
  const wall=id=>project.walls.find(item=>item.id===id);
  const right=wall('ad-right');
  const sink=wall('ad-cook');
  const opposite=wall('c029cd70-ba0d-4fb8-9492-e4ac2c179b94');
  const left=wall('ad-entry');
  if (!right || !sink || !opposite || !left) return null;
  const face=right.a.x-right.thickness/2;
  const top=sink.a.y+sink.thickness/2;
  const bottom=opposite.a.y-opposite.thickness/2;
  const inner=left.a.x+left.thickness/2;
  if (face<=inner || bottom<=top) return null;
  const door=item=>{
    const opening=project.openings.find(o=>o.type==='door' && o.wallId===item.id);
    if (!opening) return null;
    const [start,end]=interval(opening,item);
    return [item.a.x+start,item.a.x+end];
  };
  const cm=(a,b)=>Math.round((b-a)*1000)/10;
  const line=(a,b,extra)=>({a,b,cm:cm(...(a.y===b.y ? [a.x,b.x] : [a.y,b.y])),...extra});
  const h=(from,to,y,extra)=>line({x:from,y},{x:to,y},extra);
  const out=right.a.x+right.thickness/2+.2;
  const measured=[line({x:out,y:top},{x:out,y:bottom},{row:0})];
  const estimated=[];
  for (const [item,y,row] of [[sink,top+.14,-1],[opposite,bottom-.14,1]]) {
    const span=door(item);
    if (!span) continue;
    measured.push(h(span[1],face,y,{row}));
    estimated.push(h(span[0],span[1],y+(row<0 ? .3 : -.12),{reference:true}));
  }
  estimated.push(h(inner,face,(top+bottom)/2,{reference:true,approximate:true}));
  return {out,measured,estimated};
}
