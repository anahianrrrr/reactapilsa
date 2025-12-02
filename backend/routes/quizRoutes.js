const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');

// Importamos el middleware de seguridad
const checkAdmin = require('../middleware/auth'); 

// --- RUTAS PÚBLICAS (Cualquiera puede ver) ---
router.get('/', quizController.getAllQuizzes);     
router.get('/:id', quizController.getQuizById);

// --- ve esto (Solo Admin) ---

router.post('/', checkAdmin, quizController.createQuiz);       
router.put('/:id', checkAdmin, quizController.updateQuiz);     
router.delete('/:id', checkAdmin, quizController.deleteQuiz);  

module.exports = router;