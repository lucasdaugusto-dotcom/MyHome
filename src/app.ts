import fastify from 'fastify';
import { healthRoutes } from './Routes/health.routes';

export const app = fastify({
  logger: true
});

app.register(healthRoutes);