# DersAktif - Okul Yönetim Sistemi

Modern okul yönetim sistemi için geliştirilmiş Next.js uygulaması.

## Özellikler

- **Devamsızlık Takibi**: Öğrenci devamsızlıklarını otomatik takip
- **Not Yönetimi**: Sınav sonuçları ve not takibi
- **Sınav & Ödev Yönetimi**: Kapsamlı sınav ve ödev takip sistemi
- **Otomatik Veli Bilgilendirmesi**: SMS ve e-posta bildirimleri

## Teknolojiler

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- React Hook Form

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

3. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## Proje Yapısı

```
/app
  /page.tsx          # Ana sayfa
  /layout.tsx         # Root layout
  /globals.css        # Global stiller
/components
  /Navigation.tsx     # Navigasyon bileşeni
  /Hero.tsx          # Hero bölümü
  /Features.tsx      # Özellikler bölümü
  /Pricing.tsx       # Fiyatlandırma
  /Gallery.tsx       # Ürün galerisi
  /DemoForm.tsx      # Demo talep formu
  /Contact.tsx       # İletişim bilgileri
```

## Lisans

© 2025 DersAktif. Tüm hakları saklıdır.
