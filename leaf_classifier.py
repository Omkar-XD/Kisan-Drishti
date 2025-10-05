import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image
import os
import json

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Load binary plant classifier model
def load_leaf_classifier():
    model = models.resnet18(pretrained=True)
    model.fc = nn.Linear(model.fc.in_features, 2)  # Binary classifier
    model.load_state_dict(torch.load("binary_plant.pth", map_location=DEVICE))
    model = model.to(DEVICE)
    model.eval()
    return model

# Transform for plant classification
plant_transform = transforms.Compose([
    transforms.Resize(128),
    transforms.CenterCrop(128),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])

def is_leaf(image_path: str) -> dict:
    """
    Check if the image is a plant/leaf or not using binary classifier
    
    Returns:
        dict: {
            "is_leaf": bool,
            "confidence": float,
            "status": "success" or "error",
            "error": str (if status is error)
        }
    """
    try:
        # Check if image file exists
        if not os.path.exists(image_path):
            return {"is_leaf": False, "confidence": 0.0, "status": "error", "error": "Image file not found"}
        
        # Load and preprocess image
        image = Image.open(image_path).convert("RGB")
        input_tensor = plant_transform(image).unsqueeze(0).to(DEVICE)
        
        # Load model and predict
        model = load_leaf_classifier()
        
        with torch.no_grad():
            outputs = model(input_tensor)
            probabilities = torch.nn.functional.softmax(outputs, dim=1)[0]
            confidence, predicted_class = torch.max(probabilities, 0)
            
            # Class 0 = 'leaf', Class 1 = 'nonleaf'
            is_leaf_result = predicted_class.item() == 0
            confidence_score = float(confidence.item())
        
        return {
            "is_leaf": is_leaf_result,
            "confidence": confidence_score,
            "status": "success"
        }
        
    except Exception as e:
        return {
            "is_leaf": False,
            "confidence": 0.0,
            "status": "error",
            "error": f"Leaf classification failed: {str(e)}"
        }

if __name__ == "__main__":
    import sys
    if len(sys.argv) != 2:
        print(json.dumps({"error": "Usage: python leaf_classifier.py <image_path>", "status": "error"}))
        sys.exit(1)
    
    image_path = sys.argv[1]
    result = is_leaf(image_path)
    print(json.dumps(result))
