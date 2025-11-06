"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import ArtistGrid from "@/components/ArtistGrid"
import HeroSection from "@/components/HeroSection"
import CategoryFilter from "@/components/CategoryFilter"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export default function Home() {
  const [language, setLanguage] = useState<"fr" | "en">("fr")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "fr" ? "en" : "fr"))
  }

  const content = {
    fr: {
      hero: {
        title: "Village des Arts",
        subtitle: "Mémoire, Énergie et Avenir",
        description:
          "Découvrez les artistes contemporains sénégalais du Village des Arts, près du Stade Léopold Sédar Senghor",
        cta: "Explorer les Artistes",
      },
      search: "Rechercher un artiste...",
      categories: {
        all: "Tous",
        painting: "Peinture",
        sculpture: "Sculpture",
        photography: "Photographie",
        installation: "Installation",
      },
    },
    en: {
      hero: {
        title: "Village des Arts",
        subtitle: "Memory, Energy and Future",
        description: "Discover contemporary Senegalese artists from Village des Arts, near Stade Léopold Sédar Senghor",
        cta: "Explore Artists",
      },
      search: "Search for an artist...",
      categories: {
        all: "All",
        painting: "Painting",
        sculpture: "Sculpture",
        photography: "Photography",
        installation: "Installation",
      },
    },
  }

  const t = content[language]

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--color-sand)" }}>
      {/* Navbar */}
      <Navbar language={language} onLanguageToggle={toggleLanguage} />

      {/* Hero Section */}
      <HeroSection language={language} content={t.hero} />

      {/* Search and Filter Section */}
      <section id="artists" className="py-12 sm:py-16 pattern-overlay">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6">
            {/* Search */}
            <div className="relative max-w-xl mx-auto w-full">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2"
                style={{ color: "var(--color-earth)" }}
                size={20}
              />
              <Input
                type="text"
                placeholder={t.search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 bg-white focus:border-2"
                style={{
                  borderColor: "rgba(200, 149, 94, 0.3)",
                  color: "var(--color-charcoal)",
                }}
              />
            </div>

            {/* Category Filter */}
            <CategoryFilter categories={t.categories} selected={selectedCategory} onSelect={setSelectedCategory} />
          </div>
        </div>
      </section>

      {/* Artists Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArtistGrid language={language} selectedCategory={selectedCategory} searchQuery={searchQuery} />
        </div>
      </section>

      {/* Footer */}
      <Footer language={language} />
    </div>
  )
}
