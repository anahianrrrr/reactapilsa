// routes/lessonRoutes.js
const express = require('express');
const router = express.Router();
const lessonController = require('../controllers/lessonController');
const checkAdmin = require('../middleware/auth'); // Tu middleware de admin

router.get('/', lessonController.getAllLessons);
router.post('/create', checkAdmin, lessonController.createLesson);

//admin permisos
router.post('/:lessonId/add-question', checkAdmin, lessonController.addQuestion);
router.delete('/:id', checkAdmin, lessonController.deleteLesson);

module.exports = router;