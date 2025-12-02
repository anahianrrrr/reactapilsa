import { useState, useEffect } from 'react';
import axios from 'axios';

function ProfilePage() {
    const [user, setUser] = useState(null);
    const [newUsername, setNewUsername] = useState('');
    const [previewImage, setPreviewImage] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // 1. Cargar datos del LocalStorage al entrar
        const storedUser = localStorage.getItem('chatUser');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            setNewUsername(parsedUser.username);
            setPreviewImage(parsedUser.profilePic || '');
        }
    }, []);

    // Función para convertir archivo a Base64
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result); 
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!user) return;
        setLoading(true);

        try {
            // Enviamos los datos al backend
            const res = await axios.put(`http://localhost:3000/api/auth/update/${user.id}`, {
                username: newUsername,
                profilePic: previewImage
            });

            // Actualizamos el LocalStorage
            localStorage.setItem('chatUser', JSON.stringify(res.data.user));
            
            alert('¡Perfil actualizado correctamente!');
            window.location.reload(); 
        } catch (error) {
            console.error(error);
            alert('Error al actualizar el perfil');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return (
        <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#eefcce' }}>
            <div style={{ color: '#2a1a73' }} className="font-bold text-lg animate-pulse">
                Cargando perfil...
            </div>
        </div>
    );

    return (
        <div className="min-h-screen p-4 md:p-8 flex justify-center items-start" style={{ backgroundColor: '#eefcce' }}>
            
            {/* Tarjeta Principal */}
            <div className="w-full max-w-lg bg-white rounded-xl shadow-xl border-2 overflow-hidden relative" style={{ borderColor: '#a7c6da' }}>
                
                {/* Fondo decorativo superior */}
                <div className="h-32 w-full absolute top-0 left-0 z-0" style={{ background: 'linear-gradient(to right, #5691f8, #b950d1)' }}></div>

                {/* Encabezado con Avatar */}
                <div className="relative z-10 text-center pt-12 pb-2 px-6">
                    <div className="flex justify-center mb-4">
                        <div className="relative group">
                            {/* Avatar */}
                            <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                                {previewImage ? (
                                    <img src={previewImage} alt="Perfil" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-3xl font-bold" style={{ color: '#2a1a73' }}>
                                        {user.username.substring(0, 2).toUpperCase()}
                                    </span>
                                )}
                            </div>
                            
                            {/* Botón de cámara flotante */}
                            <label 
                                htmlFor="picture-upload" 
                                className="absolute bottom-0 right-0 text-white p-2 rounded-full cursor-pointer hover:opacity-90 transition-colors shadow-md border-2 border-white flex items-center justify-center"
                                style={{ backgroundColor: '#29a867', width: '40px', height: '40px' }}
                                title="Cambiar foto"
                            >
                                📷
                            </label>
                            <input 
                                id="picture-upload" 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={handleImageChange} 
                            />
                        </div>
                    </div>
                    
                    <h2 className="text-2xl font-bold mt-2" style={{ color: '#2a1a73' }}>
                        {user.username}
                    </h2>
                    <p className="text-sm" style={{ color: '#5f66db' }}>
                        Gestiona tu información personal
                    </p>
                </div>

                {/* Formulario */}
                <div className="relative z-10 p-6 pt-4">
                    <form onSubmit={handleUpdate} className="space-y-6">
                        
                        {/* Input Nombre de Usuario */}
                        <div className="space-y-2">
                            <label htmlFor="username" className="font-semibold block text-sm" style={{ color: '#2a1a73' }}>
                                Nombre de Usuario
                            </label>
                            <div className="relative">
                                <div className="absolute left-3 top-3 h-5 w-5 flex items-center justify-center pointer-events-none grayscale opacity-50">
                                    👤
                                </div>
                                <input 
                                    id="username"
                                    type="text" 
                                    value={newUsername} 
                                    onChange={(e) => setNewUsername(e.target.value)} 
                                    className="w-full pl-10 h-12 rounded-md border-2 text-base focus:outline-none focus:ring-2 transition-all"
                                    style={{ 
                                        backgroundColor: '#fbf7f4', 
                                        borderColor: '#5691f8', 
                                        color: '#b950d1',
                                        '--tw-ring-color': '#29a867'
                                    }}
                                />
                            </div>
                        </div>

                        {/* Input Email (Deshabilitado) */}
                        <div className="space-y-2 opacity-80">
                            <label htmlFor="email" className="font-semibold block text-sm" style={{ color: '#2a1a73' }}>
                                Correo Electrónico
                            </label>
                            <div className="relative">
                                <div className="absolute left-3 top-3 h-5 w-5 flex items-center justify-center pointer-events-none grayscale opacity-50">
                                    ✉️
                                </div>
                                <input 
                                    id="email"
                                    type="text" 
                                    value={user.email} 
                                    disabled 
                                    className="w-full pl-10 h-12 rounded-md border text-base cursor-not-allowed font-medium"
                                    style={{ backgroundColor: '#eee', color: '#666', borderColor: '#ccc' }}
                                />
                            </div>
                            <p className="text-xs text-gray-400 pl-1">El correo electrónico no se puede cambiar.</p>
                        </div>

                        {/* Botón Guardar */}
                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full h-12 mt-2 flex items-center justify-center rounded-md font-bold text-white shadow-md transition-transform active:scale-95 disabled:opacity-70"
                            style={{ backgroundColor: '#29a867' }}
                        >
                            {loading ? "Guardando..." : " Guardar Cambios"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ProfilePage;