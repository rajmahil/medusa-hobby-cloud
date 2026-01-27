import { Button, Drawer, Hint, Input, Label } from "@medusajs/ui";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useCreateAdminBrand } from "../../../lib/brands";

type CreateBrandFormValues = {
  name: string;
  handle: string;
};

const BrandDrawer = () => {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const { mutateAsync, isPending, error } = useCreateAdminBrand();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateBrandFormValues>({
    defaultValues: {
      name: "",
      handle: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    await mutateAsync({
      name: values.name.trim(),
      handle: values.handle?.trim(),
      thumnail: null,
    });

    setOpen(false);
  });

  useEffect(() => {
    if (!open) {
      navigate(-1);
    }
  }, [open, navigate]);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <form
        id="create-brand-form"
        onSubmit={onSubmit}
        className="flex flex-col gap-y-6"
      >
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Create brand</Drawer.Title>
          </Drawer.Header>
          <Drawer.Body>
            <div className="flex flex-col gap-y-2 mb-2">
              <Label htmlFor="brand-name" weight="plus">
                Name
              </Label>
              <Input
                id="brand-name"
                placeholder="Acme"
                {...register("name", {
                  required: "Name is required",
                  minLength: { value: 2, message: "Name is too short" },
                })}
              />
              {errors.name?.message && (
                <Hint variant="error">{errors.name.message}</Hint>
              )}
            </div>

            <div className="flex flex-col gap-y-2">
              <Label htmlFor="brand-handle" weight="plus">
                Handle
              </Label>
              <Input
                id="brand-handle"
                placeholder={"acme"}
                {...register("handle", {
                  required: "Handle is required",
                  minLength: { value: 2, message: "Handle is too short" },
                })}
              />
              {errors.handle?.message && (
                <Hint variant="error">{errors.handle.message}</Hint>
              )}
            </div>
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
              <Button form="create-brand-form" type="submit">
                Create
              </Button>
            </div>
          </Drawer.Footer>
        </Drawer.Content>
      </form>
    </Drawer>
  );
};

export default BrandDrawer;
