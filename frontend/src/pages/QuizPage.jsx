import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import logoImg from '../assets/signita/TROFEO.svg'; // Usaremos esta imagen

const QuizPage = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  
  const [lesson, setLesson] = useState(null);
  const [currentQ, setCurrentQ] = useState(0); 
  const [score, setScore] = useState(0);       
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null); 
  const [error, setError] = useState(''); // Para mostrar errores si la lección no carga

  // --- CARGAR LECCIÓN ---
  useEffect(() => {
    fetch('http://localhost:3000/api/lessons')
      .then(res => {
        if (!res.ok) throw new Error("Error al conectar con el servidor");
        return res.json();
      })
      .then(data => {
        const found = data.find(l => l._id === id);
        if (found) {
          setLesson(found);
        } else {
          setError("Lección no encontrada");
        }
      })
      .catch(err => {
        console.error(err);
        setError("Error de conexión. Revisa tu servidor Node.js");
      });
  }, [id]);

  // --- UTILIDAD PARA VIDEO ---
  const getEmbedUrl = (url) => {
     if (!url) return null;
     return url.replace('/view', '/preview').replace('/usp=sharing', '');
  };

  // --- LÓGICA DEL JUEGO ---
  const handleOptionClick = (option) => {
    if (selectedOption) return; // Evitar doble clic

    setSelectedOption(option); 

    // 1. Verificar si acertó
    const isCorrect = option === lesson.questions[currentQ].correctAnswer;
    
    if (isCorrect) {
        setScore(prevScore => prevScore + 1);
    }

    // 2. Esperar y pasar a la siguiente
    setTimeout(() => {
        if (currentQ + 1 < lesson.questions.length) {
            setCurrentQ(currentQ + 1);
            setSelectedOption(null); 
        } else {
            setShowResult(true); 
        }
    }, 1500);
  };

  // --- ESTADOS DE CARGA Y ERROR ---
  if (error) return <div className="text-center p-10 text-red-600 font-bold">{error}</div>;
  if (!lesson) return <div className="text-center p-10">Cargando lección...</div>;
  if (lesson.questions.length === 0) return <div className="text-center p-10">Esta lección no tiene preguntas aún.</div>;
  
  // --- PANTALLA DE RESULTADOS ---
  if (showResult) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-green-100 p-4">
            <div className="bg-white p-10 rounded-xl shadow-2xl text-center max-w-md w-full">
                {/* Imagen del trofeo/signita añadida aquí */}
                <img src={logoImg} alt="Trofeo de felicitación" className="h-24 w-auto mx-auto mb-6" />
                
                <h1 className="text-4xl font-bold mb-4 text-green-700">🎉 ¡Felicidades!</h1>
                <p className="text-2xl mb-6">Tu puntaje: <span className="font-bold text-blue-600">{score}</span> / {lesson.questions.length}</p>
                <button 
                  onClick={() => navigate('/lessons')} 
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 w-full"
                >
                    Volver al Menú
                </button>
            </div>
        </div>
    );
  }

  // --- PANTALLA DE PREGUNTA ---
  const question = lesson.questions[currentQ];

  return (
    <div className="min-h-screen bg-yellow-50 flex flex-col items-center p-4">
      
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl overflow-hidden border-2 border-gray-200 mt-4">
        
        {/* Barra de progreso */}
        <div className="bg-gray-200 h-4 w-full">
            <div 
              className="bg-blue-500 h-4 transition-all duration-500" 
              style={{ width: `${((currentQ + 1) / lesson.questions.length) * 100}%` }}
            ></div>
        </div>

        <div className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">{question.questionText}</h2>

            {/* Video */}
            {question.videoUrl && (
                <div className="aspect-video w-full bg-black rounded-lg overflow-hidden mb-6 shadow-md">
                    <iframe 
                      src={getEmbedUrl(question.videoUrl)} 
                      className="w-full h-full" 
                      title="video" 
                      allow="autoplay"
                    ></iframe>
                </div>
            )}

            {/* Opciones */}
            <div className="grid gap-4">
                {question.options.map((option, idx) => {
                    // Lógica de estilos para los botones
                    let btnStyle = "bg-white border-2 border-gray-300 hover:bg-blue-50 text-gray-700";
                    
                    if (selectedOption) {
                        if (option === question.correctAnswer) {
                            btnStyle = "bg-green-500 border-green-600 text-white font-bold"; 
                        } else if (option === selectedOption) {
                            btnStyle = "bg-red-500 border-red-600 text-white"; 
                        } else {
                            btnStyle = "bg-gray-100 text-gray-400 border-gray-200 opacity-50"; 
                        }
                    }

                    return (
                        <button 
                            key={idx} 
                            onClick={() => handleOptionClick(option)}
                            className={`w-full p-4 rounded-lg text-left text-lg transition-all transform active:scale-98 ${btnStyle}`}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>

            <p className="text-center text-gray-400 mt-6 text-sm">
              Pregunta {currentQ + 1} de {lesson.questions.length}
            </p>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;