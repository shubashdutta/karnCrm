import { ShieldCheck } from "lucide-react"
import type { IRole } from "../type"

const ViewRole = ({ role }: { role: IRole }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gray-100">
          <ShieldCheck className="h-6 w-6 text-tertiary-300" />
        </div>
        <div>
          <p className="text-lg font-medium text-tertiary-100">{role.name}</p>
        </div>
        <span
          className={`ml-auto shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
            role.status === "ACTIVE"
              ? "bg-success1 text-success"
              : "bg-gray-100 text-tertiary-300"
          }`}
        >
          {role.status}
        </span>
      </div>

      <div>
        <p className="mb-1 text-xs font-medium tracking-wide text-tertiary-300 uppercase">
          Description
        </p>
        <p className="text-sm text-tertiary-100">{role.description || "—"}</p>
      </div>
    </div>
  )
}

export default ViewRole
