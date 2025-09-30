"use client"

import { Suspense } from "react"
import { ChatbotInterface } from "@/components/chatbot-interface"

function ChatbotContent() {
  return <ChatbotInterface />
}

export default function ChatbotPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ChatbotContent />
    </Suspense>
  )
}
