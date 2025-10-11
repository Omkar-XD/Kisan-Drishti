"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Upload } from "lucide-react"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/contexts/language-context"
import { ImageUpload } from "./image-upload"

export function HeroSection() {
  const router = useRouter()
  const { t } = useLanguage()
  const [showUpload, setShowUpload] = useState(false)

  const handleUpload = () => {
    setShowUpload(true)
  }

  // Compress a base64 data URL to a reasonable size for sessionStorage transfer
  const compressDataUrl = async (dataUrl: string, maxDim = 1024, quality = 0.75): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement("canvas")
        let { width, height } = img

        if (width > height && width > maxDim) {
          height = Math.round((height * maxDim) / width)
          width = maxDim
        } else if (height >= width && height > maxDim) {
          width = Math.round((width * maxDim) / height)
          height = maxDim
        }

        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext("2d")
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height)
          const compressed = canvas.toDataURL("image/jpeg", quality)
          resolve(compressed)
        } else {
          // Fallback to original if context isn't available
          resolve(dataUrl)
        }
      }
      img.onerror = () => resolve(dataUrl)
      img.src = dataUrl
    })
  }

  const handleImageUpload = async (imageData: string) => {
    try {
      const compressed = await compressDataUrl(imageData)
      sessionStorage.setItem("uploadedImage", compressed)
    } catch {
      sessionStorage.setItem("uploadedImage", imageData)
    }
    router.push("/chatbot?type=upload")
  }

  return (
    <>
      <section
        id="hero"
        className="relative min-h-[60vh] md:min-h-[65vh] lg:min-h-[70vh] py-12 flex items-center justify-center overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/disease-detected-illustration.png"
            alt="Farmer scanning leaf, disease detected"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="animate-fade-in">
            {/* Title with sunlight gradient */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-lime-200 via-yellow-100 to-white bg-clip-text text-transparent drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)] mb-4">
              {t.hero.title}
            </h1>

            {/* Subtitle in soft pale color */}
            <p className="text-lg sm:text-xl text-lime-100 mb-8 max-w-2xl mx-auto drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)]">
              {t.hero.subtitle}
            </p>

            {/* Single Primary Action */}
            <div className="flex justify-center items-center">
              <Button
                onClick={handleUpload}
                size="lg"
                className="bg-leaf-green hover:bg-crop-green text-white px-8 py-4 text-lg font-semibold hover-glow flex items-center gap-3 min-w-[220px] shadow-lg shadow-green-900/40"
              >
                <Upload className="h-6 w-6" />
                {t.hero.uploadImage}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {showUpload && (
        <ImageUpload
          onImageUpload={handleImageUpload}
          onClose={() => setShowUpload(false)}
        />
      )}
    </>
  )
}
