"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"
import { 
  Users, 
  Zap, 
  TrendingUp, 
  BarChart3, 
  UsersRound, 
  Sparkles,
  Settings2,
  Workflow
} from "lucide-react"

const services = [
  { key: "crm", icon: Users },
  { key: "automation", icon: Zap },
  { key: "sales", icon: TrendingUp },
  { key: "dashboards", icon: BarChart3 },
  { key: "team", icon: UsersRound },
  { key: "productivity", icon: Sparkles },
  { key: "operations", icon: Settings2 },
  { key: "process", icon: Workflow },
]

export function ServicesSection() {
  const { t, direction } = useLanguage()

  return (
    <section 
      id="services" 
      className="py-24 lg:py-32"
      dir={direction}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            {t("services.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("services.subtitle")}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="group h-full p-6 lg:p-8 bg-card rounded-2xl border border-border hover:border-accent/50 shadow-premium hover:shadow-premium-lg transition-all duration-300 cursor-pointer"
                >
                  {/* Icon */}
                  <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-secondary group-hover:bg-accent/10 flex items-center justify-center mb-4 lg:mb-6 transition-colors duration-300">
                    <Icon className="w-6 h-6 lg:w-7 lg:h-7 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg lg:text-xl font-semibold mb-2 group-hover:text-accent transition-colors duration-300">
                    {t(`services.${service.key}.title`)}
                  </h3>

                  {/* Description */}
                  <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">
                    {t(`services.${service.key}.desc`)}
                  </p>

                  {/* Mini UI Preview */}
                  <div className="mt-6 pt-4 border-t border-border/50">
                    <ServicePreview type={service.key} />
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ServicePreview({ type }: { type: string }) {
  switch (type) {
    case "crm":
      return (
        <div className="space-y-1.5">
          {[70, 85, 60].map((width, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-accent/20" />
              <div className="h-2 bg-secondary rounded-full" style={{ width: `${width}%` }} />
            </div>
          ))}
        </div>
      )
    case "automation":
      return (
        <div className="flex items-center justify-between">
          <div className="w-8 h-8 rounded bg-blue-100" />
          <div className="flex-1 h-0.5 bg-border mx-2" />
          <div className="w-8 h-8 rounded bg-purple-100" />
          <div className="flex-1 h-0.5 bg-border mx-2" />
          <div className="w-8 h-8 rounded bg-accent/20" />
        </div>
      )
    case "sales":
      return (
        <div className="flex items-end gap-1.5 h-12">
          {[30, 50, 40, 70, 55, 85].map((height, i) => (
            <div 
              key={i} 
              className="flex-1 bg-accent/30 rounded-t transition-all hover:bg-accent/60" 
              style={{ height: `${height}%` }} 
            />
          ))}
        </div>
      )
    case "dashboards":
      return (
        <div className="grid grid-cols-2 gap-1.5">
          <div className="h-8 bg-secondary rounded" />
          <div className="h-8 bg-accent/20 rounded" />
          <div className="col-span-2 h-6 bg-secondary rounded" />
        </div>
      )
    case "team":
      return (
        <div className="flex -space-x-2">
          {["A", "B", "C", "D", "+3"].map((letter, i) => (
            <div 
              key={i} 
              className="w-8 h-8 rounded-full bg-secondary border-2 border-card flex items-center justify-center text-xs font-medium"
            >
              {letter}
            </div>
          ))}
        </div>
      )
    case "productivity":
      return (
        <div className="space-y-1.5">
          {[true, true, false].map((checked, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded border-2 ${checked ? 'bg-accent border-accent' : 'border-muted-foreground'}`} />
              <div className="flex-1 h-2 bg-secondary rounded" />
            </div>
          ))}
        </div>
      )
    case "operations":
      return (
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <Settings2 className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex-1 space-y-1">
            <div className="h-2 bg-accent/30 rounded-full w-full" />
            <div className="h-2 bg-secondary rounded-full w-3/4" />
          </div>
        </div>
      )
    case "process":
      return (
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-6 h-6 rounded-full ${step <= 2 ? 'bg-accent' : 'bg-secondary'} flex items-center justify-center text-xs text-primary-foreground font-medium`}>
                {step <= 2 ? '✓' : step}
              </div>
              {step < 4 && <div className={`w-4 h-0.5 ${step < 2 ? 'bg-accent' : 'bg-secondary'}`} />}
            </div>
          ))}
        </div>
      )
    default:
      return null
  }
}
