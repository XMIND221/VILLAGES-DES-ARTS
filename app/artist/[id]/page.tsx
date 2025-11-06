"use client"

import { useState, use } from "react"
import { ArrowLeft, ZoomIn, MapPin, Calendar, Palette, X } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

// Mock data - same as in ArtistGrid
const artists = [
  {
    id: 1,
    name: "Fatou Kandé Senghor",
    category: "painting",
    image: "/african-woman-painter-contemporary-colorful-abstra.jpg",
    bio: {
      fr: "Peintre contemporaine explorant les thèmes de l'identité et de la mémoire collective à travers des compositions vibrantes",
      en: "Contemporary painter exploring themes of identity and collective memory through vibrant compositions",
    },
    fullBio: {
      fr: "Fatou Kandé Senghor est une artiste peintre sénégalaise dont le travail explore les intersections entre tradition et modernité. Née à Dakar en 1985, elle a étudié aux Beaux-Arts de Dakar avant de poursuivre sa formation à Paris. Son œuvre se caractérise par l'utilisation de couleurs vibrantes et de motifs inspirés des textiles traditionnels sénégalais, qu'elle réinterprète dans un langage contemporain. Ses toiles sont des méditations sur l'identité, la mémoire collective et la place de la femme dans la société sénégalaise moderne.",
      en: "Fatou Kandé Senghor is a Senegalese painter whose work explores the intersections between tradition and modernity. Born in Dakar in 1985, she studied at the Dakar School of Fine Arts before continuing her training in Paris. Her work is characterized by the use of vibrant colors and patterns inspired by traditional Senegalese textiles, which she reinterprets in a contemporary language. Her canvases are meditations on identity, collective memory and the place of women in modern Senegalese society.",
    },
    artisticJourney: {
      fr: "Ma démarche artistique est profondément ancrée dans mon héritage culturel sénégalais. Chaque toile est une exploration de la mémoire, un dialogue entre le passé et le présent. J'utilise les motifs traditionnels comme un langage visuel pour raconter des histoires contemporaines, pour questionner notre identité dans un monde en constante évolution.",
      en: "My artistic approach is deeply rooted in my Senegalese cultural heritage. Each canvas is an exploration of memory, a dialogue between past and present. I use traditional patterns as a visual language to tell contemporary stories, to question our identity in an ever-changing world.",
    },
    works: 15,
    location: "Dakar, Sénégal",
    yearStarted: 2008,
    gallery: [
      "/abstract-colorful-painting-senegalese-textile-patt.jpg",
      "/vibrant-portrait-painting-african-woman-traditiona.jpg",
      "/contemporary-abstract-art-senegalese-colors-geomet.jpg",
      "/mixed-media-painting-african-identity-cultural-mem.jpg",
      "/colorful-abstract-composition-textile-inspired-pat.jpg",
      "/modern-african-art-vibrant-colors-cultural-symbols.jpg",
    ],
  },
  {
    id: 2,
    name: "Moussa Sakho",
    category: "sculpture",
    image: "/african-sculptor-wood-metal-traditional-contempora.jpg",
    bio: {
      fr: "Sculpteur travaillant le bois et le métal, inspiré par les traditions ancestrales et la modernité urbaine",
      en: "Sculptor working with wood and metal, inspired by ancestral traditions and urban modernity",
    },
    fullBio: {
      fr: "Moussa Sakho est un sculpteur sénégalais reconnu pour son travail innovant qui fusionne techniques traditionnelles et esthétique contemporaine. Formé auprès de maîtres artisans dans sa jeunesse, il a développé une approche unique qui honore les traditions ancestrales tout en embrassant la modernité. Ses sculptures en bois et en métal recyclé sont des témoignages puissants de la résilience et de la créativité africaine.",
      en: "Moussa Sakho is a Senegalese sculptor recognized for his innovative work that merges traditional techniques with contemporary aesthetics. Trained by master craftsmen in his youth, he has developed a unique approach that honors ancestral traditions while embracing modernity. His sculptures in wood and recycled metal are powerful testimonies to African resilience and creativity.",
    },
    artisticJourney: {
      fr: "Je travaille avec des matériaux qui racontent des histoires - le bois ancien, le métal récupéré. Chaque pièce est une transformation, une renaissance. Mon atelier au Village des Arts est un espace où le passé et le futur se rencontrent, où les techniques ancestrales donnent vie à des formes contemporaines.",
      en: "I work with materials that tell stories - ancient wood, recovered metal. Each piece is a transformation, a rebirth. My studio at Village des Arts is a space where past and future meet, where ancestral techniques give life to contemporary forms.",
    },
    works: 23,
    location: "Village des Arts, Dakar",
    yearStarted: 2005,
    gallery: [
      "/african-wood-sculpture-traditional-contemporary.jpg",
      "/metal-sculpture-recycled-materials-african-art.jpg",
      "/abstract-wooden-sculpture-modern-african-design.jpg",
      "/bronze-sculpture-african-figure-contemporary-style.jpg",
      "/mixed-media-sculpture-wood-metal-african-heritage.jpg",
      "/contemporary-african-sculpture-urban-inspiration.jpg",
    ],
  },
  {
    id: 3,
    name: "Aminata Diallo",
    category: "photography",
    image: "/african-woman-photographer-documentary-urban-dakar.jpg",
    bio: {
      fr: "Photographe documentaire capturant la vie quotidienne et les transformations urbaines de Dakar",
      en: "Documentary photographer capturing daily life and urban transformations in Dakar",
    },
    fullBio: {
      fr: "Aminata Diallo est une photographe documentaire dont le travail capture l'essence de la vie urbaine à Dakar. À travers son objectif, elle documente les transformations sociales et urbaines de la capitale sénégalaise, créant un témoignage visuel puissant de notre époque. Ses photographies sont à la fois intimes et universelles, révélant la beauté dans le quotidien.",
      en: "Aminata Diallo is a documentary photographer whose work captures the essence of urban life in Dakar. Through her lens, she documents the social and urban transformations of the Senegalese capital, creating a powerful visual testimony of our time. Her photographs are both intimate and universal, revealing beauty in the everyday.",
    },
    artisticJourney: {
      fr: "La photographie est pour moi un acte de préservation et de célébration. Je capture les moments fugaces qui définissent notre époque - les rues animées de Dakar, les visages qui racontent mille histoires, les transformations qui façonnent notre ville. Mon appareil photo est un pont entre le présent et l'avenir.",
      en: "Photography is for me an act of preservation and celebration. I capture the fleeting moments that define our era - the bustling streets of Dakar, the faces that tell a thousand stories, the transformations that shape our city. My camera is a bridge between present and future.",
    },
    works: 42,
    location: "Dakar, Sénégal",
    yearStarted: 2010,
    gallery: [
      "/documentary-photography-dakar-street-life-urban.jpg",
      "/black-and-white-portrait-african-woman-powerful.jpg",
      "/urban-photography-dakar-city-transformation.jpg",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
  },
  {
    id: 4,
    name: "Ibrahima Ndiaye",
    category: "installation",
    image: "/african-installation-artist-contemporary-immersive.jpg",
    bio: {
      fr: "Artiste d'installation créant des expériences immersives sur le thème de la migration et de l'identité",
      en: "Installation artist creating immersive experiences on the theme of migration and identity",
    },
    fullBio: {
      fr: "Ibrahima Ndiaye est un artiste d'installation dont les œuvres immersives explorent les thèmes de la migration, de l'identité et de l'appartenance. Ses installations multimédias créent des espaces de réflexion et d'émotion, invitant le spectateur à vivre une expérience sensorielle complète. Son travail questionne les frontières, tant physiques que conceptuelles.",
      en: "Ibrahima Ndiaye is an installation artist whose immersive works explore themes of migration, identity and belonging. His multimedia installations create spaces for reflection and emotion, inviting viewers to experience a complete sensory journey. His work questions boundaries, both physical and conceptual.",
    },
    artisticJourney: {
      fr: "Mes installations sont des espaces de dialogue et de transformation. Je crée des environnements qui invitent à la réflexion sur notre condition humaine partagée, sur les voyages que nous entreprenons - physiques, émotionnels, spirituels. Chaque installation est une invitation à traverser des frontières, à explorer de nouveaux territoires de conscience.",
      en: "My installations are spaces of dialogue and transformation. I create environments that invite reflection on our shared human condition, on the journeys we undertake - physical, emotional, spiritual. Each installation is an invitation to cross borders, to explore new territories of consciousness.",
    },
    works: 8,
    location: "Village des Arts, Dakar",
    yearStarted: 2012,
    gallery: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
  },
  {
    id: 5,
    name: "Marième Sow",
    category: "painting",
    image: "/african-abstract-painter-vibrant-colors-textile-pa.jpg",
    bio: {
      fr: "Peintre abstraite utilisant des couleurs vibrantes inspirées des textiles sénégalais traditionnels",
      en: "Abstract painter using vibrant colors inspired by traditional Senegalese textiles",
    },
    fullBio: {
      fr: "Marième Sow est une peintre abstraite dont les œuvres explosent de couleurs et de motifs inspirés des textiles traditionnels sénégalais. Son travail célèbre la richesse visuelle de son héritage culturel tout en créant un langage pictural résolument contemporain. Ses toiles sont des symphonies de couleurs qui évoquent la joie, l'énergie et la vitalité de la culture sénégalaise.",
      en: "Marième Sow is an abstract painter whose works explode with colors and patterns inspired by traditional Senegalese textiles. Her work celebrates the visual richness of her cultural heritage while creating a resolutely contemporary pictorial language. Her canvases are symphonies of color that evoke the joy, energy and vitality of Senegalese culture.",
    },
    artisticJourney: {
      fr: "La couleur est mon langage. Chaque teinte, chaque motif porte en lui une histoire, une émotion, une mémoire. Je puise dans la richesse des textiles sénégalais - les wax, les bazins, les tissus traditionnels - pour créer des compositions abstraites qui chantent la beauté de notre culture.",
      en: "Color is my language. Each hue, each pattern carries within it a story, an emotion, a memory. I draw from the richness of Senegalese textiles - wax prints, bazins, traditional fabrics - to create abstract compositions that sing the beauty of our culture.",
    },
    works: 31,
    location: "Dakar, Sénégal",
    yearStarted: 2009,
    gallery: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
  },
  {
    id: 6,
    name: "Ousmane Faye",
    category: "sculpture",
    image: "/african-contemporary-sculptor-bronze-traditional-m.jpg",
    bio: {
      fr: "Sculpteur contemporain fusionnant techniques traditionnelles et vision moderne dans le bronze",
      en: "Contemporary sculptor merging traditional techniques with modern vision in bronze",
    },
    fullBio: {
      fr: "Ousmane Faye est un maître sculpteur spécialisé dans le travail du bronze. Son œuvre fusionne les techniques de fonte traditionnelles avec une vision artistique résolument contemporaine. Ses sculptures monumentales et intimes explorent les thèmes de l'humanité, de la spiritualité et de la connexion à la terre. Chaque pièce est le résultat d'un processus méticuleux qui honore les traditions ancestrales.",
      en: "Ousmane Faye is a master sculptor specializing in bronze work. His work merges traditional casting techniques with a resolutely contemporary artistic vision. His monumental and intimate sculptures explore themes of humanity, spirituality and connection to the earth. Each piece is the result of a meticulous process that honors ancestral traditions.",
    },
    artisticJourney: {
      fr: "Le bronze est un matériau noble qui traverse les siècles. Dans mon atelier, je perpétue des techniques ancestrales de fonte à la cire perdue tout en créant des formes qui parlent à notre époque. Chaque sculpture est un pont entre les générations, un témoignage de la continuité de notre art.",
      en: "Bronze is a noble material that transcends centuries. In my studio, I perpetuate ancestral lost-wax casting techniques while creating forms that speak to our time. Each sculpture is a bridge between generations, a testimony to the continuity of our art.",
    },
    works: 19,
    location: "Village des Arts, Dakar",
    yearStarted: 2003,
    gallery: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
  },
  {
    id: 7,
    name: "Aïssatou Mbaye",
    category: "photography",
    image: "/african-portrait-photographer-cultural-heritage-se.jpg",
    bio: {
      fr: "Photographe portraitiste célébrant la beauté et la diversité des femmes sénégalaises",
      en: "Portrait photographer celebrating the beauty and diversity of Senegalese women",
    },
    fullBio: {
      fr: "Aïssatou Mbaye est une photographe portraitiste dont le travail célèbre la beauté, la force et la diversité des femmes sénégalaises. Ses portraits intimes et puissants capturent l'essence de ses sujets, révélant leur dignité, leur grâce et leur résilience. Son œuvre est un hommage à la féminité africaine dans toute sa complexité et sa richesse.",
      en: "Aïssatou Mbaye is a portrait photographer whose work celebrates the beauty, strength and diversity of Senegalese women. Her intimate and powerful portraits capture the essence of her subjects, revealing their dignity, grace and resilience. Her work is a tribute to African femininity in all its complexity and richness.",
    },
    artisticJourney: {
      fr: "Chaque portrait est une rencontre, un moment de connexion profonde. Je cherche à révéler la beauté intérieure de mes sujets, leur force, leur histoire. Mes photographies sont des célébrations de la femme sénégalaise - dans sa diversité, sa complexité, sa magnificence.",
      en: "Each portrait is an encounter, a moment of deep connection. I seek to reveal the inner beauty of my subjects, their strength, their story. My photographs are celebrations of Senegalese women - in their diversity, complexity, magnificence.",
    },
    works: 27,
    location: "Dakar, Sénégal",
    yearStarted: 2011,
    gallery: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
  },
  {
    id: 8,
    name: "Cheikh Diop",
    category: "installation",
    image: "/african-multimedia-installation-light-sound-contem.jpg",
    bio: {
      fr: "Artiste multimédia créant des installations lumineuses et sonores explorant la spiritualité",
      en: "Multimedia artist creating light and sound installations exploring spirituality",
    },
    fullBio: {
      fr: "Cheikh Diop est un artiste multimédia dont les installations immersives combinent lumière, son et espace pour créer des expériences spirituelles et contemplatives. Son travail explore les dimensions invisibles de l'existence, invitant le spectateur à un voyage intérieur. Ses installations sont des sanctuaires de méditation et de transformation.",
      en: "Cheikh Diop is a multimedia artist whose immersive installations combine light, sound and space to create spiritual and contemplative experiences. His work explores the invisible dimensions of existence, inviting viewers on an inner journey. His installations are sanctuaries of meditation and transformation.",
    },
    artisticJourney: {
      fr: "Mon travail explore les frontières entre le visible et l'invisible, le matériel et le spirituel. À travers la lumière et le son, je crée des espaces sacrés où le spectateur peut se reconnecter à son essence. Chaque installation est une invitation au voyage intérieur, à la contemplation, à la transcendance.",
      en: "My work explores the boundaries between visible and invisible, material and spiritual. Through light and sound, I create sacred spaces where viewers can reconnect with their essence. Each installation is an invitation to inner journey, contemplation, transcendence.",
    },
    works: 12,
    location: "Village des Arts, Dakar",
    yearStarted: 2013,
    gallery: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
  },
  {
    id: 9,
    name: "Ndèye Fatou Fall",
    category: "painting",
    image: "/african-figurative-painter-portraits-cultural-iden.jpg",
    bio: {
      fr: "Peintre figurative dont les portraits puissants questionnent l'identité culturelle contemporaine",
      en: "Figurative painter whose powerful portraits question contemporary cultural identity",
    },
    fullBio: {
      fr: "Ndèye Fatou Fall est une peintre figurative dont les portraits monumentaux explorent les questions d'identité, de représentation et de pouvoir. Son travail se caractérise par une technique picturale maîtrisée et une profondeur psychologique remarquable. Ses toiles sont des interrogations sur ce que signifie être africain, être femme, être artiste dans le monde contemporain.",
      en: "Ndèye Fatou Fall is a figurative painter whose monumental portraits explore questions of identity, representation and power. Her work is characterized by masterful pictorial technique and remarkable psychological depth. Her canvases are interrogations of what it means to be African, to be a woman, to be an artist in the contemporary world.",
    },
    artisticJourney: {
      fr: "Mes portraits sont des miroirs et des fenêtres. Ils reflètent notre réalité tout en ouvrant sur des possibilités infinies. Je peins des visages qui portent l'histoire, la mémoire, les rêves de notre peuple. Chaque coup de pinceau est un acte de résistance et d'affirmation.",
      en: "My portraits are mirrors and windows. They reflect our reality while opening onto infinite possibilities. I paint faces that carry the history, memory, dreams of our people. Each brushstroke is an acte of resistance and affirmation.",
    },
    works: 25,
    location: "Dakar, Sénégal",
    yearStarted: 2007,
    gallery: [
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
      "/placeholder.svg?height=800&width=600",
    ],
  },
]

interface PageProps {
  params: Promise<{ id: string }>
}

export default function ArtistPage({ params }: PageProps) {
  const resolvedParams = use(params)
  const [language, setLanguage] = useState<"fr" | "en">("fr")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const artist = artists.find((a) => a.id === Number.parseInt(resolvedParams.id))

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "fr" ? "en" : "fr"))
  }

  if (!artist) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--color-sand)" }}>
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold mb-4" style={{ color: "var(--color-charcoal)" }}>
            {language === "fr" ? "Artiste non trouvé" : "Artist not found"}
          </h1>
          <Link href="/">
            <Button style={{ backgroundColor: "var(--color-terracotta)", color: "white" }}>
              {language === "fr" ? "Retour à l'accueil" : "Back to home"}
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--color-sand)" }}>
      <Navbar language={language} onLanguageToggle={toggleLanguage} />

      {/* Hero Section */}
      <section className="pt-32 pb-16 pattern-overlay">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-8 group">
            <ArrowLeft
              size={20}
              style={{ color: "var(--color-terracotta)" }}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span style={{ color: "var(--color-terracotta)" }} className="font-medium">
              {language === "fr" ? "Retour aux artistes" : "Back to artists"}
            </span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Artist Image */}
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
              <img src={artist.image || "/placeholder.svg"} alt={artist.name} className="w-full h-full object-cover" />
            </div>

            {/* Artist Info */}
            <div className="space-y-6">
              <div>
                <div
                  className="inline-block px-4 py-2 rounded-full mb-4"
                  style={{ backgroundColor: "rgba(212, 118, 74, 0.1)", borderColor: "rgba(212, 118, 74, 0.3)" }}
                >
                  <span
                    className="text-sm font-medium uppercase tracking-wide"
                    style={{ color: "var(--color-terracotta)" }}
                  >
                    {artist.category}
                  </span>
                </div>
                <h1
                  className="font-serif text-5xl sm:text-6xl font-bold mb-4 text-balance"
                  style={{ color: "var(--color-charcoal)" }}
                >
                  {artist.name}
                </h1>
              </div>

              <div className="flex flex-wrap gap-6 text-sm" style={{ color: "var(--color-earth)" }}>
                <div className="flex items-center gap-2">
                  <MapPin size={18} style={{ color: "var(--color-terracotta)" }} />
                  <span>{artist.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={18} style={{ color: "var(--color-terracotta)" }} />
                  <span>
                    {language === "fr" ? "Depuis" : "Since"} {artist.yearStarted}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Palette size={18} style={{ color: "var(--color-terracotta)" }} />
                  <span>
                    {artist.works} {language === "fr" ? "œuvres" : "works"}
                  </span>
                </div>
              </div>

              <p className="text-lg leading-relaxed text-pretty" style={{ color: "var(--color-charcoal)" }}>
                {artist.fullBio[language]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Artistic Journey */}
      <section className="py-16" style={{ backgroundColor: "white" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold mb-8 text-center" style={{ color: "var(--color-terracotta)" }}>
            {language === "fr" ? "Démarche Artistique" : "Artistic Journey"}
          </h2>
          <blockquote
            className="text-xl leading-relaxed italic text-center text-pretty"
            style={{ color: "var(--color-earth)" }}
          >
            "{artist.artisticJourney[language]}"
          </blockquote>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold mb-12 text-center" style={{ color: "var(--color-charcoal)" }}>
            {language === "fr" ? "Galerie d'Œuvres" : "Works Gallery"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artist.gallery.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-[3/4] rounded-lg overflow-hidden shadow-lg cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`${artist.name} - ${language === "fr" ? "Œuvre" : "Work"} ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                  <ZoomIn
                    size={48}
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-6xl max-h-[90vh]">
            <img
              src={selectedImage || "/placeholder.svg"}
              alt="Enlarged artwork"
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>
      )}

      <Footer language={language} />
    </div>
  )
}
