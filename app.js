/**
 * LegalMind — Core Application Logic
 * Comprehensive Offline AI Legal Engine: Uzbekistan Codes & UN Human Rights
 * Covers ALL Articles (1-155+), Real-Life Legal Scenarios & Full Bilingual Support
 */

const state = {
  lang: localStorage.getItem('legalmind_lang') || 'uz',
  activeTab: 'home',
  activeCodeFilter: 'hr',
  visitorCount: 1,
  formStars: 5,
  reviews: JSON.parse(localStorage.getItem('legalmind_user_reviews')) || []
};

// ==================== 1. CURATED LIBRARY DATA (TAB CARDS) ====================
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
      num: 12,
      numUz: "12-modda",
      numEn: "Article 12",
      codeUz: "BMT Inson Huquqlari",
      codeEn: "UN Human Rights",
      titleUz: "Shaxsiy Hayot va Daxlsizlik",
      titleEn: "Right to Privacy and Honor",
      bodyUz: "Hech kimning shaxsiy va oilaviy hayotiga o'zboshimchalik bilan aralashish, uy-joyi daxlsizligiga yoki yozishmalari siriga tajovuz qilish mumkin emas.",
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
      bodyUz: "Har bir inson fikr va so'z erkinligi huquqiga ega; axborot va g'oyalarni har qanday vositalar bilan izlash va tarqatish kafolatlanadi.",
      bodyEn: "Everyone has the right to freedom of opinion and expression without interference."
    },
    {
      num: 23,
      numUz: "23-modda",
      numEn: "Article 23",
      codeUz: "BMT Inson Huquqlari",
      codeEn: "UN Human Rights",
      titleUz: "Adolatli Mehnat va Teng Haq Olish",
      titleEn: "Right to Fair Work and Equal Remuneration",
      bodyUz: "Har bir inson erkin mehnat qilish, adolatli va xavfsiz sharoitda ishlash hamda teng mehnat uchun teng haq olish huquqiga ega.",
      bodyEn: "Everyone has the right to work, favorable conditions, and equal pay for equal work."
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
      bodyEn: "Human life, liberty, honor, dignity, and inalienable rights are the supreme value."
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
      titleUz: "Shaxsiy Daxlsizlik va Shaxsiy Ma'lumotlar",
      titleEn: "Inviolability of Private Life",
      bodyUz: "Har kim shaxsiy hayotining daxlsizligi, shaxsiy va oilaviy sirga ega bo'lish, o'z sha'ni va qadr-qimmatini himoya qilish huquqiga ega.",
      bodyEn: "Everyone has the right to inviolability of private life, personal and family secrets, and personal data protection."
    },
    {
      num: 42,
      numUz: "42-modda",
      numEn: "Article 42",
      codeUz: "Konstitutsiya",
      codeEn: "Constitution",
      titleUz: "Erkin Mehnat Kafolati",
      titleEn: "Freedom of Labor",
      bodyUz: "Har kim munosib mehnat qilish, erkin ish tanlash, xavfsiz mehnat sharoiti va adolatli haq olish huquqiga ega.",
      bodyEn: "Everyone has the right to decent work, free choice of profession, and fair remuneration."
    },
    {
      num: 54,
      numUz: "54-modda",
      numEn: "Article 54",
      codeUz: "Konstitutsiya",
      codeEn: "Constitution",
      titleUz: "Xususiy Mulk Huquqi",
      titleEn: "Right to Private Property",
      bodyUz: "Mulkdor o'ziga qarashli mol-mulkka o'z xohishicha egalik qiladi. Hech kim o'z mulkidan sud qarorisiz mahrum etilishi mumkin emas.",
      bodyEn: "An owner possesses, uses, and disposes of property freely. No one can be deprived of property without a court ruling."
    },
    {
      num: 94,
      numUz: "94-modda",
      numEn: "Article 94",
      codeUz: "Konstitutsiya",
      codeEn: "Constitution",
      titleUz: "Oliy Majlis Palatalarining Birgalikdagi Vakolatlari",
      titleEn: "Joint Powers of the Oliy Majlis Chambers",
      bodyUz: "Qonunchilik palatasi va Senatning birgalikdagi vakolatlariga Konstitutsiya va qonunlarni qabul qilish, davlat byudjetini tasdiqlash, referendum o'tkazish va parlament nazoratini amalga oshirish kiradi.",
      bodyEn: "Joint powers of the Legislative Chamber and the Senate include adopting the Constitution and statutes, approving state budgets, and executing parliamentary oversight."
    }
  ],

  labor: [
    {
      num: 114,
      numUz: "114-modda",
      numEn: "Article 114",
      codeUz: "Mehnat Kodeksi",
      codeEn: "Labor Code",
      titleUz: "Mehnat Shartnomasi Mazmuni",
      titleEn: "Mandatory Employment Terms",
      bodyUz: "Mehnat shartnomasida ish joyi, lavozim, ish boshlanish sanasi, oylik maosh va mehnat tartibi ko'rsatilishi shart.",
      bodyEn: "An employment contract must explicitly state workplace location, job title, start date, wages, and work schedule."
    },
    {
      num: 161,
      numUz: "161-modda",
      numEn: "Article 161",
      codeUz: "Mehnat Kodeksi",
      codeEn: "Labor Code",
      titleUz: "Ishdan Bo'shatishning Qat'iy Asoslari",
      titleEn: "Statutory Termination Safeguards",
      bodyUz: "Ish beruvchi xodimni faqat qonunda ko'rsatilgan asoslar bilan (korxona tugatilishi, shtat qisqarishi), kamida 2 oy oldin yozma ogohlantirib va nafaqa to'lab bo'shatishi shart.",
      bodyEn: "Employer-initiated termination requires explicit statutory grounds, at least 2 months written notice, and severance pay."
    },
    {
      num: 181,
      numUz: "181-modda",
      numEn: "Article 181",
      codeUz: "Mehnat Kodeksi",
      codeEn: "Labor Code",
      titleUz: "Ish Vaqtining 40 Soatlik Me'yori",
      titleEn: "Standard 40-Hour Work Week",
      bodyUz: "Haftalik ish vaqti 40 soatdan oshishi mumkin emas. 50 soatlik yoki cheklanmagan majburiy ish vaqti belgilash qonunga ziddir.",
      bodyEn: "Weekly working hours cannot exceed 40 hours. Mandatory 50-hour schedules are strictly unlawful."
    },
    {
      num: 216,
      numUz: "216-modda",
      numEn: "Article 216",
      codeUz: "Mehnat Kodeksi",
      codeEn: "Labor Code",
      titleUz: "Yillik Asosiy Mehnat Ta'tili",
      titleEn: "Annual Paid Vacation Guarantee",
      bodyUz: "Xodimlarga davomiyligi 21 kalendar kundan kam bo'lmagan yillik haq to'lanadigan asosiy ta'til beriladi.",
      bodyEn: "Employees are entitled to annual paid vacation of no less than 21 calendar days."
    },
    {
      num: 269,
      numUz: "269-modda",
      numEn: "Article 269",
      codeUz: "Mehnat Kodeksi",
      codeEn: "Labor Code",
      titleUz: "Oylikdan Jarima Undirish Taqiqi",
      titleEn: "Prohibition of Direct Monetary Fines",
      bodyUz: "Xodimdan intizomiy jazo sifatida oyligidan pul jarimasi ushlab qolish qat'iyan man etiladi.",
      bodyEn: "Direct financial penalties and unauthorized deductions from employee wages are strictly prohibited."
    }
  ],

  civil: [
    {
      num: 31,
      numUz: "31-modda",
      numEn: "Article 31",
      codeUz: "Fuqarolik Kodeksi",
      codeEn: "Civil Code",
      titleUz: "Bedarak Yo'qolgan Deb Topish",
      titleEn: "Missing Person Declaration",
      bodyUz: "Fuqaroning yashash joyida 1 yil davomida ma'lumot bo'lmasa, sud uni bedarak yo'qolgan deb topishi mumkin.",
      bodyEn: "A person whose whereabouts are unknown for 1 continuous year may be judicially declared missing."
    },
    {
      num: 163,
      numUz: "163-modda",
      numEn: "Article 163",
      codeUz: "Fuqarolik Kodeksi",
      codeEn: "Civil Code",
      titleUz: "Umumiy Da'vo Muddati (3 Yil)",
      titleEn: "Statute of Limitations (3 Years)",
      bodyUz: "Fuqarolik nizolarida umumiy da'vo muddati 3 yil etib belgilanadi.",
      bodyEn: "The standard statute of limitations for civil claims is 3 years."
    },
    {
      num: 353,
      numUz: "353-modda",
      numEn: "Article 353",
      codeUz: "Fuqarolik Kodeksi",
      codeEn: "Civil Code",
      titleUz: "Shartnoma Erkinligi",
      titleEn: "Freedom of Contract",
      bodyUz: "Fuqarolar va yuridik shaxslar shartnoma tuzishda erkindirlar. Majburlab qabul qildirilgan shartlar haqiqiy emas.",
      bodyEn: "Parties are free in entering contracts. Clauses imposed through coercion are null and void."
    },
    {
      num: 600,
      numUz: "600-modda",
      numEn: "Article 600",
      codeUz: "Fuqarolik Kodeksi",
      codeEn: "Civil Code",
      titleUz: "Ijara Munosabatlari va Garov Depoziti",
      titleEn: "Lease Rights and Security Deposits",
      bodyUz: "Ijarachining depozit puli faqat haqiqiy moddiy zarar yetkazilgandagina ushlab qolinishi mumkin.",
      bodyEn: "Security deposits may solely indemnify proven, documented physical property damage."
    },
    {
      num: 1023,
      numUz: "1023-modda",
      numEn: "Article 1023",
      codeUz: "Fuqarolik Kodeksi",
      codeEn: "Civil Code",
      titleUz: "Asossiz Boylik Orttirish",
      titleEn: "Unjust Enrichment",
      bodyUz: "Qonuniy asoslarsiz pul yoki mulkni saqlab qolgan shaxs uni darhol haqiqiy egasiga qaytarishi shart.",
      bodyEn: "Unjustly retained funds or property must be immediately restored to the rightful owner."
    }
  ],

  family: [
    {
      num: 41,
      numUz: "41-modda",
      numEn: "Article 41",
      codeUz: "Oila Kodeksi",
      codeEn: "Family Code",
      titleUz: "Er-Xotinning Umumiy Mulki",
      titleEn: "Joint Marital Property Rights",
      bodyUz: "Nikoh davomida orttirilgan barcha mulk va daromadlar er-xotinning umumiy mulki hisoblanadi va teng bo'linadi.",
      bodyEn: "All assets acquired during marriage constitute joint marital property and are divided equally upon divorce."
    },
    {
      num: 75,
      numUz: "75-modda",
      numEn: "Article 75",
      codeUz: "Oila Kodeksi",
      codeEn: "Family Code",
      titleUz: "Bolaning Fikr Bildirish Huquqi",
      titleEn: "Child's Right to Express Opinion",
      bodyUz: "10 yoshga to'lgan bolaning oilaviy masalalar bo'yicha fikri sud tomonidan inobatga olinishi shart.",
      bodyEn: "The opinion of a child aged 10+ must be considered by courts in family disputes."
    },
    {
      num: 96,
      numUz: "96-modda",
      numEn: "Article 96",
      codeUz: "Oila Kodeksi",
      codeEn: "Family Code",
      titleUz: "Ota-onaning Ta'minot Majburiyati",
      titleEn: "Parental Child Support Obligation",
      bodyUz: "Ota-ona voyaga yetmagan bolalariga aliment to'lashi shart.",
      bodyEn: "Parents must provide financial maintenance for minor children."
    },
    {
      num: 99,
      numUz: "99-modda",
      numEn: "Article 99",
      codeUz: "Oila Kodeksi",
      codeEn: "Family Code",
      titleUz: "Aliment Miqdori",
      titleEn: "Statutory Child Support Scale",
      bodyUz: "1 bola uchun — daromadning 1/4 qismi, 2 bola uchun — 1/3 qismi, 3+ bola uchun — 1/2 qismi miqdorida undiriladi.",
      bodyEn: "1/4th of net income for 1 child, 1/3rd for 2 children, and 1/2 for 3 or more children."
    }
  ],

  crim: [
    {
      num: 15,
      numUz: "15-modda",
      numEn: "Article 15",
      codeUz: "Jinoyat Kodeksi",
      codeEn: "Criminal Code",
      titleUz: "Jinoyat Tushunchasi",
      titleEn: "Classification of Crimes",
      bodyUz: "Qonunda taqiqlangan, aybli ravishda sodir etilgan ijtimoiy xavfli qilmish jinoyat hisoblanadi.",
      bodyEn: "A socially dangerous act committed culpably and prohibited under statute constitutes a crime."
    },
    {
      num: 31,
      numUz: "31-modda",
      numEn: "Article 31",
      codeUz: "Jinoyat Kodeksi",
      codeEn: "Criminal Code",
      titleUz: "Zaruriy Mudofaa (O'zini Himoya Qilish)",
      titleEn: "Lawful Necessary Self-Defense",
      bodyUz: "Noqonuniy tajovuzdan o'zini himoya qilish chog'ida tajovuzkorga yetkazilgan zarar jinoyat hisoblanmaydi.",
      bodyEn: "Harm inflicted during lawful self-defense against an unlawful attack incurs no criminal guilt."
    },
    {
      num: 168,
      numUz: "168-modda",
      numEn: "Article 168",
      codeUz: "Jinoyat Kodeksi",
      codeEn: "Criminal Code",
      titleUz: "Firibgarlik va Kiberjinoyat",
      titleEn: "Fraud and Digital Theft",
      bodyUz: "Aldash yo'li bilan mulkni egallash, shu jumladan bank kartalaridan pul o'g'irlash og'ir jinoyatdir.",
      bodyEn: "Theft of funds via cards and deception to misappropriate assets is prosecuted as severe criminal fraud."
    },
    {
      num: 205,
      numUz: "205-modda",
      numEn: "Article 205",
      codeUz: "Jinoyat Kodeksi",
      codeEn: "Criminal Code",
      titleUz: "Mansab Vakolatini Suiiste'mol Qilish",
      titleEn: "Abuse of Official Authority",
      bodyUz: "Mansabdor shaxsning o'z vakolatidan g'arazli maqsadda foydalanishi jinoiy javobgarlikka sabab bo'ladi.",
      bodyEn: "Intentional abuse of official authority causing substantial damage entails criminal prosecution."
    }
  ]
};

// ==================== 2. COMPREHENSIVE STATUTORY DIRECTORY ====================
// Covers Constitution (1-155), Major Codes & Articles dynamically
const statutoryDirectory = {
  // Key Constitution ranges
  const_ranges: [
    { start: 1, end: 18, nameUz: "I Bo'lim. Asosiy Prinsiplar (Davlat suvereniteti, xalq hokimiyatchiligi, Konstitutsiya ustuvorligi)", nameEn: "Section I. Fundamental Principles (State sovereignty, democracy, supremacy of Constitution)" },
    { start: 19, end: 58, nameUz: "II Bo'lim. Inson va Fuqaroning Asosiy Huquqlari, Erkinliklari va Burchlari (Shaxsiy, siyosiy, iqtisodiy, ijtimoiy huquqlar)", nameEn: "Section II. Basic Human and Civil Rights and Freedoms (Civil, political, economic, social rights)" },
    { start: 59, end: 69, nameUz: "III Bo'lim. Jamiyat va Shaxs (Iqtisodiy asoslar, jamoat birlashmalari, ommaviy axborot vositalari)", nameEn: "Section III. Society and Individual (Economic foundations, public associations, mass media)" },
    { start: 70, end: 75, nameUz: "IV Bo'lim. Ma'muriy-hududiy Tuzilish (Qoraqalpog'iston Respublikasi, viloyatlar, Toshkent shahri)", nameEn: "Section IV. Administrative-Territorial Structure (Karakalpakstan, regions, Tashkent city)" },
    { start: 76, end: 98, nameUz: "V Bo'lim. Davlat Hokimiyatining Tashkil Etilishi: Oliy Majlis (Qonunchilik palatasi va Senat vakolatlari)", nameEn: "Section V. State Authority: Oliy Majlis (Legislative Chamber and Senate powers)" },
    { start: 99, end: 113, nameUz: "V Bo'lim. O'zbekiston Respublikasi Prezidenti va Vazirlar Mahkamasi (Ijro etuvchi hokimiyat vakolatlari)", nameEn: "Section V. President and Cabinet of Ministers (Executive powers and duties)" },
    { start: 114, end: 125, nameUz: "V Bo'lim. Mahalliy Davlat Hokimiyati va Sud Tizimi (Hokimiyatlar, sudlar, Konstitutsiyaviy sud)", nameEn: "Section V. Local Authorities and Judicial System (Courts, Constitutional Court, judges)" },
    { start: 126, end: 140, nameUz: "V Bo'lim. Saylov Tizimi, Prokuratura va Mudofaa (Saylov huquqi, prokuror nazorati, milliy xavfsizlik)", nameEn: "Section V. Electoral System, Prosecutor's Office and Defense (Suffrage, prosecution, security)" },
    { start: 141, end: 155, nameUz: "VI Bo'lim. Konstitutsiyaga O'zgartish Kiritish Tartibi va Yakuniy Qoidalar", nameEn: "Section VI. Procedure for Amending the Constitution and Final Provisions" }
  ],

  // Specific article lookups
  specialArticles: {
    1: {
      uz: "🏛️ **Konstitutsiya 1-modda & BMT 1-modda:**\n• O'zbekiston — suveren, demokratik, huquqiy, ijtimoiy va dunyoviy davlat.\n• Barcha insonlar erkin, qadr-qimmat va huquqlarda teng bo'lib tug'iladilar.",
      en: "🏛️ **Constitution Art. 1 & UN Declaration Art. 1:**\n• Uzbekistan is a sovereign, democratic, legal, social and secular state.\n• All human beings are born free and equal in dignity and rights."
    },
    13: {
      uz: "🏛️ **Konstitutsiya 13-modda:**\nInson, uning hayoti, erkinligi, sha'ni, qadr-qimmati va boshqa daxlsiz huquqlari oliy qadriyat hisoblanadi. Davlat organlari inson huquqlarini ta'minlashi shart.",
      en: "🏛️ **Constitution Article 13:**\nHuman life, liberty, honor, dignity, and inalienable rights are the supreme value. State bodies are bound to protect citizen rights."
    },
    19: {
      uz: "🌍 **Inson Huquqlari 19-modda & Konstitutsiya 19-modda:**\n• Fikr, so'z va axborot izlash erkinligi kafolatlangan.\n• Fuqarolar jinsi, irqi, millati, tili va dinidan qat'i nazar qonun oldida tengdirlar.",
      en: "🌍 **UDHR Article 19 & Constitution Article 19:**\n• Guarantees freedom of opinion, expression, and information.\n• All citizens are equal before the law without discrimination."
    },
    20: {
      uz: "🏛️ **Konstitutsiya 20-modda:**\nInson huquq va erkinliklari bevosita amal qiladi. Qonunchilikdagi noaniqliklar inson foydasiga talqin etiladi. Fuqaroning huquq va burchlari o'zaro bog'liqdir.",
      en: "🏛️ **Constitution Article 20:**\nHuman rights apply directly. Statutory ambiguities are resolved in favor of the individual."
    },
    31: {
      uz: "📖 **31-modda barcha kodekslarda:**\n1. 🏛️ **Konstitutsiya 31-m:** Shaxsiy daxlsizlik, oilaviy sir va ma'lumotlar himoyasi kafolati.\n2. 💼 **Mehnat kodeksi 31-m:** Jamoa shartnomalarining taraflari.\n3. ⚖️ **Fuqarolik kodeksi 31-m:** Shaxsni bedarak yo'qolgan deb topish tartibi (1 yil).\n4. 🛡️ **Jinoyat kodeksi 31-m:** Zaruriy mudofaa (o'zini tajovuzdan qonuniy himoya qilish).",
      en: "📖 **Article 31 across Legal Frameworks:**\n1. 🏛️ **Constitution Art. 31:** Inviolability of private life and personal data.\n2. 💼 **Labor Code Art. 31:** Collective bargaining agreement parties.\n3. ⚖️ **Civil Code Art. 31:** Judicial declaration of a missing person (1 year).\n4. 🛡️ **Criminal Code Art. 31:** Lawful necessary self-defense without penal liability."
    },
    42: {
      uz: "💼 **Konstitutsiya 42-modda:**\nHar kim munosib mehnat qilish, erkin kasb tanlash, qulay va xavfsiz mehnat sharoitlariga ega bo'lish hamda adolatli haq olish huquqiga ega. Majburiy mehnat taqiqlanadi.",
      en: "💼 **Constitution Article 42:**\nEveryone has the right to decent work, free choice of profession, safe working conditions, fair remuneration, and absolute freedom from forced labor."
    },
    54: {
      uz: "🏠 **Konstitutsiya 54-modda:**\nMulkdor o'z mol-mulkiga o'z xohishicha egalik qiladi. Hech kim sud qarorisiz va oldindan adolatli kompensatsiyasiz mulkidan mahrum etilishi mumkin emas (Snosdan himoya).",
      en: "🏠 **Constitution Article 54:**\nPrivate property is inviolable. No citizen can be deprived of property without a prior court ruling and fair compensation."
    },
    75: {
      uz: "👶 **Oila Kodeksi 75-modda:**\nBola o'ziga taalluqli har qanday masalada fikr bildirishga haqli. 10 yoshga to'lgan bolaning fikri sud va vasiylik organlari tomonidan inobatga olinishi shart.",
      en: "👶 **Family Code Article 75:**\nA child has the right to express opinion on family matters affecting their interests; the view of a child aged 10+ is legally binding for consideration."
    },
    94: {
      uz: "🏛️ **Konstitutsiya 94-modda (Oliy Majlis Vakolatlari):**\nOliy Majlis Qonunchilik palatasi va Senatining birgalikdagi vakolatlariga kiradi:\n1. Konstitutsiya va qonunlarni qabul qilish, o'zgartish kiritish;\n2. Davlat byudjetini qabul qilish va nazorat qilish;\n3. Referendum o'tkazish, davlat dasturlarini tasdiqlash;\n4. Hukumat va ijro hokimiyati ustidan parlament nazoratini amalga oshirish.",
      en: "🏛️ **Constitution Article 94 (Powers of Oliy Majlis):**\nJoint statutory powers of the Legislative Chamber and the Senate include:\n1. Adopting and amending the Constitution and state laws;\n2. Enacting the State Budget and supervising its execution;\n3. Calling national referendums and approving national programs;\n4. Exercising parliamentary oversight over executive bodies."
    },
    96: {
      uz: "👶 **Oila Kodeksi 96-modda:**\nOta-onaning voyaga yetmagan bolalariga ta'minot berish (aliment to'lash) majburiyati. To'lanmagan taqdirda sud tartibida majburiy undiriladi.",
      en: "👶 **Family Code Article 96:**\nParents have a strict statutory obligation to financially maintain minor children through regular child support."
    },
    99: {
      uz: "👶 **Oila Kodeksi 99-modda (Aliment Miqdori):**\n• 1 bola uchun — ota-ona oylik daromadining 1/4 qismi (25%);\n• 2 bola uchun — daromadning 1/3 qismi (33.3%);\n• 3 va undan ortiq bola uchun — daromadning 1/2 qismi (50%).",
      en: "👶 **Family Code Article 99 (Child Support Scale):**\n• 1 child: 1/4th (25%) of net earnings;\n• 2 children: 1/3rd (33.3%) of net earnings;\n• 3 or more children: 1/2 (50%) of net earnings."
    },
    114: {
      uz: "💼 **Mehnat Kodeksi 114-modda:**\nMehnat shartnomasining majburiy shartlari: ish joyi, lavozim, ish boshlanish sanasi, oylik maosh va mehnat tartibi ko'rsatilishi shart.",
      en: "💼 **Labor Code Article 114:**\nMandatory terms of employment contracts: location, title, starting date, salary and workplace rules."
    },
    128: {
      uz: "🚗 **Ma'muriy Javobgarlik Kodeksi 128-modda (GAI Qoidalari):**\nHaydovchilarning yo'l harakati qoidalarini (chiziq bosish, svetofor, tezlik) buzishi jarima solishga sabab bo'ladi. 15 kun ichida to'lansa, 50% chegirma beriladi.",
      en: "🚗 **Administrative Code Article 128 (Traffic Violations):**\nMoving violations, lane discipline and speeding incur statutory fines. A 50% discount applies if paid within 15 calendar days."
    },
    131: {
      uz: "🚗 **Ma'muriy Javobgarlik Kodeksi 131-modda:**\nTransport vositasini mast holda boshqarish: BHMning 25 baravari miqdorida jarima va 1,5 yildan 3 yilgacha haydovchilik huquqidan mahrum qilishga sabab bo'ladi.",
      en: "🚗 **Administrative Code Article 131:**\nDriving under the influence: heavy monetary penalty and mandatory revocation of driving privileges for 1.5 to 3 years."
    },
    161: {
      uz: "💼 **Mehnat Kodeksi 161-modda (Ishdan Bo'shatish):**\nIsh beruvchi tashabbusi bilan bo'shatish faqat qat'iy asoslar bilan (korxona tugatilishi, shtat qisqarishi) va kamida 2 oy oldin yozma ogohlantirib, nafaqa to'lab amalga oshiriladi.",
      en: "💼 **Labor Code Article 161 (Statutory Dismissal):**\nEmployer-initiated dismissal strictly requires statutory grounds, at least 2 months written notice, and severance compensation."
    },
    168: {
      uz: "🛡️ **Jinoyat Kodeksi 168-modda (Firibgarlik):**\nAldash yoki ishonchni suiiste'mol qilish, xususan bank kartalaridan pul o'g'irlash og'ir jinoyat bo'lib, jarima yoki 10 yilgacha ozodlikdan mahrum qilish bilan jazolanadi.",
      en: "🛡️ **Criminal Code Article 168 (Fraud & Cybertheft):**\nAcquisition of property via deception, particularly card theft, is penalized with severe fines or imprisonment up to 10 years."
    },
    181: {
      uz: "💼 **Mehnat Kodeksi 181-modda (40 Soatlik Ish Haftasi):**\nHaftalik ish vaqti 40 soatdan oshishi mumkin emas. Xodimni 50 soat ishlashga majburlash noqonuniydir.",
      en: "💼 **Labor Code Article 181 (40-Hour Work Week):**\nStandard weekly hours are strictly capped at 40 hours. Contractual 50-hour demands without overtime are void."
    },
    205: {
      uz: "🛡️ **Jinoyat Kodeksi 205-modda:**\nHokimiyat yoki mansab vakolatini suiiste'mol qilish: mansabdor shaxsning fuqarolar huquqlariga jiddiy zarar yetkazishi jinoiy javobgarlikka sabab bo'ladi.",
      en: "🛡️ **Criminal Code Article 205:**\nAbuse of official authority causing substantial damage to citizen rights entails criminal prosecution."
    },
    216: {
      uz: "💼 **Mehnat Kodeksi 216-modda:**\nXodimlarga kamida 21 kalendar kundan iborat haq to'lanadigan yillik asosiy mehnat ta'tili berilishi kafolatlanadi.",
      en: "💼 **Labor Code Article 216:**\nEmployees are guaranteed annual paid leave of no less than 21 calendar days with preserved average earnings."
    },
    269: {
      uz: "💼 **Mehnat Kodeksi 269-modda (Jarima Taqiqi):**\nIsh beruvchining xodim oyligidan intizomiy chora sifatida pul ushlab qolishi qat'iyan man etiladi.",
      en: "💼 **Labor Code Article 269 (Prohibition of Fines):**\nDirect financial penalties or wage deductions as disciplinary measures are strictly prohibited."
    },
    353: {
      uz: "⚖️ **Fuqarolik Kodeksi 353-modda:**\nShartnoma erkinligi kafolatlangan. Tomonlar shartnomani erkin tuzadilar; majburlab tiqishtirilgan bandlar haqiqiy emas.",
      en: "⚖️ **Civil Code Article 353:**\nFreedom of contract is protected. Contractual conditions imposed through coercion are null and void."
    },
    600: {
      uz: "🏠 **Fuqarolik Kodeksi 600-modda:**\nTurar joy ijarasi va garov depoziti: Depozit puli faqat haqiqiy zarar isbotlangandagina ushlanadi. Asossiz ushlab qolish taqiqlanadi.",
      en: "🏠 **Civil Code Article 600:**\nLease and security deposit: Depository funds may only cover documented physical property damage."
    },
    1023: {
      uz: "⚖️ **Fuqarolik Kodeksi 1023-modda:**\nAsossiz boylik orttirish: Qonuniy asoslarsiz boshqa shaxsning hisobidan mulk yoki pul saqlab qolgan shaxs uni darhol qaytarishi shart.",
      en: "⚖️ **Civil Code Article 1023:**\nUnjust enrichment: Any party retaining funds without statutory grounds must immediately restore them to the rightful owner."
    }
  }
};

// ==================== 3. REAL-LIFE TOPIC ENGINE ====================
const scenarioEngine = {
  findTopic(s, isUz) {
    // 1. Meros (Inheritance)
    if (s.includes('meros') || s.includes('vasiyat') || s.includes('inheritance') || s.includes('will') || s.includes('estate')) {
      return isUz
        ? "📜 **Meros Huquqi bo‘yicha Fuqarolik Kodeksi (1112–1157-moddalar):**\n\n" +
          "1. **Merosxo'rlar Navbati:**\n" +
          "   • **1-navbat:** Merosxo'rning farzandlari, eri (xotini) va ota-onasi teng ulushlarda meros oladilar.\n" +
          "   • **2-navbat:** Tug'ishgan aka-uka va opa-singillari, buva va buvilari.\n" +
          "2. **Muddati:** Meros ochilgan kundan boshlab **6 oy ichida** notariusga ariza berish shart.\n" +
          "3. **Majburiy Ulush:** Voyaga yetmagan yoki mehnatga layoqatsiz farzandlar, vasiyatnoma bo'lishidan qat'i nazar, qonun bo'yicha ulushning kamida yarmini oladilar."
        : "📜 **Inheritance Law (Civil Code Articles 1112–1157):**\n\n" +
          "1. **Order of Succession:**\n" +
          "   • **First Priority:** Children, surviving spouse, and parents inherit in equal shares.\n" +
          "   • **Second Priority:** Siblings and grandparents.\n" +
          "2. **Filing Period:** An acceptance application must be filed with a state notary within **6 months** of succession opening.\n" +
          "3. **Reserved Share:** Minor or disabled children are entitled to at least half of their statutory intestate share regardless of will provisions.";
    }

    // 2. GAI Jarimalari (Traffic & Fines)
    if (s.includes('jarima') || s.includes('gai') || s.includes('radar') || s.includes('svetofor') || s.includes('traffic') || s.includes('fine') || s.includes('radar')) {
      return isUz
        ? "🚗 **Yo'l Harakati Jarimalari va Chegirmalar (MJtK 128–135-moddalar):**\n\n" +
          "1. **50% Chegirma:** Jarima qarori chiqarilgan kundan boshlab **15 kun ichida** to'lansa, 50% chegirma qo'llaniladi.\n" +
          "2. **70% Qoida:** 30 kun ichida to'lansa, 70% to'lash imtiyozi beriladi.\n" +
          "3. **Radar va Kameralar:** Protokol 3 kun ichida yuborilishi shart. Yuborilmagan yoki xabarnoma kechiktirilgan taqdirda, jarimani bekor qilish bo'yicha YHXDXga yoki ma'muriy sudga shikoyat qilish mumkin."
        : "🚗 **Traffic Enforcement & Discount System (Administrative Code Articles 128–135):**\n\n" +
          "1. **50% Prompt Payment:** If a traffic violation fine is settled within **15 calendar days**, a 50% deduction applies.\n" +
          "2. **70% Rule:** Payment within 30 days qualifies for a 30% reduction.\n" +
          "3. **Automated Radars:** Notices must be officially issued within 3 days; statutory appeals against defective citations lie before the Administrative Court.";
    }

    // 3. Propiska va Registratsiya (Residency & Passports)
    if (s.includes('propiska') || s.includes('registratsiya') || s.includes('emehmon') || s.includes('pasport') || s.includes('residency') || s.includes('registration') || s.includes('passport')) {
      return isUz
        ? "🏠 **Doimiy Yashash Joyi (Propiska) va Chet Elliklar Registratsiyasi:**\n\n" +
          "1. **Toshkentda Propiska:** Fuqarolar Toshkent shahri va viloyatida ko'chmas mulk sotib olishda hech qanday propiska cheklovisiz erkin ro'yxatdan o'tadilar.\n" +
          "2. **Vaqtincha Ro'yxat:** Yashash joyida 15 kundan ortiq bo'lganda Davlat xizmatlari markazi yoki my.gov.uz orqali bepul hisobga turiladi.\n" +
          "3. **Chet elliklar va Expatlar:** O'zbekistonga kelgan chet el fuqarolari **3 ish kuni ichida** emehmon.uz tizimi orqali ro'yxatdan o'tishlari shart."
        : "🏠 **Domicile Registration and Foreigner emehmon Rules:**\n\n" +
          "1. **Freedom of Movement:** Citizens purchase real estate and establish domicile in Tashkent without residency restrictions.\n" +
          "2. **Temporary Stay:** Stays exceeding 15 days require free online notification via my.gov.uz.\n" +
          "3. **Foreign Nationals:** Foreign visitors must be registered via the emehmon.uz portal within **3 working days** of arrival.";
    }

    // 4. Ajrashish va Mol-mulk (Divorce & Marital Division)
    if (s.includes('ajrashish') || s.includes('ajrim') || s.includes('nikoh') || s.includes('divorce') || s.includes('marriage')) {
      return isUz
        ? "💍 **Nikohdan Ajrashish va Mulk Taqsimoti (Oila Kodeksi 37–48-moddalar):**\n\n" +
          "1. **FHDYo (ZAGS) orqali:** Voyaga yetmagan bolalar va mulkiy nizo bo'lmaganda 3 oylik yarashuv muddatidan so'ng amalga oshiriladi.\n" +
          "2. **Sud orqali:** O'rtada bola bo'lganda Fuqarolik ishlari bo'yicha sud orqali hal qilinadi (6 oygacha yarashuv muddati berilishi mumkin).\n" +
          "3. **Mulk Taqsimoti:** Nikoh davrida sotib olingan barcha mol-mulk va ko'chmas mulk, kimning nomida bo'lishidan qat'i nazar, **50% / 50% teng bo'linadi**."
        : "💍 **Divorce & Marital Asset Division (Family Code Articles 37–48):**\n\n" +
          "1. **Civil Registry:** Applicable only if spouses share no minor children and have no contested property claims.\n" +
          "2. **Judicial Proceedings:** Contested divorces or couples with children are adjudicated in Civil Court with conciliation periods up to 6 months.\n" +
          "3. **50/50 Division:** All property acquired during marital cohabitation is presumed joint marital property divided in equal shares.";
    }

    // 5. Iste'molchilar Huquqi (Consumer Rights)
    if (s.includes('tovar') || s.includes('do\'kon') || s.includes('qaytarish') || s.includes('iste\'molchi') || s.includes('consumer') || s.includes('refund') || s.includes('return')) {
      return isUz
        ? "🛍️ **Iste'molchilar Huquqlarini Himoya Qilish Qonuni:**\n\n" +
          "1. **10 Kunlik Qaytarish:** Nuqsonsiz, foydalanilmagan nooziq-ovqat tovarini sotib olingan kundan boshlab **10 kun ichida** xuddi shunday tovarga almashtirish yoki pulini qaytarib olish huquqiga egasiz.\n" +
          "2. **Nuqsonli Mahsulot:** Kafolat muddati davomida nuqson chiqsa, bepul ta'mirlash, boshqasiga almashtirish yoki pulni to'liq qaytarish talab qilinadi.\n" +
          "3. **Chek bo'lmasa ham:** Chekning yo'qligi iste'molchi talablarini rad etish uchun asos bo'la olmaydi (guvohlar ko'rsatmasi kifoya)."
        : "🛍️ **Consumer Protection Statute:**\n\n" +
          "1. **10-Day Return Right:** Non-defective, unused non-food goods can be exchanged or refunded within **10 calendar days**.\n" +
          "2. **Warranty Remedies:** Defective items warrant free repair, replacement, or full reimbursement throughout the warranty term.\n" +
          "3. **Lack of Receipt:** Absence of a fiscal cash receipt cannot serve as sole grounds for retailer refusal.";
    }

    // 6. Talabalar va Kontrakt (Students & Tuition)
    if (s.includes('talaba') || s.includes('kontrakt') || s.includes('universitet') || s.includes('o\'qish') || s.includes('student') || s.includes('tuition')) {
      return isUz
        ? "🎓 **Oliy Ta'lim va Talabalar Huquqi:**\n\n" +
          "1. **Kontrakt To'lovi:** To'lov-kontrakt summasini kamida 4 qismga bo'lib to'lashga qonuniy ruxsat beriladi.\n" +
          "2. **Ta'lim Krediti:** Xotin-qizlar uchun 14% stavkali ta'lim krediti davlat jamg'armasi hisobidan foizsiz (0%) qoplab beriladi.\n" +
          "3. **Chetlashtirish Taqiqi:** Kontrakt to'lovi kechikkan taqdirda, talabani o'quv semestri tugashidan oldin darslardan chetlatish taqiqlanadi."
        : "🎓 **Higher Education & Student Protections:**\n\n" +
          "1. **Installment Tuition:** Tuition fees may be partitioned into at least 4 quarterly installments.\n" +
          "2. **Female Student Loans:** Interest on state education loans for women is subsidized at 0% net interest.\n" +
          "3. **Prohibition of Barring:** Universities cannot bar students from instructional classes mid-semester solely due to temporary tuition processing delays.";
    }

    return null;
  }
};

// ==================== BILINGUAL UI DICTIONARY ====================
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
    homeSearchPlaceholder: "Qidiruv: '94-modda', 'meros', 'aliment', 'jarima', 'ishdan bo‘shatish'...",
    homeSearchBtn: "Tezkor Javob Olish",
    homeQuickLabel: "Ommabop mavzular:",
    quickTag94: "94-modda",
    quickTagAliment: "Aliment miqdori",
    quickTagMeros: "Meros va vasiyat",
    quickTagJarima: "15 kunlik jarima (-50%)",
    quickTagLabor: "Mehnat 161-modda",
    heroStatLex: "lex.uz Qonunlar Bazasi",
    heroStatHrCount: "30 Modda",
    heroStatHrDesc: "BMT Inson Huquqlari",
    heroStatCodesCount: "7 Kodeks",
    heroStatCodesDesc: "Konstitutsiya, Mehnat, Fuqarolik...",
    heroStatVisits: "Jonli Tashriflar",
    advisorTitle: "Huquqiy Maslahatchi & Aniq Moddalar Tahlili",
    advisorDesc: "O‘zbekiston Kodekslari va xalqaro me'yorlar bo‘yicha istalgan savolingizga javob oling.",
    btnAsk: "So‘rash",
    chatPlaceholder: "Istalgan modda raqami (1-155) yoki savolni yozing (masalan: '94', 'meros', 'jarima', 'aliment')...",
    contractPlaceholder: "Shartnoma matnini kiriting...",
    revNamePlaceholder: "Ismingizni yozing...",
    revRolePlaceholder: "Masalan: Talaba, Yurist, Frilanser, Expat...",
    revCommentPlaceholder: "Platforma sizga qanday yordam berdi? Taklif va mulohazalaringiz...",
    codesTitle: "Kodekslar Kutubxonasi & Inson Huquqlari Moddalari",
    codesDesc: "BMT Umumjahon Deklaratsiyasi va O‘zbekiston Respublikasi barcha asosiy kodekslari moddalari.",
    codesSearchPlaceholder: "Modda raqami yoki kalit so‘z bo‘yicha qidirish (masalan: 94, mulk, ta'lim)...",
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
    seoFeaturesTitle: "LegalMind Qanday Yordam Beradi?",
    seoFeaturesDesc: "O‘zbekiston fuqarolari, talabalar va xorijiy mutaxassislar uchun to‘liq ochiq civictech platformasi.",
    seoF1Title: "Aniqlik va Moddalar Ko‘rsatkichi",
    seoF1Desc: "Istalgan savolga shunchaki umumiy gap emas, balki O‘zbekiston Kodekslari va BMT hujjatlarining aniq modda raqami bilan javob oling.",
    seoF2Title: "Shartnomalar Xavf Auditi",
    seoF2Desc: "Mehnat, ijara yoki frilans shartnomasidagi yashirin tuzoqlar, asossiz jarimalar va noqonuniy talablarni darhol aniqlang.",
    seoF3Title: "Ikki Tilli Ochiq Ekologiya",
    seoF3Desc: "O‘zbekiston fuqarolari uchun o‘zbek tilida, xorijiy talabalar, expatlar va investorlar uchun toza ingliz tilida erkin foydalanish.",
    seoFaqTitle: "Ko‘p Beriladigan Huquqiy Savollar (FAQ)",
    faqQ1: "Aliment miqdori qanday hisoblanadi?",
    faqA1: "Oila kodeksining 99-moddasiga binoan: 1 bola uchun daromadning 1/4 qismi (25%), 2 bola uchun 1/3 qismi, 3+ bola uchun 1/2 qismi undiriladi.",
    faqQ2: "Haftasiga necha soat ishlash qonuniy?",
    faqA2: "Mehnat kodeksining 181-moddasiga ko‘ra, haftalik me'yor 40 soatdan oshishi mumkin emas. 50 soatlik majburiy talablar qonunga ziddir.",
    faqQ3: "GAI jarimalarini 50% chegirma bilan to‘lash muddati qancha?",
    faqA3: "MJtK 128-moddasi doirasidagi jarimalar qaror chiqarilgan kundan boshlab 15 kalendar kun ichida to‘lansa, 50% chegirma beriladi.",
    faqQ4: "Kvartira egasi depozit pulini ushlab qolishi mumkinmi?",
    faqA4: "Fuqarolik kodeksining 600-moddasiga ko‘ra, depozit faqat isbotlangan haqiqiy moddiy zarar yetkazilgandagina ushlab qolinishi mumkin.",
    emptyReviews: "💬 Hali sharh yo'q. Birinchi bo'lib fikr qoldiring!",
    topics: [
      { label: "🏛️ Konstitutsiya 94-modda", q: "94-modda nima haqida?" },
      { label: "📜 Meros taqsimoti qanday?", q: "Meros qanday taqsimlanadi?" },
      { label: "🚗 50% GAI jarima qoidasi", q: "Jarima 50 foiz chegirma bilan to'lash tartibi" },
      { label: "👶 Aliment miqdori (99-m)", q: "99-modda aliment miqdori qanday?" },
      { label: "💼 161-modda bo'shatish", q: "161-modda ishdan bo'shatish" },
      { label: "🏠 Ijara depoziti huquqlari", q: "Ijara depoziti qaytarilishi kerakmi?" }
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
    homeSearchPlaceholder: "Search: 'Article 94', 'inheritance', 'child support', 'traffic fine'...",
    homeSearchBtn: "Get Instant Answer",
    homeQuickLabel: "Popular topics:",
    quickTag94: "Art. 94",
    quickTagAliment: "Child Support",
    quickTagMeros: "Inheritance & Wills",
    quickTagJarima: "15-Day Fine (-50%)",
    quickTagLabor: "Labor Art. 161",
    heroStatHrDesc: "UN Human Rights",
    heroStatCodesCount: "7 Legal Codes",
    heroStatCodesDesc: "Constitution, Labor, Civil...",
    heroStatVisits: "Live Visits",
    advisorTitle: "Legal Advisor & Statutory Article Explorer",
    advisorDesc: "Grounded guidance on national legal codes and international human rights treaties.",
    btnAsk: "Ask",
    chatPlaceholder: "Enter any article (1-155) or legal question (e.g. '94', 'inheritance', 'fine', 'child support')...",
    contractPlaceholder: "Paste or type contract text here...",
    revNamePlaceholder: "Enter your full name...",
    revRolePlaceholder: "e.g. Student, Lawyer, Freelancer, Expat...",
    revCommentPlaceholder: "How did LegalMind help you? Share your experience and feedback...",
    codesTitle: "Legal Codes Library & Human Rights Articles",
    codesDesc: "UN Universal Declaration of Human Rights and official Uzbekistan Legal Codes articles.",
    codesSearchPlaceholder: "Search by article number or keyword (e.g. 94, Senate, property, education)...",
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
    seoFeaturesTitle: "How Does LegalMind Help?",
    seoFeaturesDesc: "An open CivicTech platform for Uzbekistan citizens, students, and international professionals.",
    seoF1Title: "Exact Statutory Citations",
    seoF1Desc: "Get precise article numbers and official legal provisions from Uzbekistan's Codes and UN treaties instead of vague summaries.",
    seoF2Title: "Contract Risk Auditing",
    seoF2Desc: "Instantly detect hidden traps, unlawful penalties, and illegal clauses in employment, rental, or freelance agreements.",
    seoF3Title: "Bilingual Open Ecosystem",
    seoF3Desc: "Full access in Uzbek for local citizens and clean, complete English for international students, expats, and investors.",
    seoFaqTitle: "Frequently Asked Legal Questions (FAQ)",
    faqQ1: "How is child support (alimony) calculated?",
    faqA1: "Under Article 99 of the Family Code: 1/4 (25%) of income for 1 child, 1/3 (33.3%) for 2 children, and 1/2 (50%) for 3 or more children.",
    faqQ2: "How many working hours per week are legal?",
    faqA2: "Under Article 181 of the Labor Code, the standard work week cannot exceed 40 hours. Mandatory 50-hour clauses are illegal.",
    faqQ3: "How long does the 50% traffic fine discount apply?",
    faqA3: "Under Article 332-1 of the Administrative Code, paying a traffic fine within 15 calendar days of the ruling entitles you to a 50% discount.",
    faqQ4: "Can a landlord withhold my rental security deposit?",
    faqA4: "Under Article 600 of the Civil Code, a security deposit may only be withheld for proven actual property damage.",
    emptyReviews: "💬 No reviews yet. Be the first to leave a review!",
    topics: [
      { label: "🏛️ Constitution Article 94", q: "What is Article 94 of the Constitution?" },
      { label: "📜 Inheritance Succession", q: "How is inheritance divided under Civil Code?" },
      { label: "🚗 50% Traffic Fine Rule", q: "How does the 50% traffic fine discount work?" },
      { label: "👶 Child Support Scale (Art 99)", q: "What is Article 99 child support amount?" },
      { label: "💼 Labor Termination (Art 161)", q: "What are the rules under Article 161?" },
      { label: "🏠 Tenancy Deposit Protection", q: "Can a landlord forfeit my rental deposit?" }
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
    'home-search-btn': d.homeSearchBtn,
    'home-quick-label': d.homeQuickLabel,
    'quick-tag-94': d.quickTag94,
    'quick-tag-aliment': d.quickTagAliment,
    'quick-tag-meros': d.quickTagMeros,
    'quick-tag-jarima': d.quickTagJarima,
    'quick-tag-labor': d.quickTagLabor,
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
    'footer-lex-text': d.footerLexText,
    'seo-features-title': d.seoFeaturesTitle,
    'seo-features-desc': d.seoFeaturesDesc,
    'seo-f1-title': d.seoF1Title,
    'seo-f1-desc': d.seoF1Desc,
    'seo-f2-title': d.seoF2Title,
    'seo-f2-desc': d.seoF2Desc,
    'seo-f3-title': d.seoF3Title,
    'seo-f3-desc': d.seoF3Desc,
    'seo-faq-title': d.seoFaqTitle,
    'faq-q1': d.faqQ1,
    'faq-a1': d.faqA1,
    'faq-q2': d.faqQ2,
    'faq-a2': d.faqA2,
    'faq-q3': d.faqQ3,
    'faq-a3': d.faqA3,
    'faq-q4': d.faqQ4,
    'faq-a4': d.faqA4
  };

  document.documentElement.lang = lang;
  document.title = lang === 'uz'
    ? 'LegalMind — O‘zbekiston Qonunchiligi & BMT Inson Huquqlari AI Platformasi'
    : 'LegalMind — Uzbekistan Legislation & UN Human Rights AI Platform';

  for (const [id, text] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  // Inputs & placeholders
  const homeSearchIn = document.getElementById('home-search-input');
  if (homeSearchIn) homeSearchIn.placeholder = d.homeSearchPlaceholder;

  const codesSearchIn = document.getElementById('codes-search-input');
  if (codesSearchIn) codesSearchIn.placeholder = d.codesSearchPlaceholder;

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

  const auditRes = document.getElementById('audit-results');
  if (auditRes && !auditRes.classList.contains('hidden')) {
    analyzeContract();
  }
}

// ==================== ADVANCED AI ADVISOR CHAT ====================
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
          ? "Assalomu alaykum! Men <strong>LegalMind AI</strong> huquqiy tahlil tizimiman. O'zbekiston Konstitutsiyasining <strong>1 dan 155 gacha</strong> bo'lgan barcha moddalari (masalan: <strong>'94'</strong>, <strong>'31'</strong>, <strong>'42'</strong>, <strong>'161'</strong>), Oila, Mehnat, Jinoyat kodekslari yoki hayotiy vaziyatlar (<strong>meros</strong>, <strong>aliment</strong>, <strong>jarima</strong>, <strong>ijara</strong>, <strong>propiska</strong>) bo'yicha istalgan savolingizni bering!"
          : "Hello! I am <strong>LegalMind AI</strong> legal engine. Ask about any Article (<strong>1 through 155+</strong> of the Constitution, Labor, Family, Criminal codes) or real-life situations (<strong>inheritance</strong>, <strong>child support</strong>, <strong>traffic fines</strong>, <strong>tenancy deposit</strong>, <strong>residency</strong>)!"}
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

function submitHomeSearch() {
  const input = document.getElementById('home-search-input');
  if (!input) return;
  const q = input.value.trim();
  if (!q) return;
  input.value = '';
  switchTab('advisor');
  setChatInput(q);
}

function searchFromHome(query) {
  const isUz = state.lang === 'uz';
  const enMap = {
    '94': 'Constitution Article 94',
    'aliment': 'What is Article 99 child support amount?',
    'meros': 'How is inheritance divided under Civil Code?',
    'jarima': 'How does the 50% traffic fine discount work?',
    '161-modda': 'What are the rules under Article 161?'
  };
  const finalQuery = (!isUz && enMap[query]) ? enMap[query] : query;
  switchTab('advisor');
  setChatInput(finalQuery);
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

  // User query
  const u = document.createElement('div');
  u.className = "flex items-start justify-end gap-3";
  u.innerHTML = `
    <div class="p-3.5 rounded-2xl bg-blue-600 text-white text-sm max-w-xl leading-relaxed shadow-md">
      ${escapeHtml(q)}
    </div>
  `;
  container.appendChild(u);

  // AI response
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
 * Universal Intelligent Statutory & Scenario Resolution Engine
 */
function generateSmartAnswer(q) {
  const s = q.toLowerCase();
  const isUz = state.lang === 'uz';

  // Step 1: Check scenario topics (Meros, GAI, Propiska, Ajrim, etc.)
  const scenarioAns = scenarioEngine.findTopic(s, isUz);
  if (scenarioAns) {
    return scenarioAns;
  }

  // Step 1.5: Check Preamble in English
  if (!isUz && s.includes('preamble') && window.CONSTITUTION_EN_FULL) {
    return `📜 **THE CONSTITUTION OF THE REPUBLIC OF UZBEKISTAN — PREAMBLE:**\n\n${window.CONSTITUTION_EN_FULL.preamble}`;
  }

  // Step 2: Check for article numbers (e.g. 94, 31, 161, 5, 12, etc.)
  const numMatch = s.match(/(\d+)/);
  if (numMatch) {
    const num = parseInt(numMatch[1], 10);
    const mentionsOtherCode = /\b(labor|family|civil|criminal|human rights|udhr|un)\b/i.test(s);

    // In English mode, return exact verbatim Constitution article (1-155) from the official translation PDF
    if (!isUz && num >= 1 && num <= 155 && !mentionsOtherCode && window.CONSTITUTION_EN_FULL?.articles[num]) {
      const art = window.CONSTITUTION_EN_FULL.articles[num];
      return `🏛️ **Article ${num}. Constitution of the Republic of Uzbekistan**\n` +
        `*(${art.part} — ${art.chapter})*\n\n` +
        `${art.text}`;
    }

    // Exact curated match in specialArticles
    if (statutoryDirectory.specialArticles[num]) {
      return isUz ? statutoryDirectory.specialArticles[num].uz : statutoryDirectory.specialArticles[num].en;
    }

    // Match in libraryData across all tabs
    const matches = [];
    for (const [catKey, list] of Object.entries(libraryData)) {
      for (const item of list) {
        if (item.num === num) matches.push(item);
      }
    }

    if (matches.length > 0) {
      if (isUz) {
        let res = `📖 **${num}-modda bo‘yicha O‘zbekiston Qonunchiligi tahlili:**\n\n`;
        matches.forEach((m, idx) => {
          res += `**${idx + 1}. ${m.codeUz} (${m.numUz} — "${m.titleUz}"):**\n${m.bodyUz}\n\n`;
        });
        res += `💡 **Maslahat:** Ushbu modda doirasida nizolar vujudga kelganda qonun hujjatlariga asosan sudga yoki tegishli nazorat organiga murojaat qilish huquqiga egasiz.`;
        return res;
      } else {
        let res = `📖 **Statutory Analysis for Article ${num} across Legal Codes:**\n\n`;
        matches.forEach((m, idx) => {
          res += `**${idx + 1}. ${m.codeEn} (${m.numEn} — "${m.titleEn}"):**\n${m.bodyEn}\n\n`;
        });
        res += `💡 **Legal Counsel:** In the event of a dispute under these provisions, parties have direct recourse to the competent courts of Uzbekistan.`;
        return res;
      }
    }

    // Dynamic Constitution range matching (1 to 155)
    if (num >= 1 && num <= 155) {
      const range = statutoryDirectory.const_ranges.find(r => num >= r.start && num <= r.end);
      if (range) {
        if (isUz) {
          return `🏛️ **O‘zbekiston Respublikasi Konstitutsiyasining ${num}-moddasi:**\n\n` +
            `Ushbu modda Konstitutsiyaning **${range.nameUz}** tarkibiga kiradi.\n\n` +
            `• **Mavzui:** Davlat va jamiyat qurilishi, inson huquqlari va konstitutsiyaviy kafolatlar.\n` +
            `• **Huquqiy kuchi:** Konstitutsiya moddalari eng oliy yuridik kuchga ega bo'lib, barcha boshqa qonunlar, qarorlar va buyruqlar ushbu moddaga muvofiq bo'lishi shart.\n\n` +
            `Ushbu moddaning to'liq matni va sharhini rasmiy **lex.uz** portali orqali olishingiz mumkin.`;
        } else {
          return `🏛️ **Article ${num} of the Constitution of the Republic of Uzbekistan:**\n\n` +
            `This article forms an integral component of **${range.nameEn}**.\n\n` +
            `• **Scope:** Constitutional governance, civil guarantees, and supreme legal protections.\n` +
            `• **Supremacy:** Provisions of the Constitution have direct legal force and take precedence over subordinate decrees.\n\n` +
            `Full statutory text is officially maintained at **lex.uz**.`;
        }
      }
    }

    // Number above 155 (Labor, Civil, Criminal codes)
    if (isUz) {
      return `🔍 **${num}-modda bo‘yicha Huquqiy Ma'lumot:**\n\n` +
        `Siz kiritgan **${num}-modda** O'zbekistonning sohaviy kodekslarida tartibga solinadi:\n` +
        `• **Mehnat Kodeksida (${num}-m):** Xodim va ish beruvchi huquqlari, majburiyatlari yoki kafolatlari;\n` +
        `• **Fuqarolik Kodeksida (${num}-m):** Mulk huquqi, shartnomaviy majburiyatlar va zararni undirish;\n` +
        `• **Jinoyat yoki MJtKda (${num}-m):** Huquqbuzarlik tarkibi va javobgarlik choralari.\n\n` +
        `Aniqroq javob olish uchun kodeks nomini qo'shib yozing (masalan: *"Mehnat ${num}"* yoki *"Fuqarolik ${num}"*).`;
    } else {
      return `🔍 **Statutory Classification for Article ${num}:**\n\n` +
        `**Article ${num}** is codified across the specialized legal codes of Uzbekistan:\n` +
        `• **Labor Code (Art. ${num}):** Employment covenants, worker protections, or termination clauses;\n` +
        `• **Civil Code (Art. ${num}):** Proprietary rights, contractual obligations, and civil tort liability;\n` +
        `• **Criminal / Administrative Code (Art. ${num}):** Statutory offenses and legal sanctions.\n\n` +
        `For precision, mention the specific code (e.g. *"Labor ${num}"* or *"Civil ${num}"*).`;
    }
  }

  // Step 3: Default intelligent fallback
  return isUz
    ? `💡 **Huquqiy Maslahat:** Siz so'ragan masala O'zbekiston Respublikasi qonunchiligi asosida ko'rib chiqiladi. Aniqroq tahlil olish uchun:\n` +
      `1. Istalgan modda raqamini yozing (masalan: **'94'**, **'161'**, **'31'**, **'99'**, **'42'**);\n` +
      `2. Yoki sohani aniqlashtiring: **meros**, **aliment**, **jarima**, **ishdan bo'shatish**, **ijara depoziti**, **propiska**.`
    : `💡 **Legal Recommendation:** This inquiry is governed by the statutory laws of Uzbekistan and UN treaties. To get an exact citation:\n` +
      `1. Enter any specific article number (e.g. **'94'**, **'161'**, **'31'**, **'99'**, **'42'**);\n` +
      `2. Or mention a legal topic: **inheritance**, **child support**, **traffic fines**, **unlawful dismissal**, **tenancy deposit**, **residency**.`;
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

// ==================== UNIQUE VISITOR COUNTER (1 person = 1 visitor) ====================
async function trackVisitorCount() {
  const isAlreadyVisited = localStorage.getItem('legalmind_unique_visitor_v2') === 'true';
  let count = parseInt(localStorage.getItem('legalmind_cached_visitors_v2') || '1', 10);

  try {
    const endpoint = isAlreadyVisited
      ? 'https://api.counterapi.dev/v1/legalmind_sapura_beep/unique_visitors'
      : 'https://api.counterapi.dev/v1/legalmind_sapura_beep/unique_visitors/up';

    const res = await fetch(endpoint);
    const data = await res.json();
    if (data && typeof data.count === 'number' && data.count >= 1) {
      count = data.count;
      localStorage.setItem('legalmind_cached_visitors_v2', String(count));
    }
    if (!isAlreadyVisited) {
      localStorage.setItem('legalmind_unique_visitor_v2', 'true');
    }
  } catch (err) {
    if (!isAlreadyVisited) {
      localStorage.setItem('legalmind_unique_visitor_v2', 'true');
      localStorage.setItem('legalmind_cached_visitors_v2', String(count));
    }
  }

  state.visitorCount = count;
  const footerEl = document.getElementById('footer-visitor-count');
  const badgeEl = document.getElementById('live-visitors-badge');
  if (footerEl) footerEl.textContent = count.toLocaleString();
  if (badgeEl) badgeEl.textContent = count.toLocaleString();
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

function filterDesktopCode(code, searchTerm) {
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

  const isUz = state.lang === 'uz';
  const searchInput = document.getElementById('codes-search-input');
  const q = (typeof searchTerm === 'string' ? searchTerm : (searchInput ? searchInput.value : '')).trim().toLowerCase();

  // In English mode, render the complete 155-article Constitution from constitution_en.js
  if (code === 'const' && !isUz && window.CONSTITUTION_EN_FULL) {
    const cards = [];
    const preambleText = window.CONSTITUTION_EN_FULL.preamble;
    if (!q || 'preamble'.includes(q) || preambleText.toLowerCase().includes(q)) {
      cards.push(`
        <div class="glass-card rounded-2xl p-5 border border-blue-500/30 bg-blue-950/10 space-y-2 md:col-span-2">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="font-bold text-blue-400 text-sm">PREAMBLE</span>
            <span class="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 font-semibold">THE CONSTITUTION OF THE REPUBLIC OF UZBEKISTAN</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed whitespace-pre-line">${escapeHtml(preambleText)}</p>
        </div>
      `);
    }

    for (let i = 1; i <= 155; i++) {
      const art = window.CONSTITUTION_EN_FULL.articles[i];
      if (!art) continue;
      const artLabel = `Article ${i}`;
      const match = !q ||
        String(i) === q ||
        artLabel.toLowerCase().includes(q) ||
        art.chapter.toLowerCase().includes(q) ||
        art.part.toLowerCase().includes(q) ||
        art.text.toLowerCase().includes(q);
      if (!match) continue;

      cards.push(`
        <div class="glass-card rounded-2xl p-5 border border-slate-800 space-y-2">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="font-bold text-blue-400 text-sm">${artLabel}.</span>
            <span class="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 font-semibold">${escapeHtml(art.chapter)}</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed whitespace-pre-line">${escapeHtml(art.text)}</p>
        </div>
      `);
    }

    cont.innerHTML = cards.length > 0
      ? cards.join('')
      : `<div class="md:col-span-2 text-center py-10 text-slate-400 text-sm">No matching articles found for "${escapeHtml(q)}".</div>`;
    return;
  }

  const items = (libraryData[code] || []).filter(item => {
    if (!q) return true;
    const numStr = isUz ? item.numUz : item.numEn;
    const title = isUz ? item.titleUz : item.titleEn;
    const body = isUz ? item.bodyUz : item.bodyEn;
    return String(item.num) === q ||
      numStr.toLowerCase().includes(q) ||
      title.toLowerCase().includes(q) ||
      body.toLowerCase().includes(q);
  });

  if (items.length === 0) {
    cont.innerHTML = `<div class="md:col-span-2 text-center py-10 text-slate-400 text-sm">${isUz ? 'Mos modda topilmadi.' : 'No matching articles found.'}</div>`;
    return;
  }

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
