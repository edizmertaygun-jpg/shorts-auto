const SH = [[0, "hook"], [2, "recap"], [3, "dark"], [5, "late"], [7, "shake"], [8, "pass"], [10, "warn"], [12, "steps"], [14, "choice"]];
const EPNAME = "THE WRONG SUITCASE · PART 2";
function EP(n, K) {
  const { t, f, put, C, shake, FX, X } = K, s = (i) => f >= meta.anchors[i] - 4, P = [GX - 0.9, 0, 1.6], W = [GX + 0.6, 0, 0.8];
  const woman = (o = {}) => put("woman", 3, W, { face: "neutral", arms: "hang", look: -0.5, ...o });
  switch (n) {
    case "hook": put("you", 7, [GX - 1.5 + Math.min(t, 50) / 60, 0, 1.6], { legs: t < 50 ? "walk" : "stand", phase: t / 16, face: "nervous", arms: "holdR", prop: BAG, look: 0.6 });
      return { light: GATE, cam: camWide(K, GX - 0.6), overlay: s(1) ? title("SOMEONE\nIS WAITING", 250, 104, "#ff5a4a") : title("GATE 9:\nCLOSED", 250, 104, "#ffd86a") };
    case "recap": return { light: TENSE, cam: K.C([NX, 0, 6.2], [NX, -0.1, 0], 34, null, null, 31), overlay: null, ...(R.ph.call.visible = true, {}) };
    case "dark": woman(); return { light: GATE, cam: C([GX + 0.6, 1.9, 6.4], [GX + 0.6, 1.3, 0], 46, [GX + 0.6, 1.9, 5.2], null, 44), overlay: s(4) ? title("A WOMAN\nIN RED", 250, 104, "#ff5a4a") : null };
    case "late": woman({ face: "talk", talk: K.E.talk(f), arms: s(6) ? "point" : "hang" }); put("you", 7, P, { face: "nervous", arms: "holdR", prop: BAG, look: 0.6 });
      return { light: GATE, cam: C([GX - 0.2, 1.9, 5.4], [GX - 0.1, 1.4, 1], 46), overlay: both(tag("WOMAN IN RED"), title(s(6) ? "“DID YOU\nOPEN IT?”" : "“YOU'RE LATE.”", 250, 100, "#ffd86a")) };
    case "shake": woman(); put("you", 7, P, { face: "nervous", arms: "holdR", prop: BAG, look: 0.6, headTilt: 10 * Math.sin(t / 3) }); return { light: GATE, cam: C([GX - 0.9, 1.9, 4.4], [GX - 0.9, 1.6, 1.6], 40) };
    case "pass": return { cam: K.C([PX, 0, 10], [PX, 0, 0], 34, [PX, 0, 9.2], null, 33), overlay: s(9) ? title("LEAVES IN\n10 MINUTES", 250, 100, "#ffd86a") : title("YOUR NAME", 250, 104) };
    case "warn": woman({ face: "determined", talk: K.E.talk(f), arms: s(11) ? "point" : "present" }); put("you", 7, P, { face: "scared", arms: "holdR", prop: BAG, look: 0.6 });
      return { light: GATE, cam: C([GX - 0.2, 1.9, 5.4], [GX - 0.1, 1.4, 1], 46, [GX - 0.1, 1.9, 4.6], null, 44), overlay: both(tag("WOMAN IN RED"), title(s(11) ? "“DON'T LET THE\nMAN IN GREY SEE IT.”" : "“THE CASE\nSTAYS WITH YOU.”", 250, 92, "#ffd86a")) };
    case "steps": { const g = [GX - 3.4 + Math.min(t, 80) / 45, 0, 0.5]; put("grey", 9, g, { legs: t < 80 ? "walk" : "stand", phase: t / 16, face: "determined", arms: "hang", look: 0.8 });
      if (s(13)) put("you", 7, P, { face: "shock", arms: "holdR", prop: BAG, look: -0.8, tilt: shake });
      return { light: GATE, cam: C([GX - 1.8, 1.9, 6.4], [GX - 2, 1.4, 0], 46), overlay: s(13) ? title("THE MAN\nIN GREY", 250, 104, "#ff5a4a") : title("FOOTSTEPS...", 250, 104) }; }
    case "choice": woman(); put("grey", 9, [GX - 1.8, 0, 0.5], { face: "determined", arms: "reach", look: 0.8 }); put("you", 7, P, { face: s(16) ? "scared" : "think", arms: s(16) ? "shrug" : "chin", prop: BAG, look: 0.3 });
      return { light: GATE, cam: C([GX - 0.5, 1.95, 7.6], [GX - 0.5, 1.4, -0.5], 50), overlay: choice(K, "BOARD THE PLANE", "GIVE IT TO THE MAN", 14, 15, 16) };
  }
}
