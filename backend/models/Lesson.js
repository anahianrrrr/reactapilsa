const mongoose = require('mongoose');


const questionSchema = new mongoose.Schema({
    questionText: { type: String, required: true },
    videoUrl:     { type: String, default: "" }, 
    options:      [{ type: String, required: true }],//opcones a 
    correctAnswer:{ type: String, required: true }
});


const lessonSchema = new mongoose.Schema({
    title:       { type: String, required: true },
    description: { type: String },
    image:       { type: String, default: "" },
    questions:   [questionSchema] 
});

module.exports = mongoose.model('Lesson', lessonSchema);