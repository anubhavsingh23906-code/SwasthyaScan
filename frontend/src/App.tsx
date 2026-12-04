import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BadgeInfo,
  BookOpenText,
  Check,
  ChevronRight,
  Clock3,
  Github,
  LoaderCircle,
  LockKeyhole,
  ScanLine,
  ShieldAlert,
  Upload,
} from "lucide-react";
import { ImageDropzone } from "./components/ImageDropzone";
import { PredictionResult } from "./components/PredictionResult";
import {
  ResearchMark,
  StatusIndicator,
  type ApiStatus,
} from "./components/StatusIndicator";
import { getHealth, predictImage, type PredictionResponse } from "./lib/api";

const maxFileSize = 10 * 1024 * 1024;
const allowedExtensions = new Set(["jpg", "jpeg", "png", "webp", "bmp"]);
const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/bmp",
]);

function validateFile(file: File): string | null {
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (!extension || !allowedExtensions.has(extension)) {
    return "Unsupported format. Choose a JPEG, PNG, WEBP, or BMP image.";
  }
  if (file.type && !allowedMimeTypes.has(file.type.toLowerCase())) {
    return "This file does not appear to be a supported image format.";
  }
  if (file.size === 0) return "This file is empty. Choose another image.";
  if (file.size > maxFileSize) return "Image exceeds the 10 MB upload limit.";
  return null;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export default function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>("checking");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [validationError, setValidationError] = useState("");
  const [requestError, setRequestError] = useState("");
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let active = true;
    let intervalId: number;

    const checkHealth = async () => {
      try {
        const health = await getHealth();
        if (active) {
          setApiStatus(
            health.status === "healthy" && health.model_loaded ? "online" : "offline",
          );
        }
      } catch {
        if (active) setApiStatus("offline");
      }
    };

    void checkHealth();
    intervalId = window.setInterval(() => void checkHealth(), 60_000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function selectFile(nextFile: File | null) {
    setValidationError("");
    setRequestError("");
    if (!nextFile) {
      setFile(null);
      setPrediction(null);
      return;
    }
    const error = validateFile(nextFile);
    if (error) {
      setFile(null);
      setPrediction(null);
      setValidationError(error);
      return;
    }
    setPrediction(null);
    setFile(nextFile);
  }

  async function runPrediction() {
    if (!file) return;
    setRequestError("");
    setIsLoading(true);
    try {
      const result = await predictImage(file);
      if (
        !["NORMAL", "PNEUMONIA"].includes(result.predicted_label) ||
        !Number.isFinite(result.pneumonia_probability) ||
        result.pneumonia_probability < 0 ||
        result.pneumonia_probability > 1 ||
        !Number.isFinite(result.threshold) ||
        result.threshold < 0 ||
        result.threshold > 1
      ) {
        throw new Error("The API returned an unexpected prediction response.");
      }
      setPrediction(result);
    } catch (error) {
      setRequestError(errorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  function reset() {
    setFile(null);
    setPrediction(null);
    setValidationError("");
    setRequestError("");
  }

  return (
    <div className="app-shell min-h-screen">
      <header className="site-header">
        <a className="brand" href="#" aria-label="SwasthyaScan home">
          <ResearchMark />
          <span className="brand-name">Swasthya<span>Scan</span></span>
          <span className="brand-divider" />
          <span className="brand-context">RESEARCH</span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#workspace">Workspace</a>
          <a href="#about">About the research</a>
        </nav>
        <StatusIndicator status={apiStatus} />
      </header>

      <main>
        <section className="hero-section" id="about">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="kicker-line" />
              EXPLAINABLE AI · CHEST IMAGING
            </div>
            <h1>
              Looking closer.
              <br />
              <span>Learning responsibly.</span>
            </h1>
            <p className="hero-description">
              Explore how a research-stage neural network classifies chest X-ray
              images—and how we study its behavior.
            </p>
            <a className="hero-link" href="#workspace">
              Open research workspace <ChevronRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-orbit orbit-outer" />
            <div className="visual-orbit orbit-inner" />
            <div className="visual-crosshair crosshair-horizontal" />
            <div className="visual-crosshair crosshair-vertical" />
            <div className="visual-scan">
              <ScanLine size={108} strokeWidth={0.75} />
            </div>
            <span className="visual-coordinate coordinate-top">MODEL / 01</span>
            <span className="visual-coordinate coordinate-bottom">224 × 224 PX</span>
            <span className="visual-coordinate coordinate-right">RESEARCH MODE</span>
          </div>
        </section>

        <section className="disclaimer-banner" aria-label="Research disclaimer">
          <span className="disclaimer-icon">
            <ShieldAlert size={18} aria-hidden="true" />
          </span>
          <p>
            <strong>Research prototype — not for clinical use.</strong>{" "}
            SwasthyaScan is not clinically validated. Results are not a diagnosis
            and must not inform medical decisions.
          </p>
          <BadgeInfo className="disclaimer-end-icon" size={17} aria-hidden="true" />
        </section>

        <section className="workspace-section" id="workspace">
          <div className="section-heading">
            <div>
              <span className="section-index">01 / INFERENCE</span>
              <h2>Research workspace</h2>
              <p>Submit one image to view the model’s raw classification output.</p>
            </div>
            <div className="session-tag">
              <span className="session-dot" />
              SESSION · EPHEMERAL
            </div>
          </div>

          <div className="workspace-grid">
            <section className="upload-panel" aria-labelledby="upload-heading">
              <div className="panel-heading">
                <span className="panel-step">A</span>
                <div>
                  <h3 id="upload-heading">Choose an X-ray</h3>
                  <p>Use a chest X-ray image you have permission to analyze.</p>
                </div>
              </div>

              <ImageDropzone
                file={file}
                previewUrl={previewUrl}
                disabled={isLoading}
                onSelect={selectFile}
              />
              <div className="upload-meta">
                <span><Check size={13} aria-hidden="true" /> JPEG, PNG, WEBP, BMP</span>
                <span><Check size={13} aria-hidden="true" /> Up to 10 MB</span>
              </div>

              {validationError && (
                <p className="inline-error" role="alert">{validationError}</p>
              )}
              {requestError && (
                <p className="inline-error" role="alert">{requestError}</p>
              )}

              {!prediction && (
                <button
                  className="button button-primary analyze-button"
                  type="button"
                  onClick={() => void runPrediction()}
                  disabled={!file || isLoading}
                >
                  {isLoading ? (
                    <>
                      <LoaderCircle className="spin" size={17} aria-hidden="true" />
                      Running inference
                    </>
                  ) : (
                    <>
                      <Upload size={16} aria-hidden="true" />
                      Run research inference
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </>
                  )}
                </button>
              )}
              {isLoading && (
                <p className="loading-caption" role="status">
                  <Clock3 size={14} aria-hidden="true" />
                  Sending image to the configured API. Processing may take a moment if it is waking up.
                </p>
              )}
            </section>

            <section className="output-panel" aria-labelledby="output-heading">
              <div className="panel-heading">
                <span className="panel-step">B</span>
                <div>
                  <h3 id="output-heading">Model output</h3>
                  <p>Classification and threshold from this inference.</p>
                </div>
              </div>

              {prediction ? (
                <PredictionResult prediction={prediction} onReset={reset} />
              ) : (
                <div className={`empty-result ${isLoading ? "empty-loading" : ""}`}>
                  <div className="empty-art">
                    {isLoading ? (
                      <LoaderCircle className="spin" size={27} aria-hidden="true" />
                    ) : (
                      <ScanLine size={28} strokeWidth={1.4} aria-hidden="true" />
                    )}
                  </div>
                  <h4>{isLoading ? "Analyzing image" : "Your result will appear here"}</h4>
                  <p>
                    {isLoading
                      ? "The model is processing the uploaded image."
                      : "Choose an image and run inference to see the model output."}
                  </p>
                  <span className="waiting-indicator">
                    <span />
                    {isLoading ? "INFERENCE IN PROGRESS" : "AWAITING IMAGE"}
                  </span>
                </div>
              )}
            </section>
          </div>
        </section>

        <section className="privacy-strip" aria-label="Privacy and model information">
          <div className="privacy-item">
            <LockKeyhole size={17} aria-hidden="true" />
            <span><strong>No image storage</strong><small>Images are sent for inference only.</small></span>
          </div>
          <div className="privacy-separator" />
          <div className="privacy-item">
            <BookOpenText size={17} aria-hidden="true" />
            <span><strong>Research context</strong><small>Explore methods and limitations below.</small></span>
          </div>
          <a href="https://swasthyascan-7kgi.onrender.com/docs" target="_blank" rel="noreferrer">
            API reference <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </section>

        <section className="research-note">
          <div className="note-marker"><ArrowDown size={16} aria-hidden="true" /></div>
          <div>
            <span className="section-index">02 / CONTEXT</span>
            <h2>A tool for investigation, not interpretation.</h2>
            <p>
              This prototype explores classification behavior in a custom
              convolutional neural network. A probability is the model’s output
              for a given input—not a clinically validated measure of a person’s
              health. Model performance may vary across images and populations.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#" aria-label="SwasthyaScan home">
          <ResearchMark />
          <span className="brand-name">Swasthya<span>Scan</span></span>
        </a>
        <p>Built for careful research. Never a substitute for clinical judgment.</p>
        <div className="footer-links">
          <a href="https://github.com/anubhavsingh23906-code/SwasthyaScan" target="_blank" rel="noreferrer">
            <Github size={15} aria-hidden="true" /> GitHub
          </a>
          <a href="https://swasthyascan-7kgi.onrender.com/docs" target="_blank" rel="noreferrer">
            API docs <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
      <span className="sr-only" aria-live="polite">
        {apiStatus === "online" ? "API connection established." : ""}
      </span>
    </div>
  );
}
