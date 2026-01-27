import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";

import { BRAND_MODULE } from "../../../../modules/brand";
import type BrandModuleService from "../../../../modules/brand/service";

import updateBrandWorkflow from "../../../../workflows/brand/update-brand";
import deleteBrandWorkflow from "../../../../workflows/brand/delete-brand";

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const { id } = req.params;
  const brandService = req.scope.resolve<BrandModuleService>(BRAND_MODULE);

  const brand = await brandService.retrieveBrand(
    id,
    (req as any).retrieveConfig,
  );

  res.json({ brand });
}

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const { id } = req.params;

  const { result } = await updateBrandWorkflow(req.scope).run({
    input: {
      id,
      ...(req as any).validatedBody,
    },
  });

  res.status(200).json({
    brand: result.brand,
  });
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const { id } = req.params;

  await deleteBrandWorkflow(req.scope).run({
    input: {
      id,
    },
  });

  res.status(200).json({
    id,
    deleted: true,
  });
}
