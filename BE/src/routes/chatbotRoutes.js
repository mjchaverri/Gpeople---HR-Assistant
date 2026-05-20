const express = require('express');
const router = express.Router();
const { enviarMensaje, historial, preguntasSinRespuesta } = require('../controllers/chatbotController');
const { verificarToken, soloRoles } = require('../middlewares/authMiddleware');

router.use(verificarToken);

router.post('/mensaje', soloRoles('super_admin', 'admin_empresa', 'colaborador'), enviarMensaje);
router.get('/historial', soloRoles('super_admin', 'admin_empresa', 'colaborador'), historial);
router.get('/sin-respuesta', soloRoles('super_admin', 'admin_empresa'), preguntasSinRespuesta);

module.exports = router;
