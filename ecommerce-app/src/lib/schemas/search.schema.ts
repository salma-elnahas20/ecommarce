import * as z from "zod";

export const searchSchema = z.object({
  search: z.string().trim().nonempty("Type something to search"),
});

export type SearchSchemaType = z.infer<typeof searchSchema>;
