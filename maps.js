function prop(type,x,y,m,s){
at(x,y,()=>{
let id=m.id;
switch(type){
case 'owl':case 'gazebo':case 'monument':case 'busker':case 'fountain':case 'portico':case 'kiosk':case 'oldTown':landmark(type,x,y);break;
case 'shop':case 'cafe':case 'flat':facade(0,0,type==='shop',type==='cafe');break;
case 'pine':{
  let key=x+','+y;
  m.foliage??={};
  if(!m.foliage[key])m.foliage[key]=pic(96,114,1,()=>at(48-x,104-y,()=>tree(x,y,m.id==='shop'?'evening':m.season)));
  g.drawImage(m.foliage[key],-48,-104);break
}
case 'lamp':lamp(0,0);break;
case 'bench':bench(0,0);break;
case 'house':cabin(0,0,1.3);break;
case 'modern':modern(0,0);break;
case 'snow':for(let i=-1;i<2;i++){oval(i*18,-5,22,10,'#88acd4');oval(i*18,-9,21,10,snow)}break;
case 'leaf':for(let i=0;i<42;i++)r(rnd(i)*50-24,rnd(i*8)*14-9,5,3,['#af4b2f','#dd6423',gold][i%3]);break;
case 'arcade':
for(let a of [-20,20]){
  box(a-17,-55,34,56,'#493569',ink,2);box(a-14,-52,28,8,'#da72a9');box(a-14,-42,28,23,'#1c2045');
  for(let i=0;i<5;i++)r(a-10+i*4,-38,3,3,i%2?gold:'#73c6df');
  r(a-7+R(S(t*2)*4),-25,12,2,cream);r(a+S(t*4)*10,-33+C(t*3)*4,2,2,gold);
  box(a-18,-20,36,9,'#8364ae');r(a-9,-22,2,6,ink);oval(a-8,-22,2,2,pink);r(a+5,-17,4,2,gold)
}break;
case 'flag':r(0,-25,2,26,ink);for(let i=0;i<14;i++)r(i+2,-25+i*.35,1,11-i*.7,x>400?pink:y<140?'#3566bf':gold);break;
case 'table':
shadow(0,0,42);for(let a of [-26,23])box(a,-20,6,22,wood);oval(0,-15,43,20,ink);oval(0,-19,42,19,'#9b5039');oval(0,-22,41,17,'#e19657');oval(0,-22,37,15,'#c97a45');
if(id==='party'&&s>=2||id==='one'&&s>=1||id==='dinner'){for(let i of [-23,21]){oval(i,-18,11,6,cream);oval(i,-18,7,4,gold);r(i-2,-20,5,3,'#e55939')}}
if(id==='cabin'&&s>=6){oval(0,-21,18,8,cream);for(let j=0;j<7;j++){let u=C(j*2.4)*12,v=-26+S(j*2.4)*5;oval(u,v,5,5,'#c7511d');oval(u,v-2,4,4,'#ff912b');r(u-2,v-5,3,1,gold)}}
if(id==='one'||id==='two'||id==='bed'){box(-17,-34,34,21,cream);line(-13,-31,10,-16,pink,2);line(10,-31,-14,-18,'#609699',2);star(0,-23)}
if((id==='cafe'&&s>=3&&x>300)||id==='dinner')for(let a of [-14,14]){box(a+3,-32,7,8,wood,cream,2);box(a-6,-37,13,14,cream);oval(a,-36,5,2,wood);for(let j=0;j<3;j++)r(a+S(j+t*3)*2,-41-j*3,2,3,'#fff8dfc7')}
if(id==='dinner')rose(0,-44);break;
case 'sofa':case 'bed':
shadow(0,0,53);box(-49,-39,99,39,'#813951',ink,2);box(-46,-36,93,26,'#d56369');for(let i of [-23,23]){box(i-20,-19,41,15,'#f08b72');box(i-10,-33,21,16,cream,wood);r(i-8,-31,16,2,gold)}
if(type==='bed'){box(-44,-19,90,25,'#4e8192');r(-42,-17,86,5,'#a4c6bc')}else for(let i of [-49,40])box(i,-24,11,22,'#bb5a65');break;
case 'shelf':case 'kitchen':box(-43,-40,87,42,wood,ink,2);
for(let i of [-40,-13,14]){box(i,-28,26,27,'#c67444');r(i+11,-23,5,2,gold)}
box(-45,-42,91,12,cream);if(type==='kitchen'){for(let i=0;i<4;i++){box(-30+i*12,-51,9,13,[pink,wood,gold,'#61927a'][i]);r(-29+i*12,-53,7,3,cream)}oval(25,-42,12,5,'#57637b');r(26,-56,3,12,ink);r(20,-56,7,3,ink)}
else if(id==='cabin'&&s<=6)star(0,-48,2);else if(id!=='cabin'){for(let i=-35;i<24;i+=8){box(i,-56,7,15,[gold,pink,'#568783'][Math.abs(i)%3]);r(i+1,-53,5,2,cream)}rose(28,-55)}break;
case 'fire':box(-28,-46,57,47,'#9f4f3c',ink,2);for(let j=0;j<6;j++)r(-26,-42+j*7,53,1,wood);box(-19,-31,39,31,ink,'#de8252',3);box(-31,-49,63,7,wood);
for(let j=0;j<10;j++){let a=R(S(j*23+t*5)*4);oval(-11+j*2,-11+a,4,8,'#e95728');oval(-10+j*2,-9+a,2,5,gold)}break;
case 'tree':pine(0,0,1.23,false);if(s>=3){for(let i=0;i<14;i++)oval(S(i*4)*(19-i),-15-i*4,2,2,[pink,gold,cream][i%3]);if(s>=4)garland(-21,-37,42)}if(s>=8)star(0,-86,2);break;
case 'plant':box(-9,-17,19,18,'#dd7251');r(-10,-19,21,4,cream);for(let j=-2;j<3;j++){line(0,-18,j*7,-44+Math.abs(j)*8,'#305441',2);oval(j*7,-47+Math.abs(j)*8,5,8,j%2?'#397561':'#77ac69')}break;
case 'tv':box(-34,-53,69,44,'#4a4561',ink,3);r(-29,-48,59,32,'#252341');r(-4,-9,8,9,ink);r(-14,-3,28,3,ink);star(0,-32,2);break;
case 'remote':if(!s){box(-5,-16,11,19,ink);r(-3,-14,3,3,pink);r(-3,-8,6,2,snow)}break;
case 'mirror':box(-21,-70,43,71,'#a4c1d5',wood,4);for(let i of [0,6,24])line(-16,-26-i,14,-42-i,snow,2);break;
case 'wardrobe':box(-38,-73,77,74,wood,ink,2);for(let i of [-35,1]){box(i,-70,35,67,'#c2784c');box(i+4,-65,27,42,'#e6a467',wood);r(i+15,-20,5,3,gold)}break;
case 'stair':for(let i=0;i<7;i++){box(-32,-i*7-7,65,10,'#8e4d44');r(-31,-i*7-6,63,3,'#d99259')}break;
case 'gift':if(s<({236:1,375:2,444:3}[x])){box(-15,-24,31,25,x===444?'#a84450':'#646386');box(-17,-26,35,7,pink);r(-2,-25,5,25,gold);for(let j of [-5,5])oval(j,-29,5,3,gold)}break;
case 'phone':box(-6,-19,13,21,'#5e6ca0',ink,2);star(0,-10);r(-1,-1,3,1,cream);break;
case 'switch':box(-5,-12,11,13,cream);r(-2,-9,5,6,gold)
}
})}
function makeMap(id){
let season=({tolstoy:'spring',gagarin:'summer',square:'summer',steps:'autumn',desna:'summer',shop:'autumn',park:'autumn',entry:'autumn',snow:'winter',spring:'spring',summer:'summer',rink:'winter',yard:'night',future:'night'})[id];
let inside=!season,objs=[],bounds=inside?[82,105,535,306]:[47,101,568,326];
let add=(name,x,y,w=0,h=0)=>objs.push({name,x,y,w,h});
if(places.some(p=>p[0]===id)){
cityObjects(id,add);
return {id,season,inside:false,objs,bounds:[48,id==='desna'?127:113,567,327],start:[300,id==='steps'?133:226],city:true}
}
if(!inside){
for(let i=0;i<6;i++)for(let x of [25,595])add('pine',x,123+i*45,9,6);
for(let x of [65,205,381,554])add('pine',x,345);
if(id!=='rink'){
for(let x of [90,235,549])add('pine',x,147,10,7);
add('lamp',100,245,6,5);add('lamp',528,153,6,5);add('lamp',391,289,6,5);
add('bench',id==='entry'?465:154,148,24,8);if(id!=='yard'&&id!=='future')add('bench',302,175,24,8);
if(id==='shop'||id==='spring')add(id==='shop'?'shop':'cafe',475,120,84,38);
if(id==='entry')add('flat',174,124,84,40);
if(id==='park')add('leaf',328,188);
if(id==='snow')add('snow',408,187);
if(id==='summer'){add('flat',466,112,84,40);add('flat',143,111,84,40)}
if(id==='yard'||id==='future'){add(id==='yard'?'house':'modern',306,144,90,45);add('pine',186,191,10,7);add('pine',434,190,10,7)}
 }else{
for(let a of [-1,1]){
  add('solid',313+a*228,281,24,7);
  add('solid',313+a*227,168,6,6);
  add('solid',313+a*147,111,6,6)
}
for(let [x,y] of [[166,204],[310,118],[475,204],[310,287]])add('flag',x,y)}
}else{
add('plant',96,282,10,8);add('plant',519,283,10,8);
if(id==='cabin'||id==='one'||id==='party'){add('kitchen',151,144,44,21);add('table',304,221,42,33);if(id==='cabin'){add('fire',237,119,29,18);add('shelf',155,245,45,20)}
if(id==='cabin')add('tree',443,155,15,12);else add('sofa',444,234,50,23)}
if(id==='party'){add('sofa',153,257,49,21);add('plant',501,150,9,7)}
if(id==='one'){add('plant',245,131,10,7);add('shelf',320,123,42,16)}
if(id==='bed'){add('plant',227,121,10,8);add('sofa',456,248,49,20)}
if(id==='two')add('mirror',227,128,20,9);
if(id==='movie'){add('plant',351,142,10,7);add('shelf',135,224,43,19)}
if(id==='gifts'){add('plant',387,133,10,8);add('shelf',158,248,43,19)}
if(id==='three'){add('plant',379,133,10,7);add('arcade',409,250,34,11)}
if(['one','two','three'].includes(id))add('stair',470,128,32,28);
if(['two','bed'].includes(id)){add('wardrobe',151,142,38,25);add('bed',id==='two'?355:409,148,50,27);add('table',320,222,42,34);if(id==='bed')add('phone',280,151)}
if(id==='three'){add('tv',173,144,34,10);add('sofa',173,231,51,24);add('bench',374,202,24,7)}
if(id==='gifts'){add('mirror',132,136,20,9);add('sofa',312,126,50,25);for(let [x,y] of [[236,178],[375,214],[444,145]])add('gift',x,y,13,10)}
if(id==='cafe'||id==='dinner'){for(let [x,y] of [[442,145],[310,236],[173,213]])add('table',x,y,42,34);if(id==='cafe')add('kitchen',152,143,43,20);else add('plant',119,134,10,8);add('plant',380,122,10,8);add('plant',236,129,10,8)}
if(id==='movie'){add('tv',276,128,35,12);add('sofa',275,200,50,20);add('switch',136,125);add('remote',432,224);add('shelf',448,124,45,22)}
}
let start=inside?[305,282]:id==='entry'?[171,145]:id==='rink'?[109,210]:[166,251];
if(['yard','future'].includes(id))start=[309,278];
return {id,season,inside,objs,bounds,start}}
function free(m,x,y){
let [a,b,c,d]=m.bounds;
return x>=a&&x<=c&&y>=b&&y<=d&&!m.objs.some(o=>o.w&&Math.abs(x-o.x)<o.w+6&&y>o.y-o.h-3&&y<o.y+5)}
// Поиск ближайшей доступной точки на сетке с шагом в четыре пикселя.
function path(m,p,to,range=3){
let q=[[R(p.x),R(p.y),-1]],seen=new Set(),best=0,min=Infinity;
for(let i=0;i<q.length;i++){
let [x,y]=q[i],d=(x-to.x)**2+(y-to.y)**2;
if(d<min){min=d;best=i}if(d<=range**2)break;
for(let [a,b] of [[x+4,y],[x-4,y],[x,y+4],[x,y-4]]){
let k=a*1000+b;if(!seen.has(k)&&free(m,a,b)){seen.add(k);q.push([a,b,i])}}
}
let out=[];while(best>0){let [x,y,n]=q[best];out.push({x,y});best=n}return out.reverse()}
