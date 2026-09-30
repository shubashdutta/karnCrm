//@ts-nocheck
import { Star, Edit3, Eye } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { cn } from "@/lib/utils"
import type { ICampaign } from "../type"
import CellAction from "./cell-action"

interface CampaignCardProps {
  campaign: ICampaign
}

export const CampaignCard = ({ campaign }: CampaignCardProps) => {
  const navigate = useNavigate()

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md">
      {/* Banner Header */}
      <div className="relative bg-gradient-to-r from-purple-600 to-indigo-600 p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-medium backdrop-blur-sm">
            {campaign?.type}
          </span>
          <div className="flex items-center space-x-1">
            {campaign?.featuredCamping && (
              <span className="flex items-center text-xs font-medium text-amber-300">
                <Star className="mr-1 h-3.5 w-3.5 fill-amber-300" /> Featured
              </span>
            )}
            <button className="rounded-lg p-1 hover:bg-white/10">
              {/* <MoreVertical className="h-4 w-4 text-white/80" 
              
              /> */}
              <CellAction campaign={campaign} />
            </button>
          </div>
        </div>
        <h3 className="mt-3 text-base font-semibold tracking-tight text-white">
          {campaign.name}
        </h3>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between space-y-4 p-4">
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
              campaign.status === "ACTIVE"
                ? "bg-emerald-50 text-emerald-600"
                : "bg-slate-100 text-slate-600"
            )}
          >
            <span
              className={cn(
                "mr-1.5 h-1.5 w-1.5 rounded-full",
                campaign.status === "ACTIVE" ? "bg-emerald-500" : "bg-slate-400"
              )}
            />
            {campaign.status || "Active"}
          </span>
          <span className="rounded-md bg-purple-50 px-2 py-0.5 text-xs font-bold text-primary-500">
            {campaign.discountAmount}% OFF
          </span>
        </div>

        {/* Duration */}
        <p className="text-xs text-slate-500">Jun 1, 2026 → Jun 30, 2026</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2 border-y border-slate-100 py-3 text-center">
          <div>
            <p className="text-sm font-semibold text-slate-800">184</p>
            <p className="text-[10px] text-slate-400">Vendors</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">9,200</p>
            <p className="text-[10px] text-slate-400">Products</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">460K</p>
            <p className="text-[10px] text-slate-400">Reach</p>
          </div>
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>3,820 redeemed</span>
            <span>38%</span>
          </div>
          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-[38%] rounded-full bg-primary-500" />
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => navigate(`/campaign/${campaign.id}`)}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Edit3 className="h-3.5 w-3.5" /> Edit
          </button>
          <button
            type="button"
            onClick={() => navigate(`/campaign/${campaign.id}`)}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-purple-50 py-2 text-xs font-medium text-primary-500 hover:bg-purple-100"
          >
            <Eye className="h-3.5 w-3.5" /> View
          </button>
        </div>
      </div>
    </div>
  )
}
