"use client"

import { useState, useRef, useCallback } from "react"
import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
import { Camera, X, RotateCcw, Check } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

interface CameraCaptureProps {
  onImageCapture: (imageData: string) => void
  onClose: () => void
}

export function CameraCapture({ onImageCapture, onClose }: CameraCaptureProps) {
  const [isStreaming, setIsStreaming] = useState(false)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const { t } = useLanguage()

  const startCamera = useCallback(async () => {
    try {
      setError(null)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment", // Use back camera on mobile
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
        setIsStreaming(true)
      }
    } catch (err) {
      setError(t.camera.accessError)
      console.error("Camera access error:", err)
    }
  }, [t.camera.accessError])

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setIsStreaming(false)
  }, [])

  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      const context = canvas.getContext("2d")

      if (context) {
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        context.drawImage(video, 0, 0)

        const imageData = canvas.toDataURL("image/jpeg", 0.8)
        setCapturedImage(imageData)
        stopCamera()
      }
    }
  }, [stopCamera])

  const retakePhoto = useCallback(() => {
    setCapturedImage(null)
    startCamera()
  }, [startCamera])

  const confirmPhoto = useCallback(() => {
    if (capturedImage) {
      onImageCapture(capturedImage)
      onClose()
    }
  }, [capturedImage, onImageCapture, onClose])

  const handleClose = useCallback(() => {
    stopCamera()
    onClose()
  }, [stopCamera, onClose])

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-leaf-green">{t.camera.title}</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <div className="relative bg-black rounded-lg overflow-hidden mb-4" style={{ aspectRatio: "16/9" }}>
            {!isStreaming && !capturedImage && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Button onClick={startCamera} className="bg-leaf-green hover:bg-crop-green text-white">
                  <Camera className="h-4 w-4 mr-2" />
                  {t.camera.startCamera}
                </Button>
              </div>
            )}

            {isStreaming && <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />}

            {capturedImage && (
              <img src={capturedImage || "/placeholder.svg"} alt="Captured" className="w-full h-full object-cover" />
            )}

            <canvas ref={canvasRef} className="hidden" />
          </div>

          <div className="flex justify-center gap-4">
            {isStreaming && (
              <Button onClick={capturePhoto} className="bg-leaf-green hover:bg-crop-green text-white px-8">
                <Camera className="h-4 w-4 mr-2" />
                {t.camera.capture}
              </Button>
            )}

            {capturedImage && (
              <>
                <Button
                  onClick={retakePhoto}
                  variant="outline"
                  className="border-leaf-green text-leaf-green hover:bg-leaf-green hover:text-white bg-transparent"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  {t.camera.retake}
                </Button>
                <Button onClick={confirmPhoto} className="bg-leaf-green hover:bg-crop-green text-white">
                  <Check className="h-4 w-4 mr-2" />
                  {t.camera.confirm}
                </Button>
              </>
            )}
          </div>

          <p className="text-xs text-muted-foreground text-center mt-4">{t.camera.instruction}</p>
        </CardContent>
      </Card>
    </div>
  )
}
