// rawator-81.js — 81 RAW-Frames, ALT bleibt, Pos dazu
export function RAWATOR_81(){
  const frames=[];
  for(let i=1;i<=81;i++){
    const x=(i-1)%9,y=Math.floor((i-1)/9);
    frames.push({id:`RAW-${i}`,pos:i,x,y,
      schicht:(x<8&&y<8)?"8-kern":"9-rand",
      type:"raw-frame",neutral:true,market3:true,conflict:false,
      payload:{},zustand:"SCHLAEFT",timestamp:Date.now()});
  }
  return frames;
}
export const RAWATOR_81_STATUS=(frames)=>({
  frames:frames.length,soll:81,
  kern:frames.filter(f=>f.schicht==="8-kern").length,
  rand:frames.filter(f=>f.schicht==="9-rand").length,
  minister:frames.length===81&&frames.every(f=>f.neutral&&!f.conflict)?"FEST":"WACKELT"});
