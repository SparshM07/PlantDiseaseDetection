# Verdant — Plant Disease Detection

Verdant is a web application that analyzes a plant-leaf photograph and returns a predicted health condition, confidence score, and practical care guidance. It combines a FastAPI backend with a PyTorch ResNet-18 classifier and a responsive browser interface designed for everyday growers.

> This tool is intended to support plant observation. Confirm important diagnoses with a local agriculture expert before applying treatment.

## What it does

- Upload or drag and drop a plant-leaf image.
- Preview the selected image before analysis.
- Classify the image across 23 supported PlantVillage classes.
- Show the predicted condition and model confidence.
- Display available symptom, cause, prevention, and treatment information.
- Run locally or deploy as a Render web service.

## Supported plants and conditions

| Plant | Conditions |
| --- | --- |
| Apple | Apple Scab, Black Rot, Cedar Apple Rust, Healthy |
| Corn (Maize) | Cercospora / Gray Leaf Spot, Common Rust, Northern Leaf Blight, Healthy |
| Bell Pepper | Bacterial Spot, Healthy |
| Potato | Early Blight, Late Blight, Healthy |
| Tomato | Bacterial Spot, Early Blight, Late Blight, Leaf Mold, Septoria Leaf Spot, Two-Spotted Spider Mite, Target Spot, Yellow Leaf Curl Virus, Mosaic Virus, Healthy |

## Tech stack

- **Backend:** FastAPI, Uvicorn, Jinja2
- **Machine learning:** PyTorch, TorchVision, ResNet-18
- **Image handling:** Pillow
- **Frontend:** HTML, CSS, and vanilla JavaScript

## Project structure

```text
PlantDiseaseDetection/
├── app.py                         # FastAPI application and routes
├── model_utils.py                 # Model, preprocessing, and prediction helpers
├── predict.py                     # Optional command-line prediction script
├── disease_info.json              # Care information for supported conditions
├── requirements.txt               # Python dependencies
├── model/
│   └── plant_disease_model.pth    # Trained ResNet-18 model checkpoint
├── static/
│   ├── style.css                  # Responsive Verdant visual system
│   └── script.js                  # Upload, preview, and result interactions
└── templates/
    └── index.html                 # Application page template
```

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/SparshM07/PlantDiseaseDetection.git
cd PlantDiseaseDetection
```

### 2. Create and activate a virtual environment

**Windows PowerShell**

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

If PowerShell blocks the activation script, run this once in the same terminal and activate again:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

**macOS / Linux**

```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the app

```bash
uvicorn app:app --reload
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser.

## Optional: run a prediction from the terminal

Use the included sample image or provide another image path:

```bash
python predict.py test.jpeg
```

## API

### `POST /predict`

Send a multipart form upload using the `file` field. The file must be an image.

Example response:

```json
{
  "raw_disease": "Potato___Early_blight",
  "disease": "Potato - Early Blight",
  "confidence": 97.42,
  "is_healthy": false,
  "info": {
    "crop": "Potato",
    "type": "Fungal Disease"
  }
}
```

## Deploy on Render

1. Push this project, including the `model/plant_disease_model.pth` file, to GitHub.
2. In Render, select **New** → **Web Service** and connect the repository.
3. Set the runtime to **Python 3**.
4. Use these commands:

   ```text
   Build Command: pip install -r requirements.txt
   Start Command: uvicorn app:app --host 0.0.0.0 --port $PORT
   ```

5. Set `PYTHON_VERSION` to `3.10.14` in the service environment variables.
6. Create the service and open the generated `onrender.com` URL after deployment completes.

Render's free web services may take longer to answer after inactivity because they spin down. Choose an instance with sufficient memory for PyTorch if the application fails to start on a free instance.

## Image tips

- Use a close, sharp photo of a single leaf.
- Prefer natural, even lighting.
- Avoid heavy shadows, multiple overlapping leaves, or very distant subjects.
- Predictions are only as reliable as the image and the model's supported classes.

## License

Add a license file before distributing or reusing this project publicly.

## Author

Created and maintained by **Sparsh Maurya**.

- GitHub: [SparshM07](https://github.com/SparshM07)
- LinkedIn: [Sparsh Maurya](https://www.linkedin.com/in/sparsh-maurya-a16330380/)
