"use client"

import { Instagram, MessageCircle, Youtube, Twitter } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

const socialLinks = [
  {
    name: "Instagram",
    icon: Instagram,
    href: "#",
    color: "hover:text-pink-500",
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    href: "#",
    color: "hover:text-green-500",
  },
  {
    name: "YouTube",
    icon: Youtube,
    href: "#",
    color: "hover:text-red-500",
  },
  {
    name: "Twitter",
    icon: Twitter,
    href: "#",
    color: "hover:text-blue-500",
  },
]

export function ContactSection() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center animate-fade-in">
          <h2 className="text-4xl font-bold text-leaf-green mb-4">{t.contact.title}</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">{t.contact.subtitle}</p>

          <div className="flex justify-center items-center gap-8">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className={`p-4 rounded-full bg-leaf-green text-white hover:bg-crop-green transition-all duration-300 hover:scale-110 ${social.color}`}
                aria-label={social.name}
              >
                <social.icon className="h-8 w-8" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
