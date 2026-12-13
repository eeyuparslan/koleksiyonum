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
- Git / GitHub (sürüm kontrolü)
- Netlify (yayın)
- Yapay zeka asistanı: Claude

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

Geliştirme sürecinde yapay zeka asistanı olarak **Claude** kullanıldı. Süreç boyunca adım adım, küçük parçalar halinde ilerlendi; üretilen her kod tarayıcıda test edildi.

1. **Fikir ve teknoloji seçimi:** Web için uygun proje fikirleri tartışıldı. Kelime defteri mobilde daha mantıklı bulunduğu için film/dizi/kitap koleksiyonu seçildi. Yeni başlayan biri olarak React + Vite ve Bootstrap 5 önerildi.
2. **Planlama:** Ekranlar, veri modeli (id, başlık, tür, durum, puan, yazar, yıl, kapak, not) ve zorunlu/isteğe bağlı özellik listesi birlikte hazırlandı. Film, dizi ve kitap tek koleksiyonda "tür" alanıyla tutulacak şekilde tasarlandı.
3. **Kurulum:** Vite projesi, Bootstrap kurulumu ve klasör yapısı (components, hooks, utils) yapay zekanın adım adım yönlendirmesiyle oluşturuldu.
4. **Kod üretimi:** `useLocalStorage` özel hook'u, bileşenler (Header, StarRating, ItemCard, ItemGrid, ItemFormModal, StatsCards, FilterBar) ve App durum yönetimi yapay zeka ile yazıldı.
5. **Filtreleme ve sıralama:** `useMemo` ile türetilmiş veri mantığı ve Türkçe karakterlere uygun `localeCompare('tr')` sıralaması yapay zeka önerisiyle eklendi.
6. **Yedekleme:** `Blob` ile JSON indirme, `FileReader` ile dosya okuma ve yüklenen verinin doğrulanması yapay zeka desteğiyle yazıldı.
7. **Hata ayıklama:**
   - **Beyaz ekran:** Bileşenler tek tek eklenerek sorun izole edildi. Her bileşen dosyasının ilk satırını listeleyen bir PowerShell komutunun çıktısı yapay zekaya gösterilince `ItemCard.jsx` içine yanlışlıkla başka dosyanın kodu yapıştırıldığı bulundu.
   - **Vite "Failed to resolve import" hatası:** Hata mesajındaki dosya yolu ve kod satırları paylaşılarak `FilterBar.jsx` içine yanlış kod yapıştırıldığı anlaşıldı.
   - **Terminal yanlış klasörde:** Hata mesajındaki yoldan fark edildi, `cd` ile çözüldü.
   - **Ekran görüntüsü 404:** Windows'un verdiği Türkçe dosya adları `screenshot.png` olarak değiştirilip GitHub'a gönderildi.
   - **Git push reddedildi (fetch first):** Uzak depodaki değişiklikler `git pull` ile birleştirilip tekrar gönderildi.
8. **GitHub ve yayın:** Git komutları, public depo oluşturma, Git Credential Manager ile yetkilendirme ve Netlify'a yayına alma adımları yapay zekanın yönlendirmesiyle yapıldı. Netlify'da "e-posta zaten kullanımda" uyarısı mevcut hesaba girilerek aşıldı, sitenin "Private" görünmesi fark edilip herkese açık hale getirildi.
9. **Dokümantasyon:** Bu README taslağı yapay zeka ile hazırlandı, proje bilgilerine göre düzenlendi.

**Öğrenilen:** Yapay zekanın ürettiği kod her zaman test edilmeli. Hata çıktığında mesajın tamamını paylaşmak çözümü hızlandırıyor. Kod kopyalarken doğru dosyaya yapıştırıldığını kontrol etmek önemli.
