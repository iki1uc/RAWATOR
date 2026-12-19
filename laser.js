// laser.js — hoeher als beam: beam strahlt breit, laser drueckt gebuendelt
import { BEAM_KERNEL } from "./beam.js";
export async function LASER(){
  const laser=await fetch("./laser.json").then(r=>r.json()).catch(()=>({}));
  const {strahlen}=await BEAM_KERNEL();          // erst beam, dann laser
  const punkt=strahlen.flat();                   // 9 Strahlen, 18 Signale, 1 Punkt
  const druck=punkt.length;                      // Druck = wie viel auf einem Punkt liegt
  window.RAWATOR={...(window.RAWATOR||{}),laser:{...laser,punkt,druck}};
  console.log("LASER DRUECKT, 9 Strahlen auf 1 Punkt, Druck",druck);
  return {punkt,druck,soll:18,minister:druck===18?"FEST":"WACKELT"};
}
