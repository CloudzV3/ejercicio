import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'User Management API',
      version: '1.0.0',
      description: 'API REST y Graphql',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Ejercicio de prueba bluetab',
      },
    ],
    components: {
      schemas: {
        Usuario: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'ID único del usuario',
              example: '1b0cf480-ed6e-4557-8a2d-b0575a1f1c79', // esta sí devuelve un registro jaja
            },
            name: {
              type: 'string',
              description: 'Nombre del usuario',
              example: 'Martín Martínez',
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);