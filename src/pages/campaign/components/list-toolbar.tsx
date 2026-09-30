import type { ReactNode } from "react"
import { useSearchParams } from "react-router-dom"
import {
  ArrowDownAZ,
  ArrowUpAZ,
  ChevronDown,
  LayoutGrid,
  List,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

type SortOrder = "asc" | "desc"

interface ListToolbarProps {
  sortOrder?: string
  onSortChange?: (value: SortOrder) => void
  actions?: ReactNode
  className?: string
  statusCounts?: {
    all?: number
    active?: number
    scheduled?: number
    draft?: number
    paused?: number
    ended?: number
  }
}

const STATUS_TABS = [
  { id: "all", label: "All", color: "bg-primary-500 text-white" },
  { id: "active", label: "Active", dotColor: "bg-emerald-500" },
  { id: "scheduled", label: "Scheduled", dotColor: "bg-blue-500" },
  { id: "draft", label: "Draft", dotColor: "bg-slate-400" },
  { id: "paused", label: "Paused", dotColor: "bg-amber-500" },
  { id: "ended", label: "Ended", dotColor: "bg-rose-500" },
]

const ListToolbar = ({
  sortOrder,
  onSortChange,
  actions,
  className,
  statusCounts = {
    all: 248,
    active: 64,
    scheduled: 82,
    draft: 56,
    paused: 28,
    ended: 18,
  },
}: ListToolbarProps) => {
  const [searchParams, setSearchParams] = useSearchParams()

  const currentView = searchParams.get("view") || "grid"
  const currentStatus = searchParams.get("status") || "all"

  const setParam = (key: string, value: string) => {
    const updated = new URLSearchParams(searchParams)
    updated.set(key, value)
    setSearchParams(updated)
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_TABS.map((tab) => {
            const isActive = currentStatus === tab.id
            const count = statusCounts[tab.id as keyof typeof statusCounts] ?? 0

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setParam("status", tab.id)}
                className={cn(
                  "flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all select-none",
                  isActive
                    ? "bg-primary-500 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                )}
              >
                {!isActive && tab.dotColor && (
                  <span className={cn("h-2 w-2 rounded-full", tab.dotColor)} />
                )}
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                    isActive
                      ? "bg-purple-500/50 text-white"
                      : "bg-slate-100 text-slate-500"
                  )}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {onSortChange && (
            <DropdownMenu>
              <DropdownMenuTrigger>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <span>Sort</span>
                  <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-40 rounded-xl border-none bg-white p-1 shadow-md"
              >
                <DropdownMenuItem
                  className="cursor-pointer gap-2 py-2 text-xs"
                  onClick={() => onSortChange("asc")}
                >
                  <ArrowUpAZ className="h-4 w-4" />
                  Ascending
                  {sortOrder === "asc" && (
                    <span className="ml-auto text-primary-500">•</span>
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer gap-2 py-2 text-xs"
                  onClick={() => onSortChange("desc")}
                >
                  <ArrowDownAZ className="h-4 w-4" />
                  Descending
                  {sortOrder === "desc" && (
                    <span className="ml-auto text-primary-500">•</span>
                  )}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* View Switcher (Grid / List) */}
          <div className="flex items-center rounded-xl border border-slate-200 bg-white p-1">
            <button
              type="button"
              onClick={() => setParam("view", "grid")}
              className={cn(
                "rounded-lg p-1.5 transition-colors",
                currentView === "grid"
                  ? "bg-primary-500 text-white"
                  : "text-slate-400 hover:text-slate-600"
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setParam("view", "list")}
              className={cn(
                "rounded-lg p-1.5 transition-colors",
                currentView === "list"
                  ? "bg-primary-500 text-white"
                  : "text-slate-400 hover:text-slate-600"
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          {actions}
        </div>
      </div>
    </div>
  )
}

export default ListToolbar
