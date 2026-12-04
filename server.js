const WebSocket = require('ws');

// Render akan memberikan port otomatis lewat process.env.PORT
const port = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: port });

console.log(`🔥 WebSocket Broker berjalan di port ${port}`);

wss.on('connection', function connection(ws) {
    console.log('📱 Perangkat terhubung');

    ws.on('message', function incoming(message) {
        // Teruskan pesan ke semua client (RAT & Controller)
        wss.clients.forEach(function each(client) {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });

    ws.on('close', function() {
        console.log('❌ Perangkat terputus');
    });
});
