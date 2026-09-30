import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import ExtendedForm from "@/components/extended-components/extended-form"
import useEditAttribute from "../hooks/use-edit-attribute"
import { AttributeFormSchema, type AttributeFormSchemaType } from "../schema"
import { AttributeForm } from "./attribute-form"
import type { IAttribute } from "../type"

interface EditAttributeProps {
  attribute: IAttribute
  onClose: () => void
}

const EditAttribute = ({ attribute, onClose }: EditAttributeProps) => {
  const form = useForm<AttributeFormSchemaType>({
    resolver: zodResolver(AttributeFormSchema),
    defaultValues: {
      name: attribute.name,
      options: attribute?.values?.map((option) => ({
        id: option.id,
        value: option.value,
        code: option.code ?? undefined,
      })),
    },
  })

  const { editAttribute, isPending } = useEditAttribute(attribute, () => {
    form.reset()
    onClose()
  })

  const onSubmit = (data: AttributeFormSchemaType) => {
    editAttribute(data)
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
      <AttributeForm nameDisabled />
    </ExtendedForm>
  )
}

export default EditAttribute
