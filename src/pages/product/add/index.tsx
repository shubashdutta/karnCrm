import { Link } from "react-router-dom"
import { ChevronLeft } from "lucide-react"
import AddProductWizard from "./live-product"
import { PATH } from "@/constant/path"

const AddProduct = () => {
  return (
    <div className="space-y-4">
      <Link
        to={PATH.product.list}
        className="flex w-fit items-center gap-1 text-sm text-tertiary-300 hover:text-tertiary-100"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to All Products
      </Link>
      <div className="">
        <AddProductWizard />
        {/* <p className="text-sm text-tertiary-300">
          The add product form is coming soon.
        </p> */}
      </div>
    </div>
  )
}

export default AddProduct
