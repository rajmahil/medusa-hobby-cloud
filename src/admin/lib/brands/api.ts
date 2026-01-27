import { sdk } from "../config";
import type {
  AdminBrandResponse,
  AdminBrandsListQuery,
  AdminBrandsListResponse,
  AdminBrandRetrieveQuery,
  AdminCreateBrandPayload,
  AdminUpdateBrandPayload,
  AdminLinkBrandProductsPayload,
} from "./types";

export const adminBrandApi = {
  list: async (query?: AdminBrandsListQuery) => {
    return await sdk.client.fetch<AdminBrandsListResponse>("/admin/brands", {
      method: "GET",
      query,
    });
  },

  retrieve: async (id: string, query?: AdminBrandRetrieveQuery) => {
    return await sdk.client.fetch<AdminBrandResponse>(`/admin/brands/${id}`, {
      method: "GET",
      query,
    });
  },

  create: async (payload: AdminCreateBrandPayload) => {
    return await sdk.client.fetch<AdminBrandResponse>("/admin/brands", {
      method: "POST",
      body: payload,
    });
  },

  update: async (id: string, payload: AdminUpdateBrandPayload) => {
    return await sdk.client.fetch<AdminBrandResponse>(`/admin/brands/${id}`, {
      method: "POST",
      body: payload,
    });
  },

  delete: async (id: string) => {
    return await sdk.client.fetch<{ id: string; deleted: boolean }>(
      `/admin/brands/${id}`,
      {
        method: "DELETE",
      },
    );
  },

  linkProducts: async (
    brandId: string,
    payload: AdminLinkBrandProductsPayload,
  ) => {
    return await sdk.client.fetch<{ created: unknown }>(
      `/admin/brands/${brandId}/products`,
      {
        method: "POST",
        body: payload,
      },
    );
  },

  unlinkProducts: async (
    brandId: string,
    payload: AdminLinkBrandProductsPayload,
  ) => {
    return await sdk.client.fetch<{ dismissed: unknown }>(
      `/admin/brands/${brandId}/products`,
      {
        method: "DELETE",
        body: payload,
      },
    );
  },
};
