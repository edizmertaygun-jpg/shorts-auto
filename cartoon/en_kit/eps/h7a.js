const SH = [[0, "panel"], [1, "floors"], [2, "lobby"], [3, "key"], [4, "clerk"], [5, "press"], [6, "climb"], [7, "display"], [8, "slide"], [9, "hall"], [11, "room"], [12, "card"], [14, "choice"]];
const EPNAME = "THE MISSING FLOOR · PART 1";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [HX + 0.5, 0, 0.7], Q = [HX - 0.2, 0, -1.6], V = [EVX - 0.2, 0, 0.1];
  const me = (o = {}, p = P) => put("you", 5, p, { face: "neutral", arms: "hang", look: -0.4, ...o });
  const clerk = (o = {}) => put("clerk", 11, Q, { face: "neutral", arms: "hang", look: 0.4, ...o });
  const disp = (k) => { R.ev.disp[Math.max(0, Math.min(12, k - 1))].visible = true; };
  const hall = [REDHALL, HOTEL, 0.15];
  switch (n) {
    case "panel": R.kc.panel.visible = true; FX.push({ kind: "sparkle", pos: [KX + 0.45, 1.0, 0.3], size: 0.35, t: t / 30 });
      return { cam: K.C([KX, 0.3, 6.4], [KX, 0.3, 0], 34, [KX, 0.55, 4.8], [KX, 0.6, 0], 30), overlay: s(1) ? null : title("FLOOR 13?", 250, 112, "#ff5a4a") };
    case "floors": return { light: NIGHT, cam: K.C([HOX, 3, 26], [HOX, 14, -6], 50, [HOX, 3, 24], [HOX, 16, -6], 50), overlay: title("ONLY 12\nFLOORS", 250, 104, "#ffd86a") };
    case "lobby": clerk({ face: "smile" }); me({ arms: "holdR", prop: { kind: "bag", hand: "r" } });
      return { light: HOTEL, cam: C([HX + 0.2, 1.9, 6.6], [HX + 0.2, 1.4, -1], 48, [HX + 0.2, 1.88, 5.8], null, 46), overlay: title("1 AM", 250, 120, "#ffd86a") };
    case "key": R.kc.k1208.visible = true; R.kc.k1208.rotation.z = 0.04;
      return { cam: K.C([KX, 0, 9.4], [KX, 0, 0], 34, [KX, 0, 8.6], null, 33), overlay: title("ROOM 1208", 250, 104, "#ffd86a") };
    case "clerk": clerk({ face: "talk", talk: K.E.talk(f), arms: "point", look: 0.2 }); me({ face: "nervous", arms: "holdR", prop: { kind: "key", hand: "r" }, look: -0.7 }, [HX + 1.0, 0, 1.0]);
      return { light: HOTEL, cam: C([HX - 0.1, 1.6, 5.0], [HX - 0.1, 1.2, -1.6], 42, [HX - 0.1, 1.58, 4.4], null, 40),
        overlay: both(tag("CLERK"), title("“IF IT STOPS BETWEEN\nFLOORS, STAY INSIDE.”", 250, 84, "#ffd86a")) };
    case "press": disp(1); me({ face: "neutral", arms: "point", look: 0.7 }, V);
      return { light: HOTEL, cam: C([EVX, 1.8, 4.4], [EVX, 1.5, -1], 46, [EVX, 1.78, 3.8], null, 44), overlay: title("PRESS 12", 250, 108, "#ffd86a") };
    case "climb": { const k = Math.min(12, 1 + Math.floor(t / 4)); const stop = t > 50; disp(k); me({ face: stop ? "shock" : "nervous", arms: stop ? "up" : "hang", tilt: stop ? shake : 0, look: 0 }, V);
      return { light: stop ? flick(0.5) : HOTEL, flash: t > 50 && t < 54 ? 0.3 : 0, cam: C([EVX, 1.8, 4.0], [EVX, 1.6, -1], 46), overlay: stop ? title("STOP.", 250, 120, "#ff5a4a") : null }; }
    case "display": disp(13);
      return { light: flick(0.4), cam: C([EVX, 2.4, 1.6], [EVX, 2.55, -1.27], 34, [EVX, 2.45, 1.0], null, 32), overlay: title("FLOOR 13", 250, 112, "#ff5a4a") };
    case "slide": { const u = X.smooth(X.span(t, 4, 34)); R.ed[0].position.x = HWX - 0.36 - 0.7 * u; R.ed[1].position.x = HWX + 0.36 + 0.7 * u;
      return { light: hall, cam: C([HWX, 1.7, 7.6], [HWX, 1.5, -6], 46, [HWX, 1.7, 7.2], null, 44), overlay: t < 30 ? null : title("OPEN.", 250, 116, "#ff5a4a") }; }
    case "hall": R.ed[0].position.x = HWX - 1.1; R.ed[1].position.x = HWX + 1.1;
      return { light: hall, cam: C([HWX + 0.2, 1.75, 5.2], [HWX, 1.4, -6], 50, [HWX, 1.7, 2.2], null, 48), overlay: s(10) ? title("EVERY DOOR\nIS OPEN", 250, 100, "#ffd86a") : title("SO QUIET.", 250, 108) };
    case "room": R.ed[0].position.x = HWX - 1.1; R.ed[1].position.x = HWX + 1.1; R.under.material.emissiveIntensity = 2.5 + Math.sin(t / 4);
      return { light: hall, cam: C([HWX, 1.6, 0], [HWX, 1.4, -7], 40, [HWX, 1.5, -3.6], null, 38), overlay: title("EXCEPT\nROOM 1313", 250, 104, "#ff5a4a") };
    case "card": { const k = s(13) ? "k1313" : "k1208"; R.kc[k].visible = true; R.kc[k].rotation.z = s(13) ? 0.02 * Math.sin(t / 3) : 0.04;
      return { cam: K.C([KX, 0, 9.4], [KX, 0, 0], 34, [KX, 0, 8.4], null, 33), overlay: s(13) ? title("NOW IT\nSAYS 1313", 250, 100, "#ff5a4a") : title("IT'S WARM...", 250, 104, "#ffd86a") }; }
    case "choice": R.ed[0].position.x = HWX - 1.1; R.ed[1].position.x = HWX + 1.1;
      me({ face: s(16) ? "scared" : "think", arms: s(16) ? "holdR" : "chin", prop: s(16) ? { kind: "key", hand: "r" } : null, look: 0.2 }, [HWX - 0.3, 0, 4.2]);
      return { light: hall, cam: C([HWX + 0.3, 1.9, 8.4], [HWX, 1.35, -3], 48), overlay: choice(K, "KNOCK ON 1313", "PRESS 12 AGAIN", 14, 15, 16) };
  }
}
