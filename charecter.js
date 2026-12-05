;
import{entity} from "./entity.js"
 let ground_y = 325
export const soldier = {
    speed: 3,
    damage:15,
    sprite: "Soldier.png",

    spriteWidth: 100,
    spriteHeight: 100,
    drawWidth: 250,
    drawHeight: 250,
    health:100,
    aspeed:5,
    ground_offset: 33,
    anger_level: 7,
    animations: {
        idle: {
            row: 0, 
            frames: 6
        },
        run: {
            row: 1,
            frames: 8
        },
        punch: {
            row: 2,
            frames: 6
        },
        attack2: {
            row: 3,
            frames: 6
        },
        hurt: {
            row: 4,
            frames: 4
        },
        death: {
            row: 5,
            frames: 6
        },
        shield:{
            row:null,
            frames:null
        }
    }
};
    

export const skello = {
    speed:6,
    damage:15,
    sprite:"skello.png",
    spriteHeight :64,
    spriteWidth:64,
    drawWidth : 250,
    drawHeight : 250,
    health:100,
    aspeed:5,
    ground_offset: 0,
    anger_level: 8,
    animations: {
        idle: {
            row: 0,
            frames: 11
        },
        run: {
            row: 1,
            frames: 8
        },
        punch2: {
            row: 2,
            frames: 10
        },
        punch: {
            row: 3,
            frames: 12
        },
        shield: {
            row: 4,
            frames: 2
        },
        death: {
            row: 5,
            frames: 6
        },
       hurt:{
        row:null,
        frames:null
       }
    }
};
export const olly = {
    speed: 2.5,
    damage:8,
    sprite: "OLLY.png",
    
    spriteWidth: 100,
    spriteHeight: 100,
    drawWidth: 250,
    drawHeight: 250,
    health:100,
    aspeed:5,
    ground_offset: 33,
    anger_level: 5,
    animations: {
        idle: {
            row: 0,
            frames: 6
        },
        run: {
            row: 1,
            frames: 8
        },
        punch2: {
            row: 2,
            frames: 6
        },
        punch: {
            row: 3,
            frames: 6
        },
        hurt: {
            row: 4,
            frames: 4
        },
        death: {
            row: 5,
            frames: 6
        },
        shield:{
            row:null,
            frames:null
        }
    }
};
export const red_bobo = {
    speed: 6,
    damage:16,
    sprite: "red_bobo.png",

    spriteWidth: 100,
    spriteHeight: 100,
    drawWidth: 250,
    drawHeight: 250,
    health:100,
    aspeed:5,
    ground_offset: 33,
    anger_level: 9,
    animations: {
        idle: {
            row: 0,
            frames: 6
        },
        run: {
            row: 1,
            frames: 8
        },
       
        punch: {
            row: 3,
            frames: 6
        },
        hurt: {
            row: 4,
            frames: 4
        },
        death: {
            row: 5,
            frames: 6
        },
        shield:{
            row:2,
            frames:7
        }
    }
};
export const bloody_goofy = {
    speed: 2.5,
    damage:14,
    sprite: "bloody goofy.png",

    spriteWidth: 100,
    spriteHeight: 100,
    drawWidth: 250,
    drawHeight: 250,
    health:104,
    aspeed:5,
    ground_offset: 33,
    anger_level: 7.5,
    animations: {
        idle: {
            row: 0,
            frames: 6
        },
        run: {
            row: 1,
            frames: 8
        },
       
        punch1: {
            row: null,
            frames: null
        },
        punch:{
            row:3,
            frames:8,
        },
        hurt: {
            row: 4,
            frames: 4
        },
        death: {
            row: 5,
            frames: 4
        },
        shield:{
            row:2,
            frames:8
        }
    }
};


export const lenor= {
    speed: 4,
    damage:10,
    sprite: "sprite/lenor.png",

    spriteWidth: 32,
    spriteHeight: 32,
    drawWidth: 100,
    drawHeight: 100,
    health:98,
    aspeed:9,
    ground_offset: -60,
    anger_level: 7,
    animations: {
        idle: {
            row: 0,
            frames: 2
        },
        run: {
            row: 3,
            frames: 8
        },
       
        punch1: {
            row: 3,
            frames: 7
        },
        punch:{
            row:8,
            frames:8,
        },
        hurt: {
            row: 2,
            frames: 2
        },
        death: {
            row: 7,
            frames: 8,
        },
        shield:{
            row:4,
            frames:6
        }
    }
};

export const shadow_archer= {
    speed: 3,
    damage:14,
    sprite: "sprite/shadow_archer.png",

    spriteWidth: 64,
    spriteHeight: 64,
    drawWidth: 150,
    drawHeight: 150,
    health:100,
    aspeed:8,
    ground_offset: -60,
    anger_level:7.5,
    animations: {
        idle: {
            row: 0,
            frames: 5
        },
        run: {
            row: 2,
            frames: 8
        },
       
        punch1: {
            row: null,
            frames: null
        },
        punch:{
            row:1,
            frames:11,
        },
        hurt: {
            row: 3,
            frames: 5
        },
        death: {
            row: 4,
            frames: 6,
        },
        shield:{
            row:0,
            frames:5,
        }
    }
};
export const slome= {
    speed: 3.7,
    damage:13.9,
    sprite: "sprite/slome.png",

    spriteWidth: 96,
    spriteHeight: 64,
    drawWidth: 250,
    drawHeight: 250,
    health:100,
    aspeed:7,
    ground_offset:0,
    anger_level: 7.9,
    animations: {
        idle: {
            row: 0,
            frames: 10
        },
        run: {
            row: 1,
            frames: 10
        },
       
        punch1: {
            row: null,
            frames: null
        },
        punch:{
            row:4,
            frames:9,
        },
        hurt: {
            row: 5,
            frames: 2
        },
        death: {
            row: 6,
            frames: 6,
        },
        shield:{
            row:2,
            frames:10,
        }
    }
};
export const ratta= {
    speed: 4,
    damage:16,
    sprite: "sprite/ratta.png",

    spriteWidth: 64,
    spriteHeight: 64,
    drawWidth: 250,
    drawHeight: 250,
    health:100,
    aspeed:9,
    ground_offset: 0,
    anger_level:8,
    animations: {
    idle: {
        row: 0,
        frames: 10
    },

    run: {
        row: 1,
        frames: 3
    },

    punch1: {
        row: null,
        frames: null
    },

    punch: {
        row: 4,
        frames: 9
    },

    shield: {
        row: 3,
        frames: 3
    },

    hurt: {
        row: 5,
        frames: 2
    },

    death: {
        row: 6,
        frames: 6
    }
}
};
export const purple_snap= {
    speed: 4,
    damage:19,
    sprite: "purple snap.png",

    spriteWidth: 32,
    spriteHeight: 32,
    drawWidth: 250,
    drawHeight: 250,
    health:106,
    aspeed:10,
    ground_offset: 0,
    animations: {
        idle: {
            row: 0,
            frames: 6
        },
        run: {
            row: 2,
            frames: 6
        },
       
        punch1: {
            row: 5,
            frames: 7
        },
        punch:{
            row:6,
            frames:7,
        },
        hurt: {
            row: 10,
            frames: 4
        },
        death: {
            row: 11,
            frames: 8,
        },
        shield:{
            row:8,
            frames:6
        }
    }
};
export const dark_thief = {
    speed: 4,
    damage: 20,
    sprite: "sprite/dark thief.png",

    spriteWidth: 32,
    spriteHeight: 32,
    drawWidth: 64,
    drawHeight: 64,
    health: 106,
    aspeed: 15,
    ground_offset: 0,

    animations: {
        idle: {
            row: 0,
            frames: 8
        },

        run: {
            row: 1,
            frames: 8
        },

        punch: {
            row: 2,
            frames: 6
        },

        punch1: {
            row: null,
            frames: 0
        },

        death: {
            row: 3,
            frames: 4
        },

        hurt: {
            row: 4,
            frames: 4
        },

        shield: {
            row: null,
            frames: 0
        }
    }
};
export const rocco = {
    speed: 4,
    damage: 19,
    sprite: "sprite/rocco.png",

    spriteWidth: 16,
    spriteHeight: 32,
    drawWidth: 50,
    drawHeight: 50,
    health: 106,
    aspeed: 10,
    ground_offset: 33,

    animations: {
        idle: {
            row: 0,
            frames: 10
        },

        run: {
            row: 2,
            frames: 6
        },

        punch1: {
            row: 8,
            frames: 7
        },

        punch: {
            row: 9,
            frames: 8
        },

        shield: {
            row: 18,
            frames: 6
        },

        hurt: {
            row: 22,
            frames: 4
        },

        death: {
            row: 29,
            frames: 9
        }
    }
};