"use client"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Users, Palette, Heart, Award } from "lucide-react"

export default function AboutPage() {
  const [language, setLanguage] = useState<"fr" | "en">("fr")

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "fr" ? "en" : "fr"))
  }

  const content = {
    fr: {
      title: "À Propos du Village des Arts",
      subtitle: "Un lieu emblématique de la création contemporaine sénégalaise",
      history: {
        title: "Notre Histoire",
        text: "Fondé en 1977, le Village des Arts est né de la volonté d'artistes sénégalais de créer un espace de liberté créative et d'échange. Situé près du Stade Léopold Sédar Senghor à Dakar, ce lieu unique rassemble aujourd'hui plus de 50 ateliers d'artistes travaillant dans des disciplines variées : peinture, sculpture, photographie, installation, textile et bien d'autres.",
      },
      mission: {
        title: "Notre Mission",
        text: "Le Village des Arts s'engage à promouvoir l'art contemporain sénégalais, à soutenir les artistes émergents et établis, et à créer des ponts entre les cultures. Nous croyons en l'art comme vecteur de dialogue, de mémoire et de transformation sociale.",
      },
      values: [
        {
          icon: Users,
          title: "Communauté",
          description: "Un espace de partage et de collaboration entre artistes de toutes générations",
        },
        {
          icon: Palette,
          title: "Créativité",
          description: "Encourager l'innovation et l'expérimentation artistique sans limites",
        },
        {
          icon: Heart,
          title: "Passion",
          description: "Célébrer l'amour de l'art et la richesse culturelle sénégalaise",
        },
        {
          icon: Award,
          title: "Excellence",
          description: "Promouvoir la qualité et le professionnalisme dans la création artistique",
        },
      ],
      impact: {
        title: "Notre Impact",
        stats: [
          { number: "50+", label: "Ateliers d'artistes" },
          { number: "47", label: "Années d'existence" },
          { number: "100+", label: "Artistes soutenus" },
          { number: "1000+", label: "Visiteurs par mois" },
        ],
      },
    },
    en: {
      title: "About Village des Arts",
      subtitle: "An iconic place for contemporary Senegalese creation",
      history: {
        title: "Our History",
        text: "Founded in 1977, Village des Arts was born from the desire of Senegalese artists to create a space of creative freedom and exchange. Located near Stade Léopold Sédar Senghor in Dakar, this unique place now brings together more than 50 artist studios working in various disciplines: painting, sculpture, photography, installation, textiles and many others.",
      },
      mission: {
        title: "Our Mission",
        text: "Village des Arts is committed to promoting contemporary Senegalese art, supporting emerging and established artists, and building bridges between cultures. We believe in art as a vector of dialogue, memory and social transformation.",
      },
      values: [
        {
          icon: Users,
          title: "Community",
          description: "A space for sharing and collaboration between artists of all generations",
        },
        {
          icon: Palette,
          title: "Creativity",
          description: "Encouraging innovation and artistic experimentation without limits",
        },
        {
          icon: Heart,
          title: "Passion",
          description: "Celebrating the love of art and Senegalese cultural richness",
        },
        {
          icon: Award,
          title: "Excellence",
          description: "Promoting quality and professionalism in artistic creation",
        },
      ],
      impact: {
        title: "Our Impact",
        stats: [
          { number: "50+", label: "Artist studios" },
          { number: "47", label: "Years of existence" },
          { number: "100+", label: "Artists supported" },
          { number: "1000+", label: "Visitors per month" },
        ],
      },
    },
  }

  const t = content[language]

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--color-sand)" }}>
      <Navbar language={language} onLanguageToggle={toggleLanguage} />

      {/* Hero Section */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-24 pattern-overlay">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance"
            style={{ color: "var(--color-charcoal)" }}
          >
            {t.title}
          </h1>
          <p className="text-xl sm:text-2xl leading-relaxed text-pretty" style={{ color: "var(--color-earth)" }}>
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-lg">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-6" style={{ color: "var(--color-terracotta)" }}>
              {t.history.title}
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: "var(--color-charcoal)" }}>
              {t.history.text}
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 sm:py-24" style={{ backgroundColor: "rgba(200, 149, 94, 0.1)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="font-serif text-3xl sm:text-4xl font-bold mb-6 text-center"
            style={{ color: "var(--color-terracotta)" }}
          >
            {t.mission.title}
          </h2>
          <p
            className="text-lg leading-relaxed text-center max-w-3xl mx-auto"
            style={{ color: "var(--color-charcoal)" }}
          >
            {t.mission.text}
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="bg-white rounded-xl p-8 shadow-md">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                    style={{ backgroundColor: "rgba(212, 118, 74, 0.1)" }}
                  >
                    <Icon size={32} style={{ color: "var(--color-terracotta)" }} />
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3" style={{ color: "var(--color-charcoal)" }}>
                    {value.title}
                  </h3>
                  <p className="leading-relaxed" style={{ color: "var(--color-earth)" }}>
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 sm:py-24" style={{ backgroundColor: "var(--color-charcoal)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="font-serif text-3xl sm:text-4xl font-bold mb-12 text-center"
            style={{ color: "var(--color-terracotta)" }}
          >
            {t.impact.title}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {t.impact.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-serif text-4xl sm:text-5xl font-bold mb-2" style={{ color: "var(--color-ochre)" }}>
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base" style={{ color: "var(--color-sand)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  )
}
