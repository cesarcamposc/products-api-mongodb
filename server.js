const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./src/config/database');

// Cargar variables de entorno
dotenv.config();

// Conectar a la base de datos
connectDB();

// Crear la aplicación Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Para parsear application/json
app.use(express.urlencoded({ extended: false })); // Para parsear application/x-www-form-urlencoded

// Rutas
app.use('/api/productos', require('../src/routes/productoRoutes'));

// Ruta de inicio
app.get('/', (req, res) => {
  res.json({ message: 'Bienvenido a la API de Productos' });
});

// Puerto
const PORT = process.env.PORT || 3001;

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});