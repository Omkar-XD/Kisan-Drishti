#!/usr/bin/env python3
"""
Test script to verify the disease prediction functionality
"""

import sys
import json
from predict_disease import predict

def test_prediction():
    """Test the prediction function with a sample image"""
    
    # You can replace this with an actual image path for testing
    test_image_path = "public/placeholder.jpg"  # Using a placeholder image
    
    print("Testing disease prediction...")
    print(f"Image path: {test_image_path}")
    
    try:
        result = predict(test_image_path)
        print("\nPrediction Result:")
        print(json.dumps(result, indent=2))
        
        if result.get("status") == "success":
            print("\n✅ Prediction successful!")
            primary = result["primary_prediction"]
            print(f"Primary prediction: {primary['class']} (confidence: {primary['confidence']:.2%})")
        else:
            print(f"\n❌ Prediction failed: {result.get('error', 'Unknown error')}")
            
    except Exception as e:
        print(f"\n❌ Test failed with exception: {e}")

if __name__ == "__main__":
    test_prediction()
