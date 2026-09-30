import { InputField } from "@/components/extended-components/extended-input"
// import InputAsyncSelect from "@/components/extended-components/input-async-select"
import InputSelect from "@/components/extended-components/input-select"
// import { loadDepartmentOptions } from "../hooks/use-get-departments"
import type { UserFormSchemaType } from "../schema"

const ROLE_OPTIONS = [
  { label: "Manager", value: "Manager" },
  { label: "Support", value: "Support" },
  { label: "Document Handler", value: "Document Handler" },
  { label: "Call Receiver", value: "Call Receiver" },
]

export const UserForm = () => {
  return (
    <div className="flex flex-col gap-4">
      <InputField<UserFormSchemaType>
        name="name"
        label="Name"
        placeholder="Name"
      />

      <div className="grid grid-cols-2 gap-4">
        <InputField<UserFormSchemaType>
          name="email"
          label="Email"
          placeholder="Email"
        />
        <InputField<UserFormSchemaType>
          name="phoneNo"
          label="Phone No."
          placeholder="Phone No."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* <InputAsyncSelect
          name="department"
          title="Department"
          placeholder="Select department"
          loadOptions={loadDepartmentOptions}
          defaultOption={
            user ? { label: user.department, value: user.departmentId } : null
          }
        /> */}
        <InputSelect<UserFormSchemaType>
          name="role"
          title="Role"
          placeholder="Select role"
          options={ROLE_OPTIONS}
        />
      </div>
    </div>
  )
}
