import { useState } from "react"
import type { UseFormReturn } from "react-hook-form"
import type { ProductFormSchemaType } from "../schema"

export type ProductStep = "basic" | "variants" | "inventory" | "seo"

const STEP_ORDER: ProductStep[] = ["basic", "variants", "inventory", "seo"]

const STEP_FIELDS: Record<ProductStep, (keyof ProductFormSchemaType)[]> = {
  basic: [
    "productName",
    "categoryId",
    "brandId",
    "productImage",
    "shortDescription",
    "description",
    "isConsumable",
  ],
  variants: ["hasVariants", "variants"],
  inventory: [
    "lowStockAlert",
    "warehouseId",
    "weight",
    "shippingClass",
    "length",
    "width",
    "height",
    "returnPeriod",
    "warrantyPeriod",
  ],
  seo: ["slug", "metaTitle", "metaDescription", "featured", "newArrival"],
}

export const useProductStep = (form: UseFormReturn<ProductFormSchemaType>) => {
  const [step, setStep] = useState<ProductStep>("basic")

  const stepIndex = STEP_ORDER.indexOf(step)
  const isFirstStep = stepIndex === 0
  const isLastStep = stepIndex === STEP_ORDER.length - 1

  const nextStep = async () => {
    const valid = await form.trigger(STEP_FIELDS[step])
    if (!valid) return false

    const nextIndex = stepIndex + 1
    if (nextIndex < STEP_ORDER.length) {
      setStep(STEP_ORDER[nextIndex])
    }
    return true
  }

  const previousStep = () => {
    const prevIndex = stepIndex - 1
    if (prevIndex >= 0) {
      setStep(STEP_ORDER[prevIndex])
    }
  }

  return {
    step,
    setStep,
    stepIndex,
    totalSteps: STEP_ORDER.length,
    isFirstStep,
    isLastStep,
    nextStep,
    previousStep,
  }
}
