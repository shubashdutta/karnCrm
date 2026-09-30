import { useFormContext } from "react-hook-form"
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { InputField } from "@/components/extended-components/extended-input"
import { cn } from "@/lib/utils"
import type { CampaignFormSchemaType, CampaignBadgeType } from "../schema"
import { InputUploadImage } from "@/components/extended-components/input-upload-image"
import uploadImage from "@/hooks/use-upload-image"
import { toSlug } from "@/utils"
import ExtendedButton from "@/components/extended-components/extended-button"
import { InputTextarea } from "@/components/extended-components/input-textarea"

const BADGES: CampaignBadgeType[] = [
  "FESTIVAL",
  "FLASH_SALE",
  "EXCLUSIVE",
  "TRENDING",
  "LIMITED_TIME",
]

const COLOR_PRESETS = [
  "#8B5CF6", // Purple
  "#EF4444", // Red
  "#10B981", // Green
  "#2563EB", // Blue
  "#F59E0B", // Amber
]

// interface FileUploadBoxProps {
//   label: string
//   subLabel?: string
//   value?: string
//   onChange: (value: string) => void
// }

// const FileUploadBox = ({
//   label,
//   subLabel = "Business Logo",
//   onChange,
// }: FileUploadBoxProps) => {
//   return (
//     <div className="space-y-1.5">
//       <h4 className="text-sm font-semibold text-slate-800">{label}</h4>
//       <p className="text-xs text-slate-500">
//         {subLabel} <span className="text-red-500">*</span>
//       </p>
//       <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/30 p-6 text-center transition-colors hover:bg-slate-50">
//         <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-primary-500">
//           <Upload className="h-5 w-5" />
//         </div>
//         <p className="text-sm font-medium text-slate-800">
//           Drop files here or click to upload
//         </p>
//         <p className="mt-1 text-xs text-slate-400">
//           PNG, JPG, WEBP, GIF, MP4 · Max 50MB per file · Up to 20 images
//         </p>
//         <Button
//           type="button"
//           variant="outline"
//           onClick={() => {
//             // Trigger your custom file upload handler here
//           }}
//           className="mt-4 border-purple-200 bg-purple-50 text-xs font-medium text-primary-500 hover:bg-purple-100 hover:text-purple-700"
//         >
//           Browse Files
//         </Button>
//       </div>
//     </div>
//   )
// }

export const CampaignBasicForm = () => {
  const form = useFormContext<CampaignFormSchemaType>()

  return (
    <div className="space-y-8 rounded-xl bg-white p-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Campaign Details
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Set up the identity and appearance of your campaign.
        </p>
      </div>

      {/* Name and Slug inputs */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InputField
          name="name"
          label="Campaign Name"
          placeholder="Campaign Name"
        />
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <InputField<CampaignFormSchemaType>
              name="slug"
              label="Slug"
              placeholder="url-friendly-identifier"
            />
          </div>
          <ExtendedButton
            disabled={!form.watch("name")}
            type="button"
            variant="outline"
            text="Auto Generate"
            className="mt-6 h-11"
            onClick={() =>
              form.setValue("slug", toSlug(form.watch("name") ?? ""), {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
              })
            }
          />
        </div>
      </div>

      <InputTextarea
        name="description"
        label="Description"
        placeholder="Description"
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <InputUploadImage name="bannerImage" onUpload={uploadImage} />

        <InputUploadImage name="bannerThumbnail" onUpload={uploadImage} />
      </div>

      {/* Badge & Color Picker */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Campaign Badge Selection */}
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className="text-sm font-semibold text-slate-800">
                Campaign Badge
              </FormLabel>
              <FormControl>
                <div className="flex flex-wrap gap-2">
                  {BADGES.map((badge) => {
                    const isSelected = field.value === badge
                    return (
                      <button
                        key={badge}
                        type="button"
                        onClick={() => field.onChange(badge)}
                        className={cn(
                          "rounded-lg border px-3 py-1.5 text-xs font-medium transition-all select-none",
                          isSelected
                            ? "border-purple-600 bg-purple-50 text-primary-500"
                            : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                        )}
                      >
                        {badge}
                      </button>
                    )
                  })}
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Campaign Theme Color Picker */}
        <FormField
          control={form.control}
          name="themeColor"
          render={({ field }) => (
            <FormItem className="space-y-2">
              <FormLabel className="text-sm font-semibold text-slate-800">
                Campaign Theme Color
              </FormLabel>
              <FormControl>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div
                      className="h-10 w-10 rounded-lg border border-slate-300"
                      style={{ backgroundColor: field.value || "#2489EB" }}
                    />
                    <Input
                      type="text"
                      value={field.value || "#2489EB"}
                      onChange={(e) => field.onChange(e.target.value)}
                      className="h-10 w-28 border-slate-300 font-mono text-xs uppercase"
                    />
                  </div>

                  <div className="flex items-center space-x-2 pl-2">
                    {COLOR_PRESETS.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => field.onChange(color)}
                        className="h-7 w-7 rounded-full border border-black/10 transition-transform hover:scale-110 active:scale-95"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  )
}
