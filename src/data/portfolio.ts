// Single source of truth for editable profile, service, project, principle, and FAQ copy.

import type { FAQ, PortfolioProfile, Principle, Project, Service } from "@/types/portfolio";

export const profile: PortfolioProfile = {
  name: "Behzad Dev",
  role: "توسعه‌دهنده فرانت‌اند",
  location: "دورکار · سراسر دنیا",
  availability: "برای بعضی پروژه‌ها وقت دارم",
  email: "hello@behzad.dev",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  introduction:
    "من توسعه‌دهنده فرانت‌اند‌ام؛ حدود سه ساله سایت‌های واکنش‌گرا و دسترس‌پذیر می‌سازم، از وردپرس تا React و Next.js.",
  biography: [
    "من بهزادم؛ حدود سه ساله تجربه‌های وب می‌سازم که سریع، روشن و راحت برای استفاده باشن. معمولاً کار از یه ایده یا محتوای پراکنده شروع می‌شه؛ با چیدن ساختار و ریزه‌کاری‌ها، به سایتی می‌رسونمش که آدم‌ها راحت باهاش ارتباط بگیرن.",
    "با WordPress، HTML، CSS، JavaScript، React، Next.js و Tailwind CSS کار می‌کنم و از ابزارهای هوش مصنوعی هم کمک می‌گیرم. برای من تایپوگرافی، حرکت‌ها، سرعت و کد مرتب جدا از هم نیستن؛ کنار هم تجربه‌ای می‌سازن که هم خوب کار می‌کنه، هم حس خوبی داره.",
  ],
};

export const services: Service[] = [
  {
    number: "01",
    title: "ساخت وب‌سایت",
    description:
      "از ایده و محتوا شروع می‌کنیم؛ بعد ساختار صفحه‌ها رو می‌چینم و سایتی واکنش‌گرا و دسترس‌پذیر می‌سازم که نگهداریش هم راحت باشه.",
    capabilities: ["HTML", "CSS", "JavaScript", "رابط واکنش‌گرا"],
  },
  {
    number: "02",
    title: "وردپرس",
    description:
      "اگه قراره خودت سایت رو به‌روز کنی، وردپرس رو طوری می‌چینم که مدیریت محتوا ساده باشه و سایت هم سریع و مرتب بمونه.",
    capabilities: ["WordPress", "قالب اختصاصی", "راه‌اندازی CMS"],
  },
  {
    number: "03",
    title: "فرانت‌اند مدرن",
    description:
      "برای تجربه‌هایی که تعامل دقیق و سرعت بالا می‌خوان، با React و Next.js رابطی می‌سازم که روی اندازه‌های مختلف صفحه درست کار کنه.",
    capabilities: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    number: "04",
    title: "بهبود و پشتیبانی",
    description:
      "بعد از انتشار هم کار تموم نمی‌شه؛ برای به‌روزرسانی، بهتر شدن سرعت و رسیدگی به نیازهای تازه کنارت می‌مونم.",
    capabilities: ["بهینه‌سازی", "نگهداری", "گردش‌کار هوش مصنوعی"],
  },
];


export const projects: Project[] = [
  {
    slug: "wordpress-studio",
    platform: "WordPress",
    title: "WordPress Studio",
    metricValue: "2025",
    metricLabel: "سال پروژه",
    preview: "وب‌سایت استودیوی خلاق با مدیریت محتوای وردپرس",
    number: "01",
    name: "WordPress Studio",
    category: "WordPress",
    year: "2025",
    description:
      "برای این وب‌سایت استودیوی خلاق، تمرکز روی دو چیز بود: محتوایی که راحت پیدا بشه و مدیریت وردپرسی که کار روزمره رو سخت نکنه.",
    outcome: "یک تجربه واکنش‌گرا با ساختاری روشن برای معرفی خدمات و پروژه‌ها.",
    tags: ["WordPress", "PHP", "رابط واکنش‌گرا"],
    artwork: "northstar",
    href: "mailto:hello@behzad.dev?subject=WordPress%20Studio%20project",
  },
  {
    slug: "next-commerce",
    platform: "Next.js",
    title: "Next Commerce",
    metricValue: "2024",
    metricLabel: "سال پروژه",
    preview: "کانسپت فروشگاه آنلاین با تمرکز بر تجربه خرید",
    number: "02",
    name: "Next Commerce",
    category: "Next.js",
    year: "2024",
    description:
      "در این کانسپت فروشگاه آنلاین، هدف این بود که گشتن بین محصولات راحت باشه؛ برای همین روی مسیرهای سریع، صفحه‌های محصول مرتب و ریتم بصری یکدست تمرکز کردم.",
    outcome: "تجربه‌ای برای خرید که انتخاب رو روشن‌تر و ساده‌تر می‌کنه.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    artwork: "goodform",
    href: "mailto:hello@behzad.dev?subject=Next%20Commerce%20project",
  },
  {
    slug: "creative-portfolio",
    platform: "Frontend",
    title: "Creative Portfolio",
    metricValue: "2024",
    metricLabel: "سال پروژه",
    preview: "پورتفولیوی خلاق با تایپوگرافی و طراحی واکنش‌گرا",
    number: "03",
    name: "Creative Portfolio",
    category: "Frontend",
    year: "2024",
    description:
      "برای این پورتفولیو، کارها باید خودشون دیده می‌شدن؛ تایپوگرافی شاخص، حرکت‌های حساب‌شده و روایت کوتاه هر پروژه کمک می‌کنن تجربه روان و واکنش‌گرا بمونه.",
    outcome: "یک ویترین سریع و دسترس‌پذیر که تمرکزش روی خود کارهاست.",
    tags: ["JavaScript", "CSS", "دسترس‌پذیری"],
    artwork: "fieldnotes",
    href: "mailto:hello@behzad.dev?subject=Creative%20Portfolio%20project",
  },
];


export const principles: Principle[] = [
  {
    number: "01",
    title: "شفافیت",
    description:
      "مهم‌ترین چیز باید زود به چشم بیاد. طراحی خوب کمک می‌کنه با خیال راحت جلو بری، نه اینکه بیشتر دنبال جواب بگردی.",
  },
  {
    number: "02",
    title: "دقت",
    description:
      "جزئیات فقط برای قشنگی نیستن؛ کاری می‌کنن هر تعامل به‌جا و کامل حس بشه.",
  },
  {
    number: "03",
    title: "هدفمندی",
    description:
      "از آدم‌ها و مسئله‌شون شروع می‌کنم؛ بعد هر تصمیمی باید به بهتر شدن تجربه کمک کنه.",
  },
  {
    number: "04",
    title: "سرعت و پایداری",
    description:
      "سایت سریع، دسترس‌پذیر و قابل‌اعتماد از همون اول ساخته می‌شه؛ این‌ها مرحله آخر کار نیستن.",
  },
];

export const faqs: FAQ[] = [
  {
    question: "چه جور پروژه‌هایی انجام می‌دی؟",
    answer:
      "از سایت‌های وردپرسی و صفحه‌های فرود تا پورتفولیو و رابط‌های اختصاصی فرانت‌اند کار می‌کنم. بیشتر جذب پروژه‌هایی می‌شم که هم اجرای محکم می‌خوان، هم حواس‌جمعی به جزئیات.",
  },
  {
    question: "وقتی پروژه‌ای شروع می‌شه، از کجا جلو می‌ری؟",
    answer:
      "اول درباره هدف، مخاطب، محتوا و نیازهای فنی حرف می‌زنیم. بعد محدوده کار رو روشن می‌کنم و مرحله‌به‌مرحله جلو می‌رم؛ طوری که از گفت‌وگوی اول تا انتشار، بدونی هر بخش کجای کاره.",
  },
  {
    question: "با تیم‌های فعلی هم همکاری می‌کنی؟",
    answer:
      "حتماً. کنار طراح‌ها، توسعه‌دهنده‌ها، آژانس‌ها یا تیم داخلی کار می‌کنم و از همون جایی وارد می‌شم که تیم به کمک مطمئن فرانت‌اند نیاز داره.",
  },
  {
    question: "برای همکاری ادامه‌دار هم وقت داری؟",
    answer:
      "بله. اگه پروژه برای انتشار، تغییرهای بعدی یا بهتر شدن عملکرد به همراهی مداوم نیاز داشته باشه، می‌تونیم همکاری رو ادامه بدیم.",
  },
];
