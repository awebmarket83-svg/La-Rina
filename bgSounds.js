
;
export const larina_1 = new Audio("./montagem_celestial.mp3")
larina_1.loop = true
larina_1.volume = 0.3;
const a_punch =  new Audio("punchSound1.mp3")
const a_walk = new Audio("runSound1.mp3")
const shield1 = new Audio("shield-sound1.mp3")
a_punch.volume = 1
shield1.volume = 1

  larina_1.play()
  

export function punchSound1(){
  a_punch.play()
}
export function runSound1(){
  a_walk.play()
}
export function shieldSound1(){
  shield1.play()
}
export function setMuted(muted) {
    larina_1.muted = muted;
    a_punch.muted = muted;
    a_walk.muted = muted;
    shield1.muted = muted;
}


    

    larina_1.play();
