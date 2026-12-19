# ° steigt, Donner rollt nach, Bezug zu allen Konstellationen
def whirlwind(dreh=0,grad=0):
    dreh=(dreh+40)%360; grad+=40
    return {"dreh":dreh,"grad":grad,"mitte":41,
            "element":"atom" if grad%80 else "licht",
            "gegenkraft":"schatten" if dreh>180 else "energie"}
