const allCSS=`.slide-lr::before{width:0%;height:100%;left:0;top:0}.slide-lr:hover::before{width:100%}
.slide-rl::before{width:0%;height:100%;right:0;top:0}.slide-rl:hover::before{width:100%}
.slide-tb::before{height:0%;width:100%;top:0;left:0}.slide-tb:hover::before{height:100%}
.slide-bt::before{height:0%;width:100%;bottom:0;left:0}.slide-bt:hover::before{height:100%}
.slide-scale::before{inset:0;transform:scaleX(0);transform-origin:center}.slide-scale:hover::before{transform:scaleX(1)}
.slide-diagonal::before{width:130%;height:220%;top:-60%;left:-140%;transform:skewX(-28deg)}.slide-diagonal:hover::before{left:110%}`;
document.getElementById("replay").addEventListener("click",()=>{
 const cards=[...document.querySelectorAll(".demo-card")];
 cards.forEach((card,i)=>{setTimeout(()=>{card.classList.remove("flash");void card.offsetWidth;card.classList.add("flash")},i*100)});
});
document.getElementById("copyAll").addEventListener("click",async()=>{
 const b=document.getElementById("copyAll");
 try{await navigator.clipboard.writeText(allCSS);b.textContent="Copied!";}catch{b.textContent="Clipboard unavailable";}
 setTimeout(()=>b.textContent="Copy all CSS",1500);
});
document.querySelectorAll(".slide-btn").forEach(btn=>{
 btn.addEventListener("click",()=>{btn.blur();btn.focus();setTimeout(()=>btn.blur(),650)});
});