import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";

extendZodWithOpenApi(z);

export const Hello = z
  .object({
    world: z.string(),
    loremIpsum: z.string(),
    email: z.string().email().describe("Valid email address"),
    age: z.number().int().min(0).max(120).describe("Age in years (0-120)"),
    status: z
      .enum(["active", "inactive", "pending"])
      .describe("Current status"),
    score: z.number().min(0).max(100).describe("Score percentage (0-100)"),
    tags: z
      .array(z.string().min(1).max(50))
      .min(1)
      .max(10)
      .describe("List of tags (1-10 items, each 1-50 chars)"),
  })
  .openapi("Hello");

export const HelloList = z.array(Hello).openapi("HelloList");

export const HelloDTO = Hello.required().describe(
  "Represents a hello definition"
);

export type TypeOfHelloDTO = z.infer<typeof HelloDTO>;
