import * as z from "zod";

export const productFiltersSchema = z.object({
  search: z.string().trim().max(60, "max chars is 60"),
  category: z.string(),
  brand: z.string(),
  sort: z.enum(["", "price", "-price", "-ratingsAverage", "-sold"]),
});

export type ProductFiltersSchemaType = z.infer<typeof productFiltersSchema>;
