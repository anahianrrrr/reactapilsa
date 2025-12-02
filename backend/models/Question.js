const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    _id: { type: String, required: true },                   
    statement: { type: String, required: true },
    videoUrl: { type: String, required: true },
    options: [{ type: String }],
    correctAnswer: { type: String, required: true },
    quizId: { type: String, ref: 'Quiz', required: true } 
});

module.exports = mongoose.model('Question', questionSchema);