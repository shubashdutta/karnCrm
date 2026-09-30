import { useForm } from "react-hook-form"
import ExtendedForm from "@/components/extended-components/extended-form"
import useEditCustomer from "../hooks/use-edit-customer"
import CustomerForm from "./customer-form"
import type { ICustomer, ICustomerFormPayload } from "../type"

interface EditCustomerProps {
  onClose: () => void
  customer: ICustomer
}

const EditCustomer = ({ onClose, customer }: EditCustomerProps) => {
  const form = useForm<ICustomerFormPayload>({
    defaultValues: {
      name: customer.name,
      email: customer.email,
      phoneNo: customer.phoneNo,
    },
  })

  const { editCustomer, isPending } = useEditCustomer(customer, () => {
    form.reset()
    onClose()
  })

  const onSubmit = (data: ICustomerFormPayload) => {
    editCustomer(data)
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
      <CustomerForm />
    </ExtendedForm>
  )
}

export default EditCustomer
