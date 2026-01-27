import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminBrandApi } from "./api";
import { brandQueryKeys } from "./query-keys";
import type {
  AdminCreateBrandPayload,
  AdminUpdateBrandPayload,
  AdminLinkBrandProductsPayload,
} from "./types";

export const useCreateAdminBrand = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AdminCreateBrandPayload) =>
      adminBrandApi.create(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: brandQueryKeys.all });
    },
  });
};

export const useUpdateAdminBrand = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: AdminUpdateBrandPayload;
    }) => adminBrandApi.update(id, payload),
    onSuccess: async (_data, variables) => {
      await queryClient.invalidateQueries({ queryKey: brandQueryKeys.all });
      await queryClient.invalidateQueries({
        queryKey: brandQueryKeys.detail(variables.id),
      });
    },
  });
};

export const useDeleteAdminBrand = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => adminBrandApi.delete(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: brandQueryKeys.all });
      await queryClient.invalidateQueries({
        queryKey: brandQueryKeys.detail(id),
      });
    },
  });
};

export const useLinkAdminBrandProducts = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      brandId,
      payload,
    }: {
      brandId: string;
      payload: AdminLinkBrandProductsPayload;
    }) => adminBrandApi.linkProducts(brandId, payload),
    onSuccess: async (_data, variables) => {
      await queryClient.invalidateQueries({
        queryKey: brandQueryKeys.detail(variables.brandId),
      });
    },
  });
};

export const useUnlinkAdminBrandProducts = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      brandId,
      payload,
    }: {
      brandId: string;
      payload: AdminLinkBrandProductsPayload;
    }) => adminBrandApi.unlinkProducts(brandId, payload),
    onSuccess: async (_data, variables) => {
      await queryClient.invalidateQueries({
        queryKey: brandQueryKeys.detail(variables.brandId),
      });
    },
  });
};
