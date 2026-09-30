import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import ExtendedForm from "@/components/extended-components/extended-form"
import useAddMedia from "../hooks/use-add-media"
import { MediaForm } from "./media-form"
import { MediaFormSchema, type MediaFormSchemaType } from "../schema"

interface AddMediaProps {
  onClose: () => void
}

const AddMedia = ({ onClose }: AddMediaProps) => {
  const form = useForm<MediaFormSchemaType>({
    resolver: zodResolver(MediaFormSchema),
    defaultValues: {
      fileName: "",
      originalName: "",
      url: "",
      mimeType: "",
      extension: "",
      path: "",
      type: "IMAGE",
      size: 0,
    },
  })

  const { addMedia, isPending } = useAddMedia(() => {
    form.reset()
    onClose()
  })

  const handleSubmit = (data: MediaFormSchemaType) => {
    addMedia(data)
  }
  return (
    <ExtendedForm
      form={form}
      onSubmit={handleSubmit}
      onClose={onClose}
      submitText="Create"
      cancelText="Cancel"
      isSubmitting={isPending}
    >
      <MediaForm />
    </ExtendedForm>
  )
}

export default AddMedia
