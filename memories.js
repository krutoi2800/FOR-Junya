// Воспоминания на скамейке. Время в секундах от начала песни.
const summerLines=[
  [0,0,''],
  [5,1,'Шёл мимо парка и вспоминал тебя с листочком в волосах.'],
  [10,3,'На лавке я садился с краю. Вдруг ты сядешь рядом?'],
  [15,3,'Включал эту песню и хотел дать тебе второй наушник.'],
  [20,0,'Интересно, у вас в лагере тоже видно эту звезду?'],
  [29,1,'Помнишь тот листочек? Ты так смешно пыталась его разглядеть.'],
  [39,2,'Я скучал даже по тому, как ты греешь ладошки о кружку.'],
  [49,3,'И по тому, как ты смеёшься, когда я пою мимо нот.'],
  [59,0,'Хотелось спросить, как у тебя прошёл день. И слушать, слушать…'],
  [70,1,'Стоило услышать шаги, я сразу оборачивался.'],
  [80,0,'Я знал, что ты скоро вернёшься. А всё равно плакал.'],
  [91,3,'Вот бы сейчас твоё тихое «Сень, подвинься».'],
  [102,3,'Я бы подвинулся. И всё равно сел бы поближе.'],
  [114,0,'Я считал, сколько ещё осталось до конца смены.'],
  [126,1,'Представлял, как увижу тебя и побегу обнимать.'],
  [138,3,'А что скажу, так и не придумал.'],
  [146,0,'Соскучился я по тебе, Жунь. Очень.']
];
function pixelHeart(x,y,z=1,col='#ff7084'){
  at(x,y,()=>{
    for(let [k,width] of [0,9,9,9,7,5,3,1].entries())if(width)r(-(width-1)/2,k-4,width,1,col);
    r(-3,-4,3,1,col);r(1,-4,3,1,col);r(0,-3,1,1,'#ac445c');r(-3,-2,2,1,'#ffe7c0')
  },z)
}
function looseLeaf(x,y,u){
  at(x,y,()=>{g.rotate(.65+S(u)*.6);oval(0,0,4,2,'#ac4232');oval(0,-1,3,2,'#ff912a');
    line(-5,0,2,-1,gold);r(-1,-3,1,2,'#ffe89a')})
}
function thoughtShape(extra,col){
  for(let [x,y,a,b] of [[0,2,44,21],[0,-9,24,17],[-23,-7,16,14],[23,-7,16,14],[-36,2,13,12],[36,2,13,12],[-22,10,16,12],[22,10,16,12],[0,11,18,14]])oval(52+x,29+y,a+extra,b+extra,col)
}
let dreamMask=null,dreamCanvas=null;
function paintThought(which,u){
  if(!dreamMask){
    dreamMask=pic(104,58,1,()=>thoughtShape(0,'#fff'));
    dreamCanvas=pic(104,58,1,()=>{})
  }
  let orig=g;g=dreamCanvas.getContext('2d');g.clearRect(0,0,104,58);
  let palette=[['#7f83c2','#f8b081','#544769'],['#e58460','#ffd492','#b56244'],['#b36153','#ffcd88','#905447'],['#616bb1','#ef93a3','#594575']][which];
  r(0,0,104,58,palette[0]);r(0,21,104,34,palette[1]);r(0,38,104,20,palette[2]);
  if(which===0){
    oval(76,20,6,6,'#fff5b4');
    for(let x of [6,24,78]){box(x,29,18,11,'#aa6549');for(let i=0;i<9;i++)r(x+8-i,21+i,2+i*2,1,'#794356');r(x+4,32,5,5,gold);r(x+10,32,4,8,'#5d344a')}
    for(let a of [12,20,81,91])pine(a,44,.38,false);
    for(let i=0;i<14;i++){let x=i*8,y=7+S(i*.24)*6;line(x,y,x+8,7+S((i+1)*.24)*6,ink);for(let v=0;v<4;v++)r(x+1+v*.5,y+v+1,5-v,1,[cream,pink,gold,'#70dfce'][i%4])}
    person(51,49,false,0,0,'summer','wave');
    line(55,30,60,37,ink,4);line(60,37,65,33,ink,4);let dx=66+S(u*4)*3;
    line(65,33,dx,26,ink,4);line(66,34,dx+1,27,'#ffc69e',2);oval(dx+1,26,3,3,ink);oval(dx+1,26,2,2,'#ffc69e');
    pixelHeart(36,23+S(u*2),.87)
  }
  if(which===1){
    for(let i=0;i<8;i++){let a=9+i*13;r(a,20,4,20,'#9b5039');oval(a,18,12,11,i%2?'#f8ab47':'#b95139')}
    for(let j=0;j<12;j++)r((j*31+u*5)%104,(j*17+u*8)%49,3,2,gold);
    person(39,50,true,1,0,'autumn');person(62,50,false,0,0,'autumn');looseLeaf(67,21,u);
    pixelHeart(49,12,1)
  }
  if(which===2){
    windowArt(17,4,70,30);person(39,50,true,1,0,'summer');person(63,50,false,0,0,'autumn');
    oval(51,49,38,9,wood);oval(51,46,37,8,'#d79861');
    for(let a of [39,61]){box(a-4,38,10,10,cream);oval(a,39,4,1,wood);for(let i=0;i<6;i++)r(a+S(i+u*3),36-i,2,1,'#fffeebaa')}
    pixelHeart(51,18+S(u),.9)
  }
  if(which===3){
    for(let i=0;i<36;i++)r(rnd(i)*102,rnd(i*2)*29,1,1,cream);
    for(let a of [9,20,79,90]){r(a,23,10,16,'#735082');r(a+3,28,2,3,cream)}
    bench(52,51);person(42,49,true,0,0,'summer','sit');person(61,49,false,0,0,'autumn','sit');
    line(34,26,41,38,cream);line(69,26,63,38,cream);line(41,38,51,43,cream);line(63,38,51,43,cream);
    box(49,39,6,8,'#72699a');r(51,40,2,2,snow);
    for(let j of [24,80]){let y=21+S(u*2+j)*2;oval(j,y,2,1,ink);r(j+1,y-6,1,6,ink);r(j+2,y-6,3,2,ink)}
    pixelHeart(52,10+S(u),.81)
  }
  g.globalCompositeOperation='destination-in';g.drawImage(dreamMask,0,0);
  g.globalCompositeOperation='source-over';g=orig
}
function thoughts(b,x,y){
  let i=0;while(i+1<summerLines.length&&b.clock>=summerLines[i+1][0])i++;
  let [time,which,lineText]=summerLines[i];
  if(i!==b.caption){b.caption=i;$('benchLine').textContent=lineText||b.message}
  let u=save.reduce?0:b.clock,age=b.clock-time;
  let z=Math.min(1.63,(y-63-H*.175)/58,W/121);
  let cx=x+R(2+S(u*.66)*2),cy=R(y-70-z*28+S(u*1.35)*1.5-Math.min(32,Math.max(0,H-264)*.23));
  for(let j=0;j<3;j++){
    let a=(j+1)/4,px=x-20+(cx-x+10)*a,py=y-58-(y-58-cy-z*21)*a;
    oval(px,py,j+2,j+2,'#68506f');oval(px,py-1,j+1,j+1,'#fff5d5')
  }
  paintThought(which,u);
  at(cx,cy,()=>at(-52,-29,()=>{
    thoughtShape(3,'#845775');thoughtShape(2,'#fff6db');g.drawImage(dreamCanvas,0,0);
    if(!save.reduce&&age<.55){g.save();g.globalAlpha=(1-age/.55)*.57;thoughtShape(0,'#fff1c8');g.restore()}
    shine(13,15);shine(93,39)
  }),z)
}
function pairPosition(boy){
  let u=save.reduce?3:t-poseStart,returning=effect==='return',a=boy?-1:1;
  let gap=returning?8+Math.max(0,1-u/1.32)*51:effect==='warmCups'?17:11;
  let step=returning&&u<1.32?R(S(u*12)):0;
  let cx=clamp(P.x,79,526),cy=P.y;
  let start=boy?B:P,k=returning?1:clamp(u/.45,0,1);
  return {x:start.x+(cx+gap*a-start.x)*k,y:start.y+(cy-start.y)*k,step,dir:boy?1:3}
}
function littleMoments(){
  let u=save.reduce?1.9:t-poseStart,y=P.y,x=clamp(P.x,79,526);
  if(effect==='leaves'){
    for(let j=0;j<18;j++)r(x+S(j+u*2)*49,y-54+(rnd(j)*50+u*23)%56,4,2,j%2?gold:wood);
    looseLeaf(x+13+Math.max(0,1-u)*S(u*6)*14,y-32-Math.max(0,1-u)*24,u)
  }
  if(effect==='warmCups'){
    for(let a of [-1,1]){
      let h=x+a*(12-7*clamp((u-.35)*1.6,0,1)),v=y-15+R(S(u*2)*2);
      line(x+a*16,y-14,h,v,ink,4);box(h+a*5-3,v-2,6,6,wood,cream);
      box(h-4,v-4,9,10,cream);oval(h,v-3,3,1,wood);
      for(let j=0;j<14;j++)r(h+S(u*4+j*.44)*1.5,v-j-6,1,1,'#ffebcfb0')
    }
  }
  if(effect==='mittens'&&u>.32){
    let h=y-14-R(4*clamp(u-.35,0,1));
    for(let a of [-1,1]){line(x+10*a-2,y-16,x-2,h,ink,5);oval(x+a*2,h+2,3,2,'#ffbc88')}
    r(x-6,h,1,4,ink);r(x+3,h,1,4,gold)
  }
  let v=u-(effect==='return'?1.16:effect==='warmCups'?.92:.36);
  if(v<0)return;
  for(let j=0;j<3;j++){
    let q=v-j*.23;if(q<0||q>2.4)continue;
    g.save();g.globalAlpha=clamp(2.4-q,0,1);
    pixelHeart(x+[0,-13,13][j]+S(q*3)*2,y-42-q*9,(j?.76:1.13)*Math.min(1,.26+q*4),j===1?'#ffad99':'#ff6576');
    g.restore()
  }
}
