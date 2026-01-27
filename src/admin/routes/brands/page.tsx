import { defineRouteConfig } from "@medusajs/admin-sdk";
import {
  Button,
  Container,
  createDataTableColumnHelper,
  DataTable,
  Heading,
  Text,
  useDataTable,
} from "@medusajs/ui";
import { useMemo } from "react";
import { Link, Outlet } from "react-router-dom";
import { useAdminBrands } from "../../lib/brands/queries";
import type { AdminBrand } from "../../lib/brands/types";

const BrandsList = () => {
  const { data, isLoading } = useAdminBrands();
  const brands = data?.brands ?? [];

  const columns = useMemo(() => {
    const columnHelper = createDataTableColumnHelper<AdminBrand>();

    return [
      columnHelper.accessor("name", {
        header: "Name",
      }),
      columnHelper.accessor("handle", {
        header: "Handle",
      }),
    ];
  }, []);

  const table = useDataTable({
    data: brands,
    columns,
    getRowId: (row) => row.id,
    rowCount: brands.length,
    isLoading,
  });

  return (
    <>
      <Container className="p-0 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 flex flex-row items-center justify-between ">
          <Heading>Brands</Heading>
          <Link to="create">
            <Button>Create</Button>
          </Link>
        </div>
        <div className="mt-6 flex min-h-0 flex-1 flex-col">
          <DataTable instance={table}>
            <DataTable.Table />
          </DataTable>
        </div>
      </Container>
      <Outlet />
    </>
  );
};

export const config = defineRouteConfig({
  label: "Brands",
  nested: "/products",
});

export const handle = {
  breadcrumb: () => "Brands",
};

export default BrandsList;
