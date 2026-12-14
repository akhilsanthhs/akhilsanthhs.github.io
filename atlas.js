(()=>{
const $=s=>document.querySelector(s), c=$('canvas'), ctx=c.getContext('2d'), rad=Math.PI/180;
const reports=[
 ['interiors','Modular kitchen interior designers in Trivandrum',1,'5 Jun 2026'],
 ['retail','Best online embroidery stores',1,'6 Feb 2026'],
 ['education','Veterinary college in Karauli, Rajasthan',1,'1 Sep 2025'],
 ['matrimony','Matrimonial websites in Kerala',2,'1 Apr 2025'],
 ['e-commerce','Crochet supplies',1,'6 Feb 2026'],
 ['real estate','Apartments for sale in Trivandrum',null,null]
];
const keys=[...document.querySelectorAll('.switch button')], pause=$('#pause');
let current=0,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches, visible=true,angle=54,last=0,elapsed=0;
function select(i){
 current=i;elapsed=0;
 const [,query,n,date]=reports[i];
 $('#keyword').textContent=query;$('#rank').hidden=!n; $('#rank').textContent=n?'#'+n:'';
 $('#capture').textContent=n?'Google · '+date:'Sample search · Real estate';
 $('.legend span').textContent=n?'●   Ranking examples':'●   Keyword example';
 keys.forEach((k,j)=>k.setAttribute('aria-pressed',i===j));
 if(!n) $('.query').removeAttribute('href');
 else $('.query').href=i===3?'work.html#matrimony-rankings':'work.html#rankings';
}
function state(){pause.textContent=playing?'Ⅱ Pause':'▷ Play';}
pause.onclick=()=>{playing=!playing;state()};
keys.forEach((k,i)=>k.onclick=()=>{playing=false;state();select(i)});
state();
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(c);
const dots=[];
for(let i=0;i<land.length;i+=2){
 let a=land[i]*rad/6,b=land[i+1]*rad/6;
 dots.push([Math.cos(b)*Math.sin(a),Math.sin(b),Math.cos(b)*Math.cos(a)]);
}
ctx.translate(525,525);
function draw(){
 ctx.clearRect(-525,-525,1050,1050);
 for(let i=0;i<180;i++){
  ctx.rotate(Math.PI/90);ctx.fillStyle=i%15?'#cedbf1':'#85a8e5';ctx.fillRect(-1,-475,2,i%15?9:30);
 }
 const g=ctx.createRadialGradient(-125,-165,20,0,0,378);
 g.addColorStop(0,'#233f79');g.addColorStop(.8,'#07183b');g.addColorStop(.96,'#102449');g.addColorStop(1,'#2b497e');
 ctx.beginPath();ctx.arc(0,0,378,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();
 const a=angle*rad,sa=Math.sin(a),ca=Math.cos(a);
 ctx.fillStyle='#aac9ff';
 for(const [u,v,w] of dots){
  const z=u*sa+w*ca,d=z*.951+v*.309;
  if(d<0)continue;
  let r=1.25+1.35*d;
  ctx.fillRect((u*ca-w*sa)*376-r,(-v*.951+z*.309)*376-r,r*2,r*2);
 }
 for(let i=0;i<3;i++){
  ctx.beginPath();ctx.ellipse(0,0,378,98+i*42,(i-1)*.64,0,Math.PI*2);ctx.strokeStyle='#9ec7ff2e';ctx.lineWidth=1.5;ctx.stroke();
 }
 let lon=(current===2?77.02:76.94)*rad-a,b=(current===2?26.5:8.52)*rad;
 if(Math.cos(lon)>.1){
 let x=Math.cos(b)*Math.sin(lon)*376,y=(-Math.sin(b)*.951+Math.cos(b)*Math.cos(lon)*.309)*376;
 for(let [r,color] of [[30,'#438aff66'],[15,'white'],[10,'#2268ff']]){ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=color;ctx.fill()}
 }
}
function loop(t){
 if(playing&&visible&&t-last>44){
  let dt=Math.min(80,t-last);last=t;elapsed+=dt;
  angle=54+27*Math.sin(t/11000);if(elapsed>6200)select((current+1)%4);draw()
 }
 requestAnimationFrame(loop)
}
keys.forEach(k=>k.addEventListener('click',draw));draw();requestAnimationFrame(loop);
})();
