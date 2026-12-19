// HOLO.engine.neu.js — entkorrigiert, API gleich: init / update / get
import { HOLO_ROOM } from "./HOLO.room.js";
const zahl=(x)=>Number.isFinite(+x)?+x:0;              // kein NaN ins System
const jitter=(i,spanne)=>1-spanne/2+((i*37)%100)/100*spanne; // fest statt Zufall, wiederholbar
export const HOLO_ENGINE={
  init(){
    HOLO_ROOM.frames=Array.from({length:81},(_,k)=>({
      id:`HOLO-${k+1}`,vital:0,pulse:0,aura:0,kraft:0}));
    return HOLO_ROOM.frames.length;                   // 81, pruefbar statt nur console.log
  },
  update(data={}){
    if(!Array.isArray(HOLO_ROOM.frames)||HOLO_ROOM.frames.length!==81) this.init();
    const vital=zahl(data.vital), pulse=zahl(data.mana ?? data.pulse),
          aura=zahl(data.aura), kraft=zahl(data.kraft);
    Object.assign(HOLO_ROOM,{vital,pulse,aura,kraft,updated:Date.now()});
    HOLO_ROOM.frames.forEach((f,i)=>{
      f.vital=vital*jitter(i,0.10);
      f.pulse=pulse*jitter(i,0.20);
      f.aura =aura *jitter(i,0.15);
      f.kraft=kraft*jitter(i,0.30);
    });
    return HOLO_ROOM;
  },
  get(){ return HOLO_ROOM; }
};
