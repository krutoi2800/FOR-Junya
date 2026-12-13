let back=null,advance=null,typing=null,toastID,layer=$('layer'),hud=$('hud');
function toast(s,ms=2600){clearTimeout(toastID);$('toast').hidden=false;$('toast').textContent=s;toastID=setTimeout(()=>$('toast').hidden=true,ms)}
function div(cls){let d=document.createElement('div');d.className=cls;return d}
function paragraph(el,s){let p=document.createElement('p');p.textContent=s;el.append(p);return p}
function btn(s,fn,cls=''){let b=document.createElement('button');b.textContent=s;b.className=cls;b.onclick=()=>fn();return b}
function actions(el,choices,stack=false){let row=div(stack?'stack':'row');choices.forEach(([s,f],i)=>row.append(btn(s,f,i?'':'primary')));el.append(row);return row}
function clearUI(keep=false){if(!keep)dropClip();resetKeys();back=advance=typing=null;layer.onclick=null;layer.hidden=true;layer.className='';layer.replaceChildren();hud.hidden=mode!=='game'||!!fin}
function card(title,keep=false){clearUI(keep);$('toast').hidden=true;hud.hidden=true;layer.hidden=false;let p=div('panel');layer.append(p);if(title){let h=document.createElement('h2');h.textContent=title;p.append(h)}return p}
function page(title,s,choices,esc=null){let p=card(title);if(s)paragraph(p,s);actions(p,choices);back=esc;return p}
function ask(s,choices,esc=null){return page(s,'',choices,esc)}
function say(lines,next){
if(!lines)return next();let a=lines.split('|');
function one(){
let str=a.shift(),girl=str.startsWith('>');if(girl)str=str.slice(1);
let p=card('');layer.className='dialog'+((ch===3&&flags.question||trip&&map.id==='desna')?' proposal':'');p.append(portrait(!girl));
let d=div('speech'),name=document.createElement('strong');name.textContent=girl?'Жуня':'Сеня';let line=div('line');d.append(name,line);p.append(d);let n=div('next');n.textContent='›';p.append(n);
typing={line,str,k:save.fast?str.length:0};line.textContent=save.fast?str:'';
advance=layer.onclick=()=>{if(typing.k<str.length){typing.k=str.length;line.textContent=str;return}
if(str==='Да.'&&a.length){advance=layer.onclick=null;delay(.48,one)}else if(a.length)one();else next()}
}one()}
function settings(fromTitle=false){
let close=()=>{clearUI();if(fromTitle)titleScreen()};
let p=card(fromTitle?'Настройки':'Пауза'),again=()=>settings(fromTitle);
actions(p,[[fromTitle?'Назад':'Продолжить',close],['Звук · '+(save.mute?'выкл':'вкл'),()=>{save.mute=!save.mute;volume();write();again()}]]);
let row=div('row'),vol=document.createElement('input');vol.type='range';vol.min=0;vol.max=100;vol.value=save.volume*100;vol.oninput=()=>{save.volume=vol.value/100;volume();write()};vol.setAttribute('aria-label','Общая громкость');row.append('Общая громкость',vol);p.append(row);
let fx=div('row'),mix=document.createElement('input'),label=document.createElement('span');mix.type='range';mix.min=0;mix.max=100;mix.value=Math.round(save.effects*100);mix.setAttribute('aria-label','Звуки игры');
function readMix(){label.textContent='Звуки игры · '+mix.value+'%'}
readMix();mix.oninput=()=>{save.effects=mix.value/100;readMix();volume();write()};mix.onchange=()=>{unlock();noise(760,.17,.08);tone(415,.31,.033)};fx.append(label,mix);p.append(fx);
let opts=[['Движение · '+(save.reduce?'меньше':'обычное'),()=>{save.reduce=!save.reduce;write();again()}],['Реплики · '+(save.fast?'сразу':'по буквам'),()=>{save.fast=!save.fast;write();again()}]];
if(!fromTitle)opts.push(['Куда идти?',()=>{close();guide()}],['Карта и календарь',()=>calendar(close)],['Альбом и записки',()=>journal(close)],['К заставке',()=>{checkpoint();titleScreen()}]);
if(exists)opts.push(['Сбросить прогресс',()=>confirmReset(false)]);
actions(p,opts,true);paragraph(p,'Иди стрелками, WASD или касанием. E и пробел — действие, M — карта, Esc — пауза. Кнопка с заданием покажет путь.').className='small';back=close}
function confirmReset(begin){ask('Стереть все сохранённые главы, снимки и звёзды?',[['Отмена',titleScreen],['Стереть',()=>{let keep={mute:save.mute,volume:save.volume,effects:save.effects,reduce:save.reduce,fast:save.fast};save={...initial(),...keep};exists=false;try{localStorage.removeItem(key)}catch{}if(begin)newGame();else titleScreen()}]],titleScreen)}
function titleScreen(){
trip=null;mode='title';resize();replay=false;clearUI();$('title').hidden=false;$('sound').replaceChildren(icon(save.mute?'off':'on'));$('sound').onclick=()=>settings(true);
let b=btn(exists?'Продолжить':'Начать',()=>{unlock();if(!exists)newGame();else if(save.ch===12&&save.epilogue){mode='game';$('title').hidden=true;showLetter()}else enter(save.ch,save.s,save.pos)});
b.prepend(icon('go'));$('start').replaceChildren(b);if(exists)$('start').append(btn('Начать заново',()=>confirmReset(true),'night'));
if(noStore)toast('Сохранения недоступны. Прогресс останется только до закрытия страницы.',6500)}
function newGame(){exists=true;replay=false;enter(0,0);$('toast').hidden=true;delay(innerWidth<650?2.75:.3,()=>{if(!ch&&!s&&layer.hidden&&!route.length&&!effect)toast('Иди к звезде или нажми на задание внизу.',3200)})}
function calendar(close=clearUI){
let p=card('Карта воспоминаний');p.classList.add('wide');back=close;
let max=Math.max(save.ch,save.epilogue?13:0,...save.stars.map(i=>Math.min(i+1,13)));
function pos(i){return [23+i*22,34+S(i*.78)*13]}
let route=pic(332,74,2,()=>{g.drawImage(twilightStrip(332,47,27,true),0,0);r(0,0,332,74,'#1310205c');
for(let i=1;i<14;i++){let [x,y]=pos(i-1),[u,v]=pos(i);line(x-4,y-4,u-4,v-4,'#e1edf3',8)}
for(let i=0;i<14;i++){let [x,y]=pos(i);oval(x,y,7,7,ink);oval(x,y,6,6,i>max?'#8891a2':'#cf7155');if(save.stars.includes(i))star(x,y);if(i===ch){g.save();at(x,y+3,()=>person(0,0,false,0,0,'winter',''),.76);g.restore()}}
for(let j=0;j<10;j++)pine(13+j*34,78,.32)});
function jump(i){if(i>max)return toast('Эта глава ещё впереди');if(i===save.ch){replay=false;if(i===12&&save.epilogue)return showLetter();enter(i,save.s,save.pos);return}
replay=i<save.ch;if(i===12)return startFinal();enter(i,0)}
route.onclick=e=>{let b=route.getBoundingClientRect();jump(clamp(R(((e.clientX-b.left)/b.width*332-23)/22),0,13))};p.append(route);
actions(p,[['Вернуться',close],['Брянск',()=>cityMap(()=>calendar(close))],['Альбом',()=>journal(()=>calendar(close))],...(replay?[['К сохранению',()=>jump(save.ch)]]:[])]);
paragraph(p,'Открыто звёзд  '+save.stars.length+' / 14  ·  Выбери главу').className='small';
let list=div('list');p.append(list);
story.forEach(([label,date],i)=>{let b=btn('',()=>jump(i));b.disabled=i>max;let text=div('');text.append(label,document.createElement('br'));let d=document.createElement('small');d.textContent=date;text.append(d);b.append(icon(save.stars.includes(i)?'star':'date'),text);list.append(b)})}
function journal(close=clearUI){
let p=card('Наш дневник');back=close;
let again=()=>journal(close);
actions(p,[['Вернуться',close],['На карту',()=>calendar(again)]]);
let opts=[['Открытки · игры',()=>arcade(again)],['Все кадры · '+save.album.length,()=>album(save.album,again)],['Кольцо и резинка',()=>album(['ring','band'],again,0,'Всегда с собой')]];
if(save.stars.includes(8))opts.push(['Подарки',()=>album(['tee','sweater','shoes','bag'],again,0,'Год вместе')]);
if(save.epilogue)opts.push(['Письмо',showLetter]);actions(p,opts,true);
paragraph(p,'Записки Сени · '+save.notes.length+' / 12');if(!save.notes.length)paragraph(p,'Ищи маленькие конверты на прогулках и дома.');
for(let i of save.notes)paragraph(p,notes[i]).className='paper'}
function telegram(done){
let p=card('Мой канал');paragraph(p,'20 октября 2025');p.append(pic(124,48,3,()=>{sky(124,56);for(let i=0;i<4;i++)star(20+28*i,26,2)}));
paragraph(p,'Арс отправил звёзды под постом');
actions(p,[['Коснуться звёзд',()=>{
chime();let c=card('Арс'),d=div('');d.id='messages';c.append(d);let b=btn('Дальше',next,'primary'),row=div('row');row.append(b);c.append(row);
let i=0,wait=false;
function next(){if(wait)return;if(i===chat.length){chime();let z=icon('star');c.append(z);if(!save.reduce)z.animate([{transform:'scale(2)'},{transform:'translate(-35vw,-65vh) scale(.5)'}],{duration:650,fill:'forwards'});wait=true;delay(.65,done);return}
let [time,text,ars]=chat[i++],bubble=div(ars?'':'mine');bubble.textContent=(ars?'Арс':'Жуня')+' печатает…';d.append(bubble);d.scrollTop=d.scrollHeight;wait=true;
delay(save.fast?.04:.42,()=>{bubble.textContent=text;let sm=document.createElement('small');sm.textContent=time;bubble.append(sm);wait=false;d.scrollTop=d.scrollHeight;if(i===0||i===7)tone(587,.26,.025);if(i===7)b.textContent='В календарь'})}
advance=next;next()
}]])}
function wardrobe(done){let p=card('Наши образы');paragraph(p,'8 ноября 2025  •  8 ноября 2026');let row=div('row');p.append(row);
for(let [id,label] of [['gift','Подарки'],['tee','Майка'],['knit','Свитер'],['dress','Нарядные'],['summer','Летние'],['winter','Зимние'],['auto','По сезону']]){
let b=btn('',()=>{save.look=id;write();done()});b.style.flexDirection='column';b.append(pic(56,44,1.8,()=>{person(14,41,true,0,0,id);person(38,41,false,0,0,id)}),label);row.append(b)}
actions(p,[[save.ivory?'Сумка · молочная':'Сумка · чёрная',()=>{save.ivory=!save.ivory;write();wardrobe(done)}],[save.whiteShoes?'Кеды · белые':'Кеды · чёрные',()=>{save.whiteShoes=!save.whiteShoes;write();wardrobe(done)}],[save.wearBag?'Сумка со всеми образами':'Сумка с подарочным образом',()=>{save.wearBag=!save.wearBag;write();wardrobe(done)}]])
}
function nameDog(done){
let p=card('Как назовём собачку?');p.append(pic(32,26,4,()=>puppy(16,21)));let n=document.createElement('input');n.type='text';n.maxLength=18;n.value=save.dog;p.append(n);
actions(p,[['Позвать',()=>{save.dog=n.value.trim()||'Снежка';write();done()}]])}
function dogMenu(){ask(save.dog,[['Погладить',()=>{clearUI();sceneSound('pet');toast(save.dog+' виляет хвостом!');petSleep=0}],['Покормить',()=>{clearUI();petSleep=12;toast('Пора вздремнуть у огня.')}],['Назад',clearUI]],clearUI)}
function postcard(title,draw,done,label='Дальше'){let p=card(title);p.append(pic(128,74,3,draw));actions(p,[[label,done]]);advance=done}

