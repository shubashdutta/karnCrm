import { Check, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { SUPPLIER_STEPS } from "../constant"

interface StepperHeaderProps {
  currentStep: number
}

const StepperHeader = ({ currentStep }: StepperHeaderProps) => {
  return (
    <div className="flex items-center justify-center gap-3 rounded-2xl bg-white px-6 py-4 shadow-sm">
      {SUPPLIER_STEPS.map((step, index) => {
        const isCompleted = step.id < currentStep
        const isActive = step.id === currentStep

        return (
          <div key={step.id} className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium",
                  isCompleted && "bg-success text-white",
                  isActive && "bg-primary-500 text-white",
                  !isCompleted && !isActive && "bg-tertiary-50 text-tertiary-300"
                )}
              >
                {isCompleted ? <Check className="h-3.5 w-3.5" /> : step.id}
              </span>
              <span
                className={cn(
                  "text-sm font-medium",
                  isActive || isCompleted
                    ? "text-tertiary-100"
                    : "text-tertiary-300"
                )}
              >
                {step.title}
              </span>
            </div>
            {index < SUPPLIER_STEPS.length - 1 && (
              <ChevronRight className="h-4 w-4 text-tertiary-300" />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default StepperHeader
