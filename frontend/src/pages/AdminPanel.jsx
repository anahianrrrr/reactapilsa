import { useState, useEffect } from 'react';

const AdminPanel = () => {
  const [lessons, setLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  
  // Formulario Lección
  const [newLesson, setNewLesson] = useState({ title: '', description: '', image: '' });
  
  // Formulario Pregunta
  const [newQuestion, setNewQuestion] = useState({
    questionText: '',
    videoUrl: '',
    option1: '', option2: '', option3: '',
    correctAnswer: ''
  });

  const [msg, setMsg] = useState('');

  // Cargar lecciones al iniciar
  useEffect(() => { fetchLessons(); }, []);

  const fetchLessons = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/lessons');
      const data = await res.json();
      setLessons(data);
    } catch (error) { console.error(error); }
  };

  // 1. CREAR LECCIÓN
  const handleCreateLesson = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:3000/api/lessons/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'user-role': 'admin' },
        body: JSON.stringify(newLesson)
      });
      setMsg('✅ Lección creada. AHORA HAZ CLIC EN ELLA PARA AGREGAR PREGUNTAS 👇');
      setNewLesson({ title: '', description: '', image: '' });
      fetchLessons();
    } catch (error) { alert('Error creando lección'); }
  };

  // 2. AGREGAR PREGUNTA (Quiz)
  const handleAddQuestion = async (e) => {
    e.preventDefault();
    if (!selectedLesson) return;
    if (!newQuestion.correctAnswer) return alert("⚠️ Selecciona la respuesta correcta");

    try {
      const res = await fetch(`http://localhost:3000/api/lessons/${selectedLesson._id}/add-question`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'user-role': 'admin' },
        body: JSON.stringify({
            questionText: newQuestion.questionText,
            videoUrl: newQuestion.videoUrl,
            options: [newQuestion.option1, newQuestion.option2, newQuestion.option3],
            correctAnswer: newQuestion.correctAnswer
        })
      });

      if (res.ok) {
        setMsg('✅ Pregunta guardada. ¡Agrega otra!');
        setNewQuestion({ questionText: '', videoUrl: '', option1: '', option2: '', option3: '', correctAnswer: '' });
        fetchLessons(); // Actualizar contador
      }
    } catch (error) { alert('Error guardando pregunta'); }
  };

  return (
    <div className="min-h-screen p-8 bg-blue-50">
      <h1 className="text-3xl font-bold text-center text-blue-900 mb-8">Panel de Creador</h1>
      
      {msg && <div className="bg-green-100 p-4 text-center text-green-800 font-bold mb-6 rounded border border-green-400">{msg}</div>}

      {/* CREAR LECCIÓN */}
      <div className="bg-white p-6 rounded shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4">1. Crear Nueva Lección</h2>
        <form onSubmit={handleCreateLesson} className="flex gap-4">
          <input className="border p-2 rounded flex-1" placeholder="Título (Ej: Animales)" value={newLesson.title} onChange={e=>setNewLesson({...newLesson, title:e.target.value})} required/>
          <input className="border p-2 rounded flex-1" placeholder="Foto URL" value={newLesson.image} onChange={e=>setNewLesson({...newLesson, image:e.target.value})} />
          <button className="bg-blue-600 text-white px-6 py-2 rounded font-bold">Crear</button>
        </form>
      </div>

      {/* Lista de lecciones */}
      <h2 className="text-xl font-bold mb-4">2. Haz CLIC en una lección para editar su Quiz:</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {lessons.map(l => (
          <div 
            key={l._id} 
            onClick={() => setSelectedLesson(l)} // <--- ESTO ABRE EL FORMULARIO
            className={`p-4 border-2 rounded cursor-pointer transition-all hover:shadow-lg ${selectedLesson?._id === l._id ? 'border-green-500 bg-green-50' : 'bg-white'}`}
          >
            <h3 className="font-bold">{l.title}</h3>
            <span className="text-xs bg-gray-200 px-2 rounded">{l.questions.length} preguntas</span>
          </div>
        ))}
      </div>

      {/* FORMULARIO DE PREGUNTAS (Solo aparece al seleccionar) */}
      {selectedLesson && (
        <div className="bg-white p-8 rounded shadow-xl border-2 border-green-500">
          <h2 className="text-2xl font-bold text-green-800 mb-6">Agregando pregunta a: {selectedLesson.title}</h2>
          <form onSubmit={handleAddQuestion} className="space-y-4">
            <input className="w-full border p-2 rounded" placeholder="Pregunta" value={newQuestion.questionText} onChange={e=>setNewQuestion({...newQuestion, questionText:e.target.value})} required />
            <input className="w-full border p-2 rounded bg-gray-50" placeholder="Link Video Drive" value={newQuestion.videoUrl} onChange={e=>setNewQuestion({...newQuestion, videoUrl:e.target.value})} />
            
            <div className="grid grid-cols-3 gap-2">
                <input className="border p-2 rounded" placeholder="Opción A" value={newQuestion.option1} onChange={e=>setNewQuestion({...newQuestion, option1:e.target.value})} required />
                <input className="border p-2 rounded" placeholder="Opción B" value={newQuestion.option2} onChange={e=>setNewQuestion({...newQuestion, option2:e.target.value})} required />
                <input className="border p-2 rounded" placeholder="Opción C" value={newQuestion.option3} onChange={e=>setNewQuestion({...newQuestion, option3:e.target.value})} required />
            </div>

            <select className="w-full border p-2 rounded bg-yellow-50 font-bold" value={newQuestion.correctAnswer} onChange={e=>setNewQuestion({...newQuestion, correctAnswer:e.target.value})} required>
                <option value="">-- ¿Cuál es la Correcta? --</option>
                {newQuestion.option1 && <option value={newQuestion.option1}>{newQuestion.option1}</option>}
                {newQuestion.option2 && <option value={newQuestion.option2}>{newQuestion.option2}</option>}
                {newQuestion.option3 && <option value={newQuestion.option3}>{newQuestion.option3}</option>}
            </select>

            <button className="w-full bg-green-600 text-white py-3 rounded font-bold text-lg">GUARDAR PREGUNTA</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;