"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/contexts/language-context"

const platforms = [
  { name: "Salesforce", logo: "SF" },
  { name: "Zoho", logo: "Z" },
  { name: "HubSpot", logo: "H" },
  { name: "Pipedrive", logo: "P" },
  { name: "Airtable", logo: "A" },
  { name: "Notion", logo: "N" },
  { name: "ClickUp", logo: "C" },
  { name: "Monday", logo: "M" },
  { name: "Asana", logo: "As" },
]

export function PlatformsSection() {
  const { t, direction } = useLanguage()

  return (
    <section 
      className="py-16 lg:py-24 bg-secondary/30"
      dir={direction}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tight mb-3">
            {t("platforms.title")}
          </h2>
          <p className="text-muted-foreground">
            {t("platforms.subtitle")}
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="group flex items-center gap-3 px-5 py-3 lg:px-6 lg:py-4 bg-background rounded-xl border border-border hover:border-accent/50 hover:shadow-premium transition-all duration-300 cursor-pointer"
            >
              <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-secondary group-hover:bg-accent/10 flex items-center justify-center transition-colors">
                <span className="text-sm lg:text-base font-bold text-muted-foreground group-hover:text-accent transition-colors">
                  {platform.logo}
                </span>
              </div>
              <span className="font-medium text-sm lg:text-base text-foreground">
                {platform.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
