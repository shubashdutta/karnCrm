import type { ReactNode } from "react"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface BreadcrumbProps {
  trail: string[]
  className?: string
  title: string
  action?: ReactNode
}

const Breadcrumb = ({ trail, className, title, action }: BreadcrumbProps) => {
  return (
    <>
      <nav
        className={cn(
          "flex items-center gap-1.5 text-xs text-tertiary-300",
          className
        )}
      >
        {trail.map((crumb, index) => (
          <span key={crumb} className="flex items-center gap-1.5">
            <span
              className={
                index === trail.length - 1 ? "font-light text-primary-500" : ""
              }
            >
              {crumb}
            </span>
          {index < trail.length - 1 && <ChevronRight className="h-3 w-3" />}
          </span>
        ))}
      </nav>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-lg font-semibold text-tertiary-100">{title}</h1>
        {action}
      </div>
    </>
  )
}

export default Breadcrumb
