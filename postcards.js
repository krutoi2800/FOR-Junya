// Дополнительные занятия в дневнике. Раскладка хранится отдельно от сюжетного этапа.
const games=['Осенний двор','Звёзды в окнах','Листья под ногами','Цветы для Жуни','За одним столом','После снегопада','У окна','Закат','Сюрпризы','Огни города','Первый лёд','Праздничные огни'];
function artCard(i){
return pic(144,144,2,()=>{
let winter=[5,10,11].includes(i),night=[1,4,9,11].includes(i);
if(night)g.drawImage(twilightStrip(144,64,28,true),0,0);else sky(144,102);
if(!night){r(0,0,144,94,i===7?'#ef937c':winter?'#93b7d6':'#91c7d0');oval(94,37,18,18,i===7?'#ffcd79':cream);
for(let j=0;j<7;j++)oval(rnd(j)*144,rnd(j+93)*40,13,3,'#fff1c68a')}
r(0,89,144,55,winter?snow:i===6?'#b8c979':'#edb372');
for(let j=0;j<55;j++)r(rnd(j)*144,92+rnd(j*7)*52,3,2,winter?'#acc6db':'#be6c4a');
if(i===0)at(77,95,()=>facade(0,0,true),.77);
if(i===1||i===9){for(let j=0;j<5;j++){let v=30+rnd(j+i)*30;box(j*32-5,v,34,98,'#43445f');for(let k=0;k<8;k++)box(j*32+k%2*14,v+4+Math.floor(k/2)*15,10,12,rnd(k*j+i)>.5?gold:'#786678')}}
if(i===2||i===3||i===5||i===6||i===10){tree(21,86,winter?'winter':i===6?'spring':'autumn',1.25);tree(130,100,winter?'winter':'autumn',1.14);bench(74,99)}
if(i===4||i===8){windowArt(32,12,80,54,true);garland(0,3,144);prop('table',74,111,{id:'party'},2)}
if(i===11)at(73,98,()=>cabin(0,0),.88);
if(i===7)for(let j=0;j<9;j++)r(j*16,75+rnd(j)*22,18,28,'#694054');
lamp(12,117);shadow(73,128,40);
person(60,128,true,0,0,i===7?'summer':i===8?'gift':'winter');person(88,128,false,0,0,i===7?'summer':i===8?'gift':'winter');
if(i===3)bouquet(74,107,1.3);
if(i===8)prop('gift',37,132,{id:'gifts'},0);
if(i===9)for(let j=0;j<4;j++)rose(12+j*39,132);
if(i===11)puppy(111,131);
for(let j=0;j<6;j++)shine(9+j*24,9+rnd(j+1)*25)
})}
function arcade(close){
let p=card('Открытки');back=close;
paragraph(p,'Собери рисунки из кусочков, найди пары или зажги все окна. Можно прерваться и продолжить позже.');
actions(p,[['Назад',close],['Звёздная память',()=>skyGame(()=>arcade(close))]]);
let list=div('list');p.append(list);
for(let i=0;i<Math.min(12,Math.max(save.ch,ch)+1);i++){
let b=btn('',()=>puzzle(i,close));let a=artCard(i);a.style.width='54px';b.append(a,(save.puzzles?.[i]?.won?'✓  ':'')+games[i]);list.append(b)}
}
function puzzle(i,close){
let n=4,k=i%3,src=artCard(i),p=card(games[i]),picked=-1,busy=false,peek=false;
let hint=['Меняй местами два фрагмента, пока не получится открытка.','Зажги все окна. Нажатие переключает выбранное окно и соседей по стороне.','Открой две одинаковые картинки. Найди все восемь пар.'][k];
save.puzzles??={};let data=save.puzzles[i];
function flip(list,j){for(let u=0;u<16;u++)if(Math.abs(u%4-j%4)+Math.abs((u>>2)-(j>>2))<=1)list[u]=1-list[u]}
function fresh(){
let list=Array.from({length:16},(_,j)=>k===1?1:k===2?j%8:j);
for(let j=15;j>0;j--){let a=Math.floor(Math.random()*(j+1));if(k===1){if(Math.random()<.54)flip(list,a)}else [list[j],list[a]]=[list[a],list[j]]}
if(k===1&&list.every(Boolean))flip(list,10);
return {list,open:[],won:false}}
if(!data)data=save.puzzles[i]=fresh();
let text=paragraph(p,hint);text.className='small';
let board=div('board');p.append(board);
function reveal(){
board.replaceChildren();if(data.won){board.append(src);text.textContent='Готово! Эта открытка теперь в дневнике.';return}
for(let j=0;j<16;j++){
let b=btn('',()=>hit(j));b.setAttribute('aria-label','Ячейка '+(j+1));let v=data.list[j];
b.append(pic(36,36,2,()=>{
if(k===0||peek){let a=peek?j:v;g.drawImage(src,a%4*36,(a>>2)*36,36,36,0,0,36,36)}
else if(k===1){r(0,0,36,36,'#604252');windowArt(6,5,24,25,!v);if(v)star(18,19,1,wood)}
else if(picked===j||data.open.includes(j)){r(0,0,36,36,cream);at(18,19,()=>{switch(v){case 0:star(0,0,2);break;case 1:rose(0,-5);break;case 2:puppy(0,9);break;case 3:bouquet(0,-4);break;case 4:pine(0,14,.44);break;default:at(0,0,()=>item(['ring','sweater','bag'][v-5],0,0),.63)}})}
else{r(0,0,36,36,'#3b3d64');shine(18,18,gold)}
}));if(picked===j)b.className='selected';board.append(b)}
}
function hit(j){
if(busy||peek||!board.isConnected)return;let a=data.list;
tone(440+j*20);
if(k===0){if(picked<0)picked=j;else{[a[picked],a[j]]=[a[j],a[picked]];picked=-1}}
if(k===1)flip(a,j);
if(k===2){
if(data.open.includes(j)||j===picked)return;
if(picked<0)picked=j;
else if(a[picked]===a[j]){data.open.push(j,picked);picked=-1}
else{busy=true;data.open.push(j);reveal();data.open.pop();delay(.75,()=>{busy=false;picked=-1;reveal()});return}}
data.won=k===0?a.every((v,n)=>v===n):k===1?a.every(Boolean):data.open.length===16;if(data.won)chime();write();reveal()}
reveal();let leave=()=>arcade(close);back=leave;actions(p,[['В дневник',leave],...(k===0?[['Образец',()=>{peek=!peek;reveal()}]]:[]),['Заново',()=>{if(busy)return;delete save.puzzles[i];puzzle(i,close);write()}]])}
