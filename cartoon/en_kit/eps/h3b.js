const SH = [[0, "hook"], [2, "recap"], [3, "slam"], [4, "quiet"], [5, "knock"], [6, "plead"], [8, "yours"], [9, "buzz"], [10, "self"], [13, "stops"], [14, "front"], [15, "choice"]];
const EPNAME = "THE THIRD DOOR · PART 3";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, P = [CX + 0.2, 0, 1.2], s = (i) => f >= meta.anchors[i] - 4;
  const knock = () => { R.d3.position.x = CX + 1.5 + (t % 36 < 14 ? 0.02 * Math.sin(t * 2.4) : 0); };
  const front = () => { R.fd.position.x = CX - 1.5 + (t % 30 < 12 ? 0.03 * Math.sin(t * 2.6) : 0); };
  switch (n) {
    case "hook": put("you", 5, [CX + 0.8, 0, -0.9], { face: "scared", arms: "hang", look: 0.6, tilt: shake });
      return { light: flick(0.3), cam: C([CX + 0.2, 1.9, 6.6], [CX + 0.6, 1.35, -1.5], 46, [CX + 0.3, 1.85, 5.8], null, 44), overlay: s(1) ? title("THAT WAS THE\nEASY PART.", 250, 96, "#ff5a4a") : title("LOCKED.", 250, 116) };
    case "recap": put("double", 5, [MX + 1.3, 0, 0.05], { legs: "sit", face: "neutral", arms: "hang", blink: 1 }, "#5a5468");
      return { light: DIM, cam: C([MX + 0.6, 1.95, 9], [MX + 0.6, 1.4, -1], 50, [MX + 0.6, 1.9, 7.8], null, 48), overlay: title("A BACKWARDS\nCABIN", 250, 100, "#ffd86a") };
    case "slam": { const o = 1 - X.smooth(X.span(t, 2, 12)); R.d3.rotation.y = -0.9 * o; put("you", 5, [CX + 0.9, 0, -0.9], { face: "determined", arms: "reach", look: 0.8 });
      return { light: flick(0.4), cam: C([CX - 0.6, 1.8, 3.6], [CX + 1.4, 1.4, -2.4], 44, [CX - 0.3, 1.75, 3.0], null, 42), overlay: t > 10 ? title("CLICK.", 250, 116, "#ffd86a") : null }; }
    case "quiet": put("you", 5, P, { face: "nervous", arms: "hang", look: 0.6 });
      return { light: IN, cam: C([CX, 1.95, 7.6], [CX, 1.4, -1], 50, [CX, 1.9, 6.8], null, 48), overlay: title("QUIET.", 250, 116) };
    case "knock": knock(); put("you", 5, P, { face: "shock", arms: "up", look: 0.8 }); FX.push({ kind: "exclaim", pos: [CX + 1.5, 2.95, -2.2], size: 0.4, t: 0 });
      return { light: flick(0.3), cam: C([CX + 0.1, 1.9, 7], [CX + 0.5, 1.4, -1.5], 48), overlay: title("knock.\nknock.", 250, 100, "#ffd86a") };
    case "plead": knock(); return { light: flick(0.5), cam: C([CX + 1.4, 1.6, 2.4], [CX + 1.5, 1.4, -2.4], 40, [CX + 1.45, 1.55, 1.7], null, 38),
      overlay: both(tag("BEHIND THE DOOR"), title(s(7) ? "“IT'S RIGHT\nBEHIND ME.”" : "“PLEASE,\nLET ME IN.”", 250, 96, "#ffd86a")) };
    case "yours": put("you", 5, P, { face: "shock", arms: "facepalm", look: 0.7, tilt: shake });
      return { light: flick(0.4), cam: C([CX + 0.2, 1.8, 4.6], [CX + 0.2, 1.5, 0], 40, [CX + 0.2, 1.8, 4.0], null, 38), overlay: title("IT'S YOUR\nVOICE.", 250, 110, "#ff5a4a") };
    case "buzz": put("you", 5, P, { face: "scared", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.3, tilt: shake }); FX.push({ kind: "lines", pos: [P[0] + 0.5, 1.5, P[2] + 0.1], size: 0.5, t: t / 30 });
      return { light: flick(0.3), cam: C([CX + 0.2, 1.95, 6], [CX + 0.2, 1.4, 0.5], 44, [CX + 0.2, 1.9, 5.2], null, 42) };
    case "self": return { cam: camPhone(K, "self") };
    case "stops": put("you", 5, P, { face: "nervous", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.9 });
      return { light: DIM, cam: C([CX - 1.6, 1.9, 6.6], [CX + 0.8, 1.35, -2], 46, [CX - 1.1, 1.85, 5.4], null, 43), overlay: title("SILENCE.", 250, 116) };
    case "front": front(); put("you", 5, [CX - 0.1, 0, 1.4], { face: "shock", arms: "up", look: -0.8, tilt: shake }); FX.push({ kind: "exclaim", pos: [CX - 1.5, 2.95, -2.2], size: 0.45, t: 0 });
      return { light: flick(0.4), cam: C([CX - 0.5, 1.9, 7.4], [CX - 0.6, 1.4, -1.5], 50, [CX - 0.5, 1.85, 6.6], null, 48), overlay: title("THE FRONT\nDOOR?!", 250, 108, "#ff5a4a") };
    case "choice": front(); knock(); put("you", 5, P, { face: s(17) ? "scared" : "think", arms: s(17) ? "holdR" : "chin", prop: s(17) ? { kind: "phone", hand: "r" } : null, look: 0.2 });
      return { light: flick(0.3), cam: camRoom(K), overlay: choice(K, "OPEN THE THIRD DOOR", "CALL YOUR OWN NUMBER", 15, 16, 17) };
  }
}
