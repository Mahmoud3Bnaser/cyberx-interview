// كل محتوى الموقع هنا. عشان تعدّل سؤال أو تضيف واحد، عدّل النص بين علامات التنصيص واحفظ.
// q = السؤال، goal = أنت بتختبر إيه

const FOLLOW_UPS = [
  "ليه اخترت الحل ده؟",
  "إيه أسوأ حاجة ممكن تحصل بسبب قرارك؟",
  "هل فيه حل تاني؟",
  "إيه المعلومات اللي محتاج تعرفها قبل ما تقرر؟",
  "لو الحل بتاعك فشل، هتعمل إيه؟",
];

const COMMON_QUESTIONS = [
  { q: "ليه CyberX تحديدًا؟ وإيه اللي ممكن تضيفه للـ Club مش مجرد إنك تكون Member؟", goal: "Motivation & Self-awareness" },
  { q: "لو دخلت التيم واكتشفت إن الشغل أصعب وأكتر من توقعاتك، هتتصرف إزاي؟", goal: "Commitment" },
  { q: "احكيلي عن موقف كنت فيه مسؤول عن حاجة وفشلت أو النتيجة مكنتش كويسة. عملت إيه بعدها؟", goal: "Ownership" },
  { q: "لو اختلفت مع Team Leader في قرار، وأنت مقتنع إن قرارك صح، هتتصرف إزاي؟", goal: "Critical Thinking" },
  { q: "إيه الفرق بين الشخص اللي بيشتغل كتير والشخص اللي بيضيف قيمة حقيقية للتيم؟", goal: "Understanding & Judgment" },
  { q: "لو معاك 3 Tasks، وكلهم Urgent، هتحدد الأولوية على أساس إيه؟", goal: "Prioritization" },
];

const HR_QUESTIONS = [
  { q: "إيه الفرق بين إنك تختار شخص عنده Skills عالية وشخص مناسب للـ Team؟ ولو الاتنين مش موجودين في نفس الشخص، تختار إزاي؟", goal: "Recruitment Judgment" },
  { q: "إزاي تقدر تحكم على شخص معندوش أي Experience، وتعرف إذا كان عنده Potential ولا لأ؟", goal: "Talent Assessment" },
  { q: "هل ممكن ترفض شخص شاطر جدًا تقنيًا بسبب طريقة تعامله مع الفريق؟ وليه؟", goal: "Decision Making" },
  { q: "لو عندك Member شاطر جدًا، لكن مش ملتزم بالـ Deadlines، هل تحافظ عليه ولا تستبعده؟", goal: "Accountability" },
  { q: "إزاي تقدر تخلي أعضاء التيم مستمرين ومتحمسين للشغل بعد أول شهر، خصوصًا لما الحماس يقل؟", goal: "Engagement" },
  { q: "هل الـ HR المفروض يكون صديق لكل أعضاء التيم ولا لازم يحافظ على مسافة مهنية؟ وضّح وجهة نظرك.", goal: "Professionalism" },
  { q: "إزاي تضمن إن عملية اختيار الأعضاء عادلة، ومفيهاش Personal Bias؟", goal: "Fairness" },
  { q: "إمتى تعتبر إن المشكلة بين اتنين Members لازم تتدخل فيها؟ وإمتى تسيبهم يحلوها بنفسهم؟", goal: "Conflict Management" },
];

const PR_QUESTIONS = [
  { q: "إيه الفرق بين PR وMarketing وMedia؟", goal: "Role Understanding" },
  { q: "لو عايز تعمل Partnership بين CyberX وشركة كبيرة، هتبدأ منين؟", goal: "Strategic Thinking" },
  { q: "ليه شركة كبيرة ممكن توافق تتعاون مع Student Club صغير؟ وإيه القيمة اللي تقدر تقدمها؟", goal: "Business Understanding" },
  { q: "إزاي تقنع شخص مش مهتم أصلًا بالـ Cybersecurity إنه يحضر Event عندك؟", goal: "Communication & Persuasion" },
  { q: "لو بعت 20 Email لشركات ومحدش رد، هتعمل إيه؟", goal: "Persistence & Adaptability" },
  { q: "إيه أهم: إنك تعمل أكبر عدد من Partnerships ولا إنك تعمل Partnerships قليلة لكن قوية؟ وليه؟", goal: "Strategic Prioritization" },
  { q: "إزاي تبني علاقة مع Partner بحيث تستمر بعد انتهاء الـ Event؟", goal: "Relationship Management" },
  { q: "لو طلب منك Team Leader تتواصل مع جهة خارجية، لكن مش مديك تفاصيل كفاية عن الـ Event، هتعمل إيه؟", goal: "Initiative & Professionalism" },
];

// story = الكلام اللي بيتقري، people = مرشحين بيظهروا جنب بعض، ask = السؤال نفسه
// more = أسئلة التصعيد، then = رد تقوله بعد ما يجاوب، evals = أنت بتقيم إيه
const HR_SCENARIOS = [
  {
    title: "The Difficult Recruitment Decision", level: "Hard",
    story: ["أنت مسؤول عن Recruitment في CyberX، وعندك 30 Applicant، لكن عندك 8 أماكن بس.", "عندك 3 أشخاص:"],
    people: [
      { name: "Candidate A", text: "عنده Experience قوية جدًا، لكن أثناء المقابلة كان واضح إنه شايف نفسه أفضل من باقي الناس." },
      { name: "Candidate B", text: "معندوش Experience تقريبًا، لكن طريقة تفكيره ممتازة، وعنده استعداد يتعلم." },
      { name: "Candidate C", text: "اجتماعي جدًا، بيعرف يتكلم ويقنع الناس، لكن مش قادر يوضح إيه القيمة اللي هيضيفها للتيم." },
    ],
    ask: "مين تختار؟ وليه؟ وهل فيه طريقة تقدر بيها تقيم التلاتة بشكل عادل؟",
    more: [
      "هل ممكن تختار A رغم طريقة تعامله؟",
      "هل أنت بتختار الشخص الأفضل حاليًا ولا الشخص اللي ممكن يبقى الأفضل مستقبلًا؟",
      "إزاي تمنع إن انطباعك الشخصي يأثر على قرارك؟",
    ],
    evals: ["Decision Making", "Fairness", "Long-term Thinking"],
  },
  {
    title: "The High Performer Problem", level: "Very Hard",
    story: [
      "عندك Member في التيم شاطر جدًا، ووجوده مهم في كل Project تقريبًا، لكن بقاله فترة مش بيسلم Tasks في معادها، وده بدأ يأثر على باقي الفريق.",
      "لما اتكلمت معاه، قالك إنه مضغوط وعنده ظروف، وفي نفس الوقت أنت عارف إنه صاحبك المقرب.",
    ],
    ask: "هتعمل إيه؟",
    more: [
      "هل هتتعامل معاه بنفس الطريقة لو مكنش صاحبك؟",
      "هل هتديله فرصة أخيرة؟",
      "هل هتعيد توزيع مسؤولياته؟",
      "فين الخط الفاصل بين مراعاة ظروف الشخص والحفاظ على مصلحة الفريق؟",
    ],
    evals: ["Objectivity", "Empathy", "Accountability"],
  },
  {
    title: "The Team Conflict", level: "Very Hard",
    story: [
      "اتنين من أهم أعضاء CyberX حصل بينهم خلاف كبير، وكل واحد فيهم مقتنع إن التاني هو سبب المشكلة.",
      "واحد منهم بعتلك Screenshots وطلب منك تقف في صفه، والتاني راح للـ Team Leader يشتكي منك لأنك قريب من الشخص الأول.",
    ],
    ask: "أنت كـ HR هتتصرف إزاي؟",
    more: [
      "هتسمع مين الأول؟",
      "هل هتواجه الطرفين مع بعض ولا كل واحد لوحده؟",
      "إزاي تتأكد إنك مش بتاخد قرار بناءً على رواية واحدة؟",
      "إمتى ترفع المشكلة للـ Management؟",
    ],
    evals: ["Conflict Resolution", "Neutrality", "Professionalism"],
  },
  {
    title: "The Confidential Information", level: "Very Hard",
    story: ["أثناء Recruitment، عرفت معلومات خاصة عن Applicant، وبعد كده واحد من أصحابك في CyberX سألك: هو الشخص ده اترفض ليه؟ وهل فعلًا فيه مشكلة في شخصيته؟"],
    ask: "هترد عليه بإيه؟",
    more: [
      "هل ممكن تشارك Feedback مع Team Leader؟",
      "هل فيه فرق بين مشاركة معلومات لغرض إداري ونشرها بين الأعضاء؟",
      "هل السرية مطلقة في كل المواقف؟",
    ],
    evals: ["Ethics", "Confidentiality", "Judgment"],
  },
  {
    title: "The Engagement Crisis",
    story: [
      "بعد شهرين من بداية الترم، لاحظت إن 50% من أعضاء CyberX مبقوش بيتفاعلوا، والـ Attendance قل، والناس مبقتش تسلم Tasks.",
      "الـ Team Leaders شايفين إن المشكلة في الأعضاء، والأعضاء شايفين إن الشغل كتير ومفيش تنظيم.",
    ],
    ask: "أنت مسؤول HR. هتبدأ منين؟ وإزاي هتعرف السبب الحقيقي قبل ما تقترح حلول؟",
    evals: ["Problem Analysis", "Data-driven Thinking", "Initiative"],
  },
];

const PR_SCENARIOS = [
  {
    title: "The Impossible Partnership", level: "Hard",
    story: [
      "أنت مسؤول PR في CyberX، وتواصلت مع شركة كبيرة علشان تعملوا Partnership.",
      "الشركة مهتمة، لكنها طلبت منك إنك تضمن حضور 500 طالب للـ Event، وتضمن إن اسم الشركة يظهر في كل أنشطة CyberX لمدة سنة.",
      "المشكلة إنك معندكش أي أرقام أو بيانات تثبت إنك تقدر تحقق الوعود دي.",
    ],
    ask: "هتعمل إيه؟",
    more: [
      "هل توافق علشان تكسب الـ Partnership؟",
      "هل ترفض الطلب بالكامل؟",
      "إزاي تتفاوض وتوصل لحل يرضي الطرفين؟",
      "إيه الوعود اللي ممكن تقدمها وإيه اللي مينفعش توعد بيه؟",
    ],
    evals: ["Negotiation", "Business Judgment", "Honesty"],
  },
  {
    title: "The Reputation Crisis", level: "Very Hard",
    story: [
      "CyberX أعلن عن Workshop، ونزل بوست فيه ميعاد غلط ومعلومات غير دقيقة عن الـ Speaker.",
      "البوست اتشارك بالفعل، والناس بدأت تسأل في الـ Comments، والـ Speaker نفسه شاف الإعلان.",
    ],
    ask: "أنت مسؤول PR. أول 15 دقيقة هتعمل فيهم إيه؟",
    more: [
      "هل تمسح البوست؟",
      "هل تنزل Correction Post؟",
      "مين لازم تتواصل معاه الأول؟",
      "هل تعتذر علنًا؟",
      "إزاي تمنع تكرار الغلطة؟",
    ],
    evals: ["Crisis Management", "Responsibility", "Communication"],
  },
  {
    title: "The Cold Outreach Challenge", level: "Very Hard",
    story: [
      "عندك Event بعد 10 أيام، وعايز تتواصل مع شركة متخصصة في Cybersecurity علشان توفر Speaker.",
      "الشركة مش عارفاك، ومفيش حد عندك يعرف شخص جواها، والوقت ضيق.",
    ],
    ask: "عايزك تشرحلي خطوة بخطوة هتوصل لمين، وهتبدأ إزاي، وهتكتب إيه في أول رسالة، وإزاي هتتابع معاهم لو مردوش.",
    then: "افترض إن الشركة ردت وقالت: إحنا مش مهتمين بالتعاون مع Student Clubs حاليًا. هتعمل إيه؟",
    evals: ["Research", "Outreach Strategy", "Persuasion", "Persistence"],
  },
  {
    title: "The Broken Promise", level: "Very Hard",
    story: [
      "أنت اتفقت مع Guest إنه يحضر Event في CyberX، وبلغته بتفاصيل معينة.",
      "قبل الحدث بيوم، اكتشفت إن فريق التنظيم غيّر ميعاد الـ Session من غير ما يبلغك، والـ Guest عنده ارتباط تاني في الميعاد الجديد.",
    ],
    ask: "مين مسؤول عن المشكلة؟ وهتتعامل مع الـ Guest إزاي؟ وهتعمل إيه علشان تحافظ على العلاقة؟",
    evals: ["Ownership", "Relationship Management", "Crisis Handling"],
  },
  {
    title: "The Competitor",
    story: ["فيه Cybersecurity Club تاني في الجامعة بيعمل Event في نفس اليوم بتاع Event بتاعك، وعنده Speaker أقوى وميزانية أكبر."],
    ask: "إزاي هتتعامل مع الموقف؟ وهل هتحاول تغير الميعاد، ولا تكمل؟ وإزاي تخلي الناس تختار Event بتاع CyberX؟",
    evals: ["Competitive Thinking", "Creativity", "Strategic Decision Making"],
  },
];

const SECTIONS = {
  start: {
    title: "قبل ما تبدأ", lane: "all", type: "notes",
    notes: [
      { h: "بتدور على مين؟", p: "مش شخص حافظ تعريفات HR أو PR. شخص بيعرف يفكر، يحلل المواقف، ياخد قرارات، ويتحمل مسؤولية قراراته." },
      { h: "الصعوبة فين؟", p: "مش في أسئلة ملهاش إجابة أو إنك توقع الشخص في الغلط. اديله موقف فيه أكتر من اختيار، وكل اختيار له عيوب ومميزات، وشوف طريقة تفكيره." },
      { h: "ماتنخدعش بالثقة", p: "متختارش الشخص لمجرد إنه كان واثق في نفسه أو بيعرف يتكلم. استخدم نفس الـ Scorecard مع الكل." },
    ],
    next: ["common"],
  },
  common: {
    title: "أسئلة مشتركة", meta: "6 أسئلة", lane: "all", type: "questions",
    note: "ابدأ بـ 3 أو 4 أسئلة من دول مع كل شخص، قبل ما تدخل في التخصص.",
    items: COMMON_QUESTIONS, followOpen: true, next: ["hr-questions", "pr-questions"],
  },
  "hr-questions": {
    title: "أسئلة HR", meta: "8 أسئلة", lane: "hr", type: "questions",
    note: "الـ HR مش مجرد شخص بيعمل Attendance أو بيبعت Messages. هو مسؤول عن People Management وRecruitment وTeam Engagement، وحل المشاكل، وتنظيم تجربة الأعضاء داخل الـ Club.",
    items: HR_QUESTIONS, next: ["hr-scenarios"],
  },
  "hr-scenarios": { title: "سيناريوهات HR", meta: "5 مواقف", lane: "hr", type: "scenarios", items: HR_SCENARIOS, next: ["hr-task"] },
  "hr-task": {
    title: "الاختبار العملي", heading: "Mini Recruitment Exercise", meta: "7 دقائق", lane: "hr", type: "task",
    say: "اديله وصف افتراضي لثلاثة Applicants واطلب منه:", sayLabel: "المطلوب منك",
    listLabel: "المطلوب منه",
    list: [
      "يحط Criteria للتقييم.",
      "يختار مين هيكمل للمرحلة التالية.",
      "يوضح أسباب اختياره.",
      "يكتب سؤال Interview واحد يقدر يكشف نقطة ضعف كل Candidate.",
    ],
    next: ["score"],
  },
  "pr-questions": {
    title: "أسئلة PR", meta: "8 أسئلة", lane: "pr", type: "questions",
    note: "الـ PR مش مجرد شخص بيعرف يتكلم أو يبعت Emails. هو مسؤول عن بناء علاقات CyberX مع الـ External Partners، الشركات، المتحدثين، الجامعة، والـ Communities المختلفة.",
    items: PR_QUESTIONS, next: ["pr-scenarios"],
  },
  "pr-scenarios": { title: "سيناريوهات PR", meta: "5 مواقف", lane: "pr", type: "scenarios", items: PR_SCENARIOS, next: ["pr-task"] },
  "pr-task": {
    title: "الاختبار العملي", heading: "Partnership Pitch", meta: "5–7 دقائق", lane: "pr", type: "task",
    say: "أنت دلوقتي ممثل CyberX، وأنا مسؤول في شركة Cybersecurity. عندك دقيقة واحدة تقنعني ليه أعمل Partnership معاكم.", sayLabel: "اقرا بصوت عالي",
    listLabel: "بعد الـ Pitch، اسأله",
    list: [
      "What can CyberX offer us?",
      "Why should we choose your club?",
      "What if we don't have a budget?",
      "How can you prove this partnership will be valuable?",
    ],
    next: ["score"],
  },
  score: {
    title: "التقييم", meta: "من 1 إلى 5", lane: "all", type: "score",
    note: "كل معيار يتقيم من 1 إلى 5، بنفس الـ Scorecard لكل الناس.",
    levels: [
      "إجابة سطحية ومفيهاش تفكير واضح",
      "فاهم المشكلة جزئيًا، لكن الحل ضعيف",
      "حل منطقي، لكن مش متعمق",
      "تحليل جيد، وبيفكر في النتائج والبدائل",
      "تحليل منظم، واخد باله من التفاصيل والمخاطر، وعنده خطة قابلة للتنفيذ",
    ],
    next: ["common"], nextLabel: "ابدأ مع شخص جديد",
  },
};
