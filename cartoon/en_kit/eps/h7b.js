const SH = [[0, "radio"], [1, "voice2"], [2, "sea"], [3, "desk"], [4, "notecu"], [5, "clock3"], [6, "crackle"], [7, "speakr"], [10, "hello2"], [11, "stairs"], [12, "slow"], [14, "choice"]];
const EPNAME = "THE LIGHTHOUSE RADIO · PART 1";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [WRX + 0.1, 0, 0.5];
  const me = (o = {}, p = P) => put("you", 5, p, { face: "neutral", arms: "hang", look: 0.4, ...o });
  const blink = () => { R.radioLed.visible = t % 10 < 5; };
  const room = (v = 50) => C([WRX - 0.2, 1.95, 6.6], [WRX - 0.1, 1.35, -1], v, [WRX - 0.2, 1.9, 5.9], null, v - 2);
  const hum = [KEEP, BLACK, 0];
  R.radioLed.visible = true;
  switch (n) {
    case "radio": R.lh.radio.visible = true; R.lh.radio.position.x = RNX + (t % 6 < 3 ? 0.01 : -0.01); FX.push({ kind: "lines", pos: [RNX + 1.0, 0.9, 0.3], size: 0.5, t: t / 30 });
      return { cam: K.C([RNX, 0, 8.6], [RNX, 0, 0], 34, [RNX, 0, 7.6], null, 33), overlay: title("“HELP!”", 250, 120, "#ff5a4a") };
    case "voice2": blink(); me({ face: "shock", arms: "up", tilt: shake, look: 0.8 });
      return { light: KEEP, flash: t < 4 ? 0.3 : 0, cam: C([WRX + 0.3, 1.8, 4.6], [WRX + 0.4, 1.3, -1], 44, [WRX + 0.3, 1.78, 4.0], null, 42), overlay: title("IN YOUR\nVOICE", 250, 108, "#ff5a4a") };
    case "sea": return { light: SEA, cam: K.C([LHX - 4, 3.5, 22], [LHX, 6.5, -8], 46, [LHX - 3, 3.2, 19], [LHX, 7, -8], 46), overlay: title("ALONE AT SEA", 250, 104, "#ffd86a") };
    case "desk": blink(); me({ face: "think", arms: "holdR", prop: { kind: "paper", hand: "r" }, look: 0.6 }, [WRX + 1.6, 0, -0.2]);
      return { light: KEEP, cam: C([WRX + 1.0, 1.85, 5.2], [WRX + 1.1, 1.2, -1.3], 44, [WRX + 1.0, 1.8, 4.5], null, 42), overlay: title("A NOTE", 250, 112, "#ffd86a") };
    case "notecu": R.lh.note.visible = true; R.lh.note.rotation.z = 0.02;
      return { cam: K.C([RNX, 0, 9.2], [RNX, 0, 0], 34, [RNX, 0, 8.4], null, 33) };
    case "clock3": R.lh.clock.visible = true;
      return { cam: K.C([RNX, 0, 8.6], [RNX, 0, 0], 34, [RNX, 0, 7.6], null, 32), overlay: title("3:07 AM", 250, 116, "#ff5a4a") };
    case "crackle": blink(); me({ face: "nervous", arms: "hang", look: 0.9 }); FX.push({ kind: "lines", pos: [WRX + 1.2, 1.4, -1.2], size: 0.4, t: t / 30 });
      return { light: KEEP, cam: room(48), overlay: title("KSSHHH...", 250, 108, "#ffd86a") };
    case "speakr": R.lh.radio.visible = true; R.lh.radio.position.x = RNX + (t % 6 < 3 ? 0.008 : -0.008);
      return { cam: K.C([RNX, 0, 9.0], [RNX, 0, 0], 34, [RNX, 0, 8.2], null, 33),
        overlay: both(tag("THE RADIO"), title(s(9) ? "“DON'T LET IT INTO\nTHE LAMP ROOM.”" : s(8) ? "“SOMETHING IS COMING\nUP THE STAIRS.”" : "“DO YOU COPY?”", 250, 86, "#ffd86a")) };
    case "hello2": blink(); me({ face: "scared", arms: "hold", tilt: shake, look: 0.8 });
      return { light: KEEP, cam: C([WRX + 0.2, 1.8, 4.2], [WRX + 0.2, 1.35, -1], 42, [WRX + 0.2, 1.78, 3.6], null, 40), overlay: title("THAT'S\nYOUR VOICE", 250, 104, "#ff5a4a") };
    case "stairs": R.lh.stairs.visible = true; R.lh.stairs.rotation.z = t / 300;
      return { cam: K.C([RNX, 0, 8.0], [RNX, 0, 0], 34, [RNX, 0, 6.8], null, 32), overlay: title("STEP.\nSTEP.", 250, 112, "#ff5a4a") };
    case "slow": blink(); R.lhd.position.x = WRX - 2.99 + (t % 30 < 6 ? 0.012 * Math.sin(t * 2) : 0);
      return { light: KEEP, cam: C([WRX - 0.4, 1.7, 3.0], [WRX - 3, 1.3, 0.2], 44, [WRX - 0.8, 1.7, 2.4], null, 42), overlay: s(13) ? title("COMING\nCLOSER", 250, 104, "#ff5a4a") : title("SLOW ONES.", 250, 104, "#ffd86a") };
    case "choice": blink(); me({ face: s(16) ? "scared" : "think", arms: s(16) ? "hold" : "chin", look: s(15) ? -0.8 : 0.8 });
      return { light: KEEP, cam: room(52), overlay: choice(K, "ANSWER THE RADIO", "LOCK THE DOOR", 14, 15, 16) };
  }
}
