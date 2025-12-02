const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  user: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  time: {
    type: String,
    default: () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Message', MessageSchema);

//los mensajes solo cargan hasta 50 anteriores y se guardan en el local 
//storage del navegador para no saturar la base de datos tmb lo vimos clase d ayer fijarse mas tarde bn