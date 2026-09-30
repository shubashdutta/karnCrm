import { useNavigate } from "react-router-dom"
import { Eye, MoreVertical, Pencil, Trash2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import ConfirmationModal from "@/components/shared/confirmation-modal"
import useDisclosure from "@/hooks/use-disclosure"
import { PATH } from "@/constant/path"
import useDeleteProduct from "../hooks/use-delete-product"
import type { IProduct } from "../type"
import ExtendedDialog from "@/components/extended-components/extended-dialog"
import UpdateInfo from "../update/update-info"
import UpdateAttributeInfo from "../update/update-attribute-info"

const CellAction = ({ product }: { product: IProduct }) => {
  const navigate = useNavigate()
  const { isOpen, open, close } = useDisclosure()
  const updateInfoModal = useDisclosure()
  const updateAttributesModal = useDisclosure()
  const { deleteProduct, isPending } = useDeleteProduct({ onSuccess: close })

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md outline-none hover:bg-muted">
          <MoreVertical className="h-4 w-4 text-tertiary-200" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-44 rounded-lg border-none bg-white p-1 shadow-md"
        >
          <DropdownMenuItem
            className="cursor-pointer gap-2 py-2"
            onClick={updateInfoModal.open}
          >
            <Pencil className="h-4 w-4" /> Edit Product Info
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer gap-2 py-2"
            onClick={updateAttributesModal.open}
          >
            <Pencil className="h-4 w-4" /> Edit Product Attributes
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer gap-2 py-2"
            onClick={() =>
              navigate(`${PATH.product.viewProduct}/${product.id}`)
            }
          >
            <Eye className="h-4 w-4" /> View Product
          </DropdownMenuItem>
          {/* <DropdownMenuItem className="cursor-pointer gap-2 py-2">
            <Copy className="h-4 w-4" /> Make a Clone
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer gap-2 py-2">
            <FileText className="h-4 w-4" /> GRN
          </DropdownMenuItem> */}
          <DropdownMenuItem
            variant="destructive"
            className="cursor-pointer gap-2 py-2"
            onClick={open}
          >
            <Trash2 className="h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmationModal
        open={isOpen}
        onClose={close}
        title="Delete product"
        description={`Are you sure you want to delete "${product.name}"? This action cannot be undone.`}
        confirmText="Delete"
        confirmVariant="destructive"
        loading={isPending}
        onConfirm={() => deleteProduct(product.id)}
      />

      <ExtendedDialog
        open={updateInfoModal.isOpen}
        onOpenChange={updateInfoModal.set}
        title="Edit Product Info"
      >
        <UpdateInfo product={product} onClose={updateInfoModal.close} />
      </ExtendedDialog>

      <ExtendedDialog
        open={updateAttributesModal.isOpen}
        onOpenChange={updateAttributesModal.set}
        title="Edit Product Attributes"
      >
        <UpdateAttributeInfo
          product={product}
          onClose={updateAttributesModal.close}
        />
      </ExtendedDialog>
    </>
  )
}

export default CellAction
