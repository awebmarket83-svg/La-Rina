import { player, player2, canvas,shake,freeze } from "./main.js";
import { punchSound1, runSound1,shieldSound1 } from "./bgSounds.js";
;
import { comboHit } from "./movements.js";
let taken = Number(localStorage.getItem("total_taken")) || 0;
let  deaths= Number(localStorage.getItem("total_lose")) || 0;
let timer = 0;
let scoreSaved = false;
const knockback = 0.5;
let energy3 = Number(localStorage.getItem("energy")) || 0;
export function aiUpdate() {
    if (!player || !player2) return;
    if (player2.animation_status === "punch") return;

    timer++;

    const LEFT_LIMIT = 50;
    const RIGHT_LIMIT = canvas.width - player2.drawWidth;

    let position1 = player.position.x;
    let position2 = player2.position.x;
    let distance = Math.abs(position1 - position2);

    if (position1 > position2) {
        distance = position1 - position2;
    } else {
        distance = position2 - position1;
    }

    let anger = player2.anger_level;
    let chaseDistance = 25;
    let attackDistance = player.spriteWidth -20;
    let attackDelay = 15;
    let attackChance = 0.6;
    let chaseSpeed = player2.speed;
    let damageBonus = 0;

    if(anger > 7) {
        chaseDistance = 30;
        attackDistance = player.spriteWidth -20;
        attackDelay = 12;
        attackChance = 0.8;
        chaseSpeed = player2.speed + 1;
        damageBonus = 4;
    }else if(anger < 5) {
        chaseDistance = 20;
        attackDistance = player.spriteWidth - 20;
        attackDelay = 18;
        attackChance = 0.4;
        chaseSpeed = player2.speed - 1;
        damageBonus = 0;
    }

    if (player2.health < 10 && anger < 6) {
        player2.status = "runaway";
        player2.animation_status = "run";
        runSound1();
    } else if (distance > chaseDistance) {
        player2.status = "chase";
        player2.animation_status = "run";
        runSound1();
    } else if (distance > attackDistance) {
        player2.status = "attack";
    } else if (player.status === "attack_completed" && Math.random() < 0.35) {
        player2.status = "shield";
    } else {
        player2.status = "attack";
    }

    if (comboHit >= 3) {
        player2.status = "attack";
    }

    if (player2.status === "chase") {
        if (position1 > position2) {
            player2.position.x += chaseSpeed;
            player2.facing = "right";
        } else {
            player2.position.x -= chaseSpeed;
            player2.facing = "left";
        }
    }

    if (distance < 25) {
        timer += 2;
    }

    if (player2.status === "attack") {
        if (position1 > position2) {
            player2.facing = "right";
        } else {
            player2.facing = "left";
        }

        if (!player.Issave) {
            if (timer > attackDelay) {
                if (Math.random() < attackChance) {
                    let hitDamage = player2.damage + damageBonus;

                    punchSound1();
                    player2.animation_status = "punch";
                    freeze(5);
                    player.health -= hitDamage;
                    shake();
                    player.animation_status = "hurt";
                    taken += hitDamage;
                    localStorage.setItem("total_taken", taken);

                    if (player.position.x > player2.position.x) {
                        player.position.x += knockback;
                    } else {
                        player.position.x -= knockback;
                    }

                    if (player.position.x > player2.position.x) {
                        player2.position.x -= 15;
                    } else {
                        player2.position.x += 15;
                    }

                    if (player.health < 0) {
                        player.health = 0;
                    }

                    timer = 0;
                }
            }
        }

        if (distance <= 37) {
            player2.Issave = true;
        } else {
            player2.Issave = false;
        }
    }

    if (player.health <= 0 && !scoreSaved) {
        deaths += 1;
        energy3 -= 5;
        localStorage.setItem("energy", energy3);
        localStorage.setItem("total_lose", deaths);
        scoreSaved = true;
    }

    if (player2.status === "runaway") {
        if (distance <= 30) {
            if (!player.Issave) {
                if (timer > 20) {
                    if (Math.random() < 0.7) {
                        punchSound1();
                        player.health -= player2.damage;
                        freeze(5);
                        shake();
                        player.animation_status = "hurt";
                        player2.animation_status = "punch";

                        if (player.health <= 0 && !scoreSaved) {
                            deaths += 1;
                            energy3 -= 5;
                            localStorage.setItem("energy", energy3);
                            localStorage.setItem("total_lose", deaths);
                            scoreSaved = true;
                        }
                    }
                    timer = 0;
                }
            }
        }

        if (position1 > position2) {
            if (player2.position.x > LEFT_LIMIT) {
                player2.position.x -= player.speed + 2;
                player2.facing = "left";
            }
        } else {
            if (player2.position.x < RIGHT_LIMIT) {
                player2.position.x += player.speed + 2;
                player2.facing = "right";
            }
        }

        if (player2.position.x <= LEFT_LIMIT) {
            player2.position.x = LEFT_LIMIT;
            player2.animation_status = "idle";
            player2.facing = "right";
        }

        if (player2.position.x >= RIGHT_LIMIT) {
            player2.position.x = RIGHT_LIMIT;
            player2.animation_status = "idle";
            player2.facing = "left";
        }
    }

    if (player2.status === "shield") {
        if (position1 > position2) {
            player2.facing = "right";
        } else {
            player2.facing = "left";
        }

        player2.Issave = true;
        player2.animation_status = "shield";
        shieldSound1();
    } else {
        player2.Issave = false;
    }
}