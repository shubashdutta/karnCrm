import { Filter, Flame, Plus } from "lucide-react"
import ExtendedButton from "@/components/extended-components/extended-button"
import RevenueBanner from "./components/revenue-banner"
import TopProducts from "./components/top-products"
import LiveOrders from "./components/live-orders"
import LowStock from "./components/low-stock"
import MonthlyRevenueChart from "./components/monthly-revenue-chart"
import Breadcrumb from "@/components/shared/breadcrumb"

const breadcrumbTrail = ["Home", "Product Management", "Product", "All Product"]

const Dashboard = () => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div className="space-y-6">
      <Breadcrumb trail={breadcrumbTrail} title="Overview" />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-tertiary-100">
            Good morning, Ramesh 👋
          </h1>
          <p className="mt-1 text-sm text-tertiary-300">
            {today} &mdash; here&apos;s your store at a glance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ExtendedButton
            text="Last 30 days"
            variant="outline"
            radius="medium"
            icon={<Filter className="h-3.5 w-3.5" />}
          />
          <ExtendedButton
            text="Join Campaign"
            variant="outline"
            radius="medium"
            icon={<Flame className="h-3.5 w-3.5" />}
          />
          <ExtendedButton
            text="Add Product"
            radius="medium"
            icon={<Plus className="h-3.5 w-3.5" />}
          />
        </div>
      </div>

      <RevenueBanner />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TopProducts />
        </div>
        <LiveOrders />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <LowStock />
        <div className="lg:col-span-2">
          <MonthlyRevenueChart />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
