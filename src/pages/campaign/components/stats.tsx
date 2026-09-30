import { Megaphone, ShoppingBag, Users, Gem } from "lucide-react"

export const CampaignStats = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Total Campaigns */}
      <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div>
          <p className="text-2xl font-bold text-slate-900">4</p>
          <p className="mt-1 text-xs font-medium text-slate-400">
            Total Campaigns
          </p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-50 text-primary-500">
          <Megaphone className="h-5 w-5" />
        </div>
      </div>

      {/* Active Campaigns Now */}
      <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div>
          <p className="text-2xl font-bold text-slate-900">2</p>
          <p className="mt-1 text-xs font-medium text-slate-400">
            Active Campaigns Now
          </p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
          <ShoppingBag className="h-5 w-5" />
        </div>
      </div>

      {/* Active Vendors */}
      <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div>
          <p className="text-2xl font-bold text-slate-900">3,00,000</p>
          <p className="mt-1 text-xs font-medium text-slate-400">
            Active Vendors
          </p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
          <Users className="h-5 w-5" />
        </div>
      </div>

      {/* Redemption */}
      <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div>
          <p className="text-2xl font-bold text-slate-900">4,50,000</p>
          <p className="mt-1 text-xs font-medium text-slate-400">Redemption</p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500">
          <Gem className="h-5 w-5" />
        </div>
      </div>
    </div>
  )
}
