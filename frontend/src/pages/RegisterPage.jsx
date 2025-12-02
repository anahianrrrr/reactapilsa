import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logoImg from '../assets/logos/LOGO.svg'; // Importamos el logo

function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null); // Estado para el mensaje (éxito o error)
  const [messageType, setMessageType] = useState(''); // 'success' o 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage(null); // Limpiar mensaje anterior
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("¡Registro exitoso! Serás redirigido para iniciar sesión.");
        setMessageType('success');
        // Redirigimos al login después de un breve retraso para que el usuario vea el mensaje
        setTimeout(() => navigate('/login'), 1500); 
      } else {
        setMessage("Error: " + (data.message || "Error desconocido"));
        setMessageType('error');
      }

    } catch (error) {
      console.error(error);
      setMessage('Error de conexión con el servidor');
      setMessageType('error');
    } finally {
      // Si el registro fue exitoso, el finally no establece loading en false inmediatamente, 
      // ya que la redirección lo manejará. Si fue un error, sí.
      if (messageType !== 'success') {
          setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#eefcce' }}>
      
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl border-2 overflow-hidden" style={{ borderColor: '#a7c6da' }}>
        
        <div className="p-6 pb-2 text-center space-y-1">
          {/* LOGO DE SIGNY */}
          <div className="flex justify-center mb-4">
            <img src={logoImg} alt="Logo de Signy" className="h-20" /> {/* Logo en lugar del emoji */}
          </div>
          <h2 className="text-2xl font-bold" style={{ color: '#2a1a73' }}>Crear Cuenta</h2>
          <p className="text-sm" style={{ color: '#5f66db' }}>Únete a la comunidad de Signy</p>
        </div>

        <div className="p-6 pt-4">
          <form onSubmit={handleRegister} className="space-y-4">
            
            {/* Input USUARIO */}
            <div className="space-y-2">
              <label htmlFor="username" className="text-sm font-medium block" style={{ color: '#2a1a73' }}>Usuario</label>
              <div className="relative">
                <div className="absolute left-3 top-3 h-5 w-5 flex items-center justify-center pointer-events-none text-gray-400">👤</div>
                <input 
                  id="username"
                  type="text" 
                  placeholder="Ej: Pedro" 
                  value={formData.username}
                  onChange={handleChange} 
                  required
                  className="w-full pl-10 h-12 rounded-md border text-base focus:outline-none focus:ring-2 transition-all"
                  style={{ backgroundColor: '#fbf7f4', borderColor: '#5691f8', color: '#b950d1' }}
                />
              </div>
            </div>

            {/* Input EMAIL */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium block" style={{ color: '#2a1a73' }}>Correo Electrónico</label>
              <div className="relative">
                <div className="absolute left-3 top-3 h-5 w-5 flex items-center justify-center pointer-events-none text-gray-400">✉️</div>
                <input 
                  id="email"
                  type="email" 
                  placeholder="Ej: pedro@mail.com" 
                  value={formData.email}
                  onChange={handleChange} 
                  required
                  className="w-full pl-10 h-12 rounded-md border text-base focus:outline-none focus:ring-2 transition-all"
                  style={{ backgroundColor: '#fbf7f4', borderColor: '#5691f8', color: '#b950d1' }}
                />
              </div>
            </div>

            {/* Input CONTRASEÑA */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium block" style={{ color: '#2a1a73' }}>Contraseña</label>
              <div className="relative">
                <div className="absolute left-3 top-3 h-5 w-5 flex items-center justify-center pointer-events-none text-gray-400">🔒</div>
                <input 
                  id="password"
                  type="password" 
                  placeholder="••••••••" 
                  value={formData.password}
                  onChange={handleChange} 
                  required
                  className="w-full pl-10 h-12 rounded-md border text-base focus:outline-none focus:ring-2 transition-all"
                  style={{ backgroundColor: '#fbf7f4', borderColor: '#5691f8', color: '#b950d1' }}
                />
              </div>
            </div>

            {/* Bloque de Mensajes (Éxito/Error) */}
            {message && (
                <div className={`p-3 rounded-md border text-sm text-center ${messageType === 'success' ? 'bg-green-50 border-green-200 text-green-600' : 'bg-red-50 border-red-200 text-red-600'}`}>
                    {message}
                </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full h-12 mt-6 flex items-center justify-center rounded-md font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-70"
              style={{ backgroundColor: '#29a867' }}
            >
              {loading ? "Registrando..." : "Registrarse"}
            </button>
          </form>
        </div>

        <div className="p-6 pt-0 flex justify-center">
          <p className="text-sm" style={{ color: '#5f66db' }}>
            ¿Ya tienes una cuenta?{" "}
            <span onClick={() => navigate('/login')} className="font-semibold hover:underline cursor-pointer" style={{ color: '#2a1a73' }}>
              Inicia sesión
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;