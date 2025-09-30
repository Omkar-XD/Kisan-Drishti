"use client"

import { Logo } from "./logo"
import { useLanguage } from "@/contexts/language-context"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react"

const footerLinks = {
  quickLinks: [
    { name: "Home", href: "#home" },
    { name: "Plant Scanner", href: "#hero" },
    { name: "Disease Library", href: "#library" },
    { name: "Agricultural News", href: "#news" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
  services: [
    { name: "Disease Detection", href: "#hero" },
    { name: "Crop Guidance", href: "/chatbot" },
    { name: "Weather Updates", href: "#news" },
    { name: "Expert Consultation", href: "#contact" },
    { name: "Farming Tips", href: "#library" },
  ],
  support: [
    { name: "Help Center", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "User Guide", href: "#" },
    { name: "Technical Support", href: "#contact" },
    { name: "Feedback", href: "#contact" },
  ],
}

export function Footer() {
  const { t } = useLanguage()

  const scrollToSection = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href)
      if (element) element.scrollIntoView({ behavior: "smooth" })
    } else {
      window.location.href = href
    }
  }

  return (
    <footer className="w-full bg-gray-900 text-gray-300 text-sm border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Logo + Description */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="mb-3">
              <Logo className="text-gray-100 w-24 h-auto" />
            </div>
            <p className="text-gray-400 leading-relaxed mb-3 text-xs max-w-sm">
              {t.footer.description ||
                "Empowering farmers with AI-powered plant disease detection and expert agricultural guidance through multilingual support."}
            </p>

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center gap-2">
                <Mail className="h-3 w-3 text-gray-500" />
                <span className="text-gray-400">support@kisandrishti.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3 w-3 text-gray-500" />
                <span className="text-gray-400">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3 w-3 text-gray-500" />
                <span className="text-gray-400">Pune, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold text-gray-200 mb-2">{t.footer.quickLinks || "Quick Links"}</h3>
            <ul className="space-y-1">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-gray-200 transition-colors duration-200 text-xs block"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold text-gray-200 mb-2">Services</h3>
            <ul className="space-y-1">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-gray-200 transition-colors duration-200 text-xs block"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xs font-semibold text-gray-200 mb-2">{t.footer.support || "Support"}</h3>
            <ul className="space-y-1">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-gray-200 transition-colors duration-200 text-xs block"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="border-t border-gray-700 mt-4 pt-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Social Media */}
            <div className="flex items-center gap-2">
              <span className="text-gray-300 text-xs font-medium">Follow Us:</span>
              <div className="flex items-center gap-2">
                {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="text-gray-500 hover:text-gray-300 transition-colors duration-200">
                    <Icon className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>

            {/* Copyright */}
            <div className="text-center sm:text-right">
              <p className="text-gray-400 text-xs">
                {t.footer.copyright || `© ${new Date().getFullYear()} Kisan Drishti. All rights reserved.`}
              </p>
              <p className="text-gray-500 text-[10px] mt-0.5">Made with ❤ for Indian Farmers</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
