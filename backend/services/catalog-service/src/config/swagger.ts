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
        CategoryInput: {
          type: "object",
          required: ["name"],
          properties: {
            name: { type: "string", minLength: 2, maxLength: 100, example: "Shoes" },
            nameHi: { type: "string", nullable: true, maxLength: 100, example: "जूते" },
            slug: {
              type: "string",
              maxLength: 120,
              pattern: "^[a-z0-9]+(-[a-z0-9]+)*$",
              description: "Used in page addresses. Made from the name if left out",
              example: "shoes",
            },
            description: {
              type: "string",
              nullable: true,
              maxLength: 500,
              example: "Footwear of all kinds",
            },
            imageUrl: { type: "string", format: "uri", nullable: true },
            sortOrder: {
              type: "integer",
              minimum: 0,
              maximum: 9999,
              default: 100,
              description: "Lower numbers come first",
            },
            showInMenu: { type: "boolean", default: true },
          },
        },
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
