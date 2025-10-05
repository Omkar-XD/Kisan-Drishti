import sys
import torch
import torch.nn as nn
from torchvision import transforms, models
from PIL import Image
from pathlib import Path
import json
import os

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# Load class labels from your dataset
train_dir = Path(r"S:\plant detection\MasterDataset\train")  # update path if needed
classes = sorted([d.name for d in train_dir.iterdir() if d.is_dir()])

# Load model
num_classes = len(classes)
model = models.efficientnet_b0(weights=None)
model.classifier[1] = nn.Linear(model.classifier[1].in_features, num_classes)
model.load_state_dict(torch.load("best_model.pth", map_location=DEVICE))
model.to(DEVICE)
model.eval()

# Transform for input image
transform = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406],
                         std=[0.229, 0.224, 0.225]),
])

def predict(image_path: str):
    try:
        # Check if image file exists
        if not os.path.exists(image_path):
            return {"error": "Image file not found"}
        
        # Load and preprocess image
        image = Image.open(image_path).convert("RGB")
        img_t = transform(image).unsqueeze(0).to(DEVICE)

        with torch.no_grad():
            outputs = model(img_t)
            probs = torch.nn.functional.softmax(outputs, dim=1)[0]
            conf, pred_class = torch.max(probs, 0)

        # Get top 3 predictions for better analysis
        top3_probs, top3_indices = torch.topk(probs, 3)
        
        predictions = []
        for i in range(3):
            predictions.append({
                "class": classes[top3_indices[i].item()],
                "confidence": float(top3_probs[i].item())
            })

        return {
            "primary_prediction": {
                "class": classes[pred_class.item()],
                "confidence": float(conf.item())
            },
            "top_predictions": predictions,
            "status": "success"
        }
    except Exception as e:
        return {"error": f"Prediction failed: {str(e)}", "status": "error"}

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(json.dumps({"error": "Usage: python predict_disease.py <image_path>", "status": "error"}))
        sys.exit(1)
    
    image_path = sys.argv[1]
    result = predict(image_path)
    print(json.dumps(result))
