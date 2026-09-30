import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import ExtendedForm from "@/components/extended-components/extended-form"
import useAddAttribute from "../hooks/use-add-attribute"
import { AttributeFormSchema, type AttributeFormSchemaType } from "../schema"
import { AttributeForm } from "./attribute-form"

interface AddAttributeProps {
  attributeId: string
  attributeName: string
  onClose: () => void
}

const AddAttribute = ({
  attributeId,
  attributeName,
  onClose,
}: AddAttributeProps) => {
  const form = useForm<AttributeFormSchemaType>({
    resolver: zodResolver(AttributeFormSchema),
    defaultValues: {
      name: attributeName,
      options: [{ value: "" }, { value: "" }],
    },
  })

  const { addAttribute, isPending } = useAddAttribute(() => {
    form.reset()
    onClose()
  })

  const onSubmit = (data: AttributeFormSchemaType) => {
    // data.name is display-only here (disabled field, already the
    // attribute's real name) — not part of the value-creation payload.
    addAttribute({ attributeId, options: data.options })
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
      <AttributeForm nameDisabled />
    </ExtendedForm>
  )
}

export default AddAttribute
