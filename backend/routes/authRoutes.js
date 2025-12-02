const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController'); // <--- Asegúrate que esta ruta sea correcta

// Ruta de Registro
router.post('/register', authController.register);

// Ruta de Login
router.post('/login', authController.login);

// Ruta de Actualización
router.put('/update/:id', authController.updateProfile);

module.exports = router;