import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// --- IMPORTAR COMPONENTES FIJOS ---
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// --- IMPORTAR PÁGINAS ---
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import LessonsPage from './pages/LessonsPage';
import ChatGlobal from './components/ChatGlobal';
import QuizPage from './pages/QuizPage'; 


const AdminPanel = () => {
  return (
    <div style={{ padding: '50px', textAlign: 'center', backgroundColor: '#eefcce' }}>
      <h1>✅ ¡SÍ FUNCIONA!</h1>
      <p>Si ves esto, el problema es que el archivo AdminPanel.jsx</p>
      <p>NO está en la carpeta 'pages' o tiene otro nombre.</p>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1, paddingBottom: '20px' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/lessons" element={<LessonsPage />} />
            
            <Route path="/chat" element={
                <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
                  <h1 style={{ textAlign: 'center' }}></h1>
                  <ChatGlobal />
                </div>
            } />

            <Route path="/quiz/:id" element={<QuizPage />} />

            {/* AQUÍ USAMOS EL COMPONENTE DE PRUEBA */}
            <Route path="/admin" element={<AdminPanel />} />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;