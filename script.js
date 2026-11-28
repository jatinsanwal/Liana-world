const pages=[...document.querySelectorAll(".page")];
const dots=[...document.querySelectorAll(".dot")];
const back=document.getElementById("back"),forward=document.getElementById("forward");
const count=document.getElementById("count"),bar=document.getElementById("progressBar");
let index=0;
function show(n){
 index=Math.max(0,Math.min(n,pages.length-1));
 pages.forEach((p,i)=>p.classList.toggle("active",i===index));
 dots.forEach((d,i)=>d.classList.toggle("active",i===index));
 back.disabled=index===0;
 forward.textContent=index===pages.length-1?"again ↺":"next →";
 count.textContent=String(index+1).padStart(2,"0");
 bar.style.width=((index+1)/pages.length*100)+"%";
}
back.addEventListener("click",()=>show(index-1));
forward.addEventListener("click",()=>show(index===pages.length-1?0:index+1));
document.querySelectorAll("[data-next]").forEach(b=>b.addEventListener("click",()=>show(index+1)));
document.querySelectorAll("[data-restart]").forEach(b=>b.addEventListener("click",()=>show(0)));
dots.forEach(d=>d.addEventListener("click",()=>show(Number(d.dataset.go))));
document.addEventListener("keydown",e=>{if(e.key==="ArrowRight")show(index+1);if(e.key==="ArrowLeft")show(index-1);});
const photo=document.getElementById("lianaPhoto"),fallback=document.getElementById("photoFallback");
photo.addEventListener("error",()=>{photo.style.display="none";fallback.style.display="block";});
function floatDecor(selector,chars,total){
 const parent=document.querySelector(selector);
 for(let i=0;i<total;i++){
  const el=document.createElement("span");el.textContent=chars[Math.floor(Math.random()*chars.length)];
  el.style.left=Math.random()*100+"%";el.style.animationDuration=(12+Math.random()*17)+"s";
  el.style.animationDelay=(-Math.random()*25)+"s";el.style.fontSize=(10+Math.random()*17)+"px";
  parent.appendChild(el);
 }
}
floatDecor(".petals",["✿","❀","✧","·"],17);
floatDecor(".hearts",["♡","♥","✦"],12);
