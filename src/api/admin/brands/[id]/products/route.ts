import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";

import linkBrandProductsWorkflow from "../../../../../workflows/brand/link-brand-products";
import unlinkBrandProductsWorkflow from "../../../../../workflows/brand/unlink-brand-products";

export async function POST(req: MedusaRequest, res: MedusaResponse) {
  const { id } = req.params;
  const body = (req as any).validatedBody as { product_ids: string[] };

  const { result } = await linkBrandProductsWorkflow(req.scope).run({
    input: {
      brand_id: id,
      product_ids: body.product_ids,
    },
  });

  res.status(200).json({
    created: result.created,
  });
}

export async function DELETE(req: MedusaRequest, res: MedusaResponse) {
  const { id } = req.params;
  const body = (req as any).validatedBody as { product_ids: string[] };

  const { result } = await unlinkBrandProductsWorkflow(req.scope).run({
    input: {
      brand_id: id,
      product_ids: body.product_ids,
    },
  });

  res.status(200).json({
    dismissed: result.dismissed,
  });
}
