import useDisclosure from "@/hooks/use-disclosure"
import SharedBulkActionMenu from "@/components/shared/bulk-action-menu"
import useDeleteAttribute from "../hooks/use-delete-attribute"

const BulkActionMenu = ({
  selectedIds,
  onDeleted,
}: {
  selectedIds: string[]
  onDeleted: () => void
}) => {
  const { isOpen, open, close } = useDisclosure()
  const { deleteAttribute, isPending } = useDeleteAttribute({
    onSuccess: onDeleted,
  })

  return (
    <SharedBulkActionMenu
      entityLabel="attribute"
      selectedIds={selectedIds}
      isOpen={isOpen}
      onOpen={open}
      onClose={close}
      onDelete={() => deleteAttribute(selectedIds)}
      isDeleting={isPending}
    />
  )
}

export default BulkActionMenu
