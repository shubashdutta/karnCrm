import { useForm } from "react-hook-form"
import ExtendedForm from "@/components/extended-components/extended-form"
import RiderForm from "./rider-form"
import type { IDeliveryRider } from "../type"

interface AddRiderProps {
  onClose: () => void
  rider?: IDeliveryRider
}

const AddRider = ({ onClose, rider }: AddRiderProps) => {
  const form = useForm({
    defaultValues: {
      name: rider?.name ?? "",
      email: rider?.email ?? "",
      phoneNo: rider?.phoneNo ?? "",
      company: rider?.company ?? "",
      assignRoute: rider?.assignRoute ?? "",
    },
  })

  const onSubmit = () => {
    onClose()
  }

  return (
    <ExtendedForm
      form={form}
      onSubmit={onSubmit}
      onClose={onClose}
      submitText={rider ? "Save" : "Create"}
      cancelText="Cancel"
    >
      <RiderForm />
    </ExtendedForm>
  )
}

export default AddRider