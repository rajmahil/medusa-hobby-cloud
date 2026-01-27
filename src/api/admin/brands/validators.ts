import { z } from "zod";

const zBoolean = () =>
  z.preprocess((val) => {
    if (val === "true") return true;
    if (val === "false") return false;
    return val;
  }, z.boolean());

export const AdminBrandIdParams = z.object({
  id: z.string().min(1),
});

export const AdminGetBrandsQuery = z
  .object({
    limit: z.number().int().min(1).max(200).optional(),
    offset: z.number().int().min(0).optional(),
    order: z.string().optional(),
    fields: z.string().optional(),
    with_deleted: zBoolean().optional(),

    q: z.string().optional(),
    handle: z.string().optional(),
    name: z.string().optional(),
  })
  .passthrough();

export const AdminGetBrandQuery = z
  .object({
    fields: z.string().optional(),
    with_deleted: zBoolean().optional(),
  })
  .passthrough();

export const AdminCreateBrand = z.object({
  handle: z.string().min(1),
  name: z.string().min(1),
  thumnail: z.string().nullable().optional(),
});

export const AdminUpdateBrand = z
  .object({
    handle: z.string().min(1).optional(),
    name: z.string().min(1).optional(),
    thumnail: z.string().nullable().optional(),
  })
  .passthrough();

export const AdminLinkBrandProducts = z.object({
  product_ids: z.array(z.string().min(1)).min(1),
});

export const AdminUnlinkBrandProducts = z.object({
  product_ids: z.array(z.string().min(1)).min(1),
});
