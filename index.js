const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: '/data/whatsapp-session'
    }),
    puppeteer: {
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

client.on('qr', (qr) => {
    console.clear();
    qrcode.generate(qr, { small: true });
    console.log('Escaneie o QR code com o WhatsApp.');
});

client.on('ready', () => {
    console.log('Bot conectado e funcionando! 🍅');
});

const GROUP_ID = '120363383366641145@g.us';

client.on('message', async (message) => {
    const chat = await message.getChat();

    if (chat.isGroup && chat.id._serialized === GROUP_ID) {
        await message.react('🍅');
    }
});

client.initialize();
