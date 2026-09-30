import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import useEditRole from "../hooks/use-edit-role"
import { RoleFormSchema, type RoleFormSchemaType } from "../schema"
import { RoleForm } from "./role-form"
import type { IRole } from "../type"
import ExtendedForm from "@/components/extended-components/extended-form"

interface EditRoleProps {
  role: IRole
  onClose: () => void
}

const EditRole = ({ role, onClose }: EditRoleProps) => {
  const form = useForm<RoleFormSchemaType>({
    resolver: zodResolver(RoleFormSchema),
    defaultValues: {
      name: role.name,
      description: role.description,
    },
  })

  const { editRole, isPending } = useEditRole(role, () => {
    form.reset()
    onClose()
  })

  const onSubmit = (data: RoleFormSchemaType) => {
    editRole(data)
  }

  return (
    <ExtendedForm
      form={form}
      onSubmit={onSubmit}
      onClose={onClose}
      submitText="Save"
      cancelText="Cancel"
      isSubmitting={isPending}
    >
      <RoleForm />
    </ExtendedForm>
  )
}

export default EditRole
