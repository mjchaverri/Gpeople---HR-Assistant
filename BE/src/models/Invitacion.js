const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Invitacion = sequelize.define('Invitacion', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    empresa_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    token: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true
    },
    email: {
        type: DataTypes.STRING(200),
        allowNull: true  // null = link genérico de empresa; con valor = invitación personal
    },
    usado: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    expires_at: {
        type: DataTypes.DATE,
        allowNull: false
    }
}, {
    tableName: 'invitaciones',
    timestamps: true
});

module.exports = Invitacion;
