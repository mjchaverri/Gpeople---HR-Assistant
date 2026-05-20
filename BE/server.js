require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const { sequelize } = require('./src/models');

// Rutas
const authRoutes             = require('./src/routes/authRoutes');
const empresaRoutes          = require('./src/routes/empresaRoutes');
const departamentoRoutes     = require('./src/routes/departamentoRoutes');
const usuarioRoutes          = require('./src/routes/usuarioRoutes');
const invitacionRoutes       = require('./src/routes/invitacionRoutes');
const registroEmocionalRoutes = require('./src/routes/registroEmocionalRoutes');
const casoEscaladoRoutes     = require('./src/routes/casoEscaladoRoutes');
const documentoChatbotRoutes = require('./src/routes/documentoChatbotRoutes');
const chatbotRoutes          = require('./src/routes/chatbotRoutes');

const app = express();

// Carpeta para PDFs subidos
const uploadDir = path.join(__dirname, 'uploads', 'documentos');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// Middlewares globales
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sirve los PDFs subidos como archivos estáticos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Rutas de la API
app.use('/api/auth',               authRoutes);
app.use('/api/empresas',           empresaRoutes);
app.use('/api/departamentos',      departamentoRoutes);
app.use('/api/usuarios',           usuarioRoutes);
app.use('/api/invitaciones',       invitacionRoutes);
app.use('/api/registros-emocionales', registroEmocionalRoutes);
app.use('/api/casos-escalados',    casoEscaladoRoutes);
app.use('/api/documentos-chatbot', documentoChatbotRoutes);
app.use('/api/chatbot',            chatbotRoutes);

// Health check
app.get('/api/health', (_req, res) => res.json({ estado: 'ok' }));

// Manejo de rutas no encontradas
app.use((_req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada' }));

// Manejo global de errores
app.use((err, _req, res, _next) => {
    console.error(err.stack);
    res.status(500).json({ mensaje: 'Error interno del servidor', error: err.message });
});

// Conexión a la base de datos y arranque del servidor
const PORT = process.env.PORT || 3000;

sequelize.authenticate()
    .then(() => {
        console.log('Conexión a MySQL establecida.');
        return sequelize.sync({ alter: true });
    })
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Error al conectar con la base de datos:', err.message);
        process.exit(1);
    });
