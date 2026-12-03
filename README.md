# GDG on Campus AİBÜ

Bolu Abant İzzet Baysal Üniversitesi Google Developer Group topluluğunun web sitesi ve yönetim paneli.

**Canlı:** https://gdgoncampusaibu.vercel.app

## Neler var

**Site**

- Topluluk tanıtımı, ekip ve üye profilleri
- 2024'ten bu yana tüm etkinlikler; GDG Community'den 3 saatte bir otomatik eşitlenir
- Etkinlik kaydı (GDG Community'de ya da sitedeki formla)
- Core team başvuru formu ve iletişim formu
- Duyurular, projeler ve kaynaklar
- Açık/koyu tema, telefona uygun tasarım, KVKK aydınlatma metni

**Yönetim paneli** (core team için)

- Şifresiz giriş: bağlantı e-postayla gelir, başka cihazdan da onaylanabilir
- Başvurular, mesajlar ve etkinlik kayıtları
- Etkinlik oluşturma, koordinatör atama ve dönem bazlı etkinlik özeti
- Ekip, içerik ve site ayarları
- Kullanıcı yönetimi ve değişiklik geçmişi

## Teknolojiler

Next.js · TypeScript · Tailwind CSS · Supabase (Postgres, Auth, Storage) · Vercel

Veritabanındaki her tablo satır düzeyinde güvenlikle (RLS) korunur. Formlar Vercel BotID ile
bot trafiğine karşı korunur.

## Geliştirme

Node.js 20.9 veya üzeri gerekir.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Site http://localhost:3000 adresinde açılır. Gerekli ortam değişkenleri `.env.example` içinde
açıklanmıştır.

| Komut                 | Ne yapar                                     |
| --------------------- | -------------------------------------------- |
| `npm run dev`         | Geliştirme sunucusu                          |
| `npm run build`       | Üretim derlemesi                             |
| `npm run check`       | Lint, tip ve format kontrolü                 |
| `npm run format`      | Kodu Prettier ile biçimlendirir              |
| `npm run sync:events` | Etkinlikleri GDG Community'den yeniden çeker |

## Klasör yapısı

```text
content/              Başlangıç içeriği (site, ekip, etkinlikler)
public/               Logo ve görseller
scripts/              Etkinlik senkronu
src/app/(site)/       Herkese açık sayfalar
src/app/panel/        Yönetim paneli
src/components/       Ortak bileşenler
src/lib/              Veri okuma, Supabase, e-posta ve form kontrolleri
supabase/migrations/  Veritabanı şeması ve güvenlik kuralları
```

## Lisans

Kod ve tasarım Hasibe Nida Akdoğan'a aittir; topluluk siteyi kendi faaliyetleri için kullanabilir.
GDG adı ve logoları Google'a, içerik ve fotoğraflar topluluğa aittir. Ayrıntılar için
[LICENSE](LICENSE).
