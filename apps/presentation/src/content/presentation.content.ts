// file-path: apps/presentation/src/content/presentation.content.ts
export const sceneCopy = {
  slide1: { title: "MEVCUT SİSTEMİN SORUNLARI", tagline: "Parçalanmış bilgi, artan iş yükü ve azalan kontrol." },
  slide2: { title: "YENİ SİSTEMİN ÖZELLİKLERİ", tagline: "Tek veri kaynağı, bütünleşik iş süreçleri." },
  slide3: { title: "İŞ ONAY AKIŞI", tagline: "Doğru talep, doğru yetkili, izlenebilir karar." },
  slide4: { title: "KULLANICI ROLLERİ VE YETKİLERİ", tagline: "Çalışan talep eder, yönetici değerlendirir, İK denetler." },
  slide5: { title: "İSTİSNA YÖNETİMİ", tagline: "Her istisna için tanımlı bir süreç, her karar için güvenilir bir kayıt." },
  slide6: { title: 'TEŞEKKÜR EDERİM', tagline: '' },
} as const

export const productCopy = {
  name: 'PermittaPortal',
  subtitle: 'Bütünleşik İzin Yönetimi Modülü',
  concept: 'ERP sistemleriyle bütünleşmek üzere tasarlanan kavramsal çözüm',
} as const

export const closingCopy = {
  name: 'PermittaPortal',
  subtitle: 'Bütünleşik İzin Yönetimi',
  roles: [
    { title: 'Çalışan İçin', description: 'Şeffaflık ve kolay erişim' },
    { title: 'Yönetici İçin', description: 'Doğru ve hızlı karar' },
    { title: 'İnsan Kaynakları İçin', description: 'Denetlenebilir süreçler' },
  ],
  takeaway: 'Daha az manuel işlem. Daha güvenilir veri. Daha verimli iş süreçleri.',
} as const
