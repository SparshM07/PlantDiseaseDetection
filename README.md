# 🌿 Plant Disease Detection System

A Deep Learning based web application that detects plant leaf diseases from uploaded images using a ResNet18 model and provides disease predictions with confidence scores.

## 🚀 Features

* Upload plant leaf images
* Automatic disease detection
* Deep Learning powered prediction
* Confidence score display
* User-friendly web interface
* FastAPI backend
* ResNet18 model trained on PlantVillage dataset

## 🛠️ Tech Stack

### Backend

* FastAPI
* PyTorch
* TorchVision

### Frontend

* HTML
* CSS
* JavaScript

### Deep Learning

* ResNet18
* Transfer Learning

## 📂 Project Structure

PlantDiseaseDetection/

├── app.py

├── predict.py

├── disease_info.json

├── requirements.txt

├── model/

│   └── plant_disease_model.pth

├── templates/

│   └── index.html

├── static/

│   ├── style.css

│   └── script.js

## 🧠 Supported Diseases

The model can classify 23 classes including:

* Apple Scab
* Apple Black Rot
* Cedar Apple Rust
* Corn Common Rust
* Potato Early Blight
* Potato Late Blight
* Tomato Septoria Leaf Spot
* Tomato Mosaic Virus
* Tomato Yellow Leaf Curl Virus
* Healthy Plant Classes

and many more.

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/Ujjwalvishwakarma30/PlantDiseaseDetection.git
```

Move into the project:

```bash
cd PlantDiseaseDetection
```

Create virtual environment:

```bash
python -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the application:

```bash
uvicorn app:app --reload
```

Open:

```text
http://127.0.0.1:8000
```

## 📈 Model Details

* Architecture: ResNet18
* Framework: PyTorch
* Number of Classes: 23
* Input Size: 128 × 128
* Output: Disease Name + Confidence Score

## 🔮 Future Improvements

* Disease treatment recommendations
* Fertilizer suggestions
* Multi-language support
* Mobile application
* Cloud deployment

## 👨‍💻 Author

Ujjwal Vishwakarma

GitHub:
https://github.com/Ujjwalvishwakarma30

LinkedIn:
https://www.linkedin.com/in/ujjwal-vishwakarma-362791287
