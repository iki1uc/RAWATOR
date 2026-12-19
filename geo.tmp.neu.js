// geo.tmp.neu.js — Entkorrektoren ausfahren, McFly wach, Dornroeschen schlaeft
export const slots=Array.from({length:81},(_,i)=>({
  pos:i+1,x:i%9,y:Math.floor(i/9),
  schicht:(i%9<8&&Math.floor(i/9)<8)?"8-kern":"9-rand",
  bezug:null,zustand:"SCHLAEFT",waehlbar:true})); // Dornroeschen: tmp frei, UNKNOWN

// McFly: Zeit ist Schritt, vor und zurueck, fest statt Zufall
export const mcfly={schritt:0,
  vor(){ return waehle(++this.schritt); },
  zurueck(){ return waehle(--this.schritt); }};
export const waehle=(schritt)=>((schritt*37)%81+81)%81+1;

// Entkorrektor ausfahren: prueft jeden Platz, falsch bleibt Zeuge
export function entkorrektor(slots){
  return slots.map(s=>{
    const real=!!s.bezug&&String(s.bezug).includes("/");
    return [s.pos,s.bezug||"leer",real?"DA, realer Bezug":"UNKNOWN, schlaeft weiter",real?1:0];
  });
}
// Aufwecken: nur mit realem Bezug, sonst schlaeft Dornroeschen weiter
export function wecke(slots,pos,bezug){
  if(!bezug||!String(bezug).includes("/")) return "WACKELT, schlaeft weiter";
  const s=slots[pos-1]; s.bezug=bezug; s.zustand="WACH, DA";
  return "FEST, wach: "+pos+" "+bezug;
}
export const minister=(slots)=>{
  const wach=slots.filter(s=>s.zustand.startsWith("WACH")).length;
  return {wach,schlaeft:81-wach,soll:81,minister:wach===81?"FEST":"WACKELT"};
};
