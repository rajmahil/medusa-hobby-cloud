import {
  createStep,
  createWorkflow,
  StepResponse,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { removeRemoteLinkStep } from "@medusajs/core-flows";

import { BRAND_MODULE } from "../../modules/brand";
import type BrandModuleService from "../../modules/brand/service";

export type DeleteBrandInput = {
  id: string;
};

const softDeleteBrandStep = createStep(
  "delete-brand",
  async (input: DeleteBrandInput, { container }) => {
    const brandService = container.resolve<BrandModuleService>(BRAND_MODULE);
    await brandService.softDeleteBrands([input.id]);
    return new StepResponse({ id: input.id });
  },
);

const deleteBrandWorkflow = createWorkflow(
  "brand.delete",
  (input: DeleteBrandInput) => {
    softDeleteBrandStep(input);

    removeRemoteLinkStep([
      {
        [BRAND_MODULE]: {
          brand_id: input.id,
        },
      },
    ]);

    return new WorkflowResponse({ id: input.id });
  },
);

export default deleteBrandWorkflow;
