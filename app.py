from fastapi import FastAPI, UploadFile, File, Request, HTTPException
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles
from PIL import Image
import io

from model_utils import load_model, load_disease_info, predict_image

app = FastAPI(
    title="Plant Disease Detection API",
    description="Deep Learning API for plant leaf disease detection & treatment advice",
    version="1.1.0"
)

templates = Jinja2Templates(directory="templates")
app.mount("/static", StaticFiles(directory="static"), name="static")

# Load model and disease database on application startup
MODEL_PATH = "model/plant_disease_model.pth"
DISEASE_INFO_PATH = "disease_info.json"

try:
    model = load_model(MODEL_PATH)
    print(f"✅ Model successfully loaded from {MODEL_PATH}")
except Exception as e:
    print(f"⚠️ Error loading model: {e}")
    model = None

disease_db = load_disease_info(DISEASE_INFO_PATH)


@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    """Render the main user interface dashboard."""
    return templates.TemplateResponse(
        request=request,
        name="index.html"
    )


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    """Predict plant disease from uploaded image file."""
    if model is None:
        raise HTTPException(status_code=500, detail="Model unavailable or failed to initialize.")

    # Validate uploaded content type
    if file.content_type and not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Uploaded file must be a valid image format (JPEG, PNG, etc.).")

    try:
        contents = await file.read()
        image = Image.open(io.BytesIO(contents))
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid image file format. Unable to decode image.")

    # Perform inference and fetch details
    result = predict_image(image, model, disease_db)

    return JSONResponse(content=result)