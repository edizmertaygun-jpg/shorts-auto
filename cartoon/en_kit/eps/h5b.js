const SH = [[0, "hook"], [2, "recap"], [3, "clock"], [4, "arrive"], [5, "guest"], [6, "hello"], [8, "voice"], [9, "quiet"], [10, "book"], [11, "pen"], [12, "choice"]];
const EPNAME = "THE THIRD DOOR · PART 5";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4;
  const S = [MX + 1.3, 0, 0.05], ST = [MX - 0.6, 0, 0.9];
  const sit = (o = {}) => put("you", 5, S, { legs: "sit", face: "neutral", arms: "hang", look: -0.4, ...o });
  const me = (o = {}, tint) => put("you", 5, ST, { face: "nervous", arms: "hang", look: -0.6, ...o }, tint);
  const knock = () => { R.m3.position.x = MX - 1.5 + (t % 36 < 14 ? 0.02 * Math.sin(t * 2.4) : 0); };
  switch (n) {
    case "hook": sit({ face: s(1) ? "nervous" : "neutral" });
      return { light: DIM, cam: C([MX + 0.4, 1.9, 7.4], [MX + 0.4, 1.3, -0.5], 50, [MX + 0.4, 1.85, 6.6], null, 48), overlay: s(1) ? title("THE CABIN\nWAITS TOO", 250, 100, "#ff5a4a") : title("YOU WAIT.", 250, 116) };
    case "recap": { R.m3.rotation.y = 0.9 * (1 - X.smooth(X.span(t, K.d - 24, K.d - 10))); const out = X.smooth(X.span(t, 0, K.d - 26));
      if (t < K.d - 22) put("double", 5, [MX - 1.0 - 0.5 * out, 0, -0.4 - 1.4 * out], { legs: "walk", phase: t / 14, face: "sly", arms: "holdR", prop: { kind: "paper", hand: "r" }, look: 0.5, blink: 1 }, "#5a5468");
      return { light: flick(0.3), cam: C([MX - 0.6, 1.8, 5.2], [MX - 1.2, 1.3, -1.6], 44, [MX - 0.7, 1.75, 4.5], null, 42), overlay: title("IT TOOK\nYOUR PLACE", 250, 100, "#ffd86a") }; }
    case "clock": sit({ face: "sad", arms: "cross", look: 0 });
      return { light: DIM, cam: C([MX + 1.3, 1.6, 4.2], [MX + 1.3, 1.1, 0], 40, [MX + 1.3, 1.58, 3.6], null, 38), overlay: title("00:00", 270, 140, "#ffd86a") };
    case "arrive": sit({ face: "shock", look: -0.8, tilt: shake });
      return { light: flick(0.3), cam: C([MX + 0.4, 1.9, 7.2], [MX + 0.4, 1.3, -0.5], 50, [MX + 0.4, 1.85, 6.6], null, 48), overlay: title("SLAM.", 250, 120, "#ff5a4a") };
    case "guest": knock(); return { light: flick(0.4), cam: C([MX - 1.6, 1.6, 2.4], [MX - 1.5, 1.4, -2.4], 40, [MX - 1.55, 1.55, 1.7], null, 38), overlay: title("SOMEONE NEW", 250, 104, "#ffd86a") };
    case "hello": me({ face: s(7) ? "shock" : "talk", talk: s(7) ? 0 : K.E.talk(f), arms: s(7) ? "up" : "hang", tilt: s(7) ? shake : 0 });
      return { light: s(7) ? flick(0.4) : DIM, cam: C([MX - 0.5, 1.75, 5.6], [MX - 0.6, 1.25, 0.6], 40, [MX - 0.5, 1.72, 5.0], null, 38),
        overlay: s(7) ? title("NOT YOUR\nVOICE", 250, 104, "#ff5a4a") : title("“HELLO?”", 250, 110) };
    case "voice": me({ face: "talk", talk: K.E.talk(f), arms: "hang" }, "#b4aebe");
      return { light: flick(0.5), cam: C([MX - 0.6, 1.75, 5.2], [MX - 0.6, 1.3, 0.6], 38, null, null, 35), overlay: both(tag("YOUR MOUTH"), title("“IT'S ME,\nYOUR HOST.”", 250, 92, "#ffd86a")) };
    case "quiet": return { light: DIM, cam: C([MX - 1.6, 1.6, 2.4], [MX - 1.5, 1.4, -2.4], 40, [MX - 1.55, 1.55, 1.7], null, 38), overlay: title("SILENCE.", 250, 116) };
    case "book": R.book.rotation.z = 0.04 * Math.sin(t / 6);
      return { cam: K.C([BX, 0, 9.6], [BX, 0, 0], 34, [BX, 0, 8.4], null, 33), overlay: title("A PAGE\nTURNS...", 250, 100, "#ffd86a") };
    case "pen": me({ face: "think", arms: "holdR", prop: { kind: "pen", hand: "r" }, look: 0.3 }, "#b4aebe");
      return { light: [IN, DIM, 0.4], cam: C([MX - 0.6, 1.75, 5.6], [MX - 0.6, 1.25, 0.6], 40, [MX - 0.6, 1.72, 5.0], null, 38), overlay: title("A PEN", 250, 116, "#ffd86a") };
    case "choice": knock(); me({ face: s(14) ? "scared" : "think", arms: s(14) ? "holdR" : "chin", prop: { kind: "pen", hand: "r" }, look: -0.4 }, "#b4aebe");
      return { light: flick(0.3), cam: C([MX - 0.2, 1.9, 7.4], [MX - 0.2, 1.4, -1], 50), overlay: choice(K, "WRITE A WARNING", "KNOCK 3 TIMES", 12, 13, 14) };
  }
}
