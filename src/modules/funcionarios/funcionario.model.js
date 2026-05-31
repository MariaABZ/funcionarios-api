const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db');

const Funcionario = sequelize.define('Funcionario', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  apellido: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cedula: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  cargo: {
    type: DataTypes.STRING
  },
  area: {
    type: DataTypes.STRING
  },
  email: {
    type: DataTypes.STRING
  },
  telefono: {
    type: DataTypes.STRING
  }
});

module.exports = Funcionario;

