

function rinkBorder(){
  for(let sign of [-1,1]){
    let cx=313+sign*192;
    for(let i=0;i<16;i++){
      let x=cx+sign*(rnd(i)*56-10),y=100+rnd(i*9)*30;
      oval(x,y,10,5,'#8baace');oval(x,y-2,10,4,'#e3f2ff')
    }
    for(let i=0;i<2;i++){
      let x=313+sign*(i?227:147),y=i?168:111;
      lamp(x,y);lightPool(x,y-51,24,24,'#ffb04e',.26);
      lightPool(x,y,27,9,'#ffce87',.31)
    }
    bench(313+sign*228,281)
  }
  for(let x=86;x<540;x+=2){
    let u=(x-86)/454;
    let y=111-56*4*u*(1-u)+12*S(Math.PI*4*u)**2;
    r(x,y,2,1,'#383151');
    if((x-86)%14===0){
      let c=[gold,cream,pink,'#91e7cd'][(x-86)/14%4];
      r(x,y,1,3,ink);oval(x,y+4,2,2,c);r(x,y+3,1,1,'white');
      lightPool(x,y+4,7,7,c,.28)
    }
  }
  for(let j=0;j<20;j++){
    let u=j*.16,x=313-213*C(u),y=205-116*S(u);
    r(x-1,y-8,3,7,'#497398');r(x-1,y-9,3,2,'#efffff');
    if(j)line(x,y-6,313-213*C(u-.16),199-116*S(u-.16),'#e7f2ff',2)
  }
}
function skateMarks(){
  g.save();
  g.beginPath();g.ellipse(313,205,209,111,0,0,Math.PI*2);g.clip();
  for(let i=1;i<tracks.length;i++){
    let a=tracks[i-1],b=tracks[i],d=dist(a,b);
    if(t-b.time>7||d>18||d<1)continue;
    g.globalAlpha=(1-(t-b.time)/7)*.64;
    let ux=(b.y-a.y)*3/d,uy=(a.x-b.x)*3/d;
    for(let j of [-1,1])line(a.x+j*ux,a.y+j*uy,b.x+j*ux,b.y+j*uy,'#f1ffff')
  }
  g.restore()
}
// Мелкие детали переднего плана и городской застройки.
function crown(x,y,season,z){
  const seed=R(x*13+y*7),warm=season==='autumn'||season==='evening',variety=rnd(seed);
  let palette=season==='evening'?
    (variety<.43?['#28243b','#562841','#8d3847','#c66141','#e3934c']:['#281f3b','#583043','#923c45','#bc5351','#f17d53']):
    season==='autumn'?(variety<.5?['#5b3040','#9e4034','#c95a2e','#ee862a','#ffca56']:['#673336','#a14c2b','#df7931','#ffb438','#ffe478']):
    season==='spring'?(variety<.25?['#433047','#944e68','#dc7a85','#f3aba3','#ffe8d9']:['#304747','#36604e','#689544','#9aba52','#d8e87a']):
    ['#282d46','#265047','#477657','#72994e','#c1cc69'];
  const [a,b,c,d,e]=palette;
  at(x,y,()=>{
    shadow(0,0,20);
    for(let i=0;i<10;i++)r(-5+rnd(seed+i)*11,-2+rnd(i)*4,3,1,c);
    for(let j=0;j<3;j++){
      line(-3,-8,j*8-9,1,ink,3);line(-3,-9,j*8-9,0,'#91513f',2)
    }
    box(-4,-45,9,44,'#6e3d3f');r(-2,-24,2,20,'#b96745');r(2,-28,1,17,'#43283b');
    for(let j=-1;j<2;j++){line(0,-14,17*j,-38,a,4);line(0,-14,17*j,-38,'#965345',2)}
    let clusters=[[-15,-33],[13,-34],[1,-32],[-18,-43],[17,-46],[6,-46],[-8,-45],[-7,-55],[9,-54],[0,-61]];
    clusters.forEach(([u,v],j)=>{
      let k=seed+j*40;x=R(u+rnd(k)*4-2);y=R(v+rnd(k+9)*7-3);
      let w=10+R(rnd(k+4)*5),h=8+R(rnd(k+19)*5);
      oval(x,y,w,h,a);oval(x,y-2,w-1,h-1,b);oval(x-2,y-4,w-2,h-3,c);
      for(let i=0;i<17;i++){
        let dx=R((rnd(k+i)-.5)*w*1.63),dy=R(rnd(k+40+i)*h*.86);
        let shade=dy<3?d:dy<6?c:b;
        r(x+dx-2,y+dy-h+1,4,3,shade);
        r(x+dx,y+dy-h,3,1,dy<2?e:shade);
        if(i%4===0)r(x+dx,y+dy,2,2,b)
      }
      r(x-6,y-h+1,5,2,e);r(x-2,y-h+3,4,2,d)
    });
  },z*(.91+variety*.17))
}
function textureProps(type,x,y,m){
  at(x,y,()=>{
    if(type==='bed'){
      r(-41,-11,84,12,'#40627b');
      for(let a=-39;a<41;a+=7)r(a,-10,2,10,'#81a5a9');
      r(-42,2,85,2,'#34506d');
      for(let i of [-52,52]){
        box(i-10,-13,21,15,'#995249');r(i-6,-9,12,2,'#dda65a');r(i-2,-6,5,1,gold);
        r(i,-30,2,16,ink);r(i-5,-16,11,2,gold);
        for(let j=0;j<9;j++)r(i-5-j*.37,-32+j,11+j*.79,1,j===8?wood:'#ffcd84');
        lightPool(i,-23,23,19,'#ffb645',.32)
      }
    }
    if(type==='sofa'){
      r(-44,-3,88,2,'#612d46');
      for(let j of [-35,34]){box(j,-1,6,5,wood);r(j,-1,6,1,gold)}
      for(let j of [-23,23]){r(j-8,-21,17,3,'#ecb876');r(j-6,-29,12,1,'#fffbdd');r(j-1,-26,2,2,'#e1ac74')}
      if(m.id==='movie'||m.id==='three'){for(let i=0;i<5;i++)r(-43+i*4,-23,4,22,i%2?'#627497':'#4b5883');r(-43,-9,20,2,cream)}
    }
    if(type==='table'){
      for(let j=0;j<5;j++)r(-25+j*10,-7+Math.abs(j-2)*-1,8,1,'#ffc58666');
      if(m.id==='cafe'){
        box(-6,-44,12,20,'#eff0d0');r(-5,-33,10,7,'#8fbbb2');r(-3,-48,6,7,'#bdd6c4');
        for(let j=-1;j<=1;j++){line(0,-44,7*j,-51,'#407148',1);oval(7*j,-52+Math.abs(j),4,3,j?cream:gold)}
        if(x!==442){box(-25,-36,10,11,cream);oval(-20,-35,4,2,wood);oval(19,-22,9,5,cream);oval(19,-23,6,4,'#814437');r(15,-26,8,2,pink)}
      }else if(m.id==='gifts'||m.id==='party'||m.id==='cabin'){
        if(m.id==='party'&&s>=2){oval(0,-23,13,6,'#a93d50');r(-12,-34,25,11,'#ffdbb0');oval(0,-34,12,6,cream);for(let i=-1;i<2;i++){r(i*6,-43,2,9,pink);oval(i*6,-45,1,2,gold)}}
        if(m.id==='cabin')for(let a of [-1,1]){box(a*27-5,-26,10,10,'#3f735d');oval(a*27,-26,4,2,'#633738');r(a*27-1,-23,3,4,cream)}
      }else if(m.id==='two'){
        box(-21,-37,43,23,'#925947');for(let j of [-1,1]){box(j*9-9,-36,19,20,cream);box(j*9-7,-34,15,12,j===1?'#608598':'#c48673');r(j*9-4,-20,9,1,wood)}
      }
    }
    if(type==='plant'){
      box(-11,-20,23,5,'#c66441');r(-9,-19,18,1,'#f4af6c');r(-6,-13,3,11,'#f59759');
      for(let k=-2;k<=2;k++){let a=k*7,v=-47+Math.abs(k)*8;line(a,v-5,a-1,v+4,'#407757');r(a-3,v-4,2,5,'#a6c45e')}
    }
    if(type==='stair'){
      for(let j of [-34,31]){
        box(j,-62,5,64,'#99573d');r(j+1,-59,1,58,'#ecc777');oval(j+2,-64,4,4,gold);
        for(let k=0;k<6;k++)r(j-1,-45+k*8,7,2,ink)
      }
    }
    if(type==='wardrobe'){
      for(let a of [-17,17]){
        box(a-11,-64,22,39,'#527087');r(a-9,-61,18,1,'#dbc5a0');
        for(let k=0;k<4;k++){let u=a-8+k*4;r(u,-60,1,4,ink);r(u,-56,4,24+rnd(k)*4,[cream,pink,'#5e3d53','#ddb777'][k])}
        line(a-9,-40,a+5,-62,'#ffffff50',2);line(a-6,-32,a+8,-54,'#ffffff30',1)
      }
    }
    if(type==='fire'){
      box(-26,-43,53,4,'#632d3c');for(let i=-20;i<25;i+=7)oval(i,-51,5,3,i%3?'#285a49':'#388467');
      for(let i=-19;i<25;i+=11)r(i,-51,3,3,pink)
    }
    if(type==='gift'&&s<({236:1,375:2,444:3}[x])){
      for(let a of [-1,1]){oval(a*5,-29,3,1,'#aa6549');line(0,-27,a*8,-15,gold,2)}
      r(5,-16,7,8,cream);r(7,-14,3,2,pink)
    }
    if(type==='shop'||type==='flat'||type==='cafe'){
      for(let j=0;j<5;j++)r(-72+j*32,-65,22,2,'#753d3c');
      for(let i of [-47,47]){
        for(let j=-16;j<17;j+=6){
          let h=3+R(rnd(j)*5);r(i+j,-10-h,4,h,['#476175','#925349','#75965a'][Math.abs(j)%3]);r(i+j+1,-10-h,2,1,cream)
        }
        line(i-18,-20,i-8,-37,'#ffffff53',2);line(i-15,-16,i-5,-33,'#ffffff39',1)
      }
      for(let j=0;j<3;j++){r(-19-j*3,j*3,38+j*6,3,'#55415a');r(-19-j*3,j*3,38+j*6,1,'#c48f73')}
      for(let i of [-22,22]){box(i-3,-33,7,11,gold);r(i-1,-31,3,7,cream);lightPool(i,-28,13,12,'#ffc363',.26)}
    }
  })
}
function titleDetails(w,h,x,y,z){
  for(let a of [-1,1]){
    let lx=x+a*86*z,ly=y+28*z;
    lightPool(lx,ly,31*z,8*z,'#ffcb71',.22);
    lightPool(lx,ly-50*z,26*z,28*z,'#ffc760',.23);
    for(let j=0;j<w/2-91*z;j+=39){
      let u=x+a*(110*z+j),base=y+49*z+rnd(j)*48,scale=(1.18+rnd(j+1)*.84)*z;
      for(let k=0;k<3;k++){
        let y0=base-(42-k*13)*scale;
        for(let i=-2-k;i<=2+k;i++){
          let v=y0+C(i*.7)*2*scale,w=u+i*3*scale;
          let c=[gold,'#f67b80','#a4ffdc'][(i+k+6)%3];
          if(save.reduce||C(t*2+i+k+j)>-.6){r(w,v,2,2,c);lightPool(w,v,4,4,c,.16)}
        }
      }
    }
  }
  lightPool(x,y+5*z,42*z,12*z,'#ffcd79',.34);
  lightPool(x,y-65*z,22*z,18*z,'#f99839',.15)
}
