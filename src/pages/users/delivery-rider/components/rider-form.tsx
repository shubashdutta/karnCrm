import { InputField } from "@/components/extended-components/extended-input"
import InputSelect from "@/components/extended-components/input-select"

const ROUTE_OPTIONS = [
  { label: "Kathmandu North", value: "Kathmandu North" },
  { label: "Kathmandu West", value: "Kathmandu West" },
  { label: "Kathmandu Central", value: "Kathmandu Central" },
  { label: "Lalitpur South", value: "Lalitpur South" },
  { label: "Bhaktapur", value: "Bhaktapur" },
  { label: "Bhaktapur East", value: "Bhaktapur East" },
  { label: "Pokhara Lakeside", value: "Pokhara Lakeside" },
  { label: "Pokhara Old Market", value: "Pokhara Old Market" },
  { label: "Madhyapur", value: "Madhyapur" },
  { label: "Lakeside South", value: "Lakeside South" },
]

export const RiderForm = () => {
  return (
    <div className="flex flex-col gap-4">
      <InputField name="name" label="Name" placeholder="Name" isRequired={false} />

      <div className="grid grid-cols-2 gap-4">
        <InputField name="email" label="Email" placeholder="Email" isRequired={false} />
        <InputField
          name="phoneNo"
          label="Phone No."
          placeholder="Phone"
          isRequired={false}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <InputField
          name="company"
          label="Company"
          placeholder="Company"
          isRequired={false}
        />
        <InputSelect
          name="assignRoute"
          title="Assign Route"
          placeholder="Delivery Route"
          options={ROUTE_OPTIONS}
          isRequired={false}
        />
      </div>
    </div>
  )
}

export default RiderForm