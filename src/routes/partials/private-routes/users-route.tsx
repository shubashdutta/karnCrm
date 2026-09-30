import { PATH } from "@/constant/path"
import ManageUsers from "@/pages/users/manage-users"
import Vendor from "@/pages/users/vendor"
import Customer from "@/pages/users/customer"
import DeliveryRider from "@/pages/users/delivery-rider"
import Supplier from "@/pages/users/supplier"
import AddSupplier from "@/pages/users/supplier/add"
import EditSupplier from "@/pages/users/supplier/edit"

export const usersRoutes = [
  {
    path: PATH.users.manageUsers,
    element: <ManageUsers />,
  },
  {
    path: PATH.users.vendors,
    element: <Vendor />,
  },
  {
    path: PATH.users.customers,
    element: <Customer />,
  },
  {
    path: PATH.users.deliveryRider,
    element: <DeliveryRider />,
  },
  {
    path: PATH.users.suppliers,
    element: <Supplier />,
  },
  {
    path: PATH.users.addSupplier,
    element: <AddSupplier />,
  },
  {
    path: PATH.users.editSupplier,
    element: <EditSupplier />,
  },
]
