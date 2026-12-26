const palettes='008caa ff9228 ffe376|065589 19bcd4 ffc547|792991 aed72e ff7198|ff86ac 87e3dd ffe0ac|ff6849 128cb5 ffd029|87a88f fcdfaa e49958|103d50 e76532 ffcc73|ff2085 ff972a 104ace|558cc4 ffafa3 ffde87|ffe019 f32a32 2d95df|114884 81c778 ffd240|4786c9 f9efda d85c38|133241 f25823 ffffdd|045c55 edbf60 f97a58|ffcc24 084bae e33325|cf1b45 ffaac9 53bd96|fbfaf1 165a98 173e80|e8e9dc 202c31 94a29b|ab6236 f7cb78 eda751|37322f a4452d d6a655'.split('|').map(x=>x.split(' ').map(a=>'#'+a))
function skin(i,flat=false){
if(craftIds.includes(i)&&!(flat&&i<20))return faceSkin(craftIds.indexOf(i));if(i>=20||fineArt[i])return historic(i)
let c=document.createElement('canvas');c.width=1024;c.height=1024;let g=c.getContext('2d'),[a,b,d]=palettes[i],s=17+i,r=()=> (s=s*16807%2147483647)/2147483647
function oval(x,y,w,h,col,l=0,t=0){g.beginPath();g.ellipse(x,y,w,h,t,0,7);ink(col,l)}
function ink(col,l){g.fillStyle=g.strokeStyle=col;g.lineWidth=l;l?g.stroke():g.fill()}
function path(p,col,l=0){g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));ink(col,l)}
g.globalAlpha=.89;g.fillStyle=a;g.fillRect(0,0,1024,1024);g.globalAlpha=1
for(let k=0;k<2;k++){
g.save();g.translate(0,k*1024);if(k)g.scale(1,-1);let W='#fff5d9',N='#102338'
for(let j=0;j<({8:850,10:3600,12:90}[i]||70);j++){
let x=r()*1024,y=r()*512,z=[a,b,d,W][j%4],n=j%10*110,m=Math.floor(j/10)*88
switch(i){
case 0:case 2:case 4:oval(1024-n,m+j%2*36,95,57,i===2?j%3?a:b:i===0?j%3?b:d:z);oval(1024-n,m+j%2*36,91,54,W,4);break
case 1:case 5:case 13:case 17:if(j<(i===5?3:10)){g.beginPath();g.moveTo(0,370+j*16);g.bezierCurveTo(420,620-j*24,600,-230+j*68,1050,220+j*24);ink(j%2?b:d,i===17?2+j:13)}if(i===1)oval(x,y,8+r()*24,10,W,2);if(i===13)oval(x,y,32,10,b,3,x);break
case 3:for(let q=5;q>0;q--)oval(n,m,11*q,9*q,[b,d,W][(q+j)%3]);break
case 6:case 19:let p=[[n,m],[n+110,m],[n+110,m+88],[n,m+88],[n,m]],v=[n+r()*110,m+r()*88];for(let h=0;h<4;h++){let t=[v,p[h],p[h+1],v];path(t,[a,d,b,W][Math.floor(r()*4)]);path(t,N,i===19?6:2)}break
case 12:g.beginPath();g.moveTo(x,y);g.bezierCurveTo(y,x,1000-x,0,x+100,y+35);ink(z,r()*10+1);break
case 15:case 16:if(j%5===0){for(let h=0;h<8;h++)oval(x+45*Math.cos(h*.785),y+35*Math.sin(h*.785),46,23,b,i===16?6:0,h*.785);oval(x,y,29,26,d)}break
case 18:path([[n-450,m-520],[n+590,m+520]],b,28);path([[n+550,m-520],[n-490,m+520]],d,15)
}}
oval(110,252,216,240,a);oval(110,252,213,237,W,6)
for(let x of i===2?[119,267]:[174]){for(let [w,col] of [[99,W],[84,d],[66,N],[20,'white']])oval(x-(w===20?25:0),195-(w===20?22:0),w,w*.76,col)}
g.beginPath();g.moveTo(75,306);g.quadraticCurveTo(167,395,236,302);ink(i===2?W:N,i===2?38:10)
g.restore()}
return c}
function viewer(el,i,mat,sketch){
let T=THREE,S=new T.Scene,C=new T.PerspectiveCamera(34,1,.05,50),R=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}),D=R.domElement,F=new T.Group()
el.append(D);S.add(F);C.position.z=8
function add(geom,material,name){let o=new T.Mesh(geom,material);o.name=name;F.add(o);return o}
function turn(points,m,name){let o=add(new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(y,x)),96),m,name);o.rotation.z=-Math.PI/2;return o}
let glass=new T.MeshPhysicalMaterial({color:0xc9e8bc,metalness:.18,roughness:.19,transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false,clearcoat:1})
turn([[-2,.85],[-2.08,.88],[-2.1,.98],[-2.05,1.04],[-1.91,1.05],[-1.84,.98],[-1.7,.97],[-1.57,1.02],[.91,1.02],[1,1],[1.06,.93],[1.06,0],[.89,0],[.89,.84],[.83,.9],[-1.55,.9],[-1.8,.85],[-2,.85]],glass,'瓶口')
for(let x of [-2.05,-1.91,-1.66,.96]){let o=add(new T.TorusGeometry(.994,.038,12,96),glass,'瓶口');o.rotation.y=1.571;o.position.x=x}
let tex=new T.CanvasTexture(sketch||skin(i));tex.colorSpace=T.SRGBColorSpace
let body=turn([[-1.58,1.025],[.925,1.025]],new T.MeshPhysicalMaterial({map:tex,side:sketch?T.FrontSide:T.DoubleSide,clearcoat:.45,roughness:.55,transparent:true,opacity:.96}),'彩繪')
let source=new T.PointLight(0xffedce,0,1.32,2)
source.position.set(-.4,.21,.06);F.add(source)
let lampMap,lightPower=0
function illuminate(color,power,mask){
 lampTint=color;powerNow=power;tintCap()
 if(!sketch)return
 source.color.set(color);source.intensity=power*6
 glass.emissive.set(color);glass.emissiveIntensity=power*.17
 if(power>0){
  if(!lampMap){
   const c=document.createElement('canvas');c.width=c.height=1024
   lampMap=new T.CanvasTexture(c);lampMap.wrapT=T.RepeatWrapping
   body.material.emissiveMap=lampMap;body.material.needsUpdate=true
  }
  const g=lampMap.image.getContext('2d',{willReadFrequently:true})
  g.drawImage(sketch,0,0)
  const a=g.getImageData(0,0,1024,1024),d=a.data
  for(let y=0;y<1024;y++){
   const angle=(.75-y/1024)*Math.PI*2
   const dist=(Math.cos(angle)*1.025-.21)**2+(Math.sin(angle)*1.025-.06)**2
   for(let x=0;x<1024;x++){
    const j=4*(y*1024+x),amount=1/(dist+(x/1024*2.505-1.18)**2)
    const transmission=1-mask[j+3]/255
    for(let l=0;l<3;l++)d[j+l]=Math.min(255,d[j+l]*amount*transmission)
   }
  }
  g.putImageData(a,0,0);lampMap.needsUpdate=true
 }
 body.material.emissive.set(color);body.material.emissiveIntensity=power*1.55
 draw()
}
// Rear end fittings. Local XY is the cap face, Z points out along the bottle axis.
let pieces=[],lenses=[],lampTint='#ffffff',powerNow=0
function releaseCap(){
 const materials=new Set()
 for(const o of pieces){F.remove(o);o.geometry.dispose();materials.add(o.material)}
 materials.forEach(m=>{m.map?.dispose();m.dispose()});pieces=[];lenses=[]
}
function tintCap(){
 for(const m of lenses){
  m.emissive.set(lampTint).multiply(m.color)
  m.emissiveIntensity=powerNow*m.userData.transmit
 }
}
function fitting(type){
 releaseCap()
 if(!type){draw();return}
 const pi=Math.PI,TAU=2*pi,cos=Math.cos,sin=Math.sin
 function place(geometry,m,x,u=0,v=0){
  const o=add(geometry,m,'尾蓋');o.rotation.y=pi/2;o.position.set(x,v,-u);pieces.push(o);return o
 }
 function enamel(color,roughness=.32,metalness=.1,opacity=1,transmit=0){
  const m=new T.MeshStandardMaterial({color,roughness,metalness,transparent:opacity<1,opacity,depthWrite:opacity===1,side:T.DoubleSide})
  if(transmit){m.userData.transmit=transmit;lenses.push(m)}
  return m
 }
 function disc(radius,x,depth,m){
  const o=place(new T.CylinderGeometry(radius,radius,depth,96),m,x);o.rotation.set(0,0,-pi/2);return o
 }
 function rim(radius,x,w,m){return place(new T.TorusGeometry(radius,w,10,96),m,x)}
 function ball(x,u,v,r,m){const o=place(new T.SphereGeometry(r,16,10),m,x,u,v);o.scale.z=.52;return o}
 function sheet(shape,m,x,thick=.038,bevel=.008){
  return place(new T.ExtrudeGeometry(shape,{depth:thick,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:12}),m,x)
 }
 function sector(a,b,r,R){
  const s=new T.Shape();s.absarc(0,0,R,a,b,false);s.absarc(0,0,r,b,a,true);s.closePath();return s
 }
 function textile(m,wood){
  const c=document.createElement('canvas');c.width=c.height=512
  const g=c.getContext('2d')
  for(let j=0;j<512;j++){
   g.fillStyle=wood?'hsl(35,67%,'+(55+8*sin(j*8)+6*sin(j*.31))+'%)':'hsl(0,0%,'+(j%4?93:60)+'%)'
   g.fillRect(0,j,512,1)
  }
  if(!wood)for(let j=0;j<512;j+=4){g.fillStyle='#41250a44';g.fillRect(j,0,1,512)}
  if(wood)for(let j=0;j<80;j++){
   g.strokeStyle='#61350138';g.beginPath();g.moveTo(0,j*7);g.bezierCurveTo(180,j*7+12*sin(j),260,j*7-14,512,j*7);g.stroke()
  }
  const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace
  m.map=map;m.bumpMap=map;m.bumpScale=.009;return m
 }
 const pet=type===4,cloth=type===3
 const trim=enamel(['','#ffbd55','#8a481b','#ffe6b6','#42c6ce','#eeb045'][type],cloth?.86:.29,cloth?0:.33,pet?.74:1,pet?.7:0)
 const base=enamel(['','#046e82','#a85c25','#173962','#16aebb','#0e384f'][type],.45,.07,pet?.35:1,pet?.75:0)
 const collar=place(new T.CylinderGeometry(1.035,1.038,.2,96,1,true),base,1.025);collar.rotation.set(0,0,-pi/2)
 rim(1.019,.933,.025,trim);rim(.994,1.112,.048,trim)
 if(type===1){
  disc(1.001,1.09,.057,base)
  const coral=enamel('#ee4f48'),ivory=enamel('#fff2c8'),blue=enamel('#23b8bc')
  rim(.84,1.127,.015,trim)
  for(let j=0;j<12;j++){
   const a=j*TAU/12
   const petal=new T.Shape()
   petal.moveTo(.22,0);petal.bezierCurveTo(.44,-.18,.72,-.18,.79,0);petal.bezierCurveTo(.72,.18,.44,.18,.22,0)
   sheet(petal,[coral,ivory,blue][j%3],1.117).rotateZ(a)
   ball(1.125,.914*cos(a),.914*sin(a),.038,ivory)
  }
 }else if(type===2){
  const wood=textile(enamel('#fff0dc',.73,0),true)
  const disk=new T.Shape();disk.absarc(0,0,.996,0,TAU,false)
  for(let j=0;j<14;j++){
   const a=TAU*j/14,h=new T.Path()
   h.absellipse(.586*cos(a),.586*sin(a),.296,.084,0,TAU,true,a+.13);disk.holes.push(h)
  }
  sheet(disk,wood,1.067,.07,.009);rim(.909,1.14,.012,base);rim(.254,1.14,.014,base)
  for(let j=0;j<28;j++){
   const a=TAU*j/28
   sheet(sector(a+.01,a+.19,.944,.986),j%2?wood:base,1.13,.011,.003)
  }
 }else if(cloth){
  disc(.999,1.084,.042,base)
  const patches=['#e45251','#194c87','#f7c269','#2a967e','#f8edd7'].map(c=>textile(enamel(c,.97,0),false))
  for(let j=0;j<12;j++){
   const a=j*TAU/12
   sheet(sector(a+.013,a+pi/6-.013,.17,.956),patches[j%5],1.105,.03,.009)
   const seam=new T.CatmullRomCurve3(Array.from({length:13},(_,k)=>new T.Vector3(1.144,.887*sin(a+.04+k*.036),-.887*cos(a+.04+k*.036))))
   const o=add(new T.TubeGeometry(seam,12,.011,5),trim,'尾蓋');pieces.push(o)
   for(let n=0;n<4;n++){const r=.31+n*.15;const stitch=place(new T.CapsuleGeometry(.009,.066,3,6),trim,1.145,r*cos(a),r*sin(a));stitch.rotateZ(a-pi/2)}
  }
 }else{
  const colors=pet?['#00babb','#389ee4','#884ce7','#ec5193','#ff9941','#ffe75e']:['#008d96','#46beeb','#145ca3','#28b684','#f66c47','#ffbb35']
  const mats=colors.map(c=>enamel(c,.13,.08,pet?.65:.91,pet?1.55:.9))
  const rings=pet?[.18,.976]:[.18,.43,.72,.966]
  for(let k=1;k<rings.length;k++){
   const n=pet?12:k*8,step=TAU/n
   for(let j=0;j<n;j++){
    const a=step*(j+.5*(k%2)),gap=.014/rings[k]
    const m=mats[pet?Math.floor(j/2):(j+2*k)%6]
    sheet(sector(a+gap,a+step-gap,rings[k-1]+.009,rings[k]-.009),m,1.075,.047,.008)
    if(!pet){
     const r=(rings[k-1]+rings[k])/2
     ball(1.116,r*cos(a+step/2),r*sin(a+step/2),.1,m)
    }else{
     const r=.86
     ball(1.13,r*cos(a+step/2),r*sin(a+step/2),.044,trim)
    }
   }
   rim(rings[k],1.106,.012,trim)
  }
 }
 disc(.208,1.15,.155,base);rim(.184,1.226,.029,trim)
 disc(.144,1.246,.075,trim)
 tintCap();draw()
}

let uv=body.geometry.attributes.uv;for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getY(j),uv.getX(j)+.25);tex.wrapT=T.RepeatWrapping
for(let h of [-1,1]){
let shape=new T.Shape();shape.moveTo(.97,0);shape.bezierCurveTo(1.24,.55*h,2.36,1.53*h,2.48,.73*h);shape.bezierCurveTo(2.62,.11*h,1.64,-.14*h,.97,0)
let bamboo=mat.includes('竹'),plastic=mat.includes('塑'),col=bamboo?'#e1a456':palettes[i][h===1?1:2]
let tail=add(new T.ExtrudeGeometry(shape,{depth:.12,bevelThickness:.04,bevelSize:.04,bevelSegments:4}),new T.MeshStandardMaterial({color:col,roughness:plastic?.18:.8,transparent:plastic,opacity:plastic?.68:1}),'魚尾');tail.position.z=-.06
for(let side of [-1,1])for(let j=1;j<7;j++){let curve=new T.QuadraticBezierCurve3(new T.Vector3(1.12,.05*h,.105*side),new T.Vector3(1.76,h*j*.18,.105*side),new T.Vector3(2.34,h*(.27+j*.085),.105*side));add(new T.TubeGeometry(curve,18,.013,6),new T.MeshStandardMaterial({color:bamboo?'#965c37':j%2?'#fff6d1':palettes[i][0]}),'魚尾')}}
if(!sketch&&craftIds.includes(i))makeCraft(craftIds.indexOf(i),F)
S.add(new T.HemisphereLight(0xffffff,0xb4d4ee,1.85));for(let p of [[-4,6,5],[4,2,-5]]){let l=new T.DirectionalLight(0xfff6e6,2);l.position.set(...p);S.add(l)}
let a=.48,b=-.09,z=1,auto=false,last,start
function draw(){C.aspect=el.clientWidth/el.clientHeight;C.zoom=z*Math.min(1,C.aspect/1.21);C.updateProjectionMatrix();F.rotation.set(b,a,0,'YXZ');R.render(S,C)}
let obs=new ResizeObserver(()=>{R.setPixelRatio(Math.min(devicePixelRatio,1.6));R.setSize(el.clientWidth,el.clientHeight);draw()});obs.observe(el)
function spin(){if(auto){a+=.008;draw();requestAnimationFrame(spin)}}
function control(u){auto=false;if(Array.isArray(u))[a,b,z]=[...u,1];else if(typeof u==='number')z=Math.max(.55,Math.min(2,z*u));else if(u==='轉'){auto=true;spin()}draw()}
D.tabIndex=0;D.ariaLabel='方向鍵旋轉玻璃魚';D.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();a+=({ArrowRight:.2,ArrowLeft:-.2}[e.key]||0);b+=({ArrowUp:.2,ArrowDown:-.2}[e.key]||0);control()}}
D.onpointerdown=e=>{start=last=e;D.setPointerCapture(e.pointerId)}
D.onpointermove=e=>{if(last){a+=(e.clientX-last.clientX)*.012;b+=(e.clientY-last.clientY)*.012;last=e;control()}}
D.onpointercancel=()=>last=null
D.onpointerup=e=>{last=null;if(Math.hypot(start.clientX-e.clientX,start.clientY-e.clientY)<6){let ray=new T.Raycaster();ray.setFromCamera({x:e.offsetX/D.clientWidth*2-1,y:1-e.offsetY/D.clientHeight*2},C);let hit=ray.intersectObjects(F.children)[0];if(hit)el.dispatchEvent(new CustomEvent('part',{detail:hit.object.name}))}}
// Render the live model with a fixed orthographic lens. No UI pixels enter the file.
function printPair(g,sheet){
 const size=R.getSize(new T.Vector2()),ratio=R.getPixelRatio(),cam=new T.OrthographicCamera(-2.75,2.75,1.25,-1.25,.1,40)
 cam.position.z=9
 const h=sheet?1000:1100,w=h*2.2
 if(R.getContext().isContextLost())throw Error('WebGL')
 try{
  R.setPixelRatio(1);R.setSize(w,h,false)
  tex.needsUpdate=true
  for(let j=0;j<2;j++){
   F.rotation.set(0,j?Math.PI-.195:.195,0,'YXZ')
   F.position.x=j?.18:-.18
   R.render(S,cam)
   if(R.getContext().isContextLost()||R.getContext().drawingBufferWidth!==w)throw Error('WebGL')
   g.drawImage(D,Math.round((3508-w)/2),(sheet?236:112)+j*(sheet?1030:1156))
  }
  if(sheet){
   const n=620,near=new T.OrthographicCamera(-1.95,1.95,1.95,-1.95,.1,40);near.position.z=9
   F.position.x=0;F.rotation.set(-.12,-1.02,0,'YXZ');R.setSize(n,n,false);R.render(S,near)
   g.drawImage(D,2770,470)
  }
 }finally{F.position.x=0;R.setPixelRatio(ratio);R.setSize(size.x,size.y,false);draw()}
}
draw();return {fitting,illuminate,control,printPair,draw:()=>{tex.needsUpdate=true;draw()},dispose(){releaseCap();lampMap?.dispose();auto=false;obs.disconnect();F.children.forEach(o=>{o.geometry?.dispose();if(o.material?.map&&o.material.map!==tex)o.material.map.dispose();o.material?.dispose();if(o.isInstancedMesh)o.dispose()});tex.dispose();R.dispose();R.forceContextLoss()}}}
// surface modules in local tangent frames, one instanced draw per geometry and finish
const craftIds=[18,60,61,62,63,64,65,15,...Array.from({length:17},(_,j)=>66+j)]
const dye=['b66b2b e8bb75 f6d89a','aa4c21 d88236 ffd08a','856044 b68552 e8bf8d','113f8c fffff0 f59542','d62b45 f38f1b 82b64a','ffe8bf fffef0 f0cf9b','dc1332 f6a421 1a98bf','b31236 ff7c93 1b946c','10294e 285580 c4ddf1','092d58 e25661 f7c976','028da5 f96543 ffdb52','ae264e 128596 ffb496','df2960 12a296 ffc848','37afcf d39fea 80efda','134aaa d53324 ffce17','9d562f c68f55 e1af78','bc7928 f1b762 f9db9c','623423 a76d42 d69769','adbdce f7f8ff 8794ac','da8330 fff2ad bfc6d6'].map(s=>s.split(' ').map(x=>'#'+x))
for(let j=20;j<83;j++)palettes.push(j<60?['#154754','#d06643','#f5b551']:dye[craftIds.indexOf(j)%20])
function faceSkin(m){
 let c=document.createElement('canvas');c.width=c.height=1024;let g=c.getContext('2d')
 for(let j=0;j<2;j++){
 g.save();if(!j){g.translate(0,1024);g.scale(1,-1)}
 g.fillStyle=dye[m%20][0];g.fillRect(0,0,1024,512)
 for(let k=0;k<120;k++){g.fillStyle=k%2?'#ffffff1a':'#00000013';g.fillRect(0,k*4.3,1024,2)}
 eye(g,146,210);g.restore()}return c}
function eye(g,x,y){
 for(let [r,col] of [[80,'#fff6dc'],[67,'#ed9d24'],[51,'#0b2335'],[15,'white']]){g.beginPath();g.ellipse(x-(r===15?16:0),y-(r===15?14:0),r,.78*r,0,0,7);g.fillStyle=col;g.fill()}
 g.strokeStyle='#102b3a';g.lineWidth=9;g.beginPath();g.moveTo(x-70,y+88);g.quadraticCurveTo(x-12,y+139,x+41,y+84);g.stroke()}
function makeCraft(m,F){
 const T=THREE,groups=new Map(),o=new T.Object3D(),P=Math.PI
 let seed=m+174,rand=()=> (seed=seed*16807%2147483647)/2147483647
 function unit(k,type,x,t,r,w,h,z,rot,col){
  let key=k+type;if(!groups.has(key))groups.set(key,{k,type,items:[]})
  o.position.set(x,r*Math.sin(t),r*Math.cos(t));o.rotation.set(-t,0,rot,'XYZ');o.scale.set(w,h,z);o.updateMatrix()
  groups.get(key).items.push([o.matrix.clone(),new T.Color(col)])}
 function wrap(k,a,b){
 const colors=dye[k],weave=[0,1,12,19].includes(k),cord=k===2||k===3,scale=[6,13,16].includes(k)
 let nx=Math.max(2,Math.round((b-a)*(cord?10:k===11?6:weave?5:3.1))),ny=k===11?32:weave?28:20,dx=(b-a)/nx,dy=2*P/ny
 for(let ix=0;ix<nx;ix++){
 let x=a+(ix+.5)*dx
 if(cord){
 let color=colors[k===3?Math.floor(ix/3)%3:ix%3]
 unit(k,'loop',x,0,0,1,1,1,0,color)
 for(let j=0;j<85;j++)unit(k,'rod',x,j*2*P/85,1.091,.105,.013,.009,.44,colors[(ix+1)%3])
 continue}
 for(let j=0;j<ny;j++){
 let t=(j+((scale||k===14||k===4)?ix%2*.5:0))*dy,c=colors[(ix+j)%3],odd=(ix+j)%2
 const put=(type,w,h,z,col=c,r=1.06,ang=0,X=x,A=t)=>unit(k,type,X,A,r,w,h,z,ang,col)
 if(weave){
 let phi=k===1?.45:0
 put(k===1?'rod':'tile',dx*1.13,dy*.79,.044,colors[odd],odd?1.09:1.045,phi)
 put(k===1?'rod':'tile',dx*.78,dy*1.2,.043,colors[2-odd],odd?1.045:1.09,phi)
 if(k===0||k===19)put('tile',odd?dx:.012,odd?.012:dy,.009,'#fff4c4',1.116)
 }else if(k===5){
 for(let h=0;h<6;h++){let v=h*P/3;put('lace',.125,.092,.05,'#fffae8',1.076,v,x+.105*Math.cos(v),t+.1*Math.sin(v))}
 put('ball',.058,.058,.04,'#fff3cf',1.08)
 }else if(k===4){
 put('ball',dx,dy,.21,c)
 for(let h=0;h<8;h++)put('rod',dx*.78,.024,.018,h%2?c:colors[(j+1)%3],1.154,ix%2?.48:-.48,x,t+(h-4)*.022)
 }else if(scale){
 put('ball',dx*1.26,dy*1.09,.104,k===16?colors[ix%3]:c,1.07+.014*odd)
 for(let h=-1;h<=1;h++)put('rod',dx*.74,.009,.007,k===6?'#ffdba9':'#fff1c7',1.126,h*.13,x,t+h*.039)
 }else if(k===14){
 put('disk',.29,.29,.075,c);put('lace',.245,.245,.086,'#fff6ca',1.106)
 for(let sign of [-1,1])put('disk',.037,.037,.014,'#182b40',1.112,0,x+.046*sign)
 }else if(k===18){
 put('tile',dx*.95,dy,.062,c);put('gem',.26,.25,.16,'#e4f1ff',1.115,P/4)
 }else if(k===17){
 for(let h=0;h<5;h++)put('rod',dx*1.24,.08,.04+rand()*.065,colors[Math.floor(rand()*3)],1.064,rand()*.28-.14,x,t+(h-2)*.06)
 }else{
 let fabric=[7,8,9,11].includes(k),blue=m===20&&k===7
 put(k===10?'soft':'tile',dx*(fabric?.984:.92),dy*(fabric?1.024:.95),k===10?.1:.055,blue?'#17529a':k===7||k===8?colors[0]:c,1.063+rand()*.012)
 if(k===7){for(let h=0;h<6;h++){let v=h*P/3;put('ball',.135,.071,.026,blue?'#fff9db':'#ff9eaf',1.113,v,x+.076*Math.cos(v),t+.069*Math.sin(v))}
 put('disk',.062,.062,.018,'#fec351',1.132)}
 if(k===8&&ix%2===0&&j%4===0){
  put('disk',.052,.052,.025,'#edaf5f',1.128,0,x-.107,t-.076)
  put('tile',.016,dy*.92,.012,'#f1a743',1.107,0,x-.135)
 }
 if(k===9&&odd)put('disk',.052,.052,.015,'#fff5d2',1.125)
 if(k===8||k===9||k===11)for(let h=0;h<4;h++)put('tile',dx*.16,.014,.008,k===8?'#ffbf65':'#fff5cd',1.112,0,x+dx*(h-1.5)/4,t+.118*(20/ny))
 if(k===15)for(let h=0;h<9;h++)put('ball',.012+rand()*.048,.022,.016,'#613215',1.108,rand()*3,x+dx*(rand()-.5)*.8,t+dy*(rand()-.5)*.83)
 }
 }}}
 if(m<20)wrap(m,-.88,.89)
 else {let [a,b]=[[0,7],[2,5],[10,8],[3,3],[4,13]][m-20];wrap(a,-.88,-.04);wrap(b,-.04,.89)}
 for(let {k,type,items} of groups.values()){
 let geom=type==='loop'?new T.TorusGeometry(1.044,.051,8,80).rotateY(P/2):type==='lace'?new T.TorusGeometry(.5,.084,5,20):type==='disk'?new T.CylinderGeometry(.5,.5,1,24).rotateX(P/2):type==='gem'?new T.OctahedronGeometry(.56):type==='soft'?new T.CylinderGeometry(.5,.5,1,8).rotateX(P/2):type==='tile'?new T.BoxGeometry():new T.SphereGeometry(.5,10,7)
 let metal=k>=18,plastic=k===13||k===10||k===14
 let mat=new T.MeshStandardMaterial({roughness:metal?.26:plastic?.19:.88,metalness:metal?.54:.02,transparent:k===13,opacity:k===13?.64:1})
 if(type==='tile'&&[8,9,11].includes(k))mat.map=swatch(k)
 let obj=new T.InstancedMesh(geom,mat,items.length);obj.name='工藝'
 items.forEach(([mx,c],j)=>{obj.setMatrixAt(j,mx);obj.setColorAt(j,c)});F.add(obj)
 }
}
// Paintings for exhibits whose style depends on modelling, light or figures.
// The jar squeezes art sideways by about 2.5, so main subjects are drawn wide.
// Soft edges use canvas shadows because Safari does not support canvas filters.
const fineArt={19:romanMosaic,25:highRenaissance,26:northernRenaissance,27:mannerism,28:baroque,
 6:cubism,7:fauvism,8:impressionism,9:popArt,10:pointillism,11:surrealism,13:artNouveau,14:bauhaus,33:postImpressionism,35:expressionism,36:futurism,37:geometricAbstract,
 21:byzantine,22:romanesque,24:earlyRenaissance,29:rococo,30:neoclassical,31:romanticism,32:realism}
function brush(g){
 const lin=(x,y,X,Y,...c)=>{const z=g.createLinearGradient(x,y,X,Y);c.forEach((k,n)=>z.addColorStop(n/(c.length-1),k));return z}
 const rad=(x,y,r,...c)=>{const z=g.createRadialGradient(x,y,1,x,y,r);c.forEach((k,n)=>z.addColorStop(n/(c.length-1),k));return z}
 const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)}
 const shape=(d,col)=>{g.fillStyle=col;g.fill(new Path2D(d))}
 const line=(d,col,w=3)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(d))}
 const oval=(x,y,a,b,col,t=0)=>{g.beginPath();g.ellipse(x,y,a,b,t,0,7);g.fillStyle=col;g.fill()}
 const blur=(size,col,f)=>{g.save();g.shadowColor=col;g.shadowBlur=size;g.shadowOffsetX=3000*g.getTransform().a;g.translate(-3000,0);f();g.restore()}
 const mist=(d,col,size)=>blur(size,col,()=>{g.fillStyle='#000';g.fill(new Path2D(d))})
 const haze=(d,col,w,size)=>blur(size,col,()=>line(d,'#000',w))
 const at=(x,y,s,f)=>{g.save();g.translate(x,y);g.scale(s,s);f();g.restore()}
 const wide=(ox,x,sx,oy,y,sy,f)=>{g.save();g.translate(x,y);g.scale(sx,sy);g.translate(-ox,-oy);f();g.restore()}
 // One fold is a curved strip shaded dark, light, dark.
 const drape=(x,y,w,h,n,dark,mid,light,sway=18)=>{for(let k=0;k<n;k++){const a=x+k*w/n,b=a+w/n+2,s=sway*Math.sin(k*1.7);shape(`M${a} ${y}C${a+s} ${y+h*.35} ${a-s} ${y+h*.7} ${a+s*.6} ${y+h}H${b+s*.6}C${b-s} ${y+h*.7} ${b+s} ${y+h*.35} ${b} ${y}Z`,lin(a-4,0,b+4,0,dark,mid,light,mid,dark))}}
 const eye=(white,iris,deep,mouth)=>{
  oval(134,209,80,62,deep);oval(134,208,74,56,rad(118,192,92,'#ffffff',white,white));oval(136,210,50,42,rad(122,198,60,iris,deep));oval(137,211,30,27,'#140f0e');oval(121,196,12,9,'#fffdf3')
  haze('M72 300Q126 346 180 296',mouth,8,3)}
 return {lin,rad,rect,shape,line,oval,mist,haze,at,wide,drape,eye}
}
function romanMosaic(g,R){
 const {oval}=brush(g),PI=Math.PI,grout='#4a4038'
 const cream=['#ece0c5','#e3d4b4','#f2e8d2','#d9c9a6'],red=['#a4452d','#b5553a','#8f3824'],ochre=['#c8923f','#d6a655','#b57f30'],dark=['#37322f','#46403b','#2b2725'],blue=['#6d8788','#7f9998','#587274'],olive=['#7d7c4c','#6b6a3e']
 g.fillStyle=grout;g.fillRect(0,0,1024,512);g.save();g.scale(1.8,1)
 const chip=(x,y,w,h,t,set)=>{g.save();g.translate(x,y);g.rotate(t+(R()-.5)*.09);g.fillStyle=set[Math.floor(R()*set.length)];const a=w*(.8+R()*.1),b=h*(.8+R()*.1);g.beginPath();g.moveTo(-a/2,-b/2+R()*1.5);g.lineTo(a/2-R()*1.5,-b/2);g.lineTo(a/2,b/2-R()*1.5);g.lineTo(-a/2+R()*1.5,b/2);g.fill();g.fillStyle='#ffffff22';g.fillRect(-a/2,-b/2,a,2);g.restore()}
 // Follow a sampled curve so every tile turns with the outline.
 const run=(pts,size,pick)=>{let left=size/2,n=0;for(let k=1;k<pts.length;k++){const [x,y]=pts[k-1],[X,Y]=pts[k],d=Math.hypot(X-x,Y-y),t=Math.atan2(Y-y,X-x);while(left<d){chip(x+(X-x)*left/d,y+(Y-y)*left/d,size,size,t,pick(n++,y+(Y-y)*left/d));left+=size}left-=d}}
 const S=15
 for(let y=S/2;y<512;y+=S)for(let x=S/2;x<585;x+=S)chip(x+(Math.floor(y/S)%2)*S/2,y,S,S,0,cream)
 // Border: dark rules around a two-strand cable.
 for(const y0 of [84,428]){
  g.fillStyle=grout;g.fillRect(0,y0-40,1024,80)
  for(const e of [-33,33])for(let x=6;x<580;x+=13)chip(x,y0+e,13,13,0,dark)
  for(let y=y0-20;y<=y0+20;y+=13)for(let x=6;x<580;x+=13)chip(x,y,13,13,0,dark)
  for(let s=0;s<2;s++)for(const off of [-6,6]){const p=[];for(let x=-10;x<585;x+=4)p.push([x,y0+Math.sin(x*PI/64+s*PI)*17+off]);run(p,11,()=>off<0?(s?red:ochre):cream)}
 }
 // A swimming fish, laid in nested contours.
 const body=(cx,cy,L,H,dir,sets)=>{
  const outline=q=>{const p=[];for(let k=0;k<=80;k++){const t=k/80*2*PI;p.push([cx+dir*(Math.cos(t)*L*q),cy+Math.sin(t)*H*q*(1-.25*Math.cos(t))])}return p}
  const tail=q=>[[-L*.86,0],[-L*1.18,-H*.86*q],[-L*1.42,-H*1.02*q],[-L*1.27,0],[-L*1.42,H*1.02*q],[-L*1.18,H*.86*q],[-L*.86,0]].map(([x,y])=>[cx+dir*x,cy+y])
  g.fillStyle=grout;for(const p of [outline(1.09),tail(1.16)]){g.beginPath();p.forEach(v=>g.lineTo(...v));g.fill()}
  run(tail(1),12,()=>dark);run(tail(.62),12,()=>sets[1]);run(tail(.28),11,()=>sets[2])
  const step=12/H;for(let q=1,n=0;q>.05;q-=step,n++)run(outline(q),12,(_,y)=>{const v=(y-cy)/H;return n===0?dark:v<-.38?sets[0]:v<-.02?sets[1]:v<.3?sets[2]:cream})
  const ex=cx+dir*L*.68,ey=cy-H*.12,u=H/92
  oval(ex,ey,25*u,25*u,grout);for(let k=0;k<9;k++)chip(ex+18*u*Math.cos(k*PI/4.5),ey+18*u*Math.sin(k*PI/4.5),11*u,10*u,k*PI/4.5+PI/2,cream);oval(ex,ey,10*u,10*u,'#1f1b19')
  const gill=[];for(let k=0;k<=12;k++){const t=-1+k/6;gill.push([cx+dir*(L*.34+Math.cos(t)*15),cy+Math.sin(t)*H*.72])}g.beginPath();gill.forEach(v=>g.lineTo(...v));g.strokeStyle=grout;g.lineWidth=17;g.stroke();run(gill,12,()=>dark)
 }
 const wave=(y,x0,x1,set,ph)=>{const p=[];for(let x=x0;x<x1;x+=4)p.push([x,y+9*Math.sin(x*.05+ph)]);run(p,13,()=>set)}
 for(const [y,a,b,c,p] of [[152,170,270,blue,0],[158,430,560,blue,2],[362,150,290,blue,1],[354,400,560,olive,0]])wave(y,a,b,c,p)
 body(312,256,128,70,-1,[blue,ochre,red])
 body(536,250,26,20,-1,[red,ochre,blue])
 // Eye: rings of tiles, the same way Roman makers turned rows around a face.
 oval(76,214,66,66,grout)
 for(const [r,set] of [[60,dark],[48,cream],[36,ochre],[24,red]]){const n=Math.round(2*PI*r/12.5);for(let k=0;k<n;k++)chip(76+r*Math.cos(k*2*PI/n),214+r*Math.sin(k*2*PI/n),12,12,k*2*PI/n+PI/2,set)}
 oval(76,214,17,17,'#1f1b19');chip(70,207,9,9,.2,cream)
 const smile=[];for(let k=0;k<=20;k++){const t=.55+k/20*2.05;smile.push([74+42*Math.cos(t),278+48*Math.sin(t)])}run(smile,12,()=>red)
 g.restore()
}
function highRenaissance(g,R){
 const {lin,rad,rect,shape,oval,mist,haze,wide,eye}=brush(g)
 rect(0,0,1024,512,lin(0,0,0,400,'#7f9a9b','#a9b8a6','#d8cb97','#c0a566'))
 const range=(y,h,col,size,n)=>{let d=`M-60 520L-60 ${y}`;for(let k=0;k<=n;k++){const x=-60+k*1150/n;d+=`L${x} ${y-h*(.25+.75*R())*(k%2?1:.45)}`}mist(d+'L1100 520Z',col,size)}
 // Aerial perspective: farther ranges are paler, bluer and softer.
 range(190,120,'#a3b8b6cc',26,13);range(228,104,'#86a19fdd',18,15);range(268,86,'#698682',12,17);range(322,66,'#5f6f53',9,13)
 mist('M322 306C356 316 340 328 296 336C250 346 262 366 350 396L238 412C176 376 184 346 262 332C304 324 324 318 322 306Z','#c3cdb4',6)
 mist('M948 262C924 272 944 284 984 292C1016 300 1000 322 936 336L1000 350C1070 326 1064 298 1010 286C972 278 952 272 948 262Z','#cdbf92',6)
 mist('M-60 520V404C200 372 420 416 560 398S900 372 1100 410V520Z','#4d4326',10)
 // Half-length sitter, built with gradients only: no outline anywhere.
 wide(600,590,1.5,512,512,.84,()=>{
 mist('M596 52C520 50 498 128 500 210C500 270 480 300 470 340H730C716 296 700 270 698 208C700 124 676 52 596 52Z','#2b1d14',7)
 mist('M428 520C424 410 470 330 548 306H650C730 330 780 410 778 520Z','#2a2c1e',8)
 shape('M560 250C560 296 540 310 520 322C560 352 640 352 680 322C658 310 640 296 640 250Z',lin(540,0,690,0,'#d8ab74','#c08d58','#7c5230'))
 oval(599,172,63,86,rad(576,142,122,'#f6dcae','#e4b980','#b67f4d','#6d452a'))
 mist('M534 178C530 100 556 74 600 72C646 74 668 104 664 178C660 128 640 100 600 98C560 100 540 128 534 178Z','#2b1d14',5)
 for(const x of [573,625]){oval(x,164,15,7,'#f0ddba');oval(x+1,164,7,7,'#3b2616');haze(`M${x-17} 159Q${x} 148 ${x+17} 160`,'#8a5a36aa',3,6);haze(`M${x-14} 173Q${x} 180 ${x+14} 173`,'#a8764a',3,5)}
 haze('M606 158C610 184 618 196 606 202Q598 206 591 201','#96623c',4,5)
 haze('M578 225Q600 234 623 222','#8d4a33',5,4);haze('M572 224Q568 220 567 216M628 221Q633 217 634 212','#8d5a3b',3,5)
 mist('M514 322C560 356 640 356 686 322C690 342 676 366 600 368C526 366 510 344 514 322Z','#6b5a2e',5)
 for(let k=0;k<9;k++)haze(`M${520+k*20} ${366+4*Math.sin(k)}C${512+k*20} 420 ${500+k*24} 460 ${488+k*27} 512`,k%2?'#4d4d30aa':'#15160faa',7,7)
 mist('M440 512C446 452 480 424 548 436L560 512Z','#7a5a22',9);mist('M766 512C760 452 726 424 660 440L648 512Z','#4b3817',9)
 shape('M520 474C552 446 606 446 660 462C690 472 682 492 654 492C606 494 556 506 526 500Z',lin(520,440,690,510,'#ecc58d','#cf9a60','#8a5a35'))
 for(const y of [466,476,486])haze(`M612 ${y-6}Q654 ${y-4} 676 ${y+2}`,'#8a5a35',2,3)
 })
 // The lit sphere the text asks pupils to try.
 wide(884,930,1.35,372,372,.8,()=>{
 mist('M812 428C840 418 940 418 970 434C940 452 850 452 812 428Z','#1d170c',14)
 oval(884,372,56,60,rad(864,348,98,'#fff0cd','#dcb27a','#8c5c38','#3a2519'))})
 eye('#efe2c2','#8a6a3a','#33231a','#4b2f22')
}
function northernRenaissance(g,R){
 const {lin,rad,rect,shape,line,oval,mist,haze,wide,drape,eye}=brush(g),TAU=Math.PI*2
 rect(0,0,1024,512,lin(230,0,1024,0,'#6d5a3a','#4c3b26','#2b2018'))
 mist('M250 40L620 200L620 420L250 470Z','#d9c08a55',50)
 // Panelled wall with grain.
 for(let k=0;k<9;k++){const x=k*118-20;rect(x,372,114,150,lin(0,372,0,512,'#6b4525','#3c2413'));for(let j=0;j<9;j++)line(`M${x+6+j*12} 376C${x+j*12+R()*14} 420 ${x+j*12-R()*8} 460 ${x+6+j*12} 512`,j%2?'#8b5d3355':'#24130a66',2)}
 rect(0,364,1024,11,lin(0,364,0,375,'#a87642','#4a2c16'))
 // Window: leaded roundels, daylight and fruit on the sill.
 rect(252,34,168,318,'#35210f');rect(264,46,144,132,lin(264,46,408,178,'#f4f6e4','#bcd2cf','#88a9ae'));rect(264,190,144,150,lin(264,190,408,340,'#eef3de','#bfd6cf','#7f9d98'))
 for(let y=66;y<340;y+=37)for(let x=299;x<404;x+=75)if(y<172||y>200){oval(x,y,31,17,rad(x-10,y-6,36,'#ffffffcc','#b9d3cfaa','#6f8f90aa'));g.strokeStyle='#4b4a3d';g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,31,17,0,0,7);g.stroke()}
 rect(331,46,10,294,'#35210f');rect(240,340,192,18,lin(0,340,0,358,'#b98851','#54341b'))
 for(const [x,c] of [[286,'#d9772a'],[318,'#d9772a'],[384,'#c9a02c']])oval(x,328,17,16,rad(x-6,321,24,'#ffe0a0',c,'#6e3310'))
 // Red bed hangings and a green gown, both in heavy folds.
 drape(900,0,130,512,5,'#4b0d0d','#9c1f1a','#d8483a',16);drape(900,0,130,64,6,'#4b0d0d','#a5251d','#e0604c',8);line('M900 66H1024','#e3b45a',4)
 drape(800,392,130,130,5,'#0f2b1c','#2b6540','#6aa874',12)
 // Convex mirror. Everything in it bends around the centre.
 const x=600,y=206
 wide(x,664,1.4,y,226,.86,()=>{
 for(let k=0;k<10;k++){const t=k*TAU/10-.314;oval(x+136*Math.cos(t),y+136*Math.sin(t),34,34,rad(x+136*Math.cos(t)-9,y+136*Math.sin(t)-9,42,'#d99a55','#7a4320','#32180b'))}
 oval(x,y,138,138,rad(x-50,y-50,200,'#c98c4c','#6d3b1c','#2a140a'))
 for(let k=0;k<10;k++){const t=k*TAU/10-.314,a=x+130*Math.cos(t),b=y+130*Math.sin(t);oval(a,b,20,20,'#e2b65b');oval(a,b,16,16,rad(a-5,b-5,20,'#7fa3b5','#27445a','#0f1c28'));oval(a,b-5,4,5,'#ecd0a2');line(`M${a} ${b}V${b+9}`,k%2?'#d24a38':'#e9dfc4',6)}
 oval(x,y,104,104,'#e8bf68');oval(x,y,98,98,'#1c120b')
 g.save();g.beginPath();g.arc(x,y,95,0,7);g.clip()
 rect(x-95,y-95,190,190,rad(x-20,y-10,120,'#a08a5e','#5a472d','#1e150d'))
 shape(`M${x-95} ${y+38}Q${x} ${y+4} ${x+95} ${y+38}V${y+95}H${x-95}Z`,lin(0,y+10,0,y+95,'#8a5c33','#3a2110'))
 for(let k=-4;k<5;k++)line(`M${x+k*9} ${y+19}Q${x+k*20} ${y+50} ${x+k*30} ${y+95}`,'#2b170b88',2)
 for(let k=-1;k<3;k++)line(`M${x-95} ${y-66+k*26}Q${x} ${y-88+k*20} ${x+95} ${y-66+k*26}`,'#2b1c10aa',4)
 shape(`M${x-84} ${y-48}Q${x-52} ${y-66} ${x-40} ${y-60}Q${x-46} ${y-10} ${x-42} ${y+22}Q${x-62} ${y+30} ${x-80} ${y+34}Q${x-92} ${y-6} ${x-84} ${y-48}Z`,lin(x-90,y,x-40,y,'#ffffff','#cfe2dd'))
 line(`M${x-66} ${y-57}Q${x-72} ${y-10} ${x-64} ${y+30}M${x-88} ${y-8}Q${x-62} ${y-18} ${x-44} ${y-16}`,'#4b3a22',4)
 shape(`M${x+58} ${y-74}Q${x+92} ${y-30} ${x+84} ${y+50}Q${x+66} ${y+42} ${x+54} ${y+36}Q${x+66} ${y-20} ${x+58} ${y-74}Z`,lin(x+54,y,x+90,y,'#c8352a','#5e1210'))
 for(const [a,c,h] of [[-14,'#2b2530','#15110f'],[20,'#2f7044','#f1ead6']]){shape(`M${x+a-13} ${y+52}Q${x+a-11} ${y-2} ${x+a} ${y-6}Q${x+a+11} ${y-2} ${x+a+15} ${y+52}Z`,c);oval(x+a,y-14,7,9,'#e9c197');oval(x+a,y-21,a<0?14:10,6,h)}
 oval(x-34,y-46,40,20,'#ffffff30',-.7);g.restore();oval(x-50,y-62,13,7,'#ffffffcc',-.7)
 })
 eye('#efe6d0','#5f7f86','#1f1712','#d9b27c')
}
function mannerism(g,R){
 const {lin,rad,rect,shape,line,oval,mist,haze,wide,drape,eye}=brush(g)
 rect(0,0,1024,512,lin(0,0,0,512,'#3f5f6d','#7f9a98','#c4bfa4'))
 mist('M700 470C800 430 930 440 1060 456V520H700Z','#6f7357',10)
 // Columns that shrink too quickly, an uneasy space.
 for(const [x,w,t] of [[838,64,0],[930,38,118],[990,24,190]]){rect(x,t,w,470-t,lin(x,0,x+w,0,'#f4ead2','#cfc4a8','#77725f'));rect(x-6,462,w+12,14,'#b7ab8d')}
 drape(236,0,150,512,5,'#4f2233','#8f3f55','#cf8190',26)
 // Serpentine figure: small head, very long neck, sloping shoulders.
 wide(630,640,1.3,512,512,.82,()=>{
 shape('M560 512C470 450 470 360 520 306C548 276 578 270 604 268C650 268 690 282 716 318C764 384 760 448 820 512Z',lin(480,300,800,500,'#f6d3cf','#de9fa4','#8e5667'))
 shape('M588 128C594 180 590 224 566 262C580 292 640 296 664 268C636 236 630 180 636 128Z',lin(576,0,664,0,'#fbe6cd','#efcaa6','#b98768'))
 oval(616,92,39,54,rad(602,74,76,'#fff0db','#f1cda9','#b98464'),.2)
 shape('M580 92C574 44 604 22 636 30C672 40 672 84 658 120C660 84 646 62 622 60C602 62 588 74 580 92Z',lin(580,30,670,120,'#c98d45','#8a5426','#4d2c15'))
 oval(652,48,24,19,rad(646,42,30,'#d79c52','#7a4820'),.5);for(let k=0;k<6;k++)oval(588+k*13,52-9*Math.sin(k*.62),4.5,4.5,'#fbf4e2')
 line('M592 92Q600 98 609 94M622 98Q631 104 641 100','#6b4330',2.6);line('M588 82Q599 76 610 81M624 85Q635 81 645 88','#9a6a48',2)
 line('M613 94Q609 108 607 114Q611 118 616 116','#b07b59',2.4);line('M604 127Q613 132 623 128','#b8504e',3.6)
 oval(655,112,5,12,rad(653,108,14,'#ffffff','#e3dccb','#9d968a'))
 // Cool blue mantle twisting like a ribbon around the body.
 shape('M716 318C800 340 810 420 742 452C660 490 560 446 470 512H1000C900 470 880 330 716 318Z',lin(560,330,930,500,'#bfe0e4','#5f9db0','#254e68'))
 shape('M520 306C440 330 420 410 452 470C470 500 470 506 440 512H560C500 456 486 372 520 306Z',lin(430,0,560,0,'#264f69','#7fb8c6','#2d5a72'))
 for(const [d,c,w] of [['M734 336C800 372 796 420 736 440','#e9fbfb99',7],['M770 352C846 400 840 450 770 474','#1b405999',9],['M820 380C878 430 890 470 930 506','#d6f1f388',7],['M500 330C452 380 456 440 484 486','#d6f1f388',6],['M640 470C720 472 800 470 860 506','#1b405988',8]])haze(d,c,w,5)
 for(const [d,c] of [['M560 300C548 350 566 400 548 446','#a86476'],['M640 306C660 350 640 392 668 432','#a86476'],['M600 310C606 340 598 366 604 392','#fff0ea']])haze(d,c+'aa',6,6)
 line('M552 288C584 314 646 318 690 296','#e9c777',5)
 // Impossibly long fingers.
 shape('M700 402C668 372 640 362 612 362L604 374C626 380 640 392 652 412C668 430 700 428 700 402Z',lin(604,360,700,420,'#fdebd4','#efc7a2','#b98364'))
 for(const [y,X,Y] of [[364,540,338],[369,530,354],[375,534,371],[381,548,388]])line(`M622 ${y}Q578 ${y-8} ${X} ${Y}`,'#f3d0ae',8.5)
 for(const [y,X,Y] of [[368,540,345],[374,532,361],[380,540,379]])line(`M618 ${y}Q578 ${y-4} ${X} ${Y}`,'#b98364',1.6)
 })
 eye('#f5ecdd','#7fa7ad','#3a2735','#5b2b3b')
}
function baroque(g,R){
 const {lin,rad,rect,shape,line,oval,mist,haze,at,wide,eye}=brush(g)
 rect(0,0,1024,512,rad(610,250,560,'#6a4320','#3a2313','#1a100a','#0d0806'))
 // Dim archway behind the company.
 mist('M430 420V190C440 70 780 70 790 190V420Z','#1c110a',12);haze('M430 420V190C440 70 780 70 790 190V420','#6b4a28',9,5)
 mist('M250 0H430L800 512H560Z','#ffcf7a66',38);mist('M300 0H380L720 512H600Z','#ffe3a455',22)
 rect(0,432,1024,90,lin(0,432,0,512,'#4a2f18','#170d07'))
 g.save();g.translate(650,38);g.scale(1.5,.92);g.translate(-636,0)
 const pike=(x,y,X,Y)=>{line(`M${x} ${y}L${X} ${Y}`,'#2a190d',8);line(`M${x-1} ${y}L${X-1} ${Y}`,'#a9743d',2.6);const t=Math.atan2(Y-y,X-x);g.save();g.translate(X,Y);g.rotate(t);shape('M-4 -7L30 0L-4 7Z','#d9d0b4');g.restore()}
 for(const p of [[430,400,424,96],[492,400,510,74],[770,410,790,80],[826,410,862,104]])pike(...p)
 // A militia officer. Light always falls from upper left.
 const man=(x,y,s,o)=>at(x,y,s,()=>{
  oval(18,2,66,11,'#00000088')
  for(const [a,b] of [[-20,-26],[16,24]]){shape(`M${a-14} -112L${b-11} -10H${b+12}L${a+15} -112Z`,lin(a-14,0,a+16,0,o.leg[0],o.leg[1]));shape(`M${b-14} -46L${b-13} 0H${b+22}Q${b+20} -12 ${b+12} -14L${b+14} -46Z`,lin(b-14,0,b+20,0,o.boot||'#6a4527','#1a0f08'))}
  shape('M-40 -150Q-48 -92 -22 -88Q0 -92 2 -112Q8 -90 28 -90Q46 -96 38 -150Z',lin(-44,0,44,0,...o.coat))
  shape('M-34 -226Q-46 -178 -42 -128Q0 -116 42 -128Q46 -178 36 -226Q0 -240 -34 -226Z',lin(-44,0,46,0,...o.coat))
  shape('M34 -222Q64 -206 66 -168Q56 -142 34 -136L28 -152Q44 -164 42 -176Q36 -190 26 -200Z',lin(26,0,66,0,o.coat[1],o.coat[2]))
  shape(o.reach?'M-30 -222Q-60 -212 -76 -186L-104 -168L-98 -154L-64 -166Q-42 -178 -26 -194Z':'M-32 -222Q-62 -204 -62 -166Q-54 -142 -34 -136L-28 -150Q-42 -164 -40 -178Q-34 -192 -24 -200Z',lin(-100,0,-24,0,o.coat[0],o.coat[1]))
  if(o.reach)oval(-107,-160,10,8,rad(-110,-164,14,'#ffe2b4','#c98a56'))
  if(o.sash)shape('M-36 -214Q0 -170 40 -140L42 -122Q-8 -156 -42 -196Z',lin(-40,0,42,0,'#e8513a','#8d1a14'))
  if(o.sword)line('M34 -138L84 -40','#c9b98d',4)
  line('M-30 -196V-140M-14 -200V-134','#ffffff18',3)
  // Wide lace collar, then face, beard and broad hat.
  shape('M-34 -226Q-38 -208 -26 -204Q0 -196 28 -204Q40 -210 34 -228Q0 -244 -34 -226Z',lin(-36,0,36,0,'#fffaf0',o.dim?'#a8987b':'#e6d9bd','#8d7d63'))
  oval(0,-252,20,26,rad(-8,-260,38,'#ffe3b8',o.dim?'#b9814f':'#e2ab76','#6b3d20'))
  shape('M-20 -258Q-26 -232 -18 -226Q-16 -240 -14 -252ZM20 -258Q26 -232 19 -226Q16 -240 15 -252Z',o.hair||'#3a2113')
  shape('M-9 -240Q0 -245 9 -240Q6 -224 0 -222Q-6 -224 -9 -240Z',o.hair||'#3a2113');line('M-4 -235H4','#a5503c',2)
  oval(-7,-254,2.4,2.4,'#1c0f08');oval(7,-254,2.4,2.4,'#1c0f08');line('M0 -252L-2 -244','#a86a40',1.8)
  oval(0,-270,42,10,o.hat||'#14100e',-.1);shape('M-20 -272Q-20 -302 0 -303Q22 -302 21 -274Z',lin(-20,0,21,0,o.hatLight||'#3b2c22',o.hat||'#14100e'));line('M-20 -276Q0 -269 21 -278',o.band||'#7d5a2c',4)
  if(o.feather)shape('M10 -290Q40 -330 62 -296Q48 -304 40 -290Q28 -276 12 -280Z',lin(10,0,62,0,'#fffbe9','#d9c48e'))
 })
 const brown=['#5a3a22','#2e1c10','#120a06'],green=['#4b4a2a','#272716','#0e0e08'],rust=['#7b3520','#431b10','#190a06']
 for(const [x,y,s,c] of [[412,404,.9,brown],[478,394,.94,rust],[638,384,.94,green],[788,394,.96,rust],[852,404,.92,green]])man(x,y,s,{coat:c,leg:[c[1],c[2]],dim:1})
 // The back row sinks into shadow, the two leaders step into the light.
 g.restore();rect(0,0,1024,512,lin(230,0,1024,0,'#0d080699','#0d080655','#0d080600','#0d080655','#0d0806aa'))
 mist('M500 456C560 436 760 436 810 462C760 480 560 480 500 456Z','#e9b45f66',16)
 wide(636,650,1.5,0,38,.92,()=>{
 man(566,470,1.2,{coat:['#4a4038','#1d1815','#0b0908'],leg:['#3c332c','#120e0c'],sash:1,reach:1,hat:'#0d0a09',band:'#8a6a34'})
 man(706,474,1.18,{coat:['#fff0b4','#e8bd5c','#9a6a24'],leg:['#f3d98c','#a87a31'],boot:'#c99b57',sword:1,feather:1,hat:'#b98c3c',hatLight:'#f6dfa0',hair:'#7a4a22',band:'#fff3cc'})})
 mist('M250 0H400L690 512H540Z','#ffdf9a2e',30)
 eye('#f3dfb2','#c98a2e','#2a170c','#c98a3e')
}
// Modern styles. Original compositions drawn on a 512 by 512 board that is
// stretched to twice its width, so they look right once wrapped on the jar.
function board(g,f){g.save();g.scale(2,1);f();g.restore()}
// Paint a small colour study first, then read it back to choose brush colours.
function study(draw){
 const c=document.createElement('canvas');c.width=c.height=512
 const h=c.getContext('2d',{willReadFrequently:true});draw(h,brush(h))
 const d=h.getImageData(0,0,512,512).data
 return (x,y)=>{const k=4*(Math.max(0,Math.min(511,y|0))*512+Math.max(0,Math.min(511,x|0)));return [d[k],d[k+1],d[k+2]]}
}
const tone=(c,R,n,shift=[0,0,0])=>'rgb('+c.map((v,k)=>Math.max(0,Math.min(255,Math.round(v+shift[k]+(R()-.5)*n))))+')'
function dab(g,x,y,len,w,t,col){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x-Math.cos(t)*len/2,y-Math.sin(t)*len/2);g.lineTo(x+Math.cos(t)*len/2,y+Math.sin(t)*len/2);g.stroke()}
function impressionism(g,R){
 const sun=[236,176],stack=(h,b,x,y,s)=>{
  h.save();h.translate(x,y);h.scale(s,s)
  b.shape('M-58 0Q30 26 150 20Q90 -4 60 -8Z','#7c86b8')
  b.shape('M-62 0L-52 -62Q0 -78 52 -62L62 0Q0 16 -62 0Z',b.lin(-62,0,62,0,'#f7c46c','#d98a4a','#8a5f86','#5b5590'))
  b.shape('M-70 -56Q-30 -140 0 -152Q34 -138 70 -56Q0 -34 -70 -56Z',b.lin(-70,0,70,0,'#ffdf94','#e59b55','#96678a','#5f5a98'));h.restore()}
 const at=study((h,b)=>{
  b.rect(0,0,512,512,b.lin(0,0,0,250,'#8fb0d8','#c3c6df','#f6cfae','#f9b98a'))
  b.oval(...sun,150,90,b.rad(...sun,150,'#ffd78e','#fbc59a99','#fbc59a00'));b.oval(...sun,19,21,'#f4622c')
  b.shape('M0 236Q60 208 120 226T250 222T390 214T512 226V262H0Z','#7f8fbe');b.shape('M0 250Q160 236 512 246V350H0Z',b.lin(0,246,0,350,'#e9d3d9','#f8e3cd','#c9cfe6'))
  stack(h,b,390,318,.98);stack(h,b,176,276,.4)
  b.rect(0,346,512,170,b.lin(0,346,0,512,'#a9c1de','#6f9bcb','#4a78b2'))
  b.shape('M330 346H452L430 408Q388 420 350 404Z','#8478a6')
  b.shape('M218 346H256L272 512H200Z',b.lin(0,346,0,512,'#ffb066','#f58a4c','#e8794a88'))
 })
 board(g,()=>{
  g.lineCap='round';g.fillStyle='#a9b6d3';g.fillRect(0,0,512,512)
  for(let n=0;n<7600;n++){
   const x=R()*520-4,y=R()*512,c=at(x,y),water=y>346,onStack=Math.abs(x-390)<66&&y>172&&y<326
   const t=onStack?(y<264?(x<390?-1:1)*1.05:1.45)+(R()-.5)*.5:water?(R()-.5)*.16:(R()-.5)*.9-.25
   dab(g,x,y,water?9+R()*12:6+R()*9,2.6+R()*2.6,t,tone(c,R,42,R()<.16?[26,6,-30]:R()<.18?[-24,-6,30]:[0,0,0]))}
  // Broken sunlight on the water.
  for(let n=0;n<95;n++){const y=352+R()*156;dab(g,236+(R()-.5)*(26+(y-346)*.5),y,8+R()*13,3.6,(R()-.5)*.12,R()<.5?'#ff8a3d':'#ffd08a')}
  for(let n=0;n<26;n++)dab(g,sun[0]+(R()-.5)*24,sun[1]+(R()-.5)*26,9,5,R()*3,n%3?'#f7571f':'#ff9550')
  dabEye(g,R,'#fdf3df','#4a78b2','#2c3560',['#ffb066','#a9b6d3'])
 })
}
// An eye built from short strokes, shared by the painterly styles.
function dabEye(g,R,white,iris,dark,ring){
 const at=(r,q,n,w,col)=>{for(let k=0;k<n;k++){const t=k/n*6.283,x=67+r*Math.cos(t),y=209+q*Math.sin(t);dab(g,x,y,10,w,Math.atan2(q*Math.cos(t),-r*Math.sin(t))+(R()-.5)*.3,Array.isArray(col)?col[k%col.length]:col)}}
 g.fillStyle=white;g.beginPath();g.ellipse(67,209,39,54,0,0,7);g.fill()
 at(43,59,46,6,dark);at(35,49,34,5,ring);at(27,39,26,7,white);at(20,29,24,8,iris);at(14,20,16,8,iris)
 g.fillStyle=dark;g.beginPath();g.ellipse(67,209,14,20,0,0,7);g.fill();dab(g,60,199,5,8,.3,'#fffdf0')
 for(let k=0;k<13;k++){const t=.5+k/12*2.14;dab(g,67+30*Math.cos(t),286+30*Math.sin(t),8,5,t+1.57,dark)}
}
function pointillism(g,R){
 const at=study((h,b)=>{
  b.rect(0,0,512,512,b.lin(0,0,0,170,'#a9cfe6','#dbe6d4'))
  b.shape('M0 150H512V260H0Z',b.lin(0,150,0,260,'#7fb2d8','#a5cbe0'))
  b.shape('M0 148Q120 128 230 146T512 138V164H0Z','#7d9d74')
  for(const [x,y,s] of [[178,226,1],[262,196,.62],[452,206,.7]]){b.shape(`M${x} ${y-62*s}Q${x+36*s} ${y-26*s} ${x+30*s} ${y-6*s}H${x}Z`,'#fff7e2');b.shape(`M${x-26*s} ${y-4*s}H${x+34*s}L${x+24*s} ${y+7*s}H${x-18*s}Z`,'#a5563d')}
  b.shape('M0 330Q90 262 200 256T512 236V512H0Z',b.lin(0,240,0,512,'#c4cf62','#a6bf4e','#7da544'))
  b.shape('M0 430Q200 396 512 412V512H0Z','#3f7a4a');b.shape('M250 330Q380 300 512 320V346Q380 340 250 348Z','#5c9450')
  b.shape('M470 0H512V330H492Q486 160 470 0Z','#5b4a63');b.shape('M330 0H512V96Q470 126 440 92Q400 122 378 82Q340 84 330 0Z',b.lin(0,0,0,120,'#2f6b46','#5a9a4c'))
  // Promenaders in profile: bustle, parasol and top hat.
  h.save();h.translate(318,424);h.scale(1.16,1.16)
  b.shape('M-20 0Q-34 -70 -10 -104Q-14 -140 4 -150Q22 -148 20 -118Q20 -106 26 -98Q62 -96 60 -56Q54 -20 62 0Z',b.lin(-30,0,60,0,'#7a5aa8','#4c3a80','#2f2858'))
  b.oval(4,-163,11,13,'#efbd95');b.shape('M-10 -168Q-6 -190 14 -184L22 -166Q6 -174 -10 -168Z','#2f2858');b.shape('M6 -182L20 -200L18 -180Z','#d9534a')
  b.line('M-6 -128L-30 -112L-34 -190','#8b5a3a',4);b.shape('M-88 -184Q-78 -236 -32 -238Q14 -232 20 -186Q-34 -204 -88 -184Z',b.lin(-88,0,20,0,'#ffb35c','#e8643c','#a93a3f'))
  h.restore();h.save();h.translate(420,416);h.scale(1.1,1.1)
  b.shape('M-18 0L-20 -96Q-20 -142 2 -146Q24 -140 24 -96L22 0H6L2 -60L-4 0Z',b.lin(-20,0,24,0,'#5a628c','#2b2f52'));b.oval(1,-160,11,13,'#e9b48c');b.rect(-12,-198,26,28,'#25264a');b.rect(-20,-173,42,6,'#25264a');b.line('M-20 -110L-32 -70L-38 0','#a5703d',4);h.restore()
  b.shape('M206 424Q208 398 232 398L262 396L272 380L286 392L274 404L270 426H262L258 412H226L222 426H214Z','#8a4a33')
  b.shape('M168 372Q164 330 182 326Q202 330 200 372Z','#f3efe4');b.oval(183,315,9,11,'#efbd95');b.oval(183,307,12,5,'#e8a33c')
 })
 board(g,()=>{
  g.fillStyle='#e6dcbc';g.fillRect(0,0,512,512)
  const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},step=4.9
  // A ground of soft local colour, then small pure dots on top.
  for(let y=0,n=0;y<516;y+=4.2,n++)for(let x=n%2*2.4;x<516;x+=4.8)dot(x+(R()-.5)*1.6,y+(R()-.5)*1.6,2.7,tone(at(x,y),R,10,[12,11,8]))
  for(let y=1,n=0;y<514;y+=step,n++)for(let x=(n%2)*step/2;x<514;x+=step){
   const X=x+(R()-.5)*2,Y=y+(R()-.5)*2,edge=Y<16||Y>496
   if(edge){dot(X,Y,2.3,['#27408f','#c8553a','#3c5bb0'][Math.floor(R()*3)]);continue}
   const c=at(X,Y),k=R(),lum=(c[0]+c[1]+c[2])/3,s=lum>120?1:.8
   // Divide each colour into itself, a warm light and a cool partner.
   dot(X,Y,1.6+R()*.45,tone(c,R,26,k<.2?[62*s,26*s,-46*s]:k<.4?[-50*s,-8*s,62*s]:k<.5?[-30*s,34*s,-20*s]:[0,0,0]))}
  const ring=(r,q,cols,s)=>{const n=Math.round(6.283*(r+q)/2/4.6);for(let k=0;k<n;k++)dot(67+r*Math.cos(k*6.283/n),209+q*Math.sin(k*6.283/n),s,cols[k%cols.length])}
  g.fillStyle='#fff6dc';g.beginPath();g.ellipse(67,209,42,56,0,0,7);g.fill()
  for(const [r,cols] of [[42,['#27408f','#3c5bb0','#c8553a']],[36,['#e8a33c','#f6d06a']],[30,['#fff6dc','#f3dfae','#cfe0ea']],[24,['#2f8f7a','#4fb08a','#2a5fa8']],[18,['#2a5fa8','#2f8f7a','#7a5aa8']],[12,['#1d2350','#27306e']],[6,['#1d2350']]])for(const e of [0,-3])ring(r+e,(r+e)*1.36,cols,2.4)
  g.fillStyle='#161b40';g.beginPath();g.ellipse(67,209,10,14,0,0,7);g.fill();dot(61,201,4,'#fffdf0')
  for(let k=0;k<19;k++){const t=.45+k/18*2.24;for(const e of [0,4])dot(67+(30+e)*Math.cos(t),288+(28+e)*Math.sin(t),2.3,['#c8553a','#27408f'][(k+e/4)%2])}
 })
}
function postImpressionism(g,R){
 const swirl=[[262,176,74,1],[352,150,58,-1],[196,128,34,1]],stars=[[214,72,12],[300,72,14],[372,64,10],[424,200,13],[330,238,9]],moon=[462,104]
 const hill=x=>318-26*Math.sin(x*.012+.6)-14*Math.sin(x*.03)
 const at=study((h,b)=>{
  b.rect(0,0,512,512,b.lin(0,0,0,320,'#173a86','#2f66b0','#5f97c4'))
  for(const [x,y,r] of swirl){b.oval(x,y,r*1.05,r*.9,b.rad(x,y,r*1.05,'#dfeec8','#7fb4d6','#2a5fae00'))}
  for(const [x,y,r] of [...stars,[...moon,26]]){b.oval(x,y,r*2.7,r*2.7,b.rad(x,y,r*2.7,'#fff2a8','#f3cf4e','#a9cfa8aa','#4f8cc400'))}
  let d='M0 520V330';for(let x=0;x<=512;x+=16)d+=`L${x} ${hill(x)}`;b.shape(d+'V520Z',b.lin(0,280,0,420,'#2c5a9c','#1f4a78','#1e4a48'))
  b.shape('M0 400Q200 366 512 388V512H0Z',b.lin(0,380,0,512,'#2a5a4a','#16352f'))
 })
 const angle=(x,y)=>{
  let u=1,v=.42*Math.cos(x*.018+y*.012)
  for(const [X,Y,r,s] of swirl){const dx=x-X,dy=y-Y,q=Math.exp(-(dx*dx+dy*dy)/(r*r*1.1))*4.6,m=Math.hypot(dx,dy)||1;u+=q*(-dy*s/m-.22*dx/m);v+=q*(dx*s/m-.22*dy/m)}
  for(const [X,Y,r] of [...stars,[...moon,26]]){const dx=x-X,dy=y-Y,q=Math.exp(-(dx*dx+dy*dy)/(r*r*6))*8,m=Math.hypot(dx,dy)||1;u+=q*-dy/m;v+=q*dx/m}
  return Math.atan2(v,u)}
 board(g,()=>{
  g.fillStyle='#1b3f86';g.fillRect(0,0,512,512);g.lineCap='round'
  for(let n=0;n<5200;n++){
   let x=R()*516,y=R()*512;const land=y>hill(x),c=at(x,y),k=R()
   g.strokeStyle=tone(c,R,34,k<.17?[34,40,26]:k<.36?[-26,-26,-14]:[0,0,0]);g.lineWidth=2.4+R()*2;g.beginPath();g.moveTo(x,y)
   for(let j=0;j<4;j++){const t=land?(Math.cos(x*.02)*.3+(y>390?.1:-.1)):angle(x,y);x+=Math.cos(t)*4.6;y+=Math.sin(t)*4.6;g.lineTo(x,y)}g.stroke()}
  for(const [x,y,r] of stars){g.fillStyle='#fff6bd';g.beginPath();g.arc(x,y,r*.55,0,7);g.fill()}
  const b=brush(g);b.oval(...moon,25,27,'#f6c93c');b.oval(moon[0]-9,moon[1]-4,17,20,'#cfdc9a');b.shape(`M${moon[0]-2} ${moon[1]-24}Q${moon[0]+32} ${moon[1]-4} ${moon[0]} ${moon[1]+25}Q${moon[0]+14} ${moon[1]} ${moon[0]-2} ${moon[1]-24}Z`,'#ff9d2e')
  // Sleeping village.
  for(let k=0;k<11;k++){const x=214+k*27+R()*6,y=402+R()*22,w=21,q=17+R()*9;b.rect(x,y-q,w,q,['#3f6f8f','#5a7f7a','#2e4f78','#7a8f86'][k%4]);b.shape(`M${x-4} ${y-q}L${x+w/2} ${y-q-14}L${x+w+4} ${y-q}Z`,['#1d2f4c','#7a4632','#26415e'][k%3]);b.rect(x+7,y-q+6,6,7,'#ffd24a');b.line(`M${x-4} ${y-q}L${x+w/2} ${y-q-14}L${x+w+4} ${y-q}V${y}`,'#101c33',1.6)}
  b.rect(352,350,17,60,'#4a7590');b.shape('M348 352L360 284L373 352Z','#1f3d63');b.line('M348 352L360 284L373 352V408M352 352V408','#101c33',1.8);b.rect(357,366,6,10,'#ffd24a')
  // Cypress flames.
  for(const [X,H,W] of [[150,392,27],[178,262,15]])for(let n=0;n<230;n++){const p=R(),y=512-p*H,s=(1-p)**.6*W*(1+.16*Math.sin(p*17)),x=X+(R()*2-1)*s+7*Math.sin(p*8),l=16+R()*22;g.strokeStyle=['#12291f','#1d3d2a','#33502c','#5a4a24','#0d1c1c'][Math.floor(R()*5)];g.lineWidth=2.6+R()*2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+6*Math.sin(p*13),y-l*.5,x+(X-x)*.3,y-l);g.stroke()}
  dabEye(g,R,'#fff6bd','#f3b52e','#10214f',['#f6c93c','#8fc3da'])
 })
}
function artNouveau(g,R){
 board(g,()=>{
  const b=brush(g),ink='#23342c',gold='#c9973f'
  b.rect(0,0,512,512,b.lin(0,0,0,512,'#e9dcb4','#d9cf9f','#9fb48c'))
  // Halo panel behind the lily.
  b.oval(312,226,150,150,gold);b.oval(312,226,143,143,b.rad(312,206,150,'#f8ecc4','#e3c987','#b98d4a'))
  g.save();g.beginPath();g.arc(312,226,143,0,7);g.arc(312,226,112,0,7,true);g.clip();for(let k=0;k<28;k++){const t=k*6.283/28;b.oval(312+127*Math.cos(t),226+127*Math.sin(t),13,8,k%2?'#2f6f66':'#7a3f5a',t);b.oval(312+127*Math.cos(t),226+127*Math.sin(t),5,4,'#f1d58e',t)}g.restore()
  g.strokeStyle=ink;for(const [r,w] of [[150,3.5],[143,2],[112,3]]){g.lineWidth=w;g.beginPath();g.arc(312,226,r,0,7);g.stroke()}
  // Whiplash stems: a dark line under a lighter one.
  const stem=(d,w=8,c='#4f8a5c')=>{b.line(d,ink,w+4);b.line(d,c,w);b.line(d,'#eac768',w*.36)}
  stem('M312 530C306 440 352 396 330 318C318 276 300 262 306 214');stem('M300 530C262 470 200 474 178 408C160 352 204 316 236 344C262 368 236 402 212 388',6);stem('M330 530C376 476 440 480 462 418C480 360 440 318 408 342C380 364 402 400 428 390',6)
  stem('M322 400C286 384 262 350 268 300C272 272 256 254 238 250',5);stem('M334 372C372 356 392 322 384 280C380 258 394 238 412 238',5)
  const leaf=(x,y,s,t,c='#5b9467')=>{g.save();g.translate(x,y);g.rotate(t);g.scale(s,s);b.shape('M0 0C24 -30 70 -34 112 -4C70 22 26 24 0 0Z',b.lin(0,-30,0,24,c,'#2f6048'));b.line('M0 0C24 -30 70 -34 112 -4C70 22 26 24 0 0ZM4 -1Q56 -12 104 -4',ink,3);for(let k=0;k<4;k++)b.line(`M${22+k*18} ${-5-k}L${34+k*18} -18M${22+k*18} -4L${36+k*18} 8`,ink,1.4);g.restore()}
  leaf(306,462,1.1,-2.5);leaf(318,468,1.15,-.55);leaf(188,424,.62,2.3);leaf(456,430,.62,.75)
  // Lily with long recurving petals.
  const petal=(x,y,t,s,A,B)=>{g.save();g.translate(x,y);g.rotate(t);g.scale(s,s);b.shape('M0 0C-34 -34 -38 -86 -4 -128C10 -140 24 -132 18 -118C40 -80 32 -32 0 0Z',b.lin(-30,0,34,0,A,B));b.line('M0 0C-34 -34 -38 -86 -4 -128C10 -140 24 -132 18 -118C40 -80 32 -32 0 0ZM0 -6Q-8 -60 4 -114M-6 -16Q-22 -58 -10 -98M6 -16Q22 -56 14 -96',ink,2.6);g.restore()}
  const bloom=(x,y,s,c)=>{for(const [t,z] of [[-1.55,.86],[1.55,.86],[-.85,1],[.85,1],[-.05,1.08]])petal(x,y,t,s*z,...c);for(let k=-2;k<3;k++){b.line(`M${x} ${y-6*s}Q${x+k*9*s} ${y-34*s} ${x+k*15*s} ${y-58*s-(4-k*k)*5*s}`,'#9a5a34',2.6);b.oval(x+k*15*s,y-58*s-(4-k*k)*5*s,6*s,3.6*s,'#c5572c',k*.4)}b.shape(`M${x-13*s} ${y-8*s}Q${x} ${y-24*s} ${x+13*s} ${y-8*s}Q${x+8*s} ${y+22*s} ${x} ${y+30*s}Q${x-8*s} ${y+22*s} ${x-13*s} ${y-8*s}Z`,'#4f8a5c')}
  bloom(306,232,.98,['#fff3e2','#e9a3a8']);bloom(236,258,.42,['#f7d2c2','#c96a78']);bloom(414,246,.42,['#f7d2c2','#c96a78'])
  // Wisteria hanging from the rim.
  for(const [x,h] of [[136,120],[172,86],[448,100],[486,150]]){b.line(`M${x} -4Q${x+8} ${h*.5} ${x} ${h}`,ink,3);for(let k=0;k<26;k++){const p=k/26,w=17*(1-p)+3;const X=x+(R()*2-1)*w,Y=p*h+8;b.oval(X,Y,7,6,'#3b2c59');b.oval(X,Y-1,5.6,4.8,['#8b72b8','#b39bd3','#6c559c'][k%3])}}
  for(const d of ['M0 474C90 440 150 500 230 484','M512 470C470 446 440 500 380 486'])b.line(d,gold,4)
  // Almond eye drawn with the same line.
  b.shape('M18 214C36 150 96 146 122 206C98 262 40 266 18 214Z','#fbf3da');b.line('M8 226C30 142 100 134 126 206C98 262 40 266 18 214C10 196 0 200 -6 210',ink,5);b.oval(70,206,25,38,b.rad(64,196,40,'#8fc7a4','#2f7a68','#173f3a'));b.oval(70,207,12,19,'#14211d');b.oval(63,194,5,8,'#fffdf0')
  b.line('M22 170C46 122 98 122 130 160',gold,4);b.line('M34 292C54 324 88 322 104 292C110 280 120 284 116 294','#8f3f4a',5)
 })
}
function fauvism(g,R){
 board(g,()=>{
  const b=brush(g);g.lineCap='round'
  // Loose slabs of paint leave the ground showing.
  const fill=(x,y,w,h,t,cols,n,len=34,wd=15)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();b.rect(x,y,w,h,cols[0]);for(let k=0;k<n;k++)dab(g,x+R()*w,y+R()*h,len*(.6+R()*.8),wd*(.6+R()*.7),t+(R()-.5)*.35,cols[Math.floor(R()*cols.length)]);g.restore()}
  fill(0,0,140,512,1.5,['#e8308a','#f0559f','#d41f78','#ff7ab0'],90);fill(140,0,372,512,1.5,['#12a08c','#22b89a','#0c8578','#48c9a4'],170)
  // View: pink sea, green sky, orange hills.
  fill(206,88,212,250,.05,['#8fd8c8','#b8ead0','#6cc7d2','#f7d7e4'],70);fill(206,176,212,40,-.1,['#f2672a','#ff8b3a','#d8432c','#8a4fc0'],40,26,11);fill(206,212,212,126,0,['#ff8fbf','#ffb3d2','#f8649f','#5a7be8','#fff0e0'],110,30,10)
  const boat=(x,y,s,c,m)=>{g.save();g.translate(x,y);g.scale(s,s);b.shape('M-34 0Q0 20 36 -2L26 16Q0 26 -26 16Z',c);b.line('M-34 0Q0 20 36 -2',"#1f2f8a",4);b.line('M-6 6L4 -66M14 6L20 -50',m,6);b.shape('M6 -60Q34 -30 28 -8L6 -4Z','#fff3dc');g.restore();for(let k=0;k<5;k++)dab(g,x+(R()-.5)*44*s,y+24*s+k*6,24*s,4,0,k%2?c:'#1f49d6')}
  boat(250,262,.85,'#1f49d6','#ff6a1f');boat(334,244,.7,'#e2231a','#2a8f3c');boat(376,296,.95,'#ff9a1f','#1f49d6');boat(284,310,.7,'#2a8f3c','#e2231a')
  // Shutters and frame in clashing colours.
  const pane=(d,cols,n)=>{g.save();g.clip(new Path2D(d));b.shape(d,cols[0]);for(let k=0;k<n;k++)dab(g,120+R()*392,40+R()*340,38,14,1.5+(R()-.5)*.3,cols[Math.floor(R()*cols.length)]);g.restore();b.line(d,'#1d2a78',5)}
  pane('M206 84L152 56V372L206 340Z',['#ff7a1f','#ff9a3a','#f0541a'],160);pane('M418 84L476 54V376L418 340Z',['#3a5fe0','#5f86ff','#2743b8'],160)
  for(const d of ['M154 134L206 148M152 214L206 214M152 296L206 280'])b.line(d,'#ffe05a',7);for(const d of ['M418 148L476 134M418 214L476 214M418 280L476 298'])b.line(d,'#ff8fbf',7)
  b.line('M206 84H418V340H206Z','#c71f5e',9);b.line('M312 86V130','#c71f5e',6)
  // Balcony flower pots.
  fill(150,340,330,34,0,['#ffd43a','#ffb01f','#ffe88a'],36,36,11);b.line('M150 340H480M150 374H480','#1d2a78',4)
  for(const [x,c,f] of [[196,'#e2231a','#ff5fa2'],[262,'#ff7a1f','#fff0e0'],[338,'#1f49d6','#ffd43a'],[416,'#8a2fb0','#ff4a2a']]){b.shape(`M${x-19} 398H${x+19}L${x+13} 438H${x-13}Z`,c);b.line(`M${x-19} 398H${x+19}L${x+13} 438H${x-13}Z`,'#1d2a78',4);for(let k=0;k<20;k++)dab(g,x+(R()-.5)*50,384+(R()-.5)*34,13,7,R()*3,k%3?'#1f9a48':f);for(let k=0;k<7;k++)b.oval(x+(R()-.5)*46,376+(R()-.5)*28,6,6,f)}
  // Eye.
  b.oval(67,209,46,62,'#1d2a78');b.oval(67,209,40,55,'#ffe88a');b.oval(67,209,28,40,'#12a08c');b.oval(69,209,28,40,'#ff6a1f');b.oval(67,211,20,29,'#1f49d6');b.oval(67,211,11,16,'#111a4a');b.oval(59,197,6,8,'#fff')
  dab(g,40,140,54,11,-.4,'#1f9a48');dab(g,86,134,44,11,.3,'#1f49d6');b.line('M34 292Q66 330 102 288','#1d2a78',9);b.line('M38 290Q66 322 98 287','#ffd43a',4)
 })
}
function expressionism(g,R){
 board(g,()=>{
  const b=brush(g);g.lineCap='butt'
  const P=(p,c)=>{g.beginPath();for(let k=0;k<p.length;k+=2)g.lineTo(p[k],p[k+1]);g.closePath();g.fillStyle=c;g.fill()}
  const edge=(p,w=5,c='#15121c')=>{g.beginPath();for(let k=0;k<p.length;k+=2)g.lineTo(p[k],p[k+1]);g.closePath();g.strokeStyle=c;g.lineWidth=w;g.lineJoin='miter';g.stroke()}
  // Hatched, feverish sky.
  b.rect(0,0,512,512,b.lin(0,0,0,300,'#23306e','#7a2a72','#e0562f','#f3b52e'));for(let k=0;k<190;k++){const x=R()*540-10,y=R()*270;dab(g,x,y,20+R()*44,2+R()*5,-.62+(R()-.5)*.24,['#f06a2a99','#1a1f5588','#c42a6a99','#ffd04a88'][Math.floor(R()*4)])}
  P([372,36,398,64,384,98,346,100,330,70,344,42],'#f7e27a');edge([372,36,398,64,384,98,346,100,330,70,344,42],4)
  // Leaning houses with saw-tooth roofs and crooked, lit windows.
  const house=(x,y,w,h,k,c,d,roof)=>{const T=x+k,p=[x,y,T,y-h,T+w*.22,y-h-roof,T+w*.46,y-h-6,T+w*.72,y-h-roof*.8,T+w,y-h+8,x+w,y];P(p,c);P([T+w,y-h+8,T+w*.72,y-h-roof*.8,T+w*.6,y-h,x+w*.62,y,x+w,y],d)
   for(let j=0;j<22;j++){const q=R(),X=x+k*q+R()*w,Y=y-q*h;g.save();g.beginPath();for(let n=0;n<p.length;n+=2)g.lineTo(p[n],p[n+1]);g.clip();dab(g,X,Y,34,2.4,1.1+(R()-.5)*.3,'#15121c66');g.restore()}
   for(let r=0;r*48+38<h;r++)for(let s=0;s<2;s++){const q=(r*48+30)/h,X=x+k*q+w*(.16+s*.45),Y=y-r*48-26,a=[X,Y,X+4+(R()-.5)*8,Y-29,X+w*.26,Y-24-R()*9,X+w*.22+(R()-.5)*5,Y+4];P(a,(r+s)%3?'#ffd23a':'#ff8a2a');edge(a,3.4);g.strokeStyle='#15121c';g.lineWidth=2;g.beginPath();g.moveTo((a[0]+a[6])/2,(a[1]+a[7])/2);g.lineTo((a[2]+a[4])/2,(a[3]+a[5])/2);g.stroke()}
   edge(p,5.5)}
  house(122,400,74,238,-10,'#1f6a5c','#0f3f3e',52);house(188,392,66,176,20,'#c4283f','#7d1636',44);house(262,384,58,140,-14,'#3a4fa8','#1f2a6a',36);house(398,398,70,216,-26,'#d8602a','#8a2f22',56);house(454,410,78,268,14,'#4a2a72','#271646',50)
  // Tilting acid street.
  P([110,404,512,382,512,512,60,512],'#e8a0a8');P([250,390,336,386,452,512,196,512],'#f0d27a');for(let k=0;k<70;k++){const x=120+R()*392,y=404+R()*104;dab(g,x,y,28+R()*30,3.5,(x-300)*.004+1.2*(x<300?-1:1)*.3,['#c42a6a','#2f8a7a','#7a2a72','#fff0b0'][k%4])}
  // Tall, sharp passers-by with mask faces.
  const walker=(x,y,s,c,d,f,hat)=>{g.save();g.translate(x,y);g.scale(s,s);const coat=[-30,0,-34,-96,-20,-138,18,-140,36,-92,26,0];P(coat,c);P([4,0,2,-134,18,-140,36,-92,26,0],d);edge(coat,5);P([-20,-138,0,-104,16,-140],hat?'#f2e2b0':'#c79a5a');edge([-20,-138,0,-104,16,-140],3.5)
   const face=[-15,-186,12,-190,18,-160,0,-132,-17,-158];P(face,f);P([1,-188,12,-190,18,-160,0,-132],'#e08a3a');edge(face,4);P([-12,-170,-3,-166,-11,-162],'#15121c');P([13,-172,4,-166,12,-163],'#15121c');g.strokeStyle='#15121c';g.lineWidth=3;g.beginPath();g.moveTo(0,-178);g.lineTo(-3,-155);g.lineTo(4,-154);g.stroke();P([-6,-147,6,-148,0,-142],'#b0182c')
   if(hat){P([-28,-184,28,-192,24,-200,-26,-194],'#15121c');P([-14,-192,-12,-226,12,-228,14,-194],'#15121c')}else{P([-26,-180,-10,-212,20,-206,28,-184,6,-192],'#1f6a5c');edge([-26,-180,-10,-212,20,-206,28,-184,6,-192],3);P([14,-206,48,-234,24,-198],'#c42a6a')}
   for(let k=0;k<9;k++)dab(g,-24+k*6,-60+R()*40,40,2,1.35,'#15121c77');g.restore()}
  walker(236,452,.82,'#7a2a72','#3f1548','#b8d08a',0);walker(392,456,.86,'#2a3a80','#141c4a','#f0c06a',1);walker(306,490,1.12,'#1c1a2a','#0c0b14','#f3d47a',1);walker(352,500,1.02,'#c4283f','#7d1636','#a8d0a0',0)
  // Angular eye.
  const e=[14,214,42,156,94,150,124,204,98,262,44,266];P(e,'#fff0b0');edge(e,8);const q=[44,212,56,172,86,170,98,208,84,246,56,246];P(q,'#e0562f');P([70,170,86,170,98,208,84,246,70,246],'#c42a6a');edge(q,5);P([60,210,66,188,80,190,84,210,76,230,64,230],'#15121c');P([54,196,62,182,66,196],'#fff');edge([4,176,48,128,112,130],7);edge([30,300,64,322,106,290,66,312],5)
 })
}
function cubism(g,R){
 board(g,()=>{
  const b=brush(g),ink='#2a211b',earth=[['#d9c39a','#a88a5c'],['#b79a6a','#6f5a3e'],['#cfc6b2','#8d8776'],['#8f8a7c','#4f4d48'],['#e6d8b8','#b9a47a'],['#7f6a4c','#3f3428'],['#9fa9a6','#5b6a6c'],['#c98a4e','#7d4c2a']]
  const plane=(p,c,a=1,w=2.2)=>{const xs=p.filter((_,k)=>!(k%2)),ys=p.filter((_,k)=>k%2),x=Math.min(...xs),X=Math.max(...xs),y=Math.min(...ys),Y=Math.max(...ys);g.globalAlpha=a;g.beginPath();for(let k=0;k<p.length;k+=2)g.lineTo(p[k],p[k+1]);g.closePath();g.fillStyle=b.lin(x,y,X,Y,...c);g.fill();g.globalAlpha=1;if(w){g.strokeStyle=ink;g.lineWidth=w;g.lineJoin='miter';g.stroke()}}
  b.rect(0,0,512,512,'#a08a64')
  // Overlapping shaded planes, denser towards the middle.
  for(let k=0;k<96;k++){const x=R()*540-14,y=R()*520,s=34+R()*62,t=(R()<.5?.5:-.7)+(R()-.5)*.5,p=[];for(const [u,v] of [[-1,-.7],[.8,-1],[1,.6],[-.6,1]].slice(0,R()<.35?3:4))p.push(x+(u*Math.cos(t)-v*Math.sin(t))*s*(.7+R()*.5),y+(u*Math.sin(t)+v*Math.cos(t))*s*(.7+R()*.5));plane(p,earth[Math.floor(R()*8)],.86,1.8)}
  // Guitar taken apart and reassembled.
  g.save();g.translate(410,330);g.rotate(.32)
  plane([-14,-220,14,-224,16,-40,-14,-40],['#6f4a2c','#2f2018']);for(let k=0;k<6;k++)b.line(`M-14 ${-200+k*26}H15`,'#d9c39a',2);plane([-22,-252,20,-258,24,-220,-20,-218],['#3f3428','#1f1813'])
  for(const [s,c,dx,dy] of [[1,['#d08a48','#8a4f28'],0,0],[-1,['#e8c890','#b98a50'],-10,14]]){g.save();g.translate(dx,dy);g.beginPath();g.moveTo(0,-60);g.bezierCurveTo(s*66,-70,s*66,-4,s*38,8);g.bezierCurveTo(s*96,22,s*84,122,0,118);g.closePath();g.fillStyle=b.lin(0,-60,s*80,118,...c);g.fill();g.strokeStyle=ink;g.lineWidth=3;g.stroke();g.restore()}
  b.oval(4,20,21,21,ink);b.oval(-3,24,17,17,'#5b4632');for(let k=0;k<5;k++)b.line(`M${-8+k*4.5} -210L${-10+k*5} 92`,'#efe2c0',1.4);plane([-30,88,28,84,30,96,-28,100],['#2f2018','#5b4632'])
  g.restore()
  // One head, seen from the front and from the side at once.
  plane([206,112,288,84,312,176,300,300,250,352,196,298,184,196],['#d9c39a','#9a7c50'],1,3)
  plane([288,84,352,124,346,196,312,176],['#5b4632','#2a211b'],1,3);plane([206,112,288,84,276,58,214,70],['#3f3428','#6f5a3e'],1,3);plane([184,196,206,112,214,70,172,120,164,214],['#4f4d48','#2a211b'],1,3)
  plane([244,98,288,84,312,176,300,300,250,352,256,262,282,250,244,176],['#c98a4e','#8a5530'],1,3)
  plane([244,176,282,250,256,262,238,252],['#efe0ba','#b9a47a'],1,3)
  plane([196,298,250,352,300,300,292,404,212,410],['#8d8776','#4f4d48'],1,3);plane([148,420,212,384,292,384,352,430,360,520,140,520],['#5b6a6c','#2f3a3e'],1,3);plane([212,384,292,384,256,470],['#d9c39a','#9fa9a6'],1,3)
  // Front eye and profile eye, on different planes.
  plane([192,186,214,168,238,184,216,200],['#f2ead2','#d9cdb0'],1,3);b.oval(215,184,8,10,ink);plane([262,160,302,152,300,190,266,184],['#f2ead2','#c9bd9e'],1,3);b.oval(281,171,9,12,'#3f6a78');b.oval(281,171,4.5,6,ink)
  b.line('M188 164L236 156M256 140L304 132',ink,6);plane([216,300,246,290,250,306,222,314],['#a5563d','#6f2f22'],1,2.6);plane([250,306,246,290,280,288,276,310],['#7d3a2a','#4a1f18'],1,2.6)
  for(let k=0;k<7;k++)b.line(`M${302+k*6} ${206+k*2}L${308+k*6} ${276-k*4}`,ink,2)
  // Fish eye broken across two planes.
  plane([8,146,72,138,68,276,12,268],['#e6d8b8','#b9a47a'],1,3);plane([72,138,130,158,122,264,68,276],['#5b6a6c','#2f3a3e'],1,3)
  g.save();g.beginPath();g.rect(0,0,69,512);g.clip();b.oval(68,206,42,54,ink);b.oval(68,206,37,49,'#f6eeda');b.oval(68,208,24,33,'#c9702e');b.oval(68,208,12,18,ink);g.restore()
  g.save();g.beginPath();g.rect(71,0,99,512);g.clip();b.oval(72,218,42,50,'#f6eeda');b.oval(72,218,36,44,'#3f6a78');b.oval(72,218,22,28,'#dfe8e2');b.oval(72,218,12,18,ink);g.restore();b.oval(58,194,5,8,'#fff')
  b.line('M70 136V278',ink,3);b.line('M36 298L70 320','#6f2f22',6);b.line('M70 312L106 300',ink,6)
 })
}
function futurism(g,R){
 board(g,()=>{
  const b=brush(g)
  b.rect(0,0,512,512,b.lin(0,0,512,512,'#0f3a4c','#1c6a78','#d9843a','#7a2a22'))
  // Force lines cut the air into wedges ahead of the runner.
  for(let k=0;k<26;k++){const t=-.62+k*.05,X=560,Y=250+(k-13)*34;g.globalAlpha=.36;b.shape(`M96 ${230+k*2}L${X} ${Y}L${X} ${Y+17}Z`,['#f6c04a','#0d2a3a','#e8623a','#7fc4c0','#fff0c8'][k%5])}g.globalAlpha=1
  // One swift fish, repeated backwards. Each echo is paler and further back.
  const fish=(x,y,s,a,c)=>{g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s)
   b.shape('M-118 6C-70 -58 8 -72 74 -18L78 8C20 66 -64 60 -118 6Z',b.lin(-118,-60,70,60,...c));b.shape('M-34 -46C-6 -112 54 -124 96 -112C58 -92 42 -66 40 -40Z',b.lin(-30,-110,90,-40,c[1],c[2]));b.shape('M-24 44C2 98 48 114 86 110C54 84 48 62 44 36Z',b.lin(-20,40,86,110,c[1],c[2]))
   b.shape('M66 -8C98 -34 126 -84 170 -98C146 -46 142 -20 150 2C146 30 152 62 176 104C128 90 100 42 66 10Z',b.lin(66,-90,170,100,...c));b.line('M-118 6C-70 -58 8 -72 74 -18M66 -8C98 -34 126 -84 170 -98M66 10C100 42 128 90 176 104M-118 6C-64 60 20 66 78 8','#0b1c26',2.4)
   for(let k=0;k<4;k++)b.line(`M${-52+k*30} ${-42+k*2}Q${-28+k*30} 2 ${-52+k*30} 44`,'#fff0c877',4);g.restore()}
  const hot=['#ffe08a','#f08a34','#a8321f'],cold=['#bfe6dc','#3a98a0','#0f3a4c']
  for(let k=6;k>0;k--)fish(262+k*33,240+k*5,1+k*.018,.2+.55*(1-k/7),k%2?cold:hot)
  fish(262,240,1,1,hot);b.oval(178,232,13,16,'#fff0c8');b.oval(175,232,6,8,'#0b1c26')
  // Rhythmic arcs and spinning wheel echoes.
  for(let k=0;k<9;k++){g.globalAlpha=.8-k*.06;g.strokeStyle=['#fff0c8','#f6c04a','#7fc4c0'][k%3];g.lineWidth=4-k*.25;g.beginPath();g.arc(250+k*28,420,58,2.7,6.0);g.stroke();g.beginPath();g.arc(250+k*28,66,46,.4,2.9);g.stroke()}g.globalAlpha=1
  for(let k=0;k<34;k++){const y=90+R()*340,x=250+R()*180;dab(g,x+60,y,60+R()*110,1.4+R()*2.4,.03,['#fff0c8aa','#f6c04aaa','#7fc4c0aa'][k%3])}
  for(const [x,y,s] of [[430,70,1],[474,404,1.2],[380,458,.9]])b.shape(`M${x-60*s} ${y}L${x+30*s} ${y-26*s}L${x+8*s} ${y+4*s}L${x+60*s} ${y+30*s}Z`,'#e8623acc')
  // Eye in motion.
  for(let k=5;k>=0;k--){g.globalAlpha=k?.16+.1*(5-k):1;b.oval(60+k*9,209,38,54,'#0b1c26');b.oval(60+k*9,209,33,48,'#fff0c8');b.oval(58+k*9,209,21,31,'#f08a34');b.oval(56+k*9,209,11,17,'#0b1c26')}g.globalAlpha=1;b.oval(49,196,5,8,'#fff')
  for(let k=0;k<4;k++){g.globalAlpha=1-k*.24;b.line(`M${30+k*9} 290Q${60+k*9} 322 ${94+k*9} 286`,'#ffe08a',6-k)}g.globalAlpha=1
 })
}
function geometricAbstract(g,R){
 board(g,()=>{
  const Y='#f2c21a',A='#c8281e',B='#1f4aa0',K='#d5d3cb',W='#f6f3ea',r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  r(0,0,512,512,W)
  const V=[[6,11],[124,11],[146,11],[196,11],[262,11],[284,11],[352,11],[418,11],[440,11],[494,11]],H=[[30,11],[84,11],[106,11],[158,11],[232,11],[290,11],[312,11],[366,11],[424,11],[446,11],[490,11]]
  // Blocks first, then the streets that cross them.
  for(const [x,y,w,h,c,q] of [[157,117,39,41,A],[295,41,57,43,B],[207,169,55,63,Y,K],[363,169,55,63,A,Y],[451,117,43,41,B],[295,243,57,47,B,W],[157,243,39,47,K],[451,243,43,47,Y,A],[207,323,55,43,B],[363,323,55,43,Y],[157,377,39,47,A,Y],[295,377,57,47,A],[451,377,43,47,B,K],[363,41,55,43,Y],[207,41,55,43,K,A],[363,457,55,33,B],[207,457,55,33,Y]]){r(x,y,w,h,c);if(q)r(x+w*.28,y+h*.26,w*.44,h*.48,q)}
  for(const [x,w] of V)r(x,0,w,512,Y);for(const [y,h] of H)r(0,y,512,h,Y)
  // Small squares keep an uneven beat along every street.
  const cols=[A,B,K,A,B,W]
  for(const [y,h] of H)for(let x=17+R()*20;x<510;x+=20+Math.floor(R()*4)*13)r(x,y,h*.9,h,cols[Math.floor(R()*6)])
  for(const [x,w] of V)for(let y=8+R()*20;y<510;y+=24+Math.floor(R()*4)*13)r(x,y,w,w,cols[Math.floor(R()*6)])
  for(const [x,w] of V)for(const [y,h] of H)r(x,y,w,h,[A,B,A,K,B][Math.floor(R()*5)])
  // Eye made only of rectangles.
  r(17,140,107,150,W);r(24,152,90,114,'#17171a');r(32,161,74,96,W);r(44,173,50,72,B);r(44,173,50,20,A);r(56,190,27,38,'#17171a');r(56,190,11,13,W);r(94,173,12,72,Y)
  r(30,276,14,11,'#17171a');r(44,287,50,11,'#17171a');r(94,276,14,11,'#17171a')
 })
}
function bauhaus(g,R){
 board(g,()=>{
  const b=brush(g),K='#17171a',A='#d8301f',B='#1d4fa3',Y='#f3bd1a',W='#f3ecdb',ring=(x,y,r,w,c,s=0,e=7)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.beginPath();g.arc(x,y,r,s,e);g.stroke()},half=(x,y,r,s,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,s,s+Math.PI);g.fill()}
  b.rect(0,0,512,512,W);b.rect(0,0,132,512,Y)
  // Poster structure: one diagonal axis, bars and primary shapes.
  g.save();g.translate(330,250);g.rotate(-.42);b.rect(-300,-160,620,26,K);b.rect(-300,-126,620,8,A);b.rect(-300,176,620,26,K);b.rect(-300,162,620,6,B);g.restore()
  b.rect(132,0,10,512,K);b.oval(420,128,74,74,A);ring(420,128,92,7,K);half(420,128,74,Math.PI/2,'#a81f14')
  b.rect(176,52,84,84,B);b.rect(176,52,42,42,'#6f9bd8');b.shape('M150 452L236 452L193 372Z',Y);b.shape('M193 372L236 452H193Z','#c98f0f')
  for(let k=0;k<4;k++)ring(500,420,30+k*18,9,[K,A,K,B][k],Math.PI,Math.PI*1.5)
  // Teapot: half sphere, disc lid, ring handle and crossed foot.
  const x=312,y=292
  half(x,y,82,0,'#8f9698');g.save();g.beginPath();g.arc(x,y,82,0,Math.PI);g.clip();b.rect(x-82,y,60,90,'#c8cdcc');b.rect(x-50,y,16,90,'#f4f5f0');b.rect(x+40,y,50,90,'#5b6264');g.restore();ring(x,y,82,5,K,0,Math.PI)
  b.rect(x-90,y-9,180,10,K);half(x+14,y-9,48,Math.PI,'#c8cdcc');b.rect(x+14,y-57,48,48,W);half(x+14,y-9,48,Math.PI,'#b5bbbb');ring(x+14,y-9,48,4,K,Math.PI,Math.PI*2);b.oval(x+14,y-68,14,14,A);b.rect(x+11,y-58,6,8,K)
  b.shape(`M${x-80} ${y+12}L${x-124} ${y-40}L${x-104} ${y-44}L${x-60} ${y+2}Z`,'#5b6264');b.line(`M${x-124} ${y-40}L${x-104} ${y-44}`,K,5)
  g.fillStyle=K;g.beginPath();g.arc(x+64,y+22,46,-Math.PI/2,Math.PI/2);g.arc(x+64,y+22,30,Math.PI/2,-Math.PI/2,true);g.fill()
  b.rect(x-46,y+80,92,9,K);b.rect(x-5,y+74,10,24,K);b.rect(x-56,y+96,112,8,K)
  for(let k=0;k<5;k++)b.rect(152+k*16,162,8,44,K);for(let k=0;k<6;k++)b.rect(456,232+k*13,46,5,k%2?A:K);for(let k=0;k<12;k++)b.oval(258+k%4*14,412+Math.floor(k/4)*14,4,4,B)
  // Eye from circle, half circle and square.
  b.rect(20,150,94,118,K);b.oval(67,209,41,53,W);b.oval(67,209,29,38,B);g.save();g.beginPath();g.rect(67,0,60,512);g.clip();b.oval(67,209,29,38,A);g.restore();b.oval(67,209,14,18,K);b.rect(54,190,9,12,W);b.rect(20,128,94,10,A);b.rect(32,296,70,10,K);half(67,306,26,0,A)
 })
}
function surrealism(g,R){
 board(g,()=>{
  const b=brush(g)
  b.rect(0,0,512,512,b.lin(0,0,0,300,'#2f6a96','#7fb0c0','#e8d9a0','#f3c27a'));b.rect(0,286,512,226,b.lin(0,286,0,512,'#d9a45a','#b9793a','#5f3a22'))
  b.mist('M-20 292L30 262L74 280L120 250L170 288H-20Z','#8f7a6a',4);b.mist('M392 290L440 244L472 262L530 232V290Z','#a8815a',3);b.rect(120,284,272,8,b.lin(120,0,392,0,'#5f97a800','#5f97a8','#5f97a800'))
  // Everything throws a long, late shadow to the right.
  const shade=(d,a='66')=>b.mist(d,'#2a1410'+a,5)
  shade('M296 424L512 372V402L330 446Z','88');shade('M176 356L400 322L398 330L190 364Z');shade('M426 344L520 330V338L440 350Z')
  // A door that opens on a different sky.
  b.shape('M392 192H458V350H392Z','#4a2a1a');b.shape('M398 198H452V346H398Z',b.lin(0,198,0,346,'#0d1440','#2a2f70','#8a4f80'));for(let k=0;k<16;k++)b.oval(402+R()*46,204+R()*96,1.4,1.8,'#fff6d0');b.oval(430,232,9,11,'#ffeeb0');b.oval(434,229,8,10,'#1a1f55')
  b.shape('M392 192L364 178V366L392 350Z',b.lin(364,0,392,0,'#c98a50','#7a4526'));b.line('M392 192L364 178V366L392 350ZM370 200L386 208V262L370 262ZM370 280L386 280V334L370 344Z','#3a1d10',2.4);b.oval(369,272,2.6,3.6,'#f3d47a')
  // Goldfish bowl holding weather: a cloud raining under water.
  const x=262,y=334;b.oval(x,y,92,92,b.rad(x-30,y-40,150,'#e8f6f4','#8fc6d2','#3f86a4','#1f4f70'))
  g.save();g.beginPath();g.arc(x,y,88,0,7);g.clip();b.rect(x-92,y-46,184,150,b.lin(0,y-46,0,y+92,'#6fb8c8cc','#2f7f9ccc','#123f60ee'));b.oval(x,y-46,80,9,'#d9f2ee99')
  for(let k=0;k<30;k++){const X=x-46+R()*92,Y=y+8+R()*58;b.line(`M${X} ${Y}l-4 13`,'#dff4ff',2)}
  for(const [u,v,r] of [[-38,0,22],[-14,-14,28],[16,-10,26],[42,2,19],[0,6,28]])b.oval(x+u,y-12+v,r,r*.82,b.rad(x+u-8,y-22+v,r*1.5,'#ffffff','#e6edf2','#93a8bb'));b.shape(`M${x-56} ${y+2}H${x+58}Q${x+50} ${y+14} ${x} ${y+13}Q${x-50} ${y+14} ${x-56} ${y+2}Z`,'#8fa3b8')
  b.shape(`M${x-60} ${y+82}Q${x} ${y+58} ${x+60} ${y+82}V${y+100}H${x-60}Z`,'#c9a468');g.restore()
  b.line(`M${x-64} ${y-66}Q${x-88} ${y-30} ${x-82} ${y+16}`,'#ffffffcc',6);b.oval(x,y-88,46,8,'#dff0ee');b.oval(x,y-88,40,5,'#5f97a8')
  // A bare tree bearing keys, and a fish swimming through the sky in its shadow.
  b.line('M170 360C176 320 160 296 172 252C178 226 166 206 174 180M172 252C158 238 146 236 138 214M172 226C190 210 202 210 210 188','#3a2116',7);for(const [X,Y] of [[138,214],[210,188],[174,180]]){g.strokeStyle='#d9a43a';g.lineWidth=3.4;g.beginPath();g.arc(X,Y+14,6.5,0,7);g.moveTo(X,Y+21);g.lineTo(X,Y+42);g.moveTo(X,Y+40);g.lineTo(X+8,Y+40);g.moveTo(X,Y+33);g.lineTo(X+6,Y+33);g.stroke();b.line(`M${X} ${Y}V${Y+8}`,'#3a2116',2)}
  b.shape('M224 128C250 92 310 88 344 120L382 96C376 116 376 132 386 152L344 134C312 164 250 164 224 128Z',b.lin(0,92,0,162,'#e8dcc0','#b0a088','#5f5648'));b.line('M262 104Q274 128 262 150','#5f5648',2.6);for(let k=0;k<12;k++)b.line(`M${276+k%4*18} ${112+Math.floor(k/4)*13}l9 5l-3 7`,'#6f655888',1.8);b.oval(246,122,5,6,'#2a211b')
  for(const [X,Y,s] of [[446,96,1],[132,84,.7],[330,48,.8]])for(const [u,v,r] of [[-20,2,12],[0,-5,17],[20,2,12]])b.oval(X+u*s,Y+v*s,r*1.3*s,r*.7*s,'#fff4dcdd')
  // An eye whose iris is a cloudy sky.
  b.oval(67,209,45,60,'#6b3f2a');b.oval(67,209,40,54,b.rad(60,196,70,'#ffffff','#f3e8d4','#c9a888'));b.oval(67,210,28,38,'#1f4f70');g.save();g.beginPath();g.ellipse(67,210,26,36,0,0,7);g.clip();b.rect(38,170,60,80,b.lin(0,172,0,248,'#3f86c0','#a9d4e6'));for(const [X,Y,r] of [[50,192,10],[60,188,9],[82,226,11],[72,230,8],[52,234,7]])b.oval(X,Y,r,r*.7,'#ffffffdd');g.restore();b.oval(67,210,11,16,'#120d10');b.oval(58,196,4,7,'#fff')
  b.haze('M34 294Q68 326 102 290','#6b2f26',6,3)
 })
}
function popArt(g,R){
 board(g,()=>{
  const b=brush(g),K='#141414',dots=(x,y,w,h,c,s=11,r=3.3)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let v=0,n=0;v<h+s;v+=s*.8,n++)for(let u=n%2*s/2;u<w+s;u+=s)b.oval(x+u,y+v,r,r,c);g.restore()}
  const sets=[['#ffd400','#e4002b','#ffffff','#ff7ab8'],['#00a9e0','#ff4fa0','#fff36b','#ffffff'],['#ff4fa0','#00a88f','#ffffff','#ffd400'],['#6ad04a','#ff7a00','#fff0f6','#00a9e0'],['#ff7a00','#1f3fbf','#ffe9a8','#ffd400'],['#8a4fd0','#ffd400','#ffffff','#ff7ab8']]
  // The same supermarket tin, six times, in six ink sets.
  const w=128,h=256
  for(let k=0;k<6;k++){const X=128+k%3*w,Y=Math.floor(k/3)*h,[bg,top,label,dot]=sets[k],cx=X+w/2,ox=3
   b.rect(X,Y,w,h,bg);dots(X,Y,w,h,dot+'cc')
   const T=Y+(k<3?66:28),L=cx-41,r=41,e=11,H=150
   b.shape(`M${L} ${T}V${T+H}A${r} ${e} 0 0 0 ${L+82} ${T+H}V${T}Z`,label);b.shape(`M${L} ${T}V${T+66}A${r} ${e} 0 0 0 ${L+82} ${T+66}V${T}Z`,top)
   // Slightly misregistered ink, like a quick screen print.
   b.oval(cx+ox,T+2,r,e,'#9aa0a4');b.oval(cx,T,r,e,'#e4e7e8');b.oval(cx,T,r-7,e-4,'#b8bec1')
   g.strokeStyle=K;g.lineWidth=4;g.beginPath();g.ellipse(cx,T,r,e,0,0,7);g.stroke();b.line(`M${L} ${T}V${T+H}A${r} ${e} 0 0 0 ${L+82} ${T+H}V${T}M${L} ${T+66}A${r} ${e} 0 0 0 ${L+82} ${T+66}`,K,4)
   g.textAlign='center';g.font='900 27px "Arial Black",Arial,sans-serif';g.fillStyle=K;g.fillText('FISH',cx+2,T+51);g.fillStyle='#fff';g.fillText('FISH',cx,T+49)
   b.oval(cx,T+82,15,15,'#ffd400');g.strokeStyle=K;g.lineWidth=3;g.beginPath();g.arc(cx,T+82,15,0,7);g.stroke();b.shape(`M${cx-10} ${T+82}Q${cx-1} ${T+72} ${cx+5} ${T+82}L${cx+11} ${T+76}V${T+89}L${cx+5} ${T+83}Q${cx-1} ${T+92} ${cx-10} ${T+82}Z`,K)
   g.font='900 21px "Arial Black",Arial,sans-serif';g.fillStyle=top==='#ffd400'?K:top;g.fillText('SOUP',cx,T+128);for(let j=0;j<9;j++)b.rect(L+5+j*8.4,T+137+Math.sin((j+.5)/9*Math.PI)*8,4,6,K)
   g.strokeStyle=K;g.lineWidth=5;g.strokeRect(X,Y,w,h)}
  g.textAlign='start'
  // Comic close-up eye with halftone shading.
  b.rect(0,0,126,512,'#ffd9c4');dots(0,0,126,512,'#ff6f6f',12,3.4);b.rect(0,0,126,96,'#ffd400');b.line('M0 96Q60 74 126 100',K,7)
  b.shape('M10 214Q34 142 82 146Q116 156 122 208Q96 268 58 266Q24 256 10 214Z','#fff');b.line('M4 222Q30 142 82 146Q116 156 124 206M10 214Q24 256 58 266Q96 268 122 208',K,8);b.oval(70,208,29,41,K);b.oval(70,208,25,37,'#00a9e0');dots(46,204,50,44,'#0b57a8',8,2.6);b.oval(70,208,13,19,K);b.oval(60,190,8,11,'#fff')
  for(const d of ['M30 160L14 138','M54 146L44 118','M84 144L88 116'])b.line(d,K,7);b.shape('M28 300Q50 284 66 296Q84 284 108 298Q88 334 66 334Q44 332 28 300Z','#e4002b');b.line('M28 300Q50 284 66 296Q84 284 108 298Q88 334 66 334Q44 332 28 300ZM30 301Q66 312 106 299',K,5)
 })
}
// Western styles redrawn as original compositions after the ideas, not the
// layouts, of the reference works. Same 512 by 512 board as the modern set.
// A limb follows a soft curve, narrows to the end and is shaded in thin steps.
function limb(g,p,w,cols){
 const c=cols.map(h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16))),mix=(a,b,t)=>'rgb('+a.map((v,k)=>Math.round(v+(b[k]-v)*t))+')'
 const pts=[],[a,b,m,n,e,f]=p,q=1.35,cx=m*q-(a+e)*(q-1)/2,cy=n*q-(b+f)*(q-1)/2;for(let k=0;k<=12;k++){const t=k/12,s=1-t;pts.push([a*s*s+cx*2*s*t+e*t*t,b*s*s+cy*2*s*t+f*t*t])}
 g.lineCap='round';for(let l=0;l<7;l++){const u=l/6;g.strokeStyle=u<.5?mix(c[2],c[1],u*2):mix(c[1],c[0],(u*2-1)*.7);for(let k=0;k<12;k++){g.lineWidth=w*(1.08-.3*k/12)*(1-u*.82);g.beginPath();g.moveTo(pts[k][0]-w*.17*u,pts[k][1]-w*.1*u);g.lineTo(pts[k+1][0]-w*.17*u,pts[k+1][1]-w*.1*u);g.stroke()}}
}
const flesh=['#f8d9b2','#dfa878','#9a6240'],folds=(b,list,col,w=2)=>list.forEach(d=>{const c=col.slice(0,7);b.line(d,c+'33',w*1.9);b.line(d,c+'66',w*.8)})
// Head turned left (-1), right (1) or to the front (0).
function bust(b,x,y,r,dir,o={}){
 const s=o.skin||flesh,hair=o.hair||'#3b2617'
 b.oval(x,y,r*.8,r,b.rad(x-r*.35,y-r*.35,r*1.7,s[0],s[1],s[2]))
 if(dir){b.shape(`M${x+dir*r*.7} ${y-r*.3}L${x+dir*r*1.08} ${y+r*.16}L${x+dir*r*.68} ${y+r*.26}Z`,s[dir<0?0:1]);b.oval(x+dir*r*.4,y-r*.1,r*.09,r*.08,'#21130c');b.line(`M${x+dir*r*.22} ${y-r*.28}L${x+dir*r*.6} ${y-r*.3}`,hair,r*.09);b.line(`M${x+dir*r*.42} ${y+r*.52}L${x+dir*r*.72} ${y+r*.48}`,'#8d4030',r*.1)
  b.shape(`M${x+dir*r*.62} ${y-r*.5}Q${x+dir*r*.5} ${y-r*1.2} ${x-dir*r*.2} ${y-r*1.12}Q${x-dir*r*1.08} ${y-r} ${x-dir*r*.95} ${y+r*.1}Q${x-dir*r*.86} ${y+r*.6} ${x-dir*r*.5} ${y+r*.62}Q${x-dir*r*.2} ${y+r*.1} ${x-dir*r*.1} ${y-r*.4}Q${x+dir*r*.3} ${y-r*.62} ${x+dir*r*.62} ${y-r*.5}Z`,hair)}
 else{for(const e of [-1,1]){b.oval(x+e*r*.32,y-r*.05,r*.1,r*.08,'#21130c');b.line(`M${x+e*r*.16} ${y-r*.24}L${x+e*r*.48} ${y-r*.24}`,hair,r*.08)}b.line(`M${x} ${y-r*.05}L${x-r*.08} ${y+r*.25}L${x+r*.06} ${y+r*.26}`,s[2],r*.08);b.line(`M${x-r*.2} ${y+r*.52}Q${x} ${y+r*.6} ${x+r*.2} ${y+r*.52}`,'#8d4030',r*.1)
  b.shape(`M${x-r*.82} ${y+r*.1}Q${x-r*1.02} ${y-r*1.15} ${x} ${y-r*1.14}Q${x+r*1.02} ${y-r*1.15} ${x+r*.82} ${y+r*.1}Q${x+r*.72} ${y-r*.6} ${x} ${y-r*.62}Q${x-r*.72} ${y-r*.6} ${x-r*.82} ${y+r*.1}Z`,hair)}
 if(o.beard)b.shape(`M${x-r*.7} ${y+r*.25}Q${x+dir*r*.2} ${y+r*.42} ${x+r*.7} ${y+r*.25}Q${x+r*.6} ${y+r*1.3} ${x+dir*r*.35} ${y+r*1.45}Q${x-r*.6} ${y+r*1.2} ${x-r*.7} ${y+r*.25}Z`,o.beard)
}
// Lay a painted study down again in visible strokes.
function strokes(g,R,at,n,o){g.lineCap='round';for(let k=0;k<n;k++){const x=R()*520-4,y=R()*516-2,c=at(x,y);dab(g,x,y,o.len*(.6+R()*.8),o.w*(.6+R()*.8),o.dir(x,y)+(R()-.5)*(o.spread??.7),tone(c,R,o.noise??22))}}

function byzantine(g,R){
 const at=study((h,b)=>{
  b.rect(0,0,512,512,'#d7a93a');const X=320
  // Two flat borders with gems.
  for(const y of [26,452]){b.rect(0,y,512,34,'#7a1f2b');b.rect(0,y,512,5,'#f4e3b0');b.rect(0,y+29,512,5,'#f4e3b0');for(let x=20,k=0;x<520;x+=38,k++)k%2?b.oval(x,y+17,9,9,'#2f8f7f'):b.shape(`M${x-12} ${y+17}L${x} ${y+7}L${x+12} ${y+17}L${x} ${y+27}Z`,'#2a4fa0')}
  for(const x of [164,478]){b.shape(`M${x} 100C${x-30} 200 ${x-26} 330 ${x} 420C${x+26} 330 ${x+30} 200 ${x} 100Z`,'#2f6b4a');b.shape(`M${x} 130C${x-12} 220 ${x-10} 320 ${x} 400Z`,'#6fa85a');b.rect(x-4,410,8,40,'#6a3a24')}
  // A frontal saint: long nose, great eyes, body as one flat pattern.
  b.shape(`M${X-108} 452C${X-112} 360 ${X-98} 286 ${X-44} 262H${X+44}C${X+98} 286 ${X+112} 360 ${X+108} 452Z`,'#2b3f8f')
  b.shape(`M${X-30} 258H${X+30}L${X+44} 452H${X-44}Z`,'#8d2338')
  b.shape(`M${X-22} 236H${X+22}V268Q${X} 284 ${X-22} 268Z`,'#c98f5e')
 })
 const cx=320,cy=166,chip=(x,y,s,t,c)=>{g.save();g.translate(x,y);g.rotate(t);g.fillStyle=c;g.fillRect(-s*.45,-s*.45,s*.9,s*.9);g.restore()}
 const gold=['#e9bd4c','#d9a536','#f4d47a','#c48f2a','#ffe9a6']
 board(g,()=>{
  const b=brush(g);b.rect(0,0,512,512,'#5b3d17')
  for(let y=3.5;y<512;y+=7)for(let x=3.5;x<512;x+=7){const c=at(x,y),isGold=c[0]>200&&c[1]>150&&c[2]<90;chip(x+(R()-.5),y+(R()-.5),7,(R()-.5)*.22,isGold?gold[Math.floor(R()*5)]:tone(c,R,34))}
  // Rings of light around the head, each stone turned to the centre.
  b.oval(cx,cy,92,92,'#5b3d17')
  for(let r=90,k=0;r>4;r-=7,k++){const n=Math.floor(6.283*r/7),set=k<1?['#8d2338','#a93045']:k<2?['#fff3cf','#f2e2b0']:k===6?['#2b7f86','#3a9aa0']:gold;for(let j=0;j<n;j++){const t=j*6.283/n;chip(cx+r*Math.cos(t),cy+r*Math.sin(t),7,t,k===4&&j%5<2?'#b5303c':set[Math.floor(R()*set.length)])}}
  // Gold hatching on the robe.
  for(const e of [-1,1])for(let k=0;k<7;k++){let x=cx+e*(52+k*7),y=290+k*16;for(let j=0;j<12+k;j++){chip(x,y,5.4,0,gold[j%5]);x+=e*(j<5?1.6:.5);y+=6.4;if(y>446)break}}
  b.shape('M282 176C278 120 296 98 320 98S362 120 358 176C356 214 338 246 320 248C302 246 284 214 282 176Z','#6a3b22')
  for(let y=102;y<246;y+=5)for(let x=282;x<360;x+=5){const q=((x-320)/37)**2+((y-172)/74)**2;if(q<1){const hair=y<128+Math.abs(x-320)*.5||q>.86&&y<200,side=(x-320)/37;chip(x,y,5,0,tone(hair?[92,52,30]:side>.45?[190,130,86]:Math.abs(side)<.18?[250,222,176]:[230,184,132],R,20))}}
  for(const e of [-1,1]){b.oval(cx+e*15,168,11,8,'#fff6df');b.oval(cx+e*14,168,6,7,'#2a160d');b.line(`M${cx+e*4} 158Q${cx+e*16} 146 ${cx+e*30} 158`,'#4a2514',4);b.line(`M${cx+e*5} 178Q${cx+e*16} 184 ${cx+e*26} 176`,'#a9683f',2.4)}
  b.line('M318 160V198Q314 206 322 207Q329 206 326 199','#8a4a2a',3);b.line('M310 221Q320 226 331 221','#a02f30',4.4)
  // Raised hand and a book with a small fish on the cover.
  b.shape('M236 352Q230 322 240 300L247 272Q252 268 254 275L252 296L260 268Q266 265 266 273L262 298L272 280Q278 280 276 287L268 318Q268 340 262 354Z','#e8b987');folds(b,['M252 296L247 312','M262 298L258 314'],'#a9683f',2)
  b.shape('M350 326H412V404H350Z','#8d2338');b.line('M350 326H412V404H350Z','#f4d47a',5);b.shape('M360 366Q376 350 392 364L402 354V378L392 368Q376 382 360 366Z','#ffe9a6');b.oval(369,364,2,2,'#4a1420')
  b.shape('M348 392Q336 376 346 362Q356 358 360 372L364 392Z','#e8b987')
 })
 brush(g).eye('#fff3d0','#2b7f86','#4a2514','#8d2338')
}

function romanesque(g,R){
 const P=Math.PI
 board(g,()=>{
  const b=brush(g),stone=['#d3b98d','#c6a978','#dcc59c','#bd9d6c','#cdb083']
  // Thick wall of squared blocks.
  b.rect(0,0,512,512,'#8a6c45');for(let y=0,r=0;y<512;y+=34,r++)for(let x=-(r%2)*30;x<512;x+=62){b.rect(x+1.5,y+1.5,59,31,b.lin(x,y,x+20,y+34,stone[Math.floor(R()*5)],stone[Math.floor(R()*5)],'#a98a5c'));b.line(`M${x+3} ${y+3}H${x+58}`,'#f0deb855',2)}
  g.save();g.translate(0,44)
  // Two deep round arches. Inside, a darker second row repeats them.
  for(const x of [186,454]){
   b.shape(`M${x-78} 512V150A78 78 0 0 1 ${x+78} 150V512Z`,b.lin(x-78,0,x+78,0,'#2c1f15','#4b3726','#6a5036'))
   b.shape(`M${x-40} 512V236A34 34 0 0 1 ${x+28} 236V512Z`,b.lin(0,200,0,512,'#e8cf96','#c9a767','#8f7146'));b.line(`M${x-40} 512V236A34 34 0 0 1 ${x+28} 236V512`,'#8c6d46',9)
   for(let ring=0;ring<2;ring++){const r0=80+ring*24,n=11+ring*2;for(let k=0;k<n;k++){const a=P+k*P/n,c=P+(k+1)*P/n-.02,p=(r,t)=>`${x+r*Math.cos(t)} ${150+r*Math.sin(t)}`
    b.shape(`M${p(r0,a)}A${r0} ${r0} 0 0 1 ${p(r0,c)}L${p(r0+22,c)}A${r0+22} ${r0+22} 0 0 0 ${p(r0+22,a)}Z`,ring?(k%2?'#b4623f':'#e2cfa6'):(k%2?'#d8bf92':'#c0a070'));b.line(`M${p(r0+2,a)}L${p(r0+20,a)}`,'#5b432a',1.8)
    if(!ring){const m=(a+c)/2,X=x+(r0+11)*Math.cos(m),Y=150+(r0+11)*Math.sin(m);b.oval(X+1.4,Y+1.6,6.4,6.4,'#6a4e30');b.oval(X,Y,5.6,5.6,'#ead6ae')}}}
  }
  // Column, carved capital and abacus stand forward of the wall.
  b.mist('M262 150H392V512H270Z','#1d130caa',16)
  b.rect(286,300,68,212,b.lin(286,0,354,0,'#7a5d3a','#e6d0a2','#cbae7c','#5f4629'));for(let y=300;y<512;y+=26)b.line(`M288 ${y+20}L352 ${y-8}`,'#7a5d3a88',4)
  b.rect(276,288,88,16,b.lin(276,0,364,0,'#8f7146','#f0dcb0','#6f5434'))
  b.shape('M236 162H404L362 290H278Z',b.lin(236,0,404,0,'#8c6c44','#dcc394','#b99766','#6b5030'))
  b.rect(226,132,188,32,b.lin(226,0,414,0,'#a58558','#f0ddb2','#8a6a42'));for(let x=236;x<410;x+=18){b.shape(`M${x} 159L${x+8} 138L${x+16} 159Z`,'#7a5c38');b.line(`M${x} 158L${x+8} 138`,'#fff0c8',2)}
  // Relief: every carved form gets a shadow, a body and a lit edge.
  const carve=(d,w)=>{g.save();g.translate(2.6,3);w?b.line(d,'#4a3420',w+1.5):b.shape(d,'#4a3420');g.restore();w?b.line(d,'#d9bf8e',w):b.shape(d,b.lin(240,160,400,290,'#ead5a8','#c6a674','#a18254'));g.save();g.translate(-.8,-1);b.line(d,'#fff0cb99',w?w*.25:1.4);g.restore()}
  const beast=()=>{ // Lion with a curling tail.
   carve('M334 206C346 192 372 190 384 202C392 214 388 236 380 246L384 268H372L366 246C356 250 350 250 344 246L340 270H328L330 240C326 228 328 214 334 206Z')
   carve('M386 210C404 196 398 172 382 176C372 180 376 192 384 190',5)
   carve('M322 176C332 168 350 172 354 186C356 200 348 210 336 210C326 210 318 202 312 204L310 192C314 186 316 180 322 176Z')
   for(let k=0;k<3;k++)carve(`M${348+k%2*4} ${178+k*7}Q${360} ${180+k*7} ${362} ${188+k*7}`,3)
   b.oval(326,187,2.6,2.6,'#2c1c10');b.line('M312 200L322 199','#4a3420',2)}
  const placed=()=>{g.save();g.translate(330,214);g.scale(.9,.96);g.translate(-312,-214);beast();g.restore()};placed();g.save();g.translate(640,0);g.scale(-1,1);placed();g.restore()
  carve('M320 288V236',5);for(const e of [-1,1])for(let k=0;k<3;k++)carve(`M320 ${284-k*15}Q${320+e*(12+k*2)} ${280-k*15} ${320+e*(16+k)} ${264-k*15}Q${320+e*6} ${266-k*15} 320 ${280-k*15}Z`)
  g.restore()
  // Leaf frieze running round the jar.
  for(const y of [8,470]){b.rect(0,y,512,30,'#96754a');for(let x=4;x<520;x+=30){b.line(`M${x} ${y+26}Q${x+15} ${y-12} ${x+30} ${y+26}`,'#5b4028',4);b.line(`M${x-1} ${y+25}Q${x+14} ${y-13} ${x+29} ${y+25}`,'#ecd7aa',2);b.shape(`M${x+15} ${y+27}Q${x+5} ${y+17} ${x+15} ${y+9}Q${x+25} ${y+17} ${x+15} ${y+27}Z`,'#b4623f')}}
  for(let k=0;k<2600;k++)b.rect(R()*512,R()*512,1+R()*2.4,1+R()*1.4,R()<.5?'#fff2cf26':'#3a281626')
 })
 brush(g).eye('#f2e3c0','#8a5a34','#3d2a1a','#6a3a24')
}

function earlyRenaissance(g,R){
 const vx=322,vy=212
 board(g,()=>{
  const b=brush(g),to=(x,y,t)=>[vx+(x-vx)*t,vy+(y-vy)*t],q=(...p)=>'M'+p.map(v=>v.map(n=>n.toFixed(1)).join(' ')).join('L')+'Z'
  b.rect(0,0,512,512,b.lin(0,0,0,220,'#4f86bb','#a9cbdc','#f0e4c4'))
  b.shape(`M190 ${vy}Q240 176 286 196T360 184T452 ${vy}Z`,'#8aa585');b.shape(`M210 ${vy}Q280 194 330 204T440 ${vy}Z`,'#5f8465')
  // Pavement: rows close up toward one point.
  b.rect(0,vy,512,300,'#e9d2a4');const row=k=>1/(1+k*.42),W=78
  for(let k=0;k<16;k++)for(let c=-9;c<9;c++)if((k+c)%2===0){const a=row(k)*1.02,z=row(k+1)*1.02;b.shape(q(to(vx+c*W,512,a),to(vx+(c+1)*W,512,a),to(vx+(c+1)*W,512,z),to(vx+c*W,512,z)),k%4<2?'#b65f43':'#c67a55')}
  // Side arcades shrink by the same rule.
  for(const e of [-1,1]){
   const X=vx+e*232,face=(t,y)=>to(X,y,t),near=1.12,far=.2
   b.shape(q(face(near,-120),face(far,-120),face(far,512),face(near,512)),e<0?b.lin(100,0,vx,0,'#e7c9a0','#f6e7c8'):b.lin(vx,0,512,0,'#d9b98e','#a97f5a'))
   const cut=[1.12,.78,.56,.42,.325,.258,.2]
   for(let k=0;k<6;k++){const a=cut[k]*.97,z=cut[k+1]*1.05,m=(a+z)/2,[x0]=face(a,0),[x1]=face(z,0)
    const top=t=>face(t,92)[1],bot=t=>face(t,512)[1]
    b.shape(`M${x0} ${bot(a)}V${top(a)}C${x0} ${face(a,10)[1]} ${x1} ${face(z,10)[1]} ${x1} ${top(z)}V${bot(z)}Z`,e<0?'#5d4a4c':'#46363a')
    b.line(`M${x0} ${top(a)}C${x0} ${face(a,10)[1]} ${x1} ${face(z,10)[1]} ${x1} ${top(z)}`,'#fff4d8',5*m)
    const p=cut[k+1],[cx]=face(p,0);b.rect(cx-9*p,top(p),18*p,bot(p)-top(p),b.lin(cx-9*p,0,cx+9*p,0,'#fffaf0','#c9b18c'));b.rect(cx-14*p,top(p)-7*p,28*p,9*p,'#f7e9ca');b.oval(cx,face(p,-44)[1],17*p,20*p,'#4a78a8');b.oval(cx,face(p,-44)[1],10*p,12*p,'#f7e9ca')}
   for(const y of [-20,-84])b.line('M'+face(near,y).join(' ')+'L'+face(far,y).join(' '),'#a9553c',5)
  }
  // Round temple exactly at the vanishing point.
  b.rect(284,204,78,7,'#f7ecd2');b.rect(290,160,66,46,b.lin(290,0,356,0,'#fff6e2','#c7a98a'));for(let k=0;k<5;k++)b.rect(294+k*13,166,5,40,k%2?'#5d4a4c':'#8a6d62');b.rect(286,154,74,7,'#f7ecd2');b.shape('M292 154Q296 116 323 112Q350 116 354 154Z',b.lin(292,0,354,0,'#d9795a','#a9432f','#7d3024'));b.line('M323 112V98','#d9a93f',3)
  // Fallen lances point the same way.
  for(const [x,y,a,z,c] of [[140,470,1,.62,'#e8e0cf'],[250,512,1,.7,'#c23b32'],[420,500,1,.66,'#e8e0cf'],[486,430,1,.7,'#35628f']]){const p=to(x,y,a),r=to(x,y,z);b.line(`M${p.join(' ')}L${r.join(' ')}`,'#4a2f20',5.4);b.line(`M${p[0]} ${p[1]-1}L${r[0]} ${r[1]-1}`,c,3.2)}
  // Citizens keep their eyes on the horizon, so only their feet move.
  const person=(x,h,dir,o)=>{const y=vy-4+h*.93;b.oval(x+h*.08,y,h*.24,h*.035,'#4a2c1e66');at2(x,y,h/200,()=>{
   for(const e of [-13,13]){limb(g,[e,-84,e*1.1,-6],15,o.leg);b.oval(e*1.1-dir*-6,-3,12,5,'#3a2219')}
   b.shape('M-34 -72Q-42 -130 -24 -160H24Q42 -130 36 -72Q0 -60 -34 -72Z',b.lin(-38,0,38,0,...o.coat));folds(b,['M-16 -154Q-22 -110 -20 -70','M0 -150V-66','M16 -154Q22 -110 20 -70'],o.coat[2],3);b.line('M-31 -112H31','#e7c25a',5)
   limb(g,o.up?[dir*22,-150,dir*46,-128,dir*62,-158]:[dir*22,-150,dir*38,-122,dir*28,-96],15,o.coat);limb(g,[-dir*24,-150,-dir*36,-120,-dir*30,-92],15,o.coat);b.oval(o.up?dir*63:dir*27,o.up?-164:-92,7,7,flesh[1])
   b.rect(-7,-172,14,16,flesh[2]);bust(b,0,-184,18,dir,{hair:o.hair});if(o.hat){b.oval(0,-198,25,9,o.hat);b.oval(-dir*3,-204,17,11,o.hat)}})}
  const at2=(x,y,s,f)=>{g.save();g.translate(x,y);g.scale(s,s);f();g.restore()}
  const red=['#f0705a','#c0352f','#7a1c20'],blu=['#6fa2d0','#2f5f9c','#1b376a'],grn=['#8fb77c','#4a7d50','#28503a'],och=['#f6d27a','#d59a35','#8e5d1e'],wh=['#fffaf0','#e3d3b8','#a58d70']
  person(300,52,1,{coat:blu,leg:red});person(352,58,-1,{coat:och,leg:blu});person(262,96,1,{coat:grn,leg:wh,hat:'#a02c2c'});person(394,122,-1,{coat:red,leg:blu,hat:'#27304f'});person(196,196,1,{coat:red,leg:wh,up:1,hat:'#2f5f9c'});person(448,216,-1,{coat:blu,leg:red,up:1,hair:'#a5702e'})
 })
 brush(g).eye('#fff6de','#35628f','#4a2f20','#b04a34')
}

function rococo(g,R){
 const at=study((h,b)=>{
  b.rect(0,0,512,512,b.lin(0,0,300,512,'#bfe0e2','#e8efd6','#f6dfc9','#b9d3b0'))
  b.oval(330,150,170,130,b.rad(330,150,170,'#fff8e2','#fbe7cfcc','#fbe7cf00'))
  for(let k=0;k<34;k++){const x=R()*512,y=300+R()*212;b.oval(x,y,40+R()*40,24+R()*22,['#9cc3a0','#7fb096','#b9d2a2','#86b5a8'][k%4])}
  // Leaning tree on the right only: the balance is never symmetrical.
  b.shape('M512 512H410Q446 380 424 270Q410 170 452 60L512 0Z',b.lin(400,0,512,0,'#a98a76','#77604f','#5b4c45'));b.line('M440 150Q360 70 236 58','#80695a',18);b.line('M300 62Q240 40 180 62','#80695a',9)
  for(let k=0;k<70;k++){const t=R(),x=140+t*380,y=30+R()*70-Math.sin(t*3)*18+t*20;b.oval(x,y,26+R()*24,15+R()*14,['#7fb79c','#9ccaa6','#5f9c8c','#c4dba8','#f3dbb4'][k%5])}
  for(let k=0;k<24;k++)b.oval(440+R()*80,120+R()*210,22+R()*20,16+R()*12,['#6fa892','#8fc0a0','#b7d4a2'][k%3])
  // Distant balustrade and urn.
  b.rect(130,300,170,10,'#f2e6d2');for(let x=136;x<298;x+=16)b.oval(x,318,4.5,12,'#e7d6bf');b.rect(130,330,170,8,'#dcc8ae');b.shape('M158 300Q146 270 158 262H188Q200 270 188 300Z','#f7ecd9')
 })
 board(g,()=>{
  const b=brush(g);b.rect(0,0,512,512,'#dbe6cf')
  strokes(g,R,at,5200,{len:13,w:6,noise:26,spread:2.4,dir:(x,y)=>y<130?.6:-.5})
  for(let k=0;k<900;k++){const x=130+R()*385,y=20+R()*105;dab(g,x,y,7,4,R()*3,['#e4f0c2','#5c9a88','#fff3cf','#a5d0ae'][k%4])}
  // Swing: ropes, seat, and a figure flying forward in clouds of silk.
  g.save();g.translate(368,58);g.rotate(.3);g.scale(1.12,1.12);g.translate(-326,-70)
  b.line('M300 62L258 268M352 74L330 282','#f6e2b0',4.4);b.line('M301 62L259 268M353 74L331 282','#b98a5a',1.6)
  b.mist('M170 380Q260 420 400 380Q300 450 170 380Z','#4f7f6e88',14)
  b.shape('M240 266L346 284L344 296L238 278Z','#c79a5f')
  limb(g,[250,304,212,322,176,306],10,['#fffdf6','#f7dfd0','#cfa28e']);b.shape('M180 300Q164 290 154 296Q156 310 180 314Z','#7fc0c4');limb(g,[262,320,226,346,194,344],10,['#fffdf6','#f7dfd0','#cfa28e']);b.shape('M198 338Q182 332 172 340Q176 352 198 352Z','#7fc0c4')
  const silk=b.lin(180,230,380,360,'#fff4f2','#fbc4cd','#f08fa6','#c95f82')
  b.shape('M282 228C258 246 232 262 214 288C202 312 226 332 250 322C262 348 298 350 314 332C334 358 372 354 384 330C412 330 426 300 408 280C388 254 340 238 306 228Z',silk)
  folds(b,['M290 236C264 262 242 286 238 316','M296 238C284 276 282 306 290 336','M302 238C318 272 334 306 344 340','M308 236C346 258 378 284 396 312'],'#b95177',3.6);folds(b,['M294 240C272 270 258 296 258 324','M300 240C304 280 310 310 318 330','M306 238C336 266 360 296 372 330'],'#fffaf6',4)
  for(const [x,y] of [[212,300],[230,322],[252,326],[270,340],[292,342],[312,334],[334,346],[358,346],[380,334],[402,318],[412,296]]){b.oval(x,y,12,8,'#fff7f0');b.oval(x+2,y+2,7,4,'#f6c3cf')}
  b.shape('M280 232Q268 198 282 180Q300 172 314 184Q322 208 308 238Z',b.lin(270,0,318,0,'#ffe9ec','#f59db2','#cf6687'));for(let k=0;k<4;k++)b.shape(`M296 ${190+k*11}l-9 -4v8zM296 ${190+k*11}l9 -4v8z`,'#8fd0cf')
  limb(g,[284,188,262,204,282,172],9,flesh);limb(g,[312,190,336,190,344,166],9,flesh);b.oval(268,200,9,7,'#fff7f0');b.oval(326,192,9,7,'#fff7f0')
  b.rect(291,166,11,18,'#eebd98');bust(b,294,154,15,-1,{hair:'#d9b98a',skin:['#ffeedd','#f3c3a4','#c98c74']});b.oval(285,159,4,3,'#ef8f8f99');b.oval(300,137,14,10,'#e6cda2');b.oval(309,146,8,11,'#d9b98a');b.shape('M286 138Q268 122 306 122Q330 126 318 140Z','#8fd0cf');b.oval(304,128,6,5,'#f27f9b')
  g.restore()
  // Flowers climb one side in a long C-curve.
  const bloom=(x,y,r,c)=>{for(let k=0;k<9;k++){const t=k*.7+R();b.oval(x+Math.cos(t)*r*(.75-k*.06),y+Math.sin(t)*r*(.7-k*.05),r*.5,r*.4,c[k%3],t)}b.oval(x,y,r*.28,r*.24,c[2])}
  const pk=['#f9b8c6','#fff0ee','#e8718f'],cr=['#fff4d6','#fbdca0','#f0b25c'],lv=['#d8c8ea','#f3ecfa','#a88cc9']
  for(let k=0;k<54;k++){const t=k/53,x=140+Math.pow(t,1.5)*350+(R()-.5)*34,y=424-Math.sin(t*3.1)*18+(t>.8?-(t-.8)*620:0)+(R()-.5)*44;b.shape(`M${x} ${y}q18 -20 34 -6q-14 16 -34 6Z`,['#5c9a7c','#8fbd8a'][k%2]);bloom(x,y,9+R()*13,[pk,cr,pk,lv][k%4])}
  // Gilt rocaille scrolls.
  const scroll=d=>{b.line(d,'#8a5f25',9);b.line(d,'#e9c266',6);b.line(d,'#fff3c4',2)}
  scroll('M138 462C116 384 182 360 190 406C192 432 164 434 168 414');scroll('M190 406C214 462 290 470 330 440C354 420 336 398 322 412');scroll('M486 250C444 222 446 164 480 160C502 160 500 190 484 188');scroll('M486 250C516 280 512 330 480 338C462 340 462 316 476 316');scroll('M138 100C142 60 196 50 200 82C200 100 180 100 182 88')
  for(let k=0;k<26;k++)b.oval(150+R()*340,130+R()*260,3.2,2.2,pk[k%3],R()*3)
 })
 brush(g).eye('#fffaf2','#7fc0c4','#8a5f5b','#d9718c')
}

function neoclassical(g,R){
 board(g,()=>{
  const b=brush(g)
  b.rect(0,0,512,512,b.lin(0,0,0,430,'#8d8071','#b7a68f'))
  // Three arches on plain columns, one for each group.
  for(const x of [186,318,450]){b.shape(`M${x-52} 372V150A52 58 0 0 1 ${x+52} 150V372Z`,b.lin(x-52,0,x+52,0,'#1d1a1b','#38312e','#4b423b'));b.line(`M${x-52} 150A52 58 0 0 1 ${x+52} 150`,'#d8cab1',9);b.line(`M${x-46} 150A46 52 0 0 1 ${x+46} 150`,'#756959',2.5);b.shape(`M${x-9} 84H${x+9}L${x+6} 104H${x-6}Z`,'#e4d8c0')}
  b.rect(120,60,392,8,'#d8cab1');b.rect(120,70,392,3,'#6d6153')
  for(const x of [128,252,384,512]){b.rect(x-14,160,28,212,b.lin(x-14,0,x+14,0,'#8d7f6c','#efe5d0','#b9a98f','#665a4b'));for(const k of [-7,0,7])b.line(`M${x+k} 166V366`,'#6d615340',2);b.rect(x-19,146,38,14,b.lin(x-19,0,x+19,0,'#a69780','#f4ebd8','#7d705e'));b.rect(x-19,364,38,12,'#a89983')}
  b.rect(0,376,512,136,b.lin(0,376,0,512,'#a5927a','#6d5c4b'));for(let k=-6;k<10;k++)b.line(`M${318+k*34} 376L${318+k*120} 512`,'#4b3e3366',2.4);for(const y of [392,418,458])b.line(`M0 ${y}H512`,'#4b3e3355',2.4)
  b.mist('M120 60L330 60L512 512H250Z','#fff2d233',30)
  const red=['#e8604a','#b52f28','#66161a'],white=['#fffaf0','#ddd2c0','#94887a'],blue=['#7f9fc0','#41648c','#223a58'],ochre=['#e9c47a','#b98a3c','#6f4c1c'],bronze=['#f0d08a','#a8792f','#4a3112']
  // Warriors stride in step. One straight line runs from heel to hand.
  const warrior=(x,y,s,o)=>{g.save();g.translate(x,y);g.scale(s,s)
   b.oval(4,3,66,7,'#2b201988');limb(g,[-8,-104,-34,-56,-50,-4],17,flesh);limb(g,[10,-104,40,-60,38,-4],18,flesh);b.shape('M-62 -6H-38V3H-64Z','#5a3a22');b.shape('M28 -6H58V3H28Z','#5a3a22');for(const y of [-22,-34])b.line(`M31 ${y}L47 ${y+3}`,'#5a3a22',2.4)
   if(o.cloak){b.shape('M-20 -196C-56 -172 -66 -110 -72 -48C-54 -60 -40 -58 -30 -72C-20 -110 -6 -150 6 -190Z',b.lin(-70,0,6,0,...o.cloak));folds(b,['M-22 -184C-46 -148 -52 -100 -58 -62','M-10 -184C-30 -142 -36 -106 -42 -68'],o.cloak[2],3)}
   b.shape('M-27 -120Q-36 -92 -34 -76Q0 -62 34 -80Q34 -98 26 -120Z',b.lin(-34,0,34,0,...o.tunic));folds(b,['M-20 -114L-24 -76','M-7 -114L-8 -70','M7 -114L9 -72','M19 -114L23 -78'],o.tunic[2],2.6)
   b.shape('M-24 -192Q-32 -156 -26 -116Q0 -108 26 -116Q32 -156 24 -192Q0 -202 -24 -192Z',b.lin(-28,0,30,0,...bronze));b.line('M-18 -166Q-8 -154 0 -164Q8 -154 18 -166M0 -164V-124M-12 -140H12','#5a3b12',2.4);b.line('M-26 -118Q0 -110 26 -118','#5a1a18',6)
   limb(g,[-16,-184,-36,-154,-22,-130],13,flesh);limb(g,[16,-186,58,-200,100,-214],13,flesh);b.oval(106,-216,9,5,flesh[0],-.2)
   b.rect(-6,-206,12,14,flesh[2]);bust(b,2,-220,16,1);b.shape('M-16 -218Q-18 -244 4 -244Q20 -242 20 -226L8 -228L4 -214L-4 -212L-6 -200L-14 -202Z',b.lin(-16,0,20,0,...bronze));b.shape('M-20 -214Q-34 -262 8 -258Q18 -256 16 -246Q-10 -248 -12 -214Z',o.crest);g.restore()}
  warrior(230,420,.86,{tunic:white,cloak:blue,crest:'#8d2320'});warrior(198,434,.93,{tunic:ochre,crest:'#35507a'});warrior(166,450,1.02,{tunic:white,cloak:red,crest:'#a92a24'})
  // The elder holds up the laurel wreath they swear on.
  g.save();g.translate(392,444);g.scale(1.08,1.08);b.oval(4,3,50,7,'#2b201988')
  b.shape('M-26 -188Q-44 -120 -36 -8Q-10 4 34 -4Q44 -110 26 -188Q0 -200 -26 -188Z',b.lin(-40,0,42,0,...white));b.shape('M-26 -188Q-6 -120 36 -86L38 -30Q-22 -72 -36 -140Z',b.lin(-36,0,38,0,...red));folds(b,['M-22 -170Q0 -110 36 -72','M-28 -150Q-6 -92 36 -50'],red[2],3.4);folds(b,['M-26 -90Q-30 -50 -26 -10','M-10 -74Q-12 -40 -8 -4','M8 -60Q8 -30 12 -4','M24 -46Q26 -20 28 -6'],white[2],3)
  limb(g,[-18,-180,-44,-194,-62,-212],13,flesh);limb(g,[18,-180,40,-160,34,-134],13,flesh);b.rect(-6,-202,12,14,flesh[2]);bust(b,-1,-216,16,-1,{hair:'#cfc8bd',beard:'#ddd6ca'});g.restore()
  for(let k=0;k<22;k++){const t=k*.2856,x=322+22*Math.cos(t),y=212+24*Math.sin(t);b.oval(x,y,8.5,3.6,k%2?'#7f9a4c':'#a9bd6a',t+1.9)}b.oval(322,236,4,4,'#d9a93f')
  // Two mourning women close the scene with soft curves.
  const seated=(x,y,s,c,v)=>{g.save();g.translate(x,y);g.scale(s,s);b.oval(6,4,56,7,'#2b201988');b.shape('M-20 -112C-46 -84 -54 -40 -50 0H54C58 -30 44 -54 20 -62C28 -84 22 -108 4 -118Z',b.lin(-50,0,54,0,...c));folds(b,['M-14 -100C-34 -66 -38 -30 -36 -4','M0 -96C-12 -60 -12 -30 -8 -4','M10 -66C26 -44 28 -20 26 -4','M18 -60C40 -44 44 -20 42 -4'],c[2],3);limb(g,[10,-104,26,-80,-4,-114],10,flesh);bust(b,-12,-124,14,-1,{hair:'#5a3a22'});b.shape('M-8 -140Q12 -138 12 -112Q8 -92 -2 -96Q4 -120 -10 -132Z',v);g.restore()}
  seated(482,440,.94,ochre,'#efe6d4');seated(456,458,.86,white,'#7f9fc0')
 })
 brush(g).eye('#f7efdf','#41648c','#33291f','#7a4632')
}

function romanticism(g,R){
 const at=study((h,b)=>{
  b.rect(0,0,512,512,b.lin(120,0,512,300,'#59636c','#c79a5a','#f4cf82','#6b5c52'))
  for(let k=0;k<44;k++){const x=R()*512,y=R()*330;b.oval(x,y,40+R()*56,22+R()*30,['#3e454f99','#8c7a6699','#e8c27e88','#59524f99','#2b303899'][k%5],-.5)}
  b.oval(330,150,120,110,b.rad(330,150,120,'#ffeab0','#f9cf7acc','#f9cf7a00'))
  b.shape('M0 512V452Q150 430 236 368Q330 300 396 306Q470 330 512 420V512Z',b.lin(0,300,0,512,'#6b4c30','#33241a','#17110e'))
  for(let k=0;k<26;k++){const x=130+R()*390,y=390+R()*110;b.shape(`M${x} ${y}l${20+R()*36} ${-14-R()*14}l${14} ${12}l${-20-R()*30} ${16}Z`,['#7d5a38','#4a3322','#a07845','#241913'][k%4])}
 })
 board(g,()=>{
  const b=brush(g);strokes(g,R,at,6500,{len:24,w:8,noise:30,spread:.8,dir:(x,y)=>y<330?-.55+.5*Math.sin(x*.012+y*.02):-.6})
  const man=(x,y,s,o)=>{g.save();g.translate(x,y);g.rotate(o.tilt||0);g.scale(s,s);const c=o.coat
   limb(g,[-6,-84,-26,-46,-38,-2],15,o.leg);limb(g,[8,-84,32,-52,26,-4],15,o.leg)
   b.shape('M-22 -146Q-34 -108 -28 -76Q0 -66 28 -78Q34 -112 20 -146Q0 -156 -22 -146Z',b.lin(-30,0,30,0,...c));folds(b,['M-10 -140Q-16 -110 -14 -78','M8 -140Q14 -112 12 -78'],c[2],3)
   if(o.sash)b.line('M-27 -88Q0 -76 28 -90','#b5302a',7)
   limb(g,o.back||[-18,-138,-40,-116,-34,-90],12,c);limb(g,o.arm,12,c);const n=o.arm.length;b.oval(o.arm[n-2],o.arm[n-1],7,6,flesh[1])
   b.rect(-5,-158,11,14,flesh[2]);bust(b,2,-170,14,o.dir??1,{hair:o.hair});if(o.hat){b.oval(1,-180,21,5,o.hat,-.15);b.rect(-11,-202,24,22,o.hat)}if(o.cap){b.shape('M-14 -174Q-16 -194 6 -192Q18 -190 16 -178Z',o.cap)}g.restore()}
  const dark=['#8a7460','#4a3a30','#1f1714'],lin2=['#fff1cf','#d8b98a','#7e6040'],navy=['#6d86a0','#34475f','#161f30'],rust=['#d98a55','#8f4a2c','#3f1d14'],brown=['#a98058','#664629','#2b1c12']
  // Crowd climbs from the shadow toward the flag.
  for(const [x,y,s,c] of [[150,420,.8,dark],[176,404,.76,navy],[470,398,.78,dark],[494,420,.86,brown]])man(x,y,s,{coat:c,leg:c,arm:[16,-138,34,-160,44,-188],tilt:.12})
  for(const [x,y,X,Y] of [[182,300,214,206],[152,320,164,214],[508,300,486,204]]){b.line(`M${x} ${y}L${X} ${Y}`,'#1b1512',5);b.line(`M${x-1} ${y}L${X-1} ${Y}`,'#cdb48a',1.6)}
  b.mist('M130 330Q230 280 330 320T512 300V360Q330 380 130 372Z','#d9b27a55',24)
  man(228,424,1.02,{coat:navy,leg:brown,arm:[16,-138,48,-156,74,-186],hat:'#1a1716',tilt:.2,sash:1});man(432,404,1,{coat:rust,leg:dark,arm:[16,-138,30,-168,18,-204],cap:'#b5302a',tilt:-.12,dir:-1})
  // The leader: a teacher in a wind-torn cloak, lit from behind.
  g.save();g.translate(330,376);g.rotate(.12);g.scale(1.14,1.14)
  b.shape('M-18 -140C-70 -128 -96 -84 -120 -92C-104 -64 -72 -54 -46 -60C-60 -40 -80 -36 -92 -40C-68 -14 -30 -26 -14 -60Z',b.lin(-120,0,0,0,'#7a1d1b','#cf4a32','#f08a56'));folds(b,['M-22 -130C-60 -112 -80 -84 -104 -84','M-18 -110C-44 -84 -64 -66 -80 -44'],'#5a1414',3)
  limb(g,[-6,-78,-20,-40,-44,-6],15,['#e9cf9a','#a5814f','#4d3621']);limb(g,[8,-78,32,-52,34,-8],16,['#e9cf9a','#a5814f','#4d3621'])
  b.shape('M-22 -146Q-32 -104 -30 -62Q2 -46 34 -64Q34 -110 20 -146Q0 -156 -22 -146Z',b.lin(-30,0,34,0,...lin2));folds(b,['M-12 -140Q-18 -96 -16 -58','M2 -140Q0 -96 4 -54','M14 -140Q22 -100 22 -60'],lin2[2],3);b.line('M-28 -92Q2 -80 31 -94','#34475f',8)
  limb(g,[-16,-138,-38,-112,-22,-90],12,lin2);limb(g,[16,-138,38,-166,42,-196],13,lin2);b.oval(43,-202,8,8,flesh[0]);b.rect(-5,-160,11,16,flesh[1]);bust(b,2,-172,15,1,{hair:'#4a2c1a'});b.shape('M-8 -186Q-34 -190 -44 -172Q-26 -176 -12 -164Z','#4a2c1a');g.restore()
  // Tricolour rides the same diagonal above the smoke.
  b.line('M372 196L424 24','#2a1b12',8);b.line('M370 194L422 24','#d0a566',3)
  g.save();g.translate(0,0)
  const cols=[['#16284e','#3a67a8','#1f3d72','#5b86bf'],['#cfc2a4','#fffaf0','#c9b997','#fff6e2'],['#7a1a1a','#d8402f','#9a2422','#ef6a4a']]
  const flag=(q0,q1,c)=>{let d='';const f=(q,e)=>[418-q*210+e*-26,34+e*84+14*Math.sin(q*7)+q*(e?26:-4)];for(let k=0;k<=8;k++)d+=(d?'L':'M')+f(q0+(q1-q0)*k/8,0).join(' ');for(let k=8;k>=0;k--)d+='L'+f(q0+(q1-q0)*k/8,1).join(' ');b.shape(d+'Z',b.lin(418-q1*190-20,0,418-q0*190,0,...c))}
  flag(0,.35,cols[0]);flag(.33,.68,cols[1]);flag(.66,1,cols[2]);g.restore()
  // Last strokes: smoke across the feet, sparks, scratches of light.
  for(let k=0;k<420;k++){const x=120+R()*400,y=330+(R()+R()-1)*46+Math.sin(x*.02)*14;dab(g,x,y,18+R()*26,5+R()*6,-.35+R()*.5,['#e8c88c33','#b79a7a30','#6e5c5038','#fff0c82a'][k%4])}
  for(let k=0;k<130;k++)dab(g,130+R()*380,430+R()*80,14+R()*22,4+R()*4,-.6+R()*.3,['#14100dcc','#4a3322','#8a6238'][k%3])
 })
 brush(g).eye('#f3e3bd','#a9552c','#221713','#b5402c')
}

function realism(g,R){
 const at=study((h,b)=>{
  b.rect(0,0,512,512,b.lin(0,0,0,200,'#a9a99c','#c9c2a6','#d8cba2'))
  for(let k=0;k<18;k++)b.oval(R()*512,20+R()*110,60+R()*50,10+R()*10,['#8f918a77','#e2d9b877','#b5b09a77'][k%3])
  // Limestone bluff and ploughed field, seen at eye level.
  b.shape('M0 196V150L70 142L150 150L214 176L300 186L370 160L392 138L512 130V200Z','#b9a987');b.shape('M0 150L70 142L150 150L150 172L0 176ZM392 138L512 130V176L400 180Z','#efe3bd');b.shape('M0 192Q250 174 512 190V240H0Z','#7d7a4e')
  b.rect(0,214,512,300,b.lin(0,214,0,512,'#8f7443','#6e532f','#453220'))
  for(let k=0;k<20;k++)b.line(`M${-300+k*62} 512Q${60+k*24} 330 ${150+k*13} 216`,k%2?'#5a4227':'#8a6b3e',k%2?7:4)
 })
 board(g,()=>{
  const b=brush(g);b.rect(0,0,512,214,'#c6bf9f');b.rect(0,214,512,300,'#7d6a45')
  strokes(g,R,at,6400,{len:17,w:8,noise:22,spread:.5,dir:(x,y)=>y<214?.05:-.9+(x-320)*.0012})
  const wool=['#6f665a','#3f3a34','#1d1a18'],linen=['#e9dfc6','#bba98a','#6e5f49'],blue=['#8193a0','#4b5c6b','#252f3a'],earth=['#a98457','#6f5230','#352415'],rust=['#a86a4c','#6f3c2a','#341a13']
  const shadow=(x,y,w)=>b.oval(x+w*.4,y,w,6,'#1f150d88')
  const face=(x,y,r,d,o)=>bust(b,x,y,r,d,{skin:['#e9bd92','#b98058','#6d432b'],...o})
  const skirt=(x,y,s,c,ap)=>{g.save();g.translate(x,y);g.scale(s,s);b.shape('M-22 -118Q-46 -60 -44 -6Q0 6 46 -6Q46 -62 22 -118Z',b.lin(-46,0,46,0,...c));folds(b,['M-14 -112Q-30 -60 -28 -6','M-2 -112Q-6 -60 -6 0','M12 -112Q24 -60 26 -4'],c[2],4);if(ap){b.shape('M-17 -116Q-28 -70 -24 -24Q0 -18 22 -26Q26 -74 16 -116Z',b.lin(-26,0,26,0,...ap));folds(b,['M-6 -112Q-12 -70 -10 -24','M8 -112Q14 -70 12 -26'],ap[2],2.4)}g.restore()}
  const top=(x,y,s,c,arms,f)=>{g.save();g.translate(x,y);g.scale(s,s);b.shape('M-25 -182Q-34 -146 -26 -112Q0 -104 26 -112Q34 -148 25 -182Q0 -194 -25 -182Z',b.lin(-30,0,30,0,...c));folds(b,['M-10 -178Q-16 -146 -12 -112','M12 -178Q16 -146 12 -114'],c[2],3);for(const a of arms){limb(g,a,14,c);const n=a.length;b.oval(a[n-2],a[n-1],7,6.5,'#a9714b')}b.rect(-6,-198,12,16,'#7d4f34');f();g.restore()}
  const legs=(x,y,s,c)=>{g.save();g.translate(x,y);g.scale(s,s);limb(g,[-10,-112,-14,-60,-16,-8],20,c);limb(g,[11,-112,15,-60,18,-8],20,c);for(const k of [-20,20])b.shape(`M${k-13} -8Q${k} -18 ${k+13} -6V3H${k-14}Z`,'#4a3220');g.restore()}
  // Five neighbours of different height share one plain horizon.
  shadow(166,436,34);skirt(166,438,1,wool,linen);top(166,438,1,rust,[[-20,-174,-32,-142,-8,-124],[20,-174,32,-142,8,-122]],()=>{face(0,-210,16,1);b.shape('M-18 -204Q-24 -236 2 -236Q20 -234 18 -220L4 -224L-6 -206L-10 -190Z',b.lin(-20,0,18,0,...linen))})
  shadow(240,428,34);legs(240,430,1.12,earth);top(240,430,1.12,blue,[[-20,-174,-38,-146,-30,-116],[20,-174,40,-152,44,-128]],()=>{face(0,-210,16,1,{beard:'#5a4636'});b.oval(0,-222,27,6,'#3a2b1d');b.shape('M-16 -222Q-16 -244 0 -244Q17 -244 17 -222Z','#4d3a26')})
  b.line('M294 150L284 440','#3a2616',7);b.line('M292 150L282 440','#a5794a',3);b.shape('M282 152Q312 128 330 150Q310 146 296 160Z','#6d6a62')
  shadow(338,446,40);b.shape('M300 440Q296 398 330 384Q372 380 384 414Q388 440 376 446H306Z',b.lin(300,0,386,0,...wool));folds(b,['M330 392Q318 420 320 442','M350 390Q356 420 352 444'],wool[2],4)
  b.shape('M318 392Q312 346 344 330Q376 334 378 372L370 398Q342 408 318 392Z',b.lin(312,0,380,0,...linen));limb(g,[328,350,306,376,300,408],13,linen);b.oval(299,414,7,7,'#a9714b');face(334,316,15,-1);b.shape('M322 304Q328 290 346 296Q358 312 350 334Q340 332 342 312Z',b.lin(320,0,356,0,...blue))
  // Basket and potatoes.
  b.shape('M252 420H308L300 456H260Z',b.lin(252,0,308,0,'#c49a5e','#8a6233','#4a3019'));for(let y=426;y<454;y+=7)b.line(`M256 ${y}H304`,'#4a301999',2);for(let k=0;k<13;k++)b.oval(256+R()*48,417-R()*9,7,5,['#c9a36a','#a07a46','#dcbc85'][k%3],R());for(let k=0;k<14;k++)b.oval(190+R()*230,462+R()*26,6,4,['#b48d57','#8f6c3e'][k%2],R())
  shadow(420,432,34);skirt(420,434,1.06,earth);top(420,434,1.06,wool,[[-20,-174,-34,-144,-16,-120],[20,-174,36,-146,14,-120]],()=>{face(0,-210,16,-1,{hair:'#9b9184'});b.shape('M18 -200Q26 -238 0 -238Q-18 -236 -16 -222L-2 -226L8 -206L12 -186Z',b.lin(-18,0,20,0,...wool));b.shape('M-22 -186Q0 -164 24 -186L18 -150L0 -138L-18 -150Z',b.lin(-24,0,24,0,...blue))})
  shadow(484,438,26);legs(484,440,.74,wool);top(484,440,.74,linen,[[-20,-174,-36,-146,-32,-118],[20,-174,34,-146,30,-118]],()=>{face(0,-210,18,-1,{hair:'#7a5230'})})
  // Knife-like scrapes of dry earth in front.
  for(let k=0;k<260;k++)dab(g,R()*512,456+R()*56,12+R()*20,3+R()*3,-.2+R()*.4,['#3a291877','#a9875288','#6e532f99'][k%3])
 })
 brush(g).eye('#e9dcc0','#6f5230','#241b14','#6f3c2a')
}
// Details of real Chinese paintings, never repainted and always credited.
// [picture, title, artist, holder, licence, page, note]
const masters={40:["art40.webp", "一號漢墓T形帛畫", "西漢・佚名", "湖南博物院", "公有領域（維基共享資源標示）", "https://commons.wikimedia.org/wiki/File:Mawangdui_painted_silk_funeral_banner.jpg"],
41:["art41.webp", "女史箴圖（唐摹本）", "傳東晉・顧愷之", "大英博物館", "公有領域（維基共享資源標示）", "https://commons.wikimedia.org/wiki/File:Admonitions_Scroll_(center).jpg"],
42:["art42.webp", "鹿王本生圖（莫高窟第257窟）", "北魏・佚名畫工", "敦煌莫高窟", "公有領域（維基共享資源標示）", "https://commons.wikimedia.org/wiki/File:鹿王本生故事畫.jpg"],
43:["art43.webp", "搗練圖（宋摹本）", "傳宋徽宗摹唐・張萱", "波士頓美術館", "公有領域（維基共享資源標示）", "https://commons.wikimedia.org/wiki/File:Court_Ladies_Preparing_Newly_Woven_Silk_(cropped_to_show_the_ironing).jpg"],
44:["art44.webp", "千里江山圖", "北宋・王希孟", "北京故宮博物院", "公有領域（維基共享資源標示）", "https://commons.wikimedia.org/wiki/File:1c_Wang_Ximeng._A_Thousand_Li_of_Rivers_and_Mountains._(51,3x1191,5cm)1113._(section)_Palace_museum,_Beijing.jpg"],
45:["art45.webp", "層巖叢樹圖", "傳五代・巨然", "國立故宮博物院", "公有領域（維基共享資源標示）", "https://commons.wikimedia.org/wiki/File:Juran_-_Storied_Mountains_and_Dense_Forests.jpg"],
46:["art46.webp", "谿山行旅圖", "北宋・范寬", "國立故宮博物院", "公有領域（維基共享資源標示）", "https://commons.wikimedia.org/wiki/File:谿山行旅图轴.溪山行旅图.宋.范宽.绢本浅设色.台北故宫博物院藏.jpg"],
49:["art49.webp", "人馬圖", "元・趙孟頫（1296年）", "美國大都會藝術博物館", "CC0 公眾領域貢獻", "https://www.metmuseum.org/art/collection/search/40507", "和文字裡的〈五馬圖〉不同件；同樣是人牽馬的線描，另加淡彩。"],
51:["art51.webp", "李白吟行圖", "南宋・梁楷", "東京國立博物館", "公有領域（維基共享資源標示）", "https://commons.wikimedia.org/wiki/File:Li_Bai_in_stroll.jpg"],
52:["art52.webp", "富春山居圖（無用師卷）", "元・黃公望", "國立故宮博物院", "公有領域（維基共享資源標示）", "https://commons.wikimedia.org/wiki/File:富春山居圖(無用師卷).jpg"],
53:["art53.webp", "許由休息溪邊（The Hermit Xu You Resting by a Stream）", "明・戴進", "美國克里夫蘭美術館", "CC0 公眾領域貢獻", "https://clevelandart.org/art/1974.45", "和文字裡的〈春遊晚歸〉不同件；同一位畫家的作品。"],
54:["art54.webp", "廬山高", "明・沈周", "國立故宮博物院", "公有領域（維基共享資源標示）", "https://commons.wikimedia.org/wiki/File:庐山高图轴.明成化二年.沈周画.纸本浅设色.台北故宫博物院藏.tif"],
55:["art55.webp", "康熙南巡圖（第三卷）", "清・王翬等", "美國大都會藝術博物館", "CC0 公眾領域貢獻", "https://www.metmuseum.org/art/collection/search/49156"]}
const masterEye={40:["#f0d9a8","#c8402a","#2a1510","#e8c48c"],41:["#f4e6c4","#7a4a32","#2c1e16","#a8452f"],42:["#f3e6cc","#2f7f78","#3a1a12","#e9ddc4"],43:["#fbeed4","#8a4a34","#2c1a14","#c4452f"],44:["#f6e6bc","#2566a8","#173049","#a9452f"],45:["#f6ecd2","#5f6353","#262620","#5a4a3a"],46:["#efe0b8","#4a4232","#1c1812","#4a3426"],49:["#fbf4e2","#6a6052","#2b2621","#4a4038"],51:["#f7efdb","#6a665c","#1f1d1a","#3a352e"],52:["#f7eed6","#6a624c","#2c281f","#5a4a38"],53:["#f3e6c2","#4a4234","#15120e","#5a3426"],54:["#f7ecd0","#6a6a48","#26241a","#7a4a34"],55:["#f8efd6","#54809a","#28302f","#a8452f"]},masterPic={},masterLift=[45,46,51,53]
const mastersReady=Promise.all(Object.keys(masters).map(async i=>{
 const im=new Image();im.src=masters[i][0]
 try{await im.decode();masterPic[i]=im}catch(e){console.error('展品圖載入失敗',i,e)}
}))
for(const i in masters)fineArt[i]=g=>{if(masterPic[i])g.drawImage(masterPic[i],0,0,1024,512);brush(g).eye(...masterEye[i])}
function artCredit(i){
 const m=masters[i];if(!m)return fineArt[i]?'<p class="redrawn">🖌 這件的圖案由 Claude 重新繪製</p>':''
 return '<p class="redrawn">🖼 魚身圖案取自古畫實物照片的局部：〈'+m[1]+'〉，'+m[2]+'，'+m[3]+'藏。授權：'+m[4]+'。<a target="_blank" rel="noopener noreferrer" href="'+encodeURI(m[5])+'">圖檔來源 ↗</a>'+(m[6]?'<br>'+m[6]:'')+'<br>魚眼、魚嘴和魚臉旁的底色是另外加的'+(masterLift.includes(+i)?'；原畫年久色暗，已整體調亮，筆墨沒有改動':'')+'。</p>'
}
function historic(i){
let c=document.createElement('canvas');c.width=c.height=1024
let g=c.getContext('2d'),seed=178+i,R=()=> (seed=seed*16807%2147483647)/2147483647
let K='#20282b',W='#fff1ce',A='#c24832',B='#126281',Y='#efb940',G='#386958',P='#f6a3ad',ink='#343937',fog='#929989'
function finish(color,w){g.fillStyle=g.strokeStyle=color;g.lineWidth=w||1;w?g.stroke():g.fill()}
function line(p,col=ink,w=4){g.beginPath();for(let j=0;j<p.length;j+=2)g.lineTo(p[j],p[j+1]);finish(col,w)}
function oval(x,y,a,b,col,w=0,t=0){g.beginPath();g.ellipse(x,y,a,b,t,0,7);finish(col,w)}
function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function arch(x,y,a,h,col,w){g.beginPath();g.moveTo(x-a,y);g.quadraticCurveTo(x-a,y-h,x,y-h);g.quadraticCurveTo(x+a,y-h,x+a,y);finish(col,w)}
function wheel(x,y,r,n,col){for(let j=0;j<n;j++){let t=j*6.283/n;line([x,y,x+r*Math.cos(t),y+r*Math.sin(t)],col,3)}oval(x,y,r,r,col,8)}
function cloud(x,y,l,col){for(let j=0;j<8;j++)oval(x+R()*l,y+R()*23,20+R()*42,8+R()*15,col)}
function flower(x,y,r,col){for(let j=0;j<6;j++){let t=j*1.047;oval(x+r*Math.cos(t),y+r*Math.sin(t),r,.6*r,col,0,t)}oval(x,y,r*.57,r*.57,Y)}
function bird(x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);oval(0,0,54,31,col,0,-.3);oval(40,-32,24,23,col);oval(47,-36,5,5,W);line([62,-35,96,-24,60,-20],Y,0);line([-45,6,-120,69,-28,26],col,0);for(let j=0;j<6;j++)line([-35,j*5,8+j*4,-14],W,2);g.restore()}
function hill(x,y,w,h,col,n=17){
 let p=[x,y];for(let a=0;a<=n;a++)p.push(x+a*w/n,y-h*Math.sin(a/n*Math.PI)*(.77+.23*R()))
 line([...p,x+w,y],col,0);line(p,ink,2)}
function tree(x,y,h,col=ink){
 line([x,y,x+17,y-h*.55,x,y-h],col,7)
 for(let j=0;j<10;j++){let dx=(R()-.5)*h*.85,dy=y-h*.6-R()*h*.45;line([x+11,y-h*.56,x+dx,dy],col,3);cloud(x+dx-19,dy,36,col+'99')}}
function robe(x,y,s,col){g.save();g.translate(x,y);g.scale(s,s);oval(0,-68,22,26,W);oval(-7,-90,27,15,K);oval(-15,-108,14,13,K);line([-12,-45,-45,-26,-85,39,-28,20,-52,120,65,120,21,16,71,45,46,-22,12,-46],col,0);line([-18,-45,14,-11,-21,109],K,3);line([-43,1,35,4],Y,7);g.restore()}
function bamboo(x,y,dx,h){for(let j=0;j<5;j++){let X=x+j*dx,Y=y-h*j/5;line([X,Y,X+dx,Y-h/5+5],ink,12-j);for(let s of [-1,1]){line([X,Y,X+s*76,Y-55],ink,3);for(let l=0;l<3;l++)oval(X+s*(58+l*19),Y-44-l*11,49,7,ink,0,s*(l*.41-.77))}}}
function gradient(x,y,r,a,b){let z=g.createRadialGradient(x,y,3,x,y,r);z.addColorStop(0,a);z.addColorStop(1,b);return z}
for(let side=0;side<2;side++){
g.save();if(!side){g.translate(0,1024);g.scale(1,-1)}
g.beginPath();g.rect(0,0,1024,512);g.clip();g.lineCap='round'
rect(0,0,1024,512,i<40?['#c96938','#c8982d','#e3c197',K,'#aec0ae','#afac7f','#4d4735','#19516b','#281f19','#b5d2b6','#afa393','#a8b7bd','#bca881','#103d84','#343451','#bd2159','#1a5261',W,'#ddc594',W][i-20]:'#f2e6cb')
if(fineArt[i]){fineArt[i](g,R);g.restore();continue}
let X=side?50:0
switch(i){
case 20:for(let j=0;j<11;j++){let x=j*98;for(let y of [32,385])line([x,y,x+72,y,x+72,y+68,x+28,y+68,x+28,y+32,x+53,y+32],K,12)}rect(560,112,470,253,K);for(let j=0;j<4;j++){let x=287+j*202,col=j<2?K:'#dd7541';oval(x,228,57,74,col);rect(x-28,146,56,37,col);rect(x-46,298,92,18,col);oval(x+50,206,33,39,col,10)}break
case 23:for(let j=0;j<4;j++){let x=j*260+125;line([x-115,460,x-115,205,x,40,x+115,205,x+115,460],B,0);for(let k=0;k<8;k++){let t=k*.785;oval(x+57*Math.cos(t),237+57*Math.sin(t),43,22,k%2?A:Y,0,t)}wheel(x,237,95,8,K);oval(x,237,26,26,W);rect(x-83,353,166,72,A)}break
case 34:oval(633,259,230,205,Y);oval(718,200,214,214,'#343451');for(let j=0;j<22;j++)oval(651,252,337,23,'#b69651',3,j*.146);eye(g,624,233);break
case 38:for(let j=0;j<8;j++){g.save();g.translate(249+R()*712,R()*498);g.rotate(R()-.5);rect(0,0,132,83,W);g.font='bold 70px serif';g.fillStyle=K;g.fillText('DADA!?01'[j],12,64);g.restore()}wheel(628,196,138,18,K);line([493,467,554,336,728,336,791,467],A,27);break
case 39:for(let x=0;x<1080;x+=22){g.beginPath();for(let y=0;y<520;y+=3)g.lineTo(x+43*Math.sin(y*.019+x*.016),y);finish(K,9)}break
case 47:hill(696,280,459,79,'#c4c4b1');hill(20,529,610,189,G);tree(315,386,233);bird(775,165,.27,ink);for(let j=0;j<7;j++)rect(584+R()*328,321+R()*95,106,2,fog);break
case 48:line([230,449,658,312,932,103],ink,12);bird(527,273,1.2,G);bird(766,140,.86,A);for(let j=0;j<8;j++)flower(288+j*81,422-j*34,12,P);break
case 50:bamboo(395,508,38,456);bamboo(871,482,-26,395);hill(567,527,480,170,fog);break
case 56:hill(265,541,250,294,'#43483d');oval(822,157,89,46,ink,0,-.39);line([758,175,693,150,691,248],K,0);oval(873,124,18,16,W);oval(878,116,7,7,K);break
case 57:bamboo(761,500,21,424);for(let j=0;j<18;j++){g.beginPath();g.moveTo(352,469);g.quadraticCurveTo(420+R()*58,86+R()*150,384+R()*340,176+R()*175);finish(G,2+R()*6)}flower(552,334,13,A);break
case 58:line([191,440,557,260,964,160],ink,16);for(let j=0;j<18;j++){let x=300+R()*500;flower(x,456-.32*x+R()*131,11+R()*27,j%2?A:P)}bird(733,141,1.02,ink);break
case 59:for(let j=0;j<76;j++){let x=364+R()*539,y=132+R()*228;oval(x,y,20+R()*148,7+R()*68,[B,G,ink][j%3]+'55',0,R()*3)}cloud(217,325,646,'#f3efd8bb');break
}
if(i>=40){rect(942,390,39,52,A);line([950,402,972,402,952,427,971,427],W,3)}
for(let j=0;j<2200;j++)rect(R()*1024,R()*512,R()*6+1,2,j%2?'#ffffff20':'#00000014')
eye(g,134,209);g.restore()}
return c}
// Geometric patterns for the studio, drawn on the 512 by 512 board. Each one
// gets the brush b, five colours c (c[0] is the ground) and a cell size u.
const motifHues=[['糖果','#fff3dc #e92054 #ffc936 #009f89 #4842bf'],['海洋','#e6f7f6 #0b4f8a #19a7c9 #ffb84d #ff6b5e'],['夕陽','#fff0c9 #d1335b #ff8a3c #6a2c70 #ffcf43'],['森林','#f4f1d8 #1f6b4a #8dbf3f #e2572b #f2b632'],['黑白紅','#ffffff #17171a #e2231a #17171a #f3c321'],['霓虹','#17173a #ff3d9a #25e0c5 #ffe83d #8f5bff'],['大地','#f6e7cd #8a3f24 #d9923b #35606a #c9553a'],['粉彩','#fffaf2 #f58fa8 #8fcfd6 #f7cf6b #a58fd8']].map(([n,c])=>[n,c.split(' ')])
const grid=(u,v,f)=>{for(let y=0,r=0;y<512+v;y+=v,r++)for(let x=122,q=0;x<512+u;x+=u,q++)f(x,y,q,r)}
const motifs=[
['直條紋',(b,c,u)=>{for(let x=122,k=0;x<512;x+=u*.5,k++)b.rect(x,0,u*.5+.5,512,c[[1,0,2,0,3,0,4,0][k%8]])}],
['橫條紋',(b,c,u)=>{for(let y=0,k=0;y<512;y+=u*.5,k++)b.rect(122,y,390,u*.5+.5,c[[1,2,0,3,4,0][k%6]])}],
['斜條紋',(b,c,u)=>{for(let k=0,x=-400;x<540;x+=u*.6,k++)b.shape(`M${x} 512L${x+512} 0H${x+512+u*.6+1}L${x+u*.6+1} 512Z`,c[[1,0,2,3,0,4][k%6]])}],
['人字紋',(b,c,u)=>{for(let y=-u,k=0;y<512+u;y+=u*.5,k++)for(let x=122;x<512;x+=u*2)b.shape(`M${x} ${y+u}l${u} ${-u}l${u} ${u}v${u*.5+1}l${-u} ${-u}l${-u} ${u}Z`,c[[1,0,2,0,3,0,4,0][(k+8)%8]])}],
['鋸齒山形',(b,c,u)=>{for(let y=0,k=0;y<512+u;y+=u,k++){b.rect(122,y,390,u+.5,c[[1,3][k%2]]);for(let x=122;x<512;x+=u*.5){b.shape(`M${x} ${y+u}l${u*.25} ${-u*.8}l${u*.25} ${u*.8}Z`,c[[2,0][k%2]])}b.rect(122,y-u*.05,390,u*.1,c[4])}}],
['波浪紋',(b,c,u)=>{for(let y=-u,k=0;y<512+u;y+=u*.5,k++){let d=`M${122-u} ${y}`;for(let x=122-u;x<540;x+=u)d+=`q${u*.25} ${-u*.5} ${u*.5} 0t${u*.5} 0`;b.line(d,c[[1,2,3,4][k%4]],u*.24)}}],
['棋盤格',(b,c,u)=>grid(u*.6,u*.6,(x,y,q,r)=>{if((q+r)%2)b.rect(x,y,u*.6+.4,u*.6+.4,c[r%4<2?1:3])})],
['菱格紋',(b,c,u)=>grid(u,u*1.4,(x,y,q,r)=>{const h=u*.7;for(const [X,Y,k] of [[x,y,q%2?1:2],[x+u*.5,y+h,r%2?3:4]]){b.shape(`M${X} ${Y-h}l${u*.5} ${h}l${-u*.5} ${h}l${-u*.5} ${-h}Z`,c[k]);b.oval(X,Y,u*.09,u*.09,c[0])}})],
['三角拼貼',(b,c,u)=>grid(u,u*.86,(x,y,q,r)=>{const s=r%2*u*.5,h=u*.86;b.shape(`M${x-s} ${y+h}l${u*.5} ${-h}l${u*.5} ${h}Z`,c[1+(q+r)%4]);b.shape(`M${x-s+u*.36} ${y+h*.82}l${u*.14} ${-h*.3}l${u*.14} ${h*.3}Z`,c[0])})],
['大圓點',(b,c,u)=>{b.rect(122,0,390,512,c[1]);grid(u,u*.5,(x,y,q,r)=>b.oval(x+r%2*u*.5,y,u*.2,u*.2,c[[0,2,0,4][(q+r)%4]]))}],
['漸大圓點',(b,c,u)=>grid(u*.5,u*.5,(x,y,q,r)=>{const t=Math.min(1,(x-122)/390);b.oval(x+u*.25,y+u*.25,u*(.05+.2*t),u*(.05+.2*t),c[1+(q+2*r)%4])})],
['同心圓',(b,c,u)=>grid(u*1.5,u*1.5,(x,y,q,r)=>{const X=x+u*.75,Y=y+u*.75;b.rect(x,y,u*1.5+.5,u*1.5+.5,c[(q+r)%2?0:2]);[.68,.54,.4,.26,.12].forEach((s,k)=>b.oval(X,Y,u*s,u*s,c[[1,0,3,4,1][k]]))})],
['半圓鱗片',(b,c,u)=>{for(let r=Math.ceil(800/u)+1;r>=0;r--)for(let y=-1;y<512/u+1;y++){const X=122+r*u*.5,Y=(y+r%2*.5)*u;[.52,.38,.24,.1].forEach((s,k)=>b.oval(X,Y,u*s,u*s,k%2?c[0]:c[1+(r+k)%4]))}}],
['花朵圓點',(b,c,u)=>{grid(u*1.2,u*.6,(x,y,q,r)=>{const X=x+r%2*u*.6,k=1+(q+r)%4;for(let j=0;j<8;j++){const t=j*Math.PI/4;b.oval(X+u*.23*Math.cos(t),y+u*.23*Math.sin(t),u*.085,u*.085,c[k])}b.oval(X,y,u*.13,u*.13,c[1+(k+1)%4])})}],
['色帶串珠',(b,c,u)=>{for(let y=0,k=0;y<512;y+=u*.7,k++){b.rect(122,y,390,u*.7+.5,c[1+k%4]);b.rect(122,y,390,u*.08,c[0]);for(let x=122+u*.2;x<520;x+=u*.36)b.oval(x+k%2*u*.18,y+u*.39,u*.11,u*.11,c[0])}}],
['彩段色帶',(b,c,u)=>{for(let y=0,r=0;y<512;y+=u*.75,r++){for(let x=122-u,q=0;x<520;x+=u*.7,q++)b.shape(`M${x+u*.22} ${y+u*.1}h${u*.7}l${-u*.22} ${u*.5}h${-u*.7}Z`,c[1+(q+r*2)%4])}}],
['方中方',(b,c,u)=>grid(u,u,(x,y,q,r)=>[1,.74,.48,.22].forEach((s,k)=>b.rect(x+u*(1-s)/2,y+u*(1-s)/2,u*s+(k?0:.5),u*s+(k?0:.5),c[k%2?0:1+(q+r+k)%4])))],
['扇形拼圓',(b,c,u)=>grid(u,u,(x,y,q,r)=>{const t=(q+r)%2,k=1+(q*3+r)%4;b.rect(x,y,u+.5,u+.5,c[t?k:0]);for(const [s,h] of [[1,t?0:k],[.62,t?k:0],[.28,t?0:k]])b.shape(t?`M${x} ${y}h${u*s}a${u*s} ${u*s} 0 0 1 ${-u*s} ${u*s}Z`:`M${x+u} ${y+u}h${-u*s}a${u*s} ${u*s} 0 0 1 ${u*s} ${-u*s}Z`,c[h])})],
['十字格',(b,c,u)=>grid(u*.8,u*.8,(x,y,q,r)=>{const s=u*.8,k=1+(q+r*2)%4;b.rect(x+s*.36,y+s*.1,s*.28,s*.8,c[k]);b.rect(x+s*.1,y+s*.36,s*.8,s*.28,c[k]);b.rect(x+s*.4,y+s*.4,s*.2,s*.2,c[0]);b.oval(x,y,s*.08,s*.08,c[1+k%4])})],
['蜂巢六角',(b,c,u)=>{const a=u*.5,h=a*.866,hex=(X,Y,s,k)=>b.shape(`M${X-a*s} ${Y}l${a*s*.5} ${-h*s}h${a*s}l${a*s*.5} ${h*s}l${-a*s*.5} ${h*s}h${-a*s}Z`,c[k]);for(let q=0;122+q*a*1.5<540;q++)for(let r=-1;r*h*2<540;r++){const X=122+q*a*1.5,Y=r*h*2+q%2*h,k=1+(q+((r%3)+3)*2)%4;hex(X,Y,.92,k);hex(X,Y,.52,0);hex(X,Y,.26,k)}}],
['風車',(b,c,u)=>grid(u,u,(x,y,q,r)=>{const h=u/2,X=x+h,Y=y+h;b.rect(x,y,u+.5,u+.5,c[(q+r)%2?0:2]);const A=c[1],B=c[(q+r)%2?3:0];b.shape(`M${X} ${Y}V${y}H${x+u}Z`,A);b.shape(`M${X} ${Y}H${x+u}V${y+u}Z`,B);b.shape(`M${X} ${Y}V${y+u}H${x}Z`,A);b.shape(`M${X} ${Y}H${x}V${y}Z`,B);b.oval(X,Y,u*.1,u*.1,c[4])})],
['階梯方塊',(b,c,u)=>{const s=u*.3;for(let k=0,x=-512;x<560;x+=s*3,k++)for(let j=0;j<Math.ceil(512/s);j++)b.rect(x+j*s,512-(j+1)*s,s*2+.5,s+.5,c[1+(k+4)%4])}],
['放射光芒',(b,c,u)=>{const n=Math.round(2200/u/2)*2;for(let k=0;k<n;k++){const t=k/n*6.2832,e=(k+1)/n*6.2832;b.shape(`M317 256L${317+500*Math.cos(t)} ${256+500*Math.sin(t)}L${317+500*Math.cos(e)} ${256+500*Math.sin(e)}Z`,c[k%2?0:1+k/2%4])}[1.15,.95,.7,.5,.24].forEach((s,k)=>b.oval(317,256,64*s,64*s,c[[0,1,0,2,4][k]]))}],
['點線輪廓',(b,c,u)=>{for(let k=0,s=1.25;s>.06;s-=u/430,k++){const X=250*s,Y=300*s;b.oval(317,256,X,Y,c[[1,0,2,0,3,0,4,0][k%8]]);if(k%2){const n=Math.max(6,Math.round((X+Y)*3.1416/(u*.34)));for(let j=0;j<n;j++){const t=j/n*6.2832;b.oval(317+(X-u*.12)*Math.cos(t),256+(Y-u*.14)*Math.sin(t),u*.055,u*.055,c[1+(k>>1)%4])}}}}]
]
function drawMotif(g,s){
 board(g,()=>{
  const b=brush(g),c=s.hues,dark='#17202b'
  g.save();g.beginPath();g.rect(122,0,390,512);g.clip();b.rect(122,0,390,512,c[0]);motifs[s.pattern][1](b,c,s.cell);g.restore()
  if(!s.face)return
  // Matching face: plain head, ringed eye and a beaded gill band.
  b.rect(0,0,122,512,c[2]);b.rect(108,0,17,512,dark);for(let y=8;y<512;y+=16)b.oval(116.5,y,4.6,4.6,'#ffffff')
  ;[[46,dark],[42,'#ffffff'],[33,c[1]],[25,c[4]],[17,dark]].forEach(([r,k])=>b.oval(56,212,r,r*1.12,k));b.oval(49,203,5.5,6.5,'#ffffff')
  b.line('M26 290Q56 322 88 288',dark,8)
 })
}
// Original fabric samples, generated at run time, never fetched.
function swatch(k){
 const c=document.createElement('canvas');c.width=c.height=128
 let g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,128,128)
 if(k===8){
  for(let j=-128;j<256;j+=9){
   g.fillStyle='#8096bd';g.beginPath();g.moveTo(j,0);g.lineTo(j+4,0);g.lineTo(j-81,128);g.lineTo(j-85,128);g.fill()
  }
 }else if(k===9){
  for(let x=12;x<128;x+=44)for(let y=12;y<128;y+=44){
   for(let j=0;j<5;j++){
    g.fillStyle='#986c82';g.beginPath();g.arc(x+Math.cos(j*1.257)*8,y+Math.sin(j*1.257)*8,5,0,7);g.fill()
   }
   g.fillStyle='#fff';g.beginPath();g.arc(x,y,4,0,7);g.fill()
  }
 }else if(k===11){
  for(let x=0;x<128;x+=32){g.fillStyle='#937979';g.fillRect(x,0,9,128);g.fillStyle='#796970';g.fillRect(0,x,128,9)}
 }
 for(let x=0;x<128;x+=4){g.fillStyle='#34203732';g.fillRect(x,0,1,128);g.fillRect(0,x,128,1)}
 const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;return map
}
