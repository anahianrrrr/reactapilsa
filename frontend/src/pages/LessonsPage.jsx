import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';


const API_URL = 'http://localhost:3000/api/lessons';

const LessonsPage = () => {
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [role, setRole] = useState('guest');
  const [username, setUsername] = useState('');

  // --- ESTADOS NUEVOS PARA EL QUIZ ---
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [questionForm, setQuestionForm] = useState({
    questionText: '',
    videoUrl: '',
    option1: '', option2: '', option3: '',
    correctAnswer: ''
  });

  // Estado del formulario de creación de lección (Solo para Admin)
  const [formData, setFormData] = useState({
    _id: '', title: '', category: '', difficulty: 'medio', description: ''
  });

  useEffect(() => {
    fetchLessons();

    // --- LEER SESIÓN ---
    const storedUser = localStorage.getItem('chatUser');
    if (storedUser) {
      try {
        const userObj = JSON.parse(storedUser);
        setUsername(userObj.username);
        setRole(userObj.role || 'user');
      } catch (e) {
        console.error("Error leyendo sesión:", e);
      }
    }
  }, []);

  const fetchLessons = async () => {
    try {
      const res = await axios.get(API_URL);
      setLessons(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error API:", err);
      setError('No se pudieron cargar las lecciones. Revisa que el servidor esté encendido.');
      setLoading(false);
    }
  };

  // --- CREAR LECCIÓN ---
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { 'user-role': role } };
      await axios.post(`${API_URL}/create`, formData, config);
      
      alert('¡Lección creada exitosamente! ');
      setFormData({ _id: '', title: '', category: '', difficulty: 'medio', description: '' });
      fetchLessons();
    } catch (err) {
      alert('Error al crear: ' + (err.response?.data?.message || err.message));
    }
  };

  // --- CREAR PREGUNTA (QUIZ) ---
  const handleAddQuestion = async (e) => {
    e.preventDefault();
    if (!selectedLesson) return;
    if (!questionForm.correctAnswer) return alert("⚠️ Selecciona la respuesta correcta");

    try {
      const config = { headers: { 'user-role': role } };
      const payload = {
        questionText: questionForm.questionText,
        videoUrl: questionForm.videoUrl,
        options: [questionForm.option1, questionForm.option2, questionForm.option3],
        correctAnswer: questionForm.correctAnswer
      };

      await axios.post(`${API_URL}/${selectedLesson._id}/add-question`, payload, config);

      alert('✅ Pregunta guardada. ¡Puedes agregar otra!');
      setQuestionForm({ questionText: '', videoUrl: '', option1: '', option2: '', option3: '', correctAnswer: '' });
      fetchLessons();
    } catch (err) {
      console.error(err);
      alert('Error al guardar pregunta. Revisa la consola.');
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!confirm('¿Seguro que quieres eliminar esta lección?')) return;

    try {
      const config = { headers: { 'user-role': role } };
      await axios.delete(`${API_URL}/${id}`, config);

      if (selectedLesson?._id === id) setSelectedLesson(null);
      fetchLessons();
    } catch (err) {
      alert('No se pudo eliminar.');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleQuestionChange = (e) => {
    setQuestionForm({ ...questionForm, [e.target.name]: e.target.value });
  };

  const handleLogout = () => {
    localStorage.removeItem('chatUser');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  // --- Helpers de Estilos Tailwind ---
  const getDifficultyClass = (l) => {
    if (!l) return 'bg-gray-500';
    const level = l.toLowerCase();
    if (level === 'dificil' || level === 'difícil') return 'bg-red-500';
    if (level === 'medio') return 'bg-yellow-500';
    return 'bg-green-500';
  };

  if (loading) return <div className="text-center mt-12 text-2xl text-gray-600 animate-pulse">🔄 Cargando contenido...</div>;
  if (error) return <div className="text-center mt-12 text-red-500 text-xl font-bold">⚠️ {error}</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
      
      {/* --- PANEL ADMIN: CREAR LECCIÓN --- */}
      {role === 'admin' && (
        <div className="bg-white border-2 border-indigo-100 rounded-2xl p-6 mb-8 shadow-sm">
          <h3 className="text-xl font-bold text-indigo-900 border-b-2 border-gray-100 pb-3 mb-4">
            🛠️ 1. Crear Nueva Lección
          </h3>
          <form onSubmit={handleCreate} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-semibold text-sm text-gray-700">ID Único</label>
                <input 
                  name="_id" 
                  placeholder="ej. lsa-01" 
                  value={formData._id} 
                  onChange={handleChange} 
                  className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                />
              </div>
              <div>
                <label className="block mb-1 font-semibold text-sm text-gray-700">Título</label>
                <input 
                  name="title" 
                  placeholder="Título de la lección" 
                  value={formData.title} 
                  onChange={handleChange} 
                  required 
                  className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-semibold text-sm text-gray-700">Categoría</label>
                <input 
                  name="category" 
                  placeholder="ej. Saludos" 
                  value={formData.category} 
                  onChange={handleChange} 
                  required 
                  className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                />
              </div>
              <div>
                <label className="block mb-1 font-semibold text-sm text-gray-700">Dificultad</label>
                <select 
                  name="difficulty" 
                  value={formData.difficulty} 
                  onChange={handleChange} 
                  className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white"
                >
                  <option value="facil">Fácil</option>
                  <option value="medio">Medio</option>
                  <option value="dificil">Difícil</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block mb-1 font-semibold text-sm text-gray-700">Descripción</label>
              <textarea 
                name="description" 
                placeholder="Descripción breve..." 
                value={formData.description} 
                onChange={handleChange} 
                rows="2" 
                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition resize-y"
              />
            </div>
            <button 
              type="submit" 
              className="w-full py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition shadow-md hover:shadow-lg"
            >
              ➕ Publicar Lección
            </button>
          </form>
        </div>
      )}

      {/* --- PANEL ADMIN: AGREGAR PREGUNTAS (Solo visible si hay lección seleccionada) --- */}
      {role === 'admin' && selectedLesson && (
        <div className="bg-white border-2 border-indigo-500 rounded-2xl p-6 mb-8 shadow-lg animate-fade-in-down">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-xl font-bold text-indigo-600 m-0">
              ✏️ Editando Quiz de: <span className="underline decoration-indigo-300">{selectedLesson.title}</span>
            </h3>
            <button 
              onClick={() => setSelectedLesson(null)} 
              className="text-red-500 hover:text-red-700 font-bold bg-transparent border-none cursor-pointer transition"
            >
              ✖ Cerrar Edición
            </button>
          </div>

          <form onSubmit={handleAddQuestion} className="flex flex-col gap-4">
            <div>
              <label className="block mb-1 font-semibold text-sm text-gray-700">Pregunta</label>
              <input 
                name="questionText" 
                placeholder="¿Qué significa esta seña?" 
                value={questionForm.questionText} 
                onChange={handleQuestionChange} 
                required 
                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block mb-1 font-semibold text-sm text-gray-700">Link de Video (Drive/YouTube)</label>
              <input 
                name="videoUrl" 
                placeholder="https://..." 
                value={questionForm.videoUrl} 
                onChange={handleQuestionChange} 
                className="w-full p-2.5 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block mb-1 font-semibold text-sm text-gray-700">Opción A</label>
                <input name="option1" value={questionForm.option1} onChange={handleQuestionChange} required className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div>
                <label className="block mb-1 font-semibold text-sm text-gray-700">Opción B</label>
                <input name="option2" value={questionForm.option2} onChange={handleQuestionChange} required className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div>
                <label className="block mb-1 font-semibold text-sm text-gray-700">Opción C</label>
                <input name="option3" value={questionForm.option3} onChange={handleQuestionChange} required className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
            </div>

            <div>
              <label className="block mb-1 font-semibold text-sm text-gray-700">Respuesta Correcta</label>
              <select 
                name="correctAnswer" 
                value={questionForm.correctAnswer} 
                onChange={handleQuestionChange} 
                required 
                className="w-full p-2.5 rounded-lg border-2 border-indigo-200 text-indigo-900 font-bold focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
              >
                <option value="">-- Selecciona cuál es la correcta --</option>
                {questionForm.option1 && <option value={questionForm.option1}>{questionForm.option1}</option>}
                {questionForm.option2 && <option value={questionForm.option2}>{questionForm.option2}</option>}
                {questionForm.option3 && <option value={questionForm.option3}>{questionForm.option3}</option>}
              </select>
            </div>

            <button 
              type="submit" 
              className="w-full py-3 bg-emerald-500 text-white rounded-lg font-bold hover:bg-emerald-600 transition shadow-md hover:shadow-emerald-200"
            >
              💾 Guardar Pregunta al Quiz
            </button>
          </form>
        </div>
      )}

      {/* --- GRID DE LECCIONES --- */}
      {lessons.length === 0 ? (
        <div className="text-center bg-gray-50 p-10 rounded-xl border border-gray-200">
          <h3 className="text-gray-500 text-lg">No hay lecciones disponibles</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessons.map((lesson) => {
            // Lógica de estilos dinámicos
            const isSelected = selectedLesson?._id === lesson._id;
            
            return (
              <div 
                key={lesson._id} 
                onClick={() => {
                  if (role === 'admin') setSelectedLesson(lesson);
                }}
                className={`
                  bg-white rounded-2xl p-6 flex flex-col transition-all duration-200 shadow-sm hover:shadow-xl
                  ${isSelected ? 'border-2 border-indigo-600 ring-4 ring-indigo-50 transform scale-[1.02]' : 'border border-gray-100'}
                  ${role === 'admin' ? 'cursor-pointer' : 'cursor-default'}
                `}
              >
                <div className="flex justify-end mb-4">
                  {role === 'admin' 
                    ? <span className="px-3 py-1 rounded-full bg-slate-200 text-slate-600 text-xs font-bold uppercase">
                        {lesson.questions ? lesson.questions.length : 0} Preguntas
                      </span>
                    : <span className={`px-3 py-1 rounded-full text-white text-xs font-bold uppercase ${getDifficultyClass(lesson.difficulty)}`}>
                        {lesson.difficulty}
                      </span>
                  }
                </div>
                
                <h2 className="text-2xl font-bold text-gray-800 mb-2 leading-tight">{lesson.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-6">{lesson.description}</p>
                
                {isSelected && role === 'admin' && (
                  <div className="text-indigo-600 font-bold text-sm mb-3 animate-pulse">
                    ✏️ Editando... (Mira el formulario arriba)
                  </div>
                )}

                <div className="mt-auto">
                  {role === 'admin' ? (
                    <button 
                      onClick={(e) => handleDelete(e, lesson._id)} 
                      className="w-full py-2 bg-white text-red-500 border border-red-200 rounded-lg font-semibold hover:bg-red-50 hover:border-red-400 transition"
                    >
                      🗑 Eliminar
                    </button>
                  ) : (
                    <Link 
                      to={`/quiz/${lesson._id}`} 
                      className="block w-full py-3 text-center bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-md hover:shadow-blue-200"
                    >
                      Comenzar ➔
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LessonsPage;