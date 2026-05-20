const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const CasoEscalado = sequelize.define('CasoEscalado', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    empresa_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    tipo: {
        type: DataTypes.ENUM('chatbot', 'pulsework'),
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    estado: {
        type: DataTypes.ENUM('pendiente', 'atendido', 'cerrado'),
        defaultValue: 'pendiente'
    },
    atendido_por: {
        type: DataTypes.INTEGER,
        allowNull: true  // FK → usuarios (admin_empresa o super_admin)
    },
    contexto: {
        type: DataTypes.JSON,
        allowNull: true  // datos adicionales según el tipo de caso
    }
}, {
    tableName: 'casos_escalados',
    timestamps: true
});

module.exports = CasoEscalado;
