/**
 * LegalMind — AI + Law Web Platform
 * Core Application Logic & Multilingual Engine
 */

// ==================== SAFE STORAGE HELPERS ====================
function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    // Ignore storage restrictions (e.g. sandboxed iframe or strict privacy mode)
  }
}

function safeStorageRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    // Ignore storage restrictions
  }
}

// ==================== STATE MANAGEMENT ====================
const savedLang = safeStorageGet('legalmind_lang');
const state = {
  lang: savedLang === 'en' ? 'en' : 'uz',
  activeTab: 'home',
  apiKey: safeStorageGet('legalmind_api_key') || '',
  chatHistory: [],
  currentAudit: null,
  selectedReviewStars: 5,
};

// ==================== BILINGUAL TRANSLATION DATA ====================
const translations = {
  uz: {
    bannerText: "O‘zbekiston fuqarolari va chet elliklar uchun sun'iy intellektga asoslangan bepul huquqiy ekotizim",
    navSubtitle: "AI Huquqiy Hamkor",
    navHome: "Bosh sahifa",
    navAdvisor: "Huquqiy Maslahatchi",
    navAuditor: "Shartnoma Auditi",
    navLaws: "Qonunlar Tahlili",
    navConstitution: "Konstitutsiya",
    navReviews: "Sharhlar",
    mNavReviews: "⭐ Sharhlar",
    btnSettingsLabel: "Sozlamalar",
    heroBadge: "O‘zbekiston Qonunchiligi & Xalqaro Standartlar",
    heroTitle1: "Adolatli huquqiy yordam —",
    heroTitle2: "Har bir fuqaro va xorijlik uchun ochiq.",
    heroDesc: "LegalMind — O‘zbekiston qonunlarini oddiy xalq tilida tushuntiruvchi, shartnomalardagi xavflarni bir soniyada tahlil qiluvchi va fuqarolik huquqlarini himoya qiluvchi sun'iy intellekt platformasi.",
    heroBtnAdvisor: "Maslahatchi bilan suhbat",
    heroBtnAuditor: "Shartnomani tekshirish",
    heroBtnReviews: "Baho va Sharh qoldirish",
    metric1: "Huquqiy savollar yechildi",
    metric2: "Shartnomalar auditi",
    metric3: "Qonun moddalari aniqligi",
    metric4Val: "2 Til",
    metric4: "O‘zbekcha & English",
    heroStatVisits: "Tashrif buyuruvchilar (Visitors)",
    pillar1Title: "Huquqiy Himoya va Adolat",
    pillar1Desc: "Mehnat huquqi, oila nizolari, iste'molchilar himoyasi va xorijliklar uchun viza/ijara qoidalari bo‘yicha aniq moddalar bilan maslahat.",
    pillar2Title: "Shartnoma Xavflari Auditi",
    pillar2Desc: "Shartnoma matnini tekshirib, bir tomonlama noqonuniy jarimalar, mualliflik huquqini tortib olish kabi tuzoqlarni darhol topadi.",
    pillar3Title: "Yangi Qonunlar Monitori",
    pillar3Desc: "O‘zbekistonda qabul qilinayotgan yangi qaror va qonunlarni 3 ta qisqa xulosada va fuqarolarga ta'siri bilan sodda tushuntiradi.",
    btnOpenModule1: "Maslahatchiga o‘tish",
    btnOpenModule2: "Auditga o‘tish",
    btnOpenModule3: "Qonunlarni ko‘rish",
    advisorHeaderTitle: "Huquqiy Maslahatchi & Ariza Shablonlari",
    advisorHeaderDesc: "O‘zbekiston Respublikasi Kodekslari va xalqaro huquqiy me'yorlar asosida javob olasiz.",
    btnClearChat: "Chatni tozalash",
    quickPromptLabel: "Tezkor namunalar:",
    quickPromptLabor: "💼 Ish beruvchi maoshni kechiktirmoqda",
    quickPromptRent: "🏠 Kvartira egasi depozitni qaytarmayapti",
    quickPromptForeign: "🌍 Xorijliklarni ro‘yxatga olish tartibi",
    quickPromptConsumer: "🛍️ Sifatsiz tovar qaytarish huquqi",
    chatPlaceholder: "Huquqiy savolingizni yozing (masalan: 'Mehnat shartnomasini bekor qilish tartibi qanday?')...",
    btnSendLabel: "Yuborish",
    disclaimerMini: "⚠️ Ma'lumot tavsiyaviy xarakterga ega. Rasmiy yuridik xulosa uchun advokatga murojaat qiling.",
    demoModeTag: "Demo AI Rejimi",
    liveModeTag: "Jonli Gemini API",
    auditorHeaderTitle: "Shartnomalar Auditi va Xavf Analizatori",
    auditorHeaderDesc: "Shartnoma matnini kiriting yoki namunalardan birini tanlab, yashirin xavflarni aniqlang.",
    sampleContractLabel: "Tayyor namunalar:",
    sampleContractLabor: "📄 Noqonuniy Mehnat Shartnomasi",
    sampleContractFreelance: "💻 Frilans & IP Tortib Olish Shartnomasi",
    sampleContractRent: "🏠 Bir tomonlama Ijara Shartnomasi",
    labelContractText: "Shartnoma Matni (yoki bandlari)",
    contractPlaceholder: "Shartnoma matnini shu yerga nusxalab qo'ying yoki yuqoridagi tayyor namunalardan birini bosing...",
    btnAnalyzeLabel: "Xavflarni Tahlil Qilish",
    labelAuditResult: "Audit Xulosasi va Risk Tahlili",
    btnPrintLabel: "Hisobotni chop etish",
    riskLevelLabel: "Umumiy Risk Darajasi",
    auditEmptyTitle: "Hali hech qanday shartnoma tekshirilmadi",
    auditEmptyDesc: "Chap tarafdagi maydonga shartnomani kiriting yoki namunalardan birini tanlab 'Tahlil Qilish' tugmasini bosing.",
    lawsHeaderTitle: "Yangi Qonunlar va Fuqarolik Huquqlari Monitori",
    lawsHeaderDesc: "O‘zbekiston Respublikasi rasmiy qonunchilik hujjatlarining oddiy xalq tilidagi qisqa tahlillari.",
    lawFilterAll: "Barchasi",
    lawFilterLabor: "Mehnat",
    lawFilterBusiness: "Biznes & IT",
    lawFilterCitizen: "Fuqarolar",
    constHeaderTitle: "O‘zbekiston Respublikasi Konstitutsiyasi (Yangi tahrir)",
    constHeaderDesc: "Muqaddima, barcha 155 ta modda va o‘tish qoidalari bo‘yicha tezkor qidiruv (modda raqami yoki kalit so‘z bilan).",
    constSearchPlaceholder: "Modda raqami (masalan: 25) yoki kalit so‘z (masalan: ta'lim, sud, mehnat, президент)...",
    modalTitle: "AI Sozlamalari",
    labelApiKey: "Google Gemini API Kaliti",
    modalApiDesc: "Kalit brauzeringizning xavfsiz localStorage xotirasida saqlanadi. Kalitni Google AI Studio'dan bepul olishingiz mumkin.",
    modalModeTitle: "Demo Rejimi haqida",
    modalModeDesc: "Agar API kalit kiritilmasa, platforma o‘rnatilgan chuqur yuridik ma'lumotlar bazasi va tayyor stsenariylar asosida ishlayveradi.",
    btnSaveKey: "Saqlash",
    btnResetKey: "Tozalash",
    reviewsTitle: "Foydalanuvchilar Bahosi & Sharhlar",
    reviewsDesc: "Platforma haqida o‘z bahoingiz (5 yulduz) va fikringizni qoldiring.",
    reviewsCountBadge: "Foydalanuvchilar fikri",
    formReviewTitle: "Fikr va Baho Qoldirish",
    labelRevName: "Ismingiz",
    labelRevRole: "Faoliyatingiz / Kasbingiz",
    labelRevStars: "Platformani baholang (1–5 yulduz)",
    labelRevComment: "Fikringiz yoki Sharhingiz",
    btnSubmitReview: "Sharhni Yuborish",
    feedReviewsTitle: "Foydalanuvchilar Sharhlari",
    feedRealtimeTag: "Jonli Yangilanish",
    revNamePlaceholder: "Ismingizni yozing...",
    revRolePlaceholder: "Masalan: Talaba, Yurist, Frilanser...",
    revCommentPlaceholder: "Platforma sizga qanday yordam berdi?...",
    footerCounterLabel: "Tashriflar soni (Visitors):",
    emptyReviews: "💬 Hali sharhlar yo‘q. Birinchi bo‘lib fikr qoldiring!"
  },
  en: {
    bannerText: "Open AI-powered LegalTech ecosystem for Uzbek citizens, expats, and international students",
    navSubtitle: "AI Legal Partner",
    navHome: "Home",
    navAdvisor: "Legal Advisor",
    navAuditor: "Contract Audit",
    navLaws: "Civic Policies",
    navConstitution: "Constitution",
    navReviews: "Reviews",
    mNavReviews: "⭐ Reviews",
    btnSettingsLabel: "Settings",
    heroBadge: "Uzbekistan Legislation & Global Legal Standards",
    heroTitle1: "Fair Legal Assistance —",
    heroTitle2: "Accessible to Every Citizen & Expatriate.",
    heroDesc: "LegalMind simplifies Uzbek laws into plain language, audits contract risks in seconds, and empowers individuals through transparent legal intelligence.",
    heroBtnAdvisor: "Consult AI Advisor",
    heroBtnAuditor: "Audit Contract",
    heroBtnReviews: "Rate & Leave Review",
    metric1: "Legal Inquiries Solved",
    metric2: "Contracts Audited",
    metric3: "Article Citation Accuracy",
    metric4Val: "2 Languages",
    metric4: "Uzbek & English",
    heroStatVisits: "Live Visitors",
    pillar1Title: "Access to Justice",
    pillar1Desc: "Actionable legal guidance on labor disputes, tenant rights, consumer protection, and expat visa/registration guidelines with legal article citations.",
    pillar2Title: "Contract Risk Analyzer",
    pillar2Desc: "Instant scan of agreements to flag unilateral penalties, unfair IP forfeiture, and unlawful termination clauses with concrete renegotiation tips.",
    pillar3Title: "Civic Policy Hub",
    pillar3Desc: "Translates newly enacted statutes and decrees into 3 concise bullet points with real-world impacts for students and entrepreneurs.",
    btnOpenModule1: "Open Advisor",
    btnOpenModule2: "Open Auditor",
    btnOpenModule3: "View Policies",
    advisorHeaderTitle: "Legal Advisor & Petition Drafter",
    advisorHeaderDesc: "Answers grounded in Uzbekistan Legal Codes and international human rights standards.",
    btnClearChat: "Clear Chat",
    quickPromptLabel: "Quick Prompts:",
    quickPromptLabor: "💼 Employer is delaying my salary",
    quickPromptRent: "🏠 Landlord refuses to return deposit",
    quickPromptForeign: "🌍 Foreigner registration in Uzbekistan",
    quickPromptConsumer: "🛍️ Right to return defective goods",
    chatPlaceholder: "Ask a legal question (e.g., 'What are the rules for foreigner apartment registration in Tashkent?')...",
    btnSendLabel: "Send",
    disclaimerMini: "⚠️ Information is for educational & guidance purposes. Consult a licensed attorney for formal counsel.",
    demoModeTag: "Demo AI Mode",
    liveModeTag: "Live Gemini API",
    auditorHeaderTitle: "Contract Risk Audit & Clause Analyzer",
    auditorHeaderDesc: "Paste agreement text or load sample contracts to detect hidden risks and unfair clauses.",
    sampleContractLabel: "Sample Contracts:",
    sampleContractLabor: "📄 Unlawful Employment Contract",
    sampleContractFreelance: "💻 Freelance & IP Grab Contract",
    sampleContractRent: "🏠 Unfair Apartment Lease",
    labelContractText: "Contract Text / Clauses",
    contractPlaceholder: "Paste contract clauses here or click one of the sample contracts above...",
    btnAnalyzeLabel: "Analyze Risks",
    labelAuditResult: "Audit Summary & Risk Breakdown",
    btnPrintLabel: "Print Report",
    riskLevelLabel: "Overall Risk Level",
    auditEmptyTitle: "No contract audited yet",
    auditEmptyDesc: "Paste contract clauses on the left or select a sample above and click 'Analyze Risks'.",
    lawsHeaderTitle: "New Legislation & Civic Rights Monitor",
    lawsHeaderDesc: "Clear, plain-language summaries of recent official decrees from the Republic of Uzbekistan.",
    lawFilterAll: "All",
    lawFilterLabor: "Labor",
    lawFilterBusiness: "Business & IT",
    lawFilterCitizen: "Citizens",
    constHeaderTitle: "Constitution of the Republic of Uzbekistan (New Edition)",
    constHeaderDesc: "Instant search across the Preamble, all 155 articles, and transitional provisions (by article number or keyword).",
    constSearchPlaceholder: "Article number (e.g. 25) or keyword (e.g. ta'lim, sud, mehnat)...",
    modalTitle: "AI Settings",
    labelApiKey: "Google Gemini API Key",
    modalApiDesc: "The API key is securely saved only in your browser's localStorage. You can generate one free at Google AI Studio.",
    modalModeTitle: "About Demo Mode",
    modalModeDesc: "Without an API key, the platform utilizes its built-in Uzbek jurisprudence database and comprehensive scenario engine.",
    btnSaveKey: "Save",
    btnResetKey: "Reset",
    reviewsTitle: "User Ratings & Community Reviews",
    reviewsDesc: "Share your 5-star rating and feedback about the platform.",
    reviewsCountBadge: "Community Feedback",
    formReviewTitle: "Submit Rating & Review",
    labelRevName: "Your Name",
    labelRevRole: "Profession / Role",
    labelRevStars: "Rate Platform (1–5 stars)",
    labelRevComment: "Your Review & Feedback",
    btnSubmitReview: "Publish Review",
    feedReviewsTitle: "Community Reviews",
    feedRealtimeTag: "Live Updates",
    revNamePlaceholder: "Enter your name...",
    revRolePlaceholder: "e.g. Student, Lawyer, Freelancer, Expat...",
    revCommentPlaceholder: "How did LegalMind help you?...",
    footerCounterLabel: "Total Visitors:",
    emptyReviews: "💬 No reviews yet. Be the first to leave a review!"
  }
};

// ==================== MOCK LEGAL KNOWLEDGE BASE ====================
const mockKnowledge = {
  // Sample contracts with pre-analyzed risks
  contracts: {
    labor: {
      uz: `MEHNAT SHARTNOMASI (Namunaviy)
1-modda. Xodim haftasiga 50 soat ishlashga rozilik beradi.
2-modda. Ish beruvchi xodimni hech qanday ogohlantirishsiz va ishdan bo'shatish nafaqasisiz bir tomonlama ishdan bo'shatish huquqiga ega.
3-modda. Xodim ishdan bo'shaganidan keyin 3 yil davomida O'zbekiston hududidagi har qanday raqobatchi kompaniyada ishlashi qat'iyan taqiqlanadi (jarima: 50 mln so'm).
4-modda. Xodim kech qolgan har bir daqiqa uchun 100 000 so'm miqdorida jarimaga tortiladi va bu summa to'g'ridan-to'g'ri oylikdan ushlab qolinadi.`,
      en: `EMPLOYMENT AGREEMENT (Sample)
Section 1. Employee agrees to a mandatory 50-hour work week without overtime pay.
Section 2. Employer reserves the unilateral right to terminate this agreement immediately without prior notice or severance pay.
Section 3. Non-Compete: Employee is strictly prohibited from working for any competitor in Uzbekistan for 3 years after termination under a 50,000,000 UZS penalty.
Section 4. Employer shall deduct 100,000 UZS from employee's salary for every minute of tardiness.`
    },
    freelance: {
      uz: `FRILANS VA XIZMAT KO'RSATISH SHARTNOMASI
Band 4. Ijrochi (Frilanser) tomonidan ushbu loyiha davomida yoki undan mustaqil yaratilgan barcha o'tmishdagi va kelajakdagi dasturiy ta'minot kodlari, kutubxonalar va shaxsiy g'oyalar to'liq Buyurtmachining cheksiz mulkiga aylanadi.
Band 7. Buyurtmachi ish natijalarini qabul qilmagan taqdirda, hech qanday sabab ko'rsatmasdan to'lovni butunlay to'xtatish huquqiga ega. Ijrochi o'z vaqti uchun kompensatsiya talab qila olmaydi.
Band 9. Ijrochi har qanday xatolik yuzasidan Buyurtmachining barcha ehtimoliy yo'qotishlarini cheksiz miqdorda qoplash majburiyatini oladi.`,
      en: `FREELANCE SERVICE AGREEMENT
Clause 4. Intellectual Property: All software codes, libraries, and prior inventions created by Freelancer before or during this agreement become the exclusive perpetual property of Client without royalty.
Clause 7. Client retains sole discretion to withhold 100% of payment if deliverables do not meet subjective satisfaction without obligation to provide justification.
Clause 9. Freelancer assumes uncapped indemnification for any indirect or consequential damages claimed by Client.`
    },
    rent: {
      uz: `TURAR JOYNI IJARAGA BERISH SHARTNOMASI
3.1. Ijaraga beruvchi (kvartira egasi) istalgan vaqtda, ijarachini ogohlantirmasdan xonadonga kirish va tekshirish huquqiga ega.
3.4. Kvartira egasi 24 soat oldin ogohlantirish orqali shartnomani bekor qilishi mumkin, biroq ijarachining depozit puli (1 oylik to'lov) har qanday holatda ham qaytarilmaydi.
3.9. Kommunal to'lovlardagi har qanday tarif oshishi va binoni kapital ta'mirlash xarajatlari to'liq Ijarachi zimmasiga yuklatiladi.`,
      en: `RESIDENTIAL APARTMENT LEASE AGREEMENT
3.1. Landlord reserves the right to enter the leased premises at any time without advance notice to the Tenant.
3.4. Landlord may terminate this lease with a 24-hour notice; the security deposit shall be non-refundable under all circumstances.
3.9. All capital building repair expenses and tariff increases shall be exclusively borne by the Tenant.`
    }
  },

  // Audit results for the samples
  auditRules: [
    {
      keywords: ["50 soat", "50-hour", "haftasiga 50", "overtime pay"],
      severity: "high",
      titleUz: "Ish vaqtining noqonuniy oshirilishi",
      titleEn: "Unlawful Working Hours",
      descUz: "O'zbekiston Respublikasi Mehnat Kodeksining 181-moddasiga ko'ra, haftalik ish vaqti 40 soatdan oshishi mumkin emas. 50 soatlik norma noqonuniydir.",
      descEn: "Under Article 181 of Uzbekistan's Labor Code, the standard work week cannot exceed 40 hours. Requiring 50 hours is strictly unlawful.",
      remedyUz: "Bandni haftasiga ko'pi bilan 40 soat qilib o'zgartirishni talab qiling.",
      remedyEn: "Amend clause to limit standard hours to a maximum of 40 hours per week."
    },
    {
      keywords: ["ogohlantirishsiz", "without prior notice", "ishdan bo'shatish huquqiga ega", "terminate this agreement immediately"],
      severity: "high",
      titleUz: "Bir tomonlama asossiz ishdan bo'shatish",
      titleEn: "Arbitrary Unilateral Termination",
      descUz: "Mehnat Kodeksining 161 va 165-moddalariga ko'ra, ish beruvchi xodimni faqat qonunda belgilangan asoslar bo'yicha va kamida 2 hafta yoki 2 oy oldin yozma ogohlantirib bo'shatishi shart.",
      descEn: "Under Articles 161 & 165 of the Labor Code, termination by employer requires statutory grounds and advance written notice (at least 2 weeks or 2 months) with severance.",
      remedyUz: "Ushbu bandni qonuniy ogohlantirish va kafolatlar bilan almashtirish zarur.",
      remedyEn: "Demand standard statutory notice periods and severance protections."
    },
    {
      keywords: ["jarimaga tortiladi", "oylikdan ushlab qolinadi", "deduct", "tardiness", "100 000"],
      severity: "high",
      titleUz: "Oylikdan noqonuniy jarima ushlab qolish",
      titleEn: "Illegal Salary Deduction Penalties",
      descUz: "Mehnat Kodeksining 269-moddasiga muvofiq, ish beruvchining xodimga nisbatan pul ko'rinishidagi jarimalar qo'llashi qat'iyan taqiqlanadi.",
      descEn: "Article 269 of the Labor Code strictly prohibits financial penalty deductions directly from an employee's salary for disciplinary infractions.",
      remedyUz: "Jarimaga oid bandni butunlay olib tashlashni talab qiling.",
      remedyEn: "Insist on removing monetary fine provisions entirely."
    },
    {
      keywords: ["raqobatchi", "3 yil", "non-compete", "50 mln"],
      severity: "medium",
      titleUz: "Haddan tashqari cheklovchi raqobat taqiqi (Non-compete)",
      titleEn: "Excessive Non-Compete Restriction",
      descUz: "Konstitutsiyaning 42-moddasi fuqaroning erkin mehnat qilish huquqini kafolatlaydi. 3 yillik cheksiz taqiq sud tartibida bekor qilinishi mumkin.",
      descEn: "Article 42 of the Constitution guarantees freedom of labor. A 3-year blanket restriction with punitive penalties is disproportionate and often invalid.",
      remedyUz: "Muddati 6 oydan oshmasligi va cheklov davrida oylik kompensatsiya to'lanishini shart qiling.",
      remedyEn: "Negotiate non-compete to max 6 months with mandatory monthly compensation."
    },
    {
      keywords: ["barcha o'tmishdagi va kelajakdagi", "exclusive perpetual property", "inventions created by Freelancer before"],
      severity: "high",
      titleUz: "Intellektual mulkni nohaq tortib olish",
      titleEn: "Unfair Intellectual Property Expropriation",
      descUz: "Frilanserning shartnomagacha mavjud bo'lgan o'z kodlari va kutubxonalarini Buyurtmachi tekinga o'zlashtirishi adolatsiz va xavflidir.",
      descEn: "Assigning pre-existing background IP and future unrelated creations to the client without specific royalty is predatory.",
      remedyUz: "Faqat ushbu buyurtma doirasida yaratilgan yakuniy mahsulotgagina mulk huquqini bering, shaxsiy kutubxonalaringizni saqlab qoling.",
      remedyEn: "Limit assignment solely to work product specifically created for this contract."
    },
    {
      keywords: ["cheksiz miqdorda", "uncapped indemnification", "hamma ehtimoliy yo'qotishlar"],
      severity: "medium",
      titleUz: "Cheksiz moliyaviy javobgarlik",
      titleEn: "Uncapped Liability Trap",
      descUz: "Frilanser yoki xizmat ko'rsatuvchi xavflari loyiha narxidan 100 baravar oshib ketishi mumkin bo'lgan javobgarlikni o'z zimmasiga olmasligi kerak.",
      descEn: "Assuming uncapped liability exposes the provider to catastrophic damages exceeding total project fee.",
      remedyUz: "Maksimal javobgarlikni shartnoma qiymatidan oshmasligi haqida cheklov (Cap on liability) qo'ying.",
      remedyEn: "Cap total liability strictly to the total fees paid under this agreement."
    },
    {
      keywords: ["ogohlantirmasdan xonadonga kirish", "without advance notice", "enter the leased premises"],
      severity: "medium",
      titleUz: "Shaxsiy daxlsizlik va xonadonga ruxsatsiz kirish",
      titleEn: "Violation of Tenant Privacy",
      descUz: "Fuqarolik Kodeksiga muvofiq, ijarachi turar joydan daxlsiz foydalanish huquqiga ega. Uy egasi kamida 24 soat oldin xabardor qilishi lozim.",
      descEn: "Under civil lease doctrines, tenants have the right to quiet enjoyment. Landlords must give at least 24-48 hours prior notice.",
      remedyUz: "Uy egasining kelishi kamida 24 soat oldin kelishilishini yozdiring.",
      remedyEn: "Require at least 24-48 hours advance notice before any landlord inspection."
    },
    {
      keywords: ["depozit", "non-refundable", "qaytarilmaydi", "har qanday holatda ham"],
      severity: "high",
      titleUz: "Qaytarilmaydigan xavfli depozit",
      titleEn: "Unlawful Security Deposit Forfeiture",
      descUz: "Depozit faqat mulkka yetkazilgan haqiqiy zararni qoplash uchundir. Agar zarar yetkazilmagan bo'lsa, u to'liq qaytarilishi shart.",
      descEn: "Security deposits serve exclusively to indemnify actual verifiable property damages and cannot be withheld arbitrarily.",
      remedyUz: "Mulkka zarar yetkazilmagan taqdirda depozit 3 ish kuni ichida to'liq qaytarilishini belgilang.",
      remedyEn: "Mandate full deposit refund within 3 business days absent proven damages."
    }
  ],

  // Civic Policy list (Recent Uzbekistan laws)
  laws: [
    {
      id: "law-1",
      category: "labor",
      tag: "Mehnat Huquqi / Labor Code",
      date: "Yangi Tahrir",
      titleUz: "Yangi Mehnat Kodeksi: Xodimlar huquqlari kuchaytirildi",
      titleEn: "New Labor Code: Strengthened Employee Rights",
      summaryUz: "O'zbekistonning yangi Mehnat Kodeksiga ko'ra, sinov muddati davrida ham to'liq oylik to'lanishi, masofaviy (remote) ishlashning qonuniy kafolatlari va noqonuniy bo'shatish uchun kompensatsiya miqdori oshirildi.",
      summaryEn: "Under the new Labor Code, probationary employees must receive full contractual pay, remote work has legal protections, and severance for wrongful termination has been expanded.",
      whoUz: "Barcha xodimlar, masofaviy ishlovchilar va yosh mutaxassislar",
      whoEn: "All formal employees, remote tech workers, and interns",
      link: "https://lex.uz/docs/6257288"
    },
    {
      id: "law-2",
      category: "business",
      tag: "IT & Startaplar / Technology",
      date: "2024–2026 Imtiyozlar",
      titleUz: "IT Park rezidentlari uchun soliq imtiyozlari va xorijiy mutaxassislar viza tartibi",
      titleEn: "IT Park Tax Exemptions & IT Visa Regulations for Expats",
      summaryUz: "IT-sohasidagi kompaniyalar barcha korporativ soliqlardan va QQSdan ozod etilgan. Xorijiy dasturchilar va sarmoyadorlar uchun 3 yillik maxsus 'IT-Visa' va soddalashtirilgan registratsiya amalda.",
      summaryEn: "IT companies enjoy zero corporate tax and VAT exemptions. Foreign developers and founders can obtain a 3-year IT-Visa with simplified residential registration.",
      whoUz: "Dasturchilar, startapchilar, frilanserlar va xorijiy mutaxassislar",
      whoEn: "Software engineers, startup founders, freelancers, and foreign tech expats",
      link: "https://lex.uz/docs/4422276"
    },
    {
      id: "law-3",
      category: "citizen",
      tag: "Fuqarolar & Iste'molchilar",
      date: "Iste'molchilar himoyasi",
      titleUz: "Tovarni 10 kun ichida sababsiz qaytarish yoki almashtirish huquqi",
      titleEn: "Consumer Protection: 10-Day Right to Return / Exchange",
      summaryUz: "O'zbekiston qonunchiligiga ko'ra, nooziq-ovqat tovarini sifati buzilmagan va cheki saqlangan holda 10 kun ichida do'konga qaytarish yoki almashtirish mumkin. Sotuvchi pulni to'liq qaytarishi shart.",
      summaryEn: "Under Consumer Protection laws, non-food goods in intact condition can be returned or exchanged within 10 days of purchase without penalty.",
      whoUz: "Barcha xaridorlar va onlayn do'kon mijozlari",
      whoEn: "All retail consumers and online shoppers in Uzbekistan",
      link: "https://lex.uz/docs/25855"
    },
    {
      id: "law-4",
      category: "citizen",
      tag: "Ijara & Talabalar",
      date: "Ijaraga berish tartibi",
      titleUz: "Talabalar uchun ijara to'lovi kompensatsiyasi va soliq imtiyozlari",
      titleEn: "Student Housing Lease Subsidies & Landlord Tax Benefits",
      summaryUz: "Davlat OTMlarida tahsil olayotgan talabalarning oylik ijara haqining 50 foizigacha qismi davlat byudjeti hisobidan qoplab beriladi. Ijaraga beruvchilar esa soliq to'lashdan ozod etilgan.",
      summaryEn: "Higher education students in Uzbekistan are eligible for up to 50% state lease subsidies. Landlords housing students benefit from streamlined tax exemptions.",
      whoUz: "Talabalar, ijara xonadonida yashovchi yoshlar",
      whoEn: "University students and landlords housing youth",
      link: "https://lex.uz/docs/5645524"
    }
  ]
};

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  // Setup Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Load language settings
  applyLanguage(state.lang);

  // Initialize UI components
  initChat();
  renderLaws('all');
  renderConstitution();
  renderReviewsFeed();
  trackVisitorCount();
  updateApiStatusIndicator();

  // Load saved API key in modal input
  const keyInput = document.getElementById('input-api-key');
  if (keyInput && state.apiKey) {
    keyInput.value = state.apiKey;
  }
});

// ==================== LANGUAGE TOGGLE ====================
function setLanguage(lang) {
  state.lang = lang === 'en' ? 'en' : 'uz';
  safeStorageSet('legalmind_lang', state.lang);
  applyLanguage(state.lang);

  // Re-render components with the new language
  initChat();
  if (state.currentAudit) {
    renderAuditResults(state.currentAudit);
  }
  renderLaws('all');
  renderReviewsFeed();
}

function applyLanguage(lang) {
  const t = translations[lang] || translations.uz;

  // Update active button state
  const btnUz = document.getElementById('lang-btn-uz');
  const btnEn = document.getElementById('lang-btn-en');
  if (btnUz && btnEn) {
    if (lang === 'uz') {
      btnUz.className = "px-2 py-1 text-xs font-semibold rounded transition-all bg-blue-600 text-white";
      btnEn.className = "px-2 py-1 text-xs font-semibold rounded transition-all text-slate-400 hover:text-slate-200";
    } else {
      btnUz.className = "px-2 py-1 text-xs font-semibold rounded transition-all text-slate-400 hover:text-slate-200";
      btnEn.className = "px-2 py-1 text-xs font-semibold rounded transition-all bg-blue-600 text-white";
    }
  }

  // Translate DOM nodes by ID
  const map = {
    'banner-text': t.bannerText,
    'nav-subtitle': t.navSubtitle,
    'nav-home': t.navHome,
    'nav-advisor': t.navAdvisor,
    'nav-auditor': t.navAuditor,
    'nav-laws': t.navLaws,
    'nav-constitution': t.navConstitution,
    'nav-reviews': t.navReviews,
    'm-nav-home': t.navHome,
    'm-nav-advisor': t.navAdvisor,
    'm-nav-auditor': t.navAuditor,
    'm-nav-laws': t.navLaws,
    'm-nav-constitution': t.navConstitution,
    'm-nav-reviews': t.mNavReviews,
    'btn-settings-label': t.btnSettingsLabel,
    'hero-badge': t.heroBadge,
    'hero-title-1': t.heroTitle1,
    'hero-title-2': t.heroTitle2,
    'hero-desc': t.heroDesc,
    'hero-btn-advisor': t.heroBtnAdvisor,
    'hero-btn-auditor': t.heroBtnAuditor,
    'hero-btn-reviews': t.heroBtnReviews,
    'metric-1': t.metric1,
    'metric-2': t.metric2,
    'metric-3': t.metric3,
    'metric-4-val': t.metric4Val,
    'metric-4': t.metric4,
    'hero-stat-visits': t.heroStatVisits,
    'pillar-1-title': t.pillar1Title,
    'pillar-1-desc': t.pillar1Desc,
    'pillar-2-title': t.pillar2Title,
    'pillar-2-desc': t.pillar2Desc,
    'pillar-3-title': t.pillar3Title,
    'pillar-3-desc': t.pillar3Desc,
    'btn-open-module-1': t.btnOpenModule1,
    'btn-open-module-2': t.btnOpenModule2,
    'btn-open-module-3': t.btnOpenModule3,
    'advisor-header-title': t.advisorHeaderTitle,
    'advisor-header-desc': t.advisorHeaderDesc,
    'btn-clear-chat': t.btnClearChat,
    'quick-prompt-label': t.quickPromptLabel,
    'quick-prompt-labor': t.quickPromptLabor,
    'quick-prompt-rent': t.quickPromptRent,
    'quick-prompt-foreign': t.quickPromptForeign,
    'quick-prompt-consumer': t.quickPromptConsumer,
    'btn-send-label': t.btnSendLabel,
    'disclaimer-mini': t.disclaimerMini,
    'auditor-header-title': t.auditorHeaderTitle,
    'auditor-header-desc': t.auditorHeaderDesc,
    'sample-contract-label': t.sampleContractLabel,
    'sample-contract-labor': t.sampleContractLabor,
    'sample-contract-freelance': t.sampleContractFreelance,
    'sample-contract-rent': t.sampleContractRent,
    'label-contract-text': t.labelContractText,
    'btn-analyze-label': t.btnAnalyzeLabel,
    'label-audit-result': t.labelAuditResult,
    'btn-print-label': t.btnPrintLabel,
    'risk-level-label': t.riskLevelLabel,
    'audit-empty-title': t.auditEmptyTitle,
    'audit-empty-desc': t.auditEmptyDesc,
    'laws-header-title': t.lawsHeaderTitle,
    'laws-header-desc': t.lawsHeaderDesc,
    'law-filter-all': t.lawFilterAll,
    'law-filter-labor': t.lawFilterLabor,
    'law-filter-business': t.lawFilterBusiness,
    'law-filter-citizen': t.lawFilterCitizen,
    'const-header-title': t.constHeaderTitle,
    'const-header-desc': t.constHeaderDesc,
    'modal-title': t.modalTitle,
    'label-api-key': t.labelApiKey,
    'modal-api-desc': t.modalApiDesc,
    'modal-mode-title': t.modalModeTitle,
    'modal-mode-desc': t.modalModeDesc,
    'btn-save-key': t.btnSaveKey,
    'btn-reset-key': t.btnResetKey,
    'reviews-header-title': t.reviewsTitle,
    'reviews-header-desc': t.reviewsDesc,
    'reviews-count-badge': t.reviewsCountBadge,
    'form-review-title': t.formReviewTitle,
    'label-rev-name': t.labelRevName,
    'label-rev-role': t.labelRevRole,
    'label-rev-stars': t.labelRevStars,
    'label-rev-comment': t.labelRevComment,
    'btn-submit-review': t.btnSubmitReview,
    'feed-reviews-title': t.feedReviewsTitle,
    'feed-realtime-tag': t.feedRealtimeTag,
    'footer-counter-label': t.footerCounterLabel
  };

  for (const [id, text] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  const chatInput = document.getElementById('chat-input');
  if (chatInput) chatInput.placeholder = t.chatPlaceholder;

  const contractInput = document.getElementById('contract-input');
  if (contractInput) contractInput.placeholder = t.contractPlaceholder;

  const constSearch = document.getElementById('const-search-input');
  if (constSearch) constSearch.placeholder = t.constSearchPlaceholder;

  const revName = document.getElementById('rev-name');
  if (revName) revName.placeholder = t.revNamePlaceholder;

  const revRole = document.getElementById('rev-role');
  if (revRole) revRole.placeholder = t.revRolePlaceholder;

  const revComment = document.getElementById('rev-comment');
  if (revComment) revComment.placeholder = t.revCommentPlaceholder;

  updateApiStatusIndicator();
}

// ==================== TAB SWITCHING ====================
function switchTab(tabId) {
  state.activeTab = tabId;

  // Toggle visible sections
  ['home', 'advisor', 'auditor', 'laws', 'constitution', 'reviews'].forEach(tab => {
    const sec = document.getElementById(`tab-content-${tab}`);
    const btn = document.getElementById(`tab-btn-${tab}`);
    const mBtn = document.getElementById(`m-nav-${tab}`);
    if (sec) {
      if (tab === tabId) {
        sec.classList.remove('hidden');
      } else {
        sec.classList.add('hidden');
      }
    }
    if (btn) {
      if (tab === tabId) {
        btn.className = "nav-tab px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all text-blue-400 bg-blue-500/10";
      } else {
        btn.className = "nav-tab px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all text-slate-400 hover:text-slate-200";
      }
    }
    if (mBtn) {
      if (tab === tabId) {
        mBtn.className = "px-3 py-1.5 rounded-lg text-xs font-medium text-blue-300 bg-blue-500/15 border border-blue-500/30 whitespace-nowrap";
      } else {
        mBtn.className = "px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-slate-800/70 whitespace-nowrap";
      }
    }
  });

  // Re-run Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== LEGAL ADVISOR CHAT ENGINE ====================
function initChat() {
  const container = document.getElementById('chat-messages');
  if (!container) return;

  const isUz = state.lang === 'uz';
  const welcomeText = isUz
    ? `Assalomu alaykum! Men **LegalMind** — O‘zbekiston qonunchiligi bo‘yicha AI huquqiy yordamchisiman.\n\nSizga mehnat munosabatlari, shartnomalar, ijara nizolari, xorijliklar uchun viza/propiska tartibi yoki iste'molchi huquqlari bo‘yicha qanday yordam bera olaman?`
    : `Hello! I am **LegalMind** — your AI legal advisor specializing in Uzbekistan jurisprudence and international legal standards.\n\nHow can I assist you with labor rights, apartment leases, foreigner registrations, or contract protections today?`;

  container.innerHTML = `
    <div class="flex items-start gap-3">
      <div class="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0 mt-0.5">
        <i data-lucide="scale" class="w-4 h-4"></i>
      </div>
      <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-sm text-slate-200 max-w-2xl leading-relaxed space-y-2">
        <p>${welcomeText.replace(/\n\n/g, '<br><br>')}</p>
      </div>
    </div>
  `;

  if (window.lucide) lucide.createIcons();
}

function clearChat() {
  state.chatHistory = [];
  initChat();
}

function useQuickPrompt(type) {
  const input = document.getElementById('chat-input');
  if (!input) return;

  const isUz = state.lang === 'uz';
  const prompts = {
    labor: isUz 
      ? "Ish beruvchim 2 oydan beri maoshimni bermayapti va ishdan bo'shatish bilan qo'rqityapti. Qonun bo'yicha qanday huquqlarim bor va qayerga murojaat qilishim kerak?"
      : "My employer has delayed my salary for 2 months and threatens termination. What statutory rights and legal claims do I have under Uzbekistan Labor Law?",
    rent: isUz
      ? "Kvartiradan ko'chib chiqayotganimda uy egasi hech qanday sababsiz depozit pulimni qaytarmayapti. Buni qanday undirib olsam bo'ladi?"
      : "My landlord refuses to return my security deposit without showing any property damages. What legal steps can I take in Tashkent?",
    foreign: isUz
      ? "Chet el fuqarosi O'zbekistonga kelganda qayerda va qancha vaqt ichida ro'yxatdan (registratsiya) o'tishi kerak?"
      : "What are the legal mandatory registration (propiska) requirements and deadlines for foreigners visiting Uzbekistan?",
    consumer: isUz
      ? "Do'kondan kiyim sotib oldim, o'lchami to'g'ri kelmadi. 3 kundan keyin qaytarishga borsam sotuvchi rad etdi. Qonun nima deydi?"
      : "I purchased clothes that do not fit. When attempting to return within 3 days, the merchant refused. What is the legal return policy?"
  };

  input.value = prompts[type] || '';
  input.focus();
}

async function handleChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const userText = input.value.trim();
  if (!userText) return;

  const container = document.getElementById('chat-messages');

  // Render User Message
  appendUserMessage(container, userText);
  input.value = '';

  // Render Loading Skeleton
  const loadingId = 'loading-' + Date.now();
  appendLoadingIndicator(container, loadingId);
  container.scrollTop = container.scrollHeight;

  // Generate Response
  try {
    let reply = '';
    if (state.apiKey) {
      reply = await callGeminiApi(userText);
    } else {
      // Simulate natural response from built-in legal engine
      reply = await getMockAdvisorResponse(userText);
    }

    removeElement(loadingId);
    appendAiMessage(container, reply);
  } catch (err) {
    removeElement(loadingId);
    appendAiMessage(container, `Kechirasiz, xatolik yuz berdi: ${err.message}. Iltimos qaytadan urinib ko'ring.`);
  }

  container.scrollTop = container.scrollHeight;
  if (window.lucide) lucide.createIcons();
}

function appendUserMessage(container, text) {
  const el = document.createElement('div');
  el.className = "flex items-start justify-end gap-3";
  el.innerHTML = `
    <div class="p-3.5 rounded-2xl bg-blue-600 text-white text-sm max-w-xl leading-relaxed shadow-md">
      ${escapeHtml(text)}
    </div>
    <div class="w-8 h-8 rounded-lg bg-blue-700 text-white flex items-center justify-center shrink-0 mt-0.5">
      <i data-lucide="user" class="w-4 h-4"></i>
    </div>
  `;
  container.appendChild(el);
  if (window.lucide) lucide.createIcons();
}

function appendLoadingIndicator(container, id) {
  const el = document.createElement('div');
  el.id = id;
  el.className = "flex items-start gap-3";
  el.innerHTML = `
    <div class="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0 mt-0.5 animate-pulse">
      <i data-lucide="scale" class="w-4 h-4"></i>
    </div>
    <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
      <span class="inline-block w-2 h-2 rounded-full bg-blue-400 animate-bounce"></span>
      <span class="inline-block w-2 h-2 rounded-full bg-blue-400 animate-bounce" style="animation-delay: 0.2s"></span>
      <span class="inline-block w-2 h-2 rounded-full bg-blue-400 animate-bounce" style="animation-delay: 0.4s"></span>
      <span>Qonunchilik bazasi tahlil qilinmoqda...</span>
    </div>
  `;
  container.appendChild(el);
  if (window.lucide) lucide.createIcons();
}

function appendAiMessage(container, text) {
  const el = document.createElement('div');
  el.className = "flex items-start gap-3";
  
  // Format markdown style bold, bullet points
  const formatted = formatLegalText(text);

  el.innerHTML = `
    <div class="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0 mt-0.5">
      <i data-lucide="scale" class="w-4 h-4"></i>
    </div>
    <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-sm text-slate-200 max-w-2xl leading-relaxed space-y-2">
      ${formatted}
      <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
        <span class="text-blue-400 font-medium">O'zbekiston Qonunchiligi (lex.uz)</span>
        <button onclick="copyToClipboard(this)" class="hover:text-white flex items-center gap-1">
          <i data-lucide="copy" class="w-3 h-3"></i> Nusxalash
        </button>
      </div>
    </div>
  `;
  container.appendChild(el);
  if (window.lucide) lucide.createIcons();
}

// Built-in intelligent response generator
async function getMockAdvisorResponse(query) {
  await new Promise(r => setTimeout(r, 600)); // Natural simulated latency
  const q = normalizeUzText(query);
  const isUz = state.lang === 'uz';

  // 1. Direct article lookup (e.g. "25-modda", "modda 25", "Article 25", "25", "161")
  const explicitArticleMatch = q.match(/\b(\d{1,3})\s*-?\s*(?:modda|article|art)\b|\b(?:modda|article|art\.?)\s*(\d{1,3})\b|^(\d{1,3})$/);
  if (explicitArticleMatch || q.includes('konstitutsiya') || q.includes('constitution') || q.includes('muqaddima') || q.includes('preamble')) {
    const numStr = explicitArticleMatch ? (explicitArticleMatch[1] || explicitArticleMatch[2] || explicitArticleMatch[3]) : null;
    const num = numStr ? parseInt(numStr, 10) : null;
    if (num && num > 155) {
      return isUz
        ? `### 🔍 ${num}-modda bo‘yicha Huquqiy Ma'lumot:\n\n` +
          `Siz so‘ragan **${num}-modda** O‘zbekistonning sohaviy kodekslarida (Konstitutsiya 1–155-moddalardan tashqari) tartibga solinadi:\n` +
          `* 💼 **Mehnat Kodeksi (${num}-m):** Xodim va ish beruvchi huquqlari, mehnat shartnomasi va kafolatlar;\n` +
          `* ⚖️ **Fuqarolik Kodeksi (${num}-m):** Mulk huquqi, shartnomaviy majburiyatlar va zararni undirish;\n` +
          `* 🛡️ **Jinoyat / MJtK (${num}-m):** Huquqbuzarlik tarkibi va javobgarlik choralari.\n\n` +
          `*Aniqroq javob uchun kodeks nomini ham yozing (masalan: "Mehnat kodeksi ${num}-modda").*`
        : `### 🔍 Statutory Reference for Article ${num}:\n\n` +
          `**Article ${num}** falls outside the 155 articles of the Constitution and is codified across Uzbekistan's specialized legal codes:\n` +
          `* 💼 **Labor Code (Art. ${num}):** Employment contracts, worker protections, wages, and termination rules;\n` +
          `* ⚖️ **Civil Code (Art. ${num}):** Property rights, contractual obligations, and civil liability;\n` +
          `* 🛡️ **Criminal / Administrative Code (Art. ${num}):** Statutory offenses and legal penalties.\n\n` +
          `*For a more specific answer, include the code name (e.g. "Labor Code Article ${num}").*`;
    }
    const matches = searchConstitution(query, 4);
    if (matches.length > 0) {
      return formatConstitutionAdvisorReply(matches, isUz);
    }
  }

  if (q.includes("maosh") || q.includes("ish haqi") || q.includes("salary") || q.includes("mehnat")) {
    return isUz
      ? `### 💼 Ish haqi kechiktirilishi bo‘yicha huquqiy tahlil:\n\n` +
        `**1. Qonuniy asos:** O‘zbekiston Respublikasi Mehnat Kodeksining **253-moddasi**ga muvofiq, ish beruvchi ish haqini belgilangan muddatlarda to‘lashi shart. Ish haqini kechiktirishga qonunan yo‘l qo‘yilmaydi.\n\n` +
        `**2. Kompensatsiya huquqi:** Mehnat Kodeksining **333-moddasi**ga ko‘ra, ish haqi to‘lanishi kechiktirilgan har bir kun uchun Markaziy bank qayta moliyalashtirish stavkasi asosida foiz (penya) to‘lanishi shart.\n\n` +
        `**3. Amalga oshirish kerak bo‘lgan qadamlar:**\n` +
        `* 📌 **1-qadam:** Ish beruvchi nomiga yozma talabnoma (ariza) yozing.\n` +
        `* 📌 **2-qadam:** Agar natija bo‘lmasa, tuman **Kambag'allikni qisqartirish va bandlik bo‘limi (Davlat mehnat inspeksiyasi)**ga yoki prokuraturaga shikoyat qiling (bunda 1061 ishonch telefoni orqali ham murojaat qilish mumkin).\n` +
        `* 📌 **3-qadam:** Fuqarolik sudiga ish haqini majburiy undirish bo‘yicha sud buyrug‘i chiqarish to‘g‘risida ariza bering (Mehnat nizolari bo‘yicha xodim davlat bojidan ozod etiladi!).`
      : `### 💼 Legal Analysis: Delayed Salary & Labor Protections:\n\n` +
        `**1. Statutory Ground:** Under Article **253** of the Labor Code of Uzbekistan, employers are strictly obligated to disburse wages on designated contract dates.\n\n` +
        `**2. Mandatory Interest Penalty:** Under Article **333**, for each day of unpaid compensation, the employer must accrue interest based on the Central Bank refinancing rate.\n\n` +
        `**3. Actionable Next Steps:**\n` +
        `* 📌 **Step 1:** Issue a formal written demand letter to the company director.\n` +
        `* 📌 **Step 2:** File an official administrative complaint with the State Labor Inspectorate (Hotline: 1061).\n` +
        `* 📌 **Step 3:** Lodge an expedited court petition for a judicial payment order. In Uzbekistan, employees are 100% exempt from state court fees for wage recovery disputes!`;
  }

  if (q.includes("depozit") || q.includes("kvartira") || q.includes("ijara") || q.includes("rent") || q.includes("landlord")) {
    return isUz
      ? `### 🏠 Ijara depozitini qaytarish bo‘yicha huquqiy yechim:\n\n` +
        `**1. Qonuniy qoida:** O‘zbekiston Fuqarolik Kodeksining **600-614 moddalari**ga binoan, ijara depoziti faqatgina ijarachi tomonidan xonadonga yetkazilgan haqiqiy moddiy zararni yoki to‘lanmagan kommunal qarzdorlikni qoplash uchun ushlab qolinishi mumkin.\n\n` +
        `**2. Uy egasining majburiyati:** Uy egasi hech qanday zararni isbotlay olmasa, depozitni ushlab qolishi Fuqarolik Kodeksining **1023-moddasi (Asossiz boylik orttirish)** sifatida baholanadi.\n\n` +
        `**3. Tavsiya etiladigan chora:**\n` +
        `* Xonadon topshirilganligi to‘g‘risida rasmiy **Qabul qilish-topshirish dalolatnomasi (Akt)** tuzishni talab qiling.\n` +
        `* Uy egasiga sudgacha bo‘lgan yozma Talabnoma yuboring va fuqarolik sudiga da'vo arizasi kiritish huquqingizni eslating.`
      : `### 🏠 Legal Protection: Tenancy Security Deposit Retention:\n\n` +
        `**1. Legal Rule:** Articles 600–614 of the Civil Code of Uzbekistan dictate that tenancy deposits serve exclusively to indemnify actual verifiable property damages or outstanding utilities.\n\n` +
        `**2. Unjust Enrichment:** Arbitrary retention of deposits absent documented property destruction constitutes Unjust Enrichment under Article 1023 of the Civil Code.\n\n` +
        `**3. Recommended Procedure:**\n` +
        `* Document move-out condition with photographic evidence and a signed handover protocol (Akt).\n` +
        `* Serve a formal pre-trial legal notice (Pretenziya) demanding full return within 3 calendar days.`;
  }

  if (q.includes("foreigner") || q.includes("chet el") || q.includes("registratsiya") || q.includes("propiska") || q.includes("viza")) {
    return isUz
      ? `### 🌍 Chet el fuqarolarining O‘zbekistonda ro‘yxatdan o‘tish tartibi:\n\n` +
        `**1. Ro‘yxatdan o‘tish muddati:** O‘zbekiston qonunchiligiga ko‘ra, chet el fuqarolari mamlakatga kirgan kundan boshlab **3 ish kuni ichida** (mehmonxona, ijara xonadoni yoki qabul qiluvchi tomon orqali) vaqtincha ro‘yxatdan (registratsiya) o‘tishlari shart.\n\n` +
        `**2. Onlayn tartib:** Hozirgi kunda registratsiya to‘liq **emehmon.uz** portali orqali amalga oshiriladi.\n\n` +
        `**3. Mehmonxonalar:** Agar chet ellik mehmonxona yoki hosteldan foydalansa, ro‘yxatga qo‘yish majburiyati to‘liq mehmonxona ma'muriyati zimmasida bo‘ladi va QR-kodli qog‘oz taqdim etiladi.`
      : `### 🌍 Foreigner Registration & Visa Legal Framework in Uzbekistan:\n\n` +
        `**1. Mandatory 3-Day Rule:** Foreign nationals visiting Uzbekistan must complete temporary residential registration within **3 business days** of arrival.\n\n` +
        `**2. Digital Platform (emehmon.uz):** Registration can be processed electronically via the national portal **emehmon.uz** by the property owner or hotel.\n\n` +
        `**3. Hotels & Hostels:** If staying at certified accommodations, the hotel management automatically registers the guest into the state system and provides a verification slip with a scannable QR code.\n\n` +
        `**4. Visa Exemption:** Citizens of over 90 countries (including EU, UK, GCC) enjoy 30-day visa-free entry.`;
  }

  // Search full Constitution database before generic fallback
  const constMatches = searchConstitution(query, 3);
  if (constMatches.length > 0) {
    return formatConstitutionAdvisorReply(constMatches, isUz);
  }

  // Generic comprehensive response
  return isUz
    ? `### ⚖️ Sizning huquqiy savolingiz bo‘yicha tahlil:\n\n` +
      `Siz ko‘targan masala O‘zbekiston Respublikasi Fuqarolik va Ma'muriy qonunchiligi doirasida tartibga solinadi.\n\n` +
      `* 📖 **Asosiy qoida:** Har qanday huquqiy kelishuv yoki nizo yozma dalillar, shartnoma bandlari va qonun talablariga mos kelishi lozim.\n` +
      `* 🛡️ **Huquqingizni himoya qilish:** Huquqlaringiz buzilgan taqdirda, tegishli davlat organi yoki sudga murojaat qilish uchun avval yozma talabnoma (pretenziya) yuborish tavsiya etiladi.\n\n` +
      `*Aniqroq maslahat olish uchun shartnomangizning aniq bandini yoki holat tafsilotlarini yozing.*`
    : `### ⚖️ Legal Analysis & Statutory Guidance:\n\n` +
      `Your query falls under the statutory purview of the Civil and Administrative frameworks of Uzbekistan.\n\n` +
      `* 📖 **Primary Rule:** Legal agreements and obligations are enforced based on written covenants and statutory norms under the Civil Code.\n` +
      `* 🛡️ **Enforcement:** Before initiating litigation, it is customary to serve a formal written claim letter (Pretenziya) demanding compliance.\n\n` +
      `*For deeper analysis, please provide specific clause excerpts or transaction details.*`;
}

// ==================== CONTRACT AUDITOR ENGINE ====================
function loadSampleContract(type) {
  const isUz = state.lang === 'uz';
  const text = mockKnowledge.contracts[type]?.[isUz ? 'uz' : 'en'] || '';
  const input = document.getElementById('contract-input');
  if (input) {
    input.value = text;
    // Auto trigger analysis
    analyzeContract();
  }
}

function analyzeContract() {
  const input = document.getElementById('contract-input');
  const text = input ? input.value.trim() : '';

  if (!text) {
    alert(state.lang === 'uz' ? 'Iltimos, avval shartnoma matnini kiriting!' : 'Please paste contract text first!');
    return;
  }

  const isUz = state.lang === 'uz';
  const lower = text.toLowerCase();
  const matchedRules = [];

  mockKnowledge.auditRules.forEach(rule => {
    const hasMatch = rule.keywords.some(kw => lower.includes(kw.toLowerCase()));
    if (hasMatch) {
      matchedRules.push(rule);
    }
  });

  // Calculate simulated risk score
  let score = 25; // Base safe
  if (matchedRules.length > 0) {
    score = Math.min(95, 35 + (matchedRules.length * 20));
  }

  const auditData = {
    score: score,
    severity: score >= 70 ? 'high' : (score >= 45 ? 'medium' : 'low'),
    rules: matchedRules,
    totalClausesScanned: Math.max(4, Math.floor(text.split('\n').filter(Boolean).length))
  };

  state.currentAudit = auditData;
  renderAuditResults(auditData);
}

function renderAuditResults(audit) {
  const placeholder = document.getElementById('audit-placeholder');
  const resultsContainer = document.getElementById('audit-results');
  const clausesContainer = document.getElementById('audit-clauses-container');
  const scoreBox = document.getElementById('risk-score-box');
  const scoreText = document.getElementById('risk-score-text');
  const scoreBadge = document.getElementById('risk-score-badge');

  if (!resultsContainer || !clausesContainer) return;

  placeholder.classList.add('hidden');
  resultsContainer.classList.remove('hidden');

  const isUz = state.lang === 'uz';

  // Apply Risk Badge Colors
  if (audit.severity === 'high') {
    scoreBox.className = "p-4 rounded-2xl border border-rose-500/30 bg-rose-950/20 flex items-center justify-between";
    scoreText.className = "text-2xl font-black mt-0.5 text-rose-400";
    scoreText.textContent = isUz ? `YUQORI XAVF (${audit.score}/100)` : `HIGH RISK (${audit.score}/100)`;
    scoreBadge.className = "px-3 py-1.5 rounded-xl font-bold text-xs uppercase bg-rose-500/20 text-rose-300 border border-rose-500/30 pulse-badge";
    scoreBadge.textContent = isUz ? "Xavfli Bandlar Mavjud" : "Critical Clauses Detected";
  } else if (audit.severity === 'medium') {
    scoreBox.className = "p-4 rounded-2xl border border-amber-500/30 bg-amber-950/20 flex items-center justify-between";
    scoreText.className = "text-2xl font-black mt-0.5 text-amber-400";
    scoreText.textContent = isUz ? `O‘RTA XAVF (${audit.score}/100)` : `MEDIUM RISK (${audit.score}/100)`;
    scoreBadge.className = "px-3 py-1.5 rounded-xl font-bold text-xs uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30";
    scoreBadge.textContent = isUz ? "Ehtiyotkorlik Talab Qilinadi" : "Revisions Recommended";
  } else {
    scoreBox.className = "p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 flex items-center justify-between";
    scoreText.className = "text-2xl font-black mt-0.5 text-emerald-400";
    scoreText.textContent = isUz ? `XAVFSIZ (${audit.score}/100)` : `SAFE (${audit.score}/100)`;
    scoreBadge.className = "px-3 py-1.5 rounded-xl font-bold text-xs uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30";
    scoreBadge.textContent = isUz ? "Jiddiy Xavf Topilmadi" : "Standard Safeguards";
  }

  // Render individual clauses
  if (audit.rules.length === 0) {
    clausesContainer.innerHTML = `
      <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs">
        ${isUz ? "Ushbu shartnoma matnida ochiq noqonuniy yoki bir tomonlama xavfli bandlar aniqlanmadi. Standart shartnoma intizomiga mos keladi." : "No openly unlawful or unilateral trap clauses detected in the provided excerpt."}
      </div>
    `;
    return;
  }

  clausesContainer.innerHTML = audit.rules.map(rule => {
    const isHigh = rule.severity === 'high';
    const borderCol = isHigh ? 'border-rose-500/30' : 'border-amber-500/30';
    const tagBg = isHigh ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20';

    return `
      <div class="p-4 rounded-2xl bg-slate-900/90 border ${borderCol} space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-sm text-white flex items-center gap-2">
            <i data-lucide="${isHigh ? 'alert-octagon' : 'alert-triangle'}" class="w-4 h-4 ${isHigh ? 'text-rose-400' : 'text-amber-400'}"></i>
            ${isUz ? rule.titleUz : rule.titleEn}
          </span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full border ${tagBg} uppercase tracking-wider">
            ${isHigh ? (isUz ? 'Noqonuniy' : 'Unlawful') : (isUz ? 'Shubhali' : 'Dubious')}
          </span>
        </div>
        <p class="text-xs text-slate-300 leading-relaxed">
          ${isUz ? rule.descUz : rule.descEn}
        </p>
        <div class="pt-2 border-t border-slate-800/80 flex items-start gap-1.5 text-xs text-blue-300">
          <i data-lucide="wrench" class="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5"></i>
          <span><strong>${isUz ? 'Qanday to‘g‘rilash kerak:' : 'Renegotiation remedy:'}</strong> ${isUz ? rule.remedyUz : rule.remedyEn}</span>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

// ==================== CIVIC POLICY HUB ENGINE ====================
function renderLaws(category = 'all') {
  const container = document.getElementById('laws-container');
  if (!container) return;

  const isUz = state.lang === 'uz';
  const list = category === 'all' 
    ? mockKnowledge.laws 
    : mockKnowledge.laws.filter(l => l.category === category);

  container.innerHTML = list.map(item => {
    return `
      <div class="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col justify-between space-y-4">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              ${item.tag}
            </span>
            <span class="text-[11px] text-slate-500 font-mono">${item.date}</span>
          </div>
          <h4 class="text-base font-bold text-white leading-snug">
            ${isUz ? item.titleUz : item.titleEn}
          </h4>
          <p class="text-xs text-slate-300 leading-relaxed">
            ${isUz ? item.summaryUz : item.summaryEn}
          </p>
        </div>

        <div class="pt-4 border-t border-slate-800/80 space-y-2">
          <div class="text-[11px] text-slate-400">
            <strong class="text-slate-300">${isUz ? "Kimga ta'siri bor:" : "Impact target:"}</strong> ${isUz ? item.whoUz : item.whoEn}
          </div>
          <a href="${item.link}" target="_blank" class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors pt-1">
            <span>${isUz ? "Rasmiy lex.uz hujjati" : "Official lex.uz decree"}</span>
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) lucide.createIcons();
}

function filterLaws(cat) {
  document.querySelectorAll('.law-filter-btn').forEach(b => {
    if (b.dataset.filter === cat) {
      b.className = "px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-medium law-filter-btn";
    } else {
      b.className = "px-2.5 py-1 rounded-lg text-slate-400 hover:text-white font-medium law-filter-btn";
    }
  });
  renderLaws(cat);
}

// ==================== CONSTITUTION SEARCH & BROWSER ====================
function normalizeUzText(str) {
  if (!str) return '';
  const map = {
    'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'j','з':'z',
    'и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r',
    'с':'s','т':'t','у':'u','ф':'f','х':'x','ц':'ts','ч':'ch','ш':'sh','щ':'sh',
    'ъ':"'",'ы':'i','ь':'','э':'e','ю':'yu','я':'ya','ў':"o'",'қ':'q','ғ':"g'",'ҳ':'h'
  };
  let out = '';
  for (const ch of str.toLowerCase()) {
    out += map[ch] !== undefined ? map[ch] : ch;
  }
  return out
    .replace(/[‘’`ʻʼ]/g, "'")
    .replace(/o'/g, "o'")
    .replace(/g'/g, "g'");
}

function searchConstitution(query, limit = 20) {
  if (typeof CONSTITUTION_DATA === 'undefined') return [];
  const norm = normalizeUzText(query).trim();
  if (!norm) return CONSTITUTION_DATA.slice(0, limit);

  // Check for explicit article number (e.g. "25", "25-modda", "modda 25", "Article 25", "art 25")
  const numMatch = norm.match(/^(\d{1,3})$/) || norm.match(/\b(\d{1,3})\s*-?\s*(?:modda|article|art)\b/) || norm.match(/\b(?:modda|article|art\.?)\s*(\d{1,3})\b/);
  if (numMatch) {
    const num = parseInt(numMatch[1] || numMatch[2], 10);
    const exact = CONSTITUTION_DATA.filter(item => item.number === num);
    if (exact.length > 0) return exact;
  }

  const stopWords = new Set(['va','yoki','uchun','bilan','haqida','nima','qanday','qaysi','kim','bu','shu','ozi','oz','the','and','for','what','how','in','of','is']);
  const tokens = norm
    .split(/[^a-z0-9']+/)
    .filter(t => t.length >= 2 && !stopWords.has(t));

  if (tokens.length === 0) return [];

  const scored = [];
  for (const item of CONSTITUTION_DATA) {
    const titleNorm = normalizeUzText(item.title);
    const chapterNorm = normalizeUzText(item.chapter);
    const sectionNorm = normalizeUzText(item.section);
    const textNorm = normalizeUzText(item.text);

    let score = 0;
    for (const tok of tokens) {
      if (titleNorm.includes(tok)) score += 10;
      if (chapterNorm.includes(tok)) score += 6;
      if (sectionNorm.includes(tok)) score += 3;
      if (textNorm.includes(tok)) score += 4;
    }
    if (score > 0) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.number - b.item.number);
  return scored.slice(0, limit).map(s => s.item);
}

const CONSTITUTION_EN_SUMMARIES = {
  0: "Preamble: Declares the people of Uzbekistan's commitment to human rights, democracy, social justice, national and universal values, and a humane democratic state.",
  1: "Uzbekistan is a sovereign, democratic, legal, social, and secular state with a unified republic structure.",
  2: "The state expresses the will of the people and serves their interests; state bodies and officials are accountable to society and citizens.",
  7: "The people are the sole source of state power. State power is exercised exclusively in the interests of the people by bodies authorized by the Constitution.",
  13: "Democracy in Uzbekistan is based on universal human principles, recognizing the individual, their life, freedom, honor, and dignity as the highest value.",
  18: "All citizens of the Republic of Uzbekistan have equal rights and freedoms and are equal before the law without discrimination.",
  19: "Human rights and freedoms are inalienable and belong to everyone from birth; Uzbekistan guarantees equal rights to citizens and foreign nationals per international law.",
  20: "Human rights and freedoms apply directly. Any ambiguities in legislation that cannot be resolved are interpreted in favor of the individual.",
  21: "Every person has the right to free development of their personality; exercising rights must not violate the rights and freedoms of others.",
  24: "The right to life is an inalienable right of every person. Capital punishment is prohibited in the Republic of Uzbekistan.",
  25: "Everyone has the right to freedom and personal inviolability. No one may be arrested or detained except on lawful grounds; detention without a court order cannot exceed 48 hours, and Miranda rights apply upon detention.",
  26: "The honor and dignity of every person are inviolable; no one may be subjected to torture, violence, or cruel and degrading treatment.",
  27: "Every person accused of a crime is presumed innocent until proven guilty by a final court verdict (presumption of innocence).",
  29: "Everyone has the right to freedom of thought, speech, and conviction, and the right to seek, receive, and disseminate information.",
  31: "Everyone has the right to privacy, personal and family secrecy, protection of honor and dignity, and protection of personal data.",
  32: "Everyone legally staying in Uzbekistan has the right to freedom of movement and free choice of residence.",
  36: "Citizens of Uzbekistan have the right to participate in managing state and public affairs directly or through representatives.",
  41: "Everyone has the right to property; private property is inviolable and protected by the state. Deprivation of property is only allowed by court decision with prior fair compensation.",
  42: "Everyone has the right to decent work, free choice of profession, safe working conditions, and fair pay. Forced labor is prohibited.",
  46: "Everyone has the right to social security in old age, disability, loss of breadwinner, and unemployment.",
  47: "Everyone has the right to housing; no one may be deprived of their home except by court order and with prior equivalent compensation.",
  50: "Everyone has the right to education; the state guarantees free general secondary education.",
  54: "Everyone is guaranteed judicial protection of their rights and freedoms, and the right to appeal unlawful acts of state bodies to court.",
  58: "Women and men have equal rights; the state guarantees equal opportunities in public, political, economic, and social life.",
  65: "The economy is based on diverse forms of ownership; the state guarantees freedom of economic activity and entrepreneurship.",
  76: "The family is the fundamental unit of society and is under the protection of society and the state.",
  94: "Defines the joint powers of the Legislative Chamber and Senate of the Oliy Majlis (adopting/amending the Constitution and laws, approving the State Budget, calling referendums, and parliamentary oversight).",
  109: "Establishes the status and powers of the President of the Republic of Uzbekistan as Head of State.",
  130: "Justice in the Republic of Uzbekistan is administered exclusively by the courts.",
  154: "Amendments to the Constitution may be adopted by the Oliy Majlis or by national referendum.",
  155: "Specifies the procedure for constitutional amendments and protecting fundamental constitutional principles."
};

function translateConstSectionEn(section) {
  if (!section) return "Constitution of the Republic of Uzbekistan";
  const s = section.toUpperCase();
  if (s.includes("BIRINCHI")) return "Section I. Fundamental Principles (Art. 1–18)";
  if (s.includes("IKKINCHI")) return "Section II. Basic Human and Civil Rights, Freedoms and Duties (Art. 19–64)";
  if (s.includes("UCHINCHI")) return "Section III. Society and the Individual (Art. 65–82)";
  if (s.includes("TO‘RTINCHI") || s.includes("TORTINCHI")) return "Section IV. Administrative-Territorial Structure (Art. 83–90)";
  if (s.includes("BESHINCHI")) return "Section V. Organization of State Power (Art. 91–153)";
  if (s.includes("OLTINCHI")) return "Section VI. Procedure for Amending the Constitution & Transitional Provisions";
  return "Constitution of the Republic of Uzbekistan";
}

function formatConstitutionAdvisorReply(items, isUz) {
  const header = isUz
    ? `### 🏛️ O‘zbekiston Respublikasi Konstitutsiyasi bo‘yicha topilgan moddalar:\n\n`
    : `### 🏛️ Matching Articles from the Constitution of the Republic of Uzbekistan:\n\n`;

  const body = items.map(item => {
    if (isUz) {
      return `**${item.title}** *(${item.chapter})*\n${item.text}`;
    }
    const enTitle = item.number === 0 ? "Preamble" : `Article ${item.number}`;
    const enSection = translateConstSectionEn(item.section);
    const enSummary = CONSTITUTION_EN_SUMMARIES[item.number]
      || `This article is part of **${enSection}** of the Constitution of the Republic of Uzbekistan. Constitutional norms have supreme direct legal force across the country, and official text is maintained on lex.uz.`;
    return `**${enTitle}** *(${enSection})*\n${enSummary}`;
  }).join('\n\n');

  const footer = isUz
    ? `\n\n*Barcha 155 ta moddani ko‘rish va qidirish uchun yuqoridagi **"Konstitutsiya"** bo‘limiga o‘tishingiz mumkin.*`
    : `\n\n*You can browse and search all 155 articles in the **"Constitution"** tab above.*`;

  return header + body + footer;
}

function renderConstitution() {
  const container = document.getElementById('constitution-container');
  const countBadge = document.getElementById('const-count-badge');
  if (!container || typeof CONSTITUTION_DATA === 'undefined') return;

  const query = (document.getElementById('const-search-input')?.value || '').trim();
  const sectionFilter = document.getElementById('const-section-filter')?.value || 'all';

  let list = query ? searchConstitution(query, 200) : CONSTITUTION_DATA;
  if (sectionFilter !== 'all') {
    const filterNorm = normalizeUzText(sectionFilter);
    list = list.filter(item => normalizeUzText(item.section).includes(filterNorm));
  }

  if (countBadge) {
    countBadge.textContent = `Topildi: ${list.length} ta`;
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="glass-card rounded-2xl p-8 border border-slate-800 text-center text-sm text-slate-400">
        So‘rovingiz bo‘yicha Konstitutsiya moddasi topilmadi. Boshqa kalit so‘z yoki modda raqamini (1–155) kiriting.
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(item => `
    <div class="glass-card rounded-2xl p-5 border border-slate-800 space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-sm font-bold text-blue-400">${escapeHtml(item.title)}</span>
        <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
          ${escapeHtml(item.chapter)}
        </span>
      </div>
      <div class="text-[11px] text-slate-500 uppercase tracking-wide">${escapeHtml(item.section)}</div>
      <p class="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line">${escapeHtml(item.text)}</p>
    </div>
  `).join('');
}

// ==================== GEMINI API INTEGRATION ====================
async function callGeminiApi(prompt) {
  const apiKey = state.apiKey;
  if (!apiKey) throw new Error("API kalit kiritilmagan");

  const systemInstruction = `You are LegalMind, an authoritative AI legal advisor specializing in Uzbekistan Law (Labor Code, Civil Code, Family Code, Tax Code, and Lex.uz statutes) and comparative international contract standards. 
Provide clear, actionable, structured legal guidance with exact article citations (moddalar). If answering in Uzbek, use professional yet accessible language. If answering in English, assist expatriates, international students, and founders navigating Uzbek regulations. Always maintain an objective, empowering legal tone.`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: `${systemInstruction}\n\nUser Question:\n${prompt}` }]
      }]
    })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData.error?.message || `API error code: ${response.status}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  return text || "Javob generatsiya qilishda xatolik yuz berdi.";
}

// ==================== SETTINGS MODAL ====================
function toggleSettingsModal(open) {
  const modal = document.getElementById('settings-modal');
  if (!modal) return;
  if (open) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    const input = document.getElementById('input-api-key');
    if (input) input.value = state.apiKey;
  } else {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function saveApiKey() {
  const input = document.getElementById('input-api-key');
  const val = input ? input.value.trim() : '';
  state.apiKey = val;
  safeStorageSet('legalmind_api_key', val);
  updateApiStatusIndicator();
  toggleSettingsModal(false);
  alert(state.lang === 'uz' ? 'API sozlamalari saqlandi!' : 'API settings saved successfully!');
}

function clearApiKey() {
  state.apiKey = '';
  safeStorageRemove('legalmind_api_key');
  const input = document.getElementById('input-api-key');
  if (input) input.value = '';
  updateApiStatusIndicator();
  alert(state.lang === 'uz' ? 'API kalit tozalandi. Demo rejim faollashtirildi.' : 'API key cleared. Switched to Demo Mode.');
}

function updateApiStatusIndicator() {
  const tag = document.getElementById('api-status-tag');
  if (!tag) return;
  const isUz = state.lang === 'uz';
  if (state.apiKey) {
    tag.textContent = isUz ? '🟢 Jonli Gemini API' : '🟢 Live Gemini API';
    tag.className = 'text-emerald-400 font-semibold';
  } else {
    tag.textContent = isUz ? '🔵 Demo AI Rejimi' : '🔵 Demo AI Mode';
    tag.className = 'text-blue-400 font-medium';
  }
}

// ==================== UTILITIES ====================
function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function formatLegalText(txt) {
  let s = escapeHtml(txt);
  // Format Headers
  s = s.replace(/### (.*?)\n/g, '<h4 class="font-bold text-white text-base mt-2 mb-1">$1</h4>');
  // Format Bold
  s = s.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
  // Format bullet points
  s = s.replace(/\* (.*?)\n/g, '<div class="flex items-start gap-1.5 my-1"><span class="text-blue-400">•</span><span>$1</span></div>');
  // Linebreaks
  s = s.replace(/\n\n/g, '<br>');
  return s;
}

function removeElement(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function copyToClipboard(btn) {
  const parent = btn.closest('.p-4');
  if (!parent) return;
  const text = parent.innerText;
  navigator.clipboard.writeText(text).then(() => {
    const original = btn.innerHTML;
    btn.innerHTML = `<i data-lucide="check" class="w-3 h-3 text-emerald-400"></i> Nusxalandi!`;
    if (window.lucide) lucide.createIcons();
    setTimeout(() => {
      btn.innerHTML = original;
      if (window.lucide) lucide.createIcons();
    }, 2000);
  });
}

// ==================== 5-STAR RATING & REVIEWS ENGINE ====================
const DEFAULT_REVIEWS = [];

function getStoredReviews() {
  try {
    const raw = safeStorageGet('legalmind_reviews_v1');
    if (!raw) return DEFAULT_REVIEWS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_REVIEWS;
  } catch (e) {
    return DEFAULT_REVIEWS;
  }
}

function setFormStars(n) {
  state.selectedReviewStars = n;
  const stars = document.querySelectorAll('#star-rating-selector .star-item');
  stars.forEach((btn, idx) => {
    if (idx < n) {
      btn.classList.add('text-amber-400');
      btn.classList.remove('text-slate-600');
    } else {
      btn.classList.remove('text-amber-400');
      btn.classList.add('text-slate-600');
    }
  });
}

function handleReviewSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const nameEl = document.getElementById('rev-name');
  const roleEl = document.getElementById('rev-role');
  const commentEl = document.getElementById('rev-comment');
  if (!nameEl || !commentEl) return;

  const name = nameEl.value.trim();
  const role = (roleEl ? roleEl.value.trim() : '') || (state.lang === 'uz' ? 'Foydalanuvchi' : 'User');
  const comment = commentEl.value.trim();
  if (!name || !comment) return;

  const reviews = getStoredReviews();
  reviews.unshift({
    name,
    role,
    stars: state.selectedReviewStars || 5,
    comment,
    date: state.lang === 'uz' ? 'Hozirgina' : 'Just now'
  });
  safeStorageSet('legalmind_reviews_v1', JSON.stringify(reviews));

  nameEl.value = '';
  if (roleEl) roleEl.value = '';
  commentEl.value = '';
  setFormStars(5);
  renderReviewsFeed();
}

function renderReviewsFeed() {
  const container = document.getElementById('reviews-feed-container');
  if (!container) return;
  const reviews = getStoredReviews();
  const t = translations[state.lang] || translations.uz;

  const avgBadge = document.getElementById('reviews-avg-badge');
  if (avgBadge) {
    if (reviews.length > 0) {
      const avg = (reviews.reduce((sum, r) => sum + (r.stars || 5), 0) / reviews.length).toFixed(1);
      avgBadge.textContent = `${avg} / 5.0 (${reviews.length})`;
    } else {
      avgBadge.textContent = `0.0 / 5.0 (0)`;
    }
  }

  if (reviews.length === 0) {
    container.innerHTML = `<div class="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 text-slate-400 text-xs">${escapeHtml(t.emptyReviews)}</div>`;
    return;
  }

  container.innerHTML = reviews.map(r => {
    const count = Math.max(1, Math.min(5, r.stars || 5));
    const starsStr = '★'.repeat(count) + '☆'.repeat(5 - count);
    return `
      <div class="glass-card rounded-2xl p-5 border border-slate-800 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div>
            <div class="font-bold text-white text-sm">${escapeHtml(r.name)}</div>
            <div class="text-[11px] text-slate-400">${escapeHtml(r.role)} • ${escapeHtml(r.date)}</div>
          </div>
          <div class="text-amber-400 text-sm tracking-wider">${starsStr}</div>
        </div>
        <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${escapeHtml(r.comment)}</p>
      </div>
    `;
  }).join('');
}

// ==================== VISITORS COUNTER ====================
function trackVisitorCount() {
  let count = parseInt(safeStorageGet('legalmind_real_visits_v1') || '0', 10);
  if (isNaN(count) || count < 0) count = 0;
  count += 1;
  safeStorageSet('legalmind_real_visits_v1', String(count));

  const badgeEl = document.getElementById('live-visitors-badge');
  const footerEl = document.getElementById('footer-visitor-count');
  if (badgeEl) badgeEl.textContent = count.toLocaleString();
  if (footerEl) footerEl.textContent = count.toLocaleString();
}
