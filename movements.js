import{entity} from "./entity.js"
;
import{punchSound1,runSound1,shieldSound1} from "./bgSounds.js"
import{c,player,player2,canvas,health_box_2_width,health_box_2_height,health_box_1_width,health_box_1_height,total_dealt,total_taken,ground_y} from "./main.js"
import { shake,freeze } from "./main.js";
export let added_energy = 0;
export let comboHit =0;
let dealt = Number(localStorage.getItem("total_dealt")) || 0;
let wins= Number(localStorage.getItem("total_win")) || 0;
const mobile =navigator.maxTouchPoints > 0 || window.matchMedia("(pointer: coarse)").matches;
let scoreSaved = false;
export let spam =0;
const knockback = 0.5;
let energy3 = Number(localStorage.getItem("energy")) || 0
export let timer_attack = 0
let spamResetTimer = 0;
export function update_timer() {
    timer_attack++
    if (spam > 0) {
        spamResetTimer++;
        if (spamResetTimer >= 60) {
            spam = 0;
            spamResetTimer = 0;
        }
    }
}
window.addEventListener('keydown',(e)=>{
    if (!player || !player2) return;

    let key = e.code
    
    if(key === "KeyD" || key === "ArrowRight"){
        player.facing = "right"
        player.status ="run"
        runSound1()
        player.position.x += player.speed
        player.animation_status = "run"
    }
    if(key === "KeyA" || key === "ArrowLeft"){
        player.status ="run";
        player.facing = "left"
        runSound1()
        player.position.x -= player.speed
        player.animation_status = "run"
        
    }
    
    if(key==="KeyJ" && key==="KeyK"){
         player.Issave = true;
         player.animation_status = "shield"
         shieldSound1()
    }
    if(key==="KeyK" && key==="KeyJ"){
         player.Issave = true;
         player.animation_status = "shield"
         shieldSound1()
    }
    if(key === "KeyJ" && !player.Issave){
        if (!player || !player2) return;
        player.status ="punch"
        
        let distance = Math.abs(player.position.x - player2.position.x)
        const hitbox = player2.drawWidth || player2.spriteWidth+2 ;
        if(!player2.Issave){
          if(distance <= hitbox && spam <= 4){
            if(Math.floor(Math.random() * 10) > 6 && timer_attack > 12){
                                spam++
                                spamResetTimer = 0;
                player2.health -= player.damage
                player.status = "attack_completed"
                comboHit +=1
                freeze(3)
                timer_attack = 0;
                punchSound1()
                shake()
                if (player2.position.x > player.position.x) {
                    
                player2.position.x += knockback;
                 } else {
                    
                player2.position.x -= knockback;
                 }
                 if (Math.random() < 0.5) {
                  player2.status = "shield";
                 player2.Issave = true;
                 }
                player2.animation_status = "hurt"
            dealt += player.damage
            localStorage.setItem("total_dealt",dealt)
            
            }
            
        }
        if(player.health <= 0 ){
            player.health = 0;
        }
        if(player2.health <= 0){
            player2.health = 0;
        }
        }
       
       player.animation_status = "punch"
    }
    if(player2.health <= 0 && !scoreSaved){
                wins += 1;
                let strongerStats = 0;
                if (player2.speed > player.speed) strongerStats += 1;
                if (player2.damage > player.damage) strongerStats += 1;

                if (strongerStats === 2) {
                    energy3 += 30;
                    added_energy += 30;
                } else if (strongerStats === 1) {
                    energy3 += 20;
                    added_energy += 20;
                } else {
                    energy3 += 10;
                    added_energy += 10;
                }

              
               localStorage.setItem("energy", energy3);
                
                scoreSaved = true;
                localStorage.setItem("total_win",wins)
            }
    if(key === "KeyK"){
     player.Issave = true;
     player.animation_status = "shield"
     shieldSound1()
    } 
     
    
    
    //wall collusion detection for player
    if (player.position.x > canvas.width - 20 ) {
    player.position.x = canvas.width - 20;
    
}   if(player.position.x < 0){
    player.position.x = 0;
    
   
}
   // wall collusion detection for player2
   if (player2.position.x > canvas.width - 20 ) {
    player2.position.x = canvas.width - 20;
    
}   if(player2.position.x < 0){
    player2.position.x = 0;
   
}
   
})
window.addEventListener("keyup", (e) => {
    if (e.code === "KeyK") {
        player.Issave = false;
        player.animation_status = "idle";
    }
    if (e.code === "KeyA" || e.code === "KeyD" || e.code === "ArrowLeft" || e.code === "ArrowRight") {
        player.animation_status = "idle";
    }
});
// mobile controls
const mobileControls = document.getElementById("mobile-controls");

function mobileKey(code, type) {
    window.dispatchEvent(new KeyboardEvent(type, { code }));
}

function bindMobileButton(id, code, repeat = false) {
    const button = document.getElementById(id);
    if (!button) return;

    let timer;
    const release = (event) => {
        event.preventDefault();
        clearInterval(timer);
        mobileKey(code, "keyup");
    };

    button.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        mobileKey(code, "keydown");
        if (repeat) timer = setInterval(() => mobileKey(code, "keydown"), 16);
    });
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
}

bindMobileButton("left", "ArrowLeft", true);
bindMobileButton("right", "ArrowRight", true);
bindMobileButton("shield", "KeyK");
bindMobileButton("punch", "KeyJ");

addEventListener("touchstart",()=>{
    if(mobile){
    mobileControls.style.display="flex";
    if (screen.orientation?.lock) {
        screen.orientation.lock("landscape").catch(() => {});
    }
     const groundLine = ground_y;
     player.position.y = groundLine - player.drawHeight;
     player2.position.y = groundLine - player2.drawHeight;
}
})




