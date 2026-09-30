import type { ReactNode } from "react"
import { ArrowDownAZ, ArrowUpAZ, ChevronDown, ListFilter } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import ExtendedButton from "@/components/extended-components/extended-button"
import { cn } from "@/lib/utils"
import SearchBox from "./search-box"

type SortOrder = "asc" | "desc"

interface ListToolbarProps {
  searchValue: string
  onSearch: (value: string) => void
  searchPlaceholder?: string
  onFilter?: () => void
  showFilter?: boolean
  sortOrder?: string
  onSortChange?: (value: SortOrder) => void
  children?: ReactNode
  actions?: ReactNode
  className?: string
  action?: ReactNode
}

const ListToolbar = ({
  searchValue,
  onSearch,
  searchPlaceholder = "Search...",
  onFilter,
  showFilter = true,
  sortOrder,
  onSortChange,
  children,
  actions,
  className,
}: ListToolbarProps) => {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <SearchBox
        defaultValue={searchValue}
        onSearch={onSearch}
        placeholder={searchPlaceholder}
      />

      {children}

      {showFilter && (
        <ExtendedButton
          variant="outline"
          text="Filter"
          radius="medium"
          icon={<ListFilter className="h-3.5 w-3.5" />}
          onClick={onFilter}
        />
      )}

      {onSortChange && (
        <DropdownMenu>
          <DropdownMenuTrigger>
            <ExtendedButton
              text="Sort"
              variant="outline"
              radius="medium"
              icon={<ChevronDown className="h-3.5 w-3.5" />}
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-40 rounded-lg border-none bg-white p-1 shadow-md"
          >
            <DropdownMenuItem
              className="cursor-pointer gap-2 py-2"
              onClick={() => onSortChange("asc")}
            >
              <ArrowUpAZ className="h-4 w-4" />
              Ascending
              {sortOrder === "asc" && (
                <span className="ml-auto text-primary-500">•</span>
              )}
            </DropdownMenuItem>
            <DropdownMenuItem
              className="cursor-pointer gap-2 py-2"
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

      {actions}
    </div>
  )
}

export default ListToolbar
