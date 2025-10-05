export interface DiseasePrediction {
  primary_prediction: {
    class: string
    confidence: number
  }
  top_predictions: Array<{
    class: string
    confidence: number
  }>
  ai_solution?: string
  status: 'success' | 'error' | 'not_leaf'
  error?: string
  message?: string
  confidence?: number
}

export async function predictDisease(imageData: string, language?: string): Promise<DiseasePrediction> {
  try {
    // Convert base64 data URL to blob
    const response = await fetch(imageData)
    const blob = await response.blob()
    
    // Create form data
    const formData = new FormData()
    formData.append('image', blob, 'plant-image.jpg')
    if (language) {
      formData.append('language', language)
    }
    
    // Call the prediction API
    const apiResponse = await fetch('/api/predict-disease', {
      method: 'POST',
      body: formData,
    })
    
    if (!apiResponse.ok) {
      throw new Error(`API request failed: ${apiResponse.status} ${apiResponse.statusText}`)
    }
    
    const result = await apiResponse.json()
    
    if (result.status === 'error') {
      throw new Error(result.error || 'Unknown prediction error')
    }
    
    return result
  } catch (error) {
    console.error('Disease prediction error:', error)
    return {
      primary_prediction: {
        class: 'Unknown',
        confidence: 0
      },
      top_predictions: [],
      status: 'error',
      error: error instanceof Error ? error.message : 'Failed to predict disease'
    }
  }
}

export function formatDiseasePrediction(prediction: DiseasePrediction): string {
  if (prediction.status === 'error') {
    return `❌ Prediction Error: ${prediction.error}`
  }

  if (prediction.status === 'not_leaf') {
    return `🌿 Leaf Detection Results\n\n${prediction.message || 'The uploaded image does not appear to be a plant leaf.'}\n\n${prediction.ai_solution || 'Please upload a clear, well-lit image of a plant leaf for accurate disease analysis.'}`
  }

  const primary = prediction.primary_prediction
  const confidence = Math.round(primary.confidence * 100)

  let response = `🔍 Disease Analysis Results\n\n`
  response += `Primary Prediction: ${primary.class}\n`
  response += `Confidence: ${confidence}%\n\n`

  if (confidence < 70) {
    response += `⚠️ Note: Low confidence prediction. Please consider additional symptoms.\n\n`
  }

  response += `Top Predictions:\n`
  prediction.top_predictions.forEach((pred, index) => {
    const predConfidence = Math.round(pred.confidence * 100)
    response += `${index + 1}. ${pred.class} (${predConfidence}%)\n`
  })

  // Add AI solution if available
  if (prediction.ai_solution) {
    response += `\n🤖 AI Agricultural Consultant Analysis:\n\n`
    response += prediction.ai_solution
  } else {
    response += `\n💡 General Recommendations:\n`
    response += `- Take multiple photos from different angles for better accuracy\n`
    response += `- Describe any visible symptoms (spots, discoloration, wilting, etc.)\n`
    response += `- Consider environmental factors (weather, soil conditions, recent changes)\n`
  }

  return response
}
