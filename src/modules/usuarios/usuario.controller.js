const bcrypt = require('bcryptjs');
const Usuario = require('./usuario.model');

const getUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener usuarios', error });
  }
};

const createUsuario = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    const passwordEncriptada = await bcrypt.hash(password, 10);
    const usuario = await Usuario.create({
      nombre,
      email,
      password: passwordEncriptada,
      rol
    });
    res.status(201).json({ mensaje: 'Usuario creado', usuario });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear usuario', error });
  }
};

module.exports = { getUsuarios, createUsuario };

