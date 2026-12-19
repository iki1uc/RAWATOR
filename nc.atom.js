// nc.atom.js — NC Atom Universum, ALT bleibt
import { Molecule } from "./molecule.js";
export function NC_ATOM_UNIVERSE(temp=20){
  const water=Molecule.H2O(), oxygen=Molecule.O2(), co2=Molecule.CO2();
  const mix=[water,oxygen,co2];
  return {water,oxygen,co2,mix,timestamp:Date.now(),temp,
    zustaende:mix.map(m=>({formel:m.formel,zustand:m.zustand(temp)})),
    ladungGesamt:mix.reduce((s,m)=>s+m.charge,0),
    vitalMix:mix.reduce((s,m)=>s+m.vital,0)/mix.length,
    minister:mix.every(m=>m.charge===0)?"FEST":"WACKELT"};
}
