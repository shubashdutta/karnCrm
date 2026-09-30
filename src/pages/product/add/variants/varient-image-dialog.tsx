import { useEffect, useState } from "react"
import { useFormContext } from "react-hook-form"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import uploadImage from "@/hooks/use-upload-image"
import type { ProductFormSchemaType } from "../../schema"
import { InputMultiFile } from "@/components/extended-components/input-multi-file"

export interface ImageModalTarget {
  variantIndex: number
  attributeId: string
  attributeLabel: string
  valueId: string
  valueLabel: string
}

interface VariantImageDialogProps {
  target: ImageModalTarget | null
  onClose: () => void
}

export function VariantImageDialog({
  target,
  onClose,
}: VariantImageDialogProps) {
  const form = useFormContext<ProductFormSchemaType>()
  const [hasUploaded, setHasUploaded] = useState(false)

  useEffect(() => {
    setHasUploaded(false)
  }, [target?.variantIndex])

  if (!target) {
    return (
      <ExtendedDialog open={false} onOpenChange={() => {}} title="Set image">
        {null}
      </ExtendedDialog>
    )
  }

  const fieldName = `variants.${target.variantIndex}.varientImage` as const

  const handleUpload = async (file: File) => {
    const url = await uploadImage(file)
    form.setValue(fieldName, [url], { shouldDirty: true })
    setHasUploaded(true)
    return url
  }

  return (
    <ExtendedDialog
      open={!!target}
      onOpenChange={(open) => !open && onClose()}
      title={`Image for ${target.attributeLabel}: ${target.valueLabel}`}
    >
      <div className="space-y-4">
        <InputMultiFile name={fieldName} onUpload={handleUpload} />

        <div className="flex justify-end">
          <button
            type="button"
            disabled={!hasUploaded}
            onClick={onClose}
            className="rounded-xl bg-[#8a3fd1] px-4 py-2 text-xs font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
          >
            Done
          </button>
        </div>
      </div>
    </ExtendedDialog>
  )
}
