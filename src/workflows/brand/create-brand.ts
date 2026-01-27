import {
  createStep,
  createWorkflow,
  StepResponse,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";

import { BRAND_MODULE } from "../../modules/brand";
import type BrandModuleService from "../../modules/brand/service";

export type CreateBrandInput = {
  handle: string;
  name: string;
  thumnail?: string | null;
};

const createBrandStep = createStep(
  "create-brand",
  async (input: CreateBrandInput, { container }) => {
    const brandService = container.resolve<BrandModuleService>(BRAND_MODULE);

    const [brand] = await brandService.createBrands([
      {
        handle: input.handle,
        name: input.name,
        thumnail: input.thumnail ?? null,
      },
    ]);

    return new StepResponse(brand, brand.id);
  },
  async (brandId, { container }) => {
    if (!brandId) {
      return;
    }

    const brandService = container.resolve<BrandModuleService>(BRAND_MODULE);
    await brandService.softDeleteBrands([brandId]);
  },
);

const createBrandWorkflow = createWorkflow(
  "brand.create",
  (input: CreateBrandInput) => {
    const brand = createBrandStep(input);
    return new WorkflowResponse({ brand });
  },
);

export default createBrandWorkflow;
