import { useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import type { RowSelectionState } from "@tanstack/react-table"
import { Plus } from "lucide-react"
import TableWithPagination from "@/components/shared/table-with-pagination"
import Breadcrumb from "@/components/shared/breadcrumb"
import { useCampaignColumns } from "./columns"
import useGetCampaigns from "./hooks/use-get-campaign"
import { PATH } from "@/constant/path"
import { CampaignStats } from "./components/stats"
import { CampaignCard } from "./components/campaign-card"
import ListToolbar from "./components/list-toolbar"

const breadcrumbTrail = ["Home", "Product Management", "Campaign"]

const Campaign = () => {
  const columns = useCampaignColumns()
  // const { search, handleSearch } = useSearch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const navigate = useNavigate()
  const { data, isLoading } = useGetCampaigns()

  const viewMode = searchParams.get("view") || "grid"
  const order = searchParams.get("order") ?? ""
  // const selectedIds = Object.keys(rowSelection)

  const handleSort = (value: "asc" | "desc") => {
    const updated = new URLSearchParams(searchParams)
    updated.set("order", value)
    setSearchParams(updated)
  }

  const campaigns = data?.records ?? []

  return (
    <div className="space-y-6">
      <Breadcrumb trail={breadcrumbTrail} title="Campaign" />

      {/* Header Metric Cards */}
      <CampaignStats />

      {/* Toolbar with URL parameters state management */}
      {/* <ListToolbar sortOrder={order} onSortChange={handleSort}> */}

      <ListToolbar sortOrder={order} onSortChange={handleSort}>
        {/* <BulkActionMenu
          selectedIds={selectedIds}
          onDeleted={() => setRowSelection({})}
        /> */}
      </ListToolbar>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}

          <div
            onClick={() => navigate(PATH.campaign.add)}
            className="flex min-h-[320px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white/50 p-6 text-center transition-all hover:border-purple-500 hover:bg-purple-50/10"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200 bg-purple-50 text-primary-500">
              <Plus className="h-5 w-5" />
            </div>
            <h4 className="text-sm font-semibold text-primary-500">
              Create New Campaign
            </h4>
            <p className="mt-1 text-xs text-slate-400">
              Launch a new marketplace promotion
            </p>
          </div>
        </div>
      ) : (
        /* Table View */
        <TableWithPagination
          message="No Campaigns found"
          data={campaigns}
          isLoading={isLoading}
          columns={columns}
          paginationData={data}
          getRowId={(row) => row.id}
          rowSelection={rowSelection}
          onRowSelectionChange={setRowSelection}
        />
      )}
    </div>
  )
}

export default Campaign
