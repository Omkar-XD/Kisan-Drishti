"use client"

import { Card, CardContent } from "./ui/card"
import { useLanguage } from "@/contexts/language-context"

const teamMembers = [
  {
    name: "Dr. Rajesh Kumar",
    role: "Agricultural Scientist & Co-Founder",
    image: "/placeholder.svg?height=300&width=300",
    description:
      "With over 15 years of experience in plant pathology, Dr. Kumar leads our research team in developing AI solutions for crop disease detection.",
  },
  {
    name: "Priya Sharma",
    role: "AI/ML Engineer & Co-Founder",
    image: "/placeholder.svg?height=300&width=300",
    description:
      "Priya specializes in computer vision and machine learning, bringing cutting-edge AI technology to solve real-world farming challenges.",
  },
  {
    name: "Amit Patel",
    role: "Product Manager",
    image: "/placeholder.svg?height=300&width=300",
    description:
      "Amit ensures our platform meets the real needs of farmers by bridging the gap between technology and practical farming solutions.",
  },
  {
    name: "Sunita Devi",
    role: "Community Outreach Lead",
    image: "/placeholder.svg?height=300&width=300",
    description:
      "Sunita works directly with farming communities to understand their challenges and ensure our solutions are accessible to all farmers.",
  },
]

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="about" className="relative py-20 bg-muted/30">
      {/* Subtle gradient background for modern look */}
      <div className="absolute inset-0 bg-gradient-to-b from-leaf-green/5 via-transparent to-leaf-green/5 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-leaf-green mb-4">{t.about.title}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t.about.subtitle}</p>
        </div>

        <div className="space-y-16">
          {teamMembers.map((member, index) => (
            <Card
              key={member.name}
              className={`hover-glow animate-slide-up shadow-lg border border-muted/20 bg-white/70 backdrop-blur-md ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-0 flex flex-col lg:flex-row items-center">
                {/* Image */}
                <div className="w-full lg:w-1/2">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-80 lg:h-96 object-cover rounded-t-lg lg:rounded-l-lg lg:rounded-tr-none"
                  />
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 p-8 lg:p-12">
                  <h3 className="text-2xl font-bold text-leaf-green mb-2">{member.name}</h3>
                  <p className="text-lg text-golden-yellow font-semibold mb-4">{member.role}</p>
                  <p className="text-muted-foreground leading-relaxed">{member.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
