const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');

// Ruta: GET /api/productos
router.get('/', productoController.listarProductos);

// Ruta: POST /api/productos
router.post('/', productoController.crearProducto);

// Ruta: GET /api/productos/:id
router.get('/:id', productoController.obtenerProducto);

// Ruta: PUT /api/productos/:id
router.put('/:id', productoController.actualizarProducto);

// Ruta: DELETE /api/productos/:id
router.delete('/:id', productoController.eliminarProducto);

module.exports = router;