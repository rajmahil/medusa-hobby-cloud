export type AdminBrand = {
  id: string;
  handle: string;
  name: string;
  thumnail: string | null;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
};

export type AdminBrandsListResponse = {
  brands: AdminBrand[];
  count: number;
  offset: number;
  limit: number;
};

export type AdminBrandResponse = {
  brand: AdminBrand;
};

export type AdminCreateBrandPayload = {
  handle: string;
  name: string;
  thumnail?: string | null;
};

export type AdminUpdateBrandPayload = {
  handle?: string;
  name?: string;
  thumnail?: string | null;
};

export type AdminLinkBrandProductsPayload = {
  product_ids: string[];
};

export type AdminBrandsListQuery = {
  limit?: number;
  offset?: number;
  order?: string;
  fields?: string;
  with_deleted?: boolean;
  q?: string;
  handle?: string;
  name?: string;
};

export type AdminBrandRetrieveQuery = {
  fields?: string;
  with_deleted?: boolean;
};
