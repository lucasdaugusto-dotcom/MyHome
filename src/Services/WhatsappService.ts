export class WhatsappService {

  constructor(
    private whatsappIntegration: WhatsappIntegration
  ) { }

  async sendMessage(numero: string, texto: string) {

    await this.whatsappIntegration.send(
      numero,
      texto
    );

  }

}