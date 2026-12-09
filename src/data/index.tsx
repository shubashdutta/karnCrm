import {
  LayoutGrid,
  BarChart3,
  Tag,
  Box,
  Users,
  ShoppingCart,
  Truck,
  Store,
  Handshake,
  UserCircle2,
  Bike,
  // PanelTop,
  // Image,
  // Info,
  // Newspaper,
  // MessageSquareQuote,
  // HelpCircle,
  // Phone,
  DollarSign,
  UserPlus,
  Settings as SettingsIcon,
  BadgeCheck,
  UserCheck,
  House,
  TableProperties,
  Megaphone,
} from "lucide-react"
import { PATH } from "@/constant/path"
import type { SidebarSection } from "@/layout/sidebar/type"

export const SidebarData: SidebarSection[] = [
  {
    id: 1,
    label: "Overview",
    items: [
      {
        id: 11,
        title: "Dashboard",
        path: PATH.dashboard.dashboard,
        icon: <LayoutGrid />,
      },
      {
        id: 12,
        title: "Analytics",
        path: PATH.dashboard.analytics,
        icon: <BarChart3 />,
      },
    ],
  },
  {
    id: 2,
    label: "PRODUCTS",
    items: [
      {
        id: 21,
        title: "Category",
        icon: <Tag />,
        path: PATH.product.category,
      },
      {
        id: 24,
        title: "Brands",
        icon: <BadgeCheck />,
        path: PATH.brands,
      },
      {
        id: 23,
        title: "Attributes",
        icon: <TableProperties />,
        path: PATH.attributes,
      },
      {
        id: 22,
        title: "Product Management",
        icon: <Box />,
        children: [
          { id: 221, title: "Add Product", path: PATH.product.addProduct },
          { id: 222, title: "Product List", path: PATH.product.list },
          {
            id: 223,
            title: "Expire Product",
            path: PATH.product.expireProduct,
          },
        ],
      },

      {
        id: 25,
        title: "Warehouse",
        icon: <House />,
        path: PATH.warehouse,
      },
    ],
  },
  {
    id: 3,
    label: "Order Management",
    items: [
      {
        id: 31,
        title: "Order List",
        path: PATH.order.orderList,
        icon: <ShoppingCart />,
      },
      {
        id: 32,
        title: "Delivery Management",
        path: PATH.order.deliveryManagement,
        icon: <Truck />,
      },
    ],
  },
  {
    id: 6,
    label: "Users",
    items: [
      {
        id: 61,
        title: "Vendors",
        path: PATH.users.vendors,
        icon: <Store />,
      },
      {
        id: 62,
        title: "Suppliers",
        path: PATH.users.suppliers,
        icon: <Handshake />,
      },
      {
        id: 63,
        title: "Customer",
        path: PATH.users.customers,
        icon: <UserCircle2 />,
      },
      {
        id: 64,
        title: "Manage Users",
        path: PATH.users.manageUsers,
        icon: <Users />,
      },
      {
        id: 65,
        title: "Delivery Rider",
        path: PATH.users.deliveryRider,
        icon: <Bike />,
      },
    ],
  },
  {
    id: 4,
    label: "CMS",
    items: [
      {
        id: 41,
        title: "Marketing Campaign",
        path: PATH.campaign.campaign,
        icon: <Megaphone />,
      },
      {
        id: 42,
        title: "Web Management",
        icon: <SettingsIcon />,
        children: [
          {
            id: 421,
            title: "Home Section",
            path: PATH.cms.homeSection,
            // icon: <PanelTop />,
          },
          {
            id: 422,
            title: "Breadcrumb",
            path: PATH.cms.breadcrumb,
            // icon: <PanelTop />,
          },
          {
            id: 423,
            title: "Banner",
            path: PATH.cms.banner,
            // icon: <Image />,
          },
          {
            id: 424,
            title: "About",
            path: PATH.cms.aboutUs,
            // icon: <Info />,
          },
          {
            id: 429,
            title: "Media",
            path: PATH.cms.media,
            // icon: <Info />,
          },
          {
            id: 425,
            title: "Blog",
            path: PATH.cms.blog,
            // icon: <Newspaper />,
          },
          {
            id: 426,
            title: "Testimonial",
            path: PATH.cms.testimonial,
            // icon: <MessageSquareQuote />,
          },
          {
            id: 427,
            title: "FAQ",
            path: PATH.cms.faq,
            // icon: <HelpCircle />,
          },
          {
            id: 428,
            title: "Contact Us",
            path: PATH.cms.contactUs,
            // icon: <Phone />,
          },
        ],
      },
    ],
  },
  {
    id: 5,
    label: "Settings",
    items: [
      {
        id: 51,
        title: "Currency",
        path: PATH.settings.currency,
        icon: <DollarSign />,
      },
      {
        id: 52,
        title: "Subscriber",
        path: PATH.settings.subscriber,
        icon: <UserPlus />,
      },
      {
        id: 53,
        title: "Settings",
        icon: <SettingsIcon />,
        children: [
          { id: 531, title: "General", path: PATH.settings.general },
          { id: 533, title: "Policy", path: PATH.settings.policy },
          { id: 532, title: "Security", path: PATH.settings.security },
        ],
      },
      {
        id: 54,
        title: "Role",
        path: PATH.settings.role,
        icon: <UserCheck />,
      },
    ],
  },
]
