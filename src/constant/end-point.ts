const AUTH_ENDPOINT = {
  LOGIN: "/auth/sign-in",
  LOGOUT: "/user/logout",
  REFRESH_TOKEN: "/auth/refresh-token",
  FORGOT_PASSWORD: "/auth/forgot-password",
  CHANGE_PASSWORD: "/user/change-password",
  RESET_PASSWORD: "/user/reset-password/",
  VERIFY_OTP: "/user/verify-otp",
}

const PRODUCT_ENDPOINT = {
  LIST: "/product/v2",
  CREATE: "/product",
  DETAIL: "/product/:id",
  UPDATE: "/product/:id",
  DELETE: "/product/:id",
  BULK_DELETE: "/product/bulk-delete",
  UPDATE_STATUS: "/product/:id/status",

  productAttribute: "/product-attribute",
  productVariant: "/product-varient/:id",
}

const USER_ENDPOINT = {
  LIST: "/manage-user",
  DETAIL: "/manage-user/:id",
  CREATE: "/manage-user",
  UPDATE: "/manage-user/:id",
  DELETE: "/manage-user/:id",
  BULK_DELETE: "/manage-user/bulk-delete",
  UPDATE_STATUS: "/manage-user/:id/status",
  DEPARTMENTS: "/department",
}

const CATEGORY_ENDPOINT = {
  LIST: "/category",
  DETAIL: "/category/:id",
  CREATE: "/category",
  UPDATE: "/category/:id",
  DELETE: "/category/:id",
  UPDATE_STATUS: "/category/:id/status",
}

const ORDER_ENDPOINT = {
  LIST: "/orders",
  DETAIL: "/orders/:id",
  BULK_DELETE: "/orders/bulk-delete",
  UPDATE_STATUS: "/orders/:id/status",
}

const BRAND_ENDPOINT = {
  LIST: "/brand",
  DETAIL: "/brand/:id",
  CREATE: "/brand",
  UPDATE: "/brand/:id",
  DELETE: "/brand/:id",
  BULK_DELETE: "/brand/bulk-delete",
  UPDATE_STATUS: "/brand/:id/status",
}

const WAREHOUSE_ENDPOINT = {
  LIST: "/warehouse",
  DETAIL: "/warehouse/:id",
  CREATE: "/warehouse",
  UPDATE: "/warehouse/:id",
  DELETE: "/warehouse/:id",
  BULK_DELETE: "/warehouse/bulk-delete",
  CITIES: "/warehouse/cities",
}

const ROLE_ENDPOINT = {
  LIST: "/role",
  DETAIL: "/role/:id",
  CREATE: "/role",
  UPDATE: "/role/:id",
  DELETE: "/role/:id",
  UPDATE_STATUS: "/role/:id/status",
}

const ATTRIBUTE_ENDPOINT = {
  LIST: "/attribute",
  DETAIL: "/attribute/:id",
  CREATE: "/attribute",
  UPDATE: "/attribute-value/:id",
  DELETE: "/attribute/:id",
  BULK_DELETE: "/attribute/bulk-delete",
}

const ATTRIBUTE_VALUES_ENDPOINT = {
  LIST: "/attribute-value",
  DETAIL: "/attribute-value/:id",
  CREATE: "/attribute-value",
  UPDATE: "/attribute-value/:id",
  DELETE: "/attribute-value/:id",
  BULK_DELETE: "/attribute-value/bulk-delete",
}

const CUSTOMER_ENDPOINT = {
  LIST: "/customer",
  DETAIL: "/customer/:id",
  CREATE: "/customer",
  UPDATE: "/customer/:id",
  DELETE: "/customer/:id",
}

const VENDOR_ENDPOINT = {
  LIST: "/vendor",
  DETAIL: "/vendor/:id",
  CREATE: "/vendor",
  UPDATE: "/vendor/:id",
  DELETE: "/vendor/:id",
  BULK_DELETE: "/vendor/bulk-delete",
  UPDATE_STATUS: "/vendor/:id/status",
}

const SUPPLIER_ENDPOINT = {
  LIST: "/supplier",
  DETAIL: "/supplier/:id",
  CREATE: "/supplier",
  UPDATE: "/supplier/:id",
  DELETE: "/supplier/:id",
  BULK_DELETE: "/supplier/bulk-delete",
}

const CMS_ENDPOINT = {
  // HOME_SECTION: "/home",
  HOME_SECTION: "/cms/home",
  TESTIMONIAL: "/testimonial",
  FAQ: "/faq",
  CONTACT_US: "/contact-us",
}

const CAMPAIGN_ENDPOINT = {
  LIST: "/camping",
  DETAIL: "/camping/:id",
  CREATE: "/camping",
  UPDATE: "/camping/:id",
  DELETE: "/camping/:id",
  ADD_PRODUCT: "/camping-product",
  BULK_DELETE: "/camping/bulk-delete",
  UPDATE_STATUS: "/camping/:id/status",
}

export const END_POINT = {
  AUTH: AUTH_ENDPOINT,
  PRODUCT: PRODUCT_ENDPOINT,
  USER: USER_ENDPOINT,
  CATEGORY: CATEGORY_ENDPOINT,
  ORDER: ORDER_ENDPOINT,
  BRAND: BRAND_ENDPOINT,
  WAREHOUSE: WAREHOUSE_ENDPOINT,
  ROLE: ROLE_ENDPOINT,
  ATTRIBUTE: ATTRIBUTE_ENDPOINT,
  ATTRIBUTE_VALUES: ATTRIBUTE_VALUES_ENDPOINT,
  VENDOR: VENDOR_ENDPOINT,
  CUSTOMER: CUSTOMER_ENDPOINT,
  SUPPLIER: SUPPLIER_ENDPOINT,
  CAMPAIGN: CAMPAIGN_ENDPOINT,
  CMS: CMS_ENDPOINT,
  MEDIA: "/media",
  MEDIA_ATTACHMENT: "/media/attachment",
  UPLOAD: "/upload",
}
