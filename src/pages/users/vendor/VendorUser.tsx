import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import ExtendedForm from "@/components/extended-components/extended-form"
import { InputField } from "@/components/extended-components/extended-input"
import { validators } from "@/utils/schema"
import { useCreateVendorUser } from "@/pages/product/hooks/vendoruser.hook"

const VendorUserSchema = z.object({
  name: validators.requiredString("Name"),
  email: validators.email("Email"),
  phone: validators.required("Phone"),
})

type VendorUserSchemaType = z.infer<typeof VendorUserSchema>

interface VendorUserProps {
  vendorId: string
  onClose?: () => void
}

const VendorUser = ({ vendorId, onClose }: VendorUserProps) => {
  const form = useForm<VendorUserSchemaType>({
    resolver: zodResolver(VendorUserSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  })

  const { mutate: createVendorUser, isPending } = useCreateVendorUser(() => {
    form.reset()
    onClose?.()
  })

  const handleSubmit = (data: VendorUserSchemaType) => {
    createVendorUser({ id: vendorId, payload: data })
  }

  return (
    <div className="mt-5">
      <ExtendedForm
        form={form}
        onSubmit={handleSubmit}
        onClose={onClose}
        submitText="Create"
        showCancelBtn={Boolean(onClose)}
        isSubmitting={isPending}
      >
        <div className="space-y-4">
          <InputField<VendorUserSchemaType>
            name="name"
            label="Name"
            placeholder="Vendor 1 User"
          />
          <InputField<VendorUserSchemaType>
            name="email"
            label="Email"
            placeholder="sharangyawali@gmail.com"
          />
          <InputField<VendorUserSchemaType>
            name="phone"
            label="Phone"
            placeholder="9861542345"
          />
        </div>
      </ExtendedForm>
    </div>
  )
}

export default VendorUser
