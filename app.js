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
const statutoryDirectory = {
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
      uz: "🏠 **Konstitutsiya 54-modda:**\nMulkdor o'z mol
