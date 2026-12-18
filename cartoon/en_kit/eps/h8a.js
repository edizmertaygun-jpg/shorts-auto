const SH = [[0, "knock"], [1, "opens"], [2, "recap"], [3, "lobby2"], [5, "clock2"], [6, "welcome"], [8, "ding"], [10, "oldkey"], [11, "hotcard"], [12, "choice"]];
const EPNAME = "THE MISSING FLOOR · PART 2";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [HX + 0.5, 0, 0.7], Q = [HX - 0.2, 0, -1.6];
  const me = (o = {}, p = P) => put("you", 5, p, { face: "neutral", arms: "hang", look: -0.4, ...o });
  const clerk = (o = {}) => put("clerk", 11, Q, { face: "neutral", arms: "hang", look: 0.4, ...o });
  const hall = [REDHALL, HOTEL, 0.15], open = () => { R.ed[0].position.x = HWX - 1.1; R.ed[1].position.x = HWX + 1.1; };
  const crack = (a) => { const p = R.d1313.children[1]; p.rotation.y = -a; p.position.set(-0.55 + 0.55 * Math.cos(a), 1.225, 0.05 + 0.55 * Math.sin(a)); R.d1313.children[2].visible = a < 0.05; };
  switch (n) {
    case "knock": open(); me({ face: "nervous", arms: "point", look: -0.2 }, [HWX - 0.45, 0, -5.3]);
      if (t > 14 && t < 22) FX.push({ kind: "lines", pos: [HWX + 0.1, 1.5, -6.7], size: 0.4, t: t / 30 });
      return { light: hall, cam: C([HWX + 0.4, 1.8, -0.2], [HWX - 0.1, 1.3, -7], 44, [HWX + 0.35, 1.75, -0.9], null, 42), overlay: title("KNOCK.", 250, 120, "#ffd86a") };
    case "opens": open(); crack(0.55 * X.smooth(X.span(t, 4, 30))); R.under.material.emissiveIntensity = 3;
      me({ face: t > 18 ? "shock" : "nervous", arms: t > 18 ? "up" : "point", tilt: t > 18 ? shake : 0, look: -0.2 }, [HWX - 0.45, 0, -5.1]);
      return { light: hall, flash: t > 6 && t < 10 ? 0.2 : 0, cam: C([HWX + 0.4, 1.75, -0.9], [HWX - 0.1, 1.3, -7], 42, [HWX + 0.3, 1.7, -1.6], null, 40), overlay: t < 14 ? null : title("IT OPENS...", 1560, 112, "#ff5a4a") };
    case "recap": return { light: NIGHT, cam: K.C([HOX, 3, 26], [HOX, 14, -6], 50, [HOX, 3, 24], [HOX, 16, -6], 50), overlay: title("FLOOR 13?\nONLY 12 FLOORS", 250, 100, "#ffd86a") };
    case "lobby2": clerk({ face: s(4) ? "grin" : "smug", look: 0.3 }); me({ face: "shock", arms: "hang", look: -0.5 });
      return { light: [HOTEL, REDHALL, 0.55], cam: C([HX + 0.2, 1.55, 6.4], [HX + 0.15, 1.15, -1.6], 44, [HX + 0.1, 1.5, 5.4], null, 41),
        overlay: s(4) ? title("SAME SMILE.", 1560, 112, "#ff5a4a") : title("THE LOBBY...\nAGAIN?", 1520, 104, "#ffd86a") };
    case "clock2": R.kc.clock.visible = true; R.hand.visible = true; R.hand.rotation.z = 0.6 + t / 9;
      return { cam: K.C([KX, -0.15, 10.8], [KX, -0.15, 0], 34, [KX, -0.15, 10.2], null, 33), overlay: t < 10 ? null : title("IT RUNS\nBACKWARDS", 250, 104, "#ff5a4a") };
    case "welcome": clerk({ face: "talk", talk: K.E.talk(f), arms: s(7) ? "point" : "present", look: 0.2 }); me({ face: "scared", arms: "holdR", prop: { kind: "key", hand: "r" }, look: -0.7 }, [HX + 0.75, 0, 1.5]);
      return { light: [HOTEL, REDHALL, 0.55], cam: C([HX + 0.15, 1.65, 6.0], [HX + 0.15, 1.2, -1.6], 42, [HX + 0.15, 1.62, 5.4], null, 40),
        overlay: both(tag("CLERK"), s(7) ? title("“YOU CAN LEAVE WHEN\nSOMEONE ELSE\nTAKES YOUR ROOM.”", 250, 80, "#ff5a4a") : title("“WELCOME BACK\nTO FLOOR 13.”", 250, 92, "#ffd86a")) };
    case "ding": { const u = X.smooth(X.span(t, 2, 22)); R.ed[0].position.x = HWX - 0.36 - 0.74 * u; R.ed[1].position.x = HWX + 0.36 + 0.74 * u; R.evBack.visible = true;
      const w = X.smooth(X.span(f, meta.anchors[9] - 8, meta.anchors[9] + 26));
      put("guest", 21, [HWX + 0.1, 0, 5.9 - 1.5 * w], { face: "sleep", arms: "holdR", prop: { kind: "key", hand: "r" }, look: 0 });
      if (t < 12) FX.push({ kind: "sparkle", pos: [HWX, 2.8, 5.1], size: 0.4, t: t / 30 });
      return { light: hall, cam: C([HWX - 0.3, 1.7, -3.0], [HWX, 1.3, 6], 44, [HWX - 0.2, 1.65, -1.0], null, 40), overlay: s(9) ? title("KEY CARD 1208", 250, 104, "#ffd86a") : title("DING.", 250, 120, "#ffd86a") }; }
    case "oldkey": R.kc.k1208.visible = true; R.kc.k1208.rotation.z = 0.04;
      return { cam: K.C([KX, 0, 9.4], [KX, 0, 0], 34, [KX, 0, 8.6], null, 33), overlay: title("THAT WAS\nYOUR ROOM", 250, 100, "#ffd86a") };
    case "hotcard": R.kc.k1313.visible = true; R.kc.k1313.rotation.z = 0.03 * Math.sin(t * 1.3);
      return { cam: K.C([KX, 0, 9.4], [KX, 0, 0], 34, [KX, 0, 8.2], null, 33), overlay: title("IT'S HOT!", 250, 116, "#ff5a4a") };
    case "choice": open(); R.evBack.visible = false;
      put("guest", 21, [HWX + 0.55, 0, 3.4], { face: "neutral", arms: "holdR", prop: { kind: "key", hand: "r" }, look: -0.4 });
      me({ face: s(14) ? "scared" : "think", arms: s(14) ? "point" : "holdR", prop: s(14) ? null : { kind: "key", hand: "r" }, look: 0.4 }, [HWX - 0.5, 0, 2.6]);
      return { light: hall, cam: C([HWX + 0.3, 1.9, 8.4], [HWX, 1.35, -3], 48), overlay: choice(K, "GIVE HIM YOUR KEY", "WARN HIM TO RUN", 12, 13, 14) };
  }
}
