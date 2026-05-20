'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('documentos_chatbot', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },
            empresa_id: {
                type: Sequelize.INTEGER,
                allowNull: true,  // null = base compartida (super_admin)
                references: {
                    model: 'empresas',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            subido_por: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'usuarios',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            nombre: {
                type: Sequelize.STRING(255),
                allowNull: false
            },
            archivo_url: {
                type: Sequelize.STRING(500),
                allowNull: false
            },
            texto_extraido: {
                type: Sequelize.TEXT('long'),
                allowNull: true
            },
            embedding: {
                type: Sequelize.JSON,
                allowNull: true
            },
            activo: {
                type: Sequelize.BOOLEAN,
                defaultValue: true
            },
            es_base_compartida: {
                type: Sequelize.BOOLEAN,
                defaultValue: false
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
        await queryInterface.dropTable('documentos_chatbot');
    }
};
