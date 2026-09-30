import {
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { InputField } from "@/components/extended-components/extended-input"
import InputSelect from "@/components/extended-components/input-select"

export const ScheduleForm = () => {
  return (
    <div className="space-y-8 rounded-xl bg-white p-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Campaign Duration
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Define which products are included in this campaign.
        </p>
      </div>

      <FormItem className="space-y-3">
        <FormLabel className="text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Participation Mode <span className="text-red-500">*</span>
        </FormLabel>
        <FormControl>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField name="startDate" label="Start Date" type="date" />
            <InputField name="endDate" label="End Date" type="date" />

            <InputField name="startTime" label="Start Time" type="time" />
            <InputField name="endTime" label="End Time" type="time" />

            <InputSelect
              name="timezone"
              title="Timezone"
              options={[
                { value: "UTC-12:00", label: "UTC-12:00" },
                { value: "UTC-11:00", label: "UTC-11:00" },
              ]}
            />
          </div>
        </FormControl>
        <FormMessage />
      </FormItem>
    </div>
  )
}
