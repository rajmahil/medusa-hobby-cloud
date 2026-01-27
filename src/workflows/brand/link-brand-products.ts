import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { createRemoteLinkStep } from "@medusajs/core-flows";
import { Modules } from "@medusajs/framework/utils";

import { BRAND_MODULE } from "../../modules/brand";

export type LinkBrandProductsInput = {
  brand_id: string;
  product_ids: string[];
};

const linkBrandProductsWorkflow = createWorkflow(
  "brand.products.link",
  (input: LinkBrandProductsInput) => {
    const links = transform({ input }, ({ input }) => {
      return input.product_ids.map((productId) => ({
        [Modules.PRODUCT]: {
          product_id: productId,
        },
        [BRAND_MODULE]: {
          brand_id: input.brand_id,
        },
      }));
    });

    const created = createRemoteLinkStep(links);

    return new WorkflowResponse({
      created,
    });
  },
);

export default linkBrandProductsWorkflow;
