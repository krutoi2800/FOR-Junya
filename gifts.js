function leatherBag(){at(-32,-26,()=>shoulderBag(false),.4)}
function wornBag(step,back){
  const shade=save.ivory?'#b99477':'#100f19',base=save.ivory?'#fff4dd':'#2a2632';
  line(-7,-17,6,-9,ink,2);line(-7,-17,6,-9,'#b67a46');
  for(let i=0;i<7;i++)r(-7+i*2,-17+Math.round(i*1.25),1,1,'#ffdb85');
  at(save.reduce?0:step,0,()=>{
    box(2,-13,13,10,base,shade);r(3,-7,11,1,shade);r(4,-11,9,1,save.ivory?'white':'#57515d');
    if(!back){r(7,-6,1,2,gold);r(9,-6,2,2,gold)}
    r(12,-14,2,2,gold)
  })
}
function bagChoice(done,reverse=false){
  let p=card('Подарок для Жуни');
  p.append(giftPicture('bag',save.ivory,reverse));
  paragraph(p,save.ivory?'Сумка Calvin Klein · молочная':'Сумка Calvin Klein · чёрная');
  actions(p,[['Примерить',()=>{save.wearBag=true;save.look='gift';write();done()}],[save.ivory?'Чёрный цвет':'Молочный цвет',()=>{save.ivory=!save.ivory;write();bagChoice(done,reverse)}],[reverse?'Спереди':'Повернуть',()=>{tone(1320,.21,.012);tone(1760,.17,.007);bagChoice(done,!reverse)}]]);
}
