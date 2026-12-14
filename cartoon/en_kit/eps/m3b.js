const SH = [[0, "hook"], [2, "recap"], [3, "dawn"], [4, "d29"], [5, "beat"], [6, "back"], [7, "pile"], [9, "count"], [11, "trucks"], [12, "check"], [14, "choice"]];
const EPNAME = "THE PENNY DEAL · PART 3";
function EP(n, K) {
  const { t, f, put, C, FX, E, shake } = K, s = (i) => f >= meta.anchors[i] - 4, talk = E.talk(f);
  const you = (o = {}) => put("you", 6, YOU, { legs: "sit", face: "happy", arms: "hang", look: 0.6, ...o });
  const man = (o = {}) => put("stranger", 8, [PX + 1.0, 0, 0.55], { face: "smug", arms: "hold", prop: { kind: "briefcase", hand: "r" }, look: -0.6, ...o });
  const fr = (o = {}) => put("friend", 4, [PX + 2.4, 0, 1.6], { face: "shock", arms: "up", look: 0.6, ...o });
  const wide = (v = 50) => K.C([PX + 1.9, 2.4, 11.2], [PX + 1.9, 1.3, -2], v, [PX + 1.9, 2.35, 10.4], null, v - 2);
  switch (n) {
    case "hook": R.coin.visible = true; you({ face: s(1) ? "grin" : "smug", arms: s(1) ? "cheer" : "cross" });
      return { light: GOLD, cam: C([PX - 0.45, 1.6, 4.4], [PX - 0.3, 1.1, -0.4], 44, [PX - 0.45, 1.6, 3.6], null, 42), overlay: s(1) ? title("IT PAID OFF!", 250, 110, "#7ae08a") : title("YOU WAITED\nFOR DAY 30", 250, 104, "#ffd86a") };
    case "recap": return { cam: camEnv(K, 2), overlay: title("THE DOUBLING PENNY", 250, 96, "#ffd86a") };
    case "dawn": R.coin.visible = true; you({ face: "think", arms: "chin" }); return { light: GOLD, cam: camBench(K, 50), overlay: title("DAY 30", 250, 116, "#ffd86a") };
    case "d29": R.coin.visible = true; you({ face: "wow", arms: "cheer" }); FX.push({ kind: "sparkle", pos: [PX + 0.6, 1.6, 0], size: 0.7, t: t / 30 });
      return { light: GOLD, cam: camBench(K, 50), overlay: dayCard(30, "$5,368,709.12", "#ffd86a") };
    case "beat": you({ face: "grin", arms: "cheer" }); FX.push({ kind: "money", pos: [YOU[0], 2.2, YOU[2] + 0.2], size: 0.8, t: t / 30 });
      return { light: GOLD, cam: C([PX - 0.2, 1.6, 4.6], [PX + 0.1, 1.0, -0.4], 46, [PX - 0.2, 1.6, 3.9], null, 44), overlay: title("+$2,368,709.12", 250, 104, "#7ae08a") };
    case "back": man({ face: "talk", talk, arms: "present", prop: null }); you({ face: "happy" });
      return { light: GOLD, cam: C([PX + 0.3, 1.7, 6.4], [PX + 0.3, 1.2, 0], 44, [PX + 0.3, 1.7, 5.8], null, 42), overlay: both(tag("THE STRANGER"), title("“CONGRATULATIONS.”", 250, 96, "#ffd86a")) };
    case "pile": { R.pile.visible = true; const k = Math.min(1, t / 20); R.pile.scale.set(1, 0.2 + 0.8 * k, 1); FX.push({ kind: "dust", pos: [PX + 3.6, 0.6, -1.0], size: 1.4, t: t / 30 });
      you({ face: "shock", arms: "up", tilt: shake });
      return { light: GOLD, cam: wide(), overlay: s(8) ? title("ALL PENNIES.", 250, 110, "#ff9a4a") : title("A MOUNTAIN\nOF COPPER", 250, 104, "#ffd86a") }; }
    case "count": R.pile.visible = true; R.pile.scale.set(1, 1, 1);
      return { light: GOLD, cam: K.C([PX + 3.6, 1.6, 5.0], [PX + 3.6, 1.2, -3.6], 44, [PX + 3.6, 1.6, 4.0], null, 42),
        overlay: s(10) ? title("OVER\n1,300 TONS", 250, 108, "#ff9a4a") : title("536,870,912\nPENNIES", 250, 104, "#ffd86a") };
    case "trucks": R.pile.visible = true; R.pile.scale.set(1, 1, 1); fr({ face: "shock", arms: "up", talk }); you({ face: "nervous" });
      return { light: GOLD, cam: wide(48), overlay: both(tag("YOUR FRIEND"), title("“54 BIG TRUCKS!”", 250, 100, "#ffd86a")) };
    case "check": R.pile.visible = true; R.pile.scale.set(1, 1, 1); man({ face: s(13) ? "sly" : "smug", talk: s(13) ? talk : 0, arms: "present", prop: { kind: "paper", hand: "r" } }); you({ face: "think", arms: "chin" });
      return { light: GOLD, cam: C([PX + 0.3, 1.7, 6.4], [PX + 0.3, 1.2, 0], 44, [PX + 0.3, 1.7, 5.8], null, 42),
        overlay: s(13) ? both(tag("THE STRANGER"), title("“$4 MILLION\nON PAPER.”", 250, 100, "#7ae08a")) : title("ONE CHECK", 250, 110, "#ffd86a") };
    case "choice": R.pile.visible = true; R.pile.scale.set(1, 1, 1); man({ prop: { kind: "paper", hand: "r" } }); you({ face: s(16) ? "nervous" : "think", arms: s(16) ? "shrug" : "chin" });
      return { light: GOLD, cam: wide(), overlay: choice(K, "KEEP THE PENNIES", "TAKE THE $4M CHECK", 14, 15, 16) };
  }
}
