//@ts-nocheck
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import ExtendedForm from "@/components/extended-components/extended-form"
import { InputField } from "@/components/extended-components/extended-input"
import useEditProduct from "./hooks/use-edit-info"
import {
  EditProductBasicInfoSchema,
  type EditProductBasicInfoSchemaType,
} from "../schema"
import type { IProduct } from "../type"
import {
  getBrandLoadOptions,
  getCategoryLoadOptions,
} from "@/utils/loadOptions"
import InputAsyncSelect from "@/components/extended-components/input-async-select"
import { InputMultiFile } from "@/components/extended-components/input-multi-file"
import uploadMultiImage from "@/hooks/use-upload-images"
import { InputSwitch } from "@/components/extended-components/input-switch"

interface EditProductProps {
  product: IProduct
  onClose: () => void
}

const EditProduct = ({ product, onClose }: EditProductProps) => {
  const productId = product.id
  const onSuccess = () => {
    console.log("Product updated successfully")
    onClose()
  }

  const form = useForm<EditProductBasicInfoSchemaType>({
    resolver: zodResolver(EditProductBasicInfoSchema),
    defaultValues: {
      categoryId: product?.category?.id ?? "",
      brandId: product?.brand?.id ?? "",
      productImage: product.productImage ?? [],
      productName: product.name,
      slug: product.slug,
      description: product.description ?? "",
      shortDescription: product.shortDescription ?? "",
      featured: product.featured ?? false,
      newArrival: product.newArrival ?? false,
    },
  })

  console.log("isValid:", form.formState.isValid)
  console.log("errors:", form.formState.errors)
  console.log("current values:", form.watch())
  console.log("Form default values:", form.getValues())

  const { editProduct, isPending } = useEditProduct({
    productId,
    onSuccess,
    onClose,
  })

  const onSubmit = (data: EditProductBasicInfoSchemaType) => {
    editProduct(data)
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
      <InputField<EditProductBasicInfoSchemaType>
        name="productName"
        label="Product Name"
        placeholder="Product Name"
      />

      <InputField<EditProductBasicInfoSchemaType>
        name="slug"
        label="Slug"
        placeholder="url-friendly-identifier"
      />

      <div className="flex items-center gap-3">
        <InputAsyncSelect
          name="categoryId"
          title="Category"
          placeholder="Select category"
          loadOptions={getCategoryLoadOptions}
        />

        <InputAsyncSelect
          name="brandId"
          title="Brand"
          placeholder="Select brand"
          loadOptions={getBrandLoadOptions}
        />
      </div>

      <InputField<EditProductBasicInfoSchemaType>
        name="shortDescription"
        label="Short Description"
        placeholder="Short summary shown in listings"
      />

      <InputField<EditProductBasicInfoSchemaType>
        name="description"
        label="Description"
        placeholder="Full product description"
      />

      <InputMultiFile name="productImage" onUpload={uploadMultiImage} />

      <div className="flex items-center gap-6">
        <InputSwitch name="featured" label="Featured" />

        <InputSwitch name="newArrival" label="New Arrival" />
      </div>
    </ExtendedForm>
  )
}

export default EditProduct
