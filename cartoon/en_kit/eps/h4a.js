const SH = [[0, "hook"], [2, "recap"], [3, "quiet"], [4, "stare"], [6, "warm"], [9, "blackout"], [10, "swap"], [11, "exit"], [13, "shut"], [14, "choice"]];
const EPNAME = "THE THIRD DOOR · PART 4";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4;
  const PG = { kind: "paper", hand: "r" }, D = [MX + 1.3, 0, 0.45], S = [MX + 1.3, 0, 0.05];
  const dbl = (o = {}, p = D) => put("double", 5, p, { face: "neutral", arms: "hang", blink: 1, ...o }, "#5a5468");
  const me = (o = {}) => put("you", 5, [MX - 0.9, 0, 1.0], { face: "nervous", arms: "holdR", prop: PG, look: 0.3, ...o });
  switch (n) {
    case "hook": me({ face: s(1) ? "scared" : "determined", arms: s(1) ? "holdR" : "up" }); dbl({ face: s(1) ? "shock" : "neutral" });
      return { light: s(1) ? flick(0.4) : DIM, cam: C([MX + 0.1, 1.9, 7.6], [MX + 0.1, 1.3, -0.5], 50, [MX, 1.85, 6.8], null, 48), overlay: s(1) ? title("THAT WAS\nA MISTAKE.", 250, 100, "#ff5a4a") : title("RIIIP.", 250, 116, "#ffd86a") };
    case "recap": dbl(); me();
      return { light: DIM, cam: C([MX + 0.2, 1.95, 9], [MX + 0.2, 1.4, -1], 50, [MX + 0.2, 1.9, 7.8], null, 48), overlay: title("THE BACKWARDS\nCABIN", 250, 100, "#ffd86a") };
    case "quiet": return { light: DIM, cam: C([MX - 1.6, 1.6, 2.4], [MX - 1.5, 1.4, -2.4], 40, [MX - 1.55, 1.55, 1.7], null, 38), overlay: title("SILENCE.", 250, 116) };
    case "stare": dbl({ face: s(5) ? "talk" : "shock", talk: K.E.talk(f), arms: s(5) ? "point" : "hang" });
      return { light: flick(0.4), cam: C([MX + 1.2, 1.7, 4.9], [MX + 1.3, 1.25, 0], 38, null, null, 35), overlay: s(5) ? both(tag("THE OTHER YOU"), title("“WHAT DID\nYOU DO?”", 250, 100, "#ff5a4a")) : title("IT STARES\nAT YOU", 250, 100) };
    case "warm": { const k = s(8) ? "cancel" : "warm"; R.pg[k].visible = true; R.pg[k].rotation.z = 0.03 * Math.sin(t / 9);
      return { cam: K.C([TX, 0, 9.4], [TX, 0, 0], 34, [TX, 0, 8.4], null, 33), overlay: s(8) ? null : s(7) ? title("NEW WORDS...", 250, 100, "#ffd86a") : title("IT'S WARM", 250, 108, "#ff9a4a") }; }
    case "blackout": me({ face: "scared", look: 0 }); dbl();
      return { light: BLACK, cam: C([MX - 0.2, 1.9, 7.2], [MX - 0.2, 1.3, -0.5], 48), overlay: both((g, w, h) => { g.fillStyle = `rgba(4,2,2,${0.82 * Math.min(1, t / 6)})`; g.fillRect(0, 0, w, h); }, title("LIGHTS OUT.", 250, 110)) };
    case "swap": put("you", 5, S, { legs: "sit", face: "shock", arms: "hang", look: -0.6, tilt: shake });
      return { light: flick(0.3), cam: C([MX + 1.3, 1.7, 5.6], [MX + 1.3, 1.1, 0], 40, [MX + 1.3, 1.65, 4.6], null, 38), overlay: title("THE COUCH?!", 250, 110, "#ff5a4a") };
    case "exit": R.m3.rotation.y = 0.9 * X.smooth(X.span(t, 0, 14)); dbl({ face: s(12) ? "talk" : "sly", talk: K.E.talk(f), arms: "holdR", prop: PG, look: 0.5 }, [MX - 1.2, 0, -1.3]);
      return { light: flick(0.3), cam: C([MX - 0.8, 1.8, 5.0], [MX - 1.2, 1.3, -1.6], 44, [MX - 0.9, 1.75, 4.3], null, 42),
        overlay: s(12) ? both(tag("THE OTHER YOU"), title("“I'VE WAITED\nSINCE 1987.”", 250, 96, "#ff5a4a")) : title("IT HAS\nTHE PAGE", 250, 100, "#ffd86a") };
    case "shut": R.m3.rotation.y = 0.9 * (1 - X.smooth(X.span(t, 2, 10))); put("you", 5, S, { legs: "sit", face: "shock", arms: "up", look: -0.8, tilt: shake });
      return { light: flick(0.5), cam: C([MX, 1.9, 7.4], [MX, 1.35, -1.5], 50, [MX, 1.85, 6.6], null, 48), overlay: t > 9 ? title("SLAM.", 250, 120, "#ff5a4a") : null };
    case "choice": put("you", 5, [MX + 0.6, 0, 0.6], { face: s(16) ? "scared" : "think", arms: s(16) ? "hang" : "chin", look: -0.6 });
      return { light: flick(0.3), cam: C([MX - 0.2, 1.9, 7.4], [MX - 0.2, 1.4, -1], 50), overlay: choice(K, "CHASE YOUR DOUBLE", "WAIT FOR THE NEXT GUEST", 14, 15, 16) };
  }
}
