// file-path: apps/presentation/src/content/slide3.content.ts
import type { ContentStepData } from '../types/content.types'

export const slide3Content: readonly ContentStepData[] = [
  {
    id: 's3-step-1',
    title: "Talep ve Doğrulama",
    bullets: [
      "İzin Türünün Belirlenmesi — Çalışan, ihtiyacına uygun izin kategorisini seçer.",
      "Talebin Oluşturulması — İzin tarihleri, gerekli açıklamalar ve belgeler sisteme girilir.",
      "Otomatik Doğrulama — İzin hakkı, bakiye, çalışma takvimi ve başvuru koşulları kontrol edilir.",
      "Dinamik Yönlendirme — Talep, izin kategorisine uygun değerlendirme sürecine aktarılır.",
    ],
    image: '/assets/images/permittaportal/slide3-a-operasyonel-onay.png',
    imageAlt: 'Operasyonel izin onay akışı: çalışan, iş kuralı kontrolü, yetkili onayı, karar ve bildirim.',
    imageCaption: "Operasyonel İzin Onay Akışı",
    layout: 'image-text', scrollWeight: 1,
  },
  {
    id: 's3-step-2',
    title: "Karar ve Sonuç",
    bullets: [
      "Operasyonel Değerlendirme — Yönetici ve/veya İK, ekip kapasitesi ve şirket politikalarına göre karar verir.",
      "İzin Hakkının Doğrulanması — Hakka dayalı izinler, koşulları doğrulandığında otomasyonla sonuçlandırılabilir.",
      "Karar ve Bildirim — Talebin sonucu çalışana bildirilir, karar ve gerekçeler saklanır.",
      "Kayıtların Güncellenmesi — Onay sonrası ilgili izin bakiyesi, takvim ve ERP verileri güncellenir.",
    ],
    image: '/assets/images/permittaportal/slide3-b-izin-hakki-dogrulama.png',
    imageAlt: 'İzin hakkı doğrulama akışı: doğrulama, otomatik onay veya İK incelemesi ve işlem geçmişi.',
    imageCaption: "İzin Hakkı Doğrulama Akışı",
    layout: 'text-image', scrollWeight: 1,
  },
]
