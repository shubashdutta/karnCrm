import { PATH } from "@/constant/path"
import Campaign from "@/pages/campaign"
import AddCampaign from "@/pages/campaign/components/add-campaign"
import EditCampaign from "@/pages/campaign/components/edit-campaign"

export const campaignRoutes = [
  {
    path: PATH.campaign.campaign,
    element: <Campaign />,
  },
  {
    path: PATH.campaign.add,
    element: <AddCampaign />,
  },
  {
    path: PATH.campaign.edit,
    element: <EditCampaign />,
  },
]
