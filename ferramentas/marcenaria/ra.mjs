// Cozinha em tamanho real para o iPhone (AR Quick Look). Gera dist/assets/cozinha-fechada.usdz e cozinha-aberta.usdz do modelo atual.
// Uso: node ferramentas/marcenaria/ra.mjs   (rode de novo quando as peças mudarem e suba o ?v= dos links em conjunto.mjs)
import fs from 'node:fs';import zlib from 'node:zlib';import {fileURLToPath} from 'node:url';
import {cozinha,PEDRA,GRANITO,RODAPE,LUGAR,pesDe} from '../../dist/conjunto-modelo.mjs';import {pedraComCuba} from '../../dist/andar.mjs';
export const CFG={cook:'esq',bal:'L',yn:145,y0:170};
const SAIDA=fileURLToPath(new URL('../../dist/assets/',import.meta.url)),X0=142.5,Z0=84; // origem no meio do piso ocupado
const MAT={frape:['#b7afa6',.55,0],branco:['#f2efe8',.6,0],fundo:['#e9e5da',.7,0],aluminio:['#c9cbcd',.32,1],granito:['#4b5250',.22,0],inox:['#b9c0c3',.3,1],preto:['#1f2425',.25,0],pe:['#3a4144',.6,0],rodape:['#a9afb1',.45,.6],claro:['#e6e9ea',.4,0]};
const doMat={tira:'branco',caixa:'branco',fundo:'fundo',frente:'frape',moldura:'frape'};
export function solidos(m,aberta){
 const S=[],poe=(b,mat,gira,vai)=>S.push({b,mat,gira,vai}),porta=p=>/^Porta/.test(p.nome)&&p.dob,mexe=p=>/gaveta/i.test(p.nome)&&p.mat!=='tira'||p.nome==='Frente do temperos';
 const jeito=p=>{if(!aberta)return[];if(porta(p)){const b=p.box,iu=p.pos.U.findIndex(Boolean),iw=p.fr.findIndex(Boolean),q=[0,0,0];q[iu]=p.dob<0?b[iu]:b[iu]+b[iu+3];q[iw]=p.fr[iw]>0?b[iw]+b[iw+3]:b[iw];
   const L=[0,0,0];L[iu]=-p.dob;const s=L[2]*p.fr[0]-L[0]*p.fr[2]>0?1:-1,g=p.canto2&&(p.mod==='Pia')===(p.nome==='Porta esquerda')?110:86;return[{q,a:s*g*Math.PI/180}]}
  if(mexe(p)){const n=+(p.nome.match(/\d/)?.[0]||1);return[null,p.fr.map(v=>v*(p.mod==='Temperos'?34:12+9*(n-1)))]}return[]};
 const presa=p=>p.mod==='Aéreo do canto'&&p.nome==='Porta esquerda'; // aberta, bateria na vizinha
 for(const p of m.pecas){const j=presa(p)?[]:jeito(p),mat=doMat[p.mat];
  if(p.janela&&p.mod!=='Pia'||p.janela){const k=p.box[5]<2?0:2,[bx,by,bz,bw,bh,bd]=p.box,q=p.janela,e=bx+bw*(k?1:1); // chapa com janela: quatro pedaços em volta
   const a0=k?bz:bx,a1=a0+(k?bd:bw),j0=k?q[2]:q[0],j1=j0+(k?q[5]:q[3]),faz=(a,b,y,h)=>{if(b-a>.05&&h>.05)poe(k?[bx,y,a,bw,h,b-a]:[a,y,bz,b-a,h,bd],mat,...j)};
   faz(a0,a1,by,q[1]-by);faz(a0,a1,q[1]+q[4],by+bh-q[1]-q[4]);faz(a0,j0,q[1],q[4]);faz(j1,a1,q[1],q[4])}
  else poe(p.box,mat,...j)}
 const mov=m.pecas.filter(p=>/^(Porta|Frente)/.test(p.nome)),c=b=>[0,1,2].map(i=>b[i]+b[i+3]/2);
 for(const f of m.ferr)if(f.tipo==='puxador'){const o=c(f.box),d=mov.filter(p=>p.mod===f.mod).map(p=>[p,Math.hypot(...c(p.box).map((v,i)=>v-o[i]))]).filter(([p])=>{const iu=p.pos.U.findIndex(Boolean);return Math.abs(c(p.box)[iu]-o[iu])<1}).sort((a,b)=>a[1]-b[1])[0]?.[0];poe(f.box,'aluminio',...(d&&!presa(d)?jeito(d):[]))}
  else if(f.tipo==='trilho'&&f.box)poe(f.box,'inox');
 const pc=pedraComCuba(PEDRA,GRANITO);pc.pedra.forEach(b=>poe(b,'granito'));pc.cuba.forEach(b=>poe(b,'inox'));poe(pc.ralo,'preto');
 for(const b of [[0,98,95.5,5,2,2],[4,98,95.5,2,19,2],[4,116,95.5,18,2,2],[20,111,95.5,2,6,2]])poe(b,'inox');
 const x=m.med.cookX;poe([x,87,4,55,1.2,46],'preto');for(const [u,w] of [[13.5,16],[41.5,16],[13.5,37],[41.5,37]])poe([x+u-6,88.2,w-6,12,1.4,12],'pe');
 for(const [u,w,a,d] of RODAPE)poe([u,.4,w,a,14.4,d],'rodape');
 for(const [mod,u,w,a,d] of LUGAR(true,true)){const l=mod==='Pia';for(const [p,q] of l?pesDe(mod,w,d,u,a,0,true):pesDe(mod,u,a,w,d,m.med.cookE,true))poe([l?q:p,0,l?p:q,4,15,4],'pe')}
 const k=m.eletros.micro,d=m.eletros.depurador;poe(d,'preto');poe(k,'claro');poe([k[0]+3,k[1]+4,k[2]+k[5],35,22,.4],'preto');poe([k[0]+41,k[1]+4,k[2]+k[5],8,22,.4],'pe');
 return S}
const FACES=[[[1,0,0],[1,3,7,5]],[[-1,0,0],[0,4,6,2]],[[0,1,0],[2,6,7,3]],[[0,-1,0],[0,1,5,4]],[[0,0,1],[4,5,7,6]],[[0,0,-1],[0,2,3,1]]];
export function cantos({b,gira,vai}){const v=[];for(let i=0;i<8;i++){let p=[b[0]+(i&1?b[3]:0),b[1]+(i&2?b[4]:0),b[2]+(i&4?b[5]:0)];
 if(gira){const c=Math.cos(gira.a),s=Math.sin(gira.a),x=p[0]-gira.q[0],z=p[2]-gira.q[2];p=[gira.q[0]+x*c+z*s,p[1],gira.q[2]-x*s+z*c]}if(vai)p=p.map((n,k)=>n+vai[k]);v.push(p)}return v}
const lin=h=>[1,3,5].map(i=>{const c=parseInt(h.slice(i,i+2),16)/255;return +(c<=.04045?c/12.92:((c+.055)/1.055)**2.4).toFixed(4)}),n4=v=>+v.toFixed(5);
export function usda(S){
 const g={};for(const s of S)(g[s.mat]??=[]).push(s);let malhas='',mats='';
 for(const [k,l] of Object.entries(g)){const P=[],N=[],I=[],C=[];
  for(const s of l){const v=cantos(s);for(const [n,f] of FACES){let q=n;if(s.gira){const c=Math.cos(s.gira.a),t=Math.sin(s.gira.a);q=[n[0]*c+n[2]*t,n[1],-n[0]*t+n[2]*c]}C.push(4);for(const i of f){I.push(P.length);P.push(`(${n4((v[i][0]-X0)/100)}, ${n4(v[i][1]/100)}, ${n4((v[i][2]-Z0)/100)})`);N.push(`(${q.map(n4).join(', ')})`)}}}
  malhas+=`
        def Mesh "${k}" (
            prepend apiSchemas = ["MaterialBindingAPI"]
        )
        {
            uniform bool doubleSided = 1
            int[] faceVertexCounts = [${C.join(', ')}]
            int[] faceVertexIndices = [${I.join(', ')}]
            rel material:binding = </Cozinha/Materiais/${k}>
            normal3f[] normals = [${N.join(', ')}] (
                interpolation = "vertex"
            )
            point3f[] points = [${P.join(', ')}]
            uniform token subdivisionScheme = "none"
        }
`;const [cor,r,mt]=MAT[k];mats+=`
        def Material "${k}"
        {
            token outputs:surface.connect = </Cozinha/Materiais/${k}/Tinta.outputs:surface>

            def Shader "Tinta"
            {
                uniform token info:id = "UsdPreviewSurface"
                color3f inputs:diffuseColor = (${lin(cor).join(', ')})
                float inputs:metallic = ${mt}
                float inputs:roughness = ${r}
                token outputs:surface
            }
        }
`}
 return `#usda 1.0
(
    defaultPrim = "Cozinha"
    metersPerUnit = 1
    upAxis = "Y"
)

def Xform "Cozinha" (
    assetInfo = {
        string name = "Cozinha"
    }
    kind = "component"
)
{
    uniform token preliminary:anchoring:type = "plane"
    uniform token preliminary:planeAnchoring:alignment = "horizontal"

    def Xform "Pecas"
    {${malhas}    }

    def Scope "Materiais"
    {${mats}    }
}
`}
// USDZ é um zip sem compressão, com os dados alinhados em 64 bytes.
export function usdz(txt){
 const nome=Buffer.from('cozinha.usda'),d=Buffer.from(txt),crc=zlib.crc32(d),falta=(64-(30+nome.length+4)%64)%64,ex=Buffer.alloc(4+falta);ex.writeUInt16LE(0x1986,0);ex.writeUInt16LE(falta,2);
 const h=Buffer.alloc(30);h.writeUInt32LE(0x04034b50,0);h.writeUInt16LE(20,4);h.writeUInt16LE(33,12);h.writeUInt32LE(crc,14);h.writeUInt32LE(d.length,18);h.writeUInt32LE(d.length,22);h.writeUInt16LE(nome.length,26);h.writeUInt16LE(ex.length,28);
 const c=Buffer.alloc(46);c.writeUInt32LE(0x02014b50,0);c.writeUInt16LE(20,4);c.writeUInt16LE(20,6);c.writeUInt16LE(33,14);c.writeUInt32LE(crc,16);c.writeUInt32LE(d.length,20);c.writeUInt32LE(d.length,24);c.writeUInt16LE(nome.length,28);
 const ini=30+nome.length+ex.length+d.length,f=Buffer.alloc(22);f.writeUInt32LE(0x06054b50,0);f.writeUInt16LE(1,8);f.writeUInt16LE(1,10);f.writeUInt32LE(46+nome.length,12);f.writeUInt32LE(ini,16);
 return Buffer.concat([h,nome,ex,d,c,nome,f])}
if(process.argv[1]===fileURLToPath(import.meta.url)){const m=cozinha(CFG);for(const [n,a] of [['fechada',false],['aberta',true]]){const S=solidos(m,a),z=usdz(usda(S));fs.writeFileSync(SAIDA+`cozinha-${n}.usdz`,z);console.log(n,S.length,'sólidos',(z.length/1024|0)+' KB')}}
