// ° steigt, Blitz schlägt, Karussell dreht 1 Schritt
const whirlwind=(el)=>{let dreh=0,grad=0;
  return ()=>{dreh=(dreh+40)%360;grad+=40;
    el.style.setProperty("--dreh",dreh+"deg");
    el.style.setProperty("--grad",grad%360);
    return {dreh,grad,mitte:41};};};
