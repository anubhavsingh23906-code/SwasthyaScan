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
## 📌 About the Project

**SwasthyaScan** is a deep-learning research project focused on chest X-ray image classification using a custom Convolutional Neural Network (CNN) implemented with PyTorch.

The model classifies chest X-ray images into two categories:

- **NORMAL**
- **PNEUMONIA**

Beyond classification, SwasthyaScan investigates model behavior through explainability techniques, preprocessing sensitivity analysis, marker-region interventions, and controlled robustness experiments.

The objective is not simply to build a model that makes predictions, but to investigate how those predictions are generated and how reliably the model generalizes to unseen data.

> **Disclaimer:** SwasthyaScan is an educational research prototype, not a clinically validated diagnostic system. It must not be used for medical diagnosis or treatment decisions.

## 🎯 Project Objectives

- Develop a custom CNN for binary chest X-ray classification.
- Investigate model behavior using Grad-CAM explainability.
- Analyze sensitivity to image preprocessing and marker regions.
- Explore potential image-related shortcuts and biases.
- Evaluate the effects of controlled image modifications.
- Investigate the validation-to-test generalization gap.

## ✨ Key Highlights

- Custom PyTorch CNN for binary chest X-ray classification.
- Grayscale image preprocessing with aspect-ratio-preserving resizing and padding.
- Validation-based classification threshold analysis.
- Grad-CAM visualizations for model explainability.
- Marker-region sensitivity experiments using controlled image modifications.
- Corner suppression fine-tuning experiments.
- Validation-to-test performance gap analysis.
- Experimental investigation of potential image-related biases.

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
| Development Environment | Jupyter Notebook |

## 📂 Dataset

The project uses a chest X-ray dataset containing two classes:

| Class | Description |
|---|---|
| NORMAL | Chest X-ray images labeled as normal |
| PNEUMONIA | Chest X-ray images labeled as pneumonia |

### Dataset Distribution

| Dataset Portion | Images |
|---|---:|
| Training source | 5,216 |
| Training split | 4,172 |
| Validation split | 1,044 |
| Official test set | 624 |
| **Total** | **5,840** |

The original training source was divided using a stratified 80:20 split.

The official test set contains:

- NORMAL: 234 images
- PNEUMONIA: 390 images

**Note:** Dataset files are not included in this repository. Users must obtain the dataset separately and prepare the expected directory structure before running the notebook.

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

## 📁 Repository Structure

```text
swasthya-scan/
│
├── app/
│
├── assets/
│   └── swasthyascan-banner.png
│
├── data/
│
├── models/
│   └── corner_suppression_experiment/
│       └── final_plots/
│
├── notebooks/
│
├── reports/
│   ├── figures/
│   └── gradcam_visualizations/
│       └── marker_inspection/
│
├── results/
│
├── src/
│
├── chest_xray_pneumonia_analysis.ipynb
├── requirements.txt
├── README.md
└── .gitignore
```

**Note:** Dataset files, virtual environments, and model checkpoint binaries are excluded through `.gitignore`.

## 🚀 Getting Started

### Run the Frontend

The React/Vite dashboard lives in `frontend/`. During local development, Vite
proxies API requests to the deployed backend to avoid browser CORS restrictions.
From the repository root:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Set
`VITE_API_BASE_URL` in `frontend/.env` to use a different API URL; direct browser
requests to a different origin require that API to allow the frontend origin.
For a production frontend hosted on a different origin, set the API's
`CORS_ORIGINS` environment variable to a comma-separated list containing that
frontend origin (for example, `https://your-frontend.example`); local Vite
origins are allowed by default. The API upload endpoint accepts JPEG, PNG,
WEBP, and BMP images up to 10 MB.

```powershell
npm run build
npm run preview
```

Uploaded images are sent to the API for inference and are not saved by this
frontend. The research prototype is not clinically validated and must not be
used for diagnosis or treatment decisions.

### 1. Clone the Repository

```bash
git clone https://github.com/anubhavsingh23906-code/swasthya-scan.git

cd swasthya-scan
```

### 2. Create a Virtual Environment

For Windows:

```bash
python -m venv venv
```

Activate the environment:

```powershell
.\venv\Scripts\Activate.ps1
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Prepare the Dataset

Obtain the chest X-ray dataset separately.

Place the dataset in the expected directory structure used by the notebook and project pipeline.

Dataset files are not distributed with this repository.

### 5. Explore the Analysis

Open the Jupyter Notebook:

```bash
jupyter notebook chest_xray_pneumonia_analysis.ipynb
```

Run the notebook cells in order after preparing the dataset and environment.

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

## 🎓 Research Philosophy

SwasthyaScan is built around a simple idea:

**A good machine learning model should not only make predictions, but should also be investigated and evaluated critically.**

This project explores questions such as:

- What image regions are associated with model predictions?
- How sensitive is the model to non-medical image modifications?
- Does preprocessing influence model behavior?
- How well does validation performance generalize to unseen test data?

These experiments are exploratory and aim to encourage more transparent and reliable medical imaging research.

## 👨‍💻 Author

**Anubhav Singh**

B.Tech – Computer Science and Engineering

GitHub: [@anubhavsingh23906-code](https://github.com/anubhavsingh23906-code)

Project: [SwasthyaScan](https://github.com/anubhavsingh23906-code/swasthya-scan)

---

<p align="center">
  <b>SwasthyaScan</b>
  <br>
  Exploring Explainable AI for Medical Imaging
  <br><br>
  Made with ❤️ and PyTorch
</p>

**For educational and research purposes only. Not intended for clinical use.**
