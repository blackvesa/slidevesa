// file-path: apps/presentation/src/content/slide2.content.ts
import type { ContentStepData } from '../types/content.types'

export const slide2Content: readonly ContentStepData[] = [
  {
    id: 's2-step-1',
    title: "Dijital İzin Yönetimi",
    bullets: [
      "Merkezi Veri Yönetimi — Tüm izin talepleri, bakiyeler ve kararlar tek sistemde toplanır.",
      "Dijital Çalışan Paneli — Çalışanlar izin taleplerini oluşturur, bakiyelerini ve süreçlerini takip eder.",
      "Dinamik Onay Mekanizması — İzin türüne göre yönetici, İK veya otomasyon süreçleri çalışır.",
      "Otomatik İş Kuralları — İzin hakkı, bakiye, tarih ve gerekli belge kontrolleri uygulanır.",
    ],
    image: '/assets/images/permittaportal/slide2-a-dijital-izin-yonetimi.png',
    imageAlt: 'PermittaPortal kavramsal izin yönetim merkezi: izin bakiyesi, takvim ve talepler.',
    imageCaption: "PermittaPortal — Dijital İzin Yönetim Merkezi",
    layout: 'image-text', scrollWeight: 1,
  },
  {
    id: 's2-step-2',
    title: "Kurumsal Bütünleşme",
    bullets: [
      "Ekip Kapasite Takvimi — İzin talepleri, vardiyalar ve personel uygunluğuyla birlikte değerlendirilir.",
      "Rol Bazlı Yetkilendirme — Her kullanıcı yalnızca görevi kapsamında yetkilendirildiği verilere erişir.",
      "Denetim ve Raporlama — İzin kararları, gerekçeler ve birikmiş izinler kayıt altına alınır.",
      "ERP Entegrasyonu — İlgili izin verileri puantaj ve bordro sistemlerine aktarılır.",
    ],
    image: '/assets/images/permittaportal/slide2-b-erp-entegrasyonu.png',
    imageAlt: 'Kavramsal ERP entegrasyon modeli: çalışan ana verisi, izin yönetimi, vardiya, puantaj ve bordro.',
    imageCaption: "PermittaPortal — ERP Entegrasyon Modeli",
    layout: 'text-image', scrollWeight: 1,
  },
]
