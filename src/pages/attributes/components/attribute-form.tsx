import { Controller, useFieldArray, useFormContext } from "react-hook-form"
import { Plus, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import ExtendedButton from "@/components/extended-components/extended-button"
import { isColorAttribute } from "../utils"
import type { AttributeFormSchemaType } from "../schema"
import { InputField } from "@/components/extended-components/extended-input"

interface AttributeFormProps {
  nameDisabled?: boolean
}

export const AttributeForm = ({ nameDisabled = false }: AttributeFormProps) => {
  const form = useFormContext<AttributeFormSchemaType>()
  const name = form.watch("name")
  const isColor = isColorAttribute(name)

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "options",
  })

  const handleAddOption = () => {
    append(isColor ? { value: "", code: "#000000" } : { value: "" })
  }

  return (
    <div className="space-y-5">
      <InputField<AttributeFormSchemaType>
        name="name"
        label="Attribute Name"
        placeholder="Enter attribute name"
        isDisabled={nameDisabled}
      />

      <div>
        <p className="mb-2 text-sm font-normal text-tertiary-100">Options</p>

        <div className="space-y-3">
          {fields.map((field, index) => (
            <div key={field.id} className="flex items-start gap-2">
              {isColor && (
                <Controller
                  control={form.control}
                  name={`options.${index}.code`}
                  render={({ field: colorField, fieldState }) => (
                    <div className="flex shrink-0 items-start gap-2">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md border border-[#D3D4D6]">
                        <input
                          type="color"
                          value={colorField.value || "#000000"}
                          onChange={(e) =>
                            colorField.onChange(e.target.value.toUpperCase())
                          }
                          className="absolute inset-0 h-full w-full cursor-pointer border-none p-0 opacity-0"
                          aria-label="Pick color"
                        />
                        <div
                          className="pointer-events-none h-full w-full"
                          style={{
                            backgroundColor: colorField.value || "#FFFFFF",
                          }}
                        />
                      </div>
                      <div className="w-24">
                        <Input
                          value={colorField.value ?? ""}
                          onChange={(e) =>
                            colorField.onChange(e.target.value.toUpperCase())
                          }
                          onBlur={colorField.onBlur}
                          placeholder="#000000"
                        />
                        {fieldState.error && (
                          <p className="mt-1 text-xs text-destructive">
                            {fieldState.error.message}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                />
              )}

              <Controller
                control={form.control}
                name={`options.${index}.value`}
                render={({ field: valueField, fieldState }) => (
                  <div className="flex-1">
                    <Input
                      {...valueField}
                      placeholder={isColor ? "e.g. Cyan brand" : "e.g. Small"}
                    />
                    {fieldState.error && (
                      <p className="mt-1 text-xs text-destructive">
                        {fieldState.error.message}
                      </p>
                    )}
                  </div>
                )}
              />

              <button
                type="button"
                aria-label="Remove option"
                onClick={() => fields.length > 1 && remove(index)}
                disabled={fields.length <= 1}
                className="mt-2.5 shrink-0 cursor-pointer text-destructive disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <ExtendedButton
          type="button"
          text="New Options"
          variantType="soft"
          radius="medium"
          size="small"
          className="mt-3"
          icon={<Plus className="h-3.5 w-3.5" />}
          onClick={handleAddOption}
        />
      </div>
    </div>
  )
}
