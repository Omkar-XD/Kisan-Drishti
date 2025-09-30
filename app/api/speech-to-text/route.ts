import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GOOGLE_CLOUD_API_KEY

    if (!apiKey) {
      return NextResponse.json({ error: "Google Cloud API key not configured" }, { status: 500 })
    }

    const formData = await request.formData()
    const audioFile = formData.get("audio") as File
    const language = (formData.get("language") as string) || "en"

    if (!audioFile) {
      return NextResponse.json({ error: "No audio file provided" }, { status: 400 })
    }

    // Convert language codes to Google Speech API language codes
    const getGoogleLanguageCode = (lang: string): string => {
      const languageMap: { [key: string]: string } = {
        en: "en-US",
        hi: "hi-IN",
        mr: "mr-IN",
      }
      return languageMap[lang] || "en-US"
    }

    // Convert audio file to base64
    const arrayBuffer = await audioFile.arrayBuffer()
    const audioBase64 = Buffer.from(arrayBuffer).toString("base64")

    // Prepare the request payload for Google Speech-to-Text API
    const requestBody = {
      config: {
        encoding: "WEBM_OPUS",
        sampleRateHertz: 48000,
        languageCode: getGoogleLanguageCode(language),
        enableAutomaticPunctuation: true,
        model: "latest_long",
      },
      audio: {
        content: audioBase64,
      },
    }

    // Make API request to Google Speech-to-Text
    const response = await fetch(`https://speech.googleapis.com/v1/speech:recognize?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Google Speech API error:", response.status, errorText)
      return NextResponse.json({ error: `Speech-to-Text API error: ${response.status}` }, { status: response.status })
    }

    const result = await response.json()

    // Extract transcription from response
    if (result.results && result.results.length > 0) {
      const transcript = result.results[0].alternatives[0].transcript
      return NextResponse.json({ transcript: transcript.trim() })
    } else {
      return NextResponse.json({ error: "No transcription results found" }, { status: 400 })
    }
  } catch (error) {
    console.error("Speech-to-Text processing error:", error)
    return NextResponse.json({ error: "Failed to process audio" }, { status: 500 })
  }
}
