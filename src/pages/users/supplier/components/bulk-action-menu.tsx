import useDisclosure from "@/hooks/use-disclosure"
import SharedBulkActionMenu from "@/components/shared/bulk-action-menu"
import useDeleteSupplier from "../hooks/use-delete-supplier"

const BulkActionMenu = ({
  selectedIds,
  onDeleted,
}: {
  selectedIds: string[]
  onDeleted: () => void
}) => {
  const { isOpen, open, close } = useDisclosure()
  const { deleteSupplier, isPending } = useDeleteSupplier({
    onSuccess: onDeleted,
  })

  return (
    <SharedBulkActionMenu
      entityLabel="supplier"
      selectedIds={selectedIds}
      isOpen={isOpen}
      onOpen={open}
      onClose={close}
      onDelete={() => deleteSupplier(selectedIds)}
      isDeleting={isPending}
    />
  )
}

export default BulkActionMenu
