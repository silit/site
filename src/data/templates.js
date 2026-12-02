// Template catalogue: spreadsheet, Webflow and Framer templates, English and Turkish side by side.
// Adding a template: add a record here with its `kind`, put its images in public/images/templates/<id>/
// and its 1200x630 share image in public/images/og/, then add its EN/TR pair to PAIRS in src/data/site.js.
// The EN and TR pages, the hub, the home shelf and the footer all read from this file.
//
// A template with `price` and a buy link (`etsy`, or `store` for anywhere else) is on sale. One with
// `preview` and `statusNote` is not on sale yet: its page shows the live preview and the status instead
// of a price, and `statusShort` is the short tag used in lists.

const etsy = (id) => `https://silitlabs.etsy.com/listing/${id}`; // Share & Save link, see data/shop.js
const pic = (src, w, h, en, tr) => ({ src, w, h, alt: { en, tr } });

// Where a template is sold. Etsy by default; a template sold somewhere else sets `store: { url, text }`.
const ETSY_TEXT = { en: { on: 'on Etsy', buy: 'Buy on Etsy' }, tr: { on: "Etsy'de", buy: "Etsy'de satın al" } };
export const WEBFLOW_TEXT = { en: { on: 'on Webflow', buy: 'Get it on Webflow' }, tr: { on: "Webflow'da", buy: "Webflow'dan alın" } };
export const FRAMER_TEXT = { en: { on: 'on Framer', buy: 'Get it on Framer' }, tr: { on: "Framer'da", buy: "Framer'dan alın" } };
export const buyUrl = (t) => (t.store ? t.store.url : t.etsy);
export const storeText = (t, lang) => (t.store ? t.store.text : ETSY_TEXT)[lang];
export const isOnSale = (t) => Boolean(t.price && buyUrl(t));

// Kinds group templates on the hub. Add a kind here before adding the first template of a new kind.
export const KINDS = [
  {
    id: 'sheets',
    anchor: 'spreadsheets',
    name: { en: 'Spreadsheet templates', tr: 'Tablo şablonları' },
    line: {
      en: 'Google Sheets and Excel templates your team fills in every day. No add-ons and no code.',
      tr: 'Ekibinizin her gün doldurduğu Google Sheets ve Excel şablonları. Eklenti ya da kod gerekmez.'
    }
  },
  {
    id: 'webflow',
    anchor: 'webflow',
    name: { en: 'Webflow templates', tr: 'Webflow şablonları' },
    line: {
      en: 'Complete Webflow sites built with native Webflow tools: Curavia for clinics that treat patients from abroad, Sessa for coaches and advisors.',
      tr: "Webflow'un kendi araçlarıyla kurulmuş eksiksiz siteler: yurt dışından hasta ağırlayan klinikler için Curavia, koçlar ve danışmanlar için Sessa."
    }
  },
  {
    id: 'framer',
    anchor: 'framer',
    name: { en: 'Framer templates', tr: 'Framer şablonları' },
    line: {
      en: 'Complete Framer sites with a filled CMS, copied into your workspace with one remix link: Floorline for estate agencies and agents. Curavia and Sessa are on sale for Framer too, linked from their pages above.',
      tr: "CMS'i dolu, tek bir remix bağlantısıyla çalışma alanınıza kopyalanan eksiksiz Framer siteleri: emlak ofisleri ve danışmanları için Floorline. Curavia ve Sessa'nın Framer sürümleri de satışta; bağlantıları yukarıdaki sayfalarında."
    }
  }
];

const LT = '/images/templates/lead-tracker';
const CV = '/images/templates/curavia';
const SS = '/images/templates/sessa';
const FL = '/images/templates/floorline';

export const templates = [
  {
    id: 'lead-tracker',
    kind: 'sheets',
    slug: { en: 'clinic-lead-tracker', tr: 'klinik-lead-takip-tablosu' },
    name: { en: 'Clinic Lead Tracker', tr: 'Klinik Lead Takip Tablosu' },
    tagline: { en: 'Google Sheets and Excel', tr: 'Google Sheets ve Excel' },
    audience: {
      en: 'For dental, hair transplant, aesthetic and health tourism clinics',
      tr: 'Diş, saç ekimi, estetik ve sağlık turizmi klinikleri için'
    },
    seoTitle: {
      en: 'Clinic Lead Tracker: Google Sheets and Excel Template for Patient Enquiries',
      tr: 'Klinik Lead Takip Tablosu: Google Sheets ve Excel Şablonu'
    },
    seoDesc: {
      en: 'A lead tracking spreadsheet for dental, hair transplant and aesthetic clinics: log every enquiry, catch overdue follow-ups and see cost per lead, cost per booking and ROAS. Google Sheets and Excel.',
      tr: 'Diş, saç ekimi ve estetik klinikleri için lead takip tablosu: her hasta talebini kaydedin, geciken dönüşleri görün; lead başı maliyet, randevu başı maliyet ve ROAS hesaplansın. Google Sheets ve Excel.'
    },
    lead: {
      en: 'Know where every patient enquiry came from, who is following it up and what each lead really costs. A ready spreadsheet for clinics that run ads and take enquiries on WhatsApp, forms and social media.',
      tr: "Her hasta talebinin nereden geldiğini, kimin takip ettiğini ve bir lead'in size gerçekte kaça mal olduğunu görün. Reklam veren; WhatsApp, form ve sosyal medyadan talep alan klinikler için hazır bir tablo."
    },
    facts: {
      en: ['Google Sheets and Excel', 'Six connected sheets', 'Room for 1,000 leads', 'No add-ons, macros or code'],
      tr: ['Google Sheets ve Excel', 'Birbirine bağlı 6 sayfa', '1.000 lead kapasitesi', 'Eklenti, makro ya da kod yok']
    },
    highlights: {
      en: ['One row per enquiry, with dropdowns for source, treatment, coordinator and status', 'Overdue follow-ups flagged in red, oldest first', 'Cost per lead and cost per booking for every channel', 'A dashboard for the whole year or any month'],
      tr: ['Her talep için bir satır; kaynak, tedavi, koordinatör ve durum açılır listeden', 'Geciken dönüşler kırmızıyla, en eskisi en üstte', 'Her kanal için lead başı ve randevu başı maliyet', 'Tüm yıl ya da istediğiniz ay için özet panel']
    },
    price: 6,
    etsy: etsy('4609373204'),
    jump: { en: 'See the six sheets', tr: '6 sayfayı görün' },
    og: '/images/og/lead-tracker.jpg',
    img: {
      hero: pic(`${LT}/hero.webp`, 1500, 1125, 'Clinic Lead Tracker dashboard and follow-ups sheet in Google Sheets', "Clinic Lead Tracker paneli ve takip sayfası, Google Sheets'te"),
      card: pic(`${LT}/ad-spend.webp`, 1500, 1125, 'Ad Spend sheet feeding cost per lead into the dashboard', 'Lead başı maliyeti panele aktaran Ad Spend sayfası')
    },
    overview: {
      numbered: true,
      h: { en: 'Six sheets that work together', tr: 'Birlikte çalışan 6 sayfa' },
      p: {
        en: 'You fill in Leads and Ad Spend and set up Settings once. Everything else counts, sorts and reports by itself.',
        tr: "Leads ve Ad Spend sayfalarını siz doldurursunuz, Settings'i bir kez ayarlarsınız. Gerisi kendiliğinden sayar, sıralar ve raporlar."
      },
      items: {
        en: [
          ['Start Here', 'Six setup steps and a colour key: yellow cells are settings, white cells are your data, grey cells calculate themselves.'],
          ['Leads', 'One row per enquiry, with dropdowns for source, treatment, coordinator, first reply and status. Statuses are colour coded.'],
          ['Follow-ups', 'Every open lead that is due today or overdue, oldest first, then the next 7 days. Overdue dates turn red.'],
          ['Ad Spend', 'Monthly spend per channel or campaign. Leads and cost per lead count themselves from the Leads sheet.'],
          ['Dashboard', 'Leads, reply speed, bookings, booking rate, cost per lead, cost per booking, revenue and ROAS, for the year or any month.'],
          ['Settings', 'Your clinic name, currency symbol, reporting year and every dropdown list, in one place.']
        ],
        tr: [
          ['Start Here', 'Altı adımlık kurulum ve renk anahtarı: sarı hücreler ayar, beyaz hücreler sizin verileriniz, gri hücreler kendiliğinden hesaplanır.'],
          ['Leads', 'Her talep için bir satır. Kaynak, tedavi, koordinatör, ilk dönüş ve durum açılır listeden seçilir; durumlar renklidir.'],
          ['Follow-ups', "Bugün aranması gereken ve geciken tüm açık lead'ler, en eskisi en üstte; ardından önümüzdeki 7 gün. Geciken tarihler kırmızı."],
          ['Ad Spend', 'Kanal ya da kampanya başına aylık harcama. Lead sayısı ve lead başı maliyet Leads sayfasından kendiliğinden gelir.'],
          ['Dashboard', 'Lead sayısı, dönüş hızı, randevular, randevu oranı, lead başı ve randevu başı maliyet, ciro ve ROAS; tüm yıl ya da herhangi bir ay için.'],
          ['Settings', 'Klinik adı, para birimi simgesi, raporlama yılı ve tüm açılır listeler tek yerde.']
        ]
      }
    },
    sections: [
      {
        img: pic(`${LT}/leads.webp`, 1500, 1125, 'Leads sheet with one row per enquiry and colour-coded statuses', 'Her talebin bir satır olduğu, durumları renkli Leads sayfası'),
        h: { en: 'One row per enquiry', tr: 'Her talep için bir satır' },
        p: {
          en: 'Add each lead the day it arrives and pick the rest from dropdowns: where it came from, which campaign, which treatment, who is handling it, how fast they replied and where it stands now.',
          tr: "Her lead'i geldiği gün ekleyin, gerisini açılır listelerden seçin: nereden geldi, hangi kampanyadan, hangi tedavi için, kim ilgileniyor, ne kadar hızlı dönüldü ve şu an ne durumda."
        },
        list: {
          en: ['Source, campaign, treatment and coordinator', 'First reply: under 5 minutes, under an hour, same day, next day or later', 'Nine colour-coded statuses, from New to Treated', 'Plan value, booking date, revenue and lost reason'],
          tr: ['Kaynak, kampanya, tedavi ve koordinatör', 'İlk dönüş: 5 dakikadan kısa, 1 saatten kısa, aynı gün, ertesi gün ya da daha geç', "New'den Treated'a renkli 9 durum", 'Plan tutarı, randevu tarihi, ciro ve kaybedilme nedeni']
        }
      },
      {
        img: pic(`${LT}/follow-ups.webp`, 1500, 1125, 'Follow-ups sheet listing overdue leads in red, oldest first', "Geciken lead'leri kırmızıyla, en eskisi en üstte listeleyen Follow-ups sayfası"),
        h: { en: 'Who to call today, on one sheet', tr: 'Bugün kimi arayacağınız tek sayfada' },
        p: {
          en: 'Give every open lead a next follow-up date. The Follow-ups sheet lists everything due today or overdue, oldest first, with phone number and notes, and a second list shows the next seven days. Overdue dates turn red.',
          tr: "Her açık lead'e bir sonraki takip tarihini verin. Follow-ups sayfası bugün ve daha önce aranması gerekenleri telefon numarası ve notlarla, en eskisi en üstte listeler; ikinci liste önümüzdeki yedi günü gösterir. Geciken tarihler kırmızıya döner."
        }
      },
      {
        dark: true,
        img: pic(`${LT}/dashboard.webp`, 1500, 1125, 'Dashboard with cost per lead, cost per booking and return on ad spend by lead source', 'Kaynağa göre lead başı maliyet, randevu başı maliyet ve ROAS gösteren panel'),
        h: { en: 'What every channel really costs', tr: 'Her kanalın gerçek maliyeti' },
        p: {
          en: 'Type each month of ad spend per channel or campaign. Leads are matched from the Leads sheet, so cost per lead, cost per booking and return on ad spend work themselves out for Meta, Google, Instagram, WhatsApp, referrals and every other source.',
          tr: "Ad Spend sayfasına her ayın harcamasını kanal ya da kampanya bazında yazın. Lead'ler Leads sayfasından eşleşir; Meta, Google, Instagram, WhatsApp, referans ve diğer tüm kaynaklar için lead başı maliyet, randevu başı maliyet ve reklam getirisi kendiliğinden hesaplanır."
        },
        list: {
          en: ['Leads and fast replies', 'Plans sent and bookings', 'Booking rate', 'Ad spend', 'Cost per lead', 'Cost per booking', 'Revenue and return on ad spend', 'Days from lead to booking'],
          tr: ['Lead sayısı ve hızlı dönüşler', 'Gönderilen planlar ve randevular', 'Randevu oranı', 'Reklam harcaması', 'Lead başı maliyet', 'Randevu başı maliyet', 'Ciro ve reklam getirisi (ROAS)', "Lead'den randevuya geçen gün"]
        }
      },
      {
        img: pic(`${LT}/reports.webp`, 1500, 1125, 'Dashboard month selector with breakdowns by coordinator, treatment and lost reason', 'Ay seçici ile koordinatör, tedavi ve kaybedilme nedenine göre dağılımlar'),
        h: { en: 'Pick a month and every number follows', tr: 'Bir ay seçin, tüm rakamlar güncellensin' },
        p: {
          en: 'Switch the Dashboard between the whole year and any single month. Breakdowns show results by lead source, coordinator and treatment, why leads were lost, and a month by month chart. Bookings and revenue count against the month the lead arrived, so each month shows what its advertising produced.',
          tr: "Paneli tüm yıl ile herhangi bir ay arasında değiştirin. Dağılımlar sonuçları lead kaynağına, koordinatöre ve tedaviye göre, lead'lerin neden kaybedildiğini ve aylık grafiği gösterir. Randevu ve ciro, lead'in geldiği aya yazılır; böylece her ay, o ayın reklamlarının ne getirdiğini gösterir."
        }
      },
      {
        img: pic(`${LT}/settings.webp`, 1500, 1125, 'Settings sheet with clinic name, currency and dropdown lists', 'Klinik adı, para birimi ve açılır listelerin yer aldığı Settings sayfası'),
        h: { en: 'Ready in ten minutes', tr: 'On dakikada hazır' },
        p: {
          en: 'Everything you change lives on the Settings sheet. A year of sample data shows every report working until you clear it.',
          tr: 'Değiştireceğiniz her şey Settings sayfasında. Bir yıllık örnek veri, siz silene kadar tüm raporların nasıl çalıştığını gösterir.'
        },
        steps: {
          en: [['Add your clinic', 'Name, currency symbol and reporting year.'], ['Set your lists', 'Treatments, coordinators, lead sources and lost reasons. Every dropdown updates.'], ['Clear the samples', 'Delete the sample rows in one step. The formulas stay in place.'], ['Start logging', 'Add each enquiry the day it arrives and check Follow-ups every morning.']],
          tr: [['Kliniğinizi ekleyin', 'Klinik adı, para birimi simgesi ve raporlama yılı.'], ['Listelerinizi girin', 'Tedaviler, koordinatörler, lead kaynakları ve kaybedilme nedenleri. Tüm açılır listeler güncellenir.'], ['Örnekleri silin', 'Örnek satırları tek adımda temizleyin, formüller yerinde kalır.'], ['Kayda başlayın', 'Her talebi geldiği gün ekleyin, her sabah Follow-ups sayfasına bakın.']]
        }
      }
    ],
    included: [
      {
        h: { en: 'Works in', tr: 'Nerede çalışır' },
        items: {
          en: ['Google Sheets: make your own copy with one click from the link in the quick start PDF. A free Google account is enough.', 'Excel 2016 or later, on Windows and Mac', 'No add-ons, no macros, no code', 'Room for 1,000 leads and 200 ad spend rows'],
          tr: ["Google Sheets: hızlı başlangıç PDF'indeki bağlantıyla tek tıkla kendi kopyanızı oluşturun. Ücretsiz bir Google hesabı yeterli.", 'Excel 2016 ve sonrası, Windows ve Mac', 'Eklenti, makro ya da kod yok', '1.000 lead ve 200 reklam harcaması satırı kapasitesi']
        }
      },
      {
        h: { en: 'What you get', tr: 'Pakette neler var' },
        items: {
          en: ['Clinic-Lead-Tracker.xlsx', 'A quick start PDF with your Google Sheets copy link and setup steps', 'A year of sample data, cleared in one step', 'Every label and dropdown list can be edited'],
          tr: ['Clinic-Lead-Tracker.xlsx', "Google Sheets kopya bağlantısı ve kurulum adımlarını içeren hızlı başlangıç PDF'i", 'Tek adımda silinen bir yıllık örnek veri', 'Tablo İngilizce; tüm etiketler ve açılır listeler düzenlenebilir']
        }
      }
    ],
    faq: {
      en: [
        ['What should a clinic lead tracking spreadsheet include?', 'At least the date each enquiry arrived, its source and campaign, the treatment asked about, who is handling it, how fast they first replied, the next follow-up date and the status, from new to booked or lost. Add the plan value and revenue when a patient books, and the reason when one does not. With each month of ad spend per channel next to it, the sheet can work out cost per lead and cost per booking. This tracker has all of these ready.'],
        ['How do you work out cost per lead and cost per booking?', "Cost per lead is a channel's ad spend for the month divided by the leads it brought that month. Cost per booking is the same spend divided by the bookings those leads became. For example, $1,500 on Meta ads that brought 60 enquiries and 6 bookings is $25 per lead and $250 per booking. The tracker does this for every channel and campaign."],
        ['How is it different from a free lead tracker template?', 'Most free lead tracking templates are one list of names and dates, made for sales teams. This one is built around how clinics work: treatments, coordinators, reply speed, follow-up dates and lost reasons, with ad spend matched to the leads, so cost per lead, cost per booking and return on ad spend calculate themselves.'],
        ['Can I track WhatsApp and Instagram enquiries?', 'Yes. Lead source is a list you set yourself, so WhatsApp, Instagram messages, website forms, phone calls and referrals each get their own line in the reports. Add the campaign too when a message came from an ad.'],
        ['Does it work for other kinds of clinic?', 'It was made for dental, hair transplant, aesthetic and health tourism clinics, but every list can be changed. A med spa, a physiotherapy practice or any other clinic that takes enquiries and runs ads can use it the same way: change the treatments on the Settings sheet.'],
        ['How do I get the files?', 'Your download is ready right after payment. On Etsy, open Purchases and reviews and click Download files. You get the Excel file and a quick start PDF with the link to make your own Google Sheets copy.'],
        ['Do I need Google Sheets or Excel?', 'Either one. In Google Sheets you make your own copy with one click from the link in the PDF, and a free Google account is enough. The .xlsx file works in Excel 2016 or later on Windows and Mac.'],
        ['Can I change the treatments, sources and team names?', 'Yes. Every dropdown list lives on the Settings sheet, with your clinic name, currency symbol and reporting year. Change a list there and the dropdowns update everywhere.'],
        ['How many leads does it hold?', 'Room for 1,000 leads and 200 ad spend rows. For a new year, make a fresh copy and set the new reporting year on Settings.'],
        ['Where is patient data stored?', 'Only in your own copy, in your Google account or on your computer. We never see it. Follow your local data protection rules when you store patient details.'],
        ['Can I use it for several clinics?', 'One licence covers one clinic brand with all its locations. Please do not resell or share the file or the copy link.']
      ],
      tr: [
        ['Klinik lead takip tablosunda neler olmalı?', "En azından talebin geldiği tarih, kaynağı ve kampanyası, sorulan tedavi, ilgilenen koordinatör, ilk dönüşün ne kadar sürdüğü, bir sonraki takip tarihi ve yeni talepten randevuya ya da kayba kadar durumu. Hasta randevu aldığında plan tutarını ve ciroyu, almadığında nedenini ekleyin. Yanına her ayın kanal bazında reklam harcaması girildiğinde tablo lead başı ve randevu başı maliyeti kendisi hesaplar. Bu tablo bunların hepsiyle hazır gelir."],
        ['Lead başı maliyet ve randevu başı maliyet nasıl hesaplanır?', "Lead başı maliyet, bir kanalın o ayki reklam harcamasının o ay getirdiği lead sayısına bölünmesidir. Randevu başı maliyet ise aynı harcamanın bu lead'lerden çıkan randevu sayısına bölünmesidir. Örneğin Meta reklamlarına 1.500 $ harcandı, 60 talep ve 6 randevu geldi: lead başı 25 $, randevu başı 250 $. Tablo bunu her kanal ve kampanya için kendisi yapar."],
        ['Dosyalara nasıl ulaşırım?', "Ödemeden hemen sonra indirme hazırdır. Etsy'de Satın alınanlar bölümünden dosyaları indirin. Excel dosyası ve kendi Google Sheets kopyanızı oluşturacağınız bağlantıyı içeren hızlı başlangıç PDF'i birlikte gelir."],
        ['Google Sheets mi, Excel mi gerekiyor?', "İkisinden biri yeterli. Google Sheets'te PDF'teki bağlantıyla tek tıkla kendi kopyanızı oluşturursunuz; ücretsiz bir Google hesabı yeterlidir. .xlsx dosyası Windows ve Mac'te Excel 2016 ve sonrasıyla açılır."],
        ['Tablo Türkçe mi?', 'Tablo İngilizce hazırlandı. Tüm etiketleri ve açılır listeleri Türkçeye çevirebilir, Settings sayfasında para birimi simgesini ₺ yapabilirsiniz.'],
        ['Tedavileri, kaynakları ve ekip isimlerini değiştirebilir miyim?', 'Evet. Tüm açılır listeler Settings sayfasında; klinik adı, para birimi simgesi ve raporlama yılı da orada. Listeyi değiştirdiğinizde tablodaki tüm açılır listeler güncellenir.'],
        ['Hasta verileri nerede saklanır?', "Sadece kendi kopyanızda, Google hesabınızda ya da bilgisayarınızda. Biz bu verileri görmeyiz. Hasta bilgilerini saklarken KVKK'ya uyun."],
        ['Bir lisansla kaç klinikte kullanabilirim?', 'Bir lisans, tüm şubeleriyle tek bir klinik markasını kapsar. Lütfen dosyayı ya da kopya bağlantısını paylaşmayın, yeniden satmayın.']
      ]
    },
    related: {
      en: [['Guide: how to track clinic leads and cost per lead', '/guides/clinic-lead-tracking-cost-per-lead/'], ['Clinic kits: patient documents for clinics', '/clinic-kits/'], ['Our Etsy shop', 'https://www.etsy.com/shop/SilitLabs']],
      tr: [['Rehber: lead ve lead başı maliyet takibi (EN)', '/guides/clinic-lead-tracking-cost-per-lead/', 'en'], ['Klinik kitleri', '/tr/klinik-kitleri/'], ['Etsy mağazası', 'https://www.etsy.com/shop/SilitLabs']]
    }
  },
  {
    id: 'curavia',
    kind: 'webflow',
    slug: { en: 'curavia', tr: 'curavia' },
    name: { en: 'Curavia', tr: 'Curavia' },
    tagline: { en: 'Webflow template', tr: 'Webflow şablonu' },
    audience: {
      en: 'Webflow template for health tourism clinics',
      tr: 'Sağlık turizmi klinikleri için Webflow şablonu'
    },
    seoTitle: {
      en: 'Curavia: Webflow Template for Health Tourism Clinics',
      tr: 'Curavia: Sağlık Turizmi Klinikleri için Webflow Şablonu'
    },
    seoDesc: {
      en: 'Webflow template for dental, hair transplant and aesthetic clinics with patients from abroad: four homes, sector colour themes, a smile plan builder, a graft estimator and a face map.',
      tr: 'Yurt dışından hasta ağırlayan diş, saç ekimi ve estetik klinikleri için Webflow şablonu: dört ana sayfa, sektör renk temaları, gülüş planı, greft hesaplayıcı ve yüz haritası.'
    },
    lead: {
      en: 'A premium Webflow template for dental, hair transplant and facial aesthetics clinics that treat patients from abroad. It answers what patients ask before they book: what it costs, how many days it takes, what they can do while they heal and what happens if something goes wrong. Start from the Hub, or from a Dental, Hair or Aesthetic home with its own colours, content and planning tool.',
      tr: 'Yurt dışından hasta ağırlayan diş, saç ekimi ve yüz estetiği klinikleri için premium bir Webflow şablonu. Hastaların karar vermeden önce sorduğu soruları yanıtlar: ne kadar tutar, kaç gün sürer, iyileşirken neler yapılabilir ve bir sorun çıkarsa ne olur. Hub ile ya da kendi renkleri, içeriği ve planlama aracı olan Diş, Saç veya Estetik ana sayfasıyla başlayın.'
    },
    facts: {
      en: ['4 homes and 18 inner pages', '3 sector themes and tools', '6 CMS collections', 'No custom code'],
      tr: ['4 ana sayfa ve 18 iç sayfa', '3 sektör teması ve aracı', '6 CMS koleksiyonu', 'Özel kod yok']
    },
    highlights: {
      en: ['Dental, Hair and Aesthetic homes, each in its own colours', 'Smile plan builder, graft estimator and face map', 'Theme chips that recolour a page in one click', 'Price tabs in GBP, EUR and USD'],
      tr: ['Kendi renkleriyle Diş, Saç ve Estetik ana sayfaları', 'Gülüş planı, greft hesaplayıcı ve yüz haritası', 'Sayfayı tek tıkla yeniden renklendiren tema çipleri', 'GBP, EUR ve USD fiyat sekmeleri']
    },
    preview: 'https://curavia-56d980.webflow.io',
    statusNote: { en: 'Coming soon to the Webflow Marketplace', tr: "Yakında Webflow Marketplace'te" },
    statusShort: { en: 'Coming soon', tr: 'Yakında' },
    // When Webflow lists Curavia, add `price: 99` and set store.url to the Marketplace page: every page switches to the buy button.
    store: { url: '', text: WEBFLOW_TEXT },
    // The separate Framer build, on sale now: shown next to the Webflow status until Webflow lists Curavia.
    framer: { price: 69, url: 'https://www.framer.com/marketplace/templates/curavia/', preview: 'https://curavia.framer.website' },
    previewNote: {
      en: 'Clinic names, doctors, photos, prices, ratings and patient stories in the preview are sample content.',
      tr: 'Önizlemedeki klinik adı, hekimler, fotoğraflar, fiyatlar, puanlar ve hasta hikayeleri örnek içeriktir.'
    },
    light: true,
    og: '/images/og/curavia.jpg',
    img: {
      hero: pic(`${CV}/homes.webp`, 760, 500, 'The four Curavia homes: the Hub, Dental in ocean blue, Hair in forest green and Aesthetic in plum', 'Dört Curavia ana sayfası: Hub, okyanus mavisi Diş, orman yeşili Saç ve mürdüm rengi Estetik'),
      card: pic(`${CV}/homes-card.webp`, 760, 420, 'The four Curavia homes for multi-specialty, dental, hair and aesthetic clinics', 'Çok branşlı, diş, saç ve estetik klinikleri için dört Curavia ana sayfası')
    },
    overview: {
      h: { en: 'Built around the questions patients ask', tr: 'Hastaların sorduğu sorular üzerine kurulu' },
      p: {
        en: 'Patients who travel for treatment want to know the price, the number of days, what they can do while they heal and what happens if something goes wrong. Curavia gives each of those its own page.',
        tr: 'Tedavi için seyahat eden hasta fiyatı, kaç gün süreceğini, iyileşirken neler yapabileceğini ve bir sorun çıkarsa ne olacağını bilmek ister. Curavia bunların her birine ayrı bir sayfa ayırır.'
      },
      items: {
        en: [
          ['Four homes, one template', 'A Hub for clinics with several specialties, plus Dental, Hair and Aesthetic homes, each with its own layout, photos, copy and treatments.'],
          ['Sector colours in one click', 'Each specialty has its own palette through Webflow variable modes. Theme chips on the Hub recolour the whole page, menu and footer included.'],
          ['A planning tool per specialty', 'A smile plan builder for dental, a Norwood graft estimator for hair, and a face map with a downtime chart for aesthetics.'],
          ['Prices in three currencies', 'Price tables switch between pounds, euros and dollars, with the typical price at home next to yours.'],
          ['Day-by-day trip planner', 'A sample week from airport pick-up to the flight home, with clinic visits, time in the chair and free days.'],
          ['Recovery planner', 'What patients can do on each day after treatment, from swimming and sunbathing to flying home, for dental work and hair transplants.'],
          ['Treatment finder', 'Three questions about what to change, how long they can stay and what matters most, then three matches with prices and days.'],
          ['Blurred before and after', 'Case photos stay blurred until the visitor chooses to view them. Every case lists treatment, units, days in clinic and age range.'],
          ['Written guarantee', 'A guarantee page built around a certificate patients take home, with the cover for each treatment.'],
          ['Referral programme', 'A refer-a-friend page with the reward for both sides, a code card and a form.'],
          ['Patients mega menu', 'Packages, guarantee, finder, destination guide, FAQs and patient stories, one click from every page.'],
          ['No custom code', 'Every animation uses native Webflow interactions and every colour comes from Webflow variables.']
        ],
        tr: [
          ['Dört ana sayfa, tek şablon', 'Birden fazla alanda çalışan klinikler için bir Hub; ayrıca her biri kendi düzeni, fotoğrafları, metni ve tedavileriyle Diş, Saç ve Estetik ana sayfaları.'],
          ['Tek tıkla sektör renkleri', "Her alanın Webflow değişken modlarıyla kendi paleti var. Hub'daki tema çipleri menü ve footer dahil bütün sayfayı yeniden renklendirir."],
          ['Her alana bir planlama aracı', 'Diş için gülüş planı oluşturucu, saç için Norwood greft hesaplayıcı, estetik için iyileşme süresi grafiğiyle yüz haritası.'],
          ['Üç para biriminde fiyat', 'Fiyat tabloları sterlin, euro ve dolar arasında geçiş yapar; hastanın kendi ülkesindeki tipik fiyat yanında görünür.'],
          ['Gün gün seyahat planı', 'Havalimanı karşılamasından dönüş uçuşuna örnek bir hafta: klinik ziyaretleri, koltukta geçen süre ve serbest günler.'],
          ['İyileşme planı', 'Tedaviden sonraki her gün neler yapılabileceği: yüzmeden güneşlenmeye, eve dönüş uçuşuna kadar; diş tedavisi ve saç ekimi için ayrı ayrı.'],
          ['Tedavi bulucu', 'Neyi değiştirmek istediği, ne kadar kalabileceği ve onun için neyin önemli olduğu üzerine üç soru; ardından fiyat ve gün sayısıyla üç öneri.'],
          ['Bulanık önce ve sonra', 'Vaka fotoğrafları ziyaretçi açmayı seçene kadar bulanık kalır. Her vakada tedavi, ünite, klinikte geçen gün ve yaş aralığı yazar.'],
          ['Yazılı garanti', 'Hastanın eve götürdüğü bir sertifika etrafında kurulu garanti sayfası ve her tedavinin garanti kapsamı.'],
          ['Tavsiye programı', 'İki taraf için ödül, kod kartı ve form içeren arkadaşını getir sayfası.'],
          ['Hastalar için mega menü', 'Paketler, garanti, tedavi bulucu, destinasyon rehberi, SSS ve hasta hikayeleri her sayfadan tek tık uzakta.'],
          ['Özel kod yok', "Tüm animasyonlar Webflow'un kendi etkileşimleriyle yapıldı, tüm renkler Webflow değişkenlerinden geliyor."]
        ]
      }
    },
    sections: [
      {
        img: pic(`${CV}/hub-themes.webp`, 760, 514, 'Choose your clinic band with dental, hair and aesthetic cards and theme chips', 'Diş, saç ve estetik kartları ve tema çipleriyle Kliniğini seç bandı'),
        h: { en: 'Pick a specialty and the site follows', tr: 'Alanı seçin, site ona uysun' },
        p: {
          en: 'The Hub opens with a Choose your clinic band: three cards in their own colours, each with a starting price and the tools of that specialty. Theme chips recolour the page in one click, and a Homes menu leads to each specialty home.',
          tr: 'Hub, Kliniğini seç bandıyla açılır: her biri kendi renginde, başlangıç fiyatı ve o alanın araçlarıyla üç kart. Tema çipleri sayfayı tek tıkla yeniden renklendirir, Homes menüsü her alanın ana sayfasına götürür.'
        },
        list: {
          en: ['Hub: petrol and citrine', 'Dental: ocean blue and aqua', 'Hair: forest green and copper', 'Aesthetic: plum and rose gold, with serif headings'],
          tr: ['Hub: petrol ve citrine', 'Diş: okyanus mavisi ve aqua', 'Saç: orman yeşili ve bakır', 'Estetik: mürdüm ve rose gold, serif başlıklarla']
        }
      },
      {
        img: pic(`${CV}/smile-builder.webp`, 760, 493, 'Smile plan builder result for 20 emax laminate veneers with price, UK price, saving and stay', '20 emax laminate veneer için fiyat, İngiltere fiyatı, tasarruf ve kalış süresiyle gülüş planı sonucu'),
        h: { en: 'A smile plan in two taps', tr: 'İki dokunuşta gülüş planı' },
        p: {
          en: 'On the Dental home, visitors pick emax laminate veneers, zirconium crowns or emax crowns, then 6, 8, 10, 16 or 20 teeth. The result shows the price next to the typical UK price, the saving, the days in clinic and the hotel nights, with a drawing of the teeth in the plan. A shade and style picker sits next to it.',
          tr: 'Diş ana sayfasında ziyaretçi emax laminate veneer, zirkonyum kron ya da emax kron seçer, ardından 6, 8, 10, 16 veya 20 diş. Sonuçta fiyat, İngiltere fiyatı, tasarruf, klinikte geçen gün ve otel geceleri, plandaki dişlerin çizimiyle birlikte görünür. Yanında renk ve stil seçici yer alır.'
        }
      },
      {
        img: pic(`${CV}/graft-estimator.webp`, 760, 534, 'Norwood graft estimator with Norwood 5 selected and its graft range, sessions and price', 'Norwood 5 seçiliyken greft aralığı, seans ve fiyat gösteren Norwood greft hesaplayıcı'),
        h: { en: 'A graft estimate before the first photo', tr: 'İlk fotoğraftan önce greft tahmini' },
        p: {
          en: 'The Hair home has a Norwood estimator: eight stages, each with a typical graft range, sessions, technique, price and a UK comparison. A hairline designer shows four shapes on a face, and a timeline walks through twelve months of growth.',
          tr: 'Saç ana sayfasında Norwood hesaplayıcı var: her biri tipik greft aralığı, seans, teknik, fiyat ve İngiltere karşılaştırması olan sekiz evre. Saç çizgisi tasarımcısı yüz üzerinde dört şekil gösterir, zaman çizelgesi on iki aylık büyümeyi anlatır.'
        }
      },
      {
        img: pic(`${CV}/face-map.webp`, 760, 476, 'Face map with the lips zone selected, showing lip filler price, downtime and how long it lasts', 'Dudak bölgesi seçili yüz haritası: dudak dolgusu fiyatı, iyileşme süresi ve kalıcılık'),
        h: { en: 'A face map for aesthetics', tr: 'Estetik için yüz haritası' },
        p: {
          en: 'On the Aesthetic home, visitors tap one of ten zones to see the usual treatment, an estimated price, the downtime, how long results last and the session time. A downtime chart compares eight treatments, so patients can plan photos, flights and events around them.',
          tr: 'Estetik ana sayfasında ziyaretçi on bölgeden birine dokunur ve olağan tedaviyi, tahmini fiyatı, iyileşme süresini, sonucun ne kadar sürdüğünü ve seans süresini görür. İyileşme süresi grafiği sekiz tedaviyi karşılaştırır; hasta fotoğraf, uçuş ve etkinlik planını buna göre yapar.'
        }
      },
      {
        img: pic(`${CV}/finder.webp`, 760, 520, 'Treatment finder results showing three matches with prices and days', 'Fiyat ve gün sayısıyla üç öneri gösteren tedavi bulucu sonuçları'),
        h: { en: 'A treatment finder in three questions', tr: 'Üç soruda tedavi bulucu' },
        p: {
          en: 'Visitors who are not sure what they need answer three questions and get their three best matches, each with a starting price, the days it takes and a link to the treatment. A note reminds them that the result is a starting point, not a diagnosis.',
          tr: 'Neye ihtiyacı olduğundan emin olmayan ziyaretçi üç soruyu yanıtlar ve başlangıç fiyatı, süresi ve tedavi sayfası bağlantısıyla en uygun üç seçeneği görür. Bir not, sonucun teşhis değil bir başlangıç noktası olduğunu hatırlatır.'
        }
      },
      {
        img: pic(`${CV}/before-after.webp`, 760, 530, 'Before and after case cards, one opened and one still blurred', 'Biri açılmış, biri hâlâ bulanık önce ve sonra vaka kartları'),
        h: { en: 'Before and after, shown with care', tr: 'Önce ve sonra, özenle' },
        p: {
          en: 'Case photos stay blurred until the visitor hovers or taps to view them. Each case card lists the treatment, the number of units, the days in clinic and the age range, so patients can compare it with their own plan.',
          tr: 'Vaka fotoğrafları ziyaretçi üzerine gelene ya da dokunana kadar bulanık kalır. Her vaka kartında tedavi, ünite sayısı, klinikte geçen gün ve yaş aralığı yazar; hasta kendi planıyla karşılaştırabilir.'
        }
      },
      {
        dark: true,
        img: pic(`${CV}/guarantee.webp`, 760, 500, 'Guarantee page with a written treatment guarantee certificate', 'Yazılı tedavi garanti sertifikası olan garanti sayfası'),
        h: { en: 'A guarantee patients can hold', tr: 'Hastanın elinde tutabileceği garanti' },
        p: {
          en: 'The guarantee page centres on a certificate with the patient, treatment, units, guarantee period and signatures, next to the cover for each treatment and how aftercare works once the patient is home.',
          tr: 'Garanti sayfasının merkezinde hasta, tedavi, ünite, garanti süresi ve imzaların yer aldığı bir sertifika var; yanında her tedavinin garanti kapsamı ve hasta evine döndükten sonraki bakım süreci.'
        }
      },
      {
        img: pic(`${CV}/treatment-page.webp`, 760, 520, 'Smile makeover treatment page with price comparison, stay length and guarantee', 'Fiyat karşılaştırması, kalış süresi ve garantiyle gülüş tasarımı tedavi sayfası'),
        h: { en: 'Treatments, prices and stays from the CMS', tr: "Tedaviler, fiyatlar ve kalış süreleri CMS'ten" },
        p: {
          en: 'Each treatment page comes from the CMS, with the starting price, the typical price at home, stay length, visits needed, guarantee and recovery. Six collections hold the content:',
          tr: "Her tedavi sayfası CMS'ten gelir: başlangıç fiyatı, hastanın ülkesindeki tipik fiyat, kalış süresi, gereken ziyaret, garanti ve iyileşme. İçerik altı koleksiyonda tutulur:"
        },
        list: {
          en: ['Treatments', 'Categories', 'Doctors', 'Patient stories', 'Blog', 'FAQs'],
          tr: ['Tedaviler', 'Kategoriler', 'Hekimler', 'Hasta hikayeleri', 'Blog', 'SSS']
        }
      },
      {
        img: pic(`${CV}/mega-menu.webp`, 760, 500, 'Patients mega menu open over the Curavia home page', 'Curavia ana sayfasında açık Patients mega menüsü'),
        h: { en: 'Everything patients look for, one menu away', tr: 'Hastaların aradığı her şey tek menüde' },
        p: {
          en: 'The Patients mega menu groups packages, guarantee, treatment finder, referrals, destination guide, quality and outcomes, FAQs and patient stories, with a reply time note at the bottom.',
          tr: "Patients mega menüsü paketleri, garantiyi, tedavi bulucuyu, tavsiye programını, destinasyon rehberini, kalite ve sonuçları, SSS'yi ve hasta hikayelerini bir araya getirir; en altta yanıt süresi notu yer alır."
        }
      }
    ],
    included: [
      {
        h: { en: 'What is in the template', tr: 'Şablonda neler var' },
        items: {
          en: ['4 homes: Hub, Dental, Hair and Aesthetic', '18 inner pages, from Prices and Your Trip to Guarantee, Refer a Friend and Privacy Policy', '6 CMS collections, each with its template page', 'Style guide, licences and changelog pages, plus 404 and password pages', 'An instructions page with a 3-step guide for a one-specialty clinic and what to replace before launch'],
          tr: ['4 ana sayfa: Hub, Diş, Saç ve Estetik', 'Fiyatlar ve seyahat planından garanti, tavsiye programı ve gizlilik politikasına 18 iç sayfa', 'Her biri kendi şablon sayfasıyla 6 CMS koleksiyonu', 'Stil rehberi, lisanslar ve sürüm notları sayfaları; ayrıca 404 ve şifre sayfaları', 'Tek alanlı klinik için 3 adımlık rehber ve yayından önce değiştirilecekleri listeleyen talimatlar sayfası']
        }
      },
      {
        h: { en: 'Built to hand over', tr: 'Teslime hazır' },
        items: {
          en: ['Native Webflow interactions only, with no custom code', 'Every colour from nine Base variables, with a mode for each specialty', 'A WhatsApp button on every page', 'Designed for desktop, tablet and phone', 'Sample content in every collection, ready to replace'],
          tr: ["Sadece Webflow'un kendi etkileşimleri, özel kod yok", 'Tüm renkler dokuz Base değişkeninden, her alan için ayrı modla', 'Her sayfada WhatsApp düğmesi', 'Masaüstü, tablet ve telefon için tasarlandı', 'Her koleksiyonda değiştirmeye hazır örnek içerik']
        }
      }
    ],
    faq: {
      en: [
        ['When can I get Curavia?', 'Curavia is coming to the Webflow Marketplace soon. You can explore the full live preview today. Write to info@silitlabs.com if you would like to hear the day it is listed.'],
        ['Who is it for?', 'Clinics that treat international patients for dental work, hair transplants or facial aesthetics, and the designers and agencies who build their sites.'],
        ['Can I use it for only one specialty?', 'Yes. Make the Dental, Hair or Aesthetic home your home page and follow the three steps on the Instructions page: set the home, apply its theme to every page and remove what you do not offer. Colours, fonts and tools follow.'],
        ['Can visitors switch between specialties?', 'On the Hub, theme chips recolour the page in one click and the Homes menu links to each specialty home. A clinic with one specialty can remove both.'],
        ['Is the content in the preview real?', 'No. Clinic names, doctors, photos, prices, ratings and patient stories are sample content for you to replace with your own. Have medical and guarantee texts checked by your clinicians before launch.'],
        ['Do I need to write code?', 'No. Everything is built with native Webflow elements, CMS collections and interactions, so you edit it all in the Designer and the Editor.']
      ],
      tr: [
        ["Curavia'yı ne zaman alabilirim?", "Curavia yakında Webflow Marketplace'te. Canlı önizlemenin tamamını bugün inceleyebilirsiniz. Listelendiği gün haber almak isterseniz info@silitlabs.com adresine yazın."],
        ['Kimler için?', 'Diş tedavisi, saç ekimi ya da yüz estetiği için yurt dışından hasta ağırlayan klinikler ve bu kliniklerin sitelerini kuran tasarımcılar ve ajanslar için.'],
        ['Sadece tek bir alan için kullanabilir miyim?', 'Evet. Diş, Saç ya da Estetik ana sayfasını ana sayfanız yapın ve talimatlar sayfasındaki üç adımı izleyin: ana sayfayı ayarlayın, temasını tüm sayfalara uygulayın ve sunmadıklarınızı kaldırın. Renkler, fontlar ve araçlar buna uyar.'],
        ['Ziyaretçiler alanlar arasında geçiş yapabilir mi?', "Hub'da tema çipleri sayfayı tek tıkla yeniden renklendirir, Homes menüsü her alanın ana sayfasına bağlanır. Tek alanda çalışan klinik ikisini de kaldırabilir."],
        ['Önizlemedeki içerik gerçek mi?', 'Hayır. Klinik adı, hekimler, fotoğraflar, fiyatlar, puanlar ve hasta hikayeleri kendi içeriğinizle değiştireceğiniz örnek içeriktir. Tıbbi ve garanti metinlerini yayına almadan önce hekimlerinize kontrol ettirin.'],
        ['Kod yazmam gerekiyor mu?', "Hayır. Her şey Webflow'un kendi öğeleri, CMS koleksiyonları ve etkileşimleriyle kuruldu; tamamını Designer ve Editor'da düzenlersiniz."]
      ]
    },
    related: {
      en: [['Open the live preview', 'https://curavia-56d980.webflow.io'], ['AI SEO Deck: see whether AI recommends your clinic', '/webflow-apps/ai-seo-deck/'], ['All Webflow apps', '/webflow-apps/'], ['Framer vs Webflow: what we learned building on both', '/guides/framer-vs-webflow/']],
      tr: [['Canlı önizlemeyi açın', 'https://curavia-56d980.webflow.io'], ['AI SEO Deck: yapay zeka kliniğinizi öneriyor mu? (EN)', '/webflow-apps/ai-seo-deck/', 'en'], ['Klinik kitleri', '/tr/klinik-kitleri/']]
    }
  },
  {
    id: 'sessa',
    kind: 'webflow',
    slug: { en: 'sessa', tr: 'sessa' },
    name: { en: 'Sessa', tr: 'Sessa' },
    tagline: { en: 'Webflow template', tr: 'Webflow şablonu' },
    audience: {
      en: 'Webflow template for coaches and advisors',
      tr: 'Koçlar ve danışmanlar için Webflow şablonu'
    },
    seoTitle: {
      en: 'Sessa: Webflow Template for Coaches, Therapists and Advisors',
      tr: 'Sessa: Koçlar, Terapistler ve Danışmanlar için Webflow Şablonu'
    },
    seoDesc: {
      en: 'Webflow template for coaches, nutritionists, therapists and financial planners: four homes with their own 3D hero, colours and display font, a booking card, and programs and posts in the CMS.',
      tr: "Koçlar, beslenme uzmanları, terapistler ve finansal planlamacılar için Webflow şablonu: kendi 3D hero sahnesi, renkleri ve başlık fontu olan dört ana sayfa, randevu kartı, CMS'te programlar ve yazılar."
    },
    lead: {
      en: 'A Webflow template for people who sell their time and expertise: coaches, nutritionists, therapists and financial planners. Visitors see who you are, how you work and what it costs, then pick a time for a free intro call. Start from the home closest to your practice, each with its own colours, display font and 3D hero scene.',
      tr: 'Zamanını ve uzmanlığını satanlar için bir Webflow şablonu: koçlar, beslenme uzmanları, terapistler ve finansal planlamacılar. Ziyaretçi kim olduğunuzu, nasıl çalıştığınızı ve ne kadar tuttuğunu görür, ardından ücretsiz bir tanışma görüşmesi için saat seçer. Pratiğinize en yakın ana sayfadan başlayın; her birinin kendi renkleri, başlık fontu ve 3D hero sahnesi var.'
    },
    facts: {
      en: ['4 homes and 7 inner pages', '4 colour and font themes', '2 CMS collections', 'Calm for reduced motion'],
      tr: ['4 ana sayfa ve 7 iç sayfa', '4 renk ve font teması', '2 CMS koleksiyonu', 'Hareket azaltma ayarına uyar']
    },
    highlights: {
      en: ['Business, Nutrition, Therapy and Finance homes', 'A looping 3D hero scene for every niche', 'A booking card and an intake form', 'Programs and posts from the CMS'],
      tr: ['İş koçluğu, Beslenme, Terapi ve Finans ana sayfaları', 'Her alan için döngüde oynayan 3D hero sahnesi', 'Randevu kartı ve ön görüşme formu', "CMS'ten programlar ve yazılar"]
    },
    preview: 'https://sessa.webflow.io',
    statusNote: { en: 'Coming soon to the Webflow Marketplace', tr: "Yakında Webflow Marketplace'te" },
    statusShort: { en: 'Coming soon', tr: 'Yakında' },
    // When Webflow lists Sessa, add `price` and set store.url to the Marketplace page: every page switches to the buy button.
    store: { url: '', text: WEBFLOW_TEXT },
    // The separate Framer build, on sale now: shown next to the Webflow status until Webflow lists Sessa.
    framer: { price: 79, url: 'https://www.framer.com/marketplace/templates/sessa/', preview: 'https://sessa.framer.website' },
    previewNote: {
      en: 'Names, photos, programs, prices and reviews in the preview are sample content.',
      tr: 'Önizlemedeki isimler, fotoğraflar, programlar, fiyatlar ve yorumlar örnek içeriktir.'
    },
    light: true,
    og: '/images/og/sessa.jpg',
    img: {
      hero: pic(`${SS}/homes.webp`, 760, 500, 'The four Sessa homes: Business coaching in navy and brass, Nutrition in sage, Therapy in lavender and Finance in deep green', 'Dört Sessa ana sayfası: lacivert ve pirinç İş koçluğu, adaçayı yeşili Beslenme, lavanta Terapi ve koyu yeşil Finans'),
      card: pic(`${SS}/homes-card.webp`, 760, 420, 'The four Sessa homes for coaches, nutritionists, therapists and financial planners', 'Koçlar, beslenme uzmanları, terapistler ve finansal planlamacılar için dört Sessa ana sayfası')
    },
    overview: {
      h: { en: 'Made for people who sell their time', tr: 'Zamanını satanlar için' },
      p: {
        en: 'A coaching or therapy site has one job: help a visitor trust you enough to book a first call. Sessa shows who you are, how you work and what it costs, and keeps the booking one tap away on every page.',
        tr: 'Koçluk ya da terapi sitesinin tek bir işi var: ziyaretçinin ilk görüşmeyi ayırtacak kadar size güvenmesini sağlamak. Sessa kim olduğunuzu, nasıl çalıştığınızı ve ne kadar tuttuğunu gösterir; randevu her sayfada bir dokunuş uzakta kalır.'
      },
      items: {
        en: [
          ['Four homes, one system', 'Business coaching, Nutrition, Therapy and Finance homes, each with its own copy, hero scene and programs, all built from the same components.'],
          ['A theme in one place', 'Colours and the display font come from one Theme variable collection with a mode per home, so a rebrand is a few edits in the Variables panel.'],
          ['A 3D hero for every niche', 'Each home opens with a looping 3D scene in an arch, with its own play and pause button, next to a three slide hero you can swipe on touch.'],
          ['Booking in a minute', 'The Book page pairs a booking card that shows the flow with an intake form. On your site, the card becomes your scheduler embed.'],
          ['Programs from the CMS', 'Each program has its price, format, sessions, who it is for and what is included, with its own designed page.'],
          ['Posts with their own covers', 'Articles carry a topic, practice, author and read time, with twelve unique 3D covers. Each home shows the newest posts for its practice.'],
          ['Icons that draw themselves', 'Line icons draw on scroll and again on hover, statements reveal word by word and photos move with a light parallax.'],
          ['A Homes menu everywhere', 'The navbar, the floating nav and the footer link all four homes, each name set in its own display font.'],
          ['Back to top with progress', 'A Back to top button with a reading progress ring returns keyboard focus to the navigation.'],
          ['Pages that do the selling', 'About, Programs, Pricing, FAQ, Resources and Contact, plus a full screen 404 and a styled password page.'],
          ['Calm for reduced motion', 'Animations stop for visitors who ask their device for less motion, and the hero slider and video start paused for them.'],
          ['Built the Webflow way', 'Variables for colours, fonts, sizes and radii, components for the navbar, floating nav, footer, booking card and buttons, and fonts uploaded in Site settings.']
        ],
        tr: [
          ['Dört ana sayfa, tek sistem', 'Her biri kendi metni, hero sahnesi ve programlarıyla İş koçluğu, Beslenme, Terapi ve Finans ana sayfaları; hepsi aynı bileşenlerle kurulu.'],
          ['Tema tek bir yerde', 'Renkler ve başlık fontu, her ana sayfa için bir modu olan tek bir Theme değişken koleksiyonundan gelir; marka değişikliği Variables panelinde birkaç düzenlemedir.'],
          ['Her alana bir 3D hero', 'Her ana sayfa, kendi oynat ve duraklat düğmesiyle kemer içinde döngüde oynayan bir 3D sahneyle açılır; yanında dokunmatik ekranda kaydırılabilen üç slaytlık bir hero var.'],
          ['Bir dakikada randevu', 'Book sayfası akışı gösteren bir randevu kartını ön görüşme formuyla eşleştirir. Kendi sitenizde kartın yerine randevu aracınızın kodu gelir.'],
          ["CMS'ten programlar", 'Her programın fiyatı, formatı, seansları, kime uygun olduğu ve neleri kapsadığı yazar; her birinin kendi tasarlanmış sayfası var.'],
          ['Kendi kapaklarıyla yazılar', 'Yazılarda konu, alan, yazar ve okuma süresi yer alır; on iki özgün 3D kapakla gelir. Her ana sayfa kendi alanının en yeni yazılarını gösterir.'],
          ['Kendini çizen ikonlar', 'Çizgi ikonlar kaydırınca ve üzerine gelince yeniden çizilir, cümleler kelime kelime belirir, fotoğraflar hafif bir paralaksla hareket eder.'],
          ['Her yerde Homes menüsü', 'Navbar, kayan menü ve footer dört ana sayfaya da bağlanır; her ad kendi başlık fontuyla yazılır.'],
          ['İlerlemeli başa dön', 'Okuma ilerlemesi halkası olan Başa dön düğmesi, klavye odağını menüye geri getirir.'],
          ['Satışı yapan sayfalar', 'Hakkında, Programlar, Fiyatlar, SSS, Kaynaklar ve İletişim; ayrıca tam ekran 404 ve tasarlanmış şifre sayfası.'],
          ['Hareket azaltma ayarına saygı', 'Cihazından daha az hareket isteyen ziyaretçide animasyonlar durur; hero slaytı ve videosu da duraklatılmış açılır.'],
          ["Webflow'a uygun kurulum", "Renkler, fontlar, boyutlar ve köşe yarıçapları için değişkenler; navbar, kayan menü, footer, randevu kartı ve düğmeler için bileşenler; fontlar Site settings'e yüklü."]
        ]
      }
    },
    sections: [
      {
        img: pic(`${SS}/display-fonts.webp`, 760, 475, 'Display fonts for the four Sessa homes: Newsreader, Fraunces, Petrona and Bodoni Moda', 'Dört Sessa ana sayfasının başlık fontları: Newsreader, Fraunces, Petrona ve Bodoni Moda'),
        h: { en: 'One theme, a voice for each home', tr: 'Tek tema, her ana sayfaya bir ses' },
        p: {
          en: 'Each home takes its colours and display font from its own mode of one Theme collection: Newsreader for business coaching, Fraunces for nutrition, Petrona for therapy and Bodoni Moda for finance. Body text stays in Google Sans everywhere.',
          tr: 'Her ana sayfa renklerini ve başlık fontunu tek bir Theme koleksiyonundaki kendi modundan alır: iş koçluğu için Newsreader, beslenme için Fraunces, terapi için Petrona, finans için Bodoni Moda. Gövde metni her yerde Google Sans olarak kalır.'
        },
        list: {
          en: ['Business coaching: navy and brass', 'Nutrition: sage and terracotta', 'Therapy: lavender', 'Finance: deep green'],
          tr: ['İş koçluğu: lacivert ve pirinç', 'Beslenme: adaçayı yeşili ve kiremit', 'Terapi: lavanta', 'Finans: koyu yeşil']
        }
      },
      {
        img: pic(`${SS}/business-home.webp`, 760, 475, 'Sessa business coaching home with the 3D hero scene in an arch, slide tabs and a pause button', 'Kemer içindeki 3D hero sahnesi, slayt sekmeleri ve duraklat düğmesiyle Sessa iş koçluğu ana sayfası'),
        h: { en: 'A hero that moves', tr: 'Hareket eden bir hero' },
        p: {
          en: 'The home hero is a three slide slider with tabs, a progress bar, a pause button and swipe on touch. Next to it, a 3D scene loops inside an arch, with its own play and pause button and two chips that float above it.',
          tr: 'Ana sayfa herosu sekmeleri, ilerleme çubuğu, duraklat düğmesi ve dokunmatik kaydırması olan üç slaytlık bir slider. Yanında kemer içinde döngüde oynayan bir 3D sahne var; kendi oynat ve duraklat düğmesi ve üstünde süzülen iki çiple.'
        }
      },
      {
        img: pic(`${SS}/programs.webp`, 760, 475, 'Three Sessa program cards with session length, what is included and the price', 'Seans süresi, kapsam ve fiyatla üç Sessa program kartı'),
        h: { en: 'Programs people can compare', tr: 'Karşılaştırılabilen programlar' },
        p: {
          en: 'Program cards show the session length, the rhythm, what is included and the price, with the most chosen program in the middle. Every card opens its own program page from the CMS.',
          tr: "Program kartları seans süresini, sıklığı, kapsamı ve fiyatı gösterir; en çok tercih edilen program ortada durur. Her kart CMS'ten gelen kendi program sayfasını açar."
        }
      },
      {
        dark: true,
        img: pic(`${SS}/booking.webp`, 760, 475, 'Sessa booking card with a December calendar, time slots and a confirm button', 'Aralık takvimi, saatler ve onay düğmesiyle Sessa randevu kartı'),
        h: { en: 'Book in a minute', tr: 'Bir dakikada randevu' },
        p: {
          en: 'A booking card walks through picking a day and a time, and three steps say what happens after the call. On your site, the card becomes your scheduler embed, with the intake form next to it.',
          tr: 'Randevu kartı gün ve saat seçimini gösterir, üç adım da görüşmeden sonra ne olacağını anlatır. Kendi sitenizde kartın yerine randevu aracınızın kodu gelir, ön görüşme formu yanında kalır.'
        }
      }
    ],
    included: [
      {
        h: { en: 'What is in the template', tr: 'Şablonda neler var' },
        items: {
          en: ['4 homes: Business coaching, Nutrition, Therapy and Finance', '7 inner pages: About, Programs, Pricing, FAQ, Book, Resources and Contact', '2 CMS collections, Programs and Posts, each with its template page', 'Style guide, instructions, licenses and changelog pages, plus 404 and password pages', '4 looping 3D hero videos and 12 unique 3D article covers'],
          tr: ['4 ana sayfa: İş koçluğu, Beslenme, Terapi ve Finans', '7 iç sayfa: Hakkında, Programlar, Fiyatlar, SSS, Randevu, Kaynaklar ve İletişim', 'Her biri kendi şablon sayfasıyla 2 CMS koleksiyonu: Programlar ve Yazılar', 'Stil rehberi, talimatlar, lisanslar ve sürüm notları sayfaları; ayrıca 404 ve şifre sayfaları', '4 döngülü 3D hero videosu ve 12 özgün 3D yazı kapağı']
        }
      },
      {
        h: { en: 'Built to hand over', tr: 'Teslime hazır' },
        items: {
          en: ['Colours, fonts, sizes and radii as Webflow variables', 'Navbar, floating nav, footer, booking card and buttons as components', 'Forms with labels, real placeholders and custom success and error messages', 'Motion with GSAP from the Webflow CDN, documented on the Instructions page', 'Designed for desktop, tablet and phone'],
          tr: ['Renkler, fontlar, boyutlar ve köşe yarıçapları Webflow değişkenlerinde', 'Navbar, kayan menü, footer, randevu kartı ve düğmeler bileşen olarak', 'Etiketli, gerçek örnek metinli ve özel başarı ve hata mesajlı formlar', "Webflow CDN'inden GSAP ile hareket, talimatlar sayfasında anlatılıyor", 'Masaüstü, tablet ve telefon için tasarlandı']
        }
      }
    ],
    faq: {
      en: [
        ['When can I get Sessa?', 'Sessa is coming to the Webflow Marketplace soon. You can explore the full live preview today. Write to info@silitlabs.com if you would like to hear the day it is listed.'],
        ['Who is it for?', 'Coaches, nutritionists, therapists, financial planners and other advisors who sell their time, and the designers who build their sites.'],
        ['Can I use only one home?', 'Yes. Make the home closest to your practice your home page, apply its theme to every page and remove the homes you do not need. The Instructions page walks through themes, fonts, video, booking and the CMS.'],
        ['Does it work with my booking tool?', 'The Book page has a booking card that shows how booking will feel. Replace it with the embed from your scheduler and keep the intake form next to it.'],
        ['Is the content in the preview real?', 'No. Names, photos, programs, prices and reviews are sample content for you to replace with your own.'],
        ['Do I need to write code?', 'No. Pages, CMS, forms and menus are native Webflow. The motion comes from a documented GSAP script in the site footer code, which you can keep as it is.']
      ],
      tr: [
        ["Sessa'yı ne zaman alabilirim?", "Sessa yakında Webflow Marketplace'te. Canlı önizlemenin tamamını bugün inceleyebilirsiniz. Listelendiği gün haber almak isterseniz info@silitlabs.com adresine yazın."],
        ['Kimler için?', 'Zamanını satan koçlar, beslenme uzmanları, terapistler, finansal planlamacılar ve diğer danışmanlar ile onların sitelerini kuran tasarımcılar için.'],
        ['Sadece bir ana sayfa kullanabilir miyim?', 'Evet. Pratiğinize en yakın ana sayfayı ana sayfanız yapın, temasını tüm sayfalara uygulayın ve gerek duymadığınız ana sayfaları kaldırın. Talimatlar sayfası temaları, fontları, videoyu, randevuyu ve CMS\'i adım adım anlatır.'],
        ['Kendi randevu aracımla çalışır mı?', 'Book sayfasındaki randevu kartı, randevunun nasıl görüneceğini gösterir. Yerine randevu aracınızın kodunu koyun, ön görüşme formu yanında kalsın.'],
        ['Önizlemedeki içerik gerçek mi?', 'Hayır. İsimler, fotoğraflar, programlar, fiyatlar ve yorumlar kendi içeriğinizle değiştireceğiniz örnek içeriktir.'],
        ['Kod yazmam gerekiyor mu?', 'Hayır. Sayfalar, CMS, formlar ve menüler Webflow\'un kendi öğeleriyle kurulu. Hareketler, site footer kodundaki açıklamalı bir GSAP betiğinden gelir; olduğu gibi bırakabilirsiniz.']
      ]
    },
    related: {
      en: [['Open the live preview', 'https://sessa.webflow.io'], ['Curavia: Webflow template for clinics', '/templates/curavia/'], ['All Webflow apps', '/webflow-apps/'], ['Framer vs Webflow: what we learned building on both', '/guides/framer-vs-webflow/']],
      tr: [['Canlı önizlemeyi açın', 'https://sessa.webflow.io'], ['Curavia: klinikler için Webflow şablonu', '/tr/sablonlar/curavia/'], ['Webflow uygulamaları (EN)', '/webflow-apps/', 'en']]
    }
  },
  {
    id: 'floorline',
    kind: 'framer',
    slug: { en: 'floorline', tr: 'floorline' },
    name: { en: 'Floorline', tr: 'Floorline' },
    tagline: { en: 'Framer template', tr: 'Framer şablonu' },
    audience: {
      en: 'Framer template for estate agencies and agents',
      tr: 'Emlak ofisleri ve danışmanları için Framer şablonu'
    },
    seoTitle: {
      en: 'Floorline: Framer Real Estate Template for Agencies and Agents',
      tr: 'Floorline: Emlak Ofisleri ve Danışmanları için Framer Şablonu'
    },
    seoDesc: {
      en: 'Framer real estate template for estate agencies and agents: live listing filters, a full page for every home with a measured floor plan, a mortgage calculator, a price estimate and four linked CMS collections.',
      tr: 'Emlak ofisleri ve danışmanları için Framer şablonu: canlı ilan filtreleri, ölçülü kat planıyla her eve ayrı bir sayfa, kredi hesaplayıcı, fiyat tahmini ve birbirine bağlı dört CMS koleksiyonu.'
    },
    lead: {
      en: 'A calm, precise Framer template for estate agencies and independent agents. Every listing comes with real numbers: price, size, rooms, a key facts table and a measured floor plan, so buyers can compare homes like for like. Start from the agency home, the single agent home or the new development home.',
      tr: 'Emlak ofisleri ve bağımsız emlak danışmanları için sakin ve net bir Framer şablonu. Her ilan gerçek rakamlarla gelir: fiyat, büyüklük, oda sayısı, temel bilgiler tablosu ve ölçülü kat planı; alıcılar evleri aynı ölçütlerle karşılaştırabilir. Emlak ofisi, tek danışman ya da yeni proje ana sayfasıyla başlayın.'
    },
    facts: {
      en: ['3 homes and 15 inner pages', '4 linked CMS collections', '2 code components', 'Desktop, tablet and phone'],
      tr: ['3 ana sayfa ve 15 iç sayfa', 'Birbirine bağlı 4 CMS koleksiyonu', '2 kod bileşeni', 'Masaüstü, tablet ve telefon']
    },
    highlights: {
      en: ['Agency, single agent and new development homes', 'Live filters for status, type, neighborhood and price', 'A measured SVG floor plan for every home', 'Mortgage calculator and price estimate components'],
      tr: ['Emlak ofisi, tek danışman ve yeni proje ana sayfaları', 'Durum, tür, semt ve fiyat için canlı filtreler', 'Her ev için ölçülü SVG kat planı', 'Kredi hesaplayıcı ve fiyat tahmini bileşenleri']
    },
    price: 69,
    // Sold on the Framer Marketplace; its Buy button opens the Polar checkout, which delivers the remix link.
    store: { url: 'https://www.framer.com/marketplace/templates/floorline/', text: FRAMER_TEXT },
    jump: { en: 'See what is inside', tr: 'İçinde neler var' },
    previewNote: {
      en: 'The agency, agents, homes, photos, prices and floor plans in the preview are sample content.',
      tr: 'Önizlemedeki ofis, danışmanlar, evler, fotoğraflar, fiyatlar ve kat planları örnek içeriktir.'
    },
    og: '/images/og/floorline.jpg',
    img: {
      hero: pic(`${FL}/homes.webp`, 760, 500, 'The three Floorline homes: an agency home, a single agent home and a new development home with an availability table', 'Üç Floorline ana sayfası: emlak ofisi, tek danışman ve uygunluk tablolu yeni proje'),
      card: pic(`${FL}/homes-card.webp`, 760, 420, 'The Floorline agency home on desktop and a listing page on a phone', 'Masaüstünde Floorline emlak ofisi ana sayfası, telefonda bir ilan sayfası')
    },
    overview: {
      h: { en: 'Built around how people choose a home', tr: 'İnsanların ev seçme biçimine göre kurulu' },
      p: {
        en: 'Buyers compare price, size, rooms and the neighborhood, then ask to see the home. Floorline puts those numbers on every listing, keeps the agent one tap away and turns a visit into a viewing request.',
        tr: 'Alıcılar fiyatı, büyüklüğü, oda sayısını ve semti karşılaştırır, sonra evi görmek ister. Floorline bu rakamları her ilana koyar, danışmanı bir dokunuş uzakta tutar ve ziyareti randevu talebine çevirir.'
      },
      items: {
        en: [
          ['Three homes, one system', 'An agency home, a single agent home and a new development home, all built from the same components, text styles and color styles.'],
          ['Live listing filters', 'Status, type of home, neighborhood and top price filter the listings together. The options come from the CMS, so a new home shows up in the right filter on its own.'],
          ['A page for every home', 'A photo gallery with a lightbox, the key facts, what we like about the home, a floor plan, the agent card and a viewing request form, all filled from the CMS.'],
          ['Measured floor plans', 'Twelve crisp SVG floor plans with room sizes, doors, a scale bar and a north arrow.'],
          ['Mortgage calculator', 'A code component that works out the monthly payment, with colors, fonts and numbers you can change in Framer.'],
          ['Price estimate', 'A second code component gives sellers a quick range by neighborhood, type, size and condition, then points them to a valuation.'],
          ['New development home', 'An availability table with each apartment, its floor, bedrooms, size, price and status, plus floor plans for each layout.'],
          ['Four linked CMS collections', 'Homes, neighborhoods, agents and journal posts. Every home links to its agent and its neighborhood.'],
          ['Pages that do the selling', 'Sell, Mortgage, Neighborhoods, Agents, Journal, About and Contact, plus privacy, licenses and 404 pages.'],
          ['Ready for every screen', 'Every page has desktop, tablet and phone layouts, and its own SEO title and description.']
        ],
        tr: [
          ['Üç ana sayfa, tek sistem', 'Emlak ofisi, tek danışman ve yeni proje ana sayfaları; hepsi aynı bileşenler, metin stilleri ve renk stilleriyle kurulu.'],
          ['Canlı ilan filtreleri', "Durum, ev türü, semt ve üst fiyat ilanları birlikte filtreler. Seçenekler CMS'ten gelir; yeni bir ev doğru filtrede kendiliğinden görünür."],
          ['Her eve bir sayfa', "Lightbox'lı fotoğraf galerisi, temel bilgiler, evin öne çıkan yanları, kat planı, danışman kartı ve randevu talep formu; hepsi CMS'ten dolar."],
          ['Ölçülü kat planları', 'Oda ölçüleri, kapılar, ölçek çubuğu ve kuzey okuyla on iki net SVG kat planı.'],
          ['Kredi hesaplayıcı', "Aylık ödemeyi hesaplayan bir kod bileşeni; renklerini, fontlarını ve rakamlarını Framer'da değiştirebilirsiniz."],
          ['Fiyat tahmini', 'İkinci kod bileşeni satıcılara semt, tür, büyüklük ve duruma göre hızlı bir fiyat aralığı verir, sonra değerleme randevusuna yönlendirir.'],
          ['Yeni proje ana sayfası', 'Her dairenin katını, oda sayısını, büyüklüğünü, fiyatını ve durumunu gösteren uygunluk tablosu ve her plan tipi için kat planları.'],
          ['Bağlantılı dört CMS koleksiyonu', 'Evler, semtler, danışmanlar ve yazılar. Her ev kendi danışmanına ve semtine bağlanır.'],
          ['Satışı yapan sayfalar', 'Sell, Mortgage, Neighborhoods, Agents, Journal, About ve Contact; ayrıca gizlilik, lisans ve 404 sayfaları.'],
          ['Her ekrana hazır', 'Her sayfanın masaüstü, tablet ve telefon düzeni ile kendi SEO başlığı ve açıklaması var.']
        ]
      }
    },
    sections: [
      {
        img: pic(`${FL}/filters.webp`, 760, 475, 'Floorline listings page with filters for status, type of home, neighborhood and top price', 'Durum, ev türü, semt ve üst fiyat filtreleriyle Floorline ilanlar sayfası'),
        h: { en: 'Filters that work together', tr: 'Birlikte çalışan filtreler' },
        p: {
          en: 'The listings page filters by status, type of home, neighborhood and top price at the same time. Every card shows the price, the size on a measured line and the rooms.',
          tr: 'İlanlar sayfası durum, ev türü, semt ve üst fiyata göre aynı anda filtreler. Her kartta fiyat, ölçü çizgisi üzerinde büyüklük ve oda sayısı yazar.'
        },
        list: {
          en: ['For sale, under offer, to rent and sold', 'Type of home and neighborhood from the CMS', 'A top price you type in', 'Clear filters in one click'],
          tr: ['Satılık, teklif aşamasında, kiralık ve satıldı', "CMS'ten gelen ev türü ve semt", 'Elle yazılan üst fiyat', 'Tek tıkla filtreleri temizleme']
        }
      },
      {
        img: pic(`${FL}/listing-page.webp`, 760, 475, 'A Floorline listing page with the price, photo gallery, agent card and viewing request form', 'Fiyat, fotoğraf galerisi, danışman kartı ve randevu talep formuyla bir Floorline ilan sayfası'),
        h: { en: 'A full page for every home', tr: 'Her eve tam bir sayfa' },
        p: {
          en: 'Each home opens with its price and a gallery with a lightbox. Next to it, the agent card and a viewing request form that asks for a preferred time. Below come the key facts, what we like about the home, its floor plan and the mortgage calculator.',
          tr: "Her ev fiyatı ve lightbox'lı bir galeriyle açılır. Yanında danışman kartı ve tercih edilen saati soran randevu talep formu durur. Altında temel bilgiler, evin öne çıkan yanları, kat planı ve kredi hesaplayıcı gelir."
        }
      },
      {
        img: pic(`${FL}/tools.webp`, 760, 475, 'Floorline mortgage calculator, price estimate and three measured floor plans', 'Floorline kredi hesaplayıcı, fiyat tahmini ve üç ölçülü kat planı'),
        h: { en: 'Tools buyers and sellers use', tr: 'Alıcıların ve satıcıların kullandığı araçlar' },
        p: {
          en: 'Two code components come with the template: a mortgage calculator for buyers and a price estimate for sellers. Change their colors, fonts and numbers in Framer. Every home also has a measured floor plan drawn as SVG.',
          tr: "Şablonla iki kod bileşeni gelir: alıcılar için kredi hesaplayıcı, satıcılar için fiyat tahmini. Renklerini, fontlarını ve rakamlarını Framer'da değiştirin. Her evin SVG olarak çizilmiş ölçülü bir kat planı da var."
        }
      },
      {
        dark: true,
        img: pic(`${FL}/cms.webp`, 760, 475, 'Floorline CMS content on the site: neighborhoods, agents, journal posts and homes', 'Sitedeki Floorline CMS içeriği: semtler, danışmanlar, yazılar ve evler'),
        h: { en: 'Four CMS collections, filled and linked', tr: 'Dolu ve birbirine bağlı dört CMS koleksiyonu' },
        p: {
          en: 'Floorline comes with 12 homes, 6 neighborhoods, 4 agents and 4 journal posts. Each home links to its agent and its neighborhood, so replacing the sample content is a matter of editing CMS items.',
          tr: "Floorline 12 ev, 6 semt, 4 danışman ve 4 yazıyla gelir. Her ev kendi danışmanına ve semtine bağlıdır; örnek içeriği değiştirmek CMS kayıtlarını düzenlemekten ibarettir."
        }
      }
    ],
    included: [
      {
        h: { en: 'What is in the template', tr: 'Şablonda neler var' },
        items: {
          en: ['3 homes: agency, single agent and new development', '15 inner pages: Properties, Property, Sell, Mortgage, Neighborhoods, Neighborhood, Agents, Agent, Journal, Article, About, Contact, Privacy, Licenses and 404', '4 CMS collections with sample content: homes, neighborhoods, agents and journal posts', '2 code components: a mortgage calculator and a price estimate', '12 measured floor plans as SVG'],
          tr: ['3 ana sayfa: emlak ofisi, tek danışman ve yeni proje', '15 iç sayfa: Properties, Property, Sell, Mortgage, Neighborhoods, Neighborhood, Agents, Agent, Journal, Article, About, Contact, Privacy, Licenses ve 404', 'Örnek içerikle dolu 4 CMS koleksiyonu: evler, semtler, danışmanlar ve yazılar', '2 kod bileşeni: kredi hesaplayıcı ve fiyat tahmini', 'SVG olarak 12 ölçülü kat planı']
        }
      },
      {
        h: { en: 'Built to hand over', tr: 'Teslime hazır' },
        items: {
          en: ['Text styles and color styles across the site', 'Desktop, tablet and phone layouts for every page', 'An SEO title and description on every page', 'Contact and viewing forms ready for your email or webhook', 'Delivered as a remix link right after checkout'],
          tr: ['Site genelinde metin ve renk stilleri', 'Her sayfa için masaüstü, tablet ve telefon düzeni', 'Her sayfada SEO başlığı ve açıklaması', 'E-posta ya da webhook adresinizi bekleyen iletişim ve randevu formları', 'Ödemeden hemen sonra remix bağlantısıyla teslim']
        }
      }
    ],
    faq: {
      en: [
        ['How do I get Floorline?', 'Buy it on the Framer Marketplace. Checkout runs on Polar, and right after payment you get a remix link that copies Floorline into your Framer workspace.'],
        ['Who is it for?', 'Estate agencies, independent agents and new development sales teams, and the designers who build their sites.'],
        ['Do I need a paid Framer plan?', "You can remix and edit Floorline on a free Framer account. To publish it on your own domain you need a paid site plan, and because Floorline uses four CMS collections, that is Framer's Pro plan (Basic allows two)."],
        ['How do I set up the forms?', 'Add your own email or webhook destination to the contact and viewing forms in Framer, then replace the sample listings, photos and contact details.'],
        ['Can I change the calculator numbers?', 'Yes. The mortgage calculator and the price estimate are code components whose colors, fonts and numbers you change in Framer, with no code to write.'],
        ['Is the content in the preview real?', 'No. The agency, agents, homes, photos, prices and floor plans are sample content for you to replace with your own.'],
        ['Can I use it for more than one site?', 'The license covers one website. For a second client site, buy a second copy.'],
        ['What if it does not suit my project?', 'Write to info@silitlabs.com within 7 days of buying for a refund.']
      ],
      tr: [
        ["Floorline'ı nasıl alırım?", "Framer Marketplace'ten satın alın. Ödeme Polar üzerinden yapılır; ödemeden hemen sonra Floorline'ı Framer çalışma alanınıza kopyalayan bir remix bağlantısı gelir."],
        ['Kimler için?', 'Emlak ofisleri, bağımsız emlak danışmanları, yeni proje satış ekipleri ve onların sitelerini kuran tasarımcılar için.'],
        ['Ücretli Framer planı gerekir mi?', "Floorline'ı ücretsiz bir Framer hesabında kopyalayıp düzenleyebilirsiniz. Kendi alan adınızda yayınlamak için ücretli bir site planı gerekir; Floorline dört CMS koleksiyonu kullandığı için bu Framer'ın Pro planıdır (Basic iki koleksiyona izin verir)."],
        ['Şablonun dili ne?', "Şablonun dili İngilizce; tüm metinleri Framer'da Türkçeye ya da başka bir dile çevirebilirsiniz."],
        ['Formları nasıl kurarım?', "Framer'da iletişim ve randevu formlarına kendi e-posta ya da webhook adresinizi ekleyin, ardından örnek ilanları, fotoğrafları ve iletişim bilgilerini değiştirin."],
        ['Hesaplayıcıdaki rakamları değiştirebilir miyim?', "Evet. Kredi hesaplayıcı ve fiyat tahmini, renkleri, fontları ve rakamları Framer'da değiştirilen kod bileşenleridir; kod yazmanız gerekmez."],
        ['Önizlemedeki içerik gerçek mi?', 'Hayır. Ofis, danışmanlar, evler, fotoğraflar, fiyatlar ve kat planları kendi içeriğinizle değiştireceğiniz örnek içeriktir.'],
        ['Birden fazla sitede kullanabilir miyim?', 'Lisans tek bir web sitesini kapsar. İkinci bir müşteri sitesi için ikinci bir kopya alın.'],
        ['Projeme uymazsa ne olur?', 'Satın aldıktan sonraki 7 gün içinde iade için info@silitlabs.com adresine yazın.']
      ]
    },
    related: {
      en: [['Open the live preview', 'https://floorline.framer.website'], ['Does ChatGPT recommend your agency? Free visibility checker', '/tools/chatgpt-visibility-checker/'], ['Sessa: Webflow template for coaches', '/templates/sessa/'], ['Framer vs Webflow: what we learned building on both', '/guides/framer-vs-webflow/']],
      tr: [['Canlı önizlemeyi açın', 'https://floorline.framer.website'], ['Sessa: koçlar ve danışmanlar için Webflow şablonu', '/tr/sablonlar/sessa/'], ['ChatGPT ofisinizi öneriyor mu? Ücretsiz kontrol (EN)', '/tools/chatgpt-visibility-checker/', 'en'], ['Framer mı Webflow mu? (EN)', '/guides/framer-vs-webflow/', 'en']]
    }
  }
];

export const templatePath = (t, lang) => lang === 'tr' ? `/tr/sablonlar/${t.slug.tr}/` : `/templates/${t.slug.en}/`;
export const kindOf = (t) => KINDS.find((k) => k.id === t.kind);
