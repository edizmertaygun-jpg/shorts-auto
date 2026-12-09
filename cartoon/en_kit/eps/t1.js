const SH = [[0, "hook"], [2, "claim"], [3, "grab"], [4, "tag"], [5, "ring"], [6, "answer"], [7, "caller"], [10, "click"], [11, "speaker"], [13, "look"], [14, "choice"]];
const EPNAME = "THE WRONG SUITCASE · PART 1";
function EP(n, K) {
  const { t, f, put, C, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [BX - 0.4, 0, 1.2];
  switch (n) {
    case "hook": put("you", 7, P, { face: s(1) ? "shock" : "nervous", arms: "holdR", prop: BAG, look: 0.5, tilt: s(1) ? shake : 0 }); if (s(1)) FX.push({ kind: "lines", pos: [P[0] + 0.6, 0.9, P[2] + 0.1], size: 0.5, t: t / 30 });
      return { light: s(1) ? TENSE : AIR, cam: C([BX - 0.4, 1.95, 6.2], [BX - 0.4, 1.4, 0], 48, [BX - 0.4, 1.9, 5.2], null, 46), overlay: s(1) ? title("AND IT'S\nRINGING.", 250, 108, "#ff5a4a") : title("NOT YOUR\nSUITCASE", 250, 104) };
    case "claim": return { cam: camWide(K, BX), overlay: title("11 PM", 250, 120, "#ffd86a") };
    case "grab": put("you", 7, [BX + 0.6 - t / 50, 0, 0.2 + t / 60], { legs: "walk", phase: t / 16, face: "neutral", arms: "holdR", prop: BAG, look: -0.4 }); return { cam: camWide(K, BX) };
    case "tag": return { cam: camPh(K, "tag") };
    case "ring": put("you", 7, P, { face: "shock", arms: "holdR", prop: BAG, look: 0.6, tilt: shake }); FX.push({ kind: "exclaim", pos: [P[0] + 0.5, 2.5, P[2]], size: 0.4, t: 0 });
      return { light: TENSE, cam: C([P[0], 1.9, 5], [P[0], 1.4, 0], 46), overlay: title("RING. RING.", 250, 110, "#ff5a4a") };
    case "answer": return { light: TENSE, cam: camPh(K, "call") };
    case "caller": put("you", 7, P, { face: "scared", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.5 });
      return { light: TENSE, cam: C([P[0], 1.9, 4.6], [P[0], 1.5, 0], 42, [P[0], 1.9, 3.8], null, 40),
        overlay: both(tag("UNKNOWN CALLER"), title(s(9) ? "“TELL NO ONE.”" : s(8) ? "“GATE 9.\n20 MINUTES.”" : "“DON'T OPEN IT.”", 250, 96, "#ffd86a")) };
    case "click": put("you", 7, P, { face: "shock", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.5 }); return { light: TENSE, cam: C([P[0], 1.9, 4.2], [P[0], 1.6, 0], 40), overlay: title("CLICK.", 250, 120) };
    case "speaker": put("you", 7, P, { face: "scared", arms: "holdR", prop: BAG, look: -0.6 });
      return { cam: camWide(K, BX, 48), overlay: both(tag("AIRPORT SPEAKERS"), title("“PASSENGER 14C...”", 250, 92, "#ffd86a")) };
    case "look": put("you", 7, P, { face: "nervous", arms: "holdR", prop: BAG, look: -0.8, tilt: shake }); FX.push({ kind: "sweat", pos: [P[0] + 0.35, 2.15, P[2]], size: 0.35, t: t / 30 });
      return { light: TENSE, cam: C([P[0] - 0.4, 1.9, 4.4], [P[0], 1.5, 0], 42, [P[0] - 0.2, 1.9, 3.8], null, 40), overlay: title("WHO ELSE\nWANTS IT?", 250, 100, "#ff5a4a") };
    case "choice": put("you", 7, P, { face: s(16) ? "scared" : "think", arms: s(16) ? "shrug" : "chin", look: 0.5 });
      return { light: TENSE, cam: C([BX - 0.4, 1.95, 7.2], [BX - 0.4, 1.4, -1], 50), overlay: choice(K, "TAKE IT TO GATE 9", "GO TO THE DESK", 14, 15, 16) };
  }
}
