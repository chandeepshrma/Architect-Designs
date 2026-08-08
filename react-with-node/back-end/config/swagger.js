import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "User Management API",
      version: "1.0.0",
      description: "API documentation for User Management application"
    },

    servers: [
      {
        url: "http://localhost:3000",
        description: "Local development server"
      }
    ],

    components: {
      schemas: {
        User: {
          type: "object",
          required: [
            "name",
            "email",
            "password",
            "phoneNumber"
          ],
          properties: {
            _id: {
              type: "string",
              example: "66b1a2c3d4e5f67890123456"
            },

            name: {
              type: "string",
              example: "John Doe"
            },

            email: {
              type: "string",
              format: "email",
              example: "john@example.com"
            },

            password: {
              type: "string",
              format: "password",
              example: "Password123"
            },

            phoneNumber: {
              type: "number",
              example: 9876543210
            },

            address: {
              type: "string",
              example: "Delhi, India"
            },

            requirements: {
              type: "array",
              items: {
                type: "string"
              },
              example: [
                "Passport",
                "Address Proof"
              ]
            },

            createdAt: {
              type: "string",
              format: "date-time",
              example: "2026-08-08T10:30:00.000Z"
            },

            updatedAt: {
              type: "string",
              format: "date-time",
              example: "2026-08-08T11:30:00.000Z"
            }
          }
        }
      }
    }
  },

  apis: ["./routes/*.js"]
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

export default swaggerSpec;