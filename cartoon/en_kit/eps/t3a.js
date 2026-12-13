const SH = [[0, "hook"], [2, "recap"], [3, "aisle"], [4, "env"], [5, "photo"], [6, "back"], [8, "cockpit"], [9, "pilot"], [10, "speak"], [12, "doors"], [13, "choice"]];
const EPNAME = "THE WRONG SUITCASE · PART 3";
function EP(n, K) {
  const { t, f, X, put, C, shake, FX } = K, s = (i) => f >= meta.anchors[i] - 4, P = [AX + 0.55, 0, 1.4], Q = [AX, 0, -5.3];
  const open = (u = 1) => { R.ck.rotation.y = -1.25 * u; R.ckL.intensity = 10 * u; };
  const pilot = (o = {}) => put("pilot", 9, Q, { face: "sly", arms: "hang", look: 0, ...o });
  switch (n) {
    case "hook": put("you", 7, [AX + 0.1, 0, 4.4], { face: s(1) ? "shock" : "nervous", arms: "holdR", prop: BAG, look: 0.2 });
      return { light: CABIN, cam: C([AX, 1.9, 8.4], [AX, 1.3, -2], 46, [AX, 1.85, 7.4], null, 44), overlay: s(1) ? title("EXCEPT\nYOURS.", 250, 112, "#ff5a4a") : title("EVERY SEAT:\nEMPTY", 250, 104, "#ffd86a") };
    case "recap": return { cam: K.C([PX, 0, 10], [PX, 0, 0], 34, [PX, 0, 9.2], null, 33), overlay: title("ONE-WAY TICKET", 250, 96, "#ffd86a") };
    case "aisle": { const z = 4.2 - 3.3 * X.smooth(X.span(t, 0, 70)); put("you", 7, [AX + 0.1, 0, z], { legs: t < 70 ? "walk" : "stand", phase: t / 16, face: "nervous", arms: "holdR", prop: BAG, look: 0.3 });
      return { light: CABIN, cam: C([AX - 0.3, 1.95, 8], [AX, 1.3, -1], 44, [AX - 0.2, 1.9, 6.4], null, 42) }; }
    case "env": R.cu.env.visible = true; return { cam: K.C([EX, 0, 9.8], [EX, 0, 0], 34, [EX, 0, 8.6], null, 33), overlay: title("ON YOUR SEAT", 250, 104, "#ffd86a") };
    case "photo": R.cu.photo.visible = true; R.cu.photo.rotation.z = 0.04;
      return { cam: K.C([EX, 0, 9.4], [EX, 0, 0], 34, [EX, 0, 8.4], null, 33), overlay: title("TAKEN\nTONIGHT", 250, 100, "#ff5a4a") };
    case "back": R.cu.back.visible = true; R.cu.back.rotation.z = -0.03;
      return { cam: K.C([EX, 0, 9.4], [EX, 0, 0], 34, [EX, 0, 8.6], null, 33), overlay: s(7) ? null : title("ONE WORD", 250, 104) };
    case "cockpit": open(X.smooth(X.span(t, 4, 26))); put("you", 7, P, { face: "shock", arms: "up", prop: null, look: -0.2, tilt: shake });
      return { light: CABIN, cam: C([AX + 0.9, 1.9, 5.4], [AX, 1.4, -4], 44), overlay: t > 20 ? title("THE COCKPIT", 250, 104, "#ffd86a") : null };
    case "pilot": open(); pilot({ face: "smug" });
      return { light: CABIN, cam: C([AX, 1.7, -1.2], [AX, 1.45, -5.5], 40, [AX, 1.65, -2.4], null, 38), overlay: title("THE MAN\nIN GREY", 250, 104, "#ff5a4a") };
    case "speak": open(); pilot({ face: "talk", talk: K.E.talk(f), arms: s(11) ? "present" : "wave" });
      return { light: CABIN, cam: C([AX, 1.7, -2.4], [AX, 1.45, -5.5], 38, null, null, 36),
        overlay: both(tag("MAN IN GREY"), title(s(11) ? "“THANK YOU FOR\nBRINGING MY CASE.”" : "“GOOD EVENING,\n14C.”", 250, 92, "#ffd86a")) };
    case "doors": { open(); pilot({ face: "talk", talk: K.E.talk(f), arms: "point" }); put("you", 7, P, { face: "scared", arms: "holdR", prop: BAG, look: -0.4 });
      const sec = Math.max(0, 30 - Math.floor(t / 30));
      return { light: CABIN, cam: C([AX - 0.5, 1.95, 7], [AX - 0.1, 1.3, -3], 46), overlay: both(tag("MAN IN GREY"), title(`DOORS CLOSE IN\n0:${String(sec).padStart(2, "0")}`, 250, 96, "#ff5a4a")) }; }
    case "choice": open(); pilot({ face: "sly", arms: "hang" }); put("you", 7, P, { face: s(15) ? "scared" : "think", arms: s(15) ? "shrug" : "chin", prop: BAG, look: -0.3 });
      return { light: CABIN, cam: C([AX - 0.5, 1.95, 7.6], [AX - 0.1, 1.3, -2.5], 48), overlay: choice(K, "SIT IN SEAT 14C", "RUN OFF THE PLANE", 13, 14, 15) };
  }
}
