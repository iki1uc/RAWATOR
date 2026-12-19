// axiom.js — MANA AURA ZEN KRAFT, erst mana
const zahl=(x,d)=>Number.isFinite(+x)?+x:d;
const fest=(schritt,spanne)=>1-spanne/2+((schritt*37)%100)/100*spanne; // fest statt Zufall
let schritt=0;
export const AXIOM={
  MANA(flow=1){ flow=zahl(flow,1); return {id:"AXIOM-MANA",type:"energy",flow,wert:flow,
    pulse(){ return this.flow*fest(++schritt,0.10); }}; },
  AURA(radius=3){ radius=zahl(radius,3); return {id:"AXIOM-AURA",type:"field",radius,wert:radius,
    resonance(){ return this.radius*fest(++schritt,0.15); }}; },
  ZEN(still=1){ still=zahl(still,1); return {id:"AXIOM-ZEN",type:"still",still,wert:still,
    ruhe(){ return this.still*fest(++schritt,0.05); }}; },   // NEU: zen war ueberall versprochen
  KRAFT(force=1){ force=zahl(force,1); return {id:"AXIOM-KRAFT",type:"impact",force,wert:force,
    impulse(){ return this.force*fest(++schritt,0.30); }}; },
  reihenfolge:["mana","aura","zen","kraft"],
  status(){ return {reihenfolge:this.reihenfolge,minister:"FEST"}; }
};
