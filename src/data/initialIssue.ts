import { MagazineArticle, MagazineIssue, WorkflowCandidate } from '../types/magazine';

const ARTICLES: MagazineArticle[] = [
  {
    id: 'art-01',
    pageNumber: 1,
    title: 'Munzur Semalarında Otonom Kanatlar: Erzincan BİLSEM ve Fen Lisesi TEKNOFEST Finalinde',
    subtitle: 'Tarım ve afet gözlemi için geliştirilen yerli otonom İHA prototipi bölge birinciliğini kazandı',
    category: 'Bilim ve Teknoloji',
    priorityTier: 1,
    schoolName: 'Erzincan BİLSEM & Erzincan Fen Lisesi',
    district: 'Merkez',
    eventDate: '18 Kasım 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    imageUrl: '/src/assets/images/feature_robotics_teknofest_1796914234892.jpg',
    svgMotif: 'robotics',
    figureCaption: 'Resim 1 — Erzincan BİLSEM STEM laboratuvarında uçuş kontrol kartı kalibrasyonu yapan öğrenci takımı.',
    pullQuote: '“Kendi yazılımını yazdığımız insansız hava aracının Munzur eteklerindeki test uçuşunda hedefi milimetrik tespit etmesi, altı aylık emeğimizin en gurur verici anıydı.”',
    bodyParagraphs: [
      'Erzincan Bilim ve Sanat Merkezi (BİLSEM) ile Erzincan Fen Lisesi öğrencilerinin ortaklaşa kurduğu “Fırat-Aero” takımı, Eylül ayından bu yana sürdürdüğü otonom insansız hava aracı geliştirme çalışmalarını başarıyla tamamladı. Tamamı öğrenciler tarafından tasarlanan karbon-kompozit gövdeli araç, yüksek irtifa rüzgârlarına karşı denge sağlayan özgün PID kontrol algoritmasıyla dikkat çekti.',
      'Proje, özellikle dağlık Erzincan coğrafyasında olası doğal afetlerde erişilemeyen vadilerin hızlı taranması ve yüksek rakımlı tarım arazilerinde bitki sağlığının multispektral kameralarla izlenmesi amacıyla geliştirildi. Bölge değerlendirmesinde 140 proje arasından ilk üçe girerek ulusal finale davet alan ekip, teknik jüri sunumundan tam puan aldı.'
    ],
    highlights: [
      '6 lise öğrencisinin 14 haftalık ortak mühendislik çalışması',
      'Tamamen açık kaynaklı görüntü işleme ve rota planlama yazılımı',
      'Bölge değerlendirmesinde 96/100 jüri teknik puanı'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Öğrenci liderliğinde özgün mühendislik üretimi; protokol dışı, yüksek pedagojik değer.',
      agentBApproved: true,
      agentBNote: 'Manşet görseli güçlü, ulusal yarışma derecesi taşıyor. Sayfa 1 önceliği uygun.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 1 manşet haberi olarak yerleştirildi.'
    }
  },
  {
    id: 'art-02',
    pageNumber: 2,
    title: 'Bakırın Hafızası, Munzur’un Rengi: Genç Sanatçılardan Karma El Sanatları Sergisi',
    subtitle: 'Erzincan’ın asırlık bakır işleme geleneği lise öğrencilerinin çağdaş yorumlarıyla yeniden hayat buldu',
    category: 'Sanat ve Tasarım',
    priorityTier: 1,
    schoolName: 'Erzincan Güzel Sanatlar Lisesi',
    district: 'Merkez',
    eventDate: '27 Ekim 2026',
    sourceUrl: 'https://erzincangsl.meb.gov.tr',
    imageUrl: '/src/assets/images/feature_art_copper_studio_1796914235440.jpg',
    svgMotif: 'copper',
    figureCaption: 'Resim 2 — Güzel Sanatlar Lisesi atölyesinde bakır kabartma ve botanik suluboya çalışan öğrenciler.',
    pullQuote: '“Bakıra çekiçle vurduğumuz her motifte şehrimizin zanaat mirasını kendi kuşağımızın çizgisiyle buluşturduk.”',
    bodyParagraphs: [
      'Erzincan Güzel Sanatlar Lisesi Resim ve Geleneksel El Sanatları bölümü öğrencileri, Ekim ayı boyunca yerel bakır ustalarıyla yürüttükleri atölye çalışmalarının meyvelerini şehir kültür merkezinde sergiledi. Sergide 38 adet el dövmesi bakır rölyef levha ile Munzur Vadisi’nin endemik çiçeklerini konu alan 42 suluboya tablo sanatseverlerin beğenisine sunuldu.',
      'Öğrenciler, geleneksel geometrik Anadolu motiflerini modern kompozisyonlarla harmanlayarak kültürel mirasın yalnızca korunacak bir hatıra değil, yaşayan bir üretim alanı olduğunu gösterdi. Sergi kapsamında ilkokul öğrencilerine yönelik ücretsiz baskı resim atölyeleri de düzenlendi.'
    ],
    highlights: [
      '80 özgün öğrenci eseri ile 10 gün açık kalan il sergisi',
      'Bakır kabartma ve botanik illüstrasyon tekniklerinin birleşimi',
      'Ziyaretçi ilkokul öğrencilerine uygulamalı sanat atölyesi'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Yerel zanaatla öğrenci sanat üretimini birleştiren nitelikli faaliyet.',
      agentBApproved: true,
      agentBNote: 'Sanatsal derinliği ve görsel niteliği derginin ilk sayfaları için ideal.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 2 özel dosyası olarak seçildi.'
    }
  },
  {
    id: 'art-03',
    pageNumber: 3,
    title: 'Güneşten Temiz Suya: TÜBİTAK 2204-A’da Çevre Dostu Arıtma Başarısı',
    subtitle: 'Fotokatalitik güneş enerjisiyle ağır metal arıtan öğrenci projesi bölge finallerine yükseldi',
    category: 'Bilim ve Teknoloji',
    priorityTier: 1,
    schoolName: 'Erzincan Anadolu Lisesi',
    district: 'Merkez',
    eventDate: '04 Aralık 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    imageUrl: '/src/assets/images/feature_science_tubitak_1796914235509.jpg',
    svgMotif: 'science',
    figureCaption: 'Resim 3 — Kimya ve yenilenebilir enerji düzeneğini bilim fuarında tanıtan öğrenci araştırmacılar.',
    pullQuote: '“Elektrik şebekesine ihtiyaç duymadan yalnızca güneş ışığıyla kirli suyu içilebilir standartlara yaklaştırmayı başardık.”',
    bodyParagraphs: [
      'Erzincan Anadolu Lisesi 11. sınıf öğrencileri, kimya ve çevre bilimleri alanında hazırladıkları “Güneş Işığıyla Aktifleşen Biyo-Kompozit Membran” projesiyle dikkatleri üzerine çekti. Laboratuvar ölçekli prototip, doğal kil mineralleriyle güçlendirilmiş titanyum dioksit kaplamalar kullanarak sudaki organik kirleticileri yüzde 92 oranında ayrıştırabiliyor.',
      'Üç aylık deney sürecinde 45 farklı numune üzerinde spektrofotometrik ölçümler gerçekleştiren genç araştırmacılar, kırsal yerleşimlerde düşük maliyetli temiz su erişimi için uygulanabilir bir model ortaya koydu.'
    ],
    highlights: [
      '45 laboratuvar deneyi ile doğrulanmış %92 arıtma verimliliği',
      'Düşük maliyetli, şebekeden bağımsız güneş enerjili sistem',
      'TÜBİTAK 2204-A Bölge Sergisi davet hakkı'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Özgün bilimsel metodoloji ve sürdürülebilirlik odağı taşıyor.',
      agentBApproved: true,
      agentBNote: 'Deneysel veri sunumu güçlü, ilk 5 sayfada yer almalı.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 3 bilim manşeti olarak onaylandı.'
    }
  },
  {
    id: 'art-04',
    pageNumber: 4,
    title: 'Anadolu’nun Teli ve Sesi: Gençlik Bağlama Orkestrasından Unutulmaz Konser',
    subtitle: '42 öğrenciden oluşan okul korosu ve bağlama topluluğu Erzincan türkülerini çok sesli yorumladı',
    category: 'Kültür ve Edebiyat',
    priorityTier: 1,
    schoolName: 'Erzincan Sosyal Bilimler Lisesi',
    district: 'Merkez',
    eventDate: '12 Kasım 2026',
    sourceUrl: 'https://erzincansbl.meb.gov.tr',
    imageUrl: '/src/assets/images/feature_folk_music_stage_1796914235870.jpg',
    svgMotif: 'music',
    figureCaption: 'Resim 4 — Sosyal Bilimler Lisesi konferans salonunda sahne alan genç bağlama icracıları ve koro.',
    pullQuote: '“Her bir türkünün hikâyesini araştırıp notaya döktük; sahnede sadece çalmadık, Erzincan’ın sözlü tarihini anlattık.”',
    bodyParagraphs: [
      'Erzincan Sosyal Bilimler Lisesi Müzik Kulübü tarafından dönem başında kurulan 42 kişilik Gençlik Bağlama Orkestrası ve Türk Halk Müziği Korosu, ilk büyük konserini Kasım ayında gerçekleştirdi. Programda Erzincan, Kemaliye ve Tercan yöresine ait unutulmaya yüz tutmuş ezgiler çok sesli düzenlemelerle seslendirildi.',
      'Konser öncesinde öğrenciler tarafından hazırlanan kısa belgesel anlatımlarda türkülerin derlenme öyküleri izleyiciyle paylaşıldı. Etkinlikten elde edilen gönüllü kitap bağışları köy okullarının müzik ve edebiyat kitaplıklarına gönderildi.'
    ],
    highlights: [
      '14 farklı yöre ezgisinin öğrenci aranjmanıyla çok sesli icrası',
      '42 korist ve enstrümanist öğrencinin sahne performansı',
      'Konser kapsamında köy okullarına 320 kitap bağışı'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Kültürel aktarım, sahne sanatı ve sosyal dayanışmayı birleştiriyor.',
      agentBApproved: true,
      agentBNote: 'Sahne atmosferi yüksek editoryal değer taşıyor.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 4 kültür-sanat dosyasına alındı.'
    }
  },
  {
    id: 'art-05',
    pageNumber: 5,
    title: 'Kelimelerin Gücüyle: Liseler Arası Münazara ve Edebiyat Sempozyumu',
    subtitle: '18 okuldan 72 öğrenci yapay zekâ etiği, çevre hukuku ve çağdaş Türk edebiyatını tartıştı',
    category: 'Kültür ve Edebiyat',
    priorityTier: 1,
    schoolName: 'Nevzat Ayaz Fen Lisesi',
    district: 'Merkez',
    eventDate: '21 Kasım 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    imageUrl: '/src/assets/images/feature_reading_debate_1796914236097.jpg',
    svgMotif: 'literature',
    figureCaption: 'Resim 5 — Sempozyum öncesi kütüphane masasında argüman hazırlığı yapan münazara takımları.',
    pullQuote: '“Karşıt görüşü dinleyebilmek, kendi tezini savunmaktan daha büyük bir entelektüel olgunluk gerektiriyor.”',
    bodyParagraphs: [
      'Nevzat Ayaz Fen Lisesi ev sahipliğinde düzenlenen Doğu Anadolu Liseler Arası Münazara ve Edebiyat Okumaları Şöleni, üç gün boyunca eleştirel düşünme ve hitabet yarışmalarına sahne oldu. Parlamenter münazara formatında yarışan takımlar, dijital çağda okuma kültürü ve ekolojik adalet başlıklarında tezler sundu.',
      'Sempozyumun ikinci bölümünde öğrenciler kendi kaleme aldıkları deneme ve öykü metinlerini edebiyat öğretmenleriyle değerlendirme fırsatı buldu. Seçilen metinler okulun dijital kültür bülteninde yayımlandı.'
    ],
    highlights: [
      '18 farklı ortaöğretim kurumundan 72 konuşmacı öğrenci',
      '5 tur boyunca süren parlamenter münazara karşılaşmaları',
      'Öğrenci denemelerinden oluşan 60 sayfalık dijital seçki'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Eleştirel düşünce ve ifade becerisi odaklı yüksek nitelikli etkinlik.',
      agentBApproved: true,
      agentBNote: 'İl geneli katılımı yüksek, manşet bölümünde yer almalı.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 5’e yerleştirildi.'
    }
  },
  {
    id: 'art-06',
    pageNumber: 6,
    title: 'Hedef On İkiden: Erzincan Spor Lisesi Dart ve Atletizmde Bölge Zirvesinde',
    subtitle: 'Gençler A kategorisinde ilimizi temsil eden okul takımları Türkiye finallerine bilet aldı',
    category: 'Spor ve Başarı',
    priorityTier: 1,
    schoolName: 'Erzincan Spor Lisesi',
    district: 'Merkez',
    eventDate: '02 Aralık 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    imageUrl: '/src/assets/images/page_sports_athletics_1796918463886.jpg',
    svgMotif: 'sports',
    figureCaption: 'Fotoğraf 6 — Erzincan Spor Lisesi öğrencileri grup müsabakaları parkurunda.',
    pullQuote: '“Disiplinli antrenman ve takım ruhu sayesinde son setteki baskıyı başarıyla yönettik.”',
    bodyParagraphs: [
      'Okul Sporları 2026–2027 sezonu grup müsabakalarında mücadele eden Erzincan Spor Lisesi Dart ve Kros Atletizm ekipleri, üstün bir performans sergileyerek bölge birinciliği kupasını şehrimize kazandırdı. Kız ve erkek takımları, 14 ilden gelen rakiplerini geride bırakarak Türkiye Şampiyonası finallerine adını yazdırdı.',
      'Öğrencilerin antrenman programlarını akademik ders saatleriyle dengeli biçimde yürüten beden eğitimi zümresi, genç sporcuların zihinsel dayanıklılık ve fair-play değerleriyle örnek teşkil ettiğini vurguladı.'
    ],
    highlights: [
      '14 il arasında Dart Gençler Kız ve Erkek grup birinciliği',
      '3000 metre kros branşında bireysel altın ve gümüş madalya',
      'Türkiye finallerine 9 sporcu ile katılım hakkı'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Doğrudan öğrenci spor başarısı ve fair-play örneği.',
      agentBApproved: true,
      agentBNote: 'Bölge şampiyonluğu derecesi yüksek öncelik gerektiriyor.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 6’ya alındı.'
    }
  },
  {
    id: 'art-07',
    pageNumber: 7,
    title: 'Karasu Kanyonu’nun Sessiz Mirası: Endemik Bitki Herbaryumu ve Doğa Fotoğrafçılığı',
    subtitle: 'Kemaliyeli öğrenciler dört mevsimlik arazi gözlemlerini bilimsel bitki atlasına dönüştürdü',
    category: 'Doğa ve Çevre',
    priorityTier: 1,
    schoolName: 'Kemaliye Hacı Ali Akın ÇPAL',
    district: 'Kemaliye',
    eventDate: '19 Ekim 2026',
    sourceUrl: 'https://kemaliye.meb.gov.tr',
    imageUrl: '/src/assets/images/page_nature_botany_1796918464879.jpg',
    svgMotif: 'botanical',
    figureCaption: 'Fotoğraf 7 — Kemaliyeli öğrenciler Karanlık Kanyon çevresinde bitki gözlemi yaparken.',
    pullQuote: '“Her gün önünden geçtiğimiz kayalıklarda yalnızca bu vadiye özgü 20’den fazla bitki türü olduğunu görmek bakış açımızı değiştirdi.”',
    bodyParagraphs: [
      'Kemaliye Hacı Ali Akın Çok Programlı Anadolu Lisesi Biyoloji ve Fotoğrafçılık Kulübü öğrencileri, Eylül ve Ekim aylarında Karanlık Kanyon çevresinde yürüttükleri doğa gözlemlerini bilimsel bir herbaryum sergisine dönüştürdü. Doğaya zarar vermeden yalnızca kurutulmuş döküntü örnekler ve yüksek çözünürlüklü makro fotoğraflar kullanan ekip, 34 endemik türü katalogladı.',
      'Hazırlanan iki dilli tanıtım kartları ilçe halk kütüphanesinde sergilenirken, dijital flora haritası da öğrencilerin çevre bilinci eğitimlerinde kaynak materyal olarak kullanılmaya başlandı.'
    ],
    highlights: [
      '34 endemik bitki türünün GPS koordinatlı fotoğraf arşivi',
      'Doğaya zarar vermeyen “gözlem ve makro çekim” yöntemi',
      'İlçe merkezinde 2 haftalık açık doğa atlası sergisi'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Yerel ekolojiyi bilimsel yöntemle inceleyen özgün öğrenci çalışması.',
      agentBApproved: true,
      agentBNote: 'İlçe okullarından çıkan en güçlü tematik proje.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 7’ye yerleştirildi.'
    }
  },
  {
    id: 'art-08',
    pageNumber: 8,
    title: 'Okulda Sıfır Atık Döngüsü: Akıllı Kompost ve Yağmur Suyu Hasadı Sistemi',
    subtitle: 'Meslek lisesi öğrencileri okul bahçesi sulaması için sensör kontrollü yeşil dönüşüm istasyonu kurdu',
    category: 'Bilim ve Teknoloji',
    priorityTier: 1,
    schoolName: 'Erzincan Mesleki ve Teknik Anadolu Lisesi',
    district: 'Merkez',
    eventDate: '09 Kasım 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'robotics',
    figureCaption: 'Çizim 8 — Nem ve sıcaklık sensörlü biyolojik kompost reaktörü şeması.',
    pullQuote: '“Yemekhaneden çıkan organik atıkları çöpe atmak yerine 21 günde okul seramız için organik gübreye dönüştürüyoruz.”',
    bodyParagraphs: [
      'Erzincan Mesleki ve Teknik Anadolu Lisesi Elektrik-Elektronik ve Tarım Teknolojileri alanı öğrencileri, kendi atölyelerinde güneş enerjisiyle çalışan otomatik bir kompost ünitesi imal etti. Sistem, iç haznedeki nem ve oksijen seviyesini mikrodenetleyici ile ölçerek karıştırma motorunu yalnızca ihtiyaç anında devreye alıyor.',
      'Okul çatısından toplanan yağmur sularıyla entegre çalışan damla sulama hattı sayesinde okul bahçesindeki 120 fidanın yaz-sonbahar bakımı şebeke suyu kullanılmadan sağlandı.'
    ],
    highlights: [
      'Aylık 180 kg organik okul mutfağı atığının geri kazanımı',
      'Güneş panelli sensör otomasyonu ve düşük enerji tüketimi',
      'Okul bahçesindeki 120 fidan için yağmur suyu depolama'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Mesleki eğitimi doğrudan ekolojik üretime bağlayan somut çıktı.',
      agentBApproved: true,
      agentBNote: 'Uygulanabilirliği yüksek ve örnek gösterilebilir proje.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 8’e yerleştirildi.'
    }
  },
  {
    id: 'art-09',
    pageNumber: 9,
    title: 'Dumanlı Yaylası’ndan Yıldızlara: Refahiye’de Sonbahar Gökyüzü Gözlem Gecesi',
    subtitle: 'Işık kirliliğinden uzak 2000 rakımda teleskoplarla gezegen ve derin uzay gözlemi yapıldı',
    category: 'Bilim ve Teknoloji',
    priorityTier: 1,
    schoolName: 'Refahiye Anadolu Lisesi',
    district: 'Refahiye',
    eventDate: '16 Ekim 2026',
    sourceUrl: 'https://refahiye.meb.gov.tr',
    imageUrl: '/src/assets/images/page_astronomy_camp_1796918466738.jpg',
    svgMotif: 'astronomy',
    figureCaption: 'Fotoğraf 9 — Dumanlı Yaylası’nda teleskopla sonbahar gökyüzü gözlem gecesi.',
    pullQuote: '“İlk kez teleskop merceğinden Satürn’ün halkalarını çıplak gözle gördüğümüzde hepimiz nefesimizi tuttuk.”',
    bodyParagraphs: [
      'Refahiye Anadolu Lisesi Fizik ve Astronomi Kulübü, Ekim ayındaki yeni ay evresini fırsat bilerek Dumanlı Tabiat Parkı sınırında kapsamlı bir gökyüzü gözlem etkinliği düzenledi. 55 öğrenci ve rehber öğretmenlerin katıldığı programda üç adet yansıtıcı teleskop kuruldu.',
      'Öğrenciler Jüpiter’in Galilei uydularını, Satürn’ün halkalarını ve Andromeda Galaksisi’ni gözlemleyerek yıldız haritası okuma pratiği yaptı. Etkinlik sonunda gözlem kayıtları astrofotoğrafi panosunda paylaşıldı.'
    ],
    highlights: [
      '2000 metre rakımda 55 öğrenciyle derin uzay gözlem kampı',
      'Öğrencilerin hazırladığı sonbahar takımyıldızları rehberi',
      'Bölge ışık kirliliği ölçüm haritası denemesi'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Doğal coğrafyayı astronomi eğitimiyle buluşturan unutulmaz deneyim.',
      agentBApproved: true,
      agentBNote: 'İlçe okullarından çıkan dikkat çekici bilim etkinliği.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 9’a yerleştirildi.'
    }
  },
  {
    id: 'art-10',
    pageNumber: 10,
    title: 'Kelimelerin İzinde: Üzümlü’den Genç Yazarlar Hikâye Antolojisi',
    subtitle: 'Üç aylık yaratıcı yazarlık atölyesinde üretilen 22 öğrenci öyküsü dijital kitapta toplandı',
    category: 'Kültür ve Edebiyat',
    priorityTier: 1,
    schoolName: 'Üzümlü Anadolu İmam Hatip Lisesi',
    district: 'Üzümlü',
    eventDate: '29 Kasım 2026',
    sourceUrl: 'https://uzumlu.meb.gov.tr',
    svgMotif: 'literature',
    figureCaption: 'Çizim 10 — Genç yazarlar antolojisi kapak ve sayfa mizanpaj eskizi.',
    pullQuote: '“Kendi kasabamızın sokaklarını, bağ bozumunu ve insan hikâyelerini kaleme almak bize yazma cesareti verdi.”',
    bodyParagraphs: [
      'Üzümlü’de öğrenim gören lise öğrencilerinin Eylül ayından bu yana sürdürdüğü “Kelimelerin İzinde” Yaratıcı Yazarlık Atölyesi ilk kitabını çıkardı. Her hafta düzenli okuma ve metin çözümleme oturumlarına katılan öğrenciler, Anadolu taşra yaşamından modern bilimkurguya uzanan 22 özgün öykü yazdı.',
      'Kapak çizimlerinden sayfa dizgisine kadar tüm aşamaları öğrenciler tarafından hazırlanan antoloji, ilçe genelindeki tüm okul kütüphanelerine ve çevrim içi okuma platformlarına ücretsiz olarak kazandırıldı.'
    ],
    highlights: [
      '22 öğrencinin ilk kez yayımlanan özgün hikâye metinleri',
      'Tamamı öğrenci tasarımı kapak ve sayfa mizanpajı',
      'İlçe okulları arasında düzenlenen imza ve okuma günü'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Üretken okuryazarlık ve yerel edebiyat açısından çok kıymetli.',
      agentBApproved: true,
      agentBNote: 'İlk 10 dosya bölümünü güçlü bir kültür ürünüyle tamamlıyor.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 10’a alındı.'
    }
  },
  {
    id: 'art-11',
    pageNumber: 11,
    title: 'Tekstil Atıklarından Sanata: Sürdürülebilir Tasarım Defilesi',
    subtitle: 'Kullanılmayan kumaş parçaları öğrencilerin ellerinde modern giysi ve çantalara dönüştü',
    category: 'Sanat ve Tasarım',
    priorityTier: 2,
    schoolName: 'TOBB Binali Yıldırım Kız AİHL',
    district: 'Merkez',
    eventDate: '24 Kasım 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'textile',
    figureCaption: 'Çizim 11 — İleri dönüşüm dokuma ve patchwork kesim şablonları.',
    pullQuote: '“Tüketim alışkanlıklarımızı sorgulamanın en estetik yolunun kendi ellerimizle üretmek olduğunu gördük.”',
    bodyParagraphs: [
      'TOBB Binali Yıldırım Kız Anadolu İmam Hatip Lisesi Tasarım Kulübü, evlerden ve yerel terzilerden toplanan kırpıntı kumaşları ileri dönüşüm yöntemiyle yeniden tasarladı. Öğrenciler geleneksel Anadolu kırkyama tekniğini çağdaş kesimlerle birleştirerek 28 parçalık bir koleksiyon hazırladı.',
      'Okul salonunda düzenlenen sergide her tasarımın yanında su ve karbon ayak izi tasarrufunu gösteren bilgilendirme kartları da yer aldı.'
    ],
    highlights: [
      'Yaklaşık 65 kg atık kumaşın sanatsal tasarıma dönüştürülmesi',
      '28 özgün ileri dönüşüm giysi ve aksesuar çalışması',
      'Çevre kulübü ile ortak sürdürülebilir tekstil sunumu'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Çevre bilinci ile tasarım becerisini birleştiren öğrenci projesi.',
      agentBApproved: true,
      agentBNote: 'Orta sayfalar için görsel ve tematik derinliği güçlü.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 11’e yerleştirildi.'
    }
  },
  {
    id: 'art-12',
    pageNumber: 12,
    title: 'Engelsiz Ritim ve Ebru: Özel Eğitim Öğrencilerinden Gönüllere Dokunan Sergi',
    subtitle: 'Özel yeteneklerin su üzerindeki renk dansı ve ritim topluluğu ayakta alkışlandı',
    category: 'Sanat ve Tasarım',
    priorityTier: 2,
    schoolName: 'Erzincan Millî İrade Özel Eğitim Uygulama Okulu',
    district: 'Merkez',
    eventDate: '03 Aralık 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    imageUrl: '/src/assets/images/page_ebru_colorful_art_1796918465587.jpg',
    svgMotif: 'copper',
    figureCaption: 'Fotoğraf 12 — Özel eğitim öğrencilerinin ebru teknesi başındaki renkli atölye çalışması.',
    pullQuote: '“Su yüzeyine düşen her boya damlası çocuklarımızın dünyasındaki sınırsız rengi görünür kıldı.”',
    bodyParagraphs: [
      '3 Aralık Dünya Engelliler Günü haftasında Erzincan Millî İrade Özel Eğitim Uygulama Okulu öğrencileri, dönem boyunca hazırladıkları 50 ebru çalışmasını ve ritim orkestrası gösterisini sergiledi. Etkinliğe kardeş okullardan gelen akran öğrenciler de eşlik ederek birlikte ebru teknesi başına geçti.',
      'Birlikte üretme ve empati temalı programda özel eğitim öğrencilerinin el emeği seramik ve ebru tabloları büyük beğeni topladı.'
    ],
    highlights: [
      '50 özgün geleneksel ebru tablosundan oluşan karma sergi',
      'Kardeş okullarla ortak ritim ve resim atölyesi',
      'Kapsayıcı eğitim ve akran dayanışması örneği'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Kapsayıcı sanat eğitimi ve akran buluşması açısından örnek çalışma.',
      agentBApproved: true,
      agentBNote: 'Duygusal ve toplumsal karşılığı çok yüksek.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 12’ye alındı.'
    }
  },
  {
    id: 'art-13',
    pageNumber: 13,
    title: 'TÜBİTAK 4006 Bilim Fuarında 24 Özgün Öğrenci Buluşu Görücüye Çıktı',
    subtitle: 'Fizikten sosyolojiye genç araştırmacılar günlük hayatın sorunlarına deneysel çözümler sundu',
    category: 'Bilim ve Teknoloji',
    priorityTier: 2,
    schoolName: '15 Temmuz Şehitleri Anadolu Lisesi',
    district: 'Merkez',
    eventDate: '14 Kasım 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'science',
    figureCaption: 'Çizim 13 — Bilim fuarı poster düzeni ve deneysel ölçüm eğrileri.',
    pullQuote: '“Soruyu sormak kadar, hipotezi sabırla test etmenin gerçek bilim olduğunu bu fuarda öğrendik.”',
    bodyParagraphs: [
      '15 Temmuz Şehitleri Anadolu Lisesi spor salonunda kurulan TÜBİTAK 4006 Bilim Fuarı, iki gün boyunca 48 öğrenci araştırmacının sunumlarına ev sahipliği yaptı. Akustik gürültü azaltıcı doğal paneller, tarihî yapıların dijital modellenmesi ve yerel tarım verimliliği üzerine hazırlanan 24 alt proje ziyaretçilere tanıtıldı.',
      'Ortaokul öğrencilerinin de gezdiği fuarda lise öğrencileri deney düzeneklerini uygulamalı olarak anlatarak bilimsel merakın yaygınlaşmasına katkı sağladı.'
    ],
    highlights: [
      '8 farklı disiplinden 24 onaylı araştırma ve tasarım projesi',
      '48 öğrenci araştırmacının canlı deney sunumları',
      'Çevre okullardan 600’ü aşkın öğrenci ziyareti'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Öğrenci merkezli bilimsel araştırma kültürünü yansıtıyor.',
      agentBApproved: true,
      agentBNote: 'Kapsamlı bilim fuarı içeriği dergi dengesini güçlendiriyor.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 13’e yerleştirildi.'
    }
  },
  {
    id: 'art-14',
    pageNumber: 14,
    title: 'Mamahatun’un Taş Hafızası: Tercanlı Gençlerden Tarihî Miras Belgeseli',
    subtitle: 'Öğrenciler Selçuklu dönemine uzanan tarihî yapıları kendi çektikleri kısa filmle anlattı',
    category: 'Kültür ve Edebiyat',
    priorityTier: 2,
    schoolName: 'Tercan Anadolu Lisesi',
    district: 'Tercan',
    eventDate: '08 Kasım 2026',
    sourceUrl: 'https://tercan.meb.gov.tr',
    svgMotif: 'architecture',
    figureCaption: 'Çizim 14 — Mamahatun Külliyesi taş işçiliği ve geometrik taç kapı oranı.',
    pullQuote: '“Sekiz yüz yıllık taşların üzerindeki geometrik sırrı kameramızla kaydederken tarihin içine yürüdük.”',
    bodyParagraphs: [
      'Tercan Anadolu Lisesi Tarih ve Sinema Kulübü öğrencileri, ilçenin simge eserlerinden Mamahatun Külliyesi ve Kervansarayı’nı konu alan 14 dakikalık bir belgesel hazırladı. Metin yazarlığını, seslendirmesini ve kurgusunu öğrencilerin üstlendiği filmde yapıların mimari özellikleri sade bir dille aktarıldı.',
      'İlçe merkezinde yapılan ilk gösterimin ardından belgesel, sosyal bilgiler ve tarih derslerinde görsel yardımcı materyal olarak paylaşıldı.'
    ],
    highlights: [
      '14 dakikalık tamamen öğrenci yapımı tarih belgeseli',
      'Yerel sözlü tarih görüşmeleri ve mimari detay çekimleri',
      'İlçe okullarında ortak gösterim ve söyleşi programı'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Yerel tarih bilinci ve medya okuryazarlığını harmanlıyor.',
      agentBApproved: true,
      agentBNote: 'Tercan’dan özgün bir kültür üretimi örneği.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 14’e alındı.'
    }
  },
  {
    id: 'art-15',
    pageNumber: 15,
    title: 'Köy Kütüphanemizi Kuruyoruz: Çayırlılı Öğrencilerden Kitap Dayanışması',
    subtitle: 'Öğrenci meclisi öncülüğünde toplanan 950 kitap üç kırsal mahalle okulunun raflarına ulaştı',
    category: 'Sosyal Sorumluluk',
    priorityTier: 2,
    schoolName: 'Çayırlı Şehit Erkan Er Ortaokulu',
    district: 'Çayırlı',
    eventDate: '30 Ekim 2026',
    sourceUrl: 'https://cayirli.meb.gov.tr',
    svgMotif: 'literature',
    figureCaption: 'Çizim 15 — Öğrenci meclisi kitap sınıflandırma ve raf düzeni şeması.',
    pullQuote: '“Okuduğumuz her kitabı başka bir arkadaşımızın da okuyabilmesi için sırtına kendi el yazımızla küçük notlar bıraktık.”',
    bodyParagraphs: [
      'Çayırlı Şehit Erkan Er Ortaokulu öğrencileri, Ekim ayında başlattıkları “Bir Kitap, Bir Dünya” kampanyasıyla çevre köylerdeki küçük okulların kütüphanelerini zenginleştirmek için harekete geçti. Kitapların yaş gruplarına göre tasnifini ve barkodlamasını öğrenciler gönüllü olarak yaptı.',
      'Teslim edilen 950 kitabın yanı sıra kurulan okuma köşeleri için öğrenciler tarafından ahşap kitap ayraçları da hazırlandı.'
    ],
    highlights: [
      '950 nitelikli çocuk ve gençlik kitabının sınıflandırılması',
      'Üç köy okuluna kurulan yeni okuma köşeleri',
      'Öğrencilerin el yapımı kitap ayraçları ve mektupları'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Sosyal sorumluluk ve okuma kültürünü birleştiren saf öğrenci girişimi.',
      agentBApproved: true,
      agentBNote: 'Dayanışma hikâyesi orta sayfalar için çok uygun.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 15’e yerleştirildi.'
    }
  },
  {
    id: 'art-16',
    pageNumber: 16,
    title: 'Stratejinin Genç Ustaları: İl Geneli Akıl ve Zekâ Oyunları Turnuvası',
    subtitle: 'Mangala, Kulami ve Reversi masalarında 120 öğrenci centilmence yarıştı',
    category: 'Spor ve Başarı',
    priorityTier: 2,
    schoolName: 'Erzincan 13 Şubat Ortaokulu',
    district: 'Merkez',
    eventDate: '20 Kasım 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'geometry',
    figureCaption: 'Çizim 16 — Mangala ve strateji tahtası hamle olasılık matrisi.',
    pullQuote: '“Bir sonraki hamleyi planlarken rakibimizin stratejisine saygı duymayı da öğreniyoruz.”',
    bodyParagraphs: [
      'Erzincan 13 Şubat Ortaokulu koordinasyonunda düzenlenen Sonbahar Akıl ve Zekâ Oyunları Turnuvası, ilkokul ve ortaokul kategorilerinde 120 finalist öğrenciyi buluşturdu. Mangala, Pentago, Reversi ve Equilibrio branşlarında gün boyu süren karşılaşmalar büyük heyecana sahne oldu.',
      'Turnuvada dereceye giren öğrenciler ilimizi bölge şampiyonasında temsil etmek üzere hazırlık kampına davet edildi.'
    ],
    highlights: [
      '5 strateji branşında 120 finalist öğrencinin katılımı',
      'Geleneksel Türk strateji oyunu Mangala’da yüksek ilgi',
      'Bölge finalleri için belirlenen 10 il temsilcisi'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Analitik düşünme ve zihinsel spor etkinliği.',
      agentBApproved: true,
      agentBNote: 'İl geneli rekabet ve öğrenci katılımı yüksek.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 16’ya alındı.'
    }
  },
  {
    id: 'art-17',
    pageNumber: 17,
    title: 'Fırat’ın Kıyısında Eko-Okul: İliç’te İklim ve Su Tasarrufu Sempozyumu',
    subtitle: 'Öğrenciler nehir ekosistemi ve kuraklığa dayanıklı tarım üzerine saha sunumları yaptı',
    category: 'Doğa ve Çevre',
    priorityTier: 2,
    schoolName: 'İliç Anadolu Lisesi',
    district: 'İliç',
    eventDate: '11 Kasım 2026',
    sourceUrl: 'https://ilic.meb.gov.tr',
    svgMotif: 'botanical',
    figureCaption: 'Çizim 17 — Fırat havzası su döngüsü ve biyoçeşitlilik koruma diyagramı.',
    pullQuote: '“Su kaynaklarımızı korumak sadece yarının değil bugünün en acil bilimsel sorumluluğudur.”',
    bodyParagraphs: [
      'İliç Anadolu Lisesi Eko-Okul öğrenci konseyi, Kasım ayında düzenlediği iklim okuryazarlığı sempozyumunda Fırat havzasının su dengesi ve yerel bitki örtüsünün korunmasına dair araştırmalarını sundu. Öğrenciler son beş yılın yağış verilerini grafiklerle analiz etti.',
      'Program sonunda tüm sınıflarda “Tek Kullanımlık Plastikten Arındırılmış Gün” uygulaması başlatıldı.'
    ],
    highlights: [
      '5 yıllık yerel yağış ve su tüketimi öğrenci veri analizi',
      'Okul genelinde plastik azaltım taahhüdü',
      '8 öğrenci bildirisinden oluşan çevre raporu'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Veri temelli çevre farkındalığı çalışması.',
      agentBApproved: true,
      agentBNote: 'İliç ilçesinden nitelikli ekoloji etkinliği.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 17’ye yerleştirildi.'
    }
  },
  {
    id: 'art-18',
    pageNumber: 18,
    title: 'Ceviz Kabuğundan Doğal Renklere: Kemah’ta Organik Tekstil Boyama Atölyesi',
    subtitle: 'Kimyasal boyalar yerine yöresel ceviz kabuğu ve nar çiçeğiyle kumaş boyama denemeleri',
    category: 'Sanat ve Tasarım',
    priorityTier: 2,
    schoolName: 'Kemah Sultan Melik ÇPAL',
    district: 'Kemah',
    eventDate: '28 Ekim 2026',
    sourceUrl: 'https://kemah.meb.gov.tr',
    svgMotif: 'textile',
    figureCaption: 'Çizim 18 — Doğal kök boya renk skalası ve mordanlama oranları.',
    pullQuote: '“Büyükannelerimizin kullandığı doğal boya reçetelerini laboratuvar ölçülerimizle kayıt altına aldık.”',
    bodyParagraphs: [
      'Kemah Sultan Melik Çok Programlı Anadolu Lisesi öğrencileri, yörenin ünlü Kemah cevizi yeşil kabuklarını, soğan kabuklarını ve yabani bitkileri kullanarak tamamen organik kumaş boyama denemeleri gerçekleştirdi. Pamuklu ve keten bezler üzerinde 12 farklı toprak ve kehribar tonu elde edildi.',
      'Elde edilen kumaşların ışık haslığı ve yıkama dayanıklılığı da öğrenciler tarafından test edilerek bir tarif defteri oluşturuldu.'
    ],
    highlights: [
      '12 farklı doğal bitki özütüyle elde edilen renk kataloğu',
      'Geleneksel bilgi ile kimya deneyinin birleşimi',
      'Öğrenci üretimi doğal boyalı bez çanta sergisi'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Yerel ürünü bilim ve sanatla buluşturan özgün atölye.',
      agentBApproved: true,
      agentBNote: 'Okuyucunun ilgisini çekecek kültürel detaylara sahip.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 18’e alındı.'
    }
  },
  {
    id: 'art-19',
    pageNumber: 19,
    title: 'Minik Eller, Büyük Hayaller: İlkokul Öğrencilerinden Origami ve Masal Şenliği',
    subtitle: 'Kâğıt katlama sanatıyla kendi masal kahramanlarını oluşturan minikler sahneye çıktı',
    category: 'Sanat ve Tasarım',
    priorityTier: 2,
    schoolName: 'Ziya Gökalp İlkokulu',
    district: 'Merkez',
    eventDate: '05 Kasım 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'theater',
    figureCaption: 'Çizim 19 — Geometrik kâğıt katlama ve sahne kukla tasarım şeması.',
    pullQuote: '“Kâğıttan yaptığımız tilkiyi ve turnayı kendi kurduğumuz masalda konuşturmak çok eğlenceliydi.”',
    bodyParagraphs: [
      'Ziya Gökalp İlkokulu 3. ve 4. sınıf öğrencileri, Türkçe ve Görsel Sanatlar derslerini birleştiren bir hafta sonu şenliği hazırladı. Origami teknikleriyle üç boyutlu hayvan ve doğa figürleri oluşturan öğrenciler, ardından bu figürlerle kısa drama oyunları sahneledi.',
      'El-göz koordinasyonunu ve hayal gücünü geliştiren etkinlikte veliler de çocukların sahne heyecanına ortak oldu.'
    ],
    highlights: [
      '140 ilkokul öğrencisinin aktif sahne ve atölye katılımı',
      'Geometri ve el sanatını birleştiren origami sergisi',
      'Öğrenci yazımı 8 kısa kukla masalı gösterisi'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'İlkokul düzeyinde yaratıcılık ve ifade gelişimi odağı.',
      agentBApproved: true,
      agentBNote: 'Dergide yaş kademesi çeşitliliğini sağlıyor.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 19’a yerleştirildi.'
    }
  },
  {
    id: 'art-20',
    pageNumber: 20,
    title: 'Avrupa Yeşil Mutabakatı ve Gençler: eTwinning Uluslararası Çevrim İçi Zirvesi',
    subtitle: 'Erzincanlı öğrenciler beş farklı ülkeden akranlarıyla iklim çözümlerini İngilizce tartıştı',
    category: 'Sosyal Sorumluluk',
    priorityTier: 2,
    schoolName: 'Erzincan Ertuğrulgazi Anadolu Lisesi',
    district: 'Merkez',
    eventDate: '25 Kasım 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'architecture',
    figureCaption: 'Çizim 20 — Uluslararası öğrenci çalışma grupları ve ortak manifesto ağ haritası.',
    pullQuote: '“Farklı ülkelerdeki yaşıtlarımızla aynı çevre sorunlarına ortak çözümler üretmek ufkumuzu genişletti.”',
    bodyParagraphs: [
      'Erzincan Ertuğrulgazi Anadolu Lisesi eTwinning proje ekibi, İtalya, İspanya, Polonya ve Portekiz’den ortak okulların katıldığı uluslararası çevrim içi gençlik forumuna ev sahipliği yaptı. Öğrenciler şehir içi bisiklet yolları ve okul enerji verimliliği konularında İngilizce sunumlar gerçekleştirdi.',
      'Zirve sonunda altı okulun imzaladığı ortak “Gençlik Yeşil Eylem Bildirgesi” çevrim içi portalda yayımlandı.'
    ],
    highlights: [
      '5 Avrupa ülkesinden 60’ı aşkın akran öğrenciyle ortak çalışma',
      'İngilizce sunum ve kültürlerarası iletişim pratiği',
      'Ortak dijital sürdürülebilirlik e-dergisi çıktısı'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Yabancı dil pratiği ve uluslararası öğrenci iş birliği.',
      agentBApproved: true,
      agentBNote: 'Orta bölüm kapanışı için güçlü uluslararası vizyon.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 20’ye alındı.'
    }
  },
  {
    id: 'art-21',
    pageNumber: 21,
    title: 'Otlukbeli Travertenleri: Coğrafya Kulübünden Jeolojik Arazi Çalışması',
    subtitle: 'Öğrenciler dünyaca nadir kızıl traverten oluşumunu yerinde inceleyip haritaladı',
    category: 'Doğa ve Çevre',
    priorityTier: 3,
    schoolName: 'Otlukbeli Çok Programlı Anadolu Lisesi',
    district: 'Otlukbeli',
    eventDate: '14 Ekim 2026',
    sourceUrl: 'https://otlukbeli.meb.gov.tr',
    svgMotif: 'botanical',
    figureCaption: 'Çizim 21 — Demir oksitli maden suyu ve traverten sedimantasyon kesiti.',
    pullQuote: '“Ders kitabında okuduğumuz karstik şekillerin en nadir örneğinin yanı başımızda olduğunu bilimsel verilerle belgeledik.”',
    bodyParagraphs: [
      'Otlukbeli Çok Programlı Anadolu Lisesi Coğrafya Kulübü, Otlukbeli Gölü ve kızıl traverten sırtında bir günlük saha incelemesi gerçekleştirdi. Öğrenciler su sıcaklığı, pH değeri ve mineral birikim katmanlarını gözlemleyerek okul panosunda sergilenmek üzere jeolojik bilgi kartları hazırladı.'
    ],
    highlights: [
      'Yerel jeolojik mirasın öğrenci gözüyle belgelenmesi',
      'Saha ölçüm defterleri ve bilgilendirme afişleri'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Yerinde öğrenme ve coğrafya saha çalışması.',
      agentBApproved: true,
      agentBNote: 'İlçe odaklı kısa ve değerli bir haber dosyası.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 21’e yerleştirildi.'
    }
  },
  {
    id: 'art-22',
    pageNumber: 22,
    title: 'Matematik Sokağı: Sayılarla Kriptoloji ve Geometri Sergisi',
    subtitle: 'Ortaokul öğrencileri Sezar şifrelemesi, fraktallar ve altın oranı oyunlaştırdı',
    category: 'Bilim ve Teknoloji',
    priorityTier: 3,
    schoolName: 'Cumhuriyet Ortaokulu',
    district: 'Merkez',
    eventDate: '01 Aralık 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'geometry',
    figureCaption: 'Çizim 22 — Fibonacci spirali ve modüler şifreleme çarkı tasarımı.',
    pullQuote: '“Matematiği kâğıt üzerindeki formüllerden çıkarıp dokunulabilir bir oyuna dönüştürdük.”',
    bodyParagraphs: [
      'Cumhuriyet Ortaokulu koridorları bir hafta boyunca “Matematik Sokağı”na dönüştürüldü. Öğrenciler kendi yaptıkları ahşap şifreleme çarkları, Pisagor su terazisi modelleri ve origami çokyüzlülerle arkadaşlarına matematiğin eğlenceli yüzünü tanıttı.'
    ],
    highlights: [
      '16 etkileşimli matematik ve kriptoloji istasyonu',
      'Öğrencilerin akranlarına verdiği uygulamalı anlatımlar'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Akran öğrenmesi ve soyut kavramların somutlaştırılması.',
      agentBApproved: true,
      agentBNote: 'Üçüncü bölüm için net ve ilgi çekici okul haberi.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 22’ye alındı.'
    }
  },
  {
    id: 'art-23',
    pageNumber: 23,
    title: 'Genç Şefler Mutfakta: Erzincan Yöresel Lezzetleri Yarışması',
    subtitle: 'Gastronomi öğrencileri tulum peyniri ve cimin üzümüyle modern tabaklar tasarladı',
    category: 'Sanat ve Tasarım',
    priorityTier: 3,
    schoolName: 'Erzincan Atatürk MTAL',
    district: 'Merkez',
    eventDate: '19 Kasım 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    imageUrl: '/src/assets/images/page_culinary_students_1796918465920.jpg',
    svgMotif: 'copper',
    figureCaption: 'Fotoğraf 23 — Genç şef adayları yöresel Erzincan lezzetlerini sunuma hazırlarken.',
    pullQuote: '“Coğrafi işaretli ürünlerimizi geleneksel lezzetini bozmadan yeni nesil sunumlarla buluşturduk.”',
    bodyParagraphs: [
      'Yiyecek İçecek Hizmetleri alanı öğrencileri arasında düzenlenen dönem içi mutfak yarışmasında 10 takım hünerlerini sergiledi. Erzincan kesme çorbası, kete ve cimin üzümlü tatlı yorumları jüri tarafından lezzet, hijyen ve sunum estetiği ölçütleriyle değerlendirildi.'
    ],
    highlights: [
      'Coğrafi işaretli Erzincan ürünleriyle 10 özgün reçete',
      'Sıfır gıda israfı ilkesiyle mutfak yönetimi'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Mesleki beceri ve yerel gastronomi kültürünü öne çıkarıyor.',
      agentBApproved: true,
      agentBNote: 'Okul içi yarışma niteliğiyle Sayfa 23 için uygun.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 23’e yerleştirildi.'
    }
  },
  {
    id: 'art-24',
    pageNumber: 24,
    title: 'Kuşlara Yuva, Doğaya Nefes: Atık Ahşaplardan Kuş Evi Tasarımı',
    subtitle: 'Kış yaklaşırken okul bahçesindeki ağaçlar öğrencilerin boyadığı yuvalarla donatıldı',
    category: 'Doğa ve Çevre',
    priorityTier: 3,
    schoolName: 'Demirkent TOKİ Ortaokulu',
    district: 'Merkez',
    eventDate: '30 Kasım 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'botanical',
    figureCaption: 'Çizim 24 — Doğa dostu ahşap kuş yuvası ölçülendirme planı.',
    pullQuote: '“Kış soğukları bastırmadan bahçemizdeki serçelere sıcak birer sığınak bırakmak istedik.”',
    bodyParagraphs: [
      'Teknoloji ve Tasarım dersinde marangoz atölyesi artıklarını değerlendiren Demirkent TOKİ Ortaokulu öğrencileri, su bazlı zararsız boyalarla süsledikleri 35 ahşap kuş evini okul bahçesindeki çam ağaçlarına yerleştirdi. Yuvalara düzenli yem takviyesi için nöbet çizelgesi oluşturuldu.'
    ],
    highlights: [
      'Geri dönüştürülmüş ahşaptan 35 el yapımı kuş yuvası',
      'Öğrenci doğa kulübünün kış boyu bakım takvimi'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Empati, geri dönüşüm ve doğa sevgisi odaklı.',
      agentBApproved: true,
      agentBNote: 'Kısa ve sıcak bir çevre etkinliği haberi.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 24’e alındı.'
    }
  },
  {
    id: 'art-25',
    pageNumber: 25,
    title: 'Çizgi İzleyen Robotlar Pistte: Kodlama Kulübü Sonbahar Yarışması',
    subtitle: 'Kızılötesi sensörlü mini araçlar zorlu virajlı parkurda saniyelerle yarıştı',
    category: 'Bilim ve Teknoloji',
    priorityTier: 3,
    schoolName: 'Erzincan Fatih MTAL',
    district: 'Merkez',
    eventDate: '06 Aralık 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'robotics',
    figureCaption: 'Çizim 25 — Kızılötesi dizi sensör algılama ve dönüş parkuru diyagramı.',
    pullQuote: '“Kod satırındaki tek bir gecikme süresini optimize etmek tur süremizi 4 saniye kısalttı.”',
    bodyParagraphs: [
      'Fatih MTAL Robotik Kulübü öğrencileri, kendi lehimledikleri motor sürücü kartları ve Arduino tabanlı yazılımlarla hazırladıkları 12 robotu okul içi parkurda yarıştırdı. En hızlı ve hatasız turu tamamlayan ekip il robot yarışmalarına hazırlanmaya başladı.'
    ],
    highlights: [
      '12 öğrenci yapımı çizgi izleyen robot prototipi',
      'C++ tabanlı hız kontrol ve kalibrasyon çalışmaları'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Uygulamalı kodlama ve donanım becerisi.',
      agentBApproved: true,
      agentBNote: 'Okul düzeyinde teknik yarışma haberi.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 25’e yerleştirildi.'
    }
  },
  {
    id: 'art-26',
    pageNumber: 26,
    title: 'Ekranlardan Bahçeye: Geleneksel Çocuk Oyunları Şenliği',
    subtitle: 'Seksek, mendil kapmaca ve yakartop ile teneffüsler yeniden hareketlendi',
    category: 'Spor ve Başarı',
    priorityTier: 3,
    schoolName: 'Kavakyolu Ortaokulu',
    district: 'Merkez',
    eventDate: '22 Ekim 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'sports',
    figureCaption: 'Çizim 26 — Okul bahçesi geleneksel oyun alanları krokisi.',
    pullQuote: '“Bütün sınıfın aynı oyunda kahkahalarla koşması dijital oyunlardan çok daha keyifli.”',
    bodyParagraphs: [
      'Kavakyolu Ortaokulu öğrencileri, okul bahçesi zeminine kendi çizdikleri oyun alanlarında geleneksel çocuk oyunları turnuvası düzenledi. Beşinci ve altıncı sınıf takımlarının yarıştığı şenlikte paylaşma ve hareketli yaşam kültürü pekiştirildi.'
    ],
    highlights: [
      '200’den fazla öğrencinin katıldığı bahçe oyunları',
      'Öğrenci boyaması kalıcı zemin oyun alanları'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Fiziksel aktivite ve akran sosyalleşmesi.',
      agentBApproved: true,
      agentBNote: 'Neşeli ve toplum temelli okul haberi.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 26’ya alındı.'
    }
  },
  {
    id: 'art-27',
    pageNumber: 27,
    title: 'Tohumdan Fidana: Okul Bahçesinde Sonbahar Permakültür Etkinliği',
    subtitle: 'Atalık buğday ve yerel sebze tohumları küçük bahçıvanların ellerinde toprakla buluştu',
    category: 'Doğa ve Çevre',
    priorityTier: 3,
    schoolName: 'İMKB Müşir Zeki Paşa İlkokulu',
    district: 'Merkez',
    eventDate: '12 Ekim 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'botanical',
    figureCaption: 'Çizim 27 — Yükseltilmiş ahşap tarh ve ekim takvimi planı.',
    pullQuote: '“Her sabah bahçeye çıkıp diktiğimiz tohumların filizlenmesini beklemek sabrı öğretiyor.”',
    bodyParagraphs: [
      'İMKB Müşir Zeki Paşa İlkokulu öğrencileri, okul bahçesinde oluşturulan ahşap yükseltilmiş tarhlara sonbahar ekimi yaptı. Toprak hazırlığı, doğal gübreleme ve sulama sorumluluğunu sınıflar dönüşümlü olarak üstlendi.'
    ],
    highlights: [
      '6 sınıfın ortak bakımını üstlendiği ekolojik hobi bahçesi',
      'Yerel atalık tohum çeşitlerinin tanıtımı'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Tarım okuryazarlığı ve sorumluluk bilinci.',
      agentBApproved: true,
      agentBNote: 'İlkokul düzeyinde sade ve değerli bir etkinlik.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 27’ye yerleştirildi.'
    }
  },
  {
    id: 'art-28',
    pageNumber: 28,
    title: 'Sonbahar Renkleri: Açık Hava Pastel Boya ve Şiir Dinletisi',
    subtitle: 'Dökülen yaprakların gölgesinde kurulan şövalelerde doğa ve edebiyat bir araya geldi',
    category: 'Sanat ve Tasarım',
    priorityTier: 3,
    schoolName: 'Mollaköy Ortaokulu',
    district: 'Merkez',
    eventDate: '03 Kasım 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    svgMotif: 'literature',
    figureCaption: 'Çizim 28 — Sonbahar paleti ve açık hava resim eskizi.',
    pullQuote: '“Ağaçların altındaki sarıyı ve kızılı kâğıda aktarırken aynı anda mevsim şiirleri dinlemek çok huzurluydu.”',
    bodyParagraphs: [
      'Mollaköy Ortaokulu Görsel Sanatlar ve Türkçe kulüpleri, Kasım başında okul koruluğunda açık hava resim ve şiir buluşması düzenledi. Öğrenciler doğadan topladıkları kurutulmuş yapraklarla kolaj ve pastel çalışmalar üretirken arkadaşları seçtikleri sonbahar şiirlerini okudu.'
    ],
    highlights: [
      'Açık havada üretilen 40 pastel ve yaprak kolajı eseri',
      'Resim çalışmasına eşlik eden öğrenci şiir dinletisi'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Disiplinlerarası sanat ve edebiyat etkinliği.',
      agentBApproved: true,
      agentBNote: 'Mevsim ruhunu yansıtan naif okul haberi.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 28’e alındı.'
    }
  },
  {
    id: 'art-29',
    pageNumber: 29,
    title: 'Girlevik’in Sesi: Doğa Yürüyüşü ve Çevre Duyarlılığı Günlüğü',
    subtitle: 'Öğrenciler şelale çevresinde hem temizlik yaptı hem de gözlem günlükleri tuttu',
    category: 'Doğa ve Çevre',
    priorityTier: 3,
    schoolName: 'Çağlayan Şehit Fatih Çaybaşı Ortaokulu',
    district: 'Merkez',
    eventDate: '18 Ekim 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    imageUrl: '/src/assets/images/erzincan_vibrant_cover_1796918177653.jpg',
    svgMotif: 'botanical',
    figureCaption: 'Fotoğraf 29 — Sonbahar renkleriyle Girlevik Şelalesi ve doğa yürüyüşü parkuru.',
    pullQuote: '“Doğanın güzelliğini korumanın yolu onu yakından tanımaktan ve iz bırakmadan yürümekten geçiyor.”',
    bodyParagraphs: [
      'Çağlayan’daki öğrenciler, yakınlarındaki Girlevik Şelalesi yürüyüş parkurunda sonbahar ekoloji gezisi düzenledi. Yürüyüş boyunca çevreye bırakılmış atıkları toplayan öğrenciler, gördükleri kuş türlerini ve su sesinin yankılandığı alanları resim defterlerine not etti.'
    ],
    highlights: [
      '45 öğrenciyle gerçekleşen çevre temizliği ve doğa yürüyüşü',
      'Öğrenci gözlemlerinden oluşan sınıf doğa günlüğü'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Çevre bilinci ve yerel doğa farkındalığı.',
      agentBApproved: true,
      agentBNote: 'Bölgesel kimliği güçlendiren sade haber.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 29’a yerleştirildi.'
    }
  },
  {
    id: 'art-30',
    pageNumber: 30,
    title: 'Perde Kapanırken: Karma Gençlik Tiyatrosu “Anadolu’dan Sahneler”',
    subtitle: 'Farklı liselerden bir araya gelen tiyatro gönüllüleri dönem sonu oyunuyla buluştu',
    category: 'Kültür ve Edebiyat',
    priorityTier: 3,
    schoolName: 'Erzincan Öğrenci Tiyatro Topluluğu',
    district: 'Merkez',
    eventDate: '08 Aralık 2026',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    imageUrl: '/src/assets/images/page_youth_theater_1796918466289.jpg',
    svgMotif: 'theater',
    figureCaption: 'Fotoğraf 30 — Karma Gençlik Tiyatrosu öğrencileri dönem sonu sahne provasında.',
    pullQuote: '“Farklı okullardan gelip aynı sahnede nefes almak bize dostluğun ve sanatın birleştirici gücünü gösterdi.”',
    bodyParagraphs: [
      'Dönemin kapanışına doğru Erzincan’daki çeşitli liselerin tiyatro kulüplerinden 24 öğrenci, ortak bir sahne projesinde buluştu. Anadolu mizah geleneğinden uyarlanan iki perdelik “Anadolu’dan Sahneler” oyunu, dekorundan kostümüne kadar öğrencilerin kolektif emeğiyle hazırlandı ve izleyicilerden uzun süre alkış aldı.'
    ],
    highlights: [
      '4 farklı liseden 24 genç oyuncunun ortak prodüksiyonu',
      'Tamamı öğrenci tasarımı sahne dekoru ve kostümler'
    ],
    agentAudit: {
      agentAApproved: true,
      agentANote: 'Okullar arası sanatsal iş birliği ve sahne deneyimi.',
      agentBApproved: true,
      agentBNote: '30 sayfalık sayıyı zarif bir sahne finaliyle kapatıyor.',
      ceoDecision: 'Çift ajan onayıyla Sayfa 30 kapanış dosyası olarak seçildi.'
    }
  }
];

export const INITIAL_MAGAZINE_ISSUE: MagazineIssue = {
  issueNumber: 'Sayı 01',
  periodLabel: 'Eylül · Ekim · Kasım · Aralık 2026',
  quarterName: 'Güz / Kış Dönemi',
  title: 'Erzincan Eğitim ve Kültür Dergisi',
  subtitle: 'Erzincan İl Millî Eğitim Müdürlüğü ve Bağlı Okullar 3 Aylık Öğrenci Etkinlik ve Başarı Yayını',
  coverImageUrl: '/src/assets/images/erzincan_adventure_science_cover_1796918391262.jpg',
  foreword: {
    directorName: 'Erzincan İl Millî Eğitim Müdürlüğü',
    directorTitle: 'Editoryal Yayın Kurulu ve İl Millî Eğitim Makamı Sunuşu',
    heading: 'Geleceği İnşa Eden Genç Kalemlere ve Bilim Yolcularına',
    paragraphs: [
      'Değerli Öğrenciler, Kıymetli Öğretmenler ve Saygıdeğer Veliler,',
      'Eğitim, yalnızca dört duvar arasında aktarılan teorik bilgiden ibaret değildir; bir çocuğun laboratuvarda ürettiği ilk devrede, atölyede bakıra işlediği motifte, sahnede seslendirdiği türküde ve arkadaşlarıyla kurduğu dayanışmada hayat bulur. Yılda dört kez, üçer aylık dönemler hâlinde yayımlamayı hedeflediğimiz bu dijital etkinlik dergisinin ilk sayısında, Eylül–Aralık 2026 dönemine damgasını vuran öğrenci merkezli başarıları bir araya getirdik.',
      'Erzincan Merkez’den Kemaliye’ye, Refahiye’den Tercan’a, Çayırlı’dan Otlukbeli’ne kadar tüm okullarımızın resmî yayın organları taranırken temel ölçütümüz netti: Bu sayfalarda kurumsal protokol ziyaretleri yerine bizzat öğrencilerimizin emeğini, sanatsal duyarlılığını, bilimsel merakını ve toplumsal sorumluluk bilincini görünür kılmak. İki bağımsız değerlendirici ajanın ortak onayıyla seçilen bu 30 özgün hikâye, Erzincan eğitiminin üretken yüzünü tarihe not düşmektedir.'
    ],
    quote: '“Bir şehrin yarını, sınıflarındaki merakın yüksekliği ve öğrencilerinin üretme cesareti kadardır.”'
  },
  articles: ARTICLES,
  backCoverNote:
    'T.C. Erzincan İl Millî Eğitim Müdürlüğü okulları Eylül–Aralık 2026 dönemi dijital etkinlik yayını. Tüm haberler okul ve il/ilçe MEB portallarından çift-ajan onay mekanizmasıyla derlenmiştir.'
};

export const INITIAL_WORKFLOW_AUDIT_SAMPLE: WorkflowCandidate[] = [
  ...ARTICLES.slice(0, 6).map((a, idx) => ({
    id: a.id,
    title: a.title,
    schoolName: a.schoolName,
    district: a.district,
    sourceUrl: a.sourceUrl,
    publishedDate: a.eventDate,
    rawSummary: a.subtitle,
    imageUrls: a.imageUrl ? [a.imageUrl] : [],
    agentA: {
      approved: true,
      score: 96 - idx * 2,
      category: a.category,
      reason: a.agentAudit.agentANote,
      isInstitutionalNoise: false,
    },
    agentB: {
      approved: true,
      score: 95 - idx * 2,
      category: a.category,
      reason: a.agentAudit.agentBNote,
      isInstitutionalNoise: false,
    },
    consensus: 'approved' as const,
    priorityRank: a.pageNumber,
  })),
  {
    id: 'noise-01',
    title: 'İlçe Millî Eğitim Müdüründen Okul İdarecilerine Dönem Başı Ziyareti',
    schoolName: 'Merkez İlkokulu',
    district: 'Merkez',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    publishedDate: '21 Eylül 2026',
    rawSummary: 'Eğitim öğretim yılı hazırlıkları kapsamında okul müdürü makamında görüşme gerçekleştirildi.',
    imageUrls: [],
    agentA: {
      approved: false,
      score: 18,
      category: 'Kurumsal Ziyaret / Kapsam Dışı',
      reason: 'Doğrudan öğrenci üretimi veya faaliyeti içermeyen kurumsal protokol ziyareti.',
      isInstitutionalNoise: true,
    },
    agentB: {
      approved: false,
      score: 15,
      category: 'Kurumsal Ziyaret / Kapsam Dışı',
      reason: 'Editoryal kural gereği ziyaret ve idari toplantı haberleri dergi kapsamı dışındadır.',
      isInstitutionalNoise: true,
    },
    consensus: 'rejected',
  },
  {
    id: 'split-01',
    title: 'Okul Aile Birliği Olağan Sonbahar Bilgilendirme Toplantısı ve Kermesi',
    schoolName: 'Erzincan Mehmet Akif Ersoy Ortaokulu',
    district: 'Merkez',
    sourceUrl: 'https://erzincan.meb.gov.tr',
    publishedDate: '15 Ekim 2026',
    rawSummary: 'Velilerle yapılan dönemsel değerlendirme ve okul yararına düzenlenen sonbahar etkinliği.',
    imageUrls: [],
    agentA: {
      approved: true,
      score: 64,
      category: 'Sosyal Sorumluluk',
      reason: 'Kermes kısmında öğrencilerin küçük el sanatları standı mevcut.',
      isInstitutionalNoise: false,
    },
    agentB: {
      approved: false,
      score: 42,
      category: 'Kurumsal Ziyaret / Kapsam Dışı',
      reason: 'Ağırlıklı olarak idari veli toplantısı içeriği taşıyor; dergi değeri sınırda.',
      isInstitutionalNoise: true,
    },
    consensus: 'split',
  },
];
