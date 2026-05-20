const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

// Anónimo: se guarda empresa_id + depto_id + fecha, SIN user_id
const RegistroEmocional = sequelize.define('RegistroEmocional', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    empresa_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    departamento_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    estado_emocional: {
        type: DataTypes.ENUM('muy_bien', 'bien', 'neutral', 'estresado', 'desmotivado'),
        allowNull: false
    },
    factores: {
        type: DataTypes.JSON,
        allowNull: false  // array: ['carga_trabajo', 'liderazgo', ...]
    },
    comentario_libre: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    analisis_ia: {
        type: DataTypes.TEXT,
        allowNull: true  // resultado del análisis de Gemini sobre el comentario libre
    },
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false
    }
}, {
    tableName: 'registros_emocionales',
    timestamps: true
});

module.exports = RegistroEmocional;
