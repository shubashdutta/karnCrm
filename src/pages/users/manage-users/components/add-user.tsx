import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import ExtendedForm from "@/components/extended-components/extended-form"
import useAddUser from "../hooks/use-add-user"
import { UserFormSchema, type UserFormSchemaType } from "../schema"
import { UserForm } from "./user-form"

interface AddUserProps {
  onClose: () => void
}

const AddUser = ({ onClose }: AddUserProps) => {
  const form = useForm<UserFormSchemaType>({
    resolver: zodResolver(UserFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phoneNo: "",
      // department: "",
      role: "",
    },
  })

  const { addUser, isPending } = useAddUser(() => {
    form.reset()
    onClose()
  })

  const onSubmit = (data: UserFormSchemaType) => {
    addUser(data)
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
      <UserForm />
    </ExtendedForm>
  )
}

export default AddUser
