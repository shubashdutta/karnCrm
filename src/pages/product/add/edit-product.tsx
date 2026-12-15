//@ts-nocheck
import { useEffect } from "react"
import { Circle, CircleCheck } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate } from "react-router-dom"
import { Step2Variants } from "./attributes-variants"
import { Step3InventoryShipping } from "./inventory-shipping"
import { Step4SEOAndVisibility } from "./seo"
import { Step1BasicInfo } from "./basic-info"
import ExtendedForm from "@/components/extended-components/extended-form"
import { useProductStep, type ProductStep } from "../hooks/use-product-steps"
import { ProductFormSchema, type ProductFormSchemaType } from "../schema"
import useEditProduct from "../hooks/use-edit-product"
import useGetProductDetail from "../hooks/use-get-product-detail"
import { mapProductToFormValues } from "../hooks/map-product-to-form-values"
import { PATH } from "@/constant/path"
import { Link } from "react-router-dom"
import { ChevronLeft } from "lucide-react"

const STEP_LABELS: Record<ProductStep, string> = {
  basic: "Basic Information",
  variants: "Attributes & Variants",
  inventory: "Pricing & Inventory",
  seo: "SEO & Marketing Controls",
}

export default function EditProduct() {
  const { product, isLoading } = useGetProductDetail()
  console.log("product", product)

  const form = useForm<ProductFormSchemaType>({
    resolver: zodResolver(ProductFormSchema),
    // Placeholder defaults so the form isn't uncontrolled before the
    // product loads — reset() below overwrites these once the fetch
    // resolves.
    defaultValues: {
      productName: "",
      categoryId: "",
      brandId: "",
      productImage: [],
      shortDescription: "",
      description: "",
      isConsumable: false,
      expiryAt: "",
      hasVariants: true,
      variants: [],
      warehouseId: "",
      lowStockAlert: 10,
      weight: undefined,
      shippingClass: "",
      length: undefined,
      width: undefined,
      height: undefined,
      returnPeriod: "7 Days",
      warrantyPeriod: "1 Year",
      slug: "",
      metaTitle: "",
      metaDescription: "",
      featured: false,
      newArrival: true,
      schedulePublish: undefined,
    },
  })

  // Populate once the product has actually loaded. reset() rather than
  // async defaultValues keeps this structurally identical to
  // AddProductWizard and avoids a render where the form exists but isn't
  // resolver-backed yet.
  useEffect(() => {
    if (product) {
      form.reset(mapProductToFormValues(product))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product])

  const navigate = useNavigate()

  const {
    step,
    stepIndex,
    totalSteps,
    isFirstStep,
    isLastStep,
    nextStep,
    previousStep,
  } = useProductStep(form)

  const onClose = () => {
    form.reset()
    navigate(PATH.product.list)
  }

  const { editProduct, isPending } = useEditProduct(onClose)

  const onSubmit = (data: ProductFormSchemaType) => {
    editProduct(data)
  }

  const [productName, categoryId, price] = form.watch([
    "productName",
    "categoryId",
    "variants.0.price",
  ])
  const stock =
    form.watch("variants")?.reduce((sum, v) => sum + v.stock, 0) ?? 0

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-gray-400">
        Loading product…
      </div>
    )
  }

  return (
    <>
      <Link
        to={PATH.product.list}
        className="mb-4 flex w-fit items-center gap-1 text-sm text-tertiary-300 hover:text-tertiary-100"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to All Products
      </Link>
      <header className="mb-6">
        <div className="flex justify-beptween">
          <div>Completion</div>
          <span className="text-sm font-semibold text-primary-500">
            {stepIndex + 1}/{totalSteps}
          </span>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full bg-primary-500 transition-all duration-300"
            style={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <ExtendedForm
            form={form}
            onSubmit={onSubmit}
            onClose={isFirstStep ? onClose : previousStep}
            submitBtnType={isLastStep ? "submit" : "button"}
            onClick={nextStep}
            submitText={isLastStep ? "Save Changes" : "Next"}
            cancelText={isFirstStep ? "Cancel" : "Previous"}
            isSubmitting={isPending}
          >
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              {step === "basic" && (
                <Step1BasicInfo
                  defaultCategory={product?.category}
                  defaultBrand={product?.brand}
                />
              )}{" "}
              {step === "variants" && <Step2Variants />}
              {step === "inventory" && <Step3InventoryShipping />}
              {step === "seo" && <Step4SEOAndVisibility />}
            </div>
          </ExtendedForm>
        </div>

        <div className="space-y-6">
          <div className="sticky top-6 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
                Live Preview
              </span>
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                Draft
              </span>
            </div>

            <div className="mb-4 flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gray-100">
              <img
                src={
                  form.watch("productImage")?.[0] || "/images/placeholder.png"
                }
                width={300}
                height={300}
                alt="Product Preview"
                className="h-full w-full object-cover"
              />
            </div>

            <span className="text-xs font-semibold text-primary-500">
              {product?.category?.name || "No category selected"}
            </span>
            <h3 className="mt-0.5 line-clamp-2 text-base font-bold text-gray-800">
              {productName}
            </h3>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-gray-900">
                Rs {price ?? 0}
              </span>
            </div>

            <div className="mt-2 inline-block rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-600">
              {stock} in stock
            </div>

            <button
              type="button"
              className="mt-4 w-full rounded-xl bg-primary-500 py-2.5 text-sm font-medium text-white transition hover:bg-purple-700"
            >
              Add to Cart
            </button>

            <div className="mt-6 border-t border-gray-100 pt-4">
              <div className="mb-2 flex justify-between text-xs font-semibold text-gray-600">
                <span>Completion</span>
                <span>
                  {stepIndex + 1}/{totalSteps}
                </span>
              </div>
              <ul className="space-y-2 text-xs text-gray-500">
                {(Object.keys(STEP_LABELS) as ProductStep[]).map((s, index) => (
                  <ChecklistItem
                    key={s}
                    label={STEP_LABELS[s]}
                    done={
                      index < stepIndex || (index === stepIndex && isLastStep)
                    }
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function ChecklistItem({ label, done }: { label: string; done: boolean }) {
  return (
    <li className="flex items-center gap-2">
      {done ? (
        <CircleCheck className="text-emerald-500" />
      ) : (
        <Circle className="text-gray-300" />
      )}
      <span className={done ? "text-gray-700 line-through" : ""}>{label}</span>
    </li>
  )
}
