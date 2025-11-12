const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'Por favor ingrese un nombre']
  },
  precio: {
    type: Number,
    required: [true, 'Por favor ingrese un precio'],
    min: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Producto', productoSchema);