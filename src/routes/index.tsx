import Layout from "@/layout"
// import PrivateRouteWrapper from "./private-route-wrapper";
import PublicRouteWrapper from "./public-route-wrapper"
import { publicRoutes } from "./partials/public-routes/public-route"
import { dashboardRoutes } from "./partials/private-routes/dashboard-route"
import { productRoutes } from "./partials/private-routes/product-route"
import { orderRoutes } from "./partials/private-routes/order-route"
import PrivateRouteWrapper from "./private-route-wrapper"
import NotFound from "@/pages/not-found"
import { brandRoutes } from "./partials/private-routes/brand-route"
import { categoryRoutes } from "./partials/private-routes/category-routes"
import { warehouseRoutes } from "./partials/private-routes/warehouse-route"
import { roleRoutes } from "./partials/private-routes/role-route"
import { attributeRoutes } from "./partials/private-routes/attribute-route"
import { usersRoutes } from "./partials/private-routes/users-route"
import { settingsRoutes } from "./partials/private-routes/settings-route"
import { campaignRoutes } from "./partials/private-routes/campaign-route"
import { cmsRoutes } from "./partials/private-routes/cms-route"

/**
 * MainRoutes defines the routing configuration for the application.
 * It separates routes into private (authenticated) and public (unauthenticated) routes.
 */

const MainRoutes = [
  {
    path: "/",
    element: (
      <PrivateRouteWrapper>
        <Layout />
      </PrivateRouteWrapper>
    ),
    children: [
      ...dashboardRoutes,
      ...productRoutes,
      ...orderRoutes,
      ...brandRoutes,
      ...categoryRoutes,
      ...warehouseRoutes,
      ...roleRoutes,
      ...attributeRoutes,
      ...usersRoutes,
      ...settingsRoutes,
      ...campaignRoutes,
      ...cmsRoutes,

      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },

  {
    // Public routes wrapper: accessible only to unauthenticated users
    element: <PublicRouteWrapper />,
    children: [...publicRoutes],
  },
]

export default MainRoutes
