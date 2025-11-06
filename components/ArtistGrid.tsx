"use client"

import ArtistCard from "@/components/ArtistCard"
import { artists } from "@/lib/artists-data"

interface ArtistGridProps {
  language: "fr" | "en"
  selectedCategory: string
  searchQuery: string
}

export default function ArtistGrid({ language, selectedCategory, searchQuery }: ArtistGridProps) {
  const filteredArtists = artists.filter((artist) => {
    const matchesCategory = selectedCategory === "all" || artist.category === selectedCategory
    const matchesSearch =
      searchQuery === "" ||
      artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artist.bio[language].toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  if (filteredArtists.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl" style={{ color: "var(--color-earth)" }}>
          {language === "fr"
            ? "Aucun artiste trouvé. Essayez une autre recherche."
            : "No artists found. Try another search."}
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {filteredArtists.map((artist) => (
        <ArtistCard key={artist.id} artist={artist} language={language} />
      ))}
    </div>
  )
}
