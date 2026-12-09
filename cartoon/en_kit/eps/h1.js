const SH = [[0, "hook"], [2, "outside"], [3, "door"], [4, "note"], [6, "send"], [7, "photo"], [8, "host1"], [10, "knock"], [11, "voice"], [13, "buzz"], [14, "host2"], [15, "stare"], [16, "choice"]];
const EPNAME = "THE THIRD DOOR · PART 1";
function EP(n, K) {
  const { t, f, put, C, flick, shake, FX } = K, P = [CX - 0.5, 0, 1.3], s = (i) => f >= meta.anchors[i] - 4;
  const knock = () => { R.d3.position.x = CX + 1.5 + (t % 36 < 14 ? 0.025 * Math.sin(t * 2.4) : 0); };
  switch (n) {
    case "hook": put("you", 5, P, { face: s(1) ? "shock" : "think", arms: s(1) ? "up" : "chin", look: 0.6 });
      return { cam: C([CX, 1.95, 7.6], [CX, 1.4, -1], 50, [CX, 1.88, 6.6], null, 48), overlay: s(1) ? title("SO WHY\nARE THERE 3?", 250, 104, "#ff5a4a") : title("2 DOORS IN\nTHE PHOTOS", 250, 100) };
    case "outside": return { light: NIGHT, cam: camOut(K), overlay: title("00:00", 270, 140, "#ffd86a") };
    case "door": return { light: flick(0.3), cam: camDoor(K), overlay: title("SAME COLOR\nAS THE WALL", 250, 92) };
    case "note": return { cam: C([CX + 1.5, 1.62, 1.6], [CX + 1.5, 1.62, -2.4], 26, [CX + 1.5, 1.62, 1.1], null, 24) };
    case "send": put("you", 5, P, { face: "nervous", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.4 }); return { cam: camRoom(K) };
    case "photo": return { cam: camPhone(K, "photo") };
    case "host1": return { cam: camPhone(K, "host1") };
    case "knock": knock(); put("you", 5, [CX - 0.3, 0, 1.6], { face: "shock", arms: "up", tilt: shake, look: 0.8 }); FX.push({ kind: "exclaim", pos: [CX + 1.5, 2.95, -2.2], size: 0.45, t: 0 });
      return { light: flick(0.4), cam: C([CX + 0.1, 1.9, 7], [CX + 0.5, 1.4, -1.5], 48), overlay: title("KNOCK.\nKNOCK.", 250, 116, "#ff5a4a") };
    case "voice": knock(); return { light: flick(0.5), cam: C([CX + 1.4, 1.6, 2.4], [CX + 1.5, 1.4, -2.4], 40, [CX + 1.45, 1.55, 1.7], null, 38),
      overlay: both(tag("BEHIND THE DOOR"), title(s(12) ? "“I CAME TO FIX\nTHE HEATING.”" : "“IT'S ME,\nYOUR HOST.”", 250, 92, "#ffd86a")) };
    case "buzz": put("you", 5, P, { face: "scared", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.3, tilt: shake }); FX.push({ kind: "lines", pos: [P[0] + 0.5, 1.5, P[2] + 0.1], size: 0.5, t: t / 30 });
      return { light: flick(0.3), cam: C([CX - 0.5, 1.95, 6], [CX - 0.5, 1.4, 0.5], 44, [CX - 0.5, 1.9, 5.2], null, 42) };
    case "host2": return { cam: camPhone(K, "host2") };
    case "stare": knock(); put("you", 5, P, { face: "scared", arms: "hang", look: 0.9, tilt: shake });
      return { light: flick(0.5), cam: C([CX - 1.6, 1.9, 6.6], [CX + 0.8, 1.35, -2], 46, [CX - 1.1, 1.85, 5.4], null, 43), overlay: title("THEN WHO\nIS KNOCKING?", 250, 100, "#ff5a4a") };
    case "choice": knock(); put("you", 5, P, { face: s(18) ? "scared" : "think", arms: s(18) ? "shrug" : "chin", look: 0.5 });
      return { light: flick(0.3), cam: camRoom(K), overlay: choice(K, "OPEN THE THIRD DOOR", "RUN TO YOUR CAR", 16, 17, 18) };
  }
}
