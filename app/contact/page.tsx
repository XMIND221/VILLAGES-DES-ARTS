"use client"

import type React from "react"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function ContactPage() {
  const [language, setLanguage] = useState<"fr" | "en">("fr")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "fr" ? "en" : "fr"))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("[v0] Form submitted:", formData)
    alert(language === "fr" ? "Message envoyé avec succès!" : "Message sent successfully!")
  }

  const content = {
    fr: {
      title: "Contactez-nous",
      subtitle: "Nous serions ravis d'échanger avec vous",
      form: {
        name: "Nom complet",
        email: "Adresse email",
        subject: "Sujet",
        message: "Votre message",
        send: "Envoyer le message",
      },
      info: {
        title: "Informations de contact",
        address: "Près du Stade Léopold Sédar Senghor, Dakar, Sénégal",
        phone: "+221 33 XXX XX XX",
        email: "info@villagedesarts.sn",
      },
      reasons: {
        title: "Pourquoi nous contacter ?",
        items: [
          "Organiser une visite guidée",
          "Réserver un atelier ou un événement",
          "Collaborations et partenariats",
          "Demandes de presse et médias",
          "Acheter des œuvres d'art",
          "Questions générales",
        ],
      },
    },
    en: {
      title: "Contact Us",
      subtitle: "We would love to hear from you",
      form: {
        name: "Full name",
        email: "Email address",
        subject: "Subject",
        message: "Your message",
        send: "Send message",
      },
      info: {
        title: "Contact Information",
        address: "Near Stade Léopold Sédar Senghor, Dakar, Senegal",
        phone: "+221 33 XXX XX XX",
        email: "info@villagedesarts.sn",
      },
      reasons: {
        title: "Why contact us?",
        items: [
          "Organize a guided tour",
          "Book a workshop or event",
          "Collaborations and partnerships",
          "Press and media inquiries",
          "Purchase artworks",
          "General questions",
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

      {/* Main Content */}
      <section className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-charcoal)" }}>
                    {t.form.name}
                  </label>
                  <Input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-12"
                    style={{ borderColor: "rgba(200, 149, 94, 0.3)" }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-charcoal)" }}>
                    {t.form.email}
                  </label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full h-12"
                    style={{ borderColor: "rgba(200, 149, 94, 0.3)" }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-charcoal)" }}>
                    {t.form.subject}
                  </label>
                  <Input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full h-12"
                    style={{ borderColor: "rgba(200, 149, 94, 0.3)" }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-charcoal)" }}>
                    {t.form.message}
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-offset-2"
                    style={{
                      borderColor: "rgba(200, 149, 94, 0.3)",
                      color: "var(--color-charcoal)",
                    }}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base font-medium"
                  style={{ backgroundColor: "var(--color-terracotta)" }}
                >
                  <Send size={20} className="mr-2" />
                  {t.form.send}
                </Button>
              </form>
            </div>

            {/* Contact Info & Reasons */}
            <div className="space-y-8">
              {/* Contact Info */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="font-serif text-2xl font-bold mb-6" style={{ color: "var(--color-terracotta)" }}>
                  {t.info.title}
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin size={24} style={{ color: "var(--color-terracotta)" }} className="flex-shrink-0 mt-1" />
                    <p style={{ color: "var(--color-earth)" }}>{t.info.address}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone size={24} style={{ color: "var(--color-terracotta)" }} className="flex-shrink-0" />
                    <p style={{ color: "var(--color-earth)" }}>{t.info.phone}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail size={24} style={{ color: "var(--color-terracotta)" }} className="flex-shrink-0" />
                    <p style={{ color: "var(--color-earth)" }}>{t.info.email}</p>
                  </div>
                </div>
              </div>

              {/* Reasons to Contact */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="font-serif text-2xl font-bold mb-6" style={{ color: "var(--color-terracotta)" }}>
                  {t.reasons.title}
                </h2>
                <ul className="space-y-3">
                  {t.reasons.items.map((reason, index) => (
                    <li key={index} className="flex items-start gap-3" style={{ color: "var(--color-earth)" }}>
                      <span style={{ color: "var(--color-terracotta)" }}>•</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  )
}
