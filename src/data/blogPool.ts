import type { Lang } from "@/context/AppContext";
import type { LocalizedBlogPost } from "@/data/translations";

export const BLOG_POOL: Record<Lang, LocalizedBlogPost[]> = {
  fa: [
    {
      id: "bim-modern-architecture",
      title: "نقش مدل‌سازی اطلاعات ساختمان (BIM) در معماری پایدار و هوشمند",
      excerpt:
        "چگونه همگام‌سازی داده‌های سه‌بعدی و دوقلوی دیجیتال، خطاهای اجرایی را به صفر رسانده و بهره‌وری انرژی را متحول می‌کند.",
      content:
        "فناوری مدل‌سازی اطلاعات ساختمان (BIM) فراتر از یک ترسیم سه‌بعدی ساده است؛ این رویکرد یکپارچه تمامی داده‌های معماری، سازه و تاسیسات را در یک مدل هوشمند گرد هم می‌آورد. در گروه توسعه آریانیل، استفاده از BIM پیش از شروع عملیات اجرایی باعث کشف تداخل‌های احتمالی و بهینه‌سازی مصرف انرژی در ساختمان‌های مدرن مشهد می‌شود.",
      category: "معماری و BIM",
      readTime: "۵ دقیقه مطالعه",
      date: "به‌روزرسانی امروز",
      image: "/images/blog-architecture-bim.jpg",
    },
    {
      id: "smart-hvac-systems",
      title: "بهینه‌سازی سیستم‌های مکانیک ساختمان و تهویه مطبوع هوشمند",
      excerpt:
        "بررسی استانداردهای نوین طراحی تاسیسات مکانیکی، کاهش مصرف انرژی تا ۴۰ درصد و هوشمندسازی موتورخانه‌ها.",
      content:
        "طراحی اصولی سیستم‌های مکانیک و تهویه مطبوع (HVAC) نقشی حیاتی در آسایش ساکنین و کاهش هزینه‌های بهره‌برداری دارد. با بهره‌گیری از سیستم‌های VRF، بازیاب‌های حرارتی و کنترلرهای هوشمند BMS، می‌توان راندمان انرژی ساختمان را به‌صورت چشمگیری افزایش داد.",
      category: "مکانیک ساختمان",
      readTime: "۴ دقیقه مطالعه",
      date: "به‌روزرسانی امروز",
      image: "/images/blog-mechanical-hvac.svg",
    },
    {
      id: "digital-transformation-web",
      title: "توسعه کسب‌وکار در عصر دیجیتال: از وب‌سایت مدرن تا رشد مقیاس‌پذیر",
      excerpt:
        "چرا معماری نرم‌افزار تمیز، تجربه کاربری (UX) دقیق و استراتژی‌های داده‌محور، مزیت رقابتی برندهای پیشرو است.",
      content:
        "امروزه وب‌سایت تنها یک کاتالوگ آنلاین نیست، بلکه قلب تپنده جذب مشتری و اعتبار دیجیتال یک برند است. ترکیب سرعت بالا با معماری Next.js، طراحی رابط کاربری چشم‌نواز و استراتژی‌های بازاریابی هدفمند، کسب‌وکارها را به رهبران بازار تبدیل می‌کند.",
      category: "وب و توسعه کسب‌وکار",
      readTime: "۶ دقیقه مطالعه",
      date: "به‌روزرسانی امروز",
      image: "/images/blog-web-business.svg",
    },
    {
      id: "kinetic-smart-facades",
      title: "نماهای هوشمند و پویا (Kinetic Facades) در معماری معاصر ایران",
      excerpt:
        "چگونه پوسته‌های واکنش‌گرا به نور خورشید، دمای داخلی برج‌ها را تنظیم کرده و هویت بصری منحصربه‌فردی خلق می‌کنند.",
      content:
        "نماهای پویا با بهره‌گیری از سنسورهای تابش و دما، زاویه لوورها و سایه‌بان‌ها را به‌صورت خودکار تنظیم می‌کنند. این فناوری ضمن کاهش چشمگیر بار سرمایشی ساختمان در اقلیم گرم و خشک مشهد، جلوه‌ای مدرن و آینده‌نگر به پروژه می‌بخشد.",
      category: "معماری نوین",
      readTime: "۵ دقیقه مطالعه",
      date: "به‌روزرسانی امروز",
      image: "/images/blog-smart-facade.svg",
    },
    {
      id: "green-energy-buildings",
      title: "ساختمان‌های کم‌مصرف و یکپارچه‌سازی انرژی خورشیدی در تاسیسات",
      excerpt:
        "راهکارهای عملی برای کاهش ردپای کربن و استفاده از انرژی‌های پاک در سیستم‌های گرمایشی و برقی ساختمان.",
      content:
        "ترکیب پنل‌های خورشیدی با پمپ‌های حرارتی راندمان بالا و عایق‌کاری حرارتی استاندارد، ساختمان‌ها را به واحدهایی نیمه‌خودکفا تبدیل می‌کند. تیم مکانیک و معماری آریانیل این استانداردها را از فاز طراحی اولیه در پروژه‌ها لحاظ می‌کند.",
      category: "انرژی و تاسیسات",
      readTime: "۴ دقیقه مطالعه",
      date: "به‌روزرسانی امروز",
      image: "/images/blog-green-energy.svg",
    },
    {
      id: "ai-in-engineering-design",
      title: "کاربرد هوش مصنوعی در طراحی پارامتریک و بهینه‌سازی پلان‌های معماری",
      excerpt:
        "بررسی الگوریتم‌های طراحی مولد (Generative Design) برای چیدمان بهینه فضا و افزایش نورگیری طبیعی.",
      content:
        "هوش مصنوعی و طراحی مولد به معماران کمک می‌کند هزاران سناریوی چیدمان پلان، نورگیری و تهویه طبیعی را در چند دقیقه تحلیل کنند و بهترین گزینه را از نظر زیبایی‌شناسی و اقتصاد ساخت انتخاب نمایند.",
      category: "هوش مصنوعی و معماری",
      readTime: "۶ دقیقه مطالعه",
      date: "به‌روزرسانی امروز",
      image: "/images/blog-ai-architecture.svg",
    },
  ],
  en: [
    {
      id: "bim-modern-architecture",
      title:
        "The Role of Building Information Modeling (BIM) in Sustainable Architecture",
      excerpt:
        "How 3D digital-twin synchronization eliminates execution clashes and transforms energy efficiency.",
      content:
        "Building Information Modeling (BIM) unifies architectural, structural, and MEP data into one intelligent model. At Arianeel Development Group, leveraging BIM detects clashes early and optimizes energy performance.",
      category: "Architecture & BIM",
      readTime: "5 min read",
      date: "Updated Today",
      image: "/images/blog-architecture-bim.jpg",
    },
    {
      id: "smart-hvac-systems",
      title: "Optimizing Building Mechanical Systems & Smart HVAC",
      excerpt:
        "Modern MEP engineering standards, reducing energy consumption by up to 40%, and smart plant rooms.",
      content:
        "Properly engineered mechanical and HVAC systems are vital for occupant comfort and lower operational costs. Using VRF systems, heat recovery units, and BMS controllers boosts efficiency.",
      category: "Mechanical & HVAC",
      readTime: "4 min read",
      date: "Updated Today",
      image: "/images/blog-mechanical-hvac.svg",
    },
    {
      id: "digital-transformation-web",
      title:
        "Business Growth in the Digital Era: Modern Web & Scalable Strategy",
      excerpt:
        "Why clean software architecture, refined UX, and data-driven strategies are the core competitive edge.",
      content:
        "A modern website is the engine of customer acquisition and brand authority. Combining high-speed Next.js architecture with intuitive UI/UX turns growing businesses into market leaders.",
      category: "Web & Business",
      readTime: "6 min read",
      date: "Updated Today",
      image: "/images/blog-web-business.svg",
    },
    {
      id: "kinetic-smart-facades",
      title: "Kinetic & Responsive Facades in Contemporary Architecture",
      excerpt:
        "How solar-responsive building skins regulate indoor temperatures while creating iconic architectural identity.",
      content:
        "Kinetic facades use solar and thermal sensors to automatically adjust louvers and shading. This technology significantly lowers cooling loads while giving modern buildings a dynamic visual signature.",
      category: "Smart Architecture",
      readTime: "5 min read",
      date: "Updated Today",
      image: "/images/blog-smart-facade.svg",
    },
    {
      id: "green-energy-buildings",
      title: "Net-Zero Buildings & Solar Integration in Mechanical Systems",
      excerpt:
        "Practical strategies for reducing carbon footprint and integrating clean solar energy into HVAC and power.",
      content:
        "Combining solar arrays with high-efficiency heat pumps and thermal insulation transforms buildings into sustainable, low-cost assets from the earliest design phase.",
      category: "Green Energy",
      readTime: "4 min read",
      date: "Updated Today",
      image: "/images/blog-green-energy.svg",
    },
    {
      id: "ai-in-engineering-design",
      title: "AI & Generative Design in Parametric Architectural Planning",
      excerpt:
        "Exploring generative algorithms for optimal spatial layouts, daylighting, and structural efficiency.",
      content:
        "Artificial intelligence enables architects to evaluate thousands of floorplan, daylighting, and ventilation scenarios in minutes to select the most efficient and aesthetic solution.",
      category: "AI & Architecture",
      readTime: "6 min read",
      date: "Updated Today",
      image: "/images/blog-ai-architecture.svg",
    },
  ],
  de: [
    {
      id: "bim-modern-architecture",
      title:
        "Die Rolle von Building Information Modeling (BIM) in nachhaltiger Architektur",
      excerpt:
        "Wie 3D-Digital-Twin-Synchronisierung Planungsfehler eliminiert und Energieeffizienz revolutioniert.",
      content:
        "BIM vereint Architektur-, Tragwerks- und Haustechnikdaten in einem intelligenten Modell. Bei Arianeel reduziert BIM Konflikte vor Baubeginn und optimiert die Energiebilanz.",
      category: "Architektur & BIM",
      readTime: "5 Min.",
      date: "Heute aktualisiert",
      image: "/images/blog-architecture-bim.jpg",
    },
    {
      id: "smart-hvac-systems",
      title: "Optimierung von Gebäudetechnik & smarten HLK-Systemen",
      excerpt:
        "Moderne HLK-Standards, bis zu 40 % weniger Energieverbrauch und intelligente Technikzentralen.",
      content:
        "Durchdachte Heizungs-, Lüftungs- und Klimasysteme steigern Komfort und senken Betriebskosten. VRF-Systeme und smarte BMS-Steuerungen erhöhen die Effizienz erheblich.",
      category: "Gebäudetechnik",
      readTime: "4 Min.",
      date: "Heute aktualisiert",
      image: "/images/blog-mechanical-hvac.svg",
    },
    {
      id: "digital-transformation-web",
      title:
        "Unternehmenswachstum im digitalen Zeitalter: Modernes Web & Strategie",
      excerpt:
        "Warum saubere Softwarearchitektur, präzises UX-Design und datenbasierte Strategien entscheidend sind.",
      content:
        "Eine moderne Website ist heute das Herzstück der Kundengewinnung. Die Kombination aus Next.js-Performance und klarem UI/UX-Design macht Unternehmen zu Marktführern.",
      category: "Web & Business",
      readTime: "6 Min.",
      date: "Heute aktualisiert",
      image: "/images/blog-web-business.svg",
    },
    {
      id: "kinetic-smart-facades",
      title: "Kinetische & adaptive Fassaden in der modernen Architektur",
      excerpt:
        "Wie sonnenlichtgesteuerte Gebäudehüllen das Raumklima regulieren und architektonische Akzente setzen.",
      content:
        "Kinetische Fassaden nutzen Sensoren zur automatischen Steuerung von Lamellen und Sonnenschutz, senken Kühllasten deutlich und verleihen Gebäuden eine unverwechselbare Ästhetik.",
      category: "Smarte Architektur",
      readTime: "5 Min.",
      date: "Heute aktualisiert",
      image: "/images/blog-smart-facade.svg",
    },
    {
      id: "green-energy-buildings",
      title: "Niedrigenergiegebäude & Solarintegration in der Haustechnik",
      excerpt:
        "Praxisnahe Wege zur CO2-Reduktion durch erneuerbare Energien in Heizung und Stromversorgung.",
      content:
        "Die Kombination aus Solaranlagen, effizienten Wärmepumpen und Wärmedämmung macht Gebäude von der ersten Planungsphase an zu nachhaltigen Investments.",
      category: "Grüne Energie",
      readTime: "4 Min.",
      date: "Heute aktualisiert",
      image: "/images/blog-green-energy.svg",
    },
    {
      id: "ai-in-engineering-design",
      title: "KI & Generatives Design in der parametrischen Architekturplanung",
      excerpt:
        "Wie KI-Algorithmen Raumaufteilung, Tageslichtnutzung und Tragwerkseffizienz optimieren.",
      content:
        "Generative Design-Algorithmen ermöglichen es Architekten, tausende Grundriss- und Belichtungsvarianten in Minuten zu vergleichen und die optimale Lösung zu wählen.",
      category: "KI & Architektur",
      readTime: "6 Min.",
      date: "Heute aktualisiert",
      image: "/images/blog-ai-architecture.svg",
    },
  ],
};
