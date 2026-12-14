const SH = [[0, "hook"], [2, "recap"], [3, "grab"], [4, "notebook"], [5, "lost"], [6, "offer"], [8, "cases"], [10, "knows"], [11, "pick"], [12, "empty"], [14, "switch"], [15, "choice"]];
const EPNAME = "THE PENNY DEAL · PART 3";
function EP(n, K) {
  const { t, f, put, C, FX, E, shake } = K, s = (i) => f >= meta.anchors[i] - 4, talk = E.talk(f);
  const man = (o = {}) => put("stranger", 8, MAN, { legs: "sit", face: "smug", arms: "hang", look: -0.6, ...o });
  const you = (o = {}) => put("you", 6, YOU, { legs: "sit", face: "happy", arms: "hold", prop: { kind: "money", hand: "r" }, look: 0.6, ...o });
  const pick = () => { R.cases[0].scale.setScalar(1.12 + 0.03 * Math.sin(K.t / 4)); FX.push({ kind: "sparkle", pos: [BX - 1.2, 0.62, 0.2], size: 0.5, t: K.t / 30 }); };
  const camCases = (z0 = 10.2, z1 = 9.6) => K.C([BX, 0.1, z0], [BX, 0.1, 0], 40, [BX, 0.1, z1], null, 39);
  switch (n) {
    case "hook": K.cash(60); you({ face: s(1) ? "nervous" : "grin" }); FX.push({ kind: "sparkle", pos: [YOU[0], 1.9, YOU[2] + 0.1], size: 0.6, t: t / 30 });
      return { light: GOLD, cam: C([PX, 1.6, 5.0], [PX + 0.3, 1.0, -0.4], 46, [PX, 1.6, 4.3], null, 44), overlay: s(1) ? title("SMART MOVE...\nOR A MISTAKE?", 250, 100, "#ffd86a") : title("YOU TOOK\n$3 MILLION", 250, 108, "#7ae08a") };
    case "recap": return { cam: camEnv(K, 2), overlay: title("THE DOUBLING PENNY", 250, 96, "#ffd86a") };
    case "grab": K.cash(60); you({ face: "grin", arms: "cheer", prop: null }); man({ face: "happy", arms: "present" });
      return { light: GOLD, cam: camBench(K, 48), overlay: title("$3,000,000", 250, 116, "#7ae08a") };
    case "notebook": return { cam: K.C([NX, 0, 7.4], [NX, -0.5, 0], 36, [NX, 0, 6.8], null, 35), overlay: both(title("DAY 30", 250, 110, "#ffd86a"), tag("THE STRANGER", 1520)) };
    case "lost": K.cash(60); you({ face: "shock", arms: "up", prop: null, tilt: shake }); man({ face: "smug" }); FX.push({ kind: "exclaim", pos: [YOU[0] + 0.3, 2.1, YOU[2]], size: 0.4, t: 0 });
      return { light: DRAMA, cam: C([PX - 0.4, 1.6, 4.2], [PX - 0.2, 1.0, -0.4], 44, [PX - 0.4, 1.6, 3.4], null, 42), overlay: title("LEFT ON THE TABLE:\n$2,368,709.12", 250, 92, "#ff5a4a") };
    case "offer": K.cash(60); man({ face: s(7) ? "sly" : "talk", talk, arms: s(7) ? "present" : "point" }); you({ face: "think" });
      return { light: GOLD, cam: C([PX + 0.5, 1.5, 3.4], [PX + 0.5, 1.15, -0.4], 40, null, null, 36),
        overlay: both(tag("THE STRANGER"), title(s(7) ? "“WINNERS GET\nONE FREE GAME.”" : "“YOUR 3 MILLION\nIS SAFE.”", 250, 96, "#ffd86a")) };
    case "cases": return { cam: camCases(11, 10), overlay: s(9) ? title("ONE HOLDS\n$10 MILLION", 250, 100, "#7ae08a") : title("3 BRIEFCASES", 250, 104, "#ffd86a") };
    case "knows": K.cash(60); man({ face: "sly", arms: "cross" }); you({ face: "nervous", prop: null });
      return { light: GOLD, cam: C([PX + 0.5, 1.5, 3.6], [PX + 0.5, 1.15, -0.4], 40, null, null, 37), overlay: title("HE KNOWS\nWHERE IT IS", 250, 100, "#ffd86a") };
    case "pick": pick(); return { cam: camCases(), overlay: title("YOU PICK\nCASE 1", 250, 104) };
    case "empty": pick(); if (s(13)) { R.cases[2].visible = false; R.open3.visible = true; }
      return { cam: camCases(9.8, 9.4), overlay: s(13) ? title("CASE 3: EMPTY", 250, 100, "#ff5a4a") : title("HE OPENS\nCASE 3", 250, 104) };
    case "switch": K.cash(60); man({ face: "talk", talk, arms: "point" }); you({ face: "think", arms: "chin", prop: null });
      return { light: GOLD, cam: C([PX + 0.5, 1.5, 3.4], [PX + 0.5, 1.15, -0.4], 40, null, null, 36), overlay: both(tag("THE STRANGER"), title("“WANT TO SWITCH\nTO CASE 2?”", 250, 96, "#ffd86a")) };
    case "choice": pick(); R.cases[2].visible = false; R.open3.visible = true; R.cases[1].scale.setScalar(1.04 + 0.03 * Math.sin(t / 3));
      return { cam: K.C([BX, -0.7, 10.4], [BX, -0.7, 0], 40), overlay: choice(K, "KEEP CASE 1", "SWITCH TO CASE 2", 15, 16, 17) };
  }
}
