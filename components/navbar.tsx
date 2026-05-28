"use client"

import { motion } from "framer-motion"
import { Globe } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function Navbar() {
  const { language, setLanguage, t, direction } = useLanguage()

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass"
      dir={direction}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 lg:w-5 lg:h-5 border-2 border-primary-foreground rounded-sm" />
            </div>
            <span className="text-lg lg:text-xl font-semibold tracking-tight">
              {t("brand.name")}
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink href="#services">{t("nav.services")}</NavLink>
            <NavLink href="#systems">{t("nav.systems")}</NavLink>
            <NavLink href="#about">{t("nav.about")}</NavLink>
            <NavLink href="#contact">{t("nav.contact")}</NavLink>
          </div>

          {/* Language Switcher */}
          <motion.button
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:bg-secondary transition-all duration-300 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Globe className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
            <span className="text-sm font-medium">
              {language === "en" ? "العربية" : "English"}
            </span>
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
      whileHover={{ y: -1 }}
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
    </motion.a>
  )
}
