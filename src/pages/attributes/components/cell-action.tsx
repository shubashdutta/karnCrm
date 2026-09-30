import ExtendedDialog from "@/components/extended-components/extended-dialog"
import ConfirmationModal from "@/components/shared/confirmation-modal"
import RowActions from "@/components/shared/row-actions"
import useDisclosure from "@/hooks/use-disclosure"
import useDeleteAttribute from "../hooks/use-delete-attribute"
import EditAttribute from "./edit-attribute"
import ViewAttribute from "./view-attribute"
import type { IAttribute } from "../type"

const CellAction = ({ attribute }: { attribute: IAttribute }) => {
  const viewModal = useDisclosure()
  const editModal = useDisclosure()
  const deleteModal = useDisclosure()
  const { deleteAttribute, isPending } = useDeleteAttribute({
    onSuccess: deleteModal.close,
  })

  return (
    <>
      <RowActions
        entity="attribute"
        onView={viewModal.open}
        onEdit={editModal.open}
        onDelete={deleteModal.open}
      />

      <ExtendedDialog
        open={viewModal.isOpen}
        onOpenChange={viewModal.set}
        title="Attribute details"
      >
        <ViewAttribute attribute={attribute} />
      </ExtendedDialog>

      <ExtendedDialog
        open={editModal.isOpen}
        onOpenChange={editModal.set}
        title="Edit Attribute"
      >
        <EditAttribute attribute={attribute} onClose={editModal.close} />
      </ExtendedDialog>

      <ConfirmationModal
        open={deleteModal.isOpen}
        onClose={deleteModal.close}
        title="Delete attribute"
        description={`Are you sure you want to delete "${attribute.name}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        loading={isPending}
        onConfirm={() => deleteAttribute(attribute.id)}
      />
    </>
  )
}

export default CellAction
