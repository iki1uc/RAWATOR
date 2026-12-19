// NC.room.neu.js — ALT bleibt, mana zuerst
import { AXIOM } from "./axiom.js";
const ruf=(fn,x,ersatz)=>{ try{ return typeof fn==="function"?fn(x):ersatz; }catch{ return ersatz; } };
export const NC_ROOM={
  // ALT
  orbit:{}, station:{}, korridor:{},
  engine:{
    mana:  ruf(AXIOM.MANA,1.2,1.2),   // 1. MANA zuerst
    aura:  ruf(AXIOM.AURA,4,4),       // 2. AURA danach
    zen:   ruf(AXIOM.ZEN,1,1),        // 3. ZEN, wenn Axiom es hat, sonst ehrlich 1
    kraft: ruf(AXIOM.KRAFT,1.5,1.5)
  },
  autopilot:{}, prefetch:{}, stabilize:{},
  // NEU logisch
  reihenfolge:["mana","aura","zen","kraft"],
  status(){
    const e=this.engine;
    const ok=[e.mana,e.aura,e.zen,e.kraft].every(Number.isFinite);
    return {...e,reihenfolge:this.reihenfolge,minister:ok?"FEST":"WACKELT"};
  },
  // mana speist aura, aura speist zen: ein Schritt, eine Richtung
  schritt(){
    const e=this.engine;
    e.aura += e.mana*0.1;
    e.zen  += e.aura*0.01;
    return this.status();
  }
};
