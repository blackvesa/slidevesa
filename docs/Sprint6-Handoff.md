<!-- file-path: docs/Sprint6-Handoff.md -->
# Sprint 6 — Türkçe Sunum İçeriği / Final Content V1.0

**Proje:** SlideVesa / PermittaPortal. **Durum:** C01–C10 Product Owner tarafından onaylandı; text implementation candidate; yerel build, manuel kabul, nihai görseller ve release henüz onaylanmadı.

- Repository: `blackvesa/slidevesa`, branch `main`.
- Baseline: `552f3041968e83cd869358e7578d385c8440a4e9` (Sprint 5.5 documentation closure).
- Kabul edilmiş runtime: `9a0665730662f6d74d173cbd728b4a53cab054fd`.
- Foundation tag: `v0.1.0-foundation`, hedef `3a886c6fde0c39b64fe416c73dcb74917da47f59`.
- Firebase: project `sunumvesa`, hosting target `presentation`, site `sunumvesacons`, public `apps/presentation/dist`.
- Sunum: 9 Aralık 2026, 10.30; 10 dakika. Ana sayfa + 5 içerik sahnesi + mevcut kapanış sahnesi.

## Kapsam ve sözleşme

Tam onaylı 40 metin, 10 kart, başlıklar, özetler ve giriş/kapanış metinleri. Görsel plan başlıkları geçici görselin üzerinde açıkça `Planlanan görsel:` etiketiyle görünür. Gerçek görseller bu metin paketine dahil değildir; gerçek vardiya verisi yayımlanmaz. C08/C09'un mockup ve karar matrisi ayrıntıları aşağıda görsel üretim handoff'u olarak saklanır; bunlar henüz çizilmiş ekranlar/işleyen uygulama değildir. C10 sözlü notlar dokümantasyondadır; arayüze uzun konuşma metni eklenmez.

Native scroll/GSAP, registry, navigation, scene motion, gallery snapshot/camera, transition CSS, 170vh içerik pinleri, 200vh geçiş hedefi, route/step ID'leri, ağırlıklar, scene art, logo ve START animasyonu korunur. `BAŞLA` yalnız görünür etiket değişikliğidir. `slide6` kart eklenmeden kapanış metni alır. Görsel alanı başlık rezervine göre doğal boyutlandırılır; satır kesme ve sabit metin yüksekliği kullanılmaz. Dar/kısa/reduced-motion ekranlarda mevcut flow fallback geçerlidir. SAP entegrasyonu, iş kuralları ve izin motoru sadece kavramsal sunum konusudur; backend geliştirilmedi. İzin politikalarının gerçek mevzuat ve müşteri gereksinimleriyle doğrulanması gerekir.

## Onaylanan ana sayfa

- Üst başlık: BİR KURUMSAL DİJİTAL DÖNÜŞÜM SENARYOSU
- Başlık: İZİN YÖNETİMİNDE DİJİTAL DÖNÜŞÜM
- Alt metin: E-posta ve Excel tabanlı süreçlerden bütünleşik izin yönetimine.
- 100 Çalışan · 3 Kullanıcı rolü · 1 Bütünleşik süreç
- 9 Aralık 2026 · mevcut sunan kişi ve logo korunur.
- BAŞLA

**Sözlü açılış:** Bugün, 100 çalışanı bulunan bir şirketin e-posta ve Excel üzerinden yürüttüğü izin yönetimi sürecini inceleyeceğiz. Mevcut yöntemin oluşturabileceği sorunları belirledikten sonra, bu sorunlara ERP sistemleriyle bütünleşebilen dijital bir izin yönetimi çözümü üzerinden cevap vereceğiz.

**İsteğe bağlı SAP/ERP hazırlık notu (arayüz metni değil):** ERP, temel kurumsal süreçlerin tutarlı veri ve ortak iş akışlarıyla yönetilmesini sağlar. SAP bu alanda ERP ve diğer kurumsal çözümleri sunan şirkettir. PermittaPortal ise bu vaka için tasarlanan kavramsal izin yönetimi modülüdür; SAP ürünü veya gerçek entegrasyon değildir.

## /slide1 — MEVCUT SİSTEMİN SORUNLARI

*Mevcut yöntemde ne gibi problemler yaşanabilir?*

### Kart 1 — Operasyonel Verimsizlik

**Görsel başlığı:** 23–29 Kasım 2026 — Haftalık Vardiya ve İzin Çizelgesi

1. **Parçalanmış Bilgi** — E-posta ve Excel arasındaki manuel veri aktarımı, hata ve gecikme riski oluşturur.
2. **Görünürlük Eksikliği** — Çalışanların izin bakiyesine ve talep durumuna erişimi zorlaşır.
3. **Yetersiz Karar Desteği** — Ekip kapasitesi değerlendirilmeden verilen onaylar, iş sürekliliğini riske atabilir.
4. **Veri Tutarsızlığı** — Standart olmayan kayıtlar, bilgi bütünlüğünü ve veri aktarımını zorlaştırır.

### Kart 2 — Kurumsal Riskler

**Görsel başlığı:** 30 Kasım–6 Aralık 2026 — Haftalık Vardiya ve İzin Çizelgesi

5. **Veri Gizliliği** — Hassas çalışan bilgilerinin yetkisiz kişilerle paylaşılması riski oluşur.
6. **Manuel İş Kuralları** — İzin hesaplamalarının manuel yapılması, hatalı işlem riskini artırır.
7. **Zayıf Denetim İzi** — Dağınık talep ve karar kayıtları, denetim ve ispat süreçlerini zorlaştırır.
8. **Finansal Riskler** — Birikmiş izinlerin ve olası mali yükümlülüklerin takibi güçleşir.

**Özet:** Parçalanmış bilgi, artan iş yükü ve azalan kontrol.

**Sözlü geçiş:** Buradaki temel problem Excel veya e-posta kullanılması değil, bu araçlar üzerinden yürütülen süreçlerin birbirinden kopuk olmasıdır. Peki bu süreçleri tek bir sistem altında birleştirseydik nasıl bir çözüm ortaya çıkardı?

## /slide2 — YENİ SİSTEMİN ÖZELLİKLERİ

*Yeni sistemde hangi özellikler bulunmalıdır?*

**Ürün tanımı:** PermittaPortal — Bütünleşik İzin Yönetimi Modülü. ERP sistemleriyle bütünleşmek üzere tasarlanan kavramsal çözüm.

### Kart 1 — Dijital İzin Yönetimi

**Görsel başlığı:** PermittaPortal — Dijital İzin Yönetim Merkezi

1. **Merkezi Veri Yönetimi** — Tüm izin talepleri, bakiyeler ve kararlar tek sistemde toplanır.
2. **Dijital Çalışan Paneli** — Çalışanlar izin taleplerini oluşturur, bakiyelerini ve süreçlerini takip eder.
3. **Dinamik Onay Mekanizması** — İzin türüne göre yönetici, İK veya otomasyon süreçleri çalışır.
4. **Otomatik İş Kuralları** — İzin hakkı, bakiye, tarih ve gerekli belge kontrolleri uygulanır.

### Kart 2 — Kurumsal Bütünleşme

**Görsel başlığı:** PermittaPortal — ERP Entegrasyon Modeli

5. **Ekip Kapasite Takvimi** — İzin talepleri, vardiyalar ve personel uygunluğuyla birlikte değerlendirilir.
6. **Rol Bazlı Yetkilendirme** — Her kullanıcı yalnızca görevi kapsamında yetkilendirildiği verilere erişir.
7. **Denetim ve Raporlama** — İzin kararları, gerekçeler ve birikmiş izinler kayıt altına alınır.
8. **ERP Entegrasyonu** — İlgili izin verileri puantaj ve bordro sistemlerine aktarılır.

**Özet:** Tek veri kaynağı, bütünleşik iş süreçleri.

**Sözlü geçiş:** PermittaPortal'ın temel amacı yalnızca izin taleplerini dijital ortama taşımak değil, bu talepleri kurallara bağlı, denetlenebilir ve diğer kurumsal sistemlerle bütünleşebilen bir iş sürecine dönüştürmektir. Şimdi bu sürecin nasıl çalıştığını inceleyelim.

## /slide3 — İŞ ONAY AKIŞI

*Bir çalışanın izin talebi oluşturmasından onaylanmasına kadar süreç nasıl ilerlemelidir?*

### Kart 1 — Talep ve Doğrulama

**Görsel başlığı:** Operasyonel İzin Onay Akışı

1. **İzin Türünün Belirlenmesi** — Çalışan, ihtiyacına uygun izin kategorisini seçer.
2. **Talebin Oluşturulması** — İzin tarihleri, gerekli açıklamalar ve belgeler sisteme girilir.
3. **Otomatik Doğrulama** — İzin hakkı, bakiye, çalışma takvimi ve başvuru koşulları kontrol edilir.
4. **Dinamik Yönlendirme** — Talep, izin kategorisine uygun değerlendirme sürecine aktarılır.

### Kart 2 — Karar ve Sonuç

**Görsel başlığı:** İzin Hakkı Doğrulama Akışı

5. **Operasyonel Değerlendirme** — Yönetici ve/veya İK, ekip kapasitesi ve şirket politikalarına göre karar verir.
6. **İzin Hakkının Doğrulanması** — Hakka dayalı izinler, koşulları doğrulandığında otomasyonla sonuçlandırılabilir.
7. **Karar ve Bildirim** — Talebin sonucu çalışana bildirilir, karar ve gerekçeler saklanır.
8. **Kayıtların Güncellenmesi** — Onay sonrası ilgili izin bakiyesi, takvim ve ERP verileri güncellenir.

**Özet:** Doğru talep, doğru yetkili, izlenebilir karar.

**Sözlü geçiş:** Her izin talebi aynı karar mekanizmasına tabi değildir. Sistem, izin kategorisine göre doğru süreci çalıştırırken çalışan, yönetici ve insan kaynaklarına farklı sorumluluklar verir.

## /slide4 — KULLANICI ROLLERİ VE YETKİLERİ

*Çalışan, yönetici ve insan kaynakları departmanı sistemde hangi işlemleri yapabilmelidir?*

### Kart 1 — Çalışan ve Yönetici

**Görsel başlığı:** PermittaPortal — Çalışan Paneli

1. **Kişisel İzin Yönetimi** — İzin haklarını, kalan bakiyesini ve geçmiş taleplerini görüntüler.
2. **Talep ve Süreç Takibi** — İzin talebi oluşturur, gerekli belgeleri iletir ve sonucu takip eder.
3. **Ekip ve Kapasite Yönetimi** — Ekibinin vardiyalarını, izin takvimini ve personel uygunluğunu değerlendirir.
4. **Yetkili Karar Verme** — Talepleri gerekçeli değerlendirir ve yetkisi kapsamında doğrudan izin kaydı oluşturur.

### Kart 2 — İnsan Kaynakları ve Denetim

**Görsel başlığı:** PermittaPortal — Yönetici ve İnsan Kaynakları Kontrol Merkezi

5. **İzin Politikalarının Yönetimi** — İzin kategorilerini, başvuru koşullarını ve onay kurallarını yönetir.
6. **Kararların Denetlenmesi** — Yönetici ve otomasyon kararlarını inceler, gerekli durumlarda gerekçeli müdahalede bulunur.
7. **Kurumsal Raporlama** — İzin birikimlerini, karar dağılımlarını ve süreç performansını analiz eder.
8. **Yetki ve Sorumluluk Ayrımı** — Her kullanıcı kendi iznini talep edebilir, ancak kendi talebini onaylayamaz.

**Özet:** Çalışan talep eder, yönetici değerlendirir, İK denetler.

**Sözlü geçiş:** Bu yetki dağılımıyla her kullanıcı kendi sorumluluk alanında işlem yapabiliyor. Ancak gerçek bir işletmede bütün süreçler her zaman planlandığı şekilde ilerlemez. Bu nedenle istisnai durumların da sistem içerisinde yönetilebilmesi gerekir.

Rol ayrımı: 1–2 Çalışan, 3–4 Yönetici, 5–7 İK, 8 Tüm kullanıcılar.

## /slide5 — İSTİSNA YÖNETİMİ

*Hangi istisnai durumlarla karşılaşılabilir ve bunlara nasıl çözüm üretilebilir?*

### Kart 1 — Operasyonel İstisnalar

**Görsel başlığı:** PermittaPortal — Karar ve Sorumluluk Matrisi

1. **Hatalı veya Çakışan Talepler** — Bakiye ve tarih kontrolleriyle hatalı ya da mükerrer başvurular önlenir.
2. **Acil İzin İhtiyacı** — Yetkili yönetici hızlı karar alabilir ve işlemi sisteme kaydeder.
3. **Yetkiliye Ulaşılamaması** — Talep, yetkilendirilmiş vekile veya üst onaycıya yönlendirilir.
4. **Karar Uyuşmazlığı** — Ortak değerlendirme gerektiren talepler, gerekçeli nihai İK kararıyla sonuçlandırılır.

### Kart 2 — Süreç ve Veri Güvenilirliği

**Görsel başlığı:** PermittaPortal — İstisna ve Denetim Merkezi

5. **Belge Doğrulama Sorunları** — Eksik veya doğrulanamayan belgeler, yetkili İK incelemesine yönlendirilir.
6. **Geciken Kararlar** — Hatırlatma, yetkiliye yönlendirme ve kategori bazlı süre kuralları uygulanır.
7. **İptal ve Değişiklik Talepleri** — İlgili bakiye, takvim ve izin kayıtları geçmiş korunarak güncellenir.
8. **Entegrasyon Hataları** — İzin kayıtları korunur, başarısız ERP aktarımları kontrollü şekilde yeniden işlenir.

**Özet:** Her istisna için tanımlı bir süreç, her karar için güvenilir bir kayıt.

**Sözlü kapanış:** Aşağıda.

## /slide6 — TEŞEKKÜR EDERİM

PermittaPortal — Bütünleşik İzin Yönetimi

- Çalışan İçin — Şeffaflık ve kolay erişim
- Yönetici İçin — Doğru ve hızlı karar
- İnsan Kaynakları İçin — Denetlenebilir süreçler

Daha az manuel işlem. Daha güvenilir veri. Daha verimli iş süreçleri.

**Sözlü kapanış:** Sonuç olarak PermittaPortal ile amacım yalnızca e-posta ve Excel üzerinden yürütülen izin süreçlerini dijitalleştirmek değil; çalışan, yönetici ve insan kaynakları arasındaki bilgi akışını bütünleştirmek, iş kurallarını standartlaştırmak ve diğer ERP modüllerinin kullanabileceği güvenilir veriler oluşturmaktır.

Böylece şirketin manuel işlem yükünün azaltılması, karar süreçlerinin iyileştirilmesi ve operasyonel verimliliğinin artırılması hedeflenmektedir.

Dinlediğiniz için teşekkür ederim.

## C08 — Görsel üretim handoff (henüz uygulanmış görseller değil)

Her iki kart mevcut kare görsel yuvasını korur. İlk kart image-text, ikinci text-image. Yeni asset aşamasında uygun kare zemin içine geniş diyagram/tablolar letterbox/contain ile yerleştirilmeli; içerik kesilmemeli. Slide1'de gerçek veri yerine güvenli temsili vardiya örnekleri tercih edilmeli; isim silmek tek başına anonimlik sağlamaz. Yeni tasarımlar kavramsal, sentetik demo verisi kullanmalı.

**Slide 3A: Operasyonel İzin Onay Akışı**

Çalışan → İzin Talebi → Kategori ve İş Kuralı Kontrolü → Yönetici (Tek Yetkili) / Yönetici + İK (Ortak Değerlendirme) / İK (Tek Yetkili) → Nihai Karar (Onaylandı / Reddedildi) → Bildirim ve İşlem Geçmişi. Onaylanan ilgili kayıtlar bakiye/takvim/ERP ile ilişkilendirilir.

**Slide 3B: İzin Hakkı Doğrulama Akışı**

Çalışan → İzin Talebi ve Gerekli Belgeler → Hak ve Belge Doğrulama → Otomatik Onay (Koşullar doğrulandı) veya İnceleme Gerekli (Koşullar doğrulanamadı) → İnsan Kaynakları İncelemesi (Doğrulama ve Gerekçeli Düzeltme) → Bildirim ve İşlem Geçmişi. Belge yüklenmesi tek başına doğrulama sayılmaz. 24 saat içinde inceleme yapılmadığında inceleme süresi doldu kaydı oluşur; insan incelemesi yapıldı gibi gösterilmez. Yasal hakkın keyfi reddi yoktur.

**Slide 4: Türkçe panel metinleri**

| Çalışan (staff) | Yönetici (director) | İnsan Kaynakları (admin) |
|---|---|---|
| İzin Bakiyem | Ekibim | Çalışanlar |
| Yeni İzin Talebi | Bekleyen Talepler | İzin Politikaları |
| İzin Takvimim | Ekip Takvimi | Karar Denetimi |
| Taleplerim | Karar Geçmişi | İşlem Geçmişi |
| Bildirimlerim | Doğrudan İzin Kaydı | Kurumsal Raporlar |

Tüm roller kendi çalışan panelini kullanır. Kendi talebini onaylayamaz. Gizlilik: yalnız görev için gerekli veri görünür. Yöneticinin ret/onay oranları inceleme sinyalidir; kötü niyet kanıtı değildir.

**Slide 5A: Karar ve Sorumluluk Matrisi**

Yönetici ve İK değerlendirmesi gerektiren izin talepleri:

| Yönetici | İnsan Kaynakları | Nihai Karar |
|---|---|---|
| Onay | Onay | Onaylandı |
| Ret | Onay | İK Kararıyla Onaylandı |
| Onay | Ret | Reddedildi |
| Ret | Ret | Reddedildi |

Örnek: Yönetici — Ret: Kritik vardiyada yeterli personel bulunmuyor. İnsan Kaynakları — Onay: Alternatif personel planlaması sağlandı. Çalışanın Talebi Onaylandı. Nihai karar ve gerekçeler kayıt altına alındı. Çalışan iç karar türünü değil nihai onayı görür; İK sorumluluğu ve gerekçeler geçmişte kalır. Kategorilere göre süre ve yönlendirme kuralları yapılandırılabilir; hakka dayalı izinler salt kapasiteye göre otomatik reddedilmez.

## C09 — Etiket ve renk standardı (görsel referans)

| Çalışan durumu | Renk |
|---|---|
| Onaylandı | `#38845F` |
| Beklemede | `#D18B29` |
| Reddedildi | `#BF5353` |

| Yönetici / İK karar türü | Renk |
|---|---|
| Onaylandı | `#38845F` |
| Reddedildi | `#BF5353` |
| İK Kararıyla Onaylandı | `#D18B29` |
| Otomatik Onaylandı | `#9670C5` |

| İşlem sahibi | Renk |
|---|---|
| İnsan Kaynakları | `#5188D3` |
| Yönetici | `#BD629B` |
| Sistem | `#9298A3` |

İnceleme durumları: İnceleme Bekliyor / İncelendi ve Doğrulandı / Düzeltme Gerekli / İnceleme Süresi Doldu. Rengin yanında metin zorunlu. İç karar türü ve çalışan durumu ayrı alanlardır. Bu palet gerçek mockup ekranlarının gelecekteki referansıdır; sunumun mevcut arka plan sanatını değiştirmez.

## Manuel kabul checklist (dev hesabı / yerel ve preview)

- [ ] `git status --short`: yalnız manifestteki yollar; 40 metin ve Türkçe karakterler eksiksiz. `npm ci`, `npm run lint`, `npm run build` başarılı.
- [ ] Ana sayfa: logo, mevcut sunan kişi, başlık, alt metin, 100/3/1, tarih ve BAŞLA okunur. 1366×768 / 1920×1080 ve kısa viewport; ay/hover/klavye focus animasyonu, START wave, touch swipe/activation ve Home dönüşü aynı davranır.
- [ ] `/slide1`: iki kart, dört madde/kart, PermittaPortal çözüm adı içerikte yok; geçici görsel başlığı açık. `/slide2`: ürün tanımı ilk defa, doğru ERP kapsamı. `/slide3`: iki ayrı rota anlamı korunur. `/slide4`: üç rol, kendini onaylayamama. `/slide5`: sekiz istisna ve çözümü. `/slide6`: kapanış, teşekkür, üç fayda, eski kutlama animasyonu; ekstra pin yok.
- [ ] 1366×657 ve 1920×1080, 1280×720, 1024×600 ve 900×560; tüm kartlar birer birer görünür, heading/tagline/toolbar çakışmaz. Yazı kesilmez; `data-scroll-mode=motion` uygun ekranlarda, yetersiz alan varsa `flow`. 900×560 cihazda gerekirse flow beklenen güvenlik davranışıdır. %125/%150 zoom ve 390×844 / 320×568, yatay mobil: normal akış okunur, yatay taşma yok.
- [ ] Her beş gallery handoff'unda outgoing son kart / incoming ilk kart, heading, caption ve alt mesaj görsel proxy ile tutarlı; mouse wheel, trackpad, ters scroll, hızlı geçiş, orta geçişte resize. Klavye/toolbar instant navigation, deep link refresh, Back/Forward, son sayfada ileri/ilk sayfada geri sınırı.
- [ ] Reduced motion aç/kapat, font/asset yüklenmesi, missing-image fallback, scroll geri/ileri, console errors, animasyon devamı ve yeni duplicate scene/timeline olmaması. Normal fit kontrolünün çalışması.
- [ ] Preview channel tüm rotalar ve hard reload; gerçek görseller eklenecekse sentetik veri ve crop/contain/gizlilik kontrolü. İsimleri değiştirilmiş gerçek vardiya tablosunu otomatik olarak güvenli sayma.
- [ ] 10 dakikalık gerçek prova (geçiş süreleri dahil); SAP/ERP ayrımı ve kavramsal çözüm vurgusu; C08/C09 görselleri tamamlanmadan görsel acceptance verilmez.
- [ ] Production deploy yalnız sahibi onayı ile; `https://sunumvesacons.web.app/` ve `/slide1`–`/slide6` canlı doğrulama. Release kanıtını Sprint 6 kabul raporuna kaydet.

## İzole yerleşim doğrulaması (tam uygulama testi değildir)

Başlangıç commit'indeki kart/scene CSS kuralları ve yeni CSS ile hazırlanmış, dekoratif sanat ve React/GSAP çalıştırmayan Chromium DOM düzeneğinde bütün 40 metin kullanıldı. Windows Segoe UI yerine ortamın uygun fallback fontu kullanılabilir. Ölçüm gerçek uygulama FPS/GSAP/galeri veya mobil cihaz testi değildir. Aşağıdaki değerler altı sahnedeki en yüksek `inner.offsetHeight` ile mevcut `fits()` fonksiyonundaki kullanılabilir yüksekliği karşılaştırır.

| Viewport | En yüksek içerik yüksekliği | Fit sınırı | İzole sonuç |
|---|---:|---:|---|
| 1920 × 1080 | 796 px | 909 px | Uygun |
| 1366 × 768 | 579 px | 609 px | Uygun |
| 1366 × 657 | 464 px | 503 px | Uygun |
| 1280 × 720 | 526 px | 563 px | Uygun |
| 1024 × 600 | 399 px | 448 px | Uygun |
| 900 × 560 | 385 px | 410 px | Uygun |

390 × 844, 320 × 568 ve 844 × 390 flow düzeneklerinde yatay metin taşması görülmedi. Doğal dikey kaydırma beklenir. Tam uygulama ve gerçek görüntüler ile kabul testi zorunlu.

## Kanıt sınırı ve sonraki adım

Onaylanmış metinlerin tümü bu handoff'ta ve 40 pinpoint içerik veri dosyalarında mevcuttur. C08/C09 görsel metinleri ve sözlü notlar bu belgeye alınmıştır; yeni görseller yoktur. Mevcut placeholder görüntüleri kullanılır. Paket gerçek repo HEAD'ine sabitlenmiştir; yükleyici git blob SHA, çalışma ağacı, tekil düzenleme eşleşmeleri, payload SHA-256 ve uygulanacak yol kümesini denetler. Kurulumdan sonra gerçek npm/lint/build ve manual acceptance gerekir. Bu belge Sprint 6'yı PASSED olarak işaretlemez; GitHub/Firebase'a doğrudan yazma yapılmamıştır.
