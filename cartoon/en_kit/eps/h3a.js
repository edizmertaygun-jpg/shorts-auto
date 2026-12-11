const SH = [[0, "hook"], [2, "recap"], [3, "flip"], [5, "warn"], [6, "old"], [7, "turn"], [8, "last"], [10, "rise"], [11, "speak"], [13, "knock"], [14, "voice"], [15, "choice"]];
const EPNAME = "THE THIRD DOOR · PART 3";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4;
  const dbl = (o = {}) => put("double", 5, [MX + 1.3, 0, 0.05], { legs: "sit", face: "neutral", arms: "hang", blink: 1, ...o }, "#5a5468");
  const me = (o = {}) => put("you", 5, [MX - 0.9, 0, 1.0], { face: "nervous", arms: "holdR", prop: { kind: "paper", hand: "r" }, look: -0.2, ...o });
  const knock = () => { R.m3.position.x = MX - 1.5 + (t % 36 < 14 ? 0.025 * Math.sin(t * 2.4) : 0); };
  switch (n) {
    case "hook": me(); dbl();
      return { light: DIM, cam: C([MX - 0.2, 1.9, 7.2], [MX - 0.2, 1.3, -0.5], 48, [MX - 0.3, 1.85, 6.3], null, 46), overlay: s(1) ? title("YOU KEEP\nREADING.", 250, 108, "#ff5a4a") : title("SOME BOOKS\nSTAY CLOSED", 250, 100) };
    case "recap": dbl(); return { light: DIM, cam: C([MX + 0.6, 1.95, 9], [MX + 0.6, 1.4, -1], 50, [MX + 0.6, 1.9, 7.8], null, 48), overlay: title("YOUR CABIN.\nYOUR JACKET.", 250, 96, "#ffd86a") };
    case "flip": return { cam: K.C([PX, 0, 9.6], [PX, 0, 0], 34, [PX, 0, 8.4], null, 33), overlay: s(4) ? title("EVERY PAGE", 250, 100, "#ffd86a") : null };
    case "warn": return { cam: K.C([PX, 0.5, 7.6], [PX, 0.5, 0], 34, [PX, 0.5, 7.0], null, 33), overlay: title("THE SAME\nWARNING", 250, 100, "#ff5a4a") };
    case "old": return { cam: K.C([PX - 0.5, 0.9, 5.4], [PX - 0.5, 0.9, 0], 30, [PX - 0.5, 0.9, 4.9], null, 29), overlay: title("SINCE 1987", 250, 110, "#ffd86a") };
    case "turn": me({ face: "scared", look: 0 }); dbl();
      return { light: flick(0.3), cam: C([MX - 1.2, 1.75, 5.4], [MX - 0.9, 1.3, 0.6], 42, [MX - 1.1, 1.7, 4.7], null, 40) };
    case "last": return { cam: K.C([LX, 0, 9.4], [LX, 0, 0], 34, [LX, 0, 8.4], null, 33), overlay: s(9) ? null : title("TOMORROW?!", 250, 110, "#ff5a4a") };
    case "rise": { const u = X.smooth(X.span(t, 4, 26)); put("double", 5, [MX + 1.3, 0, 0.05 + 0.4 * u], { legs: u < 0.5 ? "sit" : "stand", face: "neutral", arms: "hang", blink: 1 }, "#5a5468");
      return { light: [DIM, IN, 0.3], cam: C([MX + 1.3, 1.7, 5.6], [MX + 1.3, 1.2, 0], 40, [MX + 1.3, 1.65, 4.8], null, 38), overlay: title("YOUR DOUBLE", 250, 104, "#ff5a4a") }; }
    case "speak": put("double", 5, [MX + 1.3, 0, 0.45], { face: "talk", talk: K.E.talk(f), arms: s(12) ? "point" : "hang", blink: 1 }, "#5a5468");
      return { light: flick(0.5), cam: C([MX + 1.2, 1.7, 4.9], [MX + 1.3, 1.25, 0], 38, null, null, 35),
        overlay: both(tag("THE OTHER YOU"), title(s(12) ? "“NOW IT'S\nYOUR TURN.”" : "“I READ THAT\nPAGE TOO.”", 250, 96, "#ff5a4a")) };
    case "knock": knock(); me({ face: "shock", arms: "up", prop: null, tilt: shake, look: -0.8 }); FX.push({ kind: "exclaim", pos: [MX - 1.5, 2.95, -2.2], size: 0.45, t: 0 });
      return { light: flick(0.4), cam: C([MX - 0.2, 1.9, 6.4], [MX - 1.0, 1.4, -1.5], 46), overlay: title("KNOCK.\nKNOCK.", 250, 116, "#ff5a4a") };
    case "voice": knock(); return { light: flick(0.5), cam: C([MX - 1.6, 1.6, 2.4], [MX - 1.5, 1.4, -2.4], 40, [MX - 1.55, 1.55, 1.7], null, 38),
      overlay: both(tag("BEHIND THE DOOR"), title("“IT'S ME,\nYOUR HOST.”", 250, 92, "#ffd86a")) };
    case "choice": knock(); put("double", 5, [MX + 1.3, 0, 0.45], { face: "neutral", arms: "point", blink: 1 }, "#5a5468"); me({ face: s(17) ? "scared" : "think", arms: s(17) ? "holdR" : "chin", look: 0.4 });
      return { light: flick(0.3), cam: C([MX + 0.2, 1.9, 7.4], [MX + 0.2, 1.4, -1], 50), overlay: choice(K, "TEAR OUT THE PAGE", "WRITE A NEW ENDING", 15, 16, 17) };
  }
}
