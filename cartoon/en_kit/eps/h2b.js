const SH = [[0, "hook"], [2, "recap"], [3, "run"], [4, "engine"], [5, "gps"], [8, "drive"], [9, "back"], [11, "open"], [12, "voice"], [13, "choice"]];
const EPNAME = "THE THIRD DOOR · PART 2";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4;
  const lit = (k = 1) => { R.out3.visible = true; R.outL.intensity = 10 * k; };
  switch (n) {
    case "hook": put("you", 5, [OX - 1.2, 0, 2.4 - t / 60], { legs: "run", phase: t / 14, face: "scared", arms: "hang", look: -0.3 });
      return { light: NIGHT, cam: C([OX - 1.2, 2.1, 8.5], [OX - 1, 1.4, -1], 46, [OX - 1.2, 2, 7.5], null, 45), overlay: s(1) ? title("IT FOLLOWED\nYOU.", 250, 108, "#ff5a4a") : title("YOU RAN.", 250, 112) };
    case "recap": R.d3.position.x = CX + 1.5 + (t % 36 < 14 ? 0.025 * Math.sin(t * 2.4) : 0); return { light: flick(0.4), cam: camDoor(K), overlay: title("“IT'S ME,\nYOUR HOST.”", 250, 92, "#ffd86a") };
    case "run": put("you", 5, [OX - 0.5 - t / 40, 0, 2.5], { legs: "run", phase: t / 12, face: "scared", arms: "hang", prop: { kind: "key", hand: "r" } });
      return { light: NIGHT, cam: C([OX - 2, 1.9, 8.5], [OX - 2, 1.3, 1], 46, [OX - 2.4, 1.9, 7.8], null, 45) };
    case "engine": put("you", 5, [OX - 3.2, 0, 1.3], { face: "nervous", arms: "hang", look: -0.4 }); FX.push({ kind: "puff", pos: [OX - 4.6, 0.5, 0.6], size: 0.8, t: t / 30 });
      return { light: NIGHT, cam: C([OX - 2.8, 1.8, 7.5], [OX - 2.8, 1.1, 0.2], 44), overlay: title("VROOM.", 250, 110, "#ffd86a") };
    case "gps": return { cam: K.C([GX, 0, 9.6], [GX, 0, 0], 40, [GX, 0, 8.8], null, 39) };
    case "drive": return { light: NIGHT, cam: C([OX + 1.5, 1.1, 5.5], [OX - 2.6, 0.8, 0.2], 40, [OX + 0.8, 1.1, 4.6], null, 38), overlay: title("ONLY ONE ROAD", 250, 100) };
    case "back": { const k = X.smooth(X.span(t, 6, 30)); return { light: [NIGHT, IN, 0.25 * k], cam: camOut(K, 20, 15), overlay: title(s(10) ? "EVERY LIGHT\nIS ON" : "THE SAME CABIN", 250, 100, "#ffd86a") }; }
    case "open": lit(X.smooth(X.span(t, 4, 30))); return { light: [NIGHT, IN, 0.2], cam: C([OX + 1.6, 2, 6.5], [OX + 2.2, 1.4, -4], 44, [OX + 1.9, 1.9, 4.8], null, 42), overlay: title("WIDE OPEN", 250, 110, "#ff5a4a") };
    case "voice": lit(1 + 0.15 * Math.sin(t / 4)); return { light: [NIGHT, IN, 0.25], cam: C([OX + 2.1, 1.7, 3.6], [OX + 2.2, 1.3, -4], 40, null, null, 36), overlay: both(tag("FROM THE DOOR"), title("“YOU CAME\nBACK.”", 250, 104, "#ff5a4a")) };
    case "choice": lit(1); put("you", 5, [OX - 0.6, 0, 1.2], { face: s(15) ? "scared" : "think", arms: s(15) ? "shrug" : "chin", look: 0.6 });
      return { light: [NIGHT, IN, 0.2], cam: camOut(K, 13, 12), overlay: choice(K, "WALK THROUGH THE DOOR", "WAIT FOR SUNRISE", 13, 14, 15) };
  }
}
