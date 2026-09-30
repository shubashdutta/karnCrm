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

// {
//   "mediaId": "00000000-0000-4000-8000-000000000001",
//   "entityType": "PRODUCT",
//   "entityId": "00000000-0000-4000-8000-000000000002",
//   "purpose": "GALLERY",
//   "isPrimary": true,
//   "sortOrder": 1
// }
