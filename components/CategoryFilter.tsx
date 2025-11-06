"use client"

interface CategoryFilterProps {
  categories: {
    all: string
    painting: string
    sculpture: string
    photography: string
    installation: string
  }
  selected: string
  onSelect: (category: string) => void
}

export default function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  const categoryKeys = Object.keys(categories) as Array<keyof typeof categories>

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {categoryKeys.map((key) => (
        <button
          key={key}
          onClick={() => onSelect(key)}
          className={`px-6 py-3 rounded-full text-sm sm:text-base font-medium transition-all ${
            selected === key ? "shadow-lg" : "border"
          }`}
          style={
            selected === key
              ? {
                  backgroundColor: "var(--color-terracotta)",
                  color: "white",
                }
              : {
                  backgroundColor: "white",
                  color: "var(--color-charcoal)",
                  borderColor: "rgba(200, 149, 94, 0.3)",
                }
          }
          onMouseEnter={(e) => {
            if (selected !== key) {
              e.currentTarget.style.backgroundColor = "rgba(200, 149, 94, 0.1)"
            }
          }}
          onMouseLeave={(e) => {
            if (selected !== key) {
              e.currentTarget.style.backgroundColor = "white"
            }
          }}
        >
          {categories[key]}
        </button>
      ))}
    </div>
  )
}
