import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent, KeyboardEvent } from "react";
import { FileImage, FolderOpen, ImagePlus, X } from "lucide-react";

interface ImageDropzoneProps {
  file: File | null;
  previewUrl: string | null;
  disabled: boolean;
  onSelect: (file: File | null) => void;
}

export function ImageDropzone({
  file,
  previewUrl,
  disabled,
  onSelect,
}: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function openPicker() {
    if (!disabled) inputRef.current?.click();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPicker();
    }
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    if (!disabled) onSelect(event.dataTransfer.files[0] ?? null);
  }

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    onSelect(event.target.files?.[0] ?? null);
    event.target.value = "";
  }

  return (
    <div
      className={`dropzone ${isDragging ? "dropzone-active" : ""} ${file ? "dropzone-filled" : ""}`}
      onDragEnter={(event) => {
        event.preventDefault();
        if (!disabled) setIsDragging(true);
      }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsDragging(false);
        }
      }}
      onDrop={onDrop}
    >
      {previewUrl && file ? (
        <div className="image-preview">
          <img src={previewUrl} alt={`Selected chest X-ray: ${file.name}`} />
          <div className="image-preview-meta">
            <span className="file-name">
              <FileImage size={15} aria-hidden="true" />
              {file.name}
            </span>
            <span className="file-size">
              {(file.size / (1024 * 1024)).toFixed(2)} MB
            </span>
          </div>
          {!disabled && (
            <button
              className="remove-file"
              type="button"
              aria-label="Remove selected image"
              onClick={() => onSelect(null)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      ) : (
        <div
          className="dropzone-prompt"
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-label="Choose a chest X-ray image or drag it here"
          aria-disabled={disabled}
          onClick={openPicker}
          onKeyDown={onKeyDown}
        >
          <span className="upload-icon">
            {isDragging ? (
              <ImagePlus size={23} aria-hidden="true" />
            ) : (
              <FolderOpen size={23} aria-hidden="true" />
            )}
          </span>
          <span className="dropzone-title">
            {isDragging ? "Release to add your image" : "Drop your image here"}
          </span>
          <span className="dropzone-subtitle">
            or <span className="text-link">browse files</span> on your device
          </span>
          <span className="file-formats">JPEG · PNG · WEBP · BMP</span>
        </div>
      )}
      <input
        ref={inputRef}
        className="visually-hidden"
        type="file"
        accept=".jpg,.jpeg,.png,.webp,.bmp,image/jpeg,image/png,image/webp,image/bmp"
        onChange={onChange}
        disabled={disabled}
        aria-label="Select chest X-ray image"
      />
    </div>
  );
}
