// Маршрут идёт с северо-запада к Десне. Все переходы добровольны.
let trip=null;
const places=[
 ['tolstoy','Парк Толстого',0,'Деревянные скульптуры','>Сеня, посмотри, сова прямо как живая!|По-моему, она тоже за нами наблюдает.'],
 ['gagarin','Бульвар Гагарина',1,'Послушать музыканта','Остановимся на одну песню?|>Только если потом ещё погуляем.'],
 ['square','Площадь Ленина',3,'Посмотреть на огни','>Как красиво в окнах отражается небо.|Постой, давай запомним этот цвет.'],
 ['steps','Потёмкинская лестница',8,'Спуститься к Десне','>А давай считать ступеньки?|Я уже сбился. Засмотрелся на тебя.'],
 ['desna','Набережная Десны',12,'Встретить закат','Здесь можно просто посидеть рядом.|>Давай ещё чуть-чуть. До первого фонаря.']
];
function cityMap(close=clearUI){
  const p=card('Прогулка по Брянску');p.classList.add('wide');back=close;
  let labelAreas=[];
  const atlas=pic(600,388,1.08,()=>{
    r(0,0,600,388,'#e1c59c');
    function paths(key,color,w=0){
      g.lineJoin='round';g.lineCap='round';g.fillStyle=g.strokeStyle=color;g.lineWidth=w||1;
      for(let coords of bryanskData[key]){
        g.beginPath();g.moveTo(coords[0],coords[1]);
        for(let i=2;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1]);
        if(w)g.stroke();else g.fill()
      }
    }
    paths('green','#87ab7b');paths('blocks','#c59373');paths('lane','#f0d9b3',1);
    paths('road','#9e846e',5);paths('road','#fff1c8',3);
    paths('avenue','#9a7668',9);paths('avenue','#fff2c7',6);
    paths('water','#548da6');paths('bridge','#664b46',7);paths('bridge','#fff1ce',4);
    let a=bryanskData.route;
    g.beginPath();for(let [x,y] of a)g.lineTo(x,y);
    g.strokeStyle=ink;g.lineWidth=9;g.stroke();g.strokeStyle='#d55348';g.lineWidth=6;g.stroke();
    g.setLineDash([3,8]);g.strokeStyle=cream;g.lineWidth=2;g.stroke();g.setLineDash([]);
    for(let i=0;i<places.length;i++){
      let [id,n,index]=places[i],[x,y]=a[index];
      oval(x,y,15,15,ink);oval(x,y,12,12,trip?.i===i?gold:'#fdf2d4');
      g.fillStyle=ink;g.font='bold 17px Arial';g.textAlign='center';g.fillText(i+1,x,y+6);
      let [u,v]=[[x+19,y-32],[x+19,y-22],[x+17,y-41],[x-232,y+4],[x-145,y+20]][i];
      let w=R(g.measureText(n).width)+15;labelAreas.push([u,v,w]);box(u,v,w,25,ink);g.fillStyle=cream;g.fillText(n,u+w/2,v+18);
      if(save.visited?.includes(id))star(u-5,v,1.6)
    }
    g.font='bold 17px Arial';g.textAlign='left';g.fillStyle=ink;g.fillText('БРЯНСК',18,31);
    g.save();g.translate(321,78);g.rotate(-.93);g.font='bold 13px Arial';g.fillText('пр. Ленина',-15,3);g.restore();
    g.save();g.translate(533,230);g.rotate(-.79);g.fillStyle='#153858';g.fillText('Десна',0,0);g.restore();
    for(let i=0;i<6;i++)pine(50+i*17,357+i%3*7,.48,false);
    g.strokeStyle=ink;g.lineWidth=6;g.strokeRect(0,0,600,388)
  });
  atlas.style.cursor='pointer';
  atlas.onclick=e=>{
    let b=atlas.getBoundingClientRect(),x=(e.clientX-b.x)/b.width*600,y=(e.clientY-b.y)/b.height*388;
    let clicked=labelAreas.findIndex(([u,v,w])=>x>=u&&x<=u+w&&y>=v&&y<=v+25);
    if(clicked>=0)return visit(clicked);
    let nearest=places.map((v,i)=>{let [a,b]=bryanskData.route[v[2]];return [Math.hypot(x-a,y-b),i]}).sort((a,b)=>a[0]-b[0])[0];
    visit(nearest[1])
  };
  p.append(atlas);
  let sources=paragraph(p,'OpenFreeMap · © OpenMapTiles · © участники OpenStreetMap · ODbL 1.0');
  sources.className='sourceInfo';
  let credit=document.createElement('a');credit.href='map-credits.txt';credit.target='_blank';credit.rel='noopener';credit.style.color='inherit';credit.textContent=sources.textContent;sources.replaceChildren(credit);
  actions(p,[[trip?'Назад к прогулке':'Вернуться',close],...(trip?[['К истории',endTrip]]:[])]);
  let stops=div('list');p.append(stops);
  places.forEach(([id,n],i)=>{let b=btn((i+1)+' · '+n,()=>visit(i));if(save.visited?.includes(id))b.append(icon('star'));stops.append(b)});
  paragraph(p,'Выбери остановку. Можно идти по порядку или сразу к реке. Прогресс истории сохранится.').className='small'
}
function visit(i){
  if(!trip){
    checkpoint();
    trip={ch,s,pos:P&&map?{x:P.x,y:P.y,map:map.id}:null,flags:{...flags},replay,freeMode,letter:save.ch===12&&save.epilogue&&!replay}
  }
  trip.i=i;replay=true;freeMode=false;ch=7;s=3;flags={};goal=null;
  let [id,n,,label,dialogue]=places[i];
  setup(id);$('date').replaceChildren(icon('date'),document.createTextNode(n));
  $('more').textContent='К истории';$('city').textContent='Маршрут';
  goal=target(...[[305,157],[342,163],[313,162],[318,244],[374,160]][i],label,()=>{
    if(i===1)buskerTune();
    if(i===4)sceneSound('dusk');
    say(dialogue,()=>{
      save.visited??=[];collect(save.visited,id);
      ask(n,[[i===4?'К истории':'Дальше · '+places[i+1][1],i===4?endTrip:()=>visit(i+1)],['Остаться',clearUI],['Карта',()=>cityMap()]],clearUI)
    })
  });
  hudUpdate();toast(n,1500)
}
function endTrip(){
  let old=trip;if(!old)return;
  trip=null;replay=old.replay;flags=old.flags;
  if(old.letter||!old.pos)return showLetter();
  if(old.freeMode)freeFloor(old.pos.map,old.pos);else enter(old.ch,old.s,old.pos,true)
}
function cityObjects(id,add){
  for(let x of [33,589])for(let y of [145,233,324])add('pine',x,y,9,7);
  for(let x of [104,521]){add('lamp',x,153,6,6);add('lamp',x,280,6,6)}
  add('bench',158,248,24,7);add('bench',457,249,24,7);
  if(id==='tolstoy'){
    for(let x of [152,218,402,470])add('pine',x,127,11,7);
    add('owl',305,151,15,10);add('gazebo',446,187,40,18);add('fountain',182,187,36,13)
  }else if(id==='gagarin'){
    for(let x of [109,310,504])add('oldTown',x,110,80,26);
    add('busker',342,166,10,6);add('kiosk',193,175,29,17)
  }else if(id==='square'){
    add('portico',315,116,132,27);
    for(let x of [151,475])add('pine',x,137,10,8);
    add('monument',313,161,22,12)
  }else if(id==='steps'){
    for(let x of [198,428])for(let y of [146,214,287])add('pine',x,y,11,8)
  }else{
    add('bench',374,155,25,6);
    add('kiosk',176,191,32,14)
  }
}
function cityFloor(m){
  let id=m.id;
  r(-180,-150,1010,690,id==='tolstoy'?'#8caa5d':id==='steps'?'#ba8056':'#b57869');
  for(let j=0;j<800;j++)r(rnd(j)*657,rnd(j+1)*390,3,2,j%2?'#fff5b422':'#331e3d20');
  if(id==='tolstoy'){
    for(let j=0;j<25;j++)tree(j*27,99+rnd(j)*13,'spring',1.04+rnd(j+1)*.28);
    for(let j=-1;j<2;j++)oval(308,207,258+j*18,94+j*11,'#e7bb78');
    oval(308,207,199,62,'#85aa58');r(274,94,69,298,'#edc17e');r(33,183,561,41,'#edc17e');
    for(let i=0;i<120;i++){let x=rnd(i)*450+84,y=122+rnd(i+5)*170;
      if(Math.abs(x-307)>55&&Math.abs(y-202)>32){r(x,y,2,4,'#487844');r(x-1,y-2,4,3,i%2?pink:cream)}}
  }else if(id==='steps'){
    for(let j=0;j<31;j++)tree(j*23,92+rnd(j)*14,'autumn',1.25);
    for(let j=0;j<30;j++){
      let y=87+j*9,w=70+j*1.35;
      r(312-w,y,w*2,9,'#876361');r(312-w,y,w*2,6,'#e0b895');r(312-w,y,w*2,1,'#ffecb6');
      for(let a of [-1,1]){box(312+a*w-5,y,11,11,'#a66652');r(312+a*w-4,y,9,3,'#f8ce98')}
      if(j%8===0)r(319-w,y,2*w-14,10,'#c8936e')
    }
    for(let a of [-1,1])for(let y=119;y<345;y+=68)lamp(312+a*(65+y*.15),y)
  }else{
    for(let j=0;j<27;j++)for(let i=-1;i<37;i++){
      let a=i*19+(j%2)*9,b=77+j*11;
      r(a,b,18,10,id==='square'?['#b97f77','#c98b7d','#d59983'][R(rnd(j*i)*2)]:['#e1a17c','#e5a982','#d59472'][R(rnd(j+i)*2)]);r(a,b,18,1,'#ffdfaa70')
    }
    if(id==='desna')riverBank(0);
    if(id==='gagarin'||id==='square'){
      r(-20,-120,670,201,'#85547a');
      for(let i=0;i<34;i++){let x=i*20,h=52+rnd(i)*55;r(x,75-h,19,h,'#603b5c');for(let j=0;j<10;j++)r(x+3+j%3*5,79-h+Math.floor(j/3)*8,3,4,gold)}
      for(let x of [142,458])for(let y of [187,275]){
        box(x-41,y,82,17,'#90534d');r(x-39,y+1,78,10,'#3f604b');
        for(let j=-34;j<39;j+=7)at(x+j,y,()=>rose(0,0),.7)
      }
    }
  }
}
function riverBank(u){
  townRiver(u);
  for(let i=0;i<14;i++){r(i*32,42,6,21,'#432f4a');r(i*32,36,1,6,ink);r(i*32-1,35,3,2,gold)}
  r(0,42,430,5,'#34243e');
  for(let i=0;i<43;i++){r(i*15,91,2,24,ink);r(i*15,91,2,2,cream)}
  r(0,93,633,2,ink);r(0,103,633,1,ink);r(0,113,633,3,'#734358')
}
function landmark(id,x,y){
  at(0,0,()=>{
    if(id==='gazebo'){
      shadow(0,0,46);
      for(let j=-36;j<=36;j+=18){box(j,-49,7,49,'#ecd8b4');r(j+1,-44,2,38,'#fff2d6')}
      box(-43,-9,91,9,'#a6674b');for(let i=0;i<30;i++){r(-i*1.55,-76+i,i*3.1+4,2,ink);r(2-i*1.55,-76+i,i*3.1,1,i%4?'#3e7967':'#6aa077')}
      star(0,-77)
    }else if(id==='owl'){
      box(-14,-16,28,17,wood);oval(0,-26,14,17,ink);oval(0,-27,12,16,'#985135');
      for(let j of [-1,1]){line(8*j,-36,12*j,-48,wood,3);oval(j*6,-33,6,6,'#db924f');oval(j*6,-33,4,4,gold);oval(j*6,-33,2,3,ink);r(j*6,-35,1,1,cream)}
      for(let i=0;i<4;i++)r(-3+i,-28+i,7-2*i,1,gold);
      for(let i=0;i<3;i++)r(-6+i,-21+i*3,13-2*i,1,'#df8a54')
    }else if(id==='fountain'){
      oval(0,-7,42,15,ink);oval(0,-9,41,14,'#dbc79e');oval(0,-10,36,11,'#55a8b7');
      box(-5,-33,10,23,'#f2dfad');oval(0,-30,18,5,cream);oval(0,-32,16,3,'#5eabc0');
      for(let j=-3;j<=3;j++)for(let k=0;k<8;k++){let q=((save.reduce?0:t)+k/8)%1;r(j*q*10,-30-65*q+86*q*q,2,3,snow)}
    }else if(id==='portico'){
      box(-131,-100,262,100,'#e2af77',ink,2);
      for(let j=-119;j<120;j+=24)windowArt(j,-82,15,56,true);
      box(-63,-88,126,84,'#8e5955');
      for(let j=-60;j<=51;j+=18){box(j,-84,11,80,'#ebc48b');r(j+2,-81,3,74,cream);box(j-1,-14,13,9,cream)}
      for(let j=0;j<26;j++)r(-j*2.9,-111+j,1+j*5.8,2,j%6?'#e1ae76':cream);
      for(let j=0;j<4;j++)box(-72-j*3,-10+j*4,144+j*6,5,'#e8bc83');
      star(0,-96)
    }else if(id==='monument'){
      box(-27,-9,54,10,'#965b56');box(-20,-33,40,26,'#ae7765');box(-23,-37,46,6,'#d18a6b');
      oval(0,-68,6,7,'#3d3943');box(-9,-63,18,20,'#554851');line(-6,-49,-8,-39,ink,5);line(2,-49,4,-39,ink,5);line(4,-62,19,-69,'#403643',5)
    }else if(id==='oldTown'){
      let c=x<150?'#a14641':x<400?'#bc7155':'#59817b';
      box(-92,-103,184,103,c,ink,2);
      for(let j=0;j<11;j++)r(-92,-100+j*9,184,1,'#56233738');
      for(let i=-81;i<78;i+=35){windowArt(i,-81,20,29);box(i-3,-85,26,4,cream);windowArt(i,-33,22,26)}
      for(let i=0;i<14;i++)r(-87-i,-109+i,174+i*2,2,i%3?'#494054':'#37253e');
      r(-95,-94,190,5,cream);r(-92,-47,184,4,cream);
      for(let i=-90;i<90;i+=10)r(i,-41,10,8,(i/10)%2?cream:'#b13f4b');
      box(-12,-37,24,37,'#493149',cream,2);r(5,-16,3,3,gold)
    }else if(id==='kiosk'){
      box(-31,-39,63,40,'#33746b',ink,2);box(-27,-36,55,24,'#814447');neighbor(0,-6,3,1,0,'guest');
      box(-34,-17,69,18,'#a35c3c');for(let i=-29;i<30;i+=10)rose(i,-22);
      for(let j=-36;j<36;j+=9){r(j,-46,9,14,j%2?pink:cream);oval(j+4,-32,4,3,j%2?pink:cream)}
    }else if(id==='busker'){
      neighbor(0,0,2,1,0,'walk');line(2,-12,16,-24,wood,4);oval(-1,-12,9,7,'#c97737');oval(1,-12,3,3,ink);r(13,-26,5,5,gold)
    }
  })
}
