"use client"

import React, { useState } from "react"
import { Button, Input, Select } from "antd"
import { CheckOutlined, CloseOutlined } from "@ant-design/icons"

type HealthFieldOption = {
  id: string
  label: string
  unit: string
  placeholder: string
}

const HEALTH_FIELDS: HealthFieldOption[] = [
  {
    id: "calories",
    label: "Calories",
    unit: "kcal",
    placeholder: "Optional",
  },
  {
    id: "protein",
    label: "Protein",
    unit: "g",
    placeholder: "Optional",
  },
  {
    id: "carbohydrates",
    label: "Carbohydrates",
    unit: "g",
    placeholder: "Optional",
  },
  {
    id: "fat",
    label: "Fat",
    unit: "g",
    placeholder: "Optional",
  },
  {
    id: "fiber",
    label: "Fiber",
    unit: "g",
    placeholder: "Optional",
  },
  {
    id: "sugar",
    label: "Sugar",
    unit: "g",
    placeholder: "Optional",
  },
  {
    id: "vitamin_c",
    label: "Vitamin C",
    unit: "mg",
    placeholder: "Optional",
  },
  {
    id: "calcium",
    label: "Calcium",
    unit: "mg",
    placeholder: "Optional",
  },
  {
    id: "iron",
    label: "Iron",
    unit: "mg",
    placeholder: "Optional",
  },
  {
    id: "potassium",
    label: "Potassium",
    unit: "mg",
    placeholder: "Optional",
  },
]

type SavedHealthEntry = {
  fieldId: string
  label: string
  value: string
  unit: string
}

export default function HealthInfoSection() {
  const [selectedFieldId, setSelectedFieldId] = useState<string>(
    HEALTH_FIELDS[0].id
  )
  const [inputValue, setInputValue] = useState<string>("")
  const [entries, setEntries] = useState<SavedHealthEntry[]>([])
  const [savedNotice, setSavedNotice] = useState<string>("")

  const activeField =
    HEALTH_FIELDS.find((item) => item.id === selectedFieldId) ??
    HEALTH_FIELDS[0]

  const selectOptions = HEALTH_FIELDS.map((field) => ({
    value: field.id,
    label: `${field.label} (${field.unit})`,
    searchText: `${field.label} ${field.unit}`.toLowerCase(),
  }))

  const handleFieldChange = (nextId: string) => {
    const resolvedId = nextId ?? HEALTH_FIELDS[0].id
    setSelectedFieldId(resolvedId)
    const existing = entries.find((entry) => entry.fieldId === resolvedId)
    setInputValue(existing ? existing.value : "")
    setSavedNotice("")
  }

  const handleDone = () => {
    const trimmed = inputValue.trim()
    if (!trimmed) return

    setEntries((prev) => {
      const filtered = prev.filter((item) => item.fieldId !== activeField.id)
      return [
        ...filtered,
        {
          fieldId: activeField.id,
          label: activeField.label,
          value: trimmed,
          unit: activeField.unit,
        },
      ]
    })

    setSavedNotice(
      `${activeField.label} (${activeField.unit}): ${trimmed} added`
    )
    setInputValue("")
  }

  const handleRemoveEntry = (fieldId: string) => {
    setEntries((prev) => prev.filter((item) => item.fieldId !== fieldId))
  }

  return (
    <div className="w-full rounded-xl border border-emerald-100 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-neutral-900 sm:text-xl">
            Nutritional Information
          </h2>
          <p className="mt-0.5 text-xs text-neutral-500 sm:text-sm">
            Nutrition values per 100g / 100ml. Search or select a field, enter
            its value, and click Done.
          </p>
        </div>

        {savedNotice && (
          <span className="text-xs font-medium text-emerald-700">
            {savedNotice}
          </span>
        )}
      </div>

      {/* Single Flex Row: Select + Input + Done Button */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-3">
        {/* Left: Searchable AntD Select */}
        <div className="flex flex-1 flex-col gap-1.5">
          <label
            htmlFor="health-field-select"
            className="text-xs font-semibold tracking-wide text-neutral-700 uppercase"
          >
            Select Field
          </label>
          <Select
            id="health-field-select"
            size="large"
            showSearch
            value={selectedFieldId}
            options={selectOptions}
            placeholder="Search or select field..."
            optionFilterProp="searchText"
            filterOption={(input, option) =>
              (option?.searchText ?? "").includes(input.toLowerCase())
            }
            onChange={handleFieldChange}
            className="w-full"
          />
        </div>

        {/* Middle: Right-side Input for Selected Field */}
        <div className="flex flex-1 flex-col gap-1.5">
          <label
            htmlFor="health-field-input"
            className="text-xs font-semibold tracking-wide text-neutral-700 uppercase"
          >
            {activeField.label} ({activeField.unit})
          </label>
          <Input
            id="health-field-input"
            size="large"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setSavedNotice("")
            }}
            onPressEnter={handleDone}
            placeholder={activeField.placeholder}
          />
        </div>

        {/* Right: Green Done Button on Same Row */}
        <div className="shrink-0">
          <Button
            type="primary"
            htmlType="button"
            size="large"
            icon={<CheckOutlined />}
            onClick={handleDone}
            className="w-full !border-emerald-600 !bg-emerald-600 hover:!border-emerald-700 hover:!bg-emerald-700 sm:w-auto"
          >
            Done
          </Button>
        </div>
      </div>

      {/* Bottom: Chip UI for Done Values */}
      <div className="mt-6 border-t border-neutral-200 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-semibold tracking-wide text-neutral-600 uppercase">
            Selected Health Info
          </h3>
          <span className="text-[11px] text-neutral-400">
            All fields are optional. Fill only the available information.
          </span>
        </div>

        {entries.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {entries.map((entry) => (
              <div
                key={entry.fieldId}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-xs font-medium text-emerald-950"
              >
                <span>
                  {entry.label} ({entry.unit}):
                </span>
                <span className="font-bold">{entry.value}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveEntry(entry.fieldId)}
                  aria-label={`Remove ${entry.label}`}
                  className="ml-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full text-emerald-700 transition hover:bg-emerald-200/70 hover:text-emerald-950"
                >
                  <CloseOutlined className="text-[10px]" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-2.5 text-xs text-neutral-400">
            No values added yet. Select a field, enter a value, and click Done.
          </p>
        )}
      </div>
    </div>
  )
}
