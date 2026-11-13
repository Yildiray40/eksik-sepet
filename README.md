# Eksik Sepet Prototip

Kategori tabanli, haftanin gunlerine ayrilmis ve TR/EN dil destekli market listesi prototipi.

## VS Code'da acma

1. VS Code'u ac.
2. `File > Open Folder` ile bu klasoru sec:
   `C:\Users\Monster\Documents\Codex\2026-05-25\bir-uygulama-fikrim-var-insanlar-market`
3. Terminali ac.
4. Sunucuyu baslat:

```bash
node dev-server.js
```

5. Tarayicida ac:
   `http://127.0.0.1:5173`

## Bu surumde olanlar

- Turkce ve Ingilizce dil secimi
- Sadece ad alan ilk giris ekrani
- Pazartesi-Pazar arasi kaydirmali gun secimi
- Her gun icin ayri "alacaklarim" listesi
- Elle urun ekleme, silme, isaretleme ve urun adini duzenleme
- Tarif/istek yazilabilen AI asistani (menemen, kahvalti, makarna, tavuklu pilav, kek, salata)
- AI onerilerinde tek tek veya toplu eksik urun ekleme
- Secimleri tarayicida saklayan basit localStorage kaydi

### Yeni: gezinme (alt menu her zaman altta sabit)

- **Ana Ekran:** secili gunun ozeti (gun, tarih, ilerleme), liste onizlemesi, tum kategoriler ve AI kisayollari
- **Liste:** gun + tarih basligi ve o gunun listesi (ekle, duzenle, isaretle, sil, gunu sifirla)
- **Kategori:** tum kategoriler buton olarak listelenir; birine dokununca urunler acilir (geri tusu ile donulur)
- **AI:** tarif ve eksik malzeme onerileri. Yazi alani alt menunun bir satir (yaklasik 24px) ustunde sabittir.
  `Enter` gonderir, `Shift+Enter` yeni satir ekler.

### Yeni: ayarlar (renk paleti butonu, TR/EN'in solunda)

- Gorunum: Acik / Koyu / Sistem
- Renk temasi: Yesil, Mavi, Mor, Turuncu, Pembe, Gri
- Secimler localStorage'da saklanir; sayfa acilirken tema once uygulanir (flash olmaz)

### Yeni: tasma duzeltmeleri

- Ust bar dar ekranlarda (320px) alt satira sarar; butonlar ve etiketler kutudan tasmaz
- Kategori ve urun butonlari uzun metinde alt satira iner
- Liste satirlarindaki urun adi, kategori adi ve silme butonu sabit sutunlarda kalir

### Yeni: sesli asistan ve komutlar (AI sekmesi)

- Mikrofon butonu: Turkce (tr-TR) veya Ingilizce (en-US) konusma, uygulama dili neyse o
- Ornekler: "yumurta, sut ve domates ekle", "yarin tavuk ve pirinc lazim", "sutu cikar", "menemen yapmak istiyorum" (eksikleri soyler, "evet" deyince ekler)
- Katalogda olmayan urunler ("nutella ekle") elle urun olarak eklenir; yazili komutlar da ayni sekilde calisir
- Sesli cevap icin tarayicinin speechSynthesis'i kullanilir
- Ses tanima HTTPS veya localhost ister; telefondan denemek icin sayfayi HTTPS ile yayinla (Android Chrome / iPhone Safari)
- Kategori sekmesinde eklenmis bir urune tekrar dokununca listeden cikar
- 16 kategori, 19 tarif, 5 gorunum modu (Acik, Koyu, Siyah, Sepya, Sistem), 12 renk temasi
- Arayuz yazilari ve urun adlari duzgun Turkce karakterlerle; "Sogan" ve "Soğan" ayni urun sayilir

## Kod yapisi (app.js)

- `categories` ve `recipes` dizileri veri kaynagidir; yeni kategori/urun eklemek icin sadece bunlara ekleme yapilir
- Tema: `data-mode` (light/dark) ve `data-accent` ozellikleri `<html>` uzerinde, renkler `styles.css` icindeki CSS degiskenleridir
- Gorunumler: `state.view` = `home | list | category | ai`

## Sonraki teknik adim

Bu prototip onaylaninca React Native + TypeScript mobil uygulama iskeletine gecilebilir. AI tarafinda tarif anlama, fotograf analizi ve market urunu eslestirme backend uzerinden guvenli sekilde calistirilir.
