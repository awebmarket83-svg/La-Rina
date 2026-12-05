 export let activated_map = "first-map.png"
 ;
const smap = document.getElementById("smap")
const d1 = document.getElementById("d2")
const japan1 = document.getElementById("map_chose_1")
const spain1 = document.getElementById("map_chose_2")
const italy1 = document.getElementById("map_chose_3")
const barca1 = document.getElementById("map_chose_4")
const bd1 = document.getElementById("map_chose_5")
const france1 = document.getElementById("map_chose_6")
const istanbul1 = document.getElementById("map_chose_7")
const argentina1 = document.getElementById("map_chose_8")
const egypt1 = document.getElementById("map_chose_9")
const brazil1 = document.getElementById("map_chose_10")
const greece1 = document.getElementById("map_chose_11")
const mexico1 = document.getElementById("map_chose_12")
const morocco1 = document.getElementById("map_chose_13")
const skorea1 = document.getElementById("map_chose_14")
let energy2 = localStorage.getItem("energy") || 0
export const energy = document.getElementById("energy")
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
if (energy2 === null) {
    energy.textContent = "Energy: 0";
} else {
    energy.textContent = `Energy: ${energy2}`;
}
if (smap) {
    smap.addEventListener("click", () => {
        d1.classList.remove("d2");
        d1.classList.add("d2-activate");
    });
}
if (spain1) {
    spain1.addEventListener("click", () => {
        
        localStorage.setItem("map", "spain1.webP");
    });
}
if (morocco1) {
    morocco1.addEventListener("click", () => {
        if(energy2 >= 75){
         localStorage.setItem("map", "sprite/morocco1.webP");
        }else{
            showPopup("NOT ENOUGH ENERGY")
        }
        
    });
}
if (mexico1) {
    mexico1.addEventListener("click", () => {
        if(energy2 >= 105){
          localStorage.setItem("map", "sprite/mexico1.webP")
        }
        else{
            showPopup("NOT ENOUGH ENERGY")
        }
    });
}
if(japan1){
    japan1.addEventListener("click",()=>{
        localStorage.setItem("map", "japan1.webP");
        
    })
}
if(italy1){
    
       italy1.addEventListener("click",()=>{
        if(energy2>=100){
        localStorage.setItem("map", "italy1.png");
        }else{
        showPopup("NOT ENOUGH ENERGY")
    }
    }) 
    
}
if(barca1){
    barca1.addEventListener("click",()=>{
        if(energy2>=100){
           localStorage.setItem("map", "barca1.png");
        }else{
            showPopup("NOT ENOUGH ENERGY")
        }
    })
}

if(france1){
    
        france1.addEventListener("click",()=>{
            if(energy2>=100){
        localStorage.setItem("map", "france1.webP")}
        else{
        showPopup("NOT ENOUGH ENERGY")
    }
    })
    
}
if(istanbul1){
    
      istanbul1.addEventListener("click",()=>{
        if(energy2>=90){
        localStorage.setItem("map", "sprite/istanbul1.webP");
        } else{
        showPopup("NOT ENOUGH ENERGY")
    }
    })
   
}
if(argentina1){
    
       argentina1.addEventListener("click",()=>{
        if(energy2>=75){
        localStorage.setItem("map", "sprite/argentina1.webP")
        }else{
        showPopup("NOT ENOUGH ENERGY")
    }
    })
    
}
if(egypt1){
    
        egypt1.addEventListener("click",()=>{
            if(energy2>=50){
        localStorage.setItem("map", "sprite/egypt1.png");
            } else{
        showPopup("NOT ENOUGH ENERGY")
    }
    })
   
}

if(brazil1){
    
      brazil1.addEventListener("click",()=>{
        if(energy2>=70){
        localStorage.setItem("map", "sprite/brazil1.webP");
        }else{
        showPopup("NOT ENOUGH ENERGY")
    }
    })
    
}
if(greece1){
    
      greece1.addEventListener("click",()=>{
        if(energy2>=95){
        localStorage.setItem("map", "sprite/greece1.webP");
        }else{
        showPopup("NOT ENOUGH ENERGY")
    }
    })
}
if(skorea1){
    
      skorea1.addEventListener("click",()=>{
        if(energy2>=125){
        localStorage.setItem("map", "sprite/skorea1.webP");
        }else{
        showPopup("NOT ENOUGH ENERGY")
    }
    })
}

