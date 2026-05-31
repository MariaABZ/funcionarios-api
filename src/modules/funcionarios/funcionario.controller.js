const Funcionario = require('./funcionario.model');

const getFuncionarios = async (req, res) => {
  try {
    const funcionarios = await Funcionario.findAll();
    res.json(funcionarios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener funcionarios', error });
  }
};

const createFuncionario = async (req, res) => {
  try {
    const funcionario = await Funcionario.create(req.body);
    res.status(201).json({ mensaje: 'Funcionario creado', funcionario });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear funcionario', error });
  }
};

const updateFuncionario = async (req, res) => {
  try {
    const { id } = req.params;
    await Funcionario.update(req.body, { where: { id } });
    res.json({ mensaje: 'Funcionario actualizado' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar funcionario', error });
  }
};

const deleteFuncionario = async (req, res) => {
  try {
    const { id } = req.params;
    await Funcionario.destroy({ where: { id } });
    res.json({ mensaje: 'Funcionario eliminado' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar funcionario', error });
  }
};

module.exports = { getFuncionarios, createFuncionario, updateFuncionario, deleteFuncionario };

