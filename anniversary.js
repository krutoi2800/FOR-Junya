// Подарки на годовщину. Сетка 160 × 120 для крупного плана.
function knitwear(tee){
  const edge='#100f17',base=tee?'#25232b':'#58565c',light=tee?'#38353d':'#77737a',dark=tee?'#17151e':'#33323b';
  if(!tee)for(let a of [-1,1])at(80,0,()=>{
    g.scale(a,1);
    cutout(edge,21,19,37,25,42,38,49,95,34,98,27,62);
    cutout(base,24,21,36,26,40,38,47,93,35,95,28,55);
    for(let i=0;i<5;i++)line(28+i*2,28,36+i*2,91,i%2?light:dark);
    cutout(dark,32,78,45,75,37,80,46,82,35,86);
    box(34,89,16,12,dark,edge);
    for(let i=36;i<49;i+=3)r(i,91,1,8,base)
  });
  for(let a of [-1,1])at(80,0,()=>{
    g.scale(a,1);
    cutout(edge,-1,12,11,10,tee?27:33,17,tee?26:34,33,tee?35:32,46,35,105,28,108,-1,109);
    cutout(base,-1,14,11,12,tee?25:31,18,tee?24:32,33,tee?33:30,47,33,103,27,106,-1,107);
    if(tee){
      line(23,21,21,34,dark,2);line(21,34,30,49,dark,2);
      line(30,50,31,96,light);line(4,103,30,101,dark);
      cutout(dark,26,71,32,91,14,101,28,88);
      line(12,13,23,17,light)
    }else{
      for(let j=1;j<31;j+=3){r(j,15+R(j*.16),1,81,'#7d787f');r(j+1,19,1,79,'#45434e')}
      cutout('#2926398a',18,51,28,26,29,75,19,90,25,62);
      line(5,93,27,87,dark,2);line(10,95,28,89,light);
      r(-1,97,33,9,dark);for(let i=0;i<32;i+=2)r(i,98,1,7,base)
    }
  });
  if(tee){
    oval(80,14,12,8,dark);oval(80,13,10,6,'#0e0e14');r(77,13,6,2,cream);
    let rose='#f4c2d8';
    at(80,43,()=>{
      for(let [x,y,a,b] of [[-18,-6,-19,5],[-19,5,-12,4],[-11,0,-6,-5],[-6,-5,-1,0],[-1,0,-6,5],[-6,5,-11,0],[0,-5,3,5],[3,5,8,-5],[11,-5,9,5],[11,-5,18,-5],[10,0,16,0],[9,5,17,5]])line(x,y,a,b,rose,2)
    });
    let letters={I:[1,1,1,1,1],S:[7,4,7,1,7],D:[6,5,5,5,6],E:[7,4,7,4,7],T:[7,2,2,2,2],R:[6,5,6,5,5],U:[5,5,5,5,7],C:[7,4,4,4,7],V:[5,5,5,5,2]};
    [...'IS DESTRUCTIVE'].forEach((ch,j)=>letters[ch]?.forEach((n,y)=>{for(let x=0;x<3;x++)if(n&(4>>x))r(52+j*4+x+(y<2?1:0),56+y,1,1,rose)}));
    for(let i=0;i<23;i++)r(56+rnd(i)*47,35+rnd(i+5)*27,1,1,'#eee0e184')
  }else{
    box(65,7,31,14,base,edge,2);oval(80,12,12,4,dark);
    cutout(edge,66,12,94,12,80,35);cutout('#b4a9a0',71,16,89,16,80,29);
    for(let a of [-1,1]){line(80+a*14,9,80+a*6,27,dark,4);line(80+a*13,12,80,34,'#c9bfb2')}
    r(79,32,3,19,dark);r(80,33,1,17,'#bcb7b5');box(78,33,5,8,cream,dark)
  }
}
function loafer(){
  let black='#100e16',wine='#512430';
  cutout(black,0,30,10,24,43,19,56,7,67,13,104,5,109,9,111,40,109,45,81,45,80,40,65,41,43,48,20,47,5,43,-1,37);
  cutout('#29232b',1,34,44,41,79,33,109,30,110,41,83,42,81,37,43,45,15,44,2,39);
  cutout(wine,2,32,10,26,41,21,57,9,69,15,104,7,108,10,108,31,75,35,43,41,18,40,5,36);
  cutout('#281522',58,13,104,7,93,14,69,22);
  cutout('#7c3d44',8,30,51,20,70,19,101,11,85,18,60,24,50,32,24,34);
  line(7,32,14,36,black);line(14,36,41,37,black);line(41,37,58,27,black);
  line(13,29,38,26,'#bc8580',2);line(16,30,28,29,'#e1c0ae');
  line(79,22,101,13,'#93535a');line(105,12,106,26,'#ae7570');
  cutout('#241520',39,21,52,16,65,19,72,30,61,34,54,24);
  line(43,21,52,19,'#aa7672');line(52,19,63,22,'#774348',2);
  line(64,23,68,30,'#a76867');line(49,16,57,10,'#c69284');
  line(7,40,34,44,'#4d3940');r(86,39,20,1,'#62515a')
}
function goldChain(x,y,X,Y,depth){
  for(let j=0;j<=42;j++){
    let u=j/42,a=x+(X-x)*u,b=y+(Y-y)*u+4*u*(1-u)*depth;
    oval(a,b,2,2,'#674126');r(a-1,b-1,3,3,'#da9a45');r(a,b,1,1,'#794423');r(a-1,b-1,2,1,'#ffecac')
  }
}
function shoulderBag(white=false,reverse=false){
  const base=white?'#f6ead3':'#17171e',mid=white?'#d8c6b0':'#292830',edge=white?'#957355':'#0a0a11';
  if(!reverse)goldChain(42,49,118,49,-37);
  for(let j=0;j<57;j++){
    let w=R(48+j*.12-Math.max(0,j-44)**2*.074);
    r(80-w,42+j,2*w,1,edge);if(j>1&&j<54)r(82-w,42+j,2*w-4,1,j<5||j>50?mid:base)
  }
  for(let a of [-1,1]){
    box(78+39*a,39,6,6,gold,'#76482b');r(79+39*a,39,3,1,cream);
    line(80+46*a,46,80+49*a,81,mid,2);line(80+44*a,48,80+46*a,75,edge);
    line(80+43*a,47,80+45*a,71,white?'#fff':'#413e44')
  }
  if(reverse){goldChain(43,42,118,44,60);return}
  for(let j=-44;j<=44;j++){
    let y=82-R((Math.abs(j)/44)**6*7);
    r(80+j,y,1,3,edge);r(80+j,y-1,1,1,mid);if(j%2===0)r(80+j,y-3,1,1,white?'#b98e67':'#47414a')
  }
  line(39,46,119,46,white?'#fff':'#3e3b40');
  for(let [x,y,a,b] of [[79,72,75,72],[75,72,73,74],[73,74,73,77],[73,77,75,79],[75,79,79,79],[81,69,81,79],[81,75,87,69],[82,74,87,79]]){
    line(x,y+1,a,b+1,'#7a4521',2);line(x,y,a,b,'#f8bc67')
  }
  r(81,69,1,3,cream);r(74,73,1,1,cream)
}
function giftPicture(id,white=false,reverse=false){
  let canvas=pic(160,120,2.45,()=>{
    r(0,0,160,120,'#221b2c');duskGlow(80,63,105,94,'#99574e',.59);
    for(let i=0;i<75;i++)r(rnd(i)*160,rnd(i+70)*120,1,1,'#f9d1a342');
    for(let a of [-1,1]){shine(80+65*a,22,'#ffd582');shine(80+56*a,100,'#d7a977')}
    oval(80,105,54,5,'#100d1c75');
    if(id==='bag')shoulderBag(white,reverse);
    else if(id==='shoes'){at(41,14,loafer,.87);at(15,49,loafer,1.08)}
    else knitwear(id==='tee')
  });canvas.className='present';return canvas
}
function giftSound(){
  noise(1330,.32,.068);delay(.14,()=>noise(860,.35,.041));delay(.31,()=>tone(523,.52,.025));delay(.48,()=>tone(659,.48,.019))
}
function firstBox(done){
  giftSound();let p=card('Первый подарок от Жуни');
  p.append(giftPicture('tee'));paragraph(p,gifts.tee);
  actions(p,[['Примерить майку',()=>{
    save.look='tee';write();clearUI();moment('spin',1.25,()=>{
      giftSound();let q=card('А под майкой…');q.append(giftPicture('sweater'));paragraph(q,gifts.sweater);
      actions(q,[['Примерить свитер',()=>{save.look='knit';write();done()}]])
    })
  }]])
}
