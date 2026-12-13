// Все рисунки выполняются в логических пикселях.
const $=id=>document.getElementById(id), scene=$('scene'),ctx=scene.getContext('2d');
let g=ctx,W,H,t=0;
const ink='#201d37',cream='#fff0c8',gold='#ffd15d',wood='#974e42',snow='#d8edff',pink='#ed7182';
const R=Math.round,S=Math.sin,C=Math.cos,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(R(x),R(y),R(w),R(h))}
function box(x,y,w,h,c,b=ink,d=1){r(x,y,w,h,b);r(x+d,y+d,w-d*2,h-d*2,c)}
function oval(x,y,a,b,c){for(let j=-b;j<=b;j++){let i=R(a*Math.sqrt(1-(j/(b+.35))**2));r(x-i,y+j,i*2+1,1,c)}}
function line(x,y,X,Y,c,d=1){let l=Math.max(1,Math.abs(X-x),Math.abs(Y-y));for(let i=0;i<=l;i++)r(x+(X-x)*i/l,y+(Y-y)*i/l,d,d,c)}
function at(x,y,fn,z=1){g.save();g.translate(R(x),R(y));g.scale(z,z);fn();g.restore()}
function pic(w,h,z,fn,el=document.createElement('canvas')){let last=g;el.width=w;el.height=h;el.style.width=w*z+'px';g=el.getContext('2d');g.imageSmoothingEnabled=false;fn();g=last;return el}
function rnd(i){let n=S(i*197.35+65)*32412.271;return n-Math.floor(n)}
function star(x,y,z=1,c=gold){at(x,y,()=>{[1,3,3,9,7,5,7,3].forEach((w,i)=>r(-w/2,i-4,w,1,c));r(-3,3,2,1,c);r(2,3,2,1,c);r(-1,-1,2,1,cream)},z)}
function shine(x,y,c=cream){r(x-2,y,5,1,c);r(x,y-3,1,7,c);r(x-1,y-1,3,3,c)}
function icon(id){return pic(16,16,1.5,()=>{
if(id==='star'){star(8,8,1.66,ink);star(8,8,1.07)}
if(id==='date'){box(1,3,14,12,cream);r(2,4,12,3,pink);for(let i of [4,10])r(i,1,2,4,gold);for(let j=0;j<6;j++)r(4+j%3*3,8+Math.floor(j/3)*3,2,2,wood)}
if(id==='book'){box(2,2,12,13,'#ed9370',cream);r(4,2,1,12,wood);star(9,8,.75)}
if(id==='menu'){r(4,3,3,10,cream);r(10,3,3,10,cream)}
if(id==='on'||id==='off'){r(1,6,5,5,cream);for(let i=0;i<5;i++)r(4+i,6-i,1,5+i*2,cream);if(id==='on'){r(11,6,1,5,gold);r(14,4,1,9,gold)}else{line(10,6,14,10,pink);line(10,10,14,6,pink)}}
if(id==='go')for(let i=0;i<6;i++)r(5+i,2+i,1,13-i*2,gold)
})}
function bouquet(x,y,z=1){at(x,y,()=>{
for(let j=0;j<15;j++)r(-10+j*.55,j,21-j*1.1,1,j<10?'#90bdb3':'#c3e5d6');
r(-4,11,9,2,'#639498');for(let i=0;i<14;i++){let u=R(C(i*2.39)*Math.sqrt(i)*2.5),v=R(S(i*2.39)*Math.sqrt(i)*1.5);
let c=['#e3cefa','#f9f7eb','#dfed9f'][i%3];oval(u,v,3,3,['#af86c8','#c4cbd8','#abbe64'][i%3]);oval(u,v-1,3,2,c);r(u-1,v-2,2,2,'#fffbea');r(u+1,v,1,1,cream)}
},z)}
function rose(x,y){r(x,y,1,13,'#4e754b');oval(x-2,y+7,2,1,'#729853');oval(x+2,y+10,2,1,'#528665');oval(x,y,5,4,'#a34462');oval(x,y-1,4,3,pink);r(x-2,y-3,4,2,'#ffb3af');r(x-1,y-1,3,2,'#c64765')}
function item(id,x=30,y=24){at(x,y,()=>{
if(id==='sweater'||id==='tee')at(-32,-24,()=>knitwear(id==='tee'),.4)
if(id==='shoes')at(-23,-19,()=>{at(8,0,loafer,.35);at(0,16,loafer,.39)})
if(id==='bag')leatherBag()
if(id==='ring'||id==='band'){for(let i=-1;i<=1;i++){oval(0,0,16+i,13+i,id==='ring'?'#d18a3d':ink)}oval(0,0,14,10,'#fff1d2');if(id==='ring'){oval(0,-13,6,5,gold);oval(0,-14,4,4,'#82c6dc');shine(1,-15,'white')}else r(-16,-5,4,8,'#554260')}
if(id==='flowers')bouquet(0,-6,2)
if(id==='roses')for(let j=-2;j<=2;j++)rose(j*10,Math.abs(j)*4-8)
})}
// Подвижные слои головы, одежды и ног. Начало координат у ступней.
function person(x,y,boy=false,dir=0,step=0,look='winter',pose=''){
  detailedActor(x,y,boy,dir,step,look,pose)
}
function puppy(x,y,asleep=false){at(x,y,()=>{
let c='#fff7e6';oval(0,0,10,2,'#21193545');line(4,-6,10,-10+S(t*12)*2,cream,3);
for(let j of [-4,3])box(j,-5,4,6,c);oval(0,-6,7,5,ink);oval(0,-6,6,4,c);g.translate(-3,asleep?6:0);
oval(0,-11,8,6,ink);oval(0,-11,7,5,c);for(let j of [-1,1]){oval(j*6,-10,2,4,'#e6c6ab');r(j*3-1,-12,2,asleep?1:2,ink)}
r(-1,-9,2,2,ink);oval(0,-16,3,2,c)
})}
function shadow(x,y,w){oval(x,y,w,Math.max(2,R(w/4)),'#211b403b')}
