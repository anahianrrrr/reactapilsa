import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import logoImg from '../assets/logos/LOGO.svg'; // Asegúrate de que esta ruta sea correcta

const LoginPage = () => {
  const navigate = useNavigate(); 
  const [formData, setFormData] = useState({ email: '', password: '' }); 
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Petición al backend
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email: formData.email, 
          password: formData.password 
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Guardamos los datos del usuario y el token (si tuvieras) en localStorage
        // data.user viene del backend con { id, username, email, role, profilePic }
        localStorage.setItem('chatUser', JSON.stringify(data.user));
        
        console.log("Login exitoso:", data.user);
        navigate('/quizzes'); // O la ruta a donde quieras ir tras loguearte
      } else {
        setError(data.message || 'Error al iniciar sesión');
      }

    } catch (err) {
      console.error(err);
      setError('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#eefcce' }}>
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl border-2 overflow-hidden" style={{ borderColor: '#a7c6da' }}>
        
        <div className="p-6 pb-2 text-center space-y-1">
          {/* Aquí reemplazamos el emoji por la imagen del logo */}
          <div className="flex justify-center mb-4">
            <img src={logoImg} alt="Logo de Signy" className="h-20" /> {/* Ajusta la clase 'h-20' para controlar el tamaño */}
          </div>
          <h2 className="text-2xl font-bold" style={{ color: '#2a1a73' }}>Bienvenido de nuevo</h2>
          <p className="text-sm" style={{ color: '#5f66db' }}>Ingresa tus datos para continuar</p>
        </div>

        <div className="p-6 pt-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="space-y-2">
              <label className="text-sm font-medium block" style={{ color: '#2a1a73' }}>Email</label>
              <div className="relative">
                <div className="absolute left-3 top-3 h-5 w-5 flex items-center justify-center pointer-events-none text-gray-400">✉️</div>
                <input
                  type="email"
                  name="email"
                  placeholder="ejemplo@correo.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 h-12 rounded-md border text-base focus:outline-none focus:ring-2 transition-all"
                  style={{ backgroundColor: '#fbf7f4', borderColor: '#5691f8', color: '#b950d1' }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium block" style={{ color: '#2a1a73' }}>Contraseña</label>
              <div className="relative">
                <div className="absolute left-3 top-3 h-5 w-5 flex items-center justify-center pointer-events-none text-gray-400">🔒</div>
                <input
                  type="password"
                  name="password"
                  placeholder="Tu Contraseña"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 h-12 rounded-md border text-base focus:outline-none focus:ring-2 transition-all"
                  style={{ backgroundColor: '#fbf7f4', borderColor: '#5691f8', color: '#b950d1' }}
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-md bg-red-50 border border-red-200 text-red-600 text-sm text-center">
                {error}
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full h-12 mt-6 flex items-center justify-center rounded-md font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-70"
              style={{ backgroundColor: '#29a867' }}
            >
              {loading ? "Ingresando..." : "Ingresar"}
            </button>
          </form>
        </div>

        <div className="p-6 pt-0 flex justify-center text-center">
          <p className="text-sm" style={{ color: '#5f66db' }}>
            ¿No tienes una cuenta?{" "}
            <span onClick={() => navigate('/register')} className="font-semibold hover:underline cursor-pointer" style={{ color: '#2a1a73' }}>
              Regístrate aquí
            </span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;