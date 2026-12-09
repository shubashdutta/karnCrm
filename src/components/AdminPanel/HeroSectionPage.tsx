"use client"

import React from "react"
import { Pencil, Eye, Trash2, ImageOff } from "lucide-react"

export interface HomeSectionItem {
  id?: string | number
  _id?: string
  sectionName: string
  heroText?: string
  sectionSubtitle?: string
  sectionImage?: string
  marketPlace?: unknown[]
  marketPlaceText?: unknown[]
  services?: unknown[]
  supportingText?: unknown[]
}

interface HomeSectionTableProps {
  sections: HomeSectionItem[]
  isLoading?: boolean
  onEdit?: (section: HomeSectionItem) => void
  onPreview?: (section: HomeSectionItem) => void
  onDelete?: (section: HomeSectionItem) => void
}

export default function HomeSectionTable({
  sections,
  isLoading = false,
  onEdit,
  onPreview,
  // onDelete,
}: HomeSectionTableProps) {
  if (isLoading) {
    return (
      <div className="rounded-2xl border border-[#DCEAD9] bg-white p-8 text-center text-sm text-[#143625]/70">
        Loading home sections...
      </div>
    )
  }

  if (!sections || sections.length === 0) {
    return (
      <div className="rounded-2xl border border-[#DCEAD9] bg-white p-8 text-center text-sm text-[#143625]/70">
        No home sections found.
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#DCEAD9] bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm text-[#143625]">
          <thead>
            <tr className="border-b border-[#DCEAD9] bg-[#F5F9F6] text-xs font-semibold tracking-wider text-[#143625]/70 uppercase">
              <th className="px-4 py-3.5">Preview</th>
              <th className="px-4 py-3.5">Section & Hero</th>
              <th className="px-4 py-3.5">Subtitle</th>
              <th className="px-4 py-3.5">Linked Arrays</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#DCEAD9]">
            {sections.map((item, idx) => {
              const counts = [
                { label: "Market", count: item.marketPlace?.length ?? 0 },
                {
                  label: "Market Text",
                  count: item.marketPlaceText?.length ?? 0,
                },
                { label: "Services", count: item.services?.length ?? 0 },
                {
                  label: "Supporting",
                  count: item.supportingText?.length ?? 0,
                },
              ]

              return (
                <tr
                  key={item.id ?? item._id ?? `${item.sectionName}-${idx}`}
                  className="transition-colors hover:bg-[#F5F9F6]/70"
                >
                  {/* Thumbnail */}
                  <td className="px-4 py-3.5 align-middle">
                    <div className="relative h-14 w-20 overflow-hidden rounded-lg border border-[#DCEAD9] bg-[#E6F0E8]/60">
                      {item.sectionImage ? (
                        <img
                          src={item.sectionImage}
                          alt={item.sectionName || "Section image"}
                          className="h-full w-full object-cover object-center"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[10px] text-[#143625]/55">
                          <ImageOff className="h-3.5 w-3.5" />
                          <span>No image</span>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Section Name + Hero Text */}
                  <td className="px-4 py-3.5 align-middle">
                    <div className="font-semibold text-[#143625]">
                      {item.sectionName || "—"}
                    </div>
                    {item.heroText && (
                      <div className="mt-1 inline-flex items-center rounded-md bg-[#E6F0E8] px-2 py-0.5 text-xs font-medium text-[#00652c]">
                        {item.heroText}
                      </div>
                    )}
                  </td>

                  {/* Subtitle */}
                  <td className="max-w-xs px-4 py-3.5 align-middle text-xs leading-relaxed text-[#143625]/80">
                    {item.sectionSubtitle?.trim() ? (
                      <span className="line-clamp-2">
                        {item.sectionSubtitle}
                      </span>
                    ) : (
                      <span className="text-[#143625]/40 italic">
                        No subtitle
                      </span>
                    )}
                  </td>

                  {/* Array Counts */}
                  <td className="px-4 py-3.5 align-middle">
                    <div className="flex flex-wrap gap-1.5">
                      {counts.map((c) => (
                        <span
                          key={c.label}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            c.count > 0
                              ? "bg-[#DCEAD9] text-[#00652c]"
                              : "border border-[#DCEAD9] bg-[#F5F9F6] text-[#143625]/55"
                          }`}
                        >
                          <span>{c.label}</span>
                          <span className="font-semibold tabular-nums">
                            {c.count}
                          </span>
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3.5 text-right align-middle">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      {onPreview && (
                        <button
                          type="button"
                          onClick={() => onPreview(item)}
                          title="Preview section"
                          aria-label="Preview section"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#DCEAD9] bg-white text-[#143625] transition hover:border-[#00652c] hover:text-[#00652c]"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      )}
                      {onEdit && (
                        <button
                          type="button"
                          onClick={() => onEdit(item)}
                          title="Edit section"
                          aria-label="Edit section"
                          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-[#00652c] px-3 text-xs font-semibold text-white transition hover:bg-[#166534]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                      )}

                      <button
                        type="button"
                        // onClick={() => onDelete(item)}
                        title="Delete section"
                        aria-label="Delete section"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-red-200 bg-white text-red-600 transition hover:border-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
