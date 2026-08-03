const scenes=[...document.querySelectorAll(".scene")];
const routeButtons=[...document.querySelectorAll(".route button")];
const label=document.getElementById("sceneLabel");
const motionToggle=document.getElementById("motionToggle");
let current="intro";
let locked=false;
let motion=true;

const names={intro:"INTRO",profile:"PROFILE",hub:"PROJECT HUB",ai:"AI.MATCH",care:"SEOUL CARECONNECT",skills:"CONTACT"};

function go(target){
  if(locked||target===current||!document.querySelector(`[data-scene="${target}"]`)) return;
  locked=true;
  const from=document.querySelector(`[data-scene="${current}"]`);
  const to=document.querySelector(`[data-scene="${target}"]`);
  const oldIndex=scenes.indexOf(from), newIndex=scenes.indexOf(to);
  if(motion){
    document.body.classList.add("warping");
    from.classList.add(newIndex>=oldIndex?"exit-forward":"exit-back");
    setTimeout(()=>{
      from.classList.remove("active","exit-forward","exit-back");
      to.classList.add("active");
      current=target;
      updateNav();
    },470);
    setTimeout(()=>{
      document.body.classList.remove("warping");
      locked=false;
    },1050);
  }else{
    from.classList.remove("active");
    to.classList.add("active");
    current=target;
    updateNav();
    locked=false;
  }
}
function updateNav(){
  label.textContent=names[current]||current.toUpperCase();
  routeButtons.forEach(b=>b.classList.toggle("active",b.dataset.go===current));
}
document.querySelectorAll("[data-go]").forEach(el=>el.addEventListener("click",()=>go(el.dataset.go)));
motionToggle.addEventListener("click",()=>{
  motion=!motion;
  motionToggle.textContent=motion?"MOTION ON":"MOTION OFF";
});
document.addEventListener("keydown",e=>{
  const order=["intro","profile","hub","ai","care","skills"];
  const idx=order.indexOf(current);
  if((e.key==="ArrowRight"||e.key==="Enter")&&idx<order.length-1) go(order[idx+1]);
  if(e.key==="ArrowLeft"&&idx>0) go(order[idx-1]);
});

const mainImage=document.getElementById("aiMainImage");
const aiTitle=document.getElementById("aiScreenTitle");
const aiDesc=document.getElementById("aiScreenDesc");
const aiPoints=document.getElementById("aiScreenPoints");

document.querySelectorAll("[data-img]").forEach(btn=>{
  btn.addEventListener("click",()=>{
    if(!mainImage) return;
    mainImage.classList.add("switching");
    setTimeout(()=>{
      mainImage.src=btn.dataset.img;
      mainImage.alt=`AI.MATCH ${btn.dataset.title} 화면`;
      mainImage.classList.remove("switching");
    },150);
    if(aiTitle) aiTitle.textContent=btn.dataset.title||"";
    if(aiDesc) aiDesc.textContent=btn.dataset.desc||"";
    if(aiPoints){
      aiPoints.innerHTML="";
      (btn.dataset.points||"").split("|").filter(Boolean).forEach(point=>{
        const li=document.createElement("li");
        li.textContent=point;
        aiPoints.appendChild(li);
      });
    }
    document.querySelectorAll("[data-img]").forEach(x=>x.classList.remove("active"));
    btn.classList.add("active");
  });
});

const careImage=document.getElementById("careMainImage");
const careTitle=document.getElementById("careScreenTitle");
const careDesc=document.getElementById("careScreenDesc");
const carePoints=document.getElementById("careScreenPoints");

document.querySelectorAll("[data-care-img]").forEach(btn=>{
  btn.addEventListener("click",()=>{
    if(!careImage) return;
    careImage.classList.add("switching");
    setTimeout(()=>{
      careImage.src=btn.dataset.careImg;
      careImage.alt=`서울 케어넥트 ${btn.dataset.careTitle} 화면`;
      careImage.classList.remove("switching");
    },150);
    if(careTitle) careTitle.textContent=btn.dataset.careTitle||"";
    if(careDesc) careDesc.textContent=btn.dataset.careDesc||"";
    if(carePoints){
      carePoints.innerHTML="";
      (btn.dataset.carePoints||"").split("|").filter(Boolean).forEach(point=>{
        const li=document.createElement("li");
        li.textContent=point;
        carePoints.appendChild(li);
      });
    }
    document.querySelectorAll("[data-care-img]").forEach(x=>x.classList.remove("active"));
    btn.classList.add("active");
  });
});
