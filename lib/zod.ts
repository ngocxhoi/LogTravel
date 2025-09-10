// import * as z from "zod";

import z from "zod/v4";

export const schemaRegister = z
  .object({
    firstName: z.string().min(3, "Must be at least 3 characters"),
    lastName: z.string().min(3, "Must be at least 3 characters"),
    email: z.email("Invalid email"),
    password: z.string().min(8, "Must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Must be at least 8 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
  });

export type SchemaRegister = z.infer<typeof schemaRegister>;

export const schemaLogin = z.object({
  email: z.email("Invalid email"),
  password: z.string().min(8, "Must be at least 8 characters"),
});

export type SchemaLogin = z.infer<typeof schemaLogin>;

export const schemaLocation = z.object({
  name: z.string().min(3, "Must be at least 3 characters").max(100),
  slug: z.string(),
  description: z.string().max(500).nullable(),
  lat: z.number().min(-90).max(90),
  long: z.number().min(-180).max(180),
});

export type SchemaLocation = z.infer<typeof schemaLocation>;

export const schemaLocationLog = z.object({
  name: z.string().min(3, "Must be at least 3 characters").max(100),
  description: z.string().max(500).nullable(),
  lat: z.number().min(-90).max(90),
  long: z.number().min(-180).max(180),
  startedAt: z.date().optional(),
  endedAt: z.date().optional(),
});

export type SchemaLocationLog = z.infer<typeof schemaLocationLog>;
