import { Check, CircleHelp, RotateCcw } from "lucide-react";
import type { PredictionResponse } from "../lib/api";

interface PredictionResultProps {
  prediction: PredictionResponse;
  onReset: () => void;
}

export function PredictionResult({
  prediction,
  onReset,
}: PredictionResultProps) {
  const isPneumonia = prediction.predicted_label === "PNEUMONIA";
  const percentage = (prediction.pneumonia_probability * 100).toFixed(1);

  return (
    <section className="result-card" aria-labelledby="result-heading" aria-live="polite">
      <div className="result-topline">
        <span className="eyebrow">
          <Check size={14} aria-hidden="true" />
          INFERENCE COMPLETE
        </span>
        <span className="result-model">ChestXrayCNN</span>
      </div>
      <h2 id="result-heading">Model output</h2>
      <div className={`label-result ${isPneumonia ? "label-pneumonia" : "label-normal"}`}>
        <span className="result-dot" aria-hidden="true" />
        <span>{prediction.predicted_label}</span>
      </div>

      <div className="probability-block">
        <div className="probability-heading">
          <span>Pneumonia model probability</span>
          <strong>{percentage}%</strong>
        </div>
        <div
          className="probability-track"
          role="progressbar"
          aria-label="Pneumonia model probability"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Number(percentage)}
        >
          <span
            className="probability-fill"
            style={{ width: `${Math.min(100, Math.max(0, prediction.pneumonia_probability * 100))}%` }}
          />
        </div>
        <div className="threshold-row">
          <span>Classification threshold</span>
          <span>{(prediction.threshold * 100).toFixed(0)}%</span>
        </div>
      </div>

      <p className="probability-note">
        <CircleHelp size={15} aria-hidden="true" />
        A model output, not a clinically validated risk estimate.
      </p>
      <button className="button button-secondary reset-button" type="button" onClick={onReset}>
        <RotateCcw size={16} aria-hidden="true" />
        Analyze another image
      </button>
    </section>
  );
}
