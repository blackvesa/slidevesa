// file-path: apps/presentation/src/content/slide4.content.ts
import type { ContentStepData } from '../types/content.types'

export const slide4Content: readonly ContentStepData[] = [
  {
    id: 's4-step-1',
    title: "Çalışan ve Yönetici",
    bullets: [
      "Kişisel İzin Yönetimi — İzin haklarını, kalan bakiyesini ve geçmiş taleplerini görüntüler.",
      "Talep ve Süreç Takibi — İzin talebi oluşturur, gerekli belgeleri iletir ve sonucu takip eder.",
      "Ekip ve Kapasite Yönetimi — Ekibinin vardiyalarını, izin takvimini ve personel uygunluğunu değerlendirir.",
      "Yetkili Karar Verme — Talepleri gerekçeli değerlendirir ve yetkisi kapsamında doğrudan izin kaydı oluşturur.",
    ],
    bulletRoleLabels: ["ÇALIŞAN", "", "YÖNETİCİ", ""],
    image: '/assets/images/permittaportal/slide4-a-calisan-paneli.png',
    imageAlt: 'Temsili çalışan paneli: 11 gün bakiye, üç günlük izin talebi, onay sonrası 8 gün.',
    imageCaption: "PermittaPortal — Çalışan Paneli",
    layout: 'image-text', scrollWeight: 1,
  },
  {
    id: 's4-step-2',
    title: "İnsan Kaynakları ve Denetim",
    bullets: [
      "İzin Politikalarının Yönetimi — İzin kategorilerini, başvuru koşullarını ve onay kurallarını yönetir.",
      "Kararların Denetlenmesi — Yönetici ve otomasyon kararlarını inceler, gerekli durumlarda gerekçeli müdahalede bulunur.",
      "Kurumsal Raporlama — İzin birikimlerini, karar dağılımlarını ve süreç performansını analiz eder.",
      "Yetki ve Sorumluluk Ayrımı — Her kullanıcı kendi iznini talep edebilir, ancak kendi talebini onaylayamaz.",
    ],
    bulletRoleLabels: ["İNSAN KAYNAKLARI", "", "", "TÜM KULLANICILAR"],
    image: '/assets/images/permittaportal/slide4-b-yonetici-ik-paneli.png',
    imageAlt: 'Kavramsal yönetici ve İK panelleri: ekip takvimi, izin kararları, politikalar ve raporlar.',
    imageCaption: "PermittaPortal — Yönetici ve İnsan Kaynakları Kontrol Merkezi",
    layout: 'text-image', scrollWeight: 1,
  },
]
