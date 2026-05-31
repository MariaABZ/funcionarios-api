const express = require('express');
const router = express.Router();
const { getFuncionarios, createFuncionario, updateFuncionario, deleteFuncionario } = require('./funcionario.controller');
const { verificarToken, soloAdmin } = require('../../middlewares/auth.middleware');

router.get('/', verificarToken, getFuncionarios);
router.post('/', verificarToken, soloAdmin, createFuncionario);
router.put('/:id', verificarToken, soloAdmin, updateFuncionario);
router.delete('/:id', verificarToken, soloAdmin, deleteFuncionario);

module.exports = router;

