const SH = [[0, "hook"], [2, "recap"], [3, "smile"], [6, "bag"], [7, "lean"], [9, "cctv"], [12, "choice"]];
const EPNAME = "THE WRONG SUITCASE · PART 2";
function EP(n, K) {
  const { t, f, put, C, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [DX - 0.9, 0, 1.0], G = [DX + 0.5, 0.4, -1.4];
  const agent = (o = {}) => put("agent", 2, G, { face: "smile", arms: "hang", look: -0.5, ...o });
  switch (n) {
    case "hook": agent(); put("you", 7, P, { face: s(1) ? "shock" : "neutral", arms: "holdR", prop: BAG, look: 0.6 });
      return { light: s(1) ? TENSE : AIR, cam: camWide(K, DX - 0.2), overlay: s(1) ? title("IT WASN'T.", 250, 116, "#ff5a4a") : title("THE SAFE\nCHOICE?", 250, 104) };
    case "recap": R.ph.call.visible = true; return { light: TENSE, cam: K.C([NX, 0, 6.2], [NX, -0.1, 0], 34, null, null, 31) };
    case "smile": agent({ face: s(4) ? "talk" : "smile", talk: K.E.talk(f), arms: s(5) ? "present" : "hang" }); put("you", 7, P, { face: "neutral", arms: "holdR", prop: BAG, look: 0.6 });
      return { cam: C([DX - 0.2, 1.9, 5.6], [DX - 0.2, 1.4, -0.4], 46), overlay: s(4) ? both(tag("AGENT"), title(s(5) ? "“WE HAVE YOUR\nREAL BAG.”" : "“AH, 14C.”", 250, 100, "#ffd86a")) : null };
    case "bag": R.desk.visible = true; agent({ face: "smile", arms: "present" }); put("you", 7, P, { face: "happy", arms: "holdR", prop: BAG, look: 0.6 });
      return { cam: C([DX - 0.6, 1.9, 4.8], [DX - 0.6, 1.3, -0.4], 44), overlay: title("YOUR BAG!", 250, 110, "#7ad08a") };
    case "lean": R.desk.visible = true; agent({ face: s(8) ? "sly" : "neutral", talk: K.E.talk(f), arms: "whisper", lean: 8 }); put("you", 7, P, { face: "nervous", arms: "holdR", prop: BAG, look: 0.6 });
      return { light: TENSE, cam: C([DX + 0.3, 1.9, 4.6], [DX + 0.4, 1.6, -1.2], 40, [DX + 0.4, 1.9, 3.6], null, 38), overlay: s(8) ? both(tag("AGENT"), title("“DID YOU ANSWER\nTHE PHONE?”", 250, 92, "#ff5a4a")) : null };
    case "screen": R.desk.visible = true; agent({ face: "neutral", arms: "point" }); put("you", 7, P, { face: "shock", arms: "holdR", prop: BAG, look: 0.8, tilt: shake });
      return { light: TENSE, cam: C([DX + 0.5, 1.6, 2.6], [DX + 1.1, 1.3, -0.7], 40) };
    case "cctv": return { light: TENSE, cam: K.C([SX, 0, 9], [SX, 0, 0], 36, [SX, 0, 7.8], null, 34), overlay: s(11) ? title("SOMEONE IS\nAT YOUR DOOR", 250, 96, "#ff5a4a") : title("HER SCREEN", 250, 104) };
    case "choice": R.desk.visible = true; agent({ face: "sly", arms: "hang" }); put("you", 7, P, { face: s(14) ? "scared" : "think", arms: s(14) ? "shrug" : "chin", prop: BAG, look: 0.4 });
      return { light: TENSE, cam: camWide(K, DX - 0.2), overlay: choice(K, "TELL HER ABOUT THE CALL", "GRAB YOUR BAG AND RUN", 12, 13, 14) };
  }
}
