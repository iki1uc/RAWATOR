// molecule.js — ALT bleibt, Ladung ehrlich neutral, Zustaende logisch
import { Atom } from "./atom.js";
const bau=(name,formel,atome,vital,zustaende)=>({
  name,formel,atoms:atome,
  charge:atome.reduce((s,a)=>s+Atom.ladung(Atom[a]),0), // echt: H+H+O = 0
  vital,zustaende,
  zustand(temp){ // nur logisch: kalt fest, mitte fluessig/gas, heiss gas
    if(temp<=zustaende.fest_bis) return "fest";
    if(temp>=zustaende.gas_ab) return "gas";
    return zustaende.mitte; }});
export const Molecule={
  H2O:()=>bau("Wasser","H2O",["H","H","O"],Atom.vital(1,1,1),
    {fest_bis:0,gas_ab:100,mitte:"fluessig",fest:"Eis",gas:"Dampf"}),
  O2:()=>bau("Sauerstoff","O2",["O","O"],Atom.vital(2,1,1),
    {fest_bis:-218,gas_ab:-183,mitte:"fluessig",fest:"fest",gas:"Gas"}),
  CO2:()=>bau("Kohlenstoffdioxid","CO2",["C","O","O"],Atom.vital(3,2,1),
    {fest_bis:-78,gas_ab:-78,mitte:"gas",fest:"Trockeneis",gas:"Gas"}),
  alle(){ return [this.H2O(),this.O2(),this.CO2()]; },
  status(){ const a=this.alle();
    return {substanzen:a.map(m=>m.formel),ladungen:a.map(m=>m.charge),
      minister:a.every(m=>m.charge===0)?"FEST":"WACKELT"}; }
};
