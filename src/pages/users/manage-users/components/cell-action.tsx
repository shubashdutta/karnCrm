import ConfirmationModal from "@/components/shared/confirmation-modal"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import RowActions from "@/components/shared/row-actions"
import useDisclosure from "@/hooks/use-disclosure"
import useDeleteUser from "../hooks/use-delete-user"
import EditUser from "./edit-user"
import type { IUser } from "../type"

const CellAction = ({ user }: { user: IUser }) => {
  const editModal = useDisclosure()
  const deleteModal = useDisclosure()
  const { deleteUser, isPending } = useDeleteUser({
    onSuccess: deleteModal.close,
  })

  return (
    <>
      <RowActions
        entity="user"
        variant="plain"
        className="gap-3"
        onEdit={editModal.open}
        onDelete={deleteModal.open}
      />

      <ExtendedDialog
        open={editModal.isOpen}
        onOpenChange={editModal.set}
        title="Edit User"
      >
        <EditUser user={user} onClose={editModal.close} />
      </ExtendedDialog>

      <ConfirmationModal
        open={deleteModal.isOpen}
        onClose={deleteModal.close}
        title="Delete user"
        description={`Are you sure you want to delete "${user.businessName}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        loading={isPending}
        onConfirm={() => deleteUser(user.id)}
      />
    </>
  )
}

export default CellAction
