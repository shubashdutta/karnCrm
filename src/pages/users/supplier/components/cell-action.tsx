import { useNavigate } from "react-router-dom"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import ConfirmationModal from "@/components/shared/confirmation-modal"
import RowActions from "@/components/shared/row-actions"
import useDisclosure from "@/hooks/use-disclosure"
import { PATH } from "@/constant/path"
import useDeleteSupplier from "../hooks/use-delete-supplier"
import ViewSupplier from "./view-supplier"
import type { ISupplier } from "../type"

const CellAction = ({ supplier }: { supplier: ISupplier }) => {
  const navigate = useNavigate()
  const viewModal = useDisclosure()
  const deleteModal = useDisclosure()
  const { deleteSupplier, isPending } = useDeleteSupplier({
    onSuccess: deleteModal.close,
  })

  return (
    <>
      <RowActions
        entity="supplier"
        onView={viewModal.open}
        onEdit={() =>
          navigate(PATH.users.editSupplier.replace(":id", supplier.id))
        }
        onDelete={deleteModal.open}
      />

      <ExtendedDialog
        open={viewModal.isOpen}
        onOpenChange={viewModal.set}
        title="Supplier details"
      >
        <ViewSupplier supplierId={supplier.id} />
      </ExtendedDialog>

      <ConfirmationModal
        open={deleteModal.isOpen}
        onClose={deleteModal.close}
        title="Delete supplier"
        description={`Are you sure you want to delete "${supplier.companyName}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        loading={isPending}
        onConfirm={() => deleteSupplier(supplier.id)}
      />
    </>
  )
}

export default CellAction
