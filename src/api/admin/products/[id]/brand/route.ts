import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import BrandModuleService from "../../../../../modules/brand/service";
import { BRAND_MODULE } from "../../../../../modules/brand";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const { id } = req.params;

  const link = req.scope.resolve(ContainerRegistrationKeys.LINK) as any;
  const brandService = req.scope.resolve<BrandModuleService>(BRAND_MODULE);

  const links = (await link.list({
    [Modules.PRODUCT]: {
      product_id: id,
    },
    [BRAND_MODULE]: {},
  })) as Array<{ brand_id?: string }>;

  const brand_id = links?.[0]?.brand_id ?? null;

  const brand = brand_id ? await brandService.retrieveBrand(brand_id) : null;

  res.json({
    brand_id,
    brand,
  });
}
