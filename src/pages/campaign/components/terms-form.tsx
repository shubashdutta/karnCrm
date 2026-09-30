import { FormControl } from "@/components/ui/form"
import { InputTextarea } from "@/components/extended-components/input-textarea"
import { InputMultiFile } from "@/components/extended-components/input-multi-file"

export const Terms = () => {
  return (
    <div className="space-y-8 rounded-xl bg-white p-6">
      {/* Step Header */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Terms & Conditions
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Define legal terms that vendors and customers must agree to.
        </p>
      </div>

      <FormControl>
        <div className="mt-5 grid grid-cols-1 gap-4">
          <InputTextarea
            name="termsAndConditions"
            label="Terms & Conditions"
            placeholder="Enter the terms and conditions for this campaign"
          />
          <InputMultiFile name="termsAndConditionsFiles" title="Attach PDF" />
        </div>
      </FormControl>
    </div>
  )
}
