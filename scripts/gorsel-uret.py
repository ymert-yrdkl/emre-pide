# Emre Pide'nin 31 ürün fotoğrafından (arka planı saydam PNG) sitenin ve menünün görsellerini üretir.
#   python scripts/gorsel-uret.py <png klasörü>
# public/pide/   : yatay çevrilmiş, hepsi aynı kalıba oturan pideler (açılıştaki değişen pide)
# public/tabak/  : koyu taş tezgâh üstünde kare fotoğraflar (Lezzetler sayfası)
# kaynak/menu/   : aynı karelerin menü sistemine yüklenen büyük hâli
# public/zemin/  : tezgâh dokusu
import math, re, sys, unicodedata
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image
sys.path.insert(0, str(Path(__file__).parent))
from zemin import koy, zemin

KOK = Path(__file__).parent.parent
T = str.maketrans("ıİğĞşŞçÇöÖüÜ", "iigGsScCoOuU")
ACI = math.degrees(math.atan2(1443, 1372))  # pidelerin fotoğraftaki eğimi

def kod(ad):
    ad = unicodedata.normalize("NFC", ad).translate(T).lower()
    ad = re.sub(r"[^a-z0-9]+", "-", ad).strip("-")
    return {"kasarli-tavik-donerli-pide": "kasarli-tavuk-donerli-pide"}.get(ad, ad)

def ac(yol):
    im = Image.open(yol).convert("RGBA")
    return im if im.width == 2048 else im.resize((2048, 2048), Image.LANCZOS)

def kaydet(im, yol, q=80):
    im.save(f"{yol}.avif", quality=q - 18, speed=6)
    im.save(f"{yol}.webp", quality=q, method=4)

def rgb(a): return Image.fromarray(np.clip(a, 0, 255).astype("u1"))

def isle(yol):
    ad = kod(yol.stem); im = ac(yol)
    if not ad.startswith("kiremit") and ad != "trabzon-pide":
        y = yatay(im)
        for en in (1800, 900): kaydet(y.resize((en, round(en * y.height / y.width)), Image.LANCZOS), KOK / f"public/pide/{ad}-{en}", 82 if en > 1000 else 70)
    else:
        kb = im.getchannel("A").getbbox(); k = im.crop(kb)
        for en in (1400, 700): kaydet(k.resize((en, round(en * k.height / k.width)), Image.LANCZOS), KOK / f"public/pide/{ad}-{en}", 82 if en > 1000 else 70)
    if "--yalniz-kesik" in sys.argv: return ad
    k = im.crop(im.getchannel("A").getbbox()); k.thumbnail((1000, 1000), Image.LANCZOS)
    z = koy(zemin(1200, 1200, sum(map(ord, ad)) % 97), k, ((1200 - k.width) // 2, (1200 - k.height) // 2))
    r = rgb(z); r.save(KOK / f"kaynak/menu/{ad}.jpg", quality=90)
    kaydet(r.resize((640, 640), Image.LANCZOS), KOK / f"public/tabak/{ad}", 76)
    kaydet(r.resize((400, 400), Image.LANCZOS), KOK / f"public/tabak/{ad}-400", 70)
    return ad

def yatay(im):
    # İki ayrı çekim grubu birkaç piksel kaymış: hepsi aynı köşeye getirilir, içi değişirken hamur oynamaz.
    kutu = im.getchannel("A").point(lambda v: 255 if v > 40 else 0).getbbox()
    k = Image.new("RGBA", (2300, 2048)); k.paste(im, (331 - kutu[0] + 126, 1735 - kutu[3]))
    return k.rotate(-ACI, Image.BICUBIC, center=(1143, 1013.5)).crop((110, 520, 2190, 1560))

def dizi(w, h, adlar, kaynak, aci, en, adim, koyu, tohum, isik, bas):
    """Tezgâhta yan yana duran pideler (kapak ve paylaşım görseli)"""
    im = zemin(w, h, tohum, 1.0, isik, koyu)
    for i, a in enumerate(adlar):
        p = kaynak[a]; k = yatay(ac(p)).resize((en, en // 2), Image.LANCZOS)
        k = k.rotate(aci, Image.BICUBIC, expand=True)
        im = koy(im, k, (bas[0] + round(adim[0] * i), bas[1] + round(adim[1] * i)), .75, w / 1600)
    return rgb(im)

if __name__ == "__main__":
    k = Path(sys.argv[1])
    for d in ("public/pide", "public/tabak", "public/zemin", "kaynak/menu"): (KOK / d).mkdir(parents=True, exist_ok=True)
    dosya = sorted(k.glob("*.png")); kaynak = {kod(p.stem): p for p in dosya}
    if "--yalniz-sahne" not in sys.argv:
        with ProcessPoolExecutor(6) as e: print(len(list(e.map(isle, dosya))), "ürün")
    kaydet(rgb(zemin(2400, 1500, 11, .9)), KOK / "public/zemin/tas", 74)
    # Telefon için dik kesim
    kaydet(rgb(zemin(2400, 1500, 11, .9)).crop((288, 0, 1218, 1500)).resize((840, 1355), Image.LANCZOS), KOK / "public/zemin/tas-dik", 70)
    kapak = dizi(1600, 1200, ["kiymali-kasarli", "kasarli-yumurtali", "kasarli-sucuklu", "kiymali-yumurtali", "tam-karisik-pide"], kaynak, 22, 1500, (70, 330), (38, 31, 28), 8, (.2, .1), (-130, -480))
    kapak.save(KOK / "kaynak/menu/kapak.jpg", quality=90)
