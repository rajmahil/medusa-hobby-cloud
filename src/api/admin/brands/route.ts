import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";

import { BRAND_MODULE } from "../../../modules/brand";
import type BrandModuleService from "../../../modules/brand/service";

import createBrandWorkflow from "../../../workflows/brand/create-brand";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const brandService = req.scope.resolve<BrandModuleService>(BRAND_MODULE);

  const [brands, count] = await brandService.listAndCountBrands(
    (req as any).filterableFields ?? {},
    (req as any).listConfig ?? { take: 50, skip: 0 },
  );

  res.json({
    brands,
    count,
    offset: (req as any).listConfig?.skip ?? 0,
    limit: (req as any).listConfig?.take ?? 50,
  });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  console.log(req.validatedBody, "VALIDATED BODY");

  const { result } = await createBrandWorkflow(req.scope).run({
    input: (req as any).validatedBody,
  });

  res.status(200).json({
    brand: result.brand,
  });
}
