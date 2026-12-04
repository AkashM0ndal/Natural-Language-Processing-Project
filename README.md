# ✨ Sentiment Studio — Deep Learning Emotion Classifier

\<p align="center">   \<strong>Understand the emotions hidden behind words.\</strong>   \<br>   A full-stack NLP application powered by a Bidirectional GRU (BiGRU) neural network, FastAPI, and an interactive web interface. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Python-3.11-blue?logo=python&logoColor=white](https://img.shields.io/badge/Python-3.11-blue?logo=python\&logoColor=white)" alt="Python">   \<img src="[https://img.shields.io/badge/TensorFlow-2.16.2-orange?logo=tensorflow&logoColor=white](https://img.shields.io/badge/TensorFlow-2.16.2-orange?logo=tensorflow\&logoColor=white)" alt="TensorFlow">   \<img src="[https://img.shields.io/badge/Keras-3.3.3-red?logo=keras&logoColor=white](https://img.shields.io/badge/Keras-3.3.3-red?logo=keras\&logoColor=white)" alt="Keras">   \<img src="[https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi\&logoColor=white)" alt="FastAPI">   \<img src="[https://img.shields.io/badge/JavaScript-Frontend-yellow?logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-Frontend-yellow?logo=javascript\&logoColor=black)" alt="JavaScript">   \<img src="[https://img.shields.io/badge/Deployment-Render-5865F2?logo=render&logoColor=white](https://img.shields.io/badge/Deployment-Render-5865F2?logo=render\&logoColor=white)" alt="Render"> \</p>

---

## 🚀 Overview

**Sentiment Studio** is a deep learning-based Natural Language Processing (NLP) application that identifies the emotional context of textual input.

The application uses a trained **Bidirectional Gated Recurrent Unit (BiGRU)** model to classify text into six different emotion categories.

Users can enter a sentence and receive an instant prediction, including the dominant emotion, corresponding emoji, confidence score, and probability distribution across all six emotion classes.

The project combines a trained deep learning model with a REST API and an interactive frontend to demonstrate an end-to-end ML model deployment workflow.

## 🎯 Emotion Categories

The model predicts one of the following six emotion classes:

| Emotion   | Emoji | Description                      |
| --------- | ----- | -------------------------------- |
| Sadness   | 😢    | Sadness or low mood              |
| Joy       | 😎    | Happiness or positive feelings   |
| Love      | ❤️    | Affection, warmth or care        |
| Anger     | 😡    | Frustration or displeasure       |
| Fear      | 😨    | Worry or apprehension            |
| Surprised | 😯    | Surprise or unexpected reactions |

## ⭐ Key Features

- **Deep Learning Classification:** Uses a trained Bidirectional GRU neural network for emotion prediction.
- **Text Preprocessing:** Normalizes input text before converting it into numerical sequences.
- **Tokenization and Padding:** Uses a trained Keras tokenizer and sequence padding to prepare model input.
- **Real-Time Predictions:** Exposes an API endpoint for immediate emotion classification.
- **Confidence Score:** Displays the confidence associated with the predicted emotion.
- **Probability Distribution:** Provides prediction probabilities for all six emotion classes.
- **Interactive Frontend:** Modern, responsive interface developed using HTML, CSS and JavaScript.
- **REST API:** Built using FastAPI with Pydantic request and response validation.
- **Model Lifecycle Management:** Loads the trained model and tokenizer during application startup.
- **Cloud Deployment:** Configured for deployment on Render.

## 🧠 Model Workflow

The application follows this inference pipeline:

```text
             USER INPUT
                  |
                  v
          Text Preprocessing
                  |
                  v
        Trained Keras Tokenizer
                  |
                  v
           Sequence Padding
                  |
                  v
       Bidirectional GRU Model
                  |
                  v
         Emotion Probabilities
                  |
                  v
          Argmax Classification
                  |
                  v
       Prediction + Confidence
                  |
                  v
         FastAPI JSON Response
                  |
                  v
        Interactive Web Frontend
```

## 🛠️ Technology Stack

| Category             | Technologies                                       |
| -------------------- | -------------------------------------------------- |
| Programming Language | Python                                             |
| Deep Learning        | TensorFlow, Keras                                  |
| Neural Network       | Bidirectional GRU (BiGRU)                          |
| NLP                  | Text Preprocessing, Tokenization, Sequence Padding |
| Backend              | FastAPI                                            |
| Data Validation      | Pydantic                                           |
| Numerical Processing | NumPy                                              |
| Frontend             | HTML5, CSS3, JavaScript                            |
| Model Serialization  | Keras `.keras`, Pickle                             |
| ASGI Server          | Uvicorn                                            |
| Deployment           | Render                                             |

## 📁 Project Structure

```text
Sentiment-Studio/
│
├── Artifacts/
│   ├── BiGRU_Model.keras
│   └── tokenizer.pkl
│
├── static/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── main.py
│
├── requirements.txt
├── runtime.txt
├── render.yaml
│
└── README.md
```

### Important Files

| File                | Responsibility                              |
| ------------------- | ------------------------------------------- |
| `BiGRU_Model.keras` | Trained emotion classification model        |
| `tokenizer.pkl`     | Fitted tokenizer used during training       |
| `main.py`           | FastAPI application and prediction endpoint |
| `index.html`        | Frontend structure                          |
| `style.css`         | Interface styling and animations            |
| `script.js`         | Frontend interactions and API communication |
| `requirements.txt`  | Python dependencies                         |
| `runtime.txt`       | Python runtime version                      |
| `render.yaml`       | Render deployment configuration             |

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Sentiment-Studio.git

cd Sentiment-Studio
```

### 2. Create a Virtual Environment

```bash
python -m venv .venv
```

Activate the environment:

**Windows:**

```bash
.venv\Scripts\activate
```

**Linux / macOS:**

```bash
source .venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Verify Model Artifacts

Ensure that both trained artifacts are available:

```text
Artifacts/
├── BiGRU_Model.keras
└── tokenizer.pkl
```

The application requires these files to load the model and tokenizer.

### 5. Run the Application

```bash
uvicorn main:app --reload
```

### 6. Open the Application

Visit:

| Resource          | URL                                                          |
| ----------------- | ------------------------------------------------------------ |
| Web Application   | [http://127.0.0.1:8000](http://127.0.0.1:8000)               |
| API Documentation | [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)     |
| Health Check      | [http://127.0.0.1:8000/health](http://127.0.0.1:8000/health) |

## 🔌 API Documentation

The application provides REST API endpoints through FastAPI.

### 1. Health Check

**Endpoint:**

```http
GET /health
```

Checks whether the application is running and whether the model and tokenizer have been loaded.

### 2. Predict Emotion

**Endpoint:**

```http
POST /predict
```

**Request Body:**

```json
{
  "text": "I feel so happy and excited."
}
```

**Response Structure:**

```json
{
  "text": "I feel so happy and excited.",
  "predicted_emotion": "joy",
  "emoji": "😎",
  "confidence": 0.95,
  "all_probabilities": {
    "sadness": 0.01,
    "joy": 0.95,
    "love": 0.02,
    "anger": 0.005,
    "fear": 0.005,
    "surprised": 0.01
  }
}
```

*The response above is an illustrative example of the API format, not a measured model prediction.*

### API Input Validation

- Minimum text length: 1 character
- Maximum text length: 2,000 characters
- Empty or whitespace-only inputs are rejected.
- Invalid requests return appropriate HTTP error responses.

## 🌐 Deployment on Render

The application includes a Render deployment configuration.

### Deployment Steps

1. Push the project to a GitHub repository.
2. Log in to [Render](https://render.com/).
3. Select **New → Blueprint**.
4. Connect your GitHub repository.
5. Render will detect `render.yaml`.
6. Review the service configuration and deploy.

**Build Command:**

```bash
pip install -r requirements.txt
```

**Start Command:**

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

**Runtime:** Python 3.11.11

Once deployment is successful, Render will provide a public application URL.

> **Note:** Ensure that the model artifacts are accessible to the deployed service. For large model files, consider Git LFS or external object storage.

## 🔮 Future Improvements

Potential areas for further development:

- Model performance evaluation using precision, recall, F1-score and confusion matrices.
- Improved text preprocessing and handling of unseen vocabulary.
- Batch prediction support.
- Prediction history and analytics dashboard.
- Model versioning and experiment tracking.
- Automated testing and CI/CD integration.
- API authentication and rate limiting.
- Docker-based deployment.

## ⚠️ Limitations

- The model predicts one dominant emotion from six predefined categories.
- Predictions depend on the quality and distribution of the training data.
- Sarcasm, complex context, mixed emotions and ambiguous sentences may be difficult to classify accurately.
- Confidence scores represent model output probabilities and should not be interpreted as guaranteed prediction accuracy.

## 👨‍💻 Author

**Your Name**

Aspiring Machine Learning Engineer | Deep Learning | NLP | Python

- GitHub: [Your GitHub Profile](https://github.com/YOUR_USERNAME)
- LinkedIn: [Your LinkedIn Profile](https://www.linkedin.com/in/YOUR_PROFILE/)

---

\<p align="center">
&#x20; \<strong>Built with Python, Deep Learning and a passion for Machine Learning.\</strong>
&#x20; \<br>
&#x20; ⭐ If you find this project interesting, consider giving the repository a star!
\</p>
