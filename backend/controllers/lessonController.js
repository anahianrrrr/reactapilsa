const Lesson = require('../models/Lesson');

// 1. Obtener todas las lecciones
exports.getAllLessons = async (req, res) => {
    try {
        const lessons = await Lesson.find();
        res.json(lessons);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener lecciones" });
    }
};

// 2. Crear Lección
exports.createLesson = async (req, res) => {
    try {
        // Nota: Si quieres permitir que el admin ponga un ID manual (ej: "lsa-01"),
        // debes agregarlo aquí: const { _id, title... } = req.body;
        const { title, description, image, category, difficulty } = req.body;
        
        const newLesson = new Lesson({
            // _id: _id, // Descomenta esto si envías el ID manual desde el frontend
            title,
            description,
            category: category || "General", // Valores por defecto por si acaso
            difficulty: difficulty || "medio",
            image: image || "",
            questions: [] 
        });

        await newLesson.save();
        res.status(201).json(newLesson);
    } catch (error) {
        res.status(500).json({ message: "Error al crear lección", error });
    }
};

// 3. Agregar pregunta
exports.addQuestion = async (req, res) => {
    try {
        const { lessonId } = req.params; 
        const { questionText, videoUrl, options, correctAnswer } = req.body;

        const lesson = await Lesson.findById(lessonId);
        if (!lesson) {
            return res.status(404).json({ message: "Lección no encontrada" });
        }

        lesson.questions.push({ 
            questionText, 
            videoUrl, 
            options,       
            correctAnswer 
        });
        
        await lesson.save();
        res.json({ message: "Pregunta guardada", lesson });

    } catch (error) {
        console.error("❌ Error en addQuestion:", error);
        res.status(500).json({ message: "Error interno del servidor", error: error.message });
    }
};

// 4. ELIMINAR LECCIÓN (NUEVO)
// 4. ELIMINAR LECCIÓN (VERSIÓN CORREGIDA)
exports.deleteLesson = async (req, res) => {
    try {
        const { id } = req.params; 

        console.log(`Intentando eliminar lección con ID: ${id}`); // Para ver en la consola del servidor

        // CAMBIO IMPORTANTE:
        // Usamos findOneAndDelete({ _id: id }) en lugar de findByIdAndDelete(id).
        // Esto funciona tanto para IDs automáticos como para manuales (ej: "lsa-01").
        const deletedLesson = await Lesson.findOneAndDelete({ _id: id });

        if (!deletedLesson) {
            return res.status(404).json({ message: "Lección no encontrada (Revisa el ID)" });
        }

        res.json({ message: "Lección eliminada correctamente" });
    } catch (error) {
        console.error("❌ Error al eliminar:", error);
        res.status(500).json({ message: "Error del servidor al eliminar", error: error.message });
    }
};