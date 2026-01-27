import { Button, Drawer, Text, toast } from "@medusajs/ui";
import { useState } from "react";

import { useAdminBrands } from "../../lib/brands/queries";
import {
  useLinkAdminBrandProducts,
  useUnlinkAdminBrandProducts,
} from "../../lib/brands/mutations";

type ProductBrandLinkProps = {
  productId: string;
  existingBrandId?: string;
};

const ProductBrandLink = ({
  productId,
  existingBrandId,
}: ProductBrandLinkProps) => {
  const [open, setOpen] = useState(false);

  const { data, isLoading } = useAdminBrands();
  const brands = data?.brands ?? [];

  const { mutateAsync: linkAsync, isPending: isLinking } =
    useLinkAdminBrandProducts();
  const { mutateAsync: unlinkAsync, isPending: isUnlinking } =
    useUnlinkAdminBrandProducts();

  const isPending = isLinking || isUnlinking;

  const onLink = async (brandId: string) => {
    try {
      const currentBrandId = existingBrandId ?? null;

      if (currentBrandId === brandId) {
        toast.info("Brand already linked");
        setOpen(false);
        return;
      }

      if (currentBrandId) {
        await unlinkAsync({
          brandId: currentBrandId,
          payload: { product_ids: [productId] },
        });
      }

      await linkAsync({
        brandId,
        payload: { product_ids: [productId] },
      });

      toast.success("Brand linked");
      setOpen(false);
    } catch (e) {
      toast.error("Failed to update brand");
    }
  };

  return (
    <>
      <Drawer open={open} onOpenChange={setOpen}>
        <Drawer.Trigger asChild>
          <Button
            variant="secondary"
            size="small"
            onClick={() => setOpen(true)}
          >
            Link brand
          </Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Link a brand</Drawer.Title>
          </Drawer.Header>

          <Drawer.Body>
            {isLoading ? (
              <Text size="small" className="text-ui-fg-subtle">
                Loading brands...
              </Text>
            ) : brands.length ? (
              <div className="flex flex-col gap-y-2">
                {brands.map((b) => {
                  return (
                    <div
                      key={b.id}
                      className="flex items-center justify-between rounded-md border border-ui-border-base px-3 py-2"
                    >
                      <div className="flex flex-col">
                        <Text size="small" weight="plus">
                          {b.name}
                        </Text>
                        <Text size="small" className="text-ui-fg-subtle">
                          {b.handle}
                        </Text>
                      </div>
                      <Button
                        type="button"
                        size="small"
                        variant="secondary"
                        isLoading={isPending}
                        onClick={() => onLink(b.id)}
                      >
                        Link
                      </Button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <Text size="small" className="text-ui-fg-subtle">
                No brands found.
              </Text>
            )}
          </Drawer.Body>

          <Drawer.Footer>
            <div className="flex items-center justify-end gap-x-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
            </div>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </>
  );
};

export default ProductBrandLink;
