import axiosInstance from "@/lib/axios-instance"
import { END_POINT } from "@/constant/end-point"
import type { OptionType } from "@/components/extended-components/async-select"
import type { AsyncSelectLoadOptions } from "@/components/extended-components/async-select"

export interface AttributeValue {
  id: string
  value: string
  label: string
}

interface AttributeRecord {
  id: string
  name: string
  label: string
  values: AttributeValue[]
}

export interface AttributeOptionType extends OptionType {
  values: AttributeValue[]
  label: string
}

export const getAttributeLoadOptions: AsyncSelectLoadOptions = async (
  inputValue,
  _loadedOptions,
  additional
) => {
  const page = additional?.page ?? 1

  try {
    const { data } = await axiosInstance.get(END_POINT.ATTRIBUTE.LIST, {
      params: { search: inputValue, page },
    })

    const records: AttributeRecord[] = data?.data?.records ?? []
    const options: AttributeOptionType[] = records.map((item) => ({
      value: item.id,
      label: item.name,
      values: item.values ?? [],
    }))

    const hasMore = Boolean(data?.data?.hasNext)

    return {
      options,
      hasMore,
      additional: { page: page + 1 },
    }
  } catch (error) {
    console.error("Error loading attribute options:", error)
    return {
      options: [],
      hasMore: false,
      additional: { page },
    }
  }
}
