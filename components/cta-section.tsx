"use client"

import { motion } from "framer-motion"
import { ArrowRight, ArrowLeft } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function CTASection() {
  const { t, direction } = useLanguage()
  const Arrow = direction === "rtl" ? ArrowLeft : ArrowRight

  return (
    <section 
      id="contact" 
      className="py-24 lg:py-32 relative overflow-hidden"
      dir={direction}
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[150px] animate-glow" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative Line */}
          <div className="flex justify-center mb-8">
            <div className="w-24 h-1 bg-accent rounded-full" />
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-8 leading-tight text-balance">
            {t("cta.headline")}
          </h2>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center justify-center gap-3 px-8 lg:px-12 py-4 lg:py-5 bg-primary text-primary-foreground rounded-full font-semibold text-lg lg:text-xl transition-all animate-pulse-glow hover:animate-none"
          >
            {t("cta.button")}
            <Arrow className="w-5 h-5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
          </motion.button>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground"
          >
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              {direction === "rtl" ? "استشارة مجانية" : "Free Consultation"}
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              {direction === "rtl" ? "دعم مستمر" : "Ongoing Support"}
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              {direction === "rtl" ? "تنفيذ سريع" : "Quick Implementation"}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
