"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Send, ArrowLeft, Bot, User, Camera, Upload, Mic, MicOff, ChevronDown } from "lucide-react"
import { Logo } from "./logo"
import { useAuth } from "@/contexts/auth-context"
import { useLanguage } from "@/contexts/language-context"
import { CameraCapture } from "./camera-capture"
import { ImageUpload } from "./image-upload"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { getSpeechToTextService } from "@/lib/speech-to-text"
import { predictDisease, formatDiseasePrediction, type DiseasePrediction } from "@/lib/disease-prediction"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
  image?: string
}

export function ChatbotInterface() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { user } = useAuth()
  const { t, language, setLanguage } = useLanguage()
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const [showUpload, setShowUpload] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null)
  const [isTranscribing, setIsTranscribing] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const renderBotText = (text: string) => {
    // Basic markdown: bold ** **, italics * *, bullet/numbered lists, and paragraphs
    const blocks = text.split(/\r?\n\s*\r?\n/) // split on blank lines

    const renderInline = (input: string): React.ReactNode[] => {
      const nodes: React.ReactNode[] = []
      let remaining = input
      const boldRegex = /\*\*([^*]+)\*\*/
      const italicRegex = /\*([^*]+)\*/
      // Process bold first, then italics inside remaining text chunks
      while (remaining.length) {
        const boldMatch = remaining.match(boldRegex)
        const italicMatch = remaining.match(italicRegex)
        const pick = () => {
          if (!boldMatch) return italicMatch
          if (!italicMatch) return boldMatch
          return boldMatch.index! <= italicMatch.index! ? boldMatch : italicMatch
        }
        const m = pick()
        if (!m) {
          nodes.push(remaining)
          break
        }
        if (m.index! > 0) {
          nodes.push(remaining.slice(0, m.index))
        }
        const isBold = m[0].startsWith("**")
        const content = m[1]
        nodes.push(isBold ? <strong key={`b-${nodes.length}`}>{content}</strong> : <em key={`i-${nodes.length}`}>{content}</em>)
        remaining = remaining.slice(m.index! + m[0].length)
      }
      return nodes
    }

    const elements: React.ReactNode[] = []
    blocks.forEach((block, bIdx) => {
      const lines = block.split(/\r?\n/).filter(l => l.length > 0)
      if (lines.length === 0) return

      // Numbered list
      if (lines.every(l => /^\d+\.\s+/.test(l))) {
        elements.push(
          <ol key={`ol-${bIdx}`} className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
            {lines.map((l, i) => (
              <li key={`oli-${bIdx}-${i}`}>{renderInline(l.replace(/^\d+\.\s+/, ""))}</li>
            ))}
          </ol>
        )
        return
      }

      // Bullet list
      if (lines.every(l => /^[-•]\s+/.test(l))) {
        elements.push(
          <ul key={`ul-${bIdx}`} className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {lines.map((l, i) => (
              <li key={`uli-${bIdx}-${i}`}>{renderInline(l.replace(/^[-•]\s+/, ""))}</li>
            ))}
          </ul>
        )
        return
      }

      // Heading if short and ends with ':' or starts with emoji cue
      if (lines.length === 1 && (/[:：]\s*$/.test(lines[0]) || /^(🔍|🤖|🌿|❌)/.test(lines[0]))) {
        elements.push(
          <div key={`h-${bIdx}`} className="font-semibold text-foreground">
            {renderInline(lines[0].replace(/[:：]\s*$/, ":"))}
          </div>
        )
        return
      }

      // Paragraph
      elements.push(
        <p key={`p-${bIdx}`} className="text-sm leading-6 text-muted-foreground whitespace-pre-wrap">
          {renderInline(lines.join(" "))}
        </p>
      )
    })

    return <div className="space-y-3">{elements}</div>
  }

  // Determine chatbot type and name
  const chatbotType = searchParams.get("type") || "general"
  const cropType = searchParams.get("crop")

  const getChatbotName = () => {
    if (cropType) {
      return `${cropType.charAt(0).toUpperCase() + cropType.slice(1)} ${t.chatbot.specialist}`
    }
    return t.chatbot.assistant
  }

  const chatbotName = getChatbotName()

  const languageOptions = [
    { code: "en", name: "English", nativeName: "English" },
    { code: "hi", name: "Hindi", nativeName: "हिंदी" },
    { code: "mr", name: "Marathi", nativeName: "मराठी" },
  ]

  const getCurrentLanguageName = () => {
    const currentLang = languageOptions.find((lang) => lang.code === language)
    return currentLang?.nativeName || "English"
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          sampleRate: 48000,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
        },
      })

      // Use webm format for better compatibility with Google Speech API
      const options = {
        mimeType: "audio/webm;codecs=opus",
      }

      const recorder = new MediaRecorder(stream, options)
      const audioChunks: BlobPart[] = []

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunks.push(event.data)
        }
      }

      recorder.onstop = async () => {
        const audioBlob = new Blob(audioChunks, { type: "audio/webm;codecs=opus" })
        await handleVoiceMessage(audioBlob)
        stream.getTracks().forEach((track) => track.stop())
      }

      recorder.start()
      setMediaRecorder(recorder)
      setIsRecording(true)
    } catch (error) {
      console.error("Error accessing microphone:", error)
      alert("Unable to access microphone. Please check permissions and try again.")
    }
  }

  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop()
      setIsRecording(false)
      setMediaRecorder(null)
    }
  }

  const handleVoiceMessage = async (audioBlob: Blob) => {
    setIsTranscribing(true)

    try {
      const speechService = getSpeechToTextService()

      const transcription = await speechService.transcribeAudio(audioBlob, language)

      if (!transcription.trim()) {
        throw new Error("No speech detected. Please try speaking more clearly.")
      }

      const userMessage: Message = {
        id: Date.now().toString(),
        text: `🎤 ${transcription}`,
        sender: "user",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, userMessage])
      setIsTyping(true)

      // Generate bot response using the actual transcribed text
      setTimeout(() => {
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: generateBotResponse(transcription, cropType),
          sender: "bot",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botResponse])
        setIsTyping(false)
      }, 1500)
    } catch (error) {
      console.error("Voice transcription error:", error)

      // Show error message to user
      const errorMessage: Message = {
        id: Date.now().toString(),
        text: `❌ ${error instanceof Error ? error.message : "Failed to process voice message. Please try again."}`,
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsTranscribing(false)
    }
  }

  // Load chat history and auto-analyze if coming from home (sessionStorage image)
  useEffect(() => {
    // Seed messages from history if available
    let initialMessages: Message[] = []
    const savedHistory = user
      ? localStorage.getItem(`kisan-drishti-chat-history-${user.uid}`)
      : null

    if (savedHistory) {
      const parsedHistory = JSON.parse(savedHistory).map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }))
      initialMessages = parsedHistory
    } else {
      // Show welcome only when there is no history
      const welcomeMessage: Message = {
        id: "welcome",
        text: cropType ? t.chatbot.cropWelcome.replace("{crop}", cropType) : t.chatbot.generalWelcome,
        sender: "bot",
        timestamp: new Date(),
      }
      initialMessages.push(welcomeMessage)
    }

    // Read potential image handed off from home page buttons
    const capturedImage = sessionStorage.getItem("capturedImage")
    const uploadedImage = sessionStorage.getItem("uploadedImage")

    // If there's an image, add it as a user message and provide analysis
    if (capturedImage || uploadedImage) {
      const imageData = capturedImage || uploadedImage
      const userImageMessage: Message = {
        id: "user-image",
        text: capturedImage ? "I captured this image of my plant:" : "I uploaded this image of my plant:",
        sender: "user",
        timestamp: new Date(),
        image: imageData || undefined,
      }
      initialMessages.push(userImageMessage)

      // Add loading message for analysis
      const loadingMessage: Message = {
        id: `loading-${Date.now()}`,
        text: "🔍 Analyzing your plant image... This may take a few moments.",
        sender: "bot",
        timestamp: new Date(),
      }
      initialMessages.push(loadingMessage)

      // Clear the session storage
      sessionStorage.removeItem("capturedImage")
      sessionStorage.removeItem("uploadedImage")
      
      // Perform async analysis after component mounts
      setTimeout(async () => {
        try {
          const prediction = await predictDisease(imageData!, language)
          const formattedText = formatDiseasePrediction(prediction)
          
          const analysisMessage: Message = {
            id: "analysis-result",
            text: formattedText,
            sender: "bot",
            timestamp: new Date(),
          }
          
          setMessages((prev) => 
            prev.map(msg => 
              msg.id === loadingMessage.id ? analysisMessage : msg
            )
          )
        } catch (error) {
          console.error('Analysis error:', error)
          const errorMessage: Message = {
            id: "analysis-error",
            text: "❌ Sorry, I encountered an error while analyzing your image. Please try again or describe what you see in the plant.",
            sender: "bot",
            timestamp: new Date(),
          }
          
          setMessages((prev) => 
            prev.map(msg => 
              msg.id === loadingMessage.id ? errorMessage : msg
            )
          )
        }
      }, 100)
    }

    setMessages(initialMessages)
  }, [cropType, user, t])

  // Save chat history when messages change (only if user is logged in)
  useEffect(() => {
    if (user && messages.length > 0) {
      localStorage.setItem(`kisan-drishti-chat-history-${user.uid}`, JSON.stringify(messages))
    }
  }, [messages, user])

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate bot response (replace with actual AI integration later)
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputMessage, cropType),
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleImageCapture = async (imageData: string) => {
    const userImageMessage: Message = {
      id: Date.now().toString(),
      text: "I captured this image:",
      sender: "user",
      timestamp: new Date(),
      image: imageData,
    }

    setMessages((prev) => [...prev, userImageMessage])

    // Add loading message
    const loadingMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: "🔍 Analyzing your plant image... This may take a few moments.",
      sender: "bot",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, loadingMessage])

    try {
      // Call the disease prediction API
      const prediction = await predictDisease(imageData, language)
      
      // Replace loading message with actual analysis
      const analysisMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: formatDiseasePrediction(prediction),
        sender: "bot",
        timestamp: new Date(),
      }
      
      setMessages((prev) => 
        prev.map(msg => 
          msg.id === loadingMessage.id ? analysisMessage : msg
        )
      )
    } catch (error) {
      // Replace loading message with error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "❌ Sorry, I encountered an error while analyzing your image. Please try again or describe what you see in the plant.",
        sender: "bot",
        timestamp: new Date(),
      }
      
      setMessages((prev) => 
        prev.map(msg => 
          msg.id === loadingMessage.id ? errorMessage : msg
        )
      )
    }
  }

  const handleImageUpload = async (imageData: string) => {
    console.log('🔄 handleImageUpload called with image data length:', imageData.length)
    
    const userImageMessage: Message = {
      id: Date.now().toString(),
      text: "I uploaded this image:",
      sender: "user",
      timestamp: new Date(),
      image: imageData,
    }

    setMessages((prev) => [...prev, userImageMessage])

    // Add loading message
    const loadingMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: "🔍 Analyzing your plant image... This may take a few moments.",
      sender: "bot",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, loadingMessage])

    try {
      console.log('🔄 Starting prediction for uploaded image...')
      // Call the disease prediction API
      const prediction = await predictDisease(imageData, language)
      console.log('📊 Prediction result:', prediction)
      
      // Replace loading message with actual analysis
      const analysisMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: formatDiseasePrediction(prediction),
        sender: "bot",
        timestamp: new Date(),
      }
      
      console.log('💬 Analysis message created:', analysisMessage)
      
      setMessages((prev) => {
        console.log('🔄 Replacing loading message with analysis...')
        const updated = prev.map(msg => 
          msg.id === loadingMessage.id ? analysisMessage : msg
        )
        console.log('✅ Messages updated:', updated.length, 'messages')
        return updated
      })
    } catch (error) {
      console.error('❌ Error in handleImageUpload:', error)
      // Replace loading message with error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "❌ Sorry, I encountered an error while analyzing your image. Please try again or describe what you see in the plant.",
        sender: "bot",
        timestamp: new Date(),
      }
      
      setMessages((prev) => 
        prev.map(msg => 
          msg.id === loadingMessage.id ? errorMessage : msg
        )
      )
    }
  }

  const generateBotResponse = (userInput: string, crop?: string | null): string => {
    const input = userInput.toLowerCase()

    if (crop) {
      if (input.includes("disease") || input.includes("problem")) {
        return t.chatbot.diseaseResponse.replace("{crop}", crop || "")
      }
      if (input.includes("fertilizer") || input.includes("nutrition")) {
        return t.chatbot.fertilizerResponse.replace("{crop}", crop || "")
      }
    }

    if (input.includes("hello") || input.includes("hi") || input.includes("namaste")) {
      return t.chatbot.greeting
    }

    if (input.includes("disease") || input.includes("sick") || input.includes("problem")) {
      return t.chatbot.diseaseHelp
    }

    if (input.includes("fertilizer") || input.includes("nutrition")) {
      return t.chatbot.fertilizerHelp
    }

    if (input.includes("pest") || input.includes("insect")) {
      return t.chatbot.pestHelp
    }

    return t.chatbot.defaultResponse
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      <div className="min-h-screen bg-background flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-border p-4 shadow-sm">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.back()}
                className="text-leaf-green hover:bg-leaf-green/10"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t.chatbot.back}
              </Button>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-leaf-green/10 rounded-full">
                  <Bot className="h-6 w-6 text-leaf-green" />
                </div>
                <div>
                  <h1 className="font-bold text-leaf-green">{chatbotName}</h1>
                  <p className="text-sm text-muted-foreground">{t.chatbot.online}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-leaf-green text-leaf-green hover:bg-leaf-green/10 bg-transparent"
                  >
                    {getCurrentLanguageName()}
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {languageOptions.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={language === lang.code ? "bg-leaf-green/10 text-leaf-green" : ""}
                    >
                      {lang.nativeName}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <Logo className="h-6" />
            </div>
          </div>
        </header>

        {/* Chat History Notice */}
        {!user && (
          <div className="bg-golden-yellow/10 border-b border-golden-yellow/20 p-3">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-sm text-golden-yellow font-medium">{t.chatbot.signInNotice}</p>
            </div>
          </div>
        )}

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 bg-muted/20">
          <div className="max-w-4xl mx-auto space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
              >
                <div
                  className={`max-w-xs sm:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl ${
                    message.sender === "user"
                      ? "bg-leaf-green text-white rounded-br-sm"
                      : "bg-white text-foreground border border-border rounded-bl-sm shadow-sm"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {message.sender === "bot" && <Bot className="h-4 w-4 text-leaf-green mt-1 flex-shrink-0" />}
                    {message.sender === "user" && <User className="h-4 w-4 text-white/80 mt-1 flex-shrink-0" />}
                    <div className="flex-1">
                      {message.image && (
                        <img
                          src={message.image || "/placeholder.svg"}
                          alt="Shared image"
                          className="w-full max-w-sm rounded-lg mb-2"
                        />
                      )}
                      {message.sender === "bot" ? (
                        renderBotText(message.text)
                      ) : (
                        <div className="text-sm leading-relaxed whitespace-pre-line">{message.text}</div>
                      )}
                      <p
                        className={`text-xs mt-2 ${
                          message.sender === "user" ? "text-white/70" : "text-muted-foreground"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-white text-foreground border border-border rounded-2xl rounded-bl-sm shadow-sm px-4 py-3 max-w-xs">
                  <div className="flex items-center gap-2">
                    <Bot className="h-4 w-4 text-leaf-green" />
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-leaf-green rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-leaf-green rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <div
                        className="w-2 h-2 bg-leaf-green rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {isTranscribing && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-blue-50 text-blue-700 border border-blue-200 rounded-2xl rounded-bl-sm shadow-sm px-4 py-3 max-w-xs">
                  <div className="flex items-center gap-2">
                    <Mic className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">Processing voice...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-border p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2">
              <Button
                onClick={() => setShowCamera(true)}
                variant="outline"
                size="sm"
                className="border-leaf-green text-leaf-green hover:bg-leaf-green hover:text-white"
              >
                <Camera className="h-4 w-4" />
              </Button>
              <Button
                onClick={() => setShowUpload(true)}
                variant="outline"
                size="sm"
                className="border-leaf-green text-leaf-green hover:bg-leaf-green hover:text-white"
              >
                <Upload className="h-4 w-4" />
              </Button>
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t.chatbot.placeholder}
                className="flex-1 border-leaf-green/30 focus:border-leaf-green"
                disabled={isTyping || isTranscribing}
              />
              <Button
                onClick={isRecording ? stopRecording : startRecording}
                variant="outline"
                size="sm"
                className={`border-leaf-green ${
                  isRecording
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "text-leaf-green hover:bg-leaf-green hover:text-white"
                } ${isTranscribing ? "opacity-50 cursor-not-allowed" : ""}`}
                disabled={isTyping || isTranscribing}
                title={
                  isTranscribing ? "Processing voice..." : isRecording ? "Stop recording" : "Start voice recording"
                }
              >
                {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </Button>
              <Button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping || isTranscribing}
                className="bg-leaf-green hover:bg-crop-green text-white px-4 py-2"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              {t.chatbot.enterToSend} • {user ? t.chatbot.historySaved : t.chatbot.signInToSave}
            </p>
          </div>
        </div>
      </div>

      {/* Camera and Upload Modals */}
      {showCamera && <CameraCapture onImageCapture={handleImageCapture} onClose={() => setShowCamera(false)} />}

      {showUpload && <ImageUpload onImageUpload={handleImageUpload} onClose={() => setShowUpload(false)} />}
    </>
  )
}
