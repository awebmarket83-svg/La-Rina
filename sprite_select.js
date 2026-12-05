
import { entity } from "./entity.js";
;
let energy2 = localStorage.getItem("energy") || 0
export const energy = document.getElementById("energy")
if (energy2 === null) {
    energy.textContent = "Energy: 0";
} else {
    energy.textContent = `Energy: ${energy2}`;
}

const ss = document.getElementById("ss")
const d1 = document.getElementById("d2")
const skello = document.getElementById("s_chose_1")
const violence_enjoyer= document.getElementById("s_chose_2")
const olly = document.getElementById("s_chose_3")
const red_bobo = document.getElementById("s_chose_4")
const bloody_goofy = document.getElementById("s_chose_5")
const slome = document.getElementById("s_chose_6")
const shadow_archer = document.getElementById("s_chose_7")
const lenor = document.getElementById("s_chose_8")
const ratta = document.getElementById("s_chose_9")
const dark_thief = document.getElementById("s_chose_10")
const search = document.getElementById("search" )
const blocks = document.querySelectorAll(".chose_div")
search.addEventListener("input",()=>{
    let text = search.value.toLowerCase()
    blocks.forEach(function(item){
        let name = item.textContent.toLowerCase();
        if(name.includes(text)){
            item.style.display = ""
        }else{
            item.style.display = "none"

        }
    })
})
const popup = document.getElementById("popup");
function showPopup(message) {
    popup.textContent = message;
    popup.classList.add("show");

    clearTimeout(popup.timer);

    popup.timer = setTimeout(() => {
        popup.classList.remove("show");
    }, 2000);
}
if(ss){
   ss.addEventListener("click", () => {
        d1.classList.remove("d2");
        d1.classList.add("d2-activate");
    });
}
if(ss){
  
  skello.addEventListener("click",()=>{
   localStorage.setItem("character", "skello");
  })
  violence_enjoyer.addEventListener("click",()=>{
    if(energy2 >= 50){
    localStorage.setItem("character", "soldier1");
  }else{
    showPopup("NOT ENOUGH ENERGY");
  }
    
  })
  olly.addEventListener("click",()=>{
    if(energy2 >= 25){
      localStorage.setItem("character", "olly");
    }
     else{
      showPopup("NOT ENOUGH ENERGY")
     }
  })
  red_bobo.addEventListener("click",()=>{
    if(energy2 >= 125){
      localStorage.setItem("character","red_bobo")
    }
    else{
      showPopup("NOT ENOUGH ENERGY")
    }
  })
  bloody_goofy.addEventListener("click",()=>{
    if(energy2>=75){
      localStorage.setItem("character","bloody_goofy")
    }else{
      showPopup("NOT ENOUGH ENERGY")
    }
    
  })
  slome.addEventListener("click",()=>{
    if(energy2>= 70){
      localStorage.setItem("character","slome")
    }else{
      showPopup("NOT ENOUGH ENERGY")
    }
    
  })
  shadow_archer.addEventListener("click",()=>{
    if(energy2>=60){
      localStorage.setItem("character","shadow_archer")
    }else{
      showPopup("NOT ENOUGH ENERGY")
    }
    
  })
  lenor.addEventListener("click",()=>{
    if(energy2>=30){
      localStorage.setItem("character","lenor")
    }
    else{
      showPopup("NOT ENOUGH ENERGY")
    }
  })

  ratta.addEventListener("click",()=>{
    localStorage.setItem("character","ratta")
  })
}