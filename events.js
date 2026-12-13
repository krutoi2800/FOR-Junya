function resultScreen(){
collect(save.stars,ch);
if(ch===13){save.free=true;save.floor='three';write();return freeFloor('three')}
let past=ch;let next=()=>{if(replay){replay=false;return save.ch===12?showLetter():enter(save.ch,save.s,save.pos)}enter(past+1,0)};
let p=card(story[past][0]);p.append(pic(64,34,3,()=>{star(32,16,3);shine(10,8,wood);shine(53,26,wood)}));
paragraph(p,story[past][1]);paragraph(p,'В календаре сияет '+save.stars.length+' из 14 звёзд.');
actions(p,[[replay?'К сохранению':'Дальше · '+story[past+1][0],next],['Календарь',()=>calendar(resultScreen)]]);
advance=next;chime()}
function stepDone(){
if(ch===13&&save.free&&freeMode)return clearUI();
if(s+1===story[ch][2].length)return resultScreen();
let old=map.id;enter(ch,s+1,story[ch][2][s+1][0]===old?{x:P.x,y:P.y,map:old}:null,true)}
function moment(pose,time,next){clearUI();effect=pose;poseStart=t;resetKeys();hud.hidden=true;delay(save.reduce?.1:time,()=>{effect='';next()})}
function unlockGroup(k,done,i=0){let a=groups[k];a.forEach(id=>collect(save.album,id));album(a,done,i,k==='mirror'?'Мы вдвоём':story[ch][0])}
function sequence(title,values,draw,done){
let picked=[];
function render(){
let p=card(title);p.append(pic(128,74,3,()=>draw(picked)));
paragraph(p,picked.length?picked.join('  ·  '):'С чего начнём?');
if(picked.length===values.length){actions(p,[['Готово',done]]);advance=done;return}
actions(p,values.filter(v=>!picked.includes(v)).map(v=>[v,()=>{picked.push(v);noise(640,.12,.065);render()}]))}
render()}
function coffee(done){sequence('Две кружки',['Слева','Справа'],a=>{
windowArt(32,3,64,30);oval(64,52,54,21,wood);oval(64,49,53,20,'#cf874c');for(let [n,v] of a.entries()){let x=v==='Слева'?38:86;box(x+6,37,11,13,wood,cream,3);box(x-10,32,21,22,cream);oval(x,33,9,3,wood);r(x-7,37,3,12,'white')}
},()=>ask('Какой снимок первым?',[['С поднятой рукой',()=>unlockGroup('coffee',done)],['С кружкой',()=>unlockGroup('coffee',done,1)]]))}
function decorate(done){sequence('Наряжаем ёлку',['Красный шар','Золотой шар','Мятный шар'],a=>{pine(64,71,1,false);for(let n=0;n<a.length;n++){let x=[62,53,75][n],y=31+n*14;oval(x,y,4,4,[pink,gold,'#70dfce'][['Красный шар','Золотой шар','Мятный шар'].indexOf(a[n])]);r(x-2,y-2,2,2,cream)}},done)}
function breakfast(done){sequence('Готовим завтрак',['Поджарить тосты','Разбить яйца','Нарезать овощи'],a=>{oval(64,40,58,31,'#73959d');oval(64,39,54,27,'#f9f8df');
if(a.includes('Поджарить тосты')){box(21,27,28,30,'#e39749',wood,3);box(25,26,28,27,'#f6c780',wood,3)}
if(a.includes('Разбить яйца'))for(let i of [60,80]){oval(i,36,13,14,'white');oval(i,36,7,7,gold)}
if(a.includes('Нарезать овощи'))for(let j=0;j<4;j++)oval(66+j*10,54-j*3,6,5,j%2?'#659651':'#d85239')
},done)}
function moscow(done){ask('Помечтать о поездке',[...['Красная площадь','Москва-Сити','Прогулка по набережной'].map((v,i)=>[v,()=>postcard(v,()=>{sky(128,74);for(let j=0;j<7;j++){let h=R(18+rnd(j)*28);box(j*19,65-h,18,h,i===0?'#b54640':'#565078');for(let k=0;k<h-7;k+=6)r(j*19+5,68-h+k,8,2,gold);if(i===0){oval(j*19+9,63-h,6,7,'#65ada1');star(j*19+9,54-h)}}if(i===2){r(0,49,128,25,'#355d81');for(let j=0;j<21;j++)r(rnd(j)*128,50+rnd(j+1)*23,5,1,gold)}},done)])])}
function skyGame(done){
let order=[],round=0,picks=[],busy=true;
function play(){let p=card('Звёздная память');let d=paragraph(p,'Запомни огоньки');let row=div('row');p.append(row);busy=true;order.push(Math.floor(Math.random()*4));picks=[];
let bs=Array.from({length:4},(_,j)=>{let b=btn('',()=>{if(busy)return;tone(400+j*90);if(j!==order[picks.length]){d.textContent='Давай ещё раз';busy=true;delay(.75,()=>{order.pop();play()});return}
picks.push(j);b.style.background='#f49869';delay(.17,()=>b.style.background='');if(picks.length===order.length){busy=true;if(++round===6){d.textContent='Все созвездия зажглись!';chime()}else delay(.45,play)}});b.append(icon('star'));row.append(b);return b});
function flash(i){if(!p.isConnected)return;if(i===order.length){busy=false;d.textContent='Повтори по порядку · '+(round+1)+' / 6';return}let b=bs[order[i]];b.style.background='#ef7151';tone(400+order[i]*90);delay(.42,()=>{b.style.background='';delay(.17,()=>flash(i+1))})}
delay(.5,()=>flash(0));actions(p,[['Закончить',done]]);back=done}play()}
function runEvent(k,lines,done=stepDone){
sceneSound(k);
let talk=(then=done)=>say(lines,then);
switch(k){
case 'notice':flags.turn=true;B.dir=3;moment('turn',.6,talk);break;
case 'dusk':moment('dusk',1.2,talk);break;
case 'chat':telegram(talk);break;
case 'fork':talk(()=>ask('Куда пойдём?',[['Через двор',()=>{flags.route='yard';say('Здесь легче идти рядом. Можно я поближе?',done)}],['По аллее',()=>{flags.route='lane';say('Тогда по самым хрустящим листьям!',done)}]]));break;
case 'sit':moment('sit',1.3,talk);break;
case 'leaves':moment('leaves',2.45,talk);break;
case 'walk':moment('return',3,talk);break;
case 'cups':moment('warmCups',2.65,talk);break;
case 'race':moment('race',.7,talk);break;
case 'flowers':flags.question=true;moment('give',1.2,()=>talk(()=>moment('hug',2.45,()=>{flags.question=false;unlockGroup(k,done)})));break;
case 'friends':talk(()=>postcard('Все в кадре',()=>{r(0,0,128,74,'#c57452');garland(0,0,128);for(let i=0;i<5;i++)person(14+i*25,58,!!(i%2),0,0,['summer','dress','dress','gift','winter'][i]);r(0,61,128,13,wood);for(let i=0;i<5;i++)oval(14+i*25,65,10,3,cream)},done));break;
case 'fall':moment('fall',1.6,talk);break;
case 'up':flags.helped=true;moment('shake',.85,()=>moment('mittens',2.5,talk));break;
case 'angels':ask('Ещё немного в снегу?',[['Снежные ангелы',()=>moment('angels',2,talk)],['Поваляться ещё',()=>moment('fall',1.7,()=>runEvent(k,lines,done))],['Идти дальше',()=>talk()]]);break;
case 'coffee':talk(()=>coffee(done));break;
case 'sunset':case 'home':case 'courtyard':case 'mirror':unlockGroup(k,talk);break;
case 'station':talk(()=>stationMorning(done));break;
case 'alone':openBench(lines,done);break;
case 'sweater':case 'shoes':case 'bag':talk(()=>ask('Лента развязана',[['Открыть коробку',()=>{if(k==='sweater')return firstBox(done);giftSound();if(k==='bag')return bagChoice(done);album([k],()=>{save.look='gift';write();done()},0,'Примерка')}]]));break;
case 'looks':talk(()=>wardrobe(done));break;
case 'table':ask('Где сядем?',[['У окна',()=>{flags.table='окно';talk()}],['В центре',()=>{flags.table='зал';talk()}]]);break;
case 'roses':postcard('С днём рождения, Жуня!',()=>{item('roses',64,35);for(let x of [19,108])star(x,36)},talk);break;
case 'film':movie(()=>moment("hug",1.9,talk));break;
case 'hand':talk(()=>ask('На катке',[['Взять за руку',()=>{flags.hand=true;moment('mittens',1.9,done)}],['Рядом',()=>{flags.hand=false;done()}]]));break;
case 'lap':talk(()=>ask('Ещё круг?',[['В домик',done],['Ещё круг',()=>enter(10,4,null,true)]]));break;
case 'name':talk(()=>nameDog(done));break;
case 'tree':talk(()=>decorate(done));break;
case 'midnight':startFinal();break;
case 'breakfast':talk(()=>breakfast(done));break;
case 'moscow':talk(()=>moscow(done));break;
case 'all':album(save.album,done);break;
case 'terrace':postcard('Наше небо',()=>{sky(128,80);person(53,70,true,1);person(75,70,false,3);puppy(95,70)},talk);break;
case 'set':if(ch===4)return sequence('Накрываем стол',['Тарелки','Чашки','Угощение'],a=>{oval(64,40,58,31,wood);for(let i=0;i<5;i++){let x=64+C(i*1.257)*39,y=40+S(i*1.257)*18;if(a.includes('Тарелки'))oval(x,y,10,6,cream);if(a.includes('Чашки'))box(x+8,y-7,6,8,cream)}if(a.includes('Угощение'))oval(64,40,13,9,gold)},talk);
default:talk()
}}
