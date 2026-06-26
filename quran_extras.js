/* ============================================================
   نور الهدى - ملف الميزات الإضافية
   - تصنيف موحّد للأحاديث (18 فئة)
   - تفسير آية بآية (من API التفاسير)
   - معاني كلمات القرآن (قاموس مدمج)
   ============================================================ */

/* ---------- 1) التصنيف الموحّد للأحاديث ---------- */
const UNIFIED_CATEGORIES = {
  aqeedah:    { name: "العقيدة والإيمان",        icon: "fa-star-and-crescent", color: "#2e8b57", desc: "أحاديث التوحيد والإيمان والإسلام والكفر والنفاق والملائكة" },
  salah:      { name: "الصلاة",                 icon: "fa-mosque",            color: "#1e6091", desc: "أحاديث الصلاة والوضوء والأذان والجمعة والمساجد" },
  sawm:       { name: "الصيام",                 icon: "fa-moon",              color: "#5d3a8e", desc: "أحاديث الصيام ورمضان والسحور والإفطار" },
  zakat:      { name: "الزكاة والصدقة",        icon: "fa-hand-holding-heart",color: "#b56576", desc: "أحاديث الزكاة والصدقة والإنفاق وإيتاء المال" },
  hajj:       { name: "الحج والعمرة",          icon: "fa-kaaba",             color: "#d4af37", desc: "أحاديث الحج والعمرة والمشاعر المقدسة" },
  quran:      { name: "القرآن الكريم",          icon: "fa-book-quran",        color: "#0d6e5e", desc: "أحاديث تلاوة القرآن وحفظه وتعليمه وفضله" },
  ilm:        { name: "العلم والدعوة",          icon: "fa-graduation-cap",    color: "#34495e", desc: "أحاديث طلب العلم وتعليمه والسنة النبوية" },
  dua:        { name: "الدعاء والذكر",          icon: "fa-hands-praying",     color: "#c08040", desc: "أحاديث الدعاء والأذكار والتسبيح والاستغفار" },
  akhlaq:     { name: "الأخلاق والقيم",         icon: "fa-heart",             color: "#e74c3c", desc: "أحاديث الصدق والأمانة والحياء والتواضع والكرم" },
  muamalat:   { name: "التعامل مع الناس",       icon: "fa-people-group",      color: "#3498db", desc: "أحاديث الرفق والرحمة والعدل وصلة الرحم وحقوق الناس" },
  usrah:      { name: "الأسرة",                 icon: "fa-house-chimney",     color: "#9b59b6", desc: "أحاديث الزوجين والأولاد وبر الوالدين" },
  akhirah:    { name: "الآخرة",                 icon: "fa-hourglass-end",     color: "#e67e22", desc: "أحاديث الجنة والنار والحساب والبعث" },
  tawbah:     { name: "التوبة والاستغفار",      icon: "fa-droplet",           color: "#16a085", desc: "أحاديث التوبة والرجوع إلى الله" },
  nawaafil:   { name: "النوافل والطاعات",       icon: "fa-seedling",          color: "#27ae60", desc: "أحاديث النوافل وقيام الليل والتطوع" },
  kabair:     { name: "الكبائر والمعاصي",       icon: "fa-ban",               color: "#c0392b", desc: "أحاديث الكبائر والذنوب والمعاصي" },
  food:       { name: "الأكل والشرب",           icon: "fa-utensils",          color: "#795548", desc: "أحاديث آداب الطعام والشراب" },
  sabr:       { name: "الصبر والابتلاء",        icon: "fa-mountain",          color: "#7f8c8d", desc: "أحاديث الصبر على البلاء والابتلاءات" },
  general:    { name: "مواضيع عامة",            icon: "fa-circle-info",       color: "#95a5a6", desc: "أحاديث عامة لا تندرج تحت تصنيف محدد" }
};

// تحويل التصنيفات القديمة إلى الجديدة
const OLD_TO_NEW = {
  "الإيمان":"aqeedah","الإسلام":"aqeedah","النية":"aqeedah","الهداية":"aqeedah","الملائكة":"aqeedah",
  "الدين":"aqeedah","المسلم":"aqeedah","القوة":"aqeedah","المسؤولية":"aqeedah","الولاء":"aqeedah","الإجلال":"aqeedah",
  "الصلاة":"salah","الجمعة":"salah","الطهارة":"salah","المشي إلى المسجد":"salah",
  "الصيام":"sawm","رمضان":"sawm",
  "الصدقة":"zakat","الصدقة الجارية":"zakat","العمل الصالح":"zakat",
  "الحج":"hajj",
  "القرآن":"quran",
  "العلم":"ilm","السنة":"ilm",
  "الدعاء":"dua","الذكر":"dua","الصلاة على النبي":"dua","الإخلاص":"dua","الشكر":"dua",
  "الأخلاق":"akhlaq","الصدق":"akhlaq","الحكم":"akhlaq","الحياء":"akhlaq","الإحسان":"akhlaq","العفو":"akhlaq",
  "العفو والصدقة":"akhlaq","العفة":"akhlaq","العفة والصبر":"akhlaq","اللسان":"akhlaq","الكبر":"akhlaq","التواضع":"akhlaq",
  "الإتقان":"akhlaq","القناعة":"akhlaq","المحبة":"akhlaq","الرضا":"akhlaq","الكرم":"akhlaq","التوكل":"akhlaq",
  "الجهاد":"akhlaq","البلاغة":"akhlaq","الاستمرار":"akhlaq","الخاتمة":"akhlaq","العافية":"akhlaq","الزهد":"akhlaq",
  "الرحمة":"muamalat","صلة الرحم":"muamalat","الرحم":"muamalat","الرفق":"muamalat","العدل":"muamalat","الأخوة":"muamalat",
  "الصحبة":"muamalat","الجار":"muamalat","الجار والضيف":"muamalat","المعروف":"muamalat","الظلم":"muamalat",
  "الزواج":"usrah","الأسرة":"usrah","النساء":"usrah","عقوق الوالدين":"usrah",
  "الجنة":"akhirah","النار":"akhirah","الجنة والنار":"akhirah","يوم القيامة":"akhirah","الآخرة":"akhirah",
  "الموت":"akhirah","الجزاء":"akhirah","الدنيا":"akhirah","المغفرة":"akhirah",
  "التوبة":"tawbah","التوبة والطهارة":"tawbah","الاستغفار":"tawbah",
  "النوافل":"nawaafil",
  "الكبائر":"kabair","الحلال والحرام":"kabair","الأحكام":"kabair","الحسنات والسيئات":"kabair",
  "الأكل":"food",
  "الصبر":"sabr",
  "عام":"general","التقوى":"general"
};

// الكلمات المفتاحية لكل فئة
const CATEGORY_KEYWORDS = {
  aqeedah: ["إيمان","كفر","نفاق","توحيد","الشرك","الإسلام","كفار","منافق","ملائكة","يمان","شهادة أن لا إله"],
  salah: ["صلاة","صلوات","فجر","ظهر","عصر","مغرب","عشاء","جمعة","جماعة","الركوع","سجود","طهور","وضوء","الأذان","إقامة","مسجد","صلى","يؤم","يصلون","صليت","إمام"],
  sawm: ["صيام","صوم","رمضان","صائم","إفطار","سحور","فطر"],
  zakat: ["زكاة","صدقة","صدقات","إنفاق","نفقة","الفقراء","مسكين"],
  hajj: ["حج","عمرة","الكعبة","عرفة","مزدلفة","طواف","صفا","مروة"],
  quran: ["قرآن","آية","سورة","تلاوة","حافظ","تعلموه","يقرأ","قراءته","حفظ"],
  ilm: ["علم","عالم","تعلم","فقه","السنة","حديث","العلماء","دعوة","داعية"],
  dua: ["دعاء","دعا","أدعو","استغفار","استغفر","ذكر","سبحان","الحمد","تهليل","تكبير","تحميد","تسبيح","صل على"],
  akhlaq: ["صدق","كذب","أمانة","خيانة","حياء","كبر","تواضع","غش","الأمانة","الصدق","الحياء","التواضع","الأخلاق","خلق"],
  muamalat: ["رحم","رحمة","الرحمن","جار","صلة الرحم","أخيه","الناس","الإحسان","الرفق","العدل","حقوق","جيران"],
  usrah: ["زوجة","زوج","زواج","أولاد","ابن","بنت","أم","أب","والدين","عقوق","أسرة","الأم","الأب"],
  akhirah: ["جنة","نار","جهنم","عذاب","ثواب","جزاء","آخرة","قيامة","حساب","صراط","الجنة","النار","الموت","البعث"],
  tawbah: ["توبة","تائب","تاب","استغفار","استغفر","مغفرة"],
  nawaafil: ["نافلة","نوافل","صدقة","طوع","تطوع","صلة","قيام الليل","تهجد"],
  kabair: ["كبيرة","كبائر","معصية","معاصي","ذنب","آثام","ذنوب","فاحشة","منكر","حرام","الكبائر"],
  food: ["أكل","شرب","طعام","شراب","مائدة","إفطار","الأكل","الشرب"],
  sabr: ["صبر","صابر","صابرين","البلاء","ابتلاء"],
  general: []
};

// الدالة الرئيسية: تصنيف حديث إلى فئة موحدة
function classifyHadith(hadith) {
  // أولاً: إذا كان التصنيف الحالي موجوداً في القاموس، نستخدمه
  if (hadith.category && OLD_TO_NEW[hadith.category]) {
    return OLD_TO_NEW[hadith.category];
  }
  // ثانياً: تصنيف آلي بناءً على الكلمات المفتاحية
  const text = hadith.text || "";
  let best = "general";
  let maxScore = 0;
  for (const cat in CATEGORY_KEYWORDS) {
    const kws = CATEGORY_KEYWORDS[cat];
    if (!kws.length) continue;
    let score = 0;
    for (const kw of kws) {
      if (text.indexOf(kw) !== -1) score++;
    }
    if (score > maxScore) { maxScore = score; best = cat; }
  }
  return best;
}

// تصنيف جميع الأحاديث
function classifyAllHadiths(list) {
  return list.map(h => ({ ...h, _category: classifyHadith(h), originalCategory: h.category }));
}

// إحصاء عدد الأحاديث في كل فئة
function countByCategory(classifiedList) {
  const counts = {};
  classifiedList.forEach(h => {
    counts[h._category] = (counts[h._category] || 0) + 1;
  });
  return counts;
}

/* ---------- 2) تفسير الآيات (من API القرآن) ---------- */
const TAFSIR_SOURCES = {
  muyassar:   { id: "ar.muyassar",   name: "تفسير الميسر" },
  jalalayn:   { id: "ar.jalalayn",   name: "تفسير الجلالين" },
  tabari:     { id: "ar.tabari",     name: "تفسير الطبري" },
  qurtubi:    { id: "ar.qurtubi",    name: "تفسير القرطبي" },
  ibnkathir:  { id: "ar.ibnkathir",  name: "تفسير ابن كثير" }
};

const tafsirCache = {};

async function fetchAyahTafsir(surahNumber, ayahNumber, source) {
  source = source || "muyassar";
  const key = source + ":" + surahNumber + ":" + ayahNumber;
  if (tafsirCache[key]) return tafsirCache[key];
  try {
    const tafsirId = (TAFSIR_SOURCES[source] && TAFSIR_SOURCES[source].id) || TAFSIR_SOURCES.muyassar.id;
    const res = await fetch("https://api.alquran.cloud/v1/ayah/" + surahNumber + ":" + ayahNumber + "/" + tafsirId);
    const data = await res.json();
    if (data.code === 200 && data.data && data.data.text) {
      tafsirCache[key] = data.data.text;
      return data.data.text;
    }
    return null;
  } catch (e) {
    return null;
  }
}
