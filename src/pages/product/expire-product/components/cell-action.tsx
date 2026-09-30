import { MoreVertical } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const CellAction = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md outline-none hover:bg-muted">
        <MoreVertical className="h-4 w-4 text-tertiary-200" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-40 rounded-lg border-none bg-white p-1 shadow-md"
      >
        <DropdownMenuItem className="cursor-pointer gap-2 py-2">
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer gap-2 py-2">
          Update Stock
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-pointer gap-2 py-2">
          Mark Reviewed
        </DropdownMenuItem>
        <DropdownMenuItem
          variant="destructive"
          className="cursor-pointer gap-2 py-2"
        >
          Archive
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default CellAction
