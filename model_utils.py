import os
import json
import torch
import torch.nn as nn
import torchvision
from torchvision import transforms
from PIL import Image

# 23 Target Classes from PlantVillage model training
RAW_CLASS_NAMES = [
    'Apple___Apple_scab',
    'Apple___Black_rot',
    'Apple___Cedar_apple_rust',
    'Apple___healthy',
    'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
    'Corn_(maize)___Common_rust_',
    'Corn_(maize)___Northern_Leaf_Blight',
    'Corn_(maize)___healthy',
    'Pepper__bell___Bacterial_spot',
    'Pepper__bell___healthy',
    'Potato___Early_blight',
    'Potato___Late_blight',
    'Potato___healthy',
    'Tomato_Bacterial_spot',
    'Tomato_Early_blight',
    'Tomato_Late_blight',
    'Tomato_Leaf_Mold',
    'Tomato_Septoria_leaf_spot',
    'Tomato_Spider_mites_Two_spotted_spider_mite',
    'Tomato__Target_Spot',
    'Tomato__Tomato_YellowLeaf__Curl_Virus',
    'Tomato__Tomato_mosaic_virus',
    'Tomato_healthy'
]


class PlantDiseaseClassifier(nn.Module):
    """ResNet18-based transfer learning classifier for plant diseases."""
    def __init__(self, num_classes: int = 23):
        super().__init__()
        self.base_model = torchvision.models.resnet18(weights=None)
        in_features = self.base_model.fc.in_features
        self.base_model.fc = nn.Linear(in_features, num_classes)

    def forward(self, x):
        return self.base_model(x)


def format_class_name(raw_name: str) -> str:
    """Format raw dataset class key into a clean, human-readable plant & disease name."""
    name = raw_name.replace("___", " - ").replace("__", " - ").replace("_", " ")
    name = name.replace("  ", " ").strip()

    # Custom pretty names for known variations
    pretty_map = {
        'Apple - Apple scab': 'Apple - Apple Scab',
        'Apple - Black rot': 'Apple - Black Rot',
        'Apple - Cedar apple rust': 'Apple - Cedar Apple Rust',
        'Apple - healthy': 'Apple - Healthy',
        'Corn (maize) - Cercospora leaf spot Gray leaf spot': 'Corn (Maize) - Cercospora / Gray Leaf Spot',
        'Corn (maize) - Common rust': 'Corn (Maize) - Common Rust',
        'Corn (maize) - Northern Leaf Blight': 'Corn (Maize) - Northern Leaf Blight',
        'Corn (maize) - healthy': 'Corn (Maize) - Healthy',
        'Pepper bell - Bacterial spot': 'Bell Pepper - Bacterial Spot',
        'Pepper bell - healthy': 'Bell Pepper - Healthy',
        'Potato - Early blight': 'Potato - Early Blight',
        'Potato - Late blight': 'Potato - Late Blight',
        'Potato - healthy': 'Potato - Healthy',
        'Tomato Bacterial spot': 'Tomato - Bacterial Spot',
        'Tomato Early blight': 'Tomato - Early Blight',
        'Tomato Late blight': 'Tomato - Late Blight',
        'Tomato Leaf Mold': 'Tomato - Leaf Mold',
        'Tomato Septoria leaf spot': 'Tomato - Septoria Leaf Spot',
        'Tomato Spider mites Two spotted spider mite': 'Tomato - Two-Spotted Spider Mite',
        'Tomato - Target Spot': 'Tomato - Target Spot',
        'Tomato - Tomato YellowLeaf - Curl Virus': 'Tomato - Yellow Leaf Curl Virus',
        'Tomato - Tomato mosaic virus': 'Tomato - Mosaic Virus',
        'Tomato healthy': 'Tomato - Healthy'
    }

    return pretty_map.get(name, name)


# Standard image preprocessing transform
image_transform = transforms.Compose([
    transforms.Resize((128, 128)),
    transforms.ToTensor()
])


def load_model(model_path: str = "model/plant_disease_model.pth", device: str = "cpu") -> PlantDiseaseClassifier:
    """Load model state dict from disk safely."""
    if not os.path.exists(model_path):
        raise FileNotFoundError(f"Model checkpoint not found at path: {model_path}")
    
    model = PlantDiseaseClassifier(num_classes=len(RAW_CLASS_NAMES))
    state_dict = torch.load(model_path, map_location=device)
    model.load_state_dict(state_dict)
    model.eval()
    return model


def load_disease_info(json_path: str = "disease_info.json") -> dict:
    """Load disease remedies and information database."""
    if os.path.exists(json_path) and os.path.getsize(json_path) > 0:
        with open(json_path, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}


def predict_image(image: Image.Image, model: PlantDiseaseClassifier, disease_db: dict = None) -> dict:
    """Run model inference on a PIL Image and return formatted structured output."""
    if image.mode != "RGB":
        image = image.convert("RGB")

    input_tensor = image_transform(image).unsqueeze(0)

    with torch.no_grad():
        output = model(input_tensor)
        probabilities = torch.softmax(output, dim=1)
        confidence, predicted_idx = torch.max(probabilities, 1)

    raw_class = RAW_CLASS_NAMES[predicted_idx.item()]
    formatted_name = format_class_name(raw_class)
    conf_score = round(confidence.item() * 100, 2)

    info = {}
    if disease_db and raw_class in disease_db:
        info = disease_db[raw_class]
    elif disease_db and formatted_name in disease_db:
        info = disease_db[formatted_name]

    return {
        "raw_disease": raw_class,
        "disease": formatted_name,
        "confidence": conf_score,
        "is_healthy": "healthy" in raw_class.lower(),
        "info": info
    }
