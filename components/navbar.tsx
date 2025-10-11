"use client"

import { useState } from "react"
import { Logo } from "./logo"
import { Button } from "./ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { useAuth } from "@/contexts/auth-context"
import { useLanguage } from "@/contexts/language-context"
import { AuthModal } from "./auth-modal"
import { User, LogOut, Menu, X } from "lucide-react"

const navLinks = [
  { name: "home", href: "#home" },
  { name: "scanUpload", href: "#hero" },
  { name: "library", href: "#library" },
  { name: "news", href: "#news" },
  { name: "aboutUs", href: "#about" },
]

export function Navbar() {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, signOut } = useAuth()
  const { language, setLanguage, t } = useLanguage()

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  const handleAuthClick = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setShowAuthModal(true)
    setIsMobileMenuOpen(false)
  }

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error("Sign out error:", error)
    }
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-amber-100/80 to-white/80 backdrop-blur-sm shadow-sm border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Logo />

            {/* Navigation Links - Hidden on mobile */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="text-emerald-900 hover:text-amber-600 transition-colors duration-200 font-medium"
                >
                  {t.nav[link.name as keyof typeof t.nav]}
                </button>
              ))}
            </div>

            {/* Right side - Language and Auth - Desktop */}
            <div className="hidden md:flex items-center gap-4">
              {/* Language Selector */}
              <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-24 border-amber-200 text-emerald-900">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिंदी</SelectItem>
                  <SelectItem value="mr">मराठी</SelectItem>
                </SelectContent>
              </Select>

              {/* Auth Section */}
              {user ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-amber-600" />
                    <span className="text-emerald-900">{user.displayName}</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleSignOut} className="border-amber-200 text-emerald-900">
                    <LogOut className="h-4 w-4 mr-1" />
                    {t.nav.signOut}
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleAuthClick("login")} className="border-amber-200 text-emerald-900">
                    {t.nav.login}
                  </Button>
                  <Button
                    size="sm"
                    className="bg-amber-500 hover:bg-amber-600 text-emerald-950"
                    onClick={() => handleAuthClick("signup")}
                  >
                    {t.nav.signUp}
                  </Button>
                </div>
              )}
            </div>

            <div className="flex md:hidden items-center gap-2">
              {/* Mobile Language Selector */}
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">EN</SelectItem>
                  <SelectItem value="hi">हि</SelectItem>
                  <SelectItem value="mr">मर</SelectItem>
                </SelectContent>
              </Select>

              {/* Mobile Menu Button */}
              <Button variant="ghost" size="sm" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/90 backdrop-blur-sm border-t border-amber-200">
            <div className="px-4 py-4 space-y-4">
              {/* Mobile Navigation Links */}
              <div className="space-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className="block w-full text-left px-3 py-2 text-emerald-900 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-colors duration-200 font-medium"
                  >
                    {t.nav[link.name as keyof typeof t.nav]}
                  </button>
                ))}
              </div>

              {/* Mobile Auth Section */}
              <div className="border-t border-border pt-4">
                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 px-3 py-2">
                      <User className="h-4 w-4 text-amber-600" />
                      <span className="text-emerald-900 text-sm">{user.displayName}</span>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleSignOut} className="w-full bg-transparent border-amber-200 text-emerald-900">
                      <LogOut className="h-4 w-4 mr-2" />
                      {t.nav.signOut}
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" onClick={() => handleAuthClick("login")} className="w-full border-amber-200 text-emerald-900">
                      {t.nav.login}
                    </Button>
                    <Button
                      size="sm"
                      className="w-full bg-amber-500 hover:bg-amber-600 text-emerald-950"
                      onClick={() => handleAuthClick("signup")}
                    >
                      {t.nav.signUp}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  )
}
