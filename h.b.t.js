// h.b.t.js — Hoehe Breite Tiefe, )( ist die Paarung dazwischen
// )( heisst: Achse und Gegenteil schauen sich an, keins loescht das andere
export const HBT={
  H:50,B:50,T:50,          // Achsen
  q:50,d:50,f:50,          // Gegenteile
  paarung:"qbd",           // qbd: H-q B-d T-f | dqb: H-d B-q T-f
  editArt:"a",             // a: Gegenteil=100-Achse | b: frei gegeneinander
  fModus:"k",              // k: f ist Klemme | doppelt: f Achse und Klemme
};
export const paare=(s=HBT)=> s.paarung==="qbd"
  ? [["H",s.H,"q",s.q],["B",s.B,"d",s.d],["T",s.T,"f",s.f]]
  : [["H",s.H,"d",s.d],["B",s.B,"q",s.q],["T",s.T,"f",s.f]];
export function setzeAchse(s,name,wert){
  s[name]=Math.max(0,Math.min(100,wert));
  if(s.editArt==="a"){ const p=paare(s).find(p=>p[0]===name); if(p) s[p[2]]=100-s[name]; }
  return s;
}
export const klemme=(s,wert)=> s.fModus==="k" ? Math.min(wert,s.f) : wert; // f klemmt, wie 40 bei 2u
export const status=(s=HBT)=>({paare:paare(s),
  minister:paare(s).every(p=>Number.isFinite(p[1])&&Number.isFinite(p[3]))?"FEST":"WACKELT"});
// )( als Zeichen im Code: gegeneinander stellen, Balance zeigen
export const balance=(s=HBT)=>paare(s).map(([a,av,g,gv])=>`${a} ${av} )( ${g} ${gv} ~ ${av-gv}`);
