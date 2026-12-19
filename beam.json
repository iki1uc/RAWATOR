// beam.js — Beam ist Laser als Signal, 9-fach geteilt, kein neuer Laser
export async function BEAM_KERNEL(){
  const beam=await fetch("./beam.json").then(r=>r.json()).catch(()=>({}));
  const repos=["IO","OI","IX","XI","TP3","TP4","TP6","TP8","TP9","TP12",
    "markt","industry","econmy","epoche","CLOCK","TIME","NC.world","RAWATOR"];
  const ping=(repo,i)=>({repo,strahl:Math.floor(i/2)+1, // 18 repos, 9 Strahlen, je 2
    id:beam.id??"UNKNOWN",axis:beam.axis??"UNKNOWN",layer:beam.layer??"UNKNOWN",
    x4:beam.x4??"UNKNOWN",state:beam.state??"UNKNOWN",nc:beam.nc??"UNKNOWN",
    timestamp:Date.now()});
  const signals=repos.map(ping);
  const strahlen=Array.from({length:9},(_,s)=>signals.filter(x=>x.strahl===s+1));
  window.RAWATOR={wake:true,evo:"city",travel:"atlantis",beam:signals,strahlen};
  console.log("BEAM ACTIVE, 9 Strahlen, RAWATOR WAKING");
  return {signals,strahlen,minister:strahlen.every(s=>s.length===2)?"FEST":"WACKELT"};
}
