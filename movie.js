

// Эпизод управляется тем же циклом, что и игра. Пауза останавливает все его звуки.
function filmSound(f,hz,to,duration,level,attack,filtered=false){
  if(!foley||save.mute||f.paused||save.effects===0)return;
  let src,gain,pitch,now=ac.currentTime;
  if(filtered){
    let node=noiseNode(hz,'bandpass');src=node.src;gain=node.gain;pitch=node.filter.frequency;src.loop=true
  }else{
    src=ac.createOscillator();pitch=src.frequency;let node=ac.createGain();src.connect(node);node.connect(foley);gain=node.gain
  }
  pitch.setValueAtTime(hz,now);pitch.exponentialRampToValueAtTime(to,now+duration);
  gain.setValueAtTime(.00001,now);gain.linearRampToValueAtTime(level,now+attack);
  gain.exponentialRampToValueAtTime(.00001,now+duration);
  src.start();src.stop(now+duration+.01);
  let link={src,gain};f.voices.add(link);src.onended=()=>f.voices.delete(link)
}
function silenceFilm(f){
  for(let {src,gain} of f.voices){
    let now=ac.currentTime;gain.cancelScheduledValues(now);gain.setTargetAtTime(0,now,.012);src.stop(now+.08)
  }
  f.voices.clear()
}
const scareScore=[
  [.05,'wind'],[1.4,'tap'],[1.82,'tap'],[2.97,'creak'],[4.2,'beat'],[4.95,'beat'],
  [5.56,'door'],[6.55,'tap'],[6.95,'tap'],[7.24,'tap'],[8.44,'creak'],[8.63,'wind'],
  [9.44,'beat'],[10.05,'beat'],[10.55,'beat'],[10.99,'beat'],[11.39,'cut'],
  [12.73,'mask'],[13.8,'cut'],[14.97,'bell'],[15.28,'kiss']
];
function scoreBeat(f,kind){
  const play=(...a)=>filmSound(f,...a);
  if(kind==='cut')silenceFilm(f);
  if(kind==='wind'){play(310,105,6.2,.085,1.3,true);play(67,52,5.2,.036,1.6)}
  if(kind==='tap'){play(149,85,.27,.055,.008);play(580,250,.16,.12,.005,true)}
  if(kind==='door'){play(118,47,.78,.085,.014);play(560,90,.63,.18,.012,true)}
  if(kind==='creak'){play(325,1100,1.77,.061,.48,true);play(175,219,1.28,.018,.55)}
  if(kind==='beat'){play(88,46,.46,.075,.026);play(118,61,.38,.032,.17)}
  if(kind==='mask'){play(580,94,1.05,.17,.08,true);play(110,40,1.1,.084,.085);play(1340,311,.8,.059,.14,true)}
  if(kind==='bell'||kind==='kiss')play(kind==='bell'?392:523,kind==='bell'?392:523,.69,.032,.04)
}
function movie(done){
  unlock();let p=card('');layer.className='nightFilm';
  let screen=pic(320,180,4,()=>{});screen.setAttribute('aria-label','Тёмный коридор. Веди луч фонаря пальцем или мышью.');
  let caption=div('filmLine'),controls=div('filmControls');
  let play=btn('Пауза',toggleFilm,'night'),skip=btn('Пропустить',finishFilm,'night'),audio=btn('',()=>{
    save.mute=!save.mute;volume();write();if(save.mute)silenceFilm(f);
    audio.replaceChildren(icon(save.mute?'off':'on'))
  },'night');
  audio.setAttribute('aria-label','Звук фильма');audio.append(icon(save.mute?'off':'on'));
  controls.append(audio,play,skip);p.append(screen,caption,controls);
  let f=filmRoll={screen,caption,controls,play,skip,hall:pic(320,180,1,passage),u:0,cue:0,paused:false,ended:false,done,voices:new Set()};
  function beam(e){
    if(f.paused||f.ended)return;let b=screen.getBoundingClientRect();
    f.aim={x:(e.clientX-b.left)*320/b.width,y:(e.clientY-b.top)*180/b.height}
  }
  screen.onpointermove=screen.onpointerdown=beam;
  screen.onpointerleave=()=>f.aim=null;
  filmTick(0)
}
function finishFilm(){
  let f=filmRoll;if(!f)return;
  silenceFilm(f);filmRoll=null;clearUI();f.done()
}
function toggleFilm(){
  let f=filmRoll;if(!f)return;
  if(f.ended)return finishFilm();
  f.paused=!f.paused;f.play.textContent=f.paused?'Продолжить':'Пауза';
  if(f.paused)silenceFilm(f);else unlock()
}
function filmTick(dt){
  let f=filmRoll;if(f.paused||f.ended)return;
  t+=dt;let u=f.u+=dt;
  while(f.cue<scareScore.length&&u>=scareScore[f.cue][0])scoreBeat(f,scareScore[f.cue++][1]);
  let prev=g;g=f.screen.getContext('2d');g.save();
  r(0,0,320,180,'#05040a');
  if(u<11.61)duskHall(f,u);
  else if(u>=12.73&&u<13.84){
    let age=u-12.73,amount=clamp(age/.25,0,1);
    let z=save.reduce?1.18:.63+amount*1.77+age*.26;
    if(save.reduce)g.globalAlpha=Math.min(1,age*3);
    hood(160+(save.reduce?0:S(age*34)*3),77,z,age,true);
    if(!save.reduce)for(let j=0;j<52;j++){
      let a=rnd(j)*6.28,k=94+rnd(j+1)*57;
      line(160+k*C(a),80+k*S(a),160+1.6*k*C(a),80+1.6*k*S(a),'#c0798042')
    }
  }else if(u>=14.4)littleVisitor(f,u);
  for(let j=1;j<180;j+=3)r(0,j,320,1,'#08051429');
  if(!save.reduce&&u<13.84)for(let j=0;j<94;j++)r(rnd(j+R(u*11))*320,rnd(j*17.24+u)*180,1,1,'#ecdbdd29');
  g.restore();g=prev;
  let subtitle=u<2.8?'Веди луч фонаря пальцем или мышью.':u<5.55?'Ты тоже видишь, кто там стоит?':u<7.9?'Стучат уже с нашей стороны.':u<10.5?'Сень… не отпускай мою руку.':u<15.2?'': 'А за дверью сидел щенок. С письмом для Жуни!';
  if(subtitle!==f.caption.textContent)f.caption.textContent=subtitle;
  if(u>=17.5){
    f.ended=true;f.controls.replaceChildren(btn('Выдохнуть',finishFilm,'primary'),btn('Ещё раз',()=>{let done=f.done;silenceFilm(f);filmRoll=null;movie(done)},'night'))
  }
}
let filmRoll=null;
