/* =========================================================
   منصة «مذاكرتي» التعليمية — المحرك الأساسي (Vanilla JS)
   المرحلة الأولى MVP | جميع البيانات محفوظة محلياً في المتصفح
   ========================================================= */

const STORAGE_KEYS = {
  tasks: "mozakrty_tasks_v1",
  attempts: "mozakrty_attempts_v1",
  favorites: "mozakrty_favorites_v1",
  notes: "mozakrty_community_notes_v1",
  profile: "mozakrty_profile_v1",
};

const STAGES = [
  { id: "primary", name: "المرحلة الابتدائية", grades: "الصف الرابع - السادس", desc: "تأسيس مبسط في اللغة العربية، الرياضيات، والعلوم بأساليب ممتعة." },
  { id: "prep", name: "المرحلة الإعدادية", grades: "الصف الأول - الثالث الإعدادي", desc: "ملخصات مركزة، خرائط ذهنية، وتدريبات متدرجة على الامتحانات." },
  { id: "secondary", name: "المرحلة الثانوية", grades: "الأول - الثالث الثانوي", desc: "بنوك أسئلة شاملة، مراجعات نهائية، وتنظيم وقت ذكي." },
  { id: "baccalaureate", name: "البكالوريا", grades: "المسارات العلمية والأدبية", desc: "تغطية منظمة للمفاهيم الأساسية وأسئلة الفهم والتحليل." },
  { id: "university", name: "المرحلة الجامعية", grades: "الكليات العلمية والنظرية", desc: "ملاحظات محاضرات، مراجعة مصطلحات، وإدارة مشاريع ومواعيد امتحانات." },
];

const WEEK_DAYS = ["السبت", "الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];

// محتوى تعليمي تجريبي منظم — بدون نسب أي شرح لمدرس بدون إذن
const LIBRARY_ITEMS = [
  {
    id: "lib-1",
    title: "أساسيات الكسور والعمليات عليها",
    stage: "primary",
    grade: "الصف الخامس الابتدائي",
    subject: "الرياضيات",
    unit: "الوحدة الأولى",
    lesson: "الكسور الاعتيادية",
    type: "ملخص",
    duration: "10 دقائق قراءة",
    summary: `أهم القواعد الأساسية:\n• لتوحيد المقامات نجد المضاعف المشترك الأصغر للمقامين.\n• عند جمع أو طرح كسرين لهما نفس المقام نجمع أو نطرح البسط فقط ويبقى المقام ثابتاً.\n• لضرب كسرين: نضرب البسط في البسط والمقام في المقام.\n• لقسمة كسرين: نثبت الكسر الأول ونحوّل القسمة لضرب ونقلب الكسر الثاني.\n\nمثال سريع:\n1/2 + 1/4 = 2/4 + 1/4 = 3/4.`,
  },
  {
    id: "lib-2",
    title: "دورة المياه في الطبيعة",
    stage: "primary",
    grade: "الصف السادس الابتدائي",
    subject: "العلوم",
    unit: "الوحدة الثانية",
    lesson: "الماء والبيئة",
    type: "مذكرة",
    duration: "8 دقائق قراءة",
    summary: `مراحل دورة المياه:\n1. التبخر: تحول الماء السائل إلى بخار بفعل حرارة الشمس.\n2. التكاثف: تحول بخار الماء إلى قطرات صغيرة مكوناً السحب.\n3. الهطول: سقوط الماء على شكل أمطار أو برد أو ثلج.\n4. التجمع والجريان السطحي: عودة الماء إلى الأنهار والبحار والمياه الجوفية.`,
  },
  {
    id: "lib-3",
    title: "ملخص أنواع الخبر في الجملة الاسمية",
    stage: "prep",
    grade: "الصف الأول الإعدادي",
    subject: "اللغة العربية",
    unit: "النحو",
    lesson: "أنواع الخبر",
    type: "ملخص",
    duration: "12 دقيقة قراءة",
    summary: `ينقسم الخبر إلى ثلاثة أنواع:\n• خبر مفرد: كلمة واحدة ليست جملة ولا شبه جملة (مثال: العلمُ نورٌ).\n• خبر جملة (اسمية أو فعلية): لا بد أن يشتمل على رابط يعود على المبتدأ (مثال: مصرُ تاريخُها عريقٌ / الطالبُ يذاكرُ).\n• خبر شبه جملة: جار ومجرور أو ظرف (مثال: الكتابُ في الحقيبةِ).`,
  },
  {
    id: "lib-4",
    title: "قوانين الحركة والسرعة المنتظمة",
    stage: "prep",
    grade: "الصف الثالث الإعدادي",
    subject: "العلوم",
    unit: "الوحدة الأولى",
    lesson: "الحركة في اتجاه واحد",
    type: "PDF",
    duration: "15 دقيقة قراءة",
    summary: `القانون الأساسي:\nالسرعة (ع) = المسافة (ف) ÷ الزمن (ز)\n\n• السرعة المنتظمة: يقطع الجسم مسافات متساوية في أزمنة متساوية.\n• السرعة المتوسطة = المسافة الكلية ÷ الزمن الكلي.\n• العجلة (ج) = (السرعة النهائية - السرعة الابتدائية) ÷ الزمن.\n\nوحدة قياس السرعة: م/ث أو كم/س (للتحويل من كم/س إلى م/ث نضرب في 5/18).`,
  },
  {
    id: "lib-5",
    title: "قوانين نيوتن الثلاثة للحركة",
    stage: "secondary",
    grade: "الصف الأول الثانوي",
    subject: "الفيزياء",
    unit: "الباب الثاني",
    lesson: "القوة والحركة",
    type: "ملخص",
    duration: "14 دقيقة قراءة",
    summary: `1. القانون الأول (القصور الذاتي): يبقى الجسم الساكن ساكناً والمتحرك بسرعة منتظمة كذلك ما لم تؤثر عليه قوة محصلة.\n2. القانون الثاني: القوة المحصلة = الكتلة × العجلة (F = m × a).\n3. القانون الثالث: لكل فعل رد فعل مساوٍ له في المقدار ومضاد له في الاتجاه.\n\nوحدة القوة: النيوتن (kg·m/s²).`,
  },
  {
    id: "lib-6",
    title: "الروابط الكيميائية: الأيونية والتساهمية",
    stage: "secondary",
    grade: "الصف الثاني الثانوي",
    subject: "الكيمياء",
    unit: "الباب الثالث",
    lesson: "الروابط وأشكال الجزيئات",
    type: "مذكرة",
    duration: "16 دقيقة قراءة",
    summary: `• الرابطة الأيونية: تنشأ بين فلز يفقد إلكترونات ولافلز يكتسبها (مثال: NaCl).\n• الرابطة التساهمية: تنشأ بين لافلزين عبر المشاركة بالإلكترونات.\n  - غير قطبية: فرق السالبية صفر تقريباً.\n  - قطبية: فرق السالبية أكبر من 0.4 وأقل من 1.7 تقريباً.\n• الرابطة التناسقية: يقدم فيها أحد الذرتين زوجاً حراً من الإلكترونات.`,
  },
  {
    id: "lib-7",
    title: "أساسيات التفاضل والمشتقة الأولى",
    stage: "secondary",
    grade: "الصف الثالث الثانوي",
    subject: "الرياضيات",
    unit: "التفاضل والتكامل",
    lesson: "قواعد الاشتقاق",
    type: "PDF",
    duration: "20 دقيقة قراءة",
    summary: `أهم قواعد الاشتقاق:\n• مشتقة الثابت = صفر.\n• مشتقة xⁿ = n · xⁿ⁻¹.\n• مشتقة حاصل ضرب دالتين = (الأولى × مشتقة الثانية) + (الثانية × مشتقة الأولى).\n• مشتقة خارج قسمة دالتين = (المقام × مشتقة البسط - البسط × مشتقة المقام) ÷ المقام².\n\nقاعدة السلسلة: dy/dx = (dy/du) · (du/dx).`,
  },
  {
    id: "lib-8",
    title: "منهجية تحليل النصوص الأدبية والفكرية",
    stage: "baccalaureate",
    grade: "البكالوريا",
    subject: "اللغة العربية",
    unit: "المهارات التحليلية",
    lesson: "كتابة المقال النقدي",
    type: "ملخص",
    duration: "12 دقيقة قراءة",
    summary: `خطوات التحليل المنهجي:\n1. قراءة أولية لتحديد الفكرة العامة وسياق النص.\n2. استخراج الأفكار الرئيسية وتقسيم النص إلى فقرات دلالية.\n3. تحليل الأسلوب (الحجج، الصور البلاغية، الألفاظ المفتاحية).\n4. بناء مقدمة واضحة، ثم عرض مترابط بالأدلة، وخاتمة تلخص الرأي النقدي.`,
  },
  {
    id: "lib-9",
    title: "مقدمة في الاحتمالات والتوزيع الطبيعي",
    stage: "baccalaureate",
    grade: "البكالوريا",
    subject: "الرياضيات",
    unit: "الإحصاء والاحتمالات",
    lesson: "التوزيع الطبيعي",
    type: "فيديو مرجعي",
    duration: "18 دقيقة",
    summary: `ملخص سريع لخصائص التوزيع الطبيعي:\n• منحنى متماثل على شكل جرس حول الوسط الحسابي (μ).\n• قاعدة 68-95-99.7:\n  - 68% من القيم ضمن ±1 انحراف معياري (σ).\n  - 95% ضمن ±2 انحراف معياري.\n  - 99.7% ضمن ±3 انحراف معياري.\n• يتم استخدام القيمة المعيارية: Z = (X - μ) ÷ σ.`,
  },
  {
    id: "lib-10",
    title: "هيكلة البحث العلمي وتوثيق المراجع",
    stage: "university",
    grade: "المرحلة الجامعية",
    subject: "مهارات البحث العلمي",
    unit: "منهجية البحث",
    lesson: "كتابة الورقة البحثية",
    type: "مذكرة",
    duration: "15 دقيقة قراءة",
    summary: `العناصر الأساسية للبحث العلمي:\n1. العنوان الواضح والمحدد.\n2. الملخص (Abstract): نظرة موجزة للهدف والمنهج والنتيجة.\n3. المقدمة وإشكالية البحث وأسئلته.\n4. الإطار النظري والدراسات السابقة.\n5. المنهجية وأدوات جمع البيانات.\n6. النتائج والمناقشة ثم التوصيات والمراجع الموثقة (APA / IEEE).`,
  },
  {
    id: "lib-11",
    title: "مقدمة في هياكل البيانات (Arrays & Linked Lists)",
    stage: "university",
    grade: "المرحلة الجامعية",
    subject: "علوم الحاسب",
    unit: "هياكل البيانات",
    lesson: "المصفوفات والقوائم المتصلة",
    type: "ملخص",
    duration: "17 دقيقة قراءة",
    summary: `مقارنة سريعة:\n• المصفوفة (Array): تخزين متجاور في الذاكرة، الوصول للعنصر بالفهرس O(1)، الإدراج والحذف بالمنتصف O(n).\n• القائمة المتصلة (Linked List): كل عقدة تحتوي على قيمة ومؤشر للعقدة التالية، حجمها ديناميكي، الإدراج في البداية O(1)، لكن الوصول لعنصر معين O(n).`,
  },
  {
    id: "lib-12",
    title: "أهم المصطلحات التاريخية في القرن العشرين",
    stage: "secondary",
    grade: "الصف الثالث الثانوي",
    subject: "التاريخ",
    unit: "التاريخ الحديث",
    lesson: "مفاهيم ومصطلحات",
    type: "صورة تعليمية / خريطة",
    duration: "10 دقائق قراءة",
    summary: `مصطلحات محورية متكررة:\n• الاستقطاب الدولي: انقسام العالم إلى معسكرين متنافسين.\n• الحرب الباردة: صراع سياسي واقتصادي وفكري دون مواجهة عسكرية مباشرة.\n• حركة عدم الانحياز: تكتل دولي رفض الانضمام لأي من المعسكرين.\n• سياسة الأمر الواقع: فرض أوضاع جديدة بالقوة قبل التفاوض.`,
  },
];

// بنك أسئلة تجريبي متعدد المراحل والأنواع (MCQ / صح وخطأ / مقالي)
const QUESTIONS_BANK = [
  {
    id: "q-1",
    stage: "primary",
    subject: "الرياضيات",
    type: "mcq",
    question: "ما ناتج جمع الكسرين: 1/2 + 1/4 ؟",
    options: ["2/6", "3/4", "1/4", "2/4"],
    correctIndex: 1,
    explanation: "نوحد المقام إلى 4 فتصبح 2/4 + 1/4 = 3/4.",
  },
  {
    id: "q-2",
    stage: "primary",
    subject: "العلوم",
    type: "tf",
    question: "تحدث عملية التكاثف عندما يتحول بخار الماء إلى قطرات سائل مكوناً السحب.",
    options: ["صح", "خطأ"],
    correctIndex: 0,
    explanation: "صحيح، التكاثف هو تحول بخار الماء إلى سائل نتيجة انخفاض درجة الحرارة.",
  },
  {
    id: "q-3",
    stage: "prep",
    subject: "اللغة العربية",
    type: "mcq",
    question: "في جملة «الطالبُ يذاكرُ دروسَه»، ما نوع الخبر؟",
    options: ["خبر مفرد", "خبر جملة اسمية", "خبر جملة فعلية", "خبر شبه جملة"],
    correctIndex: 2,
    explanation: "الخبر هو «يذاكرُ دروسَه»، وهو فعل وفاعل ومفعول به؛ لذا نوعه خبر جملة فعلية.",
  },
  {
    id: "q-4",
    stage: "prep",
    subject: "العلوم",
    type: "mcq",
    question: "جسم قطع مسافة 120 متراً في زمن قدره 6 ثوانٍ، فما سرعته؟",
    options: ["15 م/ث", "20 م/ث", "25 م/ث", "30 م/ث"],
    correctIndex: 1,
    explanation: "السرعة = المسافة ÷ الزمن = 120 ÷ 6 = 20 م/ث.",
  },
  {
    id: "q-5",
    stage: "prep",
    subject: "العلوم",
    type: "tf",
    question: "للتحويل من كم/س إلى م/ث نضرب في 18/5.",
    options: ["صح", "خطأ"],
    correctIndex: 1,
    explanation: "خطأ، للتحويل من كم/س إلى م/ث نضرب في 5/18.",
  },
  {
    id: "q-6",
    stage: "secondary",
    subject: "الفيزياء",
    type: "mcq",
    question: "وفقاً لقانون نيوتن الثاني، إذا أثرت قوة محصلة 20 نيوتن على جسم كتلته 4 كجم، فإن عجلته تساوي:",
    options: ["2 م/ث²", "4 م/ث²", "5 م/ث²", "80 م/ث²"],
    correctIndex: 2,
    explanation: "a = F ÷ m = 20 ÷ 4 = 5 م/ث².",
  },
  {
    id: "q-7",
    stage: "secondary",
    subject: "الكيمياء",
    type: "tf",
    question: "الرابطة الأيونية تنشأ غالباً بين فلز ولافلز نتيجة فقد واكتساب الإلكترونات.",
    options: ["صح", "خطأ"],
    correctIndex: 0,
    explanation: "صحيح، يفقد الفلز إلكترونات ويكتسبها اللافلز فينشأ تجاذب كهربائي.",
  },
  {
    id: "q-8",
    stage: "secondary",
    subject: "الرياضيات",
    type: "mcq",
    question: "ما مشتقة الدالة f(x) = x³ بالنسبة إلى x ؟",
    options: ["x²", "3x", "3x²", "3x³"],
    correctIndex: 2,
    explanation: "بتطبيق قاعدة القوة: d/dx(x³) = 3x².",
  },
  {
    id: "q-9",
    stage: "secondary",
    subject: "الفيزياء",
    type: "essay",
    question: "سؤال مقالي: اذكر مثالاً حياتياً واحداً يوضح قانون نيوتن الأول (القصور الذاتي).",
    explanation: "إجابة نموذجية مقترحة: اندفاع ركاب الحافلة للأمام عند التوقف المفاجئ، أو ثبات عملة معدنية فوق ورقة تُسحب بسرعة.",
  },
  {
    id: "q-10",
    stage: "baccalaureate",
    subject: "الرياضيات",
    type: "mcq",
    question: "في التوزيع الطبيعي، ما النسبة التقريبية للقيم الواقعة ضمن ±1 انحراف معياري حول الوسط؟",
    options: ["50%", "68%", "95%", "99.7%"],
    correctIndex: 1,
    explanation: "بحسب قاعدة 68-95-99.7 فإن حوالي 68% من البيانات تقع ضمن ±1σ.",
  },
  {
    id: "q-11",
    stage: "university",
    subject: "علوم الحاسب",
    type: "mcq",
    question: "ما التعقيد الزمني للوصول إلى عنصر بالفهرس (Index) داخل المصفوفة (Array)؟",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    correctIndex: 0,
    explanation: "لأن عناصر المصفوفة مخزنة بشكل متجاور في الذاكرة، يُحسب عنوان أي عنصر مباشرة في زمن ثابت O(1).",
  },
  {
    id: "q-12",
    stage: "university",
    subject: "مهارات البحث العلمي",
    type: "essay",
    question: "سؤال مقالي: ما الفرق الأساسي بين المقدمة والملخص (Abstract) في الورقة البحثية؟",
    explanation: "إجابة نموذجية مقترحة: الملخص يعطي صورة شاملة ومختصرة جداً للبحث بالكامل (الهدف، المنهج، وأبرز النتائج)، بينما المقدمة تمهد للموضوع وتطرح إشكالية البحث وأهميته.",
  },
];

// ---------- أدوات التخزين المحلي ----------
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getStageName(stageId) {
  const found = STAGES.find((s) => s.id === stageId);
  return found ? found.name : stageId;
}

// ---------- تنبيه عائم Toast ----------
function showToast(message) {
  let toast = document.getElementById("globalToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "globalToast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// ---------- تهيئة القائمة الجانبية على الموبايل ----------
function initNavigation() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// ---------- الصفحة الرئيسية ----------
function initHomePage() {
  const stagesGrid = document.getElementById("stagesGrid");
  if (stagesGrid) {
    stagesGrid.innerHTML = STAGES.map(
      (s) => `
      <article class="card stage-card">
        <div>
          <span class="badge badge-gold">${s.grades}</span>
          <h3 style="margin-top:0.75rem;">${s.name}</h3>
          <p>${s.desc}</p>
        </div>
        <a href="pages/library.html?stage=${s.id}" class="btn btn-outline btn-sm" style="align-self:flex-start;">تصفح المواد</a>
      </article>`
    ).join("");
  }

  const latestGrid = document.getElementById("latestLibraryGrid");
  if (latestGrid) {
    latestGrid.innerHTML = LIBRARY_ITEMS.slice(0, 6)
      .map(
        (item) => `
      <article class="card lesson-card">
        <div class="lesson-meta">
          <span class="badge">${getStageName(item.stage)}</span>
          <span class="badge badge-gold">${item.type}</span>
        </div>
        <h3>${item.title}</h3>
        <div class="lesson-path">${item.subject} • ${item.unit} • ${item.lesson}</div>
        <div class="lesson-actions">
          <a href="pages/library.html?stage=${item.stage}&item=${item.id}" class="btn btn-primary btn-sm">عرض الملخص</a>
          <a href="pages/exams.html?stage=${item.stage}" class="btn btn-outline btn-sm">اختبر نفسك</a>
        </div>
      </article>`
      )
      .join("");
  }
}

// ---------- صفحة المكتبة التعليمية ----------
function initLibraryPage() {
  const grid = document.getElementById("libraryGrid");
  if (!grid) return;

  const searchInput = document.getElementById("libSearch");
  const stageSelect = document.getElementById("libStage");
  const subjectSelect = document.getElementById("libSubject");
  const typeSelect = document.getElementById("libType");
  const countEl = document.getElementById("libCount");
  const modal = document.getElementById("lessonModal");
  const modalBody = document.getElementById("lessonModalBody");
  const modalClose = document.getElementById("lessonModalClose");

  // Populate selects
  const subjects = [...new Set(LIBRARY_ITEMS.map((i) => i.subject))];
  subjects.forEach((subj) => {
    const opt = document.createElement("option");
    opt.value = subj;
    opt.textContent = subj;
    subjectSelect.appendChild(opt);
  });

  const types = [...new Set(LIBRARY_ITEMS.map((i) => i.type))];
  types.forEach((t) => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    typeSelect.appendChild(opt);
  });

  const params = new URLSearchParams(window.location.search);
  if (params.get("stage")) stageSelect.value = params.get("stage");

  function openLessonModal(id) {
    const item = LIBRARY_ITEMS.find((x) => x.id === id);
    if (!item) return;
    const favs = readStorage(STORAGE_KEYS.favorites, []);
    const isFav = favs.includes(item.id);
    modalBody.innerHTML = `
      <div class="modal-head">
        <div>
          <span class="badge badge-gold">${item.type}</span>
          <h2 style="margin-top:0.55rem; font-size:1.45rem;">${item.title}</h2>
          <p style="color:var(--text-muted); font-size:0.88rem; margin-top:0.25rem;">
            ${getStageName(item.stage)} • ${item.grade} • ${item.subject} • ${item.unit}
          </p>
        </div>
        <button type="button" class="modal-close" id="closeModalBtn" aria-label="إغلاق">&times;</button>
      </div>
      <div class="summary-box">${item.summary}</div>
      <p style="color:var(--text-dim); font-size:0.85rem; margin-bottom:1.1rem;">
        محتوى تجريبي تعليمي منظم لمنصة مذاكرتي. لا توجد نسبة لأي مدرس بدون إذن.
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:0.65rem;" class="no-print">
        <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">طباعة / حفظ كـ PDF</button>
        <button type="button" class="btn btn-outline btn-sm" id="modalFavBtn">${isFav ? "إزالة من المفضلة" : "حفظ في المفضلة"}</button>
        <a href="exams.html?stage=${item.stage}" class="btn btn-gold btn-sm">امتحان على هذه المرحلة</a>
      </div>
    `;
    modal.hidden = false;
    document.getElementById("closeModalBtn").addEventListener("click", () => (modal.hidden = true));
    document.getElementById("modalFavBtn").addEventListener("click", () => {
      toggleFavorite(item.id);
      openLessonModal(item.id);
      render();
    });
  }

  function toggleFavorite(id) {
    const favs = readStorage(STORAGE_KEYS.favorites, []);
    const idx = favs.indexOf(id);
    if (idx === -1) {
      favs.push(id);
      showToast("تم الحفظ في مفضلتك المحلية");
    } else {
      favs.splice(idx, 1);
      showToast("تمت الإزالة من المفضلة");
    }
    writeStorage(STORAGE_KEYS.favorites, favs);
  }

  function render() {
    const q = searchInput.value.trim().toLowerCase();
    const st = stageSelect.value;
    const sb = subjectSelect.value;
    const tp = typeSelect.value;
    const favs = readStorage(STORAGE_KEYS.favorites, []);

    const filtered = LIBRARY_ITEMS.filter((item) => {
      const okStage = st === "all" || item.stage === st;
      const okSubj = sb === "all" || item.subject === sb;
      const okType = tp === "all" || item.type === tp;
      const okQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.lesson.toLowerCase().includes(q) ||
        item.unit.toLowerCase().includes(q) ||
        item.grade.toLowerCase().includes(q);
      return okStage && okSubj && okType && okQ;
    });

    if (countEl) {
      countEl.textContent = `تم العثور على ${filtered.length} من أصل ${LIBRARY_ITEMS.length} مادة/ملخص`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">لا توجد نتائج مطابقة للبحث الحالي. جرّب تغيير الفلاتر.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const isFav = favs.includes(item.id);
        return `
        <article class="card lesson-card">
          <div class="lesson-meta">
            <span class="badge">${getStageName(item.stage)}</span>
            <span class="badge badge-gold">${item.type}</span>
            <span class="badge badge-muted">${item.duration}</span>
          </div>
          <h3>${item.title}</h3>
          <div class="lesson-path">${item.grade} • ${item.subject} • ${item.unit} • ${item.lesson}</div>
          <p>${item.summary.split("\n")[0]}</p>
          <div class="lesson-actions">
            <button type="button" class="btn btn-primary btn-sm" data-open-lesson="${item.id}">فتح الملخص</button>
            <button type="button" class="btn btn-outline btn-sm" data-fav-lesson="${item.id}">${isFav ? "★ محفوظ" : "☆ حفظ"}</button>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => openLessonModal(btn.dataset.openLesson));
    });
    grid.querySelectorAll("[data-fav-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleFavorite(btn.dataset.favLesson);
        render();
      });
    });
  }

  [searchInput, stageSelect, subjectSelect, typeSelect].forEach((el) => {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  }
  if (modalClose) {
    modalClose.addEventListener("click", () => (modal.hidden = true));
  }

  render();

  if (params.get("item")) {
    openLessonModal(params.get("item"));
  }
}

// ---------- صفحة الامتحانات وبنك الأسئلة ----------
function initExamsPage() {
  const startBtn = document.getElementById("startExamBtn");
  if (!startBtn) return;

  const stageSelect = document.getElementById("examStage");
  const timerSelect = document.getElementById("examTimer");
  const examArea = document.getElementById("examArea");
  const historyList = document.getElementById("attemptsHistory");

  const params = new URLSearchParams(window.location.search);
  if (params.get("stage")) stageSelect.value = params.get("stage");

  let activeTimer = null;

  function renderHistory() {
    const attempts = readStorage(STORAGE_KEYS.attempts, []);
    if (!historyList) return;
    if (attempts.length === 0) {
      historyList.innerHTML = `<div class="empty-state">لم تؤدِّ أي امتحان محلي حتى الآن. ابدأ أول امتحان لتسجيل نتيجتك هنا.</div>`;
      return;
    }
    historyList.innerHTML = attempts
      .slice()
      .reverse()
      .map(
        (a) => `
      <div class="task-row">
        <div>
          <div class="task-title">${a.stageName}</div>
          <div class="task-sub">${a.date} • ${a.correct} من ${a.total} إجابة موضوعية صحيحة</div>
        </div>
        <span class="badge ${a.percent >= 50 ? "badge-success" : "badge-danger"}">${a.percent}%</span>
      </div>`
      )
      .join("");
  }

  function startExam() {
    if (activeTimer) clearInterval(activeTimer);
    const stage = stageSelect.value;
    const minutes = parseInt(timerSelect.value, 10);
    const questions = QUESTIONS_BANK.filter((q) => stage === "all" || q.stage === stage);

    if (questions.length === 0) {
      examArea.innerHTML = `<div class="empty-state">لا توجد أسئلة لهذه المرحلة حالياً. اختر «جميع المراحل».</div>`;
      return;
    }

    let remaining = minutes * 60;
    const timerMarkup = minutes > 0 ? `<div class="timer-box" id="examTimerDisplay">${String(minutes).padStart(2, "0")}:00</div>` : `<div class="badge badge-muted">بدون مؤقت زمني</div>`;

    examArea.innerHTML = `
      <div class="exam-header-bar">
        <div>
          <strong>الامتحان الحالي: ${stage === "all" ? "شامل لجميع المراحل" : getStageName(stage)}</strong>
          <div style="font-size:0.86rem; color:var(--text-muted);">عدد الأسئلة: ${questions.length}</div>
        </div>
        ${timerMarkup}
      </div>
      <form id="examForm">
        ${questions
          .map(
            (q, i) => `
          <div class="question-card" data-qid="${q.id}">
            <div class="lesson-meta">
              <span class="badge badge-gold">سؤال ${i + 1}</span>
              <span class="badge badge-muted">${q.subject}</span>
              <span class="badge">${q.type === "mcq" ? "اختيار من متعدد" : q.type === "tf" ? "صح أم خطأ" : "سؤال مقالي (تقييم ذاتي)"}</span>
            </div>
            <div class="question-title">${q.question}</div>
            ${
              q.type === "essay"
                ? `<textarea class="textarea" name="q_${q.id}" placeholder="اكتب إجابتك هنا للمقارنة مع الإجابة النموذجية بعد التسليم..."></textarea>`
                : `<div class="options-list">
                    ${q.options
                      .map(
                        (opt, idx) => `
                      <label class="option-item">
                        <input type="radio" name="q_${q.id}" value="${idx}" />
                        <span>${opt}</span>
                      </label>`
                      )
                      .join("")}
                  </div>`
            }
            <div class="feedback-box" id="fb_${q.id}" hidden style="margin-top:0.85rem; padding:0.75rem 0.95rem; border-radius:10px; background:rgba(255,255,255,0.04); font-size:0.9rem;"></div>
          </div>`
          )
          .join("")}
        <div style="display:flex; gap:0.8rem; flex-wrap:wrap; margin-top:1.2rem;">
          <button type="submit" class="btn btn-primary">تسليم وتصحيح الامتحان</button>
          <button type="button" class="btn btn-outline" id="cancelExamBtn">إلغاء الامتحان</button>
        </div>
      </form>
      <div id="examResultArea" style="margin-top:1.4rem;"></div>
    `;

    const timerDisplay = document.getElementById("examTimerDisplay");
    if (minutes > 0 && timerDisplay) {
      activeTimer = setInterval(() => {
        remaining--;
        const m = Math.floor(Math.max(0, remaining) / 60);
        const s = Math.max(0, remaining) % 60;
        timerDisplay.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
        if (remaining <= 0) {
          clearInterval(activeTimer);
          showToast("انتهى الوقت المحدد! جاري تصحيح إجاباتك.");
          submitExam(questions);
        }
      }, 1000);
    }

    document.getElementById("cancelExamBtn").addEventListener("click", () => {
      if (activeTimer) clearInterval(activeTimer);
      examArea.innerHTML = "";
    });

    document.getElementById("examForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (activeTimer) clearInterval(activeTimer);
      submitExam(questions);
    });
  }

  function submitExam(questions) {
    let objectiveTotal = 0;
    let correctCount = 0;

    questions.forEach((q) => {
      const fb = document.getElementById(`fb_${q.id}`);
      if (!fb) return;

      if (q.type === "essay") {
        fb.hidden = false;
        fb.innerHTML = `<strong style="color:var(--gold);">تقييم ذاتي (سؤال مقالي):</strong> ${q.explanation}`;
        return;
      }

      objectiveTotal++;
      const selected = document.querySelector(`input[name="q_${q.id}"]:checked`);
      const card = document.querySelector(`[data-qid="${q.id}"]`);
      const labels = card.querySelectorAll(".option-item");
      labels.forEach((lbl) => lbl.classList.remove("correct", "wrong"));
      if (labels[q.correctIndex]) labels[q.correctIndex].classList.add("correct");

      if (selected && parseInt(selected.value, 10) === q.correctIndex) {
        correctCount++;
        fb.innerHTML = `<strong style="color:#7ee29a;">✓ إجابة صحيحة:</strong> ${q.explanation}`;
      } else {
        if (selected && labels[parseInt(selected.value, 10)]) {
          labels[parseInt(selected.value, 10)].classList.add("wrong");
        }
        fb.innerHTML = `<strong style="color:#ff99a1;">✗ راجع الإجابة الصحيحة:</strong> ${q.explanation}`;
      }
      fb.hidden = false;
    });

    const percent = objectiveTotal > 0 ? Math.round((correctCount / objectiveTotal) * 100) : 0;
    const stageName = stageSelect.value === "all" ? "امتحان شامل" : getStageName(stageSelect.value);

    const attempts = readStorage(STORAGE_KEYS.attempts, []);
    attempts.push({
      id: Date.now(),
      stage: stageSelect.value,
      stageName,
      correct: correctCount,
      total: objectiveTotal,
      percent,
      date: new Date().toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" }),
    });
    writeStorage(STORAGE_KEYS.attempts, attempts);

    const resArea = document.getElementById("examResultArea");
    resArea.innerHTML = `
      <div class="result-banner">
        <span class="badge badge-gold">نتيجة الأسئلة الموضوعية</span>
        <div class="result-score">${percent}%</div>
        <p style="color:var(--text-main);">أجبت إجابة صحيحة على <strong>${correctCount}</strong> من أصل <strong>${objectiveTotal}</strong> سؤال موضوعي.</p>
        <p style="color:var(--text-muted); font-size:0.88rem; margin-top:0.35rem;">تم حفظ النتيجة محلياً في متصفحك (المزامنة السحابية تتطلب ربط قاعدة بيانات في المرحلة الثانية).</p>
      </div>
    `;
    resArea.scrollIntoView({ behavior: "smooth", block: "center" });
    renderHistory();
    showToast(`نتيجتك: ${percent}%`);
  }

  startBtn.addEventListener("click", startExam);
  renderHistory();
}

// ---------- صفحة جدول مذاكرتي ----------
function initSchedulePage() {
  const form = document.getElementById("taskForm");
  if (!form) return;

  const listWrap = document.getElementById("weeklySchedule");
  const progressText = document.getElementById("scheduleProgressText");
  const progressFill = document.getElementById("scheduleProgressFill");
  const clearBtn = document.getElementById("clearDoneTasksBtn");

  function render() {
    const tasks = readStorage(STORAGE_KEYS.tasks, []);
    const done = tasks.filter((t) => t.done).length;
    const total = tasks.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    if (progressText) progressText.textContent = `${done} من ${total} مهام مكتملة (${pct}%)`;
    if (progressFill) progressFill.style.width = `${pct}%`;

    listWrap.innerHTML = WEEK_DAYS.map((day) => {
      const dayTasks = tasks.filter((t) => t.day === day);
      return `
        <div class="day-column">
          <div class="day-header">
            <span>${day}</span>
            <span class="badge badge-muted">${dayTasks.length}</span>
          </div>
          ${
            dayTasks.length === 0
              ? `<p style="color:var(--text-dim); font-size:0.86rem;">لا توجد مهام مضافة لهذا اليوم.</p>`
              : dayTasks
                  .map(
                    (t) => `
            <div class="task-row ${t.done ? "done" : ""}">
              <div class="task-left">
                <input type="checkbox" ${t.done ? "checked" : ""} data-toggle-task="${t.id}" aria-label="تحديد كمكتملة" />
                <div>
                  <div class="task-title">${t.title}</div>
                  <div class="task-sub">${t.subject} • ${t.time || "بدون وقت محدد"} • ${t.kind}</div>
                </div>
              </div>
              <button type="button" class="btn btn-danger btn-sm" data-del-task="${t.id}">حذف</button>
            </div>`
                  )
                  .join("")
          }
        </div>`;
    }).join("");

    listWrap.querySelectorAll("[data-toggle-task]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const items = readStorage(STORAGE_KEYS.tasks, []);
        const target = items.find((x) => String(x.id) === cb.dataset.toggleTask);
        if (target) target.done = cb.checked;
        writeStorage(STORAGE_KEYS.tasks, items);
        render();
      });
    });

    listWrap.querySelectorAll("[data-del-task]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const items = readStorage(STORAGE_KEYS.tasks, []).filter((x) => String(x.id) !== btn.dataset.delTask);
        writeStorage(STORAGE_KEYS.tasks, items);
        render();
        showToast("تم حذف المهمة");
      });
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("taskTitle").value.trim();
    const subject = document.getElementById("taskSubject").value.trim();
    const day = document.getElementById("taskDay").value;
    const time = document.getElementById("taskTime").value;
    const kind = document.getElementById("taskKind").value;
    if (!title) return;

    const tasks = readStorage(STORAGE_KEYS.tasks, []);
    tasks.push({
      id: Date.now(),
      title,
      subject: subject || "مذاكرة عامة",
      day,
      time,
      kind,
      done: false,
    });
    writeStorage(STORAGE_KEYS.tasks, tasks);
    form.reset();
    render();
    showToast("تمت إضافة المهمة إلى جدولك");
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      const remaining = readStorage(STORAGE_KEYS.tasks, []).filter((t) => !t.done);
      writeStorage(STORAGE_KEYS.tasks, remaining);
      render();
      showToast("تم مسح المهام المكتملة");
    });
  }

  render();
}

// ---------- صفحة واجهة الطالب / إنجازاتي ----------
function initDashboardPage() {
  const dashRoot = document.getElementById("dashboardRoot");
  if (!dashRoot) return;

  const tasks = readStorage(STORAGE_KEYS.tasks, []);
  const attempts = readStorage(STORAGE_KEYS.attempts, []);
  const favs = readStorage(STORAGE_KEYS.favorites, []);
  const profile = readStorage(STORAGE_KEYS.profile, { name: "", stage: "secondary" });

  const doneTasks = tasks.filter((t) => t.done).length;
  const avgScore = attempts.length
    ? Math.round(attempts.reduce((sum, a) => sum + a.percent, 0) / attempts.length)
    : 0;

  document.getElementById("statDoneTasks").textContent = `${doneTasks} / ${tasks.length}`;
  document.getElementById("statExamsCount").textContent = attempts.length;
  document.getElementById("statAvgScore").textContent = attempts.length ? `${avgScore}%` : "—";
  document.getElementById("statFavsCount").textContent = favs.length;

  const profileForm = document.getElementById("profileForm");
  const nameInput = document.getElementById("studentName");
  const stageInput = document.getElementById("studentStage");
  const welcomeTitle = document.getElementById("studentWelcome");

  nameInput.value = profile.name || "";
  stageInput.value = profile.stage || "secondary";
  welcomeTitle.textContent = profile.name ? `مرحباً، ${profile.name}` : "لوحة إنجازات الطالب";

  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const updated = { name: nameInput.value.trim(), stage: stageInput.value };
    writeStorage(STORAGE_KEYS.profile, updated);
    welcomeTitle.textContent = updated.name ? `مرحباً، ${updated.name}` : "لوحة إنجازات الطالب";
    showToast("تم حفظ بيانات ملفك محلياً في المتصفح");
  });

  // Badges computed strictly from real local activity
  const badges = [
    { title: "بداية منظمة", desc: "أضف أول مهمة في جدول المذاكرة", unlocked: tasks.length >= 1 },
    { title: "المنجز النشيط", desc: "أكمل 3 مهام دراسية", unlocked: doneTasks >= 3 },
    { title: "أول اختبار", desc: "أدِّ امتحاناً واحداً على الأقل", unlocked: attempts.length >= 1 },
    { title: "متفوق", desc: "احصل على متوسط 80% أو أكثر", unlocked: attempts.length >= 1 && avgScore >= 80 },
  ];

  document.getElementById("badgesGrid").innerHTML = badges
    .map(
      (b) => `
    <div class="card" style="opacity:${b.unlocked ? 1 : 0.55}; border-color:${b.unlocked ? "var(--border-gold)" : "var(--border-subtle)"};">
      <div class="badge ${b.unlocked ? "badge-gold" : "badge-muted"}" style="margin-bottom:0.55rem;">${b.unlocked ? "مكتسبة" : "غير مكتسبة بعد"}</div>
      <h3>${b.title}</h3>
      <p>${b.desc}</p>
    </div>`
    )
    .join("");

  const favWrap = document.getElementById("favLessonsWrap");
  if (favs.length === 0) {
    favWrap.innerHTML = `<div class="empty-state">لا توجد دروس محفوظة بعد. تصفح <a href="library.html" style="color:var(--gold); text-decoration:underline;">المكتبة التعليمية</a> لحفظ الدروس المهمة.</div>`;
  } else {
    const items = LIBRARY_ITEMS.filter((i) => favs.includes(i.id));
    favWrap.innerHTML = items
      .map(
        (i) => `
      <div class="task-row">
        <div>
          <div class="task-title">${i.title}</div>
          <div class="task-sub">${getStageName(i.stage)} • ${i.subject}</div>
        </div>
        <a href="library.html?item=${i.id}" class="btn btn-outline btn-sm">فتح</a>
      </div>`
      )
      .join("");
  }
}

// ---------- صفحة مجتمع الطلاب ----------
function initCommunityPage() {
  const form = document.getElementById("communityDraftForm");
  if (!form) return;
  const list = document.getElementById("communityDraftList");

  function render() {
    const notes = readStorage(STORAGE_KEYS.notes, []);
    if (notes.length === 0) {
      list.innerHTML = `<div class="empty-state">لا توجد مسودات أسئلة محلية حالياً. يمكنك حفظ أسئلتك أو ملخصاتك هنا لحين تفعيل المجتمع السحابي.</div>`;
      return;
    }
    list.innerHTML = notes
      .slice()
      .reverse()
      .map(
        (n) => `
      <div class="card" style="margin-bottom:0.85rem;">
        <div class="lesson-meta" style="margin-bottom:0.5rem;">
          <span class="badge badge-gold">${n.subject}</span>
          <span class="badge badge-muted">مسودة محلية خاصة بك</span>
        </div>
        <h3 style="margin-bottom:0.35rem;">${n.title}</h3>
        <p>${n.body}</p>
        <div style="margin-top:0.75rem; display:flex; justify-content:space-between; align-items:center;">
          <small style="color:var(--text-dim);">${n.date}</small>
          <button type="button" class="btn btn-danger btn-sm" data-del-note="${n.id}">حذف</button>
        </div>
      </div>`
      )
      .join("");

    list.querySelectorAll("[data-del-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = readStorage(STORAGE_KEYS.notes, []).filter((x) => String(x.id) !== btn.dataset.delNote);
        writeStorage(STORAGE_KEYS.notes, next);
        render();
        showToast("تم حذف المسودة");
      });
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("postTitle").value.trim();
    const subject = document.getElementById("postSubject").value.trim();
    const body = document.getElementById("postBody").value.trim();
    if (!title || !body) return;

    const notes = readStorage(STORAGE_KEYS.notes, []);
    notes.push({
      id: Date.now(),
      title,
      subject: subject || "عام",
      body,
      date: new Date().toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" }),
    });
    writeStorage(STORAGE_KEYS.notes, notes);
    form.reset();
    render();
    showToast("تم حفظ المسودة محلياً في جهازك");
  });

  render();
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHomePage();
  initLibraryPage();
  initExamsPage();
  initSchedulePage();
  initDashboardPage();
  initCommunityPage();
});
