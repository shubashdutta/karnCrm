import { TriangleAlert } from "lucide-react"
import ExtendedButton from "@/components/extended-components/extended-button"
import { lowStockItems } from "../data"

const severityStyles = {
  low: { icon: "bg-amber-50 text-yellow", bar: "bg-yellow" },
  critical: { icon: "bg-rose-50 text-destructive", bar: "bg-destructive" },
}

const LowStock = () => {
  return (
    <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="bg-destructive1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[0.8px] border-[#DC26262E]">
          <TriangleAlert className="h-4 w-4 text-yellow" />
        </div>
        <div>
          <h3 className="font-medium text-tertiary-100">Low Stock</h3>
          <p className="text-xs text-tertiary-300">Items needing reorder</p>
        </div>
      </div>

      <div className="mt-4 flex-1 space-y-3">
        {lowStockItems.map((item, index) => {
          const style = severityStyles[item.severity]
          return (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl bg-gray-50 p-3"
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${style.icon}`}
              >
                <TriangleAlert className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-tertiary-100">
                  {item.name}
                </p>
                <p
                  className={`text-xs font-medium ${
                    item.severity === "critical"
                      ? "text-destructive"
                      : "text-yellow"
                  }`}
                >
                  {item.left}
                </p>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className={`h-full rounded-full ${style.bar}`}
                    style={{
                      width: item.severity === "critical" ? "15%" : "35%",
                    }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <ExtendedButton
        text="View full inventory"
        variantType="soft"
        radius="medium"
        className="mt-4 w-full"
      />
    </div>
  )
}

export default LowStock
