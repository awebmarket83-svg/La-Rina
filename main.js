import{entity}from "./entity.js";
;
//map
import { new_map } from "./map_animation.js";

const map = localStorage.getItem("map") || "japan1.webP";

try{
    await new_map(map);
} catch(error){
    console.error("Could not load the selected map:", error);
    const popup = document.getElementById("popup");
if (popup){
    popup.textContent = "Could not load the selected map.";
    popup.classList.add("show");
    }
    throw error;
}
const level = Number(localStorage.getItem("level"));
const enemies_level = {
    1: ["olly", "shadow_archer", "lenor"],
    2: ["soldier1", "bloody_goofy", "slome"],
    3: ["skello", "red_bobo", "ratta"]
};
const levelEnemies = enemies_level[level];
if (levelEnemies) {
    const selectedLevelEnemy = levelEnemies[Math.floor(Math.random() * levelEnemies.length)];
    localStorage.setItem("enemy", selectedLevelEnemy);
}
const selected_enemy = localStorage.getItem("enemy") || "olly";
let selected_sprite = localStorage.getItem("character") || "skello"

import {skello,soldier,olly,red_bobo,bloody_goofy,lenor,purple_snap,shadow_archer, slome,dark_thief,rocco,ratta}from "./charecter.js"
import {update_timer,timer_attack}from"./movements.js";
import {setMuted}from "./bgSounds.js";
import "./ai_opponent.js"
import{abg} from "./map_animation.js"
import { aiUpdate } from "./ai_opponent.js";
export const canvas = document.getElementById('c')
canvas.width = window.innerWidth;
canvas.height = window.innerHeight
export const c = canvas.getContext('2d')
import "./map_animation.js"
//all constants here
export let total_win = Number(localStorage.getItem("total_win")) || 0;
export let total_lose = Number(localStorage.getItem("total_lose")) || 0;
export let total_dealt = Number(localStorage.getItem("total_dealt")) || 0;
export let total_taken = Number(localStorage.getItem("total_taken")) || 0;
export let freezeFrames = 0;
const popup = document.getElementById("popup");
function showPopup(message) {
    popup.textContent = message;
    popup.classList.add("show");

    clearTimeout(popup.timer);

    popup.timer = setTimeout(() => {
        popup.classList.remove("show");
    }, 2000);
}
function getGroundY() {
  return canvas.height * 0.78;
}
export let ground_y = getGroundY();
export let groundLevel = ground_y;
let c_width = canvas.width
let c_height = canvas.height
export let energy2 = localStorage.getItem("energy")||0

export function alignBothToGround() {
    player.position.y =
        ground_y - player.drawHeight + player.ground_offset;

    player2.position.y =
        ground_y - player2.drawHeight + player2.ground_offset;
}
console.log(canvas.height)
let scoreSaved = false;


// Steps to create player
export const player = new entity({
    position:{x:0,y:groundLevel},
    health:100,
    status:"normal",
    animation_status:"idle",
    Issave:false,
   
    ...skello
})

//create villan
export const player2 = new entity({
   position:{x:0,y:groundLevel},
    health:100,
    status:"normal",
    animation_status:"idle",
    Issave:false,
   
    ...skello
})

function setBattlePositions() {
  const leftBattlePadding = canvas.width * 0.18;
  const rightBattlePadding = canvas.width * 0.18;

  player.position.x = leftBattlePadding;
  player2.position.x = canvas.width - rightBattlePadding - player2.drawWidth;
  alignBothToGround();
}

setBattlePositions();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    c_width = canvas.width;
    c_height = canvas.height;
    ground_y = getGroundY();
    groundLevel = ground_y;
    
});

if(player.health <=0){
            player.health =0;
        }
//all let here
export let health_box_2_width =player2.health;
export let health_box_2_height = 10;

export let health_box_1_width = player.health;
export let health_box_1_height = 10;
let gameOver1 = false;
let gamePause  = false

function roundedRect(context, x, y, width, height, radius) {
    const corner = Math.min(radius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + corner, y);
    context.arcTo(x + width, y, x + width, y + height, corner);
    context.arcTo(x + width, y + height, x, y + height, corner);
    context.arcTo(x, y + height, x, y, corner);
    context.arcTo(x, y, x + width, y, corner);
    context.closePath();
}

function drawBattleHud() {
    const compactHud = canvas.width < 900 && canvas.height < 600;
    const margin = compactHud ? 10 : Math.max(16, canvas.width * 0.025);
    const centerGap = compactHud ? 28 : Math.min(90, Math.max(44, canvas.width * 0.08));
    const panelWidth = Math.min(380, (canvas.width - margin * 2 - centerGap) / 2);
    const panelHeight = compactHud ? 54 : (canvas.width < 560 ? 82 : 74);
    const panelY = compactHud ? 10 : Math.max(24, canvas.height * 0.025);
    const barHeight = compactHud ? 7 : (canvas.width < 560 ? 10 : 13);
    const barY = panelY + panelHeight - barHeight - (compactHud ? 8 : 12);
    const playerX = margin + 10;
    const enemyX = canvas.width - margin - panelWidth - 10;
    const playerHealth = Math.max(0, Math.min(playerMaxHealth, player.health));
    const enemyHealth = Math.max(0, Math.min(enemyMaxHealth, player2.health));
    const playerRatio = playerHealth / playerMaxHealth;
    const enemyRatio = enemyHealth / enemyMaxHealth;
    const smallText = compactHud || canvas.width < 560;
    const labelSize = smallText ? 11 : 13;
    const valueSize = smallText ? 12 : 14;
    const nameSize = smallText ? 12 : 15;
    const playerName = selected_sprite.replace(/_/g, " ").toUpperCase();
    const enemyName = selected_enemy.replace(/_/g, " ").toUpperCase();

    function drawPanel(x, name, health, ratio, accent, alignRight = false) {
        const panelGradient = c.createLinearGradient(x, panelY, x, panelY + panelHeight);
        panelGradient.addColorStop(0, "rgba(24, 31, 49, 0.96)");
        panelGradient.addColorStop(1, "rgba(10, 14, 26, 0.96)");
        c.fillStyle = panelGradient;
        roundedRect(c, x, panelY, panelWidth, panelHeight, 12);
        c.fill();
        c.strokeStyle = "rgba(255, 255, 255, 0.16)";
        c.lineWidth = 1;
        c.stroke();

        c.fillStyle = accent;
        roundedRect(c, alignRight ? x + panelWidth - 5 : x, panelY, 5, panelHeight, 4);
        c.fill();

        const textX = alignRight ? x + panelWidth - 6 : x + 6;
        c.textAlign = alignRight ? "right" : "left";
        c.font = `700 ${labelSize}px Tahoma`;
        c.fillStyle = "rgba(203, 214, 234, 0.72)";
        c.fillText(alignRight ? "OPPONENT" : "PLAYER", textX, panelY + 18);
        c.font = `800 ${nameSize}px Tahoma`;
        c.fillStyle = "#ffffff";
        c.fillText(name, textX, panelY + 30);

        c.font = `700 ${valueSize}px Tahoma`;
        c.fillStyle = "#ffffff";
        c.fillText(`${Math.ceil(health)} / ${Math.ceil(alignRight ? enemyMaxHealth : playerMaxHealth)}`, textX, barY - 6);

        const barX = x + 14;
        const barWidth = panelWidth - 28;
        c.fillStyle = "rgba(0, 0, 0, 0.42)";
        roundedRect(c, barX, barY, barWidth, barHeight, barHeight / 2);
        c.fill();
        const fillWidth = barWidth * ratio;
        if (fillWidth > 0) {
            const barGradient = c.createLinearGradient(barX, barY, barX + barWidth, barY);
            barGradient.addColorStop(0, accent);
            barGradient.addColorStop(1, "#ffffff");
            c.fillStyle = barGradient;
            roundedRect(c, barX, barY, Math.max(barHeight, fillWidth), barHeight, barHeight / 2);
            c.fill();
        }
    }

    drawPanel(playerX, playerName, playerHealth, playerRatio, "#35e0a1");
    drawPanel(enemyX, enemyName, enemyHealth, enemyRatio, "#ff557d", true);

    const badgeSize = smallText ? 28 : 36;
    const badgeX = canvas.width / 2 - badgeSize / 2;
    const badgeY = panelY + panelHeight / 2 - badgeSize / 2;
    c.fillStyle = "#111827";
    c.beginPath();
    c.arc(canvas.width / 2, badgeY + badgeSize / 2, badgeSize / 2, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#f5c451";
    c.lineWidth = 2;
    c.stroke();
    c.textAlign = "center";
    c.font = `900 ${smallText ? 10 : 12}px Tahoma`;
    c.fillStyle = "#f5c451";
    c.fillText("VS", canvas.width / 2, badgeY + badgeSize / 2 + 4);
    c.textAlign = "left";
}

export function shake() {
  canvas.style.transform =  `translate(${(Math.random() - 0.5) * 10}px, ${(Math.random() - 0.5) * 10}px)`;
  setTimeout(() => {
    canvas.style.transform = '';
  }, 60);
}
export function freeze(frames) {
    freezeFrames = frames;
}
function animate(){
 update_timer()
 requestAnimationFrame(animate);
 if (freezeFrames > 0) {
    freezeFrames--;
    
    return;
}
c.clearRect(0,0,c_width,c_height)
 c.drawImage(abg,0,0,canvas.width,canvas.height)
 
 player.draw(c)
 player2.draw(c)
 //ai update 
 aiUpdate()
 drawBattleHud()
//game over
if(player.health <= 0 || player2.health <= 0){
        gameOver1 = true;
        
    }
     
if (gameOver1) {

    if (player2.health <= 0) {
        setTimeout(()=> window.location.href = "win.html",500)
        freeze(5)
        shake()
        
        if(selected_sprite === "olly"){
            localStorage.setItem("q2","true")
        }
        if(map === "sprite/morocco1.webP"){
            localStorage.setItem("q5","true")
        }
        if(selected_enemy === "shadow_archer"){
             localStorage.setItem("q8","true")
        }
        let q_9 = 0;
        if(map === "sprite/brazil1.webP"){
            q_9 += 1
            localStorage.setItem("q9",q_9)
        }
        return;
    }

    if (player.health <= 0) {
        setTimeout(()=> window.location.href = "lose.html",500)
        freeze(5)
        shake()
        return;
    }
}

}




//sprite selection

if(selected_sprite === "skello"){
   player.s_c(skello)
}
if(selected_sprite === "soldier1"){
    player.s_c(soldier)
}
if(selected_sprite === "olly"){
    player.s_c(olly)
}
if(selected_sprite === "red_bobo"){
    player.s_c(red_bobo)
}
if(selected_sprite === "bloody_goofy"){
    player.s_c(bloody_goofy)
}
if(selected_sprite === "slome"){
    player.s_c(slome)
}
if(selected_sprite === "shadow_archer"){
    player.s_c(shadow_archer)
}
if(selected_sprite === "lenor"){
    player.s_c(lenor)
}
if(selected_sprite === "ratta"){
    player.s_c(ratta)
}
if(selected_sprite === "dark_thief"){
    player.s_c(dark_thief)
}
// enemy selection

if(selected_enemy === "skello"){
   player2.s_e(skello)
}
if(selected_enemy === "soldier1"){
    player2.s_e(soldier)
}
if(selected_enemy === "olly"){
    player2.s_e(olly)
}
if(selected_enemy === "red_bobo"){
    player2.s_e(red_bobo)
}
if(selected_enemy === "bloody_goofy"){
    player2.s_e(bloody_goofy)
}if(selected_enemy === "slome"){
    player2.s_e(slome)
}
if(selected_enemy === "shadow_archer"){
    player2.s_e(shadow_archer)
}
if(selected_enemy === "lenor"){
    player2.s_e(lenor)
}
if(selected_enemy === "ratta"){
    player2.s_e(ratta)
}

setBattlePositions();

const playerMaxHealth = player.health;
const enemyMaxHealth = player2.health;

//canvad resize issue fixed 
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    ground_y = getGroundY();

    alignBothToGround();
});
 alignBothToGround();
animate()

//index html updated

const en = document.getElementById("en")

en.textContent = `Energy: ${energy2}`
const d_c = document.getElementById("display_c");
const characterImages = {
    skello: "skello-p.png",
    soldier1: "soldier_p.png",
    olly: "olly_p.png",
    red_bobo: "red_bobo-p.png",
    bloody_goofy: "bloody-goofy-p.png",
    slome: "sprite/slome-p.png",
    shadow_archer: "sprite/old-bob-p.png",
    lenor: "sprite/lenor-p.png",
    ratta: "sprite/ratta-p.png"
};
console.log("selected_sprite =", selected_sprite);
console.log("image path =", characterImages[selected_sprite]);
console.log("display_c =", d_c);
d_c.src = characterImages[selected_sprite] || characterImages.skello;
