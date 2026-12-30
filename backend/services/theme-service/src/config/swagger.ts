import { fileURLToPath } from "node:url";
import swaggerJsdoc from "swagger-jsdoc";
import { MENU_SECTIONS } from "./menu.js";

export const swaggerSpec = swaggerJsdoc({
  failOnErrors: true,
  definition: {
    openapi: "3.0.3",
    info: { title: "CommerceFlow Theme Service", version: "1.0.0" },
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
        MenuItemFields: {
          type: "object",
          properties: {
            section: {
              type: "string",
              enum: [...MENU_SECTIONS],
              description: "HEADER is the top menu. The others are footer columns",
            },
            label: { type: "string", maxLength: 60, example: "Contact us" },
            labelHi: {
              type: "string",
              nullable: true,
              maxLength: 60,
              example: "संपर्क करें",
            },
            url: {
              type: "string",
              maxLength: 2048,
              description: "A page on this site, or a full link to another site",
              example: "/contact",
            },
            sortOrder: {
              type: "integer",
              minimum: 0,
              maximum: 9999,
              default: 100,
              description: "Lower numbers come first",
            },
            isActive: {
              type: "boolean",
              default: true,
              description: "False hides the link from the site",
            },
          },
        },
        CreateMenuItem: {
          allOf: [{ $ref: "#/components/schemas/MenuItemFields" }],
          required: ["section", "label", "url"],
        },
        MenuLinks: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              label: { type: "string", example: "Contact us" },
              labelHi: { type: "string", nullable: true, example: "संपर्क करें" },
              url: { type: "string", example: "/contact" },
            },
          },
        },
        Menus: {
          type: "object",
          properties: {
            header: { $ref: "#/components/schemas/MenuLinks" },
            footer: {
              type: "object",
              properties: {
                help: { $ref: "#/components/schemas/MenuLinks" },
                company: { $ref: "#/components/schemas/MenuLinks" },
                legal: { $ref: "#/components/schemas/MenuLinks" },
              },
            },
          },
        },
        ThemeFields: {
          type: "object",
          properties: {
            name: { type: "string", minLength: 2, maxLength: 100, example: "Summer" },
            mode: { type: "string", enum: ["light", "dark"] },
            primaryColor: { type: "string", example: "#ff6f00" },
            secondaryColor: { type: "string", example: "#00897b" },
            backgroundColor: { type: "string", example: "#ffffff" },
            textColor: { type: "string", example: "#212121" },
            fontFamily: {
              type: "string",
              maxLength: 200,
              example: "Poppins, Arial, sans-serif",
            },
            borderRadius: {
              type: "integer",
              minimum: 0,
              maximum: 50,
              description: "In pixels",
              example: 4,
            },
            logoUrl: {
              type: "string",
              format: "uri",
              nullable: true,
              example: "https://example.com/logo.png",
            },
          },
        },
        CreateTheme: {
          allOf: [{ $ref: "#/components/schemas/ThemeFields" }],
          required: [
            "name",
            "mode",
            "primaryColor",
            "secondaryColor",
            "backgroundColor",
            "textColor",
          ],
        },
        Theme: {
          allOf: [
            { $ref: "#/components/schemas/ThemeFields" },
            {
              type: "object",
              properties: {
                id: { type: "string", format: "uuid" },
                isActive: { type: "boolean" },
              },
            },
          ],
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
