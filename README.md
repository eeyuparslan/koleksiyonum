# Koleksiyonum

Film, dizi ve kitaplarını tek yerde toplayıp durumunu, puanını ve notlarını takip edebildiğin kişisel koleksiyon uygulaması.

**Canlı demo:** [https://koleksiyonum-eyup.netlify.app](https://koleksiyonum-eyup.netlify.app)

![Ekran görüntüsü](docs/screenshot2.png)


## Özellikler

- Kayıt ekleme, düzenleme, silme (tek form ile)
- Film / dizi / kitap türleri ve Planlandı / Devam ediyor / Bitti durumları
- Yıldızla puanlama
- Başlık veya yönetmen/yazara göre arama, tür ve duruma göre filtreleme, sıralama
- Özet kartları: toplam kayıt, biten sayısı, ortalama puan, tür dağılımı
- LocalStorage ile kalıcı saklama
- JSON olarak yedek indirme ve yedekten yükleme
- Responsive tasarım (mobil ve masaüstü)

## Kullanılan Teknolojiler

- React 19 + Vite
- Bootstrap 5 ve Bootstrap Icons
- LocalStorage
- Netlify (yayın)

## Kurulum

```bash
git clone https://github.com/eeyuparslan/koleksiyonum.git
cd koleksiyonum
npm install
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılır. Üretim derlemesi için `npm run build` komutu kullanılır.

## Klasör Yapısı

```
src/
├── components/   Header, StatsCards, FilterBar, ItemGrid, ItemCard, ItemFormModal, StarRating
├── hooks/        useLocalStorage
├── utils/        constants (türler, durumlar, örnek veriler)
├── App.jsx
└── main.jsx
```

## Yapay Zeka Nasıl Kullanıldı?

Geliştirme sürecinde yapay zeka asistanı olarak **Claude** kullanıldı.

1. **Fikir ve teknoloji seçimi:** Web için uygun proje fikirleri tartışıldı, film/dizi/kitap koleksiyonu seçildi. Yeni başlayan biri için React + Vite ve Bootstrap 5 önerildi.
2. **Planlama:** Ekranlar, veri modeli (id, başlık, tür, durum, puan, yazar, yıl, kapak, not) ve zorunlu/isteğe bağlı özellik listesi birlikte hazırlandı. Film, dizi ve kitap tek koleksiyonda "tür" alanıyla tutulacak şekilde tasarlandı.
3. **Kod üretimi:** Klasör yapısı, `useLocalStorage` özel hook'u, bileşenler (Header, StarRating, ItemCard, ItemGrid, ItemFormModal, StatsCards, FilterBar) ve App durum yönetimi yapay zeka ile yazıldı. Her adım tarayıcıda test edilerek ilerlendi.
4. **Filtreleme ve sıralama:** `useMemo` ile türetilmiş veri mantığı ve Türkçe karakterlere uygun `localeCompare('tr')` sıralaması yapay zeka önerisiyle eklendi.
5. **Yedekleme:** `Blob` ile JSON indirme, `FileReader` ile dosya okuma ve yüklenen verinin doğrulanması yapay zeka desteğiyle yazıldı.
6. **Hata ayıklama:** Beyaz ekran sorunu yaşandı. Bileşenler tek tek eklenerek, ardından her bileşen dosyasının ilk satırını listeleyen bir PowerShell komutunun çıktısı yapay zekaya gösterilerek sorun bulundu: `ItemCard.jsx` dosyasına yanlışlıkla başka dosyanın kodu yapıştırılmıştı. Ayrıca terminalin yanlış klasörde açılması ve Vite'ın "Failed to resolve import" hatası hata mesajları paylaşılarak çözüldü.
7. **Dokümantasyon:** Bu README taslağı yapay zeka ile hazırlandı, proje bilgilerine göre düzenlendi.

**Öğrenilen:** Yapay zekanın ürettiği kod her zaman test edilmeli, hata çıktığında mesajın tamamını paylaşmak çözümü hızlandırıyor.
