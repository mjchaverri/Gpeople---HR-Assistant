const express = require('express');
const router = express.Router();
const { listar, obtener, actualizarEstado, resumen } = require('../controllers/casoEscaladoController');
const { verificarToken, soloRoles } = require('../middlewares/authMiddleware');

router.use(verificarToken);

router.get('/', soloRoles('super_admin', 'admin_empresa'), listar);
router.get('/resumen', soloRoles('super_admin', 'admin_empresa'), resumen);
router.get('/:id', soloRoles('super_admin', 'admin_empresa'), obtener);
router.put('/:id/estado', soloRoles('super_admin', 'admin_empresa'), actualizarEstado);

module.exports = router;
