const express = require('express');
const { AccessToken } = require('livekit-server-sdk');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

const API_KEY = 'your-livekit-api-key'; // ← CHANGE THIS
const API_SECRET = 'your-livekit-api-secret'; // ← CHANGE THIS
const LIVEKIT_URL = 'wss://your-livekit-server.livekit.cloud'; // ← CHANGE THIS

app.post('/api/token', (req, res) => {
    const { room, username } = req.body;
    
    const at = new AccessToken(API_KEY, API_SECRET, {
        identity: username,
        ttl: '24h'
    });

    at.addGrant({
        roomJoin: true,
        room: room,
        canPublish: true,
        canSubscribe: true,
    });

    res.send(at.toJwt());
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});