import { useState } from "react"
import { UserCheck, UserX } from "lucide-react"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import ConfirmationModal from "@/components/shared/confirmation-modal"
import RowActions from "@/components/shared/row-actions"
import useDisclosure from "@/hooks/use-disclosure"
import AddRider from "./add-rider"
import type { IDeliveryRider } from "../type"

const ACTION_CLASSES = {
  block:
    "border border-destructive/30 text-destructive hover:bg-destructive/10",
  unblock: "border border-success text-success hover:bg-success1",
}

const CellAction = ({ rider }: { rider: IDeliveryRider }) => {
  const viewModal = useDisclosure()
  const editModal = useDisclosure()
  const statusModal = useDisclosure()
  const [isLoading] = useState(false)

  const isActive = rider.status === "active"

  return (
    <>
      <div className="flex items-center gap-2">
        <RowActions
          entity="rider"
          onView={viewModal.open}
          onEdit={editModal.open}
        />

        <button
          type="button"
          aria-label={isActive ? "Block rider" : "Unblock rider"}
          onClick={statusModal.open}
          className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md ${
            isActive ? ACTION_CLASSES.block : ACTION_CLASSES.unblock
          }`}
        >
          {isActive ? (
            <UserX className="h-3.5 w-3.5" />
          ) : (
            <UserCheck className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      <ExtendedDialog
        open={viewModal.isOpen}
        onOpenChange={viewModal.set}
        title="Rider details"
      >
        <div className="space-y-3 text-sm text-tertiary-300">
          <p className="text-lg font-medium text-tertiary-100">{rider.name}</p>
          <p>Email: {rider.email}</p>
          <p>Phone No.: {rider.phoneNo}</p>
          <p>Company: {rider.company}</p>
          <p>Assign Route: {rider.assignRoute}</p>
          <p>Total Order: {rider.totalOrder}</p>
          <p>Total Amt.: {rider.totalAmt}</p>
          <p>Joined Date: {rider.joinedDate}</p>
        </div>
      </ExtendedDialog>

      <ExtendedDialog
        open={editModal.isOpen}
        onOpenChange={editModal.set}
        title="Edit Rider"
      >
        <AddRider rider={rider} onClose={editModal.close} />
      </ExtendedDialog>

      <ConfirmationModal
        open={statusModal.isOpen}
        onClose={statusModal.close}
        title={isActive ? "Block rider" : "Unblock rider"}
        description={`Are you sure you want to ${
          isActive ? "block" : "unblock"
        } "${rider.name}"?`}
        confirmText={isActive ? "Block" : "Unblock"}
        confirmVariant={isActive ? "destructive" : "primary"}
        loading={isLoading}
        onConfirm={statusModal.close}
      />
    </>
  )
}

export default CellAction
