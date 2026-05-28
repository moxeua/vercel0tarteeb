"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

type Language = "en" | "ar"
type Direction = "ltr" | "rtl"

interface LanguageContextType {
  language: Language
  direction: Direction
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Brand
    "brand.name": "Tarteeb Systems",
    
    // Navigation
    "nav.services": "Services",
    "nav.systems": "Systems",
    "nav.about": "About",
    "nav.contact": "Contact",
    
    // Hero
    "hero.headline": "Operational systems for modern businesses.",
    "hero.subheadline": "We build CRM and operational systems designed for clarity, structure, and scale.",
    "hero.cta.primary": "Build Your System",
    "hero.cta.secondary": "Book a Call",
    
    // Systems Showcase
    "showcase.title": "Systems That Scale",
    "showcase.subtitle": "Explore our operational frameworks",
    "showcase.crm": "CRM Dashboard",
    "showcase.pipeline": "Sales Pipeline",
    "showcase.automation": "Workflow Automation",
    "showcase.analytics": "Analytics & KPIs",
    "showcase.tasks": "Task Management",
    "showcase.reports": "Reporting",
    
    // Services
    "services.title": "What We Build",
    "services.subtitle": "Structured systems for operational excellence",
    "services.crm.title": "CRM Systems",
    "services.crm.desc": "Customer relationship management built for your workflow",
    "services.automation.title": "Workflow Automation",
    "services.automation.desc": "Eliminate manual tasks with intelligent automation",
    "services.sales.title": "Sales Operations",
    "services.sales.desc": "Streamlined pipelines that close deals faster",
    "services.dashboards.title": "Dashboards & Reporting",
    "services.dashboards.desc": "Real-time insights for data-driven decisions",
    "services.team.title": "Team Organization",
    "services.team.desc": "Structured collaboration that scales",
    "services.productivity.title": "Productivity Systems",
    "services.productivity.desc": "Workflows designed for peak performance",
    "services.operations.title": "Internal Operations",
    "services.operations.desc": "Backend systems that run themselves",
    "services.process.title": "Business Process Setup",
    "services.process.desc": "Foundation for operational excellence",
    
    // Platforms
    "platforms.title": "Platforms We Work With",
    "platforms.subtitle": "Building on the tools you trust",
    
    // Clarity Section
    "clarity.title": "Clear systems create scalable operations.",
    "clarity.subtitle": "Organization brings speed. Structure enables growth.",
    
    // CTA
    "cta.headline": "Great businesses run on great systems.",
    "cta.button": "Build Your System",
    
    // Footer
    "footer.tagline": "Structured systems for modern business",
    "footer.copyright": "© 2024 Tarteeb Systems. All rights reserved.",
  },
  ar: {
    // Brand
    "brand.name": "أنظمة ترتيب",
    
    // Navigation
    "nav.services": "الخدمات",
    "nav.systems": "الأنظمة",
    "nav.about": "عن الشركة",
    "nav.contact": "تواصل معنا",
    
    // Hero
    "hero.headline": "نحوّل الفوضى إلى نظام.",
    "hero.subheadline": "أنظمة CRM وتشغيل تساعد الشركات على العمل بوضوح وتنظيم.",
    "hero.cta.primary": "ابدأ الآن",
    "hero.cta.secondary": "احجز استشارة",
    
    // Systems Showcase
    "showcase.title": "أنظمة قابلة للتوسع",
    "showcase.subtitle": "استكشف أطر العمل التشغيلية",
    "showcase.crm": "لوحة إدارة العملاء",
    "showcase.pipeline": "مسار المبيعات",
    "showcase.automation": "أتمتة سير العمل",
    "showcase.analytics": "التحليلات والمؤشرات",
    "showcase.tasks": "إدارة المهام",
    "showcase.reports": "التقارير",
    
    // Services
    "services.title": "ما نبنيه",
    "services.subtitle": "أنظمة منظمة للتميز التشغيلي",
    "services.crm.title": "أنظمة إدارة العملاء",
    "services.crm.desc": "إدارة علاقات العملاء مصممة لسير عملك",
    "services.automation.title": "أتمتة سير العمل",
    "services.automation.desc": "إلغاء المهام اليدوية بالأتمتة الذكية",
    "services.sales.title": "عمليات المبيعات",
    "services.sales.desc": "مسارات مبسطة تغلق الصفقات أسرع",
    "services.dashboards.title": "لوحات التحكم والتقارير",
    "services.dashboards.desc": "رؤى فورية لقرارات مبنية على البيانات",
    "services.team.title": "تنظيم الفريق",
    "services.team.desc": "تعاون منظم قابل للتوسع",
    "services.productivity.title": "أنظمة الإنتاجية",
    "services.productivity.desc": "سير عمل مصمم للأداء الأمثل",
    "services.operations.title": "العمليات الداخلية",
    "services.operations.desc": "أنظمة خلفية تعمل بشكل تلقائي",
    "services.process.title": "إعداد العمليات التجارية",
    "services.process.desc": "الأساس للتميز التشغيلي",
    
    // Platforms
    "platforms.title": "المنصات التي نعمل معها",
    "platforms.subtitle": "نبني على الأدوات التي تثق بها",
    
    // Clarity Section
    "clarity.title": "الأنظمة الواضحة تجعل العمل أسرع وأسهل وأكثر تنظيمًا.",
    "clarity.subtitle": "التنظيم يجلب السرعة. الهيكلة تمكّن النمو.",
    
    // CTA
    "cta.headline": "كل شركة قوية تحتاج نظام واضح.",
    "cta.button": "ابدأ الآن",
    
    // Footer
    "footer.tagline": "أنظمة منظمة للأعمال الحديثة",
    "footer.copyright": "© 2024 أنظمة ترتيب. جميع الحقوق محفوظة.",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  const direction: Direction = language === "ar" ? "rtl" : "ltr"

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
  }, [])

  const t = useCallback(
    (key: string) => {
      return translations[language][key] || key
    },
    [language]
  )

  return (
    <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
