"use client"

import { Card, CardContent } from "./ui/card"
import { Camera, Globe, Sprout, Bot, CheckCircle, Cloud } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export function FeaturesSection() {
  const { t } = useLanguage()

  const features = [
    {
      icon: Camera,
      title: t.features.cameraTitle,
      description: t.features.cameraDesc,
    },
    {
      icon: Globe,
      title: t.features.multiLangTitle,
      description: t.features.multiLangDesc,
    },
    {
      icon: Sprout,
      title: t.features.farmingTitle,
      description: t.features.farmingDesc,
    },
    {
      icon: Bot,
      title: t.features.botsTitle,
      description: t.features.botsDesc,
    },
    {
      icon: CheckCircle,
      title: t.features.accuracyTitle,
      description: t.features.accuracyDesc,
    },
    {
      icon: Cloud,
      title: t.features.weatherTitle,
      description: t.features.weatherDesc,
    },
  ]

  return (
    <section id="features" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-leaf-green mb-4">{t.features.title}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t.features.subtitle}</p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="hover-glow animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="p-4 bg-leaf-green/10 rounded-full">
                    <feature.icon className="h-10 w-10 text-leaf-green" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
