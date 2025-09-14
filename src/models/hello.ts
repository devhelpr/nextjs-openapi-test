import { extendZodWithOpenApi } from "@asteasolutions/zod-to-openapi";
import { z } from "zod";

extendZodWithOpenApi(z);

export const Hello = z
  .object({
    world: z.string(),
    loremIpsum: z.string(),
  })
  .openapi("Hello");

export const HelloList = z.array(Hello).openapi("HelloList");

export const HelloDTO = Hello.required().describe(
  "Represents a hello definition"
);

export type TypeOfHelloDTO = z.infer<typeof HelloDTO>;
