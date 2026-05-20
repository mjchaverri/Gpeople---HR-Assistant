const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ConversacionChatbot = sequelize.define('ConversacionChatbot', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: false  // FK → usuarios
    },
    pregunta: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    respuesta: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    documentos_fuente: {
        type: DataTypes.JSON,
        allowNull: true  // array con {documento_id, nombre, seccion} de los docs citados
    },
    escalado: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    caso_escalado_id: {
        type: DataTypes.INTEGER,
        allowNull: true  // FK → casos_escalados si se escaló
    }
}, {
    tableName: 'conversaciones_chatbot',
    timestamps: true
});

module.exports = ConversacionChatbot;
