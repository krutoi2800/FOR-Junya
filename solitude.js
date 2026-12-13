// Летнее воспоминание. Песня и рисунок живут до перехода к следующей прогулке.
let solitude=null;
function openBench(message,done){
  clearUI(); checkpoint(); unlock();
  const audio=new Audio(benchSong);
  const state=solitude={audio,done,clock:0,waiting:false,message,caption:-1};
  hud.hidden=true;
  $('toast').hidden=true;
  $('solitude').hidden=false;
  $('benchLine').textContent=message;
  $('benchMute').replaceChildren(icon(save.mute?'off':'on'));
  $('benchPlay').textContent='Пауза';
  $('benchTitle').textContent='одной из · тёмный принц';
  $('benchBar').value=0;
  audio.volume=save.volume;
  audio.muted=save.mute;
  audio.onended=()=>{if(solitude===state)closeBench()};
  audio.onplaying=()=>{if(solitude===state){
    state.waiting=false;
    $('benchPlay').textContent='Пауза';
    $('benchTitle').textContent='одной из · тёмный принц';
  }};
  audio.onerror=()=>{if(solitude===state){
    state.waiting=true;
    $('benchTitle').textContent='Не удалось открыть песню';
    $('benchPlay').textContent='Ещё раз';
  }};
  resize();
  playBench();
}
function playBench(){
  let b=solitude;
  unlock();
  if(b.audio.error)b.audio.load();
  b.audio.play().catch(()=>{
    if(solitude!==b||b.audio.error)return;
    b.waiting=true;
    $('benchPlay').textContent='Слушать';
  });
}
function pauseBench(){
  if(!solitude)return;
  solitude.waiting=true;
  solitude.audio.pause();
  $('benchPlay').textContent='Слушать';
}
function toggleBench(){
  if(solitude.audio.paused)playBench();else pauseBench();
}
function closeBench(){
  if(!solitude)return;
  let {audio,done}=solitude;
  solitude=null;
  audio.onended=audio.onplaying=audio.onerror=null;
  audio.pause();audio.removeAttribute('src');audio.load();
  $('solitude').hidden=true;
  resize();clearUI();done();
}
$('benchNext').onclick=closeBench;
$('benchPlay').onclick=toggleBench;
$('benchMute').onclick=()=>{
  save.mute=!save.mute;
  if(!save.mute&&save.volume===0)save.volume=.6;
  volume();write();
  $('benchMute').replaceChildren(icon(save.mute?'off':'on'));
  if(!save.mute&&solitude.audio.paused)playBench();
};

// Оставляем свободную половину скамейки рядом с Сеней.
function eveningBench(x,y){
  at(x,y,()=>{
    oval(0,0,66,5,'#211934');
    for(let i of [-50,48]){
      box(i-2,-38,6,40,'#46415d',ink,2);
      r(i-4,-1,10,3,ink);
    }
    for(let j=0;j<4;j++){
      let v=-38+j*7;
      box(-55,v,110,7,'#994d46');
      r(-54,v+1,108,1,'#fb9963');r(-54,v+5,108,1,'#573049');
      for(let u of [-48,48])r(u,v+2,2,2,'#472640');
      for(let k=0;k<8;k++)r(-42+k*11,v+3,2+rnd(j*8+k)*6,1,'#b55b46');
    }
    box(-58,-14,116,7,'#643048');r(-57,-13,114,2,'#e78154');
    for(let a of [-1,1]){
      box(a*55-2,-23,5,21,'#514769');box(a*55-5,-25,11,4,'#a76351');
      r(a*55-4,-24,8,1,'#ffb867');
    }
  })
}
function sittingSenya(x,y,u){
  at(x,y,()=>{
    const skin='#f8b58c',shade='#c67d67',hair='#99543a',curl='#633742',edge='#e99952';
    const nod=save.reduce?0:R(S(u*2.7)*.7+Math.max(0,S(u*1.1))*.6);
    shadow(0,0,20);
    for(let a of [-1,1]){
      let h=a*8;
      box(h-6,-20,12,16,'#302d46',ink,2);
      r(h-4,-16,3,9,'#45405c');
      r(h-4,-5,9,3,'#151931');
      box(h-6,-5,14,6,'#282339');r(h-5,-1,12,2,'#b9a2ad');
      r(h-2,-4,4,1,'#e0c3ab')
    }
    g.translate(0,nod);
    oval(0,-29,15,14,ink);oval(0,-28,13,13,'#c6b8bf');
    r(-11,-37,22,15,'#f1dcc7');r(-8,-23,16,5,'#ac98ae');
    for(let a of [-1,1]){
      line(a*9-4,-35,a*13-4,-26,ink,9);line(a*9-3,-34,a*13-3,-26,'#eee0d5',7);
      line(a*13-3,-25,a*5-3,-20,ink,7);line(a*13-2,-25,a*5-2,-20,skin,5);
    }
    r(-12,-22,4,4,ink);r(-12,-21,2,2,'#796087');
    // Телефон, ободок наушников и провод
    line(-15,-44,-17,-27,ink);line(-17,-27,-7,-13,ink);line(-7,-13,0,-15,ink);
    box(-6,-24,12,10,'#343551',ink,2);r(-4,-23,8,1,'#82d6ef');
    r(-3,-21,2,2,'#8587ac');r(-7,-21,3,4,skin);r(4,-21,3,4,skin);
    oval(0,-46,16,15,ink);oval(0,-46,15,14,curl);
    oval(0,-42,13,12,ink);oval(0,-42,12,11,skin);r(-10,-50,20,8,skin);
    r(-2,-34,5,1,'#9b4f51');r(-3,-33,1,1,'#9b4f51');r(3,-33,1,1,'#9b4f51');
    for(let a of [-1,1]){
      line(4*a,-46,9*a,-44,curl,2);
      r(a*6-3,-41,6,2,ink);r(a*9-1,-42,2,2,ink);
      r(a*7-3,-38,6,2,'#e9877c');
      let q=save.reduce?.45:(u*.47+(a===1?.54:0))%1;
      let height=R(Math.min(7,q*12)),w=a*7;
      r(w,-40,2,height,'#84cbe8');
      let drop=-40+height+Math.max(0,q-.62)**2*86;
      oval(w,drop,1,2,'#72c5ed');r(w,drop-1,1,2,'#e7feff');
    }
    at(0,-48,()=>senyaLocks(false,false),.78);
    for(let j=-15;j<=15;j++){
      let v=-51-14*Math.sqrt(1-(j/15)**2);
      r(j,v,2,3,ink);r(j,v,2,1,'#978196')
    }
    for(let a of [-1,1]){
      let x=a*15;
      r(x,-52,2,11,ink);box(x-3,-48,7,12,'#38334b',ink,2);
      r(x-1,-45,2,5,'#6b617b');r(x,-42,1,2,'#8be2f2')
    }
  })
}
function riverScene(dt){
  const b=solitude;
  if(!b.waiting)b.clock=b.audio.currentTime||b.clock;
  const u=b.clock, drift=save.reduce?0:u, x=R(W/2),y=R(H*.69),horizon=y-53;
  if(isFinite(b.audio.duration))$('benchBar').value=b.audio.currentTime/b.audio.duration;
  benchHorizon(b,y);
  let moon=x+R(Math.min(W*.39,96));
  for(let i=0;i<230;i++){
    let v=rnd(i+123)*36,a=rnd(i)*W+2*S(v+drift);
    r(a,horizon+v,rnd(i+86)*8+1,1,Math.abs(a-moon)<11+v*.45?'#ffbf728f':i%4?'#190f2880':'#ffb96499')
  }
  for(let i=0;i<W;i+=18)r(i,horizon+15,2,32,ink);
  r(0,horizon+14,W,3,ink);r(0,horizon+14,W,1,'#c38180');
  r(0,horizon+23,W,1,ink);

  for(let j=0;j<300;j++)r(rnd(j)*W,y-15+rnd(j+13)*(H-y+16),1+rnd(j+7)*9,1,j%2?'#5c4060':'#2a2446');
  for(let a of [-1,1]){
    let dx=x+a*Math.min(113,W*.405);
    at(dx,y-5,()=>lamp(0,0),1.35);duskGlow(dx,y-75,44,47,"#ffaf3e",.36);duskGlow(dx,y-75,13,16,"#ffcc6e",.52);
    for(let j=0;j<24;j++){
      let v=R(rnd(j+31)*26),q=dx+(rnd(j)-.5)*(v+12);
      r(q,y+v-4,2+rnd(j+12)*6,1,'#ee9677aa')
    }
    for(let i=0;i<W/2-72;i+=19){
      let xx=x+a*(84+i);
      oval(xx,y-17,15,9+R(rnd(i)*12),'#25223f');
      for(let j=0;j<14;j++)r(xx-12+rnd(j)*24,y-25-rnd(j+12)*8,3,2,'#463454')
    }
  }
  eveningBench(x,y);sittingSenya(x-21,y+6,u);
  vignette();thoughts(b,x,y);
  for(let i=0;i<42;i++){
    let a=rnd(i)*W+S(drift*.65+i)*5,q=y-65+rnd(i+1)*90+C(drift*.53+i)*6;
    if(Math.abs(x-a)<54)continue;
    if(S(drift+i)>.1)r(a,q,1,2,'#ffe293')
  }
}
