# Organik Giyim Rehberi — Kurulum Rehberi

Bu klasör, sitenin **yönetim panelli** sürümüdür:

- Site, içerik dosyalarından (`src/_data/*.json`) otomatik üretilir (Eleventy).
- İş sahibi, `siteadresi/admin/` sayfasından kod görmeden metin ve görsel düzenler (Decap CMS).
- Her kayıt GitHub'a işlenir; GitHub Actions siteyi 1-2 dakikada yeniden yayınlar.

```
src/_data/*.json        ← TÜM site içeriği (panelin düzenlediği dosyalar)
src/index.njk           ← sayfa şablonu (tasarım)
src/css/style.css       ← stiller
src/img/                ← görseller (panelden yüklenenler de buraya gelir)
src/admin/              ← yönetim paneli (index.html + config.yml)
.github/workflows/      ← otomatik yayınlama
```

---

## 1. Repo'yu oluşturun ve yükleyin

1. github.com → **New repository** (ör. `organik-giyim-rehberi`, Public).
2. Bu klasörün **içindekileri** repo köküne yükleyin (`package.json` kökte durmalı).
   Komutla:
   ```
   cd cms-site
   git init -b main
   git add .
   git commit -m "Site + yonetim paneli"
   git remote add origin https://github.com/KULLANICI-ADI/REPO-ADI.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages → Source: GitHub Actions** seçin.
4. İlk yayın birkaç dakika sürer; site `https://KULLANICI-ADI.github.io/REPO-ADI/` adresinde açılır.

## 2. Panel girişini kurun (tek seferlik, ~15 dk)

Panelin GitHub'a yazabilmesi için bir "giriş kapısı" gerekir. Ücretsiz yol:
GitHub OAuth App + Cloudflare Worker.

1. **Cloudflare hesabı** açın (ücretsiz): dash.cloudflare.com
2. **Giriş kapısını kurun:** https://github.com/sveltia/sveltia-cms-auth
   sayfasındaki **"Deploy to Cloudflare Workers"** düğmesine tıklayıp yönergeyi izleyin
   (bu araç Decap CMS ile uyumludur). Kurulunca size
   `https://....workers.dev` gibi bir adres verir — not edin.
3. **GitHub OAuth App oluşturun:** GitHub → Settings → Developer settings →
   OAuth Apps → **New OAuth App**:
   - Homepage URL: sitenizin adresi
   - Authorization callback URL: `https://....workers.dev/callback` (2. adımdaki adres + `/callback`)
   - Oluşunca **Client ID** ve **Client Secret** değerlerini kopyalayın.
4. Cloudflare'da worker'ın **Settings → Variables** bölümüne şunları girin:
   - `GITHUB_CLIENT_ID` = Client ID
   - `GITHUB_CLIENT_SECRET` = Client Secret
   - `ALLOWED_DOMAINS` = `KULLANICI-ADI.github.io`
5. **`src/admin/config.yml`** dosyasında iki satırı doldurun ve push edin:
   ```yaml
   repo: KULLANICI-ADI/REPO-ADI
   base_url: https://....workers.dev
   ```

## 3. İş sahibine erişim verin

1. İş sahibi için bir GitHub hesabı açılır (kendisi açar, şifre kendinde kalır).
2. Repo → Settings → **Collaborators** → iş sahibinin kullanıcı adını ekleyin (Write izni).
3. Kullanım: `siteadresi/admin/` → **Login with GitHub** → bölüme tıkla → düzenle →
   **Publish**. 1-2 dakika sonra site güncellenir.

> Panel arayüz düğmeleri İngilizcedir (Login/Save/Publish) ama bütün bölüm ve
> alan adları Türkçe etiketlidir.

## 4. Bilgisayarda deneme (internetsiz, kurulum bitmeden)

İki ayrı terminalde:

```
npm install        (ilk sefer)
npx decap-server
```

```
npm run serve
```

Tarayıcıda `http://localhost:8080/admin/` → giriş istemeden panel açılır,
kayıtlar doğrudan bu klasördeki dosyalara yazılır.

---

## Notlar

- **İçerik kuralı:** Siteye yalnızca kitap belgesindeki içerik girilir; görsellerde insan kullanılmaz.
- Tasarım değişiklikleri (renk, yazı tipi, yerleşim) panelden yapılmaz; `src/css/style.css`
  ve `src/index.njk` üzerinden yapılır.
- WhatsApp'la gönderilen tek dosyalık sürüm bu repo'dan bağımsızdır; içerik panelden
  değiştikçe istenirse yeniden üretilir.
