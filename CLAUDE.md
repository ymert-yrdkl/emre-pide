# Emre Pide: site ve menü

Düzce'deki Emre Pide Salonu'nun sitesi: https://emrepide.com.tr. Müşteri işi; fanussoft'ta referans olarak duruyor.
Menüsü ayrı üründe: QR menü sistemi (`../qr-menu`, menu.fanussoft.com). Masalardaki basılı karekodlar menu.emrepide.com.tr'yi
açar, `proxy.ts` onu yeni menüye yönlendirir: bu yönlendirme bozulursa masadaki karekodlar çalışmaz.

## Kurallar

- Arayüz, metin ve kod adları Türkçe; sade TypeScript. Uzun çizgi yok, uydurma bilgi, yorum ya da fotoğraf yok.
- Fiyatlar ve ürünler `app/data/menu.ts`, işletme bilgisi `app/data/isletme.ts`. Fiyat değişince menü panelinde de değiştirilir.
- Tasarım: üç zemin (taş tezgâh, logo kırmızısı #cf103a, beyaz), başlık Bevan, metin Barlow. Açılışta hamur durur, içi değişir
  (`HamurSahnesi.tsx`): yalnız aynı kalıpta çekilen fotoğraflar kullanılır.
- Commit, push ve yayın Yusuf'un onayıyla. Yayın: BilHost paneli (https://153.56.221.173) › Siteler › emrepide.com.tr › Yayın ve
  Geri Alma › Yeniden Yayınla.

## Komutlar

- `npm run dev` · `npm run build` · `npm run lint`
- `python scripts/gorsel-uret.py <png klasörü>`: saydam ürün fotoğraflarından bütün görseller (kaynak: Yusuf'taki görsel.rar).
- `node scripts/logo-uret.mjs`: logo boyları ve sekme simgesi.
- `OTURUM=<çerez> node scripts/menu-aktar.mjs <adres> [--yayinla]`: menüyü menü sistemine ilk kez girer.

## Durum

- YAYINDA (28 Aralık 2026, Yusuf: "evet yayına al"): site baştan yazıldı, menü https://menu.fanussoft.com/m/emre-pide (panel kodu
  `dh6vnd`, müşterinin kendi hesabında, ücretsiz ve süresiz). Şifre sunucudaki `/root/musteri-parola.sh` ile değişir. Önceki site `eb14ba8`. Blog kalktı (yalnız özetleri vardı), adresi /hikaye'ye yönlenir.
- İşletmeden beklenenler: 33 ürünün fotoğrafı, Akdeniz / Dört Mevsim / Sucuk Döner / Sucuk Döner Kaşarlı pidelerin fiyatı
  (fotoğrafı var, menüde yok), içindekiler ve alerjenler, salon ve fırın fotoğrafı.
