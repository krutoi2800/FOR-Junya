// Пряди рисуются в трёх ракурсах, каждая с собственной тенью и бликом.
const curlCache=new Map();
function curls(side=false,back=false,large=false){
  const key=large?'close':back?'back':side?'side':'front';
  if(!curlCache.has(key))curlCache.set(key,pic(42,28,1,()=>at(20,large?10:12,()=>{
    const locks=large?
      [[-14,4,4],[-11,-1,5],[-5,-4,5],[2,-5,5],[9,-3,5],[14,2,4],[12,3,4],[-9,2,4],[-3,4,4],[4,2,5],[1,6,3],[8,5,3],[-15,8,3]]:
      [[-9,1,3],[-7,-3,3],[-3,-4,3],[2,-5,3],[6,-3,3],[9,0,3],[-8,4,2],[-5,1,3],[0,2,3],[5,0,3],[3,3,2],[8,3,2]];
    if(side&&!large)locks.push([-5,5,3],[-8,7,2],[-2,4,2]);
    if(back&&!large)locks.push([-7,6,3],[-3,6,3],[2,5,3],[6,6,3],[0,9,2]);
    for(let [x,y,a] of locks)oval(x,y,a,a,ink);
    for(let [i,[x,y,a]] of locks.entries()){
      const dir=i%3===0?-1:1;
      const light=y>4?'#a16a42':i%3===2?'#e1ac68':'#cb9057';
      const mid=y>4?'#744230':i%2?'#9c6039':'#ac7042';
      oval(x,y,a-1,a-1,'#583239');
      oval(x,y-1,a-1,a-2,mid);
      r(x-a+2,y-a+1,2*a-3,1,light);
      r(x-dir*(a-1),y-a+2,1,a-1,light);
      if(a>2){
        r(x+dir*(a-2),y-1,1,a-1,mid);
        r(x-1,y+a-2,a-1,1,mid);
        r(x,y,1,1,'#593039');
      }
      if(a>=4){
        r(x-1,y-1,3,2,'#633c31');r(x+dir,y+1,1,1,light);
        r(x-dir*(a-2),y-1,1,2,light);r(x-2,y-a+1,2,1,'#edc589')
      }
    }
  })));
  g.drawImage(curlCache.get(key),-20,large?-10:-42)
}
