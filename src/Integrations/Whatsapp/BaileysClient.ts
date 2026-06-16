import makeWASocket from 'baileys';
import P from 'pino';

export const sock = makeWASocket({
    auth,
    logger: P(),
    getMessage: async (key) => {
        return undefined;
    }
});