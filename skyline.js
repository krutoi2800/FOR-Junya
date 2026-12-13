// Вечер на смотровой площадке. Неподвижные планы рисуем только при смене размера.
let cityPlate;
function duskGlow(x,y,rx,ry,c,opacity){
  g.save();g.translate(x,y);g.scale(rx,ry);
  let fill=g.createRadialGradient(0,0,0,0,0,1);
  fill.addColorStop(0,c);fill.addColorStop(1,c+'00');g.globalAlpha=opacity;g.fillStyle=fill;g.fillRect(-1,-1,2,2);g.restore()
}
function shadeRamp(y,h,stops,w){
  let ramp=g.createLinearGradient(0,y,0,y+h);
  for(let [v,k] of stops)ramp.addColorStop(v,k);
  g.fillStyle=ramp;g.fillRect(0,y,w,h)
}
function duskSky(w,h,cityOnly=false){
  shadeRamp(0,h,[[0,'#0c0c1a'],[.34,'#1b192e'],[.61,'#383043'],[.8,'#78505a'],[.95,'#d78661'],[1,'#ffb964']],w);
  let mx=R(w*(cityOnly?.87:w>h*1.7?.615:.75)),my=R(h*(cityOnly?.47:.225));
  duskGlow(w*.67,h*.97,w*.43,h*.52,'#ffbd77',.41);
  for(let j=0;j<w*h/102;j++){
    let x=rnd(j+1)*w,y=h*rnd(j*3+168)*.79;
    if(j%34===0)shine(x,y,'#eccdad7a');else r(x,y,1,1,['#faead360','#fff3ea97','#baa6d846','#dbb6974a'][j%4])
  }
  for(let i=0;i<64;i++){
    let y=(.2+rnd(i*71)*.73)*h,x=rnd(i+32)*w,a=16+rnd(i+3)*62;
    for(let k=0;k<a;k++){
      let d=Math.sin(Math.PI*k/a),b=d*(1+rnd(i+4)*12)*(.76+.22*S(k*.25+i)+.11*rnd(k));
      let q=y-k*.15;
      r(x+k-a*.5,q-b,1,b+1,i%4?'#15132440':'#edafa222');
      if(i%3===0&&d>.35)r(x+k-a*.5,q,1,1,'#ffb17a24')
    }
  }
  duskGlow(mx,my,35,35,'#ffd3ac',.18);
  oval(mx,my,9,9,'#ffdfa0');oval(mx-3,my-3,8,8,'#211d31');
  for(let j=0;j<3;j++){
    let ridge=R(h*(.84+j*.076));
    for(let x=0;x<w;x++){
      let bit=Math.abs(S((x+44*j)*.021))*.4+Math.abs(S(x*.043+j*3))*.11;
      let y=R(ridge+(bit-.25)*h*.21+S(x*.05)*2+S(x*.183)*1.2+rnd(x)*1.6);
      r(x,y,1,h+20-y,['#533545','#352838','#241d2c'][j]);
      if(j<2&&S(x*.055+.2)>0)r(x,y,1,rnd(x+3)*3,'#fec0a024');
      if(j===2&&x%2===0)r(x,y-rnd(x+7)*4,1,5,'#241d2c')
    }
  }
}
function cityBlock(x,base,w,h,j,far){
  let y=base-h,lit=far?['#ffb458','#ffeda3','#e68b51','#ffdb8d']:['#ffc06c','#ffebb1','#ee9462','#ffbc80'];
  let wall=(far?['#4a2d37','#352537','#542f3a','#61403e']:['#231e2b','#241923','#191721','#30222d'])[j%4];
  let dark=far?'#2a1e2d':'#100f19';
  r(x-1,y-1,w+2,h+2,dark);r(x,y,w,h,wall);
  let side=R(w*.29);r(x,y,side,h,far?'#2418296b':'#0e0e1b86');
  r(x+side,y,1,h,'#fab49328');r(x+w-1,y,1,h,'#ffac644a');
  if(j%3){r(x+3,y-3,w*.5,3,dark);r(x+4,y-3,1+w*.32,1,'#5d3c41')}
  if(!far&&j%3===0){
    r(x+w-4,y-11,1,11,dark);r(x+w-6,y-9,5,1,dark);r(x+w-4,y-12,1,1,'#ff8555')
  }
  if(j%4===0)r(x,y,w,1,'#c1835d69');
  for(let v=y+3;v<base-1;v+=far?4:6)for(let a=x+2;a<x+w-2;a+=far?4:5){
    let n=a*39+v*58,bright=rnd(n);
    let len=far?2:j%5===1?4:2;
    r(a,v,len,far?1:3,'#130e1c91');
    if(bright>(far?.5:.63)){
      let c=lit[Math.floor(4*rnd(n+3))],b=far?1:j%5===1?1:2;
      if(bright>.87)duskGlow(a+1,v+1,far?4:7,far?3:6,'#ff793d',far?.34:.44);
      r(a,v,len,b,c);
      if(!far&&b>1)r(a,v+2,2,1,'#ac523b')
    }
  }
  if(!far)duskGlow(x+w,base-1,w,h*.66,'#ff7032',.24)
}
function goldenTower(x,y){
  at(x,y,()=>{
    let wall='#302431',lit='#ffcb73',edge='#0d0e17';
    for(let a of [-1,1]){
      box(a*18-4,-47,9,49,'#372530',edge);
      for(let j=0;j<7;j++)r(a*18-1,-44+j*6,2,2,j%3?lit:edge)
    }
    for(let [w,v] of [[17,64],[14,73],[10,81]]){
      box(-w,-v,w*2+1,v+2,wall,edge);
      r(-w+1,-v+1,2,v,'#4b3036');r(w-3,-v+1,2,v,'#191826');
      r(-w,-v,w*2,1,'#090c14');r(-w+1,-v+1,w*2-2,1,'#91605a')
    }
    for(let i=-3;i<=3;i++){
      let top=75-Math.max(0,Math.abs(i)-1)*7;
      let a=i*5;r(a-1,-top,3,top,'#191421');r(a+2,-top,1,top,'#754a46');
      for(let j=0;j<11;j++)if(rnd(j*34+i+71)>.46)r(a,-top+2+j*6,1,3,j%3?'#ffd282':'#f6a257')
    }
    box(-9,-91,19,12,'#633436',edge,2);r(-8,-90,17,1,lit);
    for(let i=-6;i<=6;i+=3)r(i,-88,2,6,'#ffe290');
    r(-7,-94,15,4,'#372133');r(-6,-94,13,1,lit);
    for(let j=0;j<16;j++){
      let a=R(j*.4);r(-a,-110+j,2*a+1,1,'#da7641');r(-a,-110+j,1,1,lit);
      if(j%4===3)r(-a-1,-110+j,a*2+3,1,'#fff2a5')
    }
    r(0,-117,1,11,'#edd19e');shine(0,-117,'#fff3af');
    duskGlow(0,-96,30,30,'#ff8b31',.52);duskGlow(0,-86,16,13,'#ffba61',.45)
  })
}
function farCity(w,y,depth,towerX){
  let river=y+depth;
  r(0,y,w,depth+2,'#382538');
  for(let j=0;j<w*1.7;j++){
    let x=rnd(j)*w,v=R(y+rnd(j+43)*depth*.61);
    r(x,v,1+rnd(j+97)*3,1,['#ffce87','#eda05a','#ffdfab','#b65d42'][j%4]);
    if(j%7===0)duskGlow(x+1,v,6,3,'#ff8026',.4)
  }
  for(let a=1;a<6;a++){
    let x=w*a/6;
    line(x,y+3,x+(x-w*.5)*.54,river,'#ffac42',2);
    line(x,y+3,x+(x-w*.5)*.54,river,'#fff6b8')
  }
  for(let k=0;k<2;k++){
    let base=R(y+depth*(.72+.28*k));
    for(let j=0,x=-5;x<w;j++){
      let wide=R(7+rnd(247*j+k)*16),height=R(4+rnd(131*j+k)*depth*(k?.79:.51));
      cityBlock(x,base,wide,height,j+k*4,true);x+=wide+1
    }
    duskGlow(w*.56,base,w*.81,18,'#ff8f2f',.37)
  }
  if(towerX)goldenTower(towerX,river);
  for(let i=0;i<w*.3;i++){let x=rnd(i+16)*w;r(x,river-1-rnd(i)*2,2+rnd(71*i)*4,1,'#ffc980')}
}
function riverLights(w,base,deep){
  shadeRamp(base,deep,[[0,'#b26249'],[.2,'#744154'],[.63,'#40293e'],[1,'#231d30']],w);
  for(let j=0;j<w*.24;j++){
    let x=rnd(j*32)*w,n=R(deep*rnd(j+3)),color=['#ff8c43a8','#ffca72b0','#ffdfa05e','#c3785a5f'][j%4];
    for(let a=0;a<n;a++)if(rnd(a+j)>.32)r(x+S(a*j)*2,base+a,1+rnd(a+j*22)*5,1,color)
  }
}
function skylinePlate(w,h){
  let vertical=w<h,street=R(h*.817),far=R(h*(vertical?.553:.523)),deep=Math.max(26,R(h*.113));
  let tx=R(w*(vertical?.815:.879)),bank=far+deep;
  duskSky(w,far);farCity(w,far,deep,tx);
  riverLights(w,bank,street-bank);
  for(let j=0,x=-10;x<w;j++){
    let a=R(12+rnd(j+109)*26),k=rnd(j+62);
    let amp=Math.abs(x/w-.51)*1.64+.15;
    if(x<w*.37||x>w*.65)cityBlock(x,street,a,R(10+amp*(28+k*69)),j,false);
    x+=a+R(rnd(j+7)*6)
  }
  // Набережная, спускающаяся к огням моста.
  for(let i=0;i<w;i++){
    let d=i/w-.51,top=R(street-8-27*d*d-10*Math.abs(d)+2*S(i*.09));
    r(i,top,1,street-top,'#14131f');
    if(i%2===0)r(i,top-rnd(i)*4,1,5,'#14131f')
  }
  for(let j=0;j<41;j++){
    let x=R(w*rnd(j*71));if(Math.abs(x-w*.5)<w*.19)continue;
    let size=7+rnd(j+5)*27;
    for(let k=0;k<size;k++){let d=k*.28*(.9+.3*S(k*.8));r(x-d,street-size+k-10,d*2,2,'#14131e')}
  }
  let edge=street-15;
  for(let x=3;x<w;x+=19){
    r(x,edge-5,2,24,'#0e0e18');r(x+2,edge-4,1,19,'#755057');r(x-1,edge-6,4,2,'#191422')
  }
  r(0,edge-5,w,3,'#0e0c18');r(0,edge-6,w,1,'#97685b');r(0,edge+8,w,1,'#211925');
  shadeRamp(street,h-street,[[0,'#302638'],[1,'#100e1a']],w);
  for(let j=0;j<w*2.7;j++){
    let x=rnd(j+11)*w,y=street+rnd(j+8)*(h-street);
    r(x,y,2+rnd(j)*19,1,j%2?'#a7716030':'#100b213e')
  }
  for(let x of [w*.062,w*.468,w*.946]){
    for(let j=0;j<24;j++)r(x-2+S(j*4)*4,street+j,2+rnd(j)*8,1,'#fcaa6754')
  }
  let lampX=w*(vertical?.1:.402);
  at(lampX,street+4,()=>{
    r(-2,-59,5,58,'#100f19');r(1,-55,1,49,'#573037');
    box(-5,-16,11,17,'#271c28','#0c0a14',2);box(-7,-4,15,5,'#1c1420','#0d0b13');
    r(-5,-58,11,5,'#101019');r(-9,-59,19,2,'#080914');
    for(let j=0;j<15;j++){let v=R(8-j*.15);r(-v,-74+j,v*2+1,1,'#16111b');r(-v+2,-74+j,2*v-3,1,j>11?'#ffca6c':'#ffeb9e')}
    r(1,-75,2,16,'#60352c');r(-10,-76,21,3,'#15141c');
    for(let j=0;j<9;j++)r(-j,-84+j,j*2+1,1,'#16131c');
    r(-1,-88,3,6,'#0e0d16');r(-7,-79,6,1,'#694247');
    duskGlow(0,-67,52,55,'#ff952e',.31);duskGlow(0,-67,22,22,'#ffcc6c',.48);
    duskGlow(0,-1,43,9,'#ffa452',.18)
  });
  let fade=g.createLinearGradient(0,0,w,0);
  fade.addColorStop(0,'#05030a66');fade.addColorStop(.5,'#0b061106');fade.addColorStop(1,'#0e071028');
  g.fillStyle=fade;g.fillRect(0,0,w,h);
  for(let j=0;j<w*h/31;j++)r(rnd(j*191)*w,rnd(173+j*13)*h,1,1,j%3?'#07041012':'#fff2d00d')
}
function overlook(w,h,storyView=false){
  if(!cityPlate||cityPlate.width!==w||cityPlate.height!==h)cityPlate=pic(w,h,1,()=>skylinePlate(w,h));
  g.drawImage(cityPlate,0,0);
  let u=save.reduce?0:t;
  for(let j=0;j<29;j++){
    let x=w*rnd(j+139),y=h*(.12+rnd(j+44)*.3);
    if(C(u*1.2+j*3)>.94)shine(x,y,'#fff3cfaf')
  }
  let p=(u%11)/1.6;
  if(p>0&&p<1){
    let x=w*.86-p*w*.29,y=h*.04+p*h*.18;
    g.save();g.globalAlpha=Math.sin(p*Math.PI);line(x,y,x+w*.12,y-h*.073,'#ffd49c75');line(x,y,x+w*.044,y-h*.028,'#fff7dd');shine(x,y);g.restore()
  }
  let vertical=w<h,px=R(w*(storyView?.5:vertical?.51:.745)),py=R(h*(vertical?.907:.922));
  let scale=Math.min(w/(vertical?142:319),h/(storyView?225:188));
  if(storyView)scale*=.87;
  oval(px,py,Math.ceil(scale*46),R(scale*5),'#080813ab');
  duskGlow(px,py,54*scale,8*scale,'#da8566',.12);
  at(px,py,()=>showPair(storyView),scale);
  if(!save.reduce&&storyView!=='desna')for(let j=0;j<w*.26;j++){
    let y=(rnd(5+j)*h+u*(4+rnd(j)*11))%h;
    let x=rnd(j+13)*w+S(j+u*.53)*5;
    r(x,y,j%13?1:2,1,j%4?'#e1d8fc77':'#fff7dfcc')
  }
}
