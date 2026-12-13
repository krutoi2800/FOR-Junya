const key='stars-2027-v1';
function initial(){return {version:1,ch:0,s:0,pos:null,stars:[],notes:[],album:[],dog:'Снежка',ivory:false,wearBag:false,whiteShoes:false,look:'auto',epilogue:false,effects:.5,volume:.65,mute:false,fast:false,reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,free:false,flags:{}}}
let save=initial(),exists=false,noStore=false;
try{let data=JSON.parse(localStorage.getItem(key));if(data?.version===1&&story[data.ch]){save={...save,...data};exists=data.started!==false}
localStorage.setItem(key+'test','1');localStorage.removeItem(key+'test')}catch{noStore=true}
function write(){if(noStore)return;try{localStorage.setItem(key,JSON.stringify({...save,started:exists}))}catch{noStore=true;toast('Память браузера недоступна. Прогресс сохранится только до закрытия страницы.',6500)}}
function collect(list,id){if(!list.includes(id))list.push(id);write()}
