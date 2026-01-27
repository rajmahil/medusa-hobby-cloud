import {
  createWorkflow,
  transform,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { dismissRemoteLinkStep } from "@medusajs/core-flows";
import { Modules } from "@medusajs/framework/utils";

import { BRAND_MODULE } from "../../modules/brand";

export type UnlinkBrandProductsInput = {
  brand_id: string;
  product_ids: string[];
};

const unlinkBrandProductsWorkflow = createWorkflow(
  "brand.products.unlink",
  (input: UnlinkBrandProductsInput) => {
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

    const dismissed = dismissRemoteLinkStep(links);

    return new WorkflowResponse({
      dismissed,
    });
  },
);

export default unlinkBrandProductsWorkflow;
