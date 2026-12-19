// RESPO.room.js — Reflex-Raum, uebernimmt sich maasgeblich selbst
import { HOLO_ROOM } from "./HOLO.room.js";
import { AXIOM } from "./axiom.js";
const ruf=(fn,...a)=>{ try{ return typeof fn==="function"?fn(...a):null; }catch{ return null; } };
const zahl=(x)=>Number.isFinite(+x)?+x:0;
export const RESPO_ROOM={
  // ALT, Namen bleiben
  pulse:()=>zahl(ruf(AXIOM.MANA)?.pulse?.() ?? HOLO_ROOM.pulse),
  field:()=>zahl(ruf(AXIOM.AURA)?.resonance?.() ?? HOLO_ROOM.aura),
  impact:()=>zahl(ruf(AXIOM.KRAFT)?.impulse?.() ?? HOLO_ROOM.kraft),
  holoPulse:()=>HOLO_ROOM.pulse, holoAura:()=>HOLO_ROOM.aura,
  holoKraft:()=>HOLO_ROOM.kraft, holoVital:()=>HOLO_ROOM.vital,
  holoFrames:()=>HOLO_ROOM.frames, updated:()=>HOLO_ROOM.updated,
  // NEU: selbst uebernehmen, maasgeblich
  zustand:{mana:0,aura:0,zen:0,kraft:0,vital:0,schritt:0},
  log:[],
  uebernimm(){ // liest selbst, mana zuerst, dann aura, zen, kraft
    const z=this.zustand;
    z.mana=zahl(HOLO_ROOM.pulse);            // mana kommt als pulse aus HOLO
    z.aura=zahl(HOLO_ROOM.aura);
    z.zen=zahl(HOLO_ROOM.zen ?? z.zen);      // zen bleibt, wenn HOLO keins hat
    z.kraft=zahl(HOLO_ROOM.kraft);
    z.vital=zahl(HOLO_ROOM.vital);
    z.schritt++;
    this.log.push({schritt:z.schritt,...z}); // Zeuge, nur anhaengen
    return this.status();
  },
  reflex(){ // reagiert selbst: mana speist aura, aura speist zen
    const z=this.zustand;
    z.aura+=z.mana*0.1; z.zen+=z.aura*0.01;
    return this.uebernimm();
  },
  status(){
    const frames=Array.isArray(HOLO_ROOM.frames)?HOLO_ROOM.frames.length:0;
    return {...this.zustand,frames,soll:81,
      minister:frames===81?"FEST":"WACKELT"};
  }
};
RESPO_ROOM.uebernimm(); // beim Laden schon selbst da, kein Warten
