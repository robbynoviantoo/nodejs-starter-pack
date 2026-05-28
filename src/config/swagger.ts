import swaggerJSDoc from 'swagger-jsdoc';
import { env } from './env.js';

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: env.APP_NAME,
      version: '1.0.0',
      description: 'Dokumentasi API untuk Node.js Backend Starter Pack'
    },
    servers: [
      {
        url: `${env.APP_URL}${env.API_PREFIX}`,
        description: env.NODE_ENV
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['src/modules/**/*.routes.ts']
});
