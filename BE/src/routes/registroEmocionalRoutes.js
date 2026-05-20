const express = require('express');
const router = express.Router();
const { registrar, historialColaborador, dashboard, semaforoDepartamentos } = require('../controllers/registroEmocionalController');
const { verificarToken, soloRoles } = require('../middlewares/authMiddleware');

router.use(verificarToken);

router.post('/', soloRoles('colaborador'), registrar);
router.get('/historial', soloRoles('colaborador'), historialColaborador);
router.get('/dashboard', soloRoles('super_admin', 'admin_empresa'), dashboard);
router.get('/semaforo', soloRoles('super_admin', 'admin_empresa'), semaforoDepartamentos);

module.exports = router;
