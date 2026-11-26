"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { BowlIcon } from "@/components/icons";
import {
  IMAGE_SIZE_ERROR,
  IMAGE_TYPE_ERROR,
  isAllowedImageMime,
  MAX_IMAGE_BYTES,
} from "@/lib/image-upload";

export function ImageUploadField({
  currentUrl,
  label = "Product image",
  disabled,
  onFileSelected,
  onRemove,
}: {
  currentUrl: string;
  label?: string;
  disabled?: boolean;
  onFileSelected: (file: File) => void;
  onRemove: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const shownUrl = previewUrl ?? (currentUrl || null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    event.target.value = "";
    if (!file) return;

    if (!isAllowedImageMime(file.type)) {
      setError(IMAGE_TYPE_ERROR);
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError(IMAGE_SIZE_ERROR);
      return;
    }

    setError(null);
    setFileName(file.name);
    setPreviewUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return URL.createObjectURL(file);
    });
    onFileSelected(file);
  }

  function handleRemove() {
    setPreviewUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return null;
    });
    setFileName(null);
    setError(null);
    onRemove();
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-cocoa-800">{label}</span>

      <div className="flex h-full flex-col items-center gap-3 rounded-[1.5rem] border border-dashed border-cocoa-900/18 bg-peach-100/45 p-4">
        <div className="relative aspect-square w-full max-w-[13rem] overflow-hidden rounded-2xl border-2 border-white bg-peach-100 shadow-soft">
          {shownUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={shownUrl}
              alt="Product image preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="flex h-full w-full flex-col items-center justify-center gap-2 text-brand-700/45">
              <BowlIcon className="h-9 w-9" strokeWidth={1.3} />
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em]">
                No image yet
              </span>
            </span>
          )}
        </div>

        {fileName ? (
          <p className="max-w-full truncate text-xs text-cocoa-500">
            {fileName}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={disabled}
            className="rounded-full border border-cocoa-900/12 bg-white px-4 py-2 text-xs font-semibold text-cocoa-800 shadow-soft transition hover:border-brand-700/35 hover:text-brand-700 disabled:opacity-60"
          >
            {shownUrl ? "Change image" : "Upload image"}
          </button>
          {shownUrl ? (
            <button
              type="button"
              onClick={handleRemove}
              disabled={disabled}
              className="rounded-full px-3 py-2 text-xs font-semibold text-cocoa-500 transition hover:bg-brand-50 hover:text-brand-700 disabled:opacity-60"
            >
              Remove
            </button>
          ) : null}
        </div>

        <p className="text-[0.6875rem] text-cocoa-500">
          JPG, PNG or WebP · Max 5 MB
        </p>

        {error ? (
          <p role="alert" className="text-xs font-medium text-brand-700">
            {error}
          </p>
        ) : null}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={handleChange}
          disabled={disabled}
          aria-label="Choose product image"
        />
      </div>
    </div>
  );
}
