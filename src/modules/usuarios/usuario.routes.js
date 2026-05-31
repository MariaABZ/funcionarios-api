const express = require('express');
const router = express.Router();
const { getUsuarios, createUsuario } = require('./usuario.controller');
const { verificarToken, soloAdmin } = require('../../middlewares/auth.middleware');

router.get('/', verificarToken, soloAdmin, getUsuarios);
router.post('/', createUsuario);

module.exports = router;

