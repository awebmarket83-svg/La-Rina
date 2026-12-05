
let energy2 = Number(
localStorage.getItem("energy")) || 0
let win = 
Number(localStorage.getItem("total_win")) || 0
let lose = 
Number(localStorage.getItem("total_lose")) || 0
let damage_taken = 
Number(localStorage.getItem("total_taken")) || 0
let damge_dealt = 
Number(localStorage.getItem("total_dealt")) || 0
const search = document.getElementById("search" )
const blocks = document.querySelectorAll(".chose_div")
const text1 = document.getElementById("text_1")
const button2 = document.getElementById("button_1")
const d1 = document.getElementById("d1")
const completed1 = localStorage.getItem("completed1")
const text2 = document.getElementById("text_2")
const button3 = document.getElementById("button_2")
const d2 = document.getElementById("d2")
const completed2 = localStorage.getItem("completed2")
const text3 = document.getElementById("text_3")
const button4 = document.getElementById("button_3")
const d3 = document.getElementById("d3")
const completed3 = localStorage.getItem("completed3")
const text4 = document.getElementById("text_4")
const button5 = document.getElementById("button_4")
const d4 = document.getElementById("d4")
const completed4 = localStorage.getItem("completed4")
const popup = document.getElementById("popup");
const text5 = document.getElementById("text_5")
const button6 = document.getElementById("button_5")
const d5 = document.getElementById("d5")
const completed5 = localStorage.getItem("completed5")
const text6 = document.getElementById("text_6")
const button7 = document.getElementById("button_6")
const d6 = document.getElementById("d6")
const completed6 = localStorage.getItem("completed6")
const text7 = document.getElementById("text_7")
const button8 = document.getElementById("button_7")
const d7 = document.getElementById("d7")
const completed7 = localStorage.getItem("completed7")
const text8 = document.getElementById("text_8")
const button9 = document.getElementById("button_8")
const d8 = document.getElementById("d8")
const completed8 = localStorage.getItem("completed9")
const text9 = document.getElementById("text_9")
const button10 = document.getElementById("button_9")
const d9 = document.getElementById("d9")
const completed9 = localStorage.getItem("completed9")
function showPopup(message) {
    popup.textContent = message;
    popup.classList.add("show");

    clearTimeout(popup.timer);

    popup.timer = setTimeout(() => {
        popup.classList.remove("show");
    }, 2000);
}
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
//quest 1
if (completed1 && d1) {
    d1.remove();
}

else if(win >= 10){
    text1.textContent = "Done"
    button2.style.display = "flex"
    button2.addEventListener("click",()=>{
    energy2 += 10
    showPopup("+10 Energy🎉")
    d1.remove()    
    localStorage.setItem("energy", energy2);
    localStorage.setItem("completed1", true)
})
}
let q2 = localStorage.getItem("q2")
if (completed2 && d2) {
    d2.remove();
}
else if(q2 === "true"){
    text2.textContent = "Done"
    button3.style.display = "flex"
    button3.addEventListener("click",()=>{
    energy2 += 20
    showPopup("+20 Energy🎉")
    d2.remove()    
    localStorage.setItem("energy", energy2);
    localStorage.setItem("completed2", true)
})
}
if (completed3 && d3) {
    d3.remove();
}
else if(energy2 >= 50){
    text3.textContent = "Done"
    button4.style.display = "flex"
    button4.addEventListener("click",()=>{
    energy2 += 10
    showPopup("+10 Energy🎉")
    d3.remove()    
    localStorage.setItem("energy", energy2);
    localStorage.setItem("completed3", true)
})
}
if (completed4 && d4) {
    d4.remove();
}
else if(lose >= 3){
    text4.textContent = "Done"
    button5.style.display = "flex"
    button5.addEventListener("click",()=>{
    energy2 += 10
    showPopup("+10 Energy🎉")
    d4.remove()    
    localStorage.setItem("energy", energy2);
    localStorage.setItem("completed4", true)
})
}
let q5 = localStorage.getItem("q5")
if (completed5 && d5) {
    d5.remove();
}

else if(q5){
    text5.textContent = "Done"
    button6.style.display = "flex"
    button6.addEventListener("click",()=>{
    energy2 += 10
    showPopup("+25 Energy🎉")
    d5.remove()    
    localStorage.setItem("energy", energy2);
    localStorage.setItem("completed5", true)
})
}
if (completed6 && d6) {
    d6.remove();
}

else if(win >= 22){
    text6.textContent = "Done"
    button7.style.display = "flex"
    button7.addEventListener("click",()=>{
    energy2 += 10
    showPopup("+22 Energy🎉")
    d6.remove()    
    localStorage.setItem("energy", energy2);
    localStorage.setItem("completed6", true)
})
}
if (completed7 && d7) {
    d7.remove();
}

else if(lose >= 7){
    text7.textContent = "Done"
    button8.style.display = "flex"
    button8.addEventListener("click",()=>{
    energy2 += 10
    showPopup("+5 Energy🎉")
    d7.remove()    
    localStorage.setItem("energy", energy2);
    localStorage.setItem("completed7", true)
})
}
let q8 = localStorage.getItem("q8")
if (completed8 && d8) {
    d8.remove();
}

else if(q8 === "true"){
    text8.textContent = "Done"
    button9.style.display = "flex"
    button9.addEventListener("click",()=>{
    energy2 += 15
    showPopup("+15 Energy🎉")
    d8.remove()    
    localStorage.setItem("energy", energy2);
    localStorage.setItem("completed8", true)
})
}
let q9 = localStorage.getItem("q9")
if (completed9 && d9) {
    d9.remove();
}

else if(q9 >= 3){
    text9.textContent = "Done"
    button10.style.display = "flex"
    button10.addEventListener("click",()=>{
    energy2 += 25
    showPopup("+25 Energy🎉")
    d9.remove()    
    localStorage.setItem("energy", energy2);
    localStorage.setItem("completed9", true)
})
}