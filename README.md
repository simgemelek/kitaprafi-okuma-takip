# 📚 KitapRafı — Kişisel Okuma Takip & Kanban Panosu

**KitapRafı**, modern web geliştirme prensipleri ve yapay zeka destekli geliştirme süreçleri kullanılarak **React 19**, **Vite** ve **Tailwind CSS** ile geliştirilmiş kişisel kitap takip, okuma hedefi yönetimi ve sürükle-bırak Kanban panosu uygulamasıdır.

Tüm kitap kayıtları, okuma ilerlemeleri, alıntılar, yıllık okuma hedefi ve tema tercihi tarayıcının **`LocalStorage`** alanında kalıcı olarak saklanır; ayrıca JSON formatında yedeklenebilir ve geri yüklenebilir.

> **Canlı Demo:** _Yayınlandıktan sonra Netlify / Vercel linki buraya eklenecektir._  
> **GitHub Deposu:** _Public depo oluşturulduktan sonra GitHub linki buraya eklenecektir._

---

## 🖼️ Proje Ekran Görüntüleri

### 1. Ana Kanban Panosu (Açık Tema)
Üç sütunlu (**Okunacak**, **Okunuyor**, **Bitti**) Kanban panosu, üst özet istatistik kartları, yıllık okuma hedefi ve anlık arama/filtreleme araç çubuğu:

![KitapRafı Ana Kanban Panosu - Açık Tema](docs/screenshots/kanban-light.png)

### 2. Kitap Detayı, İlerleme Kaydırıcısı ve Alıntılar
Her kitap kartına tıklandığında açılan detay penceresinde sayfa ilerlemesi anlık güncellenebilir, durum değiştirilebilir, kişisel notlar görüntülenebilir ve kitaptan alıntılar eklenip silinebilir:

![Kitap Detayı ve Alıntılar Modalı](docs/screenshots/book-detail.png)

### 3. Koyu Tema ve Detaylı Kategori Analizi
Tek tıkla geçilebilen koyu tema ve genişletilebilir kategori/durum dağılımı analiz paneli:

![KitapRafı Koyu Tema ve İstatistikler](docs/screenshots/dark-analytics.png)

---

## ✨ Özellikler

- **Üç Sütunlu Kanban Panosu:** `Okunacak`, `Okunuyor` ve `Bitti` sütunları arasında hem **HTML5 Sürükle-Bırak (Drag & Drop)** hem de kart üzerindeki tek tıkla durum değiştirme butonlarıyla akıcı geçiş.
- **Zengin Kitap Kartları:** Özel renk temalı veya URL destekli kitap kapağı önizlemesi, yazar adı, yayın yılı, kategori rozetleri, sayfa ilerleme çubuğu, okunan kitaplarda hızlı **`+15 syf`** artırma butonu, 5 yıldızlı puanlama ve favori işaretleme.
- **Kitap Detayı & Alıntı Defteri:** Sayfa kaydırıcısı (`range slider`), kişisel notlar ve kitaba özel alıntı ekleme/silme alanı.
- **Özet İstatistikler & Yıllık Okuma Hedefi:** Toplam kitap sayısı, toplam okunan sayfa sayısı, ortalama puan, düzenlenebilir yıllık kitap hedefi ve açılabilir kategori/durum analiz grafikleri.
- **Kanban & Liste Görünümü:** İsteğe göre Kanban kart görünümü veya kompakt tablo/liste görünümü arasında geçiş.
- **Arama, Filtreleme ve Sıralama:** Kitap adı, yazar veya notlarda anlık arama; kategori ve favori filtreleri; tarih, puan, ilerleme veya alfabetik sıralama.
- **LocalStorage Kalıcılığı ve JSON Yedekleme:** Özel `useLocalStorage` hook'u ile otomatik kayıt, JSON dışa/içe aktarma ve örnek kitaplık verilerine tek tıkla sıfırlama.
- **Açık / Koyu Tema (Light / Dark Mode):** Kullanıcı tercihini kaydeden duyarlı (responsive) modern arayüz.

---

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Kullanım Amacı |
| --- | --- |
| **React 19** | Bileşen tabanlı kullanıcı arayüzü ve durum yönetimi (`useState`, `useEffect`, `useMemo`, `useCallback`, özel hook) |
| **Vite 6** | Hızlı geliştirme sunucusu ve optimize edilmiş üretim (production) derlemesi |
| **Tailwind CSS 4** | Duyarlı tasarım, açık/koyu tema desteği ve modern arayüz stilleri |
| **Lucide React** | Minimal ve tutarlı SVG ikon seti |
| **Web Storage API (LocalStorage)** | Sunucusuz, tarayıcı tabanlı kalıcı veri saklama |
| **HTML5 Drag & Drop API** | Sütunlar arası sürükle-bırak kart taşıma |

---

## 🗂️ Veri Modeli

Her kitap nesnesi `localStorage` içinde `kitaprafi_books_v1` anahtarı altında aşağıdaki JSON yapısıyla saklanır:

```json
{
  "id": "bk-3",
  "title": "Dune",
  "author": "Frank Herbert",
  "category": "Bilim Kurgu",
  "status": "reading",
  "totalPages": 712,
  "currentPage": 445,
  "rating": 5,
  "favorite": true,
  "coverTheme": "terracotta",
  "coverUrl": "",
  "year": 1965,
  "notes": "Arrakis gezegeninin ekolojisi ve dünya kurgusu...",
  "quotes": ["Korku aklın katilidir."],
  "createdAt": "2026-11-01T14:20:00.000Z",
  "updatedAt": "2026-12-06T21:45:00.000Z"
}
```

---

## 📁 Proje Klasör Yapısı

```text
├── docs/
│   └── screenshots/          # Proje ekran görüntüleri
├── public/
│   └── favicon.svg           # Uygulama ikonu
├── src/
│   ├── components/
│   │   ├── BookCard.jsx      # Kanban kitap kartı bileşeni
│   │   ├── BookCover.jsx     # Dinamik renk temalı / URL destekli kapak bileşeni
│   │   ├── BookDetailModal.jsx # Kitap detayı, sayfa kaydırıcısı ve alıntılar
│   │   ├── BookFormModal.jsx # Yeni kitap ekleme / düzenleme formu
│   │   ├── BookListView.jsx  # Alternatif tablo/liste görünümü
│   │   ├── Header.jsx        # Üst menü, tema ve JSON yedekleme kontrolleri
│   │   ├── KanbanBoard.jsx   # 3 sütunlu sürükle-bırak Kanban panosu
│   │   ├── StarRating.jsx    # Etkileşimli 5 yıldız puanlama bileşeni
│   │   ├── StatsDashboard.jsx# Özet KPI kartları, hedef ve kategori analizi
│   │   ├── ToastContainer.jsx# Bildirim mesajları
│   │   └── Toolbar.jsx       # Arama, kategori/favori filtresi, sıralama
│   ├── data/
│   │   └── books.js          # Durumlar, kategoriler, kapak temaları ve örnek kitaplar
│   ├── hooks/
│   │   └── useLocalStorage.js# LocalStorage kalıcılık hook'u
│   ├── App.jsx               # Ana uygulama bileşeni ve state yönetimi
│   ├── index.css             # Tailwind CSS ve tema/tipografi stilleri
│   └── main.jsx              # React giriş noktası
├── index.html                # Ana HTML şablonu
├── netlify.toml              # Netlify yayınlama yapılandırması
├── vercel.json               # Vercel yayınlama yapılandırması
├── vite.config.js            # Vite + Tailwind v4 yapılandırması
└── package.json              # Proje bağımlılıkları ve komutlar
```

---

## 🚀 Kurulum ve Çalıştırma

Bilgisayarınızda **Node.js (v18+)** kurulu olmalıdır.

1. **Depoyu klonlayın:**
   ```bash
   git clone <github-depo-linkiniz>
   cd <proje-klasoru>
   ```

2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

3. **Geliştirme sunucusunu başlatın:**
   ```bash
   npm run dev
   ```
   Uygulama varsayılan olarak `http://localhost:5173` adresinde açılır.

4. **Üretim (Production) derlemesi alın:**
   ```bash
   npm run build
   npm run preview
   ```

---

## 🌐 Yayınlama (Deploy) Adımları

Proje kök dizininde **`netlify.toml`** ve **`vercel.json`** dosyaları hazır olarak bulunmaktadır.

### Netlify ile Yayınlama
1. Projeyi GitHub üzerinde **Public** bir depoya yükleyin.
2. [Netlify](https://app.netlify.com/) hesabınıza giriş yapıp **Add new site → Import an existing project** seçin.
3. GitHub deponuzu seçin; Build Command (`npm run build`) ve Publish Directory (`dist`) ayarları `netlify.toml` dosyasından otomatik algılanacaktır.
4. **Deploy site** butonuna tıklayarak canlı URL'yi alın.

### Vercel ile Yayınlama
1. [Vercel](https://vercel.com/) panelinde **Add New → Project** adımıyla GitHub deponuzu seçin.
2. Framework Preset olarak **Vite** otomatik algılanır; **Deploy** butonuna tıklayın.

---

## 🤖 Yapay Zekanın Geliştirme Sürecinde Kullanımı

Bu proje **Antigravity (Gemini)** yapay zeka asistanı kullanılarak aşağıdaki aşamalarda sistematik şekilde geliştirilmiştir:

1. **Fikir Üretme ve Planlama:**
   - Eğitim yönergesindeki kitap takip kanban panosu fikri genişletilerek yıllık okuma hedefi, alıntı defteri, kategori istatistikleri, liste görünümü ve JSON yedekleme özelliklerini içeren kapsamlı bir uygulama mimarisi planlandı.
   - Kitap nesnesi veri modeli ve `LocalStorage` anahtar yapısı belirlendi.

2. **Kurulum ve Tasarım Sistemi:**
   - Vite + React 19 + Tailwind CSS 4 kurulumu yapıldı; açık ve koyu tema renk paleti, `Playfair Display` + `Inter` tipografi uyumu ve kitap sırtı efektli kapak bileşeni tasarlandı.

3. **Bileşen Geliştirme (Örnek Kullanılan İstemler):**
   - _"React ve Tailwind CSS ile 'Okunacak', 'Okunuyor' ve 'Bitti' sütunlarından oluşan, sürükle-bırak ve durum değiştirme butonları içeren bir kitap takip Kanban panosu tasarla."_
   - _"LocalStorage için hata yönetimli özel bir `useLocalStorage` hook'u ve JSON dışa/içe aktarma fonksiyonları ekle."_
   - _"Kitap kartlarına tıklandığında açılan, sayfa kaydırıcısı ve alıntı ekleme alanı sunan bir detay modalı geliştir."_

4. **Görsel Doğrulama ve Hata Ayıklama:**
   - Üretim derlemesi (`npm run build`) çalıştırılarak sözdizimi ve paketleme hataları kontrol edildi.
   - Uygulama tarayıcıda görüntülenip ekran görüntüleri incelendi; uzun Türkçe kitap başlıklarının küçük kapak kartlarında sağ kenardan taşması tespit edilerek `BookCover.jsx` bileşeninde tipografi ve satır kırma (`break-words`, `hyphens-auto`) iyileştirmesi yapıldı.

5. **Dokümantasyon:**
   - Kurulum, veri modeli, ekran görüntüleri, yayınlama adımları ve yapay zeka kullanım raporu bu `README.md` dosyasında yapılandırıldı.

---

## ✅ Proje Çıktıları Kontrol Listesi

- [x] Semantik HTML5 ve erişilebilir (ARIA) arayüz yapısı
- [x] Tailwind CSS ile duyarlı tasarım ve açık/koyu tema desteği
- [x] Modern JavaScript (ES6+) ve React bileşen/hook mimarisi
- [x] `LocalStorage` ile kalıcı veri saklama + JSON yedekleme
- [x] En az 1 adet (3 adet) proje ekran görüntüsü
- [x] Kapsamlı `README.md` dokümantasyonu
- [x] Netlify ve Vercel için hazır yayınlama yapılandırması
