const SH = [[0, "hook"], [1, "engine"], [2, "recap"], [3, "lockcar"], [4, "gps"], [6, "drive"], [7, "mirror2"], [8, "ash"], [9, "hands"], [10, "self"], [12, "book"], [13, "choice"]];
const EPNAME = "THE THIRD DOOR · FINALE";
function EP(n, K) {
  const { t, f, X, put, C, flick, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4;
  const PG = { kind: "paper", hand: "r" }, FD = [CX - 0.15, 0, -1.4];
  const grey = (k) => { const a = [0xff, 0xff, 0xff], b = [0x8a, 0x84, 0x96]; return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, "0")).join(""); };
  const porch = (o = {}, tint) => put("twin", 7, [OX - 0.6, 0, -3.2], { face: "sly", arms: "wave", phase: t / 30, prop: PG, look: 0.3, ...o }, tint);
  if (!R.car0) R.car0 = R.car.position.clone(); R.car.position.copy(R.car0);
  const away = (u) => { R.car.position.x = R.car0.x + 9 * u * Math.cos(0.25); R.car.position.z = R.car0.z - 9 * u * Math.sin(0.25); };
  switch (n) {
    case "hook": put("you", 5, [OX + 0.4 - t / 25, 0, 2.8], { legs: "run", phase: t / 12, face: "scared", arms: "hang", look: -0.3 }, grey(0.75));
      return { light: NIGHT, cam: C([OX - 1.2, 2.1, 8.5], [OX - 1, 1.4, -1], 46, [OX - 1.2, 2, 7.5], null, 45), overlay: title("RUN!", 250, 120, "#ffd86a") };
    case "engine": FX.push({ kind: "puff", pos: [OX - 4.6, 0.5, 0.6], size: 0.8, t: (t % 20) / 20 });
      return { light: NIGHT, cam: C([OX - 1.6, 2.3, 10.5], [OX - 2.4, 1.0, 0.2], 44, [OX - 1.7, 2.2, 9.6], null, 42), overlay: title("NOBODY\nINSIDE", 250, 104, "#ff5a4a") };
    case "recap": porch({ arms: "holdR" });
      return { light: [NIGHT, IN, 0.2], cam: camOut(K, 12, 10.5), overlay: title("THE OTHER YOU", 250, 104, "#ffd86a") };
    case "lockcar": { const u = X.span(t, 0, 34); if (u < 1) put("you", 5, [OX - 1.9, 0, 1.6 - 0.4 * u], { face: "scared", arms: "reach", look: -0.2 }, grey(0.75));
      return { light: NIGHT, cam: C([OX - 1.2, 2.1, 9.0], [OX - 2.2, 1.0, 0.4], 42), overlay: t > 36 ? title("CLICK.", 250, 116, "#ffd86a") : null }; }
    case "gps": R.gps.rotation.z = t < 14 ? 0.02 * Math.sin(t * 2) : 0; return { cam: K.C([GX, 0, 9.6], [GX, 0, 0], 40, [GX, 0, 8.8], null, 39), overlay: s(5) ? null : title("IT TURNS ON...", 250, 100, "#ff5a4a") };
    case "drive": { const u = X.smooth(X.span(t, 0, K.d)); away(-0.3 * u); FX.push({ kind: "puff", pos: [R.car.position.x - 2, 0.5, R.car.position.z + 0.4], size: 0.7, t: (t % 10) / 10 });
      return { light: NIGHT, cam: camOut(K, 18, 16), overlay: title("AWAY.", 250, 116) }; }
    case "mirror2": away(-0.3); porch();
      return { light: [NIGHT, IN, 0.15], cam: C([OX - 1.0, 1.7, 4.0], [OX - 0.6, 1.4, -3.2], 36, [OX - 0.9, 1.68, 2.6], null, 33),
        overlay: both((g, w, h) => { const k = w / 1080; g.save(); g.strokeStyle = "#15121a"; g.lineWidth = 90 * k; g.beginPath(); g.roundRect(40 * k, 420 * k, w - 80 * k, 900 * k, 160 * k); g.stroke(); g.restore(); }, title("IN THE MIRROR", 250, 100, "#ffd86a")) };
    case "ash": { away(-0.3); const u = X.smooth(X.span(t, 4, 20)); porch({ face: u > 0.5 ? "shock" : "sly", arms: u > 0.5 ? "up" : "holdR", prop: u < 0.5 ? PG : null });
      FX.push({ kind: "dust", pos: [OX - 0.2, 1.6, -2.8], size: 0.9, t: Math.min(1, t / 30) });
      return { light: [NIGHT, IN, 0.15], cam: C([OX - 0.8, 1.7, 2.6], [OX - 0.6, 1.4, -3.2], 34, null, null, 31), overlay: title("ASH.", 250, 120, "#ff5a4a") }; }
    case "hands": { const k = 0.75 * (1 - X.smooth(X.span(t, 4, 34)));
      put("you", 5, [OX + 14, 0, 2], { face: k < 0.2 ? "grin" : "nervous", arms: "reach", look: 0 }, grey(k));
      return { light: NIGHT, cam: C([OX + 14, 1.7, 6.4], [OX + 14, 1.2, 2], 40, [OX + 14, 1.68, 5.8], null, 38), overlay: title("PINK AGAIN", 250, 110, "#9ae6a0") }; }
    case "self": return { cam: camPhone(K, "ride"), overlay: s(11) ? null : title("YOUR OWN\nNUMBER", 250, 100, "#ff5a4a") };
    case "book": R.book.rotation.z = 0.03 * Math.sin(t / 6);
      return { cam: K.C([BX, 0, 9.6], [BX, 0, 0], 34, [BX, 0, 8.4], null, 33), overlay: title("THE BACK SEAT", 250, 100, "#ff5a4a") };
    case "choice": R.out3.visible = true; R.outL.intensity = 6 + Math.sin(t / 5);
      return { light: [NIGHT, IN, 0.15], cam: camOut(K, 13, 12), overlay: both(s(14) ? null : title("PICK THE\nNEXT STORY", 250, 100, "#ffd86a"), choice(K, "THE MISSING FLOOR", "THE LIGHTHOUSE RADIO", 14, 15, 16)) };
  }
}
