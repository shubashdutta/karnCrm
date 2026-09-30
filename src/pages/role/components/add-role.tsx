import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import useAddRole from "../hooks/use-add-role"
import { RoleFormSchema, type RoleFormSchemaType } from "../schema"
import { RoleForm } from "./role-form"
import ExtendedForm from "@/components/extended-components/extended-form"

interface AddRoleProps {
  onClose: () => void
}

const AddRole = ({ onClose }: AddRoleProps) => {
  const form = useForm<RoleFormSchemaType>({
    resolver: zodResolver(RoleFormSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  })

  const { addRole, isPending } = useAddRole(() => {
    form.reset()
    onClose()
  })

  const onSubmit = (data: RoleFormSchemaType) => {
    addRole(data)
  }

  return (
    <ExtendedForm
      form={form}
      onSubmit={onSubmit}
      onClose={onClose}
      submitText="Create"
      cancelText="Cancel"
      isSubmitting={isPending}
    >
      <RoleForm />
    </ExtendedForm>
  )
}

export default AddRole
