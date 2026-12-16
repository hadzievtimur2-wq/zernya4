// Фото напоїв: додайте адресу в поле img (6-й елемент), коли будуть реальні фото
var D=[
["Кава","Еспресо","Класичний, насичений, з щільною кремою",55,"☕"],
["Кава","Американо","Еспресо з гарячою водою, чистий смак",65,"☕"],
["Кава","Капучино","Еспресо та шовковиста молочна піна",85,"☕"],
["Кава","Лате","М’який, молочний, з ніжною текстурою",90,"🥛"],
["Кава","Раф","Вершково-ванільний, оксамитовий",110,"☕"],
["Кава","Флет вайт","Подвійний еспресо та тонка молочна пінка",95,"☕"],
["Кава","Мокачино","Еспресо, шоколад і молоко",100,"🍫"],
["Вода","Вода негазована, 0,5 л","Чиста гірська вода",35,"💧"],
["Вода","Вода газована, 0,5 л","Освіжаючі тонкі бульбашки",35,"🫧"],
["Кола","Кола, 0,33 л","Класична, подається дуже холодною",50,"🥤"],
["Кола","Кола Zero, 0,33 л","Той самий смак без цукру",50,"🥤"],
["Спрайт","Спрайт, 0,33 л","Лимон-лайм, легкий та бадьорий",50,"🍋"],
["Спрайт","Спрайт Zero, 0,33 л","Без цукру, з чітким цитрусовим смаком",50,"🍋"],
["Холодні","Айс-лате","Еспресо, молоко та багато льоду",105,"🧊"],
["Холодні","Колд брю","Настоюється 14 годин, м’який і солодкий",110,"🧊"],
["Холодні","Лимонад лимон-м’ята","Свіжий цитрус та м’ята",95,"🍋"],
["Холодні","Лимонад полуниця-базилік","Ягідний з пряним ароматом",95,"🍓"],
["Холодні","Еспресо-тонік","Бадьорий, гіркувато-цитрусовий",100,"🍊"]
];
var CATS=["Усе","Кава","Вода","Кола","Спрайт","Холодні"],CN={Усе:"Усе меню",Кава:"Кава",Вода:"Вода",Кола:"Кола",Спрайт:"Спрайт",Холодні:"Холодні напої та лимонади"};
var G=[
{t:"Сиропи",one:1,o:[["Ванільний",15],["Карамельний",15],["Фундук",15],["Лавандовий",20],["Солона карамель",20]]},
{t:"Рослинне молоко",one:1,o:[["Вівсяне",25],["Мигдальне",30],["Кокосове",30],["Соєве",25]]},
{t:"Екстра",o:[["Додатковий еспресо",30],["Збиті вершки",20]]},
{t:"Топінги",o:[["Шоколадна стружка",10],["Кориця",5],["Зефір",15],["Карамельний соус",10],["Печиво Лотус",15]]}
];
var $=function(s){return document.querySelector(s)},cur="Усе",pick=new Set(),di=3;
function ph(c,e,i){return '<div class="ph" data-c="'+c+'"'+(i?' style="background-image:url(\''+i+'\')"':'')+'><span>'+(i?'':e)+'</span></div>'}
function crumbs(){var c=cur=="Усе"?'Меню':'<a href="#menu" data-f="Усе">Меню</a><span>/</span>'+CN[cur];$("#crumbs").innerHTML='<a href="#home">Головна</a><span>/</span>'+c}
function grid(){
  $("#grid").innerHTML=D.map(function(d,i){return d}).map(function(d,i){if(cur!="Усе"&&d[0]!=cur)return"";
    return '<article class="card" style="animation-delay:'+(i%6)*50+'ms">'+ph(d[0],d[4],d[5])+'<div class="in"><h3>'+d[1]+'</h3><p>'+d[2]+'</p><div class="bt"><span class="price">'+d[3]+' ₴</span><button class="mini" data-i="'+i+'">Обрати</button></div></div></article>'}).join("");
  crumbs();
  $("#filters").innerHTML=CATS.map(function(c){return '<button class="chip'+(c==cur?' on':'')+'" data-f="'+c+'">'+CN[c]+'</button>'}).join("");
}
function toast(t){var e=$("#toast");e.textContent=t;e.classList.add("s");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("s")},2600)}
function calc(){
  var d=D[di],t=d[3],l='<li><span>'+d[1]+'</span><span>'+d[3]+' ₴</span></li>';
  G.forEach(function(g,gi){g.o.forEach(function(o,oi){if(pick.has(gi+"-"+oi)){t+=o[1];l+='<li><span>+ '+o[0]+'</span><span>'+o[1]+' ₴</span></li>'}})});
  $("#lst").innerHTML=l;$("#tot").textContent=t+" ₴";return t;
}
function build(){
  $("#sel").innerHTML=D.map(function(d,i){return '<option value="'+i+'">'+d[1]+' — '+d[3]+' ₴</option>'}).join("");$("#sel").value=di;
  $("#panel").insertAdjacentHTML("beforeend",G.map(function(g,gi){return '<h3>'+g.t+(g.one?'<small>один варіант</small>':'')+'</h3><div class="opts">'+g.o.map(function(o,oi){return '<button class="opt" data-k="'+gi+"-"+oi+'" data-g="'+gi+'">'+o[0]+'<em>+'+o[1]+' ₴</em></button>'}).join("")+'</div>'}).join(""));
  calc();
}
document.addEventListener("click",function(e){
  var t=e.target.closest("[data-f],[data-i],.opt,#add,#bg,nav a");if(!t)return;
  if(t.dataset.f){cur=t.dataset.f;grid();if(t.classList.contains("chip")==false)$("#menu").scrollIntoView({behavior:"smooth"})}
  else if(t.dataset.i){di=+t.dataset.i;$("#sel").value=di;calc();location.hash="addons";toast("Обрано: "+D[di][1])}
  else if(t.classList.contains("opt")){var k=t.dataset.k,g=G[+t.dataset.g];
    if(pick.has(k)){pick.delete(k)}else{if(g.one)g.o.forEach(function(_,j){pick.delete(t.dataset.g+"-"+j)});pick.add(k)}
    document.querySelectorAll(".opt").forEach(function(b){b.classList.toggle("on",pick.has(b.dataset.k))});calc()}
  else if(t.id=="add"){toast("«"+D[di][1]+"» додано до замовлення — "+calc()+" ₴")}
  else if(t.id=="bg"){$("#hd").classList.toggle("open")}
  else if(t.matches("nav a")){$("#hd").classList.remove("open")}
});
$("#sel").onchange=function(){di=+this.value;calc()};
var K=["home","about","menu","addons","why","contacts"];
function route(first){
  var h=location.hash.slice(1),nf=h&&K.indexOf(h)<0;
  document.documentElement.classList.toggle("nf",nf);document.title=nf?"404 — Noir & Crema":"Noir & Crema — кав’ярня в Одесі";
  if(nf)return window.scrollTo(0,0);
  var el=document.getElementById(h||"home");if(el)el.scrollIntoView({behavior:first?"auto":"smooth"})
}
window.addEventListener("hashchange",function(){route()});
window.addEventListener("scroll",function(){$("#hd").classList.toggle("sc",scrollY>60)},{passive:true});
var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
document.querySelectorAll(".frames .ph").forEach(function(p){if(p.dataset.img)p.style.backgroundImage="url('"+p.dataset.img+"')"});
grid();build();route(true);
