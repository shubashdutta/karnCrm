import { InputField } from "@/components/extended-components/extended-input"
import { InputTextarea } from "@/components/extended-components/input-textarea"
import type { RoleFormSchemaType } from "../schema"

export const RoleForm = () => {
  return (
    <div className="space-y-5">
      <InputField<RoleFormSchemaType>
        name="name"
        label="Role Name"
        placeholder="e.g. Manager"
      />

      <InputTextarea<RoleFormSchemaType>
        name="description"
        label="Description"
        placeholder="Short description of this role"
      />
    </div>
  )
}
