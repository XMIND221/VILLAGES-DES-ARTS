"use client"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { MapPin, Clock, Calendar, Phone, Mail, Info } from "lucide-react"

export default function VisitPage() {
  const [language, setLanguage] = useState<"fr" | "en">("fr")

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "fr" ? "en" : "fr"))
  }

  const content = {
    fr: {
      title: "Visitez le Village des Arts",
      subtitle: "Plongez dans l'univers de la création contemporaine sénégalaise",
      location: {
        title: "Localisation",
        address: "Près du Stade Léopold Sédar Senghor",
        city: "Dakar, Sénégal",
        directions: "Accessible en taxi, bus ou voiture. Parking disponible sur place.",
      },
      hours: {
        title: "Horaires d'ouverture",
        weekdays: "Lundi - Vendredi : 9h00 - 18h00",
        saturday: "Samedi : 10h00 - 17h00",
        sunday: "Dimanche : Fermé",
        note: "Les horaires peuvent varier selon les ateliers individuels",
      },
      visit: {
        title: "Planifiez votre visite",
        free: "Entrée gratuite",
        guided: "Visites guidées disponibles sur réservation",
        events: "Événements et expositions réguliers",
        workshops: "Ateliers et rencontres avec les artistes",
      },
      contact: {
        title: "Nous contacter",
        phone: "+221 33 XXX XX XX",
        email: "info@villagedesarts.sn",
        social: "Suivez-nous sur les réseaux sociaux",
      },
      tips: {
        title: "Conseils pour votre visite",
        items: [
          "Prévoyez au moins 2 heures pour explorer tous les ateliers",
          "N'hésitez pas à discuter avec les artistes présents",
          "La photographie est autorisée, mais demandez la permission aux artistes",
          "Certaines œuvres sont disponibles à l'achat directement auprès des artistes",
          "Portez des chaussures confortables pour la visite",
        ],
      },
    },
    en: {
      title: "Visit Village des Arts",
      subtitle: "Immerse yourself in the world of contemporary Senegalese creation",
      location: {
        title: "Location",
        address: "Near Stade Léopold Sédar Senghor",
        city: "Dakar, Senegal",
        directions: "Accessible by taxi, bus or car. Parking available on site.",
      },
      hours: {
        title: "Opening Hours",
        weekdays: "Monday - Friday: 9:00 AM - 6:00 PM",
        saturday: "Saturday: 10:00 AM - 5:00 PM",
        sunday: "Sunday: Closed",
        note: "Hours may vary by individual studio",
      },
      visit: {
        title: "Plan Your Visit",
        free: "Free admission",
        guided: "Guided tours available by reservation",
        events: "Regular events and exhibitions",
        workshops: "Workshops and meetings with artists",
      },
      contact: {
        title: "Contact Us",
        phone: "+221 33 XXX XX XX",
        email: "info@villagedesarts.sn",
        social: "Follow us on social media",
      },
      tips: {
        title: "Visit Tips",
        items: [
          "Plan at least 2 hours to explore all the studios",
          "Don't hesitate to chat with the artists present",
          "Photography is allowed, but ask permission from artists",
          "Some works are available for purchase directly from artists",
          "Wear comfortable shoes for the visit",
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

      {/* Main Content Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Location */}
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(212, 118, 74, 0.1)" }}
                >
                  <MapPin size={24} style={{ color: "var(--color-terracotta)" }} />
                </div>
                <h2 className="font-serif text-2xl font-bold" style={{ color: "var(--color-charcoal)" }}>
                  {t.location.title}
                </h2>
              </div>
              <div className="space-y-2" style={{ color: "var(--color-earth)" }}>
                <p className="font-semibold">{t.location.address}</p>
                <p>{t.location.city}</p>
                <p className="text-sm mt-4">{t.location.directions}</p>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(212, 118, 74, 0.1)" }}
                >
                  <Clock size={24} style={{ color: "var(--color-terracotta)" }} />
                </div>
                <h2 className="font-serif text-2xl font-bold" style={{ color: "var(--color-charcoal)" }}>
                  {t.hours.title}
                </h2>
              </div>
              <div className="space-y-2" style={{ color: "var(--color-earth)" }}>
                <p>{t.hours.weekdays}</p>
                <p>{t.hours.saturday}</p>
                <p>{t.hours.sunday}</p>
                <p className="text-sm mt-4 italic">{t.hours.note}</p>
              </div>
            </div>

            {/* Visit Info */}
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(212, 118, 74, 0.1)" }}
                >
                  <Calendar size={24} style={{ color: "var(--color-terracotta)" }} />
                </div>
                <h2 className="font-serif text-2xl font-bold" style={{ color: "var(--color-charcoal)" }}>
                  {t.visit.title}
                </h2>
              </div>
              <ul className="space-y-3" style={{ color: "var(--color-earth)" }}>
                <li className="flex items-start gap-2">
                  <span style={{ color: "var(--color-terracotta)" }}>•</span>
                  <span>{t.visit.free}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: "var(--color-terracotta)" }}>•</span>
                  <span>{t.visit.guided}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: "var(--color-terracotta)" }}>•</span>
                  <span>{t.visit.events}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span style={{ color: "var(--color-terracotta)" }}>•</span>
                  <span>{t.visit.workshops}</span>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(212, 118, 74, 0.1)" }}
                >
                  <Phone size={24} style={{ color: "var(--color-terracotta)" }} />
                </div>
                <h2 className="font-serif text-2xl font-bold" style={{ color: "var(--color-charcoal)" }}>
                  {t.contact.title}
                </h2>
              </div>
              <div className="space-y-3" style={{ color: "var(--color-earth)" }}>
                <div className="flex items-center gap-2">
                  <Phone size={18} />
                  <span>{t.contact.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={18} />
                  <span>{t.contact.email}</span>
                </div>
                <p className="text-sm mt-4">{t.contact.social}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 sm:py-24" style={{ backgroundColor: "rgba(200, 149, 94, 0.1)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "rgba(212, 118, 74, 0.1)" }}
            >
              <Info size={24} style={{ color: "var(--color-terracotta)" }} />
            </div>
            <h2 className="font-serif text-3xl font-bold" style={{ color: "var(--color-charcoal)" }}>
              {t.tips.title}
            </h2>
          </div>
          <ul className="space-y-4">
            {t.tips.items.map((tip, index) => (
              <li key={index} className="flex items-start gap-3 text-lg" style={{ color: "var(--color-earth)" }}>
                <span className="font-bold" style={{ color: "var(--color-terracotta)" }}>
                  {index + 1}.
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer language={language} />
    </div>
  )
}
