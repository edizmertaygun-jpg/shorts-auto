const SH = [[0, "hook"], [1, "slam"], [2, "recap"], [3, "engine"], [4, "window"], [6, "screen"], [8, "aisle"], [9, "speak"], [11, "badge"], [13, "unlock"], [14, "choice"]];
const EPNAME = "THE WRONG SUITCASE · PART 4";
const LIT = { ...CABIN, sunI: 0.62, hemiI: 0.78, amb: 0.22, card: "#d0d8ec" };
function EP(n, K) {
  const { t, f, X, put, C, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [AX + 1.05, 0, 0.12];
  const LAP = { kind: "briefcase", hand: "r", dy: 40 };
  const me = (o = {}) => put("you", 7, P, { legs: "sit", face: "nervous", arms: "hold", prop: LAP, look: -0.3, ...o });
  const camSeat = (v = 46) => C([AX + 0.35, 2.05, -2.3], [AX + 0.95, 0.95, 0.1], v, [AX + 0.4, 2.0, -2.0], null, v - 3);
  const camFront = (v = 48) => C([AX - 0.7, 1.95, -3.0], [AX + 0.55, 1.1, 0.4], v, [AX - 0.65, 1.92, -2.7], null, v - 2);
  const grey = (o = {}, p = [AX + 0.1, 0, 0.75]) => put("grey", 9, p, { face: "smug", arms: "hang", look: 0.6, ...o });
  switch (n) {
    case "hook": me({ face: "nervous" });
      return { light: LIT, cam: camSeat(), overlay: title("SEAT 14C", 250, 112, "#ffd86a") };
    case "slam": me({ face: "shock", arms: "up", prop: null, tilt: shake });
      return { light: LIT, flash: t < 4 ? 0.3 : 0, cam: camSeat(44), overlay: title("SLAM.", 250, 120, "#ff5a4a") };
    case "recap": return { cam: K.C([PX, 0, 10], [PX, 0, 0], 34, [PX, 0, 9.2], null, 33), overlay: title("THE WRONG\nSUITCASE", 250, 100, "#ffd86a") };
    case "engine": { const j = 0.03 * Math.sin(t * 2.3); me({ face: "scared", tilt: shake * 2 });
      return { light: LIT, cam: C([AX + 0.35 + j, 2.05 + j, -2.3], [AX + 0.95, 0.95, 0.1], 44), overlay: title("ROAR!", 250, 120, "#ffd86a") }; }
    case "window": { const k = s(5) ? "gate" : "gate"; R.win[k].visible = true;
      return { cam: K.C([WX, 0, 7.4], [WX, 0, 0], 34, [WX, 0, 6.6], null, 32), overlay: s(5) ? title("STILL AT\nGATE 9?", 250, 100, "#ff5a4a") : title("THE WINDOW", 250, 104) }; }
    case "screen": R.win.glitch.visible = true; R.win.glitch.position.x = WX + (t % 12 < 3 ? 0.03 : 0);
      return { cam: K.C([WX, 0, 6.6], [WX, 0, 0], 32, [WX, 0, 5.8], null, 30), overlay: s(7) ? title("IT NEVER\nTOOK OFF", 250, 100, "#ff5a4a") : title("IT'S A SCREEN!", 250, 100, "#ffd86a") };
    case "aisle": { const z = -4.8 + 4.2 * X.smooth(X.span(t, 0, 60)); grey({ legs: t < 60 ? "walk" : "stand", phase: t / 16, face: "smug" }, [AX - 0.1, 0, z]);
      return { light: LIT, cam: C([AX + 0.4, 1.7, 3.6], [AX, 1.3, -3], 42, [AX + 0.4, 1.7, 3.0], null, 40), overlay: title("THE MAN IN GREY", 250, 96, "#ffd86a") }; }
    case "speak": grey({ face: s(10) ? "happy" : "talk", talk: K.E.talk(f), arms: s(10) ? "present" : "wave" }); me({ face: "nervous", look: -0.6 });
      return { light: LIT, cam: camFront(52),
        overlay: both(tag("MAN IN GREY"), title(s(10) ? "“YOU NEVER\nOPENED IT.”" : "“IT'S A TRAINING\nPLANE.”", 250, 94, "#ffd86a")) };
    case "badge": R.cu.courier.visible = true; R.cu.courier.rotation.z = 0.03;
      if (s(12)) FX.push({ kind: "sparkle", pos: [EX + 1.0, 0.9, 0.4], size: 0.5, t: t / 30 });
      return { cam: K.C([EX, 0, 9.4], [EX, 0, 0], 34, [EX, 0, 8.6], null, 33), overlay: s(12) ? null : title("YOUR NAME?", 250, 104, "#ffd86a") };
    case "unlock": me({ face: "shock", arms: "hold", prop: LAP, tilt: shake });
      return { light: LIT, cam: camSeat(40), overlay: title("CLICK.", 250, 120, "#ff5a4a") };
    case "choice": grey({ face: "sly", arms: "hang" }); me({ face: s(16) ? "scared" : "think", arms: s(16) ? "hold" : "chin", prop: s(16) ? LAP : null });
      return { light: LIT, cam: camFront(58), overlay: choice(K, "LOOK INSIDE THE CASE", "PIN ON THE BADGE", 14, 15, 16) };
  }
}
