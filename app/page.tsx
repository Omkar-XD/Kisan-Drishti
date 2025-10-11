import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { HowItWorks } from "@/components/how-it-works"
import { FeaturesSection } from "@/components/features-section"
import { SpecializedBotsSection } from "@/components/specialized-bots-section"
import { LibrarySection } from "@/components/library-section"
import { NewsSection } from "@/components/news-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <HowItWorks />
        <FeaturesSection />
        <SpecializedBotsSection />
        <LibrarySection />
        <NewsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
