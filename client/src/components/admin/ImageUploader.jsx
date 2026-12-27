import { useState, useRef, useEffect, useCallback } from "react";
import {
  FaCloudUploadAlt,
  FaTimes,
  FaExclamationCircle,
  FaSpinner,
  FaImage,
} from "react-icons/fa";

/* ---------- Unique id generator ---------- */
let idCounter = 0;
const nextId = () => `img-${Date.now()}-${++idCounter}`;

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function UploaderStyles() {
  return (
    <style>{`
      .imgup { width: 100%; }

      /* ---------- LABEL ---------- */
      .imgup__label {
        display: block;
        margin-bottom: 0.5rem;
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-primary);
      }
      .imgup__label span {
        color: var(--sc-danger);
        margin-left: 0.125rem;
      }

      /* ---------- DROPZONE ---------- */
      .imgup__dropzone {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        min-height: 160px;
        padding: 1.5rem;
        border: 2px dashed var(--sc-border);
        border-radius: var(--sc-radius-lg);
        background: var(--sc-light);
        cursor: pointer;
        transition: border-color var(--sc-transition),
          background var(--sc-transition),
          transform var(--sc-transition);
        text-align: center;
      }
      .imgup__dropzone:hover:not(.is-disabled),
      .imgup__dropzone:focus-visible {
        border-color: var(--sc-accent);
        background: rgba(196, 154, 85, 0.06);
        outline: none;
      }
      .imgup__dropzone.is-dragging {
        border-color: var(--sc-accent);
        background: rgba(196, 154, 85, 0.12);
        transform: scale(1.01);
      }
      .imgup__dropzone.is-disabled {
        opacity: 0.6;
        cursor: not-allowed;
        pointer-events: none;
      }

      .imgup__input {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        cursor: pointer;
        pointer-events: none;
      }

      .imgup__icon {
        font-size: 2rem;
        color: var(--sc-accent);
      }
      .imgup__text {
        font-size: 0.9375rem;
        color: var(--sc-ink);
        line-height: 1.5;
      }
      .imgup__text strong {
        color: var(--sc-primary);
        font-weight: 600;
      }
      .imgup__hint {
        font-size: 0.75rem;
        color: var(--sc-gray);
        font-weight: 500;
      }

      /* ---------- UPLOADING ---------- */
      .imgup__uploading {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        color: var(--sc-primary);
        font-size: 0.875rem;
        font-weight: 600;
      }
      .imgup__spinner {
        font-size: 1.5rem;
        color: var(--sc-accent);
        animation: imgup-spin 0.8s linear infinite;
      }
      @keyframes imgup-spin {
        to { transform: rotate(360deg); }
      }

      /* ---------- ERROR ---------- */
      .imgup__error {
        display: flex;
        align-items: flex-start;
        gap: 0.5rem;
        margin-top: 0.625rem;
        padding: 0.5rem 0.75rem;
        background: #FDECEA;
        border: 1px solid #F5C2BE;
        border-radius: var(--sc-radius-sm);
        color: #B71C1C;
        font-size: 0.8125rem;
        font-weight: 500;
        line-height: 1.4;
      }
      .imgup__error svg {
        flex-shrink: 0;
        margin-top: 0.125rem;
        font-size: 0.75rem;
        color: var(--sc-danger);
      }

      /* ---------- PREVIEWS ---------- */
      .imgup__previews {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 0.75rem;
        margin-top: 1rem;
      }

      .imgup__preview {
        position: relative;
        aspect-ratio: 1 / 1;
        border-radius: var(--sc-radius);
        overflow: hidden;
        background: var(--sc-light);
        border: 1px solid var(--sc-border);
        box-shadow: var(--sc-shadow-sm);
        transition: transform var(--sc-transition),
          box-shadow var(--sc-transition);
      }
      .imgup__preview:hover {
        transform: translateY(-2px);
        box-shadow: var(--sc-shadow);
      }
      .imgup__preview img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .imgup__remove {
        position: absolute;
        top: 0.5rem;
        right: 0.5rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        background: rgba(23, 35, 44, 0.85);
        border: none;
        border-radius: 50%;
        color: var(--sc-white);
        font-size: 0.6875rem;
        cursor: pointer;
        transition: background var(--sc-transition),
          transform var(--sc-transition);
        backdrop-filter: blur(4px);
        z-index: 1;
      }
      .imgup__remove:hover {
        background: var(--sc-danger);
        transform: scale(1.1);
      }

      .imgup__preview-name {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        padding: 0.375rem 0.5rem;
        background: linear-gradient(
          180deg,
          transparent 0%,
          rgba(23, 35, 44, 0.85) 100%
        );
        color: var(--sc-white);
        font-size: 0.6875rem;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 575px) {
        .imgup__dropzone { min-height: 130px; padding: 1rem; }
        .imgup__icon { font-size: 1.5rem; }
        .imgup__text { font-size: 0.875rem; }
        .imgup__previews {
          grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
          gap: 0.5rem;
        }
      }
    `}</style>
  );
}

/* ============================================================
   IMAGE UPLOADER
   ------------------------------------------------------------
   Props:
     value        : array of { id, url, name?, size?, file? }
     onChange     : (newArray) => void
     maxFiles     : max number of images (default 1)
     maxSizeMB    : max size per image (default 5)
     accept       : accept attribute (default "image/*")
     multiple     : allow multi-select (default false)
     label        : field label (optional)
     hint         : helper text (optional)
     disabled     : disabled state
     required     : shows red asterisk on label

   Behaviour:
     • Click or drag & drop to upload
     • Validates file type & size
     • Shows previews with remove buttons
     • Revokes object URLs on unmount / removal
     • Simulates async upload (400ms) for realistic UX
   ============================================================ */
export default function ImageUploader({
  value = [],
  onChange = () => {},
  maxFiles = 1,
  maxSizeMB = 5,
  accept = "image/*",
  multiple = false,
  label = "",
  hint = "",
  disabled = false,
  required = false,
}) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef(null);
  const objectUrlsRef = useRef(new Set());

  /* Cleanup all created object URLs on unmount */
  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  /* ---------- Process selected files ---------- */
  const processFiles = useCallback(
    (fileList) => {
      setError("");
      const files = Array.from(fileList);

      if (files.length === 0) return;

      /* Validate each file */
      const validFiles = [];
      const errors = [];

      for (const file of files) {
        if (!file.type.startsWith("image/")) {
          errors.push(`${file.name}: not an image file`);
          continue;
        }
        if (file.size > maxSizeMB * 1024 * 1024) {
          errors.push(
            `${file.name}: exceeds ${maxSizeMB}MB limit (${(
              file.size /
              1024 /
              1024
            ).toFixed(1)}MB)`
          );
          continue;
        }
        validFiles.push(file);
      }

      if (errors.length > 0) {
        setError(errors.join(". "));
      }

      /* Enforce maxFiles */
      const remaining = maxFiles - value.length;
      const toAdd = validFiles.slice(0, remaining);

      if (toAdd.length === 0) {
        if (validFiles.length > remaining && remaining > 0) {
          setError(
            `Maximum ${maxFiles} image${
              maxFiles > 1 ? "s" : ""
            } allowed. ${validFiles.length - remaining} skipped.`
          );
        } else if (remaining <= 0) {
          setError(
            `Maximum ${maxFiles} image${maxFiles > 1 ? "s" : ""} allowed.`
          );
        }
        return;
      }

      if (validFiles.length > toAdd.length && remaining > 0) {
        setError(
          `Maximum ${maxFiles} image${
            maxFiles > 1 ? "s" : ""
          } allowed. ${validFiles.length - toAdd.length} skipped.`
        );
      }

      /* Simulate async upload */
      setUploading(true);
      setTimeout(() => {
        const newImages = toAdd.map((file) => {
          const url = URL.createObjectURL(file);
          objectUrlsRef.current.add(url);
          return {
            id: nextId(),
            url,
            name: file.name,
            size: file.size,
            file,
          };
        });

        onChange([...value, ...newImages]);
        setUploading(false);
      }, 400);
    },
    [value, onChange, maxFiles, maxSizeMB]
  );

  /* ---------- Handlers ---------- */
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
      e.target.value = "";
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (disabled || uploading) return;
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!disabled && !uploading) setDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragging(false);
  };

  const handleClick = () => {
    if (!disabled && !uploading) inputRef.current?.click();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  const handleRemove = (id) => {
    const removed = value.find((v) => v.id === id);
    if (removed && removed.url && removed.url.startsWith("blob:")) {
      URL.revokeObjectURL(removed.url);
      objectUrlsRef.current.delete(removed.url);
    }
    onChange(value.filter((v) => v.id !== id));
    setError("");
  };

  const canAddMore = multiple ? value.length < maxFiles : value.length === 0;
  const showDropzone = canAddMore;

  /* ---------- RENDER ---------- */
  return (
    <>
      <UploaderStyles />

      <div className="imgup">
        {label && (
          <label className="imgup__label">
            {label}
            {required && <span>*</span>}
          </label>
        )}

        {/* Dropzone */}
        {showDropzone && (
          <div
            className={`imgup__dropzone ${
              dragging ? "is-dragging" : ""
            } ${disabled ? "is-disabled" : ""}`}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-label={label || "Upload images"}
            aria-disabled={disabled}
          >
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              multiple={multiple}
              onChange={handleFileChange}
              className="imgup__input"
              disabled={disabled}
              tabIndex={-1}
            />

            {uploading ? (
              <div className="imgup__uploading">
                <FaSpinner className="imgup__spinner" />
                <span>Uploading…</span>
              </div>
            ) : (
              <>
                <FaCloudUploadAlt className="imgup__icon" />
                <div className="imgup__text">
                  <strong>Click to upload</strong> or drag and drop
                </div>
                {hint && <div className="imgup__hint">{hint}</div>}
              </>
            )}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="imgup__error" role="alert">
            <FaExclamationCircle /> {error}
          </div>
        )}

        {/* Previews */}
        {value.length > 0 && (
          <div className="imgup__previews">
            {value.map((img) => (
              <div key={img.id} className="imgup__preview">
                <img
                  src={img.url}
                  alt={img.name || "Uploaded image"}
                  loading="lazy"
                />
                <button
                  type="button"
                  className="imgup__remove"
                  onClick={() => handleRemove(img.id)}
                  aria-label={`Remove ${img.name || "image"}`}
                  title="Remove"
                >
                  <FaTimes />
                </button>
                {img.name && (
                  <div className="imgup__preview-name" title={img.name}>
                    {img.name}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}