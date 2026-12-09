import React from "react"
import { Link, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"

export interface NavTabItem<T extends string = string> {
  label: string
  value: T
  href?: string
  count?: number
  icon?: React.ReactNode
  disabled?: boolean
}

interface NavTabProps<T extends string = string> {
  items: NavTabItem<T>[]
  activeTab?: T
  onTabChange?: (value: T) => void
  variant?: "pill" | "underline"
  className?: string
}

export function NavTab<T extends string = string>({
  items,
  activeTab,
  onTabChange,
  variant = "pill",
  className,
}: NavTabProps<T>) {
  const { pathname } = useLocation()

  return (
    <nav
      aria-label="Navigation Tabs"
      className={cn(
        "no-scrollbar flex w-full items-center gap-1.5 overflow-x-auto",
        variant === "underline"
          ? "border-b border-[#DCEAD9]"
          : "rounded-xl border border-[#DCEAD9] bg-[#F5F9F6] p-1",
        className
      )}
    >
      {items.map((item) => {
        const isActive = item.href
          ? pathname === item.href || pathname.startsWith(`${item.href}/`)
          : activeTab === item.value

        const baseClasses = cn(
          "inline-flex shrink-0 cursor-pointer items-center gap-2 text-sm font-medium whitespace-nowrap transition-all",
          item.disabled && "pointer-events-none opacity-45",
          variant === "underline"
            ? cn(
                "-mb-px border-b-2 px-3.5 py-2.5",
                isActive
                  ? "border-[#00652c] font-semibold text-[#00652c]"
                  : "border-transparent text-[#143625]/70 hover:border-[#00652c]/30 hover:text-[#143625]"
              )
            : cn(
                "rounded-lg px-3.5 py-2",
                isActive
                  ? "bg-[#00652c] font-semibold text-white shadow-xs"
                  : "text-[#143625]/75 hover:bg-white/80 hover:text-[#143625]"
              )
        )

        const content = (
          <>
            {item.icon && <span className="shrink-0">{item.icon}</span>}
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                  isActive
                    ? variant === "pill"
                      ? "bg-white/20 text-white"
                      : "bg-[#DCEAD9] text-[#00652c]"
                    : "bg-[#E6F0E8] text-[#143625]/75"
                )}
              >
                {item.count}
              </span>
            )}
          </>
        )

        if (item.href) {
          return (
            <Link
              key={item.value}
              to={item.href}
              aria-current={isActive ? "page" : undefined}
              className={baseClasses}
            >
              {content}
            </Link>
          )
        }

        return (
          <button
            key={item.value}
            type="button"
            disabled={item.disabled}
            aria-pressed={isActive}
            onClick={() => onTabChange?.(item.value)}
            className={baseClasses}
          >
            {content}
          </button>
        )
      })}
    </nav>
  )
}

export default NavTab
