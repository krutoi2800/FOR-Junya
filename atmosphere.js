// Цвет света привязан к сцене и к координатам источников света.
let fieldMask=null;
function vignette(){
  if(!fieldMask||fieldMask.width!==W||fieldMask.height!==H){
    fieldMask=pic(W,H,1,()=>{
      g.save();g.scale(W,H);
      let fill=g.createRadialGradient(.5,.46,.21,.5,.5,.76);
      fill.addColorStop(0,'#0a071300');fill.addColorStop(.63,'#0c091a1d');fill.addColorStop(1,'#0706118c');
      g.fillStyle=fill;g.fillRect(0,0,1,1);g.restore()
    })
  }
  g.drawImage(fieldMask,0,0)
}
function sceneTint(m){
  const wet=m.id==='shop',cozy=['cabin','dinner','movie','party','gifts','bed'].includes(m.id);
  if(wet){
    r(-150,-140,940,690,'#130d293b');
    for(let x of [427,522]){
      for(let j=0;j<68;j++){
        let spread=22+j*.24;
        r(x-spread,115+j,spread*2,1,'rgba(255,168,65,'+((68-j)*.002)+')')
      }
      duskGlow(x,101,64,61,'#ffb23f',.36)
    }
    duskGlow(479,67,103,23,'#ff5e3a',.26);
    for(let j=0;j<16;j++){
      let v=R(rnd(j)*42),a=419+rnd(j+1)*99;
      r(a+S(j+t)*1.5,124+v,1+rnd(j*3)*12,1,'#ffae644d')
    }
  }else if(m.season==='night')r(-120,-40,900,560,'#170e2f47');
  else if(cozy){
    r(0,-95,620,470,m.id==='dinner'||m.id==='movie'?'#10071d31':'#1c102113');
    if(m.id!=='movie')duskGlow(308,83,199,119,'#ffbe70',.136);
    for(let o of m.objs){
      if(o.name==='fire')duskGlow(o.x,o.y-19,74,60,'#ff752e',.32);
      if(o.name==='table'&&m.id==='dinner')duskGlow(o.x+16,o.y-42,50,54,'#ff9e44',.23)
    }
  }else if(!m.inside&&m.id!=='rink'){
    r(-120,-100,900,590,m.season==='winter'?'#1d22431d':m.id==='desna'?'#22112535':'#48122d19');
    if(!m.city)duskGlow(137,120,207,144,'#ffb248',.14)
  }
  if(!m.inside){
    for(let o of m.objs)if(o.name==='lamp'){
      duskGlow(o.x,o.y-53,45,46,'#ffab40',wet?.33:.24);
      duskGlow(o.x,o.y-52,14,16,'#ffe58f',.44);
      duskGlow(o.x,o.y,48,13,'#ffb13c',.16)
    }
  }
  if(wet||m.season==='night'){
    for(let a of [P,B]){
      let h=0;
      for(let o of m.objs)if(o.name==='lamp')h=Math.max(h,1-dist(a,o)/103);
      if(h>0)duskGlow(a.x,a.y-23,20,26,'#ff9f45',h*.26)
    }
  }
}
function twilightStrip(w,h,deep,sunset){
  return pic(w,h+deep,1,()=>{
    duskSky(w,h,true);
    if(sunset)duskGlow(w*.72,h*.8,w*.41,h*.75,'#ff8047',.36);
    farCity(w,h,deep,null);
    let b=h+deep;
    for(let i=0,x=-10;x<w;i++){
      let n=8+R(18*rnd(i+5));
      if(i%4!==1)cityBlock(x,b,n,8+R((.22+rnd(i+73))*deep*1.35),i,false);
      x+=n+R(rnd(i+6)*9)
    }
    for(let j=0;j<w*.1;j++){let i=rnd(j*17)*w;r(i,b-1,2,1,cream);duskGlow(i,b-2,7,5,'#ff9944',.43)}
  })
}
function benchHorizon(b,y){
  let bank=y-53,h=bank-22;
  if(!b.plate||b.plate.width!==W||b.plate.height!==H)b.plate=pic(W,H,1,()=>{
    g.drawImage(twilightStrip(W,h,22,true),0,0);
    riverLights(W,bank,38);
    shadeRamp(y-18,H-y+18,[[0,'#302136'],[1,'#0a0a16']],W);
    for(let k=0;k<8;k++){
      let v=y-14+k*k*2;
      r(0,v,W,1,'#08071066');r(0,v+1,W,1,'#ccadac1a');
      for(let j=0;j<10;j++)r(rnd(k*91+j)*W,v,1,k*3,'#140c1c')
    }
    duskGlow(W*.5,y-9,90,42,'#e68860',.13)
  });
  g.drawImage(b.plate,0,0)
}
let bankPlate;
function townRiver(u){
  if(!bankPlate)bankPlate=pic(670,230,1,()=>{
    g.drawImage(twilightStrip(670,124,39,true),0,0);riverLights(670,163,67);
    for(let i=0;i<32;i++){
      let x=i*14;
      r(x,153+R(S(i*.25)*3),1,7,contour);r(x-1,152+R(S(i*.25)*3),3,2,cream);
      duskGlow(x,154,7,8,'#ffaa30',.44)
    }
  });
  g.drawImage(bankPlate,-15,-119);
  for(let i=0;i<160;i++){
    let y=rnd(i+51)*62,x=rnd(i+1)*632+S(u*.97+i)*4;
    r(x,44+y,1+rnd(i+9)*12,1,i%3?'#eda66069':'#1911266d')
  }
}
function cityPerson(i,clothes,hair,skin,shade,v,trim){
  at(0,-24,()=>{
    g.scale(.5,.5);
    oval(0,0,17,17,contour);oval(-1,-1,16,15,hair);
    oval(6,5,11,10,contour);oval(6,5,10,9,skin);
    r(1,1,14,7,skin);r(10,2,4,5,contour);r(11,2,1,1,cream);
    r(5,8,5,2,'#de8172');r(11,10,3,1,'#a0474d');
    oval(-3,6,3,4,skin);r(-3,6,2,2,'#b45653');
    for(let j=0;j<6;j++){
      let x=-12+5*j,y=R(-7+S(i*5+j)*2);
      oval(x,y,5,5,hair);r(x-3,y-3,5,1,'#fedb9e57');r(x-4,y,2,4,'#2a0a192d')
    }
    cutout(hair,-14,-8,3,-8,0,6,-3,1,-7,11,-11,11,-12,7,-14,8);
    r(-11,-1,2,8,'#efba8e42');
    if(i===9||i===11){oval(-11,-9,6,6,hair);r(-16,-4,8,27,hair);r(-15,-4,2,22,'#fff0aa48')}
    if(i%3===0)oval(-14,1,5,6,hair);
    if(i%3===1){box(6,0,10,8,'#b9d1da',contour);r(10,2,3,4,contour);r(7,1,4,1,'white');r(-1,1,7,1,contour)}
    if(i===7||i===10){oval(1,-10,15,7,clothes);r(-14,-8,34,4,shade)}
    if(v==='ice'||i%3===2&&v!=='guest'){
      oval(0,-9,15,10,clothes);r(-17,-9,35,6,trim);r(-16,-8,31,1,'#fff2bb91');oval(-6,-19,4,4,trim);
      for(let k=-10;k<12;k+=5)r(k,-15,2,6,'#28132835')
    }
  })
}
