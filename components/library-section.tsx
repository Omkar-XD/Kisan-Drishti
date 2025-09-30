"use client"

import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button"
import { ExternalLink } from "lucide-react"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"

const libraryItems = [
  {
    title: "Tomato Leaf Blight",
    image: "/tomato-plant-with-diseased-leaves.jpg",
    description:
      "Learn about early and late blight in tomato plants, symptoms, and treatment methods.",
  },
  {
    title: "Rice Blast Disease",
    image: "/rice-plant-with-blast-disease-symptoms.jpg",
    description:
      "Comprehensive guide on rice blast disease identification and management strategies.",
  },
  {
    title: "Wheat Rust Prevention",
    image: "/wheat-plant-with-rust-disease.jpg",
    description:
      "Understanding wheat rust diseases and effective prevention techniques for farmers.",
  },
  {
    title: "Cotton Bollworm Control",
    image: "/cotton-plant-with-bollworm-damage.jpg",
    description:
      "Integrated pest management strategies for controlling cotton bollworm infestations.",
  },
  {
    title: "Mango Anthracnose",
    image: "/mango-fruit-with-anthracnose-disease.jpg",
    description:
      "Identification and treatment of anthracnose disease in mango trees and fruits.",
  },
  {
    title: "Potato Late Blight",
    image: "/potato-plant-with-late-blight-symptoms.jpg",
    description:
      "Managing late blight in potato crops through proper cultural practices.",
  },
]

export function LibrarySection() {
  const router = useRouter()
  const { t } = useLanguage()

  return (
    <section
      id="library"
      className="py-20 bg-gradient-to-b from-lime-50 via-white to-green-50 relative overflow-hidden"
    >
      {/* Decorative background shapes */}
      <div className="absolute inset-0 bg-[url('/leaf-pattern.svg')] opacity-5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-emerald-700 mb-4">
            {t.library.title}
          </h2>
          <p className="text-lg text-emerald-900/70 max-w-2xl mx-auto">
            {t.library.subtitle}
          </p>
        </div>

        {/* Library cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {libraryItems.map((item, index) => (
            <Card
              key={item.title}
              className="group overflow-hidden rounded-2xl shadow-md border border-emerald-100 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-48 object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-70 group-hover:opacity-90 transition-all" />
                {/* Title on image */}
                <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white drop-shadow-md">
                  {item.title}
                </h3>
              </div>
              <CardContent className="p-6">
                <p className="text-sm text-gray-700 leading-relaxed mb-4">
                  {item.description}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-emerald-700 border-emerald-300 hover:bg-emerald-600 hover:text-white transition-colors"
                  onClick={() => router.push(`/library/${item.title.toLowerCase().replace(/\s+/g, "-")}`)}
                >
                 <ExternalLink className="h-4 w-4 mr-2" />
                     Read More

                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View all button */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 shadow-lg"
            onClick={() => router.push("/library")}
          >
            <ExternalLink className="h-5 w-5 mr-2" />
            {t.library.viewFull}
          </Button>
        </div>
      </div>
    </section>
  )
}
