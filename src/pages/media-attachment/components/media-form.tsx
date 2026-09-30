import { InputField } from "@/components/extended-components/extended-input"
import { InputTextarea } from "@/components/extended-components/input-textarea"
import type { MediaFormSchemaType } from "../schema"
import InputSelect from "@/components/extended-components/input-select"

export const MediaForm = () => {
  return (
    <div className="my-2">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="relative grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
            <InputField<MediaFormSchemaType>
              name="fileName"
              label="File Name"
              placeholder="Enter File Name"
            />
            <InputField<MediaFormSchemaType>
              name="originalName"
              label="Original Name"
              placeholder="Enter Original Name"
            />
            <InputField<MediaFormSchemaType>
              name="url"
              label="URL"
              placeholder="Enter URL"
            />
            <InputField<MediaFormSchemaType>
              name="path"
              label="Path"
              placeholder="Enter Path"
            />
            <InputSelect<MediaFormSchemaType>
              name="type"
              title="Type"
              options={[
                { value: "IMAGE", label: "Image" },
                { value: "VIDEO", label: "Video" },
                { value: "AUDIO", label: "Audio" },
                { value: "DOCUMENT", label: "Document" },
                { value: "OTHER", label: "Other" },
              ]}
              placeholder="Enter Type"
            />
            <InputField<MediaFormSchemaType>
              name="mimeType"
              label="MIME Type"
              placeholder="Enter MIME Type"
            />
            <InputField<MediaFormSchemaType>
              name="extension"
              label="Extension"
              placeholder="Enter Extension"
            />
            <InputField<MediaFormSchemaType>
              name="size"
              label="Size"
              placeholder="Enter Size"
            />
          </div>
          {/* <ExtendedButton
            disabled={!name}
            type="button"
            variant="outline"
            text="Auto Generate"
            className="mt-6 h-11"
            onClick={() =>
              form.setValue("slug", toSlug(name ?? ""), {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
              })
            }
          /> */}
        </div>
        <InputTextarea
          name="description"
          label="Description"
          placeholder="Description"
        />
      </div>
    </div>
  )
}
