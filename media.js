let ac,bus,foley,fin=null,music=null,finalGain=null,clip=null;
function unlock(){
try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();bus=ac.createGain();bus.connect(ac.destination);foley=ac.createGain();foley.connect(bus)}
if(ac.state==='suspended')ac.resume().catch(()=>{});volume()}catch{}}
function volume(){if(foley)foley.gain.setTargetAtTime(save.effects,ac.currentTime,.015);if(solitude){solitude.audio.muted=save.mute;solitude.audio.volume=save.volume}if(bus)bus.gain.value=save.mute?0:save.volume;if(music){music.muted=save.mute;if(!finalGain)music.volume=save.volume}if(clip){clip.volume=save.volume;clip.muted=save.mute||!clip.sound}}
function tone(freq=520,d=.25,v=.043,end=freq){
if(!foley||save.mute||fin||solitude)return;let a=ac.createOscillator(),b=ac.createGain(),u=ac.currentTime;
a.connect(b);b.connect(foley);a.frequency.value=freq;a.frequency.exponentialRampToValueAtTime(end,u+d);b.gain.setValueAtTime(.00001,u);b.gain.linearRampToValueAtTime(v,u+Math.min(.022,d*.2));b.gain.exponentialRampToValueAtTime(.0001,u+d);a.start();a.stop(u+d)}
function chime(){tone(494,.43,.037);delay(.14,()=>tone(740,.55,.027))}
function dropClip(){if(clip){clip.pause();clip.removeAttribute('src');clip.load();clip=null}}
function frame(id,montage=false){
let v=typeof id==='string',url=mediaFolder+id,el=document.createElement(v?'video':'img');el.title=photos[id];
if(!v){el.alt=photos[id];el.src=url+'.jpg';return el}
clip=el;el.muted=true;el.playsInline=true;el.setAttribute('playsinline','');el.poster=url+'.jpg';el.controls=!montage;el.volume=save.volume;
el.onerror=()=>{if(el!==clip)return;let p=new Image();p.src=url+'.jpg';el.replaceWith(p);if(!montage)toast('Видео недоступно. Можно продолжить.')};
el.src=url+'.mp4';el.play().catch(()=>{if(!montage&&clip===el)toast('Коснись видео для воспроизведения')});return el}
function album(ids,done,i=0,title='Наш альбом'){
if(!ids.length)return page('Наш альбом','Первые снимки появятся здесь по ходу истории.',[['Назад',done]]);
let id=ids[i],panel=card(title),f=div('frame');panel.append(f);
if(['tee','sweater','bag','shoes'].includes(id))f.append(giftPicture(id));else if(gifts[id])f.append(pic(62,50,4,()=>item(id)));else f.append(frame(id));
paragraph(panel,gifts[id]||photos[id]);
let opts=[];if(ids.length>1)opts.push(['‹',()=>album(ids,done,(i+ids.length-1)%ids.length,title)],[i+1+' / '+ids.length+'  ›',()=>album(ids,done,(i+1)%ids.length,title)]);
if(clip)opts.push(['Звук ролика',function(){if(!clip)return;clip.sound=!clip.sound;if(clip.sound&&save.mute){save.mute=false;write()}volume();panel.querySelector('[data-audio]').textContent=clip.sound?'Выключить звук':'Звук ролика';clip.play().catch(()=>toast('Нажми воспроизведение на видео'))}]);
let row=actions(panel,opts);if(clip)row.lastChild.dataset.audio="yes";actions(panel,[['Дальше',done],['На карту',()=>calendar(()=>album(ids,done,i,title))]]);back=done}
function prepareSong(){if(music)return;music=new Audio(songPath);music.preload='auto';
if(ac&&location.protocol!=='file:')try{let src=ac.createMediaElementSource(music);finalGain=ac.createGain();src.connect(finalGain);finalGain.connect(bus)}catch{finalGain=null}
volume()}
const cuts=[[30,3183],[34,4905],[38,4906],[42,'sunset'],[50,null],[53,5603],[57,5743],[61,'courtyard'],[69,5866],[73,8418],[77,null],[79,'home']];
function startFinal(){
unlock();prepareSong();clearUI();resetKeys();$('hud').hidden=true;$('cinema').hidden=false;
fin={sec:0,paused:false,fallback:save.mute,cut:-1,duration:136.05,stall:0};
resize();$('words').textContent='';music.pause();music.currentTime=0;if(finalGain)finalGain.gain.value=1;volume();
if(!save.mute)playSong()}
function playSong(){
let f=fin;if(!f)return;
music.play().catch(e=>{if(f!==fin||f.paused)return;
if(e.name==='NotAllowedError'){pauseFinal('Нажми «Продолжить» для запуска песни',true)}
else{f.fallback=true;toast('Песня недоступна. Финал продолжится без звука.')}})}
function pauseFinal(label='Пауза',blocked=false){
if(!fin)return;fin.paused=true;music.pause();clip?.pause();
function resume(){unlock();clearUI(true);fin.paused=false;fin.stall=0;if(!fin.fallback)playSong();if(clip)clip.play().catch(()=>{})}
let options=[['Продолжить',resume], [blocked?'Без музыки':save.mute?'Включить звук':'Выключить звук',()=>{
if(blocked){fin.fallback=true}else{save.mute=!save.mute;write();volume();if(!save.mute&&fin.fallback&&!music.error){fin.fallback=false;music.currentTime=fin.sec}}resume()}],
['Пропустить финал',()=>{let p=card('Перейти к письму?',true);actions(p,[['Остаться',resume],['Да, к письму',finishFinal]]);back=resume}]];
let p=card(label,true);actions(p,options);back=resume}
function finishFinal(){
music.pause();dropClip();$('cinema').hidden=true;$('screen').replaceChildren();fin=null;
collect(save.stars,11);collect(save.stars,12);save.epilogue=true;
if(!replay&&save.ch!==13){save.ch=12;save.s=0;save.pos=null;save.flags={}}
write();showLetter()}
function showLetter(){let p=card('Для Жуни');let l=paragraph(p,letter);l.className='paper';actions(p,[['Заглянуть в наше будущее',()=>{replay=false;enter(13,save.ch===13?save.s:0,save.ch===13?save.pos:null)}],['Повторить финал',startFinal],['Календарь',()=>calendar(showLetter)]])}
function fireworks(w,h,u){if(save.reduce)return;for(let i=0;i<5;i++){let q=(u*.65+i*.37)%1,x=w*(.1+.2*i),y=h*(.12+rnd(i)*.27);for(let j=0;j<21;j++){let a=j*.3,d=q*45;r(x+C(a)*d,y+S(a)*d+q*q*13,2,2,[pink,gold,cream,'#adf5ed'][i%4])}}}
function memoryShot(k){
let x=W/2,y=H*.65;sky(W,H*.66);r(0,y,W,H,'#cc966d');
if(k===0)facade(x,y,true);if(k===1)for(let i=0;i<23;i++)star(rnd(i)*W,rnd(i+7)*y,1.5);
if(k===2)bouquet(x,y-48,2.4);if(k===3){r(0,y,W,H,snow);pine(x+59,y,1.3);flakes(W,H)}
if(k===4){r(0,0,W,y,'#f89d7b');oval(x,y-27,24,24,cream);for(let i=0;i<W;i+=18)r(i,y-rnd(i)*39,18,40,'#764c67')}
at(x,y+24,()=>{person(-10,0,true,1,0,k===4?'summer':'winter',k===3?'fall':'');person(10,0,false,3,0,k===4?'summer':'winter',k===3?'fall':'')},1.4)}
function finalFrame(dt){
let f=fin;if(!f||f.paused)return;
if(Number.isFinite(music.duration))f.duration=music.duration;
if(f.fallback)f.sec+=dt;else{
if(f.sec===music.currentTime)f.stall+=dt;else f.stall=0;
f.sec=music.currentTime;
if(f.stall>4){music.pause();f.fallback=true;toast('Продолжаем без музыки')}}
let u=f.sec;if(u>=f.duration-.05||(!f.fallback&&music.ended))return finishFinal();
let fade=clamp((132.1-u)/3,0,1);if(finalGain)finalGain.gain.value=fade;else{music.volume=fade*save.volume;if(fade===0)music.muted=true}
let label='',cut=cuts.findLastIndex(c=>u>=c[0]);if(u>=87)cut=-1;
if(cut!==f.cut){dropClip();$('screen').replaceChildren();f.cut=cut;let id=cuts[cut]?.[1];if(id)$('screen').append(frame(id,true))}
if(u<8){vista(W,H,'porch');label='31 декабря  •  23:59'}
else if(u<14)memoryShot(Math.floor((u-8)/1.2));
else if(u<30){
vista(W,H,u>=24?'hug':'porch');
if(u<24)label='23:59\n'+Math.ceil(24-u);else{
label='00:00\nС Новым 2027 годом, Жуня!';fireworks(W,H,u-24);
for(let j=0;j<26;j++){let a=j*.242,k=clamp((u-24)/2,0,1),x=16*S(a)**3,y=13*C(a)-5*C(2*a)-2*C(3*a)-C(4*a);star(W/2+x*3+(1-k)*C(a)*W/2,H*.54-y*2.7+(1-k)*S(a)*H/2)}}}
else if(u<87){if(cuts[cut]?.[1]){sky(W,H);flakes(W,H);let a=cuts[cut][0],b=cuts[cut+1]?.[0]||87;$('screen').style.opacity=save.reduce?1:clamp(Math.min(u-a,b-u)*3,0,1);
if(clip&&clip.readyState>=2&&Math.abs(clip.currentTime-(u-a))>.44)clip.currentTime=u-a}
else memoryShot(u<60?4:1)}
else if(u<103){sky(W,H*1.6);flakes(W,H);label=u<95?'Пусть в этом году сбудутся твои мечты.\nДаже те, о которых ты мне ещё не рассказывала.':'Я в тебя верю, Жунь.\nУ тебя всё получится.'}
else if(u<115){vista(W,H,'dream');label='Однажды мы пойдём домой вместе.\nВ один дом.';r(0,0,W,H,'rgba(226,240,255,'+clamp(1-(u-103)*.6,0,1)+')')}
else{sky(W,H*2);flakes(W,H);label='Я тебя люблю.\nТвой Сеня';r(0,0,W,H,'rgba(8,9,25,'+clamp((u-115)/24,0,.8)+')')}
$('words').style.top=u>=115||u>=87&&u<103?'32%':'7%';$('words').textContent=label}
$('stop').onclick=()=>pauseFinal();

