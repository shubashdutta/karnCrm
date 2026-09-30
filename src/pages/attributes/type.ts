export interface IAttributeOption {
  id: string
  value: string
  code?: string | null
}

export interface IAttribute {
  id: string
  name: string
  createdAt: string
  values: IAttributeOption[]
}
