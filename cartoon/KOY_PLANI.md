# Blok Köy — 1 aylık dizi planı (20 Aralık 2026 20:00 – ~19 Ocak 2027)

1. bölüm 20 Aralık 20:00'de yayınlandı; sonra her gün 3 bölüm: **10:00 → `pa_koy_NNN_*`**, **15:00 → `tr_000_koy_NNN_*`**, **20:00 → `ge_koy_NNN_*`**
(NNN = dizinin genel bölüm numarası, 3 haneli). Yayın zamanlayıcısı (`tools/cartoon_daily.py`) önekleri kullanır: 10:00 `pa_`, 15:00 `tr_`, 20:00 `ge_`.
Bölüm N'nin klasör öneki: **N % 3 == 1 → `ge_koy_` (20:00), N % 3 == 2 → `pa_koy_` (10:00), N % 3 == 0 → `tr_000_koy_` (15:00).**

Her bölüm bir öncekinin devamıdır, A/B oylaması yoktur. Bölüm sonu: "Devamı saat on beşte!" (10:00 bölümü), "Devamı saat yirmide!" (15:00),
"Devamı yarın saat onda!" (20:00). Ekranda `DEVAMI SAAT 15:00'TE!` / `DEVAMI SAAT 20:00'DE!` / `DEVAMI YARIN 10:00'DA!` ve takip rozeti.

## Karakterler (story.js'teki CAST; görünümleri değiştirme)
- **Kemal Usta**: köyün ustası, turuncu gömlek, sarı baret, gri sakal. Sakin, esprili.
- **Elif**: genç mimar, yeşil gömlek, uzun kahverengi saç. Hayali büyük bir villa yapmak.
- **Can**: meraklı çocuk, mavi gömlek, diken saç (build: kid).
- **Ayşe Nine**: nehrin karşısındaki kulübede yaşayan bilge nine, mor elbise, beyaz topuz, gözlük. Tohumlar ve eski hikâyeler.
- **Demir ailesi** (3. bölümde at arabasıyla geldi): Hasan (baba, kırmızı gömlek, bıyık), Zehra (anne, sarı gömlek; fırıncı), Ece (kız çocuk).
- Sonradan gelebilecekler (özgün): tüccar Selim, öğretmen Nur Hanım, çoban Rıza, balıkçı Deniz.

## Yapılmış yapılar (village.js PLOTS kimlikleri) — her bölümden sonra güncelle
| Bölüm | Yeni yapı | done listesi (o bölümden sonra) |
|---|---|---|
| 1 | ev1 (ilk ev) | ev1 |
| 2 | kopru (+ kulube zaten vardı) | ev1, kulube, kopru |
| 3 | kuyu, tarla | ev1, kulube, kopru, kuyu, tarla |
| 4 | ev2 (Demir ailesinin evi) | ev1, kulube, kopru, kuyu, tarla, ev2 |
| 5 | — (fırtına; ev2 çatısından 3 blok koptu: `progress("ev2", (n-3)/n)`) | ev1, kulube, kopru, kuyu, tarla, ev2 (çatı delik) |
| 6 | — (ev2 çatısı onarıldı; Ayşe Nine eski taş fırın çizimini getirdi) | ev1, kulube, kopru, kuyu, tarla, ev2 |
| 7 | firin (bacasız: `R.V.ims.brick.visible = false`; baca 8. bölümde) | ev1, kulube, kopru, kuyu, tarla, ev2, firin (bacasız) |
| 8 | — (firin bacası: `R.V.ims.brick.count` 0→8; ilk duman ve ekmek) | ev1, kulube, kopru, kuyu, tarla, ev2, firin |
| 9 | fener1–4 (kuyunun çevresi; lampPost zeminde boşluk bırakır → story.js'te altına kütük "kazık" mesh'i ekle) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1, fener2, fener3, fener4 |
| 10 | pazar (3 tezgâh, kırmızı/sarı/mavi tente; market() artık zeminden başlıyor; tezgâh mallarını story.js'te mesh olarak ekle) — nehirden ışıklı sal geliyor | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar |
| 11 | — (gece ışıklı sal kıyıya yanaştı: tüccar Selim geldi; CAST'a `selim` eklendi — kahverengi fedora, deniz mavisi yelek, kısa sakal; sal RX=15.4, RZ=-6, kıyı kazığı [14,-7.9], sandık story.js'te mesh) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar |
| 12 | — (pazarda Selim'in sandığı açıldı: kumaş, çivi, pusula; ilk takas — Zehra kırmızı kumaş, Can pusula, Kemal Usta bir kese çivi aldı; Selim'in salının tahtası çatlamış, köyde kalmak istiyor) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar |
| 13 | selimev (Selim'in beyaz evi; PLOTS sonuna eklendi, at [12, 12] — eski `ev3` arsası pazarla çakıştığı için kullanılmadı) — gece tarlada kemirilmiş filizler ve toynak izleri (izler story.js'te mesh) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev |
| 14 | — (sabah toynak izleri tarladan çayıra, orman kenarına; çalıda beyaz yün tutamı; izler ormanda kayboldu, derinden çıngırak sesi. Orman kenarı story.js'te `FOREST` ağaçları (blok [-29,-8], [-30,-3] …; x ≤ -28 blok), iz yolu `TRL` [-10.4,-0.2]→[-24.4,-5.4] m) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev |
| 15 | — (ormanda çıngıraklı beyaz koyun dikenli çalıya takılmış [-28.3,-4.6] m, Kemal Usta kurtardı; yaşlı çoban Rıza geldi — CAST'a `riza` eklendi: zeytin gömlek, kahverengi yelek, beyaz saç/sakal, koyu kasket; koyun `makeSheep()` story.js'te mesh; ormanın ötesinde eski değirmen taşı `MS` [-38.6,-12.6] m, yere yatık yuvarlak taş, story.js'te mesh) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev |
| 16 | degirmen (yalnızca taş temel + ilk duvar sırası: `progress("degirmen", R.pr(1))`; `windmill()` 5x5 taş gövde olarak yeniden tasarlandı, kanatlar YOK — 18. bölümde story.js'te dönen mesh olarak ekle) — değirmen taşı dikilip yuvarlandı, artık dik duruyor: `RB` [-16.6,-15.4] m, merkez y 1.78, üst yüzü (+z'ye bakan) eski oyma yazılı | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen (temel) |
| 17 | degirmen gövdesi (duvarlar, pencereler, çatı: `progress("degirmen", 1)`, artık tam; kanatlar hâlâ yok) — Ayşe Nine taştaki yazıyı okudu: "Unu paylaşan köy, hiçbir kış aç kalmaz"; taş çok eski bir köyden kalma (61–75'teki eski sır için ipucu). Taş hâlâ `RB`'de dik (story.js `stone()`); Selim sandığından koca beyaz kumaş topu çıkardı (sandık selimev önünde, `R.cx = hx + 1.1, R.cz = hz + 4.2`) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen (kanatsız) |
| 18 | — (değirmen kanatları story.js'te mesh: `HUB` [-19.8, 5.4, -8.2] m, 4 kol + beyaz kumaş, `R.spin.rotation.z` ile döner; kumaş çayırda `LAY` [-14.4,-7.6]'da gerildi. Rüzgârla döndü, ilk un çıktı (kapı yanında 3 un çuvalı [-18.3,-7.6] civarı); Zehra fırının önünde masada kocaman somun pişirdi, ekmek kuyunun kuzeyinde paylaşıldı; Can taşın kenarında okuyamadığı bir satır buldu) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen (+ kanatlar mesh) |
| 19 | okul (yalnızca ahşap taban + ilk duvar sırası: `progress("okul", R.pr(1))`; arsa [0, 17] blok, köşe kazıkları ve plan ipi story.js'te mesh) — Can taştaki son satırı okuyamadı, Ece de harf bilmiyor; Ayşe Nine "bir gün kendiniz okuyacaksınız" dedi; gece kulübesinin önünde (masa [kx+0.9, kz+2.6] m) fenerle gizli bir mektup yazdı (Nur Hanım'a; 21. bölümde gelir). Değirmen kanatları story.js'te `HUB`'da yavaşça döner | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen, okul (taban) |
| 20 | okul tamam (duvarlar y1–3 camlarla, çatı: `progress("okul", 1)`; kapının sağında "OKUL" tabelası story.js'te mesh `SIGN()` [ox+2.0, oz+3.3] m) — sabah bütün köy çalıştı; Can "öğretmenimiz kim?" diye sordu; Ayşe Nine köprüye baktı; köprünün doğu ucunda kucağında kitaplarla Nur Hanım belirdi (CAST'a `nur` eklendi: krem gömlek, lacivert ceket ve etek (`dress`), uzun kestane saç; kitap yığını story.js'te mesh) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen, okul |
| 21 | — (Nur Hanım köprünün batı ucunda tanıştı: Ayşe Nine'nin mektubu ona yazılmış, eski öğrencisi; okulun önünde kara tahta story.js'te mesh [ox-1.6, oz+3.3] m, canvas yazısı A → A B C → KÖY; Can ilk kelimeyi okudu: KÖY. Nur Hanım Elif'in defterindeki gizli villa çizimini fark etti) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen, okul |
| 22 | villa (yalnızca taş taban + teras, y=0: `progress("villa", R.pr(0))`; havuz yeri kazıldı — üstünde koyu toprak plakası `R.pit` story.js'te mesh; Elif'in hayali yarı saydam beyaz taslak `R.ghost` olarak göründü) — Kemal Usta "Neden bir gün? Hemen başlayalım!" dedi; Hasan ile Rıza taş taşıdı. Gün batarken Can havuz çukurunda [vx+1.2, vz+7.9] m eski mavi bir çini buldu: değirmen taşındaki oymaya benzer işaretler (61–75'teki eski sır için ikinci ipucu; çini story.js'te `R.tile`, canvas dokulu) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen, okul, villa (taban) |
| 23 | villa birinci kat (y1–4: `progress("villa", R.pr(4))`; pencereler BOŞ — villa `glass` blokları story.js'te `vHide("glass", 0)` ile gizli, camlar 25. bölümde; havuz suyu `vHide("water", 0)` ile gizli, çukur `R.pit` duruyor) — Nur Hanım çini için "Bu bir harf değil, bir işaret!" dedi; Zehra ekmek getirdi (masa [ex+1.7, vz+3.6] m); Elif kapıdan ilk adımı attı. Gün batımında Nur Hanım çiniyi güneşe tuttu, gölgesi villanın güneyinde [vx+1.0, vz+9.6] m yerde batıyı (ormanı) gösteren bir ok oldu (ok story.js'te `R.arrow` mesh) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen, okul, villa (birinci kat, camsız) |
| 24 | villa ikinci kat + çatı korkuluğu (y5–9: `progress("villa", 1)`, villa artık tam ama pencereler hâlâ BOŞ — `vHide("glass", 0)`, havuz suyu `vHide("water", 0)`, çukur `R.pit` duruyor) — doğu duvarı boyunca ahşap iskele `R.scaf` (x = vx+6.5 m, direkler 8.6 m, platformlar 4.5 ve 8.1 m; story.js'te mesh); Hasan blokları iple çekti (ip `R.PX` = vx+8.0 m), Can saydı "Yüz bir, yüz iki, yüz üç!". Çatı zemini y = 8.1 m. Çatıda Elif "cam nereden bulacağız?" dedi; Selim avucunda kum: "Nehrin kumu bize cam olacak!". Not: kenar çizgisi efekti uzaktaki tekil mesh'leri (kazıklar, taş, tabela) instanced blokların üstüne çizebiliyor; çatı çekimlerinde onları gizle | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen, okul, villa (iki kat, camsız) |
| 25 | villa camları (villa artık `done` listesinde; `vHide("glass", k)` ile camlar sırayla takıldı, 26. bölümden itibaren `vHide("glass")` GEREKMEZ; havuz suyu hâlâ `vHide("water", 0)` ile gizli, çukur `R.pit` duruyor; iskele kaldırıldı) — Selim, Can ve Ece nehir kıyısında [13.6, 4.0] m kum topladı (kum yığını mesh); Zehra fırını kızdırdı (ateş `glowBlock` fırın ağzında [fx, 1.2, fz+1.95]); Selim kumu toprak kapta eritti, kalıba döktü, cam oldu (masa [fx+0.6, fz+4.6] m). Gece villanın içinde 4 sıcak nokta ışık; bütün köy terasta. Elif: "Hayalim gerçek oldu." Son: havuz kupkuru, kuyu uzakta — su nasıl gelecek? (26: havuz/su kanalı). Not: (−11.7, 25.2) m'de ağaç var, villaya güneyden geniş çekimde kamerayı x ≈ vx−2 m'de tut | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen, okul, villa (camlı; havuz susuz) |
| 26 | — (havuz doldu: villanın batısında pınar kayası (taş blokları story.js'te mesh, [-28..-29, 18..20] blok; pınar suyu [-24.3, 17.1] m), taş ark (oluk) z = 16.2 m boyunca x = -23.4 → -18.9 m (blok -26..-21; terasın dışında kütük ayaklı, y = B), su havuza dökülür. Havuz çukuru için villa taşları `poolHole()` ile gizlenir (havuz blokları taşla aynı yerde); dolunca `vHide("water")` GEREKMEZ, 27. bölümden itibaren havuz dolu (ark ve pınar kayasını story.js'te yine ekle). Can ile Ece ayaklarını suya soktu; Elif: "Bu akşam büyük açılış var!" ve gizli sürpriz (elinde katlanmış kâğıt) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen, okul, villa (havuz dolu) |
| 27 | — (villanın büyük açılışı; havuz dolu (`poolHole()` + pınar/ark `spring()` story.js'te), kapının önünde iki direk arasında kırmızı kurdele [vx±1.1, vz+4.45] m, Can kesti. Köyde saat yok: Selim sabahtan bekledi, Rıza gün batarken koşarak geldi. Kalabalık kapının önündeki dar şeritte (z = vz+4.5 m, duvar ile havuz arası) tek sıra. Elif'in sürprizi: "Bu villanın kapısı herkese açık!" (alt kat misafirhane, havuz çocukların). Ayşe Nine: "Eskiden burada kocaman bir saat kulesi varmış!" (hayali yarı saydam kule `R.ghost`) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen, okul, villa |
| 28 | kule (yalnızca taş taban, y=0: `building: ["kule"]`, `progress("kule", R.pr(0))`; arsa [0,-13] blok; temel çukuru `R.pit` ve toprak yığını story.js'te mesh) — akşam kuyunun başında Ayşe Nine eski saat kulesini anlattı (çan çalınca bütün köy aynı anda sofraya otururmuş; hayali kule `R.ghost`). Fenerlerin ışığında temel kazıldı. Can'ın küreği topraktan paslı, kocaman bir dişli çıkardı [kx+1.2, kz+2.9] m (`makeGear()` story.js'te mesh): üstünde mavi çinideki işaretin aynısı (61–75'teki eski sır için üçüncü ipucu). Not: 1. bölümde kesilen `agac-2_-8` ağacı sonraki bölümlerde yeniden görünüyordu; 28'den itibaren `R.V.chop("agac-2_-8", 1)` ile gizle | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen, okul, villa, kule (taban) |
| 29 | kule gövdesi y1–4 (`building: ["kule"]`, `progress("kule", R.pr(4))`) — sabah dişli kova suyuyla yıkandı, bakır rengine döndü (`makeGear()` artık `rust`/`rustD` malzemelerini de döndürür); kulenin önünde sandık `R.GX = kx-0.6`, `R.GZ = kz+4.6` m, dişli ve mavi çini sandığın üstünde. Nur Hanım çiniyi yanına koydu: işaretler aynı. Kulenin doğusunda ahşap vinç direği (direk [kx+3.0, kz], kiriş y 6.3 m, halat `R.PX` = kx+1.7 m); Hasan halatla taş çekti. Ayşe Nine: "Bunun bir eşi daha vardı!" Not: ev2 ve fener3 kulenin güneydoğusunda; kameraları x ≈ −1..1 m, z ≥ −3 m'de tut (x > 2.5'te kamera ev2'nin içine giriyor) | ev1, kulube, kopru, kuyu, tarla, ev2, firin, fener1–4, pazar, selimev, degirmen, okul, villa, kule (4 sıra) |

## Gün gün akış (öneri; hikâye doğal gelişsin, gerekirse kaydır)
- **20 Aralık 20:00 (1):** boş çayır ve ilk ev. ✅
- **Gün 1 (2–3) + Gün 2 başı:** köprü ve Ayşe Nine (2, 10:00) · kuyu ve tarla, köprüden bir aile gelir (3, 15:00). ✅ Aşağıdaki numaralar bir bölüm kayabilir; akışı izle.
- **Gün 2 (4–6):** Demir ailesiyle tanışma, onlara ev (ev2) · ev2 tamam ama gece fırtına çıkar, çatı akar · çatıyı birlikte onarma, Zehra fırın hayalini anlatır.
- **Gün 3 (7–9):** fırın (firin) temeli · fırın bacası ve ilk ekmek kokusu · köy meydanına fenerler (fener1–4), ilk köy akşamı.
- **Gün 4 (10–12):** pazar yeri (pazar) tezgâhları · nehirden tüccar Selim'in salı gelir · ilk takas, Selim kalmak ister.
- **Gün 5 (13–15):** Selim'e beyaz ev (selimev ✅) · tarladan kaybolan koyun izi · koyun ormanda bulunur, çoban Rıza ortaya çıkar.
- **Gün 6 (16–18):** değirmen (degirmen) temeli · değirmen gövdesi · kanatlar döner, ilk un.
- **Gün 7 (19–21):** çocuklar çoğalıyor: okul (okul) planı · okul duvarları ve çatı · öğretmen Nur Hanım gelir, ilk ders.
- **Gün 8–10 (22–30):** Elif'in hayali villa (villa): arsa ve taş taban · birinci kat · ikinci kat · cam cepheler · havuz · büyük açılış; arada köy hayatından küçük olaylar.
- **Gün 11–13 (28–39):** saat kulesi (kule): temel (28 ✅), kule, çatı; kulenin saati durur, Ayşe Nine'nin eski hikâyesi; Can saati onarır.
- **Gün 14–16 (40–48):** ev4 (taş ev, çoban Rıza), ev5 (tuğla ev, Nur Hanım); bahçeler; köy bayramı hazırlığı.
- **Gün 17–20 (49–60):** yeni yapılar (PLOTS'a ekle): ahır, iskele, balıkçı kulübesi (balıkçı Deniz), kütüphane, köy çeşmesi; kış hazırlığı, ilk kar.
- **Gün 21–25 (61–75):** köy büyüyor: ikinci mahalle, yeni aileler, köprünün öbür yakasına ev; Ayşe Nine'nin kulübesi yenilenir; kayıp eski harita ve köyün eski sırrı.
- **Gün 26–30 (76–90):** büyük finale doğru: köy meydanı, festival, havai fener gecesi; köyün adı konur; 90. bölümde kuşbakışı koca köy ve teşekkür.

## Kurallar
- Kurgu, özgün; gerçek kişi, marka, siyaset, din, şiddet yok. Ekranda veya etiketlerde başka bir oyunun/markanın adı yok.
- Dost canlısı, merak uyandıran; her bölüm küçük bir merak ipucuyla biter (tehlikeli ya da korkunç değil).
- 85–110 kelime, birinci çoğul anlatım ("kuruyoruz"), kısa cümleler, rakamlar yazıyla. Konuşan karakter `tag("KEMAL USTA")` gibi.
- 2. cümle diziyi bilmeyen için tek cümlelik özet ("Blok Köy'ü sıfırdan kuruyoruz ve …").

## Sezon 2 — Köyün hikâyeleri (90. bölümden sonra, aynı köyde)
Köy kurulunca dizi bitmez: aynı Blok Köy'de, aynı yerlerde ve karakterlerle **duygusal hikâyeler** başlar. Numaralandırma ve saat eşlemesi aynen devam eder
(91, 92, … ; N % 3 == 1 → `ge_koy_`, 2 → `pa_koy_`, 0 → `tr_000_koy_`). Rozet: `badge(N)` aynı kalır; post başlığı "(Blok Köy N. bölüm)".
- **Ton:** her 3 bölümün en az 1'i ağlatan dram (acı, hüzün, özlem, fedakârlık, yoksulluk, veda); diğerleri sıcak ve umutlu köy hayatı.
  Dram bölümlerinde yavaş kamera, gece/akşam ışığı (`["golden","night",0.4]`), üzgün yüzler (`face: "sad"`), az ses efekti (bell, magic, düşük gain).
- **Ana hikâye:** köye **çok fakir bir aile** gelir: yıpranmış giysili bir anne (Hatice), işini kaybetmiş bir baba (Murat) ve iki çocuk (Ali, Zeynep).
  Kalacak yerleri yok, yıkık bir ahırda kalırlar. Hikâye bölüm bölüm ilerler: kış soğuğu, Ali'nin okula ayakkabısız gitmesi, annenin kendi yemeğini çocuklara vermesi,
  babanın gururundan yardım istememesi, köylülerin sessizce yardım etmesi (kapıya bırakılan ekmek), Kemal Usta ile birlikte onlara blok blok ev yapılması,
  Zeynep'in ilk doğum günü, babanın değirmende iş bulması, ailenin bir gün köye yardım eden taraf olması.
- **Yan dramlar:** Ayşe Nine'nin yıllar önce kaybettiği kızından gelen mektup; Can'ın uzakta çalışan babasını özlemesi; yaşlı çoban Rıza'nın son sürüsü;
  köyden ayrılmak zorunda kalan bir aile ve veda; bayram sabahı yalnız kalan biri için köyün sofra kurması.
- **Sınırlar:** yoksulluk onurlu anlatılır (alay, aşağılama yok); intihar/kendine zarar, şiddet, kan, istismar, çocuk ölümü ya da ağır hastalık ayrıntısı yok.
  Ölüm yalnızca yaşlılıkla, sakin ve saygılı. Her dram bölümü umut veren küçük bir ışıkla biter (iyilik, vefa, dayanışma).
- Yeni yapılar (ahır, fakir ailenin evi vb.) `PLOTS` sonuna eklenir. Yeni karakterler `CAST`a eklenir (fakir aile: soluk, yamalı renkler).
