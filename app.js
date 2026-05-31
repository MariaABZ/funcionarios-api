const express = require('express');
const dotenv = require('dotenv');
const sequelize = require('./src/config/db');
dotenv.config();

const app = express();
app.use(express.json());

// Rutas
app.use('/api/auth', require('./src/modules/auth/auth.routes'));
app.use('/api/usuarios', require('./src/modules/usuarios/usuario.routes'));
app.use('/api/funcionarios', require('./src/modules/funcionarios/funcionario.routes'));

// Conexión a la base de datos
sequelize.authenticate()
  .then(() => console.log('Conexión a la base de datos exitosa'))
  .catch(err => console.error('Error al conectar la base de datos:', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
