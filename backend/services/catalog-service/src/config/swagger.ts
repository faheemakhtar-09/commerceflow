import { fileURLToPath } from "node:url";
import swaggerJsdoc from "swagger-jsdoc";

export const swaggerSpec = swaggerJsdoc({
  failOnErrors: true,
  definition: {
    openapi: "3.0.3",
    info: { title: "CommerceFlow Catalog Service", version: "1.0.0" },
    // Relative, so it also works when opened through the API Gateway.
    servers: [{ url: "/api/v1" }],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
      },
      responses: Object.fromEntries(
        Object.entries({
          BadRequest: "Validation failed",
          Unauthorized: "Access token missing, invalid or expired",
          Forbidden: "Your role does not allow this",
          NotFound: "Not found",
        }).map(([name, description]) => [
          name,
          {
            description,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        ]),
      ),
      schemas: {
        Error: {
          type: "object",
          required: ["success", "code", "message"],
          properties: {
            success: { type: "boolean", example: false },
            code: { type: "string", example: "VALIDATION_ERROR" },
            message: { type: "string", example: "Validation failed" },
            errors: {
              type: "array",
              description: "Only present on validation errors",
              items: {
                type: "object",
                properties: {
                  field: { type: "string" },
                  message: { type: "string" },
                },
              },
            },
            data: { type: "object", description: "Extra error details" },
          },
        },
      },
    },
  },
  // .ts when running with tsx, .js after the build
  apis: [fileURLToPath(new URL("../routes/*.{ts,js}", import.meta.url))],
});
