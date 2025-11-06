interface FooterProps {
  language: "fr" | "en"
}

export default function Footer({ language }: FooterProps) {
  const content = {
    fr: {
      tagline: "Célébrant l'art contemporain sénégalais depuis 1977",
      location: "Localisation",
      address: "Près du Stade Léopold Sédar Senghor",
      city: "Dakar, Sénégal",
      contact: "Contact",
      rights: "Tous droits réservés.",
    },
    en: {
      tagline: "Celebrating Senegalese contemporary art since 1977",
      location: "Location",
      address: "Near Stade Léopold Sédar Senghor",
      city: "Dakar, Senegal",
      contact: "Contact",
      rights: "All rights reserved.",
    },
  }

  const t = content[language]

  return (
    <footer className="py-12 sm:py-16" style={{ backgroundColor: "var(--color-charcoal)", color: "var(--color-sand)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4" style={{ color: "var(--color-terracotta)" }}>
              Village des Arts
            </h3>
            <p className="leading-relaxed" style={{ color: "rgba(245, 235, 224, 0.8)" }}>
              {t.tagline}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4" style={{ color: "var(--color-ochre)" }}>
              {t.location}
            </h4>
            <p className="leading-relaxed" style={{ color: "rgba(245, 235, 224, 0.8)" }}>
              {t.address}
              <br />
              {t.city}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4" style={{ color: "var(--color-ochre)" }}>
              {t.contact}
            </h4>
            <p className="leading-relaxed" style={{ color: "rgba(245, 235, 224, 0.8)" }}>
              info@villagedesarts.sn
              <br />
              +221 33 XXX XX XX
            </p>
          </div>
        </div>
        <div
          className="mt-12 pt-8 border-t text-center text-sm"
          style={{
            borderColor: "rgba(245, 235, 224, 0.2)",
            color: "rgba(245, 235, 224, 0.6)",
          }}
        >
          © 2025 Village des Arts. {t.rights}
        </div>
      </div>
    </footer>
  )
}
