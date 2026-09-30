import useDisclosure from "@/hooks/use-disclosure"
import SharedBulkActionMenu from "@/components/shared/bulk-action-menu"
import useDeleteVendor from "../hooks/use-delete-vendor"

const BulkActionMenu = ({
  selectedIds,
  onDeleted,
}: {
  selectedIds: string[]
  onDeleted: () => void
}) => {
  const { isOpen, open, close } = useDisclosure()
  const { deleteVendor, isPending } = useDeleteVendor({
    onSuccess: onDeleted,
  })

  return (
    <SharedBulkActionMenu
      entityLabel="vendor"
      selectedIds={selectedIds}
      isOpen={isOpen}
      onOpen={open}
      onClose={close}
      onDelete={() => deleteVendor(selectedIds)}
      isDeleting={isPending}
    />
  )
}

export default BulkActionMenu
