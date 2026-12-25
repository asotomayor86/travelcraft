// Travelcraft: juego. Lo lanza cargar.js cuando ya están window.PAISES (preguntas) y MONUMENTOS.
{
const $=i=>document.getElementById(i);
const COLORS=[['Rojo','#e8372c'],['Naranja','#ff8a1f'],['Amarillo','#ffd23f'],['Verde','#43b649'],['Turquesa','#19c2c0'],['Azul','#2456d6'],['Morado','#8b3fd1'],['Rosa','#ff6fb1'],['Marrón','#8a5230'],['Negro','#2a2a33'],['Blanco','#ffffff']];
// Cada pieza: [zona, ancho, alto, fondo, x, y(base), z]. Zona con ! = detalle fijo oscuro.
const par=(z,w,h,d,x,y,c=0)=>[[z+' izquierdo',w,h,d,x,y,c],[z+' derecho',w,h,d,-x,y,c]];
const parA=(z,...a)=>par(z,...a).map(b=>[b[0].replace('izquierdo','izquierda').replace('derecho','derecha'),...b.slice(1)]);
const ojos=(x,y,z,w=1.4,h=2)=>[['!Cabeza',w,h,.4,x,y,z],['!Cabeza',w,h,.4,-x,y,z]];
const CHARS=[
 ['Clásico',[['Cabeza',8,8,8,0,24,0],['Pelo',8.8,2.6,8.8,0,30,0],['Pelo',8.8,5,2.4,0,25.4,-3.3],...ojos(2,27,4),['!Cabeza',3,.8,.4,0,25.2,4],
  ['Camiseta',8,10.5,4,0,13.5,0],['Cinturón',8.5,1.8,4.5,0,12,0],...parA('Manga',4,5,4.2,6,19),...par('Brazo',3.8,7,3.9,6,12),...parA('Pierna',3.9,9,4,2,3),...par('Zapato',4.1,3,5.4,2.05,0,.6)]],
 ['Cabezón',[['Cabeza',14,12,12,0,13,0],['Pelo',14.8,3,12.8,0,23,0],['Moño',4,3,4,0,26,0],...ojos(3.2,16.5,6,2.2,3.2),['!Cabeza',2.4,.9,.4,0,14.6,6],
  ...par('Moflete',2,1.2,.5,5.3,14.8,6),['Camiseta',8,7,5.5,0,6,0],...par('Brazo',3,6,3.6,5.5,6.8),...parA('Pierna',3.6,4,4,2,2),...par('Zapato',3.9,2.2,5.6,2.05,0,.7)]],
 ['Exploradora',[['Cabeza',8,8,8,0,23,0],['Pelo',8.7,7,2.6,0,23.4,-3.2],['Pelo',8.7,1.6,8.7,0,29.8,0],...parA('Coleta',2.6,8,2.8,5.4,19,-1),['Sombrero',13,1.4,13,0,30,0],['Sombrero',8.6,3.6,8.6,0,31.4,0],['Cinta',9,1.2,9,0,31.4,0],
  ...ojos(2,26,4),['!Cabeza',2.4,.8,.4,0,24.4,4],['Chaqueta',7.4,9,4,0,14,0],['Pañuelo',6,2,5,0,21.4,.3],['Falda',8.6,4,5.2,0,11,0],['Mochila',7,8,3.6,0,14,-3.8],['Bolsillo',5,3.4,1.4,0,14.6,-6.2],
  ...par('Brazo',3,10.5,3.8,5.3,12.4),...parA('Pierna',3.2,6,3.6,1.9,5),...parA('Bota',3.7,5,4.8,1.95,0,.4)]],
 ['Robot',[['Cabeza',10,7.5,8,0,23.5,0],['Pantalla',8,4.6,.7,0,25,4],['!Pantalla',1.8,1.8,.4,2,26.4,4.4],['!Pantalla',1.8,1.8,.4,-2,26.4,4.4],['Antena',1,3,1,0,31,0],['Bombilla',2.6,2.6,2.6,0,34,0],...par('Auricular',1.4,4,4,5.7,25.2),
  ['Cuello',4,1.6,3.4,0,22,0],['Cuerpo',10,10,6.4,0,12,0],['Panel',6,4.6,.7,0,15.4,3.3],['!Panel',1,1,.4,-1.7,17.2,3.6],['!Panel',1,1,.4,0,17.2,3.6],['!Panel',1,1,.4,1.7,17.2,3.6],
  ...par('Hombro',3.6,3.6,5,6.9,18.6),...par('Brazo',2.4,6,2.6,6.9,12.6),...parA('Pinza',3.8,2.8,3.8,6.9,9.8),...parA('Pierna',2.6,9,3,2.7,3.2),...par('Pie',4.6,3.2,6.6,2.7,0,.7)]],
 ['Caballero',[['Casco',9,9,9,0,23.4,0],['Visera',7.4,3.4,.9,0,26.2,4.5],['!Visera',5.8,1.1,.4,0,27.4,4.9],['Penacho',1.8,4,8,0,32.4,-1],['Penacho',1.8,6,1.8,0,28,-5.4],
  ['Armadura',9,10.4,5,0,12.6,0],['Emblema',3.4,4,.7,0,16.6,2.6],['Cinturón',9.4,1.8,5.4,0,11.6,0],['Capa',9.6,17,1,0,5.6,-3.2],...parA('Hombrera',4.8,3.4,5.6,6.7,20),...par('Brazo',3.4,5.4,3.6,6.4,14.6),...par('Guante',3.9,3.4,4.1,6.4,11.4),
  ['Escudo',7,9,1.2,6.8,9.4,3.6],['Cruz del escudo',1.4,7,.6,6.8,10.4,4.4],['Cruz del escudo',5,1.4,.5,6.8,14,4.4],...parA('Pierna',3.9,7.6,4.1,2.1,4),...parA('Bota',4.2,4,5.6,2.15,0,.5)]],
 ['Gato',[['Cabeza',11,9,9,0,18,0],...parA('Oreja',3.2,3.4,2.4,3.6,27),...parA('Oreja',1.6,1.6,1.8,3.6,30.4),...ojos(2.8,21.8,4.5,1.6,2.6),['Hocico',5,3,1.4,0,18.7,5],['!Hocico',1.4,.9,.4,0,20.7,5.6],
  ['Collar',7.4,1.5,6,0,16.6,0],['Cascabel',2,2,1.2,0,15.2,3.2],['Cuerpo',7.6,10,5.6,0,6.6,0],['Barriga',4.8,6.4,.6,0,7.4,2.8],...parA('Pata',2.8,6.4,3.4,5.2,9.4),...par('Guante',3.2,2.6,3.8,5.2,6.8),...parA('Pierna',3.4,4.4,4,2.1,2.4),...par('Pie',3.8,2.4,5.8,2.1,0,.7),
  ['Cola',2,2,5,0,7.6,-5],['Cola',2,7,2,0,7.6,-8],['Punta de la cola',2.4,3,2.4,0,14.6,-8]]]
];
// Puntos de anclaje: h=cabeza [y, escala, escala ancha], f=cara [y,z,escala], n=cuello [y,ancho,fondo], b=espalda [y,z,escala], m=mano [x,y,z]
const ANCH=[
 {h:[32.6,1,1],f:[28,4.2,1],n:[24,8,4],b:[23.5,-2.1,1],m:[-6,13.5,2]},
 {h:[26,1.65,1.65],f:[18.1,6.2,1.7],n:[13,8,5.5],b:[12.8,-2.8,.75],m:[-8,8,3],hide:{Cabeza:['Moño']}},
 {h:[31.4,1,1],f:[27,4.2,1],n:[23.2,7.4,4],b:[22.8,-2.1,1],m:[-5.3,13.4,1.9],hide:{Cabeza:['Sombrero','Cinta'],Espalda:['Mochila','Bolsillo']}},
 {h:[31,1.14,1.2],f:[27.3,4.9,1.2],n:[22.4,10,6.4],b:[21.5,-3.3,1],m:[-6.9,11,2],hide:{Cabeza:['Antena','Bombilla']}},
 {h:[32.4,1.05,1.05],f:[27.9,5.3,1.1],n:[23.2,9,5],b:[22.5,-2.6,1],m:[-6.4,13,2],hide:{Cabeza:['Penacho'],Espalda:['Capa']}},
 {h:[27,.62,1.28],f:[23.1,4.8,1.35],n:[17.8,7.6,6],b:[16,-2.9,.8],m:[-5.2,8,1.9]}
];
const sym=(z,w,h,d,x,y,c)=>[[z,w,h,d,x,y,c],[z,w,h,d,-x,y,c]];
const ITEMS={
 Cabeza:{
  Gorra:[['Gorra',9.3,3.4,9.3,0,-1.6,0],['Visera de la gorra',8,.9,4.4,0,-1.6,6.4],['Botón de la gorra',1.8,.8,1.8,0,1.8,0]],
  Corona:[['Corona',9.5,2.2,9.5,0,-1.2,0],...sym('Corona',1.8,2.6,1.8,3.85,1,3.85),...sym('Corona',1.8,2.6,1.8,3.85,1,-3.85),['Corona',2,3.6,1.6,0,1,3.95],['Corona',2,3.6,1.6,0,1,-3.95],['Joya de la corona',1.6,1.6,.7,0,-.8,4.8],...sym('Joya de la corona',1.2,1.2,.7,3,-.6,4.8)],
  Chistera:[['Chistera',13,1.1,13,0,-.4,0],['Chistera',8.6,7.4,8.6,0,.7,0],['Cinta de la chistera',9,1.7,9,0,.8,0]],
  'Gorro navideño':[['Borde del gorro',10,2.4,10,0,-1.6,0],['Gorro navideño',8.8,3,8.8,0,.8,0],['Gorro navideño',6.2,2.6,6.2,.8,3.8,0],['Gorro navideño',3.8,2.2,3.8,2.4,6.2,0],['Pompón',3,3,3,5,6,0]],
  'Casco vikingo':[['Casco vikingo',9.4,3.6,9.4,0,-1.6,0],['Casco vikingo',6.6,1.6,6.6,0,2,0],...sym('Cuernos',3,2,2,6.1,-.4,0),...sym('Cuernos',1.8,4.4,1.8,7.4,1,0)],
  Cascos:Object.assign([['Diadema',10.6,1.3,2,0,.1,0],...sym('Diadema',1.1,6,2,4.9,-5.6,0),...sym('Cascos',2,4.6,4.6,5.3,-7.6,0)],{wide:1}),
  Lazo:[['Nudo del lazo',2,2,2,0,.2,1.6],...sym('Lazo',3.4,3.8,1.5,2.7,0,1.6)]},
 Cara:{
  'Gafas de sol':[...sym('Cristales',3.2,2.5,.7,2,-1.3,.3),['Montura',8.4,.8,.6,0,.9,.4],...sym('Montura',.6,.8,5,4.5,.7,-2.2)],
  Antifaz:[...sym('Antifaz',2.6,.9,.7,2.6,.9,.3),...sym('Antifaz',2.6,.9,.7,2.6,-1.9,.3),...sym('Antifaz',1.1,3.7,.7,4,-1.9,.3),['Antifaz',2.2,3,.8,0,-1.5,.3]],
  Bigote:[...sym('Bigote',2.4,1.1,1,1.2,-2.2,.4),...sym('Bigote',1.1,1.7,1,2.9,-1.7,.4)],
  Barba:[['Barba',8.4,2.2,1.4,0,-4.6,.2],...sym('Barba',1.6,2.6,1.2,3.4,-2.6,.2),['Barba',5.4,2.4,1.3,0,-6.9,.4],['Barba',2.6,1.4,1.2,0,-8.2,.5]],
  Narizota:[['Narizota',2,2,2,0,-1.8,.9]],
  Parche:[['Parche',3.2,3,.6,2,-1.4,.3],['Cinta del parche',8.5,.7,.4,0,1.4,.1]]},
 Cuello:{
  Bufanda:[['Bufanda',9.6,2.2,5.6,0,-1.7,0],['Bufanda',2.4,7,1,2.4,-8,2.7],['Flecos',2.4,1.4,1,2.4,-9.4,2.7]],
  Pajarita:[['Nudo de la pajarita',1.3,1.5,1,0,-2.1,2.5],...sym('Pajarita',2.2,2.4,.8,1.6,-2.5,2.4)],
  Medalla:[...sym('Cinta de la medalla',.9,4.6,.5,1.2,-5,2.3),['Medalla',3.4,3.4,.8,0,-8,2.6],['Estrella de la medalla',1.4,1.4,.5,0,-7,3.1]],
  'Collar de flores':[...sym('Flores rosas',2,1.8,1.6,3.2,-1.8,2.3),...sym('Flores claras',2,1.8,1.6,1.9,-3.2,2.5),['Flores rosas',2,1.8,1.6,0,-4.1,2.7]]},
 Espalda:{
  Capa:[['Capa',9.4,16,.9,0,-16,-.9],['Broche de la capa',10,1.5,1.4,0,-1,-.7]],
  Alas:[...sym('Alas',4,5,1.1,3.4,-6,-1),...sym('Alas',4,8,1.1,7.4,-6.4,-1.4),...sym('Alas',3.4,9,1.1,11,-5,-1.8),...sym('Puntas de las alas',2.6,5,1.1,13.8,.4,-2.2)],
  'Mochila cohete':[...sym('Mochila cohete',3.6,9,3.6,2.2,-11,-2.2),...sym('Punta del cohete',2.2,1.8,2.2,2.2,-2,-2.2),...sym('Tobera',2.6,1.4,2.6,2.2,-12.4,-2.2),...sym('Fuego',1.7,3.4,1.7,2.2,-15.8,-2.2)],
  'Mochila escolar':[['Mochila escolar',7.4,8.6,3.6,0,-10,-1.9],['Bolsillo de la mochila',5.4,3.6,1.5,0,-9.4,-4.3],['Asa',2.8,1.2,1,0,-1.4,-1.8]],
  Caparazón:[['Caparazón',8.6,10,2,0,-11.6,-1],['Centro del caparazón',5.6,7,1.4,0,-10.1,-2.6]]},
 Mano:{
  Espada:[['Mango de la espada',1.2,4,1.2,0,-2.4,0],['Guarda de la espada',5,1.2,1.5,0,1.6,0],['Hoja de la espada',2,12,.8,0,2.8,0],['Hoja de la espada',1,1.4,.8,0,14.8,0]],
  Pico:[['Mango del pico',1.3,14,1.3,0,-3,0],['Pico',1.8,2,6,0,10.4,0],['Pico',1.6,2.4,2,0,8.8,3.8],['Pico',1.6,2.4,2,0,8.8,-3.8]],
  Brocha:[['Mango de la brocha',1.3,8,1.3,0,-3,0],['Virola',3.6,2,1.7,0,5,0],['Cerdas',4.2,4.4,1.9,0,7,0]],
  'Varita mágica':[['Varita',.9,9,.9,0,-2.6,0],['Estrella mágica',5,1.8,1.1,0,8,0],['Estrella mágica',1.8,5,1.2,0,6.4,0]],
  Globo:Object.assign([['Cuerda',.35,14,.35,0,-1,0],['Globo',6.4,7.6,6.4,0,13.4,0],['Globo',4.4,9.4,4.4,0,12.5,0]],{up:1}),
  Escudo:Object.assign([['Escudo de mano',7,8,1.1,0,-3.4,1],['Escudo de mano',4.4,1.8,1.1,0,-5.2,1],['Emblema del escudo',2.4,2.4,.7,0,-.4,1.8]],{up:1})}
};

// Estado
let st={char:0,color:0,paint:CHARS.map(()=>({})),acc:CHARS.map(()=>({})),mixes:[]};
// Con cuenta del gamehub se guarda en el servidor; sin cuenta no se guarda nada
const yo=CUENTA.usuario;{const e=CUENTA.estado;if(e&&['paint','acc'].every(k=>Array.isArray(e[k])&&e[k].length===CHARS.length)&&Array.isArray(e.mixes))for(const k in st)if(e[k]!=null)st[k]=e[k];if(!CHARS[st.char])st.char=0}
const api=(ruta,method,body,extra)=>fetch(ruta,{method,headers:{'Content-Type':'application/json','X-Travelcraft':'1'},body:JSON.stringify(body),...extra});
let tGuardar=0,ultimo='';const estado=()=>({char:st.char,color:st.color,paint:st.paint,acc:st.acc,mixes:st.mixes});if(yo)ultimo=JSON.stringify(estado());
const subir=async extra=>{clearTimeout(tGuardar);tGuardar=0;const e=estado(),j=JSON.stringify(e);if(j===ultimo)return;try{const r=await api('api/progreso/','PUT',{estado:e},extra);if(r.ok)ultimo=j;else if(r.status===401)tip('Tu sesión ha caducado: vuelve a entrar para guardar');else throw 0}catch(x){if(!extra)tGuardar=setTimeout(subir,15000)}};
const save=()=>{if(yo){clearTimeout(tGuardar);tGuardar=setTimeout(subir,1500)}};
addEventListener('pagehide',()=>{if(tGuardar)subir({keepalive:true})});
const cans=()=>COLORS.concat(st.mixes);if(!cans()[st.color])st.color=0;
const past=[],mark=()=>{past.push([st.char,JSON.stringify([st.paint[st.char],st.acc[st.char]])]);if(past.length>80)past.shift()};
const tip=t=>$('tip').textContent=t;
const tileBtn=(label,src,on,click)=>{const b=document.createElement('button'),i=new Image();b.className='tile press';i.alt='';if(src)i.src=src;b.append(i,label);b.title=label;b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',on);b.onclick=click;return b};

// Mezcla tipo pigmento (rojo-amarillo-azul): azul + amarillo da verde
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),hex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('');
const toRyb=([r,g,b])=>{const w=Math.min(r,g,b);r-=w;g-=w;b-=w;const m=Math.max(r,g,b);let y=Math.min(r,g);r-=y;g-=y;if(b&&g){b/=2;g/=2}y+=g;b+=g;const n=Math.max(r,y,b),k=n?m/n:1;return[r*k+w,y*k+w,b*k+w]};
const toRgb=([r,y,b])=>{const w=Math.min(r,y,b);r-=w;y-=w;b-=w;const m=Math.max(r,y,b);let g=Math.min(y,b);y-=g;b-=g;if(b&&g){b*=2;g*=2}r+=y;g+=y;const n=Math.max(r,g,b),k=n?m/n:1;return[r*k+w,g*k+w,b*k+w]};
const blend=ps=>{if(!ps.length)return'#ffffff';const q=[0,0,0];let v=0;ps.forEach(({c,p})=>{const a=rgb(c);toRyb(a).forEach((x,i)=>q[i]+=x*p/100);v+=Math.max(...a)*p/100});const o=toRgb(q),m=Math.max(...o)||1,k=Math.sqrt(v/m);return hex(o.map(x=>x*k))};

let ren,ren2;
try{ren=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true});ren2=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})}catch(e){tip('Este navegador no puede mostrar el juego en 3D.')}
if(ren&&ren2){
const T=THREE,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const tex=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');for(let i=0;i<n*n;i++){g.fillStyle=f(i%n,i/n|0);g.fillRect(i%n,i/n|0,1,1)}const t=new T.CanvasTexture(c);t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const pickOf=(...a)=>()=>a[rnd()*a.length|0];
const map=tex(8,()=>{const v=232+rnd()*23|0;return`rgb(${v},${v},${v})`}),line=new T.LineBasicMaterial({color:0x1d2630,transparent:true,opacity:.34});
const box=(w,h,d,color)=>{const g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,S=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
 for(let i=0;i<24;i++){const q=S[i>>2];u.setXY(i,u.getX(i)*q[0]/8,u.getY(i)*q[1]/8)}
 const m=new T.Mesh(g,new T.MeshLambertMaterial({color,map}));m.castShadow=m.receiveShadow=true;m.add(new T.LineSegments(new T.EdgesGeometry(g),line));return m};
const uDis={value:0},lineC=line.clone(),tc=new T.Color(),amber=new T.Color('#ffb000');
// Pinta las seis caras de una pieza: color de la zona o, si existe, el de esa cara (clave 'zona#pieza:cara')
const dye=(m,p,hz,hf)=>{const u=m.userData,base=u.fixed?'#22253a':p[u.zone]||'#ffffff',a=m.geometry.attributes.color;for(let f=0;f<6;f++){tc.set(p[u.key+':'+f]||base);if(hf!=null?hf===u.key+':'+f:hz&&hz===u.zone&&!u.fixed)tc.lerp(amber,hf!=null?.45:.16);for(let v=0;v<4;v++)a.setXYZ(f*4+v,tc.r,tc.g,tc.b)}a.needsUpdate=true};
const build=parts=>{const g=new T.Group();parts.forEach(([z,w,h,d,x,y,c],n)=>{const fixed=z[0]==='!',m=box(w,h,d,'#ffffff');m.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(72),3));m.material.vertexColors=true;m.children[0].material=lineC;m.material.onBeforeCompile=q=>{q.uniforms.uDis=uDis;q.fragmentShader='uniform float uDis;\n'+q.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(uDis>0.&&fract(sin(dot(floor(vUv*8.),vec2(12.9898,78.233)))*43758.5453)<uDis)discard;')};m.position.set(x,y+h/2,c);m.userData={zone:z.replace('!',''),fixed,key:z.replace('!','')+'#'+n};dye(m,{});g.add(m)});return g};
const bin=g=>g.traverse(o=>{if(o.geometry)o.geometry.dispose()});

// Paisaje de bloques (un bloque = 16 unidades)
const scene=new T.Scene(),cam=new T.PerspectiveCamera(28,1,5,1600);scene.background=new T.Color('#8cc8f5');scene.fog=new T.Fog('#a9d6f7',330,820);
scene.add(new T.HemisphereLight(0xffffff,0xe6e9ee,.8));
const sun=new T.DirectionalLight(0xfff4dd,.5);sun.position.set(50,110,90);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:10,far:300});sun.shadow.bias=-.002;scene.add(sun);
ren.shadowMap.enabled=true;let mad;
{const G=pickOf('#6fae3f','#79ba47','#64a138','#83c24f'),D=pickOf('#86603f','#7a5637','#946c49','#6d4c31'),
 mt=t=>new T.MeshLambertMaterial({map:t}),dirt=mt(tex(16,D)),top=mt(tex(16,G)),side=mt(tex(16,(x,y)=>y<3||(y<5&&rnd()<.5)?G():D())),stone=mt(tex(16,pickOf('#8b8f94','#7e8287','#989ca1','#74787d'))),
 log=mt(tex(16,x=>x%4===0?'#4c3722':pickOf('#6a4e30','#5f452a')())),leaf=mt(tex(16,pickOf('#3f7d2b','#4a8c33','#356b24','#569a3c'))),plank=mt(tex(16,(x,y)=>y%4===3?'#7d5a34':(x===(y>>2)%2*8+3)?'#8a653b':pickOf('#b98c55','#c09259','#b1844e','#bb8f5a')())),roof=mt(tex(16,(x,y)=>y%4===3?'#3f2817':pickOf('#5f3f26','#694729','#573921')())),water=mt(tex(16,pickOf('#3f76d8','#4a83e2','#3b6ecb'))),
 cube=new T.BoxGeometry(16,16,16),sets={g:[[side,side,top,dirt,side,side],[]],d:[dirt,[]],s:[stone,[]],l:[log,[]],f:[leaf,[]],w:[water,[]],p:[plank,[]],r:[roof,[]]},put=(k,x,y,z)=>sets[k][1].push([x,y,z]);
 const H=(x,z)=>{if(z>-7)return Math.abs(x)>9&&z<2?1:0;const r=-z-7;return Math.max(0,Math.floor(r*.2+Math.sin(x*.45+1)*1.5+Math.sin(x*.21+z*.4)*1.3-Math.max(0,3-Math.abs(x)*.5)))};
 const pond=(x,z)=>x>=-9&&x<=-5&&z>=-4&&z<=-2&&!(x===-9&&z===-4);
 mad={p:plank,l:log,r:roof,g:cube};
 for(let x=-26;x<=26;x++)for(let z=-26;z<=24;z++){if(Math.abs(x)<2&&z===0){put('p',x,0,z);continue}if(pond(x,z)){put('w',x,-.18,z);continue}const h=H(x,z);put(h>7?'s':'g',x,h,z);for(let k=1;k<4&&h-k>=-1;k++)put(h>6||k>2?'s':'d',x,h-k,z)}
 [[-9,-11,4],[10,-10,5],[12,-5,4],[-13,-7,5],[-4,-19,4],[12,-10,5],[5,-20,4],[-15,-9,4],[16,-6,5],[-11,-16,5],[8,-15,4],[-19,-4,5]].forEach(([x,z,n])=>{const h=H(x,z);for(let i=1;i<=n;i++)put('l',x,h+i,z);
  for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){if(Math.abs(a)+Math.abs(b)<4&&(a||b)){put('f',x+a,h+n-1,z+b);put('f',x+a,h+n,z+b)}if(Math.abs(a)+Math.abs(b)<2)put('f',x+a,h+n+1,z+b)}});
 const M=new T.Matrix4();Object.values(sets).forEach(([m,p])=>{const im=new T.InstancedMesh(cube,m,p.length);p.forEach(([x,y,z],i)=>{M.setPosition(x*16,y*16-8,z*16);im.setMatrixAt(i,M)});im.receiveShadow=true;im.frustumCulled=false;scene.add(im)});
 [[-34,34,'#f2d23c'],[32,36,'#e8453a'],[86,-8,'#f4f4f4'],[-86,6,'#e8453a'],[22,30,'#c77be0'],[-90,-26,'#f2d23c']].forEach(([x,z,c])=>{const s=box(1,6,1,'#3f7d2b'),f=box(3.4,3,3.4,c);s.position.set(x,3,z);f.position.set(x,7,z);scene.add(s,f)})}
const clouds=new T.Group(),cm=new T.MeshBasicMaterial({color:0xffffff,fog:false,transparent:true,opacity:.92});
[[-230,190,70],[-60,235,90],[120,200,60],[260,240,80],[20,170,46]].forEach(([x,y,w])=>[[0,0,1],[w*.55,8,.6],[-w*.5,-7,.55]].forEach(([a,b,k])=>{const c=new T.Mesh(new T.BoxGeometry(w*k,10,34),cm);c.position.set(x+a,y+b,-420);clouds.add(c)}));scene.add(clouds);
const sol=new T.Mesh(new T.PlaneGeometry(46,46),new T.MeshBasicMaterial({color:0xfff3b0,fog:false}));sol.position.set(150,270,-520);scene.add(sol);

// Miniaturas 3D
const s2=new T.Scene(),c2=new T.PerspectiveCamera(26,1,1,600);s2.add(new T.AmbientLight(0xffffff,.68));{const l=new T.DirectionalLight(0xffffff,.42);l.position.set(12,30,34);s2.add(l)}
let r2=0;const size2=n=>{if(r2!==n)ren2.setSize(r2=n,n,false)};
const shot=(g,dir=[.45,.32,1],k=1.02)=>{const p=g.parent,ry0=g.rotation.y;size2(180);s2.add(g);g.updateMatrixWorld(true);const b=new T.Box3().setFromObject(g),c=b.getCenter(new T.Vector3()),r=b.getSize(new T.Vector3()).length()/2;
 c2.position.copy(c).add(new T.Vector3(...dir).normalize().multiplyScalar(r/Math.sin(13*Math.PI/180)*k*.9));c2.lookAt(c);ren2.render(s2,c2);const u=ren2.domElement.toDataURL();s2.remove(g);if(p)p.add(g);return u};
const bucket=c=>{const g=new T.Group(),a=(w,h,d,x,y,z,k)=>{const m=box(w,h,d,k);m.position.set(x,y+h/2,z);g.add(m)};
 a(8,8,8,0,0,0,'#aeb8c0');a(8.6,1,8.6,0,0,0,'#7f8a93');a(9.2,1.5,9.2,0,8,0,'#c9d1d7');a(7.8,.5,7.8,0,9.4,0,c);
 a(2.2,5.6,.6,-2.4,4.2,4.6,c);a(1.8,3.4,.6,.2,6.4,4.6,c);a(2,7,.6,2.7,2.8,4.6,c);a(.6,4.4,2.2,4.6,5.4,1.6,c);a(.6,2.8,2,4.6,7,-1.8,c);
 a(.9,5,.9,-4.9,8.4,0,'#59636b');a(.9,5,.9,4.9,8.4,0,'#59636b');a(10.7,.9,.9,0,13.4,0,'#59636b');return g};
let hov='',hf=null,fino=false;
const canImg={},can=c=>{if(!canImg[c]){const g=bucket(c);canImg[c]=shot(g,[.42,.62,1],.95);bin(g)}return canImg[c]};

// Personajes y complementos
const models=CHARS.map(c=>build(c[1])),worn=CHARS.map(()=>({}));
const meshes=i=>models[i].children.filter(m=>m.isMesh&&m.visible).concat(...Object.values(worn[i]).map(g=>g.children));
const tint=i=>meshes(i).forEach(m=>dye(m,st.paint[i],hov,hf));
const place=(i,slot,name)=>{const parts=ITEMS[slot][name],g=build(parts),A=ANCH[i];
 if(slot==='Cabeza'){g.position.y=A.h[0];g.scale.setScalar(parts.wide?A.h[2]:A.h[1])}
 if(slot==='Cara'){g.position.set(0,A.f[0],A.f[1]);g.scale.setScalar(A.f[2])}
 if(slot==='Cuello'){g.position.y=A.n[0];g.scale.set(A.n[1]/8,A.n[1]/8*.95,A.n[2]/4*.98)}
 if(slot==='Espalda'){g.position.set(0,A.b[0],A.b[1]);g.scale.setScalar(A.b[2])}
 if(slot==='Mano'){g.position.set(...A.m);if(name==='Globo')g.position.x-=4;if(!parts.up){g.position.z+=.8;g.rotation.x=.55}}
 return g};
const dress=i=>{Object.values(worn[i]).forEach(g=>{models[i].remove(g);bin(g)});worn[i]={};const hid=[];
 for(const s in st.acc[i]){const n=st.acc[i][s];if(!ITEMS[s]||!ITEMS[s][n])continue;models[i].add(worn[i][s]=place(i,s,n));hid.push(...((ANCH[i].hide||{})[s]||[]))}
 models[i].children.forEach(m=>{if(m.isMesh)m.visible=!hid.includes(m.userData.zone)});tint(i)};
const cb=CHARS.map(([n],i)=>{const b=tileBtn(n,'',false,()=>{show(i);tip(n)});$('chars').append(b);return b});
const thumb=i=>cb[i].firstChild.src=shot(models[i],[.42,.16,1],.92);
const ib=[];for(const s in ITEMS){const h=document.createElement('h3'),g=document.createElement('div');h.textContent=s;g.className='grid';$('items').append(h,g);
 for(const n in ITEMS[s]){const b=tileBtn(n,'',false,()=>{mark();const a=st.acc[st.char],on=a[s]===n;if(on)delete a[s];else a[s]=n;refresh();tip(on?n+': guardado':n+': puesto. También se pinta')});g.append(b);ib.push([s,n,b,build(ITEMS[s][n])])}}
const itemImgs=()=>ib.forEach(q=>{const p=st.paint[st.char],k=q[3].children.map(m=>[p[m.userData.zone],...[0,1,2,3,4,5].map(f=>p[m.userData.key+':'+f])].join()).join();if(q[4]===k)return;q[4]=k;q[3].children.forEach(m=>dye(m,p));q[2].firstChild.src=shot(q[3],q[0]==='Espalda'?[.5,.25,-1]:[.5,.35,1])});
// Barra del móvil: cada botón abre o cierra su panel y muestra lo que está elegido
const tabs=[...$('tabs').children],pestanas=()=>{const[a,b,c]=tabs.map(t=>t.firstChild);a.src=cb[st.char].firstChild.src;const[n,k]=cans()[st.color]||COLORS[0];b.src=can(k);$('activa').textContent=n;const m=ib.find(q=>q[1]==='Corona')[2].firstChild.getAttribute('src');if(m)c.src=m};
pestanas.movil=()=>$('tabs').offsetHeight>0;
tabs.forEach(t=>t.onclick=()=>{const p=document.body.dataset.panel===t.dataset.p?'':t.dataset.p;document.body.dataset.panel=p;tabs.forEach(x=>x.setAttribute('aria-expanded',x.dataset.p===p));size()});
const marks=()=>{cb.forEach((b,i)=>b.setAttribute('aria-pressed',i===st.char));ib.forEach(([s,n,b])=>b.setAttribute('aria-pressed',st.acc[st.char][s]===n));[...$('cans').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===st.color));$('drop').hidden=st.color<COLORS.length;pestanas()};
const refresh=()=>{hover('');dress(st.char);fit();thumb(st.char);itemImgs();marks();save()};
const drawCans=()=>{$('cans').replaceChildren(...cans().map(([n,c],i)=>tileBtn(n,can(c),i===st.color,()=>{st.color=i;marks();save();tip(n+': toca una zona')})));marks()};

const turn=new T.Group();scene.add(turn);
let ry=-.45,rx=.1,D=100,cy=0,goal=[100,17],colgar=()=>{},fit=()=>{},off=[0,0],ov=null,mz=0,mt=0,mu=null,auto=!still,pops=[],bits=[];
const size=()=>{const W=innerWidth,H=innerHeight,b=$('stage').getBoundingClientRect();if(!W||!H||!b.height)return;ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.setSize(W,H,false);cam.aspect=W/H;
 const t=Math.tan(14*Math.PI/180),mob=$('tabs').offsetHeight>0,top=b.top+34,h=b.height-34-(mob?(document.body.dataset.panel==='pal'?6:36):56);fit=()=>{const B=new T.Box3().setFromObject(models[st.char]),y=Math.max(30,B.max.y);goal=[Math.max((y+(mob?(h<330?4:9):b.width>420?17:9))*H/h,32*H/b.width)/2/t+6,y/2+(!mob&&b.width>420?3:1)];colgar()};fit();if(!cy)[D,cy]=goal;off=[W/2-(b.left+b.width/2),H/2-(top+h/2)];if(!ov||still)ov=[...off];cam.setViewOffset(W,H,ov[0]*(1-mz),ov[1]*(1-mz),W,H)};
const ro=new ResizeObserver(size);ro.observe($('stage'));ro.observe(document.body);
const hover=(z,f=null)=>{hov=z;hf=f;tint(st.char)};
const CARA=['lado izquierdo','lado derecho','arriba','abajo','delante','detrás'],cara=h=>h.object.userData.key+':'+(h.faceIndex>>1);
const show=i=>{hover('');turn.remove(models[st.char]);st.char=i;turn.add(models[i]);fit();itemImgs();marks();save()};
const ray=new T.Raycaster(),hit=e=>{ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);return ray.intersectObjects(meshes(st.char))[0]};
const paintZone=h=>{const z=h.object.userData.zone,[n,c]=cans()[st.color];mark();const pa=st.paint[st.char];hf=null;hov='';if(fino)pa[cara(h)]=c;else{pa[z]=c;for(const k in pa)if(k.startsWith(z+'#'))delete pa[k]}tint(st.char);thumb(st.char);itemImgs();save();tip(fino?`${z}, ${CARA[h.faceIndex>>1]}: ${n.toLowerCase()}`:`${z}: ${n.toLowerCase()}`);if(still)return;
 meshes(st.char).forEach(m=>{if(fino?m===h.object:m.userData.zone===z)pops.push({m,t:0})});
 for(let i=0;i<14;i++){const m=new T.Mesh(new T.BoxGeometry(.9,.9,.9),new T.MeshLambertMaterial({color:c}));m.position.copy(h.point);m.userData=[(Math.random()-.5)*.8,Math.random()*.7,(Math.random()-.2)*.8];scene.add(m);bits.push(m)}};
let dn=null;const cv=$('cv');
cv.onpointerdown=e=>{dn={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY};cv.setPointerCapture(e.pointerId);auto=false};
cv.onpointermove=e=>{if(dn){if(Math.hypot(e.clientX-dn.x,e.clientY-dn.y)>7)dn.mv=true;if(dn.mv&&!mt){ry+=(e.clientX-dn.lx)*.01;rx=Math.max(.03,Math.min(.6,rx+(e.clientY-dn.ly)*.005))}dn.lx=e.clientX;dn.ly=e.clientY}
 else if(mt||mu!=null)return;else if(e.pointerType==='mouse'){const h=hit(e),z=h?h.object.userData.zone:'',f=fino&&h?cara(h):null;if(z!==hov||f!==hf){hover(z,f);if(z)tip(f?z+', '+CARA[h.faceIndex>>1]:z)}if(!h){const p=hitFoto(e);if(p)tip(nom(p))}}};
cv.onpointerup=e=>{if(dn&&!dn.mv){if(mu!=null)return dn=null;const h=mt?null:hit(e);if(h)paintZone(h);else{const f=hitFoto(e);if(f)ver(f)}}dn=null};cv.onpointercancel=()=>dn=null;cv.onpointerleave=()=>hover('');
cv.onkeydown=e=>{const k={ArrowLeft:-.2,ArrowRight:.2}[e.key];if(k){ry+=k;auto=false;e.preventDefault()}};
$('undo').onclick=()=>{const u=past.pop();if(!u)return tip('Nada que deshacer');[st.paint[u[0]],st.acc[u[0]]]=JSON.parse(u[1]);if(u[0]!==st.char)show(u[0]);refresh();tip('Deshecho')};
$('clear').onclick=()=>{mark();st.paint[st.char]={};refresh();tip('Personaje en blanco')};
$('drop').onclick=()=>{const m=st.mixes.splice(st.color-COLORS.length,1)[0];st.color=0;drawCans();save();if(m)tip(m[0]+': bote tirado')};

// Mezcladora
let mix=[],busy=0,rowEls=[];const mach=new T.Group(),vat=new T.Group(),rotor=new T.Group(),layers=[0,1,2,3].map(()=>{const m=box(11.2,1,11.2,'#ffffff');vat.add(m);return m});
{const a=(g,w,h,d,x,y,z,c,o)=>{const m=box(w,h,d,c);m.position.set(x,y+h/2,z);if(o){m.material.transparent=true;m.material.opacity=o;m.material.depthWrite=false}g.add(m)};
 a(mach,17,5,15,0,-5,0,'#59636b');a(mach,6,2.4,.6,-3.5,-3.8,7.6,'#1d2227');a(mach,2,2,.8,3,-3.6,7.6,'#ffb000');a(mach,2,2,.8,6,-3.6,7.6,'#34c77b');
 for(const x of[-6.3,6.3])for(const z of[-6.3,6.3])a(vat,1.2,12,1.2,x,0,z,'#aeb8c0');a(vat,12.4,12,12.4,0,0,0,'#dff1ff',.16);a(vat,14.4,1.8,14.4,0,12,0,'#c9d1d7');
 a(rotor,6,3,6,0,13.8,0,'#7f8a93');a(rotor,11,1.2,1.8,0,16.8,0,'#ffb000');a(rotor,1.8,1.2,11,0,16.8,0,'#ffb000');vat.add(rotor);mach.add(vat)}
const share=(a,tot)=>{const s=a.reduce((x,y)=>x+y,0),q=a.map(x=>s?x/s*tot:tot/a.length),f=q.map(Math.floor);let r=tot-f.reduce((x,y)=>x+y,0);q.map((x,i)=>[x-f[i],i]).sort((x,y)=>y[0]-x[0]).forEach(([,i])=>{if(r>0){f[i]++;r--}});return f};
const setP=(i,v)=>{const o=mix.filter((_,k)=>k!==i),f=share(o.map(m=>m.p),100-v);mix[i].p=v;o.forEach((m,k)=>m.p=f[k])};
const values=()=>{rowEls.forEach(([r,n],i)=>{r.value=mix[i].p;n.textContent=mix[i].p+'%'});$('bar').replaceChildren(...mix.map(m=>{const i=document.createElement('i');i.style.cssText=`width:${m.p}%;background:${m.c}`;return i}));
 let y=.3;layers.forEach((l,i)=>{const m=mix[i];l.visible=!!m&&m.p>0;if(l.visible){const h=m.p*.105;l.scale.y=h;l.position.y=y+h/2;y+=h;l.material.color.set(m.c)}})};
const result=()=>{const c=blend(mix);if(mix.length)$('res').src=can(c);$('res').style.visibility=mix.length?'':'hidden'};
const drawMix=()=>{rowEls=[];$('rows').replaceChildren(...mix.map((m,i)=>{const d=document.createElement('div'),im=new Image(),w=document.createElement('div'),b=document.createElement('b'),r=document.createElement('input'),n=document.createElement('span'),x=document.createElement('button');
  d.className='row';im.src=can(m.c);im.alt='';b.textContent=m.n;r.type='range';r.min=0;r.max=100;r.disabled=mix.length<2;r.setAttribute('aria-label','Porcentaje de '+m.n);n.className='num';x.className='press gho';x.style.padding=0;x.textContent='✕';x.setAttribute('aria-label','Quitar '+m.n);
  r.oninput=()=>{setP(i,+r.value);values()};r.onchange=result;x.onclick=()=>toggle(m.n,m.c);w.append(b,r);d.append(im,w,n,x);rowEls.push([r,n]);return d}));
 $('empty').textContent=mix.length?mix.length<2?'Añade otro bote para poder mezclar.':'':'La cuba está vacía. Toca los botes de abajo para echarlos.';
 $('pick').replaceChildren(...cans().map(([n,c])=>tileBtn(n,can(c),mix.some(m=>m.n===n&&m.c===c),()=>toggle(n,c))));$('domix').disabled=mix.length<2;values();result()};
const toggle=(n,c)=>{if(busy)return;const i=mix.findIndex(m=>m.n===n&&m.c===c),sl=$('pick').scrollLeft;if(i>=0){mix.splice(i,1);const f=share(mix.map(m=>m.p),100);mix.forEach((m,k)=>m.p=f[k])}else if(mix.length<4){const v=Math.floor(100/(mix.length+1));mix.push({n,c,p:0});if(mix.length>1)setP(mix.length-1,v);else mix[0].p=100}else return $('empty').textContent='La cuba está llena: caben 4 botes.';drawMix();$('pick').scrollLeft=sl};
$('openmix').onclick=()=>{mix=[];busy=0;let k=1;while(cans().some(m=>m[0]==='Mezcla '+k))k++;$('mixname').value='Mezcla '+k;drawMix();$('mixer').showModal()};
$('closemix').onclick=()=>$('mixer').close();$('mixer').onclose=()=>{busy=0};
const finish=()=>{busy=0;const n=$('mixname').value.trim()||'Mezcla',c=blend(mix);st.mixes.push([n,c]);st.color=cans().length-1;save();drawCans();$('mixer').close();$('cans').lastChild.scrollIntoView({block:'nearest'});tip(n+': bote nuevo')};
$('domix').onclick=()=>{if(busy||mix.length<2)return;if(still)return finish();busy=performance.now();$('domix').disabled=true};
const g2=$('mcv').getContext('2d'),spinMix=t=>{const k=busy?Math.min(1,(t-busy)/1500):0,to=new T.Color(blend(mix));
 rotor.rotation.y+=busy?.45:still?0:.012;vat.position.x=busy?Math.sin(t/18)*.35:0;if(busy)layers.forEach((l,i)=>{if(mix[i])l.material.color.set(mix[i].c).lerp(to,k)});
 size2(420);s2.add(mach);c2.position.set(26,24,58);c2.lookAt(0,6.4,0);ren2.render(s2,c2);s2.remove(mach);g2.clearRect(0,0,420,420);g2.drawImage(ren2.domElement,0,0);if(busy&&k>=1)finish()};

// Cámara de fotos
{const g=new T.Group(),a=(w,h,d,x,y,z,k)=>{const m=box(w,h,d,k);m.position.set(x,y+h/2,z);g.add(m)};
 a(13,8,5,0,0,0,'#3a434b');a(13.4,2,5.4,0,5,0,'#c9d1d7');a(5,2,4,0,8,0,'#3a434b');a(2.4,1.2,2.4,-4.6,8,0,'#e8372c');a(6,6,2,0,.8,3.2,'#c9d1d7');a(4.4,4.4,1.4,0,1.6,4.6,'#22253a');a(1.4,1.4,.4,-.9,3.9,5.4,'#8cc8f5');a(2,1.2,.5,4.4,5.4,2.8,'#ffffff');
 $('snap').firstChild.src=shot(g,[.4,.3,1],.86);bin(g)}

// ---------- Viaje: globo, pregunta y selfie ----------
const LAND='000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000ff9ffffe0000000000000000000000000133fcfffff000700000000c000000000000129900fffff00000000e001f8000000000003c034003fff00000006007ff80080008040017c6fe01ffe000000061dfffff7f80007ffffd43b381ff80001fe05ebfffffffffff3fffffffc3e1fc04007fd3fffffffffffff00fffffff51c1f00800f7ffffffffffffffe03ffffffc0600e00003e7ffffffffffffef801e07fffe07e0000003e7fffffffffff808000801ffff87e00000214fffffffffffe038000000ffffeff80000d1fffffffffffff0300000007ffffffc00003ffffffffffffff0000000003fffff4e00003ffffffffffffff0000000003fffffc000001fff5f7fffffffe0000000003fffff0000001ebe0effffffffc4000000003ffffe000000f86f6f3fffffff08000000001ffffc000000f029ff3fffffe208000000001ffffc0000000f007ffffffff1300000000007fff80000007f003ffffffff0400000000005ffe0000000ffeebffffffff8000000000003fc10000000fffffefffffff8000000000000f810000003ffffdf3ffffff00000000000007800000003ffffdfe1ffffe80000000000003880000007ffffeff0fe7e000000000000003d81800003ffffefe07c3d000000000000000780000007fffff780781e0800000000000000e0000007fffffe00301f0c0000000000000002800003fffff9003016000000000000000017f00001ffffff000010020000000000000007f80000fbffff000808000000000000000007ff000000fffe00001860000000000000000fff000000fffc00000ce0000000000000000fffc00000fff800000ce8c00000000000000ffff80000fff0000004083c0000000000000ffffc00007ff0000002001e0000000000000ffffc00007ff00000001a0800000000000007fff800007ff0000000000000000000000007fff000007ff100000000c000000000000001fff000007ff300000007e400000000000000fff000007fc300000007fe00000000000000fff000007fc60000003fff00000000000000ffc000003fc60000007fff00000000000000ff8000003f800000007fff80000000000001ff0000001f800000003fff80000000000001ff0000001f000000003fff80000000000001fe0000001c000000003c3f80000000000001f80000000000000000000f00000000000001f00000000000000000000200200000000003c00000000000000000000200400000000001c00000000000000000000000800000000003800000000000000000000001000000000003800000000000000000000000000000000003080000000000000000000000000000000001800000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000080000000000000000000000000000000000200000000000600004400000000000000000400000000047ff1fffffff80000000000003e000005ffffffe7fffffffff000000101ffbf00007fffffffffffffffffe00003fffffff00003ffffffffffffffffff80013fffffff800e3fffffffffffffffffffe0003ffffffff8007fffffffffffffffffff00001ffffffffffffffffffffffffffffffff0ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff';const isLand=(la,lo)=>{const j=Math.min(71,Math.max(0,(90-la)/2.5|0)),i=((lo+180)/2.5|0)%144;return parseInt(LAND[j*36+(i>>2)],16)>>(3-i%4)&1};
const cubeTex=tex(8,(x,y)=>{const e=x===0||y===0?-26:x===7||y===7?-12:0,v=236+e+rnd()*18|0;return`rgb(${v},${v},${v})`}),unit=new T.BoxGeometry(1,1,1);
const vox=(fn,jit=.1)=>{const M=new Map(),K=(x,y,z)=>(x+512)+(y+512)*1024+(z+512)*1048576,p=(x,y,z,c)=>{x=Math.round(x);y=Math.round(y);z=Math.round(z);c?M.set(K(x,y,z),[x,y,z,c]):M.delete(K(x,y,z))},o=(a,b)=>a<b?[a,b]:[b,a];
 const b=(x1,x2,y1,y2,z1,z2,c)=>{[x1,x2]=o(x1,x2);[z1,z2]=o(z1,z2);for(let x=x1;x<=x2;x++)for(let y=y1;y<=y2;y++)for(let z=z1;z<=z2;z++)p(x,y,z,c)};
 const m=(x1,x2,...a)=>{b(x1,x2,...a);b(-x2,-x1,...a)},q=(x1,x2,y1,y2,z1,z2,c)=>{m(x1,x2,y1,y2,z1,z2,c);m(x1,x2,y1,y2,-z2,-z1,c)};
 const a=(x1,x2,h,flat)=>{[x1,x2]=o(x1,x2);b(x1,x2,0,h,-9,9,null);if(!flat)b(x1+1,x2-1,h+1,h+1,-9,9,null)};
 const c=(X,Z,R,y1,y2,k)=>{const n=Math.ceil(R);for(let x=-n;x<=n;x++)for(let z=-n;z<=n;z++)if(x*x+z*z<=R*R+.3)b(X+x,X+x,y1,y2,Z+z,Z+z,k)};
 const s=(X,Y,Z,R,k)=>{for(let x=-R;x<=R;x++)for(let y=-R;y<=R;y++)for(let z=-R;z<=R;z++)if(x*x+y*y+z*z<=R*R+1)p(X+x,Y+y,Z+z,k)};
 fn({p,b,m,q,a,c,s});const D6=[1,-1,1024,-1024,1048576,-1048576],V=[];M.forEach((v,k)=>{if(!D6.every(d=>M.has(k+d)))V.push(v)});
 const im=new T.InstancedMesh(unit,new T.MeshLambertMaterial({map:cubeTex}),V.length),X=new T.Matrix4(),C=new T.Color();V.forEach(([x,y,z,k],i)=>{X.setPosition(x,y+.5,z);im.setMatrixAt(i,X);im.setColorAt(i,C.set(k).multiplyScalar(1-jit+rnd()*jit*1.6))});im.frustumCulled=false;im.userData={V};return im};

let globe=null,sky=null,world=null,pin=null;const gcam=new T.PerspectiveCamera(28,1,1,900);
const makeGlobe=()=>{if(globe)return;sky=new T.Scene();sky.background=new T.Color('#0a0f1c');sky.add(new T.AmbientLight(0xffffff,.62));const l=new T.DirectionalLight(0xffffff,.55);l.position.set(-40,50,80);sky.add(l);
 const R=25,G=['#5fa03a','#6cb043','#579433'],S=['#e3cf94','#d9c284'],O=['#2f66cf','#3a74dc','#2a5cc0'],one=a=>a[rnd()*a.length|0];
 world=vox(({p})=>{for(let x=-R-1;x<=R+1;x++)for(let y=-R-1;y<=R+1;y++)for(let z=-R-1;z<=R+1;z++){const d=Math.hypot(x,y,z);if(d>R+1.2||d<R-2)continue;const la=Math.asin(y/d)*57.3,lo=Math.atan2(x,z)*57.3,g=isLand(la,lo);if(d>R+.2&&!g)continue;
  const des=(la>14&&la<33&&lo>-18&&lo<58)||(la>-31&&la<-19&&lo>118&&lo<143)||(la>38&&la<46&&lo>78&&lo<108)||(la>-28&&la<-18&&lo>13&&lo<22);p(x,y,z,g?(la>70||la<-62||(la>60&&lo<-20&&lo>-55))?'#f3f7fb':la>58&&rnd()<.35?'#dfe9ee':des?one(S):Math.abs(la)<10?one(['#3f8a2e','#4a9636']):one(G):Math.abs(la)>80?'#dcecf8':one(O))}},.06);world.position.y=-.5;
 const cl=vox(({b})=>{for(let i=0;i<16;i++){const u=rnd()*2-1,f=rnd()*6.28,k=Math.sqrt(1-u*u)*30,x=Math.round(k*Math.cos(f)),y=Math.round(u*28),z=Math.round(k*Math.sin(f)),w=2+rnd()*3|0;b(x,x+w,y,y,z,z+2,'#ffffff');b(x+1,x+w+1,y,y,z+1,z+3,'#ffffff')}},.02);
 pin=new T.Group();const a=(w,d,z,c)=>{const m=box(w,w,d,c);m.position.z=z;pin.add(m)};a(.9,7,3.5,'#f4f4f4');a(3.6,3.6,8,'#e8372c');pin.visible=false;
 globe=new T.Group();const g=new T.Group();g.add(world,cl,pin);globe.add(g);globe.userData.g=g;sky.add(globe);
 const st2=new T.InstancedMesh(unit,new T.MeshBasicMaterial({color:0xffffff}),260),X=new T.Matrix4();for(let i=0;i<260;i++){const s=.6+rnd()*1.6;X.makeScale(s,s,s);X.setPosition((rnd()-.5)*620,(rnd()-.5)*420,-190-rnd()*60);st2.setMatrixAt(i,X)}st2.frustumCulled=false;sky.add(st2)};

const NIV=['Fácil','Media','Difícil'],LEJ=['Foto de lejos','Foto a media distancia','Foto súper de cerca'],TIT=['Turista','Explorador','Campeón de la geografía'];
{const g=new T.Group(),ring=(R,z,k)=>{for(let y=-4;y<=4;y++){const q=R*R-y*y+.6;if(q<0)continue;const m=box(Math.floor(Math.sqrt(q))*2+1,1,1.2,k);m.children.length=0;m.position.set(0,y,z);g.add(m)}};ring(4,0,'#e8372c');ring(3,.5,'#ffffff');ring(2,1,'#e8372c');ring(1,1.5,'#ffffff');const c=box(1,1,1.2,'#22253a');c.position.z=2;g.add(c);$('fine').firstChild.src=shot(g,[.4,.25,1],.8);bin(g)}
$('fine').onclick=()=>{fino=!fino;hover('');$('fine').setAttribute('aria-pressed',fino);cv.style.cursor=fino?'crosshair':'';tip(fino?'Precisión: pinta una sola cara':'Pinta piezas enteras')};
{const g=new T.Group(),a=(w,h,x,y,z,k,d=1)=>{const m=box(w,h,d,k);m.position.set(x,y,z);g.add(m)};for(let i=0;i<4;i++)a(13,2.6,0,i*2.7-4,0,i%2?'#b98c55':'#c69a63',2);a(1.8,12,-6.6,0,.4,'#5f3f26',2.6);a(1.8,12,6.6,0,.4,'#5f3f26',2.6);a(15.4,1.8,0,6.4,.4,'#5f3f26',2.8);a(4.4,5.4,-2.6,.6,1.3,'#ffffff');a(3.4,3,-2.6,1.2,1.9,'#8cc8f5',.4);a(4.4,5.4,2.6,-.4,1.3,'#ffffff');a(3.4,3,2.6,.2,1.9,'#6fae3f',.4);$('muro').firstChild.src=shot(g,[.35,.22,1],.82);bin(g)}
const MK=[];{const N=30,o=[...Array(N*N).keys()].sort(()=>rnd()-.5);for(let k=0;k<=12;k++){const c=document.createElement('canvas');c.width=c.height=240;const g=c.getContext('2d');o.slice(0,Math.round(N*N*(1-k/12))).forEach(i=>g.fillRect(i%N*8,(i/N|0)*8,8,8));MK.push(`url(${c.toDataURL()})`)}}
const irMuro=v=>{hover('');auto=false;mt=v;mu=performance.now();document.body.classList.add('dis');document.body.classList.remove('solo');turn.visible=true;if(v){const b=cuantas;$('mtx').textContent=b?`Recuerdos de ${CHARS[st.char][0]}: ${b}. Toca una foto para verla`:`${CHARS[st.char][0]} aún no tiene fotos. ¡Usa la cámara para viajar!`}};
const pasoMuro=t=>{const d=still?1:Math.min(1,(t-mu)/1300),q=mt?d:1-d;mz=q*q*(3-2*q);uDis.value=Math.min(1,q*1.5);lineC.opacity=.34*(1-uDis.value);const k=Math.round(uDis.value*12);document.body.style.setProperty('--mk',MK[k]);cam.setViewOffset(innerWidth,innerHeight,ov[0]*(1-mz),ov[1]*(1-mz),innerWidth,innerHeight);
 if(d>=1){mu=null;if(mt){turn.visible=false;document.body.classList.add('solo');$('mback').focus({preventScroll:true})}else{uDis.value=0;document.body.classList.remove('dis')}}};
$('muro').onclick=()=>irMuro(1);$('mback').onclick=()=>irMuro(0);
let trip=null,foto=null;
// Colección: una foto por país y nivel. st.col = {'ES-2':{f:fecha,c:personaje,s:está en el servidor}}; las de esta partida, en frescas
st.col=Object.fromEntries((CUENTA.fotos||[]).map(f=>[f.id,{f:f.fecha,c:f.personaje,s:1,p:f.puntos}]));st.leidos=(CUENTA.fotos||[]).map(f=>f.texto);const CC=Object.keys(PAISES),TOTAL=CC.length*3,has=(k,l)=>!!st.col[k+'-'+l],full=k=>[0,1,2].every(l=>has(k,l)),count=()=>CC.reduce((n,k)=>n+[0,1,2].filter(l=>has(k,l)).length,0),frescas={};
const total=()=>Object.values(st.col).reduce((n,f)=>n+(f.p||0),0),cola=[];let tCola=0;
const enviar=async()=>{clearTimeout(tCola);while(cola.length){const f=cola[0],di=t=>{if($('photo').open&&foto&&foto.id===f.id)$('saved').textContent=t};di('Guardando en tu cuenta…');let r;
  try{r=await api('api/foto/','POST',f)}catch(e){}
  if(r&&r.ok){const j=await r.json();cola.shift();if(st.col[f.id])Object.assign(st.col[f.id],{s:1,p:j.puntos});di(`${j.nueva?'+'+j.puntos+(j.puntos>1?' puntos':' punto')+' · ':''}${count()} de ${TOTAL} fotos guardadas`)}
  else if(r&&r.status===401)return di('Tu sesión ha caducado y la foto no se ha guardado. Descárgala antes de volver a entrar.');
  else if(r&&r.status===400){cola.shift();di('No se ha podido guardar esta foto.')}
  else{di('Sin conexión: la foto se guardará en cuanto se pueda.');tCola=setTimeout(enviar,15000);return}}};
addEventListener('beforeunload',e=>{if(cola.length)e.preventDefault()});
const guardar=(id,cn)=>{st.col[id]={f:Date.now(),c:st.char};frescas[id]=cn.toDataURL('image/jpeg',.88);colgar();foto={k:id.slice(0,2),id};
 if(!yo||!trip.q){$('saved').textContent=`${count()} de ${TOTAL} fotos en esta partida`+(yo?'':'. Sin cuenta no se guardan');return}
 const c=document.createElement('canvas');c.width=810;c.height=Math.round(cn.height*.75);c.getContext('2d').drawImage(cn,0,0,c.width,c.height);const vacia=!cola.length;
 cola.push({id,personaje:st.char,texto:trip.t.clave,enunciado:trip.q,respuesta:trip.r,imagen:c.toDataURL('image/jpeg',.85)});if(vacia)setTimeout(enviar)};
const url=id=>st.col[id]&&(frescas[id]||(st.col[id].s&&`api/imagen/?id=${id}&v=${Math.round(st.col[id].f)}`)),nom=id=>PAISES[id.slice(0,2)].pais+' · '+NIV[+id.slice(3)];
const ver=id=>{const u=url(id),k=id.slice(0,2);$('pt').textContent=nom(id);$('shot').src=u;$('shot').alt='Selfie con '+PAISES[k].mon;$('saved').textContent='';foto={k};$('next').hidden=true;$('photo').showModal()};
// Recuerdos en la pared: las fotos del personaje actual, alrededor de él y tan grandes como quepan
const wall=new T.Group(),lam={};wall.position.z=-23.4;scene.add(wall);let dim=[40,40],wk='',muro=null,mk='';
// Muro de cabaña del tamaño justo (bloques de 8): deja ver el paisaje por encima y por los lados
const levantar=(n,t)=>{if(mk===n+'-'+t)return;mk=n+'-'+t;if(muro)scene.remove(muro);muro=new T.Group();const L={p:[],l:[],r:[]},M=new T.Matrix4();for(let x=-n;x<=n;x++){for(let y=0;y<t;y++)L[Math.abs(x)===n?'l':'p'].push([x,y]);L.r.push([x,t])}for(const k in L){const im=new T.InstancedMesh(mad.g,mad[k],L[k].length);L[k].forEach(([x,y],i)=>{M.makeScale(.5,.5,.5);M.setPosition(x*8,y*8+4,-28);im.setMatrixAt(i,M)});im.receiveShadow=true;im.frustumCulled=false;muro.add(im)}scene.add(muro)};
const lamina=(id,u)=>{if(lam[id]&&lam[id].u===u)return lam[id].m;const c=document.createElement('canvas');c.width=324;c.height=411;const g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,324,411);const t=new T.CanvasTexture(c),m=new T.MeshBasicMaterial({map:t}),i=new Image();i.onload=()=>{g.drawImage(i,0,0,324,411);t.needsUpdate=true};i.src=u;lam[id]={u,m};return m};
colgar=()=>{const b=$('stage').getBoundingClientRect(),H=innerHeight;if(!b.height)return;const B1=new T.Box3().setFromObject(models[st.char]).max.y,D0=goal[0],k=(D0+24)/D0,u=2*Math.tan(14*Math.PI/180)*(D0+24)/H,vw=b.width/2*u,hh=(b.height-90)/2*u,yc=goal[1]-2.4,alto=vw<26,n=Math.min(pestanas.movil()?3:99,Math.max(1,Math.round((vw*(alto?(pestanas.movil()?.66:.84):.62)-4)/8))),tb=alto?6:4,hw=n*8+3.4,y0=2,y1=tb*8+(alto?1:5),cam0=goal[1]+.1*D0,head=cam0+(B1-cam0)*k+1;
 const ids=Object.keys(st.col).filter(id=>PAISES[id.slice(0,2)]&&url(id)&&(st.col[id].c==null||st.col[id].c===st.char)).sort((a,b)=>st.col[b].f-st.col[a].f),key=[st.char,hw|0,y0|0,y1|0,head|0,ids.map(i=>i+(st.col[i].f||''))].join();dim=[(n*2+1)*8,(tb+1)*8];levantar(n,tb);if(key===wk)return;wk=key;
 // Todas las fotos del personaje: primero a los lados; si no caben, en todo el muro; y si aún faltan huecos, unas encima de otras
 const N=ids.length,huecos=(w,todo)=>{const h=w*1.27,dx=w+2,S=[];for(let y=y1-h/2-.6;y-h/2>=y0;y-=h+2)if(todo){const c=Math.max(1,Math.floor((hw*2+2)/dx));for(let j=0;j<c;j++)S.push([(j-(c-1)/2)*dx,y])}else for(let j=0;j<20;j++){const x=y-h/2>head?j*dx:10.5*k+w/2+j*dx;if(x+w/2>hw)break;S.push([x,y]);if(x)S.push([-x,y])}return S};
 let S=[],w=0,lejos=0;for(const[t,todo]of[[16],[14],[12],[10],[8.5],[7],[9,1],[8,1],[7,1]]){w=t;lejos=todo;S=huecos(t,todo);if(S.length&&S.length>=N)break}
 let lio=0,cx=0,cy=0;if(S.length<N){lio=1;const an=hw*2-2,al=y1-y0-1.5,c=Math.max(1,Math.round(Math.sqrt(N*an/al*1.27))),f=Math.ceil(N/c);cx=an/c;cy=al/f;w=Math.min(10,Math.max(cx,cy/1.27)*1.32);S=[];for(let i=0;i<f;i++)for(let j=0;j<c;j++)S.push([(j-(c-1)/2+(i%2?.2:-.2))*cx,y1-.8-(i+.5)*cy])}
 // Amontonadas, cada una tiene su sitio y asoma siempre; las nuevas, delante y lejos del personaje
 const az=(id,n)=>{let v=n*7919;for(const c of id)v=(v*31+c.charCodeAt(0))%9973;return v/9973-.5},peso=([x,y])=>Math.abs(x)+az(x.toFixed(1)+y.toFixed(1),4)*hw*1.3;
 S.sort((a,b)=>lio?peso(b)-peso(a):lejos?Math.abs(b[0])-Math.abs(a[0])||b[1]-a[1]:Math.abs(a[0])-Math.abs(b[0])+(b[1]-a[1])*.6);
 wall.traverse(o=>{if(o.geometry)o.geometry.dispose()});wall.clear();cuantas=N;
 ids.forEach((id,i)=>{const g=new T.Group(),h=w*1.27,[x,y]=S[i],a=(W,H,d,x,y,z,c)=>{const m=box(W,H,d,c);m.position.set(x,y,z);m.castShadow=false;g.add(m);return m};
  a(w+1,h+1,.5,0,0,0,'#5a3b22');const p=new T.Mesh(new T.PlaneGeometry(w,h),lamina(id,url(id)));p.position.z=.32;g.add(p);a(.9,.9,.5,0,h/2+.1,.4,'#ffb000');
  const mx=hw-w/2,my=h/2+.6;g.position.set(Math.max(-mx,Math.min(mx,x+lio*az(id,1)*cx*.35)),Math.max(y0+h/2,Math.min(y1-my,y+lio*az(id,2)*cy*.35)),lio*(N-i)*.03);
  g.rotation.z=az(id,3)*(lio?.28:.1);g.children.forEach(m=>m.userData.foto=id);wall.add(g)})};
let cuantas=0;
colgar();
const marcos=()=>wall.children.flatMap(g=>g.children);
const hitFoto=e=>{ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);const h=ray.intersectObjects(marcos())[0];return h&&h.object.userData.foto};
{const c=$('cuenta'),l=(t,h)=>{const a=document.createElement('a');a.textContent=t;a.href=h;return a},casa=/(^|\.)gamehub\.family$/.test(location.hostname);
 if(yo)c.append('Juegas como '+yo.nombre+'. ',l('Volver al gamehub','https://gamehub.family/hub/'));else if(CUENTA.error)c.append('No se ha podido comprobar tu cuenta, así que ahora no se guarda nada. Recarga la página para reintentarlo.');else c.append('Juegas sin cuenta: al salir se pierde todo. ',l('Entrar con mi cuenta',casa?'/login/':'https://gamehub.family/travelcraft/'));
 tip(yo?`¡Hola, ${yo.nombre}! Elige un bote y toca una zona`:CUENTA.error?'No se ha podido comprobar tu cuenta: no se guarda nada':'Juegas sin cuenta: no se guarda nada')}
const album=()=>{const g=$('fotos'),nn=k=>[0,1,2].filter(l=>has(k,l)).length;$('an').textContent=`${count()} de ${TOTAL} fotos · ${CC.filter(full).length} de ${CC.length} países completos`+(yo?` · ${total()} puntos`:'');
 g.replaceChildren(...CC.slice().sort((a,b)=>nn(b)-nn(a)||PAISES[a].pais.localeCompare(PAISES[b].pais,'es')).map(k=>{const P=PAISES[k],c=el('div','pa'),f=el('div','tres');NIV.forEach((x,l)=>{const id=k+'-'+l,v=st.col[id],s=el('button','ft'+(v?' press':''));s.disabled=!v;s.setAttribute('aria-label',P.pais+', '+x+(v?'':': sin conseguir'));
   const u=url(id);if(u){const i=new Image();i.loading='lazy';i.alt='';i.src=u;s.append(i)}else s.append(el('b','',v?'Repetir':'?'));s.append(el('small','',x));
   s.onclick=()=>{if(u)ver(id);else{$('album').close();trip={k,P,done:true};selfie(l)}};f.append(s)});
  c.append(el('h3','',P.pais+(full(k)?' · completo':'')),f);return c}))};
const abrir=()=>{hover('');album();$('album').showModal()};$('book').onclick=abrir;$('book2').onclick=abrir;$('noalbum').onclick=()=>$('album').close();

const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},Q=(...n)=>$('q').replaceChildren(...n),btn=(x,c,f)=>{const b=el('button',c+' press',x);b.onclick=f;return b};
const spin=()=>{makeGlobe();let L=CC.filter(k=>!full(k));if(!L.length){quit();abrir();return tip('¡Has completado el mundo entero!')}if(trip&&L.length>1)L=L.filter(k=>k!==trip.k);const k=L[Math.random()*L.length|0],P=PAISES[k],r=Math.PI/180,y0=globe.userData.g.rotation.y%(2*Math.PI),x0=globe.rotation.x;
 trip={k,P,t0:performance.now(),y0,x0,y1:-P.lon*r+Math.PI*2*(P.lon>0?5:4),x1:P.lat*r,done:false};if(trip.y1-y0<12)trip.y1+=Math.PI*2;pin.visible=false;const d=new T.Vector3(Math.cos(P.lat*r)*Math.sin(P.lon*r),Math.sin(P.lat*r),Math.cos(P.lat*r)*Math.cos(P.lon*r));pin.position.copy(d).multiplyScalar(25.5);pin.userData=d;
 document.body.classList.add('trip');$('trip').hidden=false;Q(el('h2','','¿Dónde aterrizamos?'),el('p','','El mundo está girando…'))};
const quit=()=>{trip=null;$('trip').hidden=true;document.body.classList.remove('trip');$('cv').focus({preventScroll:true})};
const land=()=>{trip.done=true;pin.visible=true;trip.tp=performance.now();levels()};
const levels=()=>{const P=trip.P,o=el('div','opts three'),faltan=NIV.filter((_,i)=>!has(trip.k,i));NIV.forEach((x,i)=>{const b=btn('','gho',()=>{elegir();read(i)}),y=has(trip.k,i);b.disabled=y;if(y){b.classList.add('ya');b.setAttribute('aria-label',x+': ya la tienes');const m=new Image();m.src=url(trip.k+'-'+i);m.alt='';b.append(m)}
  const t=el('span');t.append(el('b','',x),el('small','',y?'✓ Ya la tienes':LEJ[i]));b.append(t);o.append(b)});
 Q(el('h2','',P.pais),el('p','cap','Capital: '+P.ciudad),el('p','','Lee, acierta la pregunta y hazte un selfie con '+P.mon+'.'),o,el('p','',(faltan.length<3?`En ${P.pais} te ${faltan.length>1?'faltan':'falta'}: ${faltan.join(' y ').toLowerCase()} · `:'')+`Tu colección: ${count()} de ${TOTAL} fotos`))};
// Cada país tiene varios textos: sale uno al azar de los que aún no se han acertado
const elegir=()=>{const T=trip.P.textos,L=T.filter(t=>!st.leidos.includes(t.clave)),B=L.length?L:T;trip.t=B[Math.random()*B.length|0]};
const read=lv=>{const P=trip.t,x=el('div','lec');P.texto.split('\n\n').forEach(t=>x.append(el('p','',t)));Q(el('p','cap',`${trip.P.pais} · Capital: ${trip.P.ciudad}`),el('h2','',P.titulo),x,el('p','','Lee con atención: el texto desaparecerá y la pregunta será sobre él.'),btn('Ya lo he leído','pri',()=>ask(lv)));$('q').scrollTop=0};
const ask=lv=>{const P=trip.t,ps=P.preguntas[lv],{enunciado:q,correcta:ok,falsas}=ps[Math.random()*ps.length|0],A=[ok,...falsas];trip.q=q;trip.r=ok;for(let i=3;i>0;i--){const j=Math.random()*(i+1)|0;[A[i],A[j]]=[A[j],A[i]]}
 const o=el('div','opts'),B=A.map(x=>btn(x,'gho',()=>{B.forEach(b=>{b.disabled=true;if(x===ok&&b.textContent===ok)b.classList.add('ok')});if(x===ok){if(!st.leidos.includes(P.clave))st.leidos.push(P.clave);save();msg.textContent='¡Correcto! Prepara la sonrisa…';const me=trip;setTimeout(()=>{if(trip===me)selfie(lv)},still?300:1100)}
  else{B[A.indexOf(x)].classList.add('no');msg.textContent='Casi. Vuelve a leerlo e inténtalo otra vez.';const f=el('div','opts');f.append(btn('Volver a leer','gho',()=>read(lv)),btn('Girar el mundo','pri',spin));$('q').append(f)}}));o.append(...B);
 const msg=el('p','','Nivel '+NIV[lv].toLowerCase()+': '+LEJ[lv].toLowerCase());Q(el('p','ask',q),o,msg)};

// Escena del selfie: cuanto más difícil la pregunta, más cerca el monumento
const BIO={hierba:['#6fae3f','#79ba47','#64a138'],arena:['#e2cd92','#d8c184','#ead7a2'],piedra:['#a9a69e','#b7b4ab','#9c9991'],nieve:['#f3f7fb','#e6eef5','#ffffff'],agua:['#3f76d8','#4a83e2','#3b6ecb']},cache={};
const TREE={hierba:({b})=>{b(0,0,0,4,0,0,'#6a4e30');b(-2,2,4,5,-2,2,'#4a8c33');b(-1,1,6,7,-1,1,'#569a3c')},nieve:({b})=>{b(0,0,0,1,0,0,'#5a4028');for(let i=0;i<4;i++){b(i-3,3-i,2+i*2,2+i*2,i-3,3-i,'#f3f7fb');b(i-3,3-i,1+i*2,1+i*2,i-3,3-i,'#2f6b46')}},arena:({b})=>{b(0,0,0,6,0,0,'#8a6a3f');b(-3,3,7,7,0,0,'#4a9636');b(0,0,7,7,-3,3,'#4a9636');b(-3,-3,6,6,0,0,'#3f8a2e');b(3,3,6,6,0,0,'#3f8a2e');b(0,0,8,8,0,0,'#4a9636')},piedra:({b})=>{b(0,0,0,6,0,0,'#2f363c');b(-1,1,7,8,-1,1,'#ffe08a');b(-1,1,9,9,-1,1,'#2f363c')},agua:({b})=>{b(-3,3,0,0,-1,1,'#8a5230');b(-2,2,1,1,-1,1,'#a5683f');b(0,0,2,7,0,0,'#6a4e30');b(1,3,3,5,0,0,'#ffffff');b(1,2,6,6,0,0,'#ffffff')}};
const azar=(a,b)=>a+Math.random()*(b-a),una=L=>L[Math.random()*L.length|0];
// Composición al azar, sin repetir la anterior. plano: selfie (brazo hacia la cámara), cara (primerísimo plano) o entero (de cuerpo entero)
let previa='';const componer=()=>{let c;do c={plano:una(['selfie','selfie','cara','entero','entero']),lado:una([-1,1])};while(c.plano+c.lado===previa);previa=c.plano+c.lado;return c};
const CIELOS=[['#8cc8f5','#b9def8',0xfff4dd],['#8cc8f5','#b9def8',0xfff4dd],['#74b6ee','#cfe6f5',0xffffff],['#f7b27a','#fbd3a8',0xffc78a],['#b7a5e6','#f3c6d6',0xffd9c4]];
const selfie=lv=>{const P=trip.P,k=trip.k,ci=st.char,s=new T.Scene(),{plano,lado}=componer(),[cielo,bruma,sol]=una(CIELOS);s.background=new T.Color(cielo);s.add(new T.HemisphereLight(0xffffff,0xe6e9ee,.74));const l=new T.DirectionalLight(sol,.5);l.position.set(-40*lado,80,90);s.add(l);
 const TH=Math.tan(22.5*Math.PI/180),W=960,H=1120,as=W/H,topY=ANCH[ci].h[0],eye=topY-7,cz=20/TH;
 // suelo
 const col=BIO[P.suelo],gt=cache['g'+P.suelo]||(cache['g'+P.suelo]=tex(16,()=>col[rnd()*3|0]));gt.repeat.set(250,250);gt.anisotropy=8;const fl=new T.Mesh(new T.PlaneGeometry(4000,4000),new T.MeshLambertMaterial({map:gt}));fl.rotation.x=-Math.PI/2;s.add(fl);s.fog=new T.Fog(bruma,900,2100);
 // monumento
 const mo=cache[k]||(cache[k]=vox(MONUMENTOS[k]));let mh=0,mw=0;mo.userData.V.forEach(([x,y,z])=>{if(z>-30){mh=Math.max(mh,y+1);mw=Math.max(mw,Math.abs(x)+.5)}});const sc=120/Math.max(mh,mw*1.3),hh=mh*sc-eye,ww=mw*sc;
 const d=Math.max(hh/([.27,.56,.9][lv]*TH),ww/([.27,.6,1.02][lv]*TH*as)),mg=new T.Group();mg.add(mo);mg.scale.setScalar(sc);mg.position.set(lado*d*TH*as*([azar(.42,.54),azar(.26,.38),azar(.06,.18)][lv]+(plano==='cara'?[.2,.12,.08][lv]:0)),0,cz-d);mg.rotation.y=-lado*(lv===2?azar(.02,.2):azar(.1,.4));s.add(mg);
 // adornos y nubes
 const tr=cache['t'+P.suelo]||(cache['t'+P.suelo]=vox(TREE[P.suelo])),pr=[];[[-.95,.55],[1.02,.6],[-.62,.92],[.98,1.15],[-.85,1.5],[-.3,1.7],[.85,1.9]].forEach(([x,f])=>{const D=Math.max(150,d*f);if(lv===2&&Math.abs(x)<.9)return;const c=new T.InstancedMesh(unit,tr.material,tr.count);c.instanceMatrix=tr.instanceMatrix;c.instanceColor=tr.instanceColor;c.frustumCulled=false;c.scale.setScalar(5);c.position.set(lado*x*D*TH*as,0,cz-D);s.add(c)});
 [[-.6,.72,.24],[.5,.86,.3],[-.1,.93,.2]].forEach(([x,y,w])=>[[0,0,1],[.5,.02,.6]].forEach(([a,b,q])=>{const D=1900,c=new T.Mesh(new T.BoxGeometry(w*q*D*TH,70,60),new T.MeshBasicMaterial({color:0xffffff,fog:false}));c.position.set(lado*(x*as+a*w)*D*TH,eye+(y+b)*D*TH,cz-D);s.add(c)}));
 // personaje: se reparte en cabeza, brazos y piernas, y cada parte gira sobre su articulación
 const c=new T.Group(),A=ANCH[ci],W0=worn[ci],cuello=A.n[0],del=ci===4?-1:1,G={cabeza:[],brazo1:[],'brazo-1':[],pierna1:[],'pierna-1':[],resto:[]};
 for(const m of models[ci].children){if(!m.visible)continue;const z=m.userData.zone||'',ls=/izquierd[oa]$/.test(z)?1:/derech[oa]$/.test(z)?-1:0;
  if(m===W0.Mano){if(plano!=='selfie'||del!==-1)G['brazo-1'].push(m)}
  else if(m===W0.Cabeza||m===W0.Cara)G.cabeza.push(m);
  else if(m===W0.Espalda||m===W0.Cuello)G.resto.push(m);
  else if(ls&&/^(Manga|Brazo|Guante|Pata|Pinza) /.test(z))G['brazo'+ls].push(m);
  else if(ci===4&&/escudo$/i.test(z)&&m.isMesh)G.brazo1.push(m);
  else if(ls&&/^(Pierna|Zapato|Bota|Pie) /.test(z))G['pierna'+ls].push(m);
  else if(m.position.y>cuello-.5&&!/^(Hombro|Hombrera|Manga|Armadura|Chaqueta|Camiseta|Cuerpo) ?/.test(z))G.cabeza.push(m);else G.resto.push(m)}
 const articular=(L,x,y,rx,ry,rz)=>{const g=new T.Group();g.position.set(x,y,0);g.rotation.set(rx,ry,rz);for(const m of L){const n=m.clone(true);n.position.x-=x;n.position.y-=y;g.add(n)}c.add(g);return g};
 const alto=L=>{const b=new T.Box3();L.forEach(m=>{if(m.isMesh)b.union(new T.Box3().setFromObject(m))});return b},gesto=()=>una([[azar(-.25,.25),azar(.05,.2)],[azar(-3,-2.6),azar(.1,.45)],[azar(-2.1,-1.6),azar(.1,.5)],[azar(-.2,.2),azar(1.1,1.5)],[azar(-.9,-.4),azar(.1,.3)]]);
 const salto=plano==='entero'&&Math.random()<.3;
 for(const ls of[1,-1]){const L=G['brazo'+ls],b=alto(L),x=(b.min.x+b.max.x)/2;let[rx,rz]=gesto();if(plano==='selfie'&&ls===del){rx=azar(-1.42,-1.22);rz=azar(.15,.4)}else if(salto){rx=azar(-3,-2.6);rz=azar(.2,.6)}else if(plano!=='entero'&&W0.Mano&&ls===-1&&rx<-.3)rx=azar(-.3,.1);
  if(L.length)articular(L,x,b.max.y-1.5,rx,0,ls*rz)}
 const paso=salto?azar(.4,.8):plano==='entero'?azar(-.6,.6):0;
 for(const ls of[1,-1]){const L=G['pierna'+ls],b=alto(L);if(L.length)articular(L,(b.min.x+b.max.x)/2,b.max.y,ls*paso,0,salto?ls*.18:0)}
 articular(G.cabeza,0,cuello,azar(-.16,.12),-lado*azar(-.15,.35),azar(-.16,.16));articular(G.resto,0,0,0,0,0);
 // distancia a la cámara: lejos se le ve entero y con los pies en el suelo; cerca, solo la cara
 const fc=A.f[2],dist=plano==='cara'?azar(27,33)*fc:plano==='entero'?azar(74,96):cz,ancho=dist*TH*as;
 c.position.set(-lado*ancho*(plano==='cara'?azar(.14,.28):plano==='entero'?azar(.38,.6):azar(.32,.46)),plano==='cara'?eye-A.f[0]-dist*TH*azar(.02,.3):plano==='entero'?(salto?azar(3,7):0):azar(-1.5,1.5),cz-dist);
 c.rotation.y=lado*(plano==='cara'?azar(.05,.4):plano==='entero'?azar(-.2,.7):azar(.1,.42));if(plano!=='entero')c.rotation.z=azar(-.08,.08);s.add(c);
 const sm=new T.PerspectiveCamera(45,as,1,4200);sm.position.set(0,eye,cz);sm.lookAt(0,eye,0);sm.rotation.z=plano==='entero'?azar(-.03,.03):azar(-.09,.09);
 ren.setPixelRatio(1);ren.setSize(W,H,false);ren.render(s,sm);
 const cn=document.createElement('canvas');cn.width=1080;cn.height=1370;const g=cn.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1080,1370);g.drawImage(ren.domElement,60,60);g.fillStyle='#0b0f14';g.textAlign='center';let fs=44;const tx=P.mon[0].toUpperCase()+P.mon.slice(1);do g.font=`700 ${fs--}px Unbounded, "Instrument Sans", sans-serif`;while(g.measureText(tx).width>960);g.fillText(tx,540,1252);
 g.font='600 32px "Instrument Sans", sans-serif';g.fillStyle='#55616b';g.fillText(P.pais,540,1298);for(let i=0;i<3;i++){const x=540+(i-1)*52,on=i<=lv;g.fillStyle=on?'#ffb000':'#d5dbe0';['0001000','0011100','1111111','0111110','0110110'].forEach((q,b)=>[...q].forEach((v,a)=>{if(+v)g.fillRect(x+(a-3.5)*6,1318+b*6,6,6)}))}
 size();fl.geometry.dispose();
 $('photo').showModal();guardar(k+'-'+lv,cn);$('next').hidden=false;$('pt').textContent=lv===2?'¡Eres un campeón de la geografía!':'¡Selfie conseguido! Nivel '+TIT[lv].toLowerCase();
 $('shot').src=cn.toDataURL('image/png');$('shot').alt=`Selfie de tu personaje con ${P.mon}`;const f=$('flash');f.classList.remove('on');void f.offsetWidth;f.classList.add('on');0};
$('snap').onclick=()=>{hover('');spin()};$('back').onclick=quit;addEventListener('keydown',e=>{if(e.key==='Escape'&&mt&&!mu&&!$('photo').open)return irMuro(0);if(e.key==='Escape'&&trip&&!$('photo').open)quit()});
$('next').onclick=()=>{$('photo').close();spin()};
const tripFrame=t=>{const g=globe.userData.g,k=Math.min(1,(t-trip.t0)/(still?1:4200)),e=1-Math.pow(1-k,3);if(!trip.done||k<1){g.rotation.y=trip.y0+(trip.y1-trip.y0)*e;globe.rotation.x=trip.x0+(trip.x1-trip.x0)*e;if(k>=1&&!trip.done)land()}
 if(pin.visible){const v=pin.userData,a=Math.min(1,(t-trip.tp)/350),h=still?0:Math.abs(Math.sin(t/350))*1.6;pin.position.copy(v).multiplyScalar(25.5+(1-a)*14+h);pin.up.set(0,1,0);pin.lookAt(pin.getWorldPosition(new T.Vector3()).multiplyScalar(2))}
 const W=innerWidth,H=innerHeight,ph=$('q').offsetHeight+24,h=Math.max(180,H-ph-20),th=Math.tan(14*Math.PI/180),D=Math.max(70*H/h,66*H/W)/2/th;gcam.aspect=W/H;gcam.position.set(0,0,D);gcam.setViewOffset(W,H,0,H/2-(h/2+16),W,H);ren.render(sky,gcam)};
// La foto visible como PNG (el portapapeles solo admite ese formato)
const png=async()=>{const i=$('shot');await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('sin imagen')),'image/png'))};
let tcopia=0;$('copy').onclick=async()=>{const b=$('copy');clearTimeout(tcopia);try{await navigator.clipboard.write([new ClipboardItem({'image/png':png()})]);b.textContent='¡Copiada!'}catch(e){b.textContent='No se pudo copiar';$('saved').textContent='Prueba con clic derecho (o mantén pulsada la foto) y «Copiar imagen».'}tcopia=setTimeout(()=>b.textContent='Copiar foto',2500)};
$('again').onclick=()=>{$('photo').close();if(!$('album').open)quit()};
$('dl').hidden=false;$('dl').onclick=async()=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(await png());a.download='selfie-'+(foto?foto.k.toLowerCase():'viaje')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}catch(e){$('saved').textContent='No se ha podido descargar la foto'}};

drawCans();models.forEach((_,i)=>{dress(i);thumb(i)});show(st.char);size();
const vA=new T.Vector3(),aim=d=>{cam.position.set(0,cy+Math.sin(rx)*d,Math.cos(rx)*d);cam.lookAt(0,cy,0)};
const loop=t=>{requestAnimationFrame(loop);if($('mixer').open)spinMix(t);if($('album').open||$('photo').open)return;if(trip)return tripFrame(t);if(auto)ry=-.1+Math.sin(t/1600)*.5;turn.rotation.y=ry;if(!still)clouds.position.x=Math.sin(t/60000)*120;
 {const k=still?1:.12;D+=(goal[0]-D)*k;cy+=(goal[1]-cy)*k}if(Math.abs(off[0]-ov[0])+Math.abs(off[1]-ov[1])>.3){ov=ov.map((v,i)=>v+(off[i]-v)*.16);cam.setViewOffset(innerWidth,innerHeight,ov[0]*(1-mz),ov[1]*(1-mz),innerWidth,innerHeight)}if(mu!=null)pasoMuro(t);aim(D);if(mz){const wd=Math.max(dim[1]*1.16,dim[0]*1.08/cam.aspect,dim[1]*innerHeight/Math.max(200,innerHeight-130))/2/Math.tan(14*Math.PI/180),y=dim[1]/2;cam.position.lerp(vA.set(0,y+2,wd-24),mz);cam.lookAt(0,cy+(y-cy)*mz,-24*mz)}
 pops=pops.filter(p=>{p.t+=.07;p.m.scale.setScalar(p.t<1?1+Math.sin(p.t*Math.PI)*.12:1);return p.t<1});
 bits=bits.filter(m=>{const v=m.userData;v[1]-=.05;m.position.x+=v[0];m.position.y+=v[1];m.position.z+=v[2];if(m.position.y<0){scene.remove(m);m.geometry.dispose();m.material.dispose();return false}return true});
 ren.render(scene,cam)};
requestAnimationFrame(loop);
}
}
