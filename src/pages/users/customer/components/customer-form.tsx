import { InputField } from "@/components/extended-components/extended-input"

export const CustomerForm = () => {
  return (
    <div className="flex flex-col gap-4">
      <InputField
        name="name"
        label="Name"
        placeholder="Name"
        isRequired={false}
      />

      <div className="grid grid-cols-2 gap-4">
        <InputField
          name="email"
          label="Email"
          placeholder="Email"
          isRequired={false}
        />
        <InputField
          name="phoneNo"
          label="Phone No."
          placeholder="Phone"
          isRequired={false}
        />
      </div>
    </div>
  )
}

export default CustomerForm
