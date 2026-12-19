// q.d.f.js — Gegenteile, Gegenstueck zu h.b.t.js, )( dazwischen
export const QDF={
  q:50,d:50,f:50,           // Gegenteile zu H B T
  paarung:"qbd",            // qbd: q-H d-B f-T | dqb: d-H q-B f-T
  editArt:"a",              // a: Achse=100-Gegenteil | b: frei gegeneinander
  fModus:"k",               // k: f Klemme | doppelt: f Achse und Klemme
};
export const paare=(s=QDF,hbt={H:50,B:50,T:50})=> s.paarung==="qbd"
  ? [["q",s.q,"H",hbt.H],["d",s.d,"B",hbt.B],["f",s.f,"T",hbt.T]]
  : [["d",s.d,"H",hbt.H],["q",s.q,"B",hbt.B],["f",s.f,"T",hbt.T]];
export function setzeGegenteil(s,name,wert,hbt){
  s[name]=Math.max(0,Math.min(100,wert));
  if(s.editArt==="a"&&hbt){ const p=paare(s,hbt).find(p=>p[0]===name); if(p) hbt[p[2]]=100-s[name]; }
  return s;
}
export const klemme=(s,wert)=>Math.min(wert,s.f); // f deckelt immer, wie 40 bei 2u
export const balance=(s=QDF,hbt)=>paare(s,hbt).map(([g,gv,a,av])=>`${g} ${gv} )( ${a} ${av} ~ ${gv-av}`);
export const status=(s=QDF,hbt)=>({paare:paare(s,hbt),
  minister:paare(s,hbt).every(p=>Number.isFinite(p[1])&&Number.isFinite(p[3]))?"FEST":"WACKELT"});
