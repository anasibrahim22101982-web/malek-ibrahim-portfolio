/**
 * ============================================================================
 * ملف بيانات البورتفوليو | Portfolio Data Configuration (تصميم مالك)
 * ============================================================================
 * عدّل بياناتك هنا فقط (الاسم، المدرسة، اللغات، مجالات الدراسة، المشاريع،
 * الإنجازات، وسائل التواصل)، وسيتم تحديث الموقع بالكامل بالعربية والإنجليزية.
 *
 * Edit only this file to personalize your entire bilingual portfolio.
 * Replace image files inside ./assets/ or update their paths below.
 */

window.PORTFOLIO_DATA = {
  // اللغة الافتراضية عند فتح الموقع لأول مرة ("ar" أو "en")
  defaultLang: "ar",

  // الوضع الافتراضي ("dark" للأسود المتدرج أو "light" للوضع النهاري)
  defaultTheme: "dark",

  // بيانات الهوية الأساسية المشتركة
  profile: {
    initials: { ar: "م.إ", en: "MI" },
    portrait: "./assets/malek_portrait.jpg",
    email: "malekib2210@gmail.com",
    location: { ar: "مصر", en: "Egypt" },
    classYear: "2029",
    // روابط التواصل الاجتماعي (تظهر مع أيقونة كل تطبيق)
    socials: [
      {
        id: "facebook",
        label: "Facebook",
        handle: "Malek Ibrahim",
        url: "https://www.facebook.com/share/1APyE3qokX/",
      },
      {
        id: "instagram",
        label: "Instagram",
        handle: "@malek2222023",
        url: "https://www.instagram.com/malek2222023?fqnt=cXJjZmU1eXQ4eThy",
      },
      {
        id: "snapchat",
        label: "Snapchat",
        handle: "malek_ibrah2215",
        url: "https://www.snapchat.com/add/malek_ibrah2215?share_id=Bz8QhXb3Maw&locale=en-US",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "Malek Ibrahim",
        url: "https://www.linkedin.com/in/malek-ibrahim-9b7b38421?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        id: "tiktok",
        label: "TikTok",
        handle: "@malekibrahim566",
        url: "https://www.tiktok.com/@malekibrahim566",
      },
    ],
  },

  // نصوص الواجهة الكاملة باللغة العربية (RTL)
  ar: {
    meta: {
      title: "مالك إبراهيم — تصميم مالك | بورتفوليو طالب ثانوي ومهتم بتطوير الويب والهكر الأخلاقي",
      description:
        "الملف الشخصي والأكاديمي لمالك إبراهيم (Malek Ibrahim)، طالب بالصف الأول الثانوي بمدرسة EGLS — مهتم بتطوير الويب والهكر الأخلاقي.",
    },
    nav: {
      brand: "مالك إبراهيم",
      about: "عنّي",
      languages: "اللغات",
      projects: "المشاريع",
      achievements: "الإنجازات",
      activities: "الأنشطة",
      contact: "تواصل معي",
      langToggle: "EN",
      langToggleLabel: "Switch to English",
      themeToLight: "تفعيل الوضع النهاري",
      themeToDark: "تفعيل الوضع الليلي",
      menuOpen: "فتح القائمة",
      menuClose: "إغلاق القائمة",
    },
    hero: {
      kicker: "الصف الأول الثانوي · مدرسة EGLS",
      headlineLine1: "مالك إبراهيم،",
      headlineLine2: "تطوير الويب والهكر الأخلاقي.",
      summary:
        "طالب بالصف الأول الثانوي في مدرسة EGLS. بجانب دراستي المدرسية، أركّز على تعلّم تطوير الويب وفهم أساسيات الهكر الأخلاقي والأمن السيبراني، وأوثّق هنا رحلتي ومشاريعي خطوة بخطوة.",
      primaryCta: "استعرض المشاريع",
      secondaryCta: "تواصل معي",
      printCta: "طباعة / حفظ PDF",
      portraitCaption: "مالك إبراهيم — 2026",
      scrollHint: "اكتشف المزيد",
    },
    stats: [
      { value: "03", label: "لغات (عربي · إنجليزي · ألماني)" },
      { value: "02", label: "مسارات تقنية رئيسية" },
      { value: "10", label: "الصف الدراسي (أولى ثانوي)" },
      { value: "2029", label: "سنة التخرّج المتوقعة" },
    ],
    about: {
      index: "01",
      title: "نبذة عنّي",
      lead: "أجمع بين دراستي المدرسية وشغفي ببناء مواقع الويب وفهم كيفية حماية الأنظمة بطرق مسؤولة وأخلاقية.",
      paragraphs: [
        "أنا مالك إبراهيم، طالب بالصف الأول الثانوي في مدرسة EGLS. أستمتع بالتعلّم العملي والتجربة المباشرة، وأحوّل ما أدرسه إلى مشاريع رقمية بسيطة تساعدني على تطوير مهاراتي باستمرار.",
        "بجانب دراستي المدرسية، أوجّه اهتمامي نحو مجالين أساسيين: تطوير الويب لبناء واجهات عصرية وسريعة، والهكر الأخلاقي لفهم أمن التطبيقات والشبكات وكيفية اكتشاف الثغرات وحمايتها.",
      ],
      focusTitle: "مجالات اهتمامي ودراستي",
      focusAreas: [
        {
          id: "web",
          accent: "cyan",
          title: "تطوير الويب",
          tag: "Web Development",
          description:
            "بناء صفحات ومواقع متجاوبة باستخدام HTML وCSS وJavaScript مع الاهتمام بالتصميم النظيف وتجربة المستخدم السلسة.",
        },
        {
          id: "security",
          accent: "emerald",
          title: "الهكر الأخلاقي",
          tag: "Ethical Hacking",
          description:
            "دراسة أساسيات الأمن السيبراني، فهم الثغرات الشائعة، وتعلّم طرق حماية الأنظمة والتطبيقات بأسلوب أخلاقي ومسؤول.",
        },
      ],
      factsTitle: "ملف أكاديمي سريع",
      facts: [
        { key: "الاسم", value: "مالك إبراهيم (Malek Ibrahim)" },
        { key: "المدرسة", value: "مدرسة EGLS" },
        { key: "المرحلة", value: "الصف الأول الثانوي (دفعة 2029)" },
        { key: "مجالات الاهتمام", value: "تطوير الويب · الهكر الأخلاقي" },
        { key: "اللغات", value: "العربية، الإنجليزية، الألمانية" },
        { key: "البريد الإلكتروني", value: "malekib2210@gmail.com" },
      ],
    },
    languages: {
      index: "02",
      title: "اللغات",
      subtitle: "اللغات التي أتحدثها وأدرسها في مساري الدراسي والتقني.",
      items: [
        {
          code: "AR",
          name: "العربية",
          nativeName: "اللغة العربية",
          accent: "cyan",
          note: "اللغة الأم",
          detail: "القراءة والكتابة والتواصل اليومي والأكاديمي بطلاقة تامة.",
        },
        {
          code: "EN",
          name: "الإنجليزية",
          nativeName: "English",
          accent: "blue",
          note: "اللغة الثانية",
          detail: "أساسية في دراستي بمدرسة EGLS وفي تعلّم البرمجة ومصادر الأمن السيبراني.",
        },
        {
          code: "DE",
          name: "الألمانية",
          nativeName: "Deutsch",
          accent: "emerald",
          note: "لغة إضافية",
          detail: "دراسة وتطوير مستمر لتوسيع مهارات التواصل والمعرفة.",
        },
      ],
    },
    projects: {
      index: "03",
      title: "الأعمال والمشاريع",
      subtitle: "مشاريع تجريبية مقترحة توضّح شكل العرض — يمكنك استبدالها بمشاريعك الحقيقية من ملف data.js.",
      allFilter: "الكل",
      categories: {
        code: "تطوير الويب",
        science: "علوم وهندسة",
        editorial: "كتابة وإعلام",
      },
      viewDetails: "عرض التفاصيل",
      closeModal: "إغلاق",
      modalLabels: {
        role: "الدور",
        year: "السنة",
        tools: "الأدوات والتقنيات",
        highlights: "أبرز النتائج",
        links: "روابط المشروع",
      },
      items: [
        {
          id: "miqyas-planner",
          number: "01",
          category: "code",
          title: "مِقياس — منظّم مذاكرة للثانوية",
          year: "2026",
          role: "مطوّر واجهة أمامية ومصمم",
          excerpt:
            "تطبيق ويب خفيف يساعد طلاب الثانوية على تقسيم المنهج إلى جلسات مراجعة مركّزة ومتابعة التقدم الأسبوعي بدون تشتيت.",
          description:
            "لاحظت أن معظم تطبيقات الإنتاجية مزدحمة بالمزايا التي تربك الطالب قبل الامتحانات. بنيت «مِقياس» بواجهات هادئة وتخزين محلي في المتصفح ليعمل دون إنترنت، ويدعم اللغة العربية بالكامل مع مؤقت بومودورو وجدول للمراجعة المتباعدة.",
          image: "./assets/project_study_app.jpg",
          imageAlt: "حاسوب محمول يعرض واجهة تطبيق مذاكرة داكنة على مكتب خشبي",
          tools: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
          highlights: [
            "واجهة بسيطة ومريحة تساعد على التركيز أثناء المذاكرة.",
            "يدعم العمل دون اتصال مع حفظ تلقائي للجدول الدراسي.",
            "سرعة تحميل عالية وتوافق كامل مع الهواتف المحمولة.",
          ],
          links: [
            { label: "معاينة المشروع", url: "#contact" },
          ],
        },
        {
          id: "solar-tracker",
          number: "02",
          category: "science",
          title: "متتبع الطاقة الشمسية ثنائي المحور",
          year: "2026",
          role: "مصمم النظام وباحث رئيسي",
          excerpt:
            "نموذج أولي منخفض التكلفة يوجّه الألواح الشمسية تلقائيًا نحو زاوية الضوء الأعلى لرفع الكفاءة اليومية في المناطق المشمسة.",
          description:
            "بدأ المشروع كسؤال بسيط في حصة الفيزياء: كم من الطاقة نفقدها يوميًا بسبب ثبات الألواح الشمسية؟ قمت بتصميم هيكل خفيف من الألومنيوم مع حساسات ضوئية ومتحكم Arduino لضبط الميل الأفقي والرأسي تلقائيًا. أظهرت التجارب الميدانية تحسّنًا ملحوظًا مقارنة بالألواح الثابتة مع تكلفة مواد تناسب بيئة المدرسة.",
          image: "./assets/project_solar_blueprint.svg",
          imageAlt: "مخطط هندسي توضيحي لمتتبع طاقة شمسية ثنائي المحور",
          tools: ["Arduino", "C++", "LDR Sensors", "النمذجة الهندسية"],
          highlights: [
            "زيادة متوسط الطاقة المُلتقَطة بنسبة 28% خلال تجربة لمدة 5 أيام.",
            "تخفيض تكلفة التصنيع باستخدام قطع متوفرة محليًا.",
            "مشروع قابل للتطوير والمشاركة في معارض العلوم المدرسية.",
          ],
          links: [
            { label: "ملخص البحث", url: "#contact" },
          ],
        },
        {
          id: "ofoq-journal",
          number: "03",
          category: "editorial",
          title: "مجلة أُفق المدرسية",
          year: "2026",
          role: "مؤسس ورئيس تحرير",
          excerpt:
            "نشرة ثقافية وعلمية يكتبها الطلاب، تجمع بين المقالات العلمية المبسّطة، القراءات الأدبية، وتجارب طلاب المدرسة.",
          description:
            "أطلقت «أُفق» لتوفير مساحة هادئة يعبّر فيها طلاب المدرسة عن أفكارهم وأبحاثهم خارج إطار الامتحانات. تولّيت تنسيق فريق التحرير، مراجعة النصوص العربية والإنجليزية، والإشراف على الإخراج البسيط للأعداد الأولى.",
          image: "./assets/project_journalism.jpg",
          imageAlt: "صفحات مجلة مطبوعة أنيقة بجانب نظارة وقلم على قماش داكن",
          tools: ["التحرير الصحفي", "البحث العلمي", "التنسيق الطباعي", "إدارة الفرق"],
          highlights: [
            "تنظيم مشاركات الطلاب وتنسيق المقالات في إصدار رقمي ومطبوع.",
            "تشجيع القراءة والكتابة باللغتين العربية والإنجليزية.",
            "توثيق الأنشطة والأفكار الطلابية طوال العام الدراسي.",
          ],
          links: [
            { label: "اطلب نسخة PDF", url: "#contact" },
          ],
        },
        {
          id: "mini-rover",
          number: "04",
          category: "science",
          title: "روبوت الاستكشاف المصغّر",
          year: "2025",
          role: "عضو فريق الميكانيكا والبرمجة",
          excerpt:
            "عربة روبوتية تعليمية صغيرة مزوّدة بحساسات بصرية لتجنب العوائق ورسم مسار حركة آمن في المساحات الضيقة.",
          description:
            "ضمن فريق طلابي للمشاركة في تحدي الروبوتات المدرسي، شاركت في تجميع الهيكل المعدني وتنظيم الأسلاك وتطوير خوارزمية تفادي العوائق الأساسية. علّمتني التجربة أهمية العمل الجماعي والاختبار المتكرر قبل يوم العرض.",
          image: "./assets/project_robotics.jpg",
          imageAlt: "نموذج روبوت استكشاف مصغر بهيكل معدني داكن وأسلاك نحاسية",
          tools: ["Robotics", "Ultrasonic & IR", "Microcontrollers", "عمل جماعي"],
          highlights: [
            "اجتياز مسار العوائق الكامل بنجاح في التجارب العملية.",
            "توثيق مخطط الأسلاك لتسهيل التطوير المستقبلي.",
            "تطوير مهارات العمل الجماعي وحل المشكلات.",
          ],
          links: [
            { label: "تقرير الفريق", url: "#contact" },
          ],
        },
      ],
    },
    achievements: {
      index: "04",
      title: "الإنجازات والتكريمات",
      subtitle: "مساحة لتوثيق شهاداتك ومسابقاتك — النماذج التالية قابلة للتعديل من ملف data.js.",
      items: [
        {
          year: "2026",
          title: "شهادة تفوّق دراسي",
          org: "مدرسة EGLS",
          detail: "تكريم للجهد المستمر والتفوّق في الدراسة المدرسية وتعلّم اللغة الإنجليزية.",
        },
        {
          year: "2026",
          title: "مشاركة في الأنشطة العلمية والتقنية",
          org: "نادي العلوم والأنشطة الطلابية",
          detail: "المساهمة في تجارب عملية ومشاريع تقنية داخل بيئة المدرسة.",
        },
        {
          year: "2025",
          title: "مسار تعلّم تطوير الويب والهكر الأخلاقي",
          org: "تعلّم ذاتي بجانب الدراسة المدرسية",
          detail: "التأسيس في تطوير الويب (HTML, CSS, JavaScript) وفهم مبادئ الأمن السيبراني والهكر الأخلاقي.",
        },
      ],
    },
    activities: {
      index: "05",
      title: "الأنشطة والاهتمامات",
      subtitle: "مسارات التعلّم والأنشطة التي أعمل عليها داخل المدرسة وخارجها.",
      items: [
        {
          period: "2025 — الآن",
          role: "تعلّم ذاتي وتطبيق عملي",
          place: "تطوير الويب",
          summary: "تصميم وبناء صفحات ويب حديثة ومتجاوبة مع الاهتمام بالحركات السلسة وتجربة المستخدم.",
        },
        {
          period: "2025 — الآن",
          role: "استكشاف وأبحاث",
          place: "الهكر الأخلاقي والأمن السيبراني",
          summary: "دراسة أساسيات حماية الشبكات والأنظمة وفهم التفكير الأمني بشكل أخلاقي ومسؤول.",
        },
        {
          period: "2025 — الآن",
          role: "التوازن الدراسي",
          place: "مدرسة EGLS",
          summary: "المشاركة في الأنشطة الطلابية والعمل الجماعي وتنظيم الوقت بين المدرسة والبرمجة.",
        },
      ],
    },
    skills: {
      index: "06",
      title: "المهارات والأدوات",
      groups: [
        {
          heading: "تطوير الويب",
          items: ["HTML5 / CSS3", "JavaScript", "Liquid Glass UI & GSAP", "Git & GitHub"],
        },
        {
          heading: "الهكر الأخلاقي والأمن",
          items: ["أساسيات الهكر الأخلاقي", "الوعي بأمن الويب والشبكات", "تحليل المشكلات التقنية", "التفكير الأمني الدفاعي"],
        },
        {
          heading: "الدراسة واللغات",
          items: ["العربية (لغة أم)", "الإنجليزية (مدرسة EGLS)", "الألمانية", "التعلّم الذاتي والعمل الجماعي"],
        },
      ],
    },
    contact: {
      index: "07",
      title: "لنتواصل.",
      lead: "أرحب بالتواصل والتعاون في مشاريع تطوير الويب، الأمن السيبراني، أو الأنشطة الطلابية وتبادل المعرفة.",
      emailLabel: "البريد الإلكتروني",
      copyBtn: "نسخ",
      copiedBtn: "تم النسخ",
      socialsLabel: "حساباتي على منصات التواصل",
      form: {
        nameLabel: "الاسم",
        namePlaceholder: "اكتب اسمك الكامل",
        emailLabel: "البريد الإلكتروني",
        emailPlaceholder: "name@example.com",
        messageLabel: "الرسالة",
        messagePlaceholder: "اكتب تفاصيل رسالتك أو فرصة التعاون...",
        submitBtn: "إرسال عبر البريد",
        successMsg: "تم تجهيز رسالتك وفتح تطبيق البريد. شكرًا لتواصلك!",
        validationMsg: "من فضلك أدخل الاسم وبريدًا إلكترونيًا صحيحًا ونص الرسالة.",
      },
    },
    footer: {
      note: "تصميم مالك · قابل للتخصيص بسهولة من ملف data.js",
      rights: "جميع الحقوق محفوظة",
      backToTop: "العودة للأعلى",
    },
  },

  // Full English UI Copy (LTR)
  en: {
    meta: {
      title: "Malek Ibrahim — Malek's Design | Student Portfolio (Web Dev & Ethical Hacking)",
      description:
        "Personal and academic portfolio of Malek Ibrahim, a Grade 10 student at EGLS interested in web development and ethical hacking.",
    },
    nav: {
      brand: "Malek Ibrahim",
      about: "About",
      languages: "Languages",
      projects: "Projects",
      achievements: "Honors",
      activities: "Activities",
      contact: "Contact",
      langToggle: "عربي",
      langToggleLabel: "التبديل إلى العربية",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      kicker: "Grade 10 · EGLS",
      headlineLine1: "Malek Ibrahim,",
      headlineLine2: "web dev & ethical hacking.",
      summary:
        "I'm a Grade 10 student at EGLS. Alongside my school studies, I focus on learning web development and ethical hacking fundamentals — documenting my journey and projects right here.",
      primaryCta: "Explore Projects",
      secondaryCta: "Get in Touch",
      printCta: "Print / Save PDF",
      portraitCaption: "Malek Ibrahim — 2026",
      scrollHint: "Scroll to explore",
    },
    stats: [
      { value: "03", label: "Languages (AR · EN · DE)" },
      { value: "02", label: "Core Tech Tracks" },
      { value: "10", label: "Current Grade" },
      { value: "2029", label: "Expected Graduation" },
    ],
    about: {
      index: "01",
      title: "About Me",
      lead: "Balancing high school academics with a focused passion for building modern web interfaces and learning responsible cybersecurity.",
      paragraphs: [
        "I'm Malek Ibrahim, a first-year secondary school student at EGLS. I enjoy hands-on learning and turning technical curiosity into tangible web projects that grow my skills step by step.",
        "Alongside school, I dedicate my time to two core paths: web development for crafting clean, responsive sites, and ethical hacking for understanding how systems and applications are secured.",
      ],
      focusTitle: "Fields I Study & Focus On",
      focusAreas: [
        {
          id: "web",
          accent: "cyan",
          title: "Web Development",
          tag: "Frontend & Web",
          description:
            "Building clean, responsive websites with HTML, CSS, and JavaScript with thoughtful motion and smooth user experience.",
        },
        {
          id: "security",
          accent: "emerald",
          title: "Ethical Hacking",
          tag: "Cybersecurity",
          description:
            "Studying cybersecurity fundamentals, common vulnerabilities, and how to defend systems responsibly and ethically.",
        },
      ],
      factsTitle: "Academic Snapshot",
      facts: [
        { key: "Name", value: "Malek Ibrahim (مالك إبراهيم)" },
        { key: "School", value: "EGLS" },
        { key: "Grade", value: "Grade 10 — First Year Secondary (Class of 2029)" },
        { key: "Tech Focus", value: "Web Development · Ethical Hacking" },
        { key: "Languages", value: "Arabic, English, German" },
        { key: "Email", value: "malekib2210@gmail.com" },
      ],
    },
    languages: {
      index: "02",
      title: "Languages",
      subtitle: "The languages I speak and study across academics and technology.",
      items: [
        {
          code: "AR",
          name: "Arabic",
          nativeName: "العربية",
          accent: "cyan",
          note: "Native Language",
          detail: "Fluent in speaking, reading, and academic writing.",
        },
        {
          code: "EN",
          name: "English",
          nativeName: "English",
          accent: "blue",
          note: "Second Language",
          detail: "Essential to my studies at EGLS, web development docs, and cybersecurity resources.",
        },
        {
          code: "DE",
          name: "German",
          nativeName: "Deutsch",
          accent: "emerald",
          note: "Additional Language",
          detail: "Actively studying to broaden communication and academic opportunities.",
        },
      ],
    },
    projects: {
      index: "03",
      title: "Selected Work",
      subtitle: "Sample project entries showing the layout — swap them anytime with your own inside data.js.",
      allFilter: "All",
      categories: {
        code: "Web Development",
        science: "Science & Robotics",
        editorial: "Writing & Media",
      },
      viewDetails: "View details",
      closeModal: "Close",
      modalLabels: {
        role: "Role",
        year: "Year",
        tools: "Tools & Disciplines",
        highlights: "Key Outcomes",
        links: "Project Links",
      },
      items: [
        {
          id: "miqyas-planner",
          number: "01",
          category: "code",
          title: "Miqyas — Study Session Planner",
          year: "2026",
          role: "Front-End Developer & Designer",
          excerpt:
            "A distraction-free web app helping high school students break syllabi into focused revision blocks and track weekly progress.",
          description:
            "Most productivity apps overwhelm students right before finals. I designed Miqyas with calm typography, offline-first LocalStorage persistence, full Arabic RTL support, a built-in Pomodoro timer, and spaced-repetition checklists.",
          image: "./assets/project_study_app.jpg",
          imageAlt: "Dark laptop running a minimal study planner interface on a wooden desk",
          tools: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
          highlights: [
            "Calm, focused interface designed to reduce study distractions.",
            "Works completely offline with automatic local schedule saving.",
            "Fast load times and fluid layout across phones and desktops.",
          ],
          links: [
            { label: "Live Demo Inquiry", url: "#contact" },
          ],
        },
        {
          id: "solar-tracker",
          number: "02",
          category: "science",
          title: "Dual-Axis Solar Tracker",
          year: "2026",
          role: "System Designer & Lead Researcher",
          excerpt:
            "A low-cost prototype that automatically angles solar panels toward peak sunlight to boost daily efficiency in sunny climates.",
          description:
            "Started from a simple classroom question: how much energy is wasted by fixed panels throughout the day? I built a lightweight aluminum frame powered by LDR sensors and an Arduino controller to track both horizontal and vertical light angles. Field testing showed measurable gains while staying within a student lab budget.",
          image: "./assets/project_solar_blueprint.svg",
          imageAlt: "Technical schematic diagram of a dual-axis solar tracker geometry",
          tools: ["Arduino", "C++", "LDR Sensors", "Prototyping"],
          highlights: [
            "Increased average captured energy by 28% across a 5-day outdoor test.",
            "Built entirely from locally sourced, affordable components.",
            "Ready to expand and present at future school science fairs.",
          ],
          links: [
            { label: "Request Summary", url: "#contact" },
          ],
        },
        {
          id: "ofoq-journal",
          number: "03",
          category: "editorial",
          title: "Ofoq Student Journal",
          year: "2026",
          role: "Founder & Editor-in-Chief",
          excerpt:
            "A student-written publication blending accessible science essays, book reviews, and student reflections.",
          description:
            "I launched Ofoq to give peers a thoughtful space to share curiosity beyond exams. I coordinated our editorial workflow, edited Arabic and English submissions, and oversaw the clean layout across early issues.",
          image: "./assets/project_journalism.jpg",
          imageAlt: "Printed academic magazine pages beside glasses on dark linen",
          tools: ["Editorial Writing", "Science Communication", "Print Layout", "Leadership"],
          highlights: [
            "Organized student submissions into digital and print-ready issues.",
            "Encouraged bilingual writing in both Arabic and English.",
            "Documented school activities and creative ideas year-round.",
          ],
          links: [
            { label: "Request PDF Issue", url: "#contact" },
          ],
        },
        {
          id: "mini-rover",
          number: "04",
          category: "science",
          title: "Miniature Autonomous Rover",
          year: "2025",
          role: "Mechanics & Code Team Member",
          excerpt:
            "An educational rover equipped with optical and distance sensors to navigate obstacles safely through narrow test courses.",
          description:
            "Working inside a student team for a robotics challenge, I assembled the anodized chassis, managed clean wiring, and refined the obstacle-avoidance routine. The process sharpened my documentation and problem-solving habits.",
          image: "./assets/project_robotics.jpg",
          imageAlt: "Miniature matte black autonomous rover chassis",
          tools: ["Robotics", "Ultrasonic & IR", "Microcontrollers", "Teamwork"],
          highlights: [
            "Completed obstacle test runs reliably using distance sensors.",
            "Documented wiring layouts for future iterations.",
            "Strengthened teamwork and hands-on debugging skills.",
          ],
          links: [
            { label: "Team Report", url: "#contact" },
          ],
        },
      ],
    },
    achievements: {
      index: "04",
      title: "Honors & Recognition",
      subtitle: "A place for your certificates and competitions — editable inside data.js.",
      items: [
        {
          year: "2026",
          title: "Academic Excellence Recognition",
          org: "EGLS",
          detail: "Recognized for consistent effort across school coursework and English studies.",
        },
        {
          year: "2026",
          title: "School Science & Tech Participation",
          org: "Student Science & Activities Club",
          detail: "Contributed to practical experiments and technical projects in the school community.",
        },
        {
          year: "2025",
          title: "Web Development & Ethical Hacking Track",
          org: "Independent Learning Alongside School",
          detail: "Building foundations in HTML/CSS/JS web development and ethical hacking principles.",
        },
      ],
    },
    activities: {
      index: "05",
      title: "Activities & Focus",
      subtitle: "Ongoing learning tracks and initiatives inside and outside school.",
      items: [
        {
          period: "2025 — Present",
          role: "Self-Learner & Builder",
          place: "Web Development",
          summary: "Building responsive pages and interfaces with modern styling and smooth motion.",
        },
        {
          period: "2025 — Present",
          role: "Explorer & Researcher",
          place: "Ethical Hacking & Security",
          summary: "Learning security fundamentals and defensive thinking ethically and responsibly.",
        },
        {
          period: "2025 — Present",
          role: "Student Life",
          place: "EGLS",
          summary: "Balancing schoolwork, teamwork, and self-directed technical learning.",
        },
      ],
    },
    skills: {
      index: "06",
      title: "Skills & Tools",
      groups: [
        {
          heading: "Web Development",
          items: ["HTML5 / CSS3", "JavaScript", "Liquid Glass UI & GSAP", "Git & GitHub"],
        },
        {
          heading: "Ethical Hacking & Security",
          items: ["Ethical Hacking Basics", "Web & Network Security Awareness", "Technical Troubleshooting", "Defensive Thinking"],
        },
        {
          heading: "Academics & Languages",
          items: ["Arabic (Native)", "English (EGLS)", "German", "Self-Directed Learning"],
        },
      ],
    },
    contact: {
      index: "07",
      title: "Let's connect.",
      lead: "Open to collaborations on web development, cybersecurity learning, student projects, and sharing ideas.",
      emailLabel: "Email Address",
      copyBtn: "Copy",
      copiedBtn: "Copied",
      socialsLabel: "Social Profiles",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your full name",
        emailLabel: "Email",
        emailPlaceholder: "name@example.com",
        messageLabel: "Message",
        messagePlaceholder: "Share a note about a project, collaboration, or question...",
        submitBtn: "Open Email Draft",
        successMsg: "Your email draft has been prepared. Thank you for reaching out!",
        validationMsg: "Please provide your name, a valid email address, and a message.",
      },
    },
    footer: {
      note: "Malek's Design (تصميم مالك) · Easily editable inside data.js",
      rights: "All rights reserved",
      backToTop: "Back to top",
    },
  },
};
