import { useFormContext } from "react-hook-form"
import { FiCheckCircle } from "react-icons/fi"
import { InputField } from "@/components/extended-components/extended-input"
import { InputTextarea } from "@/components/extended-components/input-textarea"
import type { ProductFormSchemaType } from "../schema"

export function Step4SEOAndVisibility() {
  const form = useFormContext<ProductFormSchemaType>()
  const metaTitle = form.watch("metaTitle")
  const metaDescription = form.watch("metaDescription")
  const slug = form.watch("slug")
  const featured = form.watch("featured")
  const newArrival = form.watch("newArrival")

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-gray-800">SEO Settings</h2>
        <p className="text-xs text-gray-400">
          Optimize search engine metadata and visibility
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* SEO Score Visual Gauge */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 text-center">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <svg
              className="h-full w-full -rotate-90 transform"
              viewBox="0 0 36 36"
            >
              <path
                className="text-emerald-200"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-emerald-500"
                strokeDasharray="100, 100"
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-xl font-extrabold text-emerald-600">
              100
            </span>
          </div>
          <span className="mt-2 text-xs font-bold text-emerald-700">Good</span>

          <ul className="mt-3 w-full space-y-1 text-left text-[11px] text-emerald-700">
            <li className="flex items-center gap-1">
              <FiCheckCircle /> Meta title length optimal
            </li>
            <li className="flex items-center gap-1">
              <FiCheckCircle /> Meta description present
            </li>
            <li className="flex items-center gap-1">
              <FiCheckCircle /> Clean URL Slug
            </li>
          </ul>
        </div>

        {/* SEO Inputs */}
        <div className="space-y-3 md:col-span-2">
          <InputField<ProductFormSchemaType>
            name="metaTitle"
            label="Meta Title"
            placeholder="Meta title"
          />
          <InputTextarea<ProductFormSchemaType>
            name="metaDescription"
            label="Meta Description"
            placeholder="Meta description"
          />
          <InputField<ProductFormSchemaType>
            name="slug"
            label="URL Slug"
            placeholder="url-friendly-identifier"
          />
        </div>
      </div>

      {/* Dynamic Google SERP Snippet Preview Card */}
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
        <span className="mb-2 block text-xs font-semibold tracking-wider text-gray-400 uppercase">
          Google Search Preview
        </span>
        <h4 className="cursor-pointer text-sm font-medium text-blue-700 hover:underline">
          {metaTitle}
        </h4>
        <p className="my-0.5 text-xs text-emerald-700">
          yourstore.com &gt; products &gt; {slug}
        </p>
        <p className="line-clamp-2 text-xs text-gray-600">{metaDescription}</p>
      </div>

      {/* Marketing Badges & Visibility Toggles */}
      <div className="space-y-3 border-t border-gray-100 pt-4">
        <h3 className="text-sm font-bold text-gray-800">
          Marketing & Visibility
        </h3>

        <div className="space-y-2">
          <label className="flex items-center justify-between text-xs font-medium text-gray-700">
            <span>Featured</span>
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => form.setValue("featured", e.target.checked)}
              className="rounded accent-purple-600"
            />
          </label>
          <label className="flex items-center justify-between text-xs font-medium text-gray-700">
            <span>New arrival</span>
            <input
              type="checkbox"
              checked={newArrival}
              onChange={(e) => form.setValue("newArrival", e.target.checked)}
              className="rounded accent-purple-600"
            />
          </label>
        </div>
      </div>
    </div>
  )
}
