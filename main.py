import os

# Suppress TensorFlow / Abseil C++ startup warnings before importing TF
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"
os.environ["GLOG_minloglevel"] = "3"

import pickle
import re
from contextlib import asynccontextmanager
from pathlib import Path

import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from keras.models import load_model
from pydantic import BaseModel, Field
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.preprocessing.text import Tokenizer


"""
1. Constants
"""
MODEL_PATH = Path("Artifacts") / "BiGRU_Model.keras"
# MODEL_PATH = "Artifacts/BiGRU_Model.keras"
TOKENIZER_PATH = "Artifacts/tokenizer.pkl"
MAX_SEQUENCE_LENGTH = 50

EMOTION_LABELS = ['sadness', 'joy', 'love', 'anger', 'fear', 'surprised']

EMOTION_EMOJIS = {
    'sadness': '😢',
    'joy': '😎',
    'love': '❤️',
    'anger': '😡',
    'fear': '😨',
    'surprised': '😯'
}


"""
2. Preprocess the upcoming text
"""
def preprocessing_text(text: str) -> str:
    text = text.lower()
    text = re.sub(r"'", "", text)
    text = re.sub(r"[^a-z0-9\s]", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


"""
3. Request and Response Schemas
"""
class TextInput(BaseModel):
    text: str = Field(
        ...,
        min_length=1,
        max_length=2000,
        description="The sentence to analyse",
        json_schema_extra={"example": "I feel so happy and excited."}
    )


class PredictionResponse(BaseModel):
    text: str
    predicted_emotion: str
    emoji: str
    confidence: float
    all_probabilities: dict[str, float]


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool


"""
4. Model Loading and Lifespan Management
"""
dl_model = {}


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Loading the model and tokenizer...")
    dl_model["BiGRU"] = load_model(MODEL_PATH)
    with open(TOKENIZER_PATH, 'rb') as file:
        dl_model["Tokenizer"] = pickle.load(file)
    print("Models loaded successfully.")

    yield

    dl_model.clear()


"""
5. FastAPI App, Middleware & Static Files
"""
app = FastAPI(lifespan=lifespan, telemetry= False)



app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

app.mount('/static', StaticFiles(directory="static"), name="static")


"""
6. API Endpoints
"""
# A. Serve UI at homepage ('/')
@app.get('/')
def server_ui():
    return FileResponse('static/index.html')


# B. Health Check Endpoint ('/health')
@app.get('/health', include_in_schema=False)
def health_check():
    return HealthResponse(status="Server is running", model_loaded=bool(dl_model))


# C. Predict Emotion Endpoint ('/predict')
@app.post('/predict', response_model=PredictionResponse)
def predict_emotion(text_input: TextInput):
    BiGRU_model = dl_model.get("BiGRU")
    tokenizer_model = dl_model.get("Tokenizer")

    if BiGRU_model is None or tokenizer_model is None:
        raise HTTPException(
            status_code=503,
            detail="Model is not loaded yet. Please try again later."
        )

    # 1. Clean the input sentence
    cleaned_text = preprocessing_text(text_input.text)

    # 2. Convert words into numeric tokens (must pass a list of strings)
    tokenized_text = tokenizer_model.texts_to_sequences([cleaned_text])

    # 3. Pad the sequence to ensure uniform length
    padded_sequence = pad_sequences(
        tokenized_text,
        maxlen=MAX_SEQUENCE_LENGTH,
        padding='post',
        truncating='post'
    )

    # 4. Run prediction using the BiGRU model
    probabilities = BiGRU_model.predict(padded_sequence, verbose=0)[0]
    top_emotion_index = int(np.argmax(probabilities))
    predicted_label = EMOTION_LABELS[top_emotion_index]

    # 5. Build probability breakdown and return response
    all_probabilities = {
        label: float(prob) for label, prob in zip(EMOTION_LABELS, probabilities)
    }

    return PredictionResponse(
        text=text_input.text,
        predicted_emotion=predicted_label,
        emoji=EMOTION_EMOJIS.get(predicted_label, ""),
        confidence=float(probabilities[top_emotion_index]),
        all_probabilities=all_probabilities
    )
