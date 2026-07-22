import os
import sys
from PIL import Image
from model_utils import load_model, load_disease_info, predict_image

def main():
    image_path = sys.argv[1] if len(sys.argv) > 1 else "test.jpeg"
    
    if not os.path.exists(image_path):
        print(f"❌ Image path '{image_path}' not found.")
        sys.exit(1)

    print(f"🔍 Loading model and running inference on '{image_path}'...")
    
    try:
        model = load_model("model/plant_disease_model.pth")
        disease_db = load_disease_info("disease_info.json")
    except Exception as e:
        print(f"❌ Error initializing model/db: {e}")
        sys.exit(1)

    image = Image.open(image_path)
    result = predict_image(image, model, disease_db)

    print("\n" + "="*50)
    print("🌿 PLANT DISEASE ANALYSIS RESULT")
    print("="*50)
    print(f"Disease Detected : {result['disease']}")
    print(f"Confidence Score : {result['confidence']}%")
    print(f"Status           : {'Healthy' if result['is_healthy'] else 'Disease / Pest Detected'}")
    
    if result.get("info"):
        info = result["info"]
        print(f"\nCrop            : {info.get('crop', 'N/A')}")
        print(f"Disease Type    : {info.get('type', 'N/A')}")
        print(f"Description     : {info.get('description', 'N/A')}")
        print(f"Causes          : {info.get('causes', 'N/A')}")
        
        if info.get("prevention"):
            print("\n🛡️ Prevention Measures:")
            for p in info["prevention"]:
                print(f"  • {p}")
                
        if info.get("treatment"):
            print("\n💊 Recommended Treatment:")
            for t in info["treatment"]:
                print(f"  • {t}")
    print("="*50 + "\n")

if __name__ == "__main__":
    main()