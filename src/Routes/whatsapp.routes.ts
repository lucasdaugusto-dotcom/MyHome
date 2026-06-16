import { FastifyInstance } from 'fastify';
import { WhatsappController } from '../Controllers/WhatsappController';

const controller = new WhatsappController();

export async function whatsappRoutes(app: FastifyInstance) {
  app.post('/connect', controller.connect);
  app.get('/qrcode', controller.qrcode);
  app.post('/send-message', controller.sendMessage);
};