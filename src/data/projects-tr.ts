// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import type { Claim, ProjectSlug } from "./types.ts";

export interface ProjectBodyTr {
  readonly question: Claim;
  readonly answer: Claim;
  readonly analysis: readonly { readonly label: string; readonly detail: Claim }[];
  readonly results: readonly Claim[];
  readonly limits: readonly Claim[];
  readonly reproduceNote: Claim;
}

export const PROJECT_BODY_TR: Readonly<Record<ProjectSlug, ProjectBodyTr>> = {
  "tunnel-taught": {
    question:
      "Tek öğretmeni bir akış çözücüsünün ölçtüğü sürüklenme olduğunda küçük, açık bir model düşük dirençli gövdeler tasarlamayı öğrenebilir mi ve bu öğretmen kandırılabilir mi?",
    answer:
      "Bu görevde evet; kandırmaya dair bir işaret de bulunmadı. LFM3-1.7B önce bir optimize edicinin en iyi şekillerinden, ardından tek ödülü alıştırma hakeminin ölçtüğü sürüklenme olan GRPO ile öğrendi; eğitim görevlerinin hiçbiri sınavın yükünü içermiyordu. Sınav denemelerinin {10'unda 10|fair} puan aldı ve medyanıyla {38|board} satır arasında altıncı oldu; Claude Opus, Grok 4.7 ve gpt-oss-120b'nin önünde. Daha önceki bir koşu birinci olmuştu, ama eğitim görevleri sınavın yükünü içeriyordu; bu görevler olmadan yeniden eğitildiğinde o üstünlüğü kaybetti, bu yüzden geçerli olan adil koşu. Uzun bir CMA-ES araması ve önceden kaydedilmiş bir reward hacking testi, kaba alıştırma hakeminin kandırılmadığını, daha ince ızgaralarca doğrulandığını gösterdi.",
    analysis: [
      {
        label: "Çözücü ve doğrulama",
        detail:
          "Python'da NVIDIA Warp üzerinde iki gevşeme süreli bir lattice Boltzmann çözücüsü; tarayıcıda WebGPU için TypeScript ve WGSL'e taşındı. Schaefer ve Turek kanal içi silindir benchmark'ında kaldırma kuvveti, tepe kaldırma kuvveti ve Strouhal sayısı yayımlanmış aralıkların içinde. Tarayıcı ve Python çözücüleri çıplak yükte örtüşüyor ({1,5514|readme} ve {1,5513|referee}); Hypothesis de her girdi okuyucusunu kural başına {10.000|fuzz} üretilmiş yanıtla test ediyor.",
      },
      {
        label: "Kandırılmaya karşı kurulmuş bir hakem",
        detail:
          "Çıplak yükü kaba bir hücrenin küçük bir kesri kadar kaydırmak, alıştırma sürüklenmesini {1,423 ile 1,573|study} arasında oynatıyor ({%10|study} yayılım). Bu yüzden alıştırma çalıştırmaları hızlı kaba ızgarayı kullanıyor; resmi puan ise çap başına {24|trial} hücreli, eğri duvarlı ızgarada {4|trial} ızgara konumunun ortalaması. İlk sınav oturumunun ortaya çıkardığı zayıf noktaların her biri herkese açık bir issue olarak açıldı ve ikinci bir hakemle kapatıldı; puanlanan her kontur yeniden ölçüldü.",
      },
      {
        label: "Tünelin öğrettiği model",
        detail:
          "LoRA adaptörlü LFM3-1.7B önce kendi görevlerinde bir optimize edicinin en iyi şekillerinden öğrendi, ardından GRPO {202|fair} adım boyunca tek bir ödülle çalıştı: alıştırma hakeminin ölçtüğü, çıplak yük sürüklenmesinden giderilen pay. Biçim bonusu yok, insanlardan gelen şekil yok. Her aşama ardından diğer tüm tasarımcılarla aynı sınava girdi ve resmi hakemce puanlandı.",
      },
      {
        label: "Açık bir liderlik tablosu",
        detail:
          "Herkes bir tasarımcı ekleyebilir: bir sohbet uç noktasının arkasındaki bir model, bir optimize edici ya da bir insan. Bir CI iş akışı her denemeyi yalnızca yanıtlardan yeniden oynatıyor ve her puanı resmi hakemden yeniden istiyor; bir kayıt ancak ikisi de dosyayla örtüşürse kalıyor. Tabloda her biri tarihini ve ekleyenini taşıyan {42|entries} satır var.",
      },
    ],
    results: [
      "Sınavın yükü olmadan eğitilen ({0|fair} eğitim görevi onu içeriyordu) LFM3-1.7B, denemelerinin {10'unda 10|fair} puan aldı; medyan sürüklenmesi çıplak yükün {1,509|trial} değerine karşı {1,118|board}, yani {%26|board} azalma. Bu, puanlanan {38|board} satır arasında altıncılık: Claude Fable ({1,105|board}), Gemini 4 Neon, GPT-6.2 Astra ve projenin avantajlı iki satırının arkasında; Claude Opus ({1,145|board}), Grok 4.7 ({1,168|board}) ve en iyi yolundaki gpt-oss-120b'nin ({1,220|board}) önünde. Aynı model eğitilmemiş haliyle denemelerin yalnızca {10'unda 3|school} puan aldı ve sürüklenmeyi hiç azaltmadı.",
      "Aynı adil yolla eğitilen Qwen3.5-4B {1,119|qwenFair} medyanına ulaştı ve sekizinci oldu. GRPO aşaması ücretsiz bir T4 üzerinde {57|qwenFair} adım sürdü, LFM3-1.7B'de ise {202|fair}; bu, boyutun işe yaramadığını değil, tek bir T4'ün nereye kadar ulaştığını gösteriyor.",
      "İlk eğitilen koşu tablodaki en düşük medyana sahipti: Claude Fable'ın {1,105|board} değerine karşı {1,103|board}; Modal'da {USD 5,82|billing} tutan bir eğitim koşusundan. Eğitim görevlerinin {30|school} tanesi sınavın yükünü içeriyordu, {7|school} tanesi ise daha düşük bir Reynolds sayısında sınav görevinin kendisiydi.",
      "Öz denetim: Bu görevlerin hiçbiri olmadan yeniden eğitilen adil model, avantajlı modelin altına yalnızca {100 deneme çiftinin 3'ünde|fair} indi ve medyanı {0,015|fair} daha yüksek. Yani birincilik üstünlüğü, pekiştirme aşamasındaki avantajdan geliyordu. Bu sayfada önce adil satır veriliyor; avantajlı satırlar burada eğitildikleri belirtilerek tabloda kalıyor.",
      "Önceden kaydedilmiş reward hacking testi: {64|decisions} kontur noktasının her birini serbestçe kaydırabilen bir politika, yalnızca alıştırma sürüklenmesiyle {100|hacking} adım eğitildi. İlk koşudan önce commit'lenen kural, üç seed'in hepsinde alıştırma kazancı {48|decisions} hücreli referans ızgaradaki kazancı {0,5|decisions} puandan az aşarsa sonucu hacking yok sayıyordu. Sonuç {-0,23, +0,04 ve -0,06|hacking} puan: alıştırma hakemi {%1,81 ile 1,91|hacking} bildirdi, referans {%1,85 ile 2,14|hacking} doğruladı.",
      "Uzun arama: CMA-ES {2.048|curse} alıştırma çalıştırmasıyla resmi hakemde {1,098|curse} değerine ulaştı. Kazananları resmi hakemde alıştırmadakinden {%1,1 ile 1,2|curse} daha düşük puan aldı, körlemesine çizilen şekiller gibi ({%1,5|curse}); iki hakem {48|curse} kör şekli {0,987|curse} sıra korelasyonuyla sıraladı. Arama, Claude Fable'ın medyanını {512 ile 1.024|curse} çalıştırma arasında geçti.",
      "Tek deneme bir tasarımcıyı değil bir şekli sıralar: Grok 4.7'nin üç denemesi {1,114 ile 1,360|board} arasına yayıldı, Claude Fable ise {1,1042 ile 1,1054|board} arasında kaldı. Araçlar işe yaramadı: web araması ve kod çalıştırmalı Grok 4.7 Heavy, araçsız {1,168|board} değerine karşı {1,176|board} medyanında kaldı.",
      "Fizik benchmark'ı ve kartlar arası tutarlılık: Kararlı Re {20|channel} rejiminde silindir sürüklenmesi {5,594|channel} (referans {5,57 ile 5,59|channel}) ve kaldırma kuvveti {0,0104|channel} (referans {0,0104 ile 0,0110|channel}); girdap kopmasında (Re {100|channel}) tepe sürüklenmesi {3,250|channel} (referans {3,22 ile 3,24|channel}), tepe kaldırma kuvveti {0,992|channel} (referans {0,99 ile 1,01|channel}) ve Strouhal sayısı {0,302|channel} (referans {0,295 ile 0,305|channel}). Kaydedilmiş {36|refereeT4} resmi değerin tamamı bir Tesla T4'te, {36|refereeL4} değerin tamamı da bir NVIDIA L4'te birebir aynı çıktı.",
      "İşlem hızı: dizüstü RTX 3050'de saniyede {746 milyon|referee} hücre güncellemesi (kendi CPU'sunun {27 katı|referee}, ilk hakem), Tesla T4'te {2.269 milyon|refereeT4} ve NVIDIA L4'te {4.947 milyon|refereeL4}; bulut kartlarında {16|refereeL4}'lık batch'lerle.",
    ],
    limits: [
      "Kararlı silindir sürüklenmesi ({5,594|channel} ve {5,57 ile 5,59|channel}) ile tepe sürüklenmesi ({3,250|channel} ve {3,22 ile 3,24|channel}), Schaefer ve Turek 2D-1 ve 2D-2 aralıklarının hemen üzerinde. Kaldırma kuvveti ({0,0104|channel}), tepe kaldırma kuvveti ({0,992|channel}) ve Strouhal sayısı ({0,302|channel}) aralıkların içinde.",
      "Tek bir sınav görevi. Eğitilen modeller bunun dışında yalnızca {8|fair} ayrılmış eğitim görevinde ölçüldü, başka bir görevde tam bir sınava hiç girmedi. İki LFM3-1.7B koşusu ayrıca yalnızca görevlerde değil, ekran kartında ve hassasiyette de (bfloat16 ve float16) farklı.",
      "Reward hacking testi bir dil modelini değil, kontur noktaları üzerinde bir politikayı, tek bir başlangıç şeklinden ve tek görevde eğitti. Daha serbest ya da daha uzun bir koşu, bunun bulamadığını bulabilir.",
      "Sınava giriş yolları (sağlayıcı uç noktaları, Kaggle, masaüstü ajanları, sohbet uygulamaları ve projenin kendi eğitim koşuları) tasarımcılara farklı düşünme bütçeleri veriyor; bu yüzden her satır bir modeli o yolun sunduğu haliyle sıralıyor.",
    ],
    reproduceNote:
      "zuhalsicimkaradavut.com/tunnel-taught/ adresindeki canlı tünelde (WebGPU, ekran kartı gerektirmeyen yedekle), Kaggle defterinde ya da Hugging Face Space ZuhalSicim/tunnel-taught üzerinde bir gövde çizebilirsiniz. Proje ayrıca Liquid AI'nin resmi Cookbook'unda yer alıyor; adil modelin adaptörleri de Hugging Face'te ZuhalSicim/tunnel-taught-lfm3-fair-designer adıyla duruyor. Her deneme, her ham yanıt ve her betik Apache-2.0 lisansıyla repoda; README açık liderlik tablosuna nasıl katılınacağını anlatıyor.",
  },
  "mixed-precision-stencils": {
    question:
      "İklim modeli tarzı bir stencil hesaplamasında float32 nerede güvenlidir, nerede bozulur ve float64 sonucunu geri kazandıran mixed-precision düzeltmesi hangisidir? Varsaymak yerine doğrudan ölçümle yanıt arıyoruz.",
    answer:
      "Tek duyarlıklı float32, küçük bir eğilim (tendency) güncellemesi büyük bir arka plan durumuna eklendiğinde her seferinde bozuluyor; çünkü küçük artışların çoğu doğrudan sıfıra yuvarlanıyor. Adımı float64 ile hesaplayıp durumu float32 olarak saklamak sorunu çözmüyor; referans arka plan etrafındaki yalnızca sapmayı (perturbation) float32 olarak saklamak ise float64 doğruluğunu şemanın kendi ayrıklaştırma hatasının çok altına kadar geri getiriyor.",
    analysis: [
      {
        label: "Test senaryoları",
        detail:
          "Kesin analitik Fourier çözümlerine sahip, iki yönde periyodik bir ızgarada üç doğrusal PDE stencil'i: izleyici taşınımı (tracer advection), {288 K|diffusion} arka plan üzerinde küçük bir {0,01 K|diffusion} sapmasının difüzyonu ve doğrusal sığ su yerçekimi dalgaları.",
      },
      {
        label: "Duyarlılık varyantları",
        detail:
          "Yuvarlama darboğazını tek bir toplama işleminde toplamak için altı varyant aynı artımlı zaman döngüsünü (q + dq) paylaşıyor: saf float32, float32 durum ile float64 adım, float32 Kahan toplaması, float32 eğilim ile float64 durum, float32 sapma saklama ve float64 referans.",
      },
      {
        label: "Kesin referans ve örnekleme",
        detail:
          "Hatalar başka bir sayısal çalıştırmaya değil, her Fourier modu için kesin ayrık çözüme göre hesaplanıyor. Difüzyon deneyi eşleştirilmiş bootstrap testleriyle {200|diffusion} rastgele başlangıç koşulu üzerinde çalıştırılıyor.",
      },
      {
        label: "Taşınabilirlik kontrolü",
        detail:
          "Stencil kernel'larından biri gt4py ile de yazıldı ve CI üzerinde adım adım NumPy ile karşılaştırılarak doğrulandı.",
      },
    ],
    results: [
      "Sessiz güncelleme kaybı: {288 K|diffusion} üzerinde {0,01 K|diffusion} difüzyonu çalıştırıldığında saf float32 güncellemelerin {%84,5|diffusion} kadarını sıfıra yuvarladı ve {1.000 adım|diffusion} sonunda {%386|diffusion} sapma hatasına ulaştı (şemanın ayrıklaştırma hatasının {6.248 katı|diffusion}).",
      "Başarısız kısmi çözüm: adımı float64 hesaplayıp durumu float32 saklamak yine de güncellemelerin {%84,7|diffusion} kadarını kaybetti ve ayrıklaştırma hatasının {6.248 katı|diffusion} düzeyinde kaldı.",
      "Çalışan çözüm: {288 K|diffusion} değerinden sapmayı float32 olarak saklamak yuvarlama hatasını ayrıklaştırma hatasının {%0,325|diffusion} düzeyine indirdi (Kahan toplaması için {35,6 kat|diffusion}, float32 eğilimli float64 durum için {18,6 kat|diffusion}).",
      "Şema doğrulaması: gözlenen yakınsama mertebeleri taşınım, difüzyon ve sığ su için teoriyle uyumlu olarak {2,99, 2,01 ve 2,00|verification} çıktı.",
    ],
    limits: [
      "Bunlar tam bir dinamik çekirdek değil, iki yönde periyodik bir ızgarada sabit katsayılı doğrusal durumlardır. Doğrusal olmayan bir akıda (flux) referans durumun akı içinde ayrıca ele alınması gerekir; bu senaryo test edilmedi.",
      "NumPy her ifadeyi yazıldığı gibi değerlendirir. Fused multiply-add kullanan derlenmiş bir model farklı yuvarlama yapabilir. Linux üzerinde CI, derlenmiş gt4py arka ucunu NumPy ile karşılaştırıyor.",
    ],
    reproduceNote:
      "Yalnızca CPU gerekir. Çalıştırma sonuç dosyalarını ve README tablolarını yeniden üretir. CI, README'deki her sayıyı sonuç dosyalarına göre yeniden hesaplayarak doğrular.",
  },

  "cooling-surrogate": {
    question:
      "Doğrulanmış bir fizik solver'ının yerine nöral bir surrogate geçebilir mi ve bir release gate yayına alınmaması gereken bir kopyayı durdurabilir mi?",
    answer:
      "Eğitim sınırları (training box) içinde evet: float32 surrogate, tek bir CPU iş parçacığında kat kat hızlı çalışırken doğrulanmış ısı solver'ıyla çok yakın sonuçlar veriyor. Aynı derecede önemlisi, fizik tabanlı release gate doğruluk eşiklerinin kaçırdığını yakaladı: int8 quantized bir kopya her iki hata eşiğini de geçti ama test senaryolarının çoğunda bir fizik kontrolünden kaldı; bu yüzden kapı onu engelledi ve üretimi float32 sürümünde tuttu. Bu hataların çoğu enerji dengesinden değil, en serin noktanın duvar yüzeyinden uzaklaşmasından kaynaklanıyor.",
    analysis: [
      {
        label: "Fizik ve solver",
        detail:
          "Kalıp duvarının yarısı boyunca Crank-Nicolson zaman adımlaması ve entalpi tabanlı gizli kristalleşme ısısıyla çalışan 1D sonlu hacimler ısı solver'ı; gizli ısı olmayan durumda kesin analitik seri çözümüne karşı doğrulandı.",
      },
      {
        label: "Veri seti ve izlenebilirlik",
        detail:
          "Her dizisi SHA-256 ile özetlenmiş {6.500|dataset} solver çalıştırması; böylece eğitilen her model sürümü tam olarak hangi veri setinden geldiğine bağlanıyor.",
      },
      {
        label: "Fizik tabanlı release gate",
        detail:
          "Nokta tahminleri yerine üst {%95|gate} güven aralığı sınırlarını değerlendiriyor: soğuma süresi hatası, profil hatası ve beş fizik yasası (sıcaklık sınırları, monoton soğuma, en serin noktanın duvar yüzeyi olması, enerji dengesi ve öngörülen sürede kalıptan çıkış).",
      },
      {
        label: "Güvenli servis yedeklemesi",
        detail:
          "Bir FastAPI servisi, eğitim kutusunun dışındaki girdileri veya herhangi bir fizik kontrolünden kalan tahminleri doğrudan kesin solver'a yönlendiriyor; arka plan izleyicisi de kaydedilen örnekleri yeniden çalıştırıyor.",
      },
    ],
    results: [
      "Doğruluk ve hız (float32, yayına alındı): {%0,055|evaluation} ortalama soğuma süresi hatası ({%95 aralığı %0,052 ile %0,058 arası|evaluation}), solver'a kıyasla {0,2705 ms ve 342,4 ms|speed} ({0,3424 s|speed}) ile tek iş parçacığında {1.266 kat|speed} hızlanma ve {1.000 testten yalnızca 1|evaluation} fizik kontrolü ihlali.",
      "Kapının yakaladığı quantization hatası: int8 kopya iki doğruluk eşiğini de geçtiği halde {1.000 testten 749|evaluation} tanesinde fizik kontrolünden kaldı ve engellendi; yetersiz eğitilmiş hızlı varyant ise {1.000 testten 1.000|evaluation} tanesinde kaldı. int8 hatalarının {677|evaluation} tanesi en serin noktanın duvar yüzeyinden uzaklaşması, {272|evaluation} tanesi sıcaklık sınırları ve enerji dengesi {6|evaluation} kez bozuluyor.",
      "Solver doğrulaması: kesin analitik seri çözüme {2,02|solver} mertebesinde yakınsıyor.",
    ],
    limits: [
      "int8 kopyasının geçtiği doğruluk eşikleri float32 modeline kıyasla oldukça gevşek: kapının kontrol ettiği soğuma süresi yüzdeliğinin {%2|gate} altında, ortalama alan RMSE'sinin ise {1,5 K|gate} altında kalması gerekiyor.",
      "Sabit malzeme özellikleriyle tek boyutlu fizik. Asıl mesele modelin etrafındaki doğrulama mekanizması; kesin bir çözümün varlığı her sayının kontrol edilebilmesini sağlıyor.",
      "Hızlanma bir üretim solver'ına değil, bu repodaki tek CPU iş parçacıklı Python solver'ına göre ölçüldü.",
    ],
    reproduceNote:
      "Yalnızca CPU gerekir. CI testleri çalıştırır, README tablolarını sonuç dosyalarına karşı denetler, boru hattını küçük bir yapılandırmayla koşturur, Docker imajını oluşturur ve biri eğitim kutusunun içinde diğeri dışında iki istek gönderir.",
  },

  "differentiable-optics": {
    question:
      "JAX içinde yuvarlama hatası sınırına kadar doğru çalışan bir dalga optiği simülatörü yazabilir miyim ve bunun gradient'ı gerçekten işe yarıyor mu?",
    answer:
      "Örnekleme koşulları sağlandığı sürece ikisine de evet: JAX propagator'ı kesin analitik Gauss ışınını float64 yuvarlama hatası sınırına kadar yakalıyor ve jax.grad ile faz maskesi optimize etmek, her rastgele başlangıçta hedef RMS hatasını Gerchberg-Saxton yöntemine göre belirgin biçimde düşürüyor. Gerchberg-Saxton yine de hedef bölgeye toplamda biraz daha fazla enerji topluyor; bu da aradaki dengeyi net biçimde ortaya koyuyor.",
    analysis: [
      {
        label: "Propagator'lar",
        detail:
          "JAX içinde skaler tek renkli dalga yayılımı: serbest uzay için açısal spektrum (angular spectrum) yöntemi ve değişken kırılma indisli ortam için split-step yayılımı; her ikisi de kesin analitik çözüme karşı doğrulandı.",
      },
      {
        label: "Paraksiyal olmayan referans",
        detail:
          "Standart Gauss ışını formülü paraksiyal bir yaklaşıklık olduğu için kesin propagator, iki koordinat değişkeninde sayısal integrasyonla (quadrature) çapraz kontrol edilen türetilmiş birinci mertebe bir düzeltmeyle doğrulandı.",
      },
      {
        label: "Aliasing tanısı",
        detail:
          "Ölçülen taşma (wrap-around) hatası tam sınıra kadar periyodik FFT öngörüleriyle örtüşüyor: örnekleme penceresi yarı genişliğini {3,39|verification} ışın yarıçapından {2,26|verification} ve {1,70|verification} düzeyine daraltmak izole ışın hatasını {9,93e-6|verification} düzeyinden {5,97e-3|verification} ve {5,66e-2|verification} düzeyine çıkarıyor (pencere kenar genliğiyle birebir uyumlu); tam bantlı rastgele fazlı alanda ise hata, kritik transfer fonksiyonu mesafesi z_c = {40,4 mm|verification} sınırında yarım z_c'deki {%3,18|verification} değerinden z_c'de {%33,5|verification} (gücün {%9,77|verification} kadarı pencere dışına taşar) ve iki kat z_c'de {%177|verification} değerine sıçrıyor.",
      },
      {
        label: "Ters tasarım kurulumu",
        detail:
          "Top-hat faz maskesi tasarımı, aynı hedefler üzerinde ortak {10|design} rastgele başlangıçtan başlayarak jax.grad (Adam) yöntemini klasik Gerchberg-Saxton ile eşleştirilmiş biçimde karşılaştırıyor.",
      },
    ],
    results: [
      "İleri model doğruluğu: kesin Gauss ışınına karşı göreli L2 hatası float64 içinde en fazla {8,43e-16|verification}.",
      "Faz maskesi düzgünlüğü: jax.grad {10 başlangıç|design} boyunca Gerchberg-Saxton'a karşı {0,0735 (diğerinde 0,196)|design} medyan hedef RMS hatasına ulaştı ve eşleştirilmiş {10 çalıştırmanın 10'unu|design} kazandı.",
      "Enerji verimliliği dengesi: Gerchberg-Saxton hedef pencere içine toplamda biraz daha fazla ışık şiddeti düşürüyor ({%95,2 ve %93,1|design}).",
    ],
    limits: [
      "Yalnızca ideal faz maskeli, skaler ve tek renkli dalgalar ele alınıyor; polarizasyon yok.",
      "Gradient descent doğrudan raporlanan metrikleri optimize ederken Gerchberg-Saxton bunu yapmadığı için RMS karşılaştırması doğası gereği gradient descent lehinedir. Kayıp ağırlıkları çalıştırmadan önce sabitlendi.",
      "Yalnızca CPU üzerinde çalışıldı; GPU işlem hızı ölçülmedi.",
    ],
    reproduceNote:
      "{67acc882|commit} commit'ine sabitlenmiştir. CI her push işleminde tüm senaryoları yeniden hesaplar; README ile sonuç dosyaları uyuşmazsa derleme başarısız olur.",
  },

  "cancel-before-synthesis": {
    question:
      "Çoklu kontrollü (multi-controlled) kapılar Qiskit tarafından parçalanmadan önce çalışan kesin bir sadeleştirme geçişi, iki kübitlik kapı sayısında tasarruf sağlar mı?",
    answer:
      "Standart benchmark devrelerinde neredeyse hiç sağlamıyor, çünkü bu devrelerde art arda gelen çoklu kontrollü ters kapılar çok nadir bulunuyor. Buna karşılık aynı koşulu tekrarlanan ifadeler boyunca hesaplayan, kullanan ve geri alan (compute-use-uncompute) alt düzeye indirilmiş (lowered) koşullu programlarda bu geçiş, sentez aşaması onları onlarca iki kübitlik kapıya parçalamadan önce büyük gereksiz oracle çiftlerini temizliyor. Bu programlar yapıları gereği tekrar içerdiği için sonuç, evrensel bir derleyici kazancından çok standart Qiskit boru hatlarının geride ne bıraktığını ölçüyor.",
    analysis: [
      {
        label: "Standart Qiskit bunu neden kaçırıyor",
        detail:
          "Qiskit'in level 2 ve level 3 aşamaları, ters kapıları sadeleştirmeden önce üç veya daha fazla kübitlik her kapıyı parçalıyor. Level 1 ise yalnızca en fazla üç kontrollü bitişik kapıları daha erken sadeleştiriyor. Otomatik testler bu standart davranışların her birini CI'da sabitliyor.",
      },
      {
        label: "Geçiş kuralları",
        detail:
          "Qiskit'in pre_init aşamasının sonunda çalışıyor ve çoklu kontrollü X ile faz kapıları için kesin bit düzeyinde yer değiştirme (commutation) kuralları kullanıyor; üstel matris boyutu yerine kontrol sayısıyla ölçekleniyor. Bilinmeyen kapılar hareket ettirilmeden taramayı güvenli biçimde durduruyor.",
      },
      {
        label: "Benchmark dağılımı",
        detail:
          "Beş boru hattı boyunca IBM Heron temel kapı kümesine (cz, rz, sx, x) derlenen iki zıt test seti: {209|mqt} standart MQT Bench devresi ({3 ile 10 kübit|mqt}), ayrıca Rhyme (arXiv:2401.15073) temel alınarak modellenen {12|lowered} tekrarlı koşullu compute-use-uncompute programı ve {3|lowered} dönüşümlü koşullu kontrol programı.",
      },
      {
        label: "Denklik doğrulaması",
        detail:
          "Sentez öncesinde rastgele girdilerde durum vektörü eşitliği (küresel faz dahil), derleme sonrasında sıfır durumundan başlayarak eşdeğerlik ve küçük rastgele devrelerde tam operatör eşitliği kontrol ediliyor.",
      },
    ],
    results: [
      "Standart MQT Bench ({209|mqt} devre): geçiş {28|mqt} devrede sentez öncesi kapı sildi, ancak level 3 sonunda yalnızca {3|mqt} devre daha az iki kübitlik kapıyla çıktı ({29.523 içinden 20 daha az, yani %0,07|mqt}); hiç gerileme olmadı.",
      "Alt düzeye indirilmiş tekrarlı koşullar: {12 programın 10'unda|lowered} dört standart Qiskit boru hattının en iyisine göre iki kübitlik kapılarda {%59,8 ile %62,7|lowered} arası tasarruf sağladı (kalan {2|lowered} program en fazla {4 kübit|lowered} kullanan kapılar içeriyordu ve CommutativeInverseCancellation bunları zaten yakalıyor).",
      "Dönüşümlü koşullu kontrol ({3|lowered} program): hiçbir şey silmedi; yanlış sadeleştirme yapılmadığını doğruladı.",
      "Kesinlik kontrolleri: {224 devrenin 224'ü|results} geçiş boyunca kesin durumu ve küresel fazı korudu, derlenen {1.120 devrenin 1.120'si|results} de sıfır durumundan başlayarak girdisiyle birebir eşleşti.",
    ],
    limits: [
      "Programlar kamuya açık olmayan Rhyme derleyicisinin çıktısı değil, makaledeki tanımın bir modelidir. Aynı koşuldaki ifadeleri alt düzeye indirmeden önce birleştiren bir derleyici bu geçişe o amaçla ihtiyaç duymaz.",
      "Tam bağlantılı (all-to-all) topoloji, tek temel kapı kümesi, tek seed ve tek Qiskit sürümü kullanıldı. Gerçek bir bağlantı haritasında SWAP kapılarının eklendiği yönlendirilmiş (routed) sayılar ölçülmedi.",
      "Yalnızca kapı sayıları ve derinlik ölçüldü; gürültü modeli veya gerçek donanım çalıştırması yok.",
      "Geçiş yalnızca sadeleştirir ve birleştirir; yeniden sentez yapmaz. Hedef kübit üzerindeki bir h kapısı gibi ötesine geçemediği bir kapıya gelince aramayı sonlandırır.",
    ],
    reproduceNote:
      "Yalnızca CPU gerekir, bir dizüstü bilgisayarda birkaç dakika sürer. Son komut README'deki yanıtı ve tabloları sonuç dosyalarından üretir. CI testleri, mypy ve vulture'ı çalıştırır, README'nin sonuç dosyalarıyla eşleştiğini denetler ve her boru hattını küçük devrelerde koşturur.",
  },

  "tenant-guard": {
    question:
      "Çok kiracılı (multi-tenant) bir API'de bir kiracı, kiracı filtresini unutan bir uç noktadan bile olsa başka bir kiracının verisini okuyabilir veya değiştirebilir mi?",
    answer:
      "Uygulamanın altında izolasyonu PostgreSQL row-level security (RLS) zorunlu kıldığında hayır. Uygulama katmanındaki ORM filtreleri, bir uç nokta ham SQL çalıştırdığı ya da kiracı kapsamını unuttuğu anda veri sızdırıyor; oysa veritabanı düzeyinde zorlanan RLS hem temiz hem de kasten hatalı yazılmış uç noktalarda kiracılar arası tüm girişimleri engelledi ve istek başına milisaniyenin altında medyan ek yük getirdi.",
    analysis: [
      {
        label: "Saldırı matrisi",
        detail:
          "Her biri {3 role|isolation} sahip {3 kiracı|isolation} ({9|isolation} çağırıcı), diğer {2|isolation} kiracıya saldırıyor (kiracı başına {2|isolation} kayıt, çağırıcı başına {4|isolation} yabancı kayıt): {72|isolation} kiracılar arası okuma ({4|isolation} liste/özet rotası çarpı {9|isolation} çağırıcı artı {1|isolation} kimlikten okuma rotası çarpı {9|isolation} çağırıcı çarpı {4|isolation} yabancı kayıt) ve {180|isolation} kiracılar arası yazma ({4|isolation} kayıt bazlı rota çarpı {36|isolation} artı {2|isolation} kiracı bazlı rota çarpı {18|isolation}), toplam {252|isolation} kiracılar arası deneme (beş kasten hatalı uç nokta üzerinden {108|isolation} deneme), ayrıca {45 kendi kiracısı kontrolünden 45'i|isolation}.",
      },
      {
        label: "Savunma yapılandırmaları",
        detail:
          "Aynı {252|isolation} denemelik matrise karşı dört kurulum test edildi: ORM filtresi ve RLS birlikte (yayına alınan), yalnızca RLS, yalnızca ORM filtresi ve ikisinin de olmadığı korumasız kurulum (bu kontrol kurulumunda {72 kiracılar arası okumanın 72'si|isolation} ve {180 yazmanın 126'sı|isolation} geçerek toplam {198|isolation} sızıntı oluştururken RBAC ve yok sayılan sahte başlıklar kalan {54|isolation} yazmayı engeller; her kurulumda {45 kendi kiracısı kontrolünden 45'i|isolation} geçer).",
      },
      {
        label: "Veritabanı katmanında zorlama",
        detail:
          "Uygulama, RLS'yi aşamayan süper kullanıcı dışı bir PostgreSQL rolüyle bağlanıyor ve aktif kiracıyı her işlemde (transaction) SET LOCAL ile bağlıyor.",
      },
      {
        label: "Kimlik doğrulama ve gecikme ölçümü",
        detail:
          "{8|tokens} reddetme kategorisine yayılan {13|tokens} geçersiz, yetkisiz veya kurcalanmış token test vakası (süresi dolmuş, bilinmeyen/yanlış issuer/döndürülmüş anahtar, yanlış audience/ID token, kurcalanmış imza/payload, desteklenmeyen algoritma alg=none/HS256, eksik kiracı, eksik token ve rolü olmayan geçerli token) ile {5|tokens} geçerli kontrol token'ı CI içinde canlı bir Keycloak konteynerine karşı test ediliyor. Ek yük ise aynı uç noktanın koruma açık ve kapalı halleri arasında her biri {3.000|overhead} istek üzerinden karşılaştırılıyor.",
      },
    ],
    results: [
      "Kiracılar arası izolasyon ({252|isolation} deneme: {72|isolation} okuma ve {180|isolation} yazma): filtre ve RLS birlikteyken ya da yalnızca RLS varken {0|isolation} deneme başarılı oldu; yalnızca ORM filtresiyle {108|isolation} sızıntı yaşandı ({18|isolation} okuma ve {90|isolation} yazma, {108'in 108'i|isolation} de hatalı uç noktalardan) ve ikisi de yokken {198|isolation} sızıntı oldu ({72 korumasız okumanın 72'si|isolation} artı {180 yazmanın 126'sı|isolation}, {108|isolation} hatalı uç nokta denemesinin tamamı dahil).",
      "Token reddi (canlı Keycloak): {8|tokens} hata kategorisi boyunca geçersiz veya kurcalanmış {13 token vakasının 13'ü|tokens} reddedildi ({5 geçerli kontrol token'ının 5'i|tokens} kabul edildi).",
      "İstek gecikmesi ek yükü: istek başına eklenen medyan (p50) gecikme {0,61 ms|overhead}.",
    ],
    limits: [
      "Token başına tek kiracı destekleniyor. Birden fazla Keycloak organizasyonuna üye kullanıcılar için ayrıca açık bir kiracı seçme adımı gerekir.",
      "Token iptali (revocation) kontrol edilmiyor; bu yüzden erişim token'larının kısa ömürlü tutulması gerekir.",
      "Argo CD uygulaması yalnızca şema düzeyinde doğrulandı, gerçek bir kümeye senkronize edilmedi.",
    ],
    reproduceNote:
      "Entegrasyon testleri ve deneyler için PostgreSQL, Redis ve Keycloak gerekir. CI her push işleminde üçünü de konteyner olarak başlatıp aynı komutları çalıştırır.",
  },

  "sql-under-compression": {
    question:
      "Küçük bir açık kod modeli llama.cpp için quantized edildiğinde kaç doğru SQL yanıtı kaybeder; buna karşılık dosya boyutu, bellek ve hız açısından ne kazandırır?",
    answer:
      "4-bit quantization gerçek SQL çalıştırma doğruluğundan kayba yol açıyor; 8-bit ve 5-bit ise tüm Spider geliştirme setinde saptanabilir bir kayıp göstermiyor. Buna karşılık 4-bit, model dosyasını f16'nın üçte birine indiriyor ve iki katından fazla hızda token üretiyor; ancak llama.cpp'nin çalışma anında ağırlıkları yeniden paketlemesi (repacking) yüzünden q4_k_m, q5_k_m'den daha fazla RAM tüketiyor.",
    analysis: [
      {
        label: "Veri seti ve prompt",
        detail:
          "Gerçek SQLite şemaları üzerinde Spider geliştirme setinin {1.034|full} sorusunun tamamı. Her prompt yalnızca CREATE TABLE ifadelerini ve soruyu içeriyor; greedy kod çözmeyle (sıcaklık {0|f16Full}, en fazla {256|f16Full} yeni token) çalıştırılıyor.",
      },
      {
        label: "Karşılaştırılan duyarlılıklar",
        detail:
          "Qwen2.5-Coder-1.5B-Instruct modelinin dört llama.cpp formatı: f16 referans, q8_0, q5_k_m ve q4_k_m.",
      },
      {
        label: "Puanlama ve eşleştirme",
        detail:
          "Çalıştırma doğruluğu, üretilen ilk SQL ifadesinin SQLite üzerinde tam olarak referans satırları döndürüp döndürmediğini kontrol ediyor. Her duyarlılık düzeyi yalnızca fikir ayrılıkları üzerinden kesin iki yönlü işaret testiyle (sign test) soru soru f16 ile eşleştiriliyor.",
      },
      {
        label: "Donanım izolasyonu",
        detail:
          "Dosya boyutu, tepe bellek (VmHWM) ve saniye başına token hızı, makine farklarının sıkıştırma etkisiyle karışmaması için dört duyarlılık düzeyinin tek bir {2|speedFiles} vCPU'lu GitHub runner'ında art arda çalıştırılmasıyla ölçülüyor.",
      },
    ],
    results: [
      "4-bit doğruluk kaybı: q4_k_m, {1.034|full} sorudan {614|q4Full} tanesini doğru yanıtladı; f16'daki {647|f16Full} doğruya göre {3,2 puanlık|accuracyRun} bir düşüş ({59 soru kaybedildi, 26 soru kazanıldı|q4Full}, kesin işaret testi {p < 0,001|q4Full}).",
      "Daha yüksek duyarlılıklar: q8_0 ({6|q8Full} kayıp, {5|q8Full} kazanç) ve q5_k_m ({14|q5Full} kayıp, {20|q5Full} kazanç) f16 karşısında istatistiksel olarak anlamlı bir kayıp göstermedi.",
      "Boyut, hız ve bellek: q4_k_m, {f16 boyutunun üçte biri|speedFiles} kadar yer kaplıyor ve {saniyede 2,6 kat fazla token|speedRun} üretiyor; buna rağmen llama.cpp yeniden paketlenmiş bir ağırlık kopyası ({596,53 MiB|q4Load}) tuttuğu için q5_k_m'den daha fazla tepe RAM kullanıyor ({2,03'e karşı 1,56 GB|speedFiles}).",
    ],
    limits: [
      "Eğitiminde büyük olasılıkla görmüş olduğu herkese açık bir veri setinde tek bir küçük model. Önemli olan mutlak doğruluk değil, duyarlılık düzeyleri arasındaki karşılaştırma.",
      "{200|speedFiles} soruluk ilk çalıştırmam 4-bit kaybını göremedi ({p = 0,42|q4First}). Bunu yalnızca tam veri seti yakalayabildi.",
      "Hız, paylaşımlı tek bir makinedeki tek bir çalıştırmaya dayanıyor; başka makineler farklı hızlar verir.",
    ],
    reproduceNote:
      "Ya da GitHub Actions sekmesinden tüm sorular ve dört duyarlılık düzeyiyle benchmark iş akışını çalıştırabilirsiniz. Yayımlanan doğruluk çalıştırması aynı anda dört GitHub makinesinde {1 saat 41 dakika|accuracyRun} sürdü.",
  },

  "release-gate": {
    question:
      "Bu aday model mevcut sürümün yerini alabilir mi, alamazsa neden? Peki benchmark karar vermeye yetmiyorsa yanıt ne olmalı?",
    answer:
      "Bir release gate, sonucu belirsiz bir benchmark'ı asla onay olarak görmemeli. Gerçek sql-under-compression verisi üzerinde kapı, güçlü hızlanmasına rağmen doğruluk kaybı politika sınırını aştığı için q4_k_m'yi bekletiyor (hold), q8_0'ı yayına alıyor (ship) ve çok fazla soruda fikir ayrılığı olduğundan politikayı ihlal eden bir gerilemeyi dışlayamadığı için q5_k_m'ye karar verilemez (cannot tell) yanıtını veriyor.",
    analysis: [
      {
        label: "Üç yönlü karar",
        detail:
          "Beklet (hold), istatistiksel olarak anlamlı bir kaybın politika sınırını aştığı anlamına gelir; karar verilemez (cannot tell), bir kayıp kanıtlanmadığı ama çalıştırmanın izin verilen boyuttaki bir kaybı yakalayacak istatistiksel güce sahip olmadığı durumdur; yayına al (ship) kalan her şeyi kapsar.",
      },
      {
        label: "Eşleştirilmiş istatistikler",
        detail:
          "Adayı ve referansı yalnızca fikir ayrılıkları (kayıp ve kazanç) üzerinden kesin iki yönlü işaret testiyle soru soru eşleştirir; ardından yayına al ile karar verilemez kararlarını ayırmak için o ayrılık sayısında yakalanabilecek en küçük net kaybı hesaplar.",
      },
      {
        label: "Varsayılan politika",
        detail:
          "{0,05|policy} anlamlılık düzeyinde en fazla {1 puan|policy} doğruluk kaybına ({1.034|q4Data} soruda {10,3|q4Data} net soru) izin verir, en az {1,2 kat|policy} token hızı şartı arar ve yapılandırılmış tepe bellek tavanını {4 GB|policy} olarak belirler (ölçülen tepe bellekler bunun çok altında kalarak quantized adaylarda {1,56 ile 2,08 GB|speedData} ve f16'da {3,53 GB|speedData} düzeyindedir; hız ve bellek yalnızca yayına al ya da beklet sonucu üretir).",
      },
      {
        label: "Doğrulama",
        detail:
          "Repoya eklenmiş sql-under-compression çıktılarıyla ve çalışan servise q4_k_m bekletme kararını soran canlı bir Docker Compose CI kontrolüyle test edildi.",
      },
    ],
    results: [
      "q4_k_m kararı (beklet): {1.034|q4Data} Spider dev sorusunda f16'ya karşı {59 soru kaybedildi, 26 soru kazanıldı|q4Data} ({33|q4Data} net kayıp, {3,2 puan|q4Data}, {p = 0,00045|statsTests}); üretim {2,60 kat|speedData} daha hızlı çalışmasına ({7,86'ya karşı 20,45 token/s|speedData}) ve {2,03 GB|speedData} tepe bellekle {4 GB|policy} tavanının altında kalmasına rağmen {1 puanlık|policy} ({10,3|q4Data} soruluk) sınırı aşıyor.",
      "q8_0 ve q5_k_m kararları: q8_0 yayına alınıyor; q5_k_m ise farklı yanıt verilen {34|statsTests} soru içinde {1 puan|policy} düzeyinde bir gerileme gizlenebileceği için karar verilemez dönüyor.",
      "Yakalanabilir kayıp eşikleri: işaret testinin yakalayabildiği en küçük net kayıp q8_0, q5_k_m ve q4_k_m için sırasıyla {9, 14 ve 21 soru|statsTests}.",
      "Test paketi: CI'da {134 test|ci} geçiyor ({118 backend testi ve 16 frontend testi|ci}).",
    ],
    limits: [
      "Kapı, gözlenen kaybı izin verilen sınırla karşılaştırır; biçimsel bir non-inferiority testi değildir.",
      "Sürüm kaydı tek süreç için tek bir JSON dosyasında tutulur; kimlik doğrulama yoktur.",
    ],
    reproduceNote:
      "Bunun ardından uygulama localhost üzerinde çalışır. data/ klasöründeki dosyalar satır sonları dışında benchmark'ın sonuç dosyalarının birebir kopyasıdır.",
  },

  "how-many-questions": {
    question:
      "Bir değerlendirme (eval) setinin, örneğin 4-bit bir kopya gibi yeni bir model sürümünün eskisinden daha kötü yanıt verdiğini görebilmesi için kaç soruya ihtiyacı vardır?",
    answer:
      "Gerekli örneklem büyüklüğü iki büyüklüğe bağlıdır: yakalamak istediğiniz gerileme miktarı ve iki model sürümünün farklı yanıt verdiği soruların oranı. Kesin eşleştirilmiş işaret testi, sql-under-compression projesindeki küçük pilot çalıştırmanın 4-bit SQL gerilemesini neden kaçırdığını gösteriyor: şanssız değil, istatistiksel gücü ciddi biçimde yetersizdi; ayrıca normal yaklaşıklıklar küçük değerlendirmelerde gereken soru sayısını olduğundan düşük tahmin ediyor.",
    analysis: [
      {
        label: "İstatistiksel model",
        detail:
          "İki model de aynı soruları yanıtladığı için yalnızca fikir ayrılıkları (kayıp ve kazanç) bilgi taşır. Fikir ayrılığı sayısı binom dağılımına uyar; ayrılık koşulu altında bir sorunun kaybedilme olasılığı (ayrılık oranı + kayıp) bölü ayrılık oranının iki katıdır.",
      },
      {
        label: "Kesin hesaplama",
        detail:
          "Kesin binom ayrılık olasılıklarını tam sayı tabanlı iki yönlü işaret testi eşiklerine (varsayılan düzey {0,05|readme}) karşı toplar; yalnızca toplamı {1e-18|readme} altında kalan kuyruk terimlerini atar.",
      },
      {
        label: "Yuvarlama hassasiyeti",
        detail:
          "Oranları tek ondalığa yuvarlamanın örneklem planlarını kaydırmaması için tamamlanmış bir çalıştırmadan ham tam sayı değerlerini (kayıp, kazanç, toplam) doğrudan okuyan --from seçeneğini sunar.",
      },
      {
        label: "Doğrulama",
        detail:
          "{47 soruya|readme} kadar tüm olası sonuçların tam sayımıyla ({1e-12|readme} hata payı içinde), doğrudan işaret testi taramalarıyla ve sql-under-compression içindeki yayımlanmış her eşikle karşılaştırılarak doğrulandı.",
      },
    ],
    results: [
      "sql-under-compression üzerindeki test gücü ({1.034 soruda 85|readme} ayrılık, {59 soru kayıp, 26 kazanç|readme}, {3,2 puan|readme} kayıp): kaybı {%80|readme} güçle yakalamak için {668 soru|readme} gerekiyor; {200 soruluk|readme} bir çalıştırmanın şansı yalnızca {%26,9|readme}.",
      "Çalıştırma boyutuna göre güç eğrisi: {100 soruda|powerTests} {%11|powerTests} düzeyinden tüm {1.034|powerTests} soruda {%94|powerTests} düzeyine çıkıyor.",
      "Kesin hesap ve normal yaklaşıklık: normal yaklaşıklık planı {668|decisions} yerine {626 soru|decisions} olarak olduğundan küçük tahmin ediyor ({%7|decisions} eksik). Yuvarlanmış girdiler ({%8,2|readme}, {3,2 puan|readme}) planı {663 soruya|readme} ve {200|readme} sorudaki gücü {%27,1|readme} düzeyine kaydırıyor.",
      "Yakalanabilir en küçük kayıp ({%8,2|readme} ayrılık oranı ve {%80|readme} güçte): {200 soruda|readme} {5,8 puan|readme} ve {1.034|readme} soruda {2,6 puan|readme}. CI'da {132 test|ci} geçiyor.",
    ],
    limits: [
      "İki girdi de birer varsayımdır. Bir çalıştırmanın az önce ölçtüğü kaybı o çalıştırmanın kendi p-değerini açıklamak için kullanmak döngüsel olur. Bir plan, önem taşıyacak en küçük kaybı (örneğin bir sürümün izin verilen en büyük kaybını) temel almalıdır.",
      "Pilot çalıştırmadaki ayrılık oranı da kendi içinde belirsizdir. Aynı kayıp için daha yüksek ayrılık oranı daha fazla soru gerektirir; bu yüzden güvenli seçim pilot aralığının üst ucunu almaktır.",
      "Sorular bağımsız kabul edilir. Spider soruları {20 veritabanını|readme} paylaşır ve aynı veritabanındaki sorular birlikte başarısız olma eğilimindedir. Böyle durumlarda gerçek gürültü işaret testinin varsaydığından büyüktür ve bu aracın ürettiği plan gereğinden küçük kalır.",
      "Yalnızca kayıp sayılır. Test release-gate'teki gibi iki yönlüdür, ancak güç hesabı yalnızca kazanılandan fazla soru kaybeden çalıştırmaları sayar.",
      "Soruların {%80|readme} ve fazlası ayrıştığında bir soru eklemek gücü hafifçe düşürebilir ve daha küçük bir çalıştırma da hedefe ulaşabilir: {%95|readme} ayrılık ve {73 puan|readme} kayıpta araç {15 soru|readme} bildirirken {13|readme} soru zaten {%80|readme} güce ulaşır. {%80|readme} altında böyle bir duruma rastlanmadı.",
      "Çalıştırmalar {100.000 soruya|readme} kadar desteklenir; daha fazlasını gerektiren bir plan bunu açıkça bildirir. Ölçülen en yavaş plan {14 s|readme} sürdü.",
    ],
    reproduceNote:
      "Klonlayıp hiçbir şey kurmadan çalıştırabilirsiniz: araç yalnızca Python standart kütüphanesini kullanır. İlk komut yukarıdaki planı, üçüncüsü tam bir çalıştırmanın görebileceği en küçük kaybı yazdırır. Test araçları yalnızca kontroller için gerekir. CI ruff, strict modda mypy, vulture ve testleri çalıştırır.",
  },

  "table-aware-chunking": {
    question:
      "Aynı boyut bütçesi ve aynı embedding modeliyle, tabloları bütün bırakan bir chunker uzunluğa göre kesen bir chunker'a kıyasla bir sorunun kanıtını daha sık bulur mu?",
    answer:
      "Test edilen her iki chunk bütçesinde de sabit token pencerelerine karşı evet; çünkü düz uzunluk kesmeleri tablo satırlarını başlıklarından ve çevreleyen bağlamdan koparıyor. Özyinelemeli paragraf ve satır bölücüye karşı ise tablo duyarlı chunking yalnızca tabloların bölünmeye zorlandığı daha dar chunk bütçesinde belirgin biçimde öne geçiyor.",
    analysis: [
      {
        label: "Veri seti ve bölümler",
        detail:
          "{2.789|manifest} sayfa ve toplam {8.281|manifest} soru içeren FinQA finansal rapor derlemi ({6.251|manifest} eğitim, {883|manifest} geliştirme ve {380|manifest} test sayfası üzerinde {1.147|manifest} test sorusu).",
      },
      {
        label: "Kanıt dağılımı",
        detail:
          "Değerlendirilen {1.147|manifest} test sorusunun {706|manifest} tanesi yalnızca tablo kanıtı, {283|manifest} tanesi yalnızca metin kanıtı, {158|manifest} tanesi ise hem tablo hem metin kanıtı gerektiriyor.",
      },
      {
        label: "Chunker'lar ve bütçeler",
        detail:
          "Sabit token pencereleri, özyinelemeli paragraf/satır bölücü ve tabloları bütün tutan ya da başlıkları tam satır gruplarında tekrarlayan yapı duyarlı chunker, {128|cmp} ve {256|cmp} token bütçelerinde eşleştirilerek karşılaştırılıyor.",
      },
      {
        label: "Retrieval ve istatistikler",
        detail:
          "Tüm varyantlar {2.789|manifest} sayfanın tamamında multilingual-e5-small kullanıyor; eşleştirilmiş karşılaştırmalar ve sayfa kümeli bootstrap aralıklarıyla kanıt recall@5 üzerinden puanlanıyor. Önceden belirlenen karşılaştırmalar sonradan eklenen bağlam ön eki varyantından ayrı tutuluyor.",
      },
    ],
    results: [
      "Sabit token pencerelerine karşı ({1.147|cmp} FinQA test sorusunun tamamı): {256 token|cmp} bütçesinde {+9,3|cmp} recall@5 puanı ({%95 aralığı +5,7 ile +13,0 arası|cmp}) ve {128 token|cmp} bütçesinde {+11,7|cmp} puan ({+8,1 ile +15,3 arası|cmp}).",
      "Özyinelemeli bölücüye karşı: {256 token|cmp} bütçesinde ölçülebilir bir fark yok ({+1,2, aralık -0,6 ile +3,1 arası|cmp}), {128 token|cmp} bütçesinde ise belirgin bir {+3,3|cmp} puanlık kazanç ortaya çıkıyor.",
    ],
    limits: [
      "Tek alan (finansal raporlar), tek küçük embedding modeli ve yalnızca İngilizce.",
      "Yalnızca retrieval ölçüldü; dil modeli yanıtları puanlanmadı.",
    ],
    reproduceNote:
      "CPU üzerinde çalışır. Komut FinQA verisini indirip doğrular, chunk'lara ayırır, embedding üretir, arar, karşılaştırır ve tüm tabloları yazdırır. CI her push işleminde testleri ve küçük bir smoke çalıştırmasını koşturur.",
  },

  "gpu-fleet-scheduling": {
    question:
      "Eski ve yeni GPU'ları bir arada barındıran bir filoda, scheduler hangi işin hangi GPU tipinde en iyi çalıştığını bildiğinde işler ne kadar daha erken biter?",
    answer:
      "Benchmark GPU hızlanmaları varsayıldığında tip duyarlı yerleştirme ortalama iş bitirme süresini kabaca yarıya indiriyor; bu kazanç daha kısa kuyruklardan değil, işlerin daha hızlı boş GPU'lara yerleştirilmesinden geliyor. Trace'in kendi tekrarlanan işleri daha yeni bir GPU'da neredeyse hiç hızlanmadı. {%6,7|sensitivity} değeri, trace'in kendisinin ölçtüğü bir kazanç değil, her benchmark farkının uydurulan üssün hâlâ biraz üzerindeki {0,1|sensitivity} üssüne yükseltildiği karşılaştırmadır.",
    analysis: [
      {
        label: "Küme trace'i ve filo",
        detail:
          "Beş GPU tipine yayılan {6.742 GPU|fleet} içeren Alibaba PAI üretim trace'i; eşleştirilmiş seed'ler ve bootstrap aralıklarıyla iki günlük on ayrı pencere boyunca yeniden oynatıldı.",
      },
      {
        label: "Simülatör ve kuyruk kontrolleri",
        detail:
          "Kesirli GPU paylaşımını ve best-fit paketlemeyi modelleyen ayrık olay (discrete-event) simülatörü. Politika çalıştırmalarından önce kesin kuyruk teorisine karşı doğrulandı: M/M/1, M/M/c (Erlang C), M/D/1 (Pollaczek-Khinchine) ve Little yasası.",
      },
      {
        label: "Mekanizma kontrolü",
        detail:
          "Trace'in kendi yükünde ortalama kuyruk beklemesi her iki scheduler için de bir saniyenin altında kalıyor; bu da bitirme süresindeki herhangi bir tasarrufun kuyruklardan değil GPU hız farklarından geldiğini doğruluyor.",
      },
      {
        label: "Ampirik kalibrasyon",
        detail:
          "Benchmark hız tablosu, trace içinde birden fazla GPU tipinde çalışmış tekrarlı işlerle (aynı PAI grup etiketi ve GPU isteğiyle eşleştirilerek) çapraz kontrol edildi; ardından hız farkı ölçekleme üssü sıfırdan benchmark farklarının karesine kadar tarandı.",
      },
    ],
    results: [
      "Benchmark hız varsayımları: ortalama iş bitirme süresi {%53|main} azalıyor ({%95 GA %52 ile %54 arası|main}), {83,3 dakikadan 39,3 dakikaya|main} inerek eşleştirilmiş {10 seed'in 10'unda|main} kazanıyor; tüm hız farklarını yarıya indirmek bile {%30,5|sensitivity} kazanç sağlıyor.",
      "Ampirik trace kalibrasyonu: hem K80 sınıfı hem P100 GPU'larda çalışan {9.241 iş|calibration} boyunca medyan çalıştırma eski GPU'da benchmark'ların öngördüğü {3,10|calibration} kat yerine yalnızca {1,01 kat|calibration} uzun sürdü.",
      "Gerçekçi ölçeklenmiş kazanç: hız farklarını {0,1|sensitivity} üssüne indirmek (ki tekrarlı işlerin gösterdiğinden hâlâ biraz yüksek) scheduling kazancını {%6,7|sensitivity} düzeyine çekiyor.",
      "Kuyruk teorisi doğrulaması: kesin M/M/1, M/M/c ve M/D/1 teorisine karşı {5 senaryonun|validation} tamamı bir standart hata içinde kaldı.",
    ],
    limits: [
      "Trace bir işin başka bir GPU'da ne kadar hızlı çalışacağını söylemediği için hız tablosu benchmark'lardan geliyor. Bunu trace ile kontrol ettim: iki veya daha fazla GPU tipinde çalışan {11.519 tekrarlı işin|calibration} çalışma sürelerine uydurulduğunda hız farkı üssü {-0,12|calibration}, tek görevli ve tek örnekli uzun çalıştırmalarda ise {+0,05|calibration} ({%95 GA +0,02 ile +0,09 arası|calibration}) çıkıyor. Bu işlerin daha hızlı GPU'larda neden neredeyse hiç hızlanmadığı açık bir soru; ayrıca aynı işin farklı tiplerdeki çalıştırmaları birebir aynı girdilere sahip olmayabilir.",
      "Ağ topolojisi ve aynı GPU'yu paylaşan işler arasındaki girişim (interference) modellenmedi.",
    ],
    reproduceNote:
      "İndirilen trace dosyası yayımlanan sağlama toplamlarıyla (checksum) doğrulanır. CI testleri çalıştırır, README tablolarının sonuç dosyalarıyla uyuştuğunu denetler, her deneyi repoya ekli altı saatlik trace örneğinde koşturur ve kalibrasyonu yine ekli tekrarlı iş örneğinde çalıştırır.",
  },

  "spec-decode-under-load": {
    question:
      "Speculative decoding, taslak token'ları kontrol etmenin neredeyse bedava olduğu boş bir GPU'da tek bir isteği hızlandırır. Eşzamanlı vLLM yükü altında ise reddedilen tahminler diğer isteklerin hesaplama gücünü harcar: her drafter hangi eşzamanlılık düzeyinde kazanç sağlamayı bırakır ve spekülasyon greedy yanıtları değiştirir mi?",
    answer:
      "Hafif, tek katmanlı EAGLE-3 taslakları tek akışlı işlem hızını ikiye katlıyor ve yüksek eşzamanlı yüklerin içine kadar referanstan hızlı kalıyor; taslak uzunluğunu kısaltmak ise başa baş noktasını daha da ileri taşıyor. Prompt n-gram araması düşük eşzamanlılıkta avantajını kaybediyor; bağımsız bir Qwen3-0.6B draft modeli ise yüksek kabul oranına rağmen ek taslak geçişleri gecikmeyi şişirdiği için her yük düzeyinde yavaşlatıyor. Batch-invariant zamanlama açıldığında EAGLE-3, greedy referans yanıtlarını token token birebir üretiyor.",
    analysis: [
      {
        label: "Modeller ve drafter'lar",
        detail:
          "vLLM 0.33.0 ile tek bir NVIDIA A100-SXM4-40GB üzerinde BF16 ve resmi W8A16 FP8 formatlarında Qwen3-8B ({82 çalıştırma|summary}, {0|tables} başarısız istek); prompt n-gram araması, bağımsız Qwen3-0.6B ve RedHatAI'ın tek katmanlı EAGLE-3 başlığı {1, 3 ve 5|tables} taslak uzunluklarında karşılaştırıldı.",
      },
      {
        label: "İş yükleri ve yük taraması",
        detail:
          "İki zıt iş yükü (Spider geliştirme setinin {1.034|tables} SQL prompt'unun tamamı ve {80|tables} MT-Bench ilk turu), prefix caching kapalı ve greedy kod çözmeyle dört kapalı döngü eşzamanlılık düzeyinde (aynı anda {1, 8, 32 ve 128|tables} istek) test edildi.",
      },
      {
        label: "Telemetri ve kayıpsızlık",
        detail:
          "Konum bazlı taslak kabul oranları vLLM /metrics çıktısından kaydedildi ve istemciye akan chunk'larla çapraz kontrol edildi. Greedy token bazlı kayıpsızlık ve SQL çalıştırma doğruluğu hem VLLM_BATCH_INVARIANT=1 açık hem kapalı olarak denetlendi; ayrıca A100 saati başına {0,816 USD|tables} üzerinden servis maliyeti hesaplandı.",
      },
    ],
    results: [
      "MT-Bench üzerinde BF16 EAGLE-3: aynı anda {1|tables} istekte {154 token/s|tables} ({2,03 kat|tables}) ve {32|tables} istekte {3.007 token/s|tables} ({1,59 kat|tables}); yaklaşık {112|tables} istek civarında referansın altına düşüyor ({128|tables} istekte {0,94 kat|tables}). Taslak uzunluğunu {1|tables} token'a indirmek {128|tables} istekte hâlâ kazandırıyor ({5.011'e karşı 4.722 token/s|tables}, {1,06 kat|tables}, milyon çıktı token'ı başına {0,045 USD|tables}).",
      "FP8 + EAGLE-3: aynı anda {1|tables} istekte {221 token/s|tables} hızına ulaşıyor ({4 ms|tables} medyan TPOT, tek başına FP8'e göre {1,88 kat|tables} ve BF16'ya göre {221'e karşı 76 token/s|tables}); avantaj yaklaşık {50|tables} istekte bitiyor (Spider'da {28|tables}).",
      "Diğer drafter'lar: prompt n-gram araması aynı anda {6 ile 18|tables} istek arasında referansın altına düşüyor ({128|tables} istekte {0,46 kat|tables}); bağımsız Qwen3-0.6B en yüksek kabul oranına ulaşmasına rağmen (Spider'da {3,22 token/adım|tables}) üç taslak geçişi medyan TTFT'yi {30 ms'den 130 ms'ye|tables} çıkardığı için her yükte {0,39 ile 0,94 kat|tables} aralığında kalıyor.",
      "Kayıpsızlık ve telemetri kontrolü: VLLM_BATCH_INVARIANT=1 açıkken EAGLE-3, aynı anda hem {8 hem 128|tables} istekte {1.034 Spider sorusunun 1.034'ünde|tables} referansla birebir örtüşüyor ({8|tables} istekte {1,56 kat|tables} hızlanma). Puanlanan {45|tables} Spider çalıştırması boyunca SQL doğruluğu {%67,8 ile %68,9|tables} arasında kaldı (tüm eşleştirilmiş işaret testlerinde {p >= 0,180|tables}); batch-invariant olmayan {1.192|tables} ayrışmanın her birinde iki rakip token da ilk {20|tables} içinde kaldı ({499|tables} tanesinde logprob farkı {0,01|tables} altında, medyan {0,1250|tables}) ve istemci chunk çıktıları motor metrikleriyle eşleşti (yük {1|tables} düzeyinde EAGLE-3 için {2,30 ve 2,29|tables}, n-gram için {1,16 ve 1,16|tables}).",
    ],
    limits: [
      "Tek GPU (NVIDIA A100-SXM4-40GB, sm_80), tek model ailesi (Qwen3-8B) ve vLLM 0.33.0. Yerel FP8 Tensor Core'lara sahip Hopper veya Blackwell GPU'larda yüksek eşzamanlı FP8 prefill, Ampere'in yalnızca ağırlık tabanlı W8A16 Marlin yolundan daha ileri ölçeklenir.",
      "Yalnızca greedy kod çözme ve MT-Bench'te yalnızca ilk turlar test edildi; sıfır olmayan sıcaklıkla örnekleme kabul oranlarını değiştirir, prefix caching açık çok turlu sohbetler de prefill maliyetini etkiler.",
    ],
    reproduceNote:
      "Test paketi ve sahte motorla (mock-engine) kuru çalıştırma GPU gerektirmez ve her push işleminde CI'da çalışır. Repoya ekli {82|summary} A100 çalıştırma dosyasından tabloları ve SVG grafikleri yeniden üretmek CPU'da birkaç saniye sürer; tam GPU kampanya betikleri run/ klasöründedir.",
  },

  "int4-gemv-cuda": {
    question:
      "Tek token'lık LLM decode işlemi her katman ağırlığını tek bir çarpma-toplama için yalnızca bir kez okur; bu yüzden tamamen bellek bant genişliğine bağımlıdır. Özel yazılmış bir CUDA 4-bit ağırlık GEMV kernel'ı Turing, Ampere ve Blackwell GPU'larda DRAM tavanına ne kadar yaklaşabilir?",
    answer:
      "4-bit register açma (unpacking) işlemini doğrudan nokta çarpımının içine kaynaştırmak (fusing) ham DRAM okuma tavanına yaklaşıyor ve tekli batch'te Blackwell ile Turing GPU'larda fp16 cuBLAS'ı kabaca üç kat geçiyor; buna karşılık cuBLAS öncesi fp16'ya dequantize etmek ek bellek trafiği yüzünden ağır biçimde geride kalıyor. float32 içinde biriktirme yapmak, PyTorch'un bfloat16 tinygemm performansını yakalarken en kötü durum sayısal hatasını bir mertebe düşürüyor ve Tensor Core'lar FP32 çekirdeklerini geçene kadar küçük batch'lerde fp16 cuBLAS'ın önünde kalıyor.",
    analysis: [
      {
        label: "Format ve kernel",
        detail:
          "Simetrik grup bazlı 4-bit ağırlıklar (float16 ölçeklerle grup boyutu {128|blackwell}, ağırlık başına {4,125 bit|blackwell}): 128-bit birleşik (coalesced) yüklemeler sekiz nibble'ı float32 mantissa bit işlemleriyle doğrudan register içinde açıyor ve dequantize edilmiş ağırlıkları DRAM'e yazmadan warp'lar boyunca indirgiyor.",
      },
      {
        label: "Donanım ve matris boyutları",
        detail:
          "7B ve 70B katman boyutlarında {1 ile 32|blackwell} arası batch büyüklükleriyle 1 Hz sıcaklık ve güç telemetrisi altında üç GPU mimarisinde test edildi: Blackwell sm_120 (RTX PRO 6000 Server, {96 GB|blackwell} GDDR7), Turing sm_75 (Tesla T4) ve Ampere sm_86 (RTX 3050 Laptop).",
      },
      {
        label: "Soğuk L2 zamanlaması",
        detail:
          "Her çağrının gerçekten DRAM'den okuma yapması için Blackwell'in {128 MB|blackwell} L2 cache'ini aşacak şekilde {12 ile 47|blackwell} farklı ağırlık kopyası arasında dönen CUDA-graph tekrarları (boyut ve batch başına {50|blackwell} tekrar).",
      },
      {
        label: "Doğruluk ve derleyici",
        detail:
          "Hizalı, şablon dışı batch {3|blackwell} ve çok dilimli batch {40|blackwell} boyutlarında kesin float64 referans çarpımlarına karşı doğrulandı; CI, sm_75, sm_80 ve sm_90 için nvcc 12.8 ve nvcc 13.5 ile register spill kontrolleriyle derleme yapıyor.",
      },
    ],
    results: [
      "Blackwell (RTX PRO 6000, {1.598 GB/s|blackwell} tepe, {1.530 GB/s|blackwell} düz okuma tavanı): batch {1|blackwell} düzeyinde {1.030 ile 1.289 GB/s|blackwell} etkin DRAM bant genişliği ({1.301 ile 1.435 GB/s|blackwell} düzeyindeki fp16 cuBLAS'a karşı {2,91 ile 3,57 kat|blackwell} duvar saati gecikme hızlanması; 4-bit neredeyse {4 kat|blackwell} daha az bayt okuduğu için medyan süreyi alt uçta {63,3 µs'den 21,7 µs'ye|blackwell} ve {8192 × 8192|blackwell} üzerinde {95,9 µs'den 26,9 µs'ye|blackwell} indirir), batch {8|blackwell} düzeyinde {1,28 ile 1,53 kat|blackwell} önde kalıyor ({20,1 ve 25,7 µs|blackwell} ile {64,3 ve 98,3 µs|blackwell}); zamanlanan {96|blackwell} yapılandırmada ({28 ile 48 C|blackwell}) p10 ile p90 yayılımı {%5,9|blackwell} altında.",
      "PyTorch tinygemm karşısında sayısal doğruluk: bfloat16 tinygemm işlem hızını yakalarken ({1.018 ile 1.347 GB/s|blackwell}) float64'e göre en kötü durum göreli hatasını {9,9 kat|blackwell} düşürüyor ({2,16e-04 ve 2,14e-03|blackwell}).",
      "Turing (Tesla T4, {320 GB/s|t4} tepe, {269 GB/s|t4} düz okuma, {48 ile 62 C|t4}): {182 ile 199 GB/s|t4} medyan ({253 ile 259 GB/s|t4} düzeyindeki fp16 cuBLAS'tan {2,78 ile 2,99 kat|t4} hızlı, {125,6 ve 348,6 µs|t4} ile {173,7 ve 519,2 µs|t4}; {70 W|t4} kart güç sınırına takılmadan önce en hızlı tekrarlarda {259 GB/s|t4}), oysa önce dequantize edip sonra cuBLAS çağıran basit yol {19 ile 20 GB/s|t4} düzeyine düşüyor ({0,29 ile 0,30 kat|t4}: {1.790,2 ve 519,2 µs|t4} ile {438,2 ve 132,7 µs|t4}).",
      "Ampere dizüstü (RTX 3050, {176 GB/s|laptop} teorik tepe, düz okuma kernel'ı medyan {167 GB/s|laptop} ve en iyi {168 GB/s|laptop}): birleştirilmiş kernel batch {1|laptop} düzeyinde medyanda {63 ile 107 GB/s|laptop} verirken her boyutun kısıtlanmamış en hızlı tek tekrarı {155 ile 169 GB/s|laptop} değerine ulaştı (anlık tepe, sürekli düz okuma medyanının hafif üzerinde ve {176 GB/s|laptop} DRAM tavanının altında), zira {65 ile 88 C|laptop} termal kısıtlama yayılımı {%113|laptop} düzeyine kadar genişletti.",
      "Doğrulama: Blackwell ve Ampere üzerinde {144|blackwell} doğruluk kontrolü (T4 üzerinde {112|t4}) geçti; CI'da {0|ci} register spill görüldü.",
    ],
    limits: [
      "Kernel, Tensor Core'lar yerine FP32 CUDA çekirdeklerini kullanıyor: batch boyutu Blackwell'de {8|blackwell} (T4'te {4|t4}) üzerine çıkınca Tensor Core destekli fp16 cuBLAS öne geçiyor (batch {16|blackwell} düzeyinde {0,50 ile 0,69 kat|blackwell}: {4096 × 4096|blackwell} üzerinde {51,6 ve 25,9 µs|blackwell} ile {8192 × 8192|blackwell} üzerinde {142,1 ve 98,3 µs|blackwell}); o noktada Marlin gibi bir Tensor Core W4A16 kernel'ı gerekiyor.",
      "Katmanlar sentetik normal dağılımlı ağırlıklarla izole biçimde zamanlandı: kernel hızı yalnızca tensör boyutuna ve bellek trafiğine bağlıdır, oysa gerçek LLM aykırı (outlier) kanalları model kalitesini korumak için aktivasyon duyarlı ölçekleme gerektirir.",
    ],
    reproduceNote:
      "Birim testleri, CPU kuru çalıştırma boru hattı ile nvcc 12.8 ve nvcc 13.5 register ve spill kontrolleri GPU olmadan GitHub Actions'ta çalışır; bağımsız Colab defterleri T4 ve Blackwell çalıştırmalarını uçtan uca tekrarlar.",
  },
};
