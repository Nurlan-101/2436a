const $=id=>document.getElementById(id);
document.querySelectorAll('.rv').forEach(s=>s.classList.add('in'));
document.querySelectorAll('h1 span').forEach((s,i)=>s.style.animationDelay=`${i*.15}s,${1+i*.2}s`);
function add(cls,parent,n,fn){for(let i=0;i<n;i++){const e=document.createElement('i');e.className=cls;fn(e,i);parent.append(e)}}
add('star',$('top'),50,e=>{e.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*2}s`});
add('leaf',document.body,8,(e,i)=>{e.textContent='🍃';e.style.cssText=`left:${i*13}%;animation-duration:${9+Math.random()*8}s;animation-delay:${-Math.random()*12}s`});
document.querySelectorAll('.cards button').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
function tick(){const n=new Date(),s=Math.floor((new Date(n.getFullYear()+1,0,1)-n)/1000);$('ny').textContent=`${Math.floor(s/86400)} gün ${Math.floor(s/3600)%24} saat ${Math.floor(s/60)%60} dəq ${s%60} san`}
tick();setInterval(tick,1000);
$('go').onclick=()=>{let score=0,time=20;$('score').textContent=0;$('time').textContent=20;$('go').hidden=true;
const t=document.createElement('button');t.setAttribute('aria-label','Tullantı');t.style.cssText='position:absolute;font-size:40px;background:none;border:0';
const move=()=>{t.textContent=['🥤','🛍️','🥫','🍾'][Math.floor(Math.random()*4)];t.style.left=Math.random()*80+'%';t.style.top=Math.random()*75+'%'};
t.onclick=()=>{$('score').textContent=++score;move()};move();$('game').append(t);
const iv=setInterval(()=>{$('time').textContent=--time;if(time%2==0)move();if(!time){clearInterval(iv);t.remove();$('go').textContent='Yenidən';$('go').hidden=false}},1000)};
const Q=[['Atmosferdə ən çox hansı qaz var?',['Azot','Oksigen','Karbon qazı'],0],
['Ozon təbəqəsi bizi nədən qoruyur?',['Səs-küydən','Ultrabənövşəyi şüalardan','Yağışdan'],1],
['Hansı istixana qazıdır?',['Arqon','Azot','Metan'],2],
['Yer günü hansı tarixdə qeyd olunur?',['22 aprel','5 iyun','22 mart'],0],
['Ümumdünya Ətraf Mühit Günü hansı tarixdir?',['22 aprel','5 iyun','16 sentyabr'],1],
['Ümumdünya Su Günü nə vaxtdır?',['5 iyun','22 aprel','22 mart'],2],
['Turşu yağışlarına əsasən hansı qazlar səbəb olur?',['Kükürd və azot oksidləri','Helium və neon','Arqon və hidrogen'],0],
['Ozon təbəqəsinə ən çox hansı maddələr zərər verir?',['Nitratlar','Freonlar','Fosfatlar'],1],
['Təbiətdə ən gec parçalanan hansıdır?',['Kağız','Alma qabığı','Plastik butulka'],2],
['Hansı bərpa olunan enerji mənbəyidir?',['Günəş','Kömür','Təbii qaz'],0],
['Təyyarə yanacağı yananda hansı istixana qazı ayrılır?',['Neon','Karbon qazı','Helium'],1],
['Səs-küyün səviyyəsi hansı vahidlə ölçülür?',['Lüks','Paskal-saniyə','Desibel'],2],
['Xəzər dənizində yaşayan yeganə məməli hansıdır?',['Xəzər suitisi','Delfin','Morj'],0]];
let qi=0,ok=0;
function add2(text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=()=>fn(b);$('ans').append(b)}
function ask(){const box=$('ans');box.textContent='';
if(qi==Q.length){$('q').textContent=`Nəticə: ${ok}/${Q.length}`;add2('Yenidən',()=>{qi=ok=0;ask()});return}
$('q').textContent=Q[qi][0];Q[qi][1].forEach((a,i)=>add2(a,b=>{if(box.dataset.lock)return;box.dataset.lock=1;const right=i==Q[qi][2];if(right)ok++;b.textContent=(right?'✅ ':'❌ ')+a;box.children[Q[qi][2]].classList.add('on');setTimeout(()=>{delete box.dataset.lock;qi++;ask()},1200)}))}
ask();
