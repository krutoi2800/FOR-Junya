function stationMorning(done){
 const p=card('Брянск · 07:00'),canvas=pic(320,180,2,()=>{});
 p.style.width='min(710px,95vw)';canvas.style.cssText='width:100%;max-height:49dvh;object-fit:contain;image-rendering:pixelated';p.append(canvas);
 const words=['Семь утра. Я стоял на перроне с цветами и искал тебя глазами в каждом окне.','Жуня — Сень! Ты правда в такую рань приехал меня встречать?','Сеня — Конечно, Жунь. Я так ждал, когда ты вернёшься из Питера. Это тебе!','Жуня — Подержи цветы секундочку. Я тебя обнять хочу.'];
 const labels=['Позвать Жуню','Подарить цветы','Обнять Жуню','Дальше'];
 let n=0,start=performance.now(),last=-100;
 const caption=paragraph(p,words[0]),button=actions(p,[[labels[0],next]]).firstChild;
 advance=next;
 function next(){
  if(++n===4){clearUI();done();return}
  start=performance.now();caption.textContent=words[n];button.textContent=labels[n];
  if(n===1)noise(970,.44,.038);if(n===2)noise(1640,.35,.042);if(n===3)chime();draw(start)
 }
 noise(240,1.4,.06);tone(659,.7,.018);delay(.27,()=>tone(494,.85,.014));
 function draw(now){
  let u=save.reduce?4:Math.max(0,(now-start)/1000),f=Math.min(1,u/1.3);f=f*f*(3-2*f);
  const old=g;g=canvas.getContext('2d');
  try{
   let sky=g.createLinearGradient(0,0,0,75);sky.addColorStop(0,'#798cbc');sky.addColorStop(.6,'#ffa891');sky.addColorStop(1,'#ffecac');r(0,0,320,180,sky);
   for(let i=0;i<33;i++)r(rnd(i)*320,9+rnd(i+5)*34,5+rnd(i+8)*40,2,'#ffe9c54d');
   oval(252,38,16,16,'#fffacd');duskGlow(252,38,64,60,'#ffcb64',.55);
   for(let i=0;i<32;i++){let y=49+rnd(i)*17;r(i*11,y,14,30,'#84657b');r(i*11+2,y,10,1,'#ffdd9b')}
   for(let i of [35,205,312]){r(i,16,3,65,'#534359');line(i,18,i-25,33,'#483952');r(i-26,32,28,2,'#534359')}
   for(let i of [0,170])for(let j=0;j<170;j++)r(i+j,31+6*S(j/170*Math.PI),1,1,'#49394e');
   r(0,117,320,63,'#94707b');
   for(let j=0;j<5;j++){r(0,122+j*13,320,1,'#614f66');for(let i=0;i<9;i++)r(i*46-j%2*23,123+j*13,1,12,'#765b71')}
   r(0,125,320,3,'#ffcf78');for(let i=0;i<320;i+=6)r(i,125,2,2,'#ffeda1');
   at(n?0:145*(1-Math.min(1,u/2))**2,0,()=>{
    r(-160,66,540,53,'#392c43');r(-160,61,540,49,'#bab1b5');r(-160,59,540,5,'#67586c');r(-160,64,540,2,'#ffe3bd');r(-160,94,540,7,'#b53545');r(-160,102,540,2,'#f26752');
    for(let i=-5;i<5;i++){let x=168+i*46;if(!i)continue;box(x,71,35,19,'#46405b','#756475');r(x+1,72,33,5,'#88728a');r(x+16,72,2,17,'#bda4a0');cutout('#ffe1ac44',x+11,72,x+17,72,x+7,89,x+1,89);r(x,90,35,1,'#fff1c8')}
    box(165,65,41,52,'#942e44','#463144');r(185-15*(n?1:0),66,1,49,'#411e33');
    if(n){r(170,66,31,50,'#32273b');r(174,69,23,29,'#876058');for(let i=0;i<3;i++)r(170,104+i*5,31,2,'#e1ac84')}
    else for(let x of [170,190])box(x,71,11,18,'#49384c','#542933')
   });
   duskGlow(256,61,85,87,'#ffb96a',.42);
   r(11,0,3,40,ink);r(143,0,3,40,ink);box(5,14,150,30,'#24223c',ink);r(7,16,146,1,'#edc79b');
   g.font='11px Desna';g.fillStyle='#ffdc87';g.fillText('САНКТ-ПЕТЕРБУРГ',12,33,104);g.fillStyle=cream;g.fillText('07:00',119,33,31);
   let a=n===3?137+10*f:137,b=n===1?185-12*f:n===3?173-11*f:173,y=n===1?123+32*f:155;
   if(n){let x=n===1?b+21:194;box(x-5,y-30,10,14,'#635065',ink);box(x-9,y-22,18,20,'#b16347',ink);r(x-5,y-21,2,17,gold);r(x+4,y-21,2,17,gold);for(let i of [-6,5])r(x+i,y-3,3,4,ink)}
   function hero(x,h,boy,step){oval(x,h,22,4,'#35213877');at(x,h,()=>person(0,0,boy,boy?1:3,step,'summer',n===3?'hug':''),1.48)}
   if(n)hero(b,y,false,n===1&&f<1?R(S(u*13)):0);hero(a,155,true,0);
   bouquet(n<2?149:n===2?149+16*f:165+21*f,126-(n===2?S(Math.PI*f)*6:0),1.12);
   if(n===3){pixelHeart(155,76+S(u*3)*2,1.25);shine(167,71,cream)}
   for(let i=0;i<25;i++)r(rnd(i)*320,(rnd(i+8)*180+u*5)%180,1,1,'#fff2bda6')
  }finally{g=old}
 }
 function frame(now){if(!canvas.isConnected)return;if(now-last>42){draw(now);last=now}if(!save.reduce)requestAnimationFrame(frame)}
 frame(start)
}
