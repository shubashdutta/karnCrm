import { PATH } from "@/constant/path"
import ProductList from "@/pages/product"
import AddProduct from "@/pages/product/add"
import EditProduct from "@/pages/product/add/edit-product"
import ExpireProduct from "@/pages/product/expire-product"
import ViewProduct from "@/pages/product/view"

export const productRoutes = [
  {
    path: PATH.product.list,
    element: <ProductList />,
  },
  {
    path: PATH.product.addProduct,
    element: <AddProduct />,
  },
  {
    path: PATH.product.editProduct,
    element: <EditProduct />,
  },
  {
    path: PATH.product.expireProduct,
    element: <ExpireProduct />,
  },
  {
    path: `${PATH.product.viewProduct}/:id`,
    element: <ViewProduct />,
  },
]
