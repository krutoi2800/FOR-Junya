// Отдельная планировка и отделка для каждого помещения
const decor={
  bed:   ['#4f4562','#b17585','#a36476','#7b4858','#cc9085'],
  party: ['#538781','#d59969','#d19465','#8a5843','#e5ad7f'],
  cafe:  ['#406652','#e5c595','#f3deac','#a28368','#fcecca'],
  gifts: ['#375268','#987360','#906651','#5b3e40','#b58466'],
  dinner:['#3e213a','#564151','#584653','#352437','#735464'],
  movie: ['#263450','#695269','#634b65','#43374e','#876583'],
  cabin: ['#7a3f3d','#ab6140','#b56540','#773938','#d38250'],
  one:   ['#354e4e','#9b9f9e','#b9b8ab','#646973','#c9c4b7'],
  two:   ['#655166','#bd8b76','#b98167','#805354','#d7a185'],
  three: ['#282a55','#393856','#363959','#242340','#454665']
};
function lightPool(x,y,a,b,color,power=.2){
  g.save();
  for(let k=4;k>0;k--){
    g.globalAlpha=power*(5-k)/7;
    oval(x,y,R(a*k/4),R(b*k/4),color)
  }
  g.restore()
}
function bigWindow(x,y,w,h,look){
  let day=look==='day',snowy=look==='snow',violet=look==='city';
  box(x-3,y-3,w+6,h+7,'#ad7557',ink,2);
  r(x,y,w,h,day?'#83c6ce':violet?'#37305d':'#1f2c51');
  for(let i=0;i<5;i++){
    let colors=day?['#93d1d6','#a8e0df','#c7e9dd','#f8eabd','#ffdda3']:violet?['#55437a','#785184','#a56081','#d97a7b','#f2a178']:['#293766','#334873','#3d5a82','#5c78a2','#7799bd'];
    r(x,y+h*(.18+i*.105),w,h*.11+1,colors[i])
  }
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
  if(!day){for(let i=0;i<53;i++)r(x+rnd(i+x)*w,y+rnd(i+9)*h*.56,1,1,cream);oval(x+w*.72,y+14,6,6,'#ffe9b6')}
  if(day||snowy){
    for(let i=0;i<w+20;i+=12){
      let a=x+i,b=y+h-rnd(i)*9;
      if(day){
        r(a,b-20,3,28,'#665246');
        for(let j=0;j<4;j++)oval(a+S(j*2.7)*7,b-9-rnd(i+j)*22,9,10,['#50826b','#79a260','#a8bd59','#d6d77e'][j])
      }else pine(a,b+2,.36+rnd(i+x)*.44,true,true)
    }
    if(snowy){r(x,y+h-5,w,5,snow);for(let i=0;i<65;i++)r(x+rnd(i)*w,y+rnd(i+16)*h,1,1,'#e3efff')}
  }else{
    for(let j=0;j<2;j++)for(let i=0;i<w;i+=13){
      let size=R(h*(.16+.42*rnd(i+x+30*j))),a=x+i,b=y+h-size+j*8;
      r(a,b,13,size,j?'#252239':'#433557');r(a+2,b-2,5,3,'#383655');
      for(let f=3;f<size;f+=5)for(let k=0;k<3;k++)if(rnd(f+k*i)>.44)r(a+2+k*4,b+f,2,2,j?gold:'#f69870')
    }
  }
  for(let j=6;j<w;j+=68){line(x+j,y+h,x+j+25,y,'#ffffff20',4);line(x+j+7,y+h,x+j+32,y,'#ffffff29')}
  for(let i=0;i<=w;i+=34)r(x+i,y,3,h,ink);
  r(x,y+13,w,2,ink);r(x,y+h-2,w,3,ink);
  g.restore();
  box(x-5,y+h,w+10,5,'#c28660');r(x-4,y+h+1,w+8,1,cream)
}
function framedPicture(x,y,w=30,h=34,kind=0){
  box(x-2,y-2,w+4,h+5,'#734644',ink);box(x,y,w,h,'#ffe6b5','#dc9764',2);
  r(x+4,y+4,w-8,h-8,['#a95b70','#77b0ba','#463659'][kind]);
  oval(x+w*.65,y+10,4,4,gold);
  for(let i=4;i<w-4;i++){let hh=R((.43+.23*C(i*.25))*(h-12));r(x+i,y+h-4-hh,1,hh,kind===1?'#326052':'#532d52')}
}
function bookcase(x,y,w=60,h=58){
  box(x,y,w,h,'#4e3241',ink,2);
  for(let j=y+16;j<y+h;j+=18){
    for(let i=x+3;i<x+w-5;i+=5){
      let z=R(7+7*rnd(i+j));
      r(i,j-z,4,z,['#cf6c56','#e5af57','#599583','#ba7890','#85a4ba'][R(rnd(j*i)*4)]);r(i,j-z+2,4,1,'#ffe6ad')
    }
    r(x+1,j,w-2,3,'#b87148');r(x+1,j,w-2,1,'#f1ab6f')
  }
}
function pendant(x,y,z=1){
  at(x,y,()=>{
    lightPool(0,2,31,29,'#ffc25e',.27);
    oval(0,4,5,5,'#ffec99');
    for(let j=0;j<9;j++){r(-4-j,-6+j,9+j*2,2,ink);r(-3-j,-6+j,7+j*2,1,j===7?gold:'#a56539')}
    r(-11,3,23,2,'#ffbd50');r(-1,5,3,2,'#fff6d8')
  },z);
  r(x-1,18,2,Math.max(1,y-18-6*z),ink)
}
function mat(x,y,w,h,base,accent,circle=false){
  if(circle){
    oval(x,y,w,h,'#30233660');oval(x,y-2,w,h,base);oval(x,y-2,w-5,h-4,accent);oval(x,y-2,w-7,h-6,base);
    for(let j=0;j<26;j++)r(x+(w-13)*C(j*.242),y-2+(h-11)*S(j*.242),3,2,accent)
  }else{
    for(let j=-h+3;j<h;j+=4)r(x-w-3,y+j,w*2+6,2,accent);
    box(x-w,y-h,w*2,h*2,base,'#38243d',2);box(x-w+5,y-h+5,w*2-10,h*2-10,base,accent,2);
    for(let j=-w+14;j<w-9;j+=12)for(let i of [-1,1]){let u=y+i*(h-14);line(x+j-4,u,x+j,u-3,accent);line(x+j,u-3,x+j+4,u,accent);line(x+j-4,u,x+j,u+3,accent);line(x+j,u+3,x+j+4,u,accent)}
  }
}
function roomArt(m,s){
  let id=m.id,[wall,floor,other,joint,shineColor]=decor[id];
  r(-500,-400,1660,1200,'#14152a');
  box(60,8,495,326,joint,ink,5);r(70,18,475,294,wall);
  g.save();g.beginPath();g.rect(70,92,475,221);g.clip();
  let tile=['cafe','dinner','one','three'].includes(id);
  if(tile){
    let size=id==='cafe'?17:id==='dinner'?26:33;
    for(let y=91,j=0;y<320;y+=size,j++)for(let x=69,i=0;x<550;x+=size,i++){
      let color=(i+j)%2?floor:other;
      r(x,y,size-1,size-1,color);r(x+1,y+1,size-2,1,shineColor);
      if(id==='cafe'||id==='dinner'){let k=id==='cafe'?'#736355':'#bf9160';for(let d=-3;d<=3;d++)r(x-3+Math.abs(d),y+d,7-2*Math.abs(d),1,k)}
      if(id==='one')line(x+2,y+size-3,x+size-5,y+5,'#ffffff1d')
    }
  }else{
    for(let y=92,j=0;y<319;y+=11,j++)for(let x=0;x<550;x+=74){
      let a=x+j%2*37;
      r(a,y,73,10,rnd(a+y)>.46?floor:other);r(a,y,73,1,shineColor);
      for(let k=0;k<3;k++)r(a+3+rnd(x+k)*35,y+2+k*3,11+rnd(y+k)*21,1,'#441d3220')
    }
  }
  for(let i=0;i<10;i++)r(70,92+i*3,476,3,'rgba(22,16,39,'+(.34-i*.034)+')');
  g.restore();
  r(70,83,475,10,joint);r(70,84,475,2,shineColor);
  for(let i=0;i<25;i++)r(74+i*19,18,2,65,'#ffffff11');
  if(id==='cabin')for(let j=0;j<8;j++){r(70,17+j*9,475,2,'#572a31');r(70,19+j*9,475,1,'#cf7747')}
  if(id==='bed'){
    mat(292,215,95,58,'#864e73','#efad97',true);
    bigWindow(263,25,142,54,'city');framedPicture(188,32,31,38,1);framedPicture(223,39,23,27);
    bookcase(451,29,75,56);garland(99,22,150);garland(410,21,119);
    pendant(105,60);pendant(424,46,.7)
  }else if(id==='party'){
    mat(302,219,104,67,'#3b6d74','#efbe72');
    bigWindow(309,25,128,54,'city');bookcase(126,29,76,56);
    for(let j=0;j<3;j++)framedPicture(220+j*27,31+j%2*9,22,29,j);
    for(let i=0;i<230;i++)r(78+rnd(i)*457,101+rnd(i*5)*198,3,2,[cream,pink,gold,'#70d5be'][i%4]);
    for(let i=0;i<20;i++){let u=78+i*23,y=23+R(S(i*.44)*4);for(let j=0;j<11;j++)r(u+j*.6,y+j,14-j*1.2,1,[gold,pink,'#91dfc2'][i%3])}
    if(s>=3)garland(76,41,458)
  }else if(id==='cafe'){
    bigWindow(243,21,280,61,'day');
    box(91,24,128,51,'#293f3a','#915031',3);g.fillStyle=cream;g.font='bold 10px Arial';g.textAlign='center';g.fillText('КАФЕ   •   ДЕСНА',155,40);
    for(let i=0;i<3;i++){r(103,46+i*7,48+9*i,2,'#cfdfbb');r(188,46+i*7,19,2,gold)}
    for(let j of [292,376,477])pendant(j,44,.8);
    for(let i=0;i<6;i++)for(let j=0;j<85;j++)r(249+i*45-j*.43,93+j,30,1,'#fff9c434');
    mat(153,159,61,24,'#467260','#cfb479')
  }else if(id==='dinner'){
    bigWindow(96,21,425,57,'city');
    for(let x of [90,238,394,518]){
      for(let j=0;j<68;j++){let w=R(8+5*C(j*.074));r(x-w,18+j,2*w,1,'#79273f');r(x-4,18+j,4,1,'#ab3a4b')}
      r(x-7,59,15,4,gold)
    }
    for(let x of [161,315,461]){
      pendant(x,37,.8);
      for(let j=-3;j<=3;j++){let v=54-Math.abs(j)*3;r(x+j*5,35,1,v-34,'#ebaa66');oval(x+j*5,v,2,3,cream)}
      lightPool(x,61,44,32,gold,.19)
    }
    mat(311,221,84,57,'#752f48','#d69456',true);
    mat(166,207,58,39,'#752f48','#d69456',true);
    mat(444,147,55,34,'#752f48','#d69456',true)
  }else if(id==='gifts'){
    bigWindow(216,24,165,55,'day');bookcase(398,28,63,56);bookcase(466,28,62,56);
    framedPicture(159,29,34,41,1);pendant(103,48);
    mat(324,198,147,60,'#345466','#daae75');
    for(let j=0;j<9;j++){let x=189+j*29;line(x,20,x+29,20,ink);box(x+7,18,16,17,'#ffe8cd');r(x+9,21,12,10,j%2?'#885388':'#4c6b82');r(x+12,17,5,5,gold)}
  }else if(id==='movie'){
    bigWindow(390,24,124,56,'city');bookcase(81,26,103,56);
    for(let j=0;j<3;j++)framedPicture(213+j*54,25,43,50,j);
    mat(281,204,120,67,'#4a4064','#a87e9e');
    mat(444,222,48,36,'#877096','#dbc4bd',true)
  }else if(id==='cabin'){
    bigWindow(277,22,119,57,'snow');bigWindow(409,22,98,57,'snow');framedPicture(209,25,49,39,2);
    mat(305,216,99,66,'#963e40','#e6a462');
    mat(152,163,59,21,'#386253','#cf9a60');
    pendant(114,45);pendant(179,43);
    if(s>=4){garland(75,17,460);garland(270,71,244)}
  }else if(id==='one'){
    bigWindow(196,22,225,57,'day');
    for(let i=0;i<3;i++)box(83+i*35,24,34,52,'#48635e',ink,2);
    for(let x of [230,305,380])pendant(x,50);
    mat(429,222,68,56,'#607e7a','#f7be7e',true)
  }else if(id==='two'){
    bigWindow(300,25,122,53,'city');framedPicture(225,27,51,43,2);
    mat(329,182,115,91,'#b47071','#ffcf98');
    for(let x of [103,192,286,428])pendant(x,53,.77)
  }else if(id==='three'){
    bigWindow(199,19,228,66,'sky');bookcase(83,27,95,57);
    for(let i=0;i<16;i++)shine(205+rnd(i+4)*211,23+rnd(i+32)*28);
    r(70,90,475,2,'#75e7e2');
    mat(178,200,78,62,'#4a3971','#c176cc');
    mat(392,217,72,48,'#2e5062','#89d1c9',true);
    for(let x of [102,161,454,510])pendant(x,48,.74)
  }
  box(276,307,65,21,joint);r(279,309,59,3,shineColor);
  for(let j=0;j<4;j++){r(70+j*3,18,3,295,'rgba(21,19,43,'+(.22-j*.04)+')');r(542-j*3,18,3,295,'rgba(21,19,43,'+(.22-j*.04)+')')}
}
function roomLights(m){
  if(m.id==='cabin'||m.id==='one')lightPool(236,126,60,37,'#ff8b38',.23+S(t*7)*.04);
  if(m.id==='movie'&&s>=2)lightPool(276,137,78,68,'#6bc6ff',.24+S(t*3)*.03);
  if(m.id==='cabin'&&s>=4)lightPool(443,124,56,63,'#ffc837',.16+S(t*2)*.03);
  if(m.id==='dinner')for(let [x,y] of [[442,145],[310,236],[173,213]]){
    r(x+15,y-42,3,12,cream);oval(x+16,y-44+S(t*6)*.5,2,3,gold);lightPool(x+16,y-42,29,25,'#ffc853',.4)
  }
  if(m.id==='three'){lightPool(173,125,55,45,'#4bb7e5',.26);lightPool(474,222,55,60,'#ee6bec',.14)}
}
