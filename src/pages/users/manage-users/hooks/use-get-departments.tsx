import axiosInstance from "@/lib/axios-instance";
import { END_POINT } from "@/constant/end-point";
import type { AsyncSelectLoadOptions } from "@/components/extended-components/async-select";

const PAGE_SIZE = 10;

interface DepartmentApiItem {
  id: string;
  name: string;
}

export const loadDepartmentOptions: AsyncSelectLoadOptions = async (
  search,
  _loadedOptions,
  additional,
) => {
  const page = additional?.page ?? 1;

  const response = await axiosInstance.get(END_POINT.USER.DEPARTMENTS, {
    params: { search: search || undefined, page, perPage: PAGE_SIZE },
  });

  const data: DepartmentApiItem[] = response.data?.data ?? [];
  const options = data.map((department) => ({
    label: department.name,
    value: department.id,
  }));

  return {
    options,
    hasMore: options.length === PAGE_SIZE,
    additional: { page: page + 1 },
  };
};
