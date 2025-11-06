"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NavbarProps {
  language: "fr" | "en"
  onLanguageToggle: () => void
}

export default function Navbar({ language, onLanguageToggle }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const content = {
    fr: {
      nav: {
        home: "Accueil",
        artists: "Artistes",
        about: "À Propos",
        visit: "Visiter",
        contact: "Contact",
      },
    },
    en: {
      nav: {
        home: "Home",
        artists: "Artists",
        about: "About",
        visit: "Visit",
        contact: "Contact",
      },
    },
  }

  const t = content[language]

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm border-b"
      style={{
        backgroundColor: "rgba(245, 235, 224, 0.95)",
        borderColor: "rgba(200, 149, 94, 0.2)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1
              className="font-serif text-2xl sm:text-3xl font-bold text-balance"
              style={{ color: "var(--color-terracotta)" }}
            >
              Village des Arts
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="transition-colors"
              style={{ color: "var(--color-charcoal)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-terracotta)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-charcoal)")}
            >
              {t.nav.home}
            </Link>
            <Link
              href="/#artists"
              className="transition-colors"
              style={{ color: "var(--color-charcoal)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-terracotta)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-charcoal)")}
            >
              {t.nav.artists}
            </Link>
            <Link
              href="/about"
              className="transition-colors"
              style={{ color: "var(--color-charcoal)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-terracotta)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-charcoal)")}
            >
              {t.nav.about}
            </Link>
            <Link
              href="/visit"
              className="transition-colors"
              style={{ color: "var(--color-charcoal)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-terracotta)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-charcoal)")}
            >
              {t.nav.visit}
            </Link>
            <Link
              href="/contact"
              className="transition-colors"
              style={{ color: "var(--color-charcoal)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-terracotta)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-charcoal)")}
            >
              {t.nav.contact}
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={onLanguageToggle}
              className="hover:bg-transparent"
              style={{ color: "var(--color-charcoal)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-terracotta)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-charcoal)")}
            >
              {language === "fr" ? "EN" : "FR"}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onLanguageToggle}
              className="hover:bg-transparent"
              style={{ color: "var(--color-charcoal)" }}
            >
              {language === "fr" ? "EN" : "FR"}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="hover:bg-transparent"
              style={{ color: "var(--color-charcoal)" }}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div
          className="md:hidden border-t"
          style={{
            backgroundColor: "var(--color-sand)",
            borderColor: "rgba(200, 149, 94, 0.2)",
          }}
        >
          <div className="px-4 py-6 space-y-4">
            <Link
              href="/"
              className="block text-lg transition-colors"
              style={{ color: "var(--color-charcoal)" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.home}
            </Link>
            <Link
              href="/#artists"
              className="block text-lg transition-colors"
              style={{ color: "var(--color-charcoal)" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.artists}
            </Link>
            <Link
              href="/about"
              className="block text-lg transition-colors"
              style={{ color: "var(--color-charcoal)" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.about}
            </Link>
            <Link
              href="/visit"
              className="block text-lg transition-colors"
              style={{ color: "var(--color-charcoal)" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.visit}
            </Link>
            <Link
              href="/contact"
              className="block text-lg transition-colors"
              style={{ color: "var(--color-charcoal)" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t.nav.contact}
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
