// Портреты для окна диалога
function portrait(b){return closePortrait(b)}
// Предметы и короткие реакции, доступные в стороне от задания
const extras={
shop:[154,148,'Сесть на скамейку','Сухие листья тихо шуршат под ногами.'],
bed:[367,154,'Посмотреть в окно','В окнах напротив один за другим зажигаются огни.'],
park:[102,245,'Послушать улицу','>Эй, а куда мы вообще идём?|Не знаю. Зато мне нравится, с кем.'],
entry:[174,134,'Оглянуться на подъезд','Здесь я так волновался, что начал с самого короткого вопроса.'],
party:[444,234,'Присесть рядом','Сколько голосов вокруг! А я всё равно слышу, когда смеёшься ты.'],
snow:[154,148,'Стряхнуть снег','>Сеня, держи снежок!|Эй! Мы же вроде просто гуляли.'],
spring:[302,175,'Разглядеть почки','>Смотри, уже зелёные.|Дождались. Теперь можно гулять подольше.'],
cafe:[310,236,'Попросить меню','>Ты уже выбрал?|Да. Буду смотреть, что ты выберешь.'],
summer:[100,245,'Задержаться у фонаря','Обожаю, когда мы идём и никуда не торопимся.'],
gifts:[312,126,'Обняться','Спасибо тебе за этот год, Жунь.'],
dinner:[236,129,'Остановиться у окна','Мне с тобой и помолчать хорошо.'],
movie:[276,128,'Заглянуть за телевизор','>Проверила. Никого.|Уже гораздо спокойнее.'],
rink:[312,205,'Покружиться','>Только аккуратно!|Я помню, как мы гуляем зимой.'],
yard:[154,148,'Поймать снежинку','Совсем чуть-чуть осталось до нашего Нового года.'],
cabin:[237,125,'Погреться у камина','Слышишь, как потрескивают дрова? Давай посидим ещё немного.']};
function extraObject(){
let a=extras[map.id];if(!a||freeMode)return null;
let [x,y,name,line]=a;
return target(x,y,name,()=>{
let next=()=>{flags['seen'+map.id]=true;checkpoint();clearUI()};
if(ch<2)return page(name,line,[['Встать',next]],next);
if(map.id==='gifts')return moment('hug',1.8,()=>say(line,next));
if(map.id==='rink')return moment('spin',1.6,()=>say(line,next));
if(map.id==='snow')return moment('shake',.8,()=>say(line,next));
if(map.id==='cabin')for(let j=0;j<3;j++)delay(.29*j,()=>noise(790+Math.random()*650,.12,.055));
say(line,next)
},25)}
function detailMenu(){
let a=options().filter(o=>o!==goal);
let opts=a.map(o=>[o.name===save.dog?'Собачка · '+o.name:o.name,()=>{clearUI();if(o.name===save.dog)dogMenu();else guide(o)}]);
ask(story[ch][0],[['Вернуться',clearUI],...opts,['Открытки · игры',()=>arcade(clearUI)]],clearUI)}
function garnish(m){
if(m.inside){
for(let i=0;i<8;i++){let x=96+i*54;r(x,296,22,1,'#ffe39d32');r(x+6,299,14,1,'#90393736')}
if(m.id==='dinner'||m.id==='cafe')for(let [x,y] of [[251,215],[368,215],[113,189],[231,189],[385,125],[501,125]]){box(x-11,y-13,23,18,wood);box(x-10,y-9,21,9,'#b4544a');r(x-9,y-12,19,2,gold)}
if(m.id==='party')for(let x of [88,116,479,507]){line(x,86,x+3,40,cream);oval(x+3,43,9,12,ink);oval(x+3,43,8,11,x%3?pink:gold);r(x-1,36,3,6,cream)}
return}
let autumn=m.season==='autumn',winter=m.season==='winter'||m.season==='night';
if(m.id==='rink')return;
for(let j=0;j<280;j++){
let x=39+rnd(j)*529,y=102+rnd(137+j)*220;
let grass=Math.abs(y-190)>35&&Math.abs(y-271)>26&&![154,315,485].some(i=>Math.abs(x-i)<38);
if(autumn){
if(m.id==='shop'&&j%3)continue;
if(!grass&&j%3)continue;
let c=['#d5542c','#fca320','#ffdb62','#b44c29'][j%4];
r(x,y,4,2,c);r(x+1,y-1,2,4,c);r(x-1,y+2,2,1,wood)
}else if(grass){if(winter){r(x,y,4,2,'#e1f4ff');r(x+3,y-1,2,2,snow)}
else{r(x,y,2,4,'#59803e');r(x+2,y-2,1,4,'#608c4e');if(j%2===0){r(x-1,y-3,4,3,j%4?cream:pink);r(x,y-2,1,1,gold)}}}}
if(m.id==='snow'){for(let [x,y] of [[66,151],[491,311]]){oval(x,y,16,13,'#9bbeda');oval(x,y-3,15,12,snow);oval(x,y-22,11,10,snow);r(x-11,y-15,23,4,'#c64944');r(x+6,y-15,4,13,'#c64944');r(x-5,y-25,2,2,ink);r(x+3,y-25,2,2,ink);r(x-1,y-21,6,2,'#ec7332');box(x-8,y-38,16,9,wood);r(x-10,y-30,20,2,ink)}}
}
