import ExtendedDialog from "@/components/extended-components/extended-dialog"
import ConfirmationModal from "@/components/shared/confirmation-modal"
import RowActions from "@/components/shared/row-actions"
import useDisclosure from "@/hooks/use-disclosure"
import useDeleteMedia from "../hooks/use-delete-media"
import EditMedia from "./edit-media"
import type { IMedia } from "../type"

const CellAction = ({ Media }: { Media: IMedia }) => {
  const editModal = useDisclosure()
  const deleteModal = useDisclosure()
  const { deleteMedia, isPending } = useDeleteMedia({
    onSuccess: deleteModal.close,
  })

  return (
    <>
      <RowActions
        entity="Media"
        onEdit={editModal.open}
        onDelete={deleteModal.open}
      />

      <ExtendedDialog
        open={editModal.isOpen}
        onOpenChange={editModal.set}
        title="Edit Media"
      >
        <EditMedia Media={Media} onClose={editModal.close} />
      </ExtendedDialog>

      <ConfirmationModal
        open={deleteModal.isOpen}
        onClose={deleteModal.close}
        title="Delete Media"
        description={`Are you sure you want to delete "${Media.fileName}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        loading={isPending}
        onConfirm={() => deleteMedia(Media.id)}
      />
    </>
  )
}

export default CellAction
