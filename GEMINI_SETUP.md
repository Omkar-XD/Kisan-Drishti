# Gemini AI Setup Guide

This guide will help you set up Google Gemini AI integration for your plant disease prediction system.

## Prerequisites

1. Google account
2. Access to Google AI Studio

## Step 1: Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

## Step 2: Configure Environment Variables

Create a `.env.local` file in your project root with the following content:

```bash
# Google Gemini AI API Key
GEMINI_API_KEY=AIzaSyBXdz4OVCHt_98QNyuXXbjnAYDSm9haGp4
```

Replace `your_actual_api_key_here` with the API key you obtained from Google AI Studio.

## Step 3: Verify Installation

The required package has been installed:
- `@google/generative-ai` - Google's Generative AI SDK

## Step 4: Test the Integration

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Upload or capture a plant image through the chatbot interface

3. The system will now:
   - Run your ML model to predict the disease
   - Use Gemini AI to generate detailed agricultural advice
   - Display both the prediction and AI-generated solution

## Features

The integrated system now provides:

- **ML Disease Prediction**: Your trained model identifies plant diseases
- **AI Agricultural Consultant**: Gemini AI provides detailed solutions including:
  - Immediate treatment steps
  - Recommended fertilizers/nutrients
  - Pesticide recommendations
  - Prevention strategies
  - Care tips for recovery
  - Follow-up questions for better diagnosis

## Troubleshooting

### Common Issues

1. **API Key Not Found**
   - Ensure `.env.local` file exists in project root
   - Verify the API key is correctly set
   - Restart your development server after adding the environment variable

2. **Gemini API Errors**
   - Check your API key is valid and active
   - Ensure you have sufficient quota
   - Check Google AI Studio for any service status issues

3. **Python Script Errors**
   - Verify `predict_disease.py` is in the project root
   - Ensure `best_model.pth` exists and is accessible
   - Check that the training dataset path is correct

## Security Notes

- Never commit your `.env.local` file to version control
- Keep your API keys secure and rotate them regularly
- Monitor your API usage to avoid unexpected charges

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify all environment variables are set correctly
3. Test the Python script independently with `python test_prediction.py`
