import { useState } from 'react';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Registrando...' });

    // --- ESTO TE MOSTRARÁ EN EL NAVEGADOR QUÉ ESTÁS ENVIANDO ---
    console.log("📤 Enviando desde React:", formData); 

    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: '¡Usuario registrado con éxito!' });
        setFormData({ username: '', email: '', password: '' }); 
      } else {
        setStatus({ type: 'error', message: data.message || 'Error al registrar' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Error de conexión' });
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', padding: '20px', border: '1px solid #ccc' }}>
      <h2>Crear Cuenta</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* CASILLA 1: USUARIO */}
        <div>
            <label>Nombre de Usuario:</label>
            <input
                type="text"
                name="username" 
                placeholder="Ej: kamila (Sin @)"
                value={formData.username}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px' }}
            />
        </div>

        {/* CASILLA 2: EMAIL (Asegúrate de llenar esta) */}
        <div>
            <label>Email:</label>
            <input
                type="email"
                name="email"
                placeholder="Ej: kamila@ejemplo.com"
                value={formData.email}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px' }}
            />
        </div>

        {/* CASILLA 3: PASSWORD */}
        <div>
            <label>Contraseña:</label>
            <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px' }}
            />
        </div>

        <button type="submit" style={{ padding: '10px', background: 'blue', color: 'white' }}>
            Registrarse
        </button>
      </form>
      {status.message && <p style={{ color: status.type === 'error' ? 'red' : 'green' }}>{status.message}</p>}
    </div>
  );
};

export default Register;