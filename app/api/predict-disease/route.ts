import { NextRequest, NextResponse } from 'next/server'
import { spawn } from 'child_process'
import { writeFileSync, unlinkSync } from 'fs'
import { join } from 'path'
import { tmpdir } from 'os'
import { GoogleGenerativeAI } from '@google/generative-ai'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const imageFile = formData.get('image') as File
    const language = (formData.get('language') as string) || 'en'
    
    if (!imageFile) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 })
    }

    // Convert File to Buffer
    const bytes = await imageFile.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Create a temporary file
    const tempFileName = `temp_image_${Date.now()}.jpg`
    const tempFilePath = join(tmpdir(), tempFileName)
    
    try {
      // Write the image to a temporary file
      writeFileSync(tempFilePath, buffer)

      // First, check if the image is a leaf using binary classifier
      const leafCheckProcess = spawn('python', ['leaf_classifier.py', tempFilePath], {
        cwd: process.cwd(),
        stdio: ['pipe', 'pipe', 'pipe']
      })

      let leafOutput = ''
      let leafErrorOutput = ''

      leafCheckProcess.stdout.on('data', (data) => {
        leafOutput += data.toString()
      })

      leafCheckProcess.stderr.on('data', (data) => {
        leafErrorOutput += data.toString()
      })

      // Wait for leaf classification to complete
      const leafResult = await new Promise((resolve, reject) => {
        leafCheckProcess.on('close', (code) => {
          if (code === 0) {
            try {
              const leafCheck = JSON.parse(leafOutput)
              resolve(leafCheck)
            } catch (parseError) {
              reject(new Error(`Failed to parse leaf classification output: ${leafOutput}`))
            }
          } else {
            reject(new Error(`Leaf classification failed with code ${code}: ${leafErrorOutput}`))
          }
        })
      })

      // If not a leaf, return early with appropriate message
      if (!leafResult.is_leaf) {
        return NextResponse.json({
          status: 'not_leaf',
          message: 'The uploaded image does not appear to be a plant leaf. Please upload a clear image of a plant leaf for disease analysis.',
          confidence: leafResult.confidence,
          ai_solution: `The image you uploaded doesn't appear to be a plant leaf (confidence: ${Math.round(leafResult.confidence * 100)}%). Please upload a clear, well-lit image of a plant leaf for accurate disease analysis.`
        })
      }

      // If it's a leaf, proceed with disease prediction
      const pythonProcess = spawn('python', ['predict_disease.py', tempFilePath], {
        cwd: process.cwd(),
        stdio: ['pipe', 'pipe', 'pipe']
      })

      let output = ''
      let errorOutput = ''

      pythonProcess.stdout.on('data', (data) => {
        output += data.toString()
      })

      pythonProcess.stderr.on('data', (data) => {
        errorOutput += data.toString()
      })

      // Wait for the process to complete
      const mlPrediction = await new Promise((resolve, reject) => {
        pythonProcess.on('close', (code) => {
          if (code === 0) {
            try {
              const prediction = JSON.parse(output)
              resolve(prediction)
            } catch (parseError) {
              reject(new Error(`Failed to parse prediction output: ${output}`))
            }
          } else {
            reject(new Error(`Python script failed with code ${code}: ${errorOutput}`))
          }
        })
      })

      // If ML prediction failed, return the error
      if (mlPrediction.status === 'error') {
        return NextResponse.json(mlPrediction)
      }

      // Initialize Gemini AI
      if (!process.env.GEMINI_API_KEY) {
        return NextResponse.json({
          ...mlPrediction,
          ai_solution: "AI consultation service is currently unavailable. Please contact support.",
          status: 'success'
        })
      }
      
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string)
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

      // Extract disease information from ML prediction
      const primaryDisease = mlPrediction.primary_prediction.class
      const confidence = mlPrediction.primary_prediction.confidence
      const topPredictions = mlPrediction.top_predictions

      // Create detailed prompt for Gemini
      const prompt = `
You are an expert agricultural consultant and plant health specialist. You act like a doctor for farmers.

You are given the following plant disease analysis:
- Primary Disease Detected: ${primaryDisease}
- Detection Confidence: ${(confidence * 100).toFixed(1)}%
- Top 3 Predictions: ${topPredictions.map((pred: any, index: number) => 
  `${index + 1}. ${pred.class} (${(pred.confidence * 100).toFixed(1)}%)`
).join(', ')}

Your responsibilities:
1. Clearly state the detected disease and confidence score
2. Provide a detailed but practical solution including:
   - Immediate treatment steps
   - Recommended fertilizers/nutrients
   - Pesticide recommendations (if needed)
   - Prevention strategies
   - Care tips for recovery
3. Ask 2-3 follow-up questions to help refine the diagnosis (e.g., soil type, recent weather, fertilizers used, symptoms timeline)
4. Suggest customized strategies based on the disease detected
5. Provide hope and encouragement to the farmer

Format your response in a friendly, supportive tone that a farmer can easily understand and follow.
IMPORTANT: Write the entire response in the following language code: ${language}. If ${language} is 'hi', write in Hindi; if 'mr', write in Marathi; if 'en', write in English.
      `

      // Generate solution with Gemini (do not fail the whole request if this errors)
      try {
        const result = await model.generateContent(prompt)
        const solution = result.response.text()

        // Return combined result
        return NextResponse.json({
          ...mlPrediction,
          ai_solution: solution,
          status: 'success'
        })
      } catch (aiError) {
        console.error('Gemini generation error:', aiError)
        // Fallback: return ML prediction with a helpful message
        return NextResponse.json({
          ...mlPrediction,
          ai_solution:
            'AI advisory is temporarily unavailable due to a network issue. Here are the model predictions above. Please try again in a moment.',
          status: 'success',
          ai_unavailable: true,
        })
      }

    } finally {
      // Clean up the temporary file
      try {
        unlinkSync(tempFilePath)
      } catch (cleanupError) {
        console.warn('Failed to clean up temporary file:', cleanupError)
      }
    }
  } catch (error) {
    console.error('Prediction error:', error)
    return NextResponse.json(
      { error: 'Failed to process image prediction' },
      { status: 500 }
    )
  }
}
