import type { Lang } from "@/context/AppContext";

export interface LocalizedBlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}

export interface LocalizedService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  accent: "bronze" | "cyan";
  iconName: "Compass" | "Fan" | "Code2" | "TrendingUp";
}

export interface LocalizedMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  avatar: string;
  accent: "bronze" | "cyan";
  contacts: {
    website?: string;
    github?: string;
    email?: string;
    phone?: string;
    telegram?: string;
    linkedin?: string;
  };
}

export interface TranslationBundle {
  brandName: string;
  brandSub: string;
  nav: {
    home: string;
    blog: string;
    services: string;
    team: string;
    careers: string;
    contact: string;
    staffLogin: string;
  };
  hero: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  blog: {
    badge: string;
    heading: string;
    subheading: string;
    readMore: string;
    posts: LocalizedBlogPost[];
  };
  services: {
    badge: string;
    heading: string;
    subheading: string;
    cta: string;
    items: LocalizedService[];
  };
  team: {
    badge: string;
    heading: string;
    subheading: string;
    viewProfile: string;
    labels: {
      website: string;
      github: string;
      email: string;
      phone: string;
      telegram: string;
      linkedin: string;
      viewLinkedin: string;
    };
    members: LocalizedMember[];
  };
  careers: {
    badge: string;
    heading: string;
    subheading: string;
    tracks: string[];
    formTitle: string;
    formSubtitle: string;
    positionLabel: string;
    portfolioLabel: string;
    portfolioPlaceholder: string;
    resumeLabel: string;
    resumeHint: string;
    notesLabel: string;
    notesPlaceholder: string;
    submit: string;
    successTitle: string;
    successDesc: string;
    newResume: string;
  };
  contact: {
    badge: string;
    heading: string;
    subheading: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    addressValue: string;
    formTitle: string;
    formSubtitle: string;
    copyright: string;
    locationBadge: string;
  };
  form: {
    clientTypeLabel: string;
    personal: string;
    company: string;
    categoryLabel: string;
    categories: string[];
    companyNameLabel: string;
    companyNamePlaceholder: string;
    regNumberLabel: string;
    regNumberPlaceholder: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    emailLabel: string;
    optional: string;
    descLabel: string;
    descPlaceholder: string;
    fileLabel: string;
    fileHint: string;
    submit: string;
    submitting: string;
    successTitle: string;
    newRequest: string;
    routedPrefix: string;
    routedMid: string;
    routedEmailSent: string;
  };
  staff: {
    titleLogin: string;
    titlePanel: string;
    welcomePrefix: string;
    panelSub: string;
    username: string;
    password: string;
    loginBtn: string;
    logout: string;
    loginError: string;
    filterLabel: string;
    all: string;
    loading: string;
    empty: string;
    personalBadge: string;
    companyBadge: string;
    companyPrefix: string;
    regPrefix: string;
    attachmentPrefix: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationBundle> = {
  fa: {
    brandName: "گروه توسعه آریانیل",
    brandSub: "ARIANEEL GROUP",
    nav: {
      home: "خانه",
      blog: "وبلاگ",
      services: "خدمات",
      team: "تیم ما",
      careers: "همکاری",
      contact: "تماس با ما",
      staffLogin: "ورود پرسنل",
    },
    hero: {
      badge: "مشهد، ایران",
      titlePrefix: "گروه توسعه",
      titleHighlight: "آریانیل",
      subtitle: "ارائه خدمات تخصصی مهندسی، معماری و تحول دیجیتال در مشهد",
      primaryCta: "مشاهده خدمات",
      secondaryCta: "ارتباط با ما",
    },
    blog: {
      badge: "وبلاگ‌های روزانه",
      heading: "تازه‌ترین یادداشت‌ها و مقالات تخصصی",
      subheading:
        "تحلیل‌ها و تجربیات روز تیم آریانیل در حوزه‌های معماری، تاسیسات مکانیکی، وب و توسعه کسب‌وکار.",
      readMore: "مطالعه",
      posts: [
        {
          id: "bim-modern-architecture",
          title: "نقش مدل‌سازی اطلاعات ساختمان (BIM) در معماری پایدار و هوشمند",
          excerpt:
            "چگونه همگام‌سازی داده‌های سه‌بعدی و دوقلوی دیجیتال، خطاهای اجرایی را به صفر رسانده و بهره‌وری انرژی را در پروژه‌های لوکس مشهد متحول می‌کند.",
          content:
            "فناوری مدل‌سازی اطلاعات ساختمان (BIM) فراتر از یک ترسیم سه‌بعدی ساده است؛ این رویکرد یکپارچه تمامی داده‌های معماری، سازه و تاسیسات را در یک مدل هوشمند گرد هم می‌آورد. در گروه توسعه آریانیل، استفاده از BIM پیش از شروع عملیات اجرایی باعث کشف تداخل‌های احتمالی، برآورد دقیق هزینه‌ها و بهینه‌سازی مصرف انرژی در ساختمان‌های مدرن مشهد می‌شود.",
          category: "معماری و BIM",
          readTime: "۵ دقیقه مطالعه",
          date: "۱۴ آذر ۱۴۰۵",
          image: "/images/blog-architecture-bim.jpg",
        },
        {
          id: "smart-hvac-systems",
          title: "بهینه‌سازی سیستم‌های مکانیک ساختمان و تهویه مطبوع هوشمند",
          excerpt:
            "بررسی استانداردهای نوین طراحی تاسیسات مکانیکی، کاهش مصرف انرژی تا ۴۰ درصد و یکپارچه‌سازی موتورخانه‌های هوشمند در برج‌های مسکونی و تجاری.",
          content:
            "طراحی اصولی سیستم‌های مکانیک و تهویه مطبوع (HVAC) نقشی حیاتی در آسایش ساکنین و کاهش هزینه‌های بهره‌برداری دارد. با بهره‌گیری از سیستم‌های VRF، بازیاب‌های حرارتی و کنترلرهای هوشمند BMS، می‌توان راندمان انرژی ساختمان را به‌صورت چشمگیری افزایش داد و استهلاک تجهیزات موتورخانه را به حداقل رساند.",
          category: "مکانیک ساختمان",
          readTime: "۴ دقیقه مطالعه",
          date: "۱۲ آذر ۱۴۰۵",
          image: "/images/blog-mechanical-hvac.svg",
        },
        {
          id: "digital-transformation-web",
          title: "توسعه کسب‌وکار در عصر دیجیتال: از وب‌سایت مدرن تا رشد مقیاس‌پذیر",
          excerpt:
            "چرا معماری نرم‌افزار تمیز، تجربه کاربری (UX) دقیق و استراتژی‌های داده‌محور، مزیت رقابتی اصلی برندهای پیشرو در بازار امروز است.",
          content:
            "امروزه وب‌سایت تنها یک کاتالوگ آنلاین نیست، بلکه قلب تپنده جذب مشتری و اعتبار دیجیتال یک برند است. ترکیب سرعت بالا با معماری Next.js، طراحی رابط کاربری چشم‌نواز و استراتژی‌های بازاریابی هدفمند، کسب‌وکارهای سنتی و مدرن را به رهبران بازار خود تبدیل می‌کند.",
          category: "وب و توسعه کسب‌وکار",
          readTime: "۶ دقیقه مطالعه",
          date: "۱۰ آذر ۱۴۰۵",
          image: "/images/blog-web-business.svg",
        },
      ],
    },
    services: {
      badge: "خدمات تخصصی",
      heading: "حوزه‌های فعالیت گروه توسعه آریانیل",
      subheading:
        "برای مشاهده جزئیات و ثبت درخواست در هر بخش، روی کارت مورد نظر کلیک کنید.",
      cta: "ثبت درخواست",
      items: [
        {
          id: "architecture",
          title: "معماری ساختمان",
          subtitle: "Architectural Design & Engineering",
          description:
            "طراحی معماری مدرن، لوکس و پایدار با بهره‌گیری از فناوری BIM، مدلسازی سه‌بعدی دقیق و نظارت عالیه بر اجرا در پروژه‌های مسکونی، تجاری و اداری.",
          features: [
            "طراحی فاز یک و دو معماری مطابق با ضوابط نظام مهندسی",
            "مدلسازی اطلاعات ساختمان (BIM) و رندرینگ واقع‌گرایانه",
            "طراحی داخلی مینیمال، لوکس و بهینه‌سازی فضا",
            "مقاوم‌سازی و بازآفرینی فضاهای شهری",
          ],
          accent: "bronze",
          iconName: "Compass",
        },
        {
          id: "mechanical",
          title: "مکانیک ساختمان",
          subtitle: "Building Mechanical Systems & HVAC",
          description:
            "طراحی، محاسبات و نظارت بر سیستم‌های تاسیسات مکانیکی، تهویه مطبوع (HVAC)، آبرسانی، اطفای حریق و هوشمندسازی موتورخانه‌ها با بالاترین راندمان.",
          features: [
            "محاسبات بار حرارتی و برودتی با نرم‌افزارهای تخصصی",
            "طراحی سیستم‌های VRF، چیلر و هواسازهای هوشمند",
            "طراحی شبکه‌های آبرسانی، فاضلاب و اعلام و اطفای حریق",
            "بهینه‌سازی مصرف انرژی و ممیزی تاسیسات",
          ],
          accent: "cyan",
          iconName: "Fan",
        },
        {
          id: "web-dev",
          title: "طراحی و توسعه وب‌سایت",
          subtitle: "Web Design & Modern Development",
          description:
            "خلق پلتفرم‌های وب سریع، امن و مقیاس‌پذیر با معماری مدرن (Next.js / React)، رابط کاربری چشم‌نواز و سئوی تکنیکال برای برندهای متمایز.",
          features: [
            "طراحی اختصاصی UI/UX منطبق بر هویت بصری برند",
            "توسعه فول‌استک با Next.js، TypeScript و Tailwind CSS",
            "پورتال‌های سازمانی، فروشگاهی و داشبوردهای مدیریتی",
            "بهینه‌سازی سرعت (Core Web Vitals) و سئوی فنی",
          ],
          accent: "cyan",
          iconName: "Code2",
        },
        {
          id: "business-dev",
          title: "توسعه کسب‌وکار",
          subtitle: "Business Development & Strategic Growth",
          description:
            "مشاوره استراتژیک، بازطراحی مدل کسب‌وکار، دیجیتال‌سازی فرآیندهای سازمانی و تدوین نقشه راه رشد برای شرکت‌ها و استارتاپ‌ها.",
          features: [
            "تدوین استراتژی رشد، بازاریابی B2B و ورود به بازار",
            "تحلیل رقبا، امکان‌سنجی پروژه‌ها و مدل‌سازی مالی",
            "تحول دیجیتال و یکپارچه‌سازی سیستم‌های مدیریت پروژه",
            "مشاوره برندینگ، جذب سرمایه و توسعه شبکه‌های فروش",
          ],
          accent: "bronze",
          iconName: "TrendingUp",
        },
      ],
    },
    team: {
      badge: "تیم تخصصی آریانیل",
      heading: "مدیریت و متخصصان مجموعه",
      subheading:
        "برای مشاهده مشخصات کامل و راه‌های ارتباطی هر عضو، روی پروفایل کلیک کنید.",
      viewProfile: "مشاهده مشخصات",
      labels: {
        website: "وب‌سایت",
        github: "گیت‌هاب",
        email: "ایمیل",
        phone: "تلفن",
        telegram: "تلگرام",
        linkedin: "لینکدین",
        viewLinkedin: "مشاهده پروفایل",
      },
      members: [
        {
          id: "ceo",
          name: "محمد طهان",
          role: "CEO | مدیر عامل",
          specialty: "مدیر عامل گروه توسعه آریانیل",
          bio: "هدایت استراتژیک پروژه‌های کلان مهندسی، مدیریت یکپارچه ساخت و توسعه زیرساخت‌های تحول دیجیتال.",
          avatar: "/images/team-ceo.svg",
          accent: "bronze",
          contacts: {
            phone: "09355698649",
            telegram: "https://t.me/UGwjkopmn",
          },
        },
        {
          id: "developer",
          name: "امیر طهان",
          role: "CTO | مدیر ارشد تکنولوژی",
          specialty: "مدیر ارشد تکنولوژی و توسعه‌دهنده فول‌استک",
          bio: "معماری نرم‌افزارهای وب مقیاس‌پذیر، طراحی سیستم‌های ابری و راهبری فنی تحول دیجیتال.",
          avatar: "/images/team-amir.jpg",
          accent: "cyan",
          contacts: {
            website: "https://amirtahan.ir/",
            github: "https://github.com/AmirTahan80",
            email: "eng.amirtahan@gmail.com",
            phone: "09363796401",
            telegram: "https://t.me/AmirTahan1",
          },
        },
        {
          id: "marketing",
          name: "بهنوش اکبری",
          role: "CPO | مدیر ارشد محصول",
          specialty: "CPO بخش تکنولوژی و مارکتینگ",
          bio: "راهبری استراتژی محصول در بخش تکنولوژی، برنامه‌ریزی و کنترل پروژه و توسعه کسب‌وکار.",
          avatar: "/images/team-marketing.svg",
          accent: "bronze",
          contacts: {
            phone: "0910******",
            email: "eng.bhakbari@gmail.com",
            linkedin: "https://www.linkedin.com/in/eng-bhnush-akbari/",
            github: "https://github.com/Behnush-Akbari",
          },
        },
        {
          id: "architect",
          name: "افسانه طهان",
          role: "مهندس معمار ارشد",
          specialty: "مهندس معمار ارشد دپارتمان ساختمانی",
          bio: "طراحی معماری معاصر، مدل‌سازی اطلاعات ساختمان (BIM) و نظارت تخصصی بر پروژه‌های ساختمانی.",
          avatar: "/images/team-architect.svg",
          accent: "cyan",
          contacts: {
            phone: "0915******",
            telegram: "*********",
          },
        },
        {
          id: "qc",
          name: "احمد ابوالزاده",
          role: "QC | مهندس ناظر ارشد",
          specialty: "مهندس ناظر ارشد دپارتمان ساختمانی",
          bio: "بازرسی فنی، کنترل کیفیت مصالح و اجرا، و اطمینان از انطباق کامل پروژه‌های ساختمانی با استانداردهای مهندسی.",
          avatar: "/images/team-qc.svg",
          accent: "bronze",
          contacts: {},
        },
      ],
    },
    careers: {
      badge: "همکاری و جذب استعداد",
      heading: "به تیم تخصصی آریانیل بپیوندید",
      subheading:
        "اگر در حوزه‌های معماری، مهندسی مکانیک و QC، توسعه وب یا مارکتینگ و محصول متخصص هستید، رزومه خود را برای ما ارسال کنید.",
      tracks: [
        "معماری و مدل‌سازی BIM",
        "مهندسی مکانیک، تاسیسات و نظارت (QC)",
        "توسعه نرم‌افزار و وب (Next.js / React)",
        "مارکتینگ، فروش و مدیریت محصول",
      ],
      formTitle: "فرم استخدام و ارسال رزومه",
      formSubtitle:
        "مشخصات و فایل رزومه خود را ارسال کنید تا تیم منابع انسانی و مدیریت آریانیل با شما تماس بگیرد.",
      positionLabel: "حوزه تخصصی / موقعیت شغلی",
      portfolioLabel: "لینک پورتفولیو، لینکدین یا گیت‌هاب",
      portfolioPlaceholder: "https://...",
      resumeLabel: "آپلود فایل رزومه (PDF یا Word)",
      resumeHint: "انتخاب فایل رزومه (PDF, DOCX)",
      notesLabel: "معرفی کوتاه و سوابق کاری",
      notesPlaceholder: "خلاصه‌ای از تجربیات، مهارت‌ها و پروژه‌های قبلی خود بنویسید...",
      submit: "ارسال رزومه",
      successTitle: "رزومه شما با موفقیت ثبت شد!",
      successDesc:
        "سپاسگزاریم. رزومه شما توسط تیم مدیریت و منابع انسانی آریانیل بررسی خواهد شد.",
      newResume: "ارسال رزومه جدید",
    },
    contact: {
      badge: "تماس با ما",
      heading: "راه‌های ارتباطی آریانیل",
      subheading:
        "برای مشاوره و هماهنگی پروژه‌ها می‌توانید مستقیماً با ما در تماس باشید.",
      phoneLabel: "شماره تماس",
      emailLabel: "ایمیل",
      addressLabel: "آدرس",
      addressValue: "مشهد",
      formTitle: "فرم درخواست آزاد",
      formSubtitle:
        "دسته‌بندی پروژه و نوع درخواست را انتخاب کنید تا به کارشناس مربوطه ارجاع شود.",
      copyright: "© ۱۴۰۵ گروه توسعه آریانیل. تمامی حقوق محفوظ است.",
      locationBadge: "مشهد، ایران",
    },
    form: {
      clientTypeLabel: "نوع درخواست‌کننده",
      personal: "پروژه شخصی",
      company: "شرکت / سازمان",
      categoryLabel: "دسته‌بندی پروژه / موضوع",
      categories: [
        "معماری ساختمان",
        "مکانیک ساختمان",
        "طراحی و توسعه وب‌سایت",
        "توسعه کسب‌وکار",
        "انتقادات و پیشنهادات",
      ],
      companyNameLabel: "نام شرکت / سازمان *",
      companyNamePlaceholder: "نام رسمی شرکت یا سازمان",
      regNumberLabel: "شماره ثبت *",
      regNumberPlaceholder: "شماره ثبت شرکت",
      nameLabel: "نام و نام خانوادگی *",
      namePlaceholder: "نام و نام خانوادگی",
      phoneLabel: "شماره تماس *",
      emailLabel: "ایمیل",
      optional: "(اختیاری)",
      descLabel: "توضیحات پروژه",
      descPlaceholder: "توضیحات پروژه یا درخواست خود را بنویسید...",
      fileLabel: "آپلود فایل پروژه",
      fileHint: "انتخاب فایل (PDF، تصویر، نقشه یا فایل فشرده)",
      submit: "ارسال درخواست",
      submitting: "در حال ارسال...",
      successTitle: "درخواست شما با موفقیت ثبت و ارسال شد!",
      newRequest: "ارسال درخواست جدید",
      routedPrefix: "درخواست شما در دسته‌بندی",
      routedMid: "ثبت و به",
      routedEmailSent: "و ایمیل اطلاع‌رسانی ارسال گردید:",
    },
    staff: {
      titleLogin: "ورود پرسنل",
      titlePanel: "پنل درخواست‌ها",
      welcomePrefix: "خوش آمدید،",
      panelSub: "گروه توسعه آریانیل",
      username: "نام کاربری",
      password: "رمز عبور",
      loginBtn: "ورود به پنل پرسنل",
      logout: "خروج",
      loginError: "نام کاربری یا رمز عبور اشتباه است.",
      filterLabel: "فیلتر بر اساس دسته‌بندی خدمات:",
      all: "همه",
      loading: "در حال بارگذاری درخواست‌ها...",
      empty: "هنوز درخواستی در این دسته‌بندی ثبت نشده است.",
      personalBadge: "شخصی",
      companyBadge: "سازمانی",
      companyPrefix: "شرکت:",
      regPrefix: "شماره ثبت:",
      attachmentPrefix: "فایل پیوست:",
    },
  },
  en: {
    brandName: "Arianeel Development Group",
    brandSub: "ARIANEEL GROUP",
    nav: {
      home: "Home",
      blog: "Insights",
      services: "Services",
      team: "Team",
      careers: "Careers",
      contact: "Contact",
      staffLogin: "Staff Portal",
    },
    hero: {
      badge: "Mashhad, Iran",
      titlePrefix: "Arianeel",
      titleHighlight: "Development Group",
      subtitle:
        "Specialized Architectural Engineering, MEP Systems, Web Development & Business Growth Consulting in Mashhad",
      primaryCta: "Explore Services",
      secondaryCta: "Contact Us",
    },
    blog: {
      badge: "Daily Insights",
      heading: "Latest Articles & Engineering Perspectives",
      subheading:
        "Insights from the Arianeel team on modern architecture, smart HVAC systems, web platforms, and enterprise growth.",
      readMore: "Read more",
      posts: [
        {
          id: "bim-modern-architecture",
          title:
            "The Role of Building Information Modeling (BIM) in Sustainable Architecture",
          excerpt:
            "How 3D digital-twin synchronization eliminates execution clashes and transforms energy efficiency in luxury projects.",
          content:
            "Building Information Modeling (BIM) goes far beyond simple 3D drafting; it unifies architectural, structural, and MEP data into one intelligent model. At Arianeel Development Group, leveraging BIM before construction detects clashes early, ensures accurate cost estimation, and optimizes energy performance.",
          category: "Architecture & BIM",
          readTime: "5 min read",
          date: "Dec 2026",
          image: "/images/blog-architecture-bim.jpg",
        },
        {
          id: "smart-hvac-systems",
          title: "Optimizing Building Mechanical Systems & Smart HVAC",
          excerpt:
            "Modern MEP engineering standards, reducing energy consumption by up to 40%, and integrating smart plant rooms.",
          content:
            "Properly engineered mechanical and HVAC systems are vital for occupant comfort and lower operational costs. Using VRF systems, heat recovery units, and smart BMS controllers dramatically boosts building energy efficiency.",
          category: "Mechanical & HVAC",
          readTime: "4 min read",
          date: "Dec 2026",
          image: "/images/blog-mechanical-hvac.svg",
        },
        {
          id: "digital-transformation-web",
          title:
            "Business Growth in the Digital Era: Modern Web & Scalable Strategy",
          excerpt:
            "Why clean software architecture, refined UX, and data-driven strategies are the core competitive edge today.",
          content:
            "A modern website is more than an online brochure—it is the engine of customer acquisition and brand authority. Combining high-speed Next.js architecture with intuitive UI/UX turns growing businesses into market leaders.",
          category: "Web & Business",
          readTime: "6 min read",
          date: "Nov 2026",
          image: "/images/blog-web-business.svg",
        },
      ],
    },
    services: {
      badge: "Core Services",
      heading: "Arianeel Multidisciplinary Solutions",
      subheading:
        "Click any service card to view full deliverables and submit a direct inquiry.",
      cta: "Request Service",
      items: [
        {
          id: "architecture",
          title: "Architectural Design",
          subtitle: "Architectural Design & BIM Engineering",
          description:
            "Modern, luxury, and sustainable architectural design powered by BIM modeling, 3D visualization, and construction supervision.",
          features: [
            "Phase 1 & 2 architectural blueprints per engineering standards",
            "Building Information Modeling (BIM) & photorealistic rendering",
            "Minimalist luxury interior design & space optimization",
            "Structural retrofitting and urban regeneration",
          ],
          accent: "bronze",
          iconName: "Compass",
        },
        {
          id: "mechanical",
          title: "Building Mechanics & HVAC",
          subtitle: "Building Mechanical Systems & HVAC",
          description:
            "Engineering, load calculation, and supervision of HVAC, plumbing, fire protection, and smart mechanical rooms.",
          features: [
            "Thermal and cooling load calculations with specialized software",
            "VRF, chiller, and smart air-handling unit design",
            "Plumbing, drainage, and fire suppression networks",
            "Energy auditing and mechanical optimization",
          ],
          accent: "cyan",
          iconName: "Fan",
        },
        {
          id: "web-dev",
          title: "Web Design & Development",
          subtitle: "Web Design & Modern Full-Stack",
          description:
            "Fast, secure, and scalable web platforms built with Next.js, React, refined UI/UX, and technical SEO.",
          features: [
            "Custom UI/UX tailored to your brand identity",
            "Full-stack development with Next.js, TypeScript & Tailwind",
            "Enterprise portals, e-commerce, and executive dashboards",
            "Core Web Vitals speed & technical SEO optimization",
          ],
          accent: "cyan",
          iconName: "Code2",
        },
        {
          id: "business-dev",
          title: "Business Development",
          subtitle: "Strategic Growth & Project Management",
          description:
            "Strategic consulting, business model innovation, digital transformation, and growth roadmaps for enterprises.",
          features: [
            "B2B growth strategy & market entry planning",
            "Competitor analysis, feasibility & financial modeling",
            "Digital transformation & PM system integration",
            "Brand positioning and sales channel expansion",
          ],
          accent: "bronze",
          iconName: "TrendingUp",
        },
      ],
    },
    team: {
      badge: "Leadership & Experts",
      heading: "Meet the Arianeel Team",
      subheading:
        "Click any profile card to view direct contact channels and social links.",
      viewProfile: "View Profile",
      labels: {
        website: "Website",
        github: "GitHub",
        email: "Email",
        phone: "Phone",
        telegram: "Telegram",
        linkedin: "LinkedIn",
        viewLinkedin: "View Profile",
      },
      members: [
        {
          id: "ceo",
          name: "Mohammad Tahan",
          role: "CEO | Chief Executive Officer",
          specialty: "CEO, Arianeel Development Group",
          bio: "Leading strategic engineering initiatives, integrated construction management, and digital transformation.",
          avatar: "/images/team-ceo.svg",
          accent: "bronze",
          contacts: {
            phone: "09355698649",
            telegram: "https://t.me/UGwjkopmn",
          },
        },
        {
          id: "developer",
          name: "Amir Tahan",
          role: "CTO | Chief Technology Officer",
          specialty: "CTO & Senior Full-Stack Developer",
          bio: "Architecting scalable web platforms, cloud infrastructure, and leading digital engineering.",
          avatar: "/images/team-amir.jpg",
          accent: "cyan",
          contacts: {
            website: "https://amirtahan.ir/",
            github: "https://github.com/AmirTahan80",
            email: "eng.amirtahan@gmail.com",
            phone: "09363796401",
            telegram: "https://t.me/AmirTahan1",
          },
        },
        {
          id: "marketing",
          name: "Behnush Akbari",
          role: "CPO | Chief Product Officer",
          specialty: "CPO of Technology Dept & Marketing",
          bio: "Leading product strategy in the technology department, project planning, and strategic growth.",
          avatar: "/images/team-marketing.svg",
          accent: "bronze",
          contacts: {
            phone: "0910******",
            email: "eng.bhakbari@gmail.com",
            linkedin: "https://www.linkedin.com/in/eng-bhnush-akbari/",
            github: "https://github.com/Behnush-Akbari",
          },
        },
        {
          id: "architect",
          name: "Afsaneh Tahan",
          role: "Senior Architect",
          specialty: "Senior Architect — Construction Dept",
          bio: "Contemporary architectural design, BIM modeling, and specialized supervision of building projects.",
          avatar: "/images/team-architect.svg",
          accent: "cyan",
          contacts: {
            phone: "0915******",
            telegram: "*********",
          },
        },
        {
          id: "qc",
          name: "Ahmad Abolzadeh",
          role: "QC | Senior Inspection Engineer",
          specialty: "Senior QC Engineer — Construction Dept",
          bio: "Technical inspection, material and execution quality control, and compliance with engineering standards.",
          avatar: "/images/team-qc.svg",
          accent: "bronze",
          contacts: {},
        },
      ],
    },
    careers: {
      badge: "Careers & Talent",
      heading: "Join the Arianeel Team",
      subheading:
        "If you specialize in architecture, mechanical/QC engineering, web development, or product & marketing, send us your resume.",
      tracks: [
        "Architecture & BIM Modeling",
        "Mechanical, MEP & QC Supervision",
        "Web & Software Development (Next.js / React)",
        "Marketing, Growth & Product Management",
      ],
      formTitle: "Career Application & Resume Form",
      formSubtitle:
        "Submit your details and resume so our leadership and HR team can review your profile.",
      positionLabel: "Area of Expertise / Position",
      portfolioLabel: "Portfolio, LinkedIn or GitHub Link",
      portfolioPlaceholder: "https://...",
      resumeLabel: "Upload Resume (PDF or Word)",
      resumeHint: "Choose resume file (PDF, DOCX)",
      notesLabel: "Short Bio & Experience",
      notesPlaceholder: "Summarize your experience, skills, and key projects...",
      submit: "Submit Resume",
      successTitle: "Your resume has been submitted!",
      successDesc:
        "Thank you. Our management and HR team will review your application shortly.",
      newResume: "Submit Another Application",
    },
    contact: {
      badge: "Contact Us",
      heading: "Connect with Arianeel",
      subheading:
        "Reach out directly or submit an open project inquiry to be routed to the right specialist.",
      phoneLabel: "Phone",
      emailLabel: "Email",
      addressLabel: "Location",
      addressValue: "Mashhad, Iran",
      formTitle: "Open Request Form",
      formSubtitle:
        "Select your project category and requester type to route your inquiry immediately.",
      copyright: "© 2026 Arianeel Development Group. All rights reserved.",
      locationBadge: "Mashhad, Iran",
    },
    form: {
      clientTypeLabel: "Requester Type",
      personal: "Personal Project",
      company: "Company / Organization",
      categoryLabel: "Project Category / Topic",
      categories: [
        "معماری ساختمان",
        "مکانیک ساختمان",
        "طراحی و توسعه وب‌سایت",
        "توسعه کسب‌وکار",
        "انتقادات و پیشنهادات",
      ],
      companyNameLabel: "Company / Organization Name *",
      companyNamePlaceholder: "Official company name",
      regNumberLabel: "Registration Number *",
      regNumberPlaceholder: "Company registration number",
      nameLabel: "Full Name *",
      namePlaceholder: "Your full name",
      phoneLabel: "Phone Number *",
      emailLabel: "Email",
      optional: "(Optional)",
      descLabel: "Project Details",
      descPlaceholder: "Describe your project scope, goals, or inquiry...",
      fileLabel: "Upload Project File",
      fileHint: "Choose a file (PDF, image, CAD, or archive)",
      submit: "Submit Request",
      submitting: "Submitting...",
      successTitle: "Your request has been submitted!",
      newRequest: "Submit Another Request",
      routedPrefix: "Your inquiry under",
      routedMid: "has been routed to",
      routedEmailSent: "and notification email sent to:",
    },
    staff: {
      titleLogin: "Staff Portal",
      titlePanel: "Requests Dashboard",
      welcomePrefix: "Welcome,",
      panelSub: "Arianeel Development Group",
      username: "Username",
      password: "Password",
      loginBtn: "Sign In",
      logout: "Sign Out",
      loginError: "Invalid username or password.",
      filterLabel: "Filter by service category:",
      all: "All",
      loading: "Loading requests...",
      empty: "No requests submitted in this category yet.",
      personalBadge: "Personal",
      companyBadge: "Company",
      companyPrefix: "Company:",
      regPrefix: "Reg No:",
      attachmentPrefix: "Attachment:",
    },
  },
  de: {
    brandName: "Arianeel Entwicklungsgruppe",
    brandSub: "ARIANEEL GROUP",
    nav: {
      home: "Startseite",
      blog: "Magazin",
      services: "Leistungen",
      team: "Team",
      careers: "Karriere",
      contact: "Kontakt",
      staffLogin: "Mitarbeiter-Login",
    },
    hero: {
      badge: "Maschhad, Iran",
      titlePrefix: "Arianeel",
      titleHighlight: "Entwicklungsgruppe",
      subtitle:
        "Spezialisierte Dienstleistungen in Architektur, Gebäudetechnik (HLK), Webentwicklung und Unternehmensentwicklung",
      primaryCta: "Leistungen entdecken",
      secondaryCta: "Kontakt aufnehmen",
    },
    blog: {
      badge: "Tägliche Einblicke",
      heading: "Aktuelle Fachartikel & Perspektiven",
      subheading:
        "Einblicke des Arianeel-Teams zu moderner Architektur, smarter Gebäudetechnik, Web-Plattformen und Wachstum.",
      readMore: "Weiterlesen",
      posts: [
        {
          id: "bim-modern-architecture",
          title:
            "Die Rolle von Building Information Modeling (BIM) in nachhaltiger Architektur",
          excerpt:
            "Wie 3D-Digital-Twin-Synchronisierung Planungsfehler eliminiert und Energieeffizienz revolutioniert.",
          content:
            "Building Information Modeling (BIM) geht weit über einfaches 3D-Zeichnen hinaus: Es vereint Architektur-, Tragwerks- und Haustechnikdaten in einem intelligenten Modell. Bei Arianeel reduziert BIM Konflikte vor Baubeginn und optimiert die Energiebilanz.",
          category: "Architektur & BIM",
          readTime: "5 Min. Lesezeit",
          date: "Dez 2026",
          image: "/images/blog-architecture-bim.jpg",
        },
        {
          id: "smart-hvac-systems",
          title: "Optimierung von Gebäudetechnik & smarten HLK-Systemen",
          excerpt:
            "Moderne HLK-Standards, bis zu 40 % weniger Energieverbrauch und intelligente Technikzentralen.",
          content:
            "Durchdachte Heizungs-, Lüftungs- und Klimasysteme (HLK) sind entscheidend für Komfort und Betriebskosten. VRF-Systeme, Wärmerückgewinnung und smarte BMS-Steuerungen steigern die Effizienz erheblich.",
          category: "Gebäudetechnik",
          readTime: "4 Min. Lesezeit",
          date: "Dez 2026",
          image: "/images/blog-mechanical-hvac.svg",
        },
        {
          id: "digital-transformation-web",
          title:
            "Unternehmenswachstum im digitalen Zeitalter: Modernes Web & Strategie",
          excerpt:
            "Warum saubere Softwarearchitektur, präzises UX-Design und datenbasierte Strategien entscheidend sind.",
          content:
            "Eine moderne Website ist heute das Herzstück der Kundengewinnung. Die Kombination aus Next.js-Performance, klarem UI/UX-Design und gezieltem Marketing macht Unternehmen zu Marktführern.",
          category: "Web & Business",
          readTime: "6 Min. Lesezeit",
          date: "Nov 2026",
          image: "/images/blog-web-business.svg",
        },
      ],
    },
    services: {
      badge: "Fachbereiche",
      heading: "Integrierte Lösungen von Arianeel",
      subheading:
        "Klicken Sie auf eine Karte, um Details anzusehen und direkt eine Anfrage zu senden.",
      cta: "Anfrage senden",
      items: [
        {
          id: "architecture",
          title: "Gebäudearchitektur",
          subtitle: "Architekturdesign & BIM-Planung",
          description:
            "Moderne, luxuriöse und nachhaltige Architekturplanung mit BIM-Technologie, 3D-Visualisierung und Bauleitung.",
          features: [
            "Entwurfs- und Ausführungsplanung nach Ingenieurstandards",
            "Building Information Modeling (BIM) & 3D-Rendering",
            "Minimalistisches Interior Design & Raumoptimierung",
            "Sanierung und urbane Neugestaltung",
          ],
          accent: "bronze",
          iconName: "Compass",
        },
        {
          id: "mechanical",
          title: "Gebäudemechanik & HLK",
          subtitle: "Heizung, Lüftung, Klima & Sanitär",
          description:
            "Planung, Berechnung und Überwachung von HLK-Anlagen, Sanitär, Brandschutz und smarten Heizzentralen.",
          features: [
            "Heiz- und Kühllastberechnungen mit Fachsoftware",
            "VRF-, Kältemaschinen- und smarte Lüftungsplanung",
            "Wasser-, Abwasser- und Brandschutzsysteme",
            "Energieaudit und Anlagenoptimierung",
          ],
          accent: "cyan",
          iconName: "Fan",
        },
        {
          id: "web-dev",
          title: "Webdesign & Entwicklung",
          subtitle: "Moderne Full-Stack-Webentwicklung",
          description:
            "Schnelle, sichere und skalierbare Web-Plattformen mit Next.js, React, exzellentem UI/UX und technischem SEO.",
          features: [
            "Individuelles UI/UX-Design passend zur Markenidentität",
            "Full-Stack-Entwicklung mit Next.js, TypeScript & Tailwind",
            "Unternehmensportale, E-Commerce & Dashboards",
            "Core Web Vitals & technisches SEO",
          ],
          accent: "cyan",
          iconName: "Code2",
        },
        {
          id: "business-dev",
          title: "Unternehmensentwicklung",
          subtitle: "Wachstumsstrategie & Projektmanagement",
          description:
            "Strategische Beratung, Geschäftsmodell-Innovation, digitale Transformation und Wachstums-Roadmaps.",
          features: [
            "B2B-Wachstumsstrategie & Markteintritt",
            "Wettbewerbsanalyse & Machbarkeitsstudien",
            "Digitale Transformation & PM-Systemintegration",
            "Markenpositionierung und Vertriebsausbau",
          ],
          accent: "bronze",
          iconName: "TrendingUp",
        },
      ],
    },
    team: {
      badge: "Unser Team",
      heading: "Geschäftsführung & Experten",
      subheading:
        "Klicken Sie auf ein Profil, um direkte Kontaktmöglichkeiten und Links anzuzeigen.",
      viewProfile: "Profil ansehen",
      labels: {
        website: "Webseite",
        github: "GitHub",
        email: "E-Mail",
        phone: "Telefon",
        telegram: "Telegram",
        linkedin: "LinkedIn",
        viewLinkedin: "Profil öffnen",
      },
      members: [
        {
          id: "ceo",
          name: "Mohammad Tahan",
          role: "CEO | Geschäftsführer",
          specialty: "CEO der Arianeel Entwicklungsgruppe",
          bio: "Strategische Leitung großer Ingenieurprojekte, integriertes Baumanagement und digitale Transformation.",
          avatar: "/images/team-ceo.svg",
          accent: "bronze",
          contacts: {
            phone: "09355698649",
            telegram: "https://t.me/UGwjkopmn",
          },
        },
        {
          id: "developer",
          name: "Amir Tahan",
          role: "CTO | Chief Technology Officer",
          specialty: "CTO & Senior Full-Stack-Entwickler",
          bio: "Architektur skalierbarer Webanwendungen, Cloud-Systeme und technische Gesamtleitung.",
          avatar: "/images/team-amir.jpg",
          accent: "cyan",
          contacts: {
            website: "https://amirtahan.ir/",
            github: "https://github.com/AmirTahan80",
            email: "eng.amirtahan@gmail.com",
            phone: "09363796401",
            telegram: "https://t.me/AmirTahan1",
          },
        },
        {
          id: "marketing",
          name: "Behnush Akbari",
          role: "CPO | Chief Product Officer",
          specialty: "CPO Technologie-Abteilung & Marketing",
          bio: "Produktstrategie im Technologiebereich, Projektplanung und Business Development.",
          avatar: "/images/team-marketing.svg",
          accent: "bronze",
          contacts: {
            phone: "0910******",
            email: "eng.bhakbari@gmail.com",
            linkedin: "https://www.linkedin.com/in/eng-bhnush-akbari/",
            github: "https://github.com/Behnush-Akbari",
          },
        },
        {
          id: "architect",
          name: "Afsaneh Tahan",
          role: "Leitende Architektin",
          specialty: "Leitende Architektin — Bauabteilung",
          bio: "Zeitgenössische Architekturplanung, BIM-Modellierung und fachliche Bauüberwachung.",
          avatar: "/images/team-architect.svg",
          accent: "cyan",
          contacts: {
            phone: "0915******",
            telegram: "*********",
          },
        },
        {
          id: "qc",
          name: "Ahmad Abolzadeh",
          role: "QC | Leitender Prüfingenieur",
          specialty: "Leitender QC-Ingenieur — Bauabteilung",
          bio: "Technische Inspektion, Qualitätskontrolle von Materialien und Ausführung nach Ingenieurstandards.",
          avatar: "/images/team-qc.svg",
          accent: "bronze",
          contacts: {},
        },
      ],
    },
    careers: {
      badge: "Karriere & Talente",
      heading: "Werden Sie Teil von Arianeel",
      subheading:
        "Wenn Sie Spezialist in Architektur, Gebäudetechnik/QC, Webentwicklung oder Produktmanagement sind, senden Sie uns Ihren Lebenslauf.",
      tracks: [
        "Architektur & BIM-Modellierung",
        "Gebäudetechnik, HLK & Qualitätskontrolle (QC)",
        "Web- & Softwareentwicklung (Next.js / React)",
        "Marketing, Wachstum & Produktmanagement",
      ],
      formTitle: "Bewerbungs- & Lebenslaufformular",
      formSubtitle:
        "Senden Sie Ihre Daten und Ihren Lebenslauf an unser Management- und HR-Team.",
      positionLabel: "Fachbereich / Position",
      portfolioLabel: "Portfolio-, LinkedIn- oder GitHub-Link",
      portfolioPlaceholder: "https://...",
      resumeLabel: "Lebenslauf hochladen (PDF oder Word)",
      resumeHint: "Lebenslauf auswählen (PDF, DOCX)",
      notesLabel: "Kurze Vorstellung & Erfahrung",
      notesPlaceholder: "Fassen Sie Ihre Erfahrung, Fähigkeiten und Projekte zusammen...",
      submit: "Bewerbung absenden",
      successTitle: "Ihre Bewerbung wurde erfolgreich gesendet!",
      successDesc:
        "Vielen Dank. Unser Team wird Ihre Unterlagen in Kürze prüfen.",
      newResume: "Weitere Bewerbung senden",
    },
    contact: {
      badge: "Kontakt",
      heading: "Kontakt zu Arianeel",
      subheading:
        "Kontaktieren Sie uns direkt oder senden Sie uns eine freie Projektanfrage.",
      phoneLabel: "Telefon",
      emailLabel: "E-Mail",
      addressLabel: "Standort",
      addressValue: "Maschhad, Iran",
      formTitle: "Freies Anfrageformular",
      formSubtitle:
        "Wählen Sie Projektkategorie und Anfragetyp für eine direkte Weiterleitung.",
      copyright: "© 2026 Arianeel Entwicklungsgruppe. Alle Rechte vorbehalten.",
      locationBadge: "Maschhad, Iran",
    },
    form: {
      clientTypeLabel: "Anfragetyp",
      personal: "Privatprojekt",
      company: "Unternehmen / Organisation",
      categoryLabel: "Projektkategorie / Thema",
      categories: [
        "معماری ساختمان",
        "مکانیک ساختمان",
        "طراحی و توسعه وب‌سایت",
        "توسعه کسب‌وکار",
        "انتقادات و پیشنهادات",
      ],
      companyNameLabel: "Firmenname *",
      companyNamePlaceholder: "Offizieller Firmenname",
      regNumberLabel: "Registernummer *",
      regNumberPlaceholder: "Handelsregisternummer",
      nameLabel: "Vor- und Nachname *",
      namePlaceholder: "Ihr vollständiger Name",
      phoneLabel: "Telefonnummer *",
      emailLabel: "E-Mail",
      optional: "(Optional)",
      descLabel: "Projektbeschreibung",
      descPlaceholder: "Beschreiben Sie Ihr Projekt oder Ihr Anliegen...",
      fileLabel: "Projektdatei hochladen",
      fileHint: "Datei auswählen (PDF, Bild, Plan oder Archiv)",
      submit: "Anfrage absenden",
      submitting: "Wird gesendet...",
      successTitle: "Ihre Anfrage wurde erfolgreich übermittelt!",
      newRequest: "Neue Anfrage senden",
      routedPrefix: "Ihre Anfrage in der Kategorie",
      routedMid: "wurde weitergeleitet an",
      routedEmailSent: "und eine Benachrichtigungs-E-Mail wurde gesendet an:",
    },
    staff: {
      titleLogin: "Mitarbeiter-Login",
      titlePanel: "Anfragen-Übersicht",
      welcomePrefix: "Willkommen,",
      panelSub: "Arianeel Entwicklungsgruppe",
      username: "Benutzername",
      password: "Passwort",
      loginBtn: "Anmelden",
      logout: "Abmelden",
      loginError: "Benutzername oder Passwort ist falsch.",
      filterLabel: "Nach Leistungskategorie filtern:",
      all: "Alle",
      loading: "Anfragen werden geladen...",
      empty: "In dieser Kategorie liegen noch keine Anfragen vor.",
      personalBadge: "Privat",
      companyBadge: "Firma",
      companyPrefix: "Firma:",
      regPrefix: "Reg.-Nr.:",
      attachmentPrefix: "Anhang:",
    },
  },
};
