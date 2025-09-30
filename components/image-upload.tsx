"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
import { Upload, X, ImageIcon, Check } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

interface ImageUploadProps {
  onImageUpload: (imageData: string) => void
  onClose: () => void
}

export function ImageUpload({ onImageUpload, onClose }: ImageUploadProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { t } = useLanguage()

  const handleFileSelect = useCallback((file: File) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setSelectedImage(result)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        handleFileSelect(file)
      }
    },
    [handleFileSelect],
  )

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setDragActive(false)

      const file = e.dataTransfer.files?.[0]
      if (file) {
        handleFileSelect(file)
      }
    },
    [handleFileSelect],
  )

  const confirmUpload = useCallback(() => {
    if (selectedImage) {
      onImageUpload(selectedImage)
      onClose()
    }
  }, [selectedImage, onImageUpload, onClose])

  const resetSelection = useCallback(() => {
    setSelectedImage(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }, [])

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-leaf-green">{t.upload.title}</h2>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {!selectedImage ? (
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive
                  ? "border-leaf-green bg-leaf-green/5"
                  : "border-muted-foreground/25 hover:border-leaf-green/50"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <ImageIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">{t.upload.dragDrop}</h3>
              <p className="text-muted-foreground mb-4">{t.upload.supportedFormats}</p>
              <Button
                onClick={() => fileInputRef.current?.click()}
                className="bg-leaf-green hover:bg-crop-green text-white"
              >
                <Upload className="h-4 w-4 mr-2" />
                {t.upload.selectFile}
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInputChange}
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative bg-black rounded-lg overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <img
                  src={selectedImage || "/placeholder.svg"}
                  alt="Selected"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex justify-center gap-4">
                <Button
                  onClick={resetSelection}
                  variant="outline"
                  className="border-leaf-green text-leaf-green hover:bg-leaf-green hover:text-white bg-transparent"
                >
                  <X className="h-4 w-4 mr-2" />
                  {t.upload.remove}
                </Button>
                <Button onClick={confirmUpload} className="bg-leaf-green hover:bg-crop-green text-white">
                  <Check className="h-4 w-4 mr-2" />
                  {t.upload.confirm}
                </Button>
              </div>
            </div>
          )}

          <p className="text-xs text-muted-foreground text-center mt-4">{t.upload.instruction}</p>
        </CardContent>
      </Card>
    </div>
  )
}
