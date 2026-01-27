import {
  createStep,
  createWorkflow,
  StepResponse,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";

import { BRAND_MODULE } from "../../modules/brand";
import type BrandModuleService from "../../modules/brand/service";

export type UpdateBrandInput = {
  id: string;
  handle?: string;
  name?: string;
  thumnail?: string | null;
};

const updateBrandStep = createStep(
  "update-brand",
  async (input: UpdateBrandInput, { container }) => {
    const brandService = container.resolve<BrandModuleService>(BRAND_MODULE);

    const [brand] = await brandService.updateBrands([
      {
        id: input.id,
        ...(input.handle !== undefined ? { handle: input.handle } : {}),
        ...(input.name !== undefined ? { name: input.name } : {}),
        ...(input.thumnail !== undefined ? { thumnail: input.thumnail } : {}),
      },
    ]);

    return new StepResponse(brand);
  },
);

const updateBrandWorkflow = createWorkflow(
  "brand.update",
  (input: UpdateBrandInput) => {
    const brand = updateBrandStep(input);
    return new WorkflowResponse({ brand });
  },
);

export default updateBrandWorkflow;
