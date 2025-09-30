# API Setup Guide for Kisan Drishti

This guide will help you set up all the necessary API keys for the Kisan Drishti application.

## Required APIs

### 1. Gemini AI API (Required)
- **Purpose**: Powers the multilingual chatbot responses
- **Get API Key**: https://makersuite.google.com/app/apikey
- **Environment Variable**: `GEMINI_API_KEY`
- **Cost**: Free tier available

### 2. Google Cloud Speech-to-Text API (Required)
- **Purpose**: Converts voice input to text in multiple languages
- **Get API Key**: https://console.cloud.google.com/apis/credentials
- **Environment Variable**: `GOOGLE_CLOUD_API_KEY`
- **Setup Steps**:
  1. Create a Google Cloud Project
  2. Enable Speech-to-Text API
  3. Create credentials (API Key)
  4. Restrict the API key to Speech-to-Text API only

### 3. Firebase (Required)
- **Purpose**: User authentication and data storage
- **Get Config**: https://console.firebase.google.com/
- **Setup Steps**:
  1. Create a Firebase project
  2. Enable Authentication (Email/Password)
  3. Enable Firestore Database
  4. Get configuration from Project Settings

### 4. News API (Required)
- **Purpose**: Fetch agricultural news and updates
- **Get API Key**: https://newsapi.org/account
- **Environment Variable**: `NEWS_API_KEY`
- **Cost**: Free tier available (500 requests/day)

## Optional APIs

### 5. OpenWeatherMap API
- **Purpose**: Weather information for farmers
- **Get API Key**: https://openweathermap.org/api
- **Environment Variable**: `OPENWEATHER_API_KEY`

### 6. Google Translate API
- **Purpose**: Additional translation support
- **Get API Key**: https://console.cloud.google.com/apis/credentials
- **Environment Variable**: `GOOGLE_TRANSLATE_API_KEY`

## Setup Instructions

1. Copy `.env.example` to `.env.local`
2. Fill in your API keys in `.env.local`
3. Never commit `.env.local` to version control
4. For production deployment, add environment variables to your hosting platform

## Security Notes

- Keep all API keys secure and never expose them in client-side code
- Use environment variables for all sensitive data
- Regularly rotate your API keys
- Set up API key restrictions where possible
