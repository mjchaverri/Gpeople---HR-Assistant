'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('casos_escalados', {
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
            tipo: {
                type: Sequelize.ENUM('chatbot', 'pulsework'),
                allowNull: false
            },
            descripcion: {
                type: Sequelize.TEXT,
                allowNull: false
            },
            estado: {
                type: Sequelize.ENUM('pendiente', 'atendido', 'cerrado'),
                defaultValue: 'pendiente'
            },
            atendido_por: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'usuarios',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            },
            contexto: {
                type: Sequelize.JSON,
                allowNull: true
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
        await queryInterface.dropTable('casos_escalados');
    }
};
