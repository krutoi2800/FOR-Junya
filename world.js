// Пейзажи и объекты мира. Координаты предметов задают основание и область столкновения.
function pine(x,y,z=1,white=true,night=false){
at(x,y,()=>{shadow(0,0,20);box(-4,-21,9,23,'#74404a');
for(let j=0;j<4;j++){let w=22-j*4,h=-j*13-6;
for(let i=0;i<23;i++){let a=R((i/22)**1.35*w);r(-a,h-22+i,a*2+1,3,'#151e3b');r(-a+1,h-22+i,a*2-1,2,night?'#263861':'#226061')}
for(let q=-w+3;q<w;q+=5){let v=h-R(Math.abs(q)*.19)-3;
r(q-2,v,5,4,night?'#364e77':'#378474');r(q,v+3,4,2,'#192b47')}
if(white)for(let i=0;i<=17;i++){let a=R((i/17)**1.4*w*.91);r(-a,h-23+i,a*2+1,2,night?'#7698cc':'#a6c5e1');r(-a,h-24+i,R(a*1.6)+1,1,night?'#b4d5f3':'#ecfbff');if(i===17)for(let k=-a;k<=a-4;k+=6)r(k,h-6,4,2+rnd(k)*4,night?'#7698cc':'#a6c5e1')}
}
},z)}
function tree(x,y,season,z=1){if(season==='winter'||season==='night')return pine(x,y,z,true,season==='night');
return crown(x,y,season,z)}
function garland(x,y,w){for(let i=0;i<w;i++){let h=R(S(i/w*Math.PI)*6);r(x+i,y+h,1,1,ink);if(i%7===2){r(x+i,y+h,1,3,ink);let k=(i+Math.floor(t))%3;r(x+i-1,y+h+2,3,3,[gold,pink,'#8de6da'][k]);r(x+i,y+h+2,1,2,cream)}}}
function windowArt(x,y,w,h,night=false){box(x-2,y-2,w+4,h+5,'#743748');box(x,y,w,h,night?'#253965':'#ffb446');r(x+1,y+1,w-2,h*.6,night?'#445587':'#ffdd79');
for(let j=0;j<9;j++){let a=x+2+rnd(j)* (w-6);r(a,y+3+rnd(j*8)*(h-8),2,2,night?gold:cream)}
if(night)for(let j=0;j<4;j++){let a=x+1+j*(w-2)/4,b=h*(.2+.22*rnd(j+x));r(a,y+h-b,(w-2)/4,b,ink);r(a+2,y+h-b+2,2,2,gold)}
r(x+w/2-1,y,2,h,wood);r(x,y+h*.38,w,2,wood);r(x-3,y+h,w+6,2,cream)}
function cabin(x,y,z=1){
at(x,y,()=>{shadow(0,0,71);
box(-58,-50,117,51,'#763540',ink,2);
for(let j=-47;j<-2;j+=5){r(-56,j,113,3,'#af5138');r(-54,j,112,1,'#da7741')}
box(30,-79,14,30,'#a04d49',ink,2);box(28,-81,18,6,snow);
for(let i=0;i<5;i++){let a=(t*8+i*7)%36;g.globalAlpha=.48-a*.012;oval(36+S(a*.15)*4+a*.45,-85-a,3+R(a/8),3+R(a/9),'#dac8df')}g.globalAlpha=1;
for(let i=0;i<32;i++){let a=50+R(i*.58);r(-a,-76+i,a*2,4,ink);r(-a+2,-76+i,a*2-4,2,'#536289');r(-a+3,-76+i,a*2-7,1,'#a2badc')}
for(let j=0;j<132;j+=5){r(j-66,-46,6,3+rnd(j)*5,'#9bbee6');r(j-66,-47,6,3+rnd(j)*3,snow)}
for(let i=0;i<=35;i++){let a=R(i*.92);r(-a,-80+i,2*a+1,4,ink);r(2-a,-80+i,2*a-3,3,'#9f473b')}
for(let a of [-1,1]){line(-3,-81,a*34-3,-43,'#412641',7);line(-3,-84,a*34-3,-46,snow,6);line(-2,-79,a*34-2,-41,'#8fb4e2',2);
windowArt(a*37-10,-33,20,20);box(a*19-2,-39,5,40,'#dc8143')}
windowArt(-7,-64,14,14);box(-13,-36,27,37,'#612d39',ink,2);box(-10,-34,21,34,'#c35f37');windowArt(-6,-30,12,12);r(6,-14,2,3,gold);box(-7,-11,15,10,wood);
for(let j=0;j<3;j++){box(-21-j*3,j*4-3,43+j*6,5,'#945047');r(-20-j*3,j*4-3,41+j*6,2,j? '#a1b7db':cream)}
garland(-59,-43,118);star(0,-79,1.3);
for(let a of [-1,1]){r(a*18-1,-31,3,8,ink);box(a*18-3,-29,7,9,gold);r(a*18-1,-27,3,5,cream)}
},z)}
function lamp(x,y){at(x,y,()=>{shadow(0,0,10);box(-2,-52,5,52,'#594359');box(-5,-6,11,7,'#594359');box(-6,-58,13,16,gold,ink,2);r(-3,-56,6,10,cream);r(0,-56,1,10,'#ee9746');for(let i=0;i<7;i++)r(-i-1,-65+i,i*2+3,1,ink);
r(-8,-59,17,2,ink);r(-1,-67,3,4,gold);g.globalAlpha=.11;oval(0,-50,15,15,gold);oval(0,-50,22,22,gold);g.globalAlpha=1})}
function sky(w,h){r(0,0,w,h,'#101632');for(let j=0;j<16;j++)r(0,h*(.12+j*.055),w,h*.056+1,['#141b40','#161f48','#192350','#1e2859','#222e61','#293668','#323d70','#3d467d','#4e518c','#605d95','#76689d','#9571a1','#b07e9e','#db8e93','#ffa894','#ffbd97'][j]);
for(let i=0;i<200;i++){let x=rnd(i)*w,y=rnd(600+i)*h*.9;if(i%16===0&&S(t+i)>.1)shine(x,y,gold);else r(x,y,1+(i%7===0),1+(i%7===0),i%4?'#aabde9':cream)}
let mx=w*.81,my=h*.24;oval(mx,my,11,11,cream);oval(mx-4,my-4,10,10,'#192350')}
function flakes(w,h,leaves=false){if(save.reduce)return;for(let i=0;i<w*.36;i++){let x=(rnd(i)*w+S(i+t*.8)*7+w)%w,y=(rnd(i+667)*h+t*(6+rnd(i)*16))%h;
r(x,y,leaves?3:i%3?1:2,i%4?1:2,leaves?['#ffbc47','#da6038'][i%2]:'#e4f2ffc9')}}
function vista(w,h,mode='title'){
let y=R(h*.62),x=R(w/2),z=Math.min(1.28,h/288,w/217);
sky(w,y);
for(let j=0;j<3;j++)for(let i=0;i<w;i+=3){let b=y-31+j*16+S(i*.028+j)*8+S(i*.077)*4+rnd(i)*4;let c=['#565483','#363e70','#222c56'][j];r(i,b,3,h-b,c);if(i%9===0)for(let k=0;k<10;k++)r(i-k*.7,b-25+k*3,k*1.4+1,4,c)}
r(0,y-3,w,h-y+4,'#7898ca');
for(let i=0;i<w;i+=3){let b=R(y+8+S(i*.04)*4);r(i,b,3,h-b,'#aac8ed');r(i,b+9,3,h-b,'#bad7f6')}
for(let i=0;i<260;i++)r(rnd(i)*w,y+rnd(i*7)*(h-y),rnd(i*17)*6+1,1,i%3?'#97b6e0':snow);
for(let a of [-1,1])for(let i=0;i<w/2-45*z;i+=22)pine(x+a*(56*z+i),y-6+rnd(i)*10,(.6+rnd(i+5)*.72)*z,true,true);
for(let j=0;j<h-y;j++){let a=18*z+j*.64;r(x-a,y+j,a*2,1,'#d7e6fb');if(j%6===0)for(let k of [-1,1])r(x+k*(9*z+j*.11)+(j%12?2:-2),y+j,3,2,'#8ea4cd')}
if(mode==='dream')modern(x,y,.76*z);else cabin(x,y,z);
for(let a of [-1,1]){let u=x+a*86*z,v=y+28*z;at(u,v,()=>lamp(0,0),z);
for(let i=0;i<9;i++){let q=u+a*(8+i*12)*z;r(q,v-11*z,4*z,14*z,ink);r(q,v-11*z,4*z,3*z,cream);r(q,v-7*z,13*a*z,3*z,'#58374b')}
for(let j=0;j<w/2-91*z;j+=39)pine(x+a*(110*z+j),y+49*z+rnd(j)*48,(1.18+rnd(j+1)*.84)*z,true,true)}
if(mode==='title')titleDetails(w,h,x,y,z);
at(x,y+39*z,()=>{shadow(0,0,24);person(-9,0,true,1,0,'winter',mode==='hug'?'hug':'');person(9,0,false,3,0,'winter',mode==='hug'?'hug':'');if(mode==='title'){let a=-51+S(t*2);for(let i=0;i<6;i++)r(-6+i,a+i,13-2*i,1,pink);r(-5,a-2,4,2,pink);r(1,a-2,4,2,pink)}if(mode==='dream')puppy(31,1)},z);
flakes(w,h)}
function modern(x,y,z=1){at(x,y,()=>{shadow(0,0,96);for(let i=0;i<3;i++){let a=[87,95,71][i],v=-46*(i+1);
box(-a,v,a*2,47,'#272539',ink,3);r(-a+2,v+2,a*2-4,4,'#494353');r(-a,v-2,a*2,2,snow);
for(let k=-a+10;k<a-32;k+=36){box(k,v+10,33,31,'#eca660');r(k+1,v+11,31,17,'#ffdb87');r(k+15,v+10,2,31,ink);r(k+3,v+29,9,11,wood)}
if(i)for(let j=-a;j<a;j+=8)r(j,v+32,2,14,ink);r(-a,v+31,a*2,2,ink)}
box(-11,-37,23,37,'#684047',ink,3);r(4,-25,2,15,gold)},z)}
function facade(x,y,store=false,cafe=false){at(x,y,()=>{
box(-84,-100,169,100,store?'#d59063':'#b96245',ink,2);for(let i=-96;i<-4;i+=5)r(-82,i,165,1,'#793e453d');
for(let i=-72;i<75;i+=32)windowArt(i,-89,19,23,true);
box(-79,-51,159,49,'#7c3e3a');for(let i of [-69,26])windowArt(i,-40,42,32);box(-17,-44,34,44,'#4e3241');r(-14,-40,28,30,'#846074');r(-2,-41,3,41,ink);r(3,-23,2,7,gold);
if(store||cafe){box(-86,-61,172,18,cafe?'#3e7666':'#b73439');for(let i=-84;i<84;i+=12)r(i,-46,6,5,cream);
g.fillStyle=cream;g.font='13px Desna,Arial';g.textAlign='center';g.fillText(cafe?'К А Ф Е':'Пятёрочка',0,-49);
if(store){oval(-47,-54,10,10,cream);g.fillStyle='#bd2738';g.font='16px Desna,Arial';g.fillText('5',-47,-48);oval(-42,-63,4,2,'#5e984a')}}
else garland(-80,-55,160)
})}
function bench(x,y){shadow(x,y,24);for(let a of [-18,16])r(x+a,y-20,3,21,ink);for(let k of [-20,-14,-7,-4]){box(x-24,y+k,48,5,wood);r(x-23,y+k+1,46,1,'#eb9558')}}
function street(m){
let winter=['night','winter'].includes(m.season),ice=m.id==='rink',base={winter:'#bed6ef',night:'#799bc9',autumn:'#d49053',summer:'#a1a456',spring:'#a2c46a'}[m.season],road=winter?'#e1eaf9':m.season==='summer'?'#ffc18a':'#f3c383';
if(m.id==='shop'){base='#49405b';road='#636683'}
r(-500,-400,1660,1200,base);
for(let i=0;i<830;i++){let x=rnd(i)*840-100,y=rnd(i*7)*510-70;r(x,y,2+rnd(i)*4,2,i%3?'#55304223':'#fff4c666')}
for(let i=0;i<4;i++){let a=44-i*2;
let c=(m.id==='shop'?['#262640','#77708c','#3e3b58',road]:['#43253540','#f1cd9b','#80505a40',road])[i];r(-100,190-a*.75,850,1.5*a,c);r(315-a*.75,72,a*1.5,400,c);r(121,271-a*.52,389,a,c);for(let j of [154,485])r(j-a*.59,90,a*1.18,190,c)}
for(let i=0;i<360;i++)r(rnd(i)*640,164+rnd(i*43)*50,3,2,i%2?'#ffffdd50':'#7f52421f');
if(ice){oval(313,205,216,119,ink);oval(313,205,211,114,'#a4deec');oval(313,205,169,84,'#e0f8ff');oval(313,205,164,80,'#9ed0e5');for(let j=0;j<30;j++){let x=168+rnd(j)*270,y=135+rnd(j+8)*130;line(x,y,x+22,y-6,'#cbf0f7')}}
for(let i=-84;i<700;i+=28)tree(i,82+rnd(i)*12,m.id==='shop'?'evening':m.season,.85+rnd(i)*.45)
}

