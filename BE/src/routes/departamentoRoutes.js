const express = require('express');
const router = express.Router();
const { listar, obtener, crear, actualizar, eliminar } = require('../controllers/departamentoController');
const { verificarToken, soloRoles } = require('../middlewares/authMiddleware');

router.use(verificarToken);

router.get('/', soloRoles('super_admin', 'admin_empresa', 'colaborador'), listar);
router.get('/:id', soloRoles('super_admin', 'admin_empresa'), obtener);
router.post('/', soloRoles('super_admin', 'admin_empresa'), crear);
router.put('/:id', soloRoles('super_admin', 'admin_empresa'), actualizar);
router.delete('/:id', soloRoles('super_admin', 'admin_empresa'), eliminar);

module.exports = router;
