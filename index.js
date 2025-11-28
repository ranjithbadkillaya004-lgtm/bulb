
const a=document.querySelector(".image");
const b=document.querySelector(".btn1");
const c=document.querySelector(".text");
const d=document.querySelector("body");
const e=document.querySelector(".main")

function on(){
    if (a.src.includes('bulboff.gif')) {

    a.src="bulbon.gif"
    b.innerHTML="off"
    c.style.color="green"
    c.innerHTML="light on"
    d.style.backgroundColor="yellow"
     setTimeout(()=>{
    b.innerHTML="off"
    c.style.color="red"
   
    off()
  },3000)
    }else{
    off()
}
}
function off(){
    a.src="bulboff.gif"
    b.innerHTML="on"
    c.innerHTML="light off"
    c.style.color="red"
    d.style.backgroundColor="black"
}
