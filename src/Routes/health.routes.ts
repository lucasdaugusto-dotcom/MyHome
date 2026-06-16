import { FastifyInstance } from 'fastify';
import { WhatsappController } from '../Controllers/WhatsappController';

export async function healthRoutes(app: FastifyInstance) {
  app.get('/health', async () => {
    return {
      status: 'online'
    };
  });
};