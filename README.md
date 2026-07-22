# 🌿 Plant Disease Detection System

A Deep Learning based web application that detects plant leaf diseases from uploaded images using a ResNet18 model, provides disease predictions with confidence scores, and delivers actionable treatment remedies and prevention guidelines.

## 🌐 Live Web Deployment

> **Deployment Status**: 🟢 Active & Deployed Publicly  
> **Deployment Date**: July 22, 2026  
> **Live Website URL**: [https://plantdiseasedetection-1b2j.onrender.com](https://plantdiseasedetection-1b2j.onrender.com)

This project was successfully deployed live on **July 22, 2026** on Render cloud infrastructure. The public web application allows growers, gardeners, and plant enthusiasts worldwide to upload leaf photos and receive instant real-time AI disease diagnostics alongside actionable organic and chemical treatment remedies.

## 🚀 Features

* 📷 **Upload plant leaf images**: Drag & drop or browse from your device with live image preview.
* 🔬 **Automatic disease detection**: Deep Learning powered diagnosis with confidence scores.
* 💊 **Treatment Remedies & Advice**: Detailed actionable treatment options, organic remedies, and prevention tips for 23 plant categories.
* 🛡️ **File Validation & Safety**: Input validation for valid image files and error handling.
* ⚡ **FastAPI backend**: High-speed, lightweight asynchronous Python backend.
* 🎨 **Modern Responsive UI**: Clean glassmorphism cards, animated confidence bars, and responsive layout.

## 🛠️ Tech Stack

### Backend
* **FastAPI**: Asynchronous web framework & REST API.
* **PyTorch & TorchVision**: Deep Learning model loading & tensor processing.
* **Pillow (PIL)**: Image decoding and preprocessing.

### Frontend
* **HTML5 / CSS3 / JavaScript (ES6+)**: Custom dynamic component architecture without external heavyweight dependencies.
* **Jinja2**: HTML template rendering.

### Deep Learning
* **ResNet-18**: Fine-tuned PyTorch Transfer Learning model trained on PlantVillage dataset.

## 📂 Project Structure

```text
PlantDiseaseDetection/
├── app.py                      # FastAPI web server & API endpoints
├── predict.py                  # Standalone CLI inference script
├── model_utils.py              # Shared model loader, image preprocessing & class formatting
├── disease_info.json           # Comprehensive database of disease descriptions & remedies
├── Procfile                    # Web service process configuration for Render deployment
├── Dockerfile                  # Containerized deployment blueprint
├── requirements.txt            # Python environment dependencies
├── test.jpeg                   # Sample leaf image for CLI testing
├── model/
│   └── plant_disease_model.pth # Pre-trained ResNet18 PyTorch state dict (~44.8 MB)
├── templates/
│   └── index.html              # Frontend user interface template
└── static/
    ├── style.css               # Modern UI design system & layout styles
    └── script.js               # Client-side dynamic interaction & API integration
```

## 🧠 Supported Diseases & Crops (23 Classes)

* **Apple**: Apple Scab, Black Rot, Cedar Apple Rust, Healthy
* **Corn (Maize)**: Cercospora / Gray Leaf Spot, Common Rust, Northern Leaf Blight, Healthy
* **Bell Pepper**: Bacterial Spot, Healthy
* **Potato**: Early Blight, Late Blight, Healthy
* **Tomato**: Bacterial Spot, Early Blight, Late Blight, Leaf Mold, Septoria Leaf Spot, Two-Spotted Spider Mites, Target Spot, Yellow Leaf Curl Virus, Mosaic Virus, Healthy

## ⚙️ Installation & Local Usage

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Ujjwalvishwakarma30/PlantDiseaseDetection.git
   cd PlantDiseaseDetection
   ```

2. **Set up Virtual Environment**:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the FastAPI Web Application**:
   ```bash
   uvicorn app:app --reload
   ```
   Open your browser at `http://127.0.0.1:8000`.

5. **Run CLI Prediction (Optional)**:
   ```bash
   python predict.py test.jpeg
   ```

## 👨‍💻 Author

**Ujjwal Vishwakarma**
* GitHub: [Ujjwalvishwakarma30](https://github.com/Ujjwalvishwakarma30)
* LinkedIn: [Ujjwal Vishwakarma](https://www.linkedin.com/in/ujjwal-vishwakarma-362791287)
