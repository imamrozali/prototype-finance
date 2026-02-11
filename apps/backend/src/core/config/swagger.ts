import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Prototype Finance API",
      description: "API documentation for Prototype Finance - Chart of Accounts Management",
      version: "0.0.0-alpha.1",
      contact: {
        name: "API Support",
        email: "support@prototype.finance",
      },
      license: {
        name: "ISC",
        url: "https://opensource.org/licenses/ISC",
      },
    },
    servers: [
      {
        url: "/api",
        description: "Development server",
      },
    ],
    tags: [
      {
        name: "Health",
        description: "Health check endpoints",
      },
      {
        name: "Accounts",
        description: "Chart of accounts management endpoints",
      },
    ],
  },
  apis: [
    "./src/core/docs/*.ts",
    "./src/modules/**/docs/*.ts",
  ],
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);
