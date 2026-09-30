import { isColorAttribute } from "../utils"
import type { IAttribute } from "../type"

const ViewAttribute = ({ attribute }: { attribute: IAttribute }) => {
  const isColor = isColorAttribute(attribute.name)

  return (
    <div className="space-y-4">
      <div>
        <p className="text-lg font-medium text-tertiary-100">
          {attribute.name}
        </p>
        <p className="text-sm text-tertiary-300">
          {attribute?.values?.length} option
          {attribute?.values?.length > 1 ? "s" : ""}
        </p>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium tracking-wide text-tertiary-300 uppercase">
          Values
        </p>
        <div className="flex flex-wrap gap-2">
          {attribute?.values?.map((option) => (
            <span
              key={option.id}
              className="flex items-center gap-1.5 rounded-full border border-tertiary-75 px-3 py-1 text-sm text-tertiary-100"
            >
              {isColor && option.code && (
                <span
                  className="h-3.5 w-3.5 shrink-0 rounded-full border border-tertiary-75"
                  style={{ backgroundColor: option.code }}
                />
              )}
              {option.value}
              {isColor && option.code && (
                <span className="text-xs text-tertiary-300">{option.code}</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ViewAttribute
