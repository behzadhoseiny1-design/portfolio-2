import type {
  FAQ,
  PortfolioProfile,
  Principle,
  Project,
  Service,
} from "@/types/portfolio";
import {
  faqs as persianFaqs,
  principles as persianPrinciples,
  profile as originalProfile,
  projects as persianProjects,
  services as persianServices,
} from "@/data/portfolio";

export type Locale = "fa" | "en";
export type Direction = "rtl" | "ltr";

type RouteProject = Pick<
  Project,
  "number" | "name" | "year" | "description" | "tags" | "artwork" | "href"
> & { category: string };

type WorkflowStep = {
  number: string;
  title: string;
  description: string;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export interface PortfolioCopy {
  locale: Locale;
  direction: Direction;
  metadata: {
    title: string;
    description: string;
    openGraphLocale: string;
  };
  profile: PortfolioProfile & {
    footerBlurb: string;
  };
  navigation: {
    home: string;
    about: string;
    work: string;
    services: string;
    contact: string;
    mainLabel: string;
    mobileLabel: string;
    availabilityCta: string;
    skipToContent: string;
  };
  accessibility: {
    openMenu: string;
    closeMenu: string;
    closeMenuButton: string;
    homeLink: string;
    heroIllustration: string;
    projectTechnologies: string;
    changeTheme: string;
    changeLanguage: string;
    backToTop: string;
  };
  theme: {
    light: string;
    dark: string;
    system: string;
    toggle: string;
  };
  language: {
    toggle: string;
    persian: string;
    english: string;
  };
  hero: {
    role: string;
    workCta: string;
    contactCta: string;
    technologyLine: string;
    sidebarIntroduction: string;
    sidebarHighlight: string;
    resumeLabel: string;
    experience: string;
    requestResume: string;
    resumeSentByRequest: string;
    replayAnimation: string;
    mobileMenuCta: string;
    workCount: string;
    serviceCount: string;
    collaborationArea: string;
    emailLabel: string;
    stickyWork: string;
    stickyContact: string;
  };
  intro: {
    eyebrow: string;
    heading: string;
    toolsEyebrow: string;
    hoverHint: string;
    platforms: Array<{ name: string; count: string; tone: string }>;
    startingPoint: string;
    audience: string;
    handoff: string;
    startingCopy: string;
    audienceCopy: string;
    handoffCopy: string;
    aboutLink: string;
  };
  work: {
    eyebrow: string;
    heading: string;
    note: string;
    discussLink: string;
    technologyLabel: string;
    projectStoryLabel: string;
    frontendLabel: string;
    pageCountLabel: string;
    projectDetails: string;
    projects: Project[];
  };
  services: {
    eyebrow: string;
    heading: string;
    summary: string;
    items: Service[];
  };
  workflow: {
    eyebrow: string;
    heading: string;
    steps: WorkflowStep[];
  };
  testimonials: Testimonial[];
  about: {
    eyebrow: string;
    heading: string;
    link: string;
    principlesEyebrow: string;
    principlesHeading: string;
    principles: Principle[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    summary: string;
    link: string;
    items: FAQ[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    copyEmail: string;
    copiedEmail: string;
    copyFailed: string;
    responseTime: string;
  };
  footer: {
    backToTop: string;
    github: string;
    linkedin: string;
    email: string;
  };
  aboutPage: {
    metadataTitle: string;
    metadataDescription: string;
    eyebrow: string;
    heading: string;
    description: string;
    artTitle: string;
    artCaption: string;
    storyEyebrow: string;
    storyHeading: string;
    contactLink: string;
    principlesEyebrow: string;
    principlesHeading: string;
    principles: Principle[];
  };
  workPage: {
    metadataTitle: string;
    metadataDescription: string;
    eyebrow: string;
    heading: string;
    description: string;
    ctaEyebrow: string;
    ctaHeading: string;
    ctaButton: string;
    artGreeting: string;
    projects: RouteProject[];
  };
  contactPage: {
    metadataTitle: string;
    metadataDescription: string;
    eyebrow: string;
    heading: string;
    description: string;
    startEyebrow: string;
    responseTime: string;
    socialEyebrow: string;
    availability: string;
    conversationEyebrow: string;
    conversation: string;
    conversationHighlight: string;
  };
  siteHeader: {
    navigation: Array<{ href: string; label: string }>;
    availability: string;
    footerNote: string;
  };
}

const routeProjectsFa: RouteProject[] = [
  {
    number: "01",
    name: "WordPress Studio",
    category: "WordPress · استودیوی خلاق",
    year: "2025",
    description:
      "برای سایت این استودیوی خلاق، ساختار محتوا رو روشن نگه داشتم تا خدمات و پروژه‌ها راحت پیدا بشن و به‌روزرسانی با وردپرس هم ساده بمونه.",
    tags: ["WordPress", "PHP", "Responsive UI"],
    artwork: "northstar",
    href: "mailto:hello@behzad.dev?subject=WordPress%20Studio%20project",
  },
  {
    number: "02",
    name: "Next Commerce",
    category: "Next.js · فروشگاه آنلاین",
    year: "2024",
    description:
      "در این کانسپت فروشگاه آنلاین، روی گشت‌وگذار سریع، صفحه‌های محصول مرتب و ریتم بصری یکدست تمرکز کردم.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    artwork: "goodform",
    href: "mailto:hello@behzad.dev?subject=Next%20Commerce%20project",
  },
  {
    number: "03",
    name: "Creative Portfolio",
    category: "فرانت‌اند · پورتفولیو",
    year: "2024",
    description:
      "برای این پورتفولیو، تایپوگرافی شاخص و حرکت‌های حساب‌شده کمک می‌کنن هر پروژه روایت خودش رو داشته باشه و تجربه روی هر صفحه روان بمونه.",
    tags: ["JavaScript", "CSS", "Accessibility"],
    artwork: "fieldnotes",
    href: "mailto:hello@behzad.dev?subject=Creative%20Portfolio%20project",
  },
];

const routeProjectsEn: RouteProject[] = [
  {
    number: "01",
    name: "WordPress Studio",
    category: "WordPress · Creative studio",
    year: "2025",
    description:
      "I kept this creative studio's content structure clear, making its services and projects easy to find while keeping routine WordPress updates simple.",
    tags: ["WordPress", "PHP", "Responsive UI"],
    artwork: "northstar",
    href: "mailto:hello@behzad.dev?subject=WordPress%20Studio%20project",
  },
  {
    number: "02",
    name: "Next Commerce",
    category: "Next.js · Online store",
    year: "2024",
    description:
      "For this online-store concept, I focused on quick browsing, clear product pages, and a consistent visual rhythm.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    artwork: "goodform",
    href: "mailto:hello@behzad.dev?subject=Next%20Commerce%20project",
  },
  {
    number: "03",
    name: "Creative Portfolio",
    category: "Frontend · Portfolio",
    year: "2024",
    description:
      "Distinctive typography and considered motion give each project its own story, while keeping the portfolio smooth on every screen.",
    tags: ["JavaScript", "CSS", "Accessibility"],
    artwork: "fieldnotes",
    href: "mailto:hello@behzad.dev?subject=Creative%20Portfolio%20project",
  },
];

const englishProfile = {
  ...originalProfile,
  role: "Front-end developer",
  location: "Remote · Worldwide",
  availability: "Open to select projects",
  introduction:
    "I'm a front-end developer with around three years of experience building responsive, accessible websites, from WordPress to React and Next.js.",
  biography: [
    "I'm Behzad. For about three years, I've been building web experiences that feel fast, clear, and easy to use. The work often starts with a rough idea or scattered content; I bring the pieces together into a site people can navigate with confidence.",
    "I work with WordPress, HTML, CSS, JavaScript, React, Next.js, and Tailwind CSS, and use AI tools where they help. Typography, motion, speed, and tidy code aren't separate concerns to me: together, they shape an experience that works well and feels right.",
  ],
  footerBlurb: "Independent by choice; thoughtful in every detail.",
};

const persianProfile = {
  ...originalProfile,
  footerBlurb: "مستقل کار می‌کنم؛ با فکر و حواس‌جمعی می‌سازم.",
};

const englishProjects: Project[] = persianProjects.map((project, index) => {
  const projectCopy = [
    {
      category: "WordPress",
      description:
        "This creative studio website focused on two things: content that is easy to find and WordPress editing that stays simple day to day.",
      outcome: "A responsive experience with a clear structure for services and projects.",
      tags: ["WordPress", "PHP", "Responsive UI"],
    },
    {
      category: "Next.js",
      description:
        "For this online-store concept, I wanted browsing to feel effortless, so I focused on quick paths, clear product pages, and a consistent visual rhythm.",
      outcome: "A shopping experience that makes choosing feel clearer and simpler.",
      tags: ["Next.js", "React", "Tailwind CSS"],
    },
    {
      category: "Frontend",
      description:
        "This portfolio puts the work first. Distinctive typography, considered motion, and a short story for each project keep the experience smooth and responsive.",
      outcome: "A fast, accessible showcase that keeps the focus on the work.",
      tags: ["JavaScript", "CSS", "Accessibility"],
    },
  ][index];

  return { ...project, ...projectCopy };
});

const englishServices: Service[] = [
  {
    number: "01",
    title: "Website development",
    description:
      "We start with the idea and content. I shape the page structure, then build a responsive, accessible site that's straightforward to maintain.",
    capabilities: ["HTML", "CSS", "JavaScript", "Responsive UI"],
  },
  {
    number: "02",
    title: "WordPress",
    description:
      "If you'll be updating the site yourself, I set up WordPress so content is easy to manage and the experience stays fast and considered.",
    capabilities: ["WordPress", "Custom themes", "CMS setup"],
  },
  {
    number: "03",
    title: "Modern front end",
    description:
      "For experiences that need thoughtful interactions and speed, I build with React and Next.js so the interface works across screen sizes.",
    capabilities: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    number: "04",
    title: "Improvements and support",
    description:
      "Launch isn't the end. I can stay involved for updates, performance improvements, and whatever the next stage of the site needs.",
    capabilities: ["Optimization", "Maintenance", "AI workflows"],
  },
];

const englishPrinciples: Principle[] = [
  {
    number: "01",
    title: "Clarity",
    description:
      "The important things should be easy to spot. Good design helps people move forward with confidence instead of searching for answers.",
  },
  {
    number: "02",
    title: "Care",
    description:
      "Details aren't just decoration; they help every interaction feel considered and complete.",
  },
  {
    number: "03",
    title: "Purpose",
    description:
      "I start with people and the problem they're trying to solve. Every decision should make their experience better.",
  },
  {
    number: "04",
    title: "Speed and reliability",
    description:
      "A fast, accessible, dependable site is built in from the beginning; it isn't a final-stage add-on.",
  },
];

const englishFaqs: FAQ[] = [
  {
    question: "What kinds of projects do you take on?",
    answer:
      "I work on WordPress sites, landing pages, portfolios, and custom front-end interfaces. I'm especially drawn to projects that need solid implementation and care for the details.",
  },
  {
    question: "How do you get a project moving?",
    answer:
      "First we talk through the goal, audience, content, and technical needs. Then I make the scope clear and work in steps, so you know where things stand from our first conversation to launch.",
  },
  {
    question: "Can you work with an existing team?",
    answer:
      "Absolutely. I collaborate with designers, developers, agencies, and in-house teams, joining wherever dependable front-end support is needed.",
  },
  {
    question: "Are you available for ongoing work?",
    answer:
      "Yes. If a project needs continued support for its launch, future updates, or performance improvements, we can keep working together.",
  },
];

export const portfolioContent: Record<Locale, PortfolioCopy> = {
  fa: {
    locale: "fa",
    direction: "rtl",
    metadata: {
      title: "بهزاد | توسعه‌دهنده فرانت‌اند",
      description:
        "نمونه‌کارها و مسیر کاری بهزاد، توسعه‌دهنده فرانت‌اند با سه سال تجربه در ساخت سایت‌های واکنش‌گرا با WordPress، React و Next.js.",
      openGraphLocale: "fa_IR",
    },
    profile: persianProfile,
    navigation: {
      home: "خانه",
      about: "درباره من",
      work: "نمونه‌کارها",
      services: "خدمات",
      contact: "تماس",
      mainLabel: "منوی اصلی",
      mobileLabel: "منوی موبایل",
      availabilityCta: "آماده همکاری",
      skipToContent: "رفتن به محتوای اصلی",
    },
    accessibility: {
      openMenu: "باز کردن منو",
      closeMenu: "بستن منو",
      closeMenuButton: "بستن",
      homeLink: "Behzad Dev — صفحه اصلی",
      heroIllustration:
        "تصویرسازی یک توسعه‌دهنده وب که چشم‌هایش حرکت اشاره‌گر را دنبال می‌کنند",
      projectTechnologies: "فناوری‌ها و مهارت‌های پروژه",
      changeTheme: "تغییر پوسته؛ روشن، تیره یا هماهنگ با سیستم",
      changeLanguage: "Switch language to English",
      backToTop: "برگشت به بالا",
    },
    theme: {
      light: "روشن",
      dark: "تیره",
      system: "سیستم",
      toggle: "تغییر پوسته",
    },
    language: {
      toggle: "EN",
      persian: "فارسی",
      english: "انگلیسی",
    },
    hero: {
      role: "توسعه‌دهنده فرانت‌اند",
      workCta: "نمونه‌کارها رو ببین",
      contactCta: "بیا حرف بزنیم",
      technologyLine: "WordPress · React · Next.js · Tailwind CSS",
      sidebarIntroduction: "سلام، من بهزادم. ایده‌های خام رو به",
      sidebarHighlight: "سایت‌های سریع و واکنش‌گرا",
      resumeLabel: "رزومه",
      experience: "توسعه‌دهنده فرانت‌اند · ۳ سال تجربه",
      requestResume: "درخواست رزومه",
      resumeSentByRequest: "رزومه رو با درخواست می‌فرستم",
      replayAnimation: "پخش دوباره انیمیشن ورود",
      mobileMenuCta: "شروع همکاری",
      workCount: "پروژه",
      serviceCount: "خدمت",
      collaborationArea: "محدوده همکاری",
      emailLabel: "ایمیل",
      stickyWork: "نمونه‌کارها",
      stickyContact: "تماس",
    },
    intro: {
      eyebrow: "سایت خوب، شروع یک گفت‌وگوی خوبه",
      heading:
        "از یه ایده خام شروع می‌کنیم و به سایتی می‌رسیم که سریع، روشن و راحت برای استفاده‌ست.",
      toolsEyebrow: "چندتا از ابزارهایی که باهاشون کار می‌کنم",
      hoverHint: "برای دیدن، اشاره‌گر رو حرکت بده",
      platforms: [
        { name: "Framer", count: "14", tone: "apricot" },
        { name: "Wix Studio", count: "13", tone: "lavender" },
        { name: "Astro", count: "6", tone: "mint" },
        { name: "WordPress", count: "5", tone: "blue" },
        { name: "Shopify", count: "3", tone: "yellow" },
        { name: "کدنویسی اختصاصی", count: "3", tone: "rose" },
        { name: "Next.js", count: "1", tone: "lilac" },
      ],
      startingPoint: "از کجا شروع می‌کنم",
      audience: "برای چه کسانی",
      handoff: "آخرش چی تحویل می‌گیری",
      startingCopy:
        "اول می‌فهمم سایت قراره چه کاری انجام بده؛ بعد پلتفرمی رو انتخاب می‌کنم که به هدفت بخوره، از Framer و Wix Studio تا Astro، WordPress، Shopify یا کدنویسی اختصاصی.",
      audienceCopy:
        "برای آدم‌ها، استودیوها و برندهایی که سایت فعلی‌شون دیگه اندازه کسب‌وکارشون نیست؛ از آمریکا و اروپا تا خاورمیانه.",
      handoffCopy:
        "سایتی سریع و روشن که روی هر صفحه‌ای درست کار می‌کنه و بعد از تحویل، خودت هم راحت می‌تونی محتواش رو مدیریت کنی.",
      aboutLink: "بیشتر از من بدون",
    },
    work: {
      eyebrow: "چندتا از کارهایی که ساختم",
      heading: "نمونه‌کارها",
      note: "جزئیات کوچیک، نگاه کلان.",
      discussLink: "درباره یه پروژه حرف بزنیم؟",
      technologyLabel: "فناوری‌ها و مهارت‌های پروژه",
      projectStoryLabel: "روایت پروژه",
      frontendLabel: "فرانت‌اند",
      pageCountLabel: "صفحه · اجرای واکنش‌گرا",
      projectDetails: "جزئیات پروژه",
      projects: persianProjects,
    },
    services: {
      eyebrow: "از ایده تا اجرا، کنارتم",
      heading: "چه کارهایی انجام می‌دم",
      summary:
        "از اولین گفت‌وگو تا آخرین ریزه‌کاری، کمک می‌کنم ایده‌ات شکل درست خودش رو پیدا کنه.",
      items: persianServices,
    },
    workflow: {
      eyebrow: "مسیر همکاری، قدم‌به‌قدم",
      heading: "از گفت‌وگوی اول تا انتشار",
      steps: [
        {
          number: "01",
          title: "اول خوب گوش می‌دم",
          description:
            "درباره هدف سایت، آدم‌هایی که قراره ازش استفاده کنن و چیزی که الان جلوی راهته حرف می‌زنیم.",
        },
        {
          number: "02",
          title: "مسیر رو روشن می‌کنیم",
          description:
            "ساختار صفحه‌ها، محتوای لازم و فناوری مناسب رو مشخص می‌کنیم تا از اول بدونیم قراره چی بسازیم.",
        },
        {
          number: "03",
          title: "می‌سازیم و بررسی می‌کنیم",
          description:
            "بخش‌ها رو مرحله‌به‌مرحله جلو می‌برم و نمایش، تعامل و دسترس‌پذیری رو روی اندازه‌های مختلف می‌سنجم.",
        },
        {
          number: "04",
          title: "تحویل می‌دم و همراه می‌مونم",
          description:
            "بعد از بررسی نهایی، سایت و راه مدیریت محتوا رو تحویل می‌دم؛ برای تغییرهای بعدی هم می‌تونیم در تماس بمونیم.",
        },
      ],
    },
    testimonials: [],
    about: {
      eyebrow: "کسی که پشت این صفحه‌هاست",
      heading: "از مسیر کارم کمی بیشتر بدون",
      link: "بیشتر با من آشنا شو",
      principlesEyebrow: "چیزی که مسیر کار رو روشن می‌کنه",
      principlesHeading: "کار خوب، روی پایه‌های محکم",
      principles: persianPrinciples,
    },
    faq: {
      eyebrow: "چندتا جواب کوتاه",
      heading: "سؤالی مونده؟ باهم روشنش می‌کنیم",
      summary:
        "اگه هنوز چیزی ذهنت رو مشغول کرده، خوشحال می‌شم باهم درباره‌ش حرف بزنیم.",
      link: "مستقیم ازم بپرس",
      items: persianFaqs,
    },
    contact: {
      eyebrow: "ایده‌ای توی ذهنته؟",
      heading: "بیا باهم بهش شکل بدیم.",
      description:
        "یه کم از چیزی که توی ذهنته بگو؛ قدم بعدی رو باهم پیدا می‌کنیم.",
      copyEmail: "کپی کردن ایمیل",
      copiedEmail: "ایمیل کپی شد",
      copyFailed: "کپی ایمیل انجام نشد؛ می‌تونی نشانی بالا رو انتخاب کنی.",
      responseTime: "معمولاً تا دو روز کاری جواب می‌دم.",
    },
    footer: {
      backToTop: "برگشت به بالا",
      github: "گیت‌هاب",
      linkedin: "لینکدین",
      email: "ایمیل",
    },
    aboutPage: {
      metadataTitle: "درباره من",
      metadataDescription:
        "با مسیر کاری بهزاد، توسعه‌دهنده فرانت‌اند، و نگاهش به طراحی و ساخت سایت آشنا شو.",
      eyebrow: "یه آشنایی کوتاه",
      heading: "با دقت می‌سازم؛ با کنجکاوی جلو می‌رم.",
      description:
        "ایده و طراحی رو به تجربه‌ای سریع و دسترس‌پذیر تبدیل می‌کنم؛ با جزئیاتی که سایت رو برای آدم‌ها واقعی‌تر و راحت‌تر می‌کنن.",
      artTitle: "با دقت بسازیم.",
      artCaption: "با کنجکاوی شروع می‌شه؛ با دقت شکل می‌گیره",
      storyEyebrow: "کسی که پشت این صفحه‌هاست",
      storyHeading: "سلام، من بهزادم.",
      contactLink: "از پروژه‌ات بگو",
      principlesEyebrow: "چیزی که مسیر کار رو روشن می‌کنه",
      principlesHeading: "نگاه من به کار",
      principles: [
        {
          number: "01",
          title: "جزئیات بی‌دلیل نیستن",
          description:
            "از اندازه درست نوشته‌ها تا یک حرکت کوچیک؛ هر جزئیاتی باید تجربه رو بهتر کنه.",
        },
        {
          number: "02",
          title: "کار خوب، کار تیمیه",
          description:
            "همکاری نزدیک و گفت‌وگوی روشن کمک می‌کنه ایده‌ها زودتر شکل بگیرن و راه‌حل بهتر رو باهم پیدا کنیم.",
        },
        {
          number: "03",
          title: "وب برای همه‌ست",
          description:
            "دسترس‌پذیری، نمایش درست روی هر صفحه و سرعت خوب باید از روز اول توی کار باشن.",
        },
      ],
    },
    workPage: {
      metadataTitle: "نمونه‌کارها",
      metadataDescription:
        "چند نمونه از تجربه‌های دیجیتالی که با دقت و توجه به جزئیات ساخته‌ام.",
      eyebrow: "چند پروژه منتخب",
      heading: "ایده‌ها رو به نتیجه می‌رسونم.",
      description:
        "اینجا چند تجربه دیجیتال رو می‌بینی که با کنجکاوی، حوصله و توجه به جزئیات شکل گرفتن.",
      ctaEyebrow: "شاید پروژه بعدی، مال تو باشه",
      ctaHeading: "یه ایده خوب توی ذهنته؟",
      ctaButton: "بیا حرف بزنیم",
      artGreeting: "صبح بخیر، بهزاد",
      projects: routeProjectsFa,
    },
    contactPage: {
      metadataTitle: "تماس",
      metadataDescription:
        "برای گفت‌وگو درباره پروژه، همکاری یا هر سؤالی با بهزاد در تماس باش.",
      eyebrow: "برای پروژه‌های تازه وقت دارم",
      heading: "بیا باهم به ایده‌ات شکل بدیم.",
      description:
        "پروژه‌ای توی ذهنته، سؤالی داری یا فقط می‌خوای سلام کنی؟ ایمیلم بازه؛ از چیزی که فکر می‌کنی برام بگو.",
      startEyebrow: "از اینجا شروع کنیم",
      responseTime: "معمولاً تا دو روز کاری جواب می‌دم.",
      socialEyebrow: "من رو اینجاها هم پیدا می‌کنی",
      availability: "برای همکاری فریلنس و تمام‌وقت در دسترسم.",
      conversationEyebrow: "برای شروع گفت‌وگو",
      conversation:
        "یه کم از پروژه بگو، از چیزی که می‌خوای بسازی و زمانی که توی ذهنته.",
      conversationHighlight: "برای شروع همین کافیه.",
    },
    siteHeader: {
      navigation: [
        { href: "/", label: "خانه" },
        { href: "/about", label: "درباره من" },
        { href: "/work", label: "نمونه‌کارها" },
        { href: "/contact", label: "تماس" },
      ],
      availability: "آماده همکاری",
      footerNote: "با دقت طراحی و ساخته شده.",
    },
  },
  en: {
    locale: "en",
    direction: "ltr",
    metadata: {
      title: "Behzad | Front-end Developer",
      description:
        "Selected work and the story behind Behzad's responsive websites, built with WordPress, React, and Next.js.",
      openGraphLocale: "en_US",
    },
    profile: englishProfile,
    navigation: {
      home: "Home",
      about: "About",
      work: "Selected work",
      services: "Services",
      contact: "Contact",
      mainLabel: "Main navigation",
      mobileLabel: "Mobile navigation",
      availabilityCta: "Available for work",
      skipToContent: "Skip to main content",
    },
    accessibility: {
      openMenu: "Open menu",
      closeMenu: "Close menu",
      closeMenuButton: "Close",
      homeLink: "Behzad Dev — Home",
      heroIllustration:
        "Illustration of a web developer whose eyes follow the pointer",
      projectTechnologies: "Project technologies and skills",
      changeTheme: "Change theme: light, dark, or follow system",
      changeLanguage: "تغییر زبان به فارسی",
      backToTop: "Back to top",
    },
    theme: {
      light: "Light",
      dark: "Dark",
      system: "System",
      toggle: "Change theme",
    },
    language: {
      toggle: "فا",
      persian: "Persian",
      english: "English",
    },
    hero: {
      role: "Front-end developer",
      workCta: "Explore my work",
      contactCta: "Let's talk",
      technologyLine: "WordPress · React · Next.js · Tailwind CSS",
      sidebarIntroduction: "Hi, I'm Behzad. I turn rough ideas into",
      sidebarHighlight: "fast, responsive websites",
      resumeLabel: "Résumé",
      experience: "Front-end developer · 3 years of experience",
      requestResume: "Request my résumé",
      resumeSentByRequest: "Résumé available on request",
      replayAnimation: "Replay entrance animation",
      mobileMenuCta: "Start a project",
      workCount: "projects",
      serviceCount: "services",
      collaborationArea: "Working remotely",
      emailLabel: "Email",
      stickyWork: "Work",
      stickyContact: "Contact",
    },
    intro: {
      eyebrow: "A good website starts a good conversation",
      heading:
        "We start with a rough idea and shape it into a site that's quick, clear, and easy to use.",
      toolsEyebrow: "A few of the tools I work with",
      hoverHint: "Move your pointer to explore",
      platforms: [
        { name: "Framer", count: "14", tone: "apricot" },
        { name: "Wix Studio", count: "13", tone: "lavender" },
        { name: "Astro", count: "6", tone: "mint" },
        { name: "WordPress", count: "5", tone: "blue" },
        { name: "Shopify", count: "3", tone: "yellow" },
        { name: "Custom code", count: "3", tone: "rose" },
        { name: "Next.js", count: "1", tone: "lilac" },
      ],
      startingPoint: "Where we start",
      audience: "Who I work with",
      handoff: "What you take away",
      startingCopy:
        "First, I get clear on what the site needs to do. Then I choose a platform that fits, from Framer and Wix Studio to Astro, WordPress, Shopify, or custom code.",
      audienceCopy:
        "For people, studios, and brands whose current site no longer fits where their business is going, from the US and Europe to the Middle East.",
      handoffCopy:
        "A fast, clear site that works across screens and is easy for you to update after handoff.",
      aboutLink: "A little more about me",
    },
    work: {
      eyebrow: "A few things I've made",
      heading: "Selected work",
      note: "Small details. A wider view.",
      discussLink: "Have a project in mind?",
      technologyLabel: "Project technologies and skills",
      projectStoryLabel: "Project story",
      frontendLabel: "Front end",
      pageCountLabel: "pages · responsive build",
      projectDetails: "Project details",
      projects: englishProjects,
    },
    services: {
      eyebrow: "From first idea to finished site",
      heading: "How I can help",
      summary:
        "From our first conversation to the final details, I help the idea find its right shape.",
      items: englishServices,
    },
    workflow: {
      eyebrow: "A clear path from idea to launch",
      heading: "What working together looks like",
      steps: [
        {
          number: "01",
          title: "Start with a conversation",
          description:
            "We talk about what the site needs to do, who it's for, and what's getting in the way today.",
        },
        {
          number: "02",
          title: "Make the direction clear",
          description:
            "We agree on the page structure, the content needed, and a platform that fits the job.",
        },
        {
          number: "03",
          title: "Build and review",
          description:
            "I work through the sections step by step, checking layout, interactions, and accessibility across screen sizes.",
        },
        {
          number: "04",
          title: "Hand over and stay in touch",
          description:
            "After a final review, I hand over the site and show you how to manage its content. We can stay in touch for what comes next.",
        },
      ],
    },
    testimonials: [],
    about: {
      eyebrow: "The person behind the pixels",
      heading: "A little more about how I work",
      link: "Get to know me",
      principlesEyebrow: "What keeps the work grounded",
      principlesHeading: "Good work starts with solid principles",
      principles: englishPrinciples,
    },
    faq: {
      eyebrow: "A few quick answers",
      heading: "Still wondering? Let's clear it up.",
      summary:
        "If something's still on your mind, I'm always happy to talk it through.",
      link: "Ask me directly",
      items: englishFaqs,
    },
    contact: {
      eyebrow: "Have an idea in mind?",
      heading: "Let's give it a shape.",
      description:
        "Tell me a little about what's on your mind, and we'll figure out a good next step together.",
      copyEmail: "Copy email",
      copiedEmail: "Email copied",
      copyFailed: "Couldn't copy the email. You can select the address above.",
      responseTime: "I usually reply within two business days.",
    },
    footer: {
      backToTop: "Back to top",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
    },
    aboutPage: {
      metadataTitle: "About",
      metadataDescription:
        "Meet Behzad, a front-end developer, and learn how he thinks about designing and building websites.",
      eyebrow: "A quick introduction",
      heading: "Built with care; moved forward with curiosity.",
      description:
        "I turn ideas and designs into fast, accessible experiences, with details that make a site feel more human and easier to use.",
      artTitle: "Made with care.",
      artCaption: "Curiosity starts it; care brings it together",
      storyEyebrow: "The person behind the pages",
      storyHeading: "Hi, I'm Behzad.",
      contactLink: "Tell me about your project",
      principlesEyebrow: "What keeps the work grounded",
      principlesHeading: "How I think about the work",
      principles: [
        {
          number: "01",
          title: "Details have a reason",
          description:
            "From the right type size to a small movement, every detail should make the experience better.",
        },
        {
          number: "02",
          title: "Good work is a team effort",
          description:
            "Close collaboration and clear conversation help ideas take shape and lead us to better solutions.",
        },
        {
          number: "03",
          title: "The web is for everyone",
          description:
            "Accessibility, clear layouts on every screen, and good speed belong in the work from day one.",
        },
      ],
    },
    workPage: {
      metadataTitle: "Work",
      metadataDescription:
        "A few digital experiences built with care and attention to the details.",
      eyebrow: "A few selected projects",
      heading: "Ideas, brought to life.",
      description:
        "A few digital experiences shaped with curiosity, patience, and an eye for detail.",
      ctaEyebrow: "Maybe the next project is yours",
      ctaHeading: "Got a good idea?",
      ctaButton: "Let's talk",
      artGreeting: "Good morning, Behzad",
      projects: routeProjectsEn,
    },
    contactPage: {
      metadataTitle: "Contact",
      metadataDescription:
        "Get in touch with Behzad to talk about a project, working together, or a question.",
      eyebrow: "Open to select projects",
      heading: "Let's shape your idea together.",
      description:
        "Have a project in mind, a question, or just want to say hello? My inbox is open; tell me what's on your mind.",
      startEyebrow: "Start here",
      responseTime: "I usually reply within two business days.",
      socialEyebrow: "You can also find me here",
      availability: "Available for freelance and full-time work.",
      conversationEyebrow: "To get the conversation started",
      conversation:
        "Tell me a little about the project, what you'd like to make, and the timing you have in mind.",
      conversationHighlight: "That's plenty to get us started.",
    },
    siteHeader: {
      navigation: [
        { href: "/", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/work", label: "Selected work" },
        { href: "/contact", label: "Contact" },
      ],
      availability: "Available for work",
      footerNote: "Designed and built with care.",
    },
  },
};

export function isLocale(value: unknown): value is Locale {
  return value === "fa" || value === "en";
}