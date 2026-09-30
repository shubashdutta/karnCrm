import { useRef } from "react"
import { z } from "zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axiosInstance from "@/lib/axios-instance"
import type { IApiErrorResponse, IApiResponseType } from "@/lib/type"
import { toast } from "react-toastify"
import { END_POINT } from "@/constant/end-point"
import { KEYS } from "@/constant/keys"
import type { IAttribute } from "../type"
import ExtendedForm from "@/components/extended-components/extended-form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { InputField } from "@/components/extended-components/extended-input"
import useDisclosure from "@/hooks/use-disclosure"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import AddAttribute from "./add-attribute"

const AttributeNameSchema = z.object({
  name: z.string().min(1, "Attribute name is required"),
  code: z.string().min(1, "Attribute code is required"),
})
type AttributeNameFormValues = z.infer<typeof AttributeNameSchema>

// Accepts the created attribute so the caller can capture id/name —
// previously this was `() => void` and threw the response away.
const useAddAttribute = (onSuccess: (attribute: IAttribute) => void) => {
  const queryClient = useQueryClient()

  const addAttribute = async (data: AttributeNameFormValues) => {
    const response = await axiosInstance.post(END_POINT.ATTRIBUTE.CREATE, data)
    return response.data
  }

  const { mutate, isPending, error } = useMutation<
    IApiResponseType<IAttribute>,
    IApiErrorResponse,
    AttributeNameFormValues
  >({
    mutationFn: addAttribute,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: [KEYS.attributes] })
      toast.success(res?.message ?? "Attribute created successfully")
      //@ts-ignore
      onSuccess(res.data)
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create attribute. Please try again."
      )
    },
  })

  return {
    isPending,
    error,
    addAttribute: mutate,
  }
}

const AttributeName = ({ onClose }: { onClose: () => void }) => {
  const attributeValueModal = useDisclosure()
  // Holds the just-created attribute so the values dialog knows which
  // attributeId to attach options to, and can show its name in the
  // title. A ref is enough here — nothing needs to re-render off this
  // value changing; the dialog only reads it once it's already open,
  // and useDisclosure's state change is what drives that re-render.
  const createdAttributeRef = useRef<IAttribute | null>(null)

  const form = useForm<AttributeNameFormValues>({
    resolver: zodResolver(AttributeNameSchema),
    defaultValues: {
      name: "",
      code: "",
    },
  })

  const { addAttribute, isPending } = useAddAttribute((attribute) => {
    createdAttributeRef.current = attribute
    form.reset()
    attributeValueModal.open()
  })

  const onSubmit = (data: AttributeNameFormValues) => {
    addAttribute(data)
  }

  const handleValuesModalClose = () => {
    attributeValueModal.close()
    createdAttributeRef.current = null
    onClose()
  }

  return (
    <>
      <ExtendedForm
        form={form}
        onSubmit={onSubmit}
        onClose={onClose}
        submitText="Create"
        cancelText="Cancel"
        isSubmitting={isPending}
      >
        <div className="space-y-5">
          <InputField<AttributeNameFormValues>
            name="name"
            label="Attribute Name"
            placeholder="Enter attribute name"
          />
          <InputField<AttributeNameFormValues>
            name="code"
            label="Attribute Code"
            placeholder="Enter attribute code"
          />
        </div>
      </ExtendedForm>

      <ExtendedDialog
        open={attributeValueModal.isOpen}
        onOpenChange={attributeValueModal.set}
        title={
          createdAttributeRef.current
            ? `Add Values for "${createdAttributeRef.current.name}"`
            : "Add New Attributes"
        }
      >
        {createdAttributeRef.current && (
          <AddAttribute
            attributeId={createdAttributeRef.current.id}
            attributeName={createdAttributeRef.current.name}
            onClose={handleValuesModalClose}
          />
        )}
      </ExtendedDialog>
    </>
  )
}

export default AttributeName
