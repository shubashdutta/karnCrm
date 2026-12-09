"use client"

import React, { useEffect, useMemo } from "react"
import {
  Controller,
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form"
import { Plus, Trash2 } from "lucide-react"
import uploadImage from "@/hooks/use-upload-image"
import ImageUploadField from "../common/image-upload-field"
import { CreateCMsPage } from "@/pages/category/hooks/useCms"

export type CmsPayload = Record<string, any>

interface CmsFromPageProps {
  data?: CmsPayload | null
  pageType?: string
  isSubmitting?: boolean
  submitText?: string
  onSubmit?: (values: CmsPayload) => void
}

const META_KEYS = new Set(["message", "statusCode", "success", "data"])

function isPlainObject(val: unknown): val is Record<string, any> {
  return typeof val === "object" && val !== null && !Array.isArray(val)
}

function formatLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]+/g, " ")
    .replace(/^./, (s) => s.toUpperCase())
    .trim()
}

function isImageField(key: string, val: unknown): boolean {
  const lowerKey = key.toLowerCase()
  const matchesKey =
    lowerKey.includes("image") ||
    lowerKey.includes("banner") ||
    lowerKey.includes("avatar") ||
    lowerKey.includes("photo") ||
    lowerKey.includes("thumbnail") ||
    lowerKey.includes("icon") ||
    lowerKey.includes("logo")

  if (matchesKey) return true

  if (typeof val === "string") {
    return (
      /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(val) ||
      val.includes("/uploads/")
    )
  }

  return false
}

function toFormValues(source?: CmsPayload | null): CmsPayload {
  if (!source || !isPlainObject(source)) return {}

  const result: CmsPayload = {}
  for (const [key, val] of Object.entries(source)) {
    if (META_KEYS.has(key)) continue

    if (Array.isArray(val)) {
      result[key] = val.map((item) => {
        if (isPlainObject(item) || Array.isArray(item)) {
          return toFormValues(item)
        }
        return { value: item ?? "" }
      })
    } else if (isPlainObject(val)) {
      result[key] = toFormValues(val)
    } else {
      result[key] = val ?? ""
    }
  }
  return result
}

function fromFormValues(
  formVals: CmsPayload,
  original?: CmsPayload | null
): CmsPayload {
  const result: CmsPayload = {}

  for (const [key, val] of Object.entries(formVals)) {
    const origVal = original?.[key]

    if (Array.isArray(val)) {
      result[key] = val.map((entry, idx) => {
        if (
          entry &&
          typeof entry === "object" &&
          Object.keys(entry).length === 1 &&
          "value" in entry &&
          !isPlainObject(origVal?.[idx])
        ) {
          return entry.value
        }
        return fromFormValues(entry, Array.isArray(origVal) ? origVal[idx] : {})
      })
    } else if (isPlainObject(val)) {
      result[key] = fromFormValues(val, isPlainObject(origVal) ? origVal : {})
    } else {
      result[key] = val
    }
  }

  return result
}

function DynamicArrayField({
  fieldPath,
  label,
  sampleValue,
}: {
  fieldPath: string
  label: string
  sampleValue: any
}) {
  const { control, register } = useFormContext()
  const { fields, append, remove } = useFieldArray({
    control,
    name: fieldPath,
  })

  const isObjectArray = isPlainObject(sampleValue)

  const handleAdd = () => {
    if (isObjectArray) {
      const blankObj: Record<string, any> = {}
      for (const k of Object.keys(sampleValue)) {
        blankObj[k] = Array.isArray(sampleValue[k])
          ? []
          : isPlainObject(sampleValue[k])
            ? {}
            : ""
      }
      append(blankObj)
    } else {
      append({ value: "" })
    }
  }

  return (
    <div className="space-y-3 rounded-xl border border-[#DCEAD9] bg-[#F5F9F6]/60 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold tracking-wider text-[#143625] uppercase">
          {label} ({fields.length})
        </span>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#00652c] px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-[#166534]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Item</span>
        </button>
      </div>

      {fields.length === 0 ? (
        <p className="text-xs text-[#143625]/55">No items yet.</p>
      ) : (
        <div className="space-y-2.5">
          {fields.map((field, index) => {
            const itemPath = `${fieldPath}.${index}`

            if (!isObjectArray) {
              return (
                <div key={field.id} className="flex items-center gap-2">
                  <input
                    {...register(`${itemPath}.value`)}
                    className="w-full rounded-lg border border-[#DCEAD9] bg-white px-3 py-2 text-sm text-[#143625] focus:border-[#00652c] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    aria-label="Remove item"
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )
            }

            return (
              <div
                key={field.id}
                className="relative rounded-xl border border-[#DCEAD9] bg-white p-3.5 shadow-2xs"
              >
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#00652c]">
                    Item #{index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    aria-label="Remove item"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <DynamicFieldsGroup
                  basePath={itemPath}
                  source={sampleValue}
                  depth={2}
                />
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function DynamicFieldsGroup({
  basePath,
  source,
  depth = 0,
}: {
  basePath: string
  source: Record<string, any>
  depth?: number
}) {
  const { control, register } = useFormContext()

  const entries = Object.entries(source).filter(([k]) => !META_KEYS.has(k))

  return (
    <div
      className={
        depth === 0
          ? "grid grid-cols-1 gap-5 md:grid-cols-2"
          : "grid grid-cols-1 gap-3.5 sm:grid-cols-2"
      }
    >
      {entries.map(([key, val]) => {
        const path = basePath ? `${basePath}.${key}` : key
        const label = formatLabel(key)

        if (Array.isArray(val)) {
          return (
            <div key={path} className="md:col-span-2">
              <DynamicArrayField
                fieldPath={path}
                label={label}
                sampleValue={val[0] ?? ""}
              />
            </div>
          )
        }

        if (isPlainObject(val)) {
          return (
            <div
              key={path}
              className="space-y-3 rounded-2xl border border-[#DCEAD9] bg-[#F5F9F6] p-4 md:col-span-2"
            >
              <h3 className="text-sm font-bold text-[#143625]">{label}</h3>
              <DynamicFieldsGroup
                basePath={path}
                source={val}
                depth={depth + 1}
              />
            </div>
          )
        }

        if (isImageField(key, val)) {
          return (
            <div key={path} className="md:col-span-2">
              <Controller
                control={control}
                name={path}
                render={({ field }) => (
                  <ImageUploadField
                    label={label}
                    value={field.value}
                    onChange={field.onChange}
                    onUpload={uploadImage}
                  />
                )}
              />
            </div>
          )
        }

        const isLongText =
          typeof val === "string" &&
          (val.length > 90 ||
            val.includes("\n") ||
            key.toLowerCase().includes("description") ||
            key.toLowerCase().includes("subtitle") ||
            key.toLowerCase().includes("text"))

        return (
          <div key={path} className={isLongText ? "md:col-span-2" : ""}>
            <label className="mb-1 block text-xs font-semibold text-[#143625]">
              {label}
            </label>
            {isLongText ? (
              <textarea
                rows={3}
                {...register(path)}
                className="w-full rounded-lg border border-[#DCEAD9] bg-white px-3 py-2 text-sm text-[#143625] focus:border-[#00652c] focus:outline-none"
              />
            ) : (
              <input
                type="text"
                {...register(path)}
                className="w-full rounded-lg border border-[#DCEAD9] bg-white px-3 py-2 text-sm text-[#143625] focus:border-[#00652c] focus:outline-none"
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function CmsFromPage({
  data,
  pageType,
  isSubmitting = false,
  submitText = "Save CMS Data",
  onSubmit,
}: CmsFromPageProps) {
  const initialValues = useMemo(() => toFormValues(data), [data])

  const { mutate: CreatePageContnet, isPending: isSavingCms } = CreateCMsPage()
  const methods = useForm<CmsPayload>({
    defaultValues: initialValues,
  })

  useEffect(() => {
    methods.reset(initialValues)
  }, [initialValues, methods])

  const handleFormSubmit = (values: CmsPayload) => {
    const cleanPayload = fromFormValues(values, data)
    const slug = pageType || "home"

    CreatePageContnet({ slug, payload: cleanPayload })
    onSubmit?.(cleanPayload)
  }

  const saving = isSubmitting || isSavingCms

  if (!data || !isPlainObject(data)) {
    return (
      <div className="rounded-2xl border border-[#DCEAD9] bg-white p-6 text-sm text-[#143625]/70">
        No CMS data passed to generate dynamic fields.
      </div>
    )
  }

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(handleFormSubmit)}
        className="space-y-6 rounded-2xl border border-[#DCEAD9] bg-white p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCEAD9] pb-4">
          <div>
            <h2 className="text-lg font-bold text-[#143625]">
              CMS Dynamic Form
            </h2>
            <p className="text-xs text-[#143625]/65">
              Automatically generated from backend fields
              {pageType ? ` · ${pageType}` : ""}
            </p>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="cursor-pointer rounded-xl bg-[#00652c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#166534] disabled:opacity-50"
          >
            {saving ? "Saving..." : submitText}
          </button>
        </div>

        <DynamicFieldsGroup basePath="" source={data} depth={0} />
      </form>
    </FormProvider>
  )
}
