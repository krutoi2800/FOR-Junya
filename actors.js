// Рисуем героев в двойном разрешении. Один кадр занимает 72 × 88 пикселей.
const contour='#130f1b',skinGlow='#ffc29f',skinTint='#e98673',ruby='#ab4d57';
const actorFrames=new Map();
function cutout(c,...v){
  let y0=Infinity,y1=-Infinity;
  for(let i=1;i<v.length;i+=2){y0=Math.min(y0,v[i]);y1=Math.max(y1,v[i])}
  for(let y=y0;y<y1;y++){
    let xs=[];
    for(let i=0;i<v.length;i+=2){
      let j=(i+2)%v.length,yA=v[i+1],yB=v[j+1];
      if((yA>y)===(yB>y))continue;
      xs.push(R(v[i]+(v[j]-v[i])*(y-yA)/(yB-yA)))
    }
    xs.sort((a,b)=>a-b);
    for(let i=0;i<xs.length-1;i+=2)r(xs[i],y,xs[i+1]-xs[i],1,c)
  }
}
function senyaLocks(side,back){
  const edge='#2d1820',lo='#45242a',mid='#784135',warm='#a85f42',glint='#df9460';
  if(side){oval(-12,0,9,13,contour);oval(-12,-1,7,12,lo)}
  if(back){oval(0,0,20,16,contour);oval(0,-1,18,16,lo)}
  let locks=[[-14,-8,6],[-9,-12,7],[-3,-14,7],[5,-14,7],[12,-11,6],[16,-6,5],[-17,-2,5],[-10,-5,6],[-3,-8,6],[5,-7,7],[11,-6,5]];
  if(side)locks.push([-16,4,5],[-11,1,6],[-4,-3,6],[2,-3,5]);
  else locks.push([-16,3,5],[-9,-2,4],[0,-3,5],[14,-2,5],[17,3,4]);
  if(back)locks.push([-12,7,6],[-6,4,6],[3,4,7],[12,7,5],[-4,10,5],[5,11,5]);
  for(let [x,y,a] of locks)oval(x,y,a+1,a,contour);
  oval(0,-8,17,11,lo);
  locks.forEach(([x,y,a],i)=>{
    let bright=y<-5;
    oval(x,y,a,a-1,edge);oval(x,y-1,a-1,a-2,bright?mid:lo);
    let s=i%3===0?-1:1;
    at(x,y,()=>{
      g.scale(s,1);
      cutout(bright?warm:mid,-a+1,-1,-a+3,-a+2,1,-a+1,a-2,-3,a-2,0,a-4,-2,0,-a+3,-2,-2,-1,1,-3,0);
      if(bright){r(-2,-a+2,4,1,glint);r(-3,-a+3,2,1,'#efaa6a');r(2,-a+3,1,2,'#bb7350')}
      r(1,1,2,1,mid);r(0,2,2,1,lo)
    })
  });
  for(let [x,y] of (side?[[-9,-4],[-3,-6],[2,-8],[11,-10],[16,-9]]:[[-14,-6],[-7,-9],[-1,-6],[6,-10],[13,-7]])){
    cutout(edge,x-3,y,x+2,y-2,x+3,y+5,x-1,y+10,x,y+5);
    cutout(mid,x-2,y,x+2,y-1,x+1,y+5,x,y+7);
    r(x-1,y,1,3,warm)
  }
  line(-4,-19,1,-24,contour,2);r(1,-24,5,2,contour);r(5,-23,2,2,lo);line(-3,-19,1,-22,warm);
  r(-10,-19,5,1,'#e29859');r(-15,-16,4,1,'#d98152')
}
function goldHair(side,back,loose){
  let dark='#5c3030',mid='#a35636',warm='#d88b47',pale='#ffce76';
  if(loose){
    let x=side?-1:0;
    cutout(contour,-19,-7,11,-11,16,3,16,23,11,31,3,34,-8,33,-16,36,-21,31,-25,26,-21,25,-20,11);
    cutout(dark,-18,-6,12,-5,14,24,7,31,-14,33,-22,27,-19,22);
    for(let k=0;k<6;k++){
      let i=-17+5*k+x;
      cutout(k%2?mid:warm,i,0,i+4,0,i+3,23,i,30,i-3,31,i,24);
      r(i+1,8,1,13,k%2?warm:pale)
    }
    return
  }
  g.save();if(!back){g.beginPath();g.rect(-24,-24,48,18);g.clip()}
  oval(0,-6,20,15,contour);oval(0,-6,18,13,mid);
  oval(-2,-9,16,9,warm);oval(-3,-12,12,6,'#e9a155');
  r(-10,-17,9,1,pale);r(2,-17,4,1,pale);g.restore();
  if(back){
    cutout(mid,-18,-8,18,-8,18,22,12,31,-13,31,-19,21);
    for(let x=-16;x<17;x+=5){
      cutout(warm,x,-10,x+4,-13,x+3,19,x,30,x-1,27);
      r(x,-4,2,5,pale);r(x+1,5,1,17,'#edaa53')
    }
    return
  }
  // Длинные пряди вдоль щёк и пробор.
  for(let a of [-1,1]){
    if(a===1&&side)continue;
    g.save();g.scale(a,1);
    cutout(contour,3,-13,15,-14,20,-7,21,17,24,25,20,24,19,30,15,33,15,25,12,20,13,9,12,0);
    cutout(mid,4,-13,14,-13,18,-7,19,6,19,18,22,23,18,21,17,28,14,19,15,6,12,0);
    cutout(warm,3,-14,11,-13,16,-7,17,10,16,20,15,5,13,-2,9,-7);
    r(16,-4,1,6,pale);r(17,7,1,10,'#eeaa58');r(14,-7,2,3,pale);
    g.restore()
  }
  let x=side?6:1;
  cutout(dark,x,-16,x+5,-16,x+10,-12,x+11,-4,x+9,1,x+5,-1,x,-8,x-7,-3,x-16,3,x-12,-12);
  cutout(warm,x-2,-15,x+5,-16,x+10,-11,x+10,-5,x+8,-2,x+3,-6,x,-11,x-4,-7,x-16,0,x-14,-9);
  cutout(pale,x-9,-14,x-2,-15,x-6,-10,x-14,-6,x-13,-9);
  if(side){
    cutout(dark,-15,-9,4,-13,0,-6,-5,2,-6,7,-10,2,-11,11,-14,8,-17,2);
    cutout(mid,-16,-10,3,-12,-5,-3,-9,3,-10,-1,-13,6,-14,2);
    cutout(warm,-14,-11,-1,-14,-4,-10,-14,-2);
    line(-14,-6,-7,-12,pale,2);
    line(-15,9,-16,23,'#e68d49',1)
  }
  r(x+4,-13,3,2,pale);r(x+8,-10,1,4,pale);r(x-13,-8,2,3,'#ffe7a4');r(x,-14,1,4,mid)
}
function faceArt(b,side,back,closed){
  oval(0,-3,19,17,contour);oval(0,-3,18,16,b?'#45262a':'#925036');
  if(!back){
    let u=side?2:0;
    at(u,0,()=>{
      oval(0,3,16,14,contour);oval(0,3,15,13,skinTint);
      oval(1,3,14,12,skinGlow);r(-6,13,13,2,'#ffb18e');
      if(side){
        r(12,5,4,5,skinGlow);r(15,8,1,2,skinTint);
        oval(-11,7,4,5,contour);oval(-11,7,3,4,skinTint);r(-12,6,3,2,skinGlow)
      }
      for(let x of side?[7]:[-7,7]){
        let m=x>0?1:-1;
        r(x-4,9,7,2,'#ef786c');r(x-3,10,5,2,'#f98b77');r(x-2,9,1,1,'#ffc091');
        line(x-3,0,x+2,-1,b?'#774237':'#98553a');r(x+2,0,2,1,'#bc6b52');
        if(closed){
          r(x-3,6,6,2,'#512632');r(x-4,5,2,2,'#512632');r(x+2,5,2,2,'#512632')
        }else{
          r(x-3,3,6,6,'#fff0d6');r(x-2,3,5,6,contour);r(x-1,6,3,3,b?'#3d6991':'#397768');
          r(x-1,8,3,1,b?'#8bced8':'#a3d496');r(x-3,2,6,2,contour);r(x-1,4,2,2,'#fff6de');
          if(!b)r(x+m*3-1,1,2,2,contour)
        }
      }
      if(side){r(12,11,3,1,'#ad4b48');r(-1,8,4,2,'#e6806e');r(-1,8,1,1,'#ffb08c')}else{r(-2,12,5,1,'#933d44');r(2,11,1,1,'#933d44');r(0,9,1,1,'#e58661')}
    })
  }
  if(b)senyaLocks(side,back);else goldHair(side,back,false)
}
function outfitPaint(b,look){
  let summer=look==='summer',winter=look==='winter',fancy=look==='dress';
  if(b&&look==='tee')return ['#17131d','#292431','#413545'];
  if(b&&(look==='gift'||look==='knit'))return ['#363344','#595764','#85818b'];
  if(b&&summer)return summer?['#a77a6d','#f7d8b8','#fff3d3']:['#645c70','#a59da2','#d5c6b8'];
  if(b)return fancy?['#251826','#4a3041','#835155']:['#151322','#29273b','#45425b'];
  return winter?['#382e44','#616077','#9491a3']:fancy?['#291421','#54243a','#93475e']:['#17111e','#302333','#594151']
}
function quilt(x,y,w,h,coat){
  let [shade,mid,top]=coat;
  r(x+2,y,w-4,h,contour);r(x,y+2,w,h-4,contour);
  r(x+1,y+2,w-2,h-4,shade);r(x+2,y+1,w-4,h-4,mid);
  r(x+3,y+1,w-7,1,top);r(x+2,y+2,2,h-6,top)
}
function clothes(b,side,back,step,look,pose){
  const shade=outfitPaint(b,look),skate=pose==='ice',hug=pose==='hug',summer=look==='summer',skirt=!b&&(summer||look==='dress'),denim=!b&&look==='winter';
  for(let a of [-1,1]){
    let k=side?step*a:0;
    at(a*(side?5:7)+k*5+(hug?a*3-3:0),Math.min(0,a*step*3)-(pose==='sit'?5:0),()=>{
      cutout(contour,-7,-24,6,-24,6,-12,7,-4,4,-2,-7,-2,-6,-10);
      let c=denim?'#354064':skirt?'#553440':'#252234';
      r(-5,-21,9,17,c);r(-4,-14,2,9,denim?'#596084':'#363349');
      r(-1,-10,5,1,'#141222');r(-4,-8,3,1,'#5b4b59');
      if(hug&&a===-1){
        cutout(contour,3,-20,-6,-19,-10,-8,-10,-4,-4,-3,3,-11);
        cutout(c,0,-19,-4,-18,-8,-9,-8,-5,-3,-5,2,-11);
        g.translate(-4,0)
      }
      let boot=b&&look==='gift'?'#853044':save.whiteShoes?'#ffe9cf':'#1f1b2b';
      box(-6,-7,13,7,boot,contour);box(-5,-5,14,5,boot,contour);
      if(b&&look==='gift'){r(-5,-3,14,3,'#16111b');r(-4,-6,11,3,'#592132');r(3,-5,4,1,'#c67575');r(0,-7,2,4,'#893342')}else {r(-4,-2,12,1,'#aea5b6');r(3,-3,4,1,'#f1e7db');r(-1,-6,3,1,'#aca2a6');r(-2,-4,4,1,'#eae2d0');r(6,-2,2,1,'white')}
      if(skate){r(-6,0,17,1,'#d5efff');r(9,-1,3,1,'#fff')}
    })
  }
  box(-14,-42,29,25,shade[0],contour,2);
  if(b&&(summer||['gift','tee','knit'].includes(look))){
    r(-12,-40,24,18,shade[1]);r(-10,-25,20,2,shade[2]);
    for(let j=-11;j<12;j+=3)r(j,-21,1,3,shade[1]);
    if(look==='tee'&&!back){for(let j=-9;j<=9;j+=2){r(j,-29,1,2,'#eeabc7');if(Math.abs(j)<6)r(j,-32,1,2,'#ffd3e4')}}
    if(look==='gift'||look==='knit'){
      for(let j=-11;j<=11;j+=3)r(j,-37,1,15,'#73717c');
      if(!back){let x=side?10:0;r(x-1,-35,3,9,contour);r(x,-35,1,8,'#bbbaba');r(x,-29,2,3,cream)}
    }
  }else{
    for(let j=0;j<3;j++)quilt(-15,-42+j*8,31,11,shade);
    let zip=side?10:0;
    if(!back){r(zip-1,-40,3,22,contour);r(zip,-38,1,17,'#8e796f');r(zip,-32,2,3,cream)}
    if(skirt)cutout(contour,-12,-23,12,-23,16,-13,-16,-13);
    if(!side)for(let a of [-1,1])line(a*6,-23,a*11,-27,contour,2)
  }
  quilt(-15,-46,31,11,shade);
  if(!back&&!side){cutout(contour,-10,-40,10,-40,0,-32);cutout(b?'#a16a55':'#f1c098',-7,-40,7,-40,0,-35)}
  if(!hug)for(let a of [-1,1]){
    if((side||pose==='wave')&&a===1)continue;
    let x=side?-6:a*15,v=side?step*5:a*step;
    if(skate){quilt(x-6,-37,18,10,shade);oval(x+11,-31,3,3,skinGlow);continue}
    at(x,-37,()=>{
      if(b&&look==='tee'){line(0,2,v,18,contour,10);line(0,2,v,18,skinGlow,8);line(-3,4,v-3,17,skinTint,2)}else for(let j=0;j<3;j++)quilt(-6+v*j/2,j*5,12,9,shade);
      box(v-4,17,9,8,skinTint,contour);r(v-2,18,5,4,skinGlow);r(v-4,17,8,2,b?contour:'#deb052')
    })
  }
}
function actorSprite(b,dir,step,look,pose,closed){
  const key=[b,dir,step,look,pose,closed,save.whiteShoes].join('|');
  let sprite=actorFrames.get(key);
  if(!sprite){
    const side=dir===1||dir===3,back=dir===2;
    sprite=pic(72,88,1,()=>at(36,85,()=>{
      if(dir===3)g.scale(-1,1);
      let top=(b?-56:-54)+(step?-2:0)+(pose==='sit'?5:0);
      if(!b)at(0,top,()=>goldHair(side,back,true));
      clothes(b,side,back,step,look,pose);
      at(0,top,()=>faceArt(b,side,back,closed));
      if(pose==='hug'){
        quilt(-8,-36,20,13,outfitPaint(b,look));quilt(7,-35,19,12,outfitPaint(b,look));box(24,-32,7,8,skinTint,contour);r(25,-31,5,4,skinGlow)
      }
    }));
    if(actorFrames.size>250)actorFrames.clear();actorFrames.set(key,sprite)
  }
  return sprite
}
function detailedActor(x,y,b,dir,step,look,pose){
  at(x,y,()=>{
    if(pose==='fall'){
      let u=save.reduce||effect!=='fall'?1:clamp((t-poseStart)/.46,0,1);
      g.translate(0,-9-36*u*(1-u));g.rotate((b?-1:1)*1.36*u*u);g.translate(0,9)
    }
    let closed=pose==='hug'||(!save.reduce&&(t+(b?1.77:0))%4.5<.16);
    g.drawImage(actorSprite(b,dir,step,look,pose,closed),-18,-42.5,36,44);
    if(!b&&((trip&&save.wearBag&&save.stars.includes(8))||(ch===8?s>=3&&(look==='gift'||save.wearBag):ch>8&&(look==='gift'||save.wearBag&&save.stars.includes(8))))){
      if(dir===3)g.scale(-1,1);wornBag(step,dir===2)
    }
    if(pose==='flowers')bouquet(5,-11,.8)
  })
}
function showPair(storyView){
  let u=save.reduce?0:t,embrace=!storyView||effect==='hug',city=storyView==='desna';
  let walk=effect==='give'&&!save.reduce?clamp((t-poseStart)/1.17,0,1):1;
  let squeeze=effect==='hug'&&!save.reduce?clamp((t-poseStart)/.42,0,1):1;
  let gap=embrace?15+9*(1-squeeze):city?21:24+Math.min(49,W*.12)*(1-walk);
  let bob=R(S(u*2.15)*.64);
  for(let b of [true,false]){
    let x=b?-gap:gap;
    let frame=actorSprite(b,(embrace||walk<.97)?(b?1:3):0,walk<1?R(S(walk*21)):0,city?'summer':'winter',embrace?'hug':'',embrace||(!save.reduce&&(u+(b?1:0))%4<.16));
    g.drawImage(frame,x-36,bob-85);
    if(!embrace&&b&&!city){bouquet(x+6,-30,1.1);box(x+1,-22,8,7,skinGlow,contour);r(x+1,-22,6,2,skinTint)}
  }
  if(embrace&&squeeze>.72){
    at(0,bob,()=>{
      // Руки поверх обеих курток.
      let c=outfitPaint(true,'winter');
      cutout(contour,-27,-34,-22,-40,-12,-40,6,-39,18,-36,16,-24,-8,-22,-21,-21,-27,-26);
      cutout(c[1],-25,-33,-20,-38,-14,-38,-12,-25,-23,-24,-25,-28);
      cutout(c[1],-13,-38,-2,-37,-1,-26,-11,-24);
      cutout(c[1],-1,-37,13,-36,13,-27,1,-26);
      line(-23,-35,-16,-37,c[2],2);r(-12,-37,9,1,c[2]);r(-1,-37,10,1,c[2]);
      box(14,-35,8,9,skinTint,contour);r(15,-34,5,4,skinGlow);r(14,-30,4,2,'#f99e79');
      c=outfitPaint(false,'winter');
      cutout(contour,12,-37,23,-34,22,-23,14,-16,0,-13,-13,-16,-13,-28,0,-27,10,-29);
      cutout(c[0],14,-35,21,-33,20,-24,13,-18,0,-15,-12,-17,-12,-26,4,-24,12,-28);
      cutout(c[1],14,-35,20,-32,19,-26,11,-21,7,-26,13,-29);
      cutout(c[1],6,-25,11,-20,2,-17,0,-23);
      cutout(c[1],-2,-24,0,-17,-11,-18,-11,-25);
      line(15,-34,19,-32,c[2],1);r(-10,-25,6,1,c[2]);
      box(-20,-26,9,8,skinTint,contour);r(-19,-25,5,4,skinGlow);r(-13,-25,1,5,gold)
    });
    let y=-90+S(u*1.9)*2;
    duskGlow(0,y,15,15,'#fe6c69',.29);pixelHeart(0,y,1.18);shine(10,y-5,'#ffde8c')
  }
}
function closePortrait(b){
  return pic(56,58,1.7,()=>{
    r(0,0,56,58,'#282039');duskGlow(28,38,34,41,'#ffa462',.67);
    for(let i=0;i<18;i++)r(rnd(i)*56,rnd(62+i)*58,1,1,'#ffdf95');
    g.drawImage(actorSprite(b,0,0,'winter','',false),-8,-2)
  })
}
