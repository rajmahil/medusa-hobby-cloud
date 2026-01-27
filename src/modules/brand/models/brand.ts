import { model } from "@medusajs/framework/utils";

export const Brand = model.define("brand", {
  id: model.id().primaryKey(),
  handle: model.text().unique(),
  name: model.text().searchable(),
  thumnail: model.text().nullable(),
});

export default Brand;
