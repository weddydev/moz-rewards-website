import * as THREE from 'three';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';window.BGU={mergeVertices};
const kind=new URLSearchParams(location.search).get('k')||'bloom';const layer=new URLSearchParams(location.search).get('l');const W=innerWidth,H=innerHeight;
const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
r.setSize(W,H);r.setPixelRatio(1);r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.12;document.body.appendChild(r.domElement);
// softbox environment, drawn as emissive planes in a warm room
function env(){const s=new THREE.Scene();s.background=new THREE.Color(0x8a6a3a);
 const box=(c,i,x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 box(0xfff6e0,9,0,8,3,10,5);box(0xffffff,6,-8,2,4,3,9);box(0xffe2a8,5,8,-1,3,3,8);box(0xffd27a,3,0,-8,2,12,3);box(0xf3ecff,3,-3,3,9,3,3);box(0x5a3205,1,0,0,-9,16,12);
 const p=new THREE.PMREMGenerator(r);return p.fromScene(s,kind==='drop'?.09:.05).texture}
const scene=new THREE.Scene();scene.environment=env();
const cam=new THREE.PerspectiveCamera(30,W/H,.1,100);cam.position.set(0,0,9);
const gold=(o={})=>new THREE.MeshPhysicalMaterial({color:0xf0b84a,metalness:.55,roughness:.22,clearcoat:1,clearcoatRoughness:.12,sheen:.4,sheenColor:new THREE.Color(0xfff0c8),...o});
const pearl=(o={})=>new THREE.MeshPhysicalMaterial({color:0xfffaf0,metalness:.05,roughness:.28,clearcoat:1,clearcoatRoughness:.1,iridescence:.55,iridescenceIOR:1.3,...o});
function petal(len,wid,curl,mat,tw=0){const g=new THREE.SphereGeometry(1,120,80);const p=g.attributes.position;const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const t=(y+1)/2;const w=.3+.7*ss(0,.62,t);
  x*=wid*w;z*=.26*w;const c=x*x*.55;y=t*len;const an=tw*t;const X=x*Math.cos(an)-z*Math.sin(an);z=x*Math.sin(an)+z*Math.cos(an);x=X;z+=curl*t*t*1.5+c;x+=Math.sin(t*2.2)*.22*tw;p.setXYZ(i,x,y,z)}
 g.computeVertexNormals();return new THREE.Mesh(g,mat)}
if(kind==='bloom'){cam.position.z=11.2;const L=[[6,2.75,.98,-.5,-.6,0],[6,2.3,.86,.55,.1,.52],[4,1.55,.66,1.15,.7,.2]];
 L.forEach(([n,len,wid,curl,z,off],li)=>{if(layer!==null&&+layer!==li)return;for(let i=0;i<n;i++){const k=(i+li)%3;const m=petal(len*(1+.1*Math.sin(i*2.3+li)),wid,curl,k===1?pearl({color:0xfff6e2}):gold({color:k?0xf6cb6c:0xeeb03c}),.35*Math.sin(i*1.7+li)+.25);
  const g=new THREE.Group();m.position.set(0,.12,z);g.add(m);g.rotation.z=(i/n+off/n)*Math.PI*2+.15*Math.sin(i+li);scene.add(g)}})}
if(kind==='dune'){for(let l=0;l<4;l++){const g=new THREE.PlaneGeometry(18,5,320,110);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);
  const ridge=Math.sin(x*.55+l*1.9)*.42+Math.sin(x*1.15+l*.8)*.16;p.setZ(i,-Math.pow(Math.abs(y-ridge),1.15)*.75+Math.sin(x*.9+y*1.4+l)*.12)}g.computeVertexNormals();
  const m=new THREE.Mesh(g,l%2?pearl({roughness:.42,color:0xfff3d6,side:2}):gold({roughness:.4,metalness:.35,color:[0xf9dc9a,0,0xf0bd58][l]||0xf0bd58,side:2}));m.material.depthTest=l===0;m.material.depthWrite=false;m.renderOrder=l;m.position.set(0,-.35-l*.62,-3+l*1.1);m.rotation.x=-.75;scene.add(m)}}
if(kind==='drop'){const g=new THREE.IcosahedronGeometry(1.55,60);const p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();
  const d=1.55+.28*Math.sin(v.x*2.6+1)*Math.cos(v.y*2.2)+.18*Math.sin(v.z*3.4+v.y*2)+.1*Math.sin(v.x*4+v.z*3);v.multiplyScalar(d);p.setXYZ(i,v.x,v.y,v.z)}
  const {mergeVertices}=window.BGU;const q=mergeVertices((g.deleteAttribute('normal'),g.deleteAttribute('uv'),g),1e-3);q.computeVertexNormals();scene.add(new THREE.Mesh(q,gold({metalness:.75,roughness:.14})))}
r.render(scene,cam);document.title='done';
