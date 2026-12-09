const SH = [[0, "hook"], [1, "laugh"], [2, "recap"], [3, "d1"], [5, "friend"], [6, "d20"], [8, "nobody"], [9, "d29"], [10, "back"], [11, "offer"], [13, "choice"]];
const EPNAME = "THE PENNY DEAL · PART 2";
function EP(n, K) {
  const { t, f, put, C, FX, E, shake } = K, s = (i) => f >= meta.anchors[i] - 4, talk = E.talk(f);
  const you = (o = {}) => put("you", 6, YOU, { legs: "sit", face: "neutral", arms: "hang", look: 0.6, ...o });
  const fr = (o = {}) => put("friend", 4, [PX + 0.6, 0, 0.5], { face: "laugh", arms: "hip", look: -0.6, ...o });
  switch (n) {
    case "hook": R.coin.visible = true; you({ face: "smug", arms: "hold", prop: { kind: "coin", hand: "r" } }); return { cam: C([PX - 0.45, 1.6, 4.4], [PX - 0.3, 1.1, -0.4], 44, [PX - 0.45, 1.6, 3.6], null, 42), overlay: title("YOU PICKED\nTHE PENNY", 250, 108, "#ffd86a") };
    case "laugh": you({ face: "nervous" }); fr(); FX.push({ kind: "lines", pos: [PX + 1.1, 1.9, 0.5], size: 0.5, t: t / 30 }); return { cam: camBench(K, 50), overlay: title("HA HA HA!", 250, 116) };
    case "recap": return { cam: camEnv(K, 0) };
    case "d1": { R.coin.visible = true; const day = s(4) ? 10 : 1; you({ face: "think", arms: "chin" }); stack(K, day);
      return { cam: camBench(K), overlay: dayCard(day, day === 1 ? "1¢" : "$5.12") }; }
    case "friend": R.coin.visible = true; stack(K, 10); fr({ face: "laugh", talk, arms: "point" }); you({ face: "sad" });
      return { cam: C([PX + 0.4, 1.7, 4.4], [PX + 0.4, 1.2, 0], 44), overlay: both(tag("YOUR FRIEND"), title("“A MILLION FOR\nFIVE BUCKS?”", 250, 100, "#ffd86a")) };
    case "d20": { const day = s(7) ? 25 : 20; stack(K, day); you({ face: day === 25 ? "wow" : "happy" }); return { cam: camBench(K, 48), overlay: dayCard(day, day === 20 ? "$5,242.88" : "$167,772.16") }; }
    case "nobody": stack(K, 27); fr({ face: "shock", arms: "up", look: -0.3 }); you({ face: "smug", arms: "cross" }); return { cam: camBench(K, 50), overlay: title("NOBODY'S\nLAUGHING NOW", 250, 104, "#7ae08a") };
    case "d29": stack(K, 29); you({ face: "wow", arms: "cheer" }); FX.push({ kind: "sparkle", pos: [PX + 1.9, 1.6, 0], size: 0.7, t: t / 30 }); return { light: GOLD, cam: camBench(K, 50), overlay: dayCard(29, "$2,684,354.56", "#ffd86a") };
    case "back": stack(K, 29); you({ face: "neutral" }); put("stranger", 8, [PX + 3.2 - Math.min(t, 50) / 50 * 2.2, 0, 0.55], { legs: t < 50 ? "walk" : "stand", phase: t / 16, face: "smug", arms: "hold", prop: { kind: "briefcase", hand: "r" }, look: -0.6 });
      return { light: GOLD, cam: K.C([PX + 0.4, 1.7, 6.6], [PX + 0.4, 1.15, -0.2], 50), overlay: title("HE'S BACK", 250, 110, "#ffd86a") };
    case "offer": stack(K, 29); put("stranger", 8, [PX + 1.0, 0, 0.55], { face: s(12) ? "sly" : "talk", talk, arms: s(12) ? "present" : "count", look: -0.6, prop: s(12) ? { kind: "money", hand: "r" } : null }); you({ face: "think", arms: "chin" });
      return { light: GOLD, cam: C([PX + 0.3, 1.6, 5], [PX + 0.3, 1.15, 0], 44, [PX + 0.3, 1.6, 4.4], null, 42),
        overlay: both(tag("THE STRANGER"), title(s(12) ? "“$3 MILLION CASH.\nRIGHT NOW.”" : "“TOMORROW:\nOVER $5 MILLION.”", 250, 96, "#ffd86a")) };
    case "choice": stack(K, 29); put("stranger", 8, [PX + 1.0, 0, 0.55], { face: "smug", arms: "hold", prop: { kind: "briefcase", hand: "r" }, look: -0.6 }); you({ face: s(15) ? "nervous" : "think", arms: s(15) ? "shrug" : "chin" });
      return { light: GOLD, cam: K.C([PX + 0.3, 1.7, 6.8], [PX + 0.3, 1.15, -0.2], 50), overlay: choice(K, "TAKE $3 MILLION NOW", "WAIT FOR DAY 30", 13, 14, 15) };
  }
}
