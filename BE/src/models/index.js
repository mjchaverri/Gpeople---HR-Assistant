const sequelize = require('../config/db');

const Empresa = require('./Empresa');
const Departamento = require('./Departamento');
const Usuario = require('./Usuario');
const Invitacion = require('./Invitacion');
const RegistroEmocional = require('./RegistroEmocional');
const CasoEscalado = require('./CasoEscalado');
const DocumentoChatbot = require('./DocumentoChatbot');
const ConversacionChatbot = require('./ConversacionChatbot');

// Empresa → Departamentos
Empresa.hasMany(Departamento, { foreignKey: 'empresa_id', as: 'departamentos' });
Departamento.belongsTo(Empresa, { foreignKey: 'empresa_id', as: 'empresa' });

// Empresa → Usuarios
Empresa.hasMany(Usuario, { foreignKey: 'empresa_id', as: 'usuarios' });
Usuario.belongsTo(Empresa, { foreignKey: 'empresa_id', as: 'empresa' });

// Departamento → Usuarios
Departamento.hasMany(Usuario, { foreignKey: 'departamento_id', as: 'usuarios' });
Usuario.belongsTo(Departamento, { foreignKey: 'departamento_id', as: 'departamento' });

// Empresa → Invitaciones
Empresa.hasMany(Invitacion, { foreignKey: 'empresa_id', as: 'invitaciones' });
Invitacion.belongsTo(Empresa, { foreignKey: 'empresa_id', as: 'empresa' });

// Empresa → RegistrosEmocionales (anónimos)
Empresa.hasMany(RegistroEmocional, { foreignKey: 'empresa_id', as: 'registros_emocionales' });
RegistroEmocional.belongsTo(Empresa, { foreignKey: 'empresa_id', as: 'empresa' });

// Departamento → RegistrosEmocionales
Departamento.hasMany(RegistroEmocional, { foreignKey: 'departamento_id', as: 'registros_emocionales' });
RegistroEmocional.belongsTo(Departamento, { foreignKey: 'departamento_id', as: 'departamento' });

// Empresa → CasosEscalados
Empresa.hasMany(CasoEscalado, { foreignKey: 'empresa_id', as: 'casos_escalados' });
CasoEscalado.belongsTo(Empresa, { foreignKey: 'empresa_id', as: 'empresa' });

// Usuario (admin) → CasosEscalados atendidos
Usuario.hasMany(CasoEscalado, { foreignKey: 'atendido_por', as: 'casos_atendidos' });
CasoEscalado.belongsTo(Usuario, { foreignKey: 'atendido_por', as: 'admin_atiende' });

// Empresa → DocumentosChatbot
Empresa.hasMany(DocumentoChatbot, { foreignKey: 'empresa_id', as: 'documentos' });
DocumentoChatbot.belongsTo(Empresa, { foreignKey: 'empresa_id', as: 'empresa' });

// Usuario → DocumentosChatbot subidos
Usuario.hasMany(DocumentoChatbot, { foreignKey: 'subido_por', as: 'documentos_subidos' });
DocumentoChatbot.belongsTo(Usuario, { foreignKey: 'subido_por', as: 'subidor' });

// Usuario → ConversacionesChatbot
Usuario.hasMany(ConversacionChatbot, { foreignKey: 'usuario_id', as: 'conversaciones' });
ConversacionChatbot.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario' });

// CasoEscalado → ConversacionChatbot
CasoEscalado.hasOne(ConversacionChatbot, { foreignKey: 'caso_escalado_id', as: 'conversacion_origen' });
ConversacionChatbot.belongsTo(CasoEscalado, { foreignKey: 'caso_escalado_id', as: 'caso_escalado' });

module.exports = {
    sequelize,
    Empresa,
    Departamento,
    Usuario,
    Invitacion,
    RegistroEmocional,
    CasoEscalado,
    DocumentoChatbot,
    ConversacionChatbot
};
