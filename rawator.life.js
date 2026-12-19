// rawator-life.js — Name im Gebrauch mit Bindestrich, RAWATOR_LIFE echt
import { AXIOM } from "./axiom.js";
import { HOLO_ENGINE } from "./HOLO.engine.js";
import { HOLO_ROOM } from "./HOLO.room.js";
const mana=AXIOM.MANA(),aura=AXIOM.AURA(),zen=AXIOM.ZEN(),kraft=AXIOM.KRAFT();
export const RAWATOR_LIFE={
  vital:0,hologramm:null,
  init(){ HOLO_ENGINE.init(); this.hologramm=HOLO_ROOM; return this.status(); },
  update(){ // mana zuerst, dann aura, zen, kraft
    const m=mana.pulse(),a=aura.resonance(),z=zen.ruhe(),k=kraft.impulse();
    this.vital=(m+a+z+k)/4;
    HOLO_ENGINE.update({vital:this.vital,mana:m,aura:a,zen:z,kraft:k});
    this.hologramm=HOLO_ROOM;
    return this.status();
  },
  status(){ return {vital:this.vital,frames:HOLO_ROOM.frames?.length??0,soll:81,
    minister:HOLO_ROOM.frames?.length===81?"FEST":"WACKELT"}; },
  hologramProof(){ const f=HOLO_ROOM.frames||[];
    return {frames:f.length,ids:f.map(x=>x.id),
      minister:f.length===81?"FEST":"WACKELT"}; },
  editor:{ // aus README, jetzt echt
    edit(id,value){ const f=HOLO_ROOM.frames?.find(x=>x.id===id);
      if(!f) return "WACKELT"; f.vital=value; return "FEST"; },
    shuffle(step,move){ return {step,move,minister:"WACKELT, UNKNOWN bis Shuffle-Regel da"}; },
    reset(){ return RAWATOR_LIFE.init(); } }
};
