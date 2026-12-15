const SH = [[0, "hook"], [1, "scream"], [2, "recap"], [3, "warm"], [5, "plead"], [6, "gone"], [7, "hands"], [8, "dawn"], [9, "home"], [11, "review"], [13, "choice"]];
const EPNAME = "THE THIRD DOOR · FINALE";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4;
  const PG = { kind: "paper", hand: "r" }, FD = [CX - 0.15, 0, -1.4], P = [CX + 0.5, 0, 0.6];
  const grey = (k) => { const a = [0xff, 0xff, 0xff], b = [0x8a, 0x84, 0x96]; return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
  const twin = (o = {}, tint) => put("twin", 7, FD, { face: "shock", arms: "reach", look: 0.6, ...o }, tint);
  const me = (o = {}, k = 0, p = P) => put("you", 5, p, { face: "determined", arms: "holdR", prop: PG, look: -0.5, ...o }, k ? grey(k) : undefined);
  if (!R.car0) R.car0 = R.car.position.clone(); R.car.position.copy(R.car0);
  switch (n) {
    case "hook": { const u = X.smooth(X.span(t, 0, 14));
      twin({ face: u < 1 ? "sly" : "shock", arms: u < 1 ? "holdR" : "reach", prop: u < 0.6 ? PG : null });
      me({ arms: u < 0.6 ? "reach" : "holdR", prop: u < 0.6 ? null : PG, face: "determined" }, 0.75, [CX + 0.9 - 0.4 * u, 0, 0.9 - 0.3 * u]);
      return { light: flick(0.4), cam: C([CX + 0.4, 1.9, 6.6], [CX + 0.4, 1.35, -0.6], 46, [CX + 0.4, 1.85, 5.8], null, 44), overlay: title(u < 0.6 ? "GRAB IT!" : "GOT IT!", 250, 116, "#ffd86a") }; }
    case "scream": twin({ face: "shock", talk: K.E.talk(f), arms: "up", tilt: shake });
      return { light: flick(0.6), flash: t < 4 ? 0.4 : 0, cam: C([CX - 0.15, 1.7, 3.8], [CX - 0.15, 1.3, -1.6], 40, [CX - 0.15, 1.68, 3.0], null, 37), overlay: title("IT SCREAMS\nIN YOUR VOICE", 250, 96, "#ff5a4a") };
    case "recap": me({ face: "scared", arms: "hang", prop: null }, 0.6, [CX + 0.8, 0, 0.9]); twin({ face: "sly", arms: "holdR", prop: PG });
      return { light: DIM, cam: C([CX + 0.3, 1.95, 8.4], [CX + 0.3, 1.4, -1], 50, [CX + 0.3, 1.9, 7.6], null, 48), overlay: title("THE OTHER YOU", 250, 104, "#ffd86a") };
    case "warm": { const k = s(4) ? "holds" : "warm"; R.pg[k].visible = true; R.pg[k].rotation.z = 0.03 * Math.sin(t / 9);
      if (s(4)) FX.push({ kind: "sparkle", pos: [TX + 0.9, 0.9, 0.4], size: 0.5, t: t / 30 });
      return { cam: K.C([TX, 0, 9.4], [TX, 0, 0], 34, [TX, 0, 8.4], null, 33), overlay: s(4) ? null : title("NEW WORDS...", 250, 100, "#ffd86a") }; }
    case "plead": twin({ face: "talk", talk: K.E.talk(f), arms: "point" }, grey(0.3));
      return { light: flick(0.3), cam: C([CX - 0.15, 1.7, 3.8], [CX - 0.15, 1.3, -1.6], 40, [CX - 0.15, 1.68, 3.2], null, 38),
        overlay: both(tag("THE OTHER YOU"), title("“KEEP IT SAFE,\nOR IT STARTS\nAGAIN.”", 250, 90, "#ff5a4a")) };
    case "gone": { const u = X.smooth(X.span(t, 4, 26));
      if (u < 0.9) twin({ face: "sad", arms: "reach", look: 0.2 }, grey(0.3 + 0.7 * u));
      FX.push({ kind: "puff", pos: [FD[0], 1.4, FD[2] + 0.3], size: 1.2, t: Math.min(1, t / 34) });
      return { light: flick(0.4), cam: C([CX - 0.1, 1.8, 4.6], [CX - 0.1, 1.3, -1.6], 42, [CX - 0.1, 1.78, 4.0], null, 40), overlay: title("SMOKE.", 250, 116) }; }
    case "hands": { const k = 0.75 * (1 - X.smooth(X.span(t, 4, 34)));
      me({ face: k < 0.2 ? "grin" : "nervous", arms: "reach", prop: null, look: 0 }, k, [CX + 0.4, 0, 1.0]);
      return { light: IN, cam: C([CX + 0.4, 1.7, 5.4], [CX + 0.4, 1.2, 1.0], 40, [CX + 0.4, 1.68, 4.8], null, 38), overlay: title("PINK AGAIN", 250, 110, "#9ae6a0") }; }
    case "dawn": { const u = X.smooth(X.span(t, 0, K.d)); R.car.position.x = R.car0.x + 9 * u * Math.cos(0.25); R.car.position.z = R.car0.z - 9 * u * Math.sin(0.25);
      if (t % 10 < 8) FX.push({ kind: "puff", pos: [R.car.position.x - 2, 0.5, R.car.position.z + 0.4], size: 0.7, t: (t % 10) / 10 });
      return { light: DAWN, cam: camOut(K, 18, 16), overlay: title("SUNRISE.", 250, 112, "#ffd86a") }; }
    case "home": camPhone(K, "photo3"); return { cam: K.C([NX, -0.45, 6.2], [NX, -0.5, 0], 34, null, null, 31), overlay: s(10) ? title("THREE DOORS", 250, 104, "#ff5a4a") : title("THE LISTING", 250, 104) };
    case "review": camPhone(K, "listing"); return { cam: K.C([NX, -0.45, 6.2], [NX, -0.5, 0], 34, null, null, 31), overlay: s(12) ? null : title("A NEW REVIEW", 250, 100, "#ffd86a") };
    case "choice": R.out3.visible = true; R.outL.intensity = 6 + Math.sin(t / 5);
      return { light: [NIGHT, IN, 0.15], cam: camOut(K, 13, 12), overlay: both(s(14) ? null : title("PICK THE\nNEXT STORY", 250, 100, "#ffd86a"), choice(K, "THE MISSING FLOOR", "THE LIGHTHOUSE RADIO", 14, 15, 16)) };
  }
}
