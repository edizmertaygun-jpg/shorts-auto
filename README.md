# shorts-auto
Otomatik İngilizce kısa videolar (3D küre, yalnızca efekt sesi) ve Instagram Reels yükleme.

- `queue/*.json`: sıradaki konular (doğrulanmış içerik, `post` alanında açıklama + etiketler)
- `posted.json`: yayınlananlar
- `tools/run_daily.py`: kuyruktan sıradakini üretir
- `tools/publish_instagram.py`: Instagram'a yükler
- `.github/workflows/daily.yml`: her gün 12:00 (TR) çalışır; elle çalıştırınca varsayılan "dry" (yüklemez)

Gizli değişkenler (Settings > Secrets and variables > Actions): `IG_TOKEN`, `IG_USER_ID`.
Instagram videoyu herkese açık adresten çeker: video `media` dalına konur, bu yüzden depo **Public** olmalı.
