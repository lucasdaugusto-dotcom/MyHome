import fastify from 'fastify';
import { healthRoutes } from './Routes/health.routes';
import { whatsappRoutes } from './Routes/whatsapp.routes';

export const app = fastify({
  logger: true
});

app.register(healthRoutes);
app.register(whatsappRoutes, { prefix: '/whatsapp' });