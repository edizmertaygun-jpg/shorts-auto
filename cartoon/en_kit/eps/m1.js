const SH = [[0, "hook"], [2, "bench"], [3, "case"], [4, "env1"], [5, "env2"], [6, "double"], [8, "rule"], [10, "watch"], [12, "choice"]];
const EPNAME = "THE PENNY DEAL · PART 1";
function EP(n, K) {
  const { t, f, put, C, FX, E } = K, s = (i) => f >= meta.anchors[i] - 4, talk = E.talk(f);
  const man = (o = {}) => put("stranger", 8, MAN, { legs: "sit", face: "smug", arms: "hang", look: -0.6, ...o });
  const you = (o = {}) => put("you", 6, YOU, { legs: "sit", face: "neutral", arms: "hang", look: 0.6, ...o });
  switch (n) {
    case "hook": you({ face: s(1) ? "think" : "wow", arms: s(1) ? "chin" : "hang" });
      return { cam: C([PX - 0.45, 1.6, 4.4], [PX - 0.45, 1.1, -0.4], 44, [PX - 0.45, 1.6, 3.6], null, 42), overlay: s(1) ? title("THINK FIRST...", 250, 104, "#ffd86a") : title("$1,000,000\nOR 1¢?", 250, 120, "#7ae08a") };
    case "bench": you({ look: 0.8 }); put("stranger", 8, [PX + 3 - Math.min(t, 45) / 15 * 1.25, 0, -0.2], { legs: t < 45 ? "walk" : "sit", phase: t / 16, face: "smug", arms: "hang", look: -0.6 }); return { cam: camBench(K, 50) };
    case "case": you({ face: "wow", look: 0.8 }); man({ arms: "hold", prop: { kind: "briefcase", hand: "r" } }); return { cam: camBench(K), overlay: title("TWO ENVELOPES", 250, 100) };
    case "env1": return { cam: camEnv(K, 1), overlay: tag("THE STRANGER", 1520) };
    case "env2": return { cam: camEnv(K, 2), overlay: tag("THE STRANGER", 1520) };
    case "double": { R.coin.visible = true; man({ face: "talk", talk, arms: "count" }); you({ face: "think", arms: "chin" });
      return { cam: C([PX + 0.2, 1.5, 3.6], [PX + 0.2, 1.0, -0.5], 44), overlay: both(tag("THE STRANGER"), title(s(7) ? "×2 EVERY DAY\nFOR 30 DAYS" : "1¢ → 2¢ → 4¢", 250, 104, "#7ae08a")) }; }
    case "rule": man({ face: s(9) ? "sly" : "talk", talk, arms: s(9) ? "point" : "count" });
      return { light: GOLD, cam: C([PX + 0.5, 1.5, 3.2], [PX + 0.5, 1.15, -0.4], 40, null, null, 36), overlay: both(tag("THE STRANGER"), title(s(9) ? "NO SWITCHING.\nEVER." : "ONE RULE", 250, 104, "#ff5a4a")) };
    case "watch": man({ face: s(11) ? "sly" : "neutral", talk, arms: s(11) ? "point" : "count", look: s(11) ? -0.6 : 0.2 }); you({ face: "nervous" }); FX.push({ kind: "sweat", pos: [YOU[0] + 0.3, 1.75, YOU[2] + 0.05], size: 0.3, t: t / 30 });
      return { light: GOLD, cam: camBench(K, 44), overlay: s(11) ? both(tag("THE STRANGER"), title("10 SECONDS", 250, 116, "#ff5a4a")) : title("TICK... TOCK...", 250, 100) };
    case "choice": you({ face: s(14) ? "nervous" : "think", arms: s(14) ? "shrug" : "chin" }); man({ arms: "hold", prop: { kind: "briefcase", hand: "r" } });
      return { light: GOLD, cam: camBench(K, 48), overlay: choice(K, "$1 MILLION TODAY", "THE DOUBLING PENNY", 12, 13, 14) };
  }
}
