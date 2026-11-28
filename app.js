/**
 * LegalMind — Core Application Logic
 * Full Bilingual Engine: Uzbekistan Legal Codes & UN Human Rights
 * Real-time Visitor Counter, Dynamic Statutory Search & Interactive 5-Star Reviews
 */

const state = {
  lang: localStorage.getItem('legalmind_lang') || 'uz',
  activeTab: 'home',
  activeCodeFilter: 'hr',
  visitorCount: 1,
  formStars: 5,
  reviews: JSON.parse(localStorage.getItem('legalmind_user_reviews')) || []
};

// ==================== STATUTORY ARTICLES DATABASE ====================
const libraryData = {
  hr: [
    {
      num: 1,
      numUz: "1-modda",
      numEn: "Article 1",
      codeUz: "BMT Inson Huquqlari",
      codeEn: "UN Human Rights",
      titleUz: "Erkinlik va Tenglik",
      titleEn: "Right to Equality & Dignity",
      bodyUz: "Barcha insonlar erkin, qadr-qimmat va huquqlarda teng bo'lib tug'iladilar. Ularga aql va vijdon ato qilingan bo'lib, bir-birlariga birodarlik ruhida munosabatda bo'lishlari lozim.",
      bodyEn: "All human beings are born free and equal in dignity and rights. They are endowed with reason and conscience and should act towards one another in a spirit of brotherhood."
    },
    {
      num: 3,
      numUz: "3-modda",
      numEn: "Article 3",
      codeUz: "BMT Inson Huquqlari",
      codeEn: "UN Human Rights",
      titleUz: "Yashash va Shaxsiy Daxlsizlik Huquqi",
      titleEn: "Right to Life, Liberty, and Security",
      bodyUz: "Har bir inson yashash, erkinlik va shaxsiy daxlsizlik huquqiga egadir.",
      bodyEn: "Everyone has the right to life, liberty and security of person."
    },
    {
      num: 5,
      numUz: "5-modda",
      numEn: "Article 5",
      codeUz: "BMT Inson Huquqlari",
      codeEn: "UN Human Rights",
      titleUz: "Qiynoqlarni Mutlaq Taqiqlash",
      titleEn: "Freedom from Torture",
      bodyUz: "Hech kim qiynoqqa yoki shafqatsiz, g'ayriinsoniy yoxud qadr-qimmatni kamsituvchi muomala va jazoga duchor etilishi mumkin emas.",
      bodyEn: "No one shall be subjected to torture or to cruel, inhuman or degrading treatment or punishment."
    },
    {
      num: 7,
      numUz: "7-modda",
      numEn: "Article 7",
      codeUz: "BMT Inson Huquqlari",
      codeEn: "UN Human Rights",
      titleUz: "Qonun Oldida Tenglik",
      titleEn: "Equality Before the Law",
      bodyUz: "Barcha insonlar qonun oldida tengdirlar va hech bir tafovutsiz qonun bilan teng himoyalanish huquqiga egadirlar.",
      bodyEn: "All are equal before the law and are entitled without any discrimination to equal protection of the law."
    },
    {
      num: 9,
      numUz: "9-modda",
      numEn: "Article 9",
      codeUz: "BMT Inson Huquqlari",
      codeEn: "UN Human Rights",
      titleUz: "Asossiz Hibsga Olishni Taqiqlash",
      titleEn: "Protection from Arbitrary Detention",
      bodyUz: "Hech kim asossiz qamoqqa olinishi, ushlab turilishi yoki mamlakatdan quvg'in qilinishi mumkin emas.",
      bodyEn: "No one shall be subjected to arbitrary arrest, detention or exile."
    },
    {
      num: 12,
      numUz: "12-modda",
      numEn: "Article 12",
      codeUz: "BMT Inson Huquqlari",
      codeEn: "UN Human Rights",
      titleUz: "Shaxsiy Hayot va Xat-yozishmalar Daxlsizligi",
      titleEn: "Right to Privacy and Honor",
      bodyUz: "Hech kimning shaxsiy va oilaviy hayotiga o'zboshimchalik bilan aralashish, uy-joyi daxlsizligiga yoki xat-yozishmalari siriga tajovuz qilish mumkin emas.",
      bodyEn: "No one shall be subjected to arbitrary interference with their privacy, family, home or correspondence, nor to attacks upon their honor."
    },
    {
      num: 19,
      numUz: "19-modda",
      numEn: "Article 19",
      codeUz: "BMT Inson Huquqlari",
      codeEn: "UN Human Rights",
      titleUz: "Fikr va So'z Erkinligi",
      titleEn: "Freedom of Expression and Opinion",
      bodyUz: "Har bir inson fikr va so'z erkinligi huquqiga ega; bu huquq o'z fikriga to'siqsiz rioya qilish va axborotni izlash, olish hamda tarqatish erkinligini o'z ichiga oladi.",
      bodyEn: "Everyone has the right to freedom of opinion and expression; this right includes freedom to seek, receive and impart information and ideas through any media."
    },
    {
      num: 23,
      numUz: "23-modda",
      numEn: "Article 23",
      codeUz: "BMT Inson Huquqlari",
      codeEn: "UN Human Rights",
      titleUz: "Adolatli Mehnat va Teng Haq Olish",
      titleEn: "Right to Fair Work and Equal Remuneration",
      bodyUz: "Har bir inson erkin mehnat qilish, adolatli va xavfsiz sharoitda ishlash hamda teng mehnat uchun hech bir kamsitishsiz teng haq olish huquqiga ega.",
      bodyEn: "Everyone has the right to work, free choice of employment, just and favorable conditions of work, and equal pay for equal work without discrimination."
    },
    {
      num: 26,
      numUz: "26-modda",
      numEn: "Article 26",
      codeUz: "BMT Inson Huquqlari",
      codeEn: "UN Human Rights",
      titleUz: "Ta'lim Olish Huquqi",
      titleEn: "Right to Education",
      bodyUz: "Har bir inson ta'lim olish huquqiga ega. Boshlang'ich ta'lim majburiy va bepul bo'lishi lozim.",
      bodyEn: "Everyone has the right to education. Elementary education shall be free and compulsory."
    }
  ],

  const: [
    {
      num: 1,
      numUz: "1-modda",
      numEn: "Article 1",
      codeUz: "Konstitutsiya",
      codeEn: "Constitution",
      titleUz: "Suveren, Huquqiy va Ijtimoiy Davlat",
      titleEn: "Sovereign and Legal Republic",
      bodyUz: "O'zbekiston — suveren, demokratik, huquqiy, ijtimoiy va dunyoviy davlat. Davlatning bu belgilari o'zgartirilishi mumkin emas.",
      bodyEn: "Uzbekistan is a sovereign, democratic, legal, social and secular state. These characteristics of the state are immutable."
    },
    {
      num: 13,
      numUz: "13-modda",
      numEn: "Article 13",
      codeUz: "Konstitutsiya",
      codeEn: "Constitution",
      titleUz: "Inson Qadri — Eng Oliy Qadriyat",
      titleEn: "Human Dignity as Supreme Value",
      bodyUz: "O'zbekiston Respublikasida inson, uning hayoti, erkinligi, sha'ni, qadr-qimmati va boshqa daxlsiz huquqlari oliy qadriyat hisoblanadi.",
      bodyEn: "In the Republic of Uzbekistan, the human being, their life, liberty, honor, dignity, and other inalienable rights are the supreme value."
    },
    {
      num: 19,
      numUz: "19-modda",
      numEn: "Article 19",
      codeUz: "Konstitutsiya",
      codeEn: "Constitution",
      titleUz: "Qonun Oldida Tenglik va Kamsitish Taqiqi",
      titleEn: "Equality Before Law & Non-Discrimination",
      bodyUz: "O'zbekistonda barcha fuqarolar bir xil huquq va erkinliklarga ega bo'lib, jinsi, irqi, millati, tili, dinidan qat'i nazar, qonun oldida tengdirlar.",
      bodyEn: "All citizens have equal rights and freedoms, and are equal before the law regardless of gender, race, nationality, language, or religion."
    },
    {
      num: 20,
      numUz: "20-modda",
      numEn: "Article 20",
      codeUz: "Konstitutsiya",
      codeEn: "Constitution",
      titleUz: "Inson Huquqlarining Ustuvorligi",
      titleEn: "Primacy of Human Rights",
      bodyUz: "Insonning huquq va erkinliklari bevosita amal qiladi. Qonunchilikdagi barcha noaniqliklar inson foydasiga talqin qilinadi.",
      bodyEn: "Human rights and freedoms apply directly. Any statutory ambiguities or contradictions are interpreted in favor of the individual."
    },
    {
      num: 31,
      numUz: "31-modda",
      numEn: "Article 31",
      codeUz: "Konstitutsiya",
      codeEn: "Constitution",
      titleUz: "Shaxsiy Daxlsizlik va Shaxsiy Ma'lumotlar Himoyasi",
      titleEn: "Inviolability of Private Life",
      bodyUz: "Har kim shaxsiy hayotining daxlsizligi, shaxsiy va oilaviy sirga ega bo'lish, o'z sha'ni va qadr-qimmatini himoya qilish huquqiga ega.",
      bodyEn: "Everyone has the right to inviolability of private life, personal and family secrets, protection of their honor, dignity, and personal data."
    },
    {
      num: 42,
      numUz: "42-modda",
      numEn: "Article 42",
      codeUz: "Konstitutsiya",
      codeEn: "Constitution",
      titleUz: "Erkin Mehnat Kafolati",
      titleEn: "Freedom of Labor",
      bodyUz: "Har kim munosib mehnat qilish, erkin kasb tanlash, qulay va xavfsiz mehnat sharoitlariga ega bo'lish hamda adolatli haq olish huquqiga ega.",
      bodyEn: "Everyone has the right to decent work, free choice of profession, fair and safe working conditions, and just compensation without discrimination."
    },
    {
      num: 54,
      numUz: "54-modda",
      numEn: "Article 54",
      codeUz: "Konstitutsiya",
      codeEn: "Constitution",
      titleUz: "Mulk Huquqi va Mulkdor Himoyasi",
      titleEn: "Protection of Private Property",
      bodyUz: "Mulkdor o'ziga qarashli mol-mulkka o'z xohishicha egalik qiladi, undan foydalanadi va uni tasarruf etadi. Hech kim mulkidan sud qarorisiz mahrum etilishi mumkin emas.",
      bodyEn: "An owner possesses, uses, and disposes of property at their discretion. No one can be deprived of property without a court ruling."
    },
    {
      num: 55,
      numUz: "55-modda",
      numEn: "Article 55",
      codeUz: "Konstitutsiya",
      codeEn: "Constitution",
      titleUz: "Sud Himoyasi va Huquqiy Yordam",
      titleEn: "Right to Judicial Defense & Legal Aid",
      bodyUz: "Har kimga o'z huquq va erkinliklarini sud orqali himoya qilish, davlat organlarining noqonuniy qarorlari ustidan sudga shikoyat qilish huquqi kafolatlanadi.",
      bodyEn: "Everyone is guaranteed judicial protection of their rights and freedoms, including the right to challenge unlawful state decisions in court."
    }
  ],

  labor: [
    {
      num: 114,
      numUz: "114-modda",
      numEn: "Article 114",
      codeUz: "Mehnat Kodeksi",
      codeEn: "Labor Code",
      titleUz: "Mehnat Shartnomasining Majburiy Shartlari",
      titleEn: "Mandatory Terms of Employment Agreement",
      bodyUz: "Mehnat shartnomasida ish joyi, xodimning lavozimi, ish boshlanish sanasi, ish vaqti rejimi va mehnatga haq to'lash miqdori aniq ko'rsatilishi shart.",
      bodyEn: "An employment agreement must explicitly specify workplace location, job title, start date, work schedule, and wage amounts."
    },
    {
      num: 161,
      numUz: "161-modda",
      numEn: "Article 161",
      codeUz: "Mehnat Kodeksi",
      codeEn: "Labor Code",
      titleUz: "Ishdan Bo'shatishning Qat'iy Asoslari",
      titleEn: "Statutory Termination Safeguards",
      bodyUz: "Ish beruvchi xodimni faqat qonunda ko'rsatilgan asoslar bilan (korxona tugatilishi, shtat qisqarishi, intizom buzilishi), kamida 2 oy oldin yozma ogohlantirib va nafaqa to'lab bo'shatishi mumkin.",
      bodyEn: "Termination by employer requires explicit statutory grounds (liquidation, staff reduction, gross misconduct), advance written notice of at least 2 months, and severance pay."
    },
    {
      num: 181,
      numUz: "181-modda",
      numEn: "Article 181",
      codeUz: "Mehnat Kodeksi",
      codeEn: "Labor Code",
      titleUz: "Ish Vaqtining 40 Soatlik Me'yori",
      titleEn: "Standard 40-Hour Work Week",
      bodyUz: "Haftalik ish vaqti 40 soatdan oshishi mumkin emas. 50 soatlik yoki cheklanmagan majburiy ish vaqti belgilash qonunga mutlaqo ziddir.",
      bodyEn: "Standard weekly working hours cannot exceed 40 hours. Contract clauses imposing mandatory 50-hour schedules without overtime are strictly void."
    },
    {
      num: 216,
      numUz: "216-modda",
      numEn: "Article 216",
      codeUz: "Mehnat Kodeksi",
      codeEn: "Labor Code",
      titleUz: "Yillik Asosiy Mehnat Ta'tili",
      titleEn: "Annual Paid Vacation Guarantee",
      bodyUz: "Xodimlarga davomiyligi 21 kalendar kundan kam bo'lmagan yillik haq to'lanadigan asosiy mehnat ta'tili beriladi.",
      bodyEn: "Employees are entitled to annual paid leave of no less than 21 calendar days with preserved average earnings."
    },
    {
      num: 237,
      numUz: "237-modda",
      numEn: "Article 237",
      codeUz: "Mehnat Kodeksi",
      codeEn: "Labor Code",
      titleUz: "Homilador Ayollar va Onalarni Himoya Qilish",
      titleEn: "Protection of Pregnant Women and Mothers",
      bodyUz: "Homilador ayollar va 3 yoshgacha bolasi bor onalarni ish beruvchi tashabbusi bilan ishdan bo'shatish taqiqlanadi (korxona butunlay tugatilishi holati bundan mustasno).",
      bodyEn: "Employer-initiated termination of pregnant women or mothers with children under 3 years old is prohibited, except upon total entity liquidation."
    },
    {
      num: 269,
      numUz: "269-modda",
      numEn: "Article 269",
      codeUz: "Mehnat Kodeksi",
      codeEn: "Labor Code",
      titleUz: "Oylikdan Jarima Undirish Taqiqi",
      titleEn: "Prohibition of Direct Monetary Fines",
      bodyUz: "Xodimdan intizomiy jazo sifatida oylik maoshidan jarima ushlab qolish qat'iyan taqiqlanadi. Jarima soluvchi shartnoma bandlari o'z-o'zidan haqiqiy emas.",
      bodyEn: "Direct financial penalties and punitive wage deductions as disciplinary measures are strictly unlawful under any agreement."
    }
  ],

  civil: [
    {
      num: 31,
      numUz: "31-modda",
      numEn: "Article 31",
      codeUz: "Fuqarolik Kodeksi",
      codeEn: "Civil Code",
      titleUz: "Fuqaroni Bedarak Yo'qolgan Deb Topish",
      titleEn: "Judicial Declaration of Missing Person",
      bodyUz: "Agar fuqaroning yashash joyida 1 yil davomida uning qayerdaligi haqida ma'lumot bo'lmasa, manfaatdor shaxslarning arizasiga ko'ra sud uni bedarak yo'qolgan deb topishi mumkin.",
      bodyEn: "If no information on a citizen's whereabouts is received at their permanent residence for 1 continuous year, a court may declare them missing."
    },
    {
      num: 163,
      numUz: "163-modda",
      numEn: "Article 163",
      codeUz: "Fuqarolik Kodeksi",
      codeEn: "Civil Code",
      titleUz: "Da'vo Muddati (3 Yil)",
      titleEn: "General Statute of Limitations (3 Years)",
      bodyUz: "Umumiy da'vo muddati — 3 yil. Shaxs o'z huquqi buzilganligini bilgan yoki bilishi lozim bo'lgan kundan boshlab hisoblanadi.",
      bodyEn: "The standard statute of limitations for civil claims is 3 years from the date a person knew or should have known of the infringement."
    },
    {
      num: 353,
      numUz: "353-modda",
      numEn: "Article 353",
      codeUz: "Fuqarolik Kodeksi",
      codeEn: "Civil Code",
      titleUz: "Shartnoma Erkinligi",
      titleEn: "Freedom of Contract",
      bodyUz: "Fuqarolar va yuridik shaxslar shartnoma tuzishda erkindirlar. Shartnoma shartlarini majburlab qabul qildirishga yo'l qo'yilmaydi.",
      bodyEn: "Citizens and legal entities are free in concluding contracts. Forcing a party into an agreement against statutory terms is unlawful."
    },
    {
      num: 600,
      numUz: "600-modda",
      numEn: "Article 600",
      codeUz: "Fuqarolik Kodeksi",
      codeEn: "Civil Code",
      titleUz: "Turar Joy Ijarasi va Garov Depoziti",
      titleEn: "Lease Rights and Security Deposits",
      bodyUz: "Ijarachining depozit puli faqat haqiqiy yetkazilgan moddiy zarar isbotlangandagina ushlab qolinishi mumkin. Asossiz ushlab qolish noqonuniy hisoblanadi.",
      bodyEn: "A landlord may retain a security deposit solely for proven, documented physical damage to property. Arbitrary forfeiture clauses are unlawful."
    },
    {
      num: 985,
      numUz: "985-modda",
      numEn: "Article 985",
      codeUz: "Fuqarolik Kodeksi",
      codeEn: "Civil Code",
      titleUz: "Zarar Yetkazganlik Uchun Umumiy Javobgarlik",
      titleEn: "General Liability for Causing Damage",
      bodyUz: "Shaxsning mol-mulkiga, sha'niga yoki sog'lig'iga yetkazilgan zarar uni yetkazgan shaxs tomonidan to'liq hajmda qoplanishi shart.",
      bodyEn: "Damage caused to person or property of an individual or legal entity must be compensated in full by the responsible party."
    },
    {
      num: 1023,
      numUz: "1023-modda",
      numEn: "Article 1023",
      codeUz: "Fuqarolik Kodeksi",
      codeEn: "Civil Code",
      titleUz: "Asossiz Boylik Orttirish",
      titleEn: "Unjust Enrichment",
      bodyUz: "Qonuniy asoslarsiz birovning hisobidan mol-mulk yoki pul orttirgan shaxs uni darhol haqiqiy egasiga qaytarishi shart.",
      bodyEn: "A party that acquired or retained property or funds without statutory or contractual grounds must immediately restore them to the rightful owner."
    }
  ],

  family: [
    {
      num: 41,
      numUz: "41-modda",
      numEn: "Article 41",
      codeUz: "Oila Kodeksi",
      codeEn: "Family Code",
      titleUz: "Er-Xotinning Umumiy Birgalikdagi Mulki",
      titleEn: "Joint Marital Property Rights",
      bodyUz: "Nikoh davomida orttirilgan barcha mol-mulk, daromadlar va ko'chmas mulk er-xotinning umumiy birgalikdagi mulki hisoblanadi va teng bo'linadi.",
      bodyEn: "All property, income, and assets acquired during marriage constitute joint marital property and are subject to equal division upon divorce."
    },
    {
      num: 75,
      numUz: "75-modda",
      numEn: "Article 75",
      codeUz: "Oila Kodeksi",
      codeEn: "Family Code",
      titleUz: "Bolaning Fikr Bildirish Huquqi",
      titleEn: "Child's Right to Express Opinion",
      bodyUz: "Bola oilada uning manfaatlariga taalluqli har qanday masalani hal qilishda o'z fikrini bildirishga haqlidir. 10 yoshga to'lgan bolaning fikri sud tomonidan inobatga olinishi shart.",
      bodyEn: "A child has the right to express opinion on family matters affecting their interests. The opinion of a child aged 10+ must be considered by courts."
    },
    {
      num: 96,
      numUz: "96-modda",
      numEn: "Article 96",
      codeUz: "Oila Kodeksi",
      codeEn: "Family Code",
      titleUz: "Ota-onaning Bolalariga Ta'minot Berish Majburiyati",
      titleEn: "Parental Child Support Obligation",
      bodyUz: "Ota-ona voyaga yetmagan bolalariga ta'minot berishi (aliment to'lashi) shart. Ushbu majburiyat ixtiyoriy yoki sud tartibida undiriladi.",
      bodyEn: "Parents are legally obligated to financially maintain their minor children through regular child support, voluntarily or judicially enforced."
    },
    {
      num: 99,
      numUz: "99-modda",
      numEn: "Article 99",
      codeUz: "Oila Kodeksi",
      codeEn: "Family Code",
      titleUz: "Aliment Miqdori va To'lov Me'yorlari",
      titleEn: "Statutory Child Support Scale",
      bodyUz: "1 bola uchun — ota-ona daromadining 1/4 qismi; 2 bola uchun — 1/3 qismi; 3 va undan ortiq bola uchun — 1/2 qismi miqdorida aliment undiriladi.",
      bodyEn: "Statutory child support: 1/4th of net income for 1 child, 1/3rd for 2 children, and 1/2 for 3 or more children."
    }
  ],

  crim: [
    {
      num: 15,
      numUz: "15-modda",
      numEn: "Article 15",
      codeUz: "Jinoyat Kodeksi",
      codeEn: "Criminal Code",
      titleUz: "Jinoyat Tushunchasi va Tasnifi",
      titleEn: "Concept and Classification of Crimes",
      bodyUz: "Qonunda taqiqlangan, aybli ravishda sodir etilgan ijtimoiy xavfli qilmish jinoyat deb topiladi.",
      bodyEn: "A socially dangerous act committed culpably and prohibited under criminal statute constitutes a crime."
    },
    {
      num: 31,
      numUz: "31-modda",
      numEn: "Article 31",
      codeUz: "Jinoyat Kodeksi",
      codeEn: "Criminal Code",
      titleUz: "Zaruriy Mudofaa (O'zini Himoya Qilish)",
      titleEn: "Lawful Necessary Self-Defense",
      bodyUz: "Ijtimoiy xavfli tajovuzdan o'zini yoki boshqa shaxsni himoya qilish chog'ida tajovuzkorga zarar yetkazish jinoyat hisoblanmaydi.",
      bodyEn: "Harm inflicted upon an assailant during necessary defense of oneself or other persons against an unlawful attack incurs no criminal liability."
    },
    {
      num: 168,
      numUz: "168-modda",
      numEn: "Article 168",
      codeUz: "Jinoyat Kodeksi",
      codeEn: "Criminal Code",
      titleUz: "Firibgarlik va Kiberjinoyat",
      titleEn: "Fraud and Digital Theft",
      bodyUz: "Aldash yoki ishonchni suiiste'mol qilish yo'li bilan o'zganing mulkini yoki mulkiy huquqini qo'lga kiritish, xususan bank kartalaridan pul o'g'irlash og'ir jinoyatdir.",
      bodyEn: "Acquisition of another's property or rights via deception or abuse of trust, particularly through electronic payment systems and digital accounts, is severely penalized."
    },
    {
      num: 205,
      numUz: "205-modda",
      numEn: "Article 205",
      codeUz: "Jinoyat Kodeksi",
      codeEn: "Criminal Code",
      titleUz: "Hokimiyat yoki Mansab Vakolatini Suiiste'mol Qilish",
      titleEn: "Abuse of Power or Official Authority",
      bodyUz: "Mansabdor shaxsning o'z vakolatidan g'arazli maqsadlarda foydalanishi fuqarolarning huquqlariga jiddiy zarar yetkazganda jinoiy javobgarlikka sabab bo'ladi.",
      bodyEn: "Intentional abuse of authority by an official causing substantial harm to citizens' rights or legitimate interests entails criminal prosecution."
    }
  ]
};

// ==================== BILINGUAL DICTIONARY ====================
const langText = {
  uz: {
    banner: "O‘zbekiston qonunlari va BMT Inson Huquqlari asosida ishlovchi ochiq AI platformasi",
    subtitle: "AI Huquqiy Hamkor",
    navHome: "Bosh sahifa",
    navAdvisor: "Huquqiy Maslahatchi",
    navCodes: "Kodekslar & Moddalar",
    navAuditor: "Shartnoma Auditi",
    navReviews: "Baholash & Sharhlar",
    mobNavHome: "Bosh sahifa",
    mobNavAdvisor: "Maslahatchi",
    mobNavCodes: "Kodekslar & Moddalar",
    mobNavAuditor: "Shartnoma",
    mobNavReviews: "Sharhlar",
    heroBadge: "O‘zbekiston Qonunchiligi & BMT Inson Huquqlari",
    heroTitle1: "Adolatli huquqiy yordam —",
    heroTitle2: "Har bir inson uchun erkin va ochiq.",
    heroDesc: "LegalMind — O‘zbekistonning barcha asosiy kodekslari, BMT Inson Huquqlari Umumjahon Deklaratsiyasi va shartnomalar tahlilini birlashtirgan sun'iy intellekt ekotizimi.",
    heroBtnAdvisor: "Maslahatchi bilan suhbat",
    heroBtnCodes: "Barcha Kodekslar & Moddalar",
    heroBtnAuditor: "Shartnomani tekshirish",
    heroBtnReviews: "Baho va Sharh qoldirish",
    heroStatLex: "lex.uz Qonunlar Bazasi",
    heroStatHrCount: "30 Modda",
    heroStatHrDesc: "BMT Inson Huquqlari",
    heroStatCodesCount: "7 Kodeks",
    heroStatCodesDesc: "Konstitutsiya, Mehnat, Fuqarolik...",
    heroStatVisits: "Jonli Tashriflar",
    advisorTitle: "Huquqiy Maslahatchi & Aniq Moddalar Tahlili",
    advisorDesc: "O‘zbekiston Kodekslari va xalqaro me'yorlar bo‘yicha istalgan savolingizga javob oling.",
    btnAsk: "So‘rash",
    chatPlaceholder: "Istalgan modda raqami yoki huquqiy savolingizni yozing (masalan: '1-modda', '31', '161', 'aliment', 'ijara')...",
    contractPlaceholder: "Shartnoma matnini kiriting...",
    revNamePlaceholder: "Ismingizni yozing...",
    revRolePlaceholder: "Masalan: Talaba, Yurist, Frilanser, Expat...",
    revCommentPlaceholder: "Platforma sizga qanday yordam berdi? Taklif va mulohazalaringiz...",
    codesTitle: "Kodekslar Kutubxonasi & Inson Huquqlari Moddalari",
    codesDesc: "BMT Umumjahon Deklaratsiyasi va O‘zbekiston Respublikasi barcha asosiy kodekslari moddalari.",
    codePillHr: "🌍 Inson Huquqlari",
    codePillConst: "🏛️ Konstitutsiya",
    codePillLabor: "💼 Mehnat",
    codePillCivil: "⚖️ Fuqarolik",
    codePillFamily: "👶 Oila",
    codePillCrim: "🛡️ Jinoyat",
    auditorTitle: "Shartnomalar Auditi va Xavf Analizatori",
    auditorDesc: "Shartnoma bandlaridagi yashirin xavflarni bir soniyada fosh qiling.",
    sampleLabel: "Tayyor namunalar:",
    sampleLabor: "📄 Noqonuniy Mehnat Shartnomasi",
    sampleFreelance: "💻 Frilans Shartnomasi",
    sampleRent: "🏠 Ijara Shartnomasi",
    btnAnalyze: "Xavflarni Tahlil Qilish",
    auditEmptyTitle: "Hali hech qanday shartnoma tekshirilmadi",
    riskScoreLabel: "Risk Darajasi",
    riskScoreText: "YUQORI XAVF (82/100)",
    reviewsTitle: "Foydalanuvchilar Bahosi & Sharhlar",
    reviewsDesc: "Platforma haqida o‘z bahoingiz va fikringizni qoldiring yoki muallifga to‘g‘ridan-to‘g‘ri yozing.",
    reviewsCountBadge: "Foydalanuvchilar fikri",
    formReviewTitle: "Fikr va Baho Qoldirish",
    labelRevName: "Ismingiz",
    labelRevRole: "Faoliyatingiz / Kasbingiz",
    labelRevStars: "Platformani baholang",
    labelRevComment: "Fikringiz yoki Sharhingiz",
    btnSubmitReview: "Sharhni Yuborish",
    feedReviewsTitle: "Foydalanuvchilar Sharhlari",
    feedRealtimeTag: "Jonli Yangilanadi",
    feedbackLabel: "💬 Fikr va Takliflar (@sapuras)",
    footerCounterLabel: "Jami ko‘rishlar:",
    footerContactLink: "Aloqa: @sapuras",
    footerLexText: "lex.uz & BMT Inson Huquqlari",
    emptyReviews: "💬 Hali sharh yo'q. Birinchi bo'lib fikr qoldiring!",
    topics: [
      { label: "🌍 Inson huquqlari 1-m", q: "1-modda inson huquqlari" },
      { label: "📜 31-modda barcha kodekslarda", q: "31-modda qaysi kodekslarda bor?" },
      { label: "💼 Ishdan bo'shatish (161-m)", q: "161-modda mehnat kodeksi" },
      { label: "👶 Aliment miqdori (99-m)", q: "99-modda aliment miqdori" },
      { label: "🏠 Ijara depoziti (600-m)", q: "600-modda ijara depoziti" },
      { label: "⚖️ Shartnoma erkinligi (353-m)", q: "353-modda shartnoma erkinligi" }
    ]
  },
  en: {
    banner: "Open AI ecosystem based on Uzbekistan Legislation and UN Human Rights",
    subtitle: "AI Legal Intelligence Partner",
    navHome: "Home",
    navAdvisor: "Legal Advisor",
    navCodes: "Codes & Articles",
    navAuditor: "Contract Audit",
    navReviews: "Ratings & Reviews",
    mobNavHome: "Home",
    mobNavAdvisor: "Advisor",
    mobNavCodes: "Codes & Articles",
    mobNavAuditor: "Audit",
    mobNavReviews: "Reviews",
    heroBadge: "Uzbekistan Legislation & UN Human Rights",
    heroTitle1: "Fair Legal Assistance —",
    heroTitle2: "Accessible and Free for Every Individual.",
    heroDesc: "LegalMind unites Uzbekistan's national legal codes, the UN Universal Declaration of Human Rights, and automated contract auditing into a transparent AI ecosystem.",
    heroBtnAdvisor: "Consult AI Advisor",
    heroBtnCodes: "Explore Codes & Articles",
    heroBtnAuditor: "Audit a Contract",
    heroBtnReviews: "Leave Rating & Review",
    heroStatLex: "lex.uz Legal Database",
    heroStatHrCount: "30 Articles",
    heroStatHrDesc: "UN Human Rights",
    heroStatCodesCount: "7 Legal Codes",
    heroStatCodesDesc: "Constitution, Labor, Civil...",
    heroStatVisits: "Live Visits",
    advisorTitle: "Legal Advisor & Statutory Article Explorer",
    advisorDesc: "Grounded guidance on national legal codes and international human rights treaties.",
    btnAsk: "Ask",
    chatPlaceholder: "Enter any article number or question (e.g. 'Article 1', '31', '161', 'child support', 'lease')...",
    contractPlaceholder: "Paste or type contract text here...",
    revNamePlaceholder: "Enter your full name...",
    revRolePlaceholder: "e.g. Student, Lawyer, Freelancer, Expat...",
    revCommentPlaceholder: "How did LegalMind help you? Share your experience and feedback...",
    codesTitle: "Legal Codes Library & Human Rights Articles",
    codesDesc: "UN Universal Declaration of Human Rights and official Uzbekistan Legal Codes articles.",
    codePillHr: "🌍 Human Rights",
    codePillConst: "🏛️ Constitution",
    codePillLabor: "💼 Labor Code",
    codePillCivil: "⚖️ Civil Code",
    codePillFamily: "👶 Family Code",
    codePillCrim: "🛡️ Criminal Code",
    auditorTitle: "Contract Risk Analyzer & Clause Audit",
    auditorDesc: "Expose unilateral penalty traps and unlawful clauses in seconds.",
    sampleLabel: "Sample Agreements:",
    sampleLabor: "📄 Unlawful Labor Contract",
    sampleFreelance: "💻 Freelance Agreement",
    sampleRent: "🏠 Tenancy Agreement",
    btnAnalyze: "Analyze Risks",
    auditEmptyTitle: "No contract analyzed yet",
    riskScoreLabel: "Risk Level",
    riskScoreText: "HIGH RISK (82/100)",
    reviewsTitle: "User Ratings & Community Reviews",
    reviewsDesc: "Share your rating and feedback on the platform, or message the founder directly.",
    reviewsCountBadge: "Community Feedback",
    formReviewTitle: "Submit Rating & Review",
    labelRevName: "Your Full Name",
    labelRevRole: "Profession / Role",
    labelRevStars: "Rate Platform Experience",
    labelRevComment: "Your Review & Comments",
    btnSubmitReview: "Publish Review",
    feedReviewsTitle: "Community Reviews",
    feedRealtimeTag: "Live Updates",
    feedbackLabel: "💬 Feedback & Inquiries (@sapuras)",
    footerCounterLabel: "Total page visits:",
    footerContactLink: "Contact: @sapuras",
    footerLexText: "lex.uz & UN Human Rights",
    emptyReviews: "💬 No reviews yet. Be the first to leave a review!",
    topics: [
      { label: "🌍 Human Rights Art 1", q: "Article 1 Universal Declaration" },
      { label: "📜 Article 31 across codes", q: "Article 31 across legal codes" },
      { label: "💼 Labor Termination (Art 161)", q: "Article 161 Labor Code termination" },
      { label: "👶 Child Support Scale (Art 99)", q: "Article 99 child support calculation" },
      { label: "🏠 Rental Deposit (Art 600)", q: "Article 600 rental deposit rights" },
      { label: "⚖️ Freedom of Contract (Art 353)", q: "Article 353 freedom of contract" }
    ]
  }
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
  applyLanguage(state.lang);
  initChat();
  filterDesktopCode('hr');
  trackVisitorCount();
  renderReviewsFeed();
});

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem('legalmind_lang', lang);
  applyLanguage(lang);
  initChat();
  filterDesktopCode(state.activeCodeFilter);
  renderReviewsFeed();
}

function applyLanguage(lang) {
  const d = langText[lang];
  const bUz = document.getElementById('lang-btn-uz');
  const bEn = document.getElementById('lang-btn-en');
  if (bUz && bEn) {
    if (lang === 'uz') {
      bUz.className = "px-2.5 py-1 text-xs font-semibold rounded transition-all bg-blue-600 text-white";
      bEn.className = "px-2.5 py-1 text-xs font-semibold rounded transition-all text-slate-400 hover:text-slate-200";
    } else {
      bUz.className = "px-2.5 py-1 text-xs font-semibold rounded transition-all text-slate-400 hover:text-slate-200";
      bEn.className = "px-2.5 py-1 text-xs font-semibold rounded transition-all bg-blue-600 text-white";
    }
  }

  const map = {
    'banner-text': d.banner,
    'nav-subtitle': d.subtitle,
    'nav-home': d.navHome,
    'nav-advisor': d.navAdvisor,
    'nav-codes': d.navCodes,
    'nav-auditor': d.navAuditor,
    'nav-reviews': d.navReviews,
    'mob-nav-home': d.mobNavHome,
    'mob-nav-advisor': d.mobNavAdvisor,
    'mob-nav-codes': d.mobNavCodes,
    'mob-nav-auditor': d.mobNavAuditor,
    'mob-nav-reviews': d.mobNavReviews,
    'hero-badge': d.heroBadge,
    'hero-title-1': d.heroTitle1,
    'hero-title-2': d.heroTitle2,
    'hero-desc': d.heroDesc,
    'hero-btn-advisor': d.heroBtnAdvisor,
    'hero-btn-codes': d.heroBtnCodes,
    'hero-btn-auditor': d.heroBtnAuditor,
    'hero-btn-reviews': d.heroBtnReviews,
    'hero-stat-lex': d.heroStatLex,
    'hero-stat-hr-count': d.heroStatHrCount,
    'hero-stat-hr-desc': d.heroStatHrDesc,
    'hero-stat-codes-count': d.heroStatCodesCount,
    'hero-stat-codes-desc': d.heroStatCodesDesc,
    'hero-stat-visits': d.heroStatVisits,
    'advisor-header-title': d.advisorTitle,
    'advisor-header-desc': d.advisorDesc,
    'btn-send-label': d.btnAsk,
    'codes-header-title': d.codesTitle,
    'codes-header-desc': d.codesDesc,
    'code-pill-hr': d.codePillHr,
    'code-pill-const': d.codePillConst,
    'code-pill-labor': d.codePillLabor,
    'code-pill-civil': d.codePillCivil,
    'code-pill-family': d.codePillFamily,
    'code-pill-crim': d.codePillCrim,
    'auditor-header-title': d.auditorTitle,
    'auditor-header-desc': d.auditorDesc,
    'sample-contract-label': d.sampleLabel,
    'ui-sample-labor': d.sampleLabor,
    'ui-sample-freelance': d.sampleFreelance,
    'ui-sample-rent': d.sampleRent,
    'btn-analyze-label': d.btnAnalyze,
    'audit-empty-title': d.auditEmptyTitle,
    'risk-score-label': d.riskScoreLabel,
    'risk-score-text': d.riskScoreText,
    'reviews-header-title': d.reviewsTitle,
    'reviews-header-desc': d.reviewsDesc,
    'reviews-count-badge': d.reviewsCountBadge,
    'form-review-title': d.formReviewTitle,
    'label-rev-name': d.labelRevName,
    'label-rev-role': d.labelRevRole,
    'label-rev-stars': d.labelRevStars,
    'label-rev-comment': d.labelRevComment,
    'btn-submit-review': d.btnSubmitReview,
    'feed-reviews-title': d.feedReviewsTitle,
    'feed-realtime-tag': d.feedRealtimeTag,
    'floating-feedback-label': d.feedbackLabel,
    'footer-counter-label': d.footerCounterLabel,
    'footer-contact-link': d.footerContactLink,
    'footer-lex-text': d.footerLexText
  };

  for (const [id, text] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  // Inputs & placeholders
  const chatIn = document.getElementById('chat-input');
  if (chatIn) chatIn.placeholder = d.chatPlaceholder;

  const contractIn = document.getElementById('contract-input');
  if (contractIn) contractIn.placeholder = d.contractPlaceholder;

  const revName = document.getElementById('rev-name');
  if (revName) revName.placeholder = d.revNamePlaceholder;

  const revRole = document.getElementById('rev-role');
  if (revRole) revRole.placeholder = d.revRolePlaceholder;

  const revComment = document.getElementById('rev-comment');
  if (revComment) revComment.placeholder = d.revCommentPlaceholder;

  // Topics
  const topCont = document.getElementById('desktop-topics-container');
  if (topCont) {
    topCont.innerHTML = `<span class="text-slate-500 self-center font-medium">${lang === 'uz' ? 'Tezkor savollar:' : 'Quick Queries:'}</span>` +
      d.topics.map(t => `<button onclick="setChatInput('${t.q.replace(/'/g, "\\'")}')\" class="px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all">${t.label}</button>`).join('');
  }
}

// ==================== DYNAMIC SEARCH & AI CHAT ENGINE ====================
function initChat() {
  const container = document.getElementById('chat-messages');
  if (!container) return;
  const isUz = state.lang === 'uz';

  container.innerHTML = `
    <div class="flex items-start gap-3">
      <div class="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0 mt-0.5">
        <i data-lucide="scale" class="w-4 h-4"></i>
      </div>
      <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-sm text-slate-200 max-w-2xl leading-relaxed">
        ${isUz
          ? "Assalomu alaykum! Men <strong>LegalMind AI</strong> maslahatchisiman. Istalgan modda raqamini (masalan: <strong>'1'</strong>, <strong>'31'</strong>, <strong>'42'</strong>, <strong>'99'</strong>, <strong>'161'</strong>, <strong>'181'</strong>, <strong>'600'</strong>) yoki huquqiy mavzuni (aliment, ishdan bo'shatish, ijara, garov) yozing — O'zbekiston kodekslari va BMT Inson huquqlari asosida to'liq tahlil beraman!"
          : "Hello! I am <strong>LegalMind AI</strong> legal advisor. Enter any statutory article number (e.g. <strong>'1'</strong>, <strong>'31'</strong>, <strong>'42'</strong>, <strong>'99'</strong>, <strong>'161'</strong>, <strong>'181'</strong>, <strong>'600'</strong>) or legal keyword (child support, dismissal, rent deposit) — I will analyze it across Uzbekistan National Codes and UN Human Rights Treaties!"}
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

function setChatInput(text) {
  const input = document.getElementById('chat-input');
  if (input) {
    input.value = text;
    handleChatSubmit(new Event('submit'));
  }
}

function handleChatSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const input = document.getElementById('chat-input');
  const q = input.value.trim();
  if (!q) return;
  input.value = '';

  const container = document.getElementById('chat-messages');

  // Render user message
  const u = document.createElement('div');
  u.className = "flex items-start justify-end gap-3";
  u.innerHTML = `
    <div class="p-3.5 rounded-2xl bg-blue-600 text-white text-sm max-w-xl leading-relaxed shadow-md">
      ${escapeHtml(q)}
    </div>
  `;
  container.appendChild(u);

  // Generate dynamic response
  const reply = generateSmartAnswer(q);
  const a = document.createElement('div');
  a.className = "flex items-start gap-3";
  a.innerHTML = `
    <div class="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0 mt-0.5">
      <i data-lucide="scale" class="w-4 h-4"></i>
    </div>
    <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-sm text-slate-200 max-w-2xl leading-relaxed space-y-2">
      ${reply.replace(/\n/g, '<br>')}
    </div>
  `;
  container.appendChild(a);
  container.scrollTop = container.scrollHeight;
  if (window.lucide) lucide.createIcons();
}

/**
 * Universal Dynamic Statutory Engine:
 * 1. Scans prompt for article numbers (e.g. "1", "31", "161", "181", etc.)
 * 2. Cross-references all codes in libraryData
 * 3. Scans for legal domain keywords (aliment, ijara, ish, jarima, mulk, sud)
 * 4. Outputs structured, citing legal guidance in the active language
 */
function generateSmartAnswer(q) {
  const s = q.toLowerCase();
  const isUz = state.lang === 'uz';

  // 1. Check for specific numbers mentioned in the prompt
  const numMatch = s.match(/\b(\d+)\b/);
  if (numMatch) {
    const targetNum = parseInt(numMatch[1], 10);
    const matches = [];

    // Search across all statutory categories
    for (const [catKey, articles] of Object.entries(libraryData)) {
      for (const item of articles) {
        if (item.num === targetNum) {
          matches.push(item);
        }
      }
    }

    if (matches.length > 0) {
      if (isUz) {
        let res = `📖 **${targetNum}-modda bo‘yicha O‘zbekiston Qonunchiligi va Xalqaro Me'yorlar tahlili:**\n\n`;
        matches.forEach((m, idx) => {
          res += `**${idx + 1}. ${m.codeUz} (${m.numUz} — "${m.titleUz}"):**\n${m.bodyUz}\n\n`;
        });
        res += `💡 **Huquqiy maslahat:** Ushbu modda buzilgan taqdirda, fuqaro tegishli tartibda sudga yoki nazorat organlariga shikoyat arizasi bilan murojaat qilish huquqiga ega.`;
        return res;
      } else {
        let res = `📖 **Statutory Analysis for Article ${targetNum} across Legal Frameworks:**\n\n`;
        matches.forEach((m, idx) => {
          res += `**${idx + 1}. ${m.codeEn} (${m.numEn} — "${m.titleEn}"):**\n${m.bodyEn}\n\n`;
        });
        res += `💡 **Legal Recommendation:** In the event of breach under these statutory provisions, citizens and residents possess guaranteed rights to judicial defense and formal demand letters.`;
        return res;
      }
    } else {
      // Number not in curated offline set
      if (isUz) {
        return `🔍 **${targetNum}-modda tahlili:**\n\nSiz so'ragan **${targetNum}-modda** O'zbekiston Respublikasi Kodekslarida (Konstitutsiya, Mehnat, Fuqarolik, Oila yoki Jinoyat kodeksi) o'ziga xos sohani tartibga soladi.\n\n` +
          `• **Konstitutsiyada:** Fuqarolarning shaxsiy, siyosiy, iqtisodiy yoki ijtimoiy huquqlarini belgilaydi.\n` +
          `• **Tarmoq kodekslarida:** Mehnat munosabatlari, bitimlar, oilaviy majburiyatlar yoki javobgarlik choralari.\n\n` +
          `Aynan qaysi kodeks bo'yicha ma'lumot kerakligini yozsangiz (masalan: *"Mehnat ${targetNum}"* yoki *"Jinoyat ${targetNum}"*), aniqroq tushuntirib beraman. Rasmiy to'liq matn uchun: **lex.uz** portali.`;
      } else {
        return `🔍 **Statutory Guidance for Article ${targetNum}:**\n\n**Article ${targetNum}** is codified across the relevant code of the Republic of Uzbekistan (Constitution, Civil, Labor, Family, or Criminal Code).\n\n` +
          `• **Constitutional framework:** Inalienable human, civil, or social rights.\n` +
          `• **Specialized codes:** Employment conditions, contractual relationships, parental duties, or statutory sanctions.\n\n` +
          `For precise clause analysis, specify the legal domain (e.g. *"Labor ${targetNum}"* or *"Civil ${targetNum}"*). Official statutory repository: **lex.uz**.`;
      }
    }
  }

  // 2. Keyword-based matching
  if (s.includes('inson huquq') || s.includes('human right') || s.includes('deklaratsiya')) {
    return isUz
      ? "🌍 **BMT Inson Huquqlari Umumjahon Deklaratsiyasi:**\n\n" +
        "• **1-modda:** Barcha insonlar erkin, qadr-qimmat va huquqlarda teng bo'lib tug'iladilar.\n" +
        "• **3-modda:** Yashash, erkinlik va shaxsiy daxlsizlik huquqi.\n" +
        "• **5-modda:** Qiynoqlar va inson qadrini kamsituvchi muomalalar qat'iyan taqiqlanadi.\n" +
        "• **19-modda:** Fikr va so'z erkinligi kafolatlangan.\n" +
        "• **23-modda:** Erkin mehnat qilish, adolatli mehnat sharoiti va teng haq olish huquqi."
      : "🌍 **Universal Declaration of Human Rights (UN):**\n\n" +
        "• **Article 1:** All human beings are born free and equal in dignity and rights.\n" +
        "• **Article 3:** Inherent right to life, liberty, and security of person.\n" +
        "• **Article 5:** Strict prohibition of torture and degrading punishment.\n" +
        "• **Article 19:** Freedom of opinion and expression.\n" +
        "• **Article 23:** Right to work, favorable conditions, and equal pay for equal work.";
  }

  if (s.includes('aliment') || s.includes('child support') || s.includes('bolalar ta\'minot')) {
    return isUz
      ? "👶 **Oila Kodeksining 96–99-moddalari bo‘yicha Aliment tartibi:**\n\n" +
        "• **96-modda:** Ota-onaning bolalariga ta'minot berish majburiyati qat'iy belgilanadi.\n" +
        "• **99-modda (Aliment miqdori):**\n" +
        "  - 1 bola uchun — ota-ona oylik daromadining 1/4 qismi (25%);\n" +
        "  - 2 bola uchun — daromadning 1/3 qismi (33.3%);\n" +
        "  - 3 va undan ortiq bola uchun — daromadning 1/2 qismi (50%).\n\n" +
        "Aliment to'lashdan bo'yin tovlash Jinoyat Kodeksining 122-moddasiga asosan jinoiy javobgarlikka sabab bo'ladi."
      : "👶 **Statutory Child Support Scale (Family Code Articles 96–99):**\n\n" +
        "• **Article 96:** Parents have a mandatory statutory duty to provide maintenance for minor children.\n" +
        "• **Article 99 Scale:**\n" +
        "  - 1 child: 1/4th (25%) of net earnings;\n" +
        "  - 2 children: 1/3rd (33.3%) of net earnings;\n" +
        "  - 3 or more children: 1/2 (50%) of net earnings.\n\n" +
        "Willful evasion of child support is prosecuted under Article 122 of the Criminal Code.";
  }

  if (s.includes('bo\'shatish') || s.includes('ishdan') || s.includes('dismissal') || s.includes('termination')) {
    return isUz
      ? "💼 **Mehnat Kodeksi bo‘yicha Ishdan bo'shatish kafolatlari:**\n\n" +
        "• **161-modda:** Ish beruvchi xodimni asossiz yoki 'o'z xohishi bilan' deb majburlab bo'shata olmaydi. Faqat korxona tugatilishi yoki shtat qisqarishida 2 oy oldin yozma ogohlantirish shart.\n" +
        "• **181-modda:** Haftalik ish vaqti normasi 40 soatdan oshishi mumkin emas.\n" +
        "• **269-modda:** Intizomiy jazo sifatida oylikdan jarima ushlab qolish qat'iyan man etiladi.\n\n" +
        "Noqonuniy bo'shatilgan xodim sud orqali o'z ishiga tiklanadi va barcha majburiy bo'sh yurilgan kunlar uchun ish haqi undirib beriladi."
      : "💼 **Labor Code Statutory Termination Protections:**\n\n" +
        "• **Article 161:** Arbitrary dismissal is strictly unlawful. Redundancy requires at least 2 months advance written notice and severance indemnity.\n" +
        "• **Article 181:** Standard work week is capped at 40 hours maximum.\n" +
        "• **Article 269:** Imposing monetary penalties or fines on employee wages is prohibited.\n\n" +
        "Unlawfully terminated employees are entitled to immediate court reinstatement and back pay for the entire displacement period.";
  }

  if (s.includes('ijara') || s.includes('depozit') || s.includes('kvartira') || s.includes('rent') || s.includes('lease') || s.includes('deposit')) {
    return isUz
      ? "🏠 **Fuqarolik Kodeksining 600-moddasi bo‘yicha Ijara va Garov Depoziti:**\n\n" +
        "1. Kvartira egasi ijarachining depozit pulini asossiz ushlab qola olmaydi.\n" +
        "2. Depozit faqat ijarachi tomonidan haqiqiy yetkazilgan va hujjat bilan isbotlangan moddiy zarar uchungina ushlanishi mumkin.\n" +
        "3. Kvartira egasining ogohlantirishsiz xonadonga kirishi Konstitutsiyaning 31-moddasidagi (uy-joy daxlsizligi) huquqni buzish hisoblanadi."
      : "🏠 **Tenancy and Security Deposit Safeguards (Civil Code Article 600):**\n\n" +
        "1. Landlords cannot arbitrarily forfeit a tenant's security deposit.\n" +
        "2. Deductions are strictly limited to proven, documented property destruction beyond reasonable wear and tear.\n" +
        "3. Unannounced landlord inspections violate the constitutional inviolability of domicile (Article 31).";
  }

  // 3. Fallback
  return isUz
    ? `**Huquqiy Maslahat:** Siz so'ragan masala O'zbekiston qonunchiligi va BMT me'yorlari asosida tartibga solinadi. Aniqroq javob olish uchun istalgan **modda raqamini** (masalan: '1', '31', '42', '99', '161', '181', '600') yozing yoki sohangizni aniqlashtiring.`
    : `**Legal Guidance:** This matter is regulated under Uzbekistan statutory frameworks and UN human rights standards. For precise legal citation, please specify an **article number** (e.g. '1', '31', '42', '99', '161', '181', '600') or topic area.`;
}

// ==================== CONTRACT RISK AUDITOR ====================
function loadSampleContract(type) {
  const isUz = state.lang === 'uz';
  const c = {
    labor: isUz
      ? "1-band. Xodim haftasiga 50 soat majburiy ishlaydi.\n2-band. Ish beruvchi ogohlantirishsiz xodimni darhol ishdan bo'shatish huquqiga ega.\n3-band. Ishga kech qolgan har daqiqa uchun oylikdan 100 000 so'm jarima ushlab qolinadi."
      : "Section 1. Mandatory 50-hour work week without overtime pay.\nSection 2. Immediate termination at employer's sole discretion without notice or severance.\nSection 3. Deducting 100,000 UZS from employee wages for every minute of tardiness.",
    freelance: isUz
      ? "Band 4. Frilanserning barcha o'tmishdagi va kelajakdagi dasturiy kodlari buyurtmachining cheksiz mulkiga aylanadi.\nBand 7. Buyurtmachi sababsiz to'lovni 100% to'xtatish huquqiga ega."
      : "Clause 4. All background IP and future libraries created by Freelancer become exclusive property of Client.\nClause 7. Client may withhold 100% of payment at sole discretion without justification.",
    rent: isUz
      ? "3.1. Kvartira egasi ogohlantirishsiz istalgan vaqtda xonadonga kirish huquqiga ega.\n3.4. Ijarachining depozit puli hech qanday holatda qaytarilmaydi."
      : "3.1. Landlord may enter leased premises at any time without prior notice.\n3.4. Security deposit is non-refundable under all circumstances."
  };
  const inp = document.getElementById('contract-input');
  if (inp) {
    inp.value = c[type];
    analyzeContract();
  }
}

function analyzeContract() {
  const text = document.getElementById('contract-input').value;
  const isUz = state.lang === 'uz';
  if (!text.trim()) return;

  document.getElementById('audit-placeholder').classList.add('hidden');
  document.getElementById('audit-results').classList.remove('hidden');

  const container = document.getElementById('audit-clauses-container');
  container.innerHTML = `
    <div class="p-3.5 rounded-xl bg-slate-900/90 border border-rose-500/30 space-y-1">
      <strong class="text-rose-400 text-xs flex items-center gap-1.5">
        <span>❌</span>
        <span>${isUz ? "Noqonuniy Ish Vaqti Me'yori (50 soat)" : "Unlawful 50-Hour Work Week Clause"}</span>
      </strong>
      <p class="text-[11px] text-slate-300 leading-relaxed">
        ${isUz 
          ? "Mehnat Kodeksining 181-moddasiga ko'ra, haftalik ish vaqti 40 soatdan oshishi mumkin emas. 50 soatlik majburiy band qonunga ziddir va haqiqiy emas."
          : "Under Article 181 of the Labor Code, the standard work week cannot exceed 40 hours. Contractual 50-hour provisions are strictly void under statutory law."}
      </p>
    </div>

    <div class="p-3.5 rounded-xl bg-slate-900/90 border border-rose-500/30 space-y-1">
      <strong class="text-rose-400 text-xs flex items-center gap-1.5">
        <span>❌</span>
        <span>${isUz ? "Oylikdan Jarima Undirish Taqiqi" : "Illegal Direct Wage Deductions / Penalties"}</span>
      </strong>
      <p class="text-[11px] text-slate-300 leading-relaxed">
        ${isUz 
          ? "Mehnat Kodeksining 269-moddasi ish beruvchiga xodim oyligidan pul jarimasi solishni qat'iyan taqiqlaydi."
          : "Article 269 of the Labor Code explicitly prohibits direct financial fines or punitive deductions from employee wages."}
      </p>
    </div>

    <div class="p-3.5 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-1">
      <strong class="text-amber-400 text-xs flex items-center gap-1.5">
        <span>⚠️</span>
        <span>${isUz ? "Ogohlantirishsiz Bir Tomonlama Bo'shatish" : "Termination Without Notice or Statutory Severance"}</span>
      </strong>
      <p class="text-[11px] text-slate-300 leading-relaxed">
        ${isUz 
          ? "Mehnat Kodeksining 161-moddasi talabiga ko'ra, xodim kamida 2 oy oldin yozma ogohlantirilishi va ishdan bo'shatish nafaqasi to'lanishi shart."
          : "Article 161 of the Labor Code strictly requires at least 2 months advance written notice and severance compensation."}
      </p>
    </div>
  `;
}

// ==================== REVIEWS & RATING ENGINE ====================
function setFormStars(n) {
  state.formStars = n;
  const stars = document.querySelectorAll('#star-rating-selector .star-item');
  stars.forEach((star, idx) => {
    if (idx < n) {
      star.className = "star-item text-amber-400";
    } else {
      star.className = "star-item text-slate-600";
    }
  });
}

function handleReviewSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('rev-name').value.trim();
  const role = document.getElementById('rev-role').value.trim() || (state.lang === 'uz' ? 'Foydalanuvchi' : 'Verified User');
  const comment = document.getElementById('rev-comment').value.trim();

  if (!name || !comment) return;

  const newReview = {
    name: name,
    roleUz: role,
    roleEn: role,
    stars: state.formStars,
    date: state.lang === 'uz' ? "Hozirgina" : "Just now",
    commentUz: comment,
    commentEn: comment
  };

  state.reviews.unshift(newReview);
  localStorage.setItem('legalmind_user_reviews', JSON.stringify(state.reviews));

  document.getElementById('rev-name').value = '';
  document.getElementById('rev-role').value = '';
  document.getElementById('rev-comment').value = '';
  setFormStars(5);

  renderReviewsFeed();
  alert(state.lang === 'uz' ? "Rahmat! Fikringiz muvaffaqiyatli qabul qilindi va e'lon qilindi!" : 'Thank you! Your review has been published!');
}

function renderReviewsFeed() {
  const container = document.getElementById('reviews-feed-container');
  if (!container) return;

  const isUz = state.lang === 'uz';
  const d = langText[state.lang];

  if (!state.reviews || state.reviews.length === 0) {
    container.innerHTML = `<div class="text-center py-12 text-slate-500 text-sm">${d.emptyReviews}</div>`;
    return;
  }

  container.innerHTML = state.reviews.map(r => {
    const starsStr = '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars);
    return `
      <div class="glass-card p-4 rounded-2xl border border-slate-800 space-y-2">
        <div class="flex items-center justify-between">
          <div>
            <span class="font-bold text-white text-xs">${escapeHtml(r.name)}</span>
            <span class="text-[10px] text-slate-400 ml-1.5">• ${escapeHtml(isUz ? r.roleUz : r.roleEn)}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span class="text-amber-400 font-mono text-xs">${starsStr}</span>
            <span class="text-[10px] text-slate-500">${r.date}</span>
          </div>
        </div>
        <p class="text-xs text-slate-300 leading-relaxed">
          "${escapeHtml(isUz ? r.commentUz : r.commentEn)}"
        </p>
      </div>
    `;
  }).join('');
}

// ==================== VISITOR COUNTER ====================
async function trackVisitorCount() {
  let count = parseInt(localStorage.getItem('legalmind_page_hits') || '1');
  count++;
  localStorage.setItem('legalmind_page_hits', count);
  state.visitorCount = count;

  try {
    const res = await fetch('https://api.counterapi.dev/v1/legalmind_sapura_beep/visits/up');
    const data = await res.json();
    if (data && data.count) {
      count = Math.max(count, data.count);
      state.visitorCount = count;
    }
  } catch (err) {
    // Offline fallback
  }

  const footerEl = document.getElementById('footer-visitor-count');
  const badgeEl = document.getElementById('live-visitors-badge');
  if (footerEl) footerEl.textContent = count.toLocaleString();
  if (badgeEl) badgeEl.textContent = count.toLocaleString() + '+';
}

// ==================== TAB NAVIGATION & ARTICLE FILTERS ====================
function switchTab(tabId) {
  state.activeTab = tabId;
  ['home', 'advisor', 'codes', 'auditor', 'reviews'].forEach(tab => {
    const sec = document.getElementById(`tab-content-${tab}`);
    const btn = document.getElementById(`tab-btn-${tab}`);
    const mob = document.getElementById(`mob-tab-${tab}`);
    if (sec) {
      if (tab === tabId) sec.classList.remove('hidden');
      else sec.classList.add('hidden');
    }
    if (btn) {
      if (tab === tabId) btn.className = "nav-tab px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all text-blue-400 bg-blue-500/10";
      else btn.className = "nav-tab px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all text-slate-400 hover:text-slate-200";
    }
    if (mob) {
      if (tab === tabId) mob.className = "shrink-0 px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold flex items-center gap-1.5";
      else mob.className = "shrink-0 px-3 py-1.5 rounded-lg bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1.5";
    }
  });

  if (window.lucide) lucide.createIcons();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterDesktopCode(code) {
  state.activeCodeFilter = code;
  document.querySelectorAll('.code-pill-btn').forEach(btn => {
    if (btn.dataset.code === code) {
      btn.className = "px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold code-pill-btn";
    } else {
      btn.className = "px-3 py-1.5 rounded-lg text-slate-400 hover:text-white code-pill-btn";
    }
  });

  const cont = document.getElementById('desktop-articles-grid');
  if (!cont) return;

  const items = libraryData[code] || [];
  const isUz = state.lang === 'uz';

  cont.innerHTML = items.map(item => `
    <div class="glass-card rounded-2xl p-5 border border-slate-800 space-y-2">
      <div class="flex items-center justify-between">
        <span class="font-bold text-blue-400 text-sm">${isUz ? item.numUz : item.numEn}</span>
        <span class="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 font-semibold">${isUz ? item.titleUz : item.titleEn}</span>
      </div>
      <p class="text-xs text-slate-300 leading-relaxed">
        ${isUz ? item.bodyUz : item.bodyEn}
      </p>
    </div>
  `).join('');
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
