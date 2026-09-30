import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import ExtendedButton from "@/components/extended-components/extended-button"
import { topProducts } from "../data"

const toneStyles: Record<string, string> = {
  indigo: "bg-indigo-50 text-primary",
  blue: "bg-blue-50 text-blue",
  rose: "bg-rose-50 text-destructive",
  slate: "bg-gray-100 text-tertiary-200",
  amber: "bg-amber-50 text-yellow",
}

const barStyles: Record<string, string> = {
  indigo: "bg-primary",
  blue: "bg-blue",
  rose: "bg-destructive",
  slate: "bg-tertiary-200",
  amber: "bg-yellow",
}

const TopProducts = () => {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-medium text-tertiary-100">Top Products</h3>
          <p className="text-xs text-tertiary-300">
            Ranked by revenue this month
          </p>
        </div>
        <ExtendedButton
          text="View all"
          variant="link"
          size="small"
          icon={<ArrowUpRight className="h-3.5 w-3.5 rotate-45" />}
          iconPosition="right"
          className="h-auto bg-transparent p-0 text-primary hover:bg-transparent hover:no-underline"
        />
      </div>

      <div className="mt-5 space-y-4">
        {topProducts.map((product) => (
          <div key={product.rank} className="flex items-center gap-3">
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${toneStyles[product.tone]}`}
            >
              {product.rank}
            </span>
            <div
              className={`h-9 w-9 shrink-0 rounded-lg ${toneStyles[product.tone]}`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm text-tertiary-100">
                  {product.name}
                </p>
                <p className="shrink-0 text-sm font-medium text-tertiary-100">
                  {product.revenue}
                </p>
              </div>
              <div className=" mt-1.5 flex items-center gap-2">
                <div className="flex flex-1 items-center gap-2 max-w-[98vw]">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full rounded-full ${barStyles[product.tone]}`}
                      style={{ width: `${product.progress}%` }}
                    />
                  </div>
                  <span className="shrink-0 text-xs text-tertiary-300">
                    {product.sold}
                  </span>
                </div>
                <span
                  className={`flex shrink-0 items-center gap-0.5 text-xs font-medium ${
                    product.trend === "up" ? "text-success" : "text-destructive"
                  }`}
                >
                  {product.trend === "up" ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3" />
                  )}
                  {product.change}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TopProducts
