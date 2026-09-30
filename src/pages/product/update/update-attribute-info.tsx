//@ts-nocheck
import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "react-toastify"
import ExtendedForm from "@/components/extended-components/extended-form"
import { InputField } from "@/components/extended-components/extended-input"
import {
  EditProductVariantsSchema,
  type EditProductVariantsSchemaType,
} from "../schema"
import type { IProduct } from "../type"
import { InputMultiFile } from "@/components/extended-components/input-multi-file"
import uploadMultiImage from "@/hooks/use-upload-images"
import { InputSwitch } from "@/components/extended-components/input-switch"
import useEditProductVariant from "./hooks/use-edit-attribute-info"

interface UpdateAttributeInfoProps {
  product: IProduct
  onClose: () => void
}

const UpdateAttributeInfo = ({
  product,
  onClose,
}: UpdateAttributeInfoProps) => {
  const form = useForm<EditProductVariantsSchemaType>({
    resolver: zodResolver(EditProductVariantsSchema),
    defaultValues: {
      variants: product.variants.map((variant) => ({
        productId: product.id,
        barcode: variant.barcode ?? "",
        manufacturerSku: variant.manufacturerSku ?? "",
        weight: variant.weight ?? 0,
        variantImage: variant?.varientImage ?? [],
        isDefault: variant.isDefault ?? false,
      })),
    },
  })

  const { fields } = useFieldArray({
    control: form.control,
    name: "variants",
  })

  const { editAllVariants, isPending } = useEditProductVariant()

  const onSubmit = async (data: EditProductVariantsSchemaType) => {
    const results = await editAllVariants(data.variants, product.id)

    const failed = results.filter((r) => r.status === "rejected")

    if (failed.length === 0) {
      toast.success("All variants updated successfully")
      onClose()
    } else {
      toast.error(
        `${failed.length} of ${results.length} variant${
          results.length > 1 ? "s" : ""
        } failed to update`
      )
      // Keep the modal open so the user can retry, since some updates
      // may have partially succeeded.
    }
  }

  return (
    <ExtendedForm
      form={form}
      onSubmit={onSubmit}
      onClose={onClose}
      submitText="Save Changes"
      cancelText="Cancel"
      isSubmitting={isPending}
    >
      {fields.map((field, index) => (
        <div key={field.id} className="space-y-4 rounded-lg border p-4">
          <p className="text-sm font-medium text-muted-foreground">
            Variant {index + 1}
          </p>

          <InputField<EditProductVariantsSchemaType>
            name={`variants.${index}.barcode`}
            label="Barcode"
            placeholder="Product Barcode"
          />

          <InputField<EditProductVariantsSchemaType>
            name={`variants.${index}.manufacturerSku`}
            label="Manufacturer SKU"
            placeholder="Manufacturer SKU"
          />

          <InputField<EditProductVariantsSchemaType>
            name={`variants.${index}.weight`}
            label="Weight"
            placeholder="Weight (kg)"
            type="number"
          />

          <InputMultiFile
            name={`variants.${index}.variantImage`}
            onUpload={uploadMultiImage}
          />

          <InputSwitch<EditProductVariantsSchemaType>
            name={`variants.${index}.isDefault`}
            label="Default Variant"
          />
        </div>
      ))}
    </ExtendedForm>
  )
}

export default UpdateAttributeInfo
