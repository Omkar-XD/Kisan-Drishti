# Disease Prediction Integration

This document describes the integration of the ML model (`best_model.pth`) with the frontend for plant disease prediction.

## Overview

The integration allows users to upload or capture plant images through the frontend, which are then analyzed by the trained ML model to predict plant diseases.

## Architecture

```
Frontend (React/Next.js)
    ↓ (Image upload/capture)
API Route (/api/predict-disease)
    ↓ (Spawn Python process)
Python Script (predict_disease.py)
    ↓ (Load model & predict)
ML Model (best_model.pth)
    ↓ (Return predictions)
Frontend (Display results)
```

## Components

### 1. API Route (`app/api/predict-disease/route.ts`)
- Handles image uploads from the frontend
- Creates temporary files for the Python script
- Spawns Python process to run prediction
- Returns JSON response with predictions
- Cleans up temporary files

### 2. Python Script (`predict_disease.py`)
- Loads the trained EfficientNet model
- Preprocesses images for prediction
- Returns top 3 predictions with confidence scores
- Enhanced error handling and validation

### 3. Frontend Integration (`lib/disease-prediction.ts`)
- Utility functions for calling the prediction API
- Formats prediction results for display
- Handles errors gracefully

### 4. Chatbot Interface (`components/chatbot-interface.tsx`)
- Updated to call disease prediction API
- Shows loading states during analysis
- Displays formatted prediction results
- Handles both camera capture and file upload

## Usage Flow

1. **Image Capture/Upload**: User captures or uploads a plant image
2. **Loading State**: Frontend shows "Analyzing..." message
3. **API Call**: Image is sent to `/api/predict-disease` endpoint
4. **Python Processing**: Script loads model and predicts disease
5. **Results Display**: Formatted results are shown to user

## Features

- **Real-time Analysis**: Immediate disease prediction from images
- **Multiple Predictions**: Shows top 3 predictions with confidence scores
- **Error Handling**: Graceful handling of prediction failures
- **Loading States**: User feedback during processing
- **Confidence Indicators**: Visual indicators for prediction reliability

## Requirements

- Python 3.x with PyTorch, torchvision, PIL
- Node.js/Next.js environment
- Trained model file (`best_model.pth`)
- Training dataset directory for class labels

## Testing

Run the test script to verify the Python prediction functionality:

```bash
python test_prediction.py
```

## Error Handling

The system handles various error scenarios:
- Missing image files
- Model loading failures
- API communication errors
- Invalid image formats
- Low confidence predictions

## Future Enhancements

- Batch processing for multiple images
- Model versioning and updates
- Caching for repeated predictions
- Integration with plant care recommendations
- Historical prediction tracking
