import compression from 'compression';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';
import swaggerUi from 'swagger-ui-express';
import { corsOrigins, env } from './config/env.js';
import { logger } from './config/logger.js';
import { swaggerSpec } from './config/swagger.js';
import { errorMiddleware } from './shared/errors/error.middleware.js';
import { notFoundMiddleware } from './shared/middlewares/not-found.middleware.js';
import { router } from './routes.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: corsOrigins,
      credentials: true
    })
  );
  app.use(compression());
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(
    rateLimit({
      windowMs: env.RATE_LIMIT_WINDOW_MS,
      limit: env.RATE_LIMIT_MAX,
      standardHeaders: 'draft-7',
      legacyHeaders: false
    })
  );
  app.use(pinoHttp({ logger }));

  app.get('/', (_req, res) => {
    res.json({
      success: true,
      message: `${env.APP_NAME} is running`,
      docs: `${env.API_PREFIX}/docs`
    });
  });

  app.use(`${env.API_PREFIX}/docs`, swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.use(env.API_PREFIX, router);
  app.use(notFoundMiddleware);
  app.use(errorMiddleware);

  return app;
}
