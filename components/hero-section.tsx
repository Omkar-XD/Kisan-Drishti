"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Camera, Upload } from "lucide-react"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { CameraCapture } from "./camera-capture"
import { ImageUpload } from "./image-upload"

export function HeroSection() {
  const router = useRouter()
  const { t } = useLanguage()
  const [showCamera, setShowCamera] = useState(false)
  const [showUpload, setShowUpload] = useState(false)

  const handleScan = () => {
    setShowCamera(true)
  }

  const handleUpload = () => {
    setShowUpload(true)
  }

  const handleImageCapture = (imageData: string) => {
    sessionStorage.setItem("capturedImage", imageData)
    router.push("/chatbot?type=scan")
  }

  const handleImageUpload = (imageData: string) => {
    sessionStorage.setItem("uploadedImage", imageData)
    router.push("/chatbot?type=upload")
  }

  return (
    <>
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-green-leaves.png"
            alt="Fresh green leaves with sunlight"
            className="w-full h-full object-cover filter brightness-110 contrast-105 saturate-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="animate-fade-in">
            {/* Title with sunlight gradient */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-lime-200 via-yellow-100 to-white bg-clip-text text-transparent drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)] mb-6">
              {t.hero.title}
            </h1>

            {/* Subtitle in soft pale color */}
            <p className="text-xl sm:text-2xl text-lime-100 mb-12 max-w-2xl mx-auto drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)]">
              {t.hero.subtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={handleScan}
                size="lg"
                className="bg-leaf-green hover:bg-crop-green text-white px-8 py-4 text-lg font-semibold hover-glow flex items-center gap-3 min-w-[200px] shadow-lg shadow-green-900/40"
              >
                <Camera className="h-6 w-6" />
                {t.hero.scanPlant}
              </Button>

              <Button
                onClick={handleUpload}
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-leaf-green px-8 py-4 text-lg font-semibold hover-glow flex items-center gap-3 min-w-[200px] bg-transparent shadow-md shadow-white/30"
              >
                <Upload className="h-6 w-6" />
                {t.hero.uploadImage}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {showCamera && (
        <CameraCapture
          onImageCapture={handleImageCapture}
          onClose={() => setShowCamera(false)}
        />
      )}

      {showUpload && (
        <ImageUpload
          onImageUpload={handleImageUpload}
          onClose={() => setShowUpload(false)}
        />
      )}
    </>
  )
}
