import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import ExtendedForm from "@/components/extended-components/extended-form"
import useEditUser from "../hooks/use-edit-user"
import { UserFormSchema, type UserFormSchemaType } from "../schema"
import { UserForm } from "./user-form"
import type { IUser } from "../type"

interface EditUserProps {
  user: IUser
  onClose: () => void
}

const EditUser = ({ user, onClose }: EditUserProps) => {
  const form = useForm<UserFormSchemaType>({
    resolver: zodResolver(UserFormSchema),
    defaultValues: {
      name: user.businessName,
      email: user.email,
      phoneNo: user.phoneNo,
      // department: user.departmentId,
      role: user.role,
    },
  })

  const { editUser, isPending } = useEditUser(user, () => {
    form.reset()
    onClose()
  })

  const onSubmit = (data: UserFormSchemaType) => {
    editUser(data)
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
      <UserForm />
    </ExtendedForm>
  )
}

export default EditUser
