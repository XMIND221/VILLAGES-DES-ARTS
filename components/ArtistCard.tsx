"use client"

import { useState } from "react"
import { ChevronRight, ImageIcon } from "lucide-react"
import Link from "next/link"

interface Artist {
  id: number
  name: string
  category: string
  image: string
  bio: {
    fr: string
    en: string
  }
  works: number
}

interface ArtistCardProps {
  artist: Artist
  language: "fr" | "en"
}

export default function ArtistCard({ artist, language }: ArtistCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={`/artist/${artist.id}`}>
      <div
        className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden" style={{ backgroundColor: "rgba(200, 149, 94, 0.2)" }}>
          <img
            src={artist.image || "/placeholder.svg"}
            alt={artist.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Overlay on hover */}
          <div
            className={`absolute inset-0 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
            style={{ backgroundColor: "rgba(42, 42, 42, 0.85)" }}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 gap-4">
              <p className="text-center leading-relaxed text-pretty" style={{ color: "var(--color-sand)" }}>
                {artist.bio[language]}
              </p>
              <div className="flex items-center gap-2" style={{ color: "var(--color-ochre)" }}>
                <ImageIcon size={18} />
                <span className="text-sm">
                  {artist.works} {language === "fr" ? "œuvres" : "works"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3
            className="font-serif text-2xl font-semibold mb-2 text-balance"
            style={{ color: "var(--color-charcoal)" }}
          >
            {artist.name}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-sm uppercase tracking-wide" style={{ color: "var(--color-earth)" }}>
              {artist.category}
            </span>
            <ChevronRight
              className={`transition-transform duration-300 ${isHovered ? "translate-x-1" : ""}`}
              style={{ color: "var(--color-terracotta)" }}
              size={20}
            />
          </div>
        </div>

        {/* Decorative border */}
        <div
          className="absolute top-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
          style={{ backgroundColor: "var(--color-terracotta)" }}
        />
      </div>
    </Link>
  )
}
