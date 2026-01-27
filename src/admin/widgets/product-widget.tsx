import { defineWidgetConfig } from "@medusajs/admin-sdk";
import { AdminProduct, DetailWidgetProps } from "@medusajs/framework/types";
import { Container, Heading } from "@medusajs/ui";

import ProductBrandLink from "./parts/product-brand-link";
import { useProductBrand } from "../lib/brands";

const ProductWidget = ({ data }: DetailWidgetProps<AdminProduct>) => {
  const { data: productBrand, isLoading, error } = useProductBrand(data.id!);

  const product = productBrand?.product as AdminProduct & {
    brand?: {
      id: string;
      name: string;
      handle: string;
    };
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error loading brand information.</div>;
  }

  return (
    <>
      <Container className="p-0 divide-y">
        <div className="px-6 py-4 flex flex-row items-center justify-between">
          <Heading level="h2">Brand</Heading>

          <ProductBrandLink
            productId={data.id!}
            existingBrandId={product?.brand ? product.brand.id : undefined}
          />
        </div>
        <div className="px-6 py-4">
          {product?.brand ? (
            <p className="text-sm text-ui-fg-subtle capitalize">
              {product?.brand?.name}
            </p>
          ) : (
            <p className="text-sm text-ui-fg-subtle">No brand linked</p>
          )}
        </div>
      </Container>
    </>
  );
};

// The widget's configurations
export const config = defineWidgetConfig({
  zone: "product.details.side.before",
});

export default ProductWidget;
