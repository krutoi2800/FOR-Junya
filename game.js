let mode='title',ch=0,s=0,map,P,B,D,flags={},replay=false,freeMode=false,goal,route=[],trail=[],keys={},joy=[0,0],stickID,auto=null,tracks=[],vx=0,vy=0,effect='',petSleep=0,cx=0,cy=0,saveWait=0,walked=0,lastStep=0,background=null,delays=[],suspended=false,lastHUD='',last=performance.now();
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function delay(sec,fn){delays.push({sec,fn})}
function resize(){
let w=innerWidth,h=innerHeight,z=Math.max(1,Math.min(w/180,h/154,Math.max(w/544,h/325)));
if(mode==='title'||fin)z=Math.max(1,Math.min(h/292,w/220));
if(solitude)z=Math.max(1,Math.min(w/208,h/244));
let detail=mode==='game'&&!solitude&&!fin?2:1;
W=R(w/z);H=R(h/z);scene.width=W*detail;scene.height=H*detail;ctx.scale(detail,detail);ctx.imageSmoothingEnabled=false}
function resetKeys(){keys={};joy=[0,0];stickID=null;$('stick').firstChild.style.transform='';route=[];auto=null;strideSpeed=vx=vy=0}
function target(x,y,name,run,range=32){return {x,y,name,run,range}}
function checkpoint(){
if(replay||mode!=='game'||!P||fin||ch!==save.ch||!map)return;
save.pos={x:P.x,y:P.y,map:map.id};save.flags={...flags};write()}
function outfit(){if(save.look!=='auto'&&ch>=8&&![10,11,12].includes(ch))return save.look;
if(ch===7)return 'summer';return [4,9].includes(ch)?'dress':ch===6||ch<=3?'autumn':'winter'}
function entryNear(x,y,off){for(let [u,v] of [[off,0],[-off,0],[0,off],[0,-off],[0,0]])if(free(map,x+u,y+v))return {x:x+u,y:y+v,dir:off>0?3:1,step:0}}
function enter(i,n=0,pos=null,keep=false){
trip=null;if(i===13&&save.free&&!replay&&!keep)return freeFloor(save.floor||'three',pos);
if(!keep)flags=pos&&!replay?{...save.flags}:{};
ch=i;s=n;freeMode=false;mode='game';let task=story[ch][2][s];
let continuous=keep&&pos?.map===map?.id&&map?.id===task[0]&&P&&dist(pos,P)<.1;
let carry=continuous?{P,B,D,cx,cy,tracks,pedestrians,walked,lastStep}:null;
setup(task[0],pos);
if(carry){
  P=carry.P;B=carry.B;D=carry.D;cx=carry.cx;cy=carry.cy;tracks=carry.tracks;
  pedestrians=carry.pedestrians;walked=carry.walked;lastStep=carry.lastStep
}
goal=target(task[1],task[2],task[3],()=>runEvent(task[4],task[5]),task[4]==='notice'?23:33);
if(!replay){save.ch=i;save.s=n;checkpoint()}
if(!keep)toast(story[ch][0]);if(ch===9&&s===1&&flags.table==='зал'){goal.x=305;goal.y=119}
if(task[4]==='chat')chime();if(task[4]==='call'||task[4]==='midnight')prepareSong();
if(ch===0)Object.assign(B,{x:369,y:185,dir:flags.turn?3:1});if(ch===3)Object.assign(B,{x:347,y:192,dir:0});
if(ch===5&&s===1)Object.assign(B,{x:408,y:190});
if(ch===11&&s===8)Object.assign(B,{x:368,y:255});
hudUpdate()}
function setup(id,pos){
$('title').hidden=true;$('city').textContent='Брянск';$('more').textContent='Рядом';clearUI();delays=[];effect='';lastHUD='';map=makeMap(id);tracks=[];trail=[];resetMotion();petSleep=0;
shotStart=id==='shop'&&!pos&&!s?t:-10;
let [x,y]=map.start;if(pos?.map===id&&free(map,pos.x,pos.y)){x=pos.x;y=pos.y}
P={x,y,dir:0,step:0};B=entryNear(x,y,23);D=entryNear(x,y,-25);cx=x;cy=y;resize();
let date=$('date'),b=document.createElement('b');b.textContent=save.stars.length+'/14';date.replaceChildren(icon('date'),document.createTextNode(freeMode?({future:'Во дворе',one:'Кухня',two:'Спальня',three:'Терраса'})[id]:story[ch][1]),b);
$('book').replaceChildren(icon('book'));$('menu').replaceChildren(icon('menu'));$('use').replaceChildren(icon('star'));$('use').setAttribute('aria-label','Действие');
background=pic(960,620,1,()=>at(170,130,()=>{if(map.city)cityFloor(map);else{map.inside?roomArt(map,s):street(map);garnish(map)}enhanceFloor(map)}))}
function freeFloor(id,pos=null){
trip=null;ch=13;s=7;freeMode=true;mode='game';replay=false;flags={};save.ch=13;save.s=7;save.floor=id;setup(id,pos);goal=null;checkpoint();hudUpdate()}
function floorMenu(){
let floors=['future','one','two','three'],here=floors.indexOf(map.id),names=['Во двор','Кухня','Спальня','Игровая'];
let options=floors.map((v,i)=>[names[i],()=>freeFloor(v)]).filter((v,i)=>Math.abs(i-here)===1);
ask('Куда пойдём?',[...options,['Остаться',clearUI]],clearUI)}
function options(){
if(trip)return [goal];
let a=[];
if(goal)a.push(goal);let more=extraObject();if(more)a.push(more);
if(ch<12&&!save.notes.includes(ch)){
let x=map.inside?500:64,y=map.inside?248:213;
a.push(target(x,y,'Прочитать записку',()=>{collect(save.notes,ch);page('От Сени',notes[ch],[['В дневник',clearUI]],clearUI)}))}
if(ch===11&&s>=2||ch===13)a.push(target(D.x,D.y,save.dog,dogMenu,20));
if(freeMode){
let id=map.id;
if(id==='future')a.push(target(307,160,'Войти в дом',()=>freeFloor('one')));
else a.push(target(470,135,'Лестница',floorMenu),target(309,300,'Выйти во двор',()=>freeFloor('future')));
if(id==='one')a.push(target(142,150,'Приготовить завтрак',()=>breakfast(clearUI)),target(305,218,'Помечтать о поездке',()=>moscow(clearUI)));
if(id==='two')a.push(target(151,148,'Переодеться',()=>wardrobe(clearUI)),target(320,222,'Открыть дневник',()=>journal()));
if(id==='three')a.push(target(310,133,'Посмотреть на звёзды',()=>runEvent('terrace',story[13][2][7][5],clearUI)),target(409,250,'Звёздная память',()=>skyGame(clearUI)))
}
return a}
function nearby(){let a=options().filter(o=>dist(o,P)<=o.range);return a.find(o=>o===goal)||a.find(o=>o.name!==save.dog)||a[0]}
function explore(){let a=options();ask('Наш дом', [...a.map(o=>[o.name,()=>{clearUI();guide(o)}]),['Повторить финал',startFinal],['Назад',clearUI]],clearUI)}
function guide(o=goal){
if(!o)return explore();
if(dist(P,o)<=o.range)return act(o);
auto=o;route=path(map,P,o,Math.min(o.range-4,19));if(ch===2&&s===1&&o===goal&&flags.route&&dist(P,o)>120){
let via=flags.route==='lane'?{x:155,y:275}:{x:295,y:190},a=path(map,P,via);route=a.concat(path(map,a.at(-1)||P,o,18))}
if(!route.length)auto=null}
function act(o=nearby()){
if(mode!=='game'||effect||fin||!layer.hidden)return;
if(!o)return guide();resetKeys();o.run()}
function hudUpdate(){
let o=nearby();if(o&&o!==goal&&!freeMode)o=null;let label=o?o.name:goal?goal.name:'Наш дом',v=(o?'E  ·  ':'')+label;
if(freeMode)v='Наш дом  ·  '+(o&&o.name!==save.dog?o.name:'Занятия');
$('more').hidden=freeMode;if(lastHUD===v)return;lastHUD=v;let b=$('goal');b.className=o?'primary':'';b.replaceChildren(icon(o?'star':'go'),document.createTextNode(v))}
$('city').onclick=()=>cityMap();
$('more').onclick=()=>trip?endTrip():detailMenu();
$('goal').onclick=()=>freeMode?explore():guide(goal);
$('use').onclick=()=>act();$('menu').onclick=()=>settings();$('date').onclick=()=>trip?cityMap():calendar();$('book').onclick=()=>journal();
function face(a,x,y){if(Math.abs(x)+Math.abs(y)>.1)a.dir=Math.abs(x)>Math.abs(y)?x>0?1:3:y>0?0:2}
function follow(a,to,d){
let dx=to.x-a.x,dy=to.y-a.y,len=Math.hypot(dx,dy),k=Math.min(1,d/(len||1));
face(a,dx,dy);a.step=len>1?R(S(t*14)):0;
if(free(map,a.x+dx*k,a.y+dy*k)){a.x+=dx*k;a.y+=dy*k;return true}return false}
function move(dt){
let dx=(+!!(keys.KeyD||keys.ArrowRight))-(+!!(keys.KeyA||keys.ArrowLeft))+joy[0],dy=(+!!(keys.KeyS||keys.ArrowDown))-(+!!(keys.KeyW||keys.ArrowUp))+joy[1];
let speed=ch===2&&s===3?124:79,old={x:P.x,y:P.y},ice=map.id==='rink';
if(dx||dy){route=[];auto=null}
if(dx||dy||route.length)shotStart=Math.min(shotStart,t-2.15);
if(route.length){if(advanceRoute(dt,speed))return}
else{strideSpeed=0;coast(dx,dy,dt,speed)}
let moved=dist(P,old);
if(moved>.06){
face(P,P.x-old.x,P.y-old.y);walked+=moved;P.step=R(S(walked*.27));
if(walked-lastStep>11){lastStep=walked;tracks.push({...P,time:t});if(tracks.length>48)tracks.shift();footfall(map);stepMark()}
if(!trail.length||dist(P,trail[trail.length-1])>3)trail.push({...P});
}else P.step=0;
if(ch===0&&dist(P,B)<54){B.dir=P.x>B.x?1:3;flags.turn=true}
if(ch>=2&&ch!==3&&!(ch===5&&s===1)&&!(ch===11&&s===8)){
followPartner(dt,moved,ice)
}
if(ch>=11){
petSleep-=dt;let to=petSleep>0&&map.inside?{x:236,y:139}:entryNear(P.x,P.y,-25);
if(canReach(D,to))follow(D,to,dt*106);
else{
  if(!D.way?.length||dist(D.way.at(-1),to)>15)D.way=path(map,D,to,4);
  let a=D.way[0];if(a&&follow(D,a,dt*111)&&dist(D,a)<1)D.way.shift()
}}
if(ch===0&&!s&&dist(P,goal)<21){act(goal);return}
if(ch===3&&dist(P,B)<58&&!flags.flowers){flags.flowers=true;chime()}

if((saveWait+=dt)>1){saveWait=0;checkpoint()}
hudUpdate()}
function render(dt){
let m=map,inside=m.inside,ice=m.id==='rink',row=[];
let center=P,lerp=save.reduce?1:1-Math.exp(-dt*9);
let lx=inside?57:0,rx=inside?556:615;
let limit=(u,min,max,w)=>max-min<w?(min+max)/2:clamp(u,min+w/2,max-w/2);
cx+=(center.x-cx)*lerp;cy+=(center.y-cy)*lerp;
let X=R(W/2-limit(cx,lx,rx,W)),Y=R(H/2-limit(cy+(innerWidth<=650&&innerHeight>500?8:-10),inside?0:-20,innerWidth<=650&&innerHeight>500?306+H*.54:inside?347:370,H));
if((m.city||inside)&&H>235){let aim=R(H*.80-P.y);Y=Math.max(Y,Math.min(m.city&&m.id==='desna'?18:0,aim))}
if(m.id==='shop'){
  let portrait=innerWidth<650&&innerHeight>innerWidth;
  if(H>238)Y+=R(Math.min(portrait?56:77,Math.max(0,H*(portrait?.72:.78)-(Y+P.y))));
  if(portrait&&!save.reduce){
    let u=clamp((t-shotStart-.95)/1.8,0,1);u=u*u*(3-2*u);
    X=R(X*u+(W/2-432)*(1-u));
    Y=R(Y*u+(H*.58-185)*(1-u))
  }else if(W>430)X=R(W/2-limit(Math.max(cx,306*clamp((cx-74)/92,0,1)),lx,rx,W))
}
viewXY=[X,Y];r(0,0,W,H,'#191a32');g.save();g.translate(X,Y);
g.drawImage(background,-170,-130);
if(m.id==='desna')riverBank(save.reduce?0:t);
if(m.id==='shop')wetPavement();
if(m.season==='night'){r(0,0,622,390,'#31418257')}
if(!inside&&m.season==='summer'){r(0,-95,620,220,'#ff81532b')}
if(ice)skateMarks();
if(!inside&&!ice)for(let f of tracks)r(f.x+(f.step||1)*3,f.y,3,2,'#674f6938');
for(let o of m.objs)row.push([o.y,()=>{
  prop(o.name,o.x,o.y,m,s);
  if(m.inside||['shop','cafe','flat'].includes(o.name))textureProps(o.name,o.x,o.y,m);
  if(o.name==='lamp')lampLight(o.x,o.y);
  if(o.name==='mirror')mirrorView(o.x,o.y)
}]);
let reflectStart=row.length;beginCrowd();neighbors(m,row);morePeople(m,row);
if(m.id==='party')for(let [x,y,boy] of [[393,171,true],[166,202,false],[356,258,false]])row.push([y,()=>person(x,y,boy,0,0,boy?'summer':'dress')]);
let together=['return','mittens','warmCups','leaves'].includes(effect);
let hug=effect==='hug'||effect==='return'&&t-poseStart>1.3,fall=effect==='fall'||effect==='angels',shake=effect==='shake',sit=effect==='sit';
function drawPerson(a,boy,pose){
let x=a.x,y=a.y,dir=a.dir,step=a.step;
if(together){let place=pairPosition(boy);x=place.x;y=place.y;dir=place.dir;step=place.step}
else if(hug||fall||effect==='give'||sit){
  let u=save.reduce?1:clamp((t-poseStart)/.32,0,1);u=u*u*(3-2*u);
  let desired=P.x+(boy?-1:1)*(fall?16:9);
  x+=(desired-x)*u;y+=(P.y-y)*u;dir=boy?1:3;step=0
}

if(effect==='spin'){x+=C(t*6)*(boy?16:-16);y+=S(t*6)*(boy?10:-10);dir=Math.floor(t*4)%4}
if(shake){x+=S(t*34)*3;y-=Math.abs(S(t*10))*4}
row.push([y,()=>{shadow(x,y,10);if(fall){
  let h=save.reduce?1:clamp((t-poseStart-.34)/.42,0,1);
  oval(x+(boy?-8:8),y-6,21,R(3+7*h),'#7a9ac9');
  if(h>0&&h<1)for(let k=0;k<24;k++){
    let angle=k*2.4,radius=8+h*(7+rnd(k)*22);
    r(x+C(angle)*radius,y-4+S(angle)*radius*.27-65*h*(1-h)*rnd(k+8),2,2,snow)
  }
}person(x,y,boy,dir,step,outfit(),pose);if(shake||effect==='angels')for(let j=0;j<12;j++)r(x+S(t*5+j)*21,y-rnd(j)*29,2,2,snow) }])}
let pose=fall?'fall':hug?'hug':sit?'sit':ice?'ice':'';
drawPerson(P,false,pose);
if(ch!==1)drawPerson(B,true,ch===3&&flags.flowers&&!hug?'flowers':ch===5&&s===1&&!shake&&!together&&!flags.helped?'fall':pose);
if(ch===11||ch===13)row.push([D.y,()=>puppy(D.x,D.y,petSleep>0)]);
reflections(m,row,reflectStart);row.sort((a,b)=>a[0]-b[0]);for(let [,fn] of row)fn();stepEffects();
if(m.id==='movie'&&s>=2||effect==='dusk')r(0,0,630,360,'#25163666');
if(inside)roomLights(m);else outdoorLights(m);
sceneTint(m);
if(together||hug)littleMoments();
if(layer.hidden&&!effect){
for(let o of options()){
if(o.name===save.dog)continue;
if(o.name===extras[m.id]?.[2]){if(!flags['seen'+m.id])shine(o.x,o.y-29);continue}
if(o.name==='Прочитать записку'){box(o.x-7,o.y-9,15,10,cream);line(o.x-6,o.y-8,o.x,o.y-3,wood);line(o.x+6,o.y-8,o.x,o.y-3,wood);continue}
let lift=({tolstoy:71,square:100,steps:24,gifts:s===3?87:44})[m.id]||44;
let v=o.y-lift+(save.reduce?0:S(t*3)*2);
for(let f of [P,B])if(Math.abs(o.x-f.x)<21&&v>f.y-46&&v<f.y+11)v=f.y-48;
oval(o.x,v,9,9,ink);star(o.x,v,1.4)}
}
g.restore();vignette();
if(m.id==='shop')rainScene();
else if(m.season==='night'||m.season==='winter'||m.season==='autumn')flakes(W,H,m.season==='autumn');
if(goal&&layer.hidden&&!effect){let a=goal.x+X,b=goal.y+Y-43,x=clamp(a,14,W-14),y=clamp(b,40,H-21);
if(a!==x||b!==y){oval(x,y,10,10,ink);star(x,y,1.5)}}
}
let viewXY=[0,0];
scene.onpointerdown=e=>{
if(mode!=='game'||!layer.hidden||effect||fin||solitude)return;
let p={x:e.clientX*W/innerWidth-viewXY[0],y:e.clientY*H/innerHeight-viewXY[1]},o=options().find(a=>Math.abs(a.x-p.x)<19&&p.y>a.y-(map.city||map.id==='gifts'?110:59)&&p.y<a.y+8);
if(o)guide(o);else{auto=null;route=path(map,P,p)}};
function joystick(e){if(e.pointerId!==stickID)return;let b=$('stick').getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,k=Math.max(1,Math.hypot(x,y)/32);joy=[x/k/32,y/k/32];$('stick').firstChild.style.transform='translate('+x/k+'px,'+y/k+'px)'}
$('stick').onpointerdown=e=>{stickID=e.pointerId;$('stick').setPointerCapture(e.pointerId);joystick(e)};
$('stick').onpointermove=joystick;
$('stick').onpointerup=$('stick').onpointercancel=$('stick').onlostpointercapture=e=>{if(e.pointerId===stickID){joy=[0,0];stickID=null;$('stick').firstChild.style.transform=''}};
addEventListener('keydown',e=>{
if(e.target.tagName==='INPUT'&&e.code!=='Escape')return;
let k=e.code;if(!['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowUp','ArrowDown','ArrowRight','KeyE','Space','KeyM','Escape'].includes(k))return;e.preventDefault();if(e.repeat)return;
if(filmRoll){if(k==="Escape")finishFilm();else if(k==="KeyE"||k==="Space")toggleFilm();return}
if(solitude){if(k==='Space'||k==='Escape')toggleBench();else if(k==='KeyE')closeBench();return}
if(!layer.hidden){if(k==='Escape'&&back)back();else if(['KeyE','Space'].includes(k)){if(advance)advance();else layer.querySelector('button.primary')?.click()}return}
if(fin){if(k==='Escape')pauseFinal();return}
if(mode==='title'){if(k==='Space'||k==='KeyE')$('start').firstChild.click();return}
if(effect)return;
if(k==='Escape')settings();else if(k==='KeyM')trip?cityMap():calendar();else if(k==='Space'||k==='KeyE')act();else keys[k]=true});
addEventListener('keyup',e=>delete keys[e.code]);addEventListener('resize',resize);
addEventListener('pointerdown',unlock,{once:true});
addEventListener('blur',resetKeys);
document.addEventListener('visibilitychange',()=>{
suspended=document.hidden;
if(suspended){if(filmRoll&&!filmRoll.paused&&!filmRoll.ended)toggleFilm();pauseBench();resetKeys();checkpoint();if(fin&&!fin.paused)pauseFinal();if(clip)clip.pause();ac?.suspend().catch(()=>{})}
else{last=performance.now();if(ac)ac.resume().catch(()=>{})}});
addEventListener('pagehide',checkpoint);
function tick(now){
requestAnimationFrame(tick);
let dt=clamp((now-last)/1000,0,.06);last=now;if(suspended)return;
soundscape(dt);
if(filmRoll){filmTick(dt);return}
if(solitude){riverScene(dt);return}
if(!fin?.paused&&(layer.hidden||typing||delays.length))t+=dt;
for(let a of [...delays])if((a.sec-=dt)<=0&&delays.includes(a)){delays.splice(delays.indexOf(a),1);a.fn()}
if(typing&&typing.k<typing.str.length){typing.k+=dt*39;typing.line.textContent=typing.str.slice(0,Math.floor(typing.k))}
if(fin){finalFrame(dt);return}
if(mode==='title'){overlook(W,H);return}
if(trip&&map?.id==='desna'&&typing){overlook(W,H,'desna');return}
if(map&&ch===3&&(effect==='give'||effect==='hug'||(flags.question&&typing))){overlook(W,H,true);return}
if(map){if(layer.hidden&&!effect)move(dt);if(solitude)riverScene(dt);else render(dt)}}
titleScreen();resize();requestAnimationFrame(tick);
