import { app } from './app';

async function start() {
  try {
    await app.listen({ 
      port: 3000,
      host: '0.0.0.0'
    });

    console.log('Servidor iniciado');
  } catch (err) {
    console.error('Erro ao iniciar o servidor:', err);
    process.exit(1);
  }
};

start();