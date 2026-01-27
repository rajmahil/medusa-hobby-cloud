import {
  defineMiddlewares,
  validateAndTransformBody,
  validateAndTransformQuery,
} from "@medusajs/framework/http";
import type {
  MedusaNextFunction,
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http";
import type { z } from "zod";

import {
  AdminBrandIdParams,
  AdminCreateBrand,
  AdminGetBrandQuery,
  AdminGetBrandsQuery,
  AdminLinkBrandProducts,
  AdminUnlinkBrandProducts,
  AdminUpdateBrand,
} from "./admin/brands/validators";

const validateAndTransformParams = <T extends z.ZodTypeAny>(schema: T) => {
  return async (
    req: MedusaRequest,
    _res: MedusaResponse,
    next: MedusaNextFunction,
  ) => {
    try {
      req.params = schema.parse(req.params);
      next();
    } catch (e) {
      next(e);
    }
  };
};

const brandDefaultFields = [
  "id",
  "handle",
  "name",
  "thumnail",
  "created_at",
  "updated_at",
];

const brandListQueryConfig = {
  isList: true,
  defaults: brandDefaultFields,
  allowed: brandDefaultFields,
  defaultLimit: 50,
} as any;

const brandRetrieveQueryConfig = {
  isList: false,
  defaults: brandDefaultFields,
  allowed: brandDefaultFields,
} as any;

export default defineMiddlewares({
  routes: [
    {
      matcher: "/admin/brands",
      methods: ["GET"],
      middlewares: [
        validateAndTransformQuery(AdminGetBrandsQuery, brandListQueryConfig),
      ],
    },
    {
      matcher: "/admin/brands",
      methods: ["POST"],
      middlewares: [validateAndTransformBody(AdminCreateBrand)],
    },
    {
      matcher: "/admin/brands/:id",
      methods: ["GET"],
      middlewares: [
        validateAndTransformParams(AdminBrandIdParams),
        validateAndTransformQuery(AdminGetBrandQuery, brandRetrieveQueryConfig),
      ],
    },
    {
      matcher: "/admin/brands/:id",
      methods: ["POST", "PUT", "PATCH"],
      middlewares: [
        validateAndTransformParams(AdminBrandIdParams),
        validateAndTransformBody(AdminUpdateBrand),
      ],
    },
    {
      matcher: "/admin/brands/:id",
      methods: ["DELETE"],
      middlewares: [validateAndTransformParams(AdminBrandIdParams)],
    },
    {
      matcher: "/admin/brands/:id/products",
      methods: ["POST"],
      middlewares: [
        validateAndTransformParams(AdminBrandIdParams),
        validateAndTransformBody(AdminLinkBrandProducts),
      ],
    },
    {
      matcher: "/admin/brands/:id/products",
      methods: ["DELETE"],
      middlewares: [
        validateAndTransformParams(AdminBrandIdParams),
        validateAndTransformBody(AdminUnlinkBrandProducts),
      ],
    },
  ],
});
