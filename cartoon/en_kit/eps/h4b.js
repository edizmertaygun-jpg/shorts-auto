const SH = [[0, "hook"], [2, "recap"], [3, "mine"], [4, "sink"], [5, "quiet"], [6, "speak"], [9, "reply"], [11, "lock"], [12, "choice"]];
const EPNAME = "THE THIRD DOOR · PART 4";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4;
  const PEN = { kind: "pen", hand: "r" }, D = [MX + 1.3, 0, 0.45];
  const dbl = (o = {}) => put("double", 5, D, { face: "neutral", arms: "hang", blink: 1, ...o }, "#5a5468");
  const me = (o = {}) => put("you", 5, [MX - 0.9, 0, 1.0], { face: "determined", arms: "holdR", prop: PEN, look: 0.3, ...o });
  const lock = () => { R.m3.position.x = MX - 1.5 + (t % 24 < 10 ? 0.02 * Math.sin(t * 2.4) : 0); };
  switch (n) {
    case "hook": me({ face: s(1) ? "shock" : "determined" }); dbl();
      return { light: s(1) ? flick(0.4) : DIM, cam: C([MX + 0.1, 1.9, 7.6], [MX + 0.1, 1.3, -0.5], 50, [MX, 1.85, 6.8], null, 48), overlay: s(1) ? title("IT WRITES\nBACK.", 250, 108, "#ff5a4a") : title("A NEW\nENDING", 250, 108, "#ffd86a") };
    case "recap": dbl(); me({ face: "nervous" });
      return { light: DIM, cam: C([MX + 0.2, 1.95, 9], [MX + 0.2, 1.4, -1], 50, [MX + 0.2, 1.9, 7.8], null, 48), overlay: title("THE BACKWARDS\nCABIN", 250, 100, "#ffd86a") };
    case "mine": R.pg.mine.visible = true; R.pg.mine.rotation.z = -0.02;
      return { cam: K.C([TX, 0, 9.4], [TX, 0, 0], 34, [TX, 0, 8.4], null, 33), overlay: title("YOUR WORDS", 250, 104, "#ffd86a") };
    case "sink": { const k = t < 18 ? "mine" : "blank"; R.pg[k].visible = true; R.pg[k].rotation.z = -0.02;
      return { cam: K.C([TX, 0, 8.4], [TX, 0, 0], 34, [TX, 0, 7.8], null, 33), overlay: t < 18 ? null : title("GONE.", 250, 116, "#ff5a4a") }; }
    case "quiet": return { light: DIM, cam: C([MX - 1.6, 1.6, 2.4], [MX - 1.5, 1.4, -2.4], 40, [MX - 1.55, 1.55, 1.7], null, 38), overlay: title("SILENCE.", 250, 116) };
    case "speak": dbl({ face: s(7) ? "talk" : "sly", talk: K.E.talk(f), arms: s(8) ? "point" : "hang" });
      return { light: flick(0.4), cam: C([MX + 1.2, 1.7, 4.9], [MX + 1.3, 1.25, 0], 38, null, null, 35),
        overlay: s(7) ? both(tag("THE OTHER YOU"), title(s(8) ? "“THE BOOK\nALWAYS ANSWERS.”" : "“I WROTE\nTHAT TOO.”", 250, 96, "#ff5a4a")) : title("ALMOST\nA SMILE", 250, 100) };
    case "reply": R.pg.reply.visible = true; R.pg.reply.rotation.z = 0.02;
      return { cam: K.C([TX, 0, 9.4], [TX, 0, 0], 34, [TX, 0, 8.4], null, 33), overlay: s(10) ? null : title("YOUR\nHANDWRITING", 250, 100, "#ffd86a") };
    case "lock": lock(); me({ face: "shock", arms: "up", prop: null, look: -0.8, tilt: shake }); FX.push({ kind: "exclaim", pos: [MX - 1.5, 2.95, -2.2], size: 0.45, t: 0 });
      return { light: flick(0.4), cam: C([MX - 0.2, 1.9, 6.4], [MX - 1.0, 1.4, -1.5], 46), overlay: title("CLICK.", 250, 120, "#ff5a4a") };
    case "choice": lock(); dbl({ face: "sly" }); me({ face: s(14) ? "scared" : "think", arms: s(14) ? "hang" : "chin", prop: null, look: -0.4 });
      return { light: flick(0.3), cam: C([MX + 0.2, 1.9, 7.4], [MX + 0.2, 1.4, -1], 50), overlay: choice(K, "HOLD THE DOOR SHUT", "HIDE BEHIND THE COUCH", 12, 13, 14) };
  }
}
