const SH = [[0, "press2"], [1, "stuck"], [2, "recap"], [3, "warn2"], [5, "crack"], [6, "lightsout"], [7, "ring"], [8, "call"], [9, "fall"], [10, "lobbyopen"], [12, "who"], [15, "choice"]];
const EPNAME = "THE MISSING FLOOR · PART 2";
function EP(n, K) {
  const { t, d, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [HX + 0.5, 0, 0.7], Q = [HX - 0.2, 0, -1.6], V = [EVX - 0.2, 0, 0.1];
  const me = (o = {}, p = P) => put("you", 5, p, { face: "neutral", arms: "hang", look: -0.4, ...o });
  const clerk = (o = {}) => put("clerk", 11, Q, { face: "neutral", arms: "hang", look: 0.4, ...o });
  const disp = (k) => { R.ev.disp[Math.max(0, Math.min(12, k - 1))].visible = true; };
  const hall = [REDHALL, HOTEL, 0.15], open = (j = 0) => { R.ed[0].position.x = HWX - 1.1 + j; R.ed[1].position.x = HWX + 1.1 - j; };
  const crack = (a) => { const p = R.d1313.children[1]; p.rotation.y = -a; p.position.set(-0.55 + 0.55 * Math.cos(a), 1.225, 0.05 + 0.55 * Math.sin(a)); R.d1313.children[2].visible = a < 0.05; };
  switch (n) {
    case "press2": disp(13); me({ face: "scared", arms: (t >> 3) % 2 ? "point" : "hang", tilt: shake * 0.6, look: 0.7 }, V);
      return { light: flick(0.3), cam: C([EVX, 1.8, 4.4], [EVX, 1.5, -1], 46, [EVX, 1.78, 3.8], null, 44), overlay: title("PRESS 12!", 250, 116, "#ffd86a") };
    case "stuck": open(0.12 * Math.abs(Math.sin(t / 3)));
      return { light: hall, cam: C([HWX, 1.7, 7.6], [HWX, 1.5, -6], 46, [HWX, 1.7, 7.3], null, 45), overlay: title("THEY WON'T\nCLOSE", 250, 104, "#ff5a4a") };
    case "recap": return { light: NIGHT, cam: K.C([HOX, 3, 26], [HOX, 14, -6], 50, [HOX, 3, 24], [HOX, 16, -6], 50), overlay: title("FLOOR 13?\nONLY 12 FLOORS", 250, 100, "#ffd86a") };
    case "warn2": clerk({ face: "talk", talk: s(4) ? 0 : K.E.talk(f), arms: "point", look: 0.2 }); me({ face: "nervous", arms: "holdR", prop: { kind: "key", hand: "r" }, look: -0.7 }, [HX + 0.75, 0, 1.5]);
      return { light: [HOTEL, DIM, 0.3], cam: C([HX + 0.15, 1.65, 6.0], [HX + 0.15, 1.2, -1.6], 42, [HX + 0.15, 1.62, 5.4], null, 40),
        overlay: s(4) ? title("STAY INSIDE.", 1560, 112, "#ff5a4a") : title("THE WARNING", 1560, 108, "#ffd86a") };
    case "crack": open(); crack(0.4 * X.smooth(X.span(t, 6, 36))); R.under.material.emissiveIntensity = 3 + Math.sin(t / 3);
      return { light: hall, cam: C([HWX, 1.6, 0], [HWX, 1.4, -7], 40, [HWX, 1.5, -2.6], null, 38), overlay: null };
    case "lightsout": open(); crack(0.4); { const u = X.smooth(X.span(t, 0, d - 6));
      return { light: [REDHALL, BLACK, 0.85 * u], cam: C([HWX, 1.7, 7.4], [HWX, 1.45, -6], 46, [HWX, 1.7, 6.8], null, 44), overlay: t < 8 ? null : title("COMING\nCLOSER", 250, 108, "#ff5a4a") }; }
    case "ring": disp(13); R.ephone.rotation.z = 0.12 * Math.sin(t * 2.2); me({ face: "shock", arms: "up", tilt: shake, look: -0.6 }, [EVX + 0.3, 0, 0.1]);
      if (t % 12 < 6) FX.push({ kind: "exclaim", pos: [EVX - 0.9, 1.75, -1.1], size: 0.4, t: t / 30 });
      return { light: flick(0.4), cam: C([EVX, 1.7, 4.2], [EVX - 0.2, 1.3, -1], 46, [EVX - 0.2, 1.65, 3.4], null, 44), overlay: title("RING! RING!", 250, 116, "#ffd86a") };
    case "call": disp(13); me({ face: "scared", arms: "whisper", prop: { kind: "phone", hand: "r" }, look: -0.3 }, [EVX - 0.5, 0, 0.0]);
      return { light: flick(0.3), cam: C([EVX - 0.3, 1.6, 3.0], [EVX - 0.5, 1.4, -1], 42, [EVX - 0.4, 1.6, 2.6], null, 40),
        overlay: both(tag("CLERK"), title("“DON'T STEP OUT,\nI'M BRINGING\nYOU DOWN.”", 250, 88, "#ffd86a")) };
    case "fall": disp(Math.max(1, 12 - Math.floor(12 * t / Math.max(1, d - 8))));
      return { light: HOTEL, cam: C([EVX, 2.4, 1.6], [EVX, 2.55, -1.27], 34, [EVX, 2.45, 1.0], null, 32), overlay: title("GOING DOWN", 250, 108, "#ffd86a") };
    case "lobbyopen": clerk({ face: s(11) ? "think" : "neutral", look: 0.3 }); me({ face: "nervous", arms: "hang", look: -0.5 }, [HX + 0.6, 0, 1.6]);
      return { light: HOTEL, cam: C([HX + 0.2, 1.9, 6.6], [HX + 0.2, 1.4, -1], 48, [HX + 0.2, 1.88, 5.4], null, 45), overlay: title("THE LOBBY", 250, 112, "#ffd86a") };
    case "who": clerk({ face: "talk", talk: K.E.talk(f), arms: s(14) ? "shrug" : "point", look: 0.2 }); me({ face: s(13) ? "shock" : "nervous", arms: "hang", look: -0.7 }, [HX + 0.75, 0, 1.5]);
      return { light: HOTEL, cam: C([HX + 0.15, 1.65, 6.0], [HX + 0.15, 1.2, -1.6], 42, [HX + 0.15, 1.62, 5.4], null, 40),
        overlay: both(tag("CLERK"), s(14) ? title("“I NEVER CALLED\nTHE ELEVATOR.”", 250, 88, "#ff5a4a") : s(13) ? title("“1208 WENT UP\n5 MINUTES AGO.”", 250, 88, "#ffd86a") : title("“WHO ARE YOU?”", 250, 100, "#ffd86a")) };
    case "choice": clerk({ face: "nervous", look: 0.3 }); me({ face: s(17) ? "scared" : "think", arms: s(17) ? "hang" : "chin", look: 0.2 }, [HX + 0.6, 0, 1.4]);
      return { light: HOTEL, cam: C([HX + 0.2, 1.9, 6.8], [HX + 0.2, 1.35, -1], 48), overlay: choice(K, "GO UP TO 1208", "CHECK THE CAMERA", 15, 16, 17) };
  }
}
