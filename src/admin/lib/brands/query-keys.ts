import type { AdminBrandsListQuery, AdminBrandRetrieveQuery } from "./types";

export const brandQueryKeys = {
  all: ["admin", "brands"] as const,
  lists: () => [...brandQueryKeys.all, "list"] as const,
  list: (query?: AdminBrandsListQuery) =>
    [...brandQueryKeys.lists(), query ?? {}] as const,
  details: () => [...brandQueryKeys.all, "detail"] as const,
  detail: (id: string, query?: AdminBrandRetrieveQuery) =>
    [...brandQueryKeys.details(), id, query ?? {}] as const,
};
