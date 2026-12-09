"use client"

import React, { useEffect, useRef, useState } from "react"
import { ImagePlus, Link2, Trash2, Upload } from "lucide-react"
import { cn } from "@/lib/utils"
import { useUploadCMSImage } from "@/pages/category/hooks/useCms"

interface ImageUploadFieldProps {
  value?: string | null
  onChange: (url: string) => void
  onUpload?: (file: File) => Promise<string> | string
  label?: string
  placeholder?: string
  accept?: string
  maxSizeMB?: number
  className?: string
  disabled?: boolean
}

function extractUploadedUrl(res: unknown): string {
  if (typeof res === "string") return res
  if (res && typeof res === "object") {
    const obj = res as Record<string, any>
    return (
      obj?.data?.data?.url ??
      obj?.data?.url ??
      obj?.url ??
      (typeof obj?.data === "string" ? obj.data : "")
    )
  }
  return ""
}

export function ImageUploadField({
  value = "",
  onChange,
  onUpload,
  label = "Image",
  placeholder = "https://example.com/image.jpg",
  accept = "image/*",
  maxSizeMB = 5,
  className,
  disabled = false,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [localPreview, setLocalPreview] = useState<string>("")
  const [error, setError] = useState<string>("")
  const [showUrlInput, setShowUrlInput] = useState(false)

  const { mutate: uploadFile, isPending: isUploading } = useUploadCMSImage()

  useEffect(() => {
    return () => {
      if (localPreview.startsWith("blob:")) {
        URL.revokeObjectURL(localPreview)
      }
    }
  }, [localPreview])

  const previewSrc = localPreview || value || ""

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ""
    if (!file) return

    setError("")

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.")
      return
    }

    const sizeInMB = file.size / (1024 * 1024)
    if (sizeInMB > maxSizeMB) {
      setError(`Image must be ${maxSizeMB}MB or smaller.`)
      return
    }

    const blobUrl = URL.createObjectURL(file)
    setLocalPreview(blobUrl)

    if (onUpload) {
      Promise.resolve(onUpload(file))
        .then((uploadedUrl) => {
          const finalUrl = extractUploadedUrl(uploadedUrl)
          if (!finalUrl) {
            throw new Error("Upload succeeded but no image URL was returned.")
          }
          onChange(finalUrl)
          setLocalPreview("")
        })
        .catch((err) => {
          setLocalPreview("")
          setError(
            err instanceof Error
              ? err.message
              : "Failed to upload image. Try again."
          )
        })
      return
    }

    uploadFile(file, {
      onSuccess: (res) => {
        const uploadedUrl = extractUploadedUrl(res)
        if (!uploadedUrl) {
          setLocalPreview("")
          setError("Upload succeeded but no image URL was returned.")
          return
        }
        onChange(uploadedUrl)
        setLocalPreview("")
      },
      onError: (err) => {
        setLocalPreview("")
        setError(
          err instanceof Error
            ? err.message
            : "Failed to upload image. Try again."
        )
      },
    })
  }

  const handleClear = () => {
    setError("")
    if (localPreview.startsWith("blob:")) {
      URL.revokeObjectURL(localPreview)
    }
    setLocalPreview("")
    onChange("")
  }

  return (
    <div className={cn("space-y-2.5", className)}>
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-semibold text-[#143625]">{label}</label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={disabled || isUploading}
            onClick={() => setShowUrlInput((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#00652c] hover:underline disabled:opacity-50"
          >
            <Link2 className="h-3.5 w-3.5" />
            <span>{showUrlInput ? "Hide URL" : "Paste URL"}</span>
          </button>
          {previewSrc && (
            <button
              type="button"
              disabled={disabled || isUploading}
              onClick={handleClear}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-red-600 hover:underline disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Remove</span>
            </button>
          )}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        disabled={disabled || isUploading}
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="overflow-hidden rounded-xl border border-[#DCEAD9] bg-[#F5F9F6]">
        {previewSrc ? (
          <div className="group relative aspect-video w-full bg-black/5">
            <img
              src={previewSrc}
              alt={label}
              onError={() => {
                if (!isUploading) {
                  setError("Could not load preview from this image URL.")
                }
              }}
              className="h-full w-full object-cover"
            />

            {isUploading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/45 text-xs font-semibold text-white">
                Uploading image…
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 via-black/35 to-transparent p-3">
              <span className="truncate text-xs text-white/90">
                {isUploading ? "Uploading…" : value || "Local preview"}
              </span>
              <button
                type="button"
                disabled={disabled || isUploading}
                onClick={() => inputRef.current?.click()}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#143625] shadow-xs transition hover:bg-[#F5F9F6] disabled:opacity-50"
              >
                <Upload className="h-3.5 w-3.5 text-[#00652c]" />
                <span>Replace</span>
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={disabled || isUploading}
            onClick={() => inputRef.current?.click()}
            className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 px-4 py-8 text-center transition hover:bg-[#EAF3EC] disabled:opacity-50"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#00652c] shadow-2xs">
              <ImagePlus className="h-5 w-5" />
            </div>
            <div className="text-sm font-semibold text-[#143625]">
              {isUploading ? "Uploading image…" : "Click to upload an image"}
            </div>
            <p className="text-xs text-[#143625]/60">
              PNG, JPG, WEBP up to {maxSizeMB}MB — or paste a direct URL
            </p>
          </button>
        )}
      </div>

      {showUrlInput && (
        <input
          type="url"
          value={value ?? ""}
          disabled={disabled || isUploading}
          placeholder={placeholder}
          onChange={(e) => {
            setError("")
            setLocalPreview("")
            onChange(e.target.value)
          }}
          className="w-full rounded-lg border border-[#DCEAD9] bg-white px-3 py-2 text-sm text-[#143625] focus:border-[#00652c] focus:outline-none"
        />
      )}

      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}

export default ImageUploadField
