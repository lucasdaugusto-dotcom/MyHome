import { sock } from "./BaileysClient";

sock.ev.on('connection.update', (update) => {
    const { connection, qr } = update;
    
    if(qr){
        //Salva QR Code em um arquivo
    };

    if (connection === 'open'){
        // conectado
    } else if (connection === 'close'){
        // desconectado
    };
});