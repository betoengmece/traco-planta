import {length,pointAt,interval} from './geometry.mjs';
import {interiorLayout} from './interior-layout.mjs?v=20261126-reforma3';

const overlap=(a,b,c,d)=>Math.max(0,Math.min(b,d)-Math.max(a,c));
const height=w=>w.height??2.5;
function cuts(p,w){
  return p.openings.filter(o=>o.wallId===w.id).map(o=>[...interval(o,w),overlap(0,height(w),o.sill||0,(o.sill||0)+o.height)]);
}
// Compare physical spans, including walls that were split or redrawn under new IDs.
export function changed(p,other){
  if(!other)return 0;
  let area=0;
  for(const w of p.walls){
    const L=length(w),dx=(w.b.x-w.a.x)/L,dy=(w.b.y-w.a.y)/L;
    const along=q=>(q.x-w.a.x)*dx+(q.y-w.a.y)*dy;
    const near=q=>Math.abs((q.x-w.a.x)*dy-(q.y-w.a.y)*dx)<.002;
    let spans=[[0,L]];
    for(const v of other.walls){
      if(!near(v.a)||!near(v.b))continue;
      const [s,t]=[along(v.a),along(v.b)].sort((a,b)=>a-b);
      spans=spans.flatMap(([a,b])=>[[a,Math.min(b,s)],[Math.max(t,a),b]]).filter(([a,b])=>b>a);
    }
    for(const [a,b] of spans)area+=(b-a)*height(w)-cuts(p,w).reduce((sum,[s,t,h])=>sum+h*overlap(a,b,s,t),0);
  }
  return Math.max(0,area);
}

export function measure(p){
  const labels=interiorLayout(p).rooms;
  const walls=p.walls.filter(w=>length(w)>.001).map(w=>{
    const L=length(w), dx=(w.b.x-w.a.x)/L,dy=(w.b.y-w.a.y)/L;
    return {w,L,dx,dy,r:(w.thickness??p.wallThickness??.15)/2,holes:cuts(p,w)};
  });
  if(!walls.length)return {rooms:[],cells:[]};
  const diagonal=walls.some(w=>Math.abs(w.dx*w.dy)>1e-7);
  // Use wall faces as grid lines for straight plans. Inclined plans use a fine mesh.
  function axis(k){
    const points=walls.flatMap(({w,r})=>[w.a[k]-r,w.a[k]+r,w.b[k]-r,w.b[k]+r]);
    const lo=Math.min(...points)-.2,hi=Math.max(...points)+.2;
    if(diagonal||points.length>650){
      const n=Math.min(850,Math.ceil((hi-lo)/.012));
      return Array.from({length:n+1},(_,i)=>lo+i*(hi-lo)/n);
    }
    return [...new Set([lo,hi,...points,...labels.flatMap(l=>k==='x'?[l.left,l.right]:[l.top,l.bottom])].map(x=>+x.toFixed(6)))].sort((a,b)=>a-b);
  }
  const X=axis('x'),Y=axis('y'),W=X.length-1,H=Y.length-1;
  function index(arr,x){
    let a=0,b=arr.length-1;
    while(b>a+1){const m=(a+b)>>1;if(arr[m]<=x)a=m;else b=m;}
    return a;
  }
  const grid=new Int32Array(W*H);
  for(const {w,L,dx,dy,r} of walls){
    const range=(arr,k)=>[index(arr,Math.min(w.a[k],w.b[k])-2*r),index(arr,Math.max(w.a[k],w.b[k])+2*r)];
    const [a,b]=range(X,'x'),[c,d]=range(Y,'y');
    for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){
      const x=(X[i]+X[i+1])/2-w.a.x,y=(Y[j]+Y[j+1])/2-w.a.y;
      if(Math.abs(x*dy-y*dx)<=r && x*dx+y*dy>=-r && x*dx+y*dy<=L+r)grid[j*W+i]=-1;
    }
  }
  const rooms=[],cells=[],ids=new Map();
  for(let start=0;start<grid.length;start++){
    if(grid[start])continue;
    const queue=[start];grid[start]=-2;
    const groups=new Map();
    for(let n=0;n<queue.length;n++){
      const k=queue[n],i=k%W,j=Math.floor(k/W);
      for(const nb of [i?k-1:-1,i<W-1?k+1:-1,k-W,k+W])if(grid[nb]===0){grid[nb]=-2;queue.push(nb);}
      if(!start)continue;
      const x=(X[i]+X[i+1])/2,y=(Y[j]+Y[j+1])/2;
      const name=labels.find(l=>x>=l.left&&x<l.right&&y>=l.top&&y<l.bottom)?.name||'';
      if(!groups.has(name))groups.set(name,[]);
      groups.get(name).push(k);
    }
    if(!start)continue;
    if(groups.size>1&&groups.has('')){
      const rest=groups.get('');
      const area=rest.reduce((s,k)=>{const i=k%W,j=Math.floor(k/W);return s+(X[i+1]-X[i])*(Y[j+1]-Y[j])},0);
      if(area<.15){
        groups.delete('');
        for(const k of rest){
          const x=X[k%W],y=Y[Math.floor(k/W)];
          const dist=l=>Math.hypot(Math.max(l.left-x,0,x-l.right),Math.max(l.top-y,0,y-l.bottom));
          const close=labels.filter(l=>groups.has(l.name)).sort((a,b)=>dist(a)-dist(b))[0];
          groups.get(close.name).push(k);
        }
      }
    }
    for(const [name,keys] of groups){
      const area=keys.reduce((s,k)=>{const i=k%W,j=Math.floor(k/W);return s+(X[i+1]-X[i])*(Y[j+1]-Y[j])},0);
      if(area<.001)continue;
      const base=name||'Ambiente';
      const count=(ids.get(base)||0)+1;ids.set(base,count);
      const id=base+'-'+count;
      rooms.push({id,name:base+(count>1||!name?' '+count:''),floor:area,gross:0,holes:0,edge:0});
      for(const k of keys)grid[k]=rooms.length;
    }
  }
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const id=grid[j*W+i];if(id===-2)continue;
    let end=i+1;while(end<W&&grid[j*W+end]===id)end++;
    cells.push([X[i],Y[j],X[end]-X[i],Y[j+1]-Y[j],rooms[id-1]?.id]);i=end-1;
  }
  for(const {w,L,dx,dy,r,holes} of walls){
    const n=Math.ceil(L/.005),step=L/n;
    for(let i=0;i<n;i++){
      const q=pointAt(w,(i+.5)/n);
      for(const side of [-1,1]){
        const offset=side*(r+(diagonal?.012:.00005));
        const room=rooms[grid[index(Y,q.y+dx*offset)*W+index(X,q.x-dy*offset)]-1];
        if(!room)continue;
        room.gross+=step*height(w);room.edge+=step;
        for(const [a,b,h] of holes)room.holes+=h*overlap(a,b,i*step,(i+1)*step);
      }
    }
  }
  for(const room of rooms)room.net=Math.max(0,room.gross-room.holes);
  return {rooms,cells};
}

export function cost(row,m){
  const qty=row.qty??m[row.base]??0;
  const material=Math.round(qty*(1+(row.loss||0)/100)*(row.mat||0)*100)/100;
  const labor=Math.round(qty*(row.work||0)*100)/100;
  return {qty,material,labor,total:material+labor};
}
