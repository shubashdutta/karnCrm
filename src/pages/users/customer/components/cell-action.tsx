import { UserCheck, UserX } from "lucide-react"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import ConfirmationModal from "@/components/shared/confirmation-modal"
import RowActions from "@/components/shared/row-actions"
import useDisclosure from "@/hooks/use-disclosure"
import useDeleteCustomer from "../hooks/use-delete-customer"
import EditCustomer from "./edit-customer"
import type { ICustomer } from "../type"

const ACTION_CLASSES = {
  block: "border border-destructive/30 text-destructive hover:bg-destructive/10",
  unblock: "border border-success text-success hover:bg-success1",
}

const CellAction = ({ customer }: { customer: ICustomer }) => {
  const viewModal = useDisclosure()
  const editModal = useDisclosure()
  const statusModal = useDisclosure()
  const deleteModal = useDisclosure()
  const { deleteCustomer, isPending: isDeleting } = useDeleteCustomer({
    onSuccess: deleteModal.close,
  })

  const isActive = customer.status === "active"

  return (
    <>
      <div className="flex items-center gap-2">
        <RowActions
          entity="customer"
          onView={viewModal.open}
          onEdit={editModal.open}
          onDelete={deleteModal.open}
        />

        <button
          type="button"
          aria-label={isActive ? "Block customer" : "Unblock customer"}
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
        title="Customer details"
      >
        <div className="space-y-3 text-sm text-tertiary-300">
          <p className="text-lg font-medium text-tertiary-100">{customer.name}</p>
          <p>Email: {customer.email}</p>
          <p>Phone No.: {customer.phoneNo}</p>
          <p>Total Order: {customer.totalOrder}</p>
          <p>Total Spent: {customer.totalSpent}</p>
          <p>Joined Date: {customer.joinedDate}</p>
        </div>
      </ExtendedDialog>

      <ExtendedDialog
        open={editModal.isOpen}
        onOpenChange={editModal.set}
        title="Edit Customer"
      >
        <EditCustomer customer={customer} onClose={editModal.close} />
      </ExtendedDialog>

      <ConfirmationModal
        open={statusModal.isOpen}
        onClose={statusModal.close}
        title={isActive ? "Block customer" : "Unblock customer"}
        description={`Are you sure you want to ${
          isActive ? "block" : "unblock"
        } "${customer.name}"?`}
        confirmText={isActive ? "Block" : "Unblock"}
        confirmVariant={isActive ? "destructive" : "primary"}
        loading={false}
        onConfirm={statusModal.close}
      />

      <ConfirmationModal
        open={deleteModal.isOpen}
        onClose={deleteModal.close}
        title="Delete customer"
        description={`Are you sure you want to delete "${customer.name}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        loading={isDeleting}
        onConfirm={() => deleteCustomer(customer.id)}
      />
    </>
  )
}

export default CellAction
