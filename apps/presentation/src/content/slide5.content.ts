// file-path: apps/presentation/src/content/slide5.content.ts
import type { ContentStepData } from '../types/content.types'

export const slide5Content: readonly ContentStepData[] = [
  {
    id: 's5-step-1',
    title: "Operasyonel İstisnalar",
    bullets: [
      "Hatalı veya Çakışan Talepler — Bakiye ve tarih kontrolleriyle hatalı ya da mükerrer başvurular önlenir.",
      "Acil İzin İhtiyacı — Yetkili yönetici hızlı karar alabilir ve işlemi sisteme kaydeder.",
      "Yetkiliye Ulaşılamaması — Talep, yetkilendirilmiş vekile veya üst onaycıya yönlendirilir.",
      "Karar Uyuşmazlığı — Ortak değerlendirme gerektiren talepler, gerekçeli nihai İK kararıyla sonuçlandırılır.",
    ],
    image: '/assets/images/permittaportal/slide5-a-karar-matrisi.png',
    imageAlt: 'Karar matrisi: yönetici ve İK karar kombinasyonları, nihai İK kararı ve çalışan bildirimi.',
    imageCaption: "PermittaPortal — Karar ve Sorumluluk Matrisi",
    layout: 'image-text', scrollWeight: 1,
  },
  {
    id: 's5-step-2',
    title: "Süreç ve Veri Güvenilirliği",
    bullets: [
      "Belge Doğrulama Sorunları — Eksik veya doğrulanamayan belgeler, yetkili İK incelemesine yönlendirilir.",
      "Geciken Kararlar — Hatırlatma, yetkiliye yönlendirme ve kategori bazlı süre kuralları uygulanır.",
      "İptal ve Değişiklik Talepleri — İlgili bakiye, takvim ve izin kayıtları geçmiş korunarak güncellenir.",
      "Entegrasyon Hataları — İzin kayıtları korunur, başarısız ERP aktarımları kontrollü şekilde yeniden işlenir.",
    ],
    image: '/assets/images/permittaportal/slide5-b-istisna-denetim.png',
    imageAlt: 'Temsili istisna ve denetim merkezi: acil izin, otomatik onay, karar uyuşmazlığı, ERP aktarım hatası.',
    imageCaption: "PermittaPortal — İstisna ve Denetim Merkezi",
    layout: 'text-image', scrollWeight: 1,
  },
]
