// Desenho 3D sem WebGL, usado nas telas Cozinhas e Marcenaria.
export function cpuView(T,canvas){
 const ctx=canvas.getContext('2d');
 let w,h,frame,pixels,depth;
 return {
 setPixelRatio(){},
 setSize(W,H){
 const scale=Math.min(2,Math.sqrt(1300000/(W*H)));
 if(w===Math.round(W*scale)&&h===Math.round(H*scale))return;
 w=canvas.width=Math.max(1,Math.round(W*scale));h=canvas.height=Math.max(1,Math.round(H*scale));
 frame=ctx.createImageData(w,h);pixels=new Uint32Array(frame.data.buffer);depth=new Float32Array(w*h);
 },
 render(scene,camera){
 pixels.fill(0);depth.fill(Infinity);scene.updateMatrixWorld();camera.updateMatrixWorld();
 const pv=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
 const light=new T.Vector3(-.55,.8,.5).normalize();
 scene.traverseVisible(obj=>{
 if(!obj.isMesh)return;
 const g=obj.geometry,idx=g.index.array,mat=new T.Matrix4().multiplyMatrices(pv,obj.matrixWorld);
 const color=obj.material.color.clone().convertLinearToSRGB();
 const verts=[],world=[];
 for(let i=0;i<g.attributes.position.count;i++){
 const p=new T.Vector3().fromBufferAttribute(g.attributes.position,i);
 world.push(p.clone().applyMatrix4(obj.matrixWorld));
 p.applyMatrix4(mat);p.x=(1+p.x)*w*.5;p.y=(1-p.y)*h*.5;verts.push(p);
 }
 for(let j=0;j<idx.length;j+=3){
 const ia=idx[j],ib=idx[j+1],ic=idx[j+2],a=verts[ia],b=verts[ib],c=verts[ic];
 const bx=b.x-a.x,by=b.y-a.y,cx=c.x-a.x,cy=c.y-a.y,det=bx*cy-by*cx;
 if(det>=-1e-8)continue;
 const normal=world[ib].clone().sub(world[ia]).cross(world[ic].clone().sub(world[ia])).normalize();
 const lum=.79+.22*Math.max(0,normal.dot(light))+.055*normal.y;
 const rgb=0xff000000|(Math.min(255,color.b*lum*255)<<16)|(Math.min(255,color.g*lum*255)<<8)|Math.min(255,color.r*lum*255);
 const x0=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))),x1=Math.min(w-1,Math.ceil(Math.max(a.x,b.x,c.x)));
 const y0=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))),y1=Math.min(h-1,Math.ceil(Math.max(a.y,b.y,c.y)));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
 const dx=x+.5-a.x,dy=y+.5-a.y;
 const u=(dx*cy-dy*cx)/det,v=(dy*bx-dx*by)/det;
 if(u<0||v<0||u+v>1)continue;
 const z=a.z+u*(b.z-a.z)+v*(c.z-a.z),k=y*w+x;
 if(z<depth[k]){depth[k]=z;pixels[k]=rgb}
 }
 }
 });
 ctx.putImageData(frame,0,0);
 }
 };
}
