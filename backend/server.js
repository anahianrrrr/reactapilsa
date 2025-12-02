require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io'); 
const cors = require('cors');

// --- DEFINICIÓN MODELO MENSAJE (CHAT) ---
const MessageSchema = new mongoose.Schema({
    user: { type: String, required: true },
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});
const Message = mongoose.models.Message || mongoose.model('Message', MessageSchema);

// --- 1. IMPORTS DE RUTAS ---
const authRoutes = require('./routes/authRoutes');
const quizRoutes = require('./routes/quizRoutes');     // (Opcional si usas el de abajo)
const questionRoutes = require('./routes/questionRoutes'); // (Opcional)

// 🔥 ¡ESTA ES LA LÍNEA QUE TE FALTABA! 🔥
const lessonRoutes = require('./routes/lessonRoutes'); 

const app = express();
const server = http.createServer(app); 

// Configuración de Socket.io
const io = new Server(server, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); 

// --- CONEXIÓN A MONGODB ATLAS ---
if (!process.env.MONGO_URI) {
    console.error("❌ ERROR: No se encontró la variable MONGO_URI en el archivo .env");
}

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Conectado a MongoDB Atlas'))
    .catch((err) => console.error('❌ Error de conexión a MongoDB:', err));

// --- LÓGICA DEL CHAT (SOCKET.IO) ---
io.on('connection', async (socket) => {
    console.log('🔵 Nuevo usuario conectado (ID: ' + socket.id + ')');

    try {
        const lastMessages = await Message.find().sort({ createdAt: -1 }).limit(50).lean();
        const history = lastMessages.reverse();
        socket.emit('chat history', history);
    } catch (error) {
        console.error("⚠️ Error cargando historial:", error);
    }

    socket.on('chat message', async (msgData) => {
        if (!msgData || !msgData.user || !msgData.text) return;

        try {
            const newMessage = new Message({
                user: msgData.user,
                text: msgData.text
            });
            const savedMessage = await newMessage.save(); 
            io.emit('chat message', savedMessage); 
        } catch (error) {
            console.error("❌ Error guardando mensaje:", error);
        }
    });

    socket.on('disconnect', () => {
        console.log('🔴 Usuario desconectado');
    });
});

// --- 2. USAR LAS RUTAS API ---
app.get('/', (req, res) => {
   res.send('Servidor Signy funcionando 🚀');
});

app.use('/api/auth', authRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/questions', questionRoutes);

app.use('/api/lessons', lessonRoutes); 


// --- INICIAR SERVIDOR ---
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 Servidor listo en http://localhost:${PORT}`);
});