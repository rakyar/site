/* Rakyar sitesi · sahne ve arayüz
   Tek tuval: kum zemin (piksel gölgelendirici) ve zerre heykeller (nokta). Duraklar arasında zerreler kuma çöker, yeni biçimde kabarır.
   Derlemede (derle.cjs) logo verisi, içerik ve heykel kodu yer tutuculara yerleştirilir; çıktı yayin/rakyar.js olur. */
(function () {
"use strict";
var VERI={"parca":[[[29.96,25.76],[26.69,24.13],[23.01,22.69],[19.76,21.75],[16.01,21.01],[15.25,20.79],[14.77,20.58],[13.88,20.02],[13.12,19.28],[12.54,18.41],[12.08,17.18],[11.95,15.87],[12.09,14.83],[12.25,14.33],[12.7,13.38],[13.34,12.55],[14.85,11.14],[16.18,10.07],[18.4,8.55],[20.65,7.31],[23.3,6.17],[24.82,5.66],[27.48,5],[29.05,4.74],[31.51,4.52],[33.33,4.5],[36.02,4.69],[37.47,4.91],[39.93,5.46],[41.75,6.02],[44.12,6.98],[46.28,8.09],[48.58,9.56],[49.51,10.48],[50.06,11.36],[50.42,12.34],[50.55,13.11],[50.55,14.15],[50.4,14.92],[50.02,15.89],[49.46,16.77],[48.72,17.51],[47.86,18.09],[44.84,19.6],[41.88,21.33],[38.86,23.41],[35.97,25.69],[35.06,26.23],[33.8,26.62],[32.48,26.67],[31.19,26.38]],[[31.69,34.51],[31.65,38.55],[31.85,42.63],[32.48,47.89],[32.93,50.43],[33.65,53.77],[33.68,54.82],[33.41,56.12],[32.81,57.3],[31.92,58.28],[30.82,59],[29.56,59.41],[28.77,59.5],[27.71,59.42],[25.83,59.03],[22.86,58.13],[20.81,57.27],[18.83,56.26],[17.16,55.23],[14.64,53.33],[13.02,51.85],[11.02,49.62],[9.75,47.92],[8.09,45.17],[6.9,42.58],[6.18,40.52],[5.62,38.43],[5.12,35.42],[4.96,32.63],[5.11,29.54],[5.4,27.54],[5.78,25.75],[6.02,24.99],[6.51,24.06],[7,23.44],[7.59,22.9],[8.72,22.23],[9.47,21.97],[10.25,21.84],[11.3,21.85],[13.81,22.32],[16.56,23.02],[18.91,23.79],[21.65,24.88],[24.45,26.25],[27.47,28.04],[30,29.8],[30.87,30.8],[31.45,31.98],[31.69,33.01]],[[36.45,29.19],[38.32,27.57],[40.28,26.01],[43.9,23.51],[46.03,22.24],[48.53,20.92],[50.64,19.95],[51.64,19.68],[52.67,19.62],[53.69,19.78],[54.66,20.13],[55.74,20.84],[56.45,21.59],[56.99,22.47],[57.97,25.25],[58.61,27.97],[58.88,29.86],[59.04,32.34],[59,34.36],[58.74,36.92],[58.37,38.85],[57.89,40.69],[56.94,43.36],[56.1,45.19],[54.67,47.69],[53.1,49.87],[51.75,51.44],[50.28,52.92],[48.17,54.68],[45.69,56.35],[44.52,56.89],[43.51,57.1],[41.97,57.02],[40.99,56.7],[40.53,56.47],[39.49,55.71],[38.83,54.92],[38.33,54.02],[36.86,49.57],[35.87,45.73],[35.07,41.65],[34.52,37.51],[34.22,33.53],[34.36,32.28],[34.8,31.1],[35.52,30.07]]],"zerre":[[57.55,8.95,0.3],[23.97,1.38,0.7],[9.29,15.58,0.3],[50.28,5.93,0.46],[43.64,1.47,0.46],[7.45,12.11,0.46],[11.5,12.96,0.7],[45.85,-0.05,0.46],[26,-3.88,0.7],[54.29,7.97,0.3],[56.84,11.29,0.46],[41.95,1.57,0.46],[14.32,7.8,1.5],[10.36,13.87,0.3],[20.34,5.17,1.5],[17.39,2.26,1.05],[29.53,-0.85,1.05],[23.96,3.45,0.46],[40.59,-4.39,0.46],[52.84,11.28,0.3],[19.18,2.47,0.3],[21.04,-1.49,0.7],[21.54,1.98,1.05],[55.89,-2.58,0.46],[35.66,2.17,0.46],[32.43,-1.17,0.7],[5.3,13.16,0.7],[6.25,45.05,1.05],[2.63,34.69,1.05],[-2.24,32.97,0.46],[3.66,48.42,1.05],[-0.54,37.01,0.3],[30.03,64.98,0.3],[20.61,63.02,0.3],[10.22,53.32,0.7],[5.78,21.3,1.05],[1.83,28.55,0.46],[4.88,39.9,0.46],[4.72,43.66,0.46],[24.52,60.39,1.05],[3.15,27.46,0.3],[32.89,59.1,0.7],[13.96,59.37,0.46],[5,56.94,0.3],[7.72,21.6,0.46],[7.16,57.8,0.3],[3.24,45.96,0.7],[27.31,65.34,0.3],[-2.96,44.85,0.46],[4.17,54.94,0.46],[2.45,52.56,0.3],[3.82,30.05,0.46],[2.29,23.52,0.46],[30.21,61.16,0.7],[5.3,59.13,0.46],[13.99,62.79,0.3],[29.78,68.47,0.3],[28.42,66.19,0.46],[-1.33,35.75,0.46],[5.45,50.46,0.46],[1.54,37,0.7],[33.89,62.74,0.46],[27.13,60.64,0.46],[11.52,62.92,0.3],[59.23,41.66,0.46],[60.07,42.75,0.46],[51.43,54.54,0.46],[58.09,19.91,1.5],[62.23,38.94,0.46],[49.23,55.44,0.7],[61.65,49.39,0.3],[56.75,48.5,0.46],[50.07,60.06,1.05],[58.61,45.82,1.05],[63.54,18.66,0.3],[60.86,19.86,0.7],[51.75,61.83,0.3],[63.22,47.8,0.7],[55.34,50.79,0.7],[62,26.97,1.05],[60.56,30.84,0.46],[59.85,51.95,0.7],[59.96,16.95,0.46],[38.01,65.82,0.3],[58.7,17.49,0.46],[59.04,23.48,0.46],[42.41,61.06,0.3],[65.69,18.73,0.46],[47.4,58.61,0.3],[48.13,56.63,0.46],[47.44,60.88,0.7],[52.48,53.58,0.46],[55.09,53.12,0.7],[65.47,25.36,0.3]],"kare":{"cav":["gorsel/cav-1.jpg","gorsel/cav-2.jpg","gorsel/cav-3.jpg","gorsel/cav-4.jpg"],"te":["gorsel/tiny-empire-1.jpg","gorsel/tiny-empire-2.jpg","gorsel/tiny-empire-3.jpg","gorsel/tiny-empire-4.jpg"]}};
var TAU = Math.PI * 2, AZ = window.matchMedia("(prefers-reduced-motion: reduce)"), kok = document.documentElement;

/* ================= Durum: yalnız dil. Tarayıcı Türkçeyse Türkçe, değilse İngilizce açılır; ziyaretçinin seçimi hatırlanır. ================= */
var DILLER = ["tr", "en"];
var durum = { v: 3, dil: "en" };            /* varsayılan dil İngilizce; TR düğmesi seçilirse hatırlanır */
try { var kayitli = window.localStorage.getItem("rakyar-dil-2"); if (DILLER.indexOf(kayitli) >= 0) durum.dil = kayitli; } catch (e) {}
function hareketsiz() { return AZ.matches; }

/* Rakyar sitesi · içerik: duraklar, cümleler ve arayüz sözleri (Türkçe ve İngilizce).
   Derlemede rakyar.js içine alınır; betiksiz düz sayfa da buradan üretilir. */
/* Açılış cümlesi seçenekleri: a İki iş (seçildi), b Başlangıç, c Düz. (Eski İz cümlesi: "Yaptığın şey iz bırakır." / "What you make leaves a trace.", kurucu A'yı seçince çıktı.) Hangisinin kullanılacağı AYAR.cumle ile seçilir. */
var CUMLE = { a: { tr: "Bir sürüş günlüğü ve sincapların kurduğu bir köy.", en: "A drive log and a village built by squirrels." }, b: { tr: "Küçük başlangıçlar, bambaşka dünyalar.", en: "Small beginnings. Different worlds." }, c: { tr: "Oyun ve uygulama yapıyoruz.", en: "We make games and apps." } };
var ISLER = [
  { id: "rakyar", ad: { tr: "Rakyar", en: "Rakyar" }, tur: { tr: "Bağımsız oyun ve uygulama stüdyosu", en: "Independent game and app studio" }, soz: null, git: { tr: "Stüdyoyu tanı", en: "About the studio" },
    ayr: { tur: { tr: "Stüdyo", en: "The studio" },
      metin: { tr: ["Rakyar oyun ve uygulama yapar. Şimdilik iki iş var: iOS ve Android için sürüş günlüğü CAV ve sincapların şeker küpü taşıyarak köy kurduğu oyun Tiny Empire."], en: ["Rakyar makes games and apps. Right now: CAV, a drive log for iOS and Android, and Tiny Empire, a village game where squirrels haul sugar cubes."] } } },
  { id: "cav", ad: { tr: "CAV", en: "CAV" }, tur: { tr: "Uygulama · iOS ve Android · Geliştiriliyor", en: "App · iOS and Android · In development" }, soz: { tr: "Her sürüş bir çizgi bırakır. CAV onu saklar.", en: "Every drive leaves a line. CAV keeps it." }, git: { tr: "İncele", en: "Read more" },
    ayr: { tur: { tr: "Uygulama", en: "App" },
      metin: { tr: ["CAV bir sürüş günlüğü. İzin verdiğinde rotayı telefonunda kaydeder, sonra her sürüşü haritada ya da listede kendi sürüş istatistiklerinle gösterir."], en: ["CAV is a drive log. With your permission it records the route on your phone, then shows each drive on a map or in a list with your own driving statistics."] },
      kunye: { tr: [["Tür", "Sürüş günlüğü"], ["Platform", "iOS, Android"], ["Durum", "Geliştiriliyor"]], en: [["Type", "Drive log"], ["Platform", "iOS, Android"], ["Status", "In development"]] },
      kare: "cav", kareNot: { tr: "Konsept filminden dört kare. Uygulama ekranı değil.", en: "Four frames from the concept film. Not app screens." } } },
  { id: "tiny-empire", ad: { tr: "Tiny Empire", en: "Tiny Empire" }, tur: { tr: "Oyun · Geliştiriliyor", en: "Game · In development" }, soz: { tr: "Her şey bir şeker küpüyle başlar.", en: "It starts with a sugar cube." }, git: { tr: "İncele", en: "Read more" },
    ayr: { tur: { tr: "Oyun", en: "Game" },
      metin: { tr: ["Sincaplar tek bir şeker küpünü köye çevirir. Üretir, yük taşır, yeni iş yerleri açarlar. Onlara ad verir, ekipleri kurar, kimin nerede çalışacağına sen karar verirsin."], en: ["Squirrels turn one sugar cube into a village. They produce, haul loads and open new workshops. You name them, put crews together and decide who works where."] },
      kunye: { tr: [["Tür", "Köy kurma oyunu"], ["Durum", "Geliştiriliyor"]], en: [["Type", "Village-building game"], ["Status", "In development"]] },
      kare: "te", kareNot: { tr: "Konsept filminden dört kare. Oyun içi görüntü değil.", en: "Four frames from the concept film. Not in-game footage." } } },
  { id: "atolye", ad: { tr: "Atölye", en: "Workshop" }, tur: { tr: "Üç prototip · Sınanıyor", en: "Three prototypes · In testing" }, soz: { tr: "Kanal kaz. İkinci sinyali dinle. Handa takas yap.", en: "Dig a channel. Listen for a second signal. Trade at the inn." }, git: { tr: "Üçüne bak", en: "See all three" },
    ayr: { tur: { tr: "Üç prototip", en: "Three prototypes" },
      liste: { tr: [["Dereyi Aç", "Çakılı kaz, kanalı aç, suyu kayık geçene kadar yürüt."], ["İkinci Sinyal", "Deniz dibini dedektörle tara. Tenekeyi kaldır, bir daha dinle. Altında ikinci bir sinyal olabilir."], ["Emanet Hanı", "İnsanların unutmadığı bir handa eşya alıp sat. İlk gün yaptığın iyilik günler sonra kapıdan geri girer."]], en: [["Dereyi Aç", "Dig a channel through the gravel and lead the water until the boat can pass."], ["İkinci Sinyal", "Sweep the seabed with a detector. Lift the tin can and listen again. There may be a second signal underneath."], ["Emanet Hanı", "Trade objects at an inn where people remember. The favour you did on day one walks back in through the door days later."]] },
      dip: { tr: "Çalışma adları. Hâlâ sınadığımız erken prototipler; hiçbiri duyurulmuş bir ürün değil.", en: "Working titles. Early prototypes we are still testing; none of them is an announced product." } } },
  { id: "iletisim", ad: { tr: "İletişim", en: "Contact" }, tur: { tr: "Kumun üstünde gezin", en: "Move across the sand" }, soz: { tr: "Kumda iz bırak.", en: "Leave a mark in the sand." }, git: null }
];
var METIN = {
  tr: { yaz: "Bize yaz +", kaydir: "Kaydır ↓", geri: "Geri", duraklar: "Duraklar", iyaz: "Bize yaz", itakip: "Takip et", eposta: "e-posta adresi eklenecek", sosyal: "sosyal hesaplar eklenecek" },
  en: { yaz: "Write to us +", kaydir: "Scroll ↓", geri: "Back", duraklar: "Stops", iyaz: "Write to us", itakip: "Follow", eposta: "e-mail address to be added", sosyal: "social accounts to be added" }
};

/* İletişim: boş bırakılan alan sitede "eklenecek" notuyla görünür ve derleme uyarır. sosyal: [{ ad: "Instagram", url: "https://..." }] */
var ILETISIM = { eposta: "info@rakyar.com", sosyal: [] };
/* Kabuk ve açılış cümlesi kurucunun kararıyla sabit: gece kabuğu, İz cümlesi. */
var AYAR = { kabuk: "gece", cumle: "a" };
/* ================= Renkler: göğün üstü, ufuk, dev ad, kumun aydınlığı ve gölgesi, zerrenin aydınlığı ve gölgesi, vurgular ================= */
var GECE = [
  { sz: "#0C0A12", sh: "#2B2638", sd: "#352F46", ka: "#8F879C", kb: "#16131E", c0: "#F5F1EA", c0s: "#5C566A", c1: "#EE5C82", c3: "#EE5C82", yazi: "#F2F0EA", soluk: "#A7A2B3", g: 1 },
  { sz: "#020403", sh: "#101915", sd: "#1A2A1F", ka: "#5C6A62", kb: "#080C0A", c0: "#F2F4EC", c0s: "#4B544E", c1: "#C8FF3D", c3: "#FFC46B", c4: "#FF3B2F", yazi: "#F2F4EC", soluk: "#9CA59D", g: 1 },
  { sz: "#05201D", sh: "#145349", sd: "#1B6C5F", ka: "#5FA08B", kb: "#07302B", c0: "#FFF8DF", c0s: "#8FA291", c1: "#E8A15C", c3: "#9FBE6B", yazi: "#FBF3D5", soluk: "#A9C7B7", g: 1 },
  { sz: "#0B0E14", sh: "#262D3A", sd: "#323B4B", ka: "#838C9D", kb: "#131722", c0: "#EEF0F3", c0s: "#565D6A", c1: "#EE5C82", c3: "#EE5C82", yazi: "#EEF0F3", soluk: "#A2A8B4", g: 1 },
  { sz: "#100A10", sh: "#35222F", sd: "#4C2E41", ka: "#9A8794", kb: "#1B121A", c0: "#F5F1EA", c0s: "#6A5A66", c1: "#FF6B92", c3: "#FF6B92", yazi: "#F5EEF0", soluk: "#B5A4AD", g: 1 }
];
var GUNDUZ0 = { sz: "#E7E4DB", sh: "#F8F7F3", sd: "#DCD8CD", ka: "#F7F6F2", kb: "#C6C2B6", c0: "#77738A", c0s: "#1B1824", c1: "#B52246", c3: "#B52246", yazi: "#24212F", soluk: "#625E6C", g: 0 };
function ekle(p, o) { var q = {}, k; for (k in p) q[k] = p[k]; for (k in o) q[k] = o[k]; return q; }
var GUNDUZ = [GUNDUZ0, ekle(GUNDUZ0, { c1: "#5C8A00", c3: "#C28A1E" }), ekle(GUNDUZ0, { c1: "#DE6A12", c3: "#4C9A33" }), GUNDUZ0, GUNDUZ0];
var PALET = { gece: GECE, gunduz: GUNDUZ, karisik: [GUNDUZ[0], GECE[1], GECE[2], GUNDUZ[3], GUNDUZ[4]] };
function hex(s) { return [parseInt(s.substr(1, 2), 16) / 255, parseInt(s.substr(3, 2), 16) / 255, parseInt(s.substr(5, 2), 16) / 255]; }
function kar3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }

/* ================= Yardımcılar ================= */
function rasgele(tohum) { var s = tohum >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function halton(i, b) { var f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }
function sik(v, a, b) { return v < a ? a : v > b ? b : v; }
function yumus(t) { return t * t * (3 - 2 * t); }
function pay(n, o) { var top = 0, t = 0, k, i = 0; o.forEach(function (v) { top += v; }); k = o.map(function (v) { var c = Math.floor(v / top * n); t += c; return c; }); while (t < n) { k[i % k.length]++; t++; i++; } return k; }

/* ================= Heykeller: zerre konumu, yüzey yönü, rol (0 gövde, 1 vurgu, 2 soluk, 3 ikinci renk), boy ================= */
function Yapi(n) { this.n = n; this.p = new Float32Array(n * 3); this.q = new Float32Array(n * 3); this.m = new Float32Array(n * 3); this.i = 0; }
Yapi.prototype.ek = function (x, y, z, nx, ny, nz, rol, boy, u) {
  if (this.i >= this.n) return; var a = this.i++ * 3;
  this.p[a] = x; this.p[a + 1] = y; this.p[a + 2] = z; this.q[a] = nx; this.q[a + 1] = ny; this.q[a + 2] = nz; this.m[a] = rol; this.m[a + 1] = boy; this.m[a + 2] = u === undefined ? -1 : u;
};
Yapi.prototype.bitir = function (rnd) { var k = this.i, j, a, c; if (!k) return this; while (this.i < this.n) { j = Math.floor(rnd() * k) * 3; a = this.i * 3; for (c = 0; c < 3; c++) { this.p[a + c] = this.p[j + c]; this.q[a + c] = this.q[j + c]; this.m[a + c] = this.m[j + c]; } this.i++; } return this; };
function kure(Y, k, cx, cy, cz, r, rol, boy, yari) { for (var i = 0; i < k; i++) { var t = (i + .5) / k, y = yari ? t : 1 - 2 * t, rr = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.399963, nx = Math.cos(a) * rr, nz = Math.sin(a) * rr; Y.ek(cx + nx * r, cy + y * r, cz + nz * r, nx, y, nz, rol, boy); } }
function silindir(Y, k, cx, y0, cz, r, h, rol, boy, rnd) { for (var i = 0; i < k; i++) { var a = rnd() * TAU, c = Math.cos(a), s = Math.sin(a); Y.ek(cx + c * r, y0 + rnd() * h, cz + s * r, c, 0, s, rol, boy); } }
function koni(Y, k, cx, y0, cz, r, h, rol, boy, rnd) { var ny = r / h, L = Math.hypot(1, ny); for (var i = 0; i < k; i++) { var a = rnd() * TAU, t = 1 - Math.sqrt(rnd()), c = Math.cos(a), s = Math.sin(a), rr = r * (1 - t); Y.ek(cx + c * rr, y0 + t * h, cz + s * rr, c / L, ny / L, s / L, rol, boy); } }
function kutu(Y, k, x0, x1, y0, y1, z0, z1, rol, boy, rnd, alt) {
  var dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, A = [dy * dz, dy * dz, dx * dy, dx * dy, dx * dz, alt ? dx * dz : 0], c = pay(k, A), i, f, u, v;
  for (f = 0; f < 6; f++) for (i = 0; i < c[f]; i++) {
    u = rnd(); v = rnd();
    if (f === 0) Y.ek(x1, y0 + u * dy, z0 + v * dz, 1, 0, 0, rol, boy); else if (f === 1) Y.ek(x0, y0 + u * dy, z0 + v * dz, -1, 0, 0, rol, boy);
    else if (f === 2) Y.ek(x0 + u * dx, y0 + v * dy, z1, 0, 0, 1, rol, boy); else if (f === 3) Y.ek(x0 + u * dx, y0 + v * dy, z0, 0, 0, -1, rol, boy);
    else if (f === 4) Y.ek(x0 + u * dx, y1, z0 + v * dz, 0, 1, 0, rol, boy); else Y.ek(x0 + u * dx, y0, z0 + v * dz, 0, -1, 0, rol, boy);
  }
}
function cember(Y, k, c, r, U, W, rol, boy, rnd) { for (var i = 0; i < k; i++) { var a = TAU * (i + rnd() * .6) / k, co = Math.cos(a), si = Math.sin(a), dx = U[0] * co + W[0] * si, dy = U[1] * co + W[1] * si, dz = U[2] * co + W[2] * si, j = 1 + (rnd() - .5) * .03; Y.ek(c[0] + dx * r * j, c[1] + dy * r * j, c[2] + dz * r * j, dx, dy, dz, rol, boy); } }
function icinde(P, x, y) { var c = false, i, j, n = P.length, a, b; for (i = 0, j = n - 1; i < n; j = i++) { a = P[i]; b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }

/* İç gövde: zerre yüzeyinin hemen altında duran opak, ışık alan kabuk. Zerreler dokuyu verir, hacmi gövde taşır;
   zerrelerin arasından arkadaki yüz ya da heykelin içi görünmez. Üçgen köşeleri art arda [x, y, z, nx, ny, nz, rol]. Alt yüz yok. */
function govdeKutu(x0, x1, y0, y1, z0, z1) {
  var G = [], yuz = function (n, a, b, c, d) { [a, b, c, a, c, d].forEach(function (p) { G.push(p[0], p[1], p[2], n[0], n[1], n[2], 0); }); };
  yuz([1, 0, 0], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]); yuz([-1, 0, 0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [x0, y0, z0]);
  yuz([0, 0, 1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [x0, y0, z1]); yuz([0, 0, -1], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0]);
  yuz([0, 1, 0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
  return G;
}

/* Çokgenin içindeki bir noktanın kenara uzaklığı ve kenara doğru birim yön. */
function kenar(Q, x, y) {
  var en = 1e9, bx = 0, by = 0, i, a, b, ex, ey, t, px, py, d;
  for (i = 0; i < Q.length; i++) { a = Q[i]; b = Q[(i + 1) % Q.length]; ex = b[0] - a[0]; ey = b[1] - a[1]; t = sik(((x - a[0]) * ex + (y - a[1]) * ey) / (ex * ex + ey * ey), 0, 1); px = a[0] + ex * t; py = a[1] + ey * t; d = (px - x) * (px - x) + (py - y) * (py - y); if (d < en) { en = d; bx = px; by = py; } }
  d = Math.sqrt(en) || 1e-6; return [d, (bx - x) / d, (by - y) / d];
}
/* Rakyar işareti: üç parça çakıl gibi bombeli; kenara doğru incelir, yüzey yönü kenarda dışa döner. 94 zerre çevresinde
   derinliğe dağılır. Karşıdan bakınca logonun kendisi. */
function heykelIsaret(n) {
  var Y = new Yapi(n), rnd = rasgele(5), P = VERI.parca, Z = VERI.zerre, s = 1.30 / 55, d = .105, cy = .80, RB = 7.2, k = pay(n, [.87, .13]);
  function W(x, y) { return [(x - 32) * s, (32 - y) * s + cy]; }
  var alan = P.map(function (Q) { var A = 0, i, a, b; for (i = 0; i < Q.length; i++) { a = Q[i]; b = Q[(i + 1) % Q.length]; A += a[0] * b[1] - b[0] * a[1]; } return Math.abs(A) / 2; });
  var kf = pay(k[0], alan), kg = pay(k[1], Z.map(function (g) { return g[2] * g[2] + .08; }));
  P.forEach(function (Q, a) {
    var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, h = 1 + a * 977, c = 0, x, y, w, on, ke, t, z, nz;
    Q.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
    while (c < kf[a]) {
      x = x0 + halton(h, 2) * (x1 - x0); y = y0 + halton(h, 3) * (y1 - y0); h++; if (!icinde(Q, x, y)) continue;
      ke = kenar(Q, x, y); t = Math.min(1, ke[0] / RB);
      /* İnce kabuk: kenar bandı sık kalır (ışıklı çizgi), iç yüzey seyrelir; ön ve arka yüzün arasından arkadaki sahne görünür.
         Reddedilen zerre de sayılır, böylece toplam gerçekten azalır (eksik kalan bitir() ile üst üste biner). */
      if (rnd() > .09 + .91 * Math.pow(1 - t, 2.6)) { c++; continue; }
      nz = Math.sqrt(t * (2 - t)); z = d * nz; w = W(x, y); on = rnd() < .5;      /* ön ve arka yüz rasgele: sıra numarasına bağlanırsa yüzeyde blok blok boşluk kalır */
      Y.ek(w[0], w[1], on ? z : -z, ke[1] * (1 - t) + (rnd() - .5) * .1, -ke[2] * (1 - t) + (rnd() - .5) * .1, (on ? 1 : -1) * (nz + .02), 0, .0125 + rnd() * .004); c++;
    }
  });
  Z.forEach(function (g, a) { var w = W(g[0], g[1]); kure(Y, kg[a], w[0], w[1], (rnd() - .5) * .44, g[2] * s, 0, .0115); });
  return Y.bitir(rnd);
}

/* CAV: bir kıyı parçası. Yol kıyı boyunca kıvrılır, deniz önde, tepeler arkada; yol vurgu rengiyle yanar. */
var YOL = (function () {
  var C = [[-.86, .10], [-.56, .24], [-.30, .08], [-.06, .20], [.16, .00], [.38, .12], [.58, -.10], [.86, .02]], pts = [], L = [0], n = C.length, i, k, t;
  function cr(a, b, c, d, t) { var t2 = t * t, t3 = t2 * t; return .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); }
  for (i = 0; i < n - 1; i++) for (k = 0; k < 20; k++) { t = k / 20; pts.push([cr(C[Math.max(0, i - 1)][0], C[i][0], C[i + 1][0], C[Math.min(n - 1, i + 2)][0], t), cr(C[Math.max(0, i - 1)][1], C[i][1], C[i + 1][1], C[Math.min(n - 1, i + 2)][1], t)]); }
  pts.push(C[n - 1]);
  for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  function at(u) { var dd = sik(u, 0, 1) * L[L.length - 1], lo = 0, hi = L.length - 1, m, a, b, seg, f; while (hi - lo > 1) { m = (lo + hi) >> 1; if (L[m] <= dd) lo = m; else hi = m; } a = pts[lo]; b = pts[hi]; seg = L[hi] - L[lo] || 1; f = (dd - L[lo]) / seg; return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, tx: (b[0] - a[0]) / seg, tz: (b[1] - a[1]) / seg }; }
  function zAt(x) { var lo = 0, hi = pts.length - 1, m, f; if (x <= pts[0][0]) return pts[0][1]; if (x >= pts[hi][0]) return pts[hi][1]; while (hi - lo > 1) { m = (lo + hi) >> 1; if (pts[m][0] <= x) lo = m; else hi = m; } f = (x - pts[lo][0]) / ((pts[hi][0] - pts[lo][0]) || 1); return pts[lo][1] + (pts[hi][1] - pts[lo][1]) * f; }
  return { at: at, zAt: zAt };
})();
function yuks(x, z) {
  var dz = z - YOL.zAt(x), hr = .26 + .035 * Math.sin(x * 3.1), g;
  if (dz > .15) return .10;
  if (dz > .09) { g = yumus((dz - .09) / .06); return hr + (.10 - hr) * g; }
  if (dz > -.09) return hr;
  g = yumus(sik((-dz - .09) / .40, 0, 1));
  return hr + g * (.36 + .17 * Math.sin(x * 4.3 + 1) * Math.cos(z * 5.1) + .06 * Math.sin(x * 9 + z * 7));
}
function heykelCav(n) {
  var Y = new Yapi(n), rnd = rasgele(11), X = .86, Zs = .52, k = pay(n, [.56, .17, .17, .02, .03, .045, .005]), i, c, x, z, y, e = .006, nx, nz, L, p, o, u, j, per, t;
  for (c = 0, i = 1; c < k[0]; i++) {
    x = -X + halton(i, 2) * 2 * X; z = -Zs + halton(i, 3) * 2 * Zs; y = yuks(x, z);
    if (y <= .101) { if (rnd() > .42) continue; Y.ek(x, y + Math.sin(x * 40 + z * 9) * .004, z, 0, 1, 0, 2, .0095); c++; continue; }
    nx = -(yuks(x + e, z) - yuks(x - e, z)) / (2 * e); nz = -(yuks(x, z + e) - yuks(x, z - e)) / (2 * e); L = Math.hypot(nx, 1, nz);
    Y.ek(x, y, z, nx / L, 1 / L, nz / L, 0, .0125 + rnd() * .003); c++;
  }
  per = 4 * X + 4 * Zs;
  for (c = 0; c < k[1]; c++) {
    t = rnd() * per;
    if (t < 2 * X) { x = -X + t; z = Zs; nx = 0; nz = 1; } else if (t < 4 * X) { x = -X + (t - 2 * X); z = -Zs; nx = 0; nz = -1; } else if (t < 4 * X + 2 * Zs) { x = X; z = -Zs + (t - 4 * X); nx = 1; nz = 0; } else { x = -X; z = -Zs + (t - 4 * X - 2 * Zs); nx = -1; nz = 0; }
    Y.ek(x, rnd() * yuks(x, z), z, nx, 0, nz, 0, .012);
  }
  for (c = 0; c < k[2]; c++) { u = (c + rnd()) / k[2]; p = YOL.at(u); o = (rnd() - .5) * .052; x = p.x - p.tz * o; z = p.z + p.tx * o; Y.ek(x, yuks(p.x, p.z) + .013, z, 0, 1, 0, 1, .0135, u); }
  for (j = 0; j < 12; j++) { p = YOL.at((j + .5) / 12); x = p.x + p.tz * .06; z = p.z - p.tx * .06; y = yuks(x, z); c = Math.floor(k[3] / 12); for (i = 0; i < c; i++) { if (i < c * .55) Y.ek(x, y + .075 * i / (c * .55), z, 0, 0, 1, 2, .007); else Y.ek(x + (rnd() - .5) * .016, y + .08 + (rnd() - .5) * .016, z + (rnd() - .5) * .016, 0, 1, 0, 3, .012); } }
  p = YOL.at(.035); y = yuks(p.x, p.z); c = k[4];
  for (i = 0; i < c * .3; i++) Y.ek(p.x, y + .15 * i / (c * .3), p.z, 0, 0, 1, 0, .008);
  kure(Y, Math.floor(c * .7), p.x, y + .17, p.z, .028, 0, .011);
  p = YOL.at(.965); y = yuks(p.x, p.z); c = k[5];
  for (i = 0; i < c * .2; i++) Y.ek(p.x, y + .25 * i / (c * .2), p.z, 0, 0, 1, 1, .009, .99);
  kure(Y, Math.floor(c * .5), p.x, y + .28, p.z, .042, 1, .012);
  cember(Y, c - Math.floor(c * .2) - Math.floor(c * .5) - 1, [p.x, y + .016, p.z], .085, [1, 0, 0], [0, 0, 1], 1, .011, rnd);
  for (i = 0; i < k[6]; i++) { u = rnd() * TAU; t = Math.acos(rnd()); o = .95 + rnd() * .45; Y.ek(Math.cos(u) * Math.sin(t) * o * 1.15, .25 + Math.cos(t) * o * .9, Math.sin(u) * Math.sin(t) * o, 0, 1, 0, 2, .005 + rnd() * .006); }
  return Y.bitir(rnd);
}

/* Tiny Empire: şeker küpü; üstünde çimen, iki kulübe, dört çam, bir patika ve küçük bir şeker yığını. */
function heykelKup(n) {
  var Y = new Yapi(n), rnd = rasgele(23), a = .46, h = .66, k = pay(n, [.44, .13, .06, .035, .03, .045, .02, .03, .10, .012, .02, .03, .022]), i, c, f, u, v, x, z, w, p, t;
  function patika(w) { return [-.10 + .56 * w, .02 + .12 * Math.sin(w * 5) + .22 * w]; }
  var PT = []; for (i = 0; i <= 40; i++) PT.push(patika(i / 40));
  function yolda(x, z) { for (var q = 0; q < PT.length; q++) if (Math.hypot(PT[q][0] - x, PT[q][1] - z) < .042) return true; return false; }
  var AYAK = [[-.15, -.12, .135], [.19, -.24, .10], [-.36, -.32, .05], [-.37, .06, .05], [.36, -.34, .05], [.04, -.38, .05], [.14, .33, .07], [.31, .08, .075]];
  function dolu(x, z) { for (var q = 0; q < AYAK.length; q++) if (Math.hypot(AYAK[q][0] - x, AYAK[q][1] - z) < AYAK[q][2]) return true; return false; }
  for (i = 0; i < k[0]; i++) { f = i % 4; c = (i >> 2) + 1 + f * 7919; u = halton(c, 2) * 2 - 1; v = halton(c, 3); t = rnd() < .07 ? .02 + rnd() * .008 : .0115 + rnd() * .003; if (f === 0) Y.ek(a, v * h, u * a, 1, 0, 0, 0, t); else if (f === 1) Y.ek(-a, v * h, u * a, -1, 0, 0, 0, t); else if (f === 2) Y.ek(u * a, v * h, a, 0, 0, 1, 0, t); else Y.ek(u * a, v * h, -a, 0, 0, -1, 0, t); }
  for (c = 0, i = 1; c < k[1]; i++) { x = (halton(i, 2) * 2 - 1) * a; z = (halton(i, 3) * 2 - 1) * a; if (yolda(x, z) || dolu(x, z)) continue; Y.ek(x, h + .004, z, (rnd() - .5) * .25, 1, (rnd() - .5) * .25, 3, .013); c++; }
  var KEN = [[-a, 0, -a, -a, h, -a], [a, 0, -a, a, h, -a], [a, 0, a, a, h, a], [-a, 0, a, -a, h, a], [-a, h, -a, a, h, -a], [a, h, -a, a, h, a], [a, h, a, -a, h, a], [-a, h, a, -a, h, -a], [-a, 0, -a, a, 0, -a], [a, 0, -a, a, 0, a], [a, 0, a, -a, 0, a], [-a, 0, a, -a, 0, -a]], kk = pay(k[2], KEN.map(function () { return 1; }));
  KEN.forEach(function (q, e) { for (var j = 0; j < kk[e]; j++) { var t = (j + .5) / kk[e], px = q[0] + (q[3] - q[0]) * t, py = q[1] + (q[4] - q[1]) * t, pz = q[2] + (q[5] - q[2]) * t; Y.ek(px, py, pz, px, py - h / 2, pz, 0, .014); } });
  for (i = 0; i < k[3]; i++) { w = (i + rnd()) / k[3]; p = patika(w); x = sik(p[0] + (rnd() - .5) * .05, -a, a); z = sik(p[1] + (rnd() - .5) * .05, -a, a); Y.ek(x, h + .007, z, 0, 1, 0, 0, .012); }
  silindir(Y, k[4], -.15, h, -.12, .105, .11, 0, .012, rnd); kure(Y, k[5], -.15, h + .11, -.12, .145, 1, .013, true);
  silindir(Y, k[6], .19, h, -.24, .078, .08, 0, .012, rnd); kure(Y, k[7], .19, h + .08, -.24, .108, 1, .0125, true);
  var CAM = [[-.36, -.32], [-.37, .06], [.36, -.34], [.04, -.38]], kc = pay(k[8], [1, 1, 1, 1]), kt = pay(k[9], [1, 1, 1, 1]);
  CAM.forEach(function (q, e) { silindir(Y, kt[e], q[0], h, q[1], .012, .04, 0, .009, rnd); koni(Y, kc[e], q[0], h + .04, q[1], .068, .21 + (e % 2) * .04, 3, .0125, rnd); });
  var YIGIN = [[.11, 0, .33], [.165, 0, .345], [.135, .05, .335]], ky = pay(k[10], [1, 1, 1]);
  YIGIN.forEach(function (q, e) { kutu(Y, ky[e], q[0] - .025, q[0] + .025, h + q[1], h + q[1] + .05, q[2] - .025, q[2] + .025, 0, .011, rnd, false); });
  for (i = 0; i < k[11]; i++) { u = rnd() * TAU; v = .8 + rnd() * .5; Y.ek(Math.cos(u) * v, .1 + rnd() * 1.4, Math.sin(u) * v, 0, 1, 0, 2, .006 + rnd() * .007); }
  /* El arabası: kasa, iki teker ve üstünde üç küp şeker. */
  var ar = pay(k[12], [.5, .2, .3]), ax = .31, az = .08, ay = h + .028, yk = pay(ar[2], [1, 1, 1]);
  kutu(Y, ar[0], ax - .05, ax + .05, ay, ay + .034, az - .028, az + .028, 1, .011, rnd, true);
  cember(Y, Math.floor(ar[1] / 2), [ax - .02, h + .024, az + .032], .022, [1, 0, 0], [0, 1, 0], 0, .009, rnd); cember(Y, ar[1] - Math.floor(ar[1] / 2), [ax - .02, h + .024, az - .032], .022, [1, 0, 0], [0, 1, 0], 0, .009, rnd);
  [[-.026, 0], [.006, .004], [-.01, .022]].forEach(function (q, e) { kutu(Y, yk[e], ax + q[0] - .014, ax + q[0] + .014, ay + .034 + q[1], ay + .062 + q[1], az - .014, az + .014, 0, .009, rnd, false); });
  Y.govde = govdeKutu(-a + .012, a - .012, 0, h - .012, -a + .012, a - .012);      /* küpün içi dolu dursun */
  return Y.bitir(rnd);
}

/* Atölye: yan yana üç küçük iş. Çakılın içinden açılan kanal, ikinci sinyal, içinde emanet duran han kemeri. */
function heykelAtolye(n) {
  var Y = new Yapi(n), rnd = rasgele(31), pn = pay(n, [1, 1, 1]), k, i, c, x, z, cz, x0, a, r, th, ro;
  /* Dereyi Aç */
  x0 = -.66; k = pay(pn[0], [.47, .24, .22, .07]);
  for (c = 0, i = 1; c < k[0]; i++) { x = (halton(i, 2) * 2 - 1) * .33; z = (halton(i, 3) * 2 - 1) * .24; cz = .10 * Math.sin(x * 8); if (Math.abs(z - cz) < .062) continue; r = rnd(); Y.ek(x0 + x, .13 + r * r * .014, z, (rnd() - .5) * .9, 1, (rnd() - .5) * .9, 0, .017 + r * r * .024); c++; }
  for (i = 0; i < k[1]; i++) { x = (rnd() * 2 - 1) * .33; Y.ek(x0 + x, .095, .10 * Math.sin(x * 8) + (rnd() - .5) * .085, 0, 1, 0, 1, .012); }
  kutu(Y, k[2], x0 - .33, x0 + .33, 0, .12, -.24, .24, 0, .012, rnd, false);
  for (i = 0; i < k[3]; i++) { a = rnd() * TAU; th = Math.acos(rnd()); x = .1; Y.ek(x0 + x + Math.cos(a) * Math.sin(th) * .062, .128 - Math.cos(th) * .03, .10 * Math.sin(x * 8) + Math.sin(a) * Math.sin(th) * .024, Math.cos(a) * Math.sin(th), -Math.cos(th), Math.sin(a) * Math.sin(th), 0, .01); }
  /* İkinci Sinyal */
  k = pay(pn[1], [.08, .14, .22, .28, .05, .09, .14]);
  var U = [1, 0, 0], W1 = [0, .5, .866], c1 = [0, .52, 0], c2 = [.22, .17, .10], W2 = [0, .26, .966];
  kure(Y, k[0], c1[0], c1[1], c1[2], .05, 0, .012);
  cember(Y, k[1], c1, .14, U, W1, 0, .012, rnd); cember(Y, k[2], c1, .24, U, W1, 0, .012, rnd); cember(Y, k[3], c1, .34, U, W1, 0, .012, rnd);
  kure(Y, k[4], c2[0], c2[1], c2[2], .03, 1, .011);
  cember(Y, k[5], c2, .07, U, W2, 1, .011, rnd); cember(Y, k[6], c2, .125, U, W2, 1, .011, rnd);
  /* Emanet Hanı */
  x0 = .66; k = pay(pn[2], [.21, .21, .40, .09, .09]);
  kutu(Y, k[0], x0 - .22, x0 - .13, 0, .36, -.07, .07, 0, .012, rnd, false); kutu(Y, k[1], x0 + .13, x0 + .22, 0, .36, -.07, .07, 0, .012, rnd, false);
  for (i = 0; i < k[2]; i++) {
    th = rnd() * Math.PI; a = rnd();
    if (a < .5) { ro = Math.sqrt(.13 * .13 + rnd() * (.22 * .22 - .13 * .13)); z = a < .25 ? .07 : -.07; Y.ek(x0 + ro * Math.cos(th), .36 + ro * Math.sin(th), z, 0, 0, z > 0 ? 1 : -1, 0, .012); }
    else if (a < .82) Y.ek(x0 + .22 * Math.cos(th), .36 + .22 * Math.sin(th), (rnd() * 2 - 1) * .07, Math.cos(th), Math.sin(th), 0, 0, .012);
    else Y.ek(x0 + .13 * Math.cos(th), .36 + .13 * Math.sin(th), (rnd() * 2 - 1) * .07, -Math.cos(th), -Math.sin(th), 0, 0, .012);
  }
  kure(Y, k[3], x0, .05, 0, .046, 1, .012);
  kutu(Y, k[4], x0 - .27, x0 + .27, 0, .012, -.10, .10, 2, .010, rnd, false);
  return Y.bitir(rnd);
}


/* ================= İç gövde üçgenleri ================= */
/* G.ic: gövdenin içinde bir nokta. Yüz yönü ona göre dışa çevrilir; köşe sırası önemli değil. */
function ucgenler() {
  var G = []; G.ic = [0, 0, 0]; G.rol = 0;      /* G.rol: yüzün rengi (0 gövde, 1 vurgu, 2 soluk, 3 ikinci renk) */
  G.uc = function (a, b, c) {
    var ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz);
    if (l < 1e-9) return; nx /= l; ny /= l; nz /= l;
    if (nx * (a[0] - G.ic[0]) + ny * (a[1] - G.ic[1]) + nz * (a[2] - G.ic[2]) < 0) { nx = -nx; ny = -ny; nz = -nz; }
    [a, b, c].forEach(function (p) { G.push(p[0], p[1], p[2], nx, ny, nz, G.rol); });
  };
  G.dort = function (a, b, c, d) { G.uc(a, b, c); G.uc(a, c, d); };
  G.cok = function (P) { for (var i = 1; i < P.length - 1; i++) G.uc(P[0], P[i], P[i + 1]); };
  return G;
}
function don(p, c, aci) { var co = Math.cos(aci), si = Math.sin(aci), x = p[0] - c[0], z = p[2] - c[2]; return [c[0] + co * x + si * z, p[1], c[2] - si * x + co * z]; }
/* Kutu (alt yüzsüz), istenirse bir düzlemle kesilmiş: D = { n: [nx, ny, nz], d } için n·p <= d kalan taraf. Kesit çokgenini döndürür.
   c ve aci verilirse kutu c çevresinde düşey eksende döndürülür. */
function govdeKes(G, x0, x1, y0, y1, z0, z1, D, c, aci) {
  var Y = [[[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [[x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [x0, y0, z0]], [[x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [x0, y0, z1]], [[x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0]], [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]]];
  var kes = [], f = function (p) { return D.n[0] * p[0] + D.n[1] * p[1] + D.n[2] * p[2] - D.d; }, cevir = function (p) { return c ? don(p, c, aci) : p; };
  G.ic = cevir([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]);
  Y.forEach(function (P) {
    var Q = P, i, a, b, fa, fb, t, o;
    if (D) { Q = []; for (i = 0; i < P.length; i++) { a = P[i]; b = P[(i + 1) % P.length]; fa = f(a); fb = f(b); if (fa <= 0) Q.push(a); if ((fa <= 0) !== (fb <= 0)) { t = fa / (fa - fb); o = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; Q.push(o); kes.push(o); } } }
    if (Q.length >= 3) G.cok(Q.map(cevir));
  });
  if (!D || kes.length < 3) return null;
  var m = [0, 0, 0], u, v, l; kes.forEach(function (p) { m[0] += p[0] / kes.length; m[1] += p[1] / kes.length; m[2] += p[2] / kes.length; });
  u = [D.n[2], 0, -D.n[0]]; l = Math.hypot(u[0], u[2]) || 1; u = [u[0] / l, 0, u[2] / l]; v = [D.n[1] * u[2] - D.n[2] * u[1], D.n[2] * u[0] - D.n[0] * u[2], D.n[0] * u[1] - D.n[1] * u[0]];
  kes = kes.map(function (p) { var dx = p[0] - m[0], dy = p[1] - m[1], dz = p[2] - m[2]; return { p: p, a: Math.atan2(dx * v[0] + dy * v[1] + dz * v[2], dx * u[0] + dz * u[2]) }; }).sort(function (a, b) { return a.a - b.a; }).filter(function (q, i, A) { return !i || Math.abs(q.a - A[i - 1].a) > 1e-4; }).map(function (q) { return q.p; });
  G.cok(kes.map(cevir));
  return kes;
}
/* Döndürülmüş kutunun yüzeyine zerre: c merkez (alt yüzün ortası), g yarı genişlik, h yükseklik, aci düşey eksende dönüş. */
function kutuDon(Y, k, c, g, h, aci, rol, boy, rnd) {
  var A = [2 * g * h, 2 * g * h, 2 * g * h, 2 * g * h, 4 * g * g], pay5 = pay(k, A), f, i, u, v, p, nr, o;
  for (f = 0; f < 5; f++) for (i = 0; i < pay5[f]; i++) {
    u = rnd() * 2 - 1; v = rnd();
    if (f === 0) { p = [g, v * h, u * g]; nr = [1, 0, 0]; } else if (f === 1) { p = [-g, v * h, u * g]; nr = [-1, 0, 0]; } else if (f === 2) { p = [u * g, v * h, g]; nr = [0, 0, 1]; } else if (f === 3) { p = [u * g, v * h, -g]; nr = [0, 0, -1]; } else { p = [u * g, h, (v * 2 - 1) * g]; nr = [0, 1, 0]; }
    p = don([c[0] + p[0], c[1] + p[1], c[2] + p[2]], c, aci); o = don(nr, [0, 0, 0], aci);
    Y.ek(p[0], p[1], p[2], o[0], o[1], o[2], rol, boy * (rnd() < .08 ? 1.7 : 1));
  }
}
/* Noktalardan geçen yumuşak eğri (ilk ve son nokta yalnız yön verir). */
function egri(P, u) {
  var n = P.length - 3, s = sik(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(s)), t = s - i, a = P[i], b = P[i + 1], c = P[i + 2], d = P[i + 3], o = [], j;
  for (j = 0; j < 3; j++) o.push(.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t));
  return o;
}
function havada(Y, k, rnd, yari, ust) { for (var i = 0; i < k; i++) { var a = rnd() * TAU, r = .5 + rnd() * yari; Y.ek(Math.cos(a) * r, .1 + rnd() * ust, Math.sin(a) * r * .8, 0, 1, 0, 2, .006 + rnd() * .007); } }

/* ================= Çizgi dili: ince tüp, küre, taban ================= */
/* Bir eğrinin çevresine ince tüp. f(t) -> [x, y, z], t 0..1. rolF rol ya da rolü veren işlev; uF(t) sürüş değeri (yoksa hep yanık). */
function tup(Y, k, f, r, rolF, boy, rnd, uF) {
  for (var i = 0; i < k; i++) {
    var t = (i + rnd()) / k, c = f(t), a = f(Math.max(0, t - .002)), b = f(Math.min(1, t + .002)), T = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(T[0], T[1], T[2]) || 1, N, B, an = rnd() * TAU, co = Math.cos(an), si = Math.sin(an);
    T = [T[0] / l, T[1] / l, T[2] / l];
    N = Math.abs(T[1]) < .9 ? [T[2], 0, -T[0]] : [0, T[2], -T[1]]; l = Math.hypot(N[0], N[1], N[2]) || 1; N = [N[0] / l, N[1] / l, N[2] / l];
    B = [T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]];
    var nx = N[0] * co + B[0] * si, ny = N[1] * co + B[1] * si, nz = N[2] * co + B[2] * si;
    Y.ek(c[0] + nx * r, c[1] + ny * r, c[2] + nz * r, nx, ny, nz, typeof rolF === "function" ? rolF(t) : rolF, boy + rnd() * .003, uF ? uF(t) : undefined);
  }
}
/* Kumda alçak bir tümsek ve heykele çıkan ince ayak: havada duran biçimi yere bağlar. */
function taban(Y, kT, kA, rnd, yUst, cx, cz) {
  cx = cx || 0; cz = cz || 0;
  for (var i = 0; i < kT; i++) { var a = rnd() * TAU, r = Math.sqrt(rnd()) * .36, y = .055 * Math.exp(-r * r / .03); Y.ek(cx + Math.cos(a) * r, y + rnd() * .006, cz + Math.sin(a) * r, Math.cos(a) * r * 2, 1, Math.sin(a) * r * 2, 2, .0105); }
  silindir(Y, kA, cx, .03, cz, .011, Math.max(.02, yUst - .03), 2, .009, rnd);
}
function isikTozu(Y, k, c, r0, r1, rnd, u) { for (var i = 0; i < k; i++) { var a = rnd() * TAU, y = rnd() * 2 - 1, q = Math.sqrt(1 - y * y), r = r0 + rnd() * rnd() * (r1 - r0); Y.ek(c[0] + Math.cos(a) * q * r, c[1] + y * r, c[2] + Math.sin(a) * q * r, 0, 1, 0, 1, .006 + rnd() * .004, u); } }
function kureU(Y, k, c, r, rol, boy, u) { for (var i = 0; i < k; i++) { var y = 1 - 2 * (i + .5) / k, q = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.399963; Y.ek(c[0] + Math.cos(a) * q * r, c[1] + y * r, c[2] + Math.sin(a) * q * r, Math.cos(a) * q, y, Math.sin(a) * q, rol, boy, u); } }

/* ================= Parçalar: G verilirse zerre yüzeyinin altına aynı biçimde iç gövde de çizilir (yeni biçimlerde verilmiyor) ================= */
/* Yumru: üstün elipsoit. c merkez, yr = [x, y, z] yarıçapları; us = 2 küre, 4 yumuşak kutu, 7 keskin köşeli kutu.
   aci: düşey eksende dönüş. ust: yalnız üst yarı (kubbe). G yoksa iç gövde çizilmez. */
function yumru(Y, G, k, c, yr, us, aci, rol, boy, rnd, ust) {
  var e = 2 / us, i, y, q, a, d, p, nr, U = 16, V = ust ? 6 : 10, u, v, P = [], th, ph, kis = .007;
  function yuz(dx, dy, dz, kk) { return don([c[0] + Math.max(.001, yr[0] - kk) * (dx < 0 ? -1 : 1) * Math.pow(Math.abs(dx), e), c[1] + Math.max(.001, yr[1] - kk) * (dy < 0 ? -1 : 1) * Math.pow(Math.abs(dy), e), c[2] + Math.max(.001, yr[2] - kk) * (dz < 0 ? -1 : 1) * Math.pow(Math.abs(dz), e)], c, aci); }
  for (i = 0; i < k; i++) {
    y = 1 - 2 * (i + .5) / k; if (ust && y < 0) y = -y;
    q = Math.sqrt(Math.max(0, 1 - y * y)); a = i * 2.399963; d = [Math.cos(a) * q, y, Math.sin(a) * q]; p = yuz(d[0], d[1], d[2], 0);
    nr = don([(d[0] < 0 ? -1 : 1) * Math.pow(Math.abs(d[0]), 2 - e) / yr[0], (d[1] < 0 ? -1 : 1) * Math.pow(Math.abs(d[1]), 2 - e) / yr[1], (d[2] < 0 ? -1 : 1) * Math.pow(Math.abs(d[2]), 2 - e) / yr[2]], [0, 0, 0], aci);
    Y.ek(p[0], p[1], p[2], nr[0], nr[1], nr[2], rol, boy * (rnd() < .07 ? 1.6 : 1));
  }
  if (!G) return;
  G.rol = rol; G.ic = c;
  for (v = 0; v <= V; v++) { P.push([]); for (u = 0; u <= U; u++) { th = Math.PI * v / V * (ust ? .5 : 1); ph = TAU * u / U; P[v].push(yuz(Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph), kis)); } }
  for (v = 0; v < V; v++) for (u = 0; u < U; u++) G.dort(P[v][u], P[v][u + 1], P[v + 1][u + 1], P[v + 1][u]);
}
/* Boru: a noktasından b noktasına, yarıçapı r0'dan r1'e değişen gövde (silindir, kesik koni; r1 = 0 ise koni). Uçları kapalı. */
function boru(Y, G, k, a, b, r0, r1, rol, boy, rnd) {
  var T = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(T[0], T[1], T[2]) || 1, N, B, l, i, j, t, an, r, co, si, p, eg = (r0 - r1) / L, S = 12, P0 = [], P1 = [], kis = .005;
  T = [T[0] / L, T[1] / L, T[2] / L]; N = Math.abs(T[1]) < .9 ? [T[2], 0, -T[0]] : [1, 0, 0]; l = Math.hypot(N[0], N[1], N[2]); N = [N[0] / l, N[1] / l, N[2] / l];
  B = [T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]];
  function nk(t, an, r) { var c2 = Math.cos(an), s2 = Math.sin(an); return [a[0] + T[0] * L * t + (N[0] * c2 + B[0] * s2) * r, a[1] + T[1] * L * t + (N[1] * c2 + B[1] * s2) * r, a[2] + T[2] * L * t + (N[2] * c2 + B[2] * s2) * r]; }
  l = pay(k, [(r0 + r1) * Math.hypot(L, r0 - r1), r0 * r0, r1 * r1]);
  for (i = 0; i < l[0]; ) { t = rnd(); r = r0 + (r1 - r0) * t; if (rnd() * Math.max(r0, r1) > r) continue; an = rnd() * TAU; co = Math.cos(an); si = Math.sin(an); p = nk(t, an, r); Y.ek(p[0], p[1], p[2], N[0] * co + B[0] * si + T[0] * eg, N[1] * co + B[1] * si + T[1] * eg, N[2] * co + B[2] * si + T[2] * eg, rol, boy); i++; }
  for (i = 0; i < l[1]; i++) { p = nk(0, rnd() * TAU, Math.sqrt(rnd()) * r0); Y.ek(p[0], p[1], p[2], -T[0], -T[1], -T[2], rol, boy); }
  for (i = 0; i < l[2]; i++) { p = nk(1, rnd() * TAU, Math.sqrt(rnd()) * r1); Y.ek(p[0], p[1], p[2], T[0], T[1], T[2], rol, boy); }
  if (!G) return;
  G.rol = rol; G.ic = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  for (j = 0; j <= S; j++) { P0.push(nk(0, TAU * j / S, Math.max(0, r0 - kis))); P1.push(nk(1, TAU * j / S, Math.max(0, r1 - kis))); }
  for (j = 0; j < S; j++) { G.dort(P0[j], P0[j + 1], P1[j + 1], P1[j]); G.uc(a, P0[j], P0[j + 1]); G.uc(b, P1[j], P1[j + 1]); }
}
function isik(Y, k, c, r0, r1, rol, rnd, u) { for (var i = 0; i < k; i++) { var a = rnd() * TAU, y = rnd() * 2 - 1, q = Math.sqrt(1 - y * y), r = r0 + rnd() * rnd() * (r1 - r0); Y.ek(c[0] + Math.cos(a) * q * r, c[1] + y * r, c[2] + Math.sin(a) * q * r, 0, 1, 0, rol, .006 + rnd() * .004, u); } }
/* Çam: gövde ve üst üste iki koni. */
function cam(Y, G, k, x, y, z, boy, rnd) { var g = pay(k, [.08, .52, .4]); boru(Y, G, g[0], [x, y, z], [x, y + boy * .22, z], boy * .05, boy * .05, 2, .009, rnd); boru(Y, G, g[1], [x, y + boy * .18, z], [x, y + boy * .68, z], boy * .3, 0, 3, .0115, rnd); boru(Y, G, g[2], [x, y + boy * .5, z], [x, y + boy, z], boy * .22, 0, 3, .0115, rnd); }

/* ================= CAV ================= */
/* (u, değer) noktalarından geçen yumuşak eğri: arabanın yan çizgileri bununla tarif edilir. */
function profil(P) {
  return function (u) {
    var i = 0, a, b, c, d, t; while (i < P.length - 2 && u > P[i + 1][0]) i++;
    a = P[Math.max(0, i - 1)]; b = P[i]; c = P[i + 1]; d = P[Math.min(P.length - 1, i + 2)]; t = sik((u - b[0]) / (c[0] - b[0]), 0, 1);
    return .5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t * t + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * t * t * t);
  };
}
/* CAV · Gece: konsept filmlerindeki sahne, arkadan üç çeyrek bakışla. Mat grafit bir fastback ıslak zeminde durur; gövde koyu ve sık
   zerreden kurulur, arkasındaki lime neona ve sisine karşı siluet olur. Onu ışık hatları çizer: kuyrukta boydan boya kırmızı stop,
   omuz ve tavan çizgilerinde ince beyaz ışık, jant halkaları, lime kaliperler, burunda ileriye vuran farlar.
   Yanında bir sokak lambası, uzakta köprünün ışıkları; zeminde ışıkların yansıması.
   Yalnız zerre: iç gövde yok, imleç gelince dağılır. Gövde boydan boya kesitlerle kurulur (u = 0 kuyruk, u = 1 burun);
   her kesit alt kenar, omuz, bel, tavan kenarı ve tavan ortasından geçer; iki ucu birer kapakla kapanır.
   Roller: 0 beyaz ışık, 1 lime, 2 soluk, 3 kehribar, 4 kırmızı, 5 mat grafit. */
function heykelCavGece(n) {
  var Y = new Yapi(n), rnd = rasgele(281), L = 1.9, H = .49, W = .82, Y0 = .07, RW = .155, AKS = [-.58, .6], BAK = -2.19, NEON = -1.55, SIS = .04, GX = 2.7,
    i, j, c, u, t, x, z, e, hw, top, belt, kb, p0, p1, dz, dy, l, g, a, r, s, m, v, hw0, yb;
  var ust = profil([[0, .52], [.04, .6], [.16, .8], [.34, .97], [.45, 1], [.56, .95], [.69, .63], [.84, .55], [.95, .47], [1, .34]]);
  var kus = profil([[0, .52], [.1, .6], [.2, .635], [.45, .64], [.69, .61], [.84, .55], [1, .34]]);
  var gen = profil([[0, .82], [.08, .94], [.25, 1], [.5, .975], [.75, 1], [.92, .93], [1, .76]]);
  var k = pay(n, [.34, .095, .075, .012, .012, .02, .012, .045, .07, .08, .028, .105, .015, .02, .04, .031]);
  function yum(a, b, x) { x = sik((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }
  function kabin(u) { return yum(.15, .28, u) * (1 - yum(.6, .73, u)); }
  function kesit(u, t) {
    u = sik(u, 0, 1); hw = W / 2 * gen(u); top = Y0 + (H - Y0) * ust(u); belt = Y0 + (H - Y0) * Math.min(kus(u), ust(u) - .02); kb = kabin(u);
    var P = [[hw * .9, Y0], [hw, Y0 + .42 * (belt - Y0)], [hw * .985, belt], [hw * (1 - .37 * kb), Math.max(belt, top - .03 * kb - .004)], [0, top + .008]], Q = [], q, a, b, cc, d, r;
    for (q = 0; q < 4; q++) Q.push([-P[q][0], P[q][1]]); Q.push(P[4]); for (q = 3; q >= 0; q--) Q.push(P[q]);
    r = sik(t, 0, 1) * 8; q = Math.min(7, Math.floor(r)); r -= q; a = Q[Math.max(0, q - 1)]; b = Q[q]; cc = Q[q + 1]; d = Q[Math.min(8, q + 2)];
    return [0, 1].map(function (v) { return .5 * (2 * b[v] + (cc[v] - a[v]) * r + (2 * a[v] - 5 * b[v] + 4 * cc[v] - d[v]) * r * r + (3 * b[v] - a[v] - 3 * cc[v] + d[v]) * r * r * r); });
  }
  /* kalk: zerreyi yüzeyden dışarı kaldırır; ışık hatları koyu gövdenin önünde kalsın diye */
  function yuzey(u, t, rol, boy, kalk) {
    p0 = kesit(u, t); p1 = kesit(u, Math.min(1, t + .004)); dz = p1[0] - p0[0]; dy = p1[1] - p0[1]; l = Math.hypot(dz, dy) || 1; e = t * 8; kalk = kalk || 0;
    Y.ek((u - .5) * L, p0[1] + kalk * dz / l, p0[0] - kalk * dy / l, e > 3 && e < 5 ? -(H - Y0) * (ust(Math.min(1, u + .01)) - ust(Math.max(0, u - .01))) / (.02 * L) : 0, dz / l, -dy / l, rol, boy);
  }
  /* Arkadaki sahne bakışa göre kurulur (x sağ, z bakana doğru), sonra heykelin duruş açısı kadar geri çevrilir. */
  function arka(x, y, z) { return don([x, y, z], [0, 0, 0], BAK); }
  function gor(p) { return don(p, [0, 0, 0], -BAK); }
  function nokta(p, rol, boy, sur) { Y.ek(p[0], p[1], p[2], 0, 1, 0, rol, boy, sur); }
  function kapak(kk, u0, yon) {
    for (var c = 0; c < kk; c++) {
      var t = rnd(), s = Math.sqrt(rnd()), b = kesit(u0, t), cy = (Y0 + top) / 2, z = b[0] * s;
      Y.ek((u0 - .5) * L + yon * SIS * (1 - z * z / (hw * hw)) * (1 - s * s * s * s), cy + (b[1] - cy) * s, z, yon, .12, 0, 5, .017 + rnd() * .004);
    }
  }

  /* mat gövde: sık ve koyu; teker boşlukları açık */
  for (c = 0; c < k[0]; ) {
    u = rnd(); t = rnd(); p0 = kesit(u, t); x = (u - .5) * L;
    if (Math.abs(p0[0]) > hw * .6 && (Math.hypot(x - AKS[0], p0[1] - RW) < RW * 1.18 || Math.hypot(x - AKS[1], p0[1] - RW) < RW * 1.18)) continue;
    yuzey(u, t, 5, .017 + rnd() * .004); c++;
  }
  g = pay(k[14], [.55, .45]); kapak(g[0], 0, -1); kapak(g[1], 1, 1);
  /* ışık hatları: omuz, tavan kenarı, marşpiyel, kaput; burun ve kuyruk çevresi; teker kemerleri */
  var HAT = [[2, .03, .97, 1.9], [6, .03, .97, 1.9], [3, .16, .74, 1.2], [5, .16, .74, 1.2], [.35, .26, .74, .9], [7.65, .26, .74, .9], [3.45, .73, .975, .5], [4.55, .73, .975, .5]], hk = pay(Math.floor(k[1] * .7), HAT.map(function (q) { return q[3]; }));
  HAT.forEach(function (q, v) { for (j = 0; j < hk[v]; j++) yuzey(q[1] + rnd() * (q[2] - q[1]), (q[0] + (rnd() - .5) * .045) / 8, 0, .009, .012); });
  g = pay(k[1] - Math.floor(k[1] * .7), [1, 1, .9, .9]);
  for (j = 0; j < g[0]; j++) yuzey(.99, (1 + rnd() * 6) / 8, 0, .009, .012);
  for (j = 0; j < g[1]; j++) yuzey(.008, (1 + rnd() * 6) / 8, 0, .009, .012);
  [0, 1].forEach(function (v) { for (j = 0; j < g[2 + v]; j++) { a = -.12 + rnd() * (Math.PI + .24); x = AKS[v] + Math.cos(a) * RW * 1.2; s = rnd() < .5 ? 1 : -1; Y.ek(x, RW + Math.sin(a) * RW * 1.2, s * (W / 2 * gen(x / L + .5) + .012), 0, .3, s, 0, .009); } });
  /* tekerler: koyu lastik ve göbek, ince jant halkası, kollar; içlerinde lime kaliper */
  g = pay(k[2], [1, 1, 1, 1]); m = pay(k[6], [1, 1, 1, 1]);
  [[AKS[0], 1], [AKS[0], -1], [AKS[1], 1], [AKS[1], -1]].forEach(function (q, v) {
    var zc = q[1] * (W / 2 * gen(q[0] / L + .5) - .04), h = pay(g[v], [.5, .16, .12, .22]);
    tup(Y, h[0], function (t) { return [q[0] + (RW - .034) * Math.cos(TAU * t), RW + (RW - .034) * Math.sin(TAU * t), zc]; }, .034, 5, .014, rnd);
    for (j = 0; j < h[1]; j++) { a = rnd() * TAU; r = Math.sqrt(rnd()) * (RW - .06); Y.ek(q[0] + Math.cos(a) * r, RW + Math.sin(a) * r, zc - q[1] * .004, 0, 0, q[1], 5, .014); }
    tup(Y, h[2], function (t) { return [q[0] + (RW - .07) * Math.cos(TAU * t), RW + (RW - .07) * Math.sin(TAU * t), zc + q[1] * .03]; }, .005, 0, .008, rnd);
    for (j = 0; j < h[3]; j++) { a = TAU * Math.floor(rnd() * 5) / 5 + .3; r = .012 + rnd() * (RW - .085); Y.ek(q[0] + Math.cos(a) * r, RW + Math.sin(a) * r, zc + q[1] * .028, 0, 0, q[1], 2, .0085); }
    for (j = 0; j < m[v]; j++) { a = .35 + rnd() * 1.05; r = .04 + rnd() * .028; Y.ek(q[0] + Math.cos(a) * r, RW + Math.sin(a) * r, zc + q[1] * .02, 0, 0, q[1], 1, .011); }
  });
  /* farlar: burnun iki üst köşesinde ince beyaz ışık ve ileriye vuran hale */
  for (i = 0; i < k[3]; i++) { t = (3.1 + rnd() * .66) / 8; yuzey(.925 + rnd() * .06, i % 2 ? t : 1 - t, 0, .0145, .012); }
  for (i = 0; i < k[4]; i++) { s = i % 2 ? 1 : -1; p0 = kesit(.955, (4 + s * .62) / 8); t = rnd() * rnd(); a = rnd() * TAU; r = .02 + rnd() * (.05 + .14 * t); nokta([(.955 - .5) * L + .03 + t * .6, Math.max(.012, p0[1] + Math.sin(a) * r * .6 - t * .06), p0[0] + Math.cos(a) * r], 0, .006 + rnd() * .004); }
  /* stop: kuyruk kapağında boydan boya tek parça kırmızı ışık, uçları yanlara döner */
  kesit(0, .5); hw0 = hw; yb = Y0 + (top - Y0) * .74;
  for (i = 0; i < k[5]; i++) {
    if (rnd() < .8) { z = (rnd() * 2 - 1) * hw0 * .97; Y.ek(-L / 2 - SIS * (1 - z * z / (hw0 * hw0)) * .9 - .012, yb + (rnd() - .5) * .013, z, -1, 0, 0, 4, .0135); }
    else { u = rnd() * .055; s = rnd() < .5 ? 1 : -1; Y.ek((u - .5) * L, yb + (rnd() - .5) * .013, s * (W / 2 * gen(u) + .01), 0, 0, s, 4, .0135); }
  }
  /* neon: arabanın arkasında yol boyunca lime bir çizgi; sürüşle soldan sağa yanar. Üstünde ve gerisinde sisi. */
  for (i = 0; i < k[7]; i++) { x = (rnd() * 2 - 1) * GX; nokta(arka(x, .03 + rnd() * .012, NEON + (rnd() - .5) * .018), 1, .013, (x + GX) / (2 * GX) * .95); }
  for (i = 0; i < k[8]; i++) { x = (rnd() * 2 - 1) * GX; t = Math.pow(rnd(), 3); nokta(arka(x, .04 + t * .34, NEON - .02 - rnd() * .3), 1, .005 + rnd() * .005, (x + GX) / (2 * GX) * .95); }
  /* ıslak zemin: farların önünde beyaz, stopun altında bakana doğru kırmızı, neonun önünde lime yansımalar */
  g = pay(k[9], [.38, .15, .47]);
  for (i = 0; i < g[0]; i++) { s = i % 2 ? 1 : -1; t = Math.pow(rnd(), 1.3); p0 = kesit(.955, (4 + s * .62) / 8); nokta([L / 2 + .03 + t * .7, .011 + rnd() * .004, p0[0] * (1 + 1.2 * t) + (rnd() - .5) * (.08 + .3 * t)], 0, .006 + rnd() * .003); }
  /* kırmızı yansıma: stop çubuğunun altında, ıslak zeminde yumuşak bir ışık gölü (heykel salındığı için çizgi değil göl) */
  for (i = 0; i < g[1]; i++) { t = Math.pow(rnd(), 1.5); nokta([-L / 2 + .05 - t * .42, .011 + rnd() * .004, (rnd() * 2 - 1) * hw0 * (1 - .3 * t) + (rnd() - .5) * .05], 4, .0055 + rnd() * .0035); }
  for (i = 0; i < g[2]; i++) { x = (rnd() * 2 - 1) * GX; t = Math.pow(rnd(), 1.4); nokta(arka(x, .011 + rnd() * .004, NEON + .04 + t * .5), 1, .006 + rnd() * .004, (x + GX) / (2 * GX) * .95); }
  /* sokak lambası: direk, fener, kehribar hale ve yerde ışık havuzu */
  g = pay(k[10], [.26, .14, .3, .3]); p1 = arka(-1.6, 0, NEON + .12);
  boru(Y, null, g[0], p1, [p1[0], 1.05, p1[2]], .013, .009, 2, .009, rnd); yumru(Y, null, g[1], [p1[0], 1.1, p1[2]], [.035, .05, .035], 2, 0, 3, .011, rnd);
  isik(Y, g[2], [p1[0], 1.1, p1[2]], .05, .26, 3, rnd);
  for (i = 0; i < g[3]; i++) { t = rnd() * TAU; r = Math.sqrt(rnd()) * .42; nokta(arka(-1.6 + Math.cos(t) * r, .011 + rnd() * .004, NEON + .3 + Math.sin(t) * r * .7), 3, .006 + rnd() * .003); }
  /* uzakta köprü: kırmızı iki kule, ana halat, tabliye; ufukta karşı kıyının ışıkları */
  g = pay(k[11], [.2, .22, .14, .14, .3]);
  function kop(x, y, rol, boy) { nokta(arka(x + (rnd() - .5) * .006, y + (rnd() - .5) * .006, -3.3), rol, boy); }
  function halat(x) { return Math.abs(x) < 1 ? .66 + .52 * x * x : 1.18 - .54 * (Math.abs(x) - 1) / 1.4; }
  for (i = 0; i < g[0]; i++) kop((rnd() * 2 - 1) * 2.4, .6, 3, .009);
  for (i = 0; i < g[1]; i++) { x = (rnd() * 2 - 1) * 2.4; kop(x, halat(x), 3, .0085); }
  for (i = 0; i < g[2]; i++) { s = rnd() < .5 ? -1 : 1; kop(s + (rnd() < .5 ? -.02 : .02), .42 + rnd() * .8, 4, .0095); }
  for (i = 0; i < g[3]; i++) { x = (Math.floor(rnd() * 40) / 39 * 2 - 1) * 2.34; kop(x, .6 + rnd() * (halat(x) - .6), 3, .006); }
  for (i = 0; i < g[4]; i++) { x = -2.9 + rnd() * 5.8; t = rnd() * rnd(); nokta(arka(x, .4 + t * (.1 + .12 * (.5 + .5 * Math.sin(x * 2.3 + 1))), -3.5 - rnd() * .3), rnd() < .85 ? 3 : 0, .006 + rnd() * .004); }
  /* arabanın altında koyu gölge: gövdeyi yere bağlar */
  for (i = 0; i < k[15]; i++) { a = rnd() * TAU; r = Math.sqrt(rnd()); Y.ek(Math.cos(a) * r * L * .52, .011 + rnd() * .003, Math.sin(a) * r * W * .56, 0, 1, 0, 5, .02); }
  /* ıslak zeminde pırıltı ve havadaki toz */
  for (i = 0; i < k[12]; i++) nokta(arka(-2.2 + rnd() * 4.4, .011, -1.4 + rnd() * 3), 0, .004 + rnd() * .003);
  havada(Y, k[13], rnd, .9, 1.2);
  Y.kam = { p: 3.6, pd: 6.5, u: 3.75, x: -.1, y: .36, g: 1.55, ga: 2.1 }; Y.yaw = { a: -BAK, g: .16 };
  return Y.bitir(rnd);
}

/* ================= Tiny Empire ================= */
/* Tiny Empire · Ada (seçildi): havada duran bir şeker adası. Üstünde pencereleri yanan küçük bir kasaba; altı kristal kristal dökülür,
       kenarından kuma ince bir şeker akar. Yalnız zerre: imleç gelince dağılır. */
function heykelKupAda(n) {
  var Y = new Yapi(n), rnd = rasgele(271), k = pay(n, [.045, .05, .05, .022, .06, .04, .012, .03, .05, .03, .045, .04, .033, .04, .06, .03, .46, .055, .05]), CY = .98, G = .42, KAL = .17, i, j, c, x, z, y, s, t, g, a, r;
  /* İnce kabuk: tabla ve kristaller seyrek zerreyle kurulur (k[0], k[2] azaltıldı; k[16] kullanılmayan pay), yapıyı kenarları taşır:
     tablanın üst ve alt kenarında ince bir ışık çizgisi (k[15]). Arkadaki sahne tablanın içinden görünür. */
  for (i = 0; i < k[15]; i++) { t = rnd() * 4; s = Math.floor(t); t -= s; a = (t * 2 - 1) * (G - .075); y = rnd() < .6 ? CY : CY - KAL; x = s < 2 ? a : (s === 2 ? 1 : -1) * (G - .045); z = s < 2 ? (s === 0 ? 1 : -1) * (G - .045) : a; Y.ek(x, y, z, x, y === CY ? .6 : -.6, z, 0, .0075 + rnd() * .003); }
  /* Tablanın alt kenarından aşağı çözülen ışıklı zerreler: ada altta sert bir blok olarak bitmez, kenardan sızıp dağılır (k[17]). */
  for (i = 0; i < k[17]; i++) { t = rnd() * 4; s = Math.floor(t); t -= s; a = (t * 2 - 1) * (G - .05); y = CY - KAL - Math.pow(rnd(), 2.2) * .5; x = s < 2 ? a : (s === 2 ? 1 : -1) * (G - .05); z = s < 2 ? (s === 0 ? 1 : -1) * (G - .05) : a; Y.ek(x * (1 - (CY - KAL - y) * .6), y, z * (1 - (CY - KAL - y) * .6), 0, -1, 0, 0, .0065 + rnd() * .004); }
  /* adanın gövdesi: yumuşak köşeli tabla, üstünde çimen */
  yumru(Y, null, k[0], [0, CY - KAL / 2, 0], [G, KAL / 2, G], 6, 0, 0, .012, rnd);
  for (c = 0, i = 1; c < k[1]; i++) { x = (halton(i, 2) * 2 - 1) * (G - .03); z = (halton(i, 3) * 2 - 1) * (G - .03); if (Math.pow(Math.abs(x / (G - .03)), 6) + Math.pow(Math.abs(z / (G - .03)), 6) > 1) continue; Y.ek(x, CY + .004 + rnd() * .006, z, (rnd() - .5) * .3, 1, (rnd() - .5) * .3, 3, .012); c++; }
  /* altı: aşağı doğru daralan, küp küp dökülen kristaller */
  var KR = [], top = 0;
  for (j = 0; j < 5; j++) { s = G * Math.pow(1 - (j + .6) / 5.6, 1.15); a = 4 + (4 - j) * 3; for (i = 0; i < a; i++) { r = .038 + rnd() * .045 * (1 - j * .12); KR.push([(rnd() * 2 - 1) * s, CY - KAL - .02 - j * .105 - rnd() * .05, (rnd() * 2 - 1) * s, r, rnd() * 1.5]); top += r * r; } }
  g = pay(k[2], KR.map(function (q) { return q[3] * q[3]; }));
  KR.forEach(function (q, e) { kutuDon(Y, g[e], [q[0], q[1] - q[3], q[2]], q[3], q[3] * 2, q[4], 0, .0115, rnd); });
  /* adanın ucundan kuma düşen taneler ve kumdaki küçük yığın */
  for (i = 0; i < k[3]; i++) { t = rnd(); y = (CY - KAL - .58) * (1 - t * t) + .02; s = .03 + .1 * t; a = rnd() * TAU; if (rnd() < .45) { r = Math.sqrt(rnd()) * .16; Y.ek(Math.cos(a) * r, .012 + .05 * Math.exp(-r * r / .008) * rnd(), Math.sin(a) * r, 0, 1, 0, 0, .009); } else Y.ek(Math.cos(a) * s * rnd(), Math.max(.02, y), Math.sin(a) * s * rnd(), 0, 1, 0, 0, .007 + rnd() * .005); }
  /* şeker akıntısı: sağ kenardan kuma inen ince perde, dipte yığın */
  for (i = 0; i < k[4]; i++) { t = rnd(); z = -.12 + rnd() * .2; if (rnd() < .2) { a = rnd() * TAU; r = Math.sqrt(rnd()) * .15; Y.ek(G + .09 + Math.cos(a) * r, .012 + .06 * Math.exp(-r * r / .007) * rnd(), z * .5 + Math.sin(a) * r, 0, 1, 0, 0, .009); } else Y.ek(G + .012 + .08 * t * t + (rnd() - .5) * .012, CY - t * (CY - .03), z + (rnd() - .5) * .01 * t, 1, .2, 0, 0, .006 + rnd() * .005); }
  /* kasaba: kule, bir ev, iki ağaç */
  g = pay(k[5], [.5, .26, .06, .18]); boru(Y, null, g[0], [-.14, CY, -.12], [-.14, CY + .36, -.12], .058, .05, 0, .0115, rnd); boru(Y, null, g[1], [-.14, CY + .36, -.12], [-.14, CY + .53, -.12], .082, 0, 1, .0115, rnd);
  boru(Y, null, g[2], [-.14, CY + .53, -.12], [-.14, CY + .64, -.12], .005, .005, 2, .008, rnd); for (i = 0; i < g[3]; i++) { x = rnd(); z = rnd() * (1 - x); Y.ek(-.135 + x * .1, CY + .62 - (z - (1 - x) / 2) * .06, -.12 + Math.sin(x * 5) * .006, 0, 0, 1, 1, .0105); }
  g = pay(k[6], [.5, .5]);
  kutuDon(Y, g[0], [.082, CY, -.064], .075, .1, .35, 0, .0115, rnd); boru(Y, null, g[1], [.082, CY + .1, -.064], [.082, CY + .21, -.064], .115, 0, 1, .0115, rnd);
  g = pay(k[7], [.12, .38, .12, .38]);
  boru(Y, null, g[0], [.27, CY, -.2], [.27, CY + .1, -.2], .011, .011, 2, .009, rnd); yumru(Y, null, g[1], [.27, CY + .16, -.2], [.075, .08, .075], 2, 0, 3, .0115, rnd);
  boru(Y, null, g[2], [-.33, CY, -.02], [-.33, CY + .07, -.02], .009, .009, 2, .009, rnd); yumru(Y, null, g[3], [-.33, CY + .115, -.02], [.055, .06, .055], 2, 0, 3, .011, rnd);
  /* yanan pencereler ve kapılar */
  var PEN = [[-.14, CY + .1, -.12, .06], [-.14, CY + .2, -.12, .058], [-.14, CY + .29, -.12, .055], [.082, CY + .05, -.064, .08]];
  for (i = 0; i < k[8]; i++) { g = PEN[Math.floor(rnd() * PEN.length)]; a = (Math.floor(rnd() * 4) + .5) * TAU / 4 + .35 + (rnd() - .5) * .25; Y.ek(g[0] + Math.cos(a) * g[3], g[1] + (rnd() - .5) * .035, g[2] + Math.sin(a) * g[3], Math.cos(a), 0, Math.sin(a), 1, .012); }
  for (i = 0; i < PEN.length; i++) isik(Y, Math.floor(k[9] / PEN.length), [PEN[i][0], PEN[i][1], PEN[i][2]], PEN[i][3] + .01, PEN[i][3] + .09, 1, rnd);
  /* adanın çevresinde süzülen küp şekerler */
  var SZ = [[.8, 1.36, .1, .05, .4], [-.66, .78, .3, .04, 1.1], [.56, .5, -.34, .034, .2], [-.58, 1.36, -.26, .044, .8], [.2, 1.62, .36, .03, 1.4], [-.2, .44, -.5, .028, .6]];
  g = pay(k[10], SZ.map(function (q) { return q[3] * q[3]; })); SZ.forEach(function (q, e) { kutuDon(Y, g[e], [q[0], q[1], q[2]], q[3], q[3] * 2, q[4], 0, .011, rnd); });
  /* kenar boyunca ince bir çit gibi ışık noktaları */
  for (i = 0; i < k[11]; i++) { t = Math.floor(rnd() * 14) / 14 * TAU; a = G - .05; x = Math.cos(t); z = Math.sin(t); s = Math.max(Math.abs(x), Math.abs(z)); r = rnd() * .01; Y.ek(x / s * a + (rnd() - .5) * .012, CY + .012 + rnd() * .03, z / s * a + (rnd() - .5) * .012, 0, 1, 0, rnd() < .5 ? 1 : 0, .008); }
  /* Tel kafes: kule ve evin dolgusu seyrek, yapıyı ince kontur çizgileri taşır (k[18]). Çatılar vurgu renginde, duvarlar açık. */
  (function () {
    var kl = pay(k[18], [.2, .07, .2, .2, .2, .13]), TX = -.14, TZ = -.12, HX = .082, HZ = -.064, q, an;
    for (q = 0; q < 4; q++) {
      an = q * TAU / 4 + .785;
      (function (an) {
        cizgi(Y, Math.floor(kl[0] / 4), function (t) { return [TX + Math.cos(an) * (.058 - .008 * t), CY + .36 * t, TZ + Math.sin(an) * (.058 - .008 * t)]; }, 0, .0075, rnd);
        cizgi(Y, Math.floor(kl[2] / 4), function (t) { return [TX + Math.cos(an) * .082 * (1 - t), CY + .36 + .17 * t, TZ + Math.sin(an) * .082 * (1 - t)]; }, 1, .0078, rnd);
        cizgi(Y, Math.floor(kl[3] / 4), function (t) { return [HX + Math.cos(an) * .075 * 1.414 * .72, CY + .1 * t, HZ + Math.sin(an) * .075 * 1.414 * .72]; }, 0, .0075, rnd);
        cizgi(Y, Math.floor(kl[4] / 4), function (t) { return [HX + Math.cos(an) * .115 * (1 - t), CY + .1 + .11 * t, HZ + Math.sin(an) * .115 * (1 - t)]; }, 1, .0078, rnd);
      })(an);
    }
    cizgi(Y, kl[1], function (t) { return [TX + Math.cos(TAU * t) * .05, CY + .36, TZ + Math.sin(TAU * t) * .05]; }, 0, .0072, rnd);
    cizgi(Y, kl[5], function (t) { return [HX + Math.cos(TAU * t) * .075 * .9, CY + .1, HZ + Math.sin(TAU * t) * .075 * .9]; }, 0, .0072, rnd);
  })();
  /* sincap: adanın ön köşesinde, kuleye dönük oturur; elinde bir küp şeker, arkasında kıvrık kuyruk. Yandan okunur diye öyle durur.
     Küçük ve yalnız zerre; göbeği, burnu ve kuyruk ucu açık renk, atkısı yeşil, gözleri koyu. */
  (function () {
    var q0 = [.144, CY + .004, .263], SQ = .6, FA = -1.77, g = pay(k[14], [.15, .05, .05, .045, .13, .03, .006, .008, .008, .022, .022, .018, .018, .018, .018, .33, .03, .04]), i, t, r, KY = 11, agir = [], ky;
    function sq(lx, ly, lz) { return don([q0[0] + lx * SQ, q0[1] + ly * SQ, q0[2] + lz * SQ], q0, FA); }
    function par(kk, l, yr, rol) { yumru(Y, null, kk, sq(l[0], l[1], l[2]), [yr[0] * SQ, yr[1] * SQ, yr[2] * SQ], 2, FA, rol, .009, rnd); }
    par(g[0], [0, .118, 0], [.06, .112, .082], 1);
    par(g[1], [.048, .058, -.005], [.034, .056, .07], 1); par(g[2], [-.048, .058, -.005], [.034, .056, .07], 1);
    par(g[3], [0, .125, .047], [.04, .085, .045], 0);
    par(g[4], [0, .275, .045], [.06, .057, .074], 1); par(g[5], [0, .256, .092], [.036, .03, .036], 0); par(g[6], [0, .268, .128], [.009, .008, .008], 5);
    par(g[7], [.047, .29, .078], [.011, .014, .011], 5); par(g[8], [-.047, .29, .078], [.011, .014, .011], 5);
    boru(Y, null, g[9], sq(.036, .315, .015), sq(.05, .398, -.005), .024 * SQ, 0, 1, .009, rnd); boru(Y, null, g[10], sq(-.036, .315, .015), sq(-.05, .398, -.005), .024 * SQ, 0, 1, .009, rnd);
    par(g[11], [.043, .172, .082], [.016, .02, .04], 1); par(g[12], [-.043, .172, .082], [.016, .02, .04], 1);
    par(g[13], [.048, .014, .06], [.026, .014, .045], 1); par(g[14], [-.048, .014, .06], [.026, .014, .045], 1);
    for (i = 0; i < KY; i++) { r = .03 + .06 * Math.sin(Math.PI * Math.pow((i + .5) / KY, .75)); agir.push(r * r); } ky = pay(g[15], agir);
    for (i = 0; i < KY; i++) { t = (i + .5) / KY; r = .03 + .06 * Math.sin(Math.PI * Math.pow(t, .75)); par(ky[i], [0, .05 + .5 * t - .08 * t * t * t, -.1 - .17 * Math.sin(Math.PI * Math.pow(t, .85)) + .1 * t * t * t], [r, r, r], t > .8 ? 0 : 1); }
    tup(Y, g[16], function (t) { return sq(.062 * Math.cos(TAU * t), .212, .012 + .062 * Math.sin(TAU * t)); }, .014 * SQ, 3, .009, rnd);
    kutuDon(Y, g[17], sq(0, .135, .128), .022, .044, FA + .4, 0, .009, rnd);
  })();
  /* yerdeki gölge */
  for (i = 0; i < k[12]; i++) { a = rnd() * TAU; r = Math.sqrt(rnd()) * .46; Y.ek(Math.cos(a) * r, .01 + rnd() * .006, Math.sin(a) * r * .8, 0, 1, 0, 2, .0085); }
  havada(Y, k[13], rnd, .9, 1.7);
  Y.kam = { p: 8.5, u: 3.9, y: .84 };
  return Y.bitir(rnd);
}

/* ================= Atölye ================= */
/* Çizgi: eğri boyunca ince zerre çizgisi; yog(t) 0..1 yoğunluk, uçlara doğru seyrelir (yarım bırakılmış çizgi). */
function cizgi(Y, k, f, rol, boy, rnd, yog) {
  for (var i = 0, t, c, a, b, T, l; i < k; i++) {
    t = rnd(); if (yog && rnd() > yog(t)) { t = rnd(); if (rnd() > yog(t)) continue; }
    c = f(t); a = f(Math.max(0, t - .003)); b = f(Math.min(1, t + .003)); T = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; l = Math.hypot(T[0], T[1], T[2]) || 1;
    Y.ek(c[0] + (rnd() - .5) * .006, c[1] + (rnd() - .5) * .006, c[2] + (rnd() - .5) * .006, T[1] / l, -T[0] / l, T[2] / l, rol, boy + rnd() * .003);
  }
}
/* Atölye · Akış (seçildi): ortak bir noktadan kumdan yükselen üç ince zerre akıntısı; gevşekçe birbirine dolanır, yukarıda toza dağılır.
   Birincisi bir dere gibi düz akar, ikincisi sinyal gibi sıklık dalgaları taşır, üçüncüsü bir noktada toplanıp küçük bir ışık kümesi olur. */
function heykelAtolyeAkis(n) {
  var Y = new Yapi(n), rnd = rasgele(181), k = pay(n, [.22, .22, .22, .016, .016, .016, .008, .05, .15, .11]), i, e;
  var BAS = [[0, .08, 0]], FAZ = [0, 2.1, 4.2], H = [1.55, 1.3, 1.05];
  function yol(e, t) { var y = .08 + t * H[e], r = .09 + .26 * Math.sin(Math.PI * Math.pow(t, .8)) * (.6 + .4 * t), an = FAZ[e] + t * (3.2 + e * .6); return [Math.cos(an) * r, y, Math.sin(an) * r * .8]; }
  [0, 1, 2].forEach(function (q) {
    var f = function (t) { return yol(q, t); };
    var yg = q === 1 ? function (t) { return .15 + .85 * Math.pow(.5 + .5 * Math.sin(t * 38), 2) * (1 - .45 * t); } : function (t) { return (1 - .55 * t) * (q === 2 ? .9 : 1); };
    cizgi(Y, k[q], f, q === 2 ? 2 : 0, .0085, rnd, yg);
  });
  /* canlı noktalar: her akıntıda tek pembe boncuk ve çok hafif bir hâle */
  [0, 1, 2].forEach(function (q) { var t = [.4, .78, .55][q], c = yol(q, t); kureU(Y, k[3 + q], c, .02, 1, .011); isikTozu(Y, 5, c, .03, .09, rnd); });
  /* üçüncü akıntının ucunda toplanan küçük küme */
  var ST = yol(2, 1); for (i = 0; i < k[6]; i++) { var a = rnd() * TAU, y = rnd() * 2 - 1, qq = Math.sqrt(1 - y * y), r = .015 + rnd() * rnd() * .07; Y.ek(ST[0] + Math.cos(a) * qq * r, ST[1] + y * r, ST[2] + Math.sin(a) * qq * r, 0, 1, 0, 1, .007 + rnd() * .004); }
  for (i = 0; i < k[7]; i++) { var a2 = rnd() * TAU, r2 = .3 + rnd() * .8; Y.ek(Math.cos(a2) * r2, .12 + rnd() * 1.5, Math.sin(a2) * r2 * .7, 0, 1, 0, 2, .006 + rnd() * .006); }
  /* zerre bulutu: akıntıların çevresinde yumuşak, yukarı doğru seyrelen bir hacim; çizgiler tel gibi değil, ışıklı bir akış gibi okunur (k[9]) */
  for (i = 0; i < k[9]; i++) { var qq = Math.floor(rnd() * 3), tt = rnd(), pc, ra, th, ph; if (rnd() < tt * .55) continue; pc = yol(qq, tt); ra = .012 + .075 * rnd() * rnd() * (1 - .35 * tt); th = rnd() * TAU; ph = Math.acos(rnd() * 2 - 1); Y.ek(pc[0] + Math.sin(ph) * Math.cos(th) * ra, pc[1] + Math.cos(ph) * ra * 1.4, pc[2] + Math.sin(ph) * Math.sin(th) * ra, 0, 1, 0, 0, .0062 + rnd() * .004); }
  taban(Y, 260, 40, rnd, .25);
  Y.kam = { p: 6, u: 3.9, y: .85 };
  return Y.bitir(rnd);
}

/* İletişim: kumun üstünden geçip ufka giden tırmık izi. Ortada vurgu renginde tek ince çizgi, iki yanında ikişer soluk kum sırtı, kenarlarda kalkmış biraz kum. */
function heykelIz(n) {
  var Y = new Yapi(n), rnd = rasgele(47), k = pay(n, [.82, .18]), i, u, p, q, tx, tz, L, o, hat, yan;
  function yol(u) { return [-.5 + .5 * u + .4 * Math.sin(u * 6.2 + .4), 2.0 - 8.2 * u]; }
  for (i = 0; i < k[0]; i++) {
    u = Math.pow((i + rnd()) / k[0], 1.25); p = yol(u); q = yol(u + .004); tx = q[0] - p[0]; tz = q[1] - p[1]; L = Math.hypot(tx, tz) || 1; hat = i % 5; o = (hat - 2) * .042 + (rnd() - .5) * .007;
    Y.ek(p[0] - tz / L * o, .012 + rnd() * .006, p[1] + tx / L * o, (rnd() - .5) * .3, 1, (rnd() - .5) * .3, hat === 2 ? 1 : 2, hat === 2 ? .015 : .0085);
  }
  for (i = 0; i < k[1]; i++) {
    u = Math.pow(rnd(), 1.25); p = yol(u); q = yol(u + .004); tx = q[0] - p[0]; tz = q[1] - p[1]; L = Math.hypot(tx, tz) || 1; yan = rnd() < .5 ? -1 : 1; o = yan * (.115 + Math.abs(rnd() + rnd() - 1) * .07);
    Y.ek(p[0] - tz / L * o, .012 + rnd() * rnd() * .03, p[1] + tx / L * o, -tz / L * yan * .6, 1, tx / L * yan * .6, 2, .007 + rnd() * .006);
  }
  return Y.bitir(rnd);
}
/* Havadaki toz: seyrek, ağır ağır süzülen zerreler. */
function toz(adet) { var Y = new Yapi(adet), rnd = rasgele(77), i, R; for (i = 0; i < adet; i++) Y.ek((rnd() - .5) * 7, rnd() * 2.6, -4.5 + rnd() * 7, 0, 1, 0, 2, .006 + rnd() * rnd() * .02); R = new Float32Array(adet * 4); for (i = 0; i < R.length; i++) R[i] = rnd(); return { p: Y.p, q: Y.q, m: Y.m, r: R, n: adet }; }

/* ================= Çizim ================= */
var IZ_N = 40;
/* Zemin karakteri, durak başına [halka sıklığı, yükseklik, çarpıklık, kırık yay payı]: açılışta sakin halkalar, CAV'da asfalt (yükseklik ayrıca kısılır),
   Tiny Empire'da geniş ve yumuşak dalgalar, Atölye'de ince ve yarım kalmış yaylar, İletişim'de düz çizgiler (aşağıdaki uAcik). */
/* Heykelin ışığı, durak başına [ışık x, y, z, kenar parlaması çarpanı]. Tiny Empire arkadan aydınlanır: gövdeler kısmen karanlıkta, konturlar ışıklı. */
var ISIK_D = [[-.5, .74, .45, 1], [-.5, .74, .45, 1], [.5, .28, -.85, 3.8], [-.5, .74, .45, 1], [-.5, .74, .45, 1]];
var KUM_D = [[26, .42, .8, 0], [40, 1, 1, 0], [20, .75, 2.4, 0], [62, .6, 2.2, .75], [40, 1, 1, 0]];
/* Kum zemin: her piksel için ışın yere iner. Heykelin çevresinde halka halka, ötesinde düz tırmık izleri; imleç oluk açar. */
var KUM_K = "attribute vec2 aP; varying vec2 vUv; void main() { vUv = aP; gl_Position = vec4(aP, 0.0, 1.0); }";
var KUM_P = [
"#ifdef GL_FRAGMENT_PRECISION_HIGH", "precision highp float;", "#else", "precision mediump float;", "#endif",
"varying vec2 vUv;",
"uniform vec3 uEye, uRt, uUp, uFw, uL, uKumA, uKumB, uC1; uniform vec2 uTan, uFog; uniform float uTime, uAkis, uAcik, uGece;",
"uniform vec3 uIz[" + IZ_N + "];",
"uniform float uSakin, uAsfalt; uniform vec4 uKumP;",
"float kare(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }",
"float yuk(vec2 p) {",
"  float r = length(p) + uKumP.z * (0.035 * sin(atan(p.y, p.x) * 3.0 + 1.0) + 0.02 * sin(p.x * 2.3 - p.y * 1.7));",
"  /* uKumP: x halka sıklığı, y yükseklik, z çarpıklık, w kırık yay payı. Her durağın zemini kendi karakterini taşır. */",
"  float kir = mix(1.0, smoothstep(-0.25, 0.55, sin(atan(p.y, p.x) * 4.0 + r * 3.3 + 1.3)), uKumP.w);",
"  float halka = sin(r * uKumP.x) * kir;",
"  float cizgi = sin(p.x * uKumP.x + 1.8 * sin((p.y + uAkis) * 0.55));",
"  float k = mix(1.0, smoothstep(1.25, 2.3, r), uAcik);",
"  return mix(halka, cizgi, k) * mix(1.0, smoothstep(0.5, 0.95, r), uAcik);",
"}",
"void main() {",
"  vec3 rd = normalize(uFw + uRt * vUv.x * uTan.x + uUp * vUv.y * uTan.y);",
"  if (rd.y > -0.0005) discard;",
"  float t = -uEye.y / rd.y;",
"  float sis = smoothstep(uFog.x, uFog.y, t);",
"  if (sis > 0.996) discard;",
"  vec2 p = uEye.xz + rd.xz * t;",
"  float e = 0.006 + t * 0.0012;",
"  float h0 = yuk(p);",
"  vec2 g = vec2(yuk(p + vec2(e, 0.0)) - h0, yuk(p + vec2(0.0, e)) - h0) / e * 0.0085 * (1.0 - smoothstep(3.5, 10.5, t));",
"  g *= uKumP.y * (1.0 - 0.6 * uSakin) * (1.0 - 0.82 * uAsfalt);      /* iletişim durağında zemin susar, iz öne çıkar */",
"  /* İmlecin tırmık izi: en yakın iz parçasına dik uzaklıktan dört ince oluk. Eski deseni siler, rengi değiştirmez. */",
"  float enD = 1000.0, enS = 0.0, enG = 0.0; vec2 enN = vec2(0.0);",
"  for (int i = 0; i < " + (IZ_N - 1) + "; i++) {",
"    vec3 A = uIz[i]; vec3 B = uIz[i + 1];",
"    if (A.z <= 0.0 || B.z <= 0.0) continue;",
"    vec2 ab = B.xy - A.xy; float L2 = dot(ab, ab); if (L2 < 0.000001) continue;",
"    float u = clamp(dot(p - A.xy, ab) / L2, 0.0, 1.0);",
"    float dd = length(p - (A.xy + ab * u));",
"    if (dd < enD) { enD = dd; enN = vec2(-ab.y, ab.x) / sqrt(L2); enS = dot(p - A.xy, enN); enG = mix(A.z, B.z, u); }",
"  }",
"  float tirmik = (1.0 - smoothstep(0.062, 0.085, enD)) * enG * (1.0 - smoothstep(4.0, 9.0, t));",
"  g = mix(g, enN * (-0.36 * sin(enS * 147.8)), tirmik);",
"  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));",
"  float isik = smoothstep(-0.12, 0.72, dot(n, uL));",
"  float tane = kare(floor(p * 170.0));",
"  float yakin = 1.0 - smoothstep(2.5, 8.0, t);",
"  vec3 col = mix(uKumB, uKumA, isik) * (0.9 + 0.2 * tane * yakin);",
"  col += uKumA * step(0.989, tane) * yakin * (0.45 + 0.55 * sin(uTime * 2.0 + tane * 90.0)) * (0.25 + 0.75 * uGece);",
"  float r = length(p);",
"  col *= mix(mix(0.9, 0.34, uGece), 1.1, smoothstep(5.2, 0.5, r));",
"  col = mix(col, uKumB * 1.6 + uKumA * 0.12, smoothstep(6.0, 20.0, t) * 0.55 * uGece);",
"  col *= 1.0 - 0.5 * uAcik * smoothstep(1.05, 0.05, length((p - vec2(0.16, -0.08)) * vec2(1.0, 1.45)));",
"  /* CAV: ıslak asfalt. Kum desenleri susar, zemin kararır; su birikintisi gibi parlak yamalar ve ufukta lime ışıma. */",
"  float su = smoothstep(0.55, 0.95, sin(p.x * 1.3 + 1.7 * sin(p.y * 0.9)) * sin(p.y * 1.1 - 0.8 * sin(p.x * 0.7)) * 0.5 + 0.5 + 0.18 * kare(floor(p * 40.0)));",
"  col = mix(col, col * 0.38 + uKumA * 0.16 * su + uC1 * 0.02 * su, uAsfalt);",
"  col = mix(col, uC1 * 0.2, smoothstep(7.0, 19.0, t) * 0.5 * uAsfalt);",
"  float a = 1.0 - sis;",
"  gl_FragColor = vec4(col * a, a);",
"}"].join("\n");
/* Zerreler: heykel, parıltı ve havadaki toz aynı programla çizilir. */
var ZER_K = [
"precision highp float;",
"attribute vec3 aA; attribute vec3 aB; attribute vec3 aNA; attribute vec3 aNB; attribute vec4 aR; attribute vec3 aMA; attribute vec3 aMB;",
"uniform mat4 uVP; uniform float uT, uYaw, uTime, uPx, uDrive, uPush, uPr, uBoy, uGlow, uGece, uToz;",
"uniform vec3 uRo, uRd, uL, uEye, uSky, uC0, uC0s, uC1, uC3; uniform vec2 uFog; uniform float uRimK;",
"uniform vec3 uC4;",
"varying vec4 vC; varying float vG;",
"const float PI = 3.14159265;",
"vec3 ry(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }",
"vec3 akim(vec3 p, float t) { return vec3(sin(p.y * 3.1 + t) + cos(p.z * 2.7 - t * 0.7), sin(p.z * 3.3 + t * 0.8) + cos(p.x * 2.9 + t * 0.3), sin(p.x * 3.0 - t) + cos(p.y * 2.8 + t * 0.6)); }",
"vec3 renk(float r, float isik, float yanik) {",
"  vec3 m = mix(uC0s, uC0, clamp(isik, 0.0, 1.0));",
"  if (r < 0.5) return m;",
"  if (r < 1.5) return mix(m * 0.55, uC1 * (0.68 + 0.3 * isik), yanik);",
"  if (r < 2.5) return mix(m, uSky, 0.5);",
"  if (r < 3.5) return uC3 * (0.55 + 0.6 * isik);",
"  if (r < 4.5) return uC4 * (0.62 + 0.5 * isik);      /* rol 4: üçüncü ışık rengi (CAV'da stop kırmızısı) */",
"  return vec3(0.30, 0.335, 0.315) * (0.2 + 0.9 * isik);  /* rol 5: mat grafit (CAV'ın gövdesi, sincabın gözleri) */",
"}",
"float isikli(float r) { return step(0.5, r) * step(r, 1.5) + step(3.5, r) * step(r, 4.5); }",
"void main() {",
"  vec3 p; vec3 col; float sz; float alfa = 1.0; float vurgu = 0.0; vG = uGlow;",
"  if (uToz > 0.5) {",
"    p = aA + 0.3 * akim(aA * 0.6, uTime * 0.1 + aR.x * 6.0);",
"    sz = aMA.y * 1.1; col = mix(uC0, uSky, 0.5); alfa = 0.05 + 0.1 * aR.y;",
"  } else {",
"    float tt = clamp(uT * 1.35 - aR.x * 0.35, 0.0, 1.0);",
"    float e = smoothstep(0.25, 1.0, tt);",
"    float h = sin(PI * tt);",
"    vec3 n = normalize(mix(aNA, aNB, e) + vec3(0.0, 1e-4, 0.0));",
"    sz = mix(aMA.y, aMB.y, e);",
"    p = mix(aA, aB, e);",
"    p.y = mix(p.y, 0.012 + 0.03 * aR.y, h);",
"    p.xz += (aR.zw - 0.5) * 2.0 * h;",
"    p += akim(p * 1.4, uTime * 0.7 + aR.x * 6.0) * 0.15 * h * vec3(1.0, 0.3, 1.0);",
"    float tuy = step(0.93, aR.w);",
"    p += n * (tuy * aR.x * aR.x * 0.075 * (1.0 - h) + sin(uTime * 1.1 + aR.y * 40.0) * 0.002);",
"    p = ry(p, uYaw); n = ry(n, uYaw);",
"    vec3 w = p - uRo; vec3 dv = w - uRd * dot(w, uRd); float dd = length(dv);",
"    float f = (1.0 - smoothstep(0.0, uPr, dd)) * uPush;",
"    p += ((dv / (dd + 1e-4)) * 0.6 + akim(p * 4.0, uTime * 1.5) * 0.35) * f * 0.2;",
"    sz *= (1.0 - 0.3 * h) * (1.0 - 0.45 * tuy);",
"    vec3 V = normalize(uEye - p);",
"    float key = max(dot(n, uL), 0.0);",
"    float rim = pow(1.0 - max(dot(n, V), 0.0), 3.0);",
"    float ao = mix(0.64, 1.0, smoothstep(0.0, 0.35, p.y));",
"    float isik = ((0.07 + 0.1 * n.y + key * 1.02) * ao + rim * 0.42 * uRimK * uGece) * (0.84 + 0.3 * aR.z);",
"    float pir = pow(max(dot(n, normalize(uL + V)), 0.0), 26.0) * step(0.88, fract(aR.w * 7.3 + uTime * 0.11));",
"    float la = aMA.z < 0.0 ? 1.0 : step(aMA.z, uDrive);",
"    float lb = aMB.z < 0.0 ? 1.0 : step(aMB.z, uDrive);",
"    col = mix(renk(aMA.x, isik, la), renk(aMB.x, isik, lb), e) + uC0 * pir * (0.25 + 0.6 * uGece);",
"    vurgu = mix(isikli(aMA.x) * la, isikli(aMB.x) * lb, e);",
"    alfa = mix(1.0, 0.6, tuy);",
"  }",
"  vec4 g = uVP * vec4(p, 1.0);",
"  float px = sz * uBoy * uPx / g.w;",
"  float sis = smoothstep(uFog.x, uFog.y, g.w);",
"  if (uGlow > 0.5) {",
"    if (aR.w > mix(0.2, 0.4, vurgu)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 1.0; vC = vec4(0.0); return; }",
"    px *= mix(4.5, 5.5, vurgu); alfa *= mix(0.05, 0.06, vurgu);",
"  }",
"  gl_Position = g;",
"  gl_PointSize = max(px, 1.0);",
"  vC = vec4(mix(col, uSky, sis * 0.85), alfa * clamp(px, 0.3, 1.0) * (1.0 - sis));",
"}"].join("\n");
var ZER_P = [
"precision mediump float; varying vec4 vC; varying float vG;",
"void main() {",
"  float d = length(gl_PointCoord - 0.5);",
"  float a = (vG > 0.5 ? exp(-d * d * 18.0) : smoothstep(0.5, 0.36, d)) * vC.a;",
"  if (a < 0.012) discard;",
"  gl_FragColor = vec4(vC.rgb * a, vG > 0.5 ? 0.0 : a);",
"}"].join("\n");

function carp(a, b) { var o = new Float32Array(16), i, j, k, s; for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) { s = 0; for (k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
function bak3(e, c) {
  var zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2], l = Math.hypot(zx, zy, zz) || 1; zx /= l; zy /= l; zz /= l;
  var xx = zz, xy = 0, xz = -zx; l = Math.hypot(xx, xz) || 1; xx /= l; xz /= l;
  var yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  return { m: new Float32Array([xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0, -(xx * e[0] + xy * e[1] + xz * e[2]), -(yx * e[0] + yy * e[1] + yz * e[2]), -(zx * e[0] + zy * e[1] + zz * e[2]), 1]), x: [xx, xy, xz], y: [yx, yy, yz], z: [zx, zy, zz] };
}
function persp(th, asp, yakin, uzak) { var f = 1 / th, nf = 1 / (yakin - uzak); return new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (uzak + yakin) * nf, -1, 0, 0, 2 * uzak * yakin * nf, 0]); }

/* Kamera: durak başına eğim (derece), uzaklık, yana kayma ve bakış yüksekliği. Küp ve kıyı biraz yukarıdan görülür. */
var KAM = [{ p: 6.5, u: 4.0, x: -.5, y: .68 }, { p: 9.5, u: 4.1, x: -.45, y: .5 }, { p: 9.5, u: 3.8, x: -.45, y: .56 }, { p: 9, u: 3.55, x: -.36, y: .44 }, { p: 7.5, u: 4.2, x: -.3, y: .6 }];
/* Bir biçim kendi kamerasını isteyebilir (heykelde kam: eğim, uzaklık, bakış yüksekliği; pd dik ekrandaki eğim, x yana kayma, g ekrana sığması gereken yarı genişlik, ga bunun ayrıntı görünümündeki değeri; verilmeyen durağınki kalır). */
function kamAl(i, h, dik) { var k = KAM[i]; return h && h.kam ? { p: dik && h.kam.pd ? h.kam.pd : h.kam.p, u: h.kam.u, x: h.kam.x === undefined ? k.x : h.kam.x, y: h.kam.y, g: h.kam.g, ga: h.kam.ga } : k; }
var AYAW = [.2, -.32, .62, .26, 0];                   /* heykelin en iyi göründüğü açı; ayrıntıda burada durur */
var GENLIK = [.34, .5, .5, .36, 0];                   /* bu açının çevresinde salınım */
var K = { fov: 36, gen: 1.25, genDik: 1.1, oran: .3, akis: 2.4, sureUzun: 1200, sureKisa: 520 };
var SON = ISLER.length - 1, DAR = window.innerWidth < 720, N = DAR ? 60000 : 150000;
var el = document.getElementById("sahne"), cv = el.querySelector("canvas"), dev = el.querySelector(".dev"), gl = null, PG, PZ, PV, UG = {}, UZ = {}, UV = {}, AZR = {}, H = [], RB, TZ, UCGEN;
var S = { i: 0, j: 0, t0: -1e9, sure: 1200, sonGit: -1e9, par: [0, 0], hp: [0, 0], im: [0, 0], imT: -1e9, itme: 0, surusT: null, akis: 0, akis0: 0, akisYon: 1, zaman: 0, sonKare: 0, W: 1, H: 1, ayr: 0, ayrHedef: 0, giris: false, ufuk: -1, tVar: 0, tOnce: 0 };
var IZ = [], izVeri = new Float32Array(IZ_N * 3), raf = 0;
/* Kalite: kare süresi uzarsa sırayla çözünürlük, parıltı ve zerre sayısı azalır. */
var KALITE = { kademe: 0, ort: 16, sonBak: 0, dpr: 2, parilti: true, oran: 1 };

/* Ayrıntıda heykelin üstüne düşen notlar: heykelin kendi koordinatında bir nokta, etiket ve etiketin kayması (em). */
var NOT = (function () {
  var a = YOL.at(.035), b = YOL.at(.965), m = YOL.at(.52);
  return [
    [{ p: [.05, 1.36, .08], t: { tr: "Üç parça", en: "Three pieces" }, o: [5, -4] }, { p: [.58, .52, 0], t: { tr: "94 zerre", en: "94 grains" }, o: [5, 3] }],
    /* CAV: Gece sahnesinde ayrıntı notu yok (eski kıyı maketinin rota notları kalktı) */
    [],
    /* Tiny Empire: ada, sincap, dökülen şeker */
    [{ p: [-.14, 1.4, -.12], t: { tr: "İlk kule", en: "The first tower" }, o: [-5, -4] }, { p: [.144, 1.27, .263], t: { tr: "Sincap", en: "The squirrel" }, o: [3, -8] }, { p: [.52, .08, 0], t: { tr: "Kuma dökülen şeker", en: "Sugar falling to the sand" }, o: [-4, 5] }],
    /* Atölye: her akıntı bir prototip; notlar akıntının pembe boncuğuna ve ucuna düşer */
    [{ p: [.08, .7, .22], t: { tr: "01 · Dereyi Aç", en: "01 · Dereyi Aç" }, o: [-7, 5] }, { p: [.07, 1.09, -.16], t: { tr: "02 · İkinci Sinyal", en: "02 · İkinci Sinyal" }, o: [-6, -3] }, { p: [.27, .66, .08], t: { tr: "03 · Emanet Hanı", en: "03 · Emanet Hanı" }, o: [7, 6] }],
    []
  ];
})();

/* Zerre sırasını karıştırır: ilk M zerre heykelin eşit dağılmış bir örneği olur. */
/* Taslak · biçim seçimi: yalnız CAV için yeni sahne ve eski maket (Atölye: Halkalar, Tiny Empire: Ada seçildi). Seçilen biçim aynı durakta zerre geçişiyle değişir.
   Düğmeler ekranın üstünde; 1, 2, 3 tuşları da seçer. Adresle açılış: ?cav=0|1|2 &te= &at= . Yön seçilince bu bölüm ve seçilmeyen üreteçler kalkar. */
var CESIT = {
}, SECIM = {}, HV = {}, heykelYukle = null, cesitEl = null;
(function () { var Q = new URLSearchParams(location.search); Object.keys(CESIT).forEach(function (d) { var v = parseInt(Q.get(CESIT[d].ad), 10); SECIM[d] = v >= 0 && v < CESIT[d].f.length ? v : 0; HV[d] = []; }); })();
function cesitSec(d, v) {
  var C = CESIT[d]; if (!C || !gl || !heykelYukle || v === SECIM[d] || !C.f[v]) return;
  if (!HV[d][v]) HV[d][v] = heykelYukle(C.f[v], d * 10 + v);
  var simdi = performance.now(), orta = S.i !== S.j || (S.giris && simdi - S.t0 < S.sure);
  if (d === S.j && !orta && !hareketsiz()) { S.ha = H[d]; S.giris = true; S.t0 = simdi; S.sure = K.sureUzun; S.surusT = null; S.tOnce = S.tVar; S.tVar = S.zaman; }      /* eski biçim kuma iner, yenisi kalkar */
  H[d] = HV[d][v]; SECIM[d] = v; cesitYaz(); iste();
}
function cesitYaz() {
  var C = CESIT[S.j], hud = el.querySelector(".hud");
  if (!cesitEl && hud) {
    cesitEl = document.createElement("div"); cesitEl.className = "h-cesit"; cesitEl.setAttribute("role", "group"); cesitEl.setAttribute("aria-label", "Taslak: biçim seçimi"); hud.appendChild(cesitEl);
    cesitEl.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest("button") : null; if (b) cesitSec(S.j, +b.getAttribute("data-v")); });
  }
  el.classList.toggle("notsuz", !!C && SECIM[S.j] !== C.eski);      /* ayrıntıdaki notlar eski maketlere göre yerleşik; yeni biçimlerde gizlenir */
  if (!cesitEl) return; cesitEl.hidden = !C || !gl; if (!C) return;
  cesitEl.innerHTML = "<span>Taslak · biçim</span>" + C.et.map(function (t, i) { return '<button type="button" data-v="' + i + '" aria-pressed="' + (i === SECIM[S.j]) + '"' + (i === SECIM[S.j] ? ' class="et"' : "") + ">" + t + "</button>"; }).join("");
}

/* İç gövde: heykelin zerre yüzeyinin altındaki opak kabuk (heykel.js içinde govde). Aynı ışıkla, zerrelerden bir ton koyu boyanır.
   Geçişte nokta nokta seyrelerek kaybolur ve belirir; derinliğe yazdığı için arkadaki zerreleri de örter. */
var GOV_K = [
"attribute vec3 aP; attribute vec3 aN; attribute float aR; uniform mat4 uVP; uniform float uYaw; uniform vec3 uL; varying float vI; varying float vW; varying float vR; varying vec3 vP;",
"vec3 ry(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }",
"void main() {",
"  vec3 p = ry(aP, uYaw); vec3 n = ry(aN, uYaw);",
"  vI = (0.07 + 0.1 * n.y + max(dot(n, uL), 0.0) * 1.02) * mix(0.64, 1.0, smoothstep(0.0, 0.35, p.y));",
"  vec4 g = uVP * vec4(p, 1.0); vW = g.w; vR = aR; vP = p; gl_Position = g;",
"}"].join("\n");
var GOV_P = [
"precision mediump float; uniform vec3 uC0, uC0s, uC1, uC3, uSky; uniform vec2 uFog; uniform float uAlfa, uTon, uPr, uPush; uniform vec3 uRo, uRd; varying float vI; varying float vW; varying float vR; varying vec3 vP;",
"float kare(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }",
"void main() {",
"  if (uAlfa < 0.999 && kare(floor(gl_FragCoord.xy)) > uAlfa) discard;",
"  /* imlecin değdiği yerde gövde de açılır: zerreler dağılırken altında dolu bir yüz kalmaz */",
"  vec3 w = vP - uRo; float ac = (1.0 - smoothstep(uPr * 0.6, uPr * 1.15, length(w - uRd * dot(w, uRd)))) * uPush;",
"  if (ac > 0.02 && kare(floor(gl_FragCoord.xy) + 7.0) < ac * 1.4) discard;",
"  vec3 gv = mix(uC0s, uC0, clamp(vI * 0.78, 0.0, 1.0));",
"  /* yüzün rolü: gövde, vurgu, soluk, ikinci renk; zerrelerden bir ton koyu */",
"  vec3 col = (vR < 0.5 ? gv : vR < 1.5 ? uC1 * (0.42 + 0.42 * vI) : vR < 2.5 ? mix(gv, uSky, 0.55) : uC3 * (0.4 + 0.5 * vI)) * uTon;",
"  gl_FragColor = vec4(mix(col, uSky, smoothstep(uFog.x, uFog.y, vW) * 0.85), 1.0);",
"}"].join("\n");
function karistir(h, rnd) {
  var i, j, c, a, b, t;
  for (i = h.n - 1; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); a = i * 3; b = j * 3; for (c = 0; c < 3; c++) { t = h.p[a + c]; h.p[a + c] = h.p[b + c]; h.p[b + c] = t; t = h.q[a + c]; h.q[a + c] = h.q[b + c]; h.q[b + c] = t; t = h.m[a + c]; h.m[a + c] = h.m[b + c]; h.m[b + c] = t; } }
  return h;
}
function kurGL() {
  try { gl = cv.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true }); } catch (e) { gl = null; }
  if (!gl) return false;
  function golge(tur, kaynak) { var s = gl.createShader(tur); gl.shaderSource(s, kaynak); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { if (window.console) console.error("Rakyar sahne: gölgelendirici derlenmedi", gl.getShaderInfoLog(s)); return null; } return s; }
  function program(k, p, sabit) { var v = golge(gl.VERTEX_SHADER, k), f = golge(gl.FRAGMENT_SHADER, p), pr; if (!v || !f) return null; pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); if (sabit) gl.bindAttribLocation(pr, 0, sabit); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { if (window.console) console.error("Rakyar sahne: program bağlanmadı", gl.getProgramInfoLog(pr)); return null; } return pr; }
  PG = program(KUM_K, KUM_P, "aP"); PZ = program(ZER_K, ZER_P, "aA"); if (!PG || !PZ) return false;
  PV = program(GOV_K, GOV_P, "aP");      /* derlenmezse iç gövde çizilmez, site yine çalışır */
  if (PV) { ["uVP", "uYaw", "uL", "uC0", "uC0s", "uC1", "uC3", "uSky", "uFog", "uAlfa", "uTon", "uPr", "uPush", "uRo", "uRd"].forEach(function (u) { UV[u] = gl.getUniformLocation(PV, u); }); UV.aN = gl.getAttribLocation(PV, "aN"); UV.aR = gl.getAttribLocation(PV, "aR"); }
  ["uEye", "uRt", "uUp", "uFw", "uL", "uKumA", "uKumB", "uC1", "uTan", "uFog", "uTime", "uAkis", "uAcik", "uGece", "uIz", "uSakin", "uAsfalt", "uKumP"].forEach(function (u) { UG[u] = gl.getUniformLocation(PG, u); });
  ["uVP", "uT", "uYaw", "uTime", "uPx", "uDrive", "uPush", "uPr", "uBoy", "uGlow", "uGece", "uToz", "uRo", "uRd", "uL", "uEye", "uSky", "uC0", "uC0s", "uC1", "uC3", "uC4", "uFog", "uRimK"].forEach(function (u) { UZ[u] = gl.getUniformLocation(PZ, u); });
  ["aA", "aB", "aNA", "aNB", "aR", "aMA", "aMB"].forEach(function (a) { AZR[a] = gl.getAttribLocation(PZ, a); });
  function tampon(d) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; }
  var r = rasgele(99), R = new Float32Array(N * 4), i; for (i = 0; i < R.length; i++) R[i] = r();
  heykelYukle = function (f, s) { var h = karistir(f(N), rasgele(300 + s)); return { p: tampon(h.p), q: tampon(h.q), m: tampon(h.m), g: h.govde ? tampon(new Float32Array(h.govde)) : null, gn: h.govde ? h.govde.length / 7 : 0, ton: h.govdeTon || 1, kam: h.kam || null, yaw: h.yaw || null }; };
  [heykelIsaret, heykelCavGece, heykelKupAda, heykelAtolyeAkis, heykelIz].forEach(function (f, s) { if (CESIT[s]) { HV[s][SECIM[s]] = heykelYukle(CESIT[s].f[SECIM[s]], s * 10 + SECIM[s]); H.push(HV[s][SECIM[s]]); } else H.push(heykelYukle(f, s)); });
  RB = tampon(R); var c = toz(DAR ? 220 : 520); TZ = { p: tampon(c.p), q: tampon(c.q), m: tampon(c.m), r: tampon(c.r), n: c.n };
  UCGEN = tampon(new Float32Array([-1, -1, 3, -1, -1, 3]));
  gl.depthFunc(gl.LEQUAL);
  cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); el.classList.add("yok"); gl = null; });
  return true;
}
function boyut() {
  var r = el.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, r.width * r.height > 1500000 ? 1.5 : 2, KALITE.dpr), w = Math.max(2, Math.round(r.width * d)), h = Math.max(2, Math.round(r.height * d));
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  S.W = r.width; S.H = r.height; S.ufuk = -1;
}
function yaklas(v, hedef, dt, tau) { return v + (hedef - v) * (1 - Math.exp(-dt / tau)); }

function ciz(simdi) {
  var az = hareketsiz(), w = cv.width, h = cv.height; if (!gl || w < 4 || h < 4) return false;
  var ham = Math.max(0, simdi - S.sonKare), dt = Math.min(64, ham); S.sonKare = simdi; if (!az) S.zaman += dt / 1000;
  if (ham > 0 && ham < 400) KALITE.ort += (ham - KALITE.ort) * .05;
  if (!az && simdi - KALITE.sonBak > 1800 && S.zaman > 2.5) {
    KALITE.sonBak = simdi;
    if (KALITE.ort > 30 && KALITE.kademe < 4) { KALITE.kademe++; if (KALITE.kademe === 1) { KALITE.dpr = 1; boyut(); w = cv.width; h = cv.height; } else if (KALITE.kademe === 2) KALITE.parilti = false; else KALITE.oran = KALITE.kademe === 3 ? .6 : .36; KALITE.ort = 20; }
  }
  var cizN = Math.floor(N * KALITE.oran);
  var T = az ? 1 : sik((simdi - S.t0) / S.sure, 0, 1), gecis = T < 1 && (S.i !== S.j || S.giris); if (T >= 1) { S.giris = false; S.ha = null; } if (!gecis) S.i = S.j;
  var from = S.i, to = S.j, e = gecis ? yumus(sik((T * 1.35 - .44) / .74, 0, 1)) : 1, ek = gecis ? yumus(T) : 1;
  /* Kamera */
  var asp = w / h, dik = asp < .8, th = Math.tan(K.fov * Math.PI / 360), CA = kamAl(from, S.ha || H[from], dik), CB = kamAl(to, H[to], dik);
  S.ayr = az ? S.ayrHedef : yaklas(S.ayr, S.ayrHedef, dt, 230);
  var pit = (CA.p + (CB.p - CA.p) * ek) * Math.PI / 180, uz = (CA.u + (CB.u - CA.u) * ek) * (1 - .13 * S.ayr), cx = dik ? 0 : CA.x + (CB.x - CA.x) * ek - .3 * S.ayr, by = CA.y + (CB.y - CA.y) * ek;
  var genA = CA.g || K.gen, genB = CB.g || K.gen, gen = genA + (genB - genA) * ek, genAyr = (CA.ga || genA * .87) + ((CB.ga || genB * .87) - (CA.ga || genA * .87)) * ek;
  uz = Math.max(uz, (dik ? K.genDik : gen + (genAyr - gen) * S.ayr) / (th * asp));
  if (dik) by -= (K.oran + .22 * S.ayr) * uz * th;
  S.par[0] = az ? 0 : yaklas(S.par[0], S.hp[0], dt, 260); S.par[1] = az ? 0 : yaklas(S.par[1], S.hp[1], dt, 260);
  var yawK = S.par[0] * .1 * (dik ? .4 : 1); pit -= S.par[1] * .03;
  var bak = [cx, by, 0], goz = [cx + Math.sin(yawK) * Math.cos(pit) * uz, by + Math.sin(pit) * uz, Math.cos(yawK) * Math.cos(pit) * uz];
  var V = bak3(goz, bak), VP = carp(persp(th, asp, .1, 40), V.m);
  /* Ufuk: göğün rengi ve dev ad ona göre oturur */
  var ufuk = S.H * (.5 - .5 * V.z[1] / (V.y[1] * th));
  if (Math.abs(ufuk - S.ufuk) > .4) { S.ufuk = ufuk; el.style.setProperty("--ufuk", (ufuk / S.H * 100).toFixed(2) + "%"); devOtur(); }
  /* Heykelin dönüşü: işaret salınır, iz durur, öbürleri yavaşça döner; ayrıntıda hepsi durur */
  /* Bir biçim kendi duruş açısını ve salınımını isteyebilir (heykelde yaw: { a, g }). */
  var HYA = S.ha || H[from], HYB = H[to];
  function yaw(k, t0, h) { return (h && h.yaw ? h.yaw.a : k === 0 ? 0 : AYAW[k]) + (h && h.yaw ? h.yaw.g : GENLIK[k]) * Math.sin((S.zaman - t0) * (k === 0 ? .45 : .24)); }
  var yw = az ? (HYB.yaw ? HYB.yaw.a : AYAW[to]) : yaw(from, gecis ? S.tOnce : S.tVar, HYA) + (yaw(to, S.tVar, HYB) - yaw(from, gecis ? S.tOnce : S.tVar, HYA)) * e;
  if (S.ayr > .001) { var hy = HYB.yaw ? HYB.yaw.a : AYAW[to], fark = yw - hy; fark -= TAU * Math.round(fark / TAU); yw = hy + fark * (1 - S.ayr); }
  /* İmleç ışını: heykeli karıştırır, kumda oluk açar */
  var canliIm = !az && simdi - S.imT < 220; S.itme = az ? 0 : yaklas(S.itme, canliIm ? 1 : 0, dt, 200); if (S.itme < .002) S.itme = 0;
  var rd = [-V.z[0] + V.x[0] * S.im[0] * th * asp + V.y[0] * S.im[1] * th, -V.z[1] + V.x[1] * S.im[0] * th * asp + V.y[1] * S.im[1] * th, -V.z[2] + V.x[2] * S.im[0] * th * asp + V.y[2] * S.im[1] * th], rl = Math.hypot(rd[0], rd[1], rd[2]);
  rd[0] /= rl; rd[1] /= rl; rd[2] /= rl;
  if (gecis && S.i !== S.j) S.akis = S.akis0 + S.akisYon * K.akis * yumus(T);
  if (canliIm && rd[1] < -.03) {
    var tg = -goz[1] / rd[1], gx = goz[0] + rd[0] * tg, gz = goz[2] + rd[2] * tg, sn = IZ[IZ.length - 1];
    var ara = sn && !sn.kopuk ? Math.hypot(gx - sn.x, gz - (sn.zs + S.akis)) : 9;
    if (tg < 11 && ara > .05) { if (sn && ara > .6 && !sn.kopuk) IZ.push({ kopuk: true, t: simdi });      /* imleç uzağa sıçradıysa iz kopar, araya çizgi çekilmez */
      IZ.push({ x: gx, zs: gz - S.akis, t: simdi }); while (IZ.length > IZ_N) IZ.shift(); }
  }
  var omur = to === SON ? 40000 : 6000, i, q, g, izVar = false;
  for (i = 0; i < IZ_N; i++) { q = IZ[i]; g = q && !q.kopuk ? Math.max(0, 1 - (simdi - q.t) / omur) : 0; if (g > 0) izVar = true; izVeri[i * 3] = q && !q.kopuk ? q.x : 0; izVeri[i * 3 + 1] = q && !q.kopuk ? q.zs + S.akis : -99; izVeri[i * 3 + 2] = az ? 0 : Math.min(1, g * 4); }
  /* Sürüş: CAV kurulunca yol bir kez baştan sona yanar */
  var surus = 1;
  if (to === 1 && !gecis && !az) { if (S.surusT === null) S.surusT = simdi; surus = sik((simdi - S.surusT) / 3200, 0, 1); surus = .5 - .5 * Math.cos(Math.PI * surus); }
  else if (to === 1 && gecis) surus = 0;
  var PA = PALET[AYAR.kabuk][from], PB = PALET[AYAR.kabuk][to], R = function (k) { return kar3(hex(PA[k]), hex(PB[k]), ek); };
  var gece = PA.g + (PB.g - PA.g) * ek, acik = (from === SON ? 0 : 1) + ((to === SON ? 0 : 1) - (from === SON ? 0 : 1)) * ek, sky = R("sh");
  gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  /* 1 · Kum */
  gl.useProgram(PG); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.bindBuffer(gl.ARRAY_BUFFER, UCGEN); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.uniform3f(UG.uEye, goz[0], goz[1], goz[2]); gl.uniform3f(UG.uRt, V.x[0], V.x[1], V.x[2]); gl.uniform3f(UG.uUp, V.y[0], V.y[1], V.y[2]); gl.uniform3f(UG.uFw, -V.z[0], -V.z[1], -V.z[2]);
  gl.uniform3f(UG.uL, -.66, .46, .59); gl.uniform3fv(UG.uKumA, R("ka")); gl.uniform3fv(UG.uKumB, R("kb")); gl.uniform3fv(UG.uC1, R("c1"));
  gl.uniform2f(UG.uTan, th * asp, th); gl.uniform2f(UG.uFog, uz + 2.5, uz + 26); gl.uniform1f(UG.uTime, S.zaman); gl.uniform1f(UG.uAkis, S.akis); gl.uniform1f(UG.uAcik, acik); gl.uniform1f(UG.uGece, gece); gl.uniform1f(UG.uSakin, 1 - acik); (function () { var a = KUM_D[from] || KUM_D[0], b = KUM_D[to] || KUM_D[0]; gl.uniform4f(UG.uKumP, a[0] + (b[0] - a[0]) * ek, a[1] + (b[1] - a[1]) * ek, a[2] + (b[2] - a[2]) * ek, a[3] + (b[3] - a[3]) * ek); })(); gl.uniform1f(UG.uAsfalt, (from === 1 ? 1 - ek : 0) + (to === 1 ? ek : 0) * (from === 1 ? 0 : 1) + (from === 1 && to === 1 ? ek : 0)); gl.uniform3fv(UG.uIz, izVeri);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  /* 2a · İç gövde: geçişte giden heykelinki hemen seyrelir, gelenin gövdesi zerreler yerine otururken belirir */
  if (PV) {
    gl.useProgram(PV); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    gl.uniformMatrix4fv(UV.uVP, false, VP); gl.uniform1f(UV.uYaw, yw); gl.uniform3f(UV.uL, -.5, .74, .45);
    gl.uniform3fv(UV.uC0, R("c0")); gl.uniform3fv(UV.uC0s, R("c0s")); gl.uniform3fv(UV.uC1, R("c1")); gl.uniform3fv(UV.uC3, R("c3")); gl.uniform3fv(UV.uSky, sky); gl.uniform2f(UV.uFog, uz + 1.6, uz + 9.5);
    gl.uniform1f(UV.uPr, .36); gl.uniform1f(UV.uPush, S.itme); gl.uniform3f(UV.uRo, goz[0], goz[1], goz[2]); gl.uniform3f(UV.uRd, rd[0], rd[1], rd[2]);
    (gecis ? [[S.ha || H[from], 1 - yumus(sik(T / .1, 0, 1))], [H[to], yumus(sik((T - .8) / .2, 0, 1))]] : [[H[to], 1]]).forEach(function (c) {
      var G = c[0]; if (!G.g || c[1] < .01) return; gl.uniform1f(UV.uTon, G.ton);
      gl.bindBuffer(gl.ARRAY_BUFFER, G.g); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
      if (UV.aN >= 0) { gl.enableVertexAttribArray(UV.aN); gl.vertexAttribPointer(UV.aN, 3, gl.FLOAT, false, 28, 12); }
      if (UV.aR >= 0) { gl.enableVertexAttribArray(UV.aR); gl.vertexAttribPointer(UV.aR, 1, gl.FLOAT, false, 28, 24); }
      gl.uniform1f(UV.uAlfa, c[1]); gl.drawArrays(gl.TRIANGLES, 0, G.gn);
    });
  }
  /* 2 · Heykel */
  gl.useProgram(PZ); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
  gl.uniformMatrix4fv(UZ.uVP, false, VP); gl.uniform1f(UZ.uYaw, yw); gl.uniform1f(UZ.uTime, S.zaman); gl.uniform1f(UZ.uPx, h / (2 * th)); gl.uniform1f(UZ.uDrive, surus);
  gl.uniform1f(UZ.uPush, S.itme); gl.uniform1f(UZ.uPr, .36); gl.uniform1f(UZ.uBoy, (DAR ? .62 : .5) / Math.sqrt(KALITE.oran)); gl.uniform1f(UZ.uGece, gece);
  gl.uniform3f(UZ.uRo, goz[0], goz[1], goz[2]); gl.uniform3f(UZ.uRd, rd[0], rd[1], rd[2]); (function () { var a = ISIK_D[from] || ISIK_D[0], b = ISIK_D[to] || ISIK_D[0], m = function (i) { return a[i] + (b[i] - a[i]) * ek; }; gl.uniform3f(UZ.uL, m(0), m(1), m(2)); gl.uniform1f(UZ.uRimK, m(3)); })(); gl.uniform3f(UZ.uEye, goz[0], goz[1], goz[2]);
  gl.uniform3fv(UZ.uSky, sky); gl.uniform3fv(UZ.uC0, R("c0")); gl.uniform3fv(UZ.uC0s, R("c0s")); gl.uniform3fv(UZ.uC1, R("c1")); gl.uniform3fv(UZ.uC3, R("c3")); gl.uniform3fv(UZ.uC4, kar3(hex(PA.c4 || PA.c1), hex(PB.c4 || PB.c1), ek)); gl.uniform2f(UZ.uFog, uz + 1.6, uz + 9.5);
  function bagla(yer, tmp, boy) { if (yer < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, tmp); gl.enableVertexAttribArray(yer); gl.vertexAttribPointer(yer, boy, gl.FLOAT, false, 0, 0); }
  var HA = S.ha || H[from], HB = H[to];
  bagla(AZR.aA, HA.p, 3); bagla(AZR.aB, HB.p, 3); bagla(AZR.aNA, HA.q, 3); bagla(AZR.aNB, HB.q, 3); bagla(AZR.aMA, HA.m, 3); bagla(AZR.aMB, HB.m, 3); bagla(AZR.aR, RB, 4);
  gl.uniform1f(UZ.uToz, 0); gl.uniform1f(UZ.uGlow, 0); gl.uniform1f(UZ.uT, gecis ? T : 1); gl.drawArrays(gl.POINTS, 0, cizN);
  /* 3 · Parıltı: yalnız gecede, vurgu zerreleri ve her beş zerreden biri ışık saçar */
  gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.BLEND); gl.depthMask(false);
  if (gece > .02 && KALITE.parilti) { gl.blendFunc(gl.ONE, gl.ONE); gl.uniform1f(UZ.uGlow, 1); gl.drawArrays(gl.POINTS, 0, cizN); }
  /* 4 · Havadaki toz */
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1f(UZ.uGlow, 0); gl.uniform1f(UZ.uToz, 1); gl.uniform1f(UZ.uBoy, 1);
  bagla(AZR.aA, TZ.p, 3); bagla(AZR.aB, TZ.p, 3); bagla(AZR.aNA, TZ.q, 3); bagla(AZR.aNB, TZ.q, 3); bagla(AZR.aMA, TZ.m, 3); bagla(AZR.aMB, TZ.m, 3); bagla(AZR.aR, TZ.r, 4);
  gl.drawArrays(gl.POINTS, 0, TZ.n);
  gl.depthMask(true); gl.disable(gl.BLEND);
  /* Ayrıntıdaki notlar */
  if (S.ayr > .02 && !dik) notOtur(VP, yw);
  return !az || gecis || Math.abs(S.ayrHedef - S.ayr) > .002 || izVar;
}
function dongu(simdi) { raf = 0; if (document.hidden) return; if (ciz(simdi)) raf = requestAnimationFrame(dongu); }
function iste() { if (!raf && gl) raf = requestAnimationFrame(dongu); }

/* ================= Arayüz ================= */
function q(s) { return document.querySelector(s); }
var bilgi = q(".h-bilgi"), ayrinti = q("#ayrinti"), yazT = 0, ayrAcik = false, sonOdak = null, itti = false, emPx = 13;
(function () { var ol = q(".h-dizin"), i, li; for (i = 0; i < ISLER.length; i++) { li = document.createElement("li"); li.innerHTML = '<button type="button" class="kucuk" data-git="' + i + '"><i>0' + (i + 1) + '</i><span lang="en"></span></button>'; ol.appendChild(li); } })();
function soz(k) { return k === 0 ? CUMLE[AYAR.cumle][durum.dil] : ISLER[k].soz[durum.dil]; }
function renkYaz() {
  var P = PALET[AYAR.kabuk][S.j], s = kok.style;
  s.setProperty("--sz", P.sz); s.setProperty("--sh", P.sh); s.setProperty("--sd", P.sd); s.setProperty("--sy", P.yazi); s.setProperty("--ss", P.soluk); s.setProperty("--sv", P.c1);
  s.colorScheme = P.g ? "dark" : "light"; var tc = q('meta[name="theme-color"]'); if (tc) tc.setAttribute("content", P.sz);
}
/* İletişim satırları: adres varsa bağlantı ve açık yazı, yoksa satırın kendisi gizlenir ("eklenecek" yazmaz; derleme yine uyarır). */
function iletisimYaz(M) {
  var e = q(".i-eposta"), s = q(".i-sosyal"), a;
  e.innerHTML = ""; s.innerHTML = ""; e.parentNode.hidden = !ILETISIM.eposta; s.parentNode.hidden = !ILETISIM.sosyal.length;
  if (ILETISIM.eposta) { a = document.createElement("a"); a.href = "mailto:" + ILETISIM.eposta; a.textContent = ILETISIM.eposta; e.className = "i-eposta"; e.appendChild(a); } else { e.className = "i-eposta eksik"; e.textContent = M.eposta; }
  if (ILETISIM.sosyal.length) { s.className = "i-sosyal"; ILETISIM.sosyal.forEach(function (h, i) { a = document.createElement("a"); a.href = h.url; a.textContent = h.ad; a.rel = "noopener"; if (i) s.appendChild(document.createTextNode(" · ")); s.appendChild(a); }); } else { s.className = "i-sosyal eksik"; s.textContent = M.sosyal; }
}
/* Dev ad: genişliğe ve göğün yüksekliğine sığar, tabanı ufka oturur. */
function devOtur() {
  var ad = dev.textContent || "", dik = S.W / S.H < .8, fs = Math.min(S.W * (dik ? .92 : .8) / (Math.max(3, ad.length) * .54), (S.ufuk - S.H * (dik ? .12 : .075)) / .72);
  fs = Math.max(40, fs); dev.style.fontSize = fs.toFixed(1) + "px";
  dev.style.transform = "translate(" + (dik ? S.W * .04 : S.W * .028).toFixed(1) + "px," + (S.ufuk - fs * .72).toFixed(1) + "px)";
}
function yaz() {
  var d = durum.dil, w = ISLER[S.j], M = METIN[d]; cv.style.cursor = w.ayr ? "pointer" : "";
  kok.lang = d; emPx = parseFloat(getComputedStyle(q(".hud")).fontSize) || 13;
  q(".b-tur").textContent = w.tur[d]; q(".b-ad").textContent = w.ad[d]; q(".b-soz").textContent = soz(S.j); dev.textContent = w.ad[d];
  q("#incele").hidden = !w.git; if (w.git) q("#incele").textContent = w.git[d];
  q(".b-iletisim").hidden = S.j !== SON; q(".i-yaz").textContent = M.iyaz; q(".i-takip").textContent = M.itakip; iletisimYaz(M);
  q(".h-yaz").textContent = M.yaz; q(".h-yaz").hidden = S.j === SON; q(".h-kaydir").textContent = M.kaydir; q(".h-kaydir").classList.toggle("git", S.j !== 0);
  q(".h-nav").setAttribute("aria-label", M.duraklar); q("#a-geri").textContent = M.geri;
  Array.prototype.forEach.call(document.querySelectorAll(".h-dizin li"), function (li, i) { li.className = i === S.j ? "et" : ""; li.querySelector("span").textContent = ISLER[i].ad[d]; li.querySelector("button").setAttribute("aria-current", i === S.j ? "true" : "false"); });
  document.title = S.j === 0 ? "Rakyar · " + w.tur[d] : w.ad[d] + " · Rakyar";
  Array.prototype.forEach.call(document.querySelectorAll(".h-dil button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-dil") === d)); });
  renkYaz(); devOtur(); ayrYaz();
}
/* Durağa git: zerreler kuma çöker, yeni biçimde kabarır. Art arda gelen geçişler kısalır; acele edene yol verilir. */
function git(k, yon) {
  var simdi = performance.now(), adet = ISLER.length; k = ((k % adet) + adet) % adet; if (k === S.j) return;      /* duraklar daire: sondan sonra ilk, ilkten önce son */
  if (ayrAcik) ayrKapat(true);
  if (S.i !== S.j) S.i = S.j;
  S.ha = null;
  S.sure = simdi - S.sonGit < 2600 ? K.sureKisa : K.sureUzun; S.sonGit = simdi;
  S.akisYon = yon || (k > S.i ? 1 : -1); S.akis0 = S.akis; S.j = k; S.t0 = simdi; S.surusT = null; S.giris = false; S.tOnce = S.tVar; S.tVar = S.zaman;
  renkYaz(); cesitYaz(); clearTimeout(yazT);
  if (hareketsiz()) yaz(); else { bilgi.classList.add("geciyor"); dev.classList.add("geciyor"); yazT = setTimeout(function () { yaz(); bilgi.classList.remove("geciyor"); dev.classList.remove("geciyor"); }, S.sure * .55); }
  try { history.replaceState(null, "", "#" + ISLER[k].id); } catch (e) {}
  iste();
}
var carkKilit = 0, sonCark = -1e9, dok = null;
window.addEventListener("wheel", function (e) {
  if (e.target.closest && e.target.closest(".ayrinti")) return;
  e.preventDefault(); var simdi = performance.now(), ara = simdi - sonCark; sonCark = simdi; if (ayrAcik || Math.abs(e.deltaY) < 6) return;
  if (simdi < carkKilit || (ara < 140 && simdi < carkKilit + 1600)) return;      /* bir hareket bir durak: süren kayma yeni durak sayılmaz */
  carkKilit = simdi + 650; var cy = e.deltaY > 0 ? 1 : -1; git(S.j + cy, cy);
}, { passive: false });
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && ayrAcik) { ayrKapat(); return; }
  if (ayrAcik || e.altKey || e.ctrlKey || e.metaKey) return;
  if (CESIT[S.j] && /^[123]$/.test(e.key)) { cesitSec(S.j, +e.key - 1); return; }
  if (e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && e.target === document.body)) { e.preventDefault(); git(S.j + 1, 1); }
  else if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); git(S.j - 1, -1); }
  else if (e.key === "Home") { e.preventDefault(); git(0); } else if (e.key === "End") { e.preventDefault(); git(SON); }
});
el.addEventListener("pointerdown", function (e) { if (e.pointerType === "touch" && !(e.target.closest && e.target.closest(".ayrinti"))) dok = { x: e.clientX, y: e.clientY, t: performance.now() }; });
el.addEventListener("pointerup", function (e) {
  if (!dok || e.pointerType !== "touch") return; var dx = e.clientX - dok.x, dy = e.clientY - dok.y, hizli = performance.now() - dok.t < 900; dok = null;
  if (!ayrAcik && hizli && Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx) * 1.2) git(S.j + (dy < 0 ? 1 : -1), dy < 0 ? 1 : -1);
});
el.addEventListener("pointercancel", function () { dok = null; });
el.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest("[data-git]") : null; if (!b) return; e.preventDefault(); git(+b.getAttribute("data-git")); });
el.addEventListener("pointermove", function (e) { S.im = [e.clientX / S.W * 2 - 1, 1 - e.clientY / S.H * 2]; S.hp = S.im; S.imT = performance.now(); iste(); });
el.addEventListener("pointerleave", function () { S.hp = [0, 0]; S.imT = -1e9; });

/* Ayrıntı: aynı sahnenin yakın hâli */
function ayrYaz() {
  var d = durum.dil, w = ISLER[S.j], P = w.ayr, ol = q(".a-not"), sv = q(".a-cizgi");
  ol.innerHTML = ""; sv.innerHTML = "";
  NOT[S.j].forEach(function (n) { var li = document.createElement("li"); li.textContent = n.t[d]; ol.appendChild(li); sv.insertAdjacentHTML("beforeend", "<line/><circle r='3'/>"); });
  if (!P) return;
  q(".a-tur").textContent = P.tur[d]; q("#a-ad").textContent = w.ad[d];
  var m = q(".a-metin"); m.innerHTML = ""; m.hidden = !P.metin; if (P.metin) P.metin[d].forEach(function (t) { var p = document.createElement("p"); p.textContent = t; m.appendChild(p); });
  var dl = q(".a-kunye"); dl.innerHTML = ""; dl.hidden = !P.kunye;
  if (P.kunye) P.kunye[d].forEach(function (r) { var k = document.createElement("div"), a = document.createElement("dt"), b = document.createElement("dd"); a.textContent = r[0]; b.textContent = r[1]; k.appendChild(a); k.appendChild(b); dl.appendChild(k); });
  var ul = q(".a-liste"); ul.innerHTML = ""; ul.hidden = !P.liste;
  if (P.liste) P.liste[d].forEach(function (r) { var li = document.createElement("li"), h = document.createElement("h3"), p = document.createElement("p"); h.textContent = r[0]; h.lang = "tr"; p.textContent = r[1]; li.appendChild(h); li.appendChild(p); ul.appendChild(li); });
  var fg = q(".a-kare"), sr = fg.querySelector(".serit"); sr.innerHTML = ""; fg.hidden = !P.kare;
  if (P.kare) { VERI.kare[P.kare].forEach(function (u) { var im = document.createElement("img"); im.src = u; im.alt = ""; im.width = 630; im.height = 560; sr.appendChild(im); }); fg.querySelector("figcaption").textContent = P.kareNot[d]; }
  q(".a-dip").hidden = !P.dip; if (P.dip) q(".a-dip").textContent = P.dip[d];
}
function notOtur(VP, yw) {
  var L = NOT[S.j], li = document.querySelectorAll(".a-not li"), ln = document.querySelectorAll(".a-cizgi line"), ci = document.querySelectorAll(".a-cizgi circle"), c = Math.cos(yw), s = Math.sin(yw), i, n, x, y, z, gw, ax, ay, bx, by;
  for (i = 0; i < L.length && i < li.length; i++) {
    n = L[i]; x = c * n.p[0] + s * n.p[2]; y = n.p[1]; z = -s * n.p[0] + c * n.p[2];
    gw = VP[3] * x + VP[7] * y + VP[11] * z + VP[15];
    ax = ((VP[0] * x + VP[4] * y + VP[8] * z + VP[12]) / gw * .5 + .5) * S.W; ay = (1 - ((VP[1] * x + VP[5] * y + VP[9] * z + VP[13]) / gw * .5 + .5)) * S.H;
    var gen = li[i].offsetWidth, sol = n.o[0] < 0; bx = ax + n.o[0] * emPx; by = ay + n.o[1] * emPx;
    if (!sol && bx + gen + 18 > S.W) { sol = true; bx = ax - Math.abs(n.o[0]) * emPx; } else if (sol && bx - gen - 18 < S.W * .42) { sol = false; bx = ax + Math.abs(n.o[0]) * emPx; }
    li[i].style.transform = "translate(" + (sol ? bx - gen - 6 : bx + 6).toFixed(1) + "px," + (by - emPx * .62).toFixed(1) + "px)";
    ln[i].setAttribute("x1", ax.toFixed(1)); ln[i].setAttribute("y1", ay.toFixed(1)); ln[i].setAttribute("x2", bx.toFixed(1)); ln[i].setAttribute("y2", by.toFixed(1));
    ci[i].setAttribute("cx", ax.toFixed(1)); ci[i].setAttribute("cy", ay.toFixed(1));
  }
}
function ayrAc() {
  if (!ISLER[S.j].ayr || ayrAcik) return; sonOdak = document.activeElement; ayrAcik = true; ayrinti.scrollTop = 0; el.classList.add("ayr"); S.ayrHedef = 1;
  try { history.pushState({ ayr: 1 }, "", "#" + ISLER[S.j].id + "-incele"); itti = true; } catch (e) { itti = false; }
  q("#a-geri").focus({ preventScroll: true }); iste();
}
function ayrKapat(sessiz) {
  if (!ayrAcik) return; ayrAcik = false; el.classList.remove("ayr"); S.ayrHedef = 0;
  if (itti && sessiz !== "geri") { try { history.replaceState(null, "", "#" + ISLER[S.j].id); } catch (e) {} } itti = false;
  if (!sessiz && sonOdak && sonOdak.focus) sonOdak.focus({ preventScroll: true }); iste();
}
q("#incele").addEventListener("click", ayrAc);
/* Sahneye tıklamak ayrıntıyı açar, ayrıntı açıkken tıklamak kapatır; üstteki başlık çubuğu hariç; panelin boş yerine tıklamak da kapatır (İncele ve Geri ile aynı). Sürükleme, kaydırma ve düğmeler sayılmaz; imleç ışını sahnede gezindiği için yalnız tuvale gelen tıklama alınır. */
cv.addEventListener("click", function (e) { if (e.target !== cv) return; if (ayrAcik) { if (e.clientY > 96) ayrKapat(); } else if (ISLER[S.j].ayr) ayrAc(); }); q("#a-geri").addEventListener("click", function () { ayrKapat(); });
ayrinti.addEventListener("click", function (e) { if (e.target === ayrinti) ayrKapat(); });
window.addEventListener("popstate", function () { if (ayrAcik) ayrKapat("geri"); });
/* Adres elle ya da bağlantıyla değişirse: durağa git; sonu -incele ise ayrıntıyı da aç. */
window.addEventListener("hashchange", function () {
  var ham = (location.hash || "").slice(1), h = ham.replace(/-incele$/, ""), ac = /-incele$/.test(ham), i;
  for (i = 0; i < ISLER.length; i++) if (ISLER[i].id === h) { if (i !== S.j) { git(i); if (ac && ISLER[i].ayr) setTimeout(ayrAc, 900); } else if (ac && !ayrAcik) ayrAc(); }
});

/* Dil */
function uygula() { yaz(); iste(); }
Array.prototype.forEach.call(document.querySelectorAll(".h-dil button"), function (b) { b.addEventListener("click", function () { durum.dil = b.getAttribute("data-dil"); try { window.localStorage.setItem("rakyar-dil-2", durum.dil); } catch (e) {} uygula(); }); });

/* ================= Başlangıç ================= */
var hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(function () { return durum; });
function basla(d) {
  if (d && d.v === 3 && DILLER.indexOf(d.dil) >= 0) durum.dil = d.dil;
  if (!kurGL()) { gl = null; el.classList.add("yok"); }
  boyut();
  var ham = (location.hash || "").slice(1), h = ham.replace(/-incele$/, ""), k = 0, i; for (i = 0; i < ISLER.length; i++) if (ISLER[i].id === h) k = i;
  S.i = S.j = k; if (!hareketsiz()) { S.giris = true; S.sure = K.sureUzun; S.t0 = performance.now() - K.sureUzun * .46; }
  S.ufuk = S.H * .3; uygula(); cesitYaz();
  if (window.ResizeObserver) new ResizeObserver(function () { boyut(); iste(); }).observe(el);
  window.addEventListener("resize", function () { boyut(); iste(); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) { S.sonKare = performance.now(); iste(); } });
  if (AZ.addEventListener) AZ.addEventListener("change", iste);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { devOtur(); });
  iste();
  if (/-incele$/.test(ham) && ISLER[k].ayr) setTimeout(ayrAc, 900);
}
if (hot && hot.ready) hot.ready(basla); else basla(hot && hot.data);
})();
