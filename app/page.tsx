"use client"

import { LanguageProvider } from "@/contexts/language-context"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { SystemsShowcase } from "@/components/systems-showcase"
import { ServicesSection } from "@/components/services-section"
import { PlatformsSection } from "@/components/platforms-section"
import { ClaritySection } from "@/components/clarity-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <LanguageProvider>
      <main className="min-h-screen bg-background">
        <Navbar />
        <HeroSection />
        <PlatformsSection />
        <SystemsShowcase />
        <ServicesSection />
        <ClaritySection />
        <CTASection />
        <Footer />
      </main>
    </LanguageProvider>
  )
}
