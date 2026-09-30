export interface IMedia {
  id: string
  fileName: string
  originalName: string
  url: string
  type: string
  mimeType: string
  extension: string
  size: number
}

export const Type = [
  { value: "IMAGE", label: "Image" },
  { value: "VIDEO", label: "Video" },
  { value: "AUDIO", label: "Audio" },
  { value: "DOCUMENT", label: "Document" },
  { value: "OTHER", label: "Other" },
] as const

export type MediaType = (typeof Type)[number]["value"]
