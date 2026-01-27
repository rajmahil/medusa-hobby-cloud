import { useQuery } from "@tanstack/react-query";
import { adminBrandApi } from "./api";
import { brandQueryKeys } from "./query-keys";
import type { AdminBrandsListQuery, AdminBrandRetrieveQuery } from "./types";
import { sdk } from "../config";

export const useAdminBrands = (query?: AdminBrandsListQuery) => {
  return useQuery({
    queryKey: brandQueryKeys.list(query),
    queryFn: () => adminBrandApi.list(query),
  });
};

export const useAdminBrand = (id: string, query?: AdminBrandRetrieveQuery) => {
  return useQuery({
    queryKey: brandQueryKeys.detail(id, query),
    queryFn: () => adminBrandApi.retrieve(id, query),
    enabled: Boolean(id),
  });
};

export const useProductBrand = (productId: string) => {
  return useQuery({
    queryKey: brandQueryKeys.all,
    queryFn: () =>
      sdk.admin.product.retrieve(productId, {
        fields: "brand.*",
      }),
    enabled: Boolean(productId),
  });
};
