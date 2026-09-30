import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import ExtendedForm from "@/components/extended-components/extended-form"
import {
  CampaignProductSchema,
  type CampaignProductSchemaType,
} from "../campaign-product"
import useAddCampaignProduct from "../hooks/use-add-campaign-product"
import { AddProductForm } from "./add-product-form"

interface AddProductProps {
  onClose: () => void
  id: string
}

const AddProduct = ({ id, onClose }: AddProductProps) => {
  const form = useForm<CampaignProductSchemaType>({
    //@ts-ignore
    resolver: zodResolver(CampaignProductSchema),
    defaultValues: {
      campaignId: id,
      productVariantId: "",
      priority: 1,
      maxPurchasePerUser: 1,
      vendorListing: {
        salePrice: 0,
        allocatedStock: 0,
      },
    },
  })

  const { addCampaignProduct, isPending } = useAddCampaignProduct(() => {
    form.reset()
    onClose()
  })

  const onSubmit = (data: CampaignProductSchemaType) => {
    //@ts-ignore
    addCampaignProduct(data)
  }

  return (
    <ExtendedForm
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      //@ts-ignore
      form={form}
      onSubmit={onSubmit}
      onClose={onClose}
      submitText="Create"
      cancelText="Cancel"
      isSubmitting={isPending}
    >
      <AddProductForm campaignId={id} />
    </ExtendedForm>
  )
}

export default AddProduct
