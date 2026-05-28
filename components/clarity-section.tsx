"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { CheckCircle2, ArrowRight, Workflow, GitBranch, LayoutGrid } from "lucide-react"

export function ClaritySection() {
  const { t, direction, language } = useLanguage()

  return (
    <section 
      id="about" 
      className="py-24 lg:py-32 overflow-hidden"
      dir={direction}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: direction === "rtl" ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            {/* Before/After Visual */}
            <div className="relative">
              {/* Chaos Visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="absolute -top-4 -left-4 lg:-top-8 lg:-left-8 w-48 lg:w-64 p-4 glass rounded-xl border border-red-200/50 shadow-premium rotate-[-8deg] z-10"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-red-500">
                    <div className="w-3 h-3 rounded-full bg-red-500/20" />
                    <span className="text-xs font-medium">
                      {language === "en" ? "Before" : "قبل"}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-2 bg-red-100 rounded w-full" />
                    <div className="h-2 bg-red-100 rounded w-3/4" />
                    <div className="h-2 bg-red-100 rounded w-5/6" />
                    <div className="h-2 bg-red-100 rounded w-2/3" />
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-4 h-4 rounded bg-red-200/50 rotate-12" />
                    ))}
                    <span className="text-xs text-red-400 ml-1">...</span>
                  </div>
                </div>
              </motion.div>

              {/* Order Visual - Main */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="relative glass rounded-2xl p-6 lg:p-8 border border-accent/30 shadow-premium-lg ml-12 lg:ml-16"
              >
                <div className="flex items-center gap-2 text-accent mb-4">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-sm font-medium">
                    {language === "en" ? "After" : "بعد"}
                  </span>
                </div>

                {/* Organized Flow */}
                <div className="space-y-4">
                  <FlowStep icon={<LayoutGrid className="w-4 h-4" />} label={language === "en" ? "Capture" : "جمع"} active />
                  <div className="flex justify-center">
                    <ArrowRight className="w-4 h-4 text-accent rotate-90" />
                  </div>
                  <FlowStep icon={<GitBranch className="w-4 h-4" />} label={language === "en" ? "Process" : "معالجة"} active />
                  <div className="flex justify-center">
                    <ArrowRight className="w-4 h-4 text-accent rotate-90" />
                  </div>
                  <FlowStep icon={<Workflow className="w-4 h-4" />} label={language === "en" ? "Automate" : "أتمتة"} active />
                  <div className="flex justify-center">
                    <ArrowRight className="w-4 h-4 text-accent rotate-90" />
                  </div>
                  <FlowStep icon={<CheckCircle2 className="w-4 h-4" />} label={language === "en" ? "Complete" : "إكمال"} active />
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: direction === "rtl" ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight text-balance">
              {t("clarity.title")}
            </h2>
            
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty">
              {t("clarity.subtitle")}
            </p>

            <div className="space-y-4">
              {[
                language === "en" ? "Centralized data management" : "إدارة مركزية للبيانات",
                language === "en" ? "Automated repetitive tasks" : "أتمتة المهام المتكررة",
                language === "en" ? "Clear team communication" : "تواصل واضح للفريق",
                language === "en" ? "Real-time performance insights" : "رؤى أداء فورية",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-foreground font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function FlowStep({ icon, label, active }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg ${active ? 'bg-accent/10 border border-accent/30' : 'bg-secondary'}`}>
      <div className={`w-8 h-8 rounded-lg ${active ? 'bg-accent text-primary-foreground' : 'bg-secondary'} flex items-center justify-center`}>
        {icon}
      </div>
      <span className={`font-medium text-sm ${active ? 'text-foreground' : 'text-muted-foreground'}`}>
        {label}
      </span>
    </div>
  )
}
