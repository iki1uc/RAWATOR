// loch.js · 3 Move, Zonen, rein raus
const ZONEN=[[81,"AUSSEN"],[66,"ORBIT"],[41,"HORIZONT"],[9,"INNEN"],[0,"KERN 000"]];
const zone=r=>ZONEN.find(([g])=>r>=g)[1];
const move={
  takt: r=>`👁️ TAKT MOVE r${r} ${zone(r)} Zeit ${r<=41?"fast HALT":"läuft"}`,
  bild: r=>`🤪 BILD MOVE r${r} ${zone(r)} Licht ${r<=41?"Ring Schatten":"gerade"}`,
  linie:r=>`🚶 LINIE MOVE r${r} ${zone(r)} Weg ${r<=41?"rein, Zeuge raus":"rein und raus"}`
};
let r=81;
const rein=()=>{r=Math.max(0,r-9); return [move.takt(r),move.bild(r),move.linie(r)];};
const raus=()=>{r=Math.min(81,r+9); return "Zeuge raus → r"+r+" "+zone(r);}; // nur Zeuge
