// HOLO.room.neu.js — ALT bleibt, Erweiterungen logisch dran
export const HOLO_ROOM={
  // ALT, unveraendert
  id:"HOLO-RAWATOR-81", frames:[], vital:0, pulse:0, aura:0, kraft:0, updated:0,
  // NEU: 81 = 9x9, jede Frame-Pos ist rechenbar
  grid:{breite:9,hoehe:9},
  pos(i){ return {x:i%9, y:Math.floor(i/9), achse:Math.floor(i/3)+1}; }, // Q1-Achse
  // NEU: Zeuge, nur anhaengen, nie delete
  log:[],
  zeuge(text){ this.log.push({t:Date.now(),text}); return this.log.length; },
  // NEU: Minister sagt nur
  status(){
    const ok=Array.isArray(this.frames)&&this.frames.length===81;
    return {id:this.id,frames:this.frames.length,soll:81,
      vital:this.vital,pulse:this.pulse,aura:this.aura,kraft:this.kraft,
      updated:this.updated,minister:ok?"FEST":"WACKELT"};
  },
  // NEU: Mitte der 81, Scalar
  mitte(){
    if(!this.frames.length) return 0;
    return this.frames.reduce((s,f)=>s+f.vital,0)/this.frames.length;
  }
};
