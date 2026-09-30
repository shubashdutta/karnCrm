import ExtendedDialog from "@/components/extended-components/extended-dialog"
import ConfirmationModal from "@/components/shared/confirmation-modal"
import RowActions from "@/components/shared/row-actions"
import useDisclosure from "@/hooks/use-disclosure"
import useDeleteRole from "../hooks/use-delete-role"
import EditRole from "./edit-role"
import ViewRole from "./view-role"
import type { IRole } from "../type"

const CellAction = ({ role }: { role: IRole }) => {
  const viewModal = useDisclosure()
  const editModal = useDisclosure()
  const deleteModal = useDisclosure()
  const { deleteRole, isPending } = useDeleteRole({
    onSuccess: deleteModal.close,
  })

  return (
    <>
      <RowActions
        entity="role"
        variant="plain"
        className="gap-3"
        onView={viewModal.open}
        onEdit={editModal.open}
        onDelete={deleteModal.open}
      />

      <ExtendedDialog
        open={viewModal.isOpen}
        onOpenChange={viewModal.set}
        title="Role details"
      >
        <ViewRole role={role} />
      </ExtendedDialog>

      <ExtendedDialog
        open={editModal.isOpen}
        onOpenChange={editModal.set}
        title="Edit Role"
      >
        <EditRole role={role} onClose={editModal.close} />
      </ExtendedDialog>

      <ConfirmationModal
        open={deleteModal.isOpen}
        onClose={deleteModal.close}
        title="Delete role"
        description={`Are you sure you want to delete "${role.name}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        loading={isPending}
        onConfirm={() => deleteRole(role.id)}
      />
    </>
  )
}

export default CellAction
