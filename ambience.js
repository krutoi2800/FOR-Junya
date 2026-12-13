// Вечер у магазина
function wetPavement(){
  for(let i=0;i<190;i++){
    let x=rnd(i)*620,y=166+rnd(2*i+1)*45;
    r(x,y,2+rnd(i*3)*12,1,i%3?'#a698bc42':'#33365756')
  }
  for(let [x,y,a] of [[121,210,25],[219,187,27],[295,253,17],[459,198,33],[397,282,30],[153,274,19],[507,174,19]]){
    oval(x,y,a,4,'#36375a');oval(x,y-1,a-1,3,'#8283ab');
    r(x-a-2,y,a*2+5,1,'#545879');r(x-a+3,y+1,a-7,1,'#a8a6c4')
  }
  for(let [x,y,w,h] of [[100,245,17,48],[391,289,17,45],[528,153,16,50],[427,119,38,61],[523,119,38,61],[475,131,22,49]]){
    for(let i=0;i<h;i++){
      let k=1-i/h,v=(w*.45+3)*k+rnd(i)*4;
      if(i%5!==2)r(x-v+rnd(i*3)*7,y+i,v*1.7,1,i%3?'#ed936343':'#ffce845c');
      if(i%4===0)r(x+S(i)*4-v*.5,y+i,v,1,x===475?'#e0435c':'#ffcf76a6')
    }
  }
}
function lampLight(x,y){
  oval(x,y-51,32,31,'#ffb15b0c');
  oval(x,y-51,23,22,'#ffbc5f17');
  oval(x,y-51,14,14,'#ffd16422');
  oval(x,y-1,23,7,'#ffc6612e');
  for(let j=0;j<39;j++){
    let w=R(5+j*.35);r(x-w,y-42+j,2*w,1,'#ffc66313')
  }
}
function rainScene(){
  if(save.reduce)return;
  for(let j=0;j<W*H/1000;j++){
    let u=t*(62+rnd(j)*57)+rnd(74+j)*H, y=u%H;
    let x=(rnd(j+23)*W+W-u*.15%W)%W;
    r(x,y,1,3,j%3?'#b8cff458':'#e3efff87');r(x-1,y+3,1,2,'#b8cff441')
  }
  for(let j=0;j<W*.095;j++){
    let q=(t*.9+rnd(j))%1,x=rnd(22+j)*W,y=rnd(j*19+5)*H;
    if(q>.43||y-viewXY[1]<137)continue;
    let w=R(q*10);
    if(q<.15)r(x,y-2,1,2,'#d7e5ff9f');
    r(x-w,y,w*2+1,1,'#def4ff5f');r(x-w+1,y+1,w*2,1,'#3b466b66')
  }
}
// Прохожие, гости кафе и фигуристы
const townColors=[
  ['#cf6544','#813748','#edaa46','#513244','#efb391'],
  ['#458790','#254358','#f59188','#a4643f','#ffd3ac'],
  ['#9664a3','#543965','#8ed8ca','#d99744','#f2b78a'],
  ['#df9f45','#915742','#cd4558','#392c46','#b97756'],
  ['#6087be','#344168','#f7dec5','#c1ad9c','#ffca9d'],
  ['#d95572','#77334d','#b2d8ec','#553332','#bf826b'],
  ['#745787','#50375d','#edddc9','#27253b','#dda673'],
  ['#3a756c','#2c494b','#7ab7b4','#b64d39','#ffccb2'],
  ['#cb8769','#7e4453','#ffdb71','#d4c195','#efbd92'],
  ['#88ac62','#465d45','#ffe4a3','#88553b','#cc8466'],
  ['#63799b','#2d4357','#779eca','#2d1f2c','#ffbe95'],
  ['#984961','#642f48','#efd9cb','#9a5936','#e8a770']
];
function neighbor(x,y,i,dir,step,variant){
  at(x,y,()=>{
    if(dir<0)g.scale(-1,1);
    let [coat,shade,trim,hair,skin]=townColors[i%townColors.length];
    let sitting=variant==='guest',wet=variant==='rain',ice=variant==='ice',server=variant==='waiter';
    shadow(0,0,9);
    for(let d of [-1,1]){
      let h=d*3+step*d*3,k=Math.min(0,d*step)*2;
      box(h-2,k-10,5,10,shade);r(h-2,k-3,7,3,ink);
      if(ice)r(h-2,k,8,1,cream)
    }
    g.translate(0,sitting?3:step?-1:0);
    box(-7,-19,15,13,shade);r(-6,-18,13,9,server?cream:coat);
    if(server)r(-3,-13,9,7,'#4e5864');
    if(i%2===1)r(-6,-9,12,2,trim);
    box(-5,-17,6,9,coat);
    r(-4,-10,4,3,skin);
    if(ice||server){line(4,-16,11,-15,shade,4);r(11,-15,3,3,skin)}
    if(server){r(7,-16,14,2,ink);box(11,-22,7,6,cream)}
    cityPerson(i,coat,hair,skin,shade,variant,trim);
    r(-7,-19,14,3,trim);r(-6,-17,3,5,trim);
    if(wet){
      r(9,-37,1,26,ink);r(8,-13,3,3,skin);r(1,-47,2,6,ink);
      for(let j=-19;j<=19;j++){
        let h=R(11*Math.sqrt(1-(j/19)**2));
        let tail=R(1.7*C(j*.58));
        r(j+2,-34-h,1,h+tail+2,ink);
        if(h>1)r(j+2,-33-h,1,h+tail-1,j< -9?shade:j>8?trim:coat)
      }
      r(-5,-43,6,1,'#ffe9c9b0')
    }
  },i===4?.89:.96)
}
function neighbors(m,row){
  const walk=(left,right,y,index,speed,variant)=>{
    let span=right-left,u=((save.reduce?0:t)*speed+index*81+18)%(span*2);
    let x=left+(u<span?u:span*2-u);
    let stride=save.reduce?0:R(S(t*speed*.5));
    walker(m,row,x,y,index,u<span?1:-1,stride,variant)
  };
  if(m.id==='shop'){
    walk(45,269,199,0,15,'rain');walk(147,495,271,1,20,'rain');
    walk(309,503,141,2,14,'rain');walk(321,568,214,3,19,'rain')
  }
  if(['park','spring','summer','snow','entry'].includes(m.id)){
    let winter=m.id==='snow';
    walk(62,280,203,4,17,'walk');walk(289,545,257,winter?2:0,14,'walk');
    walk(145,504,288,5,17,'walk');
    if(m.id!=='entry')walk(342,500,151,1,13,'walk')
  }
  if(m.id==='rink')for(let j of [0,2,4,5]){
    let a=(save.reduce?0:t*.39)+j*1.04,x=311+191*C(a),y=204+98*S(a);
    let turn=clamp(1-Math.hypot(P.x-x,P.y-y)/58,0,1);
    x-=turn*55*C(a);y-=turn*38*S(a)
    row.push([y,()=>neighbor(x,y,j,-S(a),save.reduce?0:R(S(a*6)),'ice')])
  }
  if(m.id==='cafe'||m.id==='dinner'){
    for(let [x,y,i,d] of [[121,210,1,1],[224,210,5,-1],[264,230,4,1]]){
      if(Math.hypot(P.x-x,P.y-y)>20)row.push([y,()=>neighbor(x,y,i,d,0,'guest')])
    }
    walk(211,475,174,0,14,'waiter')
  }
}

// Один шумовой буфер. Фильтры и огибающие дают дождь, шорох листьев, снег и скольжение.
let texture=null,shower=null,ambientDue=0;
function noiseNode(frequency,type='bandpass'){
  if(!texture){
    texture=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);
    let samples=texture.getChannelData(0);
    for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
  }
  let src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain();
  src.buffer=texture;filter.type=type;filter.frequency.value=frequency;
  filter.Q.value=.58;
  src.connect(filter);filter.connect(gain);gain.connect(foley);
  return {src,filter,gain:gain.gain}
}
function noise(frequency,duration,amp,type='bandpass'){
  if(!bus||save.mute||fin||solitude)return;
  let {src,gain}=noiseNode(frequency,type),at=ac.currentTime;
  gain.setValueAtTime(.0001,at);gain.linearRampToValueAtTime(amp,at+.013);
  gain.exponentialRampToValueAtTime(.0001,at+duration);
  src.start(at,Math.random());src.stop(at+duration+.01);
}
function soundscape(dt){
  if(!bus)return;
  let active=!filmRoll&&!save.mute&&!fin&&!solitude&&mode==='game'&&map&&(layer.hidden||typing);
  localSounds(dt,active);
  let rain=active&&map.id==='shop';
  if(rain&&!shower){
    shower=noiseNode(2400,'lowpass');
    shower.src.loop=true;shower.gain.value=0;
    shower.gain.linearRampToValueAtTime(.048,ac.currentTime+.85);
    shower.src.start()
  }else if(!rain&&shower){
    shower.gain.cancelScheduledValues(ac.currentTime);
    shower.gain.setTargetAtTime(0,ac.currentTime,.045);
    shower.src.stop(ac.currentTime+.3);shower=null
  }
  if(!active||!rain)return;
  ambientDue-=dt;
  if(ambientDue<=0){
    ambientDue=.8+Math.random()*1.8;
    noise(1050+Math.random()*900,.14,.026)
  }
}
let footDue=0;
function footfall(m){
  if(t<footDue)return;
  footDue=t+(m.id==='rink'?.48:.245);
  let u=.8+Math.random()*.32;
  if(m.id==='rink')return noise(1820*u,.55,.033);
  if(m.id==='shop'){noise(1020*u,.16,.052);noise(360,.12,.07);return}
  if(m.season==='winter'||m.season==='night')return noise(1190*u,.26,.064);
  if(m.season==='autumn')return noise(1580*u,.2,.043);
  noise(m.inside?360*u:1280*u,.14,.058);
}
function sceneSound(k){
  if(['leaves','flowers','shake'].includes(k))noise(1580,.42,.072);
  if(['fall','angels'].includes(k)){noise(1150,.69,.122);noise(255,.32,.16)}
  if(['coffee','cups'].includes(k)){tone(845,.32,.026);tone(1688,.17,.008);noise(860,.14,.038)}
  if(['lights','crown'].includes(k)){tone(523,.5,.027);delay(.2,()=>tone(784,.5,.019))}
  if(k==='door'){noise(580,.19,.075);tone(697,.56,.018)}
  if(k==='dark'||k==='remote')noise(780,.095,.086);
  if(k==='friends')noise(1680,.15,.062);
  if(k==='pet'){noise(500,.12,.049);delay(.2,()=>noise(640,.16,.043))}
}
