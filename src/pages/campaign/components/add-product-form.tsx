//@ts-nocheck
import { InputField } from "@/components/extended-components/extended-input"

import type { CampaignProductSchemaType } from "../campaign-product"
import InputAsyncSelect from "@/components/extended-components/input-async-select"
import { loadProductVariantOptions } from "@/utils/loadOptions"
import useCampaignProducts from "../hooks/use-campaign-products"
export const AddProductForm = ({ campaignId }: { campaignId: string }) => {
  // const form = useFormContext<CampaignProductSchemaType>()

  console.log("campaignId", campaignId)

  const { data: campaignProducts, isLoading: isLoadingProducts } =
    useCampaignProducts(campaignId)

  console.log("campaignProducts", campaignProducts)

  return (
    <div className="my-2 space-y-6">
      <section className="space-y-4 rounded-2xl border border-[#ECECF2] bg-[#FCFCFD] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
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
              <p className="mt-3 text-sm text-slate-400">
                No products added yet.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
