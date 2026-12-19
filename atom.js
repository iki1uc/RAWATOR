// atom.js — ALT bleibt, H O C dazu, weil molecule sie braucht
const zahl=(x)=>Number.isFinite(+x)?+x:0;
export const Atom={
  electron:-1, proton:+1, neutron:0,                 // ALT
  charge(state){                                      // ALT, mit Tor
    return Array.isArray(state)?state.reduce((a,b)=>a+zahl(b),0):0; },
  vital(p,v,i){ return (zahl(p)+zahl(v)+zahl(i))/3; },// ALT, kein NaN
  // NEU logisch: die drei Atome aus dem README
  H:{name:"H",proton:1,neutron:0,electron:1},
  O:{name:"O",proton:8,neutron:8,electron:8},
  C:{name:"C",proton:6,neutron:6,electron:6},
  ladung(atom){ return zahl(atom?.proton)-zahl(atom?.electron); }, // +1-1, neutral=0
  neutral(atom){ return this.ladung(atom)===0; },
  status(){ const alle=[this.H,this.O,this.C];
    return {atome:alle.map(a=>a.name),neutral:alle.every(a=>this.neutral(a)),
      minister:alle.every(a=>this.neutral(a))?"FEST":"WACKELT"}; }
};
