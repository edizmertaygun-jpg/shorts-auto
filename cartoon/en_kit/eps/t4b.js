const SH = [[0, "sprint"], [1, "slam2"], [2, "recap"], [3, "gate"], [4, "rollback"], [6, "lights"], [7, "clap"], [8, "speak"], [11, "ring"], [12, "seat"], [14, "choice"]];
const EPNAME = "THE WRONG SUITCASE · PART 4";
function EP(n, K) {
  const { t, f, X, put, C, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [GX - 0.1, 0, 1.9], W = [GX - 1.15, 0, 1.45];
  const me = (o = {}, p = P) => put("you", 7, p, { face: "nervous", arms: "holdR", prop: BAG, look: -0.4, ...o });
  const woman = (o = {}) => put("woman", 3, W, { legs: "sit", face: "sly", arms: "hang", look: 0.5, ...o });
  const camGate = (v = 46) => C([GX - 0.6, 1.9, 6.6], [GX - 0.6, 1.25, 1.2], v, [GX - 0.6, 1.86, 5.9], null, v - 2);
  switch (n) {
    case "sprint": { const z = -2 + 6 * X.smooth(X.span(t, 0, 40)); me({ legs: "run", phase: t / 9, face: "scared", look: 0 }, [AX + 0.1, 0, z]);
      return { light: CABIN, cam: C([AX + 0.3, 1.9, 8.2], [AX, 1.3, -2], 46, [AX + 0.3, 1.9, 7.8], null, 45), overlay: title("RUN!", 250, 124, "#ff5a4a") }; }
    case "slam2": me({ face: "shock", arms: "holdR", tilt: shake * 1.5, look: -0.8 });
      return { light: GATE, flash: t < 4 ? 0.35 : 0, cam: camGate(44), overlay: title("ONE SECOND\nLATE", 250, 100, "#ffd86a") };
    case "recap": return { cam: K.C([PX, 0, 10], [PX, 0, 0], 34, [PX, 0, 9.2], null, 33), overlay: title("THE WRONG\nSUITCASE", 250, 100, "#ffd86a") };
    case "gate": me({ face: "nervous", look: -0.7 });
      return { light: GATE, cam: camGate(48), overlay: title("BACK AT\nGATE 9", 250, 104, "#ffd86a") };
    case "rollback": { R.win.tarmac.visible = true; R.jet.visible = true; const u = X.smooth(X.span(t, 6, K.d - 6));
      R.jet.position.set(WX - 0.9 + 1.75 * u, -0.38 + 0.22 * u, 0.05); R.jet.scale.setScalar(1.3 - 0.75 * u);
      return { cam: K.C([WX, 0, 10.8], [WX, 0, 0], 34, [WX, 0, 10.2], null, 33), overlay: s(5) ? title("IT ROLLS\nBACKWARD", 250, 100, "#ff5a4a") : title("NO TAKEOFF?", 250, 104) }; }
    case "lights": me({ face: "shock", arms: "up", prop: null, look: -0.5 }); woman({ face: "smug" });
      return { light: [GATE, GATEON, X.smooth(X.span(t, 0, 8))], flash: t < 5 ? 0.25 : 0, cam: C([GX - 0.6, 1.95, 7.2], [GX - 0.6, 1.25, 1], 50), overlay: title("LIGHTS ON", 250, 110, "#ffd86a") };
    case "clap": woman({ face: "happy", arms: t % 10 < 5 ? "hold" : "reach" }); me({ face: "shock", look: -0.8 });
      return { light: GATEON, cam: C([GX - 0.6, 1.9, 7.0], [GX - 0.6, 1.2, 1.2], 48, [GX - 0.6, 1.88, 6.6], null, 46), overlay: title("CLAP.\nCLAP.", 250, 112, "#ffd86a") };
    case "speak": woman({ face: s(10) ? "sly" : "talk", talk: K.E.talk(f), arms: s(10) ? "point" : "hang" }); me({ face: "nervous", look: -0.8 });
      return { light: GATEON, cam: C([GX - 0.75, 1.85, 6.8], [GX - 0.7, 1.15, 1.3], 46, [GX - 0.75, 1.82, 6.3], null, 44),
        overlay: both(tag("WOMAN IN RED"), title(s(10) ? "“NOW HE\nNEEDS YOU.”" : s(9) ? "“HE NEEDED THAT\nCASE ON THE PLANE.”" : "“NOBODY HAS\nEVER RUN.”", 250, 92, "#ffd86a")) };
    case "ring": me({ face: "scared", arms: "holdR", prop: { ...BAG, dx: t % 6 < 3 ? 4 : -4 }, look: -0.2, tilt: shake }); FX.push({ kind: "lines", pos: [P[0] + 0.5, 1.0, P[2] + 0.2], size: 0.5, t: t / 30 });
      return { light: GATEON, cam: C([GX - 0.1, 1.75, 5.8], [GX - 0.1, 1.15, 1.9], 40, [GX - 0.1, 1.72, 5.2], null, 38), overlay: title("RING.\nRING.", 250, 112, "#ff5a4a") };
    case "seat": return { light: GATEON, cam: camPh(K, "seat"), overlay: s(13) ? title("THAT'S YOU.", 250, 108, "#ff5a4a") : null };
    case "choice": woman({ face: "sly" }); me({ face: s(16) ? "scared" : "think", arms: s(16) ? "holdR" : "chin", prop: s(16) ? { kind: "phone", hand: "r" } : BAG, look: -0.5 });
      return { light: GATEON, cam: C([GX - 0.6, 1.95, 7.2], [GX - 0.6, 1.25, 1], 50), overlay: choice(K, "ANSWER THE PHONE", "GIVE IT TO POLICE", 14, 15, 16) };
  }
}
