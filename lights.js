// Небольшие световые пятна, отражения от пола, льда, мокрых камней и зеркал
function enhanceFloor(m){
  if(m.inside){
    if(m.id==='dinner'||m.id==='one'||m.id==='three'){
      for(let j=0;j<68;j++)for(let x=95;x<524;x+=34)r(x-j*.14,93+j,30,1,'rgba(250,203,144,'+(.105-j*.0015)+')')
    }
    return
  }
  if(m.id==='rink'){
    rinkBorder();
    for(let i=0;i<42;i++){
      let a=i*.15,x=313+204*C(a),y=205+110*S(a);
      oval(x,y,3,2,ink);oval(x,y-1,2,2,[pink,gold,cream,'#56b2c4'][i%4])
    }
    for(let i=0;i<80;i++){let x=rnd(i)*310+144,y=rnd(i+5)*109+145;line(x,y,x+12,y-4,'#f9ffff64')}
    return
  }
  if(m.id==='shop'||m.id==='park'||m.id==='spring'||m.id==='summer'){
    let wet=m.id==='shop';
    for(let y=163;y<218;y+=9)for(let x=-15;x<630;x+=22){
      let a=x+(y%2?7:0);
      if(!wet&&Math.abs(x-315)<38)continue;
      r(a,y,21,1,wet?'#19142e38':'#93473524');r(a,y,1,8,wet?'#100e362e':'#8c532728');
      r(a+2,y+1,19,1,'#ffffff0d')
    }
    for(let [x,y] of [[53,243],[250,147],[360,208],[428,259],[514,306],[126,119],[548,191]]){
      for(let i=0;i<12;i++){
        let u=x+rnd(i+x)*29,v=y+rnd(i*y)*9;
        if(!wet){r(u,v,1,4,'#6a6536');r(u-1,v-1,4,2,i%2?cream:pink)}
        else{r(u,v,4,1,'#d7cdea50');r(u+3,v+1,3,1,'#2d235296')}
      }
    }
  }
  if(m.id==='shop'){
    for(let i=0;i<4;i++){let x=160+123*i;box(x,286,9,10,'#55556e');r(x+1,287,7,2,'#d97947');r(x+2,292,5,1,'#a8a5ae')}
  }
  if(m.id==='future'||m.id==='yard'){
    for(let x of [251,363])for(let i=0;i<6;i++){
      let u=x+S(i*2)*9,y=166+i*31;
      oval(u,y,11,3,'#5678ad');box(u-2,y-14,5,14,ink);box(u-4,y-15,9,9,gold);r(u-1,y-14,3,6,cream);lightPool(u,y-10,15,15,'#ffb867',.42)
    }
  }
}
function mirrorView(x,y){
  g.save();g.beginPath();g.rect(x-17,y-66,35,63);g.clip();
  r(x-17,y-66,35,63,'#7a7b94');r(x-17,y-39,35,36,'#d39879');
  for(let k=0;k<6;k++)r(x-17,y-37+k*7,35,1,'#af745f');
  for(let a of [B,P]){
    let u=x+(a.x-x)*.47,v=y-7-(a.y-y)*.17;
    if(Math.abs(x-u)>31||a.y<y-5)continue;
    at(u,v,()=>person(0,0,a===B,[2,1,0,3][a.dir],a.step,outfit()),.85)
  }
  r(x-17,y-66,35,64,'#cee5fc32');
  for(let i of [1,6,33])line(x-16,y-14-i,x+16,y-36-i,'#f1ffff65',2);
  g.restore();r(x-20,y-68,1,66,'#ffda88')
}
const mirrored=document.createElement('canvas');
mirrored.width=630;mirrored.height=56;
const glass=mirrored.getContext('2d');glass.imageSmoothingEnabled=false;
function reflections(m,row,start){
  let ice=m.id==='rink',rain=m.id==='shop',wet=rain||m.id==='square'||m.id==='desna'||m.id==='gagarin';
  if(!ice&&!wet&&!['dinner','cafe','one','three','gifts','two'].includes(m.id))return;
  g.save();
  if(ice){g.beginPath();g.ellipse(313,205,209,111,0,0,Math.PI*2);g.clip()}
  if(m.inside){g.beginPath();g.rect(71,95,473,213);g.clip()}
  let h=ice?.74:wet?.63:.42;
  for(let i=start;i<row.length;i++){
    let [y,draw]=row[i],main=g;
    glass.clearRect(0,0,630,56);glass.save();glass.translate(0,51-y);g=glass;
    draw();g=main;glass.restore();
    g.save();g.translate(0,R(y)+1);g.scale(1,-h);
    for(let k=0;k<6;k++){
      g.globalAlpha=(ice?.45:rain?.5:wet?.32:.20)*(1-.14*k);
      let offset=(rain||ice)&&!save.reduce?R(S(t*2+y+k)*k*.26):0;
      g.drawImage(mirrored,0,43-8*k,630,8,offset,-8-8*k,630,8)
    }
    g.restore()
  }
  if(rain||ice){
    for(let k=0;k<123;k++){
      let x=52+rnd(k)*514,y=116+rnd(k+42)*212;r(x,y,2+rnd(k+12)*11,1,ice?'#fffef857':'#c3c4eb4b')
    }
  }
  g.restore()
}
function outdoorLights(m){
  if(m.id==='shop'){
    for(let x of [427,522]){
      lightPool(x,105,46,34,'#ffa343',.16);
      for(let j=0;j<9;j++){
        let a=save.reduce?0:S(j+t*2.7)*4;
        r(x-11+a,128+j*5,9+R(rnd(j)*12),1,'#ffce8080')
      }
    }
    for(let o of m.objs.filter(v=>v.name==='lamp')){
      let u=o.x,v=o.y;
      lightPool(u,v-54,40,37,'#ffbd5b',.18);
      for(let j=0;j<13;j++)r(u-7+(save.reduce?0:C(t*2+j)*4),v+4+j*3,13-j*.7,1,'#ffe19670')
    }
  }
  if(m.id==='square'||m.id==='desna'){
    r(0,114,616,256,'#92345c29');
    for(let i=0;i<64;i++){let a=R(rnd(i)*6);r(214+rnd(i+3)*203,131+rnd(i+5)*158,3+a,1,'#ffd9a160')}
  }
  if(m.id==='gagarin'||m.id==='square'||m.id==='shop'){
    for(let x of [88,310,525])lightPool(x,108,52,24,'#ffbc5f',.11)
  }
  if(m.id==='rink')for(let j=0;j<8;j++){
    let a=j*.78;lightPool(313+202*C(a),205+110*S(a),19,11, j%2?'#ffcd5c':'#fff',.36)
  }
}
function cyclist(x,y,dir,u){
  at(x,y,()=>{
    if(dir<0)g.scale(-1,1);
    shadow(0,0,22);
    for(let a of [-12,12]){
      oval(a,-7,7,7,ink);oval(a,-7,5,5,'#aab0ad');oval(a,-7,4,4,'#746276');
      for(let j=0;j<3;j++)line(a,-7,a+4*C(u+j*2.1),-7+4*S(u+j*2.1),cream)
    }
    for(let [a,b,c,d] of [[-12,-8,0,-8],[0,-8,-6,-18],[-6,-18,-12,-8],[-6,-18,8,-17],[8,-17,0,-8],[8,-20,12,-7]])line(a,b,c,d,'#9b334d',2);
    line(-5,-19,1,-17,ink,4);line(1,-17,C(u)*4,-9+S(u)*3,ink,3);
    line(-8,-23,-2,-31,'#25525b',9);line(-3,-29,9,-21,'#e5af7e',3);
    oval(4,-33,6,7,ink);oval(5,-33,5,5,'#ffbd8b');oval(3,-37,7,4,'#e6a544');r(7,-34,1,2,ink)
  },.94)
}
function pigeon(x,y,i){
  at(x,y,()=>{
    shadow(0,0,5);r(-2,-3,1,3,wood);r(2,-3,1,3,wood);
    oval(0,-4,5,3,'#383d51');oval(-1,-5,4,2,'#8997a9');r(-6,-5,5,2,'#494c68');
    let y1=!save.reduce&&S(t*3+i)>.58?-4:-9;
    oval(4,y1,2,2,'#404963');r(4,y1,1,1,cream);r(6,y1,2,1,gold)
  })
}
function morePeople(m,row){
  const u=save.reduce?0:t;
  const personAt=(x,y,n,d,step,variant)=>{
    if(variant==='guest'||variant==='waiter'){
      row.push([y,()=>neighbor(x,y,n,d,step,variant)]);return
    }
    walker(m,row,x,y,n,d,step,variant)
  };
  if(m.city||['shop','park','spring','summer','entry','snow'].includes(m.id)){
    let wet=m.id==='shop',count=m.city?11:wet?3:4;
    for(let j=0;j<count;j++){
      let distance=420,phase=(u*(10+j%4*3)+j*167+41)%(distance*2);
      let dir=phase<distance?1:-1,x=94+(dir===1?phase:distance*2-phase);
      let y=(m.city?[146,200,225,279,320,172]:wet?[305,165,240]:[303,130,245,177])[j%(m.city?6:wet?3:4)];
      if(m.id==='steps'){x=304+S(j*5)*55;y=126+(u*12+j*23)%192}
      personAt(x,y,(j*5+4)%12,dir,R(S(u*7+j)),wet?'rain':'walk')
    }
    if(!wet&&m.id!=='steps'&&m.season!=='winter'){
      let x=(u*46+285)%710-43,y=309;
      row.push([y,()=>cyclist(x,y,1,u*7)]);
      for(let j=0;j<5;j++){
        let a=212+C(j*7+u*.44)*30,b=229+S(j+u*.24)*15;
        if(Math.hypot(P.x-a,P.y-b)<31){a+=23;b-=12}
        row.push([b,()=>pigeon(a,b,j)])
      }
    }
    if(m.id==='tolstoy'||m.id==='snow'||m.id==='park'){
      let x=320+C(u*.56)*133,y=286+S(u*.85)*9;
      row.push([y,()=>puppy(x,y)]);personAt(x+21,y-2,1,-1,R(S(u*12)),'walk')
    }
  }
  if(m.id==='rink'){
    for(let j=1;j<=3;j++){let q=j*2.09-u*.46;personAt(311+117*C(q),204+53*S(q),j*2-1,S(q)>0?1:-1,R(C(q*6)),'ice')}
  }
  if(m.id==='cafe'||m.id==='dinner'){
    if(m.id==='cafe')personAt(133,125,2,1,0,'waiter');
    personAt(359,228,3,-1,0,'guest');
    personAt(491,140,4,-1,0,'guest')
  }
  if(m.id==='party')for(let [x,y,j] of [[363,187,1],[447,236,4],[174,256,2]])personAt(x,y,j,-1,0,'guest')
}
let lastTune=-100;
function buskerTune(){
  if(streetBeat-lastTune<3.6)return;
  lastTune=streetBeat;
  [392,494,587,740,659,587,494,440,523,659,784,659,523,494,392].forEach((n,j)=>{
    delay(j*.22,()=>{if(map?.id==='gagarin'&&!save.mute){tone(n,.68,.031,n*.997);tone(n*2,.19,.005,n*2);if(j%3===0)tone(n/2,.79,.023)}})
  })
}
let air=null,lastAmbience='',localDue=0,streetBeat=0;
function localSounds(dt,active){
  let id=active?map.id:'',preset={
    desna:[500,.115],tolstoy:[2450,.026],square:[285,.05],steps:[870,.038],gagarin:[485,.038],
    snow:[410,.047],rink:[1750,.025],cafe:[340,.052],dinner:[345,.035],cabin:[350,.04],party:[316,.05],
    spring:[610,.03],summer:[670,.026],park:[1000,.034],entry:[430,.026]
  }[id];
  if(id!==lastAmbience){
    if(air){air.gain.cancelScheduledValues(ac.currentTime);air.gain.setTargetAtTime(0,ac.currentTime,.065);air.src.stop(ac.currentTime+.4);air=null}
    lastAmbience=id;localDue=2+Math.random()*2;
    if(preset){
      air=noiseNode(preset[0],'lowpass');air.src.loop=true;air.gain.value=0;
      air.gain.linearRampToValueAtTime(preset[1]*.65,ac.currentTime+.9);air.src.start()
    }
  }
  if(!active)return;
  streetBeat+=dt;
  if(air&&id==='desna')air.gain.setTargetAtTime(.067+.022*S(streetBeat*1.8),ac.currentTime,.12);
  if((localDue-=dt)>0)return;
  localDue=5+Math.random()*6;
  if(id==='desna')noise(720,1.3,.049,'lowpass');
  if(['tolstoy','park','steps','summer','spring'].includes(id))noise(960,1.2,.04);
  if(id==='gagarin'&&Math.hypot(P.x-342,P.y-163)<128&&streetBeat-lastTune>21)buskerTune();
  if(['shop','entry','square'].includes(id))noise(265,1.85,.075,'lowpass');
  if(['party','dinner','cafe'].includes(id)){
    noise(520,.46,.045);
    if(Math.random()>.5)tone(876,.36,.011);
    if(id==='cafe')noise(2150,.74,.026)
  }
  if(id==='rink')noise(1650,.66,.03);
  if(['one','snow','cabin'].includes(id)){noise(850,.48,.045);delay(.29,()=>noise(1350,.23,.023))}
}
