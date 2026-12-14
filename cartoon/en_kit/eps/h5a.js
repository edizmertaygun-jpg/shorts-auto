const SH = [[0, "hook"], [1, "shut"], [2, "recap"], [3, "real"], [5, "front"], [8, "hands"], [10, "claim"], [12, "glow"], [13, "car"], [14, "choice"]];
const EPNAME = "THE THIRD DOOR · PART 5";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4;
  const PG = { kind: "paper", hand: "r" }, FD = [CX - 0.15, 0, -1.4], P = [CX + 0.4, 0, 1.0];
  const grey = (k) => { const a = [0xff, 0xff, 0xff], b = [0x8a, 0x84, 0x96]; return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
  const twin = (o = {}) => put("twin", 7, FD, { face: "sly", arms: "holdR", prop: PG, look: 0.6, ...o });
  const me = (o = {}, k = 0, p = P) => put("you", 5, p, { face: "scared", arms: "hang", look: -0.5, ...o }, k ? grey(k) : undefined);
  R.d3.visible = n === "hook" || (n === "shut" && t < 22);
  switch (n) {
    case "hook": { R.d3.rotation.y = -1.5; const u = X.smooth(X.span(t, 0, 30));
      put("you", 5, [CX + 1.4 - 0.9 * u, 0, -1.9 + 2.6 * u], { legs: u < 1 ? "run" : "stand", phase: t / 12, face: "determined", arms: "hang", look: -0.4 });
      return { light: flick(0.4), cam: C([CX + 0.2, 1.9, 7.2], [CX + 0.8, 1.35, -1.5], 48, [CX + 0.2, 1.85, 6.4], null, 46), overlay: title("AFTER IT!", 250, 116, "#ffd86a") }; }
    case "shut": R.d3.rotation.y = -1.5 * (1 - X.smooth(X.span(t, 0, 10))); me({ face: "shock", arms: "up", look: 0.8, tilt: shake }, 0, [CX + 0.5, 0, 0.6]);
      return { light: flick(0.5), flash: t > 21 && t < 25 ? 0.5 : 0, cam: C([CX + 0.3, 1.8, 5.6], [CX + 1.2, 1.35, -2], 44, [CX + 0.3, 1.75, 4.8], null, 42),
        overlay: t >= 22 ? title("IT MELTED\nINTO THE WALL", 250, 96, "#ff5a4a") : title("SLAM.", 250, 120, "#ff5a4a") };
    case "recap": R.pg.cancel.visible = true; R.pg.cancel.rotation.z = 0.03 * Math.sin(t / 9);
      return { cam: K.C([TX, 0, 9.4], [TX, 0, 0], 34, [TX, 0, 8.4], null, 33), overlay: title("THE STOLEN PAGE", 250, 100, "#ffd86a") };
    case "real": me({ face: s(4) ? "think" : "nervous", arms: s(4) ? "chin" : "hang", look: 0.2 }, 0, [CX, 0, 1.2]);
      return { light: IN, cam: camRoom(K), overlay: s(4) ? title("TWO DOORS.", 250, 110, "#ffd86a") : title("THE REAL\nCABIN", 250, 104) };
    case "front": twin({ face: s(7) ? "smug" : "sly" });
      return { light: IN, cam: C([CX - 0.15, 1.7, 3.8], [CX - 0.15, 1.3, -1.6], 40, [CX - 0.15, 1.68, 3.2], null, 38),
        overlay: s(7) ? title("EXACTLY\nLIKE YOU", 250, 104, "#ff5a4a") : s(6) ? title("NOT GREY\nANYMORE", 250, 104) : title("BY THE\nFRONT DOOR", 250, 100) };
    case "hands": { const k = s(9) ? 0.25 + 0.5 * X.smooth(X.span(f, meta.anchors[9], meta.anchors[9] + 40)) : 0.1;
      me({ face: s(9) ? "shock" : "nervous", arms: "reach", look: 0, tilt: s(9) ? shake : 0 }, k);
      return { light: s(9) ? flick(0.4) : IN, cam: C([CX + 0.4, 1.7, 5.4], [CX + 0.4, 1.2, 1.0], 40, [CX + 0.4, 1.68, 4.8], null, 38),
        overlay: s(9) ? title("TURNING\nGREY", 250, 110, "#ff5a4a") : title("YOUR HANDS...", 250, 100) }; }
    case "claim": twin({ face: "talk", talk: K.E.talk(f), arms: s(11) ? "holdR" : "point" }); me({ face: "scared" }, 0.75, [CX + 0.9, 0, 0.9]);
      return { light: flick(0.3), cam: C([CX + 0.35, 1.8, 6.4], [CX + 0.35, 1.3, -0.4], 44, [CX + 0.35, 1.75, 5.8], null, 42),
        overlay: both(tag("THE OTHER YOU"), title(s(11) ? "“THE PAGE\nDECIDES WHO.”" : "“ONLY ONE OF US\nLEAVES.”", 250, 96, "#ff5a4a")) };
    case "glow": twin({ face: "smug", arms: "up", prop: PG }); FX.push({ kind: "sparkle", pos: [FD[0] + 0.4, 2.4, FD[2] + 0.2], size: 0.6, t: t / 30 });
      return { light: [IN, DIM, 0.3], cam: C([CX - 0.1, 1.8, 3.8], [CX - 0.1, 1.5, -1.4], 38, [CX - 0.1, 1.8, 3.2], null, 36), overlay: title("STILL\nGLOWING", 250, 104, "#ffd86a") };
    case "car": FX.push({ kind: "puff", pos: [OX - 4.4, 0.5, 0.5], size: 0.8, t: t / 30 });
      return { light: NIGHT, cam: C([OX - 1.8, 2.0, 10.0], [OX - 2.4, 1.0, 0.2], 44, [OX - 1.9, 1.95, 9.0], null, 42), overlay: title("IT STARTED\nBY ITSELF", 250, 100, "#ff5a4a") };
    case "choice": twin({ face: "sly" }); me({ face: s(16) ? "scared" : "think", arms: s(16) ? "hang" : "chin", look: -0.6 }, 0.75, [CX + 1.0, 0, 0.9]);
      return { light: flick(0.3), cam: C([CX + 0.4, 1.9, 7.2], [CX + 0.4, 1.4, -1], 50), overlay: choice(K, "GRAB THE PAGE", "RUN FOR THE CAR", 14, 15, 16) };
  }
}
