//@ts-nocheck
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import useEditMedia from "../hooks/use-edit-media"
import { MediaFormSchema, type MediaFormSchemaType } from "../schema"
import { MediaForm } from "./media-form"
import type { IMedia } from "../type"
import ExtendedForm from "@/components/extended-components/extended-form"

interface EditMediaProps {
  Media: IMedia
  onClose: () => void
}

const EditMedia = ({ Media, onClose }: EditMediaProps) => {
  const form = useForm<MediaFormSchemaType>({
    resolver: zodResolver(MediaFormSchema),
    defaultValues: {
      fileName: Media.fileName,
      originalName: Media.originalName,
      url: Media.url,
      mimeType: Media.mimeType,
      extension: Media.extension,
      path: "",
      type: Media.type,
      size: Media.size,
    },
  })

  const { editMedia, isPending } = useEditMedia(Media, () => {
    form.reset()
    onClose()
  })
  const handleSubmit = (data: MediaFormSchemaType) => {
    editMedia(data)
  }

  return (
    <ExtendedForm
      form={form}
      onSubmit={handleSubmit}
      onClose={onClose}
      submitText="Update"
      cancelText="Cancel"
      isSubmitting={isPending}
    >
      <MediaForm />
    </ExtendedForm>
  )
}
export default EditMedia
