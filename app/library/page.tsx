"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface LibraryItem {
  id: string
  title: string
  image: string
  shortDescription: string
  fullDescription: string
  symptoms: string[]
  treatment: string[]
  prevention: string[]
  category: string
}

const libraryItems: LibraryItem[] = [
  {
    id: "tomato-leaf-blight",
    title: "Tomato Leaf Blight",
    image: "/tomato-plant-with-diseased-leaves.jpg",
    shortDescription: "Learn about early and late blight in tomato plants, symptoms, and treatment methods.",
    fullDescription:
      "Tomato blight is one of the most common and destructive diseases affecting tomato plants. It comes in two main forms: early blight (Alternaria solani) and late blight (Phytophthora infestans). Both can cause significant yield losses if not managed properly.",
    symptoms: [
      "Dark brown spots with concentric rings on leaves",
      "Yellowing and wilting of lower leaves",
      "Black lesions on stems and fruit",
      "Rapid spread during humid conditions",
    ],
    treatment: [
      "Apply copper-based fungicides",
      "Remove affected plant parts immediately",
      "Improve air circulation around plants",
      "Use resistant tomato varieties",
    ],
    prevention: [
      "Rotate crops annually",
      "Avoid overhead watering",
      "Maintain proper plant spacing",
      "Apply mulch to prevent soil splash",
    ],
    category: "Disease",
  },
  {
    id: "rice-blast-disease",
    title: "Rice Blast Disease",
    image: "/rice-plant-with-blast-disease-symptoms.jpg",
    shortDescription: "Comprehensive guide on rice blast disease identification and management strategies.",
    fullDescription:
      "Rice blast, caused by the fungus Magnaporthe oryzae, is one of the most serious diseases of rice worldwide. It can affect all parts of the rice plant and can cause significant yield losses.",
    symptoms: [
      "Diamond-shaped lesions on leaves",
      "Gray-white centers with dark brown borders",
      "Neck rot causing panicle breakage",
      "Reduced grain filling and quality",
    ],
    treatment: [
      "Apply systemic fungicides like tricyclazole",
      "Use resistant rice varieties",
      "Adjust nitrogen fertilization",
      "Implement field sanitation practices",
    ],
    prevention: [
      "Use certified disease-free seeds",
      "Maintain proper water management",
      "Avoid excessive nitrogen application",
      "Practice crop rotation with non-host crops",
    ],
    category: "Disease",
  },
  {
    id: "wheat-rust-prevention",
    title: "Wheat Rust Prevention",
    image: "/wheat-plant-with-rust-disease.jpg",
    shortDescription: "Understanding wheat rust diseases and effective prevention techniques for farmers.",
    fullDescription:
      "Wheat rust diseases, including stem rust, leaf rust, and stripe rust, are caused by fungal pathogens that can devastate wheat crops. These diseases are favored by specific weather conditions and can spread rapidly.",
    symptoms: [
      "Orange to reddish-brown pustules on leaves and stems",
      "Yellow stripes on leaves (stripe rust)",
      "Premature leaf death and reduced photosynthesis",
      "Weakened stems leading to lodging",
    ],
    treatment: [
      "Apply fungicides at early disease stages",
      "Use rust-resistant wheat varieties",
      "Monitor weather conditions for disease forecasting",
      "Implement integrated disease management",
    ],
    prevention: [
      "Plant resistant varieties adapted to local conditions",
      "Avoid early planting in rust-prone areas",
      "Remove volunteer wheat plants",
      "Practice crop rotation and field sanitation",
    ],
    category: "Disease",
  },
  {
    id: "cotton-bollworm-control",
    title: "Cotton Bollworm Control",
    image: "/cotton-plant-with-bollworm-damage.jpg",
    shortDescription: "Integrated pest management strategies for controlling cotton bollworm infestations.",
    fullDescription:
      "Cotton bollworm (Helicoverpa armigera) is a major pest of cotton that can cause significant economic losses. The larvae feed on cotton bolls, flowers, and leaves, reducing both yield and fiber quality.",
    symptoms: [
      "Holes in cotton bolls and squares",
      "Larvae feeding inside bolls",
      "Damaged flowers and young leaves",
      "Reduced boll development and fiber quality",
    ],
    treatment: [
      "Use Bt cotton varieties",
      "Apply targeted insecticides when threshold is reached",
      "Release natural enemies like Trichogramma",
      "Use pheromone traps for monitoring",
    ],
    prevention: [
      "Plant Bt cotton varieties",
      "Maintain refuge areas with non-Bt cotton",
      "Practice crop rotation with non-host crops",
      "Encourage beneficial insects through habitat management",
    ],
    category: "Pest",
  },
  {
    id: "mango-anthracnose",
    title: "Mango Anthracnose",
    image: "/mango-fruit-with-anthracnose-disease.jpg",
    shortDescription: "Identification and treatment of anthracnose disease in mango trees and fruits.",
    fullDescription:
      "Mango anthracnose, caused by Colletotrichum gloeosporioides, is a serious fungal disease that affects mango trees, causing significant losses in fruit quality and yield, especially during humid conditions.",
    symptoms: [
      "Dark, sunken lesions on fruits",
      "Black spots on leaves and twigs",
      "Premature fruit drop",
      "Poor fruit quality and storage life",
    ],
    treatment: [
      "Apply copper-based fungicides",
      "Use systemic fungicides during flowering",
      "Prune affected branches",
      "Improve orchard sanitation",
    ],
    prevention: [
      "Plant resistant mango varieties",
      "Ensure proper drainage in orchards",
      "Avoid overhead irrigation",
      "Practice regular pruning for air circulation",
    ],
    category: "Disease",
  },
  {
    id: "potato-late-blight",
    title: "Potato Late Blight",
    image: "/potato-plant-with-late-blight-symptoms.jpg",
    shortDescription: "Managing late blight in potato crops through proper cultural practices.",
    fullDescription:
      "Potato late blight, caused by Phytophthora infestans, is a devastating disease that can destroy entire potato crops within days under favorable conditions. It was responsible for the Irish Potato Famine.",
    symptoms: [
      "Water-soaked lesions on leaves",
      "White fungal growth on leaf undersides",
      "Brown rot on tubers",
      "Rapid plant death in humid conditions",
    ],
    treatment: [
      "Apply preventive fungicides",
      "Remove infected plant debris",
      "Harvest tubers in dry conditions",
      "Store tubers properly to prevent rot",
    ],
    prevention: [
      "Use certified disease-free seed potatoes",
      "Plant resistant varieties",
      "Avoid overhead irrigation",
      "Practice crop rotation with non-solanaceous crops",
    ],
    category: "Disease",
  },
  {
    id: "integrated-pest-management",
    title: "Integrated Pest Management",
    image: "/integrated-pest-management-in-agriculture.jpg",
    shortDescription: "Comprehensive approach to pest control using biological, cultural, and chemical methods.",
    fullDescription:
      "Integrated Pest Management (IPM) is a sustainable approach to managing pests that combines biological, cultural, physical, and chemical tools in a way that minimizes economic, health, and environmental risks.",
    symptoms: [
      "Various pest damage symptoms",
      "Economic threshold levels reached",
      "Beneficial insect populations declining",
      "Pesticide resistance development",
    ],
    treatment: [
      "Use biological control agents",
      "Apply selective pesticides only when necessary",
      "Implement cultural control practices",
      "Monitor pest populations regularly",
    ],
    prevention: [
      "Maintain biodiversity in agricultural systems",
      "Use resistant crop varieties",
      "Practice crop rotation and intercropping",
      "Preserve natural enemy habitats",
    ],
    category: "Management",
  },
  {
    id: "soil-health-management",
    title: "Soil Health Management",
    image: "/healthy-soil-with-organic-matter.jpg",
    shortDescription: "Maintaining soil fertility and health through sustainable agricultural practices.",
    fullDescription:
      "Soil health is fundamental to sustainable agriculture. Healthy soils support plant growth, regulate water flow, filter pollutants, and store carbon, making them essential for productive and resilient farming systems.",
    symptoms: [
      "Poor crop growth and yellowing",
      "Soil compaction and poor drainage",
      "Low organic matter content",
      "Reduced water infiltration",
    ],
    treatment: [
      "Add organic matter through compost",
      "Use cover crops to improve soil structure",
      "Apply appropriate fertilizers based on soil tests",
      "Implement reduced tillage practices",
    ],
    prevention: [
      "Regular soil testing and monitoring",
      "Maintain continuous soil cover",
      "Practice diverse crop rotations",
      "Minimize soil disturbance",
    ],
    category: "Management",
  },
  {
    id: "water-management",
    title: "Efficient Water Management",
    image: "/drip-irrigation-system-in-farm.jpg",
    shortDescription: "Water conservation techniques and efficient irrigation methods for sustainable farming.",
    fullDescription:
      "Efficient water management is crucial for sustainable agriculture, especially in water-scarce regions. Proper irrigation techniques can significantly improve water use efficiency while maintaining crop productivity.",
    symptoms: ["Water stress in crops", "Uneven crop growth", "High water bills and waste", "Soil salinity issues"],
    treatment: [
      "Install drip irrigation systems",
      "Use mulching to reduce evaporation",
      "Implement precision irrigation scheduling",
      "Adopt drought-tolerant crop varieties",
    ],
    prevention: [
      "Regular maintenance of irrigation systems",
      "Soil moisture monitoring",
      "Proper drainage system installation",
      "Rainwater harvesting and storage",
    ],
    category: "Management",
  },
  {
    id: "organic-farming-practices",
    title: "Organic Farming Practices",
    image: "/organic-farming-with-natural-fertilizers.jpg",
    shortDescription: "Sustainable organic farming methods for healthy crop production without synthetic chemicals.",
    fullDescription:
      "Organic farming is an agricultural system that relies on ecological processes, biodiversity, and cycles adapted to local conditions, rather than the use of synthetic inputs with adverse effects.",
    symptoms: [
      "Soil degradation from chemical use",
      "Pest resistance to synthetic pesticides",
      "Environmental pollution concerns",
      "Consumer demand for organic products",
    ],
    treatment: [
      "Use organic fertilizers and compost",
      "Implement biological pest control",
      "Practice crop rotation and intercropping",
      "Maintain soil health through natural methods",
    ],
    prevention: [
      "Build healthy soil ecosystem",
      "Encourage beneficial insects and microorganisms",
      "Use companion planting strategies",
      "Maintain farm biodiversity",
    ],
    category: "Management",
  },
]

export default function LibraryPage() {
  const router = useRouter()
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-16">
        {/* Header */}
        <section className="py-12 bg-field-gradient">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-6">
              <Button variant="ghost" onClick={() => router.back()} className="text-white hover:bg-white/20">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </div>
            <div className="text-center text-white">
              <h1 className="text-4xl font-bold mb-4">Knowledge Library</h1>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Comprehensive resources on plant diseases, pest management, and sustainable farming practices
              </p>
            </div>
          </div>
        </section>

        {/* Library Items */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {libraryItems.map((item, index) => (
                <Card
                  key={item.id}
                  className="hover-glow animate-slide-up cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => setSelectedItem(item)}
                >
                  <CardContent className="p-0">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-leaf-green bg-leaf-green/10 px-2 py-1 rounded">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-3">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.shortDescription}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modal */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-leaf-green">{selectedItem?.title}</DialogTitle>
          </DialogHeader>

          {selectedItem && (
            <div className="space-y-6">
              <img
                src={selectedItem.image || "/placeholder.svg"}
                alt={selectedItem.title}
                className="w-full h-64 object-cover rounded-lg"
              />

              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{selectedItem.fullDescription}</p>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold text-leaf-green mb-3">Symptoms</h4>
                    <ul className="space-y-2">
                      {selectedItem.symptoms.map((symptom, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-leaf-green rounded-full mt-2 flex-shrink-0" />
                          {symptom}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-crop-green mb-3">Treatment</h4>
                    <ul className="space-y-2">
                      {selectedItem.treatment.map((treatment, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-crop-green rounded-full mt-2 flex-shrink-0" />
                          {treatment}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-golden-yellow mb-3">Prevention</h4>
                    <ul className="space-y-2">
                      {selectedItem.prevention.map((prevention, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-golden-yellow rounded-full mt-2 flex-shrink-0" />
                          {prevention}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
