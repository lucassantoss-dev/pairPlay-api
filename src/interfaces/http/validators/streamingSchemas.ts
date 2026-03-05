import { z } from "zod";

export const searchStreamingSchema = z.object({
  provider: z.string().min(2).transform((value) => value.trim().toLowerCase()),
  title: z.string().trim().min(1).optional(),
  country: z
    .string()
    .length(2)
    .default("BR")
    .transform((value) => value.toUpperCase())
});

export const deeplinkStreamingSchema = z.object({
  provider: z.string().min(2).transform((value) => value.trim().toLowerCase()),
  title: z.string().trim().min(1)
});
