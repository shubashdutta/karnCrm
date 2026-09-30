import type { UseFormReturn } from "react-hook-form"
import { ChevronLeft, ChevronRight, Save } from "lucide-react"
import { Form } from "@/components/ui/form"
import ExtendedButton from "@/components/extended-components/extended-button"
import StepperHeader from "./stepper-header"
import BasicInfoStep from "./basic-info-step"
import BusinessInfoStep from "./business-info-step"
import PreviewStep from "./preview-step"
import type { SupplierFormSchemaType } from "../schema"

interface SupplierWizardProps {
  title: string
  form: UseFormReturn<SupplierFormSchemaType>
  currentStep: number
  onNext: () => void
  onPrevious: () => void
  onSaveDraft: () => void
  isSubmitting: boolean
  completeLabel?: string
}

const SupplierWizard = ({
  title,
  form,
  currentStep,
  onNext,
  onPrevious,
  onSaveDraft,
  isSubmitting,
  completeLabel = "Complete",
}: SupplierWizardProps) => {
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold text-tertiary-100">{title}</h1>

      <StepperHeader currentStep={currentStep} />

      <Form {...form}>
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          {currentStep === 1 && <BasicInfoStep />}
          {currentStep === 2 && <BusinessInfoStep />}
          {currentStep === 3 && <PreviewStep />}

          <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm">
            <ExtendedButton
              type="button"
              variant="outline"
              text="Previous"
              radius="medium"
              icon={<ChevronLeft className="h-3.5 w-3.5" />}
              onClick={onPrevious}
              disabled={isSubmitting}
            />

            <div className="flex items-center gap-3">
              <ExtendedButton
                type="button"
                variant="outline"
                text="Save Draft"
                radius="medium"
                icon={<Save className="h-3.5 w-3.5" />}
                onClick={onSaveDraft}
                disabled={isSubmitting}
              />
              <ExtendedButton
                type="button"
                text={currentStep === 3 ? completeLabel : "Next Step"}
                radius="medium"
                iconPosition="right"
                icon={
                  currentStep === 3 ? undefined : (
                    <ChevronRight className="h-3.5 w-3.5" />
                  )
                }
                onClick={onNext}
                isLoading={isSubmitting}
              />
            </div>
          </div>
        </form>
      </Form>
    </div>
  )
}

export default SupplierWizard
