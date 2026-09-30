import useDisclosure from "@/hooks/use-disclosure"
import SharedBulkActionMenu from "@/components/shared/bulk-action-menu"
import useDeleteCampaign from "../hooks/use-delete-campaign"

const BulkActionMenu = ({
  selectedIds,
  onDeleted,
}: {
  selectedIds: string[]
  onDeleted: () => void
}) => {
  const { isOpen, open, close } = useDisclosure()
  const { deleteCampaign, isPending } = useDeleteCampaign({
    onSuccess: onDeleted,
  })

  return (
    <SharedBulkActionMenu
      entityLabel="Campaign"
      selectedIds={selectedIds}
      isOpen={isOpen}
      onOpen={open}
      onClose={close}
      onDelete={() => deleteCampaign(selectedIds)}
      isDeleting={isPending}
    />
  )
}

export default BulkActionMenu
