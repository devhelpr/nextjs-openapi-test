import {
  extendZodWithOpenApi,
  OpenApiGeneratorV3,
  OpenAPIRegistry,
} from "@asteasolutions/zod-to-openapi";
import { z } from "zod";
import { HelloList } from "@/models/hello";

extendZodWithOpenApi(z);

const registry = new OpenAPIRegistry();
registry.registerPath({
  method: "get",
  path: "/api/hello",
  summary: "Get all hello users",
  request: {},

  responses: {
    200: {
      description: "GET all Hello ojbects",
      content: {
        "application/json": {
          schema: HelloList,
        },
      },
    },
  },
});

const generator = new OpenApiGeneratorV3(registry.definitions);

export function GET(request: Request) {
  //generator.generateComponents();
  return Response.json(
    generator.generateDocument({
      openapi: "3.0.3",
      info: {
        title: "My Next.js API",
        version: "1.0.0",
        description: "OpenAPI spec for my App Router endpoints",
      },
    })
  );
}
