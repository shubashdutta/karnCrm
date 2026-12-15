import { Circle, CircleCheck } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Step2Variants } from "./attributes-variants"
import { Step3InventoryShipping } from "./inventory-shipping"
import { Step4SEOAndVisibility } from "./seo"
import { Step1BasicInfo } from "./basic-info"
import ExtendedForm from "@/components/extended-components/extended-form"
import { useProductStep, type ProductStep } from "../hooks/use-product-steps"
import { ProductFormSchema, type ProductFormSchemaType } from "../schema"
import useAddProduct from "../hooks/use-add-product"
import { PATH } from "@/constant/path"
import { useNavigate } from "react-router-dom"

const STEP_LABELS: Record<ProductStep, string> = {
  basic: "Basic Information",
  variants: "Attributes & Variants",
  inventory: "Pricing & Inventory",
  seo: "SEO & Marketing Controls",
}

export default function AddProductWizard() {
  const form = useForm<ProductFormSchemaType>({
    resolver: zodResolver(ProductFormSchema),
    defaultValues: {
      productName: "",
      categoryId: "",
      brandId: "",
      productImage: [],
      shortDescription: "Brief summary shown in product listings.",
      description: "",
      isConsumable: false,
      expiryAt: "",
      hasVariants: true,
      variants: [],
      warehouseId: "",
      lowStockAlert: 10,
      weight: 0.35,
      shippingClass: "Standard",
      length: 24,
      width: 24,
      height: 24,
      returnPeriod: "7 Days",
      warrantyPeriod: "1 Year",
      slug: "",
      metaTitle:
        "XPS 15 Premium Wireless Headphones - Noise Canceling | StoreAdmin",
      metaDescription:
        "Experience premium audio with the XPS 15 Wireless Headphones.",
      featured: false,
      newArrival: true,
      schedulePublish: undefined,
    },
  })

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

  const { addProduct, isPending } = useAddProduct(onClose)

  const onSubmit = (data: ProductFormSchemaType) => {
    addProduct(data)
  }

  const [productName, categoryId, price] = form.watch([
    "productName",
    "categoryId",
    "variants.0.price",
  ])
  const stock =
    form.watch("variants")?.reduce((sum, v) => sum + v.stock, 0) ?? 0

  const image = form.watch("productImage")?.[0] || "/images/placeholder.png"

  return (
    <>
      {/* Top Header */}
      <header className="mb-6">
        <div className="flex justify-between">
          <div>Completion</div>
          <span className="text-sm font-semibold text-primary-500">
            {stepIndex + 1}/{totalSteps}
          </span>
        </div>
        {/* Step Bar */}
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full bg-primary-500 transition-all duration-300"
            style={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left / Center - Form Area */}
        <div className="space-y-6 lg:col-span-2">
          <ExtendedForm
            form={form}
            onSubmit={onSubmit}
            onClose={isFirstStep ? onClose : previousStep}
            submitBtnType={isLastStep ? "submit" : "button"}
            onClick={nextStep}
            submitText={isLastStep ? "Publish Product" : "Next"}
            cancelText={isFirstStep ? "Cancel" : "Previous"}
            isSubmitting={isPending}
          >
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              {step === "basic" && <Step1BasicInfo />}
              {step === "variants" && <Step2Variants />}
              {step === "inventory" && <Step3InventoryShipping />}
              {step === "seo" && <Step4SEOAndVisibility />}
            </div>
          </ExtendedForm>
        </div>

        {/* Right Sidebar Widget Column */}
        <div className="space-y-6">
          {/* Realtime Preview Card */}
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
                //@ts-ignore
                src={image}
                width={300}
                height={300}
                alt="Product Preview"
                className="h-full w-full object-cover"
              />
            </div>

            <span className="text-xs font-semibold text-primary-500">
              {categoryId || "No category selected"}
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

            {/* Checklist Completion Status Tracker */}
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
