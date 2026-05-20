const express = require('express');
const router = express.Router();
const { listar, obtener, crear, actualizar, eliminar } = require('../controllers/empresaController');
const { verificarToken, soloRoles } = require('../middlewares/authMiddleware');

router.use(verificarToken);

router.get('/', soloRoles('super_admin', 'admin_empresa'), listar);
router.get('/:id', soloRoles('super_admin'), obtener);
router.post('/', soloRoles('super_admin'), crear);
router.put('/:id', soloRoles('super_admin'), actualizar);
router.delete('/:id', soloRoles('super_admin'), eliminar);

module.exports = router;
