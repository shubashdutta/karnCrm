//@ts-nocheck
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { InputField } from "@/components/extended-components/extended-input"
import InputAsyncSelect from "@/components/extended-components/input-async-select"
import { Button } from "@/components/ui/button"

import useAddCampaignProduct from "../hooks/use-add-campaign-product"
import useCampaignProducts from "../hooks/use-campaign-products"
import {
  CampaignProductSchema,
  type CampaignProductSchemaType,
} from "../campaign-product"
import { loadProductVariantOptions } from "@/utils/loadOptions"

interface AddCampaignProductsProps {
  campaignId: string
  onDone: () => void
}

const AddCampaignProducts = ({
  campaignId,
  onDone,
}: AddCampaignProductsProps) => {
  const form = useForm<CampaignProductSchemaType>({
    resolver: zodResolver(CampaignProductSchema),
    defaultValues: {
      campaignId,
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
    form.reset({
      campaignId,
      productVariantId: "",
      priority: 1,
      maxPurchasePerUser: 1,
      vendorListing: { salePrice: 0, allocatedStock: 0 },
    })
  })

  const { data: campaignProducts, isLoading: isLoadingProducts } =
    useCampaignProducts(campaignId)

  const handleSubmit = (data: CampaignProductSchemaType) => {
    addCampaignProduct(data)
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Add Products to Campaign
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Attach product variants to this campaign. You can add as many as you
          need — click "Done" when finished.
        </p>
      </div>

      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="space-y-6 rounded-xl bg-white p-6"
        >
          <InputAsyncSelect<CampaignProductSchemaType>
            name="productVariantId"
            title="Product Variant"
            placeholder="Search for a product variant..."
            loadOptions={loadProductVariantOptions}
            isRequired
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField
              name="priority"
              label="Priority"
              type="number"
              placeholder="1"
            />
            <InputField
              name="maxPurchasePerUser"
              label="Max Purchase Per User"
              type="number"
              placeholder="5"
            />
            <InputField
              name="vendorListing.salePrice"
              label="Sale Price"
              type="number"
              placeholder="999"
            />
            <InputField
              name="vendorListing.allocatedStock"
              label="Allocated Stock"
              type="number"
              placeholder="50"
            />
          </div>

          <div className="flex justify-end gap-3">
            <Button type="submit" disabled={isPending}>
              {isPending ? "Adding..." : "Add Product"}
            </Button>
          </div>
        </form>
      </FormProvider>

      {/* Already-added products */}
      <div className="rounded-xl bg-white p-6">
        <h3 className="text-sm font-semibold text-slate-700 uppercase">
          Products in this campaign
        </h3>

        {isLoadingProducts ? (
          <p className="mt-3 text-sm text-slate-400">Loading...</p>
        ) : campaignProducts?.data?.length ? (
          <ul className="mt-3 divide-y divide-slate-100">
            {campaignProducts.data.map((cp) => (
              // LOOK HERE: adjust fields to match your ICampaignProduct type
              // — likely needs a joined variant/product name from the API
              <li
                key={cp.id}
                className="flex items-center justify-between py-2 text-sm text-slate-700"
              >
                <span>{cp.productVariantId}</span>
                <span className="text-slate-400">
                  {cp.vendorListing?.salePrice} · stock{" "}
                  {cp.vendorListing?.allocatedStock}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-slate-400">No products added yet.</p>
        )}
      </div>

      <div className="flex justify-end">
        <Button variant="outline" onClick={onDone}>
          Done
        </Button>
      </div>
    </div>
  )
}

export default AddCampaignProducts
