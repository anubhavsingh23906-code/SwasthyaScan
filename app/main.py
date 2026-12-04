
import io
import logging
import os
import sys
from pathlib import Path

import numpy as np
import torch
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, ImageOps, UnidentifiedImageError

# --------------------------------------------------
# PROJECT CONFIGURATION
# --------------------------------------------------

PROJECT_DIR = Path(__file__).resolve().parent.parent
CHECKPOINT_PATH = (
    PROJECT_DIR / "models" / "best_chest_xray_cnn_random_padding.pth"
)

sys.path.insert(0, str(PROJECT_DIR))

from src.model import ChestXrayCNN

DEVICE = torch.device("cpu")
THRESHOLD = 0.30
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB

# --------------------------------------------------
# LOGGING
# --------------------------------------------------

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
)

logger = logging.getLogger("swasthyascan-api")

# --------------------------------------------------
# IMAGE PREPROCESSING
# Matches the notebook's ResizeWithPadding
# --------------------------------------------------

def preprocess_image(image: Image.Image) -> torch.Tensor:
    image = image.convert("L")

    resized = ImageOps.contain(
        image,
        (224, 224),
        method=Image.Resampling.BILINEAR,
    )

    canvas = Image.new("L", (224, 224), color=0)

    left = (224 - resized.width) // 2
    top = (224 - resized.height) // 2

    canvas.paste(resized, (left, top))

    array = np.asarray(canvas, dtype=np.float32) / 255.0

    return torch.from_numpy(array).unsqueeze(0)


# --------------------------------------------------
# LOAD MODEL
# --------------------------------------------------

def load_model():
    if not CHECKPOINT_PATH.exists():
        raise FileNotFoundError(
            f"Model checkpoint not found: {CHECKPOINT_PATH}"
        )

    model = ChestXrayCNN().to(DEVICE)

    checkpoint = torch.load(
        CHECKPOINT_PATH,
        map_location=DEVICE,
        weights_only=True,
    )

    if isinstance(checkpoint, dict) and "state_dict" in checkpoint:
        state_dict = checkpoint["state_dict"]
    elif isinstance(checkpoint, dict) and "model_state_dict" in checkpoint:
        state_dict = checkpoint["model_state_dict"]
    else:
        state_dict = checkpoint

    model.load_state_dict(state_dict)
    model.eval()

    logger.info("SwasthyaScan model loaded successfully")

    return model


model = load_model()

# --------------------------------------------------
# FASTAPI APPLICATION
# --------------------------------------------------

app = FastAPI(
    title="SwasthyaScan API",
    description=(
        "Research prototype for chest X-ray image classification. "
        "Not intended for clinical diagnosis."
    ),
    version="1.0.0",
)

cors_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173,http://localhost:4173",
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/")
def home():
    return {
        "project": "SwasthyaScan",
        "message": "Chest X-ray classification API",
        "docs": "/docs",
        "health": "/health",
        "disclaimer": "Research use only. Not for medical diagnosis.",
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "device": str(DEVICE),
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if file.content_type not in {
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/bmp",
    }:
        raise HTTPException(
            status_code=400,
            detail="Please upload a JPEG, PNG, WEBP, or BMP image.",
        )

    contents = await file.read()

    if not contents:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty.",
        )

    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Image exceeds the 10 MB upload limit.",
        )

    try:
        image = Image.open(io.BytesIO(contents))
        image.load()
    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is not a valid image.",
        )

    try:
        input_tensor = preprocess_image(image).unsqueeze(0).to(DEVICE)

        with torch.inference_mode():
            logit = model(input_tensor)
            probability = torch.sigmoid(logit).item()

        predicted_label = (
            "PNEUMONIA" if probability >= THRESHOLD else "NORMAL"
        )

        logger.info(
            "Prediction completed | label=%s | probability=%.4f",
            predicted_label,
            probability,
        )

        return {
            "predicted_label": predicted_label,
            "pneumonia_probability": round(probability, 4),
            "threshold": THRESHOLD,
            "model": "ChestXrayCNN",
            "disclaimer": (
                "Research prototype only. "
                "This result is not a medical diagnosis."
            ),
        }

    except HTTPException:
        raise
    except Exception:
        logger.exception("Prediction failed")
        raise HTTPException(
            status_code=500,
            detail="An error occurred while processing the image.",
        )
