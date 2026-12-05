# SwasthyaScan

### Explainable Chest X-ray Pneumonia Detection & Robustness Analysis

<p align="center">
  <img src="assets/Futuristic%20AI%20Chest%20X-ray%20Interface.png"
       alt="SwasthyaScan - AI-powered Chest X-ray Research"
       width="100%">
</p>

<p align="center">
  <b>Scanning Images. Exploring Intelligence. Advancing Healthcare.</b>
</p>

<p align="center">
  <a href="https://swasthyascan-frontend.onrender.com/">🌐 Live Demo</a> ·
  <a href="https://swasthyascan-7kgi.onrender.com/docs">📡 API Documentation</a> ·
  <a href="https://github.com/anubhavsingh23906-code/SwasthyaScan">💻 GitHub Repository</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.12-blue?logo=python" alt="Python">
  <img src="https://img.shields.io/badge/PyTorch-Deep%20Learning-ee4c2c?logo=pytorch" alt="PyTorch">
  <img src="https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi" alt="FastAPI">
  <img src="https://img.shields.io/badge/React-Frontend-61dafb?logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-Frontend-3178c6?logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Deployment-Render-46a758" alt="Render">
</p>

---

## 📌 About the Project

**SwasthyaScan** is an end-to-end deep-learning research project focused on chest X-ray image classification using a custom Convolutional Neural Network (CNN) implemented with PyTorch.

The model classifies chest X-ray images into two categories:

- **NORMAL**
- **PNEUMONIA**

Beyond classification, SwasthyaScan investigates model behavior through explainability techniques, preprocessing sensitivity analysis, marker-region interventions, and controlled robustness experiments.

The objective is not simply to build a model that makes predictions, but to investigate how those predictions are generated and how reliably the model generalizes to unseen data.

### 🌐 Live Application

The project includes a deployed web application with a React frontend and FastAPI inference backend.

- **Live frontend:** https://swasthyascan-frontend.onrender.com/
- **Backend API:** https://swasthyascan-7kgi.onrender.com/
- **API documentation:** https://swasthyascan-7kgi.onrender.com/docs
- **Health check:** https://swasthyascan-7kgi.onrender.com/health

> **Medical disclaimer:** SwasthyaScan is an educational research prototype, not a clinically validated diagnostic system. It must not be used for medical diagnosis or treatment decisions.

---

## 🎯 Project Objectives

- Develop a custom CNN for binary chest X-ray classification.
- Investigate model behavior using Grad-CAM explainability.
- Analyze sensitivity to image preprocessing and marker regions.
- Explore potential image-related shortcuts and biases.
- Evaluate the effects of controlled image modifications.
- Investigate the validation-to-test generalization gap.
- Deploy the trained model through a web-based inference application.

---

## ✨ Key Highlights

- Custom PyTorch CNN for binary chest X-ray classification.
- Grayscale image preprocessing with aspect-ratio-preserving resizing and padding.
- Validation-based classification threshold analysis.
- Grad-CAM visualizations for model explainability.
- Marker-region sensitivity experiments using controlled image modifications.
- Corner suppression fine-tuning experiments.
- Validation-to-test performance gap analysis.
- FastAPI backend for image inference.
- React and TypeScript frontend with image upload and prediction results.
- Docker-based backend deployment.
- Live application hosted on Render.

---

## 🛠️ Tech Stack

| Area | Technologies |
|---|---|
| Programming Language | Python |
| Deep Learning | PyTorch |
| Image Processing | Pillow, torchvision |
| Data Analysis | NumPy, Pandas |
| Machine Learning | scikit-learn |
| Visualization | Matplotlib |
| Explainability | Grad-CAM |
| Backend | FastAPI |
| Frontend | React, TypeScript |
| Styling | Tailwind CSS |
| Build Tool | Vite |
| API Communication | REST API |
| Containerization | Docker |
| Deployment | Render |
| Development Environment | Jupyter Notebook |

---

## 📂 Dataset

The project uses a chest X-ray dataset containing two classes:

| Class | Description |
|---|---|
| NORMAL | Chest X-ray images labeled as normal |
| PNEUMONIA | Chest X-ray images labeled as pneumonia |

### Dataset Distribution

| Dataset Portion | Images |
|---|---:|
| Original training source | 5,216 |
| Training split | 4,172 |
| Validation split | 1,044 |
| Official test set | 624 |
| **Total** | **5,840** |

The original training source was divided using a stratified 80:20 split.

The official test set contains:

- NORMAL: 234 images
- PNEUMONIA: 390 images

**Note:** Dataset files are not included in this repository. Users must obtain the dataset separately and prepare the expected directory structure before running the research notebook.

---

## 🧠 Model Architecture

SwasthyaScan uses a custom Convolutional Neural Network implemented in PyTorch.

### Architecture Details

- Input: Single-channel grayscale image.
- Input dimensions: 224 × 224.
- Convolutional layers with 16 and 32 channels.
- ReLU activation functions.
- Max-pooling layers.
- Fully connected binary classification layer.
- Output: Pneumonia logit converted into a probability.

### Loss Function

The model uses:

`BCEWithLogitsLoss`

This combines sigmoid activation and binary cross-entropy loss in a numerically stable implementation.

### Preprocessing

The model processes grayscale chest X-ray images at 224 × 224 resolution.

The preprocessing pipeline uses aspect-ratio-preserving resizing and padding to prepare images for model inference.

---

## 📊 Evaluation Results

The randomized-padding model was evaluated at different classification thresholds.

### Validation vs Official Test Performance

| Metric | Validation (0.30) | Official Test (0.30) |
|---|---:|---:|
| Accuracy | 97.13% | 74.04% |
| ROC-AUC | 0.9948 | 0.9429 |

### Performance at 0.50 Threshold

At a classification threshold of 0.50:

- Official test accuracy: approximately 76.92%.
- Official test ROC-AUC: approximately 0.943.

### Important Evaluation Observation

The substantial validation-to-test accuracy gap highlights the importance of investigating generalization rather than relying solely on validation accuracy.

**Evaluation caveat:** The official test set was used repeatedly during exploratory analysis. Therefore, these results should not be interpreted as an untouched, independent final evaluation.

Classification threshold selection should be based on validation data rather than optimized against the test set.

---

## 🔬 Explainability & Research Experiments

One of the primary goals of SwasthyaScan is to investigate model behavior beyond classification accuracy.

### 1. Grad-CAM Explainability

Grad-CAM (Gradient-weighted Class Activation Mapping) was used to visualize image regions associated with model activations for selected predictions.

The analysis includes:

- Correct NORMAL predictions.
- Correct PNEUMONIA predictions.
- NORMAL false-positive predictions.
- Region-level activation comparisons.

Visual reports include:

- Correct NORMAL Grad-CAM.
- Correct PNEUMONIA Grad-CAM.
- NORMAL false-positive Grad-CAM.
- Complete Grad-CAM report (PDF).

Grad-CAM provides an exploratory view of model activations. It does not establish causal explanations for predictions.

### 2. Marker Sensitivity Experiments

Controlled image modifications were used to investigate model sensitivity around manually identified marker regions.

The experiments compared marker-region logit changes against control regions.

Methods included:

- Local-mean replacement.
- Blur-based modifications.
- Random control regions.
- Additional robustness comparisons.

#### Selected Experimental Findings

In the selected 12-image analysis:

| Experiment | Marker Changes Exceeding Control 95th Percentile |
|---|---:|
| Local-mean replacement | 12/12 |
| Blur-based modification | 11/12 |

These findings suggest elevated sensitivity to the selected regions in this sample.

However, they do not prove that the model causally relies on medical image markers.

### 3. Corner Suppression Fine-Tuning

A controlled experiment compared a baseline fine-tuned model with a model trained using random border-patch replacement on a proportion of training images.

The experiment investigated whether suppressing border-related information would meaningfully change model behavior.

#### Experimental Setup

- Five fine-tuning epochs.
- Same initial checkpoint.
- Matching training settings.
- Validation performance comparisons.
- Marker sensitivity comparisons.

#### Findings

The two models achieved nearly identical validation performance.

Border suppression did not meaningfully reduce marker sensitivity in the selected analysis.

This experiment does not establish that all corner or border-related shortcuts have been eliminated.

### 4. Generalization Analysis

The project also investigates the difference between validation and official test performance.

The analysis highlights:

- Differences in classification accuracy.
- ROC-AUC comparisons.
- Threshold-dependent performance.
- Potential preprocessing and dataset-related biases.
- Limitations of relying on validation performance alone.

This analysis reinforces the importance of independent evaluation when developing machine learning models for medical imaging research.

---

## 🖥️ Web Application

SwasthyaScan includes a web interface for interacting with the deployed model.

### Frontend Features

- Upload chest X-ray images.
- Preview the selected image.
- Send images to the prediction API.
- Display the predicted class.
- Display pneumonia probability.
- Show API health status.
- Present research and medical-use disclaimers.

### Backend Features

The FastAPI backend provides:

| Endpoint | Method | Purpose |
|---|---|---|
| `/` | GET | Backend root |
| `/health` | GET | API and model health status |
| `/predict` | POST | Predict from an uploaded image |
| `/docs` | GET | Interactive API documentation |

The prediction endpoint accepts an uploaded image using the form field `file`.

Supported image formats:

- JPEG
- PNG
- WEBP
- BMP

Maximum upload size: **10 MB**

### Example Prediction Response

```json
{
  "predicted_label": "PNEUMONIA",
  "pneumonia_probability": 0.9983,
  "threshold": 0.3,
  "model": "ChestXrayCNN",
  "disclaimer": "Research prototype only. This result is not a medical diagnosis."
}
```

The displayed probability is a model output, not a calibrated clinical risk estimate.

### Application Architecture

```text
              User
               |
               v
       React + TypeScript
          Frontend
               |
               | HTTP Request
               v
          FastAPI
           Backend
               |
               v
       Image Preprocessing
               |
               v
       PyTorch CNN Model
               |
               v
        Model Prediction
               |
               v
       JSON API Response
               |
               v
       Frontend Results
```

### Deployment

| Component | Technology | Hosting |
|---|---|---|
| Frontend | React + Vite | Render Static Site |
| Backend | FastAPI + PyTorch | Render Docker Service |
| Model | Custom PyTorch CNN | Loaded by backend |

The frontend communicates with the deployed backend through HTTP requests. The backend loads the trained model and performs inference on the uploaded image.

---

## 📁 Repository Structure

```text
SwasthyaScan/
│
├── app/
│   └── main.py
│
├── assets/
│   └── Futuristic AI Chest X-ray Interface.png
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.ts
│   └── .env.example
│
├── data/
│
├── models/
│   └── best_chest_xray_cnn_random_padding.pth
│
├── notebooks/
│
├── reports/
│   ├── figures/
│   └── gradcam_visualizations/
│
├── results/
│
├── chest_xray_pneumonia_analysis.ipynb
├── requirements.txt
├── Dockerfile
├── README.md
└── .gitignore
```

**Note:** This is a high-level representation of the project structure. Dataset files, virtual environments, and large model checkpoint binaries may be excluded from the repository.

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/anubhavsingh23906-code/SwasthyaScan.git

cd SwasthyaScan
```

### 2. Run the Frontend

The React/Vite dashboard lives in the `frontend/` directory.

From the repository root:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open the local URL printed by Vite, usually:

`http://localhost:5173`

During local development, Vite proxies API requests to the configured backend.

To build and preview the production frontend:

```powershell
npm run build
npm run preview
```

For a production frontend hosted on a different origin, configure the backend's `CORS_ORIGINS` environment variable to include the frontend URL.

### 3. Set Up the Python Environment

Return to the repository root:

```powershell
cd ..
```

Create a virtual environment:

```powershell
python -m venv venv
```

Activate it:

```powershell
.\venv\Scripts\Activate.ps1
```

### 4. Install Python Dependencies

```powershell
pip install -r requirements.txt
```

### 5. Prepare the Dataset

Obtain the chest X-ray dataset separately.

Place the dataset in the expected directory structure used by the notebook and project pipeline.

Dataset files are not distributed with this repository.

### 6. Explore the Research Notebook

Open Jupyter Notebook:

```powershell
jupyter notebook chest_xray_pneumonia_analysis.ipynb
```

Run the notebook cells in order after preparing the dataset and environment.

---

## ⚠️ Limitations and Future Work

Although SwasthyaScan explores classification, explainability, and robustness, several limitations remain.

Potential future improvements include:

- Investigating the validation-to-test performance gap.
- Evaluating on a genuinely independent external dataset.
- Repeating experiments across multiple random seeds and data splits.
- Expanding marker-region analysis to a larger, independently selected sample.
- Investigating potential dataset and preprocessing biases.
- Improving class-wise evaluation and error analysis.
- Validating explainability observations using more rigorous methods.
- Exploring additional model architectures and robustness techniques.
- Improving inference speed and deployment reliability.
- Conducting more comprehensive robustness testing.

---

## 🎓 Research Philosophy

SwasthyaScan is built around a simple idea:

**A good machine learning model should not only make predictions, but should also be investigated and evaluated critically.**

This project explores questions such as:

- What image regions are associated with model predictions?
- How sensitive is the model to non-medical image modifications?
- Does preprocessing influence model behavior?
- How well does validation performance generalize to unseen test data?
- Can controlled experiments reveal potential weaknesses in a model?

These experiments are exploratory and aim to encourage more transparent and reliable medical imaging research.

---

## 👨‍💻 Author

**Anubhav Singh**

B.Tech – Computer Science and Engineering

GitHub: [@anubhavsingh23906-code](https://github.com/anubhavsingh23906-code)

Project: [SwasthyaScan](https://github.com/anubhavsingh23906-code/SwasthyaScan)

---

<p align="center">
  <b>SwasthyaScan</b>
  <br>
  Exploring Explainable AI for Medical Imaging
  <br><br>
  Made with ❤️ and PyTorch
</p>

<p align="center">
  <b>For educational and research purposes only. Not intended for clinical use.</b>
</p>
