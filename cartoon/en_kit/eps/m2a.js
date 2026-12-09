const SH = [[0, "hook"], [1, "most"], [2, "recap"], [3, "grab"], [4, "notebook"], [5, "d10"], [8, "lost"], [9, "key"], [10, "offer"], [13, "choice"]];
const EPNAME = "THE PENNY DEAL · PART 2";
function EP(n, K) {
  const { t, f, put, C, FX, E, shake } = K, s = (i) => f >= meta.anchors[i] - 4, talk = E.talk(f);
  const man = (o = {}) => put("stranger", 8, MAN, { legs: "sit", face: "smug", arms: "hang", look: -0.6, ...o });
  const you = (o = {}) => put("you", 6, YOU, { legs: "sit", face: "happy", arms: "hold", prop: { kind: "money", hand: "r" }, look: 0.6, ...o });
  switch (n) {
    case "hook": K.cash(60); you({ face: "grin" }); FX.push({ kind: "sparkle", pos: [YOU[0], 1.9, YOU[2] + 0.1], size: 0.6, t: t / 30 });
      return { cam: C([PX - 0.2, 1.6, 4.6], [PX + 0.3, 1.0, -0.4], 46, [PX - 0.2, 1.6, 3.8], null, 44), overlay: title("YOU TOOK\nTHE MILLION", 250, 110, "#7ae08a") };
    case "most": K.cash(60); man({ face: "smug" }); you(); return { cam: camBench(K), overlay: title("MOST PEOPLE DO.", 250, 100) };
    case "recap": return { cam: camEnv(K, 0) };
    case "grab": K.cash(60); you({ face: "grin", arms: "cheer", prop: null }); man(); return { cam: camBench(K, 48), overlay: title("CASH!", 250, 116, "#7ae08a") };
    case "notebook": K.cash(60); man({ face: "smug", arms: "hold", prop: { kind: "paper", hand: "r" } }); you({ face: "neutral" }); return { cam: C([PX + 0.5, 1.5, 3.4], [PX + 0.5, 1.1, -0.4], 42) };
    case "d10": { const day = s(7) ? 30 : s(6) ? 20 : 10, amt = { 10: "$5.12", 20: "$5,242.88", 30: "$5,368,709.12" }[day];
      return { cam: K.C([NX, 0, 7.4], [NX, -0.5, 0], 36, [NX, 0, 6.8], null, 35), overlay: both(title("DAY " + day, 250, 104, day === 30 ? "#ffd86a" : "#ffffff"), tag("THE STRANGER", 1520)) }; }
    case "lost": K.cash(60); you({ face: "shock", arms: "up", tilt: shake }); man({ face: "smug" }); FX.push({ kind: "exclaim", pos: [YOU[0] + 0.3, 2.1, YOU[2]], size: 0.4, t: 0 });
      return { light: DRAMA, cam: C([PX - 0.4, 1.6, 4.2], [PX - 0.2, 1.0, -0.4], 44, [PX - 0.4, 1.6, 3.4], null, 42), overlay: title("LOST:\n$4,368,709", 250, 108, "#ff5a4a") };
    case "key": R.key.rotation.y = 0.4 * Math.sin(t / 25); R.key.rotation.z = 0.15; return { cam: K.C([KX, 0.2, 9.4], [KX, -0.2, 0], 36, [KX, 0.2, 8.4], null, 34), overlay: title("AN OLD\nBRASS KEY", 250, 104, "#ffd86a") };
    case "offer": K.cash(60); man({ face: s(12) ? "sly" : "talk", talk, arms: s(11) ? "present" : "point" }); you({ face: "think" });
      return { light: GOLD, cam: C([PX + 0.5, 1.5, 3.4], [PX + 0.5, 1.15, -0.4], 40, null, null, 36),
        overlay: both(tag("THE STRANGER"), title(s(12) ? "“OR NOTHING\nAT ALL.”" : s(11) ? "“IT OPENS SOMETHING\nWORTH FAR MORE.”" : "“THE MILLION\nFOR THE KEY.”", 250, 96, "#ffd86a")) };
    case "choice": K.cash(60); you({ face: s(15) ? "nervous" : "think", arms: s(15) ? "shrug" : "chin", prop: null }); man({ arms: "present" });
      return { light: GOLD, cam: camBench(K, 48), overlay: choice(K, "KEEP THE MILLION", "TRADE IT FOR THE KEY", 13, 14, 15) };
  }
}
