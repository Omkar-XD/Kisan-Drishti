// Google Speech-to-Text API integration - Client-side service
export interface SpeechToTextConfig {
  language: string
  encoding: string
  sampleRateHertz: number
}

export class SpeechToTextService {
  private apiEndpoint = "/api/speech-to-text"

  // Main method to convert speech to text using server-side API
  async transcribeAudio(audioBlob: Blob, language = "en"): Promise<string> {
    try {
      // Create FormData to send audio file and language
      const formData = new FormData()
      formData.append("audio", audioBlob, "audio.webm")
      formData.append("language", language)

      // Make request to our API endpoint
      const response = await fetch(this.apiEndpoint, {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || `API error: ${response.status}`)
      }

      const result = await response.json()

      if (!result.transcript) {
        throw new Error("No transcription received from server")
      }

      return result.transcript
    } catch (error) {
      console.error("Speech-to-Text error:", error)
      if (error instanceof Error) {
        throw error
      }
      throw new Error("Failed to transcribe audio. Please try again.")
    }
  }

  // Method to check if the service is properly configured
  isConfigured(): boolean {
    // Since we're using server-side API, we assume it's configured
    // The actual check happens on the server
    return true
  }
}

// Create singleton instance
let speechToTextService: SpeechToTextService | null = null

export function getSpeechToTextService(): SpeechToTextService {
  if (!speechToTextService) {
    speechToTextService = new SpeechToTextService()
  }
  return speechToTextService
}
