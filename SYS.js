// SYS.js — zu 9 gemacht, 9x ja: SYS3 IN, SYS6 CORE, SYS9 OUT
import { AXIOM } from "./axiom.js";
const ruf=(fn,...a)=>{ try{ return typeof fn==="function"?fn(...a):null; }catch{ return null; } };
window.SYS = window.SYS || {};              // Tor: SYS erst da machen, dann fuellen
window.SYS.AXIOM = {                        // ALT bleibt, zen dazu
  mana: ruf(AXIOM.MANA), aura: ruf(AXIOM.AURA),
  zen: ruf(AXIOM.ZEN), kraft: ruf(AXIOM.KRAFT)};
// 9x: drei Pipes, jede drei Plaetze, zusammen 9
window.SYS.pipe3 = window.SYS.pipe3 || [];  // IN
window.SYS.pipe6 = window.SYS.pipe6 || [];  // CORE, Gegenbewegung
window.SYS.pipe9 = window.SYS.pipe9 || [];  // OUT, Orbit, Stabilisierung
window.SYS.neun = () => [                   // 9 Plaetze, ehrlich DA oder UNKNOWN
  ...window.SYS.pipe3.slice(0,3), ...window.SYS.pipe6.slice(0,3),
  ...window.SYS.pipe9.slice(0,3)].concat(Array(9).fill("UNKNOWN")).slice(0,9);
window.SYS.status = () => {
  const neun = window.SYS.neun();
  const da = neun.filter(x=>x!=="UNKNOWN").length;
  return {da, soll:9, minister: da===9 ? "FEST" : "WACKELT",
          reihenfolge:["mana","aura","zen","kraft"]};
};
console.log("SYS → Axiome geladen (MANA, AURA, ZEN, KRAFT), SYS3-6-9 da");
export const SYS = window.SYS;
