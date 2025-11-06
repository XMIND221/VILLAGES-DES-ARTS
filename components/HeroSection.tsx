"use client"

import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

interface HeroSectionProps {
  language: "fr" | "en"
  content: {
    title: string
    subtitle: string
    description: string
    cta: string
  }
}

export default function HeroSection({ language, content }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pattern-overlay">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <img src="/senegalese-art-village-colorful-paintings-sculptur.jpg" alt="Village des Arts" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(245,235,224,0.5)] to-[rgb(245,235,224)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 text-center">
        <div className="space-y-6 sm:space-y-8">
          <div
            className="inline-block px-4 py-2 rounded-full"
            style={{
              backgroundColor: "rgba(212, 118, 74, 0.1)",
              border: "1px solid rgba(212, 118, 74, 0.3)",
            }}
          >
            <span className="text-sm sm:text-base font-medium" style={{ color: "var(--color-terracotta)" }}>
              {language === "fr" ? "Art Contemporain Sénégalais" : "Contemporary Senegalese Art"}
            </span>
          </div>

          <h1
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-balance"
            style={{ color: "var(--color-charcoal)" }}
          >
            {content.title}
          </h1>

          <p
            className="font-serif text-2xl sm:text-3xl md:text-4xl text-balance"
            style={{ color: "var(--color-terracotta)" }}
          >
            {content.subtitle}
          </p>

          <p
            className="text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed text-pretty"
            style={{ color: "var(--color-earth)" }}
          >
            {content.description}
          </p>

          <div className="pt-4">
            <Button
              size="lg"
              className="h-14 px-8 text-base sm:text-lg font-medium text-white"
              style={{ backgroundColor: "var(--color-terracotta)" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(212, 118, 74, 0.9)")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--color-terracotta)")}
              onClick={() => document.getElementById("artists")?.scrollIntoView({ behavior: "smooth" })}
            >
              {content.cta}
              <ChevronRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[rgb(245,235,224)] to-transparent" />
    </section>
  )
}
