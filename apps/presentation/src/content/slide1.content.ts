// file-path: apps/presentation/src/content/slide1.content.ts
import type { ContentStepData } from '../types/content.types'

export const slide1Content: readonly ContentStepData[] = [
  {
    id: 's1-step-1',
    title: "Operasyonel Verimsizlik",
    bullets: [
      "Parçalanmış Bilgi — E-posta ve Excel arasındaki manuel veri aktarımı, hata ve gecikme riski oluşturur.",
      "Görünürlük Eksikliği — Çalışanların izin bakiyesine ve talep durumuna erişimi zorlaşır.",
      "Yetersiz Karar Desteği — Ekip kapasitesi değerlendirilmeden verilen onaylar, iş sürekliliğini riske atabilir.",
      "Veri Tutarsızlığı — Standart olmayan kayıtlar, bilgi bütünlüğünü ve veri aktarımını zorlaştırır.",
    ],
    image: '/assets/images/permittaportal/veri1_anonim.webp',
    imageAlt: '23–29 Kasım 2026 haftalık vardiya ve izin çizelgesi; personel etiketleriyle.',
    imageCaption: "23–29 Kasım 2026 — Haftalık Vardiya ve İzin Çizelgesi",
    layout: 'image-text', scrollWeight: 1,
  },
  {
    id: 's1-step-2',
    title: "Kurumsal Riskler",
    bullets: [
      "Veri Gizliliği — Hassas çalışan bilgilerinin yetkisiz kişilerle paylaşılması riski oluşur.",
      "Manuel İş Kuralları — İzin hesaplamalarının manuel yapılması, hatalı işlem riskini artırır.",
      "Zayıf Denetim İzi — Dağınık talep ve karar kayıtları, denetim ve ispat süreçlerini zorlaştırır.",
      "Finansal Riskler — Birikmiş izinlerin ve olası mali yükümlülüklerin takibi güçleşir.",
    ],
    image: '/assets/images/permittaportal/veri2_anonim.webp',
    imageAlt: '30 Kasım–6 Aralık 2026 haftalık vardiya ve izin çizelgesi; personel etiketleriyle.',
    imageCaption: "30 Kasım–6 Aralık 2026 — Haftalık Vardiya ve İzin Çizelgesi",
    layout: 'text-image', scrollWeight: 1,
  },
]
