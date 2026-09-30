import { UserX, UserCheck } from "lucide-react"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import ConfirmationModal from "@/components/shared/confirmation-modal"
import useDisclosure from "@/hooks/use-disclosure"
import useChangeVendorStatus from "../hooks/use-change-vendor-status"
import ViewVendor from "./view-vendor"
import type { IVendor } from "../type"
import EditVendor from "./edit-vendor"
import RowActions from "@/components/shared/row-actions"

const ACTION_CLASSES = {
  view: "border border-primary-100 text-primary-500 hover:bg-primary-50",
  edit: "border border-tertiary-75 text-primary-500 hover:bg-primary-50",
  block:
    "border border-destructive/30 text-destructive hover:bg-destructive/10",
  unblock: "border border-success text-success hover:bg-success1",
}

const CellAction = ({ vendor }: { vendor: IVendor }) => {
  const viewModal = useDisclosure()
  const editModal = useDisclosure()
  const statusModal = useDisclosure()
  const { changeStatus, isPending } = useChangeVendorStatus({
    onSuccess: statusModal.close,
  })

  const isActive = vendor.status === "ACTIVE"
  const nextStatus = isActive ? "INACTIVE" : "ACTIVE"

  return (
    <>
      <div className="flex items-center gap-2">
        <RowActions
          entity="vendor"
          onView={viewModal.open}
          onEdit={editModal.open}
        />
        <ExtendedDialog
          open={editModal.isOpen}
          onOpenChange={editModal.set}
          title="Edit Vendor"
        >
          <EditVendor vendor={vendor} onClose={editModal.close} />
        </ExtendedDialog>

        <button
          type="button"
          aria-label={isActive ? "Block vendor" : "Unblock vendor"}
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
        title="Vendor details"
      >
        <ViewVendor vendor={vendor} />
      </ExtendedDialog>

      <ConfirmationModal
        open={statusModal.isOpen}
        onClose={statusModal.close}
        title={isActive ? "Block vendor" : "Unblock vendor"}
        description={`Are you sure you want to ${
          isActive ? "block" : "unblock"
        } "${vendor.businessName}"?`}
        confirmText={isActive ? "Block" : "Unblock"}
        confirmVariant={isActive ? "destructive" : "primary"}
        loading={isPending}
        onConfirm={() => changeStatus({ id: vendor.id, status: nextStatus })}
      />
    </>
  )
}

export default CellAction
