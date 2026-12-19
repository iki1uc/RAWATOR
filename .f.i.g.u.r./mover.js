// mover.js · einer für alle 3, Stil entscheidet
const mover=(stil,x,y,grad)=>({
  anime:       `👁️ CPU x${x} y${y} °${grad} Takt scharf`,
  karikatur:   `🤪 GPU x${x} y${y} °${grad} Bild groß`,
  strichmann:  `🚶 RAM x${x} y${y} °${grad} Linie läuft`
}[stil]);
