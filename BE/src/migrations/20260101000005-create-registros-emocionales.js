'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('registros_emocionales', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },
            empresa_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'empresas',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            departamento_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'departamentos',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            estado_emocional: {
                type: Sequelize.ENUM('muy_bien', 'bien', 'neutral', 'estresado', 'desmotivado'),
                allowNull: false
            },
            factores: {
                type: Sequelize.JSON,
                allowNull: false  // array: ['carga_trabajo', 'liderazgo', ...]
            },
            comentario_libre: {
                type: Sequelize.TEXT,
                allowNull: true
            },
            analisis_ia: {
                type: Sequelize.TEXT,
                allowNull: true
            },
            fecha: {
                type: Sequelize.DATEONLY,
                allowNull: false
            },
            createdAt: {
                type: Sequelize.DATE,
                allowNull: false
            },
            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false
            }
        });
    },

    down: async (queryInterface) => {
        await queryInterface.dropTable('registros_emocionales');
    }
};
