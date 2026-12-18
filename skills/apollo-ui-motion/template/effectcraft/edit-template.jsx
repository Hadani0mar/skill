// قالب مونتاج EffectCraft لفيلم مقسوم مشاهد (من فيلم «تقني» عن EffectCraft، 17 ديسمبر 2026).
// شغّله: effectcraft-cli script edit.jsx   ثم   effectcraft-cli render edit.ecproj --format h264 --audio on --progress
// عدّل F و DUR و SC و N وقائمة الأصوات S حسب فيلمك. كل مشهد sK.mp4 مرندر بمقبض 0.5 ث في آخره (انظر references/film-recipe.md).
var p = app.project, DUR = 38.4, FPS = 30;
var SC = [0, 7.25, 15.0, 18.9, 23.1, 26.75, 30.35, 34.7, 38.4], H = 0.45, N = 8;
var F = "/ABS/PATH/TO/film/", SFX = F + "assets/sfx/";   // مسار مطلق للمشروع
function tr(l) { return l.property("ADBE Transform Group"); }
function scl(l) { return tr(l).property("ADBE Scale"); }
function ease(prop, a, b) { for (var k = 1; k <= prop.numKeys; k++) { try { prop.setTemporalEaseAtKey(k, [new KeyframeEase(0, a)], [new KeyframeEase(0, b)]); } catch (e) {} } }
function K(prop, list, a, b) { for (var i = 0; i < list.length; i++) prop.setValueAtTime(list[i][0], list[i][1]); ease(prop, a == null ? 60 : a, b == null ? 40 : b); }
function fx(l, m) { return l.property("ADBE Effect Parade").addProperty(m); }
function P(e, i) { var n = "" + i; while (n.length < 4) n = "0" + n; for (var k = 1; k <= e.numProperties; k++) { var q = e.property(k); if (q.matchName.slice(-4) == n) return q; } return e.property(i); }
function imp(f) { return p.importFile(new ImportOptions(new File(f))); }

var C = p.items.addComp("Teqani — final edit", 1080, 1920, 1, DUR, FPS); C.bgColor = [0.93, 0.93, 0.93];

// scenes: last one at the bottom, so each scene sits above the next and can transition off it
var L = [];
for (var k = N; k >= 1; k--) {
  var l = C.layers.add(imp(F + "scenes/s" + k + "/s" + k + ".mp4"));
  l.startTime = SC[k - 1]; l.inPoint = SC[k - 1]; l.outPoint = k < N ? SC[k] + H : DUR;
  l.name = "S" + k; L[k] = l;
  try { l.property("ADBE Audio Group").property("ADBE Audio Levels").setValue([-96, -96]); } catch (e) {}
}
// EffectCraft transitions at every cut (outgoing scene over its 0.45 s handle), each different
var TR = ["", "ec.transition.radialwipe", "ec.transition.ccglasswipe", "ec.transition.cctwister", "ec.transition.linearwipe", "ec.transition.gradientwipe", "ec.transition.radialwipe", "ec.transition.ccglasswipe"];
for (var k = 1; k <= N - 1; k++) {
  var e = fx(L[k], TR[k]), c = P(e, 1), t = SC[k];
  K(c, [[t, 0], [t + H, 100]], 70, 30);
  if (TR[k] == "ec.transition.linearwipe") { try { P(e, 2).setValue(-90); P(e, 3).setValue(90); } catch (x) {} }
  if (TR[k] == "ec.transition.gradientwipe") { try { P(e, 2).setValue(40); } catch (x) {} }
  if (TR[k] == "ec.transition.ccglasswipe") { try { P(e, 6).setValue(30); P(e, 7).setValue(40); } catch (x) {} }
  if (TR[k] == "ec.transition.radialwipe") { try { P(e, 5).setValue(80); } catch (x) {} }
  // a small push on the outgoing scene so no cut feels static
  K(scl(L[k]), [[t - 0.05, [100, 100]], [t + H, [106, 106]]], 70, 30);
}
// the laser: a real glow (bloom) on the hook's first 1.5 s only
var gl = fx(L[1], "ec.stylize.glow"); P(gl, 2).setValue(88); P(gl, 3).setValue(55);
K(P(gl, 4), [[0, 0.5], [1.35, 0.5], [1.6, 0]], 50, 50);

// ---------- sound ----------
function sfx(f, t, db) { var a = C.layers.add(imp(f.charAt(0) == "/" ? f : SFX + f)); a.startTime = t; if (db != null) try { a.property("ADBE Audio Group").property("ADBE Audio Levels").setValue([db, db]); } catch (x) {} return a; }
var vo1 = sfx(F + "assets/vo1.wav", 0.3, 0); var vo2 = sfx(F + "assets/vo2.wav", 15.05, 0);
var bed = sfx("bed38.wav", 0, -19); bed.outPoint = DUR;
sfx("laser.wav", 0, -3); sfx("subdrop.wav", 0.45, -8);
var S = [
  ["pluck_001.wav", 1.55, -12], ["select_003.wav", 3.15, -11], ["tick_002.wav", 3.52, -13], ["tick_002.wav", 4.06, -13], ["tick_002.wav", 4.70, -13],
  ["maximize_003.wav", 5.36, -10], ["glass_002.wav", 6.66, -9],
  ["maximize_006.wav", 7.28, -10], ["select_001.wav", 8.74, -11], ["pluck_001.wav", 9.1, -12], ["select_003.wav", 10.06, -11], ["select_003.wav", 10.76, -11], ["select_003.wav", 11.7, -11], ["scroll_002.wav", 11.75, -15], ["drop_002.wav", 13.04, -8], ["pluck_001.wav", 13.8, -11],
  ["pluck_001.wav", 15.05, -11], ["maximize_003.wav", 15.1, -11], ["click_002.wav", 15.85, -7], ["scroll_002.wav", 15.9, -15], ["confirmation_002.wav", 16.65, -10], ["drop_002.wav", 17.33, -9], ["select_003.wav", 17.69, -11], ["select_003.wav", 17.85, -11], ["tick_002.wav", 18.15, -11],
  ["tick_002.wav", 20.21, -10], ["tick_002.wav", 20.36, -10], ["tick_002.wav", 20.5, -10], ["riser.wav", 20.8, -14], ["subdrop.wav", 21.27, -7],
  ["maximize_003.wav", 23.15, -10], ["click_004.wav", 24.2, -7], ["maximize_006.wav", 24.47, -10], ["glass_002.wav", 24.6, -9], ["click_002.wav", 26.0, -6], ["confirmation_001.wav", 26.1, -9],
  ["maximize_003.wav", 26.81, -10], ["select_001.wav", 27.0, -11], ["pluck_001.wav", 27.49, -11], ["click_004.wav", 29.2, -7], ["toggle_002.wav", 29.55, -10], ["toggle_002.wav", 29.77, -10], ["toggle_002.wav", 29.99, -10],
  ["confirmation_002.wav", 30.38, -9], ["maximize_006.wav", 30.42, -11], ["tick_002.wav", 31.49, -10], ["tick_002.wav", 32.27, -10], ["tick_002.wav", 33.07, -10], ["select_001.wav", 33.45, -11], ["scroll_002.wav", 33.55, -15], ["confirmation_001.wav", 34.29, -9],
  ["pluck_001.wav", 34.75, -9], ["glass_002.wav", 35.21, -9], ["subdrop.wav", 35.65, -8], ["drop_002.wav", 35.95, -8], ["bong_001.wav", 36.3, -11]
];
for (var i = 0; i < S.length; i++) sfx(S[i][0], S[i][1], S[i][2]);
for (var j = 0; j < 7; j++) sfx("tick_001.wav", 28.6 + j * 0.08, -17);
for (var m = 0; m < 4; m++) sfx("tick_001.wav", 23.8 + m * 0.08, -15);
for (var q = 0; q < 4; q++) sfx("tick_001.wav", 30.6 + q * 0.08, -17);
for (var w = 1; w <= N - 1; w++) sfx("whoosh.wav", SC[w] - 0.12, -11);
sfx("whoosh.wav", 35.52, -9);

p.save(new File(F + "edit.ecproj"));
"edit built: " + C.numLayers + " layers";
