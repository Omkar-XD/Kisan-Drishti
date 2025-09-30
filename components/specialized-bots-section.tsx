"use client"

import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button"
import { MessageCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"

const crops = [
  { name: "Tomato", image: "/fresh-red-tomatoes.jpg", color: "bg-red-500" },
  { name: "Mango", image: "/ripe-yellow-mangoes.jpg", color: "bg-yellow-500" },
  { name: "Rice", image: "/green-rice-plants-in-field.jpg", color: "bg-green-600" },
  { name: "Wheat", image: "/golden-wheat-stalks.jpg", color: "bg-amber-600" },
  { name: "Cotton", image: "/white-cotton-bolls.jpg", color: "bg-gray-200" },
  { name: "Sugarcane", image: "/tall-sugarcane-plants.jpg", color: "bg-green-500" },
  { name: "Potato", image: "/brown-potatoes.jpg", color: "bg-amber-700" },
  { name: "Onion", image: "/purple-onions.jpg", color: "bg-purple-600" },
]

export function SpecializedBotsSection() {
  const router = useRouter()
  const { t } = useLanguage()

  const handleCropChat = (cropName: string) => {
    router.push(`/chatbot?crop=${cropName.toLowerCase()}`)
  }

  return (
    <section
      id="specialized-bots"
      className="py-20 bg-field-gradient relative overflow-hidden"
    >
      {/* Decorative gradient overlay for modern look */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
            {t.bots.title}
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto drop-shadow-md">
            {t.bots.subtitle}
          </p>
        </div>

        {/* Crop Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {crops.map((crop, index) => (
            <Card
              key={crop.name}
              className={`hover-glow animate-slide-up border-none bg-white/10 backdrop-blur-sm shadow-lg rounded-2xl overflow-hidden`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center flex flex-col items-center">
                {/* Image */}
                <div className="mb-4 w-full">
                  <img
                    src={crop.image || "/placeholder.svg"}
                    alt={crop.name}
                    className="w-full h-32 object-cover rounded-xl shadow-md"
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-4 drop-shadow-sm">
                  {crop.name}
                </h3>

                {/* Chat Button */}
                <Button
                  onClick={() => handleCropChat(crop.name)}
                  className="w-full bg-crop-green hover:bg-leaf-green text-white font-semibold rounded-xl shadow-md shadow-green-900/30 transition-all duration-200"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  {t.bots.chat}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
