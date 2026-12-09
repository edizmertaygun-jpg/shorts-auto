const SH = [[0, "hook"], [2, "recap"], [3, "handle"], [4, "reveal"], [6, "mirror"], [7, "double"], [8, "table"], [9, "book"], [11, "speak"], [14, "choice"]];
const EPNAME = "THE THIRD DOOR · PART 2";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, P = [CX + 0.6, 0, 1.0], s = (i) => f >= meta.anchors[i] - 4;
  const dbl = (o = {}) => put("double", 5, [MX + 1.3, 0, 0.05], { legs: "sit", face: "neutral", arms: "hang", blink: 1, ...o }, "#5a5468");
  switch (n) {
    case "hook": R.d3.rotation.y = -0.6 * X.smooth(X.span(t, 10, 50)); put("you", 5, P, { face: "scared", arms: "reach", look: 0.9, tilt: shake });
      return { light: flick(0.4), cam: C([CX + 0.4, 1.9, 6.4], [CX + 1, 1.4, -1.5], 47, [CX + 0.6, 1.88, 5.4], null, 45), overlay: s(1) ? title("YOU JUST DID.", 250, 110, "#ff5a4a") : title("NEVER OPEN\nTHIS DOOR", 250, 104) };
    case "recap": R.d3.rotation.y = -0.6; return { light: flick(0.3), cam: camDoor(K), overlay: (title("“IT'S ME,\nYOUR HOST.”", 250, 92, "#ffd86a")) };
    case "handle": { const o = X.smooth(X.span(t, 4, K.d - 4)); R.d3.rotation.y = -0.6 - 1.0 * o; put("you", 5, [CX + 0.7, 0, 0.2], { face: "nervous", arms: "reach", look: 0.9 });
      return { light: flick(0.4), cam: C([CX - 0.6, 1.8, 3.2], [CX + 1.4, 1.4, -2.4], 42, [CX - 0.2, 1.75, 2.5], null, 40) }; }
    case "reveal": dbl(); return { light: DIM, cam: C([MX + 0.6, 1.95, 9], [MX + 0.6, 1.4, -1], 50, [MX + 0.6, 1.9, 7.6], null, 48), overlay: title("YOUR CABIN?!", 250, 108, "#ffd86a") };
    case "mirror": dbl(); return { light: DIM, cam: C([MX - 1.2, 1.9, 6.5], [MX, 1.4, -1.5], 48, [MX + 0.4, 1.9, 6.2], null, 48), overlay: title("EVERYTHING\nIS BACKWARDS", 250, 96) };
    case "double": dbl(); return { light: [DIM, IN, 0.3], cam: C([MX + 1.3, 1.7, 5.4], [MX + 1.3, 1.1, 0], 40, [MX + 1.3, 1.6, 4.4], null, 38), overlay: title("WEARING\nYOUR JACKET", 250, 100, "#ff5a4a") };
    case "table": dbl(); return { light: DIM, cam: C([MX - 1, 1.6, 2.8], [MX - 1, 0.5, 0.3], 40, [MX - 1, 1.3, 2.0], null, 36) };
    case "book": return { cam: K.C([BX, 0, 9.4], [BX, 0, 0], 34, [BX, 0, 8.4], null, 33), overlay: s(10) ? title("YOUR HANDWRITING", 250, 84, "#ffd86a") : null };
    case "speak": dbl({ face: s(12) ? "talk" : "neutral", talk: s(12) ? E_talk(K) : 0, arms: s(13) ? "point" : "hang" });
      return { light: flick(0.5), cam: C([MX + 1.3, 1.7, 5], [MX + 1.3, 1.15, 0], 38, null, null, 35),
        overlay: s(12) ? both(tag("THE OTHER YOU"), title(s(13) ? "“IT'S COMING\nBACK.”" : "“CLOSE\nTHE DOOR.”", 250, 100, "#ff5a4a")) : null };
    case "choice": dbl({ arms: "point" }); put("you", 5, [MX - 0.2, 0, 1.6], { face: s(16) ? "scared" : "think", arms: s(16) ? "shrug" : "chin", look: 0.5 });
      return { light: flick(0.3), cam: C([MX + 0.4, 1.9, 7.4], [MX + 0.4, 1.4, -1], 50), overlay: choice(K, "READ THE GUEST BOOK", "LOCK THE DOOR", 14, 15, 16) };
  }
}
const E_talk = (K) => K.E.talk(K.f);
