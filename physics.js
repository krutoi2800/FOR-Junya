// Скорости в пикселях в секунду. Интегрируем затухание точно между кадрами.
let shotStart=-10,poseStart=0,strideSpeed=0, ripples=[], pedestrians=[], crowdFrame=[], crowdIndex=0;
function resetMotion(){
  strideSpeed=0;walked=lastStep=0;ripples=[];pedestrians=[];vx=vy=0
}
function onIce(p){return map.id==='rink'&&((p.x-313)/209)**2+((p.y-205)/111)**2<1}
function coast(dx,dy,dt,speed){
  const ice=onIce(P),snowy=map.season==='winter'||map.season==='night';
  let len=Math.max(1,Math.hypot(dx,dy)),moving=dx||dy;
  const max=ice?120:speed, drag=ice?(moving?3.7:1.85):snowy?(moving?12:14):(moving?18:22);
  let tx=dx/len*max,ty=dy/len*max,k=1-Math.exp(-dt*drag);
  let sx=dt*tx+(vx-tx)*k/drag,sy=dt*ty+(vy-ty)*k/drag;
  vx+=(tx-vx)*k;vy+=(ty-vy)*k;
  if(!moving&&Math.hypot(vx,vy)<.8)vx=vy=0;
  let n=Math.max(1,Math.ceil(Math.hypot(sx,sy)/1.2));
  for(let i=0;i<n;i++){
    if(free(map,P.x+sx/n,P.y))P.x+=sx/n;else{sx=vx=0}
    if(free(map,P.x,P.y+sy/n))P.y+=sy/n;else{sy=vy=0}
  }
}
function canReach(a,b){
  // Точная проверка отрезка, чтобы между точками не срезать углы мебели.
  const dx=b.x-a.x,dy=b.y-a.y;
  for(const o of map.objs){
    if(!o.w)continue;
    const l=o.x-o.w-6,r=o.x+o.w+6,u=o.y-o.h-3,d=o.y+5;
    if(Math.max(a.x,b.x)<=l||Math.min(a.x,b.x)>=r||Math.max(a.y,b.y)<=u||Math.min(a.y,b.y)>=d)continue;
    if(!dx||!dy)return false;
    const x0=(l-a.x)/dx,x1=(r-a.x)/dx,y0=(u-a.y)/dy,y1=(d-a.y)/dy;
    if(Math.max(0,Math.min(x0,x1),Math.min(y0,y1))<Math.min(1,Math.max(x0,x1),Math.max(y0,y1))+1e-8)return false
  }
  return true
}
function advanceRoute(dt,speed){
  vx=vy=0;
  const ice=onIce(P),left=dist(P,route.at(-1)),desired=Math.min(ice?116:speed,Math.max(28,Math.sqrt(left*(ice?420:940))));
  strideSpeed+=(desired-strideSpeed)*(1-Math.exp(-dt*(ice?5:18)));
  let remaining=strideSpeed*dt;
  while(route.length&&remaining>0){
    // Прямые участки сокращаем лишь там, где свободна вся линия движения.
    for(let i=Math.min(9,route.length-1);i>0;i--)if(canReach(P,route[i])){route.splice(0,i);break}
    let a=route[0],len=dist(P,a);
    if(!follow(P,a,remaining)){route=[];auto=null;break}
    remaining-=len;
    if(dist(P,a)<.01){P.x=a.x;P.y=a.y;route.shift()}
  }
  if(auto&&dist(P,auto)<auto.range-(route.length?3:0)){let o=auto;route=[];auto=null;act(o);return true}
  if(!route.length)auto=null;
  return false
}
function stepMark(){
  if(save.reduce||map.inside)return;
  let wet=map.id==='shop'||map.id==='square'||map.id==='gagarin'||map.id==='desna';
  let type=onIce(P)?'ice':wet?'water':map.season==='winter'||map.season==='night'?'snow':map.season==='autumn'?'leaves':'';
  if(!type)return;
  ripples.push({type,x:P.x+(walked%22<11?-3:3),y:P.y,t0:t,dir:P.dir});
  if(ripples.length>15)ripples.shift()
}
function stepEffects(){
  if(save.reduce)return;
  for(let q of ripples){
    let u=(t-q.t0)/.56;if(u>1||u<0)continue;
    g.save();g.globalAlpha=(1-u)*.77;
    let x=q.x,y=q.y;
    if(q.type==='water'){
      for(let j=0;j<20;j++)r(x+C(j*.314)*(3+12*u),y+S(j*.314)*(1+4*u),2,1,'#c4e7ff')
    }
    for(let j=0;j<(q.type==='leaves'?2:5);j++){
      let i=rnd(j+x),dx=(i-.5)*26*u,dy=(rnd(j+y)-.5)*8*u-4*u*(1-u)*(3+6*i);
      if(q.type==='leaves')r(x+dx,y+dy,3,2,i>.5?'#ffc65a':'#d66831');
      else r(x+dx,y+dy,1+i,1,'#e0f6ff')
    }
    g.restore()
  }
}
function followPartner(dt,moved,ice){
  let holding=flags.hand&&ice;
  if(holding||moved<.06&&dist(P,B)<34)trail=[];
  if(moved<.06)trail=[];
  if(trail.length>80)trail.splice(0,trail.length-80);
  while(trail.length>1&&(dist(B,trail[0])<3||dist(P,trail[1])>=22&&canReach(B,trail[1])))trail.shift();
  let to=holding?entryNear(P.x,P.y,20):trail.length&&dist(P,trail[0])>19?trail[0]:null;
  if(!to){
    if(moved>=.06&&dist(P,B)>18&&dist(P,B)<32){B.step=0;return}
    let side=B.x<P.x?-23:23;
    to=entryNear(P.x,P.y,side)
  }
  if(!canReach(B,to)){
    let detour=path(map,B,to,3);
    if(!detour.length){B.step=0;return}
    to=detour[Math.min(1,detour.length-1)];
    if(!canReach(B,to))to=detour[0]
  }
  const gap=dist(B,to);
  if(gap>.4)follow(B,to,Math.min(dt*(holding?158:dist(P,B)>45?155:105),gap));
  else B.step=0;
  if(holding){B.step=P.step;B.dir=P.dir}
  else if(!moved&&dist(B,P)<33)face(B,P.x-B.x,P.y-B.y)
}
function beginCrowd(){
  crowdFrame=ch===1?[P]:[P,B];crowdIndex=0
}
function walker(m,row,x,y,index,d,step,variant){
  let i=crowdIndex++,prior=pedestrians[i],a=prior||{x,y,time:t};
  const amplitude=variant==='rain'?31:23;
  let best=Infinity,goalY=y;
  for(let j=0;j<=16;j++){
    let test=y+Math.ceil(j/2)*(j%2?6:-6);
    if(!free(m,x,test))continue;
    let score=Math.abs(y-test)+Math.abs(a.y-test)*.48;
    for(let other of crowdFrame){
      let dx=Math.abs(x-other.x),dy=Math.abs(test-other.y);
      if(dx<amplitude+9&&dy<23)score+=(amplitude+9-dx)*(23-dy)*.21
    }
    if(score<best){best=score;goalY=test}
    if(!score)break
  }
  if(!prior||Math.hypot(a.x-x,a.y-y)>90){a.x=x;a.y=goalY}
  let dt=clamp(t-a.time,0,.07);
  a.time=t;a.x=x;a.y+=clamp(goalY-a.y,-dt*52,dt*52);
  pedestrians[i]=a;crowdFrame.push(a);
  let v=R(a.y);
  row.push([v,()=>{
    let near=Math.min(dist(a,P),dist(a,B));
    g.save();
    if(near<42&&(v>P.y||v>B.y))g.globalAlpha*=clamp(.24+(near-16)/34,.24,1);
    neighbor(x,v,index,d,step,variant);g.restore()
  }])
}
