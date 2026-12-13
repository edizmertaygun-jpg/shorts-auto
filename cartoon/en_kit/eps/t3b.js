const SH = [[0, "hook"], [2, "recap"], [3, "test"], [5, "badge"], [6, "gone"], [8, "ring"], [9, "home"], [11, "dont"], [12, "choice"]];
const EPNAME = "THE WRONG SUITCASE · PART 3";
function EP(n, K) {
  const { t, f, X, put, C, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [GX - 0.9, 0, 1.6], G = [GX - 0.1, 0, 1.0], W = [GX + 0.6, 0, 0.8];
  const grey = (o = {}) => put("grey", 9, G, { face: "determined", arms: "holdR", prop: BAG, look: -0.8, ...o });
  switch (n) {
    case "hook": grey({ arms: "reach" }); put("you", 7, P, { face: s(1) ? "shock" : "nervous", arms: "hang", look: 0.8 });
      return { light: GATE, cam: C([GX - 0.5, 1.9, 6], [GX - 0.5, 1.4, 0.5], 44, [GX - 0.5, 1.85, 5.2], null, 42), overlay: s(1) ? title("EMPTY.", 250, 120, "#ff5a4a") : title("HE OPENS IT", 250, 108, "#ffd86a") };
    case "recap": grey(); put("woman", 3, W, { face: "angry", arms: "hang", look: -0.5 }); put("you", 7, P, { face: "nervous", arms: "hang", look: 0.6 });
      return { light: GATE, cam: camWide(K, GX - 0.4), overlay: title("YOU GAVE IT\nAWAY", 250, 100, "#ffd86a") };
    case "test": grey({ face: s(4) ? "smug" : "talk", talk: K.E.talk(f), arms: s(4) ? "point" : "holdR" }); put("you", 7, P, { face: "nervous", arms: "hang", look: 0.8 });
      return { light: GATE, cam: C([GX - 0.4, 1.9, 5.2], [GX - 0.4, 1.4, 1], 44), overlay: both(tag("MAN IN GREY"), title(s(4) ? "“THAT WAS\nTHE TEST.”" : "“GOOD, YOU DIDN'T\nOPEN IT.”", 250, 94, "#ffd86a")) };
    case "badge": R.cu.badge.visible = true; R.cu.badge.rotation.z = 0.03;
      return { cam: K.C([EX, 0, 9.4], [EX, 0, 0], 34, [EX, 0, 8.6], null, 33), overlay: title("SECURITY?", 250, 108, "#ffd86a") };
    case "gone": R.coat.visible = true;
      return { light: TENSE, cam: C([GX + 0.2, 1.8, 5.4], [GX + 0.3, 0.9, 1.2], 44, [GX + 0.3, 1.6, 4.6], null, 40), overlay: s(7) ? title("ONLY HER\nRED COAT", 250, 100, "#ff5a4a") : title("SHE'S GONE.", 250, 108) };
    case "ring": R.coat.visible = true; R.coat.position.x = GX + 0.35 + (t % 20 < 10 ? 0.012 * Math.sin(t * 3) : 0);
      return { light: TENSE, cam: C([GX + 0.35, 1.9, 4.4], [GX + 0.35, 0.7, 1.3], 40, [GX + 0.35, 1.8, 3.8], null, 38), overlay: title("RING.\nRING.", 250, 112, "#ffd86a") };
    case "home": return { light: TENSE, cam: camPh(K, "home"), overlay: s(10) ? title("YOU LIVE\nALONE.", 250, 104, "#ff5a4a") : null };
    case "dont": grey({ face: "determined", talk: K.E.talk(f), arms: "point" }); put("you", 7, P, { face: "scared", arms: "holdR", prop: { kind: "phone", hand: "r" }, look: 0.8, tilt: shake });
      return { light: GATE, cam: C([GX - 0.4, 1.9, 5.2], [GX - 0.4, 1.4, 1], 44, [GX - 0.4, 1.9, 4.6], null, 42), overlay: both(tag("MAN IN GREY"), title("“DON'T ANSWER\nTHAT.”", 250, 100, "#ff5a4a")) };
    case "choice": grey({ face: "determined", arms: "hang" }); put("you", 7, P, { face: s(14) ? "scared" : "think", arms: s(14) ? "holdR" : "chin", prop: s(14) ? { kind: "phone", hand: "r" } : null, look: 0.5 });
      return { light: GATE, cam: camWide(K, GX - 0.4), overlay: choice(K, "ANSWER THE CALL", "GO WITH SECURITY", 12, 13, 14) };
  }
}
