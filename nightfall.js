// Ночная короткометражка. Каждая плоскость коридора сходится к точке (160,82).
function poly(color,...p){
  g.fillStyle=color;g.beginPath();g.moveTo(R(p[0]),R(p[1]));
  for(let i=2;i<p.length;i+=2)g.lineTo(R(p[i]),R(p[i+1]));
  g.closePath();g.fill()
}
function passage(){
  r(0,0,320,180,'#111020');
  for(let side of [-1,1])at(160,0,()=>{
    g.scale(side,1);
    poly('#273045',28,45,160,-20,160,197,28,112);
    poly('#151727',28,88,160,114,160,195,28,112);
    for(let i=0;i<34;i++){
      let x=28+R(Math.pow(1.083,i)*10);
      let top=56-x*.49;
      r(x,top,1,29+x*.69,'#21273d');r(x+1,top,1,29+x*.69,'#30364a');
      r(x,89+x*.20,2,7+x*.39,'#101728')
    }
    for(let [y,dy,c,w] of [[45,-.54,'#0c0f1b',4],[50,-.54,'#404963',2],[87,.20,'#434056',2],[89,.21,'#0b0e1e',3],[108,.61,'#444254',2],[110,.61,'#05091a',4]])line(28,y,162,y+134*dy,c,w);
    // Два дверных проёма с каждой стороны.
    for(let [x,z] of [[44,57],[106,150]]){
      const shape=(offset,c)=>poly(c,x+offset,64-x*.42+offset,z-offset,64-z*.42+offset,z-offset,94+z*.63-offset,x+offset,94+x*.63-offset);
      shape(0,'#0b0d1e');shape(2,'#574453');shape(4,'#191523');shape(5,'#262131');
      for(let y of [65,90])poly('#131325',x+6,y-2,z-6,y-6,z-6,y+14,x+6,y+11);
      oval(x+6,91,2,2,'#8e6246');r(x+5,90,1,1,'#df9f64')
    }
    // Потемневший портрет в раме
    poly('#141323',66,52,94,43,94,84,66,81);
    poly('#86634f',68,53,92,46,92,82,68,79);
    poly('#141424',70,54,90,49,90,80,70,78);
    oval(80,63,6,9,'#292032');oval(80,63,4,6,'#675159');r(76,60,8,2,'#1c1524');
    oval(80,74,8,4,'#443440');r(79,70,3,7,'#866051')
  });
  poly('#1a1b2c',132,112,188,112,320,180,0,180);
  for(let j=112;j<180;j++){
    let w=29+(j-112)*1.95;
    r(160-w,j,w*2,1,j<124?'#393047':j<143?'#302635':'#2a2333');
    let glow=14+(j-112)*.52;
    r(160-glow,j,glow*2,1,j%5===1?'#977b80':'#625872')
  }
  for(let j=0;j<390;j++){
    let v=112+rnd(j)*68,x=160+(rnd(84+j)-.5)*(52+(v-112)*3.9);
    r(x,v,rnd(j*52)*10,1,j%2?'#e7ebff18':'#0a0b1c60')
  }
  for(let j=-5;j<=5;j++)line(160+j*5.5,112,160+j*32,180,'#120f20');
  for(let y of [116,122,133,150,178])line(131-(y-112)*1.9,y,189+(y-112)*1.9,y,'#171725');
  r(130,42,60,71,'#111526');box(134,44,52,70,'#39405a','#090b14',3);
  box(139,48,42,65,'#091628','#856568',2);
  // За дверью старая лестничная площадка и окно
  box(143,52,34,60,'#4e667e','#141426',2);
  oval(166,65,8,8,'#a5bac1');oval(163,63,7,7,'#52677e');
  for(let i=0;i<28;i++)line(145+rnd(i)*29,72+rnd(i+5)*16,148+rnd(i)*25,100,'#1a2636',1);
  r(144,98,32,14,'#17162a');r(158,53,2,46,'#141225');r(144,73,32,2,'#211d31');
  for(let j=0;j<3;j++)r(144,101+j*5,32,1,'#4a4b64');
  // Трещины и отслоившиеся обои
  for(let a of [-1,1])for(let i=0;i<19;i++){
    let x=160+a*(61+rnd(i)*38),y=50+rnd(i+90)*69;
    line(x,y,x+2,y+5,'#0e12224a');line(x+2,y+5,x-1,y+7,'#0e122263')
  }
}
function hood(x,y,z,age,close){
  at(x,y,()=>{
    let black='#07060f',lit='#b2b1ad';
    oval(0,2,35,47,black);
    if(!close){
      oval(0,108,85,11,'#04050ecd');
      for(let j=0;j<16;j++)line(10*j-75,98,11*j-85,111+rnd(j)*11,black,4)
    }
    poly(black,-30,-16,-42,38,-62,61,-85,111,85,111,59,61,36,37,29,-16);
    for(let a of [-1,1]){
      for(let j=0;j<11;j++){
        let dx=a*(19+j*1.6);
        line(dx,-21+j,dx+a*4+j*.43,39+rnd(j)*26,j%3?'#13111c':'#242032',1)
      }
      line(a*36,44,a*56,83,'#242334',4);
      line(a*56,83,a*41,101,'#1e2133',5)
    }
    g.rotate(save.reduce?-.1:-.135+S(age*1.5)*.045);
    // Маска, вырезанная из старого дерева
    oval(0,-4,25,33,'#464156');oval(-1,-5,24,31,'#827c87');
    for(let j=-29;j<=33;j++){
      let w=R(Math.sqrt(Math.max(0,1-((j+2)/36)**2))*(j>8?24-(j-8)*.21:24));
      r(-w,j,w*2,1,j<-21?'#877f87':j>26?'#716879':'#a9a0a0');
      r(-w,j,Math.max(1,w*.26),1,'#68607a');
      r(w*.60,j,w*.4,1,'#797584');
      if(j<-4)r(-w*.5,j,w*1.02,1,'#bdb6af')
    }
    for(let i=0;i<62;i++){let x=rnd(i)*35-17,y=rnd(i*3)*49-24;r(x,y,1,1+rnd(i+98)*3,'#49374737')}
    for(let a of [-1,1]){
      oval(a*11,-5,10,9,'#625569');oval(a*11,-4,9,8,'#292132');oval(a*11,-4,8,7,black);
      for(let k=0;k<3;k++)r(a*12+k*2,1,1,3+rnd(k)*8,'#3a3042');
      let pupil=close?2:3;
      oval(a*10,-4,pupil,pupil,'#a74148');r(a*10-1,-5,2,3,'#ffe7c0');r(a*10-1,-5,1,1,'white');
      line(a*4,-12,a*15,-16,'#685563');
      line(a*15,-16,a*19,-15,'#554654')
    }
    line(-5,-28,-1,-21,'#40364d');line(-1,-21,-4,-18,'#40364d');line(-4,-18,0,-12,'#40364d');
    poly('#423345',0,1,-3,8,3,8);
    let gape=close?clamp(age*2,0,1):0;
    for(let j=-19;j<=19;j++){
      let curve=(j/19)**2,top=R(14-9*curve),h=1+R((1-curve)*(5+gape*9));
      r(j,top-1,1,h+3,'#675261');r(j,top,1,h,black);
      if(Math.abs(j)<16&&j%3!==0){r(j,top,1,1+rnd(j)*2,'#b9ad9b');if(h>8)r(j,top+h-2,1,2,'#9b9091')}
    }
    if(close)for(let a of [-1,1])for(let j=0;j<4;j++){
      let x=a*(28+5*j),dy=R(8*S(age*4+j)+j*3);
      line(x,52,x+a*5,23+dy,black,6);line(x+a*5,23+dy,x,12+dy,'#524759',5);
      line(x,12+dy,x-a*4,7+dy,lit,2)
    }
  },z)
}
function duskHall(f,u){
  let travel=clamp((u-1)/8,0,1),zoom=save.reduce?1:1+travel*.25;
  g.save();g.translate(160,82);g.scale(zoom,zoom);g.translate(-160,-82);g.drawImage(f.hall,0,0);
  let dark='#070711',lit='#b4c7ce';
  if(u>3.1&&u<5.55){
    let h=Math.min(1,(u-3.1)*1.8,(5.55-u)*2);
    g.save();g.beginPath();g.rect(141,50,38,64);g.clip();hood(183-18*h,76,.33,u,false);g.restore()
  }
  let door=clamp((u-5.22)*2.65,0,1)-clamp((u-8.5)*1.7,0,1);
  if(door>0){
    let w=R(38*door);
    g.save();g.beginPath();g.rect(141,50,w,63);g.clip();r(141,50,38,63,'#321f2c');
    for(let j of [54,83])box(145,j,30,25,'#271b28','#100e1e',2);
    oval(174,81,2,2,'#a9784b');g.restore();
    g.save();g.globalAlpha=door*.65;poly(dark,145,112,175,112,216,180,105,180);g.restore()
  }
  if(u>6&&u<8.5){
    for(let p of [80,240])for(let a of [-2,2])r(p+a,61,1,1,lit)
  }
  if(u>9.2&&u<11.55){
    let a=clamp((u-9.2)/2.3,0,1);hood(160,73-13*a,.44+.29*a,u,false);
    for(let j=0;j<4;j++)for(let d of [-1,1]){r(159+20*d,79+j*3,5,2,'#81737c');r(158+20*d,79+j*3,3,1,lit)}
  }
  let lampX=160+(save.reduce?0:S(u*2.7)*3);
  line(160,0,lampX,23,dark,2);oval(lampX,28,5,7,u>5.6?dark:'#ffdf9a');
  for(let j=0;j<10;j++)r(lampX-4-j,18+j,9+j*2,1,j===9?'#9e714c':'#22192b');
  if(u<5.6)lightPool(lampX,32,41,46,'#ffa04c',.32);
  g.restore();
  let aimX=(f.aim?.x??(160+(save.reduce?0:S(u*1.08)*42*(1-travel)))),aimY=f.aim?.y??(84+S(u*.9)*9);
  let rad=g.createRadialGradient(aimX,aimY,14,aimX,aimY,159);
  rad.addColorStop(0,'#05030a04');rad.addColorStop(.4,'#05030a40');rad.addColorStop(1,'#010107ef');
  g.fillStyle=rad;g.fillRect(0,0,320,180);
  for(let i=0;i<57;i++){
    let x=rnd(i)*320+(save.reduce?0:C(i+u*.44)*5),y=(rnd(i*8)*180+(save.reduce?0:u*2.2))%180;
    if(Math.hypot(x-aimX,y-aimY)<85)r(x,y,1,1,'#fff2dc56')
  }
  if(u>5.6&&u<8.9){r(0,0,320,180,'#04041663');if(u>7.05&&u<8.2)for(let x of [156,164])r(x,75,2,1,'#ffc794')}
  if(u>11.45)r(0,0,320,180,'#05040a')
}
function littleVisitor(f,u){
  let elapsed=u-14.4,k=save.reduce?1:clamp(elapsed*.95,0,1);
  g.save();g.globalAlpha=k;
  r(0,0,320,180,'#a45850');
  for(let x=0;x<320;x+=14)r(x,0,4,121,'#974d52');
  box(98,-9,124,145,'#6b3940',ink,4);box(105,-8,110,142,'#48283b','#c48057',3);
  box(115,-2,90,78,'#80515b',ink,3);windowArt(122,3,76,66,true);
  oval(202,77,5,5,gold);r(0,114,320,66,'#914343');
  for(let j=0;j<4;j++)r(0,117+j*17,320,3,'#72364a');
  for(let x of [43,277]){r(x-7,37,14,57,'#582c43');box(x-12,32,25,39,gold,ink,3);r(x-8,36,6,30,cream);lightPool(x,52,49,57,'#ffb256',.56)}
  oval(160,141,96,23,'#55253b');oval(160,139,92,20,'#c4674e');oval(160,139,85,16,'#e49c62');
  let bob=save.reduce?0:Math.abs(S(elapsed*5))*3;
  at(171,143-bob,()=>puppy(0,0),4);
  box(139,113-bob,41,26,cream,ink,2);line(141,115-bob,159,130-bob,'#bb7953',2);line(178,115-bob,159,130-bob,'#bb7953',2);pixelHeart(159,128-bob,1.34);
  pixelHeart(191,68-bob,1.75);g.restore()
}
