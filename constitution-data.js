/**
 * O'zbekiston Respublikasi Konstitutsiyasi (Yangi tahrir)
 * To'liq matn: Muqaddima, 1–155-moddalar va Konstitutsiyaviy qonunning 2–11-moddalari
 */
const CONSTITUTION_DATA = [
  {
    id: "muqaddima",
    number: 0,
    title: "Muqaddima (Kirish)",
    section: "O‘ZBEKISTON RESPUBLIKASI KONSTITUTSIYASI",
    chapter: "Muqaddima",
    text: `1-modda (Konstitutsiyaviy qonun loyihasi). 1992-yil 8-dekabrda o‘n ikkinchi chaqiriq O‘zbekiston Respublikasi Oliy Kengashining o‘n birinchi sessiyasida qabul qilingan O‘zbekiston Respublikasining Konstitutsiyasiga o‘zgartirish va qo‘shimchalar kiritilib, uning yangi tahriri tasdiqlansin:

Biz, O‘zbekistonning yagona xalqi,
inson huquq va эркинликларига (erkinliklariga), milliy va umuminsoniy qadriyatlarga, davlat suvereniteti prinsiplariga sodiqligimizni tantanali ravishda e'lon qilib,
demokratiya, erkinlik va tenglik, ijtimoiy adolat va birdamlik g‘oyalariga sadoqatimizni namoyon qilib,
inson, uning hayoti, erkinligi, sha'ni va qadr-qimmati oliy qadriyat hisoblanadigan insonparvar demokratik davlatni, ochiq va adolatli jamiyatni барпо (barpo) etish borasida hozirgi va kelajak авлодлар (avlodlar) oldidagi yuksak mas'uliyatimizni anglagan holda,
davlatchiligimiz rivojining uch ming yildan ziyod tarixiy tajribasiga, shuningdek jahon sivilizatsiyasiga beqiyos hissa qo‘shgan buyuk ajdodlarimizning ilmiy, madaniy va ma'naviy merosiga tayanib,
mamlakatimizning bebaho tabiiy boyliklarini ko‘paytirishga hamda hozirgi va kelajak avlodlar uchun asrab-avaylashga hamda atrof-muhit musaffoligini saqlashga astoydil ahd qilib,
xalqaro huquqning umume'tirof etilgan prinsip va normalariga asoslangan holda,
O‘zbekistonning jahon hamjamiyati, eng avvalo, qo‘shni davlatlar bilan do‘stona munosabatlarini hamkorlik, o‘zaro qo‘llab-quvvatlash, tinchlik va totuvlik асосида (asosida) mustahkamlash hamda rivojlantirishga intilib,
fuqarolarning munosib hayot kechirishini, millatlararo va konfessiyalararo totuvlikni, ko‘p millatli jonajon O‘zbekistonimizning farovonligini va gullab-yashnashini ta'minlashni maqsad qilgan holda,
ushbu Konstitutsiyani qabul qilamiz va e'lon qilamiz.`
  },
  {
    id: "m-1",
    number: 1,
    title: "1-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "I bob. Davlat suvereniteti",
    text: `O‘zbekiston – boshqaruvning respublika shakliga ega bo‘lgan suveren, demokratik, huquqiy, ijtimoiy va dunyoviy davlat.
Davlatning «O‘zbekiston Respublikasi» va «O‘zbekiston» degan nomlari bir ma'noni anglatadi.`
  },
  {
    id: "m-2",
    number: 2,
    title: "2-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "I bob. Davlat suvereniteti",
    text: `Davlat xalq irodasini ifoda etib, uning manfaatlariga xizmat qiladi. Davlat organlari va mansabdor shaxslar jamiyat va fuqarolar oldida mas'uldirlar.`
  },
  {
    id: "m-3",
    number: 3,
    title: "3-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "I bob. Davlat suvereniteti",
    text: `O‘zbekiston Respublikasi o‘zining milliy-davlat va ma'muriy-hududiy tuzilishini, davlat hokimiyati organlarining tizimini belgilaydi, ichki va tashqi siyosatini amalga oshiradi.
O‘zbekistonning davlat chegarasi va hududi daxlsiz va bo‘linmasdir.`
  },
  {
    id: "m-4",
    number: 4,
    title: "4-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "I bob. Davlat suvereniteti",
    text: `O‘zbekiston Respublikasining davlat tili o‘zbek tilidir.
O‘zbekiston Respublikasi o‘z hududida istiqomat qiluvchi millat va elatlarning tillari, urf-odatlari va an'analari hurmat qilinishini ta'minlaydi, ularning rivojlanishi uchun sharoit yaratadi.`
  },
  {
    id: "m-5",
    number: 5,
    title: "5-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "I bob. Davlat suvereniteti",
    text: `O‘zbekiston Respublikasi qонун (qonun) bilan tasdiqlanadigan o‘z davlat ramzlari – bayrog‘i, gerbi va madhiyasiga ega.
Davlat ramzlari davlat himoyasidadir.`
  },
  {
    id: "m-6",
    number: 6,
    title: "6-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "I bob. Davlat suvereniteti",
    text: `O‘zbekiston Respublikasining poytaxti – Toshkent shahri.`
  },
  {
    id: "m-7",
    number: 7,
    title: "7-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "II bob. Xalq hokimiyatchiligi",
    text: `Xalq davlat hokimiyatining birdan-bir manbaidir.
O‘zbekiston Respublikasida davlat hokimiyati xalq manfaatlarini ko‘zlab va O‘zbekiston Respublikasi Konstitutsiyasi hamda uning asosida qabul qilingan qonunlar vakolat bergan органлар (organlar) tomonidangina amalga oshiriladi.
Konstitutsiyada nazarda tutilmagan tartibda davlat hokimiyati vakolatlarini o‘zlashtirish, hokimiyat organlari faoliyatini to‘xtatib qo‘yish yoki tugatish, hokimiyatning yangi va muvoziy tarkiblarini tuzish Konstitutsiyaga xilof hisoblanadi va qonunga binoan javobgarlikka tortishga asos bo‘ladi.`
  },
  {
    id: "m-8",
    number: 8,
    title: "8-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "II bob. Xalq hokimiyatchiligi",
    text: `O‘zbekiston xalqini millatidan qat'i nazar, O‘zbekiston Respublikasining fuqarolari tashkil etadi.`
  },
  {
    id: "m-9",
    number: 9,
    title: "9-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "II bob. Xalq hokimiyatchiligi",
    text: `Jamiyat va davlat hayotining eng muhim masalalari xalq muhokamasiga taqdim etiladi, umumxalq ovoziga – referendumga qo‘yiladi.
O‘zbekiston Respublikasida referendum o‘tkazish tartibi qonun bilan belgilanadi.`
  },
  {
    id: "m-10",
    number: 10,
    title: "10-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "II bob. Xalq hokimiyatchiligi",
    text: `O‘zbekiston xalqi nomidan faqat u saylagan O‘zbekiston Respublikasi Oliy Majlisi va Prezidenti ish olib borishi mumkin.
Jamiyatning biron-bir qismi, siyosiy partiya, jamoat birlashmasi, ijtimoiy harakat yoki alohida shaxs O‘zbekiston xalqi nomidan ish olib borishga haqli emas.`
  },
  {
    id: "m-11",
    number: 11,
    title: "11-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "II bob. Xalq hokimiyatchiligi",
    text: `O‘zbekiston Respublikasi davlat hokimiyatining tizimi – hokimiyatning qonun chiqaruvchi, ijro etuvchi va sud hokimiyatiga bo‘linishi prinsipiga asoslanadi.`
  },
  {
    id: "m-12",
    number: 12,
    title: "12-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "II bob. Xalq hokimiyatchiligi",
    text: `O‘zbekiston Respublikasida ijtimoiy hayot siyosiy institutlar, mafkuralar va fikrlarning xilma-xilligi asosida rivojlanadi.
Hech qaysi mafkura davlat mafkurasi sifatida o‘rnatilishi mumkin emas.`
  },
  {
    id: "m-13",
    number: 13,
    title: "13-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "II bob. Xalq hokimiyatchiligi",
    text: `O‘zbekiston Respublikasida demokratiya umuminsoniy prinsiplarga asoslanadi, ularga ko‘ra inson, uning hayoti, erkinligi, sha'ni, qadr-qimmati va boshqa ajralmas huquqlari oliy qadriyat hisoblanadi.
Demokratik huquq va erkinliklar Konstitutsiya va qonunlar bilan himoya qilinadi.`
  },
  {
    id: "m-14",
    number: 14,
    title: "14-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "II bob. Xalq hokimiyatchiligi",
    text: `Davlat o‘z faoliyatini inson farovonligini va jamiyatning barqaror rivojlanishini ta'minlash maqsadida qonuniylik, ijtimoiy adolat va birdamlik prinsiplari asosida amalga oshiradi.`
  },
  {
    id: "m-15",
    number: 15,
    title: "15-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "III bob. Konstitutsiya va qonunning ustunligi",
    text: `O‘zbekiston Respublikasida O‘zbekiston Respublikasi Konstitutsiyasi va qonunlarining ustunligi so‘zsiz tan olinadi.
O‘zbekiston Respublikasi Konstitutsiyasi mamlakatning butun hududida oliy yuridik kuchga ega, to‘g‘ridan-to‘g‘ri amal qiladi va yagona huquqiy makonning asosini tashkil etadi.
O‘zbekiston Respublikasining xalqaro shartnomalari xalqaro huquqning umume'tirof etilgan prinsip va normalari bilan bir qatorda O‘zbekiston Respublikasi huquqiy tizimining tarkibiy qismidir.
Agar O‘zbekiston Respublikasining xalqaro shartnomasida O‘zbekiston Respublikasining qonunida nazarda tutilganidan boshqacha qoidalar belgilangan bo‘lsa, O‘zbekiston Respublikasining xalqaro shartnomasi qoidalari qo‘llaniladi.
Davlat va uning organlari, boshqa tashkilotlar, mansabdor shaxslar, fuqarolik jamiyati institutlari hamda fuqarolar Konstitutsiya va qonunlarga muvofiq ish yuritadilar.`
  },
  {
    id: "m-16",
    number: 16,
    title: "16-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "III bob. Konstitutsiya va qonunning ustunligi",
    text: `Ushbu Konstitutsiyaning birorta qoidasi O‘zbekiston Respublikasining huquq va manfaatlariga, ushbu Konstitutsiyaning birinchi bo‘limida nazarda tutilgan asosiy prinsip va normalarga zarar yetkazadigan tarzda talqin etilishi mumkin emas.
O‘zbekiston Respublikasining qonunlari va boshqa normativ-huquqiy hujjatlari O‘zbekiston Respublikasining Konstitutsiyasi asosida va uni ijro etish yuzasidan qabul qilinadi. Birorta qonun yoki boshqa normativ-huquqiy hujjat Konstitutsiyaning prinsip va normalariga zid bo‘lishi mumkin emas.`
  },
  {
    id: "m-17",
    number: 17,
    title: "17-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "IV bob. Tashqi siyosat",
    text: `O‘zbekiston Respublikasi xalqaro munosabatlarning to‘la huquqli subyektidir.
O‘zbekistonning tashqi siyosati davlatlarning suveren tengligi, kuch ishlatmaslik yoki kuch bilan tahdid qilmaslik, chegaralarning buzilmasligi, davlatlarning hududiy yaxlitligi, nizolarni tinch yo‘l bilan hal etish, boshqa davlatlarning ichki ishlariga aralashmaslik prinsiplariga hamda xalqaro huquqning umume'tirof etilgan boshqa prinsip va normalariga asoslanadi.`
  },
  {
    id: "m-18",
    number: 18,
    title: "18-modda",
    section: "BIRINCHI BO‘LIM. ASOSIY PRINTSIPLAR",
    chapter: "IV bob. Tashqi siyosat",
    text: `O‘zbekiston Respublikasi davlatlar va xalqaro tashkilotlar bilan ikki va ko‘p tomonlama munosabatlarni har taraflama rivojlantirishga qaratilgan tinchliksevar tashqi siyosatni amalga oshiradi.
O‘zbekiston Respublikasi davlatning, xalqning oliy manfaatlaridan, uning farovonligi va xavfsizligidan kelib chiqqan holda ittifoqlar tuzishi, hamdo‘stliklarga va boshqa davlatlararo tuzilmalarga kirishi hamda ulardan chiqishi mumkin.`
  },
  {
    id: "m-19",
    number: 19,
    title: "19-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "V bob. Umumiy qoidalar",
    text: `O‘zbekiston Respublikasida insonning huquq va erkinliklari xalqaro huquqning umume'tirof etilgan normalariga binoan hamda ushbu Konstitutsiyaga muvofiq e'tirof etiladi va kafolatlanadi. Inson huquq va erkinliklari har kimga tug‘ilganidan boshlab tegishli bo‘ladi.
O‘zbekiston Respublikasida barcha fuqarolar bir xil huquq va erkinliklarga ega bo‘lib, jinsi, irqi, millati, tili, dini, e'tiqodi, ijtimoiy kelib chiqishi, ijtimoiy mavqeidan qat'i nazar, qonun oldida tengdirlar.
Imtiyozlar faqat qonunga muvofiq belgilanadi va ijtimoiy adolat prinsiplariga mos bo‘lishi shart.`
  },
  {
    id: "m-20",
    number: 20,
    title: "20-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "V bob. Umumiy qoidalar",
    text: `O‘zbekiston Respublikasi fuqarosi va davlat bir-biriga nisbatan o‘zaro huquq va majburiyatlar bilan bog‘liqdir.
Insonning Konstitutsiya va qonunlarda mustahkamlab qo‘yilgan huquq va erkinliklari daxlsizdir hamda ulardan sud qarorisiz mahrum etishga yoki ularni cheklab qo‘yishga hech kim haqli emas.
Insonning huquq va erkinliklari bevosita amal qiladi. Insonning huquq va erkinliklari qonunlarning, davlat organlari, fuqarolarning o‘zini o‘zi boshqarish organlari, ularning mansabdor shaxslari faoliyatining mohiyati va mazmunini belgilaydi.
Davlat organlari tomonidan insonga nisbatan qo‘llaniladigan huquqiy ta'sir choralari mutanosiblik prinsipiga asoslanishi va qonunlarda nazarda tutilgan maqsadlarga erishish uchun yetarli bo‘lishi kerak.
Inson bilan davlat organlarining o‘zaro munosabatlarida yuzaga keladigan qonunchilikdagi barcha ziddiyatlar va noaniqliklar inson foydasiga talqin etiladi.`
  },
  {
    id: "m-21",
    number: 21,
    title: "21-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "V bob. Umumiy qoidalar",
    text: `Har bir inson o‘z shaxsini erkin kamol toptirish huquqiga ega. Hech kimga uning roziligisiz qonunchilikda belgilanmagan majburiyat yuklatilishi mumkin emas.
Inson o‘z huquq va erkinliklarini amalga oshirishda boshqa shaxslarning, jamiyat hamda davlatning huquqlari, erkinliklari va qonuniy manfaatlariga putur yetkazmasligi shart.
Insonning huquq va erkinliklari faqat qonunga muvofiq va faqat konstitutsiyaviy tuzumni, aholining sog‘lig‘ini, ijtimoiy axloqni, boshqa shaxslarning huquq va erkinliklarini himoya qilish, jamoat xavfsizligini hamda jamoat tartibini ta'minlash maqsadida zarur bo‘lgan doirada cheklanishi mumkin.`
  },
  {
    id: "m-22",
    number: 22,
    title: "22-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VI bob. Fuqarolik",
    text: `O‘zbekiston Respublikasining butun hududida yagona fuqarolik o‘rnatiladi.
O‘zbekiston Respublikasining fuqaroligi, unga qanday asoslarda ega bo‘lganlikdan qat'i nazar, hamma uchun tengdir.
Qoraqalpog‘iston Respublikasining fuqarosi ayni vaqtda O‘zbekiston Respublikasining fuqarosi hisoblanadi.
Fuqarolikka ega bo‘lish va uni yo‘qotish asoslari hamda tartibi qonun bilan belgilanadi.`
  },
  {
    id: "m-23",
    number: 23,
    title: "23-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VI bob. Fuqarolik",
    text: `O‘zbekiston Respublikasi o‘z hududida ham, uning tashqarisida ham o‘z fuqarolarini himoya qilish va ularga homiylik ko‘rsatishni kafolatlaydi.
O‘zbekiston Respublikasi fuqarosi O‘zbekistondan tashqariga majburiy chiqarib yuborilishi yoki boshqa davlatga berib yuborilishi mumkin emas.
Davlat xorijda yashayotgan vatandoshlar bilan aloqalarni saqlab qolish hamda rivojlantirish to‘g‘risida xalqaro huquq normalariga muvofiq g‘amxo‘rlik qiladi.`
  },
  {
    id: "m-24",
    number: 24,
    title: "24-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VI bob. Fuqarolik",
    text: `O‘zbekiston Respublikasi hududidagi chet el fuqarolarining va fuqaroligi bo‘lmagan shaxslarning huquq va erkinliklari xalqaro huquq normalariga muvofiq ta'minlanadi. Ular O‘zbekiston Respublikasining Konstitutsiyasi, qonunlari va xalqaro shartnomalari bilan belgilangan burchlarni ado etadilar.`
  },
  {
    id: "m-25",
    number: 25,
    title: "25-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    text: `Yashash huquqi har bir insonning ajralmas huquqidir va u qonun bilan muhofaza qilinadi. Inson hayotiga suiqasd qilish eng og‘ir jinoyatdir.
O‘zbekiston Respublikasida o‘lim jazosi taqiqlanadi.`
  },
  {
    id: "m-26",
    number: 26,
    title: "26-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    text: `Insonning sha'ni va qadr-qimmati daxlsizdir. Hech narsa ularni kamsitish uchun asos bo‘lishi mumkin emas.
Hech kim qiynoqqa solinishi, zo‘ravonlikka, boshqa shafqatsiz, g‘ayriinsoniy yoki inson qadr-qimmatini kamsituvchi muomalaga yoxud jazoga duchor etilishi mumkin emas.
Hech kimda uning roziligisiz tibbiy va ilmiy tajribalar o‘tkazilishi mumkin emas.`
  },
  {
    id: "m-27",
    number: 27,
    title: "27-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    text: `Har kim erkinlik va shaxsiy daxlsizlik huquqiga ega.
Hech kim qonunga asoslanmagan holda hibsga olinishi, ushlab turilishi, qamoqqa olinishi, qamoqda saqlanishi yoki uning ozodligi boshqacha tarzda cheklanishi mumkin emas.
Hibsga olishga, qamoqqa olishga va qamoqda saqlashga faqat sudning qaroriga ko‘ra yo‘l qo‘yiladi. Shaxs sudning qarorisiz qirq sakkiz soatdan ortiq muddat ushlab turilishi mumkin emas.
Shaxsni ushlash chog‘ida unga tushunarli tilda uning huquqlari va ushlab turilishi asoslari tushuntirilishi shart.`
  },
  {
    id: "m-28",
    number: 28,
    title: "28-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    text: `Jinoyat sodir etganlikda ayblanayotgan shaxs uning aybi qonunda nazarda tutilgan tartibda oshkora sud muhokamasi yo‘li bilan isbotlanmaguncha va sudning qonuniy kuchga kirgan hukmi bilan aniqlanmaguncha aybsiz deb hisoblanadi. Ayblanuvchiga o‘zini himoya qilish uchun barcha imkoniyatlar ta'minlanadi.
Aybdorlikka oid barcha shubhalar, agar ularni bartaraf etish imkoniyatlari tugagan bo‘lsa, gumon qilinuvchining, ayblanuvchining, sudlanuvchining yoki mahkumning foydasiga hal qilinishi kerak.
Gumon qilinuvchi, ayblanuvchi yoki sudlanuvchi o‘zining aybsizligini isbotlashi shart emas va istalgan vaqtda sukut saqlash huquqidan foydalanishi mumkin.
Hech kim o‘ziga va yaqin qarindoshlariga qarshi guvohlik berishga majbur emas.
Agar shaxsning o‘z aybini tan olganligi unga qarshi yagona dalil bo‘lsa, u aybdor deb topilishi yoki jazoga tortilishi mumkin emas.
Ozodlikdan mahrum etilgan shaxslar o‘ziga nisbatan insoniy muomalada bo‘linishi hamda inson shaxsiga xos bo‘lgan sha'ni va qadr-qimmati hurmat qilinishi huquqiga ega.
Shaxsning sudlanganligi va bundan kelib chiqadigan huquqiy oqibatlar uning qarindoshlari huquqlarini cheklash uchun asos bo‘lishi mumkin emas.`
  },
  {
    id: "m-29",
    number: 29,
    title: "29-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    text: `Har kimga malakali yuridik yordam olish huquqi kafolatlanadi. Qonunda nazarda tutilgan hollarda yuridik yordam davlat hisobidan ko‘rsatiladi.
Har bir shaxs jinoyat protsessining har qanday bosqichida, shaxs ushlanganida esa uning harakatlanish erkinligi huquqi amalda cheklangan paytdan e'tiboran o‘z tanloviga ko‘ra advokat yordamidan foydalanish huquqiga ega.
Gumon qilinuvchi, ayblanuvchi yoki sudlanuvchi ayblovning mohiyati va asoslari to‘g‘risida xabardor qilinish, unga qarshi yoki uning foydasiga guvohlik berayotgan shaxslarning so‘roq qilinishini talab etish, tarjimon yordamidan foydalanish huquqiga ega.
Qonunni buzgan holda olingan dalillardan odil sudlovni amalga oshirish chog‘ida foydalanishga yo‘l qo‘yilmaydi.
Jinoyat uchun hukm qilingan har kim qonunda belgilangan tartibda hukmning yuqori turuvchi sud tomonidan qayta ko‘rib chiqilishi huquqiga, shuningdek afv etish yoki jazoni yengillashtirish to‘g‘risida iltimos qilish huquqiga ega.
Huquqbuzarliklardan jabrlanganlarning huquqlari qonun bilan muhofaza qilinadi. Davlat jabrlanganlarga himoyalanishni va odil sudlovdan foydalanishni ta'minlaydi, ularga yetkazilgan zararning o‘rni qoplanishi uchun shart-sharoitlar yaratadi.`
  },
  {
    id: "m-30",
    number: 30,
    title: "30-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    text: `Hech kim rasmiy e'lon qilinmagan qonun asosida hukm qilinishi, jazoga tortilishi, mol-mulkidan yoki biron-bir huquqidan mahrum etilishi mumkin emas.
Hech kim ayni bir jinoyat uchun takroran hukm qilinishi mumkin emas.`
  },
  {
    id: "m-31",
    number: 31,
    title: "31-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    text: `Har bir inson shaxsiy hayotining daxlsizligi, shaxsiy va oilaviy sirga ega bo‘lish, o‘z sha'ni va qadr-qimmatini himoya qilish huquqiga ega.
Har kim yozishmalari, telefon orqali so‘zlashuvlari, pochta, elektron va boshqa xabarlari sir saqlanishi huquqiga ega. Ushbu huquqning cheklanishiga faqat qonunga muvofiq va sudning qaroriga asosan yo‘l qo‘yiladi.
Har kim o‘z shaxsiga doir ma'lumotlarning himoya qilinishi huquqiga, shuningdek noto‘g‘ri ma'lumotlarning tuzatilishini, o‘zi to‘g‘risida qonunga xilof yo‘l bilan to‘plangan yoki huquqiy asoslarga ega bo‘lmay qolgan ma'lumotlarning yo‘q qilinishini talab qilish huquqiga ega.
Har kim uy-joy daxlsizligi huquqiga ega.
Hech kim uy-joyga unda yashovchi shaxslarning xohishiga qarshi kirishi mumkin emas. Uy-joyga kirishga, shuningdek unda olib qo‘yishni va ko‘zdan kechirishni o‘tkazishga faqat qonunda nazarda tutilgan hollarda va tartibda yo‘l qo‘yiladi. Uy-joyda tintuv o‘tkazishga faqat qonunga muvofiq va sudning qaroriga asosan yo‘l qo‘yiladi.`
  },
  {
    id: "m-32",
    number: 32,
    title: "32-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    text: `Qonuniy asoslarda O‘zbekiston Respublikasi hududida bo‘lib turgan har kim mamlakat bo‘ylab erkin harakatlanish, turar va yashash joyini tanlash huquqiga ega, bundan qonunda belgilangan cheklovlar mustasno.
Har kim O‘zbekistondan tashqariga erkin chiqish huquqiga ega, bundan qonunda belgilangan cheklovlar mustasno. O‘zbekiston Respublikasi fuqarosi O‘zbekistonga to‘sqinliksiz qaytish huquqiga ega.`
  },
  {
    id: "m-33",
    number: 33,
    title: "33-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    text: `Har kim fikrlash, so‘z va e'tiqod erkinligi huquqiga ega.
Har kim istalgan axborotni izlash, olish va tarqatish huquqiga ega.
Davlat Internet jahon axborot tarmog‘idan foydalanishni ta'minlash uchun shart-sharoitlar yaratadi.
Axborotni izlash, olish va tarqatishga bo‘lgan huquqni cheklashga faqat qonunga muvofiq hamda faqat konstitutsiyaviy tuzumni, aholining sog‘lig‘ini, ijtimoiy axloqni, boshqa shaxslarning huquq va erkinliklarini himoya qilish, jamoat xavfsizligini hamda jamoat tartibini ta'minlash, shuningdek davlat sirlari yoki qonun bilan qo‘riqlanadigan boshqa sir oshkor etilishining oldini olish maqsadida zarur bo‘lgan doirada yo‘l qo‘yiladi.`
  },
  {
    id: "m-34",
    number: 34,
    title: "34-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    text: `Davlat organlari va tashkilotlari, fuqarolarning o‘zini o‘zi boshqarish organlari, ularning mansabdor shaxslari har kimga o‘z huquqlari hamda qonuniy manfaatlariga daxldor bo‘lgan hujjatlar, qarorlar va boshqa materiallar bilan tanishish imkoniyatini ta'minlashi shart.`
  },
  {
    id: "m-35",
    number: 35,
    title: "35-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VII bob. Shaxsiy huquq va erkinliklar",
    text: `Hamma uchun vijdon erkinligi kafolatlanadi. Har kim xohlagan dinga e'tiqod qilish yoki hech qaysi dinga e'tiqod qilmaslik huquqiga ega. Diniy qarashlarni majburan singdirishga yo‘l qo‘yilмайди (qo‘yilmaydi).`
  },
  {
    id: "m-36",
    number: 36,
    title: "36-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VIII bob. Siyosiy huquqlar",
    text: `O‘zbekiston Respublikasining fuqarolari jamiyat va davlat ishlarini boshqarishda bevosita hamda o‘z vakillari orqali ishtirok etish huquqiga ega. Bunday ishtirok etish o‘zini o‘zi boshqarish, referendumlar o‘tkazish va davlat organlarini demokratik tarzda shakllantirish, shuningdek davlat organlarining faoliyati ustidan jamoatchilik nazorati vositasida amalga oshiriladi.
Davlat organlarining faoliyati ustidan jamoatchilik nazoratini amalga oshirish tartibi qonun bilan belgilanadi.`
  },
  {
    id: "m-37",
    number: 37,
    title: "37-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VIII bob. Siyosiy huquqlar",
    text: `O‘zbekiston Respublikasining fuqarolari davlat xizmatiga kirishda teng huquqqa egadirlar.
Davlat xizmatini o‘tash bilan bog‘liq cheklovlar qonun bilan belgilanadi.`
  },
  {
    id: "m-38",
    number: 38,
    title: "38-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VIII bob. Siyosiy huquqlar",
    text: `Fuqarolar o‘z ijtimoiy faolliklarini O‘zbekiston Respublikasi qonunlariga muvofiq mitinglar, yig‘ilishlar va namoyishlar shaklida amalga oshirish huquqiga ega. Hokimiyat organlari faqat xavfsizlik nuqtai nazaridangina bunday tadbirlar o‘tkazilishini to‘xtatish yoki taqiqlash huquqiga ega.`
  },
  {
    id: "m-39",
    number: 39,
    title: "39-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VIII bob. Siyosiy huquqlar",
    text: `O‘zbekiston Respublikasi fuqarolari kasaba uyushmalariga, siyosiy partiyalarga va boshqa jamoat birlashmalariga uyushish, ommaviy harakatlarda ishtirok etish huquqiga egadirlar.
Siyosiy partiyalarda, jamoat birlashmalarida, ommaviy harakatlarda, shuningdek davlat hokimiyati vakillik organlarida ozchilikni tashkil etuvchi muxolifatchi shaxslarning huquqlari, erkinliklari va qadr-qimmatini hech kim kamsitishi mumkin emas.`
  },
  {
    id: "m-40",
    number: 40,
    title: "40-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "VIII bob. Siyosiy huquqlar",
    text: `Har kim bevosita o‘zi va boshqalar bilan birgalikda davlat organlariga hamda tashkilotlariga, fuqarolarning o‘zini o‘zi boshqarish organlariga, mansabdor shaxslarga yoki xalq vakillariga arizalar, takliflar va shikoyatlar bilan murojaat qilish huquqiga ega.
Arizalar, takliflar va shikoyatlar qonunda belgilangan tartibda va muddatlarda ko‘rib chiqilishi shart.`
  },
  {
    id: "m-41",
    number: 41,
    title: "41-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Har bir shaxs mulkdor bo‘lishga haqli.
Bank operatsiyalarining, omonatlarning va hisobvaraqlarning sir tutilishi, shuningdek meros huquqi qonun bilan kafolatlanadi.`
  },
  {
    id: "m-42",
    number: 42,
    title: "42-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Har kim munosib mehnat qilish, kasb va faoliyat turini erkin tanlash, xavfsizlik va gigiyena talablariga javob beradigan qulay mehnat sharoitlarida ishlash, mehnati uchun hech qanday kamsitishlarsiz hamda mehnatga haq to‘lashning belgilangan eng kam miqdoridan kam bo‘lmagan tarzda adolatli haq olish, shuningdek ishsizlikdan qonunda belgilangan tartibda himoyalanish huquqiga ega.
Mehnatga haq to‘lashning eng kam miqdori insonning munosib turmush darajasini ta'minlash zarurati hisobga olingan holda belgilanadi.
Homiladorligi yoki bolasi borligi sababli ayollarni ishga qabul qilishni rad etish, ishdan bo‘shatish va ularning ish haqini kamaytirish taqiqlanadi.`
  },
  {
    id: "m-43",
    number: 43,
    title: "43-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Davlat fuqarolarning bandligini ta'minlash, ularni ishsizlikdan himoya qilish, shuningdek kambag‘allikni qisqartirish choralarini ko‘radi.
Davlat fuqarolarning kasbiy tayyorgarligini va qayta tayyorlanishini tashkil etadi hamda rag‘batlantiradi.`
  },
  {
    id: "m-44",
    number: 44,
    title: "44-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Sud qarori bilan tayinlangan jazoni ijro etish tartibidan yoxud qonunda nazarda tutilgan boshqa hollardan tashqari majburiy mehnat taqiqlanadi.
Bolalar mehnatining bolaning sog‘lig‘iga, xavfsizligiga, axloqiga, aqliy va jismoniy rivojlanishiga xavf soluvchi, shu jumladan uning ta'lim olishiga to‘sqinlik qiluvchi har qanday shakllari taqiqlanadi.`
  },
  {
    id: "m-45",
    number: 45,
    title: "45-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Har kim dam olish huquqiga ega.
Yollanib ishlovchilarga dam olish huquqi ish vaqtining davomiyligini, dam olish va ishlanmaydigan bayram kunlarini, haq to‘lanadigan har yilgi mehnat ta'tilini belgilash orqali ta'minlanadi.`
  },
  {
    id: "m-46",
    number: 46,
    title: "46-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Har kim qariganda, mehnat qobiliyatini yo‘qotganda, ishsizlikda, shuningdek boquvchisini yo‘qotganda va qonunda nazarda tutilgan boshqa hollarda ijtimoiy ta'minot huquqiga ega.
Qonunda belgilangan pensiyalar, nafaqalar va boshqa turdagi ijtimoiy yordamning miqdorlari rasman belgilangan eng kam iste'mol xarajatlaridan oz bo‘lishi mumkin emas.`
  },
  {
    id: "m-47",
    number: 47,
    title: "47-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Har kim uy-joyli bo‘lish huquqiga ega.
Hech kim sudning qarorisiz va qonunga zid tarzda uy-joyidan mahrum etilishi mumkin emas. Uy-joyidan mahrum etilgan mulkdorga uy-joyning qiymati hamda u ko‘rgan zararlarning o‘rni qonunda nazarda tutilgan hollarda va tartibda oldindan hamda teng qiymatda qoplanishi ta'minlanadi.
Davlat uy-joy qurilishini rag‘batlantiradi va uy-joyga bo‘lgan huquqning amalga oshirilishi uchun shart-sharoitlar yaratadi.
Aholining ijtimoiy jihatdan ehtiyojmand toifalarini uy-joy bilan ta'minlash tartibi qonun bilan belgilanadi.`
  },
  {
    id: "m-48",
    number: 48,
    title: "48-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Har kim sog‘lig‘ini saqlash va malakali tibbiy xizmatdan foydalanish huquqiga ega.
O‘zbekiston Respublikasi fuqarolari tibbiy yordamning kafolatlangan hajmini qonunda belgilangan tartibda davlat hisobidan olishga haqli.
Davlat sog‘liqni saqlash tizimini, uning davlat va nodavlat shakllarini, tibbiy sug‘urtaning har xil turlarini rivojlantirish, aholining sanitariya-epidemiologik osoyishtaligini ta'minlash choralarini ko‘radi.
Davlat jismoniy tarbiya va sportni rivojlantirish, aholi o‘rtasida sog‘lom turmush tarzini shakllantirish uchun shart-sharoitlar yaratadi.`
  },
  {
    id: "m-49",
    number: 49,
    title: "49-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Har kim qulay atrof-muhitga, uning holati to‘g‘risidagi ishonchli axborotga ega bo‘lish huquqiga ega.
Davlat fuqarolarning ekologik huquqlarini ta'minlash va atrof-muhitga zararli ta'sir ko‘rsatilishiga yo‘l qo‘ymaslik maqsadida shaharsozlik faoliyati sohasida jamoatchilik nazoratini amalga oshirish uchun shart-sharoitlar yaratadi.
Shaharsozlik hujjatlarining loyihalari qonunda belgilangan tartibda jamoatchilik muhokamasidan o‘tkaziladi.
Davlat barqaror rivojlanish prinsipiga muvofiq, atrof-muhitni yaxshilash, tiklash va muhofaza qilish, ekologik muvozanatni saqlash bo‘yicha chora-tadbirlarni amalga oshiradi.
Davlat Orolbo‘yi mintaqasining ekologik tizimini muhofaza qilish hamda tiklash, mintaqani ijtimoiy va iqtisodiy jihatdan rivojlantirish yuzasidan choralar ko‘radi.`
  },
  {
    id: "m-50",
    number: 50,
    title: "50-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Har kim ta'lim olish huquqiga ega.
Davlat uzluksiz ta'lim tizimi, uning har xil turlari va shakllari, davlat va nodavlat ta'lim tashkilotlari rivojlanishini ta'minlaydi.
Davlat maktabgacha ta'lim va tarbiyani rivojlantirish uchun shart-sharoitlar yaratadi.
Davlat bepul umumiy o‘rta ta'lim va boshlang‘ich professional ta'lim olishni kafolatlaydi. Umumiy o‘rta ta'lim majburiydir.
Maktabgacha ta'lim va tarbiya, umumiy o‘rta ta'lim davlat nazoratidadir.
Ta'lim tashkilotlarida alohida ta'lim ehtiyojlariga ega bo‘lgan bolalar uchun inklyuziv ta'lim va tarbiya ta'minlanadi.`
  },
  {
    id: "m-51",
    number: 51,
    title: "51-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Fuqarolar davlat ta'lim tashkilotlarida tanlov asosida davlat hisobidan oliy ma'lumot olishga haqli.
Oliy ta'lim tashkilotlari qonunga muvofiq akademik erkinlik, o‘zini o‘zi boshqarish, tadqiqotlar o‘tkazish va o‘qitish erkinligi huquqiga ega.`
  },
  {
    id: "m-52",
    number: 52,
    title: "52-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `O‘zbekiston Respublikasida o‘qituvchining mehnati jamiyat va davlatni rivojlantirish, sog‘lom, barkamol avlodni shakllantirish hamda tarbiyalash, xalqning ma'naviy va madaniy salohiyatini saqlash hamda boyitishning asosi sifatida e'tirof etiladi.
Davlat o‘qituvchilarning sha'ni va qadr-qimmatini himoya qilish, ularning ijtimoiy va moddiy farovonligi, kasbiy jihatdan o‘sishi to‘g‘risida g‘amxo‘rlik qiladi.`
  },
  {
    id: "m-53",
    number: 53,
    title: "53-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "IX bob. Iqtisodiy, ijtimoiy, madaniy va ekologik huquqlar",
    text: `Har kimga ilmiy, texnikaviy va badiiy ijod erkinligi, madaniyat yutuqlaridan foydalanish huquqi kafolatlanadi. Intellektual mulk qonun bilan muhofaza qilinadi.
Davlat jamiyatning madaniy, ilmiy va texnikaviy rivojlanishi haqida g‘amxo‘rlik qiladi.`
  },
  {
    id: "m-54",
    number: 54,
    title: "54-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "X bob. Inson hamda fuqaroning huquq va erkinliklari kafolatlari",
    text: `Insonning huquq va erkinliklarini ta'minlash davlatning oliy maqsadidir.
Davlat inson hamda fuqaroning Konstitutsiya va qonunlarda mustahkamlangan huquqlari va erkinliklarini ta'minlaydi.`
  },
  {
    id: "m-55",
    number: 55,
    title: "55-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "X bob. Inson hamda fuqaroning huquq va erkinliklari kafolatlari",
    text: `Har kim o‘z huquq va erkinliklarini qonunda taqiqlanmagan barcha usullar bilan himoya qilishga haqli.
Har kimga o‘z huquq va erkinliklarini sud orqali himoya qilish, davlat organlarining hamda boshqa tashkilotlarning, ular mansabdor shaxslarining qonunga xilof qarorlari, harakatlari va harakatsizligi ustidan sudga shikoyat qilish huquqi kafolatlanadi.
Har kimga buzilgan huquq va erkinliklarini tiklash uchun uning ishi qonunda belgilangan muddatlarda vakolatli, mustaqil hamda xolis sud tomonidan ko‘rib chiqilishi huquqi kafolatlanadi.
Har kim O‘zbekiston Respublikasining qonunchiligiga va xalqaro shartnomalariga muvofiq, agar davlatning huquqiy himoyaga doir barcha ichki vositalaridan foydalanib bo‘lingan bo‘lsa, insonning huquq va erkinliklarini himoya qiluvchi xalqaro organlarga murojaat etishga haqli.
Har kim davlat organlarining yoxud ular mansabdor shaxslarining qonunga xilof qarorlari, harakatlari yoki harakatsizligi tufayli yetkazilgan zararning o‘rni davlat tomonidan qoplanishi huquqiga ega.`
  },
  {
    id: "m-56",
    number: 56,
    title: "56-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "X bob. Inson hamda fuqaroning huquq va erkinliklari kafolatlari",
    text: `Inson huquqlari bo‘yicha milliy institutlar inson huquqlari va erkinliklarini himoya qilishning mavjud shakllari hamda vositalarini to‘ldiradi, fuqarolik jamiyatini rivojlantirishga va inson huquqlari madaniyatini yuksaltirishga ko‘maklashadi.
Davlat inson huquqlari bo‘yicha milliy institutlar faoliyatini tashkil etish uchun shart-sharoitlar yaratadi.`
  },
  {
    id: "m-57",
    number: 57,
    title: "57-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "X bob. Inson hamda fuqaroning huquq va erkinliklari kafolatlari",
    text: `Mehnatga layoqatsiz va yolg‘iz keksalar, nogironligi bo‘lgan shaxslar hamda aholining ijtimoiy jihatdan ehtiyojmand boshqa toifalarining huquqlari davlat himoyasidadir.
Davlat aholining ijtimoiy jihatdan ehtiyojmand toifalarining turmush sifatini oshirishga, jamiyat va davlat hayotida to‘laqonli ishtirok etishi uchun ularga shart-sharoitlar yaratishga hamda ularning asosiy hayotiy ehtiyojlarini mustaqil ravishda ta'minlash imkoniyatlarini kengaytirishga qaratilgan choralarni ko‘radi.
Davlat nogironligi bo‘lgan shaxslarning ijtimoiy, iqtisodiy va madaniy sohalar obyektlari va xizmatlaridan to‘laqonli foydalanishi uchun shart-sharoitlar yaratadi, ularning ishga joylashishiga, ta'lim olishiga ko‘maklashadi, ularga zarur bo‘lgan axborotni to‘sqinliksiz olish imkoniyatini ta'minlaydi.`
  },
  {
    id: "m-58",
    number: 58,
    title: "58-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "X bob. Inson hamda fuqaroning huquq va erkinliklari kafolatlari",
    text: `Xotin-qizlar va erkaklar teng huquqlidirlar.
Davlat xotin-qizlar va erkaklarga jamiyat hamda davlat ishlarini boshqarishda, shuningdek jamiyat va davlat hayotining boshqa sohalarida teng huquq va imkoniyatlarni ta'minlaydi.`
  },
  {
    id: "m-59",
    number: 59,
    title: "59-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "XI bob. Fuqarolarning burchlari",
    text: `Barcha fuqarolar Konstitutsiyada belgilab qo‘yilgan burchlarini bajaradilar.`
  },
  {
    id: "m-60",
    number: 60,
    title: "60-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "XI bob. Fuqarolarning burchlari",
    text: `Fuqarolar Konstitutsiya va qonunlarga rioya etishga, boshqa insonlarning huquqlari, erkinliklari, sha'ni va qadr-qimmatini hurmat qilishga majburdirlar.`
  },
  {
    id: "m-61",
    number: 61,
    title: "61-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "XI bob. Fuqarolarning burchlari",
    text: `Fuqarolar O‘zbekiston xalqining tarixiy, ma'naviy, madaniy, ilmiy va tabiiy merosini asrab-avaylashi shart.
Tarixiy, ma'naviy, madaniy, ilmiy va tabiiy meros davlat tomonidan muhofaza qilinadi.`
  },
  {
    id: "m-62",
    number: 62,
    title: "62-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "XI bob. Fuqarolarning burchlari",
    text: `Fuqarolar atrof tabiiy muhitga ehtiyotkorona munosabatda bo‘lishga majburdirlar.`
  },
  {
    id: "m-63",
    number: 63,
    title: "63-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "XI bob. Fuqarolarning burchlari",
    text: `Fuqarolar qonun bilan belgilangan soliqlar va yig‘imlarni to‘lashi shart.
Soliq va yig‘imlar adolatli bo‘lishi hamda fuqarolarning konstitutsiyaviy huquqlarini amalga oshirishiga to‘sqinlik qilmasligi kerak.`
  },
  {
    id: "m-64",
    number: 64,
    title: "64-modda",
    section: "IKKINCHI BO‘LIM. INSON VA FUQARONING ASOSIY HUQUQLARI, ERKINLIKLARI VA BURCHLARI",
    chapter: "XI bob. Fuqarolarning burchlari",
    text: `O‘zbekiston Respublikasini himoya qilish O‘zbekiston Respublikasi har bir fuqarosining burchidir. Fuqarolar qonunda belgilangan tartibda harbiy yoki muqobil xizmatni o‘tashga majburdirlar.`
  },
  {
    id: "m-65",
    number: 65,
    title: "65-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XII bob. Jamiyatning iqtisodiy negizlari",
    text: `Fuqarolar farovonligini oshirishga qaratilgan O‘zbekiston iqtisodiyotining negizini xilma-xil shakllardagi mulk tashkil etadi. Davlat bozor munosabatlarini rivojlantirish va halol raqobat uchun shart-sharoitlar yaratadi, iste'molchilarning huquqlari ustuvorligini hisobga olgan holda iqtisodiy faoliyat, tadbirkorlik va mehnat qilish erkinligini kafolatlaydi. Barcha mulk shakllarining teng huquqliligi va huquqiy himoyasi ta'minlanadi. Xususiy mulk daxlsizdir; mulkdor o‘z mol-mulkidan faqat qonunda nazarda tutilgan hollarda va sud qarori asosidagina mahrum etilishi mumkin.`
  },
  {
    id: "m-66",
    number: 66,
    title: "66-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XII bob. Jamiyatning iqtisodiy negizlari",
    text: `Mulkdor o‘ziga tegishli mol-mulkka o‘z xohishicha egalik qiladi, undan foydalanadi va uni tasarruf etadi. Mol-mulkdan foydalanish atrof-muhitga zarar yetkazmasligi, boshqa shaxslarning, jamiyat va davlatning huquqlari hamda qонуний (qonuniy) manfaatlarini buzmasligi kerak.`
  },
  {
    id: "m-67",
    number: 67,
    title: "67-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XII bob. Jamiyatning iqtisodiy negizlari",
    text: `Davlat qulay investitsiyaviy va ishbilarmonlik muhitini ta'minlaydi. Tadbirkorlar qonunchilikka muvofiq har qanday faoliyatni amalga oshirishga va faoliyat yo‘nalishlarini mustaqil tanlashga haqli. O‘zbekiston hududida iqtisodiy makon birligi, tovarlar, xizmatlar, mehnat resurslari va moliyaviy mablag‘larning erkin harakatlanishi kafolatlanadi. Monopol faoliyat qonun bilan tartibga solinadi va cheklanadi.`
  },
  {
    id: "m-68",
    number: 68,
    title: "68-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XII bob. Jamiyatning iqtisodiy negizlari",
    text: `Yer, yer osti boyliklari, suv, o‘simlik va hayvonot dunyosi hamda boshqa tabiiy resurslar umummilliy boylikdir, ulardan oqilona foydalanish zarur va ular davlat muhofazasidadir. Yer qonunda nazarda tutilgan shartlar asosida va tartibda xususiy mulk bo‘lishi mumkin.`
  },
  {
    id: "m-69",
    number: 69,
    title: "69-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    text: `Fuqarolik jamiyati institutlari, jumladan jamoat birlashmalari va boshqa nodavlat notijorat tashkilotlari, fuqarolarning o‘zini o‘zi boshqarish organlari, ommaviy axborot vositalari fuqarolik jamiyatining asosini tashkil etadi va qonunga muvofiq faoliyat yuritadi.`
  },
  {
    id: "m-70",
    number: 70,
    title: "70-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    text: `Kasaba uyushmalari, siyosiy partiyalar, olimlar jamiyatlari, xotin-qizlar, faxriylar, yoshlar va nogironligi bo‘lgan shaxslar tashkilotlari, ijodiy uyushmalar, ommaviy harakatlar jamoat birlashmalari sifatida e'tirof etiladi. Ularni tarqatib юбориш (yuborish), faoliyatini taqiqlash yoki cheklash faqat sud qarori asosida amalga oshiriladi.`
  },
  {
    id: "m-71",
    number: 71,
    title: "71-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    text: `Konstitutsiyaviy tuzumni zo‘rlik bilan o‘zgartirishni maqsad qiluvchi, davlat suvereniteti, hududiy yaxlitligi va xavfsizligiga qarshi chiquvchi, urushni, ijtimoiy, milliy, irqiy va diniy adovatni targ‘ib qiluvchi, aholi sog‘lig‘i va axloqiga tajovuz qiluvchi partiyalar, NNTlar, shuningdek milliy va diniy belgilar bo‘yicha siyosiy partiyalar, harbiylashtirilgan birlashmalar va maxfiy jamiyatlar tashkil etish taqiqlanadi.`
  },
  {
    id: "m-72",
    number: 72,
    title: "72-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    text: `Davlat nodavlat notijorat tashkilotlarining huquqlari va qonuniy manfaatlariga rioya etilishini ta'minlaydi. Davlat organlari va mansabdor shaxslarning NNTlar faoliyatiga aralashishiga, shuningdek NNTlarning davlat organlari faoliyatiga aralashishiga yo‘l qo‘yilmaydi.`
  },
  {
    id: "m-73",
    number: 73,
    title: "73-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    text: `Kasaba uyushmalari xodimlarning ijtimoiy-iqtisodiy huquqlari va manfaatlarini ifoda etadi va himoya qiladi. Kasaba uyushmalariga a'zo bo‘lish ixtiyoriydir.`
  },
  {
    id: "m-74",
    number: 74,
    title: "74-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    text: `Siyosiy partiyalar turli ijtimoiy tabaqa va guruhlarning siyosiy irodasini ifodalaydi va saylangan vakillari orqali davlat hokimiyatini tuzishda ishtirok etadi. Ular moliyalashtirish manbalari haqida Oliy Majlis Qонунчилик (Qonunchilik) palatasiga yoki vakolatli organga oshkora hisobotlar taqdim etadi.`
  },
  {
    id: "m-75",
    number: 75,
    title: "75-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIII bob. Fuqarolik jamiyati institutlari",
    text: `Diniy tashkilotlar davlatdan ajratilgan hamda qonun oldida tengdirlar. Davlat diniy tashkilotlarning faoliyatiga aralashmaydi va qonuniy faoliyat ko‘rsatayotgan diniy tashkilotlar faoliyatining erkinligini кафолатлайди (kafolatlaydi).`
  },
  {
    id: "m-76",
    number: 76,
    title: "76-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIV bob. Oila, болалар (bolalar) va yoshlar",
    text: `Oila jamiyatning asosiy bo‘g‘inidir hamda jamiyat va davlat muhofazasidadir. Nikoh O‘zbekiston xalqining an'anaviy oilaviy qadriyatlariga, nikohlanuvchilarning ixtiyoriy roziligiga va teng huquqliligiga asoslanadi. Davlat oilaning to‘laqonli rivojlanishi uchun shart-sharoitlar yaratadi.`
  },
  {
    id: "m-77",
    number: 77,
    title: "77-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIV bob. Oila, bolalar va yoshlar",
    text: `Ota-onalar va ularning o‘rnini bosuvchi shaxslar farzandlarini voyaga yetguniga qadar boqishi, tarbiyasi, ta'lim olishi, sog‘lom va har томонлама (tomonlama) kamol topishi xususida g‘amxo‘rlik qilishga majburdirlar. Davlat va jamiyat yetim bolalar hamda ota-ona vasiyligidan mahrum bo‘lgan bolalarning ta'lim-tarbiyasini ta'minlaydi va xayriya faoliyatini rag‘batlantiradi.`
  },
  {
    id: "m-78",
    number: 78,
    title: "78-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIV bob. Oila, bolalar va yoshlar",
    text: `Farzandlar ota-onasining nasl-nasabi va fuqarolik holatidan qat'i nazar, qonun олдида (oldida) tengdirlar. Bolaning huquqlari, erkinliklari va qonuniy manfaatlarini himoya qilish, uning jismoniy, aqliy va madaniy rivojlanishi uchun eng yaxshi shart-sharoitlarni yaratish давлатнинг (davlatning) majburiyatidir. Onalik, otalik va bolalik davlat muhofazasidadir.`
  },
  {
    id: "m-79",
    number: 79,
    title: "79-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIV bob. Oila, bolalar va yoshlar",
    text: `Davlat yoshlarning shaxsiy, siyosiy, iqtisodiy, ijtimoiy, madaniy, ekologik huquqlari himoyasini ta'minlaydi, ularning jamiyat va davlat hayotida faol ishtirokini rag‘batlantiradi hamda ta'lim, sog‘liqni saqlash, uy-joy, ishga joylashish, bandlik va dam olish huquqlarini amalga oshirish uchun sharoit yaratadi.`
  },
  {
    id: "m-80",
    number: 80,
    title: "80-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XIV bob. Oila, bolalar va yoshlar",
    text: `Voyaga yetgan mehnatga layoqatli farzandlar o‘z ota-onalari haqida g‘amxo‘rlik qilishga majburdirlar.`
  },
  {
    id: "m-81",
    number: 81,
    title: "81-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XV bob. Ommaviy axborot vositalari",
    text: `Ommaviy axborot vositalari erkindir va qonunga muvofiq ish olib boradilar. Davlat OAV faoliyatining erkinligini, axborotni izlash, olish, foydalanish va tarqatish huquqlarini kafolatlaydi. OAV o‘zi taqdim etadigan axborotning ishonchliligi uchun javobgardir.`
  },
  {
    id: "m-82",
    number: 82,
    title: "82-modda",
    section: "UCHINCHI BO‘LIM. JAMIYAT VA SHAXS",
    chapter: "XV bob. Ommaviy axborot vositalari",
    text: `Senzuraga yo‘l qo‘yilmaydi. Ommaviy axborot vositalarining faoliyatiga to‘sqinlik qilish yoki aralashish qonunga muvofiq javobgarlikka sabab bo‘ladi.`
  },
  {
    id: "m-83",
    number: 83,
    title: "83-modda",
    section: "TO‘RTINCHI BO‘LIM. MA'MURIY-HUDUDIY VA DAVLAT TUZILISHI",
    chapter: "XVI bob. O‘zbekiston Respublikasining ma'muriy-hududiy tuzilishi",
    text: `O‘zbekiston Respublikasi viloyatlar, tumanlar, shaharlar, shaharchalar, qishloqlar, ovullar, shuningdek Qoraqalpog‘iston Respublikasidan иборат (iborat).`
  },
  {
    id: "m-84",
    number: 84,
    title: "84-modda",
    section: "TO‘RTINCHI BO‘LIM. MA'MURIY-HUDUDIY VA DAVLAT TUZILISHI",
    chapter: "XVI bob. O‘zbekiston Respublikasining ma'muriy-hududiy tuzilishi",
    text: `Qoraqalpog‘iston Respublikasi, viloyatlar, Toshkent shahrining chegaralarini o‘zgartirish, shuningdek viloyatlar, shaharlar, tumanlar tashkil qilish va ularni tugatish O‘zbekiston Respublikasi Oliy Majlisining roziligi bilan amalga oshiriladi.`
  },
  {
    id: "m-85",
    number: 85,
    title: "85-modda",
    section: "TO‘RTINCHI BO‘LIM. MA'MURIY-HUDUDIY VA DAVLAT TUZILISHI",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    text: `Suveren Qoraqalpog‘iston Respublikasi O‘zbekiston Respublikasi tarkibiga kiradi. Qoraqalpog‘iston Respublikasining suvereniteti O‘zbekiston Respublikasi tomonidan muhofaza etiladi.`
  },
  {
    id: "m-86",
    number: 86,
    title: "86-modda",
    section: "TO‘RTINCHI BO‘LIM. MA'MURIY-HUDUDIY VA DAVLAT TUZILISHI",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    text: `Qoraqalpog‘iston Respublikasi o‘z Konstitutsiyasiga ega. Qoraqalpog‘iston Respublikasining Konstitutsiyasi O‘zbekiston Respublikasining Konstitutsiyasiga zid bo‘lishi mumkin emas.`
  },
  {
    id: "m-87",
    number: 87,
    title: "87-modda",
    section: "TO‘RTINCHI BO‘LIM. MA'MURIY-HUDUDIY VA DAVLAT TUZILISHI",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    text: `O‘zbekiston Respublikasi qonunlari Qoraqalpog‘iston Respublikasi hududida ham majburiydir.`
  },
  {
    id: "m-88",
    number: 88,
    title: "88-modda",
    section: "TO‘RTINCHI BO‘LIM. MA'MURIY-HUDUDIY VA DAVLAT TUZILISHI",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    text: `Qoraqalpog‘iston Respublikasining hududi va chegaralari uning roziligisiz o‘zgartirilishi mumkin emas. Qoraqalpog‘iston Respublikasi o‘z ma'muriy-hududiy tuzilishi masalalarini mustaqil hal qiladi.`
  },
  {
    id: "m-89",
    number: 89,
    title: "89-modda",
    section: "TO‘RTINCHI BO‘LIM. MA'MURIY-HUDUDIY VA DAVLAT TUZILISHI",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    text: `Qoraqalpog‘iston Respublikasi O‘zbekiston Respublikasi tarkibidan Qoraqalpog‘iston Respublikasi xalqining umumiy referendumi asosida ajralib chiqish huquqiga ega.`
  },
  {
    id: "m-90",
    number: 90,
    title: "90-modda",
    section: "TO‘RTINCHI BO‘LIM. MA'MURIY-HUDUDIY VA DAVLAT TUZILISHI",
    chapter: "XVII bob. Qoraqalpog‘iston Respublikasi",
    text: `O‘zbekiston Respublikasi bilan Qoraqalpog‘iston Respublikasining o‘zaro munosabatlari Konstitutsiya doirasida tuzilgan shartnomalar va bitimlar bilan tartibga solinadi. Ular o‘rtasidagi nizolar murosaga keltiruvchi vositalar yordamida hal etiladi.`
  },
  {
    id: "m-91",
    number: 91,
    title: "91-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `O‘zbekiston Respublikasining Oliy Majlisi oliy davlat vakillik organi bo‘lib, qonun chiqaruvchi hokimiyatni amalga oshiradi. U ikki palatadan – Qonunchilik палатаси (palatasi) (quyi palata) va Senatdan (yuqori palata) iborat. Ikkala palataning vakolat muddati – besh yil.`
  },
  {
    id: "m-92",
    number: 92,
    title: "92-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Qonunchilik palatasi 150 deputatdan iborat. Senat hududiy vakillik palatasi bo‘lib, Qoraqalpog‘iston, viloyatlar va Toshkent shahridan teng miqdorda – 4 kishidan yashirin ovoz berish yo‘li bilan saylanadi hamda 9 nafar a'zosi Prezident tomonidan tayinlanadi. Saylov kuni 25 yoshga to‘lgan va kamida 5 yil O‘zbekistonda muqim yashayotgan fuqaro deputat yoki senator bo‘lishi mumkin. Bir shaxs bir vaqtda ham deputat, ham senator yoki mahalliy kengash deputati bo‘lishi mumkin emas.`
  },
  {
    id: "m-93",
    number: 93,
    title: "93-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Oliy Majlis Qonunchilik palatasi va Senatining birgalikdagi vakolatlari: Konstitutsiya, konstitutsiyaviy qonunlar va qonunlarni qabul qilish hamda o‘zgartirish; xalqaro shartnomalarni ratifikatsiya va denonsatsiya qilish; referendum o‘tkazish va sanasini belgilash; ichki-tashqi siyosat asosiy yo‘nalishlari va strategik dasturlarni qabul qilish; hokimiyat organlari tizimi va vakolatlarini belgilash; yangi davlat tuzilmalarini qabul qilish/chiqishni tasdiqlash; bojxona, valyuta, kredit ishlarini tartibga solish; Davlat budjetini qabul qilish va davlat qarzi eng yuqori miqdorini belgilash; soliqlar joriy qilish; ma'muriy-hududiy tuzilish, tuman/shahar/viloyatlarni tashkil etish, tugatish, nomini va chegarasini o‘zgartirish; davlat mukofotlari ta'sis etish; Markaziy saylov komissiyasini tuzish; Ombudsman va uning o‘rinbosarini saylash; urush holati, safarbarlik va favqulodda holat farmonlarini tasdiqlash; korrupsiyaga qarshi kurashish milliy ma'ruzasini eshitish; parlament tekshiruvini o‘tkazish. Masalalar avval Qonunchilik palatasida, so‘ngra Senatda ko‘rib chiqiladi.`
  },
  {
    id: "m-94",
    number: 94,
    title: "94-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Qonunchilik palatasining mutlaq vakolatlari: Davlat budjeti ijrosi ustidan nazorat; Hisob palatasi hisobotini ko‘rib chiqish; Prezident taqdimiga binoan Bosh vazir va Vazirlar Mahkamasi a'zolari nomzodlarini ko‘rib chiqish va ma'qullash; Bosh vazir va hukumat a'zolari hisobotlarini hamda yillik ma'ruzani eshitish; parlament so‘rovi yuborish; Spiker, uning o‘rinбосарлари (o‘rinbosarlari) va qo‘mita raislarini saylash; Bosh prokuror taqdimiga binoan deputatni daxlsizlikdan mahrum etish; palata ichki tartib-qoidalari va siyosiy-iqtisodiy masalalar yuzasidan qarorlar qabul qilish. Qonunchilik palatasi deputatlarning kamida 2/3 qismi ovozi bilan o‘zini o‘zi tarqatib yuborishi mumkin.`
  },
  {
    id: "m-95",
    number: 95,
    title: "95-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Senatning mutlaq vakolatlari: Prezident taqdimiga binoan Konstitutsiyaviy sud, Oliy sud, Sudyalar oliy kенгаши (kengashi), korrupsiyaga qarshi kurashish va monopoliyaga qarshi organlar rahbarlarini saylash; Bosh prokuror va Hisob palatasi raisi nomzodlarini ma'qullash; DXX raisi nomzodi yuzasidan maslahatlashuvlar o‘tkazish; diplomatik vakolatxonalar rahbarlari va Markaziy bank raisini tayinlash/ozod etish; vazirliklarni tuzish/tugatish farmonlarini tasdiqlash; amnistiya hujjatlarini qabul qilish; Bosh prokuror, Markaziy bank raisi va diplomatlar hisobotlarini eshitish; parlament so‘rovi yuborish; mahalliy kengashlarga ko‘maklashish va ularning qonunga zid qarorlarini bekor qilish; Senat Raisi, o‘rinbosarlari va qo‘mita raislarini saylash; senatorni daxlsizlikdan mahrum etish; Qonunchilik palatasi tarqatilgan davrda qonunlar qabul qilish (Konstitutsiya va konstitutsiyaviy qonunlardan tashqari). Senat senatorlarning kamida 2/3 qismi ovozi bilan o‘zini o‘zi tarqatib yuborishi mumkin.`
  },
  {
    id: "m-96",
    number: 96,
    title: "96-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Vakolat muddati tugagach, palatalar yangi chaqiriq ish boshlagunicha faoliyatini davom ettiradi. Birinchi majlislarni Markaziy saylov komissiyasi (palata saylovidan 2 oy, Senat tuzilgandan 1 oy ichida) chaqiradi. Qonunchilik palatasi sessiyalari sentabr birinchi ish kunidan iyun oxirgi ish kunigacha, Senat majlislari yiliga kamida 3 marta o‘tkaziladi. Kvorum – umumiy sonning yarmidan ko‘pi, konstitutsiyaviy qonunlar uchun kamida 2/3 qismi. Palatalar alohida majlis o‘tkazadi; Prezident qasamyodi, murojaatlari va xorijiy davlat rahbarlari nutqlarida qo‘shma majlislar o‘tkaziladi.`
  },
  {
    id: "m-97",
    number: 97,
    title: "97-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Qonunchilik palatasi va Senat o‘z vakolatlariga kiritilgan masalalar yuzasidan qarorlar qabul qiladi. Qarorlar tegishlicha deputatlar yoki senatorlar umumiy sonining ko‘pchilik ovozi bilan qabul qilinadi (Konstitutsiyada nazarda tutilgan maxsus hollar bundan mustasno).`
  },
  {
    id: "m-98",
    number: 98,
    title: "98-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Qonunchilik tashabbusi huquqiga Prezident, Qoraqalpog‘iston Respublikasi (oliy vakillik organi orqali), Qonunchilik palatasi deputatlari, Vazirlar Mahkamasi, shuningdek o‘z vakolatlari doirasida Konstitutsiyaviy sud, Oliy sud va Bosh prokuror ega. Saylov huquqiga ega kamida 100 ming nafar fuqaro, Senat, Ombudsman va Markaziy saylov komissiyasi qonunchilik takliflarini Qonunchilik palatasiga kiritishga haqli.`
  },
  {
    id: "m-99",
    number: 99,
    title: "99-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Qonun Qonunchilik palatasi tomonidan qabul qilinib (10 kun ichida Senatga yuboriladi), Senat tomonidan ma'qullanib (60 kun ichida ko‘rib chiqiladi va 10 kun ichida Prezidentga yuboriladi), Prezident tomonidan imzolangach (60 kun ichida) va rasmiy manbalarda e'lon qilingach yuridik kuchga ega bo‘ladi. Senat rad etgan qonunni Qonunchilik палатаси (palatasi) 2/3 ovoz bilan qayta qabul qilishi yoki kelishuv komissiyasi tuzishi mumkin. Prezident e'tiroz bilan qaytargan qonun ikkala palatada kamida 2/3 ovoz bilan ma'qullansa, Prezident uni 14 kun ichida imzolashi va e'lon qilishi shart.`
  },
  {
    id: "m-100",
    number: 100,
    title: "100-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Qonunchilik palatasi Spikeri va uning o‘rinbosarlari yashirin ovoz berish orqali deputatlar umumiy sonining ko‘pchilik ovozi bilan saylanadi (2/3 ovoz bilan muddatidan ilgari chaqirib olinishi mumkin). Ayni bir shaxs surunkasiga ikki muddatdan ortiq Spiker bo‘lishi mumkin emas. Spiker majlislarni chaqiradi, raislik qiladi, qo‘mitalar faoliyatini muvofiqlashtiradi, qonunlar ijrosi nazoratini tashkil etadi, qarorlarni imzolaydi va farmoyishlar chiqaradi.`
  },
  {
    id: "m-101",
    number: 101,
    title: "101-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Senat Raisi (Prezident taqdimiga binoan) va uning o‘rinbosarlari (ulardan biri Qoraqalpog‘iston vakili bo‘ladi) yashirin ovoz berish orqali senatorlar umumiy sonining ko‘pchilik ovozi bilan saylanadi. Ayni bir shaxs surunkasiga ikki muddatdan ortiq Senat Raisi bo‘lishi mumkin emas (2/3 ovoz bilan chaqirib olinishi mumkin). Senat Raisi majlislarni chaqiradi, raislik qiladi, qo‘mitalarni muvofiqlashtiradi, qarorlarni imzolaydi va farmoyishlar chiqaradi.`
  },
  {
    id: "m-102",
    number: 102,
    title: "102-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Qonunchilik palatasi va Senat qonun loyihalarini tayyorlash, masalalarni dastlabki tarzda ko‘rib chiqish va qonunlar ijrosini nazorat qilish uchun o‘z vakolatlari muddatiga qo‘mitalarni, zarurat bo‘lganda esa komissiyalarni saylaydi va tuzadi.`
  },
  {
    id: "m-103",
    number: 103,
    title: "103-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Mamlakat xavfsizligi, barqaror rivojlanishi, inson huquqlari hamda jamiyat va davlat manfaatlariga tahdid soladigan fakt va voqealarni o‘rganish maqsadida palatalarning qo‘shma qarori bilan parlament tekshiruvi o‘tkazilishi mumkin; buning uchun deputatlar va senatorlardan tenglik asosida maxsus komissiya tuziladi.`
  },
  {
    id: "m-104",
    number: 104,
    title: "104-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XVIII bob. O‘zbekiston Respublikasi Oliy Majlisi",
    text: `Deputatlar va senatorlarning faoliyati bilan bog‘liq xarajatlar qoplanadi. Qonunchilik palatasi deputatlari va Senatda doimiy asosda ishlovchi senatorlar ilmiy, ijodiy va pedagogik faoliyatdan tashqari haq to‘lanadigan boshqa faoliyat bilan shug‘ullanishi mumkin emas. Ular daxlsizlik huquqiga ega: tegishli palata roziligisiz jinoiy javobgarlikka tortilishi, ushlab turilishi, qamoqqa olinishi yoki sud tartibidagi ma'muriy jazoga tortilishi mumkin emas.`
  },
  {
    id: "m-105",
    number: 105,
    title: "105-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    text: `O‘zbekiston Respublikasining Prezidenti davlat boshlig‘idir va davlat hokimiyati organlarining kelishilgan holda faoliyat yuritishini hamda hamkorligini ta'minlaydi.`
  },
  {
    id: "m-106",
    number: 106,
    title: "106-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    text: `Prezident lavozimiga 35 yoshdan kichik bo‘lmagan, davlat tilini yaxshi biladigan, bevosita saylovgacha kamida 10 yil O‘zbekiston hududida muqim yashayotgan O‘zbekiston fuqarosi umumiy, teng va to‘g‘ridan-to‘g‘ri saylov huquqi asosida yashirin ovoz berish yo‘li bilan 7 yil muddatga saylanadi. Ayni bir shaxs surunkasiga ikki muddatdan ortiq Prezident bo‘lishi mumkin emas.`
  },
  {
    id: "m-107",
    number: 107,
    title: "107-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    text: `Prezident o‘z vazifasini bajarib turgan davrda boshqa haq to‘lanadigan lavozimni egallashi, vakillik organining deputati bo‘lishi, tadbirkorlik faoliyati bilan shug‘ullanishi mumkin emas. Prezidentning shaxsi daxlsizdir va qonun bilan muhofaza etiladi.`
  },
  {
    id: "m-108",
    number: 108,
    title: "108-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    text: `Prezident Oliy Majlis yig‘ilishida: «O‘zbekiston xalqiga sadoqat bilan xizmat qilishga, respublikaning Konstitutsiyasi va qonunlariga qat'iy rioya etishga, fuqarolarning huquqlari va erkinliklariga kafolat berishga, O‘zbekiston Respublikasi Prezidenti zimmasiga yuklatilgan vazifalarni vijdonan bajarishga tantanali qasamyod qilaman» degan qasamyodni qabul qilgan paytdan boshlab o‘z lavozimiga kirishgan hisoblanadi.`
  },
  {
    id: "m-109",
    number: 109,
    title: "109-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    text: `O‘zbekiston Respublikasi Prezidentining asosiy vakolatlari: 1) fuqarolar huquq va erkinliklari, Konstitutsiya va qonunlarga rioya etilishi, suverenitet va xavfsizlik kafili; 2) ichkarida va xalqaro munosabatlarda davlat nomidan ish ko‘radi; 3) shartnoma va bitimlarni imzolaydi; 4) diplomatik yorliqlarni qabul qiladi; 5) xorijdagi diplomatik rahbarlar nomzodini Senatga taqdim etadi; 6) xalqqa va Oliy Majlisga murojaat qiladi; 7) vazirliklarni tuzadi/tugatadi (Senat tasdig‘iga kiritadi); 8) Senat Raisi nomzodini taqdim etadi; 9) Bosh vazir va Vazirlar Mahkamasi a'zolarini Qonunchilik palatasi ma'qullaganidan keyin tayinlaydi va ozod etadi; 10) qo‘mita/agentlik rahbarlarini tayinlaydi/ozod etadi; 11) Bosh prokuror va Hisob palatasi raisini Senat ma'qullaganidan keyin tayinlaydi/ozod etadi; 12) Senat bilan maslahatlashuvdan keyin DXX raisini tayinlaydi/ozod etadi; 13) Konstitutsiyaviy sud, Oliy sud, Sudyalar oliy kengashi tarkiblariga, Markaziy bank raisi, korrupsiyaga va monopoliyaga qarshi organlar rahbarligiga nomzodlarni Senatga taqdim etadi; 14) viloyat/Toshkent shahar sudlari raislari va Harbiy sud raisini tayinlaydi/ozod etadi; 15) viloyat va Toshkent shahar hokimlarini tayinlaydi/ozod etadi, qonunni buzgan tuman/shahar hokimlarini ham ozod etishga haqli; 16) ijro organlari va hokimlar hujjatlarini to‘xtatadi/bekor qiladi, Vazirlar Mahkamasi majlislarida raislik qilishga haqli; 17) qonunlarni imzolaydi yoki e'tiroz bilan qaytaradi; 18-19) urush holati, safarbarlik va favqulodda holat e'lon qiladi (3 kun ichida Oliy Majlis tasdig‘iga kiritadi); 20) Qurolli Kuchlar Oliy Bosh qo‘mondoni; 21) orden-medallar va unvonlar beradi; 22) fuqarolik va siyosiy boshpana masalalarini hal etadi; 23) amnistiya taqdimnomasi kiritadi va afv etadi; 24) Xavfsizlik kengashi va Prezident Administratsiyasini shakllantiradi. Prezident o‘z vakolatlarini bajarishni boshqa organ/mansabdorlarga topshirishga haqli emas.`
  },
  {
    id: "m-110",
    number: 110,
    title: "110-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    text: `O‘zbekiston Respublikasining Prezidenti Konstitutsiyaga va qonunlarga asoslanib hamda ularni ijro etish yuzasidan respublikaning butun hududida majburiy kuchga ega bo‘lgan farmonlar, qarorlar va farmoyishlar chiqaradi.`
  },
  {
    id: "m-111",
    number: 111,
    title: "111-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    text: `Qonunchilik palatasi yoki Senat tarkibida normal faoliyatga tahdid soluvchi hal qilib bo‘lmaydigan ixtiloflar yuz berganda, ular bir necha marta Konstitutsiyaga zid qarorlar qabul qilganda yoki ikki palata o‘rtasida hal qilib bo‘lmaydigan ixtiloflar chiqqanda, Prezident Konstitutsiyaviy sud bilan bamaslahat Qonunchilik palatasi, Senatni tarqatib yuborishi mumkin. Yangi saylov 3 oy mobaynida o‘tkaziladi. Favqulodda holat davrida palatalar tarqatib yuborilishi mumkin emas.`
  },
  {
    id: "m-112",
    number: 112,
    title: "112-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    text: `Amaldagi Prezident o‘z vazifalarini bajara olmaydigan holatlarda uning vazifa va vakolatlari vaqtincha Oliy Majlis Senati Raisining zimmasiga yuklatiladi, bunda 3 oy muddat ichida qonunga to‘liq muvofiq holda Prezident saylovi o‘tkaziladi.`
  },
  {
    id: "m-113",
    number: 113,
    title: "113-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XIX bob. O‘zbekiston Respublikasining Prezidenti",
    text: `Vakolati tugashi munosabati bilan iste'foga chiqqan O‘zbekiston Respublikasi Prezidenti umrbod O‘zbekiston Respublikasi Oliy Majlisi Senati a'zosi lavozimini egallaydi.`
  },
  {
    id: "m-114",
    number: 114,
    title: "114-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    text: `O‘zbekiston Respublikasi Vazirlar Mahkamasi ijro etuvchi hokimiyatni amalga oshiradi. U Bosh vazir, uning o‘rinbosarlari va vazirlardan iborat. Qoraqalpog‘iston Respublikasi hukumatining boshlig‘i Vazirlar Mahkamasi tarkibiga o‘z lavozimi bo‘yicha киради (kiradi). Vazirlar Mahkamasi o‘z faoliyatini Prezident belgilaydigan asosiy yo‘nalishlar doirasida amalga oshiradi.`
  },
  {
    id: "m-115",
    number: 115,
    title: "115-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    text: `Vazirlar Mahkamasi: 1) samarali iqtisodiy, ijtimoiy, soliq va budjet siyosati, ilm-fan, madaniyat, ta'lim, sog‘liqni saqlash dasturlari ishlab chiqilishi va bajarilishi uchun javobgar; 2) barqaror iqtisodiy o‘sish, kambag‘allikni qisqartirish, oziq-ovqat xavfsizligi va qulay investitsiya muhitini ta'minlash choralarini ko‘radi; 3) nogironligi bo‘lgan shaxslar va aholini ijtimoiy himoya qilishni ta'minlaydi; 4) atrof-muhitni muhofaza qilish, iqlim o‘zgarishi, epidemiyalar va pandemiyalarga qarshi kurashish yagona davlat siyosatini yuritadi; 5) yoshlar siyosati va oilani qo‘llab-quvvatlash choralarini ko‘radi; 6) fuqarolik jamiyati institutlarini qo‘llab-quvvatlaydi; 7) fuqarolar huquq va manfaatlarini himoya qiladi; 8) Konstitutsiya, qonunlar, Oliy Majlis qarorlari va Prezident hujjatlari ijrosini ta'minlaydi; 9) ijro organlari ishini muvofiqlashtiradi va nazorat qiladi; 10) ochiqlik, shaffoflik, korrupsiyaga qarshi kurashish va davlat xizmatlari sifatini oshirish choralarini ko‘radi; 11) Qonunchilik palatasiga har yilgi ma'ruzalar taqdim etadi.`
  },
  {
    id: "m-116",
    number: 116,
    title: "116-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    text: `Vazirlar Mahkamasi butun hududda barcha organlar, tashkilotlar, mansabdor shaxslar va fuqarolar uchun majburiy bo‘lgan qarorlar va farmoyishlar chiqaradi. U Oliy Majlis va Prezident oldida javobgardir. Amaldagi Vazirlar Mahkamasi yangi saylangan Oliy Majlis oldida vakolatlarini zimmasidan soqit qiladi, biroq yangi tarkib shakllangunicha Prezident qaroriga muvofiq faoliyatini davom ettiradi.`
  },
  {
    id: "m-117",
    number: 117,
    title: "117-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    text: `O‘zbekiston Respublikasi Bosh vaziri: 1) Vazirlar Mahkamasi faoliyatini tashkil etadi va unga rahbarlik qiladi, samarali ishlashi uchun shaxsan javobgar bo‘ladi; 2) Vazirlar Mahkamasi majlislarida raislik qiladi, qarorlarini imzolaydi; 3) xalqaro munosabatlarda Vazirlar Mahkamasi nomidan ish ko‘radi; 4) qonunlarda nazarda tutilgan boshqa vazifalarni bajaradi.`
  },
  {
    id: "m-118",
    number: 118,
    title: "118-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    text: `Bosh vazir nomzodi 1 oy ichida barcha siyosiy partiyalar fraksiyalari bilan maslahatlashuvdan so‘ng Prezident tomonidan Qonunchilik palatasiga taqdim etiladi (palata 10 kun ichida ko‘rib chiqadi). Nomzod yaqin va uzoq istiqbolli harakat dasturini taqdim etadi; deputatlarning yarmidan ko‘pi ovoz bersa ma'qullangan hisoblanadi. Nomzod 3 marta rad etilsa, Prezident Bosh vazirni tayinlaydi va Qonunchilik palatasini tarqatib yuborishga haqli. Vazirlar Mahkamasi a'zolari ham Qonunchilik palatasi ma'qullaganidan keyin Prezident tomonidan tayinlanadi. Prezident Bosh vazirni, hukumat tarkibini yoki a'zosini iste'foga chiqarishga haqli.`
  },
  {
    id: "m-119",
    number: 119,
    title: "119-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XX bob. O‘zbekiston Respublikasi Vazirlar Mahkamasi",
    text: `Bosh vazir va Qonunchilik palatasi o‘rtasida doimiy ziddiyatlar bo‘lganda, deputatlarning kamida 1/3 qismi taklifi bilan Bosh vazirga ishonchsizlik votumi masalasi kiritiladi. Agar deputatlarning kamida 2/3 qismi ovoz bersa, votum qabul qilinadi, Prezident Bosh vazirni ozod etadi va Vazirlar Mahkamasining butun tarkibi iste'foga chiqadi.`
  },
  {
    id: "m-120",
    number: 120,
    title: "120-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    text: `Viloyatlar, tumanlar va shaharlarda (tumanga bo‘ysunadigan shaharlardan tashqari) xalq депутатлари (deputatlari) Kengashlari davlat hokimiyati vakillik organlaridir. Kengashga deputatlar orasidan saylanadigan rais boshchilik qiladi. Viloyat, tuman, shahar hokimi bir vaqtda Kengash raisi lavozimini egallashi mumkin emas. Kengashlar vakolat muddati – 5 yil; bir shaxs surunkasiga 2 muddatdan ortiq rais bo‘lishi mumkin emas.`
  },
  {
    id: "m-121",
    number: 121,
    title: "121-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    text: `Tegishli hududdagi ijro etuvchi hokimiyatga viloyat, tuman va shahar hokimi boshchilik qiladi. Hokimlarning vakolat muddati – 5 yil. Ayni bir shaxs surunkasiga ikki muddatdan ortiq ayni bir viloyat, tuman, shaharning hokimi etib tayinlanishi mumkin emas.`
  },
  {
    id: "m-122",
    number: 122,
    title: "122-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    text: `Xalq deputatlari Kengashlarining vakolatlari: 1) mahalliy budjetlarni ko‘rib chiqish, qabul qilish va ijrosini nazorat qilish; 2) hududlarni ijtimoiy-iqtisodiy rivojlantirish va aholini ijtimoiy himoya qilish dasturlarini tasdiqlash; 3) hokimni lavozimga tasdiqlash va hisobotlarini eshitish; 4) qonunlarda nazarda tutilgan boshqa vakolatlar.`
  },
  {
    id: "m-123",
    number: 123,
    title: "123-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    text: `Viloyatlar, tumanlar, shaharlar hokimlarining vakolatlari: 1) Konstitutsiya, qonunlar, Oliy Majlis, Prezident, Vazirlar Mahkamasi, yuqori hokimlar va Kengashlar qarorlarini bajarish; 2) hududlarni iqtisodiy, ijtimoiy, madaniy va ekologik rivojlantirish choralarini ko‘rish; 3) mahalliy budjetni shakllantirish va ijro etish; 4) boshqa qonuniy vakolatlar.`
  },
  {
    id: "m-124",
    number: 124,
    title: "124-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    text: `Viloyat va Toshkent shahar hokimi Prezident tomonidan tayinlanadi va ozod etiladi. Tuman va shahar hokimlari viloyat/Toshkent shahar hokimi tomonidan tayinlanadi, ozod etiladi va tegishli Kengash tomonidan tasdiqlanadi. Tumanga bo‘ysunadigan shaharlar hokimlari tuman hokimi tomonidan tayinlanadi va tuman Kengashi tomonidan tasdiqlanadi.`
  },
  {
    id: "m-125",
    number: 125,
    title: "125-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    text: `Viloyat, tuman va shahar hokimi o‘z vakolatlarini yakkaboshchilik asosida amalga oshiradi va o‘z organlarining qarorlari hamda harakatlari uchun shaxsan javobgardir. Hokim tegishli Kengashga hududni ijtimoiy-iqtisodiy rivojlantirish bo‘yicha hisobotlar taqdim etadi.`
  },
  {
    id: "m-126",
    number: 126,
    title: "126-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    text: `Xalq deputatlari Kengashi va hokim o‘z vakolatlari doirasida tegishli hududdagi barcha tashkilotlar, mansabdor shaxslar va fuqarolar tomonidan bajarilishi majburiy bo‘lgan qarorlar qabul qiladi.`
  },
  {
    id: "m-127",
    number: 127,
    title: "127-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXI bob. Mahalliy davlat hokimiyati asoslari. Fuqarolarning o‘zini o‘zi boshqarish organlari",
    text: `Shaharchalar, qishloqlar, ovullar va mahallalarda fuqarolarning yig‘inlari o‘zini o‘zi boshqarish organlari bo‘lib, ular raisni saylaydi. Ular davlat hokimiyati organlari tizimiga kirmaydi va mahalliy ahamiyatga molik masalalarni mustaqil hal etadi. Davlat ularning faoliyati uchun zarur shart-sharoitlar yaratadi.`
  },
  {
    id: "m-128",
    number: 128,
    title: "128-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXII bob. Saylov tizimi",
    text: `O‘zbekiston fuqarolari davlat hokimiyati vakillik organlariga saylash va saylanish huquqiga ega (18 yoshga to‘lgan fuqarolar saylash huquqiga ega). Har bir saylovchi bir ovozga ega. Prezident, Oliy Majlis Qonunchilik палатаси (palatasi), Jo‘qorg‘i Kenges va mahalliy kengashlarga saylovlar vakolat muddati tugaydigan yilda – oktabr oyi uchinchi o‘n kunligining birinchi yakshanbasida umumiy, teng, to‘g‘ridan-to‘g‘ri va yashirin ovoz berish yo‘li bilan o‘tkaziladi. Prezident muddatidan ilgari Prezident saylovini tayinlashga haqli. Sud tomonidan muomalaga layoqatsiz deb topilgan hamda og‘ir/o‘ta og‘ir jinoyatlar uchun ozodlikdan mahrum etilgan shaxslar qonun va sud qarori asosida saylov huquqidan mahrum etilishi mumkin. Fuqaro bir vaqtda ikkidan ortiq vakillik organi deputati bo‘lishi mumkin emas.`
  },
  {
    id: "m-129",
    number: 129,
    title: "129-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXII bob. Saylov tizimi",
    text: `Saylovlar va referendumni tashkil etish uchun Oliy Majlis tomonidan mustaqillik, qonuniylik, kollegiallik, oshkoralik va adolatlilik prinsiplari asosida doimiy faoliyat yurituvchi Markaziy saylov komissiyasi tuziladi. A'zolari mahalliy kengashlar tavsiyasi bilan palatalar tomonidan saylanadi; Raisi Prezident taqdimiga binoan a'zolar orasidan 5 yilga saylanadi (surunkasiga 2 muddatdan ortiq emas).`
  },
  {
    id: "m-130",
    number: 130,
    title: "130-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIII bob. Sud hokimiyati",
    text: `O‘zbekiston Respublikasida odil sudlov faqat sud tomonidan amalga oshiriladi. Sud hokimiyati qonun chiqaruvchi va ijro etuvchi hokimiyatdan, siyosiy partiyalardan, fuqarolik jamiyatining boshqa institutlaridan mustaqil holda ish yuritadi.`
  },
  {
    id: "m-131",
    number: 131,
    title: "131-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIII bob. Sud hokimiyati",
    text: `O‘zbekiston Respublikasida sud tizimi va sudlar faoliyatining tartibi qonun bilan belgilanadi. Favqulodda sudlar tuzishga yo‘l qo‘yilmaydi.`
  },
  {
    id: "m-132",
    number: 132,
    title: "132-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIII bob. Sud hokimiyati",
    text: `Konstitutsiyaviy sud qonun chiqaruvchi va ijro etuvchi hokimiyat hujjatlarining Konstitutsiyaga muvofiqligi to‘g‘risidagi ishlarni ko‘radi. U Prezident taqdimiga binoan Senat tomonidan Sudyalar oliy kengashi tavsiya etgan mutaxassislar orasidan (Qoraqalpog‘iston vakilini qo‘shgan holda) qayta saylanish huquqisiz 10 yil muddatga saylanadi. Rais va o‘rinbosari 5 yilga saylanadi.`
  },
  {
    id: "m-133",
    number: 133,
    title: "133-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIII bob. Sud hokimiyati",
    text: `Konstitutsiyaviy sud: 1) qonunlar, Oliy Majlis, Prezident, hukumat, mahalliy hokimiyat qarorlari va xalqaro majburiyatlarning Konstitutsiyaga muvofiqligini aniqlaydi; 2) Prezident imzolaguniga qadar konstitutsiyaviy qonunlar va ratifikatsiya qilinadigan xalqaro shartnomalarning Konstitutsiyaga muvofiqligini tekshiradi; 3) referendum masalalari bo‘yicha xulosa beradi; 4) Qoraqalpog‘iston Konstitutsiyasi va qonunlarining muvofiqligi yuzasidan xulosa beradi; 5) Konstitutsiya va qonun normalariga sharh beradi; 6) sudlar tashabbusi bilan kiritilgan murojaatlarni ko‘rib chiqadi; 7) har yili konstitutsiyaviy qonuniylik holati haqida axborot taqdim etadi. Fuqarolar va yuridik shaxslar barcha sud himoyasi vositalaridan foydalanib bo‘lgach, o‘ziga nisbatan qo‘llanilgan qonunning Konstitutsiyaga muvofiqligi yuzasidan Konstitutsiyaviy sudga shikoyat bilan murojaat qilishga haqli. Qarori qat'iy va shikoyat qilinmaydi.`
  },
  {
    id: "m-134",
    number: 134,
    title: "134-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIII bob. Sud hokimiyati",
    text: `O‘zbekiston Respublikasi Oliy sudi fuqarolik, jinoiy, iqtisodiy va ma'muriy sud ishlarini yuritish sohasida sud hokimiyatining oliy organidir. Uning hujjatlari qat'iy va butun hududda majburiydir. Oliy sud quyi sudlarning sudlov faoliyati ustidan nazorat olib boradi. Raisi va o‘rinbosarlari Prezident taqdimiga binoan Senat tomonidan 5 yilga saylanadi (surunkasiga 2 muddatdan ortiq emas).`
  },
  {
    id: "m-135",
    number: 135,
    title: "135-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIII bob. Sud hokimiyati",
    text: `Sudyalar oliy kengashi sudyalar hamjamiyatining mustaqil organi bo‘lib, sudyalar korpusini shakllantirish va sud mustaqilligini ta'minlaydi. Raisi va o‘rinbosari Prezident taqdimiga binoan Senat tomonidan 5 yilga saylanadi (surunkasiga 2 muddatdan ortiq emas).`
  },
  {
    id: "m-136",
    number: 136,
    title: "136-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIII bob. Sud hokimiyati",
    text: `Sudyalar mustaqildirlar, faqat Konstitutsiya va qonunga bo‘ysunadilar; odil судловга (sudlovga) aralashish javobgarlikka sabab bo‘ladi. Sudyalar daxlsizdir, davlat ularning va oila a'zolarining xavfsizligini ta'minlaydi. Sudning qayta tashkil etilishi yoki tugatilishi sudyani ozod etishga asos bo‘lmaydi. Sudyalar senator, deputat, partiya a'zosi bo‘lishi va ilmiy-ijodiy-pedagogik faoliyatdan tashqari haq to‘lanadigan ish bilan shug‘ullanishi mumkin emas.`
  },
  {
    id: "m-137",
    number: 137,
    title: "137-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIII bob. Sud hokimiyati",
    text: `Hamma sudlarda ishlar ochiq ko‘riladi. Ishlarni yopiq majlisda tinglashga qonunda belgilangan hollardagina yo‘l qo‘yiladi.`
  },
  {
    id: "m-138",
    number: 138,
    title: "138-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIII bob. Sud hokimiyati",
    text: `Sud hokimiyatining hujjatlari barcha davlat organlari va boshqa tashkilotlar, mansabdor shaxslar hamda fuqarolar uchun majburiydir.`
  },
  {
    id: "m-139",
    number: 139,
    title: "139-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIII bob. Sud hokimiyati",
    text: `Sud ishlarini yuritish o‘zbek tilida, qoraqalpoq tilida yoki muayyan joydagi ko‘pchilik aholi so‘zlashadigan tilda yoxud qonunga muvofiq boshqa tilda olib boriladi. Tilni bilmaydigan shaxslarning tarjimon orqali tanishish va ona tilida so‘zlash huquqi ta'minlanadi.`
  },
  {
    id: "m-140",
    number: 140,
    title: "140-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIII bob. Sud hokimiyati",
    text: `Sudlarning faoliyatini moliyalashtirish faqat O‘zbekiston Respublikasining Davlat budjetidan amalga oshiriladi hamda odil sudlovni to‘liq va mustaqil amalga oshirish imkoniyatini ta'minlashi kerak.`
  },
  {
    id: "m-141",
    number: 141,
    title: "141-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIV bob. Advokatura",
    text: `Jismoniy va yuridik shaxslarga malakali yuridik yordam ko‘rsatish uchun advokatura faoliyat ko‘rsatadi. Advokatura qonuniylik, mustaqillik va o‘zini o‘zi boshqarish prinsiplariga asoslanadi.`
  },
  {
    id: "m-142",
    number: 142,
    title: "142-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXIV bob. Advokatura",
    text: `Advokat o‘z kasbiy vazifalarini amalga oshirayotganda uning faoliyatiga aralashishga yo‘l qo‘yilmaydi. Advokatga himoyasidagi shaxs bilan moneliksiz va xoli uchrashish sharoitlari ta'minlanadi. Advokatning sha'ni, qadr-qimmati va kasbiy faoliyati davlat himoyasidadir.`
  },
  {
    id: "m-143",
    number: 143,
    title: "143-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXV bob. Prokuratura",
    text: `O‘zbekiston Respublikasi hududida qonunlarning aniq va bir xilda bajarilishi ustidan nazoratni O‘zbekiston Respublikasining Bosh prokurori va unga bo‘ysunuvchi prokurorlar amalga oshiradi.`
  },
  {
    id: "m-144",
    number: 144,
    title: "144-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXV bob. Prokuratura",
    text: `Prokuratura organlarining yagona markazlashtirilgan tizimiga Bosh prokuror boshchilik qiladi. Qoraqalpog‘iston prokurori Bosh prokuror bilan kelishilgan holda Qoraqalpog‘iston oliy vakillik organi tomonidan, viloyat, tuman va shahar prokurorlari Bosh prokuror tomonidan tayinlanadi. Vakolat muddati – 5 yil. Bir shaxs surunkasiga 2 muddatdan ortiq Bosh prokuror bo‘lishi mumkin emas.`
  },
  {
    id: "m-145",
    number: 145,
    title: "145-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXV bob. Prokuratura",
    text: `Prokuratura organlari o‘z vakolatlarini boshqa davlat organlari, tashkilotlar va mansabdor shaxslardan mustaqil ravishda, faqat Konstitutsiya va qonunlarga bo‘ysungan holda amalga oshiradi. Prokurorlar vakolat davrida siyosiy partiyalar va siyosiy birlashmalarga a'zolikni to‘xtatib turadi.`
  },
  {
    id: "m-146",
    number: 146,
    title: "146-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXV bob. Prokuratura",
    text: `Jinoyatchilikka qarshi kurash bo‘yicha tezkor-qidiruv, tergov va boshqa maxsus vazifalarni mustaqil bajaruvchi xususiy tashkilotlar va jamoat birlashmalarini tuzish taqiqlanadi. Huquqni muhofaza qiluvchi organlarga jamoat tashkilotlari va fuqarolar yordam ko‘rsatishi mumkin.`
  },
  {
    id: "m-147",
    number: 147,
    title: "147-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXVI bob. Moliya, pul va bank tizimi",
    text: `O‘zbekiston Respublikasi o‘zining yagona moliya, pul va bank tizimiga ega.`
  },
  {
    id: "m-148",
    number: 148,
    title: "148-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXVI bob. Moliya, pul va bank tizimi",
    text: `Davlat budjeti respublika budjetidan, Qoraqalpog‘iston Respublikasi budjetidan va mahalliy budjetlardan iboratdir. Budjetni shakllantirish va ijro etish ochiqlik va shaffoflik prinsiplari asosida amalga oshiriladi; fuqarolar va fuqarolik jamiyati institutlari budjet ustidan jamoatchilik nazoratini amalga oshiradi.`
  },
  {
    id: "m-149",
    number: 149,
    title: "149-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXVI bob. Moliya, pul va bank tizimi",
    text: `O‘zbekiston Respublikasi hududida yagona soliq tizimi amal qiladi. Soliqlarni joriy qilish huquqi O‘zbekiston Respublikasining Oliy Majlisiga tegishlidir.`
  },
  {
    id: "m-150",
    number: 150,
    title: "150-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXVI bob. Moliya, pul va bank tizimi",
    text: `O‘zbekiston Respublikasining pul birligi so‘mdir. So‘m butun hududda yagona cheklanmagan qonuniy to‘lov vositasidir. Markaziy bank pul belgilarini muomalaga kiritish va muomaladan chiqarishda mutlaq huquqqa ega.`
  },
  {
    id: "m-151",
    number: 151,
    title: "151-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXVI bob. Moliya, pul va bank tizimi",
    text: `Bank tizimi Markaziy bank va banklardan iborat. Markaziy bank pul-kredit va valyuta siyosatini ishlab chiqadi va amalga oshiradi, banklar faoliyatini tartibga soladi, bank va to‘lov tizimlari barqarorligini ta'minlaydi hamda o‘z vazifalarini bajarishda mustaqildir.`
  },
  {
    id: "m-152",
    number: 152,
    title: "152-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXVII bob. Mudofaa va xavfsizlik",
    text: `O‘zbekiston Respublikasi Qurolli Kuchlari davlat suverenitetini va hududiy yaxlitligini, aholining tinch hayoti va xavfsizligini himoya qilish uchun tuziladi.`
  },
  {
    id: "m-153",
    number: 153,
    title: "153-modda",
    section: "BESHINCHI BO‘LIM. DAVLAT HOKIMIYATINING TASHKIL ETILISHI",
    chapter: "XXVII bob. Mudofaa va xavfsizlik",
    text: `O‘zbekiston Respublikasi o‘z xavfsizligini ta'minlash uchun yetarli darajada Qurolli Kuchlariga ega.`
  },
  {
    id: "m-154",
    number: 154,
    title: "154-modda",
    section: "OLTINCHI BO‘LIM. KONSTITUTSIYANI O‘ZGARTIRISH TARTIBI",
    chapter: "Konstitutsiyani o‘zgartirish tartibi",
    text: `Konstitutsiyaga o‘zgartirish va qo‘shimchalar Qonunchilik palatasi deputatlari va Senat a'zolari umumiy sonining kamida 2/3 qismi ovozi bilan qabul qilingan konstitutsiyaviy qonun yoki referendum bilan kiritiladi. Ushbu Konstitutsiya 1-moddasining va ushbu modda ikkinchi qismining qoidalari qayta ko‘rib chiqilishi mumkin emas.`
  },
  {
    id: "m-155",
    number: 155,
    title: "155-modda",
    section: "OLTINCHI BO‘LIM. KONSTITUTSIYANI O‘ZGARTIRISH TARTIBI",
    chapter: "Konstitutsiyani o‘zgartirish tartibi",
    text: `Oliy Majlis tegishli taklif kiritilgandan keyin 6 oy mobaynida keng muhokamani hisobga olgan holda konstitutsiyaviy qonun qabul qilishi mumkin. Agar Oliy Majlis taklifni rad etsa, taklif 1 yil o‘tgandan keyingina qayta kiritilishi mumkin.`
  },
  {
    id: "q-2-11",
    number: 999,
    title: "Konstitutsiyaviy qonunning 2–11-moddalari (Kuchga kirishi va o‘tish qoidalari)",
    section: "KONSTITUTSIYAVIY QONUNNING YAKUNIY VA O‘TISH QOIDALARI",
    chapter: "Kuchga kirishi va ijro mexanizmlari (2–11-moddalar)",
    text: `2-modda: Ushbu Konstitutsiyaviy Qonun referendum yakunlari Markaziy saylov komissiyasi tomonidan rasmiy e'lon qilingan kundan kuchga kiradi.
3-modda: Avval amalda bo‘lgan qonunlar Konstitutsiyaning yangi tahririga zid bo‘lmagan qismida qo‘llaniladi.
4-modda: Konstitutsiya normalari tegishli qonunlar qabul qilinishidan qat'i nazar to‘g‘ridan-to‘g‘ri amal qiladi.
5-modda: Amaldagi Oliy Majlis yangi vakolatlarga muvofiq ishlaydi; Senat a'zolari soni bo‘yicha yangi qoida 2024-yilgi Senat shakllanishidan kuchga kiradi.
6-modda: Hokimning bir vaqtda Kengash raisi bo‘lmasligi qoidasi viloyatlar va Toshkent shahrida 2024-yilgi saylov yakunlaridan, tuman va shaharlarda 2026-yil 1-yanvardan amalga kiritiladi.
7-modda: Vakolat muddatlari va saylanish tartibi bo‘yicha yangi qoidalar amaldagi mansabdor shaxslarga ham teng qo‘llaniladi (avvalgi muddatlar sonidan qat'i nazar saylanishga haqli); Konstitutsiyaviy sudning amaldagi sudyalari o‘z muddati tugagunicha ishlaydi.
8-modda: Ushbu qonunga o‘zgartirishlar parlamentning 2/3 ovozi yoki referendum bilan kiritiladi.
9–11-moddalar: Vazirlar Mahkamasi 2–3 oy ichida qonunchilikni muvofiqlashtirish va ijtimoiy-iqtisodiy majburiyatlarni ta'minlash dasturlarini ishlab chiqadi; Oliy Majlis palatalari 1–2 oy ichida matnni nashr etadi va targ‘ibot choralarini ko‘radi; Oliy sud 3 oy ichida Konstitutsiyani to‘g‘ridan-to‘g‘ri qo‘llash bo‘yicha Plenum qarorini qabul qiladi.`
  }
];
