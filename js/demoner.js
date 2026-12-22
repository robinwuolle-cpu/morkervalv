// demoner-grafik.js — Demongrafik för Mörkervalv (canvas 2D)
// Stil: mörk obsidian / lila / rött. Ingen spelmotor, ren JS.
//
// API (globala funktioner):
//   drawDemon(ctx, kind, x, y, sc, face, tm, state)
//     kind: 'hund' | 'bodel' | 'sjal' | 'spindel' | 'vaktare' | 'malzareth'
//     x,y = markpunkten under demonen (fötter/mitt), sc = skala (1 ≈ 64px humanoid)
//     face = riktning i radianer (0 = höger, PI/2 = nedåt mot kameran)
//     tm = tid i sekunder (fri klocka), state = {mode:'idle'|'move'|'attack',
//          atk:0..1 attackprogress, hurt:bool, phase:number (fasförskjutning)}
//   drawDemonPortal(ctx, x, y, sc, tm, open01)   open01 0..1 hur öppen portalen är
//   drawDemonCrystal(ctx, x, y, sc, tm, hp01)    hp01 0..1 (sprickor ökar när hp sjunker)
//   drawDemonMount(ctx, x, y, sc, face, tm, state) -> {rx, ry}
//     state.mode: 'idle' | 'move' | 'run'. Returnerar ryttarposition relativt x,y (px).
//
// Prestanda: glöd/rök är för-renderade sprites (inga gradienter per frame),
// inga nämnvärda allokeringar i ritloopen.
(function (root) {
  'use strict';

  // ---------- palett ----------
  var OBS   = '#171021'; // obsidian mörk
  var OBS2  = '#2d1e45'; // obsidian kropp
  var OBS3  = '#483268'; // obsidian ljus kant
  var OBS4  = '#4e3570'; // highlight
  var SKIN  = '#3a2438'; // demonhud mörk
  var SKIN2 = '#6e3f60'; // demonhud ljus
  var BONE  = '#d8c9a3';
  var BONE2 = '#a8946e';
  var PUR   = '#a855f7';
  var PUR2  = '#d8b4fe';
  var RED   = '#ef2b2b';
  var RED2  = '#ff7a3c';
  var GRN   = '#7ee83c';
  var GRN2  = '#2f9e44';
  var STEEL = '#8d93a8';
  var STEEL2= '#565d75';

  // ---------- cachade glödsprites (gradienter skapas EN gång) ----------
  var glowCache = {};
  function glowSprite(color) {
    var c = glowCache[color];
    if (c) return c;
    c = document.createElement('canvas');
    c.width = c.height = 128;
    var g = c.getContext('2d');
    var gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
    gr.addColorStop(0, color);
    gr.addColorStop(0.35, color);
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalAlpha = 0.55;
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    glowCache[color] = c;
    return c;
  }
  // ritar en mjuk glöd/rökpuff centrerad i (x,y) med radie r
  function puff(ctx, color, x, y, r, alpha) {
    if (alpha <= 0.003 || r <= 0) return;
    ctx.globalAlpha = alpha;
    ctx.drawImage(glowSprite(color), x - r, y - r, r * 2, r * 2);
    ctx.globalAlpha = 1;
  }

  var gradCache = {};
  function linGrad(ctx, key, x0, y0, x1, y1, c0, c1, c2) {
    var gr = gradCache[key];
    if (gr) return gr;
    gr = ctx.createLinearGradient(x0, y0, x1, y1);
    gr.addColorStop(0, c0);
    if (c2) { gr.addColorStop(0.55, c1); gr.addColorStop(1, c2); }
    else gr.addColorStop(1, c1);
    gradCache[key] = gr;
    return gr;
  }

  // ---------- små hjälpare ----------
  function ell(ctx, x, y, rx, ry, rot) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, 6.2832);
    ctx.fill();
  }
  function poly(ctx, pts) { // pts: platt [x0,y0,x1,y1,...]
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
    ctx.closePath();
    ctx.fill();
  }
  function line(ctx, x0, y0, x1, y1, w, color) {
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  }
  // avsmalnande lem mellan två punkter med en led (två segment)
  function limb(ctx, x0, y0, xm, ym, x1, y1, w0, w1, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    var dx = xm - x0, dy = ym - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / l, ny = dx / l;
    ctx.moveTo(x0 + nx * w0, y0 + ny * w0);
    ctx.lineTo(xm + nx * w0 * 0.72, ym + ny * w0 * 0.72);
    ctx.lineTo(x1, y1);
    ctx.lineTo(xm - nx * w0 * 0.72, ym - ny * w0 * 0.72);
    ctx.lineTo(x0 - nx * w0, y0 - ny * w0);
    ctx.closePath(); ctx.fill();
    ell(ctx, xm, ym, w0 * 0.78, w0 * 0.78);
    if (w1) ell(ctx, x1, y1, w1, w1);
  }
  // böjt horn från (x,y) i riktning ang, längd len, böjning bend
  function horn(ctx, x, y, ang, len, w, bend, color) {
    var tx = x + Math.cos(ang) * len, ty = y + Math.sin(ang) * len;
    var mx = x + Math.cos(ang + bend) * len * 0.55, my = y + Math.sin(ang + bend) * len * 0.55;
    var nx = Math.cos(ang + 1.5708) * w, ny = Math.sin(ang + 1.5708) * w;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + nx, y + ny);
    ctx.quadraticCurveTo(mx + nx * 0.5, my + ny * 0.5, tx, ty);
    ctx.quadraticCurveTo(mx - nx * 0.5, my - ny * 0.5, x - nx, y - ny);
    ctx.closePath(); ctx.fill();
  }
  function eye(ctx, x, y, r, color, tm, ph) {
    puff(ctx, color, x, y, r * 3.2, 0.5 + 0.18 * Math.sin(tm * 5 + ph));
    ctx.fillStyle = '#fff3d6';
    ell(ctx, x, y, r * 0.45, r * 0.45);
    ctx.fillStyle = color;
    ell(ctx, x, y, r, r * 0.8);
  }
  // glödande spricklinje (deterministisk sicksack)
  function crack(ctx, x, y, ang, len, seed, color, w) {
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y);
    var cx = x, cy = y, a = ang;
    for (var i = 0; i < 4; i++) {
      a += Math.sin(seed * 12.9898 + i * 78.233) * 0.85;
      cx += Math.cos(a) * len * 0.28; cy += Math.sin(a) * len * 0.28;
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }
  function shadow(ctx, x, y, rx, ry, alpha) {
    ctx.fillStyle = 'rgba(5,2,12,' + alpha + ')';
    ell(ctx, x, y, rx, ry);
  }

  // animerad lila markrök under demonen (alla demoner + portal + mount)
  function groundSmoke(ctx, x, y, sc, tm, ph, spread, strength) {
    var i, f, ang, dist, r;
    for (i = 0; i < 6; i++) {
      f = (tm * 0.22 + i * 0.167 + ph * 0.31) % 1;         // livscykel 0..1
      ang = i * 2.39996 + ph;                                // gyllene vinkel
      dist = spread * sc * (0.25 + f * 0.95);
      r = sc * (13 + f * 26);
      puff(ctx, 'rgba(124,58,237,0.85)',
        x + Math.cos(ang) * dist + Math.sin(tm * 0.7 + i * 1.7) * 3 * sc,
        y + Math.sin(ang) * dist * 0.38 - f * 7 * sc,
        r, strength * 0.34 * Math.sin(f * 3.1416));
    }
    // tät kärna närmast fötterna
    puff(ctx, 'rgba(88,28,180,0.9)', x, y, 30 * sc, strength * (0.30 + 0.07 * Math.sin(tm * 2.1 + ph)));
  }

  // attackkurva: 0..0.35 uppladdning, 0.35..0.55 slag, 0.55..1 återhämtning
  function atkCurve(a) {
    if (a < 0.35) { var t = a / 0.35; return -t * t; }              // bakåt (windup)
    if (a < 0.55) { var u = (a - 0.35) / 0.20; return -1 + 2.15 * (1 - (1 - u) * (1 - u)); }
    var v = (a - 0.55) / 0.45; return 1.15 * (1 - v * v);            // tillbaka till 0
  }
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  // ============================================================
  //  18 vinklar (Robin 2026-12-15, familj 4): blickriktningen
  //  kvantiseras till 18 steg à 20° och delarna projiceras ur
  //  (lon framåt, lat sidled, h höjd) med markkompression 0,45 —
  //  samma metod som monster familj 1–3. Delar djupsorteras så
  //  bortre arm/ben/vinge hamnar bakom kroppen; ögon ritas bara
  //  när de vetter mot betraktaren (ett i profil, inget bakifrån).
  //  Poser/animationer (idle/gång/attack/träff) är oförändrade,
  //  bara ritningen. face: 0 = höger (profil), PI/2 = mot kameran.
  // ============================================================
  function demonView(face) {
    var f = Math.round(face / (Math.PI / 9)) * (Math.PI / 9);
    var cf = Math.cos(f), sf = Math.sin(f), parts = [];
    return {
      f: f, cf: cf, sf: sf, front: sf,
      pt: function (lon, lat, h) { return [lon * cf - lat * sf, (lon * sf + lat * cf) * 0.45 - h]; },
      D: function (lon, lat) { return lon * sf + lat * cf; },
      hw: function (a, b) { return Math.hypot(a * cf, b * sf); },
      part: function (d, fn) { parts.push([d, fn]); },
      flush: function () {
        parts.sort(function (a, b) { return a[0] - b[0]; });
        for (var i = 0; i < parts.length; i++) parts[i][1]();
      }
    };
  }
  function ellP(ctx, p, rx, ry, col) { ctx.fillStyle = col; ell(ctx, p[0], p[1], rx, ry); }
  function polyP(ctx, pts, col) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath(); ctx.fill();
  }
  function triP(ctx, a, b, c, col) { polyP(ctx, [a, b, c], col); }
  function segP(ctx, a, b, w, col) { line(ctx, a[0], a[1], b[0], b[1], w, col); }
  function limb3(ctx, V, a, m, b, w0, w1, col) {
    var A = V.pt(a[0], a[1], a[2]), M = V.pt(m[0], m[1], m[2]), B = V.pt(b[0], b[1], b[2]);
    limb(ctx, A[0], A[1], M[0], M[1], B[0], B[1], w0, w1, col);
  }
  function horn3(ctx, V, base, tip, w, bend, col) {
    var b = V.pt(base[0], base[1], base[2]), t = V.pt(tip[0], tip[1], tip[2]);
    var dx = t[0] - b[0], dy = t[1] - b[1], len = Math.hypot(dx, dy);
    if (len < 2) return;
    horn(ctx, b[0], b[1], Math.atan2(dy, dx), len, w, bend, col);
  }
  // öga bara om det vetter mot betraktaren
  function eye3(ctx, V, lon, lat, h, r, col, tm, ph, minD) {
    if (V.D(lon, lat) > (minD == null ? 0.5 : minD)) {
      var p = V.pt(lon, lat, h); eye(ctx, p[0], p[1], r, col, tm, ph);
    }
  }
  // punkt på torsoytan (frontSign +1 bröst, -1 rygg) vid sidled lat
  function surfP(V, lat, h, depth, latMax, leanLon, frontSign) {
    var lon = frontSign * depth * Math.sqrt(Math.max(0, 1 - (lat / latMax) * (lat / latMax)));
    return V.pt(leanLon + lon, lat, h);
  }
  // torsosilhuett ur [lat,h]-polygon: bred fram/bak, djup i profil.
  // lat>0-halvan bär bröstets djup, lat<0 ryggens, så profilen får
  // både bröst och rygg; Y-tilten dämpas så axellinjen inte lutar.
  function torsoPoly(ctx, V, verts, depth, latMax, leanLon, col) {
    ctx.fillStyle = col;
    ctx.beginPath();
    for (var i = 0; i < verts.length; i++) {
      var lat = verts[i][0], h = verts[i][1];
      var lon = (lat < 0 ? -1 : 1) * depth * 0.95 *
        Math.sqrt(Math.max(0, 1 - (lat / latMax) * (lat / latMax)));
      var p = V.pt(leanLon + lon, lat, h);
      p[1] -= lon * V.sf * 0.36;
      if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
    }
    ctx.closePath(); ctx.fill();
  }
  // vapen i handen längs riktningen hand->tip (projicerad längd/skala)
  function weaponAt(ctx, handP, tipP, baseLen, draw) {
    var dx = tipP[0] - handP[0], dy = tipP[1] - handP[1];
    var len = Math.max(10, Math.hypot(dx, dy));
    ctx.save();
    ctx.translate(handP[0], handP[1]);
    ctx.rotate(Math.atan2(dy, dx) + Math.PI / 2);
    var s = Math.max(0.45, Math.min(1.15, len / baseLen));
    ctx.scale(s, s);
    draw();
    ctx.restore();
  }

  // ============================================================
  //  HUND — fyrbent demonhund, utfall vid attack
  // ============================================================
  function drawHund(ctx, x, y, sc, face, tm, st) {
    var ph = st.phase || 0;
    var move = st.mode === 'move', atk = st.mode === 'attack';
    var run = move ? 1 : 0;
    var bob = Math.sin(tm * (move ? 11 : 2.6) + ph) * (move ? 2.6 : 1.1) * sc;
    var lunge = atk ? atkCurve(clamp01(st.atk || 0)) : 0;
    var hurtShake = st.hurt ? Math.sin(tm * 70) * 2 * sc : 0;
    var V = demonView(face);

    shadow(ctx, x + Math.cos(face) * lunge * 14 * sc, y + 3 * sc, 34 * sc, 9 * sc, 0.5);
    groundSmoke(ctx, x, y + 2 * sc, sc, tm, ph, 30, 1);

    ctx.save();
    ctx.translate(x + Math.cos(face) * lunge * 20 * sc + hurtShake,
                  y + bob + Math.sin(face) * lunge * 9 * sc - Math.max(0, lunge) * 5 * sc);
    ctx.scale(sc, sc);
    // lokal rymd via V.pt(lon, lat, h): marken h=0, kroppen runt h=31

    var gait = tm * 11 + ph;
    // ben: [höft-lon, lat, gångfas]
    var legs = [[16, 6.5, 4.71], [16, -6.5, 1.57], [-18, 6.5, 0], [-18, -6.5, 3.14]];
    legs.forEach(function (lg) {
      var hipLon = lg[0], lat = lg[1], gaitPh = gait + lg[2];
      V.part(V.D(hipLon, lat), function () {
        var swing, lift;
        if (atk) { swing = hipLon > 0 ? 0.85 : -0.8; lift = hipLon > 0 ? 7 : 1; }
        else if (run) { swing = Math.sin(gaitPh) * 0.95; lift = Math.max(0, Math.cos(gaitPh)) * 8; }
        else { swing = Math.sin(gaitPh * 0.24) * 0.05; lift = 0; }
        var footLon = hipLon + swing * 15;
        var kneeLon = hipLon + swing * 7 + (hipLon > 0 ? 3.5 : -4.5);
        var col = V.D(hipLon, lat) < 0 ? OBS : OBS3;
        limb3(ctx, V, [hipLon, lat, 24], [kneeLon, lat, 12], [footLon, lat, lift], 5.2, 3.2, col);
        triP(ctx, V.pt(footLon - 1, lat, lift), V.pt(footLon + 6.5, lat, lift + 0.6),
             V.pt(footLon + 1, lat, lift - 2), BONE2);
      });
    });
    // svans: lång, piskande, spetsig
    var tw = Math.sin(tm * 3.4 + ph) * 7;
    V.part(V.D(-34, 0), function () {
      segP(ctx, V.pt(-26, 0, 36), V.pt(-40, tw * 0.5, 42 + tw * 0.6), 7.5, OBS2);
      segP(ctx, V.pt(-40, tw * 0.5, 42 + tw * 0.6), V.pt(-52, tw, 30 + tw), 5, OBS2);
      horn3(ctx, V, [-50, tw, 31 + tw], [-60, tw * 1.1, 23 + tw], 2.4, 0.4, BONE2);
    });
    // kropp
    V.part(0, function () {
      var grad = linGrad(ctx, st.hurt ? 'hundH' : 'hund', 0, -46, 0, -14,
                         st.hurt ? '#6e3a5e' : OBS3, OBS2, OBS);
      segP(ctx, V.pt(-19, 0, 31), V.pt(15, 0, 33), 31, grad);
      ellP(ctx, V.pt(14, 0, 31), V.hw(13, 12), 15, grad);   // bringa
      ellP(ctx, V.pt(-19, 0, 32), V.hw(12, 11), 14, grad);  // bakdel
      segP(ctx, V.pt(-12, 0, 23), V.pt(12, 0, 24), 15, '#241638'); // mage
      segP(ctx, V.pt(-24, 0, 44), V.pt(16, 0, 45), 2.5, 'rgba(190,150,255,0.5)'); // ryggljus
      // ryggpiggar (obsidianplattor)
      for (var i = 0; i < 5; i++) {
        var lon = -20 + i * 9;
        triP(ctx, V.pt(lon - 4, 0, 43), V.pt(lon + 1, 0, 52 + (i === 2 ? 3 : 0)),
             V.pt(lon + 5, 0, 43), OBS);
      }
      // glödande sprickor på sidan mot betraktaren (eller bringa/rygg)
      if (Math.abs(V.cf) > 0.3) {
        var sd = V.cf > 0 ? 1 : -1;
        var c1 = V.pt(-10, sd * 13, 36), c2 = V.pt(6, sd * 13, 40);
        crack(ctx, c1[0], c1[1], 0.7, 15, 3.1, RED, 1.6);
        crack(ctx, c2[0], c2[1], 1.2, 12, 7.7, RED2, 1.4);
        puff(ctx, 'rgba(239,43,43,0.8)', V.pt(-2, sd * 13, 33)[0], V.pt(-2, sd * 13, 33)[1],
             15, 0.20 + 0.08 * Math.sin(tm * 4 + ph));
      } else if (V.sf > 0.5) {
        var c3 = V.pt(26, 0, 34);
        crack(ctx, c3[0], c3[1], 1.2, 13, 5.3, RED, 1.5);
      }
    });
    // huvud: lågt, framåtskjutet; käken öppnas vid attack
    var headDip = atk ? Math.max(0, lunge) * 4 : Math.sin(tm * 2.6 + ph) * 1.4;
    V.part(V.D(30, 0) + 1, function () {
      var hh = 38 - headDip;
      var jaw = atk ? clamp01((st.atk || 0) * 2.2) * 0.55 : 0.08 + 0.05 * Math.sin(tm * 3 + ph);
      var order = V.D(24, 5) < V.D(24, -5) ? [1, -1] : [-1, 1]; // bortre horn först
      var hornDraw = function (sd) {
        horn3(ctx, V, [24, sd * 5, hh + 7], [9, sd * 10, hh + 17], 3.2, -0.5 * sd, BONE);
        triP(ctx, V.pt(22, sd * 6, hh + 6), V.pt(13, sd * 9, hh + 12), V.pt(26, sd * 6, hh + 4),
             st.hurt ? '#6e3a5e' : OBS2); // öra bakåtstruket
      };
      hornDraw(order[0]);
      ellP(ctx, V.pt(29, 0, hh), V.hw(12, 9), 8.5, st.hurt ? '#6e3a5e' : OBS2); // skalle
      ellP(ctx, V.pt(31, 0, hh + 4), V.hw(8, 7), 4.5, OBS3);                     // pannplatta
      hornDraw(order[1]);
      ellP(ctx, V.pt(40, 0, hh - 4), V.hw(9, 6), 5.5, OBS2);                     // nosparti
      ellP(ctx, V.pt(38, 0, hh - 9 - jaw * 5), V.hw(9, 5.5), 3.5, SKIN);         // underkäke
      // tänder längs käken (rad framifrån, överlapp i profil)
      ctx.fillStyle = BONE;
      for (var t = 0; t < 4; t++) {
        var lat = -4.5 + t * 3;
        triP(ctx, V.pt(43, lat, hh - 6), V.pt(44.5, lat, hh - 11.5), V.pt(45.5, lat, hh - 6), BONE);
        triP(ctx, V.pt(42, lat, hh - 8 - jaw * 5), V.pt(43.2, lat, hh - 4.5 - jaw * 5),
             V.pt(44, lat, hh - 8 - jaw * 5), BONE);
      }
      [-1, 1].forEach(function (sd) { // stora huggtänder
        triP(ctx, V.pt(44, sd * 5.5, hh - 5), V.pt(46, sd * 5.5, hh - 13),
             V.pt(47, sd * 5.5, hh - 5), BONE);
      });
      if (V.D(48, 0) > -4) ellP(ctx, V.pt(48, 0, hh - 2), V.hw(3, 2.4), 2, '#0a0612'); // nos
      eye3(ctx, V, 35, -6, hh + 2, 2.1, RED, tm, ph);
      eye3(ctx, V, 35, 6, hh + 2, 2.1, RED, tm, ph + 2);
      var c4 = V.pt(27, 0, hh + 7);
      crack(ctx, c4[0], c4[1], 0.9, 9, 9.2, RED, 1.2);
    });
    V.flush();
    ctx.restore();
  }

  // ============================================================
  //  BÖDEL — muskulös demon, dubbla yxor, frontal AoE-hugg
  // ============================================================
  function drawBodel(ctx, x, y, sc, face, tm, st) {
    var ph = st.phase || 0;
    var move = st.mode === 'move', atk = st.mode === 'attack';
    var bob = move ? Math.abs(Math.sin(tm * 7.5 + ph)) * -3 * sc : Math.sin(tm * 2 + ph) * 1.2 * sc;
    var a = atk ? clamp01(st.atk || 0) : 0;
    var curve = atk ? atkCurve(a) : 0;               // -1 windup .. +1.15 slag
    var hurtShake = st.hurt ? Math.sin(tm * 70) * 2 * sc : 0;
    var V = demonView(face);
    var leanLon = atk ? curve * 7 : (move ? 2.5 : 0);

    // frontal AoE-telegraf/slagbåge framför
    if (atk && a > 0.3) {
      var fx = x + Math.cos(face) * 52 * sc, fy = y + Math.sin(face) * 26 * sc;
      var grow = clamp01((a - 0.3) / 0.25);
      ctx.save();
      ctx.translate(fx, fy); ctx.rotate(face); ctx.scale(1, 0.55);
      ctx.strokeStyle = 'rgba(239,43,43,' + (0.75 * (1 - a * 0.6)) + ')';
      ctx.lineWidth = 5 * sc * grow + 1;
      ctx.beginPath(); ctx.arc(0, 0, 40 * sc * grow, -1.25, 1.25); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,150,80,' + (0.5 * (1 - a)) + ')';
      ctx.lineWidth = 2.5 * sc;
      ctx.beginPath(); ctx.arc(0, 0, 30 * sc * grow, -1.1, 1.1); ctx.stroke();
      ctx.restore();
      puff(ctx, 'rgba(239,43,43,0.85)', fx, fy, 34 * sc * grow, 0.35 * (1 - a * 0.7));
    }

    shadow(ctx, x, y + 3 * sc, 30 * sc, 9 * sc, 0.55);
    groundSmoke(ctx, x, y + 2 * sc, sc, tm, ph, 30, 1);

    ctx.save();
    ctx.translate(x + hurtShake, y + bob);
    ctx.scale(sc, sc);

    var step = move ? Math.sin(tm * 7.5 + ph) : 0;
    var armSwing = atk ? curve : (move ? step * 0.4 : Math.sin(tm * 2 + ph) * 0.06);

    // ben: kraftiga, klövfötter (steg i lon-led)
    [-1, 1].forEach(function (sd) {
      V.part(V.D(0, sd * 8) * 0.6, function () {
        var footLon = -sd * step * 13;
        var lift = move ? Math.max(0, Math.sin(tm * 7.5 + ph + (sd > 0 ? 0 : Math.PI))) * 4 : 0;
        limb3(ctx, V, [leanLon * 0.4, sd * 8, 36], [footLon * 0.5, sd * 11, 19],
              [footLon, sd * 12, lift + 2], 7.5, 4.5, V.D(0, sd * 8) < 0 ? SKIN : SKIN2);
        polyP(ctx, [V.pt(footLon - 7, sd * 12, lift), V.pt(footLon + 9, sd * 12, lift),
                    V.pt(footLon + 6, sd * 12, lift + 6), V.pt(footLon - 5, sd * 12, lift + 6)], OBS);
      });
    });
    // höftskynke / bälte med skallspänne
    V.part(0.3, function () {
      torsoPoly(ctx, V, [[-15, 42], [15, 42], [11, 27], [3, 32], [-3, 26], [-11, 32]],
                8, 15, leanLon * 0.5, '#2a1420');
      if (V.sf > 0.25) {
        var bp = surfP(V, 0, 40, 9, 15, leanLon * 0.5, 1);
        ellP(ctx, bp, 5, 5.5, BONE);
        ellP(ctx, [bp[0] - 2, bp[1] - 0.5], 1.4, 1.7, '#1a0d14');
        ellP(ctx, [bp[0] + 2, bp[1] - 0.5], 1.4, 1.7, '#1a0d14');
      }
    });
    // armar + yxor + axelplattor (bortre armen bakom torso)
    [-1, 1].forEach(function (sd) {
      V.part(V.D(2, sd * 17), function () {
        var ang = atk ? -0.55 + armSwing * 1.35 : 1.05 + armSwing * 0.5;
        var sh = [leanLon, sd * 16, 62];
        var elb = [leanLon + (atk ? curve * 12 : armSwing * 4), sd * 23, 62 - Math.sin(ang) * 17];
        var hand = [leanLon + (atk ? curve * 24 : armSwing * 7), sd * (atk ? 21 : 26),
                    62 - Math.sin(ang - 0.5) * 30];
        var col = V.D(2, sd * 17) < 0 ? SKIN : (st.hurt ? '#7d4468' : SKIN2);
        limb3(ctx, V, sh, elb, hand, 8, 5, col);
        // yxa längs handens riktning
        var tip = [hand[0] + (atk ? curve * 22 : armSwing * 4), hand[1] + sd * 12,
                   hand[2] + (atk ? 28 - curve * 30 : 26)];
        weaponAt(ctx, V.pt(hand[0], hand[1], hand[2]), V.pt(tip[0], tip[1], tip[2]), 27, function () {
          ctx.fillStyle = '#3a2418';
          ctx.fillRect(-2, -4, 4, 30);                      // skaft nedåt från handen
          ctx.fillStyle = BONE2; ell(ctx, 0, 27, 3, 3);     // knopp
          var bg = linGrad(ctx, 'yxa', -14, 0, 14, 0, STEEL2, STEEL, STEEL2);
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.moveTo(0, -16);
          ctx.quadraticCurveTo(15, -14, 16, -2);
          ctx.quadraticCurveTo(9, 2, 0, 1);
          ctx.quadraticCurveTo(-9, 2, -16, -2);
          ctx.quadraticCurveTo(-15, -14, 0, -16);
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = 'rgba(216,180,254,0.8)'; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(-15, -3); ctx.quadraticCurveTo(0, -18, 15, -3); ctx.stroke();
          crack(ctx, -6, -10, 0.5, 9, sd * 3.3, PUR, 1.2);
        });
        ellP(ctx, V.pt(hand[0], hand[1], hand[2]), 5.5, 5.5, col); // näve
        // axelplatta obsidian med piggar
        ellP(ctx, V.pt(leanLon, sd * 17, 70), V.hw(10, 10), 8, OBS2);
        triP(ctx, V.pt(leanLon - 7, sd * 16, 74), V.pt(leanLon - 2, sd * 28, 88),
             V.pt(leanLon + 7, sd * 16, 74), OBS);
        triP(ctx, V.pt(leanLon - 6, sd * 13, 76), V.pt(leanLon - 1, sd * 19, 90),
             V.pt(leanLon + 6, sd * 13, 76), OBS);
      });
    });
    // torso: enorm bröstkorg
    V.part(0.5, function () {
      var grad = linGrad(ctx, st.hurt ? 'bodelH' : 'bodel', 0, -78, 0, -36,
                         st.hurt ? '#7d4468' : SKIN2, SKIN, '#2a1626');
      torsoPoly(ctx, V, [[-17, 40], [-22, 58], [-19, 70], [-10, 77], [6, 78], [17, 75],
                         [20, 62], [18, 47], [12, 40 ]], 13, 22, leanLon, grad);
      if (Math.abs(V.sf) > 0.2) {
        var fs = V.sf > 0 ? 1 : -1;
        ctx.globalAlpha = Math.min(1, Math.abs(V.sf) * 1.7);
        if (fs > 0) { // bröstmuskler + magrutor + sprickor
          ctx.strokeStyle = 'rgba(16,6,16,0.55)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
          [-1, 1].forEach(function (sd) {
            var p0 = surfP(V, sd * 13, 66, 13, 22, leanLon, 1);
            var p1 = surfP(V, sd * 3, 61, 13, 22, leanLon, 1);
            ctx.beginPath(); ctx.moveTo(p0[0], p0[1]);
            ctx.quadraticCurveTo((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + 3, p1[0], p1[1]); ctx.stroke();
          });
          var m0 = surfP(V, 0, 58, 13, 22, leanLon, 1), m1 = surfP(V, 0, 44, 13, 22, leanLon, 1);
          line(ctx, m0[0], m0[1], m1[0], m1[1], 1.8, 'rgba(16,6,16,0.55)');
          var c1 = surfP(V, -8, 72, 13, 22, leanLon, 1), c2 = surfP(V, 10, 68, 13, 22, leanLon, 1);
          crack(ctx, c1[0], c1[1], 1.1, 14, 2.4, RED, 1.7);
          crack(ctx, c2[0], c2[1], 1.9, 11, 6.1, RED2, 1.4);
          var gp = surfP(V, 0, 62, 13, 22, leanLon, 1);
          puff(ctx, 'rgba(239,43,43,0.8)', gp[0], gp[1], 17,
               (0.16 + 0.07 * Math.sin(tm * 4.4 + ph)) * Math.abs(V.sf));
        } else { // rygg: ryggradsspricka + skulderblad
          var s0 = surfP(V, 0, 74, 13, 22, leanLon, -1);
          crack(ctx, s0[0], s0[1], 1.57, 26, 4.1, RED, 1.8);
          [-1, 1].forEach(function (sd) {
            var p0 = surfP(V, sd * 12, 70, 13, 22, leanLon, -1);
            crack(ctx, p0[0], p0[1], sd > 0 ? 2.2 : 0.9, 13, sd * 3.7, RED2, 1.4);
          });
        }
        ctx.globalAlpha = 1;
      }
    });
    // huvud: litet i förhållande till kroppen, stora horn
    V.part(V.D(leanLon, 0) + 2, function () {
      var hh = 86 + (atk ? -curve * 2.5 : 0);
      var order = V.D(0, 6) < V.D(0, -6) ? [1, -1] : [-1, 1];
      var hornDraw = function (sd) {
        horn3(ctx, V, [leanLon - 2, sd * 6, hh + 5], [leanLon - 8, sd * 21, hh + 15],
              3.8, -0.6 * sd, BONE);
      };
      hornDraw(order[0]);
      ellP(ctx, V.pt(leanLon + 1, 0, hh), V.hw(8.5, 9.5), 10, st.hurt ? '#7d4468' : SKIN2);
      ellP(ctx, V.pt(leanLon + 2, 0, hh + 4), V.hw(7, 8.5), 4, SKIN); // pannvalk
      hornDraw(order[1]);
      eye3(ctx, V, leanLon + 8, -4, hh + 1, 1.9, RED, tm, ph);
      eye3(ctx, V, leanLon + 8, 4, hh + 1, 1.9, RED, tm, ph + 2);
      if (V.sf > 0.35) { // grin med betar
        var mp = surfP(V, 0, hh - 6, 9, 10, leanLon, 1);
        ellP(ctx, mp, 6 * Math.abs(V.sf), 2.2, '#160810');
        [-1, 1].forEach(function (sd) {
          triP(ctx, V.pt(leanLon + 8, sd * 4, hh - 7), V.pt(leanLon + 9, sd * 4.6, hh - 1.5),
               V.pt(leanLon + 8, sd * 2.4, hh - 7), BONE);
        });
      }
      var c1 = V.pt(leanLon, 0, hh + 9);
      crack(ctx, c1[0], c1[1], 1.4, 8, 4.4, RED, 1.2);
    });
    V.flush();
    ctx.restore();
  }

  // ============================================================
  //  SJÄL — svävande, trasig mantel, life-drain-stråle
  // ============================================================
  function drawSjal(ctx, x, y, sc, face, tm, st) {
    var ph = st.phase || 0;
    var move = st.mode === 'move', atk = st.mode === 'attack';
    var hover = -9 * sc + Math.sin(tm * 2.2 + ph) * 3.2 * sc;
    var a = atk ? clamp01(st.atk || 0) : 0;
    var beamOn = atk && a > 0.22 && a < 0.92;
    var hurtShake = st.hurt ? Math.sin(tm * 70) * 2 * sc : 0;
    var V = demonView(face);
    var reach = atk ? clamp01(a / 0.3) : 0;

    // mörk zon under själen
    ctx.fillStyle = 'rgba(24,4,40,0.55)';
    ell(ctx, x, y + 2 * sc, 38 * sc, 13 * sc);
    ctx.strokeStyle = 'rgba(168,85,247,' + (0.35 + 0.2 * Math.sin(tm * 3 + ph)) + ')';
    ctx.lineWidth = 1.6 * sc;
    ctx.beginPath(); ctx.ellipse(x, y + 2 * sc, 38 * sc, 13 * sc, 0, 0, 6.2832); ctx.stroke();
    groundSmoke(ctx, x, y + 2 * sc, sc, tm, ph, 34, 1.25);

    // life-drain-stråle (bakom handen men framför marken)
    if (beamOn) {
      var hp0 = V.pt(27 * reach, 21, 48 + reach * 12);
      var bx0 = x + hp0[0] * sc, by0 = y + hover + hp0[1] * sc;
      var blen = 135 * sc * clamp01((a - 0.22) / 0.18);
      var bx1 = x + Math.cos(face) * (26 * sc + blen);
      var by1 = y - 40 * sc + Math.sin(face) * blen * 0.55;
      var wob = Math.sin(tm * 26) * 4 * sc;
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(124,58,237,0.35)'; ctx.lineWidth = 11 * sc;
      ctx.beginPath(); ctx.moveTo(bx0, by0);
      ctx.quadraticCurveTo((bx0 + bx1) / 2, (by0 + by1) / 2 + wob, bx1, by1); ctx.stroke();
      ctx.strokeStyle = 'rgba(192,132,252,0.85)'; ctx.lineWidth = 4.5 * sc;
      ctx.beginPath(); ctx.moveTo(bx0, by0);
      ctx.quadraticCurveTo((bx0 + bx1) / 2, (by0 + by1) / 2 - wob, bx1, by1); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,230,255,0.95)'; ctx.lineWidth = 1.8 * sc;
      ctx.beginPath(); ctx.moveTo(bx0, by0); ctx.lineTo(bx1, by1); ctx.stroke();
      for (var i = 0; i < 6; i++) {
        var f = (tm * 1.4 + i * 0.17) % 1;
        var px = bx1 + (bx0 - bx1) * f, py = by1 + (by0 - by1) * f + Math.sin(f * 12 + tm * 9) * 5 * sc;
        puff(ctx, 'rgba(216,180,254,0.95)', px, py, (3 + f * 5) * sc, 0.75);
      }
      puff(ctx, 'rgba(168,85,247,0.9)', bx1, by1, 20 * sc, 0.55);
      puff(ctx, 'rgba(168,85,247,0.9)', bx0, by0, 15 * sc, 0.6);
    }

    shadow(ctx, x, y + 3 * sc, 24 * sc, 8 * sc, 0.4);
    ctx.save();
    ctx.translate(x + hurtShake, y + hover);
    ctx.scale(sc, sc);
    var sway = Math.sin(tm * 1.7 + ph) * 2.5;

    // trasig mantel: vågig nederkant, trasor som fladdrar
    V.part(0, function () {
      var grad = linGrad(ctx, st.hurt ? 'sjalH' : 'sjal', 0, -78, 0, -6,
                         st.hurt ? '#5b3a72' : '#2e1c47', '#1d1230', 'rgba(16,8,28,0.92)');
      var verts = [[-13, 72], [-23, 44]];
      for (var i2 = 0; i2 <= 6; i2++) {
        var lat = -23 + i2 * 7.6;
        var hh = 12 + ((i2 % 2) ? 9 : 0) - Math.sin(tm * 3.1 + i2 * 1.4 + ph) * 3.4;
        verts.push([lat + sway * (0.4 + i2 * 0.08) * 0.4, hh]);
      }
      verts.push([23, 44], [13, 72], [0, 76]);
      torsoPoly(ctx, V, verts, 14, 23, 0, grad);
      // mantelveck + lila kantglöd (sidan mot betraktaren)
      if (Math.abs(V.sf) > 0.15) {
        var fs = V.sf > 0 ? 1 : -1;
        ctx.strokeStyle = 'rgba(120,80,190,0.4)'; ctx.lineWidth = 1.6;
        for (var i3 = 0; i3 < 3; i3++) {
          var lat2 = -12 + i3 * 11;
          var p0 = surfP(V, lat2, 66, 14, 23, 0, fs), p1 = surfP(V, lat2 + sway * 0.5, 20, 14, 23, 0, fs);
          ctx.beginPath(); ctx.moveTo(p0[0], p0[1]);
          ctx.quadraticCurveTo((p0[0] + p1[0]) / 2 + sway, (p0[1] + p1[1]) / 2, p1[0], p1[1]); ctx.stroke();
        }
        var c1 = surfP(V, -4, 52, 14, 23, 0, fs);
        crack(ctx, c1[0], c1[1], 1.3, 16, 8.8, PUR, 1.5);
        var gp = surfP(V, 0, 46, 14, 23, 0, fs);
        puff(ctx, 'rgba(124,58,237,0.85)', gp[0], gp[1], 20,
             (0.22 + 0.09 * Math.sin(tm * 3 + ph)) * Math.abs(V.sf));
      }
    });
    // långa armar med klor (främre armen sträcks vid attack)
    [-1, 1].forEach(function (sd) {
      V.part(V.D(2, sd * 16), function () {
        var droop = Math.sin(tm * 2 + ph + sd) * 3;
        var r = sd > 0 ? reach : 0;
        var sh = [0, sd * 15, 60];
        var elb = [r * 10, sd * 24, 46 + droop * 0.5 + r * 6];
        var hand = r > 0 ? [r * 27, sd * 21, 48 + r * 12] : [2, sd * 22, 34 + droop];
        limb3(ctx, V, sh, elb, hand, 5.2, 3.4, st.hurt ? '#5b3a72' : '#241540');
        for (var i = -1; i <= 1; i++) {
          triP(ctx, V.pt(hand[0], hand[1], hand[2]),
               V.pt(hand[0] + (r > 0 ? 12 : 4), hand[1] + sd * i * 4.5,
                    hand[2] + (r > 0 ? i * 4 : -11 + Math.abs(i) * 3)),
               V.pt(hand[0] + 3, hand[1] + sd * (i * 4.5 + 2), hand[2] - 2), BONE);
        }
        if (r > 0.4) {
          var hp = V.pt(hand[0], hand[1], hand[2]);
          puff(ctx, 'rgba(168,85,247,0.9)', hp[0], hp[1], 13, 0.55 * r);
        }
      });
    });
    // huva: tomt mörker med glödande ögon
    V.part(V.D(0, 0) + 2, function () {
      var order = V.D(0, 10) < V.D(0, -10) ? [1, -1] : [-1, 1];
      var hornDraw = function (sd) {
        horn3(ctx, V, [-2, sd * 10, 88], [-7, sd * 19, 99], 2.6, -0.5 * sd, BONE2);
      };
      hornDraw(order[0]);
      ellP(ctx, V.pt(0, 0, 80), V.hw(13, 13.5), 15, st.hurt ? '#5b3a72' : '#241540');
      triP(ctx, V.pt(-4, 0, 92), V.pt(1, 0, 101), V.pt(6, 0, 91),
           st.hurt ? '#5b3a72' : '#241540'); // huvspets
      hornDraw(order[1]);
      if (V.sf > 0.25) { // ansiktsmörker bara mot betraktaren
        var fp = surfP(V, 0, 77, 10, 13, 0, 1);
        ellP(ctx, fp, V.hw(7, 8.5), 10, '#05030c');
      } else {
        var c1 = surfP(V, 0, 82, 13, 13, 0, -1);
        crack(ctx, c1[0], c1[1], 1.4, 12, 6.6, PUR, 1.4);
      }
      eye3(ctx, V, 10, -3.8, 80, 2.5, PUR, tm, ph);
      eye3(ctx, V, 10, 3.8, 80, 2.5, PUR, tm, ph + 3);
      if (V.sf > 0.35) { // mun: svagt lysande springa som vidgas vid attack
        var mp = surfP(V, 0, 71, 10, 13, 0, 1);
        ctx.strokeStyle = 'rgba(216,180,254,' + (0.5 + reach * 0.5) + ')';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(mp[0], mp[1], (2.4 + reach * 1.6) * Math.abs(V.sf), 1 + reach * 2.6, 0, 0, 6.2832);
        ctx.stroke();
      }
    });
    V.flush();
    ctx.restore();
  }

  // ============================================================
  //  SPINDEL — 8 individuellt animerade ben, giftgrönt
  // ============================================================
  function drawSpindel(ctx, x, y, sc, face, tm, st) {
    var ph = st.phase || 0;
    var move = st.mode === 'move', atk = st.mode === 'attack';
    var a = atk ? clamp01(st.atk || 0) : 0;
    var rear = atk ? atkCurve(a) : 0;                 // reser sig / hugger fram
    var bob = Math.sin(tm * (move ? 9 : 2.4) + ph) * (move ? 1.8 : 1) * sc;
    var hurtShake = st.hurt ? Math.sin(tm * 70) * 2 * sc : 0;
    var V = demonView(face);

    shadow(ctx, x, y + 4 * sc, 40 * sc, 12 * sc, 0.55);
    groundSmoke(ctx, x, y + 3 * sc, sc, tm, ph, 36, 0.9);

    // giftspott / nät vid attack (i face-riktningen, världskoordinater)
    if (atk && a > 0.32 && a < 0.95) {
      var f = clamp01((a - 0.32) / 0.3);
      var sx0 = x + Math.cos(face) * 30 * sc, sy0 = y - 18 * sc + Math.sin(face) * 14 * sc;
      var tx = x + Math.cos(face) * (30 + 95 * f) * sc;
      var ty = y - 8 * sc + Math.sin(face) * 55 * f * sc;
      ctx.strokeStyle = 'rgba(220,255,210,' + (0.65 * (1 - a * 0.5)) + ')';
      ctx.lineWidth = 1.4 * sc; ctx.lineCap = 'round';
      for (var s = -2; s <= 2; s++) {
        ctx.beginPath(); ctx.moveTo(sx0, sy0);
        ctx.quadraticCurveTo((sx0 + tx) / 2 + s * 7 * sc, (sy0 + ty) / 2 - 12 * sc + Math.abs(s) * 4 * sc,
                             tx + s * 11 * sc, ty + Math.abs(s) * 5 * sc);
        ctx.stroke();
      }
      puff(ctx, 'rgba(126,232,60,0.9)', tx, ty, 17 * sc, 0.6);
      ctx.fillStyle = GRN; ell(ctx, tx, ty, 5.5 * sc, 4.5 * sc);
      ctx.fillStyle = '#d9ffb0'; ell(ctx, tx - 1.5 * sc, ty - 1.5 * sc, 2 * sc, 1.6 * sc);
    }

    ctx.save();
    ctx.translate(x + hurtShake, y + bob);
    ctx.scale(sc, sc);

    var gaitSpeed = move ? 10.5 : 2.2;
    var gaitAmp = move ? 1 : 0.22;
    // ben: 4 per sida, gångcykel med fasförskjutning (alternerande tetrapod)
    [-1, 1].forEach(function (side) {
      for (var i = 0; i < 4; i++) {
        (function (i) {
          var hipLon = 12 - i * 8.5;
          V.part(V.D(hipLon, side * 22), function () {
            var legPh = tm * gaitSpeed + ph + i * 1.65 + (side > 0 ? 3.14 : 0) + (i % 2) * 3.14;
            var swing = Math.sin(legPh) * 11 * gaitAmp;
            var lift = Math.max(0, Math.cos(legPh)) * 6 * gaitAmp;
            var footH = 0;
            if (atk && i === 0) {
              swing = 13 * Math.max(0, rear);
              footH = 9 * clamp01(-rear + 0.4);
              lift = footH;
            }
            var spread = 35 + i * 4;
            var footLon = hipLon + swing + (1.5 - i) * 7;
            var kneeLon = hipLon + swing * 0.45 + (1.5 - i) * 3;
            var col = V.D(hipLon, side * 22) < 0 ? OBS2 : OBS3;
            limb3(ctx, V, [hipLon, side * 7, 16], [kneeLon, side * spread * 0.62, 17 + lift],
                  [footLon, side * spread, footH], 5.4, 2.6, col);
            var kp = V.pt(kneeLon, side * spread * 0.62, 17 + lift);
            ellP(ctx, kp, 2.0, 2.0, GRN2); // giftgrön ledknuta
            triP(ctx, V.pt(footLon, side * spread, footH),
                 V.pt(footLon + 6, side * (spread + 2.5), footH),
                 V.pt(footLon + 1, side * (spread + 4), footH - 1), BONE2);
          });
        })(i);
      }
    });
    // bakkropp: stor bepansrad abdomen med gröna giftsäckar
    V.part(V.D(-17, 0), function () {
      var abdH = 20 + Math.max(0, -rear) * 5;
      var grad = linGrad(ctx, st.hurt ? 'spindelH' : 'spindel', 0, -37, 0, 1,
                         st.hurt ? '#6e5080' : OBS4, OBS2, OBS);
      ellP(ctx, V.pt(-17, 0, abdH), V.hw(23, 17), 17, grad);
      // pansarplattor (ringar tvärs abdomen)
      ctx.strokeStyle = 'rgba(10,5,18,0.5)'; ctx.lineWidth = 2.2;
      for (var i = 0; i < 4; i++) {
        var cp = V.pt(-27 + i * 7, 0, abdH);
        ctx.beginPath();
        ctx.ellipse(cp[0], cp[1], Math.max(2, V.hw(4, 14.5 - i * 1.8)), 15.5 - i * 1.6, 0, 0, 6.2832);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(190,150,255,0.55)'; ctx.lineWidth = 1.8;
      var hp2 = V.pt(-17, 0, abdH + 3);
      ctx.beginPath(); ctx.ellipse(hp2[0], hp2[1], V.hw(21, 15), 14, 0, 3.4, 5.6); ctx.stroke();
      // giftsäckar som pulserar (på ryggen, syns alla vinklar)
      var pulse = 0.75 + 0.25 * Math.sin(tm * 3.6 + ph);
      var gp = V.pt(-24, 0, abdH + 11);
      puff(ctx, 'rgba(126,232,60,0.85)', gp[0], gp[1], 15 * pulse, 0.4);
      ellP(ctx, V.pt(-27, -5, abdH + 10), 6.5 * pulse, 5.5 * pulse, GRN2);
      ellP(ctx, V.pt(-16, 5, abdH + 12), 5 * pulse, 4.2 * pulse, GRN2);
      ellP(ctx, V.pt(-28.5, -5, abdH + 12), 2.6, 2.2, GRN);
      ellP(ctx, V.pt(-17.5, 5, abdH + 14), 2, 1.7, GRN);
      var c1 = V.pt(-8, 0, abdH + 6);
      crack(ctx, c1[0], c1[1], 2.4, 13, 1.9, GRN, 1.4);
      // spinneretter
      triP(ctx, V.pt(-38, 0, abdH + 3), V.pt(-47, 0, abdH - 1), V.pt(-38, 0, abdH - 5), OBS);
    });
    // mellankropp + huvud fram
    V.part(V.D(10, 0) + 1, function () {
      var headLon = 13 + Math.max(0, rear) * 9, headH = 16 + Math.max(0, -rear) * 6;
      ellP(ctx, V.pt(4, 0, 16), V.hw(13, 11), 10.5, st.hurt ? '#5e4470' : OBS2);
      ellP(ctx, V.pt(3, 0, 20), V.hw(10, 9), 6, OBS3);
      // pedipalper
      [-1, 1].forEach(function (sd) {
        limb3(ctx, V, [headLon + 4, sd * 5, headH - 2], [headLon + 13, sd * 9, headH - 6],
              [headLon + 19, sd * 7, headH - 3], 3, 2, sd < 0 ? OBS : OBS2);
      });
      // käkar (chelicerer) med giftbetar — öppnas vid attack
      var jawOpen = atk ? clamp01(a / 0.3) * 7 : 2.5 + Math.sin(tm * 2.8 + ph) * 0.8;
      [-1, 1].forEach(function (sd) {
        ellP(ctx, V.pt(headLon + 7, sd * jawOpen, headH), V.hw(7, 5), 4.6, SKIN);
        triP(ctx, V.pt(headLon + 12, sd * jawOpen, headH + 2),
             V.pt(headLon + 21, sd * (jawOpen + 2.5), headH),
             V.pt(headLon + 12.5, sd * jawOpen, headH - 3), GRN);
      });
      if (atk && a > 0.2) {
        var gp = V.pt(headLon + 15, 0, headH);
        puff(ctx, 'rgba(126,232,60,0.9)', gp[0], gp[1], 13, 0.5);
      }
      // ögonkluster: 6 gröna ögon (bara de mot betraktaren)
      eye3(ctx, V, headLon + 6, -5.5, headH + 4, 2.2, GRN, tm, ph);
      eye3(ctx, V, headLon + 6, 5.5, headH + 4, 2.2, GRN, tm, ph + 1);
      eye3(ctx, V, headLon + 9.5, -2.6, headH + 2, 1.6, GRN, tm, ph + 2);
      eye3(ctx, V, headLon + 9.5, 2.6, headH + 2, 1.6, GRN, tm, ph + 3);
      eye3(ctx, V, headLon + 2.5, -7.5, headH + 5, 1.3, GRN2, tm, ph + 4);
      eye3(ctx, V, headLon + 2.5, 7.5, headH + 5, 1.3, GRN2, tm, ph + 5);
    });
    V.flush();
    ctx.restore();
  }

  // ============================================================
  //  VAKTARE — stor obsidiangolem, jordbävningsslag, sköldbubbla
  // ============================================================
  function drawVaktare(ctx, x, y, sc, face, tm, st) {
    var ph = st.phase || 0;
    var move = st.mode === 'move', atk = st.mode === 'attack';
    var a = atk ? clamp01(st.atk || 0) : 0;
    var curve = atk ? atkCurve(a) : 0;
    var bob = move ? Math.abs(Math.sin(tm * 4.6 + ph)) * -2.4 * sc : Math.sin(tm * 1.4 + ph) * 0.9 * sc;
    var hurtShake = st.hurt ? Math.sin(tm * 70) * 1.6 * sc : 0;
    var V = demonView(face);
    var leanLon = atk ? curve * 6 : (move ? 2 : 0);

    shadow(ctx, x, y + 4 * sc, 42 * sc, 12 * sc, 0.6);
    groundSmoke(ctx, x, y + 3 * sc, sc, tm, ph, 40, 1.1);

    // jordbävning: sprickor + chockvågor vid slagögonblicket
    if (atk && a > 0.42) {
      var f = clamp01((a - 0.42) / 0.45);
      var gx = x + Math.cos(face) * 46 * sc, gy = y + Math.sin(face) * 20 * sc;
      ctx.save();
      ctx.translate(gx, gy); ctx.scale(1, 0.42);
      for (var r = 0; r < 3; r++) {
        var rr = (18 + f * 78 - r * 16) * sc;
        if (rr <= 2) continue;
        ctx.strokeStyle = 'rgba(216,180,254,' + (0.65 * (1 - f) * (1 - r * 0.25)) + ')';
        ctx.lineWidth = (4.5 - r) * sc;
        ctx.beginPath(); ctx.arc(0, 0, rr, 0, 6.2832); ctx.stroke();
      }
      ctx.restore();
      for (var c = 0; c < 7; c++) {
        crack(ctx, gx, gy, c * 0.9 + ph, (26 + f * 40) * sc, c * 3.7 + 1,
              'rgba(168,85,247,' + (0.9 * (1 - f * 0.6)) + ')', 2.2 * sc);
      }
      puff(ctx, 'rgba(124,58,237,0.9)', gx, gy, 36 * sc * (0.5 + f), 0.5 * (1 - f));
      ctx.fillStyle = OBS3;
      for (var s2 = 0; s2 < 6; s2++) {
        var sf2 = clamp01(f * 1.4 - s2 * 0.06);
        var sx2 = gx + Math.cos(s2 * 2.4 + ph) * (14 + sf2 * 42) * sc;
        var sy2 = gy + Math.sin(s2 * 2.4 + ph) * 12 * sc - Math.sin(sf2 * 3.1416) * 30 * sc;
        poly(ctx, [sx2 - 4 * sc, sy2, sx2, sy2 - 6 * sc, sx2 + 4 * sc, sy2, sx2, sy2 + 3 * sc]);
      }
    }

    ctx.save();
    ctx.translate(x + hurtShake, y + bob);
    ctx.scale(sc, sc);

    var step = move ? Math.sin(tm * 4.6 + ph) : 0;
    // ben: pelare av obsidian
    [-1, 1].forEach(function (sd) {
      V.part(V.D(0, sd * 14) * 0.6, function () {
        var footLon = -sd * step * 11;
        var lift = move ? Math.max(0, Math.sin(tm * 4.6 + ph + (sd > 0 ? 0 : Math.PI))) * 3 : 0;
        limb3(ctx, V, [leanLon * 0.4, sd * 14, 46], [footLon * 0.5, sd * 15, 24],
              [footLon, sd * 15, lift + 4], 11, 8, V.D(0, sd * 14) < 0 ? OBS : OBS2);
        ellP(ctx, V.pt(footLon + 1, sd * 15, lift + 3), V.hw(12, 8), 5,
             V.D(0, sd * 14) < 0 ? OBS : '#1d1230'); // fotblock
        var c1 = V.pt(footLon * 0.5, sd * 15, 30);
        crack(ctx, c1[0], c1[1], 1.4, 11, sd * 14, PUR, 1.4);
      });
    });
    // armar + axelblock (bortre armen bakom torso; främre = jordbävningsslag)
    [-1, 1].forEach(function (sd) {
      V.part(V.D(2, sd * 31), function () {
        var swing = atk ? (sd > 0 ? curve : -curve * 0.55) : -sd * step * 0.25;
        var ang = atk ? -0.05 + swing * 1.45 : 1.12 + swing * 0.45;
        var sh = [leanLon, sd * 30, 74];
        var elb = [leanLon + (atk ? swing * 16 : swing * 5), sd * 40, 74 - Math.sin(ang) * 30];
        var hand = [leanLon + (atk ? swing * 36 : swing * 8), sd * 42,
                    Math.max(9, 74 - Math.sin(ang - 0.3) * 56)];
        var col = V.D(2, sd * 31) < 0 ? OBS : (st.hurt ? '#5e4470' : OBS2);
        limb3(ctx, V, sh, elb, hand, 12.5, 10, col);
        // näve: stenblock med knogpiggar
        ellP(ctx, V.pt(hand[0], hand[1], hand[2]), V.hw(11, 11), 10,
             V.D(2, sd * 31) < 0 ? OBS2 : OBS3);
        [-5, 3].forEach(function (off) {
          triP(ctx, V.pt(hand[0] + off - 3, hand[1], hand[2] + 8),
               V.pt(hand[0] + off, hand[1], hand[2] + 17),
               V.pt(hand[0] + off + 4, hand[1], hand[2] + 8), OBS);
        });
        var c1 = V.pt(hand[0] - 3, hand[1], hand[2] + 3);
        crack(ctx, c1[0], c1[1], 0.8, 12, sd * 7.1, PUR, 1.6);
        // axelblock med kristallpiggar
        ellP(ctx, V.pt(leanLon, sd * 31, 88), V.hw(13, 14), 12, OBS2);
        triP(ctx, V.pt(leanLon - 8, sd * 32, 95), V.pt(leanLon - 2, sd * 45, 114),
             V.pt(leanLon + 8, sd * 32, 95), '#3b2158');
        triP(ctx, V.pt(leanLon - 7, sd * 26, 98), V.pt(leanLon - 1, sd * 31, 118),
             V.pt(leanLon + 7, sd * 26, 98), '#3b2158');
        var pp = V.pt(leanLon, sd * 34, 106);
        puff(ctx, 'rgba(168,85,247,0.8)', pp[0], pp[1], 12, 0.3);
      });
    });
    // torso: massivt block med plattor
    V.part(0.5, function () {
      var grad = linGrad(ctx, st.hurt ? 'vaktareH' : 'vaktare', 0, -102, 0, -38,
                         st.hurt ? '#5e4470' : OBS3, OBS2, OBS);
      torsoPoly(ctx, V, [[-27, 42], [-33, 72], [-28, 94], [-14, 100], [16, 100],
                         [32, 92], [33, 72], [27, 42]], 16, 33, leanLon, grad);
      if (Math.abs(V.sf) > 0.15) {
        var fs = V.sf > 0 ? 1 : -1;
        ctx.globalAlpha = Math.min(1, Math.abs(V.sf) * 1.7);
        // plattfogar
        ctx.strokeStyle = 'rgba(8,4,16,0.7)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
        [72, 54].forEach(function (hh) {
          var p0 = surfP(V, -29, hh, 16, 33, leanLon, fs);
          var p1 = surfP(V, 0, hh - 6, 16, 33, leanLon, fs);
          var p2 = surfP(V, 29, hh, 16, 33, leanLon, fs);
          ctx.beginPath(); ctx.moveTo(p0[0], p0[1]);
          ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]); ctx.stroke();
        });
        if (fs > 0) { // runor på bröstet + kärna
          var corePulse = 0.8 + 0.2 * Math.sin(tm * 3.2 + ph);
          var cp = surfP(V, 0, 80, 16, 33, leanLon, 1);
          puff(ctx, 'rgba(168,85,247,0.95)', cp[0], cp[1], 24 * corePulse, 0.55 * Math.abs(V.sf));
          ellP(ctx, cp, 6.5 * Math.max(0.35, Math.abs(V.sf)), 8, PUR);
          ellP(ctx, cp, 3.2 * Math.max(0.35, Math.abs(V.sf)), 4.2, PUR2);
          ctx.strokeStyle = 'rgba(216,180,254,' + (0.55 + 0.3 * Math.sin(tm * 3.2 + ph)) + ')';
          ctx.lineWidth = 1.7;
          ctx.beginPath();
          ctx.ellipse(cp[0], cp[1], 12.5 * Math.max(0.35, Math.abs(V.sf)), 12.5,
                      0, tm * 0.7 + ph, tm * 0.7 + ph + 4.4);
          ctx.stroke();
          for (var i = 0; i < 5; i++) {
            var ra = i * 1.2566 + tm * 0.7 + ph;
            var rx2 = cp[0] + Math.cos(ra) * 12.5 * Math.max(0.35, Math.abs(V.sf));
            var ry2 = cp[1] + Math.sin(ra) * 12.5;
            line(ctx, rx2, ry2 - 2.6, rx2, ry2 + 2.6, 1.7, 'rgba(216,180,254,0.8)');
          }
          var c1 = surfP(V, -20, 92, 16, 33, leanLon, 1), c2 = surfP(V, 19, 62, 16, 33, leanLon, 1);
          crack(ctx, c1[0], c1[1], 1.2, 18, 5.9, PUR, 1.8);
          crack(ctx, c2[0], c2[1], 2.2, 15, 3.3, PUR, 1.6);
        } else { // rygg: stor spricka
          var s0 = surfP(V, 0, 94, 16, 33, leanLon, -1);
          crack(ctx, s0[0], s0[1], 1.57, 40, 8.3, PUR, 2);
          var c3 = surfP(V, -16, 66, 16, 33, leanLon, -1);
          crack(ctx, c3[0], c3[1], 0.8, 16, 2.9, PUR, 1.6);
        }
        ctx.globalAlpha = 1;
      }
    });
    // huvud: litet, insjunket mellan axlarna, ett stort öga
    V.part(V.D(leanLon, 0) + 2, function () {
      var hh = 108 - (atk ? curve * 3 : 0);
      ellP(ctx, V.pt(leanLon + 1, 0, hh), V.hw(10, 12), 11, st.hurt ? '#5e4470' : OBS2);
      ellP(ctx, V.pt(leanLon + 1, 0, hh + 6), V.hw(9, 11), 5, OBS3); // toppplatta
      eye3(ctx, V, leanLon + 10, 0, hh + 1, 3.4, PUR2, tm, ph, -2);
      if (V.sf > 0.3) { // munslits med tänder
        var m0 = surfP(V, -6, hh - 6, 10, 12, leanLon, 1);
        var m1 = surfP(V, 7, hh - 6, 10, 12, leanLon, 1);
        line(ctx, m0[0], m0[1], m1[0], m1[1], 1.6, 'rgba(168,85,247,0.8)');
        for (var t = 0; t < 4; t++) {
          var tp = surfP(V, -4 + t * 3.4, hh - 6, 10, 12, leanLon, 1);
          line(ctx, tp[0], tp[1] - 1, tp[0], tp[1] + 2, 1.3, 'rgba(168,85,247,0.7)');
        }
      }
    });
    V.flush();
    ctx.restore();

    // sköldbubbla (del av idle; tonas ut under attack)
    var shieldA = atk ? clamp01(1 - a * 2.2) : 1;
    if (shieldA > 0.02) {
      var sr = (66 + Math.sin(tm * 2.3 + ph) * 3) * sc;
      ctx.save();
      ctx.translate(x, y - 52 * sc);
      ctx.scale(1, 1.06);
      ctx.strokeStyle = 'rgba(168,85,247,' + (0.5 * shieldA) + ')';
      ctx.lineWidth = 2.4 * sc;
      ctx.beginPath(); ctx.arc(0, 0, sr, 0, 6.2832); ctx.stroke();
      ctx.strokeStyle = 'rgba(216,180,254,' + (0.28 * shieldA) + ')';
      ctx.lineWidth = 5 * sc;
      var rot = tm * 0.55 + ph;
      ctx.beginPath(); ctx.arc(0, 0, sr, rot, rot + 1.5); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, sr, rot + 3.14, rot + 4.64); ctx.stroke();
      ctx.fillStyle = 'rgba(216,180,254,' + (0.35 * shieldA) + ')';
      for (var h = 0; h < 8; h++) {
        var ha = h * 0.7854 + tm * 0.3 + ph;
        ell(ctx, Math.cos(ha) * sr, Math.sin(ha) * sr, 2.2 * sc, 2.2 * sc);
      }
      puff(ctx, 'rgba(124,58,237,0.7)', 0, 0, sr * 1.15, 0.10 * shieldA);
      ctx.restore();
    }
  }

  // ============================================================
  //  MALZARETH — STOR boss: 4 armar, 2 svärd, trasiga vingar
  // ============================================================
  function drawMalzareth(ctx, x, y, sc, face, tm, st) {
    var ph = st.phase || 0;
    var move = st.mode === 'move', atk = st.mode === 'attack';
    var a = atk ? clamp01(st.atk || 0) : 0;
    var curve = atk ? atkCurve(a) : 0;
    var bob = move ? Math.abs(Math.sin(tm * 5.2 + ph)) * -3.4 * sc
                   : Math.sin(tm * 1.6 + ph) * 1.6 * sc - (atk ? Math.max(0, -curve) * 5 * sc : 0);
    var hurtShake = st.hurt ? Math.sin(tm * 70) * 2 * sc : 0;
    var V = demonView(face);
    var spread = atk ? (a < 0.35 ? a / 0.35 : clamp01(1 - (a - 0.62) / 0.38)) : 0; // fear-pose
    var leanLon = atk ? curve * 6 : (move ? 3 : 0);
    var step = move ? Math.sin(tm * 5.2 + ph) : 0;
    var swordSwing = atk ? curve : (move ? step * 0.3 : Math.sin(tm * 1.6 + ph) * 0.07);

    shadow(ctx, x, y + 5 * sc, 52 * sc, 15 * sc, 0.65);
    groundSmoke(ctx, x, y + 4 * sc, sc * 1.5, tm, ph, 46, 1.3);
    puff(ctx, 'rgba(190,18,60,0.85)', x, y, 62 * sc, 0.30 + 0.10 * Math.sin(tm * 2.8 + ph));

    // fear-vågor vid attack: expanderande röda ringar
    if (atk && a > 0.35) {
      var f = clamp01((a - 0.35) / 0.6);
      ctx.save();
      ctx.translate(x, y - 6 * sc); ctx.scale(1, 0.4);
      for (var r = 0; r < 3; r++) {
        var rr = (30 + f * 150 - r * 34) * sc;
        if (rr <= 4) continue;
        ctx.strokeStyle = 'rgba(239,43,43,' + (0.7 * (1 - f) * (1 - r * 0.28)) + ')';
        ctx.lineWidth = (6 - r * 1.6) * sc;
        ctx.beginPath(); ctx.arc(0, 0, rr, 0, 6.2832); ctx.stroke();
      }
      ctx.restore();
    }

    ctx.save();
    ctx.translate(x + hurtShake, y + bob);
    ctx.scale(sc, sc);

    // ---- trasiga vingar på ryggsidan (bakom framifrån, täcker bakifrån) ----
    [-1, 1].forEach(function (sd) {
      V.part(V.D(-14, sd * 42), function () {
        var flapH = Math.sin(tm * 2.1 + ph + (sd > 0 ? 0.4 : 0)) * 6 + spread * 16;
        var tipLat = sd * (90 + spread * 10);
        var pts3 = [
          [-6, sd * 14, 106], [-12, sd * 50, 138 + flapH], [-18, tipLat, 146 + flapH],
          [-24, sd * 80, 114 + flapH * 0.5], [-20, sd * 64, 128 + flapH * 0.5],
          [-26, sd * 54, 98], [-20, sd * 40, 112], [-24, sd * 28, 88], [-14, sd * 16, 94]
        ];
        var pts = pts3.map(function (p) { return V.pt(p[0], p[1], p[2]); });
        polyP(ctx, pts, st.hurt ? 'rgba(122,58,84,0.92)' : 'rgba(52,24,52,0.94)');
        // vingben
        segP(ctx, pts[0], pts[2], 5, OBS);
        segP(ctx, V.pt(-10, sd * 36, 124 + flapH), V.pt(-22, sd * 52, 104), 3.2, OBS);
        segP(ctx, V.pt(-8, sd * 26, 116 + flapH * 0.7), V.pt(-20, sd * 34, 96), 3.2, OBS);
        ctx.strokeStyle = 'rgba(239,43,43,0.35)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
        ctx.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); ctx.stroke();
        var c1 = V.pt(-18, sd * 44, 118 + flapH * 0.5);
        crack(ctx, c1[0], c1[1], 0.9, 16, sd * 5.5, 'rgba(239,43,43,0.75)', 1.4);
        horn3(ctx, V, [-18, tipLat, 146 + flapH], [-22, tipLat + sd * 7, 158 + flapH],
              3, 0.5 * sd, BONE); // vingklo
      });
    });
    // ben med klövfötter + kedjor runt anklarna
    [-1, 1].forEach(function (sd) {
      V.part(V.D(0, sd * 13) * 0.6, function () {
        var footLon = -sd * step * 16;
        var lift = move ? Math.max(0, Math.sin(tm * 5.2 + ph + (sd > 0 ? 0 : Math.PI))) * 4 : 0;
        limb3(ctx, V, [leanLon * 0.4, sd * 13, 54], [footLon * 0.5, sd * 16, 28],
              [footLon, sd * 17, lift + 3], 10, 6, V.D(0, sd * 13) < 0 ? SKIN : SKIN2);
        ellP(ctx, V.pt(footLon + 1, sd * 17, lift + 3), V.hw(10, 7), 4.5, OBS); // klöv
        var c0 = V.pt(footLon, sd * 17, lift + 9), c1 = V.pt(footLon - 9, sd * 23, 1);
        drawChain(ctx, c0[0], c0[1], c1[0], c1[1], 5, tm, ph + sd);
      });
    });
    // höftskynke av hud + bälte
    V.part(0.3, function () {
      torsoPoly(ctx, V, [[-21, 64], [21, 64], [15, 40], [5, 48], [-1, 38], [-8, 48], [-15, 40]],
                10, 21, leanLon * 0.5, '#33101e');
      if (Math.abs(V.sf) > 0.2) {
        var fs = V.sf > 0 ? 1 : -1;
        var b0 = surfP(V, -20, 62, 10, 21, leanLon * 0.5, fs);
        var b1 = surfP(V, 20, 62, 10, 21, leanLon * 0.5, fs);
        line(ctx, b0[0], b0[1], b1[0], b1[1], 5, '#571c2e');
        if (fs > 0) {
          var gp = surfP(V, 0, 61, 11, 21, leanLon * 0.5, 1);
          puff(ctx, 'rgba(239,43,43,0.9)', gp[0], gp[1], 11, 0.5 * Math.abs(V.sf));
          ellP(ctx, gp, 4.5, 4.5, RED);
        }
      }
    });
    // nedre armar (klor)
    [-1, 1].forEach(function (sd) {
      V.part(V.D(0, sd * 24) - 0.5, function () {
        var out = 0.35 + spread * 1.5 + Math.max(0, curve) * 0.5;
        var sh = [leanLon, sd * 22, 84];
        var elb = [leanLon + spread * 8, sd * 34, 70 - spread * 10];
        var hand = [leanLon + spread * 16 + Math.max(0, curve) * 12,
                    sd * Math.min(48, 30 + out * 10), 50 + spread * 32];
        limb3(ctx, V, sh, elb, hand, 8, 5, V.D(0, sd * 24) < 0 ? SKIN : (st.hurt ? '#8a4a66' : '#5a2c46'));
        for (var i = -1; i <= 1; i++) { // långa klor, spärrade vid fear
          triP(ctx, V.pt(hand[0], hand[1], hand[2]),
               V.pt(hand[0] + 12 + spread * 4, hand[1] + sd * i * (5 + spread * 3),
                    hand[2] - 5 + i * 4),
               V.pt(hand[0] + 3, hand[1] + sd * (i * 5 + 2), hand[2] - 3), BONE);
        }
        var c0 = V.pt(hand[0], hand[1], hand[2]);
        var c1 = V.pt(hand[0] - 6, hand[1] - sd * 4, Math.max(2, hand[2] - 26));
        drawChain(ctx, c0[0], c0[1], c1[0], c1[1], 6, tm, ph + sd); // kedja från handleden
      });
    });
    // torso: enorm, rödglödande sprickor
    V.part(0.5, function () {
      var grad = linGrad(ctx, st.hurt ? 'malzH' : 'malz', 0, -124, 0, -58,
                         st.hurt ? '#8a4a66' : '#5a2c46', SKIN, '#24101e');
      torsoPoly(ctx, V, [[-22, 60], [-29, 88], [-24, 110], [-12, 121], [10, 122],
                         [24, 112], [27, 88], [20, 60]], 13, 29, leanLon, grad);
      if (Math.abs(V.sf) > 0.15) {
        var fs = V.sf > 0 ? 1 : -1;
        ctx.globalAlpha = Math.min(1, Math.abs(V.sf) * 1.7);
        if (fs > 0) {
          ctx.strokeStyle = 'rgba(14,4,12,0.6)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
          [-1, 1].forEach(function (sd) {
            var p0 = surfP(V, sd * 19, 104, 13, 29, leanLon, 1);
            var p1 = surfP(V, sd * 3, 98, 13, 29, leanLon, 1);
            ctx.beginPath(); ctx.moveTo(p0[0], p0[1]);
            ctx.quadraticCurveTo((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + 3, p1[0], p1[1]); ctx.stroke();
          });
          // hjärtkärna + spricknät
          var hp = 0.82 + 0.18 * Math.sin(tm * 4.6 + ph);
          var cp = surfP(V, 2, 96, 13, 29, leanLon, 1);
          puff(ctx, 'rgba(239,43,43,0.95)', cp[0], cp[1], 26 * hp, 0.6 * Math.abs(V.sf));
          ellP(ctx, cp, 6 * Math.max(0.35, Math.abs(V.sf)), 7.5, RED);
          ellP(ctx, cp, 2.8 * Math.max(0.35, Math.abs(V.sf)), 3.8, '#ffd9a0');
          crack(ctx, cp[0], cp[1], 2.6, 24, 11.3, RED, 2);
          crack(ctx, cp[0], cp[1], 0.5, 22, 4.9, RED2, 1.8);
          crack(ctx, cp[0], cp[1], 1.6, 20, 8.2, RED, 1.7);
          var c1 = surfP(V, -14, 78, 13, 29, leanLon, 1);
          crack(ctx, c1[0], c1[1], 1.1, 16, 6.6, RED2, 1.5);
        } else { // rygg mellan vingarna: spricka längs ryggraden
          var s0 = surfP(V, 0, 116, 13, 29, leanLon, -1);
          crack(ctx, s0[0], s0[1], 1.57, 44, 9.1, RED, 2);
        }
        ctx.globalAlpha = 1;
      }
    });
    // övre armar med svärd + axelplattor
    [-1, 1].forEach(function (sd) {
      V.part(V.D(2, sd * 26), function () {
        var raise = spread * 1.15 - swordSwing * 0.55;
        var ang = 0.85 - raise;
        var sh = [leanLon, sd * 24, 106];
        var elb = [leanLon + spread * 8 + swordSwing * 6, sd * 36, 106 - Math.sin(ang) * 24];
        var hand = [leanLon + (atk ? curve * 20 : swordSwing * 5) + spread * 10,
                    sd * (42 + spread * 8), 106 - Math.sin(ang - 0.4) * 42];
        var col = V.D(2, sd * 26) < 0 ? SKIN : (st.hurt ? '#8a4a66' : '#5a2c46');
        limb3(ctx, V, sh, elb, hand, 9.5, 6, col);
        var tip = [hand[0] + curve * 16 - spread * 4, hand[1] + sd * 20,
                   hand[2] + 38 + spread * 16 - Math.max(0, curve) * 34];
        weaponAt(ctx, V.pt(hand[0], hand[1], hand[2]), V.pt(tip[0], tip[1], tip[2]), 46, function () {
          ctx.fillStyle = '#2a1420'; ctx.fillRect(-2.4, -3, 4.8, 15);   // grepp
          ctx.fillStyle = BONE2; ctx.fillRect(-9, -6, 18, 4);          // parerstång
          var bg = linGrad(ctx, 'svard', 0, -64, 0, 0, '#7a5aa8', '#3a2a58');
          ctx.fillStyle = bg;
          poly(ctx, [-4.6, -6, 4.6, -6, 3.2, -52, 0, -66, -3.2, -52]);
          ctx.strokeStyle = 'rgba(239,43,43,' + (0.65 + 0.35 * Math.sin(tm * 5 + ph)) + ')';
          ctx.lineWidth = 1.9;
          ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(0, -60); ctx.stroke();
          puff(ctx, 'rgba(239,43,43,0.85)', 0, -38, 15, 0.28);
        });
        ellP(ctx, V.pt(hand[0], hand[1], hand[2]), 6.5, 6.5, col);
        // axelplatta med långa piggar
        ellP(ctx, V.pt(leanLon, sd * 26, 110), V.hw(12, 14), 11, OBS2);
        triP(ctx, V.pt(leanLon - 8, sd * 28, 117), V.pt(leanLon - 2, sd * 44, 136),
             V.pt(leanLon + 8, sd * 28, 117), OBS);
        triP(ctx, V.pt(leanLon - 7, sd * 22, 120), V.pt(leanLon - 1, sd * 27, 140),
             V.pt(leanLon + 7, sd * 22, 120), OBS);
        var c1 = V.pt(leanLon, sd * 30, 114);
        crack(ctx, c1[0], c1[1], sd > 0 ? 1.3 : 1.8, 12, sd * 5, RED, 1.5);
      });
    });
    // huvud: hornkrona, glödande ögon, betar
    V.part(V.D(leanLon, 0) + 2, function () {
      var hh = 134 + (atk ? spread * 4 - Math.max(0, curve) * 3 : 0);
      var order = V.D(0, 8) < V.D(0, -8) ? [1, -1] : [-1, 1];
      var hornDraw = function (sd) {
        horn3(ctx, V, [leanLon - 3, sd * 8, hh + 8], [leanLon - 12, sd * 27, hh + 26],
              5.2, -0.65 * sd, BONE);
        horn3(ctx, V, [leanLon - 2, sd * 4, hh + 12], [leanLon - 8, sd * 14, hh + 28],
              3.4, -0.45 * sd, BONE2);
      };
      hornDraw(order[0]);
      ellP(ctx, V.pt(leanLon + 1, 0, hh), V.hw(11, 13), 13.5, st.hurt ? '#8a4a66' : '#5a2c46');
      ellP(ctx, V.pt(leanLon + 2, 0, hh + 6), V.hw(9, 11.5), 5.5, SKIN); // pannvalk
      hornDraw(order[1]);
      // eldkrona mellan hornen vid fear-pose (syns runt om)
      if (spread > 0.25) {
        var fp = V.pt(leanLon - 2, 0, hh + 15);
        puff(ctx, 'rgba(239,43,43,0.95)', fp[0], fp[1], 20 * spread, 0.65 * spread);
        ctx.fillStyle = 'rgba(255,122,60,' + (0.85 * spread) + ')';
        for (var fl = -2; fl <= 2; fl++) {
          var fh = (13 - Math.abs(fl) * 3) * spread * (0.85 + 0.3 * Math.sin(tm * 13 + fl * 2));
          var b0 = V.pt(leanLon - 3, fl * 5 - 2.6, hh + 11);
          var b1 = V.pt(leanLon - 3 + Math.sin(tm * 11 + fl) * 2, fl * 5, hh + 11 + fh);
          var b2 = V.pt(leanLon - 3, fl * 5 + 2.6, hh + 11);
          triP(ctx, b0, b1, b2, ctx.fillStyle);
        }
      }
      eye3(ctx, V, leanLon + 11, -5, hh + 2, 2.7, RED, tm, ph);
      eye3(ctx, V, leanLon + 11, 5, hh + 2, 2.7, RED, tm, ph + 2);
      if (V.sf > 0.3) { // mun: öppen vid fear-attack
        var mouth = 1.5 + spread * 5;
        var mp = surfP(V, 0, hh - 8, 11, 13, leanLon, 1);
        ellP(ctx, mp, 6.5 * Math.abs(V.sf), mouth, '#1c050c');
        puff(ctx, 'rgba(239,43,43,0.9)', mp[0], mp[1], 9 * spread + 3,
             (0.45 * spread + 0.1) * Math.abs(V.sf));
        [-1, 1].forEach(function (sd) {
          triP(ctx, V.pt(leanLon + 10, sd * 5, hh - 6),
               V.pt(leanLon + 11, sd * 5.6, hh - 14 - spread * 3),
               V.pt(leanLon + 10, sd * 2.6, hh - 6), BONE);
        });
        for (var t = 0; t < 3; t++) {
          var lat = -2 + t * 2.4;
          triP(ctx, V.pt(leanLon + 10.5, lat, hh - 6), V.pt(leanLon + 11, lat + 0.6, hh - 10),
               V.pt(leanLon + 10.5, lat + 1.4, hh - 6), BONE);
        }
      }
      var c1 = V.pt(leanLon, 0, hh + 11);
      crack(ctx, c1[0], c1[1], 1.2, 11, 7.4, RED, 1.4);
    });
    V.flush();
    ctx.restore();

    // kedjor som piskas framåt vid attack (världskoordinater)
    if (atk && a > 0.3 && a < 0.95) {
      var cf2 = clamp01((a - 0.3) / 0.28);
      for (var ch = -1; ch <= 1; ch += 2) {
        var cx0 = x + Math.cos(face) * 34 * sc, cy0 = y - 84 * sc + Math.sin(face) * 14 * sc;
        var cx1 = x + Math.cos(face) * (30 + 105 * cf2) * sc;
        var cy1 = y - 55 * sc + Math.sin(face) * 60 * cf2 * sc + ch * 26 * sc * cf2;
        drawChainWorld(ctx, cx0, cy0, cx1, cy1, 11, sc, tm, ch);
        ctx.strokeStyle = STEEL; ctx.lineWidth = 3 * sc; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx1, cy1, 7 * sc, face + ch * 0.6, face + ch * 0.6 + 4.2);
        ctx.stroke();
      }
    }
  }
  // kedja i lokal rymd (länkar = små ringar längs en hängkurva)
  function drawChain(ctx, x0, y0, x1, y1, links, tm, ph) {
    ctx.strokeStyle = STEEL2; ctx.lineWidth = 1.9;
    ctx.beginPath();                       // alla länkar i EN path
    for (var i = 0; i <= links; i++) {
      var f = i / links;
      var sag = Math.sin(f * 3.1416) * 6;
      var lx = x0 + (x1 - x0) * f + Math.sin(tm * 3 + i * 1.3 + ph) * 1.2;
      var ly = y0 + (y1 - y0) * f + sag;
      ctx.moveTo(lx + 2.7, ly);
      ctx.ellipse(lx, ly, 2.7, 3.6, f * 2.2 + ph, 0, 6.2832);
    }
    ctx.stroke();
  }
  function drawChainWorld(ctx, x0, y0, x1, y1, links, sc, tm, side) {
    ctx.strokeStyle = STEEL; ctx.lineWidth = 2.1 * sc;
    ctx.beginPath();                       // alla länkar i EN path
    for (var i = 0; i <= links; i++) {
      var f = i / links;
      var wave = Math.sin(f * 9 - tm * 22 + side) * 7 * sc * f;
      var lx = x0 + (x1 - x0) * f;
      var ly = y0 + (y1 - y0) * f + wave + Math.sin(f * 3.1416) * 10 * sc;
      ctx.moveTo(lx + 3.2 * sc, ly);
      ctx.ellipse(lx, ly, 3.2 * sc, 4.2 * sc, f * 3, 0, 6.2832);
    }
    ctx.stroke();
  }


  // ============================================================
  //  PORTAL — obsidianbåge, runor, lila virvel
  // ============================================================
  function drawDemonPortal(ctx, x, y, sc, tm, open01) {
    var open = clamp01(open01 == null ? 1 : open01);
    var w = 50 * sc, h = 134 * sc;                    // bågens halvbredd / höjd
    shadow(ctx, x, y + 4 * sc, 62 * sc, 14 * sc, 0.6);
    groundSmoke(ctx, x, y + 3 * sc, sc * 1.4, tm, 0.7, 52, 1.35);
    puff(ctx, 'rgba(124,58,237,0.9)', x, y - h * 0.45, 78 * sc * (0.4 + open * 0.6), 0.4 * open + 0.08);

    // virvel innanför bågen (klippt till portalöppningen)
    if (open > 0.02) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(x, y - h * 0.46, w * 0.70 * open, h * 0.46, 0, 0, 6.2832);
      ctx.clip();
      ctx.fillStyle = '#12042a';
      ctx.fillRect(x - w, y - h, w * 2, h);
      // spiralarmar som roterar inåt
      var cx = x, cy = y - h * 0.46;
      for (var arm = 0; arm < 3; arm++) {
        ctx.strokeStyle = arm === 0 ? 'rgba(216,180,254,0.85)' : 'rgba(168,85,247,0.6)';
        ctx.lineWidth = (7 - arm * 1.6) * sc;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (var s = 0; s <= 26; s++) {
          var f = s / 26;
          var ang = arm * 2.094 + tm * 2.6 + f * 5.2;
          var rr = (1 - f * 0.88) * w * 0.95 * open;
          var px = cx + Math.cos(ang) * rr;
          var py = cy + Math.sin(ang) * rr * 1.55;
          if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      puff(ctx, 'rgba(216,180,254,0.95)', cx, cy, 26 * sc * open, 0.75);
      ctx.fillStyle = '#f3e8ff'; ell(ctx, cx, cy, 5 * sc * open, 7 * sc * open);
      // stjärnor/själar i virveln
      ctx.fillStyle = 'rgba(233,213,255,0.9)';
      for (var i = 0; i < 14; i++) {
        var sa = i * 2.4 - tm * (1.4 + (i % 3) * 0.5);
        var sr2 = ((i * 37) % 40 + 8) * sc * open;
        ell(ctx, cx + Math.cos(sa) * sr2, cy + Math.sin(sa) * sr2 * 1.5, 1.6 * sc, 1.6 * sc);
      }
      ctx.restore();
    }

    // obsidianbåge: staplade stenblock längs en båge
    var blocks = 11;
    for (var b = 0; b < blocks; b++) {
      var bf = b / (blocks - 1);                      // 0 vänster fot .. 1 höger fot
      var ba = 3.1416 * (1 - bf);                     // PI .. 0
      var bx = x + Math.cos(ba) * (w + 7 * sc);
      var by = y - Math.sin(ba) * h;
      var tilt = ba - 1.5708;
      var bw = (20 - Math.abs(bf - 0.5) * 6) * sc;
      var bh = 29 * sc;
      ctx.save();
      ctx.translate(bx, by); ctx.rotate(tilt * 0.82);
      ctx.fillStyle = b % 2 ? OBS2 : '#2c1c44';
      poly(ctx, [-bw / 2, -bh / 2, bw / 2, -bh / 2 - 2 * sc, bw / 2 - 2 * sc, bh / 2, -bw / 2 + 2 * sc, bh / 2]);
      ctx.fillStyle = 'rgba(150,110,210,0.28)';
      ctx.fillRect(-bw / 2, -bh / 2, bw, 3 * sc);
      // glödande runa på varje block
      var runeGlow = 0.45 + 0.55 * open * (0.6 + 0.4 * Math.sin(tm * 3.4 - b * 0.9));
      ctx.strokeStyle = 'rgba(216,180,254,' + runeGlow + ')';
      ctx.lineWidth = 1.8 * sc; ctx.lineCap = 'round';
      var rs = 5.5 * sc;
      ctx.beginPath();
      ctx.moveTo(0, -rs); ctx.lineTo(0, rs);
      if (b % 3 === 0) { ctx.moveTo(0, -rs); ctx.lineTo(rs * 0.8, -rs * 0.2); ctx.moveTo(0, 0); ctx.lineTo(rs * 0.8, rs * 0.8); }
      else if (b % 3 === 1) { ctx.moveTo(-rs * 0.7, -rs * 0.6); ctx.lineTo(rs * 0.7, rs * 0.2); ctx.moveTo(rs * 0.7, -rs * 0.6); ctx.lineTo(-rs * 0.7, rs * 0.2); }
      else { ctx.moveTo(0, -rs); ctx.lineTo(rs * 0.8, 0); ctx.lineTo(0, rs); }
      ctx.stroke();
      crack(ctx, -bw * 0.3, -bh * 0.3, 1.2, 13 * sc, b * 2.9, 'rgba(168,85,247,0.65)', 1.3 * sc);
      ctx.restore();
    }
    // toppkristall + fotstenar
    ctx.fillStyle = '#3b2158';
    poly(ctx, [x - 9 * sc, y - h - 8 * sc, x, y - h - 30 * sc, x + 9 * sc, y - h - 8 * sc, x, y - h + 2 * sc]);
    puff(ctx, 'rgba(168,85,247,0.95)', x, y - h - 16 * sc, 20 * sc, 0.55 * open + 0.15);
    ctx.fillStyle = OBS2;
    poly(ctx, [x - w - 16 * sc, y + 2 * sc, x - w + 14 * sc, y + 2 * sc, x - w + 6 * sc, y - 14 * sc, x - w - 8 * sc, y - 12 * sc]);
    poly(ctx, [x + w - 14 * sc, y + 2 * sc, x + w + 16 * sc, y + 2 * sc, x + w + 8 * sc, y - 12 * sc, x + w - 6 * sc, y - 14 * sc]);

    // stigande partiklar
    for (var p = 0; p < 12; p++) {
      var pf = (tm * 0.16 + p * 0.083) % 1;
      var px2 = x + Math.sin(p * 12.9 + tm * 1.3) * w * 0.95;
      var py2 = y - pf * h * 1.15;
      puff(ctx, 'rgba(192,132,252,0.95)', px2, py2, (2.5 + pf * 4) * sc,
           0.8 * Math.sin(pf * 3.1416) * (0.3 + open * 0.7));
    }
  }

  // ============================================================
  //  KRISTALL — svart demonkristall, sprickor efter hp
  // ============================================================
  function drawDemonCrystal(ctx, x, y, sc, tm, hp01) {
    var hp = clamp01(hp01 == null ? 1 : hp01);
    var dmg = 1 - hp;
    var hover = Math.sin(tm * 1.9) * 2.6 * sc;
    shadow(ctx, x, y + 3 * sc, 30 * sc, 9 * sc, 0.55);
    groundSmoke(ctx, x, y + 2 * sc, sc, tm, 2.2, 30, 1.05);
    puff(ctx, 'rgba(124,58,237,0.9)', x, y - 34 * sc + hover, 52 * sc, 0.34 + 0.12 * Math.sin(tm * 2.6));

    ctx.save();
    ctx.translate(x, y + hover);
    ctx.scale(sc, sc);
    // sidokristaller (mindre skärvor vid basen)
    drawShard(ctx, -21, 0, -0.5, 30, tm, dmg, 4.1);
    drawShard(ctx, 20, 0, 0.55, 36, tm, dmg, 7.3);
    drawShard(ctx, -12, 1, -0.22, 20, tm, dmg, 2.6);
    drawShard(ctx, 13, 1, 0.25, 17, tm, dmg, 9.4);
    // huvudkristall
    drawShard(ctx, 0, 0, 0.04 * Math.sin(tm * 1.9), 74, tm, dmg, 1.7);
    ctx.restore();

    // svävande småskärvor i omloppsbana
    for (var i = 0; i < 5; i++) {
      var oa = tm * 0.9 + i * 1.2566;
      var ox = x + Math.cos(oa) * 34 * sc;
      var oy = y - 36 * sc + Math.sin(oa) * 13 * sc + Math.sin(tm * 2.4 + i * 2) * 3 * sc;
      ctx.fillStyle = '#3b2158';
      poly(ctx, [ox - 3.4 * sc, oy, ox, oy - 7 * sc, ox + 3.4 * sc, oy, ox, oy + 5 * sc]);
      puff(ctx, 'rgba(168,85,247,0.9)', ox, oy, 8 * sc, 0.4);
    }
    // gnistor vid låg hp
    if (dmg > 0.45) {
      for (var s = 0; s < 6; s++) {
        var sf = (tm * 0.7 + s * 0.17) % 1;
        puff(ctx, 'rgba(216,180,254,0.95)',
             x + Math.sin(s * 21.7) * 16 * sc, y - (18 + sf * 46) * sc,
             4.5 * sc, 0.75 * dmg * Math.sin(sf * 3.1416));
      }
    }
  }
  function drawShard(ctx, bx, by, tilt, len, tm, dmg, seed) {
    ctx.save();
    ctx.translate(bx, by); ctx.rotate(tilt);
    var w = len * 0.21;
    // fasetter: mörk vänster, ljus höger, lila kärna
    ctx.fillStyle = '#150b24';
    poly(ctx, [-w, 0, -w * 0.72, -len * 0.62, 0, -len, 0, 0]);
    ctx.fillStyle = '#2e1c4c';
    poly(ctx, [0, 0, 0, -len, w * 0.78, -len * 0.58, w, 0]);
    ctx.fillStyle = 'rgba(168,85,247,' + (0.34 + 0.2 * Math.sin(tm * 2.6 + seed)) + ')';
    poly(ctx, [-w * 0.34, -len * 0.08, 0, -len * 0.86, w * 0.36, -len * 0.08, 0, -len * 0.3]);
    // kantljus
    ctx.strokeStyle = 'rgba(216,180,254,0.75)'; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -len); ctx.lineTo(w * 0.78, -len * 0.58); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,80,190,0.5)';
    ctx.beginPath(); ctx.moveTo(0, -len); ctx.lineTo(-w * 0.72, -len * 0.62); ctx.stroke();
    // sprickor efter skada
    if (dmg > 0.08) {
      var n = Math.round(dmg * 5);
      for (var i = 0; i < n; i++) {
        crack(ctx, Math.sin(seed * 9 + i * 4.7) * w * 0.4, -len * (0.18 + i * 0.15),
              0.6 + Math.sin(seed + i * 3.1) * 1.1, len * 0.17, seed + i * 6.3,
              'rgba(233,213,255,' + (0.4 + dmg * 0.45) + ')', 1.4);
      }
    }
    ctx.restore();
  }

  // ============================================================
  //  MOUNT — demonhund ombyggd (Robin 2026-12-13): kraftig demonvarg,
  //  svart/mörklila, lysande lila ögon, guld-/mörk rustning, taggar,
  //  demoniska runor, lila markrök under tassarna, sadel + ridposition.
  //  Samma djupprojektion som drawMount3 (framåt/sida/höjd, delar
  //  sorteras efter djup) så alla riktningar och mellanvinklar håller
  //  samma proportioner utan hopp. face = tw (0 mot kameran, ±π/2
  //  profil, ±π bort). st.pass 'back'|'front' delar upp ritningen runt
  //  ryttaren (nära ben/rustning framför ryttarens ben). Returnerar
  //  {rx, ry}: sadelposition relativt (x,y).
  // ============================================================
  function drawDemonMount(ctx, x, y, sc, face, tm, st) {
    st = st || {};
    var run = st.mode === 'run', move = st.mode === 'move' || run;
    var ph = st.phase || 0;
    var gait = move ? ph : tm * 2.2;
    // Galopp (Robin 06:06, starkare kansla): EN stor vag per cykel i stallet
    // for tva sma studsar — kroppen sjunker i stodfasen (min vid frambenens
    // landning ~gait 2,9) och lyfter i svavfasen (max ~gait 6,1, alla tassar
    // i luften). Medelnivan ar samma som forut sa sadeln sitter kvar.
    var bob = run ? 1.6 + Math.sin(gait - 4.5) * 3.2
            : move ? Math.abs(Math.sin(gait)) * 1.6
            : Math.sin(tm * 2.2) * 0.9;               // andning i idle
    var arch = run ? (0.5 - 0.5 * Math.cos(gait - 2.7)) * 3.4 : 0; // ryggen bojs i samlingen
    var pitch = run ? Math.sin(gait + 0.9) * 2.6 : 0;  // nosen upp efter bakbenslandning, ned efter frambenens
    var headShift = run ? Math.cos(gait - 2.7) * 2.6 : 0; // huvudet skjuts fram i strackningen
    var breathe = move ? 0 : Math.sin(tm * 2.2) * 0.8;
    var S = 1.32 * sc;
    var sT = Math.sin(face), cT = Math.cos(face);
    // framåt / sida / höjd över marken -> skärm + djup (större = närmare kameran)
    function P(fw, sd, h) {
      if (run) {
        if (fw > 13) fw += headShift * Math.min(1, (fw - 13) / 13);
        else if (fw < -20) fw -= headShift * 0.5 * Math.min(1, (-fw - 20) / 20);
        h += pitch * (fw / 24) * Math.max(0, Math.min(1, (h - 8) / 12)); // tassar i marken paverkas inte
      }
      var D = fw * cT + sd * sT;
      return [x + (fw * sT - sd * cT) * S, y + (-h + D * 0.45) * S, D];
    }
    var GOLD = '#c9a24a', GOLD2 = '#8a6a2a', DARKM = '#241a33';
    // 16 vinklar (Robin 2026-12-13): modellen projiceras kontinuerligt, men
    // detaljer slog om hart vid troskelvinklar (ogon/adelsten forsvann tvart,
    // benfarg flippade). Alla overgangar ar nu mjuka fades efter djup, sa
    // mellanvinklarna (22,5-graderssteg) roterar utan hopp.
    function fade(z, lo, hi) { var t = (z - lo) / (hi - lo); return t < 0 ? 0 : t > 1 ? 1 : t; }
    function mixc(a, b, t) {
      var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
      var r = Math.round(((pa >> 16) & 255) + (((pb >> 16) & 255) - ((pa >> 16) & 255)) * t);
      var g2 = Math.round(((pa >> 8) & 255) + (((pb >> 8) & 255) - ((pa >> 8) & 255)) * t);
      var b2 = Math.round((pa & 255) + ((pb & 255) - (pa & 255)) * t);
      return 'rgb(' + r + ',' + g2 + ',' + b2 + ')';
    }
    var parts = [];
    function add(z, fn) { parts.push({ z: z, fn: fn }); }
    function cap(a, b, w, col, ol) {
      ctx.lineCap = 'round';
      ctx.strokeStyle = ol || '#0d0817'; ctx.lineWidth = (w + 2.6) * S;
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = w * S; ctx.stroke();
    }
    function ball(p, r, col) {
      ctx.beginPath(); ctx.arc(p[0], p[1], r * S, 0, 6.2832);
      ctx.fillStyle = col; ctx.fill();
      ctx.strokeStyle = '#0d0817'; ctx.lineWidth = 1.6 * S; ctx.stroke();
    }
    function quad(pts, col, lw) {
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath(); ctx.fillStyle = col; ctx.fill();
      ctx.strokeStyle = '#0d0817'; ctx.lineWidth = (lw || 1.6) * S; ctx.stroke();
    }
    function rune(p, s, seed) { // glödande demonisk runa
      ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(S * s, S * s);
      ctx.strokeStyle = PUR2; ctx.lineWidth = 0.85; ctx.globalAlpha = 0.85; ctx.lineCap = 'round';
      ctx.shadowColor = PUR; ctx.shadowBlur = 5;
      ctx.beginPath();
      ctx.moveTo(0, -3.4); ctx.lineTo(0, 3.4);
      ctx.moveTo(0, -2.2); ctx.lineTo(2.4, -0.6 + Math.sin(seed) * 0.8);
      ctx.moveTo(0, 0.4); ctx.lineTo(-2.2, 2.2);
      if (seed % 2) { ctx.moveTo(0, -3.4); ctx.lineTo(-2.4, -1.4); }
      ctx.stroke(); ctx.restore();
    }

    if (st.pass !== 'front') {
      var air = run ? Math.max(0, Math.sin(gait - 4.5)) : 0; // svavfas: skuggan krymper och bleknar
      shadow(ctx, x, y + 3 * S, 40 * S * (1 - air * 0.2), 12 * S * (1 - air * 0.15), 0.5 - air * 0.18);
      // lila markrök under tassarna + spår bakåt vid spring
      groundSmoke(ctx, x, y + 2 * S, S * 1.05, tm, 3.7, 34, run ? 1.3 : 0.95);
      if (run) for (var i = 0; i < 7; i++) {
        var f = i / 7, bp = P(-26 - f * 40, Math.sin(tm * 9 + i * 2.4) * 4.5, 1);
        puff(ctx, 'rgba(124,58,237,0.85)', bp[0], bp[1], (12 + f * 17) * S, 0.36 * (1 - f));
      }
    }

    var bh = 19 + bob;                       // kroppshöjd (rygg ~bh+6, sadel ~bh+7)
    var bhS = bh + arch * 0.75;              // sadelhojd: foljer ryggbojningen
    // ---- svans: segmenterad, piskar, bentagg i spetsen ----
    var sway = Math.sin(tm * (run ? 7 : 2.6)) * (run ? 1.8 : 4);
    var tailLift = run ? Math.max(0, Math.sin(gait - 4.5)) * 3.2 : 0;
    var tailPts = [P(-21, 0, bh + 3), P(-29, sway * 0.4, bh + 6 + tailLift * 0.5),
                   P(-36, sway, bh + 3 + tailLift), P(-41, sway * 1.4, bh - 3 + tailLift)];
    add(tailPts[0][2] - 2, function () {
      for (var i = 0; i < 3; i++)
        cap(tailPts[i], tailPts[i + 1], 5.2 - i * 1.2, i ? OBS2 : OBS);
      var tip = tailPts[3], up = P(-44, sway * 1.4, bh + 3);
      quad([tip, up, P(-38, sway * 1.4, bh - 1)], BONE2, 1.2);
    });

    // ---- ben: fyra tydliga tassar, tassar i marken ----
    // Fasriktning (Robin 05:54, vargens löpcykel): tassen landar framåt
    // (stride max) och rör sig sedan BAKÅT relativt kroppen medan den har
    // markkontakt; den lyfts först när den ska svänga framåt igen.
    // stride=cos(theta) ger bakåtrörelse när sin(theta)>0, så lyftet måste
    // ligga på sin(theta)<0 — förut var det tvärtom och hunden såg ut att
    // springa baklänges (markkontakt framåt, lyft bakåt).
    // Gång = diagonal trav; spring = galopp (bakben, bakben, framben,
    // framben med svävfas), som referensbilden.
    var legDefs = run
      ? [[15, -6, -2.55], [15, 6, -3.05], [-15, -6, 0], [-15, 6, -0.45]]
      : [[15, -6, 0], [15, 6, Math.PI], [-15, -6, Math.PI], [-15, 6, 0]];
    legDefs.forEach(function (ld) {
      var fw = ld[0], sd = ld[1], off = ld[2];
      var stride = 0, lift = 0;
      if (move) {
        stride = Math.cos(gait + off) * (run ? 13.5 : 7);
        lift = Math.pow(Math.max(0, -Math.sin(gait + off)), 0.8) * (run ? 8.6 : 3.6);
      } else {
        stride = Math.sin(tm * 1.4 + fw + sd) * 0.5;   // viktförskjutning i idle
      }
      var hip = P(fw, sd, bh - 2);
      var knee = P(fw + stride * 0.5 + (fw > 0 ? -2.5 : 3), sd * 1.12, 9.5 + lift * 0.7);
      var paw = P(fw + stride, sd * 1.18, 1.6 + lift);
      var nearT = fade(paw[2], -7, 7);
      add(paw[2] - 0.5, function () {
        var col = mixc(OBS, OBS2, nearT), col2 = mixc('#120b1e', SKIN, nearT);
        cap(hip, knee, 7, col);                        // lår/överarm muskulös
        ball(knee, 3.1, col);
        cap(knee, paw, 4.6, col2);                     // skenben
        // tass med tre klor (guld/bone), platt mot marken
        var toe = P(fw + stride + 4.6, sd * 1.18, 0.8 + lift);
        cap(paw, toe, 3.9, col2);
        for (var c = -1; c <= 1; c++) {
          var c0 = P(fw + stride + 4.2, sd * 1.18 + c * 1.7, 0.9 + lift);
          var c1 = P(fw + stride + 6.9, sd * 1.18 + c * 2.3, 0.3 + lift);
          cap(c0, c1, 1.15, c === 0 ? GOLD : BONE2, '#0d0817');
        }
        // guldarmband över tassen på frambenen
        if (fw > 0) {
          var b0 = P(fw + stride * 0.8, sd * 1.16, 4.6 + lift * 0.8);
          ball(b0, 2.2, GOLD);
        }
        // rökpuff vid tassnedslag
        if (move && lift < 0.7)
          puff(ctx, 'rgba(139,92,246,0.8)', paw[0], paw[1] + 2 * S, 9 * S, 0.3);
      });
    });

    // ---- kropp: kraftig demonvarg, bringa + bakdel, pälsrygg ----
    var stretch = run ? 1 + Math.cos(gait - 2.7) * 0.13 : 1; // kroppen stracks (framben fram) / samlas (bakben under)
    add(0, function () {
      var spine = [[-20, bh + 2 + arch * 0.3], [-12, bh + 5 + arch * 0.8], [0, bh + 6 + arch],
                   [12, bh + 6 + arch * 0.8], [19, bh + 4 + arch * 0.3]]
        .map(function (q) { return [q[0] * stretch, q[1]]; });
      for (var i = 0; i < spine.length - 1; i++)
        cap(P(spine[i][0], 0, spine[i][1]), P(spine[i + 1][0], 0, spine[i + 1][1]),
            15.5 - Math.abs(i - 1.5) * 1.6, OBS2);
      ball(P(16 * stretch, 0, bh), 8.6 + breathe * 0.4, OBS2);   // bringa (andas i idle)
      ball(P(-16 * stretch, 0, bh), 8.8, OBS2);                  // bakdel
      ball(P(0, 0, bh - 4), 8.2, OBS);                 // buk skugga
      // ljus pälsrand längs ryggen + flankglöd
      cap(P(-18, 0, bh + 7 + arch * 0.6), P(17, 0, bh + 8 + arch * 0.6), 3.4, OBS4, OBS4);
      puff(ctx, 'rgba(168,85,247,0.85)', P(10, 5, bh)[0], P(10, 5, bh)[1], 15 * S, 0.16);
      // glödande lila sprickor på flankerna
      var cr = P(13, 6.5, bh + 1);
      crack(ctx, cr[0], cr[1], 0.9 + sT, 11 * S, 3.8, 'rgba(168,85,247,0.55)', 1.2 * S);
      cr = P(-15, 6.5, bh + 2);
      crack(ctx, cr[0], cr[1], 2.2 + sT, 10 * S, 6.4, 'rgba(216,180,254,0.5)', 1.1 * S);
      cr = P(13, -6.5, bh + 1);
      crack(ctx, cr[0], cr[1], 0.9 - sT, 11 * S, 8.1, 'rgba(168,85,247,0.55)', 1.2 * S);
    });

    // ---- ryggtaggar (plats för sadeln i mitten) ----
    add(1, function () {
      for (var i = 0; i < 7; i++) {
        var fw = -21 + i * 6.4;
        if (fw > -9 && fw < 9) continue;
        var base = P(fw, 0, bh + 8 + arch * 0.5), tip = P(fw - 2.2, 0, bh + 15.5 - Math.abs(i - 3) + arch * 0.5);
        quad([P(fw - 3, 0, bh + 7 + arch * 0.5), tip, P(fw + 3, 0, bh + 7 + arch * 0.5)], DARKM, 1.3);
        ctx.strokeStyle='rgba(216,180,254,0.75)';ctx.lineWidth=1.1*S;ctx.beginPath();ctx.moveTo(base[0],base[1]);ctx.lineTo(tip[0],tip[1]);ctx.stroke();
      }
    });

    // ---- rustning: axel-/höftplattor guld+mörk, runor, sadel ----
    [-1, 1].forEach(function (sd) {
      var z = P(0, sd * 7, bh)[2];
      var sideA = 0.35 + 0.65 * fade(z, -7, 7); // bortsidans rustning tonas, poppar inte
      add(z, function () {
        ctx.save(); ctx.globalAlpha *= sideA;
        // axelplatta + höftplatta
        [[15, bh + 4], [-15, bh + 4]].forEach(function (pl) {
          var c = P(pl[0], sd * 6.8, pl[1]);
          quad([P(pl[0] - 6, sd * 6.8, pl[1] + 3), P(pl[0] + 6, sd * 6.8, pl[1] + 3),
                P(pl[0] + 4.5, sd * 7.4, pl[1] - 5), P(pl[0] - 4.5, sd * 7.4, pl[1] - 5)], DARKM, 1.5);
          cap(P(pl[0] - 5, sd * 7, pl[1] + 3), P(pl[0] + 5, sd * 7, pl[1] + 3), 1.1, GOLD, GOLD2);
          ball(c, 1.9, GOLD);
          rune(P(pl[0], sd * 7.6, pl[1] - 1), 0.55, pl[0] + sd);
        });
        // sadelväv / filt med guldfrans + runor på sidan
        quad([P(-10, sd * 6.4, bhS + 6), P(10, sd * 6.4, bhS + 6),
              P(9, sd * 7.6, bh - 3), P(-9, sd * 7.6, bh - 3)], '#3b1454', 1.5);
        cap(P(-8, sd * 7.7, bh - 3), P(8, sd * 7.7, bh - 3), 1.1, GOLD, GOLD2);
        rune(P(-4.5, sd * 7.9, bh + 1.5), 0.62, 3 + sd);
        rune(P(4.5, sd * 7.9, bh + 1.5), 0.62, 7 + sd);
        // stigbygelrem + bygel
        cap(P(0, sd * 7.4, bhS + 4), P(0, sd * 8.2, bh - 8), 1.6, '#3a2418', '#1c1008');
        var st = P(0, sd * 8.4, bh - 10);
        ctx.beginPath(); ctx.ellipse(st[0], st[1], 2.5 * S, 1.8 * S, 0, 0, 6.2832);
        ctx.strokeStyle = GOLD; ctx.lineWidth = 1.6 * S; ctx.stroke();
        ctx.restore();
      });
    });
    add(2, function () { // sadel: sits, fram-/bakvalk, guldknapp (foljer ryggbojningen)
      quad([P(-9, -5.5, bhS + 7), P(9, -5.5, bhS + 7), P(9, 5.5, bhS + 7), P(-9, 5.5, bhS + 7)],
           '#4a2a18', 1.6);
      quad([P(-7, -4.2, bhS + 8.2), P(7, -4.2, bhS + 8.2), P(7, 4.2, bhS + 8.2), P(-7, 4.2, bhS + 8.2)],
           '#5f3820', 1.2);
      ball(P(9.5, 0, bhS + 9), 2.6, GOLD);              // sadelknapp
      cap(P(-9.5, -4, bhS + 8), P(-9.5, 4, bhS + 8), 3.4, '#3a2012'); // bakvalk
      cap(P(9.5, -4, bhS + 8), P(9.5, 4, bhS + 8), 3, '#3a2012');    // framvalk
      rune(P(0, 0, bhS + 9.2), 0.5, 5);
    });

    // ---- hals + huvud: demonvarg, lila ögon, horn, tänder, betsel ----
    var headBob = run ? -Math.cos(gait - 2.7) * 3.0   // huvudet ned/fram i strackningen, upp i samlingen
                : move ? Math.sin(gait + 1.2)
                : Math.sin(tm * 2.2) * 0.7;
    var hh = bh + 9 + headBob;
    add(P(24, 0, hh)[2], function () {
      cap(P(15, 0, bh + 3), P(24, 0, hh - 2), 10.5, OBS2);       // hals
      // manke-taggar längs nacken
      for (var i = 0; i < 3; i++) {
        var fw = 15 + i * 4;
        quad([P(fw - 2.4, 0, bh + 8 + i * 1.6), P(fw - 4.5, 0, bh + 15 + i),
              P(fw + 2.4, 0, bh + 8 + i * 1.6)], DARKM, 1.2);
      }
      ball(P(26, 0, hh), 7.9, OBS2);                             // skalle
      ball(P(24, 0, hh + 3.4), 5.6, OBS3);                       // hjässa ljus
      // nos + käke (flämtar vid spring, tunga syns)
      var jaw = run ? 1.6 + Math.sin(tm * 13.5) * 0.7 : 0.4;
      cap(P(28, 0, hh - 1), P(37, 0, hh - 3), 6.4, OBS2);
      cap(P(28, 0, hh - 5), P(36, 0, hh - 5.6 - jaw), 4.2, SKIN);
      if (run) cap(P(33, 0, hh - 5.4 - jaw), P(38.5, 0, hh - 7.4 - jaw), 2.6, '#8a3a5e', '#5e2440');
      ball(P(37.6, 0, hh - 2.4), 2, '#0a0612');                  // nos
      // tänder uppe + nere, stora hörntänder
      [-1, 1].forEach(function (sd) {
        for (var t = 0; t < 3; t++) {
          var a = P(31 + t * 2.6, sd * 2.2, hh - 4.6);
          quad([a, P(32 + t * 2.6, sd * 2.2, hh - 7.6), P(33 + t * 2.6, sd * 2.2, hh - 4.6)], BONE, 0.8);
        }
        var fang = P(35.4, sd * 2.4, hh - 4.4);
        quad([fang, P(36.4, sd * 2.4, hh - 9.2), P(37.2, sd * 2.4, hh - 4.4)], BONE, 0.9);
      });
      // öron + bakåtsvepta horn (guldspets)
      [-1, 1].forEach(function (sd) {
        quad([P(21, sd * 4.6, hh + 5), P(18.5, sd * 6.4, hh + 12), P(24.5, sd * 4.2, hh + 5.4)], OBS, 1.3);
        cap(P(23, sd * 3.6, hh + 6), P(15.5, sd * 5.4, hh + 10.6), 2.1, BONE2);
        cap(P(17.8, sd * 5, hh + 9.8), P(15, sd * 5.5, hh + 10.9), 1.15, GOLD, GOLD2);
        // kindtagg
        quad([P(24, sd * 6.4, hh - 2), P(19, sd * 8.6, hh - 4), P(24.5, sd * 6, hh - 5.4)], DARKM, 1.1);
      });
      // pannplatta guld/mörk + runa
      quad([P(22, -3.6, hh + 6.4), P(29, -3.2, hh + 5.4), P(29, 3.2, hh + 5.4), P(22, 3.6, hh + 6.4)],
           DARKM, 1.3);
      cap(P(29, -3.2, hh + 5.4), P(29, 3.2, hh + 5.4), 1.6, GOLD, GOLD2);
      rune(P(25.5, 0, hh + 6.6), 0.5, 9);
      // lysande lila ögon (synlighet efter djup) + arga bryn
      [-1, 1].forEach(function (sd) {
        var e = P(29.5, sd * 3.8, hh + 1.6);
        var ea = fade(e[2], -7.5, -1.5); // ogat tonas runt huvudet, forsvinner inte tvart
        if (ea <= 0.01) return;
        ctx.save(); ctx.globalAlpha *= ea;
        puff(ctx, 'rgba(168,85,247,0.95)', e[0], e[1], 7.5 * S, (0.65 + 0.2 * Math.sin(tm * 5 + sd)) * ea);
        ball(e, 1.65, PUR2);
        ball(e, 0.8, '#2a0a4a');
        cap(P(27.4, sd * 4.4, hh + 4.2), P(31.4, sd * 3.4, hh + 3.2), 1.7, OBS, OBS);
        ctx.restore();
      });
      // betsel: remmar + lila ädelsten vid kinden
      cap(P(34, -3, hh + 1), P(34, 3, hh + 1), 1.7, '#3a2418', '#1c1008');
      [-1, 1].forEach(function (sd) {
        cap(P(24, sd * 5.6, hh + 4), P(34, sd * 3, hh + 1), 1.5, '#3a2418', '#1c1008');
        var gem = P(28, sd * 5.8, hh + 1);
        var ga = fade(gem[2], -6.5, -0.5);
        if (ga > 0.01) { ctx.save(); ctx.globalAlpha *= ga;
          puff(ctx, 'rgba(168,85,247,0.9)', gem[0], gem[1], 6 * S, 0.55 * ga); ball(gem, 1.7, PUR);
          ctx.restore(); }
      });
      crack(ctx, P(22, 4.5, hh + 4)[0], P(22, 4.5, hh + 4)[1], 0.9, 9 * S, 5.5, PUR, 1.3 * S);
    });

    parts.sort(function (a, b) { return a.z - b.z; });
    for (var i = 0; i < parts.length; i++) {
      if (st.pass === 'back' && parts[i].z >= 4) continue;
      if (st.pass === 'front' && parts[i].z < 4) continue;
      parts[i].fn();
    }
    var seat = P(-1, 0, bhS + 8);
    return { rx: seat[0] - x, ry: seat[1] - y };
  }
  // ============================================================
  //  API
  // ============================================================
  function drawDemon(ctx, kind, x, y, sc, face, tm, state) {
    var st = state || {};
    switch (kind) {
      case 'hund':      drawHund(ctx, x, y, sc, face, tm, st); break;
      case 'bodel':     drawBodel(ctx, x, y, sc, face, tm, st); break;
      case 'sjal':      drawSjal(ctx, x, y, sc, face, tm, st); break;
      case 'spindel':   drawSpindel(ctx, x, y, sc, face, tm, st); break;
      case 'vaktare':   drawVaktare(ctx, x, y, sc, face, tm, st); break;
      case 'malzareth': drawMalzareth(ctx, x, y, sc, face, tm, st); break;
      default:          drawHund(ctx, x, y, sc, face, tm, st); break;
    }
  }

  root.drawDemon = drawDemon;
  root.drawDemonPortal = drawDemonPortal;
  root.drawDemonCrystal = drawDemonCrystal;
  root.drawDemonMount = drawDemonMount;
  // Ryttarens gungning i galopp (px pa skarmen, negativt = upp): samma vag
  // som sadelns (bob + ryggbojning, medelnivan bortraknad) sa ryttaren
  // foljer sadeln utan att svava fran den.
  root.demonMountRock = function (ph) {
    var a = (0.5 - 0.5 * Math.cos(ph - 2.7)) * 3.4;
    return -(Math.sin(ph - 4.5) * 3.2 + (a - 1.7) * 0.75) * 1.32;
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      drawDemon: drawDemon,
      drawDemonPortal: drawDemonPortal,
      drawDemonCrystal: drawDemonCrystal,
      drawDemonMount: drawDemonMount
    };
  }
})(typeof window !== 'undefined' ? window : globalThis);
/* Mörkervalv · demoner.js — Demoninvasion (Robin 2026-12-13, övertaget från ChatGPT)
   Sex demonmodeller (grafikdelen överst i filen), Mal'Zareth, portalstängning,
   killcredit-progression, demonockupation + befrielse, titel + demonhund-mount.
   Synk via Firestore event/inv2 (acquire-lås som event/inv) + befintlig kill-räknare.
   Open world-invasionen v514/v525 (zon, portalplats, röda cirklar) är grunden. */
(function(){
'use strict';
/* Balans 2026-12-13 (Robin speltest: väldigt svår): demon = stark vildmarksmob,
   boss görbar ensam på nivå 60 med ansträngning. Multiplikatorer på basmoben. */
const DK={hund:{n:'Avgrundshund',hp:.35,dmg:.45,sp:150,r:17,sc:1},
 bodel:{n:'Valvets bödel',hp:.75,dmg:.65,sp:66,r:21,sc:1.15},
 sjal:{n:'Själsslukare',hp:.5,dmg:.5,sp:88,r:17,sc:1.05},
 spindel:{n:'Avgrundsspindel',hp:.55,dmg:.55,sp:105,r:20,sc:1.1},
 vaktare:{n:'Portalväktare',hp:1.1,dmg:.6,sp:48,r:26,sc:1.35},
 malzareth:{n:"Mal'Zareth",hp:1,dmg:1,sp:74,r:34,sc:2.1}};
const DKINDS=['hund','hund','spindel','bodel','sjal','hund','spindel','vaktare','bodel','sjal'];
DEBN.bleed='Blöder';DEBC.bleed='#c2183a';DEBN.fear='Rädd';
const I2={doc:null,unsub:null,credit:0,creditK:-1,lastN:0,chanT:0,chanOn:0,implode:0,implodeK:-1,
 dmgPend:0,crPend:[0,0,0],flushT:0,spawnT:0,lastX:0,lastY:0,moveT:0,awardSeen:{},occSpawnT:0,crSpawned:0,bossSeen:0,bossDownAt:0,bossDownK:'',vaknatK:'',cinK:'',bossGoneAt:0,docWait:0,downRetryT:0};
const inv2Ref=()=>db?db.doc('event/inv2'):null;
const occ=()=>I2.doc&&I2.doc.occ&&I2.doc.occ.until>Date.now()?I2.doc.occ:null;
const occHere=()=>{const o=occ();return o&&Z&&Z.z===o.z?o:null};
window.__occHere=occHere; /* 7-v6 stadraden maste veta att ockupationen ager m.ev-mobsen har */
const invActive=()=>invOn()||!!occHere();
const bossKey=()=>{const o=occ();return o?'occ'+o.k:'inv'+evKey()};
const bossDoc=()=>{const d=I2.doc;if(!d)return null;const o=occ();return o||(d.k===evKey()?d:null)};
function centerFor(k){ /* samma deterministiska plats som invCenter (v525) för godtyckligt tillfälle */
 if(!Z)return null;const n=Z.N*T;
 for(let i=0;i<180;i++){const x=n*(.22+.56*(hash('ix'+k+':'+i)%1000)/1000),y=n*(.22+.56*(hash('iy'+k+':'+i)%1000)/1000);
  if(invGroundOk(x,y)&&!safeAt(x,y))return{x,y,r:640}}
 const g=invGround(n/2,n/2);return{x:g.x,y:g.y,r:640}}
/* kristallernas lage: 380 px fran portalen, flyttad till narmaste gangbara
   mark om punkten ligger i berg/vagg/vatten (Robin 2026-12-13). Samma lage
   for spawn och kartmarkorer, deterministiskt for alla klienter. */
const crPosCache={};
function crystalPos(c,i){const key=Z.z+':'+Math.round(c.x)+':'+Math.round(c.y)+':'+i;
 if(crPosCache[key])return crPosCache[key];
 const a=i*2.1+.6;return crPosCache[key]=invGround(c.x+Math.cos(a)*380,c.y+Math.sin(a)*380)}
const curCenter=()=>{const o=occHere();if(o)return centerFor(o.k);if(invOn())return invCenter()||centerFor(evKey());return null};
/* RTC i cirkeln (Robin 2026-12-15): invasions-/ockupationscirkeln for 11-start */
window.__invCircle=()=>{try{if(!Z||!invActive()||portalClosed())return null;const c=curCenter();return c?{x:c.x,y:c.y,r:c.r||640,z:Z.z}:null}catch(e){return null}};
const bossDead=()=>{const d=I2.doc;if(!d)return false;const o=occ();if(o)return o.boss===2;return d.k===evKey()&&d.boss===2};
const portalClosed=()=>{const d=I2.doc;if(!d)return false;const o=occ();if(o)return !!o.closed;return d.k===evKey()&&!!d.closed};
const canClose=()=>{if(!bossDead()||portalClosed())return false;const o=occHere();
 if(o)return Array.isArray(o.cr)&&o.cr.every(v=>v<=0);return invOn()};
function heroInv(){if(!hero.inv||typeof hero.inv!=='object')hero.inv={p:Math.min(2500,(hero.cnt.invprog|0)*4),done:-1,occDone:0};return hero.inv}
/* ---------- synk: event/inv2 ---------- */
function inv2Sub(){if(I2.unsub||!db)return;try{I2.unsub=inv2Ref().onSnapshot(s=>{const d=s.exists?s.data():null;
 const prev=I2.doc;I2.doc=d;inv2OnDoc(prev,d)},()=>{I2.unsub=null})}catch(e){}}
let inv2Chain=Promise.resolve();
function inv2Write(fn){const ref=inv2Ref();if(!ref||!uid)return Promise.resolve(false);
 const run=()=>ref.acquire({holder:uid,ttlMs:4000}).then(a=>{if(!a.acquired)return false;
  return ref.get().then(s=>{const d=s.exists?s.data():null;const nd=fn(d?JSON.parse(JSON.stringify(d)):null);
   if(!nd)return false;nd.t=Date.now();return ref.set(nd).then(()=>true)})}).catch(()=>false);
 inv2Chain=inv2Chain.then(run,run);return inv2Chain}
function inv2OnDoc(prev,d){if(!d||!hero)return;
 /* portal stängd (invasion eller befrielse) -> implosion + belöning en gång per spelare */
 const closedNow=(d.k===evKey()&&d.closed)||(d.occ&&d.occ.closed);
 const wasClosed=prev&&((prev.k===d.k&&prev.closed)||(prev.occ&&d.occ&&prev.occ.k===d.occ.k&&prev.occ.closed));
 if(closedNow&&!wasClosed){const c=curCenter();if(c){I2.implode=1.2;fxAdd({k:'boom',x:c.x,y:c.y-40,r:190,t:.7,m:.7,c:'frost'});
   emit(c.x,c.y-40,60,{col:'#b45cff',sp:320,life:.9,size:6,smoke:1,add:true});addShake(7,c.x,c.y);snd('boss')}
  inv2Award(d)}
 /* boss död synkad -> lokal boss dör också */
 if(bossDead()){I2.bossDownAt=Date.now();I2.bossDownK=bossKey();const b=mobs.find(m=>m.evb&&!m.dead);if(b&&!b._syncDead){b._syncDead=1;b.hp=Math.min(b.hp,1);
   if(b.myDmg>0||true){b.dead=1;gibs(b);pop(b.x,b.y-110,"Mal'Zareth har fallit!",'#ffcf3a')}}
  if(canClose()&&!I2._closeMsg){I2._closeMsg=1;msg('Portalen är fortfarande öppen — tryck på den för att stänga den!')}}
 /* ockupation annonseras */
 if(d.occ&&(!prev||!prev.occ||prev.occ.k!==d.occ.k)&&d.occ.until>Date.now()){
  try{addChat('a','System','🔮 '+ZN[d.occ.z]+' är demonockuperad! Förstör 3 kristaller, fäll Mal\'Zareth och stäng portalen.')}catch(e){}
  msg('Demonockupation i '+ZN[d.occ.z]+'!')}}
function inv2Award(d){if(!hero)return;const hi=heroInv();const o=d.occ&&d.occ.closed?d.occ:null;
 const key=o?'occ'+o.k:'inv'+d.k;if(I2.awardSeen[key])return;I2.awardSeen[key]=1;
 const inZone=o?Z&&Z.z===o.z:Z&&Z.z===d.z;
 const credit=I2.creditK===(o?o.k:d.k)?I2.credit:0;
 if(o&&hi.occDone===o.k)return; /* befrielsebelöning en gång, även efter omladdning */
 if(hi.done===(o?o.k:d.k)&&!o)return;
 if(o)hi.occDone=o.k;else hi.done=d.k;
 const active=Date.now()-(I2.lastActive||0)<20000;
 if(credit<=0&&!(inZone&&active))return; /* bara aktiva deltagare belönas, AFK får inget */
 const mult=o?2:1,lv=hero.lvl;
 if(credit>0){const add=Math.min(25,credit)*4*mult;hi.p=Math.min(2500,(hi.p|0)+add);
  hero.cnt.invprog=Math.floor(hi.p/4);
  pop(P.x,P.y-120,'Invasionsprogression +'+(add/100).toFixed(2).replace('.',',')+' ('+(hi.p/100).toFixed(2).replace('.',',')+'/25)','#c77dff')}
 hero.gold+=lv*60*mult;gainMat('orb',2*mult);bagAdd(mkItem(lv,.4,hero.cls));cntAdd('inv');
 if(o){cntAdd('befriare');msg('Zonen är befriad! Dubbla belöningar: +'+lv*120+' guld och 4 orber')}
 else msg('Portalen är stängd! +'+lv*60+' guld och 2 orber');
 snd('lvl');dirty=1;inv2Unlocks();save()}
function inv2Unlocks(){if(!hero)return;const hi=heroInv();
 if(hi.p>=2500){if(!hero.mounts.includes('demonhund')){hero.mounts.push('demonhund');
   msg('Du fick demonhunden som riddjur! Titeln Valvets beskyddare är upplåst.');snd('lvl');dirty=1}
  if(!hero.unl.includes('ti:beskyddare'))hero.unl.push('ti:beskyddare')}}
/* ---------- demoner: förvandla invasionsmobs ---------- */
function demonize(m,kind){const d=DK[kind];if(!d)return m;const frac=m.mhp>0?Math.max(0,Math.min(1,m.hp/m.mhp)):1;m.dk=kind;m.rare=d.n;m.tint=null;
 m.r=d.r*(m.boss?1.25:1);m.sp=d.sp;
 if(kind!=='malzareth'){const f=d.hp;m.mhp*=f;m.hp=m.mhp*frac;m.dmg*=d.dmg;
  if(m.el){m.mhp*=.45;m.hp=m.mhp*frac;m.dmg*=.75} /* elite-flaggan (x3 liv/x1,5 skada) staplas inte fullt på demoner */
  if(kind==='vaktare')m.sh=m.mhp*.25}
 else{m.mhp*=.35;m.hp=m.mhp*frac;m.dmg*=.3;m.enr=0;m.mechT=4;m.aoeI=0;
  /* "har vaknat" bara en gång per invasion/ockupation, även vid respawn/återanslutning */
  if(I2.vaknatK===bossKey())m.intro=1;else I2.vaknatK=bossKey();
  const bd=bossDoc();if(bd&&bd.boss===1&&bd.bmhp){m.mhp=bd.bmhp;m.hp=Math.max(1,Math.min(bd.bmhp,bd.bhp!=null?bd.bhp:bd.bmhp));m._mhpSet=1}}
 if(kind!=='malzareth')m.intro=1; /* vanliga demoner: ingen vaknat-text per demon */
 m.aggro=1;return m}
const _dm0=drawMob;
drawMob=function(m,tm){if(m.dk==='kristall'){const c=curCenter();drawDemonCrystal(g,m.x,m.y,1.4,tm,Math.max(0,m.hp/m.mhp));
   tag(m.x,m.y-96,'Demonkristall','#c77dff',m.hp<m.mhp?m.hp/m.mhp:null);return}
 if(m.dk&&DK[m.dk]){const moving=Math.hypot(m.x-(m._px??m.x),m.y-(m._py??m.y))>.15;m._px=m.x;m._py=m.y;
  const atk=m.lunge>0?Math.min(1,1-m.lunge/.3):(m._atkT>0?1-m._atkT/.5:0);
  const face=Math.atan2((m._fy??P.y)-m.y,(m._fx??P.x)-m.x);
  if(m.enr){g.save();g.globalAlpha=.35+Math.sin(tm*9)*.15;g.fillStyle='#ff2a2a';
   g.beginPath();g.ellipse(m.x,m.y-30,m.r*1.7,m.r*2.1,0,0,7);g.fill();g.restore()}
  drawDemon(g,m.dk,m.x,m.y,DK[m.dk].sc*(m.boss?1.15:1),face,tm,
   {mode:atk>0?'attack':moving?'move':'idle',atk,hurt:m.hit>0,phase:m.ph||0});
  if(m.sh>0){g.save();g.globalAlpha=.3+Math.sin(tm*4)*.1;g.strokeStyle='#b45cff';g.lineWidth=2.5;
   g.beginPath();g.ellipse(m.x,m.y-34,m.r*1.35,m.r*1.7,0,0,7);g.stroke();g.restore()}
  return}
 return _dm0(m,tm)};
/* ---------- demonförmågor ---------- */
const _mobAI0=mobAI;
mobAI=function(m,dt){if(m.dk==='kristall'){m.acd=9;return}
 if(m.dk){m._fx=P.x;m._fy=P.y;if(m._atkT>0)m._atkT-=dt;
  const d=Math.hypot(P.x-m.x,P.y-m.y),c=curCenter();
  if(c&&Math.hypot(m.x-c.x,m.y-c.y)>c.r+120){m.hx=c.x;m.hy=c.y} /* leash till cirkeln */
  m.abT=(m.abT??2+Math.random()*2)-dt;
  if(m.aggro&&P.dead<=0&&m.abT<=0){m.abT=3.5+Math.random()*2.5;m._atkT=.5;
   const a=Math.atan2(P.y-m.y,P.x-m.x),lv=hero?hero.lvl:10;
   if(m.dk==='hund'&&d>90&&d<340){m.lunge=.3;move(m,Math.cos(a)*150,Math.sin(a)*150,1);
     if(Math.hypot(P.x-m.x,P.y-m.y)<70){hurtP(m.dmg*.8);if(!buffV('immune'))P.db.bleed={t:4,dps:S.mhp*.012,tk:.5};
      pop(P.x,P.y-84,'Blöder','#c2183a')}}
   else if(m.dk==='bodel'&&d<190)urTel({k:'cone',x:m.x,y:m.y,r:190,a,len:190,m:1.1,dmg:m.dmg*1.5,who:m.rare,what:'Yxhugg'});
   else if(m.dk==='sjal'&&d<300){fxAdd({k:'beam',x1:m.x,y1:m.y-40,x2:P.x,y2:P.y-30,c:'#9b4ce8',t:.7,m:.7,nn:1});
     hurtP(m.dmg*.55);m.hp=Math.min(m.mhp,m.hp+m.mhp*.03);
     urTel({k:'circle',x:P.x,y:P.y,r:85,m:1.6,dmg:m.dmg*.9,who:m.rare,what:'Mörk zon'})}
   else if(m.dk==='spindel'&&d<360){urTel({k:'circle',x:P.x,y:P.y,r:80,m:1.4,dmg:m.dmg*.8,deb:'poison',who:m.rare,what:'Giftpöl'});
     if(d<240)applyPDeb('slow')}
   else if(m.dk==='vaktare'&&d<260){urTel({k:'ring',x:m.x,y:m.y,r:230,m:1.3,dmg:m.dmg*1.2,deb:'stun',who:m.rare,what:'Jordbävning'});
     addShake(5,m.x,m.y);if(d<110){move(P,Math.cos(a)*90,Math.sin(a)*90);pop(P.x,P.y-84,'Knockback!','#ffd34d')}}
   else if(m.dk==='malzareth')bossMech(m,dt,d)}}
 return _mobAI0(m,dt)};
function bossMech(m,dt,d){const c=curCenter();if(!c)return;const lv=hero?hero.lvl:10;
 if(!m.enr&&m.hp<m.mhp*.2){m.enr=1;m.dmg*=1.3;m.sp*=1.3;msg("Mal'Zareth rasar! (enrage)");snd('boss');
  fxAdd({k:'boom',x:m.x,y:m.y-40,r:160,t:.6,m:.6})}
 m.mechT-=0; /* mekanikerna styrs av abT i mobAI; här roteras de */
 const i=(m.aoeI=(m.aoeI||0)+1)%4;
 if(i===0){for(let j=0;j<3;j++){const a=hash('mz'+evKey()+':'+m.aoeI+':'+j)%628/100,r=80+(hash('mzr'+m.aoeI+':'+j)%220);
   urTel({k:'circle',x:c.x+Math.cos(a)*r,y:c.y+Math.sin(a)*r,r:95,m:1.8,dmg:m.dmg*1.1,who:"Mal'Zareth",what:'Avgrundseld'})}}
 else if(i===1){ /* magiska kedjor */
  fxAdd({k:'beam',x1:m.x,y1:m.y-70,x2:P.x,y2:P.y-30,c:'#c77dff',t:1.2,m:1.2,nn:1});
  if(d<420&&!buffV('immune')){P.db.slow={t:2.5,dps:0,tk:.5};hurtP(m.dmg*.7);pop(P.x,P.y-90,'Kedjad!','#c77dff')}}
 else if(i===2){ /* fear */
  fxAdd({k:'ring',x:m.x,y:m.y,r:330,c:'#9b4ce8',t:.6,m:.6});
  if(d<330&&!buffV('immune')){P.db.fear={t:2,dps:0,tk:.5};I2.fearT=2;I2.fearA=Math.atan2(P.y-m.y,P.x-m.x);
   pop(P.x,P.y-90,'Rädd!','#d6d6e6');msg("Mal'Zareths skräck driver dig bakåt!")}}
 else{ /* summons */
  const n=mobs.filter(x=>x.ev&&!x.dead).length;
  for(let j=0;j<2&&n+j<14;j++){const a=Math.random()*6.28,x=c.x+Math.cos(a)*160,y=c.y+Math.sin(a)*160;
   if(blocked(x,y,20)||inWater(x,y))continue;
   const s=mkMobFrom(3,Math.max(3,lv),x,y,{local:1});s.ev=1;demonize(s,DKINDS[Math.random()*DKINDS.length|0]);mobs.push(s)}
  pop(m.x,m.y-130,'Demoner kallas!','#c77dff')}}
/* ---------- evKill: progression i stället för direkt bossbelöning ---------- */
const _evKill0=evKill;
evKill=function(m){if(!m.ev)return;
 if(m.dk==='kristall'){const idx=m.crIdx|0;I2.crPend[idx]+=1e9;inv2Flush(1);
  fxAdd({k:'boom',x:m.x,y:m.y-40,r:150,t:.6,m:.6,c:'frost'});msg('Demonkristall förstörd!');return}
 if(m.evb){EV.done=0;EV.boss=1;bpXp(10);I2.dmgPend=0; /* dödsskada får inte läcka till nästa bossfas */ I2.bossDownAt=Date.now();I2.bossDownK=bossKey();
  inv2Write(d=>{if(!d)d={k:evKey(),z:evZone()};const o=d.occ&&d.occ.until>Date.now()?d.occ:null;
   if(o)o.boss=2;else if(d.k===evKey())d.boss=2;return d});
  msg("Mal'Zareth har fallit — stäng portalen!");return}
 if(occHere()){const c=curCenter();if(c&&P.dead<=0&&Math.hypot(P.x-c.x,P.y-c.y)<=c.r){if(I2.creditK!==occ().k){I2.creditK=occ().k;I2.credit=0;I2.lastN=evTotal()}I2.credit=Math.min(25,I2.credit+1)};bpXp(2);return}
 _evKill0(m)};
/* boss-skada synkas: ackumulera via hitMob-wrapper */
const _hitMob0=hitMob;
hitMob=function(m,d,o){const before=m.hp;const r=_hitMob0(m,d,o);
 if(m.evb&&m.dk&&!m.dead&&before>m.hp)I2.dmgPend+=before-m.hp; /* dödsslaget räknas inte: evKill skriver boss=2 */
 if(m.dk==='kristall'&&before>m.hp)I2.crPend[m.crIdx|0]+=before-m.hp;
 return r};
function inv2Flush(force){const now=performance.now();
 if(!force&&now-I2.flushT<500)return;if(I2.dmgPend<=0&&!I2.crPend.some(v=>v>0))return;
 I2.flushT=now;const dmg=I2.dmgPend,cr=I2.crPend.slice();I2.dmgPend=0;I2.crPend=[0,0,0];
 inv2Write(d=>{if(!d)d={k:evKey(),z:evZone()};const o=d.occ&&d.occ.until>Date.now()?d.occ:null;
  const tgt=o||d;
  if(dmg>0&&tgt.boss!==1)return null; /* boss ej registrerad än: behåll skadan, försök igen */
  if(dmg>0&&tgt.boss===1){tgt.bhp=Math.max(0,(tgt.bhp??1e12)-Math.min(dmg,tgt.bmhp||dmg));if(tgt.bhp<=0)tgt.boss=2}
  if(o&&Array.isArray(o.cr))for(let i=0;i<3;i++)if(cr[i]>0)o.cr[i]=Math.max(0,o.cr[i]-cr[i]);
  return d}).then(ok=>{if(!ok){I2.dmgPend+=dmg;for(let i=0;i<3;i++)I2.crPend[i]+=cr[i]}})}
/* ---------- portal: ritning + stängning ---------- */
const _invPortal0=invPortal;
invPortal=function(tm){const c=curCenter();if(!c||portalClosed()){if(I2.implode>0&&c)drawImplode(c,tm);return}
 drawDemonPortal(g,c.x,c.y,1.25,tm,bossDead()?1:.75);
 if(canClose()){g.save();g.globalAlpha=.65;g.font='700 19px Cinzel,serif';g.textAlign='center';
  g.fillStyle='#e9d5ff';g.shadowColor='#7b2ff7';g.shadowBlur=12;
  g.fillText('Stäng portal',c.x,c.y-58);g.restore()}
 if(I2.chanOn){const p=1-I2.chanT/3;g.save();g.strokeStyle='rgba(180,92,255,.9)';g.lineWidth=3+p*4;
  g.shadowColor='#9b4ce8';g.shadowBlur=16;g.beginPath();g.moveTo(P.x,P.y-34);
  g.quadraticCurveTo((P.x+c.x)/2,Math.min(P.y,c.y)-90-p*40,c.x,c.y-70);g.stroke();
  g.beginPath();g.arc(c.x,c.y-70,14+p*30,0,7);g.stroke();g.restore()}};
function drawImplode(c,tm){g.save();const p=1-I2.implode/1.2;g.globalAlpha=1-p;
 g.strokeStyle='#b45cff';g.lineWidth=6*(1-p)+1;g.beginPath();g.arc(c.x,c.y-60,30+p*260,0,7);g.stroke();
 g.fillStyle='#e9d5ff';g.beginPath();g.arc(c.x,c.y-60,26*(1-p),0,7);g.fill();g.restore()}
function startClose(){if(!canClose()||I2.chanOn||P.dead>0)return;const c=curCenter();if(!c)return;
 if(Math.hypot(P.x-c.x,P.y-c.y)>170){msg('Gå närmare portalen för att stänga den');return}
 I2.chanOn=1;I2.chanT=3;P.face=Math.atan2(c.y-P.y,c.x-P.x);try{snd('cast')}catch(e){}}
const _findAct0=findAct;
findAct=function(){if(canClose()){const c=curCenter();
  if(c&&Math.hypot(P.x-c.x,P.y-c.y)<170&&!I2.chanOn)return{k:'invclose',l:'✦ Stäng portal',f:startClose}}
 return _findAct0()};
const _doAct0=doAct;
doAct=function(){if(ACT&&ACT.k==='invclose'){startClose();return}return _doAct0()};
addEventListener('pointerdown',e=>{if(!canClose()||e.target!==cv)return;const c=curCenter();if(!c)return;
 const w=gmWorld(e.clientX,e.clientY);
 if(Math.hypot(w.x-c.x,w.y-(c.y-60))<95){e.stopImmediatePropagation();e.preventDefault();startClose()}},true);
/* boss-spawn-grind: spawnSpecial (evKill/v7Update) får aldrig skapa en andra
   Mal'Zareth, ingen efter synkad bossdöd, och väntar på synkdokumentet vid
   sen anslutning så en redan död boss inte återuppstår med fullt liv */
const _spawnSpecial0=spawnSpecial;
spawnSpecial=function(t,name,flags,cn,line){
 if(flags&&flags.evb){
  const ex=mobs.find(m=>m.evb&&!m.dead);if(ex)return ex;
  if(bossDead())return null;
  if(db&&!I2.doc){if(!I2.docWait)I2.docWait=Date.now();
   if(Date.now()-I2.docWait<2500)return null}}
 return _spawnSpecial0(t,name,flags,cn,line)};
/* ---------- tick ---------- */
const _v6Update0=v6Update;
v6Update=function(dt,now){_v6Update0(dt,now);try{inv2Tick(dt,now)}catch(e){I2.err=String(e&&e.message||e)}};
function inv2Tick(dt,now){inv2Sub();if(!hero||!Z)return;
 if(I2.implode>0)I2.implode-=dt;
 /* aktivitetsspårning (AFK-skydd) */
 if(Math.hypot(P.x-I2.lastX,P.y-I2.lastY)>26){I2.lastX=P.x;I2.lastY=P.y;I2.moveT=now}
 const active=now-I2.moveT<15000||now-Math.max(P.lastAct||0,P.swingT||0)<15000;
 if(active)I2.lastActive=Date.now();
 /* fear: drivs bakåt */
 if(I2.fearT>0){I2.fearT-=dt;move(P,Math.cos(I2.fearA)*230*dt,Math.sin(I2.fearA)*230*dt)}
 /* kanalisering */
 if(I2.chanOn){const c=curCenter();
  if(!c||P.dead>0||Math.hypot(P.x-c.x,P.y-c.y)>190){I2.chanOn=0;msg('Kanaliseringen avbröts')}
  else{I2.chanT-=dt;if(Math.random()<.5)emit(c.x,c.y-70,3,{col:'#b45cff',sp:90,life:.5,size:4,add:true});
   if(I2.chanT<=0){I2.chanOn=0;inv2Close()}}}
 /* förvandla nyspawnade invasionsdemoner + boss */
 for(const m of mobs){if(m.ev&&!m.dk&&!m.dead){
   if(m.evb){demonize(m,'malzareth');inv2BossStart(m)}
   else demonize(m,DKINDS[Math.random()*DKINDS.length|0])}}
 /* demonerna trängs inte på varandra: mjuk separation inom invasionen */
 if(invActive()){const ds=mobs.filter(m=>m.ev&&m.dk&&m.dk!=='kristall'&&!m.evb&&!m.dead);
  for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++){const a=ds[i],b=ds[j];
   let dx=b.x-a.x,dy=b.y-a.y;const d=Math.hypot(dx,dy),min=54;
   if(d>=min)continue;if(d<.01){dx=Math.random()-.5;dy=Math.random()-.5}
   const dd=Math.hypot(dx,dy)||1,push=(min-d)*.5*Math.min(1,dt*6);
   move(a,-dx/dd*push,-dy/dd*push,1);move(b,dx/dd*push,dy/dd*push,1)}}
 /* EN Mal'Zareth per invasion/ockupation: dubbletter (ockupation+invasion i samma
    zon, respawn-race) tas bort tyst, synkad död dödar lokal boss även utan doc-ändring */
 const d=I2.doc,o=occ();
 if(d)I2.docWait=0;
 {const bs=mobs.filter(m=>m.evb&&!m.dead);
  if(bs.length>1)for(const x of bs.slice(1)){const i=mobs.indexOf(x);if(i>=0)mobs.splice(i,1)}
  if(bossDead()&&bs.length&&!bs[0]._syncDead){const b=bs[0];b._syncDead=1;I2.bossDownAt=Date.now();I2.bossDownK=bossKey();
   b.dead=1;gibs(b);pop(b.x,b.y-110,"Mal'Zareth har fallit!",'#ffcf3a');
   if(canClose()&&!I2._closeMsg){I2._closeMsg=1;msg('Portalen är fortfarande öppen — tryck på den för att stänga den!')}}
  /* bossen saknas lokalt (spelaren dog/bytte zon/återanslöt) men lever i synken:
     spawna EN igen med synkat hp i stället för att invasionen fastnar */
  else if(invOn()&&!occHere()&&(evTotal()>=25||(bossDoc()&&bossDoc().boss===1))&&!portalClosed()&&!bs.length&&P.dead<=0&&I2.bossDownK!=='inv'+evKey()){
   if(!I2.bossGoneAt)I2.bossGoneAt=now;
   else if(now-I2.bossGoneAt>600){I2.bossGoneAt=0;EV.boss=1;
    spawnSpecial(3,"Mal'Zareth",{ev:1,evb:1},"Mal'Zareth",ZN[evZone()]+' ska brinna!')}}
  else I2.bossGoneAt=0;
  /* lokal bossdöd som inte landat i synken (låskonkurrens) skrivs om tills den sitter */
  if(I2.bossDownK===bossKey()&&!bossDead()&&now-I2.downRetryT>3000&&Date.now()-I2.bossDownAt>1500){
   I2.downRetryT=now;
   inv2Write(dd=>{if(!dd)return null;const oo=dd.occ&&dd.occ.until>Date.now()?dd.occ:null;
    if(oo){if(oo.boss===2)return null;oo.boss=2;return dd}
    if(dd.k!==evKey()||dd.boss===2)return null;dd.boss=2;return dd})}}
 /* boss-hp från synk: mhp följer alltid dokumentet, hp dras ner till synkat värde */
 if(d){const tgt=o||(d.k===evKey()?d:null);
  if(tgt&&tgt.boss===1&&tgt.bhp!=null){const b=mobs.find(m=>m.evb&&!m.dead);
   if(b){if(tgt.bmhp)b.mhp=tgt.bmhp;b._mhpSet=1;
    if(tgt.bhp<b.hp)b.hp=Math.max(1,Math.min(b.mhp,tgt.bhp))}}}
 /* stridstext-tak under invasion/ockupation: äldsta skadesiffror tonas ut först */
 if(invActive()&&txt.length>26){let excess=txt.length-26;
  for(const t of txt){if(excess<=0)break;if(t.t>.15&&!/^(Immune|Absorberat|AVBRYT)/.test(t.s)){t.t=.15;excess--}}}
 inv2Flush(false);
 /* killcredit: alla aktiva innanför cirkeln när gemensamma kills ökar */
 const k=o?o.k:evKey(),n=evTotal();
 if(I2.creditK!==k){I2.creditK=k;I2.credit=0;I2.lastN=n}
 if(n>I2.lastN){const delta=n-I2.lastN;I2.lastN=n;const c=curCenter();
  if(c&&active&&P.dead<=0&&Math.hypot(P.x-c.x,P.y-c.y)<=c.r){
   I2.credit=Math.min(25,I2.credit+delta);
   pop(P.x,P.y-104,'Demonkills '+I2.credit+'/25','#c77dff')}}
 /* ockupation: invasionen tog slut utan stängd portal */
 inv2OccCheck();
 /* ockuperad zon: kristaller, boss, demoner, korruption */
 const oh=occHere();
 /* NPC:er gömmer sig under ockupationen, kommer tillbaka efteråt */
 if(oh&&Z.npcs&&Z.npcs.length&&!I2.npcHide){I2.npcHide={z:Z,npcs:Z.npcs};Z.npcs=[]}
 if(I2.npcHide&&(!oh||I2.npcHide.z!==Z)){I2.npcHide.z.npcs=I2.npcHide.npcs;I2.npcHide=null}
 if(oh){inv2OccTick(dt,oh);
  for(const m of mobs)if(!m.ev&&!m.dk&&!m.dead&&!m.raidb)m.tint='#5a2a7a'}
 inv2Unlocks()}
function inv2BossStart(m){ /* första klienten sätter boss-hp i synkdokumentet */
 inv2Write(d=>{if(!d)d={k:evKey(),z:evZone()};const o=d.occ&&d.occ.until>Date.now()?d.occ:null;
  const tgt=o||d;if(tgt.boss===2)return null;
  if(tgt.boss!==1){tgt.boss=1;tgt.bmhp=Math.round(m.mhp);tgt.bhp=Math.round(Math.min(m.mhp,m.hp));tgt.bt=Date.now()}
  return d});
 const bd=bossDoc();if(bd&&bd.boss===1&&bd.bmhp){m.mhp=bd.bmhp;m.hp=Math.max(1,Math.min(bd.bmhp,bd.bhp!=null?bd.bhp:bd.bmhp));m._mhpSet=1}
 if(I2.cinK!==bossKey()&&!(typeof CIN!=='undefined'&&CIN&&CIN.name==="Mal'Zareth")){
  I2.cinK=bossKey();startCin("Mal'Zareth",'Portalen är min. Valvet ska brinna!',m.x,m.y-120,3)}}
function inv2Close(){inv2Write(d=>{if(!d)return null;const o=d.occ&&d.occ.until>Date.now()?d.occ:null;
  if(o){if(o.closed||o.boss!==2||!(Array.isArray(o.cr)&&o.cr.every(v=>v<=0)))return null;
   o.closed=1;o.closedBy=hero.name;o.until=Date.now();return d}
  if(d.k!==evKey()||d.closed||d.boss!==2)return null;
  d.closed=1;d.closedBy=hero.name;return d})
 .then(ok=>{if(!ok)msg('Portalen kunde inte stängas — någon annan hann före eller bossen lever än')})}
function inv2OccCheck(){const d=I2.doc;if(!d||!db)return;
 /* förra invasionen: inte stängd, någon deltog, inom 2 h -> ockupation (max en zon) */
 const end=d.k*36e5+30*6e4; /* evKey = timblock; invasionen är blockets första 30 min (Robin 2026-12-13) */
 if(d.occ||d.closed||d.k>=evKey())return;
 if(Date.now()>end+2*36e5)return;
 inv2Write(dd=>{if(!dd||dd.occ||dd.closed||dd.k>=evKey())return null;
  dd.occ={k:dd.k,z:dd.z,until:end+2*36e5,cr:[4000,4000,4000],boss:dd.boss===2?2:1,closed:0};
  if(dd.occ.boss===1){dd.occ.bmhp=dd.bmhp||70000;dd.occ.bhp=dd.bhp||dd.occ.bmhp}
  return dd})}
function inv2OccTick(dt,o){const c=curCenter();if(!c)return;
 /* kristaller */
 if(!I2.crSpawned||I2.crSpawned!==o.k){I2.crSpawned=o.k;
  for(let i=0;i<3;i++){if(o.cr[i]<=0)continue;
   const{x,y}=crystalPos(c,i);
   const m=mkMobFrom(5,Math.max(5,hero.lvl),x,y,{local:1});m.dk='kristall';m.crIdx=i;m.ev=1;
   m.rare='Demonkristall';m.r=24;m.sp=0;m.dmg=0;m.mhp=4000;m.hp=o.cr[i];m.xp=0;mobs.push(m)}}
 for(const m of mobs)if(m.dk==='kristall'&&!m.dead&&o.cr[m.crIdx]<m.hp)m.hp=Math.max(1,o.cr[m.crIdx]);
 /* boss återkommer */
 if(o.boss===1&&!mobs.some(m=>m.evb&&!m.dead)&&P.dead<=0&&!(I2.bossDownK==='occ'+o.k&&Date.now()-I2.bossDownAt<8000)){
  const bp=invGround(c.x+120,c.y);const m=mkMobFrom(3,Math.max(5,hero.lvl)+2,bp.x,bp.y,{boss:1,rare:"Mal'Zareth",local:1});
  m.ev=1;m.evb=1;demonize(m,'malzareth');if(o.bmhp){m.mhp=o.bmhp;m.hp=o.bhp||o.bmhp}
  m.aggro=1;mobs.push(m)}
 /* demonvågor under ockupation */
 I2.occSpawnT-=dt;
 if(I2.occSpawnT<=0&&P.dead<=0&&mobs.filter(m=>m.ev&&m.dk!=='kristall').length<10){I2.occSpawnT=3.5; /* lugnare refill, Robin 2026-12-13 */
  for(let i=0;i<16;i++){const a=Math.random()*6.28,r=190+Math.random()*410,x=c.x+Math.cos(a)*r,y=c.y+Math.sin(a)*r;
   if(!invTileFree(Math.floor(x/T),Math.floor(y/T))||blocked(x,y,24)||Math.hypot(x-P.x,y-P.y)<280)continue;
   const m=mkMobFrom(3,Math.max(3,hero.lvl),x,y,{local:1,el:Math.random()<.1});
   m.ev=1;demonize(m,DKINDS[Math.random()*DKINDS.length|0]);mobs.push(m);break}}}
/* invasionens kill-räknare speglas till inv2-dokumentet (för ockupationsbeslut) */
setInterval(()=>{if(!db||!uid||!evOn())return;const n=evTotal();
 if(I2.doc&&I2.doc.k===evKey()&&(I2.doc.n||0)>=n&&I2.doc.z===evZone())return;
 inv2Write(d=>{if(!d||d.k!==evKey())d={k:evKey(),z:evZone(),n:0,boss:0,closed:0,occ:d&&d.occ&&d.occ.until>Date.now()?d.occ:null};
  if(d.n>=n&&d.z===evZone())return null;d.n=Math.max(d.n||0,n);d.z=evZone();return d})},5000);
/* ---------- ockupation: himmel/dimma, XP, kartor, banner ---------- */
const _drawWeather0=drawWeather;
drawWeather=function(){_drawWeather0();if(occHere()){g.save();
 g.fillStyle='rgba(80,25,140,.12)';g.fillRect(0,0,W,H);
 const tm=performance.now()/1000;g.fillStyle='rgba(120,50,200,.05)';
 for(let i=0;i<3;i++){const x=((tm*22+i*W/4)%(W+240))-120;g.beginPath();g.ellipse(x,H*.75,190,60,0,0,7);g.fill()}
 g.restore()}};
const _gainXp0=gainXp;
gainXp=function(x){return _gainXp0(occHere()?x*1.5:x)};
const _v6Ban0=v6Ban;
v6Ban=function(ban){const o=occ();const oh=occHere();
 if(oh){const left=Math.max(0,Math.ceil((oh.until-Date.now())/6e4));
  const cr=oh.cr.filter(v=>v>0).length;
  return '🔮 Demonockupation i '+ZN[oh.z]+'! Kristaller '+cr+'/3'+
   (cr>0?' · Förstör kristallerna':oh.boss===2?' · Stäng portalen!':" · Fäll Mal'Zareth")+' · '+left+' min · +50 % XP'}
 if(o&&Z&&Z.z!==o.z)return '🔮 '+ZN[o.z]+' är demonockuperad — befria zonen!';
 if(invOn()&&canClose())return 'Portalen är öppen — tryck på den för att stänga den!';
 if(invOn()&&bossDead())return 'Portalen stängs…';
 const b=_v6Ban0(ban);
 return typeof b==='string'?b.replace('Demonfursten',"Mal'Zareth"):b};
/* Robin 2026-12-13: invasionstimer på zonkartan + världskartan, räknar ned live.
   Invasionen startar varje heltimme och varar 30 min -> slut = timblock + 30 min. */
const invLeftMs=()=>Math.max(0,evKey()*36e5+30*6e4-Date.now());
const invFmtLeft=ms=>{ms=Math.max(0,ms);const s=Math.ceil(ms/1000),h=Math.floor(s/3600),
 m=Math.floor(s%3600/60),ss=String(s%60).padStart(2,'0');
 return h>0?h+':'+String(m).padStart(2,'0')+':'+ss:m+':'+ss};
window.__invZoneTimer=x=>{try{const o=occHere();let txt=null;
  /* Robin 2026-12-13 17:30: ockupationens cirkel syntes inte pa zonkartan
     (8-v7-v9 ritar bara invasionscirkeln nar invOn). Rita cirkel runt
     portal/kristaller + kristallmarkorer har, ovanpa snapshoten. */
  if(o){const c=curCenter();if(c&&Z){const k=640/Z.N,px=v=>v/T*k;
   invMark(x,px(c.x),px(c.y),px(c.r));
   x.save();x.textAlign='center';x.textBaseline='middle';
   x.font='26px sans-serif';x.fillText('🔮',px(c.x),px(c.y));
   for(let i=0;i<3;i++){if(!o.cr||o.cr[i]<=0)continue;const cp=crystalPos(c,i),
    cx=px(cp.x),cy=px(cp.y);
    x.beginPath();x.moveTo(cx,cy-11);x.lineTo(cx+8,cy);x.lineTo(cx,cy+11);x.lineTo(cx-8,cy);
    x.closePath();x.fillStyle='#b45cff';x.fill();
    x.strokeStyle='#fff';x.lineWidth=2;x.stroke()}
   x.restore()}}
  if(o)txt='🔮 Demonockupation · '+invFmtLeft(o.until-Date.now())+' kvar';
  else if(invOn()&&!portalClosed()&&!(typeof EV!=='undefined'&&EV.done))
   txt='👹 Demoninvasion · '+invFmtLeft(invLeftMs())+' kvar · '+
    (bossDead()?'stäng portalen':evTotal()>=25?"fäll Mal'Zareth":Math.min(25,evTotal())+'/25 demoner');
  else if(evOn()&&!portalClosed())
   txt='👹 Invasion i '+ZN[evZone()]+' · '+invFmtLeft(invLeftMs())+' kvar';
  if(!txt)return;
  x.save();x.font='800 17px sans-serif';x.textAlign='center';
  const tw=x.measureText(txt).width+28;
  x.fillStyle='rgba(20,6,10,.88)';x.beginPath();x.roundRect(320-tw/2,10,tw,30,15);x.fill();
  x.strokeStyle='#ff4055';x.lineWidth=1.5;x.stroke();
  x.fillStyle='#ffd9de';x.fillText(txt,320,31);x.restore()}catch(e){}};
const _drawWorldMap20=drawWorldMap2;
drawWorldMap2=function(x,Wd,Hd){_drawWorldMap20(x,Wd,Hd);
 /* Robin 2026-12-13: invasionen ska synas på världskartan, inte bara ockupationen.
    Kartan ritas om 2 ggr/sekund medan den är öppen (båttimern), så pulsen lever. */
 try{const o=occ();const z=o?o.z:(evOn()&&!portalClosed()&&!(typeof EV!=='undefined'&&EV.done)?evZone():null);
  if(!z||typeof WGP==='undefined'||!WGP[z])return;
  const[c,r]=WGP[z],sp=(typeof WSPAN!=='undefined'&&WSPAN[z])||[1,1],cx=(c+sp[0]/2)*WCS,cy=(r+sp[1]/2)*WCS,tm=performance.now()/1000;
  const pulse=.5+.5*Math.sin(tm*3.2);
  x.save();
  x.fillStyle='rgba(200,20,50,'+(o?.30:.16+.14*pulse)+')';
  x.fillRect(c*WCS+3,r*WCS+3,WCS-6,WCS-6);
  x.strokeStyle='#ff4055';x.lineWidth=3;x.strokeRect(c*WCS+3,r*WCS+3,WCS-6,WCS-6);
  const iy=cy+56; /* ikonen under zonnamnet, som ritas i cellens mitt */
  x.strokeStyle='rgba(255,64,85,'+(.35+.45*pulse)+')';x.lineWidth=2.5;
  x.beginPath();x.arc(cx,iy,40+9*pulse,0,7);x.stroke();
  x.beginPath();x.arc(cx,iy,27+5*pulse,0,7);x.stroke();
  x.font='30px sans-serif';x.textAlign='center';x.textBaseline='middle';
  x.fillText(o?'🔮':'👹',cx,iy+2);x.textBaseline='alphabetic';
  x.font='800 19px Cinzel,serif';x.lineWidth=5;x.strokeStyle='#000';
  const head=o?'🔮 OCKUPERAD':'⚔️ INVASION';
  x.strokeText(head,cx,r*WCS+36);x.fillStyle='#ffb3c0';x.fillText(head,cx,r*WCS+36);
  const left=invFmtLeft(o?o.until-Date.now():invLeftMs());
  const sub=o?'Befria zonen · '+left+' kvar'
    :canClose()?'Stäng portalen! · '+left+' kvar'
    :bossDead()?'Portalen stängs…'
    :evTotal()>=25?"Fäll Mal'Zareth! · "+left+' kvar'
    :Math.min(25,evTotal())+'/25 demoner · '+left+' kvar';
  x.font='800 14px sans-serif';const tw=x.measureText(sub).width+20;
  x.fillStyle='rgba(20,6,10,.88)';x.beginPath();
  x.roundRect(cx-tw/2,(r+1)*WCS-40,tw,24,12);x.fill();
  x.strokeStyle='#ff4055';x.lineWidth=1.5;x.stroke();
  x.fillStyle='#ffd9de';x.fillText(sub,cx,(r+1)*WCS-24);
  x.restore()}catch(e){}};
const _mini0=mini;
mini=function(){_mini0();const oh=occHere();if(!oh)return;const c=curCenter();if(!c)return;
 /* Robin 2026-12-13 17:30: cirkeln ska synas pa minimapen ocksa. Forut
    destrukturerades miniPos() som array fast den returnerar {x,y} ->
    TypeError som svaldes av try/catch, cirkeln ritades aldrig. */
 try{const mp=miniPos(),tx=mp.x/T,ty=mp.y/T,k=208/40;
  invMark(mc,(c.x/T-tx)*k+104,(c.y/T-ty)*k+104,c.r/T*k);
  mc.save();for(let i=0;i<3;i++){if(!oh.cr||oh.cr[i]<=0)continue;const cp=crystalPos(c,i),
   dx=cp.x/T*k-tx*k+104,dy=cp.y/T*k-ty*k+104;
   if(dx<-10||dx>218||dy<-10||dy>218)continue;
   mc.beginPath();mc.moveTo(dx,dy-7);mc.lineTo(dx+5,dy);mc.lineTo(dx,dy+7);mc.lineTo(dx-5,dy);
   mc.closePath();mc.fillStyle='#b45cff';mc.fill();
   mc.strokeStyle='#fff';mc.lineWidth=1.5;mc.stroke()}
  mc.restore()}catch(e){}};
/* ---------- mount: demonhund ---------- */
const _drawMount0=drawMount;
drawMount=function(k,L,wk,tm){if(k==='demonhund'){drawDemonMount(g,0,0,1,L<0?-Math.PI/2:Math.PI/2,tm,{mode:'move',phase:wk*1.4});return}
 return _drawMount0(k,L,wk,tm)};
if(typeof drawMount3==='function'){const _dm3=drawMount3;
 drawMount3=function(k,tw,wk,tm,mv,ref){if(k==='demonhund'){
   /* Galopp vs trav ur wk-takten (Robin 06:21: "min mount galopperar
      inte"). Grundorsak: troeskeln var 13,5/s men egen wk-takt ar max
      11/s (P.walk += dt*11*min(1,l) i 4-system.js) — galoppen kunde
      aldrig sla till for egen figur. Peer-wk raknas annorlunda
      (q.wk += avstand*.12, ridfart ~296 px/s = ~35/s) och bot-wk
      dt*8. Darfor troeskel + fasfaktor per kalltyp, tillstand pa ref
      (delat globalt tillstand blandade ihop ryttare), hysteres mot
      flimmer: galopp over troeskeln, trav under 80 % av den.
      Egen: galopp vid l>.59, trav langsammare. Peer: galopp over
      ~167 px/s. Fas: egen/bot wk*1.4, peer wk*.45 — samma galopptakt
      (~15 rad/s) i stallet for peer-blur pa ~50 rad/s. */
   const own=ref&&typeof P!=='undefined'&&ref===P;
   const thr=own?6.5:(ref&&ref.bot?5:20),phF=own||(ref&&ref.bot)?1.4:.45;
   const st8=ref||drawMount3;
   if(st8._dmWk!=null&&tm>st8._dmTm&&tm-st8._dmTm<.5){
     const rate=Math.abs(wk-st8._dmWk)/(tm-st8._dmTm);
     st8._dmRate=st8._dmRate==null?rate:st8._dmRate+(rate-st8._dmRate)*.35;
     st8._dmRun=st8._dmRun?st8._dmRate>thr*.8:st8._dmRate>thr;
   }else if(!mv)st8._dmRun=false;
   st8._dmWk=wk;st8._dmTm=tm;
   const _dmRun=!!st8._dmRun;
   const st={mode:mv?(_dmRun?'run':'move'):'idle',phase:wk*phF};
   drawDemonMount(g,0,0,1,tw,tm,Object.assign({pass:'back'},st));
   /* ryttaren (ritas efter det har, fore framre passet) gungar med sadeln i
      galopp; anroparen fangar transformen efter drawMount3 och aterstaller
      den for framre passet, sa closuren kompenserar tillbaka exakt */
   const rock=(mv&&_dmRun&&typeof demonMountRock==='function')?demonMountRock(wk*phF):0;
   const fwd=-rock*0.35,rx=Math.sin(tw)*fwd,ry=Math.cos(tw)*0.45*fwd+rock;
   if(rock)g.translate(rx,ry);
   return ()=>{if(rock)g.translate(-rx,-ry);drawDemonMount(g,0,0,1,tw,tm,Object.assign({pass:'front'},st))}}
  return _dm3(k,tw,wk,tm,mv)}}
/* hjältefält överlever laddning */
const _fixHero0=fixHero;
fixHero=function(h){const n=_fixHero0(h);if(n&&h&&h.inv&&typeof h.inv==='object')
 n.inv={p:Math.max(0,Math.min(2500,num(h.inv.p)|0)),done:num(h.inv.done)|0,occDone:num(h.inv.occDone)|0,gmRev:num(h.inv.gmRev)|0};
 return n};
I2.center=curCenter;I2.centerFor=centerFor;I2.crystalPos=crystalPos;I2.ground=invGround;window.INV2=I2; /* för test/probe */
})();

/* ================= GM-system: demoninvasionens belöningar (v535, Robin 2026-12-13) =================
   /invasion grant|add|remove|status|revoke Spelarnamn [poäng] — bara GM/admin
   (isAdmin/canGM), svar privat, kommandot syns aldrig i offentlig chatt.
   Mottagaren behöver inte vara online: GM skriver ett separat dokument
   gminv/<uid>_<hjälteid> med absolut läge (p i hundradelar, mount, titel) och
   stigande rev. Mottagarens klient prenumererar på sitt dokument och applicerar
   idempotent (hero.inv.gmRev) vid inloggning och direkt om online — autosparningen
   rör aldrig gminv-dokumentet, så den kan inte skriva över en GM-ändring.
   invstat/<uid>_<hjälteid> är spelarens egen spegel av progressionen (skrivs av
   ägaren) så GM kan se status och räkna add/remove även offline.
   Alla ändringar loggas i gmlogg/. Serververifiering: se firestore.rules —
   gminv/gmlogg skrivs bara av admin enligt reglerna, men reglerna gäller live
   först när Robin deployar dem i Firebase-konsolen; utan Cloud Functions finns
   ingen äkta serverkontroll utöver det. */
(function(){
'use strict';
const clampP=v=>Math.max(0,Math.min(2500,Math.round(num(v)||0)));
const fmtP=p=>(clampP(p)/100).toFixed(2).replace('.',',')+'/25';
const gmReply=t=>{try{addChat('s','GM',t)}catch(e){}msg(t)};
const ensureInv=()=>{if(!hero.inv||typeof hero.inv!=='object')hero.inv={p:Math.min(2500,((hero.cnt&&hero.cnt.invprog)|0)*4),done:-1,occDone:0,gmRev:0};return hero.inv};
const docId=(u,h)=>String(u)+'_'+String(h);
async function resolveTarget(name){
 name=clean(name).slice(0,24);if(!name)return null;
 if(hero&&uid&&name.toLowerCase()===String(hero.name).toLowerCase())return{uid,hid:hero.id,name:hero.name,self:true};
 if(!db)return null;
 try{const r=await db.doc('namn/'+encodeURIComponent(name.toLowerCase().replace(/\s+/g,' '))).get();
  if(r.exists){const d=r.data()||{};if(d.o&&d.hid)return{uid:String(d.o),hid:String(d.hid),name:clean(d.n)||name}}}catch(e){}
 return null}
async function readState(t){
 let gm=null,st=null;
 try{const r=await db.doc('gminv/'+docId(t.uid,t.hid)).get();if(r.exists)gm=r.data()||null}catch(e){}
 try{const r=await db.doc('invstat/'+docId(t.uid,t.hid)).get();if(r.exists)st=r.data()||null}catch(e){}
 if(t.self&&hero){const hi=ensureInv();return{p:clampP(hi.p),mount:hero.mounts.includes('demonhund')?1:0,title:hero.unl.includes('ti:beskyddare')?1:0,rev:gm?gm.rev|0:hi.gmRev|0,known:true,gm}}
 const cur=(st&&(!gm||num(st.t)>=num(gm.t)))?st:gm;
 if(!cur)return{p:0,mount:0,title:0,rev:0,known:false,gm};
 return{p:clampP(cur.p),mount:cur.mount?1:0,title:cur.title?1:0,rev:gm?gm.rev|0:0,known:true,gm}}
async function gmInvasion(cmd,name,pts){
 if(typeof isAdmin!=='function'||!isAdmin()){msg('Bara GM/admin kan använda /invasion');return false}
 if(!db||!uid){gmReply('Kräver inloggning och uppkoppling');return false}
 cmd=String(cmd||'').toLowerCase();
 if(!['grant','add','remove','status','revoke'].includes(cmd)){gmReply('Använd: /invasion grant|add|remove|status|revoke Spelarnamn [poäng]');return false}
 const t=await resolveTarget(name);
 if(!t){gmReply('Hittar ingen spelare med namnet "'+clean(name)+'" (namnet måste ha loggat in minst en gång)');return false}
 const cur=await readState(t);
 if(cmd==='status'){
  gmReply(cur.known?t.name+': invasionsprogression '+fmtP(cur.p)+' · demonhund '+(cur.mount?'ja':'nej')+' · titel Valvets beskyddare '+(cur.title?'ja':'nej')
   :t.name+': ingen registrerad invasionsprogression ännu (spelaren behöver logga in en gång)');
  return true}
 let p=cur.p,mount=cur.mount,title=cur.title,delta=0;
 if(cmd==='grant'){p=2500;mount=1;title=1}
 else if(cmd==='revoke'){p=0;mount=0;title=0}
 else{const n=Math.round(num(pts));if(!n||n<0){gmReply('Ange poäng, t.ex. /invasion '+cmd+' '+t.name+' 5');return false}
  if(!cur.known){gmReply(t.name+' har ingen registrerad progression att räkna från — be spelaren logga in en gång, eller använd grant/revoke');return false}
  delta=(cmd==='add'?n:-n)*100;p=clampP(cur.p+delta);
  if(p>=2500){mount=1;title=1}}
 if(cur.known&&p===cur.p&&mount===cur.mount&&title===cur.title){
  gmReply(t.name+' har redan det läget ('+fmtP(p)+') — ingen ändring gjord');return true}
 const rev=(cur.rev|0)+1,now=Date.now();
 const doc={n:t.name,uid:t.uid,hid:t.hid,p,mount,title,rev,t:now,by:uid,byName:hero?hero.name:'GM',cmd};
 try{await db.doc('gminv/'+docId(t.uid,t.hid)).set(doc)}catch(e){
  gmReply('Kunde inte spara GM-ändringen för '+t.name+' (behörighet/uppkoppling?)');return false}
 let logOk=true;
 try{await db.doc('gmlogg/'+now+'_'+Math.random().toString(36).slice(2,8)).set(
  {t:now,gm:uid,gmName:hero?hero.name:'GM',cmd,target:t.name,targetUid:t.uid,hid:t.hid,delta,pBefore:cur.known?cur.p:-1,pAfter:p,mount,title,rev})}catch(e){logOk=false}
 gmReply(t.name+': '+cmd+' klart · progression '+fmtP(p)+' · demonhund '+(mount?'ja':'nej')+' · titel '+(title?'ja':'nej')+(logOk?'':' · VARNING: auditloggen kunde inte skrivas'));
 if(t.self)applyGmDoc(doc);
 return true}
function applyGmDoc(d){
 if(!hero||!uid||!d)return false;
 if(String(d.uid)!==String(uid)||String(d.hid)!==String(hero.id))return false;
 const hi=ensureInv(),rev=d.rev|0;
 if(rev<=(hi.gmRev|0))return false; /* idempotent: samma rev appliceras aldrig två gånger */
 hi.p=clampP(d.p);hi.gmRev=rev;
 if(hero.cnt)hero.cnt.invprog=Math.floor(hi.p/4);
 if(d.mount){if(!hero.mounts.includes('demonhund'))hero.mounts.push('demonhund')}
 else{hero.mounts=hero.mounts.filter(m=>m!=='demonhund');
  if(hero.mount==='demonhund'){hero.mount=hero.mounts.includes('hast')?'hast':(hero.mounts[0]||'');if(typeof P!=='undefined')P.mounted=false}}
 if(d.title){if(!hero.unl.includes('ti:beskyddare'))hero.unl.push('ti:beskyddare')}
 else{hero.unl=hero.unl.filter(u=>u!=='ti:beskyddare');if(hero.title==='beskyddare')hero.title=''}
 dirty=1;try{save()}catch(e){}
 const txt=d.cmd==='grant'?'🎁 En GM gav dig demonhunden och titeln Valvets beskyddare! Progression '+fmtP(hi.p)
  :d.cmd==='revoke'?'En GM återkallade din demonhund, titeln Valvets beskyddare och invasionsprogressionen.'
  :'🎁 En GM ändrade din invasionsprogression till '+fmtP(hi.p)+(d.mount&&d.title?' · demonhund och titel Valvets beskyddare upplåsta':'');
 try{addChat('s','System',txt)}catch(e){}msg(txt);try{snd('lvl')}catch(e){}
 writeInvStat();return true}
let statJ='';
function writeInvStat(){
 if(!db||!uid||!hero)return;const hi=ensureInv();
 const d={n:hero.name,p:clampP(hi.p),mount:hero.mounts.includes('demonhund')?1:0,
  title:hero.unl.includes('ti:beskyddare')?1:0,t:Date.now()};
 const j=JSON.stringify([d.n,d.p,d.mount,d.title]);if(j===statJ)return;statJ=j;
 db.doc('invstat/'+docId(uid,hero.id)).set(d).catch(()=>{statJ=''})}
let gmUnsub=null,gmSubKey='';
function gmSub(){
 if(!db||!uid||!hero)return;const key=docId(uid,hero.id);
 if(gmSubKey===key)return;gmSubKey=key;
 if(gmUnsub){try{gmUnsub()}catch(e){}gmUnsub=null}
 try{gmUnsub=db.doc('gminv/'+key).onSnapshot(s=>{if(s&&s.exists)applyGmDoc(s.data())},()=>{})}catch(e){}
 setTimeout(writeInvStat,1500)}
const _beginGM=begin;begin=function(h){const r=_beginGM.apply(this,arguments);try{statJ='';gmSubKey='';gmSub()}catch(e){}return r};
setInterval(()=>{try{gmSub();writeInvStat()}catch(e){}},20000);
const _sendChatGM=sendChat;sendChat=function(t){
 const s=clean(t),m=/^\/invasion\b\s*(.*)$/i.exec(s);
 if(m&&hero){const rest=m[1].trim(),parts=rest.split(/\s+/).filter(Boolean);
  const cmd=(parts[0]||'').toLowerCase();let name='',pts=null;
  if(cmd==='add'||cmd==='remove'){pts=parts[parts.length-1];name=parts.slice(1,-1).join(' ')}
  else name=parts.slice(1).join(' ');
  gmInvasion(cmd,name,pts);return}
 return _sendChatGM(t)};
window.gmInvasion=gmInvasion;window.__gmInvApply=applyGmDoc; /* GM-panel + probe */
})();
