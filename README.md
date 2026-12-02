# Eray Turhan — Kişisel Portfolyo Web Sitesi

React, Vite ve Tailwind CSS ile geliştirilmiş; koyu/aydınlık tema geçişli, Türkçe + İngilizce çift dilli ve GitHub Pages ile tek adımda yayınlanmaya hazır kişisel portfolyo sitesi.

## Özellikler

- **Çift Dilli (TR / EN):** Tek tıkla Türkçe ve İngilizce arasında geçiş (`localStorage` destekli).
- **Koyu & Aydınlık Tema:** Varsayılan modern koyu tema + aydınlık tema geçiş butonu.
- **Tek Dosyadan Yönetim:** Tüm kişisel bilgiler, projeler, yetkinlikler ve bağlantılar `src/data/portfolioData.js` dosyasından düzenlenir.
- **Etkileşimli Proje Detayları:** Quantum Parkour ve QJam 2026 kartları için detay modalı.
- **Kolay İletişim:** E-posta ve telefon için tek tıkla kopyalama + hızlı mesaj formu.
- **Otomatik GitHub Pages Yayını:** `.github/workflows/deploy.yml` ile `main` dalına her push yaptığında site otomatik derlenip yayınlanır.

---

## İçerik Güncelleme

`src/data/portfolioData.js` dosyasını açarak şunları kolayca güncelleyebilirsin:
- `PROFILE.links.github` → Kendi GitHub kullanıcı adını yaz.
- `CONTENT.tr.projects.items` ve `CONTENT.en.projects.items` → Yeni proje ekle veya `repoUrl` alanına projenin GitHub linkini yapıştır.

---

## Yerel Bilgisayarda Çalıştırma (Önizleme)

Bilgisayarında [Node.js LTS](https://nodejs.org/) kuruluysa proje klasöründe şu komutları çalıştırabilirsin:

```bash
npm install
npm run dev
```

Üretim derlemesi almak için:

```bash
npm run build
```

---

## GitHub Pages'de Yayınlama Adımları

1. GitHub'da (`MGBraker` hesabında) yeni bir **Public** repo oluştur:
   - Ana site adresi (`https://mgbraker.github.io/`) için repo adını **`MGBraker.github.io`** yap.
   - Veya ayrı bir repo (ör. `portfolyo`) açabilirsin (`https://mgbraker.github.io/portfolyo/`).
2. Bu klasörde terminali açıp projeyi GitHub'a gönder:

```bash
git init
git add .
git commit -m "İlk portfolyo sürümü"
git branch -M main
git remote add origin https://github.com/MGBraker/MGBraker.github.io.git
git push -u origin main
```

3. GitHub repo sayfasında **Settings → Pages** bölümüne gir.
4. **Build and deployment → Source** seçeneğini **GitHub Actions** olarak seç.
5. Birkaç dakika içinde **Actions** sekmesinde yeşil onay işareti görünecek ve siten canlıya çıkacak:
   - Repo adın `MGBraker.github.io` ise: `https://mgbraker.github.io/`
   - Repo adın `portfolyo` ise: `https://mgbraker.github.io/portfolyo/`
