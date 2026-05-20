'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('conversaciones_chatbot', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },
            usuario_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'usuarios',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            pregunta: {
                type: Sequelize.TEXT,
                allowNull: false
            },
            respuesta: {
                type: Sequelize.TEXT,
                allowNull: true
            },
            documentos_fuente: {
                type: Sequelize.JSON,
                allowNull: true  // [{documento_id, nombre, seccion}]
            },
            escalado: {
                type: Sequelize.BOOLEAN,
                defaultValue: false
            },
            caso_escalado_id: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'casos_escalados',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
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
        await queryInterface.dropTable('conversaciones_chatbot');
    }
};
