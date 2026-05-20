const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const DocumentoChatbot = sequelize.define('DocumentoChatbot', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    empresa_id: {
        type: DataTypes.INTEGER,
        allowNull: true  // null = base compartida gestionada por super_admin
    },
    subido_por: {
        type: DataTypes.INTEGER,
        allowNull: false  // FK → usuarios
    },
    nombre: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    archivo_url: {
        type: DataTypes.STRING(500),
        allowNull: false
    },
    texto_extraido: {
        type: DataTypes.TEXT('long'),
        allowNull: true
    },
    embedding: {
        type: DataTypes.JSON,
        allowNull: true  // vector de embeddings generado por Gemini
    },
    activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    es_base_compartida: {
        type: DataTypes.BOOLEAN,
        defaultValue: false  // true = visible para todas las empresas
    }
}, {
    tableName: 'documentos_chatbot',
    timestamps: true
});

module.exports = DocumentoChatbot;
