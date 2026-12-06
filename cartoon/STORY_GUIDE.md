# Türkçe çizgi hikâye ekleme rehberi (Claude için)

Her hikâye `cartoon/stories/tr_NNN_kisa_ad/` klasörüdür ve 4 dosya içerir. GitHub Actions (`daily.yml`) her gün
sıradaki yayınlanmamış hikâyeyi (alfabetik sıra, `posted.json`'da olmayan) seslendirir (Piper, Türkçe), çizer ve Instagram'a yükler.

## 1. Konu
- Merak uyandıran, viral olabilecek, **doğrulanmış** bir hikâye: tarih, bilim, garip olaylar, şans eseri buluşlar, ünlü dolandırıcılıklar, hayvanlar.
- Her gerçek bilgiyi web aramasıyla doğrula. Efsaneyi "rivayete göre" diye anlat. Yaşayan gerçek kişi, siyaset, kan, şiddet yok.
- Daha önce yapılanları tekrar etme (`cartoon/stories/` ve `posted.json`'a bak).

## 2. script.txt
- Türkçe, 85–110 kelime (~40–55 sn). Kısa cümleler, her cümle bir sahne. Rakamlar yazıyla ("bin dokuz yüz yirmi beş").
- Kanca ile başla (ilk cümle şaşırtıcı), ters köşeyle bitir. Cümleler yalnızca `.`, `!`, `?` ile biter.
- Yabancı adları Türkçe okunuşa yakın yaz (Piper Türkçe okur).

## 3. story.js (cizgi-short motoru)
- API ve örnek: `cartoon/stories/tr_001_eyfel/story.js` ve cizgi-short kitindeki `example/story.js`.
- Nominal zamanlama: `cp stories/<id>/script.txt script.txt && python tools/timing_text.py .` → çıktıdaki
  `anchors` ve `frames` değerlerini story.js içinde `export const meta = { fps: 30, frames: N, anchors: [...] };` olarak yaz.
  Çekimleri bu nominal karelere göre kur. Gerçek ses gelince motor kareleri cümle başlarına göre otomatik eşler.
- **anchors sayısı = cümle sayısı** olmalı.
- Ekrandaki tüm yazılar Türkçe. Karakterler özgün; gerçek kişiler isim kartlı temsilî karakter.
- Kontrol: `cp stories/<id>/story.js story.js && python tools/render.py . stills 30,200,... --scale 0.5 && python tools/sheet.py stills stills/sheet.jpg` → sayfaya bak, düzelt.

## 4. sound.json
`{"nominal": true, "sfx": [{"t": 0.05, "kind": "whoosh"}, ...]}` — `t` nominal saniye (nominal kare / 30). Müzik yok.
Efektler: whoosh swish pop boing thud stamp impact crash ding bell cash coin paper click tick door footsteps splash glass magic buzz success riser sting drumroll zip typing.

## 5. post.json
`{"title": "...", "text": "Instagram açıklaması (1–2 cümle, merak uyandıran, emoji olabilir)", "hashtags": ["tarih", "ilginçbilgiler", ...5-8 adet], "sources": ["..."]}`

Bitince commit + push (main). Kuyrukta en az 3 yayınlanmamış hikâye olsun.
